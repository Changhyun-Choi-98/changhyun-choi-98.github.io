---
layout: paper-brief
nav_exclude: true
section: paper
title: "When to Observe Again: Adaptive Execution Horizons for World Action Models"
description: "WM-Horizon uses attention to choose when a robot looks again. With the same Motus policy on a Galaxea R1 Pro, it completed 51 of 60 trials versus 37 for Fixed-16."
paper_id: "arxiv:2612.24268"
permalink: /paper/p/2612.24268/
comment_id: paper-2612.24268
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["Xinyu Shao", "Xiu Li"]
affiliations: ["Tsinghua Shenzhen International Graduate School, Tsinghua University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24268v1
aliases: ["WM-Horizon", "WMH", "Motus", "Cosmos-Policy", "Adaptive Execution Horizons"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24268v1
summary: "WM-Horizon compares how much attention each predicted action gives to the current image and to imagined frames, then chooses how many actions to run before looking again. The same Motus policy completed 51 of 60 physical trials with this rule and 37 with a fixed 16-action interval."
summary_ko: "WM-Horizon은 예측한 각 action이 현재 영상과 모델이 그려 낸 미래 영상에 보내는 attention을 비교해 다음 관측 전까지 실행할 길이를 정한다. 실물 로봇에서 같은 Motus policy로 16개씩 실행하면 60회 중 37회, 이 규칙으로 길이를 바꾸면 51회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.controller, family.wam, taskgen.video-prediction, execution.action-chunking, execution.receding-horizon, agent.replanning, goal.control-responsiveness, goal.success-improvement, goal.compute-efficiency]
featured_tags: [family.wam, execution.receding-horizon, trainstage.training-free, bench.robotwin-2-0, metric.real-robot-success-rate]
conditions:
  - label: "Motus calibration · 100 separate RoboTwin episodes from four tasks, 437 planning decisions"
    source: "Fig. 3, Appendix A.1–A.2, pp. 4 and 11–12"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, backbone.transformer, inference.multi-step, collectionmethod.policy-rollouts, datasource.simulation-data, dataunit.episode, unseen.unseen-instruction, repro.hyperparameters]
  - label: "WM-Horizon on frozen Motus · 15 clean RoboTwin tasks, 100 episodes per task and seed"
    source: "§§5.1–5.2, Table 1, Appendices A and C.2, pp. 5–6 and 11–13"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, modality.proprioception, backbone.transformer, inference.multi-step, inference.sampling, task.handover, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "Fixed-12, Fixed-16, Random Horizon and AutoHorizon on the same Motus checkpoint · clean RoboTwin"
    source: "§5.1, Table 1, Appendix C.1, Table 9"
    tags: [methodrole.baseline, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "WM-Horizon on Motus · seven-task invocation analysis and separate 50-task RoboTwin evaluation"
    source: "Table 3, Appendix D.1 and Table 10, pp. 7, 14 and 18"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, task.grasping, task.handover, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Motus with fixed prefixes or Random Horizon · seven-task and 50-task RoboTwin comparisons"
    source: "Tables 3, 9 and 10"
    tags: [methodrole.baseline, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Observation only, imagination only and task-wise Matched Random · 15 RoboTwin tasks, one shared seed"
    source: "Table 4, Appendices A.2, C.1 and D.2"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, ablation.frozen-policy, probe.controlled-ablation, probe.matched-baseline, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Motus without reference-horizon initialization · 15-task ablation and selected successful and failed trajectories"
    source: "Table 5, Appendix G, Figs. 6–8"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, ablation.frozen-policy, probe.controlled-ablation, probe.error-analysis, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "WM-Horizon on Motus · RoboTwin scenes with clutter and changes to background, lighting and tabletop height"
    source: "§§5.1 and 5.3, Table 7"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, object.clutter, robust.visual-shift, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Fixed-12, Fixed-16, Random Horizon and AutoHorizon · randomized RoboTwin"
    source: "Table 7"
    tags: [methodrole.baseline, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, object.clutter, robust.visual-shift, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "WM-Horizon on Cosmos-Policy-RoboCasa-Predict2-2B · eight simulated kitchen tasks, soft prefix selection"
    source: "Table 2, Fig. 4, Appendix B, Table 8 and Appendix C.2, pp. 7–8 and 12–14"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, armcount.single-arm, backbone.dit, mechanism.diffusion, inference.multi-step, object.articulated-object, task.pick-and-place, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Cosmos-Policy · fixed prefixes of 8, 16 or 32 actions on the same eight RoboCasa tasks"
    source: "Table 2, Appendices B.1 and C.2"
    tags: [methodrole.baseline, modelname.cosmos-predict2, adapt.frozen-backbone, evalenv.simulation, armcount.single-arm, backbone.dit, mechanism.diffusion, inference.multi-step, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Shared Motus Stage-2 adaptation for the Galaxea R1 Pro · 476 training and 14 validation demonstrations across seven tasks"
    source: "Appendix F.1–F.3, Tables 11–12, pp. 15–16"
    tags: [armcount.bimanual, scenario.tabletop, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-task-training, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.fine-tuning-source, dataunit.episode, dataunit.frame, split.episode-split, annotation.action-label, action.joint-position, action.gripper-command, modality.proprioception, cameraview.multi-view, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "WM-Horizon on the R1 Pro · peach placement, paper-ball disposal and bottle disposal, 20 trials per task"
    source: "§5.4, Table 6, Fig. 5, Appendix F.3–F.5 and Table 13"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, evalenv.real-robot, armcount.bimanual, scenario.tabletop, task.grasping, task.pick-and-place, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Fixed-16 and Fixed-32 on the R1 Pro · same Motus checkpoint, inputs and three tasks, 20 trials per task"
    source: "§5.4, Table 6 and Appendix F.3–F.4"
    tags: [methodrole.baseline, adapt.frozen-backbone, evalenv.real-robot, armcount.bimanual, scenario.tabletop, task.grasping, task.pick-and-place, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.24268/images/wmh-overview.png
    alt:
      en: "Action queries attend to observed and imagined frames. A threshold selects five actions in state A and two in state B before the next observation."
      ko: "각 action query가 관측 영상과 예측 영상에 보낸 attention에 따라 상태 A에서는 다섯 동작, B에서는 두 동작 뒤 다시 관측하는 구조."
    caption:
      en: "Follow the green boxes to the blue return arrow. Both states use the same threshold. The purple curve reaches it earlier in B, so the robot sees the result sooner. The dashed route gives a fixed length during initialization."
      ko: "초록색 칸부터 파란색 화살표까지 따라가 보자. 두 상태의 threshold는 같지만 B에서 보라색 곡선이 먼저 닿아 더 일찍 결과를 본다. 초기에는 점선을 따라 고정 길이를 쓴다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.24268v1#page=3
  - image: /paper/p/2612.24268/images/relative-attention.png
    alt:
      en: "Observed and imagined attention densities, individual log ratios, layer correlations and prefix endpoints in Motus."
      ko: "Motus의 관측·미래 영상별 attention density, 결정별 log ratio, layer별 상관관계와 prefix 끝점."
    caption:
      en: "Panel (a) averages 437 planning decisions. The crossing of its two curves means equal density. In (b) each curve follows an individual decision, and the black marks in (d) show how the execution endpoints vary."
      ko: "(a)는 437개 planning decision의 평균이다. 두 곡선이 만나는 곳에서는 두 density가 같다. (b)의 곡선은 결정별로 다르고 (d)의 검은 선은 실행을 끝내는 위치가 어떻게 달라지는지 보여준다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.24268v1#page=4
  - image: /paper/p/2612.24268/images/stack-blocks-three.png
    alt:
      en: "Successful and failed three-block stacking attempts with adaptive and fixed prefixes. A green block sits above a red one before the two separate in the failed adaptive attempt."
      ko: "세 블록 쌓기의 성공·실패 장면과 고정·가변 prefix. 실패한 가변 길이 사례에서 빨간 블록 위에 있던 초록 블록이 옆으로 떨어져 있다."
    caption:
      en: "Read the first row of panel (b) across. Each strip shows the selected horizon of the active chunk on a 16-action scale. The four frames sample a whole episode. The adaptive rows here omit initialization."
      ko: "(b)의 첫째 줄을 왼쪽부터 보자. 띠를 채운 칸의 수는 해당 시점에 실행 중인 chunk의 선택 길이이며 최대 16이다. 네 장면은 한 episode에서 간격을 두고 뽑았다. 이 그림에서 WMH는 초기 고정 구간을 생략했다."
    locator: "Fig. 7 · PDF p. 20"
    source: https://arxiv.org/pdf/2612.24268v1#page=20
  - image: /paper/p/2612.24268/images/turning-knob.png
    alt:
      en: "A successful knob turn in RoboCasa with camera frames aligned to the lengths that Cosmos-Policy executed."
      ko: "RoboCasa에서 손잡이를 돌려 성공한 한 번의 시도와 Cosmos-Policy의 각 시점별 execution horizon."
    caption:
      en: "The horizontal axis counts environment steps. From step 46 the policy commits to 24 actions, reaching step 70. During the final adjustment at step 137 it selects nine. Each horizontal segment lasts until a fresh plan."
      ko: "가로축은 environment step이다. Step 46에서 24개를 실행해 step 70에 이르고 마지막 미세 조정 중인 step 137에서는 아홉 개를 고른다. 수평 구간마다 다음 계획까지의 길이를 읽을 수 있다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.24268v1#page=8
---

## At a Glance

- **Problem.** A robot that predicts 16 actions can miss a falling block while carrying out the whole sequence. Requesting a fresh plan after every few actions also costs time and interrupts motion.
- **Contribution.** WM-Horizon (WMH) chooses when to take the next observation using information already present in a world action model. It leaves the predicted commands intact.
- **Novelty.** Each action attends to the scene the camera saw and to the future the model imagined. WMH compares attention per visual token in those two groups and uses the resulting sequence to select a prefix.
- **Evidence.** On three Galaxea R1 Pro tasks the same Motus policy completed 51 of 60 trials with WMH, 37 with Fixed-16 and 26 with Fixed-32. WMH also made the fewest calls per trial on average.
- **Limitation.** On successful trials alone, Fixed-32 needed fewer calls. Each backbone needs its own way to extract and calibrate attention, and a short prefix can still come too late to save a stack.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

In a failed RoboTwin attempt to stack three blocks, the green block is above the red one at step 408. By step 815, the two sit side by side. The label under the frame at step 815 reads H = 5. The robot had selected only five actions from a longer plan. What information made it choose five, and what could a fresh image still accomplish? [Fig. 7b](https://arxiv.org/pdf/2612.24268v1#page=20) · [Failure analysis, Appendix G](https://arxiv.org/pdf/2612.24268v1#page=17)

### Where the number five comes from

At a planning decision the two-arm robot supplies a visual observation, its state and the instruction. Motus connects its understanding, video and action experts through joint attention. Over ten Euler denoising steps it generates future video latents and a chunk of 16 actions. Sixteen is the **prediction horizon**. The **execution horizon** counts how many commands the robot selects from the start of that chunk. This initial segment is called a **prefix**. A robot can generate all 16, execute five and discard the other eleven. [§§3.1–3.2](https://arxiv.org/pdf/2612.24268v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.24268v1#page=11)

At the final denoising step, WMH reads the attention weights for each action query. Each head applies a single-precision softmax across all keys, including language, robot state, action and register tokens. The method averages weights across heads, then isolates two groups of visual keys. The conditioning frame contributes 120 tokens on a 12 × 10 grid. Two imagined frames contribute 240 tokens together. If every token received the same weight, the future group would collect twice as much attention simply because it contains twice as many tokens. Dividing each sum by its own group size removes that advantage.

For each action position and layer, call the two means C for the camera and F for the imagined future. WMH computes log((F + ε)/(C + ε)) with ε = 10⁻¹², then averages the log ratios over layers 9 through 28. The result is one score per action. Equal densities give zero in that layer. Across planning decisions, C tends to fall and F tends to rise as the action index increases. At the same index, however, different plans give different scores. That variation lets WMH assign different lengths to different plans. The authors set the stopping threshold using separate rollouts. [Eqs. 2–6](https://arxiv.org/pdf/2612.24268v1#page=4)

{% assign attention = page.figures[1] %}{% include paper-figure.html figure=attention lang="en" %}

How expensive is it to delay the next image? Appendix E assumes that each extra action adds a loss growing linearly with its position. Under that assumption, higher planning cost favors longer prefixes and faster loss growth favors shorter ones. WMH never fits those costs to the attention values. Its score measures the balance between two visual sources, so it cannot tell a reader the probability that a block will slip. [Appendix E](https://arxiv.org/pdf/2612.24268v1#page=15)

To calibrate Motus, the authors ran 25 episodes each of Adjust Bottle, Open Laptop, Place Empty Cup and Press Stapler, executing all 16 actions between observations. These 100 episodes were separate from evaluation. They yielded 437 decisions because a single episode can require several plans. The reference length was 12. Taking the median score at the next position, action 13, gave a threshold of 0.837765 for all RoboTwin tasks. That calibration requires no labels saying exactly when a grasp went wrong. [Appendix A.2](https://arxiv.org/pdf/2612.24268v1#page=11)

Standard WMH on RoboTwin starts with three 12-action prefixes, taking a new observation after each if the episode continues. This is **reference-horizon initialization** (RHI). Starting on the fourth call, WMH scans the scores from the first action. If position i first reaches or exceeds the threshold, the robot executes the first i − 1 actions, with a minimum of one. Even if later scores fall back, it stops at that boundary. If all scores stay below threshold, it runs all 16. Episode termination can cut any prefix short. Otherwise the next image and robot state condition a new chunk. [Algorithm 1](https://arxiv.org/pdf/2612.24268v1#page=5) · [Execution rule](https://arxiv.org/pdf/2612.24268v1#page=12)

### Return to the separated blocks

The trajectory in Figure 7 uses the variant without RHI, so the first decision can already pick eight actions. The active horizon is 12 at step 408, when a partial stack is visible. At step 815 the blocks are already apart and the active horizon is five. Applying the Motus rule backwards puts the first threshold crossing at action six of that chunk. This deduction uses the displayed length. The figure supplies no raw score trace for that chunk.

The four frames sample a whole episode. The label at step 815 gives the length originally chosen for the active chunk, so it cannot tell us whether the next observation arrives at step 820. By the last frame at step 1199 the active horizon is back to 16 and the attempt ends in failure. A shorter commitment gives Motus another chance to plan sooner. Restoring the stack still requires a new grasp and placement that the policy can carry out. [Appendix G.1](https://arxiv.org/pdf/2612.24268v1#page=17) · [Fig. 7](https://arxiv.org/pdf/2612.24268v1#page=20)

{% assign stack = page.figures[2] %}{% include paper-figure.html figure=stack lang="en" %}

### How a second model counts actions

In RoboCasa, the frozen Cosmos-Policy-RoboCasa-Predict2-2B takes an instruction, two external RGB views and one wrist RGB view at 224 × 224, plus a nine-dimensional robot state. It predicts 32 steps of six-dimensional end-effector control and a gripper command, together with future observations, state and value. Its tokenizer spreads each action across a group of queries. On the last of five denoising steps, WMH reconstructs attention from queries and keys, averages over heads, then averages across each action's queries and each visual group. It averages the resulting log ratios over the captured layers, using ε = 10⁻⁶. Table 8 leaves the layer indices unspecified. [Appendix B.1–B.2](https://arxiv.org/pdf/2612.24268v1#page=12)

Only the first call uses a fixed 16 actions. Thereafter WMH takes the running maximum M of the scores through each position. This keeps an earlier crossing in memory even if the next score falls. Each position contributes sigmoid((−0.18 − M)/0.03) to a soft count, giving half a step at the threshold. WMH sums all 32 contributions, rounds half up and clips the result between a minimum and 32. The authors leave the numerical minimum for Cosmos-Policy unspecified. If no score reaches the threshold it uses all 32 directly. In one successful knob turn the robot ran 24 actions from step 46 to 70, then chose 21 at contact. During fine adjustment at step 137 it chose nine. Success came at step 154. [Table 8 and Eqs. 16–18](https://arxiv.org/pdf/2612.24268v1#page=13) · [Fig. 4](https://arxiv.org/pdf/2612.24268v1#page=8)

{% assign knob = page.figures[3] %}{% include paper-figure.html figure=knob lang="en" %}

## Evidence

### Does it matter which chunk gets the short horizon?

The authors froze Motus and ran 100 episodes per task per seed on 15 clean RoboTwin tasks. The mean success rate over three seeds rose from 80.53 ± 0.42% with Fixed-16 to 89.22 ± 0.69% with WMH, a gain of 8.69 percentage points. The spreads are sample standard deviations. Fixed-12 reached 84.22%, ordinary Random Horizon 85.40% and AutoHorizon, using action self-attention, 75.51%. Removing RHI brought WMH to 88.42%. These comparisons leave open a simple explanation for part of the gain. A task may benefit from a particular mix of lengths even if the policy chooses them at random. [Table 1](https://arxiv.org/pdf/2612.24268v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.24268v1#page=7)

The authors tested that explanation with **Matched Random**. They recorded the lengths WMH selected for each task and froze a separate distribution for each one. Both methods start with the same three fixed prefixes. After that, Matched Random draws from the current task's distribution independently of the image, the proposed actions and the attention scores. The distribution contains selected lengths. For example, an episode ending three moves into a planned twelve would still contribute twelve to the distribution. The executed-length metric would count three. [Appendix C.1](https://arxiv.org/pdf/2612.24268v1#page=13) · [Metric definitions](https://arxiv.org/pdf/2612.24268v1#page=14)

| RoboTwin, same 15 tasks and one seed | Success | Calls per episode | Actions executed per call |
| --- | ---: | ---: | ---: |
| Observed tokens only | 71.47% | 19.77 | 11.40 |
| Imagined tokens only | 86.20% | 22.43 | 10.57 |
| Matched Random | 87.60% | 13.11 | 12.71 |
| WMH | 90.00% | 12.35 | 11.93 |

On the shared seed, choosing the length from the current chunk raised success by 2.40 percentage points over Matched Random while reducing calls per episode from 13.11 to 12.35. The realized prefixes were slightly shorter with WMH. Sampling from a common distribution allows different draws, and the resulting trajectories can reach different states or end at different times. The result suggests that matching a length to the current plan adds value beyond using the task's usual mix of lengths. The size of that effect across other seeds remains open. Using both visual sources also gained 3.80 points over imagined tokens alone. [Table 4](https://arxiv.org/pdf/2612.24268v1#page=7)

The task set also matters. In a separate evaluation of all 50 RoboTwin tasks the gain over Fixed-16 shrank to 1.20 points, from 87.54% to 88.74%. On Stack Blocks Three itself, Fixed-16 achieved 96%, WMH without RHI 92% and standard WMH 91%. Only the 15-task comparison carries the three-seed summary. The authors selected one success and one failure per method for the illustrated task. Those images show what a failure can look like. The table measures how often each strategy succeeded. [Table 10](https://arxiv.org/pdf/2612.24268v1#page=18)

### What fewer calls mean in a kitchen and on a physical robot

On eight single-arm RoboCasa tasks, Cosmos-Policy averaged 67.50% success and 26.52 calls per episode with Fixed-16. WMH reached 75.25% with 18.70 calls, gaining 7.75 percentage points with 29.5% fewer requests. Fixed-32 used only 12.98 calls at 68.75% success. Against Fixed-16, WMH improved TurnOnSinkFaucet from 60% to 100% but fell from 46% to 30% on CoffeeServeMug. The v1 paper gives conflicting trial counts. Section 5.1 and the Table 2 caption say 50 episodes per task, while Appendix C.2 specifies 50 for each fixed strategy and 100 for WMH. The percentages here preserve the reported task averages without inferring a common trial count. [§5.1](https://arxiv.org/pdf/2612.24268v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.24268v1#page=7) · [Appendix C.2, pp. 13–14](https://arxiv.org/pdf/2612.24268v1#page=13)

For the physical Galaxea R1 Pro, the authors first adapted a shared Motus Stage-2 policy. They collected 490 successful demonstrations across seven tasks, reserved two per task for validation and trained on 476. They weighted video and action losses equally, updating the WAN video model, action expert and the parts of the understanding expert outside the vision-language model. The vision-language model and video autoencoder stayed fixed. All execution strategies used the same checkpoint at 30,000 steps. The horizon selector itself needed no further training. [Appendix F.1–F.2 and Table 11](https://arxiv.org/pdf/2612.24268v1#page=15) · [Table 12](https://arxiv.org/pdf/2612.24268v1#page=16)

Head and wrist cameras supply three RGB views, combined into one 384 × 320 image. Each of 48 actions gives absolute targets for four torso joints, seven joints per arm and both gripper widths. These 20 values mirror the state vector. The server sends 32 actions on each of the first three calls. It then applies a threshold of 0.2833 calibrated on robot data and a minimum length of 16. The authors obtained that threshold from the median at the recorded reference index 32, again using layers 9 through 28. A 50 Hz whole-body controller maintains each target between 20 Hz updates. Even the shortest adaptive prefix thus spans 0.8 seconds of commands if completed. Each trial ends on success or after 500 actions. [Appendix F.3–F.5 and Table 13](https://arxiv.org/pdf/2612.24268v1#page=16)

| R1 Pro, 20 trials per task and strategy | Fixed-32 | Fixed-16 | WMH |
| --- | ---: | ---: | ---: |
| Peach pick-and-place | 10/20 | 14/20 | 18/20 |
| Paper-ball disposal | 7/20 | 11/20 | 16/20 |
| Plastic bottle disposal | 9/20 | 12/20 | 17/20 |
| Total successes | 26/60 | 37/60 | 51/60 |
| Calls per trial | 11.57 | 20.08 | 9.42 |
| Calls per successful trial | 5.73 | 12.67 | 8.01 |

WMH gained 14 successes over Fixed-16, or 23.3 percentage points. The last two rows average the three task means equally. Restricting the count to successful trials changes the ordering because each strategy succeeds on a different subset. Fixed-32 now uses the fewest calls. Both metrics count the initial request once and count all denoising steps inside one request together. Neither measures time spent extracting attention, waiting for the server or moving the robot. [Table 6](https://arxiv.org/pdf/2612.24268v1#page=8) · [Appendix C.3](https://arxiv.org/pdf/2612.24268v1#page=14)

## Further Analysis

For a controller that already predicts video, WMH offers a way to schedule observations from one plan. A useful comparison is [how IGAC combines disagreement among several plans with gripper feedback](/paper/p/2612.16123/) when deciding whether to look again after a grasp.

**Limitation (authors).** The visual token groups must be identifiable, and the failed stack shows that an earlier opportunity to replan still leaves the policy responsible for recovery. [Limitations](https://arxiv.org/pdf/2612.24268v1#page=9) · [Appendix G.1](https://arxiv.org/pdf/2612.24268v1#page=17)

**Proposed check.** Repeat WMH and Matched Random on the same initial block layouts across several seeds, recording the first displacement, the next observation, eventual recovery and elapsed time to test whether seeing a shift sooner helps restore the stack.

### Related Papers

- [When Apexio uses motion forecasts to replan](/paper/p/2612.13810/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 한 번에 예측한 16개 action을 끝까지 실행하는 동안 쌓던 블록이 쓰러질 수 있다. 반대로 몇 동작마다 다시 계획하면 호출에 시간이 들고 움직임이 자주 끊긴다.
- **기여.** WM-Horizon(WMH)은 world action model이 이미 계산한 정보로 다음 관측 시점을 정한다. 예측한 명령은 그대로 실행한다.
- **Novelty.** 각 action이 카메라로 본 현재 장면과 모델이 예측한 미래 영상에 얼마씩 attention을 보내는지 token당 평균으로 비교한다. 이 값을 action 순서대로 읽어 앞에서부터 어디까지 실행할지 고른다.
- **검증.** Galaxea R1 Pro의 실물 세 과제에서 같은 Motus policy를 썼을 때 방법별 60회 중 WMH는 51회, Fixed-16은 37회, Fixed-32는 26회 성공했다. 전체 시행당 평균 호출 수도 WMH가 가장 적었다.
- **한계.** 성공한 시행만 세면 Fixed-32의 호출 수가 더 적다. Backbone마다 attention 추출 방식과 보정값이 다르고, 실행 구간을 줄였을 때는 이미 블록이 흩어진 사례도 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

RoboTwin에서 세 블록을 쌓다가 실패한 장면을 보자. Step 408에서는 초록 블록이 빨간 블록 위에 있다. Step 815로 넘어가면 두 블록이 나란히 놓여 있다. 이 장면 아래에는 H = 5라고 적혀 있다. 로봇이 긴 계획에서 앞의 다섯 동작만 실행하기로 했다는 뜻이다. 어떤 정보로 다섯이라는 수를 골랐을까? 이 시점에 카메라로 한 번 더 보면 어디까지 만회할 수 있을까? [Fig. 7b](https://arxiv.org/pdf/2612.24268v1#page=20) · [실패 분석, Appendix G](https://arxiv.org/pdf/2612.24268v1#page=17)

### 다섯 동작을 고르는 과정

양팔 로봇이 다음 계획을 요청할 때마다 현재 영상과 로봇 상태, 언어 지시가 Motus로 들어간다. Motus는 장면을 이해하는 모듈, 영상을 만드는 모듈, action을 만드는 모듈을 joint attention으로 연결한다. Euler 방식으로 denoising을 열 번 거쳐 미래 영상의 latent와 16개 action을 한꺼번에 만든다. 이때 16이 한 번에 예측하는 길이인 **prediction horizon**이다. 그중 맨 앞에서부터 몇 개를 실행한 뒤 다시 관측할지를 **execution horizon**이라고 한다. 예컨대 16개를 다 예측하고도 앞의 다섯 개만 실행한 뒤 나머지 열한 개를 버릴 수 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.24268v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.24268v1#page=11)

WMH는 마지막 denoising step에서 각 action query의 attention weight를 읽는다. 각 head 안에서 언어, 로봇 상태, action, register token까지 모든 key를 포함해 단정밀도로 softmax를 계산한다. 그 결과를 head에 걸쳐 평균 낸 뒤 영상에 해당하는 key 두 묶음만 따로 모은다. 현재 관측한 한 프레임에는 12 × 10 격자에 token이 120개 있고 모델이 그려 낸 두 프레임에는 합쳐서 240개가 있다. 모든 token에 똑같은 가중치를 줘도 합계만 보면 미래 영상 쪽이 두 배가 된다. 그래서 각 묶음의 합을 그쪽 token 수로 나눈다.

각 action 위치와 layer에서 현재 영상의 평균을 C, 미래 영상의 평균을 F라고 하자. WMH는 ε = 10⁻¹²을 더해 log((F + ε)/(C + ε))를 구하고, 이 log ratio를 9번부터 28번까지 20개 layer에 걸쳐 평균 낸다. 이렇게 하면 action마다 점수가 하나씩 나온다. 두 평균이 같으면 해당 layer의 값은 0이다. 여러 계획을 평균 내면 뒤쪽 action으로 갈수록 C는 작아지고 F는 커진다. 그런데 같은 순서의 action이라도 계획이 달라지면 점수가 다르다. 이 차이 덕분에 계획마다 다른 길이를 배정할 수 있다. 저자들은 별도의 rollout에서 실행을 끊을 기준을 구했다. [Eqs. 2–6](https://arxiv.org/pdf/2612.24268v1#page=4)

{% assign attention = page.figures[1] %}{% include paper-figure.html figure=attention lang="ko" %}

다음 관측을 늦췄을 때의 비용은 얼마나 될까? Appendix E에서는 새 관측 없이 각 action을 실행할 때 추가로 발생하는 손실이 순서에 따라 선형으로 커진다고 가정한다. 이 가정에서는 계획 비용이 클수록 길게 실행하는 편이, 손실이 빠르게 커질수록 짧게 실행하는 편이 유리하다. WMH는 attention으로 이런 비용을 추정하지 않는다. 점수는 두 종류의 영상에 보내는 attention의 상대적인 크기를 나타내므로 블록이 미끄러질 확률까지 알려주지는 않는다. [Appendix E](https://arxiv.org/pdf/2612.24268v1#page=15)

Motus의 보정에는 Adjust Bottle, Open Laptop, Place Empty Cup, Press Stapler를 각각 25회씩 썼다. 이때는 관측을 새로 받기 전까지 16개를 모두 실행했다. 이 100개 episode는 평가용 자료와 분리했다. 한 번의 시도에서도 여러 차례 계획을 세우기 때문에 총 437개 결정이 모였다. 기준 실행 길이를 12로 정한 다음 그 바로 뒤인 13번째 action의 점수를 437개 결정에서 하나씩 뽑았다. 이 값들의 중앙값 0.837765가 RoboTwin 전 과제에 공통으로 쓰는 threshold다. 어느 순간에 물체를 잘못 잡았는지 사람이 일일이 표시할 필요가 없다. [Appendix A.2](https://arxiv.org/pdf/2612.24268v1#page=11)

기본 설정에서는 처음 세 번의 호출에서 매번 앞의 12개를 실행한다. 이렇게 한 묶음의 앞에서부터 연속으로 쓰는 구간이 **prefix**다. 매번 prefix가 끝나고 episode가 계속되면 새로 관측한다. 이 초기 고정 일정을 **reference-horizon initialization(RHI)**이라고 부른다. 네 번째 호출부터는 첫 action부터 순서대로 점수를 살펴본다. i번째에서 처음으로 점수가 threshold에 닿거나 넘으면 그 직전인 i − 1개까지 실행한다. 첫 번째부터 기준을 넘어도 최소 한 개는 실행한다. 뒤에서 점수가 다시 떨어져도 경계는 그대로 유지한다. 한 번도 threshold에 닿지 않으면 16개를 전부 쓴다. 실행 중 episode가 끝나면 그 자리에서 멈추고, 계속된다면 정한 길이를 채운 뒤 새 영상과 상태를 받아 다음 chunk를 만든다. [Algorithm 1](https://arxiv.org/pdf/2612.24268v1#page=5) · [실행 규칙](https://arxiv.org/pdf/2612.24268v1#page=12)

### 흩어진 블록을 다시 보면

Figure 7은 RHI를 생략한 변형을 보여준다. 그래서 첫 결정부터 여덟 개를 선택할 수 있다. 두 블록이 부분적으로 쌓인 step 408에는 12개를 실행하기로 한 상태다. Step 815에서는 이미 블록들이 떨어져 있고 실행 중인 prefix의 길이는 다섯이다. Motus의 규칙을 거꾸로 적용하면 해당 chunk의 여섯 번째 action에서 처음으로 threshold에 닿거나 넘었다는 뜻이다. 이는 그림의 길이 표시에서 추론한 결과다. 그림에는 이 chunk의 action별 점수가 실려 있지 않다.

그림의 네 장면은 한 episode 전체에서 간격을 두고 뽑았다. Step 815의 표시는 그때 실행 중이던 chunk에 처음 배정한 길이이므로 다음 관측이 정확히 step 820에 온다고 계산할 수 없다. 마지막 step 1199에서는 실행 길이가 다시 16으로 돌아와 있고 쌓기는 실패로 끝난다. 짧은 prefix를 고르면 Motus가 다시 계획할 기회를 일찍 얻는다. 블록을 다시 쌓으려면 그때 본 배치에서 물체를 잡아 제자리에 놓을 수 있는 명령까지 새로 만들어야 한다. [Appendix G.1](https://arxiv.org/pdf/2612.24268v1#page=17) · [Fig. 7](https://arxiv.org/pdf/2612.24268v1#page=20)

{% assign stack = page.figures[2] %}{% include paper-figure.html figure=stack lang="ko" %}

### Cosmos-Policy는 실행 길이를 어떻게 세는가

RoboCasa에서는 가중치를 고정한 Cosmos-Policy-RoboCasa-Predict2-2B를 썼다. 언어 지시와 외부 두 시점·손목 한 시점에서 얻은 224 × 224 RGB 영상, 9차원 로봇 상태를 받는다. 한 번에 6차원 end-effector 제어값과 gripper command를 묶은 7차원 action을 32개 예측하면서 미래 관측, 상태, value도 함께 예측한다. 이 모델의 tokenizer에서는 하나의 action이 여러 query에 걸쳐 있다. 다섯 번의 denoising 중 마지막 단계에서 query와 key로 attention을 복원하고 head에 걸쳐 평균 낸다. 이어 해당 action에 기여한 query들과 각 영상 묶음의 key들에 대해 평균을 구한다. 여기서는 ε = 10⁻⁶을 쓰고 추출한 layer에 걸쳐 log ratio를 평균 낸다. Table 8에 이 모델의 layer 번호는 명시되어 있지 않다. [Appendix B.1–B.2](https://arxiv.org/pdf/2612.24268v1#page=12)

첫 호출에만 16개를 고정으로 실행한다. 다음부터는 앞에서 현재 위치까지 나온 점수 중 가장 큰 값을 M으로 유지한다. 한 번 threshold에 닿은 뒤 점수가 내려가도 앞서 닿았다는 사실이 남는다. 각 위치에서 sigmoid((−0.18 − M)/0.03)을 더해 실행 길이를 계산하므로 M이 threshold와 같으면 0.5개에 해당한다. 32개 위치에서 얻은 합을 반올림하고 하한과 32 사이로 제한한다. 정확히 절반이면 올린다. Cosmos-Policy에 적용한 하한의 구체적인 값은 명시되어 있지 않다. 모든 점수가 threshold보다 낮으면 곧바로 32개를 전부 실행한다. 손잡이를 돌리는 데 성공한 한 사례에서는 step 46에서 24개를 실행해 step 70에 도달했고, 접촉을 시작한 이 시점에는 21개를 골랐다. 마지막으로 미세 조정하던 step 137에서는 아홉 개로 줄였고 step 154에서 성공했다. [Table 8과 Eqs. 16–18](https://arxiv.org/pdf/2612.24268v1#page=13) · [Fig. 4](https://arxiv.org/pdf/2612.24268v1#page=8)

{% assign knob = page.figures[3] %}{% include paper-figure.html figure=knob lang="ko" %}

## 검증 결과

### 어느 chunk에 짧은 길이를 배정하느냐가 중요한가

RoboTwin의 demo-clean 15개 과제에서 같은 Motus를 고정하고 세 seed에 대해 과제별·seed별 100회씩 평가했다. 평균 success rate는 Fixed-16의 80.53 ± 0.42%에서 WMH의 89.22 ± 0.69%로 8.69%p 올랐다. ± 뒤는 seed 간 표본 표준편차다. Fixed-12는 84.22%, 일반 Random Horizon은 85.40%, action self-attention을 쓰는 AutoHorizon은 75.51%였다. RHI를 뺀 WMH는 88.42%였다. 이 비교만으로는 과제마다 유리한 길이의 조합이 있어서 그 비율대로 무작위로 뽑기만 해도 성적이 오를 가능성이 남는다. [Table 1](https://arxiv.org/pdf/2612.24268v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.24268v1#page=7)

저자들은 이 가능성을 **Matched Random**으로 시험했다. 먼저 WMH가 선택한 길이를 과제별로 모아 각각의 분포를 고정했다. 두 방법 모두 처음 세 번은 같은 고정 길이로 시작한다. 이후 Matched Random은 현재 영상, 예측한 action, attention 점수와 독립적으로 해당 과제의 분포에서 길이를 뽑는다. 분포를 만들 때 쓰는 값은 선택한 길이다. 예를 들어 열두 개를 실행하기로 했다가 세 동작 만에 episode가 끝나도 분포에는 12가 들어간다. 실제로 실행한 길이를 세는 지표에는 3이 들어간다. [Appendix C.1](https://arxiv.org/pdf/2612.24268v1#page=13) · [평가 지표](https://arxiv.org/pdf/2612.24268v1#page=14)

| RoboTwin 15개 과제, 동일한 seed 하나 | Success rate | Episode당 호출 수 | 호출당 실행한 action 수 |
| --- | ---: | ---: | ---: |
| 관측 영상만 사용 | 71.47% | 19.77 | 11.40 |
| 예측 영상만 사용 | 86.20% | 22.43 | 10.57 |
| Matched Random | 87.60% | 13.11 | 12.71 |
| WMH | 90.00% | 12.35 | 11.93 |

같은 seed에서 현재 chunk에 맞춰 길이를 고르자 Matched Random보다 성공률이 2.40%p 올랐고 episode당 호출 수는 13.11회에서 12.35회로 줄었다. 실제 실행한 prefix는 WMH 쪽이 조금 더 짧았다. 같은 분포에서도 뽑힌 길이는 달라질 수 있고 그 뒤 로봇이 방문하는 상태와 episode가 끝나는 시점도 달라진다. 이 결과는 과제별로 유리한 길이를 섞는 데 더해 지금 만든 계획에 맞춰 길이를 배정하는 데도 이득이 있음을 뒷받침한다. 다른 seed에서도 차이가 얼마나 유지될지는 이 표만으로 알 수 없다. 두 영상 묶음을 함께 쓰면 예측 영상의 attention만 썼을 때보다 3.80%p 높았다. [Table 4](https://arxiv.org/pdf/2612.24268v1#page=7)

어떤 과제를 포함하느냐도 중요하다. RoboTwin 전체 50개 과제로 넓히면 Fixed-16의 87.54%에서 WMH의 88.74%로 격차가 1.20%p까지 줄어든다. 앞에서 본 Stack Blocks Three에서는 Fixed-16이 96%, RHI를 뺀 WMH가 92%, 기본 WMH가 91%였다. 세 seed를 종합한 수치는 15개 과제 비교에만 해당한다. 저자들은 그림에 각 방법의 성공과 실패를 한 번씩 골라 넣었다. 그림에서는 어떻게 실패할 수 있는지를 살피고 각 전략으로 얼마나 자주 성공했는지는 표에서 확인할 수 있다. [Table 10](https://arxiv.org/pdf/2612.24268v1#page=18)

### 주방 simulation과 실물 로봇에서 호출 수를 읽는 법

단팔 로봇으로 시험한 RoboCasa 여덟 과제에서 Cosmos-Policy의 Fixed-16은 평균 성공률 67.50%, episode당 호출 26.52회였다. WMH는 75.25%에 18.70회로 성공률이 7.75%p 오르고 호출 수가 29.5% 줄었다. 반면 Fixed-32는 성공률 68.75%에 호출 수가 12.98회까지 내려갔다. Fixed-16과 비교해 TurnOnSinkFaucet은 60%에서 100%로 올랐지만 CoffeeServeMug는 46%에서 30%로 떨어졌다. v1의 시행 수 표기는 일치하지 않는다. §5.1과 Table 2 설명에는 과제당 50회, Appendix C.2에는 고정 길이 전략마다 50회, WMH는 100회라고 적혀 있다. 여기서는 공통 분모로 성공 건수를 역산하지 않고 저자들이 보고한 과제 평균을 썼다. [§5.1](https://arxiv.org/pdf/2612.24268v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.24268v1#page=7) · [Appendix C.2, pp. 13–14](https://arxiv.org/pdf/2612.24268v1#page=13)

실물 Galaxea R1 Pro에서는 모든 전략이 함께 쓸 Motus Stage-2 policy를 먼저 fine-tuning했다. 일곱 과제에서 성공한 시연 490개를 모은 뒤 과제별로 두 개씩 검증용으로 빼고 476개로 학습했다. Video loss와 action loss에 같은 가중치를 두고 WAN 영상 모델, action expert, 이해 모듈에서 vision-language model을 제외한 부분을 업데이트했다. Vision-language model과 영상 autoencoder는 고정했다. 모든 실행 전략이 30,000 step의 같은 checkpoint를 썼으며 실행 길이를 고르는 모듈에는 추가 학습이 필요하지 않았다. [Appendix F.1–F.2와 Table 11](https://arxiv.org/pdf/2612.24268v1#page=15) · [Table 12](https://arxiv.org/pdf/2612.24268v1#page=16)

머리와 양쪽 손목의 RGB 영상을 세로 384, 가로 320인 한 장으로 합친다. 한 번에 예측하는 48개 action에는 각각 몸통 관절 네 개, 팔마다 일곱 개 관절과 양쪽 그리퍼 폭의 절대 목표값이 들어간다. 상태와 같은 20차원이다. 처음 세 번은 매 호출에서 서버가 앞의 32개를 보낸다. 다음부터는 실물 자료로 보정한 threshold 0.2833과 최소 길이 16을 적용한다. 보정할 때는 다시 9번부터 28번까지의 layer를 쓰고 논문에 기록된 기준 index 32에서 점수의 중앙값을 구했다. 20 Hz로 새 목표가 올 때까지 50 Hz 전신 제어기가 현재 목표를 유지한다. 따라서 가장 짧은 prefix도 끝까지 실행하면 명령 구간이 0.8초다. 과제를 마치거나 action 500개를 실행하면 시행을 종료한다. [Appendix F.3–F.5와 Table 13](https://arxiv.org/pdf/2612.24268v1#page=16)

| R1 Pro, 과제별·전략별 20회 | Fixed-32 | Fixed-16 | WMH |
| --- | ---: | ---: | ---: |
| 복숭아 집어 옮기기 | 10/20 | 14/20 | 18/20 |
| 종이 뭉치 버리기 | 7/20 | 11/20 | 16/20 |
| 플라스틱병 버리기 | 9/20 | 12/20 | 17/20 |
| 총 성공 횟수 | 26/60 | 37/60 | 51/60 |
| 전체 시행당 호출 수 | 11.57 | 20.08 | 9.42 |
| 성공한 시행당 호출 수 | 5.73 | 12.67 | 8.01 |

WMH는 Fixed-16보다 14회 더 성공해 성공률이 23.3%p 높았다. 표의 마지막 두 행은 과제별 평균 세 개에 같은 가중치를 준 값이다. 성공한 시행만 남기면 전략마다 비교에 들어오는 시도 자체가 달라진다. 이때는 Fixed-32의 호출 수가 가장 적다. 두 지표 모두 첫 요청을 한 번으로 세며 한 요청 안의 여러 denoising step을 모두 합쳐 한 번으로 센다. Attention을 추출하고 서버 응답을 기다리고 로봇이 실제로 움직이는 데 걸린 시간은 두 지표로 알 수 없다. [Table 6](https://arxiv.org/pdf/2612.24268v1#page=8) · [Appendix C.3](https://arxiv.org/pdf/2612.24268v1#page=14)

## 추가 분석

미래 영상을 함께 예측하는 제어기라면 WMH처럼 하나의 계획에서 바로 다음 관측 시점을 고를 수 있다. 물체를 잡은 뒤 다시 볼 시점을 결정할 때 [IGAC가 여러 계획의 불일치와 그리퍼 피드백을 함께 쓰는 방법](/paper/p/2612.16123/)과 비교해 볼 만하다.

**한계(저자).** 관측과 예측을 나타내는 visual token을 구분할 수 있어야 하며, 블록 쌓기 실패 사례처럼 일찍 다시 계획할 기회를 얻어도 복구 동작은 policy가 만들어야 한다. [한계](https://arxiv.org/pdf/2612.24268v1#page=9) · [Appendix G.1](https://arxiv.org/pdf/2612.24268v1#page=17)

**확인 제안.** 같은 블록 초기 배치에서 WMH와 Matched Random을 여러 seed로 반복하고, 블록이 처음 어긋난 시각과 다음 관측 시각, 최종 복구 여부와 실제 경과 시간을 기록하면 어긋남을 일찍 보는 것이 다시 쌓는 데 도움이 되는지 확인할 수 있다.

### 관련 논문

- [Apexio가 로봇의 움직임을 예측해 재계획하는 시점](/paper/p/2612.13810/)
