---
layout: paper-brief
nav_exclude: true
section: paper
title: "DemoEvo: Agentic Evolution beyond a Single Human Demonstration toward Deployable Robot Skills"
description: "Can one demonstration become a robot program that runs from cameras? In DemoEvo, switching off an added regrasp cut letter-block success from 97/100 to 1/100."
paper_id: arxiv:2612.19550
permalink: /paper/p/2612.19550/
comment_id: paper-2612.19550
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-12
language: en
comments: true
authors: ["Xin Chen", "Bohang He", "Tianyu Huang", "Zipeng Ye", "Yuchen Xie"]
affiliations: ["Meituan", "National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.19550v1
aliases: ["DemoEvo", "Privilege Ladder", "Vision Transition", "Logic Evolution"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.19550v1
  - label: Project and videos
    url: https://xinchen-stars.github.io/demoevo-website/
summary: "DemoEvo replays one teleoperated run in simulation and has a coding agent rewrite it until the program works from cameras. On new simulated layouts, the result completed 192 of 200 letter-block words and 91 of 150 Ethernet insertions."
summary_ko: "DemoEvo는 원격 조작 시연 하나를 시뮬레이션에서 재생하고, coding agent가 이를 카메라로 실행되는 프로그램이 될 때까지 고친다. 완성된 프로그램은 시뮬레이션의 새 배치에서 글자 블록 맞추기를 200회 중 192회, Ethernet 꽂기를 150회 중 91회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.policy, system.rua, system.code-as-policy, agent.code-generation, agent.skill-library, agent.failure-recovery, agent.tool-use, trainstage.training-free, transfer.real-to-sim, transfer.sim-to-real, transfer.cross-embodiment-transfer, goal.generalization, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, release.demo-video]
featured_tags: [system.code-as-policy, transfer.real-to-sim, transfer.sim-to-real, task.regrasping, task.insertion]
conditions:
  - label: "Reconstruction · one teleoperated run per task replayed in MuJoCo as the initial program"
    source: "§4.1, Figs. 1–2, PDF pp. 1, 3–4"
    tags: [methodrole.proposed-method, exposure.one-shot, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, modality.proprioception, sim.mujoco, armcount.bimanual, eef.parallel-gripper, execution.open-loop]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, stage.data-collection]
  - label: "Stages 1–2 · programs read exact simulator state while the agent revises the motion"
    source: "§§3, 4.1–4.2, 6.2, Eq. 3 and Table 1, PDF pp. 3–6"
    tags: [methodrole.proposed-method, ablation.oracle-state, mechanism.iterative-refinement, action.policy-code, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.parallel-gripper, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, metric.success-rate]
    sensors:
      - [annotation.object-pose, origin.privileged, origin.simulated, use.policy-input]
  - label: "Stage 3 letter blocks · final RGB-D program with regrasp on simulated gripper arms"
    source: "§§4.3, 5, 6.2, Table 1, Figs. 3–5, PDF pp. 4–7"
    tags: [methodrole.proposed-method, action.policy-code, action.gripper-command, execution.closed-loop, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.parallel-gripper, modality.proprioception, cameraview.multi-view, task.pick-and-place, task.regrasping, object.rigid-object, object.tight-tolerance, scenario.tabletop, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Stage 3 Ethernet · RJ45 pickup, handover and insertion from RGB-D in simulation"
    source: "§§4.3, 5, 6.2, Table 1, Fig. 5, PDF pp. 5–7"
    tags: [methodrole.proposed-method, action.policy-code, action.gripper-command, execution.closed-loop, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.parallel-gripper, modality.proprioception, cameraview.multi-view, task.grasping, task.handover, task.insertion, object.deformable-object, object.tight-tolerance, scenario.multi-stage, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Molmo2 pointing and SAM 3 masks used by the stage 3 programs"
    source: "§4.3 and Fig. 3, PDF p. 4"
    tags: [methodrole.frozen-tool, family.vlm, role.state-estimator, taskgen.state-estimation, annotation.segmentation-mask, evalenv.simulation]
  - label: "Stage 2 motion with camera estimates substituted for exact poses"
    source: "§6.2 and Table 1, PDF pp. 5–6"
    tags: [methodrole.ablation, probe.oracle-removal, evalenv.simulation, sim.mujoco, modality.rgb-d, exposure.held-out, unseen.unseen-layout, metric.success-rate]
  - label: "Frozen letter program · regrasp and relocation step on or off on the same 100 layouts"
    source: "§6.2 and Table 3, top block, PDF pp. 6, 8"
    tags: [methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, evalenv.simulation, sim.mujoco, task.regrasping, exposure.held-out, unseen.unseen-layout, metric.success-rate]
  - label: "Stage 2 controls · Ethernet without a demonstration and both tasks with parameter edits only"
    source: "§6.6 and Table 3, middle block, PDF p. 8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.oracle-state, evalenv.simulation, sim.mujoco, task.insertion, exposure.held-out, unseen.unseen-layout, metric.success-rate]
  - label: "Vision revision without execution examples or with ideal depth only"
    source: "§6.6 and Table 3, bottom block, Fig. 3, PDF pp. 4, 8"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.example-removal, robust.sensor-noise, evalenv.simulation, sim.mujoco, modality.rgb-d, exposure.held-out, unseen.unseen-layout, statistics.confidence-interval, metric.success-rate]
  - label: "Warped demonstration replay and ASPIRE-style evolution without a demonstration"
    source: "§§6.1–6.2 and Table 1, PDF pp. 5–6"
    tags: [methodrole.baseline, action.policy-code, evalenv.simulation, sim.mujoco, ablation.oracle-state, exposure.held-out, unseen.unseen-layout, metric.success-rate]
  - label: "Simulated humanoid upper body · letter blocks with a thumb–index pinch"
    source: "§§4.2, 5, 6.3 and Fig. 5, PDF pp. 4–7"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, modality.rgb-d, action.policy-code, execution.closed-loop, task.pick-and-place, task.regrasping, object.rigid-object, object.tight-tolerance, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, statistics.confidence-interval, metric.success-rate]
  - label: "Real two-arm gripper robot · frozen letter and Ethernet programs"
    source: "§6.5 and Fig. 1, PDF pp. 1, 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, exposure.zero-shot, armcount.bimanual, eef.parallel-gripper, modality.proprioception, cameraview.multi-view, action.policy-code, execution.closed-loop, task.pick-and-place, task.regrasping, task.handover, task.insertion, object.deformable-object, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Online Claude Opus 5.5 agent reading distilled skills · 20 simulated letter layouts"
    source: "§§4.4, 6.4 and Table 2, PDF pp. 5, 7–8"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.executor, modality.rgb-d, action.cartesian-pose, action.gripper-command, execution.closed-loop, evalenv.simulation, sim.mujoco, task.pick-and-place, task.regrasping, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, probe.error-analysis, statistics.confidence-interval, metric.success-rate, goal.compute-efficiency]
  - label: "Online agent without skills, with a generic document or with one recorded run in context"
    source: "§6.4 and Table 2, PDF pp. 7–8"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "The same skill file given to seven further agent models · ten DEMOEVO layouts"
    source: "§6.4 and Fig. 6, PDF pp. 7–8"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, probe.matched-baseline, evalenv.simulation, sim.mujoco, exposure.held-out, unseen.unseen-layout, metric.success-rate]
