---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexSkydive: Real-Time Computer-Use Agents Steer In-Hand Manipulation through a Curve Dynamics Model"
description: "DexSkydive spun a pen in 20 of 20 MuJoCo trials with a 50 Hz controller. Why can switching the spin still take 4.6 seconds?"
paper_id: "arxiv:2612.30130"
permalink: /paper/p/2612.30130/
comment_id: paper-2612.30130
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Haoyu Zhao", "Xudong Wang", "Feibo Duan", "Weiguang Zhao", "Chen Gao", "Jianshu Zhou", "Shuicheng Yan"]
affiliations: ["National University of Singapore"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30130v1
aliases: ["DexSkydive", "Curve Dynamics Model", "CDM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30130v1
  - label: Project
    url: https://gulucaptain.github.io/DexSkydive/
  - label: Wuji simulation and residual policies
    url: https://github.com/wuji-technology/wuji-mjlab
summary: "Skydive spun a pen in all 20 MuJoCo trials when a local controller updated the fingers every 20 ms and in none when it drew each pose itself. The reference can change within 25 ms, but switching the spin took up to 4.6 seconds."
summary_ko: "MuJoCo에서 Skydive가 손 자세를 직접 그릴 때는 펜 돌리기에 20회 모두 실패했고, 로컬 controller가 20 ms마다 손가락을 제어하자 20회 모두 성공했다. 명령을 받은 뒤 25 ms 안에 reference가 달라져도 회전 방식을 바꾸기 좋은 시점까지는 최대 4.6초가 걸렸다."
paper_format: method
paper_tags: [domain.robotics, domain.hci, topic.agentic-robotics, topic.robot-learning, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.model, contribution.system, artifact.controller, artifact.encoder, goal.control-responsiveness, repro.hyperparameters]
featured_tags: [topic.agentic-robotics, task.in-hand-rotation, eefmodel.wuji-hand-2, sim.mujoco, metric.latency]
conditions:
  - label: "Live Skydive commands · 20 pen-spinning trials on the simulated Wuji Hand 2"
    source: "Figs. 2–3, §§3.1–3.4 and 4.1–4.2, Tables 1–2"
    tags: [methodrole.proposed-method, system.hierarchical-policy, agent.tool-use, role.controller, modality.language, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, action.joint-position, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, metric.latency, metric.policy-frequency, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.training-and-inference]
  - label: "Direct Skydive strokes · 20 pen-spinning trials on the same GUI"
    source: "§4.1 and Table 1"
    tags: [methodrole.baseline, agent.tool-use, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, scenario.in-hand, task.in-hand-rotation, action.joint-position, metric.latency, metric.success-rate]
  - label: "Single-stroke static gestures · three poses on the kinematic Allegro Hand"
    source: "§4.2 and Fig. 4"
    tags: [evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, morphology.four-finger, action.joint-position, protocol.qualitative-demo]
  - label: "Wuji Hand 2 · scripted text sequence and human button presses"
    source: "Figs. 1 and 5, §4.2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, scenario.in-hand, execution.closed-loop, protocol.qualitative-demo, metric.latency]
  - label: "Five frozen Wuji residual policies · per-step correction from joint state and simulated pen axis"
    source: "Fig. 2, §3.1 Eq. 3 and §4.1"
    tags: [methodrole.frozen-tool, system.reactive-policy, role.controller, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, action.joint-position, execution.closed-loop]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Motion field · regression on 25 human-video clips retargeted to the Wuji Hand 2"
    source: "Fig. 2, §3.3 Eqs. 7–8 and §§4.1, 4.3"
    tags: [methodrole.proposed-method, learning.supervised-learning, datasource.human-video, dataunit.video-clip, eefmodel.wuji-hand-2, task.in-hand-rotation, backbone.mlp, mechanism.regression, objective.reconstruction, metric.rmse, metric.training-time]
  - label: "Text encoder · 23 synthetic intents and held-out instruction wording"
    source: "§3.2 Eqs. 4–6, §4.1 and Table 3"
    tags: [methodrole.proposed-method, modality.language, datasource.synthetic-data, collectionmethod.synthetic-generation, annotation.language-instruction, learning.supervised-learning, backbone.mlp, taskgen.classification, mechanism.regression, protocol.offline-evaluation, exposure.held-out, unseen.unseen-instruction, metric.latency, metric.training-time]
  - label: "Risk and spin prediction · 500 simulated sessions with 50 held out"
    source: "§§3.3–3.4 Eqs. 10–11 and §4.3"
    tags: [methodrole.proposed-method, topic.failure-detection, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, learning.supervised-learning, backbone.mlp, taskgen.forecasting, taskgen.classification, mechanism.regression, sim.mujoco, eefmodel.wuji-hand-2, protocol.offline-evaluation, split.episode-split, exposure.held-out, metric.training-time]
  - label: "Explicit reference preview · six horizons on 3,410 held-out samples"
    source: "§3.3 Eq. 9, Table 4 and §4.3"
    tags: [methodrole.proposed-method, taskgen.forecasting, evalenv.offline-replay, datasource.simulation-data, protocol.open-loop-prediction, protocol.offline-evaluation, split.episode-split, exposure.held-out, metric.rmse, metric.latency]
  - label: "Preview baselines · keep the current reference or use the learned head"
    source: "Table 4 and §4.3"
    tags: [methodrole.baseline, taskgen.forecasting, evalenv.offline-replay, datasource.simulation-data, protocol.open-loop-prediction, exposure.held-out, metric.rmse]
  - label: "Original clips versus motion field · 25 playbacks and 40 random-command sessions per source"
    source: "Table 5 and §4.3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, task.in-hand-rotation, scenario.in-hand, eefmodel.wuji-hand-2, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Switching graph, lookahead and watchdog · 25 long runs and a separate 80-session test with clip references"
    source: "§4.1, Table 6 and §4.3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.30130/images/scripted-spin.png
    alt:
      en: "Four text commands along a 28-second timeline and a curve across the twenty joints of the simulated Wuji Hand 2."
      ko: "시뮬레이션 속 Wuji Hand 2에 28초 동안 보낸 명령 네 개와 관절 20개를 가로지르는 곡선."
    caption:
      en: "Follow the speed labels across the hold. The scripted sequence on the left resumes at 1.25×. The 20/20 on the right counts the separate Skydive trials in Table 1."
      ko: "왼쪽 스크립트 실행에서 hold 전후의 배속을 보면 1.25배속으로 회전을 재개한다. 오른쪽 20/20은 Table 1의 별도 Skydive trial 결과다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.30130v1#page=1
  - image: /paper/p/2612.30130/images/control-loop.png
    alt:
      en: "Three offline training paths and the live feedback paths between the GUI, CDM, residual policy and simulator."
      ko: "세 모듈의 offline 학습과 GUI, CDM, residual policy, simulator를 잇는 실행 중 feedback 경로."
    caption:
      en: "The flames mark the three trained components. At the plus sign in panel b, the frozen policy adds a correction to the current reference. The preview goes back to the GUI."
      ko: "불꽃이 붙은 세 모듈을 학습한다. 패널 b의 더하기 기호에서 고정한 policy의 보정량이 현재 reference에 더해진다. Preview는 GUI로 돌아간다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.30130v1#page=3
  - image: /paper/p/2612.30130/images/joint-sliders.png
    alt:
      en: "A simulated pen spinning on multiple axes above five groups of sliders with four readings for each joint."
      ko: "여러 축으로 펜을 돌리는 화면 아래 손가락별 slider 다섯 묶음에 관절마다 네 값이 표시된다."
    caption:
      en: "Compare the dashed reference with the black motor target at the thumb. The small circles show the angles reached. The pale blue curve forecasts the reference one second later."
      ko: "엄지에서 점선 reference와 검은색 motor target의 차이를 보자. 동그라미는 실제 도달한 각도, 연한 파란 선은 1초 뒤의 reference 예측이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.30130v1#page=4
  - image: /paper/p/2612.30130/images/button-session.png
    alt:
      en: "Six frames from a human-operated GUI session above a trace of accumulated pen rotation through holds and posture edits."
      ko: "사람이 버튼을 누른 실험의 여섯 장면과 hold 및 자세 변경에 따른 누적 회전각 그래프."
    caption:
      en: "Between b and c the angle stays near 223° while the operator adjusts the fingers. The blue trace climbs again by d. Triangles mark posture commands and gray bands mark holds."
      ko: "b와 c 사이에 사람이 손가락 자세를 조절해도 누적 회전각은 223° 부근에 머문다. d에 이르면 파란 선이 다시 상승한다. 삼각형은 자세 명령, 회색 구간은 hold다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.30130v1#page=8
---

## At a Glance

- **Problem.** A computer-use agent can set a whole hand pose with one mouse stroke. By the time Skydive releases the pointer, a pen spinning between the fingers has gone through about 43 control steps.
- **Contribution.** DexSkydive lets the agent ask for a change of speed, grip or motion in a browser. A local controller keeps adjusting the 20 joints of a simulated Wuji Hand 2 between requests.
- **Novelty.** A Curve Dynamics Model (CDM) tracks progress through a motion and waits for a suitable place to switch. It draws a new reference every 20 ms. A frozen policy corrects that reference using the current pen axis.
- **Evidence.** In the authors’ live MuJoCo experiment, Skydive completed pen spinning in 0/20 trials by drawing poses and 20/20 through the CDM. Under random commands, the hand kept the pen for the full 40 seconds in 36/40 sessions.
- **Limitation.** The controller can test a change in copies of the running simulator. The paper leaves open how a physical hand would make that check and how much the on-screen preview helps the agent.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

At eight seconds in the sequence above, the command is one word, “Faster.” The pen is already spinning about one axis. Which joint should move, and by how much? That depends on where the pen is in the turn when the command arrives. The word changes the rate at which the controller moves through a familiar motion. The fingers still need to respond to the pen at every step. [Fig. 1](https://arxiv.org/pdf/2612.30130v1#page=1) · [§4.2](https://arxiv.org/pdf/2612.30130v1#page=7)

### Reading one pose and changing its speed

The horizontal axis of a slider curve lists joints, four per finger from thumb to little finger. Each height is the angle’s fraction of that joint’s range, computed by subtracting the lower limit and dividing by the range. One line across all 20 sliders describes one instant. To see motion, watch the line change across frames. Skydive sees the rendered hand, this line and controls for entering commands. In Fig. 1 a script sends the four commands through the same text box. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.30130v1#page=3)

The first command selects continuous single-axis spinning at normal speed. The other choices are a single-axis flip, continuous multi-axis spinning, rotation with a stable grasp and a two-stage multi-axis rotation. A text encoder receives the sentence and the previous command parameters. It predicts a class, flags for holding and executing once, and changes to speed and three posture offsets. These offsets move groups of joints for grip, thumb and index. A separate rule reads any requested number of turns or seconds to determine when the command ends. [§§3.1–3.2](https://arxiv.org/pdf/2612.30130v1#page=4)

In the scripted sequence, “Faster” adds one step of 0.25, taking the speed from 1× to 1.25×. Speed is limited to 0.75–1.5× and each posture offset to ±0.05 rad in steps of 0.025 rad. The CDM keeps a clip identifier and a phase, the current time within that clip. At 1.25×, 20 ms of wall time advances the phase by 25 ms. The controller still reads the hand every 20 ms. This arithmetic follows [Eqs. 5 and 8](https://arxiv.org/pdf/2612.30130v1#page=5).

### From a phase to the next motor target

{% assign loop_diagram = page.figures[1] %}{% include paper-figure.html figure=loop_diagram lang="en" %}

The motion field is a network that reconstructs a pose at the requested phase. The authors fit it to 25 clips retargeted from human video, covering 322 seconds and 16,102 frames. Each clip has six grids of learned features along time. Linear interpolation between adjacent entries in each grid supplies six vectors to a multilayer perceptron (MLP). The coarse grids describe the overall movement and the finer grids capture quick changes. Training minimizes squared error on 90 standardized outputs. A model with 230,898 parameters can then supply the following values without loading the 23 MB of clips. [§3.3, Eq. 7](https://arxiv.org/pdf/2612.30130v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6)

| Stage | Values and use |
| --- | --- |
| Motion field | 20 joint angles, two 3D points on the reference pen axis, 21 hand link positions in 3D and one spin angle. |
| Reference | A 20 × 3 assignment matrix distributes the three offsets over the joints. The offsets approach their requested values at a bounded rate. Adding them to the field’s first 20 outputs gives the reference. |
| Correction | One frozen Wuji policy per motion class reads the reference target, joint angles and velocities, pen axis and previous action. It scales the policy output by 0.5, clips it to ±0.6 rad, then averages it with the previous correction. |
| Execution | The reference plus that correction gives 20 motor targets. MuJoCo takes four physics steps and returns the updated hand and pen state for the next correction. |

The difference between the dashed and black lines below is the correction. The gap between the black line and a circle has another meaning. It measures how far the joint still is from the target sent to the motor. A target can change again before the joint gets there. The loop uses simulated joint and object state, with no tactile sensor input reported. [Fig. 3 and Eq. 3](https://arxiv.org/pdf/2612.30130v1#page=4)

{% assign sliders = page.figures[2] %}{% include paper-figure.html figure=sliders lang="en" %}

### When can the hand stop and switch axes?

The next two requests in Fig. 1 ask the hand to hold the pen still and then spin it about multiple axes at 1.25×. Freezing the fingers mid-turn can let a moving pen escape. Before deployment, the authors test points 0.5 seconds apart along the clips in simulation. Their switching graph records where a hold worked and which phase of each new motion could take over. The controller keeps the request pending until it reaches a suitable node, then blends the two references over 0.4 seconds. The same issue arises when a clip needs a continuation. [§3.3](https://arxiv.org/pdf/2612.30130v1#page=5)

The pen may have drifted from the position it occupied when the graph was built. The system therefore makes two more checks in copies of MuJoCo running in four background workers. [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6) · [Safety filter, continued](https://arxiv.org/pdf/2612.30130v1#page=7)

1. **Before a planned transition.** Starting two seconds before the change, lookahead tests the graph’s proposed landing and the three phases in the target class closest to the current hand and pen state. It simulates through four seconds after the change and selects the candidate with the most rotation among those that keep the pen.
2. **While the motion runs.** Every half second a watchdog simulates the current plan three seconds ahead. If the pen falls in that copy, the watchdog takes the first of six fallback actions that retains it. The paper leaves the individual actions and the behavior when all six fail unspecified.

The script ends at 28 seconds with 1,099° of accumulated rotation and no drop. The authors report the outcome and the four commands, leaving the selected landing phase and any watchdog interventions in this run unspecified. In closed-loop sessions a drop occurs when the pen center moves more than 20 cm from the wrist or falls 10 cm below its initial height. [§4.2](https://arxiv.org/pdf/2612.30130v1#page=7) · [Scoring rules](https://arxiv.org/pdf/2612.30130v1#page=6)

### What the agent can see before its next request

A preview costs about 0.2 ms because it copies only the CDM state and advances the reference in time. It can account for a pending switch and its next node. It skips contact physics. The GUI draws the one-second forecast in blue and updates it ten times a second, alongside a learned estimate of drop risk and spin rate. The agent reads the screen every few seconds. A change of plan between readings can make the blue line obsolete. [Eqs. 9–10](https://arxiv.org/pdf/2612.30130v1#page=5)

Two other networks learn alongside the motion field, each with its own targets. Skydive enters the loop at execution time. [Eqs. 4–6](https://arxiv.org/pdf/2612.30130v1#page=5) · [Eq. 11 and §3.4](https://arxiv.org/pdf/2612.30130v1#page=6) · [Training](https://arxiv.org/pdf/2612.30130v1#page=7)

- **Text encoder.** The authors use an LLM to phrase 23 intents and combine one to three intents into each of 40,000 synthetic sentences. Applying the corresponding operations to random previous settings gives the label. Lowercase words and three-character fragments map to 4,096 buckets. The mean of their 96-dimensional embeddings joins the previous settings at a two-hidden-layer MLP. Of its 11 outputs, five class scores train with cross-entropy, two flags with binary cross-entropy and four step changes with half the summed squared error. At inference, the largest class score wins, flag probabilities must exceed 0.5, and step changes are rounded before clipping the new settings.
- **Risk head.** The authors recorded 500 random-command sessions using the original clips. They held out every tenth session and sampled 30,633 training examples from the other 450. The head sees the current reference, measured joints, two points on the pen axis in the hand frame, motion settings and the last two commands. It also receives time since the latest command, capped at five seconds and divided by five. All samples train a binary loss for a drop within three seconds. Only windows without a drop train squared errors for mean spin rate and the reference change at six half-second horizons. The latter error carries weight four. This gives the authors a learned alternative to the explicit preview.

## Evidence

The authors ran their own pen-spinning task in MuJoCo. The simulation, models and training ran in JavaScript on the CPU of one M4 Pro Mac mini. The live interface used a foreground browser tab. A separate kinematic demonstration on a 16-joint Allegro Hand shows why direct drawing is worth testing. Skydive could form a fist, a victory sign and an approximate OK sign in one stroke each. The challenge on the Wuji Hand 2 was to keep updating that pose during contact. [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.30130v1#page=7)

### What changes during a 0.62-second agent action?

| Live Skydive interface | Screen capture to end of action | Interval between curve updates | Completed pen spinning |
| --- | --- | --- | --- |
| Draw each pose | 0.87 s | 0.87 s | 0/20 |
| Type commands to the CDM | 0.62 s | 20 ms | 20/20 |

The command interface gained 100 percentage points in [Table 1](https://arxiv.org/pdf/2612.30130v1#page=7). In the 0.62 seconds Skydive takes to issue a command, the local controller can update the fingers 31 times. The comparison changes both what the agent writes and what runs between actions, so it cannot isolate the benefit of showing a preview. The paper also gives no minimum rotation or trial duration for the 20 live trials.

The median control rate was 50 Hz and the fifth percentile was 47.9 Hz. From command submission to a reference change took 2.5–25 ms. A hold took 0.25–0.35 seconds and switching classes took 0.3–4.6 seconds. A fast update can acknowledge new settings while the fingers continue their previous motion until a suitable transition. [Table 2](https://arxiv.org/pdf/2612.30130v1#page=7)

{% assign button_demo = page.figures[3] %}{% include paper-figure.html figure=button_demo lang="en" %}

A person operated the buttons for this 79-second session. At 13 and 24 seconds the angles are 223° and 224° even as the index finger and thumb curl. By 30 seconds the pen has resumed spinning and reached 371°. That trace shows how a posture edit during a hold can carry into the next turn. It is a single demonstration. [Fig. 5](https://arxiv.org/pdf/2612.30130v1#page=8)

### Which part keeps the pen in hand?

The following tests count runs that retain the pen throughout. For clip playback the drop threshold is 8 cm from the reference pen position. The closed-loop runs use the wrist and height thresholds described above. Random sessions change the command every 4–10 seconds and can end early on a drop. [Protocols](https://arxiv.org/pdf/2612.30130v1#page=6)

| Wuji Hand 2 simulation | What changed | Runs retaining the pen |
| --- | --- | --- |
| One playback per clip, [Table 5](https://arxiv.org/pdf/2612.30130v1#page=8) | Original clips vs motion field | 25/25 vs 23/25 |
| 40 s of random commands with the full filter, [Table 5](https://arxiv.org/pdf/2612.30130v1#page=8) | Original clips vs motion field | 35/40 vs 36/40 |
| 45 s in one class with clip continuations, [Table 6](https://arxiv.org/pdf/2612.30130v1#page=9) | Graph alone, add lookahead, then add watchdog | 11/25, 16/25, 25/25 |
| 40 s of random commands with clip references, [§4.3 and Table 6](https://arxiv.org/pdf/2612.30130v1#page=9) | Two vs six fallback actions | 62/80 vs 70/80, calculated from 18 and 10 drops |

In Table 5 the field gained one session, or 2.5 percentage points, with the same filter. It held the pen for 39.1 seconds on average and accumulated 653° per session, against 38.7 seconds and 595° with clips. Even a joint reconstruction error of 0.0074 rad RMSE left two playback failures. Recomputing only the link positions from the original joint angles also gave 23/25. The policy is sensitive to more than the accuracy of the slider curve. [§4.3](https://arxiv.org/pdf/2612.30130v1#page=9)

Table 6 keeps the original clips as the reference and adds the watchdog after lookahead, raising retention from 16/25 to 25/25 in the 45-second runs. That 36-point gain used just two fallback actions. The random-command column gives no graph-only or lookahead-only result. In those sessions, expanding the fallback set from two to six reduced drops by eight with little change in spin rate. The 70/80 there and the 36/40 with the motion field answer different questions.

### Does an accurate forecast predict a successful turn?

The text encoder got all fields right on 90.1% of validation sentences and 73.6% of test sentences, with 5,000 per split. Validation phrasings came from the training batches. Test phrasings used new wording and sentence structures. Class accuracy stayed at 96.4% on test, while speed and posture reached 90.8% and 86.0%. A correct motion name can hide a wrong grip adjustment. [Table 3](https://arxiv.org/pdf/2612.30130v1#page=8)

The forecast evaluation uses 3,410 samples from 50 held-out sessions replayed with the field. Across six horizons the 20-joint reference RMSE was 0.277 rad for repeating the current pose, 0.192 for the learned head and 0.144 for the explicit preview. On 579 samples where the watchdog rescued the pen, the head and preview came out nearly even at 0.204 and 0.208 rad. The preview knows the planned switch but cannot foresee a contact-triggered rescue. The head’s drop-risk AUC was 0.868, with only 0.7% of test samples preceding a drop. That score measures risk ranking. The watchdog still checks a physics rollout to decide when to intervene. [Table 4 and §4.3](https://arxiv.org/pdf/2612.30130v1#page=8)

## Further Analysis

A useful design choice is to keep a requested change separate from the motion currently supporting the pen. Recording both states makes it possible to measure how long a controller spends waiting for a suitable contact after it has understood a request.

**Limitation (authors).** Using a physical hand would require replacing the simulator copies, perhaps with a digital twin or the risk head. [§5](https://arxiv.org/pdf/2612.30130v1#page=9)

**Proposed check.** With the controller and initial conditions fixed, show or hide only the blue preview in live trials and compare repeated commands during pending switches, time to the requested motion and drops.

### Related Papers

- [How Sys0.5 corrects delayed joint targets using the fingers’ own signals without observing the cube](/paper/p/2612.19876/)
- [How REVEAL uses an RGB-D pose estimate to hold a real object while a vision agent decides which face to inspect](/paper/p/2612.16866/)
- [How Thinking Faster isolates the cost of a slow agent by changing the simulator clock during a bicycle slalom](/paper/p/2612.06920/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Computer-use agent가 마우스로 선을 한 번 그으면 손 전체의 자세를 지정할 수 있다. 그런데 Skydive가 화면을 보고 마우스 버튼을 놓을 때까지 손가락 사이에서 펜을 돌리는 제어 주기가 약 43번 지난다.
- **기여.** DexSkydive에서는 agent가 브라우저에서 속도, 쥐는 자세, 회전 방식의 변경을 요청한다. 명령 사이에는 로컬 controller가 시뮬레이션 속 Wuji Hand 2의 관절 20개를 계속 조절한다.
- **Novelty.** Curve Dynamics Model(CDM)은 동작이 어디까지 진행됐는지 추적하며 전환할 시점을 기다린다. 20 ms마다 기준이 되는 관절각인 reference를 갱신하고, 고정한 policy가 현재 펜 축을 보고 이를 보정한다.
- **검증.** 저자들의 실시간 MuJoCo 실험에서 Skydive가 손 자세를 직접 그리면 펜 돌리기에 0/20회, CDM에 명령을 보내면 20/20회 성공했다. 명령을 무작위로 바꾸는 별도 실험에서는 40회 중 36회에 40초 내내 펜을 유지했다.
- **한계.** 제어 중인 simulator의 상태를 복제해 동작을 바꿔도 될지 시험할 수 있는 환경이다. 실물 손에서 이 검사를 대체할 방법과 화면의 preview가 agent의 판단을 얼마나 돕는지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

위 그림에서 8초가 되면 “Faster”라는 한 단어가 들어온다. 이미 펜이 한 축을 중심으로 돌고 있다. 어느 손가락의 관절을 얼마나 움직여야 할까? 명령이 도착하는 순간 펜이 어디까지 돌아와 있는지에 따라 답이 달라진다. 이 한 단어가 바꾸는 값은 controller가 이미 익힌 동작을 따라가는 속도다. 각 시점의 펜 움직임에 맞춰 손가락을 조절하는 일은 계속 남아 있다. [Fig. 1](https://arxiv.org/pdf/2612.30130v1#page=1) · [§4.2](https://arxiv.org/pdf/2612.30130v1#page=7)

### 한 시점의 자세를 읽고 회전 속도를 바꾸기

Slider 곡선의 가로축에는 엄지부터 새끼손가락까지 손가락마다 관절 네 개가 차례로 놓인다. 각 점의 높이는 해당 관절이 움직일 수 있는 범위에서 지금 각도가 차지하는 비율이다. 각도에서 하한을 뺀 뒤 상한과 하한의 차이로 나눈다. Slider 20개를 가로지르는 선 하나가 한 순간의 자세를 나타낸다. 다음 화면에서 선의 모양이 어떻게 바뀌는지 보면 동작을 읽을 수 있다. Skydive는 화면에 그려진 손과 이 곡선, 명령 입력창을 본다. Fig. 1에서는 스크립트가 같은 입력창에 명령 네 개를 보낸다. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.30130v1#page=3)

첫 명령은 한 축을 중심으로 계속 돌리는 동작을 1배속으로 지정한다. 나머지 네 종류는 단일 축으로 뒤집기, 여러 축으로 계속 돌리기, 안정적으로 쥔 채 회전하기, 여러 축으로 두 단계에 걸쳐 돌리기다. Text encoder는 새 문장과 직전 명령의 설정을 함께 받는다. 출력은 동작 종류인 class, 멈춰 쥐기와 한 번만 실행하기를 나타내는 두 flag, 속도와 자세 offset 세 개의 변화량이다. Offset은 쥐는 자세 전체와 엄지, 검지에 해당하는 관절 묶음을 각각 움직인다. 회전 횟수나 초 단위 시간이 문장에 들어오면 별도 규칙으로 읽어 명령의 종료 시점을 정한다. [§§3.1–3.2](https://arxiv.org/pdf/2612.30130v1#page=4)

스크립트에서 “Faster”는 직전 속도에 한 단계인 0.25를 더해 1배속을 1.25배속으로 바꾼다. 속도 범위는 0.75~1.5배다. 각 자세 offset은 ±0.05 rad 안에서 0.025 rad씩 바뀐다. CDM은 현재 어떤 동작 clip을 따라가는지와 그 안에서 몇 초까지 왔는지를 뜻하는 phase를 기억한다. 1.25배속에서는 실제 시간으로 20 ms가 지나는 동안 phase가 25 ms 전진한다. 손의 상태를 다시 읽는 간격은 여전히 20 ms다. [Eqs. 5, 8에 따른 계산](https://arxiv.org/pdf/2612.30130v1#page=5)

### Phase가 다음 motor target이 되기까지

{% assign loop_diagram = page.figures[1] %}{% include paper-figure.html figure=loop_diagram lang="ko" %}

Motion field는 지정된 phase에서 필요한 자세를 복원하는 신경망이다. 저자들은 사람의 영상에서 얻은 동작을 로봇 손에 맞게 옮긴 clip 25개로 이를 학습했다. 총 322초, 16,102 frame이다. Clip마다 시간축을 따라 해상도가 다른 여섯 개의 격자에 feature를 학습한다. 각 격자에서 현재 phase 양옆의 feature를 선형 보간해 벡터 여섯 개를 얻고, 이를 다층 신경망인 MLP에 함께 넣는다. 간격이 넓은 격자가 동작의 큰 흐름을 담고 촘촘한 격자가 빠른 변화를 담는다. 표준화한 출력 90개의 제곱 오차를 줄이는 방식으로 학습한다. 그러면 실행할 때 23 MB의 원본 clip을 불러오는 작업 없이도 parameter 230,898개인 모델이 아래 값을 제공한다. [§3.3, Eq. 7](https://arxiv.org/pdf/2612.30130v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6)

| 단계 | 얻는 값과 쓰임 |
| --- | --- |
| Motion field | 관절각 20개, 기준 펜 축 위의 3D 점 두 개, 손의 link 21개의 3D 위치, 회전각 한 개를 출력한다. |
| Reference | 20 × 3 행렬이 세 가지 offset을 해당 관절에 배분한다. Offset이 요청값에 접근하는 속도에는 상한을 둔다. Field가 낸 처음 20개 값에 이를 더하면 reference가 된다. |
| 보정 | 동작 class별로 고정한 Wuji policy 하나가 기준 목표, 관절각과 각속도, 펜 축, 직전 action을 읽는다. Policy 출력에 0.5를 곱하고 ±0.6 rad로 제한한 뒤 직전 보정량과 평균한다. |
| 실행 | Reference에 이 보정량을 더한 값이 motor target 20개다. MuJoCo가 물리 계산을 네 번 진행한 뒤 갱신한 손과 펜의 상태를 다음 보정에 쓴다. |

아래 화면에서 점선과 검은 선의 차이가 바로 보정량이다. 검은 선과 동그라미 사이의 차이는 의미가 다르다. 모터에 보낸 목표 각도까지 관절이 얼마나 더 가야 하는지를 나타낸다. 관절이 목표에 도달하기 전에 다음 목표가 바뀔 수도 있다. 이 제어에는 시뮬레이션에서 얻은 관절과 물체의 상태를 쓴다. 논문에 기술된 입력에는 tactile sensor 신호가 없다. [Fig. 3과 Eq. 3](https://arxiv.org/pdf/2612.30130v1#page=4)

{% assign sliders = page.figures[2] %}{% include paper-figure.html figure=sliders lang="ko" %}

### 언제 멈추고 회전축을 바꿀 수 있을까?

Fig. 1에서 이어지는 두 요청은 펜을 가만히 쥐었다가 여러 축으로 1.25배속 회전을 시작하라는 것이다. 회전 도중 손가락을 그대로 멈추면 움직이던 펜이 빠져나갈 수 있다. 저자들은 미리 시뮬레이션에서 각 clip을 따라 0.5초 간격으로 지점을 검사했다. 어느 지점에서 멈춰도 펜을 유지하는지, 다른 동작의 어느 phase로 넘어갈 수 있는지를 switching graph에 기록한다. Controller는 요청을 대기 상태로 보관하다가 전환할 수 있는 다음 지점에 이르면 0.4초에 걸쳐 기존 reference와 새 reference를 섞는다. 현재 clip의 끝에서 동작을 이어 갈 때도 같은 문제가 생긴다. [§3.3](https://arxiv.org/pdf/2612.30130v1#page=5)

실행 중에는 펜의 위치가 graph를 만들 때의 위치에서 조금씩 벗어날 수 있다. 그래서 브라우저의 백그라운드 worker 네 개가 현재 MuJoCo 상태를 복제해 두 가지 검사를 더 한다. [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6) · [이어서 보는 safety filter](https://arxiv.org/pdf/2612.30130v1#page=7)

1. **예정된 전환 전.** Lookahead는 전환 2초 전부터 후보 네 개를 시험한다. Graph가 제시한 진입점 한 개와 전환할 class에서 현재 손과 펜 상태에 가장 가까운 phase 세 개다. 전환 후 4초까지 시뮬레이션해 펜을 놓치지 않는 후보 중 가장 많이 돌리는 쪽을 택한다.
2. **동작 실행 중.** 주기적으로 계획을 검사하는 watchdog은 0.5초마다 현재 계획을 3초 앞까지 시뮬레이션한다. 복제본에서 펜이 떨어지면 여섯 가지 대체 동작 중 펜을 유지하는 첫 번째 동작을 채택한다. 각 대체 동작의 내용과 여섯 개가 모두 실패할 때의 처리는 원문에 명시되지 않았다.

스크립트가 끝난 28초에 누적 회전각은 1,099°였고 펜은 떨어지지 않았다. 저자들이 공개한 이 실행의 기록은 네 명령과 결과까지다. 어떤 phase로 넘어갔는지, watchdog이 실제로 개입했는지는 밝히지 않았다. Closed-loop session에서 낙하 판정은 펜 중심이 손목에서 20 cm 넘게 멀어지거나 처음 높이보다 10 cm 아래로 떨어질 때다. [§4.2](https://arxiv.org/pdf/2612.30130v1#page=7) · [판정 기준](https://arxiv.org/pdf/2612.30130v1#page=6)

### 다음 명령을 보내기 전에 화면에서 알 수 있는 것

Preview는 CDM의 상태만 복사해 reference를 시간에 따라 전개하므로 계산에 약 0.2 ms가 든다. 대기 중인 전환과 다음 전환 지점을 반영할 수 있다. 이 계산에서는 접촉 물리를 생략한다. GUI는 1초 뒤의 예측을 파란 선으로 표시하고, 학습한 모델이 추정하는 낙하 위험 및 회전 속도와 함께 초당 열 번 갱신한다. Agent가 화면을 다시 읽는 간격은 수 초다. 그사이 계획이 바뀌면 앞서 본 파란 선과 실제로 나오는 reference가 달라질 수 있다. [Eqs. 9–10](https://arxiv.org/pdf/2612.30130v1#page=5)

Motion field 외에 학습하는 두 신경망에는 각각 다른 정답을 준다. Skydive는 실행할 때 이 시스템에 참여한다. [Eqs. 4–6](https://arxiv.org/pdf/2612.30130v1#page=5) · [Eq. 11과 §3.4](https://arxiv.org/pdf/2612.30130v1#page=6) · [학습 설정](https://arxiv.org/pdf/2612.30130v1#page=7)

- **Text encoder.** LLM으로 23가지 의도를 표현하는 문구를 만들고 한 문장에 의도 한 개에서 세 개를 조합해 합성 문장 40,000개를 구성한다. 직전 설정을 무작위로 뽑아 해당 연산을 차례로 적용하면 정답이 된다. 소문자로 바꾼 단어와 세 글자 단위 조각을 4,096개 bucket에 배정한다. 각 96차원 embedding의 평균에 직전 설정을 붙여 은닉층이 두 개인 MLP에 넣는다. 출력 11개 중 class 점수 다섯 개에는 cross-entropy, flag 두 개에는 binary cross-entropy, 네 가지 변화량에는 제곱 오차 합의 절반을 쓴다. 실행 시 class는 가장 큰 점수로 고르고 flag는 확률이 0.5를 넘으면 켠다. 변화량은 정수 단계로 반올림해 반영한 뒤 새 설정을 허용 범위로 제한한다.
- **Risk head.** 원본 clip으로 무작위 명령 session 500회를 기록했다. 매 열 번째 session을 평가용으로 남기고 나머지 450회에서 학습 표본 30,633개를 뽑았다. 모델은 현재 reference, 관측한 관절각, 손 좌표계에서 펜 축 위의 두 점, 동작 설정과 최근 두 명령을 본다. 마지막 명령 이후 경과 시간은 5초에서 잘라 5로 나눠 넣는다. 모든 표본으로 3초 안에 펜이 떨어지는지 예측하는 이진 분류 loss를 학습한다. 낙하가 없는 구간에만 평균 회전 속도와 0.5초 간격 여섯 시점의 reference 변화량에 대한 제곱 오차를 적용한다. 후자의 가중치는 4다. 이렇게 학습한 변화량 예측을 명시적으로 계산한 preview와 비교할 수 있다.

## 검증 결과

저자들이 직접 구성한 펜 돌리기 과제를 MuJoCo에서 평가했다. M4 Pro Mac mini 한 대의 CPU에서 시뮬레이션, 모델 실행, 학습을 모두 JavaScript로 진행했고, 실시간 화면은 브라우저의 전면 탭에서 띄웠다. 별도의 관절 16개짜리 Allegro Hand 기구학 시뮬레이션은 자세를 직접 그리는 방식이 왜 비교할 만한지 보여준다. Skydive는 주먹, 브이, 대략적인 OK 모양을 각각 한 획에 만들 수 있었다. Wuji Hand 2에서 풀어야 하는 문제는 접촉하는 동안에도 자세를 계속 바꾸는 일이었다. [§4.1](https://arxiv.org/pdf/2612.30130v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.30130v1#page=7)

### Agent가 한 번 행동하는 0.62초 동안 무엇이 바뀌나?

| 실시간 Skydive 입력 방식 | 화면 캡처부터 행동 종료까지 | 곡선 갱신 간격 | 펜 돌리기 성공 |
| --- | --- | --- | --- |
| 자세를 매번 직접 그림 | 0.87초 | 0.87초 | 0/20 |
| CDM에 명령을 입력함 | 0.62초 | 20 ms | 20/20 |

[Table 1](https://arxiv.org/pdf/2612.30130v1#page=7)의 두 방식은 success rate가 100%p 차이 난다. Skydive가 명령 하나를 입력하는 0.62초 동안 로컬 controller는 손가락을 31번 갱신할 수 있다. Agent가 입력하는 내용과 그 사이에 동작하는 제어 방식이 함께 바뀌므로 화면에 preview를 보여 준 효과만 따로 분리할 수는 없다. 저자들은 이 실시간 trial 20회의 최소 회전각과 시행 시간을 명시하지 않았다.

제어 주파수 중앙값은 50 Hz, 하위 5% 지점은 47.9 Hz였다. 명령을 제출한 뒤 reference가 바뀌기까지 2.5~25 ms가 걸렸다. Hold는 0.25~0.35초, class 전환은 0.3~4.6초가 걸렸다. 새 설정을 토대로 계산을 시작해도 전환하기 좋은 시점이 올 때까지 손가락은 기존 동작을 이어 갈 수 있다. [Table 2](https://arxiv.org/pdf/2612.30130v1#page=7)

{% assign button_demo = page.figures[3] %}{% include paper-figure.html figure=button_demo lang="ko" %}

이 그림에서는 사람이 79초 동안 버튼을 눌렀다. 13초와 24초의 누적 각도는 223°와 224°로, 검지와 엄지를 더 굽혀도 거의 변하지 않는다. 30초에는 회전이 다시 시작돼 371°에 이른다. 멈춘 동안 자세를 바꾼 뒤 그 자세로 회전을 이어 갈 수 있음을 보여 주는 시연 한 건이다. [Fig. 5](https://arxiv.org/pdf/2612.30130v1#page=8)

### 어느 구성요소가 펜을 손에 남게 하는가?

아래 실험에서는 실행이 끝날 때까지 펜을 놓치지 않은 횟수를 센다. Clip을 한 번씩 재생할 때는 펜의 중심이 기준 펜 위치에서 8 cm 넘게 벗어나면 낙하다. Closed-loop 실행에는 앞서 설명한 손목 거리와 높이 기준을 쓴다. 무작위 명령 session에서는 4~10초마다 명령을 바꾸고, 펜이 떨어지면 일찍 끝난다. [실험 절차](https://arxiv.org/pdf/2612.30130v1#page=6)

| Wuji Hand 2 시뮬레이션 | 바꾼 조건 | 끝까지 펜을 유지한 횟수 |
| --- | --- | --- |
| Clip별 한 번 재생, [Table 5](https://arxiv.org/pdf/2612.30130v1#page=8) | 원본 clip과 motion field | 25/25, 23/25 |
| 전체 safety filter를 켠 무작위 명령 40초, [Table 5](https://arxiv.org/pdf/2612.30130v1#page=8) | 원본 clip과 motion field | 35/40, 36/40 |
| 같은 class로 clip을 이어 가는 45초, [Table 6](https://arxiv.org/pdf/2612.30130v1#page=9) | Graph만 사용, lookahead 추가, watchdog까지 추가 | 11/25, 16/25, 25/25 |
| 원본 clip을 쓰는 무작위 명령 40초, [§4.3과 Table 6](https://arxiv.org/pdf/2612.30130v1#page=9) | 대체 동작 두 개와 여섯 개 | 62/80, 70/80 (낙하 18회와 10회에서 필자가 계산) |

Table 5에서 동일한 filter를 쓸 때 field가 펜을 유지한 session이 한 번 더 많았다. 2.5%p 차이다. 평균 유지 시간과 session당 누적 회전각은 field가 39.1초와 653°, 원본 clip이 38.7초와 595°였다. 관절각을 복원한 RMSE가 0.0074 rad여도 개별 clip 재생에서는 두 번 실패했다. 원본 관절각은 둔 채 link 위치만 다시 계산해도 23/25였다. Policy가 민감하게 반응하는 대상에는 slider 곡선에 나타나지 않는 값도 있다. [§4.3](https://arxiv.org/pdf/2612.30130v1#page=9)

Table 6에서는 원본 clip을 reference로 고정하고 lookahead에 watchdog을 추가하자 45초 동안 펜을 유지한 횟수가 16/25에서 25/25로 늘었다. 36%p 차이가 난 이 실험은 대체 동작을 두 개만 썼다. 무작위 명령 조건에서는 graph만 쓰거나 lookahead까지만 쓴 결과를 보고하지 않았다. 이 조건에서 대체 동작을 두 개에서 여섯 개로 늘리자 회전 속도는 거의 그대로인 채 낙하가 여덟 번 줄었다. 이때의 70/80과 motion field를 쓴 36/40은 각각 다른 질문에 대한 답이다.

### 예측이 정확하면 회전에도 성공할까?

Text encoder가 모든 항목을 맞힌 비율은 validation 90.1%, test 73.6%였다. 각각 5,000문장이다. Validation에는 학습 문구를 생성한 묶음에서 따로 빼 둔 표현을, test에는 새로운 어휘와 문장 구조를 썼다. Test의 class 정확도는 96.4%였고 속도와 자세는 90.8%, 86.0%였다. 회전 종류는 맞혀도 쥐는 자세를 얼마나 바꿔야 하는지는 틀릴 수 있다. [Table 3](https://arxiv.org/pdf/2612.30130v1#page=8)

예측 평가는 따로 빼 둔 session 50개를 field로 재생해 얻은 표본 3,410개를 쓴다. 여섯 시점을 합친 관절 20개의 reference RMSE는 현재 자세를 그대로 유지한다고 예측할 때 0.277 rad, 학습한 head에서 0.192 rad, 명시적으로 계산한 preview에서 0.144 rad였다. Watchdog이 펜을 살린 구간의 표본 579개에서는 head와 preview가 0.204 rad와 0.208 rad로 비슷했다. Preview는 예정된 전환 시점을 알아도 접촉 상황 때문에 계획을 바꿀 순간까지 미리 알기는 어렵다. Head의 낙하 위험 AUC는 0.868이었고 test 표본 중 실제 낙하를 앞둔 비율은 0.7%였다. AUC는 위험한 표본을 얼마나 잘 가려내는지를 평가한다. 실제 개입 여부를 결정할 때 watchdog은 물리 시뮬레이션 결과를 확인한다. [Table 4와 §4.3](https://arxiv.org/pdf/2612.30130v1#page=8)

## 추가 분석

다른 제어기에도 가져갈 만한 설계는 새로 요청받은 동작과 지금 펜을 받치고 있는 동작을 별도 상태로 관리하는 것이다. 두 상태를 함께 기록하면 명령을 이해한 뒤 적절한 접촉 상태를 기다리는 데 걸린 시간을 따로 잴 수 있다.

**한계(저자).** 실물 손으로 옮기려면 simulator 복제본의 역할을 digital twin이나 risk head 등이 맡아야 한다. [§5](https://arxiv.org/pdf/2612.30130v1#page=9)

**확인 제안.** Controller와 초기 조건을 고정하고 실시간 trial에서 파란 preview만 보이거나 숨긴 뒤, 전환 대기 중 반복 명령 수와 요청한 동작까지의 시간, 낙하 횟수를 비교해 볼 수 있다.

### 관련 논문

- [Sys0.5가 큐브를 직접 관측하지 않고 손가락의 관절 신호로 늦게 온 관절 목표를 보정하는 방법](/paper/p/2612.19876/)
- [REVEAL이 시각 agent의 판단을 기다리며 RGB-D로 추정한 자세를 바탕으로 실물 물체를 쥐고 있는 방법](/paper/p/2612.16866/)
- [Thinking Faster가 자전거 slalom에서 시뮬레이션 시계를 바꿔 agent의 지연 비용을 분리한 실험](/paper/p/2612.06920/)
