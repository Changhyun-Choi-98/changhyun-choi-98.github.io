---
layout: paper-brief
nav_exclude: true
section: paper
title: "Loss Goes Down, the Robot Picks the Wrong Bowl: Embodied Priors Make Coding Agents Lifelong Robot Learners"
description: "PACE targets replay at the stages where a robot forgets a skill. In LIBERO simulation it solved more new trials than uniform replay but retained fewer prior successes."
paper_id: "arxiv:2612.14682"
permalink: /paper/p/2612.14682/
comment_id: paper-2612.14682
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Zirui Li", "Zhiqi Mao", "Kuiyu Chen", "Zhi Hou", "Yangang Ren", "Dongming Wu", "Qihang Huang", "Ziwei Liu", "Chen Lv"]
affiliations: ["Nanyang Technological University", "ACE Robotics", "The Chinese University of Hong Kong"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.14682v1
aliases: ["PACE", "Prior-guided Agentic Continual Embodied learning", "phase-indexed replay", "embodied continual learning"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.14682v1
summary: "PACE gives a coding agent tools to find where a robot loses an old skill and to revisit demonstrations of that phase. Its update placed the correct bowl in 46 of 50 new-task episodes against 43 for uniform replay, while uniform replay preserved more of the starting policy’s 91 old successes, 68 against 63."
summary_ko: "PACE는 coding agent가 이전 조작에서 처음 실패하는 단계를 찾고 그 구간의 시연을 더 자주 학습하도록 한다. 새 그릇을 접시에 놓는 과제에서는 PACE가 50회 중 46회, uniform replay가 43회 성공했고, 출발 policy가 이미 성공했던 91개 상태에서는 uniform replay가 68개, PACE가 63개를 보존했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.training-recipe, artifact.evaluation-protocol, family.vla, agent.tool-use, agent.code-generation, agent.self-verification, goal.interpretability]
featured_tags: [topic.agentic-robotics, modelname.pi0-5, bench.libero, probe.counterfactual-test, statistics.paired-trials]
conditions:
  - label: "PACE · phase-indexed replay on three previous LIBERO-Spatial bowl tasks while learning a fourth"
    source: "§§III-A–B, IV-A, V-D, Eq. 3, Table I and Fig. 3, PDF pp. 2–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.lora, adapt.adapter-tuning, trainstage.fine-tuning, learning.imitation-learning, mechanism.flow-matching, datasource.robot-demonstrations, datasource.simulation-data, dataunit.frame, bench.libero, evalenv.simulation, scenario.tabletop, armcount.single-arm, task.pick-and-place, modality.language, action.gripper-command, execution.action-chunking, execution.receding-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Uniform replay from the same old frame memories with the same task mix, replay budget and step count"
    source: "§§III-A, IV-A and V-D, Table I, PDF pp. 2–4"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.adapter-tuning, trainstage.fine-tuning, bench.libero, evalenv.simulation, probe.matched-baseline, ablation.data-matched, ablation.compute-matched, task.pick-and-place, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Replay with O and FFN protection · telemetry agent allowed to choose replay"
    source: "§§V-A and V-C, Table I and footnote c, PDF p. 4"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, adapt.adapter-tuning, bench.libero, evalenv.simulation, task.pick-and-place, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Telemetry only, without replay · agent-selected channels, random channels and calibration-loss patches"
    source: "§V-A, Table I including 2,000-step channel rows, and Fig. 4 case 1, PDF pp. 4–5"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.adapter-tuning, probe.controlled-ablation, bench.libero, evalenv.simulation, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate, auditoutcome.negative-result]
  - label: "Phase localization · substitute approach-time attention outputs into the naive policy on the old tasks"
    source: "§§IV-A–B, V-B and V-F, Figs. 3–4, PDF pp. 3–5"
    tags: [methodrole.ablation, modelname.pi0-5, probe.counterfactual-test, probe.error-analysis, bench.libero, evalenv.simulation, task.reaching, task.grasping, task.pick-and-place, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Target-side diagnosis · instruction and layout swaps plus action-expert module substitution"
    source: "§§IV-B, V-C and V-F, Fig. 4 case 3, PDF pp. 3–5"
    tags: [methodrole.ablation, modelname.pi0-5, probe.counterfactual-test, probe.input-perturbation, issue.shortcut-learning, auditoutcome.spurious-correlation, bench.libero, evalenv.simulation, exposure.held-out, unseen.unseen-layout, task.reaching, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Unchanged checkpoint evaluated again on the 150 old initial states"
    source: "§IV-C, Table I start and re-evaluated rows, PDF pp. 3–4"
    tags: [methodrole.baseline, modelname.pi0-5, probe.re-evaluation, ablation.frozen-policy, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
figures:
  - image: /paper/p/2612.14682/images/pace-diagnosis-and-replay.webp
    alt:
      en: "Four bowl tasks, the approach-to-place phase checks, a sequence of interventions, and paired outcomes from the same initial states."
      ko: "네 가지 그릇 과제, 접근부터 놓기까지의 phase 판정, 순서대로 적용하는 개입, 같은 초기 상태에서 비교한 두 policy의 결과."
    caption:
      en: "At left, each number names the target bowl for one task. The four phase checks in the middle identify the first missed event. At right, read the horizontal axis as new-task placements out of 50 and the vertical axis as all old-task placements out of 150. Retention on previously solved states is a separate count in Table I."
      ko: "왼쪽의 번호는 과제별 목표 그릇이다. 가운데에서는 네 가지 phase 중 어느 사건이 처음 빠졌는지 찾는다. 오른쪽 그래프의 가로축은 새 과제 50회, 세로축은 이전 과제 전체 150회에서의 배치 성공 수다. 출발 때 성공한 상태에서의 retention은 표 I의 별도 열에 있다."
    locator: "Fig. 2 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.14682v1#page=3"
  - image: /paper/p/2612.14682/images/pace-bowl-cases.webp
    alt:
      en: "Same-state bowl placements with a weight patch and PACE, phase times after an approach intervention, and first reaches after exchanging two bowls and their supports."
      ko: "같은 상태에서 weight patch와 PACE가 각각 옮긴 그릇, 접근 구간에 개입한 뒤의 phase별 도달 시점, 받침과 그릇의 위치를 맞바꾼 뒤 처음 도달한 그릇."
    caption:
      en: "In the left case the turquoise outline follows the instructed bowl. In the middle, compare the lift with substituted attention at step 76 to the successful placement under PACE at step 93. In the right case each line style holds the instruction fixed across the two layouts."
      ko: "왼쪽 청록색 원은 지시가 지정한 그릇을 표시한다. 가운데에서 attention을 바꾼 policy가 76 step에 들어 올린 결과와 PACE가 93 step에 접시에 놓은 결과를 비교할 수 있다. 오른쪽의 실선과 점선은 각각 같은 지시를 두 layout에 걸쳐 추적한다."
    locator: "Fig. 4 · PDF p. 5"
    source: "https://arxiv.org/pdf/2612.14682v1#page=5"
---

## At a Glance

- **Problem.** A robot can learn to move a bowl smoothly and still move the wrong bowl. Training loss gives a coding agent little indication of which previously successful behavior it has lost.
- **Contribution.** PACE lets the agent examine a failed manipulation by phase, test competing explanations on the same scene, and sample old demonstrations at the phase implicated by the evidence.
- **Novelty.** The agent names a prediction before each intervention. The training update changes which frames it replays. Verification follows gains and losses from matched starting states.
- **Evidence.** A π0.5 policy using phase-indexed replay solved 46/50 new-task episodes and kept 63/91 prior successes. Uniform replay solved 43/50 and kept 68/91 at the same replay budget.
- **Limitation.** All four tasks come from LIBERO-Spatial simulation and share their tabletop objects. A repeat of the very same checkpoint changed 24 of 150 old outcomes.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

The fourth instruction asks for the black bowl resting on a ramekin, a small dish. Another black bowl sits on a cookie box. In initial state 0, the arm controlled by a coding agent’s weight patch lifts the bowl on the box at step 65 and carries it to the plate. At the end of the episode, step 220, the bowl on the ramekin is still where it started. The patch had reduced the flow-matching loss on the demonstrations used to fit it from 0.09146 to 0.09137. Restoring the same initial state and running the phase-indexed replay policy gives a different sequence. It lifts the instructed bowl at step 62 and places it at step 96. The benchmark checks the identity of the object on the plate. A physically plausible motion with the other bowl earns zero. [Fig. 4, case 1 and §V-F](https://arxiv.org/pdf/2612.14682v1#page=5)

To see what the coding agent can change, follow one rollout. The π0.5 policy takes images, proprioception and the task instruction. Its frozen vision-language backbone conditions an 18-layer action expert trained by flow matching. Ten denoising steps produce an action chunk, and the policy replans every five control steps with fresh observations. Training changes rank-64 adapters on the expert’s query projections, attention output projections and feed-forward layers. The coding agent works between experiments. It can examine telemetry such as loss, projection statistics and development successes, or it can ask PACE’s tools what a policy did in a particular scene. An Opus agent proposes the diagnostic and the update, a Codex agent implements the update, and a harness records what they requested and predicted. Held-out states and layouts stay outside the agents’ view. [§III-A–C](https://arxiv.org/pdf/2612.14682v1#page=2) · [§IV-D and Algorithm 1](https://arxiv.org/pdf/2612.14682v1#page=4)

The first tool marks four observable events. For an approach, the gripper must come within 10 cm of the target within 80 steps and before its first closure. A lift requires the target to rise at least 5 cm for three consecutive samples. Transport requires bringing it within 6 cm of the goal. Placement uses LIBERO’s task success check. The diagnostic code can read object poses and the gripper command. With these measurements it can tell whether the gripper ever approached the designated bowl, even in an episode whose final reward is zero. It returns counts with denominators and per-state results. A comparison with the reference policy then identifies the earliest phase at which a previously working episode breaks. [§IV-A and Fig. 2](https://arxiv.org/pdf/2612.14682v1#page=3)

Consider the old task T2, where the target is the bowl at the center of the table. On initial state 0, naive fine-tuning on the fourth task produces a gripper closure at step 45 without reaching either bowl. The authors replay this episode with a specific intervention. During the approach only, they substitute the attention outputs of expert layers 12 through 17 from the uniform-replay policy into the naive policy. The arm now approaches the target at step 41 and lifts it at step 76, but never transports it to the plate. That sequence identifies a second failure that closing on empty space had hidden. The phase-indexed replay policy reaches the bowl at step 35, lifts it at step 63, transports it at step 81 and places it at step 93. The substituted attention tests a possible cause of failure. The final replay policy acts with its own trained weights. [§V-B](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 4, case 2](https://arxiv.org/pdf/2612.14682v1#page=5)

PACE places that intervention at the end of a chain. The agent first writes down a hypothesis, a rival explanation and an observation that would distinguish them. It can swap the instruction while preserving the scene and noise, then exchange the two bowls together with their supports while preserving the instruction. A third probe continues from the identical simulator state with different weights and includes a control that simply replans. The fourth substitutes selected module outputs. These operations answer different questions. If the arm follows the old side after the ramekin moves, changing the instruction in the original layout supplied insufficient evidence of relation following. If changing late-layer outputs during approach restores a lift, the remaining transport and placement events still need to be scored. [§IV-B](https://arxiv.org/pdf/2612.14682v1#page=3) · [§V-B–C](https://arxiv.org/pdf/2612.14682v1#page=4)

The diagnosis affects which examples the action expert sees next. The command to close the gripper provides a boundary in a demonstration. Frames before closure cover approach, frames around closure cover grasp, the closed interval before release covers carry, and the final lowering covers descent. The same approach-only intervention illustrates why the replay window can differ by task. T1 recovers 29/50 placements, T2 lifts the bowl on 17/50 states but places none, and T3 reaches the bowl on 31/50 but never lifts it. This implicates approach for T1, carry for T2 and grasp for T3. Each old task has a memory of 200 frames. For each old-task replay draw, the sampler chooses with equal probability between the entire memory for that task and the frames in its diagnosed window. A frame in that window is eligible for both draws. This changes the emphasis within an old task while preserving the task mix and the total replay budget. The new task contributes 39 demonstrations. After the update the harness reruns the candidate and compares it with its parent and a budget-matched baseline. Algorithm 1 requires paired net gains above the measured repeat-evaluation noise floor on the predetermined target subset and phase event for both comparisons. A rejected proposal leaves the parent in place for the next round, and reaching the budget ends the loop. [Eq. 3 and §IV-A–C](https://arxiv.org/pdf/2612.14682v1#page=3) · [Algorithm 1 and §V-B](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.14682v1#page=5)

{% assign cases = page.figures[1] %}{% include paper-figure.html figure=cases lang="en" %}

## Evidence

The experiment gives every policy the same four simulated LIBERO-Spatial tasks, numbered 1, 3, 4 and 6 in the original suite. Here T1 asks for the bowl between the plate and the ramekin, T2 for the bowl at the table center, T3 for the bowl on the cookie box and T4 for the bowl on the ramekin. A single arm with a gripper moves the instructed bowl to the plate. The policy that starts the comparison has learned T1 through T3 sequentially with gradient projection. Each task supplies 50 fixed evaluation states, with simulation and sampling seeds fixed per state. The two replay updates below train for 8,000 steps each. The reported placement counts come from closed-loop rollouts. The authors report images and proprioception as the policy observations and use object poses for diagnosis. Application to a physical robot with tracked objects is a proposed extension. [§III-A–B](https://arxiv.org/pdf/2612.14682v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.14682v1#page=3) · [§VI](https://arxiv.org/pdf/2612.14682v1#page=5)

| Policy after the T4 update | T1 / 50 | T2 / 50 | T3 / 50 | New T4 / 50 | Old sum / 150 | Previously solved and retained / 91 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Start, before T4 | 18 | 28 | 45 | 0 | 91 | 91 |
| Naive fine-tuning | 0 | 0 | 0 | 43 | 0 | 0 |
| Uniform replay | 48 | 28 | 31 | 43 | 107 | 68 |
| Replay with O/FFN protection | 44 | 38 | 41 | 38 | 123 | 79 |
| PACE phase-indexed replay | 49 | 26 | 30 | 46 | 105 | 63 |

The two old-task columns answer distinct questions. Old sum counts every placement on the 150 old states. Retention counts placements only on the 91 states where the starting policy had already succeeded. With the same replay budget, phase-indexed replay places three more new-task bowls than uniform replay, while uniform replay retains five more of the original successes. The former gains six percentage points on T4, from 86% to 92%. Across all four tasks the totals are 151 and 150 out of 200 respectively. On the 59 old states the start policy had failed, phase-indexed replay succeeds on 42 and uniform replay on 39, obtained by subtracting retention from old sum. These new successes on old tasks explain how an old sum can exceed the 91 original successes while some of those successes disappear. The protected replay baseline leads both old-task columns with 123 and 79, at 38/50 on T4. [Eq. 1](https://arxiv.org/pdf/2612.14682v1#page=2) · [Table I and §V-D](https://arxiv.org/pdf/2612.14682v1#page=4)

There is a third denominator behind the headline result. Before assessing the PACE update, the authors fixed the 68 states that the starting policy and uniform replay both solved and naive fine-tuning forgot. PACE keeps 53 of those 68. Uniform replay succeeds on all 68 by construction. Of the 15 that PACE loses, ten reach the plate but fail on final descent. An update with extra descent samples fixes four failures while breaking five previously kept episodes in that comparison. Across all 200 states this follow-up gains 15 successes and loses 15. An unchanged total would have concealed all 30 switches. Even the unchanged starting checkpoint scored differently on a second evaluation, keeping 75 of the original 91 successes and scoring 83 on old tasks overall. Those two numbers correspond to 16 losses and eight gains. The authors use repeats to estimate noise for a targeted paired test. Table I supplies counts without an uncertainty interval for the one-episode difference between the two replay totals. [§IV-C](https://arxiv.org/pdf/2612.14682v1#page=3) · [Table I and §V-D](https://arxiv.org/pdf/2612.14682v1#page=4)

Two controls explain why choosing an update from a single score is difficult. In the telemetry-only comparison, the agent’s chosen adapter channels and random channels both score 79/150 on old tasks and zero on T4 after 2,000 steps. Their retention counts are 62 and 63. Four separate weight patches reduce calibration loss by 0.1–1.7% and all score zero on T4. Conversely, an update with a strong placement score can conceal a shortcut. A policy trained with cross-instruction action distillation first approaches the correct bowl in 100/100 trials across 50 layouts. When the bowl–support pairs trade places under the same instructions, it first approaches the correct bowl in 0/100. Protected replay shows the same reversal on its smaller probe, 9/10 to 0/10. These are first-approach outcomes for those two policies. The PACE row in the table above records completed placements, a different event. [Table I and §V-A–C](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 4, case 3](https://arxiv.org/pdf/2612.14682v1#page=5)

## Further Analysis

A reusable part of PACE is the pairing of an intervention with a physical event that could disprove its explanation. Recording the identity of each previously solved state also makes the choice between updates explicit. Under the paper’s acquisition-plus-weighted-retention objective, the observed counts give phase-indexed replay a lead of three new successes at a cost of five retained ones, so the two tie when each retained success is weighted at 0.6 of a new success (my calculation). [Eq. 2](https://arxiv.org/pdf/2612.14682v1#page=2) · [Table I](https://arxiv.org/pdf/2612.14682v1#page=4)

**Proposed check.** Repeat the two replay recipes on new matched layouts with the same frame budget, and report paired gains and losses for both first approach and final placement to test whether the acquisition advantage persists when bowl locations change. [§V-C–D](https://arxiv.org/pdf/2612.14682v1#page=4)

### Related Papers

- [How PhaseDiag isolates failures by restarting at a task stage](/paper/p/2612.08042/)
- [When CoGrow splits a skill or retrains its controller](/paper/p/2612.18192/)
- [How ReSkill checks a repaired skill on the whole task](/paper/p/2611.10510/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 그릇을 들어 접시에 옮기는 동작이 매끄러워도 지시한 그릇을 테이블에 남길 수 있다. Training loss만 읽는 coding agent는 원래 되던 조작이 어느 단계에서 무너졌는지 구분하기 어렵다.
- **기여.** PACE는 agent가 실패한 조작을 단계별로 확인하고, 같은 장면에서 경쟁 가설을 시험한 뒤, 실패가 드러난 구간의 시연을 더 자주 학습하게 한다.
- **Novelty.** Agent는 개입 전에 가설을 가를 관측을 예측한다. Update는 이전 과제에서 다시 뽑을 frame을 바꾸고, 검증은 같은 초기 상태별로 회복된 성공과 사라진 성공을 센다.
- **검증.** π0.5에 phase-indexed replay를 적용하면 새 과제에서 46/50회 성공하고 기존 성공 91개 중 63개를 보존했다. 같은 replay 예산의 uniform replay는 각각 43/50과 68/91이었다.
- **한계.** 네 과제는 같은 물체를 공유하는 LIBERO-Spatial 시뮬레이션에 속한다. 같은 checkpoint를 다시 실행했을 때도 이전 과제 150개 상태 중 24개의 결과가 뒤집혔다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

네 번째 과제에서 지시하는 물체는 라메킨(ramekin)이라는 작은 접시 위의 검은 그릇이다. 쿠키 상자 위에도 검은 그릇이 하나 있다. 초기 상태 0에서 coding agent가 가중치를 수정한 policy를 실행하면, 팔은 65번째 step에 쿠키 상자 위의 그릇을 들어 접시로 옮긴다. 220번째 step에 episode가 끝나도 라메킨 위의 그릇은 처음 자리에 있다. 이 weight patch를 맞춘 시연에서 flow-matching loss는 0.09146에서 0.09137로 내려갔다. 같은 초기 상태를 복원하고 phase-indexed replay로 학습한 policy를 실행하면 62번째 step에 지시한 그릇을 들고 96번째에 접시에 놓는다. 첫 policy도 들어 올리기와 운반을 수행할 수 있었지만, 채점기는 접시에 도달한 물체의 정체까지 확인하므로 앞선 실행의 점수는 0이다. [Fig. 4 사례 1, §V-F](https://arxiv.org/pdf/2612.14682v1#page=5)

여기서 매 순간 행동을 내는 주체는 π0.5다. 입력은 카메라 영상, 로봇 자신의 상태를 나타내는 proprioception, 그리고 과제 지시문이다. 고정한 vision-language backbone이 만든 표현을 18개 층으로 이루어진 action expert가 받는다. 한 번 계획할 때 열 차례 denoising으로 연속 동작 묶음인 action chunk를 만들고, 제어 다섯 step마다 현재 관측을 다시 읽어 다음 동작을 계획한다. 학습으로 바뀌는 부분은 expert의 query projection, attention output projection, feed-forward 층에 붙은 rank-64 adapter다. Coding agent가 개입하는 시점은 이렇게 한 policy를 실행하고 다음 policy를 시험하기까지의 실험 사이이다. Opus가 진단과 update를 제안하고 Codex가 update를 구현한다. 고정된 실행 프로그램이 요청과 예측을 기록하며, 평가용으로 따로 남긴 상태와 layout은 두 agent에 공개하지 않는다. [§III-A–C](https://arxiv.org/pdf/2612.14682v1#page=2) · [§IV-D와 Algorithm 1](https://arxiv.org/pdf/2612.14682v1#page=4)

PACE가 제공하는 첫 도구는 rollout에서 네 가지 물리적 사건을 읽는다. 접근(approach)은 처음 80 step 동안 gripper를 처음 닫기 전에 목표에서 10 cm 이내로 들어왔는지를 본다. 들어 올리기(lift)는 목표의 높이가 5 cm 이상 올라간 상태가 세 번의 연속 sample에서 관측돼야 성립한다. 운반(transport)은 목표 그릇이 도착 지점의 6 cm 이내에 들어오면 성립하고, 놓기(place)는 LIBERO 자체의 과제 성공 판정을 사용한다. 도구는 simulator의 물체 pose와 gripper 명령을 읽어 이 조건들을 계산한 뒤, 상태별로 도달한 사건과 각 단계의 분모가 붙은 횟수를 돌려준다. 마지막에 모두 실패 점수를 받은 두 실행도 한쪽은 처음부터 다른 그릇으로 향했고 다른 쪽은 올바른 그릇을 들고 접시에 도달했다는 차이가 보인다. 이전 policy와 나란히 보면 원래 되던 동작에서 처음으로 빠진 사건을 특정할 수 있다. [§IV-A와 Fig. 2](https://arxiv.org/pdf/2612.14682v1#page=3)

이전 과제 T2의 초기 상태 0에서는 테이블 가운데의 그릇을 옮겨야 한다. 새 과제만 fine-tuning한 policy는 두 그릇 중 어느 쪽에도 접근하지 못한 채 45번째 step에 gripper를 닫는다. 저자들은 같은 초기 상태에서 접근하는 동안에만 action expert 12–17층의 attention 출력을 uniform replay policy의 출력으로 교체했다. 이번에는 41번째 step에 올바른 그릇에 도달하고 76번째에 들어 올렸지만 접시까지 운반하지 못했다. 처음 실행에서는 빈 공간에서 손을 닫았기 때문에 뒤에 운반 실패도 숨어 있었다. Phase-indexed replay로 학습한 policy는 35번째 step에 접근하고 63번째에 들어 올린 뒤 81번째에 접시까지 운반해 93번째에 놓았다. Attention을 일시적으로 바꾼 실행은 어디에 개입하면 어떤 사건이 회복되는지 시험하는 진단이다. 마지막 실행에서는 replay로 학습한 policy가 자체 가중치로 움직인다. [§V-B](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 4 사례 2](https://arxiv.org/pdf/2612.14682v1#page=5)

위의 attention 교체는 저자들이 정한 네 번째 개입이다. Agent는 각 개입 전에 가설 하나와 경쟁 설명 하나를 쓰고, 서로 다른 결과를 예측할 관측을 지정한다. 첫 번째에는 장면과 noise를 그대로 두고 다른 그릇을 지시한다. 두 번째에는 지시문을 유지하고 두 그릇을 각자의 받침과 함께 맞바꾼다. 라메킨이 반대편으로 옮겨졌을 때도 손이 원래 자리로 간다면, 평소 장면에서 지시를 바꿀 때 손의 방향도 바뀌었다는 것만으로는 로봇이 받침과 그릇의 관계를 따라갔다고 말하기 어렵다. 세 번째에는 똑같은 simulator 상태에서 가중치를 달리해 이후 동작을 실행하고, 가중치가 그대로인 채 다시 계획하기만 한 경우와 비교한다. 네 번째에는 지정한 층의 출력만 바꾼다. T2 사례처럼 접근에 개입해 그릇을 드는 데까지 성공해도 운반과 놓기에는 각각 별도의 판정이 남는다. [§IV-B](https://arxiv.org/pdf/2612.14682v1#page=3) · [§V-B–C](https://arxiv.org/pdf/2612.14682v1#page=4)

진단 결과는 다음 학습에 들어갈 시연 frame의 선택 확률을 바꾼다. 과거 시연의 gripper 명령에서 처음 닫기 전은 접근, 닫는 시점 주변은 파지, 닫힌 상태에서 놓기 전까지는 운반, 마지막으로 내려오는 구간은 하강으로 나눈다. 어떤 구간을 더 볼지는 과제에 따라 달라진다. 앞서처럼 접근 시점에만 attention을 교체하면 T1에서는 50회 중 29회나 접시에 놓는다. T2에서는 17/50회 들어 올려도 접시에 놓는 경우가 없고, T3에서는 31/50회 올바른 그릇에 접근해도 한 번도 들지 못한다. 따라서 저자들이 지목한 구간은 T1의 접근, T2의 운반, T3의 파지다. 이전 과제마다 보관한 frame은 200개다. 한 과제에서 replay용 frame을 뽑을 때 절반의 확률로 그 과제의 전체 기억에서 균일하게 뽑고, 절반의 확률로 진단이 지정한 시간 구간 안에서 균일하게 뽑는다. 그 구간의 frame은 전체에서 추출하는 경우에도 나올 수 있다. 이렇게 하면 과제 간 섞는 비율과 replay 총량을 유지하면서도 어느 조작을 집중해서 복습할지 바뀐다. 새 과제에는 시연 39개를 사용한다. Update 뒤에는 후보, 그 부모 policy, 같은 예산의 기준선을 다시 실행한다. Algorithm 1은 사전에 고정한 상태 집합의 목표 phase에서 새로 성공한 수와 잃은 수의 차이가 동일 가중치 반복 평가에서 추정한 변동 기준을 두 비교 모두에서 넘어야 후보를 채택한다. 기각하면 부모를 유지하고 다음 가설로 넘어가며 예산이 소진되면 끝난다. [식 3, §IV-A–C](https://arxiv.org/pdf/2612.14682v1#page=3) · [Algorithm 1과 §V-B](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.14682v1#page=5)

{% assign cases = page.figures[1] %}{% include paper-figure.html figure=cases lang="ko" %}

## 검증 결과

저자들이 고른 과제는 LIBERO-Spatial의 원래 번호로 1, 3, 4, 6번이며 논문에서는 순서대로 T1부터 T4라고 부른다. T1의 목표는 접시와 라메킨 사이에 있는 그릇, T2는 테이블 가운데의 그릇, T3는 쿠키 상자 위의 그릇, T4는 라메킨 위의 그릇이다. 네 경우 모두 한 대의 시뮬레이션 팔이 gripper로 지정한 그릇을 접시에 놓는다. 출발 policy는 T1부터 T3까지 gradient projection을 적용하며 순차 학습한 상태다. 각 과제에는 고정한 평가 상태가 50개 있고, 상태마다 simulator와 action sampling의 seed를 맞춘다. 두 replay update는 각각 8,000 step 학습한다. 아래 수치는 policy가 현재 장면을 다시 관측하며 끝까지 움직인 closed-loop rollout에서 집계한 배치 성공 수다. Policy의 입력에는 영상과 proprioception이 들어가고, 별도 진단 도구가 물체 pose를 사용한다. 실제 로봇에서 물체를 추적해 같은 진단을 수행하는 것은 저자들이 제시한 후속 방향이다. [§III-A–B](https://arxiv.org/pdf/2612.14682v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.14682v1#page=3) · [§VI](https://arxiv.org/pdf/2612.14682v1#page=5)

| T4 학습 조건 | T1 / 50 | T2 / 50 | T3 / 50 | 새 과제 T4 / 50 | 이전 과제 전체 성공 / 150 | 출발 policy의 성공 보존 / 91 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| T4 학습 전 출발 policy | 18 | 28 | 45 | 0 | 91 | 91 |
| 새 과제만 fine-tuning | 0 | 0 | 0 | 43 | 0 | 0 |
| Uniform replay | 48 | 28 | 31 | 43 | 107 | 68 |
| O/FFN을 보호한 replay | 44 | 38 | 41 | 38 | 123 | 79 |
| PACE의 phase-indexed replay | 49 | 26 | 30 | 46 | 105 | 63 |

오른쪽 두 열의 분모를 보면 이전 과제의 성적이 서로 다른 의미를 갖는다. Old sum은 이전 과제 150개 상태에서 현재 policy가 접시에 놓은 횟수를 전부 센다. 식 1의 retention은 그중 출발 policy가 이미 성공했던 91개 상태를 표시해 두고, 같은 상태에서 다시 성공한 수만 센다. 같은 replay 예산에서 phase-indexed replay는 새 과제를 세 번 더 성공했지만, 출발 때 되던 성공을 다섯 개 더 보존한 쪽은 uniform replay였다. 새 과제 success rate는 86%에서 92%로 6%p 오른다. 네 과제의 성공을 모두 더하면 PACE가 151/200, uniform replay가 150/200이다. Old sum에서 retention을 빼 보면 출발 때 실패했던 이전 상태 59개에서 두 방법은 각각 42개와 39개를 새로 성공시켰다. 이미 되던 조작 일부를 잃어도 종전보다 더 많은 이전 과제를 풀었다는 성적이 가능한 이유다. O와 FFN을 보호한 replay는 전체 이전 상태에서 123회, 기존 성공 집합에서 79회로 두 열 모두 가장 높았고, 새 과제는 38/50이었다. [식 1](https://arxiv.org/pdf/2612.14682v1#page=2) · [표 I와 §V-D](https://arxiv.org/pdf/2612.14682v1#page=4)

초록의 53/68에는 또 다른 선택 조건이 있다. 저자들은 원래 성공했고 새 과제만 학습하면 잊지만 uniform replay를 쓰면 다시 성공하는 상태 68개를 PACE 후보 평가 전에 고정했다. 이 집합에서 PACE가 53개를 보존했다. Uniform replay는 집합을 고른 조건상 68개 전부에 성공한다. PACE가 잃은 15개 중 10개는 목표가 접시 근처에 도달하고도 마지막 하강에서 그릇을 내려놓지 못했다. 그래서 하강 sample을 보강했더니 실패 네 개가 성공으로 돌아왔지만 기존에 보존하던 다섯 개는 실패로 바뀌었다. 이 후속 update를 네 과제 전체 200개 상태에서 보면 성공으로 바뀐 수와 실패로 바뀐 수가 각각 15다. 총점으로는 30개 상태의 변화가 보이지 않는다. 출발 checkpoint 자체를 다시 평가했을 때도 이전 과제의 성공은 83회이고, 그중 첫 평가 때 표시했던 성공을 지킨 것은 75회였다. 원래 성공 91개 중 16개를 잃고 기존 실패에서 8개를 새로 얻어 24개가 뒤집힌 셈이다. 저자들은 이런 반복 실행으로 목표 phase의 검증 기준을 잡는다. 표 I는 두 replay 방법 사이 총점 한 건의 차이에 대한 불확실성 구간을 제시하지 않는다. [§IV-C](https://arxiv.org/pdf/2612.14682v1#page=3) · [표 I와 §V-D](https://arxiv.org/pdf/2612.14682v1#page=4)

Loss나 성공 횟수만으로 행동의 근거를 판단하기 어려운 이유는 두 대조군에서 드러난다. Telemetry만 본 agent가 고른 adapter 채널과 무작위로 고른 채널을 각각 2,000 step 학습하자 이전 세 과제를 합쳐 각각 79/150회 성공했고 새 과제는 두 방법 모두 0회였다. 이전 성공을 그대로 유지한 수는 각각 62개와 63개였다. 별도로 시도한 weight patch 네 개는 모두 calibration loss를 0.1~1.7% 낮췄지만 새 과제 50회에서 한 번도 성공하지 못했다. 반대로 좋은 결과 안에 잘못 학습한 단서가 숨어 있을 수도 있다. 서로 다른 지시에서 나온 행동을 distillation한 policy는 50가지 layout에서 목표 그릇에 먼저 접근하는 데 100/100회 성공했다. 같은 지시를 준 채 두 그릇을 받침과 함께 맞바꾸면 0/100이 됐다. O/FFN을 보호한 replay도 소규모 검사에서 9/10에서 0/10으로 떨어졌다. 이 두 검사의 숫자는 어디에 먼저 손을 뻗는지 측정한다. 위 표의 PACE 46/50은 마지막에 그릇을 올바르게 놓았는지 측정한다. [표 I와 §V-A–C](https://arxiv.org/pdf/2612.14682v1#page=4) · [Fig. 4 사례 3](https://arxiv.org/pdf/2612.14682v1#page=5)

## 추가 분석

PACE에서 다른 실험에 옮길 만한 설계는 개입을 고를 때 그 가설을 반박할 수 있는 물리적 사건도 함께 정한다는 점이다. 기존에 성공한 상태의 식별자를 남겨 두면 어느 update를 택할지도 명료해진다. 논문의 ‘새 성공 수 + 가중치를 곱한 보존 수’ 목적식에 표의 관측값을 대입하면, PACE는 새 성공 3개를 더 얻는 대신 보존 5개를 잃으므로 기존 성공 하나의 가치를 새 성공의 0.6으로 둘 때 두 replay 방법이 동점이다(필자의 계산). [식 2](https://arxiv.org/pdf/2612.14682v1#page=2) · [표 I](https://arxiv.org/pdf/2612.14682v1#page=4)

**확인 제안.** 두 replay 방법의 frame 예산을 맞추고 새로운 layout에서도 같은 초기 상태끼리 비교해, 목표에 처음 접근한 사건과 최종 배치 각각에서 얻은 성공과 잃은 성공을 세면 위치가 바뀌어도 새 과제의 우위가 지속되는지 시험할 수 있다. [§V-C–D](https://arxiv.org/pdf/2612.14682v1#page=4)

### 관련 논문

- [PhaseDiag가 단계별 재시작으로 실패 원인을 좁히는 방법](/paper/p/2612.08042/)
- [CoGrow가 기술을 분리하거나 제어기를 재학습하는 기준](/paper/p/2612.18192/)
- [ReSkill이 고친 동작을 전체 과제에서 재검증하는 과정](/paper/p/2611.10510/)
