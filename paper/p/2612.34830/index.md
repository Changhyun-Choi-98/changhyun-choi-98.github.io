---
layout: paper-brief
nav_exclude: true
section: paper
title: "PARIS: A Physical Agent-in-the-Loop Recursive Improvement System for High-Precision Robotic Manipulation"
description: "PARIS trains a robot with brief corrections from Astra. With the teacher off, optical-module insertions rose from 14/50 without corrections to 48/50."
paper_id: "arxiv:2612.34830"
permalink: /paper/p/2612.34830/
comment_id: "paper-2612.34830"
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Tongqing Chen", "Hang Wu", "Jiasen Wang", "Guozhao Huang", "Jia Li", "Xiaopeng Xie", "Xiaotao Li"]
affiliations: ["Tsinghua University", "TARSBOT"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.34830v1
aliases: ["PARIS"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.34830v1
summary: "PARIS learns from corrections a robot actually executes during training. With Astra disabled at test time, the robot completed 48 of 50 optical-module insertions, compared with 14 for a student trained without corrections."
summary_ko: "PARIS는 로봇이 학습 중 실제로 실행한 교정 동작을 학생 policy에 가르친다. 평가에서 교사 Astra를 끄고 광모듈 삽입을 50번 시도했을 때 교정 없이 학습한 학생은 14번, PARIS는 48번 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.method, contribution.system, artifact.policy, artifact.training-recipe, family.vla, goal.precision, goal.success-improvement]
featured_tags: [modelname.pi0-5, learning.online-rl, agent.failure-recovery, task.insertion, metric.real-robot-success-rate]
conditions:
  - label: "Task preparation · 200–600 demonstration trajectories per task, then a frozen π₀.₅"
    source: "§4.1, Appendix F.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.fine-tuning, traincoverage.single-task-training, datasource.robot-demonstrations, dataunit.trajectory, resourcerole.fine-tuning-source]
  - label: "PARIS · phase routing, online requests and critic-weighted imitation of executed corrections"
    source: "§§3.1–3.5, Eqs. 1–5, Appendices A–D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, backbone.mlp, role.router, role.critic, learning.online-rl, learning.behavior-cloning, learning.supervised-learning, transfer.distillation, objective.action-regression, taskgen.classification, trainstage.post-training, collectionmethod.human-annotation, collectionmethod.policy-rollouts, annotation.action-label, annotation.success-label, dataunit.episode, repro.hyperparameters]
  - label: "Astra · fixed multimodal teacher, retrieved experience and short corrections during online training"
    source: "§3.3, Fig. 3, Table 5, Appendix E"
    tags: [methodrole.frozen-tool, family.vlm, role.controller, agent.episodic-memory, agent.failure-recovery, mechanism.retrieval, execution.closed-loop, execution.event-triggered-control, execution.action-chunking, stage.training-only, modality.language]
  - label: "PARIS · teacher disabled · wire, optical module, Ethernet and two-pin plug · 50 tests each"
    source: "§§4.1–4.2, Table 1, Appendix A.1 and F.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, learning.online-rl, learning.behavior-cloning, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, task.insertion, task.assembly, scenario.multi-stage, execution.closed-loop, execution.action-chunking, action.cartesian-delta, action.gripper-command, cameraview.multi-view, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.training-and-inference]
  - label: "PARIS · teacher disabled · simulated peg · 50 tests"
    source: "§§4.1–4.2, Table 1, Appendix F.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, learning.online-rl, learning.behavior-cloning, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, protocol.closed-loop-rollout, protocol.manual-rating, execution.action-chunking, action.cartesian-delta, action.gripper-command, metric.success-rate]
  - label: "Task-finetuned π₀.₅ · four physical insertions"
    source: "Table 1, §4.1"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Task-finetuned π₀.₅ · simulated peg"
    source: "Table 1, §4.1"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLT with GSBR · no online corrections · four physical insertions"
    source: "Table 1, §4.3, Appendix F.3"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, evalenv.real-robot, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLT with GSBR · human corrections · four physical insertions"
    source: "Table 1, §4.3, Appendix F.3"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, learning.behavior-cloning, evalenv.real-robot, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLT with GSBR · no online corrections · simulated peg"
    source: "Table 1, §4.3, Appendix F.3"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLT with GSBR · human corrections · simulated peg"
    source: "Table 1, §4.3, Appendix F.3"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, learning.behavior-cloning, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
  - label: "BC weighting and request rule · physical wire assembly · separate students"
    source: "Tables 2–3 and Appendix F.4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, task.assembly, task.insertion, learning.behavior-cloning, learning.online-rl, metric.success-rate]
  - label: "BC weighting and request rule · simulated peg · separate students"
    source: "Tables 2–3 and Appendix F.4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, learning.behavior-cloning, learning.online-rl, metric.success-rate]
  - label: "Fixed student and teacher · 30 assisted recovery attempts per context · wire assembly"
    source: "§4.5, Table 4 and Appendix E"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, task.assembly, agent.episodic-memory, agent.failure-recovery, robust.recovery-trial, metric.recovery-rate]
  - label: "Fixed student and teacher · 30 assisted recovery attempts per context · simulated peg"
    source: "§4.5, Table 4 and Appendix E"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, envframework.isaac-lab, task.insertion, taskname.peg-in-hole, agent.episodic-memory, agent.failure-recovery, robust.recovery-trial, metric.recovery-rate]
