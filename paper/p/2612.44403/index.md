---
layout: paper-brief
nav_exclude: true
section: paper
title: "ACA: Adaptive Action Chunking for Efficient Vision-Language-Action Asynchronous Inference"
description: "On LIBERO, ACA cut π₀.₅ task time from 37.33 to 24.30 seconds. Naive Async was faster still, but its success rate was 2.35 percentage points lower."
paper_id: arxiv:2612.44403
permalink: /paper/p/2612.44403/
comment_id: paper-2612.44403
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Sifan Zhou", "Ao Li", "Hongbo Gao", "Yicheng Tang", "Yumeng Ji", "Zefan Feng", "Jianing Yang", "Chenyang Ma", "Hanbin Zhao", "Zhi Tao", "Fengyu Yang"]
affiliations: ["Unix AI", "Xi’an Jiaotong University", "University of Sydney", "Shanghai Jiao Tong University", "Harbin Institute of Technology", "University of Oxford", "Zhejiang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44403v1
aliases: ["ACA", "Adaptive Action Chunking", "Tail Activity", "ARX X5", "Naive Async", "Real-Time Chunking"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44403v1
  - label: Project
    url: https://ai-lionel.github.io/ACA/
summary: "ACA chooses how many actions to execute and when to take the next camera image while the arm is still moving. On LIBERO, π₀.₅ took 24.30 seconds per episode versus 37.33 with synchronous five-action chunks, and gained 2.35 percentage points in success over a faster asynchronous baseline."
summary_ko: "ACA는 실행할 action 수를 고른 뒤 팔이 움직이는 동안 다음 영상을 언제 찍을지 정한다. LIBERO에서 π₀.₅의 동기식 Fixed-5를 ACA로 바꾸면 평균 task time이 37.33초에서 24.30초로 줄고, 더 빠른 비동기 baseline과 비교하면 success rate가 2.35%p 높다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.controller, goal.control-responsiveness, goal.inference-acceleration]
featured_tags: [execution.action-chunking, execution.asynchronous-inference, mechanism.flow-matching, lineage.pi0-5-based, evalenv.real-robot]
conditions:
  - label: "ACA · calibrating the activity budget on 64 traces from four π₀.₅ LIBERO episodes"
    source: "§3.2 and Appendix C.1, Eqs. 5–11 and 23–25, Table 6, PDF pp. 3–4, 13"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, execution.action-chunking, evalenv.simulation, bench.libero, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, dataquality.calibration, repro.hyperparameters, repro.seeds]
  - label: "ACA with π₀.₅ · four LIBERO suites, 6,000 episodes, execution and handover timing"
    source: "§§3–4, Tables 1, 7–8, Figs. 3–4, Appendices A, C–G, PDF pp. 3–8, 12–15, 19"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, mechanism.iterative-refinement, inference.multi-step, role.executor, agent.replanning, execution.action-chunking, execution.receding-horizon, execution.asynchronous-inference, execution.closed-loop, evalenv.simulation, bench.libero, modality.language, modality.proprioception, cameraview.multi-view, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation, repro.hyperparameters, repro.seeds, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "ACA on LIBERO-Long · Task 0, putting alphabet soup and tomato sauce in the basket"
    source: "Appendix G and Fig. 10, PDF pp. 15, 19"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero, task.grasping, task.pick-and-place, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, protocol.qualitative-demo, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "LIBERO · π₀.₅ with synchronous Fixed-5 and Fixed-10, 6,000 episodes per method"
    source: "§4.1, Tables 1, 4, 7–8 and Fig. 4, PDF pp. 5–7, 15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, adapt.frozen-backbone, execution.action-chunking, execution.closed-loop, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "LIBERO · π₀.₅ with RTC, five actions and prefix guidance weight 5"
    source: "§4.1, Tables 1, 7–8 and Fig. 4, PDF pp. 6–7, 15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, adapt.frozen-backbone, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "LIBERO · π₀.₅ with synchronous adaptive prefixes from AutoHorizon or AAC"
    source: "§4.1, Tables 1, 7–8 and Fig. 4, PDF pp. 6–7, 15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, adapt.frozen-backbone, execution.action-chunking, execution.closed-loop, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "LIBERO · π₀.₅ with Naive Async, immediate requests and five actions"
    source: "Table 4 and §4.2, PDF pp. 7–8"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate, metric.cycle-time]
  - label: "LIBERO · π₀.₅, immediate requests with adaptive length or scheduled requests with length five"
    source: "Table 4 and §4.2, PDF pp. 7–8"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate, metric.cycle-time]
  - label: "ACA with GR00T N1.7 · separate LIBERO suite checkpoints, evaluating the first 16 of 40 positions"
    source: "Table 1 and Appendix E.1, PDF pp. 6, 14"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.asynchronous-inference, execution.closed-loop, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, repro.hyperparameters, metric.success-rate, metric.cycle-time]
  - label: "LIBERO · GR00T N1.7 with Native-8, fixed lengths 2, 4, 12 and 16, AutoHorizon or AAC"
    source: "Table 1 and Appendix E.1, PDF pp. 6, 14"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
  - label: "LIBERO · GR00T N1.7 with RTC"
    source: "Table 1 and Appendix E.1, PDF pp. 6, 14"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
  - label: "ACA with π₀.₅ on LIBERO-Pro · language, object, position and task perturbations"
    source: "Table 2, Fig. 6 and Appendix E.1, PDF pp. 6, 14–15"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, probe.input-perturbation, robust.object-perturbation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "LIBERO-Pro · π₀.₅ with Fixed-5, Fixed-10, AutoHorizon or AAC"
    source: "Table 2, Fig. 6 and Appendix E.1, PDF pp. 6, 14–15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, execution.action-chunking, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.multiple-seeds, probe.input-perturbation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "LIBERO-Pro · π₀.₅ with RTC"
    source: "Table 2, Fig. 6 and Appendix E.1, PDF pp. 6, 14–15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.multiple-seeds, probe.input-perturbation, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "ACA with π₀.₅ · RoboCasa365, 90 Atomic Seen and 80 episodes in each Composite split"
    source: "§4.1 and Table 3, PDF pp. 5, 7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.seen, exposure.held-out, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa365 · π₀.₅ with Fixed-5, Fixed-10, AutoHorizon or AAC"
    source: "§4.1 and Table 3, PDF pp. 5, 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, execution.action-chunking, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa365 · π₀.₅ with RTC"
    source: "§4.1 and Table 3, PDF pp. 5, 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "ARX X5 · 100 leader–follower demonstrations per task to adapt π₀.₅"
    source: "§4.1 and Appendix E.3, PDF pp. 5, 14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, adapt.full-fine-tuning, learning.imitation-learning, traincoverage.single-task-training, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.fine-tuning-source, collectionmethod.teleoperation, dataunit.trajectory, repro.hyperparameters]
  - label: "ARX X5 · π₀.₅ with ACA, Fruit-to-Pot, Cube-to-Cup and Stack Cups, 50 trials per task"
    source: "§§4.1 and 4.3, Table 5, Figs. 5 and 11, Appendix E.3, PDF pp. 5, 8, 14, 20"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, cameraview.multi-view, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "ARX X5 · baseline π₀.₅ on the same three tasks, 50 trials per task"
    source: "§§4.1 and 4.3, Table 5 and Appendix E.3, PDF pp. 5, 8, 14"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, cameraview.multi-view, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.44403/images/aca.png
    alt:
      en: "A frozen VLA supplies actions and intermediate states to a length selector, then a scheduler picks a launch offset."
      ko: "고정한 VLA의 action과 중간 상태를 보고 실행 길이를 고른 다음 scheduler가 다음 호출의 offset을 정하는 구조."
    caption:
      en: "The green row fixes the length at five. The purple row illustrates a request after three actions. Follow the scissors below to see why two rows of the incoming prediction expire."
      ko: "초록색 단계에서 다섯 개를 실행하기로 정하고 보라색 단계에서 세 개를 마친 뒤 호출하는 예다. 아래쪽 가위 표시를 따라가면 새 예측의 두 행이 만료되는 이유가 보인다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.44403v1#page=4
  - image: /paper/p/2612.44403/images/basket.png
    alt:
      en: "Front and wrist views as the arm moves two groceries into a basket, with a plot of the chosen prefix lengths."
      ko: "두 물건을 바구니로 옮기는 동안의 정면과 손목 영상, 각 구간에서 선택한 prefix 길이를 그린 그래프."
    caption:
      en: "The staircase gives each selected length K. Read the width of the last step against the horizontal axis. Only four actions fit before success even though its height is seven."
      ko: "계단 높이는 선택한 길이 K다. 맨 끝 계단의 폭을 가로축과 맞춰 보면 높이는 7이지만 네 개를 실행하고 성공한 것을 알 수 있다."
    locator: "Fig. 10 · Task 0 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.44403v1#page=19
  - image: /paper/p/2612.44403/images/boundary-wait.png
    alt:
      en: "Mean boundary waits for six execution strategies in four LIBERO suites, pooled waits and their share of task time."
      ko: "LIBERO 네 suite에서 여섯 실행 방식의 평균 boundary wait과 전체 평균, 총 task time 중 대기 비중."
    caption:
      en: "Panel e sums waits within each episode before taking the mean. Panel f divides total waiting by total task time. In Spatial, panel a, RTC spends less time waiting than ACA."
      ko: "패널 e는 episode마다 기다린 시간을 모두 더한 뒤 평균을 내고, f는 전체 대기 시간을 전체 task time으로 나눈다. 패널 a의 Spatial에서는 RTC가 ACA보다 덜 기다린다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.44403v1#page=7
  - image: /paper/p/2612.44403/images/fruit-to-pot.png
    alt:
      en: "Paired scene and wrist RGB images of an ARX X5 moving a pink fruit, then a yellow one, into a pot."
      ko: "ARX X5가 분홍색 과일과 노란색 과일을 차례로 냄비에 넣는 장면을 외부와 손목의 RGB camera로 기록한 모습."
    caption:
      en: "At frame 560 the first fruit is in the pot. Follow the yellow fruit in the wrist view at 760 and 920, then check where both fruits and the arm end up at 1320."
      ko: "560번 frame에서 첫 과일이 냄비에 들어간다. 760번과 920번 손목 영상에서 노란 과일을 따라간 뒤 1320번에서 두 과일과 팔의 위치를 확인해 보자."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.44403v1#page=8
