---
layout: paper-brief
nav_exclude: true
section: paper
title: "Scaling Unattended Evolution of Robot-Use Agents in the Real World"
description: "COHERE turned a failed backpack reset into a tool for inspecting puzzle pieces. Fresh agents completed 10 of 10 tasks with the evolved library, up from 2."
paper_id: "arxiv:2612.27471"
permalink: /paper/p/2612.27471/
comment_id: paper-2612.27471
date: 2026-12-18
published_on: 2026-12-16
language: en
comments: true
authors: ["Ting Mao", "Bin Qiu", "Kai Cheng", "Hao Shi", "Yiming Meng", "Yanming Shao", "Yao Mu", "Ping Luo"]
affiliations: ["Zhejiang University", "Kinetix AI", "Southeast University", "The University of Hong Kong", "Shanghai Jiao Tong University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.27471v1
aliases: ["COHERE", "Co-evolving Hierarchical Execute–Reset Agents"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.27471v1
  - label: Project and demonstrations
    url: https://hydrofoooil.github.io/COHERE/
  - label: Runtime and seed tools
    url: https://github.com/PhysicalRSI/COHERE
summary: "COHERE turns even a failed attempt to set up a robot task into tools that other robots can call. On the same ten tabletop tasks, fresh agents completed two with the initial library and all ten with the evolved library."
summary_ko: "COHERE는 로봇이 작업 준비에 실패한 기록에서도 다른 로봇이 쓸 수 있는 tool을 만든다. 이전 대화 이력이 없는 새 agent들이 같은 탁상 과제 10개 중 초기 library로는 2개, 개선한 library로는 10개를 완료했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.system, artifact.toolkit, system.rua, system.hierarchical-policy, agent.tool-use, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.replanning, agent.failure-recovery, trainstage.training-free, goal.success-improvement, goal.generalization, release.open-code, release.demo-video]
featured_tags: [system.rua, agent.skill-library, armcount.bimanual, transfer.cross-embodiment-transfer, execution.asynchronous-inference]
conditions:
  - label: "Five physical bimanual stations · shared operator, role-specific planners and Resetter judgment"
    source: "§§III-A–C, III-E and IV-A, Figs. 2, 4 and 5, Algorithm 1"
    tags: [methodrole.proposed-method, modelscope.foundation-model, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, role.executor, role.verifier, system.code-as-policy, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, scenario.multi-stage, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.policy-input]
  - label: "Pipelined execution · queued motion, joint tracking and replanning after a rejected action"
    source: "§III-E, Figs. 3a–c and 5, §IV-A"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, action.cartesian-pose, action.joint-position, control.position-control, execution.closed-loop, execution.asynchronous-inference, goal.control-responsiveness, modality.proprioception, role.controller]
  - label: "Unattended deployments · 311 episodes and asynchronous revision of text skills and Python tools"
    source: "Algorithm 1, §§III-C–D and IV-A, Fig. 3d and Appendix Fig. A1"
    tags: [methodrole.proposed-method, evalenv.real-robot, datasource.real-world-data, collectionmethod.autonomous-collection, collectionmethod.policy-rollouts, dataunit.episode, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, mechanism.retrieval, execution.closed-loop, protocol.closed-loop-rollout]
  - label: "Fresh agents · frozen seed library · count of everyday tasks completed out of ten"
    source: "§§III-A and IV-B, pp. 3 and 6"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score]
  - label: "Fresh agents · frozen evolved library · count of tasks completed on the same ten tasks"
    source: "§§III-A and IV-B, pp. 3 and 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, mechanism.retrieval, metric.task-score]
  - label: "Cross-arm reuse · backpack setup, droplets and puzzle orientation · tool calls and skill reads"
    source: "§IV-C and Fig. 6e"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, evalcoverage.multi-embodiment-evaluation, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, datasource.real-world-data, dataunit.episode]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Piper X pushpin lettering and Piper liquid dosing · two identical geometry tools"
    source: "§§III-B and IV-C, Fig. 6b–c"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, task.pouring, task.pick-and-place, transfer.cross-task-transfer, transfer.cross-embodiment-transfer, scenario.tabletop, scenario.multi-stage, protocol.qualitative-demo]
  - label: "Bow tying · language goal, frozen library and no demonstration of the new task"
    source: "§IV-D, Fig. 6a"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, object.deformable-object, modality.language, exposure.zero-shot, unseen.unseen-task, transfer.cross-task-transfer, protocol.qualitative-demo]
  - label: "Da Vinci bridge · five bays assembled after observing a human reference video"
    source: "§IV-D, pp. 6–7, Fig. 6f"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, datasource.human-video, task.grasping, task.assembly, object.rigid-object, scenario.multi-stage, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.27471/images/execute-reset.png
    alt:
      en: "Two planners share a System 1 operator on each robot. The Writer and Reviewer connect episode traces to libraries shared by the fleet."
      ko: "로봇마다 두 planner가 System 1 하나를 공유하고 Writer와 Reviewer가 episode 기록을 전체 로봇의 공용 library에 반영하는 구조."
    caption:
      en: "Follow the two arrows into System 1 on Robot 1. Both planners can request a move. Follow the episode traces to the right to see who can change what Robot 2 will find in the library."
      ko: "Robot 1의 두 planner가 같은 System 1에 동작을 요청한다. 오른쪽으로 이어지는 episode 기록을 따라가면 Robot 2가 나중에 열람할 library를 누가 고치는지 보인다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.27471v1#page=3
  - image: /paper/p/2612.27471/images/queue-and-review.png
    alt:
      en: "Timelines show sequential and pipelined motion, recovery after a failed second action, and a library update between episodes."
      ko: "순차 실행과 action pipelining, 두 번째 동작 실패 뒤 복구, episode 사이의 library 갱신을 비교한 시간축."
    caption:
      en: "The failure in (c) cancels action 3. The arm waits for a revised action 2. In (d), episode 2 runs on v1 while the Writer and Reviewer work on the record of episode 1."
      ko: "(c)에서는 2번 동작이 실패해 3번을 취소하고 2번 동작을 다시 계획한다. (d)에서 Writer와 Reviewer가 첫 episode를 검토하는 동안 두 번째 episode는 v1으로 진행된다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.27471v1#page=4
  - image: /paper/p/2612.27471/images/controller.png
    alt:
      en: "A tool call reaches a session daemon, a station server and a robot PC. Guard failures return an error code."
      ko: "Tool 호출이 session daemon, station server, robot PC를 거치고 각 단계의 검사에서 문제가 생기면 오류 코드가 돌아오는 경로."
    caption:
      en: "The labels 10 Hz and 30 Hz refer to pose interpolation and joint tracking. The red path returns errors to the agent, which can plan a new motion."
      ko: "10 Hz는 pose 보간, 30 Hz는 관절 목표 추종 주파수다. 빨간 경로로 오류 코드가 돌아오면 agent가 다음 동작을 다시 정한다."
    locator: "Fig. 5 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.27471v1#page=5
  - image: /paper/p/2612.27471/images/library-history.png
    alt:
      en: "Git history across three deployments, with tools in blue and written skills in orange."
      ko: "세 차례 운용한 기간의 Git 이력. 파란색은 tool, 주황색은 글로 쓴 skill이다."
    caption:
      en: "Follow the orange screw-cap row through Fleet 2. Each small dot marks a revision even as the total skill count moves from 50 to 51. Crosses mark removals."
      ko: "Fleet 2에서 주황색 screw-cap 행의 작은 점 하나가 수정 한 건을 뜻한다. 이 기간 전체 skill 수는 50개에서 51개로 늘었다. ×는 삭제를 가리킨다."
    locator: "Fig. A1 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.27471v1#page=8
  - image: /paper/p/2612.27471/images/reuse.png
    alt:
      en: "Six robot tasks with the three most frequently called tools and three most frequently read skills for each."
      ko: "실물 과제 여섯 개에서 각각 호출이 잦은 tool 세 개와 많이 읽은 skill 세 개를 보여 주는 표."
    caption:
      en: "Compare pushpin lettering in (b) with dosing in (c). Both use wrist_project and tcp_poses. Each column includes setup and shows only the top three entries of each kind."
      ko: "(b)의 압정 글자 만들기와 (c)의 액체 분주에 모두 wrist_project와 tcp_poses가 쓰였다. 준비 단계도 집계에 포함했고 종류별 상위 세 개만 실었다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.27471v1#page=6
