---
layout: paper-brief
nav_exclude: true
section: paper
title: "LiveRUA: Towards Real-Time, Physically Interactive Robot-Use Agents"
description: "LiveRUA and a stop-and-forward baseline both detected every goal switch in LIBERO-Live. Why did the same 27B planner finish 67 of 120 trials versus 46?"
paper_id: arxiv:2612.34811
permalink: /paper/p/2612.34811/
comment_id: paper-2612.34811
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: [Yixiang Zhu, Chenxi Xu, Jiangtao Xu, Yusong Hu, Xinyu Chen]
affiliations: ["The Hong Kong University of Science and Technology (Guangzhou)", OneRobotics]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.34811v1
aliases: [LiveRUA]
resource_links:
  - label: Code and videos
    url: https://github.com/boss-server-ops/LiveRUA
  - label: Monitor LoRA
    url: https://huggingface.co/heart666888/LiveRUA-JoyAI-VL-8B-LoRA
summary: "With the same 27B planner and 100% goal-switch recall, LiveRUA completed 67/120 switches in simulation against 46/120 for a stop that forwarded the transcript. A real arm handled 90/90 interrupts, with final task completion left unscored across those trials."
summary_ko: "같은 27B planner로 목표 변경을 모두 감지한 두 시스템 중 LiveRUA는 시뮬레이션에서 새 목표를 120회 중 67회 달성했다. 정지 후 발화 원문을 전달한 비교군은 46회였고, 실물 90회 실험에서는 중단 성공 여부를 별도로 평가했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.system, contribution.method, contribution.benchmark, family.vlm, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.replanning, goal.control-responsiveness, release.open-code, release.open-weights, release.demo-video]
featured_tags: [system.rua, agent.replanning, execution.event-triggered-control, adapt.lora, metric.latency]
conditions:
  - label: "JoyAI-VL-Interaction 8B monitor · 1,883 training clips from 32 LIBERO tasks"
    source: "§3.2, pp. 4–5 and Appendix A.2, p. 12"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, learning.supervised-learning, trainstage.fine-tuning, adapt.lora, objective.next-token-prediction, bench.libero, traincoverage.multi-task-training, datasource.simulation-data, dataunit.video-clip, split.task-split, resourcerole.fine-tuning-source, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, stage.training-and-inference]
      - [modality.language, stage.training-and-inference]
  - label: "Fast-RUA-9B-SFT or Fast-RUA-27B-RL · frozen Python planner"
    source: "§§3.1 and 4.2, Algorithm 1, Table 3"
    tags: [methodrole.frozen-tool, family.vlm, role.planner, adapt.frozen-backbone, action.policy-code, agent.replanning, execution.asynchronous-inference]
    sensors:
      - [modality.rgb, use.planner-input]
      - [modality.language, use.planner-input]
  - label: "LIBERO-Live · 27B · 40 tasks · shifts and goal switches over three seeds"
    source: "§4.2, Tables 3, 9 and 10, Appendix A.1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, robust.object-perturbation, execution.event-triggered-control, execution.asynchronous-inference, metric.success-rate, metric.latency, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated]
      - [modality.proprioception, origin.simulated]
      - [modality.language]
  - label: "LIBERO-Live · single-model 7B and 9B checkpoints on eight tasks"
    source: "§4.1, Table 7"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "LIBERO-Live · Binary-Stop+Fwd with the same LoRA and raw transcript, open-loop and oracle controls"
    source: "Table 3, Appendix A.1, Table 10"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, metric.success-rate, probe.matched-baseline, statistics.paired-trials, statistics.multiple-seeds]
  - label: "LIBERO-Live · 9B · window, execution state and braking ablations on eight held-out tasks"
    source: "§4.3, Tables 4 and 10"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, sim.mujoco, exposure.held-out, unseen.unseen-task, heldfrom.fine-tuning-holdout, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials]
  - label: "Offline RGB and text monitoring · 186 clips, 1,220 turns"
    source: "§4.1, Table 2"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, dataunit.video-clip, metric.latency]
    sensors:
      - [modality.rgb, stage.offline-assessment]
      - [modality.language, stage.offline-assessment]
  - label: "Omni-RUA-7B-Audio-S2 · offline 16 kHz speech without ASR"
    source: "§4.1, Table 2"
    tags: [methodrole.baseline, family.vlm, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
    sensors:
      - [modality.rgb, stage.offline-assessment]
      - [modality.audio, stage.offline-assessment]
  - label: "Dual-arm RoboDojo · 42 tasks, 168 closed-loop runs at 2 Hz"
    source: "§4.4, Fig. 5, Table 11"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.simulation, sim.isaac-sim, protocol.closed-loop-rollout, armcount.bimanual, exposure.zero-shot, transfer.cross-embodiment-transfer, metric.success-rate, metric.latency]
  - label: "Dual-arm RoboDojo · 378 replay streams"
    source: "Fig. 5, Table 11"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.offline-replay, protocol.offline-evaluation, armcount.bimanual, exposure.zero-shot, metric.latency]
  - label: "6-DoF tabletop arm · chess, coffee and blocks · interrupt outcomes, 30 trials per task"
    source: "Fig. 4, §4.5, Table 5, Appendix A.4, Tables 6 and 12"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, scenario.tabletop, transfer.sim-to-real, exposure.zero-shot, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, task.pouring, action.gripper-command, execution.asynchronous-inference, execution.event-triggered-control, metric.latency, metric.memory-footprint, acceleration.caching, acceleration.quantization]
    sensors:
      - [modality.rgb, origin.measured, stage.inference-only]
      - [modality.proprioception, stage.inference-only]
      - [modality.language, stage.inference-only]
