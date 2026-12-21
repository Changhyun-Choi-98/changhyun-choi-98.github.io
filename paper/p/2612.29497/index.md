---
layout: paper-brief
nav_exclude: true
section: paper
title: "Targeted Reinforcement Learning via Agentic Programmatic Exploration"
description: "EdgeRunner tests robot code before training an RL skill. On a real Unitree G1, it completed 9 of 10 two-box tasks versus 6 for an expert-designed plan."
paper_id: "arxiv:2612.29497"
permalink: /paper/p/2612.29497/
comment_id: paper-2612.29497
date: 2026-12-21
published_on: 2026-12-17
language: en
comments: true
authors: ["Bowen Li", "Ziyong Ma", "Matteo Merler", "Yichao Liang", "Yifan Lin", "Qianwei Wang", "Sebastian Scherer", "Ruwan Wickramarachchi", "Jonathan Francis", "Tom Silver"]
affiliations: ["Carnegie Mellon University", "Fondazione Bruno Kessler", "Tübingen AI Center, University of Tübingen", "University of Cambridge", "University of Toronto", "Princeton University", "Bosch Center for AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29497v1
aliases: ["EdgeRunner", "BoxBlock", "Obstruction"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29497v1
  - label: EdgeRunner project
    url: https://jaraxxus-me.github.io/EdgeRunner/
summary: "EdgeRunner tests which parts of a task a robot can already perform in code, then trains a policy to connect them. In ten real Unitree G1 trials, it cleared the obstacle and delivered the target box nine times, compared with six for an expert design."
summary_ko: "EdgeRunner는 로봇이 코드로 어디까지 해낼 수 있는지 먼저 시험하고, 앞뒤 동작을 잇는 구간에 강화학습을 쓴다. 실물 Unitree G1으로 열 번씩 시험했을 때 장애물을 치우고 목표 상자까지 옮긴 횟수는 EdgeRunner가 아홉 번, 전문가가 동작을 나눈 방식이 여섯 번이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.method, contribution.system, artifact.policy, artifact.controller, system.code-as-policy, system.hierarchical-policy, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.tool-use, agent.failure-recovery, scenario.long-horizon, scenario.multi-stage, goal.sample-efficiency, goal.compute-efficiency, goal.success-improvement]
featured_tags: [agent.skill-library, learning.online-rl, armmodel.unitree-g1, transfer.sim-to-real, agent.failure-recovery]
conditions:
  - label: "EdgeRunner · programmatic exploration and goal-conditioned RL training in Isaac Lab"
    source: "§§III–IV, Algorithm 1, §V-A, Tables I–III"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, action.policy-code, role.planner, role.controller, evalenv.simulation, envframework.isaac-lab, learning.online-rl, datasource.simulation-data, collectionmethod.policy-rollouts, metric.sample-count, metric.training-time, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation]
  - label: "MuJoCo · BoxBlock · EdgeRunner with an OmniReset skill and wrist RGB-D"
    source: "§III, §V-A, Fig. 2 and Table I"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.training-time]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "MuJoCo · BoxBlock · Pure Prog., Graph-RL, Direct Agent and Manual"
    source: "Table I, Fig. 2 and §V-A"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, embodiment.fixed-base-arm, armcount.single-arm, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate, metric.training-time]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "MuJoCo · Obstruction · EdgeRunner with hybrid motion imitation and privileged state"
    source: "Fig. 1, §§III, IV-C, V-A and Table II"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, learning.online-rl, learning.imitation-learning, task.locomotion, task.mobile-manipulation, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.training-time]
    sensors:
      - [origin.privileged, use.policy-input]
  - label: "MuJoCo · Obstruction · Pure Prog., Graph-RL, Direct Agent and Manual"
    source: "§V-A and Table II"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.mobile-manipulation, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate, metric.training-time]
    sensors:
      - [origin.privileged, use.policy-input]
  - label: "Graph-RND · random choice of the RL bridge in both simulated tasks"
    source: "§V-A and Tables I–II"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, learning.online-rl, statistics.multiple-seeds, exposure.held-out, metric.success-rate, metric.training-time]
  - label: "Direct Agent · RL subproblem success and training steps relative to Manual"
    source: "§V-B and Table III"
    tags: [methodrole.baseline, evalenv.simulation, learning.online-rl, envframework.isaac-lab, metric.sample-count, metric.success-rate]
  - label: "Composer development · retries and continuous navigation into pushing"
    source: "§§IV-D and V-B, Fig. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, probe.stress-test, metric.success-rate]
  - label: "Real Unitree G1 · Obstruction · EdgeRunner after domain randomization, 10 episodes with partial credit"
    source: "§§V-A, V-C, Fig. 1 and Table IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, trainstage.fine-tuning, transfer.sim-to-real, task.locomotion, task.mobile-manipulation, protocol.closed-loop-rollout, execution.closed-loop, collectionmethod.motion-capture, metric.task-score, repro.per-trial-results]
    sensors:
      - [origin.privileged, use.policy-input]
  - label: "Real Unitree G1 · Obstruction · Manual with two carries, 10 episodes with partial credit"
    source: "§§V-A, V-C and Table IV"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, transfer.sim-to-real, task.locomotion, task.mobile-manipulation, protocol.closed-loop-rollout, collectionmethod.motion-capture, metric.task-score, repro.per-trial-results]
    sensors:
      - [origin.privileged, use.policy-input]
