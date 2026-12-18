---
layout: paper-brief
nav_exclude: true
section: paper
title: "Knowing When to Stop: Risk-Controlled Internal Stopping for Vision-Language-Action Policies"
description: "A robot can open a drawer and then push it shut. Reading a frozen VLA’s own features to decide when to stop raised simulated Meta-World success from 26.5% to 35.6%."
paper_id: arxiv:2612.19947
permalink: /paper/p/2612.19947/
comment_id: paper-2612.19947
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-12
language: en
comments: true
authors: ["Zerui Yang", "Quan Xue", "Weikang Guo", "Haolin Ruan", "Chaorui Zhang", "Xiyuan Wang", "Xueyan Niu", "Guangcheng Song", "Weixi Zhang", "Wei Han", "Bo Bai"]
affiliations: ["Huawei Technologies Ltd., Theory Lab"]
venue: "arXiv preprint (cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.19947v1
aliases: ["Risk-Controlled Internal Stopping", "Post-Success Regression", "Hold-Consequence Head", "T_con", "Learn-then-Test stopping"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.19947v1
summary: "Without the simulator’s automatic stop, a robot policy can undo work it has already finished. A small stop head that reads the frozen policy’s own features raised success after a 30-step hold from 26.5% to 35.6% on 50 simulated Meta-World tasks, saving 92 episodes and losing one."
summary_ko: "시뮬레이터가 성공 순간에 episode를 끝내 주지 않으면 로봇 policy는 다 해 놓은 일을 망치기도 한다. 고정된 policy의 hidden state를 읽어 멈출 때를 정하는 작은 stop head를 붙이자, Meta-World 시뮬레이션 50개 과제에서 정지 후 30 step까지 목표를 유지한 비율이 26.5%에서 35.6%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, contribution.empirical-analysis, artifact.evaluation-protocol, family.vla, role.verifier, goal.success-improvement, goal.compute-efficiency, evalcoverage.multi-task-evaluation]
featured_tags: [topic.failure-detection, adapt.frozen-backbone, probe.oracle-removal, bench.libero, bench.meta-world]
conditions:
  - label: "Automatic stop removed · π₀.₅, π₀ and OpenVLA-OFT on LIBERO at twice the default limit, SmolVLA on Meta-World MT50 at 1× and 2×"
    source: "§§2.1–2.3 and Table 2, pp. 5–7"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.pi0, modelname.openvla, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, bench.meta-world, execution.action-chunking, probe.oracle-removal, issue.metric-validity, issue.privileged-information, auditoutcome.performance-gap, auditoutcome.failure-mode, metric.success-rate]
  - label: "T_con stop head · policy hidden states plus robot state · labels from 30-step simulator holds · LTT threshold"
    source: "§§3.1–3.3, Fig. 3 and Appendix A.1, pp. 7–9, 25"
    tags: [methodrole.proposed-method, role.verifier, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, backbone.mlp, mechanism.regression, modality.proprioception, learning.supervised-learning, annotation.success-label, collectionmethod.policy-rollouts, datasource.simulation-data, dataunit.episode, split.scene-split, evalenv.simulation, sim.mujoco]
  - label: "LIBERO · π₀.₅ with T_con · default limit, 800 paired live episodes · 729 → 736"
    source: "Table 3, p. 12, and §4.1, p. 11"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, role.verifier, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, embodiment.fixed-base-arm, armcount.single-arm, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, exposure.seen, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "LIBERO · π₀ with T_con · default limit 687 → 715 of 800, three times the limit 147 → 175 of 200"
    source: "Table 3, p. 12"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, role.verifier, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, embodiment.fixed-base-arm, armcount.single-arm, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, exposure.seen, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "LIBERO · OpenVLA-OFT with T_con · default limit, 800 paired live episodes · 721 → 749"
    source: "Table 3, p. 12"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, role.verifier, lineage.foundation-vla, adapt.frozen-backbone, inference.deterministic, execution.action-chunking, execution.closed-loop, embodiment.fixed-base-arm, armcount.single-arm, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, exposure.seen, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "Meta-World MT50 · SmolVLA with T_con · default limit, 1,000 paired live episodes · 265 → 356 strict, 398 loose"
    source: "Table 3, p. 12, §4.1, p. 11, and Appendix A.1, p. 25"
    tags: [methodrole.proposed-method, role.verifier, family.vla, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, embodiment.fixed-base-arm, armcount.single-arm, evalenv.simulation, sim.mujoco, bench.meta-world, exposure.seen, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "Label swap · 30-step hold outcome versus instantaneous success · same features, architecture, splits and risk limit"
    source: "§4.2, p. 12, and Table 4 Part B, p. 13"
    tags: [methodrole.ablation, role.verifier, evalenv.simulation, bench.libero, bench.meta-world, probe.controlled-ablation, dataquality.label-quality, statistics.paired-trials, statistics.significance-test, statistics.multiple-seeds]
  - label: "Timers, motion-stall rule and robot-state-only heads under the same calibration"
    source: "§5.1 and Table 6, pp. 14–15"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.meta-world, modality.proprioception, issue.shortcut-learning, probe.controlled-ablation]
  - label: "External DINOv2 and SigLIP features · 700M parameters · 13.4–30.6 ms per check"
    source: "§5.3, p. 16, Table 6, p. 15, and Appendix A.1, p. 25"
    tags: [methodrole.baseline, modelname.dinov2, family.vision-encoder, evalenv.simulation, bench.libero, bench.meta-world, metric.latency]
  - label: "Tasks withheld from the stop head · 4-fold LIBERO and 5-fold Meta-World · +3.9 to +5.1 points at twice the limit"
    source: "§5.3, p. 16, and Table 6 Part B, p. 15"
    tags: [methodrole.proposed-method, role.verifier, adapt.frozen-backbone, evalenv.simulation, bench.libero, bench.meta-world, split.task-split, exposure.held-out, unseen.unseen-task, goal.generalization]
  - label: "Qwen-27B judge · called online every 20 steps, or used offline to label T_con"
    source: "§5.2, p. 16, and Table 6, p. 15"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, role.verifier, annotation.pseudo-label, transfer.distillation, evalenv.simulation, bench.libero]
  - label: "LoRA stop fine-tuning · π₀.₅, π₀ and OpenVLA-OFT · 28 paired tests against the frozen policy with a stop head"
    source: "§3.4, p. 10, §§6.1–6.2 and Table 7, pp. 16–18"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.pi0, modelname.openvla, family.vla, trainstage.fine-tuning, adapt.lora, learning.imitation-learning, evalenv.simulation, bench.libero, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Blind action-chunk resampling before the goal · fine-tuned π₀ · 39 episodes saved, 35 lost"
    source: "§6.3 and Fig. 8, p. 18, and Table 15, p. 28"
    tags: [methodrole.ablation, modelname.pi0, family.vla, adapt.lora, inference.sampling, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, auditoutcome.negative-result]
  - label: "Longer holds, gradual braking and delayed stops · 60-step holds on LIBERO π₀ and Meta-World"
    source: "§4.3, p. 14, and Table 12, p. 28"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.meta-world, probe.stress-test, statistics.paired-trials]