figures:
  - image: /paper/p/2612.19550/images/demoevo-pipeline.webp
    alt:
      en: "One real demonstration becomes a simulated replay, passes through four stages of code revision and ends as a program on the real robot."
      ko: "실물 시연 하나를 시뮬레이션에서 재생하고 네 단계에 걸쳐 코드를 고친 뒤 실물 로봇에서 실행하는 전체 과정."
    caption:
      en: "Start at the demonstration on the left and follow p₀ into the revision loop. The lower bar lists what each stage takes away from the program. The frames at bottom right are the real robot before and after spelling DEMOEVO."
      ko: "왼쪽의 시연에서 출발해 p₀가 코드 수정 과정으로 들어가는 화살표를 따라가 보자. 아래 띠에는 단계마다 프로그램에서 무엇을 없애는지 적혀 있다. 오른쪽 아래 두 장은 실물 로봇이 DEMOEVO를 맞추기 전과 후다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.19550v1#page=1
  - image: /paper/p/2612.19550/images/demoevo-letter-edits.webp
    alt:
      en: "The demonstrated and evolved step sequences for letter blocks, with four frames and the reason for each edit."
      ko: "글자 블록 task의 시연 순서와 수정된 순서, 네 장면, 각 수정의 이유."
    caption:
      en: "Compare the Demo row with the Evolved row. Green boxes are steps the agent added or replaced, and the cards at the bottom give the reason for each one."
      ko: "위쪽 Demo 줄과 Evolved 줄을 비교해 보자. 초록색 상자가 agent가 추가하거나 바꾼 단계이고, 맨 아래 칸에 그 이유가 적혀 있다."
    locator: "Fig. 5, top right · PDF p. 7"
    source: https://arxiv.org/pdf/2612.19550v1#page=7
  - image: /paper/p/2612.19550/images/demoevo-vision-inputs.webp
    alt:
      en: "Block position, block heading and tray contents rebuilt from head and wrist camera images, above Ethernet success with and without the sensor schedule."
      ko: "머리와 손목 카메라 영상으로 블록 위치, 방향, 트레이 내용을 다시 구하는 과정과 센서 잡음 연습 유무에 따른 Ethernet 성공률."
    caption:
      en: "GT marks the exact values that stage 2 reads from the simulator. Each row rebuilds one of them from camera images. In the second row the wrist camera sees the D again once it is in the gripper. The bars at the bottom are for Ethernet."
      ko: "GT는 stage 2가 시뮬레이터에서 읽던 정확한 값이다. 한 줄에 하나씩 이 값을 카메라 영상으로 다시 구한다. 둘째 줄에서는 D를 잡은 뒤에도 손목 카메라로 방향을 한 번 더 본다. 맨 아래 막대는 Ethernet 결과다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.19550v1#page=4
  - image: /paper/p/2612.19550/images/demoevo-ethernet-edits.webp
    alt:
      en: "Ethernet insertion in the human demonstration and in the evolved simulated program, with the added checks in green."
      ko: "사람의 Ethernet 시연과 시뮬레이션에서 수정된 프로그램의 장면, 초록색으로 표시한 추가 확인 단계."
    caption:
      en: "Grasp, handover, insertion and release keep the order of the demonstration. The green steps add conditions, such as alignment below 0.15 mm and a capped speed for the push."
      ko: "잡고, 넘겨주고, 꽂고, 놓는 순서는 시연과 같다. 초록색 단계에서는 오차를 0.15 mm 아래로 맞추고 속도를 제한해 밀어 넣는 식으로 조건이 붙었다."
    locator: "Fig. 5, top left · PDF p. 7"
    source: https://arxiv.org/pdf/2612.19550v1#page=7
---

## At a Glance

- **Problem.** One demonstration shows how to handle a block in one layout. If the block starts out facing another way, the same grasp can leave the wrist unable to finish the turn.
- **Contribution.** DemoEvo replays one teleoperated run in a reconstructed simulator. A coding agent revises that replay until it works on new layouts from RGB-D cameras.
- **Novelty.** The agent first repairs the motion while reading exact object poses. It then loses them, rebuilds each value from camera images and repairs the motion again under simulated sensor noise.
- **Evidence.** In simulation, the camera-based program solved 192 of 200 letter layouts with blocks at arbitrary headings. On 100 such layouts, switching off its regrasp step cut successes from 97 to 1.
- **Limitation.** Each task has one demonstration and one evolution run. The control without a demonstration covers Ethernet insertion only, and the final program still fails about two in five simulated insertions.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### The step the demonstration never showed

