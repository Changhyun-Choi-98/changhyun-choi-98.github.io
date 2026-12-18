---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents'
description: "Robota-RSI refines robot instructions and tools from execution feedback while keeping model weights fixed. Opus 5.5 solved 49.4% of 340 RoboDojo development episodes."
paper_id: arxiv:2612.13193
permalink: /paper/p/2612.13193/
comment_id: paper-2612.13193
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Yunze Liu
- Jing Wang
- Jin Cao
- Haonan Ge
- Wenkun He
- Zhuoyang Zhang
- Dantong Niu
- Yunong Liu
- Boyi Li
- Zhen Dong
- Yuke Zhu
- Linxi "Jim" Fan
- Song Han
- Han Cai
affiliations:
- NVIDIA
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13193v1
aliases:
- Robota-RSI
resource_links:
- label: Project
  url: https://robota-ai.github.io/robota-rsi/
- label: Release status
  url: https://github.com/robota-ai/robota
summary: Robota-RSI learns shared robot-control instructions and tools from execution feedback while model weights stay fixed. On 340 RoboDojo development episodes, Opus 5.5 reached 49.4% success with skills that check outcomes and recover locally.
summary_ko: Robota-RSI는 모델 가중치를 고정하고, 로봇의 실행 결과를 바탕으로 여러 과제에 쓸 지침과 도구를 개선한다. 동작을 확인하고 실패를 복구하는 skill을 도입하자 Opus 5.5는 RoboDojo 개발 배치 340회에서 49.4%의 성공률을 기록했다.
paper_format: system
paper_tags:
- domain.robotics
- topic.agentic-robotics
- system.rua
- agent.skill-library
- contribution.system
- agent.failure-recovery
- agent.self-verification
- agent.tool-use
featured_tags:
- topic.agentic-robotics
- system.rua
- agent.skill-library
- contribution.system
conditions:
- label: RoboDojo shared strategy and consolidated skills
  source: Tables 1–2, Fig. 7
  tags:
  - evalenv.simulation
  - bench.robodojo
  - metric.success-rate
  - metric.latency
  - agent.skill-library
  - agent.code-generation
- label: LIBERO-Long transfer with a platform adapter
  source: §4.5, Table 5
  tags:
  - evalenv.simulation
  - bench.libero
  - armmodel.franka-panda
  - exposure.held-out
  - transfer.cross-task-transfer
  - metric.success-rate
- label: YAM cell demonstrations after simulation adaptation
  source: §4.4, Fig. 12
  tags:
  - evalenv.real-robot
  - armcount.bimanual
  - task.assembly
  - transfer.real-to-sim
  - protocol.qualitative-demo
figures:
- image: /paper/p/2612.13193/images/figure-4.webp
  alt:
    en: Repeated stacking and sorting programs are combined into a carry tool with stage checks, recovery and two levels of testing.
    ko: 쌓기와 분류에서 반복한 절차를 단계별 검사와 복구가 있는 운반 도구로 합치고 두 가지 시험으로 검증하는 과정.
  caption:
    en: In the center, a misplaced object can trigger another pick. On the right, skill tests locate the failed stage and whole-task runs measure success and cost.
    ko: 가운데에서 물체를 잘못 놓으면 파지 단계로 돌아간다. 오른쪽은 skill 안에서 실패 지점을 찾는 시험과 과제 전체의 성공률·비용을 재는 시험을 보여준다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.13193v1#page=6
- image: /paper/p/2612.13193/images/figure-7.webp
  alt:
    en: Success on 340 Opus development episodes and resource use on 101 layouts solved by both learned harnesses.
    ko: Opus 개발 시행 340회의 성공률과 두 학습 조건이 모두 성공한 101개 배치의 시간·비용·출력·하위 제어 횟수.
  caption:
    en: Panels a and b cover all 340 development episodes. Panels c through f average only over the 101 shared successes.
    ko: 위쪽 a·b는 개발 시행 340회 전체를 비교한다. 아래쪽 c–f는 두 학습 조건이 모두 성공한 101개 배치의 평균이다.
  locator: Figure 7
  source: https://arxiv.org/pdf/2612.13193v1#page=11
- image: /paper/p/2612.13193/images/figure-6.webp
  alt:
    en: The controller calls a native tool backed by perception, motion and a platform adapter. A cup-to-plate example shows the left arm passing the reach test.
    ko: 상위 controller의 호출이 perception, motion, 플랫폼 adapter로 이어진다. 아래 컵 운반 예에서는 왼팔만 경로 검사를 통과한다.
  caption:
    en: Follow the lower panel from the cup and plate arguments through localization and a left-arm dry run to the placement check and its 0.6 cm measurement.
    ko: 아래에서 컵과 접시를 지정한 호출이 물체 위치 측정, 왼팔 경로 검사, 이동과 놓기 확인을 거쳐 0.6 cm라는 측정값을 돌려주는 과정을 볼 수 있다.
  locator: Figure 6
  source: https://arxiv.org/pdf/2612.13193v1#page=7
