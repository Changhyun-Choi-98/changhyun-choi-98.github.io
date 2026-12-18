---
layout: paper-brief
nav_exclude: true
section: paper
title: "SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery"
description: "SAVER learns to spot errors and resume tasks from successful robot demonstrations. On LIBERO-10, π₀ success rose from 85.46% to 92.24% with 3.18 extra seconds per run."
paper_id: "arxiv:2612.16278"
permalink: /paper/p/2612.16278/
comment_id: paper-2612.16278
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Boxiang Wang", "Huizhi Chen", "Zhiquan Wang", "Zhaolin Yuan", "Chao Yao"]
affiliations: ["University of Science and Technology Beijing"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16278v1
aliases: ["SAVER", "Joint Consistency and Factor Diagnosis", "Factor-Conditioned Recovery Targeting", "JCFD", "FCRT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16278v1
  - label: Full text
    url: https://arxiv.org/html/2612.16278v1
summary: "SAVER learns from successful robot demonstrations when to interrupt a policy, which part of the robot state has drifted, and where to resume. Adding it to π₀ raised average task success on LIBERO-10 from 85.46% to 92.24%, with 3.18 seconds of additional mean execution time."
summary_ko: "SAVER는 성공한 로봇 시연에서 policy를 멈출 시점, 어긋난 물리량, 동작을 재개할 목표 상태를 얻는다. π₀에 적용했을 때 LIBERO-10 평균 과제 성공률은 85.46%에서 92.24%로 올랐고 평균 실행 시간은 3.18초 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, family.vla, agent.failure-recovery, mechanism.retrieval, goal.robustness, goal.success-improvement]
featured_tags: [topic.failure-detection, agent.failure-recovery, modelname.pi0, mechanism.retrieval, bench.libero]
conditions:
  - label: "JCFD training and calibration on successful simulation rollouts"
    source: "§§3.1–3.3 and 4.1, Eqs. 1–12, Fig. 2"
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.module-addition, fusion.concatenation, objective.reconstruction, learning.self-supervised-learning, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, alignment.time-synchronized, annotation.pseudo-label]
  - label: "Factor-conditioned target retrieval and constrained local recovery around π₀"
    source: "§3.4, Eqs. 13–18, Fig. 2"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, use.planner-input, mechanism.retrieval, fusion.cross-attention, action.cartesian-pose, action.gripper-command, modality.proprioception, execution.event-triggered-control, execution.closed-loop]
  - label: "LIBERO-10 · π₀ with SAVER · matched online rollouts"
    source: "§§4.1–4.2, Table 1"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero, scenario.long-horizon, protocol.closed-loop-rollout, probe.matched-baseline, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "LIBERO-10 · unmodified π₀, RC-NF and Rewind-IL · matched online rollouts"
    source: "§§4.1–4.2, Table 1"
    tags: [methodrole.baseline, modelname.pi0, evalenv.simulation, bench.libero, scenario.long-horizon, protocol.closed-loop-rollout, probe.matched-baseline, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "LIBERO-10 · retrospective anomaly detection on held-out rollouts"
    source: "§§4.1 and 4.3, Table 2"
    tags: [methodrole.proposed-method, bench.libero, evalenv.simulation, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, split.episode-split, exposure.held-out, collectionmethod.policy-rollouts, taskgen.classification]
  - label: "SimplerEnv · retrospective anomaly detection on held-out rollouts from eight tasks"
    source: "§§4.1 and 4.3, Table 2"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, split.episode-split, exposure.held-out, collectionmethod.policy-rollouts, taskgen.classification]
  - label: "LIBERO-10 · reconstruction, mismatched inputs and temporal regularization"
    source: "§4.4, Table 4"
    tags: [methodrole.ablation, bench.libero, evalenv.simulation, probe.controlled-ablation, objective.reconstruction, protocol.offline-evaluation, taskgen.classification]
  - label: "LIBERO-10 · injected trajectory, rotation and gripper deviations · factor attribution and final recovery comparison"
    source: "§4.4, Table 3 and Fig. 4"
    tags: [methodrole.ablation, bench.libero, evalenv.simulation, probe.input-perturbation, probe.controlled-ablation, probe.error-analysis, robust.recovery-trial, metric.latency, metric.success-rate]
  - label: "AgileX PiPER · grape, banana and sequential placement · π₀ with SAVER"
    source: "§4.5, Figs. 5–6"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, eef.parallel-gripper, task.grasping, task.pick-and-place, scenario.tabletop, scenario.multi-stage, protocol.closed-loop-rollout, robust.recovery-trial, datasource.real-world-data, datasource.robot-demonstrations, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.measured]
  - label: "AgileX PiPER · π₀, RC-NF and Rewind-IL · same three placement tasks"
    source: "§4.5, Fig. 6"
    tags: [methodrole.baseline, modelname.pi0, evalenv.real-robot, eef.parallel-gripper, task.pick-and-place, protocol.closed-loop-rollout, robust.recovery-trial, metric.success-rate]
