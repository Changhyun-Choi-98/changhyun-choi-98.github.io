---
layout: paper-brief
nav_exclude: true
section: paper
title: "CRANE: Training-Free Robot Manipulation with a VLM Agent, One Wrist Camera, and One Demonstration per Object"
description: "CRANE marks the target before a grasp blocks its wrist camera. What did two SO-101 arms need to achieve 120 successes in 150 trials without fine-tuning?"
paper_id: "arxiv:2612.42946"
permalink: /paper/p/2612.42946/
comment_id: paper-2612.42946
date: 2026-12-29
published_on: 2026-12-26
language: en
comments: true
authors: ["Sunny Raj", "Sumit Kumar Jha"]
affiliations: ["Oakland University", "University of Florida"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42946v1
aliases: ["CRANE", "VLA-REPLICA", "SO-101", "Qwen4-35B-A3B"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42946v1
  - label: Code and setup
    url: https://github.com/sunnyraj10411/CRANE
summary: "CRANE saves the destination pose before the object blocks its only camera, then replays a demonstrated motion to place it. Two SO-101 arms split the ten tasks and succeeded in 120 of 150 trials, with median trial times ranging from 4 to 15 minutes."
summary_ko: "CRANE은 물체가 손목 카메라를 가리기 전에 내려놓을 위치에서 gripper pose를 저장해 두고, 물체를 잡은 뒤 그곳으로 돌아가 시연한 동작을 재생한다. SO-101 두 대가 10개 과제를 나눠 맡아 150회 중 120회 성공했고, 과제별 시행 시간의 중앙값은 4~15분이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.method, contribution.system, artifact.controller, goal.sample-efficiency, goal.generalization, release.open-code]
featured_tags: [system.rua, cameraview.wrist-camera, exposure.one-shot, trainstage.training-free, evalenv.real-robot]
conditions:
  - label: "SO-101 setup · hand-guided workspace map and one robot demonstration per object"
    source: "Table 1, §§3.2–3.3, 3.6, Figs. 3–4, Table 2"
    tags: [methodrole.proposed-method, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, collectionmethod.kinesthetic-teaching, datasource.robot-demonstrations, dataunit.frame, dataunit.trajectory, frame.robot-base-frame, trainstage.training-free, exposure.one-shot, agent.skill-library, scenario.tabletop]
    sensors:
      - [modality.proprioception, origin.measured, stage.data-collection, use.reference-measurement]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection, use.reference-measurement]
  - label: "CRANE · survey, visual servoing and grasp check with Qwen4-35B-A3B"
    source: "Fig. 2, §§3.5–3.9, Eqs. 2–3, §4.1, Fig. 6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, adapt.frozen-backbone, backbone.mixture-of-experts, trainstage.training-free, role.planner, role.verifier, agent.tool-use, agent.subgoal-planning, agent.self-verification, agent.failure-recovery, agent.skill-library, modality.language, action.discrete-skill, action.cartesian-delta, frame.end-effector-frame, frame.robot-base-frame, execution.closed-loop, scenario.multi-stage, object.partial-observability, evalenv.real-robot]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, use.planner-input, stage.inference-only]
  - label: "CRANE · local 6-bit Qwen4-35B-A3B inference with llama.cpp"
    source: "§4.1, VLM and hardware, local configuration only"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, acceleration.quantization, metric.memory-footprint]
  - label: "SO-101 · demonstrated transport and placement without visual correction, joint tracking and load checks active"
    source: "§3.4, Table 2, §§3.7, 3.9, Fig. 6 and §5"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, role.controller, action.joint-position, action.gripper-command, control.position-control, execution.open-loop, object.occlusion, task.pick-and-place, scenario.tabletop]
    sensors:
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Brown SO-101 · seven VLA-REPLICA tasks, 15 trials each, including timed bread trials"
    source: "§§4.1–4.4, Tables 3, 5–6, §5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, exposure.in-distribution, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.grasping, task.pick-and-place, task.wiping, task.tool-use, task.button-pressing, object.articulated-object, object.rigid-object, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "White SO-101 · two bowl tasks and towel folding, 15 trials each at the first site"
    source: "§§3.10, 4.3–4.4, Tables 5–6 and §5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, exposure.in-distribution, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.grasping, task.pick-and-place, task.folding, object.deformable-object, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Published VLA-REPLICA baselines · fine-tuned VLAs, 50 teleoperated demonstrations per task"
    source: "§§1–2, 4.3, Tables 4–5, §5 and reference 9"
    tags: [methodrole.baseline, evalenv.real-robot, family.vla, modelname.pi0, modelname.pi0-5, modelname.gr00t, trainstage.fine-tuning, collectionmethod.teleoperation, exposure.in-distribution, evalcoverage.multi-task-evaluation, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, task.wiping, task.folding, task.button-pressing, metric.success-rate]
  - label: "Published VLA-REPLICA baseline · ACT"
    source: "Tables 4–5, ACT column and reference 9"
    tags: [methodrole.baseline, evalenv.real-robot, modelname.act, exposure.in-distribution, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "White SO-101 · seven shared tasks at the first site, five hand-placed trials per task after unit-specific setup"
    source: "Fig. 3, §3.10, §4.4 and Table 6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, robust.visual-shift, task.grasping, task.pick-and-place, task.wiping, task.tool-use, task.button-pressing, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "White SO-101 · kitchen counter, same recordings as the first site, five trials on each of ten tasks"
    source: "§4.5, Fig. 7 and Table 7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, robust.visual-shift, unseen.unseen-scene, task.grasping, task.pick-and-place, task.wiping, task.tool-use, task.button-pressing, task.folding, object.deformable-object, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
figures:
  - image: /paper/p/2612.42946/images/crane-loop.png
    alt:
      en: "A workspace map and demonstration images feed the VLM and the code controlling the SO-101."
      ko: "SO-101을 제어하는 코드와 VLM에 작업 영역 지도와 시연 영상이 전달되는 구조."
    caption:
      en: "Follow the blue arrow carrying one JSON action, then the purple arrow returning a wrist image and the result. The dashed line at the top takes the workspace limits straight to the motion code. The experiments use Qwen."
      ko: "파란 화살표로 JSON 명령 하나가 나가고 보라색 화살표로 손목 영상과 실행 결과가 돌아온다. 위쪽 점선은 동작 범위를 제어 코드에 직접 전달한다. 실험에 쓴 모델은 Qwen이다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.42946v1#page=3
  - image: /paper/p/2612.42946/images/block-stack.png
    alt:
      en: "Ten wrist images from a 35-step run show the green support, the red block in the jaws and the finished stack."
      ko: "35단계 중 손목 영상 열 장에 초록색 받침 블록과 gripper에 잡힌 빨간 블록, 두 블록을 포갠 결과가 보인다."
    caption:
      en: "Compare steps 9 and 34. The cyan box locates the support while the hand is empty. The magenta box checks where the held block sits when the support is out of view. Each label gives the pose at the time of the image."
      ko: "9단계의 하늘색 상자는 빈 gripper로 본 받침 위치를, 34단계의 자홍색 상자는 받침이 가려진 뒤 잡은 블록이 보여야 할 자리를 나타낸다. 괄호 안 숫자는 각 영상을 찍을 때의 pose다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.42946v1#page=13
  - image: /paper/p/2612.42946/images/so101-maps.png
    alt:
      en: "Two SO-101 units with different camera mounts above their respective grids of recorded floor heights."
      ko: "카메라 고정 방식이 다른 SO-101 두 대와 각 로봇으로 기록한 격자별 바닥 높이."
    caption:
      en: "Each square spans 3 cm. Read each map against its own height scale. Blank cells exclude the jaw tips, red outlines mark gaps filled from adjacent cells, and orange outlines mark interpolation on the white unit."
      ko: "한 칸의 변은 3 cm다. 두 지도의 높이 눈금이 서로 다르다. 빈칸에는 gripper 끝이 진입할 수 없고, 빨간 테두리는 이웃 칸으로 채운 곳이다. 흰색 팔 지도에서 주황색 테두리는 보간한 곳이다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.42946v1#page=7
---

## At a Glance

- **Problem.** The moment a wrist camera gets a good look at a block in the gripper, the block hides the spot where it should land.
- **Contribution.** CRANE finds that spot first. One demonstration per object supplies a reference view and the parameters of a motion the robot can replay.
- **Novelty.** A frozen vision-language model (VLM) outlines the object. The controller measures how that outline moves after a small step and uses the result to steer an uncalibrated camera.
- **Evidence.** Across ten real SO-101 tasks, CRANE succeeded in 120 of 150 trials. The best published VLA-REPLICA policy averaged 53%. On towel folding, two policies reached 100% against CRANE’s 80%.
- **Limitation.** The comparison spans laboratories and scoring rules. CRANE takes minutes per trial and loses visual feedback during transport.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why visit the green block first?

The instruction is to put the red block on the green one, return to rest and leave the result alone. Look at step 34 of the run below. Red fills most of the wrist image. That picture can answer “Did the gripper pick up the block?” The same picture gives the arm little help finding the green block. CRANE has to get both answers from one camera, at different times. [Table 3](https://arxiv.org/pdf/2612.42946v1#page=12) · [§4.2](https://arxiv.org/pdf/2612.42946v1#page=13)

{% assign stack = page.figures[1] %}
{% include paper-figure.html figure=stack lang="en" %}

Two records make this possible. The first tells the arm how far down it can go. With the motors limp, a person guides the jaws over the table for about ten minutes, touching the work surface and passing high over obstacles. Forward kinematics turns each set of joint readings into a jaw-tip position. A 3 cm square with at least two samples gets the lowest recorded height in that square as its floor. The default rule fills a small hole with the highest neighboring floor if at least three of eight neighbors have records. An ordinary move must clear the local floor by 3 cm. The final grasp descent can reach the floor. [Table 1 and §3.3](https://arxiv.org/pdf/2612.42946v1#page=5) · [Eq. 1](https://arxiv.org/pdf/2612.42946v1#page=6)

The second record tells the arm when to start a particular motion. For each object it keeps a wrist picture just before the action, a box around the object and parameters such as how far forward the jaws travel before closing. The robot performs most demonstrations itself while a person positions the object or holds the tool. At run time, the same box appears on the live image. Matching its center gives lateral alignment. Matching apparent size helps judge distance on the recorded surface. This works while the camera stays fixed relative to the gripper. A new motion such as opening a hinged door needs its own action code. [§3.6](https://arxiv.org/pdf/2612.42946v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.42946v1#page=9) · [§5](https://arxiv.org/pdf/2612.42946v1#page=18)

At the start of a trial the arm sweeps the workspace and records servo positions with the video. The VLM sees 24 views spaced along the path, labeled with position and tilt. It assigns roles to the objects and selects the clearest view of each. The estimated object coordinates can be rough. The robot can put the object back in view simply by returning to the joint pose that produced the selected frame. [§3.5](https://arxiv.org/pdf/2612.42946v1#page=6) · [Survey and references](https://arxiv.org/pdf/2612.42946v1#page=8)

### From an outline to a motion in centimeters

After the survey, each step calls the same pretrained model, Qwen4-35B-A3B, once. The model gets the instruction, 512-pixel-wide images including the live and demonstration views, the gripper pose and hold status, and a history of actions and refusals. Its JSON reply gives an outline as a box in fractions of image width and height, and one action with arguments. The model supplies no joint angles. The controller estimates how the image responds to movement. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=9) · [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12)

Suppose the block appears to the left of the target box. How should the arm move to shift the image right? The first `centre` makes a small test move along one axis if the answer is unknown. The controller compares the outlines before and after motion. Each row of a 2 × 2 matrix X estimates the horizontal and vertical image shift per centimeter along one of two gripper axes. With e the desired image shift, the controller initially solves Xᵀv = 0.7e and caps the length of the correction v at 2 cm. [§3.8](https://arxiv.org/pdf/2612.42946v1#page=10) · [Eq. 2](https://arxiv.org/pdf/2612.42946v1#page=11)

After moving by v, subtract the predicted shift Xᵀv from the observed shift Δ. Call that residual r. The Broyden update adds v rᵀ / (vᵀv) to X. This corrects the response along the direction just tested and leaves the response perpendicular to it alone. The controller discards an update that makes the matrix ill-conditioned. If centering error grows, it halves the gain down to a quarter of its initial value. The VLM also sees a table of measured shifts for single-axis moves. [Eq. 3](https://arxiv.org/pdf/2612.42946v1#page=11)

### What happened during the missing steps?

**Steps 1–10.** The arm brings the green support into the cyan box. At step 9, `mark_place` saves the gripper pose. The image label reads +65° around the base, 22 cm out and 10 cm above the table. Step 10 requests `go_seen 13`, the pose for survey frame 13. That explains why the request to go to red still appears below a picture of green. Step 11 shows what the arm saw after the move. [Fig. 6](https://arxiv.org/pdf/2612.42946v1#page=13)

**Steps 11–32.** The controller refused the centering requests between steps 12 and 18, so the arm stayed still. The VLM then chose another move. The paper omits the exact reason for refusal and the command that got the arm moving again. It shows an approach at step 21 and another centering request at step 28. In general, the controller requires approximate centering before approach. A grasp requires a center error within 25% of the box size and a closing point no farther ahead than the demonstrated distance plus 0.5 cm. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=10) · [§4.2](https://arxiv.org/pdf/2612.42946v1#page=13)

Each request also passes a route check. The motion code checks waypoints every 5 mm against the workspace, the inverse kinematics solution and joint limits. If all routes fail, the model gets a reason and another decision. During motion, commands run at 30 Hz and the controller monitors tracking errors and joint loads. Those checks cover the jaw-tip path. The protruding wrist camera can still leave the recorded region. [§3.4](https://arxiv.org/pdf/2612.42946v1#page=6) · [§5](https://arxiv.org/pdf/2612.42946v1#page=17)

**Steps 33–35.** For a block, the pick routine advances until the recorded closing point or earlier contact, closes the jaws, backs out 3 cm and lifts 6 cm. After the grasp at step 33 the next reply must confirm whether the block is visible between the jaws. A soft piece of bread or a thin bowl rim can leave nearly the same opening as an empty grasp. This is why the controller waits for that image check. [Table 2](https://arxiv.org/pdf/2612.42946v1#page=9) · [Grasp check](https://arxiv.org/pdf/2612.42946v1#page=10)

At step 34 the VLM confirms the hold and calls `place`. The arm carries the block at half speed to the saved pose and releases it at the demonstrated height without visual correction. At step 35 the VLM sees the stack and calls `done`. A successful finish is refused while the object is still held. A run can also exhaust its allowance of 150 calls, ten grasp attempts, ten placement attempts or two surveys. The stack still has to pass the human scoring rule. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=10) · [§3.9](https://arxiv.org/pdf/2612.42946v1#page=11) · [Fig. 6](https://arxiv.org/pdf/2612.42946v1#page=13)

## Evidence

### Which robot produced the 120 successes?

The main comparison uses VLA-REPLICA’s ten in-distribution tasks, with five scenes and three rounds per task. The protocol includes returning home. The authors repeated trials interrupted by robot or server faults. They compare against published results from another lab, where policies were fine-tuned on 50 teleoperated demonstrations per task. CRANE counts demonstrations by object. Putting bread on a plate takes two, one for the bread and one for the plate. [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12) · [§4.3](https://arxiv.org/pdf/2612.42946v1#page=13)

The brown SO-101 could not close its jaws far enough for the bowl rim or thin cloth. The team used the white arm for both bowl tasks and towel folding. The last column below gives the highest published score on each task. The overall row uses the single policy with the highest mean. [Table 5](https://arxiv.org/pdf/2612.42946v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.42946v1#page=15)

| Real SO-101 task | CRANE unit | Successes | Best published success rate |
| --- | --- | ---: | --- |
| Bread on plate | Brown | 15/15 | MolmoAct2 93% |
| Bowl on coaster | White | 14/15 | π₀.₅ and GR00T 87% |
| Stack blocks | Brown | 10/15 | π₀.₅ 33% |
| Blocks into box | Brown | 11/15 | π₀.₅ 47% |
| Fold towel | White | 12/15 | π₀.₅ and GR00T 100% |
| Open oven | Brown | 13/15 | π₀.₅ 53% |
| Erase whiteboard | Brown | 14/15 | MolmoAct2 53% |
| Shake pepper | Brown | 9/15 | π₀.₅ 33% |
| Lift bowl | White | 12/15 | π₀.₅ 40% |
| Press button | Brown | 10/15 | π₀.₅ 27% |
| All ten tasks | Both | 120/150 (80%) | π₀.₅ 53% |

The reported averages differ by 27 percentage points. Several scoring changes matter. The top block had to stay up until the evaluator removed it, longer than the benchmark’s roughly two seconds. The pepper bottle could stay in the gripper on the way home, whereas the benchmark requires setting it down to the left of the plate. Wiping required two strokes and some actual erasure, but putting the eraser down beside the board was optional. One of the 13 successful oven runs was stopped by hand while the door was open. [§4.4](https://arxiv.org/pdf/2612.42946v1#page=15)

Towel folding reverses the ranking by 20 percentage points. In two failures the fold came out wrong. In the third the gripper went to the wrong place. CRANE used a green towel where the benchmark used pink and yellow. A single evaluator ran and scored the trials, and the authors refined the harness and some instructions during testing without rerunning all tasks with a fixed final version. The study leaves the contribution of visual feedback during folding unresolved. [§4.3](https://arxiv.org/pdf/2612.42946v1#page=13) · [Towel failures](https://arxiv.org/pdf/2612.42946v1#page=16) · [Evaluation limits](https://arxiv.org/pdf/2612.42946v1#page=18)

### What changed with the arm and with the table?

{% assign units = page.figures[2] %}
{% include paper-figure.html figure=units lang="en" %}

The white arm has 12 V servos and a wider camera view at a different angle. The brown arm has 7.4 V servos. The team kept the VLM, prompts and code, then set up the second arm’s servo calibration, poses, workspace, sweep plan and demonstrations afresh. Moving the white arm to a kitchen counter was cheaper. The base still sat on the work surface and the free area was larger, so even the workspace recording could travel with it. [§3.10](https://arxiv.org/pdf/2612.42946v1#page=11) · [§4.5](https://arxiv.org/pdf/2612.42946v1#page=16)

| Test | First condition | Second condition | What changed |
| --- | --- | --- | --- |
| Seven shared tasks, first site | Brown 82/105 | White 27/35 | Fifteen trials per task at benchmark positions versus five hand-placed trials. [Table 6](https://arxiv.org/pdf/2612.42946v1#page=15) |
| Ten tasks, white arm | First site 65/80 | Kitchen 41/50 | Five or fifteen trials per task at the first site, five each in the kitchen. [Table 7](https://arxiv.org/pdf/2612.42946v1#page=17) |

The two bowl tasks and towel folding contribute the same 38 successes in 45 trials to both totals. Adding those trials to the brown arm’s 82/105 gives 120/150 in the main comparison. Adding them to the white arm’s 27/35 gives 65/80 at the first site. By my calculation, those three tasks carry 45 of 80 trials at the first site and 15 of 50 in the kitchen. Similar overall rates therefore combine different task weights.

On stacking alone, the white arm went from 3/5 to 2/5. At the first site one floor cell was recorded too high and another stack toppled. In the kitchen one stack toppled and two runs exhausted the call budget. The authors suspect the speckled surface made the blocks hard to find, an explanation they left untested. [§4.4](https://arxiv.org/pdf/2612.42946v1#page=15) · [§4.5](https://arxiv.org/pdf/2612.42946v1#page=16)

That budget has a time cost. On the brown arm’s 15 bread trials, the medians were 24 calls and 10.6 minutes per trial. The authors’ estimate of about 28 seconds per call includes arm motion. Across tasks, median trial time ranged from 4 to 15 minutes. The controller issues motor commands at 30 Hz within each of those much slower decisions. [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12)

## Further Analysis

When planning a pick, I would follow CRANE’s example and list the measurements that will become impossible as soon as the gripper closes.

**Limitation (authors).** Marking the support early solves the visibility problem only while the relative geometry holds, and a block can shift in the jaws during transport. [§5](https://arxiv.org/pdf/2612.42946v1#page=17)

**Proposed check.** Use the same arm and paired layouts, filming every run from the side but allowing only one group a single visual correction before release. Compare how often blocks shift in transit, how many stacks stand until removal and how much time the correction adds.

### Related Papers

- [How ALK maps one demonstration to a new pose using two marks and RGB-D geometry](/paper/p/2612.41192/)
- [How VSAP keeps tracking moving targets at 20 Hz after an agent chooses the image features](/paper/p/2612.36946/)
- [How AALS-1T tests a demonstrated wrist pose one stroke at a time in simulation](/paper/p/2612.35284/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손목 카메라만 쓰면 집은 블록이 시야를 가려 내려놓을 자리를 찾기 어렵다.
- **기여.** CRANE은 내려놓을 자리를 먼저 찾는다. 물체마다 시연 한 번으로 기준 영상과 동작을 재생할 때 필요한 값을 얻는다.
- **Novelty.** 가중치를 고정한 vision-language model(VLM)이 영상 속 물체의 윤곽을 상자로 표시한다. 제어기는 gripper를 조금 움직여 상자가 얼마나 옮겨 가는지 측정하고, 그 값으로 카메라 보정 없이 위치를 맞춘다.
- **검증.** 실제 SO-101으로 10개 과제를 수행해 150회 중 120회 성공했다. VLA-REPLICA에서 평균이 가장 높았던 policy는 53%를 기록했다. 수건 접기에서는 두 policy가 100%, CRANE이 80%였다.
- **한계.** 두 연구실의 장비와 채점 기준이 일부 다르다. CRANE은 한 번 실행하는 데 몇 분이 걸리고 물체를 옮기는 동안 영상으로 움직임을 보정하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 빨간 블록을 옮기는데 왜 초록 블록부터 찾아갈까?

지시는 빨간 블록을 초록 블록 위에 올리고, 다시 시도하지 말고 팔을 원위치로 돌려놓으라는 것이다. 아래 실행 기록에서 34단계를 먼저 보자. 화면을 거의 채운 빨간색을 보면 블록을 집었는지는 알 수 있다. 이제 그 블록을 어디에 내려놓아야 할까? 같은 화면에서는 초록 블록이 잘 보이지 않는다. CRANE은 카메라 한 대로 두 질문에 답하기 위해 관찰하는 시점을 나눈다. [Table 3](https://arxiv.org/pdf/2612.42946v1#page=12) · [§4.2](https://arxiv.org/pdf/2612.42946v1#page=13)

{% assign stack = page.figures[1] %}
{% include paper-figure.html figure=stack lang="ko" %}

준비할 기록은 두 가지다. 첫째는 gripper 끝을 어디까지 내릴 수 있는지 알려 주는 지도다. 모터에 힘을 빼고 사람이 약 10분간 팔을 손으로 움직인다. 물체를 집을 자리에서는 gripper 끝으로 작업대를 짚고 장애물 위에서는 높이 지나간다. 각 시점의 관절각을 forward kinematics로 계산하면 gripper 끝의 위치가 나온다. 작업대를 한 변이 3 cm인 격자로 나누고 두 점 이상 기록된 칸은 가장 낮은 높이를 바닥으로 삼는다. 기본 설정에서는 주변 여덟 칸 중 세 칸 이상에 기록이 있으면 그중 가장 높은 바닥값으로 빈칸을 채운다. 평소에는 바닥에서 3 cm 이상 띄우고, 물체를 잡으려고 마지막으로 내려갈 때만 바닥까지 허용한다. [Table 1·§3.3](https://arxiv.org/pdf/2612.42946v1#page=5) · [Eq. 1](https://arxiv.org/pdf/2612.42946v1#page=6)

둘째는 어떤 모습이 보일 때 동작을 시작할지 정하는 시연 기록이다. 물체별로 동작 직전의 손목 영상, 물체를 둘러싼 목표 상자, gripper를 닫기 전에 전진할 거리 같은 값을 저장한다. 대부분의 시연에서 사람은 물체를 놓거나 도구를 쥐고 있고 로봇이 동작을 수행한다. 실행할 때는 같은 상자를 실시간 영상 위에 그린다. 물체와 상자의 중심을 맞춰 옆으로 치우친 정도를 줄이고, 화면에서 차지하는 크기를 비교해 작업대 위 물체까지의 거리를 가늠한다. 이때 카메라와 gripper 사이의 상대 위치는 유지돼야 한다. 경첩을 따라 문을 여는 것처럼 새로운 종류의 동작을 추가하려면 그 동작을 구현한 코드가 필요하다. [§3.6](https://arxiv.org/pdf/2612.42946v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.42946v1#page=9) · [§5](https://arxiv.org/pdf/2612.42946v1#page=18)

매 시행을 시작할 때 팔이 작업 영역을 훑으며 영상과 해당 시점의 서보 위치를 함께 기록한다. VLM은 이동 경로를 따라 고르게 뽑은 24장과 각 장면에서 gripper의 위치와 기울기를 받는다. 물체별로 역할을 정하고 각각 가장 잘 보이는 장면을 고른다. 여기서 물체 좌표가 조금 부정확해도 괜찮다. 그 장면을 찍었던 관절 자세로 돌아가면 물체가 다시 화면에 들어오기 때문이다. [§3.5](https://arxiv.org/pdf/2612.42946v1#page=6) · [시점 선택과 복귀](https://arxiv.org/pdf/2612.42946v1#page=8)

### 영상 속 상자를 보고 몇 cm 움직일지 정하는 법

작업대를 훑은 뒤에는 단계마다 사전 학습된 Qwen4-35B-A3B를 한 번 호출한다. 지시문과 함께 현재 영상과 시연 영상을 가로 512픽셀로 보내고, gripper pose와 물체를 쥐고 있는지 여부, 이전 명령과 거부 사유도 알려 준다. 답은 JSON 하나다. 화면의 너비와 높이를 기준으로 물체를 둘러싼 상자의 좌표를 비율로 표시하고, 실행할 동작 하나와 그 인수를 돌려준다. 모델이 관절각을 지정하지는 않는다. 팔의 움직임에 따라 화면 속 물체가 얼마나 이동하는지는 제어기가 추정한다. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=9) · [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12)

예를 들어 블록이 목표 상자 왼쪽에 보인다고 하자. 화면에서 블록을 오른쪽으로 보내려면 팔을 어느 방향으로 움직여야 할까? 아직 이 관계를 모르면 첫 `centre` 명령에서 한 축을 따라 조금 움직여 본다. 제어기는 움직이기 전후에 VLM이 그린 상자의 위치를 비교한다. 2 × 2 행렬 X의 각 행은 gripper에 고정된 두 축 중 한 축을 따라 1 cm 움직일 때 예상되는 영상 속 가로·세로 변위다. 물체 중심을 목표 상자 중심에 맞추는 데 필요한 영상 변위를 e라고 두고 처음에는 Xᵀv = 0.7e를 풀어 이동량 v를 구한다. 한 번에 움직일 거리는 2 cm로 제한한다. [§3.8](https://arxiv.org/pdf/2612.42946v1#page=10) · [Eq. 2](https://arxiv.org/pdf/2612.42946v1#page=11)

v만큼 움직인 뒤 실제로 관찰한 변위 Δ에서 예측한 변위 Xᵀv를 빼면 오차 r이 나온다. Broyden update는 X에 v rᵀ / (vᵀv)를 더한다. 방금 시험한 방향의 예측을 고치면서 그에 수직인 방향의 예측은 그대로 둔다. 갱신한 행렬로 이동량을 계산할 때 작은 관측 오차가 지나치게 커질 수 있으면 갱신을 취소한다. 중심 간 오차가 오히려 커지면 gain을 절반으로 줄이고, 처음 값의 4분의 1 아래로는 내리지 않는다. 한 축씩 움직이며 측정한 결과는 표로 정리해 VLM에도 보여 준다. [Eq. 3](https://arxiv.org/pdf/2612.42946v1#page=11)

### 그림에서 건너뛴 단계에는 무슨 일이 있었을까?

**1~10단계.** 초록 블록을 하늘색 상자에 맞춘다. 9단계의 `mark_place`가 저장하는 값은 그때의 gripper pose다. 사진을 찍은 시점에는 베이스를 중심으로 +65° 돌아가 있고, 회전축에서 22 cm 떨어져 있으며 작업대에서 10 cm 위에 있다. 10단계의 `go_seen 13`은 처음 작업대를 훑을 때 13번째 장면을 찍었던 자세로 돌아가라는 요청이다. 그래서 빨간 블록을 향하는 명령이 초록 블록 사진 아래에 적혀 있다. 명령을 실행한 결과는 11단계 영상에서 보인다. [Fig. 6](https://arxiv.org/pdf/2612.42946v1#page=13)

**11~32단계.** 12단계에서 18단계 사이에는 제어기가 정렬 명령을 거부해 팔이 움직이지 않았다. 이후 VLM이 다른 동작을 선택해 작업을 이어 갔다. 이때 어떤 조건에 걸렸는지, 어떤 동작으로 빠져나왔는지는 논문에 명시하지 않았다. 그림에는 21단계에서 접근하고 28단계에서 다시 중심을 맞추는 장면이 나온다. 일반적으로 물체가 목표 상자의 중심 근처에 와야 전진을 허용한다. 집을 때는 중심 오차가 목표 상자 크기의 25% 이내이고 gripper를 닫을 지점까지 남은 거리가 시연 거리보다 0.5 cm 넘게 길지 않아야 한다. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=10) · [§4.2](https://arxiv.org/pdf/2612.42946v1#page=13)

이동 경로도 검사한다. 제어 코드는 5 mm 간격으로 경유점을 잡아 작업 영역에 들어오는지, inverse kinematics로 도달할 수 있는지, 관절 한계를 지키는지 확인한다. 가능한 경로를 찾지 못하면 이유를 모델에 돌려줘 다음 동작을 고르게 한다. 이동 중에는 30 Hz로 명령을 보내며 추종 오차와 관절 부하를 감시한다. 지도에 대조하는 위치는 gripper 끝이라서 손목에 돌출된 카메라가 그 경계를 벗어날 수 있다. [§3.4](https://arxiv.org/pdf/2612.42946v1#page=6) · [§5](https://arxiv.org/pdf/2612.42946v1#page=17)

**33~35단계.** 블록을 집을 때는 시연에서 기록한 지점까지 전진하되 접촉하면 일찍 멈춘다. 이어 gripper를 닫고 3 cm 물러나 6 cm 들어 올린다. 33단계에서 집은 직후 VLM은 다음 응답에서 두 손가락 사이에 블록이 보이는지 반드시 답해야 한다. 부드러운 빵이나 얇은 그릇 테두리를 잡으면 빈손일 때와 거의 같은 간격까지 닫힐 수 있다. 제어기가 영상 판정을 기다리는 이유다. [Table 2](https://arxiv.org/pdf/2612.42946v1#page=9) · [집었는지 확인하는 절차](https://arxiv.org/pdf/2612.42946v1#page=10)

34단계에서 VLM은 블록을 잡았다고 확인하고 `place`를 호출한다. 팔은 속도를 절반으로 줄여 저장해 둔 자세로 돌아간 뒤 시연에서 정한 높이에서 놓는다. 이 구간에는 영상으로 경로를 보정하지 않는다. 35단계에서 VLM은 두 블록이 쌓인 모습을 보고 `done`을 호출한다. 물체를 아직 쥐고 있으면 성공을 선언해도 제어기가 거부한다. 모델 호출 150회, 집기 10회, 놓기 10회, 작업대 훑기 2회 중 어느 한도에 이르러도 실행이 끝난다. 블록을 올린 결과가 실제 성공으로 집계되려면 사람이 적용하는 채점 기준도 통과해야 한다. [§3.7](https://arxiv.org/pdf/2612.42946v1#page=10) · [§3.9](https://arxiv.org/pdf/2612.42946v1#page=11) · [Fig. 6](https://arxiv.org/pdf/2612.42946v1#page=13)

## 검증 결과

### 120회 성공을 어느 팔에서 기록했나?

주 비교는 VLA-REPLICA의 in-distribution 과제 10개를 대상으로 한다. 과제마다 다섯 장면에서 세 번씩 시도하고 팔이 원위치로 돌아오는 것까지 채점한다. 로봇이나 서버 결함으로 중단된 시행은 다시 수행했다. 비교 대상은 다른 연구실에서 과제당 원격 조작 시연 50회로 fine-tuning한 policy들의 공개 성적이다. CRANE에서 빵을 접시에 올리려면 빵과 접시에 각각 시연 한 번이 필요하다. 시연 횟수를 셀 때 기준 단위부터 다르다. [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12) · [§4.3](https://arxiv.org/pdf/2612.42946v1#page=13)

갈색 SO-101은 그릇 테두리나 얇은 천을 잡을 만큼 gripper를 닫을 수 없었다. 그래서 그릇 두 과제와 수건 접기는 흰색 팔로 수행했다. 아래 표의 마지막 열에는 각 과제에서 가장 높은 공개 성적을 적었다. 맨 아래 행은 전체 평균이 가장 높은 단일 policy의 성적이다. [Table 5](https://arxiv.org/pdf/2612.42946v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.42946v1#page=15)

| 실제 SO-101 과제 | CRANE에 쓴 팔 | 성공 횟수 | 공개된 최고 success rate |
| --- | --- | ---: | --- |
| 빵을 접시에 올리기 | 갈색 | 15/15 | MolmoAct2 93% |
| 그릇을 받침에 놓기 | 흰색 | 14/15 | π₀.₅와 GR00T 87% |
| 블록 쌓기 | 갈색 | 10/15 | π₀.₅ 33% |
| 상자에 블록 넣기 | 갈색 | 11/15 | π₀.₅ 47% |
| 수건 접기 | 흰색 | 12/15 | π₀.₅와 GR00T 100% |
| 오븐 열기 | 갈색 | 13/15 | π₀.₅ 53% |
| 화이트보드 지우기 | 갈색 | 14/15 | MolmoAct2 53% |
| 후추통 흔들기 | 갈색 | 9/15 | π₀.₅ 33% |
| 그릇 들어 올리기 | 흰색 | 12/15 | π₀.₅ 40% |
| 버튼 누르기 | 갈색 | 10/15 | π₀.₅ 27% |
| 전체 10개 과제 | 두 대 합산 | 120/150 (80%) | π₀.₅ 53% |

27%p는 각 연구에서 보고한 성적의 차이다. 실제 채점 규칙을 살펴보면 블록은 원래 약 2초만 버티면 됐지만 CRANE에서는 평가자가 치울 때까지 위에 남아 있어야 했다. 반대로 후추통은 원래 접시 왼쪽에 내려놔야 했는데 CRANE은 쥔 채 돌아와도 성공이었다. 화이트보드는 두 번 이상 문질러 일부라도 지워야 했지만 지우개를 보드 옆에 내려놓을 필요는 없었다. 오븐 열기 성공 13회 중 한 번은 문이 열린 상태에서 사람이 실행을 종료했다. [§4.4](https://arxiv.org/pdf/2612.42946v1#page=15)

수건 접기에서는 순위가 뒤집혀 CRANE이 20%p 낮았다. 두 번은 접힌 모양이 잘못됐고 한 번은 gripper가 엉뚱한 곳에 갔다. 원래 과제의 수건은 분홍색과 노란색이고 CRANE은 초록색을 썼다. 한 사람이 직접 실행하고 채점했으며, 실험 도중 제어 코드와 일부 지시문을 수정한 뒤 최종 버전으로 전 과제를 다시 평가하지 않았다. 따라서 천이 움직이는 동안 영상으로 보정할 수 있는지가 이 차이에 얼마나 기여했는지는 분리하기 어렵다. [§4.3](https://arxiv.org/pdf/2612.42946v1#page=13) · [수건 접기 실패](https://arxiv.org/pdf/2612.42946v1#page=16) · [평가의 한계](https://arxiv.org/pdf/2612.42946v1#page=18)

### 팔을 바꿀 때와 작업대를 옮길 때 무엇을 다시 준비했나?

{% assign units = page.figures[2] %}
{% include paper-figure.html figure=units lang="ko" %}

흰색 팔은 12 V 서보를 쓰고 카메라 시야가 더 넓으며 장착 각도도 다르다. 갈색 팔은 7.4 V 서보를 쓴다. 연구진은 VLM과 프롬프트, 코드는 유지하면서 두 번째 팔에 맞춰 서보를 보정하고 기준 자세를 설정한 뒤 작업 영역, 카메라가 훑을 경로, 시연을 새로 준비했다. 반면 흰색 팔을 주방 조리대로 옮길 때는 베이스가 작업면과 같은 높이에 놓이고 주변 여유 공간도 더 넓어서 기존 작업 영역 기록까지 그대로 쓸 수 있었다. [§3.10](https://arxiv.org/pdf/2612.42946v1#page=11) · [§4.5](https://arxiv.org/pdf/2612.42946v1#page=16)

| 비교 범위 | 첫 조건 | 둘째 조건 | 달라진 조건 |
| --- | --- | --- | --- |
| 첫 장소의 공통 7개 과제 | 갈색 82/105 | 흰색 27/35 | 갈색은 벤치마크 위치에서 과제당 15회, 흰색은 손으로 위치를 바꿔 가며 5회씩 시도했다. [Table 6](https://arxiv.org/pdf/2612.42946v1#page=15) |
| 흰색 팔의 전체 10개 과제 | 첫 장소 65/80 | 주방 41/50 | 첫 장소는 과제별 5회 또는 15회, 주방은 모두 5회씩 시도했다. [Table 7](https://arxiv.org/pdf/2612.42946v1#page=17) |

그릇 두 과제와 수건 접기에서 나온 45회 중 38회 성공 기록은 두 합계에 공통으로 들어간다. 이 기록을 갈색 팔의 82/105에 합치면 주 비교의 120/150이 되고, 흰색 팔의 27/35에 합치면 첫 장소의 65/80이 된다. 필자가 표에서 계산한 세 과제의 비중은 첫 장소에서 전체 80회 중 45회, 주방에서 50회 중 15회다. 두 장소의 전체 success rate가 비슷해도 과제별로 반영된 비중은 다르다.

흰색 팔의 블록 쌓기만 보면 첫 장소에서 3/5, 주방에서 2/5였다. 첫 장소에서는 한 번은 지도에 바닥이 너무 높게 기록돼 있었고 한 번은 쌓은 블록이 넘어졌다. 주방에서는 한 번 넘어졌고 두 번은 모델 호출 한도를 채웠다. 저자들은 얼룩무늬 조리대에서 블록을 찾기 어려웠을 가능성을 제시했지만 배경의 영향만 따로 시험하지는 않았다. [§4.4](https://arxiv.org/pdf/2612.42946v1#page=15) · [§4.5](https://arxiv.org/pdf/2612.42946v1#page=16)

모델을 부를 때마다 시간도 든다. 갈색 팔로 빵을 접시에 올린 15회에서 시행당 호출 횟수 중앙값은 24회, 시간 중앙값은 10.6분이었다. 저자가 제시한 호출당 약 28초에는 팔이 움직이는 시간도 들어간다. 10개 과제에서 시행 시간 중앙값은 과제에 따라 4~15분이었다. 제어기는 모델이 고른 동작을 수행하는 동안 30 Hz로 모터에 명령을 보낸다. [§4.1](https://arxiv.org/pdf/2612.42946v1#page=12)

## 추가 분석

필자라면 CRANE의 블록 쌓기처럼 gripper를 닫자마자 보이지 않게 될 항목부터 찾아서 관찰 순서를 정하겠다.

**한계(저자).** 미리 기록한 받침 위치가 유효하려면 물체 사이의 상대적 배치가 예상대로 유지돼야 하는데, 옮기는 도중에 블록이 gripper 안에서 밀릴 수 있다. [§5](https://arxiv.org/pdf/2612.42946v1#page=17)

**확인 제안.** 같은 팔과 블록 배치에서 두 조건 모두 측면 영상을 기록하되 한쪽만 놓기 직전에 이 영상으로 위치를 한 번 보정하게 한다. 이동 중 블록이 밀린 횟수와 평가자가 치울 때까지 쌓인 상태를 유지한 횟수, 시행당 추가 시간을 비교한다.

### 관련 논문

- [ALK가 두 표식과 RGB-D 정보로 시연 한 번을 새 물체 자세에 맞추는 방법](/paper/p/2612.41192/)
- [VSAP에서 agent가 영상 특징을 고른 뒤 제어기가 움직이는 목표를 20 Hz로 추적하는 방법](/paper/p/2612.36946/)
- [AALS-1T가 시연에서 얻은 손목 자세를 시뮬레이션에서 한 동작씩 시험하는 방법](/paper/p/2612.35284/)
