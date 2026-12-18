---
layout: paper-brief
nav_exclude: true
section: paper
title: "BodyHarness: An Efficient Path Toward General-Purpose Humanoid Autonomy"
description: "BodyHarness lets a vision-language model preview and edit humanoid motions. In simulated tabletop grasping, small motor-token edits raised success from 35% to 85%."
paper_id: "arxiv:2612.16041"
permalink: /paper/p/2612.16041/
comment_id: paper-2612.16041
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Zhen Yang", "Peizhong Ge", "Muzi Wang", "Yihan Fang", "Ruixiang Wang", "Hengyan Liu", "Yuxin Tian", "Hai Zhang", "Haochen Song", "Yabin Zhang", "Kui Jia"]
affiliations: ["The Chinese University of Hong Kong, Shenzhen", "DexForce Technology Co., Ltd.", "The University of Hong Kong", "Harbin Institute of Technology, Shenzhen"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16041v1
aliases: ["BodyHarness", "iGPC", "imagination-trained Generative Pre-trained Controller"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16041v1
summary: "BodyHarness lets a pretrained vision-language model call whole-body motor skills and preview a grasp before the humanoid moves. In a simulated tabletop grasp, directing small edits to motor tokens achieved 85% success, compared with 35% for executing the original proposal and 18% for resampling motions."
summary_ko: "BodyHarness는 pretrained vision-language model이 전신 motor skill을 호출하고, 물체를 잡기 직전에 동작 결과를 예측해 motor token을 수정하는 시스템이다. MuJoCo tabletop grasp의 success rate는 원래 동작을 실행하면 35%, 새 동작을 샘플링해 평가하면 18%, VLM이 수정할 token을 고르면 85%였다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.system, contribution.method, artifact.controller, family.vlm, family.world-model, system.hierarchical-policy, agent.skill-library, agent.subgoal-planning, agent.tool-use, agent.replanning, goal.compute-efficiency]
featured_tags: [embodiment.humanoid, agent.skill-library, family.world-model, mechanism.iterative-refinement, evalenv.real-robot]
conditions:
  - label: "GPT-6 Astra skill selection and optional verification on the physical humanoid"
    source: "§§III-A, III-C and IV, Figs. 1–2"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, role.planner, role.verifier, agent.self-verification, modality.language, modality.proprioception, embodiment.humanoid, evalenv.real-robot, action.discrete-skill, frame.robot-base-frame, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
  - label: "Skill learning in a world model fitted to simulator logs"
    source: "§III-B, Figs. 2(b)–3, Eqs. 4–7 and §V"
    tags: [methodrole.proposed-method, role.controller, family.world-model, embodiment.humanoid, datasource.simulation-data, dataunit.trajectory, learning.model-based-rl, learning.supervised-learning, trainstage.pretraining, mechanism.autoregression, objective.forward-dynamics, objective.reward-prediction, objective.next-token-prediction, adapt.frozen-backbone, adapt.adapter-tuning, traincoverage.multi-task-training]
  - label: "Physical humanoid · squat and pick fruit from the floor · 10 trials"
    source: "§IV-A, Table I, row 1"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, task.grasping, task.mobile-manipulation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
  - label: "Physical humanoid · fetch an object from a shelf and deliver it to a table · 10 trials"
    source: "§IV-A, Table I, row 2"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, task.mobile-manipulation, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
  - label: "Physical humanoid · hand fruit to a person · 10 trials"
    source: "§IV-A, Table I, row 3"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, task.handover, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
  - label: "Physical humanoid · approach a ball and lift it with both hands · 10 trials"
    source: "§IV-A, Table I, row 4"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, armcount.bimanual, task.grasping, task.mobile-manipulation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
  - label: "SIMPLE · four tasks used to tune phase parameters · ten trials at each of L0–L2"
    source: "§IV-B, Table II, BodyHarness first four columns"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, eef.parallel-gripper, modality.proprioception, agent.skill-library, exposure.seen, evalcoverage.multi-task-evaluation, task.mobile-manipulation, task.grasping, metric.success-rate]
  - label: "SIMPLE · bend and pick held out from phase tuning · 30 trials"
    source: "§IV-B, Table II, BodyHarness final column"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, eef.parallel-gripper, modality.proprioception, agent.skill-library, exposure.held-out, exposure.zero-shot, unseen.unseen-task, task.grasping, metric.success-rate]
  - label: "Published SIMPLE rates for GPC, Ψ0 and DreamZero · means across L0–L2"
    source: "§IV-B, Table II, GPC, Ψ0 and DreamZero rows"
    tags: [methodrole.baseline, evalenv.simulation, embodiment.humanoid, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Published SIMPLE rates for GR00T N1.6 · means across L0–L2"
    source: "§IV-B, Table II, GR00T N1.6 row"
    tags: [methodrole.baseline, modelname.gr00t-n1-6, evalenv.simulation, embodiment.humanoid, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "MuJoCo tabletop grasp · unmodified expert proposal"
    source: "§IV-C, Fig. 4, No refine"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.grasping, scenario.tabletop, metric.pose-error, metric.success-rate]
  - label: "MuJoCo tabletop grasp · resampling, fixed token rules and Cartesian residuals"
    source: "§IV-C, Fig. 4, three world-model comparisons"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, task.grasping, scenario.tabletop, family.world-model, probe.controlled-ablation, metric.pose-error, metric.success-rate]
  - label: "MuJoCo tabletop grasp · VLM-guided sparse token edits and world-model preview"
    source: "§III-C, Eqs. 8–10 and §IV-C, Fig. 4"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, task.grasping, scenario.tabletop, family.world-model, family.vlm, mechanism.iterative-refinement, inference.test-time-search, execution.receding-horizon, goal.precision, metric.pose-error, metric.success-rate]
