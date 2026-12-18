---
layout: paper-brief
nav_exclude: true
section: paper
title: "CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks"
description: "When should an agent split a skill? CoGrow retrains stalled controllers and revises the skill tree. On six Minecraft tasks, success rose from 56.8% to 67.7%."
paper_id: "arxiv:2612.18192"
permalink: /paper/p/2612.18192/
comment_id: paper-2612.18192
date: '2026-12-14'
last_modified_at: 2026-12-18
published_on: '2026-12-11'
language: en
comments: true
authors: ["Kaichen He", "Siyuan Cao", "Zihao Wang", "Yitao Liang", "Zilong Zheng", "Yiwu Zhong"]
affiliations: ["School of Intelligence Science and Technology, State Key Laboratory of General AI, Peking University", "Beijing Institute for General Artificial Intelligence"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18192v1
aliases: ["CoGrow"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18192v1
summary: "CoGrow gives a struggling controller practice where it fails, then revises the skill tree if progress stalls. On six Minecraft tasks, adding controller training to tree revision raised mean success from 56.8% to 67.7%."
summary_ko: "CoGrow는 controller가 자주 실패하는 단계부터 다시 연습시키고, 실력이 더 늘지 않으면 skill을 나누는 방식까지 바꾼다. Minecraft 여섯 과제에서 skill tree를 수정하면서 controller도 학습시키자 평균 success rate가 56.8%에서 67.7%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.agentic-robotics, topic.embodied-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.policy, artifact.controller, artifact.training-recipe, system.hierarchical-policy, agent.subgoal-planning, agent.replanning, scenario.long-horizon, scenario.multi-stage, goal.success-improvement]
featured_tags: [system.hierarchical-policy, agent.subgoal-planning, learning.online-rl, scenario.long-horizon, metric.simulation-success-rate]
conditions:
  - label: "CoGrow planner · fixed vision-language model proposes executable trees between learning phases"
    source: "§§3.2–3.4, Fig. 2, Algorithm 1 and Appendices C.1–C.6 and E"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, role.router, agent.episodic-memory, action.discrete-skill, modality.language, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials]
  - label: "Full Craftax · four native achievements · CoGrow from scratch with a shared first layer"
    source: "Table 2, Fig. 3, Tables 6, 10–11 and 13, Appendices B.2, C.5–C.6 and D.2"
    tags: [methodrole.proposed-method, role.controller, role.critic, backbone.mlp, learning.online-rl, execution.closed-loop, evalenv.simulation, object.partial-observability, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, exposure.held-out, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, repro.hyperparameters, repro.seeds]
  - label: "Full Craftax · PPO-RNN with the same symbolic observations and independent tests"
    source: "Tables 2 and 11, Appendix D.2"
    tags: [methodrole.baseline, backbone.rnn, learning.online-rl, evalenv.simulation, exposure.held-out, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Full Craftax · one fixed skill or the SCALAR skill sequence with trainable policies and reward updates"
    source: "Tables 2, 11 and 13, Fig. 6, Appendices D.2 and D.5"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, exposure.held-out, probe.matched-baseline, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Minecraft 1.16.5 · 30 item goals · STEVE-1 controllers adapted with PPO and fixed GUI scripts"
    source: "Table 1, Appendices B.1, C.6, D.1, F and G, Tables 10, 14 and 15"
    tags: [methodrole.proposed-method, role.controller, lineage.pretrained, trainstage.fine-tuning, learning.online-rl, backbone.cnn, backbone.transformer, modality.language, execution.closed-loop, inference.stochastic, agent.tool-use, evalenv.simulation, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Minecraft · MineEvolve and other planners with the shared STEVE-1 and GUI interface"
    source: "Tables 1, 8 and 15, Appendices B.1 and D.1"
    tags: [methodrole.baseline, evalenv.simulation, modality.language, exposure.held-out, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "Minecraft · Point, Chain, Python Code and CoGrow on six tasks with matched controller training"
    source: "Table 4, Table 9 and Appendix D.1"
    tags: [methodrole.ablation, learning.online-rl, evalenv.simulation, probe.controlled-ablation, exposure.held-out, protocol.closed-loop-rollout, statistics.standard-deviation, metric.success-rate]
  - label: "Minecraft · CoGrow with tree edits and frozen STEVE-1 controllers on 30 tasks and the six-task subset"
    source: "Tables 1, 4, 9 and 15, Appendices C.4, D.1 and D.5"
    tags: [methodrole.ablation, ablation.frozen-policy, evalenv.simulation, probe.controlled-ablation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Language Table · CoGrow uses privileged geometry in four block-pushing tasks at 10 Hz"
    source: "Appendices B.3 and D.3, Table 12 and Fig. 7"
    tags: [methodrole.proposed-method, role.controller, learning.online-rl, execution.closed-loop, evalenv.simulation, scenario.tabletop, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [origin.privileged, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Language Table · fixed-specification PPO and SAC on the same four state-based tasks"
    source: "Appendix D.3, Table 12 and Fig. 7"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, scenario.tabletop, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [origin.privileged, origin.simulated, use.policy-input]
  - label: "RoboCasa · CoGrow with privileged state · smoothed training success across nine tasks, seed 0"
    source: "§4.3, Table 3, Fig. 8 and Appendices B.4 and D.4"
    tags: [methodrole.proposed-method, role.controller, learning.online-rl, execution.closed-loop, traincoverage.single-task-training, evalenv.simulation, evalcoverage.multi-task-evaluation, object.articulated-object, task.reaching, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, repro.environment-spec, repro.seeds]
    sensors:
      - [origin.privileged, origin.simulated, use.policy-input]
  - label: "RoboCasa · PPO with fixed shaping and native-reward PPO or PQN-AC · training curves"
    source: "Table 3, Fig. 8 and Appendices B.4 and D.4"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, object.articulated-object, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [origin.privileged, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.18192/images/cogrow-loop.png
    alt:
      en: "A planner issues skills to a controller. A second loop trains the controller and edits the tree, shown splitting mug storage into grasping and placing."
      ko: "Planner가 controller에 skill을 전달하는 실행 과정과 controller 학습 및 tree 수정 과정. 컵 넣기를 잡기와 선반에 놓기로 나눈 예시가 오른쪽에 있다."
    caption:
      en: "Follow the blue arrows for one execution and the orange arrows for learning between runs. In the mug illustration the planner keeps the cabinet step and splits only the following skill."
      ko: "파란 화살표는 한 번의 실행, 주황 화살표는 실행 사이의 학습을 나타낸다. 오른쪽 예시에서는 수납장 열기를 유지하고 그 뒤의 skill만 둘로 나눈다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.18192v1#page=5
  - image: /paper/p/2612.18192/images/collect-diamond.png
    alt:
      en: "CollectDiamond training curve with four revisions and a tree that separates gathering from forging and branches by mining route."
      ko: "CollectDiamond 학습 곡선의 네 수정 시점과 재료 수집과 곡괭이 제작을 분리하고 채굴 경로를 나눈 skill tree."
    caption:
      en: "Match each letter on the curve to a node below. Success first rises after B. The supply check at D initially coincides with a dip, even though the lower branch reuses two existing skills."
      ko: "위 곡선의 문자를 아래 node와 짝지어 보자. B가 지나서야 첫 성공이 나타난다. 기존 skill 두 개를 재사용한 지하 경로도 D에서 보급품 확인을 추가한 직후에는 success rate가 떨어진다."
    locator: "Fig. 3 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.18192v1#page=10
  - image: /paper/p/2612.18192/images/robocasa.png
    alt:
      en: "Nine panels of smoothed training success against environment steps compare CoGrow, PPO with fixed shaping, native PPO and PQN-AC in RoboCasa."
      ko: "RoboCasa 아홉 과제에서 environment step에 따른 CoGrow, PPO+prior, PPO native, PQN-AC의 평활한 training success rate."
    caption:
      en: "Compare blue and orange in the middle row. Both policies learn to close the drawer by 800,000 steps. Opening it takes longer, and only the blue curve rises steadily near the end. Table 3 takes the last point of each curve."
      ko: "가운데 줄의 파란색과 주황색을 비교하면 서랍 닫기는 두 방법 모두 80만 step 안에 익힌다. 열기에서는 뒤늦게 파란 곡선만 꾸준히 올라간다. Table 3에는 각 곡선의 마지막 값을 썼다."
    locator: "Fig. 8 · PDF p. 32"
    source: https://arxiv.org/pdf/2612.18192v1#page=32
---

## At a Glance

- **Problem.** An agent can gather enough iron and still fail to make a pickaxe. A single skill for the whole job gives it little practice at the point where it gets stuck.
- **Contribution.** CoGrow finds that point in full runs, trains the controller there and revisits the skill boundaries when learning stalls.
- **Novelty.** A fixed vision-language model can divide a skill into successive steps or alternative routes. The revised controllers get practice before the two versions compete on complete tasks.
- **Evidence.** On six Minecraft tasks, both versions could edit the tree. Adding controller training raised average success from 56.8% to 67.7%, with 32 test episodes per task.
- **Limitation.** The robotics experiments used simulator state. The 72.36% RoboCasa result is a smoothed training statistic from one seed.

{% assign loop_figure = page.figures[0] %}{% include paper-figure.html figure=loop_figure lang="en" %}

## Mechanism

### Why the agent needs a save point after gathering iron

In Full Craftax, the agent has to collect a diamond in a procedurally generated world. Early in training it manages to collect iron, yet it never brings back a diamond. Where should the next practice run begin? Resetting the world puts the agent back at the start of a long search. Saving a state with materials already in hand gives it repeated chances to learn what to do with them. The difficulty is deciding which states to save as the agent improves. [§4.5](https://arxiv.org/pdf/2612.18192v1#page=11) · [Appendix C.3](https://arxiv.org/pdf/2612.18192v1#page=22)

CoGrow gives a frozen planner the goal, available observations and actions, tools, interaction limits and the environment’s success rule. The authors use gpt-6.1-sol for Full Craftax and gpt-5.6-sol for Minecraft. The planner returns an executable tree in JSON, initially with one broad skill. Each leaf names an objective, a controller, a time limit and two separate tests of progress. A **completion predicate** tells the executor when to hand control to the next skill. A **local reward** gives the controller feedback while it practices. Craftax itself records whether the diamond was collected. A new reward can encourage crafting without making a pickaxe count as a diamond. [Algorithm 1 and Appendix C.1](https://arxiv.org/pdf/2612.18192v1#page=21) · [Planner settings](https://arxiv.org/pdf/2612.18192v1#page=25) · [Planner prompts](https://arxiv.org/pdf/2612.18192v1#page=35)

On entry the executor checks the predicate. If the objective already holds, the leaf finishes immediately. Otherwise its controller acts, reads the new observation and continues until completion, failure or timeout. The log includes the entry context, actions, reason for stopping and state left to the next skill. Only visits that required action enter the controller’s success rate and practice buffer. A string of automatic completions could otherwise make an untrained controller look reliable. Even a high local success rate warrants scrutiny if the next skill repeatedly fails from the states it receives. [Appendices C.1–C.3](https://arxiv.org/pdf/2612.18192v1#page=22)

### What changes between attempts

The planner identifies a bottleneck from these logs, learning curves and earlier revisions. In Full Craftax, the buffer holds the latest valid entry for each of 1,024 parallel environments. A change in training focus clears it. Until a new entry is available, practice starts from the beginning of the task. Otherwise CoGrow samples a valid slot uniformly, restores the environment and runs the **current** policy to generate a fresh trajectory. Online proximal policy optimization (PPO) uses the local reward to favor actions with positive estimated advantage and reduce the probability of those with negative advantage. Clipping limits the incentive for a large change in the action probability ratio. About 90% of learning transitions go to local practice and 10% to fresh runs from the task start. These runs show how upstream changes alter the situations the next controller encounters. [§3.3](https://arxiv.org/pdf/2612.18192v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.18192v1#page=24) · [Entry states](https://arxiv.org/pdf/2612.18192v1#page=25)

In Craftax each step supplies a symbolic view of the local world, inventory, equipment and status, plus offsets to observable resources and entities within radius 30. The actor chooses one of 43 actions, including crafting an iron pickaxe. A separate critic estimates one value. Each network has three 512-unit tanh layers. Within each network, all skills share the first layer and the active skill selects the later layers and output. Training starts from random weights without demonstrations. Each initial PPO batch spans 1,024 environments × 64 steps, with four optimization epochs, eight minibatches per epoch and a clip parameter of 0.2. [Table 6](https://arxiv.org/pdf/2612.18192v1#page=19) · [Appendix C.6](https://arxiv.org/pdf/2612.18192v1#page=24) · [Table 10](https://arxiv.org/pdf/2612.18192v1#page=29)

For the block-based procedure, persistent failures prompt a structural review after **2 + 2d** complete blocks without a new best mean local success rate. The root and its direct children have depth d = 0. One level deeper, patience rises from two blocks to four. A tie leaves the counter running. One Craftax block spans 9,961,472 transitions. The planner can keep the leaf, sequence its parts with **SeqAnd**, or select among alternatives with **XOR**. Before a proposed XOR gets training time, its selector must route every observed entry and send at least 32 to each branch. [Appendix C.4](https://arxiv.org/pdf/2612.18192v1#page=22) · [Eq. 8](https://arxiv.org/pdf/2612.18192v1#page=23) · [Craftax settings](https://arxiv.org/pdf/2612.18192v1#page=24)

CoGrow saves the current tree, weights and optimizer state. New skills can inherit compatible parent weights. The candidate trains its affected controllers, including the shared layer in Craftax. Then both versions freeze and run from the same 256 fresh initial states under the same step limit. **A tie here promotes the candidate**, even if both versions finish zero tasks. That rule permits revisions before the first diamond. A lower mean restores the incumbent. The planner retains evidence from either decision, and the interactions spent on a rejected change still count. The [tool-storage example in ReSkill](/paper/p/2611.10510/) shows a related whole-task check after a local code edit. CoGrow evaluates the revised procedure together with the weights learned for it. [Appendix C.5, Eqs. 9–10](https://arxiv.org/pdf/2612.18192v1#page=23)

### Four changes on the way to a diamond

1. **A divided the job into three stages.** The agent made stone tools, prepared an iron pickaxe and then tried to mine a diamond. SeqAnd records which children have finished. Spending a resource later does not reopen the completed gathering step.
2. **B exposed the failed handoff.** The agent often had enough iron yet failed to craft the pickaxe. Splitting material collection from forging let the forging controller practice from states in which the agent already had the materials. The first complete success came after this split.
3. **C changed the mining route at 518 million frames.** At entry, XOR selected mining on the current floor if a diamond was available there, or the dungeon route otherwise. It held that choice for the invocation while the selected controller kept reading fresh observations.
4. **D changed the conditions for descent.** The agent sometimes arrived short of supplies or crossed the same ladder repeatedly. A new preparation step checked health and supplies and ensured the agent had four torches. The existing descent and underground search skills ran afterward. Success initially fell and then recovered. Only the native CollectDiamond achievement earned a successful episode. [Fig. 3](https://arxiv.org/pdf/2612.18192v1#page=10) · [§4.5](https://arxiv.org/pdf/2612.18192v1#page=11) · [Execution rules](https://arxiv.org/pdf/2612.18192v1#page=21)

{% assign diamond_figure = page.figures[1] %}{% include paper-figure.html figure=diamond_figure lang="en" %}

## Evidence

### What changed when the controllers learned?

Minecraft uses a different starting point. In MineStudio, the same pretrained STEVE-1 controller receives a 128 × 128 first-person RGB image and a short text instruction. Fixed scripts handle inventory and crafting. Both kinds of action consume the episode budget. Methods share the initial conditions, controller initialization and per-task development budgets. They have one initial planner request and up to two revisions, with one extra revision for Lantern. At test time the developed agents run on separate environment seeds without high-level model calls. The goal item must appear in the inventory. [Appendix C.6](https://arxiv.org/pdf/2612.18192v1#page=25) · [Appendix D.1](https://arxiv.org/pdf/2612.18192v1#page=27)

| Simulation and sample per method | What varies | Mean success |
| --- | --- | --- |
| Minecraft, 30 tasks × 32 matched test starts | MineEvolve, CoGrow with frozen controllers, full CoGrow | 53.6%, 52.8%, **58.6%**. A 5.0 percentage point gain over MineEvolve. [Table 1](https://arxiv.org/pdf/2612.18192v1#page=7) |
| Minecraft, six of those tasks × 32 starts | Single skill, revisable sequence, Python selector, tree. All train controllers. | 4.2%, 53.6%, 55.7%, **67.7%**. [Table 4](https://arxiv.org/pdf/2612.18192v1#page=10) |
| Same six tasks × 32 starts | Keep tree revision enabled and turn controller updates off or on | 56.8% → **67.7%** (+10.9 points). [Table 9](https://arxiv.org/pdf/2612.18192v1#page=28) |
| Full Craftax, four goals × three training seeds × 1,024 independent episodes | Single fixed skill, SCALAR skill sequence, PPO-RNN, CoGrow | 14.40%, 15.13%, 22.68%, **40.13%**. [Table 2](https://arxiv.org/pdf/2612.18192v1#page=8) |

The six-task comparison holds the revision rules fixed, but training a controller changes the failures the planner sees and can lead to a different final tree. The 10.9 points measure that whole feedback process. On Jukebox, success rose from 43.8% to 65.6% with training. On Bucket both versions reached 84.4%. Across all ten Hard tasks the ordering even changes against the strongest baseline, with MineEvolve at 31.9% and full CoGrow at 28.1%. [Table 4](https://arxiv.org/pdf/2612.18192v1#page=10) · [Appendix D.5](https://arxiv.org/pdf/2612.18192v1#page=33) · [Table 15](https://arxiv.org/pdf/2612.18192v1#page=37)

The Craftax control with a prescribed SCALAR sequence already trains skills from saved entry states and can adjust rewards. CoGrow can also change boundaries and routing. For CollectDiamond the two methods reached 12.01% and 24.35%. Within 800 million development transitions per run, a separate set of 256 development episodes per checkpoint determined which checkpoint to test, with the earlier checkpoint winning ties. Only the subsequent independent episodes enter Table 2. Averaging the three seeds first and then the four goals gives each goal equal weight. [Appendix D.2](https://arxiv.org/pdf/2612.18192v1#page=29) · [Table 11](https://arxiv.org/pdf/2612.18192v1#page=30) · [Table 13](https://arxiv.org/pdf/2612.18192v1#page=34)

### Two robot simulations, two ways to count success

| Simulator and policy interface | Comparison and denominator | Result |
| --- | --- | --- |
| Language Table, 31 state features, planar pushes at 10 Hz, up to 200 actions | Fixed PPO vs. CoGrow at 9.961 million steps. Three seeds × 64 fresh episodes per task and method. | BlockToReloc **2.60% → 6.77%** (+4.17 points). SeparateBlocks **85.42% → 81.77%** (−3.65 points). [Table 12](https://arxiv.org/pdf/2612.18192v1#page=30) |
| RoboCasa, 88 simulator features plus a skill index selecting the policy head, 12 continuous action dimensions | Native PPO, PPO with fixed shaping, CoGrow. Equal mean of nine final smoothed training rates on layout/style (1, 1), seed 0. | 9.70%, 59.62%, **72.36%**. A 12.74 point gain over fixed shaping. [Table 3](https://arxiv.org/pdf/2612.18192v1#page=9) · [Appendix D.4](https://arxiv.org/pdf/2612.18192v1#page=32) |

Language Table supplies block poses and target geometry directly. The end effector pushes without a gripper command. Allowing up to three skills can separate approach, alignment and pushing, yet CoGrow’s three wins all stayed below 7% success. Both robot experiments bypass camera-based perception, and the paper reports no physical robot trials or tactile feedback. [Appendices B.3–B.4](https://arxiv.org/pdf/2612.18192v1#page=20) · [Appendix D.3](https://arxiv.org/pdf/2612.18192v1#page=31)

In RoboCasa each task has its own policy. For every 8,192 steps the authors divide successful training episodes by episodes ending in that interval. They smooth the series with an exponential moving average with a 32,768-step half-life. Four microwave tasks and CloseDrawer run for 800,000 steps, the remaining four for one million. The final points separate two tasks with the same drawer. Fixed shaping and CoGrow ended at 99.65% and 99.35% on CloseDrawer, but 0.00% and 24.14% on OpenDrawer. CoGrow reached just 14.73% on TurnOffStove. The paper gives no independent test count for these curves. [Fig. 8 and Appendix D.4](https://arxiv.org/pdf/2612.18192v1#page=32)

{% assign kitchen_figure = page.figures[2] %}{% include paper-figure.html figure=kitchen_figure lang="en" %}

## Further Analysis

For long tasks, the design worth borrowing is to save the state at each handoff and ask whether the next controller can use it.

**Limitation (my reading).** The authors describe splitting drawer closure into reaching, contacting the handle and pushing, yet fixed shaping already reached 99.65% on that task. The final training rates leave open whether that split helps on unfamiliar drawers. [§4.3 and Table 3](https://arxiv.org/pdf/2612.18192v1#page=9)

**Proposed check.** Train a single skill and the three-stage version with matched rewards and interaction budgets, then freeze both and measure contact failures and full closure on the same held-out layouts.

### Related Papers

- [How PhaseDiag isolates failures by restarting at a task stage](/paper/p/2612.08042/)
- [How PACE directs replay toward forgotten task stages](/paper/p/2612.14682/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 철을 충분히 모으고도 곡괭이를 만들지 못할 수 있다. 전체 과제를 한 skill로 묶으면 정작 막히는 지점에서 연습할 기회가 적다.
- **기여.** CoGrow는 과제를 처음부터 실행해 어디서 막히는지 찾는다. 해당 controller를 집중적으로 학습시킨 뒤 진전이 없으면 skill의 경계를 다시 정한다.
- **Novelty.** 가중치를 고정한 vision-language model이 한 skill을 순서대로 실행할 단계나 상황에 따라 선택할 경로로 나눈다. 새 controller에 연습 기회를 준 뒤 기존 절차와 수정한 절차로 각각 전체 과제를 수행해 본다.
- **검증.** Minecraft 여섯 과제에서 두 조건 모두 tree 수정을 허용했다. Controller 학습을 추가하자 과제당 32회 평가한 평균 success rate가 56.8%에서 67.7%로 올랐다.
- **한계.** 로봇 실험은 simulator가 제공하는 상태를 입력으로 썼다. RoboCasa의 72.36%는 단일 seed에서 훈련 중 success rate를 평활한 결과다.

{% assign loop_figure = page.figures[0] %}{% include paper-figure.html figure=loop_figure lang="ko" %}

## 작동 원리

### 철을 모은 직후의 상태를 왜 저장할까?

Full Craftax의 CollectDiamond 과제에서는 매번 새로 생성되는 세계를 돌아다니며 다이아몬드를 하나 얻어야 한다. 학습 초반에 agent는 철을 모으는 법까지 익혔지만 다이아몬드를 얻는 데는 한 번도 성공하지 못했다. 다음 연습은 어디서 시작하는 게 좋을까? 세계를 초기화하면 재료를 찾아 돌아다녀야 한다. 반면 재료를 이미 손에 넣은 순간을 저장해 두면 그 재료로 무엇을 해야 하는지 여러 번 연습할 수 있다. 문제는 agent의 능력이 달라질 때마다 어느 시점을 저장해야 유용할지도 달라진다는 점이다. [§4.5](https://arxiv.org/pdf/2612.18192v1#page=11) · [Appendix C.3](https://arxiv.org/pdf/2612.18192v1#page=22)

CoGrow의 planner는 과제 목표, 관측 가능한 정보와 행동, 사용할 수 있는 도구, 허용된 실행 횟수, 환경이 정한 성공 조건을 받는다. 저자들은 Full Craftax에서 gpt-6.1-sol을, Minecraft에서 gpt-5.6-sol을 썼다. 가중치가 고정된 모델이 이 정보로 실행 가능한 tree를 JSON 형식으로 작성한다. 처음에는 전체 과제를 하나의 skill로 둔다. 실제 동작을 맡는 말단 node인 leaf에는 목표와 controller, 시간 한도, 진척도를 판단하는 두 가지 기준이 있다. **Completion predicate**는 다음 skill에 제어권을 넘길 시점을 결정하는 조건이다. **Local reward**는 지금 맡은 동작을 배우는 동안 controller에 주는 보상이다. 곡괭이를 만들었을 때 보상을 줘도 전체 과제의 성공은 Craftax에서 실제로 다이아몬드를 얻었을 때만 인정한다. [Algorithm 1과 Appendix C.1](https://arxiv.org/pdf/2612.18192v1#page=21) · [Planner 설정](https://arxiv.org/pdf/2612.18192v1#page=25) · [Planner prompt](https://arxiv.org/pdf/2612.18192v1#page=35)

실행기는 leaf에 들어오자마자 완료 조건부터 확인한다. 앞 단계에서 이미 목표를 달성했다면 곧바로 다음 단계로 넘어간다. 동작이 필요하면 controller가 행동한 뒤 새 관측을 읽는다. 완료하거나 실패하거나 제한 시간에 도달할 때까지 반복한다. 실행기는 진입 상태, 실제 행동, 종료 이유와 다음 skill에 넘긴 상태를 기록한다. 직접 행동할 필요가 있었던 경우만 해당 controller의 success rate를 구하는 분모와 연습용 buffer에 넣는다. 이미 끝난 일을 건너뛴 횟수까지 성공으로 세면 아직 서툰 controller도 잘하는 것처럼 보이기 때문이다. 반대로 한 단계의 success rate가 높더라도 그 단계가 넘겨준 상태에서 다음 controller가 번번이 실패하면 두 단계의 경계부터 살펴볼 만하다. [Appendices C.1–C.3](https://arxiv.org/pdf/2612.18192v1#page=22)

### 재시도할 때 무엇이 바뀔까?

Planner는 실행 기록과 학습 곡선, 과거의 수정 이력을 함께 보고 병목을 고른다. Full Craftax에서는 병렬로 실행하는 환경 1,024개마다 가장 최근에 저장한 유효한 진입 상태를 하나씩 둔다. 학습할 단계가 바뀌면 buffer를 비운다. 새로 저장한 상태가 없을 때는 과제의 처음부터 연습한다. 진입 상태가 쌓이면 그중 하나를 같은 확률로 뽑아 환경을 복원한 뒤 **현재 policy로 새 trajectory를 수집한다**. Online proximal policy optimization(PPO)은 local reward를 바탕으로 예상보다 좋은 결과를 낸 행동의 선택 확률은 높이고 나쁜 결과를 낸 행동의 선택 확률은 낮추는 방향으로 학습한다. 이때 clipping으로 업데이트 전후의 행동 확률 비율을 크게 바꿀 유인을 줄인다. 학습용 transition의 약 90%는 이처럼 특정 단계부터 시작하는 연습에 쓰고 10%는 과제를 처음부터 실행하는 데 쓴다. 앞 단계가 달라지면서 다음 controller가 어떤 상황을 새로 마주하게 됐는지 이때 확인한다. [§3.3](https://arxiv.org/pdf/2612.18192v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.18192v1#page=24) · [진입 상태 저장](https://arxiv.org/pdf/2612.18192v1#page=25)

Craftax의 policy는 매 step마다 주변 지형, 소지품, 장비와 현재 상태를 기호로 표현한 벡터를 받는다. 반경 30 안에서 관측 가능한 자원과 개체의 상대 위치도 입력에 포함한다. Actor는 철 곡괭이 제작을 포함한 43개 행동 중 하나를 고르고, 별도의 critic은 현재 상태의 가치를 하나의 수로 추정한다. 두 네트워크 모두 폭 512의 tanh 은닉층이 세 개다. 각 네트워크 안에서 첫 층은 모든 skill이 공유하고 이후 두 층과 출력층은 현재 skill에 따라 선택한다. 시연 없이 무작위 가중치에서 출발한다. 논문의 초기 PPO 설정은 1,024개 환경에서 64 step씩 수집한 한 batch를 8개 minibatch로 나눠 4 epoch 학습하며 clip parameter는 0.2다. [Table 6](https://arxiv.org/pdf/2612.18192v1#page=19) · [Appendix C.6](https://arxiv.org/pdf/2612.18192v1#page=24) · [Table 10](https://arxiv.org/pdf/2612.18192v1#page=29)

학습을 block 단위로 검토할 때는 병목에서 실패가 이어지고 **2 + 2d개 block** 동안 해당 skill의 평균 success rate가 최고 기록을 넘지 못하면 구조를 재검토한다. 분할 전 root와 root 바로 아래의 자식은 깊이 d를 0으로 둔다. 한 단계 더 깊어지면 기다리는 기간은 2개에서 4개 block으로 늘어난다. 기존 최고 기록과 동률이면 기다린 횟수를 초기화하지 않는다. Full Craftax에서 한 block은 9,961,472 transition이다. Planner는 현재 skill을 유지하거나, 앞 단계가 끝나야 뒤 단계를 실행하는 **SeqAnd**로 나누거나, 상황에 맞는 경로 하나를 택하는 **XOR**를 만들 수 있다. XOR를 새로 제안하면 저장된 모든 진입 사례에서 경로가 정해지고 각 경로에 적어도 32개 사례가 배정돼야 학습으로 넘어간다. [Appendix C.4](https://arxiv.org/pdf/2612.18192v1#page=22) · [Eq. 8](https://arxiv.org/pdf/2612.18192v1#page=23) · [Craftax 설정](https://arxiv.org/pdf/2612.18192v1#page=24)

우선 기존 tree와 가중치, optimizer 상태를 보관한다. 새 skill은 구조가 맞으면 부모의 가중치를 물려받는다. 후보 tree에서는 수정의 영향을 받는 controller를 학습시킨다. Craftax에서는 이때 공유하는 첫 층도 갱신한다. 이어서 두 버전 모두 학습을 멈추고 새로 뽑은 같은 초기 상태 256개에서 같은 step 한도로 전체 과제를 실행한다. **이 비교에서는 동률이어도 수정안을 채택한다.** 양쪽 모두 성공이 0회여도 가능하다. 그래서 첫 다이아몬드를 얻기 전에도 절차를 바꿀 수 있다. 평균이 떨어지면 기존 버전으로 돌아간다. 채택 여부와 근거는 모두 planner의 기억에 남고, 기각한 후보에 쓴 interaction도 예산에서 차감한다. [ReSkill의 공구 정리 사례](/paper/p/2611.10510/)에서도 일부 코드를 바꾼 뒤 전체 과제를 다시 평가한다. CoGrow에서 이 평가의 대상은 수정한 절차와 그에 맞춰 학습한 가중치의 조합이다. [Appendix C.5, Eqs. 9–10](https://arxiv.org/pdf/2612.18192v1#page=23)

### 다이아몬드를 얻기까지 달라진 네 가지

1. **A에서 과제를 세 단계로 나눴다.** 먼저 돌 도구를 만들고 철 곡괭이를 준비한 뒤 다이아몬드 채굴을 시도한다. SeqAnd는 완료한 자식을 기록하므로 다음 단계에서 재료를 써도 이미 끝난 수집 단계로 되돌아가지 않는다.
2. **B에서 재료 수집과 제작 사이에 경계를 뒀다.** 철을 충분히 모아 놓고도 곡괭이를 만들지 못하는 경우가 잦았다. 재료 수집과 제작을 분리하자 제작을 맡은 controller는 재료가 이미 갖춰진 상태에서 연습할 수 있었다. 전체 과제의 첫 성공은 이 수정 이후에 나왔다.
3. **C에서 채굴 경로를 나눴다.** 학습 5억 1,800만 frame 시점에 XOR를 도입했다. 채굴 단계에 진입할 때 현재 층에 다이아몬드가 있으면 여기서 캐고, 없으면 던전으로 향한다. 한 번 호출한 동안에는 그 선택을 유지한다. 선택된 경로의 controller는 동작할 때마다 새 관측을 읽는다.
4. **D에서 내려가기 전 준비 단계를 추가했다.** 보급품이 부족한 채로 던전에 들어가거나 같은 사다리를 여러 번 오가는 일이 있었다. 새 skill로 체력과 보급품을 점검하고 횃불 네 개를 확보한 뒤 기존의 하강 및 지하 탐색 skill을 재사용했다. 수정 직후에는 success rate가 떨어졌다가 점차 회복됐다. 실제 채점은 끝까지 환경의 CollectDiamond 달성 여부를 따랐다. [Fig. 3](https://arxiv.org/pdf/2612.18192v1#page=10) · [§4.5](https://arxiv.org/pdf/2612.18192v1#page=11) · [실행 규칙](https://arxiv.org/pdf/2612.18192v1#page=21)

{% assign diamond_figure = page.figures[1] %}{% include paper-figure.html figure=diamond_figure lang="ko" %}

## 검증 결과

### Controller를 학습시키면 무엇이 달라질까?

Minecraft의 출발점은 다르다. MineStudio에서 모든 방법이 같은 사전학습 STEVE-1 controller로 시작한다. 이 controller는 128 × 128 크기의 1인칭 RGB 영상과 짧은 텍스트 지시를 받는다. 소지품 관리와 제작은 공통으로 쓰는 고정된 스크립트가 처리하며 두 종류의 행동 모두 episode당 실행 한도에 포함한다. 초기 조건과 controller 초기화, 과제별 개발 예산을 맞췄다. Planner는 처음 계획을 만들 때 한 번 부르고 최대 두 번 수정을 요청할 수 있다. Lantern만 한 번을 더 허용한다. 개발이 끝나면 새로운 환경 seed에서 상위 모델 호출 없이 실행한다. 목표 아이템이 소지품 목록에 들어와야 성공이다. [Appendix C.6](https://arxiv.org/pdf/2612.18192v1#page=25) · [Appendix D.1](https://arxiv.org/pdf/2612.18192v1#page=27)

| 시뮬레이션 환경과 방법별 평가 횟수 | 비교 조건 | 평균 success rate |
| --- | --- | --- |
| Minecraft 30과제 × 같은 테스트 초기 상태 32개 | MineEvolve, controller를 고정한 CoGrow, 전체 CoGrow | 53.6%, 52.8%, **58.6%**. MineEvolve 대비 5.0%p 상승. [Table 1](https://arxiv.org/pdf/2612.18192v1#page=7) |
| Minecraft의 위 과제 중 6개 × 32회 | 한 skill로 해결하는 Point, 순차 실행하는 Chain, Python으로 경로를 고르는 Code, tree를 쓰는 CoGrow. 모두 controller를 학습 | 4.2%, 53.6%, 55.7%, **67.7%**. [Table 4](https://arxiv.org/pdf/2612.18192v1#page=10) |
| 같은 6과제 × 32회 | 양쪽 모두 tree를 수정하되 controller 가중치를 고정하거나 학습 | 56.8% → **67.7%**(+10.9%p). [Table 9](https://arxiv.org/pdf/2612.18192v1#page=28) |
| Full Craftax 4개 목표 × 3개 training seed × 독립 평가 1,024회 | 고정한 단일 skill, SCALAR의 skill 순서, PPO-RNN, CoGrow | 14.40%, 15.13%, 22.68%, **40.13%**. [Table 2](https://arxiv.org/pdf/2612.18192v1#page=8) |

여섯 과제의 비교에서 tree 수정 규칙은 같아도 controller를 학습시키면 planner가 관찰하는 실패가 달라져 최종 tree까지 달라질 수 있다. 10.9%p 차이에는 이 피드백의 영향이 모두 들어 있다. Jukebox에서는 controller를 학습시키자 43.8%에서 65.6%로 올랐다. Bucket은 두 조건 모두 84.4%였다. Hard에 속한 열 과제 전체를 보면 가장 강한 baseline과 순위도 바뀐다. MineEvolve는 31.9%, 전체 CoGrow는 28.1%였다. [Table 4](https://arxiv.org/pdf/2612.18192v1#page=10) · [Appendix D.5](https://arxiv.org/pdf/2612.18192v1#page=33) · [Table 15](https://arxiv.org/pdf/2612.18192v1#page=37)

Craftax에서 SCALAR가 정한 순서대로 skill을 실행하는 비교군도 저장한 진입 상태부터 학습하고 보상을 조정할 수 있다. CoGrow는 경계와 경로 선택 규칙까지 바꿀 수 있다. CollectDiamond에서 각각 12.01%, 24.35%를 기록했다. 한 번의 학습에 허용된 개발 예산 8억 transition 안에서 checkpoint마다 별도의 256 episode를 실행해 가장 높은 success rate를 보인 checkpoint를 골랐다. 동점이면 더 이른 checkpoint를 선택했다. Table 2에는 그 뒤에 독립적으로 평가한 결과만 들어간다. 먼저 seed 세 개를 평균한 뒤 네 목표의 결과를 같은 비중으로 평균했다. [Appendix D.2](https://arxiv.org/pdf/2612.18192v1#page=29) · [Table 11](https://arxiv.org/pdf/2612.18192v1#page=30) · [Table 13](https://arxiv.org/pdf/2612.18192v1#page=34)

### 두 로봇 시뮬레이션은 성공을 어떻게 집계했을까?

| Simulator와 policy 입출력 | 비교 조건과 분모 | 결과 |
| --- | --- | --- |
| Language Table, 상태값 31개, 10 Hz로 평면에서 밀기, 최대 200회 행동 | 996만 1천 step 시점의 고정 PPO와 CoGrow. 과제별·방법별로 3개 seed × 새 episode 64회 | BlockToReloc **2.60% → 6.77%**(+4.17%p). SeparateBlocks **85.42% → 81.77%**(−3.65%p). [Table 12](https://arxiv.org/pdf/2612.18192v1#page=30) |
| RoboCasa, simulator 상태값 88개와 policy head를 선택하는 skill index, 12차원 연속 행동 | 환경의 기본 보상을 쓴 PPO, 고정된 추가 보상을 쓴 PPO, CoGrow. Layout/style (1, 1), seed 0에서 아홉 과제의 훈련 성공률을 평활한 뒤 각 곡선의 마지막 값을 같은 비중으로 평균 | 9.70%, 59.62%, **72.36%**. 추가 보상을 고정한 PPO 대비 12.74%p 상승. [Table 3](https://arxiv.org/pdf/2612.18192v1#page=9) · [Appendix D.4](https://arxiv.org/pdf/2612.18192v1#page=32) |

Language Table에서는 블록의 위치와 방향, 목적지 정보를 직접 받는다. End effector가 별도 gripper 명령 없이 블록을 민다. 최대 세 개의 skill을 허용하면 접근하기, 밀 방향에 맞춰 정렬하기, 목적지까지 밀기를 나눌 수 있다. 네 과제 중 CoGrow가 앞선 세 과제의 success rate는 모두 7% 미만이었다. 두 로봇 실험 모두 카메라 영상에서 상태를 추정하는 과정을 생략했다. 논문은 실물 로봇 평가나 촉각 피드백을 보고하지 않았다. [Appendices B.3–B.4](https://arxiv.org/pdf/2612.18192v1#page=20) · [Appendix D.3](https://arxiv.org/pdf/2612.18192v1#page=31)

RoboCasa에서는 과제마다 별도 policy를 학습한다. 저자들은 훈련 도중 8,192 step씩 구간을 나누고 구간마다 그 안에서 끝난 episode 중 몇 %가 성공했는지 구했다. 이 비율을 반감기가 32,768 step인 지수이동평균(EMA)으로 평활했다. 전자레인지 네 과제와 CloseDrawer는 80만 step, 나머지 네 과제는 100만 step까지 학습했다. 마지막 값을 보면 서랍 닫기와 열기를 구분해서 볼 이유가 드러난다. 고정된 추가 보상을 쓴 PPO와 CoGrow는 CloseDrawer에서 각각 99.65%, 99.35%로 끝났지만 OpenDrawer에서는 0.00%, 24.14%였다. TurnOffStove에서도 CoGrow는 14.73%에 머물렀다. 이 곡선에 대응하는 별도의 독립 평가 횟수는 논문에 제시되지 않았다. [Fig. 8과 Appendix D.4](https://arxiv.org/pdf/2612.18192v1#page=32)

{% assign kitchen_figure = page.figures[2] %}{% include paper-figure.html figure=kitchen_figure lang="ko" %}

## 추가 분석

긴 과제에 가져올 만한 설계는 제어권을 넘기는 순간의 상태를 저장하고 다음 controller가 그 상태에서 실제로 과제를 이어 갈 수 있는지 확인하는 것이다.

**한계(필자의 판단).** 저자는 서랍 닫기를 손잡이에 접근하기, 접촉하기, 밀기로 나누는 예를 들었지만 이 과제에서는 추가 보상을 고정한 PPO도 이미 99.65%에 도달했다. 마지막 훈련 성공률만으로는 처음 보는 서랍에도 이런 분할이 유효한지 판단하기 어렵다. [§4.3과 Table 3](https://arxiv.org/pdf/2612.18192v1#page=9)

**확인 제안.** 보상과 interaction 예산을 맞춰 단일 skill과 세 단계로 나눈 버전을 학습한 뒤 둘 다 고정하고, 학습에 쓰지 않은 같은 배치에서 손잡이 접촉 실패와 서랍을 완전히 닫은 횟수를 따로 세어 볼 수 있다.

### 관련 논문

- [PhaseDiag가 단계별 재시작으로 실패 원인을 좁히는 방법](/paper/p/2612.08042/)
- [PACE가 망각이 일어난 과제 단계에 재학습을 집중하는 방식](/paper/p/2612.14682/)
