---
layout: paper-brief
nav_exclude: true
section: paper
title: "Sound2Place: Learning Gentle and Stable Robotic Placement from Contact Audio Rewards"
description: "Can sound teach a robot to set down a mug when cameras miss the contact? Sound2Place reports 82.22% success with audio rewards and 21.11% with visual rewards."
paper_id: "arxiv:2612.18391"
permalink: /paper/p/2612.18391/
comment_id: "paper-2612.18391"
date: '2026-12-14'
last_modified_at: 2026-12-18
published_on: '2026-12-11'
language: en
comments: true
authors: ["Chenyu Wang", "Yidi Li", "Liang Qin", "Yi Shi", "Yanwen Guo", "Dimitrios Kanoulas", "Weiwei Wan", "Kensuke Harada"]
affiliations: ["Taiyuan University of Technology", "The University of Osaka", "Nanjing University", "University College London"]
venue: "AAAI 2027 (authors’ project page)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18391v1
aliases: ["Sound2Place", "ReCAudio", "Gentle-to-Stable Policy Learning", "G2S-SAC"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18391v1
  - label: Project and videos
    url: https://sound2place.github.io/Sound2Place/
  - label: Code
    url: https://github.com/Sound2Place/Sound2Place-Code/tree/ca88f42a31e7038f80eaf960c2bc49790c396ffc
summary: "Sound2Place scores the impact and the sound that follows to teach a robot to put objects down gently. With the mug obscured and the same pretraining, 74 of 90 placements passed both audio checks after adaptation with audio rewards, compared with 19 of 90 after adaptation with visual rewards."
summary_ko: "Sound2Place는 물체가 닿는 순간의 소리와 그 뒤에 남는 소리로 로봇이 물체를 얼마나 부드럽게 내려놓았는지 평가한다. 같은 사전학습을 거쳐 머그컵이 가려진 환경에 적응시켰을 때 두 음향 기준을 모두 통과한 횟수는 audio reward를 쓴 경우 90회 중 74회, visual reward를 쓴 경우 90회 중 19회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, domain.signal-processing, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, goal.success-improvement, goal.robustness]
featured_tags: [modality.audio, learning.online-rl, transfer.sim-to-real, object.occlusion, evalenv.real-robot]
conditions:
  - label: "ReCAudio · fine-tune MMAudio on synchronized placement recordings"
    source: "PDF pp. 4–5, Fig. 3, Eqs. 9–12 and Experimental Setup"
    tags: [methodrole.proposed-method, lineage.pretrained, mechanism.flow-matching, backbone.transformer, backbone.mlp, fusion.film, adapt.module-addition, learning.supervised-learning, trainstage.fine-tuning, modality.language, datasource.real-world-data, dataunit.video-clip, dataunit.contact-event, alignment.time-synchronized, alignment.paired, annotation.contact-label, dataquality.calibration, metric.sample-count, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.measured, stage.data-collection]
      - [modality.audio, origin.measured, use.training-target, stage.data-collection]
  - label: "ReCAudio · 30 held-out real clips against paired recordings"
    source: "PDF pp. 5–6, Experimental Setup and Tables 1–2"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, datasource.real-world-data, exposure.held-out, dataunit.video-clip, dataunit.contact-event]
    sensors:
      - [modality.audio, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "ReCAudio · 314 MuJoCo videos with supplied event times and calibrated loudness targets"
    source: "PDF pp. 5–6, Tables 1–2"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, evalenv.simulation, sim.mujoco, datasource.simulation-data, datasource.synthetic-data, dataunit.video-clip, annotation.contact-label]
    sensors:
      - [modality.rgb, origin.simulated, stage.offline-assessment]
      - [modality.audio, origin.derived, stage.offline-assessment]
  - label: "MMAudio, FoleyCrafter, FRIEREN and MultiGen · paired real audio test"
    source: "PDF pp. 5–6, Table 1"
    tags: [methodrole.baseline, protocol.offline-evaluation, datasource.real-world-data, exposure.held-out, modality.audio]
  - label: "MMAudio, FoleyCrafter, FRIEREN and MultiGen · simulated contact test"
    source: "PDF pp. 5–6, Table 1"
    tags: [methodrole.baseline, protocol.offline-evaluation, evalenv.simulation, sim.mujoco, datasource.simulation-data, modality.audio]
  - label: "ReCAudio modules and loss terms · held-out audio comparisons"
    source: "PDF p. 6, Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, protocol.offline-evaluation, modality.audio, dataquality.calibration]
  - label: "ROBOTIS OMY · staged SAC with ReCAudio reward after release"
    source: "PDF pp. 4–6, Fig. 4, Eq. 13, Tables 3–4"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.single-arm, embodiment.fixed-base-arm, learning.online-rl, action.cartesian-delta, action.gripper-command, trainstage.pretraining, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score, dataquality.downstream-utility]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, origin.derived, use.training-target]
  - label: "ROBOTIS OMY · SAC trained with four alternative sound generators"
    source: "PDF p. 6, Table 3, Downstream Policy Utility"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, learning.online-rl, probe.matched-baseline, protocol.closed-loop-rollout, modality.audio, metric.success-rate, metric.task-score]
  - label: "ROBOTIS OMY · MuJoCo state reward with independent audio scoring"
    source: "PDF pp. 6–7, Table 4 and Cross-Domain Reward Transfer"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, probe.independent-judge, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [origin.privileged, use.training-target]
      - [modality.audio, origin.derived, use.verifier-input]
  - label: "Staged versus joint SAC, CEM exploration and reward term removal"
    source: "PDF pp. 6–7, Fig. 6"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, learning.online-rl, modality.audio, probe.controlled-ablation, metric.success-rate]
  - label: "DOBOT CR5-A · audio adaptation on four objects after A, V or AV pretraining"
    source: "PDF pp. 5 and 7, Eq. 14 and Table 5, unobstructed rows"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, scenario.tabletop, learning.online-rl, adapt.frozen-backbone, transfer.sim-to-real, transfer.domain-adaptation, transfer.cross-embodiment-transfer, action.cartesian-delta, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.audio, origin.measured, use.training-target, use.verifier-input]
  - label: "DOBOT CR5-A · visual or averaged adaptation reward, clear views"
    source: "PDF p. 7, Table 5, V or AV adaptation without occlusion"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, learning.online-rl, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.audio, origin.measured, use.verifier-input]
  - label: "DOBOT CR5-A · AV pretraining then audio reward under occlusion"
    source: "PDF p. 7, Table 5, AV to A under occlusion and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, transfer.sim-to-real, learning.online-rl, object.occlusion, object.partial-observability, scenario.tabletop, probe.stress-test, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured]
      - [modality.rgb, cameraview.external-camera, origin.measured]
      - [modality.audio, origin.measured, use.training-target, use.verifier-input]
  - label: "DOBOT CR5-A · AV pretraining then visual reward under occlusion"
    source: "PDF p. 7, Table 5, AV to V under occlusion"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, object.occlusion, probe.stress-test, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured]
      - [modality.rgb, cameraview.external-camera, origin.measured]
      - [modality.audio, origin.measured, use.verifier-input]
  - label: "DOBOT CR5-A · AV pretraining then averaged reward under occlusion"
    source: "PDF p. 7, Table 5, AV to AV under occlusion"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, object.occlusion, probe.stress-test, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured]
      - [modality.rgb, cameraview.external-camera, origin.measured]
      - [modality.audio, origin.measured, use.training-target, use.verifier-input]
  - label: "Real observation as formulated in the paper · recent sound up to the action time"
    source: "PDF p. 5, Real-World Bounded Residual Adaptation, Eq. 14. The released observation builder differs."
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real]
    sensors:
      - [modality.audio, origin.measured, use.policy-input]
  - label: "Public robot implementation · live RGB with zero audio, recorded features in replay"
    source: "Author code ca88f42, real_robot/real_obs.py lines 61–78 and real_robot/real_train.py lines 329–356 and 927–957"
    tags: [methodrole.proposed-method, release.open-code, release.training-code, release.evaluation-code, repro.evaluation-script, repro.environment-spec, learning.online-rl]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.audio, origin.measured, use.training-target]
  - label: "Partially filled serving dish and wineglass · placements and a failed training example"
    source: "PDF p. 7, Fig. 7 right and Qualitative Analysis"
    tags: [evalenv.real-robot, protocol.qualitative-demo, scenario.tabletop, modality.audio]