figures:
  - image: /paper/p/2612.16041/images/bodyharness-fig2-control-and-preview.png
    alt:
      en: "A VLM receives a scene and proprioception, calls a motor expert, and can preview and revise discrete motor tokens before joint control."
      ko: "VLM이 장면·proprioception을 받아 motor expert를 호출하고 joint action 실행 전에 motor token을 예측·수정하는 흐름"
    caption:
      en: "Follow the chip bag across the top row. The lower left shows how a shared decoder learns the motion vocabulary. The lower right shows where a failed grasp preview leads to an edit."
      ko: "위쪽은 칩 봉지의 위치가 grasp 명령에 전달되는 과정이다. 왼쪽 아래에는 동작을 token으로 학습하는 과정, 오른쪽 아래에는 grasp preview가 실패해 token을 다시 고르는 분기가 있다."
    locator: "Fig. 2 · p. 3"
    source: "https://arxiv.org/pdf/2612.16041v1#page=3"
  - image: /paper/p/2612.16041/images/bodyharness-fig1c-loco-manipulation.jpg
    alt:
      en: "Physical humanoids transport objects, move fruit from a person to a bowl, and lift a ball with two hands."
      ko: "실물 humanoid가 물체를 옮기고 사람이 건넨 과일을 그릇에 놓으며 양손으로 공을 드는 장면"
    caption:
      en: "These photographs show the reach of the physical demonstrations. The ball sequence at right is an example of the two-handed action counted separately in Table I."
      ko: "실물 시연에서 로봇이 사람·물체와 만나는 장면이다. 맨 오른쪽처럼 공에 다가가 양손으로 드는 동작은 Table I에서 별도 과제로 집계한다."
    locator: "Fig. 1(c) · p. 1"
    source: "https://arxiv.org/pdf/2612.16041v1#page=1"
  - image: /paper/p/2612.16041/images/bodyharness-fig4-grasp-refinement.png
    alt:
      en: "MuJoCo tabletop grasp curves show hand-to-target distance over 200 ms and bars show success rates for five strategies."
      ko: "MuJoCo tabletop grasp의 200 ms 손–표적 거리 곡선과 다섯 가지 동작 수정 방법별 success rate"
    caption:
      en: "Panel (a) traces one replay in millimeters. Panel (b) compares grasp success across strategies. The orange VLM-guided condition finishes closest to the target and has the highest bar."
      ko: "(a)는 한 replay에서 시간에 따른 손–표적 거리를 mm로, (b)는 각 방법의 grasp success rate를 %로 표시한다. 주황색 VLM-guided 조건이 목표에 가장 가깝게 끝나고 성공률도 가장 높다."
    locator: "Fig. 4 · p. 5"
    source: "https://arxiv.org/pdf/2612.16041v1#page=5"
---

## At a Glance

- **Problem.** Fetching food requires a humanoid to choose where to stand, reach without losing balance and carry the object. Training a separate whole-body controller for every new skill makes adapting to a new body expensive.
- **Contribution.** A pretrained vision-language model (VLM) calls a library of motor experts for one humanoid. Each expert adds a 30 MB adapter to a common controller.
- **Novelty.** A differentiable world model helps train that controller and lets the robot preview a difficult movement. The VLM can change individual motor tokens before a grasp.
- **Evidence.** The robot completed 8/10 physical shelf-to-table deliveries. In a separate SIMPLE simulation with direct robot and object states, the controller solved 29/30 bend-and-pick trials held out from tuning.
- **Limitation.** The four physical tasks have ten trials each, and the authors report inconsistent totals. The comparison of five grasp-refinement strategies took place in MuJoCo.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

