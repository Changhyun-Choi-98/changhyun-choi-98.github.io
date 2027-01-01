---
layout: paper-brief
nav_exclude: true
section: paper
title: "Neso-Flash: Decoupling Thinking and Acting for Fast Robot-Use Agent"
description: "Neso-Flash issued 4.17 times as many commands per second of model wait on LIBERO. Why did successful episodes speed up by only 2.18 times after excluding simulation?"
paper_id: arxiv:2612.49170
permalink: /paper/p/2612.49170/
comment_id: paper-2612.49170
date: '2027-01-01'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Pengchong Qiao", "Kehan Li", "Zesen Cheng", "Minghao Zhu", "Kun Xiang", "Bohan Hou", "Xin Li", "Siteng Huang", "Minghua Zeng", "Min Fu", "Yaxi Zhao", "Siheng Li", "Chengju Liu", "Jianfei Yang", "Deli Zhao", "Mingxiu Chen"]
affiliations: ["MolinX Team"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49170v1
aliases: ["Neso-Flash", "Neso-Flash: Decoupling Thinking and Acting for Fast Robot-Use Agents", "Thinker-Actor"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49170v1
  - label: Project
    url: https://molinx.com/research/neso-flash/
  - label: GitHub
    url: https://github.com/molinx-ai/Neso/tree/neso-flash
  - label: Weights
    url: https://huggingface.co/molinx-ai/Neso-Flash
summary: "Neso-Flash checks a new camera view before each move and writes a fresh plan only at subtask boundaries. On LIBERO it executed 4.17 times as many commands per second of model wait as Neso-27B, while mean time on successful episodes fell from 321.9 to 147.8 seconds excluding simulation."
summary_ko: "Neso-Flash는 동작마다 새 카메라 영상을 확인하고 하위 과제가 끝날 때 다음 계획을 세운다. LIBERO에서 모델 응답 대기 시간 1초당 실행한 명령 수는 Neso-27B의 4.17배였고, 각 모델이 성공한 episode에서 simulation 시간을 뺀 평균 소요 시간은 321.9초에서 147.8초로 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, system.rua, goal.inference-acceleration, goal.generalization, goal.compute-efficiency, release.open-weights]
featured_tags: [system.rua, system.hierarchical-policy, learning.online-rl, bench.libero, metric.throughput]
conditions:
  - label: "Neso-Flash · hierarchical reinforcement learning from Neso-27B on LIBERO-Spatial"
    source: "Abstract, §§2.1–2.3 and 3.1, Eqs. 1–7 and Figs. 3–4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.architecture-reuse, system.hierarchical-policy, role.planner, role.executor, agent.tool-use, agent.subgoal-planning, trainstage.post-training, learning.online-rl, mechanism.autoregression, inference.sampling, acceleration.caching, bench.libero, armcount.single-arm, resourcerole.training-source, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, traincoverage.multi-task-training, annotation.success-label, modality.language]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Neso-Flash · single-arm LIBERO-Spatial, original, Plus and Pro"
    source: "§§2.1 and 3.1–3.2, Table 1"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, role.planner, role.executor, agent.subgoal-planning, agent.tool-use, evalenv.simulation, bench.libero, bench.libero-pro, armcount.single-arm, evalcoverage.multi-task-evaluation, exposure.in-distribution, modality.language, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Neso-Flash · LIBERO-Goal, original, Plus and Pro with unseen goals"
    source: "§§2.1 and 3.1–3.2, Table 1"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, agent.subgoal-planning, agent.tool-use, evalenv.simulation, bench.libero, bench.libero-pro, armcount.single-arm, exposure.out-of-distribution, transfer.cross-task-transfer, unseen.unseen-task, modality.language, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Neso-Flash · LIBERO-Enhance Levels 1–3 under object, target and scene changes"
    source: "§§3.1–3.2 and Table 1"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, evalenv.simulation, bench.libero, armcount.single-arm, exposure.out-of-distribution, robust.object-perturbation, robust.visual-shift, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Neso-Flash · LIBERO efficiency at B = 16 and the two-delegation bowl example"
    source: "§1, §§2.1–2.3 and 3.1–3.3, Figs. 5 and 7"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, acceleration.caching, role.planner, role.executor, agent.tool-use, agent.subgoal-planning, agent.replanning, evalenv.simulation, bench.libero, armcount.single-arm, task.grasping, task.pick-and-place, scenario.tabletop, scenario.multi-stage, modality.language, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.throughput, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Neso-27B · reasoning before each action, LIBERO efficiency baseline"
    source: "§§3.1 and 3.3, Figs. 5 and 7"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, armcount.single-arm, task.pick-and-place, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, metric.throughput, metric.latency]
  - label: "Neso-Flash · zero-shot dual-arm RoboDojo General Pick-up and Stack Bowls"
    source: "§§2.1 and 3.1–3.4, Table 1, Fig. 6b"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, evalenv.simulation, bench.robodojo, armcount.bimanual, task.grasping, task.pick-and-place, scenario.tabletop, scenario.multi-stage, modality.language, action.cartesian-delta, action.gripper-command, transfer.cross-embodiment-transfer, exposure.zero-shot, exposure.out-of-distribution, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Neso-27B and Neso-4B · LIBERO Spatial, Goal and Enhance"
    source: "§§3.1–3.2 and Table 1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, armcount.single-arm, metric.success-rate]
  - label: "Neso-27B and Neso-4B · RoboDojo General Pick-up and Stack Bowls"
    source: "§§3.1–3.2 and Table 1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, transfer.cross-embodiment-transfer, exposure.zero-shot, metric.success-rate, metric.task-score]
  - label: "Published comparison scores · π0.5 on LIBERO and RoboDojo"
    source: "§3.1 and Table 1, VLAs / WAMs"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, metric.success-rate]
  - label: "Published comparison scores · Fast-WAM on LIBERO and RoboDojo"
    source: "§3.1 and Table 1, VLAs / WAMs"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, metric.success-rate]
  - label: "Published comparison scores · Qwen3.5-4B and Qwen3.8-27B on LIBERO and RoboDojo"
    source: "§3.1 and Table 1, open-weight LLMs"
    tags: [methodrole.baseline, modelname.qwen, family.llm, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, metric.success-rate]
  - label: "Published comparison scores · GPT-6 Astra and DeepSeek-V4.1-Flash on LIBERO and RoboDojo"
    source: "§3.1 and Table 1, proprietary and open-weight LLMs"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, metric.success-rate]
  - label: "Neso-Flash · physical Piper bowl stacking with the left arm"
    source: "§3.4, Fig. 6a and caption"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vlm, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.self-verification, evalenv.real-robot, armcount.single-arm, task.grasping, task.pick-and-place, scenario.tabletop, scenario.multi-stage, action.cartesian-delta, action.gripper-command, modality.language, cameraview.multi-view, execution.closed-loop, protocol.qualitative-demo, transfer.sim-to-real]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