- image: /paper/p/2612.13193/images/figure-11.webp
  alt:
    en: Three panels connect tracking lag in a shared motion primitive, bounded motion with backoff, and the diffuser reed insertion goal.
    ko: 공통 동작에서 접촉을 감지하는 추종 오차, 일정 거리만 전진한 뒤 물러나는 skill, 디퓨저 막대 삽입 목표를 잇는 세 패널.
  caption:
    en: Read left to right. Contact detection enters the shared library, consolidation bounds the motion, and the target strategy learns when to release a reed.
    ko: 왼쪽부터 접촉을 감지하는 공통 동작, 이동 거리를 제한하고 멈춘 뒤 물러나는 skill, 막대를 놓을 시점을 정한 과제 지침을 보여준다.
  locator: Figure 11
  source: https://arxiv.org/pdf/2612.13193v1#page=14
---

## At a Glance

- **Problem.** Stacking and sorting both require a robot to find an object, choose an arm, grasp it and check its placement. A controller that writes a fresh program for each decision has to express those checks again.
- **Contribution.** Robota-RSI uses execution feedback to improve the instructions and code shared by a robot-use agent across tasks. The controller's model weights stay fixed.
- **Novelty.** Repeated sequences become callable skills that measure the current scene, check intermediate results and attempt bounded recovery. A new task inherits these skills and can learn when to call them.
- **Evidence.** Opus 5.5 completed 31 of 340 RoboDojo development episodes with the original interface, 131 after shared pre-training and 168 after consolidation. On 101 layouts both learned harnesses solved, estimated model cost fell by 45.5%.
- **Limitation.** The Opus development panel reused layouts seen while building the harness. The separate robot evaluation demonstrates two tasks on a dual-arm YAM cell and reports no hardware success rate.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## System Design

