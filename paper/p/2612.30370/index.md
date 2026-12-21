---
layout: paper-brief
nav_exclude: true
section: paper
title: "Learning from Last-Mile Failures in Fine-Grained Robotic Manipulation"
description: "CALM learned from near misses on six real robot tasks. Replacing half the failed trials with earlier deviations cut success from 77.2% to 62.8%."
paper_id: "arxiv:2612.30370"
permalink: /paper/p/2612.30370/
comment_id: paper-2612.30370
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Yanzhe Chen", "Zechen Bai", "Zhijun Cao", "Yiqi Lin", "Guoqiang Liang", "Kevin Yuchen Ma", "Mike Zheng Shou"]
affiliations: ["Show Lab, National University of Singapore"]
venue: "ICLR 2027 (as listed in the paper)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30370v1
aliases: ["CALM", "Contrast At the Last Mile", "Outcome-Conditioned Training", "Contrastive Denoising Guidance"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30370v1
  - label: Project and rollouts
    url: https://showlab.github.io/CALM/
summary: "A failed insertion can teach CALM where to adjust if the robot carried the part correctly up to contact. On six real tasks, its success rate fell from 77.2% to 62.8% when half the training failures veered off course earlier."
summary_ko: "부품을 제대로 옮기고도 접촉 직전에 정렬이 어긋난 실패를 보면 CALM은 어디를 고칠지 배울 수 있다. 학습에 쓴 실패의 절반을 이동 중부터 어긋난 사례로 바꾸자 실물 여섯 과제의 success rate가 77.2%에서 62.8%로 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.empirical-analysis, contribution.theory, artifact.policy, artifact.training-recipe, artifact.theorem, goal.precision, goal.success-improvement]
featured_tags: [family.wam, lineage.cosmos-predict2-based, annotation.success-label, task.insertion, metric.real-robot-success-rate]
conditions:
  - label: "Teleoperation audit · 657 attempts on six tasks, 132 procedure-complete failures"
    source: "§3.1, Fig. 1, Tables 7–8, Appendices B.1–B.3 and E.1, pp. 2–4, 20–22 and 26"
    tags: [armmodel.franka-research-3, armcount.single-arm, embodiment.fixed-base-arm, task.insertion, task.grasping, object.tight-tolerance, scenario.tabletop, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, annotation.success-label, resourcerole.audited-resource, audittarget.dataset-audit, protocol.offline-evaluation, probe.error-analysis, metric.pose-error]
  - label: "REASSEMBLE · 17 real insertion tasks with held-out successes and neighboring holes as controls"
    source: "Appendix B.4 and Table 9, pp. 22–23"
    tags: [armmodel.franka-research-3, task.insertion, taskname.peg-in-hole, datasource.real-world-data, collectionmethod.teleoperation, dataunit.trajectory, annotation.success-label, resourcerole.audited-resource, audittarget.dataset-audit, protocol.offline-evaluation, statistics.confidence-interval, metric.pose-error]
    sensors:
      - [modality.proprioception, origin.measured, stage.offline-assessment, use.evaluation-only]
  - label: "robomimic · Can-MG exploration failures and Can-Paired tosses"
    source: "Appendix B.4, p. 23"
    tags: [evalenv.simulation, bench.robomimic, datasource.simulation-data, dataunit.trajectory, collectionmethod.policy-rollouts, resourcerole.audited-resource, audittarget.dataset-audit, protocol.offline-evaluation, probe.error-analysis, statistics.confidence-interval]
  - label: "Outcome-conditioned training · 40 successes and 10 failures per task with action and future observation targets"
    source: "§4, Fig. 2, Eq. 5 and Table 10, pp. 5–6 and 24"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, lineage.pretrained, family.wam, trainstage.fine-tuning, adapt.input-extension, fusion.token-injection, backbone.transformer, fusion.cross-attention, mechanism.diffusion, objective.reconstruction, objective.forward-dynamics, learning.supervised-learning, learning.imitation-learning, resourcerole.fine-tuning-source, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, annotation.action-label, annotation.success-label, dataunit.trajectory, repro.hyperparameters]
  - label: "CALM · tube and peg insertion, card slotting, cup hanging and two stacking tasks, 30 trials each"
    source: "Figs. 2–4, §§4–5, Tables 1, 10 and 16, pp. 5–7, 24 and 26–28"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, family.wam, mechanism.diffusion, inference.multi-step, inference.sampling, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, cameraview.multi-view, task.grasping, task.pick-and-place, task.insertion, object.tight-tolerance, scenario.tabletop, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.policy-frequency]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Cosmos Policy · success only, mixed imitation, best of five and separate outcome classifier on the same six tasks"
    source: "Tables 1–2 and 16, Appendix C.1, pp. 7, 24 and 28"
    tags: [methodrole.baseline, modelname.cosmos-predict2, family.wam, mechanism.diffusion, trainstage.fine-tuning, evalenv.real-robot, armmodel.franka-research-3, task.insertion, protocol.closed-loop-rollout, learning.imitation-learning, inference.reranking, probe.matched-baseline, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "π0.5 · success only, mixed imitation and DPO on within-task preferences"
    source: "Table 1 and Appendix C.1, pp. 7 and 24"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, learning.imitation-learning, annotation.preference-label, evalenv.real-robot, armmodel.franka-research-3, task.insertion, protocol.closed-loop-rollout, probe.matched-baseline, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "CALM · fixed checkpoints with different guidance weights, and separate target-routing retraining"
    source: "Tables 15, 17 and 19, pp. 28–29"
    tags: [methodrole.ablation, modelname.cosmos-predict2, family.wam, evalenv.real-robot, armmodel.franka-research-3, task.insertion, probe.controlled-ablation, ablation.data-matched, ablation.compute-matched, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CALM · replace natural failures with scripted offsets and retrain with or without the audit gate"
    source: "Tables 3–4 and 20, Appendices B.3, C.2 and E.3, pp. 8–9, 22, 25 and 29"
    tags: [methodrole.ablation, modelname.cosmos-predict2, family.wam, evalenv.real-robot, armmodel.franka-research-3, collectionmethod.scripted-collection, issue.contamination, probe.stress-test, probe.controlled-ablation, probe.example-removal, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "Setting Table and Cleaning Up · six stages per real task, 30 trials each"
    source: "§5.5 and Table 6, p. 9"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, family.wam, evalenv.real-robot, armmodel.franka-research-3, scenario.multi-stage, scenario.long-horizon, annotation.success-label, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CALM · LIBERO-Spatial with fixed episode and compute budgets"
    source: "Appendix D and Table 11, pp. 25–26"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, family.wam, evalenv.simulation, bench.libero, datasource.simulation-data, annotation.success-label, probe.matched-baseline, ablation.compute-matched, metric.success-rate]
  - label: "Cosmos Policy · LIBERO-Spatial success-only, mixed and best-of-N controls"
    source: "Appendix D and Table 11, p. 25"
    tags: [methodrole.baseline, modelname.cosmos-predict2, family.wam, evalenv.simulation, bench.libero, datasource.simulation-data, probe.matched-baseline, metric.success-rate]
  - label: "CALM · RoboCasa with 24 atomic and 12 composite tasks"
    source: "Appendix D, Tables 12–13, pp. 25–26"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, family.wam, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, annotation.success-label, scenario.multi-stage, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Cosmos Policy · matched RoboCasa atomic and composite experiments"
    source: "Appendix D, Tables 12–13, pp. 25–26"
    tags: [methodrole.baseline, modelname.cosmos-predict2, family.wam, evalenv.simulation, datasource.simulation-data, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Five-step EDM action call · RTX 4090 and RTX 5090, 100 calls after ten warm-ups"
    source: "Appendix E.5, Table 23, p. 30"
    tags: [methodrole.ablation, modelname.cosmos-predict2, family.wam, execution.open-loop, metric.latency, statistics.standard-deviation, inference.multi-step, execution.action-chunking]
figures:
  - image: /paper/p/2612.30370/images/fig1-last-mile.jpg
    alt:
      en: "Test tube trajectories, coverage before release on six tasks and the direction separating success from failure."
      ko: "시험관을 옮긴 두 trajectory, 여섯 과제의 release 전 coverage, 성공과 실패를 가르는 방향."
    caption:
      en: "Trace the tube up to the rack. Green and red overlap during transport. The gray bars measure how long the failed movements tracked the successful ones before a sustained departure."
      ko: "시험관이 거치대에 다가갈 때까지 초록색과 빨간색 경로가 겹친다. 회색 막대는 실패한 동작이 지속적으로 이탈하기 전까지 성공 경로를 얼마나 오래 따라갔는지 보여 준다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.30370v1#page=2
  - image: /paper/p/2612.30370/images/fig2-training-guidance.png
    alt:
      en: "A shared denoiser learns action and observation targets with three outcome tokens and combines predictions at sampling time."
      ko: "공유 denoiser가 세 outcome token으로 action과 observation을 학습하고 sampling 때 예측을 결합하는 과정."
    caption:
      en: "On the left, the orange and blue targets alternate during training. On the right, the general rule shows three branches. The default weights cancel the purple branch."
      ko: "왼쪽의 주황색과 파란색은 학습 때 번갈아 예측할 두 target이다. 오른쪽 일반식의 세 branch 중 보라색은 기본 가중치에서 계수가 0이 된다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.30370v1#page=5
  - image: /paper/p/2612.30370/images/fig4-rollouts.jpg
    alt:
      en: "A Franka Research 3 moves a tube, peg, card, hanging cup, block and stacking cup into their target configurations."
      ko: "Franka Research 3가 시험관, peg, 카드, 손잡이 달린 컵, 블록과 쌓을 컵을 각각 목표 위치로 옮기는 모습."
    caption:
      en: "Read row c from left to right. The blue frame marks the task layout. The gripper lifts the card from the orange holder, lines it up over the white slot and releases it."
      ko: "세 번째 줄 c에서 파란 테두리 안은 과제 배치다. 오른쪽으로 따라가면 gripper가 주황색 홀더에서 카드를 꺼내 흰 슬롯에 맞추고 놓는다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.30370v1#page=27
---

## At a Glance

- **Problem.** A robot can carry a card all the way to a slot and miss the opening by a small rotation. Imitating the whole attempt teaches that last error along with the useful approach.
- **Contribution.** CALM uses a single success or failure label per trial to adjust the motion near contact when both outcomes share the approach.
- **Novelty.** One world action model learns to denoise under either outcome. The sampler can amplify their difference at every step without training a separate critic.
- **Evidence.** On six physical Franka tasks, CALM completed 139 of 180 trials and π0.5 with preference training completed 116, a gap of 12.8 percentage points.
- **Limitation.** When the training failures already differ during transport, the contrast can steer the robot away from a useful approach.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How late did the card go wrong?

The orange holder and the white slot point in different directions. In the third row of Figure 4, a Franka Research 3 lifts a card from the holder, turns it in transit and lowers its narrow edge into the white slot. Look at the last frame. The gripper has let go and the card stays in the slot. That final arrangement earns the success label. A trial that touched the rim and left the card outside would earn a failure even if it got the grasp and transport right. [Appendix E.1](https://arxiv.org/pdf/2612.30370v1#page=26) · [Fig. 4c](https://arxiv.org/pdf/2612.30370v1#page=27)

How can that single bit say anything about the turn? The authors first check how much of the motion both outcomes share. They split a trajectory at the start of the final grasp and the start of release. They resample the approach, interaction and retreat to 400 steps in all, using the median phase fractions from successful trials to set the lengths. This lines up a fast operator and a slow operator at the two events. The mean end-effector position and rotation of the successful trials at each step define a reference path called the **success scaffold**. [Appendix B.1](https://arxiv.org/pdf/2612.30370v1#page=21)

For each aligned step, the audit divides three position errors and three rotation errors by their respective tolerances and takes the length of that six-dimensional vector. Values above one fall outside the allowed region. During card transport and insertion the position scales are 4, 4 and 5 mm. The rotation scales are 2°, 2° and 1.5° in the reference tool frame. The 1.5° yaw tolerance measures deviation from the turn that successes already make. The roughly 15° in the task illustration describes the layout. [Table 8](https://arxiv.org/pdf/2612.30370v1#page=22)

Consider an illustrative trace with 300 aligned steps before release. If yaw alone departs by 3° at step 240, the normalized distance is 2. If that is the first departure lasting ten consecutive steps, coverage is 240 divided by 300, or 80%. A one-step spike would leave the search running. With no sustained departure, coverage is 100%. A completed procedure that fails the final check qualifies as a **last-mile failure** at 60% coverage or more. The audit found 18 of 19 card failures in this category, with 76.6% mean coverage across the 19. [Eq. 1](https://arxiv.org/pdf/2612.30370v1#page=4) · [Table 7](https://arxiv.org/pdf/2612.30370v1#page=20)

Four operators collected 657 attempts across six tasks, including 152 failures. Log events excluded 20 failures involving an early drop, a missed target, an interrupted recording or a scene reset. Of the remaining 132 failures, 127 passed the coverage test. Counting all 20 exclusions as early failures would give 83.6% instead of 96.2%. The default training set draws ten failures per task from the pool of complete procedures without filtering on coverage. The hypothetical step 240 stays in the audit. The network gets the outcome of the whole attempt. [Appendix B.2](https://arxiv.org/pdf/2612.30370v1#page=21)

### Teaching one network both outcomes

CALM stands for **Contrast At the Last Mile**. It fine-tunes Cosmos-Predict2-2B using the Cosmos Policy recipe. Its world action model learns both how to move and what a motion will leave in view. The current observation includes the robot’s own state and images from a wrist RealSense D405 and a front RealSense D435. Figure 2 shows a common video denoiser receiving a learned outcome token alongside this context. The paper leaves the image resolution, individual action coordinates and command frame unspecified. [Fig. 2](https://arxiv.org/pdf/2612.30370v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.30370v1#page=26)

{% assign training = page.figures[1] %}{% include paper-figure.html figure=training lang="en" %}

A chunk from a failed card attempt inherits the failure token even during a perfectly good lift. In 15% of training examples a learned null token hides the outcome. The dataset contains 40 successes and ten failures per task, while mini-batches sample successes and failures in a two-to-one ratio. The authors route each example to one of two prediction tasks. [Eq. 5](https://arxiv.org/pdf/2612.30370v1#page=6) · [Table 10](https://arxiv.org/pdf/2612.30370v1#page=24)

| Probability | Context for the denoiser | Clean target |
| --- | --- | --- |
| 70% | Current observation and outcome token | The recorded chunk of ten action waypoints |
| 30% | Current observation, recorded action and outcome token | The future observation after that action |

For either target the model receives a noisy version of the target latent. Training adds Gaussian noise scaled by the chosen noise level. The EDM loss squares the error between the clean prediction and the recorded clean target on the masked coordinates, then weights it by noise level. Training updates the shared model and outcome tokens for 40,000 iterations. A failed example still rewards accurate reconstruction of the recorded miss. Its value emerges when the sampler can ask how the prediction changes under success. [§4](https://arxiv.org/pdf/2612.30370v1#page=6)

### What changes on the next approach?

At the slot the sampler gives the same noisy action chunk, noise level and observations to the denoiser twice, changing the outcome token. Each branch converts its clean prediction into a noise estimate by subtracting the prediction from the noisy input and dividing by the noise level. The default sampler doubles the success estimate and subtracts the failure estimate. The general rule starts from the null estimate, adds twice the success departure from null and subtracts the failure departure from null. Its null coefficient is therefore zero. Two branches suffice at deployment. [Eq. 6](https://arxiv.org/pdf/2612.30370v1#page=6)

Why might this change the card angle and preserve the lift? A motion component that both branches predict equally survives once in the combined estimate. A component that differs receives an extra push in the success direction. In score space, the difference between the conditional scores points along the gradient of the log odds of success. If the success probability at the noisy sample is q, the default gain on that difference is 2(1 − q) + q. Attraction alone weakens as q approaches one. The failure term keeps the contrast active there. This calculation explains the weights. The robot can use the two noise estimates directly without estimating q. [Proposition 1](https://arxiv.org/pdf/2612.30370v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.30370v1#page=17)

The seven-axis arm gets a new chunk after five EDM steps. It executes two of the ten waypoints at 10 Hz and replans from fresh observations every 200 ms. If the card still sits at a slight angle, the next pair of predictions sees that pose. This feedback loop can adjust the approach before release. The authors report no separate rule for detecting a jam and restarting the trial. They score the card after the gripper opens. On an RTX 4090 the reported frame-to-command latency is 102 ± 15 ms. The 78 ± 14 ms model time covers three batched branches and serves as an upper bound for the default two. [Table 10](https://arxiv.org/pdf/2612.30370v1#page=24) · [Table 23](https://arxiv.org/pdf/2612.30370v1#page=30)

## Evidence

### Which comparison isolates the guidance?

The authors reused 30 starting configurations per task across all methods on their physical Franka setup. The six tasks test pose during tube and peg insertion, orientation during card slotting and cup hanging, and stability during block and cup stacking. The orientation pair proved hardest. On the card task alone, CALM reached 60.0% and π0.5 with direct preference optimization (DPO) reached 43.3%. With 30 trials each, that amounts to 18 versus 13 successes. [Table 1](https://arxiv.org/pdf/2612.30370v1#page=7)

{% assign rollouts = page.figures[2] %}{% include paper-figure.html figure=rollouts lang="en" %}

The table pools the 180 real trials per method. Every row except the first uses the same 40 successful and ten failed demonstrations per task. DPO starts from a policy fine-tuned on the successes and trains it to prefer a success over a failure from the same task. Best-of-five lets an outcome predictor pick among five sampled action chunks. [Tables 1–2](https://arxiv.org/pdf/2612.30370v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.30370v1#page=24) · [Tables 15–16](https://arxiv.org/pdf/2612.30370v1#page=28)

| Six real tasks, wrist and front cameras | How the method uses outcomes | Success rate |
| --- | --- | ---: |
| Cosmos Policy | Imitate 50 successes | 52.8% |
| Cosmos Policy | Imitate all 50 without labels | 42.2% |
| Cosmos Policy | Best-of-five selection | 57.8% |
| π0.5 + DPO | Rank trajectory pairs | 64.4% |
| Cosmos Policy + classifier | Guide a pooled model with a learned classifier | 68.3% |
| CALM | Attraction only, weights (2, 0) | 63.3% |
| CALM | Attraction and repulsion, weights (2, 1) | 77.2% |

CALM completed 139 trials and DPO completed 116. The authors report a 95% interval of 3.4 to 21.9 percentage points for the 12.8-point difference. That comparison changes the backbone too. The classifier comparison keeps the Cosmos backbone and the data fixed. Estimating the contrast inside the denoiser yielded 16 more successes than a separate classifier, which completed 123 trials. The last two rows go further by holding the trained weights fixed. Adding repulsion during sampling gained 13.9 points on these checkpoints. [§5.2](https://arxiv.org/pdf/2612.30370v1#page=7) · [Table 15](https://arxiv.org/pdf/2612.30370v1#page=28)

Rerouting every training example to actions tests why a future observation is worth predicting. With the data, backbone, training budget and initializations fixed, CALM fell from 139 to 123 successes. Sampling only the success branch gave a smaller drop from 107 to 101. The extra target helped most when the sampler used both outcomes. This ablation changes training supervision. [WAMology examines whether the action head can read predicted frames](/paper/p/2612.29375/) while keeping video supervision active. [Table 19](https://arxiv.org/pdf/2612.30370v1#page=29)

### What if the failure starts during transport?

A second experiment changes what the contrast can learn. The authors replayed held-out successes and, after grasp closure, gradually introduced a position or rotation offset of three to nine times the interaction tolerance. They held it through release. All 60 replays failed. Replacing natural failures with these replays keeps the number of failures fixed while making the two outcomes easier to distinguish during transport. [Appendix B.3](https://arxiv.org/pdf/2612.30370v1#page=22)

The **scaffold ratio** compares the strength of the contrast along shared motion with the size of a reference correction at the critical part of the task. Under a local Gaussian model with equal covariance for the two outcomes, a ratio below one places the ideal contrast within 45° of the correction. The reference correction is the difference between the success and failure means of the critical residual, weighted by the inverse covariance. The coverage audit can detect a mismatch in the approach paths before training. It cannot see how strongly the residual depends on the approach. The authors measure their combined effect on the learned contrast after training. They hold the clean calibration reference, token masks, queries and noise draws fixed and compute the following six-task means in a common covariance metric. [Proposition 2](https://arxiv.org/pdf/2612.30370v1#page=5) · [Appendix A.3](https://arxiv.org/pdf/2612.30370v1#page=18) · [Appendix C.2](https://arxiv.org/pdf/2612.30370v1#page=25)

| Replaced failures | Estimated ratio | Cosine to reference | Success, 180 trials | Success after screening |
| --- | ---: | ---: | ---: | ---: |
| 0/60 | 0.41 | 0.90 | 77.2% | 77.2% |
| 6/60 | 0.52 | 0.86 | 74.4% | 76.7% |
| 15/60 | 0.71 | 0.79 | 68.9% | 75.6% |
| 30/60 | 1.08 | 0.68 | 62.8% | 73.3% |

At 30 replacements the 62.8% success rate came close to the 63.3% attained by attraction alone on the original training pool. The table gives no attraction-only result for the model trained with 30 replacements. The optional screen kept only failures that passed the coverage test before training. It retained 96% of natural failures and rejected 93% of constructed ones. Recovering 10.5 points despite discarding examples implicates the early deviations themselves. A ratio above one removes the angle guarantee. These four measurements leave the location of any sharp performance threshold open. [Tables 3–4](https://arxiv.org/pdf/2612.30370v1#page=8) · [Table 20](https://arxiv.org/pdf/2612.30370v1#page=29)

### How far does a single label go?

With the original data, moving from one outcome label to four segment labels raised success from 77.2% to 78.9%. Labeling every step reached 80.0% and took about four hours. The authors put these differences within evaluation noise. They also tested one label over longer tasks and in simulation. [Tables 5–6](https://arxiv.org/pdf/2612.30370v1#page=9) · [Tables 11–13](https://arxiv.org/pdf/2612.30370v1#page=25)

| Environment | Cosmos Policy versus CALM | Success |
| --- | --- | --- |
| Real Franka, Setting Table and Cleaning Up | Six stages, one failed stage per failed demonstration, 30 trials per task | 27/60 → 36/60 |
| Simulation, LIBERO-Spatial | Trained on Spatial alone, 500 successes versus 450 successes and 50 failures | 96.0% → 97.8% |
| Simulation, RoboCasa-24 | 50 successes versus 40 successes and ten policy failures per task | 66.9% → 68.3% |
| Simulation, twelve RoboCasa composites | Three groups by stage count, 240 episodes each | 43.8% → 51.3% |

The simulation tables give the training budgets for Spatial and RoboCasa-24 without separate evaluation counts. On the composites, restricting the correction to the known failure stage reached 54.7%, while shuffling the stage masks reduced success to 43.2%. A single label recovered much of the available improvement when most stages still resembled successful executions. [Appendix D](https://arxiv.org/pdf/2612.30370v1#page=26)

## Further Analysis

CALM suggests a practical first step for an insertion dataset. Align the trials at grasp and release and inspect where the failed motions first leave the range of successful ones. Departures clustered near contact give a reason to try learning the correction from one outcome label.

**Limitation (authors).** The physical experiments used failures collected offline, leaving continual updates from deployment open. [§6](https://arxiv.org/pdf/2612.30370v1#page=9)

**Proposed check.** On the same card layouts, compare attraction alone and both gains on each retrained model, recording yaw at entry and success after release to test whether repulsion still improves alignment as early failures accumulate.

### Related Papers

- [How FINEST separates probing in the demonstrations from wrist force feedback during insertion](/paper/p/2612.04960/)
- [How SHEAR changes the contact information in successful peg demonstrations while holding their count fixed](/paper/p/2612.16675/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카드를 슬롯 앞까지 잘 옮기고도 각도가 조금 어긋나 입구를 놓칠 수 있다. 이 시도를 통째로 모방하면 올바른 접근 동작과 함께 마지막 실수까지 배운다.
- **기여.** CALM은 성공과 실패가 접근 경로를 공유할 때 시도당 성공·실패 label 하나로 접촉 부근의 움직임을 보정한다.
- **Novelty.** 하나의 world action model이 두 결과를 각각 조건으로 삼아 denoising을 배운다. 별도 critic 없이도 sampling의 매 단계에서 두 예측의 차이를 키울 수 있다.
- **검증.** Franka 실물 여섯 과제에서 CALM은 180회 중 139회, 선호도를 학습한 π0.5는 116회 성공했다. success rate 차이는 12.8%p다.
- **한계.** 학습에 쓰는 실패가 이미 운반 과정부터 성공과 다르면 두 결과의 차이를 따라가다가 유용한 접근 동작까지 바꿀 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 카드는 언제부터 비뚤어졌을까?

주황색 홀더와 흰색 슬롯은 서로 다른 방향을 향하고 있다. Figure 4의 세 번째 줄에서 Franka Research 3는 홀더에 꽂힌 카드를 집어 올려 옮기는 동안 방향을 바꾸고, 카드의 얇은 모서리를 흰색 슬롯 안으로 내린다. 마지막 사진을 보면 gripper가 손을 뗀 뒤에도 카드가 슬롯 안에 남아 있다. 이 최종 상태가 성공 판정의 근거다. 카드를 잘 집어서 옮겼어도 모서리가 입구에 걸려 슬롯 밖에 남았다면 실패로 기록된다. [부록 E.1](https://arxiv.org/pdf/2612.30370v1#page=26) · [Fig. 4c](https://arxiv.org/pdf/2612.30370v1#page=27)

성공과 실패를 알려 주는 한 비트로 어떻게 회전 동작을 고칠 수 있을까? 저자들은 먼저 두 결과에서 어디까지 동작이 겹치는지 측정했다. 물체를 잡으려고 gripper를 마지막으로 닫기 시작한 시점과 놓으려고 열기 시작한 시점을 기준으로 각 trajectory를 나눈다. 성공 시연에서 접근, 상호작용, 후퇴에 각각 걸린 시간 비율의 중앙값을 구하고, 그 비율에 맞춰 세 구간을 합계 400 step으로 다시 표본화한다. 속도가 다른 두 사람이 시연해도 같은 step에서 물체를 잡고 놓게 된다. 이렇게 정렬한 성공 시연에서 매 step의 end-effector 위치와 회전의 평균을 구해 만든 기준 경로를 **success scaffold**라고 부른다. [부록 B.1](https://arxiv.org/pdf/2612.30370v1#page=21)

이제 실패한 시연의 매 step에서 위치 오차 세 성분과 회전 오차 세 성분을 각각 해당 축의 허용치로 나눈다. 이 6차원 벡터의 길이가 1을 넘으면 기준 경로의 허용 범위를 벗어난다. 카드를 옮기고 끼우는 구간에서 위치의 기준값은 각각 4, 4, 5 mm다. 기준 경로의 tool frame에서 측정한 회전의 허용치는 각각 2°, 2°, 1.5°다. 여기서 yaw 허용치 1.5°는 성공 시연에서도 카드를 돌린 만큼을 빼고 남은 각도에 적용한다. 과제 그림에 표시된 약 15°는 홀더와 슬롯의 배치를 설명한다. [Table 8](https://arxiv.org/pdf/2612.30370v1#page=22)

계산 예시로, 정렬한 뒤 물체를 놓기 전까지 300 step이 있고 240번째 step에서 yaw만 3° 어긋났다고 하자. 정규화한 거리는 2다. 이때부터 처음으로 10 step 연속 허용 범위를 벗어났다면 이탈 전까지 따라간 비율인 coverage는 240을 300으로 나눈 80%다. 한 step만 튀면 다음 이탈을 계속 찾고, 끝까지 10 step 연속 이탈이 없으면 100%를 준다. 정해 둔 절차를 끝내고도 최종 판정에서 실패한 시도 중 coverage가 60% 이상이면 **last-mile failure**로 분류한다. 실제 카드 과제에서는 이런 실패가 19건 중 18건이었고 19건의 평균 coverage는 76.6%였다. [식 1](https://arxiv.org/pdf/2612.30370v1#page=4) · [Table 7](https://arxiv.org/pdf/2612.30370v1#page=20)

조작자 네 명이 여섯 과제에서 수집한 657회 중 152회가 실패했다. 목표에 닿기 전에 물체를 떨어뜨렸거나 목표를 놓친 경우, 기록이 끊기거나 장면을 초기화한 경우를 로그에서 찾아 20회를 제외했다. 남은 132회 중 127회가 coverage 기준을 통과했다. 제외한 20회를 모두 일찍 어긋난 실패로 세면 이 비율은 96.2%에서 83.6%로 내려간다. 기본 학습에서는 절차를 마친 실패 중 과제별로 10개를 뽑을 때 coverage로 추가 선별하지 않았다. 앞의 예시에서 구한 240번째 step은 데이터 분석에만 쓴다. 모델에는 시도 전체의 결과가 전달된다. [부록 B.2](https://arxiv.org/pdf/2612.30370v1#page=21)

### 하나의 모델이 성공과 실패를 모두 배우는 법

CALM은 **Contrast At the Last Mile**의 약자다. Cosmos Policy의 학습 절차를 따라 Cosmos-Predict2-2B를 fine-tuning한다. 이 world action model은 어떤 행동을 할지와 그 행동 뒤에 어떤 장면이 보일지를 함께 배운다. 현재 관측에는 로봇 자신의 상태를 나타내는 proprioception과 손목의 RealSense D405, 정면의 RealSense D435가 찍은 영상이 들어간다. Figure 2를 보면 하나의 video denoiser가 이 관측과 함께 학습 가능한 outcome token을 받는다. 논문에는 입력 영상 해상도, 각 action을 이루는 성분과 명령의 좌표계가 명시돼 있지 않다. [Fig. 2](https://arxiv.org/pdf/2612.30370v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.30370v1#page=26)

{% assign training = page.figures[1] %}{% include paper-figure.html figure=training lang="ko" %}

마지막에 카드를 넣지 못했다면 카드를 문제없이 들어 올리던 구간의 action chunk에도 실패 token을 붙인다. 학습 예시의 15%에서는 결과를 가리고 학습 가능한 null token으로 바꾼다. 과제당 데이터는 성공 40개와 실패 10개로 구성하되 mini-batch에는 성공을 실패의 두 배씩 넣는다. 각 예시에서 모델이 풀 문제는 아래 두 가지 중 하나다. [식 5](https://arxiv.org/pdf/2612.30370v1#page=6) · [Table 10](https://arxiv.org/pdf/2612.30370v1#page=24)

| 선택 확률 | denoiser에 주는 조건 | 복원해야 할 원래 값 |
| --- | --- | --- |
| 70% | 현재 관측과 outcome token | 기록된 waypoint 10개로 이루어진 action chunk |
| 30% | 현재 관측, 기록된 action과 outcome token | 그 행동을 한 뒤의 미래 관측 |

두 경우 모두 목표값을 압축한 latent에 정해진 noise level만큼 Gaussian noise를 더해 모델에 넣는다. EDM loss는 모델이 복원한 값과 기록된 원래 값의 차이 중 target mask가 지정한 부분을 제곱해 더하고 noise level에 따라 가중치를 준다. 같은 모델과 outcome token을 4만 번의 update에 걸쳐 학습한다. 실패 시연을 넣은 경우에는 카드가 빗나간 동작을 정확히 복원해야 loss가 작아진다. 이렇게 학습한 실패 예측은 sampling 단계에서 같은 상황에 성공을 조건으로 걸면 예측이 어떻게 달라지는지 계산할 때 쓰인다. [§4](https://arxiv.org/pdf/2612.30370v1#page=6)

### 다시 슬롯에 다가갈 때 바뀌는 것

로봇이 슬롯 앞에 오면 sampler는 잡음이 섞인 같은 action chunk와 noise level, 같은 관측을 denoiser에 두 번 넣고 outcome token만 바꾼다. 각 branch에서는 잡음 섞인 입력에서 복원한 값을 빼고 noise level로 나눠 noise 추정치를 구한다. 기본 sampler는 성공 조건의 추정치를 두 배로 키운 뒤 실패 조건의 추정치를 뺀다. 일반식으로 풀어 보면 null 예측에서 출발해 성공과 null의 차이를 두 번 더하고 실패와 null의 차이를 한 번 뺀다. 이때 null의 계수가 0이 되므로 실제 실행에서는 두 branch만 계산하면 된다. [식 6](https://arxiv.org/pdf/2612.30370v1#page=6)

왜 카드를 들어 올리는 동작은 유지하면서 카드 각도를 바꿀 수 있을까? 두 조건에서 똑같이 예측한 성분은 두 배로 키웠다가 한 번 빼면 원래 크기만큼 남는다. 차이가 나는 성분에는 그 차이만큼 성공 쪽으로 한 번 더 보정이 들어간다. 확률밀도가 커지는 방향을 나타내는 score로 보면 두 조건의 score 차이는 성공 확률의 log odds가 커지는 방향이다. 현재 잡음이 섞인 표본의 성공 확률을 q라고 하면 이 차이에 곱하는 기본 계수는 2(1 − q) + q다. 성공으로 끌어당기는 항만 쓰면 q가 1에 가까워질수록 힘이 약해진다. 이때도 실패에서 밀어내는 항은 계속 작용한다. 이 식은 가중치의 의미를 설명해 준다. 실제 로봇은 q를 따로 추정할 필요 없이 두 noise 추정치를 바로 쓸 수 있다. [명제 1](https://arxiv.org/pdf/2612.30370v1#page=4) · [부록 A.1](https://arxiv.org/pdf/2612.30370v1#page=17)

7자유도 로봇 팔은 EDM 5 step을 거친 뒤 새 action chunk를 받는다. waypoint 10개 중 앞의 두 개를 10 Hz로 실행하고 200 ms마다 새 관측을 읽어 다시 계획한다. 카드가 아직 약간 비뚤어져 있다면 다음 두 조건의 예측에는 그 자세가 반영된다. 따라서 카드를 놓기 전까지 접근 자세를 바꿀 기회가 있다. 걸림을 별도로 감지해 시도를 처음부터 다시 시작하는 규칙은 논문에 제시되지 않았다. 최종 판정은 gripper가 열린 뒤 카드의 상태를 보고 내린다. RTX 4090에서 영상 취득부터 명령까지 걸린 시간은 102 ± 15 ms다. 이 중 모델 실행 시간 78 ± 14 ms는 세 branch를 묶어 측정한 값으로, 저자들은 이를 기본 두 branch를 실행하는 시간의 상한으로 제시한다. [Table 10](https://arxiv.org/pdf/2612.30370v1#page=24) · [Table 23](https://arxiv.org/pdf/2612.30370v1#page=30)

## 검증 결과

### 어느 비교에서 guidance의 효과를 따로 볼 수 있을까?

저자들은 직접 구성한 실물 Franka 과제마다 초기 배치 30개를 정하고 모든 방법에 똑같이 적용했다. 시험관과 peg 삽입에서는 위치와 자세가, 카드 끼우기와 컵 걸기에서는 방향이, 블록과 컵 쌓기에서는 안정성이 성패를 가른다. 가장 어려웠던 두 과제는 방향을 맞추는 과제였다. 카드 끼우기만 보면 CALM의 success rate는 60.0%, direct preference optimization(DPO)으로 학습한 π0.5는 43.3%다. 각각 30회 중 18회와 13회 성공한 셈이다. [Table 1](https://arxiv.org/pdf/2612.30370v1#page=7)

{% assign rollouts = page.figures[2] %}{% include paper-figure.html figure=rollouts lang="ko" %}

아래 표는 방법별로 실물 180회의 결과를 합친 것이다. 첫 행을 제외하면 모든 방법이 과제마다 같은 성공 시연 40개와 실패 시연 10개를 썼다. DPO는 성공 시연으로 fine-tuning한 policy에서 출발해 같은 과제의 성공과 실패를 짝지어 성공을 더 선호하도록 학습한다. Best-of-five는 action chunk 다섯 개를 생성해 결과 예측기가 가장 높은 점수를 준 하나를 고른다. [Tables 1–2](https://arxiv.org/pdf/2612.30370v1#page=7) · [부록 C.1](https://arxiv.org/pdf/2612.30370v1#page=24) · [Tables 15–16](https://arxiv.org/pdf/2612.30370v1#page=28)

| 손목·정면 카메라를 쓴 실물 여섯 과제 | 결과를 활용하는 방식 | Success rate |
| --- | --- | ---: |
| Cosmos Policy | 성공 50개 모방 | 52.8% |
| Cosmos Policy | label 없이 50개 전부 모방 | 42.2% |
| Cosmos Policy | 후보 다섯 개 중 하나 선택 | 57.8% |
| π0.5 + DPO | 두 trajectory의 선호 순위 학습 | 64.4% |
| Cosmos Policy + classifier | 두 결과를 섞어 학습한 모델을 별도 classifier로 유도 | 68.3% |
| CALM | 성공으로 끌어당기기만 함, 가중치 (2, 0) | 63.3% |
| CALM | 성공으로 끌어당기고 실패에서 밀어냄, 가중치 (2, 1) | 77.2% |

CALM은 139회, DPO는 116회 성공했다. 저자들이 보고한 12.8%p 차이의 95% 신뢰구간은 3.4~21.9%p다. 이 비교에서는 backbone도 함께 바뀐다. Cosmos backbone과 데이터를 고정한 비교를 보면 별도 classifier를 쓴 경우 123회 성공했고, denoiser 내부에서 차이를 추정한 CALM이 16회 더 성공했다. 마지막 두 행은 학습을 마친 모델의 가중치까지 고정한다. 같은 checkpoint에 sampling 중 실패에서 밀어내는 항을 추가하자 success rate가 13.9%p 올랐다. [§5.2](https://arxiv.org/pdf/2612.30370v1#page=7) · [Table 15](https://arxiv.org/pdf/2612.30370v1#page=28)

미래 관측을 예측할 필요가 있는지는 학습 예시 전부를 action 예측에 배정해 살폈다. 데이터, backbone, 학습 예산과 초기 배치를 고정했을 때 CALM의 성공 횟수는 139회에서 123회로 줄었다. 성공 branch만 써서 sampling할 때는 107회에서 101회로 감소 폭이 작았다. 두 결과를 함께 활용할 때 미래 관측을 학습한 효과가 더 컸다. 이 실험이 바꾼 것은 학습 target이다. [WAMology에서는 영상 예측 학습을 유지하면서 action head에 미래 예측을 보여 줄지](/paper/p/2612.29375/)를 별도의 변수로 다뤘다. [Table 19](https://arxiv.org/pdf/2612.30370v1#page=29)

### 옮기는 중에 이미 어긋난 실패를 넣으면 어떻게 될까?

다음 실험에서는 성공과 실패를 구별하는 단서가 달라진다. 저자들은 따로 빼 둔 성공 시연을 재생하다 gripper가 닫힌 뒤부터 위치나 회전에 오차를 점차 더했다. 상호작용 구간 허용치의 3~9배까지 오차를 키우고 물체를 놓을 때까지 유지했다. 이렇게 재생한 60회는 모두 실패했다. 자연스럽게 발생한 실패를 이 사례로 교체하면 실패 수는 그대로지만 운반 동작만 봐도 두 결과를 더 쉽게 구별할 수 있다. [부록 B.3](https://arxiv.org/pdf/2612.30370v1#page=22)

**Scaffold ratio**는 성공과 실패가 공유해야 할 동작에서 두 조건의 차이가 얼마나 강한지, 과제의 핵심 구간에 필요한 기준 보정량에 비춰 나타낸 값이다. 핵심 구간에서 성공과 실패의 오차가 국소적으로 같은 공분산을 가진 Gaussian 분포를 따른다고 가정하자. 두 평균 오차의 차이에 공분산의 역행렬을 곱한 벡터를 기준 보정 방향으로 잡는다. 이 비율이 1보다 작으면 이론상 두 조건의 score 차이가 기준 보정 방향과 이루는 각도는 45° 미만이다. 학습 전 coverage 검사로는 접근 경로가 다른지 확인할 수 있다. 반면 접근 자세에 따라 핵심 구간의 오차가 얼마나 달라지는지는 알기 어렵다. 두 효과를 함께 보려면 학습을 마친 각 모델에서 비율을 측정해야 한다. 저자들은 원래 데이터로 만든 기준 방향, token mask, 질의 표본과 주입한 잡음을 고정한 뒤 같은 공분산을 반영한 거리로 아래 여섯 과제 평균을 구했다. [명제 2](https://arxiv.org/pdf/2612.30370v1#page=5) · [부록 A.3](https://arxiv.org/pdf/2612.30370v1#page=18) · [부록 C.2](https://arxiv.org/pdf/2612.30370v1#page=25)

| 교체한 실패 수 | 추정 비율 | 기준 방향과의 cosine | 180회 success rate | 선별 후 학습한 success rate |
| --- | ---: | ---: | ---: | ---: |
| 0/60 | 0.41 | 0.90 | 77.2% | 77.2% |
| 6/60 | 0.52 | 0.86 | 74.4% | 76.7% |
| 15/60 | 0.71 | 0.79 | 68.9% | 75.6% |
| 30/60 | 1.08 | 0.68 | 62.8% | 73.3% |

실패 30개를 바꿨을 때의 62.8%는 원래 데이터로 학습한 모델에서 성공으로 끌어당기는 항만 쓴 63.3%에 가까웠다. 각 교체 비율마다 끌어당기는 항만 따로 실행한 결과는 보고되지 않았다. 오른쪽 끝 열은 학습 전에 coverage 검사를 통과한 실패만 남긴 경우다. 이 선별 절차는 원래 실패의 96%를 유지했고 인위적으로 만든 실패의 93%를 걸러 냈다. 학습 사례가 줄었는데도 10.5%p를 회복했다는 점은 일찍 경로를 벗어나는 실패 자체가 성능 저하에 기여했다는 해석을 뒷받침한다. 비율이 1을 넘으면 앞의 각도 보장이 사라진다. 네 지점의 측정값만으로 성능이 어느 경계에서 급락하는지까지 정하기는 어렵다. [Tables 3–4](https://arxiv.org/pdf/2612.30370v1#page=8) · [Table 20](https://arxiv.org/pdf/2612.30370v1#page=29)

### 시도당 label 하나로 어디까지 가능할까?

원래 데이터에서 시도당 하나였던 결과 label을 네 구간에 각각 붙이자 success rate가 77.2%에서 78.9%로 올랐다. 매 step에 붙이면 80.0%였고 약 네 시간이 들었다. 저자들은 이 차이가 평가 오차 범위에 있다고 봤다. 더 긴 과제와 simulation에서도 시도당 label 하나로 학습한 결과를 비교했다. [Tables 5–6](https://arxiv.org/pdf/2612.30370v1#page=9) · [Tables 11–13](https://arxiv.org/pdf/2612.30370v1#page=25)

| 환경 | Cosmos Policy와 CALM의 비교 조건 | 성공 결과 |
| --- | --- | --- |
| 실물 Franka, Setting Table과 Cleaning Up | 실패 시연은 여섯 단계 중 한 단계에서만 실패, 과제당 평가 30회 | 27/60 → 36/60 |
| Simulation, LIBERO-Spatial | Spatial만 학습, 성공 500개와 성공 450개·실패 50개 비교 | 96.0% → 97.8% |
| Simulation, RoboCasa-24 | 과제당 성공 50개와 성공 40개·policy 실패 10개 비교 | 66.9% → 68.3% |
| Simulation, RoboCasa 복합 과제 12개 | 단계 수에 따라 세 그룹으로 나눠 그룹당 240회 | 43.8% → 51.3% |

Spatial과 RoboCasa-24 표에는 학습 데이터 수가 나와 있고 평가 횟수는 따로 적혀 있지 않다. 복합 과제에서 실패한 단계를 정확히 알려 주고 그 단계만 보정하면 54.7%까지 올랐지만, 단계 mask를 뒤섞자 43.2%로 떨어졌다. 나머지 단계가 성공 시연과 닮은 조건에서는 결과 label 한 개로도 올바른 단계를 알려 줬을 때 얻는 개선 폭의 상당 부분을 확보했다. [부록 D](https://arxiv.org/pdf/2612.30370v1#page=26)

## 추가 분석

CALM에서 정밀 삽입 데이터에 바로 적용해 볼 만한 절차는 파지와 release 시점을 맞춘 뒤 각 실패가 언제 처음으로 성공 경로의 허용 범위를 벗어났는지 확인하는 일이다. 이 차이가 접촉 부근에 모이면 결과 label 하나로도 보정 위치를 좁힐 근거가 생긴다.

**한계(저자).** 실물 실험은 미리 수집한 실패를 썼으며 배포 중 발생한 실패로 계속 학습하는 문제는 남아 있다. [§6](https://arxiv.org/pdf/2612.30370v1#page=9)

**확인 제안.** 실패 교체 비율마다 다시 학습한 모델에 같은 카드 배치를 주고 끌어당기는 항만 쓸 때와 두 항을 함께 쓸 때의 진입 yaw와 release 후 성공을 기록하면, 일찍 경로를 벗어난 실패가 늘어도 밀어내는 항이 정렬을 개선하는지 확인할 수 있다.

### 관련 논문

- [FINEST가 삽입 시연의 탐색 동작과 실행 중 손목 force feedback을 분리해 비교하는 방법](/paper/p/2612.04960/)
- [SHEAR가 성공한 peg 삽입 시연 수를 고정하고 시연자가 받는 접촉 정보를 바꾼 결과](/paper/p/2612.16675/)
