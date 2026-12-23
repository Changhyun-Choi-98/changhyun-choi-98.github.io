---
layout: paper-brief
nav_exclude: true
section: paper
title: "PipeKV: Low-Latency Inference for Flow-Matching Robot Policies via Progressive KV Refresh"
description: "PipeKV cut π₀.₅ p95 latency by 27.9% on two RTX 3090s. With equal use of current KV, layer-wise refresh beat a full switch by 2.70 points on LIBERO."
paper_id: "arxiv:2612.37657"
permalink: /paper/p/2612.37657/
comment_id: "paper-2612.37657"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Di Wu", "Xiaohui Wang", "Rongtian Shen", "Lihao Shang", "Zhiwei Feng"]
affiliations: ["Southeast University", "Northeastern University (China)", "Harbin Institute of Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37657v1
aliases: ["PipeKV", "Progressive KV Refresh", "Mixed-KV Conditioning", "Fast-WAM", "V-AEFusion", "LIBERO-Plus"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37657v1
  - label: Project and robot videos
    url: https://wu-didi.github.io/PipeKV/
summary: "PipeKV starts generating actions with the previous observation while the backbone processes the next one. Keeping all ten denoising steps, it cut π₀.₅ p95 inference time by 27.9% on two RTX 3090s and finished 25 of 30 moving-target placements in a separate robot test, up from 18."
summary_ko: "PipeKV는 새 관측을 처리하는 동안 직전 관측으로 action 생성을 시작한다. RTX 3090 두 장에서 π₀.₅의 p95 inference 시간은 27.9% 줄었고, 별도 실물 실험에서 움직이는 표적에 블록을 놓는 데 성공한 횟수는 30회 중 18회에서 25회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.system, artifact.policy, artifact.training-recipe, goal.inference-acceleration, goal.control-responsiveness]
featured_tags: [acceleration.caching, mechanism.flow-matching, lineage.pi0-5-based, family.wam, metric.latency]
conditions:
  - label: "PipeKV on π₀.₅ · same-episode pairs for mixed-KV adaptation on LIBERO and LIBERO-Plus"
    source: "§§3.2–3.4 and 4.1, Fig. 2, Eqs. 1–4, pp. 3–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.architecture-reuse, adapt.frozen-backbone, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, mechanism.flow-matching, objective.velocity-prediction, backbone.transformer, datasource.simulation-data, datasource.robot-demonstrations, alignment.paired, dataunit.image-pair, modality.language, modality.proprioception, repro.hyperparameters, issue.distribution-shift]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "π₀.₅ conditioning path · frozen visual encoder and Gemma VLM supplying 18 sets of keys and values"
    source: "§3.2, Fig. 2 and §4.1, pp. 3–5"
    tags: [methodrole.proposed-method, family.vision-encoder, family.vlm, lineage.vlm, lineage.vision-encoder, adapt.frozen-backbone, backbone.transformer, modality.language, modality.proprioception, cameraview.multi-view, modality.rgb]
  - label: "LIBERO · π₀.₅ with PipeKV · 50 actions predicted and 10 executed per plan"
    source: "§§3.2–3.5, 4.1–4.2 and 4.4, Tables 1 and 4, pp. 3–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, mechanism.flow-matching, mechanism.iterative-refinement, inference.multi-step, acceleration.caching, execution.asynchronous-inference, execution.action-chunking, execution.receding-horizon, execution.closed-loop, modality.language, modality.proprioception, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input]
  - label: "LIBERO · independently adapted all-current π₀.₅ · 500 episodes per suite"
    source: "§4.4, Table 4, p. 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, inference.multi-step, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate]
  - label: "LIBERO · V-AEFusion · full switch after step five with matched current-KV usage"
    source: "§§3.3 and 4.4, Fig. 5 and Table 4, pp. 4 and 7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, inference.multi-step, acceleration.caching, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO · layer-wise schedule with no history or with decayed visual history"
    source: "§4.4, Fig. 5 and Table 4, p. 7"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, inference.multi-step, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Plus · PipeKV · seven perturbation groups including external-camera viewpoint"
    source: "§4.2 and Fig. 3, pp. 5–6, project page under Simulation and inference efficiency"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, acceleration.caching, evalenv.simulation, protocol.closed-loop-rollout, probe.input-perturbation, robust.visual-shift, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "LIBERO-Plus · all-current π₀.₅ · same perturbations"
    source: "§4.2 and Fig. 3, pp. 5–6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, protocol.closed-loop-rollout, probe.input-perturbation, robust.visual-shift, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · PipeKV in Fast-WAM · Clean and Random"
    source: "§§2, 4.1–4.2 and Table 2, pp. 3 and 5–6"
    tags: [methodrole.proposed-method, family.wam, family.world-model, adapt.architecture-reuse, mechanism.flow-matching, acceleration.caching, execution.asynchronous-inference, inference.multi-step, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · Fast-WAM reference · Clean and Random"
    source: "Table 2, p. 6"
    tags: [methodrole.baseline, family.wam, family.world-model, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "π₀.₅ · PipeKV on two RTX 3090s · 200 adjacent observation pairs, batch one"
    source: "§4.3, Table 3 and Fig. 4(a), p. 6, project page under Simulation and inference efficiency"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, execution.asynchronous-inference, execution.action-chunking, inference.multi-step, acceleration.caching, evalenv.offline-replay, protocol.offline-evaluation, dataunit.image-pair, metric.latency]
  - label: "π₀.₅ · sequential execution with the same weights and KV schedule"
    source: "§4.3, Table 3 and Fig. 4(a), p. 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, inference.multi-step, evalenv.offline-replay, protocol.offline-evaluation, probe.matched-baseline, metric.latency]
  - label: "Five π₀.₅ cache schedules timed with one shared 10k checkpoint and matched noise"
    source: "§4.4, Table 4, p. 7"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, inference.multi-step, metric.latency]
  - label: "Fast-WAM · dual-GPU PipeKV · 50 actions and ten denoising steps"
    source: "§4.3 and Fig. 4(b), p. 6, project page under Simulation and inference efficiency"
    tags: [methodrole.proposed-method, family.wam, adapt.architecture-reuse, mechanism.flow-matching, inference.multi-step, execution.asynchronous-inference, execution.action-chunking, acceleration.caching, evalenv.software-benchmark, metric.latency]
  - label: "Fast-WAM · single-GPU sequential execution with current KV throughout"
    source: "§4.3 and Fig. 4(b), p. 6, project page under Simulation and inference efficiency"
    tags: [methodrole.baseline, family.wam, inference.multi-step, evalenv.software-benchmark, metric.latency]
  - label: "LIBERO demonstrations · visual KV cosine similarity at three depths over a ten-frame gap"
    source: "§4.5 and Fig. 6, p. 7, project page under Temporal similarity of historical KV"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, bench.libero, datasource.simulation-data, datasource.robot-demonstrations, evalenv.offline-replay, protocol.offline-evaluation, dataunit.image-pair, alignment.paired, taskgen.representation-probing]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.offline-assessment]
  - label: "Physical block storage · PipeKV · 200 training demonstrations and 30 trials"
    source: "§4.6, Fig. 7(a), Table 5, pp. 7–8, project page under Real-robot experiments"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, mechanism.flow-matching, acceleration.caching, evalenv.real-robot, armcount.bimanual, task.grasping, task.pick-and-place, object.rigid-object, scenario.tabletop, scenario.multi-stage, datasource.real-world-data, datasource.robot-demonstrations, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, release.demo-video]
  - label: "Physical block storage · π₀.₅ · 30 trials"
    source: "§4.6, Fig. 7(a) and Table 5, pp. 7–8"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, armcount.bimanual, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical dynamic placement · PipeKV · 300 training demonstrations and 30 trials"
    source: "§4.6, Fig. 7(b), Table 5, pp. 7–8, project page under Real-robot experiments"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, mechanism.flow-matching, acceleration.caching, evalenv.real-robot, task.grasping, task.pick-and-place, object.rigid-object, scenario.tabletop, datasource.real-world-data, datasource.robot-demonstrations, execution.closed-loop, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, release.demo-video]
  - label: "Physical dynamic placement · π₀.₅ · 30 trials"
    source: "§4.6, Fig. 7(b) and Table 5, pp. 7–8"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, task.pick-and-place, scenario.tabletop, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.37657/images/pipekv-progressive-refresh.webp
    alt:
      en: "A vision-language model encodes RGB views, instruction and state while an action expert denoises one action chunk."
      ko: "VLM이 여러 RGB 영상과 지시문, 로봇 상태를 처리하는 동안 action expert가 한 action chunk의 잡음을 제거하는 구조."
    caption:
      en: "Follow the blue region from left to right. At each step it spans more layers of the current observation. The orange layers still read the last planning cycle."
      ko: "왼쪽에서 오른쪽으로 갈수록 현재 관측을 읽는 파란색 영역이 늘어난다. 주황색으로 남은 층은 직전 계획 때의 관측을 읽는다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37657v1#page=4
  - image: /paper/p/2612.37657/images/pipekv-placement.webp
    alt:
      en: "A two-arm robot collects colored blocks in a tray and, in a second task, places a red block on a moving white board."
      ko: "양팔 로봇이 색 블록 세 개를 트레이에 담는 실험과 움직이는 흰 판에 빨간 블록을 놓는 실험."
    caption:
      en: "Compare the bottom row at 10 and 12 seconds. The board moves down in the image and the left arm follows it. The upper row shows the other task, where the robot moves the tray itself."
      ko: "아래 줄의 10초와 12초를 비교하면 흰 판이 화면 아래쪽으로 이동하고 왼팔이 그 움직임을 따라간다. 위쪽 과제에서는 로봇이 직접 트레이를 옮긴다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.37657v1#page=8
  - image: /paper/p/2612.37657/images/pipekv-cache-schedules.webp
    alt:
      en: "Four grids show the cache source for each pair of layers at ten successive denoising steps."
      ko: "네 가지 방식에서 denoising 10단계 동안 두 층씩 묶어 표시한 KV의 출처."
    caption:
      en: "The two grids on the right have equal blue area. Compare columns four and six to see when the shallow and deep layers start reading current KV."
      ko: "오른쪽 두 격자에서 파란색의 총면적은 같다. 네 번째와 여섯 번째 열에서 얕은 층과 깊은 층이 각각 언제 현재 KV를 읽기 시작하는지 비교해 보자."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37657v1#page=7
  - image: /paper/p/2612.37657/images/pipekv-perturbations.webp
    alt:
      en: "A radar chart compares π₀.₅ and PipeKV on seven types of perturbation in LIBERO-Plus."
      ko: "LIBERO-Plus의 일곱 가지 교란 조건에서 π₀.₅와 PipeKV의 success rate를 비교한 방사형 그래프."
    caption:
      en: "At the top, the camera axis shows the largest difference between all-current KV in green and PipeKV in red. The overall values below weight each episode equally."
      ko: "맨 위 Camera 축에서 초록색의 all-current KV와 빨간색의 PipeKV가 가장 크게 벌어진다. 하단의 전체 수치는 각 episode에 같은 가중치를 줬다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.37657v1#page=6
