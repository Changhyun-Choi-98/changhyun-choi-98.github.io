---
layout: paper-brief
nav_exclude: true
section: paper
title: "The Weight of Intelligence: How Many Experts Does a Robot Need?"
description: "WoI-RUA cut DeepSeek’s 1-bit weights from 140 to 51 GB. On 350 held-out RoboTwin scenes it solved 190 against 200 for the full model. What runs on a 32 GB GPU?"
paper_id: arxiv:2612.51082
permalink: /paper/p/2612.51082/
comment_id: paper-2612.51082
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Zaijia Yang", "Chuanrui Zhang", "Dikai Liu", "Lu Shi", "Ruihua Zhang", "Duomin Wang", "Ziwei Wang"]
affiliations: ["NVIDIA", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.51082v1
aliases: ["WoI-RUA", "Weight of Intelligence", "DeepSeek V4.1 Flash 1214", "Expert pruning"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.51082v1
  - label: Project
    url: https://nvlabs.github.io/USDCraft/woi-rua/
  - label: Code
    url: https://github.com/NVlabs/USDCraft/tree/woi-rua
summary: "WoI-RUA kept 128 of DeepSeek’s 384 experts per layer and cut the 1-bit weight footprint from 140 to 51 GB. The robot solved 280 of 500 RoboTwin episodes against 288 before pruning, and a 32 GB RTX 5090 ran the smaller model with help from system RAM."
summary_ko: "WoI-RUA는 DeepSeek의 layer마다 expert 384개 중 128개를 남겨 1-bit 가중치 용량을 140 GB에서 51 GB로 줄였다. RoboTwin 500회 중 성공은 288회에서 280회로 줄었고, 시스템 RAM에 일부 expert를 두면 32 GB RTX 5090 한 장에서도 실행할 수 있었다."
paper_format: analysis
paper_tags: [domain.robotics, domain.ml-systems, topic.agentic-robotics, topic.robot-manipulation, contribution.empirical-analysis, contribution.method, family.llm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, backbone.mixture-of-experts, goal.inference-acceleration, goal.compute-efficiency, release.open-code]
featured_tags: [system.rua, backbone.mixture-of-experts, acceleration.pruning, acceleration.caching, metric.memory-footprint]
conditions:
  - label: "MoE routing during 150 RoboTwin 2.0 episodes per base model · prefill, thinking and answer"
    source: "Fig. 2, §§2.1–2.3, Eq. 1, Tables 6–8 and 10"
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, statistics.multiple-seeds]
    sensors:
      - [modality.depth, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · unpruned DeepSeek V4.1 Flash 1214, 1-bit, 384 experts per layer"
    source: "§§3.1–3.2, Tables 1, 6–8, 11 and 14"
    tags: [methodrole.baseline, acceleration.quantization, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, action.policy-code, task.grasping, task.pick-and-place, task.handover, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.memory-footprint]
  - label: "RoboTwin 2.0 · WoI-RUA DeepSeek, 128 experts · 500 episodes including 350 new scenes"
    source: "§§3.1–3.3, Tables 1–3, 7, 11 and 14"
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, acceleration.quantization, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, action.policy-code, task.grasping, task.pick-and-place, task.handover, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, probe.matched-baseline, metric.success-rate, metric.memory-footprint]
  - label: "DeepSeek · RoboTwin seeds 4–10 only · 50 familiar tasks with new initial scenes"
    source: "§3.2, Table 11, §5"
    tags: [methodrole.proposed-method, lineage.llm, acceleration.pruning, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, split.scene-split, exposure.held-out, unseen.unseen-scene, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "DeepSeek · 192, 96, 64 or 32 experts and smaller selection sets on RoboTwin"
    source: "§3.3, Fig. 3, Tables 2, 7 and 9–11, Appendix B"
    tags: [methodrole.ablation, acceleration.pruning, acceleration.quantization, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.memory-footprint]
  - label: "LIBERO-Pro · unpruned DeepSeek, 384 experts · position and goal changes"
    source: "§3.1, Tables 1, 3, 12 and 13"
    tags: [methodrole.baseline, acceleration.quantization, evalenv.simulation, bench.libero-pro, modality.language, action.policy-code, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "LIBERO-Pro · 128 DeepSeek experts chosen on RoboTwin · 80 tasks, 400 episodes"
    source: "§§3.1–3.3, Tables 1, 3, 12 and 13"
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, acceleration.quantization, transfer.cross-task-transfer, evalenv.simulation, bench.libero-pro, modality.language, action.policy-code, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Unpruned Qwen3.8-Flash-Next, Nemotron, MiniMax, GLM and Ling · two simulators"
    source: "Tables 1, 6, 8, 10 and 13"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.robotwin-2-0, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.memory-footprint]
  - label: "Qwen3.8-Flash-Next · 171 or 256 of 512 experts per layer"
    source: "Tables 1, 6, 8, 10 and 13"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, acceleration.quantization, evalenv.simulation, bench.robotwin-2-0, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.memory-footprint]
  - label: "WoI-RUA on Nemotron, MiniMax, GLM and Ling · reduced expert sets"
    source: "§3.2, Tables 1, 6, 8, 10 and 13"
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, evalenv.simulation, bench.robotwin-2-0, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.memory-footprint]
  - label: "Physical UR7e · base DeepSeek · block, bread and ring, ten attempts each"
    source: "§3.5, Table 5"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, modality.language, action.policy-code, task.pick-and-place, task.insertion, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [cameraview.multi-view, origin.measured, use.policy-input]
  - label: "Physical UR7e · 128 experts per layer from RoboTwin · same three tasks"
    source: "§3.5, Table 5"
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, acceleration.pruning, transfer.sim-to-real, evalenv.real-robot, armcount.single-arm, modality.language, action.policy-code, task.pick-and-place, task.insertion, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "DeepSeek · 64 requests replayed with layer offload or popular experts on RTX PRO 6000"
    source: "§3.4, Table 4"
    tags: [methodrole.baseline, evalenv.offline-replay, acceleration.quantization, protocol.offline-evaluation, metric.throughput]
  - label: "DeepSeek · 64 requests replayed with all retained experts on RTX PRO 6000 or a cache on RTX 5090"
    source: "§§2.4 and 3.4, Table 4"
    tags: [methodrole.proposed-method, lineage.llm, acceleration.pruning, acceleration.quantization, acceleration.caching, evalenv.offline-replay, protocol.offline-evaluation, metric.throughput]
  - label: "RoboTwin place_empty_cup · 384 experts · five timed runs per RTX PRO 6000 placement"
    source: "§3.4, Table 4"
    tags: [methodrole.baseline, acceleration.quantization, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.latency]
  - label: "RoboTwin place_empty_cup · 128 experts · five timed runs on each GPU"
    source: "§3.4, Table 4"
    tags: [methodrole.proposed-method, lineage.llm, acceleration.pruning, acceleration.quantization, acceleration.caching, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.latency]
