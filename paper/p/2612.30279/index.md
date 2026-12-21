---
layout: paper-brief
nav_exclude: true
section: paper
title: "Vision-Language Reward Models Confuse Near-Misses with Successes in Robot Manipulation"
description: "On LIBERO-Object, Qwen2.5-VL-7B picked the successful rollout 84.4% of the time against two obvious failures and 33.6% against two near-misses. What changed?"
paper_id: "arxiv:2612.30279"
permalink: /paper/p/2612.30279/
comment_id: paper-2612.30279
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: [Kevin Yang, Kanpat Vesessook, Aaron Zhang]
affiliations: [Brown University, AI2 Robotics]
venue: "ICLR 2027"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30279v1
aliases: ["Boundary bisection", "RoboReward", "TOPReward", "SigLIP"]
resource_links:
  - label: Paper and appendices
    url: https://arxiv.org/pdf/2612.30279v1
  - label: Interactive trials
    url: https://nearmiss-eval.github.io/
  - label: Code and per-clip scores
    url: https://github.com/Keviny2007/nearmiss
summary: "On LIBERO-Object, replacing two obvious failures with near-misses cut the judges’ mean chance of picking the successful rollout from 85.4% to 53.8%. Two basket trials show how a single false success can change the choice."
summary_ko: "LIBERO-Object에서 후보 세 개 중 실패한 두 개를 명백한 실패에서 near-miss로 바꾸자 판정기가 성공한 rollout을 고른 비율이 평균 85.4%에서 53.8%로 떨어졌다. 바구니에 물건을 담는 두 시연의 공개 점수로 오판 한 번이 선택에 미치는 영향을 계산한다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.audit, contribution.benchmark, contribution.empirical-analysis, artifact.evaluation-protocol, audittarget.evaluator-audit, audittarget.model-audit, issue.metric-validity, auditoutcome.performance-gap]
featured_tags: [role.reward-model, audittarget.evaluator-audit, bench.libero, inference.reranking, bench.meta-world]
conditions:
  - label: "LIBERO-Spatial, Object and Goal · search for the first failed placement in each replay"
    source: "§3, Eqs. 1–2, Figs. 1–2, Apps. H and J, Tables 27 and 30–31"
    tags: [evalenv.simulation, bench.libero, sim.mujoco, armcount.single-arm, task.pick-and-place, scenario.tabletop, object.rigid-object, object.tight-tolerance, control.position-control, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.synthetic-generation, dataunit.trajectory, annotation.success-label, annotation.language-instruction, resourcerole.evaluation-source, dataquality.label-quality, dataquality.missingness, issue.reproducibility, probe.counterfactual-test, probe.input-perturbation, probe.stress-test, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.sample-count]
  - label: "RoboReward-8B, TOPReward and two Qwen judges · eight-frame reward scores and best-of-3 selection"
    source: "§§3–5, Tables 1–2 and 28, App. K"
    tags: [evalenv.offline-replay, bench.libero, family.vlm, modelname.qwen2-5-vl, modelname.qwen3-vl, role.reward-model, role.verifier, methodrole.baseline, modality.language, trainstage.training-free, dataunit.video-clip, datasource.simulation-data, protocol.offline-evaluation, protocol.automated-scoring, inference.reranking, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, issue.prompt-sensitivity, probe.error-analysis, auditoutcome.failure-mode]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "DINOv2 and SigLIP · compare the final frame with a separate successful instance"
    source: "§3, Table 2, Apps. A and D, Tables 3 and 14"
    tags: [evalenv.offline-replay, bench.libero, family.vision-encoder, modelname.dinov2, role.reward-model, methodrole.baseline, adapt.frozen-backbone, trainstage.training-free, dataunit.image-pair, protocol.offline-evaluation, protocol.automated-scoring, inference.reranking, ablation.vision-only, issue.data-leakage, probe.re-evaluation]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "GPT-5.5, Claude Opus 5.5 and Gemini 4 Argon · binary and graded text answers"
    source: "§3, Apps. H and K, Tables 28 and 37"
    tags: [evalenv.offline-replay, bench.libero, family.vlm, role.reward-model, methodrole.baseline, access.api-access, modality.language, issue.prompt-sensitivity, probe.controlled-ablation, auditoutcome.sensitivity, protocol.offline-evaluation, protocol.automated-scoring, inference.reranking, repro.per-trial-results]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "LIBERO · camera view, goal tolerance and matched visual displacement controls"
    source: "§6, Apps. H and J, Tables 32–33"
    tags: [evalenv.offline-replay, bench.libero, family.vlm, role.reward-model, methodrole.ablation, modality.language, issue.prompt-sensitivity, issue.shortcut-learning, probe.controlled-ablation, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, auditoutcome.sensitivity]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "LIBERO-Long · displaced placements and incomplete two-part goals"
    source: "§§3–4, Table 1, Apps. C and J, Tables 12 and 35"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, scenario.long-horizon, scenario.multi-stage, object.articulated-object, task.pick-and-place, datasource.simulation-data, role.reward-model, protocol.offline-evaluation, protocol.automated-scoring, probe.controlled-ablation, probe.error-analysis, issue.reproducibility, dataquality.missingness]
  - label: "OpenVLA-7B · policy-generated failures on LIBERO-Long, 226 successes in 360 runs"
    source: "§4, Fig. 3, App. J p. 43, Table 37"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, family.vla, modelname.openvla, role.executor, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, scenario.long-horizon, scenario.multi-stage, dataunit.episode, metric.sample-count, metric.success-rate]
  - label: "LIBERO-Long · match triples of recorded OpenVLA rollouts by task and success count"
    source: "§4, App. J p. 43"
    tags: [evalenv.offline-replay, bench.libero, modelname.openvla, role.reward-model, inference.reranking, protocol.offline-evaluation, probe.matched-baseline, statistics.confidence-interval, statistics.significance-test, auditoutcome.performance-gap]
  - label: "Meta-World · 485 simulated trajectories across five placement tasks"
    source: "§§3–4 and 8, Fig. 3"
    tags: [evalenv.simulation, bench.meta-world, sim.mujoco, task.pick-and-place, datasource.simulation-data, collectionmethod.scripted-collection, dataunit.trajectory, evalcoverage.multi-task-evaluation, role.reward-model, family.vision-encoder, modelname.dinov2, family.vlm, modelname.qwen2-5-vl, protocol.offline-evaluation, protocol.automated-scoring, issue.distribution-shift, statistics.confidence-interval, metric.sample-count]
  - label: "Four blinded raters · matched frames and a second video view for 71 LIBERO instances"
    source: "§4, App. I, Table 29"
    tags: [evalenv.human-study, bench.libero, protocol.user-study, protocol.manual-rating, collectionmethod.human-annotation, dataunit.video-clip, annotation.success-label, dataquality.annotation-agreement, statistics.confidence-interval, probe.independent-judge, probe.matched-baseline]
  - label: "Judge fine-tuning · binary and boundary-calibrated labels, unseen Object or Goal"
    source: "§6.2, Apps. G and J–K, Tables 26 and 36–37"
    base_model: modelname.qwen2-5-vl
    tags: [evalenv.offline-replay, bench.libero, family.vlm, role.reward-model, methodrole.proposed-method, lineage.vlm, adapt.lora, learning.supervised-learning, trainstage.fine-tuning, objective.reward-prediction, datasource.simulation-data, traincoverage.multi-task-training, split.task-split, exposure.held-out, unseen.unseen-task, heldfrom.fine-tuning-holdout, transfer.cross-task-transfer, dataquality.transfer-evaluation, protocol.offline-evaluation, statistics.multiple-seeds, statistics.standard-deviation, auditoutcome.negative-result]
  - label: "Released code, cached trajectory scores and evaluation seeds"
    source: "Reproducibility statement, App. K, project repository"
    tags: [release.open-code, release.open-data, release.evaluation-code, release.training-code, access.public-download, repro.evaluation-script, repro.per-trial-results, repro.seeds]