figures:
  - image: /paper/p/2612.34830/images/figure-2.png
    alt:
      en: "PARIS training and deployment diagrams above a five-stage wire insertion sequence."
      ko: "PARIS의 학습과 배포 구조, 전선 삽입 중 제어권이 바뀌는 다섯 단계."
    caption:
      en: "Follow the handback in the bottom row. The teacher can return a still unfinished insertion to RLT. At deployment only the two local policies and their phase switch remain in the diagram."
      ko: "아래에서 교사가 삽입을 마치기 전에 RLT에 제어권을 돌려주는 순서를 보자. 오른쪽 배포 그림에는 두 local policy와 이를 전환하는 phase classifier만 남는다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.34830v1#page=3
  - image: /paper/p/2612.34830/images/figure-5.png
    alt:
      en: "The optical module clear of the socket, at the opening under Astra and in place after release."
      ko: "소켓에서 떨어진 광모듈, Astra가 입구에 가져간 순간과 gripper를 연 뒤 고정된 모습."
    caption:
      en: "These timestamps come from an assisted training recording. RLT controls the approach before Astra takes over and resumes before the VLA opens the jaws on the right."
      ko: "시각은 교사가 개입한 학습 영상 기준이다. Astra의 개입 직전 접근과 제어권 반환 직후의 동작은 RLT가, 오른쪽의 gripper 개방은 VLA가 맡았다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.34830v1#page=12
  - image: /paper/p/2612.34830/images/figure-7.png
    alt:
      en: "Right wrist camera views before Astra decisions 2, 8 and 12 and cumulative decision tokens over 14 calls."
      ko: "Astra의 2·8·12번째 판단 직전 오른쪽 손목 카메라 영상과 14회 호출의 누적 token 수."
    caption:
      en: "The middle frame prompted a lift. The measured vertical motion came within 0.015 mm of the requested millimeter, yet the wire never seated successfully."
      ko: "가운데 장면을 보고 1 mm 올리라고 요청했다. 실제 상승량과의 차이는 0.015 mm였지만 이 시도의 전선 삽입은 실패했다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.34830v1#page=16
---

## At a Glance

- **Problem.** A robot can carry a connector to its socket and still lack examples of how to correct the last few millimeters.
- **Contribution.** PARIS lets a student ask a multimodal teacher for short corrections during training and complete insertions on its own at test time.
- **Novelty.** The system tracks which controller actually moved the robot. A critic adjusts how strongly the student imitates complete sequences of teacher actions.
- **Evidence.** Across four physical tasks the student succeeded in 197/200 tests, including 48/50 optical modules. It also completed 50/50 simulated peg insertions.
- **Limitation.** People still marked phase boundaries, scored outcomes and decided whether training could resume after a correction. Each test used one final checkpoint per method and task.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Who finishes the insertion after Astra lets go?

