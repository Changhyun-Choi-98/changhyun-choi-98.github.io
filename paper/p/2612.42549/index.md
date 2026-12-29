---
layout: paper-brief
nav_exclude: true
section: paper
title: "Bringing π₀.₅ to 60 Hz: Real-Time Inference for Dynamic Dexterous Manipulation"
description: "At 60 Hz on a single RTX 5090, π₀.₅ took 9.64 ms per call and 35.35 ms from wrist image to command. Did doubling the action rate help the robot catch more throws?"
paper_id: "arxiv:2612.42549"
permalink: /paper/p/2612.42549/
comment_id: "paper-2612.42549"
date: 2026-12-29
published_on: 2026-12-26
language: en
comments: true
authors: ["Zhenchen Dong", "Qiuyou Lian", "Zaiyang Liu", "Yide Liu"]
affiliations: ["WUJI Technology"]
venue: "arXiv preprint (cs.RO) · WUJI Technology technical report"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42549v1
aliases: ["Bringing $π_{0.5}$ to 60 Hz: Real-Time Inference for Dynamic Dexterous Manipulation", "π0.5 at 60 Hz", "HybridFlow", "FlashRT", "Real-Time Chunking", "WUJI Hand 2", "Sandbag throw and catch"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42549v1
summary: "On one RTX 5090, π₀.₅ returned about 60 plans a second as two robotic hands tossed a sandbag. Each plan took a median 9.64 ms to request and receive, yet the first command using it came 35.35 ms after the left wrist camera took its image."
summary_ko: "모래주머니를 주고받는 두 손을 제어할 때 π₀.₅는 RTX 5090 한 장에서 초당 약 60개의 계획을 내놓았다. 요청부터 응답까지 중앙값은 9.64 ms였고, 왼쪽 손목 카메라의 촬영 시각부터 새 계획을 처음 반영한 명령이 나가기까지는 35.35 ms였다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, contribution.system, artifact.policy, artifact.controller, goal.inference-acceleration, goal.control-responsiveness]
featured_tags: [lineage.pi0-5-based, eefmodel.wuji-hand-2, execution.asynchronous-inference, acceleration.step-reduction, metric.latency]
conditions:
  - label: "Sandbag demonstrations · supervised fine-tuning with conditioning on committed actions"
    source: "Abstract, §§2.3, 3.2, 4.1 and 5.1, Table 4, pp. 1, 5, 8–11 and 15"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, trainstage.fine-tuning, learning.supervised-learning, learning.imitation-learning, traincoverage.single-task-training, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, collectionmethod.motion-capture, resourcerole.fine-tuning-source, dataunit.trajectory, alignment.time-synchronized, annotation.action-label, action.joint-position, execution.action-chunking, armcount.bimanual, eefmodel.wuji-hand-2]
  - label: "Three-view RTX 5090 benchmark · JAX and FlashRT BF16 over WebSocket with two sampling steps"
    source: "§§2.1 and 2.6, Tables 1 and 3, pp. 4, 6–7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, inference.multi-step, cameraview.multi-view, evalenv.software-benchmark, metric.latency]
  - label: "RTX 5090 benchmark · FP8 backbone, BF16 expert, client resizing and shared memory"
    source: "§§2.1–2.2 and 2.6, Tables 1–3, pp. 4–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, acceleration.quantization, acceleration.compilation, inference.multi-step, cameraview.multi-view, evalenv.software-benchmark, metric.latency]
  - label: "Earlier FP8 benchmark · move resizing and then change transport"
    source: "§§2.2 and 2.4, Table 2 and Fig. 2, pp. 4–5"
    tags: [methodrole.ablation, modelname.pi0-5, acceleration.quantization, evalenv.software-benchmark, probe.controlled-ablation, metric.latency]
  - label: "Ten-step flow matching · same inputs, GPU, FlashRT runtime and FP8/BF16 precision, 200 requests"
    source: "§§2.3 and 2.6, Table 3, pp. 5–7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, inference.sampling, inference.multi-step, acceleration.quantization, evalenv.software-benchmark, probe.matched-baseline, metric.latency]
  - label: "Two-step HybridFlow · 200 requests, shared measurement with Table 3 transport row"
    source: "§§2.3 and 2.6, Table 3 and dagger note, pp. 5–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, inference.sampling, inference.multi-step, acceleration.quantization, acceleration.step-reduction, evalenv.software-benchmark, probe.controlled-ablation, metric.latency]
  - label: "Offline throwing observations · full FP8 versus BF16 action roughness and precision check"
    source: "§§2.4 and 5.4, pp. 5 and 17"
    tags: [methodrole.ablation, modelname.pi0-5, acceleration.quantization, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, stage.offline-assessment]
  - label: "Robot timing · segmented Python/FlashRT deployment, timer starts before shared-memory input copy"
    source: "§2.6, Table 3, p. 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, inference.multi-step, acceleration.step-reduction, acceleration.quantization, acceleration.compilation, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, cameraview.multi-view, metric.latency]
  - label: "Robot timing · Rust client, full CUDA Graph per prefix length, 43,011 requests and 43,009 paired plans"
    source: "§§2.5–3.3, 4.1, 5.2 and 5.4, Tables 3, 4 and 6, Figs. 4 and 10, pp. 5–11, 15–18"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, backbone.transformer, mechanism.flow-matching, inference.multi-step, inference.sampling, acceleration.step-reduction, acceleration.quantization, acceleration.compilation, acceleration.caching, agent.replanning, action.joint-position, execution.action-chunking, execution.closed-loop, execution.asynchronous-inference, execution.temporal-ensembling, execution.receding-horizon, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, cameraview.multi-view, modality.language, alignment.time-synchronized, protocol.closed-loop-rollout, metric.latency, metric.policy-frequency, metric.throughput]
    sensors:
      - [cameraview.head-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Real arm · vendor inverse kinematics and default joint impedance, three 60 s IMU trials"
    source: "§§4.1–4.2, Fig. 7, pp. 10–12"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, control.impedance-control, role.controller, metric.latency]
    sensors:
      - [modality.imu, origin.measured, use.reference-measurement]
      - [modality.imu, origin.measured, use.reference-measurement]
  - label: "Real arm · operator hand and robot flange IMUs, three 60 s trials with velocity feedforward"
    source: "§§4.1–4.4, Figs. 7–8, pp. 10–14"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, role.controller, control.position-control, execution.event-triggered-control, collectionmethod.teleoperation, alignment.time-synchronized, metric.latency]
    sensors:
      - [modality.imu, origin.measured, use.reference-measurement]
      - [modality.imu, origin.measured, use.reference-measurement]
  - label: "Real arm · default controller on a 150 mm circle at 0.25 Hz"
    source: "§4.3, Fig. 9, p. 13"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, role.controller, control.impedance-control, metric.pose-error]
  - label: "Real arm · 150 mm circle at 0.25 Hz and further gain tuning, 2,400 command timestamps"
    source: "§4.3, Fig. 9, p. 13"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, role.controller, control.position-control, metric.pose-error]
  - label: "Earlier sandbag evaluation · 32 continuous runs with the deployed policy, 23,414 throws"
    source: "§§4.1 and 5.1, Fig. 1 and Table 4, pp. 2, 11 and 15"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, mechanism.flow-matching, evalenv.real-robot, evalcoverage.single-task-evaluation, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, task.grasping, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, scenario.tabletop, cameraview.multi-view, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Historical 30 Hz model · 105 throws over 14 short runs"
    source: "§5.1, p. 15, before Table 5"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate, metric.policy-frequency]
  - label: "Sandbag rate study · 60 Hz demonstrations, separate 60 Hz and 30 Hz execution windows"
    source: "§5.1, Table 5 rows 1–2, p. 15"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.policy-frequency]
  - label: "Sandbag rate study · same demonstrations sampled at 30 Hz, 30 Hz execution"
    source: "§5.1, Table 5 row 3, p. 15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.policy-frequency]
  - label: "Peak speed · average 24 chunks, 314 throws over 18 segments"
    source: "§5.3, Fig. 11, pp. 16–17"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, execution.action-chunking, execution.temporal-ensembling, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Peak speed · tracking MPC, 316 throws over seven segments"
    source: "§5.3, Fig. 11, pp. 16–17"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, role.controller, control.mpc, evalenv.real-robot, armcount.bimanual, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.42549/images/fig1-sandbag-round-trip.png
    alt:
      en: "Six head camera frames show a blue sandbag crossing between the two WUJI hands and coming back."
      ko: "머리 카메라가 촬영한 여섯 장면에서 파란 모래주머니가 두 WUJI Hand 2 사이를 왕복한다."
    caption:
      en: "Read each row from left to right. The bag crosses in about 0.2 s on the outward throw and about 0.3 s on the return. Both rows use the first release as time zero."
      ko: "각 행을 왼쪽부터 읽으면 처음 던졌을 때 약 0.2초, 되던질 때 약 0.3초 만에 주머니가 건너간다. 두 행 모두 처음 손을 떠난 순간을 0초로 잡았다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.42549v1#page=2
  - image: /paper/p/2612.42549/images/fig4-committed-prefix.png
    alt:
      en: "Joint position versus action step, with a fixed two-step prefix, a new trajectory and a previous trajectory."
      ko: "Action step별 관절 위치와 두 step을 고정한 prefix, 새 trajectory와 이전 trajectory가 함께 보인다."
    caption:
      en: "The request leaves at T + 22.37 ms and the reply arrives at T + 32.01 ms. Follow the filled dots through the two fixed steps to the open circles where the new trajectory can depart from the old one."
      ko: "T + 22.37 ms에 요청을 보내 T + 32.01 ms에 응답이 온다. 이미 확정한 두 step 이후 빈 원으로 표시한 새 계획이 이전 계획의 점선에서 멀어지는 과정을 볼 수 있다."
    locator: "Fig. 4 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.42549v1#page=9
  - image: /paper/p/2612.42549/images/fig5-missed-ticks.png
    alt:
      en: "Three illustrative schedules show which action supplies the newest target at each tick after zero, one or two 18 ms requests."
      ko: "18 ms 걸린 요청이 0개, 1개, 2개일 때 매 제어 시점에 선택하는 최신 action을 그린 세 가지 예시다."
    caption:
      en: "In row (c) the third hatched block belongs to F4, a 14 ms call. The label under each tick shows the newest action before averaging. These times are hypothetical."
      ko: "예시 (c)의 세 번째 빗금은 14 ms 걸린 F4가 목표 시각을 넘긴 구간이다. 각 시점 아래에는 평균을 내기 전 가장 최신인 action을 표시했다. 그림에 쓴 시간은 설명을 위한 가정이다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.42549v1#page=9
  - image: /paper/p/2612.42549/images/fig10-latency-budget.png
    alt:
      en: "The path from the left wrist image to command publication, with separate boxes for controller and joint response."
      ko: "왼쪽 손목 영상의 촬영 시각부터 명령 발행까지와 별도로 계측한 controller 및 관절 응답 구간."
    caption:
      en: "The 9.48 ms model time sits inside the 9.64 ms policy round trip. The upper bracket ends at the first published command. The boxes on the right come from separate measurements."
      ko: "9.64 ms의 policy 왕복 구간에 9.48 ms의 모델 연산이 포함된다. 위쪽 괄호는 첫 명령을 발행한 시점에 끝난다. 오른쪽 점선 상자는 별도 계측값이다."
    locator: "Fig. 10 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.42549v1#page=16
  - image: /paper/p/2612.42549/images/fig11-peak-retention.png
    alt:
      en: "Commanded versus planned peak upward speed for 314 throws with averaging and 316 with tracking MPC."
      ko: "평균을 쓴 투척 314회와 tracking MPC를 쓴 316회에서 계획과 실제 명령의 최대 상승 속도 비교."
    caption:
      en: "In (b) the dashed line at one means the command retained the planned peak. The shaded region counts throws losing over 10% of that peak. In (c) the largest reduction is on the left hand."
      ko: "(b)의 점선 1은 명령이 계획의 최대 속도를 보존한 경우다. 음영에는 최대 속도를 10% 넘게 잃은 투척이 모인다. (c)에서 이 비율이 가장 많이 줄어든 쪽은 왼손이다."
    locator: "Fig. 11 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.42549v1#page=17
