---
layout: paper-brief
nav_exclude: true
section: paper
title: "Agentic Progress Estimation for Robotic Tasks"
description: "APE tracks objects, fingers and arm motion to detect failed robot actions. With one chance to intervene, simulated pick-and-place success rose from 17 to 29 of 70 trials."
paper_id: "arxiv:2612.13848"
permalink: /paper/p/2612.13848/
comment_id: paper-2612.13848
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors: ["Minha Lee", "Jonghoon Lee", "Byungwoo Jeon", "Seong Hyeon Park", "Jinwoo Shin"]
affiliations: ["KAIST", "Ajou University", "RLWRLD"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13848v1
aliases: ["APE", "Gripper-Centric Tracking", "Object-Centric Tracking", "Ego-Centric Verification", "Advantage-Weighted Regression", "RoboCasa365"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.13848v1
  - label: Project and videos
    url: https://mlnha.github.io/agentic-progress-estimation/
  - label: Figure license (CC BY 4.0)
    url: https://creativecommons.org/licenses/by/4.0/
summary: "A robot can reach the cabinet with an empty gripper. APE watches the object and the fingers as well as the arm, diagnoses the failed step, and raises pick-and-place success from 17 to 29 of 70 simulated episodes with one opportunity to intervene."
summary_ko: "그리퍼가 수납장까지 갔어도 물체는 조리대에 남아 있을 수 있다. APE는 팔의 움직임과 물체 상태, 손가락 사이의 영상을 함께 읽어 실패한 단계를 짚는다. 시뮬레이션에서 한 번 개입할 수 있게 하자 집어 옮기기 성공이 70회 중 17회에서 29회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.failure-detection, topic.robot-manipulation, topic.robot-learning, contribution.method]
featured_tags: [topic.failure-detection, agent.failure-recovery, role.state-estimator, bench.robocasa365, learning.offline-rl]
conditions:
  - label: "APE progress and diagnosis from two fixed cameras and a wrist camera on GR00T N1.5 rollouts"
    source: "§§3.1–3.3, 4.1, Table 1 and Appendix A, Fig. 5"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, role.state-estimator, role.verifier, taskgen.state-estimation, agent.subgoal-planning, agent.self-verification, agent.replanning, trainstage.training-free, evalenv.simulation, bench.robocasa365, modelname.gr00t-n1-5, cameraview.multi-view, modality.language, object.occlusion, task.pick-and-place, protocol.offline-evaluation, protocol.automated-scoring, collectionmethod.policy-rollouts]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
  - label: "Direct VLM judge and trained verifiers on the same GR00T N1.5 failure events"
    source: "§4.1, Table 1 and Appendix C.1"
    tags: [methodrole.baseline, bench.robocasa365, evalenv.simulation, role.verifier, modelname.gr00t-n1-5, probe.matched-baseline, protocol.offline-evaluation]
  - label: "Frozen GR00T N1.5 with APE and a predefined recovery library at the first alarm"
    source: "§§3.4 and 4.1, Table 2 and Appendix C.2, Table 11"
    tags: [methodrole.proposed-method, modelname.gr00t-n1-5, role.planner, agent.skill-library, agent.failure-recovery, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robocasa365, task.pick-and-place, task.regrasping, object.articulated-object, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, ablation.frozen-policy, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Frozen GR00T N1.5 alone or with ACRO, VLA-Corrector, CycleVLA or HarnessPAI"
    source: "§4.1, Table 2 and Appendix C.2, Tables 14–15"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, evalenv.simulation, bench.robocasa365, ablation.frozen-policy, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "π0.5 rollouts with the same APE monitor and recovery procedure"
    source: "Appendices B and C.2, Tables 9, 12 and 13"
    tags: [methodrole.proposed-method, modelname.pi0-5, role.state-estimator, agent.failure-recovery, evalenv.simulation, bench.robocasa365, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboCasa365 progress and failure-evidence ablations"
    source: "§4.3, Tables 4–6 and Appendix B, Table 7"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, role.state-estimator, role.verifier, probe.controlled-ablation, protocol.offline-evaluation, evalcoverage.multi-task-evaluation]
  - label: "APE-weighted GR00T N1.5 fine-tuning on 108 simulated rollouts and evaluation on 200 scenes"
    base_model: modelname.gr00t-n1-5
    source: "§4.2, Table 3 and Appendix D, Eqs. 5–7"
    tags: [methodrole.proposed-method, lineage.foundation-vla, learning.offline-rl, learning.imitation-learning, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, role.reward-model, collectionmethod.policy-rollouts, evalenv.simulation, bench.robocasa365, task.pick-and-place, ablation.data-matched, metric.success-rate]
  - label: "GR00T N1.5 base, uniform BC and Robometer-4B weights on the simulated pick-and-place task"
    source: "§4.2, Table 3"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, evalenv.simulation, bench.robocasa365, task.pick-and-place, learning.behavior-cloning, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Progress-weighted GR00T N1.5 on a real Panda placing a doll or box in a basket"
    base_model: modelname.gr00t-n1-5
    source: "§4.2, Table 3, Appendix D and Fig. 7"
    tags: [methodrole.proposed-method, lineage.foundation-vla, learning.offline-rl, learning.imitation-learning, mechanism.flow-matching, trainstage.fine-tuning, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, task.pick-and-place, modality.proprioception, cameraview.multi-view, collectionmethod.teleoperation, collectionmethod.policy-rollouts, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "GR00T N1.5 base, uniform BC and Robometer-4B weights on the real Panda"
    source: "§4.2, Table 3 and Appendix D"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, learning.behavior-cloning, evalenv.real-robot, armmodel.franka-panda, eefmodel.robotiq-2f-85, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.13848/images/ape-progress-fusion.webp
    alt:
      en: "Four rows show a 70% gripper estimate, an object-state interval of 46–69%, wrist confirmation of holding, and the resulting 69%."
      ko: "그리퍼 추정치 70%, 물체 상태 구간 46–69%, 손목 영상의 holding 확인, 최종 69%로 이어지는 네 단계."
    caption:
      en: "Follow the blue line down. The gripper supplies a number, the object supplies its allowable range, and a recent wrist observation keeps that range in force. The filled dot in the last row is the estimate sent downstream."
      ko: "파란 선을 아래로 따라가면 그리퍼가 수치를, 물체 상태가 허용 구간을 제공한다. 손목 영상에서 물체가 잡혀 있으므로 구간을 유지하고, 맨 아래 채워진 점을 최종 progress로 보낸다."
    locator: "Lee et al., Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.13848v1#S3.F2
  - image: /paper/p/2612.13848/images/ape-blender-jug.webp
    alt:
      en: "Four stages in the blender-jug rollout, ending with the jug on the counter and fused progress returning to zero at 13 seconds."
      ko: "블렌더 용기 rollout의 네 시점. 용기가 조리대에 남고 13초에 fused progress가 0으로 돌아간다."
    caption:
      en: "In the cropped upper panel, compare the dashed gripper-only curve to the solid fused curve when the jug reappears. The vertical line marks the labeled failure and the last dot marks the alarm. Time spacing is uneven."
      ko: "원 그림의 위쪽 패널이다. 용기가 다시 보일 때 그리퍼만 본 파선과 통합 결과인 실선이 갈라진다. 세로선은 실패 정답 시점, 마지막 점은 경보 시점이며 시간축의 간격은 균일하지 않다."
    locator: "Lee et al., Fig. 5(a) · PDF p. 13"
    source: https://arxiv.org/html/2612.13848v1#S1.F5
  - image: /paper/p/2612.13848/images/ape-bottled-water.webp
    alt:
      en: "The object tracker places a water bottle near the goal while the wrist reports an empty gripper. The fused curve stays below the proposed lower bound."
      ko: "물체 tracker가 물병이 목표 근처에 있다고 판정하지만 손목 영상에는 빈 그리퍼가 보인다. 통합 곡선은 잘못 제시된 하한 아래에 머문다."
    caption:
      en: "In the cropped lower panel, the dotted curve accepts the object tracker's false NEAR state. The wrist checks marked × let the solid curve follow the approaching gripper. The time axis is nonuniform."
      ko: "원 그림의 아래쪽 패널이다. 점선은 물체 tracker의 잘못된 NEAR 판정을 그대로 받은 경우다. ×로 표시한 손목 확인을 반영한 실선은 그리퍼가 물병에 접근하는 정도를 따라간다. 시간축의 간격은 균일하지 않다."
    locator: "Lee et al., Fig. 5(b) · PDF p. 13"
    source: https://arxiv.org/html/2612.13848v1#S1.F5
  - image: /paper/p/2612.13848/images/ape-franka-views.webp
    alt:
      en: "Left, right and wrist camera images of the Panda work surface show a doll in the first row and a small box in the second."
      ko: "Panda 작업대의 왼쪽·오른쪽 고정 카메라와 손목 카메라 영상. 윗줄은 인형, 아랫줄은 작은 상자다."
    caption:
      en: "Each row shows one object from all three ZED cameras. These images come from the physical pick-and-place experiment used to evaluate the policy after progress-weighted training."
      ko: "물체 하나를 ZED 카메라 세 대로 본 모습이 한 줄이다. 이 실물 pick-and-place에서는 progress를 가중치로 학습한 policy의 성공률을 측정했다."
    locator: "Lee et al., Fig. 7 · PDF p. 18"
    source: https://arxiv.org/html/2612.13848v1#S4.F7
---

## At a Glance

- **Problem.** After an empty grasp, an arm can still trace a plausible path to the cabinet. A scene-level progress score can keep rising while the object sits on the counter.
- **Contribution.** Agentic Progress Estimation (APE) tracks progress for each subtask and reports when a failure occurred, which kind it was, and which operation should resume.
- **Novelty.** A gripper tracker suggests a continuous percentage. An object tracker bounds it with visible milestones. A wrist-camera check can relax a bound when the fingers never engaged the target.
- **Evidence.** On 70 simulated cabinet pick-and-place rollouts, frozen GR00T N1.5 succeeded in 24.3% alone and 41.4% with one APE-triggered intervention. Training a policy with APE's scores was a separate experiment.
- **Limitation.** A recovery library determines what the robot can do after the alarm. The physical Panda trials evaluated the trained policy on two objects, leaving the hardware performance of the one-alarm recovery system open.

{% assign fusion = page.figures[0] %}{% include paper-figure.html figure=fusion lang="en" %}

## Mechanism

### What would prove that the jug moved?

The instruction in one RoboCasa365 kitchen asks the robot to put a blender jug from the counter into a cabinet. A wrist moving upward is evidence that the arm has lifted. The jug leaving its original spot is evidence that something happened to the jug. Seeing it rest inside the cabinet is evidence that the task is complete. Before the robot moves, APE gives the instruction and the first camera observation to a vision-language model (VLM). In this example it identifies one subtask, names the target, and specifies four observable states in order. It also chooses the fixed views from which to follow the gripper and the object. A composite task gets a separate set of milestones and a contact threshold for each subtask. [§§3.1–3.2][tracking] · [Appendix A and Fig. 5][case]

During execution, Gripper-Centric Tracking (GCT) sees the initial, previous and current images from its chosen fixed camera, the current wrist image and its previous estimate. It names the active subtask and gives its progress on a 0–100 scale. Object-Centric Tracking (OCT) instead compares each object's current view with its starting view. It tests the goal first, then successively earlier milestones until one fits. For the jug, it can distinguish being carried, reaching the opening, and resting inside the cabinet. Comparing with the start lets OCT recognize a jug that has fallen back onto the counter. If an apparent intermediate state looks like a drop, OCT can check it and revert to the starting state. [§3.2][tracking] · [Object-state prompts][oct]

The two fixed cameras and the wrist camera supply video at 20 frames per second in simulation. All three agents use the same off-the-shelf GPT-6.1 Sol. GCT runs every ten frames. OCT normally runs every eight frames for one subtask and every sixteen for composite tasks, with less frequent checks while a target there remains at its start. Finger closure, a possible grasp or loss of progress, or a change in the object milestone can trigger comparison of two wrist views. APE follows up on the first wrist query and stops polling after two successive checks without confirmed engagement. The monitor gets the instruction and video. It reads the horizontal gap between the fingertips in the wrist image itself. Five consecutive frames below twenty pixels indicate an empty closure in this setup. [§4 and Appendix A][schedule] · [Appendix C.1][labels]

### When the camera sees the jug again

At 8.0 seconds the jug is still on the counter and the fused estimate is 25%. From 8.4 seconds the approaching arm hides the jug. GCT follows the moving gripper to 55% at 11.5 seconds, and APE temporarily follows it. At 12.0 seconds the jug reappears at its original spot, so the object tracker caps the gripper's 60% estimate at 46%. The simulator records the fingers closing on air at 12.4 seconds. At 13.0 seconds APE sees an empty gripper in the wrist view, flags a grasp failure and resets this subtask to zero while GCT alone still gives 65%. The elapsed 0.6 seconds is the delay in this recorded example. [Appendix A and Fig. 5(a)][case]

{% assign jug = page.figures[1] %}{% include paper-figure.html figure=jug lang="en" %}

The water-bottle rollout in the lower panel tests the converse error. Starting at 0.8 seconds, OCT puts the bottle near the cabinet while it is still on the counter. Accepting that milestone would immediately make progress at least 69%. The changing object state prompts a wrist check, which finds no bottle in the gripper. APE relaxes the lower bound to zero. The fused estimate can now follow the approach at 10% at 1.0 seconds, 30% at 2.0 seconds and 40% at 3.0 seconds, when the gripper reaches the bottle. A fixed rule that always trusted the object view would fail on this sequence. [Appendix A and Fig. 5(b)][case]

{% assign bottle = page.figures[2] %}{% include paper-figure.html figure=bottle lang="en" %}

For a normal grasp, Fig. 2 traces the arithmetic. GCT proposes 70%, OCT puts the object in the 46–69% interval, and a wrist observation within the last 30 decision steps confirms holding. Clipping the proposal gives 69%. Without recent confirmation of engagement, a target still at the start limits the upper bound to its expected contact threshold. A target reported to have moved can instead lose its lower bound, as the bottle did. APE accepts forward object-state changes immediately. Regressions used to set the interval require four consecutive OCT estimates. Completion has its own test. Two of the last three raw OCT estimates must report the goal, and the test runs again at the next decision. A completed subtask can therefore reopen. Unfinished active progress is capped at 90%, completed subtasks receive 100%, and other unfinished subtasks receive their supported lower bounds. The mean of the subtask percentages gives overall progress. [§3.3, Eqs. 2–3][fusion]

A sharp fall of at least 25 GCT points from the current grasp attempt's peak, or seeing an object back at its start after a lift, can also raise an alarm. **When** records its timing. **Why** uses the history of engagement to distinguish a failed grasp from a drop after holding. **Where** names an operation such as regrasping or re-approaching the object. In the jug example the history calls for regrasping. Fig. 5(a) ends at the alarm. In the online experiment a predefined recovery skill then takes the failed subtask and object name, segments the target with SAM3, and estimates its position and size from depth. It can re-localize an empty grasp from above, try the rim of a wide object, place it and verify placement. If it cannot localize the target or find a feasible grasp, it returns control. The skill has a step budget and the frozen policy resumes from the current pose with the original instruction. [§3.4 and Fig. 4][applications] · [Appendix C.2 and Table 11][skills]

## Evidence

### Which alarm counts, and what happens after it?

The authors replayed GR00T N1.5 trajectories in RoboCasa365. PickPlaceCounterToCabinet (PnP) requires transferring one object. ArrangeTea (AT) requires putting a kettle and then a mug on a tray and closing the cabinet doors. For detection, each simulator-labeled failure matches the earliest unused alarm within ten frames before to sixty frames after its onset. A failed retry counts as another event. With 153 labeled failures in 70 PnP rollouts, the denominator for recall is 153 and the denominator for precision is every alarm raised by that method. The same timing match is required for Why and Where, each with an additional label to get right. The simulator can label an empty grasp as requiring a fresh approach if the object has moved more than half a gripper width horizontally. Type alone therefore cannot guarantee the correct restart. [§4.1 and Table 1][detection] · [Appendix C.1][labels] · [RoboCasa task definitions][tasks]

| RoboCasa365 detection, F1 × 100 | When | Why | Where |
| --- | ---: | ---: | ---: |
| PnP · direct LLM-as-judge, same VLM | 48.1 | 42.6 | 40.7 |
| PnP · trained VLA-Corrector | 77.4 | 30.2 | 29.6 |
| PnP · APE | **82.6** | **71.1** | **67.1** |
| AT · trained VLA-Corrector | 23.2 | 18.9 | 18.9 |
| AT · APE | **37.5** | **31.3** | **31.3** |

The strongest PnP baseline depends on the question. VLA-Corrector comes within 5.2 F1 points of APE on timing. For diagnosis, the direct judge is stronger than VLA-Corrector, and APE gains 28.5 points over the judge on Why and 26.4 on Where. The input ablations help explain the split. Removing visual finger gap takes When from 82.6 to 47.3. Removing OCT leaves When at 82.0 but takes Why from 71.1 to 60.7. In a separate progress metric, combining GCT and OCT lowers the mean absolute error across PnP, WashLettuce and WashFruit from 15.1 for GCT alone to 11.0, and adding wrist verification lowers it to 9.7. The reference progress is computed from simulator events and distances, so a dropped object can lose credit. [Table 5, progress fusion][ablations] · [Table 6, failure evidence][failure-inputs] · [Appendix B][gt]

For recovery, each system could intervene once at its own first alarm. It replayed the exact trajectory prefix and reused the original policy noise after intervention. On 70 PnP episodes, GR00T N1.5 alone completed 17 (24.3%), CycleVLA completed 21 (30.0%), and APE with its recovery library completed 29 (41.4%). On 20 AT rollouts with two seeds each, the corresponding base, strongest baseline VLA-Corrector and APE results were 0/40, 3/40 and 6/40. These counts follow from the reported rates and trial counts. The PnP gain of 17.1 percentage points measures the whole intervention, including the actions the recovery code took. [§4.1 and Table 2][recovery]

With the recovery code held fixed, switching the detector took ACRO from 28.6% to 30.0% and VLA-Corrector from 28.6% to 35.7% on the same 70 episodes. ACRO uses When and Where, while VLA-Corrector uses When and Why. HexaShell uses timing alone and reaches 40.0% with APE. Its comparison starts at 24.3% for the unaided policy because HexaShell provides no detector of its own. Even an oracle triggering the first true failure gives different outcomes across skills, including 34.3% with ACRO and 51.4% with HexaShell. The same alert can have different value depending on what the receiving procedure can execute. [Table 14, oracle alarms][oracle] · [Table 15, fixed recovery][plugin]

### Using recorded progress to change the policy

In advantage-weighted regression (AWR), the policy learns to imitate useful actions from its own rollouts. The authors use a bounded reward-aligned behavior cloning weight for each action chunk. For a chunk of sixteen control steps, APE subtracts progress at the start from progress at the end, clipping the end index to the final episode step, and divides by 100. A gain above one percentage point receives weight one, a negative gain receives zero, and a gain from zero through one point gets an intermediate weight. For normalized gain A, this weight is (A − μ + 2σ)/(4σ) clipped to [0, 1], with μ and σ computed across training chunks for the task and estimator. The batch loss is the sum of the weighted flow-matching losses divided by the sum of the weights. This can preserve a productive segment in a rollout that ultimately fails. The alternatives are ordinary behavior cloning (BC), which weights every chunk equally, and the same weighting rule with progress estimated by Robometer-4B. [§4.2 and Table 3][awr] · [Appendix D, Eqs. 5–7][weights]

| Policy success (%) | Base | Uniform BC | Robometer-4B weights | APE weights |
| --- | ---: | ---: | ---: | ---: |
| Simulated PnP · 200 scenes per policy | 50.5 | 59.5 | 63.5 | **69.0** |
| Real Panda · doll, 30 trials per policy | 13.3 | 13.3 | 10.0 | **30.0** |
| Real Panda · box, 30 trials per policy | 36.7 | 40.0 | 36.7 | **50.0** |
| Real Panda · both objects, 60 trials per policy | 25.0 | 26.7 | 23.3 | **40.0** |

In simulation the three fine-tuning variants shared the starting checkpoint, 108 rollouts, 20,000 training steps and 200 evaluation scenes. Changing the source of the weights from Robometer to APE raised success by 5.5 percentage points, while the gain over the starting policy was 18.5 points. On chunks with positive progress according to the simulator, mean weight was 0.75 for APE and 0.56 for Robometer. This comparison checks directly which actions the training signal retains. The 200-scene base rate of 50.5% belongs to this training experiment, distinct from the 24.3% base rate in the 70-episode intervention test. [§4.2 and Table 3][awr] · [Appendix D][weights]

The physical robot was a seven-joint Franka Emika Panda with a Robotiq 2F-85 gripper. Two fixed ZED cameras and a wrist ZED supplied images. The policy also received joint and gripper positions. After 8,000 steps on 60 teleoperated demonstrations, the base policy collected 30 rollouts per object. APE or Robometer scored these recordings every half second. Each variant then trained for a further 8,000 steps from the same checkpoint. Evaluation asked the robot to put a doll or black box into a white basket at ten fixed placements per object, with three trials at each. The average change from 25.0% to 40.0% corresponds to 15 to 24 successes out of 60, a 15-point increase or 60% relative improvement. Those nine additional successes came from evaluating a newly trained policy. [Appendix D and Fig. 7][hardware] · [Authors' real-world demonstration][real-video]

{% assign robot = page.figures[3] %}{% include paper-figure.html figure=robot lang="en" %}

## Further Analysis

APE assigns different questions to motion, object state and visible engagement. When those observations disagree, their history can indicate where a robot should restart and how much weight the recorded action should receive during training. [§§3.3–3.4][fusion]

**Limitation (my reading).** The aperture rule is expressed in pixels, and the physical benchmark measures offline policy improvement on one gripper. [Appendix C.1][labels] · [Table 3][awr]

**Proposed check.** Hold the recovery code and trial placements fixed on the physical robot, then measure alarm delay, false alarms and final success for the direct judge and APE.

### Related Papers

- [How TRACE reads action attention to detect robot failure](/paper/p/2612.06941/)
- [How VSAS finds stalls in visual features and attention](/paper/p/2612.16143/)
- [What Glancer counts as a missed failure or a false alarm](/paper/p/2612.24607/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 빈손으로 파지한 뒤에도 팔은 수납장까지 그럴듯한 경로를 따라갈 수 있다. 장면 전체만 보고 진척도를 추정하면 물체가 조리대에 남아 있는 동안에도 점수가 오른다.
- **기여.** Agentic Progress Estimation(APE)은 subtask마다 진척도를 추적하고, 실패한 시점(When), 유형(Why), 다시 시작할 동작(Where)을 함께 추정한다.
- **Novelty.** 그리퍼의 움직임에서 연속적인 진척도를 얻고, 눈에 보이는 물체 상태로 허용 범위를 정한다. 손목 영상에서 파지 근거를 찾을 수 없으면 그 범위를 다시 조정한다.
- **검증.** 수납장으로 물체를 옮기는 시뮬레이션 70회에서 동결된 GR00T N1.5의 성공률은 단독 24.3%, APE가 한 번 개입한 경우 41.4%였다. 진척도로 policy를 다시 학습한 실험은 별도로 진행했다.
- **한계.** 경보 뒤에 수행할 동작의 범위는 recovery library가 정한다. 실물 Panda 평가는 두 물체를 대상으로 다시 학습한 policy를 시험했다. 같은 장비에서 한 번의 경보와 복구로 얻는 성과는 열린 질문이다.

{% assign fusion = page.figures[0] %}{% include paper-figure.html figure=fusion lang="ko" %}

## 작동 원리

### 블렌더 용기가 옮겨졌다는 근거는 무엇일까?

RoboCasa365 주방의 한 과제는 조리대 위 블렌더 용기를 수납장 안에 넣는 것이다. 손목이 위로 움직인 영상은 팔이 올라갔음을 보여 준다. 용기가 원래 자리에서 벗어난 영상은 물체에도 변화가 생겼다는 근거다. 수납장 안에 용기가 놓여 있어야 과제가 끝났다고 판단할 수 있다. APE는 시작 전에 언어 지시와 첫 장면을 vision-language model(VLM)에 준다. 이 예에서는 하나의 subtask와 목표 물체를 식별하고, 원래 위치에 있는지, 자리를 떠났는지, 수납장 입구에 도달했는지, 안에 놓였는지 순서대로 기준을 정한다. 그리퍼와 물체를 각각 관찰하기 좋은 고정 카메라도 고른다. 여러 subtask가 있는 과제라면 각 단계마다 물체 상태와 접촉이 예상되는 진척도 기준을 따로 만든다. [§§3.1–3.2][tracking] · [부록 A와 Fig. 5][case]

실행 중 Gripper-Centric Tracking(GCT)은 선택한 고정 카메라의 최초·직전·현재 영상과 현재 손목 영상, 자신의 직전 추정치를 받는다. 그리퍼가 어느 subtask를 수행 중인지와 그 안에서 어디까지 왔는지를 0–100으로 답한다. Object-Centric Tracking(OCT)은 물체별로 시작 영상과 현재 영상을 비교한다. 목표에 해당하는 질문부터 거꾸로 검사해 처음 성립하는 상태를 고른다. 용기를 들고 가는 중인지, 입구에 왔는지, 안쪽에 놓였는지가 다른 상태다. 시작 장면과 비교하기 때문에 물체가 들어 올려졌다가 원래 조리대로 떨어진 경우도 다시 판단할 수 있다. 이동 중처럼 보이는 물체에서 낙하의 징후를 발견하면 추가로 확인해 시작 상태로 되돌린다. [§3.2][tracking] · [OCT 프롬프트][oct]

시뮬레이션에서는 외부 고정 카메라 두 대와 손목 카메라 한 대가 초당 20프레임을 제공한다. 세 agent는 같은 GPT-6.1 Sol을 사용한다. GCT는 10프레임마다 실행한다. OCT는 단일 subtask에서 8프레임, 복합 과제에서 보통 16프레임 간격으로 물으며, 복합 과제의 목표 물체가 제자리에 있는 동안에는 호출 빈도를 더 낮춘다. 손가락이 닫히거나 GCT가 파지 예상 지점을 지나거나 떨어질 때, 또는 OCT에서 물체 상태가 바뀔 때 손목 영상 두 장으로 실제 파지 여부를 확인할 수 있다. 첫 호출 뒤에는 다시 확인하고, 연속 두 번 파지 근거가 없으면 반복 조회를 멈춘다. 이 감시기에 들어가는 것은 언어 지시와 영상이다. 손가락 간격 역시 손목 영상에서 양쪽 손가락 끝 안쪽 모서리 사이의 픽셀 수로 구한다. 이 설정에서는 간격이 20픽셀 미만으로 5프레임 연속 유지되면 빈 파지로 표시한다. [§4와 부록 A][schedule] · [부록 C.1][labels]

### 가려진 용기가 다시 보인 순간

8.0초에 용기는 조리대 위에 있고, 그리퍼가 접근하면서 통합 진척도는 25%에 도달한다. 8.4초부터는 팔이 용기를 가려 OCT가 물체 상태를 읽을 수 없다. 이때는 움직이는 그리퍼를 따라 GCT와 APE가 모두 11.5초에 55%까지 올라간다. 12.0초에 용기가 원래 자리에 다시 보이자 OCT가 그리퍼의 60% 추정치를 46%로 제한한다. 시뮬레이터 기록에서 손가락이 빈 채로 닫힌 시점은 12.4초다. 13.0초에도 GCT는 65%를 제시하지만 APE는 손목 영상에 보이는 빈 그리퍼를 근거로 파지 실패 경보를 내고 이 subtask의 진척도를 0으로 되돌린다. 0.6초는 이 rollout에서 실패가 발생한 뒤 경보까지 걸린 시간이다. [부록 A와 Fig. 5(a)][case]

{% assign jug = page.figures[1] %}{% include paper-figure.html figure=jug lang="ko" %}

같은 그림의 물병 rollout에서는 반대 방향의 오류가 생긴다. 0.8초부터 OCT가 아직 조리대에 있는 물병을 수납장 입구 근처인 NEAR로 잘못 읽었다. 이 상태의 하한을 받아들이면 물병과 그리퍼가 닿기도 전에 진척도가 적어도 69%가 된다. 물체 상태가 바뀌자 손목 agent가 영상을 확인했고 그리퍼에 물병이 없다고 답했다. APE는 하한을 0으로 풀어 준다. 그 결과 1.0초 10%, 2.0초 30%, 그리퍼가 물병에 도달한 3.0초 40%로 실제 접근 정도를 따라갈 수 있다. 블렌더 예에서 과대평가한 것은 그리퍼였고 물병 예에서는 물체 tracker였다. 어느 한 카메라의 판단을 항상 우선하는 설계로는 두 경우를 함께 처리하기 어렵다. [부록 A와 Fig. 5(b)][case]

{% assign bottle = page.figures[2] %}{% include paper-figure.html figure=bottle lang="ko" %}

세 관측이 일치하는 예는 Fig. 2에 있다. GCT는 70%를 제시하고 OCT가 확인한 물체 상태의 범위는 46–69%다. 최근 30 decision step 안에 손목 영상에서 파지를 확인했으므로 범위를 유지하고 GCT 값을 그 안으로 잘라 최종 69%를 얻는다. 최근 파지 근거가 없고 물체가 출발점에 있으면 상한을 접촉이 예상되는 진척도까지 낮춘다. 이미 이동했다고 보고된 물체라면 물병 예처럼 하한을 풀어 준다. 물체가 앞으로 나아간 상태는 바로 받아들이지만, 구간 자체를 이전 상태로 되돌리려면 OCT에서 같은 후퇴를 네 번 연속 확인해야 한다. 완료 여부는 별도로 검사한다. 최근 세 번의 가공 전 OCT 추정 중 두 번이 목표 상태여야 하며, 다음 시점에 다시 검사하므로 끝난 단계도 재개될 수 있다. 진행 중인 subtask의 상한은 90%, 완료는 100%다. 아직 끝나지 않은 다른 단계는 근거가 확보된 하한을 부여하고 전체 평균을 task progress로 삼는다. [§3.3, 식 2–3][fusion]

현재 파지 시도에서 GCT가 최고치보다 25포인트 이상 떨어지거나, 들었던 물체가 원위치로 돌아간 것이 OCT에 보일 때도 실패를 알릴 수 있다. **When**은 경보 시점이다. **Why**는 이전에 물체를 잡은 적이 있는지 확인해 빈 파지와 잡은 뒤의 낙하를 구분한다. **Where**는 물체로 다시 접근하거나 파지를 다시 시도하는 등 재개할 동작이다. 블렌더 용기처럼 처음부터 잡힌 적이 없으면 이 규칙은 재파지를 선택한다. Fig. 5(a)는 경보 시점에서 끝난다. 온라인 실험에서는 미리 작성한 recovery skill이 실패한 subtask와 물체명을 받아 SAM3로 물체 영역을 찾고 depth로 위치와 크기를 추정한다. 빈 파지 뒤에는 손목 카메라로 위에서 다시 찾을 수 있고, 입구가 넓은 물체는 가장자리 파지를 시도할 수 있다. 놓은 뒤에는 목표 영역에 들어갔는지도 확인한다. 물체를 찾지 못했거나 가능한 파지가 없으면 제어권을 반환한다. 복구에는 별도의 step budget이 있고, 끝나면 동결된 policy가 현재 자세에서 원래 지시를 이어서 수행한다. [§3.4와 Fig. 4][applications] · [부록 C.2와 Table 11][skills]

## 검증 결과

### 경보를 맞혔다는 것과 과제를 복구했다는 것

저자들은 RoboCasa365에서 GR00T N1.5의 rollout을 평가했다. PickPlaceCounterToCabinet(PnP)은 물체 하나를 조리대에서 수납장으로 옮긴다. ArrangeTea(AT)는 주전자를 트레이에 올리고 수납장에서 머그를 꺼내 같은 트레이에 놓은 뒤 문을 닫는 복합 과제다. 탐지 평가에서는 시뮬레이터가 기록한 실패마다 발생 10프레임 전부터 60프레임 후까지의 미사용 경보 중 가장 이른 것을 연결한다. 재시도한 파지가 또 실패하면 새 사건으로 센다. PnP 70개 rollout에는 실패 사건 153개가 있었다. recall의 분모는 이 153개이고 precision의 분모는 각 방법이 낸 모든 경보다. Why와 Where에는 시점이 맞으면서 해당 label까지 맞은 경보만 정답으로 들어간다. 빈 파지 동안 물체가 수평으로 그리퍼 폭의 절반보다 많이 밀려났다면 시뮬레이터는 다시 접근해야 한다고 표시할 수 있다. 그래서 실패 유형을 맞히고도 재개 동작을 틀릴 수 있다. [§4.1과 Table 1][detection] · [부록 C.1][labels] · [RoboCasa 공식 과제 정의][tasks]

| RoboCasa365 탐지 F1 × 100 | When | Why | Where |
| --- | ---: | ---: | ---: |
| PnP · 같은 VLM에 직접 묻는 LLM-as-judge | 48.1 | 42.6 | 40.7 |
| PnP · 학습된 VLA-Corrector | 77.4 | 30.2 | 29.6 |
| PnP · APE | **82.6** | **71.1** | **67.1** |
| AT · 학습된 VLA-Corrector | 23.2 | 18.9 | 18.9 |
| AT · APE | **37.5** | **31.3** | **31.3** |

PnP에서 어느 baseline이 가장 강한지는 질문에 따라 달라진다. 시점에 강한 VLA-Corrector와 APE의 차이는 F1 5.2점이다. 진단에서는 같은 VLM에 직접 묻는 방법이 VLA-Corrector보다 높고, APE는 이 기준선보다 Why에서 28.5점, Where에서 26.4점 높다. 영상에서 읽은 손가락 간격을 빼면 When이 82.6에서 47.3으로 떨어진다. OCT를 빼면 When은 82.0으로 비슷하지만 Why가 71.1에서 60.7로 내려간다. 진척도 추정 자체도 별도로 평가했다. PnP, WashLettuce, WashFruit 세 과제 평균에서 GCT 단독의 mean absolute error는 15.1이었다. OCT로 범위를 정하자 11.0, 손목 확인을 추가하자 9.7이 됐다. 정답 진척도는 시뮬레이터에서 확인한 사건과 거리로 계산하므로, 물체를 떨어뜨린 시점에 앞서 얻은 점수를 잃을 수 있다. [Table 5, 진척도 통합][ablations] · [Table 6, 실패 판단 근거][failure-inputs] · [부록 B][gt]

복구 평가에서는 각 방법이 자신이 낸 첫 경보에서 단 한 번 개입했다. 개입 시점까지의 궤적을 그대로 재생하고 이후 policy에 들어가는 noise도 원본과 맞췄다. PnP 70회에서 GR00T N1.5 단독은 17회(24.3%), CycleVLA는 21회(30.0%), APE와 자체 recovery library는 29회(41.4%) 성공했다. AT는 20개 rollout을 seed 두 개씩 평가해 40회다. 기본 policy 0/40, 비교군 중 가장 높은 VLA-Corrector 3/40, APE 6/40이었다. 성공 횟수는 논문의 성공률과 시행 수에서 환산했다. PnP의 17.1%p 이득에는 경보를 낸 시점·진단뿐 아니라 그 뒤 복구 코드가 실행한 동작까지 포함된다. [§4.1과 Table 2][recovery]

기존 복구 코드를 고정하고 탐지기를 바꾸자 같은 70회에서 ACRO는 28.6%에서 30.0%로, VLA-Corrector는 28.6%에서 35.7%로 올랐다. ACRO는 When과 Where, VLA-Corrector는 When과 Why를 받아 각자의 절차를 실행한다. HexaShell은 When만 받아 40.0%를 달성했다. HexaShell에는 원래 탐지기가 없어서 이 행의 기준 24.3%는 개입 없는 GR00T N1.5다. 첫 실제 실패에서 정확히 경보를 보내는 oracle 조건에서도 ACRO 34.3%, HexaShell 51.4%였다. 같은 실패 시점을 알려줘도 그때 실행할 수 있는 동작에 따라 최종 성공률이 달라진다. [Table 14, oracle 경보][oracle] · [Table 15, 복구 코드 고정][plugin]

### 기록된 진척도가 policy 학습을 어떻게 바꾸는가?

오프라인 실험의 advantage-weighted regression(AWR)은 policy가 스스로 수집한 rollout에서 유용한 동작을 골라 모방하게 한다. 저자들은 각 action chunk에 reward-aligned behavior cloning의 가중치를 적용한다. 16 control step으로 구성된 action chunk마다 끝 시점의 진척도에서 시작 진척도를 뺀 뒤 100으로 나눈다. episode 경계에서는 마지막 시점을 쓴다. 원래 진척도가 1포인트를 초과해 오르면 가중치 1, 감소하면 0이다. 0 이상 1포인트 이하인 구간은 정규화된 증가량을 A라고 할 때 (A − μ + 2σ)/(4σ)를 [0, 1]로 제한한 가중치를 준다. μ와 σ는 해당 과제와 추정기에 대해 전체 학습 chunk에서 구한 평균과 표준편차다. 각 chunk의 flow-matching loss에 이 값을 곱해 합치고 가중치의 총합으로 나눈다. 마지막에 실패한 rollout이라도 그전에 작업을 진전시킨 구간은 학습에 기여할 수 있다. 모든 chunk의 가중치가 같은 behavior cloning(BC), 같은 규칙에 Robometer-4B의 진척도를 넣는 AWR을 비교군으로 삼았다. [§4.2와 Table 3][awr] · [부록 D, 식 5–7][weights]

| Policy 성공률(%) | 기본 policy | 동일 가중치 BC | Robometer-4B 가중치 | APE 가중치 |
| --- | ---: | ---: | ---: | ---: |
| 시뮬레이션 PnP · policy당 200개 장면 | 50.5 | 59.5 | 63.5 | **69.0** |
| 실물 Panda · 인형, policy당 30회 | 13.3 | 13.3 | 10.0 | **30.0** |
| 실물 Panda · 상자, policy당 30회 | 36.7 | 40.0 | 36.7 | **50.0** |
| 실물 Panda · 두 물체 합계, policy당 60회 | 25.0 | 26.7 | 23.3 | **40.0** |

시뮬레이션에서 세 가지 fine-tuning 조건은 최초 checkpoint, 학습 rollout 108개, 20,000 training step과 평가 장면 200개를 공유했다. 가중치의 출처를 Robometer에서 APE로 바꿨을 때는 5.5%p, 최초 policy와 비교하면 18.5%p 개선됐다. 시뮬레이터 정답상 실제로 진척도를 높인 chunk들의 평균 가중치는 APE 0.75, Robometer 0.56이었다. 이 비교에서는 학습 신호가 유용한 구간을 얼마나 남기는지 직접 볼 수 있다. 이 200개 장면에서 최초 policy가 받은 50.5%는 앞의 70회 단일 개입 실험에서 측정한 24.3%와 평가 조건이 다르다. [§4.2와 Table 3][awr] · [부록 D][weights]

실물은 7축 Franka Emika Panda와 Robotiq 2F-85 그리퍼다. 고정 ZED 카메라 두 대와 손목 ZED 한 대로 찍은 영상, 일곱 관절의 위치와 그리퍼 위치가 policy에 들어갔다. 먼저 원격조작 시범 60개로 8,000 step 학습해 기본 policy를 얻고, 이 policy가 물체당 30회씩 rollout을 수집했다. APE 또는 Robometer로 0.5초 간격의 진척도를 붙인 뒤 각 조건이 같은 checkpoint에서 8,000 step을 더 학습했다. 평가 과제는 인형 또는 검은 상자를 흰 바구니에 넣는 것이다. 물체마다 고정된 시작 배치 10개에서 3회씩 평가했다. 두 물체 평균 25.0%에서 40.0%는 60회 중 15회에서 24회 성공으로, 절대 차이는 15%p, 상대 향상은 60%다. 추가 성공 9회는 이렇게 가중 학습을 마친 policy를 실물에서 평가한 결과다. [부록 D와 Fig. 7][hardware] · [저자의 실물 영상][real-video]

{% assign robot = page.figures[3] %}{% include paper-figure.html figure=robot lang="ko" %}

## 추가 분석

APE는 동작, 물체 상태, 손가락 사이의 접촉을 각기 다른 질문으로 다룬다. 이 근거가 서로 어긋난 이력을 살피면 실행 중에는 어디서 다시 시작할지, 실행 후에는 그 동작에 얼마만큼의 학습 가중치를 줄지 정할 수 있다. [§§3.3–3.4][fusion]

**한계(필자의 판단).** 빈 파지 기준은 픽셀 단위이고 실물 결과는 한 그리퍼에서 얻은 오프라인 학습 효과다. [부록 C.1][labels] · [Table 3][awr]

**확인 제안.** 실물에서 복구 코드와 물체 배치를 고정한 뒤, 같은 VLM에 직접 묻는 조건과 APE에서 경보 지연, 오경보 횟수, 최종 성공률을 비교한다.

[tracking]: https://arxiv.org/html/2612.13848v1#S3.SS2
[case]: https://arxiv.org/html/2612.13848v1#S1.F5
[oct]: https://arxiv.org/html/2612.13848v1#S5.SS3
[schedule]: https://arxiv.org/html/2612.13848v1#S1a
[labels]: https://arxiv.org/html/2612.13848v1#S3.SS1a
[fusion]: https://arxiv.org/html/2612.13848v1#S3.SS3
[applications]: https://arxiv.org/html/2612.13848v1#S3.SS4
[skills]: https://arxiv.org/html/2612.13848v1#S3.T11
[detection]: https://arxiv.org/html/2612.13848v1#S3.T2.fig1
[recovery]: https://arxiv.org/html/2612.13848v1#S3.T2.fig2
[ablations]: https://arxiv.org/html/2612.13848v1#S4.T5
[failure-inputs]: https://arxiv.org/html/2612.13848v1#S4.T6
[oracle]: https://arxiv.org/html/2612.13848v1#S3.T14
[gt]: https://arxiv.org/html/2612.13848v1#S2a
[plugin]: https://arxiv.org/html/2612.13848v1#S3.T15
[tasks]: https://robocasa.ai/docs/build/html/datasets/datasets_overview.html#composite-unseen-tasks
[awr]: https://arxiv.org/html/2612.13848v1#S4.T3
[weights]: https://arxiv.org/html/2612.13848v1#S4a
[hardware]: https://arxiv.org/html/2612.13848v1#S4.SS0.SSS0.Px4
[real-video]: https://mlnha.github.io/agentic-progress-estimation/#offline-rl

### 관련 논문

- [TRACE가 행동 생성 중의 주의 패턴으로 실패를 감지하는 원리](/paper/p/2612.06941/)
- [VSAS가 시각 특징과 주의 패턴으로 동작 정체를 찾는 방법](/paper/p/2612.16143/)
- [Glancer의 실패 감지에서 누락과 오경보가 발생한 조건](/paper/p/2612.24607/)
