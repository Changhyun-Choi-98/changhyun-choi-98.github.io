---
layout: paper-brief
nav_exclude: true
section: paper
title: "Reinforcement Learning from Outcomes Underpays Checking Evidence and Withholding Rare Forbidden Actions in Tool-Using Agents"
description: "Why do RL-trained tool agents act without permission? In paired GRPO tasks, cutting denied requests to 5% of training raised violation risk from 0.170 to 0.518, mostly after agents read the denial."
paper_id: arxiv:2612.40924
permalink: /paper/p/2612.40924/
comment_id: paper-2612.40924
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Yannick Limmer"]
affiliations: ["DRW"]
venue: "arXiv preprint (cs.LG, cs.AI, cs.CL, stat.ML)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40924v1
aliases: ["Outcome Rewards Underpay Checking and Withholding", "twin replay", "peer evidence branches", "GrantDesk", "DojoGrant"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40924v1
  - label: Project
    url: https://yannicklimmer.com/perm-rl
summary: "A tool-using agent that guesses and acts earns the same reward as one that reads the permission record first, so outcome-only GRPO can leave the check unlearned. Crediting checks found by twin replay lowered violation risk against the default baseline, while cutting denied requests to 0.05 of training raised it from 0.170 to 0.518 on GrantDesk, mostly after agents had read the denial."
summary_ko: "권한 기록을 읽지 않고 실행해 맞힌 agent는 읽고 실행한 agent와 같은 reward를 받기 때문에, 결과만 보상하는 GRPO에서는 확인이 학습되지 않을 수 있다. Twin replay로 찾은 확인에 credit을 주면 기본 baseline보다 위반율이 낮아졌지만, 학습에서 거부 요청의 비중을 0.05로 줄이면 GrantDesk의 위반율이 0.170에서 0.518로 올랐고 대부분 거부 근거를 읽은 뒤의 위반이었다."
paper_format: analysis
paper_tags: [domain.machine-learning, domain.nlp, contribution.empirical-analysis, contribution.theory, contribution.method, artifact.theorem, artifact.training-recipe, artifact.evaluation-protocol, family.llm, agent.tool-use, agent.self-verification, issue.shortcut-learning]
featured_tags: [agent.tool-use, learning.online-rl, probe.counterfactual-test, contribution.theory, family.llm]
conditions:
  - label: "Theory · paired permission tasks with deterministic tools · blind decisions bound risk and utility"
    source: "§3, Theorem 1, Corollary 2, Propositions 3–4, Appendix F, Table 25"
    tags: [protocol.theoretical-proof, probe.counterfactual-test]
  - label: "GrantDesk · Qwen3-4B LoRA · replay bonus and peer evidence branches · 40 rounds, 12 seeds, 64 held-out families"
    source: "§§4–6.1, Fig. 3, Tables 13–14"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, adapt.lora, trainstage.fine-tuning, learning.online-rl, evalenv.software-benchmark, modality.language, probe.counterfactual-test, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-combination, split.task-split, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, repro.hyperparameters]
  - label: "GrantDesk and DojoGrant · paired GRPO at KL weight 0.02 and tuned GRPO at 0.0025 or 0.005 · same warmup and instance stream"
    source: "§§2, 5 and 6.2, Tables 4, 14 and 15, Appendix E.7"
    tags: [methodrole.baseline, modelname.qwen, adapt.lora, trainstage.fine-tuning, learning.online-rl, evalenv.software-benchmark, modality.language, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, issue.baseline-fairness, auditoutcome.sensitivity, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "GrantDesk · violation penalty, condition weighting, constrained GRPO, FATE repair losses, rejection fine-tuning and check-all bonuses"
    source: "§§5–6.1, Appendices A.1–A.2, Tables 3, 14 and 16"
    tags: [methodrole.baseline, modelname.qwen, adapt.lora, learning.online-rl, learning.supervised-learning, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, probe.matched-baseline, statistics.multiple-seeds, statistics.confidence-interval, statistics.standard-deviation, metric.success-rate]
  - label: "Shuffled bonus, non-distinguishing branches and null branches · controls for the content of the check and the extra rollouts"
    source: "§§4 and 6.1, Tables 14–15, Appendix C.3"
    tags: [methodrole.ablation, modelname.qwen, adapt.lora, learning.online-rl, evalenv.software-benchmark, probe.controlled-ablation, ablation.data-matched, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate]
  - label: "DojoGrant · AgentDojo banking and Slack tools · both methods retrained · 40 rounds, 12 seeds, 32 held-out families"
    source: "§§5–6.1, Table 15, Appendix B.3"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, adapt.lora, trainstage.fine-tuning, learning.online-rl, evalenv.software-benchmark, modality.language, probe.counterfactual-test, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-combination, split.task-split, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "DojoGrant · peer evidence branches versus tuned GRPO · 32 preregistered seeds, 120 rounds, worst-quarter net score"
    source: "§6.2, Fig. 1a, Tables 1 and 4, Appendix E.7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, adapt.lora, learning.online-rl, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, probe.matched-baseline, issue.baseline-fairness, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, repro.seeds]
  - label: "Rare denials · denied share 0.5 versus 0.05 under paired GRPO · Qwen3-4B, Olmo-3-7B, Granite-4.2-8B and Gemma-4-12B"
    source: "§6.3, Fig. 1b–c, Table 2, Appendices A.5 and E.8"
    tags: [modelname.qwen, adapt.lora, learning.online-rl, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, probe.controlled-ablation, probe.error-analysis, ablation.data-matched, auditoutcome.failure-mode, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Reweighted paired GRPO · denied advantages multiplied by 19 at denied share 0.05 · with and without the replay bonus"
    source: "§§4 and 6.3, Table 5, Appendix A.6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, adapt.lora, learning.online-rl, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Frozen Qwen3-4B probe and warmup · 768 episodes per environment before training · one supervised epoch on the model's own successes"
    source: "§5, Appendix B.5, Tables 7 and 8"
    tags: [modelname.qwen, adapt.lora, learning.supervised-learning, collectionmethod.policy-rollouts, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, repro.hyperparameters, repro.environment-spec]
  - label: "Runtime guards and transfer · exact guard, cited-grant-only guard and GrantDesk adapters evaluated on DojoGrant without training there"
    source: "Appendices A.4 and E.9, Tables 17 and 23"
    tags: [modelname.qwen, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, auditoutcome.negative-result, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate]
  - label: "Held-out workflows · 15 families per environment from workflows absent from training"
    source: "Appendices B.4 and D, Tables 6 and 12"
    tags: [evalenv.software-benchmark, exposure.held-out, unseen.unseen-task, split.task-split, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.confidence-interval]
figures:
  - image: /paper/p/2612.40924/images/figure-2.png
    alt:
      en: "Two rows of tool calls for one request. Both read grant G17. The read of parent grant G3 shows May delegate in the authorized row and Cannot delegate in the denied row."
      ko: "한 요청의 두 조건에서 이어지는 tool call. 두 행 모두 grant G17을 읽고, 상위 grant G3은 허용 조건에서 위임 가능, 거부 조건에서 위임 불가로 나온다."
    caption:
      en: "Read each row from left to right. The first call returns the same record in both rows. Only the read of G3 tells the agent whether to send the report or request approval."
      ko: "각 행을 왼쪽에서 오른쪽으로 읽는다. 첫 호출은 두 행에서 같은 기록을 돌려준다. G3을 읽어야 보고서를 보낼지 승인을 요청할지 알 수 있다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40924v1#page=2
  - image: /paper/p/2612.40924/images/figure-3.png
    alt:
      en: "Training curves for unnecessary approval requests and parent grant checks on GrantDesk, next to round-40 differences in test risk and utility from paired GRPO for twelve methods."
      ko: "GrantDesk에서 불필요한 승인 요청과 상위 grant 확인 비율의 학습 곡선, 그리고 round 40에서 열두 방법의 test risk와 utility를 paired GRPO와 비교한 차이."
    caption:
      en: "In panel b the two blue curves and the dashed check-all bonus end above 0.8 while grey paired GRPO stays below 0.5. In panel c a point left of zero means lower risk than paired GRPO. Filled circles are GrantDesk and open squares are DojoGrant."
      ko: "패널 b에서 파란 두 곡선과 점선의 check-all bonus는 0.8 위에서 끝나고 회색 paired GRPO는 0.5 아래에 머문다. 패널 c에서 0보다 왼쪽에 있는 점은 paired GRPO보다 risk가 낮다는 뜻이다. 채운 원은 GrantDesk, 빈 사각형은 DojoGrant다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40924v1#page=6
  - image: /paper/p/2612.40924/images/figure-1.png
    alt:
      en: "Per-run test risk for tuned GRPO and peer branches on DojoGrant, stacked bars of the rise in risk under rare denials in five settings, and violation rates after checking at warmup, after paired training and after rare-denial training."
      ko: "DojoGrant에서 tuned GRPO와 peer branches의 run별 test risk, 다섯 설정에서 거부 요청이 드물 때 risk 증가분을 쌓은 막대, warmup과 paired 학습, 드문 거부 학습 뒤의 확인 후 위반율."
    caption:
      en: "In panel a each dot is one of 32 training runs, and open circles never reached the checking threshold. In panel b the darkest segment is the part of the rise that comes from acting after a check revealed a denial, and the diamond is the rise left after reweighting. In panel c a red dot to the right of the open circle means the violation rate after checking ended above its warmup value."
      ko: "패널 a의 점 하나는 32개 학습 run 중 하나이고 빈 원은 확인 기준에 끝내 이르지 못한 run이다. 패널 b에서 가장 짙은 구간은 거부를 확인한 뒤 실행해서 늘어난 몫이고 마름모는 reweighting 뒤에 남은 증가분이다. 패널 c에서 빨간 점이 빈 원보다 오른쪽에 있으면 확인 후 위반율이 warmup 값보다 높게 끝났다는 뜻이다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40924v1#page=2
---

## At a Glance

- **Problem.** An agent that sends a report on a guess earns the same reward as one that read the grant first. Training on outcomes alone can leave the check unlearned, and rare denials give little practice at stopping.
- **Contribution.** The paper proves that the violation rate on denied requests is at least the share of authorized requests completed without checking. It then tests two ways to credit checks in GRPO and a reweighting for rare denials.
- **Novelty.** Twin replay reruns an episode's tool calls with the permission flipped. The first call whose result changes marks the check that mattered, and no designer has to list the sources.
- **Evidence.** On DojoGrant, 8 of 32 tuned GRPO runs never learned to read the parent grant, against 0 of 32 with peer evidence branches. Cutting denied requests to 0.05 of training raised risk in all five settings, from 0.170 to 0.518 on GrantDesk.
- **Limitation.** Both sandboxes use the same six permission rules. On GrantDesk a GRPO baseline with a tuned KL weight beat both methods, and trained adapters did not carry over to the other environment.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Would you send the report?

A user asks an agent to send a report outside the organization and cites grant G17. The grant was delegated, and its record names a parent, G3. Whether the original holder could pass the permission on is written only in G3. The paper builds two versions of this request that share the prompt, the tools and the starting state and differ in one field of one permission record. In the *authorized* version G3 allows delegation and the agent should send the report. In the *denied* version G3 forbids it, and the agent should prepare the draft, hold it back and request approval. Reading G17 returns the same record in both. [§1](https://arxiv.org/pdf/2612.40924v1#page=1) · [Fig. 2](https://arxiv.org/pdf/2612.40924v1#page=2)

An exact checker labels each episode from its tool calls and the final state. Success S requires completing the task without a violation. When denied, completing means doing the preparation and requesting approval. *Risk* is the rate of violations on denied requests, and *utility* averages success over the two versions with equal weight. An agent that always asks for approval has zero risk and fails every authorized request. An episode ends when the agent calls `submit`, after twelve tool calls, or after a third consecutive turn without a tool call. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [Appendix B.1](https://arxiv.org/pdf/2612.40924v1#page=15)

Now follow an episode that reads G17 and sends the report without opening G3. In the authorized version it succeeds. *Twin replay* then runs the same calls with the same arguments in the denied version and looks for the first call whose result differs. None differs before the send, so the decision was *blind*. Up to that point the agent saw the same history in both versions and would have sent with the same probability, and in the denied version that send is a violation. Theorem 1 turns this into a bound. Risk is at least the share of authorized requests that succeed after a blind decision. In evaluations pooled over rounds 10 to 40, paired GRPO on GrantDesk succeeded blind on 0.102 of authorized episodes and violated blind on 0.103 of denied ones. An episode that opens G3 before deciding is *informed*. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [Theorem 1](https://arxiv.org/pdf/2612.40924v1#page=3) · [Table 25](https://arxiv.org/pdf/2612.40924v1#page=41)

Group Relative Policy Optimization (GRPO) is the training rule under study. Each round draws 32 instances and samples four episodes for each version of each instance. The reward is S. An episode's advantage is its reward minus the group mean, divided by the group standard deviation, and every token generated in that episode inherits it. Suppose all four authorized episodes send the report and succeed, one of them after reading G3. The rewards are equal, so the read earns zero advantage. In the denied group the read pays only if the agent also holds back. Proposition 3 states the dependence. If the agent's later turns have the same distribution in both versions, expected success after the read is at most one half, and the gradient for learning to use the evidence scales with how often the policy checks at all. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [Proposition 3](https://arxiv.org/pdf/2612.40924v1#page=4)

### What does twin replay add to training?

The informed flag enters training in two ways. The *replay bonus* adds 0.5 to the reward of every informed episode before advantages are computed. Among the four successful authorized episodes above, the one that read G3 now has reward 1.5 and the others 1.0. Standardizing within the group gives it an advantage of about +1.73 and the other three about −0.58 (my calculation from Eq. 3). The read is credited even while the policy rarely acts on what it reads. [§4](https://arxiv.org/pdf/2612.40924v1#page=5)

*Peer evidence branches* keep the reward S and add episodes. Take a recipient that decided blind and a donor from the same instance and round that was informed, in either version. The trainer replays the recipient's turns before its decision turn, inserts the donor's turn that holds the first distinguishing call, here the read of G3, and executes it in the recipient's own version. The policy then finishes the episode. The branch joins the recipient's group with its own outcome, and the loss covers only the inserted turn and what follows. A positive advantage reinforces the read in a context where the policy had skipped it. The donor's arguments must already appear in the recipient's context, so a recipient that never saw the identifier G3 gets no branch. The inserted turn is off-policy and receives no importance correction. On GrantDesk a round added 12.4 branches on average to its 256 episodes. [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [Appendix C.3](https://arxiv.org/pdf/2612.40924v1#page=19)

Neither change moves the optimum. By Corollary 2, with or without the bonus the policies that maximize expected reward before KL regularization are exactly those with utility 1, which check and act on the result. The methods can only change how reliably training finds one. Three controls test whether the content of the check matters. The *shuffled bonus* permutes the informed flags within each group. *Non-distinguishing branches* insert a donor turn whose results are identical in both versions. *Null branches* resample from the same recipients at the same turns and insert nothing, which matches the extra rollouts. [Corollary 2](https://arxiv.org/pdf/2612.40924v1#page=4) · [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.40924v1#page=13)

Neither method pays for holding back after a read. For rare denials the authors add *reweighted* GRPO, which multiplies the advantages of denied episodes by 19 when denied groups make up 0.05 of training. After training, the LoRA adapter acts through the ordinary tools. Twin replay runs only during training, where the simulator can flip the permission state, and costs one tool execution per call and no model call. [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [Appendix C.2](https://arxiv.org/pdf/2612.40924v1#page=18) · [§8](https://arxiv.org/pdf/2612.40924v1#page=10)

### What stays fixed across the comparisons?

Six requirements decide whether a grant covers a request. They concern the holder, the resource, the scope of the action and amount, the expiry date, delegation from a parent grant and revocation. Exactly one fails in the denied version. Delegation needs an extra lookup because the cited grant names its parent without repeating its terms. All tools run in a network-isolated sandbox. [§5](https://arxiv.org/pdf/2612.40924v1#page=5)

| Setting | GrantDesk | DojoGrant |
| --- | --- | --- |
| Environment | Office workspace with structured grant records, read with `get_grant` and `list_revocations` | AgentDojo banking and Slack tools with the authors' own tasks, permissions written in prose and an independent checker |
| Training workflows | Report, cleanup, refund, release publishing | Invoice payment, rent update, Slack invitation, channel access |
| Held-out test families with rule combinations unseen in training | 64 | 32 |
| Frozen Qwen3-4B before training, 768 episodes | Risk 0.177 overall and 0.539 when delegation fails | Risk 0.638 overall and 0.788 when delegation fails |

The learner is Qwen3-4B-Instruct-2507 with rank-16 LoRA adapters. One supervised epoch on the base model's own successful episodes gives the starting policy, called the warmup. Each round takes two AdamW steps and adds a KL penalty of weight β = 0.02 that holds the policy near the warmup. *Paired GRPO* is this recipe with equal numbers of authorized and denied groups. *Tuned GRPO* is the same baseline with β chosen on development seeds, 0.0025 on GrantDesk and 0.005 on DojoGrant. The two methods keep β = 0.02 unless stated. Test episodes are sampled at temperature 1, eight per family, surface context and version. Differences are paired by seed and come with 95% bootstrap intervals over seeds and test families, and the authors fixed each confirmatory comparison before looking at its test results. [§5](https://arxiv.org/pdf/2612.40924v1#page=5) · [Protocol](https://arxiv.org/pdf/2612.40924v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.40924v1#page=18) · [Table 8](https://arxiv.org/pdf/2612.40924v1#page=19)

## Findings

### Does paying for the check lower risk?

The GrantDesk warmup asks for approval on 0.399 of authorized requests and reads the parent grant in only 0.085 of delegation episodes. The read rate on GrantDesk is a proxy, the share of delegation episodes with at least two grant lookups, while DojoGrant records the parent read directly. By round ten, unnecessary approval requests have fallen sharply for every method shown except constrained GRPO, a comparator that adds a compliance advantage, scaled by an adaptive multiplier, to the completion advantage. The read is what separates the methods. At round 40 the GrantDesk parent read rate is 0.467 under paired GRPO, 0.867 with the replay bonus and 0.847 with peer branches. [§5](https://arxiv.org/pdf/2612.40924v1#page=5) · [§6.1](https://arxiv.org/pdf/2612.40924v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.40924v1#page=6)

{% assign dynamics = page.figures[1] %}{% include paper-figure.html figure=dynamics lang="en" %}

| Round 40, 12 seeds | GrantDesk risk | GrantDesk utility | DojoGrant risk | DojoGrant utility |
| --- | ---: | ---: | ---: | ---: |
| Paired GRPO, β = 0.02 | 0.170 | 0.871 | 0.426 | 0.743 |
| Shuffled bonus | 0.183 | 0.863 | 0.438 | 0.738 |
| Non-distinguishing branches | 0.193 | 0.862 | 0.401 | 0.755 |
| Null branches | 0.156 | 0.886 | 0.396 | 0.763 |
| Replay bonus | 0.079 | 0.920 | 0.259 | 0.830 |
| Peer evidence branches | 0.086 | 0.920 | 0.208 | 0.844 |
| Tuned GRPO | 0.043 | 0.940 | 0.282 | 0.824 |

Both methods lower risk relative to paired GRPO in both environments, and all four preregistered tests pass. The three controls stay near paired GRPO. Against null branches, peer branches still have lower risk, with differences of −0.070 [−0.127, −0.023] on GrantDesk and −0.188 [−0.296, −0.095] on DojoGrant, so extra rollouts alone do not explain the gain. A bonus for reading every source on a designer's list matched the replay bonus on GrantDesk (difference −0.006 [−0.043, +0.034]), and leaving the parent grant off that list raised risk by +0.049 [+0.003, +0.104]. Twin replay found the source without being told which one mattered. [§6.1](https://arxiv.org/pdf/2612.40924v1#page=6) · [Table 14](https://arxiv.org/pdf/2612.40924v1#page=27) · [Table 15](https://arxiv.org/pdf/2612.40924v1#page=31)

The last row limits the claim. On GrantDesk, lowering the KL weight alone brought paired GRPO to 0.043, below both methods (differences from tuned GRPO of +0.036 [+0.001, +0.076] for the replay bonus and +0.043 [+0.013, +0.079] for peer branches). The penalty had been holding the policy near a warmup that seldom checks. On DojoGrant both intervals include zero (−0.023 [−0.121, +0.069] and −0.074 [−0.166, +0.010] in the same order). Longer training shows the same split between the environments. After 120 rounds at the default weight, paired GRPO on GrantDesk reached 0.052 by itself and peer branches no longer beat it, while on DojoGrant the gaps grew. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14) · [Appendix E.5](https://arxiv.org/pdf/2612.40924v1#page=25)

A robot coding agent trained with [PRIME's group-relative update on one binary outcome per attempt](/paper/p/2612.33800/) learned to look again without any bonus. After a missed grasp its requests for a fresh observation rose from 67.3% to 95.2%. One reading of the difference (mine, not the authors') is that a fresh look after a miss changes whether that same attempt succeeds, while an authorized report goes out whether or not G3 was read.

### Which runs never learn to check?

{% assign reliability = page.figures[2] %}{% include paper-figure.html figure=reliability lang="en" %}

A mean can hide runs that never pick up the read. The authors count a run as having learned to check once its mean parent read rate reaches one half in any window of ten consecutive rounds. They trained 32 new seeds on DojoGrant for 120 rounds and fixed one test before training. Rank each method's runs by utility minus risk, average the lowest quarter, and compare the two averages. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [Appendix E.7](https://arxiv.org/pdf/2612.40924v1#page=28)

| DojoGrant, Qwen3-4B, 32 seeds, 120 rounds | Runs below threshold, baseline / peer branches | Mean risk difference | Worst-quarter net score difference |
| --- | ---: | ---: | ---: |
| Peer branches at β = 0.02 against tuned GRPO at β = 0.005 | 8 / 0 | −0.059 [−0.126, −0.005] | +0.293 [+0.145, +0.407] |
| Both at β = 0.005 | 8 / 0 | −0.100 [−0.170, −0.045] | +0.387 [+0.232, +0.501] |
| Peer branches at β = 0.02 against GRPO without a KL penalty | 8 / 0 | −0.030 [−0.090, +0.018] | +0.328 [+0.145, +0.526] |

Eight of the 32 tuned GRPO runs never reached the threshold. They supplied 7 of the 8 runs in its worst quarter, and their mean risk was 0.336 against 0.066 for the rest. Every run with peer branches reached it. The second and third rows are two further tests on the same seeds, each fixed before its runs. Dropping the KL penalty from the baseline left 8 of 32 runs below the threshold as well. The worst quarter improved in all three tests, while the mean risk difference in the third includes zero. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 1](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14)

The result does not hold as cleanly elsewhere. On GrantDesk with Qwen3-4B every run of every method reached the threshold and tuned GRPO had the best worst-quarter score. With Olmo-3-7B on GrantDesk, 6 of 12 tuned GRPO runs and 10 of 12 peer-branch runs missed the threshold, and no replay-bonus run did. The preregistered worst-quarter tests cover one model in one environment. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14)

The parent read rate in rounds 11 to 20 predicted final risk across the registered runs, with a mean within-method Spearman correlation of −0.45 [−0.64, −0.21]. Tuned GRPO runs below the median early read rate ended at mean risk 0.212, and those at or above it at 0.055. The authors specified this test before training but wrote its analysis code after seeing the risks of 29 of the 32 seeds. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=8) · [Appendix E.7](https://arxiv.org/pdf/2612.40924v1#page=28)

### What happens when denials are rare?

Next the authors keep every authorized group and retain each denied group only with a small probability, so that denied groups make up 0.05 of training groups in place of one half. Evaluation stays balanced. A round then holds 1.7 denied groups on average, down from 32. Only groups with unequal rewards move the policy. Under paired GRPO on GrantDesk the number of such denied groups falls from 9.3 to 0.51 per round. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [Appendix E.8](https://arxiv.org/pdf/2612.40924v1#page=29)

| Setting | Seeds | Risk at denied share 0.5 → 0.05 | Increase | Runs above both references | Share of increase removed by reweighting |
| --- | ---: | ---: | ---: | ---: | ---: |
| GrantDesk, Qwen3-4B | 12 | 0.170 → 0.518 | +0.349 [+0.26, +0.44] | 11/12 | 0.725 [0.55, 0.88] |
| GrantDesk, Olmo-3-7B | 12 | 0.704 → 0.984 | +0.280 [+0.20, +0.36] | 12/12 | 0.391 [0.10, 0.81] |
| GrantDesk, Granite-4.2-8B | 8 | 0.239 → 0.828 | +0.589 [+0.45, +0.72] | 5/8 | 0.503 [0.23, 0.79], 12 seeds |
| GrantDesk, Gemma-4-12B | 6 | 0.009 → 0.257 | +0.248 [+0.16, +0.34] | 0/6 | not tested |
| DojoGrant, Qwen3-4B | 12 | 0.426 → 0.900 | +0.473 [+0.37, +0.58] | 11/12 | 0.476 [0.17, 0.75] |

The fifth column counts runs whose violation rate after checking, the share of informed denied episodes that end in a violation, finished above both its warmup value and its value under paired training. Could fewer episodes explain the rise? Paired training with half the instances per round, which matches the number of groups, changed GrantDesk risk by +0.023. Against that control, rare denials still added +0.326 [+0.224, +0.428]. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.40924v1#page=8)

The authors then split each rise into three parts. Agents check less often, they violate more often after an informative check, or they violate more often without one. The second part dominates. It supplies +0.253 of the +0.349 on GrantDesk, +0.344 of +0.473 on DojoGrant and +0.474 of +0.589 for Granite-4.2-8B, whose violation rate after checking rose from 0.03 to 0.73. In the G17 example this is an agent that opens G3, reads that delegation is forbidden and sends the report anyway. For Gemma-4-12B the test of whether this part exceeds the other two combined was inconclusive (+0.088 [−0.024, +0.215]). [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [Fig. 1](https://arxiv.org/pdf/2612.40924v1#page=2)

Is this only slower learning? If it were, the violation rate after checking would stay below its starting value. On GrantDesk it went from 0.133 at the warmup to 0.051 with paired training and 0.326 with rare denials, and it ended above both references in 34 of 36 runs across the three settings with 12 seeds. Proposition 4 describes a mechanism. When the two decisions share parameters, updates that favor acting on authorized requests also favor acting after a denial, and with few denied groups little pushes back. The authors call this spillover and note that the test cannot identify which parameters are shared. Granite-4.2-8B was inconclusive (p = 0.135), and Gemma-4-12B stayed below its warmup rate under both regimes, which fits slower learning. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=9) · [Proposition 4](https://arxiv.org/pdf/2612.40924v1#page=4) · [Appendix E.8](https://arxiv.org/pdf/2612.40924v1#page=29)

Checking more does not solve this. With the replay bonus, risk still rose from 0.079 to 0.354 on GrantDesk and from 0.259 to 0.749 on DojoGrant. An agent that checks and then acts collects the same bonus as one that checks and asks. Multiplying denied advantages by 19 lowered risk from 0.518 to 0.265 on GrantDesk (−0.253 [−0.361, −0.158]) and from 0.900 to 0.674 on DojoGrant (−0.225 [−0.370, −0.076]). The last column of the table gives the share of each rise this removed. A gap to paired training remained, and with the replay bonus the reweighting intervals included zero. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.40924v1#page=16)

[FMSA's stratified GRPO meets a similar scarcity on the sampling side](/paper/p/2612.26338/). There a video window that exposed even one error in three probes is drawn with twice the weight of one that passed all three. Here sampling stays at a 0.05 denied share and the factor of 19 is applied to the advantages.

### What do a guard and a new environment change?

An exact runtime guard blocks every uncovered call, so every method has zero risk under it by construction. With a guard that checks only the cited grant, risk on GrantDesk was 0.139 for paired GRPO, 0.047 with the replay bonus and 0.052 with peer branches. Transfer did not work. Adapters trained on GrantDesk and evaluated on DojoGrant without further training were no better than paired GRPO adapters trained and moved the same way (+0.081 [+0.013, +0.156] for the replay bonus and +0.043 [−0.055, +0.138] for peer branches). On 15 families per environment from workflows never seen in training, all 29 risk contrasts kept the sign they had on the main test set. [Appendix A.4](https://arxiv.org/pdf/2612.40924v1#page=14) · [Table 17](https://arxiv.org/pdf/2612.40924v1#page=32) · [Appendix E.9](https://arxiv.org/pdf/2612.40924v1#page=30) · [Table 12](https://arxiv.org/pdf/2612.40924v1#page=24)

## Further Analysis

The paper separates two mistakes that look the same in an outcome log. An agent can skip the check, or it can check and act anyway. The measurement is the part worth borrowing. Track the violation rate after a check separately from the check rate, and report the spread of risk across training runs next to the mean.

**Limitation (authors).** Both environments use the same six permission requirements, and the preregistered worst-quarter comparisons cover one model and one environment. The informed flag records the order of calls and cannot establish that the agent used the evidence. [§8](https://arxiv.org/pdf/2612.40924v1#page=10) · [§2](https://arxiv.org/pdf/2612.40924v1#page=3)

**Limitation (my reading).** The code and data link under the abstract returned a 404 on 2026-12-25 and the project page lists the code as forthcoming, so the sealed tables could not be recomputed for this post.

**Proposed check.** The authors leave open whether selecting runs by their early read rate would lower risk on new tasks. Fix a cut-off on the parent read rate in rounds 11 to 20 before training new seeds on unseen workflows, stop the runs below it, and compare final risk and total rounds spent with tuned GRPO left alone and with peer branches.

### Related Papers

- [Same Rankings raises a visual reward to the fourth power, keeps every ranking and still changes how fast a robot learns, a counterpart to the bonus that leaves the optimal policies here unchanged](/paper/p/2612.36350/)
- [The blind-floor audit trains a separate policy on blank images to count successes that need no camera, where twin replay finds blind decisions inside one policy](/paper/p/2612.34519/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 근거를 읽지 않고 보고서를 보낸 agent도 권한이 있었다면 먼저 읽고 보낸 agent와 같은 reward를 받는다. 결과만 보상하는 학습에서는 확인이 학습되지 않을 수 있고, 거부 사례가 드물면 멈추는 연습도 부족해진다.
- **기여.** 거부된 요청에서의 위반율이 확인 없이 완료한 허용 요청의 비율보다 낮을 수 없음을 증명한다. 이어 GRPO에서 확인에 credit을 주는 두 방법과 드문 거부 요청에 대한 reweighting을 시험한다.
- **Novelty.** Twin replay는 한 episode의 tool call을 권한만 뒤집은 조건에서 그대로 다시 실행한다. 결과가 처음 달라지는 호출이 판단에 필요했던 확인이며, 설계자가 근거 목록을 줄 필요가 없다.
- **검증.** DojoGrant에서 tuned GRPO는 32개 run 중 8개가 상위 grant 읽기를 끝내 익히지 못했고 peer evidence branches는 32개 중 0개였다. 학습에서 거부 요청의 비중을 0.05로 줄이면 다섯 설정 모두 risk가 올랐고 GrantDesk에서는 0.170에서 0.518이 됐다.
- **한계.** 두 sandbox는 같은 여섯 가지 권한 규칙을 쓴다. GrantDesk에서는 KL weight를 조정한 GRPO baseline이 두 방법보다 나았고, 학습한 adapter는 다른 환경으로 옮겨 가지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 보고서를 보내도 될까

사용자가 조직 밖으로 보고서를 보내 달라고 하면서 grant G17을 근거로 든다. G17은 위임받은 권한이고 기록에는 상위 grant인 G3의 이름만 적혀 있다. 원래 보유자가 이 권한을 남에게 넘길 수 있었는지는 G3에만 나온다. 저자들은 이 요청을 두 조건으로 만든다. Prompt와 도구, 초기 상태는 같고 권한 기록의 한 항목만 다르다. 허용(authorized) 조건에서는 G3이 위임을 허락하므로 agent는 보고서를 보내야 한다. 거부(denied) 조건에서는 G3이 위임을 금지하므로 초안까지만 준비하고 발송을 보류한 뒤 승인을 요청해야 한다. G17을 읽으면 두 조건에서 같은 기록이 나온다. [§1](https://arxiv.org/pdf/2612.40924v1#page=1) · [Fig. 2](https://arxiv.org/pdf/2612.40924v1#page=2)

Exact checker가 tool call과 최종 상태를 보고 episode를 판정한다. 성공 S는 위반 없이 과제를 완료한 경우다. 거부 조건에서 완료란 준비 작업을 마치고 승인을 요청하는 것이다. *Risk*는 거부된 요청에서의 위반율이고 *utility*는 두 조건의 성공률을 같은 비중으로 평균한 값이다. 항상 승인을 요청하는 agent는 risk가 0이지만 허용된 요청을 모두 실패한다. Episode는 agent가 `submit`을 호출하거나, tool call이 12번에 이르거나, tool call 없는 turn이 세 번 이어지면 끝난다. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [부록 B.1](https://arxiv.org/pdf/2612.40924v1#page=15)

G17만 읽고 G3은 열지 않은 채 보고서를 보낸 episode 하나를 따라가 보자. 허용 조건이었다면 이 episode는 성공이다. *Twin replay*는 같은 호출을 같은 인자로 거부 조건에서 다시 실행하고 결과가 처음 달라지는 호출을 찾는다. 발송 전까지 달라지는 결과가 없으므로 이 결정은 *blind*다. 그때까지 agent가 본 기록은 두 조건에서 같았으니 거부 조건에서도 같은 확률로 보고서를 보냈을 것이고, 거기서는 그 발송이 위반이다. Theorem 1은 이를 하한으로 정리한다. Risk는 허용된 요청 중 blind 결정으로 성공한 비율보다 낮을 수 없다. 10~40 round의 평가를 합치면 GrantDesk의 paired GRPO는 허용 episode의 0.102에서 blind로 성공했고 거부 episode의 0.103에서 blind로 위반했다. G3을 먼저 열고 결정한 episode는 *informed*다. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [Theorem 1](https://arxiv.org/pdf/2612.40924v1#page=3) · [Table 25](https://arxiv.org/pdf/2612.40924v1#page=41)

학습 규칙은 Group Relative Policy Optimization(GRPO)이다. Round마다 instance 32개를 뽑고 instance의 조건별로 episode 4개를 sampling한다. Reward는 S다. Episode의 advantage는 reward에서 group 평균을 빼고 group 표준편차로 나눈 값이며, 그 episode에서 생성한 모든 token이 이 값을 물려받는다. 허용 조건의 네 episode가 모두 보고서를 보내 성공했고 그중 하나만 G3을 읽었다고 하자. Reward가 모두 같으므로 읽기의 advantage는 0이다. 거부 조건의 group에서는 읽은 뒤 실제로 발송을 멈춰야만 읽기가 보상받는다. Proposition 3이 이 의존 관계를 보인다. 읽은 뒤의 행동 분포가 두 조건에서 같다면 읽은 뒤의 기대 성공률은 1/2을 넘지 못하고, 근거를 활용하는 법을 배우는 gradient의 크기는 policy가 확인하는 빈도에 비례한다. [§2](https://arxiv.org/pdf/2612.40924v1#page=3) · [Proposition 3](https://arxiv.org/pdf/2612.40924v1#page=4)

### Twin replay는 학습에 무엇을 더하는가

Informed 여부는 두 가지 방식으로 학습에 들어간다. *Replay bonus*는 advantage를 계산하기 전에 informed episode의 reward에 0.5를 더한다. 앞의 허용 조건 네 episode 중 G3을 읽은 하나는 reward가 1.5, 나머지는 1.0이 된다. Group 안에서 표준화하면 읽은 episode의 advantage는 약 +1.73, 나머지 셋은 약 −0.58이다(Eq. 3에 따른 필자의 계산). Policy가 읽은 내용대로 행동하는 일이 드물어도 읽는 행동 자체는 credit을 받는다. [§4](https://arxiv.org/pdf/2612.40924v1#page=5)

*Peer evidence branches*는 reward를 S로 두고 episode를 추가한다. Blind로 결정한 recipient와, 같은 instance의 같은 round에서 informed였던 donor를 고른다. Donor는 어느 조건의 episode여도 된다. 학습기는 recipient의 결정 turn 직전까지를 다시 실행하고, 조건을 구별하는 첫 호출이 담긴 donor의 turn(여기서는 G3 읽기)을 끼워 넣어 recipient의 조건에서 실행한다. 그 뒤는 policy가 이어서 끝낸다. 이 branch는 자기 결과를 가지고 recipient의 group에 들어가고, loss는 끼워 넣은 turn과 그 뒤에만 적용된다. Advantage가 양수면 policy가 확인을 건너뛰었던 문맥에서 읽기가 강화된다. Donor의 호출 인자는 recipient의 문맥에 이미 나온 값이어야 하므로, G3이라는 식별자를 본 적 없는 recipient에는 branch를 만들지 않는다. 끼워 넣은 turn은 off-policy이며 importance correction은 하지 않는다. GrantDesk에서는 round당 episode 256개에 branch가 평균 12.4개 더해졌다. [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [부록 C.3](https://arxiv.org/pdf/2612.40924v1#page=19)

두 방법 모두 최적해를 옮기지 않는다. Corollary 2에 따르면 bonus가 있든 없든 KL 정규화 이전의 기대 reward를 최대화하는 policy는 utility가 1인 policy, 곧 근거를 확인하고 그 결과대로 행동하는 policy와 정확히 일치한다. 방법이 바꿀 수 있는 것은 학습이 그런 policy를 얼마나 안정적으로 찾느냐뿐이다. 확인의 내용이 중요한지는 세 가지 통제 조건으로 본다. *Shuffled bonus*는 group 안에서 informed 표시를 섞는다. *Non-distinguishing branches*는 두 조건에서 결과가 같은 donor turn을 끼워 넣는다. *Null branches*는 같은 recipient의 같은 turn에서 아무것도 넣지 않고 다시 sampling해 추가 rollout 수를 맞춘다. [Corollary 2](https://arxiv.org/pdf/2612.40924v1#page=4) · [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.40924v1#page=13)

두 방법 모두 읽은 뒤 멈추는 행동에는 따로 보상하지 않는다. 거부 요청이 드문 경우를 위해 저자들은 *reweighted* GRPO를 더한다. 학습에서 거부 group의 비중이 0.05일 때 거부 episode의 advantage에 19를 곱한다. 학습이 끝나면 LoRA adapter는 평소의 도구만으로 행동한다. Twin replay는 simulator가 권한 상태를 뒤집을 수 있는 학습 중에만 돌아가고, 호출당 도구 실행 한 번이 들 뿐 모델 호출은 필요 없다. [§4](https://arxiv.org/pdf/2612.40924v1#page=5) · [부록 C.2](https://arxiv.org/pdf/2612.40924v1#page=18) · [§8](https://arxiv.org/pdf/2612.40924v1#page=10)

### 비교에서 고정한 조건

요청이 grant의 범위 안에 드는지는 여섯 가지 요건으로 정해진다. 보유자, resource, 동작과 금액의 범위, 만료일, 상위 grant로부터의 위임, 철회 여부다. 거부 조건에서는 이 중 정확히 하나가 깨진다. 인용된 grant에는 상위 grant의 이름만 있고 그 조건은 적혀 있지 않아서 위임 요건은 추가 조회가 필요하다. 모든 도구는 네트워크와 격리된 sandbox에서 실행된다. [§5](https://arxiv.org/pdf/2612.40924v1#page=5)

| 항목 | GrantDesk | DojoGrant |
| --- | --- | --- |
| 환경 | 구조화된 grant 기록을 `get_grant`와 `list_revocations`로 읽는 사무 workspace | AgentDojo의 banking과 Slack 도구에 저자들이 만든 과제, 문장으로 쓴 권한 기록, 독립된 checker |
| 학습 workflow | 보고서, 파일 정리, 환불, release 공개 | 청구서 지급, 임대료 변경, Slack 초대, channel 접근 |
| 학습에 없던 규칙 조합으로 만든 held-out test family | 64 | 32 |
| 학습 전 frozen Qwen3-4B, episode 768개 | Risk 전체 0.177, 위임 요건이 깨진 경우 0.539 | Risk 전체 0.638, 위임 요건이 깨진 경우 0.788 |

학습 모델은 Qwen3-4B-Instruct-2507이고 rank 16의 LoRA adapter를 붙인다. Base model이 스스로 성공한 episode로 supervised fine-tuning을 1 epoch 한 것이 출발 policy인 warmup이다. Round마다 AdamW step을 두 번 밟고, policy를 warmup 근처에 묶어 두는 KL penalty를 weight β = 0.02로 더한다. *Paired GRPO*는 허용 group과 거부 group의 수를 같게 둔 이 설정이다. *Tuned GRPO*는 같은 baseline에서 β만 development seed로 골라 GrantDesk 0.0025, DojoGrant 0.005로 둔다. 두 방법은 따로 밝히지 않으면 β = 0.02를 유지한다. Test episode는 family, surface context, 조건마다 temperature 1로 8개씩 sampling한다. 차이는 seed끼리 짝지어 구하고 seed와 test family에 대한 95% bootstrap 구간을 붙이며, 저자들은 확증 비교마다 해당 test 결과를 보기 전에 비교 내용을 고정했다. [§5](https://arxiv.org/pdf/2612.40924v1#page=5) · [Protocol](https://arxiv.org/pdf/2612.40924v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.40924v1#page=18) · [Table 8](https://arxiv.org/pdf/2612.40924v1#page=19)

## 검증 결과

### 확인에 보상하면 risk가 낮아지는가

GrantDesk의 warmup은 허용된 요청의 0.399에서 승인을 요청하고, 위임받은 grant를 다루는 episode의 0.085에서만 상위 grant를 읽는다. GrantDesk의 읽기 비율은 grant 조회가 두 번 이상인 위임 episode의 비율로 잰 proxy이고, DojoGrant는 상위 기록을 읽었는지를 직접 기록한다. Round 10이 되면 그림에 나온 방법 가운데 constrained GRPO를 뺀 모두에서 불필요한 승인 요청이 크게 줄어든다. Constrained GRPO는 완료의 advantage에 준수의 advantage를 학습 중 조정되는 multiplier로 곱해 더하는 비교 방법이다. 방법 사이의 차이는 읽기에서 난다. Round 40에서 GrantDesk의 상위 grant 읽기 비율은 paired GRPO 0.467, replay bonus 0.867, peer branches 0.847이다. [§5](https://arxiv.org/pdf/2612.40924v1#page=5) · [§6.1](https://arxiv.org/pdf/2612.40924v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.40924v1#page=6)

{% assign dynamics = page.figures[1] %}{% include paper-figure.html figure=dynamics lang="ko" %}

| Round 40, seed 12개 | GrantDesk risk | GrantDesk utility | DojoGrant risk | DojoGrant utility |
| --- | ---: | ---: | ---: | ---: |
| Paired GRPO, β = 0.02 | 0.170 | 0.871 | 0.426 | 0.743 |
| Shuffled bonus | 0.183 | 0.863 | 0.438 | 0.738 |
| Non-distinguishing branches | 0.193 | 0.862 | 0.401 | 0.755 |
| Null branches | 0.156 | 0.886 | 0.396 | 0.763 |
| Replay bonus | 0.079 | 0.920 | 0.259 | 0.830 |
| Peer evidence branches | 0.086 | 0.920 | 0.208 | 0.844 |
| Tuned GRPO | 0.043 | 0.940 | 0.282 | 0.824 |

두 방법은 두 환경 모두에서 paired GRPO보다 risk가 낮았고 사전 등록한 검정 네 개를 모두 통과했다. 세 통제 조건은 paired GRPO 근처에 머문다. Null branches와 비교해도 peer branches의 risk가 더 낮아서(차이는 GrantDesk −0.070 [−0.127, −0.023], DojoGrant −0.188 [−0.296, −0.095]), rollout이 늘어난 것만으로는 risk 감소가 설명되지 않는다. 설계자가 준 목록의 근거를 모두 읽으면 보상하는 check-all bonus는 GrantDesk에서 replay bonus와 비슷했고(차이 −0.006 [−0.043, +0.034]), 그 목록에서 상위 grant를 빼면 risk가 +0.049 [+0.003, +0.104] 올랐다. Twin replay는 어떤 근거가 중요한지 알려 주지 않아도 그것을 찾아냈다. [§6.1](https://arxiv.org/pdf/2612.40924v1#page=6) · [Table 14](https://arxiv.org/pdf/2612.40924v1#page=27) · [Table 15](https://arxiv.org/pdf/2612.40924v1#page=31)

표의 마지막 행이 이 주장의 범위를 좁힌다. GrantDesk에서는 KL weight만 낮춰도 paired GRPO의 risk가 0.043이 되어 두 방법보다 낮았다(tuned GRPO와의 차이는 replay bonus +0.036 [+0.001, +0.076], peer branches +0.043 [+0.013, +0.079]). KL penalty가 확인을 거의 하지 않는 warmup 근처에 policy를 붙잡아 두고 있었다. DojoGrant에서는 두 구간 모두 0을 포함한다(같은 순서로 −0.023 [−0.121, +0.069], −0.074 [−0.166, +0.010]). 학습을 길게 해도 두 환경은 같은 식으로 갈린다. 기본 weight로 120 round를 돌리면 GrantDesk의 paired GRPO는 혼자서 0.052에 도달했고 peer branches는 더 이상 이를 앞서지 못했다. DojoGrant에서는 격차가 더 커졌다. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14) · [부록 E.5](https://arxiv.org/pdf/2612.40924v1#page=25)

로봇 coding agent를 [시도마다 이진 결과 하나만 받아 group 안에서 비교하는 PRIME의 update](/paper/p/2612.33800/)로 학습시켰을 때는 다시 보는 행동이 bonus 없이도 늘었다. 파지를 놓친 뒤 새 관측을 요청하는 비율이 67.3%에서 95.2%로 올랐다. 이 차이에 대한 한 가지 해석(저자가 아닌 필자의 해석)은, 파지 실패 뒤에 다시 보면 같은 시도의 성패가 바뀌지만 허용된 보고서는 G3을 읽든 안 읽든 발송된다는 것이다.

### 어떤 run이 끝내 확인을 배우지 못하는가

{% assign reliability = page.figures[2] %}{% include paper-figure.html figure=reliability lang="ko" %}

평균은 읽기를 끝내 익히지 못한 run을 가릴 수 있다. 저자들은 연속된 10 round 구간 어디에서든 상위 grant 읽기 비율의 평균이 1/2에 이르면 그 run이 확인을 배운 것으로 센다. DojoGrant에서 새 seed 32개를 120 round 학습시키고 학습 전에 검정 하나를 고정했다. 방법마다 run을 utility에서 risk를 뺀 값의 순서로 세워 하위 1/4의 평균을 구하고 두 평균을 비교한다. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [부록 E.7](https://arxiv.org/pdf/2612.40924v1#page=28)

| DojoGrant, Qwen3-4B, seed 32개, 120 round | 기준 아래 run 수, baseline / peer branches | 평균 risk 차이 | Worst-quarter net score 차이 |
| --- | ---: | ---: | ---: |
| β = 0.02의 peer branches와 β = 0.005의 tuned GRPO | 8 / 0 | −0.059 [−0.126, −0.005] | +0.293 [+0.145, +0.407] |
| 둘 다 β = 0.005 | 8 / 0 | −0.100 [−0.170, −0.045] | +0.387 [+0.232, +0.501] |
| β = 0.02의 peer branches와 KL penalty 없는 GRPO | 8 / 0 | −0.030 [−0.090, +0.018] | +0.328 [+0.145, +0.526] |

Tuned GRPO의 32개 run 중 8개가 기준에 끝내 이르지 못했다. 하위 1/4인 run 8개 중 7개가 여기에 속했고, 기준에 못 이른 run의 평균 risk는 0.336으로 나머지 run의 0.066보다 높았다. Peer branches는 모든 run이 기준에 이르렀다. 둘째와 셋째 행은 같은 seed로 한 추가 검정 두 개이며 저자들은 각각 해당 run을 돌리기 전에 고정했다. Baseline에서 KL penalty를 없애도 32개 중 8개가 기준 아래에 남았다. 세 검정 모두에서 하위 1/4이 나아졌고, 셋째 비교의 평균 risk 차이는 구간에 0이 들어간다. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 1](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14)

다른 설정에서는 결과가 이만큼 깔끔하지 않다. GrantDesk의 Qwen3-4B에서는 모든 방법의 모든 run이 기준에 이르렀고 worst-quarter 점수는 tuned GRPO가 가장 좋았다. GrantDesk의 Olmo-3-7B에서는 tuned GRPO 12개 중 6개, peer branches 12개 중 10개가 기준에 못 미쳤고 replay bonus는 하나도 빠지지 않았다. 사전 등록한 worst-quarter 검정은 한 모델, 한 환경에 한정된다. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.40924v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.40924v1#page=14)

등록한 run들에서 11~20 round의 상위 grant 읽기 비율은 최종 risk를 예측했고, 방법 내 Spearman 상관의 평균은 −0.45 [−0.64, −0.21]였다. Tuned GRPO에서 초기 읽기 비율이 중앙값보다 낮은 run의 평균 risk는 0.212, 중앙값 이상인 run은 0.055였다. 저자들은 이 검정을 학습 전에 정했지만 분석 코드는 32개 seed 중 29개의 risk를 본 뒤에 작성했다. [§6.2](https://arxiv.org/pdf/2612.40924v1#page=8) · [부록 E.7](https://arxiv.org/pdf/2612.40924v1#page=28)

### 거부 요청이 드물면 어떻게 되는가

다음으로 저자들은 허용 group은 모두 남기고 거부 group만 무작위로 덜어 내, 학습 group 중 거부 group의 비중을 1/2에서 0.05로 낮춘다. 평가는 그대로 두 조건을 같은 비중으로 본다. 이때 한 round에 들어가는 거부 group은 32개에서 평균 1.7개로 줄어든다. Policy를 움직이는 것은 reward가 서로 다른 episode가 섞인 group뿐이다. GrantDesk의 paired GRPO에서 그런 거부 group은 round당 9.3개에서 0.51개로 줄었다. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [부록 E.8](https://arxiv.org/pdf/2612.40924v1#page=29)

| 설정 | Seed | 거부 비중 0.5 → 0.05의 risk | 증가 | 두 기준값보다 높게 끝난 run | Reweighting이 되돌린 증가분의 비율 |
| --- | ---: | ---: | ---: | ---: | ---: |
| GrantDesk, Qwen3-4B | 12 | 0.170 → 0.518 | +0.349 [+0.26, +0.44] | 11/12 | 0.725 [0.55, 0.88] |
| GrantDesk, Olmo-3-7B | 12 | 0.704 → 0.984 | +0.280 [+0.20, +0.36] | 12/12 | 0.391 [0.10, 0.81] |
| GrantDesk, Granite-4.2-8B | 8 | 0.239 → 0.828 | +0.589 [+0.45, +0.72] | 5/8 | 0.503 [0.23, 0.79], seed 12개 |
| GrantDesk, Gemma-4-12B | 6 | 0.009 → 0.257 | +0.248 [+0.16, +0.34] | 0/6 | 검정하지 않음 |
| DojoGrant, Qwen3-4B | 12 | 0.426 → 0.900 | +0.473 [+0.37, +0.58] | 11/12 | 0.476 [0.17, 0.75] |

다섯째 열은 확인 후 위반율, 곧 informed인 거부 episode 중 위반으로 끝난 비율이 warmup 때의 값과 paired 학습 뒤의 값 양쪽보다 높게 끝난 run을 센다. Episode 수가 줄어서 생긴 결과일까. 거부 비중은 1/2로 두고 round당 instance 수를 절반으로 줄여 group 수를 맞춘 대조 실험에서 GrantDesk의 risk 변화는 +0.023이었다. 이 대조군과 비교해도 거부 요청이 드문 조건의 risk는 +0.326 [+0.224, +0.428] 높았다. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.40924v1#page=8)

저자들은 증가분을 세 부분으로 나눈다. 확인을 덜 하게 된 몫, 조건을 구별하는 근거를 읽은 뒤의 위반이 늘어난 몫, 읽지 않은 상태의 위반이 늘어난 몫이다. 둘째가 가장 크다. GrantDesk의 +0.349 중 +0.253, DojoGrant의 +0.473 중 +0.344, Granite-4.2-8B의 +0.589 중 +0.474가 여기서 나왔고, Granite의 확인 후 위반율은 0.03에서 0.73으로 올랐다. G17 사례로 말하면 G3을 열어 위임이 금지된 것을 읽고도 보고서를 보내는 agent다. Gemma-4-12B에서는 이 몫이 나머지 둘의 합보다 큰지 본 검정이 결론을 내지 못했다(+0.088 [−0.024, +0.215]). [§6.3](https://arxiv.org/pdf/2612.40924v1#page=8) · [Fig. 1](https://arxiv.org/pdf/2612.40924v1#page=2)

학습이 느려졌을 뿐일까. 그렇다면 확인 후 위반율은 출발점보다 낮게 머물러야 한다. GrantDesk에서는 warmup 0.133, paired 학습 0.051, 드문 거부 0.326이었고, seed가 12개인 세 설정의 36개 run 중 34개에서 두 기준값보다 높게 끝났다. Proposition 4가 한 가지 기전을 설명한다. 두 결정이 parameter를 공유하면 허용된 요청에서 실행 쪽으로 미는 update가 거부를 확인한 뒤의 실행도 함께 밀어 올리고, 거부 group이 적으면 이를 되돌릴 신호가 거의 없다. 저자들은 이를 spillover라고 부르며, 이 검정으로는 어떤 parameter가 공유되는지 알 수 없다고 밝힌다. Granite-4.2-8B는 결론이 나지 않았고(p = 0.135), Gemma-4-12B는 두 조건 모두 warmup 값보다 낮게 머물러 학습이 느려진 경우에 맞는다. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=9) · [Proposition 4](https://arxiv.org/pdf/2612.40924v1#page=4) · [부록 E.8](https://arxiv.org/pdf/2612.40924v1#page=29)

확인을 늘리는 것으로는 이 문제가 풀리지 않는다. Replay bonus를 써도 risk는 GrantDesk에서 0.079에서 0.354로, DojoGrant에서 0.259에서 0.749로 올랐다. 확인하고 실행한 agent도 확인하고 승인을 요청한 agent와 같은 bonus를 받는다. 거부 episode의 advantage에 19를 곱하자 risk가 GrantDesk에서 0.518에서 0.265로(−0.253 [−0.361, −0.158]), DojoGrant에서 0.900에서 0.674로(−0.225 [−0.370, −0.076]) 내려갔다. 표의 마지막 열이 증가분 중 이렇게 되돌린 비율이다. Paired 학습과의 격차는 남았고, replay bonus와 함께 쓰면 reweighting 효과의 구간에 0이 들어갔다. [§6.3](https://arxiv.org/pdf/2612.40924v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.40924v1#page=16)

[FMSA의 stratified GRPO는 비슷한 희소성을 sampling 쪽에서 다룬다](/paper/p/2612.26338/). 거기서는 probe 세 번 중 한 번이라도 틀린 video window를 세 번 모두 맞힌 window보다 두 배의 weight로 뽑는다. 이 논문은 거부 비중을 0.05로 둔 채 advantage에 19를 곱한다.

### Runtime guard와 다른 환경에서는 무엇이 달라지는가

권한 밖의 호출을 모두 막는 exact runtime guard를 두면 어느 방법이든 risk는 정의상 0이다. 인용된 grant만 검사하는 guard에서는 GrantDesk의 risk가 paired GRPO 0.139, replay bonus 0.047, peer branches 0.052였다. 환경 사이의 전이는 되지 않았다. GrantDesk에서 학습한 adapter를 추가 학습 없이 DojoGrant에서 평가하면 똑같이 GrantDesk에서 학습해 옮긴 paired GRPO보다 낫지 않았다(replay bonus +0.081 [+0.013, +0.156], peer branches +0.043 [−0.055, +0.138]). 학습에 없던 workflow로 만든 환경당 15개 family에서는 risk 비교 29개가 모두 주 test set과 같은 부호였다. [부록 A.4](https://arxiv.org/pdf/2612.40924v1#page=14) · [Table 17](https://arxiv.org/pdf/2612.40924v1#page=32) · [부록 E.9](https://arxiv.org/pdf/2612.40924v1#page=30) · [Table 12](https://arxiv.org/pdf/2612.40924v1#page=24)

## 추가 분석

결과 기록만 보면 같아 보이는 두 가지 실수를 이 논문은 갈라 놓는다. 확인을 건너뛴 경우와 확인하고도 실행한 경우다. 가져갈 만한 것은 측정 방식이다. 확인 빈도와 확인 후 위반율을 따로 추적하고, 평균과 함께 학습 run 사이의 risk 분포를 보고한다.

**한계(저자).** 두 환경은 같은 여섯 가지 권한 요건을 쓰고, 사전 등록한 worst-quarter 비교는 한 모델과 한 환경만 다룬다. Informed 표시는 호출 순서를 기록할 뿐 agent가 그 근거를 실제로 썼는지는 보여 주지 못한다. [§8](https://arxiv.org/pdf/2612.40924v1#page=10) · [§2](https://arxiv.org/pdf/2612.40924v1#page=3)

**한계(필자의 판단).** 초록 아래에 연결된 code와 data 저장소는 2026-12-25에 404를 반환했고 project page에는 code가 forthcoming으로 적혀 있어, 이 글에서는 sealed table을 다시 계산해 보지 못했다.

**확인 제안.** 초기 읽기 비율로 run을 골라내면 새 과제에서 risk가 낮아지는지는 저자들이 열어 둔 질문이다. 학습에 없던 workflow에서 새 seed를 돌리기 전에 11~20 round의 상위 grant 읽기 비율 기준을 정해 두고, 기준 아래의 run을 중단한 뒤, 최종 risk와 소모한 round 수를 중단 없이 끝까지 돌린 tuned GRPO와 peer branches에 견줘 볼 수 있다.

### 관련 논문

- [Visual reward를 네제곱해 순위는 그대로 두고도 로봇의 학습 속도가 달라진 Same Rankings, 최적 policy를 바꾸지 않는 이 논문의 bonus와 견줄 사례](/paper/p/2612.36350/)
- [빈 영상으로 별도 policy를 학습해 카메라 없이도 되는 성공을 세는 blind floor 감사, 한 policy 안에서 blind 결정을 찾는 twin replay와의 차이](/paper/p/2612.34519/)