figures:
  - image: /paper/p/2612.16278/images/saver-diagnosis-recovery.webp
    alt:
      en: "Joint and factor-specific score branches feed a threshold test and a reference search, then a constrained planner issues a correction."
      ko: "Joint score와 물리량별 score가 경보 판정과 성공 상태 검색으로 이어지고, 제약을 고려한 planner가 보정 동작을 만드는 구조."
    caption:
      en: "Follow the two outputs from calibration. The joint score can suspend the policy. The factor scores guide retrieval of a target state before the local planner moves the arm."
      ko: "보정된 score에서 나오는 두 경로를 따라가면 된다. Joint score가 policy를 멈추고, 물리량별 score는 local planner에 넘길 목표 상태를 찾는 데 쓰인다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.16278v1#S3.F2
  - image: /paper/p/2612.16278/images/saver-execution-traces.webp
    alt:
      en: "Two first alarms for a book and a bowl, followed by execution sequences for two mugs and for a moka pot."
      ko: "책과 그릇을 조작할 때 첫 경보의 score, 두 잔을 놓는 과제와 모카포트를 놓는 과제의 실행 장면."
    caption:
      en: "Read each colored factor value against its own upper bound of 1×. The book triggers rotation and the bowl triggers the gripper. The separate moka-pot sequence shows a second correction later in one rollout."
      ko: "왼쪽의 물리량별 수치는 각자 기준이 1배다. 책 과제에서는 회전이, 그릇 과제에서는 그리퍼가 기준을 넘는다. 별도 모카포트 사례에서는 한 rollout 안에서 두 번째 보정까지 일어난다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/html/2612.16278v1#S4.F3
  - image: /paper/p/2612.16278/images/saver-controlled-recovery.webp
    alt:
      en: "Final task success for three recovery strategies alongside a confusion matrix for three types of injected deviation."
      ko: "세 복구 방식의 전체 과제 성공률과 세 종류의 주입 교란에 대한 요인 판별 confusion matrix."
    caption:
      en: "On the left, compare the last two bars to measure the change from factor-conditioned targeting. On the right, each row is an injected factor and the last column counts missed detections."
      ko: "왼쪽에서 두 번째와 세 번째 막대를 비교하면 factor에 따라 목표를 고른 효과가 드러난다. 오른쪽은 행이 실제 주입 요인이고 마지막 열은 경보를 놓친 경우다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/html/2612.16278v1#S4.F4
  - image: /paper/p/2612.16278/images/saver-fruit-recovery.webp
    alt:
      en: "AgileX PiPER fruit placement with and without a trajectory offset, from the grape grasp to the banana in the basket."
      ko: "AgileX PiPER가 포도를 잡고 바나나까지 바구니에 놓는 순서와 중간에 궤적을 교란한 순서."
    caption:
      en: "Both sequences have the same two-part goal. In the lower sequence the offset occurs during the grape action. Read on past the marked recovery frame to see why the remaining banana placement matters for final scoring."
      ko: "두 시퀀스의 목표는 같다. 아래쪽에서는 포도를 옮기는 도중에 궤적을 교란한다. Recovery 표시 다음의 바나나 운반까지 봐야 마지막 과제 채점의 의미가 드러난다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/html/2612.16278v1#S4.F5
---

## At a Glance

- **Problem.** If a robot still holds the object but its wrist has rotated away from the intended pose, an alarm alone gives the controller little guidance. Rewinding the entire grasp can repeat work the robot already completed.
- **Contribution.** SAVER interrupts a running vision-language-action policy, diagnoses a deviation in translation and local motion, orientation, or gripper state, then uses successful demonstrations to choose a nearby state from which the policy can continue.
- **Novelty.** The monitor learns cross-modal agreement by mixing components from successful demonstrations. Independent score distributions for the three physical factors tell the recovery module which measurements it can still trust.
- **Evidence.** On LIBERO-10, mean final task success rose from 85.46% for π₀ alone to 92.24% with SAVER. Under controlled anomaly injections, enabling factor-conditioned target selection raised final success from 51.66% with fixed recovery to 55.83%.
- **Limitation.** The recovery memory must contain a compatible state from the same task near the current phase. The authors focus on deviations that a local motion can repair.

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="en" %}

## Mechanism

Consider a robot instructed to pick up a book and put it in the back compartment of a caddy. At the first alarm in the authors’ example, the end-effector trajectory scores 0.36 times its expected upper bound, the gripper scores 0.00 times its bound, and rotation reaches 4.42 times its bound. The gripper can be in a plausible state while the wrist points in an unusual direction. A useful correction therefore depends on knowing which component has drifted and which components are worth preserving. The figure records this detection. The authors illustrate completed local corrections in separate mug and moka-pot sequences. [Fig. 3, PDF p. 7][traces]

### What makes a normal execution step?