What should a robot do when it has lowered a diffuser reed into a bottle and the gripper stops descending? The command tells the robot how far it intended to move. The arm's measured position tells it how far it actually moved. On RoboWild's *Insert Diffuser Reeds*, that difference supplies a cue for deciding when to stop pushing. A second decision remains. The task calls for four reeds, so the robot needs to release the seated reed, set up the next grasp and repeat. Robota-RSI learns these two decisions at different stages. [§4.3, p. 13](https://arxiv.org/pdf/2612.13193v1#page=13) · [Fig. 11, p. 14](https://arxiv.org/pdf/2612.13193v1#page=14) · [Table 7, p. 20](https://arxiv.org/pdf/2612.13193v1#page=20)

### How a procedure becomes a tool

A **harness** consists of a strategy, the instructions the controller reads, and an executable library. During a rollout the controller sees the task instruction, current camera images, robot readings and the history of its calls and their results. At the start of another episode the interaction history resets. The strategy and library carry over. During pre-training, one Opus 5.5 coding agent compares a shared-harness run with a stronger task-specific reference run on the same layout. It can examine the calls, parameters, intermediate outcomes and score to find where one execution lost progress. It revises the common instructions, a routine or the guidance on calling it. The authors test the affected behavior and check for regressions across the source suite. They also check that the shared strategy still points to valid tools and rejects task-specific names. [§§2.1–2.2, pp. 4–5](https://arxiv.org/pdf/2612.13193v1#page=4) · [Fig. 3, p. 5](https://arxiv.org/pdf/2612.13193v1#page=5)

With that first library the controller still writes a program at each decision. **Consolidation** moves recurrent sequences into native tools, each advertised through a name, description and a JSON schema for its arguments. A tool runs a primitive, checks what actually happened, then either advances, makes a limited recovery attempt or returns the failed stage and reason. For example, a placement just outside its target can trigger another pick and placement. The coding agent can test that stage in simulation from several starting states. End-to-end rollouts check whether the edited library reduces execution cost while maintaining or increasing success across the source tasks. The coding agent can change the primitive, the check or the recovery in response to those tests. The model can still request a program when a native call does not cover the subgoal. [§2.3, Eqs. 1–3, p. 5](https://arxiv.org/pdf/2612.13193v1#page=5) · [Figs. 4–5, p. 6](https://arxiv.org/pdf/2612.13193v1#page=6)

Consider the schematic call to carry a cup to a plate. Perception starts with a text-prompted object mask in each RGB view. A learned depth estimate and matches triangulated across calibrated cameras give 3D points. The service removes points belonging to the robot and estimates the object's center, extent and top height. The motion service checks each arm at *both* the pickup and destination poses. An arm qualifies if both poses admit inverse kinematics and the planner finds a collision-free path. If no arm qualifies, the tool reports a refusal before moving. In the authors' illustration only the left arm qualifies. The adapter sends motion and gripper commands, the tool checks placement, and the model receives a short result giving success, the left arm and a placement measurement of 0.6 cm. That number illustrates the interface. The next model decision has access to the result and the current observation. A two-arm handoff can also pause mid-skill to ask the controller to judge a tile's orientation from a wrist view and then resume from the stored state. [Fig. 5, p. 6](https://arxiv.org/pdf/2612.13193v1#page=6) · [Fig. 6 and Eqs. 4–5, p. 7](https://arxiv.org/pdf/2612.13193v1#page=7) · [Eqs. 6–9, p. 8](https://arxiv.org/pdf/2612.13193v1#page=8)

{% assign interface = page.figures[2] %}{% include paper-figure.html figure=interface lang="en" %}

### When to release a diffuser reed

The source library already contains an `advance` routine that detects contact when commanded and measured motion diverge. Consolidation turns it into a reusable operation. It moves a bounded distance, monitors the tracking error, and stops and backs off when the contact check fires. The contact check can therefore use position feedback already available from the arm. More complex insertion routines can call the same operation without each generating its own contact-detection code. [§2.4, Eq. 9, p. 8](https://arxiv.org/pdf/2612.13193v1#page=8) · [§4.3, p. 13](https://arxiv.org/pdf/2612.13193v1#page=13) · [Fig. 11, p. 14](https://arxiv.org/pdf/2612.13193v1#page=14)

For *Insert Diffuser Reeds*, post-training starts a separate copy of the harness and keeps its inherited tool library fixed. Execution traces let the reviser change how the strategy checks a grasp and repositions between reeds. It calls for releasing each reed at the first contact with the bottom of the bottle. The shared skill supplies the stop condition, while the task strategy uses that event to open the gripper and proceed to the next reed. Native success requires all four reeds in the bottle. The best development strategy starting from the consolidated harness completed four of four development trials. It completed two of four fresh executions in the same authored scene, with mean final progress of 0.703. Starting from the pretrained library yielded 0.469 progress and zero completions. Starting from scratch yielded 0.094 and zero. An independent run of a selected strategy can still fail even after a perfect four-run checkpoint. [§4.3, p. 13](https://arxiv.org/pdf/2612.13193v1#page=13) · [Fig. 11, p. 14](https://arxiv.org/pdf/2612.13193v1#page=14) · [Tables 8–9, p. 21](https://arxiv.org/pdf/2612.13193v1#page=21)

{% assign reeds = page.figures[3] %}{% include paper-figure.html figure=reeds lang="en" %}

## Operating Conditions

### Where the extra successes and lower cost come from

The RoboDojo simulation comparison keeps the Opus 5.5 model and the layouts matched. Its baseline uses the original PEAR prompt, three RGB views, proprioception, observation history and an end-effector action interface for each arm. The harness adds perception with estimated depth and executable tools. The authors retained 27 of the benchmark's 42 tasks after inspecting the physics. Seven randomized variants give 34 configurations, ten episodes each. They preserve native physics and scoring for these tasks. Success counts completed episodes, while task score gives graded progress on a scale from zero to one. The Opus panel includes development layouts, and serving route and termination procedure differ across settings. [§3, pp. 8–9](https://arxiv.org/pdf/2612.13193v1#page=8) · [§§3–4.1, p. 9](https://arxiv.org/pdf/2612.13193v1#page=9) · [Appendix A, p. 20](https://arxiv.org/pdf/2612.13193v1#page=20)

Consolidation raised successes from 131 to 168 out of 340 and mean task score from 0.485 to 0.549. The net gain of 37 includes changes in both directions. The robot solved 67 previously failed layouts and lost 30 previous successes. In *Make Kong*, a tile previously staged on the table and regrasped with one arm could instead be passed between two arms with the receiving grasp checked. Success rose from 0/10 to 10/10. *Play Tic Tac Toe* improved from 3/10 to 10/10. These two tasks account for 17 of the 37 net successes. *Build Tower* lost its two previous successes. The Long-Horizon category gained 30 percentage points while Generalization (random) lost 1.4. [Table 2, p. 10](https://arxiv.org/pdf/2612.13193v1#page=10) · [Fig. 7 and task breakdown, p. 11](https://arxiv.org/pdf/2612.13193v1#page=11)

Why did the bill fall when the model made more decisions? Table 2 measures cost on the 101 matched layouts that both learned harnesses solved. Each call now emits a short tool request where the pretrained controller used to write a program. Output shrank from about 2,840 to 325 tokens per decision. Decisions per completed episode rose from 6.35 to 17.99, but generated tokens per episode fell from 18,046 to 5,846. Input grew enough that total tokens rose from about 597,000 to 783,000. The billing calculation prices output, uncached input and cached input separately, with the highest rate for output. Estimated model cost fell from USD 1.266 to USD 0.690 per paired success, and end-to-end time from 10.12 to 6.81 minutes. Low-level control steps also fell, from 503 to 374 on average. These paired means describe the work to finish a common layout. Computing expenditure across all 340 attempts would also require the cost of failed executions. [Eq. 2, p. 5](https://arxiv.org/pdf/2612.13193v1#page=5) · [Table 2, p. 10](https://arxiv.org/pdf/2612.13193v1#page=10)

{% assign result = page.figures[1] %}{% include paper-figure.html figure=result lang="en" %}

### What transfers to another controller, task or robot

| Environment and comparison | Result and scope |
| --- | --- |
| RoboDojo simulation, 340 episodes per setting. Keep the Opus-developed strategy and tools, change the controller, and compare each controller with its local baseline. | Without a harness, with shared pre-training and after consolidation, PEAR reached 2.1%, 16.8% and 24.4% success. GPT-6.2 Astra reached 40.0%, 48.5% and 65.3%. The transferred code received no backbone-specific revisions. Serving budgets varied by setting. [§3, p. 9](https://arxiv.org/pdf/2612.13193v1#page=9) · [Table 4, p. 15](https://arxiv.org/pdf/2612.13193v1#page=15) |
| LIBERO-Long simulation, single-arm Panda. Both Opus conditions use the same USD 4 model budget, official step limits and five unseen starts per task across ten tasks. | Direct end-effector control completed 28/50. The shared strategy and tools with a LIBERO adapter completed 40/50. Median model calls fell from 33 to 5. The adapter supplied platform geometry and interfaces, and the authors adjusted tool settings on development starts. [§3, p. 9](https://arxiv.org/pdf/2612.13193v1#page=9) · [Table 5, p. 15](https://arxiv.org/pdf/2612.13193v1#page=15) |
| RoboWild simulation, ten Mobile ALOHA tasks. Each initialization receives 30 strategy updates per task with its own inherited library fixed. | Native successes in 40 final executions were 1 from scratch, 2 with pre-training and 6 with consolidation. Mean progress was 0.293, 0.392 and 0.488. Each task's selected strategy was tested four times in the same scene. [Table 3, p. 11](https://arxiv.org/pdf/2612.13193v1#page=11) · [Table 9, p. 21](https://arxiv.org/pdf/2612.13193v1#page=21) |
| Physical dual-arm YAM cell. The authors reconstructed the cell in simulation and post-trained a separate copy for each task. | The robot reoriented mahjong tiles, formed a kong and drew a replacement. In a second demonstration it placed tiles to assemble a target logo. Real failures went back into simulation before the next robot run. The paper presents qualitative demonstrations. [§4.4 and Fig. 12, p. 14](https://arxiv.org/pdf/2612.13193v1#page=14) |

RoboWild illustrates why progress and full completion deserve separate columns. Each initial strategy and its 30 revisions received four development executions apiece, or 124 per task and initialization, with a 600-step limit per execution. For an incomplete episode the evaluator counts which initially false conditions become true by the end, including conditions on individual objects. The authors choose the highest mean development progress before testing. In *Pack Eggs*, changes to grasp offsets, checks on the lid and steps reserved for closing it produced development successes. In the final tests all three strategies failed to complete the task, although the consolidated one earned 0.766 progress. [§3, p. 9](https://arxiv.org/pdf/2612.13193v1#page=9) · [Appendix B.2 and Table 9, p. 21](https://arxiv.org/pdf/2612.13193v1#page=21)

## Further Analysis

A reusable part of the reed insertion procedure is the question each layer can answer. A short motion and a tracking check tell the tool when movement has met resistance. The task strategy can decide that this particular contact is the moment to release a reed. This division gives another task a tested motion routine and room to change what it does with the result. [§4.3, p. 13](https://arxiv.org/pdf/2612.13193v1#page=13) · [Fig. 11, p. 14](https://arxiv.org/pdf/2612.13193v1#page=14)

**Limitation (this reading).** Consolidation changes both the calling interface and the actions a skill can verify or recover. The reported cost comparison therefore measures their combined effect on jointly solved layouts. As of December 9, 2026, the authors listed full code release as forthcoming. [§4.2 and Table 2, p. 10](https://arxiv.org/pdf/2612.13193v1#page=10) · [Authors' repository](https://github.com/robota-ai/robota)

**Proposed check.** Give both controllers the same primitives, observations, checks and retries on new matched layouts. Expose the procedure as a native tool in one condition and have the controller generate the sequence in the other. Report total model cost and wall time including timeouts, alongside successes and failed stages.

### Related Papers

- [How BennuFork compares parallel revisions of robot code](/paper/p/2612.07080/)
- [What changes when Thinker-RSI revises its own checks](/paper/p/2612.18668/)
- [Why XR-Harness rejected a correct plan revision](/paper/p/2612.26417/)
- [When HARP’s reflections on driving failures improve the next run](/paper/p/2612.13865/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체를 쌓을 때도 분류할 때도 로봇은 물체를 찾고, 팔을 고르고, 집어서 제대로 놓았는지 확인해야 한다. Controller가 판단할 때마다 프로그램을 새로 쓰면 같은 검사도 거듭 작성한다.
- **기여.** Robota-RSI는 여러 과제의 실행 결과를 바탕으로 로봇 에이전트가 함께 쓰는 지침과 실행 코드를 개선한다. Controller의 모델 가중치는 고정한다.
- **핵심 설계.** 반복되는 동작을 하나의 호출 가능한 skill로 묶는다. Skill은 현재 장면에서 필요한 값을 측정하고, 각 단계의 결과를 확인하며, 허용 횟수 안에서 복구를 시도한다. 새 과제는 이 skill을 물려받아 언제 호출할지 학습한다.
- **검증.** Opus 5.5는 RoboDojo 개발 배치 340회 중 기본 제어 방식으로 31회, 공통 도구를 학습한 뒤 131회, skill로 통합한 뒤 168회 성공했다. 두 학습 조건이 모두 성공한 101개 배치에서 추정 모델 비용은 45.5% 줄었다.
- **한계.** Opus의 RoboDojo 평가에는 harness 개발 중에 본 배치가 쓰였다. 실물에서는 양팔 YAM으로 두 과제를 시연했으며, 반복 시행의 성공률은 보고하지 않았다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 시스템 설계

디퓨저 병에 막대를 꽂는 로봇을 생각해 보자. 그리퍼를 조금 더 내리라고 명령했는데 팔의 실제 위치는 거의 변하지 않는다. RoboWild의 *Insert Diffuser Reeds*에서는 이렇게 **움직이려던 거리와 실제로 움직인 거리의 차이**를 접촉 단서로 쓴다. 여기서 한 가지 판단이 더 필요하다. 막대 네 개를 모두 꽂으려면 바닥에 닿은 막대는 놓아주고 그리퍼를 다음 막대로 옮겨야 한다. Robota-RSI에서는 ‘언제 움직임을 멈출까’와 ‘그때 잡고 있는 막대를 놓을까’를 서로 다른 단계에서 학습한다. [§4.3, 13쪽](https://arxiv.org/pdf/2612.13193v1#page=13) · [그림 11, 14쪽](https://arxiv.org/pdf/2612.13193v1#page=14) · [표 7, 20쪽](https://arxiv.org/pdf/2612.13193v1#page=20)

### 매번 작성하던 절차를 어떻게 도구로 만드는가

논문에서 **harness**는 controller가 읽는 과제 수행 지침인 **strategy**와 실제 동작을 수행하는 **도구 라이브러리**를 함께 가리킨다. 로봇이 과제를 수행하는 동안 controller는 언어 지시, 현재 카메라 영상과 로봇 상태, 지금까지 호출한 도구와 반환값을 본다. 새 episode가 시작되면 이전 배치의 호출 기록은 비운다. 여러 배치에 걸쳐 쌓이는 것은 공통 지침과 실행 코드다. Pre-training에서 Opus 5.5 코딩 에이전트는 같은 배치에서 얻은 두 실행을 대조한다. 하나는 현재 공통 harness로 수행한 결과이고, 다른 하나는 이전에 그 과제에 맞춰 개선해 더 높은 점수를 얻은 실행이다. 어느 도구를 어떤 인자로 불렀고 어디서 진행이 갈렸는지 본 뒤, 공통 지침이나 개별 routine, 도구 호출법을 수정한다. 바꾼 동작을 따로 시험하고 원래의 여러 과제에서 성능이 떨어졌는지도 본다. 지침에 쓴 도구 이름은 유효한지 검사하고, 특정 과제의 이름을 넣은 지침은 걸러낸다. [§§2.1–2.2, 4–5쪽](https://arxiv.org/pdf/2612.13193v1#page=4) · [그림 3, 5쪽](https://arxiv.org/pdf/2612.13193v1#page=5)

이 단계를 마쳐도 controller는 판단할 때마다 여러 도구를 잇는 프로그램을 작성한다. **Consolidation** 단계에서는 반복해서 나타난 순서를 찾아 이름, 설명, JSON 인자 형식을 갖춘 native tool로 만든다. 예를 들어 운반 skill은 물체를 놓은 직후 위치를 확인한다. 목표를 조금 벗어나면 다시 집어 놓고, 정해 둔 횟수를 소진하면 실패한 단계와 이유를 반환한다. 저자들은 서로 다른 초기 상태에서 skill 하나를 시험해 어느 동작이나 검사가 잘못됐는지 찾아낸다. 그런 다음 과제를 처음부터 끝까지 수행해 전체 성공률을 유지하면서 실행 비용이 줄었는지 본다. 두 시험 결과를 바탕으로 동작, 검사, 복구 절차 중 필요한 부분을 다시 고친다. Controller는 마련된 skill을 한 번에 부를 수도 있고, 알맞은 skill이 없으면 실행할 프로그램을 작성할 수도 있다. [§2.3, 식 1–3, 5쪽](https://arxiv.org/pdf/2612.13193v1#page=5) · [그림 4–5, 6쪽](https://arxiv.org/pdf/2612.13193v1#page=6)

저자가 그린 **컵을 접시로 옮기는 예**를 따라가면 호출 하나의 범위가 보인다. Perception 모듈은 각 시점의 RGB 영상에서 텍스트로 지정한 물체를 분할한다. 모델이 추정한 depth와 보정된 카메라 사이의 대응점을 삼각측량한 깊이로 물체의 3차원 점군을 만든다. 로봇 몸체에 속한 점을 빼고 중심, 크기, 위쪽 높이를 구한다. Motion 모듈은 각 팔이 컵을 잡을 자세와 접시에 놓을 자세 **양쪽**에서 inverse kinematics를 풀 수 있는지, 충돌 없는 경로를 만들 수 있는지 먼저 확인한다. 어느 팔도 조건을 충족하지 못하면 움직이기 전에 호출을 거절한다. 그림에서 조건을 통과한 팔은 왼팔이다. 플랫폼 adapter가 이동·파지·놓기 명령을 수행하면 skill이 놓인 위치를 확인하고, controller에 성공 여부, 사용한 왼팔, 놓기 검사에서 얻은 0.6 cm를 반환한다. 0.6 cm는 이 도식의 예시값이다. Controller는 다음 판단에서 이 결과와 현재 관측을 함께 볼 수 있다. 양팔로 패를 건네는 skill은 중간 상태를 저장한 뒤 손목 영상으로 패 방향을 판정해 달라고 controller에 요청하고, 판정이 돌아오면 이어서 실행할 수도 있다. [그림 5, 6쪽](https://arxiv.org/pdf/2612.13193v1#page=6) · [그림 6과 식 4–5, 7쪽](https://arxiv.org/pdf/2612.13193v1#page=7) · [식 6–9, 8쪽](https://arxiv.org/pdf/2612.13193v1#page=8)

{% assign interface = page.figures[2] %}{% include paper-figure.html figure=interface lang="ko" %}

### 병에 꽂은 디퓨저 막대를 언제 놓는가

여러 과제에서 학습한 공통 라이브러리에는 위치 명령과 실제 움직임의 차이로 접촉을 감지하는 `advance`가 있다. Consolidation은 이를 여러 삽입 작업에서 부를 수 있는 skill로 다듬는다. 한 번에 정해진 거리만큼 움직이고 추종 오차를 지켜보다가 접촉 조건에 걸리면 멈추고 조금 물러난다. 따라서 이 접촉 검사는 이미 팔의 위치 제어에 쓰이는 피드백으로 수행할 수 있다. 더 복잡한 삽입 절차에서도 이미 검사와 복구를 갖춘 이 skill을 불러 쓸 수 있다. [§2.4, 식 9, 8쪽](https://arxiv.org/pdf/2612.13193v1#page=8) · [§4.3, 13쪽](https://arxiv.org/pdf/2612.13193v1#page=13) · [그림 11, 14쪽](https://arxiv.org/pdf/2612.13193v1#page=14)

*Insert Diffuser Reeds*의 post-training은 harness를 별도로 복사한 뒤 물려받은 도구를 고정하고 시작한다. 코딩 에이전트는 이 과제의 실행 기록을 읽고 막대를 잘 잡았는지 확인하는 방법, 다음 막대로 넘어갈 때의 위치, 잡은 막대를 놓을 시점을 지침에서 고친다. 수정된 지침은 막대가 병 바닥에 처음 닿을 때 그리퍼를 열도록 한다. 공통 skill이 접촉을 감지해 동작을 멈추면, 과제 지침은 그 사건을 막대를 놓고 다음 막대로 넘어갈 시점으로 해석한다. 최종 성공 조건은 막대 네 개가 모두 병에 꽂혀 있는 것이다. 통합한 harness에서 출발해 개발 단계에서 선정된 지침은 당시 네 번 모두 성공했다. 같은 장면에서 독립적으로 다시 네 번 실행하자 두 번 성공했고 평균 진척도는 0.703이었다. Pre-training만 거친 도구에서 출발한 지침은 0.469, 처음부터 시작한 지침은 0.094의 진척도를 얻었고 두 조건 모두 네 번 중 완수한 시행은 없었다. [§4.3, 13쪽](https://arxiv.org/pdf/2612.13193v1#page=13) · [그림 11, 14쪽](https://arxiv.org/pdf/2612.13193v1#page=14) · [표 8–9, 21쪽](https://arxiv.org/pdf/2612.13193v1#page=21)

{% assign reeds = page.figures[3] %}{% include paper-figure.html figure=reeds lang="ko" %}

## 실행 조건과 결과

### 새로 성공한 배치와 비용을 비교한 배치

RoboDojo 시뮬레이션에서는 Opus 5.5를 고정하고 같은 배치끼리 짝지어 비교했다. 기본 조건은 PEAR의 기존 prompt를 사용한다. 세 시점 RGB 영상, proprioception, 관측 이력을 읽고 팔별 end-effector 동작을 낸다. Harness를 쓰면 추정 depth를 활용하는 perception과 실행 도구도 쓸 수 있다. 저자들은 원래 42개 과제의 물리 설정을 검토한 뒤 27개를 남겼다. 여기에 물체 배치를 무작위로 바꾸는 변형 7개를 더해 34개 설정을 만들고, 설정별로 10번씩 실행했다. 선정한 과제의 원래 물리 파라미터와 채점 기준을 그대로 쓴다. Success rate는 완료 조건을 만족한 episode의 비율이고, task score는 부분 진행을 0에서 1까지 인정하는 점수다. Opus 평가에는 harness 개발 때 사용한 배치가 포함되며 모델 제공 경로와 종료 절차도 조건별로 달랐다. [§3, 8–9쪽](https://arxiv.org/pdf/2612.13193v1#page=8) · [§§3–4.1, 9쪽](https://arxiv.org/pdf/2612.13193v1#page=9) · [부록 A, 20쪽](https://arxiv.org/pdf/2612.13193v1#page=20)

Consolidation 전후에 성공은 131/340에서 168/340으로, 평균 task score는 0.485에서 0.549로 올랐다. 순증가 37회를 배치별로 풀어 보면, 그전까지 실패했던 67개를 새로 풀었고 그전까지 성공했던 30개를 놓쳤다. *Make Kong*에서는 패를 탁자에 놓았다가 한 팔로 다시 잡던 절차를 양팔 간 전달로 바꿨다. 받는 팔이 잡았는지 확인하는 동작까지 포함하자 성공이 0/10에서 10/10으로 늘었다. *Play Tic Tac Toe*도 3/10에서 10/10으로 올랐다. 두 과제에서 얻은 추가 성공 17회가 전체 순증가 37회에 포함된다. *Build Tower*에서는 종전에 성공했던 두 배치를 모두 놓쳤다. 범주별로 보면 Long-Horizon은 30%p 상승했고 Generalization (random)은 1.4%p 하락했다. [표 2, 10쪽](https://arxiv.org/pdf/2612.13193v1#page=10) · [그림 7과 과제별 결과, 11쪽](https://arxiv.org/pdf/2612.13193v1#page=11)

모델을 더 자주 불렀는데 추정 비용은 왜 줄었을까? 표 2의 비용은 두 학습 조건 모두 성공한 101개 배치에서 계산했다. Pre-training만 거쳤을 때 모델은 판단할 때마다 프로그램을 써야 했다. 통합 뒤에는 도구 이름과 인자를 담은 짧은 호출을 내보낸다. 판단 한 번당 출력은 약 2,840토큰에서 325토큰으로 줄었다. 한 episode에서 controller가 판단한 횟수는 평균 6.35회에서 17.99회로 늘었지만, 생성한 토큰은 18,046개에서 5,846개로 줄었다. 입력이 늘어 총 토큰은 오히려 약 59만 7천 개에서 78만 3천 개로 증가했다. 저자들은 출력, 캐시를 쓰지 않은 입력, 캐시된 입력에 서로 다른 단가를 적용하며 출력 단가가 가장 높다. 공통 성공 배치 한 건당 추정 모델 비용은 1.266달러에서 0.690달러, 처음부터 완료까지 걸린 시간은 10.12분에서 6.81분으로 감소했다. 로봇의 하위 제어 step도 평균 503회에서 374회로 줄었다. 이 값은 같은 배치를 끝내는 데 든 비용을 비교한다. 전체 340회 운용 비용을 알려면 실패한 실행에 들어간 비용까지 합산해야 한다. [식 2, 5쪽](https://arxiv.org/pdf/2612.13193v1#page=5) · [표 2, 10쪽](https://arxiv.org/pdf/2612.13193v1#page=10)

{% assign result = page.figures[1] %}{% include paper-figure.html figure=result lang="ko" %}

### Controller, 과제, 로봇이 달라지면 무엇을 옮겨 쓸 수 있는가

| 환경과 비교 조건 | 결과와 적용 범위 |
| --- | --- |
| RoboDojo 시뮬레이션, 조건당 340회. Opus로 개발한 지침·도구를 다른 controller에 그대로 연결하고, 각 모델의 기본 조건과 비교했다. | 기본 제어, 공통 pre-training, consolidation 순으로 PEAR 성공률은 2.1%, 16.8%, 24.4%였다. GPT-6.2 Astra는 40.0%, 48.5%, 65.3%였다. 두 모델에 맞춘 별도 harness 수정은 없었고 모델 서비스의 실행 예산은 조건에 따라 달랐다. [§3, 9쪽](https://arxiv.org/pdf/2612.13193v1#page=9) · [표 4, 15쪽](https://arxiv.org/pdf/2612.13193v1#page=15) |
| LIBERO-Long 시뮬레이션, Panda 단팔. Opus의 모델 예산 4달러와 공식 step 한도를 맞췄다. 10개 과제마다 개발에 쓰지 않은 시작 상태 5개를 평가했다. | End-effector 직접 제어는 28/50, 공통 지침·도구와 LIBERO adapter를 쓴 조건은 40/50 성공했다. 모델 호출 중앙값은 33회에서 5회로 줄었다. 플랫폼의 치수와 제어 인터페이스를 연결하고 개발용 시작 상태에서 도구 설정을 조정한 결과다. [§3, 9쪽](https://arxiv.org/pdf/2612.13193v1#page=9) · [표 5, 15쪽](https://arxiv.org/pdf/2612.13193v1#page=15) |
| RoboWild 시뮬레이션, Mobile ALOHA 10개 과제. 출발점마다 물려받은 라이브러리를 고정하고 과제별로 지침을 30번 갱신했다. | 최종 40회 중 처음부터 시작한 조건은 1회, pre-training 조건은 2회, consolidation 조건은 6회 성공했다. 평균 진척도는 각각 0.293, 0.392, 0.488이었다. 선정한 지침은 과제별로 같은 장면에서 네 번씩 다시 실행했다. [표 3, 11쪽](https://arxiv.org/pdf/2612.13193v1#page=11) · [표 9, 21쪽](https://arxiv.org/pdf/2612.13193v1#page=21) |
| 실물 양팔 YAM. 실제 셀을 시뮬레이션에 재구성하고 과제마다 독립된 복사본을 post-training했다. | 로봇이 마작패 방향을 돌려 한 조의 패를 만들고 보충패를 뽑았다. 다른 시연에서는 패를 반복해서 놓아 목표 로고를 조립했다. 실물 실행에서 드러난 실패는 다음 실물 시험 전에 시뮬레이션으로 되돌려 검토했다. 논문은 두 과제의 수행 장면을 제시한다. [§4.4와 그림 12, 14쪽](https://arxiv.org/pdf/2612.13193v1#page=14) |

RoboWild에서 진척도와 완료 횟수가 크게 달라질 수 있는 이유는 채점과 지침 선정 방식에 있다. 저자들은 출발 지침과 30번의 수정본을 각각 네 번씩 시험했다. 과제 하나당 출발 조건별로 124번의 개발 시행을 썼고, 한 시행의 한도는 하위 제어 600 step이었다. 끝까지 성공하지 못한 경우에는 처음에 거짓이던 평가 조건 중 마지막에 참이 된 비율로 부분 점수를 주며, 물체별 조건도 개별적으로 센다. 이후 개발 시행의 평균 진척도가 가장 높은 지침을 골라 다시 평가한다. 예를 들어 *Pack Eggs*에서는 그리퍼의 파지 위치를 바꾸고 뚜껑 닫기에 쓸 step을 남겨 두며 뚜껑이 닫혔는지 확인하도록 고쳐 개발 중 완수에 성공했다. 최종 시험에서는 세 조건 모두 한 번도 끝내지 못했다. 통합한 harness에서 출발한 조건의 평균 진척도는 그때도 0.766이었다. [§3, 9쪽](https://arxiv.org/pdf/2612.13193v1#page=9) · [부록 B.2와 표 9, 21쪽](https://arxiv.org/pdf/2612.13193v1#page=21)

## 추가 분석

디퓨저 과제에서 다른 작업에도 가져갈 만한 부분은 접촉을 감지하는 쪽과 그 접촉에 의미를 부여하는 쪽의 역할 분담이다. Skill은 짧게 움직이고 추종 오차를 확인해 더 밀기 어려운 시점을 찾는다. 과제 지침은 ‘지금 감지한 접촉이면 막대를 놓는다’고 결정한다. 다른 과제에서는 이미 시험한 동작을 다시 사용하면서 접촉 뒤에 무엇을 할지만 달리 정할 수 있다. [§4.3, 13쪽](https://arxiv.org/pdf/2612.13193v1#page=13) · [그림 11, 14쪽](https://arxiv.org/pdf/2612.13193v1#page=14)

**한계(필자의 판단).** Consolidation에서는 호출 형식과 skill 안에서 확인·복구할 수 있는 동작이 함께 바뀐다. 공통 성공 배치의 비용에는 이 두 변화의 효과가 함께 들어 있다. 2026년 12월 9일 기준 저자 저장소에는 전체 코드가 공개 예정으로 안내되어 있다. [§4.2와 표 2, 10쪽](https://arxiv.org/pdf/2612.13193v1#page=10) · [저자 저장소](https://github.com/robota-ai/robota)

**확인 제안.** 새 배치를 짝지어 두 controller에 같은 기본 동작, 관측, 검사, 재시도 기회를 주자. 한 조건에서는 절차를 native tool로 제공하고 다른 조건에서는 controller가 그 순서를 프로그램으로 작성하게 한다. 성공 횟수와 실패한 단계에 더해 시간초과까지 합산한 모델 비용과 경과 시간을 비교할 수 있다.

### 관련 논문

- [BennuFork가 병렬로 수정한 로봇 프로그램을 비교하는 방법](/paper/p/2612.07080/)
- [Thinker-RSI가 스스로 검증 방식을 바꿀 때의 효과](/paper/p/2612.18668/)
- [XR-Harness가 올바른 계획 수정을 거부한 이유](/paper/p/2612.26417/)
- [HARP가 이전 주행 실패에서 얻은 교훈이 다음 실행에 도움이 되는 조건](/paper/p/2612.13865/)
