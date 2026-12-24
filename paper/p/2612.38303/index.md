---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexGauge: Benchmarking Dexterous Manipulation Beyond Task Success"
description: "In DexGauge, a simulated hand found a hidden ball with a sideways sweep and passed 16 of 20 grasps. Why did changing the contact rule flag all 16 on replay?"
paper_id: arxiv:2612.38303
permalink: /paper/p/2612.38303/
comment_id: paper-2612.38303
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Langyong Shi", "Pengfei Wang", "Runru Zhang", "Chengjin Pi", "Yulong Zhao", "Zhengxu Hou", "Shuo Gao", "Wenli Li", "Lingfei Liao", "Qiangang Zhu", "Wei Cheng", "Chaojie Dong", "Xinyi Quan", "Zixin Ye", "Yongchao Huang", "Chunle Gao", "Yi He", "Yuhang Li", "Tongyu Wei", "Zhiyu Sun", "Huaxia Xia", "Xiaoxiao Hu"]
affiliations: ["LinkerBot Evolabs"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38303v1
aliases: ["DexGauge"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38303v1
  - label: Benchmark
    url: https://github.com/linkerbot-org/DexGauge
  - label: Arena
    url: https://github.com/linkerbot-org/DexGauge-Arena
  - label: Dataset
    url: https://huggingface.co/datasets/luban-arena/DexGaugeDataset
  - label: Assets
    url: https://huggingface.co/datasets/luban-arena/DexGaugeAsset
summary: "A simulated hand that waited for touch before closing never secured the hidden ball in 20 trials. Adding a sideways sweep produced 16 passes, yet a change in how DexGauge dated contact flagged all 16 for moving the fingers too early."
summary_ko: "가려진 공을 잡는 시뮬레이션에서 손끝에 신호가 올 때까지 손가락을 편 채 기다리면 20번 모두 실패했다. 통 안에서 손을 옆으로 움직여 공을 찾자 16번 성공했지만, DexGauge가 접촉 시작 시점을 정하는 기준을 바꾸자 그 16번 모두 손가락을 일찍 움직였다는 판정을 받았다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.benchmark, contribution.dataset, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.dataset-release]
featured_tags: [contribution.benchmark, topic.dexterous-manipulation, site.fingertip, statistics.paired-trials, modelname.act]
conditions:
  - label: "DexGauge · 50 scripted demonstrations per task and hand · 350 L20 and 350 O6"
    source: "Figs. 1–3, §§3.1–3.3, Tables 2, 18 and 27, Appendix H, pp. 1, 5–7, 32, 41–42"
    tags: [resourcerole.introduced, resourcerole.training-source, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, task.grasping, task.in-hand-rotation, task.insertion, taskname.peg-in-hole, task.regrasping, task.handover, task.pick-and-place, object.rigid-object, object.deformable-object, object.occlusion, object.tight-tolerance, scenario.multi-stage, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.scripted-collection, dataunit.trajectory, annotation.action-label, annotation.language-instruction, dataquality.coverage, release.open-data, release.simulator-assets, access.public-download]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
      - [modality.proprioception, origin.simulated, stage.data-collection]
      - [modality.touch, site.fingertip, signal.normal-force, signal.pressure-map, granularity.per-taxel, origin.simulated, stage.data-collection]
  - label: "Hidden trials · L20 and O6 leaderboards · five trials per task and submission"
    source: "§§4.4–5.2, Tables 3–4, Fig. 7, Tables 21–25, pp. 10–12, 37–39"
    tags: [evalenv.simulation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, exposure.held-out, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, metric.success-rate, metric.task-score, probe.independent-judge, probe.re-evaluation, auditoutcome.ranking-reversal, collectionmethod.policy-rollouts, dataunit.episode]
  - label: "O6 leaderboard · Direct, Hybrid, Rules and two robot-use agents trained with RL"
    source: "§5.2, Table 4 and Appendix G.4, pp. 11–12, 40"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, system.rua, agent.skill-library, role.router, action.discrete-skill, evalcoverage.multi-task-evaluation, task.grasping, task.pick-and-place, object.deformable-object, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "L20 open bin · ACT, Diffusion Policy and SmolVLA trained on 315 demonstrations with RGB and joint angles"
    source: "§6.1.1, Tables 5A–B, 16 and 28, pp. 12–13, 29–30, 42"
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, modelname.act, modelname.diffusion-policy, family.vla, learning.imitation-learning, traincoverage.multi-task-training, split.episode-split, evalcoverage.multi-task-evaluation, cameraview.multi-view, action.joint-position, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, ablation.without-touch, task.handover, task.grasping, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "L20 open bin · ACT, Diffusion Policy and SmolVLA with touch · 105 matched pairs and five extra ACT handovers"
    source: "Figs. 3–4, 6 and 8, §§4.1–4.3 and 6.1, Tables 5, 16 and 19, pp. 7–9, 12–14, 30, 34"
    tags: [methodrole.ablation, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, modelname.act, modelname.diffusion-policy, family.vla, learning.imitation-learning, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, action.joint-position, cameraview.multi-view, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, probe.input-perturbation, ablation.frozen-policy, ablation.with-touch, ablation.sensor-dropout, task.handover, task.grasping, metric.success-rate, metric.task-score, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, signal.normal-force, signal.pressure-map, granularity.per-taxel, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "L20 · tactile fusion ablations, sensor perturbations and repeated rendering"
    source: "Figs. 8 and 13, Tables 12, 16 and 19–20, Appendix F.1–F.2, pp. 14, 27, 30, 34–36"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, modelname.act, fusion.concatenation, fusion.gating, fusion.token-injection, probe.controlled-ablation, probe.input-perturbation, robust.sensor-noise, robust.sensor-failure, robust.latency-shift, robust.visual-shift, issue.reproducibility, task.handover, task.grasping, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, signal.normal-force, granularity.per-taxel, origin.simulated, use.policy-input]
  - label: "S1 · O6 heavy can · proprioceptive residual PPO (B) trained without touch"
    source: "§6.1.3, Table 6, Appendix D.6, pp. 14–15, 31–32"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, backbone.rnn, learning.online-rl, task.grasping, object.rigid-object, object.sustained-contact, robust.force-perturbation, ablation.without-touch, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.task-score]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "S1 · O6 heavy can · same residual PPO with fingertip input intact (D) and masked (C)"
    source: "§6.1.3, Tables 6 and 11, Appendix D.6, pp. 14–15, 27, 31–32"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, backbone.rnn, learning.online-rl, task.grasping, object.rigid-object, object.sustained-contact, robust.force-perturbation, ablation.frozen-policy, ablation.with-touch, ablation.sensor-dropout, probe.input-perturbation, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.task-score]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input, stage.inference-only]
  - label: "S7 · O6 covered bin · frozen ACT-Touch, finger gate alone and gate with lateral search"
    source: "§§6.2.3–6.2.4, Table 8, Fig. 10, Appendices D.4–D.5 and G.3, pp. 16–18, 31, 39–40"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modelname.act, task.grasping, task.pick-and-place, object.deformable-object, object.occlusion, object.partial-observability, action.joint-position, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, ablation.frozen-policy, ablation.with-touch, probe.controlled-ablation, probe.error-analysis, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, exposure.held-out, metric.success-rate, metric.task-score]
    sensors:
      - [modality.touch, site.fingertip, signal.normal-force, granularity.per-taxel, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "S7 · recorded O6 trajectories rescored with a different contact onset"
    source: "§6.2.4 and Appendix D.5, pp. 18, 31"
    tags: [evalenv.offline-replay, datasource.simulation-data, dataunit.trajectory, dataunit.contact-event, task.grasping, object.deformable-object, audittarget.evaluator-audit, issue.metric-validity, protocol.offline-evaluation, protocol.automated-scoring, probe.re-evaluation, auditoutcome.sensitivity]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-taxel, origin.simulated, use.verifier-input, stage.offline-assessment]
      - [signal.normal-force, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "Hardware reference · ROKAE AR5-08 and O6 · ten physical ball grasps for signal comparison"
    source: "§6.3.2, Fig. 12 and Appendix A.1, pp. 18–20, 25"
    tags: [evalenv.real-robot, armcount.single-arm, eef.dexterous-hand, morphology.five-finger, task.grasping, object.deformable-object, datasource.real-world-data, dataquality.calibration, protocol.offline-evaluation]
    sensors:
      - [modality.touch, site.fingertip, signal.pressure-map, granularity.per-taxel, origin.measured, use.reference-measurement, stage.offline-assessment]
figures:
  - image: /paper/p/2612.38303/images/evaluation.png
    alt:
      en: "A simulated L20 handover with a feedback loop above a separate path from recorded states to a trial report."
      ko: "L20이 상자를 건네는 시뮬레이션에서 동작을 제어하는 과정과 기록한 상태로 점수를 계산하는 과정."
    caption:
      en: "Follow the upper arrows around the control loop. Masking alters what reaches the L20 policy. Below, the evaluator can still read the original forces and rescore the same motion."
      ko: "위쪽 화살표를 따라가면 masking이 L20 policy로 들어가는 신호를 바꾼다. 아래쪽 채점기는 원래의 접촉력을 읽고 같은 동작을 다시 채점할 수 있다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.38303v1#page=8
  - image: /paper/p/2612.38303/images/visibility.png
    alt:
      en: "Head and wrist views of an orange ball in an open bin and beneath a cover of flexible bristles."
      ko: "덮개가 없는 통과 솔로 입구를 가린 통에 든 주황색 공을 머리와 손목 카메라로 본 장면."
    caption:
      en: "Compare the right wrist views in b and e. The bristles obscure the ball before lift. The pixel fractions below refer to 50 scripted demonstrations, and bristle motion may still give clues."
      ko: "b와 e의 오른쪽 손목 영상을 보면 공을 들기 전에 솔이 시야를 가린다. 아래 비율은 스크립트로 만든 시연 50개에서 공이 차지한 픽셀 비율이다. 솔의 움직임이 단서가 될 수 있다."
    locator: "Fig. 9 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.38303v1#page=16
  - image: /paper/p/2612.38303/images/search.png
    alt:
      en: "Right palm position with and without search, then cumulative counts of gate releases and judged contact onsets for 20 O6 grasps."
      ko: "탐색 여부에 따른 오른손 손바닥 위치와 O6 실험 20회에서 gate가 풀린 횟수 및 채점기가 접촉을 인정한 횟수의 누적값."
    caption:
      en: "In a, the dashed line flattens when the hand waits. In b, the median gate release is 7.82 s and the median onset of sustained force plus touch is 9.38 s. The force-only onset used in scoring is absent from this plot."
      ko: "a에서 기다리기만 한 손의 위치를 나타낸 점선은 거의 수평이다. b에서 gate가 풀린 시점의 중앙값은 7.82초, 힘과 촉각이 함께 유지되기 시작한 시점의 중앙값은 9.38초다. 채점에 쓰이는 힘 단독 기준의 시작점은 그림에 없다."
    locator: "Fig. 10 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.38303v1#page=17
---

## At a Glance

- **Problem.** A robot can keep a can from slipping by squeezing hard from the start. Watching the can reach its destination tells us little about whether the hand reacted to a change in load.
- **Contribution.** DexGauge checks the physical events inside seven simulated tasks with two five-finger hands, LinkerHand L20 and O6.
- **Novelty.** The evaluator keeps the original force, motion and deformation records even when the policy loses touch. This lets the authors change a scoring rule after the robot has stopped.
- **Evidence.** In 20 paired O6 can lifts, masking touch increased the number reaching every stage from 13 to 15. Passes fell from six to zero.
- **Limitation.** A controller trained without touch passed four of the same 20 trials. Losing a familiar input and learning to work without it are different tests.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### When is it safe to move a finger?

A soft orange ball lies in a bin. The right hand has 35 seconds to find it, lift it at least 10 mm clear of the rim, carry it to a tray and release it so it settles. The fingers should stay open until contact. A robot that closes around a memorized location could otherwise pass without ever needing to feel its way around. [S7 instruction](https://arxiv.org/pdf/2612.38303v1#page=41) · [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27)

The ball is 65 mm across and its starting position varies within just 15.4 × 22.8 mm. A hand sweeping along a fixed path could cover much of that region. To limit visual guidance, the authors cover the bin with 90 flexible bristles in three layers. The bristles part around the wrist and spring back. In 50 scripted demonstrations, the ball occupied an average of 0.0032% of the right wrist image before lift. A learned policy could still find a different viewing angle. [§6.2.1](https://arxiv.org/pdf/2612.38303v1#page=15) · [Fig. 9](https://arxiv.org/pdf/2612.38303v1#page=16)

{% assign visibility = page.figures[1] %}{% include paper-figure.html figure=visibility lang="en" %}

The robot has two seven-joint arms, a head camera and two wrist cameras. The cameras supply RGB at 30 Hz. Joint positions and fingertip readings arrive at 100 Hz. Each fingertip carries an array of sensing cells called taxels. The simulator models normal force only and omits shear. With O6 hands the robot has 26 actuated joints and 400 taxels in total. With L20 hands those counts rise to 46 and 720. The team trains separate policies for each design. [§3.2](https://arxiv.org/pdf/2612.38303v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.38303v1#page=7) · [§6.4](https://arxiv.org/pdf/2612.38303v1#page=20)

For the local O6 experiment, the authors freeze ACT-Touch, an imitation policy that predicts a sequence of joint targets. A **gate** holds the six right-hand finger targets fixed while the arm can keep moving. Two consecutive right-hand readings of at least one count, 35 ms apart, release the fingers to follow the policy. The simulator pauses during inference. After movement resumes, the hand's new position determines what it can feel next. [§4.1](https://arxiv.org/pdf/2612.38303v1#page=7) · [§6.2.3](https://arxiv.org/pdf/2612.38303v1#page=16)

From step 90 the search controller checks the arm angles over 30 steps. It detects a stall when net displacement falls below 0.035 rad and maximum deviation from the window mean falls below 0.030 rad. On a stall it takes 35 steps to align the palm, then sweeps sideways at 25 mm/s without knowing the ball position. New readings can then release the gate. [Table 8](https://arxiv.org/pdf/2612.38303v1#page=17) · [Appendix D.4](https://arxiv.org/pdf/2612.38303v1#page=31)

### A trial where the gate opened too soon for the judge

The evaluator saves physical states at 200 Hz. It confirms touch when normal force exceeds 0.2 N and at least one tactile count is present for **40 ms**, spanning nine samples. It dates contact back to the start of that interval. Two positive readings from the controller leave the intervening load unknown. Conversely, force can spread across enough cells that none responds yet. [§6.2.4](https://arxiv.org/pdf/2612.38303v1#page=18) · [Appendix D.5](https://arxiv.org/pdf/2612.38303v1#page=31)

After confirming touch, the local O6 evaluator looks back half a second from whichever 40 ms interval began earlier, sustained force alone or force with a tactile response. For each finger target it measures the largest departure in either direction from the value at the beginning of that window.

On seed 20304 the gate opened at 8.610 s. Sustained force began at 9.800 s and the combined criterion began at 9.830 s. The evaluator therefore checked commands from 9.300 to 9.800 s. A finger target moved 0.1406 rad within that window, more than twice the 0.06 rad limit. That violation rules out a pass. The magnitude alone cannot tell us whether the finger closed, opened or adjusted after brushing the ball. [Appendix D.5, timing table](https://arxiv.org/pdf/2612.38303v1#page=31) · [Appendix G.3](https://arxiv.org/pdf/2612.38303v1#page=40)

### What survives a failed attempt?

DexGauge records completion **S**, weighted stage progress **P** and the violations separately. In S7, reaching the bin earns 0.10, touch adds 0.15 and grasp adds 0.15. Lifting clear, transport, release and settling supply the remaining 0.60. The evaluator also checks compression during lift (0.4–12 mm), residual deformation (at most 3 mm) and right-hand force (at most 25 N). [Fig. 5](https://arxiv.org/pdf/2612.38303v1#page=8) · [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27)

An attempt without violations earns 30P points. A valid completion adds 60 and up to 10 more for quality, based here on compression, time to touch and force. A violation cancels completion and leaves half the progress points for one violation category or a quarter for both safety and task rules. Reaching every stage with one category of violation can therefore earn 15 points. A clean attempt that stops at the reach earns three. [Eq. 1](https://arxiv.org/pdf/2612.38303v1#page=8) · [§4.2](https://arxiv.org/pdf/2612.38303v1#page=9)

## What the Benchmark Reveals

### Why did waiting eliminate every violation?

After development the authors fixed the thresholds and ran each controller once from each of 20 new matched starting states. All three used the same O6 ACT-Touch weights and local rules. The motion column counts violations **among attempts eligible for that check**. [Table 8](https://arxiv.org/pdf/2612.38303v1#page=17) · [Appendix G.3](https://arxiv.org/pdf/2612.38303v1#page=39)

| Simulated S7 controller | All stages | Motion violations | Passes | Mean score |
| --- | ---: | ---: | ---: | ---: |
| ACT-Touch | 13/20 | 20/20 | 0/20 | 10.88 |
| Gate alone | 0/20 | No eligible trials | 0/20 | 3.00 |
| Gate and search | 19/20 | 2/20 | 16/20 | 80.42 |

With the gate alone, the hand brushed the ball in just one of 20 attempts. No attempt sustained contact long enough to qualify for the motion check. From six to ten seconds the median palm position along the search axis stayed within 2 mm of one point. A fingertip just outside the ball can keep reporting zero indefinitely.

{% assign search = page.figures[2] %}{% include paper-figure.html figure=search lang="en" %}

Adding the sweep brought the hand to confirmed touch on every attempt. The pass rate rose by 80 percentage points, with 16 pairs favoring search and none favoring waiting. The 95% Wilson interval for the search controller's pass rate was 58.4–91.9%. The hand missed one grasp, exceeded the penetration limit once and violated the motion rule twice. [Appendix G.3](https://arxiv.org/pdf/2612.38303v1#page=40)

Both controllers used the same tactile trigger. Moving the palm also changed which finger met the ball first. The thumb led in 16 baseline trials and in none with search. This isolates the benefit of adding search. The trigger’s own contribution remains unresolved. [§§6.2.3–6.2.4](https://arxiv.org/pdf/2612.38303v1#page=17)

In 18 search trials sustained force had begun by gate release. In all 20, the combined event came later. On replay the authors ended the window at the combined event, keeping **all commands fixed**. That later window can include a reaction to pressure already present. Motion flags rose from two to 20, including every original pass. The hand still found the ball in every recording. [§6.2.4](https://arxiv.org/pdf/2612.38303v1#page=18)

### What changes when touch disappears?

The suite also covers slip recovery, in-hand rotation, blind peg insertion, unscrewing, handover and cup stacking. Each hand has 50 scripted demonstrations per task, 700 in all. The scripts access simulator state and are excluded from rankings. On the O6 leaderboard, 11 entries each ran five hidden trials per task. **All 27 passes** came from cup stacking (4) and ball grasping (23). Only partial credit separated the entries on the other 275 attempts. The leaderboard weights tasks equally and lacks the initial states needed for pairing. [§3](https://arxiv.org/pdf/2612.38303v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.38303v1#page=10) · [Table 4](https://arxiv.org/pdf/2612.38303v1#page=12)

Locally, the authors reset object poses and properties for each pair. They keep the weights fixed and zero only the tactile input in one run. The evaluator retains the original readings and forces. Each run then evolves under its own actions. The Tactile Reliance Index subtracts the masked completion rate from the intact one. Its score variant averages paired point differences. [§§4.1–4.3, Eq. 2](https://arxiv.org/pdf/2612.38303v1#page=9)

**L20 box handover.** ACT failed all ten pairs, so the completion index was zero. With touch it reached the donor hold, at least 0.10 s of shared support and a stable receiver hold every time (P = 0.75). Masking left only the donor hold (P = 0.15). Intact touch led by 14.85 points on average, with a paired 95% bootstrap interval of 11.36–18.34. The first five pairs prompted the other five, making this an exploratory result for one checkpoint. [Table 5 and §6.1.2](https://arxiv.org/pdf/2612.38303v1#page=13)

**O6 heavy can.** A recurrent controller trained with proximal policy optimization (PPO) adjusts the average of 29 demonstrations every 35 ms. Initial grip cannot exceed twice the minimum holding force. After the load arrives the hand must increase grip by at least 30% within 1.5 s and limit slip to 20 mm. [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27) · [Appendix D.6](https://arxiv.org/pdf/2612.38303v1#page=31)

| Simulated S1, 20 states per controller | All stages | Excess initial grip when measurable | Passes | Mean score |
| --- | ---: | ---: | ---: | ---: |
| D · tactile PPO | 13 | 5/20 | 6 | 37.97 |
| C · D with touch masked | 15 | 20/20 | 0 | 7.71 |
| B · PPO trained without touch | 12 | 2/17 | 4 | 27.33 |

Masking raised the median grip ratio from 1.20 to 3.91 **before loading**. Across 21 controller comparisons, the Holm-adjusted p value was 0.0029 for the 30.26-point score gap and 0.50 for passes. In the nine pairs reaching every stage both ways, four passed with touch. Their masked counterparts also exceeded force and penetration limits. Initial grip alone cannot explain those losses. B's four passes show that learning an alternative strategy is possible. On rigid objects, joint tracking error can reveal resistance. The simulated soft ball supplies no such feedback through joint motion. [§6.1.3](https://arxiv.org/pdf/2612.38303v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.38303v1#page=15) · [§3.2](https://arxiv.org/pdf/2612.38303v1#page=6)

## Further Analysis

I would report the number of grasps reaching confirmed contact beside the number that violated the motion rule, so a hand that never finds the ball cannot look unusually careful.

**Limitation (authors).** On a physical ROKAE AR5-08 with an O6 hand, the mean peak single-finger sum was 3,773.4 counts across ten grasps versus 69.9 in 50 scripted simulations. Contact patterns may contribute to this 54-fold gap, so calibrating the trigger for hardware requires further measurements. [Fig. 12 and §6.3.2](https://arxiv.org/pdf/2612.38303v1#page=19)

**Proposed check.** Run the authors' suggested fixed-time closure on the same sweep and starting states, then compare contact timing and passes against the tactile gate to isolate the benefit of waiting for the signal. [§6.2.3](https://arxiv.org/pdf/2612.38303v1#page=17)

### Related Papers

- [How THING chooses the next contact to recover a hidden object's shape and pose](/paper/p/2612.09138/)
- [How TouchICL cancels pending commands after two consecutive tactile anomalies](/paper/p/2612.37035/)
- [How RoboTouch compares missing touch with saturated fingertip images during a bottle lift](/paper/p/2612.24575/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 캔을 처음부터 꽉 쥐어도 미끄러짐을 막을 수 있다. 캔을 목적지까지 옮겼다는 결과만 보면 하중 변화에 맞춰 힘을 조절했는지 알기 어렵다.
- **기여.** DexGauge는 다섯 손가락을 가진 LinkerHand L20과 O6로 일곱 가지 과제를 시뮬레이션하고, 동작 도중에 일어난 물리적 사건을 채점한다.
- **Novelty.** Policy로 보내는 촉각 입력을 가려도 채점기는 접촉력과 물체의 움직임, 변형을 그대로 기록한다. 동작이 끝난 뒤에도 규칙을 바꿔 같은 기록을 다시 판정할 수 있다.
- **검증.** O6로 캔을 드는 실험 20쌍에서 촉각을 끄자 모든 단계에 도달한 횟수는 13회에서 15회로 늘었다. 규칙까지 지켜 통과한 횟수는 6회에서 0회로 줄었다.
- **한계.** 처음부터 촉각 없이 학습한 제어기는 같은 20회 중 4회 통과했다. 학습한 policy가 센서 입력에 얼마나 의존하는지와 처음부터 그 입력 없이 학습할 수 있는지는 따로 봐야 한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 방법

### 손가락을 언제부터 움직여도 될까?

통 안에 말랑한 주황색 공이 하나 있다. 오른손으로 35초 안에 공을 찾아 통 가장자리보다 10 mm 이상 높이 들어 올리고, 쟁반으로 옮겨 놓아 공이 안정될 때까지 기다려야 한다. 공에 닿기 전까지는 손가락을 펴야 한다. 공의 위치를 외워 미리 손을 오므리는 전략을 걸러내기 위해서다. [S7 지시문](https://arxiv.org/pdf/2612.38303v1#page=41) · [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27)

공의 지름은 65 mm인데 시작 위치가 달라지는 범위는 15.4 × 22.8 mm에 불과하다. 정해진 경로로 한 번만 훑어도 이 영역의 상당 부분을 지난다. 저자들은 시야를 가리려고 통 입구에 유연한 솔 90개를 세 겹으로 달았다. 손목이 들어갈 때 벌어진 솔은 손목 주위에서 다시 닫힌다. 스크립트 시연 50개에서 공을 들기 전 오른쪽 손목 영상에 공이 차지한 면적은 평균 0.0032%였다. Policy가 다른 각도로 접근하면 시야도 달라질 수 있다. [§6.2.1](https://arxiv.org/pdf/2612.38303v1#page=15) · [Fig. 9](https://arxiv.org/pdf/2612.38303v1#page=16)

{% assign visibility = page.figures[1] %}{% include paper-figure.html figure=visibility lang="ko" %}

로봇은 7관절 팔 두 개를 쓴다. 머리와 양쪽 손목 카메라에서 RGB 영상을 30 Hz로, 관절 위치와 손끝 촉각을 100 Hz로 읽는다. 손끝의 촉각 셀인 taxel은 표면을 수직으로 누르는 힘만 감지하고 전단력은 읽지 않는다. O6를 달면 두 팔과 두 손을 합쳐 구동 관절이 26개, taxel이 400개다. L20은 각각 46개와 720개다. 두 모델은 가능한 동작과 관측값이 달라 policy를 따로 학습했다. [§3.2](https://arxiv.org/pdf/2612.38303v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.38303v1#page=7) · [§6.4](https://arxiv.org/pdf/2612.38303v1#page=20)

O6 로컬 실험에서는 시연을 모방해 관절 목표값을 여러 시점에 걸쳐 예측하는 ACT-Touch의 가중치를 고정했다. **Gate**는 팔을 자유롭게 두고 오른손 손가락의 목표값 6개만 고정한다. 35 ms 간격으로 연달아 읽은 오른손 촉각값이 두 번 모두 1 count 이상이면 gate를 풀어 손가락이 다시 policy의 명령을 따르게 한다. Inference 중에는 시뮬레이터가 멈춘다. 실행을 재개하면 손이 움직인 위치에 따라 다음 촉각값도 바뀐다. [§4.1](https://arxiv.org/pdf/2612.38303v1#page=7) · [§6.2.3](https://arxiv.org/pdf/2612.38303v1#page=16)

공에 닿기 직전에 팔이 멈추면 어떻게 할까? 탐색을 추가한 제어기는 90번째 step부터 30 step씩 묶어 오른팔 관절 7개의 각도를 살핀다. 구간 양 끝의 관절각 벡터 사이 거리가 0.035 rad 미만이고 각 시점의 벡터가 구간 평균에서 벗어난 최대 거리가 0.030 rad 미만이면 팔이 멈췄다고 본다. 그러면 35 step 동안 손바닥 위치를 맞춘 뒤 공의 좌표 없이 옆으로 초당 25 mm씩 훑는다. 이때 들어오는 촉각 신호로 gate가 풀릴 수 있다. [Table 8](https://arxiv.org/pdf/2612.38303v1#page=17) · [부록 D.4](https://arxiv.org/pdf/2612.38303v1#page=31)

### 손끝에 신호가 왔는데도 너무 일찍 움직였다고 판정한 이유

채점기는 물리 상태를 200 Hz로 저장한다. 공 표면을 수직으로 누르는 힘이 0.2 N을 넘고 촉각값이 1 count 이상인 상태가 **40 ms** 동안 이어져야 접촉을 인정한다. 5 ms 간격으로 아홉 번 연속 두 조건을 만족하면 그중 첫 시점을 접촉 시작으로 기록한다. 제어기가 읽은 두 시점에 신호가 있어도 그 사이에 힘이 계속 작용했는지는 알 수 없다. 거꾸로 여러 셀에 힘이 분산되면 이미 공을 누르고 있어도 개별 셀은 아직 반응하지 않을 수 있다. [§6.2.4](https://arxiv.org/pdf/2612.38303v1#page=18) · [부록 D.5](https://arxiv.org/pdf/2612.38303v1#page=31)

접촉을 확인한 뒤에야 O6 로컬 채점기는 직전 0.5초간의 명령을 검사한다. 힘만 40 ms 지속된 구간과 두 신호가 함께 40 ms 지속된 구간 중 더 이른 시작점에서 0.5초를 거슬러 올라간다. 손가락별로 이 구간의 첫 목표 각도에서 벗어난 최대 거리를 방향과 무관하게 구한다.

Seed 20304에서 gate가 풀린 시각은 8.610초다. 힘이 지속되기 시작한 시각은 9.800초, 힘과 촉각이 함께 지속되기 시작한 시각은 9.830초였다. 따라서 채점기는 9.300초부터 9.800초까지의 명령을 검사했다. 이 구간에서 손가락 목표 각도는 최대 0.1406 rad만큼 달라졌다. 허용치 0.06 rad의 두 배가 넘어 이 시도는 통과할 수 없다. 이 수치만으로 손가락을 미리 오므렸는지, 폈는지, 공을 스친 뒤 자세를 고쳤는지까지 구별할 수는 없다. [부록 D.5의 시점별 기록](https://arxiv.org/pdf/2612.38303v1#page=31) · [부록 G.3](https://arxiv.org/pdf/2612.38303v1#page=40)

### 실패한 시도에서 어떤 정보가 남을까?

DexGauge는 최종 통과 여부 **S**, 도달한 단계의 가중치를 합산한 진행도 **P**, 위반 내역을 따로 기록한다. S7에서는 손을 뻗으면 0.10, 접촉하면 0.15, 공을 쥐면 0.15가 쌓인다. 통 밖으로 들어 올리기, 운반, 놓기, 공이 안정되는 단계에 나머지 0.60을 배분한다. 들 때 공이 눌린 깊이는 0.4–12 mm, 잔류 변형은 3 mm 이하, 오른손의 힘은 25 N 이하여야 한다. [Fig. 5](https://arxiv.org/pdf/2612.38303v1#page=8) · [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27)

위반이 없으면 진행도에 30을 곱한 점수를 받는다. 과제를 통과하면 여기에 60점을 더하고, 공이 눌린 깊이와 접촉까지 걸린 시간, 힘을 기준으로 동작 품질에 최대 10점을 더 준다. 위반이 있으면 통과가 취소된다. 안전과 과제 규칙 중 한 범주를 위반하면 진행도 점수의 절반만, 둘 다 위반하면 4분의 1만 받는다. 전 단계를 마치고 한 범주의 규칙을 어겨도 15점을 받을 수 있다. 규칙을 지키며 손만 뻗고 멈췄다면 3점이다. [식 1](https://arxiv.org/pdf/2612.38303v1#page=8) · [§4.2](https://arxiv.org/pdf/2612.38303v1#page=9)

## 채점 결과가 보여주는 차이

### 기다리기만 했을 때 위반이 사라진 이유

개발 후 기준을 고정하고 새 초기 상태 20개에서 제어기별로 한 번씩 실행했다. O6 ACT-Touch 가중치와 로컬 규칙은 같다. 손가락 움직임 위반의 분모는 **검사 가능한 시도**의 수다. [Table 8](https://arxiv.org/pdf/2612.38303v1#page=17) · [부록 G.3](https://arxiv.org/pdf/2612.38303v1#page=39)

| 시뮬레이션 S7 제어기 | 전 단계 도달 | 손가락 움직임 위반 | 통과 | 평균 점수 |
| --- | ---: | ---: | ---: | ---: |
| ACT-Touch | 13/20 | 20/20 | 0/20 | 10.88 |
| Gate만 적용 | 0/20 | 검사 대상 없음 | 0/20 | 3.00 |
| Gate와 탐색 | 19/20 | 2/20 | 16/20 | 80.42 |

Gate만 적용한 20회 중 손이 공에 잠깐이라도 닿은 경우는 한 번뿐이었다. 손가락 움직임을 검사할 만큼 접촉이 지속된 시도는 한 번도 없었다. 6초부터 10초까지 탐색 방향으로 잰 손바닥 위치의 중앙값은 한 지점에서 2 mm 이내에 머물렀다. 손끝이 공 바로 앞에서 멈추면 아무리 기다려도 촉각값은 계속 0일 수 있다.

{% assign search = page.figures[2] %}{% include paper-figure.html figure=search lang="ko" %}

손을 옆으로 훑는 동작을 추가하자 20회 모두 접촉을 확인했다. 결과가 달라진 16쌍은 모두 탐색했을 때 성공했다. Success rate는 80%p 올랐고 탐색 조건 통과율의 95% Wilson 신뢰구간은 58.4–91.9%였다. 실패한 4회 중 파지 실패가 1회, 손가락이 공을 파고든 깊이의 한도 초과가 1회, 손가락 움직임 위반이 2회였다. [부록 G.3](https://arxiv.org/pdf/2612.38303v1#page=40)

두 제어기가 gate를 푸는 촉각 조건은 같았다. 다만 기본 ACT에서는 엄지가 공에 먼저 닿은 경우가 16회였고, 탐색을 더하자 한 번도 없었다. 여기서 확인한 것은 탐색을 더한 효과다. 촉각으로 gate를 푸는 방식의 기여도는 아직 알 수 없다. [§§6.2.3–6.2.4](https://arxiv.org/pdf/2612.38303v1#page=17)

탐색한 20회 중 18회는 gate가 풀릴 때 이미 지속적으로 힘이 가해지고 있었다. 반면 힘과 촉각이 함께 지속되기 시작한 시점은 20회 모두 gate가 풀린 뒤였다. 저자들은 **같은 명령 기록**에서 검사 구간의 끝을 두 신호가 함께 지속되기 시작한 시각으로 옮겨 다시 채점했다. 검사 구간이 늦춰지면 이미 가해진 압력에 반응한 동작까지 들어갈 수 있다. 손가락 움직임 위반은 2회에서 20회로 늘었고, 원래 통과했던 16회도 모두 위반으로 바뀌었다. 공을 찾았다는 판정은 20회 그대로였다. [§6.2.4](https://arxiv.org/pdf/2612.38303v1#page=18)

### 촉각이 사라지면 어느 단계부터 달라질까?

다른 여섯 과제는 캔 미끄러짐 막기, 손 안에서 블록 돌리기, 카메라를 끄고 핀 삽입하기, 뚜껑 풀기, 상자 건네기, 컵 포개기다. 손 모델마다 과제당 50개씩 총 700개의 시연이 있다. 시연을 생성한 스크립트는 시뮬레이터 내부 상태를 직접 읽을 수 있어 순위에서 제외했다. O6 순위표에 오른 제어기 11개는 과제당 비공개 조건 5개에서 평가받았다. **통과한 27회**는 컵 포개기 4회와 공 잡기 23회에 몰렸다. 나머지 다섯 과제 275회에서는 부분 점수로만 순위가 갈렸다. 순위표는 과제별 평균에 같은 가중치를 주며, 제출 결과끼리 짝지을 초기 상태 정보는 공개하지 않는다. [§3](https://arxiv.org/pdf/2612.38303v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.38303v1#page=10) · [Table 4](https://arxiv.org/pdf/2612.38303v1#page=12)

로컬 실험에서는 물체의 시작 자세와 물성을 동일하게 맞춰 두 번 실행한다. 가중치를 고정한 채 한쪽에서만 촉각 입력을 0으로 바꾸는 것이 **masking**이다. 채점기는 원래 센서값과 힘을 보존한다. 이후에는 각 실행에서 선택한 동작에 따라 다음 관측이 달라진다. Tactile Reliance Index는 촉각 유지 시 통과율에서 차단 시 통과율을 뺀 값이다. 점수 기준으로는 쌍별 점수 차를 평균한다. [§§4.1–4.3, 식 2](https://arxiv.org/pdf/2612.38303v1#page=9)

**L20으로 상자 건네기.** ACT는 10쌍에서 양쪽 모두 실패해 통과율 차이가 0이었다. 촉각을 유지하면 매번 건네는 손이 상자를 잡고, 양손이 0.10초 이상 함께 무게를 지탱한 뒤 받는 손이 안정적으로 쥐는 단계까지 갔다(P = 0.75). 촉각을 가리면 건네는 손이 쥐는 첫 단계에 머물렀다(P = 0.15). 촉각을 유지한 쪽의 점수가 평균 14.85점 높았고, 쌍별 차이에 대한 95% bootstrap 신뢰구간은 11.36–18.34점이었다. 처음 5쌍의 결과를 보고 5쌍을 더한 실험이므로 하나의 checkpoint에서 얻은 탐색적 결과로 봐야 한다. [Table 5와 §6.1.2](https://arxiv.org/pdf/2612.38303v1#page=13)

**O6로 무거운 캔 들기.** Proximal policy optimization(PPO)으로 학습한 순환 신경망이 시연 29개를 평균한 궤적을 35 ms마다 보정한다. 처음에 캔을 쥐는 힘은 캔을 지탱하는 데 필요한 최소 힘의 두 배 이하여야 한다. 추가 하중이 걸리면 1.5초 안에 쥐는 힘을 30% 이상 높이면서 캔이 미끄러지는 거리를 20 mm 이내로 제한해야 한다. [Table 11](https://arxiv.org/pdf/2612.38303v1#page=27) · [부록 D.6](https://arxiv.org/pdf/2612.38303v1#page=31)

| 시뮬레이션 S1, 제어기별 20회 | 전 단계 도달 | 초기 파지력 초과 / 측정 가능 횟수 | 통과 | 평균 점수 |
| --- | ---: | ---: | ---: | ---: |
| D · 촉각 PPO | 13 | 5/20 | 6 | 37.97 |
| C · D의 촉각 입력 차단 | 15 | 20/20 | 0 | 7.71 |
| B · 촉각 없이 학습한 PPO | 12 | 2/17 | 4 | 27.33 |

촉각을 가리면 **추가 하중이 걸리기 전부터** 최소 힘 대비 파지력 비율의 중앙값이 1.20에서 3.91로 뛰었다. 제어기 간 21개 비교를 Holm 방식으로 보정했을 때 30.26점의 점수 차이에 대한 p값은 0.0029였고, 통과 여부 차이에 대한 p값은 0.50이었다. 양쪽 모두 전 단계를 마친 9쌍 중 촉각을 유지한 쪽이 통과한 경우는 4쌍이다. 이 4쌍에서 촉각을 가린 쪽은 접촉력과 손이 물체에 파고든 깊이도 한도를 넘었다. 초기 파지력만으로 실패를 모두 설명하기 어렵다. B가 4회 통과했다는 사실은 다른 전략을 학습할 여지가 있음을 보여준다. 단단한 물체에 닿을 때는 관절 목표값과 실제 위치의 차이로 저항을 짐작할 수 있지만, 이 시뮬레이션에서는 말랑한 공이 변형돼도 반력이 관절 움직임에 반영되지 않는다. [§6.1.3](https://arxiv.org/pdf/2612.38303v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.38303v1#page=15) · [§3.2](https://arxiv.org/pdf/2612.38303v1#page=6)

## 추가 분석

필자는 공을 찾지 못한 손이 가장 조심스럽게 움직였다고 오해하지 않도록 손가락 움직임 위반 횟수 옆에 접촉을 확인한 횟수도 적겠다.

**한계(저자).** 공을 한 번 잡을 때 손가락별로 센서값을 더한 뒤 모든 손가락과 시점에서 가장 큰 값을 고르면, 실제 ROKAE AR5-08과 O6로 측정한 10회의 평균은 3,773.4 count, 시뮬레이션 시연 50회의 평균은 69.9 count였다. 54배 차이에는 접촉 양상의 영향도 섞일 수 있으므로 실물에 맞게 gate 기준을 보정하려면 추가 측정이 필요하다. [Fig. 12와 §6.3.2](https://arxiv.org/pdf/2612.38303v1#page=19)

**확인 제안.** 저자들이 제안한 대로 같은 초기 상태에서 같은 경로를 훑되 미리 정한 시각에 손을 오므리는 조건을 추가하고, 촉각에 맞춰 gate를 푸는 조건과 접촉 시점 및 통과 횟수를 비교하면 신호를 기다리는 효과를 구분할 수 있다. [§6.2.3](https://arxiv.org/pdf/2612.38303v1#page=17)

### 관련 논문

- [THING이 가려진 물체의 형태와 자세를 추정하려고 다음 접촉 지점을 고르는 방법](/paper/p/2612.09138/)
- [TouchICL이 촉각 이상을 두 번 연속 감지하면 남은 명령을 취소하는 조건](/paper/p/2612.37035/)
- [RoboTouch가 병을 들 때 촉각 입력의 누락과 손끝 영상의 포화를 비교한 실험](/paper/p/2612.24575/)
