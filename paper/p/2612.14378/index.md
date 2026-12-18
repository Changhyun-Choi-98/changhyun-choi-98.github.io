---
layout: paper-brief
nav_exclude: true
section: paper
title: "Dataset as Policy: Generalizing Dexterity through Agentic Composition"
description: "Dataset as Policy adapts recorded finger motions with stereo vision and touch. It completed 40 of 50 real robot trials versus 9 for an agent coding every motion."
paper_id: "arxiv:2612.14378"
permalink: /paper/p/2612.14378/
comment_id: paper-2612.14378
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Jingliang Li", "Daoyuan Zhu", "Jindou Jia", "Jiahua Dong", "Tuo An", "Yuxuan Hu", "Yuman Gao", "Jianfei Yang"]
affiliations: ["Sharpa Robotics", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.14378v1
aliases: ["DaP", "SharpaDex v1.0", "Sharpa North", "SharpaWave", "contact snippets", "RAX", "π0.5"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.14378v1
  - label: Project and robot videos
    url: https://jingliangli.com/DaP/
  - label: SharpaDex v1.0 dataset
    url: https://huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0
summary: "DaP lets a coding agent borrow finger motions from SharpaDex demonstrations and fit them to a new object with stereo vision and fingertip touch. Across three unseen bottles, a lighting change and an eight-stage salt task, it completed 40 of 50 real-robot trials, against 9 for an agent writing every motion itself."
summary_ko: "DaP의 coding agent는 SharpaDex 시연에서 손가락 동작을 꺼내 stereo vision과 손끝 촉각으로 새 물체에 맞춘다. 처음 보는 병 세 개, 조명이 바뀐 장면, 여덟 단계로 이어진 소금 옮기기를 실물에서 총 50회 시험해 40회 성공했고, 손가락 동작까지 직접 작성한 agent는 9회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.policy, system.code-as-policy, system.task-and-motion-planning, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, mechanism.retrieval, goal.generalization, release.demo-video]
featured_tags: [system.code-as-policy, datasetname.sharpadex, eefmodel.sharpa-wave, signal.normal-force, agent.skill-library]
conditions:
  - label: "SharpaDex v1.0 · segment 28,993 teleoperated demonstrations of 59 tasks into 211,647 contact snippets"
    source: "§§2.1–2.2, 3.1, Figs. 1–2A, PDF pp. 2–5"
    tags: [datasetname.sharpadex, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, dataunit.contact-event, annotation.action-label, action.joint-position, frame.robot-base-frame, frame.object-frame, cameraview.multi-view, release.open-data]
    sensors:
      - [sensor.optical-tactile, modality.force-torque, signal.6d-wrench, signal.normal-force, site.fingertip, granularity.per-finger, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.head-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
  - label: "DaP · unscrew the caps of three unseen bottles on Sharpa North, 10 trials per bottle"
    source: "§§2.3–3.2, Figs. 3, 4A,D and 5A, PDF pp. 4–6, 9"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, datasetname.sharpadex, trainstage.training-free, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.grasping, task.regrasping, object.intermittent-contact, scenario.tabletop, unseen.unseen-object, unseen.unseen-pose, modality.language, modality.point-cloud, action.policy-code, action.joint-position, action.cartesian-pose, control.position-control, frame.object-frame, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.planner-input, stage.inference-only]
      - [sensor.optical-tactile, modality.touch, signal.normal-force, signal.deformation-field, site.fingertip, granularity.per-finger, origin.measured, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "DaP · move an apple and a block under flashing colored light, 10 trials"
    source: "§§2.3–3.2, Figs. 4A,D and 5B, PDF pp. 4–6, 9"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, datasetname.sharpadex, trainstage.training-free, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, scenario.tabletop, task.pick-and-place, unseen.unseen-scene, robust.visual-shift, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [sensor.optical-tactile, modality.touch, signal.normal-force, signal.deformation-field, site.fingertip, granularity.per-finger, origin.measured, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "DaP · eight-stage salt task assembled from two SharpaDex tasks and agent-written code, 10 trials"
    source: "§§2.4–3.2, Figs. 4B,D and 6A, PDF pp. 5–6, 10"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, datasetname.sharpadex, trainstage.training-free, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, scenario.long-horizon, scenario.multi-stage, scenario.tabletop, task.tool-use, task.wiping, task.pouring, object.granular-material, agent.skill-library, action.policy-code, unseen.unseen-task, unseen.unseen-combination, transfer.cross-task-transfer, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [sensor.optical-tactile, modality.touch, signal.normal-force, signal.deformation-field, site.fingertip, granularity.per-finger, origin.measured, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "RAX · Claude Opus 5.5 and the same robot interface, all motions written through physical exploration"
    source: "§§3.1–3.2, Fig. 4D, PDF pp. 5–7"
    tags: [methodrole.baseline, family.vlm, system.code-as-policy, agent.code-generation, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, action.policy-code, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate]
  - label: "π0.5 baseline · fine-tune on all 59 SharpaDex tasks and evaluate the five physical test cases"
    source: "§§3.1–3.2, Fig. 4D, PDF pp. 5–7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, datasetname.sharpadex, resourcerole.fine-tuning-source, datasource.robot-demonstrations, collectionmethod.teleoperation, learning.imitation-learning, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.real-robot, armcount.bimanual, eefmodel.sharpa-wave, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DaP data collection · place two fruits into bowls at different heights and save 50 verified runs"
    source: "§3.3, Figs. 4C and 6B, PDF pp. 6–7, 10"
    tags: [methodrole.proposed-method, trainstage.training-free, evalenv.real-robot, eefmodel.sharpa-wave, datasource.robot-demonstrations, collectionmethod.policy-rollouts, collectionmethod.autonomous-collection, dataunit.episode, task.pick-and-place, unseen.unseen-task, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
  - label: "π0.5 student · fine-tune on DaP's 50 verified two-bowl demonstrations, then evaluate the same task"
    source: "§3.3, Figs. 4C and 6B, PDF pp. 6–7, 10"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, transfer.distillation, learning.imitation-learning, datasource.robot-demonstrations, collectionmethod.autonomous-collection, resourcerole.fine-tuning-source, traincoverage.single-task-training, evalenv.real-robot, eefmodel.sharpa-wave, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.14378/images/dap-snippet-graph.webp
    alt:
      en: "Force-defined transitions in spoon use feed a snippet graph. Below, stereo geometry, touch and an agent-written task program interact."
      ko: "숟가락을 쥐는 동안의 힘 변화로 만든 snippet graph와 아래쪽의 stereo geometry, 손끝 촉각, agent가 작성한 task program."
    caption:
      en: "Follow the force curve in A from hand closure to release. B shows the two checks when a graph node is called on a new object. The dashed arrow to C returns a failed call to the program writer."
      ko: "A의 힘 곡선에서 손이 닫히고 물체를 놓기까지를 따라가면 graph의 각 node가 어디서 생기는지 보인다. B는 새 물체에서 실행할 때의 시각·촉각 확인 과정이고, C로 가는 점선은 실패한 호출이 agent로 돌아가는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.14378v1#page=3"
  - image: /paper/p/2612.14378/images/dap-contact-frames.webp
    alt:
      en: "The object, contact and wrist frames on a grasped cylinder, with two possible placements of the contact frame."
      ko: "원통을 쥔 손에서 object, contact, wrist frame의 관계와 contact frame을 놓을 수 있는 두 위치."
    caption:
      en: "The light vertices mark the fingertips defining the contact frame. The wrist trajectory is stored relative to that frame. The second panel moves the frame on the object to illustrate the placement the agent can change."
      ko: "손끝 접촉점들이 contact frame을 정한다. 시연의 손목 궤적은 이 frame에 상대적으로 저장된다. 오른쪽은 agent가 원통 위에서 frame을 옮겼을 때 같은 손 자세를 적용할 위치가 어떻게 달라지는지 보여 준다."
    locator: "Fig. 3 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.14378v1#page=4"
  - image: /paper/p/2612.14378/images/dap-bottle-and-lighting-runs.webp
    alt:
      en: "Time-ordered physical runs on three unseen bottles, followed by the apple and block under changing colored light."
      ko: "미지의 병 세 종류에서 뚜껑이 분리되기까지의 사진과, 조명이 바뀌는 동안 사과와 블록을 옮긴 사진."
    caption:
      en: "Read each row from left to right. The right hand releases its pinch between twists while the left steadies the bottle. Each row comes from one recorded run. In the bottom row the two objects have different destinations."
      ko: "각 행은 한 번의 실물 실행을 왼쪽부터 시간순으로 보여 준다. 왼손이 병을 지탱하는 사이 오른손은 비튼 뒤 손가락을 편다. 맨 아래에서는 사과와 블록을 각각 다른 목적지로 옮긴다."
    locator: "Fig. 5 · PDF p. 9"
    source: "https://arxiv.org/pdf/2612.14378v1#page=9"
  - image: /paper/p/2612.14378/images/dap-salt-and-fruit-runs.webp
    alt:
      en: "The eight stages of the spoon-and-towel task above, and DaP and its fine-tuned student placing two fruits below."
      ko: "위는 숟가락과 수건으로 수행한 여덟 단계, 아래는 DaP와 이를 학습한 π0.5가 두 과일을 순서대로 옮기는 장면."
    caption:
      en: "In A, filled dots identify the two demonstration tasks and open dots identify the stages supplied by agent code. In B, compare the same destinations across rows. The top row is DaP and the bottom row is the model trained on its completed runs."
      ko: "A 아래의 채운 점 두 색은 각각 시연의 출처를, 빈 점은 agent가 코드로 작성한 단계를 가리킨다. B는 두 방법에서 과일의 목적지가 같다는 것을 보여 준다. 윗줄이 DaP, 아랫줄이 DaP의 성공 실행으로 학습한 모델이다."
    locator: "Fig. 6 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.14378v1#page=10"
---

## At a Glance

- **Problem.** A demonstration contains the finger movements that loosen a cap and the arm movement that reached a particular bottle. Replaying the whole recording on a different bottle couples two decisions that now require different answers.
- **Contribution.** Dataset as Policy (DaP) keeps contact motions from teleoperation and lets a coding agent decide where and in what order to use them. It reuses those motions without training a policy and writes missing wrist motions, including stirring a spoon.
- **Novelty.** Changes in fingertip force delimit reusable motions. A graph connects compatible hand states, stereo vision places a motion on the target, and touch verifies the contact before the program continues.
- **Evidence.** Across five physical conditions, DaP completed 40/50 trials, RAX completed 9/50 with the same language model and robot interface, and π0.5 fine-tuned on the source demonstrations completed 0/50.
- **Limitation.** The source and test robots had the same hand design. Both coding agents could refine their programs on hardware before evaluation, and one of the three unseen bottles yielded only four successes in ten attempts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What is worth keeping from a cap-opening demonstration?

Watch the middle row of bottles in Figure 5. The left hand supports a narrow-necked glass bottle while the right fingertips pinch and turn the cap. At the end of a twist, the wrist needs enough room to turn again. Turning back while the fingers still grip the cap could undo the previous turn. There are two distinct pieces of knowledge here. One is a demonstrated way to pinch and twist using a 22-degree-of-freedom hand. The other is the rule that decides when that hand can safely reverse direction. DaP takes the first from a recording and implements the second in the task program. [Physical sequence, Fig. 5A](https://arxiv.org/pdf/2612.14378v1#page=9)

The recordings come from SharpaDex v1.0, a public collection of 28,993 teleoperated demonstrations spanning 59 tasks and 300 hours. Consider the trace from just one hand. For each instant, DaP keeps the wrist pose relative to the robot base, the commands to the 22 hand joints and a vector containing one normal force for each of the five fingertips. The dataset records fingertip wrenches, so this normal-force vector selects the part of that signal needed to locate contact. Subtask annotations identify the object class. This gives the extractor enough information to find when an interaction occurred even without the object's pose in the original recording. [Snippet representation and segmentation, §2.2](https://arxiv.org/pdf/2612.14378v1#page=4)

Two crossings of a 1 N threshold by the norm of the five forces anchor each interval of contact. The grasp includes the hand reshaping before the rising crossing and ends at its first stationary finger posture. The release starts when the fingers begin to open and ends at the falling crossing. In between, subtask annotations divide the motion while the object is held, so a scoop and a pour can be retrieved separately. The earlier arm approach belonged to the demonstration's particular layout. DaP discards that approach and plans a new one when the robot sees the target. The extraction yields 56,904 grasp, 99,320 manipulation and 55,423 release snippets. [Segmentation, §2.2](https://arxiv.org/pdf/2612.14378v1#page=4) [Counts, §3.1](https://arxiv.org/pdf/2612.14378v1#page=5)

### How does the next snippet find the cap?

A snippet has a required initial hand state and an expected final state. A state records an empty hand or the class of object held and the set of fingertips touching it. An edge can connect two snippets belonging to the same hand when the first leaves it empty and the next starts empty, or when the two boundary states hold the same class of object. The fingertip sets may differ. A three-finger spoon grasp, for example, can lead to a spoon manipulation from a different demonstration. That edge establishes a candidate sequence. The program still has to connect the wrist poses with collision-checked motion planning and test the kinematic feasibility of each motion before sending it to the robot. [§2.1](https://arxiv.org/pdf/2612.14378v1#page=3) [Task program, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5)

For a new instruction, the coding agent uses the scene images to plan a path for each hand, then writes a Python program to execute those paths. To fill a node, retrieval matches the hand, the action, the object class and an initial state compatible with the hand's last verified state. Grasp candidates are ranked by the difference between the demonstrated and observed sizes of the part to be grasped. For a subsequent manipulation or release, retrieval favors snippets adjacent to the selected grasp in its original demonstration. For the bottle, this produces a familiar finger motion and leaves the location of the cap in the new scene to be determined. [Snippet retrieval, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5)

The system expresses the recorded wrist trajectory in a **contact frame**. Its origin is the centroid of the fingertips in contact. One axis points from the thumb toward the other participating fingertips and a second follows the palm normal after orthogonalization. For a grasp, DaP fixes this frame when all the intended fingertips first make contact. It uses their last contact for a release and the starting instant for a manipulation. Stereo disparity gives a point cloud of the target object, and a simple shape fit estimates the pose of the object and the size of the grasped part. The agent can place the contact frame at the cap rim. In the product `T_bo · T_oc · T_cw(t)`, vision supplies the object pose in the base frame, the agent supplies the contact placement on the object, and the demonstration supplies the time-varying wrist pose relative to that contact. The product gives a new wrist command at each instant. [§2.3 and Fig. 3](https://arxiv.org/pdf/2612.14378v1#page=4)

{% assign frame_figure = page.figures[1] %}
{% include paper-figure.html figure=frame_figure lang="en" %}

A wrist at the correct pose can still leave a finger short of a narrow cap. For each intended fingertip, DaP scales its demonstrated flexion relative to the starting joint command. In `q_cmd,k(t) = q_in,k + α_k [q_k(t) − q_in,k]`, a multiplier of one reproduces the recorded closing. Joints outside those scaled flexion commands follow their recorded trajectories. Before contact, it uses forward kinematics and bisection on that multiplier to aim the fingertip pad slightly inside the fitted shape. After contact, the surface resists the position-controlled finger. The controller increases the multiplier in bounded steps for fingers with insufficient force, seeks a minimum force at each required tip and checks that the forces balance. The tactile deformation map indicates whether each pad meets the object squarely. The 1 N figure above belongs to offline segmentation. The paper describes the execution-time minimum and balance checks without giving their numerical values. [Tactile adaptation, §2.3](https://arxiv.org/pdf/2612.14378v1#page=4) [Contact confirmation](https://arxiv.org/pdf/2612.14378v1#page=5)

Once the left hand has stabilized the bottle, the right hand can repeat its pinch and twist. Between twists, the program reads the fingertip forces to check that the right hand has released the cap before rotating the wrist back for the next pinch. The trial succeeds only when the cap is completely detached and held in the right hand. A failed contact has its own branch. DaP retries the visual and tactile adaptation at another placement. If that attempt also fails, the agent receives the failed call, its cause and the recorded forces and images. It observes the scene again and resumes at that call after changing the snippet, the code or the recovery motion. Figure 5 follows one successful run on each bottle through the removal of the cap. [Retry loop, Fig. 2](https://arxiv.org/pdf/2612.14378v1#page=3) [Recovery from a failed call, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5) [Bottle criterion, §3.2](https://arxiv.org/pdf/2612.14378v1#page=6)

{% assign bottle_figure = page.figures[2] %}
{% include paper-figure.html figure=bottle_figure lang="en" %}

## Evidence

### What produced the 31 additional completions?

The authors tested a Sharpa North with two seven-degree-of-freedom arms, a seven-degree-of-freedom torso and two 22-degree-of-freedom SharpaWave hands. An optical tactile sensor at each fingertip reports a six-axis contact wrench at 30 Hz. The head stereo camera and two wrist cameras record 480 × 480 images at 30 Hz. The 300 hours of source data came from a different unit of the same model, with changes in the mounting, camera placement, table, lighting and background. For the comparison, DaP and RAX used Claude Opus 5.5, the same robot interface and physical access to generate and refine their task programs before evaluation. RAX wrote the finger motions through exploration. The VLA baseline was π0.5 fine-tuned on all 59 source tasks. The resulting methods faced the same tasks, objects and scenes, with object poses varied between trials. [Experimental setup, §3.1](https://arxiv.org/pdf/2612.14378v1#page=5)

| Physical test case | Outcome required for success | DaP | RAX | π0.5 on SharpaDex |
| --- | --- | ---: | ---: | ---: |
| Unseen bottle 1 | Detach cap and hold it in right hand | 9/10 | 0/10 | 0/10 |
| Unseen bottle 2, narrow-necked glass | Same cap criterion | 4/10 | 0/10 | 0/10 |
| Unseen bottle 3 | Same cap criterion | 9/10 | 0/10 | 0/10 |
| Flashing colored light | Apple on plate **and** block in box | 10/10 | 9/10 | 0/10 |
| Salt, spoon and towel | Complete all eight stages through spoon return | 8/10 | 0/10 | 0/10 |
| **Total completed** | **Five conditions, 10 attempts each per method** | **40/50** | **9/50** | **0/50** |

The bottle trials account for 22 of the 31 additional completions over RAX, the salt task accounts for eight, and flashing-light pick and place accounts for one. On pick and place, a grasp and release suffice for each object, and RAX already completed nine trials. Every RAX success came from that row. The four rows requiring repeated cap contact or a long coordinated sequence produced 30/40 for DaP and 0/40 for RAX. This concentration gives the overall 62-percentage-point gap a specific interpretation. A library of demonstrated contact motions, together with the machinery to adapt and verify them, was especially valuable on those tasks. Isolating the contribution of fingertip feedback would require a comparison that keeps the graph and task program fixed while changing tactile adaptation. [Results, Fig. 4D](https://arxiv.org/pdf/2612.14378v1#page=6) [Authors' baseline comparison, §3.2](https://arxiv.org/pdf/2612.14378v1#page=7)

The eight-stage trial lets us see what composition means at the level of a task. The right hand takes a spoon, scoops salt from a dish and pours it into water using snippets from the salt-transfer demonstration. The agent writes a stirring trajectory for the wrist while the hand retains the spoon. The left hand grasps a towel and wipes the spoon using contact motions originally demonstrated to clean a knife. The agent writes the trajectories for separating the hands and returning the spoon to its holder. A run reaching the wipe still has two stages to pass. In the flashing-light task, the left hand takes the apple from the box to the plate and the right puts the block in the box. Its snippets come from three source tasks involving a fruit basket, block stacking and a ball in a box. Those two tasks test different combinations of reuse, and their scores reflect different completion criteria. [Fig. 4A,B and §3.2](https://arxiv.org/pdf/2612.14378v1#page=6) [Eight stages, Fig. 6A](https://arxiv.org/pdf/2612.14378v1#page=10)

### How could π0.5 succeed after scoring zero?

DaP stores a successful snippet and its placement under the object on which they worked. A later task involving that object can retrieve the pair. When every contact is verified, the entire run can also be saved in the original dataset format and segmented again to add nodes to the graph. The authors used another output of this process as training data. On a new task, DaP placed an apple in an upper bowl and a lemon in a lower bowl. The authors report 10/10 successful evaluation trials and a collection of 50 verified executions for training. Before fine-tuning π0.5, the authors removed the intervals when the robot idled while the agent reasoned. The resulting VLA completed 9/10 trials on that same two-bowl task and finished faster than DaP. Section 3.3 reports the direction of the speed difference without a duration or speedup factor. [Object-centric memory, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5) [Data engine, §3.3](https://arxiv.org/pdf/2612.14378v1#page=7)

The 0/50 result concerns a VLA trained on the original 59 tasks and asked to generalize to five test conditions. The 9/10 result concerns a VLA given 50 demonstrations of the very task on which it was scored. It establishes that verified agent runs can replace new human demonstrations for that particular task. It leaves open how far the resulting student transfers to another object, another order of actions or another kitchen layout. [Fig. 4C,D](https://arxiv.org/pdf/2612.14378v1#page=6)

{% assign transfer_figure = page.figures[3] %}
{% include paper-figure.html figure=transfer_figure lang="en" %}

## Further Analysis

A transferable design choice is to store the contact that one hand should achieve as part of a skill's interface. A planner can then combine motions across demonstrations, while the executor has a physical observation with which to decide whether the next motion may begin. [§§2.1–2.4](https://arxiv.org/pdf/2612.14378v1#page=3)

**Limitation (this review).** The four successes on the narrow-necked bottle make it important to separate placement, initial pinch and release-before-return failures. Figure 4 reports task totals and Figure 5 shows one execution per bottle, so neither localizes the six failed attempts. [Fig. 4D](https://arxiv.org/pdf/2612.14378v1#page=6) [Fig. 5A](https://arxiv.org/pdf/2612.14378v1#page=9)

**Proposed check.** With the same bottles, starting poses, retrieved snippets and planned wrist paths, compare geometry-only closing against tactile adjustment and log the first failed contact check alongside the final task outcome.

### Related Papers

- [How Contact Trajectory Prompting follows a single tactile demonstration](/paper/p/2610.18848/)
- [How TouchMem ties tactile readings to reusable code](/paper/p/2612.01109/)
- [How DexMem remembers fingertip events after contact ends](/paper/p/2612.21537/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 병뚜껑을 연 시연에는 뚜껑을 느슨하게 만든 손가락 동작과 그 병이 있던 위치까지 팔을 뻗은 궤적이 함께 들어 있다. 병이 바뀌면 앞의 기술은 쓸 수 있어도 접근 위치는 다시 정해야 한다.
- **기여.** Dataset as Policy(DaP)는 원격조작 시연에서 접촉 동작을 꺼내고, coding agent가 어느 물체의 어디에 어떤 순서로 쓸지 정한다. 숟가락으로 젓기처럼 시연에 없는 손목 동작은 agent가 코드로 채운다. 이 프로그램을 실행하는 데 새 policy 학습은 필요하지 않다.
- **Novelty.** 손끝 힘의 변화로 동작의 경계를 찾고, 앞뒤 손 상태가 이어지는 동작들로 graph를 만든다. 실행할 때는 stereo vision으로 접촉 위치를 잡고, 실제로 목표 접촉이 생겼는지 손끝 촉각으로 확인한다.
- **검증.** 실물 다섯 조건에서 DaP는 40/50회 성공했다. 같은 언어 모델과 로봇 인터페이스로 손가락 동작까지 작성한 RAX는 9/50회, 원래 시연으로 fine-tuning한 π0.5는 0/50회였다.
- **한계.** 시연 수집기와 평가 로봇은 같은 손을 썼다. 두 coding agent 모두 평가 전에 실물에서 프로그램을 다듬었고, 처음 보는 병 세 개 중 하나에서는 DaP도 10회 중 4회만 뚜껑을 열었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 병을 연 시연에서 어떤 동작을 가져올까?

그림 5 가운데 행을 보면 왼손이 목이 좁은 유리병을 지탱하고 오른손 손끝이 뚜껑을 집어 비튼다. 한 번 비튼 손목으로 계속 병을 열려면, 다시 돌릴 여유가 생기도록 손목을 반대 방향으로 돌려놓아야 한다. 이때 손가락이 뚜껑을 계속 누르고 있으면 방금 풀었던 방향의 반대로 뚜껑도 함께 돌아갈 수 있다. 여기에는 성격이 다른 두 가지 지식이 필요하다. 하나는 22자유도 손에서 어느 관절들을 함께 움직여 뚜껑을 집고 돌릴지다. 다른 하나는 손목을 되돌려도 되는 시점을 판단하는 규칙이다. DaP는 시연에서 첫 번째 지식을 가져오고 두 번째는 task program에 넣는다. [병을 열 때의 손 동작, 그림 5A](https://arxiv.org/pdf/2612.14378v1#page=9)

SharpaDex v1.0은 59개 과제의 원격조작 시연 28,993개를 모은 공개 데이터다. 총 300시간 분량이다. 이 중 한 손의 시간축만 따라가 보자. DaP가 각 시점에 보존하는 것은 로봇 base 기준의 손목 pose, 22개 손 관절의 command, 다섯 손끝에서 각각 읽은 normal force다. 손끝 센서가 기록한 6축 contact wrench 중 접촉이 시작되고 풀리는 순간을 찾는 데 쓸 값으로 손끝별 normal force를 고른 것이다. 어떤 물체를 다루는지는 원래 시연에 붙은 subtask annotation에서 읽는다. 시연의 물체 pose를 몰라도, annotation과 힘의 변화만으로 어느 종류의 물체와 언제 접촉했는지 구간을 나눌 수 있다. [시연의 표현과 분할, §2.2](https://arxiv.org/pdf/2612.14378v1#page=4)

구체적으로는 다섯 힘으로 만든 벡터의 크기가 1 N을 넘는 순간과 다시 그 아래로 내려가는 순간을 접촉 구간의 기준으로 삼는다. Grasp snippet에는 첫 접촉 전에 물체에 맞게 손 모양을 준비하는 동작부터 손가락 자세가 처음 안정될 때까지를 넣는다. Release snippet은 손가락을 펴기 시작할 때부터 접촉이 사라질 때까지다. 그 사이 물체를 쥔 채 이루어지는 동작은 subtask annotation을 따라 나눈다. 같은 숟가락을 계속 쥐었더라도 소금을 뜨는 동작과 붓는 동작을 따로 찾을 수 있는 이유다. 손 모양을 잡기 전의 팔 접근 궤적은 원래 탁자에서 물체가 놓였던 위치에 좌우되므로, 새 실행에서 다시 계획한다. 이 과정을 양손 각각에 적용해 grasp 56,904개, manipulation 99,320개, release 55,423개를 얻었다. [접촉 구간 분할, §2.2](https://arxiv.org/pdf/2612.14378v1#page=4) [개수, §3.1](https://arxiv.org/pdf/2612.14378v1#page=5)

### 저장해 둔 손동작을 어떻게 새 뚜껑에 맞출까?

각 snippet에는 시작할 때 필요한 손 상태와 끝나고 나서 기대하는 손 상태가 붙는다. 상태에는 손이 비어 있는지, 무언가를 쥐었다면 물체의 class와 접촉 중인 손끝의 집합이 들어간다. 같은 손에서 앞 동작이 빈손으로 끝나고 다음 동작이 빈손에서 시작하면 graph에서 둘을 연결할 수 있다. 경계에서 같은 class의 물체를 쥔 경우에도 연결한다. 이때 두 시연의 손끝 집합까지 일치할 필요는 없다. 예컨대 세 손가락으로 숟가락을 쥔 시연 다음에 다른 시연의 숟가락 조작을 후보로 붙일 수 있다. 실제로 이어서 실행하려면 두 손목 자세 사이에 충돌 없는 이동 경로가 있어야 한다. DaP는 동작을 보내기 전에 로봇 기구학으로 가능한지도 검사한다. [손 상태와 graph의 간선, §2.1](https://arxiv.org/pdf/2612.14378v1#page=3) [경로 실행, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5)

새 지시가 들어오면 coding agent는 장면 영상과 지시를 보고 왼손 경로와 오른손 경로를 정하고 이를 실행할 Python 프로그램을 작성한다. 경로의 각 자리에 실제 snippet을 넣을 때는 어떤 손인지, 할 동작과 물체 class가 맞는지, 현재 확인된 손 상태와 시작 상태가 이어지는지를 본다. 여러 grasp가 후보라면 원래 쥐었던 부위의 크기와 지금 보이는 부위의 크기가 가까운 것을 우선한다. 이어질 manipulation이나 release는 선택한 grasp와 원래 시연에서 이웃했던 동작을 우선한다. 이렇게 병뚜껑을 집는 법을 찾은 다음에는, 그 시연의 손목이 이번 장면에서 어디를 지나야 하는지 결정해야 한다. [Snippet retrieval, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5)

여기서 **contact frame**은 손목 움직임을 접촉점에 상대적으로 기록하는 좌표계다. 원점은 접촉 중인 손끝들의 중심이다. 한 축은 엄지 끝에서 다른 접촉 손끝들의 중심을 향하고, 손바닥 법선을 그 축과 직교하도록 조정해 또 한 축을 잡는다. Grasp라면 예정한 손끝들이 처음으로 모두 닿은 순간을 기준으로 frame을 고정한다. Release는 그 손끝들이 마지막으로 함께 닿아 있는 순간, manipulation은 동작의 시작 시점을 사용한다. 새 물체에서는 stereo 영상의 시차로 point cloud를 얻고 단순한 기하 형상을 맞춰 물체 pose와 잡을 부위의 크기를 추정한다. 그러면 agent는 뚜껑 테두리처럼 물체 위의 구체적 위치에 contact frame을 놓을 수 있다. 식 `T_bo · T_oc · T_cw(t)`에서 첫 항은 vision이 얻은 base 기준 물체 pose, 둘째 항은 agent가 정한 물체 기준 접촉 위치와 방향, 마지막 항은 시연에서 가져온 접촉 기준 손목 궤적이다. 세 항을 합성한 값이 매 시점 로봇에 보낼 새 손목 pose가 된다. [좌표계와 변환식, §2.3·그림 3](https://arxiv.org/pdf/2612.14378v1#page=4)

{% assign frame_figure = page.figures[1] %}
{% include paper-figure.html figure=frame_figure lang="ko" %}

손목을 테두리까지 정확히 보냈더라도 새 뚜껑이 더 좁으면 어떤 손가락은 표면까지 닿지 않는다. DaP는 접촉해야 할 각 손가락에 대해 시작 관절값에서 시연 중 얼마나 더 굽혔는지 구한 뒤, 그 변화량에 손가락별 배율을 곱한다. 식 `q_cmd,k(t) = q_in,k + α_k [q_k(t) − q_in,k]`에서 배율 1이면 시연 때와 같이 닫힌다. 이 굽힘 조정의 대상이 아닌 다른 관절은 원래 기록한 명령을 따른다. 접촉 전에는 forward kinematics와 이분 탐색으로 손끝 패드가 추정한 표면의 약간 안쪽에 오도록 배율을 정한다. 실제 표면에 닿으면 position control을 받는 손가락은 물체에 막히고, 더 닫으라는 명령은 힘의 증가로 이어진다. 힘이 부족한 손가락만 제한된 크기의 단계로 더 닫아 필요한 손끝마다 최소 힘을 내는지, 손끝 사이의 힘이 균형을 이루는지 확인한다. Tactile deformation map에서는 패드가 물체에 제대로 맞닿았는지 본다. 앞에서 나온 1 N은 시연을 자를 때 쓴 값이다. 실행 중의 손끝별 최소 힘과 균형에 대해서는 논문이 판정 원리를 기술했다. [손가락별 배율, §2.3](https://arxiv.org/pdf/2612.14378v1#page=4) [힘과 deformation map 검증](https://arxiv.org/pdf/2612.14378v1#page=5)

병을 지탱하는 왼손의 접촉이 잡히면 오른손이 뚜껑을 집고 비트는 동작을 반복할 수 있다. 한 번 비틀고 나면 프로그램은 오른손 손끝의 힘을 읽어 뚜껑을 놓았는지 확인한 뒤에야 다음 파지를 위해 손목을 되돌린다. 뚜껑이 병에서 완전히 분리되고 오른손에 들려 있어야 그 trial이 성공이다. 접촉 자체가 성립하지 않았을 때는 다른 위치에서 시각·촉각 적응을 다시 실행한다. 거기서도 실패하면 원인, 기록한 힘과 영상, 실패한 호출이 agent에 돌아간다. Agent는 장면을 다시 관측하고 snippet을 바꾸거나 코드를 고치거나 recovery motion을 넣은 뒤 실패했던 호출부터 재개한다. 그림 5의 사진은 병별로 이 과정을 거쳐 뚜껑을 분리한 실행 한 건씩을 시간순으로 보여 준다. [재시도 경로, 그림 2](https://arxiv.org/pdf/2612.14378v1#page=3) [실패한 호출의 재개, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5) [병 과제의 성공 조건, §3.2](https://arxiv.org/pdf/2612.14378v1#page=6)

{% assign bottle_figure = page.figures[2] %}
{% include paper-figure.html figure=bottle_figure lang="ko" %}

## 검증 결과

### RAX보다 31회 더 성공한 차이는 어느 과제에서 나왔나?

저자들은 7자유도 팔 두 개와 7자유도 몸통에 22자유도 SharpaWave 손 두 개를 단 Sharpa North에서 자체 과제를 평가했다. 손끝마다 장착된 optical tactile sensor가 30 Hz로 6축 contact wrench를 출력하고, 머리의 stereo camera와 손목 카메라 두 대가 480 × 480 영상을 30 Hz로 기록한다. 원래 300시간의 시연은 같은 모델의 다른 로봇에서 수집했다. 실험실 탁자와 배경, 조명, 로봇 장착 상태와 카메라 배치가 달라졌다. RAX와 DaP는 같은 Claude Opus 5.5와 로봇 인터페이스를 사용했고 평가 전에 두 agent 모두 실물에서 task program을 작성하고 다듬었다. RAX는 시연을 받지 않고 실물 탐색으로 손가락 동작까지 작성했다. VLA baseline인 π0.5는 SharpaDex의 59개 과제 전체로 fine-tuning했다. 세 방법에 같은 과제·물체·장면을 주고 trial 사이에는 물체 pose를 바꿨다. [실물 플랫폼·학습·평가 조건, §3.1](https://arxiv.org/pdf/2612.14378v1#page=5)

| 실물 평가 조건 | 성공으로 센 결과 | DaP | RAX | SharpaDex로 학습한 π0.5 |
| --- | --- | ---: | ---: | ---: |
| 처음 보는 병 1 | 뚜껑을 분리해 오른손에 듦 | 9/10 | 0/10 | 0/10 |
| 병 2, 목이 좁은 유리병 | 같은 뚜껑 기준 | 4/10 | 0/10 | 0/10 |
| 처음 보는 병 3 | 같은 뚜껑 기준 | 9/10 | 0/10 | 0/10 |
| 색 조명이 번쩍이는 집어 옮기기 | 사과는 접시에, 블록은 상자에 놓음 | 10/10 | 9/10 | 0/10 |
| 소금·숟가락·수건 | 숟가락을 되돌려 놓기까지 8단계 모두 완료 | 8/10 | 0/10 | 0/10 |
| **전체 성공 횟수** | **다섯 조건에서 방법당 각 10회 시도** | **40/50** | **9/50** | **0/50** |

DaP가 RAX보다 더 많이 완료한 31회 중 22회는 병 세 개에서, 8회는 소금 과제에서, 1회는 조명을 바꾼 집어 옮기기에서 나왔다. 집어 옮기기는 각 물체를 잡았다가 놓으면 되어 RAX만으로도 10회 중 9회 성공했다. RAX가 낸 성공은 전부 이 조건에 모여 있다. 병을 반복해서 비틀거나 긴 순서로 양손을 조정해야 했던 나머지 네 조건을 합치면 DaP가 30/40회, RAX가 0/40회다. 전체 success rate 차이 62%p는 조건마다 고르게 생긴 효과와는 다른 모습이다. 이 비교에서는 시연의 접촉 동작을 가져와 새 물체에 맞춘 뒤 확인하는 일련의 과정이 특히 필요한 곳을 짚을 수 있다. 그중 실시간 손끝 피드백만으로 얻은 차이를 수치화하려면 같은 graph와 task program에서 촉각 적응의 유무를 바꿔야 한다. [조건별 결과, 그림 4D](https://arxiv.org/pdf/2612.14378v1#page=6) [Baseline에 대한 저자 해석, §3.2](https://arxiv.org/pdf/2612.14378v1#page=7)

8단계 소금 과제는 여러 시연을 합친다는 말이 실제로 어떤 연결을 뜻하는지 보여 준다. 오른손이 숟가락을 잡아 접시의 소금을 뜨고 물에 붓는다. 1–3단계는 숟가락으로 두 컵 사이에 소금을 옮긴 시연에서 왔다. 4단계에서는 오른손이 숟가락을 쥔 상태를 유지하고 agent가 작성한 손목 궤적으로 물을 젓는다. 5–6단계에서 왼손이 수건을 집고 오른손이 든 숟가락을 닦는다. 이 접촉 동작의 출처는 수건으로 칼을 닦은 시연이다. 마지막 7–8단계는 양손을 떼고 숟가락을 거치대에 되돌리는 코드다. 숟가락을 닦는 데까지 성공했더라도 마지막 두 동작이 끝나야 1회의 성공이 된다. 반면 조명이 바뀐 과제에서는 왼손이 상자에서 사과를 꺼내 접시에 놓고 오른손이 블록을 상자에 넣으면 된다. 과일을 바구니에 놓기, 블록을 옮겨 쌓기, 공을 상자에 넣기라는 세 시연에서 필요한 동작을 꺼냈다. 같은 graph를 사용하더라도 어떤 동작을 새로 써야 하는지와 최종 성공 판정은 두 과제에서 달랐다. [두 과제의 구성, 그림 4A·B와 §3.2](https://arxiv.org/pdf/2612.14378v1#page=6) [8단계 실행 사진, 그림 6A](https://arxiv.org/pdf/2612.14378v1#page=10)

### 앞에서 0/50이었던 π0.5가 다른 실험에서는 어떻게 9/10을 기록했나?

DaP는 성공한 snippet과 접촉 위치를 그 동작을 적용했던 물체에 연결해 저장한다. 다음 과제에서 같은 물체가 필요하면 그 기록을 불러올 수 있다. 모든 접촉을 검증한 실행은 원래 데이터와 같은 형식으로 통째로 저장할 수 있고, 다시 접촉 구간으로 분할하면 graph에 새 node가 생긴다. 저자들은 이 기록을 다른 모델에 줄 시연으로도 활용했다. 새 과제는 사과를 위쪽 그릇에, 레몬을 아래쪽 그릇에 담는 것이다. 저자들은 DaP의 성공률을 10/10으로 보고했고 학습용으로 검증된 실행 50개를 모았다. Agent가 추론하는 동안 로봇이 멈춰 있던 구간을 잘라낸 뒤 이 50개로 π0.5를 fine-tuning했다. 그렇게 학습한 VLA는 같은 두 그릇 과제에서 9/10회 성공했고 완료 시간도 DaP보다 짧았다. §3.3은 완료 시간이 짧아졌다고 보고하며, 수치로 제시한 비교는 성공 횟수다. [Object-centric memory, §2.4](https://arxiv.org/pdf/2612.14378v1#page=5) [Data engine, §3.3](https://arxiv.org/pdf/2612.14378v1#page=7)

0/50은 원래 59개 과제로 학습한 VLA가 다섯 평가 조건에 얼마나 일반화했는지를 잰 값이다. 9/10은 새 과제를 실제로 수행한 시연 50개를 VLA에 제공하고 바로 그 과제를 평가한 값이다. 여기서 확인한 것은 사람이 새로 원격조작을 하지 않아도 agent의 검증된 실행이 특정 과제를 가르칠 학습 데이터가 될 수 있다는 점이다. 이를 배운 모델이 또 다른 물체나 동작 순서, 달라진 탁자 배치로 옮겨가는 범위는 후속 평가의 대상이다. [학습 데이터와 평가 과제가 다른 두 결과, 그림 4C·D](https://arxiv.org/pdf/2612.14378v1#page=6)

{% assign transfer_figure = page.figures[3] %}
{% include paper-figure.html figure=transfer_figure lang="ko" %}

## 추가 분석

다른 시스템에도 적용할 만한 설계는 한 손이 어떤 접촉 상태에 도달해야 하는지를 skill의 인터페이스에 포함하는 것이다. 그러면 planner는 서로 다른 시연의 동작을 연결할 수 있고, executor는 다음 동작을 시작할 물리적 근거를 손끝에서 확인할 수 있다. [§§2.1–2.4](https://arxiv.org/pdf/2612.14378v1#page=3)

**한계(필자의 판단).** 목이 좁은 병의 4/10이라는 결과를 이해하려면 접촉 위치 선정, 첫 파지, 손목 복귀 전의 해제 중 어디서 실패했는지 알 필요가 있다. 그림 4에는 과제별 합계가, 그림 5에는 병당 실행 한 건이 실려 있어 실패한 여섯 번을 특정 단계에 배정할 근거는 부족하다. [그림 4D](https://arxiv.org/pdf/2612.14378v1#page=6) [그림 5A](https://arxiv.org/pdf/2612.14378v1#page=9)

**확인 제안.** 같은 병·시작 pose·snippet·손목 계획을 두고 기하 정보로 정한 손가락 닫힘만 쓰는 조건과 촉각으로 닫힘을 조정하는 조건을 비교한다. 처음으로 통과하지 못한 접촉 검사와 최종 성공 여부를 함께 기록하면 어느 단계에서 차이가 생겼는지 알 수 있다.

### 관련 논문

- [Contact Trajectory Prompting이 하나의 촉각 시연을 따라가는 방법](/paper/p/2610.18848/)
- [TouchMem이 촉각 기록과 재사용 가능한 코드를 연결하는 방법](/paper/p/2612.01109/)
- [DexMem이 접촉이 끝난 뒤에도 손끝에 가해진 자극을 기억하는 방식](/paper/p/2612.21537/)
