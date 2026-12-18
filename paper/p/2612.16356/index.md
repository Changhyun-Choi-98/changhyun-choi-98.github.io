---
layout: paper-brief
nav_exclude: true
section: paper
title: "Unified-RUA: Unifying Multimodal Reasoning and Continuous Trajectory Generation in a Robot-Use Agent"
description: "Unified-RUA uses a single 4B model for dialogue and robot motion. In simulation it confirmed requests and placed objects within 15 seconds in 36 of 42 trials."
paper_id: "arxiv:2612.16356"
permalink: /paper/p/2612.16356/
comment_id: paper-2612.16356
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Dijia Zhan", "Zhuo Li", "Songhua Yang", "Xuemiao Xu", "Jie Tang"]
affiliations: ["South China University of Technology", "The Chinese University of Hong Kong", "Wuhan University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16356v1
aliases: ["Unified-RUA", "Unified-RUA-4B"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16356v1
summary: "One 4B model can check a simulated stove temperature, explain where a bowl should go, and generate eight motion commands with its language head. It completed 17 of 20 sensor-conditioned trials and 36 of 42 dialogue-and-placement trials within 15 seconds."
summary_ko: "4B 모델 하나가 시뮬레이션에서 레인지 온도를 조회하고, 그릇을 어디에 놓을지 말한 뒤 같은 language head로 여덟 스텝의 동작을 만든다. 15초 안에 센서 응답에 따라 목적지를 바꾸는 과제는 20회 중 17회, 대화 후 물체를 옮기는 과제는 42회 중 36회 완료했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.policy, family.vlm, family.vla, system.rua, role.controller, role.router, agent.tool-use, agent.subgoal-planning, agent.failure-recovery, execution.action-chunking, goal.control-responsiveness]
featured_tags: [system.rua, agent.tool-use, execution.action-chunking, bench.libero, metric.latency]
conditions:
  - label: "RoboBrain2.5-4B post-training · mixed robot, VQA and tool data with fixed LM head"
    source: "§§3.1–3.2 and 4.1, Appendices A.3 and B"
    tags: [methodrole.proposed-method, lineage.vlm, lineage.pretrained, family.vlm, backbone.transformer, adapt.lora, trainstage.post-training, trainstage.co-training, learning.supervised-learning, learning.imitation-learning, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, traincoverage.multi-domain-training, resourcerole.training-source, datasource.robot-demonstrations, datasource.synthetic-data, collectionmethod.synthetic-generation, objective.next-token-prediction, annotation.language-instruction, annotation.action-label, modality.proprioception, modality.language, dataunit.trajectory]
    sensors:
      - [modality.rgb, cameraview.external-camera, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input]
  - label: "Training sources · six real-robot OXE datasets including Bridge V2"
    source: "Appendix B, post-training mixture"
    tags: [resourcerole.training-source, stage.training-only, datasetname.open-x-embodiment, datasetname.bridgedata-v2, datasource.real-world-data, datasource.robot-demonstrations, traincoverage.multi-embodiment-training]
  - label: "Unified-RUA-4B · four LIBERO suites and single-GPU chunk timing"
    source: "§§4.1–4.2, Tables 1 and 4, Appendix B timing protocol"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, evalenv.simulation, bench.libero, armcount.single-arm, embodiment.fixed-base-arm, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, modality.language, modality.proprioception, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, inference.deterministic, acceleration.caching, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Unified-RUA-4B · same-frame thermal query followed by conditional placement in MuJoCo"
    source: "§4.3, Fig. 5 left, Table 2 and Appendix C Table 6"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, scenario.tabletop, armcount.single-arm, agent.tool-use, task.pick-and-place, modality.language, probe.counterfactual-test, protocol.closed-loop-rollout, statistics.paired-trials, exposure.zero-shot, unseen.unseen-scene, execution.action-chunking, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Unified-RUA-4B · visible confirmation and placement in seven recombined MuJoCo scenes"
    source: "§4.3, Fig. 5 right, Table 2 and Appendix C Table 6"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, scenario.tabletop, armcount.single-arm, task.pick-and-place, task.grasping, modality.language, object.clutter, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, exposure.zero-shot, unseen.unseen-layout, unseen.unseen-pose, unseen.unseen-combination, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "FAST-RUA-4B and FAST-RUA-27B · paired open-weight controls with SAM-3 3D service"
    source: "Tables 1, 2 and 6, Appendix B paired reproduction protocol"
    tags: [methodrole.baseline, family.vlm, system.rua, agent.tool-use, evalenv.simulation, sim.mujoco, task.pick-and-place, statistics.paired-trials, probe.matched-baseline, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input]
  - label: "CaPtain-4B and PEAR-27B · pointing and code versus autoregressive poses"
    source: "§§1–2 and 4.2–4.3, Tables 1–2, Appendix B paired reproduction protocol"
    tags: [methodrole.baseline, family.vlm, system.rua, evalenv.simulation, sim.mujoco, task.pick-and-place, statistics.paired-trials, metric.success-rate, metric.latency, metric.cycle-time]
  - label: "RoboTwin 2.0 · two-arm trajectory windows and a separate stage-anomaly test"
    source: "§§4.1–4.2, Appendix B"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, agent.failure-recovery, robust.recovery-trial, metric.pose-error, metric.recovery-rate]
  - label: "LIBERO · first-token routing versus direct-only control with injected stale subgoals"
    source: "§4.4 and Table 4, Appendix B"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, probe.counterfactual-test, agent.failure-recovery, robust.recovery-trial, metric.latency, metric.success-rate, metric.recovery-rate]
  - label: "Fixed query budget · Legendre versus DCT-II trajectory basis, and decoder-interface comparison"
    source: "§4.4 and Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, action.cartesian-delta, metric.pose-error, metric.latency]
  - label: "Jointly tuned versus untouched RoboBrain2.5-4B · seven VQA and tool benchmarks"
    source: "§4.2, Fig. 4 and Appendix B Table 5"
    tags: [evalenv.software-benchmark, protocol.offline-evaluation, agent.tool-use, family.vlm, evalcoverage.multi-domain-evaluation, metric.task-score]
