---
layout: paper-brief
nav_exclude: true
section: paper
title: "Body-of-Thought: Benchmarking Agentic Programming with Whole-body Physical Reasoning"
description: "Body-of-Thought agents reached 4/5 on a Unitree G1 box task with fixed control policies. See how the code checks posture and placement separately."
paper_id: "arxiv:2612.37604"
permalink: /paper/p/2612.37604/
comment_id: paper-2612.37604
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Bowen Li", "Ziyong Ma", "Yifan Lin", "Jonathan Li", "Zihan Wang", "Carlton Cort", "Mohammad Shaheer", "Samuel J Chew", "Xinyao Li", "Mayank Mishra", "Alexis Yihong Hao", "Shibo Zhao", "Yuheng Qiu", "Wenshan Wang", "Deva Ramanan", "Shaswot Shresthamali", "Narishige Abe", "Guanya Shi", "Sebastian Scherer"]
affiliations: ["Carnegie Mellon University", "University of Toronto", "UC Berkeley", "Fujitsu"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37604v1
aliases: ["Body-of-Thought", "BoTBench", "BoTSys"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37604v1
  - label: Project
    url: https://jaraxxus-me.github.io/BoTBench/
summary: "Two coding agents each reached four successes in five trials on a Unitree G1 box task after revising programs around fixed control policies. One repair stopped a skill when the robot stood upright, and the next checked whether the box had actually arrived."
summary_ko: "실물 Unitree G1으로 상자를 옮긴 두 coding agent는 control policy를 고정하고 실행 코드를 수정해 각각 5회 중 4회 성공했다. 첫 수정에서는 로봇이 선 자세로 돌아오면 skill을 끝내고, 다음 수정에서는 상자가 목적지에 놓였는지도 확인했다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.benchmark, contribution.system, artifact.benchmark-suite, artifact.evaluation-protocol, family.llm, system.code-as-policy, agent.code-generation, agent.tool-use, embodiment.humanoid, scenario.long-horizon, action.policy-code, goal.generalization]
featured_tags: [contribution.benchmark, topic.agentic-robotics, armmodel.unitree-g1, transfer.real-to-sim, agent.failure-recovery]
conditions:
  - label: "BoTBench · A0 direct joint control · eight IsaacLab tasks, white-box and black-box"
    source: "§III, §V-A, Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, role.controller, modality.language, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "BoTBench · A1 SONIC whole-body tracking and G1 inverse kinematics · both access settings"
    source: "§III, §V-A, Fig. 4"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, role.controller, task.locomotion, task.mobile-manipulation, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "BoTBench · A2 adds a whole-body motion planner · both access settings, including BoxOnTable"
    source: "§III, §V-A–B, Figs. 4 and 6"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, role.planner, system.task-and-motion-planning, task.pick-and-place, task.mobile-manipulation, task.tool-use, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "BoTBench · A3 General RL · task-specific PPO setup and skill composition, both access settings"
    source: "§III, §V-A–B, Fig. 4"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, role.planner, agent.skill-library, learning.online-rl, task.mobile-manipulation, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "BoTBench · A4 Motion RL · reference trajectories for a fixed trainer, including the BoxOnTable lift"
    source: "§III, §V-A–B, Figs. 4 and 6"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, role.planner, agent.skill-library, system.end-to-end-policy, task.pick-and-place, task.mobile-manipulation, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "Climbing · GPT 6.1 Sol A1 and Claude Fable 5.2 A4 · identical starts across IsaacLab and held-out MuJoCo"
    source: "§V-B, Fig. 5"
    tags: [evalenv.simulation, envframework.isaac-lab, sim.mujoco, task.locomotion, exposure.zero-shot, issue.distribution-shift, ablation.frozen-policy, probe.re-evaluation, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout]
  - label: "BoTSys · heavier Obstructions boxes · initial white-box programs on the physical Unitree G1"
    source: "§IV, §V-A and C, Fig. 7 iteration 0"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.unitree-g1, collectionmethod.motion-capture, transfer.sim-to-real, task.mobile-manipulation, task.pick-and-place, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [origin.measured, origin.privileged, use.planner-input]
  - label: "BoTSys · simulate post-placement disturbances from real failure reports, then stress-test skill code"
    source: "§IV, Fig. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, transfer.real-to-sim, robust.force-perturbation, probe.stress-test, agent.skill-library, agent.failure-recovery]
  - label: "BoTSys · Obstructions · four revisions on the physical G1, five trials per agent per round"
    source: "§§IV–VI, Figs. 1–3 and 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.unitree-g1, collectionmethod.motion-capture, collectionmethod.policy-rollouts, transfer.sim-to-real, trainstage.test-time-adaptation, ablation.frozen-policy, role.router, role.planner, role.controller, agent.skill-library, agent.replanning, agent.failure-recovery, action.discrete-skill, execution.closed-loop, task.mobile-manipulation, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [origin.measured, origin.privileged, use.planner-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
figures:
  - image: /paper/p/2612.37604/images/fig-1-overview.webp
    alt:
      en: "Twenty simulated humanoid scenes above a G1 clearing two obstructions and moving a target box."
      ko: "BoTBench의 humanoid simulation 20개 장면과 실물 G1이 두 장애물을 치운 뒤 목표 상자를 옮기는 과정."
    caption:
      en: "Follow the second obstruction along the lower timeline. Someone puts it back after the robot clears the area. The robot has to return to a step it already completed."
      ko: "아래 timeline에서 두 번째 장애물을 따라가 보자. 로봇이 공간을 비운 뒤 사람이 장애물을 다시 갖다 놓자 이미 마친 단계로 돌아간다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.37604v1#page=1
  - image: /paper/p/2612.37604/images/fig-3-skill-and-planner.webp
    alt:
      en: "Two deployment failures lead to a joint-position check inside the skill and a box-position check inside the planner."
      ko: "두 차례 실물 배포에서 겪은 실패가 skill의 관절 위치 검사와 planner의 상자 위치 검사로 이어진다."
    caption:
      en: "Follow the ROS bag arrows to the changed code. Iteration 1 keeps the original reasoning program. Iteration 2 keeps the revised skill and changes the decision to call it again."
      ko: "ROS bag 화살표를 따라가면 첫 수정에서는 기존 reasoning program을 유지하고, 두 번째 수정에서는 앞서 고친 skill을 유지한 채 재호출 조건을 바꾼다."
    locator: "Fig. 3 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.37604v1#page=3
  - image: /paper/p/2612.37604/images/fig-4-tools.webp
    alt:
      en: "IsaacLab success rates for five tool configurations, grouped by task difficulty and access to simulator code."
      ko: "IsaacLab에서 도구 구성 5종의 success rate를 task 난도와 simulator 코드 열람 여부에 따라 나눈 표."
    caption:
      en: "Keep the model and difficulty column fixed as you move from A2 to A3 or A4. Each environment supplies ten new starts. Only two models have rows for the RL tools."
      ko: "모델과 난도 열을 고정하고 A2에서 A3 또는 A4로 내려가 보자. 각 환경에서 새 초기 상태 10개를 시험했고 RL 도구를 쓴 행은 두 모델에만 있다."
    locator: "Fig. 4 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37604v1#page=4
  - image: /paper/p/2612.37604/images/fig-5-climbing.webp
    alt:
      en: "A jumping A1 policy and a walking A4 policy reach the top in IsaacLab and fall backward in MuJoCo."
      ko: "IsaacLab에서 점프로 올라간 A1 policy와 걸어서 올라간 A4 policy가 MuJoCo에서 뒤로 넘어진다."
    caption:
      en: "Read down each column to keep the policy and starting state fixed across simulators. Moving horizontally changes both the model and the tools."
      ko: "각 열을 위에서 아래로 읽으면 같은 policy와 초기 상태에서 simulator가 바뀐다. 좌우를 비교하면 모델과 도구가 함께 바뀐다."
    locator: "Fig. 5 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.37604v1#page=5
  - image: /paper/p/2612.37604/images/fig-7-obstructions.webp
    alt:
      en: "Five hardware trials per point for two agents over the initial deployment and four revisions."
      ko: "초기 배포와 네 번의 수정에서 두 agent의 실물 trial 5회씩을 점 하나로 표시한 그래프."
    caption:
      en: "One trial moves a point by 20 percentage points. The green and blue curves both dip before they meet at four successes in five trials."
      ko: "trial 한 번의 성패가 20%p를 바꾼다. 녹색과 파란색 모두 중간에 success rate가 떨어졌다가 마지막에 5회 중 4회 성공으로 만난다."
    locator: "Fig. 7 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.37604v1#page=5
---

## At a Glance

- **Problem.** A humanoid can put a box down and then lose its balance. A planner that sees only the end of a carry skill can miss both a fall and a misplaced box.
- **Contribution.** BoTBench tests what coding agents can build for a 43-joint humanoid. BoTSys lets them revise their programs after watching a physical Unitree G1 try the task.
- **Novelty.** In simulation the authors vary access to motion tracking, planning, controller training and task code. On hardware the agents change how they call and stop skills while keeping the control policies fixed.
- **Evidence.** Two successful climbing policies failed every trial in a second simulator. On a separate box task, both agents reached 4/5 on the real G1 within four rounds of revision.
- **Limitation.** The authors tested eight of 20 domains in simulation and one on hardware. The G1 received object state from motion capture.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### When the robot stands up, where is the box?

A person puts a box back in an area the G1 just cleared. The robot was already heading for its target. It now has to move the obstacle again. After a failed attempt, the robot recovers and resumes carrying. Later someone pushes the target box, forcing another change of plan. By the end of the seven-minute sequence the target is on the marked platform. This is one illustrated run of **Obstructions**, a task in which the robot must make room for the delivery as well as carry it out. [Fig. 1](https://arxiv.org/pdf/2612.37604v1#page=1) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

That sequence shows what the program can do **during a trial**. To see what the coding agent changes **between deployments**, follow the shorter example in Figure 3. Each agent starts with a program developed with access to the simulated task code and a set of supplied control policies. The real boxes are heavier. BoTSys uses ROS 2 to record the robot’s messages in ROS bags, files the agent can inspect to reconstruct a failure. It can reproduce the event in simulation, test a repair and deploy the revised code for another batch of trials. [§IV](https://arxiv.org/pdf/2612.37604v1#page=4)

The agent has two places to make a repair. A reasoning program uses the current scene and execution history to choose a skill and arguments such as a target pose. Each skill reads the observations it needs and sends targets for proportional and derivative control to a common command router. The router coordinates the planner and controller, which run at different rates, and handles fallback and emergency stops. The agent can edit the reasoning program and the skill code. The router and perception services stay read-only. These trials use known object assets and low-dimensional state from OptiTrack motion capture. [Fig. 2 and §IV](https://arxiv.org/pdf/2612.37604v1#page=3) · [Footnote 2 and §V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

{% assign repair = page.figures[1] %}
{% include paper-figure.html figure=repair lang="en" %}

**First repair.** The robot loses balance after putting the box down. The agent applies external disturbance forces in simulation to reproduce the problem and tests an early stop. While the carrying policy runs, the skill reads the joint positions and computes each joint’s absolute deviation from its standing reference. If the largest deviation is within tolerance, the skill returns `terminal` to the router. Otherwise it reads a fresh observation and continues. Normal completion also returns `terminal`. The authors leave the tolerance unspecified. [Fig. 3](https://arxiv.org/pdf/2612.37604v1#page=3) · [§IV](https://arxiv.org/pdf/2612.37604v1#page=4)

**Second repair.** A later skill execution fails. The robot could finish upright with the box still outside the target region. The revised planner checks the position of the box before calling the skill and reads it again after every return. If the box is outside the region, the planner calls the placement skill again. If it is inside, the loop ends. The pseudocode gives no retry limit. The joint check can shorten a motion, while the box check decides whether there is work left to do. [Fig. 3](https://arxiv.org/pdf/2612.37604v1#page=3)

Compare [InterHarness’s checks after a simulated G1 delivery](/paper/p/2612.29980/). A violation during the walk away can disqualify a whole trajectory from its dataset. In BoTSys the new check can send the robot back for the box while the trial is still running.

### What can the agent build before deployment?

BoTBench supplies a task description and a simulated humanoid with a 43-dimensional action space. The program can retain a history of states and actions. Reaching the goal for the first time within the step budget earns one point. An episode that never reaches it earns zero. Clearing an obstacle earns no partial credit. In the **white-box** track the agent can read the implementation, including the goal test. In the **black-box** track it must infer that test from the description, observations and feedback through an API. Both tracks use privileged simulator state. Hiding the task code still leaves that information available. [§III and footnote 1](https://arxiv.org/pdf/2612.37604v1#page=3)

Each method gets 48 hours of wall time and a $20 token budget on a node with eight NVIDIA H200 GPUs. The authors restrict the files and tools each agent can access. Every configuration still needs a program that decides how to use what it has. [§III](https://arxiv.org/pdf/2612.37604v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

| Configuration | What the agent can use |
| --- | --- |
| A0 · Direct Control | Write joint commands without a pretrained controller. |
| A1 · SONIC WBT | Add a tracker for whole-body motions and inverse kinematics to find G1 joint configurations for target poses. |
| A2 · Planner | Add a whole-body motion planner to A1. |
| A3 · General RL | Start from A2, compose skills and set observations, rewards, termination, curricula and training parameters for proximal policy optimization (PPO). |
| A4 · Motion RL | Start from A2 with the same skill interface as A3. Supply a body trajectory and optionally an object trajectory to a fixed motion-tracking trainer. |

A3 and A4 give the agent different ways to specify what a new controller should learn. A3 can change the reward for a lift. A4 can show the trainer the lift it wants through a reference motion. Both routes permit additional reinforcement learning (RL) in simulation. On the physical G1, the revisions leave the learned control policies fixed. [§VI](https://arxiv.org/pdf/2612.37604v1#page=5)

## What the Benchmark Reveals

### How often did the robot manage the lift?

In **BoxOnTable**, a box starts on the floor, sometimes under the table. The robot must lift it onto the tabletop. With SONIC and a planner, Claude Fable 5.2 never lifts the box in the authors’ example. Given A4, the agent writes a reference motion and trains a dedicated controller. The robot lifts the box and places it on the table. Figure 6 shows one successful lift and leaves the frequency of that outcome open. [Fig. 6 and §V-B](https://arxiv.org/pdf/2612.37604v1#page=5)

The authors freeze each solution and test ten unseen initial configurations per environment in IsaacLab. They pool the trials by difficulty. Two easy tasks give 20 starts, three medium tasks give 30 and three hard tasks give 30. The hard group includes moving objects into a basket, sweeping debris into a bin and rearranging a fridge. Some objects must be pushed, and the sweeping task makes a broom and dustpan available. [§V-A and Fig. 4](https://arxiv.org/pdf/2612.37604v1#page=4)

{% assign tools = page.figures[2] %}
{% include paper-figure.html figure=tools lang="en" %}

For Claude Fable 5.2 with access to task code, medium success rises from 0% with A2 to 33% with A4. The 33% pools BoxOnTable, ChairRearrangement and Climbing across 30 starts. The paper gives no separate success rate for lifting the box. A3 reaches 67% on that same group. With task code hidden, A3 and A4 both reach 67%. All four of those RL results fall to 0% on the hard group. [Fig. 4](https://arxiv.org/pdf/2612.37604v1#page=4)

Adding the tracker and inverse kinematics also has different effects across models. On the two easy tasks, Tossing and Obstructions, Claude’s white-box score rises from 45% with A0 to 90% with A1. GPT 6.2 Sol goes from 85% to 60% under the same change. Figure 4 reports GPT 6.1 Sol only through A2. Its best hard score, 10% with white-box direct control, amounts to three successes in 30 starts. For another approach to direct control, [AGenCode lets a G1 box-carrying program simulate possible futures using the full simulator state](/paper/p/2612.20951/).

### What survives a change of physics?

In **Climbing**, the robot must ascend three to five tall blocks. The authors selected two successful solutions and kept each policy, scene and starting robot state fixed. MuJoCo was unavailable during development. In IsaacLab, GPT 6.1 Sol with A1 jumps to the top and Claude Fable 5.2 with A4 walks up. In MuJoCo the jumper flips backward and the walker tips backward. Both fail every reported episode. [Fig. 5 and §V-B](https://arxiv.org/pdf/2612.37604v1#page=5)

{% assign climb = page.figures[3] %}
{% include paper-figure.html figure=climb lang="en" %}

The ten unseen starts in Figure 4 test a change of initial conditions within IsaacLab. Figure 5 holds the start fixed and changes the simulator. The authors give no count of MuJoCo trials, and they do not isolate any particular contact parameter. Both policies proved sensitive to the change, and the two examples leave open how often that happens across the suite.

### How much changed on the G1?

For **Obstructions** each point in Figure 7 represents five physical trials per agent. The counts below follow from the plotted percentages. The figure labels the hardware series GPT 6.2 Astra, while Figure 4 and the implementation section use GPT 6.2 Sol. The paper leaves their relationship unclear. [Fig. 7 and §V-C](https://arxiv.org/pdf/2612.37604v1#page=5) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

| G1 with OptiTrack | Initial | Revision 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| GPT 6.2 Astra | 0/5 | 1/5 | 3/5 | 2/5 | 4/5 |
| Claude Fable 5.2 | 2/5 | 0/5 | 2/5 | 4/5 | 4/5 |

{% assign rounds = page.figures[4] %}
{% include paper-figure.html figure=rounds lang="en" %}

The green curve marks early stopping at revision 1 and retrying at revision 2. The authors link both dips to overly strict conditions for running a skill. One fewer success explains the entire drop from 60% to 40% on the green curve. The final 80% describes one batch per agent after repeated feedback on the same task. The authors do not test early stopping and retrying independently under matched conditions. [Fig. 7](https://arxiv.org/pdf/2612.37604v1#page=5)

## Further Analysis

BoTSys suggests logging the robot’s posture when a skill returns alongside the object state that determines whether to try again. The two records could separate a balance problem from a missed delivery.

**Limitation (authors).** When to use hardware feedback to fine-tune the control policies remains open. [§VI](https://arxiv.org/pdf/2612.37604v1#page=5) · [How Thinker-RSI updates models after revising checks in simulation](/paper/p/2612.18668/)

**Proposed check.** On fresh, matched box layouts, test all four combinations of early stopping and retrying with the same controller and time budget, recording falls after release and boxes left outside the region separately.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 휴머노이드는 상자를 내려놓은 직후에 균형을 잃을 수 있다. 운반 skill의 종료 신호만으로는 로봇이 넘어졌는지, 상자가 엉뚱한 곳에 놓였는지 알기 어렵다.
- **기여.** BoTBench는 coding agent가 관절 43개를 갖춘 휴머노이드로 어떤 동작을 구현할 수 있는지 평가한다. BoTSys에서는 실물 Unitree G1의 실행 기록을 보고 프로그램을 고친다.
- **Novelty.** Simulation에서는 motion tracking, planning, controller 학습 도구와 task 코드에 대한 접근 권한을 바꾼다. 실물에서는 control policy를 고정하고 skill을 부르거나 끝내는 조건을 고친다.
- **검증.** 계단을 오르던 두 policy는 simulator를 바꾸자 매번 실패했다. 별도의 실물 상자 운반 task에서는 두 agent 모두 네 차례 수정 이내에 5회 중 4회 성공했다.
- **한계.** 전체 20개 task 중 simulation에서 8개, 실물에서 1개를 평가했다. 실물 G1은 motion capture로 물체 상태를 제공받았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 로봇이 일어섰을 때 상자는 어디에 있을까?

G1이 장애물을 치우고 목표 상자를 향해 걷기 시작했다. 그런데 사람이 방금 치운 상자를 제자리에 돌려놓는다. 로봇은 돌아가서 다시 길을 비워야 한다. 첫 시도에서 동작이 실패하지만 자세를 회복한 뒤 운반을 재개한다. 이번에는 사람이 목표 상자를 밀어 위치가 달라지자 다시 계획을 바꾼다. 약 7분에 걸친 실행이 끝날 무렵 목표 상자가 표시된 받침대 위에 놓인다. 이 장면은 상자를 운반할 자리까지 직접 확보해야 하는 **Obstructions**의 실행 예시다. [Fig. 1](https://arxiv.org/pdf/2612.37604v1#page=1) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

여기까지가 **한 번의 trial 안에서** 프로그램이 상황에 대응하는 과정이다. **한 차례 배포를 마친 뒤** coding agent가 프로그램을 어떻게 바꾸는지는 Fig. 3의 짧은 예시에서 볼 수 있다. 두 agent 모두 simulation에서 task 코드를 읽을 수 있는 조건으로 작성한 프로그램과 제공받은 control policy로 출발한다. 실물에서 옮길 상자는 더 무겁다. BoTSys는 ROS 2로 로봇이 주고받은 메시지를 ROS bag 파일에 담는다. Agent는 이 기록으로 실패 당시 상황을 파악하고 simulation에 비슷한 사건을 추가한다. 고친 코드가 그 상황을 견디는지 시험한 다음 G1에 다시 배포해 다음 묶음의 trial을 진행한다. [§IV](https://arxiv.org/pdf/2612.37604v1#page=4)

Agent가 고칠 수 있는 곳은 두 군데다. 첫째는 현재 장면과 지금까지의 실행 기록을 읽고 어떤 skill을 호출할지, 목표 자세를 어떻게 지정할지 정하는 reasoning program이다. 둘째는 그 호출을 받아 동작을 실행하는 skill 코드다. 각 skill은 필요한 관측을 골라 읽고 비례·미분 제어에 쓸 목표값을 공통 command router로 보낸다. Router는 서로 다른 주기로 작동하는 planner와 controller의 출력을 조율하고, 비상 정지와 예비 동작 전환을 담당한다. Agent는 router와 perception 서비스에 읽기 권한만 갖는다. 이 실험에서는 물체 모델을 미리 제공했고, OptiTrack motion capture에서 얻은 저차원 상태를 사용했다. [Fig. 2와 §IV](https://arxiv.org/pdf/2612.37604v1#page=3) · [각주 2와 §V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

{% assign repair = page.figures[1] %}
{% include paper-figure.html figure=repair lang="ko" %}

**첫 번째 수정.** 로봇이 상자를 내려놓은 직후 균형을 잃었다. Agent는 simulation에 외력을 가해 문제를 재현하고 skill을 일찍 끝내는 조건을 시험한다. 운반 policy가 실행되는 동안 skill은 관절 위치를 읽어 똑바로 섰을 때의 기준값과 얼마나 다른지 관절마다 절댓값으로 구한다. 가장 큰 오차가 허용 범위 안에 들면 router에 `terminal`을 반환한다. 어느 한 관절이라도 허용 범위를 벗어나면 새 관측을 읽고 계속 실행한다. Policy가 정상적으로 끝나도 같은 `terminal`이 돌아간다. 허용 오차의 수치는 논문에 없다. [Fig. 3](https://arxiv.org/pdf/2612.37604v1#page=3) · [§IV](https://arxiv.org/pdf/2612.37604v1#page=4)

**두 번째 수정.** 다음 배포에서는 skill 실행 자체가 실패한다. 로봇이 선 자세로 돌아와도 상자는 여전히 목표 구역 밖에 남아 있을 수 있다. 수정한 planner는 skill을 호출하기 전과 호출을 마치고 돌아올 때마다 상자 위치를 새로 읽는다. 상자가 목표 구역 밖에 있으면 놓기 동작을 다시 호출한다. 상자가 구역 안에 들어와 있으면 반복을 끝낸다. 의사 코드에는 재시도 횟수 제한이 없다. 관절 검사는 한 동작을 짧게 끝낼 수 있게 해 주고, 상자 검사는 아직 할 일이 남았는지 결정한다. [Fig. 3](https://arxiv.org/pdf/2612.37604v1#page=3)

[InterHarness가 simulation에서 G1의 배달을 마친 뒤 적용하는 검사](/paper/p/2612.29980/)와 비교해 보자. 배달 후 걸어 나갈 때 발이 미끄러져 기준을 어기면 배달 과정 전체가 dataset에서 빠질 수 있다. BoTSys에서 새로 넣은 검사는 같은 trial이 진행되는 동안 로봇을 상자가 있는 곳으로 되돌려 보낼 수 있다.

### 실물 배포 전에 agent는 어디까지 구현할 수 있을까?

BoTBench는 task 설명과 43차원 action을 받는 가상 휴머노이드를 제공한다. 프로그램은 이전 state와 action을 기억할 수 있다. 정해진 step 안에 처음으로 목표를 달성하면 1점, 한 번도 달성하지 못하면 0점이다. 장애물 하나를 치운 데 대한 부분 점수는 없다. **White-box**에서는 agent가 목표 판정 함수까지 포함한 구현 코드를 읽는다. **Black-box**에서는 설명과 API를 통해 얻은 관측, 실행 feedback으로 목표 조건을 추론한다. 두 조건 모두 simulator에서 직접 가져온 저차원 상태인 privileged state를 쓴다. Task 코드를 숨겨도 이 상태 정보는 그대로 주어진다. [§III와 각주 1](https://arxiv.org/pdf/2612.37604v1#page=3)

각 방법에 NVIDIA H200 GPU 8개를 장착한 노드에서 실제 경과 시간 48시간과 20달러의 토큰 예산을 준다. 연구진은 agent가 읽을 수 있는 파일과 쓸 수 있는 도구를 다음과 같이 나눈다. 어떤 조건에서든 가진 도구를 어떤 순서로 쓸지 정하는 프로그램은 직접 짜야 한다. [§III](https://arxiv.org/pdf/2612.37604v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

| 실험 조건 | Agent가 사용할 수 있는 기능 |
| --- | --- |
| A0 · Direct Control | 사전 학습한 controller 없이 관절 명령을 직접 작성한다. |
| A1 · SONIC WBT | 전신 동작을 따라가는 tracker와 목표 자세에 맞는 G1 관절 위치를 구하는 inverse kinematics를 추가한다. |
| A2 · Planner | A1에 전신 motion planner를 추가한다. |
| A3 · General RL | A2에서 출발해 skill을 조합하고 proximal policy optimization(PPO)에 쓸 관측, 보상, 종료 조건, curriculum과 학습 설정을 정한다. |
| A4 · Motion RL | A2에 A3와 같은 skill 조합 기능을 더한다. 학습 설정이 고정된 motion tracker 훈련 도구에 신체 궤적을 주고 필요하면 물체 궤적도 준다. |

A3와 A4는 새 controller에 무엇을 가르칠지 지정하는 방식이 다르다. 예를 들어 A3에서는 상자를 들어 올렸을 때 받는 보상을 바꿀 수 있다. A4에서는 원하는 들기 동작을 reference motion으로 만들어 학습 도구에 보여줄 수 있다. 둘 다 simulation에서 추가로 reinforcement learning(RL)을 수행할 수 있다. 실물 G1에서 프로그램을 거듭 수정할 때는 이미 학습한 control policy를 고정한다. [§VI](https://arxiv.org/pdf/2612.37604v1#page=5)

## 벤치마크에서 드러난 차이

### 상자를 들어 올리는 데 몇 번이나 성공했을까?

**BoxOnTable**에서는 바닥에 있는 상자를 탁자 위로 올려야 한다. 상자는 탁자 밑에서 출발할 수도 있다. 저자가 보여준 사례에서 Claude Fable 5.2는 SONIC과 planner를 갖춘 A2로 상자를 한 번도 들어 올리지 못했다. A4에서는 agent가 직접 reference motion을 설계하고 전용 controller를 학습한다. 로봇은 상자를 들어 탁자에 올려놓는다. Fig. 6은 성공한 동작을 보여 주지만 이 결과가 얼마나 자주 나왔는지는 알려 주지 않는다. [Fig. 6과 §V-B](https://arxiv.org/pdf/2612.37604v1#page=5)

연구진은 완성된 프로그램을 고정하고 IsaacLab의 각 환경에서 처음 보는 초기 상태 10개를 시험한 뒤 난도별로 합산했다. Easy는 두 과제라서 20회, medium과 hard는 각각 세 과제라서 30회씩이다. Hard에는 바구니에 물건 담기, 바닥의 쓰레기를 쓸어 통에 넣기, 냉장고 안 물건 재배치가 들어간다. 집기 힘든 물체를 밀어야 하는 경우가 있고, 청소에는 빗자루와 쓰레받기를 쓸 수 있다. [§V-A와 Fig. 4](https://arxiv.org/pdf/2612.37604v1#page=4)

{% assign tools = page.figures[2] %}
{% include paper-figure.html figure=tools lang="ko" %}

Claude Fable 5.2가 task 코드를 볼 수 있을 때 medium의 success rate는 A2의 0%에서 A4의 33%로 올랐다. 이 33%는 BoxOnTable과 ChairRearrangement, Climbing의 초기 상태 30개를 합산한 값이다. 상자 들기만 따로 집계한 성공률은 논문에 없다. 같은 과제 묶음에서 A3는 67%에 이른다. Task 코드를 숨기면 A3와 A4가 모두 67%다. Hard에서는 이 네 가지 RL 조건 모두 0%에 그쳤다. [Fig. 4](https://arxiv.org/pdf/2612.37604v1#page=4)

Tracker와 inverse kinematics를 함께 제공한 효과도 모델에 따라 달랐다. Easy에 속하는 Tossing과 Obstructions를 합하면 Claude의 white-box 성적은 A0의 45%에서 A1의 90%로 올랐다. 같은 변경을 적용했을 때 GPT 6.2 Sol은 85%에서 60%로 떨어졌다. Fig. 4에서 GPT 6.1 Sol의 결과는 A2까지만 나온다. 이 모델이 hard에서 받은 최고 점수는 white-box로 관절을 직접 제어했을 때의 10%, 곧 30회 중 3회 성공이다. 관절 제어 코드를 직접 쓰는 다른 사례로 [AGenCode의 G1 상자 운반 프로그램이 simulator의 전체 상태로 다음 동작의 결과를 미리 계산하는 방식](/paper/p/2612.20951/)도 참고할 만하다.

### 물리 엔진이 바뀌어도 계단을 오를 수 있을까?

**Climbing**에서는 높은 블록 3~5개로 만든 계단을 올라야 한다. 저자들은 성적이 좋았던 두 해법을 골라 각각의 policy와 장면, 로봇의 초기 상태를 고정했다. 개발 중에는 MuJoCo에 접근할 수 없었다. IsaacLab에서 GPT 6.1 Sol의 A1은 정상까지 뛰어올랐고 Claude Fable 5.2의 A4는 걸어 올라갔다. MuJoCo로 옮기자 점프하던 로봇은 뒤로 뒤집혔고 걷던 로봇은 뒤로 기울어 넘어졌다. 두 policy 모두 보고된 모든 episode에서 실패했다. [Fig. 5와 §V-B](https://arxiv.org/pdf/2612.37604v1#page=5)

{% assign climb = page.figures[3] %}
{% include paper-figure.html figure=climb lang="ko" %}

Fig. 4의 환경별 새 출발점 10개는 IsaacLab 안에서 초기 조건을 바꾼 시험이다. Fig. 5에서는 초기 조건을 그대로 두고 simulator를 바꿨다. 저자들은 MuJoCo에서 몇 번 시험했는지 밝히지 않았고 특정 접촉 파라미터만 바꾼 실험도 제시하지 않았다. 두 policy가 이 변화에 민감했다는 것은 알 수 있다. 전체 과제에서 이런 실패가 얼마나 자주 생기는지는 두 사례로 판단하기 어렵다.

### 실물 G1의 성적은 회차마다 얼마나 바뀌었을까?

실물 **Obstructions**에서 Fig. 7의 점 하나는 agent 한 개가 진행한 trial 5회를 뜻한다. 아래 성공 횟수는 그림의 백분율로부터 환산했다. 실물 그래프에는 GPT 6.2 Astra라는 이름이 적혀 있다. Fig. 4와 구현 설명에서는 GPT 6.2 Sol을 쓴다. 두 표기가 어떤 관계인지는 논문에서 설명하지 않는다. [Fig. 7과 §V-C](https://arxiv.org/pdf/2612.37604v1#page=5) · [§V-A](https://arxiv.org/pdf/2612.37604v1#page=4)

| OptiTrack을 쓴 G1 | 초기 배포 | 수정 1회 | 2회 | 3회 | 4회 |
| --- | --- | --- | --- | --- | --- |
| GPT 6.2 Astra | 0/5 | 1/5 | 3/5 | 2/5 | 4/5 |
| Claude Fable 5.2 | 2/5 | 0/5 | 2/5 | 4/5 | 4/5 |

{% assign rounds = page.figures[4] %}
{% include paper-figure.html figure=rounds lang="ko" %}

녹색 곡선에는 1회차에 조기 종료, 2회차에 실패 후 재시도가 표시돼 있다. 저자들은 두 곡선에서 각각 성적이 떨어진 이유로 skill을 시작하는 조건을 지나치게 엄격하게 정한 점을 든다. 녹색 곡선이 60%에서 40%로 떨어진 차이는 성공 한 건이다. 마지막 80%는 같은 과제에서 반복해서 feedback을 받은 뒤 agent마다 한 묶음씩 시험한 성적이다. 조기 종료와 재시도의 효과를 같은 조건에서 독립적으로 대조한 실험은 없다. [Fig. 7](https://arxiv.org/pdf/2612.37604v1#page=5)

## 추가 분석

BoTSys처럼 skill이 끝나는 순간의 로봇 자세와 재시도 여부를 결정하는 물체 상태를 함께 기록해 볼 만하다. 두 기록이 있으면 균형을 잃은 실패와 상자를 엉뚱한 곳에 둔 실패를 구분할 수 있다.

**한계(저자).** 실물 feedback을 받았을 때 언제 policy까지 fine-tuning해야 하는지는 열린 문제다. [§VI](https://arxiv.org/pdf/2612.37604v1#page=5) · [Thinker-RSI가 simulation에서 검사 기준을 바꾼 뒤 모델도 갱신한 실험](/paper/p/2612.18668/)

**확인 제안.** 처음 보는 상자 배치를 공통으로 쓰고 controller와 시간 예산을 고정한 뒤 조기 종료와 재시도를 켜고 끈 네 조합에서 상자를 놓은 뒤 넘어진 횟수와 상자가 목표 구역 밖에 남은 횟수를 따로 세어 보자.