figures:
  - image: /paper/p/2612.19947/images/post-success-regression-drawer.webp
    alt:
      en: "A simulated arm opens a drawer by step 141, keeps it open to step 220 and has pushed it back by step 300. Bars below show attained and final success on two benchmarks."
      ko: "시뮬레이션 로봇 팔이 141 step에 서랍을 열고 220 step까지 유지하다가 300 step에는 도로 밀어 넣은 세 장면. 아래 막대는 두 벤치마크의 도달률과 최종 유지율이다."
    caption:
      en: "Compare the middle and right frames. A benchmark would stop in the green box. In the bars below, the red line marks episodes that ever met the goal and the dark part those that still met it at the end. LIBERO ran for twice its default limit here."
      ko: "가운데와 오른쪽 장면을 비교해 보자. 벤치마크라면 초록색 상자에서 끝난다. 아래 막대에서 빨간 선은 목표에 한 번이라도 도달한 비율, 짙은 부분은 끝까지 유지한 비율이다. LIBERO는 기본 제한 시간의 두 배로 실행한 값이다."
    locator: "Fig. 1, left · PDF p. 1"
    source: https://arxiv.org/pdf/2612.19947v1#page=1
  - image: /paper/p/2612.19947/images/stop-head-framework.webp
    alt:
      en: "Three stages: reading features from a frozen policy, labeling checks with 30-step holds, and choosing a threshold. A timeline below shows the confidence crossing the threshold and the arm halting."
      ko: "고정된 policy에서 feature를 읽고, 30 step 정지 결과로 label을 만들고, threshold를 고르는 세 단계. 아래 시간축에는 confidence가 threshold를 넘어 팔이 멈추는 과정이 있다."
    caption:
      en: "Start with Stage 2. The same check splits into a hold that keeps the goal (target 0) and one that loses it (target 100). In the lower panel, follow the confidence until it stays above the dashed threshold. The curve is a schematic, not a recorded score."
      ko: "Stage 2부터 보자. 검사 시점에서 팔을 멈췄을 때 목표가 유지되면 target이 0, 깨지면 100이다. 아래 그림에서는 confidence가 점선 threshold를 연속으로 넘을 때 팔이 멈춘다. 이 곡선은 설명용 도식이며 실제로 기록한 점수가 아니다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.19947v1#page=7
  - image: /paper/p/2612.19947/images/metaworld-live-and-controls.webp
    alt:
      en: "Left: bars of success after the hold on Meta-World for no stop, a remaining-time head and the hold-trained head. Right: gains of alternative inputs and timers at twice the default limit."
      ko: "왼쪽은 Meta-World에서 정지 없음, 남은 시간 예측, 정지 결과 예측의 유지 성공률 막대그래프. 오른쪽은 제한 시간을 두 배로 했을 때 입력과 타이머별 개선 폭."
    caption:
      en: "On the left, compare gray (no stop) with dark blue (trained on hold outcomes, strict rule). The gap narrows on unseen tasks. On the right, H after a number means harmed episodes or a harm rate. Nested Task+(t−q) is told the task and its usual finishing time."
      ko: "왼쪽에서 회색(정지 없음)과 남색(정지 결과로 학습, 엄격한 기준)을 비교한다. 처음 보는 과제에서는 차이가 줄어든다. 오른쪽에서 숫자 뒤의 H는 일찍 멈춰 잃은 episode 수나 비율이다. Nested Task+(t−q)는 과제 번호와 그 과제가 보통 끝나는 시각을 미리 받는다."
    locator: "Fig. 5 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.19947v1#page=13
---

## At a Glance

- **Problem.** Simulators end an episode as soon as the goal is met. Let the policy keep running and it can push back the drawer it just opened.
- **Contribution.** The authors count how often four vision-language-action (VLA) policies lose a finished goal. They then add a small stop head that halts the policy without changing its weights.
- **Novelty.** The head learns what stopping would lead to. In simulation the arm freezes for 30 steps, and the label records whether the goal survives. A statistical test on separate episodes sets the threshold for stopping.
- **Evidence.** On 50 simulated Meta-World tasks at the default time limit, success after the hold rose from 26.5% to 35.6%. That run saved 92 episodes and lost one. A looser rule reached 39.8%, saving 154 and losing 21.
- **Limitation.** There are no real-robot trials. Stopping can only keep a goal the policy has reached, and on Meta-World that happened in 52.6% of episodes.

{% assign drawer = page.figures[0] %}
{% include paper-figure.html figure=drawer lang="en" %}

## Mechanism

### The drawer is open at step 141. When may the robot stop?

