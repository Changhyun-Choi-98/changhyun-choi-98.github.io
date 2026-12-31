---
layout: paper-brief
nav_exclude: true
section: paper
title: "Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation"
description: "Robota-PD-Fast raised low-effort LIBERO success from 13.3% to 46.3%. How much did Lite gain against PEAR when training compute was matched?"
paper_id: arxiv:2612.46308
permalink: /paper/p/2612.46308/
comment_id: paper-2612.46308
date: 2026-12-31
published_on: 2026-12-29
language: en
comments: true
authors: ["Peiran Wu", "Yunze Liu", "Jing Wang", "Haonan Ge", "Yuchao Gu", "Jin Cao", "Yunong Liu", "Zhuoyang Zhang", "Wenkun He", "Yecheng Wu", "Dantong Niu", "Zhen Dong", "Yuke Zhu", "Linxi Fan", "Song Han", "Han Cai"]
affiliations: ["NVIDIA"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.46308v1"
aliases: ["Robota-PD", "Robota-PD-Fast", "Robota-PD-Lite", "Privileged Distillation", "Qwen3.8-27B"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.46308v1"
  - label: "Project"
    url: "https://robota-ai.github.io/robota-pd/"
  - label: "Repository (code forthcoming)"
    url: "https://github.com/robota-ai/robota"
summary: "Robota-PD-Fast used 36 thinking tokens to decide that a bowl was ready to lift. Across 2,000 LIBERO episodes it averaged 370 per turn and succeeded 46.3% of the time, up from 13.3% for PEAR at the same low effort."
summary_ko: "Robota-PD-Fast는 검은 그릇을 집었다고 판단하고 들어 올리기로 결정하는 데 thinking token 36개를 썼다. LIBERO 2,000회에서 turn당 평균 370개를 썼고, 같은 low effort에서 성공률은 PEAR 13.3%, Fast 46.3%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.3d-perception, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, goal.compute-efficiency, goal.inference-acceleration, goal.success-improvement, repro.hyperparameters]
featured_tags: [system.rua, learning.online-rl, transfer.distillation, bench.libero, goal.compute-efficiency]
conditions:
  - label: "Fast · PEAR LIBERO-only step 225 · xhigh teacher and low-effort student"
    source: "§§2.1–2.2, 3.1, Fig. 3 and Table 5, pp. 4–6, 8, 17–18"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, transfer.distillation, acceleration.policy-distillation, acceleration.speculative-decoding, acceleration.caching, bench.libero, evalenv.simulation, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, modality.language, execution.closed-loop, action.cartesian-delta, action.gripper-command]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [origin.privileged, origin.simulated, use.training-target, stage.training-only]
  - label: "Fast · low effort · four LIBERO suites, including the bowl placement"
    source: "Fig. 3b, §3.2 and Fig. 5a,c, pp. 6, 8–10"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, execution.closed-loop, task.grasping, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "PEAR LIBERO-only step 225 · low effort rerun on four LIBERO suites"
    source: "§§3.2, 4.1 and Fig. 5a,c, pp. 8–10"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, probe.re-evaluation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Fast · zero-shot dual-arm General Pickup and Align Blocks"
    source: "§§3.2, 4.1 and Fig. 5b,c, pp. 8–10"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, exposure.zero-shot, unseen.unseen-robot, unseen.unseen-task, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, task.grasping, metric.success-rate]
  - label: "PEAR LIBERO-only · zero-shot low-effort control on RoboDojo"
    source: "§§3.2, 4.1 and Fig. 5b,c, pp. 8–10"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, exposure.zero-shot, unseen.unseen-robot, unseen.unseen-task, metric.success-rate]
  - label: "Lite · privileged teacher with projected simulator coordinates and heights"
    source: "§2.3, Fig. 4, Table 1 and Appendix A, pp. 7–8, 10, 17, 19"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, evalenv.simulation, bench.libero, agent.tool-use, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input, stage.training-only]
  - label: "Lite · student with calibrated RGB views, perception reward and Stage 2 distillation"
    source: "§§2.3, 3.1, Fig. 4 and Table 6, pp. 7–8, 17, 19"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, transfer.distillation, acceleration.speculative-decoding, bench.libero, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, agent.tool-use, agent.self-verification, cameraview.multi-view, modality.language, action.cartesian-delta, execution.closed-loop, role.state-estimator]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [origin.privileged, origin.simulated, use.training-target, stage.training-only]
  - label: "Lite · student stages on three LIBERO suites and extension to Long"
    source: "§§4.2–4.3, Tables 1–2 and Fig. 6, pp. 10–12"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, agent.tool-use, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, probe.matched-baseline, ablation.compute-matched]
  - label: "PEAR LIBERO-only · direct pose reproduction at the three-suite Lite budget"
    source: "§3.2, Table 1 and Fig. 6, pp. 8, 10–11"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, learning.online-rl, ablation.compute-matched, probe.matched-baseline, action.cartesian-pose, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Official PEAR · steps 148 and 225, plus step 225 with the interface changed"
    source: "§3.2 and Tables 1–2, pp. 8, 10–12"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-27B base · direct poses and the geometry tools before robot training"
    source: "§4.2 and Table 1, pp. 9–10"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Four-suite Lite · LIBERO-Plus and LIBERO-Pro perturbations"
    source: "§§3.2, 4.3 and Fig. 7, pp. 9, 11–12"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, probe.input-perturbation, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Final PEAR LIBERO-only · LIBERO-Plus and LIBERO-Pro perturbations"
    source: "§4.3 and Fig. 7, pp. 11–12"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, bench.libero-pro, probe.input-perturbation, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Three-suite Lite · BOP YCB-Video stereo localization, parsed pairs only"
    source: "§§3.2, 4.4 and Table 3, pp. 9, 13"
    tags: [methodrole.proposed-method, transfer.sim-to-real, exposure.zero-shot, protocol.offline-evaluation, datasource.real-world-data, dataunit.image-pair, resourcerole.evaluation-source, cameraview.multi-view, object.clutter, metric.pose-error]
    sensors:
      - [modality.rgb, origin.measured, stage.offline-assessment, use.evaluation-only]
  - label: "PEAR LIBERO-only and Qwen3.8-27B base · BOP YCB-Video localization"
    source: "§§3.2, 4.4 and Table 3, pp. 9, 13"
    tags: [methodrole.baseline, modelname.qwen, exposure.zero-shot, protocol.offline-evaluation, datasource.real-world-data, dataunit.image-pair, cameraview.multi-view, metric.pose-error]
    sensors:
      - [modality.rgb, origin.measured, stage.offline-assessment, use.evaluation-only]
  - label: "Three-suite Lite · general reasoning and multimodal tests"
    source: "§§3.2, 4.5 and Table 4, pp. 9, 13"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "Published base and RoboDojo-trained PEAR results on general benchmarks"
    source: "§§3.2, 4.5 and Table 4, pp. 9, 13"
    tags: [methodrole.baseline, modelname.qwen, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, metric.task-score]