---

## At a Glance

- **Problem.** The sandbag in the first throw crosses between hands in about 0.2 seconds. Even a fast policy can aim behind it if the robot starts a new trajectory at the instant the reply arrives.
- **Contribution.** WUJI Technology runs the vision-language-action policy π₀.₅ at about 60 plans per second on one RTX 5090, with a 120 Hz controller for the arms and hands.
- **Novelty.** Each plan starts at the time of the left wrist image. The policy holds the first few actions fixed while two sampling steps generate a continuation.
- **Evidence.** In a timed run, 43,010 of 43,011 requests returned within 16.7 ms. In an earlier evaluation, the robot caught 23,352 of 23,414 throws over 32 runs.
- **Limitation.** The authors fine-tuned π₀.₅ for this task alone. In a separate comparison, the policy trained on 60 Hz data caught almost the same fraction of throws at 30 and 60 Hz execution.

{% assign throws = page.figures[0] %}{% include paper-figure.html figure=throws lang="en" %}

## System Design

### Which part of a throw can still change?

At 0.1 seconds the bag is between the hands. By 0.2 seconds it has reached the other hand. In that tenth of a second a 60 Hz camera has six opportunities to see the flight. Take one image from that interval. How much of the receiving hand’s motion can still change by the time the policy finishes looking at it? [Fig. 1](https://arxiv.org/pdf/2612.42549v1#page=2)

Two 7-DoF Tianji Marvin M6S arms each carry a WUJI Hand 2 with 20 active joints. An Orbbec Gemini 335L looks down from the head. An Intel RealSense D405 rides on each wrist. All three cameras run at 60 fps. The report describes images and joint readings as feedback to the policy. The authors do not specify a tactile input. [Fig. 6 and Table 4](https://arxiv.org/pdf/2612.42549v1#page=11)

The robot client uses the left wrist image timestamp **T** as its reference. It selects the available head image, right wrist image and joint samples nearest to T on a shared clock. For a plan with 32 rows, row j belongs to the interval starting at **T + j/60 seconds**, counting from zero. Each row has 54 targets. The 14 arm targets are relative to the measured arm pose and the 40 finger targets are absolute joint positions. The entire **action chunk** covers about 0.53 seconds. The robot can draw on that reserve while requesting a fresh chunk every 16.7 ms. [§2.3](https://arxiv.org/pdf/2612.42549v1#page=5) · [§3.1](https://arxiv.org/pdf/2612.42549v1#page=8)

### Teaching the policy to continue a motion

During demonstration, wrist trackers set the target poses for the mounting plates at the ends of the arms, called flanges. Upper-arm trackers guide the elbows. Two gloves capture the fingers. Every tracker update triggers an inverse kinematics calculation to turn the desired motion into seven joint velocities per arm. The solver limits speed and acceleration and checks whether each joint can still brake before its limit. The controller feeds the requested velocity forward to drive the joints and uses proportional and derivative feedback to correct errors. A lag here would affect the throws the operator could demonstrate and the timing recorded in the action labels. [§4.1](https://arxiv.org/pdf/2612.42549v1#page=10) · [§§4.3–4.4](https://arxiv.org/pdf/2612.42549v1#page=13) · [Eq. 1](https://arxiv.org/pdf/2612.42549v1#page=14)

The authors fine-tune a pretrained π₀.₅ on these sandbag demonstrations with supervised learning. They give it the first few actions as a condition for predicting the continuation. At deployment this **committed prefix** consists of actions the robot has executed or scheduled since T. The sampler keeps those rows fixed. The server echoes them back so the client can flag a mismatch. The report leaves the demonstration count, exact loss and choice of layers to update unspecified. [§3.2](https://arxiv.org/pdf/2612.42549v1#page=8) · [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

The client decodes the three images in parallel, resizes each to 224 × 224 and copies the inputs into shared memory. SigLIP processes each view. The language model converts visual and text tokens into keys and values that tell the action decoder what context it can attend to. The decoder reuses those keys and values over two passes of HybridFlow, which combines flow matching with MeanFlow. Both passes refine the remaining trajectory. They can generate 30 new rows when two are fixed. Fused GPU operations can pass a result directly to the next calculation, saving intermediate memory writes. The authors precompile a CUDA Graph for each prefix length from zero through six so the GPU can replay the operations for that case. [§§2.3–2.5](https://arxiv.org/pdf/2612.42549v1#page=5) · [Decoder](https://arxiv.org/pdf/2612.42549v1#page=6)

### The first command that can use the new image

{% assign prefix = page.figures[1] %}{% include paper-figure.html figure=prefix lang="en" %}

[Figure 4](https://arxiv.org/pdf/2612.42549v1#page=9) draws a handoff using medians from the timed Rust deployment. The first two rows are fixed, as in 60.9% of requests. The request leaves at T + 22.37 ms. At T + 32.01 ms the reply arrives inside the second slot. Row zero has expired. Row one is still current but already committed. Row two opens at T + 33.33 ms, and the first command using the new plan goes out at T + 35.35 ms in this example.

For scale, imagine that T falls 100 ms after release in the opening throw. Applying that median delay puts the first command at 135.35 ms, leaving about 65 ms until the pictured catch for the joints to respond. This is an illustration using the two figures. The report does not give a timing trace for that particular throw.

Overlapping plans can each supply a target for the same instant. The client averages the valid targets and a 120 Hz controller interpolates and limits the rate of change. The arms run their onboard loops at 1 kHz. The hands trail their commands by about 22–25 ms, so the system sends their targets one or two action steps ahead. [§3.1](https://arxiv.org/pdf/2612.42549v1#page=8) · [§5.4](https://arxiv.org/pdf/2612.42549v1#page=18)

### How a 14 ms request misses a 16.67 ms deadline

The client allows one outstanding request. If a control tick arrives first, the robot takes the next scheduled target from the plan it has. When the reply arrives it discards expired rows and can immediately prepare a request for the latest frame. It keeps every remaining row on the original camera clock.

{% assign ticks = page.figures[2] %}{% include paper-figure.html figure=ticks lang="en" %}

[Figure 5](https://arxiv.org/pdf/2612.42549v1#page=9) illustrates that rule with **hypothetical** timings. Each frame becomes available 10 ms after capture and preparation takes 0.5 ms. In row (b), frame F2 gets a reply at 18.5 ms, too late for the 16.67 ms tick. F3 can still leave at 19 ms and return at 33 ms, just ahead of the 33.33 ms tick.

In row (c), F3 also takes 18 ms and returns at 37 ms. F4 leaves at 37.5 ms with only 12.5 ms left before the next tick. Its 14 ms round trip ends at 51.5 ms. At 50 ms the newest contribution to the average is the fourth action from F3. F5 returns at 66 ms, so its third action is the newest at 66.67 ms. The figure calls these F3[3] and F5[2]. F4 can still contribute where valid. In the timed Rust run, fewer than 0.05% of replies arrived after the next control tick. [§3.3](https://arxiv.org/pdf/2612.42549v1#page=10)

The throw counts as a catch if the receiving hand holds the bag for at least 100 ms. If the bag lands on the table the policy can pick it up and throw again. Recovery starts another attempt. The missed throw stays in the denominator. [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

## Operating Conditions

### Which changes fit the request into one camera period?

[Table 3](https://arxiv.org/pdf/2612.42549v1#page=7) times three views on one RTX 5090. P50 is the median. The client round trip (RTT) runs from sending a request to receiving the plan. The model executes inside that interval.

| Timing experiment | Sampling steps | Model P50 | Client RTT P50 |
| --- | ---: | ---: | ---: |
| Benchmark, JAX BF16 over WebSocket | 2 | 39.26 ms | 53.48 ms |
| Benchmark, FlashRT BF16 over WebSocket | 2 | 25.74 ms | 30.48 ms |
| Benchmark, FlashRT FP8 backbone and BF16 expert over WebSocket | 2 | 12.83 ms | 17.46 ms |
| Benchmark, FlashRT FP8/BF16 with ten-step flow matching | 10 | 20.28 ms | 20.99 ms |
| Benchmark, FlashRT FP8/BF16 with HybridFlow and shared memory | 2 | 12.72 ms | 13.57 ms |
| Robot, Python client with fused operators and segmented CUDA Graphs | 2 | 9.67 ms | 11.43 ms |
| Robot, Rust client with fused operators and a single graph per prefix length | 2 | 9.48 ms | 9.64 ms |

The JAX baseline already uses two steps. To isolate the sampling change, compare the two FlashRT samplers at fixed precision, runtime and inputs. All 200 ten-step requests missed the 16.67 ms budget and all 200 HybridFlow requests met it. Table 3 uses the same 13.57 ms run in its transport and sampling comparisons. [§2.6](https://arxiv.org/pdf/2612.42549v1#page=6)

Why keep the expert at BF16? In an offline throwing test, quantizing the whole model to FP8 increased action error by only about 1.6% relative to BF16, yet made the planned motion about 71% rougher. The authors allowed a 10% difference in roughness within a chunk. The mixed configuration met that constraint. [§2.4](https://arxiv.org/pdf/2612.42549v1#page=5) · [§5.4](https://arxiv.org/pdf/2612.42549v1#page=17)

### Where did the other milliseconds go?

The Python timer starts before copying inputs into shared memory. Rust starts after the copy. The difference in RTTs therefore includes a change in what the authors timed. Their earlier resizing experiment also moved CPU work before dispatch. In that experiment moving the resize to the client cut median RTT from 20.2–20.8 to 16.5–17.0 ms over WebSocket. Shared memory then brought it to 15.7–16.3 ms, with identical actions on the inputs tested. [Table 2](https://arxiv.org/pdf/2612.42549v1#page=4) · [Table 3](https://arxiv.org/pdf/2612.42549v1#page=7)

{% assign budget = page.figures[3] %}{% include paper-figure.html figure=budget lang="en" %}

The Rust run lasted 717.15 seconds of active control. Across 43,011 calls the RTT was 9.64 ms at P50 and 9.95 ms at P99, the 99th percentile. For 43,009 plans the authors could pair each input with the first command using it. Starting from the left wrist image gives **35.35 ms at P50 and 43.53 ms at P99**. Starting from the oldest of the three images gives 41.69 and 49.81 ms. [Table 6](https://arxiv.org/pdf/2612.42549v1#page=16)

Before dispatch the left wrist path includes camera delivery, waiting for a request slot and preparing inputs, with medians of 10.17, 8.40 and 3.84 ms. Another 3.31 ms separates reply and publication. The authors measured each complete interval per plan. Adding the individual medians need not reproduce the median total. The clock stops before the joints respond.

### How fast does the arm follow?

Two inertial measurement units on a shared clock tracked the operator’s hand and the robot flange over three 60-second trials per controller. The authors pooled two-second windows across the trials. The vendor’s inverse kinematics and default joint impedance produced a median delay of 88.2 ms. The new control system reduced it to 25.2 ms, with P99 falling from 153.2 to 33.7 ms. This measurement begins with a human gesture. Adding it to the camera measurement would mix two separate experiments. [Figs. 7–8](https://arxiv.org/pdf/2612.42549v1#page=12)

A second test commanded a 150 mm diameter circle every four seconds. After the first lap, the authors measured 3D position error at 2,400 command times without shifting the measured path to cancel lag. Median error fell from 18.9 to 5.3 mm and reached 1.6 mm with further gain tuning. [Fig. 9](https://arxiv.org/pdf/2612.42549v1#page=13)

### Did executing twice as often improve catches?

In the earlier 32 runs the robot caught 23,352 of 23,414 throws in 5 hours 25 minutes (99.7%). One uninterrupted run of 3 hours 11 minutes without human assistance accounts for 14,282 catches in 14,287 throws. One throw fell short. Two reached or grazed the catch area without a hold. In each case the robot recovered and threw again about 2.3 seconds after the bag landed. The other two throws fell in gaps in the recording. The older 30 Hz model caught 63 of 105 throws across 14 short runs. Both the model and the test windows changed. [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

In a separate experiment the authors sampled the same demonstrations at two rates and trained two policies. Each row covers a separate window on the bimanual robot. Execution rate refers to the action schedule. [Table 5](https://arxiv.org/pdf/2612.42549v1#page=15)

| Training data | Execution | Duration | Catches / throws | Catch rate |
| --- | --- | ---: | ---: | ---: |
| 60 Hz | 60 Hz | 40 min | 2,235 / 2,253 | 99.20% |
| 60 Hz | 30 Hz | 53 min | 3,351 / 3,377 | 99.23% |
| 30 Hz | 30 Hz | 39 min | 2,440 / 2,505 | 97.41% |

At 30 Hz execution, the catch rate was 1.82 percentage points higher for the policy trained on 60 Hz data. For that policy, the observed catch rate was 0.03 percentage points lower at 60 Hz execution than at 30 Hz. The larger gap appeared when the authors changed how often they sampled demonstrations. These windows cannot establish equivalence between execution rates.

### Did the command retain the speed of the throw?

Averaging 24 chunks can flatten the upward swing when the chunks put their peaks on different ticks. Tracking model predictive control (MPC) solves a small optimization over the time index of the plan and sends the position and velocity for the matched phase. For each throw the authors divide the peak upward speed commanded at the flange by the median of the individual chunks’ peak speeds. A ratio of one preserves the requested peak. [§5.3](https://arxiv.org/pdf/2612.42549v1#page=16)

{% assign peaks = page.figures[4] %}{% include paper-figure.html figure=peaks lang="en" %}

With the same policy and chunk length, median retention rose from 0.94 with averaging (314 throws in 950 s) to 0.97 with tracking MPC (316 in 374 s). The share losing over 10% of the planned peak fell from 27% to 4%. For the left hand alone it fell from 41% to 4%, yet the catch rate went from 99% to 98%. The authors caution that the runs differed in length and pace. The ratio measures the outgoing command, and a catch depends on the rest of the motion too. [Fig. 11](https://arxiv.org/pdf/2612.42549v1#page=17)

## Further Analysis

For a fast catch I would keep the camera timestamp and plan ID together until command publication to measure the age of the image behind each correction.

**Limitation (my reading).** In [Table 5](https://arxiv.org/pdf/2612.42549v1#page=15) each rate comes from a separate test window. Similar throws can recur within a window, making it hard to treat every throw as an independent trial.

**Proposed check.** Alternate 30 and 60 Hz execution in equal-duration runs with the same 60 Hz checkpoint and matched throw pacing, then compare catch rate by run and image age at the last correction before contact.

### Related Papers

- [How PipeKV overlaps image encoding with ten sampling steps in π₀.₅](/paper/p/2612.37657/)
- [How NUDGE uses fresh joint readings to correct a delayed target after skipping expired actions](/paper/p/2612.38437/)
- [How PlanSpan learns how many of 50 actions to execute before requesting a new plan](/paper/p/2612.36206/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 첫 투척에서 모래주머니가 반대편 손에 닿기까지 약 0.2초가 걸린다. 응답을 받은 순간부터 새 계획의 첫 동작을 실행하면 policy가 빨라도 손이 주머니를 뒤늦게 따라간다.
- **기여.** WUJI Technology는 RTX 5090 한 장에서 vision-language-action policy인 π₀.₅로 초당 약 60번 계획을 세우고, 120 Hz controller로 양팔과 두 손을 움직였다.
- **Novelty.** 새 계획의 출발점을 왼쪽 손목 카메라의 촬영 시각으로 잡는다. 로봇이 이미 실행하기로 한 동작은 고정하고 두 번의 sampling step으로 그 뒤를 잇는 동작을 만든다.
- **검증.** 시간을 계측한 실험에서는 43,011개 요청 중 43,010개가 16.7 ms 안에 돌아왔다. 앞서 진행한 32차례의 장기 운전에서는 23,414번 던져 23,352번 받았다.
- **한계.** 한 가지 task에 맞춰 학습했다. 별도 실험에서 60 Hz 데이터로 학습한 policy를 30 Hz와 60 Hz로 실행했을 때 catch rate는 거의 같았다.

{% assign throws = page.figures[0] %}{% include paper-figure.html figure=throws lang="ko" %}

## 시스템 설계

### 주머니가 날아가는 동안 어디부터 동작을 바꿀 수 있을까

주머니가 손을 떠나고 0.1초가 지난 장면을 보면 주머니는 두 손 사이에 있다. 0.2초가 되면 이미 반대편 손에 닿는다. 그 0.1초 동안 60 Hz 카메라에는 여섯 번의 촬영 기회가 있다. 그중 한 장을 골라 보자. Policy가 이 영상을 보고 응답을 보내올 때쯤, 주머니를 받을 손은 어느 동작부터 바꿀 수 있을까? [Fig. 1](https://arxiv.org/pdf/2612.42549v1#page=2)

7자유도 Tianji Marvin M6S 두 팔에 각각 능동 관절 20개를 갖춘 WUJI Hand 2를 달았다. 머리에는 아래를 내려다보는 Orbbec Gemini 335L 한 대, 양 손목에는 Intel RealSense D405를 한 대씩 달았다. 세 카메라 모두 60 fps다. 보고서에서 policy가 환경과 몸의 상태를 확인하는 데 쓰는 신호는 영상과 관절 측정값이다. Tactile 입력은 따로 명시하지 않았다. [Fig. 6과 Table 4](https://arxiv.org/pdf/2612.42549v1#page=11)

로봇 쪽 client는 왼쪽 손목 영상의 촬영 시각 **T**를 기준으로 잡는다. 머리 영상과 오른쪽 손목 영상, 관절 측정값에도 같은 시계로 시각을 기록한다. 세 종류의 기록에서 각각 T에 가장 가까운 값을 가져온다. 계획은 32행이다. 0부터 세어 j번째 행은 **T + j/60초**에 시작하는 구간에 배정한다. 한 행에 들어가는 관절 목표는 54개다. 양팔 14개는 측정한 팔 자세에 대한 상대값이고, 손가락 40개는 관절의 절대 위치다. 이처럼 한 번에 예측한 일련의 동작을 **action chunk**라고 한다. 약 0.53초 분량의 동작을 확보해 두므로 16.7 ms마다 다음 chunk를 요청하면서도 직전 계획을 계속 실행할 수 있다. [§2.3](https://arxiv.org/pdf/2612.42549v1#page=5) · [§3.1](https://arxiv.org/pdf/2612.42549v1#page=8)

### 이미 시작한 동작을 잇는 법을 어떻게 가르쳤나

로봇 팔 끝에서 손을 지지하는 부품을 flange라고 한다. 시연자 손목에 단 tracker가 이 flange의 목표 자세를 정한다. 위팔 tracker로는 팔꿈치 방향을 정하고, 양손에 낀 장갑으로는 손가락 움직임을 따로 측정한다. Tracker에서 새 값이 올 때마다 inverse kinematics를 풀어 팔마다 일곱 관절의 속도를 구한다. 이때 속도와 가속도를 제한하고 각 관절이 가동 범위 끝에 닿기 전에 멈출 수 있는지도 확인한다. Controller는 목표 속도를 미리 반영하는 velocity feedforward로 관절을 움직이고, 비례·미분 제어로 오차를 보정한다. 이 단계에서 팔이 시연자를 뒤늦게 따라가면 시연할 수 있는 투척 동작이 제한되고, action label에도 그 지연이 남는다. [§4.1](https://arxiv.org/pdf/2612.42549v1#page=10) · [§§4.3–4.4](https://arxiv.org/pdf/2612.42549v1#page=13) · [Eq. 1](https://arxiv.org/pdf/2612.42549v1#page=14)

저자들은 이렇게 모은 모래주머니 시연으로 사전 학습된 π₀.₅를 supervised fine-tuning했다. 각 action chunk 앞쪽의 몇 동작을 조건으로 주고, 뒤에 올 동작을 예측하도록 학습한다. 로봇에서 실행할 때 이 앞부분에는 T 이후 이미 수행했거나 실행을 확정한 동작이 들어간다. 이를 **committed prefix**라고 한다. Sampling 내내 해당 행을 고정한다. 서버는 고정한 행도 그대로 돌려주고, client는 자신이 보낸 값과 다른 부분이 있는지 검사한다. 시연 수와 구체적인 training loss, 어느 층의 가중치를 고정했는지는 보고서에 없다. [§3.2](https://arxiv.org/pdf/2612.42549v1#page=8) · [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

Client가 세 영상을 병렬로 디코딩하고 각각 224 × 224로 줄여 입력을 공유 메모리에 복사한다. SigLIP이 각 영상을 처리하면 language model이 영상과 텍스트 token으로부터 action decoder가 참조할 key와 value를 만든다. Decoder는 flow matching과 MeanFlow를 결합한 HybridFlow로 두 번에 걸쳐 남은 trajectory를 다듬으며 같은 key와 value를 다시 쓴다. 앞의 두 행을 고정했다면 이 두 번의 연산으로 새 동작 30행을 만든다. GPU에서는 여러 연산을 하나로 합쳐 중간 결과를 메모리에 쓰는 횟수를 줄인다. 앞에서 고정할 행 수가 0개부터 6개인 경우마다 CUDA Graph를 하나씩 미리 만들어 해당 연산 순서를 그대로 재실행한다. [§§2.3–2.5](https://arxiv.org/pdf/2612.42549v1#page=5) · [Decoder](https://arxiv.org/pdf/2612.42549v1#page=6)

### 새 영상이 처음 명령에 반영되는 순간

{% assign prefix = page.figures[1] %}{% include paper-figure.html figure=prefix lang="ko" %}

[Fig. 4](https://arxiv.org/pdf/2612.42549v1#page=9)는 Rust로 구현한 시스템에서 측정한 중앙값으로 두 계획이 교대하는 순간을 그린다. 전체 요청의 60.9%에서처럼 앞의 두 행을 고정한 경우다. T + 22.37 ms에 요청이 출발한다. T + 32.01 ms에 응답이 도착하면 두 번째 구간을 지나고 있다. 0번 행은 유효 시간이 끝났다. 1번 행은 아직 유효하지만 이미 동작을 확정했다. T + 33.33 ms에 2번 행의 차례가 오고, 이 예시에서 새 계획을 반영한 첫 명령은 T + 35.35 ms에 나간다.

처음 던진 주머니가 손을 떠난 지 100 ms가 됐을 때 왼쪽 손목 카메라가 촬영했다고 가정해 보자. 이 중앙값을 적용하면 첫 명령은 135.35 ms에 나가고, 사진에서 주머니를 받은 순간까지 관절이 반응할 시간은 약 65 ms 남는다. 두 그림을 이용한 설명용 계산이다. 저자들은 사진 속 투척 한 건의 개별 계측 기록은 제시하지 않았다.

같은 시각에 유효한 목표가 여러 계획에서 하나씩 나올 수 있다. Client가 이 목표들의 평균을 내면 120 Hz controller가 명령 사이를 보간하고 변화율을 제한한다. 팔에 내장된 제어기는 1 kHz로 동작한다. 손은 명령보다 약 22–25 ms 늦게 움직여서 손에 보낼 목표를 한두 action step 앞당긴다. [§3.1](https://arxiv.org/pdf/2612.42549v1#page=8) · [§5.4](https://arxiv.org/pdf/2612.42549v1#page=18)

### 14 ms 만에 끝난 요청이 왜 16.67 ms 주기를 놓칠까

Client는 한 번에 한 건만 요청한다. 응답을 기다리다가 다음 제어 시점인 tick이 먼저 오면 현재 계획에서 그때 쓸 목표를 꺼낸다. 늦게 온 계획에서는 이미 시간이 지난 행을 버리고, 바로 최신 영상으로 다음 요청을 준비할 수 있다. 남은 행은 원래 카메라 시각에 맞춰 둔 일정을 유지한다.

{% assign ticks = page.figures[2] %}{% include paper-figure.html figure=ticks lang="ko" %}

[Fig. 5](https://arxiv.org/pdf/2612.42549v1#page=9)는 이 규칙을 보여 주기 위해 **시간을 가정한 예시**다. 촬영하고 10 ms가 지나야 영상을 쓸 수 있고 요청 준비에는 0.5 ms가 걸린다. (b)에서 F2의 응답은 18.5 ms에 도착해 16.67 ms tick을 놓친다. 그래도 F3가 19 ms에 출발해 33 ms에 돌아오면 33.33 ms tick을 맞출 수 있다.

(c)에서는 F3도 18 ms가 걸려 37 ms에 돌아온다. F4가 37.5 ms에 출발하면 다음 tick까지 12.5 ms밖에 남지 않는다. 왕복에 14 ms가 걸린 F4는 51.5 ms에 도착한다. 따라서 50 ms 시점에 평균을 낼 때 가장 최신 동작은 F3의 네 번째 동작이다. F5는 66 ms에 돌아오므로 66.67 ms에는 F5의 세 번째 동작이 가장 새롭다. 그림에서는 둘을 F3[3]과 F5[2]로 표시했다. F4도 각 행이 유효한 동안은 평균에 참여할 수 있다. 실제 Rust 계측에서 다음 tick보다 늦게 도착한 응답은 전체의 0.05% 미만이었다. [§3.3](https://arxiv.org/pdf/2612.42549v1#page=10)

받는 손이 주머니를 100 ms 이상 쥐어야 한 번의 catch로 센다. 주머니가 탁자에 떨어지면 policy가 직접 주워 다시 던질 수 있다. 복구에 성공해도 앞서 놓친 투척은 분모에 남고 다시 던진 동작은 새 시도로 센다. [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

## 실행 조건과 결과

### 어느 단계까지 바꿔야 카메라 한 주기 안에 응답이 올까

[Table 3](https://arxiv.org/pdf/2612.42549v1#page=7)은 RTX 5090 한 장에서 카메라 세 대의 영상을 처리한 시간이다. P50은 중앙값이다. Client가 요청을 보내서 계획을 돌려받기까지를 round-trip time(RTT)으로 측정한다. 이 구간 안에 모델 연산이 들어간다.

| 측정 조건 | Sampling step | 모델 연산 P50 | Client RTT P50 |
| --- | ---: | ---: | ---: |
| Benchmark, JAX BF16과 WebSocket | 2 | 39.26 ms | 53.48 ms |
| Benchmark, FlashRT BF16과 WebSocket | 2 | 25.74 ms | 30.48 ms |
| Benchmark, FlashRT FP8 backbone과 BF16 expert, WebSocket | 2 | 12.83 ms | 17.46 ms |
| Benchmark, FlashRT FP8/BF16과 10단계 flow matching | 10 | 20.28 ms | 20.99 ms |
| Benchmark, FlashRT FP8/BF16과 HybridFlow, 공유 메모리 | 2 | 12.72 ms | 13.57 ms |
| 실물 로봇, Python client와 fused operator, 구간별 CUDA Graph | 2 | 9.67 ms | 11.43 ms |
| 실물 로봇, Rust client와 fused operator, prefix 길이별 단일 CUDA Graph | 2 | 9.48 ms | 9.64 ms |

첫 행의 JAX baseline도 이미 두 step을 쓴다. Sampling 방식의 효과를 보려면 정밀도와 runtime, 입력을 고정한 두 FlashRT sampler를 비교해야 한다. 10단계에서는 200개 요청이 모두 16.67 ms를 넘겼고 HybridFlow에서는 200개 모두 그 안에 돌아왔다. 원문 Table 3에서 전송 방식과 sampling 방식을 비교할 때 두 번 나오는 13.57 ms는 같은 실험에서 얻은 값이다. [§2.6](https://arxiv.org/pdf/2612.42549v1#page=6)

왜 action expert는 BF16으로 남겨 뒀을까? 투척 데이터를 사용한 offline 평가에서 모델 전체를 FP8로 양자화하자 BF16 대비 action 오차는 약 1.6%만 늘었지만 계획한 동작의 거칠기인 roughness는 약 71% 커졌다. 저자들이 허용한 chunk 내부의 roughness 차이는 10%였다. 두 가지 정밀도를 섞은 설정은 이 조건을 만족했다. [§2.4](https://arxiv.org/pdf/2612.42549v1#page=5) · [§5.4](https://arxiv.org/pdf/2612.42549v1#page=17)

### 왕복 시간 밖에서는 무엇을 기다릴까

Python은 공유 메모리에 입력을 복사하기 전에 시간을 재고, Rust는 복사를 마친 뒤부터 잰다. 따라서 두 RTT의 차이에는 측정 구간을 바꾼 효과도 섞여 있다. 앞서 영상 크기를 줄이는 연산도 비슷하게 요청 전으로 옮겼다. 당시 WebSocket을 유지한 채 이 연산을 client에 맡기자 RTT 중앙값이 20.2–20.8 ms에서 16.5–17.0 ms로 줄었다. 이어 공유 메모리로 바꾸자 15.7–16.3 ms가 됐다. 시험한 입력에서 나온 action은 원래와 정확히 일치했다. [Table 2](https://arxiv.org/pdf/2612.42549v1#page=4) · [Table 3](https://arxiv.org/pdf/2612.42549v1#page=7)

{% assign budget = page.figures[3] %}{% include paper-figure.html figure=budget lang="ko" %}

Rust client를 쓴 실험에서 policy가 로봇을 직접 제어한 시간은 717.15초다. 요청 43,011개의 RTT는 P50이 9.64 ms, 99번째 백분위수인 P99가 9.95 ms였다. 이 중 계획 43,009개에서는 입력과 해당 계획을 처음 반영한 명령을 짝지을 수 있었다. 왼쪽 손목 영상의 촬영 시각부터 재면 **P50 35.35 ms, P99 43.53 ms**다. 매번 세 입력 영상 중 가장 오래된 영상에서 시작하면 각각 41.69 ms와 49.81 ms가 된다. [Table 6](https://arxiv.org/pdf/2612.42549v1#page=16)

왼쪽 손목 카메라에서 영상이 도착하기까지 10.17 ms, 요청을 보낼 차례를 기다리는 데 8.40 ms, 입력을 준비하는 데 3.84 ms가 걸린다. 응답 뒤에도 명령을 발행하기까지 3.31 ms가 더 걸린다. 각 수치는 구간별 중앙값이다. 저자들은 전체 시간을 계획마다 따로 측정했다. 구간별 중앙값을 더해도 전체 시간의 중앙값과 정확히 일치할 필요는 없다. 이 계측은 관절이 반응하기 전에 끝난다.

### 팔은 얼마나 빨리 따라올까

시연자의 손과 로봇의 flange에 관성 측정 장치(IMU)를 하나씩 달아 같은 시계로 기록했다. Controller마다 60초씩 세 번 측정한 뒤 세 실험의 2초 단위 구간을 모아 분포를 구했다. 제조사 기본 inverse kinematics와 joint impedance를 썼을 때 88.2 ms였던 지연 중앙값이 새 제어 시스템에서 25.2 ms로 줄었다. P99는 153.2 ms에서 33.7 ms로 줄었다. 이 실험은 사람의 손동작에서 시작하므로 카메라에서 첫 명령까지 걸린 시간에 더하면 서로 다른 실험을 섞게 된다. [Figs. 7–8](https://arxiv.org/pdf/2612.42549v1#page=12)

별도 실험에서는 지름 150 mm인 원을 4초에 한 바퀴 그리게 했다. 첫 바퀴를 제외하고 명령을 내린 시각 2,400개에서 3차원 위치 오차를 쟀다. 지연의 영향이 남도록 측정 궤적의 시각을 옮겨 맞추지 않았다. 오차 중앙값이 18.9 mm에서 5.3 mm로 줄었고 제어기의 gain을 추가로 조정하면 1.6 mm까지 내려갔다. [Fig. 9](https://arxiv.org/pdf/2612.42549v1#page=13)

### 두 배 자주 실행하면 모래주머니도 더 잘 받을까

앞선 장기 실험에서 로봇은 32회에 걸쳐 총 5시간 25분 동안 23,414번 던져 23,352번 받았다(99.7%). 이 가운데 사람의 개입 없이 3시간 11분 동안 이어진 한 구간에서만 14,287번 던져 14,282번 받았다. 한 번은 낮게 던져 손에 닿지 않았고, 두 번은 손을 스치거나 받을 위치까지 왔지만 붙잡지 못했다. 세 번 모두 로봇이 직접 주머니를 주웠다. 주머니가 탁자에 떨어진 때부터 다시 던지기까지 약 2.3초가 걸렸다. 나머지 두 번은 기록이 끊긴 구간에 있었다. 이전 30 Hz 모델은 짧게 14회 운전하며 105번 던져 63번 받았다. 모델도 평가 구간도 함께 달라진 비교다. [§5.1](https://arxiv.org/pdf/2612.42549v1#page=15)

저자들은 별도 실험에서 같은 시연을 두 가지 주기로 샘플링해 policy 두 개를 학습했다. 같은 양팔 로봇을 사용하되 표의 각 행은 서로 다른 운전 구간에서 측정했다. 여기서 실행 주파수는 policy의 action을 초당 몇 번 내보내는지를 가리킨다. [Table 5](https://arxiv.org/pdf/2612.42549v1#page=15)

| 학습 데이터 | 실행 | 시간 | 받은 횟수 / 던진 횟수 | Catch rate |
| --- | --- | ---: | ---: | ---: |
| 60 Hz | 60 Hz | 40분 | 2,235 / 2,253 | 99.20% |
| 60 Hz | 30 Hz | 53분 | 3,351 / 3,377 | 99.23% |
| 30 Hz | 30 Hz | 39분 | 2,440 / 2,505 | 97.41% |

실행을 30 Hz로 고정하면 60 Hz 데이터로 학습한 쪽의 catch rate가 1.82%p 높았다. 그 policy를 그대로 두고 실행 주파수를 30 Hz에서 60 Hz로 높인 구간에서는 catch rate가 0.03%p 낮았다. 더 큰 차이는 시연의 샘플링 주기를 바꿨을 때 나타났다. 이 세 구간의 결과만으로 두 실행 주파수의 성능이 동등하다고 결론 내릴 수는 없다.

### 던지려던 속도가 실제 명령에 남았을까

24개 chunk가 예상하는 상승 속도의 정점이 서로 다른 tick에 놓이면 평균을 내는 과정에서 정점이 낮아질 수 있다. Tracking model predictive control(MPC)은 계획의 어느 시점이 지금 동작과 맞는지 작은 최적화 문제를 풀어 찾고, 그 시점의 위치와 속도를 내보낸다. 저자들은 투척마다 flange에 명령한 최대 상승 속도를 구한 뒤 각 chunk가 계획한 최대 상승 속도의 중앙값으로 나눴다. 비율이 1이면 계획한 최대 속도가 명령에 그대로 남았다는 뜻이다. [§5.3](https://arxiv.org/pdf/2612.42549v1#page=16)

{% assign peaks = page.figures[4] %}{% include paper-figure.html figure=peaks lang="ko" %}

같은 policy와 chunk 길이에서 이 비율의 중앙값은 평균을 쓸 때 0.94(950초, 314회), tracking MPC를 쓸 때 0.97(374초, 316회)이었다. 최대 속도를 10% 넘게 잃은 투척은 27%에서 4%로 줄었다. 왼손만 보면 41%에서 4%로 줄었는데 catch rate는 99%에서 98%로 바뀌었다. 저자들은 두 실험의 길이와 투척 간격이 달랐다고 지적한다. 이 비율로 평가한 대상은 로봇에 내보낸 명령이고, 주머니를 받아 내려면 이후의 동작까지 맞아야 한다. [Fig. 11](https://arxiv.org/pdf/2612.42549v1#page=17)

## 추가 분석

빠르게 날아오는 물체를 받을 때 필자라면 카메라 촬영 시각과 계획 ID를 명령 발행까지 함께 기록해, 매번 동작을 고칠 때 근거로 삼은 영상이 얼마나 오래됐는지 확인하겠다.

**한계(필자의 판단).** [Table 5](https://arxiv.org/pdf/2612.42549v1#page=15)의 각 행은 별개 구간에서 측정한 결과다. 한 구간 안에서는 비슷한 투척이 이어질 수 있어, 개별 투척을 모두 독립 시행으로 간주하기 어렵다.

**확인 제안.** 같은 60 Hz checkpoint를 쓰고 투척 간격과 운전 시간을 맞춰 30 Hz와 60 Hz 실행을 번갈아 반복한 뒤, 운전 구간별 catch rate와 접촉 직전 마지막 보정에 쓰인 영상의 경과 시간을 비교하면 어떨까?

### 관련 논문

- [PipeKV가 π₀.₅의 sampling step 10개를 유지하면서 영상 처리를 병행하는 방법](/paper/p/2612.37657/)
- [NUDGE가 유효 시간이 지난 동작을 건너뛰고 최신 관절 측정값으로 목표를 보정하는 방법](/paper/p/2612.38437/)
- [PlanSpan이 예측한 동작 50개 중 몇 개를 실행하고 다시 계획할지 학습하는 방법](/paper/p/2612.36206/)
