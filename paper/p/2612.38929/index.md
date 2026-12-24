---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboWeave: A Probabilistic Neural Skill Graph for Continual Decoupled Manipulation"
description: "RoboWeave completed five more RoboCasa365 starts when it could choose again at skill boundaries. Why did switching controllers rescue only as many runs as it lost?"
paper_id: "arxiv:2612.38929"
permalink: /paper/p/2612.38929/
comment_id: paper-2612.38929
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Zihao Li", "Xihe Shao", "Zihan Liu", "Muqing Jiang", "Ranpeng Qiu", "Yincong Chen", "Yusen Xie", "Guoqiang Ren", "Weiming Zhi"]
affiliations: ["The University of Sydney", "ZENO AI", "Zhejiang University", "Carnegie Mellon University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38929v1
aliases: ["RoboWeave", "SafeKernel", "Probabilistic Neural Skill Graph"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38929v1
summary: "RoboWeave can keep the same controller after a grasp or hand the object’s next move to another skill. Across 60 paired RoboCasa365 starts, allowing that choice raised completions from 35 to 40, but the switches themselves rescued three runs and cost three."
summary_ko: "RoboWeave는 물체를 쥔 뒤 같은 controller를 계속 쓰거나 다음 동작을 다른 skill에 맡길 수 있다. RoboCasa365에서 같은 초기 조건 60개로 비교하면 이 선택을 허용했을 때 완료가 35회에서 40회로 늘었지만, 실제로 controller를 바꿔 성공으로 돌린 경우와 실패로 바뀐 경우는 각각 3회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.method, artifact.policy, system.hierarchical-policy, agent.skill-library, agent.failure-recovery, scenario.multi-stage]
featured_tags: [agent.skill-library, role.router, execution.event-triggered-control, bench.robocasa365, armcount.bimanual]
conditions:
  - label: "RoboWeave · local Qwen3.5-9B at skill boundaries on 60 paired RoboCasa365 starts"
    source: "Fig. 2, §§III, IV-B and V Q1–Q2, Table I"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.router, mechanism.retrieval, fusion.concatenation, inference.single-step, inference.deterministic, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, modality.language, evalenv.simulation, bench.robocasa365, task.grasping, task.pick-and-place, task.mobile-manipulation, embodiment.mobile-manipulator, object.articulated-object, scenario.long-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, exposure.held-out, statistics.paired-trials, statistics.multiple-seeds, statistics.significance-test, repro.seeds, goal.success-improvement, goal.control-responsiveness, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "SafeKernel · upper-layer LoRA per phase with frozen features and node-specific corrections"
    source: "Fig. 2c, §§III, IV-C, IV-D and V Q3, Eqs. 1–2 and Table II"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, role.router, adapt.lora, adapt.frozen-backbone, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, mechanism.retrieval, inference.sampling, evalenv.simulation, bench.robocasa365, split.task-split, transfer.cross-task-transfer, goal.generalization, evalcoverage.multi-task-evaluation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Composite-Unseen · PanTransfer and WeighIngredients among five tasks absent from Layer 1 pretraining"
    source: "§V, Q1–Q2 and Tables I–II, C-Unseen"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, exposure.held-out, unseen.unseen-task, heldfrom.pretraining-holdout, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Layer 1 · frozen XR-1, RLDX-1, Awomo-0.5I and Awomo-0.5V with planners and primitives"
    source: "Fig. 2a, §§IV-A, IV-B and V Q1, Table I"
    tags: [methodrole.frozen-tool, family.vla, family.wam, role.planner, role.executor, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout]
  - label: "Layer 3 · offline guard edits on current-phase training starts with an archived menu check"
    source: "§§IV-D and V Q3–Q4, Table II"
    tags: [methodrole.proposed-method, family.llm, agent.code-generation, evalenv.simulation, bench.robocasa365, statistics.paired-trials, protocol.closed-loop-rollout]
  - label: "Start-only selection, short-horizon Open-Pool and deterministic graph · matched skill library and budgets"
    source: "§V Q1–Q2, Table I"
    tags: [methodrole.ablation, role.router, evalenv.simulation, bench.robocasa365, ablation.frozen-policy, probe.matched-baseline, probe.error-analysis, metric.success-rate, protocol.closed-loop-rollout, statistics.paired-trials]
  - label: "Single frozen policies · two VLAs and two WAMs run separately"
    source: "§V Q1, Table I"
    tags: [methodrole.baseline, family.vla, family.wam, evalenv.simulation, bench.robocasa365, ablation.frozen-policy, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials]
  - label: "HexaShell without prior skills and memory-free RPent · online reasoning"
    source: "§V Q1, Table I"
    tags: [methodrole.baseline, system.rua, agent.tool-use, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Shared Global LoRA on the router and continual LoRA on the motor VLA"
    source: "Table II and §V Q3"
    tags: [methodrole.baseline, adapt.lora, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SafeKernel without a graph edit and a separate experiment allowing negative updates"
    source: "Table II and §V Q3"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate, probe.controlled-ablation]
  - label: "Zero-shot E0 · basket sorting, cube stack and cover, bowl nesting, one completed physical rollout per task"
    source: "Fig. 3, Table III and §V Q5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, role.router, inference.single-step, inference.deterministic, evalenv.real-robot, armcount.bimanual, exposure.zero-shot, modality.language, scenario.tabletop, task.grasping, task.pick-and-place, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.cycle-time, goal.compute-efficiency]
    sensors:
      - [modality.rgb-d, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Cloud agents with shared primitives · three physical tasks"
    source: "Table III and §V Q5"
    tags: [methodrole.baseline, system.rua, agent.tool-use, evalenv.real-robot, armcount.bimanual, scenario.tabletop, protocol.closed-loop-rollout, metric.cycle-time]
  - label: "Direct cloud control · GPT-6.2 Astra on three physical tasks"
    source: "Table III and §V Q5"
    tags: [methodrole.baseline, role.controller, evalenv.real-robot, armcount.bimanual, scenario.tabletop, protocol.closed-loop-rollout, metric.cycle-time]
figures:
  - image: /paper/p/2612.38929/images/roboweave-graph.png
    alt:
      en: "A graph connects Awomo, XR-1, a planner and a check. Below, a vision-language model scores options A to C and SafeKernel limits each update."
      ko: "Awomo, XR-1, planner와 결과 확인 단계를 잇는 graph 아래에 A부터 C까지 점수를 매기는 VLM과 보정 범위를 제한하는 SafeKernel이 보인다."
    caption:
      en: "Follow the orange arrow from A to C when insertion stalls. Panel b shows a different decision, where A ranks first. In c the green curve reaches zero before the purple point representing a protected earlier decision."
      ko: "삽입이 멈췄을 때는 a의 주황색 화살표를 따라 A에서 C로 간다. b는 A가 1위인 선택 예시다. c에서 초록 곡선은 보호할 과거 판단을 나타낸 보라색 점에 닿기 전에 0이 된다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.38929v1#page=2
  - image: /paper/p/2612.38929/images/roboweave-bimanual.png
    alt:
      en: "Two physical arms sort four objects into a basket, stack three cubes under a cup, and nest three bowls."
      ko: "실물 양팔 로봇이 물체 네 개를 바구니에 담고, 큐브 세 개를 쌓아 컵으로 덮고, 그릇 세 개를 포갠다."
    caption:
      en: "In the middle row the right arm places cubes two and three. The left lifts the cup to cover them. Each row shows a completed run timed in Table III."
      ko: "가운데 줄에서 오른팔이 두 번째와 세 번째 큐브를 쌓고 왼팔이 컵을 들어 덮는다. 각 줄은 Table III에서 시간을 잰 완료 사례 한 건이다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.38929v1#page=5
---

## At a Glance

- **Problem.** Switching controllers while the gripper is closing can drop the object. Leaving a controller in charge indefinitely can strand the arm at a cabinet door.
- **Contribution.** RoboWeave keeps the motor skills fixed. A local vision-language model chooses what to run when a skill reaches a boundary, including the option to continue.
- **Novelty.** SafeKernel limits how far a successful decision can change nearby choices. An offline coding agent can revise the graph when two situations need different actions but look too similar.
- **Evidence.** On 60 paired RoboCasa365 starts, success was 8.3% with frequent switching, 58.3% with one initial choice and 66.7% with decisions at skill boundaries.
- **Limitation.** The difference between the last two rates did not reach statistical significance. The physical study timed one completed rollout per task.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Who moves the pan after the grasp?

A robot has to put a pan in a cabinet. A world action model (WAM) can grasp it well, yet struggle to clear the opening if the cabinet geometry changes. The robot needs two decisions. When is it reasonable to interrupt a motion? Once the controller yields, which skill should take over? The authors introduce the pan in [§IV-A](https://arxiv.org/pdf/2612.38929v1#page=2). The path below follows their schematic in [Fig. 2](https://arxiv.org/pdf/2612.38929v1#page=2). They report a PanTransfer rescue separately, without its full sequence of controllers.

Layer 1 supplies frozen skills. Each node in the graph describes one skill, its prerequisites, its exit conditions and any parameter limits. An edge has a **guard**, a yes-or-no test for whether that route is available, and a prior bias. Layer 2 ranks the legal options. Layer 3 can revise the graph between training phases. The simulation graph has 18 nodes and 94 directed edges. [§IV-B](https://arxiv.org/pdf/2612.38929v1#page=3) · [§V](https://arxiv.org/pdf/2612.38929v1#page=4)

1. **Wait for a boundary.** In panel a, Awomo-V grasps the object. A completed grasp or release returns control to the selector. A sustained stall also qualifies, but both robot motion and motion in the images must cease. The other exits are a step limit for that skill and a refusal before moving. A failed prerequisite or motion plan can cause the latter, leaving the active neural policy’s state intact.
2. **Read the scene again.** The gripper state indicates whether the robot holds anything. RGB-D detections tell it whether a target is visible. Recent history records completed stages and attempts. A view of the pan at the opening might mean “ready to insert” or “already tried and stuck.” The trace distinguishes those cases. The graph filters outgoing edges using the guards and each destination’s prerequisites. The robot cannot look up the simulator’s object state.
3. **Score the choices.** The local Qwen3.5-9B model receives multiple RGB-D views, proprioception, the instruction, history and a short multiple-choice prompt with a letter for each legal skill. It reads all the letter logits in one forward pass. Panel b illustrates XR-1 at 0.62, another WAM at 0.29 and a planner at 0.09. At test time the highest score wins, so the vision-language-action policy (VLA) XR-1 would execute. These numbers illustrate a choice. They give no estimate of how often XR-1 succeeds.
4. **Check the result.** Panel a shows XR-1 stalling during insertion. At that boundary the CuRobo planner takes over. A check follows the planned motion. Success ends the task. A failed check leads through Reset Arm to another planner attempt. A self-loop lets a controller keep working across a boundary when it is still the best option. The paper gives no numerical stall duration or retry limit for this example. [Fig. 2a–b](https://arxiv.org/pdf/2612.38929v1#page=2) · [§§IV-B–D](https://arxiv.org/pdf/2612.38929v1#page=3)

### How a successful retry changes the next choice

Take the stalled insertion. To find useful precedents, the selector projects a hidden feature from the frozen multimodal network through a fixed linear map. It appends normalized proprioception and stage progress, then rescales the vector to unit length. SafeKernel compares this vector with saved examples, called anchors, by Euclidean distance at the **same node**. If the strongest kernel response exceeds a threshold, the corresponding phase’s expert supplies the logits. Otherwise the selector uses the base model E₀. [§IV-C](https://arxiv.org/pdf/2612.38929v1#page=3)

For each option, [Eq. 1](https://arxiv.org/pdf/2612.38929v1#page=3) adds the edge bias, the expert’s logit and a local correction. Training samples from the softmax of these scores. At deployment the selector takes the maximum without generating text. For a planner it can also add a predicted offset and a memory correction, clipping their sum before adding it to a default parameter such as grasp clearance. The motor controller handles the movement.

Training credits decisions using the episode outcome and partial progress relative to a running average for that node. Only above-average wins create a patch. It stores the state, a bounded boost for the winning edge, any parameter offset and a radius. At phase end the authors fit an upper-layer low-rank adapter (LoRA) to winning transitions and freeze it. They leave the precise training loss, adapter rank, embedding dimension and routing threshold unspecified.

An anchor can have several verified winners. If XR-1 and a WAM both succeeded there, promoting one over the other is allowed. A conflict occurs when the boost would put an unverified skill ahead of the best verified one. The new radius is the smaller of the default radius and a fraction of the distance to the nearest conflict. Without a conflict the default applies. A truncated Gaussian falls from one at the center to exactly zero at the radius. The selector sums the weighted boosts. [Eq. 2](https://arxiv.org/pdf/2612.38929v1#page=3)

If that radius falls below a minimum, the offline agent receives keyframes, traces and rejected patches. It can insert an observation node, refine a guard or add a recovery route using existing skills. Every archived state must retain its candidate order, descriptions and priors. The change must also yield more wins than losses on paired training starts from the current phase. Compare [how ReSkill can rewrite a placement routine itself](/paper/p/2611.10510/). RoboWeave keeps that code fixed. [§IV-D](https://arxiv.org/pdf/2612.38929v1#page=4)

## Evidence

### Where did five extra completions come from?

The authors use 15 RoboCasa365 tasks involving a mobile manipulator in simulated kitchens, in three successive groups of five. “Seen” refers to Layer 1 pretraining. The groups include opening a drawer (atomic seen), loading a dishwasher (composite seen) and moving a pan (composite unseen). Layer 2 trains on seeds 0–5 in each phase without replaying prior phases. Thus even the last group supplies training starts. Seeds 10–13 give four held-out starts per task, with the same horizons across methods. [Table I and §V](https://arxiv.org/pdf/2612.38929v1#page=4)

| RoboCasa365 · success | Atomic seen | Composite seen | Composite unseen | All 60 |
| --- | ---: | ---: | ---: | ---: |
| Awomo-0.5V alone | 85% | 65% | 25% | 58.3% |
| Awomo-0.5I alone | 80% | 55% | 35% | 56.7% |
| Open-Pool, short intervals | 10% | 15% | 0% | 8.3% |
| Deterministic graph | 85% | 55% | 20% | 53.3% |
| RoboWeave, start only | 85% | 60% | 30% | 58.3% |
| RoboWeave, boundaries | 85% | 70% | 45% | 66.7% |

The last four rows share the skill library and budgets. The authors saw objects fall when Open-Pool interrupted contact. The start-only version runs its first choice until success or timeout. The boundary version can choose again. Converting the rates to counts gives 35 and 40 completions. The extra five split into two on familiar composites and three on unfamiliar composites, an overall gain of about 8.3 percentage points calculated from counts. McNemar’s paired test gave p = 0.23. [§V, Q2](https://arxiv.org/pdf/2612.38929v1#page=4)

Actual handoffs rescued three runs and cost three others. One rescued PanTransfer start defeated every single frozen policy. Premature stall exits cost successes elsewhere. The authors attribute the remaining advantage to self-loops. A comparison giving the initial controller the same continuation opportunities is still planned. Initial selection alone can go a long way. The two Awomo variants trade places across composite groups. Choosing by task group alone reached 61.7%. [Q1–Q2](https://arxiv.org/pdf/2612.38929v1#page=4) · [§VI](https://arxiv.org/pdf/2612.38929v1#page=5)

Local selection took 129.9 ms per boundary and used zero online API tokens. Memory-free RPent scored 48.3% with 1.04 million tokens. HexaShell scored 0% **without prior skills** in [Table I](https://arxiv.org/pdf/2612.38929v1#page=4). Its [separate RoboCasa365 study of faucet instructions](/paper/p/2610.23479/) changes what the agent knows before it acts and uses a different task set.

### What survived a new training phase?

Archived retention asks whether a verified skill still ranks first at a stored training state. Both RoboWeave variants retain 100% by construction. A shared global adapter retains 88.0%–91.2%. On fresh starts, success after phase three was 51.7% with the shared adapter, 60.0% with SafeKernel alone and 66.7% with graph editing enabled. Adding negative updates in a separate ablation dropped success to 46.7%. [Table II](https://arxiv.org/pdf/2612.38929v1#page=4) · [Q3](https://arxiv.org/pdf/2612.38929v1#page=5)

The accepted guard split gained two wins and lost one across 15 phase-three training starts while preserving all 278 archived states. Yet it never fired on the held-out starts. The authors attribute the jump from 55% to 70% on familiar composites to variation across fresh WAM runs. The training comparison supports admission of the edit. The test scores leave its benefit on new layouts unresolved. [Q3–Q4](https://arxiv.org/pdf/2612.38929v1#page=5)

### How long did the physical runs take?

The authors deployed E₀ without robot fine-tuning. Two arms used onboard RGB-D, proprioception, history and instructions. The paper omits the arm and gripper models and camera mounts. The cloud planner condition used the same frozen primitives. Each entry times one completed run in seconds. [Table III and Q5](https://arxiv.org/pdf/2612.38929v1#page=5)

| Physical task | RoboWeave | GPT-6.2 Astra with planner | GPT-6.2 Astra direct |
| --- | ---: | ---: | ---: |
| Basket sorting | 101.4 | ≈450 | ≈850 |
| Stack cubes and cover | 161.2 | ≈530 | ≈1,610 |
| Nest bowls | 96.3 | ≈350 | ≈790 |

{% assign physical = page.figures[1] %}
{% include paper-figure.html figure=physical lang="en" %}

## Further Analysis

The design I would reuse is the explicit choice to continue after a grasp. It lets a robot reconsider what to do while preserving a controller that is still making progress.

**Limitation (authors).** Both the stall threshold and the odds of completing the physical tasks across repeated attempts need testing. [§VI](https://arxiv.org/pdf/2612.38929v1#page=5)

**Proposed check.** In the authors’ planned paired trials, record how far the pan advanced just before each stall and compare continuation with handoff from that same state, separating slow approaches from complete stops.

### Related Papers

- [How TreeHarness rechecks earlier goals when moving a kettle knocks a mug over](/paper/p/2612.34417/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 닫히는 도중에 controller를 바꾸면 물체를 떨어뜨릴 수 있다. 반대로 끝까지 같은 controller에 맡기면 수납장 입구에 걸려도 빠져나오지 못할 수 있다.
- **기여.** RoboWeave는 동작을 실행하는 skill을 고정한다. 각 skill이 끝나거나 멈출 때 로컬 vision-language model이 같은 동작을 계속할지, 다음 동작을 다른 skill에 맡길지 고른다.
- **Novelty.** SafeKernel은 한 번의 성공이 주변 상태의 판단에 영향을 주는 범위를 제한한다. 비슷하게 보이는 두 상태에서 서로 다른 동작이 필요해 구분하기 어려우면 offline coding agent가 graph를 수정한다.
- **검증.** RoboCasa365의 같은 초기 조건 60개에서 짧은 간격으로 교체할 때 success rate는 8.3%, 시작할 때만 선택하면 58.3%, skill 경계에서 다시 선택하면 66.7%였다.
- **한계.** 뒤의 두 조건 차이는 이번 표본에서 통계적으로 유의하지 않았다. 실물에서는 과제마다 완료한 rollout 한 건의 시간만 쟀다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 팬을 잡은 다음에는 누가 움직일까?

World action model(WAM)이 팬을 잘 잡아도 수납장 구조가 바뀌면 입구에서 걸릴 수 있다. 언제 동작을 끊고 누구에게 다음 동작을 맡겨야 할까? [§IV-A](https://arxiv.org/pdf/2612.38929v1#page=2)의 팬 수납 예시를 [Fig. 2](https://arxiv.org/pdf/2612.38929v1#page=2)의 설계도로 따라가 보자. 저자가 별도로 보고한 PanTransfer 성공 사례의 전체 controller 순서는 공개되지 않았다.

Layer 1은 고정한 skill의 모음이다. Graph의 node마다 한 skill의 설명과 실행 전제, 종료 조건, parameter 범위를 적는다. Edge에는 경로 사용 여부를 판정하는 **guard**와 선택에 가중치를 주는 prior bias가 붙는다. Layer 2가 현재 가능한 후보의 순위를 정하고, Layer 3는 학습 phase 사이에 graph를 고칠 수 있다. Simulation에 쓴 graph에는 node 18개와 방향이 있는 edge 94개가 있다. [§IV-B](https://arxiv.org/pdf/2612.38929v1#page=3) · [§V](https://arxiv.org/pdf/2612.38929v1#page=4)

1. **경계를 기다린다.** 그림 a에서 Awomo-V가 물체를 잡는다. 물체를 쥐거나 놓는 동작을 마치면 제어권을 돌려준다. 로봇과 영상 속 움직임이 모두 멎은 채 시간이 지나는 stall, skill의 step 한도 소진, 동작 전 실행 거부도 경계다. 전제 조건을 충족하지 못하거나 motion plan을 만들 수 없어 거부할 때는 기존 neural policy의 내부 상태를 유지한다.
2. **현장을 다시 읽는다.** Gripper 상태로 물체를 들고 있는지, RGB-D 검출 결과로 목표가 보이는지 확인한다. 팬이 입구에 걸쳐 있는 영상만으로는 막 넣으려는지, 넣다가 걸렸는지 알기 어렵다. 직전까지 마친 단계와 시도한 동작의 기록이 둘을 가른다. Graph는 현재 node를 떠나는 edge의 guard와 도착할 skill의 전제 조건을 검사해 가능한 후보만 남긴다. Simulator 내부의 물체 상태는 조회할 수 없다.
3. **후보마다 점수를 매긴다.** 로컬 Qwen3.5-9B는 여러 각도의 RGB-D, 로봇의 자세 등 proprioception, 지시문, 실행 이력을 받는다. 객관식 prompt에서 후보마다 알파벳 하나를 붙인다. 한 번의 forward pass로 각 글자의 logit을 읽는다. 그림 b의 예에서는 XR-1이 0.62, 다른 WAM이 0.29, planner가 0.09다. 평가 때는 1위인 vision-language-action policy(VLA) XR-1을 고른다. 이때 0.62는 전이 확률의 예시다. 과제 성공률은 따로 잰다.
4. **결과를 확인한다.** 그림 a에서 XR-1이 물체를 넣다가 멈추면 CuRobo planner가 이어받는다. 계획한 동작 후 결과 확인을 통과하면 과제가 끝난다. 실패하면 Reset Arm을 거쳐 planner가 다시 시도한다. 경계에서도 기존 controller가 가장 유리하면 같은 node로 돌아오는 self-loop를 따라 계속 움직일 수 있다. Stall 판정 시간과 재시도 횟수 한도는 명시되지 않았다. [Fig. 2a–b](https://arxiv.org/pdf/2612.38929v1#page=2) · [§§IV-B–D](https://arxiv.org/pdf/2612.38929v1#page=3)

### 이번에 성공한 재시도는 다음 선택을 어떻게 바꿀까?

어제도 팬이 비슷하게 걸렸다면 당시의 성공 경험을 어떻게 찾을까? Transition policy는 고정한 multimodal network의 중간 feature에 고정 선형 변환을 적용한다. 여기에 정규화한 proprioception과 단계별 진행도를 이어 붙인 뒤 벡터 길이를 1로 맞춘다. SafeKernel은 **같은 node**에 저장해 둔 상태인 anchor와 이 벡터 사이의 Euclidean distance를 계산한다. 최대 kernel 값이 기준을 넘으면 해당 phase의 expert가 logit을 낸다. 그 외에는 기본 모델 E₀를 쓴다. [§IV-C](https://arxiv.org/pdf/2612.38929v1#page=3)

[Eq. 1](https://arxiv.org/pdf/2612.38929v1#page=3)에서는 각 후보의 edge bias, expert가 낸 logit, 현재 상태 근처에서만 적용하는 보정값을 더한다. 학습 때는 이 점수에 softmax를 적용해 후보를 뽑고, 배포 때는 문장을 생성하는 과정 없이 가장 높은 후보를 택한다. Planner에 건네는 연속값도 조정할 수 있다. 예측한 offset에 메모리의 보정값을 더하고 허용 범위 안으로 자른 뒤, 물체를 잡을 때 확보할 여유 거리 같은 기본값에 더한다. 실제 동작은 선택받은 controller가 수행한다.

Episode 결과와 부분 진척도를 node별 누적 평균과 비교해 각 선택의 기여도를 평가한다. 평균을 넘는 성공 사례만 patch로 저장한다. 당시 상태, 상한을 둔 edge 가산점, 필요한 parameter offset과 보정 반경을 담는다. 각 phase가 끝나면 그동안 성공한 전이를 모아 상위 층에 붙인 low-rank adapter(LoRA)를 학습하고 고정한다. 정확한 학습 loss, adapter rank, embedding 차원과 expert를 선택하는 임계값은 공개하지 않았다.

과거의 한 상태에서 XR-1과 WAM 모두 성공했다면 둘 사이에서 순위가 바뀌어도 괜찮다. 아직 성공을 확인하지 않은 후보가 기존에 검증한 후보 중 최고 점수를 넘어설 때 충돌로 본다. 가장 가까운 충돌 지점까지의 거리에 0과 1 사이의 계수를 곱한다. 이 값이 기본 반경보다 작으면 이 값을 새 반경으로 쓴다. 충돌이 없으면 기본값을 쓴다. 각 patch의 보정값에는 중심에서 1이고 반경에서 정확히 0인 truncated Gaussian 가중치를 곱해 합산한다. [Eq. 2](https://arxiv.org/pdf/2612.38929v1#page=3)

반경이 최소 기준보다 작아지면 offline agent가 주요 영상 프레임, 실행 이력과 거절된 patch를 받는다. 관측 node를 넣거나, guard를 세분화하거나, 이미 있는 skill로 복구 경로를 추가할 수 있다. 수정 후에도 저장한 모든 상태에서 후보 순서, 설명, prior가 그대로여야 한다. 또 현재 phase의 학습 시작점에서 수정 전후를 짝지어 비교했을 때 새로 성공한 수가 실패로 바뀐 수보다 많아야 한다. [ReSkill이 물체를 내려놓는 코드 자체까지 고치는 방식](/paper/p/2611.10510/)과 달리 RoboWeave의 동작 코드는 고정된다. [§IV-D](https://arxiv.org/pdf/2612.38929v1#page=4)

## 검증 결과

### 다섯 번 더 성공한 이유는 무엇일까?

RoboCasa365의 주방 simulation에서 이동형 로봇 팔로 수행할 과제 15개를 다섯 개씩 나눴다. Seen 여부는 Layer 1이 사전학습 때 접한 과제를 기준으로 한다. 서랍 열기는 익숙한 단일 과제, 식기세척기 채우기는 익숙한 복합 과제, 팬 옮기기는 처음 보는 복합 과제의 예다. Layer 2는 각 phase에서 seed 0–5로 학습하며 앞선 phase를 replay하지 않는다. 따라서 마지막 묶음도 해당 phase가 오면 Layer 2의 학습에 쓰인다. 평가에는 seed 10–13으로 과제당 네 시작점을 만들고 실행 길이 한도를 통일했다. [Table I과 §V](https://arxiv.org/pdf/2612.38929v1#page=4)

| RoboCasa365 · success rate | 단일 Seen | 복합 Seen | 복합 Unseen | 전체 60회 |
| --- | ---: | ---: | ---: | ---: |
| Awomo-0.5V 단독 | 85% | 65% | 25% | 58.3% |
| Awomo-0.5I 단독 | 80% | 55% | 35% | 56.7% |
| Open-Pool, 짧은 간격 | 10% | 15% | 0% | 8.3% |
| 결정론적 graph | 85% | 55% | 20% | 53.3% |
| RoboWeave, 시작할 때만 | 85% | 60% | 30% | 58.3% |
| RoboWeave, 경계마다 | 85% | 70% | 45% | 66.7% |

마지막 네 행은 skill 목록과 실행 예산이 같다. 저자는 Open-Pool이 접촉 중에 동작을 끊을 때 물체가 떨어지는 장면을 관찰했다. 처음 고른 skill을 성공이나 시간 초과까지 유지하면 35회, 경계에서 다시 고를 수 있으면 40회 성공했다. 추가로 성공한 다섯 건은 익숙한 복합 과제에서 두 건, 처음 보는 복합 과제에서 세 건이다. 횟수로 계산한 전체 차이는 약 8.3%p다. 짝지은 결과에 대한 McNemar 검정의 p값은 0.23이었다. [§V Q2](https://arxiv.org/pdf/2612.38929v1#page=4)

실행 도중 controller를 교체해 실패를 성공으로 바꾼 경우와 성공을 놓친 경우는 각각 세 건이었다. 살려 낸 PanTransfer 시작점 하나는 어떤 단일 frozen policy도 풀지 못했다. 다른 시작점에서는 너무 일찍 stall로 판정해 성공을 놓쳤다. 저자는 나머지 이득을 self-loop로 동작을 이어 간 효과로 해석한다. 처음 선택한 controller에도 같은 방식으로 계속할 기회를 주는 비교는 아직 계획 단계다. 첫 선택만으로도 차이가 난다. 복합 과제 두 묶음에서 Awomo 두 버전의 순위가 뒤집혀, 과제 묶음에 따라 처음부터 policy를 고르는 방법만으로도 61.7%에 도달했다. [Q1–Q2](https://arxiv.org/pdf/2612.38929v1#page=4) · [§VI](https://arxiv.org/pdf/2612.38929v1#page=5)

로컬 선택에는 경계당 129.9 ms가 들었고 온라인 API token은 0개였다. 메모리를 뺀 RPent는 104만 token을 쓰고 48.3%를 기록했다. [Table I](https://arxiv.org/pdf/2612.38929v1#page=4)에서 HexaShell의 0%는 **사전 skill이 없는 조건**이다. [HexaShell이 수도꼭지 조작 지침의 효과를 비교한 별도 RoboCasa365 실험](/paper/p/2610.23479/)은 실행 전에 주는 정보가 달라지고 평가 과제 구성도 다르다.

### 다음 phase까지 무엇을 보존했을까?

Archived retention은 학습 때 저장한 상태에서 이미 성공을 검증한 skill이 여전히 1위인지 본다. RoboWeave 두 조건은 설계상 100%를 유지한다. 모든 phase가 adapter 하나를 공유하면 88.0%–91.2%다. 세 번째 phase를 마친 뒤 별도 평가 시작점에서 잰 success rate는 공유 adapter가 51.7%, SafeKernel만 쓴 경우가 60.0%, graph 수정도 허용한 경우가 66.7%였다. 별도 ablation에서 점수를 깎는 음의 업데이트까지 허용하자 46.7%로 떨어졌다. [Table II](https://arxiv.org/pdf/2612.38929v1#page=4) · [Q3](https://arxiv.org/pdf/2612.38929v1#page=5)

세 번째 phase의 학습 시작점 15개에서 guard를 분할하자 두 건을 새로 성공시키고 한 건을 잃었다. 저장한 상태 278개는 모두 보존해 수정안이 채택됐다. 그런데 별도 평가 시작점에서는 이 guard가 한 번도 작동하지 않았다. 저자는 익숙한 복합 과제에서 55%가 70%로 오른 이유를 WAM을 새로 실행할 때 생기는 변동으로 해석한다. 새 배치에서 이 수정이 실제로 도움이 되는지는 아직 알기 어렵다. [Q3–Q4](https://arxiv.org/pdf/2612.38929v1#page=5)

### 실물에서 완료까지 얼마나 걸렸을까?

저자는 실물 로봇에서 따로 fine-tuning하지 않고 E₀를 바로 사용했다. 양팔 로봇이 쓰는 입력은 탑재 센서의 RGB-D와 proprioception, 실행 이력과 지시문이다. 팔과 gripper 기종, 카메라 장착 위치는 명시하지 않았다. 클라우드 모델이 planner를 호출하는 조건에서도 같은 고정 primitive를 썼다. 각 값은 완료한 rollout 한 건의 시간(초)이다. [Table III와 Q5](https://arxiv.org/pdf/2612.38929v1#page=5)

| 실물 과제 | RoboWeave | GPT-6.2 Astra와 planner | GPT-6.2 Astra 직접 제어 |
| --- | ---: | ---: | ---: |
| 바구니에 담기 | 101.4 | ≈450 | ≈850 |
| 큐브 쌓고 컵으로 덮기 | 161.2 | ≈530 | ≈1,610 |
| 그릇 포개기 | 96.3 | ≈350 | ≈790 |

{% assign physical = page.figures[1] %}
{% include paper-figure.html figure=physical lang="ko" %}

## 추가 분석

필자라면 물체를 쥔 뒤에도 계속하기를 선택지에 남겨 두겠다. 상황을 다시 판단하면서도 아직 진전이 있는 controller에 동작을 맡길 수 있다.

**한계(저자).** Stall 판정 기준을 조정하고 실물에서 여러 번 시도했을 때의 성공률을 확인하는 일은 후속 과제다. [§VI](https://arxiv.org/pdf/2612.38929v1#page=5)

**확인 제안.** 저자가 계획한 짝지은 실험에서 stall 판정 직전에 팬이 전진한 거리를 기록하고, 같은 상태에서 계속하기와 교체하기를 비교하면 느리게 접근 중인 경우와 완전히 멈춘 경우를 나눠 볼 수 있다.

### 관련 논문

- [TreeHarness가 주전자를 옮기다 머그잔을 쓰러뜨렸을 때 이전 목표를 다시 확인하는 방식](/paper/p/2612.34417/)
