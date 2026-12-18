---
layout: paper-brief
nav_exclude: true
section: paper
title: "Done or Gone Wrong, at a Glance: An Online Judge for Closed-Loop Embodied Agents"
description: "Glancer caught 24 of 27 severe failures in robot videos. Why did false alarms affect 18 clean runs at a fixed threshold and only three in a threshold sweep?"
paper_id: "arxiv:2612.24607"
permalink: /paper/p/2612.24607/
comment_id: paper-2612.24607
date: 2026-12-18
published_on: 2026-12-15
language: en
comments: true
authors: ["Xudong Li", "Wenqi Guo", "Yingxiang Xu", "Xueyuan Wei", "Kaiwen Song", "Xijie Yang", "Junting Dong", "Haoyu Guo", "Chunhua Shen", "Mulin Yu", "Tao Lu"]
affiliations: ["Shanghai Artificial Intelligence Laboratory", "Fudan University", "Tsinghua University", "Zhejiang University", "University of Science and Technology of China"]
venue: "arXiv preprint (cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24607v1
aliases: ["Glancer", "Glancer-4B", "Glancer-Anomaly-50K"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24607v1
  - label: Project and videos
    url: https://jackie-li-0228.github.io/glancer-page/
  - label: Code
    url: https://github.com/Jackie-Li-0228/Glancer
  - label: Glancer-4B weights
    url: https://huggingface.co/AlexLi0228/Glancer-4B
  - label: Glancer-Anomaly-50K
    url: https://huggingface.co/datasets/AlexLi0228/Glancer-Anomaly-50K
summary: "Glancer caught 24 of 27 severe failures on recorded robot runs at a fixed threshold, with false alarms on 18 of 126 clean runs. A separate threshold sweep reduced that count to three at the same recall."
summary_ko: "Glancer는 실제 로봇의 녹화 영상에 고정 임계값을 적용해 중대 실패 27건 중 24건을 감지했고 정상 실행 126회 중 18회에 오경보를 냈다. 임계값을 바꿔 가며 같은 recall에 맞추면 오경보가 난 실행은 3회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.failure-detection, topic.embodied-ai, topic.robot-manipulation, contribution.method, contribution.model, contribution.dataset, artifact.dataset-release, role.verifier, goal.control-responsiveness, goal.generalization]
featured_tags: [topic.failure-detection, role.verifier, acceleration.caching, agent.failure-recovery, evalenv.offline-replay]
conditions:
  - label: "Glancer · Qwen3.5-4B LoRA · one probability per visual query"
    source: "§§3.1–3.3, Fig. 2, Eqs. 1–2, Appendices C.1 and E.4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.lora, trainstage.fine-tuning, learning.supervised-learning, transfer.distillation, inference.single-step, inference.deterministic, taskgen.classification, modality.language, traincoverage.multi-task-training, traincoverage.multi-domain-training, repro.hyperparameters]
    sensors:
      - [modality.rgb, use.verifier-input, stage.training-and-inference]
  - label: "Completion pairs from eleven sources · nine robot datasets and two egocentric video datasets"
    source: "§3.2, Table 1, Appendix B.1 and Table S8"
    tags: [resourcerole.fine-tuning-source, datasource.human-video, datasetname.rh20t, bench.robodojo, bench.robotwin-2-0, dataunit.video-clip, alignment.paired, annotation.language-instruction, annotation.success-label]
    sensors:
      - [modality.rgb, cameraview.egocentric, use.verifier-input]
  - label: "Anomaly training pairs · RoboDojo and new policy rollouts in RoboTwin 2.0 and RoboCasa"
    source: "§3.2, Appendix B.1, Tables S5 and S7"
    tags: [resourcerole.introduced, resourcerole.fine-tuning-source, datasource.simulation-data, collectionmethod.policy-rollouts, family.vla, modelname.pi0, modelname.pi0-5, bench.robotwin-2-0, bench.robodojo, annotation.pseudo-label, dataunit.episode, dataunit.video-clip, alignment.paired]
  - label: "Blind audit of 500 eight-frame windows"
    source: "Appendix B.1 and Table S6"
    tags: [resourcerole.audited-resource, collectionmethod.human-annotation, protocol.manual-rating, dataquality.annotation-agreement, dataquality.label-quality, statistics.confidence-interval]
  - label: "Glancer · offline completion and anomaly questions · held-out videos, tasks and sources"
    source: "§§4.1–4.2, Tables 2–4 and S2–S4"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, exposure.in-distribution, exposure.out-of-distribution, bench.libero, bench.robodojo, bench.robotwin-2-0, unseen.unseen-task, split.task-split, taskgen.classification, evalcoverage.multi-task-evaluation, dataunit.video-clip]
  - label: "Unadapted Qwen3.5-4B, other decision models and VLMs · same offline queries"
    source: "Tables 3–4 and Appendix C.2"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.offline-replay, protocol.offline-evaluation, probe.matched-baseline, taskgen.classification]
  - label: "Robometer · success head and progress trend on recorded video"
    source: "§4.1, Appendix C.2 and Tables S10–S11"
    tags: [methodrole.baseline, role.reward-model, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "Training mix and model size · one change per 12,000-step run"
    source: "Table 5, Appendix D.1 and Table S13"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.offline-replay, protocol.offline-evaluation, statistics.confidence-interval, bench.libero, bench.robodojo, bench.robotwin-2-0]
  - label: "Single A800 · standalone and streaming at training resolution"
    source: "§3.4, Appendix C.3 and Table S12"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, acceleration.caching, goal.inference-acceleration, metric.latency, metric.throughput]
  - label: "ARX AC-One recordings · zero-shot Glancer alarms on Luminol Experiment, Toast Bread and Get a Drink"
    source: "§4.4, Figs. 4–5 and Table 6"
    tags: [methodrole.proposed-method, datasource.real-world-data, evalenv.offline-replay, protocol.offline-evaluation, collectionmethod.policy-rollouts, collectionmethod.human-annotation, exposure.zero-shot, unseen.unseen-task, transfer.sim-to-real, transfer.cross-embodiment-transfer, evalcoverage.multi-task-evaluation]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "ARX AC-One recordings · local VLMs and Robometer under the same temporal alarm rule"
    source: "§4.4, Fig. 4 and Table 6"
    tags: [methodrole.baseline, datasource.real-world-data, evalenv.offline-replay, protocol.offline-evaluation, probe.matched-baseline]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "CaP-X · Glancer with GPT-6 Astra · Stack and Restack on a simulated Franka Panda"
    source: "§4.5.1, Table 7 and Appendix E.1"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.tool-use, agent.replanning, agent.failure-recovery, action.policy-code, execution.event-triggered-control, execution.closed-loop, evalenv.simulation, envframework.robosuite, armmodel.franka-panda, armcount.single-arm, embodiment.fixed-base-arm, task.pick-and-place, object.rigid-object, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, unseen.unseen-task, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input, use.planner-input]
  - label: "CaP-X · unmonitored code on Stack and Restack"
    source: "Table 7, None row and Appendix E.1"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, envframework.robosuite, armmodel.franka-panda, execution.open-loop, metric.success-rate]
  - label: "CaP-X · Valen-4B thresholds 0.5 and 0.8"
    source: "Table 7 and Appendix E.1"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, envframework.robosuite, armmodel.franka-panda, agent.replanning, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input]
  - label: "RoboDyna LoadTrain · simulated UR5 · Glancer release at 10 Hz"
    source: "§4.5.2, Table 8 and Appendix E.2"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.single-arm, execution.event-triggered-control, protocol.closed-loop-rollout, exposure.zero-shot, unseen.unseen-task, object.rigid-object, statistics.multiple-seeds, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input]
  - label: "LoadTrain · one or two confirmations at 10, 5, 2 and 1 Hz"
    source: "Table 8 and Appendix E.2"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate, metric.latency]
  - label: "LoadTrain · fixed timer, oracle, periodic GPT-6 Astra and local judges"
    source: "Table 8 and Appendix E.2"
    tags: [methodrole.baseline, evalenv.simulation, statistics.multiple-seeds, metric.success-rate]
  - label: "LIBERO-10 · Glancer gates Qwen3.8-27B planning for a π0.5 policy"
    source: "§4.5.3, Appendix E.3 and Table S15"
    tags: [methodrole.proposed-method, family.vla, modelname.pi0-5, system.hierarchical-policy, agent.subgoal-planning, execution.event-triggered-control, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, goal.compute-efficiency, exposure.zero-shot]
  - label: "LIBERO-10 · Qwen3.8-27B planner inputs shared by all four arms"
    source: "Appendix E.3"
    tags: [role.planner, modelname.qwen, family.vlm, evalenv.simulation, bench.libero, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.planner-input]
  - label: "LIBERO-10 · periodic planner calls every 1, 3 or 5 seconds"
    source: "Appendix E.3 and Table S15"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, system.hierarchical-policy, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Glancer training, evaluation and inference code, model weights and anomaly corpus"
    source: "Appendix F, authors’ GitHub repository and Hugging Face releases"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.open-data, access.public-download, repro.evaluation-script]
