---
layout: paper-brief
nav_exclude: true
section: paper
title: "REVEAL: Agentic In-Hand Manipulation for Visual Exploration"
description: "REVEAL combines visual planning and fast finger control to turn an object, find a requested mark and present it. It completed 70 of 80 trials on four physical objects."
paper_id: "arxiv:2612.16866"
permalink: /paper/p/2612.16866/
comment_id: paper-2612.16866
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Jiaju Yin", "Ke Zhang", "Zhenhui Zhang", "Lixin Xu", "Heng Zhang", "Jie Tan", "Xiyue Dong", "Menghao Yin", "Renjing Xu"]
affiliations: ["HKUST (Guangzhou)", "BrainCo", "Carnegie Mellon University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16866v1
aliases: ["REVEAL"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16866v1
  - label: Project and videos
    url: https://reveal-inhand.github.io/
summary: "REVEAL rolls a held object until a camera can read the requested mark, then turns it to a specified presentation pose. On matched simulated cube trials, fresh RGB views gave 32 successes in 40 attempts against 9 with the first frame replayed under the same six-call cap."
summary_ko: "REVEAL은 손에 쥔 물체를 돌려 카메라에 목표 표식을 드러내고, 표식을 확인하면 지정된 자세까지 회전을 마무리한다. 모의 큐브 실험에서 같은 6회 호출 상한으로 매번 새 영상을 본 경우 40회 중 32회, 첫 영상을 반복한 경우 9회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.dexterous-manipulation, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.3d-perception, contribution.method, artifact.policy, artifact.controller, system.hierarchical-policy, agent.tool-use, agent.skill-library, release.demo-video]
featured_tags: [task.in-hand-rotation, eef.dexterous-hand, system.hierarchical-policy, execution.asynchronous-inference, transfer.sim-to-real]
conditions:
  - label: "Goal-conditioned Revo3 student · per-object teacher supervision in simulation"
    source: "§3.2, Eqs. 1–2, Fig. 2"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.in-hand-rotation, transfer.distillation, learning.imitation-learning, learning.supervised-learning, adapt.architecture-reuse, objective.action-regression, objective.reconstruction, backbone.rnn, action.joint-position, action.discrete-skill, modality.proprioception]
  - label: "REVEAL semantic agent · current RGB and action history · 6 simulated objects and 2 mappings"
    source: "§§3.3, 4.1–4.2 and Fig. 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, agent.subgoal-planning, agent.replanning, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.in-hand-rotation, object.occlusion, object.partial-observability, scenario.in-hand, modality.language, action.discrete-skill, execution.closed-loop, execution.asynchronous-inference, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
  - label: "Rule VLM · local Qwen3-VL-4B-Instruct with rule-based goal selection · simulation"
    source: "§4.1, §4.2 and Fig. 4"
    tags: [methodrole.baseline, modelname.qwen3-vl, family.vlm, evalenv.simulation, envframework.isaac-lab, task.in-hand-rotation, action.discrete-skill, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fine-tuned VLM · goal-vector prediction · simulation"
    source: "§4.1, §4.2 and Fig. 4"
    tags: [methodrole.baseline, modelname.qwen3-vl, family.vlm, trainstage.fine-tuning, evalenv.simulation, envframework.isaac-lab, task.in-hand-rotation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fine-tuned VLM with local waiting and execution controllers · simulation"
    source: "§4.1, §4.2 and Fig. 4"
    tags: [methodrole.baseline, modelname.qwen3-vl, trainstage.fine-tuning, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.in-hand-rotation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Cube control during inference · four waiting controllers, same execution controller"
    source: "§§3.5, 4.3, Eqs. 5–8, Fig. 5 and Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.in-hand-rotation, execution.asynchronous-inference, action.joint-position, control.position-control, modality.proprioception, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
  - label: "Cube feedback ablation · up to six calls in both arms, current vs. repeated initial RGB"
    source: "§4.4, Table 3b"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, evalenv.simulation, envframework.isaac-lab, task.in-hand-rotation, action.discrete-skill, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
  - label: "Direction and duration of inspection · fixed sweep vs. adaptive rolls on cube and ball"
    source: "§4.4, Table 3c–d"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, envframework.isaac-lab, task.in-hand-rotation, agent.replanning, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Offline cube pose recall · RGB and RGB-D estimators on 6,144 simulated frames"
    source: "§§3.4, 4.5 and Table 4, simulation columns"
    tags: [role.state-estimator, evalenv.simulation, protocol.offline-evaluation, object.occlusion, dataunit.frame, metric.pose-error, frame.camera-frame]
  - label: "Offline cube pose recall · RGB and RGB-D estimators on 1,000 physical frames"
    source: "§4.5 and Table 4, real column"
    tags: [role.state-estimator, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, object.occlusion, dataunit.frame, frame.camera-frame, metric.pose-error]
  - label: "REVEAL · physical Revo3 with RealSense D405 · four objects, 20 trials per object"
    source: "§§3.3–3.5, 4.1 and 4.5, Fig. 6 and Table 5"
    tags: [methodrole.proposed-method, family.vlm, evalenv.real-robot, eef.dexterous-hand, task.in-hand-rotation, scenario.in-hand, transfer.sim-to-real, modality.language, modality.proprioception, action.discrete-skill, action.joint-position, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.planner-input]
      - [modality.rgb-d, origin.measured, use.controller-feedback]
  - label: "Rule VLM · real Revo3 · fixed inspection schedule and rule-based goal selection"
    source: "§§4.1, 4.5 and Table 5, Rule column"
    tags: [methodrole.baseline, modelname.qwen3-vl, evalenv.real-robot, eef.dexterous-hand, task.in-hand-rotation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fine-tuned VLM · real Revo3 · fixed inspection schedule and predicted goal"
    source: "§§4.1, 4.5 and Table 5, Fine-tuned column"
    tags: [methodrole.baseline, modelname.qwen3-vl, trainstage.fine-tuning, evalenv.real-robot, eef.dexterous-hand, task.in-hand-rotation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fine-tuned VLM with local controllers · real Revo3 · same four physical objects"
    source: "§§4.1, 4.5 and Table 5, Fine-tuned + ctrl. column"
    tags: [methodrole.baseline, modelname.qwen3-vl, trainstage.fine-tuning, evalenv.real-robot, eef.dexterous-hand, task.in-hand-rotation, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.16866/images/reveal-in-hand-exploration.webp
    alt:
      en: "A teacher supplies action supervision. The agent selects a skill, and the recurrent motor student and local controllers act on RGB-D pose and joint feedback."
      ko: "교사가 동작 정답을 주고, 에이전트가 고른 skill과 RGB-D 물체 자세 및 손 상태를 motor student와 local controller가 받아 관절을 움직이는 구조."
    caption:
      en: "Follow the selected goal from the upper right through the projection to the motor student. The dashed blue arrows come from offline supervision. The bottom path runs while the next agent reply is pending."
      ko: "오른쪽 위의 목표가 projection을 거쳐 motor student까지 가는 경로를 따라가면 된다. 파란 점선은 offline 학습 신호이고, 아래쪽 제어 경로는 다음 응답을 기다리는 동안에도 작동한다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/html/2612.16866v1#S0.F2
  - image: /paper/p/2612.16866/images/reveal-die-observations.webp
    alt:
      en: "Four real die images annotated with four, one, three and six visible pips as the hand inspects the object."
      ko: "실물 주사위의 점 네 개, 한 개, 세 개, 여섯 개가 차례로 보이고 각 화면에 탐색 또는 목표 선택 결정이 표시된 그림."
    caption:
      en: "Read the bottom strip from left to right. The frames are from real video. The inset faces and decisions are the authors’ annotations. Only the last view displays the requested six pips."
      ko: "아래쪽을 왼쪽부터 읽는다. 실물 영상 위에 저자들이 해당 면의 점과 결정을 덧그렸으며, 마지막 화면에서 요청한 여섯 점이 보인다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/html/2612.16866v1#S0.F1
  - image: /paper/p/2612.16866/images/reveal-local-joint-control.webp
    alt:
      en: "Goal and state encoders feed a speed head for waiting and a residual head for joint commands."
      ko: "Goal encoder와 state encoder의 출력을 합쳐 대기 중의 속도와 관절별 residual을 계산하는 local controller."
    caption:
      en: "The left output scales motion during a pending request. The right output can change each joint target in either direction. Table 2 varies the waiting policy and keeps the execution controller fixed."
      ko: "왼쪽 출력은 응답 대기 중의 이동 크기를 조절하고, 오른쪽 출력은 관절별 목표를 양방향으로 고친다. Table 2는 실행 중 controller를 고정하고 대기 중 제어만 바꾼 실험이다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/html/2612.16866v1#S4.F5
  - image: /paper/p/2612.16866/images/reveal-target-mapping.webp
    alt:
      en: "Four systems compared on six simulated objects before and after changing which mark each motor skill presents."
      ko: "각 skill이 위로 보내는 표식을 바꾸기 전후에 모의 물체 여섯 종류에서 네 시스템의 성공률을 비교한 막대그래프."
    caption:
      en: "The six physical reference orientations are fixed across panels. Read a red bar across the two panels for one object. The red milk-carton bar falls from 42% to 28%. Referring to a target in language still leaves the hand with a motor task."
      ko: "두 패널에서 손이 도달해야 할 여섯 기준 자세는 고정했다. 같은 물체의 빨간 막대를 좌우로 비교하면 우유 팩의 성공률이 42%에서 28%로 내려간다. 표식을 이름으로 지정해도 손이 해당 자세까지 옮겨야 한다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/html/2612.16866v1#S4.F4
---

## At a Glance

- **Problem.** A hand can hold a die securely while hiding the very face it has been asked to show. A controller that takes a target pose still needs someone to specify which pose will present six pips.
- **Contribution.** REVEAL chooses how to roll an object to see a new surface, reads the mark, and selects the motor skill that will present it.
- **Novelty.** A slow RGB-based agent decides what to look at. A fast recurrent policy uses RGB-D pose estimates and a learned waiting controller to keep the object in hand through the several seconds each decision takes.
- **Evidence.** On a simulated cube under the same six-call cap, current images gave 32/40 successes and replaying the first image gave 9/40. On four physical objects the full system completed 70/80 trials against 53/80 for the strongest baseline.
- **Limitation.** Each object has its own motor weights and six known presentation poses. Reading a mark under heavy occlusion and transferring the approach to transparent or deformable objects remain open problems.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A person can turn a die over to see its underside. For a robot holding the die in one hand, every turn changes both what the camera can see and how the fingers support the object. Consider a request to present the face with six pips. The camera may initially see four. The controller can estimate the pose of the die from that image and depth, yet the pose estimate alone cannot tell the language agent whether the desired mark is visible. REVEAL gives the agent a way to request another view and gives the hand a way to maintain the grasp while that request is being decided. [§§3.1–3.3][formulation]

### From the first four pips to a six-pip presentation

Figure 1 shows real video frames with the authors’ annotations. The first visible face has four pips. The agent can request an inspection, choosing one of six motor skills and a duration between 10 and 90 control steps. That choice turns the die to expose another surface. In the figure the next face carries one pip, then another turn reveals three. Both views provide grounds to keep inspecting. At the next decision the agent receives a fresh RGB image, the executed action history, measured skill errors and the status of any binding or request. An action enters this history once the hand has executed it. [Fig. 1][die] · [§3.3][agent]

The annotated sequence shows four pips, then one, then three, and the agent binds the requested target only when the six-pip face comes into view. Binding associates the observed mark with one of the known skills that bring a particular side up. An accepted skill update selects that skill’s 768-dimensional vector from a bank of six precomputed text embeddings. The previous goal stays active until a new skill is accepted. Inspection and presentation share this interface, so the hand can turn the die before the agent has committed to an answer. The agent can also ask to verify the result or abstain when the available evidence is insufficient. [§§3.2–3.3][skills] · [Fig. 3][sequence]

{% assign die = page.figures[1] %}{% include paper-figure.html figure=die lang="en" %}

Seeing the six pips settles which target to pursue. Completing the task also requires bringing the die to a particular orientation, including rotation about the normal to that face. Imagine turning the die a quarter turn around the vertical after the six pips face up. The same six pips remain visible even though the orientation error can now be too large to score. In simulation the cube’s stop check runs at 3 Hz. It looks for a bound target, a clear request and inspection queue, and measured orientation error at most 0.16 radians. Scoring separately checks the binding against the trial’s mapping, the true full-orientation error at the stop and whether the hand dropped the object. The physical trials allow 15° of orientation error. [§3.1][formulation] · [§4.1][timing] · [§4.5][physical]

### What the hand does between decisions

The motor student takes a learned projection of the skill embedding, proprioception and history, a measured object pose and recurrent state. It proposes joint targets for the next control step. Originally the student received a desired quaternion, a numerical representation of orientation. To replace that input, a simulation teacher with privileged state and geometric goals supplies action labels. The authors first fit the projection to reproduce the teacher’s actions by mean squared error. They then adapt the recurrent policy in a DAgger-style procedure, adding a decoder that reconstructs normalized privileged state, with the goal quaternion removed, at loss weight 0.2. Each object has its own learned weights. The deployed student can act on a skill ID selected from visible evidence. The teacher and reconstruction decoder serve the offline training stages. [§3.2, Eqs. 1–2][skills]

The lower loop needs a pose estimate even when fingers cover the object. A ResNet-34 processes a segmented RGB image. Each of up to 1,024 measured surface points supplies a 3D location relative to the cloud centroid and a pixel at which to sample an image feature. The estimator combines each pair of features and pools across points. It predicts the center and eight bounding-box corners in the camera frame. Fitting the known rigid layout to the nine predictions provides position, orientation and a fitting error. The local controllers receive this error along with joint state, the student’s proposal and recurrent state, and whether a request or target binding is active. Simulated occlusion, missing points and depth noise are part of the estimator’s training. [§§3.4–3.5][pose]

A hosted agent reply takes about five seconds in the authors’ trials. When a request leaves, the controller saves a reference pose and command. A waiting actor sees that reference and the elapsed time, and chooses a fraction of the move from the current joints toward the student’s targets. With zero actor output that fraction is 0.15. It can also add a correction of up to 0.35 in either direction per normalized joint target before clipping the command to the allowed range. Once a reply is in and no request is pending, an execution actor adds its own correction to the full student proposal. The teacher demonstrates holding the saved reference during a wait and moving toward the active goal during execution. Both actors fit these actions with a squared error and a 0.01-weighted penalty on the correction. The student stays fixed during this stage. The result is a fresh joint command at every step, even while the agent is still looking at an earlier snapshot. [§3.5, Eqs. 5–8][control]

{% assign controller = page.figures[2] %}{% include paper-figure.html figure=controller lang="en" %}

## Evidence

The authors test in-hand reorientation with Revo3 assets in Isaac Lab 3.0/Newton and then on a physical Revo3 with a RealSense D405. The agent sees RGB and every complete system uses RGB-D pose estimates for motor feedback. REVEAL uses the hosted model recorded as gpt-6-astra. The three baselines use local Qwen3-VL-4B-Instruct and follow a prescribed inspection schedule when the initial view is insufficient. Rule selects a goal by rules, Fine-tuned predicts a goal vector, and Fine-tuned with local controllers adds waiting and execution corrections to that predictor. Simulated physics keeps running during model inference. A cube episode allows six calls within 120 simulated seconds at 30 Hz, and the other objects run at 20 Hz. The simulated comparisons below use matched starting states and targets within each comparison. If a hosted service error occurs in the exploration study, the corresponding trial is removed from both arms. [§4.1][setup] · [§4.4][experiments]

| Experiment | Conditions and sample | Outcome |
| --- | --- | --- |
| Simulated cube, continued feedback | Plan all actions on one initial call or make subsequent calls with new images and history. 39 scored pairs after service-error matching. | 6/39 versus 33/39 successes. A common single-call outcome was to recognize that the target was hidden and decline to bind it. [Table 3a][table3] |
| Simulated cube, image freshness | Repeated initial frame or current RGB. Separate set of 40 matched pairs, six-call cap per trial in both arms. | 9/40 versus 32/40 successes. Drops were 4 versus 3 and calls totaled 98 versus 112. [Table 3b][table3] |
| Simulated cube and ball, inspection choice | Fixed sweep over six skills or agent-selected direction and duration. 40 pairs separately for each object. | Cube 31/40 versus 38/40. Ball 29/40 versus 37/40. On the ball each arm dropped the object twice. [Table 3c–d][table3] |
| Simulated cube, control during a wait | Continue the student, use fixed slowing, learn slowing, or learn slowing plus joint correction. 120 trials per condition across three seeds. | 73, 88, 82 and 104 successes respectively. Wait-stage drops were 24, 13, 7 and 5. [Table 2][table2] |
| Physical Revo3, object presentation | Cube, die, ball and duck, 20 trials per object for each of four systems. Same object policy, RGB-D estimator, skill dictionary and stopping rule. | Rule 32/80, Fine-tuned 53/80, Fine-tuned with local controllers 50/80, REVEAL 70/80. [Table 5][table5] |

The strongest test of whether the agent needs to see what its action revealed comes from the second row. The two arms shared the six-call cap, numeric feedback, executed history and local controllers, but the current image yielded 32 successes in 40 matched cube trials against 9 when the first frame was replayed. That is a 57.5 percentage-point difference. The actual call counts measure what each policy used before termination. Replaying the frame gave the agent further opportunities to reason over known pixels, yet the authors report no additional correct bindings later in those runs. The one-call comparison also changes how many opportunities the agent has to act on feedback. It uses a different set of matched trials. [§4.4, Table 3][experiments]

Once new views are available, who chooses the next one? In both inspection arms the agent can elect to inspect, declare a target or abstain. A prescribed sweep fixes the direction and duration of each inspection. On the ball, eight matched pairs succeeded only with adaptive inspection, and none succeeded only with the sweep. Total calls fell from 125 to 106 and the authors report a two-sided exact McNemar p-value of 0.0078. The equal drop counts locate the main change in finding the target. On the cube, the numerical gain of seven successes did not reach significance in 40 pairs. The four blocks of Table 3 have their own sets of pairs, so the 38/40 cube result cannot be subtracted from the 32/40 in the image experiment to estimate a second gain. [§4.4][experiments] · [Authors’ paired ball results][ball]

The timing experiment reveals a cost of looking only at drops that occur during a wait. Learned slowing reduced those drops from 13 to 7 relative to a fixed coefficient, yet drops after the reply rose from 8 to 14. Success fell from 88/120 to 82/120. Adding the joint correction allowed the actor to redirect finger motion, reduced execution drops to four, and gave 104/120 successes. All four conditions shared the same controller after the reply. An intervention during a wait can therefore change the grasp from which that controller must resume. [§4.3 and Table 2][table2]

Across six simulated objects the authors also changed which visible mark each motor skill presented while keeping the six reference orientations fixed. Mean success, with each object equally weighted, was 70.4% on the original mapping and 65.8% on the changed mapping. The strongest baseline changed from Fine-tuned at 44.2% to Rule at 25.4%. In a separate 40-state cube test, the authors changed the lettering shown to the agent while preserving lighting and the pose estimator’s input. Removing every letter yielded zero successes for REVEAL and Rule and three for Fine-tuned. Across a separate instruction test the weights and mapping stayed fixed while the authors switched between standard and reworded English and Chinese. REVEAL led the fine-tuned model on duck and hedgehog in each wording condition after Holm correction. On the cube their difference was unresolved, and Fine-tuned led on reworded Chinese. [§4.2][mappings] · [Fig. 4][mappingfig] · [Table 1][language]

{% assign mapping = page.figures[3] %}{% include paper-figure.html figure=mapping lang="en" %}

On the physical hand, REVEAL completed 18/20 cube, 18/20 die, 19/20 ball and 15/20 duck trials. The strongest overall baseline, the fine-tuned Qwen3-VL-4B-Instruct system, completed 15, 14, 13 and 11 respectively. The 17 extra successes in 80 trials give a 21.25 percentage-point advantage for the complete system. REVEAL also changes the high-level model, goal selection and inspection schedule, so attributing that hardware margin to fresh frames alone would require the same image intervention on the robot. The authors scored autonomous physical stops against a multi-view FoundationPose reference offline. In a separate test on 6,144 simulated cube frames, adding depth raised pose recall from 37.53% to 64.73% at 10 mm and 10°. On 1,000 real frames, 87.3% met both thresholds with RGB-D, compared with 40.7% for an RGB-only estimator. That recall describes tracking accuracy on images, while 70/80 counts completed physical episodes. [§4.5, Tables 4–5][physical] · [Physical protocol][robot]

## Further Analysis

A transferable part of REVEAL is the decision to record what the hand actually did before requesting another observation. Replaying the first frame with that same action history gives a direct way to test whether moving the object exposed information needed for the next decision. [§§3.3, 4.4][experiments]

**Limitation (authors).** Pose tracking and control deteriorate when roughly half the object is hidden, the mark has to be legible, and transparent, reflective and deformable objects remain untested. The authors identify tactile feedback as a possible way to reduce drops. [§5][limits]

**Proposed check.** Repeat the current-frame and first-frame comparison on the physical hand with matched starting poses, identical call caps and the same D405-based motor feedback. Count first correct bindings separately from drops before and after the reply to distinguish a newly readable mark from a better retained grasp.

### Related Papers

- [How ViTacDex uses touch when the camera loses the object](/paper/p/2612.12760/)
- [When REUSE changes a grasp to match an object’s intended use](/paper/p/2612.16579/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 주사위를 안정적으로 쥐고 있어도 손바닥이 여섯 점 면을 가릴 수 있다. 목표 자세를 받아 움직이는 controller에 “여섯 점을 보여 줘”라는 말만 주면 어느 면을 위로 보낼지 결정할 관측이 부족하다.
- **기여.** REVEAL은 새 면을 보기 위해 물체를 어느 방향으로 얼마나 돌릴지 고르고, 목표 표식을 읽으면 그 면을 제시할 motor skill을 선택한다.
- **Novelty.** RGB를 보는 에이전트가 탐색 방향을 정하는 사이, 더 빠른 recurrent policy가 RGB-D 자세 추정치와 학습한 대기 중 제어를 이용해 물체를 손에 유지한다.
- **검증.** 모의 큐브에서 동일한 6회 호출 상한으로 현재 영상을 사용하면 32/40회, 첫 영상을 반복하면 9/40회 성공했다. 물리 Revo3의 네 물체에서는 완성 시스템이 70/80회, 가장 강한 비교군이 53/80회 성공했다.
- **한계.** 물체마다 별도 motor policy 가중치와 여섯 기준 자세를 준비한다. 표식이 많이 가려진 조건과 투명하거나 변형되는 물체에서의 탐색은 열린 문제다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

손에 쥔 주사위의 밑면을 보려면 주사위를 굴려야 한다. 손가락 하나를 옮기는 동작이 카메라에 보이는 면을 바꾸는 동시에 주사위를 받치던 접촉도 바꾼다. 여섯 점 면을 보여 달라는 요청을 받았는데 첫 화면에 네 점만 보인다고 하자. Depth로 손안의 주사위가 어느 자세인지 추정할 수 있어도 언어 지시에서 지목한 여섯 점을 지금 읽을 수 있는지는 따로 확인해야 한다. REVEAL은 에이전트에게 다음 관측을 만들 동작을 고르게 하고, 에이전트가 판단하는 동안 손이 물체를 놓치지 않도록 매 제어 시점에 관절 목표를 갱신한다. [§§3.1–3.3][formulation]

### 네 점이 보이는 첫 화면에서 여섯 점을 제시하기까지

Figure 1 아래에는 실물 주사위 영상과 그 위에 저자가 붙인 판단 표시가 있다. 첫 화면의 네 점을 본 에이전트가 *inspection*을 고르면, 이는 다른 면을 보려고 손안에서 주사위를 잠깐 돌리겠다는 뜻이다. 에이전트는 여섯 motor skill 중 하나와 10–90 control step의 실행 길이를 정한다. 그림에서 다음에 보이는 면은 한 점이고 다시 돌린 뒤 보이는 면은 세 점이다. 두 화면 모두 아직 탐색할 이유가 된다. 이어지는 판단에는 그때 찍은 RGB, 실제로 실행한 동작 이력, 측정한 skill별 자세 오차, 목표를 이미 선택했는지와 대기 중인 요청이 있는지가 들어간다. 앞서 제안했던 동작은 손이 실행했을 때 이력에 남는다. [Fig. 1][die] · [§3.3][agent]

주사위에서 네 점, 한 점, 세 점이 차례로 보이는 동안 에이전트는 계속 탐색하고, 여섯 점이 나타난 화면에서 그 면을 제시할 skill을 연결한다. 저자가 *target binding*이라고 부르는 이 결정은 눈앞의 표식과 특정 면을 위로 향하게 할 motor skill을 짝짓는 일이다. 명령이 받아들여지면 여섯 개의 미리 계산한 768차원 text embedding 중 해당 skill의 벡터를 꺼낸다. 새 skill이 채택되기 전까지는 직전 목표가 유효하다. 따라서 어느 면이 정답인지 결정하기 전에도 같은 인터페이스로 탐색 회전을 시킬 수 있다. 확보한 관측이 불충분하면 판단을 보류할 수 있고, 목표를 고른 뒤에는 새 화면으로 결과를 확인할 수도 있다. [§§3.2–3.3][skills] · [Fig. 3][sequence]

{% assign die = page.figures[1] %}{% include paper-figure.html figure=die lang="ko" %}

여섯 점을 읽으면 어느 면을 제시할지가 정해진다. 여기서 손이 마무리해야 할 것은 해당 면의 법선 주위 회전까지 포함한 전체 자세다. 여섯 점 면을 위로 둔 채 주사위를 수직축으로 90° 돌린 상황을 생각할 수 있다. 점은 그대로 보이지만 지정된 기준 자세와의 오차가 크면 실패다. 시뮬레이션의 큐브 종료 검사는 3 Hz로 동작한다. 목표가 선택됐고 대기 중인 요청과 진행 중인 탐색이 모두 끝났으며 측정한 회전 오차가 0.16 rad 이하여야 정지한다. 채점기는 여기서 선택한 표식–skill 연결이 실제 배치와 일치하는지, 정지 시점의 실제 전체 회전 오차가 기준 이내인지, 낙하가 있었는지를 판정한다. 실물의 종료 자세 채점은 15°까지 허용한다. [§3.1][formulation] · [§4.1][timing] · [§4.5][physical]

### 에이전트의 다음 응답을 기다리는 동안의 손 제어

손을 움직이는 motor student에는 선택한 skill embedding을 학습 가능한 projection으로 변환한 값, 관절 상태를 포함한 proprioception과 이력, 관측에서 얻은 물체 자세, 직전 recurrent state가 들어간다. 출력은 다음 control step에 쓸 관절별 목표다. 원래 student는 도달할 회전을 수로 나타낸 target quaternion을 입력받았다. 이 입력을 바꾸기 위해 저자들은 시뮬레이터의 정확한 물체 상태와 목표 자세를 볼 수 있는 teacher를 고정한 뒤 teacher의 동작을 정답으로 사용했다. 먼저 action MSE로 projection을 학습한다. 이어 DAgger 방식으로 recurrent policy도 조정하면서, goal quaternion을 뺀 정규화된 privileged state를 복원하는 decoder loss에 가중치 0.2를 준다. 이렇게 훈련한 손은 에이전트가 화면을 보고 고른 skill ID를 실행할 수 있다. 물체마다 가중치를 따로 학습하며 teacher와 복원용 decoder의 역할은 학습 단계에서 끝난다. [§3.2, 식 1–2][skills]

손가락이 물체를 가리는 순간에도 motor student는 자세 입력이 필요하다. ResNet-34가 물체를 분할한 RGB에서 영상 특징을 뽑는다. Depth로 측정한 물체 표면점 최대 1,024개에 대해, 각 점이 투영된 픽셀의 영상 특징과 관측 점군의 중심을 기준으로 표현한 3차원 위치 특징을 합친다. 점별 특징을 모아 카메라 좌표계에서 물체 중심과 bounding box 꼭짓점 여덟 개를 예측한다. 알려진 물체의 아홉 점 배치를 예측값에 맞추면 위치·회전과 함께 얼마나 잘 맞았는지를 나타내는 오차도 얻는다. Local controller에는 이 오차, 손 상태, student의 동작 제안과 recurrent state, 요청과 binding의 진행 상태가 들어간다. 추정기는 손가락이 일부를 가리거나 depth에 잡음과 누락이 생기는 모의 장면으로 학습했다. [§§3.4–3.5][pose]

저자의 실험에서 상위 모델의 응답에는 약 5초가 걸렸다. 요청을 보내는 시점에 손은 현재 자세와 명령을 대기의 기준으로 저장한다. Waiting actor는 이 기준과 경과 시간을 받고, 현재 관절 위치에서 student 목표까지 가는 변위의 어느 비율만큼 움직일지 정한다. Actor 출력이 0이면 이 비율은 0.15다. 여기에 정규화된 관절별로 최대 ±0.35의 보정값을 더한 뒤 허용 범위로 자른다. 응답이 도착하고 대기 중인 요청이 없으면 execution actor가 student의 원래 목표에 보정값을 더한다. Teacher는 대기할 때 요청 직전 기준을 유지하는 동작, 실행할 때 현재 목표로 향하는 동작을 각각 보여 준다. 두 actor는 teacher와의 명령 오차 제곱에 보정 크기 제곱의 0.01배를 더한 loss를 학습한다. 이 단계에서 student 가중치는 고정한다. 에이전트가 앞선 장면을 계산하는 동안에도 이 경로는 지금 손에서 읽은 상태로 관절 명령을 갱신한다. [§3.5, 식 5–8][control]

{% assign controller = page.figures[2] %}{% include paper-figure.html figure=controller lang="ko" %}

## 검증 결과

저자들은 Isaac Lab 3.0/Newton에서 Revo3를 모사해 물체를 손안에서 돌리는 과제를 평가하고, 물리 Revo3와 RealSense D405로 같은 종류의 제시 동작을 시험했다. 상위 에이전트에는 RGB가 들어가고, 완성 시스템 네 가지 모두 손 제어에는 RGB-D 기반 물체 자세를 사용한다. REVEAL은 논문에 gpt-6-astra로 표기된 원격 모델을 사용한다. 비교군 세 가지는 로컬 Qwen3-VL-4B-Instruct를 사용하고 첫 화면이 불충분하면 정해 둔 순서로 탐색한다. Rule은 규칙으로 목표를 고르고 Fine-tuned는 목표 벡터를 예측한다. Fine-tuned + local controller는 이 예측기에 대기·실행 중 제어를 더한 구성이다. 시뮬레이션에서는 모델을 호출한 뒤에도 물리가 진행된다. 큐브는 30 Hz로 최대 120초간 제어하고 한 시도에서 최대 여섯 번 에이전트를 부른다. 다른 물체는 20 Hz로 제어했다. 각 비교 안에서는 초기 물리 상태와 목표를 맞췄으며, 탐색 실험에서 원격 서비스 오류가 발생하면 짝을 이룬 양쪽 시도를 함께 제외했다. [§4.1][setup] · [§4.4][experiments]

| 실험 | 비교군과 평가 단위 | 결과 |
| --- | --- | --- |
| 모의 큐브, 추가 관측 기회 | 첫 호출에서 모든 동작을 계획하거나 새 영상·이력으로 다시 호출. 서비스 오류를 짝으로 제외한 뒤 39쌍 채점. | 6/39회와 33/39회 성공. 한 번만 부르면 첫 화면에 표식이 없음을 알아보고 판단을 보류하는 경우가 잦았다. [Table 3a][table3] |
| 모의 큐브, 영상 갱신 | 첫 영상 반복 또는 현재 RGB 제공. 별도의 40쌍에서 양쪽 모두 시도당 최대 6회 호출. | 9/40회와 32/40회 성공. 낙하는 각각 4·3회, 전체 호출은 98·112회였다. [Table 3b][table3] |
| 모의 큐브와 공, 탐색 동작 선택 | 여섯 skill을 미리 정한 순서대로 탐색하거나 매번 방향과 지속시간을 선택. 물체별 40쌍. | 큐브 31/40회와 38/40회, 공 29/40회와 37/40회 성공. 공의 낙하는 양쪽 모두 2회였다. [Table 3c–d][table3] |
| 모의 큐브, 응답 대기 중 제어 | 원래 student 동작, 고정 감속, 학습한 감속, 학습한 감속과 관절 보정. 조건별 3개 seed에 걸쳐 120회. | 순서대로 73·88·82·104회 성공했다. 응답 대기 중 낙하는 24·13·7·5회였다. [Table 2][table2] |
| 물리 Revo3, 목표 자세 제시 | 큐브·주사위·공·오리 각각 20회씩 네 시스템을 평가. 물체별 motor policy, RGB-D 자세 추정, skill 목록, 종료 규칙을 공유. | Rule 32/80회, Fine-tuned 53/80회, Fine-tuned + local controller 50/80회, REVEAL 70/80회 성공. [Table 5][table5] |

탐색한 뒤 **무엇을 새로 볼 수 있게 되었는가**를 확인하려면 표의 두 번째 비교가 적합하다. 두 조건에서 6회 호출 상한, 수치 피드백, 실행 이력과 local controller를 같게 두었을 때, 모의 큐브 40쌍에서 현재 영상을 준 쪽은 32회, 첫 영상을 반복한 쪽은 9회 성공했다. 성공률 차이는 57.5%p다. 호출 상한은 같았지만 각 시도가 종료될 때까지 실제 사용한 호출 횟수는 달랐다. 저자들은 첫 영상만 다시 본 조건에서 뒤늦게 올바른 표식–skill 연결을 새로 찾은 사례가 없었다고 보고한다. 이미 본 픽셀을 다시 해석할 기회와 손이 움직여 드러난 면을 읽을 기회의 차이를 여기서 볼 수 있다. 첫 호출만 허용한 비교는 피드백을 받아 결정할 기회 자체도 바꾸며, 별도로 구성한 짝을 사용했다. [§4.4, Table 3][experiments]

다음은 새 영상을 사용하는 양쪽 조건에서 탐색 **동작을 누가 고르는가**라는 질문이다. 두 조건 모두 에이전트가 더 볼지, 표식을 특정할지, 결정을 보류할지를 고를 수 있다. 고정 탐색은 둘러보는 방향과 시간을 미리 정해 두고, 적응 탐색은 이를 관측마다 다시 고른다. 공에서는 같은 짝 중 적응 탐색만 성공한 것이 8쌍이었고 고정 탐색만 성공한 경우는 없었다. 전체 호출은 125회에서 106회로 줄었고 양측 정확 McNemar 검정의 p는 0.0078이었다. 낙하 횟수가 같은 점을 함께 보면 차이는 표식을 찾는 단계에 집중된다. 큐브에서는 적응 탐색의 성공이 7회 더 많았지만 40쌍으로는 통계적 차이를 확정하지 못했다. Table 3의 각 비교는 독립된 시도 집합을 사용한다. 따라서 큐브 적응 탐색의 38/40과 현재 영상 비교의 32/40을 빼서 탐색 방향 선택만의 추가 효과를 구할 수 없다. [§4.4][experiments] · [저자 공개 자료의 공 쌍별 결과][ball]

대기 중에 떨어뜨린 횟수만 보면 감속을 학습하는 편이 좋아 보인다. 실제로 고정 감속과 비교해 학습 감속은 대기 중 낙하를 13회에서 7회로 줄였다. 그러나 답을 받은 뒤 실행 도중의 낙하는 8회에서 14회로 늘고, 최종 성공도 88/120회에서 82/120회로 내려갔다. 여기에 관절별 보정을 더하면 속도뿐 아니라 손가락이 움직이는 방향도 바꿀 수 있다. 이때 실행 중 낙하는 4회, 최종 성공은 104/120회였다. 네 조건 모두 응답 이후의 controller는 같다. 같은 controller로 재개하더라도 대기를 마쳤을 때의 파지가 달라지면 뒤에서 낙하할 수 있다는 것을 실패 시점별 집계가 보여 준다. [§4.3, Table 2][table2]

여섯 모의 물체 전체에서는 여섯 기준 자세를 유지한 채 각 skill로 회전하면 어느 표식이 나타나는지를 바꿨다. 물체마다 같은 가중치를 준 평균 성공률은 기존 배치에서 REVEAL 70.4%, 가장 강한 Fine-tuned 44.2%였다. 변경한 배치에서는 REVEAL 65.8%였고 가장 강한 비교군은 Rule 25.4%로 바뀌었다. 별도의 큐브 40개 상태 실험에서는 조명과 자세 추정기의 입력을 고정한 채 에이전트에게 보이는 글자만 바꿨다. 글자를 모두 숨기자 REVEAL과 Rule은 0회, Fine-tuned는 3회 성공했다. 별도의 지시문 실험에서는 가중치와 표식 배치를 고정하고 영어·중국어 각각에서 원래 문구와 바꿔 쓴 문구를 시험했다. 오리와 고슴도치에서는 Holm 보정 후에도 모든 문구에서 REVEAL이 Fine-tuned를 앞섰다. 큐브에서는 두 방법의 차이가 통계적으로 분명하지 않았고, 바꿔 쓴 중국어 지시문에서는 Fine-tuned의 성공률이 더 높았다. [§4.2][mappings] · [Fig. 4][mappingfig] · [Table 1][language]

{% assign mapping = page.figures[3] %}{% include paper-figure.html figure=mapping lang="ko" %}

물리 Revo3에서 REVEAL은 큐브 18/20회, 주사위 18/20회, 공 19/20회, 오리 15/20회 성공했다. 전체에서 가장 강한 Qwen3-VL-4B-Instruct 기반 Fine-tuned는 같은 순서로 15·14·13·11회였다. 전체 80회에서 17회를 더 성공해 21.25%p 앞섰다. 이 비교에서는 상위 모델, 목표 선택 방법, 탐색 동작을 정하는 방법이 함께 달라진다. 실물에서 이 격차 중 새 영상만의 몫을 알아보려면 영상만 바꾼 대조군이 더 필요하다. 실물 채점에서는 손이 스스로 멈춘 뒤 multi-view FoundationPose로 얻은 기준 자세와 대조했다. 별도의 큐브 자세 추정 평가에서는 모의 영상 6,144장에서 위치 10 mm·회전 10° 기준의 pose recall이 depth를 더하자 37.53%에서 64.73%로 올랐다. 실물 영상 1,000장에도 위치와 회전의 같은 기준을 함께 적용했다. 두 기준을 만족한 frame의 비율인 pose recall은 RGB-D 87.3%, RGB-only 40.7%였다. 여기서 한 표본은 영상 한 장이고, 실물 제시의 70/80에서 한 표본은 잡은 물체를 회전시켜 정지할 때까지의 한 시도다. [§4.5, Tables 4–5][physical] · [실물 채점 절차][robot]

## 추가 분석

손이 실제로 수행한 동작을 남기고 다음 영상을 요청하는 설계는 다른 active perception 과제에도 적용할 수 있다. 같은 동작 이력을 제공하면서 첫 영상을 재생해 보면, 손을 움직여 볼 수 있게 된 표식이 다음 결정에 얼마나 기여했는지 검증할 수 있다. [§§3.3, 4.4][experiments]

**한계(저자).** 물체의 절반가량이 가려지면 pose tracking과 제어 성능이 저하되며, 표식 자체는 읽을 수 있어야 한다. 투명·반사·변형 물체는 검증하지 않았고, 저자들은 낙하를 줄일 후속 수단으로 tactile feedback을 제시한다. [§5][limits]

**확인 제안.** 물리 Revo3에서도 초기 자세·호출 상한·D405 기반 motor feedback을 맞춰 현재 영상을 주는 조건과 첫 영상을 반복하는 조건을 비교할 수 있다. 올바른 binding이 처음 생긴 시점과 모델 응답 전후의 낙하를 따로 집계하면, 새 면이 읽혀서 얻은 이득과 파지를 유지해서 얻은 이득을 구분할 수 있다.

[formulation]: https://arxiv.org/html/2612.16866v1#S3.SS1
[skills]: https://arxiv.org/html/2612.16866v1#S3.SS2
[agent]: https://arxiv.org/html/2612.16866v1#S3.SS3
[pose]: https://arxiv.org/html/2612.16866v1#S3.SS4
[control]: https://arxiv.org/html/2612.16866v1#S3.SS5
[die]: https://arxiv.org/html/2612.16866v1#S0.F1
[sequence]: https://arxiv.org/html/2612.16866v1#S3.F3
[setup]: https://arxiv.org/html/2612.16866v1#S4.SS1
[timing]: https://arxiv.org/html/2612.16866v1#S4.SS1.SSS0.Px3
[experiments]: https://arxiv.org/html/2612.16866v1#S4.SS4
[mappings]: https://arxiv.org/html/2612.16866v1#S4.SS2
[mappingfig]: https://arxiv.org/html/2612.16866v1#S4.F4
[language]: https://arxiv.org/html/2612.16866v1#S4.T1
[table2]: https://arxiv.org/html/2612.16866v1#S4.T2
[table3]: https://arxiv.org/html/2612.16866v1#S4.T3
[table5]: https://arxiv.org/html/2612.16866v1#S4.T5
[physical]: https://arxiv.org/html/2612.16866v1#S4.SS5
[robot]: https://reveal-inhand.github.io/#robot
[ball]: https://reveal-inhand.github.io/#fn2
[limits]: https://arxiv.org/html/2612.16866v1#S5.SS0.SSS0.Px1

### 관련 논문

- [ViTacDex가 카메라에서 물체가 사라질 때 촉각을 활용하는 방법](/paper/p/2612.12760/)
- [REUSE가 물체의 용도에 맞춰 다시 잡는 시점](/paper/p/2612.16579/)