At each policy step, **Joint Consistency and Factor Diagnosis (JCFD)** receives visual features from π₀’s pretrained SigLIP encoder, end-effector position and local motion, orientation, gripper state, and an estimate of progress. The estimate divides the number of executed policy steps by a reference duration computed from successful training trajectories and caps the ratio at one. A robot that is still reaching can therefore be compared with earlier reaches even though its eventual episode length is unknown. Elapsed policy steps are a coarse guide to phase. The same fraction of time can correspond to different interactions in two demonstrations. [§3.1, Eq. 1][state]

Training starts with the image, physical measurements, and progress recorded together at one successful step. This synchronized tuple is the positive example. Swapping a component with one from another successful step or episode creates a negative example. Imagine keeping a plausible view of the book and substituting a wrist orientation from a different moment. Each component occurred during a success, yet their combination can be unusual. Some swaps deliberately use examples close in progress. A classifier that simply learns to distinguish early motion from late motion would miss those mismatches. [§3.2, Eq. 4][swaps]

The monitor projects each channel separately and concatenates the projections for a joint encoder. Binary cross-entropy teaches it to recognize the synchronized examples. A reconstruction loss preserves information about the aligned inputs, and a temporal loss encourages adjacent states within a stable segment to have similar representations. After training, the authors remove the classification and reconstruction heads and freeze the joint encoder. In each progress interval they fit a mean and covariance to successful embeddings. Mahalanobis distance then measures how unusual a new embedding is, taking the typical variability and correlation of its coordinates into account. Three further distances are fitted directly to normalized trajectory, rotation, and gripper measurements, each with its own statistics. [§3.3, Eqs. 5–8][diagnosis]

Held-out successes establish a time-varying upper bound for each distance. At deployment the monitor divides each score by its bound, allowing for a small numerical stabilizer. Joint evidence above one triggers an interruption. The physical branches independently mark the factors whose own ratios exceed one. In the book example, only rotation crosses its factor boundary, so a recovery query can down-weight the current orientation while retaining the trajectory and gripper measurements. In a second example involving a black bowl and the bottom drawer of a cabinet, the gripper reaches 1.09 times its bound, with trajectory at 0.56 and rotation at 0.22. These numbers express departures from each factor’s range at that phase of execution. They give the controller a search criterion without identifying what physically caused the disturbance. [§3.3, Eqs. 9–12][calibration] · [Fig. 3][traces]

{% assign traces = page.figures[1] %}{% include paper-figure.html figure=traces lang="en" %}

### How the robot finds a place to resume

Once the joint alarm suspends π₀, **Factor-Conditioned Recovery Targeting (FCRT)** searches a memory of successful steps. An entry stores the encoded context, the observed end-effector position, orientation and gripper state, and the progress at that moment. Search is restricted to the current task and nearby progress. Returning to the book example, matching the current wrist angle closely could retrieve another unsuitable pose. The query can mask that angle, and the retrieval score penalizes a reference if it disagrees with the factors that still look reliable. The top-ranked candidates undergo a second check against observable interaction conditions and the requirements for continuing the task. A candidate can resemble the current scene yet leave the robot unable to perform the next operation. [§3.4, Eqs. 13–15][target]

The module reweights the surviving candidates and decodes a target position, orientation, and gripper configuration. To train it, the authors perturb a step in a successful demonstration and obtain factor evidence from the monitor. The recovery target is the original valid state at that same step. The losses measure position error with an L1 distance, orientation error with angular distance on the rotation group SO(3), and gripper-state prediction error. At execution, another optimization limits the target to admissible configurations and penalizes movement of reliable factors. The penalty allows the small coupled movements an arm may need to rotate its wrist. A local planner generates bounded actions subject to kinematic and collision constraints. [§3.4, Eqs. 16–18][target]

The original policy resumes after the robot enters the target tolerance and the evidence stays inside its bounds for a short window. The method specifies one target pose and gripper configuration per intervention. The position reference frame, numerical target tolerances, and window duration are unspecified. If the reference search returns no compatible candidate, local recovery cannot proceed. An infeasible correction or persistent alarm can lead to rollback or VLA replanning. Figure 3 shows what resumption means for a longer job. In the stove and moka-pot sequence, the robot detects a deviation, corrects it, continues, and later handles a second deviation before finishing. One successful handoff therefore leaves the monitor active for the remaining motions. [§3.4][target] · [Fig. 3][traces]

## Evidence

### Detecting a deviation and choosing a correction

For each of two simulation benchmarks, the authors collected 1,600 closed-loop trajectories. They allocated 500 successful trajectories to training, 500 to calibration, and 600 to evaluation, split evenly between successes and failures. This last split measures detection on recorded executions. An independent set of online rollouts measures task completion with a controller permitted to intervene. Those rollouts match initial conditions and perturbation settings across methods and include nominal and disturbed executions. The 600 held-out trajectories do not supply a trial count for the online success rates. [§4.1, PDF p. 5][setup]

