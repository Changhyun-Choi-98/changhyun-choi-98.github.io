---
layout: paper-brief
nav_exclude: true
section: paper
title: "Can an Optimizer Agent Replace a Learning-Rate Sweep? A Diagnostic Study of Agent-in-the-Loop Optimization for VLA Post-Training"
description: "Can a coding agent replace a learning-rate sweep for π0.5? On LIBERO, OPAL fell 14.8–34.8 points short. Scaling up a better-informed agent’s rates cut a 12.1-point gap to 0.2."
paper_id: arxiv:2612.22083
permalink: /paper/p/2612.22083/
comment_id: paper-2612.22083
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Zirui Li", "Ziwei Liu", "Chen Lv"]
affiliations: ["Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.22083v1
aliases: ["OPAL VLA study", "agent-in-the-loop optimization", "Scaled Replay", "OPAL+Info", "learning-rate sweep"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.22083v1
  - label: Code and analysis data
    url: https://github.com/lzrbit/opal-vla-study
  - label: Run records, agent logs and adapters
    url: https://huggingface.co/datasets/lzrbit/opal-vla-study
summary: "A coding agent that rewrote the optimizer during π0.5 post-training ended 14.8–34.8 points below a learning rate found by one sweep on LIBERO. A better-informed version still trailed by 12.1 points over five runs, and replaying its final programs with larger learning rates cut that gap to 0.2."
summary_ko: "π0.5를 학습하는 동안 coding agent가 optimizer를 고치게 하자, sweep 한 번으로 고른 learning rate로 학습했을 때보다 LIBERO success rate가 14.8–34.8%p 낮았다. 정보를 더 준 agent도 다섯 번의 학습에서 평균 12.1%p 뒤졌지만, 그 agent가 남긴 프로그램의 learning rate만 키워 다시 학습하자 차이가 0.2%p로 줄었다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, domain.optimization, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.empirical-analysis, contribution.audit, artifact.evaluation-protocol, artifact.training-recipe, family.vla, agent.code-generation]
featured_tags: [contribution.empirical-analysis, agent.code-generation, modelname.pi0-5, trainstage.post-training, bench.libero]
conditions:
  - label: "Default and Tuned · fixed cosine schedules for LoRA post-training of π0.5 on four LIBERO suites"
    source: "§§3.1–3.2 and 3.5, Tables 1, 3 and 6, PDF pp. 5, 7, 9, 24"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, learning.imitation-learning, trainstage.fine-tuning, trainstage.post-training, adapt.lora, adapt.frozen-backbone, datasource.robot-demonstrations, datasource.simulation-data, bench.libero, evalenv.simulation, scenario.long-horizon, task.pick-and-place, execution.action-chunking, execution.receding-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.training-time]
  - label: "OPAL as released · agent rewrites the optimizer from the default recipe"
    source: "§§2.1, 3.2 and 4, Tables 1 and 3, Figs. 2 and 10, PDF pp. 3, 5–9, 17"
    tags: [methodrole.baseline, modelname.pi0-5, agent.code-generation, trainstage.post-training, adapt.lora, adapt.frozen-backbone, audittarget.model-audit, issue.baseline-fairness, auditoutcome.performance-gap, bench.libero, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, statistics.significance-test, metric.success-rate, metric.training-time]
  - label: "OPAL+Info · success probes, more validation frames, written facts and averaged-weight loss"
    source: "§§3.3 and 4, Table 3, Fig. 7 and Appendix H, PDF pp. 5–6, 8–9, 14, 27–28"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, agent.code-generation, trainstage.post-training, adapt.lora, adapt.frozen-backbone, auditoutcome.performance-gap, bench.libero, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.training-time]
  - label: "Scaled Replay · final OPAL+Info programs rerun without the agent at Tuned's mean learning rate"
    source: "§§3.4, 3.6 and 5.2, Tables 2 and 3, Fig. 7, PDF pp. 6–10, 14"
    tags: [methodrole.ablation, modelname.pi0-5, probe.controlled-ablation, probe.counterfactual-test, trainstage.post-training, adapt.lora, bench.libero, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Program ablation · learning-rate cuts, head rate and weight averaging removed in turn on Spatial seed 0"
    source: "§5.3, Table 4 and Appendix E, PDF pp. 11, 14, 26–27"
    tags: [methodrole.ablation, modelname.pi0-5, probe.controlled-ablation, trainstage.post-training, adapt.lora, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Mid-run signals · held-out flow-matching loss and success of the current weights against the final ranking"
    source: "§§6.1–6.3 and 6.6, Figs. 8 and 9, PDF pp. 12–16"
    tags: [modelname.pi0-5, probe.error-analysis, audittarget.metric-audit, issue.metric-validity, auditoutcome.ranking-reversal, protocol.offline-evaluation, protocol.closed-loop-rollout, exposure.held-out, split.episode-split, bench.libero, evalenv.simulation, metric.success-rate]
  - label: "250-update branches at several learning-rate multiples, and agents that were shown them"
    source: "§§4 and 6.4, Table 5, Appendix D and Tables 8 and 9, PDF pp. 8–9, 14–15, 18, 25–26"
    tags: [methodrole.ablation, modelname.pi0-5, agent.code-generation, probe.counterfactual-test, protocol.offline-evaluation, auditoutcome.negative-result, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "OPAL+Info started from the tuned recipe · no-harm test and replication on new seeds"
    source: "§7, Tables 2 and 3, Fig. 11, PDF pp. 8–9, 16–19"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, agent.code-generation, trainstage.post-training, adapt.lora, adapt.frozen-backbone, auditoutcome.negative-result, issue.reproducibility, bench.libero, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Three unchanged checkpoints evaluated again on the same 500 initial states"
    source: "§3.5 and Appendix B, PDF pp. 7, 24"
    tags: [methodrole.baseline, modelname.pi0-5, probe.re-evaluation, issue.reproducibility, ablation.frozen-policy, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Public release · code, per-episode results, agent logs and LoRA adapters"
    source: "PDF p. 1 links and the repository README, checked 2026-12-15"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.open-data, release.open-weights, access.public-download, repro.per-trial-results, repro.seeds, repro.hyperparameters, repro.evaluation-script]
figures:
  - image: /paper/p/2612.22083/images/opal-study-overview.webp
    alt:
      en: "A training loop in which an LLM agent reads reports and rewrites two programs, next to three diagnostic variants with their learning-rate curves."
      ko: "LLM agent가 report를 읽고 두 프로그램을 고치는 학습 구조와, learning rate 곡선을 곁들인 세 가지 진단 조건."
    caption:
      en: "In (a), reports flow to the agent and its rewrites flow back to updater.py and analysis.py. The closed-loop score at top right stays outside that loop. In (b), compare each solid learning-rate curve with the dashed curve of the swept recipe."
      ko: "(a)에서 report는 agent로 가고, agent가 고친 코드는 updater.py와 analysis.py로 돌아온다. 오른쪽 위의 closed-loop 평가 점수는 이 순환에 들어가지 않는다. (b)에서는 실선으로 그린 learning rate를 sweep으로 고른 점선과 비교한다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.22083v1#page=2
  - image: /paper/p/2612.22083/images/opal-run-decisions.webp
    alt:
      en: "Quoted agent decisions above curves of validation loss and learning rate, with final success bars for Default, OPAL and Tuned."
      ko: "Agent의 결정 문구, validation loss와 learning rate 곡선, Default·OPAL·Tuned의 최종 success rate 막대."
    caption:
      en: "Follow the triangles down through both plots. The orange loss curve in (a) is the lowest for much of the run. In (b), two cuts bring the solid orange rate below the gray default. Panel (c) shows where the three runs finish."
      ko: "위쪽 삼각형에서 아래로 내려가며 읽는다. (a)의 주황색 loss는 학습 전반부 내내 가장 낮은 편이다. (b)에서는 두 번 줄인 뒤 주황색 실선이 회색 Default보다 아래로 내려간다. (c)는 세 학습의 최종 성적이다."
    locator: "Fig. 10 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.22083v1#page=17
  - image: /paper/p/2612.22083/images/opal-scaled-replay.webp
    alt:
      en: "Success differences from the tuned run for five seeds, before and after rescaling the agent's program, with pooled intervals."
      ko: "다섯 학습에서 agent 프로그램의 learning rate를 키우기 전과 후의 success rate 차이, 그리고 합산 구간."
    caption:
      en: "The dashed line marks the tuned run on the same seed. Each gray arrow goes from the online agent in red to its rescaled replay in blue. In the pooled row the thick bar covers episodes and the thin line covers variation between runs."
      ko: "점선은 같은 seed로 학습한 Tuned의 성적이다. 회색 화살표는 빨간색 온라인 agent에서 파란색 재실행으로 향한다. 맨 아래 합산 행의 굵은 막대는 episode 단위, 가는 선은 학습 단위의 95% 구간이다."
    locator: "Fig. 7 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.22083v1#page=14
  - image: /paper/p/2612.22083/images/opal-midrun-evidence.webp
    alt:
      en: "Agent decisions, learning rates, validation loss, mid-run success and short branches on one update axis, beside final success by suite."
      ko: "Agent의 결정 시점, learning rate, validation loss, 학습 도중의 success rate, 짧은 분기 실험을 같은 update 축에 놓고 suite별 최종 성적을 곁들인 그림."
    caption:
      en: "Read down a vertical line at 2k updates. Validation loss and Object success both favor the smaller rate there. The eight tall ticks in the top row show that this agent made all its program changes before 2.3k."
      ko: "2k update 지점에서 세로로 내려가며 읽으면 validation loss와 Object의 success rate가 모두 작은 learning rate 편이다. 맨 윗줄의 긴 눈금 여덟 개를 보면 이 agent는 2.3k 이전에 프로그램 수정을 모두 마쳤다."
    locator: "Fig. 8 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.22083v1#page=15
---

## At a Glance

- **Problem.** Fine-tuning a pretrained robot policy depends heavily on the learning rate, and a sweep repeats the whole run for every candidate. OPAL offers to skip that by letting a coding agent rewrite the optimizer while the model trains.
- **Contribution.** The authors run the unmodified OPAL package on π0.5 and compare it with one learning-rate sweep done on a single LIBERO suite. Every final policy in a suite faces the same 500 simulated starting states.
- **Novelty.** They take the optimizer program an agent ends with, multiply all its learning rates by one constant and train again without the agent. This separates the size of the learning rate from everything else the agent chose.
- **Evidence.** OPAL finished 14.8–34.8 percentage points below the swept rate. A version with more information trailed by 12.1 points over five runs, and the rescaled replays of its programs trailed by 0.2.
- **Limitation.** The study covers one policy, one simulated benchmark, LoRA and 6,000 updates. LIBERO-10 stayed 6.4 points short after rescaling, and the authors call that suite inconclusive.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Question and Controls

### What the agent reads and what it can change

Each run starts from the released π0.5 base checkpoint and learns from demonstrations of ten tasks in one LIBERO suite. The vision-language model stays frozen. Training updates LoRA adapters, small matrices added to the attention and feed-forward layers of the action expert, together with the action and time projections. That is about 16.0 million parameters. The loss is flow matching on chunks of ten actions, and the policy executes five before planning again. All scoring happens in the LIBERO simulator. The paper neither names the robot arm nor lists the policy’s camera inputs. [§3.1](https://arxiv.org/pdf/2612.22083v1#page=5)

Every run lasts 6,000 updates at batch size 16. The learning rate climbs linearly for 500 updates and then follows a cosine down to a tenth of its peak. The peak is the number in dispute. The default recipe uses 10⁻⁴. [§3.1](https://arxiv.org/pdf/2612.22083v1#page=5)

OPAL puts two programs under the agent's control. `updater.py` turns gradients into weight updates, so it sets learning rates, the schedule, parameter groups, clipping and weight averaging. `analysis.py` computes the report the agent will read next. Training pauses 46 or 47 times, more often near the start, and the agent may rewrite either file. It reads training loss, its own diagnostics and the loss on held-out demonstrations. The success rate that will judge the run never reaches it. The agent is Claude Opus 5.5 on three suites and gpt-6-astra on Goal. [§2.1](https://arxiv.org/pdf/2612.22083v1#page=3) · [§3.2](https://arxiv.org/pdf/2612.22083v1#page=5)

### One run, from the first decision to the final score

Take OPAL on LIBERO-Spatial with training seed 1. It starts at the default peak of 10⁻⁴. The sweep had settled on a peak eight times higher, and the agent is not told.

1. **Update 50.** Gradients on the LoRA weights keep pointing the same way, and the agent concludes that the rate is too low. A LoRA adapter is a product of two matrices, A and B. The agent raises the peak for B to 2.5 × 10⁻⁴ and leaves A at 10⁻⁴. The direction is right and the step is far too small. At update 150 it halves the rate of the action and time projections, reading their remaining updates as noise.
2. **Update 1,850.** Validation loss has been flat for two readings, which was the agent's own condition for decaying early. It halves both LoRA rates. The next reading is 0.0125 lower, a bigger drop than it had predicted.
3. **Update 2,250.** Taking that drop as confirmation, it multiplies every rate by 0.7. None of the remaining 26 decisions changes a program.

The two cuts undo the early increase. For the B matrices, 2.5 × 0.5 × 0.7 leaves 0.875 of the default peak, and the authors' released log puts the rate at 83–88% of the default schedule from then on (my calculation). [Figs. 2](https://arxiv.org/pdf/2612.22083v1#page=6) and [10](https://arxiv.org/pdf/2612.22083v1#page=17) · [Logged rates](https://github.com/lzrbit/opal-vla-study/blob/ddea669e64258b32480a466b452091ae9a7d60f8/analysis/data/curves.json)

By the signal it was reading, each cut worked. From update 484 to 3,673 its validation loss was below that of the swept recipe at all 14 checks. Then the order reversed, and it was higher at all ten later ones. The agent could not see that reversal, because it only ever had its own curve. It ended with a loss 0.007 above the swept recipe and succeeded on 41.4% of 500 episodes. The default recipe reached 40.4% and the swept one 76.2%. [§6.2](https://arxiv.org/pdf/2612.22083v1#page=12) · [Fig. 10](https://arxiv.org/pdf/2612.22083v1#page=17)

{% assign decisions = page.figures[1] %}
{% include paper-figure.html figure=decisions lang="en" %}

### Changing only the size of the learning rate

That run has several possible explanations. The agent may have lacked information, set up the wrong parameter groups, cut at the wrong time, or simply used rates that were too small. The authors built conditions to tell these apart. [Table 1](https://arxiv.org/pdf/2612.22083v1#page=7)

| Condition | Starting point | What happens during training |
| --- | --- | --- |
| Default | Cosine, peak 10⁻⁴ | Nothing is adjusted |
| Tuned | Cosine, peak 8 × 10⁻⁴ | Nothing is adjusted. The peak had the lowest final validation loss of six tried on Spatial seed 0 and is reused on every suite |
| OPAL | Default | The agent rewrites both programs |
| OPAL+Info | Default | The agent also sees success on 80 separate episodes, 2,048 validation frames instead of 256, a written note that gains right after a rate cut can mislead, and the loss of averaged weights |
| Scaled Replay | The final OPAL+Info program | No agent. Every learning rate is multiplied by one constant |
| OPAL+Info (tuned start) | Tuned | The better-informed agent takes over from the swept recipe |

Scaled Replay keeps the shape of the agent's schedule, the ratios between parameter groups, the clipping and the averaging. The constant makes the mean LoRA rate over the run equal to Tuned's. On Spatial seed 1 the better-informed agent had reached 63.0%. Its program needs a factor of 2.119, and the replay reaches 74.2% against Tuned's 76.2%. The other factors are 1.723 and 2.157 on Spatial seeds 0 and 2, 3.75 on Object and 2.127 on LIBERO-10. [§3.4](https://arxiv.org/pdf/2612.22083v1#page=6)

The rule for reading this test was written down first. If the five replays together landed no more than 2 points below Tuned, with no significant difference, the size of the learning rate would count as the main cause. These rules sat in the authors' working notes, not a public registry. [§3.6](https://arxiv.org/pdf/2612.22083v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.22083v1#page=8)

## Findings

### What one multiplier recovers

Each cell below is one training run scored on 500 simulated episodes, 50 fixed starting states for each of ten tasks. Every run in a row shares a training seed, so compare across. [Table 3](https://arxiv.org/pdf/2612.22083v1#page=9)

| Success rate, % | Default | OPAL | OPAL+Info | Scaled Replay | Tuned |
| --- | ---: | ---: | ---: | ---: | ---: |
| Spatial s0† | 32.2 | 45.6 | 71.2 | 72.0 | 71.4 |
| Spatial s1 | 40.4 | 41.4 | 63.0 | 74.2 | 76.2 |
| Spatial s2 | 36.6 | 57.4 | 56.4 | 73.8 | 72.2 |
| Object s0 | 52.2 | 64.4 | 66.0 | 85.2 | 80.0 |
| LIBERO-10 s0† | 17.0 | 17.8 | 21.2 | 32.2 | 38.6 |
| Goal s0 | 55.6 | 56.4 | agent lost | not run | 73.0 |

† Seeds used while developing OPAL+Info.

OPAL+Info matches Tuned on one development seed and falls 13.2–17.4 points short on the other four runs. Pooled, it trails by 12.1 points. With the multiplier the pooled difference is −0.2 points, with a 95% interval of −2.1 to +1.7 over 2,500 paired episodes, which meets the rule. The development seeds are not what closes the gap. On the three other runs the average difference moves from −14.3 to +1.6 points (my calculation from Table 3). [§5.2](https://arxiv.org/pdf/2612.22083v1#page=10)

{% assign replay = page.figures[2] %}
{% include paper-figure.html figure=replay lang="en" %}

So the agent's other choices roughly cancel out on average. They are not all harmless. The authors also took apart one OPAL program from a Spatial seed 0 run that had started at 4 × 10⁻⁴. Removing its three mid-run cuts gained 12.8 points, while removing the weight averaging the agent had added lost 8.0. [Table 4](https://arxiv.org/pdf/2612.22083v1#page=14)

Three details limit how far the −0.2 can be pushed. First, five runs are few. Treating each run as one observation widens the interval to −5.6 to +5.2 points, and LIBERO-10 alone remains 6.4 below. Scoring an unchanged checkpoint twice already moved results by 0.6–2.2 points. Second, a replay uses the final program from update 0, while the online run began with earlier versions. Four OPAL programs replayed with no scaling scored 0.4–10.2 points below their online runs. OPAL+Info programs were never replayed unscaled, so the 11.9-point gain over the online agent mixes the multiplier with that effect. The authors point out that this effect, where measured, never favored the replay. Third, size does not explain every run. A fixed schedule at 4 × 10⁻⁴ has nearly the same mean rate as OPAL+Info, yet OPAL+Info lands 6.6 points above it on Spatial seed 0 and 8.0 and 12.2 below it on seeds 1 and 2. [§§5.1–5.2](https://arxiv.org/pdf/2612.22083v1#page=10) · [Appendix B](https://arxiv.org/pdf/2612.22083v1#page=24)

Most of the LIBERO-10 shortfall sits on one task. Tuned solved task 7 in 28 of 50 episodes on seed 0, and no other method passed 12. A second Tuned seed solved 15, and the replay there trailed by 2.4 points. The authors need more seeds to say whether the tuned recipe has something the agent's program lacks. [§7](https://arxiv.org/pdf/2612.22083v1#page=19) · [Table 7](https://arxiv.org/pdf/2612.22083v1#page=25)

### Why extra information still pointed to a smaller rate

Lowering the learning rate quiets the noise in the weights. Loss and success can improve soon after a cut, whether or not the finished model will be better. Choices judged by their near-term effect therefore drift toward rates that are too small, a problem known as short-horizon bias. Much of the payoff from a large rate arrives late, as the schedule winds down. On seed 0 of each suite, Tuned gained 8.4–33.0 points in its last 2,000 updates. [§§6.1–6.3](https://arxiv.org/pdf/2612.22083v1#page=12)

| Signal during training | What it suggested | How the runs ended |
| --- | --- | --- |
| Validation loss, seed 0 of each suite | At update 2,000 Tuned's loss was above Default's on all four suites. It stayed below for good only after update 3,100–4,120 | Tuned beat Default by 17.4–39.2 points |
| Success of the current weights, Object seed 0 | OPAL led Tuned 42.0% to 22.0% at update 2,000 and 55.5% to 47.0% at 4,000 | Tuned finished at 80.0%, OPAL at 64.4% |
| Trial branches of 250 updates, Spatial seed 0 | From Default, doubling the rate clearly helped only at update 500, and a jump to ×8 there diverged. From Tuned at update 500, halving looked best | ×8 the default was the best rate in the sweep |
| Loss of averaged weights, LIBERO-10 | Ranked Tuned above OPAL at all 11 checks up to update 3,779, while the ordinary loss ranked them the other way each time | Tuned finished at 38.6%, OPAL at 17.8% |

Sources: [Fig. 9](https://arxiv.org/pdf/2612.22083v1#page=16), [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13), [Table 5](https://arxiv.org/pdf/2612.22083v1#page=18), [Table 8](https://arxiv.org/pdf/2612.22083v1#page=25) and [§6.6](https://arxiv.org/pdf/2612.22083v1#page=15).

Mid-run success is not always wrong. On Spatial it already matched the final order at update 2,000, so an agent cannot know in advance when to trust it. Averaged weights ranked the two LIBERO-10 schedules correctly throughout, and that took two long trajectories to compare. An agent inside a run has one. Its only affordable comparison is a short branch, which brings the bias back. [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13) · [§6.6](https://arxiv.org/pdf/2612.22083v1#page=16)

The OPAL+Info run on Object shows how this plays out. The prompt had warned the agent that success right after a cut says little about the final result. At update 600 it still wrote a rule to start the decay sooner whenever the loss of the averaged weights was more than 0.01 below that of the current ones. The start moved from update 4,000 to 3,500, 3,000 and then 2,450. Probe success climbed from 17.5% to 46% and 65% once the decay began, and the agent concluded that an even earlier decay might have been better. That run finished 14.0 points below Tuned. [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13) · [Prompt text, Appendix H](https://arxiv.org/pdf/2612.22083v1#page=27)

{% assign signals = page.figures[3] %}
{% include paper-figure.html figure=signals lang="en" %}

The same group met a related mismatch in its earlier PACE study. There [an agent limited to training telemetry wrote weight patches that lowered the loss and never finished the new task](/paper/p/2612.14682/). In that case the loss hid which object the robot would move. Here it hides how a run will end after its learning rate has decayed. [§2.2](https://arxiv.org/pdf/2612.22083v1#page=4)

### Does the agent help from the right starting point?

The agent was also handed the swept recipe. Over three planned runs it finished 1.1 points below Tuned (p = 0.43), which passed the no-harm rule. That average hides an 8.0-point loss on LIBERO-10 and a 5.8-point gain on Object. The authors then asked the Object gain to repeat on two new seeds, and it came back as +0.4 and −3.2. The 5.2-point lead of the Object replay faded in the same way, to +1.2 and −0.2. The agent also kept turning rates down. On Spatial seed 1 its mean LoRA rate fell to 74% of Tuned's, missing a separate 80% check. Against Scaled Replay on the same five suite and seed pairs, the live agent was 0.8 points lower, with an interval of −2.5 to +0.9 in an exploratory comparison. Watching the run added nothing measurable over a fixed program from an earlier one. [§7](https://arxiv.org/pdf/2612.22083v1#page=16) · [Fig. 11](https://arxiv.org/pdf/2612.22083v1#page=18)

The sweep cost about as much as three agent runs. A fixed run takes about 3.7 hours on one A100, so six of them come to about 22 GPU-hours, spent once and reused on three more suites. Agent runs with a GPU to themselves took 6.4–7.4 hours each. [§8](https://arxiv.org/pdf/2612.22083v1#page=20)

## Further Analysis

The replay is worth borrowing whenever an agent tunes training. Rescaling its final program to the baseline's mean rate shows whether the structure it wrote adds anything. It is a diagnosis and not a shortcut, since the constant comes from the sweep the agent was meant to replace.

**Limitation (authors).** Full fine-tuning, real-robot data, other policies and longer runs may behave differently, and they expect longer runs to suit the agent better. Agent randomness is not separated from the training seed, and the peak was not chosen fully blind to success rates. [§9](https://arxiv.org/pdf/2612.22083v1#page=20)

**Proposed check.** Replay the three OPAL+Info programs from outside development (Spatial seeds 1 and 2, Object seed 0) with a multiplier of 1 and score them on the same 500 states as the scaled versions. The difference between the two replays would isolate the size of the learning rate. Training would take about 11 GPU-hours at the paper's 3.7 hours per run (my estimate).

### Related Papers

- [How a language model edits locomotion weights without gradients](/paper/p/2612.14417/)
- [How WorldEdit tests which policy weights to change](/paper/p/2612.21440/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Pretrained robot policy를 fine-tuning한 결과는 learning rate에 크게 좌우된다. Sweep을 하려면 후보 값마다 학습을 처음부터 다시 해야 한다. OPAL은 학습하는 동안 coding agent가 optimizer 코드를 고치게 해서 이 과정을 생략하려 한다.
- **기여.** 저자들은 OPAL 공식 패키지를 그대로 π0.5에 적용하고, LIBERO suite 한 곳에서 한 번 수행한 learning-rate sweep과 비교했다. 같은 suite의 최종 policy는 모두 똑같은 초기 상태 500개에서 평가했다.
- **Novelty.** Agent가 마지막에 남긴 optimizer 프로그램을 가져와 모든 learning rate에 상수 하나를 곱한 뒤 agent 없이 다시 학습한다. 이렇게 하면 learning rate의 크기가 미친 영향과 agent가 내린 나머지 결정의 영향을 나눌 수 있다.
- **검증.** OPAL의 success rate는 sweep으로 고른 learning rate를 썼을 때보다 14.8–34.8%p 낮았다. 정보를 더 준 agent도 다섯 번의 학습에서 평균 12.1%p 뒤졌고, 그 프로그램의 learning rate를 키워 다시 학습하자 차이는 0.2%p였다.
- **한계.** Policy 하나와 시뮬레이션 benchmark 하나에서 LoRA로 6,000 update를 학습한 결과다. LIBERO-10은 learning rate를 키운 뒤에도 6.4%p 낮았고, 저자들은 이 suite에 대해 결론을 내리지 않았다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 연구 질문과 통제 조건

### Agent가 읽는 정보와 고칠 수 있는 코드

모든 학습은 공개된 π0.5 base checkpoint에서 출발해 LIBERO suite 하나에 속한 10개 task의 시연을 배운다. Vision-language model은 고정한다. 학습하는 부분은 action expert의 attention·feed-forward 층에 붙인 작은 행렬인 LoRA adapter와, action·time projection이다. 파라미터는 약 1,600만 개다. Loss는 action 10개를 묶은 chunk에 대한 flow matching이고, policy는 그중 5개를 실행한 뒤 다시 계획한다. 평가는 모두 LIBERO 시뮬레이터에서 했다. 로봇 팔의 기종과 policy에 들어가는 카메라 입력은 논문에 나오지 않는다. [§3.1](https://arxiv.org/pdf/2612.22083v1#page=5)

학습 길이는 batch size 16으로 6,000 update다. Learning rate는 처음 500 update 동안 직선으로 올라갔다가 cosine 곡선을 따라 최고값의 10분의 1까지 내려온다. 이 연구가 따지는 것은 그 최고값(peak)을 얼마로 두느냐다. 기본 설정은 10⁻⁴다. [§3.1](https://arxiv.org/pdf/2612.22083v1#page=5)

OPAL에서 agent가 고칠 수 있는 프로그램은 두 개다. `updater.py`는 gradient를 weight update로 바꾸는 코드라서 learning rate, schedule, 파라미터 그룹, clipping, weight averaging을 모두 여기서 정한다. `analysis.py`는 agent가 다음 차례에 읽을 report를 계산한다. 학습은 46–47번 멈추며 초반에 더 자주 멈춘다. 그때마다 agent는 두 파일을 고치거나 그대로 둔다. 판단 근거는 training loss, 자기가 만든 진단 값, 따로 떼어 둔 시연에서 잰 validation loss다. 학습이 끝난 뒤 성적을 매길 success rate는 agent에게 알려 주지 않는다. Agent로는 세 suite에서 Claude Opus 5.5를, Goal에서 gpt-6-astra를 썼다. [§2.1](https://arxiv.org/pdf/2612.22083v1#page=3) · [§3.2](https://arxiv.org/pdf/2612.22083v1#page=5)

### 한 번의 학습을 첫 결정부터 최종 성적까지 따라가면

LIBERO-Spatial을 training seed 1로 학습한 OPAL을 보자. 기본값인 peak 10⁻⁴에서 출발한다. Sweep에서 고른 peak는 이보다 8배 크지만 agent는 그 사실을 모른다.

1. **50번째 update.** LoRA weight의 gradient가 매번 같은 방향을 가리키자 agent는 learning rate가 너무 작다고 판단한다. LoRA를 이루는 두 행렬 중 B의 peak를 2.5 × 10⁻⁴로 올리고 A는 10⁻⁴로 둔다. 방향은 맞았지만 필요한 폭에는 한참 못 미쳤다. 150번째 update에서는 action·time projection에 남은 변화가 대부분 noise라고 보고 그쪽 learning rate를 절반으로 낮춘다.
2. **1,850번째 update.** Validation loss가 두 번 연달아 제자리에 머문다. Agent가 decay를 앞당기겠다고 스스로 정해 둔 조건이다. A와 B의 learning rate를 모두 절반으로 줄이자 다음 측정값이 0.0125 내려갔다. Agent가 예상한 것보다 큰 폭이었다.
3. **2,250번째 update.** 이 하락을 보고 판단이 맞았다고 여긴 agent는 모든 learning rate에 0.7을 곱한다. 남은 26번의 결정에서는 프로그램을 한 번도 고치지 않았다.

두 번 줄이면서 초반에 올려 둔 폭은 모두 사라졌다. B 행렬의 learning rate는 2.5 × 0.5 × 0.7, 곧 기본값의 0.875배가 된다. 저자들이 공개한 로그로 계산해 봐도 이후 값은 기본 schedule의 83–88%였다(필자의 계산). [Fig. 2](https://arxiv.org/pdf/2612.22083v1#page=6) · [Fig. 10](https://arxiv.org/pdf/2612.22083v1#page=17) · [Learning rate 로그](https://github.com/lzrbit/opal-vla-study/blob/ddea669e64258b32480a466b452091ae9a7d60f8/analysis/data/curves.json)

Agent가 보던 신호만 놓고 보면 두 번 모두 옳은 결정이었다. 484번째부터 3,673번째 update까지 14번 잰 validation loss가 전부 sweep으로 고른 설정보다 낮았다. 그 뒤로는 순서가 뒤집혀 나머지 10번은 모두 더 높았다. Agent는 자기 학습의 곡선만 볼 수 있으므로 역전이 일어난 줄 모른다. 최종 loss는 sweep 쪽보다 0.007 높았고, 500회 평가에서 success rate는 41.4%였다. 아무것도 조정하지 않은 기본 설정이 40.4%, sweep으로 고른 설정이 76.2%다. [§6.2](https://arxiv.org/pdf/2612.22083v1#page=12) · [Fig. 10](https://arxiv.org/pdf/2612.22083v1#page=17)

{% assign decisions = page.figures[1] %}
{% include paper-figure.html figure=decisions lang="ko" %}

### Learning rate의 크기만 바꿔 보는 방법

이 결과만으로는 원인을 알 수 없다. 정보가 모자랐을 수도 있고, 파라미터 그룹을 잘못 나눴거나 줄이는 시점이 나빴을 수도 있으며, 단순히 learning rate가 작았을 수도 있다. 저자들은 이를 가려내려고 다음 조건을 비교했다. [Table 1](https://arxiv.org/pdf/2612.22083v1#page=7)

| 조건 | 출발점 | 학습 중에 하는 일 |
| --- | --- | --- |
| Default | Cosine, peak 10⁻⁴ | 조정하지 않는다 |
| Tuned | Cosine, peak 8 × 10⁻⁴ | 조정하지 않는다. Spatial seed 0에서 시험한 여섯 값 중 최종 validation loss가 가장 낮은 peak를 모든 suite에 그대로 쓴다 |
| OPAL | Default | Agent가 두 프로그램을 고친다 |
| OPAL+Info | Default | Agent에게 별도 80 episode의 success rate, 256장에서 2,048장으로 늘린 validation frame, learning rate를 낮춘 직후의 개선은 믿기 어렵다는 설명, 평균 낸 weight의 loss를 추가로 준다 |
| Scaled Replay | OPAL+Info의 최종 프로그램 | Agent 없이 모든 learning rate에 상수 하나를 곱해 학습한다 |
| OPAL+Info (tuned start) | Tuned | 정보를 더 받은 agent가 sweep으로 고른 설정에서 시작한다 |

Scaled Replay는 agent가 만든 schedule의 모양, 파라미터 그룹 사이의 비율, clipping, weight averaging을 그대로 둔다. 곱하는 상수는 학습 전체의 평균 LoRA learning rate가 Tuned와 같아지도록 정한다. Spatial seed 1에서 OPAL+Info는 63.0%를 기록했다. 이 프로그램에는 2.119를 곱해야 했고, 다시 학습한 결과는 74.2%로 Tuned의 76.2%에 가까워졌다. 나머지 상수는 Spatial seed 0과 2에서 1.723과 2.157, Object에서 3.75, LIBERO-10에서 2.127이다. [§3.4](https://arxiv.org/pdf/2612.22083v1#page=6)

판정 기준은 결과를 보기 전에 적어 두었다. 다섯 번의 재실행을 합친 성적이 Tuned보다 2%p 넘게 낮지 않고 차이도 유의하지 않으면 learning rate의 크기를 주된 원인으로 본다는 규칙이다. 다만 공개 등록소가 아니라 저자들의 작업 노트에 적은 기준이다. [§3.6](https://arxiv.org/pdf/2612.22083v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.22083v1#page=8)

## 실험 결과

### 상수 하나로 되찾은 성능

아래 표의 한 칸은 학습 한 번의 결과다. Task 10개마다 고정된 초기 상태 50개를 써서 시뮬레이션 500 episode로 평가했다. 같은 행은 training seed가 같으므로 좌우로 비교하면 된다. [Table 3](https://arxiv.org/pdf/2612.22083v1#page=9)

| Success rate (%) | Default | OPAL | OPAL+Info | Scaled Replay | Tuned |
| --- | ---: | ---: | ---: | ---: | ---: |
| Spatial s0† | 32.2 | 45.6 | 71.2 | 72.0 | 71.4 |
| Spatial s1 | 40.4 | 41.4 | 63.0 | 74.2 | 76.2 |
| Spatial s2 | 36.6 | 57.4 | 56.4 | 73.8 | 72.2 |
| Object s0 | 52.2 | 64.4 | 66.0 | 85.2 | 80.0 |
| LIBERO-10 s0† | 17.0 | 17.8 | 21.2 | 32.2 | 38.6 |
| Goal s0 | 55.6 | 56.4 | agent 중단 | 실험 없음 | 73.0 |

† OPAL+Info를 개발할 때 사용한 seed.

OPAL+Info가 Tuned와 비슷했던 곳은 개발에 쓴 Spatial seed 0뿐이다. 나머지 네 번은 13.2–17.4%p 낮았고, 다섯 번을 합치면 12.1%p 차이다. 상수를 곱해 다시 학습하자 합산 차이는 −0.2%p가 됐다. 짝지은 2,500 episode로 구한 95% 구간은 −2.1~+1.7%p로, 미리 정한 기준을 충족했다. 개발용 seed 덕분에 나온 결과도 아니다. 이를 뺀 세 번만 평균하면 차이가 −14.3%p에서 +1.6%p로 바뀐다(Table 3으로 필자가 계산). [§5.2](https://arxiv.org/pdf/2612.22083v1#page=10)

{% assign replay = page.figures[2] %}
{% include paper-figure.html figure=replay lang="ko" %}

Agent가 내린 나머지 결정의 득실은 평균적으로 거의 상쇄된 셈이다. 하나하나가 모두 무해했다는 뜻은 아니다. 저자들은 Spatial seed 0에서 peak 4 × 10⁻⁴로 시작했던 OPAL 프로그램 하나도 뜯어봤다. 학습 중간에 learning rate를 낮춘 결정 세 번을 없애자 12.8%p가 올랐고, agent가 넣은 weight averaging을 빼자 8.0%p가 떨어졌다. [Table 4](https://arxiv.org/pdf/2612.22083v1#page=14)

−0.2%p를 해석할 때는 세 가지를 함께 봐야 한다. 첫째, 학습 횟수가 다섯 번뿐이다. 학습 한 번을 관측값 하나로 치면 95% 구간이 −5.6~+5.2%p로 넓어지고, LIBERO-10은 따로 보면 여전히 6.4%p 낮다. 똑같은 checkpoint를 다시 평가하기만 해도 점수가 0.6–2.2%p 움직였다. 둘째, 재실행은 최종 프로그램을 첫 update부터 쓰지만 원래 학습은 그 이전 버전으로 시작했다. 상수를 곱하지 않고 재실행한 OPAL 프로그램 네 개는 원래 학습보다 0.4–10.2%p 낮게 나왔다. OPAL+Info 프로그램은 상수 없이 재실행한 적이 없어서, 원래 학습보다 11.9%p 오른 결과에는 상수의 효과와 재실행의 영향이 섞여 있다. 저자들은 측정한 범위에서 재실행이 유리하게 작용한 적은 없다고 설명한다. 셋째, 크기만으로 설명되지 않는 학습도 있다. Peak를 4 × 10⁻⁴로 고정한 schedule은 평균 learning rate가 OPAL+Info와 비슷하다. 그런데 OPAL+Info의 성적은 이보다 Spatial seed 0에서 6.6%p 높고, seed 1과 2에서는 8.0%p와 12.2%p 낮았다. [§§5.1–5.2](https://arxiv.org/pdf/2612.22083v1#page=10) · [Appendix B](https://arxiv.org/pdf/2612.22083v1#page=24)

LIBERO-10의 차이는 대부분 task 하나에서 나왔다. Seed 0의 Tuned는 task 7을 50회 중 28회 성공했고, 다른 방법은 모두 12회 이하였다. 새 seed로 학습한 Tuned는 15회 성공했고, 같은 seed의 Scaled Replay는 전체 success rate가 그보다 2.4%p 낮았다. Sweep으로 고른 설정에만 있는 장점인지 판단하려면 seed가 더 필요하다는 것이 저자들의 결론이다. [§7](https://arxiv.org/pdf/2612.22083v1#page=19) · [Table 7](https://arxiv.org/pdf/2612.22083v1#page=25)

### 정보를 더 줘도 작은 learning rate를 고른 이유

Learning rate를 낮추면 weight에 섞인 noise가 줄어든다. 그래서 최종 모델이 나아질지와 상관없이 직후의 loss와 success rate가 좋아질 수 있다. 눈앞의 변화만 보고 고르면 지나치게 작은 learning rate로 기울게 되는데, 이를 short-horizon bias라고 부른다. 큰 learning rate의 이득은 상당 부분 schedule이 끝을 향해 내려갈 때에야 나타난다. Suite마다 seed 0의 Tuned는 마지막 2,000 update 동안 success rate가 8.4–33.0%p 올랐다. [§§6.1–6.3](https://arxiv.org/pdf/2612.22083v1#page=12)

| 학습 중 볼 수 있는 신호 | 신호가 가리킨 쪽 | 학습이 끝난 뒤 |
| --- | --- | --- |
| Validation loss, 각 suite의 seed 0 | 2,000 update에서는 네 suite 모두 Tuned의 loss가 Default보다 높았다. 계속 더 낮게 유지된 것은 3,100–4,120 update 이후다 | Tuned가 Default보다 17.4–39.2%p 높았다 |
| 현재 weight의 success rate, Object seed 0 | OPAL이 Tuned를 2,000 update에서 42.0% 대 22.0%, 4,000에서 55.5% 대 47.0%로 앞섰다 | Tuned 80.0%, OPAL 64.4% |
| 250 update만 시험하는 분기, Spatial seed 0 | Default에서는 500 update 시점에만 2배가 뚜렷하게 나았고, 그 자리에서 곧바로 8배로 올린 분기는 발산했다. Tuned의 500 update에서는 절반으로 줄인 쪽이 가장 좋아 보였다 | Sweep에서 가장 좋은 값은 기본의 8배였다 |
| 평균 낸 weight의 loss, LIBERO-10 | 3,779 update까지 11번 모두 Tuned를 OPAL보다 좋게 평가했다. 일반 validation loss는 매번 반대였다 | Tuned 38.6%, OPAL 17.8% |

출처: [Fig. 9](https://arxiv.org/pdf/2612.22083v1#page=16), [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13), [Table 5](https://arxiv.org/pdf/2612.22083v1#page=18), [Table 8](https://arxiv.org/pdf/2612.22083v1#page=25), [§6.6](https://arxiv.org/pdf/2612.22083v1#page=15).

학습 도중의 success rate가 늘 틀리는 것은 아니다. Spatial에서는 2,000 update 때의 순위가 최종 순위와 같았다. 문제는 언제 믿어도 되는지 agent가 미리 알 수 없다는 점이다. 평균 낸 weight의 loss는 LIBERO-10의 두 schedule을 줄곧 맞게 가려냈지만, 그러려면 긴 학습 두 개를 나란히 비교해야 한다. 학습 안에 있는 agent에게는 자기 학습 하나밖에 없다. 도중에 해 볼 만한 비교는 짧은 분기 정도이고, 그러면 작은 learning rate로 기우는 문제가 되풀이된다. [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13) · [§6.6](https://arxiv.org/pdf/2612.22083v1#page=16)

Object를 학습한 OPAL+Info에서 이 문제가 그대로 드러난다. 프롬프트에는 learning rate를 낮춘 직후의 success rate로는 최종 결과를 알기 어렵다는 설명이 들어 있었다. 그런데도 agent는 600번째 update에서, 평균 낸 weight의 loss가 현재 weight보다 0.01 넘게 낮으면 decay를 앞당긴다는 규칙을 만들었다. 시작 시점은 4,000에서 3,500, 3,000, 2,450으로 당겨졌다. Decay가 시작되자 중간 평가의 success rate가 17.5%에서 46%, 65%로 올랐고, agent는 더 일찍 시작했어도 좋았겠다고 정리했다. 이 학습의 최종 성적은 Tuned보다 14.0%p 낮았다. [§6.3](https://arxiv.org/pdf/2612.22083v1#page=13) · [프롬프트 전문, Appendix H](https://arxiv.org/pdf/2612.22083v1#page=27)

{% assign signals = page.figures[3] %}
{% include paper-figure.html figure=signals lang="ko" %}

같은 연구진의 앞선 연구 PACE에서도 비슷한 어긋남이 있었다. [Training 로그만 본 agent가 만든 weight patch는 loss를 낮추고도 새 task를 한 번도 완수하지 못했다](/paper/p/2612.14682/). 그때는 로봇이 어느 물체를 옮길지가 loss에 드러나지 않았다. 이번 연구에서는 learning rate가 다 내려간 뒤의 성적이 학습 도중의 loss에 드러나지 않는다. [§2.2](https://arxiv.org/pdf/2612.22083v1#page=4)

### 알맞은 learning rate에서 시작하면 agent가 더 올릴 수 있을까

저자들은 sweep으로 고른 설정을 agent에게 넘겨 보기도 했다. 미리 계획한 세 번의 학습을 합치면 Tuned보다 1.1%p 낮았고(p = 0.43), 해가 되지 않는다는 기준은 통과했다. 다만 이 평균에는 LIBERO-10의 8.0%p 손실과 Object의 5.8%p 이득이 섞여 있다. 저자들은 Object의 이득이 새 seed 두 개에서도 나오는지 확인했는데 결과는 +0.4%p와 −3.2%p였다. Object에서 Scaled Replay가 거둔 5.2%p의 이득도 새 seed에서는 +1.2%p와 −0.2%p에 그쳤다. Agent는 여기서도 learning rate를 낮추곤 했다. Spatial seed 1에서는 평균 LoRA learning rate가 Tuned의 74%로 내려가 80% 이상이어야 한다는 별도 기준에 못 미쳤다. 같은 suite와 seed 다섯 쌍에서 Scaled Replay와 비교한 탐색적 분석에서는 agent 쪽이 0.8%p 낮았고 95% 구간은 −2.5~+0.9%p였다. 앞선 학습에서 얻은 고정 프로그램 대신 agent가 학습을 지켜보며 고치게 해서 얻은 이득은 확인되지 않았다. [§7](https://arxiv.org/pdf/2612.22083v1#page=16) · [Fig. 11](https://arxiv.org/pdf/2612.22083v1#page=18)

Sweep 비용은 agent를 붙인 학습 세 번과 비슷했다. 고정 schedule로 한 번 학습하는 데 A100 한 장으로 약 3.7시간이 걸리므로 여섯 번이면 약 22 GPU-hour다. 한 번만 치르면 나머지 세 suite에도 같은 값을 쓸 수 있었다. Agent를 붙인 학습은 GPU를 혼자 쓸 때도 한 번에 6.4–7.4시간이 걸렸다. [§8](https://arxiv.org/pdf/2612.22083v1#page=20)

## 추가 분석

Agent가 학습 설정을 조정하는 연구라면 이 재실행 방법을 가져다 쓸 만하다. 최종 프로그램의 평균 learning rate를 baseline에 맞춰 다시 학습해 보면 agent가 만든 구조가 실제로 보탬이 되는지 알 수 있다. 다만 곱할 상수는 agent가 대신하려던 sweep에서 나온다. 원인을 찾는 도구이지 sweep을 생략하는 방법은 아니다.

**한계(저자).** Full fine-tuning, 실물 로봇 데이터, 다른 policy, 더 긴 학습에서는 결과가 다를 수 있다. 저자들은 학습이 길수록 agent에게 유리할 것으로 본다. Agent의 무작위성은 training seed와 분리하지 않았고, peak를 고를 때 success rate를 전혀 보지 않은 것도 아니다. [§9](https://arxiv.org/pdf/2612.22083v1#page=20)

**확인 제안.** 개발에 쓰지 않은 OPAL+Info 프로그램 세 개(Spatial seed 1과 2, Object seed 0)를 상수 1로 재실행하고, 상수를 곱한 버전과 같은 초기 상태 500개에서 평가한다. 두 재실행의 차이를 보면 learning rate 크기의 효과만 떼어 낼 수 있다. 논문에 나온 한 번당 3.7시간으로 치면 학습에는 약 11 GPU-hour가 든다(필자의 추정).

### 관련 논문

- [언어 모델이 기울기 계산 없이 보행 정책의 가중치를 고치는 과정](/paper/p/2612.14417/)
- [WorldEdit이 수정할 정책 가중치를 검증하는 방법](/paper/p/2612.21440/)