figures:
  - image: "/paper/p/2612.51082/images/fig-2-expert-ranking.png"
    alt:
      en: "Four panels show the robot returning observations, experts ranked by usage, retained weights in green and the same loop after pruning."
      ko: "로봇이 관측을 돌려주는 과정, 선택 빈도에 따른 expert 순위, 녹색으로 남긴 가중치, pruning 뒤의 실행 과정을 나타낸 네 그림."
    caption:
      en: "Follow the arrows from left to right. The two outer loops use the same robot tools. The middle panels show how each layer gets its own shortlist of experts."
      ko: "양끝에서 agent가 호출하는 로봇 도구는 같다. 가운데 두 단계에서 layer마다 선택 빈도를 구하고 녹색으로 표시한 expert의 가중치만 남긴다."
    locator: "Fig. 2, p. 2"
    source: "https://arxiv.org/pdf/2612.51082v1#page=2"
  - image: "/paper/p/2612.51082/images/fig-1-success.png"
    alt:
      en: "RoboTwin success rates for six models and two curves for DeepSeek showing the share of expert selections and the fraction of successful episodes."
      ko: "여섯 모델의 RoboTwin success rate와 DeepSeek에서 남긴 expert 수에 따른 선택 비중 및 과제 성공 비율."
    caption:
      en: "On the right, read from 384 down to 64. Gray tracks how often the base model called the retained experts. Green tracks how often the pruned agent succeeded. The reply limit also falls below 128 experts."
      ko: "오른쪽을 384개에서 64개 방향으로 읽는다. 회색은 남겨 둔 expert들이 원래 담당하던 선택 비중이고 녹색은 실제 과제의 success rate다. 128개 아래에서는 답변 길이 제한도 바뀐다."
    locator: "Fig. 1, p. 1"
    source: "https://arxiv.org/pdf/2612.51082v1#page=1"
---

## At a Glance

- **Problem.** DeepSeek activates six experts per layer for each token, yet any of 384 could be needed next. Even the 1-bit model carries 140 GB of weights.
- **Contribution.** WoI-RUA uses simulated robot episodes to decide which experts to delete, then runs the smaller agent without retraining.
- **Novelty.** Each expert gets equal credit for its selection frequency in reading, reasoning and writing code. The same ranking helps place weights on a small GPU.
- **Evidence.** Keeping 128 experts per layer reduced DeepSeek’s weights to 51 GB. Success went from 57.6% to 56.0% over 500 simulated RoboTwin episodes and stayed at 20/30 on a physical UR7e.
- **Limitation.** The new RoboTwin scenes reuse the same tasks. On the hardest physical task even the better score was only two successes in ten trials.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### What kept the ring above the peg?