| Simulation evaluation | Comparison | Reported outcome |
| --- | --- | --- |
| LIBERO-10, ten long-horizon tasks, held-out detection | RC-NF → JCFD, both trained on successful executions | ROC-AUC 80.20% → 92.70%, balanced accuracy 82.42% → 89.20% |
| SimplerEnv, eight tasks in simulation, held-out detection | SAFE-LSTM with failure labels → JCFD using successes | ROC-AUC 89.10% → 90.57%, balanced accuracy 81.36% → 82.62% |
| LIBERO-10, controlled injections with a known physical factor | Compare JCFD’s predicted factor with the injected trajectory, rotation, or gripper deviation | Top-1 attribution 84.13%, macro-F1 82.25%, mean detection delay 0.84 s |
| LIBERO-10, online end-to-end evaluation | π₀ alone → π₀ with SAVER | Average task success 85.46% → 92.24%, average execution time 30.26 s → 33.44 s |

ROC-AUC measures how well a detector ranks abnormal executions across thresholds. Balanced accuracy averages the true-positive and true-negative rates at the evaluated decision threshold. Table 4 changes how JCFD learns its representation on LIBERO-10. The reconstruction-based encoder achieves 77.30% balanced accuracy. Adding the mismatched examples alone brings it to 86.02%, adding temporal regularization alone gives 85.48%, and using both yields 89.20%. This ablation connects the detection gain to both training signals. The SimplerEnv result covers simulated tasks from a benchmark supporting Google Robot and WidowX embodiments. The paper gives its detection metrics there and reports the main online task-success comparison on LIBERO-10. [Table 2][detections] · [Table 4][ablation]

With controlled injections on LIBERO-10, fixed recovery completes 51.66% of tasks and factor-conditioned targeting completes 55.83%, a gain of 4.17 percentage points. The 37.33% bar in the same figure belongs to π₀ running without the recovery system. Comparing that bar with the full method gives the larger 18.50-point gain, which includes the benefit of having any recovery at all. The neighboring confusion matrix helps explain why a correct factor can be difficult to isolate. For both injected rotations and injected gripper deviations, 0.11 of the row is attributed to trajectory. Missed alarms occupy their own column. The 84.13% Top-1 score in Table 3 counts successful factor identification, while each bar in Figure 4 counts tasks completed after an entire execution. [Fig. 4][recovery] · [Table 3][attribution]

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="en" %}

In the broader online comparison, Rewind-IL reaches 86.67% mean success in 34.28 seconds and RC-NF reaches 83.58% in 36.32 seconds. SAVER takes 33.44 seconds, 3.18 seconds more than unassisted π₀. Individual tasks explain why that average matters. Rewind-IL is ahead of SAVER on T5 (97.50% versus 94.88%), and on T8 even SAVER completes only 69.18%, compared with 55.80% for π₀. Table 1 does not give the number of online trials behind each task percentage. [Table 1, PDF p. 6][rollouts]

### Recovering while placing two pieces of fruit

The physical setup pairs an AgileX PiPER arm and parallel gripper with an Orbbec DaBai RGB-D camera. The authors collected 100 successful demonstrations and ran 50 evaluation trials per task, injecting controlled end-effector disturbances during grasping. Figure 5 follows the two-part task. A trajectory offset interrupts the grape action, the arm recovers locally, and the remaining banana still has to reach the basket for the sequence to succeed. Figure 6 scores the three tasks separately. The combined result corresponds to 39 completed sequences out of 50 with SAVER and 27 out of 50 with π₀, using the reported per-task denominator. The paper identifies the camera model and visual encoder but gives no separate depth-input channel for the monitor. [§4.5 and Fig. 5][physical] · [Fig. 6][physical-results]

| AgileX PiPER task | π₀ | RC-NF | Rewind-IL | π₀ with SAVER |
| --- | ---: | ---: | ---: | ---: |
| Grape into red basket | 84% | 86% | 88% | 96% |
| Banana into basket | 84% | 90% | 86% | 98% |
| Grape followed by banana | 54% | 66% | 72% | 78% |

{% assign fruit = page.figures[3] %}{% include paper-figure.html figure=fruit lang="en" %}

## Further Analysis

The design worth carrying over is the division of labor at an alarm. A joint score can catch a relationship that no single measurement captures, while the reliable measurements help retrieve a state that preserves work already done. [§3.3][diagnosis] · [§3.4][target]

**Limitation (authors).** The authors restrict the method to locally recoverable deviations and point to higher-level replanning or corrective demonstrations for harder failures. [Discussion, PDF p. 8][limitations]

**Proposed check.** With the same injected episodes and recovery planner, compare target selection using the predicted factor against selection using the known injected factor, recording both reference rejection and final task success. This would help separate losses from misattribution, such as rotation being read as trajectory, from losses that remain even with the correct factor. [Fig. 4][recovery]

### Related Papers

