---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexHarness: Harness Learning for Dexterous Manipulation"
description: "DexHarness raised GPT-6.3 Astra’s success rate from 44.7% to 76.3% on 300 DexBench scenes. A stalled power driver shows why a second camera angle mattered."
paper_id: "arxiv:2612.42300"
permalink: /paper/p/2612.42300/
comment_id: paper-2612.42300
date: '2026-12-29'
published_on: '2026-12-25'
language: en
comments: true
authors: ["Dongjae Jeon", "Hyunseung Kim", "Kangwook Lee"]
affiliations: ["KRAFTON AI", "Yonsei University", "KAIST", "Ludo Robotics"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42300v1
aliases: ["DexHarness", "Harness Learning"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42300v1
  - label: KRAFTON AI research blog
    url: https://krafton.ai/blog/dexharness/
  - label: Code
    url: https://github.com/krafton-ai/DexHarness
summary: "DexHarness raised success from 44.7% to 76.3% on 300 simulated DexBench scenes by revising the tools and instructions available to a fixed GPT-6.3 Astra. On a refrigerator hinge, a wrist camera revealed why a power driver that looked aligned could still miss the bolt."
summary_ko: "DexHarness는 GPT-6.3 Astra의 가중치를 고정하고 모델이 쓰는 도구와 지침을 고쳐 DexBench simulation 300개 장면에서 success rate를 44.7%에서 76.3%로 높였다. 냉장고 경첩을 조이는 사례에서는 전동 드라이버의 끝이 볼트와 겹쳐 보이는데도 볼트가 조여지지 않는 이유를 wrist camera로 확인한다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.robot-learning, contribution.method, contribution.system, artifact.toolkit, artifact.training-recipe, system.rua, agent.tool-use, agent.code-generation, agent.skill-library, agent.failure-recovery, agent.self-verification, goal.success-improvement, goal.generalization, release.open-code]
featured_tags: [topic.dexterous-manipulation, system.rua, agent.skill-library, eefmodel.wuji-hand, transfer.sim-to-real]
conditions:
  - label: "DexBench v1.0 Train · GPT-6.3 Astra develops shared instructions and tools on six tasks"
    source: "§§3.1–3.2, Fig. 4, Appendix A.1, Algorithm 1, Tables 3–4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.pretraining, traincoverage.multi-task-training, role.verifier, agent.code-generation, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, collectionmethod.scripted-collection, dataunit.episode, split.scene-split, metric.success-rate]
  - label: "DexBench Train · one skill document per task with fixed tools and shared instructions"
    source: "§3.3, Appendix B.1–B.2, Algorithm 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.post-training, agent.skill-library, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.document, split.scene-split, metric.success-rate]
  - label: "DexBench GA · Base · GPT-6.3 and GPT-6.2 Astra on the same 300 starts"
    source: "§§3.1 and 4.1, Fig. 5a, Appendix C.1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-scene, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, modality.force-torque, site.fingertip, origin.simulated, use.policy-input]
  - label: "DexBench GA · shared instructions and tools only · both Astra versions before adding skills"
    source: "§4.1, Fig. 5a, Fig. 7, Appendix C.1, Fig. 12"
    tags: [methodrole.ablation, family.vlm, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-scene, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, modality.force-torque, site.fingertip, origin.simulated, use.policy-input]
  - label: "DexBench GA · simulated RB-Y1 with two WUJI hands · GPT-6.3 Astra and transfer to GPT-6.2 Astra with the same skill library"
    source: "§§3.1 and 4.1–4.3, Figs. 5a and 8, Tables 3–5, Appendix C, Fig. 15"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.controller, role.planner, agent.replanning, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, evalcoverage.multi-domain-evaluation, exposure.held-out, exposure.zero-shot, unseen.unseen-object, unseen.unseen-layout, unseen.unseen-scene, task.grasping, task.pick-and-place, task.assembly, task.insertion, task.tool-use, task.pouring, object.deformable-object, object.clutter, object.sustained-contact, scenario.multi-stage, metric.success-rate, repro.versioned-split]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.touch, modality.force-torque, site.fingertip, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "DexBench v1.0 leaderboard · six reference action models evaluated on the full GA split"
    source: "§4.1, Fig. 5b, Appendix C.1, reference [23]"
    tags: [methodrole.baseline, family.action-model, modelname.pi0-5, modelname.gr00t-n1-7, evalenv.simulation, armcount.bimanual, eefmodel.wuji-hand, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "HandsOn Core-50 · Base with GPT-6.3 Astra · ten episodes on each of eight selected tasks"
    source: "§5.1, Table 1, Appendix D.1, Table 6"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.handson, eef.dexterous-hand, armcount.bimanual, modality.proprioception, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "HandsOn Core-50 · GPT-6.3 Astra with DexBench skills and the native HandsOn action interface"
    source: "§5.1, Table 1, Appendix D.1, Table 6, Fig. 16"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.handson, eef.dexterous-hand, armcount.bimanual, modality.proprioception, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, task.handover, task.pouring, task.pick-and-place, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Real Franka Research 3 and RobotEra XHand1 · Base · five trials each on Shelf Placement and Peg Insertion"
    source: "§5.2, Table 2, Appendix D.2, Fig. 17"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.closed-loop, protocol.closed-loop-rollout, task.pick-and-place, task.insertion, taskname.peg-in-hole, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.touch, modality.force-torque, site.fingertip, origin.measured, use.policy-input]
  - label: "Real Franka Research 3 and RobotEra XHand1 · DexHarness with adapted motion planning and contact detection · five trials per task"
    source: "§5.2, Table 2, Appendix D.2, Fig. 17"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, modality.proprioception, cameraview.multi-view, action.cartesian-pose, execution.closed-loop, protocol.closed-loop-rollout, transfer.sim-to-real, transfer.cross-embodiment-transfer, task.pick-and-place, task.insertion, taskname.peg-in-hole, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.touch, modality.force-torque, site.fingertip, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.42300/images/dexharness-training.png
    alt:
      en: "Shared tools and instructions branch into task-specific skills and reunite in one library used on DexBench, HandsOn and a physical robot."
      ko: "여러 task가 도구와 지침을 공유하고 각자 만든 skill을 한 library에 모아 DexBench와 HandsOn, 실물 로봇에 적용하는 과정."
    caption:
      en: "Follow the blue boxes into the final harness. They stay fixed while each green branch develops a different set of instructions for using them."
      ko: "오른쪽 끝까지 이어지는 파란 상자는 공통 도구와 지침이다. 이 부분을 고정하고 초록색 가지마다 각 task에서 도구를 쓸 절차를 따로 만든다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.42300v1#page=5
  - image: /paper/p/2612.42300/images/dexharness-bolt.png
    alt:
      en: "A power driver appears to touch the bolt from the front. Two diagrams show the door blocking the housing and a second angle that clears it."
      ko: "앞에서 보면 전동 드라이버 끝이 볼트에 닿은 듯하다. 아래 도식은 드라이버 몸체가 문에 걸린 위치와 이를 피한 접근 각도를 보여 준다."
    caption:
      en: "Compare the red gap at the tip with the red dot on the housing. The bottom panels reconstruct the scene from simulator data. The running agent checks a side view from its wrist."
      ko: "끝에 남은 빨간 틈과 몸체 위 빨간 점을 함께 보자. 아래 두 그림은 저자가 simulator 데이터로 복원한 장면이다. 실행 중 모델은 wrist camera의 측면 영상을 확인한다."
    locator: "Fig. 8 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.42300v1#page=9
  - image: /paper/p/2612.42300/images/dexharness-tasks.png
    alt:
      en: "Success rates for fifteen DexBench tasks with three stages of each Astra model and two leaderboard references."
      ko: "DexBench 15개 task에서 두 Astra 모델의 단계별 success rate와 leaderboard의 action model 두 개를 나란히 그린 그래프."
    caption:
      en: "The three blue bars show GPT-6.3 Astra with Base, shared tools and instructions, then the skill library. Only the six starred tasks drove pre-training. Compare M3 and M5 in the manufacturing row."
      ko: "파란 막대 세 개는 GPT-6.3 Astra에 Base, 공통 도구와 지침, skill library까지 차례로 적용한 결과다. 별표가 붙은 여섯 task가 pre-training의 최적화 대상이었다. 제조 분야의 M3와 M5를 비교해 보자."
    locator: "Fig. 12 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.42300v1#page=18
  - image: /paper/p/2612.42300/images/dexharness-hardware.png
    alt:
      en: "Real robot trials show a neighboring box shifting on the shelf and a peg slipping from the hand with Base, alongside successful DexHarness trials."
      ko: "같은 배치에서 Base로 실행할 때 옆 상자가 움직이거나 손에서 peg가 빠진 장면과 DexHarness로 성공한 실물 실험 장면."
    caption:
      en: "In the top row, look at the blue box on the right after release. In the lower row, follow the green peg from the tilt check at turn 20 to the moment it stands on its own."
      ko: "위에서는 손을 뗀 뒤 오른쪽 파란 상자가 움직였는지 보자. 아래에서는 turn 20에 기울기를 확인한 초록색 peg가 손을 뗀 뒤에도 서 있는지 따라갈 수 있다."
    locator: "Fig. 17 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.42300v1#page=22
---

## At a Glance

- **Problem.** A robot can aim a power driver at a bolt, feel resistance and still have a gap between the bit and the bolt head. What should it check before it pushes again?
- **Contribution.** DexHarness improves how a fixed frontier model controls two five-finger hands by changing the software that supplies observations, tools and instructions.
- **Novelty.** A coding agent first develops geometry tools and handling advice across tasks. It then writes separate guides to recognizing and recovering from specific failures. The controller chooses which guides to read.
- **Evidence.** Across the same 300 simulated DexBench scenes, GPT-6.3 Astra succeeded in 44.7% with Base, 60.7% with shared tools and instructions, and 76.3% with the guides added.
- **Limitation.** DexBench pauses while the model thinks. A physical robot tried just two tasks, five times per task and harness. Insertion improved by one success.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What stopped the power driver?

The robot has two bolts to tighten on a refrigerator hinge. It can line up the driver with either bolt. At the outer one, the wrist stops moving. From the head camera, the metal tip looks seated. The model keeps pressing, yet the bolt stays put. What if the resistance comes from another part of the tool? [Section 4.3 and Fig. 8](https://arxiv.org/pdf/2612.42300v1#page=9)

A **harness** is the software between the model and the robot. It presents observations, describes the available tools and runs the calls the model makes. Even the starting version, Base, lets the model look again after moving. On DexBench the simulated RB-Y1 carries two WUJI hands. Two cameras on the head and one on each wrist supply four calibrated RGB views. The model also gets the task, proprioception, fingertip contact forces, the previous command and its measured result, and the remaining time. It can look up old views and notes. The evaluator keeps the true object poses, depth maps, segmentation masks and success signal out of the model’s input. [Section 3.1](https://arxiv.org/pdf/2612.42300v1#page=6) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17)

To move, the model calls `execute_goal` with a target wrist pose and five Cartesian fingertip targets per hand. An inverse kinematics solver translates the desired geometry into joint commands. The controller chooses these targets directly, without calling a separate action model. One call covers 1–30 control steps at 30 Hz, at most a second of simulated motion, with end-effector speed capped at 0.30 m/s. At the next turn the controller can compare the motion it requested with the motion it got. The benchmark’s original time limit still applies. The 30 Hz rate describes the low-level loop. A fresh model decision can take much longer. [Section 2.1](https://arxiv.org/pdf/2612.42300v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.42300v1#page=14) · [Section 7](https://arxiv.org/pdf/2612.42300v1#page=11)

### Which part of the tool reached its target?

Pre-training gives the controller a way to reason about points away from the wrist. For a power driver, the point of interest is the tip. Give `plan_hand` a point fixed relative to the hand, a desired hand orientation and a destination for that point. It computes a wrist pose, checks reachability and estimates how many steps to request. Changing the orientation changes where the wrist must go to put the same tip at the same bolt. The plan can place that point correctly in principle while the housing collides along the way. [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [Bolt example](https://arxiv.org/pdf/2612.42300v1#page=9)

The harness also asks the model to set `expect_touch` for each hand on every move. Unexpected contact stops the corresponding arm and returns control. For example, while picking a lime the model expects no contact en route to the tray, then expects contact as the fingers descend and lift. But a stop alone cannot identify what touched. A shared instruction tells the model to ease the load and check alignment if resistance grows without visible progress. For a bolt, progress means the head advances as the driver turns. [Appendix A.2 and Table 4](https://arxiv.org/pdf/2612.42300v1#page=15)

{% assign bolt = page.figures[1] %}
{% include paper-figure.html figure=bolt lang="en" %}

The authors reconstructed the scene from above using simulator data. The edge of the open freezer door had caught the housing before the tip reached the bolt. During execution the model has to resolve the ambiguity with its own cameras. The bolt guide tells it to enlarge a side view from the wrist camera with `crop` when the wrist stalls. That tool magnifies a region up to eightfold and maps the enlarged pixels back to the original image. If a gap remains, the model withdraws the driver and shifts the handle slightly inward while keeping the tip aimed at the bolt. The new angle clears the door. The model can now bring the bit into contact and check that the bolt advances. The paper gives no fixed gap threshold or numerical handle offset. The benchmark scores the whole fastening task, so clearing the door is only an intermediate result. [Fig. 8 and Section 4.3](https://arxiv.org/pdf/2612.42300v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [Table 5, M3](https://arxiv.org/pdf/2612.42300v1#page=17)

### How does a failure become a reusable instruction?

The authors use GPT-6.3 Astra twice, at maximum reasoning effort to edit the harness and medium effort to control the robot during training. The weights stay fixed throughout. There is no gradient update or action prediction loss in this procedure. The coding agent reads successful and failed executions, can consult demonstrations, and tests changes in simulation. Scores decide which edits survive. The acting model receives no demonstration at inference. [Fig. 4](https://arxiv.org/pdf/2612.42300v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.42300v1#page=14)

For **pre-training**, each task contributes half its Train scenes for development and half for validation. The agent picks two tasks at a time with low success rates and similar rollout durations. An independent reviewer checks for assumptions specific to one task. The agent has six hours per round, up to 40 practice rollouts, 120 scripted simulations and two candidates for validation. The candidate and current harness face the same validation scenes. At least one task must improve and neither can regress. If both candidates qualify, the higher aggregate success rate wins. If neither qualifies, the current harness stays. This rule protects the two selected tasks. The agent can also check others for regressions. [Appendix A.1](https://arxiv.org/pdf/2612.42300v1#page=14)

For **post-training**, the shared tools and instructions stay fixed. Separate runs can now develop one natural-language guide, or skill, per task in parallel. Each has about 1.5 times the compute budget of one pre-training round and up to four validation candidates. A revision survives if it improves that task’s success rate on matched validation scenes. The authors assemble the guides into one library. At the start of an episode the controller gets an index and decides which documents to consult. This is where the instruction to inspect the driver from the side enters the system. [Section 3.3](https://arxiv.org/pdf/2612.42300v1#page=7) · [Algorithm 2](https://arxiv.org/pdf/2612.42300v1#page=16)

The division of labor is worth comparing with [Robota-RSI’s contact check for inserting diffuser reeds](/paper/p/2612.13193/). There, a callable routine detects when measured motion falls short and backs off. The strategy uses contact with the bottle bottom as the cue to release the reed. On the refrigerator, the initial stall prompts a search for the gap. The same symptom calls for a different decision about what to do next. [DexHarness on Robota-RSI](https://arxiv.org/pdf/2612.42300v1#page=5)

## Evidence

### Did the shared tools help beyond the six tasks used to develop them?

DexBench v1.0 keeps the 15 task objectives and changes objects, layouts or physical properties in its generalization split (GA). The authors sample 20 previously unseen scenes per task, stratifying to cover different objects and layouts. Both Astra versions face the same 300 initial states at all three stages. A task success rate counts completed episodes out of 20. One additional completion moves that task by five percentage points. [Fig. 5](https://arxiv.org/pdf/2612.42300v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17)

I converted the blue bars in [Fig. 12](https://arxiv.org/pdf/2612.42300v1#page=18) to counts using that denominator. The first two rows split the simulated GPT-6.3 Astra runs by the asterisks in the figure. The last two rows give the paper’s overall success rates with the same RB-Y1 camera, fingertip force and motion interfaces.

| DexBench GA simulation | Base | Shared tools and instructions | Plus skill library |
| --- | ---: | ---: | ---: |
| Six tasks selected for pre-training | 36/120 | 67/120 | 98/120 |
| Other nine tasks | 98/180 | 115/180 | 131/180 |
| GPT-6.3 Astra, all 300 scenes | 44.7% | 60.7% | 76.3% |
| GPT-6.2 Astra, all 300 scenes | 19.7% | 32.0% | 42.3% |

The shared harness added 48 net successes, 17 of them on tasks outside the six selected for optimization. Those nine tasks still contributed initial scores and were eligible for regression checks. Calling them entirely unseen would overstate the result. Across all 300 scenes the count went from 134 with Base to 182 after pre-training. The library added another 47 net successes, bringing the total to 229. The totals alone cannot identify which individual scenes switched from failure to success or back. The earlier Astra version used the same harness without further optimization. Both controllers belong to one model family. [Algorithm 1](https://arxiv.org/pdf/2612.42300v1#page=14) · [Section 7](https://arxiv.org/pdf/2612.42300v1#page=11)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="en" %}

Bolt fastening (M3) was outside the six. Success rose from 5/20 to 11/20 with the shared harness and to 16/20 with skills, gains of 30 and 25 percentage points. The final controller averaged 41.45 calls to `crop` per episode on M3. That count covers every use of the tool. It cannot tell us how many stalls revealed a gap or how many recoveries saved a trial. Kit packing (M5) went from 17/20 to 20/20 and back to 17/20. Starting a leveling leg by hand (M4) remained at zero throughout. [Figs. 12–13](https://arxiv.org/pdf/2612.42300v1#page=18)

On conveyor picking (L1), one of the six, the largest gain came earlier. Base tried to lift a passing plastic bag with both hands. A shared guideline suggested pinching a fold in deformable material. In the paired example the model tracked the label in two views, planned where to pinch, lifted the fold with one hand and cleared a passing box before releasing the bag into the bin. Success went from 1/20 to 15/20 to 19/20. The simulator paused for inference even on this moving belt. [Fig. 7](https://arxiv.org/pdf/2612.42300v1#page=8) · [Fig. 15c](https://arxiv.org/pdf/2612.42300v1#page=20) · [Section 7](https://arxiv.org/pdf/2612.42300v1#page=11)

Two comparisons set the scope of these gains. The authors took scores for six reference action models from the full GA leaderboard. OpenWAM alpha led that group at 24.8%, so subtracting its score from 76.3% would mix different samples. Also, both agents and action models got inference pauses. [RUABench’s moving egg carton experiment](/paper/p/2612.25287/) illustrates what a clock that keeps running can change. A destination can pass out of reach before the next command arrives. [Fig. 5b](https://arxiv.org/pdf/2612.42300v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17) · [Section 7](https://arxiv.org/pdf/2612.42300v1#page=11)

### Which checks survived a change of hands?

| Setting and observations | Base → DexHarness | What changed |
| --- | --- | --- |
| HandsOn simulation, main and wrist views, palm poses and finger joints | 56.3% → 67.5% over 8 tasks × 10 episodes | Native action interface, same library. One task per category, with shorter runs preferred. [Table 1](https://arxiv.org/pdf/2612.42300v1#page=9) |
| Physical Franka Research 3, right XHand1, three RGB views, proprioception and fingertip forces | Shelf Placement 3/5 → 5/5, up 40 percentage points | The box must fit without moving either neighboring stack. [Table 2](https://arxiv.org/pdf/2612.42300v1#page=10) |
| Same physical arm, hand and inputs | Peg Insertion 1/5 → 2/5, up 20 percentage points | Peg shapes vary. The robot must insert and release the peg. [Appendix D.2](https://arxiv.org/pdf/2612.42300v1#page=19) |

In HandsOn’s Pass Block, the receiving palm began tilted behind the block. The controller leveled it, raised it under the load and opened the left fingers only once both hands supported the block. Success rose from 3/10 to 7/10. Pour Seasonings slipped from 10/10 to 9/10. The average describes eight selected tasks from Core-50. [Table 6](https://arxiv.org/pdf/2612.42300v1#page=19) · [Fig. 16a](https://arxiv.org/pdf/2612.42300v1#page=21)

On hardware, the team adapted motion planning and contact detection to the seven-degree-of-freedom arm and 12-degree-of-freedom hand, using the same settings for both harnesses. Inverse kinematics converted palm and fingertip targets into joint commands. In all five shelf trials DexHarness consulted `shelve_carton.md` about leaving space to withdraw. In the illustrated trial, the model located the lower corners of the box, lifted it over the shelf edge, released it and withdrew straight up when the index finger sensed contact. With Base, the gray box also reached the shelf, but the blue one next to it moved. [Section 5.2](https://arxiv.org/pdf/2612.42300v1#page=10) · [Fig. 17a](https://arxiv.org/pdf/2612.42300v1#page=22)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="en" %}

For the peg, the model chose `plug_connector.md`, written for a simulated connector. At turn 19 the peg looked almost upright, but its upper end lay outside the left image. How could the controller check the tilt? The tool `triangulate` takes matching pixels in two calibrated views and returns a 3D position and the distance between the viewing rays. Having located the lower tip, the model chose a point 15 cm vertically above it. At turn 20 it used `project_point`, which maps a point in the robot’s torso frame into camera views, to see where that imaginary point would fall in the left image. The line from the tip to the projection gave a vertical reference. The visible shaft leaned slightly away from it. Over turns 21–30 the robot straightened the peg, centered the tip and loosened its grasp so the peg slid in. This is one successful example from two completions. [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [Fig. 17b](https://arxiv.org/pdf/2612.42300v1#page=22)

## Further Analysis

For contact-rich tasks I would reuse the distinction between a reason to stop and the observation that justifies the next move. A stalled wrist prompts inspection, and the visible gap tells the controller to change its approach angle.

**Limitation (my reading).** The five additional M3 completions measure the net change after adding the skill library, leaving the contribution of the wrist view unresolved. [Fig. 8](https://arxiv.org/pdf/2612.42300v1#page=9) · [Fig. 12](https://arxiv.org/pdf/2612.42300v1#page=18)

**Proposed check.** Replay matched stalls with the same model, tools and retry budget, vary only the instruction to inspect the side view, and count correct gap detections, unnecessary retreats and completed two-bolt tasks.

### Related Papers

- [How WEDex tested camera calibration on two real five-finger hands with depth already disabled](/paper/p/2612.40532/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 전동 드라이버를 볼트에 맞춰 밀다가 저항이 느껴져도 드라이버 끝과 볼트 머리 사이에는 틈이 남아 있을 수 있다. 다시 밀기 전에 무엇을 확인해야 할까?
- **기여.** DexHarness는 frontier model의 가중치를 고정하고 관측과 도구, 지침을 제공하는 소프트웨어를 고쳐 다섯 손가락이 달린 로봇 손 두 개를 더 잘 제어하게 했다.
- **Novelty.** 먼저 coding agent가 여러 task에서 쓸 기하 계산 도구와 조작 지침을 만든다. 이어 task마다 실패를 알아보고 복구하는 절차를 따로 쓴다. 실행 중에 어떤 절차를 읽을지는 controller가 결정한다.
- **검증.** DexBench simulation에서 GPT-6.3 Astra로 같은 300개 장면을 평가했다. Base의 success rate는 44.7%, 공통 도구와 지침을 추가하면 60.7%, task별 절차까지 더하면 76.3%였다.
- **한계.** DexBench는 모델이 추론하는 동안 멈춘다. 실물에서는 두 task를 각 harness로 다섯 번씩 시도했다. 핀 삽입에서 늘어난 성공은 한 번이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 전동 드라이버를 막은 것은 무엇이었을까?

로봇이 냉장고 경첩의 볼트 두 개를 조여야 한다. 어느 쪽이든 드라이버 끝을 볼트 머리에 맞출 수는 있다. 문제는 바깥쪽 볼트에 다가가다가 손목이 멈췄을 때 생긴다. Head camera 영상에서는 드라이버 끝이 볼트에 맞물린 것처럼 보인다. 모델이 계속 힘을 줘도 볼트는 움직이지 않는다. 드라이버의 다른 부분이 어딘가에 걸렸다면 어떨까? [§4.3과 Fig. 8](https://arxiv.org/pdf/2612.42300v1#page=9)

모델과 로봇 사이에서 관측을 정리해 보여 주고, 쓸 수 있는 도구를 설명하고, 모델의 요청대로 도구를 실행하는 소프트웨어를 **harness**라고 한다. 출발점인 Base에서도 로봇을 움직인 뒤 장면을 다시 볼 수 있다. DexBench의 RB-Y1에는 WUJI 손이 두 개 달려 있다. 머리의 카메라 두 대와 양쪽 손목의 카메라 한 대씩이 보정된 RGB 영상 네 장을 제공한다. 모델은 task 설명과 proprioception, 손끝의 contact force, 직전 명령과 실제로 측정한 결과, 남은 시간도 받는다. 필요하면 앞서 본 영상과 자신이 쓴 메모를 다시 읽는다. 물체의 정답 pose, depth map, segmentation mask, 평가기의 성공 판정은 모델에 주어지지 않는다. [§3.1](https://arxiv.org/pdf/2612.42300v1#page=6) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17)

모델은 손마다 목표 wrist pose 하나와 손끝 다섯 개가 각각 도달할 Cartesian 좌표를 지정해 `execute_goal`을 호출한다. Inverse kinematics solver가 손목과 손끝을 그 위치에 놓기 위한 관절 명령을 계산한다. 목표를 정할 때 모델은 별도의 action model을 호출하지 않는다. 한 번에 30 Hz 기준 1–30 control step을 지정하므로 한 명령으로 움직이는 시간은 simulation에서 최대 1초다. End effector의 선속도 상한은 0.30 m/s다. 다음 차례가 오면 모델은 자신이 지시한 움직임과 실제 움직임을 비교할 수 있다. 각 task에는 원래의 제한 시간이 적용된다. 여기서 30 Hz는 하위 제어 주파수다. 모델이 새 판단을 내리는 데는 이보다 훨씬 긴 시간이 걸릴 수 있다. [§2.1](https://arxiv.org/pdf/2612.42300v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.42300v1#page=14) · [§7](https://arxiv.org/pdf/2612.42300v1#page=11)

### 드라이버 끝을 맞췄는데도 왜 틈이 남을까?

공통 도구를 추가하면 손목에서 떨어진 점을 기준으로 움직임을 계획할 수 있다. 전동 드라이버를 쥐었다면 관심 있는 점은 드라이버 끝이다. `plan_hand`에 손을 기준으로 위치가 고정된 점과 원하는 손의 방향, 그 점을 보낼 위치를 준다. 도구는 필요한 wrist pose를 계산하고, 그곳까지 갈 수 있는지 확인하고, 몇 step이 걸릴지 추정한다. 같은 볼트에 끝을 대더라도 드라이버를 기울이면 손목을 보낼 위치가 달라진다. 계산상 끝이 볼트에 정확히 닿는 자세여도 그 자세로 가는 도중에 몸체가 걸릴 수 있다. [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [볼트 체결 사례](https://arxiv.org/pdf/2612.42300v1#page=9)

공통 도구가 생기면 모델은 움직일 때마다 손별로 접촉을 예상하는지 `expect_touch`에 표시한다. 예기치 않은 접촉이 생기면 해당 팔을 멈추고 모델에 제어권을 돌려준다. 라임을 집을 때는 쟁반에 접근하는 동안 접촉을 예상하지 않다가 과일을 감싸려고 손가락을 내릴 때부터 들어 올릴 때까지는 접촉을 예상한다. 그런데 팔이 멈췄다는 사실만으로는 무엇이 어디에 닿았는지 알기 어렵다. 공통 지침은 저항이 커져도 눈에 보이는 진전이 없다면 힘을 줄이고 정렬을 확인하라고 한다. 볼트가 조여지는지는 드라이버가 돌 때 볼트 머리가 안으로 들어가는지로 판단한다. [Appendix A.2와 Table 4](https://arxiv.org/pdf/2612.42300v1#page=15)

{% assign bolt = page.figures[1] %}
{% include paper-figure.html figure=bolt lang="ko" %}

저자들이 simulator 데이터로 위에서 본 장면을 복원하자 원인이 드러났다. 드라이버 끝이 볼트에 닿기 전에 몸체가 열려 있는 냉동실 문의 모서리에 걸렸다. 실행 중 모델은 로봇에 달린 카메라로 이 상황을 구별해야 한다. 볼트 체결 지침은 손목이 멈추면 `crop`으로 wrist camera에 잡힌 드라이버 끝의 옆모습을 확대하라고 한다. 이 도구는 관심 영역을 최대 8배로 확대하고 확대 영상의 픽셀을 원래 영상 좌표에 대응시킨다. 틈이 남아 있으면 드라이버를 뒤로 뺀 뒤 끝은 계속 볼트를 향하게 두고 손잡이만 조금 안쪽으로 옮긴다. 이렇게 바꾼 각도로 접근하면 몸체가 문을 피해 드라이버 끝이 볼트에 닿는다. 이제 다시 돌렸을 때 볼트 머리가 들어가는지 확인할 수 있다. 논문에는 틈을 판별하는 고정 임곗값이나 손잡이를 옮길 거리가 수치로 제시되지 않는다. 문을 피한 것은 중간 결과다. 평가기는 두 볼트를 조이는 task 전체의 성공 여부를 센다. [Fig. 8과 §4.3](https://arxiv.org/pdf/2612.42300v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [Table 5의 M3](https://arxiv.org/pdf/2612.42300v1#page=17)

### 실패한 경험이 어떻게 다음 실행의 지침이 되는가?

저자들은 학습 중 GPT-6.3 Astra를 두 역할에 쓴다. Harness를 편집하는 coding agent의 reasoning effort는 max, 로봇을 제어하는 모델의 설정은 medium이다. 두 역할 모두 가중치를 고정한다. 이 과정에서 action prediction loss를 계산하거나 gradient로 모델을 갱신하는 단계는 없다. Coding agent는 성공과 실패가 남은 실행 기록을 읽고 필요할 때 demonstration을 참고하며 수정한 내용을 simulation에서 시험한다. 어떤 수정안을 남길지는 점수가 결정한다. Inference 때 로봇을 움직이는 모델에는 demonstration을 제공하지 않는다. [Fig. 4](https://arxiv.org/pdf/2612.42300v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.42300v1#page=14)

**Pre-training**에서는 task별로 Train 장면의 절반을 개발용으로, 나머지 절반을 검증용으로 쓴다. 한 라운드에는 현재 success rate가 낮고 rollout 시간이 비슷한 task 두 개를 고른다. 별도의 검토 agent가 공통 수정안에 특정 task에서만 통하는 가정이 들어갔는지 점검한다. 한 라운드에 주어지는 시간은 6시간이고 연습 rollout은 최대 40회, 스크립트로 실행하는 simulation은 120회까지다. 검증에 올릴 후보는 최대 둘이다. 기존 harness와 후보를 같은 검증 장면에서 실행해 두 task 중 적어도 하나에서 성적이 오르고 어느 쪽에서도 떨어지지 않아야 후보를 채택한다. 둘 다 통과하면 합산 success rate가 높은 쪽을 남기고 둘 다 탈락하면 기존 버전을 유지한다. 이 규칙이 직접 보호하는 범위는 선택한 두 task다. 나머지 task에서도 성적이 떨어졌는지 따로 점검할 수 있다. [Appendix A.1](https://arxiv.org/pdf/2612.42300v1#page=14)

**Post-training**에 들어가면 공통 도구와 지침을 고정한다. 이제 task마다 어떤 상황에서 무엇을 관찰하고 어떻게 고칠지 적은 자연어 문서인 skill을 독립적으로 만들 수 있다. 각 task에 pre-training 한 라운드의 약 1.5배에 해당하는 연산 예산을 배정하고 병렬로 개발한다. 검증 후보는 task당 최대 네 개다. 같은 검증 장면에서 해당 task의 success rate가 올랐을 때 수정안을 남긴다. 이렇게 만든 문서를 한 skill library에 모은다. 매 episode를 시작할 때 제어 모델이 목록을 받아 어느 문서를 읽을지 결정한다. 손목이 멈추면 옆에서 틈을 보라는 구체적인 지침도 이 단계에 들어온다. [§3.3](https://arxiv.org/pdf/2612.42300v1#page=7) · [Algorithm 2](https://arxiv.org/pdf/2612.42300v1#page=16)

이 역할 분담을 [Robota-RSI가 디퓨저 스틱을 병에 넣을 때 접촉을 확인하는 절차](/paper/p/2612.13193/)와 비교해 볼 만하다. Robota-RSI의 공통 도구는 지시한 만큼 움직이지 못하는 시점을 감지해 뒤로 물러난다. 병 바닥에 닿았을 때 스틱을 놓으라는 결정은 task별 지침이 맡는다. 냉장고 앞에서 손목이 멈추면 먼저 틈이 남았는지 살핀다. 똑같이 움직임이 멎어도 다음 행동을 정하려면 그 접촉이 task에서 어떤 의미인지 알아야 한다. [DexHarness의 Robota-RSI 논의](https://arxiv.org/pdf/2612.42300v1#page=5)

## 검증 결과

### 공통 도구를 만들 때 고른 여섯 task 밖에서도 성적이 올랐을까?

DexBench v1.0의 generalization split(GA)에서는 15개 task의 목표를 유지하면서 물체, 배치 또는 물성을 바꾼다. 저자들은 물체와 배치가 다양하게 포함되도록 층화 표집으로 task당 새로운 장면 20개를 뽑았다. 두 Astra 버전 모두 세 단계에서 같은 초기 상태 300개를 사용했다. 각 task의 success rate는 20개 episode 중 완료한 비율이다. 한 번 더 성공하면 해당 task의 성적은 5%p 오른다. [Fig. 5](https://arxiv.org/pdf/2612.42300v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17)

아래 첫 두 행은 필자가 [Fig. 12](https://arxiv.org/pdf/2612.42300v1#page=18)의 파란 막대를 20회 기준으로 성공 횟수로 바꾼 뒤 별표 유무에 따라 합산한 GPT-6.3 Astra의 결과다. 마지막 두 행은 같은 RB-Y1의 카메라와 손끝 힘 입력, 제어 방식을 쓴 두 모델에 대해 논문이 보고한 전체 success rate다.

| DexBench GA simulation | Base | 공통 도구와 지침 추가 | Skill library까지 추가 |
| --- | ---: | ---: | ---: |
| Pre-training에서 선택한 여섯 task | 36/120 | 67/120 | 98/120 |
| 나머지 아홉 task | 98/180 | 115/180 | 131/180 |
| GPT-6.3 Astra 전체 300개 장면 | 44.7% | 60.7% | 76.3% |
| GPT-6.2 Astra 전체 300개 장면 | 19.7% | 32.0% | 42.3% |

공통 도구와 지침을 추가한 뒤 순증한 성공 48회 중 17회는 최적화 대상으로 선택하지 않은 아홉 task에서 나왔다. 다만 이 아홉 task도 초기 성적을 측정했고, 수정 후 성능 하락을 점검할 수 있었다. 학습 내내 한 번도 접하지 않은 task라고 해석하면 근거를 넘어선다. 전체 300개 장면에서 성공 횟수는 Base 때 134회에서 pre-training 후 182회가 됐고, skill library를 더하자 47회 늘어 229회에 이르렀다. 이 합계만으로는 어느 장면에서 실패가 성공으로 바뀌었고 어느 장면에서 반대로 바뀌었는지 알 수 없다. 이전 버전인 GPT-6.2 Astra에도 추가 최적화 없이 같은 harness를 썼다. 두 모델은 한 계열에 속한다. [Algorithm 1](https://arxiv.org/pdf/2612.42300v1#page=14) · [§7](https://arxiv.org/pdf/2612.42300v1#page=11)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="ko" %}

볼트 체결(M3)도 여섯 task에 들지 않았다. 성공은 Base에서 5/20, 공통 도구와 지침을 더하면 11/20, skill까지 더하면 16/20으로 각각 30%p, 25%p 올랐다. 최종 모델은 M3에서 `crop`을 episode당 평균 41.45회 호출했다. 모든 용도의 호출을 합한 값이므로 손목이 멈춘 뒤 실제로 틈을 발견한 횟수나 그 덕분에 실패를 피한 횟수는 구분할 수 없다. 키트 포장(M5)은 17/20에서 20/20으로 올랐다가 다시 17/20으로 내려갔다. 손가락으로 높이 조절용 다리의 나사산을 처음 맞물리는 M4에서는 세 단계 내내 한 번도 성공하지 못했다. [Figs. 12–13](https://arxiv.org/pdf/2612.42300v1#page=18)

여섯 task에 포함된 컨베이어 봉지 집기(L1)는 첫 단계에서 가장 많이 올랐다. Base는 지나가는 비닐봉지를 두 손으로 들어 올리려 했다. 공통 지침은 변형되는 물체라면 접힌 곳을 집어 보라고 권한다. 같은 장면에서 비교한 사례를 보면 모델은 두 시점에서 라벨을 따라가며 어느 지점을 집을지 계획한다. 한 손으로 라벨 근처 주름을 집어 올리고 지나가는 상자를 피해 수거함에 놓는다. 성공은 1/20에서 15/20, 다시 19/20으로 늘었다. 컨베이어가 움직이는 이 task에서도 모델이 추론하는 동안 simulation은 멈췄다. [Fig. 7](https://arxiv.org/pdf/2612.42300v1#page=8) · [Fig. 15c](https://arxiv.org/pdf/2612.42300v1#page=20) · [§7](https://arxiv.org/pdf/2612.42300v1#page=11)

점수를 다른 조건으로 옮겨 읽을 때 두 가지를 확인해야 한다. 저자들은 비교 대상인 action model 여섯 개의 점수를 GA 전체의 leaderboard에서 가져왔다. 그중 가장 높은 OpenWAM alpha의 24.8%와 DexHarness의 76.3%를 바로 빼면 서로 다른 표본이 섞인다. 또 DexBench에서는 agent와 action model 양쪽 모두 추론 중에 시간이 멈춘다. [RUABench에서 달걀을 움직이는 판에 넣는 실험](/paper/p/2612.25287/)을 보면 추론 중에도 시간이 흐르면 무엇이 달라지는지 알 수 있다. 다음 명령이 도착하기 전에 목표 칸이 손이 닿는 범위를 벗어날 수 있다. [Fig. 5b](https://arxiv.org/pdf/2612.42300v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.42300v1#page=17) · [§7](https://arxiv.org/pdf/2612.42300v1#page=11)

### 손이 바뀌어도 어떤 확인 절차를 다시 쓸 수 있었을까?

| 환경과 관측 | Base → DexHarness | 실행 조건 |
| --- | --- | --- |
| HandsOn simulation, 주 카메라와 wrist camera 영상, palm pose와 손가락 관절 위치 | 8개 task를 10회씩 실행해 56.3% → 67.5% | HandsOn의 action interface에 맞추고 기존 library를 유지했다. 범주별로 한 task씩 고르되 시간이 짧은 쪽을 우선했다. [Table 1](https://arxiv.org/pdf/2612.42300v1#page=9) |
| 실물 Franka Research 3, 오른손 XHand1, RGB 영상 세 개와 proprioception, 손끝 힘 | Shelf Placement 3/5 → 5/5, 40%p 상승 | 양옆에 쌓인 상자를 움직이지 않고 사이에 상자를 놓는다. [Table 2](https://arxiv.org/pdf/2612.42300v1#page=10) |
| 같은 실물 팔과 손, 같은 입력 | Peg Insertion 1/5 → 2/5, 20%p 상승 | 시행마다 모양이 달라지는 peg를 맞는 구멍에 넣고 손을 뗀다. [Appendix D.2](https://arxiv.org/pdf/2612.42300v1#page=19) |

HandsOn의 Pass Block 사례에서 블록을 받을 오른손은 손바닥이 기울어진 채 블록 뒤에 있었다. 모델은 손바닥을 수평으로 돌리고 블록 아래로 올렸다. 두 손이 함께 무게를 받친 다음에야 왼손을 폈다. 이 task의 성공은 3/10에서 7/10으로 늘었다. 반대로 양념 붓기(Pour Seasonings)는 10/10에서 9/10으로 줄었다. 위 평균은 Core-50에서 선택한 여덟 task에 해당한다. [Table 6](https://arxiv.org/pdf/2612.42300v1#page=19) · [Fig. 16a](https://arxiv.org/pdf/2612.42300v1#page=21)

실물에서는 7자유도 팔과 12자유도 RobotEra XHand1에 맞게 motion planning과 contact detection을 조정하고 두 harness에 같은 설정을 적용했다. Inverse kinematics로 손바닥과 손끝 목표를 관절 명령으로 바꾼다. 선반에 상자를 놓는 다섯 번의 시행에서 DexHarness는 매번 `shelve_carton.md`를 읽었다. 손을 뺄 공간을 남겨 두는 법을 다룬 문서다. 그림의 시행에서는 상자 아래 모서리 두 곳을 찾아 선반 턱을 넘도록 조금 들어 올린 뒤 상자를 놓았다. 검지에 접촉이 느껴지자 손을 수직으로 빼냈다. Base에서도 회색 상자는 선반에 도착했지만 옆의 파란 상자가 밀렸다. [§5.2](https://arxiv.org/pdf/2612.42300v1#page=10) · [Fig. 17a](https://arxiv.org/pdf/2612.42300v1#page=22)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="ko" %}

Peg를 끼울 때 모델이 선택한 문서는 simulation에서 커넥터를 삽입할 때 쓰던 `plug_connector.md`였다. Turn 19에서 peg는 거의 수직으로 보였다. 문제는 왼쪽 카메라 영상에 윗부분이 잘렸다는 점이다. 끝이 다 보이지 않는데도 기울기를 확인할 수 있을까? `triangulate`는 보정된 두 영상에서 같은 지점을 가리키는 픽셀 좌표를 받아 3D 위치와 두 시선 사이의 거리를 돌려준다. 이 도구로 아래쪽 끝의 위치를 구한 뒤 모델은 그곳에서 수직으로 15cm 위에 가상의 점을 잡았다. Turn 20에는 로봇 몸통 좌표계의 점을 카메라 영상에 투영하는 `project_point`로 그 점이 왼쪽 영상 어디에 맺힐지 계산했다. 아래쪽 끝과 투영점을 잇자 영상에서 수직 방향을 나타내는 기준선이 생겼다. 보이는 부분의 축은 이 선에서 조금 기울어져 있었다. Turn 21–30에 로봇은 peg를 바로 세우고 끝을 구멍 중심에 맞춘 다음 쥔 힘을 풀어 peg가 미끄러져 들어가게 했다. 이 장면은 두 번의 성공 가운데 한 사례다. [Table 3](https://arxiv.org/pdf/2612.42300v1#page=14) · [Fig. 17b](https://arxiv.org/pdf/2612.42300v1#page=22)

## 추가 분석

접촉이 잦은 task에 가져갈 만한 설계는 동작을 멈출 이유와 다음 동작을 결정할 관측을 구분하는 것이다. 손목이 더 움직이지 않으면 상태를 살피고, 옆에서 틈이 보이면 접근 각도를 바꾼다.

**한계(필자의 판단).** M3에서 순증한 성공 다섯 번은 skill library 전체를 더한 결과여서 손목 영상 확인만의 기여는 분리하기 어렵다. [Fig. 8](https://arxiv.org/pdf/2612.42300v1#page=9) · [Fig. 12](https://arxiv.org/pdf/2612.42300v1#page=18)

**확인 제안.** 손목이 멈춘 같은 상태에서 모델과 도구, 재시도 횟수를 고정하고 옆모습을 확인하라는 지침만 넣거나 빼서 틈을 정확히 감지한 횟수와 불필요하게 후퇴한 횟수, 두 볼트를 모두 조인 횟수를 비교해 보자.

### 관련 논문

- [WEDex에서 실물 양손 로봇의 depth 입력을 끈 채 카메라 보정 정보의 효과를 비교한 방법](/paper/p/2612.40532/)
