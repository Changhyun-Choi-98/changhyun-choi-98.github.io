---
layout: paper-brief
nav_exclude: true
section: paper
title: "EndoRSI: Physical-Evidence-Driven Recursive Improvement of Endoscopic Robot Policies"
description: "All 16 EndoRSI gate trials ended in emergency stops. See how the next policies used failures and why a 4/21 to 7/21 gain with fixed weights matters."
paper_id: arxiv:2610.13376
permalink: /paper/p/2610.13376/
comment_id: paper-2610.13376
date: 2026-12-24
published_on: 2026-10-09
language: en
comments: true
authors: ["Chi Kit Ng", "Yidong Zhang", "Tianchun Wu", "Siu Hing Lui", "Hanlin Zhao", "Jinsong Lin", "Huxin Gao", "Hongliang Ren"]
affiliations: ["Department of Electronic Engineering, The Chinese University of Hong Kong", "Department of Computer Science and Engineering, The Chinese University of Hong Kong"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2610.13376v2
aliases: ["EndoRSI", "EndoForge", "A coding agent for iterative policy development in robotic endoscopy"]
resource_links:
  - label: "PDF · v2, 23 Dec 2026"
    url: https://arxiv.org/pdf/2610.13376v2
summary: "An endoscope kept commanding forward motion even as it tried to turn. After 16 emergency stops, the team abandoned that rule and a coding agent used later failures to teach a new policy when to pause."
summary_ko: "내시경을 크게 구부리라는 명령이 나와도 전진 명령은 계속됐다. 비상 정지가 16번 이어지자 연구진은 이 규칙을 폐기했고, coding agent는 이후의 실패 기록으로 새 policy에 언제 전진을 멈출지 가르쳤다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.agentic-robotics, contribution.method, contribution.system, contribution.empirical-analysis, artifact.policy, artifact.training-recipe, goal.success-improvement, goal.generalization]
featured_tags: [topic.agentic-robotics, family.vla, mechanism.flow-matching, task.insertion, metric.real-robot-success-rate]
conditions:
  - label: "EndoForge · Qwen3.7-Max coding agent between human-authorized experiments"
    source: "Figs. 1–2, pp. 2, 4 and Methods, p. 13"
    tags: [methodrole.proposed-method, modelname.qwen, family.llm, agent.code-generation, probe.error-analysis, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.success-label, dataunit.trajectory]
  - label: "ER1 tracking in ex-vivo stomach tissue and ER2 colon phantom navigation · 100 episodes per task"
    source: "Fig. 3a, p. 5 and Methods, pp. 13–14"
    tags: [resourcerole.training-source, datasource.real-world-data, dataunit.episode, dataunit.frame, annotation.action-label, split.episode-split, traincoverage.multi-task-training, traincoverage.multi-embodiment-training]
    sensors:
      - [cameraview.egocentric, origin.measured, use.policy-input, stage.data-collection]
  - label: "Offline source skills · CNN behavior cloning, ACT, Diffusion Policy and VLA references"
    source: "Results, p. 3, Fig. 3b, p. 5 and Methods, p. 13"
    tags: [methodrole.baseline, backbone.cnn, learning.behavior-cloning, modelname.act, modelname.diffusion-policy, family.vla, protocol.offline-evaluation, exposure.held-out, evalcoverage.multi-task-evaluation, datasource.real-world-data, metric.rmse]
  - label: "Offline source skills · v1 bin and residual versus v2 continuous eight-step prediction with causal temporal ensembling"
    source: "Results, p. 3, Fig. 3c, p. 5 and Methods, p. 13"
    tags: [methodrole.proposed-method, learning.imitation-learning, mechanism.regression, objective.action-regression, execution.action-chunking, execution.temporal-ensembling, protocol.offline-evaluation, protocol.open-loop-prediction, statistics.confidence-interval, evalcoverage.multi-task-evaluation, exposure.held-out]
    sensors:
      - [cameraview.egocentric, origin.measured, use.policy-input, stage.offline-assessment]
  - label: "ZS-A steering and advancement gate · physical ER2 silicone phantom · 16 emergency stops"
    source: "Results, p. 6, Fig. 4, p. 7 and Table 1, p. 9"
    tags: [methodrole.proposed-method, role.controller, task.insertion, evalenv.real-robot, exposure.zero-shot, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, probe.error-analysis, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Gen1 · Qwen3-VL-4B and an eight-step flow head trained with source skills, alignment, advancement and stop proxies"
    source: "Fig. 5a–b, p. 8 and Methods, pp. 13–14"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vla, lineage.vlm, adapt.module-addition, system.end-to-end-policy, system.reactive-policy, mechanism.flow-matching, execution.action-chunking, learning.imitation-learning, modality.language, task.insertion, transfer.cross-task-transfer, annotation.action-label, annotation.pseudo-label]
  - label: "Gen1 to Gen4 · ER2 physical phantom · action head updates from successes, then corrected failures"
    source: "Fig. 5c–e, p. 8, Table 1, p. 9 and Methods, p. 14"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vla, lineage.vlm, adapt.frozen-backbone, adapt.head-only-tuning, mechanism.flow-matching, task.insertion, role.controller, system.end-to-end-policy, system.reactive-policy, modality.language, learning.behavior-cloning, trainstage.fine-tuning, collectionmethod.policy-rollouts, annotation.success-label, annotation.action-label, evalenv.real-robot, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.manual-rating, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "ER2 physical phantom · separate Success-only line trained on its own positive trajectories"
    source: "Table 1, p. 9 and Methods, p. 14"
    tags: [methodrole.baseline, learning.behavior-cloning, task.insertion, collectionmethod.policy-rollouts, evalenv.real-robot, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "ER2 physical phantom · CNN behavior cloning, ACT, Diffusion Policy and image-based visual servoing"
    source: "Table 1, p. 9 and Methods, pp. 14–15"
    tags: [methodrole.baseline, backbone.cnn, modelname.act, modelname.diffusion-policy, task.insertion, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Frozen Gen4 · physical ER2 with reduced illumination or a smaller opening next to a distractor"
    source: "Fig. 6a, p. 10 and Methods, pp. 14–15"
    tags: [methodrole.proposed-method, family.vla, task.insertion, evalenv.real-robot, robust.visual-shift, ablation.frozen-policy, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Frozen Gen4 · transfer to the 3.9 mm ER3 endoscope on the physical phantom"
    source: "Fig. 6a, p. 10 and Methods, pp. 14–15"
    tags: [methodrole.proposed-method, family.vla, task.insertion, evalenv.real-robot, transfer.cross-embodiment-transfer, unseen.unseen-robot, ablation.frozen-policy, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Frozen Gen4 · physical ER2 on six ex-vivo porcine tracheae · blocked and interleaved cohorts"
    source: "Fig. 6b–c, p. 10, Results, p. 11 and Methods, p. 15"
    tags: [methodrole.proposed-method, family.vla, task.insertion, evalenv.real-robot, ablation.frozen-policy, protocol.closed-loop-rollout, protocol.manual-rating, execution.closed-loop, metric.success-rate, statistics.confidence-interval, exposure.held-out]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "ER2 ex-vivo controls · Gen1, image-based visual servoing and final Success-only"
    source: "Fig. 6b, p. 10 and Methods, p. 15"
    tags: [methodrole.baseline, task.insertion, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, execution.closed-loop, metric.success-rate, statistics.confidence-interval]
  - label: "Ex-vivo replication · same Success-only checkpoint and instruction with two execution profiles"
    source: "Fig. 6b, p. 10, Results, p. 11 and Methods, pp. 14–15"
    tags: [methodrole.ablation, task.insertion, evalenv.real-robot, protocol.closed-loop-rollout, ablation.frozen-policy, probe.controlled-ablation, metric.success-rate, statistics.confidence-interval]
  - label: "Ex-vivo replication · one experienced and one novice teleoperator"
    source: "Results, p. 11 and Methods, p. 15"
    tags: [methodrole.baseline, task.insertion, evalenv.real-robot, collectionmethod.teleoperation, protocol.manual-rating, metric.success-rate]
figures:
  - image: /paper/p/2610.13376/images/endoforge.png
    alt:
      en: "Two source tasks feed a coding agent. A separate runtime controls the endoscope and the operator records trial outcomes."
      ko: "두 과제의 자료를 분석하는 coding agent와 내시경을 제어하는 별도 runtime, 실행 결과를 기록하는 조작자."
    caption:
      en: "Follow the bottom arrow from the operator’s observations back to the coding agent. The agent can change the next experiment only after the current attempt ends."
      ko: "아래 화살표를 따라가면 조작자가 관찰한 내용이 coding agent에게 돌아간다. 진행 중인 시행이 끝나야 agent가 다음 실험을 바꿀 수 있다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2610.13376v2#page=2
  - image: /paper/p/2610.13376/images/forward-gate.png
    alt:
      en: "ZS-A, B and C above the first forward-command times in 16 ZS-A trials and one trace of forward and bending commands."
      ko: "후보 ZS-A·B·C, ZS-A 16회에서 큰 전진 명령이 처음 나온 시각, 한 시행의 전진과 굽힘 명령 기록."
    caption:
      en: "Read the two bottom plots against the same time axis. The pink bending command rises near three seconds while the black forward command stays high until the orange stop marker."
      ko: "아래 그래프 두 개의 시간축을 맞춰 보자. 약 3초에 분홍색 굽힘 명령이 커져도 검은색 전진 명령은 주황색 비상 정지 표시까지 그대로다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2610.13376v2#page=7
  - image: /paper/p/2610.13376/images/avoidance-targets.png
    alt:
      en: "Flow action head, composition of the initial training data, four development batches and the rule for modifying failed actions."
      ko: "Flow action head와 초기 학습 자료의 구성, 네 세대의 개발 과정, 실패한 action을 고쳐 학습에 쓰는 규칙."
    caption:
      en: "Panel c marks the first use of failed trials after Gen2. In panel d, follow the forward arrow from the recorded action to zero. Both steering targets keep their recorded values."
      ko: "c에서 Gen2 평가가 끝난 뒤 처음으로 실패 기록을 학습에 쓴다. d의 전진 화살표를 따라가면 전진 목표만 0이 되고 두 조향 목표는 기록한 값을 유지한다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2610.13376v2#page=8
  - image: /paper/p/2610.13376/images/transfer.png
    alt:
      en: "Frozen Gen4 tested under three shifts and compared with autonomous controls on two groups of porcine tracheae."
      ko: "Gen4를 고정한 뒤 세 조건에서 평가한 결과와 돼지 기관 표본 두 집단에서 다른 자율 제어 방식과 비교한 결과."
    caption:
      en: "In the lower half of panel b, compare the two Success-only rows specimen by specimen. All three extra successes under the Gen4 settings came on specimen 6."
      ko: "b의 아래쪽에서 Success-only 두 행을 표본별로 비교하면 Gen4 설정으로 바꾼 뒤 늘어난 성공 3회가 모두 표본 6에서 나왔다."
    locator: "Fig. 6 · PDF p. 10"
    source: https://arxiv.org/pdf/2610.13376v2#page=10
---

## At a Glance

- **Problem.** An endoscope can learn to turn toward a target and advance along a passage. When should it stop pushing if the opening slips out of alignment?
- **Contribution.** In EndoForge, a coding agent revises the policy between physical experiments. A human authorizes each deployment and can stop the robot.
- **Novelty.** Selected moments in a failed attempt become training examples with zero forward motion and the original steering commands.
- **Evidence.** On a silicone model, the first rule required 16 emergency stops in 16 attempts. A new policy succeeded twice in 21 attempts in its first generation and 17 times in 21 in its fourth.
- **Limitation.** The instructions and execution settings changed during development. The experiment leaves the size of the benefit from failed examples open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The bend changes, but the endoscope keeps advancing

About three seconds into the recording in Figure 4b, a pink line jumps. The controller is asking the tip to bend more sharply. Just above it, the black line stays flat. The endoscope still has the same command to advance. That command lasts until the operator hits the emergency stop. Why did a system designed to align first and advance second keep doing both? [Fig. 4b](https://arxiv.org/pdf/2610.13376v2#page=7)

The arXiv API and the PDF metadata list this paper under **EndoRSI**. The [first page of v2, dated 23 December 2026](https://arxiv.org/pdf/2610.13376v2#page=1), reads *A coding agent for iterative policy development in robotic endoscopy*. The authors call the framework **EndoForge**.

The researchers supplied the idea of aligning before advancing. A coding agent running Qwen3.7-Max could inspect two sets of recordings. A 9.9 mm Olympus GIF-Q260J endoscope had tracked a target inside a discarded pig stomach. A 6 mm Ailishi S50, called ER2, had navigated a model colon. Neither dataset showed the new task of passing through a small circular opening. Each contained 100 episodes, split into 80 for training, 10 for validation and 10 for testing. Entire episodes stayed together. [Results](https://arxiv.org/pdf/2610.13376v2#page=3) · [Methods](https://arxiv.org/pdf/2610.13376v2#page=14)

Both systems expressed a command as three motor values. The first, m1, controls insertion. The other two, m3 and m4, bend the tip. Each task kept its own normalization because the motors used different scales. Given three stacked images, the agent’s first model picked a discrete range for each value and predicted a correction within that range. Validation error rose on both tasks. The agent suspected that picking the most probable range could still give a poor numerical estimate. [Fig. 3](https://arxiv.org/pdf/2610.13376v2#page=5)

Its replacement read the current image and the change from an earlier image, then predicted eight continuous commands. Each new prediction overlapped previous ones. Combining estimates already available for the same instant is called **temporal ensembling**. On validation, mean absolute error fell from the convolutional baseline’s 2.619 to 2.426 motor units for tracking and from 19.463 to 18.791 for navigation. On held-out episodes, the 95% confidence intervals for the change in error included zero on both tasks when each episode counted equally. Copying the previous ground-truth command scored even better without looking at the image. A robot acting on its own would have no demonstrator feeding it that answer. [Offline comparisons](https://arxiv.org/pdf/2610.13376v2#page=3)

### What triggers the forward command?

The target’s position in the image helped predict which way to bend. In navigation recordings, forward motion clustered where bending was small. The agent joined these observations in a rule called ZS-A. The tracking policy steered. Four consecutive predictions of little bending triggered a forward command of 16.7 motor units. On recorded images the gate opened more often when alignment error was low. [Composition test](https://arxiv.org/pdf/2610.13376v2#page=6)

Replay supplied the next recorded frame regardless of the command. In the physical test the command itself changed the next view. Once the gate opened, the controller lacked a response that would stop advancement on contact. Across the 16 attempts, the median time to the first forward command above 10 motor units was 0.15 seconds. The authors halted testing after 16 consecutive emergency stops. The trace shows what happened to the commands. It gives no measurement of contact force. [Fig. 4](https://arxiv.org/pdf/2610.13376v2#page=7)

{% assign gate = page.figures[1] %}
{% include paper-figure.html figure=gate lang="en" %}

The team had specified three candidates before seeing any insertion results. They left ZS-B, a router between two policies, untested because it also lacked an independently learned stop response. They chose to develop ZS-C, a vision-language-action policy that could predict steering and advancement together. ZS-A’s failure changed which design the team pursued. Failed trajectories first supplied training targets for Gen3. [Design decision](https://arxiv.org/pdf/2610.13376v2#page=6)

### From the camera to the next training target

1. **Prepare Gen1.** A flow-matching action head takes features from a pretrained Qwen3-VL-4B model and predicts a chunk of eight three-value commands. Original skills supply 70% of the training mixture. Pairing alignment examples with low-bending advancement supplies 20%. The remaining 10% approximate when to stop, using moments such as the onset of a stop in navigation. [Fig. 5a–b](https://arxiv.org/pdf/2610.13376v2#page=8)
2. **Run one fixed candidate.** An operator approves the policy and execution settings. The policy reads an instruction and a 400 × 400 RGB stream from the endoscope. Inference runs asynchronously as new views arrive. A separate 20 Hz process takes the latest valid chunk, limits command magnitude and caps how fast the forward command can rise. It commands zero if the plan is missing or the watchdog expires. The authors give no fixed inference rate. The coding agent has no live camera or motor access. [Fig. 2](https://arxiv.org/pdf/2610.13376v2#page=4) · [Runtime](https://arxiv.org/pdf/2610.13376v2#page=14)
3. **Return the record.** The operator labels the outcome. Images and executed actions go back to the agent. Gen2 learned from the two successful Gen1 trajectories alone. The team also changed the instruction to request cautious advancement and revised action scaling and smoothing. [Methods](https://arxiv.org/pdf/2610.13376v2#page=13) · [Fig. 5c](https://arxiv.org/pdf/2610.13376v2#page=8)
4. **Edit one coordinate.** Gen2 produced eight successes and 13 failures. Successes supplied actions to imitate. For eligible failures, the agent selected the end of the trajectory and any earlier moments when the robot advanced while demanding a large bend. It replaced the forward target with zero and kept both recorded steering targets. The next policy could learn to pause insertion while still turning. The update trained only the action head, keeping the vision-language backbone and action normalization fixed. Gen4 used the same rule on the next batch. [Targets for Gen3 and Gen4](https://arxiv.org/pdf/2610.13376v2#page=14)

The paper leaves the terminal window and bending threshold unspecified. Training required a usable frame and corresponding action. Every failed trial still counted in evaluation. A different way to exploit a partially correct attempt is [CALM’s contrast between successful and failed card insertions](/paper/p/2612.30370/), where the sampler compares predictions under two outcomes and the training records keep their original actions.

{% assign targets = page.figures[2] %}
{% include paper-figure.html figure=targets lang="en" %}

## Evidence

### What improved before failed actions entered training?

In the authors’ benchtop task, ER2 started 5 cm from a 10 mm opening in white silicone. A random sideways offset kept the opening visible and off center. The operator reset the apparatus between attempts and supplied no steering. The tip had to cross the opening’s plane before termination without an emergency stop. Stopping short and triggering an emergency stop both scored zero. The default 180-second timeout cut motor output and left the outcome to the operator. [Protocol](https://arxiv.org/pdf/2610.13376v2#page=14)

| Physical ER2, endoscopic RGB | Successes | Emergency stops |
| --- | ---: | ---: |
| ZS-A gate | 0/16 | 16 |
| CNN behavior cloning | 0/21 | 0 |
| Action Chunking with Transformers (ACT) | 1/21 | 1 |
| Diffusion Policy | 2/21 | 0 |
| Image-based visual servoing (IBVS) | 3/21 | 0 |
| Final Success-only policy | 3/21 | 0 |
| Gen1 | 2/21 | 5 |
| Gen2 | 8/21 | 0 |
| Gen3 | 14/21 | 0 |
| Gen4 | 17/21 | 0 |

The first six extra successes and the drop from five emergency stops to zero came **before** failed actions supplied training targets. The first update to use failures took success from 8/21 to 14/21, a further 28.6 percentage points. Gen2 through Gen4 shared execution settings, but the instruction changed again to request continuous visual steering and then recovery. The separate Success-only policy trained on its own successes. Its final 14.3% and Gen4’s 81.0% differ by 66.7 percentage points across distinct training histories. Gen4’s Wilson 95% interval spans 60.0–92.3%. [Table 1](https://arxiv.org/pdf/2610.13376v2#page=9)

### How much can the runtime change with weights fixed?

With Gen4 frozen, switching off the endoscope light yielded 13/21 successes. A 7 mm opening beside a protrusion also yielded 13/21. Switching to a 3.9 mm instrument yielded 15/21. The 17/21 reference reuses the development batch. [Fig. 6a](https://arxiv.org/pdf/2610.13376v2#page=10)

The researchers then tested ER2 on six discarded pig tracheae. Success required reaching a designated passage at the opposite end. Each condition ran seven times per specimen. On the first three specimens the team tested each condition in a block. Gen4 completed 21/21 attempts and Success-only completed 11/21. The researchers interleaved conditions on three new specimens and gave all learned policies a common instruction. [Protocol](https://arxiv.org/pdf/2610.13376v2#page=15)

{% assign transfer = page.figures[3] %}
{% include paper-figure.html figure=transfer lang="en" %}

Both Success-only conditions used the same checkpoint and instruction. Changing the scaling, gains and smoothing to Gen4’s settings raised the total from 4/21 to 7/21. Specimens 4 and 5 stayed at 2/7 each. Specimen 6 went from 0/7 to 3/7. Gen4 reached 6/7, 5/7 and 5/7, or 16/21. Matching the runtime left a nine-success gap, but the policies had learned from different trajectories. [Fig. 6b](https://arxiv.org/pdf/2610.13376v2#page=10) · [Replication](https://arxiv.org/pdf/2610.13376v2#page=11)

In this replication, IBVS scored 2/21 and Gen1 scored 5/21. One experienced and one novice teleoperator each completed 21/21. Each cohort had three independent specimens, with repeated attempts on each. These experiments offer no patient outcomes or estimate of clinical effectiveness. [Discussion](https://arxiv.org/pdf/2610.13376v2#page=12)

## Further Analysis

For a robot that pushes while steering, I would keep the original command beside its corrected target so a reviewer can see exactly what each failure taught.

**Limitation (authors).** The changes between generations prevent a causal estimate of the benefit of failure supervision. [Discussion](https://arxiv.org/pdf/2610.13376v2#page=12)

**Proposed check.** Start two updates from Gen2 with the same successes, instruction, execution settings and training budget, adding corrected failures to just one. Interleave fresh phantom trials and compare passage rates and the frequency of advancing during large bends.

### Related Papers

- [How EndoNav-RSI distinguishes a learned retreat from a handover triggered by a timer](/paper/p/2612.33033/)
- [How an ultrasound coding agent selects the next probe position while a local controller maintains contact](/paper/p/2612.37225/)
- [Why the embodied RSI survey separates a better insertion policy from a better way to design the next experiment](/paper/p/2612.06775/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 내시경이 목표를 향해 방향을 틀고 통로를 따라 전진하는 법을 익혀도, 입구를 빗나갈 때 언제 전진을 멈춰야 하는지는 알기 어렵다.
- **기여.** EndoForge에서는 실물 실험이 끝날 때마다 coding agent가 다음 policy를 수정한다. 사람이 각 실험을 승인하고 필요하면 로봇을 정지시킨다.
- **Novelty.** 실패한 시행의 일부 구간에서 전진 목표만 0으로 바꾸고 조향 명령은 보존해 학습에 쓴다.
- **검증.** 실리콘 모형에서 처음 시험한 규칙은 16회 모두 비상 정지로 끝났다. 새 policy의 삽입 성공 횟수는 1세대 21회 중 2회에서 4세대 21회 중 17회로 늘었다.
- **한계.** 개발 과정에서 지시문과 실행 설정도 바뀌었다. 실패 사례를 학습에 넣은 효과가 얼마나 되는지는 따로 측정하지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 방향을 크게 트는데도 전진 명령은 그대로다

그림 4b의 한 시행에서 시작 후 약 3초가 지나면 분홍색 선이 가파르게 올라간다. 내시경 끝을 더 크게 구부리라는 명령이다. 바로 위쪽의 검은 선은 수평이다. 전진 명령은 조작자가 비상 정지 버튼을 누를 때까지 같은 크기로 유지된다. 먼저 입구를 향해 방향을 맞추고 나서 전진하도록 설계했는데, 왜 내시경은 방향을 고치면서도 계속 앞으로 나아가려 했을까? [그림 4b](https://arxiv.org/pdf/2610.13376v2#page=7)

arXiv API와 PDF 메타데이터의 논문 제목은 **EndoRSI**로 시작한다. [2026년 12월 23일자 v2의 첫 페이지](https://arxiv.org/pdf/2610.13376v2#page=1)에 인쇄된 제목은 *A coding agent for iterative policy development in robotic endoscopy*다. 저자들은 본문에서 이 시스템을 **EndoForge**라고 부른다.

방향을 맞춘 뒤 전진하자는 가설을 제시한 쪽은 연구진이다. 이 가설을 검토할 때 Qwen3.7-Max 기반 coding agent가 볼 수 있는 기록은 두 종류였다. 지름 9.9 mm의 Olympus GIF-Q260J로 돼지에서 적출한 위 안의 목표를 추적한 기록과 지름 6 mm의 Ailishi S50으로 대장 모형을 통과한 기록이다. 논문에서는 후자의 장치를 ER2라고 부른다. 어느 쪽에도 이번 실험처럼 내시경을 작은 원형 구멍에 삽입하는 동작은 없었다. 과제별 100개 episode를 학습용 80개, 검증용 10개, 테스트용 10개로 나누고 한 episode의 모든 프레임을 같은 집합에 두었다. [기존 과제](https://arxiv.org/pdf/2610.13376v2#page=3) · [장비](https://arxiv.org/pdf/2610.13376v2#page=14)

두 장치 모두 모터 명령을 세 값으로 표현한다. m1은 내시경을 밀어 넣는 동작을, m3와 m4는 내시경 끝을 구부리는 동작을 담당한다. 장치마다 모터 값의 크기가 달라 과제별로 정규화 기준을 따로 저장했다. 처음에 agent는 영상 세 장을 쌓아 각 명령이 어느 구간에 속하는지 고른 뒤 구간 안에서 연속값으로 보정하는 방식을 시도했다. 두 과제에서 모두 검증 오차가 커졌다. Agent는 확률이 가장 높은 구간을 고르더라도 실제 명령과 수치상 차이가 클 수 있다고 봤다. [그림 3](https://arxiv.org/pdf/2610.13376v2#page=5)

새 모델은 현재 영상과 두 시점의 영상 간 차이를 입력받아 앞으로 여덟 시점의 명령을 연속값으로 바로 예측했다. 다음 영상이 들어오면 새 예측이 이전 예측과 시간상 겹친다. 같은 시점에 대해 그때까지 나온 예측들을 모아 명령 하나를 정하는 방식이 **temporal ensembling**이다. 검증용 episode에서 CNN과 비교한 모터 명령의 평균 절대 오차는 목표 추적이 2.619에서 2.426으로, 모형 주행이 19.463에서 18.791로 줄었다. 테스트용 episode에 같은 가중치를 주고 오차 차이를 구하면 두 과제 모두 95% 신뢰구간에 0이 들어간다. 그런데 영상을 보지 않고 바로 직전 시점의 정답 명령을 복사하면 오차가 더 작았다. 실제 자율 제어에서는 매번 정답을 알려 줄 시연자가 없다. [Offline 평가](https://arxiv.org/pdf/2610.13376v2#page=3)

### 무엇이 전진 명령을 내리게 하나

목표 추적 기록에서는 화면 속 목표 위치로 어느 쪽으로 구부려야 할지 예측할 수 있었다. 모형 주행 기록에서는 굽힘이 작은 구간에 전진 동작이 몰렸다. Agent는 이 두 관찰을 ZS-A라는 규칙으로 연결했다. 목표 추적 policy에 조향을 맡기고 굽힘 예측값이 네 번 연속 작게 나오면 전진을 허용하는 gate를 열어 전진 명령을 보냈다. 명령의 크기는 모터 단위로 16.7이다. 녹화한 영상에 이 규칙을 적용했을 때도 방향이 더 잘 맞은 프레임에서 gate가 더 자주 열렸다. [규칙의 근거](https://arxiv.org/pdf/2610.13376v2#page=6)

녹화 영상을 재생할 때는 어떤 명령을 내리든 다음 프레임이 정해져 있다. 실물에서는 방금 내린 명령이 다음에 카메라로 보게 될 장면을 바꾼다. 일단 gate가 열리면 접촉에 반응해 전진을 중단할 수단이 없었다. 16회에 걸쳐 전진 명령이 처음으로 모터 값 10을 넘기까지 걸린 시간의 중앙값은 0.15초였다. 16회 연속 비상 정지가 필요해지자 연구진이 실험을 중단했다. 그래프에서 읽을 수 있는 값은 모터에 보낸 명령이다. 접촉력 측정값은 제시되지 않았다. [그림 4](https://arxiv.org/pdf/2610.13376v2#page=7)

{% assign gate = page.figures[1] %}
{% include paper-figure.html figure=gate lang="ko" %}

연구진은 삽입 결과를 하나도 보기 전에 세 후보를 정해 두었다. 두 policy 중 하나를 고르는 ZS-B 역시 독립적으로 정지 동작을 학습하지 않았기 때문에 실물 시험에서 제외했다. 대신 조향과 전진을 함께 예측할 수 있는 vision-language-action policy인 ZS-C를 발전시켰다. ZS-A의 실패로 다음에 시험할 설계가 달라졌다. 실패한 동작에서 학습 목표를 만들기 시작한 건 Gen3를 학습시킬 때다. [후보 선택](https://arxiv.org/pdf/2610.13376v2#page=6)

### 카메라 영상이 다음 세대의 학습 자료가 되기까지

1. **Gen1을 준비한다.** 사전 학습한 Qwen3-VL-4B의 특징을 flow matching 방식의 action head에 넣으면 세 값으로 구성된 명령이 여덟 시점 분량의 action chunk로 나온다. 학습 자료의 70%는 기존 두 과제의 동작을 유지하는 데 썼다. 방향을 맞추는 사례와 작게 구부리면서 전진하는 사례를 조합한 자료가 20%다. 나머지 10%는 주행 중 멈추기 시작한 순간처럼 정지해야 할 상황을 간접적으로 보여 주는 예다. [그림 5a–b](https://arxiv.org/pdf/2610.13376v2#page=8)
2. **한 시행에서는 후보를 고정한다.** 조작자가 policy와 실행 설정을 승인한다. Policy는 지시문과 내시경에서 들어오는 400 × 400 RGB 영상을 보고 비동기로 inference를 수행한다. 별도 실행 프로세스가 20 Hz로 가장 최근의 유효한 chunk를 받아 명령의 크기와 전진 명령이 증가하는 속도를 제한한다. 유효한 계획이 없거나 감시 타이머가 만료되면 0을 보낸다. 논문은 고정된 inference 주기를 제시하지 않는다. 이때 coding agent는 실시간 영상이나 모터에 접근할 수 없다. [그림 2](https://arxiv.org/pdf/2610.13376v2#page=4) · [실행 과정](https://arxiv.org/pdf/2610.13376v2#page=14)
3. **시행이 끝나면 기록을 돌려준다.** 조작자가 결과를 판정하면 영상과 실제로 실행한 명령이 판정과 함께 agent에게 돌아간다. Gen2를 학습시킬 때는 Gen1이 성공한 두 경로만 사용했다. 조심스럽게 전진하라는 지시문으로 바꾸고 명령의 배율과 평활화 설정도 조정했다. [연구 절차](https://arxiv.org/pdf/2610.13376v2#page=13) · [그림 5c](https://arxiv.org/pdf/2610.13376v2#page=8)
4. **명령 세 값 중 하나를 고친다.** Gen2는 8회 성공하고 13회 실패했다. 성공한 경로에서는 실행한 명령을 그대로 모방한다. 학습에 쓸 수 있는 실패 기록에서는 종료 직전 구간과 그보다 앞서 큰 굽힘을 요구하면서 동시에 전진한 시점을 골랐다. Agent는 전진 목표만 0으로 바꾸고 두 조향 목표는 기록된 값을 그대로 유지했다. 다음 policy는 내시경을 밀어 넣는 동작만 멈추고 방향은 계속 고치는 예를 볼 수 있다. 학습할 때는 시각·언어 backbone과 명령의 정규화 기준을 고정하고 action head만 갱신했다. Gen4도 다음 실험 기록에 같은 규칙을 적용해 학습했다. [Gen3·Gen4의 학습 목표](https://arxiv.org/pdf/2610.13376v2#page=14)

논문에는 종료 직전 구간의 길이나 큰 굽힘의 기준값이 명시돼 있지 않다. 학습에 쓰려면 영상 프레임과 대응하는 명령이 유효해야 한다. 이 조건을 통과하지 못한 실패도 평가 횟수에는 포함했다. 실패를 활용하는 다른 예인 [CALM의 카드 삽입 사례](/paper/p/2612.30370/)에서는 학습 자료에 원래 명령을 남겨 두고 실행 시 sampler가 성공과 실패라는 두 조건에서 나온 예측을 비교한다.

{% assign targets = page.figures[2] %}
{% include paper-figure.html figure=targets lang="ko" %}

## 검증 결과

### 실패한 동작을 학습하기 전에 어디까지 나아졌나

연구진은 흰 실리콘 모형에 지름 10 mm의 구멍을 내고 5 cm 떨어진 곳에 ER2의 끝을 두었다. 구멍이 화면에 보이되 중앙에서 벗어나도록 옆으로 옮기는 거리를 무작위로 정했다. 조작자는 매번 장치를 초기화하고 시행 중에는 조향에 개입하지 않았다. 시행 종료 전에 내시경 끝이 비상 정지 없이 구멍이 놓인 평면을 통과해야 성공이다. 통과하지 못하고 끝난 경우와 비상 정지로 중단한 경우 모두 실패로 셌다. 기본값 180초의 타이머는 모터 출력을 0으로 만들 뿐 시행 종료와 판정은 조작자가 맡았다. [평가 절차](https://arxiv.org/pdf/2610.13376v2#page=14)

| 실물 ER2와 내시경 RGB 영상 | 성공 횟수 | 비상 정지 횟수 |
| --- | ---: | ---: |
| ZS-A gate | 0/16 | 16 |
| CNN behavior cloning | 0/21 | 0 |
| Action Chunking with Transformers (ACT) | 1/21 | 1 |
| Diffusion Policy | 2/21 | 0 |
| 영상 기반 시각 서보 제어(IBVS) | 3/21 | 0 |
| Success-only 최종 버전 | 3/21 | 0 |
| Gen1 | 2/21 | 5 |
| Gen2 | 8/21 | 0 |
| Gen3 | 14/21 | 0 |
| Gen4 | 17/21 | 0 |

Gen1에서 Gen2로 넘어갈 때 성공이 6회 늘고 비상 정지가 5회에서 0회로 줄었다. 아직 실패한 동작을 학습에 쓰기 **전**이다. 실패 기록을 처음 학습에 쓴 Gen3의 성공 횟수는 8/21에서 14/21로 늘어 success rate가 28.6%p 올랐다. Gen2부터 Gen4까지 실행 설정은 같았지만 지시문은 영상을 보며 계속 방향을 고치라는 내용으로, 그다음에는 실패에서 회복하라는 내용으로 바뀌었다. 별도로 개발한 Success-only는 자신이 성공한 경로만 학습했다. 최종 success rate는 Success-only가 14.3%, Gen4가 81.0%로 66.7%p 차이가 났다. 두 policy가 학습하는 동안 경험한 경로가 달랐다는 점을 감안해야 한다. Gen4의 Wilson 95% 신뢰구간은 60.0–92.3%다. [표 1](https://arxiv.org/pdf/2610.13376v2#page=9)

### 가중치를 고정하고 실행 설정만 바꾸면 얼마나 달라질까

Gen4를 고정한 채 내시경 조명을 끄자 21회 중 13회 성공했다. 돌출부 옆에 지름 7 mm의 구멍을 둔 조건에서도 13/21, 지름 3.9 mm의 다른 내시경으로 교체했을 때는 15/21이었다. 기준으로 삼은 17/21은 개발 과정에서 얻은 Gen4 결과를 다시 사용했다. [그림 6a](https://arxiv.org/pdf/2610.13376v2#page=10)

다음 시험에는 돼지에서 적출한 기관(trachea) 여섯 개와 ER2를 썼다. 한쪽 끝에서 출발해 반대편에 미리 정한 통로까지 도달해야 성공이다. 각 조건을 표본 하나당 일곱 번 반복했다. 첫 세 표본에서는 조건별로 묶어 실험했고 21회 중 Gen4는 21회, Success-only는 11회 성공했다. 새 표본 세 개에서는 조건을 번갈아 시험하고 학습한 policy에 모두 같은 지시문을 줬다. [조직 실험](https://arxiv.org/pdf/2610.13376v2#page=15)

{% assign transfer = page.figures[3] %}
{% include paper-figure.html figure=transfer lang="ko" %}

두 Success-only 조건에서는 같은 checkpoint와 지시문을 사용했다. 명령 배율과 제어 이득, 평활화 설정을 Gen4와 같게 바꾸자 총 성공 횟수가 4/21에서 7/21로 늘었다. 표본 4와 5는 각각 2/7로 변화가 없었다. 표본 6에서만 0/7이 3/7이 됐다. 같은 세 표본에서 Gen4는 6/7, 5/7, 5/7로 총 16/21이었다. 실행 설정을 맞춘 뒤에도 성공 횟수는 9회 차이가 났지만 두 policy가 학습한 경로가 다르다. [그림 6b](https://arxiv.org/pdf/2610.13376v2#page=10) · [반복 실험](https://arxiv.org/pdf/2610.13376v2#page=11)

두 번째 실험에서 IBVS는 2/21, Gen1은 5/21이었다. 숙련자 한 명과 초보자 한 명은 원격 조작으로 각각 21회 모두 성공했다. 각 실험의 독립 표본은 세 개이고 같은 표본에서 여러 번 시도했다. 환자를 대상으로 한 결과나 임상적 효과를 추정할 근거는 없다. [논의](https://arxiv.org/pdf/2610.13376v2#page=12)

## 추가 분석

로봇이 방향을 고치면서도 계속 밀어붙인다면, 필자는 원래 명령과 수정한 학습 목표를 나란히 저장하겠다. 그래야 각 실패에서 어떤 동작을 고치고 어떤 동작을 보존했는지 확인할 수 있다.

**한계(저자).** 세대마다 여러 요소가 바뀌어 실패 기록으로 만든 학습 목표의 인과효과를 따로 추정할 수 없다. [논의](https://arxiv.org/pdf/2610.13376v2#page=12)

**확인 제안.** Gen2에서 출발해 성공 자료, 지시문, 실행 설정, 학습량을 맞추고 한쪽에만 수정한 실패 사례를 추가한다. 모형에서 두 policy를 번갈아 시험해 통과율과 크게 구부리면서 동시에 전진한 빈도를 비교한다.

### 관련 논문

- [EndoNav-RSI가 학습한 점수로 시작한 후퇴와 타이머에 따른 제어권 인계를 구분하는 법](/paper/p/2612.33033/)
- [로컬 제어기가 접촉을 유지하는 동안 초음파 coding agent가 다음 탐촉자 위치를 고르는 과정](/paper/p/2612.37225/)
- [Embodied RSI 서베이가 삽입 policy의 발전과 다음 실험을 설계하는 방법의 발전을 구분한 이유](/paper/p/2612.06775/)
