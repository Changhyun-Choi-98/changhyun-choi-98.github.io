---
layout: paper-brief
nav_exclude: true
section: paper
title: "From Trial Counts to Evidence: Effective Sample Sizes and a Reporting Standard for Real-Robot VLA Benchmarks"
description: "Why do 288 batteries count as about 107 independent trials? See how clustering in 36 PhAIL episodes changes the precision of ACT’s 60-second completion rate."
paper_id: "arxiv:2612.41997"
permalink: /paper/p/2612.41997/
comment_id: paper-2612.41997
date: '2026-12-29'
published_on: '2026-12-25'
language: en
comments: true
authors: ["Zimo Li"]
affiliations: ["Mechanical Engineering and Robotics, Guangdong Technion – Israel Institute of Technology", "Embodied Evaluation Observatory"]
venue: "arXiv preprint (cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41997v1
aliases: ["PhAIL v1.0", "EEO-ERS", "Effective sample size", "Intraclass correlation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41997v1
  - label: Analysis code and results
    url: https://github.com/Embodied-Evaluation-Observatory/EEO-PhAIL-analysis
  - label: EEO-ERS 0.11.0-draft
    url: https://doi.org/10.5281/zenodo.25541158
summary: "PhAIL scored ACT on 288 batteries across 36 episodes, giving a 60-second completion rate with the precision of about 107 independent outcomes. The effective sample size changes with the event being timed and the unit being averaged."
summary_ko: "PhAIL에서 ACT가 건전지 288개를 옮기는 36개 episode를 분석한 결과, 60초 내 완료율은 독립 시행 약 107회에 해당하는 정밀도를 보였다. 같은 기록도 어디서부터 시간을 재고 무엇을 평균하느냐에 따라 effective sample size가 달라진다."
paper_format: analysis
paper_tags: [domain.robotics, domain.data-science, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.replication, artifact.evaluation-protocol, goal.sample-efficiency, release.open-code, release.evaluation-code, repro.evaluation-script, repro.seeds]
featured_tags: [bench.phail, contribution.empirical-analysis, artifact.evaluation-protocol, statistics.confidence-interval, metric.sample-count]
conditions:
  - label: "PhAIL v1.0 · released physical pick-and-place trials · 16 policy and object combinations"
    source: "§§1–2, Table 1 and §7 · one Franka FR3, four policies, 594 episodes, 4,432 items"
    tags: [bench.phail, evalenv.real-robot, datasource.real-world-data, resourcerole.evaluation-source, armmodel.franka-research-3, armcount.single-arm, task.pick-and-place, object.rigid-object, object.deformable-object, collectionmethod.policy-rollouts, collectionmethod.human-annotation, dataunit.episode, annotation.success-label, repro.per-trial-results, protocol.offline-evaluation, metric.success-rate, metric.sample-count]
  - label: "PhAIL · ACT · 36 battery episodes and the three other object orders"
    source: "Tables 1 and 8 · 288 battery items at 60 s and the two-arm budget calculation"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, task.pick-and-place, modelname.act, protocol.offline-evaluation, statistics.confidence-interval, statistics.standard-error, metric.success-rate, metric.sample-count]
  - label: "PhAIL · Open π₀.₅ · four object orders"
    source: "§1 and Table 1 · OpenPI rows at 60 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, task.pick-and-place, family.vla, modelname.pi0-5, protocol.offline-evaluation, statistics.confidence-interval, metric.success-rate, metric.sample-count]
  - label: "PhAIL · GR00T N1.6 · four object orders"
    source: "§1 and Table 1 · GR00T rows at 60 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, task.pick-and-place, family.vla, modelname.gr00t-n1-6, protocol.offline-evaluation, statistics.confidence-interval, metric.success-rate, metric.sample-count]
  - label: "PhAIL · SmolVLA · four object orders"
    source: "§1 and Table 1 · SmolVLA rows at 60 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, task.pick-and-place, family.vla, protocol.offline-evaluation, statistics.confidence-interval, metric.success-rate, metric.sample-count]
  - label: "PhAIL · manual review subset and mixed cohort · item and interval definitions"
    source: "§§2.1, 3.1–3.3 and 4.1–4.3, Tables 2–4 · 399 reviewed episodes within 594"
    tags: [bench.phail, evalenv.offline-replay, datasource.real-world-data, dataunit.episode, collectionmethod.human-annotation, annotation.success-label, protocol.offline-evaluation, issue.metric-validity, issue.annotation-bias, probe.re-evaluation, auditoutcome.sensitivity, statistics.confidence-interval, metric.success-rate]
  - label: "PhAIL · resampled episodes · binary threshold and macro-KS detection, same-policy null"
    source: "§§3.4 and 4.5, Tables 6–7 · six policy pairs, 10 to 60 episodes per cell and 999 permutations"
    tags: [bench.phail, evalenv.offline-replay, datasource.real-world-data, dataunit.episode, protocol.offline-evaluation, issue.reproducibility, probe.re-evaluation, statistics.significance-test, metric.sample-count]
  - label: "RoboTwin 2.0 · published simulation results · suite mean with tasks as clusters"
    source: "§5.1 and Table 11 · 50 tasks, 100 rollouts per task, Easy and Hard settings"
    tags: [bench.robotwin-2-0, sim.sapien, evalenv.simulation, datasource.simulation-data, armcount.bimanual, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, statistics.confidence-interval, metric.sample-count, metric.success-rate]
  - label: "RoboDojo-RealEval · published physical protocol and dispersion across repeated evaluations"
    source: "§5.1 and Table 11 · 18 tasks on three bimanual platforms, 10 trials per policy and task"
    tags: [bench.robodojo, evalenv.real-robot, datasource.real-world-data, armcount.bimanual, protocol.manual-rating, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate, metric.sample-count]
