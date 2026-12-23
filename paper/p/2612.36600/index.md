---
layout: paper-brief
nav_exclude: true
section: paper
title: "BBM: Brain-Body Models for Real-Time Embodied Intelligence"
description: "BBM stopped two simulated arms in 30/30 trials each. What does a median delay near one second tell us when the baseline waits for each tool to return?"
paper_id: arxiv:2612.36600
permalink: /paper/p/2612.36600/
comment_id: paper-2612.36600
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: [Haoran Lv, Yongchang Yu, Manqin Wang, Chengjin Ni]
affiliations: [BitMiracle AI Lab]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36600v1
aliases: [BBM, Brain-Body Models]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36600v1
summary: "BBM kept listening while a simulated arm moved and stopped it in 30/30 trials on each of two arm designs, with median delays of 1,050 and 942 ms. A blocking agent with the same trained weights matched BBM on ordinary grasp-and-place but never issued a stop."
summary_ko: "BBM은 팔이 움직이는 동안에도 새 지시를 받아 두 종류의 모의 로봇 팔을 각각 30회 모두 멈췄다. 정지 지연의 중앙값은 1,050 ms와 942 ms였고, 같은 학습 가중치로 도구 호출이 끝나기를 기다린 에이전트는 일반 grasp-and-place에서 동률을 이뤘지만 정지 명령을 한 번도 보내지 못했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.robot-learning, contribution.model, contribution.system, system.hierarchical-policy, goal.control-responsiveness]
featured_tags: [topic.agentic-robotics, execution.asynchronous-inference, agent.episodic-memory, sim.mujoco, metric.latency]
conditions:
  - label: "BBM · Qwen4-35B-A3B shared across three paths · adaptation on 835 computer recordings"
    source: "§§2.1–2.3, Eqs. 1–3, §§4.1, 4.3–4.4, pp. 3–5, 11–12"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, mechanism.autoregression, backbone.mixture-of-experts, learning.behavior-cloning, learning.supervised-learning, objective.next-token-prediction, trainstage.fine-tuning, adapt.lora, adapt.frozen-backbone, transfer.distillation, resourcerole.fine-tuning-source, collectionmethod.scripted-collection, dataunit.frame, annotation.action-label, annotation.preference-label, annotation.pseudo-label, acceleration.caching, metric.training-time, repro.hyperparameters]
    sensors:
      - [modality.event-stream, stage.training-and-inference]
      - [modality.language, stage.training-and-inference]
  - label: "BBM · simulated phone and interchangeable MuJoCo arms · grasp-and-place and mid-flight stops"
    source: "Fig. 1, §§2.4, 2.7, 4.2, 5.2 and Table 1, pp. 4, 6, 8, 11, 13"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.lora, adapt.frozen-backbone, system.rua, agent.tool-use, role.planner, role.executor, action.discrete-skill, evalenv.simulation, sim.mujoco, armcount.single-arm, morphology.two-finger, task.grasping, task.pick-and-place, object.rigid-object, execution.closed-loop, execution.asynchronous-inference, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, unseen.unseen-robot, heldfrom.fine-tuning-holdout, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.language, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.event-stream, origin.simulated, use.planner-input, stage.inference-only]
  - label: "BBM · instruction through the phone before the arm attaches"
    source: "§§2.3, 2.7, 4.4, 5.2, pp. 5–6, 8, 12–13"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, agent.episodic-memory, mechanism.retrieval, agent.tool-use, action.discrete-skill, evalenv.simulation, sim.mujoco, armcount.single-arm, morphology.two-finger, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.language, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Pre-attachment instruction without memory"
    source: "§5.2, p. 13"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, sim.mujoco, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "All three phone and arm tasks without slow reasoning · ten trials per task"
    source: "§6, p. 14"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, sim.mujoco, evalcoverage.multi-task-evaluation, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Turn-based tool calls · original trunk and adapted weights on the phone and arm tasks"
    source: "§§4.1–4.2, §5.2 and Table 1, pp. 11, 13"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, agent.tool-use, evalenv.simulation, sim.mujoco, armcount.single-arm, morphology.two-finger, task.pick-and-place, action.discrete-skill, protocol.closed-loop-rollout, metric.success-rate]
  - label: "BBM · one-second replay with only the cerebellum · three overlapping segments"
    source: "§3, §§4.3–4.4, §5.1 and Table 1, pp. 9, 11–13"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.lora, adapt.frozen-backbone, evalenv.offline-replay, protocol.offline-evaluation, metric.latency, acceleration.caching, modality.event-stream]
  - label: "Unadapted tick decoder and turn-based polling · 450 grid points"
    source: "§5.1 and Table 1, pp. 12–13"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
  - label: "BBM · InteractionBench silence, scripted decisions and OmniMMI proactive alerts"
    source: "§5.1 and Table 1, pp. 12–13, references 19 and 56"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.lora, evalenv.offline-replay, protocol.offline-evaluation, resourcerole.evaluation-source, dataunit.video-clip, taskgen.classification]
  - label: "Original trunk on all three offline evaluations and turn-based polling on silence and alerts"
    source: "§5.1, pp. 12–13"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.offline-replay, protocol.offline-evaluation, dataunit.video-clip]
  - label: "Seven-joint MuJoCo arm under a fixed script · two-dimensional position correction from paired outcomes"
    source: "§§4.2, 5.3, Table 1 and §6, pp. 11, 13–14"
    tags: [methodrole.proposed-method, role.controller, trainstage.test-time-adaptation, evalenv.simulation, sim.mujoco, armcount.single-arm, morphology.two-finger, task.grasping, task.pick-and-place, action.discrete-skill, datasource.simulation-data, annotation.success-label, exposure.held-out, statistics.multiple-seeds, statistics.paired-trials, metric.sample-count, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Factory controller before practice · same held-out positions"
    source: "§§4.2, 5.3, pp. 11, 13"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armcount.single-arm, morphology.two-finger, task.grasping, task.pick-and-place, statistics.paired-trials, metric.success-rate]