Seven letter blocks are scattered on a table. The robot has to line them up in a narrow tray so that they spell DEMOEVO. Suppose the D lies turned far from its readable direction. The gripper may be able to pick it up and still run out of wrist rotation before the letter faces the right way. The robot can put the block down, grasp it from another angle and finish the turn. The demonstrated sequence goes from a direct grasp to placement, so a replay has no such step to offer. [Introduction, p. 2][p2] · [Fig. 5][p7]

The robot has two 6-DoF arms with parallel grippers and RGB-D cameras on the head and both wrists. The final program may read those cameras and the robot’s own joint state. It gets no tactile or force signal. How did the regrasp get into the program? [Interfaces, p. 3][p3] · [Robot, p. 5][p5]

{% assign letters = page.figures[1] %}
{% include paper-figure.html figure=letters lang="en" %}

### What the agent gets to see at each stage

The authors rebuild the demonstrated scene in MuJoCo from the video and robot logs. Replaying the recorded joints there gives the first program, p₀. From then on a coding agent edits the program in three stages, and each stage gives the program less to read or a wider range of layouts to handle. The authors call this a privilege ladder, after the privileged information that only a simulator can supply.

| Program | What it may read | Practice layouts | Change on the letter task |
| --- | --- | --- | --- |
| p₀ | Recorded joint positions | The demonstrated one | None. It follows the operator’s order |
| p₁, stage 1 | Full simulator state | The demonstrated one | The agent may switch arms, reorder blocks or insert an intermediate pose |
| p₂, stage 2 | Exact object poses | New block positions, letter orders and tray poses. Headings stay fixed | Targets move with the objects, arms are chosen by reach and recovery branches are added |
| p₃, stage 3 | RGB-D and joint state | Headings vary too | Poses come from images. Turns beyond one wrist rotation get a regrasp |

The regrasp for large turns therefore enters in stage 3, when blocks first appear at arbitrary headings. [§§4.1–4.3][p4]

In each round the agent receives the current program, the task instruction and a report on how it ran. The report lists how many blocks were placed, which subgoals failed, contacts and penetrations, targets out of reach and motion time. The agent returns edited code. An edit is kept if average completion is at least as high as before and either the motion got faster or the failures still seen are a strict subset of the earlier ones. By this rule, a slower program that fixes one failure and introduces another is rejected even if it places more blocks. The process tunes no model weights. Figure 1 shows Claude, Codex and Gemini as possible agents, while the text leaves open which one wrote these programs. [Eq. 3][p4] · [Fig. 1][p1]

### Losing the exact poses

Exact poses make stage 2 failures easier to read. If the gripper misses the D, the motion is at fault, since the program knew precisely where the block was. Stage 3 takes that help away. Calls for exact state now raise errors, and the files holding it for held-out layouts cannot be opened. The agent has to write a camera-based replacement for every value the program used to look up. For the D, the result works like this. [§§4.2–4.3][p4]

1. **Find the block.** The program captures the head view and asks Molmo2, a vision-language model that can point at named objects, to mark the D. The segmentation model SAM 3 turns that point into a mask, and the depth inside the mask gives a 3D position. It uses no CAD model of the block and no grasp network.
2. **Read its direction.** A wrist camera looks at the letter during the approach and again once the block is in the gripper.
3. **Turn it.** The program picks an arm that can reach. If one wrist rotation is too little, it sets the D down, takes a new grasp and carries on.
4. **Place it.** It looks at the block already in the tray and steers into the gap beside it. The operator had pushed placed blocks along the tray to close such gaps.
5. **Check the word.** A final camera view of the tray is read back letter by letter. [Fig. 3][p4] · [Fig. 5][p7]

{% assign vision = page.figures[2] %}
{% include paper-figure.html figure=vision lang="en" %}

Two kinds of practice material guide this rewrite. Stage 2 runs are recorded with the images the cameras would have seen, and the agent receives both successes and labeled failures. That lets it link what an image shows to the state the program relies on, and see which mistakes led to failure. The simulated depth also gets worse step by step, from a clean rendering to missing rows, noise and dropped edges. Each level starts from the program that came out of the previous one. [Eqs. 4–5][p4]

One more round of edits follows. The demonstration and stages 1–3 spelled a different seven-letter word. Running the same loop on development layouts for DEMOEVO and IMPROVE raised success on held-out layouts from 115/200 to 192/200. Then the program is frozen. At run time it calls models for perception only. The eight remaining failures were two blocks still moving, two placements that did not converge, and one each of a block protruding 1.5 mm, a missed first grasp, rejected wrist views and a neighbor correction above 10 mm. The main text gives neither the angle that triggers a regrasp nor a retry limit. It points to a supplement that is missing from the 10-page arXiv v1. [Word adaptation, p. 5][p5] · [Failure counts, Fig. 5][p7]

[RESET’s practice in a world rebuilt from one demonstration](/paper/p/2611.31894/) divides the information differently. Its controller reads cameras during practice, and only the scorer sees the simulated state. DemoEvo lets the program itself read that state first and withdraws it later. The paper does not compare the two.

### Passing the lessons to another agent

Stage 4 has a language model condense the edits and run reports into a skill document. Each entry names a trigger, a method and the evidence for it. One entry covers a slot next to an occupied one. It says to approach with an offset and slide in low, because straight descents had collided. An online agent can read this document and drive the arms itself by pointing at objects, checking reach and sending end-effector targets. It needs no task program, though it calls a language model throughout the episode. [§4.4][p5]

## Evidence

Both tasks are the authors’ own and run in MuJoCo. A letter layout succeeds when all seven blocks are in order, upright, readable and at rest, with no penetration above 3 mm and a stable two-sided grasp during transport. An Ethernet run has to insert the plug fully, keep it there after release and stay below 0.5 mm of penetration. [§5][p5]

### Swapping exact poses for cameras