figures:
  - image: /paper/p/2612.41997/images/phail-item-icc.png
    alt:
      en: "Heatmap of within-episode correlations for four policies and four object types in PhAIL v1.0."
      ko: "PhAIL v1.0의 policy 네 종과 물체 네 종류에서 같은 episode 내 결과의 상관을 나타낸 heatmap."
    caption:
      en: "Read across ACT’s row. Battery outcomes have a correlation of about 0.24, towel outcomes about 0.10. A darker cell means outcomes within one episode are more alike. The completion rates appear separately in Table 1."
      ko: "ACT 행을 따라가면 건전지는 약 0.24, 수건은 약 0.10이다. 진한 색일수록 한 episode 안에서 각 물체의 결과가 서로 비슷하다. 실제 완료율은 Table 1에 따로 나온다."
    locator: "Fig. 1 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.41997v1#page=9
  - image: /paper/p/2612.41997/images/clock-and-cluster.png
    alt:
      en: "Intraclass correlation at 30, 60 and 120 seconds for two timing rules and two ways of grouping observations."
      ko: "시간을 재는 기준과 관측을 묶는 단위를 바꿨을 때 30초, 60초, 120초에서 추정한 intraclass correlation."
    caption:
      en: "At 60 s, compare the orange squares for gaps between placements with the blue circles for items completed. Switching the grouping unit from episode to policy–object cell moves the blue estimate to the green triangle. The band shows unthresholded time."
      ko: "60초에서 연속 placement 간격을 본 주황색 사각형과 개별 물체의 완료 여부를 본 파란색 원을 비교한다. 관측을 episode 대신 policy와 물체 조합으로 묶으면 파란 원에서 초록색 삼각형으로 값이 바뀐다. 분홍 띠는 시간에 threshold를 적용하기 전의 결과다."
    locator: "Fig. 3 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.41997v1#page=14
---

## At a Glance

- **Problem.** A robot can move eight items before the scene resets. Treating those outcomes as independent can make a small lead look convincing.
- **Contribution.** Zimo Li estimates how much information each policy’s completion rate carries for each object in PhAIL v1.0.
- **Novelty.** The proposed reporting standard pairs the trial count with an effective sample size. It asks which event was scored, which observations share a run and what the average represents.
- **Evidence.** For an equal budget of 30 episodes per policy and object, the 60-second completion estimates had the precision of 72 to 139 independent item outcomes.
- **Limitation.** All four policies moved objects between bins on one Franka FR3 workstation. A new setup needs its own estimate of how strongly outcomes cluster.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### How much credit does the third battery earn?