figures:
  - image: /paper/p/2612.34811/images/figure-2.png
    alt:
      en: An open-loop reach and a monitored reach above the separate video and program memories.
      ko: Open-loop로 팔을 뻗을 때와 monitor를 쓸 때의 차이, 아래쪽의 영상과 프로그램 메모리.
    caption:
      en: Follow the bottom row through PreemptError. The planner keeps its variables when the controller discards the move to A and the next program targets B.
      ko: 맨 아래 PreemptError 양쪽을 보면 A로 가는 명령을 취소하고 B로 향하는 새 코드를 짤 때도 planner의 변수가 남아 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.34811v1#page=4
  - image: /paper/p/2612.34811/images/figure-4.png
    alt:
      en: A robot returns a black cannon to the chessboard, redirects coffee beans and changes how it sorts blocks.
      ko: 장기판에 검은 포를 되돌려 놓는 로봇과 커피 원두 붓기, 블록 분류 기준 변경 실험.
    caption:
      en: Panels a and b separate the 156.8 ms brake trigger from putting the piece back. Panel c reports the trigger during pouring and panel d shows a switch in sorting rules.
      ko: a의 156.8ms는 제동을 지시한 시점이다. b에서 말을 되돌려 놓고, c와 d에서는 각각 원두를 붓다가 방향을 바꾸고 블록 분류 규칙을 바꾼다.
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.34811v1#page=8
  - image: /paper/p/2612.34811/images/figure-3.png
    alt:
      en: LIBERO-Live completion, offline stop recall versus latency, and false stops under changes in sampling and visual training.
      ko: LIBERO-Live 완료율, offline stop recall과 latency의 관계, sampling과 vision 학습 방식에 따른 오정지율.
    caption:
      en: Compare the orange and red bars within the 27B switch group in panel a. Panel b scores individual monitoring decisions, while panel c counts false triggers.
      ko: a의 Switch 27B에서 주황색과 빨간색 막대가 새 목표 달성률이다. b는 개별 판단의 recall과 지연을, c는 잘못 멈춘 비율을 보여 준다.
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.34811v1#page=7
---

## At a Glance

- **Problem.** A robot carrying a game piece can miss a change of mind while it runs a line of code.
- **Contribution.** LiveRUA lets a separate monitor interrupt a frozen code planner’s motions and pass back a reason to replan.
- **Novelty.** The arm brakes on the first interruption signal. It holds the gripper width while the monitor finishes writing guidance.
- **Evidence.** With the same 27B planner in LIBERO-Live, completion after a change of goal rose from 46/120 with transcript forwarding to 67/120 with LiveRUA.
- **Limitation.** All 90 physical interruptions succeeded. The authors measured braking and interruptions across these trials and left overall completion after replanning open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### A player changes their mind halfway across the board