figures:
  - image: /paper/p/2612.18391/images/sound2place-overview.webp
    alt:
      en: "Four panels connect the sound of a cup landing to simulated release training and real robot corrections."
      ko: "컵을 내려놓을 때의 소리를 분석해 simulation에서 release 동작을 학습하고 실물 로봇에서 보정하는 네 단계."
    caption:
      en: "Follow the waveform in panels II and III. The simulator supplies a rollout, ReCAudio adds sound and the reward scores it. Panel IV replaces the synthesized waveform with a recording and keeps the scoring rule."
      ko: "II와 III에서 simulator가 만든 rollout에 ReCAudio가 소리를 붙이고 그 파형으로 reward를 계산한다. IV에서는 같은 채점 규칙을 실물 녹음에 적용한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.18391v1#page=3
  - image: /paper/p/2612.18391/images/recaudio.webp
    alt:
      en: "ReCAudio feeds contact time and height into two modulation paths and calibrates the decoded waveform."
      ko: "ReCAudio가 접촉 시각과 높이로 audio token을 조정하고 decoder가 출력한 파형의 음량을 보정하는 구조."
    caption:
      en: "Trace the lower blue branch from contact times and height to the audio tokens. The pink onset head supervises training. The orange calibration branch adjusts the main impact after decoding."
      ko: "왼쪽 아래 파란 경로에서 접촉 시각과 높이가 audio token에 반영된다. 분홍색 onset head는 학습 때만 쓰고, 주황색 경로는 decoding 뒤 주된 충격음의 크기를 보정한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.18391v1#page=4
  - image: /paper/p/2612.18391/images/policy-and-reward-ablations.webp
    alt:
      en: "Gentle, stable and overall success curves for four training schedules and five reward variants."
      ko: "네 가지 학습 방식과 다섯 가지 reward 구성의 gentle, stable, overall success rate 곡선."
    caption:
      en: "Follow the purple curve across the bottom row. Removing the bonus for one contact allows gentle success to approach one while overall success falls almost to zero. The top row changes the action schedule and exploration."
      ko: "아래쪽 보라색 곡선은 접촉이 한 번일 때 주는 보너스를 뺀 결과다. Gentle은 1에 가까워져도 overall은 거의 0으로 떨어진다. 위쪽은 action을 허용하는 순서와 탐색법을 바꾼 비교다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.18391v1#page=6
  - image: /paper/p/2612.18391/images/placement-and-occlusion.webp
    alt:
      en: "Foam blocks obscure a mug, bowl and dish on the left. The right shows two containers with liquid and a glass tipping over."
      ko: "왼쪽에는 가림막 뒤 머그컵, 그릇과 접시가 보인다. 오른쪽에는 액체를 담은 두 용기와 잔이 넘어지는 사례가 있다."
    caption:
      en: "The inset under the red mug shows what the wrist camera can see. Compare the brief green trace under the upright glass with the repeated red peaks as the glass tips over at bottom right."
      ko: "빨간 머그컵 아래 작은 사진이 손목 카메라의 시야다. 똑바로 선 잔 아래의 짧은 초록색 신호와 오른쪽 아래에서 잔이 넘어질 때 반복되는 빨간색 peak를 비교할 수 있다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18391v1#page=7
---

## At a Glance

