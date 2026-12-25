---
layout: paper-brief
nav_exclude: true
section: paper
title: "Parallelizing Flows for One-Pass Action Generation"
description: "OneFlow+ runs GR00T N1.7 with one batched pass per replanning step and returns 66% of hockey pucks on a Franka. With the same engine on the native sampler, the 30× speedup shrinks to 1.4–3.5×."
paper_id: arxiv:2612.37079
permalink: /paper/p/2612.37079/
comment_id: paper-2612.37079
date: '2026-12-25'
published_on: '2026-12-22'
language: en
comments: true
math: true
authors: ["Kangye Ji", "Yanze Zou", "Hanyun Cui", "Zhijian Fang", "Yuzhi Huang", "Jingyan Jiang", "Chenglei Wu", "Yuan Meng", "Zhi Wang"]
affiliations: ["Tsinghua University", "Velabot AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37079v1
aliases: ["OneFlow", "OneFlow+", "One-Pass Action Generation", "Rolling Pipeline", "Streaming Alignment", "Parallel Reconstruction", "Xiaomi Robotics 0", "Fast-WAM", "OpenWAM", "SimplerEnv"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37079v1
  - label: Project and robot videos
    url: https://ky-ji.github.io/oneflow/
  - label: Code
    url: https://github.com/ky-ji/OneFlow
summary: "OneFlow keeps a pretrained flow policy's action chunks at staggered noise levels and advances them all in one batched forward pass per replanning step. With its engine, GR00T N1.7 on a Franka returned 66% of 500 hockey pucks at 11.97 ms per call against 6% at 46.99 ms for the native sampler, though with the engine on both the offline speedup is 1.4–3.5×."
summary_ko: "OneFlow는 pretrained flow policy의 action chunk를 서로 다른 noise level로 유지하다가 replanning step마다 batch forward pass 한 번으로 모두 전진시킨다. Engine을 더한 GR00T N1.7은 Franka에서 호출당 11.97 ms로 하키 퍽 500개 중 66%를 되돌려 보냈고 기존 sampler는 46.99 ms에 6%였지만, 두 sampler 모두에 engine을 붙이면 offline 속도 차이는 1.4–3.5배다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.system, artifact.toolkit, trainstage.training-free, goal.inference-acceleration, goal.control-responsiveness, release.open-code, release.demo-video]
featured_tags: [goal.inference-acceleration, trainstage.training-free, mechanism.flow-matching, lineage.gr00t-n1-7-based, evalenv.real-robot]
conditions:
  - label: "OneFlow sampler · N+1 whole action chunks at staggered noise levels, streaming alignment and parallel reconstruction on unchanged weights"
    source: "§§3.1–3.4, Eqs. 1–8, Fig. 2, pp. 3–4, Algorithm 1 and Appendix A, pp. 13–14"
    tags: [methodrole.proposed-method, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, mechanism.iterative-refinement, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop]
  - label: "OneFlow+ execution engine · CUDA graphs, precomputed grid terms, shared observation conditioning, fused and autotuned kernels"
    source: "§3.5, pp. 4–5, Appendix B.4, p. 17"
    tags: [methodrole.proposed-method, trainstage.training-free, acceleration.compilation, acceleration.caching]
  - label: "RoboMimic · MLP flow-matching policies with state or RGB input · OneFlow at N=8, H=16, E=4 · 50 scenes per task, three tail-noise seeds"
    source: "§§4.1–4.2, Table 1, p. 5, Appendix B.2 and Table 7, p. 15"
    tags: [methodrole.proposed-method, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, backbone.mlp, inference.multi-step, execution.action-chunking, execution.receding-horizon, evalenv.simulation, bench.robomimic, taskname.tool-hang, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.confidence-interval, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "RoboMimic · Native at one and ten steps from a zero source, ParaDiGMS, ParaSolver and RTI-DP · one run per scene"
    source: "Table 1, p. 5, Appendix B.2 and Table 7, p. 15"
    tags: [methodrole.baseline, mechanism.flow-matching, backbone.mlp, inference.single-step, inference.multi-step, evalenv.simulation, bench.robomimic, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "RoboMimic · trained streaming baselines A2A and Streaming Flow Policy on the shared MLP backbone · 300k updates"
    source: "Table 1, p. 5, Appendix B.2, p. 15"
    tags: [methodrole.baseline, mechanism.flow-matching, backbone.mlp, learning.imitation-learning, evalenv.simulation, bench.robomimic, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SimplerEnv Google Robot and WidowX · Xiaomi Robotics 0 with OneFlow · N=5, H=8, E=1 · 756, 1,803 and 576 episodes"
    source: "§§4.1–4.2, Table 2, pp. 5–6, Appendix B.1, p. 14, Table 8, p. 16"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, execution.action-chunking, execution.receding-horizon, modality.language, evalenv.simulation, armcount.single-arm, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, robust.visual-shift, protocol.closed-loop-rollout, statistics.confidence-interval, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "SimplerEnv Google Robot and WidowX · GR00T N1.7 with OneFlow · N=4, H=8, E=1"
    source: "§§4.1–4.2, Table 2, pp. 5–6, Appendix B.1, p. 14, Table 8, p. 16"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, execution.action-chunking, execution.receding-horizon, modality.language, evalenv.simulation, armcount.single-arm, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, robust.visual-shift, protocol.closed-loop-rollout, statistics.confidence-interval, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "SimplerEnv · Native at one step and at the official step count, ParaDiGMS and ParaSolver at full and one-pass budgets, RTI-DP"
    source: "Table 2, p. 6, Appendix B.2, p. 15, Table 8, p. 16"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, mechanism.flow-matching, inference.single-step, inference.multi-step, evalenv.simulation, probe.matched-baseline, ablation.compute-matched, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "RoboTwin 2.0, 50 tasks, clean and randomized · Fast-WAM and OpenWAM with OneFlow · N=10, H=32, E=8 · 10,000 episodes per method"
    source: "§§4.1–4.2, Table 3, pp. 5–6, Appendix A.1, p. 13, Table 9, p. 16, Table 11, p. 18, Appendix C.3, p. 19"
    tags: [methodrole.proposed-method, family.wam, family.world-model, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, execution.action-chunking, execution.receding-horizon, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.confidence-interval, statistics.paired-trials, metric.success-rate]
  - label: "RoboTwin 2.0 · Native Fast-WAM and OpenWAM at one and ten steps"
    source: "Table 3, p. 6, Table 9, p. 16, Table 11, p. 18"
    tags: [methodrole.baseline, family.wam, family.world-model, inference.single-step, inference.multi-step, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
  - label: "A100 latency · five policies · Native, OneFlow and five cumulative engine stages · batch size one, median of 120 requests after 48 warm-ups"
    source: "§4.2, Table 4, pp. 6–7, Appendix B.4, p. 17"
    tags: [methodrole.proposed-method, family.vla, family.wam, mechanism.flow-matching, acceleration.compilation, acceleration.caching, evalenv.software-benchmark, protocol.offline-evaluation, probe.controlled-ablation, metric.latency]
  - label: "A100 latency · multi-step and one-step Native on the same engine"
    source: "Appendix C.2 and Table 10, p. 17"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, family.wam, acceleration.compilation, inference.single-step, inference.multi-step, evalenv.software-benchmark, protocol.offline-evaluation, probe.matched-baseline, metric.latency]
  - label: "Peak GPU memory · five policies at N=1 to 16 · 80 GB A100 and 48 GB RTX 4090"
    source: "Appendix C.7, Figs. 6–7, pp. 19–20"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.offline-evaluation, metric.memory-footprint]
  - label: "Fast-WAM with N=1 to 10 on four RoboTwin 2.0 tasks · no engine · 25 clean and 25 randomized scenes per point"
    source: "§§4.2–4.3, Fig. 3, pp. 6–8"
    tags: [methodrole.proposed-method, family.wam, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Real Franka · GR00T N1.7 with OneFlow and OneFlow+ · hockey, rolling bottle, conveyor stacking and car following · H=16, E=1, N=4 at 60 Hz · 50 episodes per method per task"
    source: "§§4.1–4.2, Table 5, Fig. 5, pp. 5 and 7–8, Appendix B.3, p. 16, Table 12, p. 18, Appendix C.4, p. 19"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, acceleration.compilation, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, object.rigid-object, modality.proprioception, action.cartesian-twist, action.gripper-command, learning.imitation-learning, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.latency, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Real Franka · Native GR00T N1.7 with four sequential steps, with and without the engine · same synchronous loop"
    source: "Table 5, p. 7, Appendix B.3, p. 16, Table 12, p. 18, Appendix C.4, p. 19"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, mechanism.flow-matching, inference.multi-step, acceleration.compilation, execution.closed-loop, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Component ablations · Xiaomi Robotics 0 on Google Robot VM and VA · one pass per replanning step"
    source: "§4.3 and Table 6, p. 8, Appendix B.5, p. 17"
    tags: [methodrole.ablation, family.vla, evalenv.simulation, probe.controlled-ablation, ablation.compute-matched, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Update rules · fixed-endpoint recurrence against Jacobi and cumulative Euler on Xiaomi Robotics 0 · one shared seed"
    source: "Appendix A.2, pp. 13–14, Appendix C.6 and Table 14, p. 19"
    tags: [methodrole.ablation, family.vla, evalenv.simulation, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Why reuse helps · state-based RoboMimic with N=10 for both samplers · source-noise scale, output filtering, observation ensembling and aligned reuse"
    source: "Appendix C.8 and Fig. 8, pp. 20–21"
    tags: [methodrole.ablation, mechanism.flow-matching, backbone.mlp, execution.temporal-ensembling, evalenv.simulation, bench.robomimic, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate]
  - label: "Goal shift · OpenWAM on RoboTwin 2.0 Place Object Stand · stand moved 8 cm after lifting · 150 episodes per condition"
    source: "Appendix C.5 and Table 13, p. 19"
    tags: [methodrole.proposed-method, family.wam, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, robust.object-perturbation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Action smoothness · state-based RoboMimic · eight-step Native against OneFlow at N=8 in FP32 · 750 episodes"
    source: "§4.2 and Fig. 4, p. 7, Appendix B.2, pp. 15–16"
    tags: [methodrole.proposed-method, backbone.mlp, evalenv.simulation, bench.robomimic, probe.matched-baseline, protocol.closed-loop-rollout, statistics.multiple-seeds]
  - label: "Public code at commit bcadfd1 · GR00T N1.7 adapter defaults, pinned upstream revisions and a latency benchmark with 48 warm-ups and 120 samples"
    source: "github.com/ky-ji/OneFlow, src/oneflow_policy/backends/gr00t_n17.py, docs/models.md and src/oneflow_policy/infer/benchmark.py, checked 2026-12-25"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.training-free, release.open-code, repro.hyperparameters, repro.environment-spec]
figures:
  - image: /paper/p/2612.37079/images/oneflow-fig1-hockey-schedule-latency.png
    alt:
      en: "Six video frames of a robot arm returning a hockey puck within 333 ms, a diagram comparing sequential and diagonal denoising schedules, and a bar chart of latency for five policies."
      ko: "로봇 팔이 333 ms 안에 하키 퍽을 되돌려 보내는 영상 여섯 장, 순차 denoising schedule과 대각선 schedule을 비교한 도식, 다섯 policy의 latency 막대그래프."
    caption:
      en: "Bottom left, Native runs a whole column of denoising steps for every replanning step, while OneFlow moves every chunk one level per replanning step along the diagonal arrows. Bottom right, the grey bars are Native without the engine and the blue bars are OneFlow+ on an A100."
      ko: "왼쪽 아래에서 Native는 replanning step마다 denoising step 한 열을 끝까지 내려가고, OneFlow는 대각선 화살표를 따라 replanning step마다 모든 chunk를 한 level씩 옮긴다. 오른쪽 아래의 회색 막대는 engine 없는 Native, 파란 막대는 A100에서 잰 OneFlow+다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.37079v1#page=1
  - image: /paper/p/2612.37079/images/oneflow-fig2-overview.png
    alt:
      en: "Three consecutive replanning steps in which stacked action chunks at different noise levels pass through the policy and a reconstruction block, with insets for streaming alignment and the reconstruction matrix."
      ko: "연속된 replanning step 세 번에서 noise level이 다른 action chunk 묶음이 policy와 reconstruction 블록을 지나는 과정, 그리고 streaming alignment와 reconstruction 행렬을 따로 보여 주는 도식."
    caption:
      en: "Read one panel from top to bottom: candidates C0 to C3, one policy call under the newest observation, endpoint estimates D, and rebuilt chunks X′0 to X′4, of which the first E actions of the darkest one are executed. The upper right inset shows the tail slot being filled, and the lower right one shows the matrix that mixes the endpoint estimates."
      ko: "한 panel을 위에서 아래로 읽는다. Candidate C0–C3, 최신 observation으로 policy를 한 번 호출, endpoint estimate D, 다시 만든 chunk X′0–X′4 순서이고, 가장 진한 chunk의 앞 action E개를 실행한다. 오른쪽 위는 끝자리를 채우는 방법, 오른쪽 아래는 endpoint estimate를 섞는 행렬이다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.37079v1#page=3
  - image: /paper/p/2612.37079/images/oneflow-fig8-controls.png
    alt:
      en: "Four charts of RoboMimic success rates for Native variants and OneFlow under changed source noise, action smoothing, observation ensembling and cross-step denoising."
      ko: "Source noise 크기, action 평활, observation ensembling, replanning step을 넘나드는 denoising을 바꾼 Native 변형과 OneFlow의 RoboMimic success rate를 비교한 그래프 네 개."
    caption:
      en: "Panel (d) decides the question. With the same observations and the 3 + 4 + 3 schedule, a fresh solve reaches 54.1% and aligned reuse 61.2%, next to 60.0% for OneFlow. Error bars are 95% bootstrap intervals over scenes."
      ko: "Panel (d)가 결론을 가른다. 같은 observation과 3 + 4 + 3 schedule에서 noise부터 새로 푼 조건은 54.1%, 미완성 chunk를 이어 쓴 조건은 61.2%이고 OneFlow는 60.0%다. 오차 막대는 scene 단위 95% bootstrap 구간이다."
    locator: "Fig. 8 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.37079v1#page=21
  - image: /paper/p/2612.37079/images/oneflow-fig3-scaling-n.png
    alt:
      en: "Four panels for RoboTwin tasks with success rate lines and latency bars for Native and OneFlow as the number of denoising steps N goes from 1 to 10."
      ko: "RoboTwin task 네 개에서 denoising step 수 N을 1부터 10까지 늘릴 때 Native와 OneFlow의 success rate 선과 latency 막대를 그린 panel 네 개."
    caption:
      en: "The blue bars stay level as N grows and the grey bars climb. Lines show success over 50 episodes per point, and at N = 2 the grey Native line is above the blue one in every panel."
      ko: "N이 커져도 파란 막대는 그대로이고 회색 막대만 높아진다. 선은 점마다 50 episode의 success rate이며, N = 2에서는 모든 panel에서 회색 Native 선이 파란 선보다 위에 있다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37079v1#page=7
  - image: /paper/p/2612.37079/images/oneflow-fig5-real-tasks.png
    alt:
      en: "Four rows of photo sequences in which a Franka arm returns hockey pucks, grasps a rolling bottle, stacks bowls from a conveyor and follows a moving car."
      ko: "Franka 팔이 하키 퍽을 되돌려 보내고, 굴러가는 병을 잡고, conveyor 위의 그릇을 쌓고, 움직이는 자동차를 따라가는 장면을 네 줄로 나열한 사진."
    caption:
      en: "Rows a to d run left to right in time: returning pucks, grasping a rolling bottle, stacking six bowls from a moving conveyor and keeping a car in the wrist camera view. In every task the target keeps moving while the policy computes."
      ko: "a부터 d까지 각 줄은 왼쪽에서 오른쪽으로 시간이 흐른다. 퍽 되돌리기, 굴러가는 병 잡기, 움직이는 conveyor에서 그릇 여섯 개 쌓기, 자동차를 손목 카메라 시야에 두기 순서다. 네 task 모두 policy가 계산하는 동안에도 대상이 계속 움직인다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.37079v1#page=8
---

## At a Glance

- **Problem.** A flow policy turns noise into an action chunk through several network passes that must run one after another. GR00T N1.7 with four passes took 46.99 ms per call on an RTX 4090, against a target control interval of 16.67 ms.
- **Contribution.** OneFlow leaves the pretrained weights and the number of denoising steps untouched and spreads the steps across consecutive replanning steps. After the first call of an episode, each new observation costs one batched forward pass.
- **Novelty.** The sampler keeps N + 1 whole chunks at staggered noise levels. Streaming alignment slides them along the horizon and fills the tail at each chunk's own noise level. Parallel reconstruction rebuilds every chunk from one batch of velocities with a fixed matrix.
- **Evidence.** In three simulation suites the paired 95% intervals against multi-step sampling lie above zero or straddle it. On a Franka, GR00T N1.7 returned 6% of 500 hockey pucks with its own sampler, 34% with OneFlow and 66% once an added engine cut inference to 11.97 ms.
- **Limitation.** With the engine on both samplers the offline speedup is 1.4–3.5×, against the headline 10.3–30.3×. The robot table has no intervals, no asynchronous baseline and no one-step policy with the engine.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### One puck, twenty control intervals

In [Figure 1](https://arxiv.org/pdf/2612.37079v1#page=1) a puck slides toward the robot, is struck, and is on its way back by the last frame at 333 ms. The arm is a 7-DoF Franka driven by GR00T N1.7. A tabletop and a wrist Intel RealSense camera send 960 × 540 RGB frames at 60 fps, resized to 256 × 256. The policy also reads a 24-dimensional state of joint positions, joint velocities, end-effector pose and gripper width. It returns a chunk of 16 actions spaced at 60 Hz, each a 6D Cartesian velocity plus a gripper command. Only the first action runs before the next observation, and a 180 Hz low-level controller tracks it. Training used 100 SpaceMouse demonstrations of this task. [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.3](https://arxiv.org/pdf/2612.37079v1#page=16)

The loop is synchronous. A command leaves only when inference returns, and the target interval is 16.67 ms. The policy's own sampler, called Native in the paper, starts from a noise chunk $$X_0$$ and applies four Euler updates $$X_{i+1} = X_i + h_i\,v_\theta(X_i, t_i, o)$$. Here $$v_\theta$$ is the velocity the network predicts, $$t_i$$ the denoising time and $$h_i$$ the step size. Every update needs the output of the one before it. The median call took 46.99 ms on an RTX 4090. The exchange in Figure 1 spans 20 control intervals but only about seven Native calls (my calculation). [Eq. 1](https://arxiv.org/pdf/2612.37079v1#page=3) · [Table 5](https://arxiv.org/pdf/2612.37079v1#page=7)

### Five drafts instead of one answer

OneFlow asks the sampler to keep its intermediate states as well. Let $$r_i = 1 - t_i$$ be the denoising time that remains. With four intervals the released GR00T adapter uses an even grid, so five chunks $$X_0, \dots, X_4$$ sit at t = 0, 0.25, 0.5, 0.75 and 1. $$X_0$$ is pure noise and $$X_4$$ is the clean chunk. At reset the Native sampler runs once as usual and OneFlow stores every state it passes through. The first command of an episode therefore still costs four sequential passes. [§3.2](https://arxiv.org/pdf/2612.37079v1#page=4) · [GR00T adapter at commit bcadfd1](https://github.com/ky-ji/OneFlow/blob/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed/src/oneflow_policy/backends/gr00t_n17.py)

Each stored chunk is a complete 16-action sequence at one noise level. That is the input the network was trained on, so the weights and layers stay as they are. Earlier streaming policies give different positions inside one chunk different noise levels and are trained for that input. OneFlow staggers the level across chunks instead. [§2](https://arxiv.org/pdf/2612.37079v1#page=3)

{% assign overview = page.figures[1] %}{% include paper-figure.html figure=overview lang="en" %}

### What one frame does to the drafts

From the second frame on, every replanning step runs the same four operations. H is the chunk length, E the number of actions executed per step and d the action dimension. In the hockey setup H = 16, E = 1 and N = 4. [Algorithm 1](https://arxiv.org/pdf/2612.37079v1#page=13)

| Operation | Reads | Computes | Passes on |
| --- | --- | --- | --- |
| Align | Stored $$X_0 \dots X_{N-1}$$, each H × d, and fresh noise $$\epsilon_k$$ of size E × d | Shift each chunk by E actions and fill the E new tail slots at that chunk's noise level | Candidates $$C_0 \dots C_{N-1}$$ |
| Evaluate | Candidates with their times $$t_i$$ and the newest observation $$o_k$$ | One batched pass of the frozen velocity network | Velocities $$V_0 \dots V_{N-1}$$ |
| Reconstruct | $$C_i$$ and $$V_i$$ | Endpoint estimates $$D_i = C_i + r_i V_i$$, then one product with a precomputed matrix | Updated chunks $$X'_1 \dots X'_N$$ |
| Execute | $$X'_N$$ | Send its first E actions to the controller | $$X'_0 \dots X'_{N-1}$$, stored for the next frame |

**Streaming alignment.** After one executed action every stored chunk is out of date at both ends. Its first entry describes a moment that has passed, and it has no entry for the newest moment at the far end of the horizon. OneFlow drops the first action of each chunk and moves the other 15 forward. The source noise $$Z = X_0$$ shifts the same way, so each action stays paired with the noise it started from. For the empty last slot it takes the last action of the chunk, subtracts $$r_i$$ times that action's source noise, copies the remainder into the new slot and adds $$r_i \epsilon_k$$. The same $$\epsilon_k$$ serves all chunks, so $$C_0$$ is again pure noise. The newest moment therefore starts as a re-noised copy of its neighbor at every level. GR00T N1.7 packs actions into a 40 × 132 tensor, and only the active horizon is shifted. [Eqs. 3–5](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.37079v1#page=13)

**Parallel reconstruction.** In the released GR00T adapter the backbone output for the newest observation is computed once and repeated for the four candidates. The endpoint estimate $$D_i$$ is the clean chunk that candidate i would reach if its velocity held for the rest of the path. Taking each candidate one ordinary Euler step, $$C_i + h_i V_i$$, would update every level but leave the levels unaware of each other's corrections. OneFlow instead starts from $$X'_0 = C_0$$ and moves each updated chunk part of the way toward the endpoint estimate of its own level.

$$
X'_{i+1} = \alpha_i X'_i + (1 - \alpha_i)\,D_i, \qquad \alpha_i = \frac{r_{i+1}}{r_i}
$$

The estimate $$D_i$$ is held fixed, so the network is not called again at $$X'_i$$. All four estimates come from the same pass, and the recurrence unrolls into weights that depend only on the grid. For the even four-interval grid they are the following (my calculation from Eq. 8). [Eqs. 6–7](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.37079v1#page=13)

$$
\begin{gathered}
X'_1 = \tfrac{3}{4}C_0 + \tfrac{1}{4}D_0,\\
X'_2 = \tfrac{1}{2}C_0 + \tfrac{1}{6}D_0 + \tfrac{1}{3}D_1,\\
X'_3 = \tfrac{1}{4}C_0 + \tfrac{1}{12}D_0 + \tfrac{1}{6}D_1 + \tfrac{1}{2}D_2,\\
X'_4 = D_3.
\end{gathered}
$$

### Which frames shaped this command

The last line is the command. It is one Euler step of length 0.25 from the candidate at t = 0.75, taken under the newest frame. That candidate was assembled one frame earlier from the source noise and the endpoint estimates at the three noisier levels. Those estimates used chunks assembled the frame before, and so on. Each draft therefore advances one denoising level per frame, which is the diagonal path drawn in Figure 1. With N = 4 the command sent at frame k has been shaped by frames k − 3 to k. A Native call sees only the frame it started with. [§3.4](https://arxiv.org/pdf/2612.37079v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.37079v1#page=3)

For a fixed observation with nothing executed, repeated passes recover the exact sequential Euler trajectory, gaining at least one exact step per pass. The approximation therefore matters only while the scene and the horizon move. The two world action models (WAMs) in the paper, Fast-WAM and OpenWAM, integrate along a decreasing noise scale $$\sigma_i$$. For them the same rules use $$D_i = C_i - \sigma_i V_i$$ and $$\alpha_i = \sigma_{i+1} / \sigma_i$$, and alignment scales by $$\sigma_i / \sigma_0$$ in place of $$r_i$$. [Appendix A.1](https://arxiv.org/pdf/2612.37079v1#page=13) · [Appendix A.2](https://arxiv.org/pdf/2612.37079v1#page=14)

### Where the loop can stall

OneFlow needs overlapping horizons, so at least one planned action must stay unexecuted, and H, E and N are fixed for the episode. Every reset pays the sequential initialization again. [Appendix D](https://arxiv.org/pdf/2612.37079v1#page=21)

A pass that outlasts the 16.67 ms interval delays the next command until it finishes. OneFlow alone took 27.98 ms per call on the RTX 4090, still longer than the interval. The authors pair it with an execution engine. After initialization the tensor shapes and the computation graph no longer change. The engine captures the step as CUDA graphs and replays it, precomputes timestep embeddings and the reconstruction matrix, computes observation conditioning once for all candidates, and fuses and autotunes kernels. OneFlow with the engine is called OneFlow+ and took 11.97 ms. [§3.5](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix B.4](https://arxiv.org/pdf/2612.37079v1#page=17) · [Table 12](https://arxiv.org/pdf/2612.37079v1#page=18)

The released code adds failure branches that the paper does not describe. The GR00T adapter raises an error and keeps the previous chunks when a pass returns non-finite values. It rejects requests that carry an action prefix for the inpainting of real-time chunking (RTC), a training-free method for asynchronous execution. It also rejects requests whose number of executed actions differs from the configured E. A hockey episode consists of 10 launched pucks. Its score is the fraction returned toward the side they came from, and each method runs 50 episodes. The paper does not name the gripper or the Franka model. It also does not say how the low-level controller treats a 60 Hz velocity command when the next one arrives 47 ms later. [GR00T adapter](https://github.com/ky-ji/OneFlow/blob/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed/src/oneflow_policy/backends/gr00t_n17.py) · [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5)

## Evidence

### Does one pass keep multi-step success?

Horizons and step counts differ by policy. (H, E) is (16, 4) on RoboMimic, (8, 1) for the two vision-language-action models (VLAs) and (32, 8) for the two WAMs. N is 8 for the flow-matching (FM) policies, 5 for Xiaomi Robotics 0, 4 for GR00T N1.7 and 10 for the WAMs. For the VLAs and WAMs it equals the step count of the official implementation. NFE counts network passes per replanning step, and one batched pass counts as 1. SimplerEnv covers Google Robot under Visual Matching (VM) and Variant Aggregation (VA) and four WidowX tasks. Intervals are 95% bootstrap intervals over initial scenes, and the paired column resamples matched scenes for OneFlow minus multi-step Native. [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.1](https://arxiv.org/pdf/2612.37079v1#page=14)

| Simulation suite and policy | One-step Native | Multi-step Native | OneFlow, NFE 1 | Paired 95% interval, points |
| --- | ---: | ---: | ---: | --- |
| RoboMimic, MLP FM policy, state input | 32.0% | 53.2%, N = 10 | 61.3%, N = 8 | +3.3 to +12.9 |
| RoboMimic, MLP FM policy, RGB input | 43.6% | 61.2%, N = 10 | 64.7%, N = 8 | +0.8 to +6.1 |
| SimplerEnv, Xiaomi Robotics 0 | 72.0% | 74.0%, N = 5 | 81.3% | VM −0.3 to +1.5, VA +1.7 to +4.8, WidowX +11.8 to +24.0 |
| SimplerEnv, GR00T N1.7 | 54.8% | 59.9%, N = 4 | 62.5% | VM −1.8 to +1.5, VA +2.5 to +6.1, WidowX −0.7 to +8.0 |
| RoboTwin 2.0, Fast-WAM | 40.8% | 89.4%, N = 10 | 91.0% | +1.0 to +2.2 |
| RoboTwin 2.0, OpenWAM | 48.4% | 82.1%, N = 10 | 88.3% | +5.5 to +6.9 |

RoboMimic covers five tasks with 50 initial scenes each. Native runs once per scene and OneFlow three times with different tail noise. SimplerEnv has 756 VM episodes, 1,803 VA episodes and 576 WidowX episodes, and the listed score weights the three equally. RoboTwin 2.0 has 50 tasks with 100 clean and 100 randomized episodes each, 10,000 per method. [Table 1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Tables 2–3](https://arxiv.org/pdf/2612.37079v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.37079v1#page=15) · [Tables 8–9](https://arxiv.org/pdf/2612.37079v1#page=16)

No paired interval lies below zero. Three straddle it, namely VM for both VLAs and WidowX for GR00T N1.7. Per task the picture is less uniform. Against ten-step Native, OneFlow is lower on 11 clean and 8 randomized Fast-WAM tasks out of 50 (my calculation from the counts in Appendix C.3). Other training-free options with one pass fail on GR00T N1.7. ParaDiGMS and ParaSolver limited to one pass average 23.3%, and RTI-DP, which restarts from the previous clean chunk, averages 20.2%. The engine is not numerically identical to plain OneFlow either. OneFlow+ scores 79.2% against 81.3% on Xiaomi Robotics 0. The authors say floating-point differences under reduced precision can shift individual rollouts, and the intervals of the two overlap. [Appendix C.3](https://arxiv.org/pdf/2612.37079v1#page=19) · [Appendix B.2](https://arxiv.org/pdf/2612.37079v1#page=15) · [Appendix B.1](https://arxiv.org/pdf/2612.37079v1#page=14)

In my reading, three details narrow what the table shows.

First, the RoboMimic rows are not like for like. Native starts from a zero source with N = 10, while OneFlow uses N = 8 with Gaussian tail noise. In the matched control of Appendix C.8, where both use N = 10 and share Gaussian source noise, the state average is 60.0% against 56.8%. The gap shrinks from 8.1 points to 3.2 (my calculation). In Table 1, Tool Hang alone, at 56.0% against 26.0%, supplies 30.0 of the 40.6 points summed over the five tasks (my calculation). The paper cites [Much Ado About Noising for these FM policies, and in that study regression stayed within 5% of flow except on four Tool-Hang and Transport settings](/paper/p/2512.01809/). [Appendix C.8](https://arxiv.org/pdf/2612.37079v1#page=20)

Second, Xiaomi Robotics 0 already reaches 72.0% with one Native step against 74.0% with five, so there is little multi-step quality to keep. Most of the OneFlow lead comes from WidowX, where average success rises from 60.8% to 78.6%. RTI-DP also carries the previous chunk forward and reaches 73.6% there, although it scores between 1.3% and 26.7% in the six Google Robot columns. [Table 2](https://arxiv.org/pdf/2612.37079v1#page=6) · [Project page tables](https://ky-ji.github.io/oneflow/)

Third, one-step Native is not the strongest single-pass reference for a WAM. [Diagnose Before You Distill repairs one-step Fast-WAM sampling without training and reports 89.1% on 2,400 paired clean RoboTwin episodes](/paper/p/2612.17052/). The episode sets differ, so that number cannot be ranked against the 91.1% OneFlow reaches on clean scenes. A repaired one-step sampler is still a row this table lacks.

The sources also disagree in one place. The project page lists RoboMimic averages that differ from Table 1 of v1. For RGB input the PDF has ten-step Native at 61.2% and OneFlow at 64.7%, while the page has both at 65.20%. For state input ten-step Native is 53.2% in the PDF and 54.40% on the page. The page's footnote describes 50 episodes per task, whereas the PDF runs OneFlow on three seeds per scene, 150 episodes per task. This post follows the PDF. [Project page](https://ky-ji.github.io/oneflow/) · [Table 1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.2](https://arxiv.org/pdf/2612.37079v1#page=15)

### Why can one pass beat the sampler it copies?

The component ablation uses Xiaomi Robotics 0 on Google Robot with one pass per replanning step. [Table 6](https://arxiv.org/pdf/2612.37079v1#page=8) · [Appendix B.5](https://arxiv.org/pdf/2612.37079v1#page=17)

| Variant | VM | VA |
| --- | ---: | ---: |
| OneFlow | 89.2% | 75.9% |
| Keep only source and output, interpolate the levels between | 42.2% | 29.0% |
| N = 1 | 84.5% | 70.7% |
| No streaming alignment | 84.1% | 62.2% |
| Intermediate chunks left at their aligned candidates | 6.7% | 8.7% |

Stale intermediate drafts are far worse than none. With N = 1 the policy keeps 84.5% on VM, while drafts that never absorb the new observation bring it down to 6.7%. The exact update rule matters less. In a single-seed comparison without intervals, independent Euler steps for each level reach 88.5% and 75.5%, OneFlow 89.2% and 76.6%, and cumulative Euler sums 85.8% and 67.4%. [Table 14](https://arxiv.org/pdf/2612.37079v1#page=19)

{% assign controls = page.figures[2] %}{% include paper-figure.html figure=controls lang="en" %}

Appendix C.8 then asks why OneFlow can exceed Native at all. On the five state-based RoboMimic tasks with H = 16, E = 4 and N = 10 for both, OneFlow reaches 60.0% and Native 56.8%. Four groups of controls change Native one factor at a time. [Appendix C.8](https://arxiv.org/pdf/2612.37079v1#page=20) · [Fig. 8](https://arxiv.org/pdf/2612.37079v1#page=21)

| Control applied to Native | Success |
| --- | ---: |
| Scale fresh source noise by 0, 0.25, 0.5 or 1 | 53.2%, 55.3%, 53.2%, 56.1% |
| Filter zero-noise commands | 52.8% |
| Average overlapping predictions, then filter | 55.2% |
| Fresh chunk with 3 steps under the frame from two replans ago, 4 under the previous one and 3 under the newest | 54.1% |
| Same frames in reverse order | 7.5% |
| One lagged frame per solve | 21.5% |
| Same 3 + 4 + 3 schedule, but each chunk starts two replans early and is shifted forward unfinished | 61.2% |

Only the last control reproduces the gain, and the authors conclude that the benefit comes from carrying an aligned, unfinished chunk across replanning steps. That control is still a sequential sampler that spends ten passes on every chunk. In my reading, batching is what makes the reuse affordable and is not itself the source of the gain. The test covers one policy family on five tasks.

Does stored state slow the reaction to change? With OpenWAM on Place Object Stand, the stand moves 8 cm along the x-axis after the object is lifted. Over 150 episodes per condition, ten-step Native succeeds in 57.3%, one-step Native in 32.0% and OneFlow in 66.0%. With the stand left in place the three reach 86.7%, 54.7% and 88.0%. [Table 13](https://arxiv.org/pdf/2612.37079v1#page=19)

### Where the 30× comes from

Latency is the median of 120 timed requests after 48 warm-ups on an A100 at batch size 1. It runs from observations on the CPU to decoded actions on the CPU. Simulator steps and one-time compilation, graph capture and autotuning are excluded. [Appendix B.4](https://arxiv.org/pdf/2612.37079v1#page=17)

| Policy and N | Native | OneFlow | OneFlow+ | Native + engine | One-step Native + engine | Native + engine ÷ OneFlow+ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FM policy, RGB, N = 8 | 25.05 ms | 12.17 ms | 0.99 ms | 3.47 ms | 0.93 ms | 3.5× |
| Xiaomi Robotics 0, N = 5 | 131.12 ms | 69.80 ms | 12.68 ms | 17.50 ms | 12.54 ms | 1.4× |
| GR00T N1.7, N = 4 | 111.73 ms | 57.95 ms | 9.77 ms | 16.39 ms | 8.90 ms | 1.7× |
| OpenWAM, N = 10 | 447.08 ms | 110.62 ms | 19.40 ms | 49.12 ms | 17.50 ms | 2.5× |
| Fast-WAM, N = 10 | 503.53 ms | 103.20 ms | 16.62 ms | 51.83 ms | 14.80 ms | 3.1× |

The last column is my calculation and matches the 1.4–3.5× range the paper gives. [Table 4](https://arxiv.org/pdf/2612.37079v1#page=7) · [Table 10 and Appendix C.2](https://arxiv.org/pdf/2612.37079v1#page=17)

The headline 10.3–30.3× divides the first column by the third, so it compares a sampler with the engine against one without. The sampler change alone gives 1.9–4.9×. The engine also speeds up Native by 6.8–9.7× (my calculation). On GR00T N1.7 one Native step without the engine costs 52.75 ms and four cost 111.73 ms. Each extra step therefore adds about 19.7 ms, while the batch of four in OneFlow costs 57.95 ms, 5.2 ms more than one step (my calculation). With the engine, OneFlow+ is 1.1–12.3% slower than one-step Native.

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="en" %}

Figure 3 varies N for Fast-WAM without the engine. On Handover Block, OneFlow raises success from 18% to 88% as N goes from 1 to 10 while its latency stays between 119.3 and 126.2 ms. Across the four tasks its speedup over Native grows from none at N = 1 to 1.28–1.36× at N = 2 and 3.78–3.85× at N = 10. At N = 2 the Native line sits above OneFlow in all four panels as read from the plot, and on Open Microwave and Stack Bowls Three the two lines cross several times up to N = 10. Each point is 50 episodes, so the figure establishes the flat latency more firmly than an ordering of success at a given N. Without the engine, peak GPU memory stays within 2.1% of N-step Native up to N = 16. With it, GR00T N1.7 grows from 7.49 to 13.97 GiB over that range, and at N = 16 the two WAMs need 34.25 and 35.20 GiB on the A100. [Fig. 3](https://arxiv.org/pdf/2612.37079v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.37079v1#page=8) · [Appendix C.7](https://arxiv.org/pdf/2612.37079v1#page=19)

### What the hockey table can and cannot separate

{% assign tasks = page.figures[4] %}{% include paper-figure.html figure=tasks lang="en" %}

For each real task the policy was trained on 100 demonstrations and every method ran 50 evaluation episodes. Hockey and car following were demonstrated with a SpaceMouse, bottle grasping and conveyor stacking with GELLO. All four methods use four denoising levels in the same synchronous loop. Latency is median model inference on the RTX 4090. [Table 12](https://arxiv.org/pdf/2612.37079v1#page=18) · [Appendix C.4](https://arxiv.org/pdf/2612.37079v1#page=19) · [Appendix B.3](https://arxiv.org/pdf/2612.37079v1#page=16)

| GR00T N1.7 on the Franka | Median inference | Hockey, pucks returned | Rolling bottle grasped | Six conveyor bowls stacked | Car in wrist view |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native | 46.99 ms | 6% | 18% | 0% | 12% |
| Native + engine | 28.77 ms | 12% | 36% | 14% | 16% |
| OneFlow | 27.98 ms | 34% | 44% | 22% | 24% |
| OneFlow+ | 11.97 ms | 66% | 72% | 30% | 54% |

Hockey is scored over 500 launched pucks and car following over 1,000 s of motion. For the car, wrist frames sampled at 10 fps were labelled by GPT 6.1 Terra under a fixed prompt, and every 60 fps video was then inspected by hand.

Rows two and three take almost the same time and both exceed one control interval. They differ in the sampler, and OneFlow is ahead on all four tasks. Rows three and four share the sampler and differ in the engine, which cuts latency from 27.98 to 11.97 ms. Down the four rows hockey gains 6, 22 and 32 points, 60 in total (my calculation). Just over half of the 60-point rise arrives only when inference fits inside the 16.67 ms interval.

In my reading, the table leaves four things open. It has no intervals, and at matched latency the bottle and conveyor gaps are 4 episodes out of 50 each (my calculation). The loop executes one action per call and waits for inference, a setting that penalizes a 47 ms policy most. Executing several actions per chunk or running inference asynchronously was not tried, and RTC appears only in the related work. No row runs one-step Native with the engine. On the A100 that configuration took 8.90 ms against 9.77 ms for OneFlow+, so it would probably fit the interval on the RTX 4090 as well. Finally, the smoother arm motion is an observation by the authors. The measured reductions of 15.3% in within-chunk variation and 32.3% in boundary jumps come from 750 simulated RoboMimic episodes. [§2](https://arxiv.org/pdf/2612.37079v1#page=3) · [Table 10](https://arxiv.org/pdf/2612.37079v1#page=17) · [Fig. 4](https://arxiv.org/pdf/2612.37079v1#page=7)

## Further Analysis

A receding-horizon policy revisits every planned action several times before executing it, and OneFlow lets the sequential part of denoising ride on those revisits. I would reuse the aligned-reuse control of Appendix C.8 first, because it separates the benefit of carrying a draft across observations from the cost of computing it. [PipeKV attacks the same delay from the other side by overlapping ten sequential passes with encoding on a second GPU after fine-tuning the action expert](/paper/p/2612.37657/). OneFlow needs no training, yet on the two VLAs the sampler change alone gives 1.9×, because one Native step with its encoding already takes 66.08 of 131.12 ms on Xiaomi Robotics 0 and 52.75 of 111.73 ms on GR00T N1.7. [Table 10](https://arxiv.org/pdf/2612.37079v1#page=17)

**Limitation (authors).** The WAMs run in their current-frame modes, and extending the diagonal schedule to online multi-step video latents is left open. The engine targets desktop and server GPUs such as the RTX 4090 and A100, and onboard hardware would need lighter kernels. OneFlow requires E < H, sequential initialization at reset and fixed H, E and N. [Appendix D](https://arxiv.org/pdf/2612.37079v1#page=21)

**Limitation (my reading).** The robot evidence is one arm and one policy with 50 episodes per cell, in a loop that favors short calls. The public repository at commit bcadfd1, released under the PolyForm Noncommercial 1.0.0 license, holds the sampler, five adapters, the engine, tests and a latency benchmark. When I checked on 2026-12-25 I found no closed-loop rollout scripts, real-robot checkpoints or demonstrations there, so reproducing the success rates means rebuilding the evaluation loops. [Repository](https://github.com/ky-ji/OneFlow/tree/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed)

**Proposed check.** Add one row to Table 12 with the same checkpoint and loop, one-step Native with the engine, and count returned pucks out of 500 with an interval over the 50 episodes. A result near 66% would attribute the last rise to latency alone. A clearly lower result would credit the four denoising levels that OneFlow keeps.

### Related Papers

- [How MARS speeds up Fast-WAM 3.17× on LIBERO without training by trimming attention and repeated denoising work, where OneFlow keeps every step and batches them](/paper/p/2610.17141/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Flow policy는 noise를 action chunk로 바꾸기까지 network를 여러 번 차례로 호출해야 한다. Network를 네 번 통과하는 GR00T N1.7은 RTX 4090에서 호출 한 번에 46.99 ms가 걸렸는데, 목표 control interval은 16.67 ms다.
- **기여.** OneFlow는 pretrained weight와 denoising step 수를 그대로 두고 그 step들을 연속된 replanning step에 나눠 싣는다. Episode의 첫 호출 이후에는 새 observation마다 batch forward pass 한 번만 쓴다.
- **Novelty.** Sampler가 noise level이 서로 다른 온전한 chunk N + 1개를 유지한다. Streaming alignment는 이들을 horizon을 따라 밀고 끝자리를 각 chunk의 noise level에 맞춰 채운다. Parallel reconstruction은 한 batch에서 나온 velocity와 고정 행렬로 모든 chunk를 다시 만든다.
- **검증.** Simulation benchmark 세 곳에서 multi-step sampling과의 paired 95% 신뢰구간은 0보다 위에 있거나 0을 포함한다. Franka에서 GR00T N1.7은 하키 퍽 500개 중 기존 sampler로 6%, OneFlow로 34%, engine을 더해 inference를 11.97 ms로 줄였을 때 66%를 되돌려 보냈다.
- **한계.** 두 sampler 모두에 engine을 붙이면 offline 속도 차이는 1.4–3.5배로, 대표 수치인 10.3–30.3배보다 작다. 실물 표에는 신뢰구간도, asynchronous baseline도, engine을 붙인 one-step policy도 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 퍽 하나에 control interval 스무 번

[Figure 1](https://arxiv.org/pdf/2612.37079v1#page=1)에서 퍽은 로봇 쪽으로 미끄러져 와서 타격된 뒤, 마지막 프레임인 333 ms에는 이미 되돌아가고 있다. 팔은 7-DoF Franka이고 GR00T N1.7이 제어한다. Tabletop 카메라와 손목 카메라(둘 다 Intel RealSense)가 960 × 540 RGB 영상을 60 fps로 보내고, 영상은 256 × 256으로 줄여 입력한다. Policy는 joint position, joint velocity, end-effector pose, gripper width로 이뤄진 24차원 state도 함께 읽는다. 출력은 60 Hz 간격의 action 16개로 된 chunk이고, 각 action은 6D Cartesian velocity와 gripper command다. 다음 observation을 받기 전에 첫 action 하나만 실행하며 180 Hz low-level controller가 이를 추종한다. 학습에는 이 task를 SpaceMouse로 시연한 demonstration 100개를 썼다. [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.3](https://arxiv.org/pdf/2612.37079v1#page=16)

이 loop는 synchronous하게 돈다. Inference가 반환돼야 command가 나가고 목표 간격은 16.67 ms다. 논문이 Native라고 부르는 policy 본래의 sampler는 noise chunk $$X_0$$에서 출발해 Euler update $$X_{i+1} = X_i + h_i\,v_\theta(X_i, t_i, o)$$를 네 번 적용한다. 여기서 $$v_\theta$$는 network가 예측한 velocity, $$t_i$$는 denoising time, $$h_i$$는 step 크기다. 각 update는 직전 update의 출력이 있어야 시작할 수 있다. RTX 4090에서 호출 한 번의 중앙값은 46.99 ms였다. Figure 1의 장면에는 control interval이 20번 들어가지만 Native 호출은 일곱 번 정도만 들어간다(필자의 계산). [Eq. 1](https://arxiv.org/pdf/2612.37079v1#page=3) · [Table 5](https://arxiv.org/pdf/2612.37079v1#page=7)

### 답 하나 대신 초안 다섯 개

OneFlow는 sampler가 중간 상태까지 보관하게 한다. 남은 denoising time을 $$r_i = 1 - t_i$$라고 하자. 공개된 GR00T adapter는 구간이 네 개일 때 균등한 grid를 쓰므로 chunk 다섯 개 $$X_0, \dots, X_4$$가 t = 0, 0.25, 0.5, 0.75, 1에 놓인다. $$X_0$$는 순수한 noise이고 $$X_4$$는 깨끗한 chunk다. Reset 때는 Native sampler를 평소처럼 한 번 돌리고 지나온 상태를 모두 저장한다. 따라서 episode의 첫 command에는 여전히 순차 pass 네 번이 든다. [§3.2](https://arxiv.org/pdf/2612.37079v1#page=4) · [commit bcadfd1의 GR00T adapter](https://github.com/ky-ji/OneFlow/blob/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed/src/oneflow_policy/backends/gr00t_n17.py)

저장한 chunk는 각각 action 16개가 모두 같은 noise level에 있는 온전한 sequence다. Network가 학습 때 받던 입력과 형태가 같으므로 weight와 layer를 바꿀 필요가 없다. 기존 streaming policy는 한 chunk 안에서 위치마다 noise level을 다르게 두고 그 입력에 맞춰 학습한다. OneFlow는 noise level의 차이를 chunk 사이에 둔다. [§2](https://arxiv.org/pdf/2612.37079v1#page=3)

{% assign overview = page.figures[1] %}{% include paper-figure.html figure=overview lang="ko" %}

### 프레임 하나가 초안에 하는 일

둘째 프레임부터는 replanning step마다 같은 네 가지 연산을 수행한다. H는 chunk 길이, E는 step마다 실행하는 action 수, d는 action 차원이다. 하키 실험에서는 H = 16, E = 1, N = 4다. [Algorithm 1](https://arxiv.org/pdf/2612.37079v1#page=13)

| 연산 | 입력 | 계산 | 다음으로 넘기는 값 |
| --- | --- | --- | --- |
| Align | 저장해 둔 $$X_0 \dots X_{N-1}$$(각 H × d)와 새 noise $$\epsilon_k$$(E × d) | 각 chunk를 action E개만큼 밀고, 새로 생긴 끝자리 E개를 그 chunk의 noise level로 채운다 | Candidate $$C_0 \dots C_{N-1}$$ |
| Evaluate | Candidate와 각자의 시각 $$t_i$$, 최신 observation $$o_k$$ | Weight를 고정한 velocity network의 batch forward pass 한 번 | Velocity $$V_0 \dots V_{N-1}$$ |
| Reconstruct | $$C_i$$와 $$V_i$$ | Endpoint estimate $$D_i = C_i + r_i V_i$$를 구한 뒤 미리 계산한 행렬과 한 번 곱한다 | 갱신된 chunk $$X'_1 \dots X'_N$$ |
| Execute | $$X'_N$$ | 앞의 action E개를 controller로 보낸다 | $$X'_0 \dots X'_{N-1}$$, 다음 프레임을 위해 저장 |

**Streaming alignment.** Action 하나를 실행하고 나면 저장된 chunk는 양 끝이 모두 어긋난다. 첫 항목은 이미 지나간 시점을 가리키고, horizon 끝에 새로 들어온 시점에는 항목이 없다. OneFlow는 각 chunk의 첫 action을 버리고 나머지 15개를 앞으로 당긴다. Source noise $$Z = X_0$$도 같이 밀어 각 action이 처음 출발한 noise와 계속 짝을 이루게 한다. 비어 있는 마지막 자리에는 그 chunk의 마지막 action에서 해당 source noise의 $$r_i$$배를 뺀 나머지를 복사하고 $$r_i \epsilon_k$$를 더한다. 모든 chunk에 같은 $$\epsilon_k$$를 쓰므로 $$C_0$$는 다시 순수한 noise가 된다. 결국 새 시점은 어느 level에서나 바로 옆 action을 복사해 noise를 다시 입힌 값에서 출발한다. GR00T N1.7은 action을 40 × 132 tensor에 담는데, 이 가운데 active horizon만 민다. [Eqs. 3–5](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.37079v1#page=13)

**Parallel reconstruction.** 공개된 GR00T adapter는 최신 observation에 대한 backbone 출력을 한 번만 계산해 candidate 네 개에 반복해서 쓴다. Endpoint estimate $$D_i$$는 candidate i가 지금의 velocity를 남은 경로 끝까지 유지했을 때 도달할 깨끗한 chunk다. Candidate마다 평범한 Euler step $$C_i + h_i V_i$$를 한 번씩 적용하면 모든 level이 갱신되기는 하지만, 한 level에서 일어난 수정이 다른 level에 전해지지 않는다. OneFlow는 $$X'_0 = C_0$$에서 출발해, 이미 갱신한 앞 chunk를 그 level의 endpoint estimate 쪽으로 일정 비율만큼 옮긴다.

$$
X'_{i+1} = \alpha_i X'_i + (1 - \alpha_i)\,D_i, \qquad \alpha_i = \frac{r_{i+1}}{r_i}
$$

$$D_i$$는 고정해 두므로 $$X'_i$$에서 network를 다시 호출하지 않는다. Estimate 네 개가 모두 같은 pass에서 나오기 때문에 이 점화식을 풀면 grid에만 의존하는 가중치가 된다. 구간이 네 개인 균등 grid에서는 다음과 같다(Eq. 8로 구한 필자의 계산). [Eqs. 6–7](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.37079v1#page=13)

$$
\begin{gathered}
X'_1 = \tfrac{3}{4}C_0 + \tfrac{1}{4}D_0,\\
X'_2 = \tfrac{1}{2}C_0 + \tfrac{1}{6}D_0 + \tfrac{1}{3}D_1,\\
X'_3 = \tfrac{1}{4}C_0 + \tfrac{1}{12}D_0 + \tfrac{1}{6}D_1 + \tfrac{1}{2}D_2,\\
X'_4 = D_3.
\end{gathered}
$$

### 이 command를 만든 프레임들

마지막 줄이 command다. t = 0.75에 있던 candidate에서 최신 프레임의 velocity로 길이 0.25의 Euler step을 한 번 간 결과다. 그 candidate는 한 프레임 전에 noise가 더 많은 세 level의 endpoint estimate와 source noise를 섞어 만든 것이다. 그 estimate들은 다시 그 전 프레임에 만든 chunk에서 나왔고, 같은 식으로 계속 거슬러 올라간다. 초안 하나가 프레임마다 denoising level을 한 칸씩 나아가는 셈이고, Figure 1의 대각선 경로가 이를 나타낸다. N = 4일 때 프레임 k에 내보내는 command에는 프레임 k − 3부터 k까지가 반영된다. Native 호출은 시작할 때 받은 프레임 하나만 본다. [§3.4](https://arxiv.org/pdf/2612.37079v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.37079v1#page=3)

Observation이 그대로이고 실행한 action도 없다면, pass를 반복할 때마다 순차 Euler trajectory와 정확히 일치하는 step이 적어도 하나씩 늘어 결국 전체가 일치한다. 근사가 영향을 주는 것은 장면과 horizon이 움직이는 동안뿐이다. 논문의 world action model(WAM) 두 개인 Fast-WAM과 OpenWAM은 줄어드는 noise scale $$\sigma_i$$를 따라 적분한다. 이 경우에는 같은 규칙에 $$D_i = C_i - \sigma_i V_i$$와 $$\alpha_i = \sigma_{i+1} / \sigma_i$$를 쓰고, alignment에서는 $$r_i$$ 대신 $$\sigma_i / \sigma_0$$를 쓴다. [Appendix A.1](https://arxiv.org/pdf/2612.37079v1#page=13) · [Appendix A.2](https://arxiv.org/pdf/2612.37079v1#page=14)

### Loop가 막히는 지점

OneFlow는 연속된 horizon이 겹쳐야 하므로 계획한 action이 적어도 하나는 실행되지 않은 채 남아야 하고, H, E, N은 episode 동안 고정이다. Reset마다 순차 초기화 비용을 다시 치른다. [Appendix D](https://arxiv.org/pdf/2612.37079v1#page=21)

Pass가 16.67 ms를 넘기면 다음 command는 그 pass가 끝날 때까지 늦어진다. OneFlow만 적용한 호출은 RTX 4090에서 27.98 ms로 여전히 이 간격보다 길다. 저자들은 여기에 execution engine을 더한다. 초기화가 끝나면 tensor shape와 computation graph가 더는 변하지 않는다. Engine은 이 step을 CUDA graph로 capture해 replay하고, timestep embedding과 reconstruction 행렬을 미리 계산하며, observation conditioning을 모든 candidate에 대해 한 번만 계산하고, kernel을 fuse해 autotune한다. Engine을 붙인 OneFlow를 OneFlow+라고 부르며 호출 한 번에 11.97 ms가 걸렸다. [§3.5](https://arxiv.org/pdf/2612.37079v1#page=4) · [Appendix B.4](https://arxiv.org/pdf/2612.37079v1#page=17) · [Table 12](https://arxiv.org/pdf/2612.37079v1#page=18)

공개 코드에는 논문에 나오지 않는 실패 분기가 더 있다. GR00T adapter는 pass가 유한하지 않은 값을 내면 오류를 내고 이전 chunk를 그대로 둔다. Asynchronous 실행을 위한 training-free 방법인 real-time chunking(RTC)의 inpainting용 action prefix가 담긴 요청은 거부한다. 실행할 action 수가 설정한 E와 다른 요청도 거부한다. 하키 episode 하나는 발사한 퍽 10개로 이뤄진다. 점수는 퍽이 날아온 쪽으로 되돌려 보낸 비율이고 방법마다 50 episode를 평가했다. 논문은 gripper와 Franka의 기종을 밝히지 않았다. 다음 command가 47 ms 뒤에 올 때 low-level controller가 60 Hz용 velocity command를 어떻게 처리하는지도 적혀 있지 않다. [GR00T adapter](https://github.com/ky-ji/OneFlow/blob/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed/src/oneflow_policy/backends/gr00t_n17.py) · [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5)

## 검증 결과

### Pass 한 번으로 multi-step의 success rate가 유지되는가

Simulation에서는 policy마다 horizon과 step 수가 다르다. (H, E)는 RoboMimic에서 (16, 4), vision-language-action model(VLA) 두 개에서 (8, 1), WAM 두 개에서 (32, 8)이다. N은 flow-matching(FM) policy에서 8, Xiaomi Robotics 0에서 5, GR00T N1.7에서 4, WAM에서 10이다. VLA와 WAM의 N은 공식 구현의 step 수와 같다. NFE는 replanning step마다 network를 호출한 횟수이고 batch pass 한 번은 1로 센다. SimplerEnv는 Google Robot의 Visual Matching(VM)과 Variant Aggregation(VA), 그리고 WidowX task 네 개로 이뤄진다. 신뢰구간은 초기 scene을 단위로 한 95% bootstrap 구간이고, paired 열은 같은 scene끼리 짝지어 OneFlow에서 multi-step Native를 뺀 차이를 resampling한 것이다. [§4.1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.1](https://arxiv.org/pdf/2612.37079v1#page=14)

| Simulation benchmark와 policy | One-step Native | Multi-step Native | OneFlow, NFE 1 | Paired 95% 구간(point) |
| --- | ---: | ---: | ---: | --- |
| RoboMimic, MLP FM policy, state 입력 | 32.0% | 53.2%, N = 10 | 61.3%, N = 8 | +3.3에서 +12.9 |
| RoboMimic, MLP FM policy, RGB 입력 | 43.6% | 61.2%, N = 10 | 64.7%, N = 8 | +0.8에서 +6.1 |
| SimplerEnv, Xiaomi Robotics 0 | 72.0% | 74.0%, N = 5 | 81.3% | VM −0.3에서 +1.5, VA +1.7에서 +4.8, WidowX +11.8에서 +24.0 |
| SimplerEnv, GR00T N1.7 | 54.8% | 59.9%, N = 4 | 62.5% | VM −1.8에서 +1.5, VA +2.5에서 +6.1, WidowX −0.7에서 +8.0 |
| RoboTwin 2.0, Fast-WAM | 40.8% | 89.4%, N = 10 | 91.0% | +1.0에서 +2.2 |
| RoboTwin 2.0, OpenWAM | 48.4% | 82.1%, N = 10 | 88.3% | +5.5에서 +6.9 |

RoboMimic은 task 다섯 개에 초기 scene이 50개씩이다. Native는 scene마다 한 번, OneFlow는 tail noise를 바꿔 세 번 실행했다. SimplerEnv는 VM 756 episode, VA 1,803 episode, WidowX 576 episode이고 표의 점수는 세 평균에 같은 가중치를 준 값이다. RoboTwin 2.0은 task 50개마다 clean 100 episode와 randomized 100 episode여서 방법당 10,000 episode다. [Table 1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Tables 2–3](https://arxiv.org/pdf/2612.37079v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.37079v1#page=15) · [Tables 8–9](https://arxiv.org/pdf/2612.37079v1#page=16)

0보다 아래에 놓인 paired 구간은 없다. 두 VLA의 VM과 GR00T N1.7의 WidowX, 이렇게 세 구간은 0을 포함한다. Task별로 보면 결과가 고르지 않다. Ten-step Native와 비교하면 Fast-WAM의 task 50개 가운데 clean 11개와 randomized 8개에서 OneFlow가 더 낮다(Appendix C.3의 개수로 구한 필자의 계산). 학습 없이 pass 한 번만 쓰는 다른 방법은 GR00T N1.7에서 무너진다. Pass 한 번으로 제한한 ParaDiGMS와 ParaSolver는 평균 23.3%이고, 직전의 깨끗한 chunk에서 다시 출발하는 RTI-DP는 평균 20.2%다. Engine을 붙인 결과가 OneFlow와 수치상 똑같지도 않다. Xiaomi Robotics 0에서 OneFlow+는 79.2%, OneFlow는 81.3%다. 저자들은 낮은 precision에서 생기는 floating-point 차이가 개별 rollout의 결과를 바꿀 수 있다고 설명하며, 두 방법의 신뢰구간은 겹친다. [Appendix C.3](https://arxiv.org/pdf/2612.37079v1#page=19) · [Appendix B.2](https://arxiv.org/pdf/2612.37079v1#page=15) · [Appendix B.1](https://arxiv.org/pdf/2612.37079v1#page=14)

필자가 보기에 이 표가 말해 주는 범위는 다음 세 가지로 좁혀진다.

첫째, RoboMimic의 두 행은 조건이 같지 않다. Native는 zero source에서 N = 10으로 출발하고 OneFlow는 Gaussian tail noise와 N = 8을 쓴다. 둘 다 N = 10이고 같은 Gaussian source noise를 쓰는 Appendix C.8의 대조 실험에서는 state 평균이 60.0% 대 56.8%다. 차이가 8.1 point에서 3.2 point로 줄어든다(필자의 계산). Table 1에서 다섯 task의 차이를 더한 40.6 point 가운데 30.0 point는 Tool Hang 하나(56.0% 대 26.0%)에서 나온다(필자의 계산). 논문은 이 FM policy의 출처로 [Much Ado About Noising을 인용하는데, 그 연구에서 regression은 Tool-Hang과 Transport의 네 setting을 빼면 flow와 5% 이내였다](/paper/p/2512.01809/). [Appendix C.8](https://arxiv.org/pdf/2612.37079v1#page=20)

둘째, Xiaomi Robotics 0은 Native 한 step으로도 72.0%이고 다섯 step이 74.0%여서 지켜야 할 multi-step의 이점 자체가 작다. OneFlow의 우위는 대부분 평균 success rate가 60.8%에서 78.6%로 오른 WidowX에서 나온다. 직전 chunk를 이어 쓰는 RTI-DP도 WidowX에서는 73.6%에 이르지만 Google Robot의 여섯 열에서는 1.3%에서 26.7% 사이에 머문다. [Table 2](https://arxiv.org/pdf/2612.37079v1#page=6) · [Project page의 표](https://ky-ji.github.io/oneflow/)

셋째, WAM에서는 one-step Native가 pass 한 번을 쓰는 가장 강한 기준이 아니다. [Diagnose Before You Distill은 학습 없이 Fast-WAM의 one-step sampling을 고쳐 clean RoboTwin episode 2,400쌍에서 89.1%를 보고했다](/paper/p/2612.17052/). 평가한 episode 집합이 달라 OneFlow가 clean scene에서 얻은 91.1%와 순위를 매길 수는 없다. 그래도 고친 one-step sampler는 이 표에 빠져 있는 행이다.

출처끼리 어긋나는 곳도 하나 있다. Project page의 RoboMimic 표는 v1의 Table 1과 평균이 다르다. RGB 입력에서 PDF는 ten-step Native 61.2%, OneFlow 64.7%인데 project page는 둘 다 65.20%다. State 입력의 ten-step Native는 PDF에서 53.2%, project page에서 54.40%다. Project page의 각주는 task당 50 episode라고 적고 있고, PDF는 OneFlow를 scene마다 seed 세 개로 실행해 task당 150 episode다. 이 글은 PDF를 따랐다. [Project page](https://ky-ji.github.io/oneflow/) · [Table 1](https://arxiv.org/pdf/2612.37079v1#page=5) · [Appendix B.2](https://arxiv.org/pdf/2612.37079v1#page=15)

### Pass 한 번이 원래 sampler를 앞서는 이유

Component ablation은 Google Robot에서 Xiaomi Robotics 0을 replanning step마다 pass 한 번으로 평가했다. [Table 6](https://arxiv.org/pdf/2612.37079v1#page=8) · [Appendix B.5](https://arxiv.org/pdf/2612.37079v1#page=17)

| 변형 | VM | VA |
| --- | ---: | ---: |
| OneFlow | 89.2% | 75.9% |
| Source와 출력만 유지하고 중간 level은 보간 | 42.2% | 29.0% |
| N = 1 | 84.5% | 70.7% |
| Streaming alignment 제외 | 84.1% | 62.2% |
| 중간 chunk를 align된 candidate 그대로 둠 | 6.7% | 8.7% |

새 observation을 반영하지 않은 중간 초안은 아예 없는 것보다 훨씬 나쁘다. N = 1이면 VM에서 84.5%가 남지만 갱신하지 않은 초안을 쓰면 6.7%까지 떨어진다. 갱신 규칙의 세부 형태는 이보다 영향이 작다. Seed 하나로 신뢰구간 없이 비교한 표에서 level마다 독립적으로 Euler step을 적용하면 88.5%와 75.5%, OneFlow는 89.2%와 76.6%, velocity를 누적해 더하는 Euler는 85.8%와 67.4%다. [Table 14](https://arxiv.org/pdf/2612.37079v1#page=19)

{% assign controls = page.figures[2] %}{% include paper-figure.html figure=controls lang="ko" %}

Appendix C.8은 OneFlow가 Native를 넘어설 수 있는 이유를 묻는다. State를 입력으로 쓰는 RoboMimic task 다섯 개에서 H = 16, E = 4이고 둘 다 N = 10일 때 OneFlow는 60.0%, Native는 56.8%다. 대조 실험 네 묶음은 Native에서 요인을 하나씩 바꾼다. [Appendix C.8](https://arxiv.org/pdf/2612.37079v1#page=20) · [Fig. 8](https://arxiv.org/pdf/2612.37079v1#page=21)

| Native에 적용한 대조 조건 | Success rate |
| --- | ---: |
| 새 source noise의 크기를 0, 0.25, 0.5, 1배로 조절 | 53.2%, 55.3%, 53.2%, 56.1% |
| Noise 없이 만든 command에 filter 적용 | 52.8% |
| 겹치는 예측을 평균한 뒤 filter 적용 | 55.2% |
| 새 chunk를 두 번 전 replan의 프레임으로 3 step, 직전 프레임으로 4 step, 최신 프레임으로 3 step denoise | 54.1% |
| 같은 프레임을 역순으로 사용 | 7.5% |
| Solve마다 지연된 프레임 하나만 사용 | 21.5% |
| 같은 3 + 4 + 3 schedule이지만 chunk를 replan 두 번 앞서 시작하고 미완성인 채 밀어서 이어 감 | 61.2% |

마지막 조건만 차이를 재현하며, 저자들은 align한 미완성 chunk를 replanning step을 넘겨 이어 가는 데서 이득이 나온다고 결론짓는다. 이 조건은 여전히 chunk 하나에 pass 열 번을 쓰는 순차 sampler다. 필자가 보기에 batch 처리는 이득의 원천이 아니고, 이어 쓰기의 비용을 감당할 수 있게 하는 수단이다. 실험은 한 policy 계열과 task 다섯 개에 한정된다.

보관한 상태가 변화에 대한 반응을 늦추지는 않을까? OpenWAM의 Place Object Stand에서 물체를 들어 올린 뒤 stand를 x축으로 8 cm 옮겼다. 조건당 150 episode에서 ten-step Native는 57.3%, one-step Native는 32.0%, OneFlow는 66.0% 성공했다. Stand를 옮기지 않았을 때는 세 방법이 각각 86.7%, 54.7%, 88.0%다. [Table 13](https://arxiv.org/pdf/2612.37079v1#page=19)

### 30배는 어디에서 나오는가

Latency는 A100에서 batch size 1로 48번 warm-up한 뒤 요청 120번을 잰 중앙값이다. CPU에 있는 observation에서 시작해 decode된 action이 CPU에 돌아올 때까지를 잰다. Simulator step과 한 번만 치르는 compile, graph capture, autotuning은 제외한다. [Appendix B.4](https://arxiv.org/pdf/2612.37079v1#page=17)

| Policy와 N | Native | OneFlow | OneFlow+ | Native + engine | One-step Native + engine | Native + engine ÷ OneFlow+ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FM policy, RGB, N = 8 | 25.05 ms | 12.17 ms | 0.99 ms | 3.47 ms | 0.93 ms | 3.5배 |
| Xiaomi Robotics 0, N = 5 | 131.12 ms | 69.80 ms | 12.68 ms | 17.50 ms | 12.54 ms | 1.4배 |
| GR00T N1.7, N = 4 | 111.73 ms | 57.95 ms | 9.77 ms | 16.39 ms | 8.90 ms | 1.7배 |
| OpenWAM, N = 10 | 447.08 ms | 110.62 ms | 19.40 ms | 49.12 ms | 17.50 ms | 2.5배 |
| Fast-WAM, N = 10 | 503.53 ms | 103.20 ms | 16.62 ms | 51.83 ms | 14.80 ms | 3.1배 |

마지막 열은 필자의 계산이고 논문이 제시한 1.4–3.5배와 일치한다. [Table 4](https://arxiv.org/pdf/2612.37079v1#page=7) · [Table 10과 Appendix C.2](https://arxiv.org/pdf/2612.37079v1#page=17)

대표 수치 10.3–30.3배는 첫째 열을 셋째 열로 나눈 값이어서, engine이 있는 sampler와 없는 sampler를 비교한다. Sampler만 바꾸면 1.9–4.9배다. Engine은 Native도 6.8–9.7배 빠르게 한다(필자의 계산). GR00T N1.7에서 engine 없는 Native는 한 step에 52.75 ms, 네 step에 111.73 ms가 걸린다. Step 하나를 추가할 때마다 약 19.7 ms가 드는 셈이고, OneFlow에서 네 개를 한 batch로 처리하면 57.95 ms로 한 step보다 5.2 ms 길다(필자의 계산). Engine을 쓰면 OneFlow+는 one-step Native보다 1.1–12.3% 느리다.

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="ko" %}

Figure 3은 engine 없이 Fast-WAM의 N을 바꾼다. Handover Block에서 N이 1에서 10으로 늘 때 OneFlow의 success rate는 18%에서 88%로 오르고 latency는 119.3–126.2 ms에 머문다. 네 task에서 Native 대비 속도 향상은 N = 1에서 없다가 N = 2에서 1.28–1.36배, N = 10에서 3.78–3.85배가 된다. 그래프에서 읽으면 N = 2에서는 네 panel 모두 Native 선이 OneFlow보다 위에 있고, Open Microwave와 Stack Bowls Three에서는 N = 10까지 두 선이 여러 번 엇갈린다. 점 하나가 50 episode이므로 이 그림은 특정 N에서의 success rate 순위보다 latency가 일정하다는 점을 더 분명하게 보여 준다. Engine이 없을 때 peak GPU memory는 N = 16까지 N-step Native와의 차이가 2.1% 이내다. Engine을 쓰면 GR00T N1.7은 같은 범위에서 7.49 GiB에서 13.97 GiB로 늘고, N = 16일 때 두 WAM은 A100에서 34.25 GiB와 35.20 GiB가 필요하다. [Fig. 3](https://arxiv.org/pdf/2612.37079v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.37079v1#page=8) · [Appendix C.7](https://arxiv.org/pdf/2612.37079v1#page=19)

### 하키 표로 가를 수 있는 것과 없는 것

{% assign tasks = page.figures[4] %}{% include paper-figure.html figure=tasks lang="ko" %}

실물 task마다 demonstration 100개로 policy를 학습했고 방법마다 50 episode를 평가했다. 하키와 car following은 SpaceMouse로, bottle grasping과 conveyor stacking은 GELLO로 시연했다. 네 방법 모두 denoising level 네 개를 쓰고 같은 synchronous loop에서 실행한다. Latency는 RTX 4090에서 잰 model inference의 중앙값이다. [Table 12](https://arxiv.org/pdf/2612.37079v1#page=18) · [Appendix C.4](https://arxiv.org/pdf/2612.37079v1#page=19) · [Appendix B.3](https://arxiv.org/pdf/2612.37079v1#page=16)

| Franka의 GR00T N1.7 | Inference 중앙값 | 하키, 되돌려 보낸 퍽 | 굴러가는 병 잡기 | Conveyor의 그릇 여섯 개 쌓기 | 손목 카메라에 자동차가 보인 시간 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native | 46.99 ms | 6% | 18% | 0% | 12% |
| Native + engine | 28.77 ms | 12% | 36% | 14% | 16% |
| OneFlow | 27.98 ms | 34% | 44% | 22% | 24% |
| OneFlow+ | 11.97 ms | 66% | 72% | 30% | 54% |

하키는 발사한 퍽 500개, car following은 1,000초의 주행을 기준으로 점수를 낸다. Car following에서는 손목 카메라 영상을 10 fps로 뽑아 GPT 6.1 Terra가 고정 prompt로 분류했고, 이후 60 fps 영상 전부를 사람이 확인했다.

둘째 행과 셋째 행은 걸리는 시간이 거의 같고 둘 다 control interval 하나를 넘는다. 다른 것은 sampler이고, 네 task 모두에서 OneFlow가 앞선다. 셋째 행과 넷째 행은 sampler가 같고 engine 유무가 달라 latency가 27.98 ms에서 11.97 ms로 줄어든다. 네 행을 차례로 따라가면 하키는 6, 22, 32 point씩 올라 모두 60 point가 오른다(필자의 계산). 60 point 상승의 절반 남짓은 inference가 16.67 ms 안에 들어왔을 때에야 생긴다.

필자가 보기에 이 표로 답할 수 없는 점이 네 가지 있다. 신뢰구간이 없고, latency를 맞춘 비교에서 bottle과 conveyor의 차이는 각각 50 episode 중 4 episode다(필자의 계산). Loop는 호출마다 action 하나만 실행하고 inference를 기다리는데, 이는 47 ms가 걸리는 policy에 가장 불리한 조건이다. 한 chunk에서 action을 여러 개 실행하거나 inference를 asynchronous하게 돌리는 조건은 시험하지 않았고, RTC는 관련 연구로만 언급된다. Engine을 붙인 one-step Native 행도 없다. 이 조건은 A100에서 8.90 ms로 OneFlow+의 9.77 ms보다 짧았으므로 RTX 4090에서도 interval 안에 들어올 가능성이 높다. 끝으로 팔의 움직임이 더 부드럽다는 것은 저자들의 관찰이다. Chunk 안의 변동 15.3% 감소와 경계에서의 도약 32.3% 감소는 simulation인 RoboMimic 750 episode에서 측정한 값이다. [§2](https://arxiv.org/pdf/2612.37079v1#page=3) · [Table 10](https://arxiv.org/pdf/2612.37079v1#page=17) · [Fig. 4](https://arxiv.org/pdf/2612.37079v1#page=7)

## 추가 분석

Receding-horizon policy는 계획한 action을 실행하기 전에 이미 여러 번 다시 계산하고, OneFlow는 denoising의 순차적인 부분을 그 반복에 싣는다. 필자라면 초안을 여러 observation에 걸쳐 이어 가는 이득과 그것을 계산하는 비용을 따로 볼 수 있는 Appendix C.8의 aligned reuse 대조 실험부터 가져다 쓰겠다. [PipeKV는 action expert를 fine-tuning한 뒤 순차 pass 열 번을 둘째 GPU의 encoding과 겹쳐 같은 지연을 반대쪽에서 줄인다](/paper/p/2612.37657/). OneFlow는 학습이 필요 없지만 두 VLA에서는 sampler만 바꿨을 때 1.9배에 그치는데, encoding을 포함한 Native 한 step이 Xiaomi Robotics 0에서 131.12 ms 중 66.08 ms, GR00T N1.7에서 111.73 ms 중 52.75 ms를 차지하기 때문이다. [Table 10](https://arxiv.org/pdf/2612.37079v1#page=17)

**한계(저자).** WAM은 current-frame mode로만 평가했고, 대각선 schedule을 online multi-step video latent로 넓히는 일은 남아 있다. Engine은 RTX 4090이나 A100 같은 desktop·server GPU를 대상으로 하며 onboard hardware에는 더 가벼운 kernel이 필요하다. OneFlow는 E < H, reset 때의 순차 초기화, 고정된 H·E·N을 전제한다. [Appendix D](https://arxiv.org/pdf/2612.37079v1#page=21)

**한계(필자의 판단).** 실물 근거는 팔 하나와 policy 하나를 칸마다 50 episode씩 평가한 것이고, 짧은 호출에 유리한 loop에서 얻었다. PolyForm Noncommercial 1.0.0 license로 공개된 repository의 commit bcadfd1에는 sampler, adapter 다섯 개, engine, test, latency benchmark가 있다. 2026-12-25에 확인했을 때 closed-loop rollout script와 실물용 checkpoint, demonstration은 찾지 못했으므로 success rate를 재현하려면 평가 loop를 다시 만들어야 한다. [Repository](https://github.com/ky-ji/OneFlow/tree/bcadfd13a6b05ab6c759e7295cf60a998a9d0fed)

**확인 제안.** 같은 checkpoint와 loop로 Table 12에 engine을 붙인 one-step Native 행을 추가하고, 퍽 500개 중 되돌려 보낸 수를 50 episode에 대한 신뢰구간과 함께 센다. 결과가 66%에 가까우면 마지막 상승은 latency만으로 설명된다. 뚜렷이 낮으면 OneFlow가 유지한 denoising level 네 개의 몫이 된다.

### 관련 논문

- [MARS는 학습 없이 attention과 반복되는 denoising 계산을 줄여 LIBERO의 Fast-WAM을 3.17배 빠르게 한다. 모든 step을 유지하고 batch로 묶는 OneFlow와 비교해 볼 만하다](/paper/p/2610.17141/)
