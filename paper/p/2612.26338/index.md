---
layout: paper-brief
nav_exclude: true
section: paper
title: "Fast Monitor, Slow Agent: Learning Phase-Aware Monitors for Robot Code Policies via Dynamically Stratified GRPO"
description: "FMSA raised intervention recall from 19.82% to 96.40% on simulated pick-and-place clips. See why the agent dismissed a second alarm during recovery."
paper_id: "arxiv:2612.26338"
permalink: /paper/p/2612.26338/
comment_id: "paper-2612.26338"
date: 2026-12-17
last_modified_at: 2026-12-18
published_on: 2026-12-16
language: en
comments: true
authors: ["Chen Chen", "Jiawei An", "Jun Ma", "Jinming Ma", "Haiyi Liu", "Shiyi Chen", "Haiyan Mao", "Chun Zhang", "Minglei Li"]
affiliations: ["Tsinghua University", "Beihang University", "Simple AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26338v1
aliases: ["FMSA", "Fast Monitor, Slow Agent", "Dynamically Stratified GRPO", "Group Relative Policy Optimization"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26338v1
summary: "FMSA uses the current phase of a robot program to decide when an empty gripper warrants a pause. On recordings from 20 simulated trials, training raised Qwen3.5-9B’s response-level intervention recall from 19.82% to 96.40%."
summary_ko: "FMSA는 빈 gripper를 보고 멈춰야 할지 로봇 프로그램의 현재 phase에 따라 판단한다. 시뮬레이션 20회에서 녹화한 영상으로 평가하자 Qwen3.5-9B의 응답 단위 intervention recall이 학습 전 19.82%에서 96.40%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, contribution.system, artifact.training-recipe, system.code-as-policy, system.rua, agent.failure-recovery, agent.code-generation, agent.replanning, role.verifier]
featured_tags: [topic.failure-detection, system.code-as-policy, agent.failure-recovery, family.vlm, cameraview.wrist-camera]
conditions:
  - label: "LIBERO-based ASPIRE collection · object-to-basket trajectories and human review of candidate intervention labels"
    source: "§§3.1, 4.1–4.3, 5.1, Tables 2–3, Appendix A and Fig. 5"
    tags: [evalenv.simulation, bench.libero, datasource.simulation-data, collectionmethod.policy-rollouts, collectionmethod.human-annotation, dataunit.trajectory, dataunit.video-clip, alignment.time-synchronized, annotation.language-instruction, split.episode-split, split.scene-split, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.occlusion, modality.language, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.training-and-inference]
  - label: "Five untuned monitors · Mage-VL, Guardian-vanilla, Qwen3.5-4B, Qwen3.5-9B and Qwen3.8-27B across all splits"
    source: "§5.2 and Table 4, mean generation time per response"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, inference.stochastic, taskgen.classification, metric.latency]
  - label: "Qwen3.5-9B and Qwen3.8-27B · full GRPO with fresh on-policy responses to fixed training videos · independent test"
    source: "§4.4, Fig. 3, §§5.1 and 5.3, Tables 3, 5 and 9"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.post-training, trainstage.fine-tuning, adapt.full-fine-tuning, mechanism.autoregression, traincoverage.multi-task-training, modality.language, cameraview.multi-view, inference.sampling, inference.stochastic, evalenv.offline-replay, datasource.simulation-data, dataunit.video-clip, protocol.offline-evaluation, protocol.automated-scoring, taskgen.classification, task.pick-and-place, exposure.held-out, evalcoverage.multi-task-evaluation, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.training-and-inference]
  - label: "Independent test · untuned Qwen3.5-9B and Qwen3.8-27B on the same 607 windows"
    source: "§5.3 and Table 5"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, exposure.held-out, taskgen.classification, probe.matched-baseline]
  - label: "Independent test · language-side LoRA-GRPO on 9B and 27B with frozen visual encoder and alignment module"
    source: "§5.3, Tables 5 and 9"
    tags: [methodrole.ablation, modelname.qwen, family.vlm, adapt.lora, adapt.frozen-backbone, trainstage.post-training, evalenv.offline-replay, datasource.simulation-data, exposure.held-out, protocol.offline-evaluation, probe.controlled-ablation, ablation.data-matched]
  - label: "9B full GRPO · uniform sampling with and without filtering versus dynamic stratification with filtering"
    source: "§5.4, Table 6 and Appendix C.2"
    tags: [methodrole.ablation, modelname.qwen, adapt.full-fine-tuning, evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, ablation.data-matched, goal.compute-efficiency, metric.training-time]
  - label: "Held-out objects and layouts · paired base, full GRPO and LoRA-GRPO results over 35 simulated trajectories"
    source: "§5.5 and Tables 3 and 7"
    tags: [evalenv.offline-replay, datasource.simulation-data, task.pick-and-place, evalcoverage.multi-task-evaluation, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-object, unseen.unseen-layout, split.object-split, protocol.offline-evaluation, goal.generalization, statistics.paired-trials, robust.sensor-failure]
  - label: "Soup can · Qwen3.8-27B BF16 before fine-tuning · transport and consecutive lift windows"
    source: "Appendix D.1, Fig. 5 and Table 10"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.offline-replay, protocol.offline-evaluation, probe.error-analysis, datasource.simulation-data, task.grasping, dataunit.video-clip]
  - label: "ASPIRE closed-loop simulation · 4-bit NF4 Qwen3.8-27B monitor and two reviews during a milk-carton transfer"
    source: "§§4.5, 5.1, 5.6, Fig. 4 and Appendix C.3"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, acceleration.quantization, evalenv.simulation, bench.libero, armcount.single-arm, scenario.tabletop, scenario.multi-stage, task.pick-and-place, task.regrasping, action.policy-code, modality.language, cameraview.multi-view, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.qualitative-demo, robust.recovery-trial]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.inference-only]
