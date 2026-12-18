---
layout: paper-brief
nav_exclude: true
section: paper
title: "REUSE: REgrasping for USE in Task-Conditioned In-Hand Manipulation"
description: "REUSE teaches a robot hand when to flip a pencil for writing or erasing. With expert motion policies, adding a wrist view raised simulated success from 42.8% to 89.7%."
paper_id: "arxiv:2612.16579"
permalink: /paper/p/2612.16579/
comment_id: paper-2612.16579
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Wolin Liang", "Yirui Yuan", "Chenxu Zhang", "Zhoutou Liu", "Yang Gao", "Zhanpeng Jin"]
affiliations: ["School of Future Technology, South China University of Technology"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16579v1
aliases: ["REUSE", "Task-conditioned in-hand regrasping"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.16579v1
  - label: Supplement with protocols and trial counts
    url: https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf
  - label: Original figures · CC BY 4.0
    url: https://creativecommons.org/licenses/by/4.0/
summary: "A pencil held eraser-first needs a flip for writing and can go straight to work for erasing. Across 698 simulated conditions, adding a wrist view raised successful uses from 299 to 626 with the same expert policies, while a student that also moved the fingers achieved 530."
summary_ko: "지우개가 앞으로 온 연필은 글을 쓰려면 뒤집어야 하고 선을 지울 때는 그대로 쓸 수 있다. 시뮬레이션 698조건에서 같은 교사 정책을 사용하면서 planner에 손목 영상을 추가하자 쓰기·지우기 성공이 299건에서 626건으로 늘었고, 손가락 동작까지 VLA가 맡으면 530건이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.dexterous-manipulation, topic.robot-manipulation, topic.contact-rich-manipulation, topic.robot-learning, contribution.method, contribution.benchmark, artifact.policy, artifact.benchmark-suite, family.vlm, family.vla, system.hierarchical-policy, task.regrasping, task.tool-use, scenario.in-hand]
featured_tags: [eefmodel.wuji-hand-2, task.regrasping, modelname.ftp-1, cameraview.wrist-camera, signal.fingertip-3d-force]
conditions:
  - label: "Two-view subtask planner · predicate-labeled grasp states and paired visual or instruction changes"
    source: "§§3.1, 4.1, 5.2, Table 2 and supplement §§4–5"
    base_model: modelname.paligemma
    tags: [methodrole.proposed-method, role.planner, family.vlm, lineage.vlm, adapt.lora, learning.supervised-learning, trainstage.fine-tuning, modality.language, cameraview.multi-view, evalenv.simulation, sim.mujoco, action.discrete-skill, datasource.simulation-data, dataunit.image-pair, annotation.language-instruction, protocol.offline-evaluation, probe.counterfactual-test, evalcoverage.multi-task-evaluation]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Planner gates expert regrasp · teacher executes the subsequent hammer, pencil or scissors use"
    source: "§5.1, Table 1, Fig. 4 and supplement Table S8"
    tags: [methodrole.proposed-method, role.planner, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, task.regrasping, task.tool-use, task.in-hand-rotation, object.articulated-object, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Third-person planner gates the same teachers · matched pencil, hammer and scissors starts"
    source: "§5.1, Table 1, third-view planner row and supplement §§8.1–8.3"
    tags: [methodrole.ablation, family.vlm, evalenv.simulation, sim.mujoco, role.planner, task.tool-use, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
  - label: "Direct use, mandatory regrasp and simulator-oracle decision · same downstream use teachers"
    source: "§5.1, Table 1 and supplement Table S8"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.regrasping, task.tool-use, probe.matched-baseline, ablation.oracle-state, protocol.closed-loop-rollout, metric.success-rate]
  - label: "FTP-1 regrasp student · fixed wrist, two views, simulated pad forces and joint feedback"
    source: "§§4.3, 5.1, 5.3, Tables 1 and 3 and supplement §§8.4, 9"
    base_model: modelname.ftp-1
    tags: [methodrole.proposed-method, role.executor, family.vla, lineage.foundation-vla, trainstage.fine-tuning, adapt.full-fine-tuning, learning.imitation-learning, transfer.distillation, mechanism.flow-matching, modality.language, modality.proprioception, action.joint-position, execution.action-chunking, execution.receding-horizon, task.regrasping, task.in-hand-rotation, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, eef.dexterous-hand, morphology.five-finger, datasource.simulation-data, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, ablation.with-touch, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, site.fingertip, signal.3d-force, granularity.per-finger, origin.simulated, stage.training-and-inference, use.policy-input]
      - [modality.proprioception, granularity.per-finger, origin.derived, stage.training-and-inference, use.policy-input]
  - label: "Fixed-wrist pencil student without touch · isolated regrasp across eight grasp/instruction cells"
    source: "§5.3, Table 3(a), no-touch row and supplement §9"
    tags: [methodrole.ablation, family.vla, evalenv.simulation, sim.mujoco, task.regrasping, ablation.without-touch, probe.controlled-ablation, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Privileged PPO stage teachers · pick, handover and tool-use chains"
    source: "§§4.2, 5.4, Table 4 and supplement §§2–4, Table S1"
    tags: [methodrole.proposed-method, role.controller, learning.online-rl, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.grasping, task.regrasping, task.tool-use, scenario.multi-stage, action.joint-position, action.cartesian-delta, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.16579/images/reuse-in-hand-grasps.webp
    alt:
      en: "Wrist-camera pairs show a hammer turned to expose its claw, scissors opened and a pencil flipped until its tip points forward."
      ko: "손목 카메라로 본 세 쌍의 영상. 망치는 장도리 쪽을 앞으로 돌리고, 가위는 날을 벌리고, 연필은 심이 앞으로 오도록 뒤집는다."
    caption:
      en: "Look at the right-hand pair. The white eraser and pointed tip exchange places while the hand retains the pencil. The instruction determines which of those two end states is suitable. Original figure by Wolin Liang and colleagues, cropped from the paper."
      ko: "오른쪽 두 장에서 손이 연필을 쥔 채 흰 지우개와 뾰족한 심의 위치가 바뀐다. 두 자세 중 어느 쪽이 쓰임에 맞는지는 지시가 결정한다. Wolin Liang 외 저자의 원문 그림을 발췌했다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/html/2612.16579v1#S0.F1
  - image: /paper/p/2612.16579/images/reuse-planner-and-executor.webp
    alt:
      en: "At the top a visual planner selects a subtask and an FTP-1 executor proposes a command chunk. Below, teacher rollouts supply state labels and regrasp actions."
      ko: "위쪽에서 두 시점의 영상을 본 planner가 subtask를 고르고 FTP-1 executor가 action chunk를 낸다. 아래쪽은 교사 rollout에서 상태 라벨과 손가락 동작을 얻는 경로다."
    caption:
      en: "The blue path selects a subtask. The purple training arrows carry labels for that choice and expert actions for moving the fingers. The 26-dimensional interface includes the free wrist. In the isolated regrasp study, the wrist is fixed and the student commands 20 finger joints. Original figure by Wolin Liang and colleagues."
      ko: "파란 경로는 subtask를 고르고, 보라색 화살표는 그 선택의 라벨과 손가락 동작의 교사 신호를 전달한다. 그림의 26차원 명령에는 자유 손목이 포함된다. 재파지만 떼어낸 실험에서는 손목을 고정하고 학생이 손가락 20관절을 구동한다. Wolin Liang 외 저자의 원문 그림."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/html/2612.16579v1#S4.F2
  - image: /paper/p/2612.16579/images/reuse-downstream-use.webp
    alt:
      en: "Success of tool use in three panels, comparing direct use, mandatory regrasp, two planner variants, a VLA and an oracle with Wilson intervals."
      ko: "망치·연필·가위에서 직접 사용, 항상 재파지, 두 planner, VLA, oracle의 도구 사용 성공률과 Wilson 구간을 비교한 그래프."
    caption:
      en: "The two blue points in the pencil panel share the expert motions. Their separation measures the gain from the planner's wrist view. The green point gives the learned fingers the regrasp. Bars show Wilson 95% intervals. Original figure by Wolin Liang and colleagues."
      ko: "연필 그래프의 파란 두 점에서는 손가락을 움직이는 교사가 같다. 두 점의 간격이 planner에 손목 영상을 넣은 효과다. 초록 점에서는 재파지 동작도 VLA가 수행한다. 가로 막대는 Wilson 95% 구간이다. Wolin Liang 외 저자의 원문 그림."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/html/2612.16579v1#S5.F4
---

## At a Glance

- **Problem.** A hand can lift a pencil securely with the eraser facing forward. The identical grasp is useful for erasing and has to change before writing.
- **Contribution.** REUSE chooses whether to keep or change a grasp after pickup and scores that choice by the nail pulled, line written or rope cut afterward.
- **Novelty.** A visual planner learns to name what the hand holds and which subtask follows. A separate student can learn both the decision and the finger motion from simulated regrasp experts.
- **Evidence.** On 698 simulated pencil conditions, a third-person planner led to 42.8% successful uses. Adding a wrist view brought this to 89.7% with expert execution. A VLA responsible for the decision and finger motion reached 75.9%.
- **Limitation.** The pencil already starts in the hand. The specialist that writes or erases completes the use in every comparison. Every quantitative result comes from simulation.

{% assign grasps = page.figures[0] %}{% include paper-figure.html figure=grasps lang="en" %}

## Mechanism

### From an eraser-first grasp to a written line

Imagine receiving a pencil with its eraser sticking out in front of your palm. Someone asks you to write on the board. A hand trained to lift the pencil has already succeeded at its job, and a hand trained to turn objects can turn it if given a target. The missing decision comes between those abilities. To write, the fingers have to bring the tip around while retaining the pencil. Change the instruction to erasing and the very same rotation puts the useful end out of reach. REUSE makes these alternatives part of the evaluation by asking for both uses from each initial grasp. [Problem and pencil task, §§3.1–3.3](https://arxiv.org/html/2612.16579v1#S3.SS1)

The planner receives a third-person image, a wrist image, the instruction and the list of completed subtasks. Each image is 224 × 224 pixels. The wrist camera sits 20 cm above the palm and 12 cm back toward the forearm, looking down at a 42-degree angle. A validation example asks for writing followed by erasing on a blank board, with the reverse order on a marked board. The history already includes pickup. The planner identifies the blank board and the eraser facing forward, concludes that the current grasp cannot write and selects a half-turn. In the main execution test the instruction names writing or erasing directly, so the planner can select the route from the grasp alone. Its output is a subtask name. That name is held between decision ticks. [Planner, §4.1](https://arxiv.org/html/2612.16579v1#S4.SS1) · [Supplement, pp. 3–4, worked example and Table S2](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3)

The simulator supplies the teaching labels. For a writing grasp, the tip axis must be within 25 degrees of the palm's forward axis, the grasp point must lie in a 3–7 cm band along the pencil, and the thumb, index and middle finger must each exert more than 0.3 N. The erasing rule uses the opposite end. These tests let the authors label rendered states before running a writing stroke. They train a PaliGemma planner on 32,212 next-subtask questions spanning 19,498 image pairs, mixed with approximately 97,000 pointing and affordance questions. A rank-16 LoRA adapter updates the language model, the vision projector is trained, and the image encoder stays frozen. At inference, the planner must infer those state labels from the views. [Method, §4.1](https://arxiv.org/html/2612.16579v1#S4.SS1) · [Supplement, pp. 3–4](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3)

Once the planner has chosen the flip, a fixed-wrist reorientation expert turns the pencil with the fingers. The grasp must satisfy its target for 25 consecutive control ticks, or half a second at 50 Hz. At that tick the evaluator saves the state and starts the writing teacher from it. Writing has its own test. The tip must press against the board with more than 0.15 N to leave an ink point. The stroke needs at least ten points, with one at least 3 cm from the first, and the writing grasp must hold for at least half the inking ticks. In the erasing branch the cap must register at least ten eraser points and cover at least 80% of the existing line. A plausible final orientation can therefore be followed by an unsuccessful use. [Evaluation, §3.3](https://arxiv.org/html/2612.16579v1#S3.SS3) · [Writing and erasing predicates, supplement p. 3](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3) · [Flip handover, supplement p. 10](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=10)

### Learning the motion that follows the decision

The new stage teachers use reinforcement learning with access to the simulated hand, tool, target and contact forces. For stages trained backward, the later policy is frozen first. A preceding stage receives a terminal reward of +50 when the frozen continuation finishes the task and a penalty of 20 when it drops the tool. Stages with a learned handover request the transition with an extra output, which must stay positive for three ticks. The hammer rotation and pencil flip reuse previously trained experts. A scripted wrist movement brings the hand to their operating pose when the chain calls for them. The supplement identifies exceptions to strict reverse training, including the hammer pick trained with a scripted striker. [Stage teachers, §4.2](https://arxiv.org/html/2612.16579v1#S4.SS2) · [Supplement, pp. 1–2](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=1)

An alternative route gives the entire regrasp step to a vision-language-action policy, or VLA. The student starts from FTP-1 and learns from 9,400 expert episodes per tool, including examples of staying still when the grasp already fits. It reads the views, instruction, finger angles and wrist pose. Each of five fingertip pads adds a simulated three-axis force. Four more values per finger give the difference between commanded and measured joint positions, an effort proxy. The model describes the tool orientation, grasp location, required grasp and next motion. Its training loss combines cross-entropy on that text with flow matching on expert finger actions. Training updates the vision-language backbone, tactile expert and action expert together. [VLA, §§4.3 and 5.3](https://arxiv.org/html/2612.16579v1#S4.SS3) · [Supplement, §9, pp. 12–13](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=12)

The MuJoCo model has a Wuji Hand 2 with 20 active finger joints and a free wrist. The full interface has six wrist increments and 20 finger-target increments. In the isolated regrasp, the wrist is fixed and the VLA commands only the fingers. Ten denoising steps produce a chunk covering 32 control ticks, or 0.64 seconds. The hand executes the first eight ticks, acquires a new observation and predicts the next chunk. In the pencil experiment, the fixed-wrist environment receives the finger angles, targets and tool pose relative to the palm. Velocities and contact forces are omitted in the transfer, and the simulator settles for 15 steps. The resulting state goes back to the task scene for the writing teacher. From 177 eraser-forward starts with a writing instruction, the VLA completed the flip in 89 and the writing teacher then completed the line in 88. The other starts include 69 drops before the VLA reached the grasp criterion. [Main experiment, §5.1](https://arxiv.org/html/2612.16579v1#S5.SS1) · [Supplement, §§8.4 and 9, Table S11](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=11)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

## Evidence

### The wrist camera changes which expert gets called

The pencil comparison uses 172 tip-forward and 177 eraser-forward grasps from the held-start pools of the writing and erasing teachers. Each is paired with both instructions, giving 698 conditions and one rollout per condition for each method. The sources were held out from the planner and the use teachers. The authors disclose that the flip expert trained on the entire grasp library. The metric counts successful uses on the board, so a correct verbal decision followed by a dropped pencil earns zero. Sending the pencil straight to the use teacher produces no successful use in any of the 349 conditions with the wrong end forward. Always flipping instead loses every one of the 349 conditions that started with the right end forward. [Main paper, Table 1](https://arxiv.org/html/2612.16579v1#S5.T1) · [Supplement, §§8–8.2, Table S8](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=8)

| How the regrasp is chosen and executed in simulation | Successful writes or erasures |
| --- | ---: |
| Use the initial grasp directly | 326/698 (46.7%) |
| Always run the flip expert | 309/698 (44.3%) |
| Third-person planner chooses, expert flips if requested | 299/698 (42.8%) |
| Third-person and wrist planner chooses, same expert flips if requested | 626/698 (89.7%) |
| Single-tool VLA chooses and moves the fingers | 530/698 (75.9%) |
| Simulator chooses from the true grasp, expert flips if requested | 635/698 (91.0%) |

Adding the wrist image changed successful uses from 299 to 626 out of 698 with the flip and use teachers held fixed. The planner trained on the third-person view read the grip correctly on 28–69% of questions across the four instruction/grasp combinations. Giving it the view along the hand brought that range to 98.8–99.4%. It could then reserve the flip for the conditions that needed one. The two-view route finished nine uses short of the oracle, which still has to execute every movement after choosing the route. When the student ran the whole step, it retained a 29.2 percentage-point gain over direct use. The supplement also runs the expert through both state transfers used by the VLA. That control reaches 601/698 (86.1%), which provides a closer reference for the student's 530 successes. [Fig. 4 and Table 1](https://arxiv.org/html/2612.16579v1#S5.F4) · [Supplement, pp. 10–11, Table S11](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=10)

{% assign outcomes = page.figures[2] %}{% include paper-figure.html figure=outcomes lang="en" %}

### Where performance is lost after a correct decision

The separate fixed-wrist test ends once the required grasp has held for half a second. It crosses four starting grasp classes with two instructions and uses 30 starts per cell. The single-tool VLA reached 76.5% across two passes on the same 240 pencil starts. The privileged expert reached 81.5%. Using the VLA's assessment with expert actions brought success to 80.2%. In the cells where the hand should keep its grasp, the pencil moved 3.34 cm under VLA actions and 0.48 cm under expert actions. The authors caution that the two passes reuse starts, making the intervals optimistic. Removing touch in this isolated test yielded 77.3%. That ablation gives little evidence for a tactile contribution to the reported regrasp success under these conditions. The camera comparison above concerns a distinct model and a downstream use. [Table 3](https://arxiv.org/html/2612.16579v1#S5.T3) · [Supplement, §9](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=13)

The other tools change how much a decision is worth. All 594 hammer starts handed to the planner have the striking face in position. The instruction therefore determines whether to leave the hammer ready to drive or turn its claw forward to pull. Either planner view gives 592/594 successful uses. The hammer VLA's 97.0% has a separate qualification. The VLA acts at the regrasp pose, but the strike teacher can start only at pickup. For driving, the authors count a maintained grasp there together with a successful strike from the pickup state of the same start. The scissors offer a different control. In 87 lifted-scissors starts, opening on every trial gives 86 cuts, compared with 85 for the two-view planner and 82 for direct use. The align teacher can open a closed jaw itself, and an unnecessary opening on an already open jaw takes five ticks. These details explain why careful grasp discrimination mattered much more for the pencil. [§5.1 and Table 1](https://arxiv.org/html/2612.16579v1#S5.SS1) · [Supplement, §§8.1 and 8.3](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=9)

## Further Analysis

Executing the next stage exposed a weakness in the entry check for the pencil flip. Of 253 pick handovers, 251 passed that check, yet the expert completed zero flips because the pencil was clamped against the palm. [Analysis, §6](https://arxiv.org/html/2612.16579v1#S6)

**Limitation (authors).** All quantitative trials use simulation, and the learned pencil chain completed zero of 512 full sequences from the holder on validation starts. [Table 4 and its footnote](https://arxiv.org/html/2612.16579v1#S5.T4) · [Physical-hand photographs, Fig. 3](https://arxiv.org/html/2612.16579v1#S5.F3)

**Proposed check.** On matched held-pencil starts, compare synchronized and time-shuffled fingertip forces with the same wrist images and use teachers, counting drops and completed strokes separately.

### Related Papers

- [How ViTacDex uses touch when the camera loses the object](/paper/p/2612.12760/)
- [How REVEAL rotates an object to inspect a hidden side](/paper/p/2612.16866/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 지우개가 앞으로 온 연필을 단단히 들어 올리는 데 성공해도 글을 쓰려면 손 안에서 뒤집어야 한다. 같은 grasp로 선을 지울 때는 그대로 쓰면 된다.
- **기여.** REUSE는 집은 뒤에 현재 grasp를 유지할지 바꿀지 결정하고, 이후 실제로 못을 뽑았는지, 선을 썼는지, 끈을 잘랐는지로 그 결정을 평가한다.
- **핵심 설계.** 영상으로 grasp의 상태와 다음 subtask를 말하는 planner를 학습한다. 별도의 VLA는 시뮬레이션 전문가의 손가락 동작을 배워 grasp 판단부터 재파지까지 맡을 수 있다.
- **검증.** 시뮬레이션 연필 698조건에서 외부 영상 planner와 교사 실행의 사용 성공률은 42.8%였다. 같은 교사에 손목 영상까지 보는 planner를 연결하면 89.7%, VLA가 판단과 손가락 동작을 함께 맡으면 75.9%였다.
- **한계.** 연필은 이미 손에 들린 상태에서 시작하고 마지막 쓰기·지우기는 모든 조건에서 교사가 수행한다. 정량 평가는 모두 시뮬레이션에서 이뤄졌다.

{% assign grasps = page.figures[0] %}{% include paper-figure.html figure=grasps lang="ko" %}

## 작동 원리

### 지우개가 앞으로 온 연필로 한 줄을 쓰기까지

상대가 연필을 건네주었는데 손바닥 앞쪽으로 지우개가 나왔다고 하자. 보드에 한 줄 쓰라는 지시를 따르면 손가락 사이에서 연필을 뒤집어 심을 앞으로 보내야 한다. 같은 연필을 든 채 이미 그은 선을 지우라는 지시를 받으면 지우개를 바로 보드에 댈 수 있다. 안정적으로 들어 올리는 pick policy에는 두 상황 모두 성공이고, 지정된 자세로 돌리는 reorientation policy에는 누군가 먼저 목표 자세를 줘야 한다. REUSE가 학습하는 첫 번째 선택은 현재 grasp로 지시받은 기능을 수행할 수 있는지다. 논문은 동일한 연필 grasp에 쓰기와 지우기를 각각 지시해 두 선택의 결과가 달라지도록 했다. [문제와 연필 과제, §§3.1–3.3](https://arxiv.org/html/2612.16579v1#S3.SS1)

Planner는 외부와 손목에서 촬영한 224 × 224 영상 두 장, 작업 지시, 이미 끝낸 subtask 목록을 받는다. 손목 카메라는 손바닥 위 20 cm, 팔뚝 방향으로 12 cm 물러난 위치에서 42도 아래를 향한다. 부록의 validation 예시는 보드가 비었으면 먼저 쓰고 지우며 선이 있으면 먼저 지우고 쓰라는 조건부 지시다. 이력에는 연필을 집었다고 적혀 있다. Planner는 빈 보드에서 다음 기능을 쓰기로 정하고, 지우개가 앞으로 온 상태를 읽은 뒤, 지금으로는 쓸 수 없으므로 반 바퀴 뒤집는 subtask를 고른다. 주 실행 실험에서는 쓰기나 지우기를 직접 지시하므로 현재 grasp에서 어느 쪽 끝이 앞으로 나와 있는지만 판단하면 된다. Planner가 내는 값은 다음 subtask의 이름이다. 다음 판단 시점까지 그 이름을 유지하고 저수준 실행기가 실제 동작을 담당한다. [Planner, §4.1](https://arxiv.org/html/2612.16579v1#S4.SS1) · [부록 pp. 3–4, 지시 예시와 Table S2](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3)

학습 라벨은 simulator predicate, 곧 상태가 정해진 조건을 만족하는지 판정하는 식에서 나온다. 쓰기 grasp는 심의 축이 손바닥 앞 방향에서 25도 이내이고 잡는 지점이 연필을 따라 정한 3–7 cm 범위에 있어야 한다. 엄지·검지·중지가 연필에 가하는 힘도 각각 0.3 N을 넘어야 한다. 지우기에는 연필 반대쪽 끝을 기준으로 같은 검사를 적용한다. 이렇게 하면 매 상태에서 직접 선을 써 보지 않고도 렌더한 영상에 상태와 다음 행동을 표시할 수 있다. 두 시점 영상 19,498쌍에서 만든 다음 subtask 질문 32,212개에 물체 부위의 위치·기능을 묻는 질문 약 97,000개를 섞어 학습했다. PaliGemma의 vision encoder는 고정하고 vision projector와 language model의 rank-16 LoRA adapter를 훈련한다. 실행 시 planner는 두 영상으로 손과 연필의 관계를 추론한다. [학습 방법, §4.1](https://arxiv.org/html/2612.16579v1#S4.SS1) · [부록 pp. 3–4](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3)

Planner가 뒤집기를 선택하면 손목을 고정한 reorientation expert가 손가락만 움직여 연필을 돌린다. 목표 grasp가 50 Hz 제어에서 25 tick 연속, 즉 0.5초 동안 유지되어야 재파지를 마친다. 평가기는 그 순간의 상태를 저장하고 쓰기 교사를 그 상태에서 시작시킨다. 실제 쓰기의 판정 규칙은 더 엄격하다. 심이 0.15 N을 넘는 힘으로 보드를 누를 때마다 잉크 점을 찍으며, 점이 최소 열 개이고 그중 하나가 첫 점에서 3 cm 이상 떨어져야 한다. 잉크가 찍힌 tick의 절반 이상에서 쓰기 grasp도 유지해야 한다. 지울 때는 지우개로 열 점 이상을 찍어 기존 선의 80% 이상을 덮어야 한다. 손 안에서 연필을 잘 뒤집어도 이어지는 교사가 선을 끝까지 쓰지 못하면 이 실험은 실패로 기록한다. [평가, §3.3](https://arxiv.org/html/2612.16579v1#S3.SS3) · [부록 p. 3, 쓰기·지우기 판정](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=3) · [부록 p. 10, flip 인계](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=10)

### 선택한 동작을 손가락에 가르치는 방법

저자들이 새로 학습한 각 단계의 교사는 PPO policy다. 시뮬레이터 내부의 손·도구·목표 상태와 접촉력을 관측한다. 뒤에서부터 학습하는 단계에서는 다음 일을 하는 policy를 먼저 고정한다. 앞 단계가 상태를 넘겼을 때 뒤의 교사가 마지막 작업까지 끝내면 +50, 도구를 떨어뜨리면 −20의 종결 reward가 나온다. 인계 시점도 학습하는 단계는 명령에 차원 하나를 더해 인계 의사를 표시하며 이 값이 세 tick 연속 양수여야 넘어간다. 연필 뒤집기와 망치 돌리기는 기존의 고정 손목 전문가를 재사용한다. 연속 실행에서 이 단계가 필요하면 정해진 손목 동작으로 전문가가 훈련받은 위치까지 옮긴다. 모든 단계를 엄격하게 역순 학습한 것은 아니다. 예를 들어 망치 pick의 타격 분기에는 학습된 타격 교사가 준비되기 전 scripted striker를 썼다. [단계별 교사, §4.2](https://arxiv.org/html/2612.16579v1#S4.SS2) · [부록 pp. 1–2](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=1)

재파지를 VLA 하나에 맡기는 조건에서는 FTP-1에서 출발한 학생이 도구당 9,400개 전문가 episode로 학습한다. 현재 grasp가 맞아서 손을 그대로 유지하는 시범도 포함한다. 입력은 두 시점 영상과 지시, 손가락 관절각, 손목 자세다. 여기에 다섯 손끝 패드의 3축 힘을 더하고, 손가락마다 네 관절에서 명령 위치와 측정 위치의 차이를 구해 effort proxy로 준다. 전자는 시뮬레이션 접촉 신호이고 후자는 관절 위치에서 계산한 값이다. 학생은 도구 방향, 잡은 위치, 필요한 grasp, 다음 동작을 먼저 텍스트로 출력하고 이어서 action chunk를 예측한다. Assessment 문장의 cross-entropy와 전문가 손가락 동작에 대한 flow-matching loss를 합쳐 vision-language backbone, tactile expert, action expert를 함께 업데이트한다. [VLA, §§4.3, 5.3](https://arxiv.org/html/2612.16579v1#S4.SS3) · [부록 §9, pp. 12–13](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=12)

MuJoCo는 5 ms마다 물리를 계산하고 20 ms마다 제어 명령을 받는다. Wuji Hand 2 모델의 전체 명령은 자유 손목 6축의 증분과 손가락 20관절 목표의 증분을 합한 26차원이다. 독립된 재파지 환경에서는 손목을 고정하고 학생은 손가락 20관절만 제어한다. 한 번 호출할 때 denoising 열 번으로 32 tick, 즉 0.64초 분량을 예측하고 첫 여덟 tick만 실행한다. 0.16초 뒤 두 카메라와 손 상태를 다시 읽어 다음 동작을 예측한다. 쓰기로 연결하는 실험에서는 손가락 관절각과 목표값, 손바닥 좌표계의 연필 자세를 재파지 환경으로 넘긴다. 속도와 접촉력은 옮기지 않고 15 step 동안 안정화한 뒤 실행하며, 이후 손에 남은 상태를 작업 장면으로 되돌려 쓰기 교사를 시작한다. 지우개가 앞으로 온 상태에서 쓰기를 지시한 177건 중 VLA가 뒤집기를 마친 것은 89건이고, 이어서 쓰기 교사가 선까지 완성한 것은 88건이다. 같은 177건 중 69건에서는 목표 grasp에 도달하기 전에 연필을 떨어뜨렸다. [주 실험, §5.1](https://arxiv.org/html/2612.16579v1#S5.SS1) · [부록 §§8.4, 9, Table S11](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=11)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 검증 결과

### 손목 영상은 어떤 전문가를 부를지 바꾼다

연필 실험은 쓰기·지우기 교사의 시작 상태 모음에서 심이 앞으로 온 grasp 172개와 지우개가 앞으로 온 grasp 177개를 가져왔다. 각각에 두 지시를 모두 주므로 서로 다른 grasp는 349개, 평가 조건은 698개다. 각 방법에 대해 조건당 한 번씩 돌렸다. 현재 자세를 해석하는 planner와 마지막 쓰기·지우기 교사의 학습에서는 제외한 상태다. 반면 flip expert는 전체 grasp library를 사용해 훈련했으므로 완전히 새로운 파지에 대한 재파지 일반화까지 이 수치로 판단하기는 어렵다. 채점은 보드 위에서 실제로 끝낸 쓰기나 지우기의 수를 센다. 바로 사용하는 조건은 잘못된 끝이 앞으로 온 349건에서 모두 실패했다. 항상 뒤집는 조건은 작업에 맞는 끝이 이미 앞으로 온 나머지 349건을 전부 잃었다. 두 고정 전략이 약 절반에 그친 데는 이렇게 서로 다른 이유가 있다. [본문 Table 1](https://arxiv.org/html/2612.16579v1#S5.T1) · [부록 §§8–8.2, Table S8](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=8)

| 시뮬레이션에서 재파지를 결정·실행한 방법 | 쓰기 또는 지우기 성공 |
| --- | ---: |
| 받은 grasp에서 바로 사용 | 326/698 (46.7%) |
| 항상 flip expert 실행 | 309/698 (44.3%) |
| 외부 영상 planner가 결정하고 필요하면 전문가가 뒤집기 | 299/698 (42.8%) |
| 외부·손목 영상 planner가 결정하고 필요하면 같은 전문가가 뒤집기 | 626/698 (89.7%) |
| 연필 전용 VLA가 판단과 손가락 동작을 함께 실행 | 530/698 (75.9%) |
| Simulator의 실제 grasp로 결정하고 필요하면 전문가가 뒤집기 | 635/698 (91.0%) |

뒤집기와 사용을 맡은 교사를 그대로 두고 손목 영상을 추가하자 완료한 쓰기·지우기가 698건 중 299건에서 626건으로 늘었다. 외부 영상만 보는 planner가 어느 쪽 끝이 앞으로 나와 있는지 맞힌 비율은 지시와 grasp의 네 조합에 따라 28–69%였다. 같은 손을 손목에서도 보면 네 조건 모두 98.8–99.4%에 이르렀다. 현재 자세에 맞는 경우에는 곧장 쓰거나 지우고 반대인 경우에만 전문가를 호출할 수 있게 된 것이다. 실제 상태로 분기를 고르는 oracle도 선택 뒤에는 손가락을 움직이고 보드와 접촉해야 하므로 635건에서 성공했다. 두 시점 planner와 차이는 아홉 건이다. VLA가 동작까지 맡아도 바로 사용보다 29.2%p 높았다. 다만 VLA는 재파지 환경으로 상태를 옮겼다가 돌아오므로, 같은 두 번의 이동을 적용한 전문가의 601/698(86.1%)가 학생의 530건과 움직임을 비교할 때 더 가까운 기준이다. [Fig. 4, Table 1](https://arxiv.org/html/2612.16579v1#S5.F4) · [부록 pp. 10–11, Table S11](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=10)

{% assign outcomes = page.figures[2] %}{% include paper-figure.html figure=outcomes lang="ko" %}

### 방향을 알아낸 뒤에도 연필을 놓치는 이유

재파지만 떼어내면 목표 grasp를 반 초 동안 유지하는 것이 성공 조건이다. 손목을 고정하고 네 종류의 시작 grasp에 두 지시를 교차해 칸마다 30개, 총 240개 시작 상태를 마련했다. 연필 전용 VLA가 같은 시작 집합에서 두 번 실행한 성공률은 76.5%, 시뮬레이터의 실제 자세를 아는 전문가는 81.5%였다. VLA가 판단한 상태를 사용하되 손가락을 전문가가 움직이면 80.2%까지 돌아온다. 처음부터 맞는 grasp를 유지해야 하는 두 칸에서 학생의 동작으로 연필이 3.34 cm 움직였고, 전문가 동작에서는 0.48 cm 움직였다. 저자들은 두 번의 실행이 시작 상태를 공유해 추정 구간이 지나치게 좁을 수 있다고 밝힌다. 이 독립 실험에서 촉각을 제거한 성공률은 77.3%였다. 이 조건에서는 촉각 입력 자체가 재파지 성공을 높였다는 근거가 약하다. 앞의 42.8%와 89.7% 차이는 영상 planner의 관측을 바꾸고 쓰기·지우기까지 채점한 실험에 해당한다. [Table 3](https://arxiv.org/html/2612.16579v1#S5.T3) · [부록 §9](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=13)

도구를 바꾸면 올바르게 분기하는 일이 주는 이득도 달라진다. 망치 planner에 넘긴 594개 시작 상태는 모두 타격면을 앞으로 한 자세였다. 못을 박으라는 지시라면 그대로, 뽑으라는 지시라면 장도리를 앞으로 돌리면 된다. 두 영상 조건 모두 592/594건에서 최종 사용이 성공했다. 망치 VLA의 97.0%에는 다른 평가 장치가 개입한다. VLA는 재파지 위치에서 동작하고 타격 교사는 집어 올린 직후의 위치에서만 작동한다. 못 박기에서는 재파지 위치에서 VLA가 타격 grasp를 유지한 결과와 같은 시작 조건의 pick 위치에서 교사가 타격에 성공한 결과를 합쳐 한 건으로 센다. 가위는 이미 든 87조건에서 항상 날을 벌리면 86건, 두 영상으로 판단하면 85건, 바로 사용하면 82건에서 끈을 잘랐다. 정렬 교사 자체가 닫힌 날을 열기도 하고, 열린 날에 열기 동작을 다시 실행해도 다섯 tick이면 끝난다. 연필에서는 불필요한 플립 하나가 도구의 쓸 수 있는 끝을 바꾸지만 가위에서는 같은 불필요한 분기의 비용이 작다. [§5.1과 Table 1](https://arxiv.org/html/2612.16579v1#S5.SS1) · [부록 §§8.1, 8.3](https://arxiv.org/src/2612.16579v1/anc/REUSE_supplement.pdf#page=9)

## 추가 분석

뒤집기 전문가를 직접 실행하자 진입 조건식이 놓친 문제가 드러났다. 연필 pick이 넘긴 253건 중 251건은 조건식을 통과했지만, 손바닥에 연필이 눌려 손끝으로 뒤집기를 끝낸 경우는 한 건도 없었다. [분석, §6](https://arxiv.org/html/2612.16579v1#S6)

**한계(저자).** 정량 결과는 모두 시뮬레이션에서 측정했고, 연필이 거치대에 있는 상태에서 시작한 전체 교사 체인은 validation 512건 중 완전 성공이 0건이었다. [Table 4와 주석](https://arxiv.org/html/2612.16579v1#S5.T4) · [실물 자세 사진, Fig. 3](https://arxiv.org/html/2612.16579v1#S5.F3)

**확인 제안.** 같은 연필 grasp, 손목 영상, 사용 교사를 두고 손끝 힘을 제때 전달했을 때와 시간 순서를 섞었을 때의 낙하 횟수와 최종 쓰기·지우기 성공 건수를 각각 비교해 볼 수 있다.

### 관련 논문

- [ViTacDex가 카메라에서 물체가 사라질 때 촉각을 활용하는 방법](/paper/p/2612.12760/)
- [REVEAL이 가려진 면을 살펴보기 위해 물체를 회전하는 방법](/paper/p/2612.16866/)
