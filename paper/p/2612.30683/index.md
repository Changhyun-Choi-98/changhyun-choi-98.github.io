---
layout: paper-brief
nav_exclude: true
section: paper
title: "Do World-Action Models Need Dense World Context? Progressive Sparse Forcing for Action DiTs"
description: "Progressive Sparse Forcing raised FastWAM success on LIBERO-Plus from 51.4% to 58.9%. Why did DriveWAM run slower at the same two action steps?"
paper_id: "arxiv:2612.30683"
permalink: /paper/p/2612.30683/
comment_id: paper-2612.30683
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Hua Hu", "Zikang Zhou", "Chengtai Cao", "Peiliang Li", "Xiaozhi Chen", "Jianping Wang"]
affiliations: ["City University of Hong Kong", "Zhuoyu Technology, Shenzhen, China", "University of Electronic Science and Technology of China"]
venue: "arXiv preprint (cs.AI, cs.CV, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30683v1
aliases: ["Progressive Sparse Forcing", "PSF", "Depth-Aware Action-World Router", "DAAR", "Progressive Sparsity Schedule", "FastWAM", "IDM-WAM", "JD-WAM", "DriveWAM", "LIBERO-Plus", "PhysicalAI-Autonomous-Vehicles"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30683v1
  - label: Authors’ repository
    url: https://github.com/ZYT-AIM/PSF
summary: "Progressive Sparse Forcing lets each action consult the whole scene early and select fewer visual tokens in deeper layers. FastWAM gained 7.5 percentage points on LIBERO-Plus, while the reported 2.94× speedup on driving also required fewer denoising steps."
summary_ko: "Progressive Sparse Forcing은 초반에 장면 전체를 보여 주고 깊은 layer에서는 각 action이 참조할 visual token 수를 단계적으로 줄인다. FastWAM의 LIBERO-Plus 성공률은 7.5%p 올랐고, 주행 예측에서 보고한 2.94배 속도 향상에는 denoising step을 줄인 효과도 포함된다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.method, artifact.policy, family.wam, backbone.dit, fusion.cross-attention, mechanism.flow-matching, objective.velocity-prediction, mechanism.iterative-refinement, goal.robustness, goal.compute-efficiency, goal.inference-acceleration, goal.success-improvement, repro.hyperparameters]
featured_tags: [family.wam, backbone.dit, role.router, bench.libero, acceleration.step-reduction]
conditions:
  - label: "FastWAM, IDM-WAM and JD-WAM · reproduced dense controls on LIBERO"
    source: "§4.1, Tables 1 and 7, Appendix D.1"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, scenario.tabletop, modality.language, cameraview.multi-view, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, statistics.multiple-seeds, statistics.standard-deviation, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "FastWAM + PSF · observed frame only · LIBERO"
    source: "§§2–4, Table 1, Appendices C.3 and D.1"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.module-addition, role.router, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, scenario.tabletop, scenario.multi-stage, modality.language, cameraview.multi-view, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "IDM-WAM + PSF · inverse dynamics with noised future frames in training · LIBERO"
    source: "§4.1, Table 1, Appendices C.3 and D.1"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.module-addition, role.router, objective.inverse-dynamics, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, scenario.tabletop, modality.language, cameraview.multi-view, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "JD-WAM + PSF · joint video and action denoising · LIBERO"
    source: "§4.1, Table 1, Appendices C.3 and D.1"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.module-addition, role.router, taskgen.video-prediction, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, scenario.tabletop, scenario.multi-stage, modality.language, cameraview.multi-view, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Dense checkpoints · seven zero-shot perturbation axes in LIBERO-Plus"
    source: "§4.2, Table 4, Appendix D.1"
    tags: [methodrole.baseline, evalenv.simulation, evalcoverage.multi-task-evaluation, exposure.zero-shot, exposure.out-of-distribution, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "PSF checkpoints · zero-shot LIBERO-Plus, including bowl placement under altered lighting"
    source: "§4.2, Table 4, Appendices D.1 and D.4, Fig. 7"
    tags: [methodrole.proposed-method, role.router, evalenv.simulation, evalcoverage.multi-task-evaluation, task.pick-and-place, task.grasping, scenario.tabletop, modality.language, cameraview.multi-view, exposure.zero-shot, exposure.out-of-distribution, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "FastWAM · one training seed for stage count, router, bias and constant retention controls"
    source: "Table 5 and Appendix D.1"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, ablation.data-matched, protocol.closed-loop-rollout, metric.success-rate]
  - label: "FastWAM + PSF · matched perturbations of selected or unselected features on 16 LIBERO sequences"
    source: "Appendix D.3 and Table 8"
    tags: [methodrole.ablation, evalenv.offline-replay, bench.libero, protocol.offline-evaluation, probe.input-perturbation, probe.controlled-ablation, exposure.in-distribution, statistics.multiple-seeds, stage.offline-assessment]
  - label: "DriveWAM · dense inverse dynamics on recorded PhysicalAI-Autonomous-Vehicles clips"
    source: "§4.1, Tables 2–3 and 7, Appendices D.1–D.2"
    tags: [methodrole.baseline, objective.inverse-dynamics, taskgen.forecasting, dataunit.video-clip, execution.action-chunking, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, role.planner, probe.matched-baseline, metric.latency]
  - label: "DriveWAM + PSF · 3 s and 4 s trajectory errors and denoising step counts on PhysicalAI-AV"
    source: "Tables 2–3, 7, 9–10, Fig. 3, Appendices D.1–D.2"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.module-addition, role.router, objective.inverse-dynamics, taskgen.forecasting, dataunit.video-clip, execution.action-chunking, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, role.planner, acceleration.step-reduction, metric.latency]
  - label: "DriveWAM with and without PSF · resolution and view count sweep for one action forward pass"
    source: "§4.2, Table 6"
    tags: [methodrole.ablation, evalenv.software-benchmark, probe.controlled-ablation, cameraview.multi-view, metric.flops, metric.latency]
figures:
  - image: /paper/p/2612.30683/images/psf-router.webp
    alt:
      en: "A dense DiT block, a router scoring action and visual pairs, and a sparse block that adds the selected scores before softmax."
      ko: "Dense DiT block, action과 visual token 쌍에 점수를 매기는 router, 선택한 점수를 softmax 전에 더하는 sparse block."
    caption:
      en: "Follow the bottom row from the dense blocks to the first DAAR. In the center, one row of the score matrix belongs to one action. The red arrows on the right show how the action loss reaches the selected scores."
      ko: "아래쪽 경로에서 dense block이 첫 DAAR에 이르는 지점을 보자. 가운데 점수 행렬에서 한 행이 action 하나에 해당한다. 오른쪽 빨간 화살표는 action loss에서 선택된 점수로 gradient가 흐르는 경로다."
    locator: "Fig. 2 · p. 4"
    source: https://arxiv.org/pdf/2612.30683v1#page=4
  - image: /paper/p/2612.30683/images/bowl-attention.webp
    alt:
      en: "Attention maps for layers 5, 15, 21 and 26 as a simulated gripper moves a black bowl from the stove to a plate under changed lighting."
      ko: "조명이 바뀐 환경에서 시뮬레이션 gripper가 검은 그릇을 레인지에서 접시로 옮길 때 layer 5, 15, 21, 26의 attention map."
    caption:
      en: "Read across layer 15 from 3.0 to 6.0 seconds to follow the shift toward the plate. Read down a column to compare layers at one instant. Gray cells were excluded, and each panel has its own color scale."
      ko: "Layer 15의 3.0초부터 6.0초까지 가로로 읽으면 강조 영역이 접시 쪽으로 옮겨 간다. 한 열을 세로로 읽으면 같은 시점의 layer를 비교할 수 있다. 회색은 제외된 칸이며 색은 패널마다 따로 정규화했다."
    locator: "Fig. 7 · p. 27"
    source: https://arxiv.org/pdf/2612.30683v1#page=27
  - image: /paper/p/2612.30683/images/driving-steps.webp
    alt:
      en: "DriveWAM and DriveWAM with PSF at two to ten action denoising steps, with average and final displacement errors at four seconds."
      ko: "Action denoising 2~10회에서 DriveWAM과 PSF의 4초 평균 변위 오차와 최종 변위 오차."
    caption:
      en: "One video step is fixed. Compare red and gray at the same horizontal position for equal action step counts. Among the red points, average error is lowest at five steps and endpoint error at three."
      ko: "Video step은 1회로 고정했다. 같은 횟수의 action step을 비교하려면 같은 가로 좌표의 빨간 점과 회색 점을 읽는다. 빨간 점 중 평균 오차는 5회, 종점 오차는 3회에서 가장 작다."
    locator: "Fig. 3 · p. 9"
    source: https://arxiv.org/pdf/2612.30683v1#page=9
---

## At a Glance

- **Problem.** As a gripper carries a bowl toward a plate, action tokens can keep attending to the same table edge. A bright spot on an attention map alone tells us little about how much the motion depends on it.
- **Contribution.** Progressive Sparse Forcing (PSF) lets each action query choose which visual tokens it will consult in the deeper layers of a world-action model.
- **Novelty.** The router keeps 80%, 60% and then 40% of the eligible visual tokens. It also adds their scores to the attention logits so the existing denoising loss can train the router.
- **Evidence.** On 10,030 simulated LIBERO-Plus episodes per checkpoint, mean FastWAM success across three training runs rose from 51.4% to 58.9%. A separate test checked how predicted actions changed when selected features were corrupted.
- **Limitation.** At one video step and two action steps, PSF improved DriveWAM’s trajectory accuracy but increased latency by 27.6 ms. The reported 2.94× speedup uses a different starting budget.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which part of the scene matters for the next half second?

A simulated arm has to lift a black bowl from the stove and place it on a plate. Lighting differs from training. At 3.0 seconds, the overlay in layer 15 has a bright patch near the gripper at the stove. By 6.0 seconds the prominent region extends down toward the plate. It is tempting to read that sequence as evidence that the policy knows when to switch from grasping to placing. To test that reading, we need to know who chose the patches, what the colors measure and what happens if we damage the chosen features. [Figure 7](https://arxiv.org/pdf/2612.30683v1#page=27)

A world-action model (WAM) represents the scene as visual tokens and refines a noisy sequence of actions with a diffusion transformer (DiT). In a dense block, every action query can read every visual token allowed by the model’s mask. Its attention weights determine how strongly each value contributes. In the authors’ examples, the same robot base or table edge attracts attention across several layers and phases. A token at the edge may already contain information from elsewhere through visual self-attention. Its location alone cannot settle whether it is useful. [Figure 1](https://arxiv.org/pdf/2612.30683v1#page=2) · [Equation 1](https://arxiv.org/pdf/2612.30683v1#page=3)

The manipulation experiments use a third-person view and a wrist view, each 224 × 224 pixels. WanVideoVAE encodes images into 48-channel latents that are divided into tokens. T5 encodes the instruction. The model starts from Wan2.2-TI2V-5B plus an action DiT. Its video and action experts each have 30 layers and 24 attention heads, with hidden widths of 3,072 and 1,024 respectively. The paper describes the simulated task and views but leaves the arm model, the frame and units of the seven action coordinates and the exact robot state vector unspecified. [Appendix A.4](https://arxiv.org/pdf/2612.30683v1#page=18) · [Table 7 and Appendix D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

### One action query through three selections

Start with the first action of a FastWAM prediction. Its visual candidates come from the current observation. IDM-WAM adds future frames supplied during training, with noise applied to that condition, to learn the action that connects two states. JD-WAM denoises future video and actions together with separately sampled noise levels. The original mask determines which positions each action may see in all three cases. A future frame outside that mask can never enter through the router. [Appendix C.3](https://arxiv.org/pdf/2612.30683v1#page=21) · [Appendix D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

The first blocks read all permitted visual positions. At layer 10 the **Depth-Aware Action-World Router** (DAAR) reads the current action and visual hidden states after modulation by the denoising timestep and before attention. Separate projections create four routing heads of width 128. Each head computes a query-key dot product divided by √128 and adds a head weight predicted from the action. Taking log-sum-exp across heads gives a single relevance score for each action and visual position. The result is a matrix with one row per action query, so the first and last actions can choose different regions of one image. [Equations 3–4](https://arxiv.org/pdf/2612.30683v1#page=5)

For each row, DAAR multiplies the number of eligible positions by the retention ratio, rounds down and takes that many top scores. For illustration, a query with 100 eligible positions keeps 80 at layer 10, 60 at layer 20 and 40 at layer 25. Each boundary scores the original eligible set again. A patch dropped at layer 10 can return at layer 20. Between boundaries the model reuses the chosen indices and scores but gathers fresh keys and values from each layer. A new denoising pass starts the selection process again. [Equation 6](https://arxiv.org/pdf/2612.30683v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.30683v1#page=20)

How can the router learn from the action error when the indices are discrete? For each retained position the backbone computes its usual attention logit. PSF adds the selected score multiplied by a learned strength λ before softmax. Increasing a score can now change the weighted output even if the winning indices stay exactly the same. For one use of score s, the gradient is λ times its attention probability times the inner product of the output gradient with the difference between that position’s value and the weighted output. Each reuse contributes another term. This derivative holds the selected set fixed. [Equation 5](https://arxiv.org/pdf/2612.30683v1#page=5) · [Equations 18–19](https://arxiv.org/pdf/2612.30683v1#page=17)

### From a training target to a new view of the bowl

During training, flow matching draws Gaussian noise x₀ and a reference action sequence x₁. At time t the model receives xₜ = (1 − t)x₀ + tx₁ and predicts the velocity x₁ − x₀ under squared error. The action loss and the baseline’s weighted video loss train the system together. There are no object labels or auxiliary routing losses. For manipulation the authors start the three strengths at 0.02, 0.05 and 0.10, gradually reduce retention from 100% to its targets over 2,000 updates and train for ten epochs with AdamW at batch size 256. JD-WAM also gets Gaussian noise on the routing scores during training. [Equation 7](https://arxiv.org/pdf/2612.30683v1#page=6) · [Equation 8](https://arxiv.org/pdf/2612.30683v1#page=16) · [Appendices C.2 and D.1](https://arxiv.org/pdf/2612.30683v1#page=21)

Why start dense? At fixed flow time, applying the final readout to a hidden state would give velocity v and a clean endpoint estimate xₜ + (1 − t)v. Under a Lipschitz readout, the bound on its root mean squared error contains the final velocity error and a sum over the remaining residual updates. That sum gets shorter deeper in the network. Actual errors can still rise at an intermediate layer. The authors use this argument to motivate the schedule and apply the readout at the end during execution. [Appendix A.3, Proposition 1](https://arxiv.org/pdf/2612.30683v1#page=17)

At inference the model starts with noise and integrates the predicted velocities, using ten action denoising steps by default. It predicts 32 actions spanning 1.6 seconds. The simulator executes the first ten, covering half a second, before the policy plans again from a fresh observation if the episode continues. In the bowl task the next plan can therefore see where the grasp actually carried the bowl. Figure 7 gives snapshots through 7.0 seconds. The authors supply no individual success flag, timeout or recovery rule for this illustrated attempt. [Appendix D.1](https://arxiv.org/pdf/2612.30683v1#page=22) · [Appendices D.3–D.4](https://arxiv.org/pdf/2612.30683v1#page=23)

{% assign bowl = page.figures[1] %}{% include paper-figure.html figure=bowl lang="en" %}

Each panel shows a 7 × 7 grid from the primary camera. The authors average over attention heads and the first ten actions after softmax over the permitted keys, including action keys. Colors are scaled separately in each panel, so a red patch at 6.0 seconds could carry less absolute weight than a yellow one at 3.0 seconds. Gray means the router excluded the position. [Appendix D.4](https://arxiv.org/pdf/2612.30683v1#page=24)

### What would happen if a selected feature were damaged?

The authors tested this separately on 16 in-distribution LIBERO sequences, four from each suite, with FastWAM + PSF. On a clean pass they recorded the first router at the first denoising step. A position counted as selected if even one of the 32 action queries chose it. They drew ten positions from that union for one condition and ten from its complement for the other, matching counts per camera and Gaussian noise vectors. The noise was applied before the DiT with standard deviation equal to the root mean square of the clean features. [Appendix D.3](https://arxiv.org/pdf/2612.30683v1#page=23)

The clean pass determined where to inject noise, and each perturbed pass ran the router again before scoring all 32 × 7 action values against the reference. With three matched inference seeds, mean absolute error rose from 0.015284 to 0.017813 for selected positions and to 0.015465 for unselected positions. Those increases of 16.55% and 1.19% measure sensitivity of the whole prediction, including any change in routing. The same ordering held for 10 and 15 tokens at 0.5, 1 and 2 times the feature scale. These are prediction errors from repeated evaluations of a trained policy. The bowl illustration has no reported intervention of its own. [Table 8](https://arxiv.org/pdf/2612.30683v1#page=24)

## Evidence

### Where did the simulated arm gain the most?

Each dense model and its PSF counterpart used the same backbone, training data, optimizer settings and default inference budget. The authors evaluated 50 trials per task on LIBERO and transferred the same checkpoints to seven perturbation axes on LIBERO-Plus without adaptation. The table gives closed-loop success in percent, dense → PSF, with standard deviations across three independent training runs. Each LIBERO-Plus checkpoint ran 10,030 episodes. [Table 1](https://arxiv.org/pdf/2612.30683v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.30683v1#page=10) · [Table 7](https://arxiv.org/pdf/2612.30683v1#page=22)

| Simulation with external and wrist cameras | LIBERO | LIBERO-Plus | Plus, viewpoint shift only |
| --- | ---: | ---: | ---: |
| FastWAM | 96.3 ± 0.7 → 97.3 ± 0.6 | 51.4 ± 1.9 → 58.9 ± 2.8 | 18.3 → 35.9 |
| IDM-WAM | 98.1 ± 0.4 → 98.5 ± 0.2 | 66.7 ± 0.3 → 68.0 ± 0.3 | 36.2 → 40.7 |
| JD-WAM | 98.3 ± 0.2 → 98.7 ± 0.1 | 66.2 ± 1.4 → 66.7 ± 1.1 | 38.0 → 39.5 |

FastWAM gained 1.0 percentage point on LIBERO and 7.5 on LIBERO-Plus, including 17.6 for changed camera viewpoints. Its final overall Plus score still trailed dense IDM-WAM. Both future-conditioned models gained 0.4 points on LIBERO. On Plus they gained 1.3 and 0.5 respectively, yet both lost success under changed initial states. IDM-WAM fell from 63.8% to 62.2% there and JD-WAM from 65.2% to 64.3%. [Table 4](https://arxiv.org/pdf/2612.30683v1#page=10)

### Does the same number of visual tokens suffice?

The routed stages span ten, five and five layers. Their weighted mean retention is (10 × 0.8 + 5 × 0.6 + 5 × 0.4) / 20 = 65%. The constant control gives every routed layer 65%, with the same boundaries, learned router and score bias. It therefore takes visual capacity away from the first stage and gives it to the later ones while approximately matching total token count. The initial dense layers are outside this calculation. [Appendix D.1](https://arxiv.org/pdf/2612.30683v1#page=23)

| FastWAM control, one training seed | LIBERO success | LIBERO-Plus success |
| --- | ---: | ---: |
| Dense | 96.6% | 53.2% |
| Dense with learned score bias | 97.3% | 53.7% |
| Progressive, random selection | 97.6% | 54.1% |
| Progressive, backbone attention selection | 96.0% | 51.6% |
| Learned router and bias, constant 65% | 96.7% | 52.7% |
| Learned router and bias, progressive | 97.6% | 62.4% |

With the learned router and score bias in both runs, moving from constant to progressive retention raised LIBERO-Plus success from 52.7% to 62.4% on one training seed. The 9.7-point gap supports giving earlier layers a larger share of that budget. Random selection tied PSF on LIBERO but fell 8.3 points behind on Plus. That comparison changes both selection and score bias. Adding the bias alone to dense attention gained only 0.5 points on Plus. The three-seed estimate for the full method is 58.9%, so the one-seed result leaves the variability of the component effects open. [Table 5](https://arxiv.org/pdf/2612.30683v1#page=10)

### How can a slower pass still lead to a faster plan?

For the driving experiment, DriveWAM starts from Lingbot-VA and learns to predict visual latents and the car’s path on recorded PhysicalAI-Autonomous-Vehicles clips. The authors train on 4,000, 20,000 or 100,000 clips and evaluate 1,000 test samples. A prediction spans 120 positions at 10 Hz, split into three chunks. After each four-second chunk, the model refreshes its visual keys and values from the recorded observation. Average displacement error (ADE) averages position error over 30 or 40 steps, and final displacement error (FDE) measures it at the last step. This protocol measures three- and four-second forecasts within a chunk. The car never has to drive an uninterrupted twelve-second prediction. [Table 2](https://arxiv.org/pdf/2612.30683v1#page=7) · [Appendix D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

| Offline driving, video and action denoising counts | Latency (ms) | ADE at 4 s (m) | FDE at 4 s (m) |
| --- | ---: | ---: | ---: |
| Dense (3, 10) | 1,285.6 | 0.844 | 2.483 |
| Dense (1, 5) | 936.9 | 0.832 | 2.382 |
| Dense (1, 2) | 409.1 | 0.945 | 2.465 |
| PSF (1, 2) | 436.7 | 0.793 | 2.239 |
| PSF (1, 3) | 573.1 | 0.761 | 2.211 |

With one video and two action updates, PSF reduced ADE by 0.152 m and FDE by 0.226 m but added 27.6 ms. Compared with the default dense schedule of three and ten, the same PSF run achieved a speedup of 1,285.6 / 436.7 ≈ 2.94× and cut FDE by 9.8%. One can also ask how much accuracy costs at three action steps. The extra 136.4 ms buys another 0.028 m of endpoint accuracy. [Table 3](https://arxiv.org/pdf/2612.30683v1#page=8) · [Table 10](https://arxiv.org/pdf/2612.30683v1#page=25)

{% assign driving = page.figures[2] %}{% include paper-figure.html figure=driving lang="en" %}

For a fixed action forward pass, selecting at most K visual positions per action reduces the attention work to a term proportional to the number of actions times K. Scoring and gathering still cost time. At 480p with one view, PSF saved 17.5 GFLOPs while median latency rose from 96.7 to 106.8 ms. With three 720p views it fell from 145.4 to 122.5 ms, and with one 1440p view from 184.5 to 129.9 ms. These measurements cover the action branch alone. [Table 6](https://arxiv.org/pdf/2612.30683v1#page=9) · [Discussion](https://arxiv.org/pdf/2612.30683v1#page=11)

## Further Analysis

For a policy that must use different visual cues during a grasp and a placement, the useful design is to learn a separate selection for each action while keeping the early scene context available.

**Limitation (authors).** Sensitivity to selected features and changes in the attention maps leave open whether the policy has learned the identity of the object. [Section 5](https://arxiv.org/pdf/2612.30683v1#page=11)

**Proposed check.** Move the target plate and a similar distractor independently, then compare constant and progressive retention across several training seeds using the first change in the selected region and the fraction of bowls placed on the instructed plate.

### Related Papers

- [How AM-TEC sends selected visual and tactile tokens through an extra feed-forward expert](/paper/p/2612.07450/)
- [How WM-Horizon uses attention to choose when to take a new observation](/paper/p/2612.24268/)
- [How Diagnose Before You Distill tests fewer WAM denoising steps with existing weights](/paper/p/2612.17052/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 그릇을 들고 접시로 이동하는 동안에도 action token이 계속 같은 테이블 모서리에 attention을 보낼 수 있다. 그림에서 밝게 보이는 곳이 움직임을 결정하는 데 얼마나 중요한지는 따로 확인해야 한다.
- **기여.** Progressive Sparse Forcing(PSF)은 world-action model의 깊은 layer에서 각 action query가 참조할 visual token을 직접 고르게 한다.
- **Novelty.** Router는 후보 중 80%, 60%, 40%를 차례로 남긴다. 선택한 점수를 attention logit에도 더하므로 기존 denoising loss로 router를 학습할 수 있다.
- **검증.** Checkpoint당 시뮬레이션 10,030회를 평가한 LIBERO-Plus에서 FastWAM을 세 번 훈련해 얻은 평균 성공률이 51.4%에서 58.9%로 올랐다. 선택한 feature를 교란했을 때 예측 action이 얼마나 바뀌는지도 따로 측정했다.
- **한계.** Video step 1회, action step 2회로 맞추면 PSF를 적용한 DriveWAM의 궤적 오차가 줄지만 latency는 27.6 ms 늘었다. 논문의 2.94배 속도 향상은 출발점인 baseline의 step 수가 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 다음 0.5초의 움직임을 정할 때 장면의 어느 부분이 필요할까?

시뮬레이션 로봇 팔에 레인지 위의 검은 그릇을 집어 접시에 올려놓으라는 지시가 들어온다. 조명은 훈련 때와 다르다. 3.0초의 layer 15를 보면 레인지 근처 gripper에 밝은 영역이 있다. 6.0초에는 강조된 곳이 아래쪽 접시까지 이어진다. 이 장면만 보면 policy가 그릇을 집는 단계에서 내려놓는 단계로 넘어갈 시점을 알아냈다고 읽기 쉽다. 그렇게 해석하려면 누가 이 영역을 골랐는지, 색의 의미는 무엇인지, 선택한 feature를 훼손했을 때 action이 달라지는지를 살펴야 한다. [그림 7](https://arxiv.org/pdf/2612.30683v1#page=27)

World-action model(WAM)은 장면을 visual token으로 표현하고, diffusion transformer(DiT)로 잡음이 섞인 action sequence를 여러 차례 다듬는다. Dense block에서 각 action query는 원래 모델의 mask가 허용하는 모든 visual token을 읽을 수 있다. 각각의 value가 출력에 얼마나 기여할지는 attention weight로 정한다. 저자들이 살펴본 예시에서는 여러 layer와 작업 단계에 걸쳐 로봇 받침대나 테이블 모서리에 계속 attention이 몰렸다. 모서리에 해당하는 token도 시각 정보끼리 주고받는 self-attention을 거쳐 주변 물체의 정보를 담을 수 있다. 따라서 그 위치만으로 불필요한 정보라고 판단하기 어렵다. [그림 1](https://arxiv.org/pdf/2612.30683v1#page=2) · [식 1](https://arxiv.org/pdf/2612.30683v1#page=3)

조작 실험에서는 외부 camera와 손목 camera가 각각 224 × 224 크기의 영상을 제공한다. WanVideoVAE는 영상을 48채널 latent로 압축하고, 모델은 이를 patch로 나누어 token을 만든다. 언어 지시는 T5가 인코딩한다. 초기 모델은 Wan2.2-TI2V-5B와 action DiT를 결합했다. Video expert와 action expert는 각각 30개 layer와 24개 attention head를 갖고 hidden dimension은 순서대로 3,072와 1,024다. 원문에는 조작 환경과 camera 위치가 나오지만 팔 기종, 7차원 action의 좌표계와 단위, robot state vector의 정확한 구성은 명시되지 않았다. [부록 A.4](https://arxiv.org/pdf/2612.30683v1#page=18) · [표 7과 부록 D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

### 한 action query가 세 번의 선택을 거치는 과정

FastWAM이 예측할 첫 번째 action을 따라가 보자. 참조할 수 있는 시각 정보는 현재 관측에서 나온다. IDM-WAM은 두 상태를 잇는 action을 학습하기 위해 훈련 때 미래 영상도 제공하고 이 조건에 잡음을 섞는다. JD-WAM은 미래 영상과 action의 noise level을 따로 뽑고 둘을 함께 denoise한다. 세 구조 모두 어떤 위치를 볼 수 있는지는 먼저 원래 모델의 mask가 정한다. 이 mask가 가린 미래 frame은 router를 거쳐서도 볼 수 없다. [부록 C.3](https://arxiv.org/pdf/2612.30683v1#page=21) · [부록 D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

초반 block은 허용된 위치를 전부 읽는다. Layer 10에서 **Depth-Aware Action-World Router**(DAAR)가 처음 작동한다. 입력은 현재 denoising timestep에 따라 조정된 attention 직전의 action과 visual hidden state다. 두 입력을 각각 projection해 차원 128인 routing head 네 개를 만든다. 각 head는 query와 key의 내적을 √128로 나눈 뒤, action으로부터 예측한 해당 head의 가중치를 더한다. 네 출력을 log-sum-exp로 합치면 action 하나와 시각 위치 하나 사이의 관련도 점수가 나온다. 이 행렬에서 한 행은 action query 하나에 해당한다. 한 이미지라도 첫 action과 마지막 action이 중요하게 보는 부분은 달라질 수 있다. [식 3–4](https://arxiv.org/pdf/2612.30683v1#page=5)

DAAR는 행마다 허용된 위치 수에 보존 비율을 곱하고 소수점을 버린 다음, 그 수만큼 높은 점수순으로 위치를 고른다. 설명을 위해 후보가 100개라고 두면 layer 10에서 80개, layer 20에서 60개, layer 25에서 40개를 남긴다. 각 경계에서 원래 허용된 후보 전체에 다시 점수를 매긴다. 따라서 layer 10에서 빠진 patch도 layer 20에서 돌아올 수 있다. 다음 경계까지는 선택한 위치와 점수를 재사용하되 key와 value는 매 layer에서 새로 가져온다. 다음 denoising step의 forward pass에 들어가면 선택 과정도 처음부터 다시 시작한다. [식 6](https://arxiv.org/pdf/2612.30683v1#page=6) · [알고리즘 1](https://arxiv.org/pdf/2612.30683v1#page=20)

이산적인 위치를 고르는데 어떻게 action 오차로 router를 학습할까? Backbone은 선택한 위치에 대해 원래의 attention logit을 계산한다. PSF는 여기에 선택된 점수와 학습 가능한 강도 λ를 곱해 더한 뒤 softmax를 적용한다. 순위가 유지돼도 점수가 바뀌면 가중합의 결과가 달라질 수 있다. 점수 s를 한 번 사용할 때의 gradient는 해당 위치의 value에서 가중합 출력을 뺀 벡터와 출력 gradient를 내적하고 여기에 λ와 해당 위치의 attention 확률을 곱한 값이다. 같은 점수를 재사용할 때마다 이 기여분이 더해진다. 이 미분에서 선택한 위치 집합은 고정한다. [식 5](https://arxiv.org/pdf/2612.30683v1#page=5) · [식 18–19](https://arxiv.org/pdf/2612.30683v1#page=17)

### 학습에 쓴 정답이 다음 그릇 관측으로 이어지기까지

학습할 때 쓰는 flow matching은 Gaussian noise x₀와 정답 action sequence x₁을 뽑는다. 시점 t에서 입력은 xₜ = (1 − t)x₀ + tx₁이고 예측할 속도는 x₁ − x₀다. 이 속도의 제곱 오차가 action loss다. 여기에 baseline의 가중치를 그대로 쓴 video loss를 더해 학습한다. 별도의 물체 annotation이나 routing loss는 없다. 조작 모델은 세 단계의 λ를 0.02, 0.05, 0.10으로 초기화하고, 처음 2,000번의 update 동안 보존 비율을 100%에서 목표치까지 서서히 낮춘다. AdamW와 batch size 256으로 10 epoch 학습한다. JD-WAM에서는 훈련 중 routing score에도 Gaussian noise를 더한다. [식 7](https://arxiv.org/pdf/2612.30683v1#page=6) · [식 8](https://arxiv.org/pdf/2612.30683v1#page=16) · [부록 C.2와 D.1](https://arxiv.org/pdf/2612.30683v1#page=21)

초반에 장면 전체를 남겨 두는 이유도 있다. Flow time을 고정하고 중간 hidden state에 마지막 출력층을 가상으로 적용해 속도 v를 얻었다고 하자. 잡음이 사라진 종점의 추정치는 xₜ + (1 − t)v가 된다. 출력층이 Lipschitz 조건을 만족하면 이 추정치의 RMSE 상한에 최종 속도 오차와 앞으로 남은 residual update 크기의 합이 들어간다. 깊은 layer로 갈수록 이 합에 포함되는 항이 줄어든다. 실제 중간 오차는 일부 layer에서 커질 수도 있다. 저자들은 이 성질을 선택 시점을 정하는 근거로 쓰고 실제 실행에서는 마지막에 속도를 읽는다. [부록 A.3 명제 1](https://arxiv.org/pdf/2612.30683v1#page=17)

Inference는 잡음에서 출발해 예측한 속도를 적분한다. 기본 설정에서 action denoising을 10회 거쳐 1.6초에 걸친 action 32개를 만든다. 시뮬레이터는 앞의 10개를 0.5초 동안 실행하고, episode가 계속되면 policy가 새 관측을 받아 다시 계획한다. 그릇을 집은 뒤 실제로 어디까지 옮겼는지를 다음 계획에 반영할 수 있다. 그림 7은 7.0초까지 장면을 보여 준다. 이 개별 시도의 최종 성공 판정, 시간 제한, 실패 후 복구 규칙은 보고하지 않았다. [부록 D.1](https://arxiv.org/pdf/2612.30683v1#page=22) · [부록 D.3–D.4](https://arxiv.org/pdf/2612.30683v1#page=23)

{% assign bowl = page.figures[1] %}{% include paper-figure.html figure=bowl lang="ko" %}

각 패널은 주 camera에서 얻은 7 × 7 격자다. 저자들은 action key를 포함해 허용된 key 전체에 softmax를 적용한 뒤 시각 위치별 attention을 head와 첫 action 10개에 걸쳐 평균했다. 색은 패널마다 따로 정규화한다. 6.0초의 빨간 칸이 3.0초의 노란 칸보다 절대 가중치가 작을 수도 있다. 회색은 router가 제외한 위치다. [부록 D.4](https://arxiv.org/pdf/2612.30683v1#page=24)

### 골라 둔 feature를 교란하면 action은 얼마나 달라질까?

저자들은 FastWAM + PSF로 각 suite에서 네 개씩 뽑은 학습 분포 내 LIBERO 시퀀스 16개에 별도 실험을 했다. 먼저 깨끗한 입력으로 inference를 돌려 첫 denoising step에서 첫 router가 고른 위치를 기록했다. Action query 32개 중 하나라도 고른 위치는 선택 집합에 들어간다. 한 조건에서는 이 합집합에서 10개, 다른 조건에서는 나머지 위치에서 10개를 뽑았다. 두 조건에서 camera별 교란 개수와 Gaussian noise 벡터를 맞췄다. DiT에 들어가기 전의 feature에 잡음을 더했고, 표준편차는 원래 feature의 제곱평균제곱근과 같게 두었다. [부록 D.3](https://arxiv.org/pdf/2612.30683v1#page=23)

깨끗한 입력으로 교란할 위치를 정한 뒤 각 교란 조건에서 router를 다시 실행하고 32 × 7개 action 값 전체를 정답과 대조했다. 세 개의 inference seed를 조건별로 맞추자 평균 절대 오차가 0.015284에서 선택 위치를 교란할 때 0.017813, 비선택 위치를 교란할 때 0.015465로 올랐다. 각각 16.55%와 1.19%의 증가에는 교란 이후 선택이 바뀌면서 생긴 영향도 포함된다. 토큰 수를 10개와 15개, 잡음 강도를 원래 feature 크기의 0.5배, 1배, 2배로 바꿔도 순서는 같았다. 학습된 policy를 반복 평가한 예측 오차이며, 앞서 본 그릇 장면에 대해서는 별도 교란 결과가 없다. [표 8](https://arxiv.org/pdf/2612.30683v1#page=24)

## 검증 결과

### 시뮬레이션 조작에서 어느 조건이 가장 많이 개선됐나?

각 dense 모델과 PSF 모델은 backbone, 학습 데이터, optimizer 설정, 기본 inference step 수를 맞췄다. LIBERO에서는 task당 50회 시행하고 같은 checkpoint를 추가 학습 없이 LIBERO-Plus의 일곱 가지 교란 조건에 적용했다. 표는 세 번의 독립 훈련에 걸친 closed-loop 성공률(%)을 dense → PSF 순서로 표시했다. ±는 훈련 간 표준편차다. LIBERO-Plus에서는 checkpoint당 10,030개 episode를 평가했다. [표 1](https://arxiv.org/pdf/2612.30683v1#page=7) · [표 4](https://arxiv.org/pdf/2612.30683v1#page=10) · [표 7](https://arxiv.org/pdf/2612.30683v1#page=22)

| 외부·손목 camera 시뮬레이션 | LIBERO | LIBERO-Plus | Plus 중 시점 변경 |
| --- | ---: | ---: | ---: |
| FastWAM | 96.3 ± 0.7 → 97.3 ± 0.6 | 51.4 ± 1.9 → 58.9 ± 2.8 | 18.3 → 35.9 |
| IDM-WAM | 98.1 ± 0.4 → 98.5 ± 0.2 | 66.7 ± 0.3 → 68.0 ± 0.3 | 36.2 → 40.7 |
| JD-WAM | 98.3 ± 0.2 → 98.7 ± 0.1 | 66.2 ± 1.4 → 66.7 ± 1.1 | 38.0 → 39.5 |

FastWAM은 LIBERO에서 1.0%p, LIBERO-Plus에서 7.5%p 올랐고, 특히 camera 시점을 바꾼 조건에서 17.6%p 올랐다. 개선 후에도 Plus 전체 성공률은 dense IDM-WAM이 더 높다. 미래 상태를 활용한 두 모델은 LIBERO에서 각각 0.4%p씩 올랐다. Plus 전체에서는 순서대로 1.3%p, 0.5%p 올랐지만 초기 상태를 바꾼 조건에서는 둘 다 하락했다. IDM-WAM은 63.8%에서 62.2%, JD-WAM은 65.2%에서 64.3%로 떨어졌다. [표 4](https://arxiv.org/pdf/2612.30683v1#page=10)

### 남기는 visual token의 총량만 같으면 될까?

Router를 쓰는 세 구간의 길이는 10개, 5개, 5개 layer다. 따라서 layer 수로 가중평균한 보존 비율은 (10 × 0.8 + 5 × 0.6 + 5 × 0.4) / 20 = 65%다. 고정 비율 비교군은 경계 위치, 학습하는 router와 score bias를 유지하고 모든 구간에 65%씩 배분한다. 이렇게 하면 읽는 token 총량은 거의 같아도 첫 구간이 쓰던 일부를 뒤쪽 구간에 넘기게 된다. 계산에서 초반 dense layer는 제외했다. [부록 D.1](https://arxiv.org/pdf/2612.30683v1#page=23)

| FastWAM 비교군, 훈련 seed 한 개 | LIBERO 성공률 | LIBERO-Plus 성공률 |
| --- | ---: | ---: |
| Dense | 96.6% | 53.2% |
| Dense에 학습한 score bias 추가 | 97.3% | 53.7% |
| 단계별 감소, 무작위 선택 | 97.6% | 54.1% |
| 단계별 감소, backbone attention으로 선택 | 96.0% | 51.6% |
| 학습한 router와 bias, 65% 고정 | 96.7% | 52.7% |
| 학습한 router와 bias, 단계별 감소 | 97.6% | 62.4% |

훈련 seed 한 개에서 학습하는 router와 score bias를 모두 유지하고 고정 비율을 단계별 감소로 바꾸자 LIBERO-Plus 성공률이 52.7%에서 62.4%로 올랐다. 9.7%p의 차이는 앞쪽 구간에 더 많은 token을 배분하는 설계를 지지한다. 무작위 선택은 LIBERO에서 PSF와 동률이었지만 Plus에서는 8.3%p 낮았다. 이 비교에서는 선택 방식과 score bias 유무가 함께 달라진다. Dense에 bias만 추가한 경우 Plus에서 0.5%p 올랐다. PSF 전체를 세 번 훈련한 평균은 58.9%다. 각 구성요소의 효과가 seed에 따라 얼마나 달라질지는 한 번의 훈련으로 알기 어렵다. [표 5](https://arxiv.org/pdf/2612.30683v1#page=10)

### 한 번 계산할 때 더 오래 걸려도 계획이 빨리 나오는 이유

주행 실험의 DriveWAM은 Lingbot-VA로 초기화하고 PhysicalAI-Autonomous-Vehicles에 기록된 영상에서 미래 visual latent와 차량 궤적을 예측하도록 학습한다. 학습에는 클립 4천, 2만, 10만 개를 각각 쓰고 평가에는 표본 1천 개를 썼다. 예측 대상은 10 Hz로 120개 위치이며 이를 세 chunk로 나눈다. 4초짜리 chunk가 끝날 때마다 기록된 실제 관측으로 visual key와 value를 갱신한다. Average displacement error(ADE)는 처음 30개 또는 40개 위치의 평균 오차이고, final displacement error(FDE)는 해당 구간의 마지막 위치 오차다. 이 방식으로 chunk 안의 3초와 4초 예측을 평가한다. 차량이 예측대로 12초를 연속 주행했을 때의 결과는 알 수 없다. [표 2](https://arxiv.org/pdf/2612.30683v1#page=7) · [부록 D.1](https://arxiv.org/pdf/2612.30683v1#page=22)

| 오프라인 주행 예측 (video, action denoising 횟수) | Latency (ms) | 4초 ADE (m) | 4초 FDE (m) |
| --- | ---: | ---: | ---: |
| Dense (3, 10) | 1,285.6 | 0.844 | 2.483 |
| Dense (1, 5) | 936.9 | 0.832 | 2.382 |
| Dense (1, 2) | 409.1 | 0.945 | 2.465 |
| PSF (1, 2) | 436.7 | 0.793 | 2.239 |
| PSF (1, 3) | 573.1 | 0.761 | 2.211 |

Video 1회와 action 2회로 횟수를 맞추면 PSF를 적용했을 때 ADE는 0.152 m, FDE는 0.226 m 줄고 latency는 27.6 ms 늘어난다. 비교 대상을 video 3회와 action 10회를 쓰는 기본 dense 설정으로 바꾸면 같은 PSF가 1,285.6 / 436.7 ≈ 2.94배 빠르고 FDE가 9.8% 작다. 반대로 PSF에 시간을 더 들여서 얻을 수 있는 정확도도 보인다. Action step을 2회에서 3회로 늘리면 136.4 ms를 더 쓰고 종점 오차를 0.028 m 줄인다. [표 3](https://arxiv.org/pdf/2612.30683v1#page=8) · [표 10](https://arxiv.org/pdf/2612.30683v1#page=25)

{% assign driving = page.figures[2] %}{% include paper-figure.html figure=driving lang="ko" %}

Action forward pass 한 번을 기준으로 보면 action별로 visual token을 최대 K개만 선택할 때 해당 attention의 연산량은 action 수와 K의 곱에 비례한다. 점수를 계산하고 선택된 위치의 값을 모으는 데도 시간이 든다. 480p 영상 하나에서는 PSF가 17.5 GFLOPs를 아껴도 latency 중앙값이 96.7 ms에서 106.8 ms로 늘었다. 720p 영상 세 개에서는 145.4 ms에서 122.5 ms, 1440p 영상 하나에서는 184.5 ms에서 129.9 ms로 줄었다. 이 측정은 action branch만 포함한다. [표 6](https://arxiv.org/pdf/2612.30683v1#page=9) · [논의](https://arxiv.org/pdf/2612.30683v1#page=11)

## 추가 분석

그릇을 집을 때와 내려놓을 때 서로 다른 시각 단서가 필요한 policy라면 초반에는 전체 장면을 유지하고 이후에는 action마다 참조할 위치를 따로 학습하는 설계를 가져갈 수 있다.

**한계(저자).** 선택한 feature의 교란에 민감하고 attention map이 바뀐다는 사실만으로 policy가 물체의 정체를 파악했는지는 알 수 없다. [5절](https://arxiv.org/pdf/2612.30683v1#page=11)

**확인 제안.** 목표 접시와 비슷하게 생긴 다른 접시의 위치를 독립적으로 바꾸고, 여러 훈련 seed에서 고정 비율과 단계별 감소를 비교해 처음으로 선택 영역이 바뀐 시점과 지시한 접시에 그릇을 놓은 비율을 함께 기록해 볼 수 있다.

### 관련 논문

- [AM-TEC가 선택한 시각·촉각 token을 별도 feed-forward expert로 보내는 방법](/paper/p/2612.07450/)
- [WM-Horizon이 attention으로 다음 관측 시점을 정하는 방법](/paper/p/2612.24268/)
- [Diagnose Before You Distill이 기존 WAM 가중치로 denoising 횟수를 줄여 검증한 방법](/paper/p/2612.17052/)
