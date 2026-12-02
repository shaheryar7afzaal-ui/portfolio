import type { Metadata } from 'next'
import Link from 'next/link'
import { List, P, ReportSection, ReportSubsection, Table } from '@/components/report'

export const metadata: Metadata = {
  title: 'WatoLink Motor Imagery Decoding: Technical Report | Shaheryar Afzaal',
  description:
    'Evaluating classical EEG decoding pipelines, electrode layouts, and Euclidean Alignment for WatoLink’s motor imagery headset.',
}

export default function WatoLinkReportPage() {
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
            WatoLink Motor Imagery Decoding: Technical Report
          </h1>
          <p className="text-sm text-muted-foreground">
            <time dateTime="2026-12-01">Dec 1, 2026</time> · Shaheryar Afzaal
          </p>
        </header>

        <ReportSection id="abstract" title="Abstract">
          <P>
            Classical EEG decoders can separate three imagined movements (left hand, right hand, feet) well above
            chance, and aligning each user&apos;s data before decoding is the most effective step found so far for new
            users. This report evaluates decoding pipelines for WatoLink&apos;s motor imagery headset on the PhysioNet
            EEG Motor Movement/Imagery dataset, using up to 40 subjects and the team&apos;s 19-channel 10-20 electrode
            layout.
          </P>
          <P>
            Within each subject, a Riemannian tangent-space decoder reached 62.7% on the 3-class task (chance 33.3%),
            4.0 points above the common spatial patterns (CSP) + linear discriminant analysis (LDA) baseline. On
            subjects unseen during training, Euclidean Alignment raised accuracy by 4 to 8 points in every model and
            task tested, with left vs right hand reaching 65.1%. Shortening the decision window from 2.0 s to 1.5 s
            cost under 1 point on unseen subjects. A 16-channel motor-focused layout and the 19-channel layout
            performed within 1 point of each other on controlled comparisons; an apparent 5.2-point advantage for 19
            channels was traced to a session confound in the dataset.
          </P>
          <P>
            This is a living report: sections are added as each test in the WatoLink test plan is completed.
          </P>
        </ReportSection>

        <ReportSection id="introduction" title="1. Introduction">
          <P>
            WatoLink is building a custom EEG headset and printed circuit board so that a user can control a video game
            by imagining movements. The decoder has to work for new users quickly, with as little delay as possible,
            using the electrodes the board can support.
          </P>
          <P>
            Motor imagery was chosen as the control signal. Imagining a movement reduces power in the mu (8 to 13 Hz)
            and beta (13 to 30 Hz) rhythms over the part of motor cortex that controls that body part, an effect called
            event-related desynchronization [1]. Left hand imagery is strongest over the right hemisphere near C4,
            right hand imagery over the left hemisphere near C3, and feet imagery over the midline near Cz. These three
            areas are far enough apart on the scalp to be told apart, so they map to three game controls.
          </P>
          <P>
            Before the headset exists, public data can answer the design questions it depends on. This report
            addresses five of them:
          </P>
          <List
            ordered
            items={[
              'Does a 16-channel layout concentrated over motor cortex outperform the team’s 19-channel 10-20 layout?',
              'Which classical decoding pipeline is most accurate?',
              'How much accuracy is lost when the decoder decides on shorter windows of data, which makes the game more responsive?',
              'How well does a decoder trained on other people work on a new user?',
              'Does Euclidean Alignment [2] improve accuracy on new users?',
            ]}
          />
        </ReportSection>

        <ReportSection id="methods" title="2. Methods">
          <P>All experiments used offline public data, the same preprocessing for every pipeline, and accuracy as the metric.</P>

          <ReportSubsection title="2.1 Dataset">
            <P>
              The PhysioNet EEG Motor Movement/Imagery Dataset (EEGMMIDB) [3] contains 64-channel recordings at 160 Hz
              from 109 subjects. Subjects 88, 92, 100 and 104 were excluded because of known timing and sampling
              problems, as is common in the literature. Only imagery runs were used:
            </P>
            <Table
              caption="Imagery runs used from EEGMMIDB"
              head={['Runs', 'Cue T1', 'Cue T2', 'Used for']}
              rows={[
                ['4, 8, 12', 'Imagined left fist', 'Imagined right fist', 'Left and right classes'],
                [
                  '6, 10, 14',
                  'Imagined both fists',
                  'Imagined both feet',
                  'Feet class (T2); both fists only in the fists vs feet check',
                ],
              ]}
            />
            <P>
              The 3-class task combines left and right from runs 4, 8 and 12 with feet from runs 6, 10 and 14. Because
              feet trials come from different recording runs than left and right trials, two 2-class tasks with both
              classes from the same runs were also evaluated: left vs right, and both fists vs feet (Section 5.1
              explains why).
            </P>
          </ReportSubsection>

          <ReportSubsection title="2.2 Electrode layouts">
            <Table
              caption="Electrode layouts compared"
              head={['Layout', 'Channels']}
              rows={[
                [
                  'std19 (team’s choice)',
                  'Fp1, Fp2, F7, F3, Fz, F4, F8, T7, C3, Cz, C4, T8, P7, P3, Pz, P4, P8, O1, O2',
                ],
                ['motor16', 'FC3, FC1, FCz, FC2, FC4, C5, C3, C1, Cz, C2, C4, C6, CP3, CPz, CP4, Fp1'],
                ['all64', 'Every recorded channel (upper-bound reference)'],
              ]}
            />
            <P>
              std19 is the standard 10-20 montage, with T3, T4, T5 and T6 renamed to their modern names T7, T8, P7 and
              P8. Ear references A1 and A2 are not recorded channels. All tests after the layout comparison used std19.
            </P>
          </ReportSubsection>

          <ReportSubsection title="2.3 Preprocessing">
            <P>
              Each subject&apos;s runs were concatenated, channel names standardized, and the selected channels kept. The
              continuous signal was bandpass filtered from 8 to 30 Hz (MNE default FIR filter, zero-phase) to retain mu
              and beta activity. Epochs were cut from 0.5 s to 2.5 s after each cue (a 2.0 s window), skipping the first
              0.5 s to avoid the visual response to the cue. No baseline correction or artifact rejection was applied.
            </P>
          </ReportSubsection>

          <ReportSubsection title="2.4 Decoding pipelines">
            <P>Each pipeline has a feature extraction step followed by a classifier.</P>
            <List
              items={[
                'CSP + LDA: CSP with 6 components and Ledoit-Wolf regularization, log-variance features, LDA classifier.',
                'CSP + SVM: the same CSP features with an RBF-kernel support vector machine.',
                'Riemannian: per-trial covariance matrices estimated with Oracle Approximating Shrinkage, projected onto the tangent space at their Riemannian mean, and classified with logistic regression [4].',
              ]}
            />
          </ReportSubsection>

          <ReportSubsection title="2.5 Euclidean Alignment">
            <P>
              For each subject separately, the trial covariance matrices were averaged to give a reference matrix, and
              every trial was multiplied by its inverse square root [2]:
            </P>
            <div
              role="math"
              aria-label="R bar equals one over n times the sum from i equals 1 to n of X i times X i transpose. X tilde i equals R bar to the power negative one half times X i."
              className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 rounded-md border border-border px-6 py-5 font-serif text-lg text-foreground"
            >
              <span>
                R̄ = <span className="italic">(1/n)</span> Σ<sub>i=1</sub>
                <sup>n</sup> X<sub>i</sub>X<sub>i</sub>
                <sup>T</sup>
              </span>
              <span>
                X̃<sub>i</sub> = R̄<sup>−1/2</sup> X<sub>i</sub>
              </span>
            </div>
            <P>
              After alignment, each subject&apos;s average covariance is the identity matrix. Alignment uses no labels, so
              applying it to test subjects matches how it would be used with a new player.
            </P>
          </ReportSubsection>

          <ReportSubsection title="2.6 Evaluation">
            <List
              items={[
                'Within-subject: for each of subjects 1 to 20, stratified 5-fold cross-validation (shuffled, random seed 42), then the mean over subjects. Each subject gets their own model, equivalent to a user who has completed a calibration session.',
                'Cross-subject: subjects 1 to 40 pooled and split with 5-fold GroupKFold by subject, so no subject appears in both training and testing. Equivalent to a new user with no calibration.',
              ]}
            />
            <P>
              Chance level is 33.3% for the 3-class task and 50% for the 2-class tasks. Software: Python 3.13, MNE
              1.13.2, scikit-learn 1.7.2 and pyRiemann, run in Jupyter on macOS.
            </P>
          </ReportSubsection>
        </ReportSection>

        <ReportSection id="results" title="3. Results">
          <P>
            All values are mean accuracy across subjects. Chance is 33.3% for 3-class and 50% for the 2-class tasks.
          </P>

          <ReportSubsection title="3.1 Electrode layouts">
            <P>
              The two layouts performed within 1 point of each other on both 2-class tasks; the 3-class gap in favour
              of std19 did not hold once the session confound was removed.
            </P>
            <Table
              caption="Electrode layout comparison, CSP + LDA, within-subject, subjects 1-20"
              head={['Task (CSP + LDA, within-subject, subjects 1-20)', 'motor16', 'std19']}
              rows={[
                ['3-class', '53.5%', '58.7%'],
                ['Left vs right', '57.9%', '58.1%'],
                ['Both fists vs feet', '68.1%', '67.3%'],
              ]}
            />
            <P>
              A trial run on subjects 1 to 3 had ranked motor16 ahead (70.6% vs 68.1%, with all64 at 77.1%), which
              shows how much a three-subject average can mislead. The all64 reference was not run on 20 subjects.
            </P>
          </ReportSubsection>

          <ReportSubsection title="3.2 Decoding pipelines">
            <P>
              The Riemannian pipeline was the most accurate within subjects on all three tasks, by 3 to 4 points over
              CSP + LDA. The classifier after CSP made little difference.
            </P>
            <Table
              caption="Pipeline comparison, std19, within-subject, subjects 1-20"
              head={['Pipeline (std19, within-subject, subjects 1-20)', '3-class', 'Left vs right', 'Fists vs feet']}
              rows={[
                ['CSP + LDA', '58.7%', '58.1%', '67.3%'],
                ['CSP + SVM', '57.1%', '59.3%', '68.8%'],
                ['Riemannian', '62.7%', '62.2%', '70.9%'],
              ]}
            />
            <P>
              Rerunning the notebook reproduced these values exactly, and CSP + LDA matched the layout test, confirming
              the setup was consistent between experiments.
            </P>
          </ReportSubsection>

          <ReportSubsection title="3.3 New users and Euclidean Alignment">
            <P>
              On subjects unseen in training, Euclidean Alignment improved every pipeline on every task, by 4.1 to 8.2
              points. With alignment, the two pipelines performed about the same.
            </P>
            <Table
              caption="Cross-subject results with and without Euclidean Alignment, std19, subjects 1-40, 2.0 s window"
              head={['Pipeline (std19, cross-subject, subjects 1-40, 2.0 s)', '3-class', 'Left vs right', 'Fists vs feet']}
              rows={[
                ['Riemannian, no alignment', '42.8%', '58.8%', '61.1%'],
                ['Riemannian, with alignment', '48.7%', '65.1%', '66.0%'],
                ['CSP + LDA, no alignment', '45.7%', '59.8%', '59.5%'],
                ['CSP + LDA, with alignment', '49.8%', '64.9%', '67.7%'],
              ]}
            />
            <P>
              With alignment, left vs right accuracy on unseen subjects (65.1%) exceeded the within-subject result for
              the same pipeline (62.2%). The 3-class task fell the most when moving to unseen subjects, from 62.7% to
              48.7% for the Riemannian pipeline.
            </P>
          </ReportSubsection>
        </ReportSection>

        <ReportSection id="discussion" title="5. Discussion">
          <P>
            The results support keeping the 19-channel layout, aligning every user before decoding, and using a 1.5 s
            decision window; they also show that 3-class results on this dataset need a control before they are
            trusted.
          </P>

          <ReportSubsection title="5.1 The session confound">
            <P>
              In EEGMMIDB, every feet trial comes from runs 6, 10 and 14, and no left or right trial does. Anything
              that differs between those recording runs, such as fatigue, blink rate, gaze or electrode settling,
              therefore differs between feet and the other classes. A decoder can partly learn which run a trial came
              from instead of which movement was imagined, and that shortcut would not exist in a game where all three
              commands are mixed in one session.
            </P>
            <P>
              The layout test shows the effect. std19 led motor16 by 5.2 points on the 3-class task, yet the two were
              within 1 point on left vs right and on fists vs feet, both of which draw their two classes from the same
              runs. std19 has more channels over the forehead (Fp1, Fp2, F7, F8) and the back of the head (O1, O2),
              which pick up eye movements and the alpha rhythm tied to alertness, so it is plausibly better placed to
              detect run differences. The 3-class within-subject figures in this report are likely inflated by the
              same mechanism, which would also explain why 3-class accuracy dropped the most for unseen subjects: run
              differences specific to one person do not transfer to another.
            </P>
          </ReportSubsection>

          <ReportSubsection title="5.2 Implications for the headset">
            <List
              items={[
                'Layout: no measurable advantage for the motor-focused 16-channel layout, so std19 is a sound choice. It also keeps forehead channels for detecting eye artifacts and occipital channels for other paradigms such as SSVEP.',
                'New users: with alignment and no labelled calibration, a new user can expect about 49% on 3 classes and about 65% on clean 2-class tasks. Alignment needs only a short unlabelled recording, so it should be part of every session.',
                'Pooled data: aligned data from 32 other people produced a better left vs right decoder than each person’s own trials, which supports pretraining on public data and adapting to each user rather than training from scratch.',
                'Decoder choice: Riemannian decoding is best when trained on the user, while both pipelines tie on new users and at short windows. CSP + LDA remains a useful, simpler baseline.',
                'Game design: a 1.5 s window, updated every 0.25 s, is a reasonable starting point. At under 50% on 3 classes without calibration, the game should act only on confident predictions and tolerate occasional wrong moves.',
              ]}
            />
          </ReportSubsection>
        </ReportSection>

        <ReportSection id="limitations" title="6. Limitations and future work">
          <P>
            The main limits are the dataset&apos;s run structure, the number of subjects, and the gap between offline
            lab data and a live headset.
          </P>

          <ReportSubsection title="Limitations">
            <List
              items={[
                'Session confound: 3-class results on EEGMMIDB mix decoding of imagery with decoding of recording runs (Section 5.1). The 2-class controls are the more reliable comparisons.',
                'Sample size: 20 subjects within-subject and 40 cross-subject. Differences of 1 to 2 points are within the noise of these averages; the 3 to 8 point effects reported for Riemannian decoding and alignment are more robust.',
                'Few trials per subject: EEGMMIDB has three short runs per task, which limits within-subject training and favours methods that cope with little data.',
                'Offline filtering: the zero-phase filter uses future samples, which a live system cannot. Live accuracy at the same window will be somewhat lower.',
                'No artifact handling: trials were not cleaned of blinks or muscle activity.',
                'Lab equipment: EEGMMIDB was recorded with a research-grade cap. The WatoLink headset will differ in noise, contact quality and sampling rate.',
              ]}
            />
          </ReportSubsection>

          <ReportSubsection title="Future work (from the test plan)">
            <List
              ordered
              items={[
                'EEGNet [5]: train on many subjects, compare with the classical pipelines on the same cross-subject split.',
                'Fine-tuning: adapt the pretrained network to each new user with a short labelled calibration, and compare against a classical decoder trained only on that calibration.',
                'A dataset without the confound: repeat the 3-class comparisons on a dataset where all three classes are mixed within sessions, such as Weibo 2014.',
                'Larger samples: confirm key results on all 105 usable EEGMMIDB subjects.',
                'WatoLink recordings: record team members with a Graz-style cue paradigm, then repeat the best pipeline with causal filtering and test it live in the game.',
              ]}
            />
          </ReportSubsection>
        </ReportSection>

        <ReportSection id="references" title="References">
          <ol className="flex list-decimal flex-col gap-3 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li className="pl-1">
              G. Pfurtscheller and F. H. Lopes da Silva, &quot;Event-related EEG/MEG synchronization and
              desynchronization: basic principles,&quot; Clinical Neurophysiology, vol. 110, no. 11, 1999.
            </li>
            <li className="pl-1">
              H. He and D. Wu, &quot;Transfer learning for brain-computer interfaces: A Euclidean space data alignment
              approach,&quot; IEEE Transactions on Biomedical Engineering, 2020.{' '}
              <a
                href="https://arxiv.org/abs/1808.05464"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-4"
              >
                arXiv:1808.05464
              </a>
            </li>
            <li className="pl-1">
              G. Schalk, D. J. McFarland, T. Hinterberger, N. Birbaumer and J. R. Wolpaw, &quot;BCI2000: A
              general-purpose brain-computer interface (BCI) system,&quot; IEEE Transactions on Biomedical Engineering,
              2004. Dataset:{' '}
              <a
                href="https://physionet.org/content/eegmmidb/1.0.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-4"
              >
                EEG Motor Movement/Imagery Dataset, PhysioNet
              </a>
            </li>
            <li className="pl-1">
              A. Barachant, S. Bonnet, M. Congedo and C. Jutten, &quot;Multiclass brain-computer interface
              classification by Riemannian geometry,&quot; IEEE Transactions on Biomedical Engineering, 2012.
            </li>
            <li className="pl-1">
              V. J. Lawhern et al., &quot;EEGNet: A compact convolutional neural network for EEG-based brain-computer
              interfaces,&quot; Journal of Neural Engineering, 2018.{' '}
              <a
                href="https://arxiv.org/abs/1611.08024"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-4"
              >
                arXiv:1611.08024
              </a>
            </li>
          </ol>
        </ReportSection>
      </article>
    </main>
  )
}
