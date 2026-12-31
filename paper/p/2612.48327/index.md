---
layout: paper-brief
nav_exclude: true
section: paper
title: "Interject: Measuring the Value of Interrupting a Robot Policy"
description: "Interject tests when to interrupt a robot. On RoboTwin 2.0, repositioning at the first stall added six completions in 2,000 trials despite large gains in replay."
paper_id: arxiv:2612.48327
permalink: /paper/p/2612.48327/
comment_id: paper-2612.48327
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Ziying Song", "Zejian Kang", "Lei Yang", "Lin Liu", "Shaoqing Xu", "Mingyu Ma", "Helong Huang", "Peiliang Wu", "Caiyan Jia", "Xiangru Huang", "Chen Lv"]
affiliations: ["Nanyang Technological University", "Zhejiang University", "Westlake University", "Dalian University of Technology", "University of Macau", "Northwestern Polytechnical University", "Yanshan University", "Beijing Jiaotong University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.48327v1
aliases: ["Interject"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.48327v1
  - label: Project
    url: https://modaxiansheng.github.io/Interject-Project/
  - label: GitHub
    url: https://github.com/modaxiansheng/Interject
  - label: ModelScope
    url: https://www.modelscope.ai/models/songziying/Interject-VLA
summary: "Moving a stalled gripper above its target added just six completions across 2,000 paired RoboTwin 2.0 starts. Interject measures how often the policy recovers on its own and how often the same correction spoils a promising attempt."
summary_ko: "RoboTwin 2.0에서 손이 처음 멈추면 목표물 위로 옮겨 주는 규칙을 시험하자, 같은 초기 조건 2,000개에서 완료한 task가 6건 늘었다. Interject는 원래 policy가 혼자서도 회복할 가능성과 개입으로 놓치는 성공을 함께 잰다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.failure-detection, contribution.benchmark, contribution.empirical-analysis, artifact.evaluation-protocol, family.vla, agent.failure-recovery, goal.success-improvement, goal.generalization]
featured_tags: [artifact.evaluation-protocol, agent.failure-recovery, probe.counterfactual-test, bench.robotwin-2-0, modelname.pi0-5]
conditions:
  - label: "Interject · 3,110 restored checkpoints across three simulated benchmarks"
    source: "§§3.1–3.5, Figs. 2–4, Table 1, Algorithm 1, Appendix I and Table 28"
    tags: [methodrole.proposed-method, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, alignment.paired, annotation.success-label, evalcoverage.multi-task-evaluation, ablation.frozen-policy, probe.counterfactual-test, probe.matched-baseline, issue.metric-validity, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.recovery-rate]
  - label: "LIBERO-PRO · frozen π0.5 continuation · 1,739 checkpoints from 810 rollouts"
    source: "§§3.3–3.5, Tables 1, 5 and 16, Figs. 5 and 19–21"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, modelname.pi0-5, armcount.single-arm, scenario.tabletop, scenario.long-horizon, task.grasping, task.pick-and-place, modality.language, cameraview.multi-view, robust.object-perturbation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "LIBERO-PRO · camera-guided PREGRASP · 1,629 eligible checkpoints"
    source: "§§3.2 and 4.2–4.3, Fig. 11, Appendices A and E, Table 28"
    tags: [methodrole.frozen-tool, evalenv.simulation, bench.libero-pro, modelname.pi0-5, modelname.qwen, family.vlm, task.grasping, action.gripper-command, probe.counterfactual-test, robust.recovery-trial, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
      - [modality.depth, cameraview.external-camera, origin.simulated, use.planner-input]
  - label: "LIBERO-PRO · offline REPHRASE and SUBGOAL candidates with simulator object state"
    source: "Fig. 3, Appendix A pp. 18–19, Table 16"
    tags: [evalenv.simulation, bench.libero-pro, modelname.qwen, agent.subgoal-planning, modality.language, issue.privileged-information, ablation.oracle-state, protocol.offline-evaluation, metric.success-rate]
  - label: "LIBERO-PRO · wrist lift retaining the gripper command versus PREGRASP"
    source: "Appendix K.3, Table 39"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, modelname.pi0-5, probe.controlled-ablation, probe.matched-baseline, action.gripper-command, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "RoboCasa365 · frozen Xiaomi-Robotics-1 · 456 checkpoints in simulated kitchens"
    source: "§3.5, Table 1, Appendices A, E and F, Fig. 22"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, cameraview.multi-view, modality.language, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboCasa365 · first-stall reset and plain rerun · 2,500 paired starts"
    source: "§6, Appendix K.4, Tables 40 and 43"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, execution.event-triggered-control, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, metric.intervention-rate, metric.success-rate]
  - label: "RoboTwin 2.0 · frozen LingBot-VLA · 915 checkpoints, two arms"
    source: "§3.5, Table 1, Appendix A, Table 33, Fig. 23"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, task.pick-and-place, object.articulated-object, modality.language, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · one PREGRASP attempt at the first eligible stall · 2,000 starts"
    source: "§6, Appendix E, Appendix V and Tables 77–78"
    tags: [evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, execution.event-triggered-control, action.gripper-command, probe.counterfactual-test, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.intervention-rate, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.depth, cameraview.head-camera, origin.simulated, use.planner-input]
  - label: "RoboTwin 2.0 · one RETRY at the first eligible stall · same 2,000 starts"
    source: "Appendix A p. 19, Appendix V and Tables 77–78"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, execution.event-triggered-control, action.gripper-command, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO-PRO · learning a supervisor from paired branch outcomes with Qwen3.5-4B"
    source: "§5.1, Fig. 7, Appendix B, Eqs. 8–10, Table 6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, artifact.controller, role.controller, system.hierarchical-policy, trainstage.fine-tuning, adapt.lora, adapt.adapter-tuning, adapt.frozen-backbone, traincoverage.multi-task-training, datasource.simulation-data, bench.libero-pro, modality.language, annotation.preference-label, split.task-split, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-PRO · learned supervisor on familiar and held-out tasks with frozen π0.5"
    source: "§5.3, Figs. 7–8, Tables 2, 38 and 58–62"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, modelname.pi0-5, modelname.qwen, family.vlm, split.task-split, exposure.seen, exposure.held-out, unseen.unseen-task, heldfrom.fine-tuning-holdout, execution.event-triggered-control, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.confidence-interval, statistics.paired-trials, metric.latency, metric.success-rate, metric.intervention-rate]
  - label: "LIBERO-PRO · history lookup by task and perturbation type"
    source: "§§3.2 and 5.3, Tables 2 and 70"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, mechanism.retrieval, issue.privileged-information, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Second round · prompted contact gate and history gate on 2,260 matched starts"
    source: "§6, Table 3, Fig. 10 and Table 68"
    tags: [evalenv.simulation, bench.libero-pro, bench.robocasa365, bench.robotwin-2-0, methodrole.baseline, modelname.qwen, family.vlm, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO-PRO · supplying the contact judge with current, other-episode or no images"
    source: "§6, Appendix U.2, Table 70"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, modelname.qwen, family.vlm, role.verifier, probe.controlled-ablation, probe.input-perturbation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Released per-episode records and code for closed-loop comparisons"
    source: "AI Disclosure Statement p. 13 and authors’ GitHub repository"
    tags: [release.open-code, release.evaluation-code, release.open-data, repro.evaluation-script, repro.per-trial-results, dataunit.episode, access.public-download]
figures:
  - image: /paper/p/2612.48327/images/interject-protocol.png
    alt:
      en: "A saved stove scene branches into two outcomes above a control loop with the original policy and a supervisor."
      ko: "스토브 앞에서 저장한 상태가 두 결과로 갈라지고, 그 아래에는 원래 policy와 supervisor의 제어 흐름이 이어진다."
    caption:
      en: "Read the top row twice, once along each branch. The same frozen policy finishes both runs. Below, the supervisor learns from those comparisons and gets a limited number of chances to interrupt."
      ko: "위쪽 두 경로를 각각 따라가 보자. 어느 쪽이든 마지막 동작은 같은 frozen policy가 맡는다. 아래의 supervisor는 이 비교로 학습한 뒤 정해진 횟수 안에서 개입을 결정한다."
    locator: "Fig. 2 · p. 3"
    source: https://arxiv.org/pdf/2612.48327v1#page=3
  - image: /paper/p/2612.48327/images/interject-moka-pots.png
    alt:
      en: "Front and wrist views of a silver moka pot and then a pair of yellow pots, with two outcomes per task."
      ko: "은색 모카포트 한 개와 노란 모카포트 두 개를 옮기는 각 과제의 두 가지 결말을 전방·손목 영상으로 보여준다."
    caption:
      en: "Compare the two End frames within each panel. In (a) the corrected run gets the pot onto the lit burner. In (b) only the uninterrupted run gets both pots onto the stove. The columns sample each branch on its own clock."
      ko: "패널마다 End 열의 두 장면을 비교한다. (a)는 개입한 쪽만 켜진 화구에 포트를 올리고, (b)는 그대로 진행한 쪽만 두 포트를 모두 올린다. 각 경로에서 따로 시점을 골랐다."
    locator: "Fig. 19 · p. 59"
    source: https://arxiv.org/pdf/2612.48327v1#page=59
  - image: /paper/p/2612.48327/images/interject-supervisor.png
    alt:
      en: "Images, instructions and robot progress feed Qwen3.5-4B, with a preference pair and a threshold on the right."
      ko: "영상, 지시와 진행 정보가 Qwen3.5-4B에 들어가고 오른쪽에는 학습할 preference pair와 개입 기준이 보인다."
    caption:
      en: "The training pair at top right favors CONTINUE. At execution the supervisor compares its highest correction score with the score for continuing. The threshold comes from separate validation runs."
      ko: "오른쪽 위 학습 예제에서는 CONTINUE가 우세하다. 실행 시에는 가장 점수가 높은 개입 후보와 CONTINUE의 점수 차이를 따로 검증한 threshold와 비교한다."
    locator: "Fig. 7 · p. 9"
    source: https://arxiv.org/pdf/2612.48327v1#page=9
  - image: /paper/p/2612.48327/images/interject-risk-and-cost.png
    alt:
      en: "Effects of four corrections and break-even failure shares on LIBERO-PRO, alongside per-task RoboTwin reset effects."
      ko: "LIBERO-PRO의 네 가지 개입 효과와 손익분기 실패 비율, RoboTwin의 과제별 reset 효과를 보여준다."
    caption:
      en: "In (a), compare each blue loss with the orange gain on the same row. In (b), diamonds give both branches 150 extra steps. Each line in (c) joins two RETRY estimates for one task."
      ko: "(a)에서 같은 행의 파란 손실과 주황 이득을 비교한다. (b)의 마름모는 양쪽에 150 step을 더 준 조건이다. (c)의 선 하나는 같은 과제에서 추정한 두 RETRY 효과를 잇는다."
    locator: "Fig. 6 · p. 8"
    source: https://arxiv.org/pdf/2612.48327v1#page=8
  - image: /paper/p/2612.48327/images/interject-first-stall.png
    alt:
      en: "Counts of RoboTwin starts, stalls, executed pregrasps and completions with each of the three controllers."
      ko: "RoboTwin의 과제별 시작 횟수, 정체 횟수, PREGRASP 실행 횟수와 세 controller의 성공 건수."
    caption:
      en: "Stalls and Executions describe the PREGRASP arm of the experiment. The three columns on the right count completions across all starts, including the episodes where no correction ran."
      ko: "Stalls와 Executions는 PREGRASP 조건에서 센 횟수다. 오른쪽 세 열은 개입하지 않은 episode까지 포함한 각 조건의 전체 성공 건수다."
    locator: "Table 77 · p. 81"
    source: https://arxiv.org/pdf/2612.48327v1#page=81
---

## At a Glance

- **Problem.** A robot can finish after an interruption even if it would have recovered on its own. The same intervention can also spoil a grasp that was going well.
- **Contribution.** Interject measures the change in task success from the same simulated state, then tests the rule that decides when to interrupt over entire episodes.
- **Novelty.** One uninterrupted run identifies likely failures. A second run estimates how often the robot can still succeed unaided. The authors also test how much a supervisor gains from knowing the task.
- **Evidence.** On RoboTwin 2.0, a rule that tried to reposition the gripper at the first eligible stall finished 1,648 of 2,000 episodes. The original policy finished 1,642. The difference was uncertain.
- **Limitation.** The simulator pauses while a supervisor deliberates. Each benchmark has its own frozen policy, so changing benchmarks also changes the robot’s controller.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Should the gripper leave the stove dial?

The burner is glowing red. A silver moka pot is still on the counter to its left. The robot has done the first part of its instruction, turning on the stove, and its gripper has paused by the dial. The wrist camera shows the stove and a pan. The front view puts the pot well away from the fingers. If you could move the open gripper above the pot once, would you do it? [Introduction](https://arxiv.org/pdf/2612.48327v1#page=2) · [Fig. 19a](https://arxiv.org/pdf/2612.48327v1#page=59)

In this LIBERO-PRO simulation, a vision-language-action policy (VLA) called π₀.₅ controls the arm. Its weights stay fixed. The authors save a **checkpoint**, the simulator state at a moment when someone could interrupt. One branch of the replay leaves π₀.₅ in charge. By the deadline the silver pot is still on the counter. Interject calls this choice CONTINUE.

Restore the checkpoint and choose PREGRASP. Given the instruction and a camera image, Qwen3.5-4B names the next object to move and draws a box around it. A calibrated third-person camera supplies rendered depth. The script projects the pixels inside the box into 3D, keeping points within 12 cm of the depth at its center. The midpoint of their horizontal extent gives a target. With fewer than 20 points it uses the center pixel and median depth. The script checks the depth, box size and target location before moving. [Appendix E](https://arxiv.org/pdf/2612.48327v1#page=26) · [Fig. 11](https://arxiv.org/pdf/2612.48327v1#page=27)

The script lifts the arm, moves the open gripper across and lowers it to 8 cm above the estimated top of the pot. Control returns to π₀.₅, which must close the gripper, lift the pot and put it on the lit burner. It succeeds in this replay. Every step spent getting into position came out of the time available for the grasp and transfer.

Now look at the two yellow pots below. One is already on the stove. The gripper has a clear approach to the handle of the second pot. Left alone, the policy puts both pots on the stove. With PREGRASP, the second pot is still on the counter at the deadline. The authors recorded these replays for illustration and exclude them from the performance tables. [Appendix R](https://arxiv.org/pdf/2612.48327v1#page=57) · [Fig. 19b](https://arxiv.org/pdf/2612.48327v1#page=59)

{% assign pots = page.figures[1] %}
{% include paper-figure.html figure=pots lang="en" %}

A different way to steer a stalled hand appears in [the two-pot replay with Amplified Visual State](/paper/p/2612.16143/). There, the intervention increases the influence of changing visual features on the next action. Here, a script physically moves the simulated hand before the policy makes the grasp. The similar scenes make it easy to see where each intervention enters the control loop.

### What if the next uninterrupted run succeeds?

LIBERO-PRO varies the wording, object attributes, object positions or task across 40 base tasks. The authors retain at most three checkpoints per rollout. The timer marks every 60 steps. A **stall** flag means that the wrist has moved less than 1.5 cm in net displacement over 30 steps. At least 80 steps must remain. A timer check still counts as regular in the checkpoint table if the two signals coincide. The online stall rule reads the flag even then. [§§3.3–3.5](https://arxiv.org/pdf/2612.48327v1#page=5) · [Table 5 and Algorithm 1](https://arxiv.org/pdf/2612.48327v1#page=18)

Each checkpoint admits several responses. RETRY opens the gripper and returns the arm to its starting pose. REPHRASE changes the instruction until the episode ends. SUBGOAL gives a shorter instruction for up to 80 steps on LIBERO-PRO. PREGRASP requires a usable target. If it never executes, the checkpoint contributes no trial for that action. Every branch keeps the original deadline. The policy samples actions with separate noise streams for each response and repeat. At a given checkpoint, the value of a correction is its probability of finishing the task minus the probability of finishing under CONTINUE. [Fig. 3 and Eq. 2](https://arxiv.org/pdf/2612.48327v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.48327v1#page=17)

Suppose the first CONTINUE fails, the second succeeds and the second PREGRASP succeeds too. This is a scoring example. The first run puts the checkpoint in the likely-failure group. Comparing the correction against that failure would give it full credit for one recovery. Against the second CONTINUE, both runs score one and their difference is zero. The authors swap which repeat defines the group and average over both assignments. The swapped example now contributes to the likely-success group. [Eqs. 3–5](https://arxiv.org/pdf/2612.48327v1#page=5)

The main analysis uses the first two runs of each action even when disagreement prompted further trials. Weights compensate for sampling some successful rollouts less often. Across all eligible states, switching the reference leaves the average difference unchanged. It changes how much of that difference we attribute to helping on likely failures and disrupting likely successes. [Appendix I](https://arxiv.org/pdf/2612.48327v1#page=36)

### Teaching the supervisor to let the robot continue

For training, the authors use all recorded repeats. Two responses to the same checkpoint form a preference pair if their success rates differ by at least 0.5 and the posterior probability that the observed winner has a higher success rate reaches 0.85. With independent uniform priors, two successes in two tries against none in two gives 0.95. If CONTINUE won those trials, the example rewards leaving the policy alone. [Appendix B, Eqs. 8–10](https://arxiv.org/pdf/2612.48327v1#page=19)

The authors train a low-rank adapter on Qwen3.5-4B using weighted direct preference optimization and a likelihood term for the preferred response. For each candidate, the supervisor sums its token log probabilities with the adapter enabled and subtracts the sum with it disabled. The loss encourages this score to rise for the preferred response relative to its rival. A wider success gap and greater confidence give the pair more weight. The VLA stays frozen.

At a query the supervisor sees the current cameras, instruction, time used, action chunk count, hand motion, gripper history and available responses. It interrupts only if the best correction outscores CONTINUE by more than a threshold set on separate validation runs. Otherwise the VLA proceeds and the next eligible check can use new observations. After three queries or one correction, the policy finishes alone.

The offline LIBERO-PRO text generator could use simulator object state when writing candidates. In the test on 1,408 paired starts it had only the instruction and progress text. [Fig. 7](https://arxiv.org/pdf/2612.48327v1#page=9) · [Appendices A–B](https://arxiv.org/pdf/2612.48327v1#page=19)

{% assign supervisor = page.figures[2] %}
{% include paper-figure.html figure=supervisor lang="en" %}

## What the Benchmark Reveals

### How costly is a false alarm?

The authors branch 3,110 simulated checkpoints. The table compares one fixed response, RETRY, with continuing at a stall. The last column gives the change in task success in percentage points, with 95% bootstrap intervals over tasks. The kitchen simulator also restores the policy’s observation history. RoboTwin rebuilds the scene from its seed and replays the executed actions up to the checkpoint. [Table 1](https://arxiv.org/pdf/2612.48327v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.48327v1#page=17) · [Camera views](https://arxiv.org/pdf/2612.48327v1#page=62)

| Simulation and frozen policy | Camera views | Stalls / all checks | CONTINUE at stalls | RETRY change |
| --- | --- | ---: | ---: | ---: |
| [LIBERO-PRO tabletop](https://arxiv.org/pdf/2612.48327v1#page=28) · π₀.₅ | Front and wrist | 425 / 1,739 | 26.9% | −9.4 (−15.7 to −3.0) |
| [RoboCasa365 kitchens](https://arxiv.org/pdf/2612.48327v1#page=28) · Xiaomi-Robotics-1 | Two fixed views and wrist | 148 / 456 | 52.1% | −4.2 (−10.7 to +2.2) |
| [RoboTwin 2.0 bimanual tasks](https://arxiv.org/pdf/2612.48327v1#page=41) · LingBot-VLA | Head and both wrists | 392 / 915 | 3.7% | +15.2 (+4.1 to +23.3) |

For PREGRASP on LIBERO-PRO, start with the 1,629 checkpoints where the motion ran. Against a fresh continuation it gained 9.0 points on likely failures and lost 38.3 on likely successes. If those effects stayed constant, the fraction of likely failures among selected checkpoints would have to exceed 38.3 / (38.3 + 9.0), about 81%, for a net benefit. Reusing the run that defined each group gives an apparently easier target of 75.2%. [Eqs. 6–7](https://arxiv.org/pdf/2612.48327v1#page=6) · [Table 28](https://arxiv.org/pdf/2612.48327v1#page=37)

The trigger can select failures that are especially hard to fix. Among the 385 stalls with an executed PREGRASP, continuing failed 74% of the time. Repositioning changed success by −2.4 points, with a 95% interval from −8.3 to +4.2. Giving both branches another 150 steps moved the estimate to +1.2 (−8.7 to +11.3). Neither comparison establishes an advantage at stalls. [§4.3](https://arxiv.org/pdf/2612.48327v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.48327v1#page=28)

{% assign effects = page.figures[3] %}
{% include paper-figure.html figure=effects lang="en" %}

### Where did the predicted RoboTwin gain go?

On RoboTwin, a stall requires both wrists to move less than 1.5 cm over 50 steps with neither gripper changing state. At the 206 stalled checkpoints where PREGRASP ran, it gained 46.6 points over continuing. Two tasks accounted for 93% of that gain. The authors then tested a rule on ten other tasks, each with 100 clean and 100 randomized starts. It had one chance at the first stall with at least 100 steps elapsed and 100 left. [§4.3](https://arxiv.org/pdf/2612.48327v1#page=8) · [Table 33](https://arxiv.org/pdf/2612.48327v1#page=41) · [Appendix V](https://arxiv.org/pdf/2612.48327v1#page=80)

The rule reached 343 stalls. It used the head camera to find the object and chose the arm on the target side. Planning failed 149 times, the model returned no box 18 times and three positions were implausible. In each case LingBot-VLA continued with no second attempt. That left 173 executions. Applying the checkpoint estimate at that frequency predicted a gain of 46.6 × 173 / 2,000 = 4.03 percentage points. [Appendix E](https://arxiv.org/pdf/2612.48327v1#page=27) · [Tables 77–78](https://arxiv.org/pdf/2612.48327v1#page=81)

Of the 173 starts with an executed PREGRASP, the unaided policy failed on 157 and succeeded on 16. Repositioning turned 21 failures into successes and 15 successes into failures. The six extra completions across all 2,000 starts raised success from 82.10% to 82.40%, a gain of 0.30 percentage points. The 95% interval for the change runs from −1.42 to +2.02 points across ten tasks. On the microwave task alone, PREGRASP lost 11 completions while RETRY gained 19 against the same 103 unaided successes. [Table 77](https://arxiv.org/pdf/2612.48327v1#page=81) · [Table 78](https://arxiv.org/pdf/2612.48327v1#page=82)

{% assign first_stall = page.figures[4] %}
{% include paper-figure.html figure=first_stall lang="en" %}

The forecast already allowed for the low execution rate. Its uncertain assumption was that a first stall on these tasks would respond like the pooled checkpoints. The original 95% interval for the 46.6-point effect spanned 3.3 to 69.7 points. Scaling those limits gives a forecast range of about 0.3 to 6.0 points. Each start also has just one noise sequence, so the post hoc split into gains and losses can include ordinary reversals. [Appendix V](https://arxiv.org/pdf/2612.48327v1#page=82)

On RoboCasa365 the authors could see reversals even when the rule never acted. In 2,500 paired starts the reset rule gained 180 completions and lost 199. Of those, 109 gains and 74 losses occurred without a reset. Even two runs of the unassisted policy disagreed on 293 starts. The full comparison counts all pairs, yielding 19 fewer completions (−0.76 points). Reporting the execution log alongside that total prevents crediting a reset for a change on a run where the arm never reset. [Tables 40 and 43](https://arxiv.org/pdf/2612.48327v1#page=47)

### What did the supervisor learn about the task?

For a separate LIBERO-PRO test, four adapters each trained on 24 of 32 tasks. Each of 2,048 starts ran three ways, once with π₀.₅ alone and once with each of two supervisors. One had trained on the task and one had held it out. The familiar supervisor completed 1,331 episodes, the held-out supervisor 1,200 and π₀.₅ alone 1,250. The 6.40-point advantage compares the two supervisors (95% interval +2.61 to +10.19). Against π₀.₅ alone the familiar one gained 3.96 points. Switching adapters changes eight training tasks at once, so the comparison cannot isolate memory of one task. [Fig. 8](https://arxiv.org/pdf/2612.48327v1#page=10) · [Table 61](https://arxiv.org/pdf/2612.48327v1#page=66)

A lookup table can choose a correction from previous outcomes on the same task and perturbation type without judging the current image. In a separate test on 960 LIBERO-PRO starts, this lookup achieved 62.71% success and a gate that could ask a frozen Qwen model about contact achieved 63.65%. This gate ran without the trained adapter. Its 0.94-point lead over the lookup had a 95% interval from −0.62 to +2.49. The two controllers differed in their decision rules too. [Table 3](https://arxiv.org/pdf/2612.48327v1#page=11)

To isolate the images, the authors gave a simplified contact judge either the current views or views from another episode of the same task and perturbation. Across 1,280 starts, current images changed success by −0.39 points (95% interval −1.18 to +0.40). The result leaves the benefit of current images for this judge unresolved. The robot still uses vision to act. [§6](https://arxiv.org/pdf/2612.48327v1#page=12) · [Table 70](https://arxiv.org/pdf/2612.48327v1#page=76)

## Further Analysis

For a robot that pauses near a handle, I would replay the first alarm state twice without help to estimate spontaneous recovery and record how often a correction actually moved the arm. [§7](https://arxiv.org/pdf/2612.48327v1#page=12)

**Limitation (authors).** A full query that returned CONTINUE took a median of 15.36 seconds with the simulator paused on LIBERO-PRO. The experiments leave open what happens if the object moves during that wait. [Table 38](https://arxiv.org/pdf/2612.48327v1#page=45) · [§8](https://arxiv.org/pdf/2612.48327v1#page=13)

**Proposed check.** On matched starts, let simulation advance during the measured query delay in one run and pause in the other, then compare how often the selected approach remains feasible and how many tasks finish.

### Related Papers

- [How ReSET measures gains and losses at 66 LIBERO-10 alarms](/paper/p/2612.24820/)
- [How REGAIN separates a successful repair from task completion after control returns to the original policy](/paper/p/2612.43849/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 개입한 뒤 성공해도 원래 policy가 스스로 회복했을 수 있다. 반대로 잘 진행되던 파지를 개입 때문에 놓칠 수도 있다.
- **기여.** Interject는 같은 simulation 상태에서 개입이 task success rate를 얼마나 바꾸는지 잰다. 이어 언제 개입할지 정하는 규칙을 episode 처음부터 시험한다.
- **Novelty.** 개입 없이 한 번 실행해 실패할 가능성이 큰 상태를 고르고, 별도로 한 번 더 실행해 그 상태에서 스스로 회복할 가능성을 잰다. supervisor가 과제를 미리 안 덕분에 얻는 이점도 따로 비교한다.
- **검증.** RoboTwin 2.0에서 처음 정체를 감지했을 때 gripper를 목표물 위로 옮겨 주는 규칙은 2,000회 중 1,648회, 원래 policy는 1,642회 성공했다. 차이의 방향은 불확실했다.
- **한계.** supervisor가 판단하는 동안 simulator는 멈춘다. benchmark마다 서로 다른 frozen policy를 하나씩 써서 환경을 바꾸면 controller도 함께 바뀐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 스토브 다이얼 앞에서 손을 옮겨 줘야 할까?

화구는 빨갛게 달아올랐다. 왼쪽 조리대에는 은색 모카포트가 그대로 놓여 있다. 스토브를 켜고 그 위에 모카포트를 올리라는 지시에서 첫 단계까지 마친 로봇이 다이얼 근처에서 멈췄다. 손목 카메라에는 스토브와 팬이 보인다. 전방 영상까지 보면 포트가 손가락에서 한참 떨어져 있다. gripper를 벌린 채 포트 위로 한 번 옮겨 줄 수 있다면 지금 그 기회를 쓰겠는가? [Introduction](https://arxiv.org/pdf/2612.48327v1#page=2) · [Fig. 19a](https://arxiv.org/pdf/2612.48327v1#page=59)

이 LIBERO-PRO simulation에서 팔을 제어하는 모델은 카메라 영상과 언어 지시를 받아 동작을 내는 vision-language-action policy(VLA) π₀.₅다. 실험 내내 가중치를 고정한다. 저자들은 중간에 개입할 수 있는 순간의 simulator 상태를 저장한다. 이렇게 저장한 지점이 **checkpoint**다. 첫 번째 경로에서는 π₀.₅가 그대로 팔을 움직이게 둔다. 제한 시간이 끝나도 은색 포트는 여전히 조리대 위에 있다. Interject는 이 선택을 CONTINUE라고 부른다.

같은 checkpoint를 복원하고 이번에는 PREGRASP를 택한다. Qwen3.5-4B가 지시와 카메라 영상을 보고 다음에 옮길 물체를 지목한 뒤 bounding box를 그린다. 보정한 외부 카메라로 렌더링한 depth에서 box 중심과 깊이 차이가 12 cm 이내인 점들을 골라 3차원 좌표로 바꾼다. 수평 방향으로 점들이 퍼진 범위의 중점을 목표로 잡는다. 남은 점이 20개 미만이면 중심 pixel과 깊이의 중앙값을 사용한다. 깊이가 유효하고 box 크기와 목표 위치가 허용 범위에 들어와야 팔을 움직인다. [Appendix E](https://arxiv.org/pdf/2612.48327v1#page=26) · [Fig. 11](https://arxiv.org/pdf/2612.48327v1#page=27)

스크립트는 팔을 들어 올리고 열린 gripper를 포트 쪽으로 옮긴 뒤, 추정한 포트 윗면에서 8 cm 위까지 내린다. 여기서 π₀.₅가 제어권을 돌려받아 손을 닫고 포트를 들어 켜진 화구 위에 올려놓는다. 이 경로에서는 과제를 마쳤다. 위치를 잡는 데 쓴 step만큼 파지와 이동에 쓸 수 있는 시간은 줄었다.

아래 그림의 두 번째 과제에서는 노란 포트 두 개 중 하나가 이미 스토브 위에 있다. 손은 두 번째 포트의 손잡이를 잡기 좋은 위치까지 다가갔다. 그대로 두면 원래 policy가 두 포트를 모두 스토브에 올린다. PREGRASP로 손을 목표물 위로 다시 옮기면 마감 시점에도 두 번째 포트가 조리대에 남는다. 저자들은 두 장면을 설명용으로 따로 녹화했고 성능 표를 집계할 때는 제외했다. [Appendix R](https://arxiv.org/pdf/2612.48327v1#page=57) · [Fig. 19b](https://arxiv.org/pdf/2612.48327v1#page=59)

{% assign pots = page.figures[1] %}
{% include paper-figure.html figure=pots lang="ko" %}

[Amplified Visual State로 두 모카포트를 옮기는 장면](/paper/p/2612.16143/)과 나란히 보면 개입이 제어 과정의 어디에 들어가는지 잘 보인다. 그 실험에서는 영상에서 바뀌는 특징이 다음 행동에 더 큰 영향을 주도록 조절한다. 여기서는 스크립트가 simulation 속 손의 위치를 직접 바꾸고 파지를 policy에 맡긴다.

### 한 번 더 맡겼더니 스스로 성공한다면?

LIBERO-PRO는 기본 과제 40개에서 지시 표현, 물체의 속성, 물체의 위치 또는 과제 자체를 바꾼다. 저자들은 rollout 하나에서 checkpoint를 최대 세 곳 남긴다. 60 step마다 정기적으로 확인하고, 30 step 동안 손목의 시작점과 끝점 사이 거리가 1.5 cm 미만이면 정체를 뜻하는 **stall** 표시를 켠다. 적어도 80 step이 남아 있어야 한다. 두 조건이 겹치면 checkpoint 결과표에서는 정기 확인으로 분류한다. 실행 중 정체에 반응하는 규칙은 이때도 stall 표시를 읽는다. [§§3.3–3.5](https://arxiv.org/pdf/2612.48327v1#page=5) · [Table 5와 Algorithm 1](https://arxiv.org/pdf/2612.48327v1#page=18)

같은 지점에서 여러 행동을 시험할 수 있다. RETRY는 gripper를 열고 팔을 처음 자세로 돌린다. REPHRASE는 남은 episode 내내 지시 문구를 바꾼다. SUBGOAL은 LIBERO-PRO에서 최대 80 step 동안 짧은 중간 목표를 준다. PREGRASP는 목표를 정할 수 있어야 한다. 실제로 실행하지 못한 경우 그 지점은 PREGRASP의 시행 수에서 빠진다. 각 경로의 마감 시점은 원래대로 유지하고, policy가 행동을 뽑을 때 쓰는 난수열은 선택지와 반복 회차별로 나눈다. 한 지점에서 개입의 가치는 개입 후 과제를 마칠 확률에서 CONTINUE로 마칠 확률을 뺀 값이다. [Fig. 3과 Eq. 2](https://arxiv.org/pdf/2612.48327v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.48327v1#page=17)

채점 예로 첫 번째 CONTINUE는 실패했고 두 번째 CONTINUE와 두 번째 PREGRASP는 모두 성공했다고 하자. 첫 결과를 따라 이 지점은 실패 가능성이 큰 그룹에 들어간다. 개입 결과를 방금 본 실패와 비교하면 한 건을 살린 셈이다. 두 번째 CONTINUE를 기준으로 삼으면 양쪽이 모두 1점이므로 개입 효과는 0이다. 저자들은 그룹을 정하는 회차와 채점하는 회차를 바꿔 한 번 더 계산하고 두 결과를 평균한다. 순서를 바꾼 쪽에서는 이 지점이 성공 가능성이 큰 그룹에 들어간다. [Eqs. 3–5](https://arxiv.org/pdf/2612.48327v1#page=5)

결과가 엇갈려 추가 시행을 한 지점도 주 분석에서는 행동별 첫 두 번만 쓴다. 원래 성공한 rollout 일부를 덜 뽑은 영향은 가중치로 보정한다. 전체 지점에서 평균한 성공률 차이는 기준 회차를 바꿔도 같다. 대신 실패할 듯한 상태에서 얻은 이득과 성공할 듯한 상태에서 입은 손실의 추정치가 각각 달라진다. [Appendix I](https://arxiv.org/pdf/2612.48327v1#page=36)

### 개입하지 않는 선택은 어떻게 학습하나?

학습에는 기록한 반복 시행을 모두 쓴다. 같은 checkpoint에 있는 두 행동의 success rate가 0.5 이상 차이 나고, 앞선 행동이 실제로 더 나을 사후확률이 0.85 이상이면 preference pair로 묶는다. 각 행동의 성공확률에 독립적인 균등 사전분포를 두면 2회 중 2회 성공한 행동이 2회 모두 실패한 행동보다 나을 확률은 0.95다. 앞선 쪽이 CONTINUE라면 원래 policy에 맡기는 편이 낫다는 학습 예제가 된다. [Appendix B, Eqs. 8–10](https://arxiv.org/pdf/2612.48327v1#page=19)

저자들은 Qwen3.5-4B에 low-rank adapter를 붙이고 가중치를 적용한 direct preference optimization으로 학습한다. 우세한 행동의 likelihood를 높이는 항도 loss에 더한다. 각 후보를 표현하는 token들의 log probability를 더하고, adapter를 켰을 때의 합에서 껐을 때의 합을 뺀 값이 그 후보의 점수다. loss는 우세한 행동의 점수가 상대 행동보다 높아지는 방향으로 작용한다. 성공률 차이가 크고 우열이 확실한 쌍에 더 큰 가중치를 준다. 로봇을 움직이는 VLA는 계속 고정한다.

판단을 요청하면 supervisor는 현재 카메라 영상과 지시, 사용한 시간 비율, 실행한 action chunk 수, 최근 손의 움직임과 gripper 이력, 가능한 행동을 받는다. 개입 후보 중 최고점과 CONTINUE의 점수 차이가 별도 validation에서 정한 threshold를 넘어야 개입한다. 그대로 진행하면 다음 확인 시점에 새 관측을 볼 수 있다. 세 번 확인하거나 한 번 개입하면 남은 동작은 원래 policy가 맡는다.

LIBERO-PRO의 offline 지시 후보를 만들 때는 simulator가 제공하는 물체 상태를 참조할 수 있었다. 1,408쌍을 비교한 실행 실험에서는 지시 후보 생성기에 지시와 진행 상황을 적은 텍스트만 줬다. [Fig. 7](https://arxiv.org/pdf/2612.48327v1#page=9) · [Appendices A–B](https://arxiv.org/pdf/2612.48327v1#page=19)

{% assign supervisor = page.figures[2] %}
{% include paper-figure.html figure=supervisor lang="ko" %}

## 벤치마크에서 드러난 차이

### 잘못 개입하면 성공을 얼마나 놓칠까?

세 simulation에서 경로를 나눠 본 checkpoint는 총 3,110개다. 아래 표에서는 정체 시점에 팔을 처음 자세로 되돌리는 RETRY를 그대로 진행하는 CONTINUE와 비교한다. 마지막 열은 task success rate의 차이와 과제 단위 bootstrap으로 구한 95% 구간이다. 단위는 %p다. 주방 환경에서는 policy가 앞서 본 관측 이력도 복원한다. RoboTwin에서는 같은 seed로 장면을 다시 만든 뒤 checkpoint까지 이미 실행했던 동작을 재생한다. [Table 1](https://arxiv.org/pdf/2612.48327v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.48327v1#page=17) · [카메라 구성](https://arxiv.org/pdf/2612.48327v1#page=62)

| Simulation과 frozen policy | 카메라 | 정체 / 전체 지점 | 정체 시 CONTINUE | RETRY 효과 |
| --- | --- | ---: | ---: | ---: |
| [LIBERO-PRO 탁상 조작](https://arxiv.org/pdf/2612.48327v1#page=28) · π₀.₅ | 전방과 손목 | 425 / 1,739 | 26.9% | −9.4 (−15.7 ~ −3.0) |
| [RoboCasa365 주방](https://arxiv.org/pdf/2612.48327v1#page=28) · Xiaomi-Robotics-1 | 고정 2대와 손목 | 148 / 456 | 52.1% | −4.2 (−10.7 ~ +2.2) |
| [RoboTwin 2.0 양팔 조작](https://arxiv.org/pdf/2612.48327v1#page=41) · LingBot-VLA | 머리와 양쪽 손목 | 392 / 915 | 3.7% | +15.2 (+4.1 ~ +23.3) |

LIBERO-PRO에서 PREGRASP를 실행한 1,629곳을 보자. 새로 돌린 CONTINUE와 비교해 실패 가능성이 큰 그룹에서 9.0%p를 얻고 성공 가능성이 큰 그룹에서 38.3%p를 잃었다. 이 효과가 일정하다면 개입 대상으로 고른 지점 중 실패 가능성이 큰 그룹의 비율이 38.3 / (38.3 + 9.0), 약 81%를 넘어야 이득이다. 그룹을 정할 때 본 결과를 채점에 다시 쓰면 75.2%만 넘어도 되는 것처럼 보인다. [Eqs. 6–7](https://arxiv.org/pdf/2612.48327v1#page=6) · [Table 28](https://arxiv.org/pdf/2612.48327v1#page=37)

규칙이 골라낸 실패는 유독 고치기 어려울 수도 있다. PREGRASP가 실행된 정체 지점 385곳에서 그대로 진행하면 74%가 실패했다. 손을 옮겨 준 효과는 −2.4%p였고 95% 구간은 −8.3에서 +4.2%p였다. 양쪽에 똑같이 150 step을 더 주면 추정치는 +1.2%p로 바뀌고 구간은 −8.7에서 +11.3%p에 걸쳤다. 어느 조건에서도 정체 때 이 동작을 시키는 편이 낫다고 결론 내리기 어렵다. [§4.3](https://arxiv.org/pdf/2612.48327v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.48327v1#page=28)

{% assign effects = page.figures[3] %}
{% include paper-figure.html figure=effects lang="ko" %}

### RoboTwin에서 예상한 이득은 어디로 갔을까?

RoboTwin은 50 step 동안 양쪽 손목의 순변위가 각각 1.5 cm 미만이고 두 gripper의 상태도 그대로여야 정체로 본다. 이런 시점 중 PREGRASP를 실행한 206곳에서 성공률은 그대로 진행할 때보다 46.6%p 높았다. 이 이득의 93%가 두 과제에서 나왔다. 저자들은 이 추정에 쓰지 않은 과제 10개에서 과제당 기본 조건 100회, 무작위 조건 100회씩 별도 실험을 했다. 100 step 이상 경과하고 적어도 100 step이 남은 상태에서 처음 정체가 발생하면 한 번만 시도할 수 있었다. [§4.3](https://arxiv.org/pdf/2612.48327v1#page=8) · [Table 33](https://arxiv.org/pdf/2612.48327v1#page=41) · [Appendix V](https://arxiv.org/pdf/2612.48327v1#page=80)

규칙이 감지한 정체는 343건이었다. 머리 카메라로 물체를 찾고 목표물이 있는 쪽의 팔을 쓰기로 했다. 경로 계획에 실패한 경우가 149건, 모델이 box를 내놓지 못한 경우가 18건, 추정한 위치가 비현실적인 경우가 3건이었다. 이때는 두 번째 기회 없이 LingBot-VLA가 계속 움직였다. 결국 손을 옮긴 횟수는 173회다. 이 빈도에 앞서 구한 checkpoint 효과를 적용한 예측이 46.6 × 173 / 2,000 = 4.03%p다. [Appendix E](https://arxiv.org/pdf/2612.48327v1#page=27) · [Tables 77–78](https://arxiv.org/pdf/2612.48327v1#page=81)

PREGRASP를 실행한 173건과 같은 초기 조건에서 원래 policy는 157건 실패하고 16건 성공했다. 손을 옮겨 주자 실패 21건이 성공으로 바뀌고 성공 15건이 실패로 바뀌었다. 전체 2,000회에서 성공이 6건 늘어 성공률은 82.10%에서 82.40%로 0.30%p 올랐다. 과제 10개의 차이로 계산한 95% 구간은 −1.42에서 +2.02%p다. 전자레인지 문을 여는 과제만 보면 원래 성공한 103건을 기준으로 PREGRASP에서는 11건 줄고 RETRY에서는 19건 늘었다. [Table 77](https://arxiv.org/pdf/2612.48327v1#page=81) · [Table 78](https://arxiv.org/pdf/2612.48327v1#page=82)

{% assign first_stall = page.figures[4] %}
{% include paper-figure.html figure=first_stall lang="ko" %}

실제 실행 비율이 낮다는 점은 예측에 이미 반영돼 있다. 불확실한 부분은 새 과제에서 처음 만나는 정체에도 여러 checkpoint에서 측정한 효과가 그대로 나타날 것이라는 가정이다. 46.6%p라는 추정치의 원래 95% 구간도 3.3에서 69.7%p로 넓다. 양 끝에 실행 비율을 곱하면 예측 범위는 약 0.3에서 6.0%p가 된다. 각 시작점에서는 난수열도 하나씩만 썼다. 사후에 나눈 성공 전환과 실패 전환에는 다시 실행하기만 해도 생길 변화가 섞일 수 있다. [Appendix V](https://arxiv.org/pdf/2612.48327v1#page=82)

RoboCasa365에서는 아예 개입하지 않은 경우에도 결과가 뒤집혔다. 같은 시작점 2,500개에서 정체 시 팔을 되돌리는 규칙을 쓰자 실패 180건이 성공으로, 성공 199건이 실패로 바뀌었다. 이 중 성공으로 바뀐 109건과 실패로 바뀐 74건에서는 팔을 되돌린 적이 없었다. 원래 policy만 두 번 돌려도 293건의 결과가 달랐다. 전체 쌍을 세면 성공은 19건 줄었다(−0.76%p). 이 합계와 함께 실제 동작을 실행한 기록을 봐야 팔을 되돌리지도 않은 109건을 reset의 성과로 잘못 세지 않는다. [Tables 40과 43](https://arxiv.org/pdf/2612.48327v1#page=47)

### supervisor는 과제에 관해 무엇을 배웠을까?

LIBERO-PRO의 별도 실험에서는 adapter 네 개가 32개 과제 중 각자 24개를 학습했다. 초기 조건 2,048개마다 π₀.₅ 단독, 해당 과제를 학습한 supervisor와 함께, 해당 과제를 학습에서 뺀 supervisor와 함께 총 세 번 실행했다. 해당 과제를 학습한 쪽은 1,331회, 학습에서 뺀 쪽은 1,200회, π₀.₅ 단독은 1,250회 성공했다. 6.40%p는 두 supervisor 사이의 차이다(95% 구간 +2.61에서 +10.19%p). 해당 과제를 학습한 쪽이 π₀.₅ 단독 실행보다 얻은 이득은 3.96%p다. adapter를 바꾸면 학습 과제 여덟 개가 한꺼번에 바뀌므로 특정 과제 하나를 기억한 효과까지 분리하기는 어렵다. [Fig. 8](https://arxiv.org/pdf/2612.48327v1#page=10) · [Table 61](https://arxiv.org/pdf/2612.48327v1#page=66)

과제와 교란 유형이 같은 과거 시행의 결과를 표에 모아 두면 지금 영상을 판독하지 않고도 개입할 행동을 고를 수 있다. 별도 LIBERO-PRO 실험의 960개 시작점에서 이 lookup은 62.71%, 가중치를 고정한 Qwen에 접촉 여부를 물어볼 수 있는 gate는 63.65% 성공했다. 이 gate는 앞서 학습한 adapter를 쓰지 않았다. lookup보다 0.94%p 앞섰지만 95% 구간은 −0.62에서 +2.49%p에 걸쳤다. 두 controller는 판단 규칙도 달랐다. [Table 3](https://arxiv.org/pdf/2612.48327v1#page=11)

저자들은 영상의 역할을 따로 보려고 규칙을 단순화한 뒤 접촉을 판단하는 모델에 현재 영상이나 과제와 교란 유형이 같은 다른 episode의 영상을 줬다. 시작점 1,280개에서 현재 영상을 쓸 때의 차이는 −0.39%p였고 95% 구간은 −1.18에서 +0.40%p였다. 이 모델이 접촉을 판단할 때 현재 영상이 추가로 주는 이득은 불확실하다. 동작을 실행하는 로봇은 여전히 영상을 사용한다. [§6](https://arxiv.org/pdf/2612.48327v1#page=12) · [Table 70](https://arxiv.org/pdf/2612.48327v1#page=76)

## 추가 분석

손잡이 앞에서 로봇이 멈추는 실험이라면 필자는 첫 경보 때의 상태를 저장해 개입 없이 두 번 더 돌려 스스로 회복하는 빈도를 추정하고, 실제로 팔을 옮긴 횟수도 따로 남기겠다. [§7](https://arxiv.org/pdf/2612.48327v1#page=12)

**한계(저자).** LIBERO-PRO에서 CONTINUE로 끝난 전체 판단 과정의 소요 시간은 중앙값 15.36초였고 그동안 simulator는 멈췄다. 기다리는 사이에 물체가 움직이는 상황은 이 실험으로 알 수 없다. [Table 38](https://arxiv.org/pdf/2612.48327v1#page=45) · [§8](https://arxiv.org/pdf/2612.48327v1#page=13)

**확인 제안.** 같은 초기 조건에서 측정한 판단 시간만큼 한쪽은 simulation을 진행하고 다른 쪽은 멈춘 뒤, 선택한 접근 동작이 여전히 가능한 비율과 최종 성공 건수를 비교해 보자.

### 관련 논문

- [ReSET이 LIBERO-10의 경보 66건에서 개입으로 얻은 성공과 놓친 성공을 세는 방식](/paper/p/2612.24820/)
- [REGAIN이 복구 성공과 원래 policy로 제어권을 넘긴 뒤의 과제 완료를 구분하는 방법](/paper/p/2612.43849/)