figures:
  - image: /paper/p/2612.16356/images/unified-rua-action-interface.webp
    alt:
      en: "Twenty-five parallel queries feed a masked language head, and four Legendre coefficients reconstruct each coordinate of a motion."
      ko: "25개 parallel query가 마스킹된 language head를 거치고, 좌표마다 Legendre coefficient 네 개로 움직임을 복원하는 구조."
    caption:
      en: "Follow the first four queries through the grid of 256 values. Their outputs weight four curves whose sum gives the x displacement over the chunk. Query 25 selects a gripper transition."
      ko: "첫 네 query를 따라가면 256개 격자값으로부터 얻은 네 계수가 서로 다른 곡선의 가중치가 된다. 이를 더한 것이 한 chunk 동안의 x 변위다. 25번째 query는 gripper의 전환을 고른다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/html/2612.16356v1#S3.F2
  - image: /paper/p/2612.16356/images/unified-rua-sensor-dialogue.webp
    alt:
      en: "A shared image leads to a bowl on the stove at 24 °C or on the plate at 185 °C. A second task puts dressing in a basket after a reply."
      ko: "같은 영상에서 24 °C면 그릇을 레인지에, 185 °C면 접시에 놓는다. 오른쪽 과제에서는 답변 후 드레싱 병을 바구니에 넣는다."
    caption:
      en: "The leftmost image belongs to both temperature conditions. Only the tool return resolves the destination. The separate dressing-bottle trial on the right also requires a visible reply before motion."
      ko: "맨 왼쪽 영상은 두 온도 조건이 공유한다. 그릇의 목적지를 결정하는 정보는 tool 응답에 있다. 오른쪽 드레싱 병 과제에도 팔을 움직이기 전 사용자에게 답하는 조건이 있다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/html/2612.16356v1#S4.F5
  - image: /paper/p/2612.16356/images/unified-rua-routing.webp
    alt:
      en: "Four successive turns show direct motion, deliberation, and resumed motion above a diagram of first-token routing and prefix-cache reuse."
      ko: "네 번의 turn에 걸친 직접 제어·숙고·제어 재개와, 그 아래 첫 token의 경로 선택 및 prefix cache 재사용을 나타낸 그림."
    caption:
      en: "The upper strip marks the turn that needs another decision. In the lower branch a tool can update the cached context before the same model returns a trajectory or finishes with a text reply."
      ko: "위쪽은 어느 turn에서 새 판단이 필요해졌는지 보인다. 아래의 숙고 경로에서는 tool 결과를 cache에 덧붙인 뒤 같은 모델이 trajectory를 내거나 텍스트 답변으로 끝낼 수 있다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/html/2612.16356v1#S3.F3
---

## At a Glance

- **Problem.** A robot agent that writes a skill call or spells out a target pose can spend seconds deciding its next move. During that interval the object may already have slipped.
- **Contribution.** Unified-RUA adapts RoboBrain2.5-4B so that the same model can answer a question, call a tool, and produce a short continuous trajectory from RGB views and robot state.
- **Novelty.** The first token chooses between moving and deliberating. On the motion branch, 25 queries per arm read trajectory coefficients and a gripper transition in one pass through the frozen language head.
- **Evidence.** In seven unseen simulated scenes, Unified-RUA confirmed the request and completed placement within 15 seconds in 36 of 42 trials. FAST-RUA-27B completed all 42 given unrestricted time.
- **Limitation.** The manipulation results come from simulation. The reported 204.2 ms is the average time to generate a chunk containing eight commands for a 20 Hz controller.

