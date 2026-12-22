---
layout: paper-brief
nav_exclude: true
section: paper
title: "EndoNav-RSI: Decision-Level Attribution of Autonomy in Self-Improving Robotic Endoscopy"
description: "What made EndoNav-RSI yield control? Across six successful phantom trials at impassable narrowings, a learned score triggered 60 retreats and a timer ended each run."
paper_id: arxiv:2612.33033
permalink: /paper/p/2612.33033/
comment_id: paper-2612.33033
date: 2026-12-22
published_on: 2026-12-20
language: en
comments: true
authors: ["Chi Kit Ng", "Tianchun Wu", "Siu Hing Lui", "Hanlin Zhao", "Jiachen Sun", "Xiang Ji", "Hongliang Ren"]
affiliations: ["The Chinese University of Hong Kong", "The Sixth Affiliated Hospital of Sun Yat-sen University", "Department of Surgery, The Chinese University of Hong Kong"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.33033v1
aliases: ["EndoNav-RSI", "Decision Attribution Harness", "DAH", "EndoNav-IL"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.33033v1
summary: "Across six successful trials at impassable narrowings in a physical phantom, a learned score triggered 60 retreats and a 75-second timer returned control all six times. In the final EndoNav-RSI batch, the only handover triggered by learned scores came in a trial the operator marked as a successful crossing."
summary_ko: "EndoNav-RSI의 최종 모형 실험에서 통과 불가 조건에서 성공한 여섯 시행을 보면 학습한 점수가 60번의 후퇴를, 75초 타이머가 여섯 번의 인계를 유발했다. 이 배치에서 학습한 점수로 제어권을 넘긴 유일한 사례는 조작자가 통과를 확인한 시행이었다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.failure-detection, topic.agentic-robotics, contribution.audit, contribution.empirical-analysis, contribution.system, artifact.evaluation-protocol, artifact.controller, artifact.policy, goal.interpretability]
featured_tags: [contribution.audit, topic.failure-detection, evalenv.real-robot, probe.counterfactual-test, learning.imitation-learning]
conditions:
  - label: "Teleoperated endoscopy · 1,500 phantom trajectories · motor commands and demonstration outcomes"
    source: "§§III-B–D, pp. 4–5, Fig. 4b"
    tags: [datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, dataunit.trajectory, dataunit.frame, alignment.time-synchronized, annotation.action-label, annotation.success-label, resourcerole.training-source, learning.imitation-learning, learning.supervised-learning, backbone.cnn, backbone.transformer, objective.action-regression, mechanism.regression, task.insertion]
    sensors:
      - [cameraview.egocentric, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
  - label: "Human-supervised coding agent · revision between deployments from outcomes, interventions, logs and comments"
    source: "Fig. 2, p. 3, §III-G, p. 6, Acknowledgment, p. 11"
    tags: [methodrole.proposed-method, family.llm, agent.code-generation, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.success-label, datasource.real-world-data]
  - label: "RSI-v8 · physical endoscope · normal, passable and impassable phantom trials · 19/21 task successes"
    source: "§§III-B–E, pp. 4–6, Tables I–II, p. 7, Table IV, p. 9, Fig. 11 and Table V, p. 10"
    tags: [methodrole.proposed-method, role.controller, agent.failure-recovery, task.insertion, control.velocity-control, execution.action-chunking, execution.closed-loop, execution.event-triggered-control, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.confidence-interval, metric.success-rate, metric.intervention-rate]
    sensors:
      - [cameraview.egocentric, origin.measured, use.policy-input]
      - [modality.proprioception, use.policy-input]
      - [origin.derived, use.controller-feedback, use.policy-input]
  - label: "IL-v8 · success-only policy fine-tuning with the RSI-v3 runtime · physical endoscope · 8/21 task successes"
    source: "§§III-B–D and III-G, pp. 4–6, Fig. 6 and Table II, p. 7, Fig. 7, p. 8"
    tags: [methodrole.baseline, role.controller, learning.imitation-learning, trainstage.fine-tuning, task.insertion, control.velocity-control, execution.action-chunking, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, statistics.confidence-interval, metric.success-rate, metric.intervention-rate]
    sensors:
      - [cameraview.egocentric, origin.measured, use.policy-input]
      - [modality.proprioception, use.policy-input]
  - label: "Decision Attribution Harness · 63 synchronized recordings across RSI-v7, RSI-v8 and IL-v8 · crossing and recovery timing"
    source: "§§III-B and III-E, pp. 4, 6, §IV-A, pp. 6–7, Fig. 9 and Table IV, p. 9"
    tags: [datasource.real-world-data, collectionmethod.policy-rollouts, dataunit.episode, alignment.time-synchronized, annotation.success-label, protocol.offline-evaluation, protocol.manual-rating, audittarget.metric-audit, issue.metric-validity, probe.error-analysis, auditoutcome.failure-mode]
    sensors:
      - [cameraview.egocentric, origin.measured, stage.offline-assessment]
      - [site.tool-tip, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Offline rule replay · RSI-v7 handover candidates with policy weights fixed · all eight retained"
    source: "§III-F, p. 6, Table IIIA, p. 8, §IV-F, p. 9"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, ablation.frozen-policy, probe.counterfactual-test, auditoutcome.negative-result, datasource.real-world-data]
figures:
  - image: /paper/p/2612.33033/images/execution-and-revision.png
    alt:
      en: "An endoscope control loop above a diagram of supervised controller changes between batches."
      ko: "위에는 로봇 내시경의 제어 과정, 아래에는 사람이 감독하는 배치 간 controller 수정 과정이 있다."
    caption:
      en: "Follow the two arrows from the Transformer. The runtime receives both commands and scores, then decides whether to continue, retry or hand over. In the lower diagram RSI-v8 keeps the RSI-v7 weights while changing the handover rule."
      ko: "Transformer에서 나온 두 화살표를 따라가면 runtime이 명령과 점수를 모두 받아 진행, 재시도, 인계를 결정한다. 아래에서 RSI-v8은 RSI-v7의 가중치를 유지하고 인계 규칙을 바꾼다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.33033v1#page=4
  - image: /paper/p/2612.33033/images/crossing-and-handover.png
    alt:
      en: "Four views of a passable phantom narrowing above traces of the failed-crossing score, relative stop score, smoothed score and tip displacement."
      ko: "통과 가능한 모형 협착부 영상 네 장과 통과 실패 점수, 상대 정지 점수, 평활한 점수, 끝단 변위의 시계열."
    caption:
      en: "Read from the green lines bracketing apparent passage to the gray retry marker and the red handover marker. The circles mark the scores at handover. Frame times and log timestamps differ slightly."
      ko: "통과한 것으로 보이는 구간을 표시한 녹색 선 두 개에서 회색 재시도 선, 붉은 인계 선 순으로 읽는다. 원은 인계 시점의 점수다. 영상 프레임의 시각과 로그의 사건 시각은 조금씩 다르다."
    locator: "Fig. 9 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.33033v1#page=9
  - image: /paper/p/2612.33033/images/three-phantom-trials.png
    alt:
      en: "Endoscopic views and insertion speed commands for normal travel, a successful retry and a timeout in a physical phantom."
      ko: "실물 모형에서 정상 주행, 재시도 후 통과, 시간 초과로 끝난 세 시행의 내시경 영상과 삽입 속도 명령."
    caption:
      en: "The horizontal axes span different durations. In row b the negative command precedes passage. In row c the final negative command follows the square marking timeout. The traces show commanded motor speed in rpm."
      ko: "각 행의 가로축 범위가 다르다. b행에서는 속도 명령이 음수가 된 뒤 통과한다. c행에서 마지막 음의 명령은 시간 초과를 나타내는 사각형 뒤에 온다. 세로축은 모터 속도 명령(rpm)이다."
    locator: "Fig. 11 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.33033v1#page=10
---

## At a Glance

- **Problem.** At a narrowing that an endoscope cannot pass, yielding control after enough attempts earns full credit. The same score can reward a learned decision or an expired timer.
- **Contribution.** EndoNav-RSI traces each retry and handover to the event that initiated it and checks what happened to the tip.
- **Novelty.** The authors align motor commands and predictions with physical observations, then replay an updated handover rule on earlier predictions with the policy weights fixed.
- **Evidence.** In six successful RSI-v8 trials at impassable phantom narrowings, a learned score triggered all 60 disengagements. The 75-second timer triggered all six handovers.
- **Limitation.** The batches ran separately on one evaluation robot in physical phantoms. There were no patient trials.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### The opening appears, then the robot backs away

At 10.86 seconds in one RSI-v8 recording, the rim of a narrowing still fills part of the endoscopic view. By 11.11 seconds the camera looks down an open passage. The operator confirms that the tip crossed. At 13.1 seconds the controller pulls back. At 17.4 seconds it gives the operator control. Did the retreat help the robot through? Did the robot know it was time to stop? [Fig. 9 and §IV-E](https://arxiv.org/pdf/2612.33033v1#page=9)

The first clue is how the experiment was scored. Before each trial the operator set up one of three conditions in a physical model of the digestive tract. The policy never received the condition label. In a normal lumen, the goal was to reach a designated endpoint. At a narrowing the operator had verified as passable, crossing on any approach earned success. At an impassable narrowing, the operator judged whether the robot tried enough times before yielding control. An operator emergency stop or an unfinished trial counted as a failure. [§§III-A–B](https://arxiv.org/pdf/2612.33033v1#page=4)

The Decision Attribution Harness (DAH) keeps the trial outcome separate from the assessment of each decision. It selects events inside the recording, matches timestamps across images, tip motion, motor commands and policy scores, and reads the trigger from the execution log. The authors compare that record with operator notes. A manual stop can be known from the trial label even when its exact time is missing. The DAH leaves that time blank. [Eq. 6](https://arxiv.org/pdf/2612.33033v1#page=6)

### What the controller can infer from a returning view

A tip that backs up and approaches again can see almost the same opening twice. A ResNet-18 encodes four views roughly 200 ms apart. A four-layer Transformer of width 256 also reads 12 robot state values, 24 past commands covering eight 200 ms intervals on three axes, and 11 values describing the attempt. The last group includes time since withdrawal and the change in bending since then. The evaluation endoscope records 480 × 480 video. One motor command advances or retracts the shaft and two bend the tip along perpendicular axes. The policy predicts eight future sets of commands and several scores. [Fig. 3](https://arxiv.org/pdf/2612.33033v1#page=4) · [§III-C](https://arxiv.org/pdf/2612.33033v1#page=5)

A second piece of software, the runtime, can interrupt those commands. It estimates contact from forward actuation and evidence of stalled insertion or little tip movement. Once this proxy stays at or above 0.60 for one second, a learned disengagement score of at least 0.70 can start a retry. Fixed rules also interrupt insertion after 2.8 seconds at or above the contact threshold or 3.4 seconds pushing with little steering. The robot backs up at 27 rpm for 0.6 seconds, pauses insertion to bend, then approaches again with fresh observations. At least three seconds must separate the starts of successive disengagements. Only a logged recovery event counts. The policy can also command reverse motion directly. [§III-D](https://arxiv.org/pdf/2612.33033v1#page=5)

### Why the handover waited until 17.4 seconds

The policy learned from teleoperated demonstrations on a separate endoscope. Of 1,500 trajectories, the RSI-v7 split allocated 954 to training, 131 to validation and 415 to held-out sessions. RSI-v8 kept these weights. Two predictions from that training enter the handover decision. [§III-B](https://arxiv.org/pdf/2612.33033v1#page=4)

1. The category head estimates whether a demonstration depicts normal travel, successful crossing or failed crossing. The failed-crossing score is q.
2. The event-time head assigns probabilities to passage and abandonment in each of eight five-second intervals, plus a class for neither event within 40 seconds. Summing each event across intervals gives Ppass and Pgive. The runtime computes `pstop = Pgive / (Pgive + Ppass + 0.000001)`. Even two small probabilities can give a high score when abandonment dominates. At each check the runtime gives the new score 15% weight and the previous smoothed value h 85%. [§III-D and Eq. 5](https://arxiv.org/pdf/2612.33033v1#page=5)

For a learned handover, the attempt must be at least 17 seconds old, h must have stayed above 0.95 for four seconds, and q must reach 0.50. At 75 seconds the timer can return control regardless of the scores. Withdrawal and reorientation take priority over these checks, so a timeout can take effect late. If both paths qualify at the same check, the log credits the learned path. Handover starts with a short withdrawal and ends with all autonomous commands at zero. [§III-D](https://arxiv.org/pdf/2612.33033v1#page=6)

{% assign crossing = page.figures[1] %}
{% include paper-figure.html figure=crossing lang="en" %}

Return to the opening in Figure 9. Electromagnetic tracking measured 14.8 mm of tip displacement between those first two frames, and the contact proxy fell from 0.103 to 0.037. Tracking could not place the tip relative to the crossing plane. The operator supplied no passage timestamp and the external video could not be synchronized. The authors therefore use the change of view to estimate when the tip passed. On that timeline the learned disengagement at 13.1 seconds came too late to explain passage.

The attempt clock starts when autonomous control begins and keeps running through recovery. At 17.4 seconds of video the attempt clock reached 17 seconds and h had been above 0.95 for at least four seconds. With h at 0.990 and q at 0.645, both scores met their thresholds and the runtime handed over. Passage earned the trial a success. The authors left the timing of this handover **indeterminate**. Neither prediction directly answers whether the tip has already crossed. [Fig. 9 and Table IV](https://arxiv.org/pdf/2612.33033v1#page=9) · [§V-C](https://arxiv.org/pdf/2612.33033v1#page=11)

## Findings

### Which decisions had time to happen?

The authors scored 252 physical trials. They could trace individual decisions in 63 synchronized recordings, 21 each from RSI-v7, RSI-v8 and IL-v8. Both development branches started at RSI-v3. Between batches, OpenAI Codex reviewed successes, failures, interventions, operator comments and logs under human supervision. It could propose changes to training and execution rules. The imitation learning branch kept the RSI-v3 runtime and fine-tuned on successful trials, including approved handovers. IL-v8 used 48 such trials. [Fig. 2](https://arxiv.org/pdf/2612.33033v1#page=3) · [§§III-G and IV-A](https://arxiv.org/pdf/2612.33033v1#page=6)

| Physical phantom | Normal | Passable | Impassable | All successes | Emergency stops |
| --- | ---: | ---: | ---: | ---: | ---: |
| IL-v8 | 7/7 | 1/7 | 0/7 | 8/21 | 12/21 |
| RSI-v7 | 7/7 | 5/7 | 1/7 | 13/21 | 3/21 |
| RSI-v8 | 6/7 | 7/7 | 6/7 | 19/21 | 0/21 |

The two final batches differed by 52.4 percentage points in task success, 90.5% versus 38.1%. The 95% Wilson intervals of 71.1–97.3% and 20.8–59.1% describe variation within each batch. The authors ran the two versions in separate, unpaired sessions without randomization. The gap cannot isolate the effect of the coding agent, the policy or the runtime. [Table II and Fig. 6](https://arxiv.org/pdf/2612.33033v1#page=7) · [§IV-C](https://arxiv.org/pdf/2612.33033v1#page=8)

At impassable narrowings both final controllers scored 0/7 for appropriate handovers triggered by learned scores. The operator interrupted every IL-v8 trial before the first eligible check. After the first recorded clock reset, IL-v8 reached at most 10 seconds. All seven RSI-v8 trials reached 17 seconds. One recording ended at an attempt age of 18.4 seconds after three disengagements with no handover. The operator reported continued pushing against the wall. [Table I](https://arxiv.org/pdf/2612.33033v1#page=7) · [Table IIIB](https://arxiv.org/pdf/2612.33033v1#page=8) · [§IV-E](https://arxiv.org/pdf/2612.33033v1#page=9)

{% assign trajectories = page.figures[2] %}
{% include paper-figure.html figure=trajectories lang="en" %}

In Figure 11b the robot withdrew at 12.6 seconds, changed angle and crossed on its next approach. In Figure 11c it disengaged eight times. The timer fired at 75.5 seconds of video, or 75.1 seconds on the attempt clock. The reverse command visible at 75.8 seconds belonged to handover itself.

Across the six approved timeout trials, learned scores initiated 8, 10, 8, 10, 12 and 12 disengagements. These 60 events came from just six trials. At handover the highest h was 0.391 and the highest q was 0.018. Even removing the q check would have left every h below the required 0.95. [Fig. 11 and Table V](https://arxiv.org/pdf/2612.33033v1#page=10)

### Would the new rule have blocked the earlier mistakes?

RSI-v8 added the q threshold to RSI-v7. The authors replayed the earlier handover candidates offline, holding the weights, scores, attempt age and time above threshold fixed. All three candidates at passable narrowings and all five at impassable ones still qualified. The lowest q among the eight candidates was 0.993, so the new threshold of 0.50 would have let through even the four handovers the operator judged unsuccessful at impassable narrowings. [Table IIIA](https://arxiv.org/pdf/2612.33033v1#page=8) · [§IV-F](https://arxiv.org/pdf/2612.33033v1#page=9)

Three rejections in software tests fell outside the scored recordings. An RSI-v8 log also showed a rejection at 7.6 seconds, when both versions still barred handover on time alone. Replay establishes eligibility at those instants. It cannot recover the next camera view after a different command or explain the six extra task successes over RSI-v7. [§III-F](https://arxiv.org/pdf/2612.33033v1#page=6)

## Further Analysis

For a controller that can retry and yield control, I would keep the trigger, time available to act and physical response alongside each outcome. That record shows whether to investigate a low score or a rule that ignored a useful one.

**Limitation (authors).** The operator could interrupt the same trials they set up and judged. The study lacked independent masked review or verified resets to identical geometries. [§V-D](https://arxiv.org/pdf/2612.33033v1#page=11)

**Proposed check.** On new phantoms, compare the two rules in randomized order with the same policy, independent passage timestamps and unchanged operator override, then score handover timing separately before and after passage.

### Related Papers

- [How Knowing When to Stop checks whether a completed goal survives a 30-step hold](/paper/p/2612.19947/)
- [How ReSET runs two continuations from the same simulated alarm state](/paper/p/2612.24820/)
- [How Diagnosis-Guided Adaptive Recovery verifies that a repair lets the robot resume](/paper/p/2611.04226/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 내시경이 통과할 수 없는 협착부에서는 충분히 시도한 뒤 조작자에게 제어권을 돌려주면 성공이다. 학습한 점수로 인계해도, 시간이 다 돼서 인계해도 같은 점수를 받는다.
- **기여.** EndoNav-RSI는 로봇이 재시도하거나 제어권을 넘길 때 어떤 조건이 작동했고 실제 끝단은 어떻게 움직였는지 추적한다.
- **Novelty.** 모터 명령과 예측값을 물리적 관측과 시간순으로 맞춘다. 이어서 policy 가중치를 고정하고 이전 예측값에 새 인계 규칙을 적용해 본다.
- **검증.** 모형에서 통과가 불가능한 협착부를 만난 RSI-v8의 성공 사례 여섯 건을 보면, 60번의 후퇴를 유발한 것은 학습한 점수였고 여섯 번의 인계를 유발한 것은 75초 타이머였다.
- **한계.** 두 배치는 평가용 로봇 한 대로 서로 다른 시기에 실물 모형에서 진행했다. 환자 대상 실험은 없었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 통로가 열린 뒤 내시경이 뒤로 물러났다

RSI-v8의 한 실험 영상을 보면 녹화 시작 10.86초에 아직 좁아진 통로의 가장자리가 화면 일부를 가리고 있다. 11.11초에는 시야가 트이면서 관 안쪽이 보인다. 조작자도 내시경 끝이 협착부를 통과했다고 기록했다. 그런데 13.1초에 로봇이 뒤로 물러나고 17.4초에 조작자에게 제어권을 넘긴다. 후퇴가 통과에 도움이 됐을까? 로봇은 멈춰야 할 때를 제대로 알아챘을까? [Fig. 9, §IV-E](https://arxiv.org/pdf/2612.33033v1#page=9)

먼저 무엇을 성공으로 채점했는지 보자. 조작자는 소화관의 형태를 본뜬 실물 모형에 세 가지 조건 중 하나를 준비했다. 어떤 조건인지는 policy에 알려주지 않았다. 정상 통로에서는 지정한 끝점까지 가야 한다. 조작자가 미리 직접 통과해 본 협착부에서는 여러 번 접근하더라도 한 번만 통과하면 성공이다. 통과 불가 조건에서는 충분히 시도한 뒤 인계했는지를 조작자가 판단한다. 조작자가 비상 정지를 누르거나 과제를 마치지 못한 채 기록이 끝나면 실패다. [§§III-A–B](https://arxiv.org/pdf/2612.33033v1#page=4)

저자들이 만든 Decision Attribution Harness(DAH)는 시행 전체의 성패와 그 안에서 개별 판단이 적절했는지를 따로 기록한다. 우선 시행별 녹화 구간 안에 있는 사건을 추린다. 내시경 영상, 끝단 움직임, 모터 명령과 policy 점수를 시각에 맞춰 나란히 놓고, 실행 로그에서 어떤 조건이 동작을 일으켰는지 확인한다. 여기에 조작자의 기록을 대조한다. 예를 들어 비상 정지로 끝났다는 사실만 확인되고 버튼을 누른 시각은 모르면 사건의 시각을 비워 둔다. [Eq. 6](https://arxiv.org/pdf/2612.33033v1#page=6)

### 같은 광경이 두 번째 나타나면 무엇이 달라질까

한 번 물러났다가 다시 접근하면 같은 입구가 보여 영상만으로는 첫 시도와 재시도를 구별하기 어렵다. ResNet-18이 약 200 ms 간격의 영상 네 장을 처리한다. 너비 256인 4층 Transformer는 이 결과와 함께 로봇 상태 12개, 직전 200 ms 구간 여덟 개의 세 축 명령 24개, 이번 시도의 이력을 나타내는 값 11개를 읽는다. 이력에는 직전 후퇴 이후 경과 시간과 굽힘 자세의 변화가 들어간다.

평가용 로봇은 480 × 480 내시경 영상을 기록한다. 세 축 중 하나는 내시경 몸통을 밀어 넣거나 빼고, 나머지 두 축은 서로 직교하는 방향으로 끝단을 굽힌다. Policy는 앞으로 여덟 구간에 쓸 모터 속도 명령과 여러 점수를 함께 예측한다. [Fig. 3](https://arxiv.org/pdf/2612.33033v1#page=4) · [§III-C](https://arxiv.org/pdf/2612.33033v1#page=5)

명령을 실제로 내보내는 소프트웨어인 runtime은 전진을 중단시킬 수 있다. 전진 명령에도 삽입이 정체되거나 끝단이 거의 움직이지 않는 정도로 접촉을 간접 추정한다. 이 값을 contact proxy라 한다. 이 값이 1초 동안 0.60 이상이면 학습한 disengagement score가 0.70 이상일 때 일찍 물러날 수 있다. 고정 규칙도 있다. Contact proxy가 2.8초 동안 0.60 이상이거나, 방향을 거의 바꾸지 않고 3.4초간 계속 밀면 전진을 끊는다.

모터를 27 rpm으로 0.6초간 역회전해 내시경을 빼고, 삽입을 멈춰 끝단을 굽힌다. 바뀐 시야를 보면서 다시 접근한다. 다음 후퇴를 시작하려면 직전 후퇴 시작 시점부터 최소 3초가 지나야 한다. Policy가 직접 역방향 속도를 명령할 수도 있어 저자들은 runtime이 복구 절차를 시작하고 로그에 남긴 경우에만 disengagement로 센다. [§III-D](https://arxiv.org/pdf/2612.33033v1#page=5)

### 제어권은 왜 17.4초에 넘어갔을까

Policy 학습에는 별도의 내시경 로봇을 사람이 원격 조작해 얻은 시연을 썼다. 전체 궤적 1,500개 중 RSI-v7에서는 954개를 학습에, 131개를 검증에 쓰고 다른 세션의 415개를 따로 남겼다. RSI-v8은 이 가중치를 그대로 쓴다. 인계 여부에는 서로 다른 두 예측이 관여한다. [§III-B](https://arxiv.org/pdf/2612.33033v1#page=4)

1. Category head는 시연을 정상 주행, 통과 성공, 통과 실패 중 하나로 분류한다. 여기서 통과 실패에 준 점수가 q다.
2. Event-time head는 앞으로 40초를 5초씩 여덟 구간으로 나눈다. 각 구간에 통과할 확률과 포기할 확률을 배정하고, 그 안에 둘 다 일어나지 않을 경우도 별도로 둔다. 사건별로 여덟 값을 더한 결과가 Ppass와 Pgive다. Runtime은 `pstop = Pgive / (Pgive + Ppass + 0.000001)`로 상대 정지 점수를 구한다. 두 확률이 모두 작아도 통과에 비해 포기가 훨씬 유력하면 점수가 커질 수 있다. 인계 가능 여부를 검사할 때마다 새 점수에 15%, 직전까지 평활한 값 h에 85%의 가중치를 줘서 h를 갱신한다. [§III-D, Eq. 5](https://arxiv.org/pdf/2612.33033v1#page=5)

학습한 점수로 인계하려면 시도 시작 후 최소 17초가 지나고 h가 4초간 0.95를 초과한 상태에서 q도 0.50 이상이어야 한다. 75초가 되면 점수와 무관하게 타이머가 제어권을 돌려줄 수 있다. 후퇴와 방향 전환이 인계 검사보다 우선이어서 인계가 75초를 넘기기도 한다. 같은 검사에서 두 조건이 모두 성립하면 학습한 점수에 따른 인계로 기록한다. 인계를 시작하면 일단 짧게 물러났다가 모든 자율 제어 명령을 0으로 만든다. [§III-D](https://arxiv.org/pdf/2612.33033v1#page=6)

{% assign crossing = page.figures[1] %}
{% include paper-figure.html figure=crossing lang="ko" %}

Figure 9의 영상으로 돌아가 보자. 10.86초와 11.11초 사이에 전자기 추적 장치로 측정한 끝단 변위는 14.8 mm였고 contact proxy는 0.103에서 0.037로 떨어졌다. 끝단이 움직인 것은 분명하지만 추적 기록만으로 협착부의 경계면을 기준으로 어느 쪽에 있었는지는 알 수 없다. 조작자는 통과한 시각을 남기지 않았고 외부 영상도 이 시행과 동기화할 수 없었다. 그래서 저자들은 시야가 바뀐 구간을 통과 시점으로 추정했다. 이 추정에 따르면 학습 점수로 후퇴를 시작한 13.1초에는 이미 통과한 뒤였다.

시도 시간은 자율 제어를 켜는 순간부터 재며 복구 중에도 계속 흐른다. 녹화 17.4초에 시도 시간이 17초에 도달했을 때 h는 이미 4초 이상 기준을 웃돌았다. 두 점수가 h = 0.990, q = 0.645로 각각의 기준을 충족해 runtime이 제어권을 넘겼다. 조작자가 통과를 확인했으므로 이 시행은 성공이다. 저자들은 인계 시점이 적절했는지에 대해서는 **판단을 유보했다**. 두 예측 모두 끝단이 이미 협착부를 지났는지는 직접 알려주지 않는다. [Fig. 9, Table IV](https://arxiv.org/pdf/2612.33033v1#page=9) · [§V-C](https://arxiv.org/pdf/2612.33033v1#page=11)

## 평가 결과

### 학습한 점수로 판단할 기회가 있었나

저자들은 실물 모형에서 252회를 채점했다. 이 중 개별 판단을 추적할 수 있는 동기화 기록은 RSI-v7, RSI-v8, IL-v8에서 각각 21회씩 63회였다. 두 개발 경로의 출발점은 RSI-v3다. 피드백을 반영하는 쪽에서는 사람이 감독하는 가운데 OpenAI Codex가 한 배치의 성공과 실패, 조작자 개입과 의견, 실행 로그를 검토했다. 다음 배치 전에 학습 방식과 실행 규칙 양쪽에 수정안을 낼 수 있었다. 반면 imitation learning(IL) 쪽은 RSI-v3의 runtime을 유지하고 성공한 시행만 모아 policy를 fine-tuning했다. 조작자가 적절하다고 평가한 인계도 성공에 포함했다. IL-v8에 사용한 성공 사례는 48건이다. [Fig. 2](https://arxiv.org/pdf/2612.33033v1#page=3) · [§§III-G, IV-A](https://arxiv.org/pdf/2612.33033v1#page=6)

| 실물 모형 | 정상 통로 | 통과 가능 | 통과 불가 | 전체 성공 | 비상 정지 |
| --- | ---: | ---: | ---: | ---: | ---: |
| IL-v8 | 7/7 | 1/7 | 0/7 | 8/21 | 12/21 |
| RSI-v7 | 7/7 | 5/7 | 1/7 | 13/21 | 3/21 |
| RSI-v8 | 6/7 | 7/7 | 6/7 | 19/21 | 0/21 |

최종 두 배치의 success rate는 RSI-v8이 90.5%, IL-v8이 38.1%로 52.4%p 차이다. 95% Wilson 신뢰구간은 각각 71.1–97.3%, 20.8–59.1%로 각 배치 안의 불확실성을 나타낸다. 두 배치는 서로 다른 시기에 진행했고, 같은 장면을 짝지어 시험하거나 무작위로 배정하지 않았다. 이 차이에서 코딩 에이전트, policy, runtime 각각의 효과를 분리할 수 없다. [Table II, Fig. 6](https://arxiv.org/pdf/2612.33033v1#page=7) · [§IV-C](https://arxiv.org/pdf/2612.33033v1#page=8)

통과 불가 조건에서 학습한 점수로 적절하게 인계한 비율은 두 최종 제어기 모두 0/7이다. IL-v8에서는 일곱 번 모두 첫 인계 가능 시점 전에 조작자가 비상 정지를 눌렀다. 시도 시간이 녹화 중 처음 0으로 초기화된 뒤 길어야 10초 만에 멈췄다. RSI-v8은 일곱 번 모두 17초에 도달했다. 이 중 한 번은 세 차례 물러난 뒤 시도 시간 18.4초에 인계 없이 녹화가 끝났다. 조작자는 로봇이 벽을 계속 밀었다고 보고했다. [Table I](https://arxiv.org/pdf/2612.33033v1#page=7) · [Table IIIB](https://arxiv.org/pdf/2612.33033v1#page=8) · [§IV-E](https://arxiv.org/pdf/2612.33033v1#page=9)

{% assign trajectories = page.figures[2] %}
{% include paper-figure.html figure=trajectories lang="ko" %}

Figure 11b의 다른 통과 가능 사례에서는 로봇이 12.6초에 후퇴하고 각도를 바꾼 뒤 다음 접근에서 협착부를 통과했다. Figure 11c의 통과 불가 사례에서는 여덟 차례 물러났다. 녹화 75.5초, 시도 시간으로 75.1초에 타이머가 작동했다. 75.8초 프레임의 역방향 명령은 제어권을 돌려주는 절차에 속한다.

조작자가 적절하다고 평가한 시간 초과 인계 여섯 건에서 학습 점수가 유발한 후퇴 횟수는 각각 8, 10, 8, 10, 12, 12회다. 60회는 여섯 시행 안에서 반복된 사건의 합이다. 정작 인계할 때의 h는 가장 높아도 0.391이었고 q의 최댓값도 0.018이었다. q를 검사하는 규칙을 빼더라도 여섯 번 모두 h가 0.95에 미치지 못하므로 학습한 점수로 인계할 수 없었다. [Fig. 11, Table V](https://arxiv.org/pdf/2612.33033v1#page=10)

### 새 규칙이 예전의 잘못된 인계를 막았을까

RSI-v8은 RSI-v7의 인계 조건에 q의 하한을 추가했다. 이전 배치의 각 인계 후보에서 가중치, 점수, 시도 시간, 기준을 초과한 시간을 고정하고 새 규칙을 오프라인으로 적용했다. 통과 가능 조건 세 건과 통과 불가 조건 다섯 건 모두 새 규칙을 통과했다. 여덟 후보의 q가 가장 낮아도 0.993이어서 하한을 0.50으로 두면 통과 불가 조건에서 조작자가 실패로 채점한 네 번의 인계도 그대로 허용된다. [Table IIIA](https://arxiv.org/pdf/2612.33033v1#page=8) · [§IV-F](https://arxiv.org/pdf/2612.33033v1#page=9)

소프트웨어 시험에서 새 규칙이 기각한 세 건은 채점에 쓰인 RSI-v7 녹화 구간 밖에 있었다. RSI-v8의 로그에도 시도 시간 7.6초에 기각한 기록이 있다. 하지만 이때는 17초 조건 하나만으로도 양쪽 모두 인계할 수 없다. 재생으로 알 수 있는 범위는 해당 시점에 규칙이 인계를 허용했는지까지다. 다른 명령을 내보낸 뒤 카메라에 무엇이 보였을지, RSI-v7보다 여섯 번 더 성공한 이유가 무엇인지는 이 비교로 설명할 수 없다. [§III-F](https://arxiv.org/pdf/2612.33033v1#page=6)

## 추가 분석

재시도와 인계가 모두 가능한 제어기를 평가할 때 필자라면 과제 성패 옆에 동작을 유발한 조건, 판단할 수 있었던 시간, 실제 움직임을 함께 남기겠다. 그러면 점수가 계속 낮았는지, 유용한 예측이 나왔는데 실행 규칙이 막았는지에 따라 다음에 점검할 부분을 고를 수 있다.

**한계(저자).** 조건을 정하고 통과 여부를 판단하는 조작자가 개입도 할 수 있었다. 독립적인 눈가림 평가가 없었고 매번 동일한 형상으로 모형을 복원했는지도 확인되지 않았다. [§V-D](https://arxiv.org/pdf/2612.33033v1#page=11)

**확인 제안.** 새 모형에서 policy와 조작자의 비상 정지 권한을 유지하고 두 인계 규칙의 시험 순서를 무작위로 정한 뒤, 독립적으로 기록한 통과 시각을 기준으로 통과 전후의 인계가 각각 적절했는지 평가해 볼 수 있다.

### 관련 논문

- [Knowing When to Stop이 정지 후 30 step 동안 달성한 목표가 유지되는지 검사하는 방법](/paper/p/2612.19947/)
- [ReSET이 시뮬레이션에서 같은 경보 시점부터 개입 여부에 따라 두 경로를 실행하는 방법](/paper/p/2612.24820/)
- [Diagnosis-Guided Adaptive Recovery가 복구 후 원래 작업을 재개할 수 있는지 검증하는 방법](/paper/p/2611.04226/)