figures:
  - image: "/paper/p/2612.49170/images/fig2-reasoning.png"
    alt:
      en: "Three ways to place a bowl and cup with a new image between actions."
      ko: "그릇과 컵을 옮기는 동안 동작마다 새 영상을 받는 세 방식의 추론 시점."
    caption:
      en: "Follow the observation circles in row (c). The first Actor sees O2 and O3 as it moves the bowl. The Thinker next sees O4 when the Actor reports."
      ko: "(c)에서 관측을 나타내는 원을 따라가 보자. 그릇을 옮길 때 O2와 O3는 첫 Actor가 보고, Thinker는 보고를 받으며 O4를 본다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.49170v1#page=3"
  - image: "/paper/p/2612.49170/images/fig6-recovery.png"
    alt:
      en: "Piper stacking bowls and a simulated robot making four attempts to lift a corkscrew beside a yellow book."
      ko: "Piper의 그릇 쌓기와 RoboDojo에서 노란 책 옆 코르크스크루를 네 번에 걸쳐 집는 과정."
    caption:
      en: "In (b), the third report names the book again. The six commands below the reports show what changed on the fourth attempt. The real bowl demonstration in (a) uses a separate task."
      ko: "(b)의 세 번째 보고에 책이 다시 등장한다. 그 아래 여섯 명령에서 네 번째 시도에 바뀐 동작을 볼 수 있다. (a)는 별도로 진행한 실물 그릇 쌓기 시연이다."
    locator: "Fig. 6"
    source: "https://arxiv.org/pdf/2612.49170v1#page=11"
  - image: "/paper/p/2612.49170/images/fig4-prefix.png"
    alt:
      en: "Block-sparse attention mask and the two states copied at each Gated DeltaNet fork."
      ko: "Block-sparse attention mask와 Gated DeltaNet에서 분기할 때 넘기는 두 상태."
    caption:
      en: "Read across the T2 rows. The mask hides the A1 keys. On the right, both continuations start with the state and convolution history from T1."
      ko: "왼쪽 T2 행에서 A1의 key를 가린 부분을 확인할 수 있다. 오른쪽의 두 경로는 모두 T1의 state와 convolution history에서 출발한다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.49170v1#page=7"
  - image: "/paper/p/2612.49170/images/fig5-efficiency.png"
    alt:
      en: "LIBERO throughput, time excluding simulation, output tokens per command and commands per successful episode."
      ko: "LIBERO의 처리량, simulation 제외 시간, 명령당 출력 토큰 수와 성공 episode당 명령 수."
    caption:
      en: "Read the first and third pairs together for all 160 episodes. Only successful runs contribute to the second and fourth pairs, where the darker bars show less time and more commands."
      ko: "첫째와 셋째 쌍은 160회 전부를 집계했다. 성공한 시행만 계산한 둘째와 넷째 쌍에서 진한 막대를 보면 소요 시간은 줄고 명령 수는 늘었다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.49170v1#page=10"
  - image: "/paper/p/2612.49170/images/fig7-bowl.png"
    alt:
      en: "Two LIBERO bowl trajectories from the same start with a detailed timeline of the eight-command and two-command delegations."
      ko: "같은 초기 상태의 두 LIBERO 그릇 이동 경로와 8개, 2개 명령을 위임한 구간의 시간축."
    caption:
      en: "Numbers under the images count commands. The overview bars exclude simulation. The expanded timeline includes robot execution and marks reports in orange."
      ko: "사진 아래 괄호는 명령 순번이다. 위 막대에서는 simulation 시간을 뺐고 아래 확대 시간축에는 로봇 동작 시간을 포함했다. 주황색은 Actor의 보고다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.49170v1#page=12"