figures:
  - image: /paper/p/2612.24607/images/query-windows.webp
    alt:
      en: "Two sequences for completion on the left and two for normal motion and a falling stack on the right."
      ko: "왼쪽은 같은 subtask의 진행 중과 완료 장면, 오른쪽은 정상 동작과 블록이 무너진 장면이다."
    caption:
      en: "Read each strip toward the current frame. Completion rises from 0.01 to 0.98 across the left examples. The right strips display four of the eight frames that enter each anomaly query."
      ko: "각 줄의 마지막 장이 현재 시점이다. 왼쪽 두 예시에서 완료 확률은 0.01에서 0.98로 오른다. 오른쪽은 이상 판정에 넣은 8장 중 4장씩만 보여 준다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.24607v1#page=5
  - image: /paper/p/2612.24607/images/toast-alarm.webp
    alt:
      en: "ARX AC-One head-camera checks show a liquid spill, a slice falling from a toaster and a cup slipping from the gripper."
      ko: "ARX AC-One의 head camera로 본 액체 유출, 토스터 밖으로 떨어진 빵, gripper에서 미끄러진 컵."
    caption:
      en: "Each column ends a new check. In the middle row the bread is already on the table at +0.4 s. The red border at +0.9 s marks the second qualifying score under Rule A."
      ko: "각 열은 판정에 쓴 영상의 마지막 프레임이다. 가운데 줄에서 빵은 +0.4초에 이미 탁자 위에 있다. Rule A에서 두 번째로 기준을 넘긴 +0.9초에 빨간 테두리가 생긴다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.24607v1#page=9
  - image: /paper/p/2612.24607/images/alarm-thresholds.png
    alt:
      en: "Threshold sweeps for 27 severe events on the left and all 54 events on the right, plotted against false alarms on 126 clean runs."
      ko: "정상 실행 126회의 오경보 비율과 중대 실패 27건 및 전체 실패 54건의 검출률을 비교한 임계값 곡선."
    caption:
      en: "On the left, follow the blue curve at the height of the circular marker. The same severe-event recall is possible farther left, where fewer clean runs trigger an alarm. Squares mark Rule B."
      ko: "왼쪽 패널의 파란 곡선에서 원과 같은 높이를 따라 왼쪽으로 가면 중대 실패 검출률이 같아도 오경보가 나는 정상 실행은 줄어든다. 사각형은 Rule B다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.24607v1#page=8
---

## At a Glance

- **Problem.** A gripper can be moving normally with a task still unfinished. An agent that mistakes slow progress for failure may interrupt a perfectly good motion.
- **Contribution.** Glancer gives a robot two checks it can run on recent RGB frames. One asks whether a subtask is complete. The other looks for visible evidence of trouble.
- **Novelty.** One 4B model scores the two answer options for each question in a single pass. Matching failure clips to successful policy runs teaches it what ordinary motion looks like.
- **Evidence.** On recorded ARX AC-One runs, a strict alarm rule caught 24 of 27 severe events and flagged 18 of 126 clean runs. In a separate simulated Restack test, a planner with Glancer succeeded in 22 of 100 episodes, up from zero.
- **Limitation.** A camera can miss a slip hidden inside a grasp. The physical robot study measured detection on recordings, leaving the effect of acting on those alarms untested on hardware.

{% assign windows = page.figures[0] %}{% include paper-figure.html figure=windows lang="en" %}

## Mechanism

### Why the toast alarm waits until the bread is on the table