| Program in simulation | Object state | Letters, fixed headings | Ethernet |
| --- | --- | --- | --- |
| Demonstration replay, as recorded or warped to the new object poses | Exact | 0/200 | 0/50 |
| Stage 1 snapshot | Exact | 0/200 | 14/50 |
| Stage 2 | Exact | 166/200 | 48/50 |
| Stage 2 motion with camera estimates | RGB-D | 2/200 | 19/50 |
| Final stage 3 program | RGB-D | 190/200 | 91/150, three runs on each of 50 layouts |
| ASPIRE-style search, no demonstration | Exact checks | 145/200 | 1/50, starting after a completed handover |

Rows three and four use the same motion and differ in where the poses come from. Letters fall from 166 to 2, because open-loop grasps cannot absorb millimeter errors. Stage 3 brings the count to 190 by changing perception and motion together, and by then the program had also practiced the two target words. So 190 against 166 does not mean that cameras beat exact poses. At arbitrary headings, which stage 2 never practiced, the final program solved 192/200 (95% interval 92–98%) and stage 2 solved 3/200. [Table 1][p5] · [§6.2][p6]

Ethernet shows what the second repair of the motion looks like. The final program retries an empty grasp, plans the handover from where the plug sits in the gripper, and waits for lateral alignment before pushing through the latch. It reached 61% (95% interval 49–72%), well short of the 96% with exact state. [Ethernet results, p. 6][p6]

{% assign ethernet = page.figures[3] %}
{% include paper-figure.html figure=ethernet lang="en" %}

### Which change earned the result?

| Question | Kept the same | Changed | Successes |
| --- | --- | --- | --- |
| Is the regrasp needed? | Frozen letter program, 100 layouts at arbitrary headings | Regrasp and relocation step on or off | 97/100 → 1/100 |
| Is the demonstration needed? | Ethernet scene, motion primitives, exact state | Demonstration withheld | 48/50 → 0/50 |
| Are parameter edits enough? | Demonstration, exact state | The agent may edit parameters only | Letters 200/200 → 2/200. Ethernet 48/50 → 0/50 |
| Do example runs help? | Realistic sensor model at test time | Stage 2 recordings withheld | Letters 192/200 → 187/200. Ethernet 91/150 → 55/150 |
| Does practice with sensor noise help? | Realistic sensor model at test time | Practice on ideal depth | Letters 192/200 → 172/200. Ethernet 91/150 → 11/50 |

The first row is the tightest comparison. The code and the layouts are identical apart from one step. Without it the program placed 1.4 blocks on average, and in 95 of 100 episodes it reached a point where it could grasp none of the remaining blocks at their current headings. This ties the success on rotated blocks to the regrasp. It says nothing about the value of the demonstration, which never contained that step. [Regrasp test, p. 6][p6] · [Table 3][p8]

The second row does test the demonstration, and it was run on Ethernet only. An agent with the same scene, primitives and exact state but no demonstration scored 0/50, or 3/50 by its own verifier. For letters, the nearest evidence suggests it may not be essential. The authors reimplemented [ASPIRE’s search over programs and reusable skills](/paper/p/2607.00272/) without a demonstration, and it solved 145/200 layouts against 166/200 for stage 2. Its budget was different as well. That search used 3.5 million fresh tokens over about 550 development episodes, while stage 3 used at least 23.8 million over about 240, with the sensor schedule left out of the count. [Controls, p. 8][p8] · [Baseline and tokens, p. 6][p6]

The last two rows matter most for Ethernet. Example runs added 24 percentage points (paired 95% interval 7–41), mainly through better handovers and seatings. The letter program practiced on ideal depth had kept one rule from eight diagnostic episodes with realistic noise, so its 172/200 may be slightly favorable. The 200/200 in this table comes from the original demonstration scene, which is why it differs from the 166/200 above. [Table 3][p8]

### Hardware, a hand and an online agent

| Setting | What was compared | Result |
| --- | --- | --- |
| Real two-arm gripper robot, head and wrist RGB-D | Frozen program, no baseline | Both words spelled across three layouts, 7–9 min each. Ethernet 4/4, 2.5–3 min each. [§6.5][p8] |
| Simulated humanoid upper body, 7-DoF arms, five-finger hands | Letters with a thumb–index pinch, exact state vs. cameras, 200 reachable layouts | 185/200 with exact state, 192/200 from cameras. [§6.3][p6] |
| Simulated online agent, Claude Opus 5.5, 20 letter layouts | No document, the skill document, or one recorded successful run in context, formatted after RoboICL or GPT-Policy | No document 5/20, skills 14/20, recorded run 8/20 and 7/20. The frozen program solved 19/20. [Table 2][p8] |

The hardware and simulation scores for Ethernet use different rules. On the real robot a trial counts if the plug is seated at the end of the run. Simulation also checks that it stays after release and limits penetration. That makes 4/4 a sign of transfer, with too few trials and too different a criterion to set beside 61%. For letters, the paper describes the three completed layouts and gives no count of attempts. [§6.5][p8]

The humanoid layouts were filtered. The policy’s own planner had to be able to pick up and replace every block, which about one candidate in six allowed. An earlier version with exact state scored 111/200 on the unfiltered gripper layouts. The agent also added a push that slides the row along the tray before the last block goes in. The simulated tray floor is about 280 mm long and the seven blocks need 281–284 mm, so this step works around a modeling error. [§6.3][p6] · [Tray length, p. 7][p7]

With the skill document, Opus 5.5 used 194 motion commands per episode instead of 312, and median token use fell from 76 to 48 million, cached tokens included. A document in the same format with generic content stayed at 5/20. An episode with skills still took about an hour. An audit found departures from the tool-use rules in 15 of 20 episodes with skills and 4 of 20 without, and no access to simulator state or the scorer. The same file helped four of seven other models on ten DEMOEVO layouts. Haiku 5.5, Terra and Luna stayed at 0/10. [§6.4][p7] · [Fig. 6][p8]

## Further Analysis