figures:
  - image: /paper/p/2612.26338/images/milk-carton-recovery.webp
    alt:
      en: "Global and wrist views of a milk carton before grasping, after misplacement, during a successful regrasp and inside the basket."
      ko: "파지 전, 잘못 놓은 직후, 다시 잡은 뒤, 바구니에 넣은 뒤의 우유팩을 global camera와 wrist camera로 본 장면."
    caption:
      en: "Compare the carton outside the basket in (a) and (b). Only (b) follows a release. In (c), the wrist view helps the agent check the monitor’s second alarm before continuing to (d). All four times use the simulation clock."
      ko: "(a)와 (b) 모두 우유팩이 바구니 밖에 있지만 놓기 동작이 끝난 쪽은 (b)다. (c)의 wrist view에서 두 번째 경보를 검토하고 (d)까지 진행한 이유를 볼 수 있다. 시간은 모두 시뮬레이션 기준이다."
    locator: "Fig. 4 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.26338v1#page=14
  - image: /paper/p/2612.26338/images/phase-windows.webp
    alt:
      en: "A timeline of phase-specific video windows, a pause on window W6 and a new execution version beginning at W7."
      ko: "Phase별 video window와 W6에서 멈춘 뒤 W7부터 새 버전으로 실행하는 과정을 그린 시간축."
    caption:
      en: "Follow the two breaks in the timeline. W3 ends with the old phase, W4 starts the next one, and W7 starts after recovery with no frames from before the pause. This schematic has its own example times."
      ko: "시간축의 두 경계를 보자. W3에서 이전 phase를 닫고 W4에서 다음 phase를 연다. 복구 뒤 W7에 정지 전 frame은 들어가지 않는다. 이 그림의 시각은 동작 원리를 설명하기 위한 별도 예시다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.26338v1#page=5
  - image: /paper/p/2612.26338/images/stratified-grpo.webp
    alt:
      en: "Three probe responses assign a video window to a sampling pool. Eight new responses determine whether it contributes to the GRPO update."
      ko: "응답 세 개로 window의 sampling pool을 정하고 새 응답 여덟 개로 GRPO 업데이트에 쓸지 판단하는 과정."
    caption:
      en: "The first column sets each window’s chance of being drawn. The second checks reward variation in a fresh group. The return arrow moves windows between pools as the monitor learns."
      ko: "첫 열은 각 window가 뽑힐 확률을 정하고 둘째 열은 새로 생성한 group의 reward가 서로 다른지 확인한다. 아래 화살표는 학습 중 pool을 다시 나누는 경로다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.26338v1#page=7
  - image: /paper/p/2612.26338/images/soup-can-windows.webp
    alt:
      en: "The base 27B model raises a false alarm during transport in (a), misses an empty grasp in (b) and detects the same empty grasp in (c)."
      ko: "학습 전 27B 모델이 운반 중 오경보를 낸 (a), 빈손으로 든 사실을 놓친 (b), 같은 실패를 뒤늦게 감지한 (c)."
    caption:
      en: "Look at the blue-and-yellow soup can below the gripper in (b) and (c). The two clips overlap by two seconds. Each column displays only the last of eight frame pairs. Panel (a) comes from a different trial."
      ko: "(b)와 (c)에서 gripper 아래에 남은 파랑·노랑 수프 캔을 보자. 두 영상은 2초 겹친다. 각 열에는 frame 여덟 쌍 중 마지막 쌍만 나왔다. (a)는 다른 시행이다."
    locator: "Fig. 5 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.26338v1#page=21
---

## At a Glance

- **Problem.** A robot can finish its grasp command with nothing between its fingers. The program can then move on to transport without reporting an error.
- **Contribution.** Fast Monitor, Slow Agent (FMSA) lets a visual monitor request a pause. The agent that wrote the program looks again and decides whether to resume, rewrite the remaining code or stop.
- **Novelty.** Each clip travels with the rules for its phase. During training, a window that exposes even one error in three probes gets twice the sampling weight of a window that passes all three.
- **Evidence.** On 607 video windows from 20 simulated trials, full GRPO training raised Qwen3.5-9B’s intervention recall from 19.82% to 96.40% and lowered the false-positive rate from 3.77% to 0.26%. The unit of scoring was one response.
- **Limitation.** A separate 27B monitor triggered two pauses in one simulated recovery. How often those pauses save a task and how much time they cost on a physical robot remain open.

{% assign carton = page.figures[0] %}{% include paper-figure.html figure=carton lang="en" %}

## Mechanism

### When should an empty gripper stop the program?