---

## At a Glance

- **Problem.** A robot lining up its gripper needs a new view after each move. Writing out the whole plan each time leaves the arm waiting.
- **Contribution.** Neso-Flash runs a single 27B policy in two modes. The Thinker delegates one subtask. The Actor chooses successive commands from fresh images until it reports back.
- **Novelty.** The Actor inherits the reasoning that led to its assignment. Reinforcement learning scores progress over the whole assignment for the Thinker and over each tool call for the Actor.
- **Evidence.** Across 160 LIBERO episodes, commands per second of model wait rose from 0.154 to 0.641. On the original Goal tasks, success rose from 30.4% to 37.8% against Neso-27B.
- **Limitation.** The Thinker cannot interrupt a running Actor. Success fell on all three Spatial variants and reached zero on the simulated dual-arm Stack Bowls task.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Who should decide when a book blocks the gripper?

A corkscrew with a white handle lies flat beside a yellow book. The robot has two arms and the Thinker chooses the left one for a top-down grasp. The first attempt stalls near the book at a reported height of about 0.79 m. The Actor reports that the book is blocking descent. The next decision concerns the direction of approach. The Thinker gets to make that decision as soon as the report arrives. [RoboDojo General Pick-up, Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

A robot-use agent controls a robot through tools. Here both roles can request camera views and robot state. The Thinker alone can initialize the robot, query environment information and delegate. Its history includes the instruction, earlier decisions, observations and reports. It reasons over this history and writes one subtask. A new Actor starts with the entire history, that reasoning and the assignment. Only the Actor can move the arm, operate the gripper and submit a report. [§2.1](https://arxiv.org/pdf/2612.49170v1#page=4) · [Permissions, §2.2](https://arxiv.org/pdf/2612.49170v1#page=5)

Each Actor decision, called a subturn, generates a tool call directly. The policy still runs after feedback arrives. It can use the previous tool calls and their results to choose the next move without writing out another reasoning trace. When the assignment ends, the Thinker receives a report, the latest camera views and the latest robot state. Intermediate calls and images stay in the Actor’s local history. The Thinker can now revise the assignment or decide the task is complete. [Fig. 3](https://arxiv.org/pdf/2612.49170v1#page=5)

{% assign recovery = page.figures[1] %}
{% include paper-figure.html figure=recovery lang="en" %}

Follow the reports across the lower half of the figure. The first three Actors each use five subturns. On the second attempt, the Thinker asks the arm to rise to about 0.9 m and shift 5 cm along negative y. The gripper closes, yet the corkscrew stays on the table. The Thinker reads the handle as lying ahead along positive y. The third Actor moves 8 cm in that direction and stalls against the book again. [Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

On the fourth attempt, the Thinker locates the handle below the book in the image and directs the Actor to move 8 cm along negative y. The six commands show how much work still depends on immediate feedback. The first two raise the arm by 12 cm and shift it back by 8 cm. The next two make small lateral corrections while descending. The Actor then closes the left gripper and requests a lift of 18 cm.

| Fourth Actor | Tool input in order |
| --- | --- |
| Raise and shift | `move_by` with (0, 0, 0.12), then (0, −0.08, 0) |
| Lower and align | `move_by` with (0.01, 0.05, −0.13), then (−0.01, −0.02, −0.02) |
| Grasp and lift | `set_gripper` closes the left gripper, then `move_by` takes (0, 0, 0.18) |

These triples are requested changes in x, y and z in meters. The paper leaves the reference frame and image dimensions unspecified. The report says the white handle rose more than 10 cm. The Thinker sees the handle between the pads and reads a true task success flag before stopping. The lift command alone could have produced the same motion with an empty gripper. [§3.4](https://arxiv.org/pdf/2612.49170v1#page=10) · [Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

### How does a later placement teach the earlier grasp?

The authors start from Neso-27B and train the shared policy on LIBERO-Spatial alone. The simulator supplies a progress value Φ between zero and one after each motion. The reward for that motion is λ times the change in Φ. Suppose a grasp gains progress, a slip erases it and a second grasp restores it. The Thinker earns the net change across its delegation, scaled by λ. The Actor gets a separate immediate reward for each call, so the slip carries a negative reward when it occurs in a separate call. A view request with no motion earns zero immediately. [§2.2, Eqs. 1–2](https://arxiv.org/pdf/2612.49170v1#page=4) · [Training distribution, §3.1](https://arxiv.org/pdf/2612.49170v1#page=8)

A decision’s return adds terminal success, either zero or one, to the rewards from that decision onward for the same role. The sum crosses delegation boundaries. A later Actor placing the bowl therefore benefits both the earlier grasp and the decision to request it. A malformed call or a call that violates permissions could inherit this benefit. After accumulation, the trainer replaces only that decision’s return with a fixed negative value. Earlier decisions keep their returns. [Eqs. 3–4](https://arxiv.org/pdf/2612.49170v1#page=5)

For a group of rollouts from the same instruction and start, the trainer adds two comparisons to form an advantage. First it standardizes success plus scaled net progress across trajectories, counting each trajectory once. Then it standardizes the adjusted returns separately for each role, counting each decision once regardless of length and setting a lower bound on the standard deviation. Each sampled token receives the sum for its decision. In the REINFORCE loss, positive advantage favors the sampled tokens and negative advantage discourages them. The trainer excludes inherited context and environment replies, averages over generated tokens within each trajectory and then averages over trajectories. Truncated importance sampling and score centering handle differences between rollout and training policies during asynchronous training. [Eqs. 5–7](https://arxiv.org/pdf/2612.49170v1#page=6)

### What can the two roles reuse?

The same system prompt, tool definitions, token IDs and multimodal layout let both continuations reuse the prefix through the delegation. Actor instructions come afterward. The Qwen3.8-27B architecture in Neso-Flash has two kinds of memory. Full attention layers reuse the prefix keys and values. A block-sparse mask keeps the next Thinker turn from reading the Actor’s private tokens. Gated DeltaNet layers pass both the recurrent state and the recent inputs needed for causal convolution to each branch. Each branch updates its own copy. The report and final observation enter the Thinker branch as new input. This reuse applies at training and inference. [§2.3](https://arxiv.org/pdf/2612.49170v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.49170v1#page=7)

{% assign prefix = page.figures[2] %}
{% include paper-figure.html figure=prefix lang="en" %}

## Evidence

### What does a fourfold gain measure?

In single-arm LIBERO simulation, the agent can issue up to 200 motion or gripper commands per episode. The reported Neso-Flash setting of B = 16 allows up to 16 Actor subturns per delegation. A subturn can request a view, so that limit alone tells us little about the number of motions. Neso-27B reasons before every action. Both agents use visual feedback. The paper leaves the LIBERO arm model and camera mounts unspecified. [§1](https://arxiv.org/pdf/2612.49170v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.49170v1#page=8)

{% assign efficiency = page.figures[3] %}
{% include paper-figure.html figure=efficiency lang="en" %}

To measure throughput, the authors divide the total number of executed motion and gripper commands by the total time spent waiting for model replies across 160 episodes, including failures. It rose from 0.154 to 0.641 commands per second of waiting, a reported **4.17×** gain. Counting tokens from every model call, output per command fell from 789.64 to 164.86 tokens, down 79.1%. A camera query can add tokens and waiting time without adding a command to the numerator of throughput. [Metric definitions](https://arxiv.org/pdf/2612.49170v1#page=8)

The authors then select each policy’s own successful episodes and subtract simulated motion and image capture time from elapsed time. The remaining mean fell from 321.9 to 147.8 seconds, a **2.18×** speedup. Mean commands per successful episode rose from 55.33 to 63.92. The two policies can succeed on different starts. The paper leaves the number of successful runs per policy and the timing on shared successes unspecified. Converting throughput directly into completion time would miss both the extra commands and the change in the sample. [§3.3](https://arxiv.org/pdf/2612.49170v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.49170v1#page=10)

### Why does the bowl take fewer commands?

{% assign bowl = page.figures[4] %}
{% include paper-figure.html figure=bowl lang="en" %}

In one LIBERO scene both policies start from the same state and have to move a bowl onto a plate. The first Actor grasps the bowl at command seven and lifts it at eight. After its report, the next Actor transfers and places the bowl in two commands. Neso-27B takes 25 commands, including 16 to approach. On this start Neso-Flash saves 15 commands, whereas the average successful run above uses 8.59 more. The example illustrates how two delegations can suffice. It gives little reason to expect shorter paths in general. [Fig. 7](https://arxiv.org/pdf/2612.49170v1#page=12)

Generated tokens fall from 12,515 to 1,660. Waiting for replies falls from 100.5 to 16.5 seconds. The times excluding simulation are 136.1 and 42.6 seconds, giving the third speedup, **3.19×**. By subtraction, model wait accounts for 84.0 of the 93.5 seconds saved here. The paper does not break down the other 9.5 seconds or isolate the contributions of prefix reuse, training and less frequent reasoning. [§3.3](https://arxiv.org/pdf/2612.49170v1#page=9) · [Fig. 7](https://arxiv.org/pdf/2612.49170v1#page=12)

### Which tasks still succeed?

The table below follows the order of [Table 1](https://arxiv.org/pdf/2612.49170v1#page=9). Every entry is a simulation success rate in percent. The paper carries over baseline scores from Neso and gives no trial count per column. The 160 episodes above describe the efficiency study.

| Simulation and split | Neso-27B | Neso-Flash |
| --- | ---: | ---: |
| LIBERO-Spatial · Original / Plus / Pro | 70.6 / 67.8 / 68.2 | 67.8 / 63.6 / 65.4 |
| LIBERO-Goal · Original / Plus / Pro | 30.4 / 26.5 / 24.4 | 37.8 / 34.1 / 32.2 |
| LIBERO-Enhance · Levels 1 / 2 / 3 | 64 / 64 / 36 | 60 / 76 / 52 |
| RoboDojo · General Pick-up / Stack Bowls | 60 / 4 | 75 / 0 |

Across nine LIBERO variants the average rises from 50.2% to 54.3%. All three in-domain Spatial scores drop by 2.8 to 4.2 percentage points. The three unseen Goal scores gain 7.4 to 7.8 points. Under object, target and scene changes, Enhance Level 1 loses four points while Levels 2 and 3 gain 12 and 16. The gain on Goal is relative to Neso-27B. On original Goal the table also reports 97.8% for π0.5, which falls to 4% on Enhance Level 3. [§§3.1–3.2](https://arxiv.org/pdf/2612.49170v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.49170v1#page=9)

Zero-shot transfer to a dual-arm RoboDojo robot gains 15 points on General Pick-up and loses four on Stack Bowls. The stacking process score also falls from 5.7 to 2.3 on a 100-point scale. The successful physical stack in Fig. 6a comes from a separate Piper demonstration. The agent uses the left arm, releases the held bowl above the other and checks wrist and front views. The authors report no repeated physical success rate or hardware timing comparison. [Fig. 6a](https://arxiv.org/pdf/2612.49170v1#page=11) · [Table 1](https://arxiv.org/pdf/2612.49170v1#page=9)

## Further Analysis

For repeated alignment, I would keep the Actor’s access to every new image and measure how long the Thinker waits to learn that a descent has stalled.

**Limitation (authors).** Planning, command generation and execution remain sequential, and the Thinker cannot intervene until the Actor returns. [§5](https://arxiv.org/pdf/2612.49170v1#page=12)

**Proposed check.** From matched RoboDojo starts, compare normal delegation with an immediate report after a descent stalls, holding the motion budget fixed. Measure success, repeated blocked commands and elapsed time including motion on every trial.

### Related Papers

- [How KARD checks whether a sleeve rose with the gripper after an apparent miss](/paper/p/2612.01893/)
- [How LazyRUA decides whether a small controller can use new coordinates without calling the planner](/paper/p/2612.42814/)
- [How PhaseRUA checks support under a bowl before asking the model to authorize release](/paper/p/2612.48877/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그리퍼의 위치를 맞추려면 한 번 움직일 때마다 새 영상을 봐야 한다. 그때마다 계획을 처음부터 글로 풀어 쓰면 팔이 기다리는 시간이 길어진다.
- **기여.** Neso-Flash는 하나의 27B policy를 두 모드로 쓴다. Thinker가 하위 과제 하나를 맡기면 Actor는 결과를 보고할 때까지 새 영상을 보며 다음 명령을 고른다.
- **Novelty.** Actor는 Thinker가 과제를 정할 때 쓴 추론 기록까지 물려받는다. 강화학습할 때는 Thinker가 위임한 구간 전체의 진행도와 Actor의 tool call별 진행도를 각각 계산한다.
- **검증.** LIBERO 160회에서 모델 응답 대기 시간 1초당 명령 수가 0.154개에서 0.641개로 늘었다. 기본 Goal 과제의 success rate는 Neso-27B 30.4%, Neso-Flash 37.8%였다.
- **한계.** Actor가 실행 중일 때 Thinker는 개입할 수 없다. Spatial 세 조건에서는 모두 success rate가 떨어졌고, 양팔로 그릇을 쌓는 simulation에서는 0%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 그리퍼가 책에 막히면 누가 방향을 바꿀까?

노란 책 옆에 손잡이가 흰 코르크스크루가 누워 있다. 코르크 마개를 뽑는 도구다. 양팔 중 왼팔을 써서 위에서 내려가 잡겠다고 Thinker가 결정한다. 첫 시도에서는 팔이 약 0.79 m 높이에서 멈춘다. Actor는 책에 막혀 더 내려갈 수 없다고 보고한다. 다음에는 어느 쪽에서 접근할지 정해야 한다. 이 보고를 받은 시점에 Thinker가 다시 판단할 차례가 온다. [RoboDojo General Pick-up, Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

Robot-use agent는 도구를 호출해 로봇을 제어한다. Neso-Flash에서는 두 역할 모두 카메라 영상과 로봇 상태를 요청할 수 있다. 로봇 초기화, 환경 정보 조회, 하위 과제 위임은 Thinker만 할 수 있다. Thinker는 작업 지시와 이전 판단, 관측, 실행 보고를 모은 이력을 읽고 추론한 뒤 하위 과제 하나를 정한다. 새 Actor는 이력 전체에 방금 작성한 추론 기록과 하위 과제 지시까지 받아 시작한다. 팔을 움직이고 그리퍼를 여닫고 실행 결과를 보고하는 일은 Actor만 할 수 있다. [§2.1](https://arxiv.org/pdf/2612.49170v1#page=4) · [도구별 권한, §2.2](https://arxiv.org/pdf/2612.49170v1#page=5)

Actor의 판단 한 번을 subturn이라 한다. 매 subturn에 policy가 곧바로 tool call을 생성한다. 피드백이 들어오면 policy를 다시 실행한다. 앞서 호출한 도구와 그 결과를 보고, 추론 과정을 매번 글로 쓰는 단계는 건너뛴 채 다음 동작을 고른다. 위임 구간이 끝나면 Thinker는 실행 보고와 가장 최근의 카메라 영상, 로봇 상태를 받는다. 중간에 호출한 도구와 영상은 해당 Actor의 이력에만 남는다. 이제 Thinker가 지시를 바꾸거나 작업을 끝낼 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.49170v1#page=5)

{% assign recovery = page.figures[1] %}
{% include paper-figure.html figure=recovery lang="ko" %}

그림 아래쪽에서 보고가 바뀌는 순서를 보자. 첫 세 Actor는 각각 다섯 subturn을 썼다. 두 번째 시도에서 Thinker는 팔을 약 0.9 m 높이까지 올리고 y축 음의 방향으로 5 cm 옮기라고 한다. 그리퍼는 닫혔지만 코르크스크루는 탁자에 남는다. Thinker는 손잡이가 그리퍼보다 앞쪽, 즉 y축 양의 방향에 있다고 판단한다. 세 번째 Actor가 그쪽으로 8 cm 옮겼다가 다시 책에 걸린다. [Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

네 번째 시도에서 Thinker는 영상 속 손잡이가 책 아래에 있다고 보고 Actor에게 y축 음의 방향으로 8 cm 이동하라고 지시한다. 이어지는 여섯 명령을 보면 방향을 정한 뒤에도 새 영상을 보며 조정할 일이 남아 있다. 첫 두 명령으로 팔을 12 cm 올리고 뒤로 8 cm 옮긴다. 다음 두 명령으로 내려가면서 옆으로 조금씩 위치를 맞춘다. 이어 왼쪽 그리퍼를 닫고 18 cm 들어 올리라고 명령한다.

| 네 번째 Actor의 동작 | 순서대로 실행한 도구와 입력 |
| --- | --- |
| 들어 올리고 뒤로 이동 | `move_by`에 (0, 0, 0.12), 이어서 (0, −0.08, 0) |
| 내려가며 정렬 | `move_by`에 (0.01, 0.05, −0.13), 이어서 (−0.01, −0.02, −0.02) |
| 잡고 들어 올리기 | `set_gripper`로 왼쪽 그리퍼를 닫고 `move_by`에 (0, 0, 0.18) |

괄호 안 세 값은 x, y, z축을 따라 각각 몇 m 움직일지 요청한 변위다. 기준 좌표계와 영상 크기는 논문에 명시되지 않았다. Actor는 흰 손잡이를 잡고 10 cm 넘게 들어 올렸다고 보고한다. Thinker는 손잡이가 두 패드 사이에 있는 모습과 과제 성공을 알리는 flag가 참인 것을 확인한 뒤 끝낸다. 들어 올리라는 명령 자체는 그리퍼가 비어 있어도 실행할 수 있으므로, 명령 뒤에 무엇이 따라 올라왔는지가 중요하다. [§3.4](https://arxiv.org/pdf/2612.49170v1#page=10) · [Fig. 6b](https://arxiv.org/pdf/2612.49170v1#page=11)

### 나중에 그릇을 잘 놓은 결과가 앞선 파지 학습에 어떻게 쓰일까?

저자들은 Neso-27B에서 출발해 LIBERO-Spatial만으로 두 역할이 공유하는 policy를 학습했다. Simulator가 동작마다 0과 1 사이의 진행도 Φ를 알려 준다. 한 동작의 보상은 직전보다 진행도가 얼마나 바뀌었는지 계산한 뒤 λ를 곱한 값이다. 한 번 위임한 동안 물체를 잡아 진행도가 올랐다가 미끄러져 제자리로 돌아오고, 다시 잡아 진행도를 회복했다고 하자. Thinker가 받는 즉시 보상은 위임 구간 처음과 끝의 진행도 차이에 λ를 곱한 값이다. Actor는 호출마다 즉시 보상을 받으므로 미끄러진 동작이 별도 호출이었다면 그때 음의 보상을 받는다. 로봇을 움직이지 않고 영상만 요청했을 때 즉시 보상은 0이다. [§2.2, 식 1–2](https://arxiv.org/pdf/2612.49170v1#page=4) · [학습 분포, §3.1](https://arxiv.org/pdf/2612.49170v1#page=8)

각 판단의 return은 그 판단부터 끝까지 같은 역할로 얻은 보상에 최종 성공 여부를 나타내는 0 또는 1을 더한 값이다. 다음 위임 구간까지 이어서 합산한다. 나중에 다른 Actor가 그릇을 잘 놓으면 앞에서 그릇을 집은 Actor와 집으라고 지시한 Thinker 양쪽이 그 성과를 인정받는다. 그러면 형식에 맞지 않거나 권한을 어긴 호출까지 나중의 성공 덕을 볼 수 있다. 이를 막기 위해 합산을 끝낸 뒤 해당 판단의 return만 고정된 음수로 바꾼다. 그보다 앞선 판단의 return은 유지한다. [식 3–4](https://arxiv.org/pdf/2612.49170v1#page=5)

같은 지시와 초기 상태에서 얻은 rollout들을 한 그룹으로 묶고 두 가지 비교를 더해 advantage를 구한다. 먼저 마지막 진행도와 처음 진행도의 차이에 λ를 곱하고 최종 성공 여부를 더한다. 이 값을 trajectory마다 한 번씩 세어 표준화한다. 다음으로 조정한 return을 Thinker의 판단끼리, Actor의 판단끼리 따로 표준화한다. 이때 출력 길이에 관계없이 판단 한 건에 같은 가중치를 주고 표준편차가 너무 작아지지 않게 하한을 둔다. 각 판단을 내릴 때 생성한 모든 토큰에 두 값의 합을 부여한다. REINFORCE loss는 advantage가 양수면 해당 토큰을 생성할 확률을 높이고 음수면 낮추는 방향으로 작용한다. 물려받은 맥락과 환경의 응답은 loss에서 뺀다. 먼저 trajectory 하나에서 생성한 토큰들의 loss를 평균하고, 그다음 trajectory 간에 평균을 구한다. 비동기 학습 중 rollout을 수집한 policy와 학습 중인 policy의 차이는 truncated importance sampling과 score centering으로 줄인다. [식 5–7](https://arxiv.org/pdf/2612.49170v1#page=6)

### 두 역할이 어느 계산까지 공유할 수 있을까?

두 경로 모두 system prompt와 도구 정의, 토큰 ID와 multimodal 입력 배치를 유지한다. 위임할 때까지 공통으로 읽는 부분인 prefix를 한 번 계산해 재사용할 수 있다. Actor 전용 지시는 그 뒤에 붙인다. Neso-Flash가 물려받은 Qwen3.8-27B 구조에는 과거 맥락을 저장하는 방식이 두 가지 있다. Full attention layer에서는 prefix의 key와 value를 재사용한다. Block-sparse mask로 다음 Thinker가 Actor 내부의 토큰을 읽지 못하게 한다. Gated DeltaNet layer에서는 recurrent state와 함께 causal convolution에 필요한 최근 입력 이력도 양쪽에 넘긴다. 분기한 뒤부터는 각자 상태를 갱신한다. 보고와 마지막 관측은 Thinker 쪽에 새 입력으로 들어간다. 이 방식은 학습과 inference 양쪽에 쓰인다. [§2.3](https://arxiv.org/pdf/2612.49170v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.49170v1#page=7)

{% assign prefix = page.figures[2] %}
{% include paper-figure.html figure=prefix lang="ko" %}

## 검증 결과

### 4.17배는 무엇을 잰 값일까?

단팔을 사용하는 LIBERO simulation에서 episode 하나에 팔 이동과 그리퍼 조작을 합쳐 최대 200개 명령을 내릴 수 있다. 논문에서 보고한 Neso-Flash 설정(B = 16)은 위임 한 번에 Actor가 최대 16 subturn을 쓰도록 한다. 영상 요청도 subturn이 될 수 있어 이 한도만으로 실제 동작 수를 알기는 어렵다. 비교군인 Neso-27B는 매 동작 전에 추론 과정을 작성한다. 두 모델 모두 시각 피드백을 받는다. 논문은 LIBERO 실험의 팔 기종과 카메라 장착 위치를 명시하지 않았다. [§1](https://arxiv.org/pdf/2612.49170v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.49170v1#page=8)

{% assign efficiency = page.figures[3] %}
{% include paper-figure.html figure=efficiency lang="ko" %}

처리량을 구할 때는 실패까지 포함한 160회에서 실행한 팔 이동과 그리퍼 명령 수를 모두 더해 모델 응답을 기다린 총시간으로 나눈다. 대기 시간 1초당 0.154개에서 0.641개로 늘어 저자들은 **4.17배**로 보고했다. 모든 모델 호출에서 생성한 토큰 수를 같은 명령 수로 나누면 789.64개에서 164.86개로 79.1% 줄었다. 예를 들어 카메라 영상을 요청하면 출력 토큰과 대기 시간이 늘어도 처리량의 분자에 들어가는 동작 수는 그대로일 수 있다. [측정식, §3.1](https://arxiv.org/pdf/2612.49170v1#page=8)

이어서 저자들은 각 policy가 성공한 episode만 따로 고른 뒤 전체 경과 시간에서 로봇 동작을 모사하고 영상을 얻는 데 걸린 시간을 뺐다. 이렇게 남은 시간의 평균은 321.9초에서 147.8초로 줄어 **2.18배** 빨라졌다. 성공한 episode당 평균 명령 수는 55.33개에서 63.92개로 늘었다. 두 policy가 성공한 초기 상태가 다를 수 있는데, 논문에는 각 성공 집합의 크기와 두 모델이 모두 성공한 초기 상태만 골라 비교한 시간이 없다. 처리량을 곧바로 완료 시간으로 환산하면 추가 명령과 표본 구성의 차이를 모두 놓친다. [§3.3](https://arxiv.org/pdf/2612.49170v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.49170v1#page=10)

### 그릇을 옮긴 사례에서는 왜 명령이 줄었을까?

{% assign bowl = page.figures[4] %}
{% include paper-figure.html figure=bowl lang="ko" %}

LIBERO에서 그릇을 접시 위에 놓는 과제로 두 policy를 같은 초기 상태에서 실행했다. 첫 번째 Actor는 일곱 번째 명령에서 그릇을 잡고 여덟 번째에 들어 올린다. 보고가 끝나면 다음 Actor가 두 명령으로 그릇을 옮겨 놓는다. Neso-27B는 접근에만 16개, 전체에 25개 명령을 쓴다. 이 초기 상태에서 Neso-Flash는 명령을 15개 아꼈지만, 앞서 본 성공한 시행의 평균으로는 8.59개를 더 썼다. 두 차례의 위임만으로 마칠 수 있었던 과정을 보여 주는 사례다. 일반적으로도 동작이 줄어든다고 예상할 근거는 약하다. [Fig. 7](https://arxiv.org/pdf/2612.49170v1#page=12)

생성 토큰은 12,515개에서 1,660개로, 모델 응답 대기는 100.5초에서 16.5초로 줄었다. Simulation 시간을 뺀 소요 시간은 각각 136.1초와 42.6초다. 여기서 세 번째 수치인 **3.19배**가 나온다. 각각의 시간 차를 계산해 보면 이 사례에서 아낀 93.5초 중 84.0초가 모델 대기 시간에서 나왔다. 나머지 9.5초의 세부 내역은 논문에 없다. Prefix 재사용, 학습 방식, 추론 빈도 변화가 각각 얼마나 기여했는지도 따로 측정하지 않았다. [§3.3](https://arxiv.org/pdf/2612.49170v1#page=9) · [Fig. 7](https://arxiv.org/pdf/2612.49170v1#page=12)

### 성공률은 어떤 과제에서 바뀌었을까?

아래 표는 [원문 Table 1](https://arxiv.org/pdf/2612.49170v1#page=9)의 순서를 따랐다. 값은 모두 simulation에서의 success rate(%)다. 저자들은 비교군 점수를 기존 Neso 연구에서 가져왔고 열별 시행 수를 제시하지 않았다. 앞서 나온 160회는 효율을 분석할 때 사용한 표본 수다.

| Simulation과 평가 조건 | Neso-27B | Neso-Flash |
| --- | ---: | ---: |
| LIBERO-Spatial · 기본 / Plus / Pro | 70.6 / 67.8 / 68.2 | 67.8 / 63.6 / 65.4 |
| LIBERO-Goal · 기본 / Plus / Pro | 30.4 / 26.5 / 24.4 | 37.8 / 34.1 / 32.2 |
| LIBERO-Enhance · Level 1 / 2 / 3 | 64 / 64 / 36 | 60 / 76 / 52 |
| RoboDojo · General Pick-up / Stack Bowls | 60 / 4 | 75 / 0 |

LIBERO 아홉 조건 평균은 50.2%에서 54.3%로 올랐다. 학습 분포에 해당하는 Spatial 세 조건에서는 2.8–4.2%p 떨어졌다. 처음 보는 목표를 주는 Goal 세 조건에서는 7.4–7.8%p 올랐다. 물체와 목표, 장면을 바꾸는 Enhance에서는 Level 1이 4%p 떨어졌고 Level 2와 3이 각각 12%p, 16%p 올랐다. Goal의 상승 폭은 Neso-27B를 기준으로 읽어야 한다. 같은 표에서 π0.5는 기본 Goal 97.8%, Enhance Level 3에서는 4%를 기록했다. [§§3.1–3.2](https://arxiv.org/pdf/2612.49170v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.49170v1#page=9)

양팔 로봇을 쓰는 RoboDojo로 추가 학습 없이 옮기자 General Pick-up은 15%p 올랐고 Stack Bowls는 4%p 떨어졌다. 그릇 쌓기의 과정 점수도 100점 만점에 5.7점에서 2.3점으로 낮아졌다. Fig. 6a에서 실제로 그릇을 쌓은 장면은 별도의 Piper 시연이다. 왼팔로 잡은 그릇을 다른 그릇 위에서 놓고 손목과 정면 영상을 확인한다. 실물에서 반복 측정한 성공률이나 두 모델의 소요 시간 비교는 보고되지 않았다. [Fig. 6a](https://arxiv.org/pdf/2612.49170v1#page=11) · [Table 1](https://arxiv.org/pdf/2612.49170v1#page=9)

## 추가 분석

필자라면 정렬하는 동안 Actor가 매번 새 영상을 보게 하면서, 하강이 막힌 순간부터 Thinker가 그 사실을 알기까지 걸리는 시간을 재겠다.

**한계(저자).** 계획 수립과 명령 생성, 로봇 실행이 순서대로 진행되고 Actor가 실행을 마치고 보고할 때까지 Thinker가 개입할 수 없다. [§5](https://arxiv.org/pdf/2612.49170v1#page=12)

**확인 제안.** RoboDojo의 초기 상태와 동작 수 한도를 맞추고, 기존 위임 방식과 하강이 막히자마자 보고하는 방식을 비교한다. 모든 시행에서 성공 여부, 똑같이 막힌 명령의 반복 횟수, 동작 시간을 포함한 총소요 시간을 기록한다.

### 관련 논문

- [KARD가 파지에 실패한 듯 보일 때 소매가 그리퍼를 따라 올라오는지 확인하는 방법](/paper/p/2612.01893/)
- [LazyRUA가 planner를 다시 부르기 전에 작은 controller로 새 좌표를 쓸 수 있는지 판단하는 방법](/paper/p/2612.42814/)
- [PhaseRUA가 모델에 그리퍼를 열지 묻기 전에 그릇 밑이 받쳐졌는지 확인하는 과정](/paper/p/2612.48877/)
