---
layout: paper-brief
nav_exclude: true
section: paper
title: "Grounding Partner Intent in Physical Outcomes for Cooperative Robot Support"
description: "CoCoA chooses where one robot should brace a partner’s workpiece. Four lifting tasks explain its lead over a geometry baseline across 14 simulated tasks."
paper_id: "arxiv:2612.30770"
permalink: /paper/p/2612.30770/
comment_id: "paper-2612.30770"
date: 2026-12-21
published_on: 2026-11-08
language: en
comments: true
authors: ["Josse Van de Kerckhove", "Victor Tuytte", "Pieter Van Molle", "Bart Dhoedt", "Pieter Simoens"]
affiliations: ["IDLab, Department of Information Technology, Ghent University - imec"]
venue: "AAMAS 2027, Research Paper Track"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30770v1
aliases: ["CoCoA", "Communicating Cooperative Affordances"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30770v1
summary: "CoCoA predicts how furniture will move under each proposed grip as the other robot turns a leg or lifts an edge. It succeeded on 66 of 80 simulated lifts, while a geometry baseline failed all 80 lifts but averaged more successes on the other ten tasks."
summary_ko: "CoCoA는 한 로봇이 가구 다리를 돌리거나 한쪽을 들 때, 다른 로봇이 어디를 잡느냐에 따라 가구가 어떻게 움직일지 예측한다. 시뮬레이션에서 함께 들어 올리는 80회 중 CoCoA는 66회, 형상 기반 baseline은 0회 성공했지만 나머지 열 과제에서는 baseline의 평균 성공률이 높았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, contribution.benchmark, artifact.policy, artifact.benchmark-suite, goal.success-improvement]
featured_tags: [modality.point-cloud, modality.language, objective.forward-dynamics, inference.reranking, task.assembly]
conditions:
  - label: "CoCoA training · frozen CLIP with structured heads, PointNet++, effect predictor and critic"
    source: "§§3–4.7, Fig. 2, Eqs. 1–6, §5.1, Tables 1–2"
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.frozen-backbone, adapt.module-addition, family.multimodal-encoder, role.critic, fusion.gating, fusion.cross-attention, modality.language, objective.forward-dynamics, mechanism.regression, taskgen.classification, learning.supervised-learning, traincoverage.multi-task-training, datasource.simulation-data, dataunit.episode, split.episode-split, annotation.action-label, annotation.success-label, annotation.object-pose, sim.isaac-sim, envframework.isaac-lab]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input, stage.training-and-inference]
      - [origin.simulated, use.training-target, stage.training-only]
  - label: "CoCoA · Franka Panda actor and directly placed Franka Hand · one attempt per episode on 14 furniture tasks"
    source: "§§3, 4.4–4.6, 5.1–5.4, Tables 1, 3–4, Fig. 3"
    tags: [methodrole.proposed-method, modality.language, role.critic, inference.reranking, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, embodiment.fixed-base-arm, armmodel.franka-panda, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, task.assembly, task.grasping, object.rigid-object, object.sustained-contact, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
  - label: "DualAfford-adapted and A3D · no message · same one-attempt support test"
    source: "§§5.2–5.4, Tables 3–4, Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, armmodel.franka-panda, eefmodel.franka-hand, task.assembly, task.grasping, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "AffordBot-style decomposition and A3D with raw CLIP · one-attempt support with language"
    source: "§§5.2–5.4, Tables 3–4"
    tags: [methodrole.baseline, fusion.concatenation, modality.language, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, armmodel.franka-panda, eefmodel.franka-hand, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CoCoA retrained without language, prior attempts or comparator · separate frozen text encoder swaps"
    source: "§§5.2, 5.4 and 5.7, Tables 3 and 6"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CoCoA · replace or remove the message at fixed object state and seed, execute both actions on the original task"
    source: "§5.5, Table 5, Fig. 4"
    tags: [methodrole.proposed-method, modality.language, probe.counterfactual-test, probe.input-perturbation, statistics.paired-trials, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CoCoA · up to eight retries, failed attempts counted in 82 successful episodes"
    source: "§§4.2–4.3 and 5.6"
    tags: [methodrole.proposed-method, modality.language, agent.failure-recovery, agent.episodic-memory, robust.recovery-trial, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation]
  - label: "CoCoA trained on the four desk tasks only · contact and approach direction"
    source: "§5.8, Table 7"
    tags: [methodrole.proposed-method, modality.language, modality.point-cloud, inference.reranking, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "π0.5 DROID checkpoint · LoRA on 200 newly collected desk demonstrations · 15-step joint actions"
    source: "§5.8, Table 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, adapt.lora, trainstage.fine-tuning, learning.imitation-learning, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, modality.language, execution.action-chunking, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "UR3 supports the desktop during clockwise tightening · qualitative hardware demonstration"
    source: "§§5.9–6, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, task.assembly, object.sustained-contact, transfer.sim-to-real, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.30770/images/desk-contacts.png
    alt:
      en: "CoCoA selects two different contacts on an inverted desktop for tightening and loosening the leg. DualAfford selects the same contact twice."
      ko: "뒤집은 책상의 다리를 조일 때와 풀 때 CoCoA가 선택한 두 접촉점과 DualAfford가 두 번 고른 같은 접촉점."
    caption:
      en: "Read the rings and arrows across each row. The two CoCoA contacts are 22.4 cm apart. Color gives rank within each panel, so equal colors across panels need not imply equal scores."
      ko: "각 행에서 원과 화살표를 좌우로 비교하면 위쪽 CoCoA의 두 접촉점은 22.4 cm 떨어져 있다. 색은 패널별 순위라서 패널이 바뀌면 같은 색도 점수가 다를 수 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.30770v1#page=7
  - image: /paper/p/2612.30770/images/cocoa-pipeline.png
    alt:
      en: "Language, retry history and geometry flow to the proposal, physical outcome and scoring modules. The observed motion returns to history on retries."
      ko: "언어, 재시도 이력, 형상이 후보 생성과 운동 예측 및 채점으로 이어지고 재시도 때 관측한 움직임이 이력으로 돌아가는 구조."
    caption:
      en: "Follow the numbers on the right from the bottom up. The fused context steers proposal and scoring. Prediction keeps the original intent and an unweighted history summary."
      ko: "오른쪽의 1번에서 3번까지 아래에서 위로 읽는다. 후보를 만들고 채점할 때는 융합한 정보를 쓰고 운동을 예측할 때는 원래 의도와 이력의 단순 평균을 쓴다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.30770v1#page=4
  - image: /paper/p/2612.30770/images/ur3-support.jpg
    alt:
      en: "A UR3 braces one corner on the left as another arm rotates the upright leg clockwise on the right."
      ko: "왼쪽 UR3가 상판 모서리를 받치는 동안 오른쪽 로봇이 세워진 다리를 시계 방향으로 돌리는 실물 시연."
    caption:
      en: "The UR3 realizes the selected support at the left edge. The circular arrow belongs to the other arm. The paper gives no hardware trial count."
      ko: "왼쪽 가장자리에서 UR3가 선택된 지지 동작을 실행한다. 원형 화살표는 다른 로봇이 다리를 돌리는 방향이다. 실물 반복 횟수는 보고되지 않았다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.30770v1#page=8
---

## At a Glance

- **Problem.** An upside-down desk looks the same whether a partner plans to tighten the leg or loosen it. The support robot has to decide where to brace the top before the leg turns.
- **Contribution.** CoCoA learns to support a partner that announces its own next move. The robots can have different controllers and train independently.
- **Novelty.** For each possible contact and approach direction, a critic compares the message with a prediction of how the supported part will move. A failed attempt supplies a measured motion for the next decision.
- **Evidence.** Across 14 simulated tasks, CoCoA passed 60.0% of first attempts and a geometry-based policy passed 40.7%. On the desk alone the order reversed, with 38.8% and 63.8%.
- **Limitation.** The simulator places a hand directly at the chosen contact. The real UR3 demonstration illustrates one way to reach and use a contact, leaving reliability across trials open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which part should stay still?

The desk lies upside down. A threaded leg sticks up from a socket. Viewed from above, a Franka Emika Panda will turn that leg clockwise around the world Z axis. Its message describes this plan, leaving the second robot to choose a place on the desktop. If the top spins along with the leg, the support has failed even if both grippers keep touching the furniture. The useful prediction concerns the motion of the **desktop**. The leg is supposed to move. [§3](https://arxiv.org/pdf/2612.30770v1#page=3) · [Tables 1–2](https://arxiv.org/pdf/2612.30770v1#page=5)

The partner sends no joint commands. The support policy, Communicating Cooperative Affordances (CoCoA), receives the sentence, a segmented point cloud and a record of earlier attempts. It returns one point on the surface and a three-component unit vector giving the approach direction. The controller on the receiving robot must turn that pair into motion. The two robots train independently. The support policy does train on examples of each task and all five message templates per task, so the zero-shot aspect here concerns cooperation between partners. [§§1–2](https://arxiv.org/pdf/2612.30770v1#page=2) · [§5.1](https://arxiv.org/pdf/2612.30770v1#page=5)

A similar ambiguity occurs in [REUSE when a hand holding a pencil must decide whether to flip it for writing or erasing](/paper/p/2612.16579/). There the instruction names the eventual use of the tool in that hand. Here the sentence tells the listener which motion another arm will produce. The listener has to work out which motion to resist, and in a joint lift, which motion to help produce.

### How the sentence affects 256 candidate actions

A frozen CLIP text encoder embeds the sentence. Supervised heads estimate the operation family, motion type, signed axis and likely failure if the object receives no support. For the desk the distinction between turning and lifting matters, as does the sign of rotation. The model combines these predictions with the sentence embedding to form the original intent. PointNet++ processes 2,048 points **per rigid part**. Centering and uniform scaling preserve orientation, which lets a world-axis reference in the message retain meaning. A spatial gate uses the intent fused with history to emphasize relevant point features. On the first attempt the history features are masked zeros. [§4.2](https://arxiv.org/pdf/2612.30770v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.30770v1#page=4)

{% assign pipeline = page.figures[1] %}
{% include paper-figure.html figure=pipeline lang="en" %}

1. **Propose a contact.** An affordance head estimates how useful each surface point could be for support and picks 16 points. At each point a conditional variational generator proposes a nominal direction. CoCoA takes the closest allowed direction and adds 15 others. The resulting 16 × 16 choices must respect the surface normal. Lifting also requires a vertical approach and clearance from the acting grasp.
2. **Predict the consequence.** For each candidate the outcome network takes the local geometry, proposed direction, original intent and mean of past action effects. Its output is a learned vector representing the expected motion of the part being supported over this attempt. During training a decoder maps the vector to three translation and three axis–angle rotation components. The simulator supplies the target displacement, with translation divided by the object radius and rotation by π.
3. **Select a feasible pair.** At inference the critic takes the predicted vector directly, alongside the candidate, geometry and fused intent and history. A comparator projects intent and effect into a common space and adds its output to the critic logit before the sigmoid. The resulting score is multiplied by the point affordance and the cosine similarity to the nominal direction, clipped below at zero. The feasible pair with the largest product wins. Even a high critic score can lose when the direction differs sharply from the proposal. [§§4.4–4.5, Eqs. 4–5](https://arxiv.org/pdf/2612.30770v1#page=4) · [Eq. 6](https://arxiv.org/pdf/2612.30770v1#page=5)

In the illustrated desk pair, changing the message from tightening to loosening moves the chosen contact by 22.4 cm. The ring moves from near the leg to the far side of the top. The figure records a decision. To score it, the simulator places a separate Franka Hand at the chosen point and direction and runs the acting arm. For tightening, the top must stay in place and the desk must avoid tipping. For a lift, the object has to rise while remaining level and horizontally stable. The paper gives no individual success label for the two pictured choices. [Fig. 4](https://arxiv.org/pdf/2612.30770v1#page=7) · [§3](https://arxiv.org/pdf/2612.30770v1#page=3)

### What reaches the next attempt?

Suppose the desktop rotates on the first try. That ends the episode in the main test. In the separate retry test the policy records the executed point and direction together with the measured relative pose change of the desktop. It can try again until it succeeds or uses nine attempts in total. The rotation illustrates the failure branch. The paper reports aggregate retries and leaves the measurements for individual desk attempts unspecified. [§§4.2–4.3](https://arxiv.org/pdf/2612.30770v1#page=4) · [§5.6](https://arxiv.org/pdf/2612.30770v1#page=7)

Each of up to eight past attempts contributes two tokens. The intent queries the action–effect tokens as keys and pools the corresponding geometry-aware tokens as values. This lets a recorded slip influence which contact region to revisit. A separate gate passes the latest motion category, such as rotation, into proposal and scoring. Earlier tokens have no positional encoding. The outcome network still sees the original intent and the unweighted mean of the action–effect tokens. A failed brace can therefore change the ranking while the predictor keeps the partner’s original plan. [Fig. 2 and §4.3](https://arxiv.org/pdf/2612.30770v1#page=4)

### How the critic learns from executed contacts

The authors cap training at 256 accepted episodes per task, freeze the split by episode and balance sampling by task. For 400 epochs they train the context networks, outcome predictor and critic together. Score and displacement regression share the objective with classification, cross-modal alignment and supervision from counterfactual message–outcome combinations. Early in training the available history grows from zero to eight attempts and the critic switches from measured to predicted effects. The displacement decoder can then be removed at inference. [§§4.7 and 5.1](https://arxiv.org/pdf/2612.30770v1#page=5)

Next the authors freeze those blocks and train the direction generator for 200 epochs. A final 200 epochs teach the affordance head from successful contacts. This distinction matters because only executed actions carry observed outcomes. Scoring 256 alternatives at test time asks the critic to extrapolate. The generator also has limited diversity, which explains why the authors supplement its proposed direction with a fixed sweep. They report no separate displacement error for the decoder. [§4.7](https://arxiv.org/pdf/2612.30770v1#page=5) · [§6](https://arxiv.org/pdf/2612.30770v1#page=8)

## Evidence

### Four lifts change the overall ranking

The authors adapted four furniture families from FurnitureBench for a controlled suite in Isaac Sim through Isaac Lab. Desk and chair each have four tasks involving tightening, loosening, pulling a leg and lifting. Drawer and cabinet each have three, a pair of opposing movements and a lift. Each method gets 20 new single-attempt episodes per task, or 280 overall. One success moves a task score by five percentage points. The same hand placement and scoring procedure applies to all five main methods. [Table 1 and §§5.1–5.3](https://arxiv.org/pdf/2612.30770v1#page=5) · [Fig. 3 and Table 3](https://arxiv.org/pdf/2612.30770v1#page=6)

| Simulated support | Desk, 80 | Chair, 80 | Drawer, 60 | Cabinet, 60 | All, 280 |
| --- | ---: | ---: | ---: | ---: | ---: |
| DualAfford-adapted, geometry and partner contact | 63.8% | 21.3% | 30.0% | 46.7% | 40.7% |
| AffordBot-style structured language | 16.3% | 18.8% | 11.7% | 35.0% | 20.0% |
| A3D | 40.0% | 12.5% | 36.7% | 61.7% | 36.1% |
| A3D plus raw CLIP | 42.5% | 20.0% | 25.0% | 63.3% | 36.8% |
| CoCoA | 38.8% | 56.3% | 60.0% | 93.3% | 60.0% |

CoCoA leads DualAfford-adapted by 19.3 percentage points, or 54 extra successes. My calculation from the four lift rows gives CoCoA 17 desk, 12 chair, 20 drawer and 17 cabinet successes. Across the four lifts CoCoA succeeded 66 times in 80 attempts and DualAfford succeeded zero times. Across the other ten tasks CoCoA succeeded 102 times in 200 attempts and DualAfford succeeded 114 times. The geometry baseline therefore leads by six percentage points outside lifting. This regrouping describes where the margin comes from. The tasks also differ in constraints and scoring, so it cannot isolate the contribution of language. [Table 4](https://arxiv.org/pdf/2612.30770v1#page=6)

The desk illustrates why one fixed contact can be valuable. DualAfford sees where the acting gripper touches the object. It chose the same support for all four desk operations. Its palm helped brace the top, yielding 20/20 on tightening, 11/20 on loosening and 20/20 on pulling. CoCoA achieved 1/20, 5/20 and 8/20. Lifting required a grip that could raise the edge, and the same brace stopped working. On the cabinet, CoCoA also had a clear advantage on a non-lift operation, attaching the door, with 20/20 against 8/20. Both methods managed at least 19/20 on detaching it. [§5.4 and Table 4](https://arxiv.org/pdf/2612.30770v1#page=6)

### Does the message change a useful decision?

For a closer test the authors hold object state and random seed fixed, change the message and execute both selected supports on the original task. Imagine telling the support arm that the leg will be loosened while the Panda still tightens it. The comparison now asks how much that false statement costs on the same job. [§5.5 and Table 5](https://arxiv.org/pdf/2612.30770v1#page=7)

| Message intervention in simulation | Pairs | Mean contact shift | Direction change | Correct → changed |
| --- | ---: | ---: | ---: | ---: |
| Opposite intent, six tasks | 117 | 15.9 cm | 61.93° | 50.4% → 41.0% |
| Message removed, same task group | 98 | 13.6 cm | 49.45° | 56.1% → 40.8% |
| Related wrong action, two lift controls | 40 | 14.4 cm | 1.22° | 50.0% → 0.0% |
| Message removed, lift controls | 38 | 17.4 cm | 0.51° | 52.6% → 0.0% |

The opposite message costs 9.4 percentage points in the 117 pairs. The no-message row has a different denominator and reference rate, so comparing the two changed columns directly would mix samples. The drawer and cabinet lifts have no opposite. Telling the robot to expect an action such as opening a drawer leaves little room to vary the vertical approach. The contact still shifts by 14.4 cm on average, and all 40 supports fail under the incorrect message. A check on the angle alone would miss the change. A complementary experiment in [SWAP keeps the push command fixed and changes the local friction field](/paper/p/2612.11970/). CoCoA keeps the physical task fixed and changes the information given to the policy.

### Training with retries and actually retrying answer different questions

Retraining without earlier attempts lowered first-attempt success from 60.0% to 45.4%. Both policies had empty histories at test time. The difference concerns what the policy learned from failures during training. On desks alone the direction reversed, from 38.8% to 52.5%. The authors suspect that many successful desk examples in training came after failures, when the latest movement could already refine the intent. They also point to the usefulness of knowing the contact on top of the leg. Neither explanation was isolated experimentally. [§5.4, Table 3](https://arxiv.org/pdf/2612.30770v1#page=6)

Retraining without the message yielded 48.9%, and removing the comparator yielded 27.1%. The latter removes the explicit intent–effect comparison inside the score. It does not measure the accuracy of the displacement predictions. With the structured heads retained, swapping the frozen encoder gave 55.0% for Sentence-BERT and 46.4% for BERT-base. CLIP’s largest advantage over Sentence-BERT came on cabinets, 93.3% versus 63.3%. In a separate retry run, the 82 **successful** episodes averaged 0.30 preceding failures. The paper gives no denominator for all episodes started in that run, so the gain in eventual success remains unknown. [§§5.4–5.6](https://arxiv.org/pdf/2612.30770v1#page=7) · [§5.7 and Table 6](https://arxiv.org/pdf/2612.30770v1#page=8)

### What changes when the arm must move?

Both policies in the separate desk comparison trained only on the four desk tasks. The authors collected 50 demonstrations per task in DROID format, recording two RGB views, joint and gripper state and eight-dimensional support actions. They applied LoRA to the π0.5 DROID checkpoint for 30,000 steps. The support Franka executed its 15-step joint-action chunks directly. Across 20 trials per task, π0.5 completed 0/80 and desk-only CoCoA completed 34/80 (42.5%). CoCoA still specified a contact and direction. The different execution burden and supervision make it hard to assign the gap to architecture. [§5.8 and Table 7](https://arxiv.org/pdf/2612.30770v1#page=8)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

The physical demonstration uses a UR3 to hold the top as a second manipulator turns the leg clockwise. A robot-specific controller can realize the selected contact on that setup. Its calibration, approach path, forces and compliance remain outside the learned output. The authors report no repeated hardware success rate. [§§5.9–6 and Fig. 5](https://arxiv.org/pdf/2612.30770v1#page=8)

## Further Analysis

The useful design choice for cooperative support is to supervise a prediction of what moves on the receiving robot’s side of the contact. On this benchmark a motion-sensitive ranking can coexist with a poor brace, as the desk results show. [Table 4](https://arxiv.org/pdf/2612.30770v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.30770v1#page=7)

**Proposed check.** For each desk start, execute the same candidate set under both turning directions and record desktop rotation and support success for each contact. Comparing the predicted ranking with these outcomes would reveal whether the model overlooked a good brace or never proposed one.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 뒤집어 놓은 책상은 상대가 다리를 조이든 풀든 똑같이 보인다. 책상을 받칠 로봇은 다리가 돌아가기 전에 상판 어디를 잡을지 정해야 한다.
- **기여.** CoCoA는 상대 로봇이 자신의 다음 동작을 말해 주면 그 동작을 도울 지지 방법을 고른다. 두 로봇이 서로 다른 controller를 쓰고 따로 학습해도 된다.
- **Novelty.** Critic이 접촉점과 접근 방향의 조합마다 지지할 부품이 어떻게 움직일지 예측한 결과를 상대의 의도와 대조한다. 시도가 실패하면 실측한 움직임을 다음 판단에 쓴다.
- **검증.** 시뮬레이션 14개 과제에서 첫 시도 성공률은 CoCoA 60.0%, 형상 기반 policy 40.7%였다. 책상만 보면 각각 38.8%와 63.8%로 순서가 바뀌었다.
- **한계.** CoCoA가 접촉점을 고르면 시뮬레이터가 그곳에 그리퍼를 바로 배치한다. 실물 UR3가 해당 위치를 찾아 지지하는 장면은 있으나 여러 번 반복해도 성공하는지는 확인되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 책상 다리를 조일 때 어느 부품이 움직이면 실패할까?

책상을 뒤집어 놓으면 상판의 소켓에서 나사산이 있는 다리 하나가 위로 솟아 있다. Franka Emika Panda가 위에서 내려다본 기준으로 다리를 world Z축 주위로 시계 방향으로 돌리겠다고 알린다. 어디를 받쳐 달라는 지시가 없어도 다른 로봇은 상판에서 접촉점을 골라야 한다. 두 그리퍼가 계속 가구에 닿아 있더라도 다리를 따라 상판까지 돌면 지지에 실패한다. 이때 예측할 대상은 **상판의 움직임**이다. 다리는 원래 돌아가야 하는 부품이다. [§3](https://arxiv.org/pdf/2612.30770v1#page=3) · [Tables 1–2](https://arxiv.org/pdf/2612.30770v1#page=5)

상대 로봇은 관절 명령을 보내지 않는다. 지지를 맡은 policy인 Communicating Cooperative Affordances(CoCoA)는 문장과 부품별로 분리한 point cloud, 앞선 시도 기록을 입력받는다. 출력은 물체 표면의 접촉점 하나와 접근 방향을 나타내는 3차원 단위 벡터 하나다. 이 조합을 실제 움직임으로 바꾸는 일은 지지 로봇의 controller가 맡는다. 두 로봇은 함께 학습한 적이 없다. 다만 지지 policy는 각 과제의 훈련 사례와 과제별 메시지 표현 다섯 개를 모두 학습한다. 여기서 zero-shot은 두 로봇이 사전에 함께 훈련하지 않고도 협동한다는 의미다. [§§1–2](https://arxiv.org/pdf/2612.30770v1#page=2) · [§5.1](https://arxiv.org/pdf/2612.30770v1#page=5)

[REUSE에서 연필을 쥔 손이 쓰기와 지우기 중 어떤 일을 할지에 따라 연필을 뒤집을지 정하는 상황](/paper/p/2612.16579/)에도 같은 모호함이 있다. REUSE의 지시는 그 손으로 도구를 어떻게 쓸지 알려 준다. 여기서는 문장이 다른 로봇의 동작을 설명한다. 듣는 쪽이 그 동작에 따라 어떤 움직임을 억제할지 추론해야 한다. 함께 들어 올릴 때는 어떤 움직임을 도와야 하는지도 달라진다.

### 메시지 한 문장이 256개 후보의 순위를 바꾸는 과정

가중치를 고정한 CLIP text encoder가 문장을 벡터로 바꾼다. 별도로 학습한 head들은 작업 종류, 운동 유형, 부호가 있는 운동 축, 지지가 없을 때 예상되는 실패를 예측한다. 책상에서는 돌리기와 들어 올리기를 구분하고 회전 방향까지 짚어야 한다. 이 예측과 문장 벡터를 결합한 값이 원래 의도를 나타낸다. PointNet++는 **강체 부품당 2,048개 점**을 처리한다. 중심을 맞추고 모든 축에 동일한 비율로 크기만 조정해 물체 방향을 보존한다. 그래야 문장이 가리킨 world 축과 물체의 관계가 유지된다. Spatial gate는 의도와 시도 이력을 합친 정보를 받아 관련 지점의 특징을 강조한다. 첫 시도의 이력은 0으로 채우고 mask를 씌운다. [§4.2](https://arxiv.org/pdf/2612.30770v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.30770v1#page=4)

{% assign pipeline = page.figures[1] %}
{% include paper-figure.html figure=pipeline lang="ko" %}

1. **접촉 후보를 만든다.** Affordance head가 각 표면 지점이 지지에 얼마나 유용할지 추정해 16곳을 고른다. 각 위치에서 conditional variational generator가 기준 접근 방향을 제안한다. CoCoA는 허용된 방향 중 가장 가까운 하나를 택하고 다른 15개를 더한다. 이렇게 만든 16 × 16개 후보는 접근 방향이 표면의 바깥쪽 법선과 가까워야 한다. 들어 올릴 때는 수직으로 접근해야 하고 상대 그리퍼가 잡은 곳과도 거리를 둬야 한다.
2. **잡은 뒤의 움직임을 예측한다.** 후보마다 outcome network에 접촉점 주변 형상과 접근 방향, 원래 의도, 과거 행동과 결과를 담은 벡터들의 평균을 넣는다. 출력은 이번 시도 동안 지지 부품에 생길 움직임을 나타내는 latent vector다. 학습할 때 decoder가 이 벡터를 병진 3성분과 axis–angle 회전 3성분으로 바꾼다. Simulator가 측정한 변위가 정답이며, 병진은 물체 반지름으로, 회전은 π로 나눠 정규화한다.
3. **실행할 조합을 정한다.** Inference에서는 critic이 예측한 latent vector를 직접 받는다. 후보 동작, 접촉점 주변 형상, 서로의 정보를 반영한 의도와 이력도 입력한다. Comparator가 의도와 운동 벡터를 같은 공간으로 옮겨 비교한 값을 critic의 logit에 더한 뒤 sigmoid를 적용한다. 이 점수에 접촉점의 affordance와 기준 방향에 대한 cosine similarity를 곱한다. 음수인 cosine 값은 0으로 자른다. 실행 가능한 조합 중 이 곱이 가장 큰 후보를 고르므로 critic 점수가 높아도 기준 방향에서 크게 벗어나면 순위가 내려간다. [§§4.4–4.5, Eqs. 4–5](https://arxiv.org/pdf/2612.30770v1#page=4) · [Eq. 6](https://arxiv.org/pdf/2612.30770v1#page=5)

그림 속 책상에서 조이겠다는 말을 풀겠다는 말로 바꾸면 CoCoA가 고른 접촉점이 22.4 cm 이동한다. 접촉점을 표시한 원이 다리 근처에서 상판 반대편으로 옮겨 간다. 그림은 여기까지의 선택을 보여 준다. 채점할 때는 시뮬레이터가 별도의 Franka Hand를 선택한 위치와 방향에 배치하고 Panda가 동작을 실행한다. 조이기에서는 상판이 제자리를 지키고 책상이 넘어지지 않아야 한다. 들어 올리기에서는 가구가 수평을 유지하면서 옆으로 밀리지 않고 위로 올라가야 한다. 그림에 나온 두 선택의 개별 성공 여부는 공개되지 않았다. [Fig. 4](https://arxiv.org/pdf/2612.30770v1#page=7) · [§3](https://arxiv.org/pdf/2612.30770v1#page=3)

### 첫 시도에서 상판이 돌았다면 무엇을 기억할까?

첫 시도에 상판이 다리를 따라 돌았다고 가정해 보자. 주 실험에서는 이때 실패로 기록하고 해당 episode를 끝낸다. 별도의 재시도 실험에서는 실행한 접촉점과 접근 방향에 상판의 상대 자세 변화를 짝지어 기록한다. 성공하거나 최초 시도를 포함해 아홉 번을 소진할 때까지 다시 고를 수 있다. 여기서 상판 회전은 실패 후 처리 절차를 보이기 위한 예다. 논문은 재시도 횟수를 집계해 공개했고 그림 속 책상의 시도별 실측값은 제시하지 않았다. [§§4.2–4.3](https://arxiv.org/pdf/2612.30770v1#page=4) · [§5.6](https://arxiv.org/pdf/2612.30770v1#page=7)

최대 여덟 번의 과거 시도에서 각각 두 종류의 token이 나온다. 의도를 query로 삼아 행동과 그 결과가 담긴 token을 key로 조회하고, 그 가중치로 주변 형상까지 담은 value token을 합친다. 상판이 미끄러진 방향이 다음에 어느 영역을 검토할지에 영향을 줄 수 있다. 또 별도 gate가 회전처럼 가장 최근의 운동 범주를 후보 생성과 채점에 반영한다. 과거 token에 positional encoding이 없어 이 경로가 최근 사건을 구분하는 데 특히 중요하다. 한편 운동을 예측하는 네트워크에는 원래 의도와 행동·결과 token들의 단순 평균이 들어간다. 실패 경험으로 후보 순위가 달라져도 운동 예측의 기준은 상대가 처음 알린 계획이다. [Fig. 2와 §4.3](https://arxiv.org/pdf/2612.30770v1#page=4)

### 실행한 접촉에만 정답이 있을 때의 학습

저자들은 수집한 사례 중 채택한 훈련 episode 수를 과제당 최대 256개로 제한했다. 모델을 선택하기 전에 episode 단위로 데이터 분할을 고정하고 학습 시 과제별 표본 비율을 맞췄다. 처음 400 epoch에는 맥락을 처리하는 네트워크, 운동 예측기와 critic을 함께 학습한다. 점수와 변위의 regression loss에 분류, 서로 다른 입력 표현의 정렬, 메시지와 운동 결과의 짝을 바꾸는 counterfactual supervision을 결합한다. 이 단계 초반에는 이력을 0회에서 8회까지 늘리고 critic에 넣는 운동 정보도 실측값에서 예측값으로 전환한다. 학습이 끝나면 변위를 복원하는 decoder를 빼고도 후보를 채점할 수 있다. [§§4.7, 5.1](https://arxiv.org/pdf/2612.30770v1#page=5)

이후 앞서 학습한 부분을 고정하고 200 epoch 동안 방향 생성기를 학습한다. 마지막 200 epoch에는 성공한 접촉에서 affordance head를 학습한다. 이 구분이 중요한 이유는 실제로 실행한 동작에만 결과가 관측되기 때문이다. 테스트에서 후보 256개에 점수를 매기려면 critic은 학습 때 관측하지 못한 조합까지 평가해야 한다. 방향 생성기의 제안이 다양하지 않아 미리 정한 방향들도 함께 검토한다. 저자들은 decoder가 예측한 변위 자체의 오차를 따로 보고하지 않았다. [§4.7](https://arxiv.org/pdf/2612.30770v1#page=5) · [§6](https://arxiv.org/pdf/2612.30770v1#page=8)

## 검증 결과

### 함께 들어 올리는 네 과제가 전체 순위를 뒤집었다

저자들은 FurnitureBench의 가구 네 종류를 바탕으로 Isaac Lab과 Isaac Sim에서 자체 과제 모음을 구성했다. 책상과 의자에는 각각 다리 조이기, 풀기, 뽑기, 함께 들어 올리기까지 네 과제가 있다. 서랍은 열기와 닫기, 캐비닛은 문 달기와 떼기에 각각 들어 올리기를 더해 세 과제씩이다. 방법마다 과제별로 새로운 episode 20개를 한 번씩만 시도해 총 280회를 채점했다. 한 과제에서 한 번 더 성공하면 해당 성공률은 5%p 높아진다. 주요 방법 다섯 개는 그리퍼를 배치하는 방식과 판정 기준이 같다. [Table 1과 §§5.1–5.3](https://arxiv.org/pdf/2612.30770v1#page=5) · [Fig. 3과 Table 3](https://arxiv.org/pdf/2612.30770v1#page=6)

| 시뮬레이션 지지 방법 | 책상 80회 | 의자 80회 | 서랍 60회 | 캐비닛 60회 | 전체 280회 |
| --- | ---: | ---: | ---: | ---: | ---: |
| DualAfford-adapted, 형상과 상대 접촉점 | 63.8% | 21.3% | 30.0% | 46.7% | 40.7% |
| AffordBot 방식의 구조화된 언어 입력 | 16.3% | 18.8% | 11.7% | 35.0% | 20.0% |
| A3D | 40.0% | 12.5% | 36.7% | 61.7% | 36.1% |
| A3D에 원래 CLIP 벡터 추가 | 42.5% | 20.0% | 25.0% | 63.3% | 36.8% |
| CoCoA | 38.8% | 56.3% | 60.0% | 93.3% | 60.0% |

DualAfford-adapted와 벌어진 19.3%p는 성공 횟수로 54회 차이다. 필자가 Table 4에서 들어 올리는 과제만 따로 합산하면 CoCoA의 성공 횟수는 책상 17회, 의자 12회, 서랍 20회, 캐비닛 17회다. 함께 들어 올리는 네 과제 80회에서 CoCoA는 66회, DualAfford는 0회 성공했다. 나머지 열 과제 200회에서는 CoCoA가 102회, DualAfford가 114회 성공했다. 들어 올리기를 제외하면 형상 기반 방법이 6%p 앞선다. 이 계산은 두 방법의 전체 격차가 어디에서 생기는지 보여 준다. 과제마다 제약과 채점 기준도 달라서 언어만의 기여를 분리할 수는 없다. [Table 4](https://arxiv.org/pdf/2612.30770v1#page=6)

책상을 보면 고정된 한 점이 왜 유용한지 알 수 있다. DualAfford는 상대 그리퍼가 물체의 어디를 잡는지 입력받는다. 책상 네 과제에서 같은 곳을 같은 방향으로 잡았는데 그리퍼의 손바닥도 상판을 받쳐 줬다. 덕분에 조이기 20/20, 풀기 11/20, 뽑기 20/20을 기록했다. 같은 순서로 CoCoA는 1/20, 5/20, 8/20이었다. 상판 가장자리를 잡고 위로 들어야 하는 순간에는 같은 지지 자세가 통하지 않았다. 반면 캐비닛에서는 들어 올리기 외에 문 달기에서도 CoCoA가 20/20으로 DualAfford의 8/20을 앞섰다. 문을 뗄 때는 두 방법 모두 19/20 이상 성공했다. [§5.4와 Table 4](https://arxiv.org/pdf/2612.30770v1#page=6)

### 메시지를 바꾸면 선택과 성공률이 함께 달라질까?

이 질문에 답하려고 저자들은 물체 상태와 random seed를 고정하고 메시지만 바꾼 뒤, 두 번 고른 지지 동작을 모두 원래 과제에서 실행했다. 예를 들어 지지 로봇에게는 다리를 풀겠다고 말해도 Panda는 여전히 다리를 조인다. 그러면 같은 일을 하는 동안 잘못된 정보가 끼친 영향을 잴 수 있다. [§5.5와 Table 5](https://arxiv.org/pdf/2612.30770v1#page=7)

| 시뮬레이션에서 바꾼 메시지 | 쌍 수 | 평균 접촉점 이동 | 접근 방향 변화 | 원래 → 변경 후 성공률 |
| --- | ---: | ---: | ---: | ---: |
| 의도를 반대로 전환, 6개 과제 | 117 | 15.9 cm | 61.93° | 50.4% → 41.0% |
| 같은 과제군에서 메시지 제거 | 98 | 13.6 cm | 49.45° | 56.1% → 40.8% |
| 관련은 있으나 틀린 동작, 들어 올리기 2개 과제 | 40 | 14.4 cm | 1.22° | 50.0% → 0.0% |
| 들어 올리기에서 메시지 제거 | 38 | 17.4 cm | 0.51° | 52.6% → 0.0% |

117쌍에서 반대 의도를 알려 주자 성공률이 9.4%p 떨어졌다. 메시지를 제거한 행은 분모도 원래 성공률도 달라 변경 후 수치끼리 직접 비교하면 표본 차이가 섞인다. 서랍과 캐비닛을 들어 올리는 과제에는 반대 의도가 없다. 대신 서랍을 열겠다는 식으로 같은 물체의 다른 동작을 알려 줘도 수직 접근 제약 때문에 방향은 거의 달라질 수 없다. 그런데 접촉점은 평균 14.4 cm 이동했고 잘못된 메시지를 받은 40회 모두 실패했다. 방향만 관찰했다면 이 변화를 놓쳤을 것이다. [SWAP 실험에서는 미는 명령을 고정한 채 국소 마찰 분포를 바꾼다](/paper/p/2612.11970/). CoCoA는 수행할 물리 과제를 고정한 채 policy에 들어가는 정보를 바꾼다.

### 실패 기록을 학습하는 효과와 실제로 재시도하는 효과

이전 시도를 빼고 다시 학습하자 첫 시도 성공률이 60.0%에서 45.4%로 낮아졌다. 테스트 시점에는 양쪽 모두 이력이 비어 있었다. 따라서 차이는 훈련 중 실패 사례에서 무엇을 학습했는지와 관련된다. 책상에서는 반대로 38.8%에서 52.5%로 올랐다. 저자들은 훈련 때 책상 지지에 성공한 사례 중 상당수가 이미 한 번 실패해 직전 움직임으로 의도 표현을 조정할 수 있었던 경우라고 본다. 다리 윗부분에서 회전력을 가하는 위치를 아는 것도 도움이 됐을 수 있다. 두 설명을 실험으로 분리하지는 않았다. [§5.4, Table 3](https://arxiv.org/pdf/2612.30770v1#page=6)

메시지를 빼고 다시 학습하면 48.9%, comparator를 빼면 27.1%였다. 후자는 점수 계산에서 의도와 예측 운동의 명시적인 비교를 제거한 결과다. 변위 예측이 얼마나 정확한지는 이 결과로 알 수 없다. 의도에 구조를 부여하는 head를 유지하고 고정된 text encoder만 교체하면 Sentence-BERT 55.0%, BERT-base 46.4%였다. CLIP과 Sentence-BERT의 차이가 가장 큰 가구는 캐비닛으로 각각 93.3%와 63.3%였다. 별도로 재시도를 허용했을 때는 **최종 성공한 82개 episode**가 성공 전에 평균 0.30회 실패했다. 시작한 전체 episode 수가 없으므로 재시도를 허용해 최종 성공률이 얼마나 올랐는지는 알 수 없다. [§§5.4–5.6](https://arxiv.org/pdf/2612.30770v1#page=7) · [§5.7과 Table 6](https://arxiv.org/pdf/2612.30770v1#page=8)

### 팔을 움직이는 일까지 맡기면 어떤 차이가 생길까?

별도 비교에서는 두 policy 모두 책상의 네 과제만 학습했다. 저자들은 시점 두 곳의 RGB, 관절과 그리퍼 상태, 8차원 지지 동작을 DROID 형식으로 과제당 50회씩 수집했다. π0.5 DROID checkpoint에 LoRA를 적용해 30,000 step 동안 학습한 뒤 Franka가 15 step짜리 관절 action chunk를 직접 실행했다. 과제당 20회씩 총 80회에서 π0.5는 0회, 책상 전용 CoCoA는 34회(42.5%) 완료했다. 여기서도 CoCoA가 지정하는 것은 접촉점과 접근 방향까지다. 직접 실행해야 하는 범위와 supervision이 달라 이 격차를 architecture 차이로만 설명하기 어렵다. [§5.8과 Table 7](https://arxiv.org/pdf/2612.30770v1#page=8)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

실물에서는 UR3가 상판을 받치는 동안 다른 로봇이 다리를 시계 방향으로 돌렸다. 이 장비에 맞는 controller를 사용하면 선택한 접촉을 구현할 수 있음을 보여 준다. 보정과 접근 경로, 접촉력과 compliance는 학습한 출력의 범위 밖에 있다. 저자들은 실물 반복 실험의 성공률을 보고하지 않았다. [§§5.9–6과 Fig. 5](https://arxiv.org/pdf/2612.30770v1#page=8)

## 추가 분석

협동 지지에서 가져올 만한 설계는 지시를 받은 로봇이 맡은 부품에 어떤 움직임이 생기는지 예측하도록 supervision을 주는 것이다. 책상 사례에서 보듯 상대가 말한 회전 방향에 민감하게 반응하면서도 상판을 제대로 고정하지 못할 수 있다. [Table 4](https://arxiv.org/pdf/2612.30770v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.30770v1#page=7)

**확인 제안.** 같은 책상 초기 상태에서 접촉 후보 집합을 고정한 뒤 두 회전 방향에 대해 후보를 하나씩 실행해 상판 회전량과 지지 성공 여부를 기록해 볼 수 있다. 예측 순위와 이 결과를 대조하면 좋은 접촉을 낮게 평가했는지, 처음부터 후보에 넣지 못했는지 구분할 수 있다.
