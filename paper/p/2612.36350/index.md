---
layout: paper-brief
nav_exclude: true
section: paper
title: "Same Rankings, Different Learning Outcomes: Evaluating Visual Rewards for Robot Learning"
description: "On LIBERO-Object, raising RoboMeter scores to the fourth power kept the same rankings and raised average success over training by 11.62 percentage points."
paper_id: "arxiv:2612.36350"
permalink: /paper/p/2612.36350/
comment_id: paper-2612.36350
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Junnan Nie", "Linbo Zhai", "Zitian Fan", "Yixue Zhang", "Chenghao Liu", "Junyi Lao", "Yuchen Xue", "Xiaoyang Lu", "Songfang Huang"]
affiliations: ["Peking University"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36350v1
aliases: ["Visual reward shaping", "RoboMeter", "Robo-Dopamine", "Event2Reward", "RynnValue"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36350v1
summary: "Two visual rewards can rank every frame the same way and still teach a robot at different rates. On ten LIBERO-Object tasks, taking the fourth power of a frozen RoboMeter score raised average success over training from 33.62% to 45.24% with the same number of learner updates."
summary_ko: "같은 영상의 모든 frame에 똑같은 순위를 매긴 두 visual reward로도 로봇이 배우는 속도는 달라졌다. LIBERO-Object 10개 과제에서 learner update 횟수를 맞추고 고정된 RoboMeter의 점수를 네제곱하자 학습 기간에 걸쳐 평가한 평균 success rate가 33.62%에서 45.24%로 올랐다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.audit, audittarget.metric-audit, issue.metric-validity]
featured_tags: [role.reward-model, audittarget.metric-audit, learning.online-rl, bench.libero, evalenv.real-robot]
conditions:
  - label: "LIBERO-Object · RoboMeter and Robo-Dopamine progress powers on 100 successful π0 rollouts"
    source: "§4.2, Fig. 2, Table 3, Appendices A.1 and C.2–C.4"
    tags: [evalenv.offline-replay, bench.libero, modelname.pi0, role.reward-model, methodrole.frozen-tool, modality.language, protocol.offline-evaluation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, probe.controlled-ablation, statistics.confidence-interval, evalcoverage.multi-task-evaluation]
    sensors:
      - [modality.rgb, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "LIBERO-Object · ketchup drops with and without a second grasp"
    source: "§4.4, Fig. 4 and Appendix A.1"
    tags: [evalenv.offline-replay, bench.libero, task.pick-and-place, task.regrasping, role.reward-model, protocol.qualitative-demo, probe.error-analysis, auditoutcome.failure-mode, modality.language, datasource.simulation-data, dataunit.video-clip]
    sensors:
      - [modality.rgb, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "LIBERO · sparse environment reward and residual SAC on frozen π0.5 across 30 tasks"
    source: "§§3.1–3.3, Table 1, Appendix B.1 and Table 9"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, adapt.frozen-backbone, execution.action-chunking, learning.online-rl, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation, repro.seeds]
  - label: "LIBERO · frozen RoboMeter, Robo-Dopamine and RynnValue shaping in residual SAC"
    source: "§4.1, Tables 1 and 7–9, Appendices A.1–A.5 and B.1"
    tags: [evalenv.simulation, bench.libero, role.reward-model, family.vla, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, modality.language, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, stage.training-only]
  - label: "LIBERO-Object · power, reference magnitude, translation, weight and fixed-update controls"
    source: "§4.2, Tables 3, 16–21 and 23–28, Appendices C.3–C.6, C.8–C.9"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, role.reward-model, family.vla, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.controlled-ablation, auditoutcome.sensitivity, auditoutcome.ranking-reversal, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, repro.seeds]
  - label: "LIBERO-Object · selection by correlation or endpoint ranking on the same 294 trajectories"
    source: "§4.3, Appendix D.1 and Tables 32–36"
    tags: [evalenv.offline-replay, bench.libero, role.reward-model, modality.language, protocol.offline-evaluation, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.policy-rollouts, annotation.success-label, dataunit.trajectory, probe.re-evaluation, dataquality.downstream-utility, evalcoverage.multi-task-evaluation]
    sensors:
      - [modality.rgb, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "LIBERO-Object · downstream evaluation of four reward choices against uniform selection"
    source: "§4.3, Table 4, Appendix D.1 and Tables 33–35"
    tags: [evalenv.simulation, bench.libero, task.pick-and-place, modelname.pi0-5, family.vla, role.reward-model, adapt.frozen-backbone, learning.online-rl, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.confidence-interval, statistics.multiple-seeds, statistics.paired-trials, auditoutcome.negative-result]
  - label: "RoboTwin 2.0 ALOHA · OpenVLA-OFT PPO with sparse rewards"
    source: "§4.1, Table 2, Appendix B.2.1 and Tables 10–11"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, family.vla, modelname.openvla, trainstage.fine-tuning, adapt.lora, learning.online-rl, modality.proprioception, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials, evalcoverage.multi-task-evaluation]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 ALOHA · Robo-Dopamine adapted on one demonstration per task then frozen for PPO"
    source: "§4.1, Table 2, Appendix B.2.1, Fig. 9 and Tables 10–11"
    tags: [evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, role.reward-model, family.vla, modelname.openvla, trainstage.fine-tuning, adapt.lora, transfer.few-shot-adaptation, learning.online-rl, modality.proprioception, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, repro.per-trial-results]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Franka · offline progress and trajectory quality on successful, suboptimal and failed recordings"
    source: "§4.5 and Table 5"
    tags: [evalenv.offline-replay, datasource.real-world-data, role.reward-model, dataunit.trajectory, task.button-pressing, task.pick-and-place, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, scenario.tabletop]
  - label: "Real Franka · sparse reward with DSRL steering frozen StarVLA-GR00T"
    source: "§4.5, Fig. 5 and Tables 5 and 14"
    tags: [methodrole.baseline, evalenv.real-robot, family.vla, modelname.gr00t, adapt.frozen-backbone, learning.online-rl, task.button-pressing, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.training-time, statistics.standard-deviation]
  - label: "Real Franka · RoboMeter or Robo-Dopamine shaping on bowls, buttons and vegetables"
    source: "§4.5, Fig. 5 and Tables 5 and 14"
    tags: [evalenv.real-robot, family.vla, modelname.gr00t, role.reward-model, adapt.frozen-backbone, learning.online-rl, task.button-pressing, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.training-time, statistics.standard-deviation, auditoutcome.ranking-reversal]
  - label: "Public RoboMeter evaluator · fixed responses without images, indexed versus last-element scoring"
    source: "Appendix E and Table 54"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, audittarget.evaluator-audit, issue.shortcut-learning, probe.controlled-ablation, auditoutcome.spurious-correlation]
figures:
  - image: /paper/p/2612.36350/images/fig-4-ketchup.png
    alt:
      en: "Two simulated ketchup drops and three progress traces. Only the left run recovers the bottle."
      ko: "케첩병을 놓친 두 simulation에서 세 모델의 progress가 변하는 모습. 왼쪽에서만 병을 다시 잡는다."
    caption:
      en: "Find each red band first. On the left, the green band comes after the drop and marks a second grasp. On the right, it marks the first lift. Compare the blue trace at the drop with its value at the end."
      ko: "빨간 띠가 병을 놓친 구간이다. 왼쪽 초록 띠는 그 뒤의 re-grasp, 오른쪽 초록 띠는 놓치기 전 첫 lift를 나타낸다. 파란 곡선이 병을 놓칠 때와 마지막에 어떻게 다른지 살펴보자."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.36350v1#page=7
  - image: /paper/p/2612.36350/images/fig-2-reward-transforms.png
    alt:
      en: "Training success and metric rankings for different powers of the RoboMeter and Robo-Dopamine scores."
      ko: "RoboMeter와 Robo-Dopamine 점수의 지수를 바꿨을 때 training success와 각 metric의 순위."
    caption:
      en: "In panels c and d the red line for q⁴ moves from a tie on the two rank metrics to last on Pearson and first on NAUC. Panels a and b plot training episodes. Separate checkpoint evaluations supply NAUC."
      ko: "c와 d에서 빨간 q⁴는 두 순위 지표에서 동률이다가 Pearson에서는 최하위, NAUC에서는 1위가 된다. a와 b는 training episode의 성공률이고 NAUC는 별도의 checkpoint 평가로 구한다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.36350v1#page=5
  - image: /paper/p/2612.36350/images/fig-5-franka.jpg
    alt:
      en: "A Franka arm stacks bowls, presses three buttons and moves vegetables onto a plate."
      ko: "실물 Franka가 그릇을 쌓고 버튼 세 개를 누르고 채소를 접시에 옮기는 모습."
    caption:
      en: "Read each row from left to right. Compare the top and middle rows with the success counts below. Robo-Dopamine leads on bowls and RoboMeter leads on buttons."
      ko: "각 행을 왼쪽부터 읽고 위 두 행의 동작을 아래 성공 횟수와 비교해 보자. 그릇 쌓기와 버튼 누르기에서 최종 success rate가 높은 reward model이 서로 바뀐다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.36350v1#page=8
---

## At a Glance

- **Problem.** A model can tell which robot finished a task and still give little warning when the gripper drops the object.
- **Contribution.** The authors score recorded executions, then measure how well policies learn from each visual reward under a fixed interaction budget.
- **Novelty.** Raising a progress score to a positive power keeps every rank and tie intact while changing the feedback from one action chunk to the next.
- **Evidence.** With learner updates matched on ten LIBERO-Object tasks, RoboMeter’s fourth power gained 11.62 percentage points in average evaluation success over training. Its temporal rank correlation stayed at 0.9722.
- **Limitation.** The result depends on how the learner uses progress. The study tests potential-based reward shaping, leaving uses such as filtering demonstrations open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Did the score fall when the bottle did?

At 6 seconds the simulated gripper has lifted a ketchup bottle. At 7 seconds the bottle is back on the table. The goal in this LIBERO-Object task is to put it in the basket. How much progress should the robot get for the lift once the bottle has slipped away? The answer matters if a policy will learn from the change in that score. [§4.4 and Fig. 4](https://arxiv.org/pdf/2612.36350v1#page=7)

All three scorers receive the instruction. RoboMeter reads up to eight main-camera frames from the history so far, always keeping the first and current observations. Robo-Dopamine combines fixed reference and goal images with the starting and current views, using multiple views in LIBERO. Event2Reward reads the starting view, a separate goal image and five consecutive frames. It averages over 101 possible progress values using their predicted probabilities. Each model returns a score q between zero and one. [Appendix A.1](https://arxiv.org/pdf/2612.36350v1#page=12)

In the successful recording, Robo-Dopamine and Event2Reward dip after the drop and climb as the gripper takes hold again at 9.5–11.5 seconds. RoboMeter barely reacts to the drop. In the other recording the gripper lifts at 4–6 seconds, loses the bottle at 10.5–11.5 seconds and never recovers. Robo-Dopamine climbs to nearly one. Event2Reward stays below its earlier peak. RoboMeter fluctuates and finishes low. [Fig. 4](https://arxiv.org/pdf/2612.36350v1#page=7)

Comparing only the last score of each recording puts the successful attempt ahead for RoboMeter. In LIBERO the authors compare every success with every failure on the same task. Each correctly ordered pair contributes +1, a reversal contributes −1 and a tie contributes zero. The mean is their endpoint ranking statistic, Kendall’s τa. The ketchup pair earns RoboMeter full credit even though its score barely registered the first loss. These two traces illustrate what the metric overlooks. They cannot establish which reward teaches a better grasp. [Eq. 4](https://arxiv.org/pdf/2612.36350v1#page=3) · [§4.4](https://arxiv.org/pdf/2612.36350v1#page=6)

### What does the learner receive at the next observation?

In LIBERO-Object a frozen π0.5 proposes actions. Soft Actor-Critic (SAC) trains a residual policy to correct them. The robot normally executes five steps before the next reward query, up to 280 steps per episode. The **potential** Φ assigns a number to the observation history at a query. Use q itself or a transformed score such as q⁴. For k executed steps, the learner takes the discounted environment reward for the chunk and adds the following term at weight one. [Eq. 8](https://arxiv.org/pdf/2612.36350v1#page=12) · [Appendix B.1](https://arxiv.org/pdf/2612.36350v1#page=14)

**Shaping term = 0.998ᵏ × b × Φ(next) − Φ(current)**

Consider the paper’s illustrative transition from q = 0 to 0.5, with another chunk still to come. Here b equals one. After five steps, the extra reward is about 0.495 with q and 0.062 with q⁴. The latter gives one eighth as much credit for exactly the same rise in rank. These are calculated examples. Figure 4 shows the recorded bottle scores separately. [Proposition 2](https://arxiv.org/pdf/2612.36350v1#page=21)

At termination or the time limit, b becomes zero. The last chunk still subtracts the potential at its start. The offline comparison keeps the observed endpoint score. This distinction explains how a recording can have a high final score while its last shaping term is negative. The environment still awards its own reward. [Appendix A.2](https://arxiv.org/pdf/2612.36350v1#page=12)

Across a complete discounted episode, each intermediate potential appears once with each sign and cancels. Only the negative starting potential remains. If the initial context distribution is independent of the policy, this offset preserves the ordering of expected returns. An exact value function would absorb it. A critic still learning from finite data may take different steps toward that solution. The authors therefore train the policies to find out whether the different signals matter. [Eqs. 9–13](https://arxiv.org/pdf/2612.36350v1#page=13)

### How can two rewards tie offline?

For the power comparison the authors sampled 100 successful π0 recordings across ten Object tasks, querying every five frames and including both ends. They computed each model’s 2,951 predictions once. Taking the square root, square or fourth power preserved the order and ties of all 43,021 pairs of queries within recordings. **Value-Order Correlation (VOC)** is the Spearman correlation of score ranks with time ranks in a successful recording. It must stay fixed. Temporal Pearson correlation uses the actual values and can change. The authors checked endpoint ranking separately on 120 attempts. Only two of the four tasks there had both successes and failures. [Appendices C.2–C.4](https://arxiv.org/pdf/2612.36350v1#page=23) · [Table 22](https://arxiv.org/pdf/2612.36350v1#page=28)

One useful control removes the video entirely. At every query a dummy scorer returns the same eight numbers, evenly spaced from zero to one. The public RoboMeter evaluator can pick successive slots as it steps through five queries. This alone yields mean Pearson 0.9525 across 30 successful recordings. Always taking the last slot gives five ones and an undefined correlation, which the evaluator records as zero. [Appendix E.2](https://arxiv.org/pdf/2612.36350v1#page=41) · [Table 54](https://arxiv.org/pdf/2612.36350v1#page=44)

## Findings

### What changes when the update count is fixed?

Each run gets 300,000 environment steps. A separate evaluation starts at step zero and repeats every 10,000 steps, with 50 episodes per checkpoint. The authors join the 31 success rates by straight lines and divide the area under the curve by the training budget. This **normalized area under the curve (NAUC)** expresses average evaluation success over training as a percentage. A policy that learns early can score higher even if another catches up by the last evaluation. The authors average five seeds per task and weight tasks equally. [Appendices A.4–A.5](https://arxiv.org/pdf/2612.36350v1#page=14)

{% assign powers = page.figures[1] %}{% include paper-figure.html figure=powers lang="en" %}

In the original ten-task comparison, changing RoboMeter from q to q⁴ lowered Pearson from 0.9601 to 0.8912 and raised NAUC from 35.73% to 46.64%. Final success rose from 69.68% to 79.48%. Two issues complicate that comparison. The q runs came from an earlier experiment, and asynchronous learning permits different numbers of updates in the same interaction budget. [Table 3](https://arxiv.org/pdf/2612.36350v1#page=5) · [Appendix C.4](https://arxiv.org/pdf/2612.36350v1#page=24)

The authors repeated both models and both powers together in 200 runs. They saved each checkpoint after exactly one outer iteration per five nominal steps, ending at 60,000 iterations. Each iteration updated the critic five times, the actor once and the temperature once. Sampling remained asynchronous, so actors could run ahead of the nominal step count. Read the table from q to q⁴. The authors resampled paired seeds within the ten fixed tasks to obtain descriptive 95% bootstrap intervals for each difference. [Appendix C.6](https://arxiv.org/pdf/2612.36350v1#page=26) · [Table 19](https://arxiv.org/pdf/2612.36350v1#page=27) · [Tables 20–21](https://arxiv.org/pdf/2612.36350v1#page=28)

| LIBERO-Object simulation | NAUC (%) | Difference (points) | Final success (%) | Difference (points) |
| --- | ---: | ---: | ---: | ---: |
| RoboMeter | 33.62 → 45.24 | +11.62 [7.09, 16.00] | 71.28 → 78.44 | +7.16 [−0.52, 14.76] |
| Robo-Dopamine | 38.13 → 42.94 | +4.81 [−0.31, 10.13] | 70.20 → 79.36 | +9.16 [1.64, 16.84] |

RoboMeter gained NAUC on all ten task means and in 36 of 50 paired runs. On the chocolate pudding task, both RoboMeter policies finished at 81.20% success, yet NAUC rose from 28.50% to 45.45%. The interval for the difference spans zero for RoboMeter’s final success and for Robo-Dopamine’s NAUC. Robo-Dopamine originally gained 12.93 NAUC points. The seeds and execution conditions also changed between experiments, so the smaller gain cannot be attributed solely to update counts. [Table 6](https://arxiv.org/pdf/2612.36350v1#page=15) · [Appendix C.6](https://arxiv.org/pdf/2612.36350v1#page=26) · [Table 21, Object 8](https://arxiv.org/pdf/2612.36350v1#page=28)

Could overall reward magnitude explain the gap? In a separate comparison, the authors matched the root mean square of shaping terms to that of q using 80 reference episodes per task. They fixed the scale before training. RoboMeter’s q⁴ advantage over √q was 13.73 NAUC points before calibration and 13.87 after it. Matching on those recordings still allows different magnitudes on states visited by each policy. [Eq. 25](https://arxiv.org/pdf/2612.36350v1#page=23) · [Appendix C.4 and Table 16](https://arxiv.org/pdf/2612.36350v1#page=24)

### Which model would the offline scores select?

Return to the chocolate pudding. A separate experiment asks which reward to use before training. It compares the three ketchup scorers and RynnValue, which reads four frames and predicts seconds remaining. Its potential is the negative time estimate with weight 0.1. The others use progress with weight one. The shared offline pool contains 127 demonstrations for temporal correlation and 167 attempts for endpoint ranking, including 67 failures. [Appendix A.1](https://arxiv.org/pdf/2612.36350v1#page=12) · [Appendix D.1](https://arxiv.org/pdf/2612.36350v1#page=35)

Both temporal measures chose Robo-Dopamine for the pudding, yielding 22.41% NAUC. Endpoint ranking chose RoboMeter at 33.65%. Environment rewards alone, called Sparse, reached 48.37%. RynnValue reached 49.16%. These are the original selection runs, which explains why the RoboMeter number differs from the matched-update experiment. [Tables 33–34](https://arxiv.org/pdf/2612.36350v1#page=36)

Across ten tasks, the authors compared each rule with the expected result of choosing uniformly among the four models. They averaged those four measured outcomes within each task and seed, keeping Sparse outside the choice. VOC and Pearson agreed on all ten choices, selecting Robo-Dopamine nine times and Event2Reward once. Their mean NAUC was 40.87%, against 42.69% for endpoint ranking and 42.17% for uniform choice. Both differences from uniform had intervals spanning zero for NAUC and final success. That leaves the benefit of selection uncertain. [Table 4](https://arxiv.org/pdf/2612.36350v1#page=6) · [Table 35](https://arxiv.org/pdf/2612.36350v1#page=37)

The 30-task comparison adds LIBERO-Spatial and Goal. Robo-Dopamine’s VOC reached at least 0.98 on 26 tasks. Its mean NAUC beat Sparse on 15 of those and fell below it on 11. On the stove task, final success fell from 95.6% with Sparse to 29.2% with Robo-Dopamine. [§4.1](https://arxiv.org/pdf/2612.36350v1#page=4) · [Table 9, Goal 7](https://arxiv.org/pdf/2612.36350v1#page=16)

### What happens with another learner or a physical arm?

In RoboTwin 2.0 simulation, a bimanual ALOHA policy takes one RGB view and proprioception and produces 25 steps of 14-dimensional actions. The authors fine-tuned OpenVLA-OFT with PPO. They adapted Robo-Dopamine on one demonstration per task and froze it. Across ten tasks with three paired runs each and 128 evaluation episodes per run at iteration 500, mean success was 40.44% with Sparse and 40.42% with shaping. On Stack Blocks Two, shaping led by 15.36 points at iteration 100 and trailed by 2.86 at the end. [Appendix B.2](https://arxiv.org/pdf/2612.36350v1#page=15) · [Table 11](https://arxiv.org/pdf/2612.36350v1#page=19)

{% assign franka = page.figures[2] %}{% include paper-figure.html figure=franka lang="en" %}

On a physical Franka, each task started from a common StarVLA-GR00T checkpoint trained on 50 trajectories. DSRL learned to steer the frozen policy’s latent noise. The one-hour budget included interaction, resets and visual reward computation during resets. Each entry below gives successes out of 40 autonomous episodes in each of three independent runs, followed by the mean. The authors specify neither the Franka variant nor camera placement. [§4.5](https://arxiv.org/pdf/2612.36350v1#page=7) · [Table 14](https://arxiv.org/pdf/2612.36350v1#page=21)

| Real Franka | Sparse | Robo-Dopamine | RoboMeter |
| --- | --- | --- | --- |
| Stack Bowls | 25, 18, 22 · 54.2% | 34, 27, 32 · 77.5% | 26, 25, 27 · 65.0% |
| Press Buttons | 14, 19, 17 · 41.7% | 22, 19, 22 · 52.5% | 21, 27, 24 · 60.0% |
| Plate Vegetables | 15, 22, 19 · 46.7% | 25, 21, 26 · 60.0% | 26, 32, 29 · 72.5% |

Both rewards beat Sparse on all three task means. On buttons, Robo-Dopamine had the higher VOC on ten successful trajectories, 0.98 against 0.96, yet fewer successes. For bowls, Kendall’s τb favored RoboMeter 0.82 to 0.61 across ten successful, ten suboptimal and ten failed trajectories. Robo-Dopamine won on mean success. These hardware comparisons vary the model, leaving the effect of q⁴ on a real robot open. [Table 5](https://arxiv.org/pdf/2612.36350v1#page=8)

## Further Analysis

I would keep the bottle drop and recovery as separate events when evaluating a progress model. They let us inspect the reward a learner receives on either side of a mistake.

**Limitation (authors).** Tuning the shaping weight can change model comparisons, and the link between these metrics and advantage weighting remains open. [§5](https://arxiv.org/pdf/2612.36350v1#page=8)

**Proposed check.** With the learner schedule fixed, compare q and q⁴ on held-out layouts and record the reward around each drop alongside the fraction of drops followed by a successful re-grasp.

### Related Papers

- [How the LIBERO near-miss study tests whether a judge can distinguish butter inside a basket from butter on the rim](/paper/p/2612.30279/)
- [How TouchMeter tests progress scores against a clock and uses them to steer a frozen policy](/paper/p/2612.17163/)
- [How APE turns a change in progress into a weight for imitating an action chunk](/paper/p/2612.13848/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 어느 로봇이 과제를 끝냈는지 맞히는 모델도 gripper가 물체를 놓친 순간에는 점수를 거의 내리지 않을 수 있다.
- **기여.** 저자들은 녹화 영상에 점수를 매긴 뒤, 같은 횟수만큼 환경과 상호작용할 때 각 visual reward로 policy가 얼마나 잘 학습하는지 측정했다.
- **Novelty.** Progress에 양의 지수를 적용하면 모든 순위와 동률을 보존하면서 연속한 두 action chunk 사이의 피드백을 바꿀 수 있다.
- **검증.** LIBERO-Object 10개 과제에서 learner update 횟수를 맞췄을 때 RoboMeter 점수를 네제곱하면 학습 기간의 평균 평가 성공률이 11.62%p 올랐다. 시간과의 순위 상관은 0.9722로 같았다.
- **한계.** Progress를 학습에 쓰는 방식에 따라 결론이 달라질 수 있다. 여기서는 potential-based reward shaping을 검증했다. 시연을 선별할 때도 같은 결과가 나오는지는 열려 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 케첩병을 놓쳤을 때 점수도 내려갔을까?

영상이 시작되고 6초가 지났을 때 simulation의 gripper가 케첩병을 들어 올렸다. 7초가 되자 병이 다시 탁자 위에 놓여 있다. 이 LIBERO-Object 과제의 목표는 케첩병을 바구니에 넣는 것이다. 들어 올렸던 병을 놓쳤다면 방금 전까지 인정한 진척도를 얼마나 거둬들여야 할까? 두 시점의 점수 차이로 policy를 학습시킨다면 이 판단이 학습 신호를 결정한다. [§4.4와 Fig. 4](https://arxiv.org/pdf/2612.36350v1#page=7)

세 모델 모두 과제 지시문을 받는다. RoboMeter는 지금까지의 주 카메라 영상에서 첫 관측과 현재 관측을 꼭 포함해 최대 8개 frame을 읽는다. Robo-Dopamine은 고정된 과제 참조 이미지와 목표 이미지, 시작 시점과 현재의 관측을 함께 본다. LIBERO에서는 서로 다른 각도에서 촬영한 영상을 쓴다. Event2Reward는 시작 장면, 별도로 준비한 목표 이미지와 연속된 5개 frame을 읽고 101개 progress 값에 대한 확률분포에서 기댓값을 구한다. 세 모델이 내놓는 점수 q는 모두 0과 1 사이다. [Appendix A.1](https://arxiv.org/pdf/2612.36350v1#page=12)

성공 영상에서 Robo-Dopamine과 Event2Reward의 점수는 병을 놓치자 내려가고, 9.5~11.5초에 gripper가 병을 다시 잡으면서 올라간다. RoboMeter의 점수는 병을 놓칠 때 거의 변하지 않는다. 다른 영상에서는 4~6초에 병을 잡아 올렸다가 10.5~11.5초에 놓치고 끝내 다시 잡지 못한다. 그런데 Robo-Dopamine은 거의 1까지 올라간다. Event2Reward는 병을 놓치기 전보다 낮은 수준에 머문다. RoboMeter는 크게 오르내리다가 낮은 점수로 끝난다. [Fig. 4](https://arxiv.org/pdf/2612.36350v1#page=7)

두 영상에서 마지막 점수만 비교하면 RoboMeter는 성공한 시도에 더 높은 점수를 줬다. 저자들은 LIBERO의 같은 과제에서 성공한 시도와 실패한 시도로 만들 수 있는 모든 쌍을 비교한다. 성공 쪽이 높으면 +1, 실패 쪽이 높으면 −1, 동점이면 0을 준다. 그 평균이 마지막 점수로 실행 품질의 순위를 평가하는 Kendall의 τa다. RoboMeter는 첫 번째 영상에서 병을 놓친 순간을 거의 반영하지 않고도 이 한 쌍에서 만점을 받는다. 두 영상으로 확인할 수 있는 것은 지표가 놓치는 부분까지다. 어느 reward로 학습한 policy가 병을 더 잘 잡는지는 학습 실험이 필요하다. [식 4](https://arxiv.org/pdf/2612.36350v1#page=3) · [§4.4](https://arxiv.org/pdf/2612.36350v1#page=6)

### 다음 관측이 들어오면 learner는 어떤 값을 받을까?

LIBERO-Object에서 고정된 π0.5가 행동을 제안한다. Soft Actor-Critic(SAC)으로 학습하는 residual policy가 그 행동에 보정량을 더한다. 한 번에 이어서 실행하는 동작 묶음을 action chunk라 부른다. 보통 5 step을 실행하고 reward model에 새 관측을 주며 episode는 최대 280 step이다. **Potential** Φ는 각 관측 시점까지의 이력에 부여하는 값이다. Progress q를 그대로 쓰거나 q⁴처럼 바꿔 쓸 수 있다. 실제로 k step을 실행했다면 learner는 그동안 받은 환경 보상을 할인해 더한 뒤 가중치가 1일 때 다음 항을 추가한다. [식 8](https://arxiv.org/pdf/2612.36350v1#page=12) · [Appendix B.1](https://arxiv.org/pdf/2612.36350v1#page=14)

**Shaping 항 = 0.998ᵏ × b × Φ(다음 관측) − Φ(현재 관측)**

논문의 계산 예시처럼 q가 0에서 0.5로 오르고 다음 chunk가 남아 있다고 하자. 이때 b는 1이다. 5 step을 실행했다면 q를 그대로 쓸 때 추가 보상은 약 0.495다. 네제곱하면 0.5가 0.0625로 줄어 추가 보상은 약 0.062가 된다. 두 관측의 순서가 같은데도 받는 보상이 8분의 1이다. 이 숫자는 계산을 위한 예시다. 실제 케첩병 영상에서 관측한 값은 Fig. 4의 곡선에 있다. [Proposition 2](https://arxiv.org/pdf/2612.36350v1#page=21)

과제가 종료되거나 시간 제한에 걸리면 b를 0으로 바꾼다. 마지막 chunk에서도 시작할 때의 potential은 그대로 뺀다. Offline 순위 평가에서는 마지막으로 관측한 점수를 보존한다. 따라서 성공 영상의 마지막 점수가 높아도 마지막 chunk에 더하는 shaping 항은 음수가 될 수 있다. 환경이 주는 보상은 별도로 남는다. [Appendix A.2](https://arxiv.org/pdf/2612.36350v1#page=12)

Episode 전체에 걸쳐 같은 할인율로 합을 구하면 중간의 각 potential은 한 번씩 더하고 빼서 사라진다. 처음의 potential을 뺀 값만 남는다. 시작 조건의 분포가 policy와 무관하면 이 차이는 어느 policy의 기대 return이 높은지 바꾸지 않는다. 정확한 value function이라면 그만큼 보정할 수 있다. 한정된 데이터로 학습 중인 critic은 그 보정값을 아직 모를 수 있다. 그래서 저자들은 각 policy를 직접 학습시켜 피드백의 차이가 실제 성능으로 이어지는지 확인한다. [식 9–13](https://arxiv.org/pdf/2612.36350v1#page=13)

### 어떤 점수가 변환 전후에도 같을까?

지수를 바꾸는 실험에는 Object 10개 과제에서 π0가 성공한 영상 100개를 썼다. 양 끝을 포함해 5 frame마다 관측을 추출하고 모델별로 2,951개 지점의 점수를 한 번씩 계산했다. 같은 영상 안에서 만든 관측 쌍 43,021개는 제곱근, 제곱, 네제곱 중 어느 변환을 적용해도 순위와 동률이 모두 같았다. **Value-Order Correlation(VOC)**은 성공 영상 안에서 예측 점수의 순위와 시간 순위 사이의 Spearman 상관계수다. 따라서 변환 후에도 그대로다. 점수와 시간의 실제 값으로 선형 관계를 재는 Pearson 상관계수는 바뀔 수 있다. 마지막 점수의 순위는 별도의 시도 120개에서 검사했다. 그중 성공과 실패가 모두 있어 τa를 구할 수 있는 과제는 4개 중 2개였다. [Appendix C.2–C.4](https://arxiv.org/pdf/2612.36350v1#page=23) · [Table 22](https://arxiv.org/pdf/2612.36350v1#page=28)

영상 없이도 높은 상관이 나올까? 저자들은 매번 0부터 1까지 같은 간격으로 늘어선 숫자 8개를 그대로 반환했다. 공개 RoboMeter 평가기가 다섯 번의 질의에서 차례로 다른 위치의 숫자를 꺼내면 이것만으로 성공 영상 30개의 평균 Pearson이 0.9525가 됐다. 매번 마지막 값만 꺼내면 1이 다섯 번 나와 상관계수가 정의되지 않는다. 평가기는 이때 0을 기록했다. [Appendix E.2](https://arxiv.org/pdf/2612.36350v1#page=41) · [Table 54](https://arxiv.org/pdf/2612.36350v1#page=44)

## 검증 결과

### Learner update 횟수를 맞추면 무엇이 달라질까?

한 번의 학습에 환경과 상호작용할 기회는 30만 step이다. 0 step부터 1만 step 간격으로 checkpoint를 저장하고 각각 별도 50개 episode를 실행해 success rate를 구한다. 31개 평가 지점을 직선으로 이은 뒤 곡선 아래 면적을 전체 학습 step 수로 나누고 백분율로 나타낸 값이 **normalized area under the curve(NAUC)**다. 마지막 평가에서 두 policy의 성공률이 같더라도 더 일찍 과제에 익숙해진 쪽은 NAUC가 높을 수 있다. 과제별로 seed 5개의 평균을 구하고 모든 과제에 같은 가중치를 준다. [Appendix A.4–A.5](https://arxiv.org/pdf/2612.36350v1#page=14)

{% assign powers = page.figures[1] %}{% include paper-figure.html figure=powers lang="ko" %}

처음 10개 과제를 비교했을 때 RoboMeter의 q를 q⁴로 바꾸면 Pearson은 0.9601에서 0.8912로 내려갔고 NAUC는 35.73%에서 46.64%로 올랐다. 최종 success rate도 69.68%에서 79.48%로 올랐다. 이 결과를 해석할 때 살펴볼 조건이 두 가지다. q의 수치는 먼저 끝낸 실험에서 가져왔다. 또 비동기 학습에서는 환경과 상호작용한 횟수가 같아도 그동안 learner가 update를 마친 횟수는 달라진다. [Table 3](https://arxiv.org/pdf/2612.36350v1#page=5) · [Appendix C.4](https://arxiv.org/pdf/2612.36350v1#page=24)

저자들은 두 모델과 두 지수를 조합해 같은 실험에서 총 200회 학습했다. 각 checkpoint의 기준 step 수를 5로 나눈 만큼 정확히 outer iteration을 마치고 저장했다. 마지막은 6만 회다. 한 iteration에 critic은 5회, actor와 temperature는 각각 1회 갱신했다. 데이터 수집은 여전히 비동기라 실제 관측 수가 기준 step보다 앞설 수 있다. 표는 q → q⁴ 순서다. 차이 옆의 95% 구간은 10개 과제를 고정하고 과제 안에서 두 조건의 seed를 짝지어 bootstrap으로 구한 기술 통계다. [Appendix C.6](https://arxiv.org/pdf/2612.36350v1#page=26) · [Table 19](https://arxiv.org/pdf/2612.36350v1#page=27) · [Tables 20–21](https://arxiv.org/pdf/2612.36350v1#page=28)

| LIBERO-Object simulation | NAUC (%) | 차이 (%p) | 최종 success rate (%) | 차이 (%p) |
| --- | ---: | ---: | ---: | ---: |
| RoboMeter | 33.62 → 45.24 | +11.62 [7.09, 16.00] | 71.28 → 78.44 | +7.16 [−0.52, 14.76] |
| Robo-Dopamine | 38.13 → 42.94 | +4.81 [−0.31, 10.13] | 70.20 → 79.36 | +9.16 [1.64, 16.84] |

RoboMeter는 10개 과제 모두에서 평균 NAUC가 올랐다. 개별 실행으로 보면 짝지은 50쌍 중 36쌍에서 올랐다. 초콜릿 푸딩을 옮기는 과제에서 두 RoboMeter 조건의 최종 성공률은 81.20%로 같았지만 NAUC는 28.50%에서 45.45%로 올랐다. 전체 평균의 차이를 보면 RoboMeter에서는 최종 성공률의 구간이 0을 포함한다. Robo-Dopamine에서는 NAUC의 구간이 0을 포함한다. 처음 실험에서 Robo-Dopamine의 NAUC 증가 폭은 12.93%p였다. 두 실험 사이에 seed와 실행 조건도 바뀌어 증가 폭이 줄어든 이유를 update 횟수 하나로 설명하기는 어렵다. [Table 6](https://arxiv.org/pdf/2612.36350v1#page=15) · [Appendix C.6](https://arxiv.org/pdf/2612.36350v1#page=26) · [Table 21의 Object 8](https://arxiv.org/pdf/2612.36350v1#page=28)

보상의 전체 크기가 달라져서 생긴 차이일까? 별도 실험에서 저자들은 과제마다 참조용 episode 80개를 준비하고 각 변환의 shaping 항이 원래 q의 shaping 항과 같은 root mean square(RMS)을 갖도록 가중치를 정했다. 그 값을 학습 전에 고정했다. RoboMeter의 q⁴와 √q 사이의 NAUC 차이는 보정 전 13.73%p, 보정 후 13.87%p였다. 참조 영상에서 크기를 맞춰도 각 policy가 학습 중 실제로 방문한 상태에서는 보상 크기가 달라질 수 있다. [식 25](https://arxiv.org/pdf/2612.36350v1#page=23) · [Appendix C.4와 Table 16](https://arxiv.org/pdf/2612.36350v1#page=24)

### Offline 점수로 고르면 어떤 모델을 쓰게 될까?

초콜릿 푸딩을 바구니에 넣는 과제로 돌아가 보자. 이번에는 학습 전에 어느 reward model을 고를지 묻는 별도 실험이다. 케첩병 영상에서 본 세 모델에 RynnValue를 추가한다. RynnValue는 4개 frame으로 과제를 마치기까지 남은 초를 예측한다. 그 값에 음의 부호를 붙여 potential로 쓰고 가중치는 0.1로 둔다. 나머지 세 모델은 progress에 가중치 1을 쓴다. 네 모델에 공통으로 준 offline 자료는 시간과의 상관을 구할 시연 127개와 마지막 점수의 순위를 비교할 시도 167개다. 시도 중 67개가 실패했다. [Appendix A.1](https://arxiv.org/pdf/2612.36350v1#page=12) · [Appendix D.1](https://arxiv.org/pdf/2612.36350v1#page=35)

푸딩 과제에서 시간과의 상관을 재는 두 지표 모두 Robo-Dopamine을 골랐고 그 모델로 학습한 결과는 NAUC 22.41%였다. 마지막 점수의 순위로 고른 RoboMeter는 33.65%였다. 환경 보상만 쓴 Sparse가 48.37%, RynnValue가 49.16%였다. 여기서는 모델 선택 실험에 쓰인 기존 학습 결과를 비교하므로 위에서 update 횟수를 맞춰 구한 RoboMeter 수치와 다르다. [Tables 33–34](https://arxiv.org/pdf/2612.36350v1#page=36)

10개 과제 전체에서는 네 모델 중 하나를 같은 확률로 고를 때의 기댓값을 비교 기준으로 삼았다. 과제와 seed가 같은 네 모델의 실측 결과를 평균했고 Sparse는 후보에서 제외했다. VOC와 Pearson 모두 9개 과제에서 Robo-Dopamine을, 나머지 한 과제에서 Event2Reward를 골랐다. 이때 평균 NAUC는 40.87%, 마지막 점수의 순위로 고르면 42.69%, 균등하게 고르면 42.17%였다. 두 선택 방식 각각을 균등 선택과 비교하면 NAUC와 최종 성공률 차이의 구간이 모두 0을 포함했다. 이 결과만으로는 offline 지표로 모델을 선택할 때 이득이 있는지 판단하기 어렵다. [Table 4](https://arxiv.org/pdf/2612.36350v1#page=6) · [Table 35](https://arxiv.org/pdf/2612.36350v1#page=37)

LIBERO-Spatial과 Goal까지 포함한 30개 과제 중 26개에서 Robo-Dopamine의 VOC가 0.98 이상이었다. 이 26개 중 15개에서는 평균 NAUC가 Sparse보다 높았고 11개에서는 낮았다. 스토브를 켜는 과제의 최종 성공률은 Sparse 95.6%에서 Robo-Dopamine 29.2%로 떨어졌다. [§4.1](https://arxiv.org/pdf/2612.36350v1#page=4) · [Table 9의 Goal 7](https://arxiv.org/pdf/2612.36350v1#page=16)

### 학습법을 바꾸거나 실물 팔을 쓰면 어떨까?

RoboTwin 2.0 simulation의 양팔 ALOHA에서 policy는 카메라 하나의 RGB 영상과 로봇 자체의 상태를 나타내는 proprioception을 받아 14차원 행동을 25 step씩 예측한다. 저자들은 OpenVLA-OFT를 PPO로 fine-tuning했다. Robo-Dopamine은 과제별 시연 한 개로 적응시킨 뒤 고정했다. 10개 과제에서 조건별로 3회씩 짝지어 학습하고 500번째 iteration에서 실행당 128개 episode로 평가하면 평균 성공률은 Sparse 40.44%, shaping 40.42%였다. 블록 두 개를 쌓는 과제에서는 shaping이 100번째 iteration에 15.36%p 앞섰지만 마지막에는 2.86%p 뒤졌다. [Appendix B.2](https://arxiv.org/pdf/2612.36350v1#page=15) · [Table 11](https://arxiv.org/pdf/2612.36350v1#page=19)

{% assign franka = page.figures[2] %}{% include paper-figure.html figure=franka lang="ko" %}

실물 Franka에서는 과제마다 trajectory 50개로 학습한 동일한 StarVLA-GR00T checkpoint에서 세 조건을 시작했다. DSRL은 고정된 policy의 latent noise를 조절하는 법을 학습한다. 학습에 주어진 한 시간에는 로봇 동작과 reset, reset 중의 visual reward 계산까지 포함된다. 아래 각 칸은 독립적인 학습 3회에서 각각 자율 실행 40회 중 성공한 횟수와 세 번의 평균 성공률이다. 논문은 Franka의 세부 기종과 카메라 위치를 명시하지 않았다. [§4.5](https://arxiv.org/pdf/2612.36350v1#page=7) · [Table 14](https://arxiv.org/pdf/2612.36350v1#page=21)

| 실물 Franka | Sparse | Robo-Dopamine | RoboMeter |
| --- | --- | --- | --- |
| 그릇 쌓기 | 25, 18, 22 · 54.2% | 34, 27, 32 · 77.5% | 26, 25, 27 · 65.0% |
| 버튼 누르기 | 14, 19, 17 · 41.7% | 22, 19, 22 · 52.5% | 21, 27, 24 · 60.0% |
| 채소 담기 | 15, 22, 19 · 46.7% | 25, 21, 26 · 60.0% | 26, 32, 29 · 72.5% |

세 과제 모두 두 visual reward의 평균 성공률이 Sparse보다 높았다. 버튼 누르기에서 성공 영상 10개의 VOC는 Robo-Dopamine이 0.98로 RoboMeter의 0.96보다 높았지만 실제 성공 횟수는 적었다. 그릇 쌓기에서 성공, 부분적으로 수행한 시도, 실패를 각각 10개씩 모아 구한 Kendall의 τb는 RoboMeter가 0.82로 Robo-Dopamine의 0.61보다 높았다. 실제 그릇 쌓기 성공률은 Robo-Dopamine이 더 높았다. 실물 실험에서 바꾼 것은 모델이다. q⁴가 실물 로봇에서도 효과가 있는지는 남은 질문이다. [Table 5](https://arxiv.org/pdf/2612.36350v1#page=8)

## 추가 분석

필자라면 progress model을 평가할 때 병을 놓친 사건과 다시 잡은 사건을 따로 기록하겠다. 그래야 실수가 일어난 앞뒤에서 learner가 실제로 받은 보상을 각각 확인할 수 있다.

**한계(저자).** Shaping 가중치를 조절하면 모델 간 비교 결과가 바뀔 수 있다. 이 지표들이 advantage weighting에 쓸 모델을 고르는 데도 도움이 되는지는 확인하지 않았다. [§5](https://arxiv.org/pdf/2612.36350v1#page=8)

**확인 제안.** Learner update 일정을 고정하고 학습에 쓰지 않은 배치에서 q와 q⁴를 비교해, 병을 놓치기 전후의 보상과 병을 놓친 경우 중 다시 잡는 데 성공한 비율을 함께 기록해 보자.

### 관련 논문

- [바구니 안에 들어간 버터와 가장자리에 걸친 버터를 평가 모델이 구별하는지 확인한 LIBERO near-miss 실험](/paper/p/2612.30279/)
- [시간만 따라가는 점수와 progress를 비교하고 고정된 policy의 행동을 유도한 TouchMeter](/paper/p/2612.17163/)
- [Progress 변화량을 action chunk 모방 학습의 가중치로 바꾸는 APE](/paper/p/2612.13848/)