figures:
  - image: /paper/p/2612.36600/images/bbm-cancellation.png
    alt:
      en: "A phone sends an instruction, the arm retries a slipping grasp, and the user cancels placement before the gripper opens."
      ko: "전화로 받은 지시에 따라 팔이 미끄러진 큐브를 다시 잡고 사용자가 놓기 직전에 동작을 취소하는 시간 순서."
    caption:
      en: "Follow the arm along the bottom. The retry starts while the red reasoning bar is still active. At the right, the stop report travels up before the phone confirms. This is a design example."
      ko: "맨 아래 팔의 동작을 따라가면 빨간색 reasoning 구간이 끝나기 전에 재시도가 시작된다. 오른쪽에서 정지 보고가 올라온 뒤에야 전화로 확인을 보낸다. 설계를 설명하는 예시다."
    locator: "Fig. 3 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.36600v1#page=9
  - image: /paper/p/2612.36600/images/bbm-paths.png
    alt:
      en: "Event history feeds a shared model with separate paths for tick decisions, longer reasoning and memory."
      ko: "하나의 모델이 event 이력을 읽고 주기적 판단, 긴 reasoning, memory의 세 경로로 나뉘는 구조."
    caption:
      en: "Only the blue path can issue device commands. The dashed arrows return guidance and memories to the history, where newer events can change what the next tick does."
      ko: "파란색 경로만 장치에 명령을 보낸다. 점선 화살표를 따라 이력에 돌아온 조언과 기억은 다음 tick에서 더 최근의 사건과 함께 읽힌다."
    locator: "Fig. 1 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.36600v1#page=4
  - image: /paper/p/2612.36600/images/bbm-local-control.png
    alt:
      en: "Local reflexes take priority over a motor policy. Three boxes separate a frozen prior, a scene estimate and weights updated between executions."
      ko: "Local reflex가 motor policy에 우선하며 오른쪽 세 상자는 고정된 prior, 매 순간의 환경 추정치, 실행 사이에 바뀌는 가중치를 구분한다."
    caption:
      en: "The lower right box is closest to the practice experiment. Only the outcome term of this update was tested. The green prediction curves illustrate a proposed faster update."
      ko: "연습 실험에 가장 가까운 부분은 오른쪽 아래 상자다. 이 중 실행 결과에 따른 업데이트만 시험했다. 초록색 곡선은 설계 단계의 빠른 보정 원리를 보여준다."
    locator: "Fig. 2 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.36600v1#page=7
---

## At a Glance

- **Problem.** If a robot must finish placing a cube before it reads the next instruction, a request to stop can arrive too late to keep the cube in its grasp.
- **Contribution.** BBM lets one model listen through a phone, issue commands to an arm and reconsider them while the arm moves.
- **Novelty.** At each clock tick, the model can stay silent, send several commands or ask for more reasoning. Results come back as events that later ticks can read.
- **Evidence.** Each of two MuJoCo arms stopped in 30/30 trials. The median delays were 1,050 and 942 ms. A blocking agent never sent a stop across 120 trials.
- **Limitation.** The phone supplied transcribed text and the simulator shared a host with the model. The tests leave network delay and braking on physical hardware open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What must happen before the phone can say the arm has stopped?