- [Why SCORE keeps missed grasps in its demonstrations](/paper/p/2606.27475/)
- [How Agentic Data Curation uses failures to revise demonstrations](/paper/p/2612.06252/)
- [How FOCUS uses earlier frames to select demonstrations](/paper/p/2612.29411/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체는 여전히 잘 잡고 있는데 손목 방향만 틀어질 수 있다. 경보 하나로는 어디를 고칠지 알기 어렵고, 이전 시점으로 돌아가면 성공한 파지까지 반복하게 된다.
- **기여.** SAVER는 실행 중인 vision-language-action policy를 잠시 멈추고 말단의 궤적·회전·그리퍼 상태 중 어긋난 요인을 찾는다. 성공 시연에서 현재 단계와 가까운 상태를 찾아 그 지점에서 동작을 이어간다.
- **핵심 방법.** 성공 시연의 구성요소를 서로 바꿔 끼워 영상과 로봇 상태가 서로 들어맞는지 학습한다. 이와 함께 세 물리량의 정상 범위를 각각 추정해, 복구 시 어느 측정값을 계속 믿을지 판단한다.
- **검증.** LIBERO-10에서 π₀의 평균 최종 과제 성공률은 85.46%에서 92.24%로 올랐다. 교란을 주입한 별도 실험에서는 고정 복구의 성공률이 51.66%, 진단한 물리량에 따라 목표를 고르면 55.83%였다.
- **한계.** 같은 과제의 비슷한 진행 단계에서 다음 동작을 이어갈 수 있는 시연 상태가 있어야 한다. 저자들은 국소 동작으로 수습할 수 있는 이탈을 검증했다.

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="ko" %}

## 작동 원리

책을 집어서 정리함 뒤쪽 칸에 넣으라는 지시를 받은 로봇을 보자. 논문에 나온 첫 경보 순간에 말단 궤적 점수는 기준의 0.36배, 그리퍼 점수는 0.00배, 회전 점수는 4.42배다. 손가락을 얼마나 닫았는지는 이 단계의 성공 시연에서 볼 법한 값인데 손목 방향만 유난히 어긋났다. 팔 전체를 조금 전 자세로 되돌리면 현재 위치와 그리퍼 상태까지 달라질 수 있다. 어느 값이 수상한지와 어느 값은 보존해도 되는지를 함께 판단해야 하는 이유다. 그림 왼쪽의 책 사례가 보여 주는 범위는 첫 이상 판별까지다. 저자들은 오른쪽의 컵과 모카포트 사례에서 보정 뒤의 실행 과정을 보여 준다. [그림 3, PDF 7쪽][traces]

### 성공 시연으로 정상 범위를 어떻게 학습하나

**Joint Consistency and Factor Diagnosis(JCFD)** 는 매 policy step에서 π₀의 사전학습된 SigLIP encoder가 만든 영상 특징, 말단 위치와 국소 움직임, 말단의 방향, 그리퍼 상태, 과제 진행도를 받는다. 진행도는 지금까지 실행한 policy step 수를 성공 시연에서 추정한 기준 길이로 나누고 최댓값을 1로 제한한 값이다. 지금 막 손을 뻗고 있는 로봇도 에피소드가 언제 끝날지 기다리지 않고 비슷한 시점의 과거 동작과 비교할 수 있다. 다만 같은 시간 비율에 도달한 두 시연에서 물체와 상호작용하는 단계까지 같다는 보장은 없다. 뒤의 참조 검색에서 과제 단계를 다시 살피는 이유이기도 하다. [§3.1, 식 1][state]

학습에서는 하나의 성공 시연에서 같은 시각에 기록된 영상·로봇 상태·진행도를 묶어 positive example로 삼는다. 그중 일부를 다른 성공 시점이나 다른 에피소드의 값으로 교체하면 negative example이 된다. 예를 들어 책이 보이는 장면과 진행도는 그대로 두고 손목 방향만 다른 시점의 것으로 바꿀 수 있다. 어느 쪽 손목 방향도 원래 시연에서는 자연스럽지만, 새로 짝지은 장면과 손목 방향은 서로 어울리지 않을 수 있다. 저자들은 일부러 진행도가 가까운 시점끼리도 바꾼다. 그래야 과제의 처음과 끝을 구분하는 것만으로 분류를 해결하기 어렵고, 같은 단계에서 신호 사이의 관계를 배울 유인이 생긴다. 실패 궤적을 수집하거나 실패 원인에 라벨을 붙이는 비용도 줄어든다. [§3.2, 식 4][swaps]