The UR7e arm already held a red ring above a peg. To slide it down, the robot needed to know where the peg was. Two cameras put it in positions that differed by up to about a centimeter. The unpruned DeepSeek kept measuring the peg position for 13 minutes until the researchers stopped the trial. This episode raises a practical question about shrinking the model. If the agent spends less time reconsidering an uncertain move, how do we tell whether it still makes a good decision? [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6)

DeepSeek operates as a **robot-use agent**. It gets an instruction, a description of the robot and a budget. It reasons about the scene and writes Python. A program that connects the model to the robot, called the harness, executes the code. A perception function can find an object by name and use depth and camera calibration to estimate its 3D position. A motion function can send the arm to a target pose or set the gripper opening and report whether it reached the target. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3)

A single reply can locate a block, move above it, close the gripper and inspect its opening before lifting. The model sees the printed results, errors and requested images on its next turn. It can then ask for another measurement, issue a movement or declare the task finished. The paper describes the repeated measurements on the ring trial but gives no turn-by-turn code, gripper model or camera mounts for that setup. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6)

The smaller model reused the same tools and kept the experts chosen in simulation. It put the ring on the peg twice in ten attempts, compared with once for the original. It stacked the red block on the green one eight times instead of nine. Both put the bread on the plate ten times. Those opposite one-trial changes explain the identical totals. The authors provide no paired replay showing how the smaller model handled that particular camera disagreement. [Table 5](https://arxiv.org/pdf/2612.51082v1#page=6)

### How does a short piece of code earn space in memory?

An **expert** here is a group of weights inside a mixture-of-experts (MoE) layer. The router picks a few of these groups for each token. In the 763-billion-parameter DeepSeek V4.1 Flash 1214, there are 40 such layers. Each selects six experts independently of how many are available. A single token therefore requires 240 expert selections even after two thirds of the candidates disappear. [Table 8](https://arxiv.org/pdf/2612.51082v1#page=9)

To see which weights the robot actually uses, the authors run the intact model on 50 bimanual RoboTwin 2.0 tasks in three initial scenes each. Every token in all 150 episodes contributes to the record, including failed attempts. The log separates reading instructions, images and results (**prefill**), working through the next move (**thinking**) and writing the program (**answer**). Thinking accounts for 59% of DeepSeek’s tokens and the code for just 7%. Pooling the counts would give a long deliberation far more influence than the short command that follows it. [§§2.2–2.3](https://arxiv.org/pdf/2612.51082v1#page=3)

For each expert in each layer, compute the fraction of tokens in a phase that selected it and average that fraction over tasks. Average the three phase values with equal weights. For example, an expert selected on 1% of prefill tokens, 2% of thinking tokens and 12% of answer tokens would score 5%. These illustrative numbers show how much the answer phase can matter despite its small share of text. In the final layer of Qwen and MiniMax almost no prefill tokens appear, so the authors give the other two phases half the weight each. [Eq. 1](https://arxiv.org/pdf/2612.51082v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.51082v1#page=9)

Within each DeepSeek layer, keep the 128 highest scores and delete the other 256 experts from the checkpoint. The retained set accounts for 85.8% of the original selections under that weighting. On the next run the router must choose all six experts from that set. The paper reports 132.2 GB of expert weights before deletion and 44.1 GB after. Adding the rest of the weights gives the rounded 140 and 51 GB figures. The authors account for DeepSeek’s memory tables separately in system RAM. [Eq. 2 and §3.1](https://arxiv.org/pdf/2612.51082v1#page=4) · [Tables 9–10](https://arxiv.org/pdf/2612.51082v1#page=10)

### Who decides whether an attempt succeeded?

The authors modified PyRUA-Lean before running either version. They replaced completion hints for 15 tasks with one generic instruction, preserved tool calls and results in the history and reported the number of replies remaining. A fault restarts the isolated process. A reply that reaches the token limit unfinished never runs. The loop normally ends when the agent declares completion or runs out of budget. In both simulators, the official task checker awards success if the goal holds at any step within budget. A simulated episode can thus earn credit as soon as the objects reach the goal, even if the agent keeps checking them. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.51082v1#page=4)

## Findings

### Which scenes were new?

The main comparison uses the same local 1-bit checkpoint, harness, tasks and seeds. Both versions have up to 100 requests, 200 Python calls, 240 motion calls and five hours per episode, with 16,384 tokens per reply. The official API solved 266/500 RoboTwin episodes, but it serves the original weights. Using that result as the baseline would change quantization along with pruning. [Tables 6–7](https://arxiv.org/pdf/2612.51082v1#page=9) · [Appendix C](https://arxiv.org/pdf/2612.51082v1#page=11)

| Evaluation | 384 experts | 128 experts | Source |
| --- | ---: | ---: | --- |
| RoboTwin simulation, two arms, all 50 tasks × 10 seeds | 288/500 | 280/500 | [Table 11](https://arxiv.org/pdf/2612.51082v1#page=11) |
| Same tasks, seeds 4–10 excluded from expert selection | 200/350 | 190/350 | [Table 11, sums by seed](https://arxiv.org/pdf/2612.51082v1#page=11) |
| LIBERO-Pro simulation, changed positions, 40 tasks × 5 | 133/200 | 125/200 | [Table 12](https://arxiv.org/pdf/2612.51082v1#page=11) |
| LIBERO-Pro simulation, changed goals, 40 tasks × 5 | 108/200 | 109/200 | [Table 12](https://arxiv.org/pdf/2612.51082v1#page=11) |
| Physical UR7e, three tasks × 10 | 20/30 | 20/30 | [Table 5](https://arxiv.org/pdf/2612.51082v1#page=6) |

On the 350 new scenes the smaller model solved ten fewer episodes. It gained two on the 150 scenes used for selection, leaving a net loss of eight. Across all 500 trials, pruning lowered the success rate by 1.6 percentage points. Restricting it to new scenes gives 57.1% versus 54.3% on familiar tasks. On LIBERO-Pro the same experts transferred without reselection. The net loss of seven successes came from eight fewer with changed positions and one more with changed goals. The authors counted a successful restart of one interrupted base run. Counting it as a failure would change the base total from 241 to 240 out of 400. [§3.2](https://arxiv.org/pdf/2612.51082v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.51082v1#page=11)

When the authors chose experts using just 25 tasks at seed 6, one episode each, 97.6% of the selections matched the set from 150 episodes. With 50 tasks at that seed the overlap was 98.1%. The two resulting models solved 55.0% and 57.2% of the same 500 episodes, respectively. The tests still include the selection seed. [Table 2](https://arxiv.org/pdf/2612.51082v1#page=5)

### Is 128 the minimum?

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

With 192 experts the agent solved 58.4% of 500 RoboTwin episodes. Success fell to 56.0% with 128, 45.2% with 96 and 11.0% with 64. At 96 and 64 experts the authors also cut the reply limit from 16,384 to 4,096 tokens. That matters because a truncated program cannot move the arm. The drop below 128 combines a smaller set of weights with less room to finish a program. The paper gives no count of how many replies were cut off. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [Table 7 and Appendix B](https://arxiv.org/pdf/2612.51082v1#page=9) · [Table 9](https://arxiv.org/pdf/2612.51082v1#page=10)

The share of selections also fails to predict the cost across models. Qwen kept 171 of 512 experts and MiniMax kept 64 of 128. Both sets covered 79.1% of prior selections. Across 500 episodes each, Qwen fell from 41.2% to 30.0% and MiniMax from 36.0% to 33.6%. The trials keeping roughly a third of MiniMax and GLM stopped after 51 and 141 episodes. For each of the six models the authors did find a setting retaining about half or less with at most a 3.8-point loss on RoboTwin. [Table 1](https://arxiv.org/pdf/2612.51082v1#page=5) · [Table 10](https://arxiv.org/pdf/2612.51082v1#page=10)

### How does a 51 GB model run on a 32 GB card?

On the RTX 5090, 58 of the 128 retained experts per layer start on the GPU. When the router chooses an expert stored only in RAM, the system copies it to the GPU, replacing one the model has rarely used in recent steps. Across the 240 selections for a token, fixed placement would leave 58 in RAM. With replacement, only 22 require a copy. Here the cache holds 58 experts in each layer, while the 58 requests to RAM are counted across all layers. [§2.4](https://arxiv.org/pdf/2612.51082v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.51082v1#page=6)

Even on a 96 GB RTX PRO 6000 the base model needs the CPU to run some experts. The two base configurations put either 24 of 40 layers or the 247 most popular experts in every layer on that GPU. The PRO 6000 can hold all 128 experts per layer after pruning.

| Measurement | PRO 6000, 24 layers | PRO 6000, top 247 | PRO 6000, all 128 | RTX 5090, cache of 58 |
| --- | ---: | ---: | ---: | ---: |
| Offline replay, decode tokens/s | 24.2 | 60.5 | 86.9 | 59.9 |
| RoboTwin, mean seconds per cup episode | 662 | 326 | 181 | 274 |

The researchers replayed the same 64 requests from three episodes once, covering 30,531 output tokens. They measured episode time separately over five runs of a single task, `place_empty_cup`. The reported 3.7× speedup compares 181 seconds with 662 seconds for layer offload. Placing popular experts on the workstation card already brings the starting point down to 326 seconds. The 5090 also used a larger prefill batch of 512 tokens versus 64. A rate of 59.9 tokens per second tells us little about the delay before a specific motion. [§3.4 and Table 4](https://arxiv.org/pdf/2612.51082v1#page=6)

The base model wrote over 100,000 tokens in 69 of 500 RoboTwin episodes, compared with 33 for the pruned model. The authors leave the cause open and did not test whether deleting experts reduced caution. The long ring trial shows why counting episodes with unusually high token use alone cannot settle that question. [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6) · [§5](https://arxiv.org/pdf/2612.51082v1#page=7)

## Further Analysis

For a local robot agent, the useful design is to rank weights once and make two separate decisions about which experts to retain and which to cache.

**Limitation (my reading).** A deployment that needs 96 experts per layer still lacks a comparison at the original reply budget. [Appendix B](https://arxiv.org/pdf/2612.51082v1#page=9)

**Proposed check.** Run the 96- and 128-expert models at both reply limits on the same held-out scenes, recording discarded replies, executed motion calls and task success for each run.

### Related Papers

- [How The Harness lets DeepSeek hand a task to a trained policy before the first motion](/paper/p/2612.39739/)
- [How PyRUA-Coder learns to carry the reason for a move into the next Python turn](/paper/p/2612.17172/)
- [How RUAcc-3D uses recorded requests to project chip time per successful episode](/paper/p/2612.11103/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** DeepSeek은 token 하나를 처리할 때 layer마다 expert 여섯 개만 쓰지만 다음 token에서는 384개 중 어느 것이든 필요해질 수 있다. 1-bit로 줄여도 가중치가 140 GB에 달한다.
- **기여.** WoI-RUA는 시뮬레이션에서 로봇을 조작한 기록으로 지울 expert를 고르고, 남은 가중치로 재학습 없이 로봇을 움직인다.
- **Novelty.** 입력을 읽고 추론하고 코드를 쓰는 세 단계에서 expert의 선택 빈도를 따로 구해 같은 비중으로 반영한다. 어떤 expert를 GPU에 먼저 올릴지도 이 순위로 정한다.
- **검증.** DeepSeek의 layer마다 128개를 남기면 가중치가 51 GB로 줄어든다. RoboTwin 500회에서 success rate는 57.6%에서 56.0%가 됐고, 실물 UR7e에서는 두 모델 모두 30회 중 20회 성공했다.
- **한계.** RoboTwin에서 장면을 바꿔도 과제는 선정 때와 같다. 실물에서 가장 어려웠던 과제는 더 좋은 쪽도 열 번 중 두 번만 성공했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 빨간 고리는 왜 기둥 위에서 멈췄을까?

UR7e 팔이 빨간 고리를 집어 기둥 위까지 가져갔다. 이제 고리를 아래로 내려 끼우려면 기둥이 어디에 있는지 알아야 한다. 그런데 카메라 두 대가 알려 준 기둥 위치가 최대 약 1 cm 어긋났다. 가중치를 줄이기 전의 DeepSeek은 연구진이 실험을 중단할 때까지 13분간 기둥 위치를 거듭 측정했다. 모델을 줄일 때 이 장면을 떠올릴 만하다. 움직임을 망설이는 시간이 줄었다면 불확실한 상황에서도 판단을 잘 내렸는지 어떻게 알 수 있을까? [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6)

여기서 DeepSeek은 로봇을 도구로 쓰는 **robot-use agent**다. 처음에 과제 지시, 로봇 설명, 한 번의 시도에 허용된 시간과 호출 횟수를 받는다. Agent가 장면을 해석해 Python 코드를 쓰면 모델과 로봇을 연결하는 실행 환경인 harness가 코드를 돌린다. Perception 함수는 이름으로 물체를 찾고 depth와 camera calibration으로 3차원 위치를 계산한다. Motion 함수는 팔을 목표 pose로 보내거나 gripper를 여닫고 목표에 도달했는지 알려 준다. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3)

예를 들어 블록을 찾고, 그 위로 이동해 잡은 다음, 들어 올리기 전에 gripper가 얼마나 벌어져 있는지 확인하는 과정을 답변 하나에 코드로 담을 수 있다. 다음 차례에 모델은 출력값과 오류 메시지, 코드에서 요청한 영상을 받는다. 결과에 따라 다시 측정하거나, 팔을 움직이거나, 과제가 끝났다고 선언할 수 있다. 고리 실험에서 차례마다 실행한 코드와 실물 gripper의 기종, 두 카메라의 장착 위치는 논문에 나오지 않는다. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6)

Expert 수를 줄인 모델도 같은 도구를 썼고 실물 팔에서 expert를 다시 고르지 않았다. 고리 끼우기는 원래 모델이 열 번 중 한 번, 줄인 모델이 두 번 성공했다. 초록 블록 위에 빨간 블록을 쌓는 과제는 아홉 번에서 여덟 번으로 성공이 한 번 줄었다. 빵을 접시에 놓는 과제는 둘 다 열 번 모두 성공했다. 고리에서 늘어난 한 번과 블록에서 줄어든 한 번이 상쇄돼 총 성공 횟수가 같아졌다. 두 카메라의 위치 추정치가 어긋났던 바로 그 상황을 줄인 모델에 다시 제시해 대처를 비교한 기록은 없다. [Table 5](https://arxiv.org/pdf/2612.51082v1#page=6)

### 짧은 동작 코드에 필요한 expert를 어떻게 남길까?

여기서 **expert**는 mixture-of-experts(MoE) layer 안에 있는 가중치 묶음 하나다. Router가 token을 처리할 때마다 그중 일부를 고른다. 매개변수 7,630억 개의 DeepSeek V4.1 Flash 1214에는 이런 layer가 40개 있다. 후보가 몇 개 남았든 각 layer의 router는 매번 여섯 개를 고른다. 따라서 후보의 3분의 2를 지워도 로봇을 움직이는 코드를 한 token 생성하는 동안 40개 layer를 통틀어 expert를 240번 선택한다. [Table 8](https://arxiv.org/pdf/2612.51082v1#page=9)

로봇이 실제로 어떤 가중치를 쓰는지 알아보기 위해 저자들은 원래 모델로 RoboTwin 2.0 양팔 과제 50개를 과제마다 세 가지 초기 장면에서 실행했다. 실패한 시도도 포함해 150개 episode의 모든 token에 대해 어느 layer가 어떤 expert를 골랐는지 기록했다. 이때 지시와 영상, 실행 결과를 읽는 **prefill**, 다음 움직임을 추론하는 **thinking**, 실제 코드를 쓰는 **answer**를 구분했다. DeepSeek이 처리한 token 중 thinking이 59%였고 동작 코드는 7%에 불과했다. 선택 횟수를 전부 합치면 짧은 동작 코드보다 그 앞에서 길게 이어지는 추론이 순위를 좌우하기 쉽다. [§§2.2–2.3](https://arxiv.org/pdf/2612.51082v1#page=3)

먼저 특정 layer의 expert 하나를 정한다. 각 단계에서 그 expert를 선택한 token의 비율을 과제마다 구한 다음 평균을 낸다. 마지막에 세 단계의 평균값을 같은 비중으로 더해 3으로 나눈다. 설명을 위해 어떤 expert를 prefill token의 1%, thinking token의 2%, answer token의 12%에서 골랐다고 하자. 이 expert의 점수는 5%다. 코드 자체가 짧아도 코드를 주로 쓰는 expert가 상위권에 들 기회를 주는 방식이다. Qwen과 MiniMax의 마지막 layer에는 prefill token이 거의 들어오지 않아 나머지 두 단계에 절반씩 배정했다. [Eq. 1](https://arxiv.org/pdf/2612.51082v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.51082v1#page=9)

DeepSeek의 각 layer에서 점수가 높은 128개만 남기고 나머지 256개의 가중치를 checkpoint에서 지운다. 단계와 과제에 같은 가중치를 주고 세면 남긴 128개가 원래 선택의 85.8%를 차지한다. 다음 실행에서는 router가 여섯 개를 모두 이 128개 안에서 골라야 한다. Expert 가중치만 따지면 132.2 GB에서 44.1 GB로 줄어든다. 여기에 나머지 가중치까지 더해 반올림한 값이 140 GB와 51 GB다. 저자들은 시스템 RAM에 둔 DeepSeek의 memory table을 이 수치에서 제외했다. [Eq. 2와 §3.1](https://arxiv.org/pdf/2612.51082v1#page=4) · [Tables 9–10](https://arxiv.org/pdf/2612.51082v1#page=10)

### 과제 성공은 누가 판정하나?

두 모델에 공통으로 쓸 harness를 만들 때 저자들은 PyRUA-Lean이 15개 과제에서 알려 주던 완료 조건을 일괄적으로 같은 안내 문구로 바꿨다. 도구 호출과 결과는 대화 이력에 남기고 매번 남은 답변 횟수를 알려 준다. 코드를 실행하는 독립 프로세스에 문제가 생기면 재시작하고, token 한도에 걸려 중간에 잘린 답변은 실행하지 않는다. 보통은 모델이 완료를 선언하거나 실행 한도에 도달하면 시도가 끝난다. 두 시뮬레이터에서 채점은 따로 한다. 예산 안에서 단 한 step이라도 공식 판정 함수가 목표 상태를 확인하면 성공으로 센다. 따라서 모델의 완료 선언과 시뮬레이션 안에서 물체가 실제로 목표 상태에 도달했는지를 구분할 수 있다. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.51082v1#page=4)

## 검증 결과

### 새 장면만 보면 몇 번 덜 성공했나?

핵심 비교에서는 로컬 1-bit checkpoint에서 출발해 harness, 과제, seed를 맞췄다. 모델마다 한 episode에 요청 100회, Python 호출 200회, motion 호출 240회, 최대 5시간을 허용하고 답변 하나의 길이는 16,384 token으로 제한했다. 공식 API로도 RoboTwin 500회 중 266회 성공했지만 이 API는 원래 정밀도의 가중치를 쓴다. 이 결과를 baseline으로 삼으면 pruning과 함께 quantization 조건도 달라진다. [Tables 6–7](https://arxiv.org/pdf/2612.51082v1#page=9) · [Appendix C](https://arxiv.org/pdf/2612.51082v1#page=11)

| 평가 조건 | expert 384개 | expert 128개 | 근거 |
| --- | ---: | ---: | --- |
| RoboTwin 양팔 시뮬레이션 전체, 50개 과제 × 10개 seed | 288/500 | 280/500 | [Table 11](https://arxiv.org/pdf/2612.51082v1#page=11) |
| 같은 과제에서 expert 선정에 쓰지 않은 seed 4–10 | 200/350 | 190/350 | [Table 11, 필자가 seed별 합산](https://arxiv.org/pdf/2612.51082v1#page=11) |
| LIBERO-Pro 시뮬레이션, 위치 변경 40개 과제 × 5회 | 133/200 | 125/200 | [Table 12](https://arxiv.org/pdf/2612.51082v1#page=11) |
| LIBERO-Pro 시뮬레이션, 목표 변경 40개 과제 × 5회 | 108/200 | 109/200 | [Table 12](https://arxiv.org/pdf/2612.51082v1#page=11) |
| 실물 UR7e, 3개 과제 × 10회 | 20/30 | 20/30 | [Table 5](https://arxiv.org/pdf/2612.51082v1#page=6) |

새 장면 350개에서 작은 모델은 원래 모델보다 열 번 덜 성공했다. Expert 선정에 쓴 150개 장면에서는 두 번 더 성공해 전체로 보면 여덟 번 줄었다. 전체 success rate 차이는 1.6%p다. 새 장면만 보면 57.1%와 54.3%이고 과제 자체는 이미 선정에 쓴 50개 그대로다. LIBERO-Pro에서는 RoboTwin에서 고른 expert를 그대로 썼다. 위치가 바뀌자 여덟 번 덜 성공했고, 목표가 바뀌자 한 번 더 성공해 총 일곱 번 차이가 났다. 이때 저자들은 원래 모델로 실행하다 중단한 한 건을 처음부터 다시 시도해 성공으로 집계했다. 이를 실패로 세면 원래 모델의 성공은 400회 중 241회에서 240회로 바뀐다. [§3.2](https://arxiv.org/pdf/2612.51082v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.51082v1#page=11)

선정에 필요한 실행량도 줄여 봤다. Seed 6에서 과제 25개를 한 번씩만 실행해 골라도 150회로 고른 expert와 97.6%가 겹쳤다. 같은 seed에서 과제 50개를 전부 쓰면 98.1%가 겹쳤다. 두 방식으로 고른 모델을 같은 500회에서 평가한 success rate는 각각 55.0%, 57.2%였다. 어느 쪽으로 가중치를 골라도 그때 쓴 seed가 평가에 들어간다. [Table 2](https://arxiv.org/pdf/2612.51082v1#page=5)

### 최소한 128개가 필요하다고 말할 수 있을까?

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

RoboTwin 500회에서 192개를 남긴 DeepSeek의 success rate는 58.4%였다. 128개에서는 56.0%, 96개에서는 45.2%, 64개에서는 11.0%로 내려갔다. 저자들은 expert를 96개와 64개로 줄인 실험에서 답변당 한도도 16,384 token에서 4,096 token으로 낮췄다. 한도에서 잘려 버린 프로그램은 팔을 움직일 수 없다. 따라서 128개 아래의 하락 폭에는 선택지가 줄어든 영향과 프로그램을 완성할 여지가 줄어든 영향이 함께 들어갈 수 있다. 실제로 몇 번 답변이 잘렸는지는 보고하지 않았다. [§2.1](https://arxiv.org/pdf/2612.51082v1#page=3) · [Table 7과 Appendix B](https://arxiv.org/pdf/2612.51082v1#page=9) · [Table 9](https://arxiv.org/pdf/2612.51082v1#page=10)

다른 모델에 적용할 때 기존 선택의 몇 퍼센트를 보존했는지만으로는 손실을 가늠하기 어렵다. Qwen은 512개 중 171개를, MiniMax는 128개 중 64개를 남겼다. 양쪽 다 원래 선택의 79.1%를 담당하던 expert가 남았다. 각각 500회에서 Qwen은 41.2%에서 30.0%로, MiniMax는 36.0%에서 33.6%로 내려갔다. MiniMax와 GLM에서 약 3분의 1만 남긴 실험은 각각 51회, 141회 만에 조기 종료했다. 저자들은 여섯 모델 모두에서 약 절반 이하를 남기고도 RoboTwin에서 하락 폭이 3.8%p 이내인 설정을 하나씩 찾았다. [Table 1](https://arxiv.org/pdf/2612.51082v1#page=5) · [Table 10](https://arxiv.org/pdf/2612.51082v1#page=10)

### 51 GB짜리 모델을 어떻게 32 GB GPU에서 돌렸나?

RTX 5090에서는 layer마다 남긴 128개 중 58개를 먼저 GPU에 올린다. RAM에만 있는 expert를 호출하면 최근에 덜 쓴 expert를 빼고 그 자리에 복사한다. 배치를 고정하면 token 하나를 처리하는 동안 전체 240번의 선택 중 58번은 RAM에 있는 expert를 찾게 된다. 교체를 허용하자 복사가 필요한 횟수가 22번으로 줄었다. 앞의 58개는 한 layer에서 GPU에 둘 수 있는 개수이고 뒤의 58번은 전체 layer를 거치며 RAM 쪽을 선택한 횟수다. [§2.4](https://arxiv.org/pdf/2612.51082v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.51082v1#page=6)

96 GB RTX PRO 6000에서도 원래 모델의 일부는 CPU가 계산해야 한다. 저자들은 40개 layer 중 24개를 GPU에 올리는 방식과 모든 layer에서 자주 쓰는 expert 247개씩을 GPU에 올리는 방식을 비교했다. Pruning 뒤에는 PRO 6000에 layer당 128개씩 모두 올릴 수 있다.

| 측정 항목 | PRO 6000, 24개 layer | PRO 6000, 상위 247개 | PRO 6000, 128개 전부 | RTX 5090, 58개 cache |
| --- | ---: | ---: | ---: | ---: |
| Offline replay의 decode 속도(token/s) | 24.2 | 60.5 | 86.9 | 59.9 |
| RoboTwin 컵 과제 평균 소요 시간(초) | 662 | 326 | 181 | 274 |

연구진은 세 episode에서 모은 동일 요청 64개를 한 차례 재생해 출력 token 30,531개를 생성하는 속도를 쟀다. Episode 시간은 별도로 `place_empty_cup` 한 과제만 다섯 번 실행해 평균을 구했다. 논문의 3.7배 속도 향상은 layer 단위로 나눠 둔 첫 조건의 662초와 181초를 비교한 값이다. 같은 워크스테이션 GPU에서 원래 모델의 expert 배치만 바꿔도 시간이 326초로 줄어든다. 5090에서는 prefill batch도 64 token에서 512 token으로 늘렸다. 초당 59.9 token을 생성한다는 측정값만으로는 팔이 특정 동작을 시작할 때까지 얼마나 기다렸는지 알기 어렵다. [§3.4와 Table 4](https://arxiv.org/pdf/2612.51082v1#page=6)

RoboTwin 500회 중 10만 token 넘게 생성한 episode는 원래 모델에서 69회, 줄인 모델에서 33회였다. 저자들은 원인을 밝히지 못했고 expert를 지우면서 신중함이 줄었을 가능성도 검증하지 않았다. 고리를 든 채로 오래 재측정한 실물 사례를 보면 token 소비가 유난히 많은 episode 수만으로 확인 과정의 적절성을 평가하기 어려운 이유를 알 수 있다. [§3.5](https://arxiv.org/pdf/2612.51082v1#page=6) · [§5](https://arxiv.org/pdf/2612.51082v1#page=7)

## 추가 분석

로컬에서 로봇을 조작하는 agent를 설계한다면 선택 빈도에 따른 순위를 한 번 구해 두고 모델에 남길 expert와 GPU에 미리 올릴 expert를 따로 결정할 수 있다.

**한계(필자의 판단).** Layer마다 96개만 남겨야 하는 환경에서는 원래 답변 길이를 허용한 상태의 비교가 아직 빠져 있다. [Appendix B](https://arxiv.org/pdf/2612.51082v1#page=9)

**확인 제안.** 선정에 쓰지 않은 같은 장면에서 expert를 96개와 128개 남긴 모델 각각에 두 답변 한도를 적용하고, 실행을 건너뛴 답변 수와 실제 motion 호출 수, 과제 성공 여부를 시도마다 함께 기록한다.

### 관련 논문

- [The Harness에서 DeepSeek이 첫 동작 전에 학습된 policy에 과제를 넘기는 조건](/paper/p/2612.39739/)
- [PyRUA-Coder가 이전 행동의 이유를 다음 Python 실행 차례까지 남기도록 학습하는 방법](/paper/p/2612.17172/)
- [RUAcc-3D가 모델 요청 기록으로 성공 한 건당 예상 칩 시간을 계산하는 방법](/paper/p/2612.11103/)