figures:
  - image: "/paper/p/2612.46308/images/fig3-bowl.png"
    alt:
      en: "PEAR and Fast attempt the same bowl transfer at different reasoning settings."
      ko: "같은 그릇 옮기기를 PEAR와 Fast가 서로 다른 reasoning effort로 시도한 결과"
    caption:
      en: "In panel b each square represents 100 thinking tokens. The bottom row shows a 36-token decision on turn six and the result three turns later."
      ko: "패널 b의 작은 네모 한 칸은 thinking token 100개다. 맨 아래 행에서 여섯 번째 turn의 36개 token과 세 turn 뒤의 결과를 함께 읽으면 된다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.46308v1#page=6"
  - image: "/paper/p/2612.46308/images/fig4-geometry.png"
    alt:
      en: "Two camera rays meet near a bowl and a planar box supplies a candidate grasp yaw."
      ko: "그릇 근처에서 만나는 두 카메라의 광선과 grasp yaw 후보를 구하는 평면 사각형"
    caption:
      en: "Follow the rays in b, then the green bypass in c. The student supplies its own coordinates to the same geometry routine throughout training and execution."
      ko: "패널 b의 두 광선과 c의 초록색 화살표를 따라가 보자. 학생은 학습할 때도 실행할 때도 직접 고른 좌표를 같은 기하 계산에 넣는다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.46308v1#page=7"
  - image: "/paper/p/2612.46308/images/fig5-effort.png"
    alt:
      en: "Success and mean thinking tokens per turn on four LIBERO suites and two RoboDojo tasks."
      ko: "LIBERO 네 suite와 RoboDojo 두 과제에서의 성공률과 turn당 평균 thinking token 수"
    caption:
      en: "Read one column vertically. On Align Blocks the mean falls from 1,380 to 480 tokens, while four of every five Fast attempts still fail."
      ko: "같은 열의 위아래를 짝지어 읽는다. Align Blocks에서는 평균 1,380개에서 480개로 줄어도 Fast의 다섯 번 중 네 번은 실패한다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.46308v1#page=10"
  - image: "/paper/p/2612.46308/images/fig6-compute.png"
    alt:
      en: "Lite and PEAR training curves alongside full evaluations at three compute budgets."
      ko: "Lite와 PEAR의 학습 곡선 및 세 가지 계산량에서 전체 평가를 마친 결과"
    caption:
      en: "Panel a tracks training success. In b, compare the two dots near 4,700 GPU-hours vertically, then find the official PEAR checkpoint nearest Lite in success rate."
      ko: "패널 a는 학습 중 성공률이다. 패널 b에서 4,700 GPU-hours 근처 두 점을 위아래로 비교한 뒤, 오른쪽에서 Lite와 성공률이 가장 가까운 PEAR 공식 checkpoint를 찾아보자."
    locator: "Fig. 6"
    source: "https://arxiv.org/pdf/2612.46308v1#page=11"
---

## At a Glance

- **Problem.** Asking an agent trained to reason at length to spend fewer tokens can leave it repeating a move that already failed.
- **Contribution.** Robota-PD trains a student in simulation alongside a frozen teacher. Fast shortens decisions for an existing agent. Lite teaches a new one to use geometry tools.
- **Novelty.** A failed attempt can earn credit for moving the right object. A success beyond the teacher can carry extra weight in the policy update. The student generates every token it learns from.
- **Evidence.** At low reasoning effort, Fast raised LIBERO success from 13.3% to 46.3% while averaging 370 thinking tokens per turn, down from 920. At matched training compute on three suites, Lite scored 72.7% against 33.9% for a PEAR reproduction.
- **Limitation.** The authors measured object localization on real images. The robot manipulation trials took place in simulation.

{% assign bowl = page.figures[0] %}
{% include paper-figure.html figure=bowl lang="en" %}

## Mechanism

### When is it time to lift the bowl?