At 9.5 seconds in a training video, the gripper holds an optical module clear of its socket. At 2 minutes 19.7 seconds the tip reaches the opening under the control of Astra (`gpt6-astra`). At 6 minutes 27 seconds the jaws are open and the module stays in the fixture. The three frames leave out two important changes of controller. The RL Token (RLT) policy handles the approach just before Astra takes over. After the teacher hands control back, RLT resumes the insertion and the vision-language-action policy (VLA) opens the gripper once routine motion resumes. [Fig. 5 and Appendix A.1](https://arxiv.org/pdf/2612.34830v1#page=12)

{% assign module_frames = page.figures[1] %}
{% include paper-figure.html figure=module_frames lang="en" %}

The robot has a wrist camera and a fixed camera, with no tactile sensing. The authors fine-tune π₀.₅ on 200–600 demonstration trajectories per task and freeze it. Given the observations and instruction, it supplies features and a reference action sequence. During precision work an RLT multilayer perceptron projects the features and flattened reference and predicts a 10 × 9 array. Each row contains three translation increments and a six-dimensional rotation representation. The VLA still supplies one gripper command per step. A calibrated adapter uses measured pose to convert actions at 30 Hz. Absolute proprioception stays outside the actor and critic inputs. [§3.1](https://arxiv.org/pdf/2612.34830v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.34830v1#page=6)

Two decisions determine when Astra can enter. A **phase classifier** learns from human marks at the start and end of precision work during warmup. It switches between the VLA and RLT in both training and deployment. A separate **request head** can ask for help only during online training when the classifier selects the critical stage.

The request head reads frozen features and learns with class-balanced binary cross-entropy. An autonomous observation is positive when the first eligible takeover or failure lies 31–90 executed steps ahead. With 30 steps left it becomes a negative example for starting a request. The robot may still be in trouble. The label encourages an earlier call. Automatic takeover boundaries are excluded. On wire and simulated peg tasks the authors calibrate thresholds so at most 5% of eligible negative observations in held-out episodes trigger. [§3.2](https://arxiv.org/pdf/2612.34830v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.34830v1#page=13)

Once a takeover is accepted, the executor cancels pending student plans. The robot holds while Astra examines images, measured pose, both policy proposals, task memory and the current interaction history. Astra can reuse part of a proposal, edit it or supply a new action chunk. The executor rejects stale replies, checks motion limits and returns a fresh observation after each executed chunk. Astra retains control even if the phase prediction changes. A human decides whether to continue when Astra releases control. If approved, the local policy discards unused suggestions and replans from a new observation. [§3.3](https://arxiv.org/pdf/2612.34830v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.34830v1#page=12)

### Which actions become training targets?

Suppose Astra proposes ten actions and hands back after four. In this illustration, only the first four have before-and-after observations and a controller identity in replay. Six subsequent RLT steps could complete a ten-step window if observations remain continuous through handback. That window would contain two sources. Waiting adds no action steps. Routine motion or an observation gap ends a segment. Windows advance by two steps. Short nonterminal tails drop out, while terminal tails repeat the last action for the critic and mask repeats out of imitation. [Appendix B](https://arxiv.org/pdf/2612.34830v1#page=13)

A human assigns one for task success and zero for failure. Intermediate rewards are zero. If routine motion finishes the task outside replay, the final retained critical step can receive that score. The critic discounts rewards by 0.99 per executed step and bootstraps nonterminal windows using the target RLT action and the minimum of ten target Q estimates. The actor aims to increase the mean online Q while observing two different constraints. [Eqs. 2–5](https://arxiv.org/pdf/2612.34830v1#page=5) · [Appendices B–D](https://arxiv.org/pdf/2612.34830v1#page=13)

- **Teacher actions.** For ten real Astra steps, subtract the value of the current student proposal from the recorded correction’s value at the same state, averaging target heads for each. The detached multiplier u = 0.5 + sigmoid(advantage / 0.1) scales behavioral cloning (BC) and associated action-difference terms. Online action MSE gets coefficient 5u, between 2.5 and 7.5. A negative advantage still leaves positive supervision. The mixed window above and padded windows keep u = 1.
- **Autonomous actions.** Geometric Support Behavior Regularization (GSBR) draws eight chunks from frozen π₀.₅. It finds one closest reference by normalized RMS distance across valid autonomous steps. The 95th percentile of nearest-neighbor distances among references sets a radius. Only the squared excess beyond it costs the actor, with coefficient five. The student can choose among distinct plausible trajectories. [Appendix D](https://arxiv.org/pdf/2612.34830v1#page=14)

Every three completed training episodes, a review of the latest three intervened episodes updates lessons and supporting evidence for future Astra sessions. The teacher weights and prepared instructions stay fixed. The student never receives these lessons. At deployment the robot keeps the VLA, RLT, phase classifier and executor. It drops the teacher, memory lookup, request head, critics and replay. [Appendix E](https://arxiv.org/pdf/2612.34830v1#page=14) · [Appendix G](https://arxiv.org/pdf/2612.34830v1#page=16)

## Evidence

### Where did the extra successes come from?

Warmup uses 5,000 transitions and 20,000 updates. Online training allows 60,000 more updates, stopping early if an unassisted check reaches 100%. The authors freeze the final checkpoint before testing. Each trial starts from a randomized placement and allows **40 seconds including retries** for full insertion. A human verifies success. Intervention, timeout or an unsuccessful early stop counts as failure. The minutes-long optical-module recording belongs to training. [§4.1](https://arxiv.org/pdf/2612.34830v1#page=6) · [Appendix F](https://arxiv.org/pdf/2612.34830v1#page=15)

| Full task · [Table 1](https://arxiv.org/pdf/2612.34830v1#page=7) | Tuned π₀.₅ | GSBR alone | GSBR + human | PARIS |
| --- | ---: | ---: | ---: | ---: |
| Robot · wire assembly | 36/50 | 39/50 | 50/50 | 49/50 |
| Robot · optical module | 17/50 | 14/50 | 49/50 | 48/50 |
| Robot · Ethernet | 45/50 | 47/50 | 50/50 | 50/50 |
| Robot · two-pin plug | 46/50 | 50/50 | 50/50 | 50/50 |
| Isaac Lab · peg | 39/50 | 42/50 | 50/50 | 50/50 |

The last three columns share the student architecture, initialization, reward, routing and update limits. The human and Astra conditions also share the request rule and handback procedure. Against GSBR without corrections, PARIS gains 55 successes across all five tasks, from 192/250 to 247/250. Optical modules alone supply 34 of those gains, a 68 percentage point improvement on that task. On plugs there was no room to improve. Human corrections yield 199/200 physical successes against 197/200 for PARIS. Two outcomes cannot establish equivalence. [§§4.2–4.3](https://arxiv.org/pdf/2612.34830v1#page=7)

### How much did the critic and the request rule contribute?

With teacher BC held at unit multiplier, adding GSBR raises wire success from 42/50 to 46/50 and simulated peg success from 45/50 to 47/50. Weighting BC then adds three successes on each task, six percentage points. The students share warmup trajectories but collect different online data, so the estimate includes how the changed objective affects the states visited. [Table 2](https://arxiv.org/pdf/2612.34830v1#page=7)

Drawing once per episode with probability 0.5 to request help in a critical stage takes 137 wire sessions and 128 peg sessions. Learned requests use 63 and 24, while final unassisted scores rise from 46/50 to 49/50 and 48/50 to 50/50. Full PARIS in Table 1, weighted BC in Table 2 and learned requests in Table 3 share the same checkpoint and 50 trials per task. One session permits up to 30 calls. [Table 3](https://arxiv.org/pdf/2612.34830v1#page=7) · [Appendix F.4](https://arxiv.org/pdf/2612.34830v1#page=16)

In a separate, operator-initiated wire session, call eight finds the terminal apparently below the left opening. Astra requests a 1 mm lift. The measured motion in the robot base frame is +0.985 mm vertically and −0.041 mm along X. Call twelve tries entry with +1.07 mm along X. The trial fails after 14 calls consuming 208,321 decision tokens. Session counts alone cannot establish token savings. [Fig. 7](https://arxiv.org/pdf/2612.34830v1#page=16)

{% assign wire = page.figures[2] %}
{% include paper-figure.html figure=wire lang="en" %}

### What improved when memory changed?

With teacher weights and the student checkpoint fixed, the authors sampled 30 difficult states separately for each context on each task. Recovery counts if the critical stage ends successfully at handback or RLT finishes it afterward. Instructions, coordinates and session history remain available. Adding demonstration references raises wire recoveries from 8/30 to 16/30 and peg recoveries from 11/30 to 23/30. Adding reviewed lessons and evidence raises assisted recovery to 29/30 on wire and 30/30 on simulated peg. This measures what the teacher and a fixed student can finish together. The 49/50 wire result starts from scratch with Astra off. [Table 4](https://arxiv.org/pdf/2612.34830v1#page=8) · [Appendix E](https://arxiv.org/pdf/2612.34830v1#page=14)

## Further Analysis

Recording the controller, executed prefix and observations on both sides of a handback makes it possible to train on partial corrections even when another policy finishes the job.

**Limitation (my reading).** The largest gain comes from optical modules, yet the objective and memory comparisons cover only wire and peg. [Tables 1–3](https://arxiv.org/pdf/2612.34830v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.34830v1#page=8)

**Proposed check.** Train multiple optical-module students with identical demonstration references and request rules, vary whether Astra can retrieve reviewed lessons, then compare unassisted full insertions and teacher tokens across runs.

### Related Papers

- [How ReSET checks a VLA plan before execution and calls an agent at test time](/paper/p/2612.24820/)
- [How Code as DAgger generates corrective trajectories in simulation before training](/paper/p/2612.10332/)
- [How RePract uses post-release laser scans to choose assembly failures for practice](/paper/p/2612.18043/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 커넥터를 소켓 앞까지 옮겨도 마지막 몇 mm의 오차를 어떻게 고칠지 보여 주는 시연은 부족할 수 있다.
- **기여.** PARIS의 학생 policy는 학습 중 어려운 순간에만 multimodal teacher에게 교정을 요청한다. 평가에서는 스스로 삽입을 끝낸다.
- **Novelty.** 로봇을 실제로 움직인 controller를 동작마다 추적한다. 교사가 온전히 실행한 구간에서는 critic이 각 교정을 얼마나 강하게 모방할지 조절한다.
- **검증.** 실물 네 과제에서 197/200회 성공했고, 이 중 광모듈은 48/50회였다. 시뮬레이션의 peg 삽입은 50/50회 성공했다.
- **한계.** 학습 중에는 사람이 구간을 표시하고 결과를 채점하며 교정 이후의 재개 여부를 정했다. 방법과 과제 조합마다 최종 checkpoint 하나를 평가했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### Astra가 손을 뗀 뒤 삽입을 끝내는 주체는 누구인가?

학습 영상이 시작되고 9.5초가 지나면 gripper가 소켓에서 떨어진 곳에 광모듈을 들고 있다. 2분 19.7초에는 Astra(`gpt6-astra`)가 모듈 끝을 소켓 입구까지 가져간다. 6분 27초에는 gripper가 열렸고 모듈은 고정 장치에 남아 있다. 이 세 장면 사이에 제어권이 두 번 더 바뀐다. Astra가 개입하기 직전에는 RL Token(RLT) policy가 소켓으로 접근한다. 교사가 제어권을 돌려주면 RLT가 삽입을 이어가고, 일상적인 동작 구간으로 돌아온 뒤에는 vision-language-action policy(VLA)가 gripper를 연다. [Fig. 5와 부록 A.1](https://arxiv.org/pdf/2612.34830v1#page=12)

{% assign module_frames = page.figures[1] %}
{% include paper-figure.html figure=module_frames lang="ko" %}

실물 로봇에는 손목 카메라와 외부 고정 카메라가 한 대씩 달려 있다. 촉각 센서는 사용하지 않는다. 저자들은 과제마다 시연 200–600개로 π₀.₅를 fine-tuning한 뒤 가중치를 고정한다. 이 VLA가 관측과 지시문으로부터 feature와 기준이 될 action chunk를 낸다. 정밀 동작을 맡은 RLT의 actor는 feature와 한 줄로 펼친 기준 chunk를 각각 투영한 뒤 MLP로 10 × 9 배열을 예측한다. 한 행은 한 step에서의 3축 병진 증분과 6D rotation 표현이다. Gripper 명령 한 차원은 이때도 VLA가 매 step 공급한다. 30 Hz로 명령을 실행할 때는 보정한 adapter가 실측 pose를 이용해 동작을 변환한다. Actor와 critic의 입력에서는 절대 자세를 나타내는 proprioception을 제외했다. [§3.1](https://arxiv.org/pdf/2612.34830v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.34830v1#page=6)

Astra가 개입하려면 두 가지 판단을 거친다. 먼저 **phase classifier**는 준비 학습인 warmup 때 사람이 표시한 정밀 구간의 시작과 끝을 배운다. 학습 중에도 배포 후에도 이 분류기가 일상 구간은 VLA에, 정밀 구간은 RLT에 맡긴다. 별도 모듈인 **request head**는 온라인 학습 중 분류기가 정밀 구간을 선택했을 때만 교사를 호출할 수 있다. 따라서 RLT가 동작을 맡았다고 바로 개입 요청이 나가는 것은 아니다.

Request head는 가중치가 고정된 VLA의 feature를 읽고 class별 빈도를 보정한 binary cross-entropy로 학습한다. 자율 실행 시점에서 처음으로 라벨을 붙일 수 있는 교정 개입이나 실패가 31–90 step 뒤에 일어나면 양성이다. 여기서 step은 실제로 실행한 동작 수로 센다. 사건이 30 step 앞으로 다가오면 요청 시작에 대해서는 음성으로 바뀐다. 로봇이 여전히 곤란한 상황일 수 있지만 이 라벨은 더 일찍 도움을 청하도록 유도한다. 자동으로 개입을 시작한 경계는 학습 대상에서 뺀다. 전선과 모사 peg에서는 별도로 둔 episode의 유효 음성 관측 중 임계값 이상인 비율이 5% 이하가 되도록 과제별 임계값을 정했다. [§3.2](https://arxiv.org/pdf/2612.34830v1#page=4) · [부록 C](https://arxiv.org/pdf/2612.34830v1#page=13)

개입이 확정되면 실행기는 학생이 미리 세운 계획을 취소한다. 로봇이 정지해 있는 동안 Astra는 영상과 실측 pose, 두 policy의 제안, 과제별 메모리와 현재 개입 중에 쌓인 이력을 읽는다. 제안의 앞부분만 채택하거나 일부를 고칠 수도 있고 새 action chunk를 만들 수도 있다. 실행기는 오래된 관측에 근거한 응답을 버리고 동작 한계를 검사한다. Chunk를 실행할 때마다 새 관측을 돌려주므로 교사는 앞선 움직임의 결과를 보고 다음 교정을 정할 수 있다. 도중에 phase 예측이 바뀌어도 제어권을 반환할 때까지는 Astra가 동작을 맡는다. 반환 시점에 사람이 종료와 재개 중 하나를 선택한다. 재개가 승인되면 실행기는 쓰지 않은 교사 제안을 버리고 local policy는 새 관측에서 다시 계획한다. [§3.3](https://arxiv.org/pdf/2612.34830v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.34830v1#page=12)

### 실행한 동작 중 무엇을 모방하는가?

설명을 위해 Astra가 동작 열 개를 제안하고 네 개만 실행한 뒤 제어권을 돌려줬다고 하자. 제어 주체와 실행 전후 관측을 갖춰 replay에 들어가는 교사 동작은 앞의 네 개뿐이다. 반환 전후로 관측이 끊기지 않았다면 RLT가 이어서 실행한 여섯 개를 붙여 길이 10인 window를 만들 수 있다. 이때 하나의 window에 두 주체의 동작이 섞인다. 추론을 기다리는 시간은 step 수에 넣지 않는다. 도중에 일상 구간으로 돌아가거나 관측이 끊기면 연속 기록도 끝난다. Window는 두 step씩 옮긴다. 길이가 모자란 채 남은 구간은 종료 지점일 때만 살린다. 이때 critic에는 마지막 동작을 반복해 길이를 채워 주고 모방 loss에서는 반복한 자리를 가린다. [부록 B](https://arxiv.org/pdf/2612.34830v1#page=13)

사람이 전체 과제의 성공에 1, 실패에 0을 준다. 중간 reward는 모두 0이다. 광모듈을 놓는 동작처럼 replay에서 빠진 일상 구간에서 과제가 끝났다면 마지막으로 남겨 둔 정밀 구간의 실제 동작에 최종 점수를 붙일 수 있다. Critic은 실행한 step당 0.99로 reward를 할인한다. 종료되지 않은 window에서는 다음 상태에서 target RLT가 낸 동작의 가치를 열 개의 target Q head로 구해 그 최솟값을 이어 붙인다. Actor는 현재 학습 중인 Q head의 평균값을 높이면서 다음 두 제약을 따르도록 학습한다. [식 2–5](https://arxiv.org/pdf/2612.34830v1#page=5) · [부록 B–D](https://arxiv.org/pdf/2612.34830v1#page=13)

- **교사 동작.** Astra가 열 개의 동작을 모두 실제로 실행했다면 같은 상태에서 기록된 교정과 현재 학생의 제안을 비교한다. 각각 target Q head의 평균을 구한 뒤 교사 값에서 학생 값을 뺀 차이가 advantage다. 이 값으로 계산한 u = 0.5 + sigmoid(advantage / 0.1)는 gradient를 끊고 behavioral cloning(BC)과 교사 동작이 포함된 연속 동작 간 차이의 loss에 곱한다. 온라인 학습의 action MSE 계수는 5u이므로 2.5보다 크고 7.5보다 작다. 교정의 가치가 낮다고 추정해도 모방 신호는 남는다. 앞서 예로 든 혼합 window나 종료 지점에서 길이를 채운 window는 u = 1로 유지한다.
- **자율 동작.** Geometric Support Behavior Regularization(GSBR)은 고정된 π₀.₅에서 기준 chunk 여덟 개를 뽑는다. 유효한 자율 동작 위치 전체에서 정규화한 RMS 거리를 비교해 가장 가까운 기준 chunk 하나를 고른다. 기준끼리도 각각 가장 가까운 이웃까지의 거리를 구하고 그 95번째 백분위수를 허용 반경으로 쓴다. 학생과 선택한 기준 사이의 거리가 반경을 넘었을 때만 초과분의 제곱에 계수 5를 곱해 벌점을 준다. 덕분에 학생은 가능한 여러 궤적 중 하나를 따를 수 있다. [부록 D](https://arxiv.org/pdf/2612.34830v1#page=14)

학습 episode가 세 개 끝날 때마다 개입이 있었던 최근 세 episode의 실행 기록과 사람이 매긴 점수를 검토한다. 이후 Astra가 참고할 교훈과 근거를 갱신하되 교사 가중치와 처음 준비한 지침은 고정한다. 학생은 이 교훈을 입력으로 받지 않는다. 배포 시 로봇에는 VLA와 RLT, phase classifier와 실행기만 남기고 교사 추론, 메모리 검색, request head, critic과 replay를 뺀다. [부록 E](https://arxiv.org/pdf/2612.34830v1#page=14) · [부록 G](https://arxiv.org/pdf/2612.34830v1#page=16)

## 검증 결과

### 추가로 성공한 55회는 어느 과제에서 나왔나?

Warmup에서는 transition 5,000개를 수집해 2만 번 업데이트한다. 온라인 학습은 최대 6만 번 더 업데이트할 수 있고, 도중에 교사를 끄고 점검해 성공률이 100%에 도달하면 일찍 마친다. 학습을 마친 시점의 checkpoint를 고정한 뒤 최종 시험을 시작한다. 매번 부품을 무작위로 배치한 상태에서 출발해 **재접근을 포함한 40초 안에** 완전히 삽입했는지 사람이 확인한다. 사람의 개입, 시간 초과, 성공하지 못한 채 조기 종료한 시도는 모두 실패로 센다. 앞에서 본 수 분짜리 광모듈 영상은 학습 기록이라 이 시험의 50회에 들어가지 않는다. [§4.1](https://arxiv.org/pdf/2612.34830v1#page=6) · [부록 F](https://arxiv.org/pdf/2612.34830v1#page=15)

| 전체 과제 · [Table 1](https://arxiv.org/pdf/2612.34830v1#page=7) | 과제별 π₀.₅ | GSBR 단독 | GSBR + 사람 교정 | PARIS |
| --- | ---: | ---: | ---: | ---: |
| 실물 · 전선 조립 | 36/50 | 39/50 | 50/50 | 49/50 |
| 실물 · 광모듈 | 17/50 | 14/50 | 49/50 | 48/50 |
| 실물 · Ethernet | 45/50 | 47/50 | 50/50 | 50/50 |
| 실물 · 2핀 플러그 | 46/50 | 50/50 | 50/50 | 50/50 |
| Isaac Lab · peg | 39/50 | 42/50 | 50/50 | 50/50 |

마지막 세 열은 학생 구조, 초기 가중치, reward, 제어권을 배분하는 방법과 업데이트 상한을 맞췄다. 사람과 Astra가 각각 교정을 제공한 조건은 요청 규칙과 제어권 반환 절차도 같다. 다섯 과제를 합치면 교정 없는 GSBR의 192/250회에서 PARIS의 247/250회로 성공이 55회 늘었다. 광모듈 한 과제에서만 34회가 늘어 성공률 차이가 68%p다. 2핀 플러그에서는 이미 교정 없이 50번 모두 성공해 더 올라갈 여지가 없었다. 실물만 합치면 사람 교정으로 학습한 학생이 199/200회, PARIS가 197/200회다. 두 번 차이라는 사실만으로 두 학습법의 성능이 동등하다고 결론 내리기는 어렵다. [§§4.2–4.3](https://arxiv.org/pdf/2612.34830v1#page=7)

### Critic 가중치와 요청 규칙은 각각 얼마나 기여했나?

교사 BC의 배수를 1로 고정하고 GSBR을 추가하면 전선은 42/50회에서 46/50회로, 모사 peg는 45/50회에서 47/50회로 성공이 늘었다. 여기에 critic 가중치까지 적용하면 두 과제에서 각각 세 번 더 성공해 성공률이 6%p씩 높아진다. 학생들이 같은 warmup 궤적에서 출발했어도 온라인 학습 중에는 서로 다른 데이터를 모았다. 따라서 이 차이에는 목적함수가 바뀌면서 학생이 방문하는 상태까지 달라진 효과가 들어간다. [Table 2](https://arxiv.org/pdf/2612.34830v1#page=7)

Episode마다 한 번씩 0.5의 확률로 정밀 구간에서 도움을 청할지 정하면 전선에서는 137회, 모사 peg에서는 128회의 교정 세션이 발생했다. 학습한 요청 규칙을 쓰면 각각 63회와 24회로 줄었다. 교사를 끈 최종 평가의 성공 횟수는 전선이 46/50회에서 49/50회로, 모사 peg가 48/50회에서 50/50회로 올랐다. Tables 1–3의 PARIS, critic 가중치 적용, 학습한 요청 규칙은 과제별로 동일한 checkpoint와 동일한 시험 50회를 썼다. 이 두 과제에서 한 세션에 교사를 최대 30번까지 호출할 수 있었다. [Table 3](https://arxiv.org/pdf/2612.34830v1#page=7) · [부록 F.4](https://arxiv.org/pdf/2612.34830v1#page=16)

별도로 공개한 전선 사례에서는 조작자가 개입을 시작했다. 여덟 번째 호출 직전 손목 영상에서 단자 끝이 왼쪽 구멍보다 낮아 보였다. Astra가 1 mm 올리라고 요청하자 로봇 base frame에서 실측한 변위는 Z축 +0.985 mm, X축 −0.041 mm였다. 열두 번째 호출에서는 X축으로 +1.07 mm 전진해 진입을 시도했다. 전체 14회 호출에서 판단에 208,321 token을 썼고 삽입에는 실패했다. 세션 수만으로는 절감한 token 수를 알 수 없다. [Fig. 7](https://arxiv.org/pdf/2612.34830v1#page=16)

{% assign wire = page.figures[2] %}
{% include paper-figure.html figure=wire lang="ko" %}

### 메모리를 바꾸면 누가 더 잘하게 되는가?

저자들은 교사 가중치와 학생 checkpoint를 고정했다. 각 과제에서 교정이 필요한 정밀 구간의 상태 30개를 같은 규칙으로 조건마다 따로 뽑았다. 제어권을 돌려주는 시점에 이미 정밀 구간을 성공적으로 마쳤거나 이후 RLT가 이 구간을 끝내면 복구 성공이다. 과제 지시문과 좌표 규약, 현재 세션의 이력은 모든 조건에 제공한다. 여기에 시연 자료를 붙이면 전선의 복구 성공은 8/30회에서 16/30회로, 모사 peg는 11/30회에서 23/30회로 늘었다. 검토를 마친 교훈과 근거까지 더하자 교사가 개입한 복구 성공은 전선 29/30회, 모사 peg 30/30회로 늘었다. 이 실험은 교사와 고정된 학생이 함께 마칠 수 있는 정밀 구간의 수를 잰다. 앞선 전선 49/50회는 Astra를 끄고 과제의 처음부터 시작한 결과다. [Table 4](https://arxiv.org/pdf/2612.34830v1#page=8) · [부록 E](https://arxiv.org/pdf/2612.34830v1#page=14)

## 추가 분석

교정 동작을 끝낸 주체와 전체 과제를 끝낸 주체가 다를 때도 제어 주체, 실제 실행한 앞부분, 제어권 반환 전후의 관측을 기록하면 부분 교정을 학습에 쓸 수 있다.

**한계(필자의 판단).** 광모듈에서 성공이 가장 많이 늘었지만 목적함수와 메모리의 영향을 따로 비교한 과제는 전선과 peg뿐이다. [Tables 1–3](https://arxiv.org/pdf/2612.34830v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.34830v1#page=8)

**확인 제안.** 시연 자료와 요청 규칙은 같게 두고 Astra가 과거에 검토한 교훈을 검색할 수 있는지만 바꿔 광모듈 학생을 조건별로 여러 번 학습한 뒤, 교사를 끈 전체 과제 성공 횟수와 학습에 쓴 교사 token 수를 함께 비교해 볼 수 있다.

### 관련 논문

- [ReSET이 평가 중 VLA의 실행 직전 계획을 검사하고 에이전트에 개입을 맡기는 시점](/paper/p/2612.24820/)
- [Code as DAgger가 학습 전에 시뮬레이션으로 교정 궤적을 만드는 과정](/paper/p/2612.10332/)
- [RePract가 부품을 놓은 뒤 레이저로 검사해 연습할 조립 실패를 고르는 방법](/paper/p/2612.18043/)
