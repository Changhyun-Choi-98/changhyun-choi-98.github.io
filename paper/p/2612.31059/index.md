---
layout: paper-brief
nav_exclude: true
section: paper
title: "ExecWorld: Sim-Ready World Modeling from Embodied Videos via Task-Execution Feedback"
description: "How did ExecWorld fix a simulated charger that stopped 11 mm short? On 12 hard Video2World tasks, adding task checks raised success from 5 to 8 despite larger scene errors."
paper_id: "arxiv:2612.31059"
permalink: /paper/p/2612.31059/
comment_id: "paper-2612.31059"
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Zikai Wang", "Zhilu Zhang", "Zhixiong Ma", "Hongzhi Zhang", "Hui Li", "Wangmeng Zuo"]
affiliations: ["Harbin Institute of Technology"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.31059v1"
aliases: ["ExecWorld", "ExecWorld-harness"]
resource_links:
  - label: "PDF"
    url: "https://arxiv.org/pdf/2612.31059v1"
  - label: "Project"
    url: "https://execworld.github.io/"
  - label: "Author repository"
    url: "https://github.com/ExecWorld/execworld"
summary: "ExecWorld uses failed simulated manipulations to decide whether to change the reconstructed scene or the robot program. Adding task checks to visual and physical feedback raised success from 5/12 to 8/12 on Video2World’s hard subset, even as scene geometry became less accurate."
summary_ko: "ExecWorld는 시뮬레이션에서 조작에 실패한 이유를 추적해 복원한 장면과 로봇 프로그램 중 어디를 고칠지 정한다. Video2World의 Hard 12개 사례에서 시각·물리 검사에 과제별 조건을 더하자 장면 형상 오차는 커졌지만 성공은 5건에서 8건으로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, topic.failure-detection, contribution.method, contribution.system, artifact.policy]
featured_tags: [transfer.real-to-sim, family.world-model, system.code-as-policy, mechanism.iterative-refinement, sim.isaac-sim]
conditions:
  - label: "Video2World input scenes from real human and robot demonstrations"
    source: "§§3.1–3.2, §4.1, Appendix A.1, Figs. 2–4"
    tags: [methodrole.proposed-method, transfer.real-to-sim, datasource.real-world-data, datasource.human-video, datasource.human-demonstrations, datasource.robot-demonstrations, datasetname.droid, resourcerole.evaluation-source, dataunit.video-clip, dataunit.scene, topic.3d-perception, object.occlusion, object.partial-observability, agent.tool-use, family.vlm, lineage.vlm]
    sensors:
      - [modality.rgb, origin.measured, use.reference-measurement]
      - [modality.depth, origin.estimated, use.verifier-input]
  - label: "ExecWorld with GPT-6 Astra on Video2World, averaged across task families"
    source: "§§3.1–3.4, §4.1, Table 1, Tables A and C"
    tags: [methodrole.proposed-method, transfer.real-to-sim, family.world-model, family.vlm, lineage.vlm, system.code-as-policy, action.policy-code, agent.code-generation, agent.tool-use, agent.self-verification, agent.failure-recovery, mechanism.iterative-refinement, evalenv.simulation, sim.isaac-sim, sim.physx, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.automated-scoring, metric.success-rate, metric.task-score, metric.pose-error, dataunit.trajectory, goal.success-improvement]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.verifier-input]
      - [signal.3d-force, granularity.per-link, origin.simulated, use.verifier-input]
  - label: "V2WAgent with GPT-6 Astra or Claude Fable 5.1 on Video2World"
    source: "§4.1, Table 1"
    tags: [methodrole.baseline, transfer.real-to-sim, evalenv.simulation, agent.code-generation, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.pose-error]
  - label: "V2W-HAR human-assisted reference with privileged assets and annotations"
    source: "§4.1, Tables 1–2, Fig. A"
    tags: [methodrole.baseline, transfer.real-to-sim, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.pose-error]
  - label: "Real2Gym on V2W-18 under the same time and token limits with GPT-6 Astra"
    source: "§4.1, Table 2, Fig. 3"
    tags: [methodrole.baseline, probe.matched-baseline, transfer.real-to-sim, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.pose-error]
  - label: "ExecWorld on V2W-18 with GPT-6 Astra and GPT-6.3 Astra reported separately"
    source: "§4.2, Table 2, Appendices B and C"
    tags: [methodrole.proposed-method, transfer.real-to-sim, family.vlm, lineage.vlm, evalenv.simulation, sim.isaac-sim, sim.physx, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.pose-error, scenario.long-horizon, task.pick-and-place, task.assembly]
  - label: "Codex with GPT-6.3 Astra on the same 18 instances"
    source: "Table 2"
    tags: [methodrole.baseline, transfer.real-to-sim, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.pose-error]
  - label: "RoboDojo charger in V2W-Hard with a revised collision proxy"
    source: "Fig. 3, §4.3, Table B and Fig. C"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, sim.physx, task.grasping, task.insertion, object.tight-tolerance, agent.failure-recovery, probe.error-analysis, protocol.qualitative-demo]
  - label: "HOT3D spoon lift with two simulated fingertip contacts"
    source: "Fig. 3, Table B and Fig. C"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, sim.physx, eef.dexterous-hand, task.grasping, agent.failure-recovery, probe.error-analysis, protocol.qualitative-demo]
    sensors:
      - [site.fingertip, granularity.per-finger, origin.simulated, use.verifier-input]
  - label: "V2W-18 visual feedback alone with raw simulation records retained"
    source: "§4.3, Table 3, Fig. 5 and Appendix C.3"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.vision-only, evalenv.simulation, sim.isaac-sim, sim.physx, metric.success-rate, metric.task-score, metric.pose-error]
  - label: "V2W-18 raw records alone or with visual and physical checks, compared with full feedback"
    source: "§4.3, Table 3, Fig. 5 and Appendices C.3–C.4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, sim.physx, metric.success-rate, metric.task-score, metric.pose-error]