A cookie box identifies the black bowl to pick up in a LIBERO-Spatial scene. The plate is the destination. By turn eight, PEAR at low reasoning effort has a puzzle. It has asked the gripper to descend by 13 or 14 cm several times, yet the reported height has barely changed. It spends 1,986 thinking tokens on that turn. The attempt ends in failure on turn eleven. The trace reveals the discrepancy but leaves its physical cause open. [Fig. 3b](https://arxiv.org/pdf/2612.46308v1#page=6)

On turn six, Fast reads a gripper width of 1.1, infers that the fingers have closed around the rim and decides to lift the bowl. Its reasoning takes 36 tokens and proposes raising the gripper to about 25 cm. The simulator still has to accept the placement. It records success on turn nine, after about 2,100 thinking tokens across the episode. The original PEAR at its highest effort, `xhigh`, also succeeds, on turn ten with about 17,300 tokens. That eightfold difference belongs to one episode.

Each turn gives the vision-language model the instruction, camera observations and robot state in the ongoing conversation. Fast writes a JSON action directly. The simulator executes it and returns fresh images and a new state reading before the next decision. The episode ends on task completion, exhaustion of the turn or context budget, or a response without a valid action. A width reading can prompt a lift, but the simulator judges the final task. [Appendix A](https://arxiv.org/pdf/2612.46308v1#page=17) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

### How can a failed attempt teach the student?

Fast starts with two copies of the Qwen3.8-27B agent from [PEAR’s simulation training](/paper/p/2611.18562/), both at the last LIBERO-only checkpoint, step 225. The teacher keeps its weights fixed and uses `xhigh`. The student runs at `low`. Each samples eight complete attempts from the same initial state during training. At deployment the student acts alone. [§§2.1–2.2](https://arxiv.org/pdf/2612.46308v1#page=5)

Imagine two failures in the bowl task. One gripper stops just above the rim. The other carries the bowl halfway to the plate and drops it. Both earn zero for the task. If at least one teacher succeeds, the second failure can earn more trajectory credit. The algorithm identifies objects displaced by more than 2 cm in the successful teacher attempt. The student must move an object at least 1.5 cm to earn the part of its score based on object motion.

For each object that passes the motion test, the algorithm combines progress toward the goal with similarity of the two 3D paths. Dynamic time warping lets a slower carry match a faster one by comparing corresponding points along the paths. This component has 80% of the weight. The remaining 20% measures how close the gripper got, so even the first failure can earn something. Path similarity and reach decay exponentially over a 15 cm length scale. The score averages over the teacher’s active objects, multiplies the result by 1 minus 0.15 times the fraction of rejected calls and uses the best match among successful teachers. It contributes at most 0.30 to a failed attempt. If every teacher fails, this term vanishes. [Eq. 2](https://arxiv.org/pdf/2612.46308v1#page=5) · [Reward settings](https://arxiv.org/pdf/2612.46308v1#page=18)

### Why 36 tokens alone earn no bonus

Fast counts the thinking tokens before the closing tag on each turn. The first 1,024 are free. The excess grows linearly to a cap at 3,072. Half of the penalty comes from the average normalized excess and half from the worst turn. Exhausting the response budget costs the full 0.20. The worst turn matters because one long stall can disappear into an otherwise short average.

The bonus depends on the **mean across the entire attempt** and requires a valid success without a parse error or exhausted budget. It rises from zero at 1,024 tokens to 0.08 at 256 or fewer. Take the rounded total in the example and divide 2,100 by nine. That gives roughly 233 tokens per turn, enough for the full bonus under those conditions. This calculation illustrates the training rule. Figure 3 reports an evaluation trace and gives no bonus log. Even with the largest penalty, a success scores at least 0.80, above the best possible failure at 0.30. [Eqs. 6–7](https://arxiv.org/pdf/2612.46308v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

The update uses only the eight student returns. Groups with identical returns drop out. In each remaining group, subtract the mean from each return and divide by the population standard deviation plus a small stabilizer. The result, called the **advantage**, controls the weight on the reasoning and action tokens of that attempt. A positive weight encourages the sequence. The loss excludes teacher tokens, and the group statistics exclude teacher returns.

What if the student succeeds where every teacher fails? The Boost rule requires all eight teacher attempts to finish before timeout. It takes the larger of the successful student’s advantage and 0.25, then multiplies by 1.35. The reward stays fixed. For example, if six students succeed and two fail with equal returns within each class, each success has an advantage of approximately √(2/6), or 0.58. Boost brings it to about 0.78. A missing teacher result would leave it at 0.58. [Eq. 1](https://arxiv.org/pdf/2612.46308v1#page=4) · [Eqs. 3–4](https://arxiv.org/pdf/2612.46308v1#page=5)

One AdamW step at a learning rate of 10⁻⁶ uses 16 retained groups. The loss averages negative log probabilities weighted by advantage across student assistant tokens, without clipping or a KL penalty. Asynchronous workers can lag by four policy versions. The authors apply score centering using the sampler’s top 32 token log probabilities. Fast runs 40 updates on Spatial, Object and Goal for about 200 equivalent H100 GPU-hours beyond its starting checkpoint. [Appendix A](https://arxiv.org/pdf/2612.46308v1#page=17) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

### How Lite gets depth from two pixels

{% assign geometry = page.figures[1] %}
{% include paper-figure.html figure=geometry lang="en" %}

Lite starts from the base Qwen3.8-27B model. Its **harness** is a set of deterministic geometry and execution tools. Each turn supplies two calibrated RGB views, one from above and one from the right wrist, plus proprioception, the instruction and a condensed history. The model chooses a point in each view and passes normalized pixel coordinates to `locate`. Calibration turns each point into a 3D ray. With imperfect picks the rays may miss each other. The tool returns the point that minimizes the sum of squared distances to them and checks where it projects back into each image. [Fig. 4](https://arxiv.org/pdf/2612.46308v1#page=7)

A single view also works if the model supplies a height. The ray intersects the horizontal plane at that height. Given an outline and a height, `measure` fits a minimum-area rectangle on the plane to estimate footprint and grasp yaw. The model can inspect the projected points with `look` and test whether the arm can reach a pose with `reach`. A motion command specifies a Cartesian increment up to 0.40 m and 90°. Inverse kinematics converts a straight Cartesian path into joint targets. Reaching the target, making contact or finding it unreachable leads back to a fresh observation.

In Stage 1 the teacher and student train independently. For the teacher, the simulator substitutes projected coordinates and heights in the tool calls. It accepts the geometric result within 2 mm of truth, retries with finer decimal precision and falls back to the teacher’s own inputs if needed. The teacher learns from task success alone. The student always supplies its own estimates. Its last localization and measurement calls for each task object are replayed against simulator truth to score image pointing, depth and planar pose. Small errors get full credit, then the score falls on a logarithmic scale to zero. [§2.3](https://arxiv.org/pdf/2612.46308v1#page=8) · [Privileged harness](https://arxiv.org/pdf/2612.46308v1#page=17)

Stage 2 freezes the step-158 teacher and continues the step-162 student for 219 updates. The student keeps its binary task reward and up to 0.30 for perception. It gains the same conditional trajectory credit and Boost as Fast. Even perfect perception and motion credit sum to only 0.60 on a failure. At inference the student runs the geometry tools on its own, with no teacher or simulator labels. [Table 6](https://arxiv.org/pdf/2612.46308v1#page=19)

## Evidence

### Hold reasoning effort fixed for Fast

{% assign effort = page.figures[2] %}
{% include paper-figure.html figure=effort lang="en" %}

Both agents below run at low effort. The authors reran PEAR and measured 13.3% on LIBERO, where the PEAR paper had reported 21.9%. The comparison here uses the rerun throughout. The upper and lower bars in Figure 5 count different things. Success is a fraction of episodes. Thinking length averages over turns. Neither measure gives the elapsed time from observing a scene to moving the arm. [§3.2](https://arxiv.org/pdf/2612.46308v1#page=8) · [Fig. 5](https://arxiv.org/pdf/2612.46308v1#page=10)

| Closed-loop simulation | PEAR → Fast success | Mean thinking tokens per turn |
| --- | ---: | ---: |
| LIBERO, 40 tasks × 50 starts | 13.3% → 46.3% | 920 → 370 |
| RoboDojo, dual-arm pickup and alignment, 328 episodes | 17.7% → 29.3% | 1,120 → 420 |

The paper reports gains of 33.1 and 11.6 percentage points. Subtracting the displayed LIBERO rates gives 33.0 points at their printed precision. The Spatial suite containing the bowl example rises from 13.6% to 58.0%. Long rises from 0.8% to 14.8%, but the starting checkpoint had already seen Long. RoboDojo is a stronger transfer test because both tasks and the two-arm robot were new to both agents. Even there, Fast solves just 20% of Align Blocks episodes. [§4.1](https://arxiv.org/pdf/2612.46308v1#page=9)

### Which PEAR run answers the question about cost?

{% assign compute = page.figures[3] %}
{% include paper-figure.html figure=compute lang="en" %}

Each row below covers 1,500 simulated episodes across Spatial, Object and Goal, with ten tasks per suite and 50 trials per task. The authors count the cost of training both Lite branches, converting different accelerators to equivalent H100 GPU-hours. The right panel of Figure 6 shows the full evaluation. The 70.6% endpoint on the left tracks training success. [Table 1](https://arxiv.org/pdf/2612.46308v1#page=10) · [Fig. 6](https://arxiv.org/pdf/2612.46308v1#page=11)

| Model | Action interface | Cumulative GPU-hours | Success |
| --- | --- | ---: | ---: |
| PEAR reproduction | Direct poses | ≈4,700 | 33.9% |
| Lite after Stage 2 | Geometry tools | ≈4,700 | 72.7% |
| Official PEAR, step 148 | Direct poses | 13,000+ | 73.6% |
| Official PEAR, step 225, trained on Long too | Direct poses | 20,000+ | 81.4% |

At roughly 4,700 equivalent H100 GPU-hours each, Lite led the PEAR reproduction by 38.8 percentage points. The official step-148 checkpoint trained on the same three suites reached 73.6%, 0.9 points ahead of Lite at more than 2.7 times the compute. The first pair measures progress on a budget. The second asks how much training two systems used to reach similar scores.

Why hesitate to attribute the 38.8 points to the teacher? Before distillation the student already scores 46.3% after about 2,000 GPU-hours. Even before robot training, changing the base model’s interface raises success from 1.9% to 10.8%. The same switch on step-225 PEAR lowers it from 81.4% to 21.3%. The interface and the policy’s experience using it both matter. Stage 2 also adds training time. [§4.2](https://arxiv.org/pdf/2612.46308v1#page=11)

### What survives a change of scene?

Adding Long to Lite training raises four-suite success from 62.9% to 71.3% across 2,000 episodes. Lite uses 6,000+ equivalent GPU-hours against 20,000+ for PEAR at 74.4%. On LIBERO-Plus, the averages over 10,029 episodes are close at 61.3% and 62.2%. Perturbing the arm’s initial pose favors Lite by 23.8 points. Adding image noise favors PEAR by 14.0. The authors suggest that noise corrupts the two pixel choices before triangulation. On LIBERO-Pro, Lite scores 61.7% against 62.1% for PEAR over 7,999 episodes. [Table 2 and Fig. 7](https://arxiv.org/pdf/2612.46308v1#page=12)

The real-image test returns to **three-suite Lite**. For 500 calibrated stereo pairs from 12 cluttered BOP YCB-Video scenes with 21 objects, the model sees RGB and points twice. The evaluator triangulates and scores only pairs with valid predictions in both views. Mean 3D surface error falls from 3.30 cm for PEAR to 2.85 cm for Lite, against 3.11 cm for the base model. Table 3 omits the number of valid pairs per model. A point can lie inside both object masks and still give the wrong depth. No gripper moves in this test. [Protocol](https://arxiv.org/pdf/2612.46308v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.46308v1#page=13)

On four text reasoning tests Lite averages 89.0% versus 87.2% for the base model. On five multimodal and embodied tests they average 77.0% and 77.2%. The comparison uses previously reported baseline scores. As of December 31, 2026, the authors list the full code release as forthcoming. [Table 4](https://arxiv.org/pdf/2612.46308v1#page=13) · [Official repository](https://github.com/robota-ai/robota)

## Further Analysis

For a robot that rarely finishes a placement, the useful idea is to score how far it carried the object while leaving the final success test intact.

**Limitation (my assessment).** The Stage 1 and Stage 2 rows in [Table 1](https://arxiv.org/pdf/2612.46308v1#page=10) leave open how much extra practice alone would have helped.

**Proposed check.** Starting from the same Stage 1 student, give two runs the same total compute and geometry tools, enabling the teacher only in one. Count correct lifts, drops during transport and completed placements on matched starts to see where the extra signal changes behavior.

### Related Papers

- [PEAR-Go starts students partway through a carry](/paper/p/2612.29072/) so they can practice placing an object before they can reliably pick it up.
- [PodeRUA keeps a missed bowl grasp in the history](/paper/p/2612.45377/) and trains on the corrected command. Compare that choice with scoring the motion of the bowl during a failed attempt.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 오래 추론하도록 학습한 agent에게 짧게 답하라고 하면 이미 실패한 동작을 되풀이하기도 한다.
- **기여.** Robota-PD는 시뮬레이션에서 학생과 가중치를 고정한 교사에게 같은 과제를 준다. Fast는 기존 agent의 추론을 줄이고, Lite는 새 agent에게 기하 계산 도구를 쓰는 법을 가르친다.
- **Novelty.** 실패해도 목표 물체를 잘 옮긴 만큼 점수를 받는다. 교사가 모두 실패하고 학생만 성공하면 그 성공의 학습 비중을 키운다. 학생이 직접 생성한 token만 loss에 들어간다.
- **검증.** 같은 low effort에서 Fast는 LIBERO 성공률을 13.3%에서 46.3%로 높이면서 turn당 평균 thinking token을 920개에서 370개로 줄였다. 학습 계산량을 맞춘 세 suite 평가에서 Lite는 72.7%, PEAR 재현본은 33.9%였다.
- **한계.** 실물 영상에서는 물체의 위치를 얼마나 정확히 찾는지 측정했다. 로봇이 실제로 물체를 옮기는 과제는 시뮬레이션에서 평가했다.

{% assign bowl = page.figures[0] %}
{% include paper-figure.html figure=bowl lang="ko" %}

## 작동 원리

### 언제 그릇을 들어 올려야 할까?

LIBERO-Spatial의 한 장면에서 로봇은 과자 상자 옆의 검은 그릇을 집어 접시 위에 놓아야 한다. low effort로 실행한 PEAR는 여덟 번째 turn에 이르러 한 가지 이상한 점을 발견한다. gripper를 13~14 cm씩 아래로 여러 번 내리라고 했는데, 돌려받은 높이 값이 거의 그대로다. 이 turn에만 thinking token 1,986개를 쓴다. 시도는 열한 번째 turn에 실패로 끝난다. 명령과 관측이 어긋난 이유까지 그림에서 알 수는 없다. [Fig. 3b](https://arxiv.org/pdf/2612.46308v1#page=6)

여섯 번째 turn에 Fast는 gripper 폭이 1.1이라는 값을 보고 손가락이 그릇 테두리를 물었다고 판단해 그릇을 들어 올리기로 한다. 약 25 cm 높이까지 올리자는 판단에 쓴 thinking token은 36개다. 그래도 접시 위에 놓는 과제가 남아 있다. 시뮬레이터가 성공을 판정한 시점은 아홉 번째 turn이고 전체 추론량은 약 2,100개다. PEAR도 추론량을 최대로 설정한 `xhigh`에서는 열 번째 turn에 성공한다. 그때 쓴 약 17,300개와 비교한 8배 남짓의 차이는 이 한 장면에서 나온 값이다.

한 번의 판단과 실행을 묶어 turn이라고 부른다. vision-language model은 지금까지의 대화에서 지시문과 카메라 영상, 로봇 상태를 읽는다. Fast가 곧바로 JSON 형식으로 동작을 적으면 시뮬레이터는 그 동작을 실행하고 새 영상과 상태를 돌려준다. 모델은 이때 다음 동작을 정한다. 과제를 마치면 시도가 끝난다. turn 수나 문맥 길이가 한도에 이르거나 응답에 유효한 동작이 없어도 종료한다. gripper 폭은 모델이 다음 수를 정하는 단서이고 과제 성공 여부는 시뮬레이터가 판정한다. [부록 A](https://arxiv.org/pdf/2612.46308v1#page=17) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

### 같은 실패라도 그릇을 어디까지 옮겼을까?

Fast는 [PEAR가 시뮬레이션에서 학습한 Qwen3.8-27B](/paper/p/2611.18562/)를 두 벌 복사해 시작한다. 둘 다 LIBERO로만 학습한 마지막 checkpoint인 step 225다. 교사는 가중치를 고정하고 `xhigh`로 길게 추론한다. 학생은 `low`로 실행한다. 학습할 때 같은 초기 상태에서 교사와 학생이 각각 여덟 번씩 과제를 끝까지 시도한다. 배포할 때는 학생만 남는다. [§§2.1–2.2](https://arxiv.org/pdf/2612.46308v1#page=5)

그릇 옮기기에서 두 가지 실패를 가정해 보자. 한 번은 gripper가 그릇 테두리 바로 위에서 멈췄고, 다른 한 번은 그릇을 접시 쪽으로 절반쯤 옮기다 떨어뜨렸다. 과제 점수는 둘 다 0이다. 여기서 교사가 한 번이라도 성공했다면 두 번째 시도가 더 높은 trajectory reward를 받을 수 있다. 우선 교사가 성공한 시도에서 2 cm를 넘게 움직인 물체를 고른다. 학생도 같은 물체를 적어도 1.5 cm 움직여야 물체 이동에 해당하는 점수를 받는다.

물체마다 목표에 얼마나 가까워졌는지와 두 3D 궤적이 얼마나 닮았는지를 함께 본다. 속도가 다르더라도 이동 경로의 비슷한 지점을 차례로 대응시키는 방법이 dynamic time warping이다. 이렇게 구한 물체 이동 점수의 비중은 80%다. 나머지 20%는 gripper가 물체에 얼마나 가까이 갔는지로 정하니 첫 번째 시도에도 점수를 줄 수 있다. 경로 유사도와 접근 점수는 거리가 15 cm 늘 때마다 약 37%로 줄어든다. 대상 물체들에 대해 평균을 낸 뒤 호출이 거절된 비율에 0.15를 곱한 만큼의 비중을 뺀다. 교사가 여러 번 성공했다면 그중 학생과 가장 잘 맞는 궤적을 쓴다. 이 항목으로 실패한 학생이 받을 수 있는 점수는 최대 0.30이다. 교사도 모두 실패하면 이 항목은 0이 된다. [식 2](https://arxiv.org/pdf/2612.46308v1#page=5) · [계수 설정](https://arxiv.org/pdf/2612.46308v1#page=18)

### 36개만 썼는데도 왜 아직 보너스를 줄 수 없을까?

Fast는 매 turn마다 추론 종료 태그 앞에 생성한 thinking token을 센다. 1,024개까지는 감점이 없다. 그 뒤부터 3,072개까지는 초과한 만큼 선형으로 감점하고 이후에는 상한을 둔다. 감점의 절반은 전체 turn의 평균 초과분에서, 나머지 절반은 가장 많이 초과한 한 turn에서 온다. 평균만 쓰면 한 번 오래 막혔던 순간이 다른 짧은 turn에 묻힐 수 있다. 응답 예산을 다 쓰면 최대치인 0.20을 뺀다.

추론을 짧게 한 데 주는 보너스는 **시도 전체의 turn당 평균**으로 계산한다. 과제에 성공하고 응답 해석 오류나 예산 소진도 없어야 한다. 평균 1,024개에서는 보너스가 0이고 256개 이하에서 최대 0.08이다. 그림에 반올림해 표시한 약 2,100개를 아홉 turn으로 나누면 평균 약 233개다. 앞의 조건을 충족했다면 최대 보너스를 받을 수 있는 길이다. 이는 학습 규칙을 이해하기 위한 계산이다. Figure 3은 평가 사례를 보여주며 실제 보너스 기록은 싣지 않았다. 최대한 감점해도 성공 점수는 0.80 이상이라 실패의 상한 0.30보다 높다. [식 6–7](https://arxiv.org/pdf/2612.46308v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

이제 학생이 시도한 여덟 번의 총점만 모은다. 모두 같은 점수인 그룹은 버린다. 나머지 그룹에서는 각 점수에서 그룹 평균을 뺀 후, 모집단 표준편차에 작은 상수를 더한 값으로 나눈다. 이렇게 얻은 **advantage**가 그 시도에서 쓴 추론과 동작 token에 얼마나 큰 가중치를 둘지 정한다. 양수면 같은 맥락에서 해당 token을 생성할 확률을 높이는 방향으로 학습한다. 교사의 응답은 loss에서 빠지며 교사의 점수도 그룹 평균과 표준편차를 계산할 때 제외한다.

학생이 성공했는데 교사는 한 번도 못 풀었다면 어떨까? 교사의 여덟 시도가 제한 시간 안에 모두 끝나야 Boost를 적용한다. 성공한 학생의 advantage와 0.25 중 큰 값에 1.35를 곱한다. 총점은 그대로 둔다. 가령 학생 여섯 번이 성공하고 두 번이 실패했으며 성공끼리, 실패끼리 각각 점수가 같다면 성공한 시도의 advantage는 약 √(2/6), 즉 0.58이다. Boost를 적용하면 약 0.78이 된다. 교사의 결과가 하나라도 늦어 판정을 마치지 못했다면 0.58을 유지한다. [식 1](https://arxiv.org/pdf/2612.46308v1#page=4) · [식 3–4](https://arxiv.org/pdf/2612.46308v1#page=5)

이렇게 고른 그룹 16개로 AdamW를 한 번 적용한다. 학습률은 10⁻⁶이다. 학생이 생성한 각 token의 음의 로그 확률에 advantage를 곱한 뒤 전체 token에 걸쳐 평균을 내며, clipping과 KL penalty는 쓰지 않는다. 비동기로 시도를 수집하면 최신 policy와 최대 네 버전까지 차이가 난다. 저자들은 표본을 생성한 모델의 상위 32개 token 로그 확률로 score centering을 적용했다. Fast는 Spatial, Object, Goal에서 40번 업데이트한다. 출발점인 PEAR 학습비에 H100 환산 약 200 GPU-hours가 더 든다. [부록 A](https://arxiv.org/pdf/2612.46308v1#page=17) · [Table 5](https://arxiv.org/pdf/2612.46308v1#page=18)

### Lite는 두 픽셀에서 깊이를 어떻게 구할까?

{% assign geometry = page.figures[1] %}
{% include paper-figure.html figure=geometry lang="ko" %}

Lite는 기본 Qwen3.8-27B에서 출발한다. 여기서 **harness**는 모델이 요청한 기하 계산과 동작 실행을 맡는 도구 모음이다. 별도의 학습된 인식 모델은 없다. 매 turn마다 위쪽과 오른쪽 손목에 있는 카메라의 보정된 RGB 영상 두 장, 로봇 자신의 상태, 지시문, 압축한 상호작용 이력을 읽는다. 모델은 각 영상에서 한 점씩 골라 정규화한 픽셀 좌표를 `locate`에 넘긴다. 카메라 보정값을 알면 각 점을 지나는 3D 광선을 구할 수 있다. 두 점을 조금씩 잘못 찍으면 광선이 서로 비껴간다. 도구는 두 광선까지의 거리 제곱 합이 최소가 되는 점을 구하고, 다시 각 영상에 투영했을 때 어느 픽셀에 오는지도 확인한다. [Fig. 4](https://arxiv.org/pdf/2612.46308v1#page=7)

높이를 지정할 수 있다면 한 시점만으로도 그 높이의 수평면과 광선이 만나는 점을 구한다. `measure`는 외곽선 점들을 이 평면에 투영하고 모두 담을 수 있는 최소 면적의 사각형을 맞춘다. 이때 물체가 차지하는 바닥 면적과 gripper를 돌릴 각도를 추정할 수 있다. 모델은 `look`으로 투영한 위치를 영상에 겹쳐 보거나 `reach`로 로봇이 닿을 수 있는 자세인지 미리 확인할 수 있다. 동작 명령은 최대 0.40 m, 90°의 Cartesian pose 변화량을 지정한다. 역기구학으로 직선 경로를 따라갈 관절 목표를 계산한다. 목표에 닿거나 접촉이 생기거나 도달할 수 없다고 판명되면 새 관측을 받는다.

Stage 1에서는 교사와 학생이 독립적으로 학습한다. 교사가 도구를 호출하면 시뮬레이터가 실제 좌표를 영상에 투영한 값과 실제 높이로 입력을 바꿔 준다. 계산 결과가 정답에서 2 mm 이내면 채택한다. 벗어나면 소수 자릿수를 늘려 다시 계산하고, 그래도 실패하면 교사가 처음 고른 입력의 결과를 유지한다. 교사는 과제의 성공 여부만으로 학습한다. 학생은 항상 직접 추정한 값을 넣는다. 채점할 때 물체마다 마지막 위치·크기 측정 호출을 다시 실행해 영상에서 찍은 점, 깊이, 평면 위 자세를 각각 정답과 비교한다. 작은 오차에는 만점을 주고 일정 범위를 넘으면 점수가 0이 될 때까지 로그 척도로 깎는다. [§2.3](https://arxiv.org/pdf/2612.46308v1#page=8) · [교사 입력 교체 규칙](https://arxiv.org/pdf/2612.46308v1#page=17)

Stage 2에서는 step 158의 교사를 고정하고 step 162의 학생을 219번 더 업데이트한다. 학생은 기존의 과제 성공 점수와 최대 0.30의 인식 점수에 Fast에서 본 조건부 trajectory reward와 Boost를 적용한다. 실패한 시도는 인식과 이동 항목에서 모두 만점을 받아도 총점이 0.60이다. 실행할 때는 훈련 중 쓰던 채점 정보 없이 학생과 기하 계산 도구만으로 동작한다. [Table 6](https://arxiv.org/pdf/2612.46308v1#page=19)

## 검증 결과

### Fast의 추론 설정을 똑같이 맞추면

{% assign effort = page.figures[2] %}
{% include paper-figure.html figure=effort lang="ko" %}

두 agent 모두 low effort로 실행했다. PEAR 원 논문에서 이 설정의 LIBERO 성공률은 21.9%였지만 Robota-PD 저자들이 다시 평가한 결과는 13.3%였다. 아래 표는 모두 이번 재평가 결과를 기준으로 한다. Figure 5의 위쪽 막대는 전체 시도 중 성공한 비율이고, 아래쪽은 turn당 평균 추론량이다. 두 값만으로 카메라 영상을 본 뒤 팔이 움직일 때까지 걸리는 시간을 알 수는 없다. [§3.2](https://arxiv.org/pdf/2612.46308v1#page=8) · [Fig. 5](https://arxiv.org/pdf/2612.46308v1#page=10)

| 시뮬레이션 폐루프 평가 | PEAR → Fast 성공률 | turn당 평균 thinking token |
| --- | ---: | ---: |
| LIBERO, 40개 과제 × 50회 | 13.3% → 46.3% | 920 → 370 |
| RoboDojo, 양팔로 물체 집기와 블록 정렬, 328회 | 17.7% → 29.3% | 1,120 → 420 |

논문이 보고한 개선폭은 각각 33.1%p와 11.6%p다. LIBERO에서 그림에 표시된 소수점 첫째 자리 값끼리 빼면 33.0%p가 된다. 그릇을 옮긴 사례가 속한 Spatial에서는 13.6%에서 58.0%로 올랐다. Long에서도 0.8%에서 14.8%로 올랐지만 Fast가 물려받은 checkpoint가 이미 Long을 학습했다. 새로운 환경에서도 통하는지 알아보려면 두 agent 모두 처음 보는 양팔 로봇과 과제 두 개를 쓴 RoboDojo가 더 적절하다. 그중 Align Blocks에서 Fast가 성공한 비율은 여전히 20%다. [§4.1](https://arxiv.org/pdf/2612.46308v1#page=9)

### 계산량을 따질 때는 어느 PEAR와 비교해야 할까?

{% assign compute = page.figures[3] %}
{% include paper-figure.html figure=compute lang="ko" %}

아래 표는 모두 같은 시뮬레이션 평가를 거쳤다. Spatial, Object, Goal에서 각각 열 과제를 50번씩 시도해 총 1,500회다. Lite의 학습비에는 교사와 학생을 학습한 비용이 모두 들어가며 서로 다른 가속기 사용량을 H100 GPU-hours로 환산했다. Figure 6에서 전체 평가를 나타내는 쪽은 오른쪽 패널이다. 왼쪽 곡선의 끝에 적힌 70.6%는 학습 중 성공률이다. [Table 1](https://arxiv.org/pdf/2612.46308v1#page=10) · [Fig. 6](https://arxiv.org/pdf/2612.46308v1#page=11)

| 모델 | 동작 지정 방식 | 누적 GPU-hours | 성공률 |
| --- | --- | ---: | ---: |
| PEAR 재현본 | pose 직접 출력 | 약 4,700 | 33.9% |
| Lite Stage 2 | 기하 계산 도구 | 약 4,700 | 72.7% |
| PEAR 공식 step 148 | pose 직접 출력 | 13,000+ | 73.6% |
| Long까지 학습한 PEAR 공식 step 225 | pose 직접 출력 | 20,000+ | 81.4% |

두 모델의 학습 계산량을 H100 환산 약 4,700 GPU-hours로 맞추면 Lite가 PEAR 재현본보다 38.8%p 앞선다. 같은 세 suite로 학습한 공식 step 148의 계산량은 Lite의 2.7배가 넘었다. 성공률은 73.6%로 Lite보다 0.9%p 높았다. 첫 비교는 같은 계산 예산으로 얼마나 풀었는지를 알려 준다. 두 번째 비교에서는 두 모델이 비슷한 성공률에 도달하기까지 쓴 계산량을 볼 수 있다.

38.8%p 가운데 교사 덕분에 오른 몫은 얼마일까? 학생은 distillation을 시작하기 전에도 약 2,000 GPU-hours만 학습해 이미 46.3%를 기록했다. 로봇 학습을 전혀 거치지 않은 기본 모델에 기하 계산 도구를 주기만 해도 1.9%에서 10.8%로 오른다. 반대로 step 225의 PEAR에 같은 도구를 쓰게 하면 81.4%에서 21.3%로 떨어진다. 어떤 방식으로 명령하는지, 그 방식으로 연습해 봤는지가 모두 중요하다. 여기에 Stage 2에서 더 연습한 시간까지 영향을 줄 수 있다. [§4.2](https://arxiv.org/pdf/2612.46308v1#page=11)

### 카메라 영상과 로봇의 출발 자세가 달라지면

Lite가 Long까지 학습하면 네 suite 2,000회에서 성공률이 62.9%에서 71.3%로 오른다. H100 환산 6,000 GPU-hours 이상을 쓴 결과다. PEAR는 20,000 GPU-hours 이상을 써서 74.4%를 기록했다. LIBERO-Plus의 10,029회를 평균하면 Lite 61.3%와 PEAR 62.2%로 비슷하다. 그런데 팔의 초기 자세를 바꾼 조건에서는 Lite가 23.8%p, 영상에 노이즈를 넣은 조건에서는 PEAR가 14.0%p 앞섰다. 저자들은 삼각측량에 앞서 두 픽셀을 찍는 단계부터 노이즈의 영향을 받을 수 있다고 해석한다. LIBERO-Pro 7,999회에서는 Lite가 61.7%, PEAR가 62.1%였다. [Table 2와 Fig. 7](https://arxiv.org/pdf/2612.46308v1#page=12)

실물 영상 실험에는 **세 suite로 학습한 Lite**를 썼다. BOP YCB-Video에서 물체 21종이 놓인 복잡한 탁상 장면 12개로 보정된 stereo 영상 500쌍을 구성했다. 모델은 두 시점의 RGB만 보고 목표 물체를 한 점씩 찍는다. 평가기는 두 광선으로 3D 위치를 구하고 두 영상 모두 유효한 응답을 받은 쌍만 채점한다. 평균 3D 표면 오차는 PEAR 3.30 cm, Lite 2.85 cm이고 기본 모델은 3.11 cm다. Table 3에는 모델별로 유효한 쌍이 몇 개 남았는지 나오지 않는다. 두 영상에서 모두 물체 안을 찍어도 깊이가 틀릴 수 있다. 이 시험에서 gripper는 움직이지 않는다. [평가 절차](https://arxiv.org/pdf/2612.46308v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.46308v1#page=13)

텍스트 추론 평가 네 가지에서는 Lite가 평균 89.0%, 기본 모델이 87.2%였다. 멀티모달 및 embodied 평가 다섯 가지에서는 각각 77.0%, 77.2%였다. 비교군은 기존 논문이 보고한 점수를 썼다. 2026년 12월 31일 기준으로 저자들은 전체 코드를 공개할 예정이라고 안내한다. [Table 4](https://arxiv.org/pdf/2612.46308v1#page=13) · [공식 저장소](https://github.com/robota-ai/robota)

## 추가 분석

물체를 제자리에 놓는 데 좀처럼 성공하지 못하는 로봇이라면 최종 성공 조건을 그대로 지키면서 물체를 어디까지 옮겼는지도 채점하는 방식을 가져올 수 있다.

**한계(필자의 판단).** [Table 1](https://arxiv.org/pdf/2612.46308v1#page=10)의 Stage 1과 Stage 2 결과만으로는 학생이 혼자 더 연습해도 얻을 수 있었던 개선폭이 얼마인지 알기 어렵다.

**확인 제안.** 같은 Stage 1 학생에서 출발해 전체 계산량과 기하 계산 도구를 맞추고 한쪽에만 교사를 붙여 보자. 같은 초기 배치에서 목표 물체를 들어 올린 횟수, 운반 중 떨어뜨린 횟수, 제자리에 놓은 횟수를 나눠 세면 어느 단계에서 교사의 신호가 도움이 되는지 살필 수 있다.

### 관련 논문

- [PEAR-Go는 이미 물체를 쥐고 이동하는 도중부터 연습을 시작한다](/paper/p/2612.29072/). 안정적으로 집는 법을 익히기 전에도 놓기를 연습할 수 있다.
- [PodeRUA는 검은 그릇을 놓친 기록을 남겨 두고 다음에 고친 명령을 학습한다](/paper/p/2612.45377/). 실패한 시도에서 그릇의 이동 경로를 채점하는 방식과 비교해 볼 수 있다.