{% assign interface = page.figures[0] %}{% include paper-figure.html figure=interface lang="en" %}

## Mechanism

A bowl sits next to a stove and a plate. The instruction assigns it to the stove if the stove is cooler than 60 °C and to the plate otherwise. The authors give the robot the same initial RGB images in both conditions. A capable visual recognizer can locate all three objects and still lack the fact that decides the task. Unified-RUA has two ways to spend its next turn. It can generate a movement immediately, or it can obtain information and use the answer when generating that movement. The bowl task shows why a robot needs both. [§4.3 and Fig. 5][thermal]

### From a temperature reading to the bowl’s destination

At the start of a turn the model reads the RGB views, the user prompt, the robot’s proprioception and a compact record of its current subgoals. The transformer caches this prefix. In the example it chooses the deliberation token and generates a call to `query_sensor("stove")`. The environment runs that tool and returns the simulated temperature. The result is appended to the same cache, so the destination decision has access to both the original scene and the new fact. With the same opening images, a reading of 24 °C sends the bowl to the stove, while a reading of 185 °C sends it to the plate. [Algorithm 1][loop] · [Fig. 5][thermal]

The model gives the user a visible reply naming the destination and then emits the action marker `<|box_start|>`. That marker starts the trajectory calculation. The executor receives a short arm-and-gripper trajectory. At the next control turn the model reads the current observation along with the carried subgoal record. The evaluator requires a sensor query without repeated polling, a reply consistent with the reading, and a bowl resting stably on the designated surface. A correct sentence followed by an unsuccessful placement therefore loses the trial. In the separate dressing-bottle scene, the agent must first confirm the user’s request, then grasp the bottle among five distractors and put it in the woven basket. [§4.3][unseen] · [Appendix C][scenes]

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="en" %}

### How a language head represents eight commands

The motion target for one arm is defined relative to its **tool center point (TCP)** at the start of the chunk. The training pipeline takes a 0.40-second window, expresses translation and rotation relative to that frame, and projects each of six coordinates onto four Legendre polynomials. For the x coordinate, the four coefficients describe how displacement changes over that whole interval. The same construction for y, z and three rotation-vector coordinates gives 24 continuous targets. Slot 25 represents the gripper. Its 256 classes encode 16 possible initial states crossed with 16 possible final states. Two arms get 50 slots evaluated together. [§3.1 and Eqs. 1–3][output] · [Appendix B][training]

When the model reaches the action marker, it appends the fixed query positions and evaluates them in one cached forward pass. Each query sees the same frozen output vocabulary through a mask. At motion positions, only 256 reserved tokens contribute to the softmax. For a continuous slot those tokens stand for evenly spaced values from −1 to +1. During training, a target between two adjacent grid values assigns weight to both, with greater weight on the nearer value. At inference the probability-weighted mean can fall between grid points. After applying the fixed physical scale, the four coefficients per coordinate reconstruct a continuous curve that can be sampled at the controller’s clock. The gripper uses the highest-probability transition class. During text and tool generation the complementary mask excludes the 256 reserved tokens. [Fig. 2 and §3.1][interface] · [Appendix B][training]

### When another observation changes the plan

A straightforward design would start a reasoning block on every turn and let the model close it immediately whenever the arm can keep moving. That gives the closing token an advantage under greedy decoding. In the paper’s example, suppose a context gives deliberation 90% probability and ten opening words share it equally. Each word gets 9%, while the single token that closes the block gets 10%. The model would close the block. Unified-RUA places the motion marker and the deliberation marker in competition at the first token, before the choice of words splits the probability. Ordinary motion can begin immediately. At a subgoal boundary the model can instead describe what it sees, update the record through a tool, and generate a corrected trajectory. A question can also end with a text reply and no trajectory. [Proposition 3.2 and Algorithm 1][routing]

{% assign routing = page.figures[2] %}{% include paper-figure.html figure=routing lang="en" %}

The authors construct training examples for these choices from offline demonstrations. Gripper transitions, lifts and handovers identify phase boundaries. Interior frames teach the direct-motion marker. Frames around a transition teach a short observation, a subgoal update and the recorded motion. Successful demonstrations seldom contain a false record of success, so the authors deliberately pair some pre-grasp frames with a subgoal record that already marks the grasp complete. Training then rewards reopening the step and following the demonstrated approach. For sensor use, two demonstrations move the same object to different destinations. Each gets the synthetic tool return consistent with its destination and a matching reply before the motion target. [Appendix B, data synthesis][training]

