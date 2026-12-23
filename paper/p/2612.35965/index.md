---
layout: paper-brief
nav_exclude: true
section: paper
title: "Scaling by Structure: The Champion Solution to the 2026 BEHAVIOR Challenge"
description: "HiPhys-RSI chooses between robot programs and learned policies on 100 simulated BEHAVIOR tasks. Why did three separate pairs of logs pass a stacking test?"
paper_id: arxiv:2612.35965
permalink: /paper/p/2612.35965/
comment_id: paper-2612.35965
date: 2026-12-23
published_on: 2026-12-21
language: en
comments: true
authors: ["Huawei Noah EAI Team"]
affiliations: ["Huawei"]
venue: "arXiv preprint (cs.RO) · 2026 BEHAVIOR Challenge technical report"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.35965v1
aliases: ["HiPhys-RSI", "Hierarchical Physical Recursive Self-Improvement", "The North Star Team", "BEHAVIOR-1K"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.35965v1
summary: "HiPhys-RSI chooses among learned policies and programs refined through practice. It outscored three VLAs on nearly all 100 simulated household tasks, including a wood-stacking task where three separate pairs of logs met the scoring rule."
summary_ko: "HiPhys-RSI는 연습하며 고친 프로그램과 학습한 policy 중 하나를 골라 실행한다. 시뮬레이션 가사 과제 100개 중 거의 전부에서 세 VLA보다 점수가 높았지만, 장작 쌓기에서는 두 개씩 세 쌍을 따로 놓아도 채점 조건을 만족했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.robot-learning, contribution.system, contribution.method, artifact.policy, scenario.long-horizon, task.mobile-manipulation, goal.generalization]
featured_tags: [system.code-as-policy, agent.skill-library, role.router, family.vla, task.mobile-manipulation]
conditions:
  - label: "BEHAVIOR-1K · pipeline construction and refinement on ten fixed training instances per task"
    source: "§§3–4.5 and 6.2, Figs. 1, 3–4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, system.code-as-policy, system.task-and-motion-planning, agent.code-generation, agent.skill-library, agent.tool-use, agent.failure-recovery, mechanism.iterative-refinement, action.policy-code, modality.language, evalenv.simulation, embodiment.mobile-manipulator, execution.closed-loop, protocol.closed-loop-rollout, datasource.robot-demonstrations, datasource.simulation-data, dataunit.video-clip, dataunit.trajectory, metric.task-score]
  - label: "HiPhys-RSI · policy cards route each simulated instance to a program or a VLA"
    source: "§§4.7, 5, 6.1 and 6.6, Figs. 1–2, App. A"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.router, system.hierarchical-policy, system.code-as-policy, family.vla, evalenv.simulation, embodiment.mobile-manipulator, evalcoverage.multi-task-evaluation, protocol.automated-scoring, protocol.closed-loop-rollout, metric.task-score, scenario.multi-stage, task.grasping, task.pick-and-place, task.tool-use, task.pouring]
  - label: "HiPhys-RSI · task-specific VLA candidates trained on demonstrations and program rollouts"
    source: "§§4.6–4.7 and 5, pp. 6–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.architecture-reuse, adapt.input-extension, mechanism.flow-matching, role.executor, trainstage.fine-tuning, trainstage.post-training, traincoverage.single-task-training, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.language-instruction, annotation.action-label, modality.language]
    sensors:
      - [modality.depth, origin.simulated]
  - label: "Meta-1-Epoch · one shared policy trained once through the pooled demonstrations for 100 tasks"
    source: "§§5–6.1, Fig. 2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, system.end-to-end-policy, mechanism.flow-matching, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.simulation-data, evalenv.simulation, embodiment.mobile-manipulator, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "Meta-2-Epochs · another pass over the same pool of demonstrations"
    source: "§§5–6.1, Fig. 2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, system.end-to-end-policy, mechanism.flow-matching, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.simulation-data, evalenv.simulation, embodiment.mobile-manipulator, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "Per-Task Post-Training · task-matched VLA evaluated alone after mixed-data training with 3D information"
    source: "§§4.6, 5 and 6.1, Fig. 2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, system.end-to-end-policy, adapt.input-extension, mechanism.flow-matching, trainstage.post-training, trainstage.fine-tuning, traincoverage.single-task-training, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, evalenv.simulation, embodiment.mobile-manipulator, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score]
    sensors:
      - [modality.depth, origin.simulated]
  - label: "HiPhys-RSI · reported Q versus hidden Q on ten test instances per task"
    source: "§§6.3 and 6.6, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.simulation, exposure.held-out, evalcoverage.multi-task-evaluation, object.occlusion, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score]
  - label: "HiPhys-RSI and VLA · nonexclusive diagnoses from observed execution failures"
    source: "§6.4, Fig. 6 and Appendices B–C"
    tags: [evalenv.simulation, probe.error-analysis, auditoutcome.failure-mode, object.clutter, object.occlusion, task.grasping]
  - label: "Simulated executions · scanner switch, wheelbarrow lift and accessible grasps"
    source: "§6.5, Fig. 7, tasks 92, 74 and 96"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, protocol.qualitative-demo, task.grasping, task.button-pressing, execution.closed-loop]
  - label: "Stacking wood and canning food · goal predicates and partial credit"
    source: "§§6.5–6.6, Figs. 7–8, tasks 58 and 48"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.qualitative-demo, protocol.automated-scoring, issue.metric-validity, task.pick-and-place, object.rigid-object]