In a LIBERO simulation, a robot is told to open the middle drawer of a cabinet. It pulls the drawer open at step 141, and the drawer stays open through step 220. The arm keeps moving. By step 300 it has pushed the drawer back. A standard benchmark would have ended the episode at step 141 with full credit. Demonstrations usually end at the same moment, the authors note, so a policy trained to imitate them rarely sees what to do next. [§1](https://arxiv.org/pdf/2612.19947v1#page=3)

To see how common this is, the authors switch off the automatic stop. They record whether the goal was ever met and whether it is still met at the end, and call the gap *post-success regression*. With SmolVLA on Meta-World, 526 of 1,000 episodes met the goal within the default 500 steps. Only 268 still met it at step 500. A flickering success signal does not explain this. Successes shorter than ten steps make up 1% to 6% of the lost episodes. The goal had typically held without a break for far longer, with medians of 41 to 172 steps depending on the policy and time limit. Random sampling of actions is not required either. OpenVLA-OFT computes its actions deterministically, and it still undid 96 of 800 LIBERO episodes at twice the default limit. [Eq. 1](https://arxiv.org/pdf/2612.19947v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6)

The stop head runs at regular checks, when the policy is called for its next chunk of actions. It reuses hidden states from that same call, adds the robot's own state, and returns one score.

| Policy and benchmark | Checked every | Hidden states read | Robot state |
| --- | --- | --- | --- |
| π₀.₅ and π₀ on LIBERO | 20 steps | Mean and last token of the PaliGemma prefix, 4,096 numbers | End-effector pose and gripper, 8 numbers |
| OpenVLA-OFT on LIBERO | 40 steps | Mean over 56 action slots, 4,096 numbers | End-effector pose and gripper, 8 numbers |
| SmolVLA on Meta-World | 50 steps | Mean and last token of the SmolVLM2 prefix, 1,920 numbers | End-effector state, 4 numbers |

The head itself is a two-layer MLP or a ridge regression, whichever has the lower validation error. It takes under 0.1 ms on a CPU. The policy's weights stay frozen, and its actions before the stop are unchanged. [§3.1](https://arxiv.org/pdf/2612.19947v1#page=8) · [Appendix A.1](https://arxiv.org/pdf/2612.19947v1#page=25)

Now return to the drawer. The calibrated rule for π₀.₅ asks for a confidence of at least 0.8 on two checks in a row. The first two checks after step 141 fall at steps 160 and 180. If both pass, the controller starts a hold at step 180. For 30 steps it commands zero end-effector movement and repeats the last gripper command. The hold ends at step 210, inside the window in which the paper shows the drawer open. If the confidence never passes, the policy runs to its time limit. This timeline is an illustration that applies the published rule to the example. The paper does not name the policy in this rollout or report its scores. [Eq. 2](https://arxiv.org/pdf/2612.19947v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15)

### A pressed button can pop back out

What should the head be trained to predict? The obvious answer is the simulator's success rule at that instant. Meta-World's `button-press-wall-v3` shows where this goes wrong. At twice the default limit, all 20 test episodes satisfied the rule at some point, yet only 10 contained a check from which the goal survived a hold. [§2.3](https://arxiv.org/pdf/2612.19947v1#page=7)

The authors label each check by trying the stop. They save the simulator state, freeze the arm for 30 steps and look at the goal again. If the goal holds, the target is 0. If it fails, the target is 100. The head is fitted to this number with a squared-error loss, and its output is rescaled into the confidence used above. A button that is about to pop out therefore gets 100 even while the success rule reads true. The reverse also happens. An object may miss the goal now and settle into it during the hold. [Eq. 3](https://arxiv.org/pdf/2612.19947v1#page=8)

Of the 4,856 Meta-World checks where the success rule was true, 105 failed the hold. The median end-effector displacement was 0.1275 m in those cases and 0.0126 m in stable ones. The head trained on hold outcomes gave the 105 checks a confidence of 0.485. An otherwise identical head trained on the success rule gave them 0.571. [§4.2](https://arxiv.org/pdf/2612.19947v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.19947v1#page=13)

{% assign framework = page.figures[1] %}
{% include paper-figure.html figure=framework lang="en" %}

### How sure is sure enough?

The threshold comes from Learn-then-Test (LTT), a procedure that picks a rule while bounding how often it errs. Each candidate rule combines a confidence threshold, one to four consecutive checks and, optionally, an open gripper. One half of the calibration episodes ranks the rules from lowest to highest risk. The other half tests them in that order with an exact binomial test and stops at the first rule that fails. The fastest rule that passed is deployed. If none passes, the policy runs with no early stop. The limit on the error rate is 5%. The procedure may miss that limit with a probability of 5% or 10%, depending on the setting. [§3.3](https://arxiv.org/pdf/2612.19947v1#page=9)

There are two definitions of an error. The **strict** one, `L_con` in the paper, counts every stop after which the goal fails the hold. The **loose** one, `L_harm`, counts that stop only if the episode would have ended in success without it. The difference matters because SmolVLA never reaches the goal in about 47% of Meta-World episodes. The strict definition charges the head for stopping those too. Calibration settles on a confidence of 0.9 for the strict rule and 0.5 for the loose one. [Eqs. 4–5](https://arxiv.org/pdf/2612.19947v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15)

## Evidence

### The gain is largest where finished work keeps getting lost

Every result below is from MuJoCo simulation, with a 7-DoF Franka arm on LIBERO and a 4-DoF Sawyer arm on Meta-World. Success means that the goal holds after a final 30-step freeze, whether or not the stop head was used. Each pair of episodes starts from the same scene with the same random seed. Episode time runs from reset to the end of the hold.

| Paired live episodes | Time limit | Without → with stop head | Change in episode time |
| --- | --- | --- | ---: |
| LIBERO, 40 tasks · π₀.₅ | Default | 729 → 736 of 800 (+0.9 percentage points) | −31.7% |
| LIBERO, 40 tasks · π₀ | Default | 687 → 715 of 800 (+3.5) | −29.9% |
| LIBERO, 40 tasks · OpenVLA-OFT | Default | 721 → 749 of 800 (+3.5) | −35.8% |
| LIBERO, 40 tasks · π₀ | 3 × default | 147 → 175 of 200 (+14.0) | −65.4% |
| Meta-World, 50 tasks · SmolVLA, strict rule | Default | 265 → 356 of 1,000 (+9.1) | −20.3% |
| Meta-World, 50 tasks · SmolVLA, loose rule | Default | 265 → 398 of 1,000 (+13.3) | −32.2% |
| Meta-World, 50 tasks · SmolVLA, loose rule | 2 × default | 247 → 400 of 1,000 (+15.3) | −41.4% |

[Table 3](https://arxiv.org/pdf/2612.19947v1#page=12)

At LIBERO's default limit, π₀.₅ already ends with the goal met in 91.1% of episodes, so there is little room to improve. The head saves ten episodes and costs three. Its clearer benefit is finishing about a third sooner. The gap widens when the robot is left running. At three times the limit, π₀ alone ends at 73.5% and π₀ with the head at 87.5%. The paper's headline loss for LIBERO, 12.0 to 15.1 points, is also measured beyond the default, at twice the limit. SmolVLA loses 25.8 points within Meta-World's default limit. [§4.1](https://arxiv.org/pdf/2612.19947v1#page=11)

Stopping also has a ceiling. In 463 of the 1,000 default-length Meta-World episodes, some point on the check grid would have preserved the goal. The loose rule ends with 398, about two-thirds of the way from 265 to 463 by my calculation. In the other 537, stopping at a different check would not have helped. [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6)

{% assign results = page.figures[2] %}
{% include paper-figure.html figure=results lang="en" %}

### Change the label and keep everything else

Is the 30-step hold worth simulating for every label? The authors refit two heads with the same features, architecture, data splits and 5% limit, and change only the training label. The table shows gains over the policy without early stopping, using the strict definition. An asterisk marks p < 0.05 in their paired test. Because of the refit, values differ slightly from the live results above.

| Setting | Trained on hold outcome | Trained on instant success | Difference |
| --- | ---: | ---: | ---: |
| Meta-World, 2 × default | +12.7 | +9.6 | +3.1* |
| Meta-World, default | +10.7 | +7.8 | +2.9* |
| Meta-World, second test split, 2 × default | +11.6 | +6.7 | +4.9* |
| LIBERO π₀.₅, 2 × default | +6.9 | +6.8 | +0.1 |
| LIBERO π₀, 2 × default | +8.6 | +9.5 | −0.9* |
| LIBERO OpenVLA-OFT, 2 × default | +8.5 | +8.6 | −0.1 |

[Table 4, Part B](https://arxiv.org/pdf/2612.19947v1#page=13)

The hold label pays off on Meta-World, where the failing checks cluster in tasks such as pressing buttons, opening doors and sliding plates. On LIBERO only 0.49% to 1.16% of successful checks fail the hold. The two labels are nearly the same there, and for π₀ the simpler one came out ahead. Under the loose definition the advantage is less clear even on Meta-World. On the main split the hold label was 1.5 points behind, which the authors report as statistically indistinguishable, and it won 10 or 11 of 15 repeated fits. So the evidence favors the hold label when the scene can spring back and every failed stop is counted. The choice of loss matters less. A classifier trained on the same hold label gained 14.9 points under the loose definition, against 15.9 for the main head. [§4.2](https://arxiv.org/pdf/2612.19947v1#page=12)

### What does a 5% limit promise?

| Meta-World at 2 × default | Strict rule | Loose rule |
| --- | ---: | ---: |
| Episodes the head stopped | 37.9% | 52.0% |
| Stopped with the goal unmet, share of all episodes | 2.7% | 12.7% |
| Stopped with the goal unmet, share of stops | 7.1% (my calculation) | 24.4% |
| Stops that cost an episode that would have succeeded | 0.1% | 2.0% |

The strict column is offline replay and the loose column is live. [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15) · [§3.3](https://arxiv.org/pdf/2612.19947v1#page=9)

The loose rule costs a success in only 2.0% of episodes, yet about one stop in four leaves the goal unmet. Most of those episodes would have failed anyway, so the loose definition does not count them. A robot that reads the stop as "done" and starts its next job should look at the third row. The 5% limit is also an average over tasks. Under the loose rule, the worst Meta-World task lost 15% of its episodes. Finally, the guarantee assumes that new episodes resemble the calibration set. The loose rule was calibrated at twice the default limit, so at the default limit the authors counted the harm directly and found 21 in 1,000. [§3.3](https://arxiv.org/pdf/2612.19947v1#page=10) · [Fig. 5](https://arxiv.org/pdf/2612.19947v1#page=13)

### Would a timer do the same job?

On familiar tasks it nearly does. A timer set separately for each task gained 15.7 points on Meta-World under the loose definition, level with the head's 15.9. It has to know which task is running, however, and it stopped 46.3% of all episodes with the goal unmet. One timer shared by all tasks gained 2.4 points. On tasks withheld from its training, the stop head still gained 3.9 to 5.1 points across the four policies. A head that saw only the robot's state gained nothing on unseen Meta-World tasks and lost 2.5 points with OpenVLA-OFT. [Table 6](https://arxiv.org/pdf/2612.19947v1#page=15)

The authors also taught the LIBERO policies to stop by fine-tuning them with LoRA, which trains small matrices added to the existing weights. None of 28 paired comparisons with the stop head was significant. They caution that this does not prove the two are equivalent. [§6.2](https://arxiv.org/pdf/2612.19947v1#page=17)

## Further Analysis

Two ideas are easy to reuse. An evaluation can report how many episodes still satisfy the goal after the arm freezes, next to the usual success rate. A monitor can also be trained on the result of the action it triggers. [TRACE's failure alarm](/paper/p/2612.06941/) reads attention inside frozen π₀ and π₀.₅ policies, but no experiment there acts on the alarm. Here the response to the signal is fixed in advance, and its outcome becomes the label.

Stopping does not repair a policy that is stuck before the goal. When the authors drew a fresh action chunk at step 80 from a fine-tuned π₀, they saved 39 episodes and lost 35. [VSAS's correction for stalled policies](/paper/p/2612.16143/) addresses that earlier phase by amplifying small visual changes while the policy is still trying. [Fig. 8](https://arxiv.org/pdf/2612.19947v1#page=18)

**Limitation (authors).** A real arm brakes and makes contact differently from a simulated freeze. The best labels also need a simulator that can save and restore its state. On LIBERO, labels from a 27B vision-language model recovered 60% to 83% of the gain. When the Meta-World hold was doubled to 60 steps without retraining, the gain at the default limit fell from 9.1 to 5.8 points. [§7.3](https://arxiv.org/pdf/2612.19947v1#page=20)

**Limitation (my reading).** For LIBERO, the paper reports how often the goal was reached only at twice the default limit. Its default-limit results give final success alone, so they do not show how much finished work these policies lose in an ordinary benchmark run. [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.19947v1#page=12)

**Proposed check.** Would longer labels recover the lost Meta-World gain? Relabel its spring-back tasks with 60-step holds, retrain the head and score it at 30, 60 and 120 steps. The paper ran the 30-versus-60 comparison with retraining only for π₀ on LIBERO. [Table 12](https://arxiv.org/pdf/2612.19947v1#page=28)

### Related Papers

- [How APE tracks objects and fingers to catch failed actions](/paper/p/2612.13848/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시뮬레이터는 목표가 달성되는 순간 episode를 끝낸다. 그대로 더 실행하면 policy가 방금 연 서랍을 도로 밀어 넣기도 한다.
- **기여.** 저자들은 vision-language-action(VLA) policy 네 종이 끝낸 일을 얼마나 자주 망치는지 세었다. 그리고 policy의 weight는 그대로 둔 채 로봇을 멈추는 작은 stop head를 붙였다.
- **Novelty.** Stop head는 지금 멈추면 어떤 결과가 나올지를 배운다. 시뮬레이션에서 팔을 30 step 동안 멈춰 보고, 목표가 유지됐는지를 label로 쓴다. 얼마나 확신할 때 멈출지는 따로 떼어 둔 episode로 통계 검정을 해서 정한다.
- **검증.** Meta-World 시뮬레이션 50개 과제를 기본 제한 시간으로 실행하자, 팔을 30 step 동안 멈춘 뒤에도 목표가 유지된 비율이 26.5%에서 35.6%로 올랐다. 92건을 살리고 1건을 잃은 결과다. 더 느슨한 규칙은 39.8%까지 올랐지만 154건을 살리면서 21건을 잃었다.
- **한계.** 실물 로봇 실험은 없다. 멈추는 시점을 잘 골라도 policy가 한 번은 도달한 목표만 지킬 수 있다. Meta-World에서 그런 episode는 52.6%였다.

{% assign drawer = page.figures[0] %}
{% include paper-figure.html figure=drawer lang="ko" %}

## 작동 원리

### 141 step에 서랍이 열렸다. 언제 멈춰도 될까?

LIBERO 시뮬레이션에서 로봇이 캐비닛의 가운데 서랍을 열라는 지시를 받는다. 141 step에 서랍이 열리고 220 step까지 열린 채로 있다. 하지만 팔은 계속 움직이고, 300 step에는 서랍을 도로 밀어 넣은 상태가 된다. 보통의 벤치마크라면 141 step에 성공으로 채점하고 끝냈을 episode다. 저자들에 따르면 시연 데이터도 대개 목표를 달성하는 순간 끝난다. 이를 따라 배운 policy는 그 뒤에 무엇을 해야 하는지 본 적이 거의 없다. [§1](https://arxiv.org/pdf/2612.19947v1#page=3)

저자들은 자동 종료를 끄고 이런 일이 얼마나 잦은지 쟀다. 목표에 한 번이라도 도달했는지와 마지막까지 유지했는지를 따로 기록하고, 그 차이를 *post-success regression*이라고 불렀다. Meta-World에서 SmolVLA는 1,000개 episode 중 526개에서 기본 제한인 500 step 안에 목표에 도달했다. 500 step째에도 목표를 유지한 episode는 268개뿐이었다. 성공 신호가 잠깐 깜빡인 것으로는 이 차이를 설명하기 어렵다. 망가진 episode 중 성공 상태가 10 step을 넘기지 못한 것은 1–6%뿐이다. 대개는 훨씬 오래 끊기지 않고 유지됐고, 그 길이의 중앙값은 policy와 제한 시간에 따라 41–172 step이었다. Action을 무작위로 샘플링하는 policy에서만 생기는 일도 아니다. 같은 입력에 늘 같은 action을 내는 OpenVLA-OFT도 제한 시간을 두 배로 늘리자 LIBERO episode 800개 중 96개에서 달성한 목표를 망쳤다. [식 1](https://arxiv.org/pdf/2612.19947v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6)

Stop head는 policy가 다음 action chunk를 계산할 때 일정한 간격으로 함께 실행된다. 그 계산에서 이미 나온 hidden state에 로봇 상태를 이어 붙여 점수 하나를 낸다.

| Policy와 벤치마크 | 검사 간격 | 읽어 오는 hidden state | 로봇 상태 |
| --- | --- | --- | --- |
| LIBERO의 π₀.₅와 π₀ | 20 step | PaliGemma prefix의 평균과 마지막 token, 4,096차원 | End-effector 자세와 그리퍼, 8차원 |
| LIBERO의 OpenVLA-OFT | 40 step | Action slot 56개의 평균, 4,096차원 | End-effector 자세와 그리퍼, 8차원 |
| Meta-World의 SmolVLA | 50 step | SmolVLM2 prefix의 평균과 마지막 token, 1,920차원 | End-effector 상태, 4차원 |

Stop head는 2층 MLP와 ridge regression 중 validation 오차가 작은 쪽을 쓴다. CPU에서 0.1 ms도 걸리지 않는다. Policy의 weight는 고정되어 있고, 멈추기 전까지 policy가 내는 동작도 원래와 같다. [§3.1](https://arxiv.org/pdf/2612.19947v1#page=8) · [부록 A.1](https://arxiv.org/pdf/2612.19947v1#page=25)

서랍 사례에 이 규칙을 적용해 보자. 논문이 π₀.₅에 쓴 규칙은 두 번 연속 confidence가 0.8 이상이면 멈추는 것이다. 141 step 다음의 검사 시점은 160 step과 180 step이다. 둘 다 통과하면 controller는 180 step에 팔을 멈춘다. 이후 30 step 동안 end-effector의 이동량을 0으로 두고, 그리퍼에는 마지막 명령을 되풀이한다. 정지 구간은 210 step에 끝나는데, 논문이 서랍이 열려 있었다고 밝힌 구간 안이다. Confidence가 끝내 기준을 넘지 못하면 policy는 제한 시간까지 그대로 실행된다. 이 시간표는 공개된 규칙을 서랍 사례에 대입해 본 예시다. 논문은 이 장면을 어떤 policy가 실행했는지, 점수가 얼마였는지 밝히지 않았다. [식 2](https://arxiv.org/pdf/2612.19947v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15)

### 눌린 버튼은 다시 튀어나올 수 있다

Stop head에 무엇을 맞히게 해야 할까? 먼저 떠오르는 답은 그 순간 시뮬레이터가 내리는 성공 판정이다. Meta-World의 `button-press-wall-v3`를 보면 이 답의 문제가 드러난다. 제한 시간을 두 배로 늘리자 테스트 episode 20개 모두 어느 순간에는 성공 판정을 받았다. 그러나 거기서 팔을 멈추면 목표가 그대로 유지되는 검사 시점이 하나라도 있었던 episode는 10개였다. [§2.3](https://arxiv.org/pdf/2612.19947v1#page=7)

그래서 저자들은 검사 시점마다 실제로 멈춰 보고 label을 붙인다. 그 시점의 시뮬레이터 상태를 저장하고, 팔을 30 step 동안 멈춘 다음 목표를 다시 확인한다. 유지됐으면 target은 0, 깨졌으면 100이다. Stop head는 squared-error loss로 이 값을 학습하고, 출력을 0–1 범위로 바꾼 값이 앞에서 본 confidence다. 곧 튀어나올 버튼은 성공 판정이 참이어도 target이 100이 된다. 반대 경우도 있다. 지금은 목표에 못 미친 물체라도 팔이 멈춘 사이에 제자리를 잡으면, 그 시점은 멈춰도 되는 때로 배운다. [식 3](https://arxiv.org/pdf/2612.19947v1#page=8)

Meta-World에서 성공 판정이 참이던 검사 시점 4,856개 중 105개에서는 팔을 멈추자 목표가 깨졌다. 이 시점들의 end-effector 변위는 중앙값이 0.1275 m로, 안정된 시점(0.0126 m)의 약 열 배였다. 정지 결과로 학습한 head가 이 105개에 준 confidence는 0.485였다. 성공 판정으로 학습하고 나머지는 똑같이 만든 head는 0.571을 주었다. [§4.2](https://arxiv.org/pdf/2612.19947v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.19947v1#page=13)

{% assign framework = page.figures[1] %}
{% include paper-figure.html figure=framework lang="ko" %}

### 얼마나 확신해야 멈출까?

Threshold는 Learn-then-Test(LTT)로 고른다. 규칙이 틀리는 비율을 일정 수준 아래로 묶어 두면서 규칙을 선택하는 절차다. 후보 규칙은 confidence threshold, 연속으로 통과해야 하는 검사 횟수(1–4회), 그리퍼가 열려 있어야 한다는 선택 조건을 조합해 만든다. Calibration episode의 절반으로 후보를 위험이 낮은 순서로 늘어놓고, 나머지 절반으로 그 순서대로 binomial test를 한다. 처음 탈락하는 규칙이 나오면 검정을 멈추고, 통과한 규칙 중 가장 빨리 멈추는 것을 쓴다. 통과한 규칙이 없으면 policy를 평소처럼 끝까지 실행한다. 허용하는 오류율은 5%다. 이 절차로 고른 규칙이 5%를 넘길 확률도 설정에 따라 5% 또는 10%까지 남는다. [§3.3](https://arxiv.org/pdf/2612.19947v1#page=9)

무엇을 오류로 세는지는 두 가지로 나뉜다. **엄격한 기준**(논문의 `L_con`)은 멈춘 뒤 목표가 유지되지 않은 경우를 전부 센다. **느슨한 기준**(`L_harm`)은 그중에서 멈추지 않았다면 성공으로 끝났을 episode만 센다. SmolVLA는 Meta-World episode의 약 47%에서 목표에 한 번도 도달하지 못하므로 이 구분이 중요하다. 엄격한 기준에서는 어차피 실패할 episode에서 멈춘 것도 stop head의 오류가 된다. Calibration 결과 엄격한 규칙은 confidence 0.9 이상, 느슨한 규칙은 0.5 이상에서 멈춘다. [식 4–5](https://arxiv.org/pdf/2612.19947v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15)

## 검증 결과

### 끝낸 일을 자주 망치는 곳에서 이득이 크다

아래 결과는 모두 MuJoCo 시뮬레이션이다. LIBERO는 7자유도 Franka 팔, Meta-World는 4자유도 Sawyer 팔을 쓴다. Stop head를 쓰든 안 쓰든 마지막에 팔을 30 step 동안 멈춘 뒤에도 목표가 유지되어야 성공으로 센다. 비교하는 두 episode는 같은 장면과 같은 random seed에서 시작한다. 소요 시간은 reset부터 마지막 정지 구간까지 잰 값이다.

| 짝지어 실행한 live episode | 제한 시간 | Stop head 없음 → 있음 | 소요 시간 변화 |
| --- | --- | --- | ---: |
| LIBERO 40개 과제 · π₀.₅ | 기본 | 800개 중 729 → 736 (+0.9%p) | −31.7% |
| LIBERO 40개 과제 · π₀ | 기본 | 800개 중 687 → 715 (+3.5%p) | −29.9% |
| LIBERO 40개 과제 · OpenVLA-OFT | 기본 | 800개 중 721 → 749 (+3.5%p) | −35.8% |
| LIBERO 40개 과제 · π₀ | 기본의 3배 | 200개 중 147 → 175 (+14.0%p) | −65.4% |
| Meta-World 50개 과제 · SmolVLA, 엄격한 규칙 | 기본 | 1,000개 중 265 → 356 (+9.1%p) | −20.3% |
| Meta-World 50개 과제 · SmolVLA, 느슨한 규칙 | 기본 | 1,000개 중 265 → 398 (+13.3%p) | −32.2% |
| Meta-World 50개 과제 · SmolVLA, 느슨한 규칙 | 기본의 2배 | 1,000개 중 247 → 400 (+15.3%p) | −41.4% |

[Table 3](https://arxiv.org/pdf/2612.19947v1#page=12)

LIBERO를 기본 제한 시간으로 실행하면 π₀.₅는 stop head 없이도 episode의 91.1%에서 목표를 유지한 채 끝나므로 더 올릴 여지가 작다. Stop head가 살린 episode는 10건, 잃은 episode는 3건이다. 성공률보다는 시간이 3분의 1가량 줄어든 효과가 더 뚜렷하다. 로봇을 오래 실행할수록 차이가 벌어진다. 제한 시간을 세 배로 늘리면 π₀ 단독은 73.5%, stop head를 붙인 π₀는 87.5%로 끝난다. 초록에 나오는 LIBERO의 손실 12.0–15.1%p도 제한 시간을 두 배로 늘려 잰 값이다. 반면 Meta-World의 SmolVLA는 기본 제한 시간 안에서 이미 25.8%p를 잃는다. [§4.1](https://arxiv.org/pdf/2612.19947v1#page=11)

멈추는 시점을 고르는 것만으로 올릴 수 있는 폭에는 상한이 있다. 기본 제한 시간의 Meta-World episode 1,000개 중 검사 시점을 가장 잘 골랐을 때 목표를 지킬 수 있는 것은 463개다. 느슨한 규칙은 398개로 끝났으니 265개와 463개 사이를 3분의 2쯤 메운 셈이다(필자의 계산). 나머지 537개는 다른 검사 시점을 골랐어도 살릴 수 없었다. [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6)

{% assign results = page.figures[2] %}
{% include paper-figure.html figure=results lang="ko" %}

### Label만 바꾸면 얼마나 달라지나?

Label 하나마다 시뮬레이터를 30 step씩 돌려 볼 필요가 있을까? 저자들은 feature, 구조, 데이터 분할과 5% 한도를 똑같이 두고 학습 label만 바꾼 두 head를 새로 맞췄다. 아래 값은 엄격한 기준으로 calibration했을 때, 일찍 멈추지 않는 policy보다 성공률이 몇 %p 올랐는지를 나타낸다. 별표는 저자들의 짝 비교 검정에서 p < 0.05였다는 뜻이다. Head를 새로 맞췄기 때문에 앞의 live 결과와는 조금 다르다.

| 조건 | 정지 결과로 학습 | 순간의 성공 판정으로 학습 | 차이 |
| --- | ---: | ---: | ---: |
| Meta-World, 기본의 2배 | +12.7 | +9.6 | +3.1* |
| Meta-World, 기본 | +10.7 | +7.8 | +2.9* |
| Meta-World, 두 번째 test split, 기본의 2배 | +11.6 | +6.7 | +4.9* |
| LIBERO π₀.₅, 기본의 2배 | +6.9 | +6.8 | +0.1 |
| LIBERO π₀, 기본의 2배 | +8.6 | +9.5 | −0.9* |
| LIBERO OpenVLA-OFT, 기본의 2배 | +8.5 | +8.6 | −0.1 |

[Table 4, Part B](https://arxiv.org/pdf/2612.19947v1#page=13)

정지 결과를 label로 쓴 효과는 Meta-World에서 나타난다. 멈추면 목표가 깨지는 시점이 버튼 누르기, 문 열기, 접시 밀기 같은 과제에 몰려 있기 때문이다. LIBERO에서는 성공 판정이 참인 시점 중 0.49–1.16%만 정지 후에 깨진다. 두 label이 거의 같으니 배울 차이도 적고, π₀에서는 오히려 단순한 label이 앞섰다. 느슨한 기준으로 calibration하면 Meta-World에서도 차이가 뚜렷하지 않다. 기본 test split에서는 정지 결과로 학습한 쪽이 1.5%p 낮았는데, 저자들은 통계적으로 구분되지 않는 차이라고 적었다. 데이터 분할과 seed를 바꿔 15번 반복했을 때는 10–11번 앞섰다. 따라서 이 실험이 뒷받침하는 범위는 물체가 튕겨 돌아올 수 있고 실패한 정지를 모두 오류로 세는 조건이다. Loss의 종류는 그만큼 중요하지 않았다. 같은 정지 결과를 classifier로 학습하면 느슨한 기준에서 14.9%p 올라 원래 head의 15.9%p와 비슷했다. [§4.2](https://arxiv.org/pdf/2612.19947v1#page=12)

### 5% 한도는 무엇을 보장하나?

| Meta-World, 기본의 2배 | 엄격한 규칙 | 느슨한 규칙 |
| --- | ---: | ---: |
| Stop head가 멈춘 episode | 37.9% | 52.0% |
| 멈췄지만 목표는 달성되지 않은 비율(전체 episode 기준) | 2.7% | 12.7% |
| 멈췄지만 목표는 달성되지 않은 비율(멈춘 episode 기준) | 7.1% (필자의 계산) | 24.4% |
| 그대로 두면 성공했을 episode를 잃은 비율 | 0.1% | 2.0% |

엄격한 규칙은 offline replay, 느슨한 규칙은 live 실행에서 나온 값이다. [Table 5](https://arxiv.org/pdf/2612.19947v1#page=15) · [§3.3](https://arxiv.org/pdf/2612.19947v1#page=9)

느슨한 규칙 때문에 성공을 놓친 episode는 2.0%에 불과하다. 그런데 멈춘 경우만 따로 보면 네 번에 한 번꼴로 목표가 달성되지 않은 상태다. 대부분은 그냥 두어도 실패했을 episode라 느슨한 기준에서는 오류로 세지 않는다. 로봇이 정지를 '작업 완료'로 받아들여 다음 일을 시작한다면 표의 셋째 행을 봐야 한다. 5% 한도는 여러 과제를 평균한 값이기도 하다. 느슨한 규칙을 썼을 때 피해가 가장 큰 Meta-World 과제에서는 episode의 15%를 잃었다. 또 이 보장은 새 episode가 calibration 데이터와 비슷하다고 가정한다. 느슨한 규칙은 제한 시간을 두 배로 늘린 조건에서 맞춘 것이므로, 저자들은 기본 제한 시간에서 피해를 직접 세어 1,000개 중 21개임을 확인했다. [§3.3](https://arxiv.org/pdf/2612.19947v1#page=10) · [Fig. 5](https://arxiv.org/pdf/2612.19947v1#page=13)

### 타이머로도 되지 않을까?

이미 아는 과제라면 거의 비슷하다. 과제마다 시간을 따로 정한 타이머는 Meta-World에서 느슨한 기준으로 15.7%p 올라 stop head의 15.9%p와 맞먹었다. 다만 지금 어떤 과제를 하는지 알아야 하고, 전체 episode의 46.3%에서는 목표를 달성하지 못한 채 멈췄다. 모든 과제에 같은 시간을 쓰는 타이머는 2.4%p 오르는 데 그쳤다. Stop head는 학습에서 제외한 과제에서도 네 policy 모두 3.9–5.1%p 올랐다. 로봇 상태만 읽는 head는 처음 보는 Meta-World 과제에서 전혀 오르지 않았고, OpenVLA-OFT에서는 2.5%p 떨어졌다. [Table 6](https://arxiv.org/pdf/2612.19947v1#page=15)

저자들은 기존 weight에 작은 행렬을 더해 학습하는 LoRA로 LIBERO policy를 fine-tuning해, policy가 스스로 멈추게 하는 방법도 시험했다. Stop head와 짝지어 비교한 28번 중 유의한 차이는 한 번도 나오지 않았다. 저자들은 이것으로 두 방법이 동등하다고 말할 수는 없다고 덧붙였다. [§6.2](https://arxiv.org/pdf/2612.19947v1#page=17)

## 추가 분석

가져다 쓰기 쉬운 아이디어가 두 가지 있다. 평가할 때 평소의 success rate 옆에 팔을 멈춘 뒤에도 목표가 유지된 episode 수를 함께 적을 수 있다. 또 monitor를 학습할 때 그 신호로 실행할 동작의 결과를 label로 쓸 수 있다. [TRACE의 실패 경보](/paper/p/2612.06941/)도 고정된 π₀와 π₀.₅의 attention을 읽지만, 경보가 울린 뒤 로봇이 무엇을 할지는 시험하지 않았다. 이 논문은 신호 뒤의 동작을 정지 하나로 정해 두고 그 결과를 학습에 썼다.

목표에 도달하기 전에 막힌 policy는 정지로 고칠 수 없다. Fine-tuning한 π₀에서 80 step에 action chunk를 새로 뽑아 보니 39건을 살리고 35건을 잃었다. [정체한 policy를 움직이게 하는 VSAS](/paper/p/2612.16143/)는 바로 이 앞 단계를 다룬다. Policy가 아직 목표를 향해 움직이는 동안 작은 시각 변화를 증폭하는 방법이다. [Fig. 8](https://arxiv.org/pdf/2612.19947v1#page=18)

**한계(저자).** 실물 팔은 시뮬레이션처럼 즉시 멈추지 않고 접촉도 다르게 일어난다. 가장 좋은 label을 만들려면 중간 상태를 저장했다가 다시 불러올 수 있는 시뮬레이터도 필요하다. LIBERO에서 27B vision-language model이 붙인 label로 대신하면 이득의 60–83%만 남았다. Meta-World에서 다시 학습하지 않고 정지 구간만 60 step으로 늘리자 기본 제한 시간의 이득은 9.1%p에서 5.8%p로 줄었다. [§7.3](https://arxiv.org/pdf/2612.19947v1#page=20)

**한계(필자의 판단).** LIBERO에서 목표에 한 번이라도 도달한 비율은 제한 시간을 두 배로 늘린 조건에서만 보고됐다. 기본 제한 시간의 결과에는 최종 성공 수만 있어서, 평소 벤치마크 조건에서 이 policy들이 끝낸 일을 얼마나 망치는지는 알 수 없다. [Table 2](https://arxiv.org/pdf/2612.19947v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.19947v1#page=12)

**확인 제안.** 더 길게 멈춰 본 label을 쓰면 Meta-World에서 줄어든 이득이 돌아올까? 물체가 튕겨 돌아오는 과제의 label을 60 step 정지로 다시 만들어 head를 학습하고 30·60·120 step에서 각각 채점해 보면 된다. 논문에서 정지 길이를 바꿔 다시 학습한 비교는 LIBERO의 π₀에만 있다. [Table 12](https://arxiv.org/pdf/2612.19947v1#page=28)

### 관련 논문

- [APE가 물체와 손가락 움직임을 추적해 실패를 감지하는 방법](/paper/p/2612.13848/)