figures:
  - image: /paper/p/2612.29497/images/edgerunner-graph-and-retry.png
    alt:
      en: "Green walking and pushing skills flank a blue learned carry. The G1 tries carrying again after missing its subgoal."
      ko: "초록색 걷기와 밀기 사이에 파란색으로 학습한 운반 skill을 배치했다. G1이 중간 목표를 놓친 뒤 운반을 다시 시도한다."
    caption:
      en: "Follow the arrows from both ends of the graph to find the missing carry. In the bottom sequence the robot calls that skill twice before pushing the lighter box."
      ko: "Graph 양쪽에서 화살표를 따라가면 운반 동작이 비어 있다. 아래 실물 장면에서 로봇은 가벼운 상자를 밀기 전에 이 운반 skill을 두 번 호출한다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.29497v1#page=1
  - image: /paper/p/2612.29497/images/boxblock-skills.png
    alt:
      en: "Wrist RGB-D views of a block in a box corner and three stages of manipulation by a UR arm with a Robotiq gripper."
      ko: "상자 구석의 블록을 본 손목 RGB-D 관측과 Robotiq gripper를 단 UR arm의 세 단계 조작."
    caption:
      en: "The small panels at upper left show the policy inputs. On the right, the blue frame identifies the contact maneuver between the two green programmatic skills."
      ko: "왼쪽 위 작은 두 칸이 policy 입력이다. 오른쪽에서는 초록색으로 표시한 두 프로그램 사이에 파란색 접촉 동작을 끼워 넣었다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.29497v1#page=4
  - image: /paper/p/2612.29497/images/composer-revisions.png
    alt:
      en: "BoxBlock and Obstruction success rates across eight versions of the composer, starting below 50% on both tasks."
      ko: "Composer 개발 과정의 여덟 버전에서 측정한 BoxBlock과 Obstruction의 success rate. 두 과제 모두 50% 아래에서 시작한다."
    caption:
      en: "The horizontal axis tracks revisions from v0 to v7. At v1 the authors mark retries for BoxBlock in blue and the merged walk and push for Obstruction in orange."
      ko: "가로축은 v0부터 v7까지 수정한 순서다. v1에서 파란색 BoxBlock은 재시도를 추가했고 주황색 Obstruction은 걷기와 밀기를 합쳤다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.29497v1#page=5
---

## At a Glance

- **Problem.** A coding agent that can call a reinforcement learning (RL) solver may spend hours training a robot to walk to a box it could already reach with a motion planner.
- **Contribution.** EdgeRunner tests how far the supplied tools can take the robot from the start and from which states they can finish the task.
- **Novelty.** Each missing connection between these two sets defines a possible RL problem. The agent uses records of failed programs to choose which connection to train first.
- **Evidence.** On simulated BoxBlock with GPT-6-Astra, task success rose from 23.3% with Direct Agent to 72.0% with EdgeRunner. Learning took 32.0 and 30.1 hours respectively.
- **Limitation.** The only physical test used motion capture to supply state to a Unitree G1. Each method ran ten episodes, with half credit for clearing the obstruction alone.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What could the robot finish if the heavy box were gone?

