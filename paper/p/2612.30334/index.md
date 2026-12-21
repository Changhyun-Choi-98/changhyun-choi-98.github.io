---
layout: paper-brief
nav_exclude: true
section: paper
title: "ForceWorld: A Force World Simulator with Visual and Force Feedback"
description: "ForceWorld predicts video and joint torques for robot policy tests. Success rates correlated at 0.956 with hardware, yet the top two policies swapped on peeling."
paper_id: "arxiv:2612.30334"
permalink: /paper/p/2612.30334/
comment_id: paper-2612.30334
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Yefei Chen", "Yaxuan Li", "Zhongyi Zhou", "Junjie Wen", "Jinming Li", "Minjie Zhu", "Yaxin Peng", "Chaomin Shen", "Yichen Zhu"]
affiliations: ["Current Robotics", "East China Normal University", "Shanghai University"]
venue: "ICLR 2027 (acceptance reported in the manuscript)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30334v1
aliases: ["ForceWorld", "Temporal Additive Residual Embedding", "Action Modulation Path", "Phase-Aware Contact Emphasis"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30334v1
  - label: Project and videos
    url: https://forceworldsimulator.github.io/
summary: "ForceWorld predicts the load on twelve arm joints alongside video so a policy can decide when to stop twisting a bulb. Across twelve policy and task combinations, simulated success rates tracked hardware closely, yet the two best policies traded places on cucumber peeling."
summary_ko: "ForceWorld는 로봇이 전구를 언제 그만 돌릴지 판단할 수 있도록 영상과 양팔 12개 관절의 부하를 함께 예측한다. 네 과제와 세 policy를 조합한 12개 success rate는 실물 결과와 높은 상관을 보였지만 오이 껍질 벗기기에서는 1위와 2위가 바뀌었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.model, contribution.simulator, family.world-model]
featured_tags: [family.world-model, modality.force-torque, mechanism.flow-matching, armcount.bimanual, protocol.closed-loop-rollout]
conditions:
  - label: "NEXT · external joint torque from motor current, free motion and elastic-band checks"
    source: "§§3.1, 4.2, Eq. 1, Fig. 3 and Appendix A"
    tags: [armcount.bimanual, evalenv.real-robot, taskgen.force-estimation, backbone.rnn, backbone.mlp, role.state-estimator, learning.supervised-learning, dataquality.label-quality, object.deformable-object]
    sensors:
      - [modality.proprioception, origin.measured, stage.data-collection]
      - [modality.force-torque, origin.estimated, use.training-target]
  - label: "ForceWorld · Wan 2.1 14B trained on successful and unsuccessful teleoperated trajectories"
    source: "§§3.2–3.3, 4.1, Fig. 2, Appendices A and D"
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.fine-tuning, adapt.full-fine-tuning, adapt.input-extension, adapt.module-addition, mechanism.diffusion, mechanism.flow-matching, backbone.dit, backbone.transformer, fusion.concatenation, fusion.cross-attention, objective.velocity-prediction, taskgen.video-prediction, taskgen.forecasting, armcount.bimanual, action.cartesian-pose, traincoverage.multi-task-training, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, alignment.time-synchronized, annotation.action-label, annotation.force-label, dataunit.trajectory, split.episode-split, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.training-target]
      - [modality.force-torque, origin.estimated, use.training-target]
  - label: "ForceWorld · held-out trajectories on four tasks, 48 future frames per window"
    source: "§§4.1, 4.3, Table 1 and Appendices A–B"
    tags: [methodrole.proposed-method, evalenv.offline-replay, exposure.held-out, protocol.open-loop-prediction, evalcoverage.multi-task-evaluation, action.cartesian-pose, inference.multi-step, inference.sampling, taskgen.video-prediction, taskgen.forecasting, metric.rmse]
    sensors:
      - [modality.force-torque, origin.estimated, stage.offline-assessment]
  - label: "TACO · retrained for video and torque prediction on the same trajectories"
    source: "Table 1 and Appendix B.2"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.open-loop-prediction, ablation.data-matched, taskgen.video-prediction, taskgen.forecasting, metric.rmse]
    sensors:
      - [modality.force-torque, origin.estimated, stage.offline-assessment]
  - label: "Ctrl-World · retrained for video prediction on the same trajectories"
    source: "Table 1 and Appendix B.2"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.open-loop-prediction, ablation.vision-only, ablation.data-matched, taskgen.video-prediction]
  - label: "Peel cucumber · cumulative TARE, AMP and PACE ablations on 39 clips"
    source: "Table 2 and Appendix B.2"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.open-loop-prediction, probe.controlled-ablation, task.tool-use, metric.rmse, statistics.confidence-interval]
  - label: "Peel cucumber · visual-only and joint predictors in a matched right-arm view"
    source: "Table 4 and Appendix B.3"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.open-loop-prediction, probe.matched-baseline, taskgen.video-prediction, task.tool-use, statistics.multiple-seeds]
  - label: "Push-T · visual-only replay from ten real episodes"
    source: "§4.4, Fig. 5, Table 3 and Appendix C"
    tags: [methodrole.ablation, evalenv.offline-replay, taskgen.video-prediction, protocol.manual-rating, protocol.open-loop-prediction, object.rigid-object, ablation.vision-only, ablation.without-force-torque, ablation.data-matched, ablation.compute-matched]
  - label: "Push-T · video and torque replay from the same ten episodes"
    source: "§4.4, Fig. 5, Table 3 and Appendix C"
    tags: [methodrole.proposed-method, evalenv.offline-replay, taskgen.video-prediction, protocol.manual-rating, protocol.open-loop-prediction, object.rigid-object, ablation.with-force-torque, ablation.data-matched, ablation.compute-matched]
  - label: "ForceVLA, π0.5 with torque and FAWAM · 240 physical trials across four tasks"
    source: "§4.5, Fig. 7a, Table 5 and Appendix D"
    tags: [evalenv.real-robot, armcount.bimanual, modelname.pi0-5, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, protocol.manual-rating, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.success-label, task.grasping, task.insertion, task.assembly, task.tool-use, task.wiping, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [modality.force-torque, origin.estimated, use.policy-input]
  - label: "Same three policy checkpoints · 240 closed-loop ForceWorld trials with generated feedback"
    source: "§4.5, Fig. 7a, Table 5 and Appendix D"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.bimanual, modelname.pi0-5, execution.closed-loop, execution.action-chunking, execution.receding-horizon, mechanism.autoregression, protocol.closed-loop-rollout, protocol.manual-rating, annotation.success-label, task.grasping, task.insertion, task.assembly, task.tool-use, task.wiping, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input]
      - [modality.force-torque, origin.simulated, use.policy-input]
  - label: "Fixed policies · replace torque observations with zeros in imagined trials"
    source: "Table 6 and Appendix D.2"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, protocol.manual-rating, ablation.frozen-policy, probe.input-perturbation, issue.distribution-shift, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.30334/images/forceworld-screw-bulb.jpg
    alt:
      en: "Screw bulb rollouts with predicted torque in the top row and without torque input below, from 8 to 42 seconds."
      ko: "8초부터 42초까지 전구를 돌리는 두 rollout. 위쪽 policy만 예측한 torque를 입력받는다."
    caption:
      en: "Watch the wrist inset and the purple bar at 26 seconds. The top policy has left the twisting pose by 30 seconds. The lower policy is still turning at 42 seconds. The bars show predicted load on a shared scale."
      ko: "26초의 손목 영상과 보라색 막대를 보자. 위쪽은 30초에 이미 돌리던 자세를 풀었고 아래쪽은 42초에도 계속 돌린다. 막대는 같은 척도로 표시한 예측 부하다."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.30334v1#page=8
  - image: /paper/p/2612.30334/images/forceworld-joint-denoising.png
    alt:
      en: "RGB, actions and anchored torque enter Wan. The block on the right shows separate action paths into shared attention."
      ko: "RGB와 action, 첫 값을 고정한 torque가 Wan으로 들어가고 오른쪽 block에서 두 action 경로가 shared attention으로 이어진다."
    caption:
      en: "Follow the red branch up from the filled square. The first torque sample stays fixed while TARE adds temporal context. On the right, the gold AMP path lets the action change a force token directly."
      ko: "빨간색으로 채운 첫 torque 값을 고정하고 위로 따라가면 TARE가 시간 정보를 더한다. 오른쪽 금색 AMP 경로를 통해 action이 force token에도 직접 작용한다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.30334v1#page=4
  - image: /paper/p/2612.30334/images/forceworld-push-t.jpg
    alt:
      en: "Two Push-T predictions using the same motions show the gripper entering the green block above and stopping against it below."
      ko: "같은 동작으로 생성한 Push-T에서 위쪽 gripper는 녹색 블록을 파고들고 아래쪽은 블록 표면에 막힌다."
    caption:
      en: "Track the gripper relative to the edge of the T from 3 to 6 seconds. The arrows describe the same commanded motion in both rows. The raters judged apparent overlap from video."
      ko: "3초부터 6초까지 T자 모서리와 gripper의 상대 위치를 보자. 두 줄에서 화살표가 가리키는 명령은 같다. 평가자는 영상에 보이는 관통 여부를 판정했다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.30334v1#page=7
  - image: /paper/p/2612.30334/images/forceworld-policy-evaluation.png
    alt:
      en: "Real success rate on the horizontal axis and simulated success rate on the vertical axis for three policies and for three checkpoints of one policy."
      ko: "가로축은 실물, 세로축은 생성 환경의 success rate다. 왼쪽은 세 policy, 오른쪽은 한 policy의 세 checkpoint를 비교한다."
    caption:
      en: "In panel a, the blue triangle sits to the right of the orange triangle but lower down. ForceVLA wins on hardware for peeling, while π0.5 with torque wins in ForceWorld. Panel b changes checkpoint within π0.5."
      ko: "왼쪽 파란 삼각형은 주황 삼각형보다 오른쪽 아래다. 껍질 벗기기에서 실물은 ForceVLA, ForceWorld는 torque 입력을 쓰는 π0.5가 앞선다. 오른쪽은 π0.5의 checkpoint만 바꿔 비교한다."
    locator: "Fig. 7 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.30334v1#page=9