Robot trajectories account for 83.5% of the training mixture, visual question answering (VQA) for 11.5%, and general tool schemas for 5%. Six real-robot Open X-Embodiment datasets contribute demonstrations. The authors combine masked text cross-entropy with mean action-slot cross-entropy at equal weight, train LoRA adapters for 20,000 base steps and 1,200 subgoal-alignment steps, and merge them for deployment. The tied embeddings and language head stay fixed. On multi-view deliberative training turns, the direct attention path from the global view and prompt to the action queries is blocked with probability one half. The wrist view remains accessible, and the reasoning tokens can supply the missing task intent. Full visual access is restored at inference. [§4.1][setup] · [Appendix A.3][mask] · [Appendix B][training]

## Evidence

### What fits inside the fifteen-second deadline?

The authors paired the open-weight agents on the same 62 MuJoCo tabletop episodes on one RTX PRO 6000 at batch size one. Twenty episodes tested thermal branching. The other 42 covered seven recombined scenes with six seeds each. For these, success required a visible confirmation free of reserved action tokens before motion, followed by stable placement of the requested object. One protocol paused the simulator during computation. The timed protocol counted policy inference and external tool waits against 300 steps at 20 Hz. The two columns below apply those rules to the same dialogue-and-placement suite. [Table 2][timing] · [Appendix B][training] · [Appendix C][scenes]

| Agent in dialogue and placement | No time limit | Within 15 s | Median episode time |
| --- | ---: | ---: | ---: |
| CaPtain-4B | 81.0% | 0.0% | 93.9 s |
| FAST-RUA-4B | 78.6% | 23.8% | 16.4 s |
| FAST-RUA-27B | 100.0% | 0.0% | 44.4 s |
| PEAR-27B | 40.5% | 0.0% | 542.1 s |
| Unified-RUA-4B | 90.5% | 85.7% | 10.2 s |

FAST-RUA-27B completed all 42 dialogue episodes with the simulator paused for computation and none of the 42 within 15 seconds. Unified-RUA completed 38 without the time limit and 36 within it. The difference depends on the clock and on the visual problem. For the macaroni box rotated 90 degrees, FAST-RUA-27B’s RGB-D and 3D service helped it achieve six of six placements in the unrestricted protocol. Unified-RUA’s RGB-based perception achieved four of six. On the temperature task, access to depth could not resolve the hidden condition. Both FAST-RUA sizes omitted the required sensor query in all 20 trials. Unified-RUA queried in all 20 and achieved joint success in nine of ten cool trials and eight of ten hot trials. All 17 successes fit inside the deadline. [§4.3][unseen] · [Table 6][scenes]

### Four measurements with different denominators

On single-arm LIBERO, Unified-RUA reports 95.4% success across 2,000 simulated episodes in four suites. The reported suite scores are 97.8% for Spatial, 97.4% for Object, 94.8% for Goal and 91.6% for LIBERO-10. Table 1 lists 88.8% for FAST-RUA-27B. Appendix B describes a narrower paired timing run on open-weight agents using the first canonical seed for each of 40 LIBERO tasks. Unified-RUA’s full-episode mean of 204.2 ms per chunk includes deliberation and subgoal updates. The median for the 88.3% of chunks spent in smooth motion is 95.0 ms. The simulated controller consumes eight commands spaced 50 ms apart over 400 ms. These timings describe the computation needed to supply one chunk. They leave open the end-to-end delay from a new image to each individual motor command. [Table 1][main] · [§4.2][results] · [Timing protocol][training]

A routing ablation shows where spending more time helped. Direct-only control averaged 94.2 ms per chunk and scored 94.8% on LIBERO. Enabling the first-token switch raised ordinary success by 0.6 percentage points. In a separate 40-trial test the authors injected a stale subgoal record mid-episode. With routing, the model initiated a correction in all 40 trials and successfully corrected 38. Direct-only control corrected zero. A second ablation fixed the 25-query budget and changed the trajectory basis. Switching from DCT-II to Legendre reduced initial-step error from 0.90 to 0.43 mm and all-step mean absolute error from 0.96 to 0.71 mm. Those millimetre errors measure trajectory reconstruction. [Tables 3–4, PDF p. 8][ablations]

For bimanual RoboTwin 2.0 the authors evaluate 2,000 trajectory windows across 50 tasks and five dual-arm bodies. They report 6.71 mm TCP mean absolute error, 1.80° rotation error and 98.7% gripper accuracy. A separate test records 100 successful stage rollbacks in 100 injected-anomaly trials. General language and tool capability has another denominator. Across seven benchmarks with 4,933 items, the mask produced zero reserved action tokens in text. Unseen tool-schema accuracy rose from 28/30 to 29/30 over the untouched VLM. On Where2Place the score fell from 74/100 to 66/100. The mask can exclude a set of symbols exactly while the quality of an ordinary answer still varies by task. [§4.2][results] · [Table 5][general]

## Further Analysis

