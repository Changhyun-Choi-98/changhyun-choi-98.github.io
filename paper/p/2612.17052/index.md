---
layout: paper-brief
nav_exclude: true
section: paper
title: "Diagnose Before You Distill: Few-Step World-Action Models Without Training"
description: "Adjusting noise in LingBot-VA’s predicted video enabled 88.6% success on randomized RoboTwin trials without retraining. The fix raised Flash-WAM from 84% to 88.2%."
paper_id: "arxiv:2612.17052"
permalink: /paper/p/2612.17052/
comment_id: paper-2612.17052
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Zihan Su"]
affiliations: ["Harvard University"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.17052v1
aliases: ["Re-noise-and-label", "LingBot-VA", "Flash-WAM", "Fast-WAM", "RealtimeWAM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.17052v1
  - label: Full text and appendices
    url: https://arxiv.org/html/2612.17052v1
summary: "Changing how LingBot-VA passes a one-step prediction of the future to its action model raised success to 88.6% on randomized RoboTwin scenes. The released distilled student scored 84.0% and reached 88.2% with the same correction."
summary_ko: "한 스텝으로 예측한 미래 영상을 action model에 건네는 방식을 보정하자 RoboTwin 무작위 장면에서 LingBot-VA의 성공률이 88.6%로 올랐다. 공개된 증류 학생 모델은 84.0%, 같은 보정을 적용한 학생 모델은 88.2%였다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.method, family.wam, acceleration.step-reduction, goal.inference-acceleration]
featured_tags: [family.wam, acceleration.step-reduction, trainstage.training-free, bench.robotwin-2-0, bench.libero]
conditions:
  - label: "LingBot-VA · released sequential sampler and direct step reduction · clean and randomized RoboTwin 2.0"
    source: "§§3–5.1, Tables 1a and 2a, Fig. 2, Tables C4 and C6"
    tags: [methodrole.baseline, family.wam, taskgen.video-prediction, inference.multi-step, execution.action-chunking, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, cameraview.multi-view, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "LingBot-VA · re-noise-and-label before caching the current video chunk · randomized block sorting and pooled tasks"
    source: "§5.1, Fig. 2, Tables 2–3, App. D.2.1–D.2.7"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, inference.single-step, evalenv.simulation, bench.robotwin-2-0, task.pick-and-place, scenario.tabletop, armcount.bimanual, modality.language, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
  - label: "LingBot-VA · video noise and label varied independently on 999 paired randomized episodes"
    source: "Table 2b and App. D.2.10, Table D4"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "LingBot-VA · same-state video and action probe with repeated initial noise"
    source: "App. D.1, Fig. D1 and Table D1"
    tags: [methodrole.ablation, bench.robotwin-2-0, evalenv.offline-replay, stage.offline-assessment, protocol.open-loop-prediction, probe.input-perturbation, probe.controlled-ablation, action.joint-position]
  - label: "Flash-WAM · released LingBot-VA distilled student, supplied inference recipe"
    source: "§6, Table 3, App. H.1.2–H.1.3"
    tags: [methodrole.baseline, family.wam, transfer.distillation, acceleration.policy-distillation, inference.distillation-based-sampling, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Flash-WAM · re-noise-and-label applied to the same distilled student"
    source: "Table 3, Table C6 and App. H.1.3"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, adapt.frozen-backbone, trainstage.training-free, transfer.distillation, inference.distillation-based-sampling, evalenv.simulation, bench.robotwin-2-0, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Fast-WAM · residual action noise added, cancelled, or reduced by changing the start label"
    source: "§5.3, Fig. 3, Tables F1, F2 and F6"
    tags: [methodrole.ablation, mechanism.flow-matching, objective.velocity-prediction, inference.single-step, probe.controlled-ablation, probe.input-perturbation, evalenv.simulation, bench.robotwin-2-0, action.joint-position, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Fast-WAM · single action step at the corrected starting timestep 992 · clean RoboTwin 2.0"
    source: "§§5.3 and 6, Table 3 and App. F.1"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, inference.single-step, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "RealtimeWAM distilled student of Fast-WAM · clean RoboTwin 2.0"
    source: "§6, Table 3, App. H.1.4"
    tags: [methodrole.baseline, transfer.distillation, inference.single-step, probe.matched-baseline, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "X-WAM and Motus · two sampler steps against each released model · clean and randomized RoboTwin 2.0"
    source: "§§3–4, Table 1a, App. G.2 and Table C6"
    tags: [methodrole.baseline, family.wam, inference.multi-step, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
  - label: "Fast-WAM on four LIBERO suites and LingBot-VA on LIBERO-Long · released versus few-step inference"
    source: "§§3–4, Table 1b and App. C.2, Tables C2–C3"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.17052/images/diagnosis-overview.webp
    alt:
      en: "Three points in the video-to-action sampler where a single denoising step changes the result, with example success rates for each repair."
      ko: "Video denoiser, video와 action 사이의 입력, action denoiser에서 각각 나타난 한 스텝 실패와 보정 후 성공률."
    caption:
      en: "Read each column from its position in the sampler to the intervention below. The guidance and video-conditioning examples use LingBot-VA. The right-hand intervention changes the starting level for Fast-WAM actions."
      ko: "각 열에서 sampler의 어느 부분을 바꾸었는지 위에서 아래로 읽는다. 왼쪽과 가운데는 LingBot-VA의 guidance와 video conditioning, 오른쪽은 Fast-WAM의 action 시작 noise level을 바꾼 결과다."
    locator: "Fig. 1 · p. 3"
    source: https://arxiv.org/pdf/2612.17052v1#page=3
  - image: /paper/p/2612.17052/images/block-sorting.webp
    alt:
      en: "Predicted head-camera frames and two simulated block-sorting rollouts, with a timeout at step 1,200 and successful placement at step 578."
      ko: "Head camera의 예측 frame과 블록 정렬 시뮬레이션 두 궤적. 한쪽은 1,200스텝에서 종료되고 다른 쪽은 578스텝에 성공한다."
    caption:
      en: "The upper panel shows video predictions. The lower panel shows what the simulated arms actually did with the same scene seed and instruction. Each row samples its own episode at evenly spaced times, so the step numbers differ by row."
      ko: "위는 예측한 영상이고 아래는 같은 장면 seed와 지시를 받은 시뮬레이션 팔의 실제 움직임이다. 아래 두 행은 각 episode에서 균등하게 시점을 골라 같은 열이라도 스텝 번호가 다르다."
    locator: "Fig. 2 · p. 5"
    source: https://arxiv.org/pdf/2612.17052v1#page=5
  - image: /paper/p/2612.17052/images/action-noise-interventions.webp
    alt:
      en: "Residual action noise versus starting level, opposing noise interventions on Fast-WAM, and success rates following each correction."
      ko: "시작 level에 따른 action 잔류 잡음, Fast-WAM에서 잡음을 더하거나 뺀 두 개입, 보정별 성공률."
    caption:
      en: "In the middle panel, injecting the measured noise component damages ten-step actions, and removing it helps one-step actions on the same 500 clean episodes. The right panel distinguishes noise cancellation from moving the starting timestep."
      ko: "가운데는 같은 clean episode 500개에서 측정한 잡음 성분을 ten-step action에 더하거나 one-step action에서 뺀 결과다. 오른쪽에서는 잔류 잡음을 상쇄하는 방법과 시작 timestep을 옮기는 방법을 따로 비교한다."
    locator: "Fig. 3 · p. 7"
    source: https://arxiv.org/pdf/2612.17052v1#page=7
---

## At a Glance

- **Problem.** A robot may fail when a world-action model takes only one denoising step. That failure leaves open whether the model needs more training or receives a misleading input at inference.
- **Contribution.** The paper tests four released models, locates failures in LingBot-VA and Fast-WAM, and recovers much of the lost task success by changing how the existing samplers run.
- **Mechanism.** LingBot-VA can pass a one-step video estimate to its action denoiser as if it were a clean sample. Mixing fresh noise into the estimate and supplying the corresponding noise label changes the action without another network evaluation.
- **Evidence.** On 2,399 paired randomized RoboTwin 2.0 episodes, corrected LingBot-VA succeeded in 88.6%, the released Flash-WAM student in 84.0%, and the student with the same correction in 88.2%.
- **Limitation.** All rollouts used simulators. The loss at one step varied by model and benchmark, and a distilled Fast-WAM student retained an advantage on clean RoboTwin scenes.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### What the robot receives when a video step disappears

Consider a two-arm robot asked to arrange three blocks by size in the center of a table. A world-action model can use the visible state and the instruction to predict a short stretch of future video, then use that prediction to generate a sequence of actions. A denoising step is one update inside that calculation. It takes several simulator steps to execute the resulting motions. Keeping these units separate matters here. The robot can spend hundreds of steps moving blocks even though its policy uses just one update to predict each new video chunk. The released LingBot-VA configuration on RoboTwin uses 25 guided video updates and 50 action updates per prediction. The experiment in Figure 2 uses one unguided video update and two action updates. [§§3–5 and Figure 2, pp. 2–5](https://arxiv.org/pdf/2612.17052v1#page=5)

At the start of the episode, the model has the instruction and camera observations. Its cache contains no previously generated video. The video pathway predicts future image latents, numerical representations on which the denoiser operates. The simulated camera views include a head camera and wrist cameras. Figure 2 shows the head-camera view. From the same state, four updates with two different draws of noise can produce different plausible future frames. A single update tends to give a much less variable prediction. In an ideal flow-matching model, one Euler step all the way from independent Gaussian noise to zero noise returns the conditional mean given the observed history. If the arm can move to different places, an average can put a faint arm between plausible poses. In the learned model, one-step predictions retained only 6–11% of the variance of four-step samples across initial noises. They also differed measurably from the average of the four-step predictions. [§5.1 and Proposition 1, p. 4](https://arxiv.org/pdf/2612.17052v1#page=4) · [Appendices D.4.3 and E.1, pp. 26–27](https://arxiv.org/pdf/2612.17052v1#page=26)

The next calculation determines what that picture means to the action pathway. In the released inference code, a forward pass writes the video representation to a cache with noise label zero. That label accompanied clean video during training. The proposed intervention changes two inputs to this existing pass. It takes 0.375 times the one-step latent estimate and adds 0.625 times a fresh, independent draw of standard Gaussian noise. It sets the noise label to 0.625, a level within the training range and the median among noise-augmented training examples. The action pathway reads the keys and values computed at each self-attention layer during the cache write. It uses that information to denoise its action chunk in two updates. The simulator executes the commands, and the next prediction starts from observations of the scene those commands produced. All of this uses the released model weights. The training procedure applied noise to the whole conditioning video, whereas the inference correction applies it to the current chunk alongside its clean history. [Appendix B, p. 14](https://arxiv.org/pdf/2612.17052v1#page=14) · [Appendix D.2.1–D.2.3, pp. 22–23](https://arxiv.org/pdf/2612.17052v1#page=22)

In the block-sorting episode, the clean-labelled run carried the large block out of view and reached the 1,200-step limit, while the corrected run completed the size ordering at step 578. These are simulator observations of the executed trajectories. The predicted frames appear separately at the top of Figure 2. The runs shared the starting scene seed and language instruction and came from two experimental batches. To select a case, the author first chose the task with the most disagreements in the specified direction, then the lowest-numbered such episode for that task. The example illustrates how the trajectories diverged. The frequency of that outcome must come from the full episode lists. [Figure 2, p. 5](https://arxiv.org/pdf/2612.17052v1#page=5) · [Appendix D.2.6, p. 23](https://arxiv.org/pdf/2612.17052v1#page=23)

{% assign scene_figure = page.figures[1] %}
{% include paper-figure.html figure=scene_figure lang="en" %}

### Which part of the intervention changes the action?

Separate switches for the latent and its label make that question testable. On the same 999 randomized episodes in a single batch, keeping the one-step estimate and its clean label gave 80.9% success. Changing just the label to 0.625 raised success to 87.6%. Adding noise to the latent while retaining the clean label drove success down to 5.4%. Changing both together raised it to 91.3%. The label alone accounts for 6.7 percentage points, and adding the matching noise on top of that contributes another 3.7. The intervention also preserves consequential visual content. On 100 paired episodes from five difficult tasks, another test kept the label and added noise fixed at level 0.833 and substituted the prediction from a different episode of the same task at the same chunk index. Success fell from 80.0% with the episode's own predicted content to 16.0%. The substitution also breaks agreement with the observed history, so the test leaves open exactly which feature of the video the action pathway uses. [Table 2b, p. 6](https://arxiv.org/pdf/2612.17052v1#page=6) · [Appendices D.2.10–D.3, p. 25](https://arxiv.org/pdf/2612.17052v1#page=25)

## Findings

### What changes when the student receives the same correction?

The comparison starts from matched tasks, scene seeds and instructions. In randomized RoboTwin scenes, the first 20 tasks contributed 999 valid pairs after one unstable scene setup was excluded. Another 28 tasks added 1,400 pairs. Table 2a reports that the uncorrected one-video-step setting rose from 80.5% to 91.1% with the correction on the initial tasks and from 77.7% to 86.8% on the additional tasks. On the 1,000 clean episodes in the initial set the gain was only 0.6 points, with a 95% interval from −1.3 to +2.5. Table 2b's 80.9% and 91.3% come from the separate four-way comparison within one batch. Even matched initial states can end differently when a configuration is rerun, which is why the paper reports the batch and preserves these separate comparisons. [Table 2, p. 6](https://arxiv.org/pdf/2612.17052v1#page=6) · [Appendices A and D.2, pp. 12–13 and 23–24](https://arxiv.org/pdf/2612.17052v1#page=23)

Flash-WAM replaces the original model's transformer with a distilled student. It already runs without guidance, with one video step and two action steps. The author used the stronger of the student's two documented inference recipes, as checked on clean scenes. On the 48 randomized tasks, the paired differences are calculated from the underlying outcomes before rounding. In the table below, the success rates summarize the 2,399 episode pairs. The timing column comes from a separate measurement of the same inference configurations on a single uncompiled A100-SXM-64GB, with three timed episodes per configuration. [Table 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [Table C4, pp. 17–18](https://arxiv.org/pdf/2612.17052v1#page=18) · [Appendix H.1.2, p. 37](https://arxiv.org/pdf/2612.17052v1#page=37)

| One video step and two action steps | Task success | Server inference per second of executed motion |
| --- | ---: | ---: |
| Original LingBot-VA with re-noise-and-label | 88.6% | 0.203 s |
| Distilled Flash-WAM with its released recipe | 84.0% | 0.208 s |
| The same Flash-WAM student with re-noise-and-label | 88.2% | 0.203 s |

Corrected LingBot-VA led the released student by 4.6 percentage points, with a paired 95% interval of +3.1 to +6.2. Applying the same correction to the student raised its success by 4.3 points and left it 0.4 points below the corrected original, with a paired 95% interval from −1.8 to +1.0. The latter interval allows a small advantage for either model. The 10.3-fold speedup uses the released 25-video-step, 50-action-step LingBot-VA as its reference. Its server spent 2.10 seconds on inference for each second of executed robot motion, compared with 0.203 for the corrected original. The released and corrected students took 0.208 and 0.203 seconds on that same scale. The study reports one pooled timing value per setting and provides no estimate of timing variation. [Table 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [Tables C4 and C6, pp. 18–20](https://arxiv.org/pdf/2612.17052v1#page=18)

### Where a different diagnosis changes the comparison

Strong classifier-free guidance can itself create a one-step failure. Guidance scales up the difference between the model's conditioned and unconditioned predictions. Applied once at full noise, it extrapolates the prediction with no later video update to refine it. In LingBot-VA's clean-scene step sweep, using the released guidance scale of five on one video step gave 69.8% success. Disabling guidance gave 92.4%. Its effect was small at two or 25 video steps. Fast-WAM illustrates a different failure because it bypasses future video generation at inference. When its action denoiser takes one update from pure noise, a component proportional to the initial noise leaks into the joint commands and can make the movement jitter. On the same 500 clean episodes, adding that component to ten-step actions reduced success from 93.4% to 79.6%. Removing it from one-step actions increased success from 68.4% to 85.0%. The two interventions give independent directions in which the proposed mechanism can change behavior. [§§5.2–5.3, pp. 5–6](https://arxiv.org/pdf/2612.17052v1#page=5) · [Figure 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7)

{% assign action_figure = page.figures[2] %}
{% include paper-figure.html figure=action_figure lang="en" %}

Moving the starting timestep from 1000 to 992 while retaining the same noise input also reduces a systematic offset in Fast-WAM. Across 2,400 paired clean RoboTwin episodes, this one-step original reached 89.1% in 0.098 seconds per second of motion. Its distilled RealtimeWAM student reached 91.7% in 0.100 seconds. The paper reports a paired difference of −2.5 points for the corrected original, with a 95% interval from −3.8 to −1.3. The benchmark matters too. On four LIBERO suites, Fast-WAM scored 97.3% with ten action steps and 95.9% with one across 1,000 paired episodes. LingBot-VA on 500 LIBERO-Long pairs scored 97.8% with its released settings and 98.0% with one unguided video step and two action steps. A substantial one-step loss occurred on RoboTwin even though the tested LIBERO settings retained most of their task success. [Table 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [Table C2, pp. 16–17](https://arxiv.org/pdf/2612.17052v1#page=17)

## Further Analysis

The reusable comparison is to give both the original model and its distilled student the same change at inference and to measure the gain within each. For a first latency target, the four-model RoboTwin sweep found that two steps per denoiser cost at most 2.9 success points on average, with larger losses on individual difficult tasks. [Table 1, p. 3](https://arxiv.org/pdf/2612.17052v1#page=3) · [Table C5, p. 18](https://arxiv.org/pdf/2612.17052v1#page=18)

**Limitation (author).** The action-conditioning result is strongest within the LingBot-VA family, the experiments used simulation, and the source of the larger loss in randomized scenes remains unresolved. [§7, p. 8](https://arxiv.org/pdf/2612.17052v1#page=8)

**Proposed check.** Repeat the block task on a physical robot with the same action horizon and camera views, crossing the noise and label settings while recording both the first action divergence and completion time.

### Related Papers

- [What the second network call changes in Minimal Iterative Policy](/paper/p/2512.01809/)
- [How FAR generates an action chunk in one pass](/paper/p/2612.07966/)
- [How Ψ₀.₁ steers a humanoid using a predicted camera view](/paper/p/2612.06431/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** World-action model의 denoising을 한 스텝으로 줄인 뒤 로봇이 실패해도, 추가 학습이 필요한지 inference 중 다음 모듈에 건넨 입력이 잘못됐는지는 구별하기 어렵다.
- **기여.** 공개 모델 네 개에서 스텝 수를 줄인 뒤 LingBot-VA와 Fast-WAM의 실패 원인을 찾아, 학습을 추가하지 않고 sampler를 바꾸는 것만으로 task success를 상당 부분 회복했다.
- **핵심 원리.** LingBot-VA는 한 스텝으로 만든 영상 추정치를 깨끗한 영상 sample로 표시해 action denoiser에 건넨다. 추정치에 새 noise를 섞고 그 수준을 입력 label에 반영하면 network 호출을 추가하지 않고 행동을 바꿀 수 있다.
- **검증.** RoboTwin 2.0 무작위 장면의 2,399개 paired episode에서 성공률은 보정한 LingBot-VA 88.6%, 공개 Flash-WAM 학생 84.0%, 같은 보정을 한 학생 88.2%였다.
- **한계.** 모든 rollout은 시뮬레이션에서 진행했다. 한 스텝의 손실은 모델과 benchmark에 따라 달랐고, RoboTwin clean 장면에서 Fast-WAM 계열은 증류 학생이 여전히 앞섰다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 영상 denoising을 한 스텝으로 줄이면 로봇에는 무엇이 전달될까

두 팔을 가진 로봇이 크기가 다른 블록 세 개를 테이블 가운데에 크기순으로 놓는 장면을 생각해 보자. World-action model은 카메라로 본 장면과 지시를 바탕으로 가까운 미래의 영상을 예측하고, 그 영상을 참고해 연속된 동작 묶음인 action chunk를 만든다. 여기서 denoising 한 스텝은 영상을 예측하거나 action을 계산하는 도중 추정치를 한 번 갱신한다는 뜻이다. 시뮬레이터 안에서 팔을 실제로 한 번 움직이는 스텝은 별도의 단위다. 로봇은 새 영상 묶음을 예측할 때마다 한 번만 갱신하면서도 블록을 옮기는 데 수백 번의 시뮬레이션 스텝을 쓸 수 있다. RoboTwin에서 공개된 LingBot-VA의 기본값은 영상을 guidance와 함께 25스텝, action을 50스텝 denoising한다. 그림 2의 두 실행은 모두 영상을 guidance 없이 한 스텝, action을 두 스텝으로 계산한다. [§§3–5 및 그림 2, pp. 2–5](https://arxiv.org/pdf/2612.17052v1#page=5)

Episode가 시작되면 모델에는 지시문과 카메라 관측이 주어진다. 이때 cache에는 이전에 생성한 영상이 쌓여 있지 않다. Video 경로는 영상의 수치 표현인 latent를 이용해 다음 장면을 예측한다. 시뮬레이터에는 head camera와 wrist camera가 있고 그림 2에는 head camera 시점이 실렸다. 같은 장면에서 시작해 서로 다른 초기 noise로 각각 네 스텝을 계산하면 팔이 다른 위치에 있는 두 미래가 나올 수 있다. 한 스텝 예측에서는 초기 noise를 바꿔도 결과가 훨씬 덜 달라졌다. 이상적인 flow-matching 모델에서는 관측 이력이 주어졌을 때 독립적인 Gaussian noise에서 깨끗한 상태까지 한 번의 Euler update로 이동한 값이 가능한 미래들의 조건부 평균이 된다. 팔이 서로 다른 위치에 있을 수 있다면 그 중간에 반투명한 팔이 겹쳐 보일 수 있다. 실제 모델에서 초기 noise를 바꿨을 때 한 스텝 예측의 분산은 네 스텝 sample 분산의 6–11%였다. 반면 한 스텝의 결과와 네 스텝 sample의 평균 사이에는 측정 가능한 편차도 남았다. [§5.1 및 Proposition 1, p. 4](https://arxiv.org/pdf/2612.17052v1#page=4) · [부록 D.4.3 및 E.1, pp. 26–27](https://arxiv.org/pdf/2612.17052v1#page=26)

이제 이 영상을 보고 움직일 action 경로를 따라가 보자. 공개 코드에서는 forward pass 한 번으로 video 표현을 cache에 쓰면서 noise label을 0으로 지정한다. 학습 때에는 깨끗한 영상에 붙었던 값이다. 논문의 보정은 이 기존 연산에 들어가는 두 값을 바꾼다. 먼저 한 스텝으로 구한 예측 latent에 0.375를 곱하고, 별도로 새로 뽑은 표준 Gaussian noise에 0.625를 곱해 더한다. 다음으로 같은 forward pass에 들어가는 label을 0.625로 바꾼다. 이 수치는 학습 때 실제 사용한 범위 안에 있고, noise를 넣어 학습한 사례들에서 noise level의 중앙값에 해당한다. Action 경로가 읽는 것은 이 입력을 처리한 각 self-attention layer의 key와 value다. 이를 조건으로 action chunk를 두 번 갱신하고, 시뮬레이터가 명령을 실행한 뒤에는 움직임으로 달라진 장면을 관측해 다음 묶음을 예측한다. 전 과정에 공개된 weight를 그대로 사용한다. 학습 때에는 conditioning 영상 전체에 함께 noise를 넣었고, 여기서는 깨끗한 과거 이력과 함께 쓰는 현재 chunk에만 noise를 넣었다는 차이가 남는다. [부록 B, p. 14](https://arxiv.org/pdf/2612.17052v1#page=14) · [부록 D.2.1–D.2.3, pp. 22–23](https://arxiv.org/pdf/2612.17052v1#page=22)

블록 정렬에서 clean label을 쓴 실행은 큰 블록을 시야 밖으로 옮긴 뒤 1,200스텝 제한에 도달했고, 보정한 실행은 578스텝에 크기순 정렬을 마쳤다. 이 두 궤적은 시뮬레이터가 각 명령을 실행하면서 실제로 관측한 움직임이다. 모델이 예측한 frame은 그림 2의 위쪽에서 별도로 확인할 수 있다. 시작 장면을 정하는 seed와 언어 지시는 같고 실험 batch는 서로 달랐다. 저자는 결과를 보기 전에 한 방법만 성공하는 경우가 가장 많은 task를 고르고 그 task에서 해당하는 가장 작은 episode 번호를 택하는 규칙을 정했다. 이 규칙으로 나온 한 장면에서는 어느 시점에 경로가 갈라졌는지 볼 수 있다. 같은 개선이 다른 장면에서도 얼마나 자주 나타났는지는 아래 전체 episode의 집계에서 확인한다. [그림 2, p. 5](https://arxiv.org/pdf/2612.17052v1#page=5) · [부록 D.2.6, p. 23](https://arxiv.org/pdf/2612.17052v1#page=23)

{% assign scene_figure = page.figures[1] %}
{% include paper-figure.html figure=scene_figure lang="ko" %}

### Action을 바꾼 것은 latent에 더한 noise일까, label일까

두 입력을 따로 바꾼 네 가지 실험을 같은 batch에서 무작위 장면 999개에 반복했다. 한 스텝 추정치를 그대로 두고 clean label을 붙인 기준 성공률은 80.9%였다. 영상 값을 그대로 둔 채 label만 0.625로 바꾸자 87.6%로 올랐다. 반대로 영상에는 noise를 더했지만 clean label을 유지하면 5.4%까지 떨어졌다. 두 값을 함께 보정하면 91.3%였다. Label만 바꿔 6.7%p를 회복했고, 거기에 label과 일치하는 noise를 더했을 때 3.7%p를 추가로 얻은 셈이다. 그러면 보정한 뒤에도 영상의 내용이 필요할까. 어려운 다섯 task의 100개 paired episode에서 저자는 label과 noise level을 0.833으로 맞춘 채, 같은 task를 수행한 다른 episode의 같은 순번 chunk에서 예측 영상을 가져왔다. 자기 episode의 영상을 썼을 때 80.0%였던 성공률이 바꾸어 넣자 16.0%가 되었다. 다른 episode의 영상은 현재까지 관측한 이력과도 어긋난다. 따라서 action이 자기 장면의 시각 정보를 이용한다고는 말할 수 있지만, 예측된 움직임의 어느 부분을 읽었는지까지 판별하려면 다른 대조군이 필요하다. [표 2b, p. 6](https://arxiv.org/pdf/2612.17052v1#page=6) · [부록 D.2.10–D.3, p. 25](https://arxiv.org/pdf/2612.17052v1#page=25)

## 실험 결과

### 증류 학생에도 같은 보정을 적용하면 격차가 얼마나 남을까

RoboTwin 비교에서 고정한 것은 각 task의 장면 seed와 지시문이다. 처음 고른 20개 task의 무작위 장면에서 장면 생성이 불안정한 사례 한 개를 제외하고 999쌍이 남았다. 이후 28개 task에서 1,400쌍을 추가했다. 표 2a에 따르면 비디오를 한 스텝으로 줄인 원형을 보정했을 때 첫 task 묶음의 성공률은 80.5%에서 91.1%로, 추가 task에서는 77.7%에서 86.8%로 올랐다. 같은 첫 20개 task의 clean 장면 1,000개에서는 상승 폭이 0.6%p였고 95% 구간은 −1.3에서 +2.5%p였다. 앞서 네 조건을 분리한 표 2b의 80.9%와 91.3%는 한 batch에 모아 다시 실행한 결과다. 같은 초기 상태에서도 설정을 재실행하면 개별 episode의 성패가 바뀔 수 있기에 두 표는 batch와 분모를 따로 읽어야 한다. [표 2, p. 6](https://arxiv.org/pdf/2612.17052v1#page=6) · [부록 A, pp. 12–13](https://arxiv.org/pdf/2612.17052v1#page=12) · [부록 D.2, pp. 23–24](https://arxiv.org/pdf/2612.17052v1#page=23)

Flash-WAM은 원형 LingBot-VA의 transformer를 증류한 학생 모델로 교체한다. 학생은 이미 guidance 없이 video 한 스텝과 action 두 스텝으로 실행된다. 저자는 학생을 실행하는 두 가지 방식도 clean 장면에서 먼저 비교해, 성공률이 더 높았던 공개 inference recipe를 기준으로 삼았다. 아래 성공률은 무작위 장면 48개 task에서 짝지은 2,399개 episode의 결과이고, 모델 간 차이는 반올림 전의 짝별 성패로 계산했다. 옆 열의 시간은 같은 inference 설정을 별도로 측정한 값이다. A100-SXM-64GB 한 대에서 컴파일 없이 설정별로 세 episode씩 시간을 쟀다. [표 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [표 C4, pp. 17–18](https://arxiv.org/pdf/2612.17052v1#page=18) · [부록 H.1.2, p. 37](https://arxiv.org/pdf/2612.17052v1#page=37)

| Video 한 스텝과 action 두 스텝 설정 | Task 성공률 | 로봇 동작 1초당 서버 inference 시간 |
| --- | ---: | ---: |
| 원형 LingBot-VA에 re-noise-and-label 적용 | 88.6% | 0.203초 |
| 공개 recipe를 쓴 증류 학생 Flash-WAM | 84.0% | 0.208초 |
| 같은 Flash-WAM 학생에 re-noise-and-label 적용 | 88.2% | 0.203초 |

보정 원형이 공개 학생보다 앞선 폭은 4.6%p이고 paired 95% 구간은 +3.1에서 +6.2%p였다. 학생에도 같은 보정을 적용하면 학생의 성공률이 4.3%p 올라 보정 원형과의 차이가 −0.4%p로 좁혀지며, paired 95% 구간은 −1.8에서 +1.0%p다. 따라서 양쪽 모두 같은 보정을 받으면 어느 쪽이든 근소하게 앞설 가능성이 남는다. 논문의 10.3배 가속을 계산할 때 쓴 기준은 다단계 원형 LingBot-VA다. 기본값인 video 25스텝과 action 50스텝에서는 로봇 동작 1초를 생성하는 데 서버 inference가 2.10초 걸렸고, 보정 원형은 0.203초였다. 같은 단위로 공개 학생은 0.208초, 보정 학생은 0.203초였다. 설정별로 합산한 시간 하나를 보고했고 시간 측정치의 변동 폭은 제시하지 않았다. [표 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [표 C4와 C6, pp. 18–20](https://arxiv.org/pdf/2612.17052v1#page=18)

### 다른 모델과 과제에서는 어떤 실패를 먼저 살펴야 할까

Classifier-free guidance는 지시 등 조건을 넣고 얻은 예측과 조건을 빼고 얻은 예측의 차이를 확대한다. 순수 noise에서 단 한 번만 갱신할 때 차이를 크게 확대하면, 그 추정치를 다시 다듬을 video update가 남아 있지 않다. LingBot-VA의 clean 장면에서 한 스텝에 공개 기본 guidance scale인 5를 적용한 성공률은 69.8%였고, guidance를 끄면 92.4%였다. Video를 두 스텝이나 25스텝 쓴 경우에는 guidance의 영향이 작았다. 반면 Fast-WAM은 실행 중 미래 영상을 따로 만들지 않는다. 이 모델이 순수 noise에서 한 번에 action을 구하면 초기 noise에 비례하는 성분이 관절 명령에 남고 궤적이 떨릴 수 있다. 이를 확인하려고 같은 clean episode 500개에서 개입 방향을 뒤집었다. 열 스텝으로 계산한 action에 그 성분을 일부러 더하자 성공률이 93.4%에서 79.6%로 떨어졌고, 한 스텝 action에서 성분을 빼면 68.4%에서 85.0%로 올랐다. 두 결과를 함께 보면 잔류 noise가 실제 명령의 품질을 얼마나 떨어뜨리는지 판단할 수 있다. [§§5.2–5.3, pp. 5–6](https://arxiv.org/pdf/2612.17052v1#page=5) · [그림 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7)

{% assign action_figure = page.figures[2] %}
{% include paper-figure.html figure=action_figure lang="ko" %}

Fast-WAM에서는 noise 입력을 그대로 두고 시작 timestep을 1000에서 992로 옮기면 action의 체계적인 편차도 줄어든다. RoboTwin의 clean episode 2,400쌍을 합쳤을 때 이 한 스텝 보정 원형은 성공률 89.1%, 로봇 동작 1초당 inference 0.098초였다. 증류 학생 RealtimeWAM은 91.7%와 0.100초였고, 논문이 보고한 보정 원형의 짝별 차이는 −2.5%p였다. 95% 구간도 −3.8에서 −1.3%p로 학생 쪽이 높았다. Benchmark를 바꾸면 한 스텝에서 처음 잃는 성공률 자체도 달라진다. LIBERO 네 개 suite의 1,000쌍에서 Fast-WAM은 action 열 스텝 97.3%, 한 스텝 95.9%였다. LIBERO-Long의 500쌍에서 LingBot-VA는 공개 기본값 97.8%, guidance 없는 video 한 스텝과 action 두 스텝 98.0%였다. 저자가 RoboTwin에서 실패를 분석한 것은 이렇게 조건을 고정해 비교했을 때 한 스텝의 손실이 크게 드러난 benchmark였기 때문이다. [표 3, p. 7](https://arxiv.org/pdf/2612.17052v1#page=7) · [표 C2, pp. 16–17](https://arxiv.org/pdf/2612.17052v1#page=17)

## 추가 분석

이 연구에서 가져갈 만한 비교는 원형과 증류 학생 각각에 같은 inference 보정을 적용한 뒤, 모델별로 보정 전후의 이득을 재는 것이다. 첫 지연 시간 목표를 정할 때 기준으로 삼을 수 있는 네 모델의 RoboTwin 실험에서 denoiser당 두 스텝의 평균 성공률 감소는 최대 2.9%p였고 개별적으로 어려운 task에서는 그 폭이 더 컸다. [표 1, p. 3](https://arxiv.org/pdf/2612.17052v1#page=3) · [표 C5, p. 18](https://arxiv.org/pdf/2612.17052v1#page=18)

**한계(저자).** 영상과 action 사이 입력을 보정한 근거는 LingBot-VA 계열에 집중되며, 시뮬레이션의 무작위 장면에서 손실이 더 컸던 원인은 아직 밝혀지지 않았다. [§7, p. 8](https://arxiv.org/pdf/2612.17052v1#page=8)

**확인 제안.** 실물 로봇에서 같은 action horizon과 카메라 시점으로 블록 정렬을 반복하면서 noise와 label을 각각 켜고 꺼 보면, 첫 동작이 달라진 시점과 정렬 완료 시간에 미치는 영향을 함께 확인할 수 있다.

### 관련 논문

- [Minimal Iterative Policy에서 두 번째 호출이 바꾸는 것](/paper/p/2512.01809/)
- [FAR가 한 번의 추론으로 연속 동작을 생성하는 방법](/paper/p/2612.07966/)
- [Ψ₀.₁이 예측한 카메라 영상으로 휴머노이드의 이동을 제어하는 방법](/paper/p/2612.06431/)