A slice of bread falls out of a toaster. In the middle row of [Figure 5](https://arxiv.org/pdf/2612.24607v1#page=9), the robot’s head camera already shows the slice beside the toaster when the judge assigns a score of 0.98. The alarm comes half a second later. To see where that delay comes from, separate three decisions. Which images belong in a question? What does the score mean? When is the evidence strong enough to interrupt a running program?

Glancer reads only frames available by the instant of the check. Its input also specifies the question type and gives the relevant text. The two questions use different amounts of history. They share model weights, and each forward pass returns a single score. The judge can work with a policy whose actions, joint measurements and hidden states it has never seen. [§3.1](https://arxiv.org/pdf/2612.24607v1#page=4) · [Prompt templates](https://arxiv.org/pdf/2612.24607v1#page=25)

| Question | Text context | RGB frames ending now | Positive answer |
| --- | --- | --- | --- |
| Completion | Task when available, earlier subtasks in order, current subtask | Four per view at 0.5 s intervals, spanning 1.5 s | The current subtask is complete |
| Anomaly | Task goal | Eight at 0.25 s intervals, spanning 1.75 s | A visible execution error is present |

A slow approach can score low on both questions. For Toast Bread, the anomaly question asks whether the motion has visibly gone wrong. The model reads the current frame and seven earlier ones. At the answer position it takes the two vocabulary logits for A and B. If the positive option has logit z₊ and the other has logit z₋, the score is exp(z₊) / (exp(z₊) + exp(z₋)). In the example prompts, B means complete and A means anomaly. Offline tests randomize the order, so the reader must track the meaning of each option. No explanation needs to be generated or parsed. [Eqs. 1–2](https://arxiv.org/pdf/2612.24607v1#page=5) · [Appendix C.2](https://arxiv.org/pdf/2612.24607v1#page=18)

The authors replayed 640 × 480 head-camera footage, advancing the query by 0.5 s at a time. Each new check shares six of its eight frames with the previous one. The times below are relative to the annotated failure. Rule A requires two consecutive scores above 0.95. [§4.4](https://arxiv.org/pdf/2612.24607v1#page=8)

| Time | Anomaly score | What the alarm rule does |
| --- | --- | --- |
| −0.6 s | 0.03 | No qualifying score |
| −0.1 s | 0.85 | Still below the threshold |
| +0.4 s | 0.98 | First qualifying score. Wait for another observation. |
| +0.9 s | 0.98 | Second qualifying score. Raise an alarm. |

The first score of 0.98 starts the count, and the second one at +0.9 s makes this a detection inside the two-second scoring window. A score below the threshold on that second check would have broken the sequence. This example ends at the alarm. The evaluation never commands the physical robot to pick up the bread.

{% assign toast = page.figures[1] %}{% include paper-figure.html figure=toast lang="en" %}

### How a video becomes a training target

For completion, the authors take an annotated subtask longer than one second and place one query at its midpoint and another at its end. The room, objects and instruction are shared. The target changes from unfinished to complete. Nine robot datasets and two egocentric video sources yield about 2.80 million queries. That choice makes the middle of a motion easy to sample but leaves few examples of a gripper that has closed and has yet to lift its object. [§3.2](https://arxiv.org/pdf/2612.24607v1#page=4) · [Appendix D.3](https://arxiv.org/pdf/2612.24607v1#page=21)

An anomaly can be brief and can happen well before an episode ends. GPT-6.1 Terra reviews a failed video, revisits suspicious intervals and marks the beginning and end of each event. The authors filter out stalls, uncertain labels and cases that require a longer history. The resulting 50,817 events across RoboDojo, RoboTwin 2.0 and RoboCasa include validation and test events. That number counts incidents. The training pool contains 54,372 questions, including both positive and negative windows. [Appendix B.1](https://arxiv.org/pdf/2612.24607v1#page=16)

For their own rollouts, the authors end a positive window at the annotated end of the event. They take its negative partner at the same elapsed time in a successful run of the same policy, task and scene configuration. They remove late failures that a typical successful run would never reach, leaving 8,887 pairs. The matching discourages a shortcut. A model comparing a struggling policy to a smooth expert could learn to recognize the actor instead of the error. Earlier short runs with demonstration negatives flagged 72.8% of validation windows from successful rollouts. [Appendices B.1](https://arxiv.org/pdf/2612.24607v1#page=16) and [D.1](https://arxiv.org/pdf/2612.24607v1#page=21)

The team trains rank-32 LoRA adapters on Qwen3.5-4B with AdamW and a global batch of 256 across 32 GPUs. Cross-entropy increases the probability of the labeled option for visual examples. For text-only distillation the target is a distribution over options. Of the examples seen through the selected checkpoint, 67.6% concern completion, 2.4% concern anomalies and the remaining 30% cover spatial, causal and text judgments. Validation selected step 12,000 from a schedule extending to 35,000. [Table 1](https://arxiv.org/pdf/2612.24607v1#page=4) · [Checkpoint selection](https://arxiv.org/pdf/2612.24607v1#page=15) · [Appendix C.1](https://arxiv.org/pdf/2612.24607v1#page=17)

### What fits inside 29 milliseconds

At deployment the authors merge the adapters, fuse GPU operations and replay CUDA Graphs. Overlapping requests reuse visual embeddings for unchanged frames, tokenized text and reusable attention keys and values. On one A800 with batch size one and a 256 × 256 pixel budget for the robot frames, mean time fell from 210.7 ms in PyTorch to 52.4 ms per optimized standalone query and 29.0 ms with two new frames per camera. The streaming timer starts with decoded images in memory and excludes work between requests. In the toast example an additional confirmation still needs a new observation 500 ms later. [§3.4](https://arxiv.org/pdf/2612.24607v1#page=5) · [Timing protocol](https://arxiv.org/pdf/2612.24607v1#page=20) · [Table S12](https://arxiv.org/pdf/2612.24607v1#page=21)

## Evidence

### A correct answer on a clip

The offline suite contains 5,682 completion questions, 2,374 anomaly questions and 9,442 general reasoning questions. Balanced accuracy (BA) gives equal weight to the fractions of positives and negatives classified correctly. For RoboDojo, each of four tasks contributes 75 event windows and 75 windows from successful runs. The comparison below uses the full evaluation resolution and the default 0.5 threshold. The base Qwen3.5-4B sees the same questions and uses the same option scoring. [Tables 2–3](https://arxiv.org/pdf/2612.24607v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.24607v1#page=7) · [Appendix A.1](https://arxiv.org/pdf/2612.24607v1#page=15)

| Recorded inputs | Questions | Base BA | Glancer BA |
| --- | ---: | ---: | ---: |
| Completion on new videos from the eleven training sources | 4,878 | 54.4% | 86.4% |
| Completion on RoboCerebra, held out from fine-tuning | 404 | 56.2% | 79.7% |
| Anomalies on four held-out RoboDojo tasks | 600 | 49.8% | 79.2% |
| Anomalies on WorldFailBench’s LIBERO split (WFB-LIBERO), a held-out source | 919 | 58.7% | 84.3% |

Two choices affect how far those scores carry. Removing spatial and causal data while keeping the optimizer, seed and 12,000 steps fixed cost 8.5 BA points on WFB-LIBERO and just 0.2 points on completion from training sources. Separately, shrinking RoboCerebra images from 512 × 512 to 256 × 256 cut BA from 79.7% to 71.3%. Enlarging those small images again with nearest-neighbor interpolation restored the visual token count from 64 to 256 and brought BA back to 78.2%. The fastest setting changes how many tokens describe the scene. [Table 5](https://arxiv.org/pdf/2612.24607v1#page=8) · [Table S1](https://arxiv.org/pdf/2612.24607v1#page=16)

Even “normal” has a particular meaning here. Every sampled window from a successful rollout receives a normal label. In a blind audit a human saw an anomaly in 16 of 100 such windows. A policy can slip and recover on its own. That clip can penalize a judge for recognizing a real incident, while an intervention might also have been unnecessary. [Appendix B.1](https://arxiv.org/pdf/2612.24607v1#page=17)

Completion has its own timing ambiguity. In a manual check of 42 subtasks, 18 looked complete by 95% of their annotated duration. Across 479 queries before the marked end, 156 predicted completion. Reviewers judged just 210 of the 479 visibly incomplete, with the rest already complete or too close to call. Among those 210, the judge still fired early 31 times. The apparent error rate falls from 32.6% to 14.8% when the denominator changes. [Appendix D.3](https://arxiv.org/pdf/2612.24607v1#page=22)

### Why the same recall comes with 18 flagged runs or just three

On the physical ARX AC-One, the team collected 83 Luminol Experiment, 55 Toast Bread and 35 Get a Drink runs. Human annotators identified 54 events in 47 failed runs, including 27 severe events. The other 126 runs were failure-free. Recall counts events. The false-alarm column counts clean runs with at least one alarm, so several alarms in the same clean run count once. [Table 6 and Fig. 4](https://arxiv.org/pdf/2612.24607v1#page=8)

| Glancer on recorded runs | Severe events caught | All events caught | Clean runs flagged |
| --- | ---: | ---: | ---: |
| Rule A, threshold 0.95 | 24/27 | 29/54 | 18/126 (14.3%) |
| Rule B, threshold 0.5 | 27/27 | 38/54 | 87/126 (69.0%) |

Both rows require two consecutive checks. Relaxing the threshold catches three additional severe events and flags 69 more clean runs. The sweep asks a different question. How few clean runs can each judge flag while still catching 24 severe events? At that recall Glancer flagged three of the 126 clean runs, while JEV-27B-VL flagged 49. The horizontal part of the blue curve in Figure 4 explains the change from 18 to three. Raising the threshold above 0.95 along this stretch filters out more harmless sequences without losing another severe detection. The sweep describes the range available on these recordings. A new camera still needs a threshold chosen before evaluation.

{% assign tradeoff = page.figures[2] %}{% include paper-figure.html figure=tradeoff lang="en" %}

### When an alarm can change the next action

The authors switch to simulation to test intervention. In CaP-X Restack a Franka Panda in robosuite starts with green on red and must put red on green. GPT-6 Astra first sees the task and API documentation without images. It writes Python code that calls perception and motion routines. After two simulated seconds, then every second, Glancer checks eight external-camera frames. A single score above 0.8 sends the frames, program, execution position and prior decisions to Astra. The simulator pauses during model calls. [§4.5.1](https://arxiv.org/pdf/2612.24607v1#page=9) · [Appendix E.1](https://arxiv.org/pdf/2612.24607v1#page=23)

Astra can resume or replace the program from the current physical state. Resuming costs no replacement. The monitor clears its buffer after review and waits two simulated seconds to check again. After five replacements, execution continues without further intervention. Restack scoring excludes a configuration with both cubes airborne. For a different way to decide when a grasp needs another attempt, [SEEK’s Deposit Coin example](/paper/p/2611.33915/) follows a test lift and the code that changes when the coin stays on the table. The papers use different tasks and provide no direct performance comparison.

| Simulated CaP-X task, 100 episodes per condition | No monitor | Valen-4B at 0.5 | Glancer at 0.8 |
| --- | ---: | ---: | ---: |
| Stack | 75 | 73 | 86 |
| Restack | 0 | 7 | 22 |

Glancer gained 11 and 22 percentage points over unmonitored execution. On Restack, 77 alarms affected 38 episodes and led to 46 replacements. All 22 successes occurred among those 38 episodes. Sixteen episodes still failed after an alarm, which leaves room for errors in both diagnosis and recovery. At the same 0.8 threshold Valen-4B scored 67 and zero. Its anomaly scores cluster much lower, so the table also gives its stronger 0.5 condition. [Table 7](https://arxiv.org/pdf/2612.24607v1#page=9) · [Fig. S5](https://arxiv.org/pdf/2612.24607v1#page=24)

### What happens when the world keeps moving

On RoboDyna LoadTrain, a simulated UR5 must release a marble into a moving red wagon within one lap. Physics runs continuously at 250 Hz and the camera delivers 10 frames per second. Each judge’s release threshold was selected on 30 validation seeds under a false-positive budget below 1% on frames before arrival. On 50 held-out seeds the authors kept Glancer’s weights and median vLLM latency of 67 ms fixed. [Table 8](https://arxiv.org/pdf/2612.24607v1#page=10) · [Appendix E.2](https://arxiv.org/pdf/2612.24607v1#page=24)

| Successful releases out of 50 | 10 Hz | 5 Hz | 2 Hz | 1 Hz |
| --- | ---: | ---: | ---: | ---: |
| Two consecutive confirmations | 41 | 36 | 21 | 6 |
| One confirmation | 40 | 39 | 32 | 25 |

At 10 Hz the second confirmation adds a 100 ms wait. At 1 Hz it adds a full second. The two-check rule went from one extra success at 10 Hz to 19 fewer successes at 1 Hz. A fixed timer scored 37/50. Glancer’s best setting gained four successes, or eight percentage points. GPT-6 Astra checks every three or five seconds arrived late in all 50 trials at each interval. Those API calls took roughly six seconds.

The benefit depends on how much the executor needs the next decision. Across eight simulated LIBERO-10 tasks, a π0.5 policy trained on LIBERO followed subgoals from Qwen3.8-27B. The planner had wrist views and proprioception. Glancer checked completion once per second and called the planner on a positive result. The simulator ended successful episodes. Against planning every second, gating reduced calls from 14.64 to 5.86 per episode and time from 259.2 to 153.3 seconds, with 93 versus 90 successes per 100 episodes. Simply planning every five seconds used 3.53 calls and 112.8 seconds for 91 successes. The faster judge helps most when missing the next observation has a cost. [Appendix E.3](https://arxiv.org/pdf/2612.24607v1#page=24) · [Table S15](https://arxiv.org/pdf/2612.24607v1#page=25)

## Further Analysis

A useful design choice is to keep the visual score separate from the rule that interrupts execution. The toast and train examples show why the cost of waiting for confirmation belongs in that rule.

**Limitation (authors).** The RGB judge can miss forces and fully occluded slips, and the planner may still fail to recover after an accurate alarm. [§5](https://arxiv.org/pdf/2612.24607v1#page=10)

**Proposed check.** Set one- and two-check thresholds on separate calibration runs to match the fraction of clean runs interrupted, then measure how many held-out failures each rule catches before the last possible corrective action.

### Related Papers

- [How TRACE reads action attention to detect robot failure](/paper/p/2612.06941/)
- [How VSAS finds stalls in visual features and attention](/paper/p/2612.16143/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Gripper가 정상적으로 움직이고 있어도 과제는 아직 끝나지 않았을 수 있다. 동작이 느린 것만 보고 실패로 판정하면 그대로 두어도 성공할 동작을 중단시킨다.
- **기여.** Glancer는 최근 RGB 영상으로 두 가지를 확인한다. 지금 수행하는 subtask를 끝냈는지, 실행 중에 문제가 생긴 흔적이 보이는지를 각각 묻는다.
- **Novelty.** 하나의 4B 모델이 질문마다 한 번의 forward pass로 두 선택지의 확률을 구한다. 실패 영상과 같은 조건에서 policy가 성공한 영상을 짝지어 정상 동작과의 차이를 학습시킨다.
- **검증.** 실제 ARX AC-One의 녹화 영상에 엄격한 경보 규칙을 적용하자 중대 실패 27건 중 24건을 감지했고 정상 실행 126회 중 18회에 오경보가 났다. 별도의 Restack 시뮬레이션에서 planner의 성공 횟수는 100회 중 0회에서 22회로 늘었다.
- **한계.** 물체를 쥔 손 안쪽에서 일어난 미끄러짐은 카메라에 보이지 않을 수 있다. 실물 실험은 녹화 영상의 실패 검출까지 평가했다. 실제 로봇이 경보에 따라 움직였을 때의 효과는 남은 질문이다.

{% assign windows = page.figures[0] %}{% include paper-figure.html figure=windows lang="ko" %}

## 작동 원리

### 빵이 탁자에 떨어지고도 경보가 한 박자 늦는 이유

토스터에서 식빵 한 장이 튀어나온다. [Fig. 5](https://arxiv.org/pdf/2612.24607v1#page=9)의 가운데 줄을 보면 로봇의 head camera에 토스터 옆으로 떨어진 빵이 보인다. 이때 모델이 내놓은 점수는 이미 0.98이다. 경보는 그로부터 0.5초 뒤에 울린다. 이 차이를 이해하려면 어떤 프레임을 한 번의 질문에 넣는지, 점수가 무엇을 뜻하는지, 언제 실행 중인 프로그램을 멈출 만큼 근거가 쌓였다고 보는지를 구분해야 한다.

Glancer는 판정 시점까지 들어온 영상만 읽는다. 여기에 질문 유형과 판단에 필요한 텍스트를 붙인다. 두 질문은 서로 다른 길이의 영상을 쓰지만 모델 가중치는 공유한다. 한 번의 forward pass로 한 가지 질문에 대한 점수 하나를 얻는다. 실행 중인 policy의 action, 관절 측정값, hidden state를 전달할 필요가 없다. [§3.1](https://arxiv.org/pdf/2612.24607v1#page=4) · [질문 양식](https://arxiv.org/pdf/2612.24607v1#page=25)

| 질문 | 텍스트 입력 | 현재까지의 RGB 프레임 | 양성 판정의 의미 |
| --- | --- | --- | --- |
| Completion | 전체 과제 지시가 있으면 포함하고, 앞서 수행한 subtask 목록과 현재 subtask를 순서대로 제공 | 카메라별로 0.5초 간격 4장, 최근 1.5초 | 현재 subtask를 끝냈다 |
| Anomaly | 과제 목표 | 0.25초 간격 8장, 최근 1.75초 | 실행 중 문제가 생긴 흔적이 보인다 |

Gripper가 물체에 천천히 다가가는 중이라면 두 점수가 모두 낮아도 자연스럽다. Toast Bread 영상에서는 빵을 다 구웠는지와 별개로 동작에 문제가 생겼는지를 확인한다. 현재 프레임과 그 이전 7장을 본 모델은 답을 쓸 위치에서 A와 B에 해당하는 두 토큰의 logit을 읽는다. 양성 선택지의 logit을 z₊, 다른 쪽을 z₋라 하면 양성 확률은 exp(z₊) / (exp(z₊) + exp(z₋))이다. 논문의 예시에서는 완료를 뜻하는 답이 B이고 이상을 뜻하는 답은 A다. 오프라인 평가 때는 선택지 순서를 섞으므로 질문마다 어느 글자가 양성인지 확인해야 한다. 답변을 문장으로 생성하고 해석하는 과정은 생략한다. [식 1–2](https://arxiv.org/pdf/2612.24607v1#page=5) · [부록 C.2](https://arxiv.org/pdf/2612.24607v1#page=18)

저자들은 640 × 480 해상도의 head camera 영상을 재생하며 0.5초마다 다시 판정했다. 질문 안의 프레임 간격이 0.25초이므로 다음 질문에는 직전의 8장 중 6장이 다시 들어간다. 아래 시간의 기준은 사람이 표시한 실패 시점이다. Rule A에서는 점수가 두 번 연속 0.95를 넘어야 경보를 낸다. [§4.4](https://arxiv.org/pdf/2612.24607v1#page=8)

| 시점 | 이상 점수 | 경보 규칙의 판단 |
| --- | ---: | --- |
| −0.6초 | 0.03 | 기준에 못 미친다 |
| −0.1초 | 0.85 | 점수가 올랐지만 임계값보다 낮다 |
| +0.4초 | 0.98 | 처음 기준을 넘었다. 다음 관측을 기다린다 |
| +0.9초 | 0.98 | 두 번째로 연속해서 기준을 넘었다. 경보를 낸다 |

처음 0.98이 나왔을 때부터 연속 횟수를 세고, +0.9초에 다시 0.98이 나오면서 실패 시점으로부터 2초 이내에 감지한 사례로 인정된다. 두 번째 판정에서 점수가 임계값 아래로 내려갔다면 연속 기록이 끊겼을 것이다. 이 사례의 평가는 경보에서 끝난다. 실제 로봇에 빵을 다시 집으라는 명령을 보내는 단계는 없었다.

{% assign toast = page.figures[1] %}{% include paper-figure.html figure=toast lang="ko" %}

### 영상에서 학습 정답을 만드는 방법

완료 여부를 학습할 때는 1초보다 긴 subtask 구간에서 중간 시점과 마지막 시점을 하나씩 뽑는다. 같은 장소에서 같은 물체를 다루고 지시도 같지만 중간은 미완료, 마지막은 완료로 표시한다. 로봇 데이터셋 9개와 사람이 직접 움직이며 촬영한 1인칭 영상 데이터셋 2개에서 약 280만 개의 질문을 얻었다. 이 방식으로는 동작 중간 장면을 쉽게 모을 수 있다. 반면 gripper가 막 닫혔고 물체가 아직 들리지 않은 장면처럼 완료 직전의 어려운 사례를 미완료로 학습할 기회는 적다. [§3.2](https://arxiv.org/pdf/2612.24607v1#page=4) · [부록 D.3](https://arxiv.org/pdf/2612.24607v1#page=21)

이상은 episode가 끝나기 훨씬 전에 잠깐 나타났다 사라질 수 있다. GPT-6.1 Terra가 실패한 영상 전체를 먼저 보고 의심스러운 구간을 다시 살펴 사건의 시작과 끝을 표시한다. 저자들은 동작이 멈춰 있거나 판정이 불확실한 사례, 짧은 영상만으로 판단할 수 없는 사례를 걸러냈다. RoboDojo, RoboTwin 2.0, RoboCasa에서 남은 사건 50,817건에는 검증용과 평가용 사건도 들어 있다. 학습에 사용한 질문 수는 양성·음성 구간을 합쳐 54,372개다. [부록 B.1](https://arxiv.org/pdf/2612.24607v1#page=16)

저자들이 직접 수집한 rollout에서는 사건이 끝난 시점을 양성 영상의 마지막 프레임으로 삼았다. 음성 영상은 같은 과제와 환경 설정에서 같은 policy가 성공한 rollout을 찾아 시작 후 경과 시간까지 맞춰 뽑았다. 보통 성공한 실행이라면 이미 끝났을 무렵에 발생한 실패를 제외하고 8,887쌍을 남겼다. 이렇게 짝을 맞추는 이유가 있다. 서툰 policy의 실패를 숙련자의 매끄러운 시범과만 비교하면 모델이 오류를 찾기보다 누가 움직였는지 구별하는 것만으로도 정답을 맞힐 수 있다. 초기의 짧은 학습 실험에서 시범 영상을 음성으로 쓰자 검증용 성공 rollout에서 뽑은 구간의 72.8%에 오경보가 났다. [부록 B.1](https://arxiv.org/pdf/2612.24607v1#page=16) · [부록 D.1](https://arxiv.org/pdf/2612.24607v1#page=21)

Qwen3.5-4B에 rank 32의 LoRA adapter를 붙이고 AdamW로 학습한다. GPU는 32장, global batch size는 256이다. 영상 문제에서는 정답으로 지정한 한 선택지의 확률을 높이도록 cross-entropy loss를 줄인다. 텍스트만 쓰는 distillation 문제에서는 선택지별 확률분포가 정답이다. 채택한 checkpoint까지 실제로 학습한 표본 중 67.6%는 완료, 2.4%는 이상 판정이다. 나머지 30%는 공간·인과관계 추론과 텍스트 판단 문제다. 전체 35,000 step 일정에서 검증 점수가 가장 높은 12,000 step의 가중치를 선택했다. [Table 1](https://arxiv.org/pdf/2612.24607v1#page=4) · [Checkpoint 선택](https://arxiv.org/pdf/2612.24607v1#page=15) · [부록 C.1](https://arxiv.org/pdf/2612.24607v1#page=17)

### 29 ms 안에 포함된 연산

실행할 때는 LoRA 가중치를 원래 모델에 합치고 여러 GPU 연산을 묶은 뒤 CUDA Graphs로 반복 실행한다. 연속된 질문에서 바뀌지 않은 프레임의 visual embedding, 토큰으로 변환한 텍스트, 다시 쓸 수 있는 attention의 key와 value를 저장해 둔다. A800 한 장에서 batch size 1, 로봇 영상은 프레임당 256 × 256 픽셀 한도로 맞추면 평균 처리 시간은 기본 PyTorch에서 210.7 ms, 최적화한 단독 질문에서 52.4 ms, 카메라별로 두 장씩 새로 넣는 streaming에서 29.0 ms였다. Streaming에서는 디코딩된 영상이 메모리에 있는 시점부터 시간을 쟀다. 요청 사이에 미리 해 두는 작업은 측정에서 뺐다. 빵이 떨어지는 사례에서는 두 번째 확인에 필요한 관측이 들어오기까지 여전히 500 ms를 기다린다. [§3.4](https://arxiv.org/pdf/2612.24607v1#page=5) · [측정 방식](https://arxiv.org/pdf/2612.24607v1#page=20) · [Table S12](https://arxiv.org/pdf/2612.24607v1#page=21)

## 검증 결과

### 영상 한 구간에 대한 정답을 맞혔는가

오프라인 평가에는 완료 질문 5,682개, 이상 질문 2,374개, 일반 추론 문제 9,442개가 쓰였다. Balanced accuracy(BA)는 양성을 맞힌 비율과 음성을 맞힌 비율에 같은 가중치를 주고 평균한 값이다. RoboDojo는 과제 4개에서 각각 실패 사건이 담긴 구간 75개와 성공한 실행의 구간 75개를 뽑았다. 아래 결과는 기본 평가 해상도와 임계값 0.5에서 얻었다. Fine-tuning 전 Qwen3.5-4B도 같은 질문을 받고 같은 방식으로 선택지 점수를 읽는다. [Tables 2–3](https://arxiv.org/pdf/2612.24607v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.24607v1#page=7) · [부록 A.1](https://arxiv.org/pdf/2612.24607v1#page=15)

| 녹화 영상에서 뽑은 평가 조건 | 질문 수 | 기본 모델 BA | Glancer BA |
| --- | ---: | ---: | ---: |
| 학습에 쓴 11개 출처의 새 영상에서 완료 판정 | 4,878 | 54.4% | 86.4% |
| Fine-tuning에서 제외한 RoboCerebra의 완료 판정 | 404 | 56.2% | 79.7% |
| RoboDojo에서 학습에 쓰지 않은 과제 4개의 이상 판정 | 600 | 49.8% | 79.2% |
| 학습에 쓰지 않은 WorldFailBench의 LIBERO 평가 세트(WFB-LIBERO)에서 이상 판정 | 919 | 58.7% | 84.3% |

이 수치를 다른 조건에 적용하기 전에 두 가지를 살펴볼 만하다. 먼저 optimizer, seed, 12,000 step을 고정하고 공간·인과 추론 데이터를 빼자 WFB-LIBERO에서 BA가 8.5%p 하락했다. 학습에 쓴 출처의 완료 판정에서는 하락 폭이 0.2%p였다. 별도 실험에서 RoboCerebra 영상을 512 × 512에서 256 × 256으로 줄이자 BA가 79.7%에서 71.3%로 떨어졌다. 이미 줄인 영상을 최근접 이웃 보간으로 다시 키워 visual token을 64개에서 256개로 복원했더니 78.2%까지 회복됐다. 처리 속도를 높이기 위해 해상도를 줄이면 같은 장면을 표현하는 토큰 수도 바뀐다. [Table 5](https://arxiv.org/pdf/2612.24607v1#page=8) · [Table S1](https://arxiv.org/pdf/2612.24607v1#page=16)

여기서 정상 판정의 기준도 중요하다. 최종적으로 성공한 rollout에서 뽑은 구간은 전부 정상으로 처리한다. 기존 라벨을 가리고 사람이 검토한 결과, 이렇게 뽑은 100개 구간 중 16개에서 이상이 보였다. 물체가 미끄러져도 policy가 스스로 다시 잡을 수 있다. 이런 장면에서 실제 사건을 알아본 모델은 오답 처리될 수 있고, 사건을 알아봤더라도 굳이 동작을 중지할 필요는 없었을 수 있다. [부록 B.1](https://arxiv.org/pdf/2612.24607v1#page=17)

완료 시점도 모호할 때가 있다. 사람이 검토한 subtask 42개 중 18개는 기록된 구간의 95%가 지났을 때 화면상 이미 끝나 있었다. 종료 시점 전에 던진 질문 479개 중 모델이 완료라고 판단한 건 156개다. 이 479개를 사람이 다시 보니 확실히 미완료인 사례는 210개였고 나머지는 이미 끝났거나 판단하기 어려웠다. 그 210개 중에서도 모델이 너무 일찍 완료로 판단한 사례는 31개였다. 어느 구간을 분모에 넣는지에 따라 조기 완료 오판 비율이 32.6%에서 14.8%로 달라진다. [부록 D.3](https://arxiv.org/pdf/2612.24607v1#page=22)

### 중대 실패를 24건 감지했을 때 오경보가 난 실행은 18회일까, 3회일까

실제 ARX AC-One으로 Luminol Experiment 83회, Toast Bread 55회, Get a Drink 35회를 기록했다. 사람이 영상을 검토해 47회를 실패로 분류했다. 그 안에 실패 사건 54건이 있었고 이 중 27건은 중대 실패였다. 나머지 126회는 실패가 없었다. Recall은 사건 단위로 센다. 오경보는 정상 실행 중 경보가 한 번이라도 울린 실행의 수를 세므로 한 실행에서 여러 번 울려도 1회다. [Table 6과 Fig. 4](https://arxiv.org/pdf/2612.24607v1#page=8)

| 녹화 영상에 적용한 Glancer 규칙 | 감지한 중대 실패 | 감지한 전체 실패 | 오경보가 난 정상 실행 |
| --- | ---: | ---: | ---: |
| Rule A, 임계값 0.95 | 24/27 | 29/54 | 18/126 (14.3%) |
| Rule B, 임계값 0.5 | 27/27 | 38/54 | 87/126 (69.0%) |

두 규칙 모두 연속 두 번 기준을 넘어야 한다. 임계값을 낮추면 중대 실패를 3건 더 감지하는 대신 정상 실행 69회에 추가로 경보가 울린다. 임계값을 바꿔 가며 그린 곡선에서는 중대 실패를 24건 감지할 때 각 모델이 오경보를 얼마나 줄일 수 있는지 묻는다. 같은 recall에서 오경보가 난 정상 실행은 126회 중 Glancer가 3회, JEV-27B-VL이 49회였다. Fig. 4의 왼쪽 곡선에는 임계값을 높여도 감지한 중대 실패 수가 그대로인 구간이 있다. 그 안에서 임계값을 0.95보다 더 높이면 중대 실패 24건은 그대로 감지하면서 정상 실행에 울리는 경보를 더 줄일 수 있다. 이 곡선은 이번 녹화 영상에서 가능한 범위를 보여 준다. 새 카메라를 쓰면 평가 전에 적용할 임계값을 따로 정해야 한다.

{% assign tradeoff = page.figures[2] %}{% include paper-figure.html figure=tradeoff lang="ko" %}

### 경보를 받은 뒤 동작을 바꿀 수 있다면

저자들은 개입의 효과를 시뮬레이션에서 실험했다. CaP-X의 Restack에서 robosuite의 Franka Panda 앞에 빨간 블록을 아래에 두고 초록 블록을 위에 쌓아 둔다. 목표는 순서를 뒤집어 빨간 블록을 초록 블록 위에 두는 것이다. GPT-6 Astra는 처음에 영상 없이 과제와 API 문서만 받아 인식과 동작 함수를 호출하는 Python 코드를 쓴다. 시뮬레이션에서 2초가 지나면 처음 판정하고 이후 1초마다 Glancer가 외부 카메라의 최근 8장을 확인한다. 점수가 한 번만 0.8을 넘어도 그 영상과 코드, 현재 실행 위치, 앞선 복구 결정이 Astra로 넘어간다. 모델 호출 중에는 시뮬레이션이 정지한다. [§4.5.1](https://arxiv.org/pdf/2612.24607v1#page=9) · [부록 E.1](https://arxiv.org/pdf/2612.24607v1#page=23)

Astra는 기존 프로그램을 이어서 실행하거나 지금의 물체와 로봇 상태에서 시작할 코드를 새로 쓴다. 단순 재개는 교체 횟수에서 제외한다. 검토가 끝나면 영상 버퍼를 비우고 시뮬레이션에서 2초가 지난 뒤 다시 판정한다. 다섯 번째로 코드를 교체한 뒤에는 더 개입하지 않는다. Restack에서는 두 블록이 모두 공중에 뜬 상태를 성공에서 제외한다. 다른 방식으로 재시도 시점을 정하는 [SEEK의 Deposit Coin 사례](/paper/p/2611.33915/)에서는 조금 들어 봐도 동전이 탁자에 남아 있을 때 코드가 어떤 판단을 내리는지 볼 수 있다. 두 논문은 과제가 달라 성능을 직접 비교할 수 없다.

| CaP-X 시뮬레이션 과제별 100회 중 성공 횟수 | 감시 없음 | Valen-4B 임계값 0.5 | Glancer 임계값 0.8 |
| --- | ---: | ---: | ---: |
| Stack | 75 | 73 | 86 |
| Restack | 0 | 7 | 22 |

Glancer를 붙이자 감시가 없을 때보다 성공률이 각각 11%p, 22%p 올랐다. Restack에서는 38개 episode에서 경보가 77번 울렸고 코드를 46번 교체했다. 성공한 22개 episode는 모두 그 38개 안에 있다. 경보가 울리고도 16개는 실패했으므로 이상을 제대로 짚었는지와 복구 동작이 적절했는지는 각각 확인할 필요가 있다. Valen-4B도 임계값을 0.8로 두면 성공 횟수는 67회와 0회다. 이 모델의 점수는 전반적으로 낮은 값에 몰리므로 표에는 결과가 더 좋았던 0.5 조건을 실었다. [Table 7](https://arxiv.org/pdf/2612.24607v1#page=9) · [Fig. S5](https://arxiv.org/pdf/2612.24607v1#page=24)

### 판단하는 동안에도 기차가 움직인다면

RoboDyna LoadTrain에서는 시뮬레이션의 UR5가 기차가 한 바퀴 도는 동안 움직이는 빨간 화차 안에 구슬을 떨어뜨려야 한다. 물리 시뮬레이션은 250 Hz로 계속 돌고 카메라는 초당 10장을 보낸다. 저자들은 검증용 seed 30개에서 구슬을 놓을 시점을 결정하는 임계값을 모델별로 정했다. 화차가 도착하기 전 프레임에서 오검출 비율이 1% 미만이어야 했다. 별도로 남겨 둔 seed 50개로 평가할 때는 Glancer의 가중치와 vLLM의 응답 시간 중앙값 67 ms를 고정했다. [Table 8](https://arxiv.org/pdf/2612.24607v1#page=10) · [부록 E.2](https://arxiv.org/pdf/2612.24607v1#page=24)

| 50회 중 구슬을 넣은 횟수 | 10 Hz | 5 Hz | 2 Hz | 1 Hz |
| --- | ---: | ---: | ---: | ---: |
| 연속 두 번 확인 | 41 | 36 | 21 | 6 |
| 한 번 확인 | 40 | 39 | 32 | 25 |

두 번째 확인까지 10 Hz에서는 100 ms가 더 필요하다. 1 Hz가 되면 1초를 더 기다린다. 한 번만 확인할 때보다 두 번 확인할 때 10 Hz에서는 1회 더 성공했지만 1 Hz에서는 19회 덜 성공했다. 미리 정한 시각에 구슬을 놓은 경우에는 37/50으로 Glancer의 가장 좋은 설정과 4회, 성공률로 8%p 차이가 났다. GPT-6 Astra에 3초 또는 5초마다 묻는 조건에서는 각각 50회 모두 늦었다. API 응답에만 약 6초가 걸렸다.

다음 판단이 얼마나 급한지는 실행을 맡은 policy에 따라서도 달라진다. LIBERO-10의 시뮬레이션 과제 8개에서는 LIBERO로 학습한 π0.5가 Qwen3.8-27B의 지시에 따라 움직였다. Planner는 손목 카메라와 proprioception도 볼 수 있었다. Glancer가 1초마다 완료 여부를 확인하고 완료로 판단할 때만 planner를 호출했다. 성공 시점은 시뮬레이터가 정했다. 1초마다 planner를 직접 부르는 경우와 비교하면 episode당 호출이 14.64회에서 5.86회로, 소요 시간은 259.2초에서 153.3초로 줄었다. 성공 횟수는 100회 중 93회와 90회였다. 단순히 5초마다 planner를 부르면 3.53회 호출과 112.8초로 91회 성공했다. 관측 한 번을 놓쳤을 때 입는 손실이 클수록 빠른 판정의 가치가 뚜렷해진다. [부록 E.3](https://arxiv.org/pdf/2612.24607v1#page=24) · [Table S15](https://arxiv.org/pdf/2612.24607v1#page=25)

## 추가 분석

영상에서 얻은 점수와 실행을 중단시키는 규칙을 분리한 설계가 유용하다. 식빵과 기차 사례를 함께 보면 규칙을 정할 때 다음 확인을 기다리는 비용까지 고려해야 하는 이유가 분명해진다.

**한계(저자).** RGB만으로는 힘의 변화나 완전히 가려진 곳에서 일어나는 미끄러짐을 놓칠 수 있고, 경보가 정확해도 planner가 복구에 실패할 수 있다. [§5](https://arxiv.org/pdf/2612.24607v1#page=10)

**확인 제안.** 별도의 보정용 실행에서 정상 동작을 중단시키는 비율이 같도록 한 번 확인하는 규칙과 두 번 확인하는 규칙의 임계값을 각각 정한 뒤, 처음 보는 실패 사례에서 동작을 바로잡을 수 있는 마지막 시점까지 몇 건을 감지하는지 비교해 볼 수 있다.

### 관련 논문

- [TRACE가 행동 생성 중의 주의 패턴으로 실패를 감지하는 원리](/paper/p/2612.06941/)
- [VSAS가 시각 특징과 주의 패턴으로 동작 정체를 찾는 방법](/paper/p/2612.16143/)