In Figure 3 the cube slips once. On the second try the gripper lifts it and starts carrying it toward the dashed outline. Then the user says “Stop.” A phone could acknowledge that word immediately. To tell the user that the arm has actually stopped, it needs a report from the arm. BBM records the instruction, cancellation and report as separate events. This design example combines grasping and stopping, which the authors test separately. [Fig. 3](https://arxiv.org/pdf/2612.36600v1#page=9) · [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

The phone and the arm are both *bodies*. On connection each registers its operations and their arguments. The simulated phone sends transcribed text and can receive a reply for speech or display. The MuJoCo arm offers `reach`, `grasp`, `place` and `stop`. It decides how to move its joints. A replacement arm registers its own operations. The brain keeps its weights and memory. [§2.7](https://arxiv.org/pdf/2612.36600v1#page=8) · [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

Each event carries a time, source, type and payload. Incoming reports and outgoing calls can travel simultaneously. The model takes a snapshot at the start of each decision, called a *tick*. It reads recent events, retrieved memories and a summary of pending work. The design lists each call’s ID, action and elapsed time. A fresh tick can see a longer wait even if the arm has sent nothing. An event arriving during decoding first becomes available in a later snapshot, even if its timestamp predates the current tick. [§2.1](https://arxiv.org/pdf/2612.36600v1#page=3) · [Eq. 4](https://arxiv.org/pdf/2612.36600v1#page=6)

### A retry while deliberation continues

A symbol at the end of the input selects one of three roles for the same model. The **hippocampus** supplies memories. The **cerebellum** makes the clocked decisions with internal reasoning switched off. At point ② it can send the phone a reply, ask the arm to grasp and request longer reasoning from the **cerebrum** in one decision. [§§2.2–2.3](https://arxiv.org/pdf/2612.36600v1#page=5)

The decoder writes concurrent commands one at a time, sorted by device, component, action and arguments. An optional `DEFER` follows, then a terminator ∅. A leading ∅ means silence. A lone `DEFER` before ∅ requests guidance without contacting a device. Silent ticks therefore train the probability of ending the set at the very first choice. The implementation generates text and checks it afterward. The proposed output head that would rule out illegal choices during generation remains untested. [Eq. 3](https://arxiv.org/pdf/2612.36600v1#page=5) · [§4.4](https://arxiv.org/pdf/2612.36600v1#page=12)

{% assign paths = page.figures[1] %}{% include paper-figure.html figure=paths lang="en" %}

At ④ the arm handles the slip locally and reports it. The retry starts while reasoning continues. At ⑤ the arm reports a successful grasp. Guidance arrives at ⑥ with the times when reasoning began and ended. Only the tick decoder can issue a command, so it can read the newer grasp result alongside that guidance before requesting placement. The paper describes an innate stop for unexpected contact in simulation. The authors specify neither a tactile sensor nor a slip detection rate for this illustration. [Fig. 3](https://arxiv.org/pdf/2612.36600v1#page=9) · [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

A call remains active after acceptance and during execution. Completion, failure or rejection ends it. When the phone relays the new instruction, the placement is still active. The decoder sends a separate cancellation call while placement is running. The phone confirms the stop only after the arm reports that it has halted. The diagram shows the cube still between the fingers, followed by a memory update. In [Tripwire’s control loop](/paper/p/2611.27182/), an agent writes a check that can halt a policy before waking the agent. Here the spoken revision reaches the model before the cancellation goes out. [§2.4](https://arxiv.org/pdf/2612.36600v1#page=6) · [Fig. 3, points ⑧–⑩](https://arxiv.org/pdf/2612.36600v1#page=9)

### Learning when to do nothing from computer screens

The adaptation data contain 835 recordings of pointer and keyboard use and no robotic arms. Ticks carry a screen frame or a “no change” notice alongside text, actions and status. The 1,154 windows include 82 duplicates for rare classes. Of the 4,565 ticks used in the loss, 52.1% have an empty target set. At attachment the pretrained model must interpret unfamiliar arm commands from their descriptions. [§4.1](https://arxiv.org/pdf/2612.36600v1#page=11) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

The authors freeze Qwen4-35B-A3B and train a shared rank-8 LoRA adapter with 27.55 million parameters on linear layers outside the routed experts. First they minimize negative log likelihood of the target action set given the visible history. Targets combine scripts, logged actions and proposals from the same model with reasoning enabled. Then length-normalized SimPO favors the preferred reply for the same input over errors such as an extra call or a wrong location. Direct supervision covers the tick decisions. The other two paths use the model’s existing reasoning ability. [§4.1](https://arxiv.org/pdf/2612.36600v1#page=11) · [§4.4](https://arxiv.org/pdf/2612.36600v1#page=12)

## Operating Conditions

### Why the arm rejected 13 requests to place the cube

The authors’ simulation advances during inference. Instructions arrive by phone in six phrasings. Timing, cube positions and destinations vary randomly. A two-finger gripper holds a 40 mm, 75 g cube by friction. The first arm has three sliding axes. Its replacement has three rotary joints and a lift axis. Recorded physical state determines success. [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11) · [§5.2 and Table 1](https://arxiv.org/pdf/2612.36600v1#page=13)

| MuJoCo task | BBM | Comparison |
| --- | --- | --- |
| Grasp and place | 30/30 | Blocking agent with original weights 28/30, with adapted weights 30/30 |
| Stop during motion | 30/30 per arm, median 1,050 and 942 ms | Table 1 lists 0/30 for the blocking agent. Section 5.2 reports zero stop calls across 120 trials. |
| Carry out an instruction given before attachment | 30/30 | BBM without memory 0/30. The blocking agent never executed the instruction. |

Stop delays range from 577 to 1,561 ms. The blocking agent runs once per utterance or tool result and waits for each tool to return. With the same trained weights, both systems completed all 30 ordinary placements. Only BBM could issue a new command during a running call. Of 373 calls received by the arms, 73 overlapped earlier work. Sixty were stops. The other 13 requested placement during an active grasp, and the arm rejected all 13. Sending a second command and accepting it are separate decisions. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

The baseline used four RTX 4090 GPUs and BBM normally used four RTX 3090s. This test establishes the value of being able to intervene. The authors leave a comparison against other streaming agents for future work. Disabling memory cost 100 percentage points on the single pending instruction task. Removing slow reasoning in a smaller test of ten trials per task left all three success counts unchanged. The tested tasks could therefore succeed without the long reasoning step in Figure 3. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

### Why 625 ms is a different measurement

If each tick takes time d and the clock period is Δ, the next decision starts within max(Δ, d) of an event reaching the brain. An overrun starts the next tick as soon as computation finishes. The decision itself takes another d. Add a network round trip for a remote body. This bounds the first decision under constant compute time assuming the event stays visible. A silent decision can leave the arm moving. Lowering Δ below d cannot remove the compute time. [Eq. 2](https://arxiv.org/pdf/2612.36600v1#page=4) · [Eq. 7](https://arxiv.org/pdf/2612.36600v1#page=9)

In the timing replay, three overlapping 150-second segments come from one recording. The clock runs once per second with only the cerebellum enabled. The timer starts at the scheduled tick and ends when runtime processing finishes. An on-time result must also parse as legal. All 420 silent ticks passed. The remaining 30 requested the disabled slow path and were illegal. Two additional runs counted 419 and 408 on time. [§5.1](https://arxiv.org/pdf/2612.36600v1#page=12)

| Offline test | Before adaptation | After adaptation |
| --- | --- | --- |
| Replay, 450 scheduled ticks | 93.3% on time, median 573 ms | 93.3%, median 625 ms, 95th percentile 843 ms |
| InteractionBench, any speech or deferral on silent videos | 15/69 streams, 20/687 ticks | 11/69 streams, 11/687 ticks |
| Five binary labels on 100 held-out scripted streams, 3,860 ticks | Macro F1 of 0.735 | 0.832 |
| OmniMMI, first utterance within the annotated window on 200 videos | 50.0% | 63.5% |

The five labels track silence, speech, deferral, an action call and a memory write. The separate silence test samples once per 16 seconds of video. Even polling with the same history and timestamps produced output on every silent stream. On proactive alerts, ordinary polling reached 25/200. Adaptation improved timing of speech by 13.5 percentage points over the original trunk while the replay deadline rate stayed flat. Neither replay nor the arm trials include transport between hosts. Latency under concurrent slow reasoning remains unmeasured. [§5.1](https://arxiv.org/pdf/2612.36600v1#page=12) · [Table 1](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

### What the arm learned in 144 executions

A separate seven-joint simulated arm with a two-finger gripper receives identical scripted commands before and after practice. Its position readings have a systematic bias. The controller tests opposite perturbations of a two-dimensional correction. For a Gaussian direction v and step σ, it multiplies v by the difference in binary outcomes at +σv and −σv divided by 2σ. A tie contributes zero. Averaging these estimates and moving uphill increases the estimated chance of success. This changes only the local correction. [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

{% assign control = page.figures[2] %}{% include paper-figure.html figure=control lang="en" %}

Each skill gets 144 practice executions. Five seeds each use 200 held-out positions for 1,000 paired trials per row. A bias of 11.7 mm exceeds the 10 mm placement tolerance. Placement rises from 25.4% to 98.1%, while grasping starts at 99.0% and reaches 100%. With different objects, friction and bias, the arm starts again from factory settings and improves grasping from 64.6% to 99.7%. This measures relearning. The authors report no comparison with direct calibration. Adaptation at every control step and learned reflexes remain design proposals. [§5.3](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

## Further Analysis

When a user changes an instruction mid-motion, I would use BBM’s call IDs to time each step from the arrival of the instruction through receipt of the cancellation to the end of motion. [LiveRUA’s physical chess experiment](/paper/p/2612.34811/) shows why the braking interval deserves its own measurement.

**Limitation (my reading).** A baseline that waits for tool completion cannot establish how much the learned decision rule adds once both agents can interrupt a moving arm. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

**Proposed check.** Give both systems the same cancellation channel and replay identical stop requests and harmless remarks at matched phases of motion, comparing a simple text trigger with BBM on missed stops, needless stops and distance traveled after the instruction.

### Related Papers

- [How StreamRUA checks a queued placement against the latest scene before dispatch](/paper/p/2612.26902/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 큐브를 내려놓는 동작이 끝나야 다음 지시를 읽을 수 있다면, 사용자가 도중에 멈추라고 해도 이미 손가락을 벌린 뒤에야 그 말을 듣게 된다.
- **기여.** BBM에서는 모델 하나가 전화로 지시를 듣고 팔에 명령을 보내며, 팔이 움직이는 도중에도 앞선 결정을 바꿀 수 있다.
- **Novelty.** 일정한 시간 간격마다 아무 일도 하지 않거나 여러 명령을 보내거나 더 긴 reasoning을 요청한다. 결과는 이후 판단에 쓸 수 있는 event로 돌아온다.
- **검증.** MuJoCo의 두 종류 팔에서 각각 30회 모두 정지했다. 지연의 중앙값은 1,050 ms와 942 ms였다. 매번 도구 실행이 끝날 때까지 기다린 에이전트는 120회 동안 한 번도 정지를 요청하지 못했다.
- **한계.** 전화는 발화를 글로 바꾼 상태로 전달했고 모델과 시뮬레이터를 같은 컴퓨터에서 돌렸다. 네트워크 지연과 실물 로봇의 제동 시간은 확인되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 전화로 “멈췄습니다”라고 답하려면 무엇을 확인해야 할까?

Figure 3에서 큐브가 한 번 미끄러진다. 두 번째 시도에서 gripper가 큐브를 들어 올려 점선으로 표시한 자리로 옮기기 시작한다. 이때 사용자가 “멈춰”라고 말한다. 그 말을 들었다는 답은 바로 할 수 있다. 팔이 실제로 멈췄다고 알려 주려면 팔에서 돌아오는 보고가 필요하다. BBM은 지시, 취소 요청, 정지 보고를 별개 사건으로 기록한다. 이 그림은 설계 예시다. 실험에서는 정지와 큐브 옮기기를 따로 평가했다. [Fig. 3](https://arxiv.org/pdf/2612.36600v1#page=9) · [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

BBM은 전화와 팔을 모두 *body*라고 부른다. 각 장치는 연결될 때 가능한 동작과 필요한 인자를 등록한다. 모의 전화는 사용자 발화를 글로 전달하고, 읽거나 화면에 표시할 답을 받는다. MuJoCo의 팔은 `reach`, `grasp`, `place`, `stop`을 제공한다. 각 관절을 어떻게 움직일지는 팔이 정한다. 팔을 교체해 동작 목록이 바뀌어도 상위 모델인 brain은 가중치와 기억을 유지한다. [§2.7](https://arxiv.org/pdf/2612.36600v1#page=8) · [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

각 event에는 시각, 출처, 종류와 내용이 담긴다. 팔이 상태를 보고하는 동안에도 brain은 명령을 내려보낼 수 있다. 매번 판단을 시작하는 시점인 *tick*에 모델은 최근 사건, 검색한 기억, 진행 중인 작업의 요약을 읽는다. 설계상 요약에는 호출별 ID와 동작, 발행 후 경과 시간이 들어간다. 새 보고가 없어도 다음 tick에는 대기 시간이 늘어난다. 출력 생성 중에 도착한 사건은 기록된 시각이 현재 tick보다 이르더라도 이후 입력에서야 볼 수 있다. [§2.1](https://arxiv.org/pdf/2612.36600v1#page=3) · [Eq. 4](https://arxiv.org/pdf/2612.36600v1#page=6)

### 긴 추론이 끝나기 전에 큐브를 다시 잡는다

입력 끝의 기호가 한 모델이 맡는 세 역할 중 하나를 고른다. **Hippocampus**는 기억을 불러온다. **Cerebellum**은 내부 reasoning을 끄고 주기적으로 판단한다. 그림의 ②에서 전화로 답하고 팔에 파지를 지시하면서 **cerebrum**에 더 긴 추론을 맡긴다. [§§2.2–2.3](https://arxiv.org/pdf/2612.36600v1#page=5)

Decoder는 동시에 내릴 명령을 장치, 부품, 동작 이름과 인자 순으로 정렬해 하나씩 쓴다. 긴 추론이 필요하면 그 뒤에 `DEFER`를 붙이고 마지막에는 종료 기호 ∅를 쓴다. 첫 기호가 ∅이면 이번에는 아무 일도 하지 않는다. `DEFER`와 ∅만 차례로 쓰면 장치에는 명령을 보내지 않고 내부 조언만 요청한다. 침묵이 정답인 사례는 첫 선택에서 바로 출력을 끝낼 확률을 가르친다. 구현에서는 텍스트를 끝까지 생성한 뒤 형식을 검사한다. 생성 도중에 허용되지 않는 선택지를 제외하는 전용 output head는 설계 단계다. [Eq. 3](https://arxiv.org/pdf/2612.36600v1#page=5) · [§4.4](https://arxiv.org/pdf/2612.36600v1#page=12)

{% assign paths = page.figures[1] %}{% include paper-figure.html figure=paths lang="ko" %}

④에서 팔은 미끄러짐에 대응하고 이를 보고한다. 긴 추론이 끝나기 전에 다시 파지를 시도한다. ⑤에서 두 번째 파지에 성공했다는 보고가 올라온다. ⑥에서 조언이 도착하면 추론 시작·종료 시각도 볼 수 있다. 명령을 내릴 권한은 tick decoder에만 있다. 과거 상황을 토대로 한 조언과 그사이 들어온 파지 성공 보고를 함께 읽고 큐브를 옮기라고 요청한다. 시뮬레이션에는 예상 밖의 접촉에 멈추는 규칙이 있다. 그림 속 미끄러짐을 감지하는 촉각 센서나 감지율은 제시하지 않았다. [Fig. 3](https://arxiv.org/pdf/2612.36600v1#page=9) · [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

호출은 수락·실행 중에는 활성 상태이고 완료, 실패, 거절 보고로 끝난다. 큐브를 옮기는 도중 전화로 새 지시가 들어온다. Decoder는 놓기 동작이 진행 중일 때 별도의 취소 요청을 보낸다. 팔이 정지했다고 보고한 뒤에야 전화로 정지를 확인해 준다. 그림에서는 큐브가 손가락 사이에 남고 이후에 이 사건들이 기억에 저장된다. [Tripwire에서 매 제어 단계마다 실행하는 검사 코드](/paper/p/2611.27182/)는 먼저 로봇을 멈춘 뒤 에이전트를 깨울 수 있다. BBM의 이 사례에서는 변경된 지시가 먼저 모델에 도착하고 그 판단을 거쳐 취소 명령이 나간다. [§2.4](https://arxiv.org/pdf/2612.36600v1#page=6) · [Fig. 3의 ⑧–⑩](https://arxiv.org/pdf/2612.36600v1#page=9)

### 컴퓨터 화면을 보며 가만히 있어야 할 때를 배운다

추가 학습에 쓴 녹화본 835개에는 마우스와 키보드로 컴퓨터를 다루는 장면만 있고 로봇 팔은 한 번도 등장하지 않는다. 매 tick에 새 화면이나 변화가 없다는 표시가 사용자 텍스트, 동작, 상태와 함께 주어진다. 1,154개 구간 중 82개는 드문 유형을 더 보여 주려고 중복했다. Loss에 넣은 4,565개 tick 중 52.1%의 정답이 빈 집합이다. 팔을 연결할 때 처음 보는 동작은 사전 학습한 모델이 설명을 읽고 해석해야 한다. [§4.1](https://arxiv.org/pdf/2612.36600v1#page=11) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

저자들은 Qwen4-35B-A3B를 고정하고 입력에 따라 선택되는 expert 바깥의 선형층에 rank-8 LoRA를 적용했다. 세 경로가 공유하는 학습 파라미터는 2,755만 개다. 먼저 해당 시점까지의 이력을 바탕으로 정답 명령 집합의 negative log likelihood를 최소화한다. 스크립트가 정한 정답, 실제 행동 기록, 같은 모델에서 reasoning을 켜고 얻은 후보를 활용한다. 다음에는 길이를 보정한 SimPO로 같은 입력에 불필요한 호출을 더하거나 위치를 틀린 답보다 선호하는 답의 점수를 높인다. 이렇게 직접 정답을 준 대상은 tick마다 내리는 결정이다. 긴 추론과 기억 경로는 모델에 이미 있던 reasoning 능력을 활용한다. [§4.1](https://arxiv.org/pdf/2612.36600v1#page=11) · [§4.4](https://arxiv.org/pdf/2612.36600v1#page=12)

## 실행 조건과 결과

### 파지 중에 도착한 놓기 요청은 거절됐다

시뮬레이션은 inference 중에도 진행된다. 전화로 지시할 때 표현 여섯 가지를 돌아가며 쓰고 시점, 큐브 위치, 목적지를 무작위로 바꿨다. 두 손가락 gripper는 한 변이 40 mm이고 질량이 75 g인 큐브를 마찰로 잡는다. 첫 팔은 직동 3축, 교체한 팔은 회전 관절 3개와 승강 축 1개로 움직인다. 성공 여부는 시뮬레이터가 기록한 물리 상태로 판정했다. [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11) · [§5.2와 Table 1](https://arxiv.org/pdf/2612.36600v1#page=13)

| MuJoCo 과제 | BBM | 비교군 |
| --- | --- | --- |
| 큐브를 잡아 옮기기 | 30/30 | 호출 완료를 기다리면 원래 가중치에서 28/30, 추가 학습 후 30/30 |
| 동작 도중 정지 | 팔마다 30/30, 중앙값 1,050 ms와 942 ms | Table 1의 blocking agent는 0/30이다. §5.2 본문은 120회 전체에서 정지 호출이 한 건도 없었다고 보고한다. |
| 팔을 연결하기 전에 받은 지시 실행 | 30/30 | BBM의 기억 경로를 끄면 0/30이다. Blocking agent도 이 지시를 한 번도 실행하지 못했다. |

정지 지연은 577–1,561 ms였다. 비교군인 blocking agent는 발화나 도구 결과마다 한 번씩 호출되며, 도구를 실행하면 결과가 돌아올 때까지 기다린다. 같은 학습 가중치를 쓰면 두 시스템 모두 일반적인 큐브 옮기기에 30회 전부 성공했다. 실행 중인 호출이 끝나기 전에 새 명령을 보낼 수 있는 쪽은 BBM뿐이었다. 팔이 받은 호출 373건 중 73건은 앞선 작업과 시간이 겹쳤다. 그중 60건이 정지였다. 나머지 13건은 아직 물체를 잡는 도중에 들어온 놓기 요청이어서 팔이 전부 거절했다. 두 번째 명령을 보낼지는 모델이 정하고, 그 명령을 받아들일지는 팔이 정한다. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

비교군은 RTX 4090 네 장을 썼고 BBM의 기본 환경은 RTX 3090 네 장이었다. 이 실험은 동작 도중에 개입할 기회의 가치를 보여 준다. 다른 streaming agent와의 비교는 후속 과제로 남았다. 연결 전에 받은 지시 한 건을 기억하는 과제에서는 기억 경로를 끄자 success rate가 100%p 떨어졌다. 긴 추론을 끈 별도 실험에서는 세 과제를 각 10회씩 시도해도 성공 횟수가 그대로였다. 이번 과제들은 그림 속 긴 추론 없이도 풀 수 있었다. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

### 625 ms는 어디서부터 잰 시간일까?

매번 판단에 걸리는 시간이 d로 일정하고 시계 주기가 Δ라면 사건이 brain에 도착하고 다음 판단을 시작하기까지 최대 max(Δ, d)가 걸린다. 앞선 계산이 다음 예정 시점을 넘기면 끝나는 즉시 다음 판단을 시작하기 때문이다. 판단 자체에 다시 d만큼 걸리고 원격 장치라면 네트워크 왕복 시간도 더해야 한다. 사건이 입력에 남아 있다는 가정에서 구한 첫 판단까지의 상한이다. 그 판단이 침묵이면 팔은 계속 움직일 수 있다. Δ를 d보다 작게 설정해도 계산 자체에 걸리는 시간은 남는다. [Eq. 2](https://arxiv.org/pdf/2612.36600v1#page=4) · [Eq. 7](https://arxiv.org/pdf/2612.36600v1#page=9)

시간 측정에는 녹화본 하나에서 서로 겹치는 150초 구간 세 개를 썼다. Cerebellum만 켜고 1초마다 판단했다. 예정된 tick 시각부터 실행 프로그램의 처리가 끝날 때까지 재고, 한 주기 안에 끝나면서 형식까지 유효해야 제시간에 처리한 것으로 셌다. 침묵해야 하는 420개 tick은 모두 통과했다. 나머지 30개는 꺼 둔 긴 추론 경로에 위임을 요청해 무효였다. 두 차례 더 돌렸을 때 제시간에 처리한 건수는 419건과 408건이었다. [§5.1](https://arxiv.org/pdf/2612.36600v1#page=12)

| 오프라인 평가 | 추가 학습 전 | 추가 학습 후 |
| --- | --- | --- |
| 녹화본 재생, 예정된 tick 450개 | 정시 처리율 93.3%, 중앙값 573 ms | 93.3%, 중앙값 625 ms, 95백분위 843 ms |
| InteractionBench, 침묵해야 할 영상에서 발화하거나 위임한 비율 | 영상 15/69, tick 20/687 | 영상 11/69, tick 11/687 |
| 따로 둔 스크립트 기반 기록 100개, 3,860개 tick에서 다섯 가지 판단 | Macro F1 0.735 | 0.832 |
| OmniMMI 영상 200개, 지정한 시간 안에 첫 발화가 나온 비율 | 50.0% | 63.5% |

F1은 침묵, 발화, 추론 위임, 동작 호출, 기억 기록이 발생했는지를 각각 평가한 뒤 평균했다. 별도의 침묵 평가에서는 영상 16초당 한 번씩 판단했다. 같은 이력과 시각을 제공해도 주기적으로 답을 요구하는 polling은 모든 영상에서 출력을 냈다. 선제 알림 평가에서는 일반 polling이 200개 중 25개를 맞혔다. 추가 학습으로 첫 발화 시점을 맞힌 비율은 원래 모델보다 13.5%p 높아졌고 녹화본 재생 시 정시 처리율은 그대로였다. 재생 실험과 팔 실험 모두 컴퓨터 사이의 전송 시간을 포함하지 않는다. 긴 추론이 동시에 실행될 때의 지연도 측정하지 않았다. [§5.1](https://arxiv.org/pdf/2612.36600v1#page=12) · [Table 1](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

### 144회 연습으로 팔이 익힌 것

별도 실험에서는 두 손가락 gripper를 단 7관절 모의 로봇 팔에 연습 전후로 똑같은 스크립트 명령을 보냈다. 이 팔의 위치 측정값은 일정한 방향으로 치우쳐 있다. 제어기는 2차원 보정값을 서로 반대 방향으로 조금씩 움직여 각각 시험한다. 가우시안 분포에서 뽑은 방향 v에 대해 +σv와 −σv를 더한 두 시도의 성공 여부를 1과 0으로 나타낸다. 그 차를 2σ로 나누고 v를 곱한다. 둘 다 성공하거나 둘 다 실패하면 이 쌍의 기여는 0이다. 여러 쌍의 추정치를 평균해 성공 확률이 높아질 것으로 예상되는 방향으로 팔 내부의 보정값만 바꾼다. [§4.2](https://arxiv.org/pdf/2612.36600v1#page=11)

{% assign control = page.figures[2] %}{% include paper-figure.html figure=control lang="ko" %}

동작별 연습은 144회다. 다섯 seed 각각에서 따로 둔 위치 200곳을 연습 전후로 비교해 결과 한 행당 1,000쌍을 평가했다. 첫 환경의 위치 편향은 11.7 mm로 놓기 허용 오차 10 mm보다 크다. 놓기 성공률은 25.4%에서 98.1%로 올랐다. 파지는 이미 99.0%에서 시작해 100%에 도달했다. 물체, 마찰, 편향이 달라진 환경에서는 초기 설정으로 되돌아가 다시 연습해 파지 성공률이 64.6%에서 99.7%로 올랐다. 새 환경에서 다시 배우는 능력을 측정한 결과다. 직접 위치를 보정하는 기준선과 비교한 결과는 없다. 매 제어 단계에서의 빠른 적응과 학습한 reflex도 설계 단계에 머물러 있다. [§5.3](https://arxiv.org/pdf/2612.36600v1#page=13) · [§6](https://arxiv.org/pdf/2612.36600v1#page=14)

## 추가 분석

동작 도중 지시가 바뀌는 과제라면 BBM의 호출 ID를 유지하면서 지시 도착, 제어기의 취소 요청 수신, 실제 정지 시각을 각각 기록하겠다. [LiveRUA가 실물 장기 말 이동 중 제동 시간을 따로 잰 사례](/paper/p/2612.34811/)에서 이 구분이 왜 필요한지 볼 수 있다.

**한계(필자의 판단).** 호출이 끝나기를 기다려야 하는 비교군으로는 양쪽에 같은 중단 권한을 줬을 때 학습한 판단 규칙이 얼마나 기여하는지 알기 어렵다. [§5.2](https://arxiv.org/pdf/2612.36600v1#page=13)

**확인 제안.** 두 시스템에 같은 취소 경로를 열고 동작의 같은 시점에 정지 요청과 일상적인 발화를 각각 재생해 단순 텍스트 규칙과 BBM의 정지 누락, 불필요한 정지, 지시 이후 이동 거리를 비교한다.

### 관련 논문

- [StreamRUA가 대기 중인 놓기 명령을 실행 직전의 장면과 대조하는 방법](/paper/p/2612.26902/)