The sensor task rewards a specific use of computation. The agent has to acquire a fact unavailable in the image, commit to a destination in its reply, and use the same fact to move the bowl. The rotated-box result identifies a separate geometric challenge even after the destination is known. [Fig. 5][thermal] · [Table 6][scenes]

**Proposed check.** On a physical arm, repeat the paired destination task while timestamping camera exposure, tool return and the first applied command for each new chunk. Comparing those intervals on direct and deliberative turns would show which decisions can change the motion before the eight-command buffer runs out. [Timing protocol][setup]

### Related Papers

- [What FAR-1 tests about perception and spatial reasoning](/paper/p/2612.06623/)
- [How e2RUA pairs visual questions with actions in the same scene](/paper/p/2612.10501/)
- [How Fast-RUA shortens the time to a robot tool call](/paper/p/2612.06021/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇 agent가 외부 skill 호출을 작성하거나 목표 자세를 한 token씩 출력하면 다음 동작을 정하는 데 수 초가 든다. 그사이 물체가 미끄러져도 이전 명령이 계속될 수 있다.
- **기여.** Unified-RUA는 RoboBrain2.5-4B를 학습해 한 모델이 질문에 답하고, tool을 호출하고, RGB 영상과 로봇 상태에서 짧은 연속 trajectory를 생성하게 했다.
- **Novelty.** 첫 token이 바로 움직일지 한 번 더 판단할지 정한다. 움직임을 택하면 팔당 25개 query가 frozen language head를 한 번 통과해 trajectory coefficient와 gripper 전환을 읽는다.
- **검증.** 처음 보는 시뮬레이션 장면 일곱 곳에서 확인 답변과 물체 배치를 모두 15초 안에 끝낸 횟수는 42회 중 36회였다. FAST-RUA-27B는 시간 제한을 풀면 42회를 전부 완료했다.
- **한계.** 조작 평가는 시뮬레이션에서 이루어졌다. 평균 204.2 ms는 20 Hz controller가 실행할 여덟 스텝의 명령을 담은 chunk 하나를 계산한 시간이다.

{% assign interface = page.figures[0] %}{% include paper-figure.html figure=interface lang="ko" %}

## 작동 원리

그릇 옆에 레인지와 접시가 있다. 지시를 따르면 레인지가 60 °C보다 차가울 때는 그 위에 그릇을 놓고, 온도가 그 이상이면 접시에 놓아야 한다. 저자들은 두 조건에서 처음 보이는 RGB 영상을 똑같이 만들었다. 시각 모델이 물체 세 개를 정확히 찾아내더라도 영상을 보는 것만으로는 목적지가 정해지지 않는다. 이때 Unified-RUA는 현재 관측으로 바로 움직이거나, 다음 동작을 결정할 정보를 먼저 요청할 수 있다. 어느 경로를 택하느냐에 따라 같은 배치에서 시작한 팔이 서로 다른 곳으로 향한다. [§4.3 및 Fig. 5][thermal]

### 온도 한 번을 조회한 뒤 그릇이 움직이기까지

한 turn이 시작되면 모델이 RGB 영상, 사용자 지시, 로봇 자체의 자세·gripper 상태를 나타내는 proprioception, 현재 subgoal의 진행 기록을 읽는다. Transformer는 이 입력을 처리해 prefix의 key와 value를 cache에 저장한다. 그림 속 모델은 정보를 더 확인하는 token을 고른 뒤 `query_sensor("stove")`를 호출한다. 환경이 tool을 실행해 시뮬레이션의 온도를 반환한다. 모델은 방금 얻은 값을 같은 cache에 덧붙여 처음 본 물체 배치와 함께 읽는다. 처음 영상이 같아도 24 °C라는 응답을 받으면 그릇을 레인지 위에 놓고, 185 °C라는 응답을 받으면 접시 위에 놓는다. [Algorithm 1][loop] · [Fig. 5][thermal]

모델은 어느 쪽에 놓을지 사용자가 볼 수 있는 문장으로 답하고 `<|box_start|>`를 출력한다. 이 표시가 나오는 순간 팔의 이동과 gripper 전환을 정하는 trajectory 계산이 시작된다. Executor가 짧은 구간의 명령을 받고, 다음 제어 turn이 오면 모델은 갱신된 관측과 앞서 넘긴 subgoal 기록을 읽는다. 과제 채점에는 센서를 중복 조회하는 반복에 빠지지 않고 호출했는지, 답변의 목적지가 온도와 일치하는지, 그릇이 그 표면에 안정적으로 놓였는지가 모두 들어간다. 올바른 접시를 말한 뒤 그릇을 떨어뜨리면 실패다. 그림 오른쪽의 별도 장면에서도 사용자에게 먼저 요청을 확인해 주어야 한다. 이어서 다섯 개의 방해 물체 사이에서 드레싱 병을 집어 바구니 안에 놓아야 성공한다. [§4.3][unseen] · [Appendix C][scenes]

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="ko" %}