figures:
  - image: /paper/p/2612.30279/images/butter.png
    alt:
      en: "Four final frames of the same simulated butter placement, from inside the basket to well outside it."
      ko: "버터가 바구니 안에서 바깥으로 벗어나는 네 가지 시뮬레이션의 마지막 frame."
    caption:
      en: "Look at the front rim in the third frame. The butter catches there. The values in centimeters measure its final distance from the center. The bottom row gives the change to the arm command."
      ko: "세 번째 frame에서 버터가 바구니 앞쪽 테두리에 걸렸다. cm로 적은 값은 중심에서 버터까지의 최종 거리이고, 아래쪽 배수는 팔의 위치 명령을 얼마나 바꿨는지 나타낸다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.30279v1#page=2
  - image: /paper/p/2612.30279/images/bisection.png
    alt:
      en: "LIBERO-Spatial scatter plots of final offset versus command perturbation for three tasks."
      ko: "LIBERO-Spatial 세 과제에서 위치 명령의 변화량에 따른 최종 거리의 분포."
    caption:
      en: "The vertical axis is logarithmic. In the top-drawer task on the right, some orange crosses reach 30 cm even near the dashed boundary. The green triangles still pass the simulator check."
      ko: "세로축은 로그 눈금이다. 오른쪽 위 서랍 과제에서는 경계를 표시한 점선 근처에서도 주황색 실패 표식이 30 cm까지 올라간다. 초록색 삼각형은 위치가 달라져도 성공한 경우다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.30279v1#page=4
  - image: /paper/p/2612.30279/images/task-auroc.png
    alt:
      en: "Near-miss AUROC by task for seven judges in the original 14-task analysis."
      ko: "최초 분석에 쓴 14개 과제에서 판정기 일곱 개가 기록한 near-miss AUROC."
    caption:
      en: "Find cream cheese in the second and last rows. The black mark for the task mean moves from well above the dashed overall mean to below chance when the destination changes from bowl to basket."
      ko: "두 번째와 마지막 줄은 모두 크림치즈를 옮긴다. 목적지가 그릇에서 바구니로 바뀌면 과제별 평균인 검은 막대가 전체 평균 점선의 오른쪽에서 무작위 수준인 0.5의 왼쪽으로 옮겨 간다."
    locator: "Fig. 6 · PDF p. 35"
    source: https://arxiv.org/pdf/2612.30279v1#page=35
---

## At a Glance

- **Problem.** A reward model that spots a dropped package may still choose one caught on a basket rim over one that landed inside.
- **Contribution.** The authors test how well 13 judges rank simulated robot attempts as failures approach the boundary of success.
- **Novelty.** They search for the smallest change to each demonstration that makes it fail. Smaller changes that leave it successful give them a control.
- **Evidence.** On LIBERO-Object, Qwen2.5-VL-7B selected the success from three attempts 84.4% of the time against obvious failures and 33.6% against near-misses. A frozen DINOv2 encoder scored 93.5% and 76.0%.
- **Limitation.** All the images come from simulation. Even people watching the same frames often accept placements that fail LIBERO-Spatial’s centering rule.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### When the butter catches on the rim