figures:
  - image: /paper/p/2612.31059/images/fig2-execution-loop.png
    alt:
      en: "A video supplies scene assets, a robot configuration and policies. The simulator sends trajectories to three groups of checks."
      ko: "영상에서 만든 장면, 로봇 설정과 policy를 시뮬레이터에서 실행하고 trajectory를 세 종류의 검사에 넘기는 과정."
    caption:
      en: "Follow the arrows from the robot at lower right to the three orange panels. Each check gives the agent on the left a different reason to revisit the scene or the motion."
      ko: "오른쪽 아래의 로봇에서 주황색 상자 세 개로 향하는 화살표를 따라가 보자. 왼쪽의 에이전트는 검사 결과를 보고 장면과 동작 중 무엇을 다시 살필지 정한다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.31059v1#page=4"
  - image: /paper/p/2612.31059/images/fig3-charger-and-other-tasks.webp
    alt:
      en: "Source frames, ExecWorld and Real2Gym for the wallet, charger, spoon and cabinet tasks."
      ko: "지갑, 충전기, 숟가락, 수납장 사례별로 원본 영상과 ExecWorld, Real2Gym 결과를 나란히 놓은 그림."
    caption:
      en: "Inspect the red insets at upper right. The middle row preserves the pins and socket openings missing in the bottom row. These frames compare two systems. The authors describe the earlier failed ExecWorld attempt in §4.3."
      ko: "오른쪽 위의 빨간 확대 상자에서 가운데 행의 핀과 소켓 구멍이 맨 아래 행에선 빠져 있다. 두 행은 서로 다른 방법의 결과다. ExecWorld가 앞서 실패한 시도는 §4.3에서 설명한다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.31059v1#page=5"
  - image: /paper/p/2612.31059/images/fig5-feedback-and-revisions.png
    alt:
      en: "Three horizontal bar charts show feedback items, policy executions and revisions per instance on V2W-18."
      ko: "V2W-18에서 조건별로 받은 feedback 항목 수, policy 실행 횟수와 수정 횟수를 사례당 평균으로 나타낸 막대그래프."
    caption:
      en: "Read the same row across the panels. In (c), red counts changes to the world and dark gray counts changes to policy code. Even the bottom row has policy edits."
      ko: "같은 행을 가로로 읽으면 검사 결과가 늘 때 실행과 수정 횟수가 어떻게 달라지는지 보인다. (c)의 빨강은 장면 수정, 짙은 회색은 policy 수정이다. 맨 아래 행에서도 policy는 바뀐다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.31059v1#page=9"
---

## At a Glance

- **Problem.** A socket can look right from the camera while its simulated surface blocks both pins. A failed insertion gives little guidance about whether to edit the socket or the motion.
- **Contribution.** ExecWorld builds a scene and a robot program from video, runs the program in simulation and uses the resulting measurements to revise either part.
- **Novelty.** The agent states what an object should allow the robot to do. Its tools connect unmet task conditions to the relevant object, contact and moment in the rollout.
- **Evidence.** With GPT-6 Astra and the same time and token limits, ExecWorld completed 13 of 18 simulated Video2World tasks. Real2Gym completed seven. The gap was five tasks on Hard and one on Easy.
- **Limitation.** A more permissive collision shape can help a policy succeed. The study leaves open whether the revised model predicts what a physical robot will encounter on a different approach.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why the charger fell over