---

## At a Glance

- **Problem.** A bulb can turn smoothly or jam while the wrist camera shows much the same view. A simulator that predicts only video leaves a policy that relies on resistance without a key observation.
- **Contribution.** ForceWorld generates three RGB views and twelve joint torques together. A policy sees those predictions before it chooses how to move again.
- **Novelty.** A temporal encoder links successive loads, actions modulate the torque tokens directly, and high-load samples get extra weight in the training loss.
- **Evidence.** Three policies attempted four tasks 20 times each on hardware and 20 times each in ForceWorld. The twelve pairs of success rates had a Pearson correlation of 0.956.
- **Limitation.** The load targets are estimates from motor current on one robot. Even with strong overall correlation, the simulator picked a different winner on cucumber peeling.

{% assign bulb = page.figures[0] %}{% include paper-figure.html figure=bulb lang="en" %}

## Mechanism

### What happens between the turn and the next observation?

Look at the upper row at 26 seconds. The gripper is still at the socket and the purple bar under the image has grown. By 30 seconds the policy receiving that predicted load has left the twisting pose. In the lower row, a policy without torque input is still twisting at 42 seconds. Both runs started from the same scene in the same world model. What would the simulator have to supply for a policy to make that decision? [Fig. 6 and §4.5](https://arxiv.org/pdf/2612.30334v1#page=8)

For each physical attempt an operator resets the scene. The authors save the initial RGB views, joint state and torque feedback and start the corresponding simulated attempt from those observations. From there each policy acts on its own observations. The policy keeps its state in joint coordinates. Forward kinematics converts its actions into a sequence of poses for the simulator, seven values for each end effector. The paper specifies a 14-dimensional input but leaves the pose reference frame unspecified. [§3.2](https://arxiv.org/pdf/2612.30334v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.30334v1#page=15)

A policy call returns 50 actions numbered 0 through 49. Action 0 lines up with the current observation. Actions 1 through 48 drive the next 48 frames at 10 Hz, covering 4.8 seconds of robot motion. At the next policy call, the simulator discards action 49 and feeds back the last generated image and torque. The policy can now issue another turn or move away. The video encoder processes that last image again, and the last predicted torque becomes the starting value for the next window. An error in predicted resistance can therefore change both the next command and the load from which the simulator continues. [Appendix A](https://arxiv.org/pdf/2612.30334v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.30334v1#page=15)

Leaving the twisting pose is just one event in the trial. Both environments run for a preset duration, even when success seems apparent. Five people watch the complete video with the policy identity hidden. They require the robot to pick up the bulb, align it, tighten it into the socket and light it. A robot that stops at a jam with the bulb dark fails. The authors show the illuminated and unfinished outcomes separately in Fig. 8d. They give no fixed torque threshold for deciding that the bulb is installed. [Scoring rules](https://arxiv.org/pdf/2612.30334v1#page=15) · [Fig. 8d](https://arxiv.org/pdf/2612.30334v1#page=17)

### Where do twelve torque labels come from?

Accelerating the arm draws current even when the gripper is empty. To estimate this contribution the authors train NEXT on motion without contact. Each arm supplies half a second of history, or 25 samples at 50 Hz. Each sample contains six joint positions, six velocities and six differences between commanded and measured positions. A shared two-layer LSTM starts fresh on each window and a small network predicts the free-motion current for its last step. The labeler converts measured current to motor torque using one scale per joint and subtracts the estimated torque needed for free motion. Six residuals per arm give the twelve targets. [Eq. 1](https://arxiv.org/pdf/2612.30334v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.30334v1#page=12)

When the grippers pull an elastic band taut, estimated load rises with their separation. The mean Spearman correlation across arms and pulls is 0.97. This checks whether the estimates follow increasing resistance. A carried load, friction at a reversal or thermal drift can also raise the residual. Even the coordinates differ from [the three forces and three moments at the tool center point in the original ForceVLA study](/paper/p/2505.22159/). Here each channel describes the effort at one joint. [Fig. 3](https://arxiv.org/pdf/2612.30334v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.30334v1#page=7) · [Appendix B.1](https://arxiv.org/pdf/2612.30334v1#page=13)

### How does an action change the predicted load?

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

The training set contains equal numbers of successful and failed teleoperated trajectories. The split keeps each trajectory intact. The authors exclude rollouts from the evaluated policies during training and hold the simulator fixed during evaluation. Taking every fifth sample brings the logs to 10 Hz. Each torque channel uses its training percentiles 1 and 99 to set the endpoints of a linear scale from −1 to 1. [§4.1](https://arxiv.org/pdf/2612.30334v1#page=6) · [Appendices A](https://arxiv.org/pdf/2612.30334v1#page=12) and [D](https://arxiv.org/pdf/2612.30334v1#page=15)

| Stream | What enters the shared transformer |
| --- | --- |
| Video | Three views tile a 288 × 640 image. The frozen Wan video autoencoder compresses 49 frames to a 13 × 36 × 80 grid. Patches of 1 × 2 × 2 give 9,360 visual tokens. |
| Torque | Each frame retains one token. The transformer sees 49 torque tokens alongside the video, all 5,120 values wide. A torque token shares the nearest latent time by linear interpolation and has no spatial rotation. |
| Action | Repeating the last of 49 pose vectors three more times fills 13 groups of four. Each group conditions one latent time and the torque tokens mapped to it. |

Two moments can have similar torque while one begins a turn and the other releases it. Temporal Additive Residual Embedding (TARE) gives the model access to that context. A direct network maps each 12-vector through 512 units to the full width. In parallel a two-layer, eight-head transformer exchanges information across the sequence at width 512. Its output projection starts at zero. Training can then add a correction to the original per-frame embedding. [Fig. 2 and Eq. 4](https://arxiv.org/pdf/2612.30334v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.30334v1#page=12)

The Action Modulation Path (AMP) supplies six vectors per action group to adjust normalization and gating in the torque branch. A zero-initialized projection gradually learns this direct route. During training some samples lose the entire direct signal. Shared attention still lets the torque tokens use the action information in the visual tokens. At inference the direct route stays active. [§3.2](https://arxiv.org/pdf/2612.30334v1#page=5)

### Which errors count during training?

For flow matching, the authors mix each clean input with independent Gaussian noise at the same noise level for both streams. The two output heads learn the difference between noise and clean data. The observed image enters through extra latent and mask channels, so all 13 video latents contribute to the loss. The observed torque takes a different path. The first token keeps its clean value and only the 48 future targets contribute error. Sampling restores that first value after every solver step. Table 1 uses 50 denoising steps per prediction window. The 10 Hz figure describes the simulated timeline. The authors give no wall-clock inference speed. [Eqs. 2–3](https://arxiv.org/pdf/2612.30334v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.30334v1#page=13)

Phase-Aware Contact Emphasis (PACE) checks the length of each arm’s clean six-dimensional torque vector. If the left arm exceeds 0.349 or the right exceeds 0.325, all twelve errors at that time get four times the base weight. The thresholds come from 400 training episodes. The model averages squared flow error across joints, sums the weighted errors and divides by the sum of the weights. Thus a uniformly loaded window gets the same average as before. In a mixed window a brief rise in resistance has more influence. The training objective combines video loss with 0.1 times torque loss and applies a shared noise-level weight. The authors fine-tune the Wan 2.1 14B transformer and the new modules together for 24,000 updates. [Eq. 5](https://arxiv.org/pdf/2612.30334v1#page=5) · [Eq. 6](https://arxiv.org/pdf/2612.30334v1#page=12) · [Training settings](https://arxiv.org/pdf/2612.30334v1#page=13)

## Evidence

### What improves when the recorded actions stay fixed?

The authors first replay recorded actions from held-out trajectories. In Table 1, TACO and the video-only Ctrl-World were retrained on the same trajectories. Torque RMSE is computed per joint in proxy units and averaged across twelve joints. The labels defining the high-load periods come from the current-based estimator. [Table 1](https://arxiv.org/pdf/2612.30334v1#page=7) · [Appendices B.1–B.2](https://arxiv.org/pdf/2612.30334v1#page=13)

| Four-task replay | Free RMSE ↓ | Contact RMSE ↓ | Contact AUROC ↑ | RGB LPIPS ↓ |
| --- | ---: | ---: | ---: | ---: |
| Ctrl-World | — | — | — | 0.508 |
| TACO | 0.089 | 0.364 | 0.592 | 0.453 |
| ForceWorld | 0.065 | 0.267 | 0.846 | 0.341 |

The 26.6% drop in contact RMSE measures how well the model reproduces those residuals. The onset error falls from 2.16 to 1.89 frames, but only matched events contribute. An event must last at least two frames and its predicted start must fall within five frames of the reference. A missed event adds no timing penalty. AUROC instead ranks individual arm readings against threshold labels and includes single-frame excursions. [Appendix B.2](https://arxiv.org/pdf/2612.30334v1#page=14)

On 39 peeling clips with one training seed, TARE alone lowers contact RMSE from 0.317 to 0.291. Adding AMP takes it to 0.288 and reduces free-motion error from 0.132 to 0.106. Adding PACE brings contact error to 0.273 while free-motion error rises to 0.109. The steps are cumulative. A separate comparison holds the training settings fixed and toggles torque prediction for 39 windows from the right-arm camera. Both models obtain LPIPS of 0.346. A gain over a different video generator leaves open how much the extra torque stream itself improves images. [Table 2](https://arxiv.org/pdf/2612.30334v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.30334v1#page=14)

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="en" %}

Push-T gives the viewer a specific error to look for. Starting before contact, each model follows recorded commands from ten real episodes twice, with matched data, horizon and sampling budget. Five raters saw apparent penetration of the rigid block in 13 of 20 visual-only videos and 1 of 20 joint predictions. That is a 60 percentage point drop in visible penetration. The experiment checks generated motion against the block boundary by eye. The four-task policy scores below come from a separate closed-loop test. [Table 3](https://arxiv.org/pdf/2612.30334v1#page=8) · [Appendix C](https://arxiv.org/pdf/2612.30334v1#page=15)

### Which policy would you choose for peeling?

The authors run each checkpoint 20 times per task in each environment, giving 240 physical and 240 simulated trials. Each cell shows successful trials on hardware followed by successful trials in ForceWorld, both out of 20. Wiping requires clearing all designated marks. Unlocking requires picking up and aligning the key and opening the door. Peeling requires a pass at one end, a rotation of the cucumber and a second pass. The bulb must light. [Appendix D](https://arxiv.org/pdf/2612.30334v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.30334v1#page=16)

| Task | ForceVLA | π0.5 + τext | FAWAM |
| --- | ---: | ---: | ---: |
| Wipe board | 15 / 17 | 16 / 17 | 13 / 13 |
| Unlock | 8 / 11 | 10 / 12 | 5 / 7 |
| Peel cucumber | 5 / 4 | 4 / 7 | 3 / 2 |
| Screw bulb | 5 / 6 | 7 / 9 | 2 / 5 |

{% assign results = page.figures[3] %}{% include paper-figure.html figure=results lang="en" %}

On hardware, ForceVLA finished both peeling passes in five trials and π0.5 with torque in four. In ForceWorld the same checkpoints scored four and seven successes respectively. The real lead was one trial, or five percentage points. The simulated lead went the other way by fifteen points. The correlation of 0.956 pools the twelve rate pairs, including the large gap between wiping and peeling. It can stay high through this reversal. [Fig. 7a](https://arxiv.org/pdf/2612.30334v1#page=9)

The ranking metric MMRV asks how much real success a wrong ordering puts at stake. For each policy, take its largest gap in real success rate against any rival for which the strict greater-than comparison changes. On peeling the two leaders each contribute 0.05 and FAWAM contributes zero. Dividing by three gives 0.0333. Wiping becomes a tie at 17 successes, which changes only one direction of a strict comparison and gives 0.0167. The other two tasks contribute zero. Averaging the four yields 0.0125. These calculations follow [Eq. 7](https://arxiv.org/pdf/2612.30334v1#page=16).

### What if the torque input stays at zero?

The authors keep the checkpoints fixed and replace the feedback with zeros for 20 imagined trials per pair. For π0.5 with torque, bulb success falls from 9/20 to 3/20, while wiping stays at 17/20. Across the twelve pairs the correlation with hardware falls to 0.888. This intervention shows sensitivity to an unfamiliar input distribution. It leaves open how a policy trained from scratch without torque would fare. Separately, the three checkpoints of π0.5 with torque in Fig. 7b yield 0.941 across four tasks with predicted feedback restored. [Table 6 and Appendix D.2](https://arxiv.org/pdf/2612.30334v1#page=16) · [Fig. 7b](https://arxiv.org/pdf/2612.30334v1#page=9)

## Further Analysis

I would reuse the paired starts and the separation between predicted load and human scoring when testing whether a simulator helps select a policy for a particular task.

**Limitation (authors).** The joint residuals depend on the robot, and transfer to other arms or calibrated Cartesian wrenches remains open. [Appendix E](https://arxiv.org/pdf/2612.30334v1#page=16)

**Limitation (my reading).** The counts in Table 5 leave the identity of the missed trials unknown, a distinction illustrated by [TwinTrial’s comparison of each generated verdict with its physical counterpart](/paper/p/2612.26425/).

**Proposed check.** For every paired peeling start, have blind raters mark the first pass, rotation and second pass in each video, then count which stage accounts for the most disagreements between the simulator and hardware.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 전구가 나사산을 따라 잘 돌아갈 때와 중간에 걸렸을 때 손목 카메라 영상은 비슷할 수 있다. 영상만 생성하는 simulator에서는 저항을 느끼며 움직이는 policy에 필요한 관측 하나가 빠진다.
- **기여.** ForceWorld는 세 시점의 RGB와 양팔 12개 관절의 torque를 함께 생성한다. Policy는 이 예측을 보고 다음 동작을 정한다.
- **Novelty.** Temporal encoder로 연속된 부하 변화의 맥락을 읽고 action으로 torque token을 직접 조절한다. 부하가 큰 시점은 학습 loss에서 비중을 높인다.
- **검증.** 세 policy가 네 과제를 실물과 ForceWorld에서 각각 20회씩 수행했다. 12쌍의 success rate 사이에서 Pearson 상관계수는 0.956이었다.
- **한계.** 한 로봇의 모터 전류로 추정한 부하를 학습과 평가의 기준으로 쓴다. 전체 상관이 높아도 오이 껍질 벗기기에서 가장 성적이 좋은 policy는 두 환경에서 달랐다.

{% assign bulb = page.figures[0] %}{% include paper-figure.html figure=bulb lang="ko" %}

## 작동 원리

### 전구를 한 번 돌린 뒤 어떤 관측이 돌아올까?

그림 위쪽의 26초 장면을 보자. Gripper는 여전히 소켓 가까이에 있고 영상 아래 보라색 막대가 길어졌다. 예측한 부하를 입력받는 policy는 30초에 이미 전구를 돌리던 자세를 풀었다. 아래쪽에서 torque를 받지 않는 policy는 42초에도 계속 전구를 돌린다. 두 실행은 같은 world model 안의 같은 장면에서 출발했다. 이런 판단을 내릴 수 있게 하려면 simulator가 매번 무엇을 돌려줘야 할까? [Fig. 6과 §4.5](https://arxiv.org/pdf/2612.30334v1#page=8)

실물에서 한 번 시도할 때마다 사람이 장면을 다시 세팅한다. 저자들은 시작 시점의 RGB와 관절 상태, torque feedback을 저장하고 그 관측으로 짝이 되는 가상 시행을 시작한다. 이후 각 환경의 policy는 자기에게 돌아온 관측에 따라 움직인다. Policy는 로봇 상태를 관절 좌표로 유지한다. Simulator로 보낼 action은 forward kinematics로 양팔의 end-effector pose로 변환한다. 한쪽에 7개씩 총 14개 값이 들어간다. 논문은 pose를 어느 좌표계에서 표현했는지 명시하지 않았다. [§3.2](https://arxiv.org/pdf/2612.30334v1#page=3) · [부록 D](https://arxiv.org/pdf/2612.30334v1#page=15)

Policy는 한 번 호출할 때 0번부터 49번까지 action 50개를 내놓는다. 0번은 현재 관측과 같은 시점이다. 1번부터 48번까지가 10 Hz로 이어지는 다음 48개 frame을 결정하므로 로봇 동작으로는 4.8초에 해당한다. 다음 policy 호출 시점에는 49번 action을 버리고 마지막에 생성한 영상과 torque를 돌려준다. 이때 policy는 더 돌릴지 손을 뗄지 새로 정할 수 있다. Video encoder는 마지막 영상을 다시 읽고, 마지막에 예측한 torque는 다음 구간의 시작값이 된다. 저항을 잘못 예측하면 다음 명령과 simulator가 이어서 예측할 때의 초기 부하가 함께 달라질 수 있다. [부록 A](https://arxiv.org/pdf/2612.30334v1#page=13) · [부록 D](https://arxiv.org/pdf/2612.30334v1#page=15)

돌리던 자세를 푸는 것은 한 시행 도중에 일어나는 사건이다. 두 환경 모두 도중에 성공한 것처럼 보여도 미리 정한 시간까지 실행을 이어 간다. 평가자 다섯 명이 어느 policy인지 가린 전체 영상을 본다. 전구를 집어 소켓에 맞추고 제대로 조여서 불까지 켜야 성공이다. 중간에 걸려 멈췄는데 전구가 꺼져 있으면 실패다. 저자들은 불이 켜진 예와 설치를 마치지 못한 예를 Fig. 8d에 따로 제시한다. 전구가 다 조여졌다고 판단하는 고정 torque 임계값은 제시하지 않았다. [채점 기준](https://arxiv.org/pdf/2612.30334v1#page=15) · [Fig. 8d](https://arxiv.org/pdf/2612.30334v1#page=17)

### 12개 관절의 torque 학습값은 어디서 얻나?

Gripper가 비어 있어도 팔을 가속하려면 전류가 흐른다. 팔 자체를 움직이는 데 드는 몫을 추정하기 위해 저자들은 접촉 없이 움직인 궤적으로 NEXT를 학습한다. 한쪽 팔마다 50 Hz로 25개 시점, 즉 0.5초 동안의 기록을 사용한다. 시점마다 관절 위치 6개와 속도 6개, 명령 위치와 실제 위치의 차이 6개가 들어간다. 양팔이 공유하는 2층 LSTM의 내부 상태를 구간마다 초기화하고, 뒤에 붙인 작은 신경망으로 구간 마지막 시점의 비접촉 전류를 예측한다. 실제로 잰 전류에 관절별 계수를 곱해 모터 torque로 바꾸고 팔 자체의 운동에 필요하다고 추정한 torque를 뺀다. 이 차이가 한 팔당 6개, 모두 12개의 학습 target이 된다. [식 1](https://arxiv.org/pdf/2612.30334v1#page=3) · [부록 A](https://arxiv.org/pdf/2612.30334v1#page=12)

양쪽 gripper로 고무줄을 팽팽하게 당기면 두 gripper가 멀어질수록 부하 추정값도 커졌다. 양팔과 여러 번의 당기기에 걸쳐 평균한 Spearman 상관계수는 0.97이다. 이 실험으로 저항이 커지는 순서를 추정값이 따라가는지 확인할 수 있다. 물체를 들고 있을 때의 하중이나 방향을 바꿀 때의 마찰, 온도에 따른 drift도 잔차를 키운다. [원래 ForceVLA에서 쓴 tool center point 기준 힘 세 성분과 모멘트 세 성분](/paper/p/2505.22159/)과는 좌표의 의미부터 다르다. 여기서는 한 채널이 관절 하나에 걸리는 부하를 나타낸다. [Fig. 3](https://arxiv.org/pdf/2612.30334v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.30334v1#page=7) · [부록 B.1](https://arxiv.org/pdf/2612.30334v1#page=13)

### Action이 부하 예측에 어떻게 작용할까?

학습용 원격조작 궤적은 성공과 실패를 같은 수로 모았다. 궤적 단위로 학습·검증·시험 데이터를 나눈다. 평가할 policy가 실행한 궤적은 학습에서 제외하고 평가 내내 simulator의 가중치를 고정한다. 원본 기록에서 다섯 시점마다 하나씩 뽑아 10 Hz로 맞춘다. 관절별로 학습 데이터의 1백분위수와 99백분위수를 각각 −1과 1에 대응시키는 선형 변환을 적용한다. [§4.1](https://arxiv.org/pdf/2612.30334v1#page=6) · [부록 A](https://arxiv.org/pdf/2612.30334v1#page=12) · [부록 D](https://arxiv.org/pdf/2612.30334v1#page=15)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

| 입력 | 공통 transformer에 들어가기까지 |
| --- | --- |
| Video | 세 시점의 영상을 288 × 640 한 장에 배치한다. 가중치를 고정한 Wan video autoencoder가 49장을 13 × 36 × 80 격자로 압축한다. 1 × 2 × 2 크기의 patch로 나누면 visual token 9,360개가 나온다. |
| Torque | 원래 frame마다 token 하나를 유지한다. Torque token 49개와 visual token의 폭은 모두 5,120이다. 시간축에서 선형 보간한 뒤 가장 가까운 video latent 시점에 맞추고 공간축 회전은 적용하지 않는다. |
| Action | Pose 49개 중 마지막 값을 세 번 더 붙이면 4개씩 13묶음이 된다. 한 묶음이 latent 한 시점과 그 시점에 대응하는 torque token의 조건이 된다. |

지금 torque가 같아도 막 돌리기 시작하는 순간과 힘을 푸는 순간은 다르다. Temporal Additive Residual Embedding(TARE)은 이 맥락을 읽는 경로를 추가한다. 한쪽 경로에서는 12개 값을 폭 512의 중간층을 거쳐 token 폭으로 바로 바꾼다. 다른 경로에서는 폭 512에 head 8개를 갖춘 2층 transformer가 여러 시점의 정보를 교환한다. 이 경로의 마지막 projection을 0으로 초기화한다. 처음에는 각 frame의 값만 쓰다가 학습하면서 시간 정보로 보정할 몫을 더할 수 있다. [Fig. 2와 식 4](https://arxiv.org/pdf/2612.30334v1#page=4) · [부록 A](https://arxiv.org/pdf/2612.30334v1#page=12)

Action Modulation Path(AMP)는 action 한 묶음마다 벡터 6개를 만들어 torque 경로의 정규화와 gating을 조절한다. 마지막 projection을 0에서 시작해 이 직접 경로가 맡을 역할을 학습한다. 학습 중 일부 표본에서는 이 경로의 신호를 통째로 끈다. 이때도 shared attention을 통해 visual token에 들어간 action 정보를 torque token이 이용할 수 있다. Inference에서는 직접 경로를 계속 켠다. [§3.2](https://arxiv.org/pdf/2612.30334v1#page=5)

### 어느 시점의 오차가 학습에 더 크게 반영되나?

Flow matching에서는 영상과 torque에 같은 수준의 잡음을 섞되 두 입력의 Gaussian noise는 독립적으로 뽑는다. 두 출력 head가 각각 잡음에서 깨끗한 원본을 뺀 차이를 예측하도록 학습한다. 현재 이미지는 별도의 latent와 mask 채널로 알려 주므로 video latent 13개 시점이 모두 loss에 들어간다. Torque는 첫 값을 실제 관측으로 고정하고 미래 48개 시점에서만 오차를 계산한다. Sampling 중에도 solver가 한 번 갱신할 때마다 첫 값을 복원한다. Table 1의 설정에서는 예측 구간마다 50번 denoising한다. 앞의 10 Hz는 생성한 동작의 시간 간격을 뜻하며 실제 연산 시간은 이 수치로 알 수 없다. [식 2–3](https://arxiv.org/pdf/2612.30334v1#page=4) · [부록 A](https://arxiv.org/pdf/2612.30334v1#page=13)

Phase-Aware Contact Emphasis(PACE)는 잡음을 넣기 전의 6차원 torque 벡터 길이를 팔마다 구한다. 왼팔이 0.349를 넘거나 오른팔이 0.325를 넘으면 그 시점의 관절 12개 모두에 기본값의 네 배를 가중치로 준다. 임계값은 학습 데이터 400개 episode에서 정했다. 관절별 flow 제곱 오차를 평균하고, 시점별 가중치를 곱한 합을 가중치 총합으로 나눈다. 모든 시점이 고부하면 분자와 분모에서 네 배가 상쇄된다. 부하가 낮다가 잠깐 커지는 구간에서 그 짧은 변화가 더 큰 영향을 준다. Video loss에 torque loss의 0.1배를 더하고 잡음 수준에 따른 공통 가중치를 적용한다. 저자들은 Wan 2.1 14B transformer와 새 모듈을 함께 24,000 step 동안 fine-tuning했다. [식 5](https://arxiv.org/pdf/2612.30334v1#page=5) · [식 6](https://arxiv.org/pdf/2612.30334v1#page=12) · [학습 설정](https://arxiv.org/pdf/2612.30334v1#page=13)

## 검증 결과

### 기록한 action을 그대로 따라가면 무엇이 개선될까?

먼저 학습에 쓰지 않은 궤적의 action을 재생해 예측을 비교했다. Table 1의 TACO와 영상만 예측하는 Ctrl-World는 같은 궤적으로 다시 학습했다. Torque RMSE는 추정값의 단위로 관절마다 계산한 뒤 12개 관절의 평균을 낸다. 어느 구간이 고부하였는지도 모터 전류 기반 추정값으로 정한다. [Table 1](https://arxiv.org/pdf/2612.30334v1#page=7) · [부록 B.1–B.2](https://arxiv.org/pdf/2612.30334v1#page=13)

| 네 과제의 기록 재생 | Free RMSE ↓ | Contact RMSE ↓ | Contact AUROC ↑ | RGB LPIPS ↓ |
| --- | ---: | ---: | ---: | ---: |
| Ctrl-World | — | — | — | 0.508 |
| TACO | 0.089 | 0.364 | 0.592 | 0.453 |
| ForceWorld | 0.065 | 0.267 | 0.846 | 0.341 |

Contact RMSE가 26.6% 줄었다는 결과는 전류에서 구한 잔차를 얼마나 잘 재현했는지 보여준다. 접촉 시작 시점의 오차도 2.16에서 1.89 frame으로 줄었지만 서로 짝을 찾은 사건만 계산에 들어간다. 사건이 적어도 두 frame 동안 이어지고 예측한 시작점이 기준 시점에서 다섯 frame 안에 있어야 한다. 접촉을 통째로 놓쳐도 시간 오차에는 벌점이 없다. AUROC는 매 시점의 팔별 예측 부하를 크기순으로 비교해 기준 임계값을 넘은 경우를 가려내는지 본다. 한 frame만 임계값을 넘은 경우도 포함한다. [부록 B.2](https://arxiv.org/pdf/2612.30334v1#page=14)

오이 껍질 벗기기 영상 39개와 학습 seed 하나로 모듈을 순서대로 더했다. TARE를 적용하자 Contact RMSE가 0.317에서 0.291로 줄었다. AMP를 더하면 0.288이 되고 비접촉 운동의 오차가 0.132에서 0.106으로 작아졌다. 마지막에 PACE를 더하면 접촉 오차는 0.273으로 줄고 비접촉 오차는 0.109로 올랐다. 별도의 비교에서는 학습 조건을 맞추고 torque 예측 유무만 바꿔 오른팔 시점의 영상 구간 39개를 평가했다. 양쪽 모두 LPIPS가 0.346이었다. 다른 영상 생성 모델보다 점수가 높다는 결과만으로는 torque 경로 자체가 영상 품질에 얼마나 기여했는지 알기 어렵다. [Table 2](https://arxiv.org/pdf/2612.30334v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.30334v1#page=14)

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="ko" %}

Push-T에서는 영상에서 찾을 오류를 구체적으로 정했다. 실물 episode 10개의 접촉 직전 관측에서 출발해 각 모델이 기록된 명령대로 두 번씩 영상을 생성했다. 학습 데이터와 예측 길이, sampling에 쓰는 연산량을 맞췄다. 평가자 다섯 명이 gripper가 단단한 블록을 파고드는 것처럼 보인다고 판정한 영상은 영상 단독 모델이 20개 중 13개, 함께 예측한 모델이 20개 중 1개였다. 눈에 보이는 관통 비율이 60%p 줄었다. 블록 경계를 기준으로 생성한 동작을 사람이 판정한 실험이다. 아래의 네 과제에 대한 policy 성적은 별도로 진행한 closed-loop 평가에서 나왔다. [Table 3](https://arxiv.org/pdf/2612.30334v1#page=8) · [부록 C](https://arxiv.org/pdf/2612.30334v1#page=15)

### 오이 껍질을 벗길 policy를 고른다면?

저자들은 각 checkpoint를 과제당 20회씩 두 환경에서 돌렸다. 실물 240회와 가상 240회다. 표의 각 칸은 실물과 ForceWorld의 성공 횟수를 차례로 적었고 각각 분모는 20회다. 칠판은 지울 표시를 모두 없애야 한다. 잠금을 풀려면 열쇠를 집어 열쇠 구멍에 맞추고 문을 열어야 한다. 오이는 한쪽 끝에서 한 번 껍질을 벗긴 뒤 오이를 돌려 두 번째까지 마쳐야 한다. 전구는 불이 켜져야 한다. [부록 D](https://arxiv.org/pdf/2612.30334v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.30334v1#page=16)

| 과제 | ForceVLA | π0.5 + τext | FAWAM |
| --- | ---: | ---: | ---: |
| 칠판 닦기 | 15 / 17 | 16 / 17 | 13 / 13 |
| 잠금 풀기 | 8 / 11 | 10 / 12 | 5 / 7 |
| 오이 껍질 벗기기 | 5 / 4 | 4 / 7 | 3 / 2 |
| 전구 조이기 | 5 / 6 | 7 / 9 | 2 / 5 |

{% assign results = page.figures[3] %}{% include paper-figure.html figure=results lang="ko" %}

실물에서는 ForceVLA가 오이 껍질을 두 번 다 벗긴 시행이 5회, torque를 받는 π0.5가 4회였다. ForceWorld에서 같은 두 checkpoint의 성공 횟수는 각각 4회와 7회였다. 실물에서 한 번 차이로 5%p 앞서던 쪽이 가상에서는 15%p 뒤졌다. 상관계수 0.956을 계산한 12쌍의 success rate에는 칠판 닦기와 오이 껍질 벗기기 사이의 큰 난이도 차이도 반영된다. 한 과제 안에서 순위가 뒤집혀도 전체 상관은 높게 나올 수 있다. [Fig. 7a](https://arxiv.org/pdf/2612.30334v1#page=9)

순위 지표 MMRV는 순서를 잘못 판단한 두 policy 사이에 실물 성적이 얼마나 벌어져 있는지 본다. 각 policy가 상대보다 엄격히 높은지 따졌을 때 두 환경의 판단이 달라지는 상대를 찾고, 그중 실물 success rate 차이가 가장 큰 값을 취한다. 껍질 벗기기에서는 상위 두 policy가 각각 0.05, FAWAM이 0을 기여한다. 셋으로 나누면 0.0333이다. 칠판 닦기는 가상에서 17회로 동점이라 실물에서 앞섰던 쪽을 기준으로 비교할 때만 판단이 바뀌어 0.0167이 된다. 나머지 두 과제는 0이다. 네 과제의 평균이 0.0125가 된다. [식 7에 따른 계산](https://arxiv.org/pdf/2612.30334v1#page=16)

### Torque 입력을 계속 0으로 두면?

저자들은 checkpoint를 고정하고 policy에 줄 torque를 0으로 바꿔 조합마다 가상 시행 20회를 진행했다. Torque를 받도록 학습한 π0.5의 전구 조이기 성공은 20회 중 9회에서 3회로 줄었고 칠판 닦기는 17회로 같았다. 12쌍에서 실물과의 상관계수는 0.888로 내려갔다. 학습할 때와 다른 입력 분포에 얼마나 민감한지 보여주는 비교다. 처음부터 torque 없이 학습한 policy가 얼마나 잘할지는 따로 확인해야 한다. Fig. 7b에서는 예측 torque를 제공하는 조건에서 π0.5의 checkpoint 세 개를 네 과제에 걸쳐 비교했다. 이때 상관계수는 0.941이었다. [Table 6과 부록 D.2](https://arxiv.org/pdf/2612.30334v1#page=16) · [Fig. 7b](https://arxiv.org/pdf/2612.30334v1#page=9)

## 추가 분석

특정 과제에 쓸 policy를 simulator로 고를 수 있는지 시험한다면 실물과 가상 시행의 시작 관측을 맞추고 예측 부하와 사람의 성공 판정을 분리한 설계를 가져오고 싶다.

**한계(저자).** 관절 잔차는 플랫폼에 의존하므로 다른 로봇 팔이나 보정된 Cartesian wrench로 확장할 수 있을지는 열려 있다. [부록 E](https://arxiv.org/pdf/2612.30334v1#page=16)

**한계(필자의 판단).** [TwinTrial이 생성 영상의 판정을 시행마다 실물 결과와 대조한 방식](/paper/p/2612.26425/)으로 확인할 수 있는 개별 시행의 오판은 Table 5의 합계만으로는 알아내기 어렵다.

**확인 제안.** 같은 상태에서 시작한 오이 껍질 벗기기 영상을 짝지어 policy를 모르는 평가자에게 보여 주고, 첫 번째 벗기기와 회전, 두 번째 벗기기 중 어느 단계에서 두 환경의 성패가 가장 자주 엇갈리는지 세어 보자.