입력마다 별도 projection을 적용한 뒤 이들을 이어 붙여 joint encoder에 넣는다. Binary cross-entropy는 원래 조합과 교체한 조합을 구분하게 한다. Reconstruction loss는 같은 시각의 여러 신호가 표현 안에 남게 하고, temporal loss는 안정적인 구간의 인접한 시점에서 표현이 급격히 바뀌는 것을 억제한다. 학습을 마치면 분류·복원용 head를 떼고 joint encoder를 고정한다. 성공 시연의 embedding을 진행 구간별로 모아 평균과 공분산을 맞춘다. 실행 시에는 현재 embedding이 이 분포에서 얼마나 떨어졌는지 Mahalanobis distance로 측정한다. 정상적인 변동 폭이 큰 방향과 성공 시연에서 거의 변하지 않던 방향의 같은 크기 편차를 다르게 취급할 수 있다. 궤적·회전·그리퍼에 대해서는 각 물리량을 정규화해 세 개의 독립적인 거리 모델을 추정한다. [§3.3, 식 5–8][diagnosis]

학습에서 따로 떼어 둔 성공 궤적으로 진행 시점별 점수의 상한을 보정한다. 매 step의 joint score와 세 물리량별 score를 각각 자기 상한으로 나누며, 분모에는 수치 안정성을 위한 작은 값을 더한다. Joint evidence가 1을 넘으면 policy 실행을 멈춘다. 각 물리량의 evidence가 1을 넘는지는 어느 요인을 보정할지 정하는 데 쓴다. 책 사례에서는 회전만 자기 기준을 넘으므로 복구 목표를 찾을 때 현재 손목 방향의 가중치를 낮추고 궤적과 그리퍼 측정값은 유지할 수 있다. 검은 그릇을 아래 서랍에 넣는 별도 사례에서는 그리퍼가 1.09배, 궤적은 0.56배, 회전은 0.22배였다. 여기서는 그리퍼가 기준을 넘는다. 1.09배라는 수치는 해당 단계에서 그리퍼 상태가 통상적인 범위에서 벗어난 정도다. 이 값만으로 손가락이나 물체 중 어느 쪽이 먼저 움직였는지까지 판별할 수는 없다. [§3.3, 식 9–12][calibration] · [그림 3][traces]

{% assign traces = page.figures[1] %}{% include paper-figure.html figure=traces lang="ko" %}

### 어느 자세에서 원래 policy에 제어권을 돌려주나

Joint alarm이 π₀를 멈추면 **Factor-Conditioned Recovery Targeting(FCRT)** 이 성공 시연을 검색한다. 메모리 항목 하나에는 당시 맥락의 표현, 말단 위치·방향·그리퍼 상태, 진행도가 들어 있다. 같은 과제에서 진행도가 가까운 항목으로 후보를 좁힌다. 책 사례에서 현재 손목 방향과 가장 비슷한 이웃을 그대로 찾으면 이미 어긋난 방향을 다시 목표로 삼을 수 있다. 따라서 query에서 수상한 요인을 가리거나 가중치를 낮춘다. 믿을 만한 요인에서 현재 상태와 차이가 큰 후보는 attention 점수에서 불이익을 받는다. 상위 후보에는 두 번째 조건을 적용한다. 관측 가능한 물체와 로봇의 상호작용, 과제 단계가 다음 조작을 이어갈 수 있는 상태인지 확인하고 맞지 않는 항목을 걸러낸다. 장면의 모양이 비슷해도 다음 동작으로 넘어갈 조건이 다를 수 있기 때문이다. [§3.4, 식 13–15][target]

FCRT는 남은 후보의 가중치를 다시 정규화하고 이들의 정보를 합쳐 목표 위치·회전·그리퍼 상태를 출력한다. 이 예측기도 성공 시연으로 훈련한다. 한 시점의 상태를 인위적으로 교란하고 JCFD에서 요인별 evidence를 구하면 교란 전의 유효한 상태가 바로 그 입력의 정답이 된다. 위치 loss는 L1 오차, 회전 loss는 회전군 SO(3)에서 두 자세가 이루는 각거리, 그리퍼 loss는 원래 그리퍼 상태의 예측 오차다. 실행할 때는 예측 목표를 운동학적으로 허용되는 상태 안에서 다시 조정한다. 정상으로 본 요인을 바꾸면 비용이 늘어나지만 어떤 값을 완전히 고정하지는 않는다. 예컨대 손목을 돌리는 데 필요한 작은 병진 움직임까지 금지하면 팔이 목표에 도달하기 어려울 수 있다. Local planner는 운동학·충돌 제약 아래 한 번의 보정량이 제한된 동작을 생성한다. [§3.4, 식 16–18][target]

제어권을 π₀에 돌려주는 데는 두 조건이 필요하다. 실제 팔이 목표 허용 오차 안에 들어오고, 짧은 관찰 구간 동안 이상 evidence가 보정된 범위 안에 머물러야 한다. 한 번 개입할 때의 출력은 목표 자세 하나와 그리퍼 상태다. 위치의 기준 좌표계, 허용 오차의 수치, 관찰 구간의 길이는 명시하지 않았다. 검색에서 호환되는 후보가 하나도 남지 않으면 대체 복구 절차로 넘어간다. 보정 동작을 실행할 수 없거나 경보가 계속되면 이전 상태로 돌아가거나 VLA가 다시 계획할 수 있다. 그림 3 아래쪽의 스토브를 켜고 모카포트를 올려놓는 과제에서는 1차 이상을 보정한 뒤 다음 동작을 이어가고, 나중에 다시 나타난 이상도 보정해 성공까지 간다. 한 번의 보정이 끝나도 이후 매 step의 감시는 계속된다. [§3.4][target] · [그림 3][traces]