In the RoboDojo video a gripper seats a charger in a power strip. In one simulated attempt the gripper lifted the charger and brought it over the socket. The body stopped **11 mm above its seated height**. When the fingers opened, the charger fell over. Suppose the only result saved had been a failed insertion. Changing the release time, the approach angle and the shape of the socket would all be plausible next moves. The height at which motion stopped gives the agent a place to start looking. [§4.3, p. 9](https://arxiv.org/pdf/2612.31059v1#page=9) · [Table B, p. 15](https://arxiv.org/pdf/2612.31059v1#page=15)

There are two versions of the socket surface in the simulator. A visual mesh determines what the camera sees. A **collision proxy** tells the physics engine where a pin first meets resistance. The default proxy wraps each mesh part in a convex hull. Stretch a tight cover over a socket and it spans the holes. In much the same way, a convex hull can fill a recess. Splitting a part into several hulls or specifying a custom proxy lets the model preserve an opening. The charger run exposed a subtler problem. The proxy had openings, but the pair faced the wrong way. [Appendix A.1](https://arxiv.org/pdf/2612.31059v1#page=13)

### How the video becomes a testable scene

ExecWorld takes a monocular or multi-view RGB video and optionally a task description. A multimodal agent running GPT-6 Astra organizes the objects into a tree. Leaves name individual objects. Parent nodes record spatial relations and which parts must work together. In this example the useful question about the charger's two pins is whether their spacing and orientation fit the power strip. Reconstructing each object independently leaves that question unanswered. [§§3.1–3.2](https://arxiv.org/pdf/2612.31059v1#page=3)

SAM2 extracts object masks. Depth Anything 3 estimates depth and helps initialize the camera parameters. For human demonstrations, WiLoR estimates a 3D hand pose in each frame to guide the relative motion of the robot hand. The agent can script regular shapes in Blender and generate irregular meshes with TRELLIS. It assembles the assets in a USD scene, a file representation that stores the objects and their relationships. It records assumptions about poorly observed geometry, articulation, mass and friction as text so it can revisit them after contact. [Fig. 2 and §3.2](https://arxiv.org/pdf/2612.31059v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.31059v1#page=13)

The benchmark assigns a robot to each task family. The agent may adjust the base pose and initial joint positions, including the fingers. The harness, the software that runs the agent's tools and enforces the rules, fixes the robot's drive gains, link masses, friction and force and velocity limits. It rejects artificial joints that would attach an object to the hand. The gripper must hold the charger through contact. [§3.2](https://arxiv.org/pdf/2612.31059v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.31059v1#page=15)

For each task the agent writes a program and a function that measures progress. It chooses end-effector waypoints and uses cuRobo to find joint configurations and a collision-free path between them. It can also write separate probing tasks to test a hinge, a center of mass or a collision shape, even on objects the demonstrator left untouched. The paper describes edits to programs and scene parameters between trials. It specifies no training loss or fixed action horizon for this process. [§§3.1–3.2, Eq. 1](https://arxiv.org/pdf/2612.31059v1#page=3)

### What the agent learns from one attempt

Isaac Sim 5.1 runs the program with PhysX at a default physics step of 4 ms. The trajectory records object poses, joint motion, contact forces, impulses and penetration. A 4 ms step sets the simulator clock. The agent can examine the resulting trajectory after a trial. The harness provides three kinds of evidence for deciding what to edit. [§§3.3–4.1](https://arxiv.org/pdf/2612.31059v1#page=6) · [Table A](https://arxiv.org/pdf/2612.31059v1#page=14)

| Check | What the tools measure | What the measurement helps decide |
| --- | --- | --- |
| Visual consistency | Per-object mask overlap, boundary agreement and depth differences on overlapping pixels after scale alignment | Which object appears at the wrong size or position? Would the camera even reveal a change in wall thickness? |
| Physical validity | Motion after settling, joint tracking errors, contact forces on simulated robot bodies and penetration during motion | Did a body move before the grasp, or did the arm meet an obstruction on the way down? |
| Task constraints | Functions of the recorded trajectory with an allowed range for each result | Did the pins enter far enough, did the charger sit flush and did it stay upright? |

For the charger, the agent required at least 15 mm of pin insertion, an absolute seating gap of at most 1.5 mm and an upright error below 10°. The failed rollout recorded an upright error of 93.2°. The 11 mm gap alone already failed the test. Equation 3 multiplies the pass indicators, so a perfect lift cannot compensate for shallow insertion. Equation 4 separately requires all applicable physical limits to hold. These are checks the agent uses during refinement. A sandbox keeps the benchmark's private criteria and ground truth out of reach. [Eqs. 3–4 and §4.1](https://arxiv.org/pdf/2612.31059v1#page=6) · [Table B](https://arxiv.org/pdf/2612.31059v1#page=15)

The agent compared the rollout with the video and found that the pins missed the openings in the socket’s collision proxy. It rotated the pair of openings by 90° and ran the insertion again. Both pins entered and the charger stayed upright after the gripper released it. The authors report that outcome without giving the three final measurements. The failed and corrected attempts show why the model's contact geometry belongs on the list of things an agent can edit. [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9) · [Fig. C](https://arxiv.org/pdf/2612.31059v1#page=17)

{% assign case_figure = page.figures[1] %}
{% include paper-figure.html figure=case_figure lang="en" %}

### When the right edit is a different grasp

A DROID orange came to rest after a lift of 83 mm, yet its footprint extended 0.2 mm past the allowed boundary. The agent kept the scene fixed and changed the grasp pose. Repeating the motion left a positive margin of 0.7 mm. A different incident with a spoon illustrates the other branch. The simulated thumb and index finger closed on the handle, but the contact normals pointed upward and the spoon stayed down. The agent replaced the beveled collision hull with a flat box. [Table B](https://arxiv.org/pdf/2612.31059v1#page=15)

The agent is encouraged to change the world and policy separately so it can trace what helped. After saving a new world version it renders every input viewpoint again, compares foreground overlap and depth with the earlier version and can undo a change that hurts the visual match. The next policy run tests the remaining discrepancy. If three consecutive edits yield only marginal improvement on one target, the agent stops pursuing it, selects a saved version and records unresolved issues. For example, it can track foreground intersection over union, the overlap area divided by the union of the two masks, and treat a gain below 0.02 as marginal. It may also stop earlier. [§3.4](https://arxiv.org/pdf/2612.31059v1#page=6) · [Appendix A.4](https://arxiv.org/pdf/2612.31059v1#page=15)

## Evidence

### Which worlds actually worked?

Video2World draws on real robot and human demonstrations. The authors evaluate the resulting worlds by running simulated robots. The authors drew 18 instances from the 222-instance release, covering 16 task families from all nine data sources. The authors sampled for coverage, using the human-assisted reference score as a difficulty guide, then manually assigned six simple gripper tasks to Easy and twelve more demanding scenes or motions to Hard. [Fig. A](https://arxiv.org/pdf/2612.31059v1#page=15) · [Appendix B](https://arxiv.org/pdf/2612.31059v1#page=16)

V2WScore combines geometry, functionality and motion accuracy on a 0–100 scale. The image similarity metrics PSNR and SSIM are reported separately. Table 1 averages across task families. Table 2 gives each selected instance equal weight. The counts below follow the percentages and split sizes in Table 2. [Tables 1–2](https://arxiv.org/pdf/2612.31059v1#page=7)

| Simulation evaluation | Comparison with GPT-6 Astra | V2WScore | Task success |
| --- | --- | --- | --- |
| Full Video2World, family means | Published V2WAgent result → ExecWorld | 43.55 → 68.14 | 10.7% → 58.8% |
| V2W-18, same time and token limits | Real2Gym → ExecWorld | 55.61 → 76.67 | 7/18 → 13/18, up 33.3 percentage points |
| Easy, gripper pick-and-place | Real2Gym → ExecWorld | 80.98 → 89.03 | 4/6 → 5/6 |
| Hard, including the charger | Real2Gym → ExecWorld | 42.92 → 70.49 | 3/12 → 8/12, up 41.7 percentage points |

The two systems also differed in how often they built a runnable world. On Hard, Real2Gym built 10/12 and ExecWorld built 12/12. The manually refined reference had privileged assets and annotations. Its scene Chamfer distance, a measure of surface mismatch, was smaller at 1.75 cm against 2.71 cm for ExecWorld, yet it completed four of the twelve tasks. A separate GPT-6.3 Astra comparison in Table 2 gives Codex 13/18 (72.2%) and ExecWorld 15/18 (83.3%). The two backbones have different comparison methods. [§4.2](https://arxiv.org/pdf/2612.31059v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.31059v1#page=7)

### What did the task checks add?

The ablation fixes the backbone and preserves access to raw simulation records in every condition. The authors vary which tools turn those records into diagnoses tied to objects and time steps. Even the agent without automatic feedback could inspect a trajectory and calculate a check itself. On Hard that variant built 11/12 worlds and the table reports 27.3% success. The three rows below all built 12/12, making their success counts easier to compare. [Table 3](https://arxiv.org/pdf/2612.31059v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9)

| Checks available on Hard | Scene Chamfer distance ↓ | Mean progress ↑ | Success ↑ |
| --- | --- | --- | --- |
| Visual | 2.18 cm | 0.20 | 1/12 |
| Visual and physical | 2.03 cm | 0.51 | 5/12 |
| Visual, physical and task | 2.71 cm | 0.77 | 8/12 |

Adding task checks raised success from 5/12 to 8/12 while scene Chamfer distance increased from 2.03 to 2.71 cm. The gain of 25 percentage points came with a worse average surface match. The authors point to clearances and wall thicknesses that are difficult to infer from an occluded view. A slightly wider opening can let a part pass. The table does not identify which specific edits account for the three extra successes. On Easy the same sequence of checks yielded 4/6, 3/6 and 5/6. [Table 3](https://arxiv.org/pdf/2612.31059v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9)

{% assign behavior_figure = page.figures[2] %}
{% include paper-figure.html figure=behavior_figure lang="en" %}

Across all 18 instances, visual feedback alone led to 4.7 policy executions per instance. Adding physical checks brought that to 23.6, including 20.8 trials without rendering. Full feedback averaged 34.7 executions, 10.9 policy changes and 5.9 world changes. Average API cost on Hard at the authors’ list prices rose from $12.70 for visual and physical checks to $20.10 with task checks. The comparison captures how the agent uses extra trials as well as the information in each diagnosis. [Fig. 5](https://arxiv.org/pdf/2612.31059v1#page=9) · [Fig. D](https://arxiv.org/pdf/2612.31059v1#page=17) · [Appendices C.3–C.4](https://arxiv.org/pdf/2612.31059v1#page=18)

## Further Analysis

For a failed insertion, I would save the clearance and orientation at first contact alongside the scene version and motion program. That gives a later replay enough context to test a suspected obstruction.

**Limitation (my reading).** The agent can change both parts of the experiment, so a successful retry alone leaves the accuracy of the socket under other approaches unresolved. [Appendix A.4](https://arxiv.org/pdf/2612.31059v1#page=15)

**Proposed check.** Cross the original and revised proxies with both program versions at the same trial budget, then compare predicted seating depth with physical measurements at approach angles withheld from refinement.

### Related Papers

- [RESET uses recorded joint and gripper commands to check the scene before the agent practices new code.](/paper/p/2611.31894/)
- [Narcissus replays a physical arm’s motor commands to find why a simulated gripper missed a tile.](/paper/p/2612.26114/)
- [Act, Observe, Evolve tests each of two rope models with both the original and the revised program.](/paper/p/2612.28265/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라로 보면 멀쩡한 소켓도 시뮬레이션에서는 구멍이 막혀 있을 수 있다. 삽입에 실패했다는 사실만으로는 소켓을 고칠지 로봇 동작을 바꿀지 결정하기 어렵다.
- **기여.** ExecWorld는 시연 영상으로 장면과 로봇 프로그램을 만들고, 시뮬레이션에서 프로그램을 실행해 얻은 측정값을 바탕으로 두 가지를 고친다.
- **Novelty.** 에이전트는 물체의 어떤 특성이 조작을 가능하게 하는지 가설을 세운다. 검사 도구는 과제 조건을 충족하지 못한 시점과 그때의 물체, 접촉 상태를 짚어 준다.
- **검증.** 같은 GPT-6 Astra에 시간과 토큰 한도를 동일하게 주자 Video2World 18개 사례 중 Real2Gym은 7개, ExecWorld는 13개에 성공했다. Hard에서만 5건 차이가 났다.
- **한계.** 충돌 형상을 바꾸면 삽입이 쉬워질 수 있다. 다른 방향에서 접근할 때 수정한 모델이 실물 로봇이 겪을 접촉까지 정확히 예측할지는 검증이 필요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 충전기는 왜 쓰러졌을까

RoboDojo 영상에서는 그리퍼가 충전기를 멀티탭에 꽂는다. 이 장면을 시뮬레이션으로 옮겼더니 그리퍼가 충전기를 들어 소켓 위까지 가져간 뒤 **완전히 꽂혔을 때보다 11 mm 높은 지점**에서 충전기가 멈췄다. 그리퍼가 손가락을 벌리자 충전기는 옆으로 쓰러졌다. 기록에 삽입 실패 한 줄만 남았다면 놓는 시점과 접근 각도, 소켓 형상이 모두 수정 후보가 된다. 반면 어느 높이에서 동작이 막혔는지 알면 그 순간 핀이 어디에 닿았는지부터 살펴볼 수 있다. [§4.3, 9쪽](https://arxiv.org/pdf/2612.31059v1#page=9) · [Table B, 15쪽](https://arxiv.org/pdf/2612.31059v1#page=15)

시뮬레이터는 같은 소켓의 표면을 두 가지 용도로 표현한다. 카메라에 보이는 모양은 visual mesh가 정한다. 핀이 어디서부터 저항을 받는지는 물리 엔진이 접촉 계산에 쓰는 형상인 **collision proxy**가 정한다. 기본 설정에서는 mesh를 이루는 각 부품을 볼록한 껍질인 convex hull로 감싼다. 소켓 위에 얇은 막을 팽팽하게 씌우면 막이 구멍 위까지 덮이듯이, 볼록한 껍질 하나로 감싸면 오목하게 파인 곳이 메워진다. 부품을 여러 조각으로 나누거나 필요한 모양으로 proxy를 직접 만들면 구멍을 남길 수 있다. 충전기 사례에서는 구멍을 뚫고도 문제가 남았다. 두 구멍을 잇는 방향이 핀 배열과 어긋나 있었다. [부록 A.1](https://arxiv.org/pdf/2612.31059v1#page=13)

### 시연 영상을 직접 시험할 수 있는 장면으로 만들기

ExecWorld는 한 시점 또는 여러 시점에서 찍은 RGB 영상을 입력받는다. 과제를 설명한 문장도 함께 줄 수 있다. GPT-6 Astra를 쓰는 멀티모달 에이전트는 물체를 트리 형태로 정리한다. 말단 노드에는 물체를 하나씩 두고 상위 노드에는 공간 관계와 기능상 서로 의존하는 부분을 기록한다. 충전기와 멀티탭을 각각 얼마나 닮게 만들었는지 확인해도 두 핀의 간격과 방향이 소켓에 맞는지는 알기 어렵다. 트리에 기록한 관계는 두 물체를 함께 놓고 확인해야 할 조건을 찾는 데 쓰인다. [§§3.1–3.2](https://arxiv.org/pdf/2612.31059v1#page=3)

SAM2는 물체별 mask를 추출한다. Depth Anything 3는 깊이를 추정하고 카메라 파라미터의 초기값을 정하는 데 쓰인다. 사람이 시연한 영상에서는 WiLoR가 프레임마다 손의 3D 자세를 추정한다. 에이전트는 이 궤적을 참고해 로봇 손의 상대적인 움직임을 정한다. 규칙적인 형상은 Blender 스크립트로 만들고, 불규칙한 형상에는 TRELLIS도 쓸 수 있다. 각 물체와 그 관계를 하나의 USD 장면 파일에 모은다. 가려진 곳의 형상, 관절 구조, 질량과 마찰처럼 영상만으로 정하기 어려운 속성은 가설로 적어 두고 시뮬레이션에서 물체끼리 접촉한 뒤 다시 살핀다. [Fig. 2와 §3.2](https://arxiv.org/pdf/2612.31059v1#page=4) · [부록 A.1](https://arxiv.org/pdf/2612.31059v1#page=13)

Video2World는 과제군마다 로봇을 지정한다. 에이전트가 바꿀 수 있는 로봇 설정은 베이스의 위치와 방향, 손가락을 포함한 관절의 초기 자세다. 도구 실행과 규칙 적용을 맡은 소프트웨어인 harness는 로봇의 구동 이득, 링크 질량, 마찰 계수, 힘과 속도 한도를 고정한다. 손과 물체를 강제로 연결하는 가상의 관절도 허용하지 않는다. 그리퍼가 충전기를 들어 올리려면 시뮬레이션에서 손가락과 충전기 사이의 접촉만으로 파지를 유지해야 한다. [§3.2](https://arxiv.org/pdf/2612.31059v1#page=4) · [부록 A.2](https://arxiv.org/pdf/2612.31059v1#page=15)

에이전트는 과제마다 실행할 프로그램과 진행 정도를 평가할 함수를 작성한다. 프로그램 형태의 policy가 로봇 손이 거쳐야 할 자세를 지정하면 cuRobo가 역기구학으로 관절 자세를 구하고 지점 사이를 충돌 없이 이동할 경로를 찾는다. 경첩이 움직이는 범위나 물체의 무게중심, 충돌 형상을 따로 시험할 과제도 만들 수 있다. 시연자가 건드리지 않은 물체도 검사 대상이 된다. 논문에서 한 번의 시도와 다음 시도 사이에 갱신하는 대상은 프로그램과 장면 파라미터다. 이 과정에 쓰는 학습 loss나 한 번에 출력할 고정된 action 길이는 제시하지 않는다. [§§3.1–3.2, 식 1](https://arxiv.org/pdf/2612.31059v1#page=3)

### 한 번 실행하면 무엇을 알 수 있나

Isaac Sim 5.1에서 PhysX로 시뮬레이션을 진행한다. 기본 물리 연산 간격은 4 ms다. 이 시간은 시뮬레이터가 물체와 로봇 상태를 갱신하는 간격이다. 에이전트는 한 번의 실행이 끝나면 물체 자세, 관절 움직임, 접촉력, 충격량과 물체끼리 파고든 깊이를 시간순으로 기록한 trajectory를 살펴볼 수 있다. 검사 도구는 이 기록을 세 가지 관점에서 분석해 어디를 고쳐야 할지 판단할 근거를 제공한다. [§§3.3–4.1](https://arxiv.org/pdf/2612.31059v1#page=6) · [Table A](https://arxiv.org/pdf/2612.31059v1#page=14)

| 검사 | 측정 대상 | 판단할 수 있는 내용 |
| --- | --- | --- |
| 시각적 일치 | 물체별 mask의 겹침과 경계 일치도, 깊이 척도를 맞춘 뒤 겹치는 픽셀에서 구한 깊이 차이 | 어떤 물체의 크기나 위치가 다른가? 벽 두께가 달라지면 현재 시점에서 그 차이가 보이는가? |
| 물리적 타당성 | 안정화 후 물체의 움직임, 관절 추종 오차, 로봇 각 부위의 시뮬레이션 접촉력과 동작 중 침투 깊이 | 잡기 전부터 물체가 움직였는가? 팔을 내리던 중 무언가에 걸렸는가? |
| 과제별 조건 | 실행 기록에서 계산한 값과 항목별 허용 범위 | 핀이 충분히 들어갔는가? 충전기가 소켓에 밀착했고 손을 뗀 뒤에도 바로 서 있는가? |

충전기에 설정한 조건은 핀 삽입 깊이 15 mm 이상, 완전히 꽂힌 위치와의 간격이 절댓값으로 1.5 mm 이하, 수직 방향에 대한 기울기 오차 10° 미만이다. 실패한 시도의 기울기 오차는 93.2°였다. 쓰러지기 전에도 11 mm라는 간격만으로 이미 조건을 벗어났다. 식 3은 각 조건의 통과 여부를 0과 1로 표시해 모두 곱한다. 아무리 잘 들어 올려도 얕게 꽂은 채로 성공할 수 없는 이유다. 식 4에 따라 관련 물리 한도도 전부 지켜야 한다. 이 조건은 에이전트가 장면을 수정하면서 직접 쓰는 기준이다. 실행 환경은 에이전트가 평가용 정답과 비공개 채점 기준에 접근하지 못하도록 격리돼 있다. [식 3–4와 §4.1](https://arxiv.org/pdf/2612.31059v1#page=6) · [Table B](https://arxiv.org/pdf/2612.31059v1#page=15)

에이전트는 실행 기록과 원본 영상을 대조해 핀이 소켓의 collision proxy에 뚫린 구멍과 어긋난 것을 발견했다. 구멍 두 개를 한 쌍으로 묶어 90° 돌린 뒤 삽입을 다시 시도했다. 이번에는 핀이 둘 다 들어갔고 그리퍼가 놓은 뒤에도 충전기가 똑바로 서 있었다. 저자들은 재시도 결과를 이렇게 설명했지만 세 항목의 최종 측정값까지 공개하지는 않았다. 이 사례는 로봇이 동작을 끝내지 못한 원인을 찾을 때 물리 엔진이 실제로 사용하는 접촉 형상까지 확인해야 하는 이유를 보여 준다. [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9) · [Fig. C](https://arxiv.org/pdf/2612.31059v1#page=17)

{% assign case_figure = page.figures[1] %}
{% include paper-figure.html figure=case_figure lang="ko" %}

### 잡는 자세를 바꿔야 할 때

DROID의 오렌지는 83 mm까지 올라갔다가 내려온 뒤 완전히 정지했다. 그런데 바닥에 투영한 오렌지의 윤곽이 허용 경계를 0.2 mm 벗어났다. 에이전트는 장면을 그대로 두고 잡는 자세를 바꿨다. 다시 실행하자 경계 안쪽으로 0.7 mm의 여유가 생겼다. 숟가락 사례에서는 다른 선택을 했다. 로봇 손의 엄지와 검지가 손잡이를 집었지만 접촉면의 법선이 위를 향하고 숟가락은 들리지 않았다. 에이전트는 손잡이의 모서리를 비스듬히 깎아 놓은 충돌 형상을 평평한 면이 있는 상자로 교체했다. [Table B](https://arxiv.org/pdf/2612.31059v1#page=15)

어떤 수정이 효과를 냈는지 추적하기 위해 프롬프트는 가급적 장면과 policy를 따로 바꾸도록 권한다. 장면을 수정하면 새 버전을 저장하고 원본 영상의 모든 시점에서 다시 렌더링한다. 이전 버전과 비교해 전경 mask의 겹침과 깊이가 얼마나 달라졌는지 살피고, 영상과의 일치도가 떨어지면 수정한 내용을 되돌릴 수 있다. 다음 실행에서는 남아 있던 문제가 해결됐는지 확인한다. 같은 항목을 세 번 연속 고쳐도 개선 폭이 작으면 해당 항목을 더 수정하지 않고 저장한 버전 중 하나를 고른 뒤 미해결 문제를 기록한다. 전경 mask의 교집합 면적을 합집합 면적으로 나눈 IoU가 0.02 미만으로 개선되는 경우가 한 예다. 그보다 일찍 중단할 수도 있다. [§3.4](https://arxiv.org/pdf/2612.31059v1#page=6) · [부록 A.4](https://arxiv.org/pdf/2612.31059v1#page=15)

## 검증 결과

### 복원한 장면에서 로봇은 과제를 끝냈을까

Video2World는 실물 로봇과 사람이 물건을 조작한 영상을 제공한다. 저자들은 그 영상으로 복원한 환경에서 가상 로봇을 움직여 성능을 측정했다. 공개된 222개 사례 중 9개 데이터 출처와 16개 과제군을 아우르도록 18개를 표집했다. 사람이 직접 다듬은 참조 환경의 점수를 난이도 지표로 참고했고, 장면과 조작의 복잡성을 보고 그리퍼로 물건을 집어 옮기는 간단한 사례 6개를 Easy로, 복잡한 장면이나 까다로운 자세가 필요한 사례 12개를 Hard로 나눴다. [Fig. A](https://arxiv.org/pdf/2612.31059v1#page=15) · [부록 B](https://arxiv.org/pdf/2612.31059v1#page=16)

V2WScore는 형상, 과제 수행 능력, 움직임의 정확도를 합친 100점 만점의 점수다. 영상 유사도인 PSNR과 SSIM은 별도로 보고한다. Table 1은 과제군별로 평균을 낸다. Table 2는 뽑힌 사례 하나하나에 같은 가중치를 준다. 아래 성공 건수는 Table 2의 사례 수와 성공률로 환산했다. [Tables 1–2](https://arxiv.org/pdf/2612.31059v1#page=7)

| 시뮬레이션 평가 | GPT-6 Astra를 쓴 비교군 | V2WScore | 과제 성공 |
| --- | --- | --- | --- |
| 전체 Video2World, 과제군 평균 | 기존에 보고된 V2WAgent → ExecWorld | 43.55 → 68.14 | 10.7% → 58.8% |
| V2W-18, 동일 시간·토큰 한도 | Real2Gym → ExecWorld | 55.61 → 76.67 | 7/18 → 13/18, 33.3%p 상승 |
| Easy, 그리퍼로 집어 옮기기 | Real2Gym → ExecWorld | 80.98 → 89.03 | 4/6 → 5/6 |
| Hard, 충전기 삽입 포함 | Real2Gym → ExecWorld | 42.92 → 70.49 | 3/12 → 8/12, 41.7%p 상승 |

두 방법은 실행 가능한 환경을 만드는 단계부터 차이가 났다. Hard에서 Real2Gym은 12개 중 10개, ExecWorld는 12개 모두에 대해 환경을 만들었다. 별도 참조군인 V2W-HAR는 사람이 정답 주석과 원본 자산을 활용해 직접 다듬었다. 두 표면이 얼마나 어긋나는지 보는 scene Chamfer distance는 V2W-HAR가 1.75 cm로 ExecWorld의 2.71 cm보다 작았다. 그런데 V2W-HAR가 과제까지 마친 경우는 12개 중 4개였다. Table 2에서 GPT-6.3 Astra를 쓴 비교는 별도로 봐야 한다. 이때는 비교 대상도 바뀌며 18개 중 Codex가 13개(72.2%), ExecWorld가 15개(83.3%)에 성공했다. [§4.2](https://arxiv.org/pdf/2612.31059v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.31059v1#page=7)

### 과제 조건을 추가하면 무엇이 달라질까

Ablation에서는 backbone을 고정하고 모든 조건에서 시뮬레이션의 원시 기록을 열어 두었다. 바꾼 것은 그 기록에서 어떤 물체가 어느 시점에 문제를 일으켰는지 정리해 주는 도구의 범위다. 자동으로 feedback을 주지 않는 조건에서도 에이전트는 trajectory를 직접 살피고 필요한 값을 계산할 수 있었다. 이 조건에서는 Hard 12개 중 11개의 환경을 만들었고 표에 기재된 성공률은 27.3%다. 아래 세 조건은 모두 12개의 환경을 만드는 데 성공해 같은 분모로 비교할 수 있다. [Table 3](https://arxiv.org/pdf/2612.31059v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9)

| Hard에서 쓴 검사 | Scene Chamfer distance ↓ | 평균 진행도 ↑ | 성공 ↑ |
| --- | --- | --- | --- |
| 시각 | 2.18 cm | 0.20 | 1/12 |
| 시각·물리 | 2.03 cm | 0.51 | 5/12 |
| 시각·물리·과제 | 2.71 cm | 0.77 | 8/12 |

과제별 검사를 더하자 성공은 12건 중 5건에서 8건으로 늘었고 scene Chamfer distance는 2.03 cm에서 2.71 cm로 커졌다. 성공률이 25%p 오르는 동안 평균적인 표면 일치도는 떨어졌다. 저자들은 가려진 부분의 틈이나 벽 두께를 영상에서 정확히 추정하기 어렵다는 점을 지적한다. 입구를 조금만 넓혀도 걸리던 부품이 통과할 수 있다. 다만 표만으로는 구체적으로 어떤 수정이 세 건의 성공 차이를 만들었는지 분리해 알기 어렵다. Easy에서는 같은 순서로 검사를 추가했을 때 6건 중 4건, 3건, 5건에 성공했다. [Table 3](https://arxiv.org/pdf/2612.31059v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.31059v1#page=9)

{% assign behavior_figure = page.figures[2] %}
{% include paper-figure.html figure=behavior_figure lang="ko" %}

18개 사례 전체에서 시각 검사만 쓸 때는 사례당 평균 4.7회 policy를 실행했다. 물리 검사를 추가하면 23.6회로 늘었고 그중 20.8회는 렌더링 없이 실행했다. 세 검사를 모두 쓰면 평균 실행 34.7회, policy 수정 10.9회, 장면 수정 5.9회였다. 저자들이 정가로 계산한 Hard의 사례당 평균 API 비용도 시각·물리 검사를 쓸 때 12.70달러에서 과제 검사까지 쓸 때 20.10달러로 올랐다. 이 비교에는 한 번의 진단이 제공하는 정보의 차이와 에이전트가 추가로 시도한 동작의 효과가 함께 들어 있다. [Fig. 5](https://arxiv.org/pdf/2612.31059v1#page=9) · [Fig. D](https://arxiv.org/pdf/2612.31059v1#page=17) · [부록 C.3–C.4](https://arxiv.org/pdf/2612.31059v1#page=18)

## 추가 분석

필자라면 삽입에 실패했을 때 첫 접촉 순간의 틈과 방향을 장면 버전, 동작 프로그램과 함께 저장하겠다. 그래야 같은 동작을 재생하면서 어느 부분이 걸렸는지 가설을 시험할 수 있다.

**한계(필자의 판단).** 에이전트는 장면과 동작을 모두 고칠 수 있으므로 재시도에 성공해도 다른 방향에서 접근할 때 소켓 모델이 얼마나 정확할지는 알기 어렵다. [부록 A.4](https://arxiv.org/pdf/2612.31059v1#page=15)

**확인 제안.** 수정 전후의 충돌 형상과 두 버전의 프로그램을 교차해 조합마다 같은 횟수로 실행하고, 수정 과정에서 쓰지 않은 접근 각도에서 예측한 삽입 깊이를 실물 측정값과 대조해 보자.

### 관련 논문

- [RESET은 새로운 코드를 연습하기 전에 기록한 관절·그리퍼 명령을 재생해 장면이 제대로 복원됐는지 검사한다.](/paper/p/2611.31894/)
- [Narcissus는 실물 로봇의 모터 명령을 재생해 시뮬레이션에서 그리퍼가 패를 잡지 못한 원인을 찾는다.](/paper/p/2612.26114/)
- [Act, Observe, Evolve는 두 가지 로프 모델에 수정 전후의 프로그램을 각각 실행해 효과를 분리한다.](/paper/p/2612.28265/)
