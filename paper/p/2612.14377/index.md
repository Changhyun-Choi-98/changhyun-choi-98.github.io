---
layout: paper-brief
nav_exclude: true
section: paper
title: "MobileRUA: An Agent Framework for Household Mobile Manipulation"
description: "MobileRUA shows a language model each robot arm’s reach and lets it switch between goals and small corrections. It completed 42 of 100 simulated household tasks."
paper_id: arxiv:2612.14377
permalink: /paper/p/2612.14377/
comment_id: paper-2612.14377
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: [Zetian Song, Yijin Wang, Qize Yu, Yue Chen, Minghua He, Wenxuan Song, Hongming Chen, Yan Qin, Lianrui Fan, Haocheng Tang, Lihui Niu, Shiyu Huang, Haoang Li, Ping Luo, Jiaqi Zhang, Siwei Ma, Wen Gao]
affiliations: [Peking University, Tsinghua University, The University of Hong Kong, The Hong Kong University of Science and Technology (Guangzhou), Chinese Academy of Sciences, Sun Yat-sen University]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.14377v1
aliases: [MobileRUA]
resource_links:
  - label: Project
    url: https://kaname-madoka18.github.io/mobilerua-page/
  - label: Code
    url: https://github.com/kaname-madoka18/MobileRUA
  - label: Interaction traces
    url: https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset
summary: "MobileRUA shows a language model where each arm can reach and lets it choose between a task goal and a small corrective motion. It completed 42 of 100 simulated household tasks, including packing five tools into a box."
summary_ko: "MobileRUA는 각 팔이 닿는 영역을 카메라 영상에 표시하고, 언어 모델이 이동·파지 목표를 지정하거나 작은 보정 동작을 직접 고르게 한다. 다섯 가지 공구를 상자에 담는 일을 포함해 simulation의 가정 과제 100개 중 42개를 완료했다."
paper_format: system
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.system, system.rua, system.hierarchical-policy, agent.tool-use, agent.replanning, agent.self-verification, task.mobile-manipulation, scenario.long-horizon, trainstage.training-free, release.open-code, release.open-data]
featured_tags: [system.rua, embodiment.mobile-manipulator, armcount.bimanual, execution.event-triggered-control]
conditions:
  - label: "BEHAVIOR-1K · R1 Pro v2 · GPT-6.2-sol · 100 public episodes"
    source: "§§3.1–3.3 and 4.1, Tables 1, 2, 6 and 9, Appendix D"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, modelscope.generalist-model, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, modality.language, cameraview.multi-view, control.mpc, action.discrete-skill, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [cameraview.head-camera, modality.rgb-d, origin.simulated, use.policy-input, use.planner-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
      - [signal.contact-binary, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "BEHAVIOR-1K · RoboHarness V2 public trajectories · instance 301, seed 0"
    source: "Table 2, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, metric.success-rate, metric.task-score, datasource.simulation-data, dataunit.trajectory]
  - label: "BEHAVIOR-1K · single-component removals · GPT-6.2-sol · T00–T19"
    source: "§4.5, Table 5"
    tags: [methodrole.ablation, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "RobotAgentBench · AgiBot G1 · 37 tasks, 100 initial states"
    source: "§4.1, Table 3, Appendix A, Table 6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, modality.language, cameraview.multi-view, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score]
    sensors:
      - [cameraview.head-camera, modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "MobileRUA backbone comparison · B1K first 20 tasks and one paired state per RAB task"
    source: "§4.4, Table 4, Appendix B, Tables 7–8"
    tags: [methodrole.ablation, evalenv.simulation, statistics.paired-trials, probe.controlled-ablation, metric.task-score]
figures:
  - image: /paper/p/2612.14377/images/figure-2-control-loop.webp
    alt:
      en: "The online map, arm masks, preview and robot state feed a multimodal policy with language priors. Two tiers of motion tools connect the policy to the robot."
      ko: "online map, 팔별 reachability mask, 동작 미리보기와 robot state가 language prior를 받은 policy로 들어가고, 두 층의 도구를 거쳐 로봇을 움직이는 구조."
    caption:
      en: "Follow the bottom arrow back to the policy. A controller executes the selected tool at robot speed, then the next decision can use what actually happened."
      ko: "아래쪽 화살표를 따라가면 실제 동작 결과가 policy로 돌아온다. Controller가 선택한 도구를 실행한 뒤 다음 결정을 내릴 때 측정한 상태를 읽는다."
    locator: Figure 2
    source: https://arxiv.org/pdf/2612.14377v1#page=5
  - image: /paper/p/2612.14377/images/t19-reachability-observation.webp
    alt:
      en: "A closed red toolbox in the head-camera view with blue and orange reachability overlays, the top-down map on its right, and two wrist views below."
      ko: "닫힌 빨간 공구상자 주위로 파란색과 주황색 reachability mask가 보이는 머리 영상, 오른쪽의 지도, 아래쪽 양 손목 영상."
    caption:
      en: "The authors’ T19 observation at decision 8, immediately after the first right-arm grasp plan was blocked. The toolbox handle is visible in the head panel, between the colored regions. The next call requests a base move."
      ko: "T19에서 첫 오른팔 grasp plan이 막힌 직후인 여덟 번째 결정의 입력이다. 왼쪽 위의 두 색 영역 사이에 닫힌 상자 손잡이가 보인다. 이어지는 호출은 베이스 이동을 요청한다."
    locator: T19 interaction trace
    source: https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz
  - image: /paper/p/2612.14377/images/figure-3-fridge-and-toolbox.webp
    alt:
      en: "Two time sequences show a refrigerator opening and a robot holding the toolbox lid while placing pliers. The terminal scores are 0.286 and 1.000."
      ko: "냉장고 문을 여는 T03과 공구상자 뚜껑을 받치고 펜치를 넣는 T19의 시간 순서. 최종 Q-score는 각각 0.286과 1.000이다."
    caption:
      en: "Read each row from left to right. T03 changes the contact surface and then the acting arm. In T19 the arms work together. The score at the right covers the entire task."
      ko: "각 행의 왼쪽에서 오른쪽으로 진행된다. 위에서는 접촉면을 바꾸고 문을 미는 팔도 교대한다. 아래에서는 한 팔이 뚜껑을 받치는 동안 다른 팔이 펜치를 넣는다. 오른쪽 점수는 전체 과제의 결과다."
    locator: Figure 3, T03 and T19 rows
    source: https://arxiv.org/pdf/2612.14377v1#page=9
---

## At a Glance

- **Problem.** Seeing a toolbox handle across a table leaves two decisions open. Where should the mobile base stop, and which arm can reach the handle from there?
- **Contribution.** MobileRUA uses one multimodal language model to navigate between rooms and operate a pair of arms. It receives a map, camera views, joint state and text about the task.
- **Novelty.** The head image shows a different reachability mask for each arm. The model can request a destination or grasp, then switch to a small base, torso or gripper motion when execution gets stuck.
- **Evidence.** On 100 BEHAVIOR-1K tasks it completed 42, versus 26 in the public RoboHarness V2 trajectories. On the first 20 tasks, removing the masks from MobileRUA reduced completions from ten to seven.
- **Limitation.** The 100-task test used one initial instance per task in simulation. The controller can pause physics while it waits for the language model, and the policy has no tactile or contact-force input.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## System Design

In a utility room, the robot faces a red toolbox and five loose tools. The assignment is to pack the drill, pliers, flashlight, Allen wrench and screwdriver, leave the box on the work surface and close its lid. The instructions tell the agent that the lid has no latch and can be pushed open. They supply a sequence of intended outcomes, down to confirming that released tools rest inside. The robot must still work out where to stand, where its fingers will meet an object and how to hold the lid clear. The authors released the camera inputs, selected tools and execution records for this episode, T19. [T19 task and interaction archive](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz) · [§3.3, pp. 6–7](https://arxiv.org/pdf/2612.14377v1#page=6)

The first right-arm grasp request gives a concrete reason to move. In decision 7 the agent selects a point in the head view near the handle of the closed box. The planner projects the selected pixel onto the depth surface and checks the distance from the right shoulder. It measures 0.715 m against a limit of 0.700 m. The following observation still shows the handle, and the accompanying receipt reports that the call was blocked. The agent asks the base to move, receives another blocked receipt, and requests a pitch adjustment of −9 degrees. On a new image it selects a point again. After the pitch adjustment, the right-arm planner measured 0.628 m to the newly selected point and returned a 51-waypoint plan. Decision 11 calls that plan by its identifier. The planner, the controller that follows it, and the later command to close the gripper each have a distinct job. [T19 decisions 7–13 and public state queries](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz) · [Appendix A, p. 15](https://arxiv.org/pdf/2612.14377v1#page=15)

{% assign observation = page.figures[1] %}{% include paper-figure.html figure=observation lang="en" %}

The colored regions in that observation explain what the model can see before making a request. Offline, forward kinematics maps feasible joint configurations into a volume that each arm can reach. At runtime the measured base and torso posture determine how those volumes project into the head camera. Blue denotes the left arm and orange the right. A target outside both regions suggests changing stance or torso height. A target under one color suggests an arm to try. The point planner then tests the actual depth, visible free space around the fingers and inverse-kinematics feasibility. It can preview the gripper on the image. A reachable endpoint still leaves the path of the elbow and gripper between joint positions to check. After closure the agent can lift a little and look for the object moving with the gripper. [§3.2, p. 6](https://arxiv.org/pdf/2612.14377v1#page=6) · [Appendix A, p. 15](https://arxiv.org/pdf/2612.14377v1#page=15)

Later in T19, the two arms have different obligations at the same instant. The right arm holds the lid open while the left places the yellow-handled pliers in the compartment. The left arm retracts after a fresh head image shows the pliers resting inside. The evidence for that particular placement is the new image. The evidence for the entire packing assignment is the benchmark's terminal score of 1.000. Figure 3 also shows why this distinction matters. In T03 the right gripper pulls the refrigerator's outer handle, the next view exposes a gap where it can push the inner face, and the left arm takes over to swing the door open. The broader assignment includes clearing plates and food. It ends at the time limit with a Q-score of 0.286 despite the open door. [Figure 3, p. 9](https://arxiv.org/pdf/2612.14377v1#page=9) · [§4.3, p. 10](https://arxiv.org/pdf/2612.14377v1#page=10) · [Table 7, p. 16](https://arxiv.org/pdf/2612.14377v1#page=16)

{% assign trajectories = page.figures[2] %}{% include paper-figure.html figure=trajectories lang="en" %}

For longer travel the policy needs to remember space it can no longer see. On BEHAVIOR-1K, ORB-SLAM3 tracks the head RGB-D camera at 6 Hz. Joint readings relate the camera to the base. The system compares incremental base motion inferred from the camera with motion integrated from measured base velocities. If the estimates diverge beyond a consistency threshold, it starts a new local map and clears navigation targets expressed in the old frame. Accepted depth observations update a three-dimensional grid of signed distances to surfaces, or TSDF, with 5 cm voxels. A top-down rendering shares the four-panel input with the annotated head image and both wrist views. Pixel queries carry the observation identifier so that a grasp uses the depth and posture belonging to the same frame. [§3.2, p. 6](https://arxiv.org/pdf/2612.14377v1#page=6) · [Appendix A, p. 15](https://arxiv.org/pdf/2612.14377v1#page=15) · [Appendix D, pp. 18–19](https://arxiv.org/pdf/2612.14377v1#page=18)

The agent chooses one parameterized primitive at a decision. A map destination delegates route planning to the navigation controller. A local adjustment can set an end-effector displacement, torso target or gripper command. While the primitive runs, the simulated R1 Pro v2 controller reads proprioception at 30 Hz. Its 27 action dimensions cover three base velocities, four torso targets, eight joint targets per arm and two finger-force commands per gripper. The high-level policy receives vision, language and proprioception. The navigation controller separately receives a collision flag that can stop a move, without sensing finger contact forces for the policy. When a move ends or stalls, the host pauses physics and supplies a new image and receipt. Episode history persists through a blocked call. The policy can request diagnostics and select its next tool from the measured configuration. No task-specific weight update is required. An offline model summarizes training demonstrations once per task to supply room layout, object locations and operating notes at the start. [§§3.1–3.3, pp. 5–6](https://arxiv.org/pdf/2612.14377v1#page=5) · [Table 6 and Appendix A, p. 15](https://arxiv.org/pdf/2612.14377v1#page=15) · [§5, p. 11](https://arxiv.org/pdf/2612.14377v1#page=11)

## Operating Conditions

The headline experiment gives each of 100 BEHAVIOR-1K tasks one episode. MobileRUA runs GPT-6.2-sol with medium reasoning effort on the simulated R1 Pro v2 in OmniGibson v3.9.1. All tasks use public instance 301, with a fixed seed determined by task index. Success rate counts whole assignments completed. Q-score measures how many terminal goal conditions are satisfied, on a scale from zero to one, and the table averages those scores across tasks. When the clock expires, the evaluator scores the state the robot has reached. Twenty-nine episodes hit the wall-clock cutoff. Each task therefore contributes one outcome with which to judge coverage across household activities. Estimating reliability over new arrangements of the same kitchen or toolbox requires repeated starting states. [§4.1, p. 7](https://arxiv.org/pdf/2612.14377v1#page=7) · [§5, p. 11](https://arxiv.org/pdf/2612.14377v1#page=11)

| BEHAVIOR-1K · 100 tasks | Mean terminal Q | Success rate | Evaluation source |
| --- | ---: | ---: | --- |
| MobileRUA | 0.5485 | 42.00% | Authors' episodes, one per task |
| RoboHarness V2 | 0.4572 | 26.00% | Public trajectories, one per task |
| WAM model pool | 0.6155 | 41.20% | Verified leaderboard, 17 task groups |
| HiPhys-RSI | 0.6828 | 48.20% | Verified leaderboard, per-task scripts |

MobileRUA exceeds the public RoboHarness V2 archive by 16 percentage points in success and 0.0913 in Q. Across individual tasks its Q is higher on 36, tied on 45 and lower on 19. Both archives use instance 301. RoboHarness V2 used GPT-6 Astra, seed zero and OmniGibson v3.9.3, so their difference includes the backbone and rollout settings. The task-routed systems in the table were evaluated on the organizers' test splits. The WAM pool illustrates what a choice of metric can change. MobileRUA finished a slightly larger share of tasks, while the WAM pool achieved more average progress. HiPhys-RSI leads both measures and uses specialized scripts at execution. [Table 2, p. 8](https://arxiv.org/pdf/2612.14377v1#page=8) · [Appendix B, p. 16](https://arxiv.org/pdf/2612.14377v1#page=16)

To separate the interface choices, the authors reran T00–T19 with GPT-6.2-sol, the same public instance, identical per-task seeds and one component disabled at a time. Keeping both tool tiers and removing only the reachability masks reduced completions from ten to seven on the same twenty tasks. Partial progress fell as well. The full system needed 208.6 decisions per episode on average, compared with 262.8 without the masks. The three-completion difference is a net count across the subset. The paper does not assign those three outcomes to particular blocked requests in the toolbox trace. [§4.5, Table 5, p. 11](https://arxiv.org/pdf/2612.14377v1#page=11)

| Fixed 20-task subset | Mean Q | Completed | Mean decisions per episode | Mean total tokens per episode |
| --- | ---: | ---: | ---: | ---: |
| Full MobileRUA | 0.6448 | 10/20 | 208.6 | 76.10 M |
| Goal-level tools only | 0.4139 | 5/20 | 248.4 | 91.24 M |
| Motion-level tools only | 0.5782 | 9/20 | 318.5 | 117.21 M |
| Without the online TSDF | 0.4948 | 7/20 | 274.2 | 99.81 M |
| Without reachability masks | 0.5181 | 7/20 | 262.8 | 96.18 M |
| Without language priors | 0.5490 | 8/20 | 251.6 | 90.12 M |

The two tool removals have different costs. With only destination and grasp goals, a blocked approach leaves the agent fewer ways to alter a joint, step the base or make a small contact correction. This condition lost five completions. With only motion tools, the policy retained most completions, at the cost of specifying more intermediate actions itself. Restoring the goal tools reduced decision turns by 34.5% relative to motion only and increased completions by one. Changing the backbone also mattered. With the full interface and the same twenty starts, GPT-6.1-sol completed five tasks and GPT-6.2-sol completed ten. Their mean Q-scores were 0.3931 and 0.6448. The stronger model improved progress on nine tasks and tied on eleven. [Table 4, p. 10](https://arxiv.org/pdf/2612.14377v1#page=10) · [Table 5, p. 11](https://arxiv.org/pdf/2612.14377v1#page=11) · [Table 7, p. 16](https://arxiv.org/pdf/2612.14377v1#page=16)

RobotAgentBench changes the robot, the sensors and the score. The simulated AgiBot G1 uses head and wrist RGB cameras, multi-view localization, a supplied 4 cm occupancy grid and 20 Hz control. The authors allocate 100 initial states across 37 tasks, average within each task, then weight five capability dimensions equally. MobileRUA scores 70.5 out of 100 against 62.3 for the official Codex / Astra 6.2 entry. Discovery accounts for much of the difference, at 90.7 versus 42.2. Both score 100 on reasoning, while Codex / Astra 6.2 scores higher on manipulation, 64.7 versus 50.1. For the separate backbone test the authors pair one shared initial state per task, giving 37 states and a five-dimension average of 69.20 for GPT-6.2-sol. The denominators explain why the same model has two reported averages. [Table 3, p. 8](https://arxiv.org/pdf/2612.14377v1#page=8) · [Table 4, p. 10](https://arxiv.org/pdf/2612.14377v1#page=10) · [Appendix A, pp. 15–16](https://arxiv.org/pdf/2612.14377v1#page=15)

## Further Analysis

The toolbox trace suggests a reusable design choice. Give the policy both the reason a reach failed and a tool that can change the stance on its next turn. [T19 interaction trace](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz)

**Limitation (authors).** The 30 Hz controller can act between language-model calls, but the 100 simulated episodes still averaged 170.7 minutes of wall time, including 128.2 minutes waiting for inference. [§5, p. 11](https://arxiv.org/pdf/2612.14377v1#page=11) · [Table 9, p. 18](https://arxiv.org/pdf/2612.14377v1#page=18)

**Proposed check.** Repeat the mask ablation across paired toolbox positions and record shoulder-distance rejections, corrective moves and successful placements separately to locate the stage at which the overlay helps.

### Related Papers

- [How ACAP coordinates agents controlling different body parts](/paper/p/2611.31205/)
- [How BodyHarness previews and revises humanoid motions](/paper/p/2612.16041/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 테이블 건너편에 공구상자 손잡이가 보여도 베이스를 어디에 세워야 하는지, 거기서 어느 팔이 닿는지는 카메라 영상만으로 판단하기 어렵다.
- **기여.** MobileRUA는 하나의 multimodal language model에 지도, 카메라 영상, 관절 상태와 과제 설명을 주어 방 사이 이동부터 양팔 조작까지 맡긴다.
- **핵심 설계.** 머리 영상에 각 팔이 닿는 영역을 다른 색으로 표시한다. Policy는 이동·파지 목표를 지정할 수 있고, 접근이 막히면 베이스·몸통·그리퍼를 조금씩 움직이는 도구를 고를 수 있다.
- **검증.** BEHAVIOR-1K의 100과제 중 42개를 완료했다. 공개 RoboHarness V2 궤적은 26개였다. 첫 20과제에서 MobileRUA의 reachability mask만 제거하면 완료 수가 10개에서 7개로 줄었다.
- **한계.** 100과제 평가는 simulation에서 과제당 하나의 초기 배치를 사용했다. 모델 응답을 기다리는 동안 물리를 멈출 수 있으며, policy는 tactile 또는 contact-force 신호를 받지 않는다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 시스템 설계

다용도실 작업대에 빨간 공구상자와 공구 다섯 개가 놓여 있다. T19의 완료 조건은 전동드릴, 펜치, 손전등, 육각 렌치, 드라이버를 모두 넣고 뚜껑을 닫은 상자를 원래 작업대 위에 두는 것이다. 에이전트가 받은 첫 지시에는 뚜껑에 잠금장치가 없어 밀어 열 수 있다는 정보와, 물체를 놓을 때마다 안에 잘 놓였는지 확인하라는 단계별 설명까지 있다. 그 설명만으로 손잡이에 닿는 베이스 위치나 손가락의 접촉점이 정해지지는 않는다. 공구를 넣는 동안 뚜껑을 받쳐야 할 때 어느 팔을 비워 둘지도 결정해야 한다. 저자들이 공개한 T19 실행 기록에는 각 시점에 모델이 본 영상, 요청한 도구, 직전 동작의 판정이 함께 남아 있다. [T19 원래 과제와 실행 기록](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz) · [§3.3, 6–7쪽](https://arxiv.org/pdf/2612.14377v1#page=6)

일곱 번째 결정에서 모델은 닫힌 상자의 손잡이 근처를 가리키며 오른팔 grasp plan을 요청했다. Planner는 머리 영상에서 지정한 픽셀의 depth로 실제 표면점을 구하고, 그 점에서 오른쪽 어깨까지의 거리를 계산했다. 허용 조건은 0.700 m 미만인데 측정값은 0.715 m였다. 다음 입력에도 손잡이는 선명하게 보이지만, 직전 호출의 결과에는 접근이 막혔다고 기록돼 있다. 에이전트가 베이스 이동을 요청하고 그 호출에서도 목표 도달 실패를 통보받자, 이번에는 pitch를 −9도로 조정했다. 자세 조정 후 새 영상에서 다시 지정한 점까지의 거리는 오른쪽 어깨 기준 0.628 m였고, planner는 51개 waypoint로 구성된 계획을 반환했다. 열한 번째 결정에서 모델은 그 계획의 ID를 지정해 실행했다. 도달 가능한 자세를 찾는 것, 팔이 그 자세를 따라 움직이는 것, 그리퍼를 닫는 것이 각각 별도 호출인 이유가 드러난다. [T19 결정 7–13 및 public state 조회](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz) · [부록 A, 15쪽](https://arxiv.org/pdf/2612.14377v1#page=15)

{% assign observation = page.figures[1] %}{% include paper-figure.html figure=observation lang="ko" %}

위 영상의 두 색 영역을 만드는 출발점은 팔의 관절이다. 각 팔의 가능한 관절 조합으로 손끝이 어느 공간까지 갈 수 있는지 forward kinematics로 미리 구해 둔다. 실행 중에는 베이스와 몸통에서 측정한 현재 자세를 대입하고 그 공간을 머리 카메라 영상에 투영한다. 파란색은 왼팔, 주황색은 오른팔이 닿는 범위다. 목표가 두 영역 밖에 있으면 베이스를 다시 세우거나 몸통 높이를 바꿀 후보가 생긴다. 한 색 안에 있으면 그 팔로 파지를 요청할 근거가 생긴다. 이어서 point planner가 현재 depth, 손가락이 들어갈 여유 공간, inverse kinematics로 가능한 손목 자세를 검사하고 화면에 그리퍼의 예상 자세를 보여줄 수 있다. 손끝이 목표 자세에 닿더라도 접근 도중 팔꿈치나 그리퍼가 다른 물체에 부딪힐 여지는 남는다. 파지 동작 후에는 물체를 조금 들어 올려 그리퍼를 따라오는지 다음 영상으로 확인한다. [§3.2, 6쪽](https://arxiv.org/pdf/2612.14377v1#page=6) · [부록 A, 15쪽](https://arxiv.org/pdf/2612.14377v1#page=15)

같은 T19의 후반부에서는 두 팔에 서로 다른 역할이 필요하다. 오른팔이 열린 뚜껑을 받치는 동안 왼팔이 노란 손잡이의 펜치를 안에 넣는다. 왼팔을 빼는 시점은 펜치를 내려놓으라는 명령을 보냈을 때가 아니라 새 머리 영상에서 펜치가 상자 안에 안정적으로 놓인 것을 확인한 뒤다. 이 영상이 확인한 것은 펜치 한 개의 배치다. 다섯 공구와 뚜껑, 상자 위치까지 포함한 과제 전체는 benchmark의 최종 Q-score 1.000으로 확인했다. 냉장고 문을 여는 T03은 국소적인 성공과 과제 점수의 차이를 보여준다. 오른팔이 손잡이를 당겨 틈을 만들고, 새 영상에서 드러난 안쪽 면을 밀다가 왼팔로 교대해 문을 활짝 연다. 접시와 음식을 정리하는 전체 과제는 시간 제한에 도달했고, 최종 점수는 0.286이었다. [Figure 3, 9쪽](https://arxiv.org/pdf/2612.14377v1#page=9) · [§4.3, 10쪽](https://arxiv.org/pdf/2612.14377v1#page=10) · [Table 7, 16쪽](https://arxiv.org/pdf/2612.14377v1#page=16)

{% assign trajectories = page.figures[2] %}{% include paper-figure.html figure=trajectories lang="ko" %}

작업대에서 문밖으로 이동하면 조금 전 지나온 가구가 카메라 시야에서 사라진다. BEHAVIOR-1K 구현에서는 ORB-SLAM3가 머리 RGB-D 영상을 6 Hz로 추적한다. 관절 상태와 forward kinematics로 카메라와 베이스 사이의 변환을 구하면, 영상에서 추정한 베이스 변위와 같은 시간에 측정한 베이스 속도를 적분한 변위를 비교할 수 있다. 두 값이 허용 범위 이상 어긋나면 새로운 지도 좌표계를 시작하고 이전 좌표계로 지정한 이동 목표를 지운다. 일관성 검사를 통과한 depth는 표면까지의 부호 있는 거리를 담는 3차원 격자, 즉 TSDF에 누적한다. 격자 한 칸은 5 cm다. 위에서 내려다본 지도, 팔 도달 영역을 그린 머리 영상, 왼손목 영상, 오른손목 영상을 한 장에 배치해 다음 결정에 제공한다. 픽셀을 3차원 점으로 바꾸는 질의에는 observation ID가 따라붙어, 로봇이 움직인 뒤 다른 시점의 depth나 관절 상태를 잘못 결합하는 일을 막는다. [§3.2, 6쪽](https://arxiv.org/pdf/2612.14377v1#page=6) · [부록 A, 15쪽](https://arxiv.org/pdf/2612.14377v1#page=15) · [부록 D, 18–19쪽](https://arxiv.org/pdf/2612.14377v1#page=18)

모델은 한 번의 결정에서 인자를 채운 primitive 하나를 고른다. 방을 건널 때 지도에서 도착 위치와 방향을 지정하면 주행 controller가 장애물을 고려해 경로를 계획한다. 접촉 위치를 다듬을 때는 손끝의 상대 변위, 몸통 자세, 그리퍼 동작을 직접 지정할 수 있다. 한 호출이 진행되는 동안 simulation의 R1 Pro v2는 30 Hz로 proprioception을 읽는다. 27차원 action은 베이스 속도 3개, 몸통 목표 4개, 팔마다 관절 목표 8개, 그리퍼마다 손가락 힘 명령 2개로 구성된다. 손가락 힘은 출력 명령이다. 상위 policy의 관측은 영상·언어·proprioception이며, 주행 controller가 접촉을 감지해 정지하는 데는 별도의 이진 collision 신호가 쓰인다. 도구가 끝나거나 막히면 시뮬레이터가 물리를 멈추고 새 영상과 실행 결과를 건넨다. 실패한 호출 뒤에도 해당 episode의 이력이 이어지므로, 에이전트는 상세 진단을 조회한 뒤 실제로 도달한 자세에서 다음 도구를 선택할 수 있다. 과제마다 모델 가중치를 학습하는 과정은 없다. 다만 훈련 시연을 과제당 한 번 미리 읽어 방의 구조, 물체 위치, 작업 요령을 요약한 언어 정보가 첫 입력에 포함된다. [§§3.1–3.3, 5–6쪽](https://arxiv.org/pdf/2612.14377v1#page=5) · [Table 6과 부록 A, 15쪽](https://arxiv.org/pdf/2612.14377v1#page=15) · [§5, 11쪽](https://arxiv.org/pdf/2612.14377v1#page=11)

## 실행 조건과 결과

주평가는 BEHAVIOR-1K의 가정 과제 T00–T99에 각각 한 번의 episode를 배정했다. GPT-6.2-sol의 reasoning effort를 medium으로 두고 OmniGibson v3.9.1에서 R1 Pro v2를 실행했다. 각 과제는 공개 instance 301을 사용했고 seed는 과제 번호별로 고정했다. Success rate는 지시 전체를 끝낸 과제의 비율이다. Q-score는 종료 시점에 목표 조건을 얼마나 만족했는지 0부터 1까지로 표현한다. 따라서 냉장고 문을 열었지만 정리를 끝내지 못한 T03도 부분 점수를 받는다. 제한 시간에 걸린 29개 episode도 그 순간의 상태로 채점했다. 이 평가에서 100이라는 수는 서로 다른 집안일의 폭을 나타낸다. 같은 공구상자의 위치를 바꿔 반복했을 때 몇 번 성공할지는 별도의 반복 실험이 필요하다. [§4.1, 7쪽](https://arxiv.org/pdf/2612.14377v1#page=7) · [§5, 11쪽](https://arxiv.org/pdf/2612.14377v1#page=11)

| BEHAVIOR-1K · 100과제 | 최종 평균 Q | Success rate | 비교에 사용한 결과 |
| --- | ---: | ---: | --- |
| MobileRUA | 0.5485 | 42.00% | 저자가 과제별로 한 번씩 실행 |
| RoboHarness V2 | 0.4572 | 26.00% | 과제별 공개 궤적 |
| WAM model pool | 0.6155 | 41.20% | 공식 검증 순위표, 17개 과제 그룹 |
| HiPhys-RSI | 0.6828 | 48.20% | 공식 검증 순위표, 과제별 스크립트 |

RoboHarness V2 공개 기록에 비해 MobileRUA의 success rate는 16%p, 평균 Q는 0.0913 높았다. 과제별 Q는 36개에서 높고 45개에서 같았으며 19개에서는 낮았다. 두 기록의 공통점은 공개 instance 301을 썼다는 것이다. RoboHarness V2 쪽은 GPT-6 Astra, seed 0, OmniGibson v3.9.3을 사용했으므로, 16%p에는 backbone과 실행 조건의 영향도 들어간다. 과제별 모델이나 스크립트를 선택하는 WAM model pool과 HiPhys-RSI는 주최 측 테스트 분할의 공식 기록이다. MobileRUA는 WAM model pool보다 전체 완료 비율이 0.8%p 높지만, 목표 조건을 평균 얼마나 달성했는지는 WAM 쪽이 높다. 과제별 스크립트를 갖춘 HiPhys-RSI는 두 지표 모두에서 더 높은 결과를 냈다. [Table 2, 8쪽](https://arxiv.org/pdf/2612.14377v1#page=8) · [부록 B, 16쪽](https://arxiv.org/pdf/2612.14377v1#page=16)

Reachability mask가 실제 결정에 어떤 도움을 주었는지는 Table 5에서 더 가깝게 볼 수 있다. 저자들은 첫 20과제인 T00–T19로 범위를 고정하고 GPT-6.2-sol, 공개 instance, 과제별 seed를 일치시켜 한 번에 한 구성요소만 제거했다. 두 종류의 도구를 모두 둔 채 reachability mask만 제거하자 같은 20과제에서 완료 수가 10개에서 7개로 줄었다. 평균 Q도 0.6448에서 0.5181로 낮아졌고, episode당 필요한 결정은 평균 208.6회에서 262.8회로 늘었다. 세 건은 20과제 전체에서 집계한 완료 수의 차이다. Figure 3에 나온 공구상자의 특정 파지 실패가 이 차이 중 하나였는지까지 판별할 과제별 mask 비교는 제시하지 않았다. [§4.5, Table 5, 11쪽](https://arxiv.org/pdf/2612.14377v1#page=11)

| 고정된 20과제 | 평균 Q | 완료 수 | Episode당 평균 결정 횟수 | Episode당 평균 전체 token |
| --- | ---: | ---: | ---: | ---: |
| 전체 MobileRUA | 0.6448 | 10/20 | 208.6 | 76.10 M |
| Goal-level 도구만 사용 | 0.4139 | 5/20 | 248.4 | 91.24 M |
| Motion-level 도구만 사용 | 0.5782 | 9/20 | 318.5 | 117.21 M |
| Online TSDF 제거 | 0.4948 | 7/20 | 274.2 | 99.81 M |
| Reachability mask 제거 | 0.5181 | 7/20 | 262.8 | 96.18 M |
| Language prior 제거 | 0.5490 | 8/20 | 251.6 | 90.12 M |

두 층의 도구는 서로 다른 부담을 덜어준다. 도착 위치와 파지 목표만 지정할 수 있는 조건에서는 접근이 막힌 뒤 베이스를 조금 움직이거나 몸통 자세를 바꾸고 접촉점을 미세 조정할 선택지가 줄어든다. 이 조건의 완료 수가 가장 크게 떨어져 5개였다. 반대로 세밀한 동작만 남겨도 9개를 끝냈지만, 모델이 더 많은 중간 동작을 직접 지정해야 해 결정 횟수가 318.5회로 늘었다. 여기에 goal-level 도구를 다시 쓸 수 있게 하면 완료가 한 건 늘면서 결정 횟수가 34.5% 감소한다. 별도 실험에서는 전체 도구와 20개 시작 상태를 고정한 채 backbone을 바꿨다. GPT-6.1-sol은 5개, GPT-6.2-sol은 10개를 끝냈고 평균 Q는 0.3931과 0.6448이었다. 더 강한 모델의 Q는 9개 과제에서 올라가고 11개에서 같았다. 어느 도구를 주느냐와 그 도구를 고르는 모델을 무엇으로 쓰느냐가 모두 결과에 영향을 준다. [Table 4, 10쪽](https://arxiv.org/pdf/2612.14377v1#page=10) · [Table 5, 11쪽](https://arxiv.org/pdf/2612.14377v1#page=11) · [Table 7, 16쪽](https://arxiv.org/pdf/2612.14377v1#page=16)

다른 benchmark인 RobotAgentBench로 옮기면 로봇과 관측, 점수 단위가 함께 달라진다. 이곳의 AgiBot G1은 simulation에서 머리·양손목 RGB 영상과 여러 카메라에서 추정한 위치, 제공된 4 cm occupancy grid를 쓰고 20 Hz로 제어한다. 저자들은 37개 과제에 총 100개 초기 상태를 배분해 과제 안에서 먼저 평균한 뒤 조작, 발견, 추론, 복구, 교란에 대한 강건성 다섯 능력에 같은 비중을 주었다. MobileRUA의 100점 만점 평균은 70.5, 공식 Codex / Astra 6.2 기록은 62.3이었다. 차이가 가장 두드러진 항목은 Discovery로 90.7 대 42.2였다. Reasoning은 양쪽 모두 100점이고 Manipulation은 MobileRUA 50.1, 상대 64.7로 순서가 바뀐다. Backbone 교체만 보는 Table 4는 과제당 공통 초기 상태 한 개씩, 총 37개만 짝지어 비교한다. 여기서 GPT-6.2-sol의 평균은 69.20이다. 두 표에서 같은 모델의 평균이 다른 이유는 출발 상태와 집계 대상이 다르기 때문이다. [Table 3, 8쪽](https://arxiv.org/pdf/2612.14377v1#page=8) · [Table 4, 10쪽](https://arxiv.org/pdf/2612.14377v1#page=10) · [부록 A, 15–16쪽](https://arxiv.org/pdf/2612.14377v1#page=15)

## 추가 분석

공구상자 사례에서 다른 로봇으로 옮길 만한 설계는 파지 거절 사유를 알려주고 다음 호출에서 그 원인을 바꿀 수단까지 제공한 점이다. 어깨와 목표점 사이의 거리가 문제라면, 에이전트가 베이스나 몸통 자세를 바꾸고 새 관측에서 다시 계획할 수 있다. [T19 실행 기록](https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset/blob/4ab862d5b90f06f821ff57b578e64eb505ae02ea/behavior1k/trajectories/t19.tar.gz)

**한계(저자).** 호출 사이에 30 Hz controller가 움직여도 100개 simulation episode의 평균 실제 소요 시간은 170.7분이었고 그중 128.2분을 모델 응답 대기에 썼다. [§5, 11쪽](https://arxiv.org/pdf/2612.14377v1#page=11) · [Table 9, 18쪽](https://arxiv.org/pdf/2612.14377v1#page=18)

**확인 제안.** 여러 공구상자 배치를 짝지어 mask 유무를 비교하고, 어깨 거리 검사에서 거절된 횟수와 자세 보정 횟수, 최종 배치 성공을 따로 기록하면 어느 단계부터 도움이 되는지 확인할 수 있다.

### 관련 논문

- [ACAP이 신체 부위별 에이전트의 제어를 조율하는 방법](/paper/p/2611.31205/)
- [BodyHarness가 휴머노이드의 움직임을 미리 보고 수정하는 과정](/paper/p/2612.16041/)