## 검증 결과

### 경보를 잘 울렸는지와 과제를 끝냈는지는 어떻게 측정했나

저자들은 두 simulation benchmark에서 각각 closed-loop 궤적 1,600개를 모았다. 500개 성공 궤적은 학습에, 500개는 경계값 보정에 썼다. 나머지 600개는 성공 300개와 실패 300개로, 저장된 실행에서 detector의 판별력을 평가한다. 실제로 controller가 개입할 때 과제가 끝나는지는 별도의 online rollout으로 확인했다. 여기서는 교란이 없는 조건과 궤적·회전·그리퍼를 서로 다른 단계나 강도로 교란한 조건을 다루고, 방법 간에 시작 상태와 교란 설정을 맞춘다. 그러므로 아래에서 600개는 이상 판별 평가의 분모이며 online 과제 성공률의 시행 수는 따로 봐야 한다. [§4.1, PDF 5쪽][setup]

| Simulation 평가 | 비교 조건 | 원문 결과 |
| --- | --- | --- |
| LIBERO-10, 장기 과제 10개, 보류 궤적의 이상 판별 | 성공 궤적으로 학습한 RC-NF → JCFD | ROC-AUC 80.20% → 92.70%, balanced accuracy 82.42% → 89.20% |
| SimplerEnv, simulation 과제 8개, 보류 궤적의 이상 판별 | 실패 라벨을 사용한 SAFE-LSTM → 성공 궤적으로 학습한 JCFD | ROC-AUC 89.10% → 90.57%, balanced accuracy 81.36% → 82.62% |
| LIBERO-10, 정답 요인을 알고 주입한 교란 | 주입한 궤적·회전·그리퍼 요인과 JCFD의 판별을 대조 | Top-1 귀속 정확도 84.13%, macro-F1 82.25%, 평균 검출 지연 0.84초 |
| LIBERO-10, online rollout의 최종 과제 완료 | π₀ 단독 → π₀와 SAVER | 평균 성공률 85.46% → 92.24%, 평균 실행 시간 30.26초 → 33.44초 |

ROC-AUC는 경계값을 바꿔 가며 정상과 이상인 실행의 순서를 얼마나 잘 구분하는지 본다. Balanced accuracy는 판정에 쓴 경계값에서 이상을 맞힌 비율과 정상을 맞힌 비율을 평균한다. 표 4는 LIBERO-10에서 입력 조합과 시간 연속성을 각각 학습시켰을 때를 비교한다. 복원만 학습한 encoder의 balanced accuracy는 77.30%다. 잘못 조합한 샘플만 추가하면 86.02%, temporal regularization만 추가하면 85.48%, 둘을 함께 쓰면 89.20%다. 어느 한 학습 신호만으로 얻은 향상보다 함께 썼을 때 높았다. SimplerEnv는 Google Robot과 WidowX 등의 실제 플랫폼을 모사하는 환경이며, 여기서 보고한 결과는 시뮬레이션 궤적에 대한 이상 판별이다. 여러 과제의 최종 성공률을 비교한 주 표는 LIBERO-10 결과다. [표 2][detections] · [표 4][ablation]

LIBERO-10에서 교란을 주입했을 때 고정 복구는 전체 과제의 51.66%를 완료했고, 진단 요인에 따라 복구 목표를 고르면 55.83%로 4.17%p 상승했다. 같은 그림에서 복구 기능이 없는 π₀의 37.33%와 최종 방식을 비교하면 차이가 18.50%p다. 이 차이에는 복구 기능 자체가 더해진 효과도 들어간다. 오른쪽 confusion matrix를 보면 회전 교란과 그리퍼 교란은 각각 해당 행의 0.11이 궤적 이상으로 판별됐다. 아예 경보가 발생하지 않은 경우도 별도 열로 표시한다. 표 3의 Top-1 84.13%는 주입한 요인을 첫 번째로 맞힌 비율이고, 그림 4의 막대는 각 방식으로 로봇을 끝까지 실행해 목표를 달성한 비율이다. 원인을 잘 짚어도 접근 가능한 목표가 없거나 남은 동작에서 다시 실패하면 마지막 성공률은 낮아질 수 있다. [그림 4][recovery] · [표 3][attribution]

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="ko" %}

