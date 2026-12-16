---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboTouch: Benchmarking the Robustness of Visuo-Tactile Manipulation under Tactile Observation Failures"
description: "RoboTouch tests 14 tactile faults. FTP-1 lifted a simulated bottle in 90 of 100 trials with missing touch but only 24 with saturated fingertip images."
paper_id: arxiv:2612.24575
permalink: /paper/p/2612.24575/
comment_id: paper-2612.24575
date: 2026-12-16
published_on: 2026-12-15
language: en
comments: true
authors: ["Lei Yang", "Ziyang Liu", "Ziying Song", "Lei Ye", "Jiangtao Su", "Zhuoran Xu", "Jian Jin", "Zhengxian Chen", "Shaoqing Xu", "Yulu Gao", "Haibao Yu", "Yuanpei Chen"]
affiliations: ["Nanyang Technological University", "Tsinghua University", "PsiBot", "China Academy of Information and Communications Technology", "University of Macau", "Beihang University", "University of Hong Kong"]
venue: "arXiv technical report (2026)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24575v1
aliases: ["RoboTouch", "RoboTouch Benchmark"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24575v1
  - label: Project
    url: https://yanglei18.github.io/RoboTouch-Project/
  - label: Code
    url: https://github.com/yanglei18/RoboTouch
summary: "In 100 simulated bottle lifts per condition, FTP-1 succeeded 97 times with clean touch, 90 with missing touch and just 24 with saturated images. In eight of 29 model–task pairs, at least one fault pushed success more than ten percentage points below the missing-touch result."
summary_ko: "RoboTouch의 병 들기 시뮬레이션에서 FTP-1은 100번 중 정상 촉각으로 97번, 촉각을 끄면 90번, 접촉 중 영상이 포화되면 24번 성공했다. 전체 29개 모델·과제 조합 중 8개에서 촉각을 껐을 때보다 success rate가 10%p 넘게 낮아지는 오류가 하나 이상 있었다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.taxonomy, goal.robustness]
featured_tags: [contribution.benchmark, robust.sensor-failure, sensormodel.gelsight-mini, bench.univtac, modelname.ftp-1]
conditions:
  - label: "UniVTAC in Isaac Sim · Clean and 14 online faults · 100 shared initial states per task"
    source: "§§3.1–3.5, §4.1, Tables 2–4 and S1–S4, Appendices A.1–A.3 and A.6–A.8"
    tags: [bench.univtac, evalenv.simulation, sim.isaac-sim, armcount.single-arm, armmodel.franka-panda, morphology.two-finger, task.grasping, task.insertion, task.pick-and-place, object.tight-tolerance, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, probe.input-perturbation, probe.stress-test, probe.controlled-ablation, ablation.frozen-policy, ablation.sensor-dropout, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, auditoutcome.sensitivity, datasource.simulation-data, dataunit.episode, collectionmethod.policy-rollouts]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "ACT · eight tasks · head camera and joint positions · one command per prediction"
    source: "Tables 3–5, S3 and S4, Appendices A.1 and A.4–A.6"
    tags: [methodrole.baseline, modelname.act, learning.imitation-learning, backbone.transformer, bench.univtac, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, morphology.two-finger, armcount.single-arm, modality.proprioception, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, task.grasping, task.insertion, task.pick-and-place]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "FTP-1 · head camera · Lift Bottle, Insert Hole, Pull Out Key and Put Bottle in Shelf"
    source: "Table 3 and its camera footnote, Table 6, Table S4, Appendices A.1 and A.4–A.6"
    tags: [methodrole.baseline, modelname.ftp-1, family.vla, mechanism.flow-matching, backbone.transformer, bench.univtac, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, morphology.two-finger, armcount.single-arm, modality.proprioception, modality.language, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, task.grasping, task.insertion, task.pick-and-place]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "FTP-1 · head and wrist cameras · Insert Tube and Lift Can"
    source: "Table 3 and its camera footnote, Table S4, Appendices A.1 and A.4–A.6"
    tags: [methodrole.baseline, modelname.ftp-1, family.vla, mechanism.flow-matching, backbone.transformer, bench.univtac, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, morphology.two-finger, armcount.single-arm, modality.proprioception, modality.language, cameraview.multi-view, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, task.grasping, task.insertion, object.tight-tolerance]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "N0-TWAM · eight tasks · 24 end-effector poses per prediction"
    source: "Tables 3–5, S3 and S4, Appendices A.1 and A.4–A.6"
    tags: [methodrole.baseline, family.wam, mechanism.diffusion, backbone.dit, bench.univtac, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, morphology.two-finger, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, task.grasping, task.insertion, task.pick-and-place]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "N0-VTLA · seven tasks excluding Lift Bottle · 60 Hz touch, 10 Hz joint targets"
    source: "Tables 3–5, 6 and S4, Appendices A.1 and A.4–A.6"
    tags: [methodrole.baseline, family.vla, bench.univtac, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, morphology.two-finger, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, robust.sensor-failure, robust.latency-shift, robust.calibration-drift, task.grasping, task.insertion, task.pick-and-place]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "Published vision-only ACT · trained and evaluated without touch · eight tasks"
    source: "Fig. 5, Table 5 and Appendix A.4, UniVTAC comparison"
    tags: [methodrole.baseline, modelname.act, bench.univtac, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, ablation.vision-only, ablation.without-touch, metric.success-rate]
  - label: "Published π0.5 · no tactile input during matched pretraining · six tasks"
    source: "Fig. 5 and Appendix A.4, FTP-1 comparison"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, bench.univtac, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, ablation.without-touch, ablation.data-matched, ablation.compute-matched, probe.matched-baseline, metric.success-rate]
  - label: "Qualitative replay · the same recorded contact under 14 faults, one episode per task"
    source: "Fig. 2, Appendix C and Figs. S1–S8"
    tags: [evalenv.offline-replay, bench.univtac, datasource.simulation-data, dataunit.frame, protocol.qualitative-demo, probe.input-perturbation]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, site.fingertip, granularity.per-finger, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "Author release · fault operators, evaluation examples and an aggregate CSV snapshot separate from Table S4"
    source: "GitHub yanglei18/RoboTouch at e0d406a, README and examples/reproduction/results/measured-task-condition.csv"
    tags: [release.open-code, release.evaluation-code, repro.evaluation-script, access.public-download, artifact.toolkit]