figures:
  - image: /paper/p/2612.35965/images/hiphys-rsi-routing.png
    alt:
      en: "The four stages of program refinement, a choice among pipelines and VLAs, and task scores grouped by category."
      ko: "네 단계의 프로그램 수정 과정, pipeline과 VLA 사이의 선택, 범주별로 묶은 task 점수를 나란히 보여 주는 그림."
    caption:
      en: "Follow the loop on the left during development. The middle shows the later choice of executor. The orange trace on the right takes the strongest VLA separately for each task."
      ko: "왼쪽 순환 화살표는 개발 중에 따르는 순서다. 가운데는 이후 실행을 맡길 대상을 고르는 단계다. 오른쪽 주황색 영역은 task마다 가장 점수가 높은 VLA를 골라 표시했다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.35965v1#page=3
  - image: /paper/p/2612.35965/images/manipulation-strategies.jpg
    alt:
      en: "Six simulated sequences show logs, a sprayer, a pan, a scanner, paper bags and a wheelbarrow."
      ko: "장작, 분무기, 팬, 스캐너, 종이봉투, 외바퀴 손수레를 다루는 여섯 가지 시뮬레이션 장면."
    caption:
      en: "In Task 58 at top left, look at the end of the upper log nearest the robot. It can rest on the ground. In Task 92 at middle right, the desk supports the scanner while the robot switches it on."
      ko: "왼쪽 위 Task 58에서 위쪽 장작의 로봇과 가까운 끝은 바닥에 기댈 수 있다. 오른쪽 가운데 Task 92에서는 로봇이 전원을 켜는 동안 책상이 스캐너를 받친다."
    locator: "Fig. 7 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.35965v1#page=12
  - image: /paper/p/2612.35965/images/logs-and-food.jpg
    alt:
      en: "Separate pairs of logs in the yard and food cut on a refrigerator shelf."
      ko: "마당 곳곳에 두 개씩 놓인 장작과 냉장고 선반에서 자른 식재료."
    caption:
      en: "The wide view on the left reveals why a check on each log can miss the shape of the whole pile. On the right, the food changes shape but remains in the refrigerator."
      ko: "왼쪽에서 멀리 보이는 장작 쌍까지 살피면 개별 장작의 접촉 여부로는 전체 더미의 모양을 알기 어려운 이유가 보인다. 오른쪽 식재료는 모양만 바뀌고 냉장고 안에 남는다."
    locator: "Fig. 8 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.35965v1#page=13
  - image: /paper/p/2612.35965/images/task-scores.png
    alt:
      en: "Four circular charts compare two shared VLA checkpoints, task-specific VLAs and HiPhys-RSI across 100 tasks."
      ko: "두 공통 VLA checkpoint, task별 VLA, HiPhys-RSI의 100개 task 점수를 비교하는 원형 그래프 네 개."
    caption:
      en: "Compare the same ID at the same angle across all four panels. The two shared checkpoints are on the left. For the wood task, find 58 in sector B on the right edge of each circle."
      ko: "네 패널의 같은 각도에 놓인 ID를 맞춰 읽는다. 왼쪽 두 패널이 공통 checkpoint다. 장작 쌓기는 각 원의 오른쪽 B 구역에 표시한 58번이다."
    locator: "Fig. 2 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.35965v1#page=8
  - image: /paper/p/2612.35965/images/hidden-q.png
    alt:
      en: "Differences between hidden and reported Q sorted from the largest increase to the largest decrease."
      ko: "Hidden Q에서 reported Q를 뺀 값을 큰 쪽부터 정렬한 막대그래프."
    caption:
      en: "Read down from zero for a drop on hidden instances. Each position represents a task. The far right is Task 78, with a decline exceeding 0.7 Q."
      ko: "0 아래로 뻗은 막대는 비공개 평가에서 점수가 낮아진 경우다. 가로축 한 칸이 한 task다. 맨 오른쪽 Task 78은 Q가 0.7 넘게 떨어졌다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.35965v1#page=10
  - image: /paper/p/2612.35965/images/failure-modes.png
    alt:
      en: "Mirrored bars for ten overlapping failure labels with grasp failures ranked first for both systems."
      ko: "중복 부여가 가능한 실패 유형 열 가지를 좌우로 그린 그래프에서 두 방식 모두 grasp 실패가 1위다."
    caption:
      en: "Lengths encode the percentage for each label. The numbers inside the bars are ranks within a system. Timeout moves from sixth for the VLA to second for HiPhys-RSI."
      ko: "막대 길이는 각 실패 유형의 비율이고 막대 안 숫자는 같은 시스템 안에서의 빈도 순위다. Timeout은 VLA에서 6위, HiPhys-RSI에서 2위다."
    locator: "Fig. 6 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.35965v1#page=10
---

## At a Glance

