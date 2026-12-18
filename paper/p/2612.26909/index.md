---
layout: paper-brief
nav_exclude: true
section: paper
title: "Knowing Is Not Acting: When Better Representations Fail to Improve Robot Control"
description: "Why did a better arm pose probe pick the weaker π0.5 policy? On 372 shifted LIBERO-Plus starts, dense VGGT supervision cost LoRA 36 net successes."
paper_id: arxiv:2612.26909
permalink: /paper/p/2612.26909/
comment_id: paper-2612.26909
date: 2026-12-17
last_modified_at: 2026-12-18
published_on: 2026-12-16
language: en
comments: true
authors: ["Qihang Chen", "Tengjie Li", "Hongwei Lu", "Shikui Tu"]
affiliations: ["Shanghai Jiao Tong University"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26909v1
aliases: ["Knowing Is Not Acting", "LIBERO-Plus", "VGGT", "Track4World", "HiF-NoSF", "representation alignment", "arm pose probe"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26909v1
summary: "On 372 shifted LIBERO-Plus starts, the π0.5 LoRA policy with the more accurate arm pose probe had 36 fewer successes. Changing how a teacher supervises visual features recovered some losses in full fine-tuning, with sharply different results across tasks."
summary_ko: "LIBERO-Plus에서 시작 자세를 바꿔 372회 평가하자 팔 자세를 더 정확히 읽어낼 수 있던 π0.5 LoRA policy의 성공 횟수가 오히려 36회 적었다. Full fine-tuning에서는 teacher의 감독 방식을 바꾸자 일부 손실을 만회했지만 과제마다 효과가 달랐다."
paper_format: analysis
paper_tags: [domain.robotics, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.empirical-analysis, artifact.evaluation-protocol, family.vla, mechanism.flow-matching, issue.metric-validity, goal.robustness]
featured_tags: [modelname.pi0-5, taskgen.representation-probing, auditoutcome.ranking-reversal, bench.libero, bench.calvin]
conditions:
  - label: "LIBERO-Plus · action-only LoRA control with a trainable action expert"
    source: "§§III.A, III.D, IV and V, Fig. 2 and Table I, pp. 3–5"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.paligemma, backbone.transformer, objective.velocity-prediction, adapt.frozen-backbone, adapt.lora, trainstage.fine-tuning, learning.imitation-learning, datasource.robot-demonstrations, modality.language, cameraview.multi-view, execution.action-chunking, execution.closed-loop, scenario.tabletop, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · LoRA with dense VGGT supervision on front-view tokens, 372 shifted starts and 2,464 episodes in total"
    source: "§§III–V, Fig. 2, Table I and Appendix A, pp. 3–5, 12"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, modelname.paligemma, adapt.lora, adapt.frozen-backbone, adapt.module-addition, learning.imitation-learning, trainstage.fine-tuning, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, issue.distribution-shift, probe.matched-baseline, auditoutcome.ranking-reversal, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Layer-12 ridge probes · relative arm pose and gripper state on 200 held-out demonstration episodes"
    source: "§V.A–B, Fig. 2 and Table I, pp. 4–5"
    tags: [modelname.pi0-5, taskgen.representation-probing, taskgen.state-estimation, mechanism.regression, datasource.robot-demonstrations, dataunit.episode, split.episode-split, exposure.held-out, protocol.offline-evaluation, audittarget.metric-audit, metric.r2, metric.rmse, metric.pose-error]
    sensors:
      - [cameraview.external-camera, origin.simulated, stage.offline-assessment, use.evaluation-only]
  - label: "Independent 800/200 trajectory split · world-frame displacement on 372 rendered initial observations"
    source: "§V.C, Table II, p. 5"
    tags: [modelname.pi0-5, taskgen.representation-probing, taskgen.state-estimation, frame.world-frame, dataunit.trajectory, dataunit.frame, protocol.offline-evaluation, exposure.out-of-distribution, issue.distribution-shift, evalenv.simulation, bench.libero, metric.pose-error, metric.r2, statistics.confidence-interval]
  - label: "LIBERO-Plus · action-only full fine-tuning on the same host as each aligned policy"
    source: "§§III.A–B and IV, Tables I–IV, pp. 3–6, 8"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, adapt.full-fine-tuning, learning.imitation-learning, modality.language, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, execution.action-chunking, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · 14 learned feature sources and two controls under dense supervision"
    source: "§§III.B–C and VI.A–C, Table III and Appendix A, pp. 3, 6, 12"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.full-fine-tuning, trainstage.fine-tuning, transfer.distillation, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, issue.distribution-shift, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, probe.stress-test, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Offline teachers · DINOv3 frame features and Qwen3-VL vision-language targets"
    source: "Table III and Appendix A, pp. 6, 12"
    tags: [methodrole.frozen-tool, modelname.dinov3, modelname.qwen3-vl, adapt.frozen-backbone, use.training-target, stage.training-only, transfer.distillation]
  - label: "Offline teachers · Track4World and π4 features use six frames through the next half second"
    source: "§VI.B and Appendix A, pp. 6, 12"
    tags: [methodrole.frozen-tool, dataunit.video-clip, stage.training-only, use.training-target, issue.privileged-information, adapt.frozen-backbone]
  - label: "LIBERO-Plus · training-only queries versus dense alignment for VGGT, DINOv3 and Track4World"
    source: "§§III.C, VI.D–E, Tables IV and XII, Fig. 3, pp. 3, 6–8, 14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.full-fine-tuning, adapt.module-addition, trainstage.fine-tuning, transfer.distillation, evalenv.simulation, bench.libero, scenario.tabletop, task.pick-and-place, task.grasping, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.significance-test, statistics.paired-trials, statistics.confidence-interval, probe.matched-baseline, auditoutcome.sensitivity, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Full fine-tuning · dense VGGT with restricted channels or annealed auxiliary weight"
    source: "§VII.A–B, Table I, Fig. 4, pp. 5, 7–8"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.full-fine-tuning, probe.controlled-ablation, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Independent implementation · add eight proprioceptive inputs, then replace or hold state tokens fixed"
    source: "§VII.D, Table VI, pp. 8–9"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.input-extension, morphology.two-finger, fusion.token-injection, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, probe.input-perturbation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · frozen backbone and expert, adapters with and without VGGT, or with object features"
    source: "§§III.E, VIII.A–B, Table VII, pp. 3–4, 9"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.frozen-backbone, adapt.adapter-tuning, adapt.module-addition, probe.controlled-ablation, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.confidence-interval, statistics.paired-trials, metric.success-rate]
  - label: "Best-of-eight and single-draw errors · expert capacity and action dispersion on 1,152 frames"
    source: "§VIII.C–D, Fig. 5 and Table VIII, pp. 9–10"
    tags: [methodrole.ablation, modelname.pi0-5, dataunit.frame, protocol.offline-evaluation, protocol.open-loop-prediction, exposure.held-out, inference.sampling, inference.multi-step, issue.metric-validity, auditoutcome.ranking-reversal]
  - label: "Standard LIBERO · 50 official starts on each of 20 tasks"
    source: "§IX.A, Table IX, p. 10"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "CALVIN ABC to D · action-only fine-tuning, five consecutive instructions"
    source: "§IX.B, Table X, p. 11"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, evalenv.simulation, bench.calvin, scenario.long-horizon, scenario.multi-stage, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "CALVIN ABC to D · HiF-NoSF with regional tokens, memory and latent lookahead"
    source: "§IX.B–C, Table X and Eq. 11, p. 11"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, fusion.gating, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, execution.action-chunking, evalenv.simulation, bench.calvin, scenario.long-horizon, scenario.multi-stage, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.task-score]