Imagine a robot placing batteries in a bin at 20, 45 and 70 seconds, then stalling. These times illustrate the paper’s example of three fast placements followed by a stall. If the order contains eight batteries, two of eight have reached the bin by the first minute. Yet the gap between the second and third placements is only 25 seconds. The third battery misses the minute mark and still counts as a fast placement. [§3.1](https://arxiv.org/pdf/2612.41997v1#page=4) [§4.3](https://arxiv.org/pdf/2612.41997v1#page=14)

The **item clock** starts with the episode. Each scored item earns a one if placed by the deadline and a zero otherwise. The **interval clock** measures time from the previous placement. The PhAIL pipeline merges placements less than 0.3 seconds apart into one operation. When observation ends with items outstanding, the last wait is right-censored. We know how long we watched without seeing the next placement. For a hard failure the pipeline records an infinite wait, which misses every finite deadline. These rules matter when reconstructing the distribution of waits. PhAIL’s own pick-and-place Reliability uses a 120-second limit from the previous placement. Li’s main analysis asks how much of the order is complete after 60 seconds. [§§3.1–3.2](https://arxiv.org/pdf/2612.41997v1#page=5) [Reliability definition](https://arxiv.org/pdf/2612.41997v1#page=15)

### Which records belong together?

The original blind, randomized evaluation used one Franka FR3 arm to move towels, wooden spoons, scissors or batteries from a transparent bin to a gray one. Crossing the four orders with Open π₀.₅, GR00T N1.6, ACT and SmolVLA gives 16 **cells**, each a single policy on one object type. Li analyzed the operator’s counts, reviewed annotations and placement timestamps offline. The analysis required no new robot runs, sensor recordings or policy training. [§1](https://arxiv.org/pdf/2612.41997v1#page=2) [§7](https://arxiv.org/pdf/2612.41997v1#page=31)

Of 666 recorded episodes, 72 used USB-C boxes under a separate four-item protocol. Removing them left 594 episodes and 4,432 scored items. A later dashboard includes five additional runs. Only 39 of the 594 episodes finished the entire task, so grading individual items reveals progress that a single pass or fail would hide. In 171 episodes the operator count and timestamp count disagreed. All 171 had undergone manual review. In the 14 records with more timestamps than items, the item count caps how many placements can earn credit. [§2.1](https://arxiv.org/pdf/2612.41997v1#page=4) [§3.1](https://arxiv.org/pdf/2612.41997v1#page=5)

### Why do 288 outcomes give the precision of 107?

ACT had 36 battery episodes with eight items each. Its 60-second completion rate was 17.7%. Imagine distributing the same successes almost evenly among the 36 runs, then concentrating them in just a few runs. Both arrangements give the same rate. In the second arrangement, replacing one unusually good run can change the rate substantially. The episode identifier preserves exactly the information needed to tell these cases apart. [Table 1](https://arxiv.org/pdf/2612.41997v1#page=9)

Li compares variation between episodes with variation among items inside an episode. The resulting **intraclass correlation** (ICC), written ρ, measures how closely two outcomes from the same episode tend to agree beyond what the overall rate would predict. The one-way analysis of variance accounts for unequal episode sizes in cells where the number of items varies. To estimate uncertainty, Li resamples whole episodes with replacement 2,000 times, keeping the outcomes of each run together. For ACT on batteries, ρ is 0.241 with a 95% interval of 0.09 to 0.40. If every outcome in a cell is identical, both sources of variation vanish and the ICC is undefined. [§§3.2–3.3](https://arxiv.org/pdf/2612.41997v1#page=5) [Boundary rule](https://arxiv.org/pdf/2612.41997v1#page=6)

Each battery shares its episode with seven others. With a common pairwise correlation, that adds seven covariance terms per item to the variance calculation. The **design effect**, the factor by which clustering increases the variance of the mean, is 1 + 7 × 0.241 ≈ 2.69. Dividing 288 by that factor gives about 107 independent item outcomes. The observed completion rate stays at 17.7%. Using the rounded inputs, I get a standard error of 2.25 percentage points under independence and 3.69 points after accounting for clustering. Table 1 also gives a common basis for comparison. At a budget of 30 episodes, the same calculation starts with 240 items and gives 89. Across the 16 cells that column ranges from 72 for GR00T on wooden spoons to 139 for SmolVLA on scissors. [§3.2](https://arxiv.org/pdf/2612.41997v1#page=5) [Table 1](https://arxiv.org/pdf/2612.41997v1#page=9)

### How many episodes would a five-point comparison need?

Suppose a lab wants 80% power to detect a five-percentage-point difference between two policies tested on independent runs at a two-sided 5% significance level. Starting from the battery rate of 0.177, the paper’s two-proportion approximation gives about 915 independent item outcomes per policy. The lab must allow for the 2.69 design effect and then divide by eight items per run. That gives about 308 episodes per policy for this comparison. The original 36 episodes supply the inputs for this projection. [§3.5](https://arxiv.org/pdf/2612.41997v1#page=8) [Table 8](https://arxiv.org/pdf/2612.41997v1#page=20)

Across the 16 cells, the projected budgets range from 42 to 550 episodes per policy. Section 4.6 reports a median of 311, compared with 127 under independence. I get 312 from the middle two printed counts, 308 and 316. A larger design choice is how much to allow for uncertainty in ρ. Using each cell’s upper 95% bound raises the reported median to 419. [§4.6](https://arxiv.org/pdf/2612.41997v1#page=20) [§6](https://arxiv.org/pdf/2612.41997v1#page=29)

## Findings

### What changes if we keep all 594 episodes?

For the 60-second binary outcomes, Li keeps the recorded runs and varies the event and the grouping unit. The first row below is a reference measurement from PhAIL’s own appendix H. The last column applies the same hypothetical group size of eight to make the effect of changing ρ visible. [Table 3](https://arxiv.org/pdf/2612.41997v1#page=12)

| Observation | Grouping unit | Quantity of interest | ICC | Design effect at eight |
| --- | --- | --- | ---: | ---: |
| Time between placements | Episode | Pace | 0.66–0.71 | 5.6–6.0 |
| Gap of at most 60 s | Episode | Frequency of fast placements | 0.284 | 3.0 |
| Item placed by 60 s | Episode | Fraction of the order completed | 0.198 | 2.4 |
| Item placed by 60 s | Policy–object cell | Average across tasks | 0.080 | 1.6 |

{% assign clocks = page.figures[1] %}{% include paper-figure.html figure=clocks lang="en" %}

A slow episode can contain many long waits. Turning 10 and 50 seconds into the same passing mark erases some of that variation. Counting items then brings the unfinished order back into view. Finally, grouping by cell makes differences in policy ability and object difficulty part of the variation between groups. The last estimate rests on just 16 cells. It cannot be used to shrink the uncertainty around ACT’s battery rate. [§3.3](https://arxiv.org/pdf/2612.41997v1#page=6) [§6](https://arxiv.org/pdf/2612.41997v1#page=29)

There is another choice even when episodes remain the groups. Giving every interval one vote lets episodes with more placements contribute more. Successful runs produced 8.3 intervals on average and failed runs 5.6. Giving every episode one vote moves the interval ICC from 0.284 to 0.206. For items, the protocol largely determines how many are scored and the corresponding change is small, from 0.198 to 0.196. A reader needs to know whether a reported average describes a typical operation or a typical episode. [Table 4](https://arxiv.org/pdf/2612.41997v1#page=13) [§4.3](https://arxiv.org/pdf/2612.41997v1#page=15)

Which objects cluster most also depends on the sample. The wooden-spoon estimate falls from 0.297 in all episodes to 0.135 among the 399 manually reviewed runs. Batteries move from 0.203 to 0.215, reversing the order. Reviewers disproportionately saw dropped objects, partial successes and other difficult cases. Selecting those runs changes the difficulty mix alongside the annotation source. [§4.1](https://arxiv.org/pdf/2612.41997v1#page=10) [Table 2](https://arxiv.org/pdf/2612.41997v1#page=11)

### Which test can distinguish two similar policies?

For each pair, Li draws entire episodes with replacement and runs both tests on the same draw. A cell with only 26 recorded episodes can thus supply a sample of 60 by repeating some runs. One compares item completion rates at 30 seconds with the variance correction above. The other, **macro-KS**, traces how often another placement has occurred by each time on a 0–240 second grid. For each object it takes the largest vertical gap between two Kaplan–Meier curves, which account for censored waits. It averages those four gaps. To assess significance, Li pools the episodes within each object and randomly reassigns them to the two policies 999 times. This preserves the structure inside a run while breaking its link to the policy label. [§3.4](https://arxiv.org/pdf/2612.41997v1#page=7) [Permutation procedure](https://arxiv.org/pdf/2612.41997v1#page=8)

**Detection rate** is the fraction of repeated comparisons that find a statistically significant difference. The close group contains the three pairs among OpenPI, GR00T and ACT. Each far pair compares one of them with SmolVLA. Table 6 uses 100 draws per point. [Table 6](https://arxiv.org/pdf/2612.41997v1#page=17)

| Episodes per cell | Close pairs, item | Close pairs, macro-KS | Far pairs, item | Far pairs, macro-KS |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10% | 14% | 95% | 61% |
| 20 | 15% | 24% | 99% | 82% |
| 30 | 18% | 42% | 100% | 93% |
| 40 | 30% | 54% | 100% | 99% |
| 60 | 31% | 75% | 100% | 100% |

At 30 episodes per cell, macro-KS detected differences in 42% of close comparisons and the binary test in 18%. For far pairs the binary test already reached 99% at 20 episodes. Even at 60 episodes the best close-pair result fell short of 80%. Increasing the item deadline to 120 seconds reduced its close-pair detection at 30 episodes to 13%. The two tests differ in both the event they measure and how they compare it. [§4.5](https://arxiv.org/pdf/2612.41997v1#page=17)

A useful check is to compare a policy with itself. On SmolVLA, inserting the effective count directly into an asymptotic KS test produced a false positive in 99% of splits. The variance calculation for a mean does not carry over to the largest gap between curves. With episode permutations the rate for SmolVLA fell to 7.5% at a nominal 5% level. Across all six policy pairs at 30 episodes, Li reports 68% detection for macro-KS against PhAIL’s published 90%. The advantage on close pairs survives the change in procedure. The absolute detection rate does not. [Table 7 and §4.5](https://arxiv.org/pdf/2612.41997v1#page=19)

**Reading the source.** The red curve in Figure 4b appears above 80% at 30 episodes. I used the 42% printed in Table 6 and repeated in the surrounding text. Table 5 also combines columns from separate draws, so the comparison above uses the matched draws in Table 6 throughout. [Fig. 4](https://arxiv.org/pdf/2612.41997v1#page=16) [Table 5](https://arxiv.org/pdf/2612.41997v1#page=14) [Table 6](https://arxiv.org/pdf/2612.41997v1#page=17)

### What should a benchmark release?

The Embodied Evaluation Observatory’s reporting standard (EEO-ERS) is a draft with four levels for reporting effective sample size. At **A**, outcomes, group identifiers and timestamps let a reader change the deadline and recompute the result. At **A−**, trial and success counts for each group suffice for the binary ICC at the published deadline. At **B**, a rate, trial and group counts and a cluster-adjusted standard error allow a retrospective estimate. At **C**, only the counts are available. In the paper’s example, 240 items across 30 independent episodes guarantee credit for 30 independent observations. Their exact effective count remains unknown. That lower bound alone cannot tell a lab how many runs to buy. [Tables 9–10](https://arxiv.org/pdf/2612.41997v1#page=23) [Appendix A](https://arxiv.org/pdf/2612.41997v1#page=32)

| Released results | What is averaged | What the records support |
| --- | --- | --- |
| PhAIL v1.0 · physical FR3 | Items within episodes for one policy and object | A. With ρ = 0.198 and eight items per episode, 240 items give about 100 independent outcomes. [Table 11](https://arxiv.org/pdf/2612.41997v1#page=26) |
| RoboTwin 2.0 · SAPIEN simulation | 50 bimanual task rates with 100 rollouts each | A−. The task counts give ρ = 0.336. The 5,000 rollouts give about 146 effective rollouts for the suite average. [§5.1](https://arxiv.org/pdf/2612.41997v1#page=24) |
| RoboDojo-RealEval · physical bimanual platforms | 18 task rates with 10 trials each per policy | C. The 180 trials establish a floor of 18. Variation across three repeated evaluations supplies no task-clustered standard error. [§5.1](https://arxiv.org/pdf/2612.41997v1#page=25) |

On RoboTwin, a rollout can still help estimate performance on its particular task. When the claim extends to a population of tasks, repeating one task reveals little about the next. Adding new tasks addresses that uncertainty. The distinction also matters for [PhAIL’s separate DROID study of whole instructions](/paper/p/2612.16633/), where each of 266 tested tasks receives equal weight in a calibrated four-minute score. The battery estimate belongs to the earlier item-level protocol. [§§5.1–5.2](https://arxiv.org/pdf/2612.41997v1#page=26)

## Further Analysis

At a fixed ρ of 0.20, eight items provide 8 ÷ 2.4 ≈ 3.33 independent outcomes per episode, and even a very long episode approaches a limit of five. If resetting takes as long as moving four items, the paper’s cost model favors four items per episode. [§4.2](https://arxiv.org/pdf/2612.41997v1#page=11)

**Limitation (author).** PhAIL did not log reset time, and changing episode length could also change ρ. [§6](https://arxiv.org/pdf/2612.41997v1#page=28) [Constant-ρ assumption](https://arxiv.org/pdf/2612.41997v1#page=30)

**Proposed check.** Randomize four- and eight-item orders for a fixed policy and object, time each reset including failed runs, and compare effective item counts per hour using a separate ICC for each order length.

### Related Papers

- [How REPEAT starts a fresh cube trial after automatic or operator-assisted reset](/paper/p/2612.30665/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 작업대를 한 번 준비하면 로봇이 최대 여덟 개의 물체를 차례로 옮긴다. 여덟 결과가 모두 독립이라고 가정하면 작은 성능 차이에도 지나친 확신을 갖게 된다.
- **기여.** Zimo Li는 PhAIL v1.0에서 각 policy가 물체 종류별로 기록한 완료율이 독립 시행 몇 회에 해당하는 정밀도를 갖는지 추정했다.
- **Novelty.** 제안한 보고 기준은 무엇을 채점했고, 어느 관측이 한 실행에서 나왔고, 무엇의 평균을 구하는지 밝힌 뒤 시행 수 옆에 effective sample size를 함께 적도록 한다.
- **검증.** 각 policy와 물체 조합에 30개 episode를 배정했다고 가정하면 60초 내 완료율의 정밀도는 물체를 독립적으로 72~139개 평가했을 때와 비슷했다.
- **한계.** 네 policy 모두 한 Franka FR3 작업대에서 두 상자 사이로 물체를 옮겼다. 다른 환경에서는 한 실행 안의 결과가 얼마나 비슷한지 다시 추정해야 한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 세 번째 건전지도 1분 안에 옮겼을까?

로봇이 건전지를 상자에 넣은 시각이 시작 후 20초, 45초, 70초였고 그 뒤로 작업이 멈췄다고 하자. 논문에서 든 예에 시간을 붙여 본 것이다. 여기서 세 시각은 설명을 위해 정했다. 주문한 건전지가 여덟 개라면 1분이 지났을 때 상자에 들어간 건 두 개다. 그런데 두 번째 건전지를 넣고 세 번째를 넣기까지는 25초밖에 걸리지 않았다. 세 번째 건전지는 1분 시점의 완료 개수에서는 빠지지만, 직전 물체를 넣은 뒤 1분 안에 다음 물체를 넣었는지 따지면 성공이다. [§3.1](https://arxiv.org/pdf/2612.41997v1#page=4) [§4.3](https://arxiv.org/pdf/2612.41997v1#page=14)

**Item clock**은 episode가 시작될 때부터 시간을 잰다. 채점 대상인 각 물체를 기한 안에 옮기면 1, 그렇지 않으면 0을 준다. **Interval clock**은 직전 물체를 놓은 시각부터 다시 잰다. PhAIL은 0.3초 미만의 간격으로 물체를 놓으면 한 번에 여러 개를 집어 옮긴 동작으로 묶는다. 물체가 남은 채 관찰이 끝나면 마지막 대기 시간에 right censoring을 적용한다. 관찰을 끝낸 시각까지 다음 물체가 들어오지 않았다는 정보만 남는다는 뜻이다. 더 진행할 수 없는 hard failure는 대기 시간을 무한대로 기록해 어느 유한한 기한에도 성공으로 잡히지 않는다. 이런 처리 방식이 대기 시간 분포를 복원할 때 중요하다. PhAIL의 pick-and-place Reliability는 직전 물체를 놓은 뒤 120초를 기준으로 삼는다. 이 논문의 주된 질문은 시작 후 60초까지 주문량의 얼마를 끝냈느냐는 것이다. [§§3.1–3.2](https://arxiv.org/pdf/2612.41997v1#page=5) [Reliability의 정의](https://arxiv.org/pdf/2612.41997v1#page=15)

### 어느 기록을 한데 묶어야 할까?

원래의 PhAIL 실험에서는 Franka FR3 한 팔이 투명 상자에서 회색 상자로 수건, 나무 숟가락, 가위, 건전지를 옮겼다. 블라인드 방식으로 순서를 무작위화해 Open π₀.₅, GR00T N1.6, ACT, SmolVLA를 평가했다. 한 policy와 한 물체 종류를 조합한 조건을 **cell**이라고 부르면 총 16개가 된다. Li는 실험자가 집계한 성공 개수와 사람이 검토한 annotation, 물체를 놓은 시각을 기록한 timestamp로 offline 분석을 했다. 이 과정에서 새로 로봇을 돌리거나 센서 신호를 수집하거나 policy를 학습하지 않았다. [§1](https://arxiv.org/pdf/2612.41997v1#page=2) [§7](https://arxiv.org/pdf/2612.41997v1#page=31)

처음 666개 episode 가운데 별도로 물체 네 개를 옮기는 USB-C 상자 프로토콜 72개를 제외하면 594개 episode와 채점 대상 물체 4,432개가 남는다. 이후 대시보드에는 실행 다섯 건이 더 들어갔다. 이 논문이 분석한 594건 중 주문을 전부 끝낸 것은 39건이다. 전체 성공 여부만 봐서는 대부분의 실행에서 어디까지 진행했는지 알기 어렵다. 실험자가 센 성공 개수와 timestamp 개수가 달랐던 171건은 모두 사람이 검토한 기록에 포함됐다. 물체보다 timestamp가 많았던 14건에서는 채점 대상 물체 개수까지만 완료로 인정했다. [§2.1](https://arxiv.org/pdf/2612.41997v1#page=4) [§3.1](https://arxiv.org/pdf/2612.41997v1#page=5)

### 건전지 288개의 결과가 왜 독립 시행 107회에 해당할까?

ACT는 건전지 여덟 개씩 36개 episode에서 60초 내 완료율 17.7%를 기록했다. 같은 수의 성공을 36번의 실행에 골고루 나눠 놓은 경우와 몇 번의 실행에 몰아 놓은 경우를 생각해 보자. 완료율은 같다. 두 번째 경우에는 유난히 잘 풀렸던 실행 하나만 다른 실행으로 바꿔도 완료율이 크게 움직인다. 두 상황을 구분하려면 각 건전지를 어느 episode에서 옮겼는지 알아야 한다. [Table 1](https://arxiv.org/pdf/2612.41997v1#page=9)

Li는 episode 사이의 변동과 한 episode 안에서 물체마다 생기는 변동을 비교했다. 이때 구하는 **intraclass correlation**(ICC, ρ)은 전체 성공 비율에서 예상할 수 있는 정도를 넘어 같은 episode 안의 두 결과가 얼마나 비슷한지를 나타낸다. 물체 수가 실행마다 다른 cell에서는 그 차이를 반영한 일원분산분석을 썼다. 불확실성을 추정할 때도 한 번의 실행에서 나온 결과는 묶어 둔 채 episode 전체를 복원 추출하는 bootstrap을 2,000회 반복했다. ACT의 건전지 결과에서 ρ는 0.241, 95% 신뢰구간은 0.09~0.40이다. 한 cell에서 전부 성공하거나 전부 실패하면 두 변동이 함께 사라져 ICC를 정의할 수 없다. [§§3.2–3.3](https://arxiv.org/pdf/2612.41997v1#page=5) [상수인 경우의 처리](https://arxiv.org/pdf/2612.41997v1#page=6)

건전지 한 개와 같은 episode에 들어 있는 다른 건전지는 일곱 개다. 각 쌍의 상관이 같다고 두면 평균의 분산을 계산할 때 건전지 하나당 일곱 개의 공분산 항이 더해진다. 이렇게 결과가 묶여 있어 평균의 분산이 몇 배 커지는지 나타낸 값이 **design effect**다. 여기서는 1 + 7 × 0.241 ≈ 2.69다. 채점한 건전지 288개를 이 값으로 나누면 독립 시행 약 107회에 해당한다. 관측한 완료율은 17.7% 그대로다. 표에 반올림해 실은 수치로 필자가 계산한 표준오차는 독립을 가정하면 2.25%p, 같은 실행 안의 상관을 반영하면 3.69%p다. Table 1 맨 끝 열은 모든 조건에서 30개 episode를 돌렸다고 가정한다. 이때는 240개부터 같은 방식으로 계산해 89개를 얻는다. 16개 cell에서 이 열의 최솟값은 GR00T가 나무 숟가락을 옮길 때의 72개, 최댓값은 SmolVLA가 가위를 옮길 때의 139개다. [§3.2](https://arxiv.org/pdf/2612.41997v1#page=5) [Table 1](https://arxiv.org/pdf/2612.41997v1#page=9)

### 5%p 차이를 잡아내려면 몇 번을 실행해야 할까?

이제 두 policy를 독립된 두 집단으로 시험해 양측 유의수준 5%, 검정력 80%로 5%p 차이를 검출하려 한다고 하자. 건전지의 기준 완료율 0.177을 논문의 두 비율 비교 근사식에 넣으면 각 policy에 독립 시행이 약 915회 필요하다. 여기에 design effect 2.69를 곱한 뒤 한 번에 옮길 여덟 개로 나눈다. 이 조건에서 필요한 전체 실행 수는 policy당 약 308개 episode다. 처음 관측한 36개 episode가 이 계산에 필요한 완료율과 상관의 추정치를 제공했다. [§3.5](https://arxiv.org/pdf/2612.41997v1#page=8) [Table 8](https://arxiv.org/pdf/2612.41997v1#page=20)

16개 cell에서 추정한 필요량은 policy당 42~550개 episode다. §4.6에서 보고한 중앙값은 독립을 가정하면 127개, 상관을 반영하면 311개다. 필자가 표에 실린 가운데 두 값 308과 316으로 계산하면 중앙값은 312개다. 실제 실험 규모에는 ρ의 추정 오차를 얼마나 반영하느냐가 더 큰 영향을 준다. 각 cell의 95% 신뢰구간 상한으로 계산한 중앙값은 419개까지 올라간다. [§4.6](https://arxiv.org/pdf/2612.41997v1#page=20) [§6](https://arxiv.org/pdf/2612.41997v1#page=29)

## 분석 결과

### 같은 594개 episode를 네 가지로 읽으면

60초 기준 이진 결과를 비교할 때 Li는 실행 기록을 고정하고 채점할 사건과 관측을 묶는 단위를 바꿨다. 첫 행은 PhAIL의 Appendix H가 보고한 시간 자체의 상관이다. 마지막 열은 ρ가 달라질 때의 효과를 보려고 한 묶음에 관측 여덟 개가 있다고 가정한 값이다. [Table 3](https://arxiv.org/pdf/2612.41997v1#page=12)

| 관측 | 묶는 단위 | 추정 대상 | ICC | 여덟 개일 때 design effect |
| --- | --- | --- | ---: | ---: |
| 연속으로 물체를 놓은 시간 간격 | Episode | 작업 속도 | 0.66~0.71 | 5.6~6.0 |
| 직전 물체를 놓고 60초 이내에 다음 물체를 놓았는가 | Episode | 빠르게 놓은 동작의 비율 | 0.284 | 3.0 |
| 시작 후 60초 안에 물체를 놓았는가 | Episode | 주문량 중 완료한 비율 | 0.198 | 2.4 |
| 시작 후 60초 안에 물체를 놓았는가 | Policy와 물체의 조합 | 여러 task에 걸친 평균 | 0.080 | 1.6 |

{% assign clocks = page.figures[1] %}{% include paper-figure.html figure=clocks lang="ko" %}

느린 실행에서는 다음 물체를 놓기까지 기다리는 시간이 여러 차례 길어질 수 있다. 10초와 50초를 모두 성공으로 처리하면 시간 차이의 일부가 사라진다. 물체별로 채점하면 이번에는 기한 내에 끝내지 못한 주문량이 반영된다. 마지막으로 cell끼리 비교하면 policy의 실력과 물체 난이도 차이가 묶음 사이의 변동에 들어간다. 마지막 행은 16개 cell에서 얻은 추정치다. 이 값을 ACT의 건전지 완료율에 적용해 불확실성을 줄여 잡을 수는 없다. [§3.3](https://arxiv.org/pdf/2612.41997v1#page=6) [§6](https://arxiv.org/pdf/2612.41997v1#page=29)

묶는 단위를 episode로 고정해도 가중치가 남는다. 각 시간 간격에 같은 가중치를 주면 물체를 많이 옮긴 실행이 평균에 더 크게 기여한다. 성공한 실행에서는 평균 8.3개, 실패한 실행에서는 5.6개의 간격이 관측됐다. 각 episode에 같은 가중치를 주자 interval clock의 ICC가 0.284에서 0.206으로 바뀌었다. 반면 물체 수는 대체로 프로토콜이 정해 두므로 item clock의 변화는 0.198에서 0.196으로 작았다. 따라서 임의의 동작 하나를 뽑았을 때와 임의의 실행 하나를 뽑았을 때 중 어느 쪽의 평균을 구하는지 밝혀야 한다. [Table 4](https://arxiv.org/pdf/2612.41997v1#page=13) [§4.3](https://arxiv.org/pdf/2612.41997v1#page=15)

어느 물체에서 결과가 더 강하게 묶이는지도 표본에 따라 바뀌었다. 사람이 검토한 399개 episode만 남기면 나무 숟가락의 ICC는 0.297에서 0.135로 떨어졌다. 건전지는 0.203에서 0.215로 올라 두 물체의 순서가 뒤집혔다. 사람이 검토한 표본에는 물체를 떨어뜨리거나 주문을 일부만 끝낸 어려운 사례가 몰려 있었다. 이 표본을 고르면 annotation의 출처와 함께 난이도 구성까지 바뀐다. [§4.1](https://arxiv.org/pdf/2612.41997v1#page=10) [Table 2](https://arxiv.org/pdf/2612.41997v1#page=11)

### 실력이 비슷한 두 policy를 어느 검정이 더 잘 구분할까?

Li는 각 policy 쌍에서 episode 단위로 복원 추출한 같은 표본에 두 검정을 적용했다. 기록이 26개뿐인 cell에서도 같은 실행을 여러 번 뽑아 60개짜리 표본을 구성할 수 있다. 첫 번째 검정은 앞서 설명한 분산 보정을 적용해 30초 시점의 물체별 완료율을 비교한다. 두 번째 검정인 **macro-KS**는 다음 물체를 놓기까지 걸린 시간의 분포를 0~240초 구간에서 비교한다. 관찰 중에 끝나지 않은 대기 시간까지 반영한 Kaplan–Meier 곡선을 두 policy에 대해 그리고, 물체 종류별로 두 곡선 사이의 세로 간격이 가장 큰 지점을 찾는다. 네 종류에서 구한 최대 간격의 평균이 검정통계량이다. 유의성을 판단할 때는 물체 종류별로 양쪽의 episode를 합친 뒤 무작위로 두 집단에 다시 나누는 과정을 999회 반복했다. 한 실행 안에서 일어난 일은 그대로 두면서 각 실행과 policy 이름의 연결만 끊는 방식이다. [§3.4](https://arxiv.org/pdf/2612.41997v1#page=7) [Permutation 절차](https://arxiv.org/pdf/2612.41997v1#page=8)

**Detection rate**는 비교를 반복했을 때 통계적으로 유의한 차이를 검출한 비율이다. 실력이 가까운 세 쌍은 OpenPI, GR00T, ACT 사이의 조합이다. 차이가 큰 세 쌍은 각각을 SmolVLA와 비교했다. Table 6에서는 각 조건의 표본 추출을 100번 반복했다. [Table 6](https://arxiv.org/pdf/2612.41997v1#page=17)

| Cell당 episode | 가까운 쌍, 물체별 완료 | 가까운 쌍, macro-KS | 차이가 큰 쌍, 물체별 완료 | 차이가 큰 쌍, macro-KS |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10% | 14% | 95% | 61% |
| 20 | 15% | 24% | 99% | 82% |
| 30 | 18% | 42% | 100% | 93% |
| 40 | 30% | 54% | 100% | 99% |
| 60 | 31% | 75% | 100% | 100% |

Cell당 30개 episode에서 실력이 가까운 쌍의 차이를 검출한 비율은 macro-KS가 42%, 이진 검정이 18%였다. 차이가 큰 쌍에서는 이진 검정이 20개 episode만으로 이미 99%에 도달했다. 가까운 쌍에서는 60개까지 늘려도 더 나은 쪽의 검출률이 80%에 못 미쳤다. 물체별 완료 기한을 120초로 늘리면 가까운 쌍에서 30개 episode로 얻은 이진 검정의 검출률은 13%로 내려갔다. 두 검정 사이에는 무엇을 채점하느냐와 어떻게 비교하느냐 두 가지 차이가 함께 있다. [§4.5](https://arxiv.org/pdf/2612.41997v1#page=17)

검정 자체를 살피려면 같은 policy의 기록을 양쪽으로 나눠 보면 된다. SmolVLA에서 effective sample size를 점근적 KS 검정에 그대로 넣자 같은 policy를 비교하면서도 99%의 경우에 차이가 있다고 판정했다. 평균의 분산을 보정한 식을 두 곡선 사이의 최대 간격에 그대로 적용할 근거는 없다. Episode 단위로 permutation을 수행하자 명목 유의수준 5%에서 SmolVLA의 오검출률은 7.5%로 떨어졌다. 실제 여섯 쌍을 cell당 30개 episode에서 비교한 macro-KS 검출률은 Li가 68%, 기존 PhAIL이 90%로 보고했다. 실력이 비슷한 쌍에서 분포를 비교하는 쪽이 유리하다는 결과는 재현됐고, 검출률의 절대 수준은 달랐다. [Table 7과 §4.5](https://arxiv.org/pdf/2612.41997v1#page=19)

**원문 대조.** Fig. 4b의 빨간 곡선은 30개 episode에서 80% 위에 그려져 있다. 여기서는 Table 6과 그 위아래 본문이 공통으로 제시한 42%를 사용했다. Table 5는 열에 따라 추출한 표본이 달라 위 비교는 두 검정에 같은 표본을 쓴 Table 6을 따랐다. [Fig. 4](https://arxiv.org/pdf/2612.41997v1#page=16) [Table 5](https://arxiv.org/pdf/2612.41997v1#page=14) [Table 6](https://arxiv.org/pdf/2612.41997v1#page=17)

### Benchmark에서 어떤 기록을 공개할 수 있을까?

Embodied Evaluation Observatory가 제안한 보고 기준 EEO-ERS 초안은 공개 자료에 따라 effective sample size를 보고하는 방식을 네 단계로 나눈다. **A**는 시행별 결과와 묶음의 식별자, timestamp가 있어 독자가 기한을 바꿔 재계산할 수 있다. **A−**는 묶음별 시행 수와 성공 수만으로 공개된 기한에서 이진 결과의 ICC를 구할 수 있다. **B**에서는 완료율과 시행 수, 묶음 수, 묶음 내 상관을 고려한 표준오차가 있어 사후 추정이 가능하다. **C**에서는 횟수만 알려져 있다. 논문의 예처럼 서로 독립인 30개 episode에서 240개를 채점했다면 독립 시행 30회만큼은 인정할 수 있다. 실제 유효 표본 수가 그보다 얼마나 많은지는 알 수 없다. 이 하한만으로 다음 실험 규모를 정하기도 어렵다. [Tables 9–10](https://arxiv.org/pdf/2612.41997v1#page=23) [Appendix A](https://arxiv.org/pdf/2612.41997v1#page=32)

| 공개 결과 | 평균을 내는 대상 | 자료에서 확인할 수 있는 범위 |
| --- | --- | --- |
| PhAIL v1.0 · 실물 FR3 | 한 policy와 한 물체 종류에서 episode마다 채점한 물체 | A. ρ가 0.198이고 한 번에 여덟 개를 옮기면 240개는 독립 시행 약 100회에 해당한다. [Table 11](https://arxiv.org/pdf/2612.41997v1#page=26) |
| RoboTwin 2.0 · SAPIEN simulation | 양팔 task 50개에서 각각 100회씩 실행한 결과 | A−. Task별 집계에서 ρ가 0.336으로 추정됐다. 전체 평균의 정밀도를 따지면 5,000번의 실행이 독립 시행 약 146회에 해당한다. [§5.1](https://arxiv.org/pdf/2612.41997v1#page=24) |
| RoboDojo-RealEval · 실물 양팔 플랫폼 | Task 18개에서 policy당 각각 10회씩 실행한 결과 | C. 총 180회 가운데 하한은 18회다. 평가를 세 차례 반복해 얻은 산포만으로는 task별 묶음을 반영한 표준오차를 알 수 없다. [§5.1](https://arxiv.org/pdf/2612.41997v1#page=25) |

RoboTwin에서 같은 task를 반복하면 그 task의 성능 추정은 더 정밀해질 수 있다. 그러나 여러 task를 아우르는 성능이 궁금하다면 한 task를 더 돌려도 다음 task에 대해 알 수 있는 것은 적다. 이때는 새로운 task를 추가하는 편이 그 불확실성을 줄이는 데 도움이 된다. [PhAIL이 별도 DROID 연구에서 지시 전체의 성공 여부를 채점하는 방식](/paper/p/2612.16633/)도 비교해 볼 만하다. 이 연구는 실물에서 시험한 266개 task의 4분 내 완료율을 보정하고 각 task에 같은 가중치를 준다. 앞에서 건전지 사례로 계산한 값은 물체별로 점수를 매긴 초기 프로토콜에 해당한다. [§§5.1–5.2](https://arxiv.org/pdf/2612.41997v1#page=26)

## 추가 분석

ρ가 0.20으로 일정하다면 한 episode에서 물체 여덟 개를 평가할 때 유효 표본 수는 8 ÷ 2.4 ≈ 3.33개이고, episode를 아무리 길게 늘려도 다섯 개에 수렴한다. Reset 시간이 물체 네 개를 옮기는 시간과 같다고 가정하면 논문의 비용 모형에서는 한 번에 네 개씩 평가하는 편이 가장 효율적이다. [§4.2](https://arxiv.org/pdf/2612.41997v1#page=11)

**한계(저자).** PhAIL에는 reset 시간이 기록되지 않았고, episode 길이를 바꾸면 ρ도 바뀔 수 있다. [§6](https://arxiv.org/pdf/2612.41997v1#page=28) [ρ를 고정한 가정](https://arxiv.org/pdf/2612.41997v1#page=30)

**확인 제안.** Policy와 물체 종류를 고정한 뒤 네 개와 여덟 개 주문을 무작위로 배정하고, 실패한 실행까지 reset 시간을 기록해 각 주문량에서 따로 추정한 ICC로 시간당 유효 표본 수를 비교할 수 있다.

### 관련 논문

- [REPEAT이 자동 reset과 작업자의 복구를 거친 뒤 다음 큐브 시험을 시작하는 방식](/paper/p/2612.30665/)