---

## At a Glance

- **Problem.** An arm can keep moving while its policy plans the next motion. Start too late and the arm runs out of commands. Start too early and the policy misses a more recent view.
- **Contribution.** Adaptive Action Chunking (ACA) chooses how far the robot will move on the current prediction, then picks the moment to look again within that motion.
- **Novelty.** ACA sums the changes in successive actions near the end of one flow matching trajectory, keeping the longest sequence within a fixed budget. Recent timings tell the controller how much of that motion to reserve for the next call.
- **Evidence.** Across three physical tasks on an ARX X5, adding ACA to π₀.₅ raised success from 98 to 107 in 150 attempts and reduced mean task time from 31.89 to 19.24 seconds.
- **Limitation.** Counting completed commands cannot establish how far the gripper or an object actually moved. An unexpected change can invalidate the next prediction before the arm uses it.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Two items and one last trip to the basket

The arm has already put one item in the basket. At action 186 the wrist camera looks back over the groceries. At 224 the front camera shows the second item in the air. When should the controller capture the next view to help it finish the placement? Waiting until the arm stops to take that picture would leave it idle for a full policy call. Taking it as soon as the arm starts moving would miss some of the lift. [LIBERO-Long, Task 0](https://arxiv.org/pdf/2612.44403v1#page=19)

{% assign basket = page.figures[1] %}{% include paper-figure.html figure=basket lang="en" %}

In this simulation the instruction is to put both the alphabet soup and the tomato sauce in the basket. At the first call the controller waits for a prediction. The frozen vision-language-action policy π₀.₅ takes the instruction, robot state and two 256 × 256 views, front and wrist. It proposes ten actions at once, an **action chunk**. The execution index counts actions already completed, starting at zero. Every prediction carries the index at which its inputs were captured, called its anchor. This lets the arm keep moving during later calls. [§3.1](https://arxiv.org/pdf/2612.44403v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.44403v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2612.44403v1#page=14)

### How many commands can the arm use?

The policy makes ten flow matching updates to refine the whole proposal. One update can change all ten commands. The original decoder still receives the final state. ACA also saves states 7 through 10, each with ten rows and seven action coordinates in the model’s normalized space. The paper gives no physical units or reference frame for the individual coordinates. [Eqs. 1–6](https://arxiv.org/pdf/2612.44403v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.44403v1#page=12)

Pick one row. Subtract its values at update 7 from those at update 8. Divide each difference by that coordinate’s development-set standard deviation, floored at 0.001, plus a small stabilizer of 10⁻⁸. Take the root mean square across the seven coordinates. Repeat for 8 to 9 and 9 to 10, then average the three magnitudes. The authors call this **tail activity**. A large value means the model was still revising that command late in generation. Even a command that barely changes can miss the object.

ACA uses one such number per row. It adds them in execution order and keeps the longest available prefix whose sum stays within a fixed budget B. For π₀.₅ on LIBERO the authors collected 16 predictions in each of four development episodes, aligned them with the progress of the arm and summed the first five usable activities in each. They tried three percentiles of those 64 sums with three different weights on late arrivals. All nine combinations solved eight selection cases. The fastest used the 95th percentile, B ≈ 2.166, and a weight of four on delays. That percentile describes the sums in those traces. It gives no probability that a grasp will succeed. [Appendix C.1 and Table 6](https://arxiv.org/pdf/2612.44403v1#page=13)

This approach needs access to intermediate states but adds no training loss or extra sample to score a prediction. Another way to choose the prefix is to [train PlanSpan on the final outcome of each attempt](/paper/p/2612.36206/). Its training signal can arrive long after the decision to take another look.

### Why ask at 13 and switch at 17?

The basket recording shows selected lengths. For the arithmetic of a single handover, the authors give a **separate worked example** in [Appendix B](https://arxiv.org/pdf/2612.44403v1#page=12). It uses a smaller illustrative budget and a different launch offset from the opening diagram.

| Decision | What the controller knows | Consequence |
| --- | --- | --- |
| Align the current prediction | Anchor 10, current index 12, horizon 10 | Skip two expired rows. Eight remain. |
| Choose the prefix | Activities start at 0.10, 0.15, 0.10, 0.20, 0.20, 0.10 | Five sum to 0.75. Six reach 0.85 and exceed B = 0.80. |
| Fix the handover | All activities are nonnegative | A longer prefix cannot fit. Execute five and switch at 12 + 5 = 17. |

A launch offset b counts how many of the five actions should finish before the next camera capture. At 0.10 seconds per action, offset one leaves 0.40 seconds of motion to overlap with inference. For each recent request, the scheduler charges four times any delay beyond that window and once for any time the finished result would sit in a buffer. Request latency includes preparing the observation and returning both the decoded commands and their activities. [Eq. 12](https://arxiv.org/pdf/2612.44403v1#page=4) · [Eqs. 13–16](https://arxiv.org/pdf/2612.44403v1#page=5)

For the four sample durations of 0.22, 0.29, 0.33 and 0.36 seconds, offset one brings all four results in early. Their average buffer time is 0.10 seconds. Wait one more action before asking and only 0.30 seconds remain. The first two results would sit for 0.08 and 0.01 seconds. The other two would arrive 0.03 and 0.06 seconds late. The average cost becomes (0.08 + 0.01 + 4 × 0.03 + 4 × 0.06) / 4 = 0.1125 seconds. Across offsets zero through four the costs are 0.20, 0.10, 0.1125, 0.40 and 0.80 seconds. ACA chooses the earliest minimum.

So the controller finishes one action, takes fresh images and robot state at index 13 and submits the only pending call. It keeps executing the old prediction up to index 17, even if the new result is ready sooner. If the remaining four actions take 0.40 seconds, a 0.36-second response waits in the buffer for 0.04 seconds. With a 0.46-second response, the arm waits for 0.06 seconds. In both cases the controller discards the first four rows of the new prediction because four actions finished between capture and handover. The longer wait ages the observation without advancing the index. [Appendices A.2 and B](https://arxiv.org/pdf/2612.44403v1#page=12)

Why charge four times as much for waiting? Assume latency has a finite mean and the same distribution at every offset. If overlap could take any duration, the best overlap is the 4 / (4 + 1) quantile of latency. That is the 80th percentile. It answers a different question from the 95th percentile used to set B. The actual scheduler tests integer offsets. If even an immediate launch leaves too little time, the robot waits. The cost measures buffering and delay directly, so the quality of an aging image never enters the calculation. [§3.3, Eq. 17](https://arxiv.org/pdf/2612.44403v1#page=5)

### What can end a chunk?

Back at index 17, six usable rows remain. ACA starts a fresh sum with the fifth row of the incoming prediction. If every row has expired or even the first available command exceeds the budget, the controller takes a new snapshot at the same index and requests a synchronous prediction. The LIBERO configuration allows eight retries per decision before reporting planning failure. It keeps the budget fixed throughout. A stalled wrist illustrates the limit of counting commands alone. [When to Revisit a Decision checks how far the wrist actually traveled before skipping a lift](/paper/p/2611.35684/). [ACA, Appendix A.3](https://arxiv.org/pdf/2612.44403v1#page=12) · [Algorithm 1](https://arxiv.org/pdf/2612.44403v1#page=14)

Back at the basket, the benchmark checks for success or the action limit after each command. The 46th and final chunk starts at index 257 with seven actions selected. Both items are in the basket at 261, so only four run. The episode ends there, well inside the 520-action limit. Any pending result is collected for logging and discarded. The recording gives no per-call latency trace for this particular placement. The authors also point out that saving images can change when requests run. [§4.1](https://arxiv.org/pdf/2612.44403v1#page=5) · [Appendix G](https://arxiv.org/pdf/2612.44403v1#page=15)

## Evidence

### How much time did the arm spend waiting?

In LIBERO simulation, each of four suites contributes ten tasks, 50 starting states per task and three seed pairs, giving 6,000 episodes per method for π₀.₅. The main comparison uses the same frozen checkpoint and matched cases. The authors measure elapsed time from the first settled observation through the terminal action. Episodes that time out count as failures and remain in the time average. Reset, warmup and collection of pending results after termination fall outside the clock. The full set includes the case IDs used during calibration. [§4.1 and Eq. 18](https://arxiv.org/pdf/2612.44403v1#page=6) · [Appendices C and E](https://arxiv.org/pdf/2612.44403v1#page=13)

{% assign waiting = page.figures[2] %}{% include paper-figure.html figure=waiting lang="en" %}

Synchronous Fixed-5 spends 13.366 seconds per episode waiting between chunks. ACA spends 0.268 seconds there. The difference of 13.098 seconds nearly matches the 13.03 seconds saved over the whole episode. A small total can still hide frequent pauses. In the ACA runtime trace, 46,373 of 165,516 nonterminal handovers involve a wait, or 28.02%. Those waits average 34.63 ms each. The trace records no synchronous replans. The CPU simulator runs without a fixed physical cadence and takes no extra step while waiting. [Fig. 4](https://arxiv.org/pdf/2612.44403v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.44403v1#page=15)

One possible explanation for shorter waits would be to run almost every prediction to the end. The trace gives a different picture. Of 171,516 chunks, 91.54% have a selected length between five and seven. The mean chosen length is 5.63 actions, and the arm executes 5.55 on average. The basket episode illustrates why these differ. In 4,901 of the 6,000 final chunks the task ends before the selected prefix runs out. [Appendix F](https://arxiv.org/pdf/2612.44403v1#page=15)

### Would simply starting every call immediately work?

The authors change two decisions separately for π₀.₅ on LIBERO. An immediate launch uses the observation at the start of the current chunk. A scheduled launch uses two histories. The first starts with 20 preliminary latency measurements and the first synchronous call. The second starts with the durations of ten settling steps. Each holds the latest 64 measurements. Before choosing an offset the controller computes the mean action duration once for that chunk. [Table 4](https://arxiv.org/pdf/2612.44403v1#page=7) · [Ablation definitions](https://arxiv.org/pdf/2612.44403v1#page=8) · [Appendix C.2](https://arxiv.org/pdf/2612.44403v1#page=13)

| Execution length | Next request | Success rate | Seconds per episode |
| --- | --- | ---: | ---: |
| Five | After execution, Fixed-5 | 96.45% | 37.33 |
| Five | Immediate, Naive Async | 94.42% | 23.79 |
| Adaptive | Immediate | 95.87% | 24.15 |
| Five | Scheduled | 94.79% | 24.22 |
| Adaptive | Scheduled, ACA | 96.77% | 24.30 |

Naive Async already saves 13.54 seconds over Fixed-5 but loses 2.03 percentage points in success. Compared with Naive Async, ACA spends another 0.51 seconds per episode and gains 2.35 percentage points in success. With the same adaptive length rule, scheduling adds 0.90 points. With the same scheduling rule, adapting length adds 1.98 points. Both differences use full ACA as the endpoint, so adding them would double count part of the gain.

Other choices change the ranking. Real-Time Chunking (RTC) starts at the beginning of a five-action chunk and guides generation to continue the committed motion. It averages 28.16 seconds and 96.40% success, and wins on time in Spatial. AAC chooses a synchronous length from disagreement across samples and leads in overall success at 97.47% in 33.16 seconds. [Table 1](https://arxiv.org/pdf/2612.44403v1#page=6)

A fixed length of ten also deserves a look. It reaches 97.33% in 29.68 seconds. For each of the three seed pairs the ordering is the same. Fixed-10 solves more episodes than ACA and takes longer. Across those groups, ACA takes 24.195 to 24.405 seconds on average, a narrow range compared with the gap to Fixed-10. The seed tables cover six main methods and leave out Naive Async, so they cannot show whether ACA’s 2.35-point advantage over it holds in every group. [Tables 7–8](https://arxiv.org/pdf/2612.44403v1#page=15)

### Does the same tradeoff hold elsewhere?

Each result below gives **success rate and mean seconds per episode**. The reference changes with the policy. [Tables 1–2](https://arxiv.org/pdf/2612.44403v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.44403v1#page=7) · [Appendix E.1](https://arxiv.org/pdf/2612.44403v1#page=14)

| Simulation | Reference | ACA |
| --- | --- | --- |
| LIBERO · GR00T N1.7, four suites | Native-8 · 94.27%, 47.56 s | 93.27%, 35.06 s |
| LIBERO-Pro · π₀.₅, 24,000 episodes per method | Fixed-5 · 58.47%, 53.77 s | 58.94%, 34.34 s |
| RoboCasa365 · π₀.₅, 250 episodes per method | Fixed-5 · 22.00%, 130.26 s | 27.20%, 99.96 s |

GR00T generates 40 positions in four flow updates. ACA evaluates the first 16 positions and calibrates an eight-action reference for each suite. On Long, success falls from 88.40% to 84.00%. LIBERO-Pro instead carries over the π₀.₅ checkpoint and parameters while continuing to update the timing windows. Its perturbations change the instruction, object, position or task.

RoboCasa365 makes the average particularly easy to misread. ACA beats RTC on Atomic Seen with 56 versus 50 successes in 90 attempts. The two methods score 9 versus 15 on Composite Seen and 3 versus 5 on Composite Unseen, each with 80 attempts. Adding the counts gives 68 for ACA and 70 for RTC, or 27.20% and 28.00%. I calculated the counts from the rounded rates in Table 3. RTC takes 109.82 seconds overall.

### What did the physical arm finish?

{% assign fruit = page.figures[3] %}{% include paper-figure.html figure=fruit lang="en" %}

On the ARX X5, an external RGB camera sees both fruits and the pot while a wrist RGB camera shows the fruit between the fingers. Placing the first fruit leaves a second pickup and transfer. The final frame shows both fruits in the pot and the arm withdrawn. Frame numbers identify stored images. They give no launch offsets. [Fig. 5](https://arxiv.org/pdf/2612.44403v1#page=8)

An operator moved a leader arm to control a follower, collecting 100 demonstrations per task. The authors fine-tuned all π₀.₅ parameters separately for each task over 10,000 updates. The scheduler requires no further training. Each cell gives **successes out of 50 and mean task time** for one of the authors’ physical tasks. [Table 5](https://arxiv.org/pdf/2612.44403v1#page=8) · [Appendix E.3](https://arxiv.org/pdf/2612.44403v1#page=14)

| ARX X5 | π₀.₅ | π₀.₅ + ACA |
| --- | --- | --- |
| Fruit-to-Pot | 36/50 · 18.68 s | 40/50 · 12.32 s |
| Cube-to-Cup | 32/50 · 32.72 s | 34/50 · 18.58 s |
| Stack Cups | 30/50 · 44.27 s | 33/50 · 26.83 s |

The largest success gain is eight percentage points on fruit. The largest speedup is 1.76× on the cube. Weighting tasks equally gives 65.33% versus 71.33% success and a time ratio of 31.89 / 19.24 ≈ 1.66. This ratio measures complete tasks. A separate per-call benchmark would be needed to claim that the network itself ran faster. Table 5 leaves open how an immediate asynchronous launch would fare on the same arm.

## Further Analysis

I would log the observation index and its capture time together so each handover reveals both how many commands ran and how old the image became.

**Limitation (authors).** An unexpected change in a dynamic scene can invalidate the queued prediction. [§5](https://arxiv.org/pdf/2612.44403v1#page=8)

**Proposed check.** On the same ARX X5 starts, compare immediate and scheduled launches with the same adaptive length rule and move the pot at a fixed stage of the second transfer. Would shorter buffer times predict fresher images at handover and more successful second placements?

### Related Papers

- [PipeKV overlaps image encoding and denoising within a π₀.₅ call and times each call separately.](/paper/p/2612.37657/)
- [NUDGE reads the current joint positions before each command to correct a delayed grasp.](/paper/p/2612.38437/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 다음 동작을 계산하는 동안에도 팔은 움직인다. 너무 늦게 호출하면 실행할 명령이 바닥나고, 너무 일찍 호출하면 조금만 더 기다려도 볼 수 있었던 장면을 놓친다.
- **기여.** Adaptive Action Chunking(ACA)은 현재 예측을 따라 몇 개의 action을 실행할지 먼저 정한 뒤, 그 구간 안에서 카메라를 다시 볼 시점을 고른다.
- **Novelty.** 한 번의 flow matching에서 마지막 몇 차례에 예측이 얼마나 바뀌는지 action별로 더해 예산 안에 드는 가장 긴 구간을 고른다. 최근에 측정한 시간을 바탕으로 그중 얼마를 다음 inference에 쓸지 계산한다.
- **검증.** 실물 ARX X5의 세 과제에서 π₀.₅에 ACA를 붙이자 총 150회 중 성공이 98회에서 107회로 늘었고 평균 task time은 31.89초에서 19.24초로 줄었다.
- **한계.** 명령을 몇 개 마쳤는지만으로는 gripper와 물체가 실제로 얼마나 이동했는지 알 수 없다. 장면이 갑자기 바뀌면 새 예측을 쓰기도 전에 그 예측이 무효가 될 수 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 바구니에 두 번째 물건을 넣을 때

팔이 바구니에 물건 하나를 넣었다. 186번째 action을 마친 손목 카메라에 다시 식료품이 보인다. 224번째에는 정면 영상에서 두 번째 물건이 공중에 들려 있다. 이제 어디에 내려놓을지 정하려면 언제 영상을 찍는 게 좋을까? 팔을 멈춘 뒤 촬영하면 다음 policy 호출이 끝날 때까지 그대로 기다려야 한다. 팔이 움직이자마자 찍으면 물건이 어떻게 들려 올라왔는지 충분히 보지 못한다. [LIBERO-Long의 Task 0](https://arxiv.org/pdf/2612.44403v1#page=19)

{% assign basket = page.figures[1] %}{% include paper-figure.html figure=basket lang="ko" %}

이 simulation의 지시문은 알파벳 수프와 토마토소스를 둘 다 바구니에 넣으라는 것이다. 첫 호출에서는 controller가 예측이 끝날 때까지 기다린다. 고정한 vision-language-action policy π₀.₅는 지시문과 로봇 상태, 정면과 손목에서 본 256 × 256 영상 두 장을 받아 action 열 개를 한꺼번에 제안한다. 이 묶음이 **action chunk**다. 실행을 마친 action 수를 0부터 세면 execution index가 된다. 각 예측에는 입력을 읽은 순간의 index를 붙인다. 이를 **anchor**라고 한다. 이후부터는 팔이 움직이는 도중에 호출해도 그 예측이 어느 시점을 기준으로 했는지 알 수 있다. [§3.1](https://arxiv.org/pdf/2612.44403v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.44403v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2612.44403v1#page=14)

### 열 개 중 어디까지 실행할까?

π₀.₅는 flow matching으로 예측 전체를 열 번에 걸쳐 다듬는다. 한 번의 update가 열 개의 명령을 모두 바꿀 수 있다. 기존 decoder는 그대로 마지막 상태를 받는다. ACA는 여기에 7, 8, 9, 10번째 update 직후의 상태를 따로 저장한다. 각각은 모델이 정규화한 좌표로 표현한 10 × 7 배열이다. 한 행이 action 하나이고 열마다 서로 다른 좌표가 들어간다. 논문은 각 좌표의 물리 단위와 기준 좌표계까지 명시하지는 않는다. [식 1–6](https://arxiv.org/pdf/2612.44403v1#page=3) · [부록 A.1](https://arxiv.org/pdf/2612.44403v1#page=12)

한 행을 골라 8번째 상태에서 7번째 상태를 빼 보자. 좌표마다 값의 범위가 달라서 각 차이를 개발 데이터에서 구한 해당 좌표의 표준편차로 나눈다. 표준편차의 하한은 0.001이고 분모에 10⁻⁸을 더한다. 이렇게 얻은 일곱 값을 각각 제곱하고 평균한 뒤 제곱근을 취한다. 8번째와 9번째, 9번째와 10번째 사이에도 같은 계산을 하고 세 크기를 평균하면 저자들이 말하는 **tail activity**다. 값이 크면 생성이 끝나갈 때까지 그 명령이 많이 바뀌었다는 뜻이다. 반대로 거의 바뀌지 않은 명령으로도 물체를 놓칠 수 있다.

이제 행마다 하나씩 수치가 생겼다. 실행할 수 있는 맨 앞 행부터 차례로 더하면서 고정한 예산 B를 넘지 않는 가장 긴 앞부분, 즉 prefix를 택한다. LIBERO의 π₀.₅ 설정에서는 개발용 episode 네 개에서 예측을 16개씩 수집했다. 각각을 팔의 진행 상황과 맞춘 후 처음 사용 가능한 다섯 행의 activity를 합했다. 이렇게 구한 합 64개의 세 가지 백분위수와 지연에 매길 세 가지 가중치를 조합했다. 설정을 고르기 위한 여덟 사례에서 아홉 조합이 전부 성공했다. 가장 빠른 설정이 95번째 백분위수인 B ≈ 2.166과 지연 가중치 4였다. 여기서 95는 기록한 합의 분포에서 정한 위치다. 이 값으로 grasp의 성공 확률까지 알 수는 없다. [부록 C.1과 Table 6](https://arxiv.org/pdf/2612.44403v1#page=13)

ACA는 모델의 중간 상태에 접근할 수 있어야 한다. 그 대신 예측 하나를 평가하기 위해 loss를 추가하거나 후보를 더 뽑을 필요가 없다. 같은 prefix 길이 문제를 다루는 [PlanSpan은 각 시도의 최종 성공과 실패로 길이 선택을 학습한다](/paper/p/2612.36206/). 언제 다시 볼지 선택하고 한참 뒤에야 그 선택을 학습할 신호가 들어올 수 있다.

### 왜 13에서 다시 보고 17에서 바꿀까?

바구니 영상은 구간마다 어떤 길이를 골랐는지 보여 준다. 예측을 교체하는 **handover** 과정을 숫자로 따라가려면 저자들이 [부록 B](https://arxiv.org/pdf/2612.44403v1#page=12)에 따로 제시한 계산 예제를 보자. 설명을 위해 앞서 보았던 LIBERO 설정보다 작은 예산을 쓰며 첫 구조도의 예와 호출 시점도 다르다.

| 결정 | controller가 아는 값 | 결과 |
| --- | --- | --- |
| 현재 예측의 시작점 맞추기 | anchor 10, 현재 index 12, 예측 길이 10 | 시점이 지난 두 행을 버리면 여덟 행이 남는다. |
| prefix 선택 | 처음 여섯 값은 0.10, 0.15, 0.10, 0.20, 0.20, 0.10 | 다섯 개의 합은 0.75다. 여섯 개면 0.85가 되어 B = 0.80을 넘는다. |
| handover 시점 확정 | 각 activity는 0 이상이다. | 더 길게 잡아도 예산 안에 들어올 수 없다. 다섯 개를 실행하고 12 + 5 = 17에서 교체한다. |

다섯 개 중 몇 개를 마치고 다음 영상을 찍을지를 나타내는 값이 offset b다. 한 action에 평균 0.10초가 걸린다면 b가 1일 때 앞으로 0.40초 동안 팔을 움직이며 다음 inference를 진행할 수 있다. scheduler는 최근 요청 하나하나에 이 시간을 적용해 본다. 주어진 시간보다 늦으면 로봇이 기다린 시간의 네 배를, 일찍 끝나면 결과가 buffer에 머문 시간을 그대로 비용으로 잡는다. 요청의 latency에는 관측을 준비하고 action과 activity를 모두 꺼내 쓸 수 있게 만들기까지의 시간이 들어간다. [식 12](https://arxiv.org/pdf/2612.44403v1#page=4) · [식 13–16](https://arxiv.org/pdf/2612.44403v1#page=5)

예제에서 직전 요청 네 건은 각각 0.22초, 0.29초, 0.33초, 0.36초가 걸렸다. 하나를 실행하고 호출하면 네 건 모두 일찍 도착하고 buffer에서 평균 0.10초 기다린다. 한 개 더 실행한 뒤 호출하면 0.30초밖에 남지 않는다. 앞의 두 결과는 각각 0.08초와 0.01초 기다리고, 뒤의 두 결과는 0.03초와 0.06초 늦는다. 평균 비용은 (0.08 + 0.01 + 4 × 0.03 + 4 × 0.06) / 4 = 0.1125초다. offset 0부터 4까지 전부 계산하면 차례로 0.20초, 0.10초, 0.1125초, 0.40초, 0.80초가 나온다. 비용이 최소인 후보가 여럿일 때는 가장 이른 것을 택한다.

따라서 하나를 마친 index 13에서 영상과 로봇 상태를 다시 읽고 다음 요청을 보낸다. 동시에 진행하는 요청은 한 건뿐이다. 새 결과가 먼저 나와도 팔은 index 17까지 기존 예측을 계속 실행한다. 남은 네 개에 실제로 0.40초가 걸렸다고 하자. 0.36초 만에 응답이 오면 결과가 buffer에서 0.04초 기다린다. 응답에 0.46초가 걸리면 팔이 0.06초 기다린다. 두 경우 모두 촬영부터 교체까지 네 개의 action을 마쳤으므로 새 예측의 처음 네 행을 버린다. 기다리는 동안 영상은 그만큼 오래되지만 index는 늘지 않는다. [부록 A.2와 B](https://arxiv.org/pdf/2612.44403v1#page=12)

로봇이 기다리는 비용에 네 배의 가중치를 주면 무엇이 달라질까? latency의 평균이 유한하고 요청 시점에 따라 분포가 바뀌지 않으며, 실행과 계산을 겹치는 시간을 연속적으로 고를 수 있다고 가정해 보자. 두 과정이 겹치기에 가장 좋은 시간은 latency 분포에서 4 / (4 + 1), 즉 80번째 백분위수에 해당한다. 앞서 B를 고른 95번째 백분위수와는 분포도 용도도 다르다. 실제 scheduler는 정수인 offset 후보를 하나씩 평가한다. 처음부터 요청해도 남은 실행 시간이 모자라면 결국 기다려야 한다. 비용으로 재는 것은 결과와 로봇이 각각 기다린 시간이다. 영상이 오래되면서 예측의 질이 얼마나 떨어지는지는 이 식에 들어가지 않는다. [§3.3의 식 17](https://arxiv.org/pdf/2612.44403v1#page=5)

### 일곱 개를 골라도 네 개만 실행할 때

index 17로 돌아가 보자. 새 예측에 여섯 행이 남는다. ACA는 방금 받은 예측의 다섯 번째 행부터 activity를 다시 누적한다. 모든 행의 시점이 지났거나 사용 가능한 첫 행부터 예산을 넘으면 같은 index에서 관측을 새로 읽고 동기식으로 다시 요청한다. LIBERO 설정에서는 한 번 길이를 결정할 때 최대 여덟 번 재시도한다. 그래도 가능한 길이가 없으면 planning failure로 끝낸다. 요청을 다시 보낼 때도 예산은 늘리지 않는다. 손목이 걸려 제자리인 경우를 생각하면 명령 수만 셀 때의 한계가 보인다. [When to Revisit a Decision은 손목이 실제로 얼마나 움직였는지 보고 들어 올리는 명령을 건너뛸지 정한다](/paper/p/2611.35684/). [ACA 부록 A.3](https://arxiv.org/pdf/2612.44403v1#page=12) · [Algorithm 1](https://arxiv.org/pdf/2612.44403v1#page=14)

바구니 과제로 돌아가자. benchmark는 매번 명령 하나를 마칠 때마다 성공했는지 또는 action 수의 상한에 이르렀는지 확인한다. 46번째이자 마지막 chunk는 index 257에서 길이 7로 시작한다. 261에서 물건 두 개가 모두 바구니에 들어가므로 네 개만 실행하면 된다. 상한인 520개까지 가지 않고 거기서 episode가 끝난다. 처리 중인 요청이 있다면 기록을 위해 결과를 받은 뒤 버린다. 이 장면에서 호출별 latency가 얼마였는지는 영상에 나오지 않는다. 저자들은 영상을 저장하기 위해 관측을 복사하는 일 자체가 호출 시점에 영향을 줄 수 있다고 덧붙인다. [§4.1](https://arxiv.org/pdf/2612.44403v1#page=5) · [부록 G](https://arxiv.org/pdf/2612.44403v1#page=15)

## 검증 결과

### 팔이 기다리던 시간은 얼마나 줄었나?

LIBERO simulation의 네 suite에 각각 과제 열 개, 과제마다 초기 상태 50개와 seed 조합 세 개를 썼다. π₀.₅의 주 비교에서는 방법마다 6,000개 episode를 같은 고정 checkpoint와 같은 사례로 평가했다. 초기 상태가 안정된 뒤 처음 관측한 순간부터 마지막 action을 마칠 때까지 실제 경과 시간을 잰다. 성공하지 못한 채 허용한 action 수를 다 쓴 시도는 실패로 세고 평균 시간 계산에도 포함한다. 환경 초기화, warmup, 종료 후 남은 요청의 결과를 수거하는 시간은 뺀다. 전체 평가 집합에는 예산을 정할 때 쓴 사례의 ID도 들어 있다. [§4.1과 식 18](https://arxiv.org/pdf/2612.44403v1#page=6) · [부록 C와 E](https://arxiv.org/pdf/2612.44403v1#page=13)

{% assign waiting = page.figures[2] %}{% include paper-figure.html figure=waiting lang="ko" %}

동기식 Fixed-5는 chunk 사이에서 다음 결과를 기다리는 데 episode당 평균 13.366초를 쓴다. ACA에서는 0.268초다. 차이인 13.098초는 전체 과제에서 줄어든 13.03초와 거의 같다. 총 대기 시간이 짧아도 자주 멈출 수 있다. ACA의 실행 기록을 보면 종료 전 handover 165,516건 중 46,373건, 즉 28.02%에서 대기가 생겼다. 대기가 생긴 경우만 놓고 보면 한 번에 평균 34.63ms였다. 동기식 재계획은 한 번도 발생하지 않았다. 이 CPU simulator는 실물 제어 주기에 맞춰 돌지 않으며, 늦은 응답을 기다리는 동안 simulation을 한 step도 더 진행하지 않는다. [Fig. 4](https://arxiv.org/pdf/2612.44403v1#page=7) · [부록 F](https://arxiv.org/pdf/2612.44403v1#page=15)

혹시 매번 예측한 열 개를 거의 끝까지 실행해서 기다리는 시간을 벌었을까? 실행 기록에서 채택한 chunk 171,516개 가운데 91.54%는 다섯 개에서 일곱 개 사이를 골랐다. 선택한 길이는 평균 5.63개이고 실제 실행한 길이는 평균 5.55개다. 바구니 사례처럼 마지막에 계획보다 일찍 끝나는 일이 흔하기 때문이다. 마지막 chunk 6,000개 중 4,901개는 고른 길이를 다 채우기 전에 과제가 끝났다. [부록 F](https://arxiv.org/pdf/2612.44403v1#page=15)

### 매번 바로 다음 요청을 보내면 어떨까?

저자들은 LIBERO의 π₀.₅에서 두 결정을 따로 바꿨다. 즉시 호출하면 현재 chunk를 시작할 때 보이는 장면을 쓴다. 호출 시점을 조절하려면 두 가지 기록이 필요하다. 하나는 사전에 20번 측정한 latency에 첫 동기식 호출 시간을 더해 시작한다. 다른 하나는 환경을 안정시킬 때 열 번의 step에 각각 걸린 시간으로 시작한다. 두 기록 모두 최근 값 64개씩만 보관한다. controller는 각 chunk에서 offset을 고르기 직전에 한 번만 평균 action 소요 시간을 계산한다. [Table 4](https://arxiv.org/pdf/2612.44403v1#page=7) · [Ablation 조건](https://arxiv.org/pdf/2612.44403v1#page=8) · [부록 C.2](https://arxiv.org/pdf/2612.44403v1#page=13)

| 실행 길이 | 다음 호출 | Success rate | Episode당 시간 |
| --- | --- | ---: | ---: |
| 다섯 개 | 실행 후 호출, Fixed-5 | 96.45% | 37.33초 |
| 다섯 개 | 즉시 호출, Naive Async | 94.42% | 23.79초 |
| 가변 | 즉시 호출 | 95.87% | 24.15초 |
| 다섯 개 | 시점 조절 | 94.79% | 24.22초 |
| 가변 | 시점 조절, ACA | 96.77% | 24.30초 |

Naive Async만으로도 Fixed-5보다 13.54초 빨라지지만 success rate가 2.03%p 떨어진다. Naive Async와 비교하면 ACA는 episode당 0.51초를 더 쓰고 success rate를 2.35%p 높였다. 길이를 가변으로 유지하고 호출 시점을 조절했을 때의 차이는 0.90%p다. 호출 시점을 고르는 규칙을 유지하고 실행 길이를 가변으로 바꿨을 때의 차이는 1.98%p다. 두 수치는 각각 한 기능만 뺀 설정에 그 기능을 되살려 완성된 ACA와 비교한 값이다. 둘을 더하면 개선분 일부를 두 번 세게 된다.

비교군을 바꾸면 순위도 달라진다. Real-Time Chunking(RTC)은 다섯 개로 정한 chunk를 시작하자마자 다음 예측을 요청하고 이미 실행하기로 한 동작에 이어지도록 생성을 유도한다. 평균 28.16초에 96.40%를 기록했으며 Spatial에서는 가장 빨랐다. 여러 후보가 얼마나 다르게 예측하는지 보고 동기식으로 실행할 길이를 고르는 AAC가 평균 33.16초에 전체 최고 success rate인 97.47%를 기록했다. [Table 1](https://arxiv.org/pdf/2612.44403v1#page=6)

길이를 열 개로 고정한 Fixed-10도 살펴볼 만하다. 평균 29.68초에 97.33%를 기록했다. 세 가지 seed 조합으로 나눠 보아도 순서는 같다. Fixed-10은 ACA보다 더 많이 성공하고 시간도 더 든다. 조합별로 ACA의 평균 시간이 달라지는 범위는 24.195초에서 24.405초로 Fixed-10과의 차이에 비해 작다. 다만 seed별 결과표에는 주 비교군 여섯 가지만 실렸고 Naive Async는 빠져 있다. 따라서 앞서 본 2.35%p 차이가 매 조합에서 일관되게 나타났는지는 이 표로 확인할 수 없다. [Tables 7–8](https://arxiv.org/pdf/2612.44403v1#page=15)

### 다른 policy와 환경에서도 같은 결론이 나올까?

각 칸에는 **success rate와 episode당 평균 시간**을 적었다. policy마다 기준으로 삼은 방법이 다르다. [Tables 1–2](https://arxiv.org/pdf/2612.44403v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.44403v1#page=7) · [부록 E.1](https://arxiv.org/pdf/2612.44403v1#page=14)

| Simulation | 기준 | ACA |
| --- | --- | --- |
| LIBERO · GR00T N1.7, 네 suite | Native-8 · 94.27%, 47.56초 | 93.27%, 35.06초 |
| LIBERO-Pro · π₀.₅, 방법당 24,000회 | Fixed-5 · 58.47%, 53.77초 | 58.94%, 34.34초 |
| RoboCasa365 · π₀.₅, 방법당 250회 | Fixed-5 · 22.00%, 130.26초 | 27.20%, 99.96초 |

GR00T는 네 번의 flow update로 40개 위치를 예측한다. ACA는 앞의 16개만 평가하고 suite별로 여덟 개를 기준으로 예산을 보정했다. Long에서는 success rate가 88.40%에서 84.00%로 떨어진다. LIBERO-Pro에서는 기존 π₀.₅ checkpoint와 설정값을 가져와 쓰면서 최근 소요 시간 기록은 계속 갱신한다. 여기서 바꾼 조건은 지시문, 물체, 위치, 과제다.

RoboCasa365의 전체 평균은 특히 주의해서 볼 필요가 있다. Atomic Seen 90회에서 ACA는 56회, RTC는 50회 성공한다. 각각 80회씩 시도한 Composite Seen에서는 9회와 15회, Composite Unseen에서는 3회와 5회다. 합치면 ACA가 68회, RTC가 70회로 27.20%와 28.00%가 된다. Table 3에서 반올림해 보고한 비율을 바탕으로 필자가 계산한 횟수다. RTC의 전체 평균 시간은 109.82초였다.

### 실물 팔은 어디까지 해냈나?

{% assign fruit = page.figures[3] %}{% include paper-figure.html figure=fruit lang="ko" %}

ARX X5의 외부 RGB 카메라에는 과일 두 개와 냄비가 함께 보이고, 손목 RGB 카메라에는 손가락 사이에 든 과일이 보인다. 첫 과일을 내려놓은 뒤에도 두 번째 과일을 잡아 옮기는 과정이 남아 있다. 마지막 화면에서 과일 둘은 냄비 안에 있고 팔은 뒤로 빠져 있다. 화면 위 숫자는 저장한 영상의 frame 번호다. 이 숫자만으로는 각 호출의 offset을 복원할 수 없다. [Fig. 5](https://arxiv.org/pdf/2612.44403v1#page=8)

저자들은 조작자가 움직이는 팔을 다른 팔이 따라가는 leader–follower 방식으로 과제마다 시연 100개를 수집했다. 세 과제 각각에 대해 π₀.₅의 모든 parameter를 10,000번씩 업데이트했다. 이후 ACA scheduler에는 추가 학습이 필요 없다. 각 칸은 저자들이 구성한 실물 과제에서 **50회 중 성공 횟수와 평균 task time**을 나타낸다. [Table 5](https://arxiv.org/pdf/2612.44403v1#page=8) · [부록 E.3](https://arxiv.org/pdf/2612.44403v1#page=14)

| ARX X5 | π₀.₅ | π₀.₅ + ACA |
| --- | --- | --- |
| Fruit-to-Pot | 36/50 · 18.68초 | 40/50 · 12.32초 |
| Cube-to-Cup | 32/50 · 32.72초 | 34/50 · 18.58초 |
| Stack Cups | 30/50 · 44.27초 | 33/50 · 26.83초 |

success rate가 가장 많이 오른 것은 과일 과제로 8%p다. 시간 비율이 가장 큰 것은 큐브 과제로 1.76배다. 세 과제에 같은 가중치를 주면 success rate는 65.33%와 71.33%이고, 두 평균 시간의 비는 31.89 / 19.24 ≈ 1.66이다. 이 비율에는 과제 전체에 걸린 시간이 들어간다. 신경망 자체도 빨라졌는지 알려면 한 번 호출하는 데 드는 시간을 따로 재야 한다. 같은 팔에서 즉시 비동기로 호출했을 때의 결과는 Table 5에 없다.

## 추가 분석

필자라면 ACA처럼 다음 관측 시점을 고를 때 촬영 당시의 index와 시각을 함께 기록해, 교체할 때까지 마친 명령 수와 영상이 얼마나 오래됐는지를 따로 보겠다.

**한계(저자).** 장면이 예기치 않게 바뀌면 이미 준비해 둔 예측이 쓸모없어질 수 있다. [§5](https://arxiv.org/pdf/2612.44403v1#page=8)

**확인 제안.** ARX X5에서 초기 상태와 가변 길이 규칙을 맞추고 두 번째 과일을 옮기는 일정한 시점에 냄비를 움직여 즉시 호출과 시점 조절을 비교해 보자. 결과가 buffer에 머무는 시간이 짧을수록 교체 시점의 영상이 더 최근 것이고 두 번째 과일도 더 자주 냄비에 들어갈까?

### 관련 논문

- [PipeKV가 π₀.₅ 한 번의 호출 안에서 영상 인코딩과 denoising을 겹치고 호출별 시간을 재는 방법](/paper/p/2612.37657/)
- [NUDGE가 각 명령을 내리기 직전 관절 위치를 읽고 뒤늦게 도착한 grasp 명령을 보정하는 방법](/paper/p/2612.38437/)