전체 online 비교에서 Rewind-IL의 평균 성공률과 실행 시간은 86.67%와 34.28초, RC-NF는 83.58%와 36.32초다. SAVER는 92.24%와 33.44초로, 복구가 없는 π₀보다는 평균 3.18초가 더 걸렸다. 과제별 순위도 볼 필요가 있다. T5에서는 Rewind-IL이 97.50%로 SAVER의 94.88%보다 높았고, T8에서는 π₀의 55.80%를 SAVER가 69.18%까지 올렸어도 여전히 세 번 중 한 번 가까이 실패했다. 표 1은 과제별 백분율을 제시하지만 그 백분율을 산출한 online 시행 횟수까지 공개하지는 않는다. [표 1, PDF 6쪽][rollouts]

### 포도와 바나나를 연속으로 옮기는 실물 과제

실물에서는 AgileX PiPER 로봇 팔에 평행 그리퍼와 Orbbec DaBai RGB-D 카메라를 사용했다. 과제마다 성공 시연 100개를 수집해 detector 학습과 참조 메모리 구성에 쓰고 50회 평가했다. 실험자는 파지 중 말단에 통제된 교란을 주입했다. 그림 5에서 포도를 바구니에 넣고 이어 바나나를 옮기는 과제를 따라갈 수 있다. 먼저 포도를 다루는 도중 궤적이 어긋난다. 팔이 이를 국소 보정한 뒤 바나나까지 바구니에 놓아야 두 단계가 모두 성공한 것으로 집계된다. §4.5의 과제별 50회에 그림 6의 성공률을 적용하면 이 연속 과제는 π₀가 27회, SAVER를 적용했을 때 39회 완료한 셈이다. 장비의 RGB-D 사양과 영상 encoder는 원문에서 확인되지만, monitor에 depth를 독립 채널로 공급하는 구성은 명시되어 있지 않다. [§4.5와 그림 5][physical] · [그림 6][physical-results]

| AgileX PiPER 실물 과제 | π₀ | RC-NF | Rewind-IL | π₀와 SAVER |
| --- | ---: | ---: | ---: | ---: |
| 포도를 빨간 바구니에 넣기 | 84% | 86% | 88% | 96% |
| 바나나를 바구니에 넣기 | 84% | 90% | 86% | 98% |
| 포도와 바나나를 차례로 넣기 | 54% | 66% | 72% | 78% |

{% assign fruit = page.figures[3] %}{% include paper-figure.html figure=fruit lang="ko" %}

## 추가 분석

응용할 만한 설계는 경보가 울린 순간 두 종류의 정보를 다르게 활용하는 것이다. Joint score는 한 물리량만 봐서는 놓칠 수 있는 신호 간 불일치를 포착하고, 정상 범위에 남은 물리량은 이미 확보한 진척을 유지할 참조 상태를 찾는 근거가 된다. [§3.3][diagnosis] · [§3.4][target]

**한계(저자).** 저자들은 국소 동작으로 복구할 수 있는 물리적 이탈로 범위를 한정한다. 더 복잡한 실패에는 상위 단계 재계획이나 별도 보정 시연이 필요할 수 있다고 설명한다. [Discussion, PDF 8쪽][limitations]

**확인 제안.** 같은 교란 에피소드와 planner를 고정하고, 예측한 요인으로 참조를 고를 때와 주입한 정답 요인으로 고를 때의 참조 탈락률·최종 과제 성공률을 함께 측정할 수 있다. 그러면 회전을 궤적으로 판별한 경우처럼 진단에서 발생한 손실과, 올바른 요인을 알려 줘도 남는 복구 손실을 구분할 수 있다. [그림 4][recovery]

[state]: https://arxiv.org/html/2612.16278v1#S3.SS1
[swaps]: https://arxiv.org/html/2612.16278v1#S3.SS2
[diagnosis]: https://arxiv.org/html/2612.16278v1#S3.SS3
[calibration]: https://arxiv.org/html/2612.16278v1#S3.E10
[target]: https://arxiv.org/html/2612.16278v1#S3.SS4
[traces]: https://arxiv.org/html/2612.16278v1#S4.F3
[setup]: https://arxiv.org/html/2612.16278v1#S4.SS1
[rollouts]: https://arxiv.org/html/2612.16278v1#S4.T1
[detections]: https://arxiv.org/html/2612.16278v1#S4.T2
[attribution]: https://arxiv.org/html/2612.16278v1#S4.T3
[ablation]: https://arxiv.org/html/2612.16278v1#S4.T4
[recovery]: https://arxiv.org/html/2612.16278v1#S4.F4
[physical]: https://arxiv.org/html/2612.16278v1#S4.SS5
[physical-results]: https://arxiv.org/html/2612.16278v1#S4.F6
[limitations]: https://arxiv.org/html/2612.16278v1#S5

### 관련 논문

- [SCORE가 파지에 실패한 시연을 남겨 두는 이유](/paper/p/2606.27475/)
- [Agentic Data Curation이 실패 기록을 바탕으로 시연을 고치는 과정](/paper/p/2612.06252/)
- [FOCUS가 이전 관측을 활용해 시연을 선별하는 방법](/paper/p/2612.29411/)