### Language head로 여덟 스텝의 명령을 만드는 방법

팔 하나의 목표는 chunk가 시작되는 순간의 **tool center point(TCP)**, 즉 도구 중심점을 원점으로 하는 좌표계에 표현한다. 학습할 때 demonstration에서 0.40초 길이의 구간을 자르고 시작 자세에 대한 translation과 rotation을 구한다. 이어서 세 병진 성분과 회전 벡터의 세 성분을 각각 네 개의 Legendre polynomial로 근사한다. 예를 들어 x에 배정된 네 계수는 0.40초 동안 x 변위가 어떤 곡선을 따라 바뀌는지를 함께 나타낸다. 여섯 성분을 합하면 연속값 24개가 된다. 25번째 slot은 gripper의 시작 상태 16개와 끝 상태 16개를 조합한 256가지 전환 중 하나를 뜻한다. 양팔은 각 팔에 한 묶음을 배정해 50개 slot을 한 번에 처리한다. [§3.1 및 식 1–3][output] · [Appendix B][training]

Action 표시 뒤에는 위치가 고정된 query들이 붙는다. 이들을 같은 forward pass로 계산하고, pretrained VLM에서 가중치를 고정한 출력층으로 값을 읽는다. 동작 위치에서는 미리 확보한 256개 token만 softmax에 들어간다. 연속값을 담당하는 각 slot에서 이 token들은 −1에서 +1까지 균등하게 놓인 격자점에 대응한다. 학습할 계수가 두 격자점 사이에 있으면 가까운 점에 더 큰 가중치가 가도록 target 확률을 두 점에 나눠 준다. Inference 때 각 격자값을 예측 확률로 가중평균하면 격자 사이의 값도 복원된다. 정해진 물리 단위 scale을 적용하고 좌표별 네 계수를 합성하면 원하는 시점의 변위와 회전을 얻는다. Gripper는 확률이 가장 높은 전환 class를 택한다. 문장이나 tool 호출을 쓸 때는 반대쪽 mask를 걸어 이 256개의 action token이 답변에 들어갈 경로를 닫는다. [Fig. 2 및 §3.1][interface] · [Appendix B][training]

### 다시 판단할 시점을 첫 token에서 정하는 이유

모든 turn을 숙고 블록으로 시작하고 계속 움직여도 될 때만 블록을 바로 닫게 만들 수 있다. 그런데 매번 확률이 가장 큰 token을 고르는 greedy decoding에서는 닫기 token에 표가 몰린다. 논문 예시처럼 추가 판단이 필요할 총확률이 90%이고 판단을 시작하는 말이 열 개라서 그 확률을 똑같이 나눈다고 하자. 첫 단어 하나가 받는 확률은 9%다. 블록을 즉시 끝내는 token은 하나라서 나머지 10%를 혼자 차지한다. 이러면 모델은 확인할 일이 많은 상황에도 블록을 닫는다. Unified-RUA는 단어를 고르기 앞서 바로 움직이는 표시와 숙고를 시작하는 표시를 첫 token에서 경쟁시킨다. 순조로운 접근에서는 문장을 생략하고 움직임으로 넘어간다. 관측이 기존 기록과 어긋나면 짧게 상황을 서술하고 tool로 subgoal을 갱신한 뒤 다음 trajectory를 만든다. 일반 질문이면 텍스트 답변에서 turn을 끝낼 수도 있다. [Proposition 3.2 및 Algorithm 1][routing]

{% assign routing = page.figures[2] %}{% include paper-figure.html figure=routing lang="ko" %}

학습에서는 offline demonstration을 살펴 gripper가 닫히거나, 물체가 들리거나, 다른 팔로 건네는 시점을 단계 경계로 잡는다. 한 단계의 중간 frame에는 즉시 움직이라고 감독한다. 경계 부근의 frame에는 관측에 대한 짧은 서술과 subgoal 갱신 뒤 실제로 기록한 동작을 연결한다. 성공한 demonstration에는 파지를 완료했다고 잘못 기록한 사례가 드물다. 저자들은 아직 gripper가 열려서 물체에 접근 중인 영상에 이미 파지를 마쳤다는 기록을 일부러 붙였다. 이때 학습 목표는 파지 단계를 다시 열고 해당 frame에 기록된 접근 동작을 내는 것이다. 센서 응답에 따른 분기도 비슷하게 만든다. 같은 물체를 다른 목적지로 보낸 두 demonstration에 각 목적지와 일치하는 가상의 tool 응답·확인 문장을 붙이고, 실제 이동을 다음 target으로 둔다. [Appendix B의 데이터 합성 절차][training]