figures:
  - image: /paper/p/2612.26909/images/fig-1.png
    alt:
      en: "A frozen action expert with an explicit adapter, beside a trainable backbone with three alternative layer-12 losses."
      ko: "왼쪽은 고정한 action expert와 별도 adapter, 오른쪽은 학습하는 backbone과 12번 hidden state에 걸 수 있는 세 가지 loss다."
    caption:
      en: "Follow the arrows on the right. Dense supervises the visual tokens on the path to action. Query gives the teacher a separate set of tokens that disappear at inference. The frozen expert on the left belongs to a different experiment."
      ko: "오른쪽 화살표를 따라가면 Dense는 action 생성에 쓰이는 visual token에 직접 감독을 준다. Query는 별도 token으로 teacher의 출력을 예측하고 inference 전에 그 token을 뺀다. 왼쪽은 action expert까지 고정한 별개 실험이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.26909v1#page=2
  - image: /paper/p/2612.26909/images/fig-2.png
    alt:
      en: "Two paired plots of pose probe R² and success on perturbed starts for full fine-tuning and LoRA."
      ko: "Full fine-tuning과 LoRA에서 팔 자세 probe의 R²와 시작 자세를 바꿨을 때의 success rate를 비교한 두 그래프."
    caption:
      en: "Read the lower row from open to filled circles. With dense VGGT the arm score moves right in A while the success rate moves left in B. Each row has its own action-only control."
      ko: "아랫줄에서 빈 원에서 색을 채운 원으로 따라가 보자. Dense VGGT를 쓰면 A의 팔 점수는 오른쪽으로, B의 success rate는 왼쪽으로 이동한다. 각 줄의 빈 원은 그 학습 방식에 맞춘 action-only 대조군이다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.26909v1#page=5
  - image: /paper/p/2612.26909/images/fig-3.png
    alt:
      en: "Equal-task estimates with confidence intervals and twenty bars showing the effect of Query on each task."
      ko: "과제마다 같은 가중치를 준 추정치와 신뢰구간, 과제별 Query 효과를 나타내는 막대 20개."
    caption:
      en: "Each bar on the right averages three teachers on one task. Four tasks lose ground under Query. The interval on the left resamples whole tasks, keeping results for the three teachers together."
      ko: "오른쪽 막대 하나가 한 과제에서 teacher 셋을 평균한 결과다. Query가 불리한 과제도 네 개다. 왼쪽 신뢰구간은 각 과제의 teacher 세 결과를 묶어 과제 단위로 다시 뽑아 구했다."
    locator: "Fig. 3 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.26909v1#page=8
  - image: /paper/p/2612.26909/images/fig-5.png
    alt:
      en: "Twenty checkpoints plotted by closed-loop success against flow loss, best-of-eight error and action sample dispersion."
      ko: "Checkpoint 20개의 closed-loop success rate를 flow loss, best-of-eight 오차, action 표본의 산포와 각각 비교한 그래프."
    caption:
      en: "Higher points complete more episodes. In B, some of the smallest errors sit at the bottom. In C the policies with the widest spread of samples cluster near the bottom."
      ko: "위쪽 점일수록 성공 횟수가 많다. B에서는 오차가 가장 작은 점 중 일부가 아래에 있다. C에서는 action 표본이 넓게 흩어지는 policy들이 아래쪽에 모인다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.26909v1#page=10
---

## At a Glance

- **Problem.** A linear probe can read the arm’s pose from a policy’s visual features. Can its score tell us which policy will pick up a bowl when the arm starts somewhere unexpected?
- **Contribution.** Chen and colleagues pair π0.5 policies on the same simulated tasks and starting poses, then count which successes change hands when they add visual supervision.
- **Novelty.** They keep the teacher fixed and move the prediction target from individual image patches to a set of queries used only during training. They compare both versions with a policy trained on actions alone.
- **Evidence.** With LoRA, dense VGGT supervision reduced position error from 8.21 to 7.58 cm on demonstrations. Success on 372 perturbed LIBERO-Plus starts fell from 72.04% to 62.37%.
- **Limitation.** The probes inspect front-camera features at one depth. The experiments cover one policy family in simulation, and most full fine-tuning comparisons share one training seed.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Moving a black bowl from the stove to the plate