Two boxes sit in front of a humanoid. A heavy one occupies the marked destination. A lighter one belongs there. To decide what to train, try a thought experiment. Give the robot a clear destination and a favorable approach to the lighter box. If a walking controller can push that box into place, the agent has found a way to finish. It can now ask what state the robot must reach after moving the heavy box for that ending to work. [Obstruction, Fig. 1](https://arxiv.org/pdf/2612.29497v1#page=1) · [§IV-B](https://arxiv.org/pdf/2612.29497v1#page=3)

EdgeRunner makes that question testable in a simulator. The authors formulate a task as a finite-horizon Markov decision process (MDP). A function recognizes the set of valid starting states and another recognizes the goal. An episode starts at a uniformly sampled member of the first set. Reaching the goal for the first time within the step limit H earns one point. All other steps earn zero. In Obstruction the positions of the two boxes, the destination and the robot can all vary. A region in the graph therefore stands for many physical arrangements that pass the same test. [§III](https://arxiv.org/pdf/2612.29497v1#page=2)

The coding agent can read the simulator source, reset the world and issue an action to observe the next state. It builds a **skill** with an entry test, a policy that acts while the skill runs and a condition for returning control to the planner. A program can call a learned component. For example, a planner can generate a whole-body reference trajectory using inverse kinematics, then a trained motion tracker can turn that trajectory into targets for the joint controllers. A successful test adds a directed edge that stores the skill and the two regions it connects. [§§III–IV-A](https://arxiv.org/pdf/2612.29497v1#page=3)

### A graph with two growing ends

Initially the graph contains only the start and goal regions. On the start side the agent chooses a region it can already reach and proposes a new destination. A navigation program might detect the obstruction, plan a route around obstacles and leave the G1 standing close enough to act. If it works, the robot can now get from a sampled start to a position near the heavy box. If it fails, the agent keeps the execution record and leaves the proposed connection out of the graph.

On the goal side, the new region becomes the **source** of the test. The agent must show that a robot starting there can run a program forward into a region with a known route to the goal. In the example, a successful push certifies an ending with a clear destination. Both tests run forward in physical time. Their different starting conditions let the agent test the ending before it has solved the carry. This loop stops when it finds a directed path through the graph or spends its exploration budget. A complete path lets the agent skip RL training. [Algorithm 1, lines 1–13](https://arxiv.org/pdf/2612.29497v1#page=3)

The authors cite ASPIRE for their program-only baseline. In [ASPIRE’s repair of a blocked approach to a radio](/paper/p/2607.00272/), a planning error prompts a change of approach direction. EdgeRunner also uses the history of attempts to decide where a new feedback policy could connect two existing programs. [§II](https://arxiv.org/pdf/2612.29497v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.29497v1#page=5)

### Turning the missing carry into a training environment

For each remaining candidate, the agent pairs a reachable source with a region from which the robot can finish. The pair defines a smaller task, or **sub-MDP**. It keeps the original state space, action space, dynamics and horizon. The source sampler now generates training starts near the part to be learned. The destination classifier tests whether the result is suitable for the remaining program. Simply lifting the heavy box would leave the next skill with a problem if the box still blocked the destination. [§IV-B–C](https://arxiv.org/pdf/2612.29497v1#page=3) · [Training environment, p. 4](https://arxiv.org/pdf/2612.29497v1#page=4)

The agent ranks candidates using the graph and its trial history, then implements a training environment for the first choice. For the G1, it also generates reference motions for the hybrid motion imitation (HMI) solver. Parallel simulated rollouts train a goal-conditioned feedback controller to lift and carry the obstruction. If training fails, the loop can try the next candidate. The first skill that connects the two sides becomes a new edge, called a **bridge**, and ends the training loop. The paper specifies this selection procedure and the success test but leaves the ranking formula, detailed reward shaping, network dimensions and control frequency unspecified. [Algorithm 1, lines 14–20](https://arxiv.org/pdf/2612.29497v1#page=3) · [§IV-C](https://arxiv.org/pdf/2612.29497v1#page=4)

BoxBlock shows how the same procedure changes with the robot. A UR arm must retrieve a block sitting so close to a box corner that the Robotiq gripper lacks clearance for a stable direct grasp. The first program, View&Point, positions the gripper for contact. Figure 2 shows the policy trained with OmniReset maneuvering the block away from the corner so that a pick-and-place program can finish. The final policy gets RGB and depth from the wrist. The large third-person view in the figure lets us see why the corner matters. [Fig. 2 and §V-A](https://arxiv.org/pdf/2612.29497v1#page=4) · [Wrist input, p. 5](https://arxiv.org/pdf/2612.29497v1#page=5)

{% assign arm_figure = page.figures[1] %}
{% include paper-figure.html figure=arm_figure lang="en" %}

### What happens when the first carry falls short?

A separate coding agent called the composer tests transitions, merges compatible skills and writes recovery branches into the high-level planner. For Obstruction it connects walking and pushing into one continuous motion to avoid losing time at the transition. The planner and skills are frozen for evaluation. When a skill terminates, the planner can check its outcome against the current state and decide whether to retry. The robot runs these checks without calling a language model or updating the policy. [§III](https://arxiv.org/pdf/2612.29497v1#page=2) · [§IV-D](https://arxiv.org/pdf/2612.29497v1#page=4)

In the physical sequence in Figure 1, the G1 walks up to the obstruction at 0:13. At 0:59 the first carry misses its subgoal. The planner repositions the robot and calls the same carry skill again, clearing the destination at 1:15. The robot pushes the lighter box at 1:30 and reaches the goal at 2:52. The plan assigns carrying to one box, and that single assignment takes two attempts in this episode. The figure gives no numerical clearance threshold or maximum retry count. [Fig. 1, bottom row](https://arxiv.org/pdf/2612.29497v1#page=1)

The timing of diagnosis matters here. [ReCaP calls a language model after detecting a failed lift](/paper/p/2612.17848/) and checks the repaired scene to choose where to resume. EdgeRunner has already written its response to a missed carry into the deployed program. The example shows recovery from a failure the composer anticipated.

## Evidence

### Who decides what to learn?

The authors developed the solutions in Isaac Lab on a node with eight NVIDIA H200 GPUs. Each method had up to 48 hours and a token budget costing three times what the Manual method spent on tokens. They evaluated the frozen solutions in MuJoCo, reporting three random seeds and 100 unseen configurations per task. The paper does not break the counts down by seed. Manual gives a human expert the choice of subproblems and which ones to train. The same composer then assembles the skills. [§III](https://arxiv.org/pdf/2612.29497v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.29497v1#page=4)

Direct Agent lets the coding model choose between code and RL from the beginning. The authors associate that baseline with [ENPIRE, where agents revise a training recipe under fixed reset and scoring rules](/paper/briefs/enpire/). The comparison below uses the two tasks in EdgeRunner. Pure Prog. can compose available tools, Graph-RL trains every subproblem, and Graph-RND chooses the bridge at random. Each cell gives **full-task success and learning hours** for the same coding model. [Baselines, §V-A](https://arxiv.org/pdf/2612.29497v1#page=5)

| GPT-6-Astra in simulation | BoxBlock · UR wrist RGB-D | Obstruction · G1 privileged state |
| --- | --- | --- |
| Pure Prog. | 17.0% · 3.9 h | 0.0% · 5.6 h |
| Graph-RL | 0.0% · 48.0 h | 0.0% · 48.0 h |
| Graph-RND | 7.7% · 48.0 h | 0.0% · 48.0 h |
| Direct Agent | 23.3% · 32.0 h | 0.0% · 11.0 h |
| Manual | 62.3% · 15.9 h | 75.5% · 10.3 h |
| EdgeRunner | [72.0% · 30.1 h](https://arxiv.org/pdf/2612.29497v1#page=4) | [79.7% · 7.0 h](https://arxiv.org/pdf/2612.29497v1#page=4) |

On BoxBlock the gap over Direct Agent is 48.7 percentage points. Against Manual, EdgeRunner gains 9.7 points and spends an extra 14.2 hours. On Obstruction it gains 4.2 points over Manual and finishes learning 3.3 hours sooner. The ordering also depends on the coding model. With GPT-6.1-Sol on Obstruction, Manual scores 88.0% and EdgeRunner 87.3%. With Opus-5.5 the corresponding values are 80.0% and 98.3%. The tables give no uncertainty estimates for these differences. [Tables I–II](https://arxiv.org/pdf/2612.29497v1#page=4)

### What does a successful RL subproblem buy?

Table III averages the final success rates of the subproblems each method chose to train across all runs. It also sums their environment steps and divides by the corresponding Manual cost. On BoxBlock, Direct Agent scores 48.95% on its chosen skills and uses 2.74 times the Manual steps. EdgeRunner scores 73.03% and uses 1.08 times those steps. On Obstruction the pairs are 84.30% and 1.38 times for Direct Agent, then 91.23% and 0.43 times for EdgeRunner. [Table III](https://arxiv.org/pdf/2612.29497v1#page=4) · [Definitions, §V-B](https://arxiv.org/pdf/2612.29497v1#page=5)

Dividing the step totals gives about 2.54 times as many steps for Direct Agent on BoxBlock and 3.21 times as many on Obstruction. The methods chose different problems to solve. An agent can score well on navigation while leaving a carry unresolved. The step counts support a claim about the cost of the chosen set of skills. Testing learning efficiency for a fixed carry would require giving the solvers identical starts and goals.

{% assign composer_figure = page.figures[2] %}
{% include paper-figure.html figure=composer_figure lang="en" %}

Both initial paths succeeded less than half the time during development. The authors credit retries with improving BoxBlock and the continuous walk into a push with reducing timeouts on Obstruction. They also increased the difficulty of the configurations during stress testing. Figure 3 tracks successive revisions under that process, so the change between adjacent points cannot establish the isolated effect of one edit on a fixed test set. [§V-B and Fig. 3](https://arxiv.org/pdf/2612.29497v1#page=5)

### Did the G1 clear the destination or finish the job?

Before hardware deployment the authors fine-tuned the learned skill with domain randomization. Active markers and OptiTrack motion capture supplied privileged state. Only Obstruction reached this stage. The scoring rule awards one point for completing both moves and half a point for clearing the obstruction alone. I counted the outcomes below from the individual episode entries. [Hardware, p. 4](https://arxiv.org/pdf/2612.29497v1#page=4) · [Table IV and §V-C](https://arxiv.org/pdf/2612.29497v1#page=5)

| Physical G1 · 10 episodes each | Both moves | Cleared only | Zero points | Mean score |
| --- | --- | --- | --- | --- |
| Manual | 6 | 4 | 0 | 0.80 |
| EdgeRunner | 9 | 0 | 1 | 0.90 |

Manual cleared the obstruction in all ten episodes, but four ended before the target box reached its destination. EdgeRunner finished nine episodes and scored zero in episode seven. Counting complete deliveries gives EdgeRunner a 30 percentage point advantage, while counting episodes that at least cleared the region gives Manual a one-episode lead. Half credit reduces the gap in the published mean to 0.10 points.

The authors attribute the difference to the relative difficulty of carrying on hardware. Manual carries both boxes. EdgeRunner can push the second one. The comparison changes the second maneuver along with the way the plan was designed, so it leaves open how the two planners would perform with the same maneuver. [§V-C](https://arxiv.org/pdf/2612.29497v1#page=5)

## Further Analysis

For a long task, testing the ending first can tell a researcher exactly which state a learned skill must deliver to the next controller.

**Limitation (authors).** Training can still take tens of hours, and the method needs a faithful simulator and explicit goal functions. [§VI](https://arxiv.org/pdf/2612.29497v1#page=5)

**Proposed check.** Save the G1 states reached after clearing the obstruction, replay each with a carry and a push under equal time and retry budgets, and score delivery on the first attempt and after recovery separately.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Coding agent에 강화학습(RL) 도구를 주면, 이미 motion planner로 상자 앞까지 갈 수 있는 로봇에게 그 동작을 가르치느라 몇 시간을 쓸 수 있다.
- **기여.** EdgeRunner는 주어진 도구로 처음부터 어디까지 갈 수 있는지, 어디서 시작하면 작업을 끝낼 수 있는지 양쪽에서 시험한다.
- **핵심 설계.** 두 상태 집합을 잇지 못한 구간마다 RL 학습 문제를 하나씩 정의할 수 있다. Agent는 프로그램을 실행하다 실패한 기록을 바탕으로 어떤 구간을 먼저 학습할지 고른다.
- **검증.** GPT-6-Astra로 BoxBlock을 시뮬레이션했을 때 전체 과제의 success rate는 Direct Agent 23.3%, EdgeRunner 72.0%였다. 학습에는 각각 32.0시간과 30.1시간이 걸렸다.
- **한계.** 실물 실험은 motion capture로 상태를 제공한 Unitree G1에서만 했다. 방법마다 열 번씩 시험했고 장애물만 치워도 0.5점을 줬다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 무거운 상자가 사라지면 로봇은 나머지를 끝낼 수 있을까?

휴머노이드 앞에 상자 두 개가 있다. 무거운 상자가 바닥에 표시한 목표 구역을 차지하고 있고, 그 자리에 가벼운 상자를 가져다 놓아야 한다. 어떤 동작을 학습할지 정하기 위해 마지막 장면부터 생각해 보자. 목표 구역을 미리 비워 두고 로봇을 가벼운 상자에 접근하기 좋은 곳에 세운다. 보행 제어기로 상자를 밀어 목표 구역에 넣을 수 있다면 마지막 동작을 해결한 셈이다. 이제 앞의 운반 동작이 끝날 때 로봇과 무거운 상자가 어디에 있어야 이 마무리 동작을 쓸 수 있는지 물을 수 있다. [Obstruction, Fig. 1](https://arxiv.org/pdf/2612.29497v1#page=1) · [§IV-B](https://arxiv.org/pdf/2612.29497v1#page=3)

EdgeRunner는 시뮬레이터에서 이 질문을 시험한다. 저자들은 한 과제를 수행할 수 있는 최대 step 수 H가 정해진 Markov decision process(MDP)로 표현한다. 어떤 상태에서 시작해도 되는지 판정하는 함수와 최종 목표를 달성했는지 판정하는 함수가 따로 있다. 시작 조건을 통과하는 상태 집합에서 하나를 균일하게 뽑아 episode를 시작한다. H step 이내에 처음 목표에 도달하면 보상 1을 받고 나머지 step에서는 0을 받는다. Obstruction에서는 두 상자와 목표 구역, 로봇의 위치가 모두 달라질 수 있다. 그래서 graph의 노드 하나가 뜻하는 **상태 영역**에는 같은 조건을 만족하는 여러 물리적 배치가 들어간다. [§III](https://arxiv.org/pdf/2612.29497v1#page=2)

Coding agent는 시뮬레이터의 소스 코드를 읽고, 환경을 초기화하고, action을 보내 다음 상태를 관측할 수 있다. 이를 이용해 언제 동작을 시작해도 되는지 검사하는 조건, 동작 중 action을 선택하는 policy, 언제 상위 planner에 제어권을 돌려줄지 정하는 종료 조건을 묶어 **skill**을 만든다. 코드로 짠 skill 안에서도 이미 학습한 모듈을 호출할 수 있다. 가령 planner가 역기구학을 써서 전신의 기준 궤적을 만들면 학습된 motion tracker가 이 궤적을 따라갈 관절 제어기의 목표값을 출력할 수 있다. 시험에 통과하면 출발 영역과 도착 영역, 실행한 skill을 방향이 있는 간선 하나로 graph에 기록한다. [§§III–IV-A](https://arxiv.org/pdf/2612.29497v1#page=3)

### 시작 쪽과 목표 쪽에서 간선을 만드는 순서

처음에는 시작 영역과 목표 영역만 있다. 시작 쪽에서는 로봇이 이미 갈 수 있는 영역 하나를 고른 다음 새 도착 영역을 제안한다. 예를 들어 장애물 상자를 탐지하고 주변 장애물을 피해 걷는 경로를 계획해, G1을 무거운 상자에 손을 댈 수 있을 만큼 가까운 곳에 세워 본다. 시험에 성공하면 임의로 뽑은 시작 상태에서 상자 근처까지 가는 경로가 생긴다. 실패하면 실행 기록만 남기고 그 연결을 graph에서 제외한다.

목표 쪽에서는 새로 제안한 영역이 **출발지**가 된다. 그곳에서 동작을 실행해 이미 목표까지 가는 경로를 아는 영역에 도착해야 한다. 앞의 예에서 목표 구역이 비어 있을 때 밀기에 성공했다면, 그 상태에서 과제를 끝내는 방법을 확보한 셈이다. 양쪽 모두 물리 시간은 앞으로 흐른다. 어디를 출발지로 놓느냐가 다르기 때문에 무거운 상자를 옮길 방법을 찾기 전에도 마지막 밀기부터 시험할 수 있다. 시작부터 목표까지 화살표를 따라가는 경로가 생기거나 탐색 예산을 다 쓰면 이 반복을 끝낸다. 이미 경로가 이어졌다면 RL 학습 단계를 건너뛴다. [Algorithm 1, 1–13행](https://arxiv.org/pdf/2612.29497v1#page=3)

저자들은 프로그램만 쓰는 비교군의 근거로 ASPIRE를 인용한다. [ASPIRE에서 라디오에 접근하는 경로를 고친 사례](/paper/p/2607.00272/)를 보면 경로 계획 오류를 확인한 뒤 접근 방향을 바꿔 해결했다. EdgeRunner에서는 이처럼 여러 번 프로그램을 시험한 기록이 두 프로그램 사이에 새 feedback policy를 학습시킬 위치를 정하는 데도 쓰인다. [§II](https://arxiv.org/pdf/2612.29497v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.29497v1#page=5)

### 이어지지 않은 운반 구간을 학습 환경으로 만드는 법

아직 경로를 잇지 못했다면 agent는 시작 쪽에서 도달 가능한 영역과 목표 쪽에서 과제를 끝낼 수 있는 영역을 하나씩 골라 후보 쌍을 만든다. 이 쌍이 더 작은 과제인 **sub-MDP**를 정의한다. 원래 과제의 상태 공간과 action 공간, 물리 법칙에 따른 상태 전이, 최대 step 수는 그대로 둔다. 학습을 시작할 때는 출발 영역에서 상태를 뽑아 배울 동작 가까이에서 시작한다. 동작이 끝나면 도착 영역의 판정 함수가 다음 프로그램에 넘길 수 있는 상태인지 확인한다. 무거운 상자를 들어 올렸더라도 여전히 목표 구역을 가리고 있다면 다음 밀기 동작을 수행하기 어렵다. [§IV-B–C](https://arxiv.org/pdf/2612.29497v1#page=3) · [학습 환경, p. 4](https://arxiv.org/pdf/2612.29497v1#page=4)

Agent는 graph와 시험 기록을 바탕으로 후보의 우선순위를 매기고 첫 번째 후보의 학습 환경을 구현한다. G1에서는 hybrid motion imitation(HMI) 학습에 필요한 기준 동작도 생성한다. 시뮬레이터에서 여러 rollout을 병렬로 실행하면서 목표를 입력받아 장애물 상자를 들어 옮기는 feedback controller를 학습한다. 학습에 실패하면 다음 후보를 시도한다. 두 영역을 잇는 동작인 **bridge**를 처음으로 학습하는 데 성공하면 그 간선을 추가하고 후보별 학습을 끝낸다. 논문에서 확인할 수 있는 것은 이 선택 절차와 성공 판정 방식까지다. 순위를 계산하는 구체적인 수식, 세부 reward shaping, 신경망의 차원과 제어 주기는 명시하지 않았다. [Algorithm 1, 14–20행](https://arxiv.org/pdf/2612.29497v1#page=3) · [§IV-C](https://arxiv.org/pdf/2612.29497v1#page=4)

로봇이 바뀌면 어떤 동작이 빈 구간으로 남을까? BoxBlock에서 UR arm은 상자 구석에 붙은 블록을 꺼내야 한다. 상자 벽과 블록 사이가 좁아서 Robotiq gripper를 곧장 내리면 안정적으로 잡기 어렵다. 먼저 View&Point 프로그램이 접촉을 준비할 위치로 gripper를 보낸다. Figure 2에서 OmniReset으로 학습한 policy가 블록을 구석에서 떨어뜨려 놓으면 집어서 목표 위치에 놓는 프로그램으로 마무리한다. 실제로 최종 policy가 받는 영상은 손목에서 본 RGB와 depth다. 그림의 큰 외부 시점 영상에서는 상자 모서리와 gripper가 왜 간섭하는지 볼 수 있다. [Fig. 2와 §V-A](https://arxiv.org/pdf/2612.29497v1#page=4) · [손목 입력, p. 5](https://arxiv.org/pdf/2612.29497v1#page=5)

{% assign arm_figure = page.figures[1] %}
{% include paper-figure.html figure=arm_figure lang="ko" %}

### 첫 번째 운반으로 목표 구역이 비지 않았다면

Composer라는 별도의 coding agent는 skill 사이의 전환을 시험하고, 이어서 실행할 수 있는 동작을 합치고, 상위 planner에 실패 시 복구할 분기를 작성한다. Obstruction에서는 동작을 전환하다 시간을 잃지 않도록 걷기와 밀기를 한 번의 연속 동작으로 합쳤다. 평가에 들어가기 전에 planner와 skill을 모두 고정한다. 한 skill이 종료되면 planner가 현재 상태에서 결과를 확인해 다시 시도할지 판단할 수 있다. 이 과정에서 언어 모델을 새로 호출하거나 policy를 업데이트하지 않는다. [§III](https://arxiv.org/pdf/2612.29497v1#page=2) · [§IV-D](https://arxiv.org/pdf/2612.29497v1#page=4)

Figure 1의 실물 장면에서 G1은 0:13에 장애물 상자로 걸어간다. 0:59에 첫 운반이 중간 목표를 놓친다. Planner는 로봇의 위치를 다시 잡고 같은 운반 skill을 한 번 더 호출해 1:15에 목표 구역을 비운다. 이어서 1:30에 가벼운 상자를 밀고 2:52에 최종 목표를 달성한다. 계획상 들어서 옮길 상자는 하나이고, 이 장면에서는 그 상자 하나를 옮기는 데 두 번의 시도가 필요했다. 그림에는 구역을 비웠다고 판정하는 수치 기준이나 최대 재시도 횟수가 없다. [Fig. 1 아래쪽 장면](https://arxiv.org/pdf/2612.29497v1#page=1)

이때 실패에 대응할 방법을 언제 정하는지 눈여겨볼 만하다. [ReCaP는 들어 올리기에 실패한 순간 언어 모델을 호출](/paper/p/2612.17848/)하고 복구 후 바뀐 장면을 확인해 재개할 위치를 고른다. EdgeRunner에서는 운반에 실패하면 어떻게 할지가 이미 배포된 프로그램에 들어 있다. 이 사례에서 복구할 수 있었던 상황은 composer가 미리 고려한 실패다.

## 검증 결과

### 누가 학습할 동작을 정했나

저자들은 NVIDIA H200 GPU 여덟 개를 장착한 노드에서 Isaac Lab으로 해법을 개발했다. 각 방법에 주어진 상한은 48시간과 Manual 방식이 쓴 token 비용의 세 배였다. 학습을 마치고 해법을 고정한 뒤에는 MuJoCo에서 평가했다. 논문은 과제마다 세 random seed의 평균과 처음 보는 배치 100개를 명시하고, seed별 시행 수는 따로 밝히지 않았다. Manual은 전문가가 직접 과제를 나누고 어떤 구간에 RL을 쓸지 정한다. 이후 skill을 합치는 과정에는 같은 composer가 참여한다. [§III](https://arxiv.org/pdf/2612.29497v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.29497v1#page=4)

Direct Agent는 처음부터 코드와 RL을 모두 쓸 수 있다. 저자들은 이 비교군의 근거로 [reset과 채점 규칙을 고정하고 학습법을 고치는 ENPIRE](/paper/briefs/enpire/)를 인용한다. 아래 비교는 EdgeRunner 논문에서 다룬 두 과제의 결과다. Pure Prog.는 주어진 도구를 조합해 프로그램을 짜고, Graph-RL은 모든 하위 문제에 RL을 쓰며, Graph-RND는 어떤 bridge를 학습할지 무작위로 고른다. 표의 각 칸에 같은 coding model을 썼을 때 **전체 과제의 success rate와 학습 시간**을 짝지었다. [비교군, §V-A](https://arxiv.org/pdf/2612.29497v1#page=5)

| GPT-6-Astra 시뮬레이션 | BoxBlock · UR 손목 RGB-D | Obstruction · G1 privileged state |
| --- | --- | --- |
| Pure Prog. | 17.0% · 3.9시간 | 0.0% · 5.6시간 |
| Graph-RL | 0.0% · 48.0시간 | 0.0% · 48.0시간 |
| Graph-RND | 7.7% · 48.0시간 | 0.0% · 48.0시간 |
| Direct Agent | 23.3% · 32.0시간 | 0.0% · 11.0시간 |
| Manual | 62.3% · 15.9시간 | 75.5% · 10.3시간 |
| EdgeRunner | [72.0% · 30.1시간](https://arxiv.org/pdf/2612.29497v1#page=4) | [79.7% · 7.0시간](https://arxiv.org/pdf/2612.29497v1#page=4) |

BoxBlock에서 EdgeRunner와 Direct Agent의 차이는 48.7%p다. Manual과 비교하면 EdgeRunner의 success rate가 9.7%p 높고 학습 시간이 14.2시간 더 길다. Obstruction에서는 Manual보다 4.2%p 높으면서 학습도 3.3시간 먼저 끝냈다. Coding model을 바꾸면 순서가 달라지기도 한다. Obstruction에서 GPT-6.1-Sol을 쓰면 Manual이 88.0%, EdgeRunner가 87.3%였다. Opus-5.5를 쓰면 각각 80.0%, 98.3%였다. 표에는 이 차이에 대한 불확실성 추정치가 없다. [Tables I–II](https://arxiv.org/pdf/2612.29497v1#page=4)

### RL에 맡긴 동작이 성공하면 전체 과제도 성공할까?

Table III는 각 방법이 RL에 맡긴 하위 문제들의 최종 success rate를 모든 실행에 걸쳐 평균한 값이다. 학습 비용은 하위 문제마다 쓴 environment step을 합산한 뒤 같은 과제에서 Manual이 쓴 step 수로 나눴다. BoxBlock에서 Direct Agent는 자신이 고른 동작의 success rate가 48.95%이고 step 수는 Manual의 2.74배다. EdgeRunner는 73.03%에 1.08배다. Obstruction에서 Direct Agent는 84.30%에 1.38배, EdgeRunner는 91.23%에 0.43배였다. [Table III](https://arxiv.org/pdf/2612.29497v1#page=4) · [지표 정의, §V-B](https://arxiv.org/pdf/2612.29497v1#page=5)

Direct Agent가 쓴 step 수를 EdgeRunner가 쓴 step 수로 나누면 BoxBlock은 약 2.54배, Obstruction은 약 3.21배다. 이때 두 방법이 고른 학습 문제는 서로 다르다. 예를 들어 걷기를 RL에 맡겨 높은 점수를 받아도 운반이 해결되지 않으면 목표 상자를 놓을 수 없다. 이 수치로 판단할 수 있는 것은 각 방법이 고른 동작 전체의 학습 비용이다. 특정 운반 동작을 얼마나 효율적으로 배우는지 보려면 두 방법에 같은 출발 상태와 목표를 줘야 한다.

{% assign composer_figure = page.figures[2] %}
{% include paper-figure.html figure=composer_figure lang="ko" %}

개발 과정에서 처음 경로를 이은 시점에는 두 과제 모두 success rate가 50%에 못 미쳤다. 저자들은 BoxBlock에서는 재시도를 추가한 것이 도움이 됐고 Obstruction에서는 걷기와 밀기를 이어서 시간 초과를 줄였다고 설명한다. 개발이 진행될수록 더 어려운 배치에서 stress test도 했다. Figure 3은 이런 과정을 거친 버전별 기록이다. 이웃한 두 점의 차이만으로는 고정된 평가 배치에서 수정 하나가 기여한 크기를 분리하기 어렵다. [§V-B와 Fig. 3](https://arxiv.org/pdf/2612.29497v1#page=5)

### 실물 G1이 구역을 비운 횟수와 끝까지 해낸 횟수

실물에 배포하기 전에 저자들은 domain randomization으로 시뮬레이션 조건을 바꿔 가며 학습한 skill을 추가 조정했다. 실험실에서는 능동 마커와 OptiTrack motion capture로 측정한 상태를 로봇에 직접 제공했다. 논문에서 말하는 privileged state다. 이 실험까지 진행한 과제는 Obstruction 하나다. 두 상자를 모두 옮기면 1점, 장애물만 치우면 0.5점을 받는다. 아래 횟수는 원문 표의 episode별 점수를 필자가 세어 정리한 값이다. [장비, p. 4](https://arxiv.org/pdf/2612.29497v1#page=4) · [Table IV와 §V-C](https://arxiv.org/pdf/2612.29497v1#page=5)

| 실물 G1 · 각 10회 | 모두 완료 | 장애물만 제거 | 0점 | 평균 점수 |
| --- | --- | --- | --- | --- |
| Manual | 6 | 4 | 0 | 0.80 |
| EdgeRunner | 9 | 0 | 1 | 0.90 |

Manual은 열 번 모두 장애물을 치웠지만 그중 네 번은 목표 상자를 제자리에 놓기 전에 끝났다. EdgeRunner는 아홉 번을 끝까지 수행했고 일곱 번째에 0점을 받았다. 목표 상자까지 옮긴 비율은 EdgeRunner가 30%p 높지만, 구역을 비운 횟수는 Manual이 한 번 더 많다. 장애물만 치워도 절반의 점수를 주면서 논문에 실린 평균은 0.10점 차이가 났다.

저자들은 실물에서 들어서 나르는 일이 상대적으로 어려웠다는 점으로 결과를 설명한다. Manual은 두 상자를 모두 들어 옮긴다. EdgeRunner는 두 번째 상자를 밀 수 있다. 계획을 정하는 방식과 두 번째 상자를 옮기는 동작이 함께 달라졌으므로, 두 planner에 같은 동작을 쓰게 했을 때의 차이는 이 실험에서 알 수 없다. [§V-C](https://arxiv.org/pdf/2612.29497v1#page=5)

## 추가 분석

여러 동작을 이어야 하는 과제에서 마지막 동작을 먼저 시험하면, 학습할 skill이 다음 제어기에 어떤 상태를 넘겨야 하는지 구체적으로 정할 수 있다.

**한계(저자).** 학습이 끝나기까지 수십 시간이 걸릴 수 있으며, 실제 상황을 충실히 재현하는 시뮬레이터와 목표를 명시적으로 판정할 함수가 필요하다. [§VI](https://arxiv.org/pdf/2612.29497v1#page=5)

**확인 제안.** G1이 장애물을 치운 직후의 상태를 저장하고 각 상태에서 같은 시간과 재시도 횟수를 허용해 목표 상자를 들어 옮길 때와 밀 때를 비교하되, 첫 시도에 도착한 경우와 복구 후 성공한 경우를 나눠 기록해 볼 수 있다.
