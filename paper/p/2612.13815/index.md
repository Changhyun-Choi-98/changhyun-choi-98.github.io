---
layout: paper-brief
nav_exclude: true
section: paper
title: "Ranking Is Not Deciding: Anytime Regret Guarantees for Robot Policy Deployment"
description: "DRIVE bounds the gap between a robot policy and the best candidate. Certifying a 10-point tolerance took 742 TriFinger trials versus 1,037 for the closest alternative."
paper_id: "arxiv:2612.13815"
permalink: /paper/p/2612.13815/
comment_id: paper-2612.13815
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors: ["Hamed Khosravi", "Ville Kuosmanen", "Felix Widmaier", "Xiaoming Huo"]
affiliations: ["Georgia Institute of Technology", "Armnet", "Max Planck Institute for Intelligent Systems, Tübingen"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13815v1
aliases: ["DRIVE", "Deployment Regret Inference via Experiments"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.13815v1
  - label: Code, experiment specifications and recorded-run demo
    url: https://github.com/HamedKhosravi99/drive-code/tree/7d0377cb2ee915e246de404a88491403cd2eb688
summary: "How much worse could today's deployment choice be than the best candidate? DRIVE updates that bound after each robot trial. Across ten live TriFinger runs, certifying a ten-percentage-point tolerance took 742 episodes, compared with 1,037 for the closest competing rule."
summary_ko: "지금 고른 policy가 최선의 후보보다 얼마나 뒤질 수 있을까? DRIVE는 로봇을 한 번 시험할 때마다 그 상한을 갱신한다. 실물 TriFinger 10개 run에서 success rate 차이 10%p 이내를 인증하는 데 DRIVE는 742회, 가장 가까운 경쟁 방법은 1,037회가 들었다."
paper_format: method
paper_tags: [domain.robotics, domain.machine-learning, domain.optimization, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.theory, artifact.evaluation-protocol, artifact.theorem, goal.sample-efficiency, release.open-code, release.evaluation-code, release.demo-video]
featured_tags: [artifact.evaluation-protocol, contribution.theory, goal.sample-efficiency, evalenv.real-robot, bench.libero]
conditions:
  - label: "Anytime choice from a finite menu of fixed policies"
    source: "§§3–4, Algorithm 1 and Theorems 4.1–4.3"
    tags: [methodrole.proposed-method, protocol.theoretical-proof, artifact.theorem, goal.sample-efficiency]
  - label: "Live TriFingerPro · binary success at the cube goal · ten sessions on robots 3 and 4"
    source: "Fig. 3, Tables 4(a) and 18, Appendix G.12"
    tags: [evalenv.real-robot, eef.dexterous-hand, morphology.three-finger, control.torque-control, object.rigid-object, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count, statistics.paired-trials]
    sensors:
      - [site.fingertip, modality.touch, origin.measured]
      - [cameraview.external-camera, cameraview.multi-view, modality.rgb, origin.measured]
  - label: "Live TriFingerPro · fraction of episode time at goal · six sessions"
    source: "Tables 4(b) and 19, Appendix G.12"
    tags: [evalenv.real-robot, morphology.three-finger, collectionmethod.policy-rollouts, metric.task-score, metric.sample-count]
  - label: "Live SO-101 arm · BusyBox left toggle · box sensors score the episode"
    source: "Figs. 3–4, Tables 16–17"
    tags: [evalenv.real-robot, armcount.single-arm, family.vla, object.articulated-object, metric.success-rate, metric.sample-count, protocol.automated-scoring]
    sensors:
      - [site.fixture, origin.measured, use.evaluation-only]
  - label: "ArmnetBench · recorded SO-101 rollouts and within-task policy choices"
    source: "Fig. 2, Table 2, Appendices E and G.1–G.2"
    tags: [evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, dataunit.episode, collectionmethod.policy-rollouts, evalcoverage.multi-task-evaluation, metric.success-rate, metric.sample-count]
  - label: "LIBERO-10 and LIBERO-Goal · paired replay on disjoint simulated inventories and reference sets"
    source: "Tables 5 and 14, Appendix G.10"
    tags: [evalenv.offline-replay, bench.libero, datasource.simulation-data, family.vla, modelname.pi0, modelname.pi0-fast, modelname.pi0-5, statistics.paired-trials, statistics.standard-error, metric.success-rate, protocol.offline-evaluation]
  - label: "LIBERO-10 · simulator generates each requested trial · five independent replicates"
    source: "Table 15, Appendix G.10"
    tags: [evalenv.simulation, bench.libero, family.vla, modelname.pi0, modelname.pi0-fast, modelname.pi0-5, collectionmethod.policy-rollouts, metric.success-rate, metric.sample-count, statistics.standard-error]
figures:
  - image: /paper/p/2612.13815/images/drive-certificate-cycle.webp
    alt:
      en: "Plausible policy success rates, the four steps of DRIVE, and hours charged to four rules in ten physical TriFinger runs."
      ko: "후보 success rate와 양립하는 두 경우, DRIVE의 네 단계, 실물 TriFinger 10개 run에서 규칙별로 집계한 로봇 시간."
    caption:
      en: "In (a), the dot and square are two candidate worlds whose first two policies change order. In (b), another physical trial is requested while a rival could still beat the recommendation by too much. The hours in (c) are summed over ten binary runs."
      ko: "(a)의 점과 사각형은 첫 두 policy의 순위가 뒤집히는 두 경우다. (b)에서 다른 후보가 허용 폭보다 앞설 가능성이 남으면 로봇 시험을 한 번 더 요청한다. (c)의 시간은 이진 점수로 진행한 열 번의 run을 합친 값이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.13815v1#page=2
  - image: /paper/p/2612.13815/images/drive-robot-cells.webp
    alt:
      en: "SO-101 arm beside the BusyBox toggle, and three fingers reaching toward a cube beneath TriFinger's cameras."
      ko: "BusyBox 스위치 앞의 SO-101 팔과, 카메라 아래 큐브를 향해 뻗은 TriFinger의 세 손가락."
    caption:
      en: "The BusyBox scores its own switch on the left. On the right, three RGB cameras estimate cube pose for the pushing score. DRIVE receives the scored episode and can then request another policy."
      ko: "왼쪽에서는 BusyBox 안의 센서가 스위치 상태를 판정한다. 오른쪽에서는 RGB 카메라 세 대로 큐브 자세를 추정해 밀기 결과를 채점한다. DRIVE는 채점값을 받은 뒤 다음에 시험할 policy를 지정할 수 있다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.13815v1#page=7
  - image: /paper/p/2612.13815/images/drive-so101-stops.webp
    alt:
      en: "Regret bound against scored episodes in three live SO-101 studies, with tolerance lines and certification points."
      ko: "실물 SO-101 세 연구에서 채점된 episode 수에 따른 regret 상한, 허용선과 인증 시점."
    caption:
      en: "Read the first crossing of each horizontal tolerance line. In study 3, DRIVE crosses at episode 40, LUCB at 83, and uniform testing still has an open marker at episode 100. N-SCORE reports a stop, shown as a vertical line."
      ko: "각 곡선이 가로 허용선에 처음 닿는 지점을 읽는다. 연구 3에서는 DRIVE가 40회, LUCB가 83회에 이르고 균등 시험은 100회에서도 빈 원이다. N-SCORE가 보고한 정지 시점은 세로선으로 표시했다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.13815v1#page=8
---

## At a Glance

- **Problem.** On all 12 ArmnetBench tasks, the policy DRIVE would choose had a highest recorded success rate. The available trials supported a ten-percentage-point deployment tolerance on only one task.
- **Contribution.** DRIVE reports how far its current recommendation could trail the best candidate. A team with more robot time can ask which policy to test next.
- **Novelty.** A joint check of two policies' outcomes limits how far a rival could lead. A separate allocation calculation uses trial cost and the evidence still needed against each rival.
- **Evidence.** Over ten live TriFinger runs at 90% confidence, DRIVE reached the ten-point binary tolerance in 742 episodes and 12.5 robot-hours. Chernoff Overlap (CO) used 1,037 episodes and 16.8 hours.
- **Limitation.** The guarantee concerns the tested candidates and scoring condition. The main certificate assumes repeatable outcomes with a fixed mean for each policy, and the physical studies compared three to five policies on one task at a time.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A failed push and the very next request

In the authors' recorded TriFinger run R2, policy P0 failed on trial 12. DRIVE asked the robot to try P0 again on trial 13. This time the cube reached the goal. Imagine having to make the decision before seeing trial 13. One failure has just made P0's observed success rate worse. Switching immediately to the empirical leader sounds reasonable if the aim is to win the next push. Here the next push is an experiment. What matters is how much a new observation can narrow the possible performance gap when a single policy is ultimately deployed. [Authors' recorded-run demo][demo] · [Algorithm 1][alg]

Five checkpoints of one expert push policy, trained through epochs 1800, 1400, 1200, 1000 and 600, form the menu P0 through P4. Each drives three torque-controlled fingers in the circular arena of a TriFingerPro. Fingertip force sensors detect contact. Three RGB cameras track the cube's pose for scoring. The binary study reads the platform's flag for whether the goal was achieved at the end of an episode. A separate graded study scores the proportion of time steps at the goal. A push that reaches the goal briefly and ends outside it scores zero in the binary study and earns credit for those earlier time steps in the graded study. The policy controls each push, the platform scores it, and DRIVE chooses what to run after receiving the result. [Fig. 3][hardware] · [Appendix G.12][tri-setup] · [Released scoring protocol][scoring]

{% assign cells = page.figures[1] %}{% include paper-figure.html figure=cells lang="en" %}

DRIVE starts with two trials of every policy. For a binary task it keeps two counts per candidate, attempts and successes. A failure increments only the first count. A success increments both. Take P0 and a rival and propose a pair of true success rates for them. Equation 2 measures how poorly those proposed rates explain the two observed proportions, using the Bernoulli KL divergence weighted by each policy's trial count. A small discrepancy backed by many trials carries more weight than the same discrepancy after two pushes. Pairs below a time-dependent threshold remain plausible. A Jeffreys-mixture construction sets that threshold so that checking again after seeing another outcome is allowed. [§3.1, Eq. 2][pairs] · [Appendix D][practice]

Consider recommending P0. How much higher could a rival's true success rate be in a pair that still fits both policies' data? DRIVE takes the largest such advantage over every rival and floors it at zero. It does this for the empirical leader and for a second candidate obtained from separate confidence intervals, choosing the candidate with the smaller worst-case gap. The implementation rounds thresholds upward when computing the reported bound, called ρ. This separates two decisions that happened to name P0 in the demo. The recommendation names the policy one could deploy now. The next trial goes where the allocation calculation says the robot can usefully spend time. [§§3.1–3.3, Eqs. 2–4][alg]

To plan that trial, DRIVE asks how many observations of the leader and each rival would be needed if the rival were actually better by the allowed gap ε. It minimizes total time, multiplying each proposed trial count by its cost, subject to collecting enough evidence against every such alternative. With a fixed target, it translates the resulting counts into shares of robot time and runs the policy furthest behind its share. A policy that has been tested too little takes priority, so an unlucky start cannot remove a candidate from consideration indefinitely. More observations of the current leader can improve its comparisons with several rivals. That gives a reason to request P0 again after a failure. [Algorithm 1 and Eq. 4][alg] · [Appendix D][practice]

Trial 13 added one successful P0 push, and testing continued until trial 55, when the bound for P0 first met the ten-point tolerance. The released animation follows the recorded choices, outcomes and bounds, illustrating the failure and success with matching episodes filmed in the same run. With ε = 0.10, the tolerated loss is **ten percentage points of expected success rate** relative to the best of these five policies. With δ = 0.10, the probability statement is about repeated testing campaigns. Under independent trials with a fixed score distribution per policy, at least 90% of campaigns have a valid bound at every time checked. An operator who stops earlier can report the bound then displayed, even when it is still above the desired tolerance. [R2 demo][demo] · [Theorem 4.1][theory] · [Table 18][tri-runs]

The proof assigns an error allowance of δ/(K − 1) to each pair involving a best policy in the true world. For five candidates, four such comparisons protect that world's inclusion, even though the tester can examine any pair as data arrive. The cost theorem has additional conditions. For binary outcomes, a unique best policy, a stable optimal allocation and a best policy that is cheapest to certify among acceptable choices, the first-order cost limit is attained as δ approaches zero. That result explains the allocation objective. The number of trials needed at δ = 0.10 still depends on the actual outcomes. [Theorems 4.1–4.2][theory] · [Appendix B.4][union]

## Evidence

### Where the 295 saved pushes came from

On TriFinger robots 3 and 4, each binary session kept a separate chronological queue for each checkpoint. Every rule requesting P0 received the next P0 outcome in that queue. When a rule needed more outcomes than were available, the physical robot ran more episodes. Five sessions per robot gave ten comparisons on matched evidence. Accounting charged each rule whole nine-episode jobs as if it had run alone, including any unused tail of its final job and its share of time lost to failed jobs. Consequently 12.5 robot-hours is the time charged to DRIVE across ten sessions. The shared physical binary study itself occupied 32.2 hours, with other studies and extension sessions accounted for separately. [Table 4][hardware] · [Appendix G.12, setup][tri-setup] · [Robot-time accounting][accounting]

Table 18 records 511 tests of P1–P4 under DRIVE and 806 under CO, the closest competing rule overall. Subtract those figures from their totals of 742 and 1,037. Both rules used 231 P0 episodes, so all 295 saved episodes came from the four rival policies. DRIVE used fewer episodes in all ten runs and less charged time in nine. The episode comparison gives a Holm-adjusted one-sided sign-test p-value of 0.014. The paper notes two qualifications. Episode durations on TriFinger were nearly equal, which limits what this result shows about weighting different costs. Sessions on the same hardware may also share changes in robot condition. [Tables 4(a) and 18][tri-runs] · [Appendix G.12][accounting]

| Test and unit | DRIVE | Comparison under the same target | What was counted |
| --- | --- | --- | --- |
| Physical TriFinger, binary success | 742 episodes, 12.5 h | CO 1,037 / 16.8 h, LUCB 1,139 / 18.5 h, uniform 1,457 / 23.2 h | Sum of ten runs, goal achieved at episode end. [Table 4(a)][hardware] |
| Physical TriFinger, graded score | 735 episodes, 12.5 h | LUCB ≥987 / ≥16.5 h, CO ≥1,020 / ≥17.0 h | Sum of six separate runs, mean fraction of time at goal. Other rules hit a limit in at least one run. [Tables 4(b) and 19][tri-graded] |
| LIBERO-10 simulated replay | 10.04 h | Box ablation 13.22 h, LUCB 14.35 h, uniform 20.04 h | Eight task times summed per replay, averaged over 100 paired replays. [Table 14][lib-replay] |
| LIBERO-10 on-request simulation | 10.26 ± 0.63 h | LUCB 16.13 ± 1.02 h, uniform 19.69 ± 1.58 h | Eight task times summed per replicate, mean ± standard error over five replicates. [Table 15][lib-live] |

All four rows use ε = δ = 0.10. In the graded TriFinger row ε is a difference of 0.10 in the expected fraction of episode time at the goal. Reaching the threshold in six runs provided fewer independent comparisons, and the adjusted sign-test p-value was 0.219. For another view of the operating conditions, the physical SO-101 arm flipped the left BusyBox toggle in 30-second episodes scored by the box's sensors. In study 3, DRIVE allocated 16 trials to SmolVLA-10k, 20 to SmolVLA-20k and four to MolmoAct2, and certified SmolVLA-20k after 40 trials and 44.0 minutes. LUCB needed 83 trials and 95.3 minutes. Uniform testing was still running at 100 trials. Each rule ran once in that study. DRIVE and LUCB each requested their own live trials, while uniform testing and N-SCORE read the same rotation. [Table 4][hardware] · [Table 16][so-counts] · [Table 17][tri-setup]

{% assign trajectory = page.figures[2] %}{% include paper-figure.html figure=trajectory lang="en" %}

The LIBERO study used π0, π0-FAST and π0.5. Each policy–task cell had one inventory for testing and a disjoint reference set of 250–620 simulated trials to estimate success rates. Each replay drew without replacement from the inventory, with a 20-second reset cost per trial. On LIBERO-10, replacing the pair construction with a design based on separate policy intervals raised the cost from 10.04 to 13.22 simulated hours. On the seven LIBERO-Goal tasks the corresponding figures were 9.33 and 11.79. At this tolerance the inventory ran out in at most 2.7% of runs for DRIVE, uniform testing, the box ablation and the authors' ε variant of N-SCORE. The on-request check removed the finite inventory from the testing loop by generating each requested rollout afresh. All three rules certified all 40 task–replicate combinations per rule, with no observed violation against the held-out reference. DRIVE averaged 1,059 simulated trials per eight-task replicate, LUCB 1,647 and uniform testing 1,977. These hours describe simulator episodes plus resets. [Table 5][lib-main] · [Table 14][lib-replay] · [Table 15][lib-live]

The recorded ArmnetBench corpus shows what happens before a team can request more tests. It held 2,518 physical episodes for seven policies on 12 tasks, about 30 per policy–task pair. DRIVE's recommendation always matched a highest recorded rate. Yet its final bound was 0.088 on transfer cube and 0.109 on open lamp door. At a ten-point tolerance the first decision qualifies and the second remains open, a distinction that rank alone conceals. Only transfer cube qualified at this tolerance. These were individual task certificates. A separate calculation requiring all twelve decisions to hold together certified none at the same tolerance. [Fig. 2 and §5.1][armnet] · [Appendix G.1][corpus]

## Further Analysis

With a fixed policy menu, an agreed scoring rule and a recorded reset cost, a team can report the gap its trials support even when the robot booking ends early. [§§2–4][theory]

**Limitation (authors).** When one policy occupies a session, a change in the setup can be indistinguishable from a policy effect. The appendix derives a separate bound for testing rivals within randomized session blocks under bounded policy-specific drift, while the reported experiments used the pooled procedure. [Appendix B.8][drift] · [Appendix D][practice]

**Proposed check.** Run near-tied checkpoints in shared blocks across days, record within-block outcomes and robot minutes, and compare the two certificates against a separate balanced evaluation from those dates.

### Related Papers

- [How PhAIL accounts for task difficulty and unequal trial counts](/paper/p/2612.16633/)
- [Why better pose prediction can select a weaker policy](/paper/p/2612.26909/)
- [How TwinTrial checks world model rankings against real trials](/paper/p/2612.26425/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** ArmnetBench 12개 과제 모두에서 DRIVE가 고른 policy의 기록상 success rate는 공동 1위를 포함해 1위였다. 이 기록만으로 최선과 10%p 이내라고 인증할 수 있었던 과제는 하나였다.
- **기여.** DRIVE는 지금 고른 policy가 후보 중 최선보다 얼마나 뒤질 수 있는지 매 시험 후 보고한다. 로봇을 더 쓸 수 있으면 다음에 시험할 후보도 정해 준다.
- **핵심 원리.** 두 policy의 결과를 함께 검토해 경쟁 후보가 앞설 수 있는 최대 폭을 구한다. 그 폭을 줄이는 데 필요한 근거와 후보별 시험 비용을 바탕으로 다음 trial을 배정한다.
- **검증.** 실물 TriFinger 10개 run에서 신뢰수준 90%, 이진 success rate 허용 차이 10%p를 인증하는 데 DRIVE는 742회·12.5 로봇시간, 가장 가까운 비교법 Chernoff Overlap(CO)은 1,037회·16.8시간을 사용했다.
- **한계.** 보장은 시험한 후보와 채점 조건에 적용된다. 기본 방식은 각 policy의 평균 점수가 시험 기간에 고정된 독립 반복을 전제로 하며, 실물 연구에서는 한 과제마다 3~5개 policy를 비교했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 큐브 밀기에 실패한 직후, 왜 같은 policy를 한 번 더 요청했을까

저자들이 공개한 실물 TriFinger의 R2 기록에서 12번째 밀기를 맡은 P0는 실패했다. 그 결과를 읽은 DRIVE는 13번째 밀기도 P0에 맡겼고, 이번에는 큐브가 목표에 도달했다. 12회까지의 결과만 가진 채 다음 한 번을 배정한다고 생각해 보자. 방금 실패한 P0의 관측 success rate는 내려갔다. 바로 다음 밀기를 성공시키려는 사람이라면 현재까지 성공 비율이 가장 높은 후보로 바꾸고 싶을 수 있다. 이 실험에서 다음 밀기의 목적은 한 번의 승패가 앞으로 쓸 policy의 선택에 남은 불확실성을 얼마나 줄여 주는지 확인하는 데 있다. [저자 공개 R2 시연][demo] · [Algorithm 1][alg]

후보 P0~P4는 하나의 expert push policy를 각각 1800, 1400, 1200, 1000, 600 epoch까지 학습한 checkpoint다. 하나를 지정하면 TriFingerPro가 원형 공간 안에서 토크로 제어하는 세 손가락으로 큐브를 민다. 손끝 force sensor는 접촉을 감지한다. 실험의 점수를 매기는 데에는 RGB 카메라 세 대로 추정한 큐브 자세를 쓴다. 이진 실험에서는 episode가 끝났을 때 목표를 달성했는지 플랫폼이 기록한 success 값을 읽는다. 별도의 graded 실험에서는 전체 time step 중 큐브가 목표에 머문 비율을 쓴다. 잠깐 목표에 들어왔다가 밖에서 끝난 궤적은 이진 점수가 0이고 graded 점수에는 앞서 머문 시간만큼 반영된다. 손가락을 움직이는 것은 각 checkpoint이고, DRIVE가 다음 결정을 내리는 시점은 로봇이 실행을 끝내고 채점값을 돌려준 뒤다. [Fig. 3][hardware] · [부록 G.12][tri-setup] · [공개 채점 코드][scoring]

{% assign cells = page.figures[1] %}{% include paper-figure.html figure=cells lang="ko" %}

먼저 모든 후보를 두 번씩 시험해 각 후보의 시행 수와 성공 수를 확보한다. 한 번 실패하면 해당 후보의 시행 수만 1 커진다. 성공하면 두 수가 모두 1 커진다. 다음으로 P0와 경쟁 후보 하나의 실제 success rate가 각각 어떤 값이라고 가정해 본다. 식 2는 가정한 값들이 방금까지 관찰한 두 성공 비율을 얼마나 잘 설명하는지 Bernoulli KL divergence로 계산한다. 각 항에 그 policy를 시험한 횟수를 곱하므로, 같은 비율 차이도 시행이 두 번일 때와 수십 번일 때 근거의 무게가 다르다. 두 항의 합이 현재 허용된 문턱 안에 들면 그 성공률 쌍은 여전히 가능한 경우다. 저자들이 사용한 Jeffreys mixture는 데이터를 보고 시험을 한 번 더 하더라도 같은 시간축에서 계속 판정을 내릴 수 있도록 이 문턱을 정한다. [§3.1, 식 2][pairs] · [부록 D][practice]

이제 P0를 추천한다고 가정하자. 두 후보의 관측과 양립하는 성공률 쌍을 모두 놓고 볼 때 경쟁 후보가 P0보다 최대 몇 %p 앞설 수 있는가? 각 경쟁 후보에 대해 이 차이를 구하고 가장 큰 값을 취한다. 어느 후보도 앞설 수 없으면 0이다. 실제 구현은 현재 관측 성공률이 가장 높은 후보와, policy별 신뢰구간으로 계산했을 때 최악의 격차가 가장 작은 후보를 추천 대상으로 검토한다. 이 두 후보에 방금의 쌍별 계산을 적용해 불리한 경우의 격차가 더 작은 쪽을 추천한다. 계산 정밀도 때문에 상한이 작아지는 일을 막기 위해 문턱을 위로 올림해 보고하는 값이 ρ다. 따라서 같은 P0라도 ‘지금 배포할 후보’로 선택할 때와 ‘다음 시험을 맡길 후보’로 선택할 때는 답하는 질문이 다르다. [§§3.1–3.3, 식 2–4][alg]

다음 trial은 실험 비용을 넣어 정한다. 예를 들어 어떤 경쟁 후보가 현재 선두보다 허용 차이 ε만큼 앞선다고 가정할 때, 두 후보를 몇 번 더 관찰해야 그런 경우를 배제할 근거가 쌓일지 계산한다. 이렇게 모든 경쟁 후보에 대한 조건을 세우고, 예정된 시행 수에 후보별 비용을 곱한 총 로봇 시간이 가장 적어지는 배분을 구한다. 허용 차이가 고정된 실험에서는 이를 후보별 시간 비중으로 바꾼다. 지금까지 실제로 쓴 비중이 목표 비중에 가장 못 미치는 후보가 다음 순서다. 시행 수가 강제 탐색 기준보다 적은 후보는 먼저 시험하므로, 초반에 실패했다고 끝까지 관찰 기회를 잃지는 않는다. 선두의 성공 가능성을 더 정확히 알면 여러 경쟁 후보와의 차이에 대한 판단이 한꺼번에 달라질 수 있다. 실패 직후에도 P0를 다시 시험할 이유가 여기에 있다. [Algorithm 1, 식 4][alg] · [부록 D][practice]

13번째에는 P0의 성공이 하나 더 기록됐고, 55번째 시험에서 P0의 상한이 처음으로 10%p 허용선에 들어오자 실험을 멈췄다. 공개 영상의 선택 순서·성패·상한은 R2의 기록이며, 앞의 실패와 성공 장면에는 같은 run에서 같은 policy가 같은 결과를 낸 촬영분을 배치했다. 여기서 ε = 0.10은 다섯 후보 중 최선과 비교한 **기대 success rate의 허용 차이 10%p**다. δ = 0.10은 이 상한이 보장되는 신뢰수준을 정한다. 각 policy의 점수 분포가 고정되고 시행이 독립이라는 가정 아래, 시험을 반복하면 적어도 90%의 실험에서는 어느 시점에 상한을 들여다보더라도 당시 추천의 실제 격차가 그 상한 안에 든다. 로봇 예약이 중간에 끝났다면 당시의 ρ가 10%p보다 크더라도 그때까지 확보한 보장으로 보고할 수 있다. [R2 시연][demo] · [Theorem 4.1][theory] · [Table 18][tri-runs]

보장에 쓰는 오차 예산도 비교 단위를 따라간다. 실제 환경에는 데이터 수집 전부터 최선인 후보가 적어도 하나 있다. 그 후보와 나머지를 맺은 K − 1개 쌍 각각에 δ/(K − 1)의 오차를 허용하면, 실제 환경이 모든 시점에 가능한 경우로 남을 확률을 통제할 수 있다. 후보가 다섯이면 증명에 필요한 쌍은 네 개다. 실행 중에는 어떤 후보가 최선인지 모르므로 데이터에 따라 다른 쌍도 검토할 수 있다. 비용이 최적으로 수렴한다는 정리에는 조건이 더 붙는다. 이진 점수이고 최선이 유일하며, 최적 배분이 안정적이고 허용 범위에 드는 후보 중 그 최선이 가장 저렴하게 인증되는 등의 가정 아래 δ를 0에 가깝게 할 때의 점근 결과다. 이번처럼 δ를 0.10으로 정한 한 실험의 종료 횟수는 실제 관측에 따라 달라진다. [Theorems 4.1–4.2][theory] · [부록 B.4][union]

## 검증 결과

### 아낀 295회의 밀기는 어느 후보의 몫이었을까

TriFinger 3번과 4번 로봇에서 수행한 이진 실험은 checkpoint마다 해당 세션의 유효 episode를 실행 순서대로 쌓았다. 두 규칙이 각각 세 번째 P0 결과를 요청하면 같은 세 번째 결과를 받는다. 어느 규칙이든 쌓아 둔 횟수보다 많이 요청하면 실제 로봇이 그 후보로 episode를 더 실행했다. 로봇마다 다섯 세션씩이므로 열 세션에서 같은 관측을 바탕으로 비교할 수 있다. 시간은 각 규칙을 단독 운영했다고 가정해 9 episode로 이루어진 job 전체 단위로 청구한다. 마지막 job에서 인증 후 남은 episode와 실패한 job에 쓴 시간의 해당 몫도 반영한다. 따라서 12.5시간은 열 세션에 걸쳐 DRIVE에 배정된 실제 로봇 시간이다. 여러 방법이 데이터를 공유한 이진 실험 전체가 로봇을 사용한 시간은 32.2시간이며, 다른 실험과 추가 요청을 위한 세션은 별도 집계했다. [Table 4][hardware] · [부록 G.12의 실행 절차][tri-setup] · [로봇 시간 집계][accounting]

가장 적은 episode로 뒤를 이은 CO와 비교하면 비용 차이가 어디서 생겼는지 보인다. Table 18에서 DRIVE가 P1~P4에 쓴 시험은 511회, CO는 806회다. 전체 시행 수인 742와 1,037에서 각각 빼면 두 방법이 P0에 얼마나 투자했는지가 드러난다. 두 방법 모두 P0를 231회 시험했고, 절감한 295회는 전부 나머지 네 후보의 시험에서 나왔다. DRIVE가 사용한 episode 수는 열 번 모두 적었고, 청구된 시간은 열 번 중 아홉 번 더 짧았다. episode 수에 대한 단측 부호 검정의 Holm 보정 p값은 0.014다. TriFinger에서는 후보별 episode 길이가 거의 같았으므로, 이 시간 차이에서 후보별 비용 가중의 기여만 떼어내기는 어렵다. 같은 로봇에서 반복한 세션은 장비 상태의 영향을 함께 받을 수도 있다. [Tables 4(a), 18][tri-runs] · [부록 G.12][accounting]

| 실험과 점수 | DRIVE | 같은 허용 차이의 비교법 | 수치의 집계 단위 |
| --- | --- | --- | --- |
| 실물 TriFinger, 이진 성공 | 742회, 12.5시간 | CO 1,037회·16.8시간, LUCB 1,139회·18.5시간, 균등 1,457회·23.2시간 | 종료 때 큐브의 목표 달성 여부, 열 개 run 합계. [Table 4(a)][hardware] |
| 실물 TriFinger, 연속 점수 | 735회, 12.5시간 | LUCB ≥987회·≥16.5시간, CO ≥1,020회·≥17.0시간 | 목표에 머문 시간 비율, 별도 여섯 run 합계. 다른 방법은 적어도 한 run에서 한도에 닿았다. [Tables 4(b), 19][tri-graded] |
| LIBERO-10, 시뮬레이션 기록 재생 | 10.04시간 | 개별 구간 기반 ablation 13.22시간, LUCB 14.35시간, 균등 20.04시간 | 매 재생에서 8개 과제의 시간을 더한 뒤, 짝지은 재생 100회 평균. [Table 14][lib-replay] |
| LIBERO-10, 요청 때마다 시뮬레이션 | 10.26 ± 0.63시간 | LUCB 16.13 ± 1.02시간, 균등 19.69 ± 1.58시간 | 한 반복당 8개 과제 합계, 독립 반복 5회의 평균 ± 표준오차. [Table 15][lib-live] |

네 행의 설정은 모두 ε = δ = 0.10이다. 단, 두 번째 행에서 0.10은 한 episode 중 큐브가 목표에 머무는 평균 비율의 허용 차이다. 여섯 run 모두 DRIVE의 시행 수가 가장 적었지만 비교 가능한 run 수가 적어 Holm 보정 부호 검정 p값은 0.219였다. 다른 실물 환경인 SO-101에서는 BusyBox의 왼쪽 토글을 위로 올리는 30초짜리 episode를 box 자체 센서로 채점했다. 연구 3에서 DRIVE는 SmolVLA-10k를 16회, SmolVLA-20k를 20회, MolmoAct2를 4회 시험하고 40회·44.0분 만에 SmolVLA-20k를 인증했다. LUCB는 83회·95.3분이 걸렸다. 균등 시험은 100회에도 계속 진행 중이었다. 이 연구에서 각 규칙을 실물로 수행한 횟수는 한 번씩이다. DRIVE와 LUCB는 각각 필요한 실물 시행을 요청했고, 균등 시험과 N-SCORE는 같은 순환 실행 기록을 공유했다. [Table 4][hardware] · [Table 16][so-counts] · [Table 17][tri-setup]

{% assign trajectory = page.figures[2] %}{% include paper-figure.html figure=trajectory lang="ko" %}

LIBERO 실험의 세 후보는 π0, π0-FAST, π0.5다. 각 policy와 과제의 조합마다 시험에 하나씩 꺼내 쓸 시뮬레이션 기록과, 별도 생성한 250~620회의 기준 시행을 마련했다. 기준 시행으로 success rate를 추정하므로 어떤 결과를 뽑아 시험했는지가 기준값에 곧바로 반영되지 않는다. 재생할 때는 한 번 쓴 시험 기록을 다시 뽑지 않으며 매 trial에 reset 시간 20초를 부과한다. LIBERO-10에서 두 policy를 함께 점검하는 방식을 policy별 개별 신뢰구간에 맞춘 배분과 판정으로 바꾸자 모의 로봇 시간이 10.04에서 13.22시간으로 늘었다. LIBERO-Goal 7개 과제에서는 각각 9.33시간과 11.79시간이었다. 이 허용 차이에서 DRIVE, 균등 시험, 개별 구간 ablation, 저자들이 ε를 도입한 N-SCORE는 최대 2.7%의 run에서 시험 기록을 소진했다. 한편 요청이 들어올 때마다 simulator에서 새 rollout을 수행하는 별도 실험에서는 시험용 기록이 바닥나는 조건을 없앴다. 세 방법 모두 방법당 과제 8개 × 반복 5회인 40개 조합에서 인증까지 갔고, 별도 기준 기록과 대조해 관측된 위반은 없었다. 8개 과제를 한 번씩 시험하는 데 사용한 모의 trial은 반복당 평균 DRIVE 1,059회, LUCB 1,647회, 균등 1,977회다. 여기서 시간은 시뮬레이션에서 실행한 episode와 reset에 해당한다. [Table 5][lib-main] · [Table 14][lib-replay] · [Table 15][lib-live]

새 시행을 요청하기 전에 보유한 자료만으로 어디까지 말할 수 있는지는 ArmnetBench가 보여 준다. SO-101의 물리적 시행 2,518회에는 7개 policy와 12개 과제가 들어 있고, 각 조합에 약 30회가 배정돼 있다. 모든 과제에서 DRIVE가 고른 후보는 기록상 success rate가 가장 높은 축에 들었다. 그런데 큐브를 옮기는 transfer cube에서는 최종 상한이 0.088, 램프 문을 여는 open lamp door에서는 0.109였다. 허용 차이가 10%p라면 큐브 과제는 배포 기준을 넘고 램프 과제에는 근거가 더 필요하다. 같은 1위라도 결정이 갈리는 지점이다. 전체 12개 중 이 허용선을 통과한 것은 transfer cube 하나였다. 여기서는 과제마다 신뢰수준을 적용했다. 열두 결정을 동시에 보장하도록 별도로 계산하면 같은 허용선에서 통과하는 과제는 없었다. [Fig. 2, §5.1][armnet] · [부록 G.1][corpus]

## 추가 분석

배포 후보, 채점 방식, reset 비용을 미리 정해 두면 로봇 예약이 일찍 끝나더라도 현재까지 쌓인 근거로 어느 정도의 성능 차이까지 허용할 수 있는지 보고할 수 있다. [§§2–4][theory]

**한계(저자).** 한 세션을 한 policy가 전부 차지하면 그날의 실험 환경 변화와 policy 자체의 효과가 관측상 구분되지 않을 수 있다. 부록은 후보별 변화 폭을 제한하고 같은 세션에서 경쟁 후보의 순서를 무작위화하는 block 실험의 별도 보장을 증명했으며, 보고된 실험에서는 전체 시행을 합치는 기본 방식을 사용했다. [부록 B.8][drift] · [부록 D][practice]

**확인 제안.** 성능이 비슷한 checkpoint를 여러 날 같은 block에서 교대로 시험해 block 안의 결과와 로봇 시간을 기록하고, 기본 방식과 block 방식의 인증값을 같은 날짜에 별도로 수집한 균형 평가와 대조해 볼 수 있다.

[demo]: https://github.com/HamedKhosravi99/drive-code/blob/7d0377cb2ee915e246de404a88491403cd2eb688/README.md
[scoring]: https://github.com/HamedKhosravi99/drive-code/blob/7d0377cb2ee915e246de404a88491403cd2eb688/src/trifinger_live/tf_results.py#L17-L24
[pairs]: https://arxiv.org/pdf/2612.13815v1#page=3
[alg]: https://arxiv.org/pdf/2612.13815v1#page=4
[theory]: https://arxiv.org/pdf/2612.13815v1#page=5
[armnet]: https://arxiv.org/pdf/2612.13815v1#page=6
[hardware]: https://arxiv.org/pdf/2612.13815v1#page=7
[union]: https://arxiv.org/pdf/2612.13815v1#page=15
[drift]: https://arxiv.org/pdf/2612.13815v1#page=25
[practice]: https://arxiv.org/pdf/2612.13815v1#page=29
[corpus]: https://arxiv.org/pdf/2612.13815v1#page=32
[lib-main]: https://arxiv.org/pdf/2612.13815v1#page=8
[lib-replay]: https://arxiv.org/pdf/2612.13815v1#page=38
[lib-live]: https://arxiv.org/pdf/2612.13815v1#page=39
[so-counts]: https://arxiv.org/pdf/2612.13815v1#page=39
[tri-setup]: https://arxiv.org/pdf/2612.13815v1#page=40
[tri-runs]: https://arxiv.org/pdf/2612.13815v1#page=41
[tri-graded]: https://arxiv.org/pdf/2612.13815v1#page=42
[accounting]: https://arxiv.org/pdf/2612.13815v1#page=43

### 관련 논문

- [PhAIL이 과제 난이도와 시행 횟수 차이를 반영하는 방법](/paper/p/2612.16633/)
- [자세 예측이 더 정확한 모델이 실제 제어에서는 뒤처진 이유](/paper/p/2612.26909/)
- [TwinTrial이 실물 실험으로 세계 모델의 정책 순위를 검증하는 방식](/paper/p/2612.26425/)
