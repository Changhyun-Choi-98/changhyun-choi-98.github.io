---
layout: paper-brief
nav_exclude: true
section: paper
title: "Sys0.5: Decoupling Action Generation from Physical Execution for Dexterous Manipulation"
description: "When action chunks arrive 250–1000 ms late, Sys0.5 raises simulated LEAP Hand success from 34.7% to 47.4%. See where plain playback or simulator alignment still wins."
paper_id: arxiv:2612.19876
permalink: /paper/p/2612.19876/
comment_id: paper-2612.19876
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-12
language: en
comments: true
authors: ["Junqi Yang", "Dongping Chen"]
affiliations: ["Huazhong University of Science and Technology"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.19876v1
aliases: ["Sys0.5", "Sys0.5-Generalist"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.19876v1
summary: "Sys0.5 corrects late joint targets from a remote policy with the hand’s own joint signals, 20 times a second. In simulated LEAP Hand cube reorientation it averaged 47.4% success under 250–1000 ms delays, against 34.7% for playing each chunk as received. With no delay, plain playback was slightly ahead."
summary_ko: "Sys0.5는 원격 policy가 늦게 보낸 joint target을 손의 관절 신호로 초당 20번 고쳐 실행한다. 시뮬레이션 LEAP Hand의 cube reorientation에서 지연 250–1000 ms의 평균 success rate는 47.4%로, 받은 chunk를 그대로 재생한 34.7%보다 높았다. 지연이 없을 때는 그대로 재생하는 편이 조금 나았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.controller, system.hierarchical-policy, system.reactive-policy, goal.control-responsiveness, goal.robustness, goal.success-improvement]
featured_tags: [task.in-hand-rotation, eefmodel.leap-hand, execution.asynchronous-inference, robust.latency-shift, role.executor]
conditions:
  - label: "Sys0.5 training · asymmetric PPO on one cube with random delays and empty buffers"
    source: "§III-B, p. 3 and Appendix A-B, p. 8"
    tags: [methodrole.proposed-method, role.executor, learning.online-rl, evalenv.simulation, sim.mujoco, datasource.simulation-data, traincoverage.single-task-training, backbone.cnn, backbone.mlp, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, task.in-hand-rotation, modality.proprioception, action.joint-position, control.position-control, repro.hyperparameters]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [origin.privileged, use.critic-input, stage.training-only]
  - label: "Upstream policy · frozen state-based PPO that sends 12 or 24 joint targets"
    source: "§III, p. 2 and §IV, p. 3"
    tags: [role.planner, learning.online-rl, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, action.joint-position, execution.action-chunking, execution.asynchronous-inference]
    sensors:
      - [origin.privileged, use.planner-input]
  - label: "Sys0.5 · cube reorientation under 250, 500 and 1000 ms delays · six scenes × 90 trials"
    source: "Table I, p. 4, Fig. 2a, p. 3 and Appendix A-C, p. 8"
    tags: [methodrole.proposed-method, role.executor, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, task.in-hand-rotation, scenario.in-hand, object.rigid-object, modality.proprioception, action.joint-position, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, exposure.in-distribution, robust.latency-shift, robust.force-perturbation, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, statistics.standard-error, metric.success-rate, metric.throughput]
  - label: "Overwrite · open-loop playback of delayed chunks"
    source: "§IV and Table I, p. 4"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.open-loop, execution.action-chunking, execution.asynchronous-inference, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "A2C2-style PPO · correction bounded to ±0.35 and zeroed when the chunk runs out"
    source: "§IV and Table I, p. 4"
    tags: [methodrole.baseline, probe.matched-baseline, learning.online-rl, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "VLASH-style and TTAC-style · chunks aligned by kinematic or simulator prediction"
    source: "§IV and Table I, p. 4"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.action-chunking, execution.asynchronous-inference, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Trajectory smoothing, admittance and MPC controls · paired success differences"
    source: "Table II, p. 4 and Table IV, p. 9"
    tags: [methodrole.baseline, probe.matched-baseline, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, control.admittance-control, control.mpc, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Request spacing · on arrival versus every 12 ticks at 250 ms, same frozen executor"
    source: "§IV-B and Fig. 3a, p. 5 and Appendix B-B, p. 9"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.asynchronous-inference, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "Four upstream PPO checkpoints with one frozen executor · 1000 ms, three scenes"
    source: "§IV-B and Fig. 3b, p. 5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.asynchronous-inference, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Executor input, control-rate and training-seed tests"
    source: "Table II, p. 4 and Table III, p. 8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.without-force-torque, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, modality.proprioception, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, statistics.confidence-interval, metric.success-rate]
  - label: "Reduced executor authority · chunk-age rule on cube and octagonal prism"
    source: "Eq. 2, p. 3 and §IV-C, Fig. 3c, p. 5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, unseen.unseen-object, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "Sixteen response-time traces replayed with PPO chunks · three scenes × 48 episodes"
    source: "§IV-A, p. 4 and Appendix C, Table VI, p. 10"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, execution.asynchronous-inference, robust.latency-shift, probe.stress-test, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Cube-trained Sys0.5 on four unseen objects · 180 trials per object"
    source: "§IV-A, p. 4 and Table VII, p. 11"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, exposure.zero-shot, exposure.out-of-distribution, unseen.unseen-object, robust.object-perturbation, robust.latency-shift, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Weaker finger torque, doubled damping and encoder bias · 90 trials"
    source: "§IV-A, p. 4 and Table VII, p. 11"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, task.in-hand-rotation, exposure.zero-shot, exposure.out-of-distribution, robust.calibration-drift, robust.latency-shift, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Single-tick computation on Apple M3 and NVIDIA L4"
    source: "Appendix B-C, Table V, p. 9"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, metric.latency]
figures:
  - image: /paper/p/2612.19876/images/sys05-architecture-and-gap.webp
    alt:
      en: "A frozen planner sends joint targets to the Sys0.5 network, which adds a correction from 20 Hz joint feedback before commanding a LEAP Hand. A timeline below shows a gap between two chunks."
      ko: "고정된 planner가 보낸 joint target에 Sys0.5 network가 20 Hz 관절 feedback으로 계산한 보정값을 더해 LEAP Hand를 움직이는 구조. 아래에는 두 chunk 사이에 target이 빈 구간을 나타낸 timeline이 있다."
    caption:
      en: "In (a), the blue arrow is the executor’s only view of the hand. In (b), the green row keeps issuing commands through the shaded gap. Panel (b) is a schematic. The planner box says “Vision + Goal”, but the experiments use a PPO policy that reads simulator state."
      ko: "(a)의 파란 화살표가 executor가 손에서 받는 신호의 전부다. (b)에서 색칠한 빈 구간에도 초록 칸의 명령은 이어진다. (b)는 개념도다. Planner 상자에는 “Vision + Goal”이라고 적혀 있지만, 실험에서는 시뮬레이터 상태를 읽는 PPO policy를 썼다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.19876v1#page=2
  - image: /paper/p/2612.19876/images/sys05-pacing-upstream-authority.webp
    alt:
      en: "Three plots of primary success. Request interval at 250 ms, upstream training steps at 1 second, and full versus age-limited executor authority on a cube and an octagonal prism."
      ko: "Primary success를 나타낸 세 그래프. 250 ms 지연에서의 요청 간격, 1초 지연에서의 상위 policy 학습량, cube와 팔각기둥에서 executor의 개입을 제한했을 때의 결과."
    caption:
      en: "In (a), compare the slopes as well as the gap on the right. Sys0.5 rises by 4.6 points while both baselines fall. In (b), every controller gains from a better upstream policy. In (c), limiting the executor helps the cube at low delay and lowers the octagonal-prism result at high delay."
      ko: "(a)에서는 오른쪽 끝의 격차와 함께 선의 기울기를 비교한다. Sys0.5가 4.6%p 오르는 동안 두 baseline은 내려간다. (b)에서는 상위 policy가 좋아질수록 모든 방식이 오른다. (c)에서 executor의 개입을 줄이면 지연이 짧은 cube에서는 이득이지만, 지연이 긴 팔각기둥에서는 결과가 낮아진다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.19876v1#page=5
  - image: /paper/p/2612.19876/images/sys05-delay-traces-transfer.webp
    alt:
      en: "Success versus delay on the cube, success under six measured model and API response times, and zero-shot results on unseen objects and altered hand hardware."
      ko: "Cube에서 지연에 따른 success rate, 측정한 모델·API 응답 시간 여섯 가지에서의 결과, 처음 보는 물체와 특성이 바뀐 손에서의 zero-shot 결과."
    caption:
      en: "The orange line in (a) leads through 250 ms and then collapses. The orange bars in (c) are a different, replanning version of the same idea. It leads on unseen objects and drops to 8.3% when the hand no longer matches the simulator."
      ko: "(a)의 주황색 선은 250 ms까지 앞서다가 급락한다. (c)의 주황색 막대는 같은 발상을 replanning으로 구현한 다른 버전이다. 처음 보는 물체에서는 가장 높고, 손이 시뮬레이터와 달라지면 8.3%로 떨어진다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.19876v1#page=3
---

## At a Glance

- **Problem.** A remote robot policy can take most of a second to answer. Inside a hand, fingertip support can change within tens of milliseconds, so the joint targets in the last action chunk may be stale before the fingers reach them.
- **Contribution.** Sys0.5 leaves the remote policy unchanged and adds a 319k-parameter executor. Twenty times a second, it combines the delayed targets with the hand’s own joint signals to decide the command that is actually sent.
- **Novelty.** The executor never sees the cube or its goal. It is trained by RL on the task outcome rather than on matching the chunk, can overrule the chunk completely, and keeps issuing commands after the targets run out.
- **Evidence.** A simulated 16-DoF LEAP Hand reoriented a cube under delays of 250–1000 ms. Mean success was 47.4%, against 34.7% for playing each chunk as received. Each delay covers six scenes with 90 paired trials per scene.
- **Limitation.** A PPO policy that reads simulator state stands in for the VLA, and no physical hand was tested. With no delay plain playback scored higher, and at 250 ms a baseline that aligns chunks with a simulator led.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Picture a cube resting on the fingers of a LEAP Hand, a four-finger robot hand with 16 joints. The task, LeapCubeReorient from MuJoCo Playground, is to turn the cube until its orientation is within 0.1 rad of a goal. The fingers have to let go and grip again along the way. The authors examined 4.31 million steps of plain chunk playback and found that regrips with little finger support took up about a third of the time and accounted for 99.8% of the drops. [§IV-A](https://arxiv.org/pdf/2612.19876v1#page=4)

### What passes between the two layers

The upstream layer is a frozen PPO policy with access to the simulator state and the goal. When asked, it takes a snapshot, runs itself forward for 12 or 24 control ticks in a nominal copy of the simulator, without the test disturbances, and returns only the resulting joint positions. Control runs at 20 Hz, so 12 targets cover 0.6 s. Only one request can be outstanding, and a reply takes up to 1000 ms with ±30% jitter. No image, goal pose or hidden feature crosses this link. [§III](https://arxiv.org/pdf/2612.19876v1#page=2)

At every 50 ms tick, Sys0.5 reads the following.

| Input | Size | What it carries |
| --- | --- | --- |
| Recent joint position, velocity, servo effort and previous command | 16 frames × 64 values (0.8 s) | How the fingers have been moving and pushing. Effort is read before the torque limit is applied, because the limited torque sits at its ceiling on about 70% of steps. |
| The next 12 joint targets and their offsets from the measured joints | 12 × 16 each | Where the chunk wants the fingers to go |
| The current target as a servo step, written a_slow | 16 values in [−1, 1] | What plain playback would command now. It is zero once the chunk is used up. |
| Targets left, ticks since the snapshot, position in the chunk | Two numbers and an index | How old the guidance is and whether any remains |

Two causal convolutions summarize the history. A small MLP merges that summary with the chunk and outputs *z*, one value between −1 and 1 for each joint. The command is **u = clip(a_slow + 2z, −1, 1)**, a normalized step of the joint servo target. The factor of 2 lets the executor overrule the chunk. Suppose the chunk asks a joint for +0.4 and the network outputs −0.5. The command becomes −0.6, a move in the opposite direction. A correction limited to ±0.35 could only shrink that request to +0.05. (The numbers are my illustration.) [§III-A–B, Eq. 1](https://arxiv.org/pdf/2612.19876v1#page=3)

### A three-second silence, tick by tick

One of the six test scenes, Blackout, blocks every request during ticks 100–159. The paper states the rules but prints no log of a single trial. The walk-through below applies those rules to a 250 ms delay without jitter, with the last request sent at tick 99. [Appendix A](https://arxiv.org/pdf/2612.19876v1#page=8)

1. **Tick 104. The last chunk lands.** Its snapshot is already five ticks old, yet playback starts from its first target. Sys0.5 is told both facts, an age of five and a position of zero, and adds its correction to that target.
2. **Ticks 104–115. Targets remain.** Age and position advance by one per tick while a new joint reading enters the history. If a finger lags behind its target or its effort changes, the next correction can change too. The chunk itself stays as it was sent.
3. **Tick 116. The targets run out.** The chunk’s contribution a_slow becomes zero, which in plain playback means holding the last setpoint. Sys0.5 still sees the chunk’s final 12 targets as a record of the intended motion, but the command is now clip(2*z*, −1, 1). The network alone decides how each joint moves, using a fresh reading every 50 ms.
4. **Ticks 116–164. No one supplies a direction.** Even with this favorable timing the gap lasts 49 ticks, or 2.45 s. If the goal changed now, the executor would have no way to know. Its job is to keep the cube in the hand.
5. **Tick 165. Guidance returns.** The first request after the silence leaves at tick 160 and reads the cube’s current state. Its chunk arrives five ticks later, the position resets to zero, and the direction toward the goal comes back with it.
6. **Scoring.** In this scene only a goal reached from tick 160 onward counts, and the trial ends by tick 500 (25 s). A goal reached before the silence earns nothing. A cube dropped during the silence ends the attempt.

The paper averages success over all six scenes and does not list Blackout separately, so the tables below cannot say how often this particular recovery succeeds.

### Learning without a tracking loss

Why not train the executor to reproduce the chunk? The authors report that behavior cloning and an online mean-squared-error loss both collapsed on regripping, because the planned joint positions stop being useful once a contact slips. The final version uses PPO in 8,192 parallel simulations for 120.1 million steps. Its reward covers reaching the goal, aligning the cube, limiting effort and abrupt commands, and avoiding drops. Nothing rewards staying close to the chunk. [§III-B](https://arxiv.org/pdf/2612.19876v1#page=3)

During training, a separate critic sees privileged simulator state. The actor does not, so following the chunk is its only lead toward the goal. The critic is discarded at test time. The nominal delay is zero with probability 0.3 and otherwise drawn from anywhere up to 1000 ms. With probability 0.4 the scheduler also waits another 6–36 ticks before asking, which gives the network practice with an empty buffer. Friction and pushes vary, but the object is always a cube. The main delay, request-spacing and transfer tests reuse one frozen checkpoint. On an Apple M3 CPU, a full Sys0.5 tick takes 0.095 ms of the 50 ms control period. [Training settings](https://arxiv.org/pdf/2612.19876v1#page=8) · [Table V](https://arxiv.org/pdf/2612.19876v1#page=9)

[REVEAL’s waiting controller](/paper/p/2612.16866/) faces a similar silence, with a five-second VLM reply during in-hand reorientation. It receives an estimated object pose and was tested on a physical hand. Reading the two together shows what Sys0.5 gives up by relying on joint signals alone.

## Evidence

Every result is simulated. The six scenes are Nominal, Low Friction, Strong Pulse (a short push), Blackout, Wrong Direction (20% of requests carry a corrupted goal) and Goal Flip (the goal turns by 180° mid-trial). **Overwrite** plays each chunk as received. **A2C2-style** learns a correction with matched PPO but limits it to ±0.35 and switches it off when the targets run out. **TTAC-style** uses the nominal simulator to line the chunk up with its arrival time. The authors add “-style” because these are approximations of the published methods. A trial counts as a primary success if it reaches a goal at least once. Blackout and Goal Flip count only goals reached after the interruption. [Comparison rules](https://arxiv.org/pdf/2612.19876v1#page=4)

| Simulated LEAP Hand condition | Sys0.5 | Overwrite | A2C2-style | TTAC-style | Source |
| --- | --- | --- | --- | --- | --- |
| Cube, no delay, requests at least 12 ticks apart | 74.3% | 77.2% | 76.9% | **78.0%** | [Table I note](https://arxiv.org/pdf/2612.19876v1#page=4) |
| Cube, 250 / 500 / 1000 ms, next request on arrival | 65.0 / **52.8** / **24.4**% | 53.5 / 40.9 / 9.6% | 49.8 / 40.2 / 8.5% | **75.4** / 16.1 / 0.0% | [Table I](https://arxiv.org/pdf/2612.19876v1#page=4) |
| Four unseen objects, 250 / 500 / 1000 ms | 50.0 / 40.8 / 19.0% | 38.5 / 27.5 / 7.1% | 38.2 / 29.0 / 9.6% | **55.8 / 48.9 / 28.2**% (replanning version) | [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11) |
| Altered hand hardware, 250 / 500 / 1000 ms | **43.3** / **38.9** / **23.3**% | 40.0 / 37.8 / 15.6% | 36.7 / **38.9** / 21.1% | 14.4 / 8.9 / 7.8% (replanning version) | [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11) |

The cube rows use 90 trials in each of six scenes, the unseen objects 180 trials each, and the altered hand 90 trials. Averaging the second row over its three delays gives the headline 47.4% against 34.7%.

### Whose success changed when requests were cut?

The abstract highlights a 17.6-point lead with 45% fewer requests. To get there, Sys0.5 and both baselines had to leave at least 12 ticks between requests at 250 ms instead of asking again as soon as a chunk arrived. Sys0.5 itself rose from 61.7% to 66.3%, a 4.6-point gain whose 95% interval runs from −0.2 to +9.3. Overwrite and A2C2-style started near 52% and 55% (read from the plot), and both ended at 48.7%. Much of the wider lead therefore comes from the baselines losing ground. The result supports the claim that Sys0.5 tolerates sparse guidance. It leaves open whether sparse guidance makes Sys0.5 better. The on-arrival values in this experiment differ by a few points from the 250 ms entries in the table above, and the paper does not explain why. [Fig. 3a](https://arxiv.org/pdf/2612.19876v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.19876v1#page=9)

{% assign pacing = page.figures[1] %}{% include paper-figure.html figure=pacing lang="en" %}

With a five-tick delay and 12-tick spacing, the next chunk lands just as the previous one ends (my calculation, ignoring jitter). At 250 ms, then, slower requests mostly mean playing each chunk through to its last target, long after the snapshot was taken. The long holes appear at 1000 ms, where 12 targets have to cover a wait of about 20 ticks.

Other controllers show the same dependence on schedule. The authors compared Sys0.5 with a trajectory smoother at 20 and 100 Hz, an admittance controller that yields to joint effort, and an MPC that plans in the simulator. At 250 ms with requests on arrival, all four 95% intervals for the difference include zero. With 12-tick spacing Sys0.5 leads by 6.5 to 15.6 points and every interval excludes zero. At 500 and 1000 ms the intervals exclude zero even with requests on arrival. [Table IV](https://arxiv.org/pdf/2612.19876v1#page=9)

### When a simulator or plain playback does better

TTAC-style scores 0.0% at 1000 ms because of its own rule. It drops one target per tick of delay, and 20 ticks use up all 12 targets. A second version simulates through the delay and replans. Averaged over the unseen objects, it beat Sys0.5 at every delay, yet the main cube table includes only the truncated version. Replanning needs a simulator that matches the hand. With index and thumb torque cut by 35%, joint damping doubled and encoder bias added, it fell to 7.8–14.4% at 250–1000 ms, while Sys0.5 stayed at 23.3–43.3%. The learned executor does not depend on an accurate model of the hand. Its margin over Overwrite in this condition was still small, 3.3 points at 250 ms and 1.1 at 500 ms, from 90 trials. [Transfer tests](https://arxiv.org/pdf/2612.19876v1#page=10) · [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11)

{% assign delays = page.figures[2] %}{% include paper-figure.html figure=delays lang="en" %}

Very fresh guidance brings out a different weakness. With no delay and a new request on every arrival, the same checkpoint scored 57.6%, compared with 74.3% at 12-tick spacing. The authors call this low-latency conservatism. Scaling down the executor’s share according to chunk age raised that cube result from 58% to 81%. The same rule scored below full control on an unseen octagonal prism, 35.6% against 43.3% at 500 ms, although that interval includes zero. Chunk age alone does not settle how much the executor should intervene. [Table III](https://arxiv.org/pdf/2612.19876v1#page=8) · [Fig. 3c](https://arxiv.org/pdf/2612.19876v1#page=5)

The paper also replays 16 response-time traces, 11 measured on local models or live APIs and five built as latency profiles. They run from 4 ms for a local ACT policy to 3.6 s for a Gemini endpoint. Only the waiting times come from those models. The chunks still come from the PPO policy. Sys0.5 beat Overwrite and A2C2-style on 15 traces when its requests were 12 ticks apart. With requests on arrival it led both on 12 by my count, and on the ACT trace it scored 38.9% against 72.9% for Overwrite. For that row the table lists 83% fewer requests than Overwrite, which suggests that the baselines were asking on arrival and that controller and schedule changed together. Beyond one second, the paced Sys0.5 kept the cube in hand in 79.9–87.5% of episodes but reached a goal in only 2.1–13.2%. [Table VI](https://arxiv.org/pdf/2612.19876v1#page=10)

### Holding the cube and turning it

Feedback rate had a large effect in the two scenes reported. At 1000 ms, slowing sensing and control from 20 to 5 Hz cost 21.1 points in Low Friction and 12.2 in Strong Pulse. The value of servo effort is less clear. Hiding it cost 6.5 points with no delay (95% interval 0.7 to 12.0), and no effect was resolved at long delays. The authors’ explanation is that the 16-frame history already encodes effort. Both input ablations use a single 30-million-step training seed. [Table II](https://arxiv.org/pdf/2612.19876v1#page=4) · [Ablation setup](https://arxiv.org/pdf/2612.19876v1#page=8)

The upstream policy still sets how much gets done. Pairing one frozen executor with four progressively stronger PPO checkpoints raised success at 1000 ms from 2.6% to 36.3% using 24-target chunks. Overwrite also climbed, to 28.1%. The authors also trained an executor on several objects. On the four unseen objects at 1000 ms it kept hold more often than the cube-trained one (96.0% against 91.4%) but reached a goal less often (8.3% against 19.0%). Ranked by survival alone, the executor that makes less progress would have come first. [Fig. 3b and §IV-C](https://arxiv.org/pdf/2612.19876v1#page=5) · [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11)

## Further Analysis

The part to reuse is the interface. The executor receives joint targets along with their age and the number remaining, learns from the physical outcome, and keeps full control when the buffer is empty. Reporting survival next to success, and giving every controller the same request schedule, would make other work on delayed policies easier to judge. Whether the interface holds up with a VLA is untested. The chunks here come from a policy with perfect state, rolled out in nominal physics. [LIBERO-Dynamic, which tests π₀.₅ under a measured 147 ms delay](/paper/p/2610.24579/), shows how an actual VLA copes with late actions on moving objects. [§V](https://arxiv.org/pdf/2612.19876v1#page=5)

**Limitation (authors).** There is no live robot–API loop, the baselines approximate published methods, and request counts do not measure VLA compute. Reward sensitivity is untested, and the executor cannot switch tasks while guidance is silent. [§V](https://arxiv.org/pdf/2612.19876v1#page=5)

**Limitation (my reading).** The main checkpoint comes from one training seed. At 1000 ms, three seeds trained for 30 million steps averaged 16.2 ± 3.1%. Training one of them for 120 million steps took it from 12.6% to 22.2%, and that is the main checkpoint (24.4% in Table I). The long-delay numbers therefore depend on a training budget that was checked on only one seed. [Table III](https://arxiv.org/pdf/2612.19876v1#page=8)

**Proposed check.** Eq. 2 sets the executor’s share separately for active targets and for gaps, and the authors tested shares of 0.25 to 1 while targets remain. Setting that share to 0 until the chunk runs out and to 1 afterward, at 500 and 1000 ms, would separate the gain from filling gaps from the gain from correcting stale targets. [Eq. 2](https://arxiv.org/pdf/2612.19876v1#page=3)

### Related Papers

- [How RUABench weighs reasoning time against a moving target](/paper/p/2612.25287/)
- [How overlapping inference and motion affects Jetson energy use](/paper/p/2612.12567/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 원격 policy는 답을 보내기까지 1초 가까이 걸리기도 한다. 손안에서는 손끝이 물체를 받치는 상태가 수십 ms 만에 바뀌기 때문에, 마지막으로 받은 action chunk의 joint target은 손가락이 따라가기도 전에 낡을 수 있다.
- **기여.** Sys0.5는 원격 policy를 그대로 두고 parameter가 31만 9천 개인 작은 executor를 추가한다. 이 executor가 늦게 온 target과 손의 관절 신호를 함께 읽고, 실제로 보낼 명령을 초당 20번 정한다.
- **Novelty.** Executor는 cube도 목표 자세도 보지 못한다. Chunk를 잘 따라갔는지가 아니라 과제 결과를 reward로 삼아 RL로 학습한다. Chunk의 명령을 완전히 뒤집을 수 있고, target이 다 떨어진 뒤에도 명령을 계속 만든다.
- **검증.** 시뮬레이션의 16-DoF LEAP Hand로 cube를 목표 방향까지 돌리는 과제를 시험했다. 지연 250–1000 ms의 평균 success rate는 47.4%였고, 받은 chunk를 그대로 재생하면 34.7%였다. 지연마다 여섯 장면에서 90회씩 같은 조건으로 짝지어 비교했다.
- **한계.** VLA 대신 시뮬레이터 상태를 읽는 PPO policy를 상위에 두었고, 실물 손에서는 시험하지 않았다. 지연이 없으면 그대로 재생하는 편이 더 높았고, 250 ms에서는 시뮬레이터로 chunk를 맞춘 baseline이 앞섰다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

관절이 16개인 네 손가락 로봇 손 LEAP Hand 위에 cube가 놓여 있다고 하자. MuJoCo Playground의 LeapCubeReorient는 이 cube를 돌려 목표 자세와의 각도 오차를 0.1 rad 안으로 줄이는 과제다. 돌리는 동안 손가락은 cube를 놓았다가 다시 잡아야 한다. 저자들이 chunk를 그대로 재생한 431만 step을 조사했더니, 받쳐 주는 손가락이 적은 상태에서 다시 잡는 구간은 전체 시간의 약 3분의 1이었지만 낙하의 99.8%가 이때 일어났다. [§IV-A](https://arxiv.org/pdf/2612.19876v1#page=4)

### 두 층이 주고받는 값

상위 층은 시뮬레이터 상태와 목표를 읽는 고정된 PPO policy다. 요청을 받으면 그 순간의 상태를 snapshot으로 떠서, 평가용 교란이 없는 nominal 시뮬레이터에서 12 또는 24 tick 앞까지 미리 실행한다. 돌려주는 것은 그렇게 얻은 관절 위치뿐이다. 제어 주기가 20 Hz이므로 target 12개는 0.6초 분량이다. 요청은 한 번에 하나만 보낼 수 있고, 답은 최대 1000 ms 늦게 오며 ±30%의 jitter가 붙는다. 영상, 목표 자세, 모델 내부의 feature는 넘기지 않는다. [§III](https://arxiv.org/pdf/2612.19876v1#page=2)

Sys0.5는 50 ms마다 다음 값을 읽는다.

| 입력 | 크기 | 담긴 정보 |
| --- | --- | --- |
| 최근의 관절 위치, 속도, servo effort, 직전 명령 | 16 frame × 64개 값(0.8초) | 손가락이 어떻게 움직이고 힘을 썼는지. Torque 제한을 적용한 값은 전체 step의 약 70%에서 상한에 붙어 있어, 제한하기 전의 effort를 쓴다. |
| 앞으로의 joint target 12개와 현재 관절 위치와의 차이 | 각각 12 × 16 | Chunk가 손가락을 보내려는 방향 |
| 현재 target을 servo step으로 바꾼 값 a_slow | [−1, 1] 범위의 16개 값 | 그대로 재생했다면 지금 나갔을 명령. Chunk를 다 쓰면 0이 된다. |
| 남은 target 수, snapshot 이후 지난 tick 수, chunk 안에서의 위치 | 숫자 두 개와 index 하나 | 지금 받은 지시가 얼마나 오래됐고 아직 남아 있는지 |

Causal convolution 두 층이 관절 이력을 요약하고, 작은 MLP가 이를 chunk 정보와 합쳐 관절마다 −1과 1 사이의 값 *z*를 낸다. 최종 명령은 **u = clip(a_slow + 2z, −1, 1)**이며, 관절 servo의 target을 얼마나 옮길지를 정규화한 값이다. 앞에 곱한 2 덕분에 executor는 chunk의 명령을 뒤집을 수 있다. 예를 들어 chunk가 어떤 관절에 +0.4를 요구하는데 network가 −0.5를 내면 명령은 −0.6이 되어 반대 방향으로 움직인다. 보정 폭을 ±0.35로 제한했다면 +0.05까지 줄이는 데 그친다(숫자는 필자가 든 예시). [§III-A–B, 식 1](https://arxiv.org/pdf/2612.19876v1#page=3)

### 3초 동안 답이 끊기면 손은 무엇을 하나

평가 장면 여섯 개 중 하나인 Blackout에서는 100–159 tick 동안 요청을 아예 보낼 수 없다. 논문은 규칙만 설명하고 개별 시행의 기록은 싣지 않았다. 아래는 지연이 250 ms이고 jitter가 없으며 마지막 요청을 99 tick에 보냈다고 가정하고, 논문의 규칙을 그대로 적용해 본 과정이다. [Appendix A](https://arxiv.org/pdf/2612.19876v1#page=8)

1. **104 tick, 마지막 chunk가 도착한다.** Snapshot은 이미 5 tick 전의 것이지만 재생은 첫 target부터 시작한다. Sys0.5에는 snapshot이 5 tick 지났다는 것과 chunk의 0번 위치라는 것이 모두 입력된다. 여기에 보정값을 더해 첫 명령을 낸다.
2. **104–115 tick, 아직 target이 남아 있다.** Tick마다 경과 시간과 위치가 1씩 늘고 새 관절 측정값이 이력에 들어온다. 손가락이 target보다 뒤처지거나 effort가 달라지면 다음 보정값도 달라질 수 있다. 받은 chunk 자체는 바뀌지 않는다.
3. **116 tick, target이 떨어진다.** a_slow가 0이 된다. 그대로 재생하는 방식이라면 마지막 설정값에 멈춰 있을 시점이다. Sys0.5에는 chunk의 마지막 target 12개가 계속 보여서 원래 어느 쪽으로 움직이던 중이었는지 참고할 수 있다. 그러나 명령은 이제 clip(2*z*, −1, 1)이므로, 50 ms마다 새로 들어오는 측정값을 보고 network가 혼자 정한다.
4. **116–164 tick, 방향을 알려 주는 곳이 없다.** 이렇게 유리한 시점에 마지막 요청을 보냈어도 공백은 49 tick, 즉 2.45초다. 이때 목표가 바뀌더라도 executor는 알 수 없다. 할 수 있는 일은 cube를 손에서 놓치지 않는 것이다.
5. **165 tick, 새 지시가 온다.** 160 tick에 나간 요청은 그 순간의 cube 상태를 읽는다. 5 tick 뒤 chunk가 도착하면 위치가 0으로 돌아가고, 목표로 향하는 방향도 이 chunk를 통해 다시 들어온다.
6. **채점.** 이 장면에서는 160 tick부터 도달한 목표만 성공으로 치고, 시행은 길어야 500 tick(25초)에 끝난다. 답이 끊기기 전에 목표에 도달한 것은 인정하지 않는다. 공백 중에 cube를 떨어뜨리면 시행은 거기서 끝난다.

논문은 여섯 장면의 평균만 보고하고 Blackout의 결과를 따로 적지 않았다. 따라서 아래 표만으로는 이런 복구가 얼마나 자주 성공하는지 알 수 없다.

### Chunk를 흉내 내지 않고 학습한 이유

Executor가 chunk를 똑같이 따라 하도록 학습시킬 수도 있다. 저자들에 따르면 behavior cloning도, online으로 mean squared error를 줄이는 학습도 다시 잡는 동작에서 무너졌다. 접촉이 한번 미끄러지면 미리 계획한 관절 위치가 더는 맞지 않기 때문이다. 최종 모델은 시뮬레이션 8,192개를 병렬로 돌리며 PPO로 1억 2,010만 step을 학습했다. Reward는 목표 도달, cube 자세의 정렬, effort와 급격한 명령의 억제, 낙하 벌점으로 이루어진다. Chunk에 가깝게 움직였다고 주는 점수는 없다. [§III-B](https://arxiv.org/pdf/2612.19876v1#page=3)

학습할 때만 쓰는 critic은 시뮬레이터의 privileged state를 본다. 명령을 내는 actor는 이를 볼 수 없어서 목표 쪽으로 가려면 chunk를 단서로 삼아야 한다. Critic은 test에서 쓰지 않는다. 기본 지연은 0.3의 확률로 0이고, 나머지는 1000 ms까지의 범위에서 고르게 뽑는다. 또 0.4의 확률로 요청을 6–36 tick 더 미뤄 target이 없는 상황을 연습시킨다. 마찰과 외부 충격도 바꾸지만 물체는 cube 하나뿐이다. 주요 지연 실험, 요청 간격 실험, transfer 실험에는 모두 같은 checkpoint를 고정해 썼다. Apple M3 CPU에서 Sys0.5의 한 tick 계산은 0.095 ms로, 제어 주기 50 ms에 비해 매우 짧다. [학습 설정](https://arxiv.org/pdf/2612.19876v1#page=8) · [Table V](https://arxiv.org/pdf/2612.19876v1#page=9)

[VLM의 답을 기다리는 동안 손을 제어하는 REVEAL](/paper/p/2612.16866/)도 비슷한 공백을 다룬다. 손안에서 물체를 돌리면서 약 5초 걸리는 응답을 기다리는데, 추정한 물체 자세를 입력으로 받고 실물 손에서도 시험했다. 두 글을 비교하면 관절 신호만 쓰는 Sys0.5가 어떤 정보를 포기했는지 알 수 있다.

## 검증 결과

모든 결과는 시뮬레이션에서 얻었다. 여섯 장면은 Nominal, 마찰이 낮은 Low Friction, 잠깐 밀치는 Strong Pulse, Blackout, 요청의 20%에 잘못된 목표가 들어가는 Wrong Direction, 도중에 목표가 180° 돌아가는 Goal Flip이다. **Overwrite**는 받은 chunk를 그대로 재생한다. **A2C2-style**은 같은 조건의 PPO로 보정값을 학습하지만 폭을 ±0.35로 제한하고 target이 떨어지면 보정을 끈다. **TTAC-style**은 nominal 시뮬레이터를 이용해 chunk를 도착 시점에 맞춘다. 원래 논문을 그대로 재현한 것이 아니라 근사한 구현이어서 저자들은 이름에 “-style”을 붙였다. 표의 success rate는 한 시행에서 목표에 한 번 이상 도달한 비율이다. Blackout과 Goal Flip에서는 중단되거나 목표가 바뀐 뒤에 도달한 것만 센다. [비교 방식](https://arxiv.org/pdf/2612.19876v1#page=4)

| 시뮬레이션 LEAP Hand 조건 | Sys0.5 | Overwrite | A2C2-style | TTAC-style | 원문 |
| --- | --- | --- | --- | --- | --- |
| Cube, 지연 없음, 요청 간격 12 tick 이상 | 74.3% | 77.2% | 76.9% | **78.0%** | [Table I 주석](https://arxiv.org/pdf/2612.19876v1#page=4) |
| Cube, 250 / 500 / 1000 ms, 도착하면 바로 다음 요청 | 65.0 / **52.8** / **24.4**% | 53.5 / 40.9 / 9.6% | 49.8 / 40.2 / 8.5% | **75.4** / 16.1 / 0.0% | [Table I](https://arxiv.org/pdf/2612.19876v1#page=4) |
| 처음 보는 물체 4종, 250 / 500 / 1000 ms | 50.0 / 40.8 / 19.0% | 38.5 / 27.5 / 7.1% | 38.2 / 29.0 / 9.6% | **55.8 / 48.9 / 28.2**%(replanning 버전) | [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11) |
| 특성이 바뀐 손, 250 / 500 / 1000 ms | **43.3** / **38.9** / **23.3**% | 40.0 / 37.8 / 15.6% | 36.7 / **38.9** / 21.1% | 14.4 / 8.9 / 7.8%(replanning 버전) | [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11) |

Cube는 여섯 장면에서 90회씩, 처음 보는 물체는 물체마다 180회, 특성이 바뀐 손은 90회 시험했다. 둘째 행을 세 지연에 걸쳐 평균하면 앞에서 말한 47.4%와 34.7%가 나온다.

### 요청을 줄였을 때 누구의 결과가 달라졌나

초록은 요청을 45% 줄이고도 17.6%p 앞섰다는 결과를 내세운다. 250 ms 지연에서 chunk가 도착하자마자 다음 요청을 보내던 방식을 바꿔, Sys0.5와 두 baseline 모두 요청 사이에 최소 12 tick을 두게 한 실험이다. Sys0.5 자체는 61.7%에서 66.3%로 4.6%p 올랐고, 95% 신뢰구간은 −0.2에서 +9.3이다. Overwrite와 A2C2-style은 각각 52%, 55% 안팎(그래프에서 읽은 값)에서 시작해 둘 다 48.7%로 내려갔다. 격차가 벌어진 데에는 baseline이 나빠진 몫이 크다. 이 결과는 지시가 뜸해도 Sys0.5가 잘 버틴다는 근거가 된다. 지시를 줄이면 Sys0.5가 더 좋아지는지는 아직 알 수 없다. 이 실험에서 도착 즉시 요청한 값은 위 표의 250 ms 값과 몇 %p씩 다른데, 논문은 이유를 설명하지 않는다. [Fig. 3a](https://arxiv.org/pdf/2612.19876v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.19876v1#page=9)

{% assign pacing = page.figures[1] %}{% include paper-figure.html figure=pacing lang="ko" %}

지연이 5 tick이고 요청 간격이 12 tick이면, 앞 chunk가 끝나는 순간 다음 chunk가 도착한다(jitter를 뺀 필자의 계산). 그러니 250 ms에서 요청을 줄인다는 것은 대체로 snapshot이 한참 지난 뒤에도 chunk를 마지막 target까지 재생한다는 뜻이다. 긴 공백은 target 12개로 약 20 tick을 버텨야 하는 1000 ms에서 생긴다.

다른 controller와 비교해도 요청 방식에 따라 결과가 갈린다. 저자들은 20 Hz와 100 Hz의 trajectory smoothing, 관절 effort에 따라 물러서는 admittance controller, 시뮬레이터 안에서 계획하는 MPC를 Sys0.5와 짝지어 비교했다. 250 ms에서 도착 즉시 요청하면 네 비교 모두 차이의 95% 신뢰구간에 0이 들어간다. 간격을 12 tick으로 늘리면 Sys0.5가 6.5–15.6%p 앞서고 모든 구간이 0을 벗어난다. 500 ms와 1000 ms에서는 도착 즉시 요청해도 구간이 0을 벗어난다. [Table IV](https://arxiv.org/pdf/2612.19876v1#page=9)

### 시뮬레이터나 단순 재생이 나은 조건

TTAC-style이 1000 ms에서 0.0%인 것은 이 방식의 규칙 때문이다. 지연된 tick 수만큼 target을 버리는데, 20 tick이 지나면 12개가 모두 사라진다. 지연된 시간만큼 시뮬레이션을 진행한 뒤 다시 계획하는 버전은 달랐다. 처음 보는 물체 4종의 평균에서는 모든 지연에 걸쳐 Sys0.5보다 높았는데, cube 결과를 모은 Table I에는 target을 버리는 버전만 실렸다. 다만 replanning은 예측에 쓰는 시뮬레이터가 움직일 손과 맞아야 통한다. 검지와 엄지의 torque를 35% 낮추고 관절 damping을 두 배로 올리고 encoder bias를 더하자 이 방식은 250–1000 ms에서 7.8–14.4%로 떨어졌고, Sys0.5는 23.3–43.3%를 유지했다. 학습한 executor는 손의 정확한 모델에 기대지 않아도 된다. 그래도 이 조건에서 Overwrite보다 앞선 폭은 250 ms에서 3.3%p, 500 ms에서 1.1%p로 작고, 시험도 90회뿐이다. [Transfer 실험](https://arxiv.org/pdf/2612.19876v1#page=10) · [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11)

{% assign delays = page.figures[2] %}{% include paper-figure.html figure=delays lang="ko" %}

지시가 아주 빨리 들어올 때는 다른 약점이 나타난다. 지연 없이 chunk가 올 때마다 새로 요청하면 같은 checkpoint가 57.6%에 그쳐, 12 tick 간격의 74.3%보다 낮다. 저자들은 이를 low-latency conservatism이라고 부른다. Chunk가 얼마나 오래됐는지에 따라 executor의 비중을 줄이는 규칙을 쓰면 같은 조건의 cube 결과가 58%에서 81%로 오른다. 그런데 처음 보는 팔각기둥에서는 500 ms에서 이 규칙이 35.6%, executor에 전부 맡긴 쪽이 43.3%였다(차이의 신뢰구간은 0을 포함한다). Chunk가 얼마나 오래됐는지만 보고 executor의 개입 정도를 정하기는 어렵다. [Table III](https://arxiv.org/pdf/2612.19876v1#page=8) · [Fig. 3c](https://arxiv.org/pdf/2612.19876v1#page=5)

저자들은 응답 시간 기록 16개도 재현했다. 로컬 모델과 실제 API에서 잰 것이 11개, 지연 profile로 만든 것이 5개이며, 로컬 ACT policy의 4 ms부터 Gemini endpoint의 3.6초까지 걸쳐 있다. 여기서 가져온 것은 기다리는 시간뿐이고 chunk는 여전히 PPO policy가 만든다. Sys0.5의 요청 간격을 12 tick으로 두면 15개 기록에서 Overwrite와 A2C2-style을 모두 앞선다. 도착 즉시 요청하면 둘 다 앞서는 기록은 12개이고(필자의 집계), ACT 기록에서는 38.9%로 Overwrite의 72.9%에 크게 못 미친다. 표에는 이 행의 요청이 Overwrite보다 83% 적다고 나온다. Baseline은 도착 즉시 요청한 것으로 보이므로, controller와 요청 방식이 함께 바뀐 비교로 읽어야 한다. 응답이 1초를 넘으면 12 tick 간격의 Sys0.5도 cube를 놓치지 않은 episode는 79.9–87.5%지만 목표에 도달한 episode는 2.1–13.2%에 그친다. [Table VI](https://arxiv.org/pdf/2612.19876v1#page=10)

### 놓치지 않는 것과 돌리는 것

Feedback을 받는 주기는 저자들이 보고한 두 장면에서 큰 차이를 냈다. 1000 ms 지연에서 센서를 읽고 명령을 내는 속도를 20 Hz에서 5 Hz로 낮추자 Low Friction에서 21.1%p, Strong Pulse에서 12.2%p가 떨어졌다. Servo effort의 효과는 그만큼 뚜렷하지 않다. 이 입력을 가리면 지연이 없을 때 6.5%p 낮아졌지만(95% 신뢰구간 0.7–12.0), 지연이 길 때는 차이를 확인하지 못했다. 저자들은 16 frame의 이력에 effort 정보가 이미 담겨 있기 때문이라고 설명한다. 입력을 하나씩 뺀 두 실험은 모두 3천만 step을 학습한 seed 하나로 했다. [Table II](https://arxiv.org/pdf/2612.19876v1#page=4) · [Ablation 조건](https://arxiv.org/pdf/2612.19876v1#page=8)

과제를 얼마나 진척시킬지는 여전히 상위 policy에 달려 있다. Executor를 고정하고 상위 PPO를 더 많이 학습한 checkpoint로 네 단계에 걸쳐 바꾸자, 24-target chunk를 쓴 1000 ms 실험의 success rate가 2.6%에서 36.3%로 올랐다. Overwrite도 28.1%까지 올랐다. 저자들은 여러 물체로 학습한 executor도 만들었다. 처음 보는 물체 4종의 1000 ms 실험에서 이 executor는 cube로만 학습한 쪽보다 물체를 끝까지 놓치지 않은 비율이 높았지만(96.0% 대 91.4%), 목표에 도달한 비율은 낮았다(8.3% 대 19.0%). 낙하 여부만 비교했다면 과제를 덜 해낸 executor가 더 좋아 보였을 것이다. [Fig. 3b와 §IV-C](https://arxiv.org/pdf/2612.19876v1#page=5) · [Table VII](https://arxiv.org/pdf/2612.19876v1#page=11)

## 추가 분석

가져다 쓸 만한 것은 두 층 사이의 interface다. Executor는 joint target과 함께 그 target이 얼마나 오래됐고 몇 개 남았는지를 받는다. 학습은 물리적 결과로 하고, buffer가 비면 명령을 전부 맡는다. 지연된 policy를 다루는 다른 연구에서도 낙하하지 않은 비율과 success rate를 나란히 보고하고 모든 controller의 요청 방식을 맞추면 결과를 판단하기 쉬워진다. VLA를 연결해도 이 interface가 통하는지는 아직 모른다. 여기서 쓴 chunk는 상태를 정확히 아는 policy가 nominal 시뮬레이터에서 미리 실행해 만든 것이다. VLA가 지연 속에서 움직이는 물체를 어떻게 다루는지는 [π₀.₅를 147 ms 지연으로 시험한 LIBERO-Dynamic](/paper/p/2610.24579/)에서 볼 수 있다. [§V](https://arxiv.org/pdf/2612.19876v1#page=5)

**한계(저자).** 로봇과 API를 실시간으로 연결한 실험이 없고, baseline은 기존 방법을 근사한 것이며, 요청 횟수가 곧 VLA의 계산량은 아니다. Reward를 바꿨을 때의 영향은 시험하지 않았다. 새 지시가 오지 않는 동안에는 executor가 과제를 바꿀 수 없다. [§V](https://arxiv.org/pdf/2612.19876v1#page=5)

**한계(필자의 판단).** 주요 결과는 training seed 하나에서 나왔다. 1000 ms에서 3천만 step을 학습한 seed 세 개의 평균은 16.2 ± 3.1%였다. 그중 한 seed는 1억 2천만 step을 학습하자 12.6%에서 22.2%로 올랐고, 이것이 주 결과에 쓴 checkpoint다(Table I에서는 24.4%). 긴 지연에서의 수치는 학습량에 따라 크게 달라지는데, 그 효과를 확인한 seed가 하나뿐이다. [Table III](https://arxiv.org/pdf/2612.19876v1#page=8)

**확인 제안.** 식 2에서는 target이 남아 있을 때와 떨어졌을 때 executor의 비중을 따로 정할 수 있고, 저자들은 target이 남아 있을 때의 비중을 0.25부터 1까지 시험했다. Chunk가 끝날 때까지는 0, 그 뒤에는 1로 두고 500 ms와 1000 ms에서 비교하면 공백을 메워 얻은 이득과 낡은 target을 고쳐 얻은 이득을 나눠 볼 수 있다. [식 2](https://arxiv.org/pdf/2612.19876v1#page=3)

### 관련 논문

- [RUABench에서 추론 시간과 물체의 움직임이 성공에 미치는 영향](/paper/p/2612.25287/)
- [추론과 동작을 겹쳐 실행할 때 Jetson의 에너지 소비 변화](/paper/p/2612.12567/)
