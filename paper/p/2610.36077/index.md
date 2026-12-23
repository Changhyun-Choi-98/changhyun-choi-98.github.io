---
layout: paper-brief
nav_exclude: true
section: paper
title: "The Trinity: Capability-Driven Recursive Self-Improvement for Multimodal Agents"
description: "The Trinity reached 6/10 on each of two robot tasks after simulator practice. Why did lifting a cup in simulation and pushing it aside on hardware both count?"
paper_id: "arxiv:2610.36077"
permalink: /paper/p/2610.36077/
comment_id: paper-2610.36077
date: 2026-12-23
published_on: 2026-10-26
language: en
comments: true
authors: ["Weidong Tang", "Ruiheng Wang", "Jingxuan Zhang", "Hexin Wang", "Haoyuan Chen", "Zhengfeiyang Zhang", "Yixing Ma", "Zichen Jiang", "Ziyu Guo", "Haodong Li", "Zhengbo Jiao", "Zhiqing Cui", "Xinxiang Yin", "Shuo Liang", "Zhenglin Wan", "Hongzhan Lin", "Wangbo Zhao", "Kaipeng Zhang", "Pengfei Zhou", "Odin Zhang", "Yang You"]
affiliations: ["InfRec", "The Hong Kong University of Science and Technology", "Tongji University", "National University of Singapore", "University of California, Berkeley", "The Chinese University of Hong Kong", "The University of Hong Kong", "Shanghai Innovation Institute"]
venue: "arXiv preprint (cs.AI, cs.CV)"
paper_version: v3
paper_url: https://arxiv.org/abs/2610.36077v3
aliases: ["The Trinity", "Trinity Studio", "Capability-Driven Real2Sim2Real", "Capability-Aware Harness Router"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2610.36077v3
  - label: Project
    url: https://trinity-rsi.github.io/
  - label: Code and Trinity Studio
    url: https://github.com/InfRec-Cardinal/The-Trinity
summary: "The Trinity lets agents share rules for deciding when they have seen enough to act. With the model fixed and five simulator trials per configuration and task, success rose from 0/10 to 6/10 on each of two real robots."
summary_ko: "The Trinity는 행동을 결정하기에 관측 근거가 충분한지 판단하는 절차를 여러 과제에서 공유한다. 모델을 고정하고 과제와 실행 구성별로 시뮬레이션에서 5회씩 연습한 뒤, 두 실물 로봇 과제에서 각각 0/10이던 성공 횟수가 6/10으로 늘었다."
paper_format: method
paper_tags: [domain.machine-learning, domain.robotics, topic.embodied-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.method, contribution.tool, artifact.toolkit, artifact.taxonomy, goal.generalization, goal.success-improvement]
featured_tags: [topic.agentic-robotics, agent.skill-library, role.router, transfer.cross-task-transfer, transfer.sim-to-real]
conditions:
  - label: "Creator, Explorer and Evolver · four rounds on 11 capability nodes with frozen Claude Opus 5"
    source: "§§2–3.4, §4.1, Apps. B–C and E.2, Figs. 8–10, 59–60"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, mechanism.iterative-refinement, role.planner, role.executor, role.verifier, agent.tool-use, agent.code-generation, agent.episodic-memory, traincoverage.multi-domain-training, traincoverage.multi-task-training, datasource.synthetic-data, collectionmethod.synthetic-generation, dataunit.trajectory, transfer.cross-task-transfer]
  - label: "Trinity Studio · editable capability trees, interactive levels and module registries"
    source: "§3.6, App. F, Figs. 71–77 and linked project repository"
    tags: [release.open-code, release.simulator-assets, repro.environment-spec]
  - label: "Base Harness and alternative organizations · original tasks and synthetic worlds"
    source: "§4.2, Tables 2 and 4, App. D"
    tags: [methodrole.baseline, family.vlm, adapt.frozen-backbone, evalenv.software-benchmark, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Module and skill ablations · first iteration and matched module interventions on Train"
    source: "§§4.2 and 4.5, Tables 2, 4 and 6"
    tags: [methodrole.ablation, probe.controlled-ablation, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "Full self-routing · deployable selection on 28 Train and 18 Unseen benchmarks"
    source: "§3.5, Eqs. 8–9, §4.4, Table 5 and App. A"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.router, agent.episodic-memory, mechanism.retrieval, modality.language, agent.skill-library, transfer.cross-task-transfer, scenario.long-horizon, evalcoverage.multi-task-evaluation, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Random and retrospective Oracle · iteration-four selection references"
    source: "§4.4, Table 5"
    tags: [methodrole.baseline, role.router, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Router ablation · public information with and without capability descriptions and experience"
    source: "§4.4, Table 5"
    tags: [methodrole.ablation, role.router, probe.controlled-ablation, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "SOON · simulated G1, base configuration, one route and ten episodes"
    source: "§4.6, Tables 7 and 9, App. E.3, Fig. 67"
    tags: [methodrole.baseline, evalenv.simulation, armmodel.unitree-g1, embodiment.humanoid, task.locomotion, task.reaching, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
  - label: "SOON · simulated G1, evolved branch, one route and ten episodes per configuration"
    source: "§4.6, Tables 7 and 9, App. E.3, Figs. 53 and 68"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, agent.skill-library, evalenv.simulation, armmodel.unitree-g1, embodiment.humanoid, task.locomotion, task.reaching, transfer.real-to-sim, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
  - label: "SOON · real G1, base configuration, one office route and ten episodes"
    source: "§4.6, Tables 7 and 9, App. E.3, Fig. 67"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, task.locomotion, task.reaching, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
  - label: "SOON · real G1, evolved branch, one office route and ten episodes per configuration"
    source: "§4.6, Tables 7 and 9, App. E.3, Figs. 66 and 68"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, agent.skill-library, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, task.locomotion, task.reaching, transfer.sim-to-real, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
  - label: "CaP-X · simulated AlohaMini2, base configuration, ten layouts and ten episodes"
    source: "§4.6, Tables 7 and 9, App. E.3, Figs. 54 and 69"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armcount.bimanual, cameraview.multi-view, scenario.tabletop, object.occlusion, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "CaP-X · simulated AlohaMini2, evolved branch, ten layouts and ten episodes per configuration"
    source: "§4.6, Tables 7 and 9, App. E.3, Figs. 54 and 70"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, agent.skill-library, agent.failure-recovery, evalenv.simulation, sim.mujoco, armcount.bimanual, cameraview.multi-view, scenario.tabletop, task.grasping, action.gripper-command, object.occlusion, object.partial-observability, execution.closed-loop, protocol.closed-loop-rollout, transfer.real-to-sim, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "CaP-X · physical AlohaMini2, base configuration, ten layouts and ten episodes"
    source: "§4.6, Tables 7 and 9, App. E.3, Fig. 69"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, cameraview.multi-view, scenario.tabletop, object.occlusion, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
  - label: "CaP-X · physical AlohaMini2, evolved branch, ten layouts and ten episodes per configuration"
    source: "§4.6, Tables 7 and 9, App. E.3, Figs. 66 and 70"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, agent.skill-library, evalenv.real-robot, armcount.bimanual, cameraview.multi-view, scenario.tabletop, object.occlusion, object.partial-observability, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, transfer.sim-to-real, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2610.36077/images/trinity-framework.webp
    alt:
      en: "Creator builds worlds and Explorer acts in them. Evolver revises their modules. Below, a capability tree leads to a choice of harness."
      ko: "Creator가 환경을 만들고 Explorer가 그 안에서 행동하면 Evolver가 양쪽의 모듈을 수정한다. 아래에는 capability tree에서 harness를 고르는 과정이 보인다."
    caption:
      en: "Start at the lower left. Tasks share a branch if they require the same decisions. The two dashed arrows above carry different feedback, one about flaws in the world and the other about the agent’s actions."
      ko: "왼쪽 아래에서 시작해 비슷한 판단이 필요한 과제가 같은 가지에 모이는 과정을 보자. 위의 점선 화살표 두 개는 환경의 오류와 에이전트가 행동한 결과를 각각 전달한다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2610.36077v3#page=1
  - image: /paper/p/2610.36077/images/trinity-maze.jpg
    alt:
      en: "Four maze exercises train the branch shared by ARC-AGI-3, Micromouse, simulated SOON and simulated CaP-X."
      ko: "ARC-AGI-3, Micromouse, SOON과 CaP-X의 시뮬레이션 과제가 공유하는 가지에서 푼 미로 문제 네 개."
    caption:
      en: "In the third exercise, follow the return journey after the parcel pickup. The amber gate shuts on the outward path. The updated agent takes the newly open teal shortcut."
      ko: "세 번째 문제에서 소포를 집은 뒤의 귀로를 따라가 보자. 갈 때 통과한 주황색 문이 닫히자 수정된 에이전트는 새로 열린 청록색 지름길로 돌아온다."
    locator: "Fig. 60 · PDF p. 48"
    source: https://arxiv.org/pdf/2610.36077v3#page=48
  - image: /paper/p/2610.36077/images/trinity-cup-retry.jpg
    alt:
      en: "Two simulated runs on C-02 begin with a green cube under cup 2. Only the lower run lifts that cup."
      ko: "초록색 정육면체를 2번 컵 아래에 숨긴 C-02 시뮬레이션 두 번 중 아래쪽 실행에서만 2번 컵을 들어 올린다."
    caption:
      en: "Compare what rises with the right gripper. In the lower row it comes up empty once. The next attempt lifts cup 2 and exposes the cube that settles the answer."
      ko: "오른쪽 gripper를 올릴 때 컵도 함께 올라오는지 보자. 아래쪽에서는 한 번 헛잡은 뒤 다시 시도해 2번 컵을 들어 올리고 정답을 확인한다."
    locator: "Fig. 54 · PDF p. 42"
    source: https://arxiv.org/pdf/2610.36077v3#page=42
  - image: /paper/p/2610.36077/images/trinity-cup-transfer.jpg
    alt:
      en: "Head, side and wrist views show a lift in simulation and a sweep on the real AlohaMini2."
      ko: "머리, 측면, 손목 카메라에 담긴 시뮬레이션의 컵 들어 올리기와 실물 AlohaMini2의 컵 밀어내기."
    caption:
      en: "Compare the top three simulated views with the bottom three hardware views. In both runs the cube comes into view, even though the gripper moves the cups differently."
      ko: "위 세 줄은 시뮬레이션이고 아래 세 줄은 실물이다. 컵을 옮기는 방식은 다르지만 두 실행 모두 마지막에는 정육면체가 보인다."
    locator: "Fig. 70 · PDF p. 56"
    source: https://arxiv.org/pdf/2610.36077v3#page=56
---

## At a Glance

- **Problem.** A robot can spend several moves trying to lift a cup and still have no idea what lies underneath. A fix tied to that cup is hard to reuse elsewhere.
- **Contribution.** The Trinity groups tasks by the decisions they require, such as when to stop looking and commit to an answer.
- **Novelty.** Agents build short exercises, try them and revise the software around a frozen model. A branch inherits a parent update only if it completes more validation tasks.
- **Evidence.** After four rounds and separate simulator practice, a humanoid reaching for a desk and a two-arm robot checking cups each went from 0 to 6 successes in 10 physical trials.
- **Limitation.** The trials cover one office route and ten tabletop layouts. The robot could reveal the cube by sweeping cups aside, leaving grasp quality untested by the final answer.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Three paper cups stand upside down on a white table. A two-centimetre cube might be under one of them. If the gripper closes and rises but the cup stays on the table, what did the robot learn? It missed the grasp. The space under that cup is still hidden. A second attempt costs another move, but an answer of “no cube” requires enough evidence to rule out every cup. In the authors’ CaP-X example, the robot has to decide whether to spend another move or submit its answer. [Appendix E.3](https://arxiv.org/pdf/2610.36077v3#page=54)

### What can a cup task share with a maze?

The authors call the software around the model a **harness**. They freeze Claude Opus 5 and start with a base harness, H₀. Explorer runs it on training tasks. The host checks which actions were legal, what the agent saw and how the episode ended. Evolver uses these records and the task specifications to organize requirements. Independent agents propose categories, a judge combines them and reviewers check the assignments against the evidence. They identify six capabilities and 30 observable failure patterns. [§§2–3.2](https://arxiv.org/pdf/2610.36077v3#page=4) · [Table 8](https://arxiv.org/pdf/2610.36077v3#page=23)

Consider two requirements. The agent must decide when the evidence warrants a final answer (**d**, goal commitment and value trade-off) and track what it has actually observed (**a**, perception and state tracking). Sorting requirements in a fixed order puts the two simulated robot tasks, Micromouse and ARC-AGI-3 on the same **d → a** branch. The arrow tells us which modules can pass from parent to child. It imposes no order on seeing and deciding during execution. Tasks sharing just the beginning of a path can still reuse those earlier modules. [Fig. 8](https://arxiv.org/pdf/2610.36077v3#page=25) · [Fig. 60](https://arxiv.org/pdf/2610.36077v3#page=48)

Evolver designs a short exercise around the decision, leaving out the target layout and solution. Creator implements the world. The host checks its transitions, rendering and completion rules, then a fixed Explorer tries it. If the score falls outside a preset middle range, Creator adjusts the difficulty. Once accepted, the world and verifier stay fixed while Explorer practices. Eleven nodes over four rounds yield 44 such levels. [§3.2](https://arxiv.org/pdf/2610.36077v3#page=5) · [Appendix E.2](https://arxiv.org/pdf/2610.36077v3#page=42)

At node d, one exercise asks whether a crate meets six requirements. Its front looks right. A close view of the back reveals three rivets where the specification calls for two. That one contradiction justifies rejecting the crate. A match would require checking every attribute. The authors show how revising module M17 changes the stopping decision. At d → a the agent collects stamps and a parcel in a maze. In round three, collecting the parcel closes a gate on the way back. Retracing the old route fails on move 20. With the new M21 module, Explorer plans on the changed map and returns by a shortcut in 26 moves. [Fig. 59](https://arxiv.org/pdf/2610.36077v3#page=47) · [Fig. 60](https://arxiv.org/pdf/2610.36077v3#page=48)

{% assign maze = page.figures[1] %}{% include paper-figure.html figure=maze lang="en" %}

### Which changes survive the next round?

Evolver compares successful and failed runs. It can revise a function that reads public records and returns structured advice. Six protocols define where that advice fits. Perception extracts facts, Memory carries state between steps, Inference keeps plausible candidates, Planning ranks actions, Orchestration checks available tools and Loop decides whether to act or wait. The model can consult up to two modules per step or skip them. Only the host advances the environment and returns a new observation. The updates change procedures without a gradient update to the model. [Eqs. 1–2](https://arxiv.org/pdf/2610.36077v3#page=4) · [Appendix C.1](https://arxiv.org/pdf/2610.36077v3#page=26)

At d → a, the final harness combines M17, M18 and M29 from d with local modules M19–M21. To test a new parent version, the child holds its own modules, validation tasks, trial count and budget fixed. A tie keeps the old parent. A local edit can pass without a score gain if the host verifies its supporting records, ownership, interfaces, version history and executable checks. A local definition wins if two modules share an identifier. Each child passes its retained version down its own branch. [Eqs. 4–6](https://arxiv.org/pdf/2610.36077v3#page=5) · [Fig. 9](https://arxiv.org/pdf/2610.36077v3#page=27)

Creator learns from a different failure. A verifier must flag a defect in a generated world before Creator proposes a repair to its tools. At round end it merges complementary checks and keeps the earlier version of near duplicates in one shared library. Explorer retains separate branches. Trinity Studio lets a user edit the tree and inspect the exercises, runs and module versions. [Eq. 7 and §3.6](https://arxiv.org/pdf/2610.36077v3#page=6) · [Fig. 10](https://arxiv.org/pdf/2610.36077v3#page=28)

### The missed lift in layout C-02

For the transfer test, the authors reconstruct the table in MuJoCo. Three 9 cm cups stand in front of an AlohaMini2 with two six-joint arms. The base and lift stay still. The agent moves a gripper in small steps, the host solves inverse kinematics and the agent gets fresh images from the head, both wrists and a fixed side camera after each action. Within 30 actions it must report absence or give the cube’s colour and cup number. Some layouts really are empty. [Appendix E.3](https://arxiv.org/pdf/2610.36077v3#page=54)

1. **Base run.** The left gripper tips cup 1 over. There is nothing underneath. The right gripper closes and rises twice at cup 3 without lifting it. The robot reports no cube. It never checked cup 2, where the green cube sits. The score is zero.
2. **Fourth-round run.** From the same start, the left gripper lifts cup 1 about 7 cm, exposes the empty space and sets it back. The right gripper rises but cup 2 stays on the table. On the second attempt the cup rises about 7 cm and the green cube comes into view. The robot reports green under cup 2 and scores one. [Fig. 54](https://arxiv.org/pdf/2610.36077v3#page=42)

{% assign retry = page.figures[2] %}{% include paper-figure.html figure=retry lang="en" %}

The distinction is visible in the frames. An empty gripper leaves a question open. Seeing bare tabletop under a raised cup resolves it. [SEEK’s test lift for a coin](/paper/p/2611.33915/) uses the next image to decide whether the object can be carried. Here the next image determines whether a hiding place has been inspected. The authors show the available modules and the resulting motions, but the frames cannot tell us which call triggered the retry. [Figs. 69–70](https://arxiv.org/pdf/2610.36077v3#page=56)

## Evidence

### What the five practice trials bought

The maze and crate exercises helped Explorer develop reusable modules. A second kind of simulation reproduced the office and tabletop where the robots would work. For each task the authors fixed a harness, ran five simulator episodes, summarized the trajectories into task skills and froze those skills for both simulator and hardware tests. Each of the five harness configurations received its own preparation. The five practice episodes contributed no successes or failures to the ten scored trials. [§4.6 and Table 7](https://arxiv.org/pdf/2610.36077v3#page=11) · [Protocol continued](https://arxiv.org/pdf/2610.36077v3#page=12)

| Task and setting | Sample per configuration | H₀ | Round 1 | Round 2 | Round 3 | Round 4 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| SOON · simulated G1, head camera | One route, 10 runs | 0 | 2 | 2 | 8 | 8 |
| SOON · real G1, head camera | One route, 10 runs | 0 | 2 | 2 | 6 | 6 |
| CaP-X · MuJoCo AlohaMini2, four views | 10 layouts, 10 runs | 1 | 2 | 3 | 4 | 6 |
| CaP-X · real AlohaMini2, four views | 10 layouts, 10 runs | 0 | 2 | 2 | 4 | 6 |

These are success counts converted from the rates in [Table 7](https://arxiv.org/pdf/2610.36077v3#page=11) using the episode counts in [Table 9, simulation](https://arxiv.org/pdf/2610.36077v3#page=29) and [hardware](https://arxiv.org/pdf/2610.36077v3#page=30). Each physical gain from H₀ to round four is 60 percentage points. The simulated gains are 80 points on SOON and 50 on CaP-X. The general protocol in [Appendix D](https://arxiv.org/pdf/2610.36077v3#page=29) describes H₀ as having no skills. For these rows I follow the more specific statement in [§4.6](https://arxiv.org/pdf/2610.36077v3#page=12) that all five configurations prepared skills separately. The comparison measures what each harness can do with its own practice. It leaves the contribution of the harness alone unresolved.

On SOON a Unitree G1 must pass through a doorway and reach the desk beside a white fan within 30 movement actions. The simulator applies nominal displacements and turns, renders a new head view and counts a collision as failure. A person judges the physical runs. H₀ reached about half a metre short in the illustrated simulation. The evolved agent turned just beyond the door and took small steps until the desk was straight ahead. Section 4.6 puts the desk within 30 cm ahead of the extended arm. Appendix E.3 describes a successful touch. Neither gives a contact-force threshold. [Fig. 5](https://arxiv.org/pdf/2610.36077v3#page=11) · [Figs. 66–68](https://arxiv.org/pdf/2610.36077v3#page=54)

On CaP-X the real robot swept the cups aside until it could see the cube. Both runs in Figure 70 produced the correct colour and location. Equal final scores in simulation and on hardware tell us little about how often the gripper successfully lifted a cup. [Appendix E.3](https://arxiv.org/pdf/2610.36077v3#page=55)

{% assign transfer = page.figures[3] %}{% include paper-figure.html figure=transfer lang="en" %}

### How much does choosing the branch matter?

The robot experiment uses the d → a branch. In the broader routing experiment the agent must choose its own branch before acting. Of 44 benchmarks, 26 belong to Train and 16 to Unseen. Counting each robot task in simulation on Train and on hardware on Unseen gives 28 and 18. Each benchmark contributes equally to the mean on a 0–100 scale, whether it tests ten physical episodes or 1,600 video questions. [Appendix A](https://arxiv.org/pdf/2610.36077v3#page=21) · [Table 9](https://arxiv.org/pdf/2610.36077v3#page=30)

The Router commits to a harness and a reason before execution. It can retrieve up to ten similar records from a rolling memory of 20,000 using cosine similarity of at least 0.5. Unseen starts with training memory. A verified outcome from one test can inform the next. The Router sees neither the prepared skills nor their preparation records. An invalid selection gets no second choice. [Eqs. 8–9](https://arxiv.org/pdf/2610.36077v3#page=6) · [Table 5](https://arxiv.org/pdf/2610.36077v3#page=10)

| Selection on the same fourth-round tree | Train | Unseen |
| --- | ---: | ---: |
| Random choice from the candidates | 52.74 | 46.23 |
| Agent with public task and interface information | 65.79 | 52.36 |
| Add capability definitions, branch descriptions and performance and cost summaries | 70.34 | 58.27 |
| Also retrieve execution records | 71.27 | 60.96 |
| Oracle chooses the best compatible result after each instance | 73.16 | 63.61 |

The deployable variants share the model, initial states, seeds and episode budgets including routing. Retrieval adds **2.69 points** on Unseen over the preceding row. Another 2.65 points separate the full Router from the retrospective Oracle. The 64.06 Unseen mean in Table 9 covers only the 16 non-robot benchmarks under Oracle selection. [§4.4](https://arxiv.org/pdf/2610.36077v3#page=10) · [Table 9](https://arxiv.org/pdf/2610.36077v3#page=30)

Two controls help interpret the gains. After one round, modules alone score 47.26 on Unseen, skills alone 48.67 and both together 53.53. With skills removed and the tree fixed, switching from original tasks to synthetic exercises raises Unseen from 42.31 to 47.26. Training cost also rises from 211.56 million to 405.70 million tokens. The authors call the original tasks “Real” in this comparison, even for a software benchmark. [Table 2](https://arxiv.org/pdf/2610.36077v3#page=7) · [Table 4](https://arxiv.org/pdf/2610.36077v3#page=8)

The authors also add one randomly chosen module to H₀ on the fixed Train instances. They match protocol type and approximate description length. A module relevant to the task raises the mean from 39.06 to 58.45, while an unrelated one reaches 40.08. This tests the value of matching a module to a task across Train. It cannot identify which module caused the retry on C-02. [Table 6](https://arxiv.org/pdf/2610.36077v3#page=11)

## Further Analysis

The most useful idea for inspection is to record which possibilities the last action ruled out before deciding to stop.

**Limitation (my reading).** Six correct reports leave open whether the remaining failures came from failing to uncover the cube or misreading it once visible. [Table 7](https://arxiv.org/pdf/2610.36077v3#page=11)

**Proposed check.** Replay the camera views up to each report, mark which hiding places became visible and compare premature absence reports and identification errors across harnesses on the same layouts.

### Related Papers

- [How RePract uses measured assembly failures to choose simulator exercises](/paper/p/2612.18043/)
- [How RoboRSIBench separates practice on the target from practice on prerequisite tasks](/paper/p/2612.25122/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 컵을 잡으려고 여러 번 움직여도 그 아래에 뭐가 있는지는 여전히 모를 수 있다. 특정 컵을 잡는 방법만 고치면 다른 과제에 활용하기 어렵다.
- **기여.** The Trinity는 관찰을 멈추고 답을 내릴 시점처럼 여러 과제에서 공통으로 필요한 판단을 기준으로 과제를 묶는다.
- **Novelty.** 에이전트가 짧은 연습 문제를 만들고 직접 풀면서 모델 주변의 소프트웨어를 고친다. 모델 가중치는 고정하고, 검증 과제를 더 많이 완수할 때만 부모 노드의 새 모듈을 물려받는다.
- **검증.** 네 차례 수정하고 시뮬레이션에서 별도로 연습한 뒤, 책상에 손을 뻗는 휴머노이드와 컵 아래를 확인하는 양팔 로봇 모두 실물 10회 중 성공이 0회에서 6회로 늘었다.
- **한계.** 사무실 경로는 하나이고 탁상 배치는 열 가지다. 컵을 옆으로 밀어도 정답을 확인할 수 있어 보고한 답만으로는 파지 성능을 평가하기 어렵다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

흰 탁자 위에 종이컵 세 개가 엎어져 있다. 한 변이 2 cm인 정육면체가 어느 한 컵 아래에 있을 수도 있고, 아예 없을 수도 있다. 로봇이 gripper를 닫고 팔을 올렸는데 컵은 그대로다. 여기서 알 수 있는 건 무엇일까? 파지에 실패했다는 사실이다. 컵 아래는 여전히 가려져 있다. 다시 잡으려면 동작을 더 써야 하지만, 정육면체가 없다고 답하려면 세 컵 아래에 모두 없다는 근거가 필요하다. 저자들의 CaP-X 예에서 로봇은 이 시점에 한 번 더 움직일지, 답을 낼지 결정해야 한다. [부록 E.3](https://arxiv.org/pdf/2610.36077v3#page=54)

### 컵을 확인하는 일과 미로를 푸는 일의 공통점

저자들은 모델이 관측을 해석하고 도구를 써서 행동하도록 돕는 소프트웨어를 **harness**라고 부른다. Claude Opus 5의 가중치를 고정하고 기본 harness인 H₀에서 출발한다. Explorer가 훈련 과제를 실행하면 실험을 관리하는 프로그램인 host가 행동이 규칙에 맞았는지, 에이전트가 무엇을 봤는지, 결과가 어땠는지 확인한다. Evolver는 이 기록과 과제 명세를 바탕으로 필요한 능력을 정리한다. 여러 에이전트가 독립적으로 분류안을 내고 판정자가 합친 뒤 검토자가 각 분류의 근거를 점검한다. 이렇게 추린 능력이 여섯 가지, 관측 가능한 실패 유형이 30가지다. [§§2–3.2](https://arxiv.org/pdf/2610.36077v3#page=4) · [Table 8](https://arxiv.org/pdf/2610.36077v3#page=23)

그중 두 가지를 보자. 지금까지 모은 근거로 결론을 내려도 되는지 판단하는 능력(**d**, Goal Commitment & Value Trade-off)과 실제로 본 내용을 바탕으로 상태를 추적하는 능력(**a**, Perception & State Tracking)이다. 과제별로 필요한 능력을 미리 정한 순서로 나열하고 앞부분이 같은 경로를 합치면 **capability tree**가 된다. 두 로봇의 시뮬레이션 과제와 Micromouse, ARC-AGI-3가 모두 **d → a**에 모인다. 화살표는 부모에서 자식으로 모듈을 물려줄 수 있다는 뜻이다. 실행 중 관찰과 결정의 순서까지 정하지는 않는다. 앞부분만 같은 과제도 그 구간의 모듈을 공유할 수 있다. [Fig. 8](https://arxiv.org/pdf/2610.36077v3#page=25) · [Fig. 60](https://arxiv.org/pdf/2610.36077v3#page=48)

Evolver가 노드마다 필요한 판단을 연습할 수 있는 짧은 문제를 설계한다. 목표 과제의 실제 배치와 정답을 찾아가는 과정은 제외한다. Creator가 문제를 실행할 환경을 만들면 host가 행동에 따른 상태 변화, 화면에 보이는 내용, 완료 판정 규칙 등을 확인한다. 같은 Explorer로 시험해 점수가 미리 정한 중간 범위를 벗어나면 Creator가 난도를 조절한다. 일단 통과하면 그 노드에서 연습하는 동안 환경과 검증기는 고정한다. 11개 노드에서 네 차례에 걸쳐 이렇게 만든 연습 문제가 44개다. [§3.2](https://arxiv.org/pdf/2610.36077v3#page=5) · [부록 E.2](https://arxiv.org/pdf/2610.36077v3#page=42)

노드 d에서는 상자가 여섯 조건을 만족하는지 묻는다. 앞면은 맞아 보이는데 뒷면을 확대하자 두 개여야 할 리벳이 세 개다. 이 한 가지 모순만으로도 불합격을 결정할 수 있다. 반대로 합격이라고 하려면 조건을 모두 확인해야 한다. 저자들은 M17을 고쳐 검사를 멈출 시점이 어떻게 달라졌는지 보여 준다. 자식 노드 d → a에서는 미로를 돌며 도장을 모으고 소포를 가져온다. 세 번째 문제에서는 소포를 집는 순간 돌아갈 길의 문이 닫힌다. 왔던 길을 되짚으면 20번째 이동에서 막힌다. 새 모듈 M21을 적용한 Explorer는 달라진 지도에서 경로를 다시 짜고 지름길로 돌아와 26번 만에 끝낸다. [Fig. 59](https://arxiv.org/pdf/2610.36077v3#page=47) · [Fig. 60](https://arxiv.org/pdf/2610.36077v3#page=48)

{% assign maze = page.figures[1] %}{% include paper-figure.html figure=maze lang="ko" %}

### 다음 회차에는 어떤 변경이 남을까?

Evolver는 성공한 실행과 실패한 실행을 대조해 모듈을 고친다. 모듈은 에이전트에 공개된 기록을 읽고 판단에 쓸 정보를 정해진 형식으로 돌려주는 함수다. 이 정보가 쓰이는 곳은 여섯 가지다. Perception은 관측에서 사실을 추출하고 Memory는 다음 단계로 상태를 넘긴다. Inference는 아직 가능한 후보를 남기고 Planning은 행동의 우선순위를 정한다. Orchestration이 사용할 수 있는 도구를 검토하면 Loop는 행동을 실행할지 보류할지 결정한다. 모델은 한 단계에 모듈을 최대 두 번까지 부를 수 있고 생략할 수도 있다. 환경을 실제로 한 단계 진행시키고 새 관측을 주는 쪽은 host다. 이 과정에서 모델에 loss를 걸어 가중치를 업데이트하지 않는다. [식 1–2](https://arxiv.org/pdf/2610.36077v3#page=4) · [부록 C.1](https://arxiv.org/pdf/2610.36077v3#page=26)

최종 d → a에는 부모 d에서 물려받은 M17, M18, M29와 자체 모듈 M19–M21이 있다. 부모가 새 버전을 내면 자식은 자체 모듈, 검증 과제, 시행 횟수와 예산을 고정하고 부모 버전만 바꿔 본다. 완료 건수가 같으면 종전 버전을 유지한다. 자체 모듈을 고칠 때는 기준이 다르다. host가 근거 기록, 수정 권한, 인터페이스, 버전 이력과 실행 검사를 확인하면 당장 점수가 오르지 않아도 반영할 수 있다. 같은 식별자를 쓰면 자체 모듈이 우선한다. 형제 노드들은 각자 선택한 버전을 자기 가지의 자식에게 넘긴다. [식 4–6](https://arxiv.org/pdf/2610.36077v3#page=5) · [Fig. 9](https://arxiv.org/pdf/2610.36077v3#page=27)

Creator가 도구를 고치는 계기는 따로 있다. Creator가 만든 환경에서 검증기가 결함을 찾아냈을 때만 수정안을 낸다. 매 회차가 끝나면 서로 보완하는 검사 기능은 합치고 거의 중복되는 기능은 먼저 배운 쪽을 남겨 하나의 공용 라이브러리로 관리한다. Explorer는 가지마다 다른 구성을 보존한다. 공개한 Trinity Studio에서는 사용자가 직접 트리를 편집하고 연습 문제, 실행 기록, 모듈 버전을 살펴볼 수 있다. [식 7과 §3.6](https://arxiv.org/pdf/2610.36077v3#page=6) · [Fig. 10](https://arxiv.org/pdf/2610.36077v3#page=28)

### C-02 배치에서 2번 컵을 헛잡은 순간

저자들은 전이 성능을 평가하려고 MuJoCo에 탁상 장면을 재현했다. AlohaMini2 앞에는 높이가 9 cm인 컵 세 개가 놓여 있다. 양팔에는 각각 관절이 여섯 개 있고 이동 베이스와 승강부는 고정한다. 에이전트가 gripper를 조금씩 움직이도록 지시하면 host가 역기구학을 풀고, 동작이 끝날 때마다 머리 카메라와 양쪽 손목 카메라, 옆에 고정한 카메라의 영상을 다시 받는다. 30번의 행동 안에 정육면체가 없다고 답하거나, 있으면 색과 컵 번호를 알려야 한다. 실제로 빈 배치도 섞여 있다. [부록 E.3](https://arxiv.org/pdf/2610.36077v3#page=54)

1. **기본 H₀.** 왼쪽 gripper가 1번 컵을 넘어뜨린다. 그 아래는 비어 있다. 오른쪽 gripper로 3번 컵을 두 번 잡아 올려 보지만 컵은 들리지 않는다. 로봇은 정육면체가 없다고 답한다. 초록색 정육면체가 숨어 있는 2번 컵은 한 번도 확인하지 않았다. 점수는 0점이다.
2. **네 번째 회차의 harness.** 같은 배치에서 왼쪽 gripper가 1번 컵을 약 7 cm 들어 아래가 비었음을 확인하고 다시 내려놓는다. 오른쪽 gripper가 올라와도 2번 컵은 탁자에 그대로 남아 있다. 두 번째 시도에서 컵이 약 7 cm 올라가자 초록색 정육면체가 보인다. 로봇은 2번 컵 아래에 초록색 정육면체가 있다고 보고해 1점을 받는다. [Fig. 54](https://arxiv.org/pdf/2610.36077v3#page=42)

{% assign retry = page.figures[2] %}{% include paper-figure.html figure=retry lang="ko" %}

두 관측의 차이는 화면에서도 보인다. gripper가 비었다면 아직 답을 모른다. 들어 올린 컵 아래에 탁자 바닥만 보여야 그 자리가 비었다고 판단할 수 있다. [SEEK에서 동전을 살짝 들어 보는 절차](/paper/p/2611.33915/)는 다음 영상에서 동전을 옮겨도 될지 확인한다. 여기서는 숨을 만한 곳 하나를 다 살펴봤는지가 관건이다. 논문에는 쓸 수 있는 모듈 목록과 실제 움직임이 나오지만, 이 장면만으로는 어떤 모듈을 호출해서 재시도했는지 특정하기 어렵다. [Figs. 69–70](https://arxiv.org/pdf/2610.36077v3#page=56)

## 검증 결과

### 준비 5회와 평가 10회를 구분해서 읽기

미로와 상자 문제는 여러 과제에 쓸 모듈을 익히는 데 쓰였다. 로봇 평가를 앞두고는 실제 사무실과 탁상을 재현한 시뮬레이션에서 따로 연습했다. 과제와 harness의 조합마다 시뮬레이션을 5회씩 실행해 그 기록에서 과제별 실행 요령인 skill을 정리했다. 이후 시뮬레이션과 실물 평가에서 이 skill과 harness를 고정했다. 다섯 가지 harness 구성이 각각 자기 실행 기록으로 skill을 준비했다. 연습 5회의 성공과 실패는 평가 10회에 포함되지 않는다. [§4.6과 Table 7](https://arxiv.org/pdf/2610.36077v3#page=11) · [준비 조건](https://arxiv.org/pdf/2610.36077v3#page=12)

| 과제와 환경 | 구성별 평가 표본 | H₀ | 1회차 | 2회차 | 3회차 | 4회차 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| SOON · 시뮬레이션 G1, 머리 카메라 | 한 경로에서 10회 | 0 | 2 | 2 | 8 | 8 |
| SOON · 실물 G1, 머리 카메라 | 한 경로에서 10회 | 0 | 2 | 2 | 6 | 6 |
| CaP-X · MuJoCo AlohaMini2, 카메라 4대 | 10개 배치에서 총 10회 | 1 | 2 | 3 | 4 | 6 |
| CaP-X · 실물 AlohaMini2, 카메라 4대 | 10개 배치에서 총 10회 | 0 | 2 | 2 | 4 | 6 |

표의 숫자는 [Table 7](https://arxiv.org/pdf/2610.36077v3#page=11)의 success rate에 [Table 9의 시뮬레이션](https://arxiv.org/pdf/2610.36077v3#page=29)과 [실물 시행 수](https://arxiv.org/pdf/2610.36077v3#page=30)를 적용해 계산한 성공 횟수다. H₀와 4회차를 비교하면 실물은 각각 60%p, 시뮬레이션은 SOON이 80%p, CaP-X가 50%p 올랐다. [부록 D](https://arxiv.org/pdf/2610.36077v3#page=29)의 일반 평가 설명에는 H₀가 skill을 쓰지 않는다고 적혀 있다. 이 표는 로봇 실험 다섯 구성 모두 별도로 skill을 준비했다고 명시한 [§4.6](https://arxiv.org/pdf/2610.36077v3#page=12)을 기준으로 읽었다. 각 harness가 직접 연습한 뒤 낸 성과를 비교할 수 있지만, harness만 바꾼 효과는 분리하기 어렵다.

SOON의 Unitree G1은 30번의 이동 안에 문을 통과해 흰 선풍기 옆 책상에 손을 뻗어야 한다. 시뮬레이션은 명령별로 정한 거리나 각도만큼 움직인 뒤 새 위치에서 머리 카메라 영상을 렌더링한다. 장애물에 부딪히면 실패다. 실물은 현장에서 사람이 판정한다. 논문의 시뮬레이션 예에서 H₀는 약 0.5 m를 더 가야 하는데 벌써 손을 뻗었다. 수정한 에이전트는 문을 지나자마자 방향을 바꾸고 책상이 정면에 올 때까지 작은 걸음으로 다가갔다. §4.6은 뻗은 팔 앞 30 cm 이내에 책상이 있어야 한다고 쓰고, 부록 E.3은 손이 닿았다고 판정하는 표현을 쓴다. 두 곳 모두 접촉력 기준은 제시하지 않는다. [Fig. 5](https://arxiv.org/pdf/2610.36077v3#page=11) · [Figs. 66–68](https://arxiv.org/pdf/2610.36077v3#page=54)

CaP-X의 실물 로봇은 컵을 옆으로 밀어 정육면체가 보이게 했다. Fig. 70의 두 실행은 모두 색과 위치를 맞혔다. 시뮬레이션과 실물의 최종 점수가 같아도 gripper가 컵을 얼마나 자주 들어 올렸는지는 알기 어렵다. [부록 E.3](https://arxiv.org/pdf/2610.36077v3#page=55)

{% assign transfer = page.figures[3] %}{% include paper-figure.html figure=transfer lang="ko" %}

### 어느 가지를 쓸지 고르는 과정은 얼마나 중요한가?

로봇 실험은 d → a의 harness를 가져와 썼다. 더 넓은 범위의 실험에서는 에이전트가 직접 고른다. 전체 benchmark 44종 중 26종은 Train, 16종은 Unseen에 속한다. 나머지 로봇 과제 두 종을 시뮬레이션은 Train, 실물은 Unseen에 각각 더해 28개와 18개로 집계한다. 실물 10회를 평가한 과제든 영상 질문 1,600개를 평가한 과제든 0–100점 척도로 환산한 뒤 benchmark별 평균에 같은 가중치를 준다. [부록 A](https://arxiv.org/pdf/2610.36077v3#page=21) · [Table 9](https://arxiv.org/pdf/2610.36077v3#page=30)

Router는 실행 전에 harness와 선택 이유를 확정한다. 최근 기록 2만 건에서 cosine similarity가 0.5 이상인 사례를 최대 10건 꺼내 참고할 수 있다. Unseen 평가를 시작할 때는 훈련 기록이 들어 있고, 한 문제의 결과가 검증되면 그다음 문제부터 참고할 수 있다. 준비된 skill과 준비 과정의 기록은 Router에 제공하지 않는다. 유효하지 않은 구성을 선택해도 다시 고를 기회는 없다. [식 8–9](https://arxiv.org/pdf/2610.36077v3#page=6) · [Table 5](https://arxiv.org/pdf/2610.36077v3#page=10)

| 4회차 트리를 고정한 채 선택 방식만 바꾼 비교 | Train | Unseen |
| --- | ---: | ---: |
| 후보 중 무작위 선택 | 52.74 | 46.23 |
| 과제와 인터페이스의 공개 정보로 선택 | 65.79 | 52.36 |
| 능력 정의, 가지별 설명, 성능과 비용 요약 추가 | 70.34 | 58.27 |
| 과거 실행 기록까지 검색 | 71.27 | 60.96 |
| 각 문제의 결과를 본 뒤 적용 가능한 구성 중 최고점을 고르는 Oracle | 73.16 | 63.61 |

실행 전에 선택하는 방식끼리는 모델, 초기 상태, seed를 통일하고 선택 비용까지 포함해 episode당 같은 예산을 줬다. 이전 기록을 검색하면 바로 위 조건보다 Unseen에서 **2.69점** 오른다. 그래도 사후에 고르는 Oracle까지 2.65점 차이가 남는다. Table 9에 함께 나오는 Unseen 평균 64.06점은 Oracle 조건에서 로봇을 제외한 16개만 집계한 값이다. [§4.4](https://arxiv.org/pdf/2610.36077v3#page=10) · [Table 9](https://arxiv.org/pdf/2610.36077v3#page=30)

두 가지 대조 실험이 개선의 원인을 좁혀 준다. 첫 회차 직후 Unseen에서 모듈만 쓰면 47.26점, skill만 쓰면 48.67점, 함께 쓰면 53.53점이었다. 이번에는 skill을 빼고 트리를 고정한 채 원래 과제로 연습할 때와 새로 만든 연습 문제를 쓸 때를 비교했다. Unseen은 42.31점에서 47.26점으로 올랐다. 훈련 비용도 2억 1,156만 토큰에서 4억 570만 토큰으로 늘었다. 이 비교에서 저자들이 쓴 ‘Real’에는 소프트웨어 benchmark를 포함한 원래 과제가 들어간다. [Table 2](https://arxiv.org/pdf/2610.36077v3#page=7) · [Table 4](https://arxiv.org/pdf/2610.36077v3#page=8)

저자들은 Train의 평가 문제를 고정하고 H₀에 모듈 하나를 무작위로 골라 추가하는 실험도 했다. 후보끼리 프로토콜 종류를 맞추고 설명 길이도 비슷하게 골랐다. 과제에 필요한 모듈을 추가하자 평균이 39.06점에서 58.45점으로 올랐고, 무관한 모듈을 더했을 때는 40.08점이었다. 과제에 맞는 모듈을 고르는 효과는 Train 전체에서 확인할 수 있다. 이 평균만으로 C-02에서 어떤 모듈이 재시도를 유도했는지 알 수는 없다. [Table 6](https://arxiv.org/pdf/2610.36077v3#page=11)

## 추가 분석

검사 과제에 가져올 만한 설계는 마지막 행동으로 어떤 가능성을 배제할 수 있었는지 기록한 뒤 관찰을 끝낼지 판단하는 방식이다.

**한계(필자의 판단).** 보고가 맞았던 6회만으로는 나머지 실패가 정육면체를 드러내지 못해서인지, 드러난 뒤에도 잘못 알아봐서인지 구분할 수 없다. [Table 7](https://arxiv.org/pdf/2610.36077v3#page=11)

**확인 제안.** 답을 내기 직전까지의 카메라 영상에서 어느 컵 아래가 실제로 보였는지 표시하고, 같은 배치에서 확인을 마치기 전에 없다고 답한 횟수와 눈앞의 정육면체를 잘못 식별한 횟수를 harness별로 비교해 보자.

### 관련 논문

- [RePract가 실측한 조립 실패를 바탕으로 시뮬레이션 연습 문제를 고르는 방법](/paper/p/2612.18043/)
- [RoboRSIBench가 목표 과제 자체를 연습한 경우와 선행 과제를 연습한 경우를 나눠 비교하는 방법](/paper/p/2612.25122/)