학습 자료의 83.5%는 로봇 trajectory, 11.5%는 visual question answering(VQA), 5%는 일반 tool schema다. 실제 로봇에서 수집한 Open X-Embodiment의 여섯 데이터셋도 demonstration을 제공한다. Loss는 언어·tool 위치에서의 masked cross-entropy와 action slot별 cross-entropy의 평균을 같은 가중치로 더한다. 기본 학습 20,000스텝과 subgoal을 맞추는 추가 1,200스텝 동안 LoRA adapter를 학습해 배포 시 backbone에 합친다. 입력 embedding과 가중치를 공유하는 language head는 고정한다. 또 여러 시점 영상을 보며 숙고하는 학습 turn에서는 50%의 확률로 전체 장면과 지시가 action query에 직접 전달되는 attention 경로를 막는다. 손목 영상으로 가까운 형상을 읽고 reasoning token에서 전역적인 목적을 얻도록 하는 장치다. Inference에서는 전체 장면을 다시 볼 수 있다. [§4.1][setup] · [Appendix A.3][mask] · [Appendix B][training]

## 검증 결과

### 15초의 마감 시간을 걸면 어느 과제를 끝낼 수 있는가

저자들은 공개 가중치를 쓸 수 있는 agent들을 동일한 MuJoCo 탁상 장면 62회, RTX PRO 6000 한 장, batch size 1 조건에서 비교했다. 20회는 온도에 따라 목적지를 바꾸는 과제다. 나머지 42회는 새로 조합한 장면 일곱 곳을 각각 여섯 seed로 반복했다. 이 42회에서는 action token이 섞이지 않은 확인 문장을 사용자에게 먼저 보내고 요청받은 물체를 안정적으로 놓아야 성공한다. 시간 무제한 조건은 계산 중 시뮬레이터를 멈춰 준다. 시간 제한 조건은 policy inference와 외부 tool 대기까지 20 Hz의 300스텝, 즉 15초에 포함한다. 아래 표는 같은 42회를 두 기준으로 채점한 결과다. [Table 2][timing] · [Appendix B][training] · [Appendix C][scenes]

| 대화 후 물체를 옮긴 agent | 시간 무제한 | 15초 이내 | Episode 소요 시간 중앙값 |
| --- | ---: | ---: | ---: |
| CaPtain-4B | 81.0% | 0.0% | 93.9초 |
| FAST-RUA-4B | 78.6% | 23.8% | 16.4초 |
| FAST-RUA-27B | 100.0% | 0.0% | 44.4초 |
| PEAR-27B | 40.5% | 0.0% | 542.1초 |
| Unified-RUA-4B | 90.5% | 85.7% | 10.2초 |

계산 중 시뮬레이터를 멈춰 주면 FAST-RUA-27B는 대화가 포함된 42개 episode를 모두 완료했고, 15초 이내에 완료한 episode는 0개였다. Unified-RUA의 성공 횟수는 각각 38회와 36회였다. 결과는 어떤 물체를 집어야 하는지에 따라서도 달라진다. 포장 상자를 90도 돌려 놓은 마카로니 과제에서는 시간 제한을 풀었을 때 RGB-D와 3D 서비스를 쓴 FAST-RUA-27B가 6회 모두 성공했다. RGB로 형상을 본 Unified-RUA의 성공은 4회였다. 반대로 레인지 온도는 깊이 영상으로도 알 수 없다. 두 크기의 FAST-RUA는 온도 과제 20회에서 필수 센서 호출을 한 번도 하지 않았다. Unified-RUA는 20회 모두 조회했고, 올바른 답변과 안정적인 배치까지 마친 횟수는 차가운 조건 10회 중 9회, 뜨거운 조건 10회 중 8회였다. 성공한 17회는 전부 15초 안에 끝났다. [§4.3][unseen] · [Table 6][scenes]

### Episode, chunk, trajectory window가 각각 측정한 것

단팔 LIBERO에서는 네 suite의 시뮬레이션 episode 2,000회에 대해 95.4%의 성공률을 보고했다. Spatial 97.8%, Object 97.4%, Goal 94.8%, LIBERO-10 91.6%다. Table 1의 FAST-RUA-27B 성공률은 88.8%다. 시간 측정의 대상은 더 좁다. Appendix B의 동일 GPU 재측정은 공개 모델들을 LIBERO 40개 과제의 첫 canonical seed에 짝지어 실행했다. Unified-RUA가 episode 전체에서 chunk 하나를 계산하는 데 쓴 평균 204.2 ms에는 숙고와 subgoal 갱신도 들어간다. 전체의 88.3%를 차지한 순조로운 동작 구간만 보면 한 chunk 계산 시간의 중앙값은 95.0 ms다. 시뮬레이션의 controller는 400 ms에 걸쳐 50 ms 간격으로 여덟 개 명령을 실행한다. 따라서 204.2 ms에서 알 수 있는 것은 여덟 스텝 분량을 만드는 계산 비용이다. 새 영상이 실제 모터 명령에 반영될 때까지 걸리는 시간은 관측과 구동 시점의 별도 계측이 필요하다. [Table 1][main] · [§4.2][results] · [Appendix B의 시간 측정 조건][training]

