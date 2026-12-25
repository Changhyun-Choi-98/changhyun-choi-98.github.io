---
layout: paper-brief
nav_exclude: true
section: paper
title: "WSP4VLA: Cross-Task Generalization in Weight Space Programming for Vision-Language-Action Models"
description: "WSP4VLA reuses one LLM-written weight-editing program on 12 LIBERO tasks. With the camera rotated, a copied update left SmolVLA at 58.0%. Rerunning the program reached 77.7%."
paper_id: arxiv:2612.41035
permalink: /paper/p/2612.41035/
comment_id: paper-2612.41035
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Hankyeol Kim", "Jinwoo Park", "Woojun Lee", "Jaeik Park", "Pilsung Kang"]
affiliations: ["Seoul National University"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41035v1
aliases: ["WSP4VLA", "Weight Space Programming for VLA", "WSP"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41035v1
  - label: Project
    url: https://dsba-lab.github.io/WSP4VLA/
  - label: Code and trial outcomes
    url: https://github.com/DSBA-Lab/WSP4VLA/tree/d3696207de5e49d9a8e63f15f443beb96e433306
summary: "A weight update that an LLM-written program computed on three LIBERO tasks left SmolVLA at 58.0% on twelve other tasks under camera rotation, against 59.6% unedited, while rerunning the program on each task’s own image pairs reached 77.7%. One update pooled over 32 LIBERO-90 tasks restored 21 of 32 X-VLA successes lost to blur on 16 further tasks and kept all 32 successes on clean images."
summary_ko: "LLM이 작성한 프로그램으로 LIBERO 과제 세 개에서 계산한 weight update를 다른 과제 12개에 그대로 쓰면 카메라가 회전했을 때 SmolVLA의 success rate는 58.0%로 편집 전 59.6%에 못 미쳤고, 같은 프로그램을 각 과제의 영상 쌍으로 다시 실행하면 77.7%가 됐다. LIBERO-90 과제 32개의 영상을 모아 계산한 update 하나는 영상을 내지 않은 과제 16개에서 blur로 잃은 X-VLA의 성공 32건 중 21건을 되찾고 clean 영상의 성공 32건을 모두 지켰다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.empirical-analysis, contribution.method, artifact.evaluation-protocol, family.vla, family.llm, transfer.cross-task-transfer, goal.robustness, goal.generalization, goal.sample-efficiency]
featured_tags: [transfer.cross-task-transfer, family.vla, robust.visual-shift, bench.libero, bench.meta-world]
conditions:
  - label: "Editing program · written by GPT-6.3-Astra on three LIBERO development tasks · 158 image pairs, gradient training prohibited"
    source: "§3.1, Appendix C"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, lineage.foundation-vla, agent.code-generation, agent.tool-use, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, dataunit.image-pair, alignment.paired, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, bench.libero, task.pick-and-place]
  - label: "SmolVLA · task-specific edits on 12 LIBERO tasks · scene camera rotated ±20° and ±35° · 960 rotated and 240 clean trials"
    source: "§§4.1, 5.1, Tables 2, 9 and 11"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, transfer.domain-adaptation, dataunit.image-pair, alignment.paired, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, bench.libero, modality.language, robust.visual-shift, probe.input-perturbation, inference.stochastic, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, exposure.held-out, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "SmolVLA · copied updates on the same 960 rotated trials · source edit from three other tasks and angle-matched transfer within suites"
    source: "§5.1, Tables 2 and 9"
    tags: [methodrole.baseline, transfer.cross-task-transfer, probe.matched-baseline, auditoutcome.negative-result, evalenv.simulation, bench.libero, robust.visual-shift, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "SmolVLA · modified penalties on the same rotation pairs · protection weight 1 and a trace-based ridge coefficient"
    source: "§5.1, Tables 2 and 9"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, auditoutcome.sensitivity, evalenv.simulation, bench.libero, robust.visual-shift, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "SmolVLA · pairing controls on the 767 rotation pairs · shuffled, mean-reference and matched targets · 144 rotated and 36 clean trials"
    source: "Appendix A.1–A.3, Fig. 5, Tables 6 and 9"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, bench.libero, robust.visual-shift, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "X-VLA · 32 task-specific edits or one joint edit from the same 256 blurred pairs · 32 LIBERO-90 tasks, 64 trials"
    source: "§§3.3, 5.2, Tables 3, 7 and 9"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, transfer.domain-adaptation, ablation.data-matched, dataunit.image-pair, alignment.paired, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, bench.libero, task.pick-and-place, modality.language, robust.visual-shift, probe.input-perturbation, inference.stochastic, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, exposure.held-out, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "SmolVLA · 32 task-specific edits or one joint edit from the same 250 shadow and occlusion pairs · 16 Meta-World tasks, 96 trials"
    source: "§5.2, Appendix A.4, Tables 3, 7 and 9"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, ablation.data-matched, auditoutcome.performance-gap, dataunit.image-pair, alignment.paired, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, bench.meta-world, object.occlusion, robust.visual-shift, probe.input-perturbation, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, exposure.held-out, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "One joint edit per known change on tasks outside the calibration set · X-VLA and SmolVLA on 16 LIBERO-90 tasks, 32 trials per change"
    source: "§5.3, Fig. 2, Tables 4 and 10"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, transfer.cross-task-transfer, split.task-split, exposure.held-out, evalenv.simulation, bench.libero, task.pick-and-place, modality.language, robust.visual-shift, probe.input-perturbation, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "One joint edit per known change on tasks outside the calibration set · SmolVLA on 26 Meta-World tasks, 52 trials per change"
    source: "§§5.3–5.4, Tables 4 and 10"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, adapt.frozen-backbone, transfer.cross-task-transfer, split.task-split, exposure.held-out, evalenv.simulation, bench.meta-world, object.occlusion, robust.visual-shift, probe.input-perturbation, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "Edit without the protection term · same pairs and ridge penalty · eight transfer settings"
    source: "§5.4, Fig. 3, Tables 4 and 10"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, auditoutcome.ranking-reversal, evalenv.simulation, bench.libero, bench.meta-world, robust.visual-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Image correction before the original policy · spatial filter for blur, displacement and intensity fit for other changes"
    source: "§5.4, Appendix D, Fig. 3, Table 4"
    tags: [methodrole.baseline, probe.matched-baseline, evalenv.simulation, bench.libero, bench.meta-world, robust.visual-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "One shared edit or one edit per change from eight source tasks · X-VLA on 32 LIBERO-90 tasks, SmolVLA on 16 Meta-World tasks"
    source: "§5.5, Fig. 4, Tables 5, 8 and 9"
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.post-training, trainstage.training-free, transfer.cross-task-transfer, split.task-split, exposure.held-out, evalenv.simulation, bench.libero, bench.meta-world, object.occlusion, robust.visual-shift, probe.input-perturbation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, metric.success-rate, metric.recovery-rate]
  - label: "Public release · solver, benchmark guide with task splits and seeds, per-trial outcomes behind Tables 2–10"
    source: "Authors’ repository at commit d369620 · README, benchmarks/README.md, results/README.md"
    tags: [release.open-code, release.evaluation-code, repro.evaluation-script, repro.per-trial-results, repro.seeds, repro.environment-spec, repro.versioned-split, access.public-download, evalenv.simulation, sim.mujoco, envframework.robosuite]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.41035/images/wsp4vla-fig1-program-and-update.png
    alt:
      en: "An LLM writes a program that computes a weight update for a VLA, with separate updates for two book tasks, one joint update and its transfer to a third task."
      ko: "LLM이 작성한 프로그램이 VLA의 weight update를 계산하는 흐름과 책 과제 두 개의 개별 update, 하나로 합친 joint update, 세 번째 과제로의 전이."
    caption:
      en: "Follow the arrows in (b) and (c). Images from tasks A and B go through one run of the program and become a single update. The purple arrow carries it unchanged to task C, which supplied no calibration images."
      ko: "(b)와 (c)의 화살표를 따라가면 과제 A와 B의 영상이 프로그램 실행 한 번으로 update 하나가 된다. 보라색 화살표는 그 update가 calibration 영상을 내지 않은 과제 C에 그대로 적용됨을 나타낸다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.41035v1#page=2
  - image: /paper/p/2612.41035/images/wsp4vla-fig2-projection-edit.png
    alt:
      en: "Clean and changed views of the same scenes, the pooled fit of the projection W from a clean and a blurred image, and four trials of the book task with their outcomes."
      ko: "같은 장면의 clean 영상과 변형 영상 예시, clean·blur 영상 쌍으로 projection W를 고치는 과정, 책 과제의 trial 네 번과 그 결과."
    caption:
      en: "In (b), the upper branch asks for zero change on the clean image and the lower branch asks the blurred output Z to move toward the clean output Y. In (c), read the four outcomes as a grid of two policies by two inputs."
      ko: "(b)의 위쪽 가지는 clean 영상에서 출력이 변하지 않게 하고, 아래쪽 가지는 blur 영상의 출력 Z를 clean 출력 Y 쪽으로 옮긴다. (c)의 네 결과는 policy 둘과 입력 둘의 조합으로 읽는다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.41035v1#page=4
  - image: /paper/p/2612.41035/images/wsp4vla-fig3-both-conditions.png
    alt:
      en: "Bar charts of X-VLA success counts over 32 initial states under translation and blur for the original policy, the protected edit, the unprotected edit and image correction."
      ko: "translation과 blur에서 X-VLA의 시작 상태 32개에 대한 원래 policy, protected edit, unprotected edit, 영상 보정의 성공 수 막대 그래프."
    caption:
      en: "Compare each left bar with the bar to its right. Under translation the unprotected edit drops from 29 to 9 once success on the clean image from the same start is also required, while the protected edit stays at 15."
      ko: "방법마다 왼쪽 막대와 오른쪽 막대를 비교한다. translation에서 unprotected edit은 같은 시작 상태의 clean 영상 성공까지 요구하면 29에서 9로 줄고 protected edit은 15를 유지한다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.41035v1#page=10
  - image: /paper/p/2612.41035/images/wsp4vla-fig5-calibration-targets.png
    alt:
      en: "Three states of a LIBERO trajectory seen from the original and a rotated camera, with the targets each rotated frame receives under four assignments."
      ko: "LIBERO trajectory의 세 상태를 원래 카메라와 회전한 카메라로 본 영상, 그리고 네 가지 배정 방식에서 회전 frame이 받는 목표."
    caption:
      en: "Read the right half row by row. Matched gives each rotated frame its own clean output, shuffled gives it another frame’s, and mean reference gives all three the same average. Mean residual shifts each frame’s own output by one common change r."
      ko: "오른쪽을 행별로 읽는다. matched는 회전 frame마다 자기 clean 출력을, shuffled는 다른 frame의 출력을, mean reference는 세 frame 모두에 같은 평균을 목표로 준다. mean residual은 각 frame의 원래 출력에 공통 변화량 r을 더한다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.41035v1#page=14
---

## At a Glance

- **Problem.** When a language model writes a program that edits a robot policy’s weights, a new task can reuse the program or the update it already computed. Copying the update needs no images from the new task, but nothing guarantees it helps there.
- **Contribution.** The authors take one program written by GPT-6.3-Astra and apply its rule, unchanged, to SmolVLA and X-VLA in LIBERO and Meta-World. They compute an update per task, pool tasks into one update and apply that update to tasks that gave no images.
- **Novelty.** The fitting target is the edited layer’s own output on a clean image of the same physical state, so the fit needs no action labels. Every test start runs on clean and on changed images, which separates successes recovered from successes kept.
- **Evidence.** With the scene camera rotated on twelve LIBERO tasks, SmolVLA solved 572 of 960 trials unedited, 557 with an update copied from three other tasks and 746 when the program reran on each task’s own image pairs.
- **Limitation.** Every result comes from one program from one LLM session, tested in simulation. In three of the seven settings where a pooled update raised success on changed images, success on clean images fell.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### How does a task that gave no images get repaired?

One LIBERO-90 task asks X-VLA to pick up a book and place it in the back compartment of a caddy, a desk organizer. From a clear scene image the original policy does it. The authors then blur the scene image before it reaches the policy, with a 41×41 Gaussian kernel and σ = 9 pixels on a 256×256 grid, and keep the blur on for the whole trial. The original policy now fails. This is task C in the figure above, one of 16 test tasks that hand the edit no images. Two of the 32 calibration tasks, A and B in the figure, do put the same book into the left and right compartments in the same scene. [§4.1](https://arxiv.org/pdf/2612.41035v1#page=6) · [Fig. 1](https://arxiv.org/pdf/2612.41035v1#page=2) · [Task split](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/benchmarks/tasks.json)

The repair starts on those 32 other tasks. The authors record one SmolVLA trajectory per task and keep eight frames at evenly spaced planning steps. Each frame is copied and blurred, which gives 256 pairs. Both images of a pair show the same physical state, with the robot and the objects in the same positions, so whatever differs between them comes from the blur. X-VLA reuses these frames and computes its own features from them. [§3.2](https://arxiv.org/pdf/2612.41035v1#page=3) · [§5.2](https://arxiv.org/pdf/2612.41035v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.41035v1#page=20)

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="en" %}

The program edits one matrix. In X-VLA it is the image projection `W`, which turns each 2,048-dimensional visual feature into a 1,024-dimensional token. An image reaches this layer as a grid of feature vectors. The program stacks the vectors from the blurred images as rows of `X`. For `Y` it records what the original `W` outputs at the same grid positions of the clean images. The blurred images currently produce `Z = XWᵀ`. The gap `R = Y − Z` is the change in output that would make each blurred frame look, to the rest of the policy, like its clean twin. No action label enters the fit. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [§3.2](https://arxiv.org/pdf/2612.41035v1#page=4)

An update `D` changes the blurred outputs by `XDᵀ`, so the program looks for the `D` that brings `XDᵀ` close to `R` over all 256 pairs at once. Two penalties hold it back. The input features of the clean frames form a reference matrix `K`, and the *protection term* `2‖KDᵀ‖²` asks for zero change on them. On LIBERO, `K` also holds wrist-camera features and both camera views of 54 extra observations with varied lighting or background. A ridge penalty `λ‖D‖²` favors a small update, with λ taken from the median norm of the scene input vectors, squared. The result is a ridge regression with a closed-form answer, `Δᵀ = H⁻¹XᵀR` with `H = XᵀX + 2KᵀK + λI`, solved by Cholesky factorization. Pooling tasks adds up each task’s `XᵀX` and `XᵀR` and pools the reference inputs before a single solve. Each task has its own `H`, so averaging separately fitted updates would give a different result. [Eqs. 1–3](https://arxiv.org/pdf/2612.41035v1#page=5)

The robot then runs with `W + Δ` in that one layer and every other weight untouched. No LLM is called at test time, and the policy never receives a clean copy of what the camera shows. The same edited weights also face clean images, where a good edit should change nothing. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.41035v1#page=6)

Now back to the book. X-VLA starts four trials from one initial state, the original and the edited policy on clean and on blurred input. Both policies draw the same sampling noise at every planning step, replan every 30 actions and get 400 steps. The original policy succeeds on the clean image and fails on the blurred one. The edited policy succeeds on both. Its clean success counts as one *retention* and its blurred success as one *recovery*, a success that blur had taken away. In the authors’ replay of the two blurred trials, the original policy has not placed the book by step 400 and the edited one places it at step 123. [Fig. 2c](https://arxiv.org/pdf/2612.41035v1#page=4) · [Table 11](https://arxiv.org/pdf/2612.41035v1#page=20) · [Replay](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/README.md)

The 16 test tasks give 32 such starts. The original X-VLA succeeds from all 32 on clean images and from none under blur. The edit recovers 21 of them across 13 tasks and keeps all 32 clean successes. In the released trial table, both starts of the book task follow the pattern above. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9) · [Trial outcomes](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/transfer.csv)

### What did the LLM choose, and what did the authors add?

The program came out of a development exercise. In six independent sessions the authors asked GPT-6.3-Astra to improve SmolVLA on two camera views for each of three LIBERO tasks while preserving performance on four others. The editor could inspect the model, record activations, change weights and evaluate candidates in the simulator. Gradient training and new demonstrations were prohibited. The instructions included a regularized least-squares example for a different problem, listed the visual connector among the editable layers and suggested the actions from the clean view as targets. The editor chose instead to match the two views at the connector’s output, before the policy predicts any action. In SmolVLA that projection maps 12,288 visual features to a 960-dimensional token. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.41035v1#page=19)

| Decision | Made by |
| --- | --- |
| Edit the connector’s linear projection and match clean and shifted views at its output | LLM editor |
| Inputs to protect, the weight 2 on the protection term and the median rule for λ | LLM editor |
| Candidate to study: the first available one from the first session, chosen from development logs before any transfer test | Authors |
| Which tasks supply images, several changes per frame, the same rule on X-VLA’s image projection | Authors |
| Controls with other targets, image correction and no protection term | Authors |

The editor’s own final submission differs from the candidate the authors kept. Their reimplementation reproduces every entry of that candidate’s stored update. All transfer results therefore describe one program, and the paper states that they give no estimate of variation across editing sessions. [Appendix C](https://arxiv.org/pdf/2612.41035v1#page=19)

### Three ways to reuse one edit

| Comparison | Policy · benchmark · visual change | Images for the edit | Tested on | Sets of weights |
| --- | --- | --- | --- | --- |
| Copy the update or rerun the program | SmolVLA · LIBERO · scene camera rotated ±20° and ±35° | 3 source tasks, or each of the 12 test tasks | 12 tasks | 1 or 12 |
| Separate or joint edit | X-VLA · LIBERO-90 · blur | 32 tasks, the same 256 pairs both ways | The same 32 tasks | 32 or 1 |
| Separate or joint edit | SmolVLA · Meta-World · shadow and occlusion | 16 tasks, the same 250 pairs both ways | The same 16 tasks | 32 or 1 |
| Joint edit on other tasks | X-VLA and SmolVLA · LIBERO-90 · blur, shadow, translation | 32 source tasks | 16 other tasks | 1 per change |
| Joint edit on other tasks | SmolVLA · Meta-World · shadow, occlusion | 16 source tasks | 26 other tasks | 1 per change |
| One policy for several changes | X-VLA · LIBERO-90 and SmolVLA · Meta-World | 8 source tasks each | 32 and 16 other tasks | 3 or 1, and 2 or 1 |

Every edit starts from the original checkpoint, and calibration and evaluation never share an initial state. Rotation needs a second camera pose, so its pairs are collected differently. For each task and angle the original policy runs from two initial states under the rotated scene camera. The authors then return the camera to its original position, replay the recorded actions from the same initial state and sample up to eight steps. Before pairing two scene images they verify that the robot state vectors match entry by entry and the wrist images match pixel by pixel. That gives 767 pairs over twelve tasks. The fixed-camera changes are drawn onto the scene image. Besides blur, a shadow dims a diagonal band to 18% of its intensity, a gray rectangle hides 64×112 pixels and translation shifts the image 40 pixels right and 16 down. [Table 1](https://arxiv.org/pdf/2612.41035v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.41035v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.41035v1#page=5)

### How is one trial scored?

Every method starts from the same robot and object poses, and within a model every method uses the same noise seed. A *gain* is a trial the edited policy solves and the original fails under the same visual condition. A *loss* is the reverse. A gain on changed images is a *recovery* only if the original policy succeeds from that start on clean images. *Retention* counts the original clean successes that survive the edit. The shared seed matters because both policies sample noise when they plan. [An audit on LIBERO-Plus found that running one SmolVLA model twice on the base scenes with unseeded sampling changed 28.6% of the outcomes](/paper/p/2612.34519/). [§4.3](https://arxiv.org/pdf/2612.41035v1#page=6)

Confidence intervals come from 20,000 paired bootstrap samples that resample tasks and, for rotation, the starts within tasks. They leave out variation across LLM sessions and the uncertainty from choosing which experiments to run. Test tasks may share scenes or skills with calibration tasks and may have appeared in pretraining. [§4.2](https://arxiv.org/pdf/2612.41035v1#page=6) · [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7)

## Findings

### Does the update travel, or only the rule?

The rotation test runs SmolVLA on twelve LIBERO tasks, three each from the Spatial, Object, Goal and Long suites. Every method starts from ten new initial states per task with two noise seeds at four angles, which gives 960 rotated trials and 240 at the original viewpoint. SmolVLA predicts 50 actions and replans after ten. [§5.1](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 11](https://arxiv.org/pdf/2612.41035v1#page=20)

| SmolVLA · LIBERO · simulation | Image pairs behind the update | Rotated view, solved of 960 | Clean view, solved of 240 |
| --- | --- | ---: | ---: |
| Original policy | None | 572 (59.6%) | 205 |
| Source edit | 158 pairs from three other tasks | 557 (58.0%) | 193 |
| Angle-matched transfer | Another test task in the same suite, same four angles | 527 (54.9%) | 209 |
| Task-specific edit | The task’s own pairs from all four angles | 746 (77.7%) | 217 |
| Modified penalties | The same pairs, protection weight 1 and λ = tr(XᵀX)/d | 755 (78.6%) | 213 |

The second and fourth rows run the same program on the same layer of the same policy and are scored on the same trials and seeds. Only the source of the image pairs changes. An update copied from three development tasks leaves SmolVLA at 557 successes, just under the 572 of the unedited policy. Recomputing the update on each task’s own pairs lifts the success rate 18.1 percentage points above the unedited policy (95% CI 8.0 to 27.4) and 19.7 points above the copied update (10.1 to 28.4). The number of pairs is not what separates the two rows. The copied update was fitted on 158 pairs, while each task-specific update had at most 64 (my calculation from eight trajectories of up to eight pairs each). [Table 2](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.41035v1#page=17)

Two controls test that reading. The development images were taken at other camera angles than the test, and that alone could sink the copied update. So within each suite the authors pass updates around a ring, with task B receiving task A’s update, C receiving B’s and A receiving C’s, all fitted at the four test angles. These policies solve 527 trials, fewer than the unedited policy. Matching the angles does not rescue a borrowed update. The other control keeps the pairs and the targets and changes only the two coefficients the LLM picked. That version solves 755 trials, which puts the LLM’s choice 0.9 points behind with an interval from −4.4 to 2.3. The authors conclude that the rule can transfer where a copied update yields no gain, with no clear advantage for the LLM’s coefficients. [§5.1](https://arxiv.org/pdf/2612.41035v1#page=7) · [Takeaway 1](https://arxiv.org/pdf/2612.41035v1#page=8)

Three details narrow the headline. Against the copied update, the task-specific edits turn 255 failures into successes and 66 successes into failures, a net 189 trials, and the three Object-suite tasks supply 131 of them. Without that suite the edits solve 542 of 720 trials against 484, and the advantage falls from 19.7 to 8.1 points in a post hoc check. The edits also break trials that worked. In the authors’ released tables the task-specific edits keep 514 of the unedited policy’s 572 rotated successes, lose 58 and gain 232. And the flat total for the copied update hides opposite movements. Against the unedited policy it gains 24 successes on the Spatial suite and loses 31 on the Object suite (my recount of the released trials). [Appendix B](https://arxiv.org/pdf/2612.41035v1#page=18) · [Released tables](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/tables.md) · [Rotation trials](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/rotation.csv)

### Does each task need its own weights?

The rotation result leaves open whether each task also needs its own policy. The next comparison holds the calibration images fixed and changes only how many updates they produce. [§5.2](https://arxiv.org/pdf/2612.41035v1#page=8)

| Setting · simulation | Edit | Sets of weights | Changed images | Gains | Recovered | Losses | Clean images |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| X-VLA · LIBERO-90 · blur | Original policy | 1 | 8/64 | 0 | 0 | 0 | 62/64 |
| X-VLA · LIBERO-90 · blur | Task-specific | 32 | 44/64 | 37 | 37 | 1 | 62/64 |
| X-VLA · LIBERO-90 · blur | Joint | 1 | 50/64 | 42 | 41 | 0 | 63/64 |
| SmolVLA · Meta-World · shadow and occlusion | Original policy | 1 | 20/96 | 0 | 0 | 0 | 31/48 |
| SmolVLA · Meta-World · shadow and occlusion | Task-specific | 32 | 46/96 | 27 | 23 | 1 | 58/96 |
| SmolVLA · Meta-World · shadow and occlusion | Joint | 1 | 29/96 | 17 | 15 | 8 | 30/48 |

The X-VLA rows are also the first test of the rule on a second model, with every update recomputed from X-VLA’s own features. Each of 32 tasks gives eight blurred pairs, and both approaches are tested from two new starts per task. One pooled update solves six more trials than 32 separate ones. The difference is 9.4 points with an interval from −4.7 to 23.4, which still allows a modest decline. The joint edit recovers 41 of the 54 successes that blur had removed. On Meta-World the order flips. Sixteen tasks supply 125 frames, each copied once with a shadow and once with an occluding rectangle, and separate editing gives every task one policy per change. The single joint policy trails by 17.7 points (−28.1 to −8.3), with three trials in its favor and 20 against. It shares weights across tasks and across both changes at once, so the authors do not attribute the loss to sharing across tasks alone. With six new starts per task the gap narrows to 71 against 85 of 192 trials. The 58/96 in the clean column counts two task-specific policies per task on the same 48 clean starts. [Table 3](https://arxiv.org/pdf/2612.41035v1#page=8) · [Table 9](https://arxiv.org/pdf/2612.41035v1#page=17)

A task’s own images are no guarantee either. On 18 other Meta-World tasks the original policy solves four of 108 changed trials and the task-specific edits solve three. They recover one of the 24 successes that the changes had removed. [§5.2](https://arxiv.org/pdf/2612.41035v1#page=9) · [Appendix A.4](https://arxiv.org/pdf/2612.41035v1#page=16)

### What happens on tasks that gave no images?

Each row below is one joint edit for one known visual change, fitted on the calibration tasks and applied unchanged to other tasks from two starts each. Both LIBERO-90 models use the same 32 calibration and 16 test tasks. Meta-World uses the 16 tasks above for calibration and 26 others for testing. Each cell lists the original policy, the protected edit, the edit fitted without the protection term and an image-correction baseline, in that order. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9)

| Model · benchmark · change | Trials | Changed input: original / protected / unprotected / image correction | Clean input, same order |
| --- | ---: | --- | --- |
| X-VLA · LIBERO-90 · blur | 32 | 0 / 21 / 18 / 0 | 32 / 32 / 28 / 32 |
| X-VLA · LIBERO-90 · shadow | 32 | 30 / 31 / 31 / 32 | 32 / 32 / 32 / 31 |
| X-VLA · LIBERO-90 · translation | 32 | 13 / 15 / 29 / 30 | 32 / 32 / 10 / 6 |
| SmolVLA · LIBERO-90 · blur | 32 | 5 / 10 / 2 / 6 | 11 / 10 / 4 / 11 |
| SmolVLA · LIBERO-90 · shadow | 32 | 7 / 9 / 9 / 6 | 11 / 9 / 5 / 6 |
| SmolVLA · LIBERO-90 · translation | 32 | 14 / 8 / 9 / 8 | 11 / 11 / 6 / 8 |
| SmolVLA · Meta-World · shadow | 52 | 8 / 14 / 12 / 15 | 24 / 24 / 10 / 19 |
| SmolVLA · Meta-World · occlusion | 52 | 9 / 15 / 13 / 10 | 24 / 21 / 17 / 23 |

The protected edit raises success on changed images in seven of the eight rows. In three of those seven it lowers success on clean images, from 11 to 10 and from 11 to 9 for SmolVLA on LIBERO-90 and from 24 to 21 under occlusion on Meta-World. The one drop on changed images is SmolVLA under translation, 14 to 8 (−18.8 points, −34.4 to −3.1), where the original policy already solved more translated trials than clean ones. Only the X-VLA blur row has an interval clear of zero on the positive side, +65.6 points (46.9 to 84.4). By my count from Table 10, the other six gains have intervals that include zero. [Table 4](https://arxiv.org/pdf/2612.41035v1#page=9) · [Table 10](https://arxiv.org/pdf/2612.41035v1#page=18)

Two details qualify the best row. Eleven of the 16 test tasks share a scene with a calibration task, as the book task does. On the five tasks from other scenes the edit recovers five of ten lost successes, which leaves 16 of 22 on the shared scenes (my calculation). An unchanged total can also hide churn. The Meta-World shadow edit still solves 24 clean trials, but only 18 of the original 24. This is the bookkeeping that [ManiCycle uses to choose a LIBERO checkpoint, recovered failures minus lost successes](/paper/p/2612.30834/). Here that net is zero on clean images while six working starts are gone. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10)

### What does the protection term buy?

{% assign both = page.figures[2] %}{% include paper-figure.html figure=both lang="en" %}

Removing the protection term, with the pairs and the ridge penalty unchanged, shows what it buys. For X-VLA under translation the unprotected edit looks far better on translated images, 29 successes against 15. Count only the starts where a method succeeds on both the translated and the clean image, and the order reverses to 9 against 15. Image correction shifts and re-tones the picture before the original policy sees it. It has the highest translated score of any method, 30 of 32, and succeeds on both inputs from six starts. Like the weight edit, the correction stays active on clean images. The authors added this both-inputs count after looking at the two separate rates and call it exploratory. [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10) · [Fig. 3](https://arxiv.org/pdf/2612.41035v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7)

Across the eight settings the protected edit keeps more of the original clean successes in seven and the same number in the eighth. On changed images it helps in four settings, ties in two and costs successes in two, both under translation. The book task shows the trade at the scale of one start. In the released trial table, from one of its two starts the unprotected blur edit succeeds on the blurred image and fails on the clean one, while the protected edit succeeds on both. [Table 10](https://arxiv.org/pdf/2612.41035v1#page=18) · [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10) · [Trial outcomes](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/transfer.csv)

### Does the same-state pairing matter?

{% assign targets = page.figures[3] %}{% include paper-figure.html figure=targets lang="en" %}

The fit leans on pairs of the same physical state. To test that, the authors keep the 767 rotation pairs, the reference inputs and both penalties, and change only the targets. A *shuffled* control permutes the clean frames within each task and angle, so a half-open drawer can receive the target of a closed one. A *mean reference* gives every frame in a group the group’s average clean output. SmolVLA is tested from three further starts per task, 144 rotated and 36 clean trials. [Appendix A](https://arxiv.org/pdf/2612.41035v1#page=14) · [Fig. 5](https://arxiv.org/pdf/2612.41035v1#page=14)

| Calibration target | Kept of the original 83 | Gained of the other 61 | Rotated view, solved of 144 | Clean view, solved of 36 |
| --- | ---: | ---: | ---: | ---: |
| Original policy | 83 | 0 | 83 | 30 |
| Shuffle 1 | 55 | 28 | 83 | 31 |
| Shuffle 2 | 56 | 34 | 90 | 32 |
| Mean reference | 64 | 37 | 101 | 31 |
| Matched | 76 | 41 | 117 | 32 |

Matched targets beat the average of the two shuffles by 21.2 points (11.5 to 30.9) and the mean reference by 11.1 (0.7 to 22.9). Of the 16 extra successes over the mean reference, 12 are original successes the matched edit did not break and four are new ones. The same-state target earns most of its margin by leaving working trials alone. A third control, the *mean residual*, adds one common change to each frame’s own output. Under task-specific editing it solves 35 of 64 X-VLA blur trials against 44 for matched targets, and 35 of 96 against 46 on Meta-World. The margin does not hold everywhere. With another SmolVLA checkpoint, ten tasks at +35° and 16 pairs each, the matched edit and one shuffled edit both solve 7 of 20 trials. [Table 6](https://arxiv.org/pdf/2612.41035v1#page=15) · [Appendix A.3](https://arxiv.org/pdf/2612.41035v1#page=16) · [Table 7](https://arxiv.org/pdf/2612.41035v1#page=16)

### Can one policy cover several changes?

A last test asks whether one policy can cover several changes, so that nobody has to identify the change before a trial. Eight source tasks per benchmark supply the pairs, and the earlier calibration tasks become test tasks. For X-VLA, one edit shared across blur, shadow and occlusion solves 146 of 192 changed trials, against 143 with one policy per change and 130 unedited. Most of the gain is blur, 8 to 25 of 64. On Meta-World the shared edit solves 23 of 96 against 24 and 20, and on clean images it loses ten successes and gains three. [§5.5](https://arxiv.org/pdf/2612.41035v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.41035v1#page=11)

## Further Analysis

The part I would carry into other work is the scoring. Run every start on both the changed and the unchanged input, then report what was recovered and what was kept instead of two success rates. It is also worth testing the rule and the update separately, because under rotation the rule carried over and the copied update did not. [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.41035v1#page=7)

**Limitation (authors).** The study evaluates one program, so it cannot say how often an LLM produces a transferable rule. Both benchmarks test the recovery of existing skills in simulation. Calibration needs clean and changed views of the same state, and on a physical robot motion between the two recordings can change the target. [§6](https://arxiv.org/pdf/2612.41035v1#page=12)

**Limitation (my reading).** Each fixed-camera start runs with one noise seed, and the transfer rows rest on two starts per task. A recovery or a loss at one start is a single draw, so the book task illustrates the scoring and does not measure that task. The X-VLA blur result also mixes eleven tasks whose scenes the calibration set had covered with five from other scenes. [Table 12](https://arxiv.org/pdf/2612.41035v1#page=20) · [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9)

**Proposed check.** Refit the X-VLA blur edit twice with the same budget of 256 pairs, once with and once without calibration tasks from the test tasks’ scenes, and rerun every test start under several noise seeds. If recoveries fall when a scene leaves the calibration set, the shared update is carrying scene-specific corrections more than a general answer to blur.

### Related Papers

- [EDIT keeps a language model in the loop to rewrite a running locomotion policy after each fault, where WSP4VLA reruns one fixed program without the model.](/paper/p/2612.14417/)
- [PACE counts retention on the 91 LIBERO starts its policy had already solved and reports that rerunning one checkpoint changed 24 of 150 outcomes.](/paper/p/2612.14682/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** LLM이 robot policy의 weight를 고치는 프로그램을 작성하면 새 과제에서는 그 프로그램을 다시 실행할 수도 있고 이미 계산해 둔 update를 그대로 쓸 수도 있다. update를 그대로 쓰면 새 과제의 영상이 필요 없지만 그 과제에서도 효과가 있다는 보장은 없다.
- **기여.** 저자들은 GPT-6.3-Astra가 작성한 프로그램 하나를 골라 그 규칙을 바꾸지 않고 LIBERO와 Meta-World의 SmolVLA와 X-VLA에 적용했다. 과제마다 update를 따로 계산한 경우, 여러 과제의 영상을 모아 update 하나를 계산한 경우, 그 update를 영상을 내지 않은 과제에 적용한 경우를 비교한다.
- **Novelty.** 같은 물리적 상태를 찍은 clean 영상에서 원래 layer가 내는 출력을 목표로 삼아 action label 없이 update를 계산한다. 모든 시작 상태를 clean 영상과 변형 영상 양쪽에서 실행해 되찾은 성공과 지킨 성공을 따로 센다.
- **검증.** 장면 카메라를 회전시킨 LIBERO 과제 12개에서 SmolVLA는 960회 중 편집 전 572회, 다른 과제 세 개에서 가져온 update로 557회, 각 과제의 영상 쌍으로 프로그램을 다시 실행했을 때 746회 성공했다.
- **한계.** 모든 결과는 LLM 세션 하나에서 나온 프로그램 하나를 시뮬레이션에서 평가한 것이다. 영상을 모아 계산한 update가 변형 영상의 성공을 늘린 일곱 설정 중 셋에서는 clean 영상의 성공이 줄었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 영상을 내지 않은 과제는 어떻게 고쳐지나

LIBERO-90의 한 과제에서 X-VLA는 책을 집어 caddy(책상 정리함)의 뒤쪽 칸에 넣어야 한다. 장면 카메라 영상이 선명하면 원래 policy는 이 과제에 성공한다. 저자들은 policy에 들어가기 전의 장면 영상에 Gaussian blur를 걸고 trial이 끝날 때까지 유지했다. kernel은 256×256 격자 기준 41×41 픽셀이고 σ는 9 픽셀이다. 이 blur 영상에서는 원래 policy가 실패한다. 위 그림의 과제 C가 이 과제로, 편집에 영상을 하나도 내지 않은 test 과제 16개 중 하나다. 다만 calibration 과제 32개 가운데 둘, 곧 그림의 A와 B는 같은 장면에서 같은 책을 왼쪽 칸과 오른쪽 칸에 넣는다. [§4.1](https://arxiv.org/pdf/2612.41035v1#page=6) · [Fig. 1](https://arxiv.org/pdf/2612.41035v1#page=2) · [과제 분할](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/benchmarks/tasks.json)

수정은 다른 과제 32개에서 시작한다. 저자들은 과제마다 SmolVLA의 trajectory 하나를 기록하고 planning step 간격이 같도록 frame 여덟 장을 골랐다. frame마다 복사본을 만들어 blur를 걸면 영상 쌍 256개가 나온다. 한 쌍의 두 영상은 로봇과 물체의 위치가 같은 하나의 물리적 상태를 보여 주므로 둘 사이의 차이는 blur에서만 온다. X-VLA도 이 frame을 그대로 쓰고 feature는 X-VLA에서 따로 계산한다. [§3.2](https://arxiv.org/pdf/2612.41035v1#page=3) · [§5.2](https://arxiv.org/pdf/2612.41035v1#page=8) · [부록 D](https://arxiv.org/pdf/2612.41035v1#page=20)

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="ko" %}

프로그램이 고치는 것은 행렬 하나다. X-VLA에서는 2,048차원 visual feature를 1,024차원 token으로 바꾸는 image projection `W`다. 영상 한 장은 feature vector의 격자로 이 layer에 들어온다. 프로그램은 blur 영상의 vector를 `X`의 행으로 쌓는다. `Y`에는 clean 영상의 같은 격자 위치에서 원래 `W`가 내는 출력을 기록한다. 지금 blur 영상이 내는 출력은 `Z = XWᵀ`다. 출력이 두 값의 차이 `R = Y − Z`만큼 바뀌면 policy의 나머지 부분에는 blur frame이 짝인 clean frame처럼 보인다. 이 계산에 action label은 쓰이지 않는다. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [§3.2](https://arxiv.org/pdf/2612.41035v1#page=4)

update `D`를 더하면 blur 영상의 출력은 `XDᵀ`만큼 바뀐다. 프로그램은 256쌍 전체에서 `XDᵀ`가 `R`에 가까워지는 `D`를 찾는다. 여기에 penalty 두 개가 붙는다. clean frame의 입력 feature를 모은 기준 행렬이 `K`이고, *protection term* `2‖KDᵀ‖²`는 이 입력에서 출력이 변하지 않기를 요구한다. LIBERO에서는 손목 카메라의 feature와, 조명이나 배경이 다른 추가 관측 54건의 두 카메라 feature도 `K`에 넣는다. ridge penalty `λ‖D‖²`는 update가 작은 쪽을 고르게 하고, λ는 장면 영상 입력 vector norm의 중앙값을 제곱해 정한다. 결국 닫힌 해가 있는 ridge regression이다. `H = XᵀX + 2KᵀK + λI`로 두면 `Δᵀ = H⁻¹XᵀR`이고 Cholesky 분해로 푼다. 여러 과제를 합칠 때는 과제별 `XᵀX`와 `XᵀR`을 더하고 기준 입력도 한데 모은 다음 한 번만 푼다. 과제마다 `H`가 다르므로 따로 구한 update를 평균한 것과는 결과가 다르다. [Eqs. 1–3](https://arxiv.org/pdf/2612.41035v1#page=5)

로봇은 이 layer에서만 `W + Δ`를 쓰고 나머지 weight는 그대로 둔다. 실행 중에는 LLM을 부르지 않으며 policy가 카메라 영상의 clean 사본을 받는 일도 없다. 같은 weight로 clean 영상도 처리해야 하므로 좋은 편집이라면 clean 영상에서는 달라지는 것이 없어야 한다. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.41035v1#page=6)

다시 책 과제로 돌아가자. X-VLA는 같은 시작 상태에서 trial 네 번을 실행한다. 원래 policy와 편집한 policy를 각각 clean 영상과 blur 영상으로 돌린다. 두 policy는 planning step마다 같은 noise를 뽑고, action 30개마다 다시 계획하며, 400 step 안에 끝내야 한다. 원래 policy는 clean 영상에서 성공하고 blur 영상에서 실패한다. 편집한 policy는 둘 다 성공한다. clean 영상의 성공은 *retention* 한 건, blur 영상의 성공은 blur 때문에 잃었던 성공을 되찾은 *recovery* 한 건으로 센다. 저자들이 공개한 blur trial 두 건의 재생 화면에서 원래 policy는 400 step까지 책을 넣지 못했고 편집한 policy는 123 step에 넣었다. [Fig. 2c](https://arxiv.org/pdf/2612.41035v1#page=4) · [Table 11](https://arxiv.org/pdf/2612.41035v1#page=20) · [재생 화면](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/README.md)

test 과제 16개에는 이런 시작 상태가 32개 있다. 원래 X-VLA는 clean 영상에서 32개 모두 성공하고 blur 영상에서는 하나도 성공하지 못한다. 편집한 policy는 13개 과제에 걸쳐 21개를 되찾고 clean 영상의 성공 32개를 모두 지켰다. 공개된 trial 기록에서 책 과제의 두 시작 상태는 모두 위와 같은 결과다. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9) · [Trial 기록](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/transfer.csv)

### LLM이 정한 것과 저자들이 더한 것

이 프로그램은 별도의 개발 과정에서 나왔다. 저자들은 독립된 세션 여섯 개에서 GPT-6.3-Astra에게 LIBERO 과제 세 개의 카메라 시점 두 개씩에서 SmolVLA를 개선하고 다른 과제 네 개의 성능은 유지하라고 요청했다. editor 역할을 맡은 LLM은 모델을 들여다보고, activation을 기록하고, weight를 바꾸고, 후보를 시뮬레이터에서 평가할 수 있었다. gradient 학습과 새 시연 수집은 금지했다. 지시문에는 다른 문제에 쓴 regularized least-squares 예시가 들어 있었고, 고칠 수 있는 layer 목록에 visual connector가 있었으며, clean 시점의 action을 목표로 쓰라는 제안도 있었다. editor는 그 대신 policy가 action을 예측하기 전인 connector 출력에서 두 시점을 맞추기로 했다. SmolVLA에서 이 projection은 visual feature 12,288개를 960차원 token으로 바꾼다. [§3.1](https://arxiv.org/pdf/2612.41035v1#page=3) · [부록 C](https://arxiv.org/pdf/2612.41035v1#page=19)

| 결정 | 정한 쪽 |
| --- | --- |
| connector의 linear projection을 고치고 그 출력에서 clean 시점과 바뀐 시점을 맞춘다 | LLM editor |
| 보호할 입력, protection term의 계수 2, λ를 정하는 중앙값 규칙 | LLM editor |
| 연구할 후보: 첫 세션에서 가장 먼저 나온 후보를 개발 기록만 보고 전이 실험 전에 선택 | 저자 |
| 영상을 내는 과제의 구성, frame당 여러 변형, X-VLA의 image projection에 같은 규칙 적용 | 저자 |
| 목표를 바꾼 대조군, 영상 보정, protection term 제거 | 저자 |

editor가 마지막에 제출한 프로그램은 저자들이 고른 후보와 다르다. 저자들의 재구현은 그 후보가 저장해 둔 update의 모든 원소를 그대로 재현한다. 따라서 전이 결과는 모두 프로그램 하나에 대한 것이고, 저자들도 이 결과로는 세션에 따른 차이를 추정할 수 없다고 적었다. [부록 C](https://arxiv.org/pdf/2612.41035v1#page=19)

### 편집 하나를 다시 쓰는 세 가지 방법

| 비교 | Policy · benchmark · 영상 변화 | 편집에 쓴 영상 | 평가 과제 | Weight 묶음 수 |
| --- | --- | --- | --- | --- |
| update를 가져다 쓰기와 프로그램 다시 실행 | SmolVLA · LIBERO · 장면 카메라 ±20°, ±35° 회전 | source 과제 3개 또는 test 과제 12개 각각 | 과제 12개 | 1 또는 12 |
| 과제별 편집과 joint edit | X-VLA · LIBERO-90 · blur | 과제 32개, 양쪽 모두 같은 256쌍 | 같은 과제 32개 | 32 또는 1 |
| 과제별 편집과 joint edit | SmolVLA · Meta-World · shadow와 occlusion | 과제 16개, 양쪽 모두 같은 250쌍 | 같은 과제 16개 | 32 또는 1 |
| 다른 과제에 적용한 joint edit | X-VLA와 SmolVLA · LIBERO-90 · blur, shadow, translation | source 과제 32개 | 다른 과제 16개 | 변화마다 1 |
| 다른 과제에 적용한 joint edit | SmolVLA · Meta-World · shadow, occlusion | source 과제 16개 | 다른 과제 26개 | 변화마다 1 |
| 여러 변화에 policy 하나 | X-VLA · LIBERO-90, SmolVLA · Meta-World | 각각 source 과제 8개 | 다른 과제 32개와 16개 | 3 또는 1, 2 또는 1 |

모든 편집은 원래 checkpoint에서 출발하고, calibration과 평가는 항상 다른 시작 상태를 쓴다. 카메라 회전에서는 카메라 위치가 다른 영상이 필요해 쌍을 다른 방식으로 모은다. 과제와 각도마다 원래 policy를 회전한 장면 카메라로 시작 상태 두 개에서 실행한다. 그다음 카메라를 원래 자리에 돌려놓고 같은 시작 상태에서 기록한 action을 그대로 재생한 뒤 최대 여덟 step을 고른다. 두 장면 영상을 짝짓기 전에 로봇 state vector가 원소 단위로, 손목 카메라 영상이 픽셀 단위로 일치하는지 확인한다. 이렇게 과제 12개에서 767쌍을 얻었다. 카메라를 고정한 변화는 장면 영상에 직접 그려 넣는다. blur 외에 shadow는 대각선 띠의 밝기를 원래의 18%로 낮추고, 회색 사각형은 64×112 픽셀을 가리며, translation은 영상을 오른쪽으로 40픽셀, 아래로 16픽셀 옮긴다. [Table 1](https://arxiv.org/pdf/2612.41035v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.41035v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.41035v1#page=5)

### trial 하나를 어떻게 세나

모든 방법은 로봇과 물체의 자세가 같은 상태에서 시작하고, 같은 모델 안에서는 모든 방법이 같은 noise seed를 쓴다. *gain*은 같은 영상 조건에서 원래 policy가 실패하고 편집한 policy가 성공한 trial이다. *loss*는 그 반대다. 변형 영상의 gain 가운데 원래 policy가 같은 시작 상태에서 clean 영상으로는 성공하는 경우만 *recovery*로 센다. *retention*은 원래 policy의 clean 영상 성공 중 편집 후에도 남은 수다. 두 policy 모두 계획할 때 noise를 뽑기 때문에 seed를 맞추는 것이 중요하다. [LIBERO-Plus의 한 audit에서는 sampling seed를 고정하지 않은 SmolVLA 모델 하나를 기본 장면에서 두 번 실행하자 결과의 28.6%가 달라졌다](/paper/p/2612.34519/). [§4.3](https://arxiv.org/pdf/2612.41035v1#page=6)

신뢰구간은 과제를 다시 뽑는 paired bootstrap 표본 20,000개로 구했고, 회전 실험에서는 과제 안의 시작 상태도 다시 뽑는다. LLM 세션에 따른 차이와 어떤 실험을 할지 고르면서 생긴 불확실성은 여기에 들어 있지 않다. test 과제는 calibration 과제와 장면이나 skill을 공유할 수 있고 pretraining에 포함됐을 수도 있다. [§4.2](https://arxiv.org/pdf/2612.41035v1#page=6) · [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7)

## 검증 결과

### 옮겨 가는 것은 update인가, 규칙인가

회전 실험은 LIBERO의 Spatial, Object, Goal, Long suite에서 세 개씩 고른 과제 12개에 SmolVLA를 쓴다. 모든 방법을 과제당 새 시작 상태 10개, noise seed 2개, 각도 4개로 실행해 회전 trial 960회와 원래 시점 trial 240회를 얻었다. SmolVLA는 action 50개를 예측하고 10개를 실행한 뒤 다시 계획한다. [§5.1](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 11](https://arxiv.org/pdf/2612.41035v1#page=20)

| SmolVLA · LIBERO · simulation | update 계산에 쓴 영상 쌍 | 회전 시점 성공 수(960회 중) | clean 시점 성공 수(240회 중) |
| --- | --- | ---: | ---: |
| 원래 policy | 없음 | 572 (59.6%) | 205 |
| Source edit | 다른 과제 세 개의 158쌍 | 557 (58.0%) | 193 |
| Angle-matched transfer | 같은 suite의 다른 test 과제, 같은 네 각도 | 527 (54.9%) | 209 |
| Task-specific edit | 해당 과제의 네 각도 영상 쌍 | 746 (77.7%) | 217 |
| Modified penalties | 같은 쌍, protection 계수 1, λ = tr(XᵀX)/d | 755 (78.6%) | 213 |

둘째 행과 넷째 행은 같은 프로그램을 같은 policy의 같은 layer에 실행했고 같은 trial과 seed로 채점했다. 다른 것은 영상 쌍의 출처뿐이다. 개발 과제 세 개에서 가져온 update를 쓰면 SmolVLA는 557회 성공해 편집 전의 572회에 조금 못 미친다. 각 과제의 영상 쌍으로 update를 다시 계산하면 success rate가 편집 전보다 18.1%p(95% 신뢰구간 8.0~27.4), 가져온 update보다 19.7%p(10.1~28.4) 높아진다. 영상 쌍의 수가 두 행을 가른 것은 아니다. 가져온 update는 158쌍으로 계산했고 과제별 update는 각각 많아야 64쌍을 썼다(필자의 계산: trajectory 여덟 개에서 최대 여덟 쌍씩). [Table 2](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.41035v1#page=17)

저자들은 이 해석을 두 대조 실험으로 다시 확인했다. 개발 영상의 카메라 각도는 test 각도와 달랐고, 가져온 update가 듣지 않은 이유가 그것일 수 있다. 그래서 suite 안에서 update를 한 칸씩 돌려 과제 B에는 A의 update를, C에는 B의 것을, A에는 C의 것을 적용했다. 모두 test와 같은 네 각도에서 계산한 update다. 이 policy들은 527회 성공해 편집 전보다도 적었다. 각도를 맞춰도 남의 update로는 나아지지 않는다. 또 다른 대조 실험에서는 영상 쌍과 목표를 그대로 두고 LLM이 고른 계수 두 개만 바꿨다. 이 버전은 755회 성공해 LLM이 고른 계수 쪽이 0.9%p 낮았고 신뢰구간은 −4.4~2.3이다. 저자들은 가져온 update가 이득을 내지 못한 곳에서도 규칙은 전이될 수 있다고 정리하면서 LLM이 고른 계수에 뚜렷한 우위는 없었다고 적었다. [§5.1](https://arxiv.org/pdf/2612.41035v1#page=7) · [Takeaway 1](https://arxiv.org/pdf/2612.41035v1#page=8)

이 결과를 읽을 때 유의할 점이 세 가지 있다. 가져온 update와 비교하면 과제별 편집은 실패 255건을 성공으로, 성공 66건을 실패로 바꿔 순증이 189건인데, 그중 131건이 Object suite의 과제 세 개에서 나왔다. 이 suite를 빼면 과제별 편집은 720회 중 542회, 가져온 update는 484회 성공하고, 이 사후 점검에서 격차는 19.7%p에서 8.1%p로 줄어든다. 편집 때문에 잃은 성공도 있다. 저자들이 공개한 집계표에 따르면 과제별 편집은 편집 전 회전 시점 성공 572건 중 514건을 유지하고 58건을 잃었으며 232건을 새로 얻었다. 그리고 가져온 update의 합계가 거의 그대로인 것은 suite마다 방향이 반대였기 때문이다. 편집 전과 비교해 Spatial suite에서는 성공이 24건 늘고 Object suite에서는 31건 줄었다(공개된 trial 기록을 필자가 다시 센 값). [부록 B](https://arxiv.org/pdf/2612.41035v1#page=18) · [공개 집계표](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/tables.md) · [회전 trial 기록](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/rotation.csv)

### 과제마다 weight가 따로 필요한가

회전 실험만으로는 과제마다 policy를 따로 둬야 하는지 알 수 없다. 다음 비교는 calibration 영상을 고정하고 그 영상으로 update를 몇 개 만드는지만 바꾼다. [§5.2](https://arxiv.org/pdf/2612.41035v1#page=8)

| 설정 · simulation | 편집 | Weight 묶음 수 | 변형 영상 | Gain | Recovery | Loss | Clean 영상 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| X-VLA · LIBERO-90 · blur | 원래 policy | 1 | 8/64 | 0 | 0 | 0 | 62/64 |
| X-VLA · LIBERO-90 · blur | Task-specific | 32 | 44/64 | 37 | 37 | 1 | 62/64 |
| X-VLA · LIBERO-90 · blur | Joint | 1 | 50/64 | 42 | 41 | 0 | 63/64 |
| SmolVLA · Meta-World · shadow와 occlusion | 원래 policy | 1 | 20/96 | 0 | 0 | 0 | 31/48 |
| SmolVLA · Meta-World · shadow와 occlusion | Task-specific | 32 | 46/96 | 27 | 23 | 1 | 58/96 |
| SmolVLA · Meta-World · shadow와 occlusion | Joint | 1 | 29/96 | 17 | 15 | 8 | 30/48 |

X-VLA 행은 이 규칙을 둘째 모델에 처음 시험한 결과이기도 하다. update는 모두 X-VLA의 feature로 다시 계산했다. 과제 32개가 blur 영상 쌍을 여덟 개씩 내고, 두 방식 모두 과제당 새 시작 상태 두 개에서 평가한다. 영상을 모아 계산한 update 하나가 따로 계산한 32개보다 여섯 건 더 성공했다. 차이는 9.4%p이고 신뢰구간이 −4.7~23.4여서 소폭 나빠졌을 가능성도 남는다. joint edit은 blur로 잃은 성공 54건 중 41건을 되찾았다. Meta-World에서는 순서가 뒤집힌다. 과제 16개가 frame 125장을 내고, 각 frame에 shadow를 넣은 사본과 사각형으로 가린 사본을 하나씩 만든다. 과제별 편집에서는 과제마다 변화별 policy가 하나씩 생긴다. 하나뿐인 joint policy는 17.7%p(−28.1~−8.3) 뒤졌고, joint 쪽이 유리한 trial은 3건, 불리한 trial은 20건이었다. 이 joint policy는 과제 사이에서도, 두 가지 변화 사이에서도 weight를 공유하므로 저자들은 이 손실을 과제 간 공유만의 탓으로 돌리지 않는다. 과제당 새 시작 상태 여섯 개로 다시 평가하면 192회 중 71회 대 85회로 격차가 줄어든다. clean 열의 58/96은 과제마다 두 개인 과제별 policy를 같은 clean 시작 상태 48개에서 평가해 합친 값이다. [Table 3](https://arxiv.org/pdf/2612.41035v1#page=8) · [Table 9](https://arxiv.org/pdf/2612.41035v1#page=17)

해당 과제의 영상을 써도 항상 나아지는 것은 아니다. 다른 Meta-World 과제 18개에서 원래 policy는 변형 영상 trial 108회 중 4회, 과제별 편집은 3회 성공했다. 변형 때문에 잃은 성공 24건 중 되찾은 것은 1건이다. [§5.2](https://arxiv.org/pdf/2612.41035v1#page=9) · [부록 A.4](https://arxiv.org/pdf/2612.41035v1#page=16)

### 영상을 내지 않은 과제에서는 어떻게 되나

아래 표의 각 행은 미리 알고 있는 영상 변화 하나에 대한 joint edit 하나다. calibration 과제에서 계산한 update를 다른 과제에 그대로 적용하고 과제당 시작 상태 두 개에서 평가했다. LIBERO-90의 두 모델은 같은 calibration 과제 32개와 test 과제 16개를 쓴다. Meta-World는 앞의 과제 16개로 calibration하고 다른 과제 26개에서 평가한다. 각 칸의 숫자는 원래 policy, protection term을 둔 편집, protection term을 뺀 편집, 영상 보정 순이다. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9)

| 모델 · benchmark · 변화 | Trial 수 | 변형 영상: 원래 / protected / unprotected / 영상 보정 | Clean 영상, 같은 순서 |
| --- | ---: | --- | --- |
| X-VLA · LIBERO-90 · blur | 32 | 0 / 21 / 18 / 0 | 32 / 32 / 28 / 32 |
| X-VLA · LIBERO-90 · shadow | 32 | 30 / 31 / 31 / 32 | 32 / 32 / 32 / 31 |
| X-VLA · LIBERO-90 · translation | 32 | 13 / 15 / 29 / 30 | 32 / 32 / 10 / 6 |
| SmolVLA · LIBERO-90 · blur | 32 | 5 / 10 / 2 / 6 | 11 / 10 / 4 / 11 |
| SmolVLA · LIBERO-90 · shadow | 32 | 7 / 9 / 9 / 6 | 11 / 9 / 5 / 6 |
| SmolVLA · LIBERO-90 · translation | 32 | 14 / 8 / 9 / 8 | 11 / 11 / 6 / 8 |
| SmolVLA · Meta-World · shadow | 52 | 8 / 14 / 12 / 15 | 24 / 24 / 10 / 19 |
| SmolVLA · Meta-World · occlusion | 52 | 9 / 15 / 13 / 10 | 24 / 21 / 17 / 23 |

protection term을 둔 편집은 여덟 행 중 일곱 행에서 변형 영상의 성공을 늘렸다. 그 일곱 행 중 셋에서는 clean 영상의 성공이 줄었다. LIBERO-90의 SmolVLA는 11에서 10으로, 11에서 9로 줄었고 Meta-World의 occlusion에서는 24에서 21로 줄었다. 변형 영상의 성공이 줄어든 유일한 행은 translation의 SmolVLA로 14에서 8이 됐다(−18.8%p, 신뢰구간 −34.4~−3.1). 이 행에서는 원래 policy가 clean 영상보다 translation 영상에서 더 많이 성공했다. 성공이 늘어난 행 가운데 신뢰구간이 0을 벗어난 것은 X-VLA의 blur뿐이다(+65.6%p, 신뢰구간 46.9~84.4). Table 10을 필자가 세어 보면 나머지 증가 여섯 건은 모두 신뢰구간에 0이 들어 있다. [Table 4](https://arxiv.org/pdf/2612.41035v1#page=9) · [Table 10](https://arxiv.org/pdf/2612.41035v1#page=18)

가장 좋은 행에도 조건이 두 가지 붙는다. test 과제 16개 중 11개는 책 과제처럼 calibration 과제와 장면이 같다. 장면이 다른 다섯 과제에서는 잃은 성공 10건 중 5건을 되찾았으므로 장면이 같은 과제에서는 22건 중 16건이다(필자의 계산). 또 합계가 그대로여도 내용은 바뀔 수 있다. Meta-World의 shadow 편집은 clean 영상에서 여전히 24회 성공하지만 원래의 24건 중에서는 18건만 남았다. 이는 [ManiCycle이 LIBERO checkpoint를 고를 때 쓰는 계산, 곧 되찾은 실패 수에서 잃은 성공 수를 뺀 값](/paper/p/2612.30834/)과 같은 장부다. 여기서는 clean 영상에서 그 값이 0인데도 성공하던 시작 상태 여섯 개가 사라졌다. [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10)

### protection term으로 무엇을 얻나

{% assign both = page.figures[2] %}{% include paper-figure.html figure=both lang="ko" %}

영상 쌍과 ridge penalty를 그대로 두고 protection term만 빼면 이 항의 역할이 드러난다. translation의 X-VLA에서 protection term을 뺀 편집은 translation 영상에서 29회 성공해 15회인 protected edit보다 훨씬 좋아 보인다. 그런데 같은 시작 상태에서 translation 영상과 clean 영상 모두 성공한 경우만 세면 9 대 15로 순서가 뒤집힌다. 영상 보정은 원래 policy에 넣기 전에 영상을 옮기고 밝기를 조정한다. translation 영상에서는 32회 중 30회로 모든 방법 중 가장 많이 성공하지만 두 영상 모두 성공한 시작 상태는 6개다. 영상 보정도 weight 편집처럼 clean 영상에 그대로 적용된다. 두 영상 모두 성공한 수는 저자들이 두 success rate를 따로 확인한 뒤 추가한 탐색적 분석이다. [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10) · [Fig. 3](https://arxiv.org/pdf/2612.41035v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7)

여덟 설정을 통틀어 보면 protected edit은 일곱 설정에서 원래 clean 성공을 더 많이 지켰고 나머지 한 설정에서는 같았다. 변형 영상에서는 네 설정에서 더 좋았고 둘에서 같았으며 translation의 두 설정에서는 성공이 더 적었다. 책 과제에서도 같은 맞교환을 시작 상태 하나의 규모로 볼 수 있다. 공개된 trial 기록에서 두 시작 상태 중 하나는 protection term을 뺀 blur 편집이 blur 영상에서 성공하고 clean 영상에서 실패했고, protected edit은 둘 다 성공했다. [Table 10](https://arxiv.org/pdf/2612.41035v1#page=18) · [§5.4](https://arxiv.org/pdf/2612.41035v1#page=10) · [Trial 기록](https://github.com/DSBA-Lab/WSP4VLA/blob/d3696207de5e49d9a8e63f15f443beb96e433306/results/transfer.csv)

### 같은 상태끼리 짝지은 것이 중요한가

{% assign targets = page.figures[3] %}{% include paper-figure.html figure=targets lang="ko" %}

이 편집은 같은 물리적 상태를 찍은 영상 쌍에 기대고 있다. 이를 확인하려고 저자들은 회전 실험의 767쌍과 기준 입력, 두 penalty를 그대로 두고 목표만 바꿨다. *shuffled* 대조군은 과제와 각도 안에서 clean frame의 순서를 섞는다. 반쯤 열린 서랍의 frame이 닫힌 서랍의 목표를 받을 수 있다. *mean reference*는 한 묶음의 모든 frame에 그 묶음의 평균 clean 출력을 목표로 준다. SmolVLA를 과제당 또 다른 시작 상태 세 개에서 평가해 회전 trial 144회와 clean trial 36회를 얻었다. [부록 A](https://arxiv.org/pdf/2612.41035v1#page=14) · [Fig. 5](https://arxiv.org/pdf/2612.41035v1#page=14)

| Calibration 목표 | 원래 성공 83건 중 유지 | 나머지 61건 중 새로 성공 | 회전 시점 성공 수(144회 중) | clean 시점 성공 수(36회 중) |
| --- | ---: | ---: | ---: | ---: |
| 원래 policy | 83 | 0 | 83 | 30 |
| Shuffle 1 | 55 | 28 | 83 | 31 |
| Shuffle 2 | 56 | 34 | 90 | 32 |
| Mean reference | 64 | 37 | 101 | 31 |
| Matched | 76 | 41 | 117 | 32 |

짝을 맞춘 목표는 두 shuffle의 평균보다 21.2%p(11.5~30.9), mean reference보다 11.1%p(0.7~22.9) 높았다. mean reference보다 더 성공한 16건 가운데 12건은 원래 성공을 깨뜨리지 않아서 생긴 차이고 4건은 새로 얻은 성공이다. 같은 상태에서 얻은 목표의 이점은 대부분 원래 되던 trial을 그대로 두는 데서 나온다. 셋째 대조군인 *mean residual*은 각 frame의 원래 출력에 공통 변화량 하나를 더한다. 과제별 편집에서 이 대조군은 X-VLA의 blur trial 64회 중 35회 성공해 짝을 맞춘 목표의 44회보다 적었고, Meta-World에서는 96회 중 35회 대 46회였다. 다만 이 차이가 어디서나 유지되지는 않는다. 다른 SmolVLA checkpoint로 +35°에서 과제 10개를 16쌍씩 편집한 실험에서는 matched edit과 shuffled edit 하나가 모두 20회 중 7회 성공했다. [Table 6](https://arxiv.org/pdf/2612.41035v1#page=15) · [부록 A.3](https://arxiv.org/pdf/2612.41035v1#page=16) · [Table 7](https://arxiv.org/pdf/2612.41035v1#page=16)

### policy 하나로 여러 변화를 감당할 수 있나

마지막 실험은 policy 하나로 여러 변화를 감당할 수 있는지 묻는다. 그렇게 되면 trial 전에 어떤 변화인지 알아낼 필요가 없다. benchmark마다 source 과제 8개가 영상 쌍을 내고, 앞에서 calibration에 쓴 과제들은 test 과제가 된다. X-VLA에서 blur, shadow, occlusion에 함께 쓰는 편집 하나는 변형 영상 trial 192회 중 146회 성공했다. 변화마다 policy를 따로 두면 143회, 편집 전은 130회다. 늘어난 성공은 대부분 blur에서 나왔다(64회 중 8회에서 25회). Meta-World에서는 공유 편집이 96회 중 23회, 변화별 편집이 24회, 편집 전이 20회였고, 공유 편집은 clean 영상에서 성공 10건을 잃고 3건을 얻었다. [§5.5](https://arxiv.org/pdf/2612.41035v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.41035v1#page=11)

## 추가 분석

필자가 다른 연구에 가져가고 싶은 것은 채점 방식이다. 모든 시작 상태를 변형 영상과 원래 영상 양쪽에서 실행하고, success rate 두 개 대신 무엇을 되찾고 무엇을 지켰는지 보고한다. 규칙의 재사용과 update의 재사용을 따로 시험하는 것도 좋다. 회전 실험에서 규칙은 다른 과제로 옮겨 갔지만 가져온 update는 그렇지 못했다. [§4.3](https://arxiv.org/pdf/2612.41035v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.41035v1#page=7)

**한계(저자).** 프로그램 하나만 평가했으므로 LLM이 전이되는 규칙을 얼마나 자주 만들어 내는지는 알 수 없다. 두 benchmark 모두 시뮬레이션에서 기존 skill의 회복을 시험한다. calibration에는 같은 상태의 clean 영상과 변형 영상이 필요한데, 실제 로봇에서는 두 번의 촬영 사이에 생긴 움직임이 목표를 바꿀 수 있다. [§6](https://arxiv.org/pdf/2612.41035v1#page=12)

**한계(필자의 판단).** 카메라를 고정한 실험에서는 시작 상태마다 noise seed 하나로만 실행했고, 전이 실험의 각 행은 과제당 시작 상태 두 개에 기대고 있다. 시작 상태 하나의 recovery나 loss는 한 번 뽑은 결과이므로 책 과제는 채점 방식을 보여 주는 예시이고 그 과제의 성능을 잰 값은 아니다. X-VLA의 blur 결과에는 calibration에 장면이 포함된 과제 11개와 그렇지 않은 과제 5개가 섞여 있다. [Table 12](https://arxiv.org/pdf/2612.41035v1#page=20) · [§5.3](https://arxiv.org/pdf/2612.41035v1#page=9)

**확인 제안.** X-VLA의 blur 편집을 같은 256쌍 예산으로 두 번 다시 계산해 볼 수 있다. 한 번은 test 과제와 장면이 같은 calibration 과제를 넣고 한 번은 빼며, 모든 test 시작 상태를 여러 noise seed로 다시 실행한다. 장면이 calibration에서 빠질 때 recovery가 줄어든다면 공유 update에 담긴 것은 blur 일반에 대한 보정보다 장면별 보정에 가깝다.

### 관련 논문

- [EDIT은 fault가 생길 때마다 language model이 실행 중인 locomotion policy의 weight를 다시 쓰고, WSP4VLA는 고정된 프로그램 하나를 모델 없이 다시 실행한다.](/paper/p/2612.14417/)
- [PACE는 policy가 이미 성공하던 LIBERO 시작 상태 91개에서만 retention을 세고, 같은 checkpoint를 다시 실행하자 결과 150건 중 24건이 바뀌었다고 보고한다.](/paper/p/2612.14682/)
