---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Kinex: One Self-Improving Agent for Every Robot'
description: "Kinex refines robot programs in simulation. Frozen code stacked bowls in all three real layouts and cut mean time from 217 to 69.3 seconds versus interactive control."
paper_id: arxiv:2612.12448
permalink: /paper/p/2612.12448/
comment_id: paper-2612.12448
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Chenxiao Gao
- Rushi Qiang
- Haitong Ma
- Yizhou Zhao
- Huijie Tang
- Yuyang Zhang
- Lening Li
- Na Li
- Bo Dai
affiliations:
- Georgia Institute of Technology
- Harvard University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12448v1
aliases:
- Kinex
resource_links:
- label: Project
  url: https://kinex-agent.org/
- label: Kinex runtime
  url: https://github.com/stacx-lab/kinex
- label: HandsOn adapter
  url: https://github.com/stacx-lab/kinex-sim/blob/cf8bf8a1b9e639500cce92b81e6f0fb35f083718/docs/handson.md
summary: Kinex refines executable robot programs in simulation and deploys the selected program on hardware. On physical bowl stacking, the interactive and frozen programs both solved all three layouts. Mean completion time was 217.0 and 69.3 seconds, respectively.
summary_ko: Kinex는 로봇을 관측하고 움직이는 프로그램을 시뮬레이션에서 고친 뒤 같은 프로그램을 실물에 넘긴다. 실물 양팔 그릇 포개기에서 대화형과 동결 프로그램이 각각 3/3 성공했고 평균 시간은 217.0초와 69.3초였다.
paper_format: system
paper_tags:
- domain.robotics
- topic.agentic-robotics
- system.code-as-policy
- contribution.system
- agent.skill-library
- agent.code-generation
- system.rua
- execution.asynchronous-inference
- release.open-code
featured_tags:
- topic.agentic-robotics
- system.code-as-policy
- contribution.system
- agent.skill-library
conditions:
- label: Physical bimanual bowl stacking and bottle standing
  source: Fig. 13, Table 2
  tags:
  - evalenv.real-robot
  - armcount.bimanual
  - eef.parallel-gripper
  - execution.closed-loop
  - metric.success-rate
  - metric.latency
  - agent.tool-use
- label: RoboDojo zero-shot and RoboCasa skill-library experiments
  source: Table 1, Fig. 8
  tags:
  - evalenv.simulation
  - bench.robodojo
  - bench.robocasa365
  - agent.skill-library
  - metric.success-rate
- label: HandsOn supported simulator adapter, separate from Table 2 trials
  source: Appendix A, Table 4 and Kinex-Sim HandsOn documentation
  tags:
  - bench.handson
  - eefmodel.wuji-hand
  - eef.dexterous-hand
  - morphology.five-finger
  - evalenv.simulation
figures:
- image: /paper/p/2612.12448/images/figure-5.webp
  alt:
    en: Two camera observations show a cube first outside and then inside a tray, with a saved pick script between them.
    ko: 큐브가 트레이 밖과 안에 있는 두 장면 사이에 집고 놓는 스크립트가 있다.
  caption:
    en: Read the two image returns along the arrow. The first tells the agent to act. The second checks what happened after the saved script ran.
    ko: 화살표를 따라가면 모델이 받은 두 영상이 보인다. 첫 영상에서 할 일을 정하고, 다음 영상에서 집고 놓는 스크립트의 결과를 확인한다.
  locator: Figure 5
  source: https://arxiv.org/pdf/2612.12448v1#page=5
- image: /paper/p/2612.12448/images/figure-14.webp
  alt:
    en: The selected bowl program reaches full success on development seeds and progresses from three to five successes on five held-out seeds.
    ko: 그릇 포개기 프로그램이 개발 시드에서 성공률 100%에 이르고, 별도 다섯 시드에서는 세 번에서 다섯 번 성공한다.
  caption:
    en: The thick purple line follows the selected program on development scenes. The green diamonds report its two checks on held-out seeds, at rounds three and six.
    ko: 굵은 보라색 선은 매 라운드에서 선택한 프로그램의 개발 장면 성적이다. 초록 마름모는 3·6라운드에 별도 시드로 확인한 성적이다.
  locator: Figure 14
  source: https://arxiv.org/pdf/2612.12448v1#page=15
- image: /paper/p/2612.12448/images/figure-12.webp
  alt:
    en: Four image returns during a bottle transfer appear above a single Kinex call that spans lifting, carrying and lowering.
    ko: 위쪽에는 병 운반 도중 네 차례 반환한 영상이 있고, 아래쪽에는 한 번의 Kinex 호출에 든 들기·운반·내리기가 보인다.
  caption:
    en: Every move in the upper row returns images to the model. In the lower row Kinex asks for its next image over the bin, when release becomes the next decision.
    ko: 위쪽 실행에서는 이동 도구가 끝날 때마다 모델이 영상을 받는다. 아래쪽 Kinex는 병이 수거함 위에 도착해 놓을지 결정해야 할 때 다음 영상을 요청한다.
  locator: Figure 12
  source: https://arxiv.org/pdf/2612.12448v1#page=14