첫 token의 경로 선택을 끄면 평균 계산 시간은 chunk당 94.2 ms이고 일반 LIBERO 성공률은 94.8%다. 경로 선택을 켰을 때의 개선 폭은 0.6%p다. 차이가 커지는 곳은 중간에 이미 끝난 것으로 잘못 표시한 subgoal을 주입한 40회 실험이다. 경로 선택을 켠 모델은 40회 모두 수정을 시작해 38회 복구했다. 바로 동작을 내는 모델은 한 번도 복구하지 못했다. 별도 ablation에서는 action query를 25개로 고정하고 trajectory를 표현하는 basis만 바꿨다. DCT-II를 Legendre로 바꾸면 chunk의 첫 스텝에서 오차가 0.90 mm에서 0.43 mm로, 전 스텝의 mean absolute error가 0.96 mm에서 0.71 mm로 줄었다. 이 수치는 짧은 동작 구간의 형상을 얼마나 정확히 복원했는지를 나타낸다. [Tables 3–4, PDF p. 8][ablations]

양팔 RoboTwin 2.0에서는 다섯 가지 양팔 구성과 50개 과제에서 trajectory window 2,000개를 평가했다. TCP 위치의 mean absolute error는 6.71 mm, 회전 오차는 1.80°, gripper 정확도는 98.7%였다. 진행 단계에 오류를 넣은 별도 시험 100회에서는 100회 모두 이전 단계로 되돌렸다. 언어 및 tool 평가는 일곱 benchmark의 4,933개 문항으로 측정했다. Mask를 쓴 모델의 텍스트에 예약된 action token이 나온 횟수는 0이다. 처음 보는 schema의 tool을 고르는 문제에서는 원래 VLM의 30개 중 28개 정답이 29개로 늘었다. 반면 Where2Place에서는 100개 중 74개에서 66개로 줄었다. 특정 token을 차단하는 설계가 정확히 작동해도 일반적인 질문의 정답률은 과제별로 오르거나 내릴 수 있다. [§4.2][results] · [Table 5][general]

## 추가 분석

온도 실험에서 숙고를 쓸 이유는 영상에 없는 사실을 한 번 조회한 뒤, 사용자에게 밝히는 목적지와 팔의 움직임이 그 사실을 함께 따르게 하는 데 있다. 마카로니 상자를 돌려 놓은 실험은 목적지가 결정된 후에도 파지 형상을 파악하는 문제가 별도로 남는다는 것을 보여준다. [Fig. 5][thermal] · [Table 6][scenes]

**확인 제안.** 실물 팔에서 같은 목적지 분기 과제를 반복하면서 카메라 노출 시각, 센서 응답 시각, 새 chunk의 첫 명령이 구동기에 들어간 시각을 기록할 수 있다. 바로 움직인 turn과 숙고한 turn의 간격을 비교하면 버퍼의 여덟 명령을 다 쓰기 전에 어떤 판단이 동작을 바꿀 수 있는지 확인할 수 있다. [시간 측정 조건][setup]

[output]: https://arxiv.org/html/2612.16356v1#S3.SS1
[interface]: https://arxiv.org/html/2612.16356v1#S3.F2
[loop]: https://arxiv.org/html/2612.16356v1#alg1
[routing]: https://arxiv.org/html/2612.16356v1#S3.SS2
[setup]: https://arxiv.org/html/2612.16356v1#S4.SS1
[results]: https://arxiv.org/html/2612.16356v1#S4.SS2
[main]: https://arxiv.org/html/2612.16356v1#S4.T1
[thermal]: https://arxiv.org/html/2612.16356v1#S4.F5
[unseen]: https://arxiv.org/html/2612.16356v1#S4.SS3
[timing]: https://arxiv.org/html/2612.16356v1#S4.T2
[ablations]: https://arxiv.org/pdf/2612.16356v1#page=8
[mask]: https://arxiv.org/html/2612.16356v1#A1.SS3
[training]: https://arxiv.org/html/2612.16356v1#A2
[general]: https://arxiv.org/html/2612.16356v1#A2.T5
[scenes]: https://arxiv.org/html/2612.16356v1#A3.T6

### 관련 논문

- [FAR-1이 시각 인식과 공간 추론을 평가한 조건](/paper/p/2612.06623/)
- [e2RUA가 같은 장면에서 시각 질문과 로봇 행동을 짝지은 이유](/paper/p/2612.10501/)
- [Fast-RUA가 로봇 도구를 호출하는 데 걸리는 시간을 줄이는 방법](/paper/p/2612.06021/)