The order of debugging is the part to borrow. Repair the motion while poses are exact, then switch to cameras and plan to repair the motion again. On Ethernet, changing only the input took a program from 48/50 to 19/50, so a motion that works with exact poses still has to be adapted to what the cameras can measure. [Table 1][p5]

**Limitation (authors).** One demonstration and one evolution run per task leave run-to-run variation unmeasured. Transfer depends on accurate reconstruction and calibration. [§7][p8]

**Limitation (my reading).** The case for needing a demonstration rests on Ethernet. On letters, a search without one already solved 145/200, under a different procedure and token budget.

**Proposed check.** Evolve the letter program with and without the demonstration from the same exact state, motion primitives and token budget, several times each. Plotting held-out success against tokens spent would show whether the demonstration leads to a better program or gets to a similar one sooner.

### Related Papers

- [How RehearseBot tests code in a reconstructed scene](/paper/p/2612.24939/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시연 하나에는 그 배치에서 블록을 다루는 방법만 담긴다. 블록이 다른 방향으로 놓이면 똑같이 잡아도 손목을 끝까지 돌리지 못할 수 있다.
- **기여.** DemoEvo는 원격 조작 시연 하나를 시뮬레이터에 옮겨 재생한다. Coding agent가 이 재생 코드를 고쳐 새 배치에서도 RGB-D 카메라를 보고 움직이는 프로그램으로 만든다.
- **Novelty.** 처음에는 물체의 정확한 pose를 읽으면서 동작을 고친다. 그다음에는 이 값을 쓰지 못하게 하고, 카메라 영상으로 다시 구하면서 센서 잡음 속에서 동작을 한 번 더 고친다.
- **검증.** 시뮬레이션에서 블록 방향을 무작위로 바꾼 200개 배치 중 192개를 완성했다. 같은 조건의 배치 100개에서 고쳐 잡는 단계만 끄자 성공이 97회에서 1회로 줄었다.
- **한계.** Task마다 시연도 한 번, 프로그램을 발전시킨 과정도 한 번이다. 시연 없이 시작한 대조 실험은 Ethernet 꽂기에서만 했고, 최종 프로그램도 시뮬레이션에서 다섯 번에 두 번꼴로 꽂지 못한다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 시연에는 없던 동작

테이블 위에 글자 블록 일곱 개가 흩어져 있다. 로봇은 이 블록들을 좁은 트레이에 차례로 넣어 DEMOEVO라는 단어를 만들어야 한다. 그런데 D가 읽는 방향에서 크게 돌아가 있다고 하자. 그리퍼로 집을 수는 있어도 글자가 제 방향을 향하기 전에 손목이 회전 한계에 걸릴 수 있다. 이럴 때는 블록을 내려놓고 다른 각도에서 다시 잡아 나머지를 돌리면 된다. 시연은 블록을 바로 잡아 넣는 순서로 되어 있어서, 그대로 재생해서는 이런 동작이 나오지 않는다. [서론, p. 2][p2] · [Fig. 5][p7]

로봇은 parallel gripper를 단 6자유도 팔 두 개로 움직이고, 머리와 양쪽 손목에 RGB-D 카메라가 있다. 최종 프로그램이 읽을 수 있는 것은 이 카메라들과 로봇 자신의 관절 상태다. Tactile이나 force 신호는 들어오지 않는다. 그렇다면 다시 잡는 동작은 언제, 어떻게 프로그램에 들어갔을까? [입력 조건, p. 3][p3] · [로봇 구성, p. 5][p5]

{% assign letters = page.figures[1] %}
{% include paper-figure.html figure=letters lang="ko" %}

### 단계마다 agent에게 보여주는 것

저자들은 시연 영상과 로봇 로그로 당시 장면을 MuJoCo에 복원했다. 여기서 기록된 관절 움직임을 재생한 것이 첫 프로그램 p₀다. 이후 coding agent가 세 단계에 걸쳐 코드를 고친다. 단계가 올라갈수록 프로그램이 읽을 수 있는 정보가 줄거나, 다뤄야 할 배치가 다양해진다. 시뮬레이터에서만 얻을 수 있는 정보(privileged information)를 하나씩 걷어낸다는 뜻에서 저자들은 이 과정을 privilege ladder라고 부른다.

| 프로그램 | 읽을 수 있는 정보 | 연습하는 배치 | 글자 블록 task에서 바뀌는 것 |
| --- | --- | --- | --- |
| p₀ | 기록된 관절 위치 | 시연한 배치 | 없음. 사람이 움직인 순서를 따른다 |
| p₁, stage 1 | 시뮬레이터의 전체 상태 | 시연한 배치 | 사용할 팔과 블록 순서를 바꾸거나 중간 자세를 끼워 넣을 수 있다 |
| p₂, stage 2 | 물체의 정확한 pose | 블록 위치, 글자 순서, 트레이 pose가 달라진다. 블록 방향은 고정 | 목표 위치를 물체 기준으로 계산하고, 닿는 팔을 고르며, 실패 시 복구하는 분기를 넣는다 |
| p₃, stage 3 | RGB-D와 관절 상태 | 블록 방향도 달라진다 | Pose를 영상에서 구한다. 손목을 한 번 돌려 모자라면 다시 잡는다 |

크게 돌아간 블록을 다시 잡는 동작은 블록 방향이 처음으로 제각각이 되는 stage 3에서 추가됐다. [§§4.1–4.3][p4]

한 번 고칠 때마다 agent는 현재 프로그램, 작업 지시, 실행 결과를 받는다. 실행 결과에는 제자리에 넣은 블록 수와 실패한 하위 목표, 접촉과 관통, 팔이 닿지 않은 목표, 동작 시간이 들어 있다. Agent가 고친 코드를 내놓으면 평균 완성도부터 본다. 완성도가 이전보다 낮아지지 않아야 하고, 동작이 더 빨라졌거나 남은 실패 유형이 이전 실패 유형의 진부분집합이어야 채택된다. 이 규칙대로라면 블록을 더 많이 넣더라도 동작이 느려지고 전에 없던 실패가 생긴 코드는 탈락한다. 모델 가중치는 학습하지 않는다. Figure 1에는 agent로 Claude, Codex, Gemini가 그려져 있지만 실험에 쓴 프로그램을 어느 모델이 작성했는지는 본문에 나오지 않는다. [Eq. 3][p4] · [Fig. 1][p1]

### 정확한 pose를 쓰지 못하게 되면

Stage 2에서는 실패 원인을 가려내기 쉽다. 블록이 어디 있는지 프로그램이 정확히 알고 있었으므로, D를 놓쳤다면 동작이 잘못된 것이다. Stage 3에서는 이 도움이 사라진다. 정확한 상태를 요청하면 오류가 나고, 평가용 배치의 정답 파일도 열 수 없다. Agent는 프로그램이 읽던 값을 하나하나 카메라로 구하는 코드로 바꿔야 한다. 그 결과 D는 다음 과정을 거쳐 트레이에 들어간다. [§§4.2–4.3][p4]

1. **블록을 찾는다.** 머리 카메라로 찍은 영상에서 Molmo2가 D를 점으로 가리킨다. 말로 지정한 물체를 영상에서 짚어 주는 VLM이다. Segmentation 모델인 SAM 3가 그 점을 포함한 블록 영역을 분할하면, 그 안의 depth로 3차원 위치를 계산한다. 블록의 CAD 모델이나 파지용 신경망은 쓰지 않는다.
2. **방향을 읽는다.** 손목 카메라로 다가가면서 글자를 보고, 블록을 잡은 뒤에 한 번 더 본다.
3. **돌린다.** 블록에 닿는 팔을 고른다. 손목을 한 번 돌려서 모자라면 D를 내려놓고 새로 잡아 이어서 돌린다.
4. **넣는다.** 트레이에 먼저 들어간 옆 블록을 보면서 그 옆의 빈틈에 맞춰 넣는다. 시연에서는 사람이 이미 넣은 블록들을 밀어 틈을 없앴다.
5. **단어를 확인한다.** 마지막에 트레이를 찍어 글자를 하나씩 읽는다. [Fig. 3][p4] · [Fig. 5][p7]

{% assign vision = page.figures[2] %}
{% include paper-figure.html figure=vision lang="ko" %}

이때 agent가 참고하는 자료가 두 가지 있다. 하나는 stage 2 프로그램을 실행하면서 카메라에 보였을 영상까지 함께 남긴 기록이다. 성공한 실행과 실패 유형을 표시한 실행을 모두 주기 때문에, 화면에 보이는 모습이 실제로 어떤 상태인지, 어떤 실수가 실패로 이어졌는지 맞춰 볼 수 있다. 다른 하나는 점점 나빠지는 depth 영상이다. 깨끗하게 렌더링한 depth에서 시작해 행이 빠지고 잡음이 끼고 물체 가장자리가 사라지는 수준까지 올린다. 매번 바로 앞 수준에서 얻은 프로그램을 이어서 고친다. [Eqs. 4–5][p4]

마지막으로 단어에 맞춰 한 번 더 고친다. 시연과 stage 1–3에서는 일곱 글자로 된 다른 단어를 썼기 때문이다. DEMOEVO와 IMPROVE의 개발용 배치에서 같은 과정을 반복하자 처음 보는 배치의 성공이 200회 중 115회에서 192회로 늘었다. 여기서 프로그램을 고정한다. 실행 중에는 영상을 해석할 때만 모델을 부른다. 남은 실패 여덟 건은 블록이 멈추지 않은 경우 둘, 위치 맞추기가 수렴하지 않은 경우 둘, 그리고 1.5 mm 튀어나온 블록, 첫 파지 실패, 손목 영상 판독 거부, 옆 블록 기준 보정량 10 mm 초과가 하나씩이다. 몇 도부터 다시 잡는지, 재시도를 몇 번까지 하는지는 본문에 없다. 논문은 세부 설정을 supplement로 안내하지만 10쪽짜리 arXiv v1에는 실려 있지 않다. [단어별 수정, p. 5][p5] · [실패 유형, Fig. 5][p7]

[시연 하나로 연습 환경을 복원하는 RESET](/paper/p/2611.31894/)과 비교하면 누가 정확한 상태를 보는지가 다르다. RESET의 controller는 연습할 때부터 카메라를 읽고, 시뮬레이터 상태는 채점기만 본다. DemoEvo는 프로그램이 정확한 상태를 먼저 읽게 한 다음 나중에 막는다. 두 방법을 직접 비교한 실험은 논문에 없다.

### 고친 기록을 다른 agent에게 넘기기

Stage 4에서는 언어 모델이 코드 수정 내역과 실행 보고를 skill 문서로 정리한다. 항목마다 어떤 상황에서, 무엇을, 어떤 근거로 해야 하는지 적는다. 예를 들어 바로 옆 칸이 이미 차 있으면 조금 비켜서 접근한 뒤 낮은 높이에서 밀어 넣으라고 한다. 위에서 곧장 내려오다 부딪힌 기록이 근거다. Online agent는 이 문서를 읽고 물체를 가리키고, 팔이 닿는지 확인하고, 손끝 목표 위치를 보내며 로봇을 직접 조종한다. Task 전용 프로그램은 필요 없지만 작업 내내 언어 모델을 호출해야 한다. [§4.4][p5]

## 검증 결과

두 task 모두 저자들이 직접 만들었고 시뮬레이션은 MuJoCo에서 돌렸다. 글자 블록은 일곱 개가 순서대로, 똑바로, 읽을 수 있게 놓인 채 멈춰 있어야 성공이다. 관통이 3 mm를 넘으면 안 되고 옮기는 동안 양쪽에서 안정적으로 잡고 있어야 한다. Ethernet은 플러그를 끝까지 꽂고, 놓은 뒤에도 빠지지 않으며, 관통이 0.5 mm 미만이어야 한다. [§5][p5]

### 정확한 pose를 카메라로 바꾸면

| 시뮬레이션에서 실행한 프로그램 | 물체 상태 | 글자 블록, 방향 고정 | Ethernet |
| --- | --- | --- | --- |
| 시연 재생. 기록 그대로이거나 새 물체 pose에 맞춰 변형 | 정확한 값 | 0/200 | 0/50 |
| Stage 1 시점의 프로그램 | 정확한 값 | 0/200 | 14/50 |
| Stage 2 | 정확한 값 | 166/200 | 48/50 |
| Stage 2의 동작에 카메라 추정값을 넣은 것 | RGB-D | 2/200 | 19/50 |
| Stage 3 최종 프로그램 | RGB-D | 190/200 | 91/150, 배치 50개를 세 번씩 실행 |
| 시연 없이 시작한 ASPIRE 방식 탐색 | 정확한 값으로 검사 | 145/200 | 1/50, 넘겨주기에 성공한 상태에서 시작 |

셋째 줄과 넷째 줄은 동작이 같고 pose를 어디서 얻는지만 다르다. 글자 블록의 성공은 166회에서 2회로 떨어졌다. 중간에 위치를 다시 보지 않고 잡으러 가기 때문에 mm 단위 오차도 감당하지 못했다. Stage 3은 190회까지 끌어올렸는데, 이때는 영상 처리와 동작을 함께 바꿨고 프로그램이 두 목표 단어로 연습까지 마친 뒤였다. 190회와 166회를 놓고 카메라가 정확한 pose보다 낫다고 말할 수는 없다. 블록 방향까지 무작위로 바꾸면 최종 프로그램은 192/200(95% 구간 92–98%), stage 2는 3/200이었다. Stage 2는 방향이 바뀌는 배치로 연습한 적이 없다. [Table 1][p5] · [§6.2][p6]

Ethernet을 보면 카메라로 바꾼 뒤 동작을 어떻게 다시 고쳤는지 알 수 있다. 최종 프로그램은 헛잡으면 다시 잡고, 플러그가 손안에 실제로 어떻게 놓였는지 보고 넘겨줄 자세를 정하며, 좌우가 맞을 때까지 기다렸다가 걸쇠를 지나도록 밀어 넣는다. 성공률은 61%(95% 구간 49–72%)로, 정확한 pose를 쓴 stage 2의 96%에는 크게 못 미쳤다. [Ethernet 결과, p. 6][p6]

{% assign ethernet = page.figures[3] %}
{% include paper-figure.html figure=ethernet lang="ko" %}

### 무엇이 성공률을 올렸나

| 확인하려는 것 | 그대로 둔 조건 | 바꾼 조건 | 성공 횟수 |
| --- | --- | --- | --- |
| 다시 잡는 동작이 필요한가 | 고정한 글자 블록 프로그램, 방향이 무작위인 배치 100개 | 방향·위치를 고쳐 놓는 단계를 켜거나 끔 | 97/100 → 1/100 |
| 시연이 필요한가 | Ethernet 장면, 기본 동작 함수(primitive), 정확한 상태 | 시연을 주지 않음 | 48/50 → 0/50 |
| 숫자만 고쳐도 되는가 | 시연, 정확한 상태 | 파라미터만 고칠 수 있음 | 글자 200/200 → 2/200, Ethernet 48/50 → 0/50 |
| 실행 기록이 도움이 되는가 | 실제 센서 잡음을 본뜬 평가 조건 | Stage 2 실행 기록을 주지 않음 | 글자 192/200 → 187/200, Ethernet 91/150 → 55/150 |
| 센서 잡음 속에서 연습해야 하는가 | 실제 센서 잡음을 본뜬 평가 조건 | 이상적인 depth로만 연습 | 글자 192/200 → 172/200, Ethernet 91/150 → 11/50 |

가장 깔끔한 비교는 첫 줄이다. 코드도 배치도 같고 한 단계만 다르다. 그 단계를 끈 프로그램은 블록을 평균 1.4개 넣는 데 그쳤고, 100회 중 95회는 남은 블록을 지금 방향 그대로는 하나도 잡을 수 없는 상태에 이르렀다. 돌아간 블록에서 거둔 성공은 다시 잡는 동작 덕분이라고 볼 수 있다. 다만 이 동작은 시연에 없었으므로, 이 결과로 시연의 가치를 판단할 수는 없다. [다시 잡기 실험, p. 6][p6] · [Table 3][p8]

시연이 필요한지는 둘째 줄에서 확인할 수 있는데, 이 실험은 Ethernet에서만 했다. 같은 장면과 기본 동작 함수, 정확한 상태를 받고 시연만 받지 못한 agent는 50회 중 한 번도 성공하지 못했다. 자체 검증기 기준으로는 3회였다. 글자 블록에서는 시연이 꼭 필요하지 않을 수도 있다. 저자들이 [프로그램과 skill을 함께 탐색하는 ASPIRE](/paper/p/2607.00272/)를 다시 구현해 시연 없이 돌렸더니 200개 배치 중 145개를 풀었다. Stage 2는 166개였다. 투입한 비용도 달랐다. 이 탐색은 개발용 실행 약 550회에 새로 처리한 토큰 350만 개를 썼고, stage 3은 약 240회에 최소 2,380만 개를 썼다. 센서 잡음을 단계적으로 높이며 쓴 토큰은 여기서 빠져 있다. [대조 실험, p. 8][p8] · [비교군과 토큰, p. 6][p6]

아래 두 줄의 차이는 Ethernet에서 크다. 실행 기록을 주면 성공률이 24%p 올랐고(같은 배치끼리 비교한 95% 구간 7–41%p), 주로 넘겨주기와 끝까지 꽂기가 나아졌다. 이상적인 depth로 연습한 글자 블록 프로그램에는, 실제 센서를 본뜬 잡음에서 진단용으로 여덟 번 돌려 보고 얻은 규칙 하나가 남아 있었다. 172/200은 잡음을 전혀 겪지 않은 경우보다 조금 유리한 값일 수 있다. 표의 200/200은 시연 때의 원래 장면에서 잰 값이라 앞의 166/200과 다르다. [Table 3][p8]

### 실물 로봇, 다섯 손가락 손, online agent

| 환경 | 비교한 것 | 결과 |
| --- | --- | --- |
| 실물 양팔 그리퍼 로봇, 머리·손목 RGB-D | 고정한 프로그램. Baseline 없음 | 배치 세 개에서 두 단어를 모두 맞췄고 한 번에 7–9분. Ethernet 4/4, 한 번에 2.5–3분. [§6.5][p8] |
| 시뮬레이션 휴머노이드 상체, 7자유도 양팔과 다섯 손가락 손 | 엄지와 검지로 집는 글자 블록. 정확한 상태와 카메라 비교, 손이 닿는 배치 200개 | 정확한 상태 185/200, 카메라 192/200. [§6.3][p6] |
| 시뮬레이션 online agent, Claude Opus 5.5, 글자 배치 20개 | 문서 없음, skill 문서, 성공한 실행 기록 하나를 context로 제공(RoboICL 형식과 GPT-Policy 형식) | 문서 없음 5/20, skill 14/20, 실행 기록 8/20과 7/20. 고정한 프로그램은 19/20. [Table 2][p8] |

Ethernet은 실물과 시뮬레이션의 채점 기준이 다르다. 실물에서는 실행이 끝났을 때 플러그가 포트에 꽂혀 있으면 성공으로 셌다. 시뮬레이션에서는 놓은 뒤에도 빠지지 않는지, 관통이 한도를 넘지 않는지까지 본다. 실물 4/4는 프로그램이 실물에서도 작동한다는 신호다. 시행 수가 적고 기준도 달라 61%와 나란히 놓고 비교하기는 어렵다. 글자 블록은 완성한 배치 세 개만 소개하고 모두 몇 번 시도했는지는 밝히지 않았다. [§6.5][p8]

휴머노이드 실험의 배치는 미리 걸러낸 것이다. Policy의 planner가 모든 블록을 집어서 옮겨 놓을 수 있다고 판단한 배치만 썼고, 후보 여섯 개 중 하나꼴로 통과했다. 거르지 않은 그리퍼 로봇의 배치에서는 정확한 상태를 쓴 중간 버전이 111/200이었다. Agent는 마지막 블록을 넣기 전에 트레이의 블록 줄을 미는 동작도 추가했다. 시뮬레이터의 트레이 바닥은 약 280 mm인데 블록 일곱 개는 281–284 mm를 차지한다. 잘못 만든 모델에 맞춰 생긴 동작인 셈이다. [§6.3][p6] · [트레이 길이, p. 7][p7]

Skill 문서를 받은 Opus 5.5는 episode당 동작 명령이 평균 312개에서 194개로, 토큰 사용량은 cache를 포함한 중앙값 기준 7,600만 개에서 4,800만 개로 줄었다. 형식만 같고 일반적인 내용을 담은 문서를 주면 5/20 그대로였다. Skill을 써도 episode 하나에 한 시간쯤 걸린다. 저자들이 실행 기록을 조사해 보니 도구 사용 규칙을 어긴 경우가 skill이 있을 때 20회 중 15회, 없을 때 4회였다. 시뮬레이터 상태나 채점기에 접근한 흔적은 없었다. 같은 문서를 다른 모델 일곱 개에 주고 DEMOEVO 배치 10개씩 시험하자 네 모델의 성공이 늘었다. Haiku 5.5, Terra, Luna는 문서가 있든 없든 0/10이었다. [§6.4][p7] · [Fig. 6][p8]

## 추가 분석

가져다 쓸 만한 것은 문제를 푸는 순서다. Pose가 정확할 때 동작부터 고치고, 카메라로 바꾼 뒤에는 동작을 한 번 더 고칠 시간을 잡아 둔다. Ethernet에서 입력만 바꿨는데 48/50이 19/50으로 떨어졌다. 정확한 pose에서 잘 되던 동작도 카메라가 잴 수 있는 정밀도에 맞춰 다시 손봐야 했다. [Table 1][p5]

**한계(저자).** Task마다 시연 하나로 한 번만 발전시켰기 때문에, 다시 했을 때 결과가 얼마나 달라질지 알 수 없다. 실물에서 잘 되려면 장면 복원과 카메라 calibration이 정확해야 한다. [§7][p8]

**한계(필자의 판단).** 시연이 필요하다는 근거는 Ethernet에서 나왔다. 글자 블록에서는 탐색 방법과 토큰 예산이 다르기는 해도 시연 없이 시작한 비교군이 이미 145/200을 기록했다.

**확인 제안.** 글자 블록 프로그램을 시연이 있는 조건과 없는 조건에서 각각 여러 번 발전시켜 보자. 정확한 상태, 기본 동작 함수, 토큰 예산은 똑같이 맞춘다. 사용한 토큰에 따라 새 배치의 성공률이 어떻게 변하는지 그려 보면, 시연이 더 좋은 프로그램으로 이어지는지 비슷한 프로그램에 더 빨리 도달하게 하는지 구분할 수 있다.

[p1]: https://arxiv.org/pdf/2612.19550v1#page=1
[p2]: https://arxiv.org/pdf/2612.19550v1#page=2
[p3]: https://arxiv.org/pdf/2612.19550v1#page=3
[p4]: https://arxiv.org/pdf/2612.19550v1#page=4
[p5]: https://arxiv.org/pdf/2612.19550v1#page=5
[p6]: https://arxiv.org/pdf/2612.19550v1#page=6
[p7]: https://arxiv.org/pdf/2612.19550v1#page=7
[p8]: https://arxiv.org/pdf/2612.19550v1#page=8

### 관련 논문

- [RehearseBot이 재구성한 장면에서 코드를 점검하는 방식](/paper/p/2612.24939/)