figures:
  - image: /paper/p/2612.24575/images/overview.webp
    alt:
      en: "A simulated gripper lifts a can while an image transform warps the dot pattern on its fingertip. Eight task scenes appear below."
      ko: "시뮬레이션에서 gripper가 캔을 드는 동안 손끝 영상의 점 배열을 변형하는 과정과 여덟 과제의 장면."
    caption:
      en: "Follow the top arrow from a clean contact to the image the policy sees. The lower row includes Lift Bottle, where the bottle must stay close to the wall as it rises."
      ko: "위쪽 화살표를 따라가면 접촉을 기록한 원본이 policy에 도달하기 전 어떻게 달라지는지 보인다. 맨 아래 Lift Bottle에서는 병 밑면이 벽에서 멀어지지 않도록 들어야 한다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.24575v1#page=2
  - image: /paper/p/2612.24575/images/bottle-replay.webp
    alt:
      en: "A Lift Bottle recording with nine time points. The Clean row shows the changing marker grid, A1 is missing and F7 loses almost all markers during contact."
      ko: "Lift Bottle의 아홉 시점에서 Clean의 점 배열, 입력이 빠진 A1, 접촉 중 점이 거의 사라지는 F7을 비교한 영상."
    caption:
      en: "Read down the 3.5 s column. A1 removes the frame, F6 keeps an imprint and F7 obscures the marker pattern. The authors replayed a single recording and simplified timing for display. The success counts come from separate closed-loop runs."
      ko: "3.5초 열에서 A1은 영상이 빠지고 F6은 잔상이 남으며 F7은 점 배열이 가려진다. 하나의 녹화본을 재생하며 시간 오류를 보기 쉽게 조정한 그림이다. 성공 횟수는 별도의 closed-loop 실험에서 측정했다."
    locator: "Fig. S6 · PDF p. 28"
    source: https://arxiv.org/pdf/2612.24575v1#page=28
  - image: /paper/p/2612.24575/images/timing.webp
    alt:
      en: "Acquisition timestamps for five delivery times show complete loss, intermittent loss, delay, a frozen image and a delay on the right finger only."
      ko: "다섯 전달 시점에 맞춰 전체 누락, 간헐적 누락, 양쪽 지연, 영상 정지, 오른쪽만 지연된 경우의 촬영 시각을 표시한 그림."
    caption:
      en: "At 3.3 s, T1 and T2 both show the image from 1.7 s. Move one column right to see which stream resumes live delivery. The two bottom rows show how T3 puts the fingers at different points in the same grasp."
      ko: "3.3초 열에서는 T1과 T2 모두 1.7초 영상을 보여준다. 오른쪽 열에서 어느 쪽이 실시간 영상으로 돌아오는지 보자. 맨 아래 T3의 두 행에서는 한 번의 파지 동작 중 양쪽 손끝이 서로 다른 시점을 보여준다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.24575v1#page=7
  - image: /paper/p/2612.24575/images/controls.png
    alt:
      en: "Four policies with a blue clean bar and one orange bar per fault. Dashed black lines mark two published controls trained without tactile input."
      ko: "네 policy의 정상 조건과 오류별 success rate를 나타낸 막대그래프. 위쪽 두 패널의 검은 점선은 촉각 없이 학습한 비교군이다."
    caption:
      en: "Compare the orange A1 bar to the black dashed line in each upper panel. The bar measures a trained policy losing touch at test time. The line shows a separate training run without touch. The paper gives no matching dashed controls for the lower panels."
      ko: "위쪽 두 패널에서 주황색 A1 막대는 학습을 마친 policy의 촉각을 평가 때 끈 결과다. 검은 점선은 촉각 없이 따로 학습한 모델이다. 아래 두 패널에는 이 비교군이 없다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.24575v1#page=9
---

## At a Glance

- **Problem.** A gripper can receive a perfectly recognizable image of an earlier grasp. Testing only clean touch or a disconnected sensor misses the effect of a plausible but mistimed signal.
- **Contribution.** RoboTouch applies 14 faults to simulated fingertip images as four policies perform eight UniVTAC tasks. Each policy acts on the altered input and changes what it will observe next.
- **Novelty.** The benchmark pairs starting states and schedules faults in seconds across policies with different sampling rates. Some faults depend on when each finger actually touches the object.
- **Evidence.** On Lift Bottle, FTP-1 succeeded in 97/100 clean episodes, 90/100 with the stream missing and 24/100 with saturation. The same order of conditions gave N0-TWAM 58, 0 and 55 successes.
- **Limitation.** The authors tested one strong setting per fault on simulated GelSight Mini images. The results measure sensitivity under those conditions. They give no estimate of how often a real sensor fails.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Tasks and Protocol

### What can the fingers still see while lifting the bottle?