- **Problem.** A mug can end upright after bouncing. Once the gripper lets go, it loses contact and the camera may miss the bounce.
- **Contribution.** Sound2Place uses the sound of the landing to score both the impact and how quickly the object settles. The same rule works on generated audio in simulation and microphone recordings on a robot.
- **Novelty.** ReCAudio learns when the impacts should sound and how loud they should be. The policy first learns how high to hold the object and when to release it, then gains control of roll and pitch.
- **Evidence.** With both views of the mug obstructed, 82.22% of placements passed both checks after adaptation with an audio reward, versus 21.11% with a visual reward. Both started from audiovisual reward pretraining and each had 90 evaluation trials. [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)
- **Limitation.** The real robot is scored by sound. An independent check against physical motion is available in simulation. The experiment also leaves the effect of hearing sound during action selection unresolved.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What counts as a good landing behind the screen?

In the upper left of Figure 7, the red handle is visible above a black foam block as the gripper lowers a mug. The contact patch disappears from view. A rack and the blocks also obstruct the wrist camera. Even if the last frame showed a perfectly upright mug, it could have landed on one edge, rocked onto the other and come to rest. The authors record the sound with a tabletop microphone. Once the gripper opens, the microphone can still register that second contact. [Fig. 7](https://arxiv.org/pdf/2612.18391v1#page=7) · [Tabletop setup](https://sound2place.github.io/Sound2Place/#method)

To see how a recording changes a later attempt, start with the score for this one. The system measures root mean square (RMS) amplitude in decibels over 20 ms frames of mono 44.1 kHz audio. It advances 5 ms at a time and smooths over five frames. A peak must clear three thresholds to count. It must exceed −44 dBFS, sit more than 7 dB above the estimated background and come within 18 dB of the loudest peak. The background estimate is the 35th percentile of frame levels. The detector merges peaks within 120 ms by keeping the louder one. Two closely spaced peaks can therefore count as one event. [Eqs. 3–5](https://arxiv.org/pdf/2612.18391v1#page=3) · [Implementation details](https://arxiv.org/pdf/2612.18391v1#page=5)

For each surviving peak the scorer measures the impact from 100 ms before to 100 ms after it, and the tail from 100 to 340 ms after it. It retains the loudest impact and the loudest tail independently. A quiet tap followed by sustained rocking can thus register a poor tail score even when no second peak clears the detector. At least one event must survive and the impact must reach a minimum level set 7 dB below the mean of five calibration contacts. Silence fails this validity check.

On a valid recording, **gentle** requires both levels to stay at or below their respective low thresholds. **Stable** requires exactly one detected event. **Overall** requires both tests on the same trial. Consider two possible recordings of the mug, each quiet enough to pass both loudness thresholds. If the detector retains two separate taps, the mug passes the gentle test but loses the ten-point bonus for a single contact. That placement fails overall. Conversely, one loud strike can pass the stable test alone. These examples apply the paper’s rules to the task. [Eqs. 6–8](https://arxiv.org/pdf/2612.18391v1#page=3) · [Evaluation metrics](https://arxiv.org/pdf/2612.18391v1#page=5)

The training reward gives finer feedback. An independent calibration set fixes the quiet anchors at the 75th percentiles of gentle impacts and stable tails, and the loud anchors at the 25th percentiles of harsh impacts and rocking tails. Each level maps linearly from 1 at the quiet anchor to 0 at the loud one, clipped to that range. Write the resulting impact and tail scores as I and T. For a valid clip, the gentle term is 10 × (2 × (0.8I + 0.2T) − 1). Add 10 for a single event and subtract 10 × (1 − T) for lingering sound. The tail therefore affects the reward twice. An invalid clip zeros both scores, earns no bonus or tail penalty and incurs six extra penalty points, giving −16 by Equation 8.

### How does a silent simulator teach the first release?

In MuJoCo, a simulated ROBOTIS OMY arm receives RGB observations with the audio input set to zero. Its four normalized outputs in [−1, 1] adjust vertical position, end-effector roll, pitch and the gripper release gate at each step. Only after the rollout does ReCAudio synthesize three seconds of sound from the video, a text prompt, contact timestamps and normalized release height. The timestamps give the generator a schedule of impacts. A sound generated too late could fall into the tail window of another event and change the reward for the same motion. [Eqs. 1–2](https://arxiv.org/pdf/2612.18391v1#page=3) · [Figs. 3–4](https://arxiv.org/pdf/2612.18391v1#page=4)

{% assign recaudio = page.figures[1] %}{% include paper-figure.html figure=recaudio lang="en" %}

ReCAudio starts from the pretrained MMAudio Transformer. A contact encoder converts timestamps and height into a conditioning token. In Event-Aware Loudness Modulation (EALM), two heads predict feature-wise linear modulation (FiLM) parameters. They scale and shift the audio features at each time position, first to place the event and then to adjust its strength for height. During training the auxiliary Contact Onset Head (COH) predicts contact onsets from Transformer outputs. Gaussian targets around the supplied times, a weighted focal loss and a penalty outside valid regions discourage misplaced sounds. The authors remove this head for generation.

Event Loudness Calibration (ELC) operates on the decoded waveform. A small network reads the waveform and height and predicts a gain in decibels. A Gaussian window concentrates that gain around the main impact so later contacts retain their own loudness. The generator keeps its flow matching objective and adds onset, calibration and ranking losses with weights 1.2, 0.12 and 0.15. The calibration term uses a Huber loss to match the main impact to the recorded RMS level. Ranking encourages higher releases to sound louder. Without that ordering, a policy could find a high drop that the generator happens to score as quiet. [Eqs. 9–12](https://arxiv.org/pdf/2612.18391v1#page=4) · [Training settings](https://arxiv.org/pdf/2612.18391v1#page=5)

Soft Actor-Critic (SAC) first holds both angles at zero. The Cross-Entropy Method (CEM) explores four single-step candidates, using the audio reward to evaluate them and adding transitions to replay. When 18 of the last 20 valid rollouts pass the gentle test, the next stage inherits the policy, enables both angles and narrows the range for height and release timing. The scoring rule stays fixed. The arm can now change which edge touches first while preserving a low release. [Fig. 4](https://arxiv.org/pdf/2612.18391v1#page=4) · [Eq. 13](https://arxiv.org/pdf/2612.18391v1#page=5)

### What can the physical arm hear before it opens the gripper?

On the DOBOT CR5-A, the simulation policy stays frozen. A second SAC policy learns a bounded correction, added to the nominal action before clipping the sum to [−1, 1]. The authors give correction limits of 3 mm vertically, [−1, 1] for the gate and 1.5° per step for roll and pitch once enabled. The same sequence of stages applies. In [Object-Centric Residual RL (Korean brief)](/paper/briefs/object-centric/), the correction itself is trained in simulation and transferred directly. Here the physical arm earns the scores used to learn its corrections. [Eq. 14](https://arxiv.org/pdf/2612.18391v1#page=5)

There is a consequential difference between the [paper’s real observation](https://arxiv.org/pdf/2612.18391v1#page=5) and the authors’ published code at revision ca88f42. The paper specifies a visual observation and a recent audio window ending at the decision time. The released [observation builder](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_obs.py#L1-L78) stacks ten 84 × 84 RGB frames into 30 channels with the documented defaults and supplies zeros in the 10 × 64 audio array. The [control loop](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_train.py#L195-L229) takes a fresh observation after each step. Release ends the decision sequence while recording continues through settling. A timeout ends the sequence with no release. [Episode termination](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_env.py#L578-L601)

The trainer then scores the recording and fills the saved observations with time-aligned audio features for replay. The critic learns the expected return from those transitions and the residual actor learns to favor corrections with higher estimated return. The [evaluation script](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_eval.py#L525-L566) also finishes the rollout before scoring the recording. These files establish how the public code works. They leave open which audio stream reached the actor during the reported trials. In either formulation, the second tap arrives after the gripper has let go. Its reward can change a later release. [Recording and replay](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_train.py#L329-L356) · [SAC update](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_agent.py#L543-L602)

## Evidence

### How many times did the obscured mug pass both checks?

Table 5 uses A for audio reward, V for a reward based on object motion and geometry, and AV for their average. The labels on either side of the arrow give the pretraining and adaptation rewards in that order. V scores the gap above the table, linear and angular speeds, tilt and slip. MuJoCo provides those states directly during pretraining. On the robot they come from vision estimates, so hiding the mug also degrades the information used to assign credit. All rows use the same policy design, adaptation protocol and acoustic success criteria. [Cross-domain transfer](https://arxiv.org/pdf/2612.18391v1#page=7)

The authors evaluate each object in three groups of 30 trials on the physical arm. For the mug, hold AV pretraining and the camera obstruction fixed. The three shaded rows then differ in the reward used to adapt the residual. I reconstructed the counts below from the reported percentages and the 90-trial denominator. [Evaluation protocol](https://arxiv.org/pdf/2612.18391v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

| Obscured mug | Adaptation episodes | Gentle | Stable | Both |
| --- | ---: | ---: | ---: | ---: |
| AV → V | 46 | 29/90 | 22/90 | 19/90 (21.11%) |
| AV → AV | 165 | 61/90 | 67/90 | 57/90 (63.33%) |
| AV → A | 69 | 79/90 | 83/90 | 74/90 (82.22%) |

Of the 79 gentle placements with audio adaptation, five failed the single-event test. Another nine had one event but missed a loudness threshold. Audio adaptation yielded 55 more successes in 90 evaluations than visual adaptation, a difference of 61.11 percentage points. The audio run used 69 adaptation episodes and the visual run used 46, so the robot had more practice in the audio condition. The stopping rules include 19 successes in the latest 20, 19 failures or a limit of 20 rounds. The experiment measures performance at those stopping points. It does not isolate the effect of changing live microphone input. [Stopping rules](https://arxiv.org/pdf/2612.18391v1#page=5) · [Mug videos](https://sound2place.github.io/Sound2Place/#occlusion)

How much of the gap appeared when the authors added the screen? With AV pretraining and clear views of the mug, AV → A already scored 88.89% and AV → V scored 38.89%. Occlusion reduced those rates by 6.67 and 17.78 percentage points respectively. The gap grew from 50 to 61.11 points. Most of it was present while the cameras could still see the object. [Table 5, clear and occluded rows](https://arxiv.org/pdf/2612.18391v1#page=7)

{% assign placement = page.figures[3] %}{% include paper-figure.html figure=placement lang="en" %}

With clear views, changing **both** training stages gives a different comparison. For the four objects in the authors’ tabletop task, the left and right pairs below separate the number of adaptation episodes from the final success rate. [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

| Object | A → A episodes | A → A overall | V → V episodes | V → V overall |
| --- | ---: | ---: | ---: | ---: |
| Round bowl | 41 | 91.11% | 38 | 32.22% |
| Serving dish | 49 | 93.33% | 37 | 34.44% |
| Mug | 42 | 93.33% | 26 | 41.11% |
| Wineglass | 49 | 92.22% | 55 | 28.89% |

A → A achieved higher final success for all four objects, yet V → V stopped earlier on three. The wineglass reached 94.44% with AV → A after 69 episodes, above the A → A result after 49. Figure 7 shows a partially filled dish and glass settling successfully and a glass toppling with a series of loud peaks. These are qualitative examples. The paper gives no separate success rate for the liquid-filled containers.

### Does the reward capture physical motion?

Each of the 300 real examples pairs synchronized video and audio with contact times and a release height. The authors split the videos into 240 training, 30 validation and 30 test clips. Objects and release heights may recur across splits. On the held-out recordings, removing ELC keeps event F1 at 100% while mean absolute loudness error rises from 0.71 to 4.08 dB. A separate test uses 314 MuJoCo videos of two objects with release heights from 0 to 20 cm. Here contact times come from simulator metadata and loudness targets from real calibration by condition. ReCAudio receives the contact times, so perfect event F1 measures adherence to those times. Discovering hidden contacts from RGB alone would be a different task. [Table 1](https://arxiv.org/pdf/2612.18391v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.18391v1#page=6)

The simulation policy comparison kept SAC settings fixed across generators, with 1,000 training episodes and 300 evaluations per generator. Switching the reward generator from MMAudio to ReCAudio raised overall success from 0.67% to 92.00%, a gain of 91.33 percentage points, and reduced drop height from 62.14 to 1.12 mm. The best of the other generators, MultiGen, reached 2.33%. A separate cross-check scores policies against MuJoCo physics. The audio-trained policy reached 95.00% overall by that criterion and 96.67% by sound. The physics-trained policy reached 100.00% and 98.33% respectively. Table 4 gives no separate trial count. This is the paper’s strongest evidence that a policy rewarded for sound can also control physical motion. [Tables 3–4](https://arxiv.org/pdf/2612.18391v1#page=6)

{% assign ablations = page.figures[2] %}{% include paper-figure.html figure=ablations lang="en" %}

Figure 6 separates the value of the training schedule from the value of the score. With the reward fixed, adding CEM to joint exploration of all four controls still leaves overall success near zero. Opening the angle controls later improves it. With the training procedure fixed, removing the single-event bonus lets the policy reach nearly perfect gentle success while repeatedly missing stable placement. Two quiet taps, as in the mug example, could produce exactly that combination of scores. [Fig. 6](https://arxiv.org/pdf/2612.18391v1#page=6) · [Reward ablation](https://arxiv.org/pdf/2612.18391v1#page=7)

## Further Analysis

The design worth carrying over is to record the object after release and score both the hardest impact and subsequent motion, when the gripper has lost contact.

**Limitation (my reading).** The 120 ms merge rule can combine closely spaced impacts, and the real evaluation shares this rule with the audio reward. [Eqs. 3–8](https://arxiv.org/pdf/2612.18391v1#page=3) · [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

**Proposed check.** Give both adaptation methods the same number of mug trials, then use a synchronized high-speed side view hidden from the controller to count recontacts. Compare acoustic and physical decisions on either side of the 120 ms cutoff.

### Related Papers

- [How FINEST tests the value of force feedback during insertion](/paper/p/2612.04960/)
- [How TouchMeter measures progress through contact events](/paper/p/2612.17163/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 바닥에 한 번 튀었다가 바로 선 머그컵은 마지막 사진만 보면 잘 놓인 것처럼 보인다. 컵이 테이블에 닿는 순간은 가려질 수 있고 그때는 이미 gripper가 컵을 놓은 뒤다.
- **기여.** Sound2Place는 충격음과 그 뒤에 남는 소리로 물체가 얼마나 부드럽게 닿고 빨리 멈췄는지 평가한다. Simulation에서 생성한 소리와 실물 마이크 녹음에 같은 규칙을 적용한다.
- **핵심 방법.** ReCAudio는 충격이 언제, 얼마나 크게 들려야 하는지 학습한다. Policy는 먼저 물체를 놓는 높이와 시점을 학습한 뒤 roll과 pitch까지 조절한다.
- **검증.** 두 카메라에서 머그컵이 가려진 조건의 종합 성공률은 audio reward로 적응했을 때 82.22%, visual reward로 적응했을 때 21.11%였다. 두 조건 모두 시청각 보상으로 사전학습했고 각각 90회 평가했다. [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)
- **한계.** 실물 성공 여부도 소리로 판정했다. 물리 상태에 근거한 별도 검증은 simulation에서 했다. 동작을 선택할 때 소리를 들려주는 효과는 이 실험으로 분리하기 어렵다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 가림막 뒤에서 머그컵이 잘 놓였는지 어떻게 알까?

Figure 7 왼쪽 위에서 gripper가 빨간 머그컵을 내리면 검은 가림막 너머로 손잡이는 보이지만 컵 밑면이 가려진다. 가림막과 탁상 선반은 손목 카메라의 시야도 가린다. 마지막에 컵이 똑바로 서 있어도 처음에는 밑면 한쪽이 먼저 부딪히고 반대쪽으로 기울어 한 번 더 닿았을 수 있다. 저자들은 테이블에 마이크를 뒀다. Gripper가 열린 뒤 두 번째로 부딪히는 소리까지 녹음할 수 있는 위치다. [Fig. 7](https://arxiv.org/pdf/2612.18391v1#page=7) · [실물 마이크 위치](https://sound2place.github.io/Sound2Place/#method)

이번 녹음이 다음 시도를 어떻게 바꾸는지 이해하려면 먼저 접촉 횟수를 세는 과정을 볼 필요가 있다. 모노 44.1 kHz 파형을 20 ms씩 잘라 소리의 크기를 나타내는 RMS 값을 dB로 구한다. 계산 구간을 5 ms씩 옮기고 연속 다섯 프레임의 값을 평균한다. 이 곡선에서 주변보다 높은 지점인 peak가 세 기준을 모두 넘어야 접촉 후보로 남는다. −44 dBFS, 배경음보다 7 dB 높은 값, 가장 큰 peak보다 18 dB 낮은 값 중 가장 높은 것이 기준이다. 배경음에는 프레임 음량의 35백분위수를 쓴다. 120 ms 이내에 겹친 peak는 더 큰 쪽만 남기므로 짧은 간격의 두 충격이 한 번으로 집계될 수 있다. [Eqs. 3–5](https://arxiv.org/pdf/2612.18391v1#page=3) · [세부 설정](https://arxiv.org/pdf/2612.18391v1#page=5)

남은 peak마다 앞뒤 100 ms의 소리를 충격음으로, peak 시각을 기준으로 100~340 ms 뒤에 남는 소리를 tail로 잰다. 여러 접촉을 통틀어 충격음과 tail의 최댓값을 각각 취한다. 컵이 처음엔 조용히 닿았어도 한동안 흔들리면 별도의 두 번째 peak가 검출되지 않아도 tail 점수가 낮아질 수 있다. 유효한 녹음이 되려면 접촉이 하나 이상 검출되고 충격음도 일정 크기 이상이어야 한다. 이 최솟값은 보정용 접촉 다섯 번의 평균 충격음보다 7 dB 낮게 정한다. 마이크에 아무 소리도 잡히지 않으면 여기서 탈락한다.

유효한 녹음에서 **gentle**은 충격음과 tail이 모두 각자의 낮은 기준값 이하여야 통과한다. **Stable**은 검출된 접촉이 정확히 한 번이어야 한다. **Overall**은 한 시도에서 두 조건을 모두 만족한 경우다. 예를 들어 머그컵을 내려놓은 두 녹음이 모두 충격음과 tail 기준을 통과했다고 하자. 작은 충격음 두 개가 별개의 접촉으로 남으면 gentle은 통과하지만 한 번만 닿았을 때 받는 보너스 10점을 잃는다. 종합 판정도 실패다. 반대로 한 번 세게 부딪힌 컵은 stable만 통과할 수 있다. 이는 논문의 판정식을 머그컵에 적용한 예다. [Eqs. 6–8](https://arxiv.org/pdf/2612.18391v1#page=3) · [평가 기준](https://arxiv.org/pdf/2612.18391v1#page=5)

학습용 reward는 성공 여부보다 더 세밀한 차이를 반영한다. 저자들은 별도로 녹음한 부드러운 충격음과 안정적으로 멈춘 경우의 tail에서 각각 75백분위수를 구해 낮은 기준값으로 삼았다. 거친 충격과 심하게 흔들린 경우의 tail은 각각 25백분위수를 높은 기준값으로 썼다. 음량이 낮은 기준값이면 1점, 높은 기준값이면 0점이고 사이는 선형으로 환산한다. 범위 밖의 점수는 0이나 1로 제한한다. 충격 점수를 I, tail 점수를 T로 쓰면 gentle 항은 10 × (2 × (0.8I + 0.2T) − 1)이다. 접촉이 한 번이면 10점을 더하고 소리가 오래 남을수록 10 × (1 − T)만큼 더 뺀다. 따라서 tail은 두 항에 걸쳐 반영된다. 유효하지 않은 녹음은 I와 T가 모두 0이고 단일 접촉 보너스와 tail 감점도 없다. 여기에 무효 감점 6점이 붙어 식 8의 최종 보상은 −16점이다.

### 마이크가 없는 simulator에서는 무엇으로 학습할까?

MuJoCo에서 ROBOTIS OMY 팔을 움직일 때 policy는 RGB 영상을 받고 오디오 입력은 0으로 둔다. 매 시점 [−1, 1]로 정규화한 네 값으로 수직 이동량, end-effector의 roll과 pitch 변화량, gripper를 열 시점을 결정하는 gate를 조절한다. Rollout이 끝나면 ReCAudio가 영상, text prompt, 접촉 시각 목록과 정규화한 release height를 받아 3초짜리 소리를 만든다. 접촉 시각을 알려 주는 이유가 있다. 합성한 충격음이 너무 늦게 나와 앞선 접촉의 tail 구간에 들어가면 로봇이 똑같이 움직여도 보상이 달라진다. [Eqs. 1–2](https://arxiv.org/pdf/2612.18391v1#page=3) · [Figs. 3–4](https://arxiv.org/pdf/2612.18391v1#page=4)

{% assign recaudio = page.figures[1] %}{% include paper-figure.html figure=recaudio lang="ko" %}

ReCAudio의 출발점은 사전학습한 MMAudio Transformer다. Contact encoder가 접촉 시각과 높이를 하나의 conditioning token으로 만든다. Event-Aware Loudness Modulation(EALM) 모듈의 두 head가 각 시점의 audio feature에 곱하고 더할 값을 예측한다. 이를 feature-wise linear modulation(FiLM)이라고 한다. 먼저 충격음이 날 시각을 맞추고 다음으로 높이에 따라 음량을 조절한다. 학습 중에는 Transformer 출력으로 소리가 시작되는 시점인 onset을 예측하는 보조 모듈인 Contact Onset Head(COH)도 쓴다. 주어진 접촉 시각 주변에 Gaussian 형태로 정답을 두고, 가중치를 둔 focal loss와 유효한 구간 밖의 오검출에 대한 벌점으로 시점을 맞춘다. 소리를 생성할 때는 이 head를 제거한다.

Decoder가 내보낸 파형은 Event Loudness Calibration(ELC) 모듈로 한 번 더 보정한다. 작은 신경망이 파형과 높이를 받아 음량을 몇 dB 바꿀지 예측한다. 주된 충격 시각을 중심으로 Gaussian 가중치를 씌워 뒤따르는 다른 접촉음까지 함께 커지는 것을 줄인다. 기존 flow matching loss에 onset, calibration, ranking loss를 각각 1.2, 0.12, 0.15의 가중치로 더한다. Calibration에는 실제 녹음과 합성음의 주된 충격 구간에서 RMS 음량 차이를 줄이는 Huber loss를 쓴다. Ranking은 더 높은 곳에서 놓을수록 소리가 커지게 한다. 이 순서가 뒤집히면 높은 곳에서 떨어뜨려도 합성음이 작아서 높은 보상을 받는 동작을 policy가 찾아낼 수 있다. [Eqs. 9–12](https://arxiv.org/pdf/2612.18391v1#page=4) · [학습 설정](https://arxiv.org/pdf/2612.18391v1#page=5)

Soft Actor-Critic(SAC)은 처음에 두 회전 변화량을 0으로 고정한다. Cross-Entropy Method(CEM)로 한 단계짜리 동작 후보 네 개를 탐색하고, 소리로 후보를 평가해 관측과 동작, 보상, 다음 관측을 replay buffer에 넣는다. 최근 유효한 rollout 20회 중 18회가 gentle을 통과하면 다음 단계에서 기존 policy를 이어받아 두 방향의 회전을 허용한다. 높이와 놓는 시점도 조정 범위를 줄여 계속 학습한다. 점수 계산식은 그대로다. 이제 컵을 낮게 내려놓는 동작을 유지하면서 밑면 어느 쪽이 먼저 닿는지 조절할 수 있다. [Fig. 4](https://arxiv.org/pdf/2612.18391v1#page=4) · [Eq. 13](https://arxiv.org/pdf/2612.18391v1#page=5)

### 실물 로봇은 컵을 놓기 전에 어떤 소리를 들을까?

실물 DOBOT CR5-A에서는 simulation에서 배운 policy를 고정하고 다른 SAC policy가 작은 보정량인 residual을 학습한다. 원래 명령에 보정량을 더한 뒤 [−1, 1] 범위로 제한한다. 논문이 제시한 보정 범위는 수직 이동 3 mm, gate [−1, 1], 두 번째 단계에서 허용하는 roll과 pitch는 한 단계당 1.5°다. 학습 순서도 같다. [Object-Centric Residual RL에서 보정량을 학습하는 방식](/paper/briefs/object-centric/)은 simulation에서 학습한 보정 policy를 실물로 바로 옮긴다. Sound2Place는 실물에서 보상을 받아 보정 동작을 배운다. [Eq. 14](https://arxiv.org/pdf/2612.18391v1#page=5)

여기서 [논문이 정의한 실물 관측](https://arxiv.org/pdf/2612.18391v1#page=5)과 저자 공개 코드의 차이가 중요하다. 논문에서는 현재 영상을 보고 동작을 결정하는 시점까지 들어온 최근 소리도 받는다. 공개 버전 ca88f42의 [관측 생성 코드](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_obs.py#L1-L78)는 기본 설정에서 84 × 84 RGB 영상 열 장을 30개 채널로 포개고 10 × 64 오디오 배열에는 0을 넣는다. [제어 루프](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_train.py#L195-L229)는 각 동작 뒤 새 관측을 받는다. Gripper를 열면 동작 선택은 끝나고 컵이 흔들리다 멈출 때까지 녹음은 계속된다. 제한 시간에 걸리면 컵을 놓지 않고 해당 시도를 끝낸다. [종료 조건](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_env.py#L578-L601)

이후 학습 코드가 녹음으로 보상을 계산하고 영상과 시각을 맞춘 오디오 특징을 저장된 관측에 채워 replay에 쓴다. Critic은 이 기록으로 각 동작에서 기대할 수 있는 누적 보상을 추정하고 residual actor는 추정값이 높은 보정 동작을 선택하도록 학습한다. [평가 코드](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_eval.py#L525-L566) 역시 rollout이 끝난 뒤 녹음을 채점한다. 공개 코드에서의 처리 순서는 확인되지만 논문에 보고한 실험에서 actor가 실제로 어떤 오디오를 받았는지는 이 파일들로 확정할 수 없다. 어느 경우든 두 번째 충격음이 들릴 때는 이미 컵을 놓은 뒤다. 그 소리가 다음 시도에서 놓는 방식을 바꾸는 학습 신호가 된다. [녹음 처리와 replay](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_train.py#L329-L356) · [SAC 업데이트](https://github.com/Sound2Place/Sound2Place-Code/blob/ca88f42a31e7038f80eaf960c2bc49790c396ffc/real_robot/real_agent.py#L543-L602)

## 검증 결과

### 가려진 머그컵은 몇 번이나 두 기준을 모두 통과했을까?

Table 5에서 A는 음향 보상, V는 물체의 움직임과 기하 정보로 계산한 보상, AV는 두 보상의 평균이다. 화살표 앞은 사전학습에 쓴 보상이고 뒤는 실물 적응에 쓴 보상이다. V는 물체 밑면과 테이블 사이의 거리, 선속도와 각속도, 기울기, 미끄러짐을 평가한다. 사전학습에서는 MuJoCo가 직접 주는 상태값을 쓰고 실물에서는 영상으로 추정한다. 컵을 가리면 어떤 동작을 높게 평가할지 판단하는 데 쓰는 정보도 부정확해질 수 있다. 모든 행에서 policy 구조와 적응 절차가 같고 최종 성공 여부도 같은 음향 기준으로 판정했다. [실물 전이 조건](https://arxiv.org/pdf/2612.18391v1#page=7)

저자들은 실물 로봇에서 물체별로 30회씩 세 묶음을 평가했다. 머그컵이 가려진 조건으로 좁히면 표에서 회색으로 표시한 세 행 모두 AV로 사전학습했고, 실물에서 residual을 학습할 때 쓴 보상이 다르다. 아래 성공 횟수는 논문에 실린 비율과 평가 횟수 90회를 바탕으로 필자가 환산했다. [평가 절차](https://arxiv.org/pdf/2612.18391v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

| 가려진 머그컵 | 적응 횟수 | Gentle | Stable | 두 기준 모두 통과 |
| --- | ---: | ---: | ---: | ---: |
| AV → V | 46 | 29/90 | 22/90 | 19/90 (21.11%) |
| AV → AV | 165 | 61/90 | 67/90 | 57/90 (63.33%) |
| AV → A | 69 | 79/90 | 83/90 | 74/90 (82.22%) |

음향 보상으로 적응한 뒤 gentle을 통과한 79회 중 5회는 접촉이 한 번이어야 한다는 기준을 통과하지 못했다. 반대로 접촉이 한 번이었지만 음량 기준을 넘은 경우도 9회다. 두 기준을 동시에 통과한 횟수는 음향 보상으로 적응했을 때가 시각 보상으로 적응했을 때보다 90회 중 55회 더 많았다. 성공률로는 61.11%p 차이다. 실물 적응에는 음향 보상 조건에서 69회, 시각 보상 조건에서 46회를 썼으므로 음향 보상 조건에서 로봇이 더 많이 연습했다. 논문에 적힌 중단 조건은 최근 20회 중 19회 성공, 19회 실패 또는 20라운드 도달이다. 각 조건에서 적응을 끝낸 시점의 성능을 비교한 결과다. 실행 중 마이크 입력만 바꾼 효과는 이 표로 알 수 없다. [중단 조건](https://arxiv.org/pdf/2612.18391v1#page=5) · [머그컵 실험 영상](https://sound2place.github.io/Sound2Place/#occlusion)

이 차이 중 가림막을 설치한 뒤 새로 벌어진 부분은 얼마나 될까? 같은 AV 사전학습 조건에서 머그컵이 보일 때도 AV → A는 88.89%, AV → V는 38.89%였다. 컵을 가리자 각각 6.67%p, 17.78%p 낮아졌다. 두 조건의 격차가 50%p에서 61.11%p로 커진 셈이다. 격차의 대부분은 컵이 보일 때부터 존재했다. [Table 5의 가림 전후 비교](https://arxiv.org/pdf/2612.18391v1#page=7)

{% assign placement = page.figures[3] %}{% include paper-figure.html figure=placement lang="ko" %}

가림막을 치우고 **두 학습 단계의 보상을 모두** 바꾸면 비교 대상이 달라진다. 아래는 저자들이 구성한 탁상 과제의 네 물체에 대해 실물 적응에 쓴 횟수와 이후 90회 평가의 종합 성공률을 구분한 표다. [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

| 물체 | A → A 적응 횟수 | A → A 성공률 | V → V 적응 횟수 | V → V 성공률 |
| --- | ---: | ---: | ---: | ---: |
| 둥근 그릇 | 41 | 91.11% | 38 | 32.22% |
| 접시 | 49 | 93.33% | 37 | 34.44% |
| 머그컵 | 42 | 93.33% | 26 | 41.11% |
| 와인잔 | 49 | 92.22% | 55 | 28.89% |

네 물체 모두 A → A의 최종 성공률이 더 높았지만 세 물체에서는 V → V가 더 일찍 적응을 끝냈다. 와인잔은 AV → A에서 69회 적응한 뒤 94.44%에 도달해 A → A에서 49회 적응했을 때보다 성공률이 높았다. Figure 7에는 액체를 일부 채운 접시와 와인잔이 안정적으로 놓인 장면, 큰 충격음이 반복되며 잔이 넘어진 장면이 나온다. 액체를 담은 경우의 성공률은 따로 제시하지 않았다.

### 소리로 평가해도 물체의 실제 움직임이 나아질까?

실물 데이터 한 건에는 동기화한 영상과 녹음, 접촉 시각, 물체를 놓은 높이가 들어 있다. 저자들은 영상 300개를 학습 240개, 검증 30개, 테스트 30개로 나눴다. 물체 종류와 놓는 높이는 나눈 집합 사이에 겹칠 수 있다. 실물 테스트에서 음량 보정 모듈인 ELC를 빼도 event F1은 100%를 유지하지만 음량의 평균 절대 오차는 0.71 dB에서 4.08 dB로 커진다. 별도 simulation 평가에는 두 물체를 0~20 cm 높이에서 놓은 MuJoCo 영상 314개를 썼다. 이때 접촉 시각은 simulator가 제공하고 음량의 정답은 실물에서 조건별로 보정한 값이다. ReCAudio에 접촉 시각을 알려 주므로 event F1 100%는 주어진 시간표에 맞게 소리가 발생했다는 뜻이다. RGB만 보고 가려진 접촉을 찾는 능력을 측정하려면 별도 실험이 필요하다. [Table 1](https://arxiv.org/pdf/2612.18391v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.18391v1#page=6)

Simulation에서 policy를 비교할 때는 같은 SAC 설정으로 각각 1,000회 학습하고 300회 평가했다. 보상 계산용 소리를 만드는 모델을 MMAudio에서 ReCAudio로 바꾸자 종합 성공률이 0.67%에서 92.00%로 91.33%p 올랐고, 낙하 높이는 62.14 mm에서 1.12 mm로 줄었다. 다른 생성기 중 가장 높은 MultiGen도 2.33%였다. 별도의 교차 평가에서는 MuJoCo 물리 상태로 성공 여부를 판정했다. 음향 보상으로 학습한 policy는 물리 기준 95.00%, 음향 기준 96.67%였다. 물리 보상으로 학습한 policy는 각각 100.00%, 98.33%였다. Table 4는 교차 평가 시행 수를 따로 제시하지 않았다. 소리로 학습한 동작이 simulator의 물리 상태를 기준으로도 좋은 점수를 받는다는 가장 직접적인 근거가 이 교차 평가다. [Tables 3–4](https://arxiv.org/pdf/2612.18391v1#page=6)

{% assign ablations = page.figures[2] %}{% include paper-figure.html figure=ablations lang="ko" %}

Figure 6을 보면 학습 순서와 보상 항목의 효과를 나눠 볼 수 있다. 보상을 고정한 채 처음부터 네 제어값을 한꺼번에 탐색하면 CEM을 더해도 종합 성공률이 거의 0에 머문다. 두 회전 방향을 나중에 허용하면 성공률이 오른다. 반대로 학습 절차를 유지하고 단일 접촉 보너스를 빼면 gentle은 거의 항상 통과하는데도 안정적으로 놓는 데 거듭 실패한다. 앞서 본 머그컵처럼 작게 두 번 부딪히는 동작을 생각하면 두 결과가 함께 나타날 수 있는 이유가 보인다. [Fig. 6](https://arxiv.org/pdf/2612.18391v1#page=6) · [보상 항목별 실험](https://arxiv.org/pdf/2612.18391v1#page=7)

## 추가 분석

다른 과제로 가져갈 만한 설계는 gripper가 물체에서 떨어진 뒤에도 녹음을 이어 가며 가장 큰 충격과 이후의 움직임을 각각 평가하는 것이다.

**한계(필자의 판단).** 120 ms 이내의 두 충격이 하나로 합쳐질 수 있고, 실물 평가에도 음향 보상과 같은 규칙을 쓴다. [Eqs. 3–8](https://arxiv.org/pdf/2612.18391v1#page=3) · [Table 5](https://arxiv.org/pdf/2612.18391v1#page=7)

**확인 제안.** 머그컵으로 음향 보상과 시각 보상 조건의 실물 적응 횟수를 맞춘 뒤, 제어에 사용하지 않는 측면 고속 카메라를 마이크와 동기화해 재접촉 횟수를 세어 보자. 두 충격 사이의 간격이 120 ms보다 짧은 경우와 긴 경우에 영상 판정과 음향 판정이 얼마나 자주 일치하는지 비교할 수 있다.

### 관련 논문

- [FINEST가 정밀 삽입에서 힘 피드백의 효과를 검증하는 방법](/paper/p/2612.04960/)
- [TouchMeter가 접촉 사건을 근거로 진행도를 측정하는 방식](/paper/p/2612.17163/)
