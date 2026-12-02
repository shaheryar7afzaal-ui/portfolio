import type { Metadata } from 'next'
import Link from 'next/link'
import { Code, List, P, ReportSection, Table } from '@/components/report'

export const metadata: Metadata = {
  title: "Building an OHIP MCEDT Client: How I Got Through Ontario's Conformance Environment | Shaheryar Afzaal",
  description:
    "Building a Python client for Ontario's MCEDT web service: fixed-width claim files, WS-Security signing, MTOM uploads, and decrypting ministry reports.",
}

export default function McedtArticlePage() {
  return (
    <main className="min-h-dvh bg-background pt-14 text-foreground">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-6 py-24 md:px-10 md:py-32">
        <header className="flex flex-col gap-5">
          <Link
            href="/projects#writing-heading"
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {'← Technical writing'}
          </Link>
          <h1 className="text-balance text-3xl font-medium tracking-tight md:text-5xl">
            {"Building an OHIP MCEDT Client: How I Got Through Ontario's Conformance Environment"}
          </h1>
          <p className="text-sm text-muted-foreground">
            <time dateTime="2026-12-01">Dec 1, 2026</time> · Shaheryar Afzaal
          </p>
        </header>

        <ReportSection id="tldr" title="TL;DR">
          <P>
            As the sole engineer at Galt Health, a family medicine practice in Cambridge, Ontario, I built a client for
            the Ontario Ministry of Health&apos;s MCEDT web service from scratch in Python. It builds OHIP claim files,
            signs and uploads them over SOAP with WS-Security and MTOM, submits them, and pulls back and decrypts the
            ministry&apos;s reports (Remittance Advice, Batch Edit, Error Reports).
          </P>
          <P>
            All of it was built and tested against the ministry&apos;s conformance environment, the sandbox every piece
            of software has to pass through before it is allowed to touch real claims. This is how I did it and what
            broke along the way.
          </P>
        </ReportSection>

        <ReportSection id="what-is-mcedt" title="What MCEDT is, and why conformance matters">
          <P>
            MCEDT (Medical Claims Electronic Data Transfer) is how Ontario physicians and their software send claims to
            OHIP and get paid. It sits on the ministry&apos;s Electronic Business Services (EBS) platform and is a SOAP
            web service, not a REST API. The core operations are <Code>upload</Code>, <Code>submit</Code>,{' '}
            <Code>list</Code>, <Code>info</Code>, <Code>download</Code>, <Code>update</Code>, <Code>delete</Code> and{' '}
            <Code>getTypeList</Code>.
          </P>
          <P>
            The ministry does not let software talk to EBS until it passes conformance testing. You get a conformance
            WSDL, a conformance endpoint, test credentials and a software conformance key, and your software has to
            prove it can build, sign, send and read messages exactly to spec. Any later change to the software or
            protocol means retesting.
          </P>
          <P>
            We needed this because the clinic was moving off its billing software onto our own EMR. If the EMR could not
            speak MCEDT, every claim would still have to be uploaded by hand through the ministry&apos;s portal.
          </P>
        </ReportSection>

        <ReportSection id="architecture" title="Architecture">
          <P>Two rules kept this debuggable:</P>
          <List
            items={[
              <>
                <span className="text-foreground">Only one module touches the network.</span> <Code>edt_client.py</Code>{' '}
                is the only code that talks to the ministry. The claim builder and the three report parsers are pure
                Python with no network calls. If a byte is wrong, I look at the builder or a parser. If a request never
                arrived, I look at the client.
              </>,
              <>
                <span className="text-foreground">The EMR never talks to the ministry directly.</span> The Django EMR
                calls a separate billing agent process over localhost. That process exposes the same tools two ways: a
                plain FastAPI API for normal EMR traffic (no LLM in the request path), and a Google ADK chat agent so a
                physician can type &quot;bill a visit&quot; or &quot;did my batch get accepted&quot;.
              </>,
            ]}
          />
        </ReportSection>

        <ReportSection id="claim-file" title="Step 1: Building the claim file">
          <P>OHIP claims are fixed-width text files. A batch is made of four record types:</P>
          <Table
            caption="OHIP claim file record types"
            head={['Record', 'Purpose']}
            rows={[
              ['HEB', 'Batch header (one per file)'],
              [
                'HEH',
                'Claim header (one per patient encounter: health card number, version code, date of birth, payment program)',
              ],
              ['HET', 'Claim item (one per billed service: fee code, fee, date, diagnosis)'],
              ['HEE', 'Batch trailer (record counts)'],
            ]}
          />
          <P>
            <Code>billing_tools.py</Code> validates every field before anything gets written: health card check digit,
            date formats, fee code format, amounts. It then appends the claim to the current batch. Getting this right is
            mostly about being paranoid with byte offsets, because the ministry rejects a file for one misplaced space.
          </P>
        </ReportSection>

        <ReportSection id="signing" title="Step 2: Signing the SOAP request">
          <P>
            Every MCEDT request is a signed SOAP envelope. MCEDT uses the IDP security model (not MSA), which changes
            what goes in the headers:
          </P>
          <Table
            caption="SOAP headers under the IDP security model"
            head={['Header', 'What goes in it']}
            rows={[
              ['EBS', 'SoftwareConformanceKey and an AuditId (a fresh UUID per request, so each call can be traced)'],
              ['IDP', 'ServiceUserMUID, the billing identity the request is for'],
              ['wsse:Security', 'WS-Security 1.1 block, mustUnderstand="1"'],
              ['\u00A0\u00A0\u00A0\u00A0wsu:Timestamp', 'Created and expiry times; stale messages are rejected'],
              ['\u00A0\u00A0\u00A0\u00A0wsse:UsernameToken', "Under IDP, the service user's username and password"],
              ['\u00A0\u00A0\u00A0\u00A0wsse:BinarySecurityToken', 'My X.509 signing certificate, Base64 encoded'],
              ['\u00A0\u00A0\u00A0\u00A0ds:Signature', 'Signs EBS, IDP, Timestamp, UsernameToken and Body'],
            ]}
          />
          <P>
            Each signed element gets a <Code>wsu:Id</Code>, and the signature references each one. Canonicalization is
            Exclusive XML Canonicalization (exc-c14n). Under IDP the signing certificate can be self-signed, so I wrote a
            one-time script that generates the keypair. It refuses to run if a certificate already exists, because
            regenerating it would silently break every request signed with the old one.
          </P>
          <P>
            All of this lives in <Code>edt_security.py</Code>, so the rest of the code never thinks about crypto.
          </P>
        </ReportSection>

        <ReportSection id="mtom" title="Step 3: Uploading with MTOM">
          <P>
            The claim file does not go inside the XML. MCEDT uses MTOM: the HTTP body is a MIME multipart message where
            part one is the SOAP envelope and part two is the raw claim file. Inside the envelope, the upload body holds
            an <Code>xop:Include</Code> element whose <Code>href</Code> points at the attachment&apos;s Content-ID, plus
            the resource type (<Code>CL</Code> for claims).
          </P>
          <P>Sending a batch is two calls:</P>
          <List
            ordered
            items={[
              <>
                <Code>upload</Code> puts the file on the ministry&apos;s side and returns a resource ID.
              </>,
              <>
                <Code>submit</Code> tells the ministry to actually process that resource ID.
              </>,
            ]}
          />
          <P>
            <Code>send_claim_batch()</Code> does both, then writes a line to a JSONL audit log (success or failure) and
            archives the sent batch tagged with the ministry&apos;s resource ID.
          </P>
        </ReportSection>

        <ReportSection id="decrypting" title="Step 4: Downloading and decrypting reports">
          <P>
            This was the hardest part. Responses come back signed by the ministry, and the results are encrypted: a
            symmetric key encrypts the data, and that key is encrypted with the public key from the certificate I signed
            the request with. So the same keypair that signs outgoing requests decrypts incoming ones.
          </P>
          <P>
            The nasty case is <Code>download</Code>. The downloaded file comes back as its own encrypted MIME
            attachment, outside the SOAP envelope, and the encryption metadata inside the envelope points to it through a
            reference that itself points to another reference. Even the ministry&apos;s conformance team warned that most
            XML security frameworks choke on this &quot;reference to a reference&quot;: they either throw or drop the
            cipher data inline as unaddressed text. I handled that case explicitly in <Code>edt_security.py</Code>{' '}
            instead of trusting a framework to resolve it.
          </P>
          <P>
            The flow for reading reports is <Code>list</Code> (find resource IDs of a given type) then{' '}
            <Code>download</Code> (fetch and decrypt them).
          </P>
        </ReportSection>

        <ReportSection id="parsing" title="Step 5: Parsing what comes back">
          <P>Three parsers turn the decrypted fixed-width bytes into Python objects, one per report type:</P>
          <List
            items={[
              'Batch Edit: was the batch accepted or rejected as a whole.',
              'Error Report: which individual claims were rejected, and the reason codes.',
              'Remittance Advice: what was actually paid.',
            ]}
          />
          <P>
            Each parser documents its full byte layout in its docstring, so the next person does not have to dig through
            the spec to understand a field.
          </P>
        </ReportSection>

        <ReportSection id="gotchas" title="Gotchas I hit">
          <List
            items={[
              <>
                <span className="text-foreground">Every record is exactly 79 bytes, including the trailer.</span> The
                trailer only has about 16 bytes of real data, which makes it easy to forget it still has to be padded to
                79.
              </>,
              <>
                <span className="text-foreground">Not every operation body nests the same way.</span> The upload body has
                a doubled, redundant element; submit, list and download do not. The docs did not make this obvious. I
                only found it from a SOAP Fault, then confirmed it against two separate ministry examples.
              </>,
              <>
                <span className="text-foreground">The conformance server sometimes just disappears.</span> It went fully
                unreachable for multi-day stretches. Using <Code>openssl s_client</Code>, I confirmed the TLS handshake
                was accepted and then silently dropped, from two different networks, while another ministry service on a
                different port stayed up. Lesson: check connectivity to the endpoint before assuming your code is broken.
              </>,
              <>
                <span className="text-foreground">
                  A process that answers <Code>/health</Code> is not necessarily running your current code.
                </span>{' '}
                After restarts, a stale process sometimes held the port. Checking <Code>lsof</Code> and the live{' '}
                <Code>/openapi.json</Code> route list saved me a lot of confused debugging.
              </>,
            ]}
          />
        </ReportSection>

        <ReportSection id="privacy" title="Privacy and PHIPA">
          <P>
            These requests carry patient health card numbers, so the design leans hard toward keeping data local:
          </P>
          <List
            items={[
              <>
                The billing agent binds to <Code>127.0.0.1</Code> only.
              </>,
              'Credentials, certificates and every runtime output (batches, archives, logs) are gitignored and never committed.',
              'Every upload and submit attempt is logged to an append-only JSONL audit trail.',
              "The EMR's AI features run on local models (Ollama) instead of a cloud API, so patient data never leaves the clinic's machine.",
            ]}
          />
        </ReportSection>

        <ReportSection id="status" title="Where it stands">
          <P>
            Everything here runs against the conformance environment. Next steps are moving to production and replacing
            the manual &quot;send batch&quot; and &quot;check reports&quot; buttons with scheduled jobs.
          </P>
        </ReportSection>

        <ReportSection id="stack" title="Stack">
          <P>
            Python, uv, FastAPI, Django, Google ADK, Ollama, SOAP and WS-Security 1.1, MTOM and XOP, X.509 and XML
            Signature and Encryption.
          </P>
        </ReportSection>
      </article>
    </main>
  )
}
