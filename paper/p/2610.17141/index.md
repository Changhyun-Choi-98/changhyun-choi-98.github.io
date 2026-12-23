---
layout: paper-brief
nav_exclude: true
section: paper
title: "MARS: Systematic Multi-Level Acceleration for World Action Models"
description: "MARS sped up Cosmos Policy 3.94× on LIBERO-PRO. Checking predicted visual changes kept success at 45.53%, versus 38.03% with unconditional reuse."
paper_id: "arxiv:2610.17141"
permalink: /paper/p/2610.17141/
comment_id: "paper-2610.17141"
date: 2026-12-23
published_on: 2026-10-12
language: en
comments: true
authors: ["Zengyuan Zuo", "Yongchang Zhang", "Guangyu Zhao", "Tianze Zhang", "Biao Wu", "Meng Fang", "Yiwu Zhong"]
affiliations: ["School of Intelligence Science and Technology, Peking University", "State Key Laboratory of General Artificial Intelligence, Peking University", "University of Technology Sydney", "University of Liverpool"]
venue: "arXiv (cs.CV)"
paper_version: "v3"
paper_url: "https://arxiv.org/abs/2610.17141v3"
aliases: ["MARS", "Cosmos Policy", "Fast-WAM", "LingBot-VA", "π0.5", "RoboCasa"]
resource_links:
  - label: "PDF"
    url: "https://arxiv.org/pdf/2610.17141v3"
  - label: "Code"
    url: "https://github.com/PKU-VaLuE-Lab/MARS"