- **Problem.** A planner can find a collision-free arm motion and still leave a log rolling off its support. A programmer usually has to diagnose the failure and change the placement strategy.
- **Contribution.** HiPhys-RSI uses a coding agent with a frozen vision-language model to revise robot programs between attempts. For a new instance it can send the job to a program or a learned policy.
- **Novelty.** The system saves both a procedure and the conditions under which it broke. Its rollouts also supply training examples for vision-language-action models (VLAs).
- **Evidence.** In the simulated 2026 BEHAVIOR Challenge, the hybrid scored above all three VLA variants on nearly all 100 tasks. The median reconstructed refinement count was 25.5 iterations among tasks with termination records.
- **Limitation.** A robot can satisfy every local contact check while leaving the wood in three separate pairs. The benchmark rewards some arrangements that a person asking for a woodpile would reject.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What keeps a log in place?

Ask a robot to stack wood. It carries a log over to another lying on the ground, aligns the two and opens its gripper. Parallel logs can roll apart. A successful return from the release command tells the programmer very little about whether the logs are still touching a moment later. In Task 58 the team changes what supports the load. The robot turns the carried log across the lower one at a right angle and releases it slightly toward itself. One end lands on the lower log and the other on the ground. Gravity now helps keep the two in contact. [§6.5, p. 11](https://arxiv.org/pdf/2612.35965v1#page=11)

The team credits both agent proposals and human guidance for its strategies. The report gives no edit history that would tell us who thought of rotating the log. To follow the example, separate three decisions. What should the program do during a run? What should the agent change before the next run? And what will the evaluator accept at the end? [§§4.2–4.4, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5)

### From an individual attempt to a reusable program

In hierarchical physical recursive self-improvement (HiPhys-RSI), the team draws ten initial configurations per task from the BEHAVIOR-1K training environments and keeps each set fixed. The agent gets the task and its success conditions, reference videos and trajectories, access to the environment and a library of robot tools. It explores a few of those configurations by choosing calls itself. The resulting trace records which inputs the next tool needs and which observable changes justify advancing to the next step. [§§3–4.1, pp. 3–4](https://arxiv.org/pdf/2612.35965v1#page=4)

The agent writes an initial pipeline using those dependencies. Perception can supply a target to a planner, which produces a trajectory for a controller. The code converts the data between interfaces, remembers the current stage and decides when to check the scene again. Task 92 illustrates the timing. With the scanner supported by a desk, the robot switches it on and checks that the button turns green. To slide it toward the laptop, the robot tilts its closed hand and moves the base sideways. If the scanner is too far away or poorly positioned for sliding, the procedure picks it up and carries it. The program itself handles that branch within the rollout. [§4.2, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5) · [§6.5, Fig. 7](https://arxiv.org/pdf/2612.35965v1#page=11)

{% assign strategies = page.figures[1] %}{% include paper-figure.html figure=strategies lang="en" %}

Between runs, the coding agent compares logs and tool outputs with the video and task outcome. Imagine seeing the log roll away after the gripper opens. The agent could try a different release angle. If the planner never found a path to that pose, the revised release might never run. The paper does not give a detector or a numerical threshold for deciding when a log has settled. An edit can change an argument, a tool implementation, the order of operations or a recovery branch. The coding agent and its vision-language model keep their weights fixed. [§§4.3–4.4](https://arxiv.org/pdf/2612.35965v1#page=5)

To decide whether to keep refining, the team computes the mean task score over the fixed training set after an edit and subtracts the previous mean. By default, ten consecutive gains below 0.02 stop refinement. A single small gain leaves room to try a different strategy. The team can adjust both settings by task, and exhausting the computation or interaction budget also ends development. The ten configurations define the evaluation set for an edit. The ten consecutive edits define the default patience window. [§4.4, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5)

### What the next robot run inherits

A later pipeline can call an earlier one as a tool, then test it on its own training configurations. The system keeps the known operating conditions and failure cases with the code. Each program and learned policy also gets a **policy card** describing its requirements, capabilities and history of success under different conditions. Program cards include documented corner cases. At inference the agent matches the incoming instance to those records, chooses an executor and lets it run. The scanner’s slide-or-carry decision happens inside one executor. Choosing that executor happens earlier. Training runs supply updates to the cards. [§§4.5–4.7, p. 6](https://arxiv.org/pdf/2612.35965v1#page=6)

There is a second route from a successful maneuver to a later attempt. The team pairs a pipeline’s observations and actions with the task instruction and mixes these trajectories with the original demonstrations. A VLA can learn from those examples and later compete for the same assignment as the program that produced them. The report leaves open how often the router selected each candidate. [§4.6 and §5, pp. 6–7](https://arxiv.org/pdf/2612.35965v1#page=6)

### When do six logs count as a stack?

Return to the final state of Task 58. The evaluator asks whether each log touches another log. Three separate pairs satisfy that condition even when there is empty space between the pairs. Turning a log across its support solves a real stability problem. Repeating that maneuver in separate locations also exposes a missing requirement in the score. The authors call this a clear case of benchmark hacking. [§6.6, p. 12](https://arxiv.org/pdf/2612.35965v1#page=12)

Task 48 is harder to judge. The robot dices food inside the refrigerator and earns partial credit. It leaves the diced food on the shelf, missing the goals for transferring it to a bowl. Cutting in place could be a useful first step, but a final image cannot tell us whether the procedure would ever go further. The authors leave that interpretation open. [Fig. 8, pp. 12–13](https://arxiv.org/pdf/2612.35965v1#page=13)

{% assign goals = page.figures[2] %}{% include paper-figure.html figure=goals lang="en" %}

## Operating Conditions

### What does one more epoch buy?

The team used the official evaluator and matched task-execution budgets across methods in simulation. The 100 tasks span eight groups, from mobile retrieval to changing an object’s form. The examples include a robot moving its base and lifting a wheelbarrow with both hands. The report leaves the robot model, camera mounts, control rate and action dimensions unspecified. It gives ten hidden test instances per task but no separate trial count for each bar in Figure 2. [§§6.3–6.6](https://arxiv.org/pdf/2612.35965v1#page=10) · [Appendix A](https://arxiv.org/pdf/2612.35965v1#page=18)

The team based all three VLAs on the 2025 winning design, which uses pretrained π₀.₅ weights. That design uses correlated noise for flow matching, learns how to mix attention across layers between the visual backbone and the action expert, and predicts the task stage to condition actions. Here an epoch means one pass over the pooled demonstrations from all 100 tasks. [§5, pp. 6–7](https://arxiv.org/pdf/2612.35965v1#page=6)

| BEHAVIOR-1K simulation | What the robot runs | Per-task scores in [Fig. 2](https://arxiv.org/pdf/2612.35965v1#page=8) |
| --- | --- | --- |
| Meta-1-Epoch | One shared policy after one pass | Reference checkpoint for specialization |
| Meta-2-Epochs | One shared policy after two passes over the same data | Limited overall gain |
| Per-Task Post-Training | A separate policy for each task, initialized from Meta-1-Epoch | Gains on individual tasks, especially visible in general placement |
| HiPhys-RSI | A program or a VLA selected for the instance | Higher scores across all eight groups, with exceptions on individual tasks |

{% assign scores = page.figures[3] %}{% include paper-figure.html figure=scores lang="en" %}

**My count from Figure 2.** I matched task IDs across the four plots and compared the length of each red bar with the longest of its three VLA counterparts. HiPhys-RSI led on 93 tasks. The task-specific VLA led on IDs 20, 45, 66, 76, 85 and 86. All four bars had zero length on ID 49. This counts score comparisons. It gives no count of completed tasks. For Task 58, the red bar extends beyond 0.75 while the longest VLA bar reaches roughly 0.5, even with the ambiguity about what constitutes a pile. [Fig. 2, p. 8](https://arxiv.org/pdf/2612.35965v1#page=8)

Only the two shared checkpoints answer the question about another pass over the same data. The task-specific policies also change which tasks share weights, mix in program trajectories and use depth and robot-relative geometry during training. Their gains cannot tell us how much the generated examples contributed on their own. The hybrid adds another choice at execution. A comparison with that system includes the effect of routing as well as the quality of its programs. [§§5–6.1, p. 7](https://arxiv.org/pdf/2612.35965v1#page=7)

### What happens when the initial scene changes?

Pipeline development has its own cost. Among tasks with termination records the reconstructed median was 25.5 refinement iterations, with some tasks above 125. General placement took a median of 18 iterations, mobile retrieval 37 and tool use 44.5. In tool use a stable grasp must also leave the tool oriented to do useful work on contact. The authors caution that some groups are small. One edit can require multiple executions, so these counts cannot be read as demonstration counts. [§6.2, Figs. 3–4](https://arxiv.org/pdf/2612.35965v1#page=9)

The task score Q measures progress against the benchmark’s goal conditions. Figure 5 subtracts the reported Q from Q on instances kept hidden throughout development. Counting the signs of those differences, I get 70 decreases, 11 ties and 19 increases. Most drops were smaller than 0.2. A task with few scoring conditions can lose much of its score over a single miss, and ten test instances leave room for sampling variation. This tests new starting conditions for familiar tasks. [§6.3, Fig. 5](https://arxiv.org/pdf/2612.35965v1#page=10)

{% assign hidden = page.figures[4] %}{% include paper-figure.html figure=hidden lang="en" %}

A larger object in a cabinet may hide the target from every accessible viewpoint. Even after detection, repeated path searches through a narrow gap can consume the time left to grasp it. [§6.4, p. 11](https://arxiv.org/pdf/2612.35965v1#page=11)

Another BEHAVIOR-1K agent, [MobileRUA, changes its stance after a blocked reach for a toolbox handle](/paper/p/2612.14377/). Its public test uses one episode per task.

Grasp failure ranked first for both HiPhys-RSI and the VLA in Figure 6, at 32.7% and 47.2% respectively. Timeout ranked second for HiPhys-RSI at 32.4% and sixth for the VLA at 11.5%. A failed search can receive both navigation and timeout labels. The authors leave cases without observable evidence unclassified, and the chart supplies neither raw counts nor a specific VLA checkpoint. These percentages describe failure labels. They cannot tell us the probability that a randomly selected rollout times out. [Fig. 6](https://arxiv.org/pdf/2612.35965v1#page=10) · [Appendix B, pp. 18–19](https://arxiv.org/pdf/2612.35965v1#page=19)

{% assign failures = page.figures[5] %}{% include paper-figure.html figure=failures lang="en" %}

## Further Analysis

The useful part of the log maneuver is the way it recruits the ground as a support. I would preserve that option when revising the scoring rule.

**Limitation (authors).** The contact test accepts three disconnected pairs, and a rule that insists on copying the demonstration could also reject valid alternatives. [§6.6](https://arxiv.org/pdf/2612.35965v1#page=12)

**Proposed check.** Rescore the same final scenes with an additional requirement that every log be reachable from every other through a chain of contacts, then ask independent raters which connected arrangements still fall short of a woodpile.

### Related Papers

- [How ASPIRE traces a failed approach to a radio and saves a repair for later tasks](/paper/p/2607.00272/)
- [How Agentic Data Curation uses student failures to revise the demonstrations a program generates](/paper/p/2612.06252/)
- [How RoboRSIBench scores partial progress and an agent’s own decision to stop separately](/paper/p/2612.25122/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Planner가 충돌 없는 팔의 경로를 찾아도 내려놓은 장작이 굴러떨어질 수 있다. 보통은 사람이 실패 원인을 짚고 놓는 방식을 다시 설계한다.
- **기여.** HiPhys-RSI에서는 vision-language model을 고정한 coding agent가 실행과 실행 사이에 로봇 프로그램을 고친다. 새 장면에서는 프로그램과 학습한 policy 중 하나를 골라 일을 맡긴다.
- **핵심 설계.** 절차를 저장할 때 그 절차가 실패한 조건도 기록한다. 실행 중에 얻은 관측과 동작은 vision-language-action model(VLA)의 학습 예시로도 쓴다.
- **검증.** 2026 BEHAVIOR Challenge 시뮬레이션에서 최종 시스템은 100개 과제 중 거의 전부에서 세 VLA보다 높은 점수를 냈다. 종료 기록이 남은 과제에서 복원한 수정 횟수의 중앙값은 25.5회였다.
- **한계.** 장작 두 개씩을 세 곳에 따로 놓아도 접촉 조건은 모두 충족한다. 장작을 한 더미로 쌓아 달라고 한 사람이 받아들이기 어려운 결과에도 점수를 줄 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 무엇이 장작을 받쳐 주는가

로봇이 장작을 집어 바닥에 놓인 다른 장작 위로 나른다. 아래 장작과 나란히 방향을 맞춘 뒤 gripper를 벌리면 위에 놓은 장작이 굴러떨어지기 쉽다. 손을 펴라는 명령이 정상적으로 끝났다는 기록만 보고 잠시 뒤에도 두 장작이 맞닿아 있는지 알기는 어렵다. Task 58에서 연구팀은 위쪽 장작의 무게를 받치는 방식을 바꿨다. 로봇이 손에 든 장작을 아래 장작과 직각이 되게 돌리고 자기 쪽으로 조금 당겨 놓는다. 한쪽 끝은 아래 장작에, 다른 끝은 땅에 기댄다. 이 자세에서는 중력이 두 장작의 접촉을 유지하는 데 도움이 된다. [§6.5, p. 11](https://arxiv.org/pdf/2612.35965v1#page=11)

연구팀은 agent가 전략을 제안했고 사람도 수정을 도왔다고 밝힌다. 장작을 돌려 놓자는 발상을 누가 처음 냈는지 알려 줄 수정 이력은 공개하지 않았다. 여기서 세 가지 판단을 구분해 보자. 실행 도중 프로그램은 무엇을 확인하는가? 다음 실행 전에 agent는 어느 부분을 고치는가? 끝으로 채점기는 어떤 상태를 목표 달성으로 인정하는가? [§§4.2–4.4, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5)

### 한 번의 시도를 다시 쓸 수 있는 프로그램으로 옮기기

연구팀은 이 절차를 hierarchical physical recursive self-improvement(HiPhys-RSI)라고 부른다. 먼저 과제마다 BEHAVIOR-1K 학습 환경에서 초기 배치 열 개를 뽑아 고정한다. Agent가 처음 받는 것은 지시와 성공 조건, 참고할 시연 영상과 궤적, 직접 시험해 볼 환경과 로봇 도구 모음이다. 열 개 중 일부 배치에서는 agent가 직접 도구를 하나씩 골라 호출한다. 결과가 돌아오면 관측과 반환값을 보고 다음 동작을 정한다. 이때 남긴 기록을 따라가면 어떤 값을 다음 도구에 넘겨야 하는지, 물체나 로봇의 상태가 어떻게 바뀌어야 다음 단계로 넘어갈 수 있는지 드러난다. [§§3–4.1, pp. 3–4](https://arxiv.org/pdf/2612.35965v1#page=4)

Agent는 이 의존 관계를 코드로 옮겨 첫 pipeline을 만든다. 예를 들어 perception 모듈이 찾은 목표 위치를 planner에 넘기면 planner가 궤적을 계산하고 controller가 이를 따라 움직인다. 프로그램은 앞 모듈의 출력을 다음 모듈이 받는 형식으로 바꾸고 현재 단계를 기억하며 언제 장면을 다시 확인할지 정한다. [§4.2, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5)

Task 92의 스캐너 설치 과정에서 확인 시점이 잘 보인다. 로봇은 책상이 스캐너를 받치고 있을 때 먼저 전원을 켠 뒤 버튼이 초록색으로 바뀌었는지 본다. 그다음 닫은 손을 비스듬히 대고 이동 베이스를 옆으로 움직여 스캐너를 노트북 쪽으로 민다. 너무 멀거나 밀기 어려운 위치에 있으면 스캐너를 집어 나른다. 실행 중 이 두 동작 중 무엇을 택할지는 프로그램 안에 작성해 둔 분기에서 정한다. [§6.5, Fig. 7](https://arxiv.org/pdf/2612.35965v1#page=11)

{% assign strategies = page.figures[1] %}{% include paper-figure.html figure=strategies lang="ko" %}

한 번의 실행이 끝나면 coding agent가 실행 로그와 도구 반환값을 영상 및 과제 결과와 대조한다. 장작 예로 진단 과정을 생각해 보자. 영상에 손을 벌린 뒤 장작이 굴러가는 모습이 남았다면 어디에 어떤 방향으로 놓았는지 살펴볼 만하다. 반면 놓을 자세까지 경로를 찾지 못했다면 장작을 놓는 각도부터 바꿔도 그 코드를 실행할 기회가 없을 수 있다. 이는 두 종류의 기록을 함께 읽는 방법을 설명한 예다. 논문에는 장작이 멈췄다고 판단하는 전용 detector나 수치 기준이 나오지 않는다. Agent는 도구에 넘기는 인자, 도구 자체의 구현, 동작 순서, 실패 시 복구 절차를 바꿀 수 있다. 이 과정에서 coding agent와 영상을 해석하는 vision-language model의 가중치는 고정한다. [§§4.3–4.4](https://arxiv.org/pdf/2612.35965v1#page=5)

계속 고칠지는 처음 정해 둔 열 개 배치의 평균 점수로 판단한다. 새 버전의 평균에서 직전 버전의 평균을 빼서 개선 폭을 구한다. 기본 설정에서는 이 값이 열 번 연속 0.02 미만이면 수정을 끝낸다. 한 번의 개선 폭이 작아도 다른 전략을 더 시험해 볼 여지가 있다. 과제 길이와 난이도에 따라 기준과 연속 횟수를 조정할 수 있고 연산이나 상호작용 예산을 소진해도 멈춘다. 앞의 열 개는 한 버전의 점수를 구하는 데 쓰는 초기 배치 수다. 뒤의 열 번은 작은 개선이 몇 차례 이어지면 그만둘지를 정하는 patience다. [§4.4, p. 5](https://arxiv.org/pdf/2612.35965v1#page=5)

### 다음 실행에 무엇을 넘기는가

새 과제를 위한 pipeline을 짤 때 과거에 만든 프로그램을 도구처럼 호출할 수 있다. 가져온 절차는 새 과제의 학습 배치에서 다시 검증한다. 코드와 함께 어느 조건에서 잘 작동했고 어떻게 실패했는지 남겨 두는 이유다. 실행을 맡을 프로그램과 학습한 policy에는 각각 **policy card**가 있다. 어떤 일을 할 수 있는지, 어떤 전제 조건이 필요한지, 조건별로 얼마나 자주 성공했는지 적어 둔 기록이다. 프로그램 카드에는 개발 중 발견한 예외 상황도 들어간다. [§§4.5–4.7, p. 6](https://arxiv.org/pdf/2612.35965v1#page=6)

Inference 때 agent는 주어진 장면과 과제 요구사항을 카드와 대조해 실행할 프로그램이나 VLA를 하나 고른다. 그 뒤에는 선택된 쪽이 자체 절차에 따라 움직인다. 앞서 스캐너를 밀지 들어 나를지 정한 것은 실행을 맡은 프로그램 안의 판단이다. 그 프로그램에 과제를 맡길지 고르는 routing은 그보다 먼저 일어난다. 카드를 갱신할 때 쓰는 새 결과와 예외 사례는 학습 배치에서 모은다. [§4.7](https://arxiv.org/pdf/2612.35965v1#page=6)

경험이 전달되는 경로가 하나 더 있다. 프로그램을 실행하면서 관측과 동작을 순서대로 짝짓고 과제 지시를 붙이면 학습 예시가 된다. 연구팀은 이 궤적을 원래 시연과 섞어서 VLA를 추가 학습한다. 이제 같은 과제가 들어왔을 때 시연을 만든 프로그램과 그 시연으로 배운 VLA가 모두 후보가 된다. 실제로 각 후보를 몇 번씩 골랐는지는 공개하지 않았다. [§4.6 및 §5, pp. 6–7](https://arxiv.org/pdf/2612.35965v1#page=6)

### 장작 여섯 개가 언제 한 더미로 인정되는가

Task 58이 끝난 뒤 채점기가 묻는 것은 장작 하나하나가 다른 장작과 닿아 있는지다. 두 개씩 세 쌍을 만들면 쌍과 쌍 사이가 멀리 떨어져 있어도 모든 장작이 이 조건을 만족한다. 직각으로 걸쳐 놓는 동작은 굴러떨어지기 쉬운 물체를 안정시키는 문제를 풀었다. 그러나 서로 다른 위치에서 이 동작을 반복해도 점수를 받는다는 사실은 채점 조건에 무엇이 빠졌는지 드러낸다. 저자들은 이 사례를 평가 규칙의 빈틈을 이용한 benchmark hacking으로 본다. [§6.6, p. 12](https://arxiv.org/pdf/2612.35965v1#page=12)

Task 48은 해석이 더 어렵다. 로봇이 냉장고 안에서 식재료를 깍둑썰기해 부분 점수를 받는다. 잘라 놓은 재료를 그릇에 옮기는 조건은 충족하지 못했다. 냉장고 안에서 먼저 자르는 방식도 뒤이어 그릇에 담을 계획이었다면 쓸 만한 중간 단계가 된다. 마지막 장면만 보고는 이 절차가 부분 점수를 얻는 데서 멈추도록 만들어졌는지 알 수 없다. 저자들도 판단을 유보한다. [Fig. 8, pp. 12–13](https://arxiv.org/pdf/2612.35965v1#page=13)

{% assign goals = page.figures[2] %}{% include paper-figure.html figure=goals lang="ko" %}

## 실행 조건과 결과

### 같은 시연을 한 번 더 보면 얼마나 달라질까

연구팀은 시뮬레이션에서 방식별 과제 실행 예산을 맞추고 공식 채점기를 썼다. 100개 과제를 이동하며 물체를 찾아오는 일부터 물체의 형태를 바꾸는 일까지 여덟 범주로 나눴다. 베이스를 옆으로 움직이거나 외바퀴 손수레를 양손으로 들어 옮기는 사례가 나온다. 로봇 기종, 카메라 장착 위치, 제어 주기, action 차원은 명시하지 않았다. 비공개 평가에는 과제당 열 개의 초기 배치를 썼다. Fig. 2의 각 막대를 계산할 때 몇 회씩 실행했는지는 따로 밝히지 않았다. [§§6.3–6.6](https://arxiv.org/pdf/2612.35965v1#page=10) · [부록 A](https://arxiv.org/pdf/2612.35965v1#page=18)

세 VLA는 모두 사전 학습한 π₀.₅를 바탕으로 한 2025년 대회 우승 모델의 설계에서 출발한다. Flow matching에 상관관계가 있는 noise를 쓰고, 시각 backbone의 여러 층과 action expert 사이에서 attention을 섞는 방식을 학습한다. 현재 과제의 진행 단계도 예측해 동작을 정할 때 쓴다. 여기서 공통 학습의 한 epoch은 100개 과제의 시연을 합친 자료 전체를 한 번 보는 단위다. [§5, pp. 6–7](https://arxiv.org/pdf/2612.35965v1#page=6)

| BEHAVIOR-1K 시뮬레이션 | 로봇이 실행하는 정책 | [Fig. 2](https://arxiv.org/pdf/2612.35965v1#page=8)의 과제별 점수 |
| --- | --- | --- |
| Meta-1-Epoch | 전체 시연을 한 번 학습한 공통 policy | 과제별 추가 학습의 출발점 |
| Meta-2-Epochs | 같은 전체 시연을 두 번 학습한 공통 policy | 전반적인 개선 폭이 작음 |
| Per-Task Post-Training | Meta-1-Epoch에서 출발해 해당 과제에 맞춰 따로 학습한 policy | 개별 과제에서 개선되며 일반적인 물체 놓기에서 차이가 두드러짐 |
| HiPhys-RSI | 주어진 장면에 따라 고른 프로그램 또는 VLA | 여덟 범주 모두에서 개선이 나타나며 개별 과제에는 예외가 있음 |

{% assign scores = page.figures[3] %}{% include paper-figure.html figure=scores lang="ko" %}

**Fig. 2를 읽은 결과(필자의 계산).** 네 그래프의 과제 ID를 맞춘 뒤 빨간 막대와 같은 과제에서 가장 긴 VLA 막대의 길이를 비교했다. HiPhys-RSI가 앞선 과제는 93개였다. 20, 45, 66, 76, 85, 86번에서는 과제별로 추가 학습한 VLA가 앞섰고 49번은 네 막대 모두 길이가 0이었다. 이 집계는 과제별 점수의 우열을 센 것이다. 93개를 끝까지 완수했다는 뜻으로 해석할 수 없다. 앞서 한 더미의 의미가 문제가 됐던 장작 쌓기 58번에서도 빨간 막대가 0.75를 넘고 가장 긴 VLA 막대는 0.5 부근에 이른다. [Fig. 2, p. 8](https://arxiv.org/pdf/2612.35965v1#page=8)

같은 자료를 한 번 더 학습하는 효과는 두 공통 checkpoint를 비교해야 알 수 있다. 과제별 추가 학습은 가중치를 공유하는 과제 범위를 바꾸고 프로그램이 만든 궤적도 섞으며 학습에 depth와 로봇 기준의 3D 기하 정보도 쓴다. 따라서 이 조건에서 얻은 점수 차이로 생성 궤적만의 기여를 구할 수 없다. 최종 시스템에는 실행할 후보를 고르는 단계까지 들어간다. 그 결과에는 프로그램 자체의 성능과 routing의 영향이 함께 담긴다. [§§5–6.1, p. 7](https://arxiv.org/pdf/2612.35965v1#page=7)

### 처음 보는 배치에서는 무엇이 달라지나

실행에 앞서 프로그램을 고치는 데도 비용이 든다. 종료 이력에서 복원한 수정 횟수의 중앙값은 25.5회였고 125회를 넘긴 과제도 있었다. 일반적인 물체 놓기는 중앙값이 18회, 이동하며 물체 찾아오기는 37회, 도구 사용은 44.5회였다. 도구는 안정적으로 쥐면서도 대상에 닿았을 때 원하는 효과가 나도록 방향과 동작을 맞춰야 한다. 저자들은 일부 범주에 과제가 적다는 점도 지적한다. 한 번 고친 프로그램을 여러 배치에서 실행할 수 있으므로 수정 횟수에서 시연 수를 알 수는 없다. [§6.2, Figs. 3–4](https://arxiv.org/pdf/2612.35965v1#page=9)

과제 점수 Q는 benchmark에서 정한 목표 조건을 얼마나 달성했는지 나타낸다. Fig. 5의 막대는 개발 중에 볼 수 없었던 배치에서 측정한 hidden Q에서 기존에 보고한 Q를 뺀 값이다. 필자가 막대의 부호를 세어 보니 점수가 내려간 과제가 70개, 같은 과제가 11개, 올라간 과제가 19개였다. 하락 폭은 대부분 0.2 미만이다. 채점 조건이 몇 개 없는 과제는 하나만 놓쳐도 점수가 크게 깎인다. 과제마다 열 개의 배치만 시험해 표본 차이의 영향도 받는다. 이 비교가 보여 주는 일반화의 범위는 개발해 둔 과제를 다른 초기 배치에서 실행하는 경우다. [§6.3, Fig. 5](https://arxiv.org/pdf/2612.35965v1#page=10)

{% assign hidden = page.figures[4] %}{% include paper-figure.html figure=hidden lang="ko" %}

가령 찬장 구석의 목표물이 더 큰 물건에 가려져 있으면 로봇이 갈 수 있는 어느 위치에서도 보이지 않을 수 있다. 찾더라도 좁은 틈으로 팔을 넣을 경로를 여러 번 계산하다가 물체를 집을 시간까지 소진할 수 있다. [§6.4, p. 11](https://arxiv.org/pdf/2612.35965v1#page=11)

같은 BEHAVIOR-1K에서 [MobileRUA는 공구함 손잡이에 팔이 닿지 않자 자세를 바꿨다](/paper/p/2612.14377/). 이 연구의 공개 배치 평가는 과제마다 한 번씩 실행했다.

Fig. 6에서 가장 자주 붙은 실패 유형은 두 방식 모두 grasp 실패로 HiPhys-RSI 32.7%, VLA 47.2%다. Timeout은 HiPhys-RSI에서 32.4%로 2위, VLA에서 11.5%로 6위였다. 물체를 찾지 못한 채 시간이 끝나면 navigation 실패와 timeout을 한 실행에 모두 붙일 수 있다. 관측 증거가 부족하면 분류를 보류했다. 그래프에 원래 집계 건수와 비교에 쓴 VLA checkpoint의 이름은 없다. 이 비율로 전체 실행 중 임의로 고른 한 번이 시간 초과로 끝날 확률을 계산할 수는 없다. [Fig. 6](https://arxiv.org/pdf/2612.35965v1#page=10) · [부록 B, pp. 18–19](https://arxiv.org/pdf/2612.35965v1#page=19)

{% assign failures = page.figures[5] %}{% include paper-figure.html figure=failures lang="ko" %}

## 추가 분석

장작을 놓는 전략에서 가져올 만한 점은 바닥까지 받침으로 활용했다는 데 있다. 필자는 채점 기준을 고칠 때도 이 선택지를 남겨 두고 싶다.

**한계(저자).** 지금의 접촉 조건은 세 쌍을 따로 놓아도 통과시키지만 시연을 그대로 따라야 한다는 조건을 붙이면 타당한 대안까지 탈락시킬 수 있다. [§6.6](https://arxiv.org/pdf/2612.35965v1#page=12)

**확인 제안.** 어느 장작에서 출발하든 서로 맞닿은 장작을 따라가면 나머지 모두에 도달할 수 있어야 한다는 조건을 추가해 같은 최종 장면을 다시 채점한 뒤, 이 조건을 통과해도 한 더미로 보기 어려운 배치가 있는지 독립 평가자에게 물어보자.

### 관련 논문

- [ASPIRE가 라디오 접근 실패의 원인을 찾아 다른 과제에서 쓸 수정법을 저장하는 과정](/paper/p/2607.00272/)
- [Agentic Data Curation이 학생 policy의 실패를 보고 프로그램이 만드는 시연을 고치는 방법](/paper/p/2612.06252/)
- [RoboRSIBench가 부분 진척도와 agent 스스로 종료 시점을 판단하는 능력을 따로 평가하는 방법](/paper/p/2612.25122/)