A player asks to take back a move in Chinese chess. The black cannon is already in the air. Opening the gripper would drop the piece. Letting the running program return normally would carry the piece to a square the player no longer wants. In the authors’ chess demonstration, the arm keeps its grip, slows down, then puts the cannon back. What has to survive the interruption for the arm to do that? [Fig. 4a–b](https://arxiv.org/pdf/2612.34811v1#page=8)

A robot-use agent (RUA) can look at a camera image and write Python that calls a motion primitive such as a reach. [Fast-RUA keeps measured positions across calls](/paper/p/2612.06021/) and can ask for another image on its next turn. There can still be seconds of movement inside one call. LiveRUA requires access to the current execution state and a way to interrupt a primitive in progress. It assigns three jobs to processes that run at different rates. [§3.1](https://arxiv.org/pdf/2612.34811v1#page=3)

| Process | What it reads and does |
| --- | --- |
| Planner, on demand | Frozen Fast-RUA reads the latest RGB image, program memory and any guidance left by an interruption. It sends a program to the controller. |
| Monitor, 2 Hz | JoyAI-VL-Interaction 8B reads the latest eight timestamped 384 × 384 RGB frames, a line of robot state and any new utterance. It decides whether motion can continue. |
| Execution harness, 20–30 Hz | This software runs the motion queue and can discard pending waypoints while holding the current gripper width. The physical arm runs at 30 Hz. |

The state line names the primitive, how far it has progressed, the step count, the pose of the tool center point and whether the gripper holds anything. A large image change during transport could simply be the robot moving its load. [FMSA gives each phase its own visual checks](/paper/p/2612.26338/). Here the monitor gets the current motion state with each observation. The rolling video window stays the same size as the episode grows, while the planner can keep variables from much earlier turns. [Fig. 2 and Eq. 1](https://arxiv.org/pdf/2612.34811v1#page=4)

### From speech to the next program

In simulation the person’s words arrive as text. On the real arm an automatic speech recognition system supplies the transcript. In an uneventful reach the monitor emits `SILENT`. A casual remark can elicit `SPEAK`, which lets the arm continue while the monitor replies. In one instrumented chat trial the reply took 288 ms and the arm placed the piece without pausing. A request to undo the move leads to the third branch, `PREEMPT`. [§3.2](https://arxiv.org/pdf/2612.34811v1#page=4) · [Table 12](https://arxiv.org/pdf/2612.34811v1#page=14)

The chess timing starts when the utterance becomes available at the monitor. The first output token arrived at 132 ms. At **156.8 ms** the controller received the signal to start braking. Waiting for the full message could take about a second. The controller discarded the pending waypoints and locked the gripper width so the cannon stayed in its grasp. Over five control steps, about 200 ms, it damped the arm’s velocity while the monitor finished the acknowledgment and a sentence telling the planner what to change. [Algorithm 1 and Eq. 2](https://arxiv.org/pdf/2612.34811v1#page=5)

After the arm settled, the controller captured a fresh image and raised `PreemptError`. This exits the interrupted calls while preserving program variables. The planner sees where the arm actually stopped, the surviving variables and the guidance. It can now issue a replacement program instead of executing the rest of the original move. The figure shows the piece back on the board and reports 1.69 s for replanning. The authors do not list the individual variables saved in this trial. [Fig. 4](https://arxiv.org/pdf/2612.34811v1#page=8) · [Appendix A.4](https://arxiv.org/pdf/2612.34811v1#page=13)

{% assign chess = page.figures[1] %}{% include paper-figure.html figure=chess lang="en" %}

### Learning when to leave the arm alone

With training limited to reaching, the monitor interrupted 6 of 28 undisturbed runs during a pause or a carry. The authors therefore built a 14-part training schedule. Six slots teach the monitor to let motion continue, including pickup through placement and comments made during transport. Eight cover sudden displacement, a moving target, changed goals and spoken stops. A comment and a stop can now occur in the same phase and require different responses. [§3.2](https://arxiv.org/pdf/2612.34811v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.34811v1#page=12)

The monitor trained for three epochs on 1,883 clips from 32 LIBERO tasks. The vision tower and projector stayed frozen. Token-level negative log likelihood trained rank-32 LoRA adapters in the language backbone to produce the target response, including silence. That updates 87.3 million of 8.85 billion parameters. The authors could then swap the 9B planner for a 27B planner without retraining the monitor. [§§3.2–3.3](https://arxiv.org/pdf/2612.34811v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.34811v1#page=7)

## Operating Conditions

### Both systems detected the new instruction

The authors’ LIBERO-Live simulation changes the scene or instruction during execution at step 35. In their example a bowl slides 12 cm, or the person asks for the ketchup bottle instead. A shift changes where to reach for the same object. A switch changes which object counts. MuJoCo checks whether the newly requested object ends within 14 cm horizontally of the destination and between 4 cm below and 16 cm above it. A robot can acknowledge every change and still miss that region. [§4.2](https://arxiv.org/pdf/2612.34811v1#page=6) · [Appendix A.1](https://arxiv.org/pdf/2612.34811v1#page=12)

The authors also tried combining monitoring and coding in one model. Across a separate eight-task test, three 7B–9B checkpoints detected 91.7% of switches but completed none. Their training lacked examples of replanning after an interruption. [Table 7](https://arxiv.org/pdf/2612.34811v1#page=13)

A closer control, Binary-Stop+Fwd, uses the same trained monitor checkpoint as LiveRUA. It turns every response other than silence into a stop and passes the raw transcript to the planner. LiveRUA can answer without stopping and give the planner guidance when it interrupts. Both use frozen Fast-RUA-27B-RL. Each column below covers 40 tasks and three seeds, with 120 attempts per condition. [Table 3](https://arxiv.org/pdf/2612.34811v1#page=7) · [Table 10](https://arxiv.org/pdf/2612.34811v1#page=14)

| LIBERO-Live, 27B | Shift completed | Switch detected | New goal completed |
| --- | --- | --- | --- |
| Open-loop planner | 42/120 | 0% | 3/120 |
| Binary-Stop+Fwd | 45/120 | 100% | 46/120 (38.3%) |
| LiveRUA | 65/120 | 100% | 67/120 (55.8%) |
| Simulator trigger and semantic guidance | 72/120 | 100% | 77/120 |

Both systems detected every goal switch, yet LiveRUA completed 67 of 120 switches and Binary-Stop+Fwd completed 46. In the paired trials LiveRUA alone succeeded 26 times and the baseline alone succeeded five times. The difference was 17.5 percentage points, with a task-clustered 95% bootstrap interval of 7.5 to 28.3 points. Equal recall puts the advantage in how the system responds after detection. It leaves the individual contributions of guidance, braking and memory preservation unresolved. [Tables 9–10](https://arxiv.org/pdf/2612.34811v1#page=14)

One held-out task allowed both goals to pass in the same region. Removing it took all three successes away from the open-loop planner and left LiveRUA ahead 64/117 to 44/117. Across the eight held-out tasks alone, the switch counts were 16/24 and 12/24, with a paired McNemar p of 0.219. On shifts the two methods tied at 10/24. All 20 additional successful shifts came from the 32 tasks used to train the monitor. [Table 10](https://arxiv.org/pdf/2612.34811v1#page=14)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="en" %}

### What changes during braking?

On eight held-out tasks with Fast-RUA-9B-SFT and five seeds, removing the execution state reduced shift detection from 35/40 to 20/40. Replacing the five braking steps with an abrupt stop left shift completion at 35% in both conditions. The authors report that 85.7% of soft stops on shifts met their 2.6 mm stability criterion, against zero for abrupt stops. The softer stop improved stability without a demonstrated gain in goal switching either, at 15/40 versus 17/40 (p = 0.727). [Table 4](https://arxiv.org/pdf/2612.34811v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.34811v1#page=8)

### Which clock and which denominator?

| Setting | Measurement |
| --- | --- |
| Offline, 186 clips and 1,220 turns | The 8B monitor reached 71.3% stop recall with RGB and text at 87.8 ms median latency. A separate Omni-RUA-7B model using raw 16 kHz audio reached 77.7% at 145.9 ms. [Table 2](https://arxiv.org/pdf/2612.34811v1#page=6) |
| Dual-arm RoboDojo, Isaac Sim 5.1 | Across 168 runs on 42 tasks, the monitor falsely interrupted 24 of 3,427 checks at 2 Hz (0.70%). At 5 Hz the rate reached 11.3%. [Fig. 5](https://arxiv.org/pdf/2612.34811v1#page=13) |
| Physical 6-DoF tabletop arm | All 30 trials each of chess, pouring beans and switching block sorting from shape to color registered an interruption. No piece fell and no beans spilled in the 60 loaded trials. The block switch occurred empty-handed. [Table 5](https://arxiv.org/pdf/2612.34811v1#page=8) |

Polling faster shortens the history visible in eight frames. In a separate 4 Hz LIBERO test, training at 1, 2 and 4 Hz with elapsed time brought false stops from 14/464 checks with a fixed-rate training schedule to 0/396. Slow continuous motion still escaped detection in seven of eight cases at 0.045 m/s. [StreamRUA checks queued commands against tracked 3D positions](/paper/p/2612.26902/), a different way to catch displacement accumulating across observations. [Appendix A.2](https://arxiv.org/pdf/2612.34811v1#page=12)

On hardware, separate RTX 5090 GPUs hosted the monitor and planner. The chess and coffee triggers took 156.8 and 229 ms respectively. Adding the braking interval gives about 357 and 429 ms, before accounting for speech recognition or the wait for the next observation. A visual event can wait up to another 500 ms at 2 Hz. The 90 trials had no false stops, but the timing traces cover selected runs. [Appendix A.4](https://arxiv.org/pdf/2612.34811v1#page=13) · [Table 12](https://arxiv.org/pdf/2612.34811v1#page=14)

## Further Analysis

When a person changes a command mid-motion, the useful design choice is to let the controller begin braking while the monitor is still preparing the next instruction.

**Limitation (authors).** The physical trials establish interruption and braking outcomes, leaving the frequency of successful replanning on hardware unknown. [§5](https://arxiv.org/pdf/2612.34811v1#page=8)

**Proposed check.** With trigger times, braking, saved variables and post-stop images fixed, give the same planner either the transcript alone or the transcript plus guidance. Compare final 3D completion on held-out tasks to isolate what the extra sentence contributes.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 장기 말을 옮기는 도중에 사람이 수를 무르더라도, 실행 중인 코드가 끝날 때까지는 지시가 바뀐 사실을 놓칠 수 있다.
- **기여.** LiveRUA는 기존 코드 생성 모델을 그대로 두고, 별도의 monitor가 동작을 중단시킨 뒤 다시 계획을 짜야 하는 이유를 전달한다.
- **Novelty.** 중단을 알리는 첫 신호에 제동을 시작한다. Monitor가 다음 지시를 마저 작성하는 동안 gripper가 벌어지지 않게 잡아 둔다.
- **검증.** 같은 27B planner로 LIBERO-Live에서 목표를 바꿨을 때, 정지 후 발화 원문을 전달하면 46/120회, LiveRUA를 쓰면 67/120회 새 목표를 달성했다.
- **한계.** 실물에서 90회 모두 중단에 성공했다. 이 90회에 걸쳐 측정한 것은 중단과 제동 결과이며, 재계획 후 최종 완료율은 아직 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 장기 말을 옮기던 중에 수를 무른다면

로봇이 검은 포를 들어 올린 뒤에 사람이 수를 무른다. 손을 펴면 말이 떨어지고, 실행하던 코드를 끝까지 돌리면 더는 원하지 않는 칸에 말을 놓게 된다. 저자들이 장기판에서 시연한 로봇은 포를 쥔 채로 속도를 줄이고 멈춘 다음, 말을 제자리에 돌려놓았다. 동작을 취소할 때 무엇을 남겨 두어야 여기까지 할 수 있을까? [Fig. 4a–b](https://arxiv.org/pdf/2612.34811v1#page=8)

Robot-use agent(RUA)는 카메라 영상을 보고 팔 뻗기 같은 기본 동작을 호출하는 Python 코드를 짠다. [Fast-RUA는 이전에 측정한 좌표를 변수에 보관해 다음 호출에서도 쓸 수 있고](/paper/p/2612.06021/), 다음 차례에 영상을 다시 요청할 수도 있다. 문제는 한 번 호출한 동작만 해도 몇 초씩 걸린다는 점이다. LiveRUA를 붙이려면 외부에서 현재 실행 상태를 읽을 수 있고, 진행 중인 동작을 도중에 취소할 수 있어야 한다. 이 두 조건 아래에서 세 구성요소가 서로 다른 주기로 일한다. [§3.1](https://arxiv.org/pdf/2612.34811v1#page=3)

| 구성요소와 실행 주기 | 받아서 처리하는 정보 |
| --- | --- |
| 필요할 때 호출하는 planner | 가중치를 고정한 Fast-RUA가 최신 RGB 영상과 프로그램 메모리, 직전 중단 때 남긴 지시를 읽는다. 새 코드를 작성해 실행기로 보낸다. |
| 2 Hz monitor | JoyAI-VL-Interaction 8B가 시각을 기록한 384 × 384 RGB 영상 최근 8장, 한 줄로 정리한 로봇 상태와 새 발화를 읽고 동작을 이어 갈지 결정한다. |
| 20–30 Hz 실행기(harness) | 대기 중인 경유점을 순서대로 따라가도록 제어한다. 필요하면 남은 경유점을 버리고 gripper 폭을 현재 값에 고정한다. 실물 팔은 30 Hz로 제어한다. |

로봇 상태 한 줄에는 실행 중인 동작의 이름, 진행률, 지금까지의 step 수, 공구 중심점(TCP)의 위치와 자세, 물체를 쥐고 있는지가 들어간다. 물체를 들고 이동할 때는 로봇이 스스로 만든 움직임만으로도 화면이 크게 바뀐다. [FMSA에서는 동작 단계별로 영상에서 확인할 조건을 지정한다.](/paper/p/2612.26338/) LiveRUA의 monitor는 매번 영상과 함께 그 순간 로봇이 수행 중인 동작과 진행 상황을 받는다. 작업이 길어져도 monitor가 한 번에 읽는 영상 수는 그대로다. Planner는 그보다 훨씬 전에 저장해 둔 변수도 계속 참조할 수 있다. [Fig. 2와 식 1](https://arxiv.org/pdf/2612.34811v1#page=4)

### 사람의 발화가 다음 프로그램에 반영되기까지

시뮬레이션에서는 사람이 할 말을 텍스트로 넣고, 실물에서는 자동 음성 인식(ASR)을 거쳐 나온 문장을 쓴다. 별일 없이 팔을 뻗는 동안 monitor는 `SILENT`를 출력한다. 옆에서 한마디 말을 걸면 `SPEAK`를 선택해 팔은 움직이게 두고 대답만 할 수 있다. 실제로 발화와 동작 시간을 따로 기록한 대화 실험에서 답변에 288ms가 걸렸고, 로봇은 멈추지 않고 장기 말을 옮겼다. 수를 무르자는 요청이 들어오면 세 번째 선택지인 `PREEMPT`로 넘어간다. [§3.2](https://arxiv.org/pdf/2612.34811v1#page=4) · [Table 12](https://arxiv.org/pdf/2612.34811v1#page=14)

장기 실험의 시간 측정은 monitor가 발화 내용을 받아 볼 수 있게 된 순간부터 시작한다. 첫 출력 token은 132ms 뒤에 나왔다. 실행기가 제동을 시작하라는 신호를 받은 시점은 **156.8ms**였다. 문장이 완성될 때까지 기다리면 약 1초가 걸릴 수 있다. 실행기는 아직 지나지 않은 경유점을 지우고 포를 떨어뜨리지 않도록 gripper 폭을 고정했다. 이어서 5단계에 걸쳐 약 200ms 동안 팔의 속도를 줄였다. 그 사이 monitor는 사람에게 돌려줄 응답과 planner에 무엇을 바꾸라고 할지 알려 주는 한 문장을 마저 생성했다. [Algorithm 1과 식 2](https://arxiv.org/pdf/2612.34811v1#page=5)

팔이 멈춘 다음에야 실행기는 새 영상을 찍고 `PreemptError` 예외를 발생시킨다. 예외가 발생하면 실행하던 함수에서 빠져나오되 프로그램 변수는 유지한다. 이제 planner는 팔이 실제로 멈춘 위치를 영상으로 확인하고, 남겨 둔 변수와 monitor의 지시를 함께 읽는다. 원래 목적지까지 가던 동작을 취소하고 대체할 코드를 짤 수 있는 시점이다. 그림에는 포가 장기판에 돌아온 모습과 재계획에 걸린 1.69초가 표시돼 있다. 이 실험에서 어떤 이름의 변수에 무엇을 저장했는지까지는 공개하지 않았다. [Fig. 4](https://arxiv.org/pdf/2612.34811v1#page=8) · [부록 A.4](https://arxiv.org/pdf/2612.34811v1#page=13)

{% assign chess = page.figures[1] %}{% include paper-figure.html figure=chess lang="ko" %}

### 언제 로봇을 그대로 움직이게 둘까

팔을 뻗는 장면으로만 학습시켰더니 외부에서 건드리지 않은 28회 중 6회에 잘못 멈췄다. 모두 기본 동작 사이에서 잠시 쉬거나 물체를 들고 옮기던 중이었다. 그래서 저자들은 훈련 예시를 14개씩 묶어 구성했다. 그중 6개는 물체를 집고 들어서 옮긴 뒤 놓을 때까지의 정상 동작이나 운반 중의 가벼운 대화처럼 멈출 필요가 없는 경우다. 나머지 8개에는 물체의 갑작스러운 위치 변화, 계속 움직이는 목표물, 목표 변경, 말로 하는 정지 요청을 담았다. 같은 운반 단계에서 사람의 목소리가 들려도 대화 내용에 따라 달리 반응해야 한다는 점을 학습할 수 있다. [§3.2](https://arxiv.org/pdf/2612.34811v1#page=4) · [부록 A.2](https://arxiv.org/pdf/2612.34811v1#page=12)

Monitor는 LIBERO의 32개 과제에서 얻은 영상 1,883개로 3 epoch 동안 학습했다. Vision tower와 projector를 고정하고 언어 모델에 붙인 rank 32의 LoRA만 학습한다. 각 시점에 정답으로 지정한 응답을 생성하도록 token 단위의 negative log likelihood를 줄인다. 말없이 넘어가라는 출력도 학습 대상이다. 88억 5천만 개 파라미터 중 실제 갱신한 것은 8,730만 개다. 이렇게 학습한 monitor를 그대로 둔 채 planner만 9B에서 27B로 바꿔 실험할 수 있었다. [§§3.2–3.3](https://arxiv.org/pdf/2612.34811v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.34811v1#page=7)

## 실행 조건과 결과

### 두 시스템 모두 목표 변경을 감지했다

저자들이 LIBERO를 확장한 LIBERO-Live 시뮬레이션에서는 실행 중 35번째 step에 장면이나 지시를 바꾼다. 논문 도입부 예시로 보면 그릇을 12cm 옆으로 옮기거나, 그릇 대신 케첩 병을 가져오라고 하는 경우다. 물체가 움직인 경우에는 집으러 갈 곳이 달라진다. 지시가 바뀌면 성공 여부를 판단할 물체 자체가 달라진다. MuJoCo에서 새로 요청한 물체의 최종 좌표를 읽고 목적지와의 수평 거리가 14cm 이내인지, 높이 차가 아래로 4cm에서 위로 16cm 사이인지 확인한다. 지시가 바뀐 것을 매번 알아들어도 물체를 이 범위 밖에 두면 실패한다. [§4.2](https://arxiv.org/pdf/2612.34811v1#page=6) · [부록 A.1](https://arxiv.org/pdf/2612.34811v1#page=12)

저자들은 한 모델에 감시와 코드 생성을 함께 맡겨 보기도 했다. 별도의 8개 과제 실험에서 7B~9B 모델의 checkpoint 세 개를 통틀어 목표 변경을 감지한 비율은 91.7%였지만 새 목표를 달성한 경우는 한 번도 없었다. 이 모델들을 학습시킬 때는 중단 후 계획을 다시 짜는 예시를 주지 않았다. [Table 7](https://arxiv.org/pdf/2612.34811v1#page=13)

조건을 더 가깝게 맞춘 비교군인 Binary-Stop+Fwd에는 LiveRUA와 똑같은 monitor checkpoint를 넣었다. 이 비교군은 침묵을 제외한 모든 응답을 정지 신호로 처리하고, 사람이 한 말의 전사문을 그대로 planner에 넘긴다. LiveRUA는 가벼운 대화에는 움직이면서 답할 수 있고, 실제로 중단할 때는 다음 계획을 어떻게 고칠지 알려 준다. 두 조건에서 모두 가중치를 고정한 Fast-RUA-27B-RL을 썼다. 아래 표는 40개 과제마다 seed 3개로 실험한 결과로, 각 열의 분모는 120회다. [Table 3](https://arxiv.org/pdf/2612.34811v1#page=7) · [Table 10](https://arxiv.org/pdf/2612.34811v1#page=14)

| LIBERO-Live, 27B | 물체 이동 후 성공 | 목표 변경 감지 | 새 목표 달성 |
| --- | --- | --- | --- |
| Open-loop planner | 42/120 | 0% | 3/120 |
| Binary-Stop+Fwd | 45/120 | 100% | 46/120 (38.3%) |
| LiveRUA | 65/120 | 100% | 67/120 (55.8%) |
| 시뮬레이터가 알려 준 중단 시점과 재계획 지시 | 72/120 | 100% | 77/120 |

두 시스템 모두 목표 변경을 매번 감지했지만 120회 중 새 목표까지 달성한 횟수는 LiveRUA가 67회, Binary-Stop+Fwd가 46회였다. 같은 조건에서 한 쌍씩 비교하면 LiveRUA만 성공한 경우가 26회, 비교군만 성공한 경우가 5회다. 차이는 17.5%p였고 과제 단위로 다시 표집한 bootstrap 95% 신뢰구간은 7.5~28.3%p였다. 여기서 확인할 수 있는 것은 감지 후 대응 방식 전체를 바꿨을 때의 효과다. 재계획 지시, 감속, 변수 보존이 각각 얼마나 기여했는지까지는 이 비교로 구분하기 어렵다. [Tables 9–10](https://arxiv.org/pdf/2612.34811v1#page=14)

학습에서 제외한 과제 중 하나는 기존 목표와 새 목표의 정답 영역이 겹쳤다. 이 과제를 빼면 open-loop planner의 성공 3건이 모두 사라진다. LiveRUA와 비교군은 여전히 64/117회와 44/117회로 차이가 났다. 다만 학습에서 제외한 8개 과제만 놓고 보면 목표 변경 후 성공은 16/24회와 12/24회였고, 짝을 맞춘 McNemar 검정의 p값은 0.219였다. 물체가 이동한 경우에는 양쪽 모두 10/24회 성공했다. 물체 이동 후 LiveRUA가 더 성공한 20회는 전부 monitor가 학습 때 접한 32개 과제에서 나왔다. [Table 10](https://arxiv.org/pdf/2612.34811v1#page=14)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="ko" %}

### 제동 방식을 바꾸면 무엇이 달라질까

Fast-RUA-9B-SFT를 쓰고 학습에서 뺀 8개 과제를 seed 5개로 반복한 별도 실험이 있다. 여기서 실행 상태를 입력에서 빼면 물체 이동을 감지한 횟수가 35/40회에서 20/40회로 떨어졌다. 반면 5단계에 걸쳐 감속하는 대신 급정지시켰을 때는 물체 이동 후 완료율이 양쪽 모두 35%였다. 차이가 난 쪽은 멈춘 직후의 안정성이었다. 물체 이동 조건에서 제동 후 위치 변화가 2.6mm 이내라는 기준을 충족한 비율은 감속할 때 85.7%, 급정지할 때 0%였다. 목표 변경 후 완료 횟수도 감속 15/40회, 급정지 17/40회로 감속의 이점은 확인되지 않았다(p = 0.727). [Table 4](https://arxiv.org/pdf/2612.34811v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.34811v1#page=8)

### 응답 시점과 성공 횟수는 어떻게 셌을까

| 환경 | 측정한 내용 |
| --- | --- |
| Offline 영상 186개, 1,220턴 | RGB와 텍스트를 받는 8B monitor의 정지 요청 recall은 71.3%, latency 중앙값은 87.8ms였다. 별도 모델인 Omni-RUA-7B가 16 kHz 음성 원본을 받았을 때는 77.7%, 145.9ms였다. [Table 2](https://arxiv.org/pdf/2612.34811v1#page=6) |
| Isaac Sim 5.1의 양팔 RoboDojo | 42개 과제에서 총 168회를 실행했다. 2 Hz로 확인할 때는 3,427번의 판단 중 24번(0.70%) 잘못 멈췄다. 5 Hz에서는 이 비율이 11.3%까지 올랐다. [Fig. 5](https://arxiv.org/pdf/2612.34811v1#page=13) |
| 실물 탁상형 6자유도 팔 | 장기, 원두 붓기, 블록 분류 기준을 모양에서 색으로 바꾸는 과제를 각 30회씩 진행해 모두 중단에 성공했다. 물체를 쥔 60회에서 말을 떨어뜨리거나 원두를 흘린 경우는 없었다. 블록 과제는 빈손일 때 지시를 바꿨다. [Table 5](https://arxiv.org/pdf/2612.34811v1#page=8) |

영상을 더 자주 받으면 같은 8장으로 볼 수 있는 과거의 길이가 짧아진다. 별도로 LIBERO에서 4 Hz로 평가했을 때, 고정된 주기로 학습하면 464번 중 14번 잘못 멈췄다. 1·2·4 Hz를 섞고 경과 시간도 함께 주며 학습하자 396번 중 한 번도 잘못 멈추지 않았다. 그래도 목표물이 0.045 m/s로 조금씩 계속 움직일 때는 8회 중 7회를 놓쳤다. 이런 누적 변화를 다루는 또 다른 예로 [StreamRUA는 추적 중인 물체의 3D 위치와 대기 중인 명령이 기준으로 삼은 위치를 대조한다.](/paper/p/2612.26902/) [부록 A.2](https://arxiv.org/pdf/2612.34811v1#page=12)

실물에서는 RTX 5090 두 장에 monitor와 planner를 따로 올렸다. 제동 신호가 나오기까지 장기에서 156.8ms, 원두를 부을 때 229ms가 걸렸다. 실제 감속까지 더하면 각각 약 357ms와 429ms다. 음성 인식에 걸린 시간이나 다음 관측을 기다린 시간은 여기에 추가된다. 예를 들어 2 Hz로 영상을 읽을 때 프레임을 받은 직후 물체가 움직이면 다음 관측까지 최대 500ms를 더 기다린다. 실물 90회에서 오정지는 없었지만, 이처럼 시간을 세부 단계별로 기록한 것은 일부 실행에 한한다. [부록 A.4](https://arxiv.org/pdf/2612.34811v1#page=13) · [Table 12](https://arxiv.org/pdf/2612.34811v1#page=14)

## 추가 분석

사람이 동작 도중에 지시를 바꿀 수 있는 환경이라면 monitor가 다음 계획을 위한 문장을 마저 쓰는 동안 실행기가 먼저 감속하도록 설계한 점을 가져올 만하다.

**한계(저자).** 실물 실험에서 확인한 범위는 중단과 제동까지다. 재계획을 거쳐 최종 목표를 달성하는 빈도는 별도로 측정해야 한다. [§5](https://arxiv.org/pdf/2612.34811v1#page=8)

**확인 제안.** 중단 시점과 감속 방식, 보존한 변수, 정지 후 영상을 고정하고 같은 planner에 전사문만 주거나 전사문에 재계획 지시 한 문장을 더해 주면서 학습에서 제외한 과제의 최종 3D 달성률을 비교하면 그 문장의 효과를 가려낼 수 있다.