---

## At a Glance

- **Problem.** A robot looking for a zipper can run out of time before it even starts the assigned task. An experiment that keeps only task outcomes loses the work done during setup.
- **Contribution.** COHERE lets five bimanual robots share what they discover while preparing scenes and carrying out instructions. The underlying models stay frozen. [§III-A](https://arxiv.org/pdf/2612.27471v1#page=3)
- **Novelty.** Two planners direct the same coding agent on each robot. A separate Writer and Reviewer turn recurring operations into instructions and executable tools between episodes. [Algorithm 1](https://arxiv.org/pdf/2612.27471v1#page=4)
- **Evidence.** On the same ten everyday tasks, fresh agents completed two with the seed library and ten with the evolved library. Each version stayed fixed during its evaluation. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6)
- **Limitation.** The comparison measures the combined effect of the library changes. The paper leaves repeatability and the benefits of individual edits open. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) · [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### How a robot can end an episode before attempting its task

An AgileX Piper had to find the zipper against the dark fabric of a backpack while preparing the scene. Its wrist camera gave it an image, but the zipper was hard to distinguish. The coding agent wrote and ran an image enhancement routine. It repeated the procedure 19 times. By the time the setup deadline expired, the robot had a record of a recurring perception problem and no attempt at the assigned task. How could that work help a different robot check which way a number puzzle piece was facing? [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

In COHERE, each episode starts with the objects wherever the previous episode left them. Each robot has a list of tasks described in advance in natural language. A planner called the **Resetter** picks a remaining task and asks for a suitable starting scene. If setup succeeds, a second planner, the **Executor**, takes over. After the attempt, the Resetter judges the outcome against acceptance criteria that only it can see. If setup fails, the orchestrator skips both execution and judgment and closes the episode with a log. That last branch preserves the backpack incident. [§III-A–B](https://arxiv.org/pdf/2612.27471v1#page=3) · [Algorithm 1, lines 3–7](https://arxiv.org/pdf/2612.27471v1#page=4)

One way to appreciate the design choice is to look at [how ENPIRE resets a pin above the target hole](/paper/briefs/enpire/). There, human feedback helps establish a reset routine and a verifier that remain fixed during policy search. In COHERE the planner has to figure out how to set up the next scene online. That gives the system a second source of practice, along with the possibility that a whole episode will go into preparation. [ENPIRE, Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [COHERE, §II](https://arxiv.org/pdf/2612.27471v1#page=2)

### Who sees the scene and who can move the arms?

Both planners, called System 2 in the paper, can inspect RGB-D images and robot state. Each station has a single **System 1** coding agent with permission to move the arms. It receives a subgoal without the identity of the planner that sent it. One session spans both roles during a run, so a grasp discovered while clearing a scene can still inform how to grasp the same object when the Executor takes over. The orchestrator periodically summarizes sessions and prunes older results, leaving references to the originals. [§III-B](https://arxiv.org/pdf/2612.27471v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.27471v1#page=5)

For the lettering task, the planner could supply coordinates for several pushpins at once because the target pattern was already known. How to pick up each pin still depended on its current pose. System 1 can call tools, consult instructions or write code as it works through the group. Its report distinguishes partial progress, completion and failure. It tells the planner what it has verified and where to resume. The planner checks that report against its own view and can revise the remaining targets or the stopping condition. It never has to read every low-level action to do so. [§III-B](https://arxiv.org/pdf/2612.27471v1#page=3) · [Fig. 6b](https://arxiv.org/pdf/2612.27471v1#page=6)

A motion call puts an action in a queue and returns immediately. System 1 can reason about the next move while the arm executes the first. A completion report normally carries images only when the queue empties. A failure triggers a different path. In the example in Fig. 3c, action 2 fails after action 3 has already entered the queue. The runtime cancels the pending action, holds the arm in place and supplies new images so System 1 can revise action 2. Continuing with action 3 would have assumed a physical state the robot never reached. [Fig. 3a–c](https://arxiv.org/pdf/2612.27471v1#page=4) · [§III-E](https://arxiv.org/pdf/2612.27471v1#page=5)

{% assign queue_figure = page.figures[1] %}
{% include paper-figure.html figure=queue_figure lang="en" %}

The shared interface also explains how different arms can use the same tool. The tool sends end-effector poses through a common MCP server. A session daemon interpolates poses at 10 Hz and checks workspace bounds. The station server uses cuRobo to solve inverse kinematics and checks reachability and self-collision using the particular robot's geometry and joint state. A PD controller tracks the resulting joint targets at 30 Hz. The robot PC checks for abrupt changes, oscillations and signs of abnormal contact in joint currents. A rejection sends an error back up the stack. The two frequencies describe local control, leaving the model free to take longer over a decision. [§III-E and Fig. 5](https://arxiv.org/pdf/2612.27471v1#page=5)

{% assign control_figure = page.figures[2] %}
{% include paper-figure.html figure=control_figure lang="en" %}

### What survived the backpack timeout

A **skill** is a rule written in Markdown that an agent can consult. A **tool** is a Python module that can perform an operation. The starting library has two skills and four primitives for moving the end effector, operating the gripper, probing for contact and returning home. The agents can improvise code during an episode, but the shared library stays fixed until the next synchronization. [§III-D](https://arxiv.org/pdf/2612.27471v1#page=4)

After an episode closes, a background process combines compacted records of decisions and actions from both levels with statistics from the logs. The Writer can see the high-level goal alongside the repeated low-level work. In the backpack case the reusable step was enhancing a wrist image. The Writer packaged that step as `contrast_view`, which returns the enhanced view in one call. Another Piper used it to find water droplets on a table. In the second deployment a Piper X used it to check the orientation of a puzzle piece. The receiving agent still had to decide what the enhanced image meant for its own task. [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

The Writer edits an isolated copy and supplies tests for changed tools. Once the tools pass sandboxed unit tests, the Reviewer can approve each entry, reject it with feedback or defer it until more evidence accumulates. Approved changes enter the Git library at an episode boundary. In Fig. 3d, episode 2 is already running while the first episode is under review. Episode 3 is the first to see the new version in that example. The tests check code behavior. Whether a new operation helps with a physical task requires further observation. [Algorithm 1 and Fig. 3d](https://arxiv.org/pdf/2612.27471v1#page=4)

Before each subgoal reaches System 1, a Recommender suggests relevant entries. System 1 sees a short catalog and can retrieve detailed instructions and documentation by keyword. This gives an agent starting with an empty conversation a route back to what the other robots learned. The authors used GPT-6.3 Astra for planning, execution, writing and review, and Claude Haiku 5.5 for recommendations. No model weights change in this process. [§III-D](https://arxiv.org/pdf/2612.27471v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=6)

## Operating Conditions

### What did the fresh agents inherit?

Two AgileX Piper X stations, two AgileX Piper stations and one ARX X5 station used bimanual parallel-jaw grippers with overhead and wrist RGB-D cameras. Across three deployments, the authors restarted agent sessions at each boundary and carried the library forward. The operating record measures how long the fleet kept working. A separate comparison asks what an agent can accomplish with the library after the previous conversation has been cleared. [Figs. 4–5](https://arxiv.org/pdf/2612.27471v1#page=5) · [§IV-A–B](https://arxiv.org/pdf/2612.27471v1#page=6)

| Real-world setting | What the authors counted | Result |
| --- | --- | --- |
| Five stations over three deployments | Total robot time and logged episodes, including setup | 200.6 robot-hours and 311 episodes, with no reported human intervention or hardware damage. [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=5) |
| Fresh agents with a frozen seed library | Completed tasks on the authors’ ten everyday tasks | 2 of 10 tasks. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) |
| Fresh agents with a frozen evolved library | Completed tasks on the same ten tasks | 10 of 10 tasks. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) |
| Fleet runtime logs | Fraction of arm motion time that coincided with model inference | 93.9%. The Writer and Reviewer also spent 40.0 hours working in the background. [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=6) |

The fresh agents completed eight additional tasks when the authors changed which library snapshot they supplied. The denominator is ten distinct tasks in each condition. A setup timeout can count toward the 311 logged episodes without ever giving the Executor a turn. Section IV-B gives no repeat count per task, distribution of initial scenes or breakdown of retries. The result supports a gain in the range of tasks completed with the library as a whole. Estimating the chance of success on the next trial would require repeated attempts. [§IV-B–C](https://arxiv.org/pdf/2612.27471v1#page=6)

The authors describe the ten completions as zero-shot for the fresh agents. The library still carries the fleet’s experience. Section IV-D identifies bow tying as a separate test of a task the fleet had never attempted. [§IV-B, D](https://arxiv.org/pdf/2612.27471v1#page=6)

The clock for the 93.9% figure runs only while an arm is moving. A long wait before the first motion could leave this fraction unchanged. The authors still identify model latency as a barrier to fast reactive manipulation. They tested a predefined tabletop task list with parallel jaws and leave dexterous hands and tactile feedback to future work. [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

### How much of a library change can a count reveal?

After 137 accepted updates the fleet retained 37 tools and 53 skills. The full history in Fig. A1 includes removed entries, bringing the historical totals to 39 tools and 56 skills. During Fleet 2, the Writer revised `screw-cap` 43 times while the number of skills rose by just one, from 50 to 51. Counting entries hides those revisions. Counting edits still leaves their effect on performance unresolved. The [public repository](https://github.com/PhysicalRSI/COHERE) supplies the runtime and seed tools. The authors exclude the study's task sets, evolved libraries, recordings and hardware drivers from that release. [§V](https://arxiv.org/pdf/2612.27471v1#page=7) · [Fig. A1](https://arxiv.org/pdf/2612.27471v1#page=8)

{% assign history_figure = page.figures[3] %}
{% include paper-figure.html figure=history_figure lang="en" %}

### What did the other robots actually reuse?

In 103 episodes System 1 called evolved tools during both setup and execution. In 100 of those episodes the two phases shared at least one tool. To look across arm designs, the authors traced each surviving addition to its first contributor. Agents on robots with a different arm design read the full text of 44 of 51 new skills and called 29 of 33 new tools. A separate measure weights frequent calls more heavily. Of all calls to evolved tools, 45.1% came from a different arm design than the contributor's. None of these usage counts records whether a particular call made the task succeed. [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

The pushpin and dosing examples show why the distinction matters. A Piper X laying out letters and a Piper dispensing liquid used the same versions of `wrist_project` to map image points to arm coordinates and `tcp_poses` to generate gripper pose candidates. The two tools accounted for 97% of calls to evolved tools for lettering and 40% for dosing. Each pin repeated an alignment problem. Dosing also required opening a tube, regulating the pour and resealing it. Figure 6 lists only the top three tools per episode, including setup. The percentages in the text use all evolved tool calls as their denominator. [Fig. 6b–c and §IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

{% assign reuse_figure = page.figures[4] %}
{% include paper-figure.html figure=reuse_figure lang="en" %}

The authors also distinguish two ways of specifying a challenging new task. For bow tying, the agents consulted `cord-loop`, a rule the Writer had refined after the robots practiced an overhand knot. The rule described threading a free end through a loop. Given a language goal and no bow demonstration, the planner asked for a folded section to pass through instead, keeping both ends free. The bow held after release. In a separate bridge trial, a human video supplied the assembly sequence. One gripper supported the arch as the other threaded rods through it. The five-bay bridge stood after both withdrew. These demonstrations differ in how much information the robot received about the solution. [§IV-D](https://arxiv.org/pdf/2612.27471v1#page=6) · [Bridge outcome](https://arxiv.org/pdf/2612.27471v1#page=7)

## Further Analysis

Keeping a failed setup trace gives a tool designer evidence that a binary task score would discard. COHERE’s particularly useful choice is to preserve the image operation while leaving its interpretation to the next agent.

**Limitation (authors).** The two snapshots change both the available entries and the contents of existing ones, so the contribution of revisions remains open. [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

**Proposed check.** Give fresh agents matched cap-opening scenes and equal time budgets, change only the version of `screw-cap`, and score setup completion and successful opening after setup separately.

### Related Papers

- [How Genie Master-Harness guides a policy with visual instructions](/paper/p/2612.06958/)
- [How LoopROS turns failures into rules and motion tools](/paper/p/2612.16642/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 가방 지퍼를 찾느라 시간을 다 쓰면 정작 맡은 작업은 시작도 못 한다. 과제의 성공 여부만 남기면 준비하는 동안 어떤 어려움을 겪었는지 알 수 없다.
- **기여.** COHERE는 양팔 로봇 다섯 대가 장면을 준비하고 과제를 수행하면서 얻은 경험을 공유한다. 이 과정에서 foundation model의 가중치는 고정한다. [§III-A](https://arxiv.org/pdf/2612.27471v1#page=3)
- **Novelty.** 로봇마다 두 planner가 같은 coding agent에게 동작을 요청한다. 별도의 Writer와 Reviewer가 반복되는 작업을 글과 실행 코드로 정리해 episode 사이에 배포한다. [Algorithm 1](https://arxiv.org/pdf/2612.27471v1#page=4)
- **검증.** 새 agent들이 같은 일상 과제 10개 중 초기 library로 2개, 개선한 library로 10개를 완료했다. 각각의 평가가 진행되는 동안에는 해당 버전을 고정했다. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6)
- **한계.** 두 버전을 비교하면 library 전체를 바꾼 효과를 볼 수 있다. 과제별로 여러 번 시도해도 같은 결과가 나오는지, 개별 수정이 얼마나 기여했는지는 미해결 과제다. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) · [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 맡은 작업을 시작하기도 전에 episode가 끝난 이유

AgileX Piper 한 대가 다음 작업을 준비하면서 백팩의 지퍼를 찾아야 했다. 손목 카메라로 보니 짙은 색 천과 지퍼가 잘 구별되지 않았다. Coding agent는 영상의 대비를 높이는 코드를 짜서 실행했다. 이 절차를 19번이나 반복하다가 준비 시간이 끝났다. 맡은 작업은 한 번도 시도하지 못했지만 어떤 장면에서 같은 영상 처리를 되풀이했는지는 기록에 남았다. 이 경험이 나중에 다른 로봇이 숫자 퍼즐 조각의 방향을 확인하는 데 어떻게 쓰였을까? [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

COHERE의 각 episode는 앞선 작업이 끝났을 때 물체들이 놓여 있던 상태에서 시작한다. 로봇마다 자연어로 적어 둔 과제 목록이 있다. 준비를 맡은 planner인 **Resetter**가 남은 과제 중 하나를 고르고 그 과제를 시작할 수 있게 장면을 정돈해 달라고 요청한다. 준비에 성공하면 다른 planner인 **Executor**가 과제 수행을 지휘한다. 작업이 끝나면 Resetter가 자신만 볼 수 있는 성공 조건을 적용해 결과를 판정한다. 준비에 실패하면 orchestrator가 실행과 판정을 모두 건너뛰고 기록을 저장한 뒤 episode를 닫는다. 백팩 사례가 이 마지막 분기에 해당한다. [§III-A–B](https://arxiv.org/pdf/2612.27471v1#page=3) · [Algorithm 1의 3–7행](https://arxiv.org/pdf/2612.27471v1#page=4)

이 설계의 의미는 [ENPIRE가 핀을 목표 구멍 위에 다시 가져다 놓는 절차](/paper/briefs/enpire/)와 비교하면 분명해진다. ENPIRE에서는 사람의 피드백을 받아 reset 절차와 성공 판정기를 미리 개발하고, policy를 개선하는 동안 두 절차를 고정한다. COHERE에서는 planner가 매번 현재 장면을 보고 다음 과제에 필요한 상태를 만드는 방법을 정한다. 덕분에 준비 과정에서도 조작을 연습할 수 있고, 그 준비에 episode 전체를 쓰는 경우도 생긴다. [ENPIRE Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [COHERE §II](https://arxiv.org/pdf/2612.27471v1#page=2)

### 누가 장면을 보고 누가 팔을 움직이나

논문에서 System 2라 부르는 두 planner는 모두 RGB-D 영상과 robot state를 볼 수 있다. 각 작업대에서 팔을 움직일 권한은 **System 1**이라는 coding agent 하나가 갖는다. System 1은 누가 보냈는지 모르는 상태로 중간 목표인 subgoal을 받는다. 두 planner가 번갈아 지시해도 같은 session이 이어진다. 장면을 정리하는 동안 물체를 어떻게 잡아야 하는지 알아냈다면 Executor가 그 물체를 집어 달라고 했을 때도 이 경험을 활용할 수 있다. Orchestrator는 주기적으로 session을 요약하고, 기록이 길어지면 오래된 실행 결과를 덜어 내면서 원본을 찾을 단서를 남긴다. [§III-B](https://arxiv.org/pdf/2612.27471v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.27471v1#page=5)

압정을 꽂아 글자를 만드는 과제에서는 만들 모양이 정해져 있어 planner가 압정 여러 개의 목표 좌표를 한꺼번에 보낼 수 있었다. 그래도 압정 하나하나를 어떻게 집을지는 현재 놓인 자세를 보고 결정해야 한다. System 1은 tool을 호출하거나 지침을 찾아 읽고, 필요하면 직접 코드를 짜서 이 subgoal을 수행한다. 보고할 때는 일부만 진행한 경우와 완료한 경우, 실패한 경우를 구분한다. 어디까지 확인했으며 어디서부터 이어 가야 하는지도 알린다. Planner는 이 보고와 자신이 관측한 장면을 대조해 남은 목표나 중단 조건을 바꾼다. 이때 개별 동작의 상세 실행 기록은 planner에게 전달되지 않는다. [§III-B](https://arxiv.org/pdf/2612.27471v1#page=3) · [Fig. 6b](https://arxiv.org/pdf/2612.27471v1#page=6)

동작을 요청하는 tool은 명령을 queue에 넣자마자 제어권을 돌려준다. 팔이 첫 동작을 수행하는 동안 System 1은 다음 동작을 계획할 수 있다. 동작을 정상적으로 마치면 queue가 비는 시점에만 완료 보고에 영상을 첨부한다. 실패가 발생하면 즉시 새 영상을 받는다. Fig. 3c에서는 3번 동작까지 queue에 들어간 상태에서 2번 동작이 실패한다. 이때 runtime이 대기 중인 3번을 취소하고 팔이 현재 자세를 유지하는 동안 System 1이 새 영상을 보고 2번 동작을 다시 계획한다. 3번을 그대로 실행하면 로봇이 실제로 도달하지 못한 상태에서 출발한다고 가정하는 셈이다. [Fig. 3a–c](https://arxiv.org/pdf/2612.27471v1#page=4) · [§III-E](https://arxiv.org/pdf/2612.27471v1#page=5)

{% assign queue_figure = page.figures[1] %}
{% include paper-figure.html figure=queue_figure lang="ko" %}

서로 다른 팔에서 같은 tool을 쓸 수 있는 이유는 공통 제어 인터페이스에 있다. Tool이 공용 MCP 서버를 통해 end-effector의 목표 pose를 보내면 session daemon이 10 Hz로 pose를 보간하고 작업 공간의 경계를 검사한다. 각 작업대의 서버는 cuRobo로 역기구학을 풀고 해당 로봇의 형상과 현재 관절 상태를 토대로 목표에 도달할 수 있는지, 자기 충돌이 생기는지 확인한다. PD controller는 이렇게 얻은 관절 목표를 30 Hz로 추종한다. 로봇 PC는 목표값이 갑자기 바뀌거나 관절이 진동하는지 확인하고 관절 전류로 비정상 접촉을 감지한다. 어느 단계에서든 명령을 거부하면 오류 코드가 System 1로 돌아온다. 여기서 10 Hz와 30 Hz는 각각 하위 제어 과정의 주파수다. 모델이 다음 동작을 결정하는 데는 이보다 긴 시간이 걸릴 수 있다. [§III-E와 Fig. 5](https://arxiv.org/pdf/2612.27471v1#page=5)

{% assign control_figure = page.figures[2] %}
{% include paper-figure.html figure=control_figure lang="ko" %}

### 백팩 준비 시간이 끝난 뒤 남은 것

COHERE에서 **skill**은 agent가 필요할 때 읽는 Markdown 형식의 자연어 지침이고 **tool**은 특정 연산이나 동작을 실행하는 Python 모듈이다. 처음에는 skill 두 개와 기본 동작 네 개가 있다. 로봇 말단을 옮기고, gripper를 여닫고, 접촉 여부를 탐색하고, 기준 자세로 복귀하는 동작이다. 작업 중에 agent가 즉석에서 코드를 작성할 수 있지만 공용 library는 다음 동기화 시점까지 같은 버전을 쓴다. [§III-D](https://arxiv.org/pdf/2612.27471v1#page=4)

Episode가 끝나면 백그라운드에서 두 계층의 판단과 동작 기록을 압축하고 로그 통계를 모은다. Writer는 상위 목표와 그 목표를 위해 하위 agent가 반복한 작업을 함께 살펴볼 수 있다. 백팩 사례에서 다른 작업에도 쓸 수 있는 부분은 손목 영상의 대비를 높이는 연산이었다. Writer는 이 연산을 `contrast_view`라는 tool에 담았다. 한 번만 호출하면 대비를 높인 영상을 얻는다. 이후 다른 Piper가 이 도구로 탁자 위 물방울을 찾았다. 두 번째 운용 기간에는 Piper X가 퍼즐 조각의 방향을 확인하는 데 썼다. 이렇게 얻은 영상을 보고 자기 과제에 필요한 정보를 판단하는 역할은 여전히 각 로봇의 agent가 맡는다. [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

Writer는 별도 복사본을 수정하고 바꾼 tool에 대한 테스트도 작성한다. 격리 환경에서 단위 테스트를 통과하면 Reviewer가 항목마다 채택하거나, 피드백을 붙여 반려하거나, 반복해서 필요하다는 근거가 더 쌓일 때까지 보류한다. 채택된 변경은 episode 사이에 Git으로 공유한다. Fig. 3d의 예에서는 첫 episode 기록을 검토할 때 이미 두 번째 episode가 진행 중이다. 새 버전을 처음 사용하는 시점은 세 번째 episode의 시작이다. 단위 테스트에서는 코드의 동작을 확인한다. 새 tool이 실제 작업에 도움이 되는지는 이후 실물에서 확인할 일이다. [Algorithm 1과 Fig. 3d](https://arxiv.org/pdf/2612.27471v1#page=4)

각 subgoal이 System 1에 전달되기 전에는 Recommender가 관련 항목을 추천한다. System 1은 짧은 목록을 보고 필요할 때 키워드로 지침 전문과 사용 설명을 가져온다. 앞선 대화가 없는 새 agent도 이 경로를 통해 다른 로봇의 경험을 꺼내 쓸 수 있다. 저자들은 계획과 실행, 작성과 검토에 GPT-6.3 Astra를, 추천에 Claude Haiku 5.5를 사용했다. 이 과정에서 모델 가중치는 그대로 유지한다. [§III-D](https://arxiv.org/pdf/2612.27471v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=6)

## 실험 조건과 결과

### 새 agent에게 무엇이 전달됐나

실험에는 AgileX Piper X 작업대 두 곳, AgileX Piper 작업대 두 곳, ARX X5 작업대 한 곳을 썼다. 각 작업대는 양팔에 평행 그리퍼를 달고 작업대 위쪽과 손목에 RGB-D 카메라를 설치했다. 세 차례에 걸쳐 운용하면서 각 기간이 끝날 때마다 agent의 session은 새로 시작하고 library는 다음 기간으로 넘겼다. 운용 기록으로는 로봇들이 얼마나 오래 작업을 이어 갔는지 확인한다. 별도의 비교 실험에서는 이전 대화 이력을 비운 뒤에도 library를 넘겨받은 agent가 어떤 일을 할 수 있는지 살폈다. [Figs. 4–5](https://arxiv.org/pdf/2612.27471v1#page=5) · [§IV-A–B](https://arxiv.org/pdf/2612.27471v1#page=6)

| 실물 환경 | 집계 단위와 조건 | 결과 |
| --- | --- | --- |
| 작업대 다섯 곳에서 세 차례 운용 | 장면 준비를 포함해 로봇별 운용 시간과 기록된 episode 수를 합산 | 로봇 5대의 누적 운용 시간은 200.6시간, episode는 311개다. 저자들은 사람의 개입과 장비 손상이 없었다고 보고했다. [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=5) |
| 새 agent와 고정한 초기 library | 저자들이 선정한 일상 과제 10개 중 완료한 과제 수 | 10개 중 2개. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) |
| 새 agent와 고정한 개선판 library | 같은 과제 10개 중 완료한 과제 수 | 10개 중 10개. [§IV-B](https://arxiv.org/pdf/2612.27471v1#page=6) |
| 전체 로봇의 실행 로그 | 팔이 움직인 시간 중 모델 inference와 겹친 비율 | 93.9%. 별도로 Writer와 Reviewer가 백그라운드에서 작업한 시간은 총 40.0시간이다. [§IV-A](https://arxiv.org/pdf/2612.27471v1#page=6) |

새 agent에게 제공하는 library의 버전을 바꾸자 완료한 과제가 여덟 개 늘었다. 이 비교의 분모는 각 조건에 공통으로 주어진 서로 다른 과제 열 개다. 장면을 준비하다 시간이 끝나 Executor가 한 번도 나서지 못한 경우도 운용 기록의 311개 episode에는 포함될 수 있다. §IV-B에는 과제별 반복 횟수와 초기 장면 분포, 재시도 내역이 따로 나오지 않는다. 이 결과로 확인할 수 있는 것은 library 전체를 바꾸자 완료할 수 있는 과제의 범위가 넓어졌다는 점이다. 같은 과제를 다음번에 시도해도 성공할 확률을 추정하려면 반복 실험이 필요하다. [§IV-B–C](https://arxiv.org/pdf/2612.27471v1#page=6)

저자들은 새 agent가 열 과제를 모두 완료한 결과를 zero-shot이라고 부른다. 새 agent가 넘겨받은 library에는 앞서 로봇들이 쌓은 경험이 담겨 있다. 로봇들이 한 번도 시도해 본 적 없는 과제로의 전이는 §IV-D에서 리본 묶기로 따로 확인했다. [§IV-B, D](https://arxiv.org/pdf/2612.27471v1#page=6)

93.9%를 계산할 때 분모는 팔이 실제로 움직인 시간이다. 첫 동작을 시작하기 전 모델의 응답을 오래 기다리더라도 이 비율은 그대로일 수 있다. 저자들은 빠른 반응을 요구하는 조작에서는 여전히 inference 지연이 걸림돌이라고 설명한다. 이번 실험은 평행 그리퍼로 미리 정해진 탁상 과제를 수행하는 범위에 한정했다. 다지 핸드 제어와 촉각 피드백의 활용은 후속 과제로 남겼다. [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

### 항목 수로는 어느 정도의 변화를 알 수 있나

수정안 137건을 채택한 뒤 최종적으로 남은 것은 tool 37개와 skill 53개다. Fig. A1의 전체 이력에는 도중에 삭제한 항목까지 포함해 tool 39개, skill 56개가 등장한다. 두 번째 운용 기간인 Fleet 2에서 Writer는 `screw-cap` 지침을 43번 수정했다. 같은 기간 skill 수는 50개에서 51개로 하나 늘었을 뿐이다. 항목 수만 세면 이런 수정을 놓친다. 수정 횟수까지 세어도 각 수정이 성능에 얼마나 기여했는지는 알기 어렵다. 저자들은 [공개 저장소](https://github.com/PhysicalRSI/COHERE)에 runtime과 초기 tool을 제공하며, 실험 과제 목록과 개선된 library, 녹화 자료, 하드웨어 드라이버는 공개 범위에서 제외했다. [§V](https://arxiv.org/pdf/2612.27471v1#page=7) · [Fig. A1](https://arxiv.org/pdf/2612.27471v1#page=8)

{% assign history_figure = page.figures[3] %}
{% include paper-figure.html figure=history_figure lang="ko" %}

### 다른 로봇은 무엇을 가져다 썼나

System 1이 준비와 실행 양쪽에서 새로 만든 tool을 사용한 episode는 103개다. 이 가운데 100개는 두 단계에서 공통으로 쓴 tool이 하나 이상 있었다. 서로 다른 기종의 팔 사이에서도 공유가 일어났는지를 확인하기 위해 저자들은 최종판에 남은 신규 항목을 누가 처음 기여했는지 추적했다. 처음 기여한 로봇과 팔 기종이 다른 로봇에서 신규 skill 51개 중 44개의 전문을 읽었고 신규 tool 33개 중 29개를 호출했다. 호출 횟수를 기준으로 다시 세면 자주 쓰는 tool의 비중이 커진다. 새 tool을 호출한 전체 횟수 중 기여한 로봇과 다른 기종에서 호출한 비율은 45.1%였다. 이 사용 기록만으로 특정 호출 덕분에 과제에 성공했는지는 판정할 수 없다. [§IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

압정과 액체 분주 사례를 보면 같은 tool을 쓰면서도 의존하는 정도가 얼마나 다른지 알 수 있다. 압정으로 글자를 만든 Piper X와 액체를 분주한 Piper는 두 가지 tool을 같은 버전으로 사용했다. `wrist_project`는 영상 속 점을 로봇 팔 좌표로 바꾸고, `tcp_poses`는 그리퍼가 취할 수 있는 후보 자세를 계산한다. 새 tool의 전체 호출 중 이 둘이 차지한 비율은 글자 만들기에서 97%, 액체 분주에서 40%였다. 압정을 하나씩 놓을 때는 같은 정렬 문제가 반복된다. 액체를 분주할 때는 튜브를 열고, 따르는 양을 조절하고, 다시 닫는 절차까지 필요하다. Fig. 6은 장면 준비를 포함한 각 episode에서 호출이 잦은 tool 세 개만 보여 준다. 본문의 두 비율은 새 tool을 호출한 전체 횟수를 분모로 계산했다. [Fig. 6b–c와 §IV-C](https://arxiv.org/pdf/2612.27471v1#page=6)

{% assign reuse_figure = page.figures[4] %}
{% include paper-figure.html figure=reuse_figure lang="ko" %}

새로운 고난도 과제를 어떻게 알려 줬는지도 사례별로 다르다. 리본을 묶을 때 agent는 고정된 library에서 `cord-loop`를 찾아 읽었다. 앞서 로봇들이 옭매듭을 연습한 뒤 Writer가 다듬은 지침이다. 끈의 한쪽 끝을 고리 안으로 통과시키는 방법이다. 리본 묶기 시연 없이 자연어로만 목표를 받은 planner는 양 끝을 자유롭게 남기기 위해 끈의 중간을 접어 고리에 통과시키라고 요청했다. 두 그리퍼가 놓은 뒤에도 리본 모양이 유지됐다. 별도로 진행한 다빈치 다리 조립에서는 사람이 작업하는 영상을 보고 조립 순서를 알아냈다. 한쪽 그리퍼가 아치를 받치는 동안 다른 쪽이 막대를 끼웠다. 양쪽이 물러난 뒤에도 다섯 구간으로 된 다리가 서 있었다. 두 시연을 해석할 때는 로봇이 해법에 관해 미리 받은 정보의 차이를 고려해야 한다. [§IV-D](https://arxiv.org/pdf/2612.27471v1#page=6) · [다리 조립 결과](https://arxiv.org/pdf/2612.27471v1#page=7)

## 추가 분석

준비 실패 기록을 보존하면 과제의 성공 여부만으로는 놓칠 정보를 tool 설계에 활용할 수 있다. COHERE에서 특히 참고할 만한 선택은 영상 처리 연산을 공유하되 그 결과의 해석은 다음 agent에게 맡긴 점이다.

**한계(저자).** 두 버전 사이에는 새 항목이 추가되고 기존 항목의 내용도 바뀌었다. 기존 항목을 수정한 것만으로 성능이 얼마나 개선됐는지는 아직 알 수 없다. [§V](https://arxiv.org/pdf/2612.27471v1#page=7)

**확인 제안.** 새 agent들에게 뚜껑을 여는 과제의 초기 장면과 제한 시간을 맞춰 주고 `screw-cap` 버전만 바꿔서 장면 준비 완료율과 준비에 성공한 뒤 뚜껑을 여는 비율을 따로 측정해 볼 수 있다.

### 관련 논문

- [Genie Master-Harness가 시각 지시로 정책을 유도하는 과정](/paper/p/2612.06958/)
- [LoopROS가 실패 기록을 규칙과 동작 도구로 바꾸는 과정](/paper/p/2612.16642/)