The bowl starts on the stove. The target is the plate. What changes across 43 test episodes in LIBERO-Plus Spatial is the starting configuration of the robot arm. These episodes belong to a group called Robot Initial States (RIS). On a start where the gripper is farther from the bowl, the policy has to produce a suitable approach from that position. Knowing how far the arm has moved would be useful. How would we tell whether the controller can use that information? [§I](https://arxiv.org/pdf/2612.26909v1#page=1) · [Table XII](https://arxiv.org/pdf/2612.26909v1#page=14)

Start with the official π0.5 LIBERO checkpoint. A front camera shows the workspace, a wrist camera moves with the gripper and the instruction specifies the task. PaliGemma turns these inputs into a sequence of tokens that conditions the action expert. The default policy gets no separate tokens for arm pose or gripper state. The paper tests those in a separate experiment. [§III.A](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VII.D](https://arxiv.org/pdf/2612.26909v1#page=8)

During training, the expert sees a demonstrated sequence of actions, called a chunk, mixed with Gaussian noise. At time τ the mixture is (1 − τ)a + τε, where a is the chunk and ε is the noise. The flow matching loss penalizes squared error in predicting ε − a. At execution the expert starts from noise and integrates the learned field back toward a chunk of commands. The simulator moves the arm. The next time the policy plans, it sees the scene left by its own commands, so the next correction depends on how that approach went. The paper leaves the number of commands between replans unspecified and reports the stove trials in aggregate. [§II.A](https://arxiv.org/pdf/2612.26909v1#page=2) · [Eqs. 1–2](https://arxiv.org/pdf/2612.26909v1#page=3)

### What changes before the robot sees the bowl

A second model, the teacher, supplies visual targets during training. VGGT takes the current camera views together. The authors freeze it, resample its features to a 16 × 16 grid and apply PCA whitening to store 128 numbers per location. Consider the two training methods the authors compare on the stove task. Both use the same cached grid and read hidden state 12, counting input embeddings as index zero. [§III.B–C](https://arxiv.org/pdf/2612.26909v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.26909v1#page=12)

| Training choice | What predicts the teacher features? | What reaches the action expert? |
| --- | --- | --- |
| Dense | A projection head reads each of 256 front-view tokens. The loss averages one minus cosine similarity to the corresponding target over valid patches. | The supervised visual tokens continue through the backbone. |
| Query | Sixteen learned tokens read the preceding image and language tokens. Each predicts one region of a 4 × 4 grid pooled from the targets. | An attention mask prevents the earlier tokens and the expert from reading the queries. The queries disappear at inference. |

Query uses the same cosine loss on its pooled targets and still updates shared weights through the connections that let the queries read the scene. It changes where the model receives supervision, how fine the target grid is and how many predictions the model must make. The action-only control keeps the trainable policy parameters and the flow objective for each adaptation regime, with zero weight on the extra loss. Dense normally uses a weight of 0.5. In the full fine-tuning comparison the authors use 10,000 updates, batches of 32 and training seed 42. [§III](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VI.D](https://arxiv.org/pdf/2612.26909v1#page=7)

### Scoring the 43 paired starts

For each teacher the two trained policies face the same 43 starts on the same evaluation machine. The authors keep trial 0, environment seed 7 and action noise seed 0 per request. They remove filename hints about the perturbation from each prompt. Moving an unchanged checkpoint between machines had changed individual outcomes on 3.6% of Spatial episodes, even though suite averages moved less than 0.7 percentage points. Those individual differences matter when counting which policy finished the task. [§IV](https://arxiv.org/pdf/2612.26909v1#page=4)

Join each pair of rollout logs by suite and episode ID. Award +1 if only Query gets the bowl onto the plate, −1 if only Dense succeeds and zero if the policies agree. Sum these scores and divide by all 43 starts, including ties. With VGGT, Query finished the stove task once more than Dense across the 43 starts. With DINOv3 it finished four fewer times, and with Track4World it finished six fewer times. I calculated these net counts from the percentages in Table XII. The table leaves open how many individual successes each policy gave up to the other. [Eq. 5](https://arxiv.org/pdf/2612.26909v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.26909v1#page=13) · [Table XII](https://arxiv.org/pdf/2612.26909v1#page=14)

Giving each teacher equal weight yields (1 − 4 − 6) / (3 × 43), or −6.98 percentage points. Move the bowl’s starting location to the cookie box and the sign changes. Query gains one, one and six net successes respectively over 24 starts, averaging +11.11 points. The tasks have different sets of starts, so the contrast tells us how much the effect varies by task. It leaves the cause of that variation open. [Table XII](https://arxiv.org/pdf/2612.26909v1#page=14)

## Findings

### Which checkpoint would the arm probe select?

The authors fit a separate linear predictor to each checkpoint. They pool front-view features from hidden state 12 into 4 × 4 regions and fit ridge regressions on 600 demonstration episodes, choosing the regularization strength by five-fold cross-validation. The target is change from the trajectory’s own starting pose. The arm score averages R² across three position coordinates and six numbers representing rotation. The gripper gets its own score. None of these predictors supplies commands to the robot. [§V.A](https://arxiv.org/pdf/2612.26909v1#page=4)

LoRA freezes the original PaliGemma weights, trains rank-32 adapters in the decoder attention and MLP projections and trains the whole action expert. Read each row below from action-only training to the addition of Dense VGGT. The last column repeats the comparison with full fine-tuning. [§III.D](https://arxiv.org/pdf/2612.26909v1#page=3) · [Table I](https://arxiv.org/pdf/2612.26909v1#page=5)

| Evaluation | LoRA | Full fine-tuning |
| --- | ---: | ---: |
| Offline · 200 held-out demonstrations · arm R² | 0.6983 → 0.7265 | 0.7688 → 0.7049 |
| Same demonstrations · position RMSE (cm) | 8.21 → 7.58 | 6.17 → 7.98 |
| Same demonstrations · gripper R² | 0.8185 → 0.7124 | 0.8329 → 0.5120 |
| Simulation · LIBERO-Plus · 372 RIS episodes | 72.04% → 62.37% | 69.89% → 64.25% |
| Simulation · 2,464 episodes including those 372 | 85.39% → 81.25% | 88.51% → 87.01% |

{% assign probes = page.figures[1] %}
{% include paper-figure.html figure=probes lang="en" %}

The two LoRA policies both succeeded on 205 starts and both failed on 77. Of the 90 remaining starts, 27 went to Dense and 63 to action-only. Picking Dense by arm R² costs 36 net completions, or 100 × (27 − 63) / 372 = −9.68 percentage points after rounding. The 95% interval runs from −14.78 to −4.84 points. The authors resampled paired episodes 2,000 times with the trained weights fixed. The gripper probe also became less accurate. The results leave open whether that change explains any failed grasps. [§§IV.C–V.B](https://arxiv.org/pdf/2612.26909v1#page=4)

Perhaps the probe simply saw the wrong scenes. A second protocol uses 1,000 five-frame trajectories split 800/200 and a different rotation target. For the fully fine-tuned policies, an absolute pose probe now sees 372 rendered shifted starts. The authors compare the estimated displacement from the default pose to the true displacement in world coordinates. Dense reduces the mean error from 8.08 to 5.19 cm. Yet across the full 743 RIS rollouts it falls from the action-only policy’s 70.93% to 65.28%. Even at the first observation, the ability to read the offset leaves open how the expert will correct it. [Table II](https://arxiv.org/pdf/2612.26909v1#page=5)

Changing the loss schedule also matters. In full fine-tuning on the 372 starts, tapering the VGGT loss weight from 0.5 to 0.05 brought Dense from 64.25% to 70.43%, just above the action-only result of 69.89%. Across all 2,464 episodes the gain over constant Dense was only 0.24 points. The schedule changes both the final weight and the total weight applied during training, so the comparison cannot separate their effects. [§VII.A](https://arxiv.org/pdf/2612.26909v1#page=7) · [Table I](https://arxiv.org/pdf/2612.26909v1#page=5)

### Which baseline makes Query look better?

The full LIBERO-Plus set has 2,402 Spatial and 2,519 LIBERO-10 episodes. The smaller evaluation above overlaps it. The Dense comparison includes 14 learned feature sources, a randomly initialized VGGT and features from the original policy’s SigLIP encoder. All 16 overall point estimates fell below the action-only reference on the same host. For Track4World the difference was just −0.04 points with a 95% interval of −0.96 to +0.87. The three teachers below had both Dense and Query runs on matching hosts. [Table III](https://arxiv.org/pdf/2612.26909v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.26909v1#page=8) · [Appendix C](https://arxiv.org/pdf/2612.26909v1#page=13)

| Teacher · simulation | RIS wins / losses for Query vs Dense, n = 743 | RIS change vs Dense | RIS change vs action-only, 95% interval | Query vs Dense, all 4,921 |
| --- | ---: | ---: | ---: | ---: |
| VGGT | 106 / 68 | +5.11 pp | −0.54 [−4.04, +2.83] pp | +1.06 pp |
| DINOv3 | 98 / 63 | +4.71 pp | +0.81 [−2.29, +3.90] pp | +0.77 pp |
| Track4World | 86 / 58 | +3.77 pp | +1.62 [−1.75, +4.98] pp | −1.54 pp |

All three RIS gains over Dense pass paired McNemar tests after Holm correction for three comparisons. All three intervals against action-only include zero. A team already using Dense has evidence for trying Query on shifted starts. A team training on actions alone has weaker grounds for adding a teacher. On standard LIBERO with 50 official starts per task, VGGT Query and Dense finished 928 and 927 of 1,000 trials, respectively. Action-only finished 939. [§VI.D](https://arxiv.org/pdf/2612.26909v1#page=7) · [Table IX](https://arxiv.org/pdf/2612.26909v1#page=10)

For Track4World, Query beat Dense by 28 net successes on the 743 shifted starts. It lost 104 on the other 4,178 episodes, including 25 on reworded instructions. That leaves 76 fewer successes overall. The other five perturbations change viewpoint, lighting, background, sensor noise and object layout. Dividing −104 by 4,178 gives a 2.49-point drop for the six categories together. With a fraction q of shifted starts, the estimated change in points is 3.77q − 2.49(1 − q). Query pulls ahead when that share exceeds about 40%, far above the observed 15%, provided the mix inside each group stays fixed. [§VI.E and Eq. 6](https://arxiv.org/pdf/2612.26909v1#page=7)

Giving each task equal weight answers another question. Across the three teachers, 16 of 20 tasks favor Query, with a mean gain of 4.98 points and a 95% interval of 2.33 to 7.55 from 10,000 whole-task resamples. The stove task is one of the four exceptions. [Fig. 3](https://arxiv.org/pdf/2612.26909v1#page=8) · [Table XII](https://arxiv.org/pdf/2612.26909v1#page=14)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="en" %}

### Can an action metric settle the choice?

In a separate series the authors freeze the backbone and expert and train a small adapter to feed visual features into the action path. They then let the expert learn as well in a matched comparison. Each policy generates eight chunks per frame on 1,152 held-out frames. They average the distance to the demonstrated seven-dimensional action over the first five steps in normalized coordinates. The best-of-eight score takes the smallest of the eight errors at every frame. The evaluator needs the demonstration to identify that sample. A deployed policy has no such answer key. [§III.E](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VIII.C, Eqs. 9–10](https://arxiv.org/pdf/2612.26909v1#page=9)

With the VGGT adapter, constant learning rate and seed 42, unfreezing the expert reduced best-of-eight error from 0.1860 to 0.1729. Samples spread farther apart, and first-draw error rose from 0.2909 to 0.3091. Success over 4,921 episodes fell from 87.75% to 84.13%. The gap narrowed to 0.41 points under seed 43 and a cosine schedule, which changed together. In the [OPAL study of learning rate decisions](/paper/p/2612.22083/), an agent lowered the learning rate further when its validation loss dropped after a cut. There the ranking changed with training time. Here it changes with which draw the evaluator gets to select. [Table VIII](https://arxiv.org/pdf/2612.26909v1#page=10)

{% assign actions = page.figures[3] %}
{% include paper-figure.html figure=actions lang="en" %}

### Where auxiliary training helped

In the CALVIN simulator the policy trains in environments A, B and C and receives five instructions in sequence in D. This experiment starts from base π0.5 and uses two camera views, discretized robot state, relative actions and a binary gripper command. The authors compare action-only fine-tuning with HiF-NoSF, which adds regional tokens, memory and prediction of future features without dense matching. Across three matched seeds with 1,000 chains each, the mean consecutive completions rose from 4.167 to 4.350 out of five and full completion from 72.57% to 76.93%. The evaluator resets memory between instructions and ends the chain at the first failure. On the 182 chains starting with a block push, first-step success already rose from 73.26% to 83.33%. Passing that push opens up later opportunities. Longer chains alone cannot establish that the policy retained a plan across instructions. The three modules change together, leaving each one’s contribution unresolved. [Table X and Eq. 11](https://arxiv.org/pdf/2612.26909v1#page=11)

## Further Analysis

To choose a checkpoint, I would report the arm and gripper probes separately and keep the identities of the starts each policy wins or loses. The 106 recoveries and 68 regressions for VGGT would let a team examine whether the starts it cares about are among the 68. [Table IV](https://arxiv.org/pdf/2612.26909v1#page=8)

**Limitation (authors).** Query changes the number of supervised positions and the spatial resolution along with the route the gradients take.

**Proposed check.** The authors suggest matching the same 4 × 4 targets with pooled image features and with training-only queries, keeping projector width, supervised positions and loss schedule fixed to isolate the effect of the separate tokens. [§X.B–C](https://arxiv.org/pdf/2612.26909v1#page=12)

### Related Papers

- [How DRIVE bounds the cost of choosing the wrong policy](/paper/p/2612.13815/)
- [How PhAIL accounts for task difficulty and unequal trial counts](/paper/p/2612.16633/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Policy의 visual feature에서 팔 자세를 읽어내는 선형 모델을 probe라고 한다. 이 점수가 높으면 낯선 자세에서 출발해도 그릇을 잘 집을까?
- **기여.** Chen 등은 두 π0.5 policy에 같은 과제와 시작 자세를 주고, 시각 정보를 추가로 학습시켰을 때 어느 쪽만 성공했는지 시행별로 짝지어 셌다.
- **Novelty.** 같은 teacher의 특징을 이미지 patch마다 직접 예측하던 방식에서 학습할 때만 쓰는 query에 예측을 맡기는 방식으로 바꿨다. 두 방식 모두 action만 학습한 대조군과 비교했다.
- **검증.** LoRA에서 Dense VGGT를 쓰자 시연 데이터의 위치 추정 오차가 8.21cm에서 7.58cm로 줄었다. LIBERO-Plus에서 시작 자세를 바꾼 372회의 success rate는 72.04%에서 62.37%로 낮아졌다.
- **한계.** Probe는 정면 카메라에 해당하는 특정 층의 특징을 읽는다. 한 policy 계열을 시뮬레이션에서 평가했고 full fine-tuning 비교 대부분은 학습 seed가 하나다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 스토브 위의 검은 그릇을 접시로 옮기려면

검은 그릇은 스토브 위에 있고 목적지는 접시다. LIBERO-Plus Spatial에서 이 과제를 시험한 43회 동안 바꾼 것은 로봇 팔의 시작 자세다. 이런 평가 조건을 Robot Initial States(RIS)라고 부른다. 평소보다 그리퍼가 그릇에서 멀리 떨어져 출발한다면 그 위치에서 그릇까지 접근하는 동작을 만들어야 한다. 평소 위치에서 얼마나 멀어졌는지 알면 도움이 될 법하다. 제어기가 그 정보를 동작에 반영하는지는 어떻게 확인할 수 있을까? [§I](https://arxiv.org/pdf/2612.26909v1#page=1) · [표 XII](https://arxiv.org/pdf/2612.26909v1#page=14)

출발점은 공식 π0.5 LIBERO checkpoint다. 정면 카메라는 작업대를 비추고 손목 카메라는 그리퍼를 따라 움직인다. 두 영상과 과제 지시문을 PaliGemma가 token으로 바꾸면 action expert가 이 정보를 바탕으로 동작을 만든다. 기본 설정에서는 팔과 그리퍼의 상태를 별도 token으로 주지 않는다. 상태를 추가로 입력하는 조건은 따로 시험했다. [§III.A](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VII.D](https://arxiv.org/pdf/2612.26909v1#page=8)

학습할 때는 시연에서 연속된 동작을 한 묶음으로 뽑아 Gaussian noise를 섞는다. 이 묶음을 action chunk라고 한다. Chunk를 a, 잡음을 ε이라 하면 시점 τ에서 섞인 값은 (1 − τ)a + τε이다. Flow matching loss는 expert가 이 값과 관측을 보고 ε − a를 얼마나 정확히 예측하는지 제곱 오차로 잰다. 실행할 때는 잡음에서 출발해 학습한 벡터장을 반대 방향으로 적분하면 일련의 동작 명령이 나온다. 시뮬레이터가 명령을 실행해 팔이 움직이면 다음 계획을 세울 때는 그 결과가 반영된 장면을 본다. 처음에 그릇 쪽으로 얼마나 접근했느냐에 따라 그다음에 필요한 보정도 달라진다. 한 번에 몇 개의 명령을 실행하고 다시 관측했는지, 스토브 과제의 특정 시행에서 매 순간 팔이 어디에 있었는지는 논문에 나오지 않는다. [§II.A](https://arxiv.org/pdf/2612.26909v1#page=2) · [식 1–2](https://arxiv.org/pdf/2612.26909v1#page=3)

### 두 policy는 그릇을 보기 전에 무엇을 다르게 배웠나

Teacher는 학습 중에 영상에서 어떤 특징을 예측해야 할지 목표값을 만들어 주는 별도 모델이다. VGGT는 같은 시점에 서로 다른 카메라에서 찍은 영상을 함께 처리한다. 저자들은 VGGT의 가중치를 고정하고, 출력 특징을 16 × 16 격자에 맞춘 뒤 PCA whitening으로 위치마다 128개 수치를 저장해 둔다. 스토브 과제에서 비교한 두 학습 방식은 같은 격자를 쓰고, 입력 embedding을 0번으로 셀 때 12번 hidden state에서 예측한다. [§III.B–C](https://arxiv.org/pdf/2612.26909v1#page=3) · [부록 A](https://arxiv.org/pdf/2612.26909v1#page=12)

| 학습 방식 | 무엇으로 teacher의 특징을 예측하나 | Action expert까지 전달되는 정보 |
| --- | --- | --- |
| Dense | 정면 카메라의 visual token 256개를 각각 projection head에 넣는다. 같은 위치의 목표값과 구한 cosine similarity를 1에서 빼고 유효한 patch 전체에서 평균한다. | 이 loss로 학습한 visual token이 backbone의 다음 층을 통과한다. |
| Query | 학습 가능한 token 16개가 앞의 영상과 지시문 token을 읽는다. 목표 격자를 4 × 4로 묶고 각 query가 한 영역을 예측한다. | Attention mask로 앞의 token과 expert가 query를 읽지 못하게 한다. Inference 때는 query 자체를 뺀다. |

Query도 영역별 목표에 같은 cosine loss를 쓴다. Query가 장면을 읽을 때 거친 경로로 gradient가 돌아가므로 query를 빼고 나서도 공유 가중치에 학습 효과가 남는다. 이때 감독을 받는 위치와 목표 격자의 해상도, 예측할 값의 개수가 함께 달라진다. Action-only 대조군은 각 학습 방식에서 policy의 학습 대상 파라미터와 flow matching loss를 유지하고 보조 loss의 가중치만 0으로 둔다. Dense의 기본 가중치는 0.5다. 여기서 비교하는 full fine-tuning 조건은 batch size 32로 10,000회 업데이트했고 학습 seed는 42다. [§III](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VI.D](https://arxiv.org/pdf/2612.26909v1#page=7)

### 시작 조건 43개를 짝지어 채점하는 법

Teacher마다 학습한 두 policy를 같은 평가 장비에서 같은 시작 조건 43개에 실행했다. Trial 0과 환경 seed 7을 쓰고 action 요청마다 잡음 seed를 0으로 맞췄다. 파일명에서 넘어온 교란 조건의 식별자는 지시문에서 지웠다. 같은 checkpoint도 평가 장비를 바꾸자 suite 평균 차이가 0.7%p 미만인데도 Spatial 시행의 3.6%에서 결과가 뒤바뀌었다. 어느 policy만 성공했는지 세려면 이렇게 개별 시행에서 생기는 차이가 중요하다. [§IV](https://arxiv.org/pdf/2612.26909v1#page=4)

두 rollout 기록에서 suite와 episode ID가 같은 행을 짝짓는다. Query만 그릇을 접시에 올렸으면 +1, Dense만 성공했으면 −1, 둘 다 성공하거나 둘 다 실패했으면 0을 준다. 점수를 더한 뒤 동점까지 포함해 43으로 나눈다. VGGT를 썼을 때 스토브 과제 43회에서 Query의 성공 횟수가 Dense보다 한 번 많았다. DINOv3에서는 네 번, Track4World에서는 여섯 번 적었다. 표 XII의 비율로부터 필자가 역산한 성공 횟수 차이다. 한 번 앞섰다는 정보만으로는 Query만 성공한 경우와 Dense만 성공한 경우가 각각 몇 번인지는 알 수 없다. [식 5](https://arxiv.org/pdf/2612.26909v1#page=4) · [부록 C](https://arxiv.org/pdf/2612.26909v1#page=13) · [표 XII](https://arxiv.org/pdf/2612.26909v1#page=14)

Teacher 셋에 같은 가중치를 주면 (1 − 4 − 6) / (3 × 43), 즉 −6.98%p다. 같은 검은 그릇이 과자 상자 위에 있는 과제에서는 방향이 바뀐다. 시작 조건 24개에서 Query가 각각 한 번, 한 번, 여섯 번 더 성공해 평균 +11.11%p다. 과제마다 평가한 시작 조건의 집합이 다르다. 따라서 과제별로 차이가 얼마나 큰지는 알 수 있지만, 이 차이를 그릇의 위치만으로 설명하기는 어렵다. [표 XII](https://arxiv.org/pdf/2612.26909v1#page=14)

## 실험 결과

### 팔 자세 probe로 고르면 어느 checkpoint가 남나

저자들은 checkpoint마다 선형 예측기를 따로 학습했다. 12번 hidden state의 정면 영상 특징을 4 × 4 영역으로 묶고, 시연 600개로 ridge regression을 학습하면서 5-fold 교차 검증으로 정규화 강도를 골랐다. 예측 대상은 각 시연의 첫 자세에서 얼마나 달라졌는지다. 위치 좌표 세 개와 회전을 표현하는 수치 여섯 개에 대해 각각 R²를 구한 뒤 평균하면 팔 점수가 된다. 그리퍼는 따로 채점한다. 실행할 때 이 예측기들은 로봇에 명령을 보내지 않는다. [§V.A](https://arxiv.org/pdf/2612.26909v1#page=4)

LoRA에서는 원래 PaliGemma 가중치를 고정하고 decoder의 attention과 MLP projection에 rank 32인 adapter를 넣어 학습했다. Action expert는 전체를 학습했다. 아래 표에서 화살표 왼쪽은 action만 학습한 경우, 오른쪽은 Dense VGGT를 추가한 경우다. 마지막 열은 같은 비교를 full fine-tuning으로 했을 때다. [§III.D](https://arxiv.org/pdf/2612.26909v1#page=3) · [표 I](https://arxiv.org/pdf/2612.26909v1#page=5)

| 평가 조건 | LoRA | Full fine-tuning |
| --- | ---: | ---: |
| 오프라인 · 학습에서 빼 둔 시연 200개 · 팔 R² | 0.6983 → 0.7265 | 0.7688 → 0.7049 |
| 같은 시연 · 위치 RMSE(cm) | 8.21 → 7.58 | 6.17 → 7.98 |
| 같은 시연 · 그리퍼 R² | 0.8185 → 0.7124 | 0.8329 → 0.5120 |
| 시뮬레이션 · LIBERO-Plus · RIS 372회 | 72.04% → 62.37% | 69.89% → 64.25% |
| 시뮬레이션 · 위 372회를 포함한 2,464회 | 85.39% → 81.25% | 88.51% → 87.01% |

{% assign probes = page.figures[1] %}
{% include paper-figure.html figure=probes lang="ko" %}

LoRA 두 policy가 모두 성공한 경우는 205회, 모두 실패한 경우는 77회다. 결과가 갈린 90회 중 Dense만 성공한 경우는 27회, action-only만 성공한 경우는 63회다. 팔 R²를 보고 Dense를 고르면 36회 덜 성공한다. 횟수부터 계산해 반올림하면 100 × (27 − 63) / 372 = −9.68%p다. 95% 신뢰구간은 −14.78~−4.84%p다. 학습한 가중치를 고정한 채 짝지은 시행들을 2,000번 다시 뽑아 구했다. 그리퍼의 R²도 낮아졌지만, 그 때문에 파지에 실패한 경우가 있는지는 이 결과로 알 수 없다. [§§IV.C–V.B](https://arxiv.org/pdf/2612.26909v1#page=4)

혹시 probe가 평가받은 장면이 달라서 생긴 차이일까? 저자들은 프레임 다섯 장씩으로 구성한 궤적 1,000개를 800개와 200개로 나누고 회전 표현도 바꿔 별도 실험을 했다. 이번에는 full fine-tuning으로 학습한 policy에서 절대 자세를 읽어내는 probe에 시작 자세가 달라진 장면 372개를 직접 보여줬다. 기본 자세에서 얼마나 이동했는지 월드 좌표계에서 추정하고 실제 변위와 비교했다. Dense를 쓰면 평균 오차가 8.08cm에서 5.19cm로 줄었다. 그런데 RIS 전체 743회를 실행한 success rate는 action-only의 70.93%에서 65.28%로 낮아졌다. 처음 보게 될 장면에서 변위를 잘 읽어도 expert가 어떻게 보정할지는 알 수 없다. [표 II](https://arxiv.org/pdf/2612.26909v1#page=5)

Loss의 가중치를 언제 얼마나 주느냐도 결과를 바꿨다. Full fine-tuning에서 VGGT loss의 가중치를 0.5에서 0.05로 서서히 낮추자 RIS 372회의 success rate가 64.25%에서 70.43%로 올랐다. Action-only의 69.89%를 조금 웃도는 수치다. 하지만 2,464회 전체에서는 가중치를 고정한 Dense보다 0.24%p 높았다. 가중치를 낮추면 마지막에 적용하는 값과 학습 내내 누적된 값이 함께 줄어 어느 쪽이 효과를 냈는지는 분리하기 어렵다. [§VII.A](https://arxiv.org/pdf/2612.26909v1#page=7) · [표 I](https://arxiv.org/pdf/2612.26909v1#page=5)

### Query의 개선 폭은 비교 기준에 따라 어떻게 달라지나

LIBERO-Plus 전체 평가에는 Spatial 2,402회와 LIBERO-10 2,519회가 들어간다. 앞서 본 소규모 평가는 이 집합과 겹친다. 학습된 모델에서 얻은 특징 14종에 무작위로 초기화한 VGGT와 원래 policy의 SigLIP 특징까지 더해 같은 Dense 학습법을 적용했다. 16종 모두 전체 success rate의 추정값이 같은 장비에서 평가한 action-only 대조군보다 낮았다. 다만 Track4World의 차이는 −0.04%p에 그쳤고 95% 신뢰구간은 −0.96~+0.87%p였다. 아래 세 teacher에서는 Dense와 Query를 같은 장비에서 평가해 직접 비교할 수 있었다. [표 III](https://arxiv.org/pdf/2612.26909v1#page=6) · [표 IV](https://arxiv.org/pdf/2612.26909v1#page=8) · [부록 C](https://arxiv.org/pdf/2612.26909v1#page=13)

| Teacher · 시뮬레이션 | RIS 743회 중 Query만 성공 / Dense만 성공 | Dense 대비 RIS | Action-only 대비 RIS와 95% 신뢰구간 | Dense 대비 전체 4,921회 |
| --- | ---: | ---: | ---: | ---: |
| VGGT | 106 / 68 | +5.11%p | −0.54 [−4.04, +2.83]%p | +1.06%p |
| DINOv3 | 98 / 63 | +4.71%p | +0.81 [−2.29, +3.90]%p | +0.77%p |
| Track4World | 86 / 58 | +3.77%p | +1.62 [−1.75, +4.98]%p | −1.54%p |

짝지은 성공·실패를 비교하는 McNemar 검정에 세 번의 비교를 고려한 Holm 보정을 적용해도 Dense 대비 RIS 개선은 세 경우 모두 유의했다. 반면 action-only와 비교한 신뢰구간은 셋 다 0을 포함한다. 이미 Dense를 쓰는 팀이라면 시작 자세가 달라질 때 Query를 시도할 근거가 있다. Action만 학습 중인 팀이 새로 teacher를 넣을 근거는 그보다 약하다. 과제마다 공식 시작 조건 50개를 쓴 표준 LIBERO에서는 1,000회 중 VGGT Query가 928회, Dense가 927회 성공했다. Action-only는 939회였다. [§VI.D](https://arxiv.org/pdf/2612.26909v1#page=7) · [표 IX](https://arxiv.org/pdf/2612.26909v1#page=10)

Track4World에서 Query는 시작 자세를 바꾼 743회 중 Dense보다 28회 더 성공했다. 나머지 4,178회에서는 오히려 104회 덜 성공했다. 이 중 25회는 지시문의 표현을 바꾼 조건에서 생긴 차이다. 전체로는 성공 횟수가 76회 줄었다. 다른 다섯 조건은 카메라 시점, 조명, 배경, 센서 잡음, 물체 배치를 바꾼다. 이들 여섯 조건에서 생긴 차이 −104회를 4,178회로 나누면 −2.49%p다. 시작 자세를 바꾼 시행의 비율을 q라고 하면 예상 차이는 3.77q − 2.49(1 − q)이고 단위는 %p다. 두 집단 안에서 과제와 교란의 구성 비율을 유지하면 q가 약 40%를 넘을 때부터 Query가 앞선다. 실제 평가에서 이 비율은 약 15%였다. [§VI.E와 식 6](https://arxiv.org/pdf/2612.26909v1#page=7)

이번에는 RIS에서 시행 수와 관계없이 과제마다 같은 가중치를 준다. Teacher 셋의 결과를 평균하면 20개 과제 중 16개에서 Query가 앞서고 평균 차이는 +4.98%p다. 과제 단위로 10,000번 다시 뽑은 95% 신뢰구간은 +2.33~+7.55%p다. 앞서 본 스토브 과제가 나머지 네 개 중 하나다. [그림 3](https://arxiv.org/pdf/2612.26909v1#page=8) · [표 XII](https://arxiv.org/pdf/2612.26909v1#page=14)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="ko" %}

### Action 자체를 평가하면 선택이 쉬워질까

별도 실험에서는 backbone과 expert를 고정하고, 동작을 만드는 경로에 시각 특징을 전달하는 작은 adapter를 학습했다. 비교군에서는 expert도 함께 학습했다. 각 policy에 평가용으로 남긴 프레임 1,152장을 보여주고 한 장마다 action chunk 여덟 개를 뽑았다. 정규화한 좌표에서 시연의 7차원 action과 예측값 사이의 거리를 앞 다섯 step에 걸쳐 평균했다. 프레임마다 여덟 개의 오차 중 가장 작은 값을 고른 것이 best-of-eight다. 이렇게 샘플을 고르려면 평가자가 그 장면의 정답 시연을 갖고 있어야 한다. 실행 중인 policy에는 이 정답이 없다. [§III.E](https://arxiv.org/pdf/2612.26909v1#page=3) · [§VIII.C와 식 9–10](https://arxiv.org/pdf/2612.26909v1#page=9)

VGGT adapter를 쓰고 learning rate를 일정하게 유지한 seed 42에서 expert까지 학습시키자 best-of-eight 오차가 0.1860에서 0.1729로 줄었다. 샘플은 더 넓게 흩어졌고 처음 뽑은 샘플의 오차는 0.2909에서 0.3091로 커졌다. 4,921회 실행한 success rate는 87.75%에서 84.13%로 낮아졌다. Seed를 43으로 바꾸면서 cosine schedule을 적용한 비교에서는 격차가 0.41%p로 줄었다. [OPAL의 learning rate 조정 실험](/paper/p/2612.22083/)에서도 agent는 learning rate를 낮추자 validation loss가 줄어드는 것을 보고 한 번 더 낮췄다. 그 연구에서는 학습 중 어느 시점에 비교하는지에 따라, 여기서는 평가자가 어떤 샘플을 고를 수 있는지에 따라 순위가 바뀐다. [표 VIII](https://arxiv.org/pdf/2612.26909v1#page=10)

{% assign actions = page.figures[3] %}
{% include paper-figure.html figure=actions lang="ko" %}

### 보조 학습이 실제로 도움이 된 조건

CALVIN 시뮬레이터에서는 A·B·C 환경에서 학습한 policy가 D 환경에서 지시 다섯 개를 순서대로 받는다. 기본 π0.5에서 출발해 두 카메라 영상과 이산화한 로봇 상태를 입력하고, 상대 동작과 이진 그리퍼 명령을 출력한다. Action만 학습한 대조군과 비교한 HiF-NoSF에는 Dense 없이 영역별 token과 memory, 미래 특징 예측을 추가했다. 같은 seed끼리 짝지어 세 seed에서 각각 1,000개씩 평가하자 다섯 과제 중 연속으로 마친 개수가 평균 4.167개에서 4.350개로 늘고, 다섯 개를 모두 마친 비율도 72.57%에서 76.93%로 올랐다. 평가기는 지시가 바뀔 때마다 memory를 초기화하고 처음 실패하면 이후 과제는 실행하지 않는다. 블록 밀기로 시작한 182개에서는 첫 과제의 success rate부터 73.26%에서 83.33%로 올랐다. 블록을 잘 밀어야 뒤에 오는 과제도 시도할 수 있다. 연속으로 성공한 과제가 늘었다는 결과만으로 여러 지시에 걸쳐 계획을 기억했다고 보기는 어렵다. 세 모듈을 함께 추가했으므로 각각의 기여도 분리할 수 없다. [표 X와 식 11](https://arxiv.org/pdf/2612.26909v1#page=11)

## 추가 분석

필자라면 checkpoint를 고를 때 팔과 그리퍼 probe를 나눠 보고하고 각 policy만 성공한 시작 조건의 ID를 보존하겠다. VGGT에서 Query로 바꿔 성공한 106건과 실패로 돌아선 68건을 구분해야 실제로 중요한 시작 조건이 그 68건에 속하는지 살펴볼 수 있다. [표 IV](https://arxiv.org/pdf/2612.26909v1#page=8)

**한계(저자).** Query는 gradient가 전달되는 경로와 함께 감독하는 위치 수와 공간 해상도도 바꾼다.

**확인 제안.** 저자들은 별도 token을 둔 효과를 분리하려고 projection head의 폭, 감독할 위치와 loss schedule을 고정하고 영역별로 묶은 영상 특징과 학습 전용 query가 똑같은 4 × 4 목표를 예측하도록 비교하자고 제안했다. [§X.B–C](https://arxiv.org/pdf/2612.26909v1#page=12)

### 관련 논문

- [DRIVE가 정책 선택에 따른 성능 손실의 상한을 구하는 방법](/paper/p/2612.13815/)
- [PhAIL이 과제 난이도와 시행 횟수 차이를 반영하는 방법](/paper/p/2612.16633/)