When a person asks for a bag of chips, there are two distances to resolve. One is from the robot to a place beside the table where it can stand and reach. The other is between its hand and the bag as it closes the grasp. BodyHarness gives the first target to a walking expert and can inspect the predicted motion toward the second before the hand moves. The chips example in Figure 2 is the authors’ walkthrough of the interface. The counted physical delivery task, described below, starts at a shelf and ends at a table near the user. [Figure 2 and §III-A](https://arxiv.org/pdf/2612.16041v1#page=3)

On the physical humanoid, GPT-6 Astra handles perception, planning and optional refinement. The input includes a language objective, environmental observations from a head-mounted RGB-D camera, and the robot’s own bodily state, or proprioception. The VLM identifies the relevant bag and plans to approach the table, grasp the bag, return and hand it over. It consults the names, argument lists and descriptions of skills in a library. The paper illustrates a call to `WalkTo(x=1.2, y=0.5)`. The two numbers specify a waypoint in the robot’s current base frame. The walking expert generates a sequence of motor tokens for that destination. On deployment the motor experts run on an offboard computer and send commands to the robot over Wi-Fi. [§III-A](https://arxiv.org/pdf/2612.16041v1#page=3) [§IV, hardware setup](https://arxiv.org/pdf/2612.16041v1#page=5)

Once the robot is in reach, the planner can pass a three-dimensional grasp point to `GraspAt`. To preview the grasp, the system starts from the latest estimated robot state and the tokens already issued. At each imagined step, the selected expert samples a token vector. A decoder combines it with the predicted robot state to generate a joint action, and the world model predicts where that action takes the body. The system records which tokens the expert chose, which actions they produced and which states followed, with the three sequences aligned by time step. The verification rule requires both a physically feasible trajectory satisfying the constraints, such as hand orientation, and a trajectory that achieves the subgoal. Reaching a location with a poorly oriented hand can therefore fail the check. [§III-C, Eqs. 8–9](https://arxiv.org/pdf/2612.16041v1#page=4)

When the first grasp preview fails, the VLM receives the subgoal and the aligned tokens, joint actions and predicted states, then proposes several single-scalar edits in one call. Each edit moves one token component up or down by one valid level. The system reruns the candidates in parallel from the same initial state and token history. After the edited component, each candidate generates its own subsequent tokens and movements because the predicted body state and history have changed. Figure 2 illustrates this with a four-component proposal whose last component changes from 3 to 2. The digits index learned motions. To find what that change does to the hand, the system must decode the token and roll the trajectory forward. [Figure 2(c)](https://arxiv.org/pdf/2612.16041v1#page=3) [§III-C, Eq. 10](https://arxiv.org/pdf/2612.16041v1#page=5)

If a candidate passes, the robot executes a short prefix and plans again from a fresh observation. If all single edits fail, the search allows two edits per candidate. If time runs out first, it selects the highest-scoring plan it has examined, so an expired budget can lead to execution without a passing preview. Walking can bypass the preview entirely. The authors denote the preview horizon by M and specify a short execution prefix. The durations of both intervals and the planning time allowance are unspecified. The 200 ms shown later in the grasp experiment is the duration of a plotted replay. [§III-C, verification and fallback](https://arxiv.org/pdf/2612.16041v1#page=4) [§IV-C, replay](https://arxiv.org/pdf/2612.16041v1#page=5)

The motor tokens acquire their meaning before deployment. An encoder reads a short lookahead from a reference motion and uses finite scalar quantization (FSQ) to map it to a vector of discrete levels. The decoder maps that vector and the current body state to an action. To train the dynamics that predict the consequences, the authors take eight-step windows from logged simulator trajectories. The first state comes from the log. For later steps the model feeds back its own predicted states while taking the actions and reference states from the log. It receives squared-error supervision for next state, reward and observation, and binary cross-entropy for termination. Analytically computed outputs can omit their loss term. Controller updates alternate with world-model updates. For a controller update, the motion-tracking error propagates backwards through the predicted motion to the controller that produced the actions. [§III-B, Eqs. 4–6](https://arxiv.org/pdf/2612.16041v1#page=4)

The initial tracker needs a reference motion. A GPT-style predictor then learns the probabilities of the encoder’s tokens given current state and previous tokens, by minimizing the negative log probability of the observed target. This supplies a motion prior for skills such as walking to a specified point. A reference-conditioned expert can still take a clip for a dance, while a goal-conditioned expert accepts arguments from the VLM. During specialization, the generative backbone stays frozen. Example tokens can initialize a skill’s CoLA adapter under supervision, and PPO trains the adapter against the task reward. The world model stays frozen for movements it covers. For a new manipulation movement, the authors update the world model alongside the adapter. They report approximately 100 A800 GPU-hours for the shared motor backbone and its adapters. This figure covers motor training for the embodiment, with a separately pretrained VLM providing the high-level capabilities. [§III-B, Eq. 7 and Figure 3](https://arxiv.org/pdf/2612.16041v1#page=4) [§V, training budget](https://arxiv.org/pdf/2612.16041v1#page=5)

## Operating Conditions

The physical experiment used the authors’ humanoid with dexterous hands. They varied the starting pose and the target location across ten trials of each task. A success means completion of the whole task, so the delivery row includes getting from the shelf to the user’s table after acquiring the object. A robot that makes a successful grasp but drops the object en route would still miss that endpoint. The performance of the perception, planning and motor subsystems is combined in each count. [§IV-A and Table I](https://arxiv.org/pdf/2612.16041v1#page=5)

| Physical task | What the robot had to accomplish | Successes / trials |
| --- | --- | --- |
| Squat and pick | Squat and pick up fruit from the floor | 9/10 |
| Fetch and deliver | Move an object from a shelf to a table near the user | 8/10 |
| Handover | Take fruit from a table and hand it to the user | 10/10 |
| Bimanual ball pickup | Approach a ball and lift it with both hands | 8/10 |

The four task rows sum to 35/40, which is 87.5%. Table I prints 35/40 alongside 85%, and the accompanying paragraph reports 34/40 and 85%. The published version therefore leaves the hardware total unresolved. The photographs also show examples of gait switching, negotiating steps, a backflip and a dance. They extend the range of demonstrated motions, while the denominators in Table I apply to the four tasks above. [Table I and §IV-A](https://arxiv.org/pdf/2612.16041v1#page=5) [Figure 1](https://arxiv.org/pdf/2612.16041v1#page=1)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="en" %}

In SIMPLE, the simulated humanoid has parallel-jaw grippers. The controller reads robot and object states directly and uses a fixed skill library. A cross-entropy search tunes task-phase parameters on four selected tasks. The fifth, bend and pick, is held out from that tuning. Each task runs ten times at each of three randomization levels, L0 through L2, giving 30 trials per task. BodyHarness solves all 120 trials on the four tuning tasks and 29/30 on the held-out task, for 149/150 overall. The 96.7% reported for bend and pick measures recombination of existing skills with state input. The physical experiment additionally requires locating the object from the head-camera view. [§IV-B and Table II](https://arxiv.org/pdf/2612.16041v1#page=5)

| SIMPLE success rate (%) | Open trash can lid | Push office chair | Tabletop grasp | Walk and pick | Bend and pick |
| --- | ---: | ---: | ---: | ---: | ---: |
| BodyHarness | 100.0 | 100.0 | 100.0 | 100.0 | 96.7 |
| GPC | 0.0 | 86.7 | 16.7 | 0.0 | 0.0 |
| Ψ0 | 41.7 | 88.3 | 93.3 | 86.7 | 100.0 |
| DreamZero | 13.3 | 70.0 | 86.7 | 100.0 | 86.7 |
| GR00T N1.6 | 63.3 | 100.0 | 75.0 | 0.0 | 38.3 |

For the comparison systems, the authors averaged the rates already published by SIMPLE across the three levels. On bend and pick, BodyHarness exceeds GPC by 96.7 percentage points, while Ψ0 already reaches 100%. On walk and pick, DreamZero also reaches 100%. There is a second reason to use the individual columns. The introduction gives GPC a five-task mean of 21.4%, while the five displayed entries average 20.68%. Only the BodyHarness row comes with this paper’s own count of ten trials at each level. [§I](https://arxiv.org/pdf/2612.16041v1#page=2) [§IV-B, Table II](https://arxiv.org/pdf/2612.16041v1#page=5)

The MuJoCo tabletop grasp asks a different question. How much of the improvement comes from selecting a good modification to the expert’s first movement? Executing the original motion gives 35% grasp success. Four alternatives all use a world model to evaluate their proposals. They can sample a new motion, modify tokens with fixed rules, ask the VLM which token to edit, or add a continuous correction to the hand’s Cartesian trajectory. With the same tabletop task, resampling motions and previewing them scored 18%, whereas choosing a sparse token edit with the VLM and previewing it scored 85%. Fixed token rules yielded 46% and Cartesian residuals 57%. The 50-percentage-point gain over direct execution belongs to the VLM-guided strategy. Figure 4 calls the rates illustrative and gives no trial denominator, so sampling uncertainty cannot be calculated from those bars. [§IV-C and Figure 4(b)](https://arxiv.org/pdf/2612.16041v1#page=5)

Panel (a) follows the hand in one 200 ms replay. With direct execution the final hand-to-target distance is 53.1 mm. The VLM-guided edit brings it to 15.2 mm, a 37.9 mm difference in that replay. The curve shows how a different motion can place the hand closer before a grasp. The bar chart answers a separate question about completing grasps and offers no timing measurement for the VLM call. [§IV-C and Figure 4(a)](https://arxiv.org/pdf/2612.16041v1#page=5)

{% assign grasp = page.figures[2] %}
{% include paper-figure.html figure=grasp lang="en" %}

## Further Analysis

A grasp verifier can use the correspondence between a token, its decoded action and the predicted state to search a few coordinates of the learned motion vocabulary before moving the arm. [§III-C](https://arxiv.org/pdf/2612.16041v1#page=4)

**Limitation (reviewer).** For the physical delivery and two-handed ball tasks, Table I combines reaching, grasping and maintaining the grasp into one end-to-end count. The effect of the token edit on contact, retention and delivery on hardware remains unmeasured. [§IV-A, Table I and Figure 4](https://arxiv.org/pdf/2612.16041v1#page=5)

**Proposed check.** On the physical shelf-to-table task, replay matched initial poses and target locations under direct execution, resampling and VLM-guided edits, recording planning latency, first-grasp success and retention through delivery for each trial.

### Related Papers

- [How ACAP coordinates agents controlling different body parts](/paper/p/2611.31205/)
- [How MobileRUA exposes the reach of each arm to a planner](/paper/p/2612.14377/)
- [Why cycling tests separate direct control from generated Python](/paper/p/2612.06920/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 음식을 가져오려면 humanoid가 어디에 설지 정하고, 균형을 유지한 채 손을 뻗고, 잡은 물체를 운반해야 한다. 새 동작을 추가할 때마다 전신 controller를 따로 학습하면 다른 로봇으로 옮기는 비용이 커진다.
- **기여.** Pretrained vision-language model(VLM)이 한 humanoid의 전신 motor expert들을 호출한다. 각 expert는 공통 controller를 재사용하고 동작별 30 MB adapter를 추가한다.
- **핵심 설계.** 미분 가능한 world model을 controller 학습과 grasp 직전의 동작 예측에 함께 쓴다. VLM은 예측한 손의 움직임을 보고 motor token의 일부를 수정할 수 있다.
- **검증.** 실물 로봇은 선반에서 사용자 옆 탁자로 물체를 옮기는 데 8/10회 성공했다. 로봇·물체 상태를 직접 받는 별도 SIMPLE simulation에서는 조정 대상에서 제외한 bend and pick에 29/30회 성공했다.
- **한계.** 실물 네 과제는 각각 10회이고, 표와 본문에 기록된 성공 횟수 합계가 서로 다르다. 다섯 가지 grasp refinement 전략을 비교한 환경은 MuJoCo다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

사람이 탁자 위 칩 봉지를 가져다 달라고 하면, humanoid는 먼저 걸어가서 어느 위치에 설지 정해야 한다. 탁자까지 갔어도 손이 봉지 옆을 지나가거나 몸의 균형을 잃으면 물체를 가져올 수 없다. BodyHarness에서는 보행 expert에게 몸통이 도달할 지점을 주고, grasp expert가 제안한 손동작은 실행 직전까지 예측해 본다. Fig. 2의 칩 사례는 저자가 명령에서 동작까지를 설명하기 위해 제시한 예다. 실물 성공 횟수를 센 운반 과제는 선반에서 출발해 사용자 근처 탁자에서 끝난다. [Fig. 2와 §III-A](https://arxiv.org/pdf/2612.16041v1#page=3)

실물 시스템에서 GPT-6 Astra는 지각, 계획, 선택적 동작 수정을 담당한다. 입력은 자연어 목표, 머리에 장착한 RGB-D camera로 관측한 장면, 로봇 자기 몸의 상태인 proprioception이다. VLM은 지시에 해당하는 칩 봉지를 찾고, 탁자에 다가가기, 봉지 잡기, 사용자에게 돌아오기, 건네주기 순으로 하위 목표를 정한다. 이때 skill library에서 각 expert가 할 수 있는 일과 호출에 필요한 인자를 확인한다. 예컨대 논문의 `WalkTo(x=1.2, y=0.5)`는 현재 로봇 base frame에서 정의한 평면상의 목적지를 전달한다. 보행 expert가 그쪽으로 걷는 motor token의 열을 생성한다. 실제 motor expert는 로봇 밖 컴퓨터에서 작동하고 Wi-Fi를 통해 로봇으로 명령을 전송한다. [§III-A](https://arxiv.org/pdf/2612.16041v1#page=3) [§IV의 실물 구성](https://arxiv.org/pdf/2612.16041v1#page=5)

봉지에 손이 닿는 위치에 이르면, planner는 최신 장면에서 얻은 3차원 grasp point를 `GraspAt`에 넘길 수 있다. Grasp를 미리 검토하는 출발점은 현재 로봇 상태의 추정값과 지금까지 사용한 token의 이력이다. Expert가 다음 motor token 벡터를 하나 샘플링하면 decoder가 그 벡터와 예측 상태에서 관절에 보낼 action을 만든다. World model은 주어진 action을 적용했을 때 몸이 어떤 상태가 될지 예측하는 모델이다. 이 과정을 여러 step 반복하면 선택한 token, 그 token이 만든 action, 그 결과로 나타난 몸의 상태가 시간순으로 대응한다. 통과 요건은 두 가지다. 예측한 경로가 물리적으로 가능하고 손 방향과 같은 조건을 만족해야 하며, 동시에 경로 끝에서 이번 하위 목표를 달성해야 한다. 예를 들어 손이 봉지 가까이 가더라도 잡을 수 없는 방향으로 접근하면 검사를 통과하지 못할 수 있다. [§III-C, 식 8–9](https://arxiv.org/pdf/2612.16041v1#page=4)

첫 grasp 예측이 검사를 통과하지 못하면 VLM은 하위 목표와 시간순으로 대응하는 token·관절 action·예측 상태를 받아 한 번의 호출에서 여러 단일 성분 수정안을 제안한다. 한 후보에서 바꿀 수 있는 것은 한 시점의 token에 들어 있는 스칼라 한 개다. 그 값을 허용된 바로 위 또는 아래 단계로 옮긴다. 모든 후보는 같은 초기 상태와 이력에서 병렬로 검토한다. 수정 지점 뒤에서는 바뀐 이력과 예측 상태를 사용해 이후 token과 action을 새로 생성한다. Fig. 2에는 네 성분짜리 token의 마지막 값이 3에서 2로 바뀌는 예가 나온다. 이 숫자는 학습된 동작 표현 안의 단계이므로, 손이 어느 쪽으로 얼마나 이동할지는 decoder와 world model로 해당 후보의 나머지 경로까지 계산해야 알 수 있다. [Fig. 2(c)](https://arxiv.org/pdf/2612.16041v1#page=3) [§III-C, 식 10](https://arxiv.org/pdf/2612.16041v1#page=5)

검사를 통과한 후보는 처음 짧은 구간만 실행한다. 이후에는 카메라와 몸 상태를 다시 관측해, 예측과 실제 움직임 사이에 생긴 차이를 다음 계획에 반영할 수 있다. 한 성분을 고친 후보가 모두 실패하면 후보당 두 성분을 바꿀 수 있도록 검색 범위를 넓힌다. 시간 예산이 먼저 소진되면 그때까지 평가한 후보 중 점수가 가장 높은 계획을 선택한다. 이 경우 실행 대상으로 선택되는 것이 검사를 통과한 계획이라고 보장할 수는 없다. 걷기처럼 일상적인 하위 동작은 처음부터 preview를 건너뛰고 expert의 동작을 바로 실행할 수 있다. 논문은 예측 길이를 M step, 실행 길이를 그중 짧은 앞부분으로 정의한다. 두 구간의 실제 길이와 계획에 허용하는 시간은 별도로 제시하지 않았다. 실험 그림의 200 ms는 손의 위치 변화를 그린 replay 길이다. [§III-C의 검증과 종료 조건](https://arxiv.org/pdf/2612.16041v1#page=4) [§IV-C의 replay](https://arxiv.org/pdf/2612.16041v1#page=5)

이산적인 숫자에 손과 몸의 움직임이 대응하는 방식은 학습 중에 결정된다. Encoder는 앞으로 몇 step 동안 따라갈 reference motion을 읽고 finite scalar quantization(FSQ)으로 각 성분이 정해진 단계 중 하나를 취하는 벡터를 만든다. Decoder는 이 벡터와 현재 로봇 상태를 받아 관절 action을 낸다. 동작 결과를 예측할 world model의 학습 단위는 simulator trajectory log에서 잘라 낸 8-step 구간이다. 첫 상태는 log에서 가져오고, 다음 step부터는 모델 자신의 예측 상태를 입력한다. 이때 action과 reference state에는 log 값을 쓴다. 다음 상태·보상·관측 예측에는 log와의 제곱 오차를, 종료 여부에는 binary cross-entropy를 적용한다. 식으로 직접 계산하는 출력의 loss 항은 생략할 수 있다. World model과 controller는 교대로 학습한다. Controller를 갱신하는 차례에는 예측 상태에서 action을 만들고, 그 경로와 reference motion의 차이를 world model을 통해 역전파한다. [§III-B, 식 4–6](https://arxiv.org/pdf/2612.16041v1#page=4)

첫 단계의 tracking controller는 따라 할 reference motion을 입력으로 요구한다. 다음 단계에서 GPT 방식의 autoregressive predictor는 현재 로봇 상태와 이전 token들로부터 다음 token의 확률을 예측한다. 목표는 encoder가 실제 reference에서 만들어 낸 token의 음의 로그 우도를 줄이는 것이다. 이렇게 학습한 동작 분포 덕분에, 보행처럼 특정 위치를 목적지로 주는 expert는 매번 참조 동작을 제공하지 않아도 동작을 생성한다. 춤처럼 정해진 움직임을 재현하는 expert에는 여전히 reference clip을 줄 수 있다. 기술별로 특화할 때는 generative controller의 backbone을 고정한다. 예시 동작이 있으면 해당 token으로 CoLA adapter를 지도학습해 초기화할 수 있고, 모든 adapter는 해당 과제의 reward로 PPO 학습을 거친다. 이미 다뤘던 동작은 world model을 고정하지만, 새 조작 동작을 추가하는 경우에는 adapter와 world model을 함께 갱신한다. 이 로봇용 공통 motor backbone과 adapter들을 simulation에서 학습한 비용이 약 100 A800 GPU-hours다. 상위 계획에는 별도로 사전학습된 VLM을 사용한다. [§III-B, 식 7과 Fig. 3](https://arxiv.org/pdf/2612.16041v1#page=4) [§V의 학습 비용](https://arxiv.org/pdf/2612.16041v1#page=5)

## 실험 조건과 결과

실물 평가는 다지 손이 달린 자체 humanoid에서 진행했다. 연구진은 시작 자세와 목표물의 위치를 바꾸며 네 과제를 각각 10회 수행했다. 채점 단위는 지시한 과제를 처음부터 끝까지 완료한 시행 한 번이다. 따라서 운반 과제에서는 선반의 물체를 잘 잡아도 사용자 근처 탁자에 도착하기 전에 떨어뜨리면 성공 조건을 충족하지 못한다. 각 행에는 목표물을 찾는 지각, 다음 동작을 선택하는 계획, 몸과 손의 움직임을 만드는 expert의 성능이 함께 반영된다. [§IV-A와 Table I](https://arxiv.org/pdf/2612.16041v1#page=5)

| 실물 과제 | 완료해야 할 행동 | 성공 / 시행 |
| --- | --- | --- |
| Squat and pick | 몸을 낮춰 바닥의 과일 집기 | 9/10 |
| Fetch and deliver | 선반의 물체를 사용자 근처 탁자까지 옮기기 | 8/10 |
| Handover | 탁자의 과일을 사용자에게 건네기 | 10/10 |
| Bimanual ball pickup | 공에 접근한 뒤 두 손으로 들어 올리기 | 8/10 |

네 행을 더하면 35/40회로 87.5%다. Table I의 합계 칸에는 35/40회와 85%를 함께 적었고, 같은 쪽 본문은 34/40회와 85%를 제시한다. 따라서 공개 판본에서 확정할 수 있는 실물 결과는 위의 과제별 기재값까지다. Fig. 1은 걷다가 달리기, 단을 올라가거나 돌아가기, 공중제비, 춤도 사진으로 보여 준다. 이 동작들은 시스템이 시연한 범위를 설명하며, 네 과제 각각에 부여된 시행 횟수는 Table I에서 읽어야 한다. [Table I와 §IV-A](https://arxiv.org/pdf/2612.16041v1#page=5) [Fig. 1](https://arxiv.org/pdf/2612.16041v1#page=1)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="ko" %}

SIMPLE simulation에서는 같은 연구진의 humanoid 모델에 parallel-jaw gripper를 달았다. Controller는 로봇 상태와 물체 상태를 직접 받고, 사용할 수 있는 skill library는 고정되어 있다. 선정한 다섯 과제 중 네 개에서 cross-entropy search로 과제 단계별 파라미터를 조정하고, 몸을 굽혀 물체를 집는 bend and pick은 조정에서 제외했다. 조건을 무작위화하는 L0, L1, L2의 세 수준에서 과제당 각각 10회씩 실행하므로 한 과제의 분모는 30이다. 조정에 쓴 네 과제에서 120/120회, 제외한 과제에서 29/30회 성공해 합계는 149/150회(99.3%)다. 논문 첫머리의 96.7%는 bend and pick 한 과제의 수치다. 이 결과는 물체 위치를 직접 주었을 때 학습한 skill을 처음 보는 조합으로 연결하는 능력을 측정한다. 머리 카메라로 목표물을 찾는 과정까지 포함하는 실물 평가와 입력부터 다르다. [§IV-B와 Table II](https://arxiv.org/pdf/2612.16041v1#page=5)

| SIMPLE 과제별 success rate (%) | 쓰레기통 뚜껑 열기 | 사무용 의자 밀기 | 탁자 위 물체 잡기 | 걸어가서 집기 | 몸을 굽혀 집기 |
| --- | ---: | ---: | ---: | ---: | ---: |
| BodyHarness | 100.0 | 100.0 | 100.0 | 100.0 | 96.7 |
| GPC | 0.0 | 86.7 | 16.7 | 0.0 | 0.0 |
| Ψ0 | 41.7 | 88.3 | 93.3 | 86.7 | 100.0 |
| DreamZero | 13.3 | 70.0 | 86.7 | 100.0 | 86.7 |
| GR00T N1.6 | 63.3 | 100.0 | 75.0 | 0.0 | 38.3 |

비교 모델의 수치는 SIMPLE benchmark가 이전에 공개한 L0–L2별 success rate의 평균이다. Bend and pick에서 BodyHarness는 GPC보다 96.7%p 높지만, 같은 열의 Ψ0는 이미 100%다. Walk and pick에서도 DreamZero가 100%에 도달한다. GPC의 다섯 과제 평균도 서론에는 21.4%로 적혀 있지만 표에 표시된 다섯 값을 평균하면 20.68%여서, 어느 동작에서 차이가 났는지 판단할 때는 과제별 값을 읽는 편이 정확하다. 이 연구에서 세 수준마다 10회를 실행했다는 분모는 BodyHarness에 해당한다. [§I](https://arxiv.org/pdf/2612.16041v1#page=2) [§IV-B, Table II](https://arxiv.org/pdf/2612.16041v1#page=5)

MuJoCo의 tabletop grasp 실험에서는 첫 동작을 고치는 방법에 따라 어떤 차이가 생기는지 확인할 수 있다. 처음 제안한 동작을 실행한 조건의 grasp success rate는 35%다. 나머지 네 조건은 모두 world model로 후보를 평가한다. Expert에서 동작 전체를 다시 샘플링하거나, 고정 규칙으로 token을 편집하거나, VLM에게 바꿀 token을 고르게 하거나, 손의 Cartesian trajectory에 연속적인 보정을 더한다. 같은 tabletop grasp에서 새 동작을 샘플링해 예측한 조건은 18%, VLM이 소수의 token을 고쳐 예측한 조건은 85%였다. 고정 규칙을 사용한 token 편집은 46%, 손의 경로에 연속 보정을 더한 방식은 57%였다. 원래 동작을 실행한 35%에서 50%p 오른 것은 후보를 생성하고 고르는 방식 중 VLM-guided 수정에 해당한다. Fig. 4는 이 성공률을 예시 결과로 제시하며 각 막대의 시행 수를 밝히지 않아 표본 수에 따른 불확실성을 계산하기 어렵다. [§IV-C와 Fig. 4(b)](https://arxiv.org/pdf/2612.16041v1#page=5)

Fig. 4(a)는 같은 비교를 다른 단위로 보여 준다. 한 번의 200 ms replay에서 손과 표적 사이의 최종 거리는 수정 없이 실행했을 때 53.1 mm, VLM-guided 수정을 적용했을 때 15.2 mm다. 이 사례에서는 손이 표적에 37.9 mm 더 가깝게 도달했다. 곡선은 한 동작을 따라가며 어느 경로가 목표 위치에 가까워지는지 보여 주고, 오른쪽 막대는 여러 grasp의 성공률을 제시한다. VLM이 계획을 계산하는 데 걸린 시간은 어느 축에서도 측정하지 않았다. [§IV-C와 Fig. 4(a)](https://arxiv.org/pdf/2612.16041v1#page=5)

{% assign grasp = page.figures[2] %}
{% include paper-figure.html figure=grasp lang="ko" %}

## 추가 분석

다른 로봇에도 가져갈 만한 설계는 grasp 직전에 수정 기회를 두는 방식이다. 검증기가 token과 관절 action, 예측된 몸 상태를 시간순으로 연결해 볼 수 있어서, 학습한 동작 표현의 몇 성분을 바꾸는 데 검색 예산을 집중할 수 있다. [§III-C](https://arxiv.org/pdf/2612.16041v1#page=4)

**한계(필자의 판단).** 실물 운반과 양손 공 들기에는 접근부터 물체를 안정적으로 드는 과정까지 포함되지만 Table I은 과제 전체의 성공 횟수만 제시한다. 실물에서 token 수정이 접촉, 물체 유지, 최종 전달 중 어느 단계에 기여하는지는 추가 관측이 필요하다. [§IV-A, Table I과 Fig. 4](https://arxiv.org/pdf/2612.16041v1#page=5)

**확인 제안.** 실물 선반–탁자 운반에서 시작 자세와 물체 위치를 맞춘 뒤 직접 실행, 재샘플링, VLM-guided 수정을 비교하고, 시행별 계획 시간과 첫 grasp 성공 여부, 운반 끝까지의 물체 유지 여부를 기록할 수 있다.

### 관련 논문

- [ACAP이 신체 부위별 에이전트의 제어를 조율하는 방법](/paper/p/2611.31205/)
- [MobileRUA가 각 팔의 작업 범위를 계획기에 알려주는 방식](/paper/p/2612.14377/)
- [자전거 제어에서 언어 모델의 직접 명령과 생성한 코드가 달랐던 이유](/paper/p/2612.06920/)