A bottle lies on the ground facing a wall. The gripper must pick it up and lift it vertically while keeping the base within **5 cm of the wall**. Watch the contact pattern on the left fingertip in the recording below. A nearly vertical band at 0.8 seconds turns almost horizontal by 2.4 seconds. By 3.5 seconds, the dots on the pad are easy to distinguish again. A signal that says only “in contact” would miss that whole change in geometry. [Table S1](https://arxiv.org/pdf/2612.24575v1#page=15) · [Fig. S6](https://arxiv.org/pdf/2612.24575v1#page=28)

The robot is a Franka Panda in Isaac Sim. UniVTAC renders a 320 × 240 tactile image from a simulated GelSight Mini on each finger and two 480 × 270 RGB views. On Lift Bottle, **FTP-1** uses the head camera, both tactile images, joint positions and the language instruction. Its wrist view is active only on Insert Tube and Lift Can. The authors use released weights. The FTP-1 team had pretrained the policy on about 3,000 hours of data from 21 sensors and fine-tuned it with 50 demonstrations per UniVTAC task. [Table 3](https://arxiv.org/pdf/2612.24575v1#page=8) · [Appendices A.1](https://arxiv.org/pdf/2612.24575v1#page=15) and [A.4](https://arxiv.org/pdf/2612.24575v1#page=19)

Each episode starts with a clean observation. From the second observation on, RoboTouch intercepts the raw images before the adapter converts them to policy inputs. **Stream Absence (A1)** supplies zeros on both channels, even in free space. The policy gets no flag to signal that a frame is missing. **High-Load Saturation (F7)** leaves each finger’s image intact during free motion. Once the gel indents by 0.8 mm, F7 alters that finger’s image until the indentation falls below 0.3 mm. This gap between thresholds keeps the fault active as pressure eases during the lift. [§3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [Table S2](https://arxiv.org/pdf/2612.24575v1#page=16)

What replaces those dots? F7 subtracts a marker-free reference image **B** of the untouched pad and fills the marker locations from neighboring pixels to estimate the response. The response magnitude determines how much of each original pixel to replace. With intensities scaled to 0–1, the replacement weight rises smoothly from zero at 0.002 to one at 0.004. At full weight the pixel becomes **B + 0.15 × (1 − B)**. The threshold is so low that nearly the whole image takes on this fixed pattern during contact. The transition into contact is still visible, but the location and shape of the contact are hard to recover. [Fig. 3](https://arxiv.org/pdf/2612.24575v1#page=6) · [Eq. S10](https://arxiv.org/pdf/2612.24575v1#page=18)

{% assign bottle = page.figures[1] %}{% include paper-figure.html figure=bottle lang="en" %}

The rows above share a single recorded motion so that readers can compare the same instant across faults. In the **closed-loop test**, FTP-1 converts the delivered images into tactile tokens. Its action expert attends to tactile and vision–language features to predict motion. The adapter executes one joint-position command per prediction at 120 Hz. The simulator then advances and renders the contact produced by that command. If a finger moves away, the indentation can fall below the threshold, switching F7 off. A different command can keep the finger pressed against the bottle, extending the fault. The physics, weights and other input channels are untouched by the operator, yet subsequent observations can diverge. [§3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [Appendices A.4–A.8](https://arxiv.org/pdf/2612.24575v1#page=19) · [Replay conventions](https://arxiv.org/pdf/2612.24575v1#page=22)

UniVTAC checks whether the lift meets the task criterion within **500 actions**. Most other tasks allow 300, and Insert HDMI allows 600. The authors restart from each of 100 initial states under Clean and under each fault separately. FTP-1 passes the bottle check 97 times under Clean and 24 under F7. That is a loss of 73 percentage points, or **75.3% of the clean success rate** by my calculation. The aggregate counts leave open which individual grasps changed outcome and when they went wrong. [Appendix A.6](https://arxiv.org/pdf/2612.24575v1#page=19) · [Table S4](https://arxiv.org/pdf/2612.24575v1#page=21)

### Two old frames can lead to different next observations

The 14 faults cover availability (A1–A2), image fidelity (F1–F7), timing (T1–T3) and whether a frame belongs to the correct finger and coordinates (C1–C2). A channel swap, for instance, preserves both images but assigns them to opposite fingers. A timing problem can be harder to spot. In the Lift Bottle example in Figure 4, at 3.3 seconds the delay operator T1 and the freeze operator T2 both deliver the image captured at 1.7 seconds. At 4.1 seconds T1 advances to the 2.5-second image. T2 has resumed live delivery and jumps straight to 4.1 seconds. T3 keeps the left fingertip live throughout and delays only the right one. [Table 2](https://arxiv.org/pdf/2612.24575v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.24575v1#page=7)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="en" %}

During evaluation the delay cycles between **1.6 and 2.8 seconds**. The figure shows the lower end of that range. For each task and fault the authors share a seed and timing schedule across policies. At 120 Hz, ACT and FTP-1 must go back 192 tactile frames to get a 1.6-second delay. At 60 Hz, N0-TWAM and N0-VTLA go back 96. N0-VTLA executes 50 joint targets per prediction at 10 Hz, so counting 16 action steps as 16 tactile frames would greatly understate the delay. N0-TWAM executes 24 end-effector poses at 60 Hz. A shared clock makes the perturbation comparable even when the next opportunity to act on it differs. [Table 3 and §3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [Table S2](https://arxiv.org/pdf/2612.24575v1#page=16)

## What the Benchmark Reveals

### Which faults would a disconnection test miss?

Start with the Clean, A1 and F7 columns for the two Lift Bottle rows. Each number counts successes out of 100 simulated episodes for that policy and condition. The last two columns show two ways timing can fail, even when both images look reasonable on their own. [Tables 6](https://arxiv.org/pdf/2612.24575v1#page=11) and [S4](https://arxiv.org/pdf/2612.24575v1#page=21)

| UniVTAC task and policy | Clean | A1 missing | F7 saturated | T1 both delayed | T3 right delayed |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lift Bottle · FTP-1 | 97 | 90 | 24 | 70 | 89 |
| Lift Bottle · N0-TWAM | 58 | 0 | 55 | 55 | 56 |
| Lift Can · N0-VTLA | 88 | 87 | 65 | 52 | 45 |
| Lift Can · N0-TWAM | 93 | 0 | 17 | 91 | 91 |

On Lift Bottle, switching from missing to saturated touch cost FTP-1 66 successes and gave N0-TWAM 55 more successes per 100 attempts. On the same task, swapping the fingertip images still leaves N0-TWAM at 56/100. The authors suggest that the mere presence of a contact signal may be particularly useful to this policy. Changing the object matters. On Lift Can, saturation leaves the same model at just 17/100 despite 91/100 when both fingers are delayed. [§4.3](https://arxiv.org/pdf/2612.24575v1#page=11) · [Table S4](https://arxiv.org/pdf/2612.24575v1#page=21)

Table 6 asks whether **any of the 13 remaining faults** pushes success more than ten percentage points below A1. For FTP-1 on Lift Bottle, A1 yields 90%, so a fault must yield less than 80% to qualify. Five do. They are reduced sensitivity in the center of the image (71%), saturation (24%), delay on both fingers (70%), swapped fingers (64%) and shifted coordinates (49%). Across the benchmark, eight of 29 model–task pairs meet this rule. An A1 score of zero leaves no room to cross that threshold. It says little about how damaging another fault can be relative to Clean. [Table 6](https://arxiv.org/pdf/2612.24575v1#page=11) · [Table S4](https://arxiv.org/pdf/2612.24575v1#page=21)

### What does a small average loss mean?

ACT, a policy trained to imitate demonstrations, and N0-TWAM, a model that predicts future camera and tactile images to plan motion, cover all eight tasks. FTP-1 lacks released checkpoints for Insert HDMI and Grasp Classify. N0-VTLA has a clean result for Lift Bottle in Table 5 but no matching fault series, so that task drops out. This gives **29 clean conditions and 406 fault conditions**. For each policy, the authors first average success over its tasks for a given fault, then divide the loss by the clean mean on those tasks. Averaging those 14 relative losses gives **mRD**. A single task with low clean success can show a large relative loss without dominating mRD. [Eqs. 1–2](https://arxiv.org/pdf/2612.24575v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.24575v1#page=10)

| Simulated policy and task count | Clean success | Mean fault success | mRD | mRD on five shared tasks | Worst fault by relative loss |
| --- | ---: | ---: | ---: | ---: | --- |
| ACT · 8 | 48.0% | 28.2% | 41.2% | 37.1% | A1 · 83.9% |
| FTP-1 · 6 | 66.7% | 48.7% | 27.0% | 29.6% | F7 · 52.3% |
| N0-TWAM · 8 | 84.5% | 74.7% | 11.7% | 11.0% | A1 · 26.2% |
| N0-VTLA · 7 | 80.9% | 74.0% | 8.5% | 9.9% | T2 · 14.0% |

The order by mRD holds on the five shared tasks of Insert Hole, Insert Tube, Lift Can, Pull Out Key and Put Bottle in Shelf. But N0-VTLA, which loses the smallest fraction overall, drops just one point with missing touch on Lift Can and **43 points** with one finger delayed. Its tactile pathway takes differences from the first frame and predicts future tactile features for an action chunk. The experiment measures the behavior of that entire system. Training history, camera views and execution rates also differ across policies, limiting what the ranking can tell us about the tactile pathway itself. [Table 4](https://arxiv.org/pdf/2612.24575v1#page=9) · [Table S3](https://arxiv.org/pdf/2612.24575v1#page=20) · [Appendix A.4](https://arxiv.org/pdf/2612.24575v1#page=19)

{% assign controls = page.figures[3] %}{% include paper-figure.html figure=controls lang="en" %}

A second distinction matters when reading the dashed lines. ACT trained with touch scores **7.8%** when its stream disappears. UniVTAC’s separately trained vision-only ACT scores **30.9%**. With FTP-1 the corresponding figures are **51.2%** under A1 and **57.0%** for a separate π₀.₅ model that used the same robot trajectories and pretraining budget without touch. The [FTP-1 article explains how pretraining was matched](/paper/p/2606.13102/). These published comparisons address the choice of training setup. Only the A1 bar measures a sudden loss of input to the deployed checkpoint. [Fig. 5](https://arxiv.org/pdf/2612.24575v1#page=9) · [Appendix A.4](https://arxiv.org/pdf/2612.24575v1#page=19) · [Table S3](https://arxiv.org/pdf/2612.24575v1#page=20)

### Does reliance on touch predict sensitivity to distortion?

The authors use the relative loss under A1 as a proxy for reliance. They compare it with the average relative loss under nine faults that preserve some contact information (F2, F5–F7, T1–T3, C1 and C2). Across 29 pairs, the Spearman rank correlation is **0.66**. The ten pairs losing at least 30% under A1 lose 29.2% on average under those nine faults. The 14 pairs losing less than 10% under A1 lose 7.6%. Yet for Lift Bottle the two losses are 7.2% and 27.0% for FTP-1, versus 100% and 7.9% for N0-TWAM. The overall trend leaves considerable uncertainty for a specific grasp. [Appendix B.4](https://arxiv.org/pdf/2612.24575v1#page=21) · [Tables S5–S6](https://arxiv.org/pdf/2612.24575v1#page=22)

**Reproducing the comparison.** The counts above follow [Table S4 of v1](https://arxiv.org/pdf/2612.24575v1#page=21). The authors’ [example CSV at e0d406a](https://github.com/yanglei18/RoboTouch/blob/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b/examples/reproduction/results/measured-task-condition.csv) is a separate snapshot. It contains 450 rows covering 30 pairs with 10–100 trials per row. For FTP-1 on Lift Bottle it lists 85/92, 79/92 and 21/92 for Clean, A1 and F7. Mixing those rows with the paper would change both the numerator and denominator.

## Further Analysis

For a new lifting policy I would start with the same initial states under Clean, missing touch and saturation. The three runs separate the cost of losing tactile input from the cost of continuing to act on a distorted signal.

**Limitation (authors).** A single strong setting per fault gives no estimate of the failure rate on deployed hardware. [§5](https://arxiv.org/pdf/2612.24575v1#page=11)

**Follow-up experiment.** I reanalyzed Table S4 to see which three faults I would pick on a new task. When I held out Lift Bottle, I picked saturation and found FTP-1's low of 24%. When I held out FTP-1 instead, the lowest score I found on that same lift was 89%. I traced the difference in [What Did a Third Tactile Fault Test Catch?](/work-log/robotouch/)

**Proposed check.** To learn when the bottle lift first goes wrong, replay the same pre-contact state with several saturation thresholds and record the first changed joint command, the bottle’s distance from the wall and the final lift outcome for each seed.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손끝에 들어오는 영상이 멀쩡해 보여도 조금 전 파지 상태를 보여줄 수 있다. 정상 입력과 센서 연결을 끊은 조건만 비교하면 이런 시간 차이가 동작에 미치는 영향을 놓친다.
- **기여.** RoboTouch는 UniVTAC의 여덟 과제에서 네 policy를 평가한다. 손끝 영상에 14가지 오류를 하나씩 적용하고, 그 입력으로 선택한 동작이 다음 관측을 바꾸도록 시뮬레이션을 진행한다.
- **Novelty.** 초기 상태를 맞추고 센서의 sampling rate가 달라도 같은 시간 동안 오류를 준다. 시뮬레이션에서 물체에 닿아 있는 동안에만 영상이 달라지는 오류도 손가락별로 구현했다.
- **검증.** Lift Bottle에서 FTP-1은 정상 입력으로 97/100회, 촉각이 끊기면 90/100회, 영상이 포화되면 24/100회 성공했다. 같은 순서로 N0-TWAM은 58회, 0회, 55회 성공했다.
- **한계.** 시뮬레이션에서 생성한 GelSight Mini 영상에 각 오류를 강한 설정 하나로 적용했다. 이 조건에서 policy가 얼마나 민감한지는 알 수 있지만 실물 센서에서 오류가 얼마나 자주 일어나는지는 알 수 없다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 과제와 평가 방법

### 병을 드는 동안 손끝에서 무엇이 보일까?

병이 벽을 향해 바닥에 누워 있다. 로봇은 gripper로 병을 잡고 수직으로 들어 올리는 동안 **병 밑면과 벽 사이의 거리를 5 cm 이내**로 유지해야 한다. 아래 녹화본에서 왼쪽 손끝의 접촉 무늬를 따라가 보자. 0.8초에는 세로에 가깝던 띠가 2.4초에는 거의 수평으로 돌아간다. 3.5초가 되면 센서 표면의 점들이 다시 하나씩 뚜렷하게 보인다. 물체에 닿았는지만 표시하는 신호라면 이렇게 접촉 모양이 달라지는 과정은 놓친다. [표 S1](https://arxiv.org/pdf/2612.24575v1#page=15) · [그림 S6](https://arxiv.org/pdf/2612.24575v1#page=28)

실험에 쓰인 로봇은 Isaac Sim에서 동작하는 Franka Panda다. UniVTAC은 양쪽 손끝에 장착한 GelSight Mini의 촉각 영상을 각각 320 × 240으로, 머리와 손목 카메라의 RGB 영상을 각각 480 × 270으로 렌더링한다. **FTP-1**이 Lift Bottle에서 읽는 입력은 머리 카메라 영상, 두 손끝의 촉각 영상, 관절 위치, 언어 지시다. 손목 카메라는 Insert Tube와 Lift Can에서만 사용한다. RoboTouch 저자들은 공개된 가중치를 그대로 썼다. FTP-1 연구진이 센서 21종에서 수집한 약 3,000시간의 데이터로 pretraining한 뒤 UniVTAC 과제마다 시연 50개로 fine-tuning한 모델이다. [표 3](https://arxiv.org/pdf/2612.24575v1#page=8) · [부록 A.1](https://arxiv.org/pdf/2612.24575v1#page=15) · [부록 A.4](https://arxiv.org/pdf/2612.24575v1#page=19)

모든 episode에서 첫 관측은 정상이다. 두 번째 관측부터 adapter가 원본 영상을 policy 입력 형식으로 바꾸기 직전에 RoboTouch가 개입한다. **Stream Absence(A1)** 조건에서는 물체에 닿기 전부터 양쪽 손끝 영상의 모든 픽셀에 0을 넣는다. 영상이 누락됐다는 표시도 따로 보내지 않는다. **High-Load Saturation(F7)** 조건에서는 손가락이 공중에 떠 있는 동안 원본 영상을 그대로 전달한다. 한쪽 손끝의 젤이 0.8 mm만큼 눌리면 그 손끝에 F7을 적용하고, 눌린 깊이가 0.3 mm 미만으로 줄어들면 해제한다. 켜고 끄는 기준이 다르기 때문에 병을 들어 올리며 누르는 힘이 조금 약해져도 포화 상태가 이어질 수 있다. [§3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [표 S2](https://arxiv.org/pdf/2612.24575v1#page=16)

점 무늬가 사라진 자리는 어떻게 채울까? F7은 현재 영상에서 점이 없는 비접촉 기준 영상 **B**를 빼고, 점이 있던 자리의 응답은 주변 픽셀로 채워 접촉에 따른 변화를 추정한다. 이 응답의 크기에 따라 각 픽셀에서 원본을 대체할 비율을 정한다. 영상 값을 0에서 1 사이로 맞췄을 때, 응답 크기가 0.002에서 0.004로 커지는 동안 대체 비율은 0에서 1로 부드럽게 증가한다. 비율이 1이 되면 해당 픽셀에는 **B + 0.15 × (1 − B)** 값만 남는다. 임곗값이 워낙 낮아 접촉 중에는 거의 화면 전체에 이 고정된 무늬가 나타난다. 따라서 물체에 닿는 순간은 구분할 수 있지만 어디에 어떤 모양으로 닿았는지 알아보기는 어려워진다. [그림 3](https://arxiv.org/pdf/2612.24575v1#page=6) · [식 S10](https://arxiv.org/pdf/2612.24575v1#page=18)

{% assign bottle = page.figures[1] %}{% include paper-figure.html figure=bottle lang="ko" %}

위 그림은 한 번 녹화한 동작을 반복 재생해 모든 행에서 같은 시점의 접촉을 비교하도록 만들었다. 실제 **closed-loop 평가**에서는 FTP-1이 전달받은 영상을 tactile token으로 바꾼다. Action expert는 이 token과 vision–language feature를 함께 읽어 다음 동작을 예측한다. Adapter는 예측 한 번당 관절 위치 명령 하나를 실행하며, 명령 실행 주파수는 120 Hz다. 그러면 시뮬레이터가 그 동작으로 바뀐 접촉 상태를 다시 영상으로 만든다. 손가락이 병에서 멀어져 젤이 눌린 깊이가 기준보다 작아지면 F7이 꺼진다. 반대로 병을 계속 누르는 명령을 내렸다면 오류도 더 오래갈 수 있다. 오류를 주입할 때 물리 법칙과 가중치, 다른 입력 채널을 그대로 두더라도 이후에 관측하는 장면은 이렇게 달라진다. [§3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [부록 A.4–A.8](https://arxiv.org/pdf/2612.24575v1#page=19) · [녹화본 재생 방식](https://arxiv.org/pdf/2612.24575v1#page=22)

Lift Bottle에서는 **최대 500개 동작** 안에 UniVTAC이 정한 성공 조건을 충족해야 한다. Insert HDMI는 600개, 나머지 과제는 300개까지 허용한다. 저자들은 같은 초기 상태 100개에서 정상 입력인 Clean과 14개 오류 조건을 각각 실행했다. FTP-1은 Clean에서 병을 97번, F7에서 24번 성공적으로 들었다. 차이는 73%p다. 정상 조건의 success rate를 분모로 놓고 계산하면 **상대 하락률은 75.3%**다(필자의 계산). 합계만으로는 어떤 초기 상태에서 성패가 뒤바뀌었는지, 실패한 동작은 어느 시점부터 달라졌는지 알 수 없다. [부록 A.6](https://arxiv.org/pdf/2612.24575v1#page=19) · [표 S4](https://arxiv.org/pdf/2612.24575v1#page=21)

### 지금 같은 영상을 보여줘도 다음에 들어올 영상이 다르다

14개 오류는 영상이 도착하는지(A1–A2), 영상이 실제 접촉을 얼마나 충실히 담는지(F1–F7), 제때 도착하는지(T1–T3), 손가락과 좌표가 올바르게 대응하는지(C1–C2)에 따라 나뉜다. 예를 들어 좌우 채널을 맞바꾸면 영상 두 장은 멀쩡하지만 각각 반대편 손가락의 상태를 알려준다. 시간 오류는 한 장만 봐서는 더 알아채기 어렵다. 그림 4의 Lift Bottle 예시에서 3.3초가 되면 양쪽 영상을 늦게 전달하는 T1과 영상을 멈춰 두는 T2가 모두 1.7초에 촬영한 영상을 보낸다. 4.1초가 되면 T1은 2.5초에 촬영한 다음 영상으로 넘어간다. T2는 정지가 풀리면서 곧바로 4.1초의 현재 영상을 보낸다. T3에서는 왼쪽에 현재 영상이 계속 들어오고 오른쪽만 늦어진다. [표 2](https://arxiv.org/pdf/2612.24575v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.24575v1#page=7)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="ko" %}

실제 평가에서 지연 시간은 **1.6~2.8초** 사이를 오간다. 그림에서 사용한 1.6초는 그중 최솟값이다. 저자들은 과제와 오류가 같으면 모델 간에 같은 seed로 만든 시간표를 공유한다. 1.6초 전 영상을 꺼내려면 촉각을 120 Hz로 읽는 ACT와 FTP-1은 192프레임, 60 Hz로 읽는 N0-TWAM과 N0-VTLA는 96프레임을 거슬러 올라가야 한다. N0-VTLA는 한 번 예측할 때마다 관절 위치 명령 50개를 10 Hz로 실행한다. 이때 1.6초 동안 실행한 명령이 16개라고 해서 촉각 영상을 16프레임만 늦추면 지연 시간이 크게 줄어든다. N0-TWAM은 말단 자세 24개를 60 Hz로 실행한다. 센서가 몇 초 늦어지는지를 맞추더라도 새 관측을 다음 동작에 반영할 기회는 이처럼 모델마다 다르다. [표 3과 §3.4](https://arxiv.org/pdf/2612.24575v1#page=8) · [표 S2](https://arxiv.org/pdf/2612.24575v1#page=16)

## 촉각을 끄는 실험에서 놓치는 것

### 센서 연결만 끊어 봤다면 어떤 오류를 놓쳤을까?

먼저 Lift Bottle 두 행의 Clean, A1, F7을 차례로 비교해 보자. 각 숫자는 해당 policy와 오류 조건으로 시뮬레이션을 100번 실행해 성공한 횟수다. 마지막 두 열은 양쪽 영상이 각각 멀쩡해 보여도 전달 시각이 달라졌을 때 어떤 일이 생기는지 보여준다. [표 6](https://arxiv.org/pdf/2612.24575v1#page=11) · [표 S4](https://arxiv.org/pdf/2612.24575v1#page=21)

| UniVTAC 과제와 policy | Clean | A1 누락 | F7 포화 | T1 양쪽 지연 | T3 오른쪽 지연 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lift Bottle · FTP-1 | 97 | 90 | 24 | 70 | 89 |
| Lift Bottle · N0-TWAM | 58 | 0 | 55 | 55 | 56 |
| Lift Can · N0-VTLA | 88 | 87 | 65 | 52 | 45 |
| Lift Can · N0-TWAM | 93 | 0 | 17 | 91 | 91 |

Lift Bottle에서 촉각 누락을 포화로 바꾸자 100회당 성공 횟수가 FTP-1은 66회 줄고 N0-TWAM은 55회 늘었다. 같은 과제에서 N0-TWAM은 양쪽 손끝 영상을 맞바꿔도 56/100회 성공한다. 저자들은 이 policy에 접촉 신호가 들어온다는 사실 자체가 중요할 수 있다고 해석한다. 이 해석을 다른 물체에 적용할 때는 주의가 필요하다. N0-TWAM이 캔을 들어 올릴 때는 양쪽 영상이 모두 늦어져도 91/100회 성공하지만, 영상이 포화되면 17/100회만 성공한다. [§4.3](https://arxiv.org/pdf/2612.24575v1#page=11) · [표 S4](https://arxiv.org/pdf/2612.24575v1#page=21)

표 6은 **A1을 제외한 나머지 13개 오류** 중 하나라도 A1보다 success rate를 10%p 넘게 낮추는지 묻는다. FTP-1의 Lift Bottle에서는 A1이 90%이므로 80% 미만이어야 한다. 이 기준에 해당하는 오류는 영상 중앙부 감도 저하(71%), 포화(24%), 양쪽 영상 지연(70%), 좌우 영상 교환(64%), 좌표 정렬 오류(49%)의 다섯 가지다. 전체 29개 모델·과제 조합 중 8개에서 이 기준을 충족하는 오류가 나왔다. A1에서 이미 성공 횟수가 0이라면 다른 오류가 그보다 낮아질 여지가 없다. 이런 조합은 표 6에 빠져도 Clean과 비교했을 때 손실이 클 수 있다. [표 6](https://arxiv.org/pdf/2612.24575v1#page=11) · [표 S4](https://arxiv.org/pdf/2612.24575v1#page=21)

### 평균 하락률이 작으면 무엇을 알 수 있을까?

시연 동작을 모방하도록 학습한 ACT와 미래의 카메라·촉각 영상을 예측해 동작을 결정하는 N0-TWAM은 여덟 과제를 모두 수행했다. FTP-1은 Insert HDMI와 Grasp Classify의 공개 checkpoint가 없다. 표 5에서 N0-VTLA의 Lift Bottle은 정상 조건 결과만 있고 대응하는 오류 실험이 없어 평균에서 빠졌다. 이렇게 남은 29개 모델·과제 조합에 각각 정상 입력과 14개 오류를 적용해 **정상 조건 29개와 오류 조건 406개**를 평가했다. 저자들은 모델 하나와 오류 하나를 고른 다음 해당 모델이 지원하는 과제들의 success rate를 먼저 평균한다. 이 값이 같은 과제들의 Clean 평균에서 얼마나 떨어졌는지 구하고 Clean 평균으로 나눈다. 오류별로 이렇게 계산한 상대 하락률 14개의 평균이 **mRD**다. 원래 성공률이 낮은 과제 하나에서 상대 하락률이 커도 mRD에 미치는 영향은 작을 수 있다. [식 1–2](https://arxiv.org/pdf/2612.24575v1#page=8) · [표 5](https://arxiv.org/pdf/2612.24575v1#page=10)

| 시뮬레이션 policy와 과제 수 | 정상 성공률 | 오류 평균 성공률 | mRD | 공통 5과제 mRD | 상대 하락률이 가장 큰 오류 |
| --- | ---: | ---: | ---: | ---: | --- |
| ACT · 8개 | 48.0% | 28.2% | 41.2% | 37.1% | A1 · 83.9% |
| FTP-1 · 6개 | 66.7% | 48.7% | 27.0% | 29.6% | F7 · 52.3% |
| N0-TWAM · 8개 | 84.5% | 74.7% | 11.7% | 11.0% | A1 · 26.2% |
| N0-VTLA · 7개 | 80.9% | 74.0% | 8.5% | 9.9% | T2 · 14.0% |

네 모델이 모두 수행한 Insert Hole, Insert Tube, Lift Can, Pull Out Key, Put Bottle in Shelf로 범위를 좁혀도 mRD 순서는 유지된다. 평균 하락률이 가장 작은 N0-VTLA도 캔을 들 때는 어떤 오류냐에 따라 결과가 크게 달라졌다. 정상 조건 대비 success rate는 촉각을 끄면 1%p, 오른쪽 손끝 영상만 늦추면 **43%p** 떨어졌다. N0-VTLA는 첫 프레임과 현재 영상의 차이로 다음 action chunk 동안의 tactile feature를 예측한다. 여기서 평가한 대상은 이 과정이 포함된 policy 전체다. 학습 이력과 카메라 구성, 명령 실행 주기도 모델마다 달라 위 순위에서 촉각을 처리하는 구조만의 효과를 분리하기 어렵다. [표 4](https://arxiv.org/pdf/2612.24575v1#page=9) · [표 S3](https://arxiv.org/pdf/2612.24575v1#page=20) · [부록 A.4](https://arxiv.org/pdf/2612.24575v1#page=19)

{% assign controls = page.figures[3] %}{% include paper-figure.html figure=controls lang="ko" %}

위 검은 점선을 해석하려면 촉각을 언제부터 쓰지 않았는지도 살펴야 한다. 촉각을 쓰도록 학습한 ACT의 success rate는 실행 중 입력이 끊기면 **7.8%**다. UniVTAC에서 촉각 없이 따로 학습한 vision-only ACT는 **30.9%**다. FTP-1은 A1에서 **51.2%**이고, 같은 로봇 궤적과 pretraining 예산으로 촉각 없이 학습한 별도 모델 π₀.₅는 **57.0%**다. [FTP-1 해설에서 두 모델의 pretraining 조건을 어떻게 맞췄는지](/paper/p/2606.13102/) 확인할 수 있다. 선행 연구에서 가져온 두 비교군은 학습 조건을 선택할 때 참고할 값이다. 같은 checkpoint에서 실행 중 촉각이 갑자기 끊긴 상황은 A1 막대에 해당한다. [그림 5](https://arxiv.org/pdf/2612.24575v1#page=9) · [부록 A.4](https://arxiv.org/pdf/2612.24575v1#page=19) · [표 S3](https://arxiv.org/pdf/2612.24575v1#page=20)

### 촉각에 의존할수록 왜곡에도 취약할까?

저자들은 A1에서의 상대 하락률을 촉각 의존도의 대리 지표로 삼았다. 이를 접촉 정보가 일부 남는 아홉 가지 오류(F2, F5–F7, T1–T3, C1, C2)의 평균 상대 하락률과 비교했다. 전체 29개 조합에서 Spearman 순위상관계수는 **0.66**이다. A1에서 30% 이상 떨어진 10개 조합은 아홉 오류에서도 평균 29.2% 떨어졌다. A1에서 10% 미만으로 떨어진 14개 조합은 평균 7.6% 떨어졌다. 그런데 Lift Bottle만 놓고 보면 FTP-1은 두 값이 각각 7.2%와 27.0%이고 N0-TWAM은 100%와 7.9%다. 전체적으로 관찰된 경향만으로 특정 파지 동작이 왜곡에 얼마나 민감할지 예측하기 어려운 이유다. [부록 B.4](https://arxiv.org/pdf/2612.24575v1#page=21) · [표 S5–S6](https://arxiv.org/pdf/2612.24575v1#page=22)

**수치를 다시 확인할 때.** 위 성공 횟수는 [논문 v1의 표 S4](https://arxiv.org/pdf/2612.24575v1#page=21)를 따랐다. 저자들이 공개한 [e0d406a 버전의 예제 CSV](https://github.com/yanglei18/RoboTouch/blob/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b/examples/reproduction/results/measured-task-condition.csv)는 별도의 실험 집계본이다. 총 450행에 30개 모델·과제 조합이 있고 행마다 시행 횟수가 10~100회로 다르다. FTP-1의 Lift Bottle도 Clean, A1, F7 순으로 85/92회, 79/92회, 21/92회다. 이 행들을 논문 결과와 섞으면 성공 횟수와 분모가 모두 달라진다.

## 추가 분석

새로 학습한 병 들기 policy를 평가할 때는 같은 초기 상태에서 정상, 촉각 누락, 포화의 세 조건을 우선 비교해 볼 만하다. 이렇게 하면 촉각이 끊겼을 때의 손실과 왜곡된 신호에 계속 반응할 때의 손실을 구분할 수 있다.

**한계(저자).** 오류마다 강한 설정 하나만 시험해 실물에서 오류가 발생하는 빈도를 추정할 수 없다. [§5](https://arxiv.org/pdf/2612.24575v1#page=11)

**후속 실험.** 표 S4에서 새 과제에 쓸 촉각 오류 세 가지를 골라 봤다. 병 들기 결과를 가리고 고르면 포화가 포함돼 FTP-1의 최저 성공률 24%를 찾았다. FTP-1의 결과를 통째로 가리고 고르면 같은 병 들기에서 89%까지만 보였다. 두 결과가 갈린 이유를 Work Log의 [세 번째 촉각 오류 검사로 무엇을 더 찾았을까](/work-log/robotouch/)에 정리했다.

**확인 제안.** 병을 드는 동작이 언제부터 어긋나는지 알아보려면 접촉 직전 상태를 동일하게 맞추고 포화 임곗값을 여러 수준으로 바꿔 가며 seed별로 최초로 달라진 관절 명령, 병과 벽 사이 거리, 최종 성공 여부를 기록해 보자.