---

## At a Glance

- **Problem.** A robot holding a block can miss a moving board while its policy finishes encoding the scene and then generates the next motion.
- **Contribution.** PipeKV lets the action expert start with the previous observation. The backbone processes the new one concurrently.
- **Novelty.** A fixed schedule brings in two more layers of current keys and values per denoising step in π₀.₅. The authors train the expert on the same mixtures using pairs of observations.
- **Evidence.** With all ten steps, π₀.₅ p95 model latency fell from 176.83 to 127.49 ms on two RTX 3090s. On the physical moving board, success rose from 18/30 to 25/30.
- **Limitation.** The robot lost one success in 30 block storage trials. In simulation, changing the external camera viewpoint widened the gap in favor of using current observations throughout.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A board moves after pickup

At four seconds the left arm has picked up the red block. By ten seconds it is following a white board being moved externally. Compare the next two frames. The arm adjusts its aim at twelve seconds and leaves the block on the board at fourteen. Suppose the camera has just caught the board in a new position. Can the policy start working on the next motion before it finishes interpreting that image? [Fig. 7b](https://arxiv.org/pdf/2612.37657v1#page=8)

{% assign placement = page.figures[1] %}{% include paper-figure.html figure=placement lang="en" %}

Consider one planning cycle using the paper’s main π₀.₅ configuration. We can apply its rules to the board even though the photos give no timing trace of individual network calls.

A vision-language model (VLM) prepares the information that the **action expert** can consult. SigLIP and a projection turn multiple RGB views into visual tokens. The instruction and preprocessed robot state also become tokens. Each of 18 Gemma layers produces keys and values (KV) for these inputs. At a matching layer in the expert, a noisy action token uses a query to score the keys and retrieve information from the values. It can also attend to the other action tokens. Saving the input keys and values lets all ten passes of the expert consult them without encoding the image ten times. [§3.2](https://arxiv.org/pdf/2612.37657v1#page=3)

At episode reset, the controller clears its action queue and old caches. The first call initializes the cache and waits for the new observation at every layer. On the next call, the previous set of 18 KV pairs remains available. The encoder starts on the latest image on one CUDA stream while the expert starts refining a noisy sequence on another. [§3.5](https://arxiv.org/pdf/2612.37657v1#page=5)

### What step four can see

The **refresh frontier** counts how many layers, starting at layer one, read this cycle’s KV. For denoising step i the frontier is 2(i − 1). The other layers use the previous cycle’s KV, with the corresponding attention masks and positional information. Every step still runs the entire expert. [Fig. 2 and Eq. 1](https://arxiv.org/pdf/2612.37657v1#page=4)

| Denoising step | Current observation | Previous observation |
| --- | --- | --- |
| 1 | None | Layers 1–18 |
| 2 | Layers 1–2 | Layers 3–18 |
| 4 | Layers 1–6 | Layers 7–18 |
| 5 | Layers 1–8 | Layers 9–18 |
| 10 | Layers 1–18 | None |

Suppose the encoder has finished eight layers when step four starts. Layers seven and eight still read the old observation until step five. If the encoder has finished only five layers, step four waits for layer six. In a two-device setup, the encoder records the readiness event only after the required KV transfer finishes. Faster encoding can shorten a wait without changing what the expert reads. [§3.1](https://arxiv.org/pdf/2612.37657v1#page=3) · [Eq. 5](https://arxiv.org/pdf/2612.37657v1#page=5)

At each pass the expert projects the noisy actions into tokens and uses the denoising time to modulate their normalization through AdaRMSNorm. Its output projection predicts how the whole sequence should change per unit of denoising time. This is the velocity in flow matching. One Euler update moves the sequence along that field. Step five receives the result of step four, which can already reflect the earlier board position. Even an entirely current final pass has to work from this accumulated estimate. [§§3.2–3.3](https://arxiv.org/pdf/2612.37657v1#page=3)

### Teaching the expert that split

An expert trained with current KV everywhere has never had to reconcile two board positions within a pass. To practice with this mix, the authors take two observations from the same demonstration and clip the earlier index at the episode boundary. They encode each separately. For demonstration actions x, Gaussian noise ε and a sampled time t, the input is (1 − t)x + tε. The flow matching loss penalizes squared error between the predicted velocity and ε − x. With this convention t = 1 is noise. Denoising proceeds toward t = 0, so the Euler update uses a negative time increment. [Eqs. 3–4](https://arxiv.org/pdf/2612.37657v1#page=4)

That same t chooses the cache mixture. For example, at t = 0.7, rounding 10(1 − t) and adding one gives step four. Clipping this index to 1–10 keeps it in range. The training example now supplies six current layers and twelve historical ones, exactly the split the expert will encounter at that step. On LIBERO and LIBERO-Plus the visual encoder and VLM stay frozen. Only the expert and the action and time projections train for 10,000 updates, with effective batch size 32 and peak learning rate 0.0001. [§3.4](https://arxiv.org/pdf/2612.37657v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.37657v1#page=5)

### When can the arm see another move?

The call returns once both encoding and denoising finish. The current cache becomes history for the next plan. On LIBERO the output is a 50 × d action chunk, with d coordinates per command. The robot executes the first ten and replans from another observation. The ten numerical updates refine all 50 commands before execution begins. If the board moves again after image capture, advancing the frontier cannot reveal that move. A later observation has to capture it. [§3.5 and §4.1](https://arxiv.org/pdf/2612.37657v1#page=5)

The physical example ends with the block on the board. In selected baseline trials the block lands off the board or near its edge. They do not specify the scoring tolerance at the edge, a retry rule, or the physical execution horizon. Section 4.6 also leaves the arm and gripper models, camera mounts, action coordinates and units unspecified. [Selected recordings](https://wu-didi.github.io/PipeKV/#baseline-examples) · [§4.6](https://arxiv.org/pdf/2612.37657v1#page=8)

## Evidence

### Two ways to use exactly half the current KV

Count one read per layer per step. PipeKV uses current KV in 0 + 2 + … + 18 = 90 of 180 reads. V-AEFusion also uses 90. It spends the first five passes entirely on history and switches all 18 layers at step six. PipeKV already has six current layers at step four, yet at step six it has only ten. This trades earlier access at shallow layers for later access at deep ones. It also changes the wait at step six. A full switch requires the encoder to finish layer eighteen before that step can start. PipeKV can proceed as soon as step five and layer ten are both done. [Eq. 2](https://arxiv.org/pdf/2612.37657v1#page=4) · [§4.4](https://arxiv.org/pdf/2612.37657v1#page=7)

{% assign schedules = page.figures[2] %}{% include paper-figure.html figure=schedules lang="en" %}

The success and latency columns in [Table 4](https://arxiv.org/pdf/2612.37657v1#page=7) come from different experiments. For the success comparison, the authors adapted each model separately with equal training budgets. Each ran 50 trials per task across Spatial, Object, Goal and Long, or 500 episodes per suite. For latency, every schedule used the same π₀.₅ PipeKV checkpoint after 10,000 updates. The timing runs used identical observation pairs and noise, 20 warm-up iterations and CUDA Graphs, counting transfers and synchronization.

| KV schedule | LIBERO success over 2,000 simulated episodes | Offline p95 per call |
| --- | ---: | ---: |
| Current throughout | 97.00% | 176.84 ms |
| V-AEFusion, full switch | 93.75% | 149.79 ms |
| Layer-wise, no history | 91.30% | 127.41 ms |
| Layer-wise, decayed visual history | 96.20% | 127.71 ms |
| PipeKV | 96.45% | 127.90 ms |

PipeKV gained 2.70 percentage points over the full switch and took 21.89 ms less at p95. The success difference includes what each model learned under its schedule. The all-current control here scored 97.00%, leaving a 0.55-point gap. The 96.9% π₀.₅ entry in [Table 1](https://arxiv.org/pdf/2612.37657v1#page=5) is a separate literature comparison.

What if layers waiting their turn simply ignore the scene? Keeping only action-token self-attention there saved 0.49 ms against PipeKV and cost 5.15 points. Another variant averaged current and accumulated visual KV for the next cycle and kept just the most recent language and state KV. It finished 0.25 points below PipeKV. These controls favor keeping the last cycle available. They give little reason here to accumulate more visual history.

### Where the milliseconds went

[Figure 4 and Table 3](https://arxiv.org/pdf/2612.37657v1#page=6) time a separate comparison. Each call predicts 50 actions in ten passes. The 95th percentile describes the slower end of the model calls and excludes subsequent robot motion. For π₀.₅, §4.3 holds the weights, KV schedule and pass count fixed while changing whether encoding and denoising overlap. The authors used 200 adjacent observation pairs from 80 episodes, BF16, batch size one and CUDA Graphs.

| Model timing | Sequential p95 | PipeKV p95 | Reduction |
| --- | ---: | ---: | ---: |
| π₀.₅, two RTX 3090s | 176.83 ms | 127.49 ms | 27.9% |
| Fast-WAM, one GPU to two | 163.38 ms | 119.91 ms | 26.6% |

The [authors’ hardware notes](https://wu-didi.github.io/PipeKV/#animated-results) matter here. Fast-WAM changes the GPU count as well as switching from all-current sequential inference to PipeKV. Its 26.6% measures the combined change. For π₀.₅ the authors timed encoding alone at 118.94 ms and one expert pass at 5.77 ms. Adding those isolated timings gives 124.71 ms. The ten-pass call took only 2.78 ms more than that arithmetic reference. Table 3 gives no measured runtime for a one-pass policy.

### When history can mislead

In archived LIBERO demonstrations, visual keys ten frames apart had mean cosine similarity 0.958 at layer one and 0.896 at layer eighteen. Similarity of the values was 0.919 and 0.886. [Section 4.5](https://arxiv.org/pdf/2612.37657v1#page=7) describes 200 observations from 80 episodes. The [project plot](https://wu-didi.github.io/PipeKV/#temporal-kv) reports 176 matched pairs from 71 episodes, one point per episode mean. The sources leave the difference unexplained. A high average alone cannot establish that the cached features locate a moving target accurately.

{% assign robustness = page.figures[3] %}{% include paper-figure.html figure=robustness lang="en" %}

On LIBERO-Plus, both policies started from the same public LeRobot π₀.₅ LIBERO weights. Across [10,010 valid paired episodes](https://wu-didi.github.io/PipeKV/#animated-results) in seven perturbation groups, episode-weighted success fell 4.42 points from 86.09% with current KV to 81.67% with PipeKV. Camera changes produced the largest gap at 11.82 points, 69.48% versus 57.66%. Both observations within an episode shared the altered viewpoint. The authors suggest that harder localization combined with stale features may introduce an early error that later passes cannot fully repair. [§4.2](https://arxiv.org/pdf/2612.37657v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.37657v1#page=6)

### Back to the moving board

Fast-WAM uses a video diffusion backbone to encode the observation without generating future video at inference. Its simulated bimanual benchmark follows the published Clean and Random protocol. The paper gives no trial count there. The two physical tasks use π₀.₅ as the reference, RTX 3090 inference and 30 independent trials per method per task. [Table 2](https://arxiv.org/pdf/2612.37657v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.37657v1#page=8) · [Trial counts](https://wu-didi.github.io/PipeKV/#realworld)

| Setting and task | Reference success | PipeKV success | Change in points |
| --- | ---: | ---: | ---: |
| Simulation, RoboTwin 2.0, Fast-WAM overall | 91.80% | 91.06% | −0.74 |
| Real, block storage, 200 demonstrations | 28/30 (93.33%) | 27/30 (90.00%) | −3.33 |
| Real, moving board, 300 demonstrations | 18/30 (60.00%) | 25/30 (83.33%) | +23.33 |

On RoboTwin, Clean moved from 91.88% to 91.52% and Random from 91.78% to 90.60%. In storage the right arm moved the tray and the left deposited red, blue and yellow blocks in sequence. Only the moving board required following a target displaced by an outside actor after pickup. The extra seven successes all came from that task. Relative to storage, both coordination demands and training data also changed.

## Further Analysis

I would reuse PipeKV’s equal-share comparison to test when an action expert needs current features. In my reading, [Table 5](https://arxiv.org/pdf/2612.37657v1#page=8) leaves the contribution of a faster response to those seven placements unresolved because adaptation and execution both change.

**Proposed check.** Replay matched board motions on the same hardware with the same PipeKV checkpoint, alternating immediate command release with a delay calibrated to the sequential call times. Measure the block’s distance from the target as the gripper opens and count successful placements in both groups.

### Related Papers

- [How OxyGen shares one observation cache between action and language requests (in Korean)](/paper/inference/oxygen/)
- [How a π₀.₅ controller overlaps inference with physical motion on an SO101](/paper/p/2612.12567/)
- [How WM-Horizon uses attention to choose how many commands to execute before looking again](/paper/p/2612.24268/)
- [How TacFRS uses touch to revise a command during execution of a π₀.₅ plan](/paper/p/2612.30045/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 블록을 쥔 채 새 영상을 끝까지 처리하고 나서 다음 동작을 계산하면, 그사이 블록을 놓을 판이 움직일 수 있다.
- **기여.** PipeKV는 backbone이 새 관측을 처리하는 동안 action expert가 직전 관측을 바탕으로 동작을 계산하게 한다.
- **Novelty.** π₀.₅에서는 denoising이 한 단계 진행될 때마다 현재 관측의 key와 value를 읽는 층이 두 개씩 늘어난다. 학습할 때도 두 시점의 관측을 같은 규칙으로 섞는다.
- **검증.** RTX 3090 두 장에서 denoising 10단계를 유지하면서 π₀.₅의 p95 inference 시간이 176.83 ms에서 127.49 ms로 줄었다. 움직이는 판에 블록을 놓는 실물 실험에서는 성공 횟수가 18/30에서 25/30으로 늘었다.
- **한계.** 실물 블록 정리에서는 30회 중 성공이 한 번 줄었다. 시뮬레이션에서 외부 카메라 시점을 바꿨을 때는 현재 관측만 쓰는 방식보다 성공률이 11.82%p 낮았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 블록을 집은 뒤 판이 움직이면

왼팔이 4초에 빨간 블록을 집는다. 10초에는 외부에서 움직이는 흰 판을 따라간다. 그다음 두 장을 보면 12초에 왼팔이 블록을 내려놓을 위치를 조정하고, 14초에는 블록이 판 위에 놓여 있다. 카메라에 방금 판의 새 위치가 찍혔다고 하자. 이 영상을 끝까지 해석하기 전에 다음 동작을 계산하기 시작해도 될까? [Fig. 7b](https://arxiv.org/pdf/2612.37657v1#page=8)

{% assign placement = page.figures[1] %}{% include paper-figure.html figure=placement lang="ko" %}

논문의 기본 π₀.₅ 설정으로 한 번의 계획이 만들어지는 과정을 따라가 보자. 아래는 논문의 계산 규칙을 판이 움직이는 상황에 적용한 예다. 사진만으로 개별 inference 호출 시점을 알 수는 없다.

Vision-language model(VLM)은 동작을 생성하는 **action expert**가 참조할 정보를 준비한다. SigLIP과 projection layer가 여러 각도에서 찍은 RGB 영상을 visual token으로 바꾼다. 지시문과 전처리한 로봇 상태도 token으로 만든다. Gemma의 18개 층은 각각 이 입력의 key와 value(KV)를 계산한다. Action expert의 같은 층에서는 잡음이 섞인 action token의 query를 각 key와 비교한 뒤, 관련성이 클수록 해당 value에 더 큰 가중치를 준다. 다른 action token도 참조할 수 있다. 입력의 KV를 저장해 두면 expert를 열 번 실행해도 같은 영상을 열 번 처리할 필요가 없다. [§3.2](https://arxiv.org/pdf/2612.37657v1#page=3)

새 episode를 시작하면 controller가 대기 중인 명령과 이전 KV cache를 비운다. 첫 호출은 모든 층에서 새 관측을 쓰며 cache를 초기화하는 시간도 든다. 두 번째 호출부터는 직전에 계산한 18개 층의 KV가 남아 있다. 한 CUDA stream에서는 encoder가 최신 영상을 처리하고, 다른 stream에서는 expert가 잡음에서 출발해 동작을 다듬기 시작한다. [§3.5](https://arxiv.org/pdf/2612.37657v1#page=5)

### 네 번째 단계에서는 무엇을 볼 수 있나

**Refresh frontier**는 1층부터 몇 층까지 이번 관측의 KV를 읽을지 나타낸다. Denoising의 i번째 단계에서는 2(i − 1)개 층이 현재 KV를 읽는다. 나머지 층은 직전 계획 때의 KV를 읽는다. 어느 쪽이든 해당 KV와 짝이 맞는 attention mask와 위치 정보를 사용한다. 매 단계에서 expert의 모든 층을 실행한다. [Fig. 2와 식 1](https://arxiv.org/pdf/2612.37657v1#page=4)

| Denoising 단계 | 현재 관측 | 직전 관측 |
| --- | --- | --- |
| 1 | 없음 | 1–18층 |
| 2 | 1–2층 | 3–18층 |
| 4 | 1–6층 | 7–18층 |
| 5 | 1–8층 | 9–18층 |
| 10 | 1–18층 | 없음 |

네 번째 단계를 시작할 때 encoder가 이미 8층까지 계산했다고 하자. 그래도 7층과 8층은 네 번째 단계까지 직전 관측을 읽고 다섯 번째 단계에서야 현재 관측을 읽는다. 반대로 5층까지만 준비됐다면 네 번째 단계는 6층의 KV가 올 때까지 기다린다. 장치 두 대에 계산을 나눴다면 해당 KV의 전송까지 끝나야 encoder가 준비 완료 신호를 기록한다. Encoder가 빨라지면 대기 시간은 줄어도 각 층이 읽는 관측은 그대로다. [§3.1](https://arxiv.org/pdf/2612.37657v1#page=3) · [식 5](https://arxiv.org/pdf/2612.37657v1#page=5)

Expert는 잡음이 섞인 action을 token으로 바꾸고 AdaRMSNorm을 통해 denoising 시점에 따라 정규화를 조절한다. 마지막 projection은 denoising 시간이 한 단위 변할 때 동작열 전체가 얼마나 바뀌어야 하는지 예측한다. 이것이 flow matching의 velocity다. 이 값으로 Euler 적분을 한 번 하면 다음 단계의 입력이 된다. 다섯 번째 단계가 받는 동작열에는 직전 관측에 찍힌 판의 위치가 이미 반영됐을 수 있다. 마지막 단계에서 18개 층 모두 현재 KV를 읽더라도 앞서 계산한 동작열에서 출발한다는 점이 중요하다. [§§3.2–3.3](https://arxiv.org/pdf/2612.37657v1#page=3)

### 학습할 때도 같은 여섯 층을 고르는 방법

모든 층에서 현재 KV만 쓰며 학습한 expert는 한 번 계산하는 동안 서로 다른 두 위치에 나타나는 판을 본 적이 없다. 이런 입력에도 익숙해지도록 저자들은 한 시연 안에서 두 시점의 관측을 고른다. 과거 시점이 episode 시작보다 앞서면 첫 관측으로 제한한다. 두 관측은 따로 인코딩한다. 시연 동작열을 x, Gaussian noise를 ε, 표본으로 뽑은 시간을 t라 하면 입력은 (1 − t)x + tε다. Flow matching loss는 예측한 velocity와 목표값 ε − x 사이의 제곱 오차다. 이 표기에서는 t = 1이 잡음이다. Denoising은 t = 0 쪽으로 진행하므로 Euler 적분에 음의 시간 간격을 쓴다. [식 3–4](https://arxiv.org/pdf/2612.37657v1#page=4)

같은 t로 KV를 어떻게 섞을지도 정한다. 예를 들어 t = 0.7이면 10(1 − t)를 반올림하고 1을 더한 값이 4다. 이렇게 구한 단계 번호를 1에서 10 사이로 제한한다. 이 예에서는 6개 층이 현재 관측을, 12개 층이 과거 관측을 읽는다. 실행 중 네 번째 단계에서 expert가 만날 조합과 같다. LIBERO와 LIBERO-Plus에서는 visual encoder와 VLM을 동결하고 expert와 action 및 시간 입력을 변환하는 projection layer만 10,000번 업데이트했다. Effective batch size는 32, 최대 learning rate는 0.0001이었다. [§3.4](https://arxiv.org/pdf/2612.37657v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.37657v1#page=5)

### 판이 한 번 더 움직이면 언제 알 수 있나

영상 처리와 denoising이 모두 끝나면 호출이 끝난다. 이번에 계산한 KV는 다음 계획에서 과거 KV가 된다. LIBERO에서 한 명령을 d개 값으로 표현한다면 한 번에 출력하는 action chunk의 크기는 50 × d다. 로봇은 처음 10개 명령을 실행한 뒤 다시 관측하고 계획한다. 앞서 설명한 적분 10단계는 로봇이 움직이기 전에 명령 50개 전체를 다듬는 과정이다. 카메라가 영상을 찍은 직후에 판이 한 번 더 움직였다면 frontier가 아무리 전진해도 그 움직임은 보이지 않는다. 다음 관측에 새 위치가 찍혀야 한다. [§3.5와 §4.1](https://arxiv.org/pdf/2612.37657v1#page=5)

사진 속 실험은 판 위에 블록을 내려놓으며 끝난다. 저자들은 baseline이 블록을 판 밖이나 가장자리에 놓은 영상도 공개했다. 가장자리에서 어디까지 성공으로 인정하는지, 실패하면 다시 시도하는지, 실물에서는 몇 개의 명령을 실행하고 다시 관측하는지는 밝히지 않았다. §4.6에는 실물 팔과 그리퍼의 모델명, 카메라 설치 위치, 명령의 좌표계와 단위도 나오지 않는다. [실물 영상](https://wu-didi.github.io/PipeKV/#baseline-examples) · [§4.6](https://arxiv.org/pdf/2612.37657v1#page=8)

## 검증 결과

### 현재 KV를 정확히 절반씩 쓰는 두 방식

각 단계에서 한 층이 KV를 읽는 것을 한 번으로 세자. PipeKV는 총 180번 중 0 + 2 + … + 18 = 90번 현재 KV를 읽는다. V-AEFusion도 90번이다. 처음 다섯 단계는 전부 과거 KV를 쓰고 여섯 번째 단계에서 18개 층을 모두 바꾼다. PipeKV는 네 번째 단계에 이미 6개 층에서 현재 KV를 쓰지만 여섯 번째 단계에도 10개 층에서만 쓴다. 얕은 층에서 새 정보를 일찍 받는 대신 깊은 층에서는 더 늦게 받는 셈이다. 여섯 번째 단계에서 대기 시간도 달라질 수 있다. 한꺼번에 교체하는 방식은 encoder가 18층의 계산을 마쳐야 시작할 수 있다. PipeKV는 다섯 번째 단계가 끝나고 10층의 KV만 준비되면 진행할 수 있다. [식 2](https://arxiv.org/pdf/2612.37657v1#page=4) · [§4.4](https://arxiv.org/pdf/2612.37657v1#page=7)

{% assign schedules = page.figures[2] %}{% include paper-figure.html figure=schedules lang="ko" %}

[Table 4](https://arxiv.org/pdf/2612.37657v1#page=7)의 성공률과 지연 시간은 서로 다른 실험에서 얻었다. Success rate는 학습 예산을 맞추고 각 방식에 맞게 모델을 따로 학습해 측정했다. Spatial, Object, Goal, Long 네 묶음에서 과제당 50회, 묶음당 500회씩 평가했다. 지연을 측정할 때는 10,000번 업데이트한 π₀.₅ PipeKV checkpoint 하나로 모든 방식을 실행했다. 같은 관측 쌍과 잡음을 입력하고 20회 예열한 뒤 CUDA Graphs로 실행했으며 KV 전송과 동기화 시간도 포함했다.

| KV 사용 방식 | LIBERO 시뮬레이션 2,000회 success rate | 오프라인 호출당 p95 |
| --- | ---: | ---: |
| 전체 단계에서 현재 KV 사용 | 97.00% | 176.84 ms |
| V-AEFusion, 한꺼번에 교체 | 93.75% | 149.79 ms |
| 층별 교체, 과거 KV 제거 | 91.30% | 127.41 ms |
| 층별 교체, 이전 영상의 KV 누적 | 96.20% | 127.71 ms |
| PipeKV | 96.45% | 127.90 ms |

PipeKV는 한꺼번에 교체하는 방식보다 success rate가 2.70%p 높고 p95는 21.89 ms 짧았다. 성공률 차이에는 각 모델이 해당 규칙으로 학습한 효과도 들어 있다. 이 실험에서 현재 KV만 쓰는 대조군은 97.00%로 PipeKV보다 0.55%p 높았다. [Table 1](https://arxiv.org/pdf/2612.37657v1#page=5)의 π₀.₅ 96.9%는 선행 논문에서 가져온 별도 비교값이다.

아직 교체할 차례가 오지 않은 층에서 관측을 아예 빼면 어떨까? 그 층에 action token끼리의 self-attention만 남기자 PipeKV보다 0.49 ms 빨라졌지만 성공률은 5.15%p 낮아졌다. 반대로 다음 호출을 위해 영상 KV는 누적한 과거 값과 현재 값의 평균으로 저장하고, 언어와 상태 KV는 직전 것만 남긴 조건도 있다. 이때는 PipeKV보다 0.25%p 낮았다. 직전 관측을 남기는 효과는 컸지만 그보다 오래된 영상을 누적하는 이득은 보이지 않았다.

### 49 ms를 어디에서 줄였나

[Fig. 4와 Table 3](https://arxiv.org/pdf/2612.37657v1#page=6)은 별도의 시간 측정 결과다. 모든 조건에서 한 번 호출하면 10단계를 거쳐 명령 50개를 예측한다. p95는 모델 호출 시간의 95번째 백분위수다. 로봇이 실제로 명령을 수행하는 시간은 제외한다. §4.3의 π₀.₅ 비교는 가중치와 KV를 섞는 순서, expert 실행 횟수를 고정하고 영상 처리와 동작 계산을 겹쳐 실행할지만 바꿨다. 80개 episode에서 가져온 인접 관측 200쌍을 BF16, batch size 1, CUDA Graphs로 처리했다.

| 모델과 측정 조건 | 순차 실행 p95 | PipeKV p95 | 단축률 |
| --- | ---: | ---: | ---: |
| π₀.₅, RTX 3090 두 장 | 176.83 ms | 127.49 ms | 27.9% |
| Fast-WAM, GPU 한 장에서 두 장으로 변경 | 163.38 ms | 119.91 ms | 26.6% |

[저자들이 공개한 GPU 구성](https://wu-didi.github.io/PipeKV/#animated-results)을 보면 두 모델의 비교 조건이 다르다. Fast-WAM은 현재 KV만 쓰는 순차 실행에서 PipeKV로 바꾸면서 GPU도 한 장 늘렸다. 26.6%에는 두 변화가 모두 반영됐다. π₀.₅에서는 영상과 지시문 등을 인코딩하는 데 118.94 ms, expert를 한 번 실행하는 데 5.77 ms가 걸렸다. 따로 잰 두 값을 더하면 124.71 ms다. Expert를 열 번 실행한 실제 호출은 이 합보다 2.78 ms 더 걸렸다. 124.71 ms는 두 연산을 따로 측정해 더한 참고값이므로 한 단계짜리 policy의 실측치로 쓰면 안 된다.

### 직전 관측만 믿기 어려운 조건

저장된 LIBERO 시연에서 10프레임 간격의 영상끼리 비교했을 때, key의 평균 cosine similarity는 1층에서 0.958, 18층에서 0.896이었다. Value는 각각 0.919와 0.886이었다. [§4.5](https://arxiv.org/pdf/2612.37657v1#page=7)는 80개 episode의 관측 200개를 설명한다. [프로젝트 페이지의 그래프](https://wu-didi.github.io/PipeKV/#temporal-kv)는 71개 episode의 176쌍을 썼고 각 점은 episode 평균이라고 적었다. 두 표본 수가 다른 이유는 밝히지 않았다. 평균 유사도가 높다는 사실만으로 움직이는 표적의 위치를 정확히 짚을 수 있다고 보기는 어렵다.

{% assign robustness = page.figures[3] %}{% include paper-figure.html figure=robustness lang="ko" %}

LIBERO-Plus에서 두 policy는 같은 LeRobot π₀.₅ LIBERO 공개 가중치에서 출발했다. 일곱 가지 교란 조건에서 [유효한 10,010개 episode를 짝지어 비교](https://wu-didi.github.io/PipeKV/#animated-results)하고 episode마다 같은 가중치를 주면, 현재 KV만 쓸 때 86.09%였던 성공률이 PipeKV에서 81.67%로 4.42%p 낮아졌다. 외부 카메라 시점을 바꿨을 때 두 방식의 성공률은 69.48%와 57.66%로, 11.82%p의 가장 큰 차이를 보였다. 각 episode에서는 카메라 위치나 방향을 바꿔 둔 채로 과거와 현재 관측을 모두 찍었다. 저자들은 위치를 가늠하기 어려운 시점에서 오래된 정보까지 쓰면 초기에 생긴 오차를 후반 단계에서 다 고치기 어려울 수 있다고 해석했다. [§4.2](https://arxiv.org/pdf/2612.37657v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.37657v1#page=6)

### 다시 움직이는 판으로

Fast-WAM은 video diffusion backbone으로 관측을 처리하고 inference 때는 미래 영상을 생성하지 않는다. 시뮬레이션 양팔 조작은 기존 Fast-WAM의 Clean과 Random 평가 절차를 따랐다. 이 논문에는 해당 실험의 시행 횟수가 없다. 실물 두 과제에서는 π₀.₅를 기준으로 RTX 3090에서 inference를 수행하고, 과제별로 각 방법을 30회씩 독립적으로 평가했다. [Table 2](https://arxiv.org/pdf/2612.37657v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.37657v1#page=8) · [실물 성공 횟수](https://wu-didi.github.io/PipeKV/#realworld)

| 환경과 과제 | 기준 success rate | PipeKV success rate | 차이 |
| --- | ---: | ---: | ---: |
| 시뮬레이션, RoboTwin 2.0, Fast-WAM 전체 | 91.80% | 91.06% | −0.74%p |
| 실물 블록 정리, 시연 200개 | 28/30 (93.33%) | 27/30 (90.00%) | −3.33%p |
| 실물 이동 표적, 시연 300개 | 18/30 (60.00%) | 25/30 (83.33%) | +23.33%p |

RoboTwin에서 Clean은 91.88%에서 91.52%로, Random은 91.78%에서 90.60%로 바뀌었다. 실물 블록 정리에서는 오른팔이 트레이를 옮기고 왼팔이 빨강, 파랑, 노랑 블록을 차례로 담았다. 블록을 집은 뒤 외부에서 움직인 표적을 따라가야 하는 쪽은 두 번째 과제뿐이었다. 일곱 번 더 성공했다는 결과는 이 과제에서 나왔다. 두 실물 과제는 양팔을 함께 써야 하는지, 학습에 시연을 몇 개 썼는지도 다르다.

## 추가 분석

Action expert가 어느 시점에 새 정보를 필요로 하는지 알아보려면 PipeKV처럼 현재 KV의 사용 비율을 맞추고 순서를 바꿔 볼 만하다. 필자가 보기에 [Table 5](https://arxiv.org/pdf/2612.37657v1#page=8)는 학습 조건과 실행 방식이 함께 바뀌어 일곱 번의 추가 성공 중 몇 번이 응답 시간 단축 덕분인지 가리기 어렵다.

**확인 제안.** 같은 장비와 PipeKV checkpoint로 동일한 판의 움직임을 재현하고, 계산 직후 명령을 보내는 조건과 순차 실행의 호출 시간에 맞춰 늦게 보내는 조건을 번갈아 시험한다. 블록을 놓는 순간 표적에서 벗어난 거리와 최종 성공 횟수를 두 조건에서 함께 측정한다.

### 관련 논문

- [OxyGen은 동작 생성과 언어 요청이 한 관측의 KV를 어떻게 공유하는가](/paper/inference/oxygen/)
- [SO101에서 π₀.₅의 inference와 로봇의 실제 동작을 겹쳐 실행한 실험](/paper/p/2612.12567/)
- [WM-Horizon이 attention으로 다음 관측까지 실행할 명령 수를 고르는 방법](/paper/p/2612.24268/)
- [TacFRS가 π₀.₅의 계획을 실행하는 도중 촉각으로 명령을 고치는 방법](/paper/p/2612.30045/)