Imagine keeping one demonstration of how to put butter in a basket. In the last frame of the third attempt above, the gripper has opened over the basket and a corner of the package sits on the front rim. All four people who rated this example rejected it. A **reward model** gives the attempt a score. If the model awards the rim placement the same top score as a clean release into the basket, even a perfect score for the clean release leaves the choice unresolved. [Fig. 1](https://arxiv.org/pdf/2612.30279v1#page=2) · [Interactive trials](https://nearmiss-eval.github.io/)

The authors can generate both endings from one LIBERO-Object demonstration. They restore the saved MuJoCo state and replay the simulated arm and gripper commands. Halfway through the episode they start adding an offset along +x to the normalized position command. It grows linearly from zero to a chosen value at the last step. The physics simulation determines where the package lands. LIBERO checks the resulting state against the task’s rule, called a **predicate**. For example, to put a bowl on a plate in LIBERO-Spatial, the bowl must touch the plate, sit above it and finish within 3 cm of its center. The basket has its own test. [§3](https://arxiv.org/pdf/2612.30279v1#page=4)

How big a push should count as close? Starting with offsets from 0.05 to 1.2 in command units, the authors discard demonstrations that still pass at the upper end. They try the midpoint and narrow the interval toward the first failure, six times. This leaves an interval about 0.018 wide. The smallest failed push they found is the boundary **b** for this demonstration. They replay it at nine multiples of b from 0.25 to 4. The simulator checks each run again because even a larger push can sometimes restore success. [Eqs. 1–2](https://arxiv.org/pdf/2612.30279v1#page=4) · [Table 30](https://arxiv.org/pdf/2612.30279v1#page=42)

With no push, the butter ends up 1.8 cm from the center. At 0.75b it lands 2.7 cm away and still passes. The authors keep this second success to test whether moving the butter alone changes the score. At 1.15b the package catches on the rim, 6.5 cm from the center, and fails. This puts it among the **near-misses**, failures at or below 1.35b. The 4b attempt finishes 21.0 cm away and joins the **gross failures**, which start at 2.5b. A failure at 1.7b sits between the two groups. The multiples describe how much the command changed, so a 1.15b push can land two objects very different distances from their targets. [Fig. 1](https://arxiv.org/pdf/2612.30279v1#page=2) · [§3](https://arxiv.org/pdf/2612.30279v1#page=4)

{% assign search_plot = page.figures[1] %}{% include paper-figure.html figure=search_plot lang="en" %}

### What happens if the package passes through the goal?

The original analysis awarded success whenever the predicate held, even momentarily. An object could pass through the target and fall out. In the revised analysis the authors check at the final step and again after 25 idle steps. They use the verdict when the readings agree and the replay reproduces the stored attempt. This distinction matters because resetting Spatial and Goal can move fixtures by up to 2.6 cm. On Object, even a small numerical difference can tip a balanced package. [Appendix H](https://arxiv.org/pdf/2612.30279v1#page=39)

For a replay that fails to reproduce, the authors can use the recorded final distance on Spatial and Object, with cutoffs of 3 and 8 cm respectively. The 8 cm rule is a fallback for a replay that fails to reproduce the stored attempt. Applying it to the 6.5 cm rim placement in the illustration would contradict the simulator verdict in Fig. 1. On Object, 87% of replays reproduced the original attempt. Three original successes changed to failures and 87 rollouts went unlabeled. Many objects were still falling. The search for b used the original rule, so correcting the labels also changes how close some failures are to the new boundary. In a denser sweep with the scene fixed, 97% of Object near failures stayed in the near group, compared with 51% on Goal. [Appendix H](https://arxiv.org/pdf/2612.30279v1#page=39) · [Tables 30–31](https://arxiv.org/pdf/2612.30279v1#page=42)

### How one wrong answer affects three choices

A judge scores each clip separately. The binary vision-language model (VLM) prompt gives the task and eight ordered frames and asks whether the gripper released the object and it came to rest in the target. The simulator’s contact and position checks supply the reference label. The VLM gets no tactile signal. For open-weight models the authors read the probabilities of the allowed answer tokens after a fixed prefix. If those tokens carry under 20% of the probability on the first clip, scoring stops. A model answering in digits can otherwise look confident once a tiny amount of probability on Yes and No is rescaled. For API models the authors parse the returned text. [§3](https://arxiv.org/pdf/2612.30279v1#page=5) · [Table 13](https://arxiv.org/pdf/2612.30279v1#page=27) · [Appendix K](https://arxiv.org/pdf/2612.30279v1#page=44)

I used two examples from the authors’ original GPT-5.5 binary score file to work through **best-of-3** selection. These examples use the labels in that file. The aggregate results below use the corrected labels. In the alphabet soup demonstration `t0_demo_1`, the unmodified success scores 1. The three failed placements at 1.0b, 1.15b and 1.35b score 1, 0 and 0 in order. Both gross failures, at 2.5b and 4b, score 0. The displaced success at 0.75b stays in the control group. [Per-clip scores](https://raw.githubusercontent.com/Keviny2007/nearmiss/89eef11f3bec3c8bd2eecb58e3376ec83059cd51/results/api_anchors/scores_gpt_55_binary__libero_object.json)

Keep the original success and take every possible pair of near failures. The failure at 1.0b ties the success for first place in two of the three pairs. The success gets half credit in each tie and full credit against the two zeros, giving (½ + ½ + 1) / 3 = 2/3. Against the two gross failures the success wins outright. For the cream cheese demonstration `t1_demo_0`, the same judge gives the success and all three near failures a 1. Every near pair produces a three-way tie, worth 1/3. Both gross failures again score 0. The released selection script takes near failures from 1.0b through 1.35b. It averages the pair results within a demonstration before averaging over demonstrations eligible in both groups. It resamples those demonstrations together to estimate uncertainty. [§5](https://arxiv.org/pdf/2612.30279v1#page=7) · [Appendix G](https://arxiv.org/pdf/2612.30279v1#page=34) · [Selection code](https://github.com/Keviny2007/nearmiss/blob/89eef11f3bec3c8bd2eecb58e3376ec83059cd51/scripts/analyze/selection_regime.py#L60-L128)

## Findings

### How can a 31.6-point drop erase 61% of the gain?

The paper describes a pool of 6,637 simulated rollouts across four LIBERO suites, policy trials and Meta-World. Different judges see different subsets. The authors later expanded the tasks and corrected the labels, retaining 171 Spatial, 109 Object and 101 Goal instances. Each instance can yield several rollouts. To enter the main comparison on a suite, a judge must reach 0.55 AUROC against gross failures. **AUROC** measures how often an untouched success outranks a failure, awarding half credit for a tie. Chance is 0.5. The authors also smooth AUROC over increasing push sizes with a nondecreasing fit. The first multiple that reaches 0.75 gives the judge’s **resolution**. A smaller multiple means the judge can distinguish failures closer to the boundary. [§3, Eqs. 3–4](https://arxiv.org/pdf/2612.30279v1#page=5) · [Appendix H](https://arxiv.org/pdf/2612.30279v1#page=39)

The table combines two tests on all ten LIBERO-Object tasks with corrected labels. The paper reports the number of instances before selection but gives no count of eligible triples in Table 2. Read each pair from gross failures to near-misses. AUROC asks the judge to beat one failure. Best-of-3 asks it to beat two in the same choice. [Table 2](https://arxiv.org/pdf/2612.30279v1#page=7) · [Table 28](https://arxiv.org/pdf/2612.30279v1#page=40)

| Judge on rendered LIBERO-Object clips | AUROC | Best-of-3 accuracy | Advantage kept |
| --- | ---: | ---: | ---: |
| Qwen2.5-VL-7B | 0.761 → 0.506 | 84.4% → 33.6% | 1% |
| Qwen3-VL-8B | 0.834 → 0.599 | 83.3% → 45.2% | 24% |
| TOPReward | 0.811 → 0.563 | 83.9% → 40.3% | 14% |
| RoboReward-8B, released prompt | 0.787 → 0.624 | 81.7% → 49.5% | 33% |
| RoboReward-8B, authors’ prompt | 0.838 → 0.691 | 82.8% → 58.4% | 51% |
| DINOv2, goal image | 0.955 → 0.799 | 93.5% → 76.0% | 71% |
| SigLIP, goal image | 0.944 → 0.805 | 88.2% → 73.5% | 73% |

The seven judges averaged 85.4% against gross failures and 53.8% against near-misses. The absolute loss is 31.6 percentage points. A random pick wins one time in three in either pool, so the gain above chance shrinks from about 52.1 points to 20.5 points. Dividing the second gain by the first leaves 39%, which means **61% of the advantage disappears**. The authors compute this ratio from the two means. The corresponding losses on Spatial and Goal are 46% and 30%. API models are reported separately. Across three models, two prompts and three suites, all 18 comparisons show a positive gap in AUROC with intervals above zero. [Table 1 and Eq. 5](https://arxiv.org/pdf/2612.30279v1#page=7) · [Tables 27–28](https://arxiv.org/pdf/2612.30279v1#page=39)

The gap between Qwen2.5-VL-7B and TOPReward in best-of-3 accuracy grows from 0.5 to 6.7 percentage points. The two strongest selectors here take a different input. DINOv2 and SigLIP embed the final frame and a goal image from a separate successful demonstration of the task, then favor the closer match. The authors had to exclude the entire instance when choosing the goal. Allowing a failure to see its own demonstration’s successful endpoint inflated DINOv2’s near AUROC from 0.666 to 0.697 in an earlier Spatial test. That control matters when deciding how much credit to give a visual baseline. [Appendix A](https://arxiv.org/pdf/2612.30279v1#page=15) · [Table 14](https://arxiv.org/pdf/2612.30279v1#page=28)

### Could anyone see the mistake?

Four independent raters evaluated 71 instances with four clips each. Two raters per clip saw the judges’ eight 256-pixel frames and answered on a four-point scale. The authors averaged their ratings for ranking and also counted how often both called a near-miss a failure. [Appendix I](https://arxiv.org/pdf/2612.30279v1#page=40) · [Table 29](https://arxiv.org/pdf/2612.30279v1#page=41)

| Same simulated clips | Human near AUROC | Mean of qualifying local judges | Both raters rejected the near-miss |
| --- | ---: | ---: | ---: |
| Object · 25 instances | 0.99 | 0.64 | 96% |
| Goal · 21 instances | 0.98 | 0.66 | 71% |
| Spatial · 25 instances | 0.85 | 0.66 | 16% |

On Spatial the raters could give a slightly off-center bowl a lower score while still accepting the placement. Both accepted 17 of 25 near-misses. On Object they jointly accepted none of 25. The Object result gives stronger evidence that the frames contain a clue the judges missed. With only four raters, intervals based on resampling instances leave uncertainty about how another group would respond. [Table 29 and checks](https://arxiv.org/pdf/2612.30279v1#page=41)

Return to the butter that still landed inside. A drop from the original score would penalize a placement that met the goal. With corrected labels the authors find significant penalties in 8 of 13 qualifying open VLM and suite combinations, all on Spatial and Goal, and only 1 of 18 API combinations. A judge uncertain about the cutoff might also prefer a centered success. Matching failures within each task for similar object shifts in pixels reduces the mean gross-minus-near AUROC gap from 0.194 to 0.079 on Spatial, 0.198 to 0.137 on Object and 0.112 to 0.025 on Goal. The last interval spans zero. Visibility explains part of the difficulty, and these tests leave room for judges to use evidence of completion too. [§6](https://arxiv.org/pdf/2612.30279v1#page=8) · [Table 33](https://arxiv.org/pdf/2612.30279v1#page=43)

### What changes with the task or the policy?

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="en" %}

In the original 14-task comparison the mean near AUROC for placing cream cheese was 0.893 with a bowl and 0.456 with a basket. The tasks belong to different suites, so the destination changes alongside the scene. In the expanded comparison across 27 tasks with enough near-misses, task identity accounts for 43% of the variance and judge identity for 4%. Within Spatial alone the ratio of task to judge variance is 0.9. Pooling suites can hide the fact that an effective judge on one suite struggles on another. [§6.1](https://arxiv.org/pdf/2612.30279v1#page=9) · [Fig. 6](https://arxiv.org/pdf/2612.30279v1#page=35)

| Setting | How failures arise | What holds up |
| --- | --- | --- |
| LIBERO-Long simulation, two-part goals | End replay after placing the mug in the microwave, before closing the door. | Only 31 of 93 instances could be replayed. On the 18 usable for this test, just 3 of 6 qualifying judges retained a positive gap under corrected labels. [Appendix J](https://arxiv.org/pdf/2612.30279v1#page=43) |
| OpenVLA-7B in LIBERO-Long, 360 runs | Align the policy’s own attempts with demonstrations to estimate progress. Of 134 failures, 25 counted as near and 63 as gross. The other 46 fell outside these groups. | Within triples matched by task and success count, the mean gain over random choice was 24.9 points against gross failures and 13.0 against near-misses. Six tasks supplied usable near failures. Only 2 of 8 judges showed an individually significant loss. [§4](https://arxiv.org/pdf/2612.30279v1#page=7) · [Appendix J](https://arxiv.org/pdf/2612.30279v1#page=43) |
| Meta-World simulation, five placement tasks | Perturb scripted expert attempts. The pool has 485 trajectories including 146 near-misses. | The two encoders lost 0.13–0.18 AUROC. Qwen2.5-VL-7B and GPT-5.5 under two prompts scored only 0.51–0.57 even against gross failures. [§4](https://arxiv.org/pdf/2612.30279v1#page=7) |

The authors also fine-tune Qwen2.5-VL-7B with LoRA, learning small weight updates from either binary outcomes or labels that encode the boundary multiple. In the three-seed check, training uses the original labels and evaluation uses the corrected ones. With Object entirely held out, binary training raises near AUROC by 0.174 on new tasks from familiar suites and 0.106 on Object. With Goal held out, the gains are +0.286 on familiar suites and −0.054 on Goal. Calibrated labels yield −0.047 on unseen Goal. The choice of held-out suite changes even the sign of transfer. [§6.2](https://arxiv.org/pdf/2612.30279v1#page=9) · [Appendix J](https://arxiv.org/pdf/2612.30279v1#page=43) · [Table 36](https://arxiv.org/pdf/2612.30279v1#page=44)

## Further Analysis

For a placement judge I would keep the displaced successes alongside the two failure groups. They reveal what the judge rewards when both attempts satisfy the task.

**Limitation (authors).** Both simulators use MuJoCo, and selecting from recorded attempts leaves open what a policy would learn from the scores. [§8](https://arxiv.org/pdf/2612.30279v1#page=10)

**Proposed check.** On a physical basket task, use an independent view to label where the package settles after release, then compare the same judge’s best-of-3 accuracy from a fixed camera and a wrist camera on the same triples.

### Related Papers

- [How TouchMeter uses reward scores to steer a policy on the LIBERO butter task](/paper/p/2612.17163/)
- [How APE turns progress into training weights for a physical basket task](/paper/p/2612.13848/)
- [How TwinTrial checks each generated outcome against its paired robot trial](/paper/p/2612.26425/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 물건을 떨어뜨린 장면을 잘 걸러내는 reward model도 바구니에 잘 들어간 물건과 테두리에 걸친 물건 중 후자를 고를 수 있다.
- **기여.** 시뮬레이션에서 성공에 가까운 실패를 만들어 판정기 13개가 성공한 시도에 더 높은 점수를 주는지 평가했다.
- **Novelty.** 시연별로 팔의 위치 명령을 얼마나 바꾸면 처음 실패하는지 찾는다. 명령을 바꿔도 여전히 성공한 시도는 대조군으로 남긴다.
- **검증.** LIBERO-Object에서 Qwen2.5-VL-7B가 후보 세 개 중 성공을 고른 비율은 명백한 실패를 섞었을 때 84.4%, near-miss를 섞었을 때 33.6%였다. 가중치를 고정한 DINOv2는 각각 93.5%, 76.0%였다.
- **한계.** 모든 영상은 시뮬레이션에서 만들었다. LIBERO-Spatial에서는 같은 화면을 본 사람도 중심 정렬 기준을 어긴 장면을 성공으로 받아들이는 일이 잦았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 바구니 테두리에 버터가 걸린 순간

버터를 바구니에 넣는 시연 중 하나만 남긴다고 해 보자. 위 그림의 세 번째 장면에서 gripper는 바구니 위에서 벌어졌지만, 버터 포장의 한쪽 끝이 앞쪽 테두리에 걸려 있다. 이 장면을 본 평가자 네 명은 모두 실패라고 답했다. 로봇의 시도마다 점수를 매기는 **reward model**이 테두리에 걸친 장면에도 최고점을 준다면 어떻게 될까? 바구니 안에 제대로 넣은 장면에 만점을 줘도 두 시도 중 어느 쪽을 남겨야 할지 점수만으로 결정할 수 없다. [Fig. 1](https://arxiv.org/pdf/2612.30279v1#page=2) · [저자들이 공개한 시연](https://nearmiss-eval.github.io/)

저자들은 LIBERO-Object의 시연 하나에서 두 결말을 만든다. 저장해 둔 MuJoCo state를 복원하고 시뮬레이션 속 로봇 팔과 gripper의 명령을 재생한다. Episode의 중간 시점부터 정규화된 위치 명령에 +x 방향으로 값을 더한다. 처음에는 0이고 마지막 step에서 지정한 값에 도달하도록 선형으로 늘린다. 버터가 어디에 떨어지는지는 물리 시뮬레이션의 결과로 정해진다. LIBERO는 그 상태가 과제별 성공 조건인 **predicate**를 만족하는지 확인한다. 가령 LIBERO-Spatial에서 그릇을 접시 위에 놓을 때는 그릇이 접시에 닿아 있고 그 위에 있으면서 두 물체의 중심 간 거리가 3 cm 이내여야 한다. 바구니에는 별도의 조건을 쓴다. [§3](https://arxiv.org/pdf/2612.30279v1#page=4)

위치 명령을 얼마나 바꿔야 아슬아슬하게 실패할까? 저자들은 명령 단위로 0.05에서 1.2까지를 탐색한다. 최댓값에서도 성공하는 시연은 제외한다. 나머지 시연에서는 구간의 중간값을 적용해 보고, 처음 실패하는 지점 쪽으로 구간을 좁힌다. 여섯 번 반복하면 구간 폭이 약 0.018이 된다. 이때까지 확인한 실패 중 가장 작은 명령 변화량을 해당 시연의 경계값 **b**로 삼는다. 이제 0.25배부터 4배까지 아홉 가지 배수로 시연을 다시 실행한다. 명령을 더 크게 바꿨는데 다시 성공하는 경우도 있어 매번 시뮬레이터가 결과를 새로 판정한다. [식 1–2](https://arxiv.org/pdf/2612.30279v1#page=4) · [Table 30](https://arxiv.org/pdf/2612.30279v1#page=42)

원래 시연에서는 버터가 바구니 중심에서 1.8 cm 떨어진 곳에 놓인다. 0.75b에서는 2.7 cm까지 벗어났지만 여전히 성공이다. 이 두 번째 성공을 남겨 두면 버터의 위치만 조금 바뀌어도 점수가 달라지는지 확인할 수 있다. 1.15b에서는 버터가 중심에서 6.5 cm 떨어진 테두리에 걸려 실패한다. 이처럼 명령 변화량이 1.35b 이하인데 실패한 경우를 **near-miss**로 묶는다. 4b에서는 버터가 21.0 cm나 벗어난다. 이 시도는 2.5b 이상에서 실패한 **gross failure**에 들어간다. 1.7b에서 실패하면 두 집단 사이에 놓여 어느 쪽에도 들어가지 않는다. 배수가 가리키는 값은 팔에 준 명령의 변화량이다. 같은 1.15b를 적용해도 물체가 목표에서 얼마나 멀리 떨어질지는 시연마다 달라진다. [Fig. 1](https://arxiv.org/pdf/2612.30279v1#page=2) · [§3, Fig. 2](https://arxiv.org/pdf/2612.30279v1#page=4)

{% assign search_plot = page.figures[1] %}{% include paper-figure.html figure=search_plot lang="ko" %}

### 물건이 목표를 잠깐 통과했다면

처음 제출한 분석에서는 단 한 step이라도 성공 조건을 만족하면 성공으로 셌다. 물건이 목표 영역을 통과한 뒤 바깥에 떨어져도 성공할 수 있었다. 수정한 분석에서는 마지막 step과 그 뒤 25 step 동안 기다린 시점에 각각 판정한다. 다시 실행한 결과가 저장해 둔 시도와 같고 두 판정이 일치할 때 이 값을 쓴다. 재현 여부를 따로 확인하는 이유가 있다. Spatial과 Goal에서는 환경을 초기화할 때 고정물 위치가 최대 2.6 cm 바뀔 수 있다. Object에서는 작은 수치 차이로도 균형을 간신히 잡고 있던 물건이 넘어질 수 있다. [부록 H](https://arxiv.org/pdf/2612.30279v1#page=39)

재현되지 않는 시도에 대해서는 Spatial과 Object에서 기록해 둔 최종 거리를 쓸 수 있다. 기준은 각각 3 cm와 8 cm다. 여기서 8 cm는 재현에 실패한 경우에 쓰는 보조 기준이다. 이를 Fig. 1의 버터에 일괄 적용하면 6.5 cm에서 테두리에 걸린 시도도 성공으로 분류해 그림 속 판정과 어긋난다. Object에서 다시 실행해 원래 결과가 나온 비율은 87%였다. 판정을 수정하면서 성공 세 건이 실패로 바뀌었고, 87건은 라벨을 붙이지 못했다. 시연이 끝날 때까지도 물건이 낙하 중인 사례가 많았다. 경계값 b를 찾을 때는 이전 기준을 썼기 때문에 성공 판정을 고치면 경계와의 거리도 달라질 수 있다. 장면을 고정하고 명령 변화량을 더 촘촘하게 훑었을 때 기존 near-miss가 같은 구간에 남은 비율은 Object에서 97%, Goal에서 51%였다. [부록 H](https://arxiv.org/pdf/2612.30279v1#page=39) · [Tables 30–31](https://arxiv.org/pdf/2612.30279v1#page=42)

### 한 번의 오판이 세 가지 조합에 미치는 영향

판정기는 영상을 한 편씩 채점한다. 이진 판정을 요청하는 vision-language model(VLM)의 prompt에는 과제 지시문과 시간 순서대로 뽑은 여덟 frame이 들어간다. Gripper가 물체를 놓았고 물체가 목표 영역 안에 안정적으로 자리 잡았는지 묻는다. 시뮬레이터가 확인한 접촉과 위치는 정답을 정하는 데 쓴다. VLM에는 촉각 신호를 주지 않는다. 가중치가 공개된 모델은 정해진 문구 다음에 올 수 있는 답변 token별 확률을 읽는다. 첫 영상을 넣었을 때 허용한 token들의 확률을 모두 더해도 20%가 안 되면 채점을 중단한다. 숫자로 답하는 모델에서 Yes와 No에 남은 작은 확률만 정규화하면 근거가 빈약한데도 한 답을 확신하는 것처럼 보일 수 있다. API 모델은 반환한 텍스트에서 답을 읽는다. [§3](https://arxiv.org/pdf/2612.30279v1#page=5) · [Table 13](https://arxiv.org/pdf/2612.30279v1#page=27) · [부록 K](https://arxiv.org/pdf/2612.30279v1#page=44)

세 후보 중 가장 높은 점수를 받은 하나를 남기는 방식을 **best-of-3**라고 한다. 필자는 저자들이 공개한 GPT-5.5 이진 판정 파일에서 두 사례를 골라 선택 확률을 계산했다. 이 예시는 공개 파일에 들어 있는 원래 라벨을 쓴다. 아래 전체 결과는 수정한 라벨을 기준으로 한다. 알파벳 수프를 넣는 시연 `t0_demo_1`에서 원래 명령대로 실행한 성공 영상은 1점을 받았다. 1.0b, 1.15b, 1.35b에서 실패한 세 영상은 차례로 1점, 0점, 0점이다. 크게 벗어난 2.5b와 4b의 실패 영상은 모두 0점이다. 0.75b에서는 명령을 바꾸고도 성공해서 별도의 대조군으로 남는다. [공개된 영상별 점수](https://raw.githubusercontent.com/Keviny2007/nearmiss/89eef11f3bec3c8bd2eecb58e3376ec83059cd51/results/api_anchors/scores_gpt_55_binary__libero_object.json)

원래 성공 영상은 고정하고 near-miss 세 개 중 둘을 뽑는 조합을 모두 만든다. 세 조합 중 두 조합에는 1.0b에서 실패한 영상이 들어가 성공 영상과 공동 1위가 된다. 동점인 두 조합에서 성공을 고를 확률은 각각 1/2이고, 0점 두 개를 만난 조합에서는 1이다. 이 시연에서 성공을 고를 확률은 (½ + ½ + 1) / 3 = 2/3이다. Gross failure 두 개를 섞으면 성공이 단독 1위다. 크림치즈를 넣는 시연 `t1_demo_0`에서 같은 판정기는 성공 영상과 near-miss 세 개 모두에 1점을 줬다. 어느 두 실패를 고르든 세 후보가 모두 동점이어서 정답을 고를 확률은 1/3이다. 이때도 gross failure 두 개는 모두 0점이다. 공개된 선택 코드에서는 1.0b부터 1.35b까지의 실패를 near-miss로 뽑는다. 시연마다 조합별 결과를 먼저 평균하고, 양쪽 실패 집단에서 조합을 만들 수 있는 시연들의 평균을 구한다. 불확실성을 추정할 때도 양쪽에 같은 시연이 들어가도록 짝지어 다시 뽑는다. [§5](https://arxiv.org/pdf/2612.30279v1#page=7) · [부록 G](https://arxiv.org/pdf/2612.30279v1#page=34) · [선택 확률 계산 코드](https://github.com/Keviny2007/nearmiss/blob/89eef11f3bec3c8bd2eecb58e3376ec83059cd51/scripts/analyze/selection_regime.py#L60-L128)

## 평가 결과

### 정확도가 31.6%p 떨어졌는데 왜 이득의 61%를 잃었을까?

논문이 소개하는 시뮬레이션 rollout은 LIBERO 네 묶음과 policy 실행, Meta-World를 합해 6,637개다. 판정기마다 실제로 본 영상의 범위가 다르다. 이후 과제를 추가하고 라벨을 고친 분석에는 Spatial 171개, Object 109개, Goal 101개의 시연 사례가 남았다. 한 시연에서 여러 rollout이 나온다. 저자들은 과제 묶음별로 gross failure에 대한 AUROC가 0.55 이상인 판정기만 주요 비교에 넣었다. **AUROC**는 원래 성공 영상이 실패 영상보다 높은 점수를 받을 확률로, 동점이면 절반을 인정한다. 무작위 수준은 0.5다. 명령 변화량에 따라 AUROC가 감소하지 않도록 곡선을 맞춘 뒤 처음 0.75에 도달하는 배수를 **resolution**이라고 정의했다. 이 값이 작을수록 성공 경계에 가까운 실패까지 구별한다. [§3, 식 3–4](https://arxiv.org/pdf/2612.30279v1#page=5) · [부록 H](https://arxiv.org/pdf/2612.30279v1#page=39)

아래 표는 LIBERO-Object 열 과제 전체에 수정한 라벨을 적용한 두 평가를 합친 것이다. 앞에서 센 시연 수는 조합을 만들기 전의 수치다. 원문 Table 2에 최종 후보 조합 수는 따로 나오지 않는다. 화살표 왼쪽은 gross failure, 오른쪽은 near-miss다. AUROC에서는 성공 영상이 실패 하나보다 높은 점수를 받으면 된다. Best-of-3에서는 같은 조합에 들어간 실패 둘을 한꺼번에 이겨야 한다. [Table 2](https://arxiv.org/pdf/2612.30279v1#page=7) · [Table 28](https://arxiv.org/pdf/2612.30279v1#page=40)

| LIBERO-Object 시뮬레이션 영상 판정기 | AUROC | Best-of-3 정확도 | 유지한 이득 |
| --- | ---: | ---: | ---: |
| Qwen2.5-VL-7B | 0.761 → 0.506 | 84.4% → 33.6% | 1% |
| Qwen3-VL-8B | 0.834 → 0.599 | 83.3% → 45.2% | 24% |
| TOPReward | 0.811 → 0.563 | 83.9% → 40.3% | 14% |
| RoboReward-8B, 배포 당시 prompt | 0.787 → 0.624 | 81.7% → 49.5% | 33% |
| RoboReward-8B, 이 논문의 prompt | 0.838 → 0.691 | 82.8% → 58.4% | 51% |
| DINOv2, 목표 이미지 | 0.955 → 0.799 | 93.5% → 76.0% | 71% |
| SigLIP, 목표 이미지 | 0.944 → 0.805 | 88.2% → 73.5% | 73% |

판정기 일곱 개의 평균 정확도는 gross failure를 섞으면 85.4%, near-miss를 섞으면 53.8%다. 정확도 차이는 31.6%p다. 두 경우 모두 무작위로 고르면 정답일 확률이 1/3이므로, 무작위 선택 대비 이득은 약 52.1%p에서 20.5%p로 줄어든다. 뒤의 이득을 앞의 이득으로 나누면 39%가 남는다. 이렇게 계산한 값이 **무작위 선택 대비 이득의 61%를 잃었다**는 뜻이다. 저자들은 두 평균에서 이 비율을 구했다. 같은 방식으로 계산하면 Spatial에서는 46%, Goal에서는 30%를 잃었다. API 모델은 따로 집계했다. 모델 세 개와 prompt 두 종류, 과제 묶음 세 개를 조합한 18개 조건 모두 gross AUROC에서 near AUROC를 뺀 값의 신뢰구간이 0보다 높았다. [Table 1, 식 5](https://arxiv.org/pdf/2612.30279v1#page=7) · [Tables 27–28](https://arxiv.org/pdf/2612.30279v1#page=39)

Qwen2.5-VL-7B와 TOPReward의 best-of-3 정확도 차이는 0.5%p에서 6.7%p로 벌어졌다. 여기서 가장 좋은 성적을 낸 두 판정기는 입력부터 다르다. DINOv2와 SigLIP은 마지막 frame과 같은 과제를 성공한 다른 시연의 목표 이미지를 각각 embedding으로 바꾼 뒤 거리가 가까운 후보를 선호한다. 목표 이미지를 고를 때는 평가 중인 시연에서 나온 영상을 전부 제외해야 했다. 초기 Spatial 실험에서 실패 영상이 자신의 원래 성공 장면을 참조할 수 있었을 때 DINOv2의 near AUROC는 0.697이었다. 그 경로를 막자 0.666이 됐다. 이미지로만 판단하는 baseline에 어떤 정답 단서가 들어가는지도 이 비교의 일부다. [부록 A](https://arxiv.org/pdf/2612.30279v1#page=15) · [Table 14](https://arxiv.org/pdf/2612.30279v1#page=28)

### 사람 눈에는 실패가 보였을까?

평가자 네 명이 시연 71개에서 각 네 편씩 만든 영상을 채점했다. 영상 하나당 두 명은 판정기가 본 것과 같은 256픽셀 frame 여덟 장을 보고 4점 척도로 답했다. 저자들은 두 사람의 평균 점수로 순위를 구하고, 두 사람 모두 near-miss를 실패라고 판정한 비율도 따로 셌다. [부록 I](https://arxiv.org/pdf/2612.30279v1#page=40) · [Table 29](https://arxiv.org/pdf/2612.30279v1#page=41)

| 같은 시뮬레이션 영상 | 사람의 near AUROC | 기준을 통과한 로컬 판정기 평균 | 두 사람 모두 실패로 판정 |
| --- | ---: | ---: | ---: |
| Object · 25개 시연 | 0.99 | 0.64 | 96% |
| Goal · 21개 시연 | 0.98 | 0.66 | 71% |
| Spatial · 25개 시연 | 0.85 | 0.66 | 16% |

Spatial에서는 중심을 약간 벗어난 그릇에 더 낮은 점수를 줘도 그릇을 놓는 일 자체는 성공했다고 볼 수 있다. 두 평가자가 모두 성공으로 받아들인 near-miss는 Spatial에서 25개 중 17개, Object에서 25개 중 0개였다. 사람이 볼 수 있는 단서를 판정기가 놓쳤다는 해석은 Object에서 더 설득력이 있다. 참여자는 네 명뿐이고 신뢰구간을 구할 때는 시연만 다시 뽑았다. 다른 사람들이 평가했을 때 생길 차이는 이 구간으로 파악하기 어렵다. [Table 29와 추가 점검](https://arxiv.org/pdf/2612.30279v1#page=41)

버터가 조금 옆으로 밀려도 바구니에 들어간 경우로 돌아가 보자. 이때 원래 성공 영상보다 점수가 낮다면 목표를 달성한 시도에도 감점이 생긴다. 라벨을 수정한 뒤 공개 가중치 VLM과 과제 묶음의 조합 13개 중 8개에서 유의한 감점이 나타났다. 모두 Spatial과 Goal에서 나왔다. API 모델은 18개 조합 중 1개뿐이었다. 허용 범위를 정확히 모르는 판정기도 중심에 더 가까운 성공을 선호할 수 있다. 과제 안에서 물체가 화면상 비슷한 픽셀 수만큼 이동한 실패끼리 맞추자 두 집단의 평균 AUROC 차이가 Spatial에서 0.194에서 0.079로, Object에서 0.198에서 0.137로, Goal에서 0.112에서 0.025로 줄었다. 마지막 값의 신뢰구간은 0을 포함한다. 실패가 화면에 얼마나 뚜렷하게 보이는지가 난도의 일부를 설명한다. 판정기가 과제 완수 여부도 함께 고려할 가능성은 남아 있다. [§6](https://arxiv.org/pdf/2612.30279v1#page=8) · [Table 33](https://arxiv.org/pdf/2612.30279v1#page=43)

### 과제나 policy가 바뀌어도 같은 결과가 나올까?

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="ko" %}

최초 14개 과제 비교에서 크림치즈를 그릇에 넣을 때의 평균 near AUROC는 0.893, 바구니에 넣을 때는 0.456이었다. 두 과제는 서로 다른 묶음에 속해 목적지와 함께 장면도 바뀐다. Near-miss가 충분한 27개 과제로 넓히고 라벨을 고쳐 분석하자 near AUROC의 분산 중 43%를 과제 차이가, 4%를 판정기 차이가 설명했다. Spatial 안에서만 보면 과제에 따른 분산은 판정기에 따른 분산의 0.9배다. 묶음 전체를 평균하면 한 묶음에서 잘하던 판정기가 다른 묶음에서는 약해지는 현상이 가려질 수 있다. [§6.1](https://arxiv.org/pdf/2612.30279v1#page=9) · [Fig. 6](https://arxiv.org/pdf/2612.30279v1#page=35)

| 환경 | 실패를 얻은 방법 | 확인한 범위 |
| --- | --- | --- |
| LIBERO-Long 시뮬레이션, 두 단계 목표 | 머그잔을 전자레인지에 넣고 문을 닫기 전에 시연을 멈춘다. | 93개 시연 중 31개만 재생할 수 있었다. 이 검사에 쓸 수 있는 18개에 수정한 라벨을 적용하자 기준을 통과한 판정기 6개 중 3개만 gross AUROC가 near AUROC보다 높았다. [부록 J](https://arxiv.org/pdf/2612.30279v1#page=43) |
| LIBERO-Long에서 OpenVLA-7B 시뮬레이션 360회 | Policy가 직접 실행한 궤적을 시연과 맞춰 진척도를 추정했다. 실패 134건 중 25건이 near, 63건이 gross였다. 나머지 46건은 두 집단에서 빠졌다. | 과제와 성공 개수를 맞춘 세 후보 조합에서 무작위 선택 대비 평균 이득은 gross에서 24.9%p, near에서 13.0%p였다. Near-miss를 쓸 수 있는 과제는 여섯 개였고 개별 판정기 중 유의한 감소를 보인 것은 8개 중 2개였다. [§4](https://arxiv.org/pdf/2612.30279v1#page=7) · [부록 J](https://arxiv.org/pdf/2612.30279v1#page=43) |
| Meta-World 시뮬레이션, 물체 놓기 다섯 과제 | 스크립트로 작성한 전문가 policy의 시도에 변화를 줬다. 궤적 485개 중 146개가 near-miss였다. | 두 encoder의 AUROC는 0.13–0.18 낮아졌다. Qwen2.5-VL-7B와 GPT-5.5의 두 prompt는 gross failure에서도 0.51–0.57에 그쳤다. [§4](https://arxiv.org/pdf/2612.30279v1#page=7) |

저자들은 Qwen2.5-VL-7B에 작은 가중치 변화량을 학습하는 LoRA를 적용했다. 성공과 실패만 알려 주는 이진 라벨과 경계값의 몇 배에서 나온 시도인지 반영하는 라벨을 각각 썼다. 세 seed로 진행한 추가 점검에서는 원래 라벨로 학습하고 수정한 라벨로 평가했다. Object 전체를 빼고 이진 라벨로 학습하면 학습에 포함된 묶음 안에서 처음 보는 과제의 near AUROC가 평균 0.174 올랐다. 처음 보는 Object에서도 0.106 올랐다. 반면 Goal 전체를 빼면 익숙한 묶음의 새 과제에서는 0.286 올랐지만 Goal에서는 0.054 떨어졌다. 경계 배수를 반영해도 처음 보는 Goal에서는 0.047 떨어졌다. 어느 묶음을 학습에서 제외하느냐에 따라 다른 과제로의 전이 효과가 방향까지 바뀌었다. [§6.2](https://arxiv.org/pdf/2612.30279v1#page=9) · [부록 J](https://arxiv.org/pdf/2612.30279v1#page=43) · [Table 36](https://arxiv.org/pdf/2612.30279v1#page=44)

## 추가 분석

필자가 물체 놓기 판정기를 평가한다면 두 실패 집단과 함께 위치가 조금 달라진 성공 영상도 남겨 두겠다. 두 시도 모두 목표를 달성했을 때 판정기가 어디에 더 높은 점수를 주는지 드러나기 때문이다.

**한계(저자).** 두 시뮬레이터 모두 MuJoCo를 썼고, 이미 기록한 시도 중 하나를 고르는 실험만으로는 그 점수로 학습한 policy가 어떤 행동을 익힐지 알기 어렵다. [§8](https://arxiv.org/pdf/2612.30279v1#page=10)

**확인 제안.** 실물 바구니에 물건을 넣고 손을 뗀 뒤 어디에 멈추는지 별도 시점에서 판정한 다음, 같은 후보 조합과 같은 판정기를 두고 고정 카메라와 손목 카메라의 best-of-3 정확도를 비교해 볼 수 있다.

### 관련 논문

- [TouchMeter가 LIBERO에서 버터를 담는 policy의 행동을 reward로 조절한 방법](/paper/p/2612.17163/)
- [APE가 실물 바구니 과제의 진척도를 policy 학습 가중치로 바꾸는 과정](/paper/p/2612.13848/)
- [TwinTrial이 생성 영상의 판정을 실물 로봇의 각 시도와 짝지어 검증한 방법](/paper/p/2612.26425/)