A milk carton sits outside the basket. The robot’s gripper is empty. At the start of a pick-and-place task, that is exactly what we expect to see. Now suppose the robot has just tried to release the carton into the basket and is pulling away. The empty gripper is still fine. The carton outside the basket now calls for intervention. What changed was the action the program had just tried to perform. [§1](https://arxiv.org/pdf/2612.26338v1#page=2) · [Table 2](https://arxiv.org/pdf/2612.26338v1#page=6)

In [Code as Policies, a program can query object positions again after each move](/paper/p/2209.07753/). The code still needs a rule for which outcomes to check. In FMSA, the coding agent receives the instruction, initial scene and available robot interfaces. Before execution it writes the script, marks its phases and supplies a prompt for each one. The runtime can now look up a rule without asking the agent to reason through the task again. A phase marker records what the controller intends to do. The cameras show whether it happened. [§§4.1–4.3](https://arxiv.org/pdf/2612.26338v1#page=5)

During a lift, the monitor should flag clearly empty fingers rising while the carton stays put. If the wrist blocks the view for a moment, absence of a visible carton alone cannot establish a missed grasp. Severe occlusion of the global camera has its own rule because the agent may need to restore visibility. A positive label therefore means the visible evidence warrants review now. A negative label leaves the eventual task outcome open. [§3.1](https://arxiv.org/pdf/2612.26338v1#page=4) · [Appendix B.1](https://arxiv.org/pdf/2612.26338v1#page=18)

### Which frames reach the monitor?

Every second, the runtime takes up to the last three seconds of synchronized global and wrist video within the current phase. It selects one to eight equally spaced frame pairs and binds their timestamps and the active prompt to the request. The vision-language model (VLM) sees the two views and the task rules. It has no access to earlier answers, tactile signals or the action policy’s hidden states. It writes a short description in `describe`, then a Boolean decision in `abnormal`. The description gives the model evidence to refer to as it generates the decision. A mistaken description can also steer it wrong. [Eq. 1](https://arxiv.org/pdf/2612.26338v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.26338v1#page=6)

In the timing example below, the first phase ends at 2.4 seconds. The monitor has already received windows ending at 1 and 2 seconds. Waiting for the next regular tick would risk judging the last 0.4 seconds under a new rule. The runtime sends W3 covering the entire 0–2.4 seconds with the old prompt, then clears the buffer. W4 spans only 2.4–3.4 seconds under the new prompt. Even a phase shorter than one second can supply a final window. [Fig. 2 and Eq. 2](https://arxiv.org/pdf/2612.26338v1#page=5)

{% assign windows = page.figures[1] %}{% include paper-figure.html figure=windows lang="en" %}

### Two pauses in the same milk-carton transfer

The authors run their own object-to-basket tasks with ASPIRE in a LIBERO-based simulator. The [ASPIRE radio example shows how an execution trace can guide a repair on later runs](/paper/p/2607.00272/). In this experiment the repair must work with the objects where the first attempt left them. The monitor processes clips asynchronously through a queue that holds up to two requests. Only the simulation thread changes the scene. On an alarm it pauses before the next simulation step, saves joint and gripper states, pose and time, and discards pending work. The agent compares the triggering clip and its prompt with fresh views at the pause, the exposed control state and the current script. [§§4.5 and 5.1](https://arxiv.org/pdf/2612.26338v1#page=9)

At 0.00 seconds the carton starts outside the basket. At 24.60 seconds the robot has released it and begun to retreat, yet the carton is still outside. The agent replaces the rest of the script so the robot can grasp the carton again where it landed. The runtime checks the replacement interface and resumes from the saved state. It increments the execution version and clears the video buffer before collecting new frames. A late answer about the old program can no longer interrupt the new grasp. [§4.5](https://arxiv.org/pdf/2612.26338v1#page=9) · [§5.6](https://arxiv.org/pdf/2612.26338v1#page=13)

At 37.30 seconds the monitor reports an empty gripper. The latest camera views at the pause show the carton between the fingers. The agent resumes the revised script unchanged, preserving the successful grasp. At 50.05 seconds the carton is inside the basket. These are simulation timestamps. The agent could also have terminated the task at either review. Automatically retrying the grasp after every alarm would have interrupted a successful lift. [Fig. 4](https://arxiv.org/pdf/2612.26338v1#page=14)

### How the monitor learns which windows deserve another look

Training keeps the coding agent and the action policy fixed. The authors start with a pretrained VLM and go straight to Group Relative Policy Optimization (GRPO) without supervised fine-tuning on this task. A training rollout generates a reply to a recorded clip. No robot moves. Normal controls and complete windows before a fault injection receive a negative label directly when they satisfy predefined rules. For the rest, an agent proposes a label from the sampled views and prompt, then a person confirms or corrects it. An injected fault can be invisible in those frames, so the injection log stays out of the input. [§4.4](https://arxiv.org/pdf/2612.26338v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.26338v1#page=18)

1. **Probe each training window three times.** A response earns −1 for invalid format, 0 for a well-formed wrong decision and +1 for a well-formed correct one. Strict JSON permits exactly one nonempty description string and one Boolean decision. Three scores of +1 put the window in pool A. Even one mistake sends it to B. A false alarm on a normal pause qualifies just as a missed grasp does. [Eqs. 3 and 6](https://arxiv.org/pdf/2612.26338v1#page=7)
2. **Draw with replacement and generate eight fresh replies.** Each B window gets weight 2 and each A window weight 1. For example, with eight windows in A and two in B, B receives 4 of 12 units of weight, a one-third chance per draw. The actual share changes as the model learns. The authors keep this sampling bias in the objective. The model generates up to 128 tokens per reply at temperature 0.9 with thinking disabled. [Eqs. 7–8](https://arxiv.org/pdf/2612.26338v1#page=8) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)
3. **Compare responses to the same clip.** Subtract the group’s mean reward and divide by its standard deviation plus a small constant. GRPO uses that relative advantage to favor better responses and suppress worse ones, clipping the change in the token probability ratio in its objective. The KL coefficient is zero. Eight identical rewards give no preference, even if all eight answers are wrong. A group mixing −1 and 0 can still teach format compliance. [Eqs. 4–5](https://arxiv.org/pdf/2612.26338v1#page=7)
4. **Keep the window available.** Drop only the constant-reward group. Aim for eight groups with varying rewards per batch and resample for up to three rounds. Use a partial batch if needed. If no group qualifies, skip both the optimizer and learning-rate steps. After 2,813 candidate groups, counting repeats, discards and redraws, pause updates and probe every training window again. The new pool assignment replaces the old one. [§4.4](https://arxiv.org/pdf/2612.26338v1#page=8) · [Appendix C](https://arxiv.org/pdf/2612.26338v1#page=19) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)

{% assign training = page.figures[2] %}{% include paper-figure.html figure=training lang="en" %}

## Evidence

### What the 96.40% recall counts

The authors recorded a simulated arm and gripper moving objects into a basket, using global and wrist cameras. They kept each normal trajectory and its perturbed variants in one split. Across 17 tasks, training used 78 trajectories with 2,813 windows, validation used 21 with 599, and the independent test used 20 with 607. Evaluation replayed fixed frames offline. Each window produced eight responses at temperature 0.9, scored separately without a vote. Recall measures how often the monitor raised an alarm in 1,776 responses to the 222 intervention windows. The false-positive rate measures how often it raised one in 3,080 responses to the 385 normal windows. [§5.1 and Table 3](https://arxiv.org/pdf/2612.26338v1#page=10)

Evaluation accepts a Boolean `abnormal` after stripping Markdown fences and allows extra fields. An invalid response counts as incorrect and cannot raise a positive prediction. The distinction matters for the untuned 9B model. Across all splits, just 0.50% of its responses passed strict JSON checks, yet 99.86% yielded a usable decision with relaxed parsing. The table below uses the independent test split alone and the same relaxed parser throughout. [Table 4](https://arxiv.org/pdf/2612.26338v1#page=11) · [Appendix B.2](https://arxiv.org/pdf/2612.26338v1#page=19)

| Offline monitor on 607 windows | Intervention recall | False-positive rate |
| --- | --- | --- |
| Qwen3.5-9B, base → full GRPO | 19.82% → **96.40%** | 3.77% → **0.26%** |
| Qwen3.5-9B, LoRA-GRPO | 73.65% | 18.38% |
| Qwen3.8-27B, base → full GRPO | 58.95% → **95.16%** | 10.91% → **0.26%** |
| Qwen3.8-27B, LoRA-GRPO | 77.98% | 13.90% |

For 9B, full training gained 76.58 percentage points in recall while cutting false alarms by 3.51 points. The two training schemes shared the data, rewards, sampling and generation settings. Full GRPO updated the language model, visual encoder and alignment module together. Low-rank adaptation (LoRA) froze those weights and trained adapters only on the language side. The comparison favors the full update here. It leaves the individual contribution of the visual encoder unresolved. [§5.3](https://arxiv.org/pdf/2612.26338v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.26338v1#page=12) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)

### Where did the 65.1% saving come from?

For all three runs the authors used full Qwen3.5-9B updates, the same training set, three reward values and eight responses per draw. They recorded 20 training rounds each and selected the checkpoint with the highest mean validation reward. A training round need not coincide with the sampling epoch that triggers new probes. The A800 GPU-hours include probing, pool refreshes, resampling and validation. [Table 6](https://arxiv.org/pdf/2612.26338v1#page=12) · [Appendix C.2](https://arxiv.org/pdf/2612.26338v1#page=19)

| Training configuration, same offline test | Recall | False-positive rate | A800 GPU-hours |
| --- | --- | --- | --- |
| Uniform sampling | **97.24%** | 1.53% | 961.52 |
| Uniform sampling with filtering | 91.05% | **0.00%** | 1,062.48 |
| Dynamic stratification with filtering | 96.40% | 0.26% | **335.91** |

With uniform sampling and filtering, the share of groups with varying rewards fell to about 1%. If three rounds of resampling failed to fill a batch, that run fell back to the initial batch. The dynamic run used the qualifying groups it had and skipped empty updates. The 65.1% saving compares 335.91 GPU-hours for the full dynamic configuration with 961.52 for unfiltered uniform sampling. Candidate weights, filtering and the handling of incomplete batches changed together. Uniform sampling still led recall by 0.84 percentage points, while the dynamic run lowered the false-positive rate by 1.27 points. The table measures training cost and leaves the speed of the deployed monitor open. [§5.4](https://arxiv.org/pdf/2612.26338v1#page=12)

### What happens when the scene changes?

**Unseen objects.** Two cups, a bottle, a moka pot and a book each appeared in seven scenarios, from an ordinary pause to camera occlusion. The 35 held-out trajectories yielded 415 intervention and 1,191 normal windows. On these same clips, full GRPO raised 9B recall from 20.72% to 98.31%, but its false-positive rate also rose from 1.90% to 2.80%. For 27B the corresponding changes were 63.95% to 98.80% and 7.77% to 1.35%. The objects and layouts changed while the basket task and failure categories stayed familiar. [§5.5](https://arxiv.org/pdf/2612.26338v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.26338v1#page=13)

**One missed grasp, two judgments.** In a separate offline example the untuned BF16 27B model saw the same lift prompt twice. At the last sampled frame of the first clip, 8.60 seconds, the soup can remained on the table. The model claimed it had risen. The next clip overlapped the first by two seconds and ended with a frame at 9.60 seconds. The model now saw empty fingers and raised the alarm. Both clips warranted intervention according to the human reviewers. The same failure produces one miss and one hit. That count tells us little about whether the arm could still recover by the time the answer arrived. [Fig. 5 and Table 10](https://arxiv.org/pdf/2612.26338v1#page=21) · [Appendix D.1](https://arxiv.org/pdf/2612.26338v1#page=22)

{% assign soup = page.figures[3] %}{% include paper-figure.html figure=soup lang="en" %}

**Online simulation.** The milk-carton rollout used Qwen3.8-27B with 4-bit NF4 weights. Its two pauses led to one repair and one continuation in the same episode. Table 4 gives a mean of 4.867 seconds per response for the untuned 27B model on recorded clips. That measurement cannot tell us how long the quantized system paused. The paper supplies no repeated online comparison of completion rates or elapsed time against an unmonitored agent. [Table 4](https://arxiv.org/pdf/2612.26338v1#page=11) · [§5.6](https://arxiv.org/pdf/2612.26338v1#page=13) · [Appendix C.3](https://arxiv.org/pdf/2612.26338v1#page=19)

## Further Analysis

I would keep the separation between the clip that triggers a pause and the fresh observation that authorizes a repair. In the carton example, that second look saved a good grasp from an unnecessary retry. [Fig. 4](https://arxiv.org/pdf/2612.26338v1#page=14)

**Limitation (authors).** A wrong phase or a misleading description can corrupt a decision, and the reward never checks whether the description is true. [§6](https://arxiv.org/pdf/2612.26338v1#page=14)

**Proposed check.** Replay matched disturbances in simulation with and without the second look, recording how often review preserves a good grasp, how many failures remain recoverable at the pause and the elapsed time to completion.

### Related Papers

- [How Tripwire interrupts motion when a person intervenes](/paper/p/2611.27182/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 허공에서 손가락을 닫아도 파지 명령은 정상 종료될 수 있다. 이때 프로그램은 오류를 보고하지 않고 빈손으로 운반을 시작한다.
- **기여.** Fast Monitor, Slow Agent(FMSA)에서는 영상을 보는 monitor가 일시 정지를 요청한다. 프로그램을 작성한 agent가 현장을 다시 보고 재개, 남은 코드 수정, 종료 중 하나를 고른다.
- **핵심 설계.** 영상마다 현재 동작 단계인 phase의 판정 규칙을 붙인다. 학습할 때는 응답 세 개 중 하나라도 틀린 구간에 세 개 모두 맞힌 구간의 두 배로 sampling weight를 준다.
- **검증.** 시뮬레이션 20회에서 뽑은 video window 607개로 평가했다. Qwen3.5-9B의 전체 파라미터를 GRPO로 학습하자 응답 단위 intervention recall은 19.82%에서 96.40%로 올랐고 false-positive rate는 3.77%에서 0.26%로 내렸다.
- **한계.** 별도의 27B monitor를 쓴 시뮬레이션 한 건에서 두 번 멈춰 복구했다. 실물 로봇에서 정지 요청이 실패를 얼마나 자주 만회하고 시간이 얼마나 더 드는지는 남은 질문이다.

{% assign carton = page.figures[0] %}{% include paper-figure.html figure=carton lang="ko" %}

## 작동 원리

### 빈 gripper를 보면 언제 멈춰야 할까?

우유팩은 바구니 밖에 있고 gripper는 비어 있다. 우유팩을 집어 바구니에 넣는 task를 막 시작했다면 자연스러운 장면이다. 이번에는 로봇이 바구니에 우유팩을 놓으려고 손가락을 벌린 뒤 팔을 빼는 중이라고 하자. gripper가 비어 있는 것은 여전히 정상이다. 그런데 우유팩이 바구니 밖에 남아 있다면 개입해야 한다. 같은 장면을 다르게 읽게 한 단서는 프로그램이 방금 시도한 동작이다. [§1](https://arxiv.org/pdf/2612.26338v1#page=2) · [Table 2](https://arxiv.org/pdf/2612.26338v1#page=6)

[Code as Policies의 블록 이동 예시](/paper/p/2209.07753/)처럼 프로그램은 한 번 움직일 때마다 물체 위치를 다시 조회할 수 있다. 어떤 결과를 검사할지는 여전히 코드를 작성할 때 정해야 한다. FMSA의 coding agent는 지시문, 초기 장면, 로봇이 제공하는 인터페이스를 받는다. 실행 전에 스크립트를 작성하면서 phase 경계를 표시하고 각 phase에서 쓸 prompt까지 만든다. 이제 실행기는 매번 agent를 부르지 않고도 해당 규칙을 꺼낼 수 있다. Phase 표시는 제어기가 어떤 동작을 하려는지 알려 준다. 실제로 그 동작에 성공했는지는 카메라로 확인한다. [§§4.1–4.3](https://arxiv.org/pdf/2612.26338v1#page=5)

들어 올리는 단계에서 손가락 사이가 분명히 비어 있고 우유팩도 제자리에 남았다면 monitor가 경보를 내야 한다. 손목이 잠깐 시야를 가렸을 때 우유팩이 안 보인다는 사실만으로는 파지 실패를 확정할 수 없다. 다만 global camera 시야가 크게 가려지면 관측을 복원해야 할 수 있어 별도의 개입 조건으로 둔다. 따라서 개입이 필요하다는 label은 지금 보이는 근거만으로도 검토를 요청할 만하다는 뜻이다. 개입이 불필요하다는 판정이 나와도 최종 성공 여부는 아직 모른다. [§3.1](https://arxiv.org/pdf/2612.26338v1#page=4) · [부록 B.1](https://arxiv.org/pdf/2612.26338v1#page=18)

### 어느 시점의 영상을 넘길까?

실행기는 1초마다 현재 phase 안에서 최근 최대 3초의 영상을 잘라 하나의 window로 만든다. 장면 전체를 보는 global camera와 손목에 달린 wrist camera의 시간축을 맞춘 뒤 일정한 간격으로 frame을 한 쌍에서 여덟 쌍까지 뽑고, 시각과 현재 prompt를 함께 묶어 보낸다. Vision-language model(VLM)은 두 카메라의 영상과 task 규칙을 받는다. 이전 응답 이력이나 촉각 신호, action policy의 hidden state는 받지 않는다. 먼저 `describe`에 보이는 상황을 짧게 쓰고 `abnormal`에 Boolean 판정을 적는다. 앞서 만든 설명을 다음 판정의 근거로 활용할 수 있지만, 설명이 틀리면 판정까지 흔들릴 수 있다. [식 1](https://arxiv.org/pdf/2612.26338v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.26338v1#page=6)

아래 시간축 예시에서는 첫 phase가 2.4초에 끝난다. Monitor는 이미 1초와 2초에 끝나는 window를 받았다. 다음 정규 주기까지 기다리면 마지막 0.4초를 새 동작의 규칙으로 판단할 위험이 있다. 실행기는 0초부터 2.4초 전체를 담은 W3에 이전 prompt를 붙여 보내고 버퍼를 비운다. 다음 W4에는 2.4초부터 3.4초 구간만 새 prompt와 함께 넣는다. 한 phase가 1초도 안 돼 끝나도 마지막 window를 보낼 수 있다. [Fig. 2와 식 2](https://arxiv.org/pdf/2612.26338v1#page=5)

{% assign windows = page.figures[1] %}{% include paper-figure.html figure=windows lang="ko" %}

### 우유팩을 한 번 옮기는 동안 두 번 멈춘 이유

저자들은 LIBERO 기반 시뮬레이터에 물체를 바구니에 넣는 자체 task를 만들고 ASPIRE로 코드를 실행했다. [ASPIRE의 라디오 사례](/paper/p/2607.00272/)에서는 실행 기록으로 실패 지점을 찾아 다음 실행에서 수정안을 검증한다. 이번 실험의 수정안은 첫 시도에서 물체가 이동한 바로 그 장면부터 작동해야 한다. Monitor는 요청 두 개를 담는 큐를 통해 비동기로 추론하고, 장면을 바꿀 권한은 시뮬레이션 스레드에만 있다. 경보가 오면 다음 시뮬레이션 step 직전에 멈춰 관절과 gripper 상태, pose와 시간을 저장하고 대기 중인 요청을 폐기한다. Agent는 경보를 일으킨 영상과 prompt를 정지 시점에 새로 받은 두 카메라 영상, 조회 가능한 제어 상태, 현재 스크립트와 대조한다. [§§4.5, 5.1](https://arxiv.org/pdf/2612.26338v1#page=9)

0.00초에는 우유팩이 바구니 밖에서 출발한다. 24.60초에는 로봇이 우유팩을 놓고 팔을 빼기 시작했는데도 우유팩이 바구니 밖에 남았다. Agent는 우유팩이 떨어진 위치에서 다시 집도록 남은 스크립트를 교체한다. 실행기는 새 코드의 인터페이스를 확인한 뒤 저장해 둔 상태에서 실행을 재개한다. 새 frame을 모으기 전에 실행 버전을 올리고 영상 버퍼를 비운다. 이전 프로그램을 보고 내린 판정이 늦게 도착해도 새 파지 동작을 중단시키지 못한다. [§4.5](https://arxiv.org/pdf/2612.26338v1#page=9) · [§5.6](https://arxiv.org/pdf/2612.26338v1#page=13)

37.30초에 monitor는 gripper가 비었다고 보고한다. 정지 시점의 최신 카메라 영상에는 손가락 사이에 우유팩이 보인다. Agent는 성공한 파지를 유지한 채 수정된 스크립트를 그대로 재개한다. 50.05초에 우유팩은 바구니 안에 있다. 모두 시뮬레이션 시각이다. 두 번 모두 agent에게는 task를 종료할 선택지도 있었다. 경보가 날 때마다 자동으로 다시 집었다면 두 번째 정지에서 이미 성공한 파지를 포기했을 것이다. [Fig. 4](https://arxiv.org/pdf/2612.26338v1#page=14)

### Monitor가 더 살펴볼 구간을 고르는 학습 과정

학습 중 coding agent와 action policy는 고정한다. 사전 학습된 VLM에 이 task 전용 supervised fine-tuning을 거치지 않고 곧바로 Group Relative Policy Optimization(GRPO)을 적용한다. 여기서 학습 rollout 한 번은 녹화된 영상에 응답 하나를 생성하는 일이다. 로봇은 움직이지 않는다. 정상 대조군과 고장을 주입하기 전에 온전히 끝난 구간 중 미리 정한 정상 조건을 만족하는 것은 바로 음성으로 표시한다. 나머지는 agent가 실제로 뽑힌 frame과 prompt만 보고 label을 제안한 뒤 사람이 하나씩 확인하거나 고친다. 고장을 주입해도 뽑힌 frame에 드러나지 않을 수 있어 주입 기록은 입력에서 뺀다. [§4.4](https://arxiv.org/pdf/2612.26338v1#page=6) · [부록 A](https://arxiv.org/pdf/2612.26338v1#page=18)

1. **학습용 window마다 먼저 세 번 묻는다.** 형식 오류는 −1점, 형식을 지킨 오답은 0점, 형식을 지킨 정답은 +1점이다. 엄격한 JSON 규칙은 비어 있지 않은 설명 문자열과 Boolean 판정만 하나씩 허용한다. 세 번 모두 +1점이면 pool A, 한 번만 틀려도 B로 보낸다. 정상적으로 잠시 멈춘 장면에 경보를 내도 파지 실패를 놓쳤을 때처럼 B로 간다. [식 3, 6](https://arxiv.org/pdf/2612.26338v1#page=7)
2. **복원 추출하고 응답 여덟 개를 새로 만든다.** B의 각 window에는 가중치 2, A에는 1을 준다. 예를 들어 A에 8개, B에 2개가 있다면 전체 가중치 12 중 B가 4를 차지해 한 번 뽑을 때 B가 나올 확률은 3분의 1이다. 학습에 따라 이 비율이 달라진다. 저자들은 이렇게 달라진 표집 분포를 목적함수에도 그대로 반영한다. 모델은 thinking을 끄고 temperature 0.9에서 응답마다 최대 128개 token을 생성한다. [식 7–8](https://arxiv.org/pdf/2612.26338v1#page=8) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)
3. **같은 영상을 본 응답끼리 비교한다.** 각 reward에서 group 평균을 빼고, 표준편차에 작은 상수를 더한 값으로 나눈다. GRPO는 이 상대적인 advantage를 써서 더 나은 응답의 확률은 높이고 더 나쁜 응답의 확률은 낮춘다. 목적함수에서 갱신 전후의 token 확률비에 clipping을 적용하며 KL 계수는 0이다. 여덟 응답이 모두 오답이어도 점수가 같으면 선호할 답이 없다. 반대로 −1점과 0점만 섞여 있어도 형식을 지키는 법을 배울 수 있다. [식 4–5](https://arxiv.org/pdf/2612.26338v1#page=7)
4. **다음에도 같은 window를 뽑을 수 있게 남겨 둔다.** 점수가 전부 같은 응답 group만 버린다. 점수 차이가 있는 group 여덟 개로 batch를 채우기 위해 최대 세 차례 다시 뽑는다. 그래도 부족하면 모인 만큼 쓰고 하나도 없으면 optimizer와 learning-rate scheduler를 모두 건너뛴다. 중복 추출, 폐기, 재추출까지 후보 group을 2,813개 생성할 때마다 갱신을 잠시 멈추고 모든 학습 window를 다시 세 번씩 검사해 pool을 새로 나눈다. [§4.4](https://arxiv.org/pdf/2612.26338v1#page=8) · [부록 C](https://arxiv.org/pdf/2612.26338v1#page=19) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)

{% assign training = page.figures[2] %}{% include paper-figure.html figure=training lang="ko" %}

## 검증 결과

### Recall 96.40%의 분모

저자들은 시뮬레이션에서 팔과 gripper로 물체를 바구니에 옮기는 과정을 global camera와 wrist camera로 녹화했다. 정상 trajectory와 여기에 교란을 가한 변형은 같은 split에 묶었다. 17개 task에서 학습에는 trajectory 78개와 window 2,813개, 검증에는 21개와 599개, 독립 시험에는 20개와 607개를 썼다. 오프라인 평가에서는 고정한 frame을 다시 보여 줬다. 각 window마다 temperature 0.9로 응답 여덟 개를 뽑아 투표 없이 하나씩 채점했다. 개입이 필요한 window 222개에서 얻은 응답 1,776개 중 제대로 경보를 낸 비율이 recall이다. 정상 window 385개에서 얻은 응답 3,080개 중 잘못 경보를 낸 비율이 오탐률이다. [§5.1과 Table 3](https://arxiv.org/pdf/2612.26338v1#page=10)

평가할 때는 Markdown 코드 블록 표시를 지운 뒤 Boolean `abnormal`을 읽을 수 있으면 추가 필드가 있어도 허용한다. 유효하지 않은 응답은 오답으로 세고 양성 예측에는 포함하지 않는다. 이 차이는 학습 전 9B에서 특히 크다. 전체 split을 합치면 엄격한 JSON 형식을 지킨 응답은 0.50%였는데, 규칙을 완화하니 판정을 읽을 수 있는 응답은 99.86%였다. 아래 표는 독립 시험만 대상으로 모든 조건에서 같은 완화 규칙을 적용한 결과다. [Table 4](https://arxiv.org/pdf/2612.26338v1#page=11) · [부록 B.2](https://arxiv.org/pdf/2612.26338v1#page=19)

| 오프라인 monitor · window 607개 | Intervention recall | False-positive rate |
| --- | --- | --- |
| Qwen3.5-9B, base → 전체 GRPO | 19.82% → **96.40%** | 3.77% → **0.26%** |
| Qwen3.5-9B, LoRA-GRPO | 73.65% | 18.38% |
| Qwen3.8-27B, base → 전체 GRPO | 58.95% → **95.16%** | 10.91% → **0.26%** |
| Qwen3.8-27B, LoRA-GRPO | 77.98% | 13.90% |

9B 전체를 학습하자 recall이 76.58%p 오르고 오탐률은 3.51%p 내렸다. 두 학습법에서 데이터, reward, 표집 방식과 응답 생성 설정은 같았다. 전체 GRPO는 언어 모델과 visual encoder, 두 모듈을 잇는 alignment module을 함께 갱신했다. Low-rank adaptation(LoRA)은 이들 가중치를 고정하고 언어 모델 쪽 adapter만 학습했다. 이 조건에서는 전체 갱신이 유리했다. Visual encoder만 따로 갱신했을 때의 기여도는 이 비교로 분리할 수 없다. [§5.3](https://arxiv.org/pdf/2612.26338v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.26338v1#page=12) · [Table 9](https://arxiv.org/pdf/2612.26338v1#page=20)

### 학습 비용 65.1%는 어디서 줄었나?

세 실험 모두 Qwen3.5-9B 전체를 갱신했다. 학습 데이터와 세 가지 reward 값이 같고 한 번 뽑은 window마다 응답을 여덟 개씩 생성했다. 각 실험에서 기록한 학습은 20라운드이며 검증용 평균 reward가 가장 높은 checkpoint를 골랐다. 여기서 한 라운드와 pool을 다시 나누는 sampling epoch는 단위가 다를 수 있다. A800 GPU 사용 시간에는 사전 검사, pool 재분류, 재추출과 검증까지 포함한다. [Table 6](https://arxiv.org/pdf/2612.26338v1#page=12) · [부록 C.2](https://arxiv.org/pdf/2612.26338v1#page=19)

| 학습 설정 · 같은 오프라인 시험 | Recall | False-positive rate | A800 GPU-hours |
| --- | --- | --- | --- |
| 균등 표집 | **97.24%** | 1.53% | 961.52 |
| 균등 표집과 필터링 | 91.05% | **0.00%** | 1,062.48 |
| 동적 층화 표집과 필터링 | 96.40% | 0.26% | **335.91** |

균등 표집에 필터링을 붙인 실험에서는 응답 간 점수 차이가 있는 group의 비율이 약 1%까지 떨어졌다. 세 번 다시 뽑아도 batch를 못 채우면 이 실험은 처음 뽑은 batch로 돌아갔다. 동적 층화 실험은 조건을 통과한 group만 쓰고 하나도 없으면 갱신을 건너뛰었다. 필터링 없는 균등 표집에서 동적 층화와 필터링을 함께 쓰는 설정으로 바꾸자 A800 사용량이 961.52 GPU-hours에서 335.91 GPU-hours로 65.1% 줄었다. 후보별 가중치, 필터링, batch가 덜 찼을 때의 처리 방식이 함께 바뀌었다. Recall은 균등 표집이 0.84%p 더 높았고 오탐률은 동적 층화 쪽이 1.27%p 더 낮았다. 이 표로 알 수 있는 것은 학습 비용이며 배포한 monitor의 속도는 별도로 측정해야 한다. [§5.4](https://arxiv.org/pdf/2612.26338v1#page=12)

### 장면이 달라지면 경보는 어떻게 바뀔까?

**처음 보는 물체.** 컵 두 개와 병, 모카포트, 책에 각각 정상적인 일시 정지부터 카메라 가림까지 일곱 상황을 적용했다. 따로 남겨 둔 trajectory 35개에서 개입 window 415개, 정상 window 1,191개가 나왔다. 9B의 전체 학습 전후를 같은 시험 영상에서 비교하니 recall은 20.72%에서 98.31%로 올랐지만 오탐률도 1.90%에서 2.80%로 올랐다. 27B에서는 recall이 63.95%에서 98.80%로 올랐고 오탐률은 7.77%에서 1.35%로 내렸다. 물체와 배치는 새로웠고 바구니에 옮기는 task 구조와 실패 유형은 그대로였다. [§5.5](https://arxiv.org/pdf/2612.26338v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.26338v1#page=13)

**한 번의 파지 실패에 두 가지 판정.** 별도의 오프라인 사례에서 학습 전 BF16 27B 모델은 들어 올리는 단계의 동일한 prompt를 두 번 받았다. 첫 영상의 마지막 표본은 8.60초 frame이다. 수프 캔은 여전히 탁자 위에 있었다. 모델은 캔을 들어 올렸다고 답했다. 다음 영상은 앞 영상과 2초 겹치며 마지막으로 뽑힌 frame은 9.60초였다. 이번에는 손가락 사이가 비어 있음을 알아보고 경보를 냈다. 사람은 두 영상 모두 개입이 필요하다고 판정했다. 하나의 실패가 한 번의 누락과 한 번의 적중으로 집계된다. 이 집계만으로는 경보가 도착한 시점에도 팔이 실패를 만회할 수 있었는지 알기 어렵다. [Fig. 5와 Table 10](https://arxiv.org/pdf/2612.26338v1#page=21) · [부록 D.1](https://arxiv.org/pdf/2612.26338v1#page=22)

{% assign soup = page.figures[3] %}{% include paper-figure.html figure=soup lang="ko" %}

**온라인 시뮬레이션.** 앞선 우유팩 실험은 가중치를 4-bit NF4로 양자화한 Qwen3.8-27B를 썼다. 한 episode에서 두 번 멈춰 한 번은 코드를 고치고 한 번은 그대로 진행했다. Table 4에서 학습 전 27B가 녹화 영상에 응답하는 데 걸린 시간은 평균 4.867초였다. 이 값으로 양자화 모델을 쓴 시스템이 얼마나 오래 멈췄는지는 알 수 없다. 감시 없이 실행한 agent와 여러 번 비교한 온라인 완수율이나 실제 경과 시간 차이는 제시하지 않았다. [Table 4](https://arxiv.org/pdf/2612.26338v1#page=11) · [§5.6](https://arxiv.org/pdf/2612.26338v1#page=13) · [부록 C.3](https://arxiv.org/pdf/2612.26338v1#page=19)

## 추가 분석

필자가 가져갈 설계는 정지를 요청할 때 본 영상과 복구 여부를 결정할 때 새로 본 영상을 구분하는 방식이다. 우유팩 사례에서는 두 번째 확인 덕분에 이미 잘 잡은 물체를 다시 집을 필요가 없었다. [Fig. 4](https://arxiv.org/pdf/2612.26338v1#page=14)

**한계(저자).** 잘못된 phase나 부정확한 설명이 판정을 그르칠 수 있고 reward는 설명의 사실 여부를 검사하지 않는다. [§6](https://arxiv.org/pdf/2612.26338v1#page=14)

**확인 제안.** 같은 교란을 가한 시뮬레이션에서 정지 시점에 영상을 다시 보는 조건과 생략하는 조건을 비교해 성공한 파지를 지킨 횟수, 정지 시점에도 복구 가능한 실패 수, 완료까지 걸린 시간을 기록해 볼 수 있다.

### 관련 논문

- [Tripwire가 사람의 개입에 맞춰 로봇 동작을 멈추는 방식](/paper/p/2611.27182/)