---

## At a Glance

- **Problem.** A robot can finish a short move and then sit still while a model reads another image, even when the next few moves are already known. Timing code written for that loop can also behave differently in simulation and on hardware.
- **Contribution.** Kinex lets a coding agent decide when to hand control back to the model. Practice can produce a program that runs one task by itself or a library an agent can reuse on other tasks.
- **Novelty.** Python code composes ROS 2 sensors and actuators on a shared world clock. A separate agent revises the program or library from execution traces and independently scored outcomes.
- **Evidence.** On the physical two-arm bowl task, interactive Kinex and a standalone program each solved three of three initial layouts. Mean wall time fell from 217.0 to 69.3 seconds even though the standalone program spent longer moving the robot.
- **Limitation.** Physical deployment covered bowl stacking and bottle standing on I2RT YAM grippers. The Wuji five-finger hands appear in the supported HandsOn simulator configuration.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What the model needs to see before moving again

Consider the cube outside the tray in Figure 5. A short Python program reads a camera frame, tests whether the cube is in the tray, and returns both the image and a false result to the model. The agent writes a script that grasps the cube, places it in the tray, and reads the camera again. The second call returns a fresh image and a true result. The model has seen the two observations that determine what to do. The individual motions between them can run in one script. An uncertain placement could end the script earlier and return an image from that point. The figure illustrates an interface, while the bottle experiment below records the points an agent actually chose. [§2.2 and Figure 5, p. 5](https://arxiv.org/pdf/2612.12448v1#page=5)

Kinex describes each camera, arm and gripper as a named ROS 2 device. A topic supplies a stream such as joint angles or RGB frames. A service answers a single request such as an inverse-kinematics query. An action accepts a goal, reports progress and can be cancelled. One call to `exec` runs Python that can combine all three. In Example 1 the program looks up the camera’s pose in the world frame **at image acquisition time**, transforms a detected cube point into that frame, starts goals for both arms, waits for both and returns a new frame. The runtime keeps devices and their history of coordinate transforms alive between scripts. A wrist camera can therefore move while an image is being processed and the program can still recover where the camera was at exposure. [§2.1, p. 4](https://arxiv.org/pdf/2612.12448v1#page=4) · [Example 1, p. 6](https://arxiv.org/pdf/2612.12448v1#page=6) · [Appendix A.2, p. 24](https://arxiv.org/pdf/2612.12448v1#page=24)

Timing matters even for a simple delay. In stepped simulation the robot stays still during model deliberation. Under continuous simulation, rendering can make the simulated world advance more slowly than the host clock. A program that waits on the host could ask for its next image before the simulated arm reaches its intended configuration. Kinex provides a world clock for sensor timestamps and waits. In Figure 6, the same request to wait 0.2 seconds spans 200 milliseconds on the physical clock, 240 in the continuous-simulation illustration, and 80 in the stepped illustration. The request advances the same amount of **world time** in all three. The numbers illustrate the clock convention. [§3.3 and Figure 6, p. 7](https://arxiv.org/pdf/2612.12448v1#page=7)

### When to look again after a bottle handoff

After one simulated arm had passed a bottle to the other, the receiving arm had to carry it across the table to a bin. The authors compared two successful runs of this RoboDojo task on seed 0, layout 0, with GPT-6.2 Astra set to xhigh, the highest reasoning effort tested. The uni-robot-agent motion tool accepts a target pose and allows up to 24 control steps per call, equivalent to 0.96 seconds at 25 Hz. Each return includes tracking feedback and images from the head and moving arm’s wrist. The transfer took four such calls, lasting 24, 22, 22 and 19 steps. Each time, the model was given another view and had to issue the next instruction. [Figure 12, p. 14](https://arxiv.org/pdf/2612.12448v1#page=14) · [Appendix F, Table 6, p. 30](https://arxiv.org/pdf/2612.12448v1#page=30)

Kinex Basic exposes joint targets, state and the robot’s kinematics. The agent can plan several waypoints in Python and return a chosen camera frame when a new decision is due. **One call lifted, carried and lowered the bottle over 46 control steps. The next image went to the model just before it had to decide whether to release the bottle over the bin.** Both agents finished the task. Estimated API cost for the entire episode was $0.80 with Basic and $3.95 with uni-robot-agent. The two programs also took different paths through the control steps. The trace establishes which observations the interfaces required, while the dollar figures include the whole episode. [§5.3, p. 13](https://arxiv.org/pdf/2612.12448v1#page=13) · [Appendix E.3, p. 28](https://arxiv.org/pdf/2612.12448v1#page=28)

{% assign bottle_figure = page.figures[2] %}
{% include paper-figure.html figure=bottle_figure lang="en" %}

### What practice changes

**Code-as-Policy produces one executable program for a fixed task.** Workers start with the current program and try different scenes in simulation. Each run yields a trace, images and a verdict from the simulator’s evaluator. A separate distillation agent reads these together and writes the next version. Figure 7 illustrates the reasoning with a missed grasp in dim light. A revision can test whether the object is held and retry the grasp before transport. Fresh scenes test whether this change helps beyond the failure that prompted it. At deployment the selected program still reads live sensors and executes its own recovery branches. The program makes those decisions without calling a language model. [§4.1 and Figure 7, p. 8](https://arxiv.org/pdf/2612.12448v1#page=8)

**Code-as-Skill changes what an online agent can call.** Workers practice different tasks with a shared collection of Python functions and short Markdown guides. A worker can carry helper code into another episode of its trial while starting again with a fresh scene and conversation. The evaluator scores outside the worker’s workspace. The distillation agent compares scored traces, changes to code and worker notes, then consolidates useful routines. Before publication, a check parses the Python and verifies that functions named in a guide actually exist. When backtesting is enabled, a new worker retries a previously solved task from a fresh start with the updated library. A pass retires that task from practice, and a failure reopens it. During deployment the model sees guide names and descriptions, reads the relevant guide on demand, and chooses a tool for its current observation. [§2.3, p. 5](https://arxiv.org/pdf/2612.12448v1#page=5) · [§4.2, p. 9](https://arxiv.org/pdf/2612.12448v1#page=9) · [Appendix D, pp. 26–27](https://arxiv.org/pdf/2612.12448v1#page=26)

## Operating Conditions

### Which part of the physical run became faster?

The authors brought two I2RT YAM arms, grippers and cameras into the same runtime. Onboarding includes checking frame and camera calibration and storing verified parameters in device profiles. They distilled one standalone program per task in simulation. For bowl stacking there were five candidates per round for six rounds. The selected program rose from zero to full success on development seeds. On a separate five-seed check, the round-three program solved three cases and the round-six program solved all five. The selected code then ran unchanged on hardware. Figure 14 separates the development measurements from the two held-out checks. [§3.2, p. 7](https://arxiv.org/pdf/2612.12448v1#page=7) · [§5.4 and Figure 13, p. 14](https://arxiv.org/pdf/2612.12448v1#page=14) · [Figure 14, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

All three methods faced three initial layouts per task. OpenRUA and interactive Kinex Basic used GPT-6.2 Astra at medium effort for bowls and high effort for bottles. Each standalone program ran without a model call. Wall time covers the full episode. Motion time counts robot movement. Values are means with standard deviations across the three layouts. [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

| Physical task and controller | Success | Wall time (s) | Motion time (s) | Model API (USD) |
| --- | --- | --- | --- | --- |
| Bowl stacking · OpenRUA | 3/3 | 319.1 ± 26.3 | 85.3 ± 5.2 | 1.23 ± 0.16 |
| Bowl stacking · Kinex Basic | 3/3 | 217.0 ± 7.9 | 42.6 ± 2.9 | 0.66 ± 0.03 |
| Bowl stacking · Code-as-Policy | 3/3 | 69.3 ± 2.5 | 69.3 ± 2.5 | No calls |
| Bottle standing · OpenRUA | 3/3 | 574.5 ± 8.9 | 183.5 ± 12.9 | 2.71 ± 0.22 |
| Bottle standing · Kinex Basic | 3/3 | 396.0 ± 60.2 | 96.9 ± 15.1 | 1.33 ± 0.26 |
| Bottle standing · Code-as-Policy | 3/3 | 122.6 ± 19.2 | 122.6 ± 19.2 | No calls |

**For bowl stacking the standalone program spent 69.3 seconds moving, longer than the 42.6 seconds of motion under interactive Basic.** Basic had a 174.4-second gap between its mean wall and motion times. For bottle standing the same gap was 299.1 seconds. The standalone program’s wall and motion times coincide to the precision of the table for both tasks. This accounts for how an episode can finish over three times faster even as its motions take longer. The reported gap aggregates time outside robot motion. The table measures API use during deployment, and developing each program also required simulator runs and model calls. [Table 2 and Figure 14, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

### When does a library help an interactive agent?

RoboDojo tested two simulated ARX X5 arms on 42 tasks with two layouts each, or 84 episodes per condition. The simulator paused during model reasoning and the official evaluator scored the result. Kinex Basic and Kinex with a learned library both received RGB cameras and the same underlying joint controls. At medium effort Basic solved 47.62% and the library raised this to 70.24%, near uni-robot-agent at 71.43%. At xhigh effort the gap between the two Kinex conditions narrowed to 77.38% versus 79.76%. Across those xhigh episodes Basic averaged 6.6 minutes and $1.11 per episode versus 22.1 minutes and $5.31 with uni-robot-agent. Taken alongside the bottle trace, the aggregate adds an important condition to the timing result. The simpler interface was inexpensive at medium effort too, but it placed a larger demand on the agent to write effective control routines. [§5.1, p. 9](https://arxiv.org/pdf/2612.12448v1#page=9) · [Table 1, p. 10](https://arxiv.org/pdf/2612.12448v1#page=10) · [§5.3, p. 13](https://arxiv.org/pdf/2612.12448v1#page=13)

RoboCasa tested whether those routines could transfer across kitchen tasks. Here the PandaOmron mobile manipulator supplied RGB-D, joint, gripper and base interfaces. Claude Opus 5.5 built a shared library over ten practice waves on the pretrain split. A fresh GPT-6.2 Astra agent at xhigh effort received each frozen version and the same 50 target tasks at seeds 20 and 21, for 100 episodes per version. Only 16 target tasks were held-out composite tasks. The other 34 were seen task types in new evaluation scenes. Success rose from 41% with an empty library to 82% with the final version. A concrete addition was a placement routine that keeps the gripper closed if depth indicates no supporting surface below the object. Another used near-range wrist depth to check that an object remained held during transport. These are callable checks a model can reuse on a new kitchen layout. [§5.2 and Figure 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11) · [Figure 9, p. 12](https://arxiv.org/pdf/2612.12448v1#page=12) · [Appendix E.1, p. 27](https://arxiv.org/pdf/2612.12448v1#page=27)

A single coffee task shows the limits of a good intermediate check. On seed 20 a library call corrected the arm’s maximum joint error from 0.0169 to 0.0011 radians and ended just 0.17 mm from the requested tool position. The mug later shifted and the episode timed out. On seed 21 the agent with the library finished in 303 steps while Basic used all 600. The final score depends on what happens to the object after a well-tracked reach. A local position error and a task success rate answer different questions about that run. [Appendix E.3, p. 29](https://arxiv.org/pdf/2612.12448v1#page=29)

## Further Analysis

The reusable design is to put a sensor check where its result can change the next action, as in the depth-guarded release, and measure separately how long the robot moves and how long the episode takes. The authors also ship a HandsOn adapter for 66 simulated tasks with two ROKAE AR5 arms, three RGB views and a Wuji hand on each arm, controlled by a palm pose and 20 joint targets per hand. Success counts and physical timing for that embodiment remain open measurements. [Table 4, p. 26](https://arxiv.org/pdf/2612.12448v1#page=26) · [Authors’ HandsOn adapter](https://github.com/stacx-lab/kinex-sim/blob/cf8bf8a1b9e639500cce92b81e6f0fb35f083718/docs/handson.md)

**Limitation (authors).** The system relies on general-purpose agents for spatial reasoning and code generation. Reconstructing real scenes and dynamics for practice is also outside its current capabilities. [§7, p. 17](https://arxiv.org/pdf/2612.12448v1#page=17)

**Proposed check.** Pair a standalone program with interactive Basic on unseen initial states with identical sensor access, then record task success, wall and motion time, and the 95th percentile of observation-to-command latency. Keeping the simulation search cost for that program would also allow its deployment savings to be evaluated over repeated use.

### Related Papers

- [How RESET checks a simulator built from one demonstration](/paper/p/2611.31894/)
- [How DemoEvo converts one demonstration into a camera-driven program](/paper/p/2612.19550/)
- [How RehearseBot tests code in a reconstructed scene](/paper/p/2612.24939/)
- [Why a mosaic task failed on real arms after success in Narcissus](/paper/p/2612.26114/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 다음 동작을 이미 수행할 수 있어도 짧은 동작이 끝날 때마다 모델에 영상을 보내면 응답을 기다리는 동안 로봇이 멈춘다. 같은 제어 코드가 시뮬레이션과 실물에서 서로 다른 시점에 영상을 읽는 문제도 있다.
- **기여.** Kinex에서는 코드를 쓰는 에이전트가 다음 판단을 언제 모델에 맡길지 정한다. 시뮬레이션에서 연습한 결과를 한 과제를 혼자 수행하는 프로그램이나 여러 과제에서 다시 부를 수 있는 도구 모음으로 남긴다.
- **핵심 설계.** Python 프로그램이 공통 world clock을 기준으로 ROS 2 센서와 구동기를 함께 제어한다. 별도의 에이전트가 실행 기록과 독립 평가기의 성공·실패 판정을 읽고 프로그램이나 도구를 고친다.
- **검증.** 실물 양팔 그릇 포개기에서 대화형 Kinex와 독립 실행 프로그램은 모두 세 배치에서 세 번 성공했다. 독립 프로그램은 로봇을 더 오래 움직였는데도 평균 완료 시간은 217.0초에서 69.3초로 줄었다.
- **한계.** 실물에서 시간을 측정한 과제는 두 I2RT YAM 그리퍼로 그릇을 포개고 병을 세우는 과제다. 다섯 손가락 Wuji Hand는 지원하는 HandsOn 시뮬레이터의 구성에 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 모델이 다음 동작을 정하려면 무엇을 봐야 하나

Figure 5에서는 큐브 하나가 트레이 밖에 놓여 있다. 짧은 Python 코드가 카메라 영상을 읽고 큐브가 트레이 안에 있는지 검사한 뒤, 영상과 거짓이라는 판정값을 모델에 돌려준다. 이를 본 에이전트는 큐브를 집어 트레이에 놓고 카메라를 다시 읽는 스크립트를 쓴다. 두 번째 호출에서 받은 영상에는 트레이 안에 큐브가 있고 판정값도 참으로 바뀐다. 모델이 본 두 장면 사이에는 집기와 놓기가 모두 들어 있다. 놓기 전에 판단을 한 번 더 받아야 한다면 그 지점에서 코드를 끝내고 새 영상부터 돌려줄 수도 있다. 이 그림은 인터페이스를 설명하는 예시다. 아래 병 운반 실험에서는 에이전트가 실제로 어느 지점에서 영상을 요청했는지 추적한다. [§2.2와 Figure 5, p. 5](https://arxiv.org/pdf/2612.12448v1#page=5)

Kinex는 카메라, 팔, 그리퍼에 각각 이름을 붙이고 ROS 2 장치로 공개한다. 관절각이나 RGB 영상처럼 연속으로 들어오는 측정값은 topic으로 읽는다. 목표 위치에 맞는 관절각을 구하는 inverse kinematics처럼 요청에 답 하나가 필요한 계산은 service에 맡긴다. 시간이 걸리는 팔 동작은 action으로 요청해 진행 상태를 받거나 취소할 수 있다. `exec` 한 번에 이 셋을 조합하는 Python 코드를 실행할 수 있다. Example 1에서는 영상에서 찾은 큐브의 점을 **촬영 시각의 카메라 자세**로 world frame에 옮긴다. 두 팔에 목표를 주고 함께 움직이게 한 뒤, 양쪽이 끝나면 새 영상을 반환한다. 각 스크립트가 종료된 후에도 장치와 좌표계 변환 이력은 실행기에 남는다. 따라서 손목 카메라가 영상 처리 중 움직였더라도 해당 장면을 찍은 순간의 자세로 물체 위치를 계산할 수 있다. [§2.1, p. 4](https://arxiv.org/pdf/2612.12448v1#page=4) · [Example 1, p. 6](https://arxiv.org/pdf/2612.12448v1#page=6) · [부록 A.2, p. 24](https://arxiv.org/pdf/2612.12448v1#page=24)

팔을 움직이고 잠시 기다리는 데에도 어느 시계를 쓸지 정해야 한다. Stepped simulation에서는 모델이 생각하는 동안 물리 시간이 멈춘다. 연속으로 실행하는 시뮬레이터도 렌더링이 무거우면 현실보다 느리게 간다. 컴퓨터 시계만 보고 기다린 프로그램은 가상 팔이 목표 가까이 오기도 전에 다음 영상을 요청할 수 있다. Kinex는 센서의 시각과 대기 시간을 모두 환경의 물리가 진행되는 **world time**으로 읽는다. Figure 6의 예시에서 0.2초를 기다리라고 한 코드는 실물에서 실제 시간 200밀리초, 연속 시뮬레이션에서 240밀리초, stepped simulation에서 80밀리초 만에 돌아온다. 세 경우 모두 환경에서는 0.2초가 지났다. 그림의 수치는 시계가 어떻게 대응되는지 설명하기 위한 값이다. [§3.3과 Figure 6, p. 7](https://arxiv.org/pdf/2612.12448v1#page=7)

### 한 팔이 다른 팔에게 병을 넘긴 뒤 언제 다시 볼까

RoboDojo의 병 운반 과제에서 한 팔이 다른 팔에게 병을 넘겼다. 이제 건네받은 팔이 탁자를 가로질러 수거함 위로 병을 옮겨야 한다. 저자들은 seed 0, layout 0에서 같은 GPT-6.2 Astra를 이번 실험에서 가장 높은 xhigh reasoning effort로 설정해 두 성공 기록을 비교했다. uni-robot-agent의 이동 도구는 목표 자세를 한 번 입력받아 최대 24개 제어 스텝까지 진행한다. 25 Hz 제어에서는 길어도 0.96초다. 호출이 끝날 때마다 목표를 얼마나 잘 따라갔는지와 함께 머리 카메라, 움직인 팔의 손목 카메라 영상이 모델에 돌아간다. 병을 운반하는 동안에는 24, 22, 22, 19스텝에 걸쳐 네 번 호출했다. 그때마다 모델이 다시 영상을 받아 다음 명령을 내려야 했다. [Figure 12, p. 14](https://arxiv.org/pdf/2612.12448v1#page=14) · [부록 F, Table 6, p. 30](https://arxiv.org/pdf/2612.12448v1#page=30)

Kinex Basic에서는 에이전트가 로봇의 기구학과 관절 상태를 읽고 Python으로 여러 경유점의 관절 목표를 만들어 보낸다. 그 과정에서 새 영상을 모델에게 보여 줄 시점도 직접 고른다. **한 번의 호출로 병을 들고 운반한 뒤 낮추는 데까지 46개 제어 스텝을 실행했다. 모델이 다음 영상을 받은 때는 수거함 위에서 병을 놓아도 될지 결정하기 직전이었다.** 두 방법 모두 과제에 성공했고 episode 전체의 추정 API 비용은 Basic이 0.80달러, uni-robot-agent가 3.95달러였다. 두 실행에서 팔이 거친 동작과 제어 스텝 수도 다르다. 실행 기록에서는 어느 영상 반환이 도구의 규칙 때문에 필요했는지 알 수 있고, 비용은 각 방법으로 수행한 episode 전체에 대응한다. [§5.3, p. 13](https://arxiv.org/pdf/2612.12448v1#page=13) · [부록 E.3, p. 28](https://arxiv.org/pdf/2612.12448v1#page=28)

{% assign bottle_figure = page.figures[2] %}
{% include paper-figure.html figure=bottle_figure lang="ko" %}

### 시뮬레이션에서 연습한 뒤 무엇을 남기나

**Code-as-Policy는 한 과제를 끝까지 수행하는 프로그램을 만든다.** 여러 작업 에이전트가 현재 프로그램으로 같은 과제를 서로 다른 시뮬레이션 장면에서 시도한다. 각 실행에는 동작 기록과 영상, 시뮬레이터 평가기가 내린 성공·실패 판정이 남는다. 별도의 에이전트가 이를 나란히 읽고 다음 버전의 프로그램을 작성한다. Figure 7이 드는 예는 어두운 장면에서 물체를 집지 못한 경우다. 이때 물체를 들고 있는지 먼저 확인하고 놓쳤으면 다시 집도록 코드를 고칠 수 있다. 이어서 새로운 장면에서 고친 프로그램을 시험한다. 최종 코드를 배포해도 새 센서 관측을 읽고 재시도 여부를 결정하는 일은 계속된다. 이때는 프로그램 안의 조건문이 다음 행동을 선택하므로 언어 모델 호출이 사라진다. [§4.1과 Figure 7, p. 8](https://arxiv.org/pdf/2612.12448v1#page=8)

**Code-as-Skill에서는 실행 중인 모델이 부를 수 있는 도구가 늘어난다.** 여러 에이전트가 같은 Python 함수와 Markdown 사용법을 갖고 서로 다른 과제를 연습한다. 한 에이전트가 다음 episode로 넘어가면 장면과 대화는 새로 시작하고, 그 시도에서 작성한 보조 코드는 이어 쓸 수 있다. 성공 여부는 작업 공간 밖에서 시뮬레이터가 판정한다. 기록을 정리하는 에이전트는 판정이 달린 실행 이력, 코드의 변경점, 작업 메모에서 여러 과제에 쓸 수 있는 동작을 찾아 공용 library를 고친다. 게시 전 검사는 Python이 문법에 맞는지, 사용법에 나온 함수가 실제로 정의됐는지 확인한다. Backtest가 켜져 있으면 앞서 성공한 과제를 새 에이전트가 새 시작 상태에서 갱신된 library만 받아 한 번 시도한다. 다시 성공하면 그 과제는 연습 대상에서 빼고 실패하면 연습을 재개한다. 배포 시 모델은 우선 사용법의 이름과 짧은 설명만 보고, 필요한 문서를 펴서 지금 관측한 장면에 맞는 함수를 선택한다. [§2.3, p. 5](https://arxiv.org/pdf/2612.12448v1#page=5) · [§4.2, p. 9](https://arxiv.org/pdf/2612.12448v1#page=9) · [부록 D, pp. 26–27](https://arxiv.org/pdf/2612.12448v1#page=26)

## 실행 조건과 결과

### 실물에서는 어느 시간이 줄었나

저자들은 I2RT YAM 팔 두 대와 그리퍼, 카메라를 같은 실행기에 연결했다. 실물 장치를 등록할 때는 카메라와 좌표계의 보정을 확인하고 검증한 값을 각 장치 프로필에 저장한다. 실험에서는 그릇 포개기와 병 세우기 각각에 대해 시뮬레이션에서 독립 실행 프로그램을 만들었다. 그릇 포개기는 라운드마다 후보 다섯 개를 시험하며 여섯 라운드를 거쳤다. 선택된 프로그램은 개발용 시드에서 성공률이 0%에서 100%까지 올랐다. 별도로 둔 시드 다섯 개에서는 3라운드 프로그램이 세 번, 6라운드 프로그램이 다섯 번 성공했다. Figure 14의 두 마름모가 이 별도 평가다. 저자들은 선정한 코드를 그대로 실물에서 실행했다. [§3.2, p. 7](https://arxiv.org/pdf/2612.12448v1#page=7) · [§5.4와 Figure 13, p. 14](https://arxiv.org/pdf/2612.12448v1#page=14) · [Figure 14, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

실물에서는 과제마다 세 개의 초기 배치에서 세 방법을 비교했다. OpenRUA와 대화형 Kinex Basic은 모두 GPT-6.2 Astra를 썼고 reasoning effort는 그릇에서 medium, 병에서 high였다. 독립 프로그램은 실행 중 모델을 호출하지 않았다. Wall time은 episode가 끝날 때까지 흐른 시간이고 motion time은 로봇이 움직인 시간이다. 아래 값은 배치 세 개의 평균과 표준편차다. [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

| 실물 과제와 제어 방식 | 성공 | Wall time (초) | Motion time (초) | 모델 API (달러) |
| --- | --- | --- | --- | --- |
| 그릇 포개기 · OpenRUA | 3/3 | 319.1 ± 26.3 | 85.3 ± 5.2 | 1.23 ± 0.16 |
| 그릇 포개기 · Kinex Basic | 3/3 | 217.0 ± 7.9 | 42.6 ± 2.9 | 0.66 ± 0.03 |
| 그릇 포개기 · Code-as-Policy | 3/3 | 69.3 ± 2.5 | 69.3 ± 2.5 | 호출 없음 |
| 병 세우기 · OpenRUA | 3/3 | 574.5 ± 8.9 | 183.5 ± 12.9 | 2.71 ± 0.22 |
| 병 세우기 · Kinex Basic | 3/3 | 396.0 ± 60.2 | 96.9 ± 15.1 | 1.33 ± 0.26 |
| 병 세우기 · Code-as-Policy | 3/3 | 122.6 ± 19.2 | 122.6 ± 19.2 | 호출 없음 |

**그릇을 포갤 때 독립 프로그램이 로봇을 움직인 시간은 69.3초로, 대화형 Basic의 42.6초보다 길었다.** Basic의 평균 완료 시간에서 동작 시간을 빼면 그릇은 174.4초, 병은 299.1초가 남는다. 독립 프로그램은 두 과제 모두 표에 제시된 자릿수에서 완료 시간과 동작 시간이 일치한다. 로봇이 더 오래 움직였어도 과제 전체가 세 배 넘게 빨리 끝난 이유를 여기서 읽을 수 있다. 이 차이에는 동작 이외에 소요된 시간이 모두 들어 있다. API 비용 역시 배포 중에 발생한 값이며, 프로그램을 찾기 위해 앞서 수행한 시뮬레이션과 모델 호출에는 별도의 비용이 든다. [Table 2와 Figure 14, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15)

### 실행 중 모델을 계속 쓴다면 library는 언제 도움이 되나

RoboDojo에서는 시뮬레이션의 ARX X5 팔 두 대로 42개 과제를 두 배치씩 풀었다. 조건당 84개 episode다. 모델이 생각하는 동안 시뮬레이션을 멈추고, 결과는 공식 평가기가 채점했다. Kinex Basic과 학습한 library를 추가한 Kinex에는 같은 RGB 카메라와 관절 제어 인터페이스를 줬다. Medium effort에서 Basic의 success rate는 47.62%였고, library를 추가하면 70.24%로 올라 uni-robot-agent의 71.43%에 가까워졌다. Xhigh에서는 두 Kinex 조건이 77.38%, 79.76%로 격차가 작았다. 같은 xhigh 84회에서 Basic의 episode당 시간과 비용은 평균 6.6분과 1.11달러였고 uni-robot-agent는 22.1분과 5.31달러였다. 병 운반 실행처럼 중간 호출을 줄이면 비용을 아낄 수 있지만, 단순한 명령으로도 유효한 제어 코드를 짜야 하는 부담은 에이전트에 돌아간다. Medium에서 Basic과 library를 받은 조건의 큰 성공률 차이가 이 부담을 보여 준다. [§5.1, p. 9](https://arxiv.org/pdf/2612.12448v1#page=9) · [Table 1, p. 10](https://arxiv.org/pdf/2612.12448v1#page=10) · [§5.3, p. 13](https://arxiv.org/pdf/2612.12448v1#page=13)

RoboCasa에서는 주방 과제가 바뀌어도 도구를 재사용할 수 있는지 시험했다. 이동형 PandaOmron의 RGB-D, 관절, 그리퍼, 베이스 제어가 출발점이다. Claude Opus 5.5가 pretrain split에서 열 차례 연습해 공용 library를 만들었다. 각 버전을 고정한 뒤 연습 기록을 보지 않은 GPT-6.2 Astra에게 주고 xhigh effort로 같은 평가 과제 50개를 seed 20과 21에서 실행했다. 버전마다 100회다. 50개 중 16개가 연습에서 제외한 복합 과제이고, 나머지 34개는 연습에 등장한 과제 유형을 새로운 평가 장면에서 푼다. 빈 library의 success rate는 41%, 마지막 버전은 82%였다. 가령 새로 생긴 놓기 함수는 depth를 보고 물체 밑에 받쳐 줄 면이 있을 때만 그리퍼를 연다. 다른 함수는 운반 중 손목 카메라에 가까운 depth 픽셀이 남아 있는지 확인해 물체를 놓쳤는지 판단한다. 주방 배치가 달라져도 이러한 검사는 다시 호출할 수 있다. [§5.2와 Figure 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11) · [Figure 9, p. 12](https://arxiv.org/pdf/2612.12448v1#page=12) · [부록 E.1, p. 27](https://arxiv.org/pdf/2612.12448v1#page=27)

Coffee Setup Mug의 두 시드는 중간 검사의 효력을 더 구체적으로 보여 준다. Seed 20에서는 library의 함수 호출 한 번으로 최대 관절각 오차가 0.0169 rad에서 0.0011 rad로 줄었고 도구 끝은 목표에서 0.17 mm 떨어진 지점에 도착했다. 그러나 뒤이어 머그가 움직이면서 과제는 시간 한도에 걸렸다. Seed 21에서는 library를 받은 에이전트가 303스텝 만에 끝냈고 Basic은 허용된 600스텝을 모두 썼다. 정확히 도달한 뒤 물체와 접촉하면서 무슨 일이 생기는지까지 알아야 최종 성공 여부를 설명할 수 있다. 중간 위치 오차와 episode의 성공률을 함께 기록할 이유다. [부록 E.3, p. 29](https://arxiv.org/pdf/2612.12448v1#page=29)

## 추가 분석

옮겨 쓸 만한 설계는 물체 아래에 받침이 있는지를 보고 그리퍼를 여는 예처럼, **관측 결과에 따라 다음 행동이 달라지는 지점**에 센서 검사를 두고 로봇 동작 시간과 과제 완료 시간을 따로 재는 것이다. 저자들은 HandsOn의 66개 시뮬레이션 과제에 ROKAE AR5 팔 두 대, 각 팔의 Wuji Hand, 세 시점의 RGB 영상을 연결하는 adapter도 공개했다. 양쪽 모두 손바닥 목표 자세와 손가락 관절 목표 20개를 입력받는다. 이 손에서의 성공 횟수와 실물 실행 시간은 별도로 측정할 문제다. [Table 4, p. 26](https://arxiv.org/pdf/2612.12448v1#page=26) · [저자들의 HandsOn adapter](https://github.com/stacx-lab/kinex-sim/blob/cf8bf8a1b9e639500cce92b81e6f0fb35f083718/docs/handson.md)

**한계(저자).** 공간 추론과 코드 생성의 신뢰도는 범용 에이전트의 능력에 달려 있다. 실물 장면과 동역학을 연습용 시뮬레이터에 재구성하는 기능도 향후 과제로 남아 있다. [§7, p. 17](https://arxiv.org/pdf/2612.12448v1#page=17)

**확인 제안.** 센서 접근 권한을 맞춘 상태에서 독립 프로그램과 대화형 Basic에 동일한 미지 초기 상태를 주고, 짝지은 실행마다 성공 여부, 완료 시간, 동작 시간과 관측 후 명령까지 지연의 95백분위수를 기록한다. 프로그램을 찾는 데 든 시뮬레이션 비용까지 남기면 과제를 몇 번 반복할 때 배포 중 절감한 비용이 개발비를 회수하는지도 계산할 수 있다.

### 관련 논문

- [RESET이 시연 한 번으로 만든 시뮬레이션을 검증하는 방법](/paper/p/2611.31894/)
- [DemoEvo가 한 번의 시연을 카메라 입력으로 실행하는 코드로 옮기는 과정](/paper/p/2612.19550/)
- [RehearseBot이 재구성한 장면에서 코드를 점검하는 방식](/paper/p/2612.24939/)
- [Narcissus에서 성공한 모자이크 작업이 실제 로봇 팔에서는 실패한 이유](/paper/p/2612.26114/)
