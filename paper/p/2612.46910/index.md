---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboX: Scaffolding End-to-End Training for Robot Manipulation Agents"
description: "How RoboX checks a slipping grasp and trains on eight attempts per scene. In simulation, groups with no successes fell from 24.4% with Claude Code to 5.3%."
paper_id: "arxiv:2612.46910"
permalink: /paper/p/2612.46910/
comment_id: "paper-2612.46910"
date: '2026-12-31'
published_on: '2026-12-29'
language: en
comments: true
authors: ["Zixing Lei", "Pei Lin", "Haoyang Li", "Anzhe Chen", "Yichen Li", "Gengze Zhou", "Ye Wang", "Chenxi Xiao", "Ziyuan Jiao", "Weixin Li", "Siheng Chen"]
affiliations: ["Shanghai Jiao Tong University", "Worldline Lab", "Zhongguancun Academy", "ShanghaiTech University", "Beijing Institute for General Artificial Intelligence", "Renmin University of China", "Zhejiang University", "Nanjing University", "AIML, Adelaide University", "Beihang University"]
venue: "arXiv preprint (cs.AI, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46910v1
aliases: ["RoboX", "Group Sequence Policy Optimization", "GSPO", "Qwen3.8-Flash-Next", "ARX X5"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46910v1
summary: "RoboX asks a vision-language model to check that the object rises with the gripper before carrying it. With the same initial Qwen weights and reward rule in simulation, all eight attempts failed together in 5.3% of training groups with RoboX and 24.4% with Claude Code."
summary_ko: "RoboX는 물체를 옮기기 전에 gripper를 살짝 들어 물체도 따라오는지 vision-language model이 확인하게 한다. 시뮬레이션에서 Qwen의 초기 가중치와 보상 규칙을 맞춰 학습하자 여덟 번의 시도가 모두 실패한 그룹은 RoboX에서 5.3%, Claude Code에서 24.4%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.3d-perception, contribution.method, contribution.system, artifact.training-recipe, artifact.policy, family.vlm, system.rua, agent.tool-use, modality.language, goal.success-improvement, goal.generalization, goal.compute-efficiency, repro.hyperparameters]
featured_tags: [system.rua, learning.online-rl, agent.failure-recovery, bench.robodojo, metric.real-robot-success-rate]
conditions:
  - label: "RoboX interface · a single VLM selects pixels, checks a grasp with a test lift and revises the pose"
    source: "Fig. 2a, §§3.1–3.2 and Table 2, pp. 4–5"
    tags: [methodrole.proposed-method, lineage.vlm, system.end-to-end-policy, agent.subgoal-planning, agent.replanning, agent.self-verification, agent.failure-recovery, role.planner, role.executor, role.verifier, action.cartesian-pose, action.cartesian-delta, action.gripper-command, execution.closed-loop, cameraview.multi-view, alignment.time-synchronized, task.grasping, task.regrasping, task.pick-and-place, scenario.multi-stage, object.partial-observability, object.occlusion]
    sensors:
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
      - [modality.proprioception, use.policy-input]
  - label: "GPT-6-Astra · RoboX on the dual-arm ARX X5 · five author-defined tasks, five trials each"
    source: "Fig. 1b, §§3.1–3.2, 4.1 and 4.2.1, pp. 1, 4–5 and 7–8"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.real-robot, armcount.bimanual, task.pick-and-place, task.grasping, task.wiping, object.articulated-object, scenario.tabletop, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, exposure.zero-shot, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "GPT-6-Astra · Codex on the same five ARX X5 tasks, randomized scaffold order"
    source: "§§4.1 and 4.2.1, pp. 7–8"
    tags: [methodrole.baseline, adapt.frozen-backbone, trainstage.training-free, evalenv.real-robot, armcount.bimanual, task.pick-and-place, task.wiping, object.articulated-object, exposure.zero-shot, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboX · GPT-6-Astra and Claude-Opus-5 · 120 first attempts each on RoboDojo, RoboTwin, RoboLab and LIBERO"
    source: "§4.1 and Table 3, p. 7"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.libero, evalcoverage.multi-task-evaluation, exposure.zero-shot, protocol.closed-loop-rollout, execution.closed-loop, cameraview.multi-view, action.cartesian-pose, action.gripper-command, metric.success-rate, statistics.paired-trials]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Codex for GPT-6-Astra and Claude Code for Claude-Opus-5 · matched states, sensors, controller and budgets"
    source: "§4.1 and Table 3, p. 7"
    tags: [methodrole.baseline, adapt.frozen-backbone, probe.matched-baseline, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials]
  - label: "Qwen3.8-Max · RoboX, 120 episodes, 150 turns per episode"
    source: "§4.1 and Table 3, p. 7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
  - label: "Qwen3.8-Max · Claude Code over the matched 120 episodes"
    source: "§4.1 and Table 3, p. 7"
    tags: [methodrole.baseline, modelname.qwen, probe.matched-baseline, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Bare ReAct · basic API without subgoals, handoffs or procedural skills, all four simulators"
    source: "§3.2, p. 4 and Table 3, p. 7"
    tags: [methodrole.baseline, system.reactive-policy, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CaP-X · policy code and specialist modules on single-arm LIBERO only"
    source: "Table 1, §4.2.1 and Table 3, pp. 2 and 7–8"
    tags: [methodrole.baseline, system.code-as-policy, agent.code-generation, action.policy-code, evalenv.simulation, envframework.robosuite, bench.libero, armcount.single-arm, exposure.zero-shot, metric.success-rate]
  - label: "Qwen3.8-Flash-Next · RoboX at 150 turns on all 50 RoboTwin tasks, two seeds each"
    source: "§4.2.2, Fig. 3 and Table 4, p. 8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, backbone.mixture-of-experts, adapt.frozen-backbone, evalenv.simulation, evalcoverage.multi-task-evaluation, exposure.zero-shot, protocol.closed-loop-rollout, execution.closed-loop, statistics.multiple-seeds, statistics.paired-trials, acceleration.caching, metric.success-rate]
  - label: "Qwen3.8-Flash-Next · uni-robot-agent scored at turns 150 and 300 on the same 100 trajectories"
    source: "§4.2.2, Fig. 3 and Table 4, p. 8"
    tags: [methodrole.baseline, modelname.qwen, backbone.mixture-of-experts, evalenv.simulation, exposure.zero-shot, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, acceleration.caching, metric.success-rate]
  - label: "Transferred RoboX scaffold · Qwen3.8-Flash-Next (150 episodes) and Qwen3.8-27B (120 episodes)"
    source: "§4.1 and Table 5, pp. 7 and 9"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Transferred RoboX scaffold · DeepSeek-V4.1-Flash, 120 episodes"
    source: "§4.1 and Table 5, pp. 7 and 9"
    tags: [methodrole.proposed-method, lineage.vlm, backbone.mixture-of-experts, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Claude Code · cold starts for Qwen3.8-Flash-Next and Qwen3.8-27B"
    source: "§4.2.3 and Table 5, p. 9"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Claude Code · DeepSeek-V4.1-Flash cold start"
    source: "§4.2.3 and Table 5, p. 9"
    tags: [methodrole.baseline, backbone.mixture-of-experts, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-Max and Flash-Next · fixed loop, remove skills, geometry and reach checks, or batching in separate variants"
    source: "§4.2.4, Table 6 and its sample-size note, p. 9"
    tags: [methodrole.ablation, modelname.qwen, probe.controlled-ablation, evalenv.simulation, bench.robodojo, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-Flash-Next · RoboX online GSPO, 32 tasks from LIBERO, RoboTwin and RoboLab, 20 updates"
    source: "§3.3, §4.1, Fig. 4a and Table 7, pp. 6–7 and 10"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, system.end-to-end-policy, backbone.mixture-of-experts, trainstage.post-training, learning.online-rl, adapt.full-fine-tuning, traincoverage.multi-task-training, traincoverage.multi-domain-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, action.cartesian-pose, action.gripper-command, execution.closed-loop, evalenv.simulation, bench.libero, exposure.in-distribution, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Qwen3.8-Flash-Next · Claude Code with the same online GSPO objective, 32 tasks"
    source: "§4.1, Fig. 4a and Table 7, pp. 7 and 10"
    tags: [methodrole.baseline, modelname.qwen, backbone.mixture-of-experts, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, bench.libero, exposure.in-distribution, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-Flash-Next · RoboX trained on 240 tasks, greedy evaluation on 48 familiar-category and 17 new-category tasks"
    source: "§4.1, §§4.3.2–4.3.3 and Figs. 4b–5, pp. 7 and 10–11"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, transfer.cross-task-transfer, evalenv.simulation, exposure.out-of-distribution, exposure.held-out, exposure.zero-shot, unseen.unseen-category, unseen.unseen-scene, unseen.unseen-pose, task.assembly, task.insertion, taskname.peg-in-hole, inference.deterministic, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-Flash-Next · Claude Code comparison after six updates on 240 tasks"
    source: "§4.1 and Figs. 4b–5, pp. 7 and 10–11"
    tags: [methodrole.baseline, modelname.qwen, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, evalenv.simulation, exposure.out-of-distribution, exposure.held-out, exposure.zero-shot, unseen.unseen-category, unseen.unseen-scene, unseen.unseen-pose, statistics.multiple-seeds, inference.deterministic, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: "/paper/p/2612.46910/images/robox-doll-and-handoff.png"
    alt:
      en: "A shallow grasp slips during the test lift. The lower diagram shows which decisions receive a policy gradient."
      ko: "인형을 얕게 잡아 test lift에서 미끄러지는 장면과 아래쪽의 policy gradient 적용 범위"
    caption:
      en: "Follow the arrows back from the side view to the grasp. Below, the dark summary at the end of one segment becomes part of the masked input to the next. The experiment uses eight rollouts per group."
      ko: "위쪽에서 측면 영상을 보고 grasp를 다시 정하는 화살표를 따라가자. 아래쪽의 짙은색 요약은 다음 segment에 복사되면 학습 대상에서 빠진다. 실제 실험은 그룹당 rollout 여덟 개를 쓴다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.46910v1#page=4"
  - image: "/paper/p/2612.46910/images/robox-robotwin-turns.png"
    alt:
      en: "Cumulative RoboTwin successes by turn budget alongside token counts for all episodes, successes and shared successes."
      ko: "RoboTwin의 turn 한도별 누적 성공률과 전체 성공 사례 및 공통 성공 사례의 token 사용량"
    caption:
      en: "The striped bar repeats the blue result at 150 turns. Only uni-robot-agent gets 300 turns. The rightmost pair compares the same 37 episodes that both solved."
      ko: "빗금 친 막대는 150 turn의 파란 막대 값을 그대로 쓴다. 300 turn까지 실행한 쪽은 uni-robot-agent다. 오른쪽 끝의 두 막대는 양쪽 모두 성공한 37개 episode를 비교한다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.46910v1#page=8"
  - image: "/paper/p/2612.46910/images/robox-rl-curves.png"
    alt:
      en: "RoboX and Claude Code success rates across 20 training updates and a separate six-update run on withheld categories."
      ko: "RoboX와 Claude Code의 20단계 학습 곡선과 별도의 6단계 학습에서 처음 접한 범주의 success rate"
    caption:
      en: "The labels give each curve’s gain. The authors average three raw steps at each end on the left and compare raw steps 0 and 6 on the right. The plotted lines are smoothed."
      ko: "숫자는 각 곡선에서 success rate가 오른 폭이다. 왼쪽은 처음과 끝 세 단계씩의 평균을, 오른쪽은 0단계와 6단계를 비교했다. 선은 매끄럽게 처리했지만 변화량은 원래 값으로 계산했다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.46910v1#page=10"
---

## At a Glance

- **Problem.** The controller can finish a lift while the toy slips out of the gripper. A robot that has already committed to carrying it across the table can place an empty hand over the right plate.
- **Contribution.** RoboX lets one vision-language model select pixels, propose a grasp and check what actually moved. Five tools handle sensing, geometry, reachability and execution.
- **Novelty.** The model can group moves until the next decision needs fresh evidence. Reinforcement learning (RL) uses the same breakpoints in conversation history that the model encountered during long attempts.
- **Evidence.** On a physical dual-arm ARX X5, GPT-6-Astra completed 22 of 25 trials with RoboX and 15 with Codex. In a separate simulation study, Qwen3.8-Flash-Next gained 21.6 percentage points during training with RoboX and 8.5 with Claude Code.
- **Limitation.** The authors trained only in simulation. The five physical tasks tested a fixed model, and the controller had no force feedback for rapid corrections.

{% assign loop_diagram = page.figures[0] %}
{% include paper-figure.html figure=loop_diagram lang="en" %}

## Mechanism

### The arm went up. Where is the doll?

Two pink plates sit on a table. The instruction asks for the doll to go on the plate nearer the water cup. The model can choose the destination before the gripper closes. The decision to travel there has to wait. In [Fig. 2a](https://arxiv.org/pdf/2612.46910v1#page=4), the first grasp is shallow and the doll slips on the test lift. The diagram shows a deeper grasp as the correction. It illustrates the decision rule. The authors report the physical trials separately.

The **scaffold** is the software and guidance around the vision-language model (VLM). It keeps an ordered plan and a pointer to the current subgoal. Here the plan is to find the plate, grasp the doll, test the lift and place the doll. The model receives the instruction, synchronized images, camera calibration, measured arm state, tool descriptions and written guidance about checking physical outcomes. It chooses the targets and the next action. A fixed low-level controller tracks the commands. [§§3.1–3.2](https://arxiv.org/pdf/2612.46910v1#page=4)

### From a pixel to a grasp

Start with the head and wrist views in the diagram. The model marks the same point on the doll in both images. A calibrated camera turns one pixel into a ray in space. A point anywhere along the ray projects onto that pixel. If the height of a surface is known, `unproject_pixels` can intersect the ray with that plane. The top of a doll may be well above the table, so using the tabletop for that point would put the target too low.

With matching pixels from several views, `triangulate_batch` returns a 3D estimate and a check on the match. For each ray, measure the shortest distance from the estimated point to that ray. The tool reports the largest of those distances. A large gap prompts the model to check whether it picked the same feature twice. A small gap says the rays agree. Both pixels could still refer to the wrong part of the doll. [Table 2 and §3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

The model now proposes a continuous six-degree-of-freedom end-effector pose, specifying where to put the gripper and how to orient it. It can submit several candidates to `check_tcp_pose_reachable` without moving the arm. A reachable target gives the model a place to try. Near contact, the written guidance calls for smaller moves, using the wrist view to correct lateral alignment. If the fingers block the view, moving a free arm can bring its wrist camera around to the side to check height. [Fig. 2a](https://arxiv.org/pdf/2612.46910v1#page=4) · [Procedural skills](https://arxiv.org/pdf/2612.46910v1#page=5)

### What fits in one action call?

RoboX allows at most one `act_batch` per turn. That call can include several absolute or relative waypoints under one gripper command if the model can choose them all from what it already knows. The paper leaves the pose array format, coordinate frame and image resolution unspecified. The controller returns the measured arm state and a reason for stopping. A result of `converged` describes the motion. An unexpected gap between the commanded and measured poses can suggest an obstruction, which the model can investigate visually. The images come from a separate call to `observation_batch`. [§3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

After closure the model checks the gripper readings and the image, then tests whether the doll rises with the fingers. If the doll slips during the test lift, the model keeps the chosen plate in the plan and revises the grasp before attempting transport. Once a fresh view confirms that the doll moved with the gripper, the model can carry it to the chosen plate and release it. An independent judge scores the task as success or failure. A single attempt can include several local corrections. [§3.1](https://arxiv.org/pdf/2612.46910v1#page=4) · [Progressing](https://arxiv.org/pdf/2612.46910v1#page=5)

A similar test appears in [SEEK, where the coin itself prevented full closure](/paper/p/2611.33915/). SEEK saves the revised check as executable code for later layouts. RoboX supplies the test as written guidance and leaves each interpretation of the new image to the VLM.

### What does an attempt teach?

For RL the authors fix the scaffold and controller and update the VLM. They sample eight attempts from the same instruction and initial scene. Each failure earns zero. A success starts at one and may lose some credit for using many output tokens. The **advantage** of an attempt is its return minus the mean return of the eight. The authors keep that difference on its original scale. [§3.3, Eqs. 2–4](https://arxiv.org/pdf/2612.46910v1#page=6)

Suppose a deeper grasp saves one of eight attempts and that success earns the full point. The mean is 1/8. The successful attempt has advantage +7/8 and each failure has −1/8. If the last grasp also slips and every attempt fails, all eight advantages are zero. The model gets no policy gradient from that group. This worked example explains why a tool that helps a model succeed occasionally can also change what it learns. The training signal still cannot say which particular grasp adjustment made the difference.

The length penalty uses a reference output length for successful attempts on that task instance. Subtract the reference from the generated token count, divide by the reference and clip to the interval from zero to one. Multiply by the recent success rate and a coefficient below one that decays during training. A success at twice the reference length incurs the maximum penalty for that step and still earns more than a failure. With no positive reference the penalty is zero. Even eight successes can produce different returns. [RUA-R1 drops groups with identical raw task scores before applying its length penalties](/paper/p/2612.41437/).

A long attempt can fill the conversation with camera views. At 176,000 tokens in a 262,144-token window, the VLM summarizes verified progress, contact evidence, uncertainty and the remaining plan. Training rollouts retain the latest eight turns along with the summary, instruction, latest observation, tools and skills. The summary could preserve the chosen plate and flag the grasp as unconfirmed. [Eq. 1](https://arxiv.org/pdf/2612.46910v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.46910v1#page=7)

Each handoff starts a new training sequence with the context the model saw at execution. The summary receives a gradient where the model wrote it. Its copy in the next sequence is input and gets masked, as do tool results. Reasoning, chosen pixels and pose commands remain training targets. In [PodeRUA’s supervised bowl recovery](/paper/p/2612.45377/), the failed grasp turn stays visible but loses its training weight. In RoboX an early miss and a later recovery share the same final advantage.

Group Sequence Policy Optimization (GSPO) compares the current and rollout policies within each segment. It averages the log probability ratios over newly generated tokens and exponentiates. For the update it takes the smaller of two products with the advantage, one using this ratio and one clipping it to 1 ± 0.003. The Muon optimizer maximizes the mean across segments with a learning rate of 0.000003. A positive advantage favors the sampled decisions until clipping limits the incentive. [Eqs. 3–4](https://arxiv.org/pdf/2612.46910v1#page=6) · [Training settings](https://arxiv.org/pdf/2612.46910v1#page=7)

## Evidence

### Did the two policies start equally well?

The authors initialized Qwen3.8-Flash-Next twice from the same weights and used the same RL objective, group size and 300-turn limit. One run used RoboX and the other used Claude Code. Each of 20 updates sampled 11 LIBERO, 10 RoboTwin and 11 RoboLab tasks in simulation. Eight attempts per task give 256 episodes per step and 640 groups per run. The table uses the raw means over the first and last three steps. [§4.1](https://arxiv.org/pdf/2612.46910v1#page=7) · [Fig. 4a and Table 7](https://arxiv.org/pdf/2612.46910v1#page=10)

| Training scaffold | Steps 1–3 | Steps 18–20 | Gain | Groups with 0/8 successes over all 20 steps |
| --- | ---: | ---: | ---: | ---: |
| Claude Code | 23.8% | 32.3% | 8.5 points | 24.4% |
| RoboX | 32.4% | 54.0% | 21.6 points | 5.3% |

RoboX already led by 8.6 percentage points in the first three steps, so the final gap of 21.7 points includes a substantial early advantage. Subtracting the two gains gives 13.1 points of additional improvement during training. These windows contain training attempts. The first window already includes updates.

The mix of outcomes helps explain the difference. In the first 96 groups, all eight attempts failed in 30.2% of groups with Claude Code and 8.3% with RoboX. Across the full run, 75.0% and 92.3% respectively contained both successes and failures. That gives RoboX more opportunities to reinforce decisions from successful attempts. The study changes the entire scaffold, so the figures cannot isolate how much of the gain came from that extra signal. [Table 7](https://arxiv.org/pdf/2612.46910v1#page=10)

### How much changes before any training?

For the main simulation comparison, the authors matched initial states, sensor access, controller and budgets within each model. Each simulator contributed ten tasks with three scenes each. The first attempt in each scene determined success, and the four simulators had equal weight. Using up the 180 minutes or the turn allowance counted as a failure. GPT-6-Astra had 300 turns. On hardware the operator scored five trials per task, with randomized scaffold order and up to 300 tool rounds. [§4.1 and Table 3](https://arxiv.org/pdf/2612.46910v1#page=7) · [Real-robot trials](https://arxiv.org/pdf/2612.46910v1#page=8)

| GPT-6-Astra with fixed weights | Codex | RoboX |
| --- | ---: | ---: |
| Simulation · RoboDojo, RoboTwin, RoboLab and LIBERO, 120 episodes each | 75.8% | 90.0% |
| Physical dual-arm ARX X5 · five tasks, 25 trials each | 15/25 (60%) | 22/25 (88%) |

The largest gain came on the long dual-arm tasks. RoboDojo rose from 43.3% to 80.0%, while both systems scored 100% on LIBERO. On the ARX X5, RoboX finished all five trials each of Doll to plate, Wipe table and Cylinder to plate, four of Stack cylinder and three of Open drawer. The policy uses several camera views and measured arm state. The paper gives no camera models, exact mounting layout or count of slips and retries in the five doll trials. [§4.2.1](https://arxiv.org/pdf/2612.46910v1#page=8)

The result also depends on the model. With Qwen3.8-Max, success rose by a reported 3.3 points over Claude Code and mean output length rose from 142,900 to 151,800 tokens. Keeping the loop and replacing batched calls with individual calls cut average turns from 69 to 55 but also cut success from 44.2% to 25.8% across 120 episodes per condition. A shorter attempt can end in failure. [Table 3](https://arxiv.org/pdf/2612.46910v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.46910v1#page=9)

### When do two systems tie at 52%?

A separate zero-shot test paired Qwen3.8-Flash-Next with each scaffold on all 50 RoboTwin tasks, two seeds per task. With the same instructions and starting states, RoboX solved 52 of 100 episodes by turn 150 and uni-robot-agent solved 23. Scoring the same uni-robot-agent trajectories through turn 300 brings it to 52. RoboX still stops at 150. Only 37 episodes belong to both sets of successes. [Fig. 3 and Table 4](https://arxiv.org/pdf/2612.46910v1#page=8)

{% assign budgets = page.figures[1] %}
{% include paper-figure.html figure=budgets lang="en" %}

At those unequal caps, RoboX finished sooner in turns on 34 of the 37 shared successes. Across all 100 episodes, the authors counted 517,700 effective tokens per episode with RoboX and 1,479,300 with uni-robot-agent. This measure adds uncached input, including work repeated after handoffs, to generated output. Converting the difference into seconds would also require model serving times and robot motion times.

### Does training help on an unfamiliar kind of task?

The authors trained separately on 240 tasks for six steps. At each checkpoint they chose the most likely output at each decoding step and ran four held-out seeds per task. The 48 familiar-category tasks with new scenes or poses gave 192 episodes, on which RoboX rose from 51.0% to 55.7%. The 17 tasks in categories absent from training give another 68 episodes. RoboX rose from 36.8% to 44.1% and Claude Code from 27.9% to 30.9%. The authors report gains of 7.4 and 2.9 points from unrounded values. [Fig. 4b](https://arxiv.org/pdf/2612.46910v1#page=10) · [Fig. 5](https://arxiv.org/pdf/2612.46910v1#page=11)

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="en" %}

Precision assembly included tower stacking, coin insertion, hanging a mug and fitting a peg. The RoboX change from 18.8% to 43.8% corresponds to three successes becoming seven in 16 attempts. Across the whole set of 68, the net increase was five successes. Those four tasks therefore account for four of the five additional successes by my calculation. [§4.3.3](https://arxiv.org/pdf/2612.46910v1#page=11)

## Further Analysis

The test lift suggests a practical rule for batching motions. End the call at the first point where seeing the object slip would change the next command. [§3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

**Limitation (authors).** The real robot covered five tasks, ablations used Qwen models, and multi-turn latency and quasi-static control without force feedback limit responses to moving objects or compliant contact. [§5](https://arxiv.org/pdf/2612.46910v1#page=11)

**Proposed check.** On matched simulated doll placements with the same grasp disturbance, tools and turn budget, compare a mandatory image after the lift with an optional one and count empty transports, successful retries and groups with eight failures.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 팔이 목표 높이에 도달하는 동안 인형은 gripper에서 미끄러질 수 있다. 접시까지 가는 동작을 미리 실행해 버리면 빈손으로 정확한 위치에 도착한다.
- **기여.** RoboX에서는 vision-language model 하나가 픽셀을 고르고, 어떻게 잡을지 정하고, 실제로 무엇이 움직였는지 확인한다. 관측과 기하 계산, 도달 가능성 검사, 명령 실행은 다섯 가지 도구가 맡는다.
- **Novelty.** 새 관측이 있어야 다음 동작을 정할 수 있는 지점까지 여러 동작을 묶는다. 시도가 길어지면 실행 중에 대화 문맥을 넘긴 지점에서 reinforcement learning(RL)용 학습 시퀀스도 나눈다.
- **검증.** 실물 양팔 ARX X5에서 GPT-6-Astra가 25회 중 RoboX로 22회, Codex로 15회 성공했다. 별도의 시뮬레이션에서 Qwen3.8-Flash-Next를 학습하자 success rate가 RoboX에서 21.6%p, Claude Code에서 8.5%p 올랐다.
- **한계.** 저자들은 시뮬레이션에서만 RL을 진행했다. 실물 다섯 과제에서는 모델 가중치를 고정했고 빠른 보정에 쓸 force feedback은 없었다.

{% assign loop_diagram = page.figures[0] %}
{% include paper-figure.html figure=loop_diagram lang="ko" %}

## 작동 원리

### 팔은 올라갔다. 인형은 어디에 있을까?

탁자에 분홍색 접시 두 개가 놓여 있다. 물컵에 더 가까운 접시에 인형을 놓으라는 지시가 들어온다. 어느 접시로 갈지는 인형을 잡기 전에 정할 수 있다. 지금 그쪽으로 움직여도 되는지는 잡아 본 다음에야 안다. [Fig. 2a](https://arxiv.org/pdf/2612.46910v1#page=4)에서는 처음에 인형을 얕게 잡았다가 살짝 들어 보는 단계에서 놓친다. 그림은 다음에 더 깊이 잡도록 고치는 판단 과정을 보여 준다. 실물에서 몇 번 성공했는지는 따로 보고했다.

저자들은 vision-language model(VLM)이 로봇과 상호작용하도록 돕는 소프트웨어와 지침을 **scaffold**라고 부른다. 여기에는 순서대로 적은 하위 목표와 지금 어느 목표를 수행 중인지 가리키는 표시가 있다. 인형 사례에서는 접시 찾기, 인형 잡기, 시험 삼아 들어 보기(test lift), 접시에 놓기 순이다.

VLM은 지시와 함께 같은 시각에 찍은 여러 영상, 카메라 보정값, 실측 팔 상태, 도구 설명과 동작 결과를 확인하는 지침을 받는다. 모델이 영상에서 대상을 고르고 다음 동작을 정하면 고정된 하위 controller가 명령을 따라 팔을 움직인다. [§§3.1–3.2](https://arxiv.org/pdf/2612.46910v1#page=4)

### 픽셀에서 어떻게 잡을 위치를 구할까?

그림의 head camera와 wrist camera 영상에서 모델이 인형의 같은 지점을 하나씩 찍는다. 카메라 보정값을 쓰면 각 픽셀에 대응하는 공간의 광선을 구할 수 있다. 한 광선 위에 있는 점들은 카메라에서 멀리 있든 가까이 있든 같은 픽셀에 맺힌다. 표면 높이를 알면 `unproject_pixels`로 광선과 그 평면이 만나는 점을 구할 수 있다. 인형 윗면을 찍어 놓고 탁자 높이를 쓰면 인형 두께만큼 낮은 곳을 목표로 삼게 된다.

여러 영상에서 짝지은 픽셀을 `triangulate_batch`에 넘기면 3D 추정 위치와 함께 짝이 잘 맞는지 가늠할 수 있는 값이 나온다. 추정한 점에서 각 광선까지 최단거리를 구한 뒤 그중 가장 큰 값을 돌려준다. 값이 크면 모델은 두 영상에서 같은 부위를 골랐는지 다시 확인한다. 값이 작아도 두 영상에서 똑같이 엉뚱한 부위를 골랐을 가능성은 남는다. [Table 2와 §3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

이제 모델은 gripper가 갈 위치와 방향을 연속적인 6자유도 end-effector pose로 제안한다. 후보가 여럿이면 팔을 움직이기 전에 `check_tcp_pose_reachable`로 한꺼번에 도달 가능성을 검사할 수 있다. 팔이 닿는다는 것을 확인했으면 그 위치에서 실제로 잡히는지 시험할 차례다.

접촉에 가까워지면 한 번에 움직이는 거리를 줄이고 wrist camera로 좌우 정렬을 맞추라는 지침이 있다. 손가락에 가려 높이를 판단하기 어려우면, 양팔 중 비어 있는 팔을 움직여 그 손목에 달린 카메라로 옆에서 볼 수도 있다. [Fig. 2a](https://arxiv.org/pdf/2612.46910v1#page=4) · [Procedural skills](https://arxiv.org/pdf/2612.46910v1#page=5)

### 한 번의 호출로 어디까지 움직일까?

한 turn에서 동작을 실행하는 `act_batch`는 한 번까지 호출할 수 있다. 현재 정보만으로 정할 수 있고 하나의 gripper 명령을 유지한다면 여러 경유점을 절대 또는 상대 위치로 묶어 보낼 수 있다. 논문에는 pose 배열 형식, 기준 좌표계, 영상 해상도가 명시돼 있지 않다. 동작이 끝나면 controller가 실측 팔 상태와 종료 사유를 돌려준다. `converged`는 명령한 동작이 목표에 수렴했다는 뜻이다. 명령한 pose와 실제 멈춘 pose 사이에 예상 밖의 차이가 있으면 무언가에 가로막혔을 가능성이 있다. 모델은 `observation_batch`를 따로 호출해 새 영상을 받아 확인한다. [§3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

gripper를 닫은 뒤에는 측정값과 영상을 확인하고, 조금 들어 올려 인형도 따라오는지 본다. test lift에서 인형이 미끄러지면 골라 둔 접시는 계획에 남겨 두고, 옮기기에 앞서 인형을 잡는 자세를 고친다. 새 영상에서 인형이 함께 올라온 것을 확인하면 골라 둔 접시로 옮겨 놓을 수 있다. 전체 과제의 성패는 별도의 평가자가 판정한다. 한 번의 시도 안에서도 이렇게 여러 번 동작을 고칠 수 있다. [§3.1](https://arxiv.org/pdf/2612.46910v1#page=4) · [Progressing](https://arxiv.org/pdf/2612.46910v1#page=5)

[SEEK에서 동전 때문에 손가락이 끝까지 닫히지 않은 사례](/paper/p/2611.33915/)에도 같은 확인 방법이 등장한다. SEEK는 고친 판정 규칙을 다음 배치에서도 실행할 수 있도록 코드로 남긴다. RoboX에서는 test lift를 지침으로 알려 주고 매번 새 영상에서 무슨 일이 일어났는지 VLM이 판단한다.

### 한 번의 시도에서 무엇을 배울까?

RL 단계에서는 scaffold와 controller를 고정하고 VLM을 학습한다. 지시와 초기 장면을 같게 두고 여덟 번 시도한다. 실패한 시도의 보상은 0이다. 성공하면 1점에서 시작해 출력 token을 많이 썼을 때 일정 점수를 깎는다. 한 시도의 최종 보상에서 여덟 시도의 평균을 뺀 값이 **advantage**다. 여기서는 그 차이를 표준편차로 나누지 않고 그대로 쓴다. [§3.3, 식 2–4](https://arxiv.org/pdf/2612.46910v1#page=6)

예를 들어 여덟 번 중 한 번만 인형을 더 깊이 잡은 덕에 성공했고 감점 없이 1점을 받았다고 하자. 평균은 1/8이다. 성공한 시도의 advantage는 +7/8, 나머지 일곱 번은 각각 −1/8이다. 마지막 한 번까지 인형을 놓쳐 모두 실패했다고 바꿔 보자. 평균과 여덟 개의 advantage가 모두 0이므로 이 그룹에서는 policy gradient가 생기지 않는다.

가끔이라도 성공을 이끌어 내는 도구가 학습에도 영향을 줄 수 있는 이유다. 다만 이 계산으로는 성공한 시도 안에서 어느 순간에 자세를 고친 것이 결정적이었는지까지 알 수 없다.

길이에 따른 감점은 같은 과제 조건에서 성공했을 때의 기준 출력 길이로 정한다. 생성한 token 수에서 기준 길이를 빼고 기준 길이로 나눈 다음, 0보다 작으면 0, 1보다 크면 1로 자른다. 여기에 최근 성공률과 학습이 진행될수록 작아지는 1 미만의 계수를 곱한다. 기준 길이의 두 배를 쓴 성공은 그 단계에서 가능한 최대 감점을 받고도 실패보다 높은 점수를 얻는다. 양수인 기준 길이가 없으면 감점도 없다. 여덟 번 모두 성공해도 길이에 따라 점수가 달라질 수 있다. [RUA-R1은 길이 감점 전에 과제 원점수가 모두 같은 그룹을 제외한다](/paper/p/2612.41437/).

시도가 길어지면 여러 카메라 영상이 대화 문맥을 채운다. 학습용 rollout에서는 문맥 한도 262,144 token 중 176,000 token에 이르면 VLM이 확인을 마친 하위 목표, 접촉의 근거, 불확실한 점과 남은 계획을 요약한다. 이 요약과 함께 최근 여덟 turn, 지시, 최신 관측, 도구, 지침을 다음 문맥에 넘긴다. 예를 들어 접시는 이미 골랐지만 인형이 잡혔는지는 아직 확인해야 한다고 남길 수 있다. [식 1](https://arxiv.org/pdf/2612.46910v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.46910v1#page=7)

문맥을 넘기는 handoff가 일어날 때마다 학습 시퀀스도 새로 시작한다. 그래야 실행할 때 모델이 보고 선택한 문맥을 학습에서도 그대로 쓴다. 요약은 모델이 처음 작성한 곳에서 gradient를 받는다. 다음 시퀀스에 복사된 요약은 입력이므로 도구가 돌려준 결과와 마찬가지로 loss 계산에서 제외한다. 모델이 쓴 추론, 픽셀 선택, pose 명령은 학습 대상이다. [PodeRUA의 그릇 잡기 복구 사례](/paper/p/2612.45377/)에서는 지도학습 중 실패한 turn을 문맥에 남기면서 그 turn의 loss를 뺀다. RoboX에서는 초반에 놓친 동작과 나중에 만회한 동작이 같은 최종 advantage를 받는다.

Group Sequence Policy Optimization(GSPO)은 이렇게 나눈 각 구간에서 학습 중인 policy와 시도를 생성한 policy를 비교한다. 새로 생성한 token마다 두 policy가 그 token을 고를 확률의 비에 로그를 취한다. 이를 평균한 뒤 지수함수를 적용해 구간의 확률비를 구한다. 이 비를 그대로 쓴 값과 1 ± 0.003 범위로 자른 값에 각각 advantage를 곱해 더 작은 쪽을 택한다. 그 값을 구간별로 평균해 최대화한다. optimizer는 Muon, learning rate는 0.000003이다. advantage가 양수이면 선택했던 행동의 확률을 높이는 방향으로 학습하되, 비가 상한을 넘으면 더 높여도 이 항에서 얻는 이득이 없다. [식 3–4](https://arxiv.org/pdf/2612.46910v1#page=6) · [학습 설정](https://arxiv.org/pdf/2612.46910v1#page=7)

## 검증 결과

### 두 policy는 처음부터 똑같이 잘했을까?

Qwen3.8-Flash-Next의 같은 가중치에서 출발해 RL 목적함수와 그룹 크기, 300 turn 한도를 맞췄다. 한쪽은 RoboX, 다른 쪽은 Claude Code로 학습했다. 시뮬레이션에서 20번의 update마다 LIBERO 11개, RoboTwin 10개, RoboLab 11개 과제를 모두 사용했다. 과제당 여덟 번씩 시도하므로 한 단계에 256개 episode가 나오고, 전체 20단계를 합치면 각 조건에 640개 그룹이 생긴다. 아래 표는 처음과 마지막 세 단계씩의 원래 성공률을 평균한 값이다. [§4.1](https://arxiv.org/pdf/2612.46910v1#page=7) · [Fig. 4a와 Table 7](https://arxiv.org/pdf/2612.46910v1#page=10)

| 학습에 쓴 scaffold | 1–3단계 | 18–20단계 | 상승폭 | 20단계 전체에서 0/8 성공인 그룹 |
| --- | ---: | ---: | ---: | ---: |
| Claude Code | 23.8% | 32.3% | 8.5%p | 24.4% |
| RoboX | 32.4% | 54.0% | 21.6%p | 5.3% |

처음 세 단계에서 RoboX가 이미 8.6%p 앞섰으므로 마지막 세 단계의 격차 21.7%p에는 초반부터 벌어진 차이가 들어 있다. 두 방법의 상승폭을 빼 보면 학습 중 RoboX가 더 오른 폭은 13.1%p다. 여기서 평균을 낸 대상은 학습에 쓰인 시도들이다. 처음 세 단계에도 이미 가중치 갱신이 들어간다.

초반 96개 그룹 중 여덟 번 모두 실패한 비율은 Claude Code에서 30.2%, RoboX에서 8.3%였다. 학습 전체에서 한 그룹 안에 성공과 실패가 함께 있던 비율은 각각 75.0%와 92.3%다. RoboX 쪽에서 같은 장면의 실패와 견주어 성공한 시도의 행동을 강화할 기회가 더 많았다. 이 비교에서는 scaffold 전체가 바뀌므로 학습 신호가 늘어난 것만으로 상승폭 중 얼마를 설명할 수 있는지는 분리하기 어렵다. [Table 7](https://arxiv.org/pdf/2612.46910v1#page=10)

### 학습을 시작하기 전에도 효과가 있을까?

주요 시뮬레이션 비교에서는 같은 모델끼리 초기 상태, 센서 접근 범위, controller와 실행 한도를 맞췄다. 시뮬레이터마다 과제 10개에 장면을 세 개씩 두고 장면당 첫 시도로 성패를 판정했다. 네 시뮬레이터의 성공률은 같은 비중으로 평균했다. 180분이나 허용한 turn 수를 소진하면 실패로 셌다. GPT-6-Astra의 한도는 300 turn이었다. 실물에서는 두 scaffold를 쓰는 순서를 무작위로 정하고, 운영자가 과제당 다섯 번씩 채점했다. 한 번에 최대 300라운드까지 도구를 쓸 수 있었다. [§4.1과 Table 3](https://arxiv.org/pdf/2612.46910v1#page=7) · [실물 평가](https://arxiv.org/pdf/2612.46910v1#page=8)

| 가중치를 고정한 GPT-6-Astra | Codex | RoboX |
| --- | ---: | ---: |
| 시뮬레이션 · RoboDojo, RoboTwin, RoboLab, LIBERO에서 조건당 총 120개 episode | 75.8% | 90.0% |
| 실물 양팔 ARX X5 · 다섯 과제에서 조건당 총 25회 | 15/25 (60%) | 22/25 (88%) |

시뮬레이션에서 차이가 가장 크게 난 곳은 긴 양팔 작업이 있는 RoboDojo다. 성공률이 43.3%에서 80.0%로 올랐다. LIBERO에서는 양쪽 모두 100%였다. 실물 ARX X5에서 RoboX는 인형을 접시에 놓기, 탁자 닦기, 원기둥을 접시에 놓기에 각각 다섯 번 모두 성공했다. 원기둥 쌓기는 네 번, 서랍 열기는 세 번 성공했다. policy 입력은 여러 시점의 영상과 실측 팔 상태다. 카메라 기종과 정확한 장착 위치, 인형을 옮긴 다섯 번 중 몇 번 미끄러졌고 몇 번 다시 잡았는지는 논문에 나와 있지 않다. [§4.2.1](https://arxiv.org/pdf/2612.46910v1#page=8)

모델에 따라서도 결과가 다르다. Qwen3.8-Max에서는 Claude Code 대비 상승폭이 저자 계산으로 3.3%p였고, 평균 출력은 142,900 token에서 151,800 token으로 늘었다. 이번에는 RoboX의 실행 loop를 유지한 채 여러 요청을 묶는 기능을 빼고 하나씩 호출하게 했다. 조건마다 120개 episode에서 평균 turn 수는 69에서 55로 줄었지만 성공률도 44.2%에서 25.8%로 떨어졌다. 빨리 끝난 시도 중에는 실패도 있다. [Table 3](https://arxiv.org/pdf/2612.46910v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.46910v1#page=9)

### 두 방법이 모두 52%를 기록하는 조건은 무엇일까?

별도의 zero-shot 비교에서는 Qwen3.8-Flash-Next를 두 scaffold에 각각 연결해 RoboTwin 전체 50개 과제를 과제당 두 seed로 시험했다. 지시와 초기 상태가 같은 100개 episode에서 150 turn까지 RoboX는 52개, uni-robot-agent는 23개를 해결했다. 같은 uni-robot-agent 기록을 300 turn까지 채점하면 성공 수가 52개가 된다. 이때도 RoboX의 한도는 150 turn이다. 양쪽이 모두 해결한 episode는 37개다. [Fig. 3과 Table 4](https://arxiv.org/pdf/2612.46910v1#page=8)

{% assign budgets = page.figures[1] %}
{% include paper-figure.html figure=budgets lang="ko" %}

이처럼 한도를 다르게 둔 조건에서 공통 성공 37개 중 34개는 RoboX가 더 적은 turn으로 마쳤다. 전체 100개에서 episode당 평균 유효 token 수는 RoboX가 517,700개, uni-robot-agent가 1,479,300개였다. 캐시에서 재사용할 수 없는 입력에 생성한 출력을 더한 값으로, handoff 뒤 다시 계산한 입력도 들어간다. 이 차이를 실제 몇 초가 줄었는지로 환산하려면 모델 응답 시간과 팔이 움직인 시간도 알아야 한다.

### 처음 보는 종류의 과제에서도 학습 효과가 남을까?

저자들은 별도로 240개 과제에서 여섯 단계 학습했다. 각 checkpoint에서 다음 token을 고를 때마다 확률이 가장 높은 것을 택하고, 과제마다 학습에서 제외한 네 seed로 실행했다. 학습에서 본 범주에 속하지만 장면이나 물체의 pose가 달라진 48개 과제에서는 192개 episode를 평가했고 RoboX의 성공률이 51.0%에서 55.7%로 올랐다. 학습에 없던 범주에 속하는 과제는 17개로, 총 68개 episode다. RoboX는 36.8%에서 44.1%, Claude Code는 27.9%에서 30.9%로 올랐다. 저자들이 반올림하기 전 값으로 계산한 상승폭은 각각 7.4%p와 2.9%p다. [Fig. 4b](https://arxiv.org/pdf/2612.46910v1#page=10) · [Fig. 5](https://arxiv.org/pdf/2612.46910v1#page=11)

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="ko" %}

정밀 조립에는 탑 쌓기, 동전 넣기, 머그잔 걸기, 구멍에 핀 끼우기가 포함된다. 이 네 과제에서 RoboX의 성공률이 18.8%에서 43.8%로 오른 것을 횟수로 바꾸면 16번 중 3회에서 7회가 된다. 전체 68번에서 성공 횟수의 순증가는 5회다. 필자의 계산으로는 늘어난 성공 5회 중 4회가 이 정밀 조립 과제에서 나왔다. [§4.3.3](https://arxiv.org/pdf/2612.46910v1#page=11)

## 추가 분석

test lift 사례에서 여러 동작을 묶을 때 쓸 수 있는 기준을 하나 얻을 수 있다. 물체가 미끄러진 것을 보면 다음 명령을 바꿀 첫 지점에서 호출을 끝내면 된다. [§3.2](https://arxiv.org/pdf/2612.46910v1#page=5)

**한계(저자).** 실물 시험은 다섯 과제, ablation은 Qwen 계열에 한정되며, 여러 turn을 거치는 데 걸리는 시간과 force feedback 없는 준정적 제어 때문에 움직이는 물체나 접촉에 유연하게 대응하기 어렵다. [§5](https://arxiv.org/pdf/2612.46910v1#page=11)

**확인 제안.** 시뮬레이션에서 인형 배치, 잡을 때 가하는 교란, 도구와 turn 한도를 맞춘 뒤 test lift 직후 영상을 반드시 받는 조건과 선택해서 받는 조건에서 빈손으로 옮긴 횟수, 다시 잡은 뒤 성공한 횟수, 여덟 번 모두 실패한 그룹 수를 비교해 볼 수 있다.