summary: "MARS cuts the time Cosmos Policy spends on a LIBERO-PRO query from 1.4044 to 0.3564 seconds, with task success moving from 45.63% to 45.53%. It uses the proposed motion to choose how long to denoise and checks a fresh camera image before accepting a predicted view."
summary_ko: "MARS는 LIBERO-PRO에서 Cosmos Policy의 query당 시간을 1.4044초에서 0.3564초로 줄였고, success rate는 45.63%에서 45.53%로 바뀌었다. 첫 action 예측으로 denoising을 언제 끝낼지 정하고, 다음 query에서는 새 영상과 대조한 뒤에만 예측한 시각 정보를 쓴다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.empirical-analysis, goal.inference-acceleration, goal.compute-efficiency, release.open-code, release.evaluation-code, repro.evaluation-script, repro.seeds]
featured_tags: [family.wam, trainstage.training-free, acceleration.caching, bench.libero-pro, evalenv.real-robot]
conditions:
  - label: "Cosmos Policy · LIBERO diagnostics on attention removal, DiT residuals and predicted views"
    source: "§3.2, Fig. 2, Eq. 2, pp. 4–5"
    tags: [methodrole.baseline, family.wam, modelname.cosmos-predict2, mechanism.diffusion, mechanism.flow-matching, backbone.dit, fusion.cross-attention, inference.multi-step, stage.offline-assessment, evalenv.simulation, bench.libero, probe.controlled-ablation, taskgen.video-prediction]
  - label: "Cosmos Policy · original and competing training-free accelerators DiCache, C3ache and X-Cache"
    source: "Table 1, §4.1, Appendix A.2–A.3"
    tags: [methodrole.baseline, family.wam, modelname.cosmos-predict2, evalenv.simulation, bench.libero, bench.libero-pro, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.matched-baseline, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.flops]
  - label: "MARS on Cosmos Policy · LIBERO and LIBERO-PRO, Speed and Acc."
    source: "§§3.1–3.3, §4.1, Tables 1 and 8–9, Fig. 5, Appendix A"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.training-free, adapt.frozen-backbone, mechanism.diffusion, mechanism.flow-matching, backbone.dit, fusion.cross-attention, role.router, role.verifier, acceleration.caching, acceleration.pruning, acceleration.step-reduction, inference.single-step, inference.multi-step, taskgen.video-prediction, execution.closed-loop, execution.action-chunking, modality.language, cameraview.multi-view, evalenv.simulation, bench.libero, bench.libero-pro, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, scenario.long-horizon, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.flops]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "LIBERO-PRO released MARS evaluator · 16-action queue, 12 actions for routing, RGB comparison by default"
    source: "PKU-VaLuE-Lab/MARS 466e3ee7, cosmos-policy-final/liberopro_final/eval.sh and liberopro_scripts/wrapperfinal, run_libero_eval.py"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.training-free, evalenv.simulation, bench.libero-pro, execution.action-chunking, action.gripper-command, cameraview.multi-view, modality.language, role.router, role.verifier, stage.inference-only]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "LIBERO-PRO · removal of each accelerator, reuse controls, VAE layer and motion thresholds"
    source: "Tables 4–6, 10–11, Appendices F and I"
    tags: [methodrole.ablation, family.wam, modelname.cosmos-predict2, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, issue.distribution-shift, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.flops]
  - label: "Cosmos Policy versus MARS Acc. · paired LIBERO and LIBERO-PRO episodes, bottle transfer and microwave"
    source: "Appendix G, Figs. 6–7, pp. 17–19"
    tags: [methodrole.ablation, family.wam, modelname.cosmos-predict2, evalenv.simulation, bench.libero, bench.libero-pro, task.pick-and-place, task.grasping, object.articulated-object, scenario.multi-stage, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, probe.error-analysis, metric.success-rate]
  - label: "RoboCasa · simulated kitchen, original Cosmos Policy, DiCache, C3ache, X-Cache and Falcon"
    source: "§4.1, Table 2, Appendix A.1–A.3"
    tags: [methodrole.baseline, family.wam, modelname.cosmos-predict2, evalenv.simulation, armmodel.franka-panda, unseen.unseen-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.flops]
  - label: "RoboCasa · MARS on Cosmos Policy, 24 tasks with unseen object instances"
    source: "Table 2, Appendices A.1 and J, Table 12"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.training-free, evalenv.simulation, armmodel.franka-panda, unseen.unseen-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.action-chunking, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.flops]
  - label: "Fast-WAM on LIBERO and LingBot-VA on LIBERO-Long · released policies"
    source: "Table 3, §4.2, Appendix A.2"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Fast-WAM on LIBERO and LingBot-VA on LIBERO-Long · Transformer and diffusion acceleration"
    source: "Table 3, §4.2, Table 13"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.training-free, mechanism.diffusion, acceleration.step-reduction, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "π0.5 · unmodified VLA on LIBERO"
    source: "Table 3, §4.2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "π0.5 · compatible MARS components on LIBERO"
    source: "Table 3, §4.2, Table 13"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, acceleration.step-reduction, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "Franka Panda pear transfer · original Cosmos Policy on H20"
    source: "§4.4, Fig. 4, Table 7, Appendix A.1–A.2"
    tags: [methodrole.baseline, family.wam, modelname.cosmos-predict2, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Franka Panda pear transfer · original π0.5 on RTX 3090"
    source: "§4.4, Fig. 4, Table 7, Appendix A.1–A.2"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Franka Panda pear transfer · MARS on Cosmos Policy, H20"
    source: "§4.4, Fig. 4, Table 7, Appendix A"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.training-free, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Franka Panda pear transfer · MARS on π0.5, RTX 3090"
    source: "§4.4, Fig. 4, Table 7, Appendix A"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2610.17141/images/mars-framework.webp
    alt:
      en: "MARS skips attention operations and denoising work within a query and checks visual changes before the next query."
      ko: "한 query 안에서 attention과 denoising 연산을 줄이고 다음 query에서 영상 변화를 검사하는 MARS의 구조."
    caption:
      en: "Follow the purple arrow between queries. Only the comparison on the right can let a predicted view take the place of a fully encoded camera image."
      ko: "두 query를 잇는 보라색 화살표를 따라가 보자. 오른쪽 검사에서 변화 영역이 충분히 겹쳐야 예측한 token이 새 영상을 끝까지 encoding한 결과를 대신할 수 있다."
    locator: "Fig. 3 · p. 6"
    source: "https://arxiv.org/pdf/2610.17141v3#page=6"
  - image: /paper/p/2610.17141/images/bbq-sauce.webp
    alt:
      en: "In two LIBERO-PRO rollouts the sauce bottle ends on its side outside the basket or upright inside it."
      ko: "LIBERO-PRO에서 소스 병이 바구니 밖에 쓰러지거나 바구니 안에 들어간 두 rollout."
    caption:
      en: "Follow the reddish bottle between the fingers. The two outcomes separate after pickup. The lower row uses the accuracy setting."
      ko: "두 손가락 사이에 있는 붉은 소스 병을 따라가면 집은 뒤부터 결과가 갈린다. 아래 행은 Acc. 설정이다."
    locator: "Fig. 6 · top pair · p. 18"
    source: "https://arxiv.org/pdf/2610.17141v3#page=18"
  - image: /paper/p/2610.17141/images/latency-by-stage.webp
    alt:
      en: "Four LIBERO latency profiles show the VAE share rising to 47.7% and falling to 32.6% after reuse."
      ko: "LIBERO에서 VAE의 latency 비중이 47.7%까지 커졌다가 token 재사용 후 32.6%로 내려가는 네 단계."
    caption:
      en: "Read the seconds in blue alongside the percentages. Encoding takes almost the same time in the first three charts as the rest of the query gets cheaper."
      ko: "파란 부분의 시간과 비율을 함께 읽어야 한다. 앞 세 그래프에서는 나머지 연산이 빨라지는 동안 encoding 시간은 거의 그대로다."
    locator: "Fig. 5 · p. 17"
    source: "https://arxiv.org/pdf/2610.17141v3#page=17"
  - image: /paper/p/2610.17141/images/microwave.webp
    alt:
      en: "Cosmos Policy completes the mug and microwave sequence while MARS Acc. fails it in LIBERO-PRO."
      ko: "LIBERO-PRO에서 머그를 전자레인지에 넣고 닫는 과제에 Cosmos Policy는 성공하고 MARS Acc.는 실패한 두 장면."
    caption:
      en: "The goal includes closing the door. Both rows show the mug moving toward the oven, but the task labels reverse the ordering in the bottle example."
      ko: "문을 닫는 동작까지 목표에 포함된다. 두 행 모두 머그를 전자레인지 쪽으로 옮기지만 성공과 실패는 소스 병 사례와 반대로 갈린다."
    locator: "Fig. 7 · top pair · p. 19"
    source: "https://arxiv.org/pdf/2610.17141v3#page=19"
  - image: /paper/p/2610.17141/images/pear-transfer.webp
    alt:
      en: "The physical Panda gripper approaches a pear, carries it and releases it into a bowl."
      ko: "실물 Panda의 gripper가 배에 접근해 집어 올리고 그릇 안에 놓는 과정."
    caption:
      en: "This recorded demonstration identifies the physical task. Table 7 gives the results across trials for each policy."
      ko: "촬영한 시연으로 실물 과제의 동작 순서를 보여 준다. 정책별로 여러 번 실행한 결과는 Table 7에 있다."
    locator: "Fig. 4 · p. 10"
    source: "https://arxiv.org/pdf/2610.17141v3#page=10"
---

## At a Glance

- **Problem.** A world action model pays twice for vision. It predicts the next scene while choosing actions, then encodes what the cameras actually see. Trusting the prediction blindly can hide mistakes.
- **Contribution.** MARS accelerates an existing policy at three points without further training. It trims attention, reduces repeated denoising work and sometimes uses the predicted scene as the next visual input.
- **Novelty.** The first action estimate determines how much refinement to keep. A separate comparison of where the scene changed determines which predicted views to accept.
- **Evidence.** On LIBERO-PRO, Cosmos Policy went from 1.4044 to 0.3564 seconds per query with MARS Speed. Success went from 45.63% to 45.53%. Unconditional visual reuse reached 5.72× speedup at 38.03% success.
- **Limitation.** A similar average can conceal hundreds of episodes that switch outcomes. The physical evaluation covers a single pick-and-place task with a pear and a bowl.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A bottle between the fingers

Look at the fourth frame in each of the first two rows of Figure 6. In both runs, the gripper has picked up the barbecue sauce. The basket is to the right. The next part of the task is to carry the bottle there without letting go. That transfer raises two questions. How much computation does the robot need to plan that motion? Once it has moved, how much of the scene it imagined can it still trust? [Figure 6 and Appendix G](https://arxiv.org/pdf/2610.17141v3#page=18)

Cosmos Policy, the main world action model (WAM) in this study, receives several camera views, the robot state and a language instruction at each **policy query**. A variational autoencoder (VAE) compresses each view into a grid of visual tokens. T5-XXL embeds the instruction, which reaches the model through cross-attention. A diffusion Transformer (DiT) repeatedly refines noisy inputs. It generates a sequence of commands called an **action chunk**, a forecast of the visual tokens for each camera, a future robot state and a value estimate. All four come from the same generative process. [Equation 1](https://arxiv.org/pdf/2610.17141v3#page=4) · [Appendix A.2](https://arxiv.org/pdf/2610.17141v3#page=14)

Before the robot moves, MARS uses calibration queries to decide which attention operations to keep. Bypassing a cross-attention branch leaves its input on the residual path. For a self-attention head, the comparison is the block output with and without that head. MARS divides the L1 norm of each change by the input L1 norm with a small constant added to the denominator. It averages the ratio over queries and denoising steps. MARS skips the lowest-scoring branches and removes the lowest-scoring heads before aggregation, with separate budgets for each. The scores measure local output changes. The procedure needs neither grasp labels nor further training. [Figure 2](https://arxiv.org/pdf/2610.17141v3#page=4) · [Equation 2](https://arxiv.org/pdf/2610.17141v3#page=5) · [Equations 3–5](https://arxiv.org/pdf/2610.17141v3#page=6)

### What does the first denoising step reveal?

The first pass through the remaining DiT produces a provisional chunk with H rows of seven numbers, one row per proposed command. MARS takes the Euclidean length of the first three numbers in each row, the translation, and averages those lengths over H. A reach followed by a retreat can therefore have a large score even if the gripper ends where it started. Rotation and gripper opening do not enter this score. The paper uses 0.4 as the default threshold in its LIBERO-PRO sweep. It specifies neither a conversion to centimeters nor the coordinate frame for those three entries. [Equations 6–7](https://arxiv.org/pdf/2610.17141v3#page=7) · [Appendix F](https://arxiv.org/pdf/2610.17141v3#page=17)

Suppose the proposed transfer clears that threshold. MARS takes the first estimate as the final chunk. At or below the threshold, as might happen while aligning the fingers, the numerical solver keeps its original sequence of updates. It still saves work. At the first step MARS stores the difference between the output and input of the Transformer blocks. At each later step it embeds the current noisy input, adds that stored residual in place of running the blocks again and applies the projection for the current timestep. The solver can thus receive a different velocity at every update. In the LIBERO measurements the noisy input changed substantially while that residual changed relatively little. [Figure 2b](https://arxiv.org/pdf/2610.17141v3#page=4) · [§3.3.2](https://arxiv.org/pdf/2610.17141v3#page=6)

This rule uses the proposed translation at the current query. [SANTS learns when to stop or jump along the video denoising schedule](/paper/inference/sants/) from hidden video features and the noise level. Neither decision specifies how many robot commands to execute before looking again.

### A fresh view after the transfer

The robot executes the chosen chunk. At the next query MARS has the previous prediction and a fresh image. For each camera it makes two maps. The **observed change** at a location is the mean absolute difference across channels between shallow VAE features of the new image and the cached features of the previous image. The **predicted change** compares the tokens used as input at the last query with the future tokens generated then. This avoids decoding a video to inspect it. [Equations 8–11](https://arxiv.org/pdf/2610.17141v3#page=7)

Adaptive average pooling puts the maps on one grid. MARS retains the same top fraction of locations in each and divides the size of their intersection by the size of their union. For example, if each set has ten cells and eight coincide, the overlap is 8/12. If this intersection over union (IoU) reaches the threshold for that view, MARS accepts its predicted tokens and skips the rest of the encoder. If the wrist image changes somewhere unexpected and the overlap falls below threshold, MARS finishes encoding the new wrist image even after a one-step transfer. A limit on consecutive reuses eventually forces a fresh encoding. [Equation 12](https://arxiv.org/pdf/2610.17141v3#page=8)

{% assign bottle = page.figures[1] %}
{% include paper-figure.html figure=bottle lang="en" %}

In the upper rollout, Cosmos Policy opens the gripper early and the bottle ends up on its side outside the basket. MARS in its conservative Acc. setting keeps hold through the transfer and succeeds. The authors suggest that one-step generation may help during transport. Figure 6 supplies no trace of the motion score or camera decisions, so the branch choices above illustrate the rule. The figure establishes where the bottle ended up. [Appendix G](https://arxiv.org/pdf/2610.17141v3#page=17)

### What the released evaluator actually runs

The public LIBERO-PRO evaluator at commit 466e3ee7 shows when a new image can affect the policy. It reads a primary image, a wrist image, gripper joint positions and the end-effector position and orientation. A quaternion encodes that orientation. The evaluator queues all 16 commands predicted by the policy. Each simulator step consumes one. Only an empty queue triggers a new query. A success signal ends the episode immediately, and running out of steps without success counts as failure. The base bottle task checks whether the sauce is inside the basket. [Inputs and query loop](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/cosmos_policy/experiments/robot/libero/run_libero_eval.py#L324-L421) · [Execution and termination](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/cosmos_policy/experiments/robot/libero/run_libero_eval.py#L588-L611) · [Task goal](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/LIBERO-PRO/libero/libero/bddl_files/libero_object/pick_up_the_bbq_sauce_and_place_it_in_the_basket.bddl#L88-L90)

The released launcher defaults to the accuracy profile. It compares the mean translation magnitude over the first 12 of those 16 actions with 0.7 and uses RGB to measure observed changes. In the paper, Equation 6 averages over H, Appendix F specifies 0.4 and Table 6 selects VAE Layer-1. The launcher settings alone cannot identify the configuration behind a particular row in the paper. [Evaluator](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_scripts/wrapperfinal/eval_wrapper.py#L170-L184) · [Launch settings](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_final/eval.sh#L114-L155) · [Motion features](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_scripts/wrapperfinal/eval_actionaware_wrapper.py#L159-L185) · [Table 6](https://arxiv.org/pdf/2610.17141v3#page=10)

## Evidence

### Which computation accounts for the gain?

In LIBERO, reducing diffusion work cuts query time from about 1.40 to 0.47 seconds. Once MARS also skips selected attention operations, the VAE accounts for 47.7% of the remaining time, up from 15.5%. Its own time barely moves, from 0.2150 to 0.2151 seconds. Accepting verified predictions then brings it to 0.1118 seconds. This is why encoder reuse matters more after the Transformer gets faster. [Appendix E](https://arxiv.org/pdf/2610.17141v3#page=16)

{% assign latency = page.figures[2] %}
{% include paper-figure.html figure=latency lang="en" %}

The main simulation tables report averages over three seeds on NVIDIA A40 GPUs. LIBERO covers spatial relations, objects, goals and long sequences. LIBERO-PRO changes object properties, position, wording, task logic or the environment. RoboCasa tests a simulated Franka Panda in kitchens with unseen object instances, with 50 trials across five scenes per task. Each row compares the same Cosmos Policy before and after acceleration. [§4.1 and Table 1](https://arxiv.org/pdf/2610.17141v3#page=8) · [Table 2](https://arxiv.org/pdf/2610.17141v3#page=9) · [Appendix A.1](https://arxiv.org/pdf/2610.17141v3#page=14)

| Simulation | MARS setting | Success rate | Query latency | Speedup |
| --- | --- | ---: | ---: | ---: |
| LIBERO, 2,000 trajectories | Speed | 98.05% → 97.42% | 1.4001 → 0.3498 s | 4.00× |
| LIBERO, same suites | Acc. | 98.05% → 98.12% | 1.4001 → 0.4414 s | 3.17× |
| LIBERO-PRO, 2,000 trajectories | Speed | 45.63% → 45.53% | 1.4044 → 0.3564 s | 3.94× |
| LIBERO-PRO, same suites | Acc. | 45.63% → 45.72% | 1.4044 → 0.4558 s | 3.08× |
| RoboCasa, 24 tasks, 1,200 trials | Ours | 66.69% → 66.94% | 2.2958 → 1.0911 s | 2.10× |

On LIBERO-PRO, DiCache reuses residuals between denoising steps and achieves 1.68× at 45.80% success. The authors’ implementation of C3ache reuses residuals across chunks and reaches 2.26× at 44.62%. Removing attention skipping alone from MARS Speed leaves 3.66×. Removing visual reuse instead leaves 3.06×. Removing the entire action-aware step-skipping component leaves only 1.19× at 44.95% success, with latency up from 0.3564 to 1.1803 seconds. [Table 1](https://arxiv.org/pdf/2610.17141v3#page=8) · [Table 4](https://arxiv.org/pdf/2610.17141v3#page=10) · [Appendix A.3](https://arxiv.org/pdf/2610.17141v3#page=15)

How much of that last difference comes from picking the right branch? Table 10 keeps residual reuse available and moves the threshold. Always using the solver with residual reuse still gives 3.84× at 45.15% success. The one-step extreme gives 4.03× at 45.13%. At 0.4, routing reaches 3.94× and 45.53%, gaining 0.38 and 0.40 percentage points over those two settings. Both extremes already avoid repeated Transformer passes. This explains why removing the whole component costs so much more time than changing the threshold. Adding rotation at three tested thresholds yields 45.08–45.42%, below translation alone. [Table 10](https://arxiv.org/pdf/2610.17141v3#page=17) · [Table 11](https://arxiv.org/pdf/2610.17141v3#page=20)

### Does it matter which views the robot reuses?

The closest control is Random Reuse in LIBERO-PRO. It skips 56.44% of encodings, close to 56.25% for MARS Speed. The corresponding latencies are 0.3395 and 0.3564 seconds. At nearly the same skip rate, verification raises success from 44.87% to 45.53% and adds 16.9 milliseconds per query. Periodic Refresh skips 64.99% at 44.83% success. Unconditional Reuse skips 94.05% and cuts latency to 0.2457 seconds, but success falls to 38.03% overall and 32.87% on Long. That 7.50-point overall gap to MARS combines the choice of views with a large change in reuse frequency. The 0.66-point difference against random reuse is a better estimate of what selection contributes. [Table 5](https://arxiv.org/pdf/2610.17141v3#page=10)

For the separate Acc. setting, Appendix G pairs 12,000 episodes across both LIBERO benchmarks and three seeds. MARS alone succeeds in 186 pairs and the original alone in 177. The net gain of nine hides 363 changes of outcome. In the microwave example, moving the mug to the opening is only part of the job. The mug must go inside and the door must close. Here the original completes the sequence and Acc. fails. [Appendix G](https://arxiv.org/pdf/2610.17141v3#page=17) · [Figure 7](https://arxiv.org/pdf/2610.17141v3#page=19)

{% assign mug = page.figures[3] %}
{% include paper-figure.html figure=mug lang="en" %}

### What transfers to a physical arm?

On LIBERO, the authors transfer the Transformer and diffusion changes to other backbones. Fast-WAM omits future images at inference, so it has no predicted view to reuse. It reaches 3.17×. LingBot-VA reaches 2.88× on Long alone, the available checkpoint. For π0.5, much of the cost lies in the vision-language backbone and the gain is 1.28×. [Table 3](https://arxiv.org/pdf/2610.17141v3#page=9) · [Appendix A.2](https://arxiv.org/pdf/2610.17141v3#page=14)

{% assign pear = page.figures[4] %}
{% include paper-figure.html figure=pear lang="en" %}

In the physical test, a Franka Panda uses a two-finger gripper to put a pear in a bowl. Section 4.4 reports 40 trials without breaking down counts by row. It gives no camera mounting details or tactile input specification. Each speedup compares a policy with its own accelerated version on the same GPU. The success rates change by five and zero percentage points. With one task and no per-row trial counts, the evidence for an improvement in task success is limited. [Figure 4](https://arxiv.org/pdf/2610.17141v3#page=10) · [Table 7](https://arxiv.org/pdf/2610.17141v3#page=11)

| Real pear transfer | Success rate | Inference latency | Speedup |
| --- | ---: | ---: | ---: |
| Cosmos Policy on H20 | 90% → 95% | 0.6949 → 0.2625 s | 2.65× |
| π0.5 on RTX 3090 | 25% → 25% | 0.1463 → 0.1209 s | 1.21× |

## Further Analysis

MARS makes the cost of each query adjustable, while [WM-Horizon varies how many actions run before the next observation](/paper/p/2612.24268/). Measuring both on the same trajectories would show when cheaper queries actually shorten the delay before a corrective command.

**Limitation (my reading).** Two images can change in the same cells even if a bottle shifts between the fingers, so the overlap in [Equation 12](https://arxiv.org/pdf/2610.17141v3#page=8) cannot certify a stable grasp.

**Proposed check.** At matched skip rates, log the accepted wrist predictions and compare drops after pickup against random reuse, with full encoding as a reference.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** World Action Model은 action을 정할 때 다음 장면을 예측하고, 실행이 끝나면 카메라에 들어온 장면을 다시 encoding한다. 비용을 줄이려고 예측만 믿으면 그사이 생긴 오차를 놓칠 수 있다.
- **기여.** MARS는 기존 policy를 추가로 학습하지 않고 attention 연산과 반복되는 denoising을 줄인다. 조건이 맞으면 다음 영상 입력에 앞서 예측한 장면도 활용한다.
- **Novelty.** 첫 action 예측을 보고 같은 query 안에서 얼마나 더 다듬을지 정한다. 다음 query에서는 예상한 곳에서 실제로 영상이 바뀌었는지 보고 카메라별로 예측을 채택한다.
- **검증.** LIBERO-PRO에서 MARS Speed를 적용하자 Cosmos Policy의 query당 시간이 1.4044초에서 0.3564초로, success rate가 45.63%에서 45.53%로 바뀌었다. 검사를 생략하고 재사용하면 5.72배 빨라지지만 성공률은 38.03%로 떨어졌다.
- **한계.** 성공률 평균이 비슷해도 개별 episode 수백 건의 성패가 뒤바뀌었다. 실물에서는 배를 그릇에 옮기는 과제 하나를 평가했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 두 손가락 사이에 소스 병이 들려 있다

Figure 6의 첫 두 행에서 네 번째 장면을 보면 두 경우 모두 gripper가 이미 바비큐 소스 병을 집어 올렸다. 오른쪽에 바구니가 있다. 이제 병을 놓치지 않고 옮겨야 한다. 여기서 두 가지 질문이 생긴다. 운반할 동작을 정하는 데 계산을 얼마나 들여야 할까? 팔을 움직인 다음에는 앞서 예상한 장면을 얼마나 믿을 수 있을까? [Figure 6과 Appendix G](https://arxiv.org/pdf/2610.17141v3#page=18)

이 연구의 주된 World Action Model(WAM)은 Cosmos Policy다. 로봇이 다음 동작을 한 번 요청하는 **policy query**마다 여러 카메라의 영상, 로봇 상태, 언어 지시가 들어간다. Variational autoencoder(VAE)는 각 영상을 격자 형태의 visual token으로 압축한다. T5-XXL이 지시를 embedding하면 cross-attention을 통해 그 정보가 모델에 전달된다. Diffusion Transformer(DiT)는 잡음이 섞인 입력을 여러 번 다듬으며 연속 명령을 묶은 **action chunk**, 카메라별 미래 visual token, 미래 로봇 상태, value 추정치를 한꺼번에 생성한다. [식 1](https://arxiv.org/pdf/2610.17141v3#page=4) · [Appendix A.2](https://arxiv.org/pdf/2610.17141v3#page=14)

어느 attention 연산을 남길지는 로봇을 움직이기 전에 calibration용 query로 정한다. Cross-attention branch를 건너뛰면 residual 경로에 입력이 그대로 남으므로 원래 출력에서 그 입력을 뺀다. Self-attention은 특정 head를 뺐을 때와 남겼을 때의 block 출력 차이를 구한다. 각각 차이의 L1 norm을 입력의 L1 norm에 작은 상수를 더한 값으로 나누고 여러 query와 denoising step에 걸쳐 평균한다. MARS는 이 점수가 낮은 순서로 정해 둔 개수만큼 branch를 건너뛰고, head는 출력을 합치기 전에 제거한다. 건너뛸 branch 수와 제거할 head 수는 따로 정한다. 해당 위치의 출력이 얼마나 변하는지 측정하므로 성공한 grasp에 별도 label을 붙이거나 새 loss로 학습할 필요가 없다. [Figure 2](https://arxiv.org/pdf/2610.17141v3#page=4) · [식 2](https://arxiv.org/pdf/2610.17141v3#page=5) · [식 3–5](https://arxiv.org/pdf/2610.17141v3#page=6)

### 첫 denoising step에서 무엇을 알 수 있나

남겨 둔 DiT 연산을 한 번 수행하면 임시 action chunk가 나온다. H개 시점마다 숫자가 일곱 개씩 있다. 각 행에서 병진을 나타내는 앞 세 값으로 벡터의 길이를 구한 뒤 H개 길이의 평균을 낸다. 팔을 멀리 뻗었다가 원위치로 돌아오면 최종 변위는 0이어도 이 점수는 클 수 있다. 회전량과 gripper를 여닫는 값은 계산에 들어가지 않는다. 논문의 LIBERO-PRO 실험에서 기본 threshold는 0.4다. 이 값을 몇 cm로 환산할 수 있는지, 세 값이 어느 좌표계 기준인지는 밝히지 않았다. [식 6–7](https://arxiv.org/pdf/2610.17141v3#page=7) · [Appendix F](https://arxiv.org/pdf/2610.17141v3#page=17)

소스 병을 옮기려는 동작의 점수가 threshold를 넘었다고 가정하자. 그러면 첫 예측을 그대로 최종 action chunk로 쓴다. 손가락 위치를 맞출 때처럼 점수가 작아서 threshold 이하라면 수치 적분을 맡은 solver가 원래 순서대로 다음 update를 이어 간다. 이때도 무거운 계산은 한 번이면 된다. 첫 step에서 Transformer block들을 통과한 출력과 입력의 차이인 residual을 저장한다. 이후 step마다 그때의 noisy input을 embedding하고 여기에 저장한 residual을 더해 block을 다시 통과한 결과를 근사한다. 마지막 projection에는 현재 timestep이 들어가므로 solver에 건네는 velocity는 매번 달라질 수 있다. 실제 LIBERO에서 noisy input이 크게 바뀌는 동안 이 residual은 상대적으로 적게 바뀌었다. [Figure 2b](https://arxiv.org/pdf/2610.17141v3#page=4) · [§3.3.2](https://arxiv.org/pdf/2610.17141v3#page=6)

MARS는 현재 query에서 예측한 병진량으로 이 결정을 내린다. [SANTS는 영상의 hidden feature와 noise level을 읽고 video denoising을 멈추거나 중간 단계를 건너뛸 시점을 학습한다](/paper/inference/sants/). 두 방식 모두 동작을 생성하는 데 든 step 수와 로봇이 다음 관측 전까지 실행할 명령 수를 구별해야 한다.

### 병을 옮긴 뒤 카메라에 들어온 장면

로봇이 선택한 chunk를 실행하고 다시 policy를 호출하면 직전 예측과 새 영상이 모두 있다. MARS는 카메라마다 두 장의 지도를 만든다. **관측한 변화**는 새 영상과 직전 영상을 VAE 앞부분에 통과시킨 feature로 구한다. 직전 feature는 이미 저장해 두었다. 위치마다 채널별 차이의 절댓값을 평균한다. **예측한 변화**는 직전 query에서 입력으로 쓴 visual token과 그때 생성한 미래 token 사이에 같은 계산을 적용한다. 예측 영상을 픽셀로 복원하는 과정은 생략할 수 있다. [식 8–11](https://arxiv.org/pdf/2610.17141v3#page=7)

Adaptive average pooling으로 두 지도를 같은 격자에 맞춘다. 변화가 가장 큰 위치를 같은 비율로 뽑고 교집합 크기를 합집합 크기로 나눈다. 이렇게 구한 겹침 비율이 intersection over union(IoU)이다. 예를 들어 열 칸씩 뽑아 여덟 칸이 겹치면 이 값은 8/12다. 해당 카메라의 threshold 이상이면 앞서 예측한 token을 채택하고 VAE 뒷부분을 건너뛴다. 병을 옮기는 동작을 한 번에 확정했더라도 손목 영상이 예상과 다른 곳에서 바뀌어 겹침이 threshold에 못 미치면 새 손목 영상을 끝까지 encoding한다. 겹침이 계속 높아도 연속 재사용 횟수가 상한에 도달하면 다음에는 다시 전체 encoding을 수행한다. [식 12](https://arxiv.org/pdf/2610.17141v3#page=8)

{% assign bottle = page.figures[1] %}
{% include paper-figure.html figure=bottle lang="ko" %}

위쪽 rollout에서 Cosmos Policy는 gripper를 일찍 열었다. 병은 바구니 밖에 옆으로 쓰러져 있다. 아래쪽의 보수적인 Acc. 설정에서는 MARS가 병을 옮길 때까지 잡고 있어 성공했다. 저자들은 큰 동작에서 one-step generation을 쓰는 것이 운반에 도움이 될 수 있다고 해석한다. Figure 6에 실제 병진 점수나 카메라별 재사용 판정 기록은 없다. 위에서 가정한 분기는 규칙을 설명하기 위한 예이고, 그림으로 확인되는 사실은 병이 어디에 놓였느냐까지다. [Appendix G](https://arxiv.org/pdf/2610.17141v3#page=17)

### 공개 평가 코드에서 다음 query가 시작되는 시점

공개된 LIBERO-PRO 평가 코드의 commit 466e3ee7을 보면 새 영상이 언제 policy에 반영되는지 알 수 있다. 주 카메라와 손목 카메라 영상, gripper의 관절 위치, end-effector의 위치와 회전 자세를 읽는다. 회전 자세는 quaternion으로 표현한다. 명령 16개를 예측하면 16개 모두 queue에 넣는다. 시뮬레이터가 한 step마다 하나씩 꺼내 실행하고 queue가 비었을 때 다시 policy를 호출한다. 환경이 성공을 알리면 즉시 종료한다. 성공 신호 없이 허용된 step을 다 쓰면 실패다. 소스 병 과제의 기본 목표 조건은 병이 바구니 안쪽 영역에 들어갔는지다. [입력과 query 조건](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/cosmos_policy/experiments/robot/libero/run_libero_eval.py#L324-L421) · [실행과 종료](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/cosmos_policy/experiments/robot/libero/run_libero_eval.py#L588-L611) · [과제 목표](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/LIBERO-PRO/libero/libero/bddl_files/libero_object/pick_up_the_bbq_sauce_and_place_it_in_the_basket.bddl#L88-L90)

재현하려면 논문과 공개 코드의 설정 차이도 봐야 한다. 공개 실행 스크립트의 기본값은 정확도 우선 설정이다. 명령 16개 중 앞의 12개로 병진량을 구하고 threshold를 0.7로 둔다. 영상 변화를 볼 때도 기본 입력은 RGB다. 논문은 H개에 걸쳐 평균하고 Appendix F에서 기본값을 0.4로, Table 6에서 기본 feature를 VAE Layer-1로 정했다. 공개 스크립트만으로 논문 표의 특정 행을 어떤 설정으로 얻었는지 확정하기 어렵다. [평가 설정](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_scripts/wrapperfinal/eval_wrapper.py#L170-L184) · [실행 스크립트](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_final/eval.sh#L114-L155) · [병진량 계산](https://github.com/PKU-VaLuE-Lab/MARS/blob/466e3ee7934ce3d0f49a5a4b92644709df0b221f/cosmos-policy-final/liberopro_scripts/wrapperfinal/eval_actionaware_wrapper.py#L159-L185) · [Table 6](https://arxiv.org/pdf/2610.17141v3#page=10)

## 검증 결과

### 어느 연산을 줄인 효과가 가장 컸나

LIBERO에서 diffusion 연산을 줄이자 query당 시간이 약 1.40초에서 0.47초로 짧아졌다. Attention까지 줄인 뒤에는 VAE가 남은 시간의 47.7%를 차지했다. 처음에는 15.5%였다. VAE 자체가 쓴 시간은 0.2150초에서 0.2151초로 거의 그대로였다. 검사를 통과한 예측을 재사용하자 그제야 0.1118초로 줄었다. Transformer가 빨라진 뒤에 영상 encoding을 줄일 이유가 더 분명해진다. [Appendix E](https://arxiv.org/pdf/2610.17141v3#page=16)

{% assign latency = page.figures[2] %}
{% include paper-figure.html figure=latency lang="ko" %}

주요 시뮬레이션 결과는 NVIDIA A40에서 세 seed로 측정한 평균이다. LIBERO는 공간 관계, 물체, 목표, 긴 동작 순서를 평가한다. LIBERO-PRO는 물체 속성이나 위치, 지시문 표현, 과제 논리, 주변 환경을 바꾼다. RoboCasa의 모의 주방에서는 Franka Panda가 학습 때 보지 못한 물체를 다룬다. 과제마다 다섯 장면에 걸쳐 50회씩 실행했다. 아래 각 행은 같은 Cosmos Policy에 가속을 적용하기 전후다. [§4.1과 Table 1](https://arxiv.org/pdf/2610.17141v3#page=8) · [Table 2](https://arxiv.org/pdf/2610.17141v3#page=9) · [Appendix A.1](https://arxiv.org/pdf/2610.17141v3#page=14)

| 시뮬레이션 | MARS 설정 | Success rate | Query latency | Speedup |
| --- | --- | ---: | ---: | ---: |
| LIBERO, 궤적 2,000개 | Speed | 98.05% → 97.42% | 1.4001 → 0.3498초 | 4.00× |
| LIBERO, 같은 과제군 | Acc. | 98.05% → 98.12% | 1.4001 → 0.4414초 | 3.17× |
| LIBERO-PRO, 궤적 2,000개 | Speed | 45.63% → 45.53% | 1.4044 → 0.3564초 | 3.94× |
| LIBERO-PRO, 같은 과제군 | Acc. | 45.63% → 45.72% | 1.4044 → 0.4558초 | 3.08× |
| RoboCasa, 24개 과제 1,200회 | Ours | 66.69% → 66.94% | 2.2958 → 1.0911초 | 2.10× |

LIBERO-PRO에서 denoising step 사이에 residual을 재사용하는 DiCache는 1.68배, 성공률 45.80%였다. Chunk 사이에 residual을 재사용하는 C3ache를 저자들이 재구현한 결과는 2.26배, 44.62%였다. MARS Speed에서 attention 생략만 빼면 3.66배, 영상 재사용만 빼면 3.06배가 남는다. Action에 따라 denoising을 줄이는 모듈 전체를 빼면 1.19배, 성공률 44.95%다. 이때 latency는 0.3564초에서 1.1803초로 늘어난다. [Table 1](https://arxiv.org/pdf/2610.17141v3#page=8) · [Table 4](https://arxiv.org/pdf/2610.17141v3#page=10) · [Appendix A.3](https://arxiv.org/pdf/2610.17141v3#page=15)

그렇다면 동작에 어울리는 분기를 고르는 효과만 떼어 보면 얼마나 될까? Table 10에서는 residual을 재사용할 수 있게 두고 threshold를 바꿨다. 모든 query에서 residual을 재사용하는 solver를 끝까지 돌려도 3.84배 빨라지고 성공률은 45.15%다. 항상 한 번에 끝내는 조건은 4.03배, 45.13%다. Threshold를 0.4로 정하면 3.94배, 성공률 45.53%로 이 두 조건보다 각각 0.38%p, 0.40%p 높다. 양쪽 극단 모두 이미 Transformer를 반복 실행하는 비용을 덜었다. 모듈 전체를 뺐을 때에 비해 threshold만 바꿀 때 시간 차이가 작은 이유다. 회전량까지 반영한 세 threshold에서 성공률은 45.08–45.42%로 병진량만 쓸 때보다 낮았다. [Table 10](https://arxiv.org/pdf/2610.17141v3#page=17) · [Table 11](https://arxiv.org/pdf/2610.17141v3#page=20)

### 어떤 영상의 예측을 재사용하느냐가 중요한가

LIBERO-PRO에서 가장 가까운 대조군은 Random Reuse다. Encoding을 건너뛴 비율이 56.44%로 MARS Speed의 56.25%와 가깝다. Latency는 각각 0.3395초와 0.3564초다. 생략 비율이 거의 같을 때 검사를 적용하면 성공률이 44.87%에서 45.53%로 오르고 query당 시간은 16.9ms 늘어난다. Periodic Refresh는 64.99%를 생략하고 성공률 44.83%를 기록했다. Unconditional Reuse는 94.05%를 생략해 0.2457초로 줄였지만 성공률이 전체 38.03%, Long에서 32.87%로 떨어졌다. 이 조건과 MARS 사이의 전체 성공률 차이 7.50%p에는 재사용 대상을 고르는 효과와 빈도 차이가 섞여 있다. 어느 영상을 고르느냐의 효과를 판단하기에는 무작위 재사용과의 차이 0.66%p가 더 적합하다. [Table 5](https://arxiv.org/pdf/2610.17141v3#page=10)

별도로 Appendix G에서는 Acc. 설정을 원래 policy와 비교했다. 두 LIBERO benchmark에서 세 seed에 걸쳐 episode 12,000쌍을 대조하니 MARS만 성공한 쌍이 186개, 원래 policy만 성공한 쌍이 177개였다. 성공은 아홉 건 늘었지만 성패가 바뀐 경우는 363건이다. 전자레인지 과제를 보면 머그를 입구까지 옮겼다고 끝나지 않는다. 안에 넣고 문까지 닫아야 한다. 여기서는 원래 policy가 순서를 끝까지 수행해 성공하고 MARS의 Acc. 설정이 실패했다. [Appendix G](https://arxiv.org/pdf/2610.17141v3#page=17) · [Figure 7](https://arxiv.org/pdf/2610.17141v3#page=19)

{% assign mug = page.figures[3] %}
{% include paper-figure.html figure=mug lang="ko" %}

### 실물 로봇에서도 같은 효과가 나올까

LIBERO에서 다른 backbone에는 Transformer와 diffusion에 해당하는 가속을 적용했다. Fast-WAM은 inference 시 미래 영상을 생성하지 않아 재사용할 예측 영상이 없다. 이 모델은 3.17배 빨라졌다. LingBot-VA는 공개 checkpoint가 있는 Long에서만 평가해 2.88배였다. π0.5는 vision-language backbone이 차지하는 시간이 커서 1.28배에 그쳤다. [Table 3](https://arxiv.org/pdf/2610.17141v3#page=9) · [Appendix A.2](https://arxiv.org/pdf/2610.17141v3#page=14)

{% assign pear = page.figures[4] %}
{% include paper-figure.html figure=pear lang="ko" %}

실물에서는 Franka Panda가 두 손가락 gripper로 배를 집어 그릇에 담는다. §4.4는 실험 횟수를 40회로 밝히지만 각 행에 몇 회씩 배정했는지는 적지 않았다. 카메라 장착 위치나 촉각 입력에 대한 설명도 없다. 각 배수는 같은 GPU에서 해당 policy의 가속 전후를 비교한 값이다. 두 행은 GPU도 서로 다르다. 단일 과제에서 관찰한 5%p와 0%p의 변화만으로 가속이 과제 성공률을 높인다고 결론 내리기 어렵다. [Figure 4](https://arxiv.org/pdf/2610.17141v3#page=10) · [Table 7](https://arxiv.org/pdf/2610.17141v3#page=11)

| 실물에서 배 옮기기 | Success rate | Inference latency | Speedup |
| --- | ---: | ---: | ---: |
| Cosmos Policy, H20 | 90% → 95% | 0.6949 → 0.2625초 | 2.65× |
| π0.5, RTX 3090 | 25% → 25% | 0.1463 → 0.1209초 | 1.21× |

## 추가 분석

MARS가 query 한 번에 드는 계산량을 조절한다면 [WM-Horizon은 다음 관측 전에 실행할 action 수를 조절한다](/paper/p/2612.24268/). 같은 궤적에서 두 값을 함께 재면 query가 빨라졌을 때 실제로 보정 명령이 얼마나 일찍 나가는지 알 수 있다.

**한계(필자의 판단).** 손가락 사이에서 병이 어긋나도 영상에서 바뀌는 위치가 같을 수 있으므로 [식 12](https://arxiv.org/pdf/2610.17141v3#page=8)의 겹침만으로 안정적인 grasp를 확인하기는 어렵다.

**확인 제안.** 전체 encoding을 기준으로 두고, 생략 비율을 맞춘 검증 기반 재사용과 무작위 재사용에서 채택한 손목 영상 예측을 기록해 병을 집은 뒤 떨어뜨리는 빈도를 비교해 보자.
