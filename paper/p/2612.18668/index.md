---
layout: paper-brief
nav_exclude: true
section: paper
title: "Thinker-RSI: A Self-Improving Agentic Harness for Humanoid Robot"
description: "Thinker-RSI went from 12/20 to 18/20 on two RoboDojo tasks. How much did revised checks add before the VLA and world model changed?"
paper_id: arxiv:2612.18668
permalink: /paper/p/2612.18668/
comment_id: paper-2612.18668
date: 2026-12-14
last_modified_at: 2026-12-18
published_on: 2026-12-11
language: en
comments: true
authors: ["Thinker Team", "Peng Gao", "Jichao Jiao", "Wenhao Li", "Chen Liao", "Daqin Luo", "Baiyu Pan", "Xiao Ren", "Jiyuan Wang", "Yiming Wang", "Xiongwei Zhao", "Yu Zheng"]
affiliations: ["UBTECH"]
venue: "arXiv preprint (cs.AI, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18668v1
aliases: ["Thinker-RSI", "Historical Memory Reuse", "Harness RSI", "Policy RSI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18668v1
  - label: Contributor roles
    url: https://arxiv.org/pdf/2612.18668v1#page=24
summary: "On two simulated RoboDojo tasks, Thinker-RSI went from 12/20 successes to 16/20 after revising its checks and recovery strategies, then to 18/20 after updating the action and prediction models. Both additional successes came from pouring balls into a vase."
summary_ko: "RoboDojo 시뮬레이션 두 과제에서 Thinker-RSI의 성공 횟수는 점검과 복구 절차를 고치자 20회 중 12회에서 16회로 늘었고, VLA와 world model까지 갱신하자 18회가 됐다. 마지막에 늘어난 두 건은 모두 꽃병에 공을 붓는 과제에서 나왔다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.dexterous-manipulation, contribution.method, contribution.system, system.rua, system.hierarchical-policy, agent.tool-use, agent.skill-library, agent.subgoal-planning, agent.episodic-memory, agent.self-verification, agent.replanning, agent.failure-recovery, goal.success-improvement, evalcoverage.multi-embodiment-evaluation]
featured_tags: [system.rua, agent.episodic-memory, agent.failure-recovery, family.wam, embodiment.humanoid]
conditions:
  - label: "RoboDojo · π₀.₅ alone on ten gripper tasks"
    source: "§4.2.1, Table 1, S1 + S0"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, action.gripper-command, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboDojo · direct GPT-6-Astra control"
    source: "§4.2.1, Table 1, S2 + S0"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, action.gripper-command, metric.success-rate]
  - label: "RoboDojo · GPT-6-Astra reviews π₀.₅ trajectories with current observations"
    source: "§4.2.1, Table 1, S2 + S1 + S0 without forecasts"
    tags: [methodrole.baseline, family.vlm, family.vla, modelname.pi0-5, evalenv.simulation, bench.robodojo, role.verifier, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · Thinker-WM predicts RGB at six time points per candidate"
    source: "§§3.3.1 and 4.2.1, Table 1, +WAM (RGB)"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.wam, taskgen.video-prediction, modality.rgb, role.verifier, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · RGB-D forecasts and variable execution prefixes before RSI"
    source: "§3.3.1, Eqs. 1–2, Figs. 4 and 9, §4.2.1, Tables 1–2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.vlm, family.wam, taskgen.video-prediction, modality.language, modality.rgb-d, cameraview.multi-view, armcount.bimanual, role.verifier, inference.reranking, execution.action-chunking, execution.receding-horizon, action.gripper-command, evalenv.simulation, bench.robodojo, task.handover, task.pouring, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
  - label: "RoboDojo · revised HMR checks for bowl stacking and ball pouring"
    source: "§3.2, Fig. 5A and Table 2, +Harness RSI"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.wam, mechanism.retrieval, evalenv.simulation, bench.robodojo, scenario.multi-stage, task.pouring, task.handover, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · Policy RSI trains π₀.₅ on verified subtask segments, then tests with Harness RSI"
    source: "§3.3.2, Eq. 3, Figs. 5–6 and 10, Table 2, last column"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, learning.supervised-learning, learning.imitation-learning, trainstage.fine-tuning, annotation.action-label, annotation.language-instruction, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, evalenv.simulation, bench.robodojo, task.pouring, task.handover, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · Policy RSI trains the WAM on executed actions and subsequent observations"
    source: "§3.3.2, Eq. 3 and Fig. 5B, component and closed-loop evaluation on p. 8"
    tags: [methodrole.proposed-method, family.wam, family.world-model, lineage.world-model, objective.forward-dynamics, taskgen.video-prediction, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, alignment.time-synchronized, evalenv.simulation, bench.robodojo, protocol.open-loop-prediction, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.training-target]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.training-target]
  - label: "RoboColiseum · trajectory review across five gripper tasks"
    source: "§4.2.1, Table 3, S2 + S1 + S0 without forecasts"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, role.verifier, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "RoboColiseum · R6 archive with RGB forecasts and a second archive retaining four HMR reruns"
    source: "§4.2.1, Table 3 and Appendix A, Table 14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.wam, family.vla, taskgen.video-prediction, modality.rgb, role.verifier, evalenv.simulation, evalcoverage.multi-task-evaluation, task.pouring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "DexJoCo · review of a single 24-step π₀.₅ proposal"
    source: "§4.2.2, Table 4, S2 + S1 + S0 without forecasts"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, sim.mujoco, bench.dexjoco, armmodel.franka-panda, eef.dexterous-hand, eefmodel.allegro-hand, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "DexJoCo · three proposals with RGB forecasts on three one-hand and three two-hand tasks"
    source: "§4.2.2, Table 4 and Fig. 11"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.wam, taskgen.video-prediction, inference.reranking, execution.receding-horizon, evalenv.simulation, sim.mujoco, bench.dexjoco, armmodel.franka-panda, eef.dexterous-hand, eefmodel.allegro-hand, task.button-pressing, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
  - label: "DexJoCo · HMR alone and with Drift-Aware Review on 21 previous failures"
    source: "§4.2.2, Table 5"
    tags: [methodrole.ablation, ablation.frozen-policy, evalenv.simulation, sim.mujoco, bench.dexjoco, armmodel.franka-panda, eef.dexterous-hand, eefmodel.allegro-hand, robust.recovery-trial, protocol.closed-loop-rollout, metric.recovery-rate]
  - label: "Walker C1 in MuJoCo · SONIC tracks whole-body IK or generated references without refinement"
    source: "§4.3.1, Table 6 and Fig. 13"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, embodiment.humanoid, action.joint-position, statistics.paired-trials, metric.pose-error]
  - label: "Walker C1 in MuJoCo · retargeted motion with arm IK refinement and SONIC tracking"
    source: "§§3.4.2–3.4.4 and 4.3.1, Figs. 7–8 and 13, Table 6"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, action.joint-position, inference.test-time-search, statistics.paired-trials, metric.pose-error]
  - label: "Walker C1 · XMovePick and box transport with retained experience in development"
    source: "§4.3.2, pp. 18–19, physical trial counts in text"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, task.mobile-manipulation, task.locomotion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Walker C1 · Thinker-VLA with SONIC, no S2 coordination"
    source: "§4.4.1, Table 10, S1 + S0"
    tags: [methodrole.baseline, family.vla, evalenv.real-robot, embodiment.humanoid, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Walker C1 · S2 checks object identity, order and tray occupancy and can switch to arm IK"
    source: "§§3.4.5 and 4.4.1, Tables 9–11, Figs. 14–16"
    tags: [methodrole.proposed-method, family.vla, family.vlm, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, action.cartesian-pose, action.joint-position, task.grasping, task.pick-and-place, role.verifier, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.proprioception, origin.measured, use.verifier-input]
  - label: "Cruzr S2 · wheeled dual-arm robot navigates to a fixture, seats a workpiece and releases"
    source: "§4.4.2, Tables 12–13 and Fig. 17"
    tags: [methodrole.proposed-method, family.vla, family.wam, family.vlm, taskgen.video-prediction, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, action.gripper-command, cameraview.multi-view, role.verifier, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
    sensors:
      - [cameraview.head-camera, origin.measured, use.verifier-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input]
      - [modality.proprioception, origin.measured, use.verifier-input]
figures:
  - image: /paper/p/2612.18668/images/architecture.webp
    alt:
      en: "S2 calls the S1 skill library, S0 controls the robot, and two feedback paths return to memory and model training."
      ko: "S2가 S1의 skill을 호출하고 S0가 실행한 뒤 기록이 메모리 수정과 모델 학습으로 이어진다."
    caption:
      en: "Read down the center for a single decision. The orange arrow carries revised checks to the agent. The blue arrow carries training examples back to its skills."
      ko: "가운데를 위에서 아래로 읽으면 한 번의 결정이 실행까지 이어진다. 주황색 화살표를 따라가면 에이전트의 점검 기준이, 파란색을 따라가면 skill을 학습할 데이터가 어디로 가는지 보인다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.18668v1#page=2
  - image: /paper/p/2612.18668/images/cup-handoff.webp
    alt:
      en: "Predicted RGB and depth during a cup handoff above the observed head and wrist views from the successful rollout."
      ko: "컵을 넘기는 동안 예측한 RGB와 depth가 위에, 실제 rollout의 머리와 양쪽 손목 영상이 아래에 있다."
    caption:
      en: "Compare the three views under +10 with the column at step 154. The +24 prediction extends past the point where the robot stops for another look."
      ko: "위쪽 +10의 머리·양쪽 손목 영상과 아래쪽 154스텝의 같은 카메라 영상을 대조하자. +24는 이번에 로봇이 멈추고 다시 관측한 시점보다 먼 미래를 보여준다."
    locator: "Fig. 9 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.18668v1#page=14
  - image: /paper/p/2612.18668/images/two-updates.webp
    alt:
      en: "Two continuations from a pair of stacked bowls supply verification rules, successful action segments and observations for prediction."
      ko: "그릇 두 개가 포개진 상태에서 갈라진 실패와 복구 기록이 점검 규칙, 성공한 동작 구간, 예측용 관측으로 쓰인다."
    caption:
      en: "Follow the shared start at step 247 into the two branches on the right. The WAM panel shows measured images at steps 442 and 462. These serve as evidence for training."
      ko: "왼쪽 247스텝에서 출발한 기록이 오른쪽 두 경로로 나뉜다. WAM 칸의 442·462스텝에는 학습 자료로 쓰는 실제 관측 영상을 표시했다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18668v1#page=7
  - image: /paper/p/2612.18668/images/policy-comparison.webp
    alt:
      en: "Original and fine-tuned policies stack bowls with different prompts and pour balls under shared subtask guidance."
      ko: "기존 policy와 fine-tuning한 policy가 그릇 쌓기에서는 다른 지시를, 공 붓기에서는 같은 하위 지시를 받는다."
    caption:
      en: "Check the prompt labels at left before comparing the final frames. Only panel B matches the subtask guidance and starts with the cup already held."
      ko: "오른쪽 마지막 장면을 비교하기 전에 왼쪽의 지시 조건을 보자. B에서만 두 policy가 같은 하위 지시를 받고 이미 컵을 쥔 채 시작한다."
    locator: "Fig. 10 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.18668v1#page=14
  - image: /paper/p/2612.18668/images/walker-recovery.webp
    alt:
      en: "Walker C1 releases a white distractor on the table, grasps the yellow toy and places it in the tray."
      ko: "Walker C1이 흰 물체를 테이블에 놓고 노란 장난감을 다시 집어 트레이로 옮긴다."
    caption:
      en: "The correction happens between panels b and d, before transport. The white distractor is still on the table when the yellow toy reaches the tray."
      ko: "b에서 d로 넘어갈 때 운반 전에 잘못 잡은 물체를 놓는다. 마지막 장면에서 노란 장난감은 트레이에, 흰 물체는 여전히 테이블 위에 있다."
    locator: "Fig. 15 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.18668v1#page=21
---

## At a Glance

- **Problem.** A robot can hand over a cup successfully and still spill its contents. An episode score gives little guidance about which decision to change.
- **Contribution.** Thinker-RSI reviews predicted motions, checks their effects on the robot and reuses the record in later attempts.
- **Novelty.** One update revises what the agent checks. A second teaches an action model from verified behavior and a world model from observed consequences, including failures.
- **Evidence.** On two simulated RoboDojo tasks, RGB-D review yielded 12/20 successes. Revised checks and recovery yielded 16/20, and adding model updates yielded 18/20.
- **Limitation.** The two-task comparison lacks a model-update-only condition. The physical Walker C1 comparison adds agent oversight and the option to correct arm motion.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### When should the robot look again?

At step 144 of a RoboDojo simulation, the left gripper is about to let go of a yellow cup. The right gripper must take its weight while keeping the balls inside. Moving toward the vase now would commit the robot to a transfer whose outcome it has yet to see. How much of the next motion should it execute before checking the grasp?

Thinker-RSI calls the software that coordinates this decision a **harness**. Its reasoning agent, S2, uses GPT-6-Astra to break a language instruction into subgoals and decide when to check progress. S1 holds the skills it can call. For this task, a vision-language-action model (VLA), π₀.₅, takes the current observation and instruction and proposes several sequences of arm and gripper commands. The real-time controller, S0, executes the approved commands and returns observations. S2 makes decisions at review points and leaves individual control cycles to S0. [§3.1](https://arxiv.org/pdf/2612.18668v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.18668v1#page=12)

For each of K candidates of length H, Thinker-WM takes the current camera observation and the proposed commands and predicts what the cameras would see. This use of a world action model (WAM) is called Action-to-Video. In RoboDojo, each candidate gets six forecast times, with either RGB alone or RGB and depth. S2 compares the predictions with the goal, current observations and retrieved experience. It picks a candidate and decides how many commands to run from the start of that sequence. This **prefix** may contain anywhere from 1 to H commands. It can also request new proposals, edit one and forecast it again, or switch skills. [Eqs. 1–2](https://arxiv.org/pdf/2612.18668v1#page=6)

In the handoff, the authors show forecasts 6, 10 and 24 steps ahead. S2 approves ten steps that keep the receiving arm almost still as the left gripper withdraws. At step 154, the head and wrist views confirm that the right gripper holds the cup and the balls are still inside. With the transfer verified, the robot can carry the cup to the vase. The rollout shows pouring at step 226 and success at step 290. Only the commands that ran, including any interrupted prefix, get paired with the observed outcome. [Handoff decisions](https://arxiv.org/pdf/2612.18668v1#page=13) · [Fig. 9](https://arxiv.org/pdf/2612.18668v1#page=14)

{% assign handoff = page.figures[1] %}
{% include paper-figure.html figure=handoff lang="en" %}

A different decision is possible at the same horizon. For bowl stacking, S2 reviews three candidates at step 264. The wrist forecasts show how the gripper would open. S2 picks the second candidate for its gradual release, approves all 24 commands and checks the placement at step 288 before withdrawing. Compare this with [JustRUA’s 20-step cap on a planned move](/paper/p/2611.16009/). A fixed cap limits how far a plan can run before the next observation. Here the agent can put that check near a particular event, such as a change of grip. [Fig. 4](https://arxiv.org/pdf/2612.18668v1#page=6) · [JustRUA, Fig. 5](https://arxiv.org/pdf/2611.16009v1#page=7)

### What should a failed attempt teach?

In another bowl-stacking example, two bowls are already in place at step 247. One continuation fails while carrying the third. A recovery from the same state ends with all three seated at step 530, with 1.50 mm of drift after release. This pair illustrates why the system keeps the starting state, executed actions and subsequent observations together. The authors call the process of using those records to revise the system for future episodes recursive self-improvement (RSI). [Fig. 5](https://arxiv.org/pdf/2612.18668v1#page=7)

**Harness RSI** updates Historical Memory Reuse (HMR), a store of checks, examples and the conditions under which they worked. S2 can retrieve a task-specific check for alignment before releasing a bowl, or a more general check that the object followed the gripper. After an episode it proposes revisions. For manipulation, a revision needs support from at least two layouts and more independent episodes in favor than against after disputed outcomes are resolved. General advice also needs evidence across tasks. Memory stays fixed throughout each evaluation batch. [§3.2](https://arxiv.org/pdf/2612.18668v1#page=4) · [Acceptance rule](https://arxiv.org/pdf/2612.18668v1#page=5)

**Policy RSI** uses different targets for the two models. A verified recovery can teach the VLA what to do. Its input is the segment’s initial observation and subtask instruction, optionally with visual cues. Its target is the executed action sequence. During alignment a box marks the moving bowl and a circle marks the opening below it. For release and arm return, the instruction comes without visual markers. The WAM takes the initial observation and executed commands as input and predicts the time-aligned observations that followed. A failed transport supplies a valid prediction target even though the VLA should avoid imitating it. [Eq. 3](https://arxiv.org/pdf/2612.18668v1#page=6) · [Figs. 5–6](https://arxiv.org/pdf/2612.18668v1#page=7)

{% assign updates = page.figures[2] %}
{% include paper-figure.html figure=updates lang="en" %}

A candidate VLA must improve subtask completion from matched starts. A candidate WAM must improve prediction against measured outcomes for the same actions. Each must also improve closed-loop task performance with the other model fixed before it can replace the current version. The paper specifies these targets and acceptance tests but gives no numerical loss weights or optimizer settings for reproducing the updates. [Model updates, p. 8](https://arxiv.org/pdf/2612.18668v1#page=8)

### Who holds the pose while the agent thinks?

For a low pickup, the robot can change its own reach by walking and lowering its pelvis. S2 uses calibrated depth, the target in the robot base frame and the arm workspace to choose an approach, heading and height. ARDY generates motion using those conditions and retrieved poses. GMR maps the human motion to the robot, then arm inverse kinematics (IK) refines the hand targets while preserving the lower-body reference. SONIC tracks the motion and holds its endpoint while S2 locates the object again. The system monitors drift, attitude and foot support during the wait. [Fig. 7](https://arxiv.org/pdf/2612.18668v1#page=9) · [§3.4.4](https://arxiv.org/pdf/2612.18668v1#page=10)

A whole-body VLA can also take images, robot state and a subgoal and generate latent actions. A decoder turns these into joint references. When S2 intervenes, it can switch just the arms to IK while SONIC continues to control the waist and legs. Local monitoring handles fast events such as hand closure and slip. The paper leaves the slip sensor and threshold unspecified. [Eqs. 4–5](https://arxiv.org/pdf/2612.18668v1#page=8) · [Eq. 6](https://arxiv.org/pdf/2612.18668v1#page=11)

## Evidence

### Where the last two successes came from

Across ten simulated RoboDojo gripper tasks, each configuration ran ten trials per task. With the same low-level controller, π₀.₅ alone succeeded in 25/100 trials and direct Astra control in 13/100. Having Astra review VLA trajectories yielded 29/100. Adding RGB forecasts yielded 33/100 and adding predicted depth brought that to 45/100, a gain of 12 percentage points over RGB. The limit was 60 Astra calls per episode plus each task’s execution budget. The authors then examined the two update loops on **two of those ten tasks**. [Table 1](https://arxiv.org/pdf/2612.18668v1#page=12)

| RoboDojo simulation · head and wrist views | RGB-D review | Add Harness RSI | Add Policy RSI as well |
| --- | --- | --- | --- |
| Stack three bowls | 7/10 | 9/10 | 9/10 |
| Pour balls into a vase | 5/10 | 7/10 | 9/10 |
| End-to-end success | 12/20 (60%) | 16/20 (80%) | 18/20 (90%) |
| Mean S2 calls per success | 27.42 | 20.00 | 21.00 |
| Mean S2 tokens per success | 1.40 million | 1.01 million | 0.58 million |

The revised checks and recovery strategies added two successes on each task. With Harness RSI already in place, both additional successes after the model updates came from pouring balls into the vase. Stacking held at 9/10. The gain of 10 percentage points therefore measures what the model changes added **given the revised harness**. Table 2 has no column for Policy RSI alone. The final column also uses one more call per success on average while spending fewer tokens. Those averages exclude failures, so the table cannot establish total cost per attempted episode. [Table 2](https://arxiv.org/pdf/2612.18668v1#page=13)

The paired illustrations show why matching the inputs matters. In the stacking example, the original policy stacks all three bowls but fails the arm-return check. The fine-tuned policy passes both checks with added subtask instructions and visual cues. In the pouring example, both start holding the cup and receive the same subtask guidance and vase-opening cue. Both return the cup upright, yet the original deposits zero balls and the fine-tuned policy deposits all seven. This pair isolates the difference in pouring more closely, while skipping the initial grasp and handoff. [Qualitative analysis](https://arxiv.org/pdf/2612.18668v1#page=13) · [Fig. 10](https://arxiv.org/pdf/2612.18668v1#page=14)

{% assign comparison = page.figures[3] %}
{% include paper-figure.html figure=comparison lang="en" %}

### What changes with the evaluation protocol?

| Setting | Comparison | Result |
| --- | --- | --- |
| Simulation · RoboColiseum, five gripper tasks, ten layouts each | Trajectory review vs. RGB forecasts in the R6 development archive | 7/50 vs. 16/50 successes. Keeping four higher-scoring HMR reruns raised the mean process score from 44.13% to 48.53% with success still at 16/50. [Table 3](https://arxiv.org/pdf/2612.18668v1#page=13) and [Table 14](https://arxiv.org/pdf/2612.18668v1#page=28) |
| Simulation · DexJoCo, Franka Panda arms with Allegro Hands in MuJoCo | One 24-step proposal vs. three with RGB forecasts and a variable prefix | Equal-weight mean success across six tasks rose from 55% to 65%. Mean wall time on successes rose from 10.3 to 48.1 minutes. [Table 4](https://arxiv.org/pdf/2612.18668v1#page=15) |
| Simulation · Walker C1 squats in MuJoCo, SONIC tracking | Generated reference vs. added arm IK, six targets with five paired initial perturbations each | Mean wrist reference error fell from 34.79 to 0.01 cm. Executed wrist error fell from 36.33 to 3.41 cm. Whole-body IK reached 2.11 cm but missed pelvis descent by 7.71 cm versus 1.84 cm with refinement. [Table 6](https://arxiv.org/pdf/2612.18668v1#page=18) |

DexJoCo pauses physics during S2 inference. The RGB condition used 100 Click Mouse trials and ten on each other task, while trajectory review used ten each. Pooling trials would give Click Mouse two thirds of the weight in the RGB result of 111/150 and only one sixth in the trajectory result of 33/60. Forecasting, candidate count and execution length all changed together.

In a separate rerun, the authors derived checks from 21 failures in the ten-seed protocol and froze them. With model weights and the review budget fixed, HMR recovered 7/21. Drift-Aware Review adds kinematic summaries and can trigger another review when forecasts diverge from measurements or control passes back early. Combined with HMR, it recovered 13/21. These were the very failures used to develop the checks. [§4.2.2](https://arxiv.org/pdf/2612.18668v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.18668v1#page=16)

### What counted as recovery on hardware?

On the physical UBTECH Walker C1, S2 sees camera images, proprioception and action acknowledgments. In one targeted grasp, the hand closes on a white distractor. S2 detects the mismatch before transport, releases it and redirects the hand toward the yellow toy. The white object stays on the table. Success requires the tray contents to stay inside after withdrawal and the robot to remain standing. Correcting the grasp within the trial counts as a recovered success. [Protocol](https://arxiv.org/pdf/2612.18668v1#page=19) · [Fig. 15](https://arxiv.org/pdf/2612.18668v1#page=21)

{% assign recovery = page.figures[4] %}
{% include paper-figure.html figure=recovery lang="en" %}

| Physical robot and task | Controller and observations | End-to-end result |
| --- | --- | --- |
| Walker C1 · occupied tray, targeted grasp, ordered placement | Thinker-VLA and SONIC vs. added S2 checks and access to arm IK | 3/20 → 12/20, 0/20 → 7/20 and 0/10 → 3/10. Ten of the 22 coordinated successes included recovery, five on targeted grasping. [Tables 9–10](https://arxiv.org/pdf/2612.18668v1#page=20) |
| Wheeled dual-arm Cruzr S2 · seat a part on a fixture | S2 checks head and wrist views and alignment forecasts. Both grippers already hold the part at the start. | 17/20 from varied starting positions with the full system. No separate baseline. [Fig. 17 and Table 13](https://arxiv.org/pdf/2612.18668v1#page=23) |

On Cruzr, the placement skill can finish with both grippers closed. S2 checks that the fixture supports the part, orders release through S0 and verifies separation before withdrawal. The part must then remain stationary. Most failures occurred during the transition from navigation to placement, when a residual pose error spoiled the fit. [§4.4.2](https://arxiv.org/pdf/2612.18668v1#page=22)

## Further Analysis

A useful design choice is to log exactly what ran between two observations, so a failed transfer can improve prediction and a verified correction can teach the next action.

**Limitation (authors).** In separate Walker development trials, the first two box carries failed and the next three succeeded, but experience carried over between attempts and there was no matched run without it. [§4.3.2](https://arxiv.org/pdf/2612.18668v1#page=19)

**Proposed check.** On fresh layouts of the RoboDojo pouring task, run the original and revised checks with both the original and updated models under the same call budget, then compare where the gains occur across grasp, handoff and pouring. [Table 2](https://arxiv.org/pdf/2612.18668v1#page=13)

### Related Papers

- [What 48 studies establish about recursive self-improvement](/paper/p/2612.06775/)
- [How RoboRSIBench tests whether practice transfers to a new task](/paper/p/2612.25122/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 컵을 잘 넘겨받고도 안에 든 공을 쏟을 수 있다. 과제 전체의 성공 여부만으로는 어느 동작을 고쳐야 하는지 알기 어렵다.
- **기여.** Thinker-RSI는 실행할 동작의 결과를 미리 검토하고 실제로 어떤 일이 벌어졌는지 확인한 뒤, 그 기록을 다음 시도에 활용한다.
- **핵심 설계.** 에이전트의 점검 기준을 고치는 한편, 검증된 동작으로 행동 모델을 학습하고 실패까지 포함한 실행 결과로 world model을 학습한다.
- **검증.** RoboDojo 시뮬레이션 두 과제에서 RGB-D 예측을 검토하면 12/20, 점검과 복구 절차를 고치면 16/20, 모델까지 갱신하면 18/20 성공했다.
- **한계.** 두 과제에서 모델만 갱신한 조건은 없다. 실물 Walker C1에서는 에이전트의 점검과 팔 동작을 보정하는 기능을 함께 추가해 비교했다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 언제 멈추고 다시 볼까?

RoboDojo 시뮬레이션의 144스텝에서 왼쪽 gripper가 노란 컵을 놓으려 한다. 오른쪽 gripper가 컵 무게를 받아내는 동안에도 공은 컵 안에 남아 있어야 한다. 이때 바로 꽃병 쪽으로 움직이면 컵이 제대로 넘어갔는지 확인하기 전에 운반을 시작하게 된다. 다음 동작을 어디까지 실행한 뒤 파지 상태를 다시 보는 편이 좋을까?

Thinker-RSI에서 이 판단과 실행을 연결하는 소프트웨어를 **harness**라고 부른다. 추론을 맡은 에이전트 S2는 GPT-6-Astra를 써서 언어 지시를 하위 목표로 나누고 진척을 확인할 시점을 정한다. S1에는 S2가 호출할 수 있는 skill이 모여 있다. 이 과제에서는 vision-language-action model(VLA)인 π₀.₅가 현재 관측과 지시를 받아 팔과 gripper를 움직일 명령 시퀀스를 여러 개 제안한다. 실시간 제어기 S0는 승인된 명령을 실행한 뒤 새 관측을 돌려준다. 제어 주기마다 명령을 실행하는 일은 S0가 맡고, S2는 검토가 필요한 시점에 개입한다. [§3.1](https://arxiv.org/pdf/2612.18668v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.18668v1#page=12)

각각 H개 명령으로 이루어진 후보 K개가 있다고 하자. Thinker-WM은 현재 카메라 영상과 후보 하나를 받아 그 명령대로 움직였을 때 각 카메라에 어떤 장면이 찍힐지 예측한다. 저자들은 world action model(WAM)을 이렇게 쓰는 방식을 Action-to-Video라고 부른다. RoboDojo에서는 후보마다 미래 여섯 시점의 영상을 예측한다. 실험 조건에 따라 RGB만 예측하거나 depth까지 함께 예측한다. S2는 현재 목표와 관측, 과거 기록에서 찾은 경험을 바탕으로 후보별 예측을 검토한다. 후보 하나를 고른 뒤 처음부터 몇 번째 명령까지 실행할지도 정한다. 이렇게 앞에서부터 잘라 낸 구간인 **prefix**에는 최소 1개, 최대 H개의 명령이 들어간다. 적합한 후보가 없으면 새 제안을 받거나, 일부를 고친 뒤 다시 예측하거나, 다른 skill을 부를 수 있다. [식 1–2](https://arxiv.org/pdf/2612.18668v1#page=6)

컵을 넘기는 사례에서 논문은 6·10·24스텝 뒤의 예측을 보여준다. S2는 컵을 받는 오른팔을 거의 움직이지 않은 채 왼쪽 gripper가 빠지기 시작하는 첫 10스텝을 승인한다. 154스텝에 머리와 양쪽 손목에서 다시 찍은 영상을 보면 오른쪽 gripper가 컵을 쥐고 있고 공도 컵 안에 남아 있다. 이제 인계가 끝났다고 판단하고 컵을 꽃병까지 옮길 수 있다. 226스텝에는 공을 붓는 장면이 보이고 290스텝에 성공한다. 관측 결과를 명령과 짝지어 기록할 때는 중간에 끊긴 동작도 실제로 실행한 부분까지만 남긴다. [인계 시점의 판단](https://arxiv.org/pdf/2612.18668v1#page=13) · [Fig. 9](https://arxiv.org/pdf/2612.18668v1#page=14)

{% assign handoff = page.figures[1] %}
{% include paper-figure.html figure=handoff lang="ko" %}

같은 24스텝 앞을 내다봐도 결정은 달라질 수 있다. 그릇 쌓기의 264스텝에서 S2는 세 가지 후보를 검토한다. 손목 시점의 예측을 보면 gripper가 열리는 방식에 차이가 있다. S2는 그릇을 서서히 놓는 두 번째 후보를 골라 24개 명령을 모두 실행하도록 승인하고, 288스텝에 그릇이 잘 놓였는지 확인한 뒤 팔을 뺀다. [JustRUA에서 계획한 동작을 최대 20스텝으로 제한한 방식](/paper/p/2611.16009/)과 비교해 볼 만하다. 상한을 고정하면 다음 관측까지 실행할 동작의 길이를 제한할 수 있다. Thinker-RSI에서는 컵을 받는 손이 바뀌는 순간처럼 확인이 필요한 사건에 맞춰 그 시점을 조절할 수 있다. [Fig. 4](https://arxiv.org/pdf/2612.18668v1#page=6) · [JustRUA Fig. 5](https://arxiv.org/pdf/2611.16009v1#page=7)

### 실패한 시도에서 무엇을 배울까?

또 다른 그릇 쌓기 사례를 보자. 247스텝에 그릇 두 개가 이미 포개져 있다. 여기서 한 번은 세 번째 그릇을 옮기다 실패했다. 같은 상태에서 다시 시작해 동작을 고쳤더니 530스텝에 세 그릇이 모두 포개졌고, 그릇을 놓은 뒤 움직인 거리는 1.50 mm였다. 출발 상태와 실행한 명령, 이후 관측을 함께 보관하면 점검 기준과 동작을 제안할 모델을 모두 고칠 수 있다. 저자들은 이렇게 실행 기록으로 다음 시도에 쓸 시스템을 갱신하는 과정을 recursive self-improvement(RSI)라고 부른다. [Fig. 5](https://arxiv.org/pdf/2612.18668v1#page=7)

**Harness RSI**는 어떤 조건에서 무슨 점검이 효과가 있었는지 사례와 함께 저장하는 Historical Memory Reuse(HMR)를 갱신한다. S2가 그릇을 놓기 전에 정렬을 확인하라는 과제별 지침을 꺼내 쓸 수도 있고, 물체가 gripper를 따라 움직이는지 보라는 더 일반적인 지침을 참고할 수도 있다. 한 에피소드가 끝나면 S2가 기록을 검토해 수정을 제안한다. 조작 과제에서는 적어도 두 가지 물체 배치에서 근거를 얻어야 한다. 판정이 엇갈린 사례를 정리한 뒤에도 독립적인 에피소드 중 수정안을 지지하는 건수가 반대하는 건수보다 많아야 한다. 일반 지침으로 쓰려면 여러 과제에서 확인해야 한다. 한 묶음의 평가를 진행하는 동안에는 메모리 버전을 고정한다. [§3.2](https://arxiv.org/pdf/2612.18668v1#page=4) · [수정안 채택 기준](https://arxiv.org/pdf/2612.18668v1#page=5)

**Policy RSI**에서는 두 모델에 서로 다른 정답을 준다. 복구에 성공한 구간은 VLA에 다음 동작을 가르칠 수 있다. 구간이 시작될 때의 관측과 하위 지시를 입력하고 필요하면 시각적 단서도 붙인다. 학습 목표는 실제로 실행해 성공한 명령 시퀀스다. 그릇을 맞출 때는 옮기는 그릇에 사각형을, 아래에서 받쳐 줄 그릇 입구에 원을 표시한다. 그릇을 놓고 팔을 원위치로 돌릴 때는 관측 영상에 별도 표시를 더하지 않고 지시문만 붙인다. WAM은 구간의 첫 관측과 실행한 명령을 입력받고, 시간 순서에 맞춰 짝지은 이후 관측을 예측하도록 학습한다. 세 번째 그릇을 운반하다가 실패한 동작은 VLA가 따라 할 이유가 없어도, 그 명령이 어떤 결과로 이어질지 WAM에 가르치는 데 쓸 수 있다. [식 3](https://arxiv.org/pdf/2612.18668v1#page=6) · [Figs. 5–6](https://arxiv.org/pdf/2612.18668v1#page=7)

{% assign updates = page.figures[2] %}
{% include paper-figure.html figure=updates lang="ko" %}

새 VLA 후보는 시작 상태를 맞췄을 때 하위 과제를 더 잘 끝내야 한다. WAM 후보는 똑같은 명령을 실행했을 때 관측된 결과를 더 정확히 예측해야 한다. 이 검사를 거친 뒤 상대 모델을 고정하고 과제 전체를 closed-loop로 실행한다. 개별 모델 평가와 전체 과제 평가가 모두 좋아져야 새 버전을 채택한다. 논문은 이 학습 목표와 채택 기준까지 설명하지만, 모델 갱신을 재현할 구체적인 loss 가중치와 optimizer 설정은 밝히지 않았다. [모델 갱신, p. 8](https://arxiv.org/pdf/2612.18668v1#page=8)

### 에이전트가 판단하는 동안 누가 자세를 유지할까?

낮은 물체를 집으려면 로봇이 앞으로 걷고 골반을 낮춰 손이 닿는 범위를 바꿀 수 있다. S2는 보정된 카메라와 depth로 로봇 베이스 좌표계에서 목표 위치를 구한다. 팔이 닿는 범위와 대조해 어디까지 다가가고 어느 쪽을 향할지, 골반은 얼마나 낮출지 정한다. ARDY가 이 조건과 과거 동작에서 찾은 자세를 바탕으로 모션을 생성하면 GMR이 사람의 움직임을 로봇에 맞게 변환한다. 이어 팔의 inverse kinematics(IK)로 하체 궤적을 유지하면서 손 위치를 보정한다. SONIC은 이 궤적을 추종하고 S2가 물체 위치를 다시 찾는 동안 마지막 자세를 유지한다. 기다리는 동안 몸이 밀린 거리와 기울기, 발이 몸을 안정적으로 지지하는지도 확인한다. [Fig. 7](https://arxiv.org/pdf/2612.18668v1#page=9) · [§3.4.4](https://arxiv.org/pdf/2612.18668v1#page=10)

전신 VLA에 영상과 로봇 상태, 하위 목표를 보내 움직임을 생성할 수도 있다. 이때 VLA가 내놓은 latent action을 decoder가 관절별 목표값으로 바꾼다. S2가 개입해 팔 제어만 IK로 전환해도 허리와 다리는 SONIC이 계속 제어한다. 손이 닫히거나 물체가 미끄러지는 등 빠르게 변하는 상태는 로컬 제어 단계에서 감시한다. 미끄러짐을 감지하는 센서와 판정 임계값은 논문에 명시되지 않았다. [식 4–5](https://arxiv.org/pdf/2612.18668v1#page=8) · [식 6](https://arxiv.org/pdf/2612.18668v1#page=11)

## 검증 결과

### 마지막에 늘어난 성공 두 건은 어디서 나왔나?

RoboDojo의 gripper 과제 10개를 각 조건에서 과제당 10회씩 시뮬레이션했다. 하위 제어기를 공통으로 쓰고 π₀.₅만 실행하면 25/100, Astra가 직접 명령을 만들면 13/100 성공했다. Astra가 VLA의 궤적을 검토하면 29/100, 여기에 RGB 예측을 추가하면 33/100, depth까지 예측하면 45/100이었다. RGB에서 RGB-D로 바꿨을 때의 차이는 12%p다. 에피소드마다 Astra 호출은 최대 60회였고 과제별 실행 한도도 적용했다. 이어서 두 가지 갱신 방법을 비교할 때는 **10개 중 두 과제**를 골랐다. [Table 1](https://arxiv.org/pdf/2612.18668v1#page=12)

| RoboDojo 시뮬레이션 · 머리와 손목 영상 | RGB-D 검토 | Harness RSI 추가 | Policy RSI까지 추가 |
| --- | --- | --- | --- |
| 그릇 세 개 쌓기 | 7/10 | 9/10 | 9/10 |
| 꽃병에 공 붓기 | 5/10 | 7/10 | 9/10 |
| 과제 전체 성공 | 12/20 (60%) | 16/20 (80%) | 18/20 (90%) |
| 성공한 에피소드당 평균 S2 호출 | 27.42회 | 20.00회 | 21.00회 |
| 성공한 에피소드당 평균 S2 토큰 | 140만 | 101만 | 58만 |

점검 기준과 복구 절차를 고치자 두 과제에서 성공이 각각 두 건씩 늘었다. Harness RSI를 이미 적용한 상태에서 모델을 갱신한 뒤 늘어난 성공 두 건은 모두 꽃병에 공을 붓는 과제에서 나왔다. 그릇 쌓기는 9/10으로 같았다. 따라서 마지막 10%p는 **점검 절차를 고친 뒤** 모델을 추가로 바꿨을 때의 차이다. Table 2에는 Policy RSI만 적용한 열이 없다. 또 마지막 열에서 성공한 에피소드당 S2 호출은 평균 한 번 늘었지만 토큰은 줄었다. 실패한 에피소드를 제외하고 계산했으므로 전체 시도에 든 평균 비용은 이 표로 알 수 없다. [Table 2](https://arxiv.org/pdf/2612.18668v1#page=13)

두 policy의 실행 장면을 보면 입력 조건을 맞추는 일이 왜 중요한지 알 수 있다. 그릇 쌓기에서 원래 policy도 세 그릇을 모두 쌓았지만 팔이 원위치로 돌아왔는지 확인하는 단계에서 탈락했다. Fine-tuning한 policy는 하위 지시와 시각적 단서까지 받아 두 기준을 모두 충족했다. 공 붓기에서는 두 policy가 이미 컵을 쥔 상태에서 같은 하위 지시와 꽃병 입구 표시를 받았다. 둘 다 마지막에는 컵을 똑바로 세웠지만 원래 policy가 넣은 공은 0개였고 fine-tuning한 policy는 7개를 모두 넣었다. 이 사례는 붓는 동작의 차이를 더 직접적으로 보여주지만 컵을 처음 집고 양손 사이에서 넘기는 단계는 건너뛴다. [실행 사례 해설](https://arxiv.org/pdf/2612.18668v1#page=13) · [Fig. 10](https://arxiv.org/pdf/2612.18668v1#page=14)

{% assign comparison = page.figures[3] %}
{% include paper-figure.html figure=comparison lang="ko" %}

### 평가 방식에 따라 무엇이 달라지나?

| 환경 | 비교 조건 | 결과 |
| --- | --- | --- |
| 시뮬레이션 · RoboColiseum, gripper 과제 5개에 각각 10가지 배치 | 궤적 검토와 RGB 예측을 쓴 R6 개발 기록 비교 | 7/50에서 16/50 성공으로 늘었다. HMR로 다시 시도해 점수가 더 높은 네 건을 남기자 과정 점수 평균은 44.13%에서 48.53%로 올랐지만 성공은 16/50으로 같았다. [Table 3](https://arxiv.org/pdf/2612.18668v1#page=13) · [Table 14](https://arxiv.org/pdf/2612.18668v1#page=28) |
| 시뮬레이션 · DexJoCo, MuJoCo에서 Franka Panda 팔과 Allegro Hand 사용 | 24스텝 후보 하나 검토와 RGB를 예측한 후보 세 개 중 실행할 구간을 고르는 방식 비교 | 여섯 과제에 같은 가중치를 준 평균 성공률은 55%에서 65%로 올랐다. 성공한 에피소드의 평균 소요 시간은 10.3분에서 48.1분으로 늘었다. [Table 4](https://arxiv.org/pdf/2612.18668v1#page=15) |
| 시뮬레이션 · MuJoCo에서 Walker C1 스쿼트, SONIC으로 추종 | 생성한 궤적에 팔 IK를 적용하기 전후 비교. 목표 여섯 가지마다 같은 초기 상태 변화 다섯 가지 적용 | 손목의 평균 위치 오차가 목표 궤적에서는 34.79→0.01 cm, 실행 후에는 36.33→3.41 cm로 줄었다. 전신 IK의 실행 오차는 2.11 cm로 더 작았지만 골반을 낮춘 거리의 오차는 7.71 cm로 보정한 방식의 1.84 cm보다 컸다. [Table 6](https://arxiv.org/pdf/2612.18668v1#page=18) |

DexJoCo는 S2가 추론하는 동안 물리 시뮬레이션을 멈춘다. RGB 예측을 쓰면 Click Mouse만 100회, 다른 과제는 10회씩 실행했다. 궤적만 검토할 때는 모두 10회씩 실행했다. 시행 수를 단순히 합치면 Click Mouse가 RGB 예측 결과 111/150에서는 전체 시도의 3분의 2를, 궤적 검토 결과 33/60에서는 6분의 1만 차지한다. 또 두 조건은 미래 영상 예측과 후보 수, 실행 길이가 함께 바뀌었다.

별도의 재시도 실험에서는 10개 seed로 평가한 기록 중 실패한 21건에서 점검 기준을 만들어 고정했다. 모델 가중치와 검토 횟수 한도를 유지한 채 HMR을 쓰면 7/21을 복구했다. Drift-Aware Review는 움직임을 요약한 정보를 제공하고 예측과 실제 움직임이 어긋나거나 제어권이 일찍 넘어갈 때 추가 검토를 요청할 수 있다. HMR과 함께 쓰면 13/21을 복구했다. 점검 기준을 만드는 데 썼던 실패 사례를 그대로 다시 시도한 결과다. [§4.2.2](https://arxiv.org/pdf/2612.18668v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.18668v1#page=16)

### 실물에서 복구 성공을 어떻게 셌나?

실물 UBTECH Walker C1에서 S2는 카메라 영상과 로봇의 내부 상태, 명령 수행 여부를 확인한다. 지시한 물체를 집는 과제에서 손이 흰 물체를 잘못 잡았다. S2는 운반하기 전에 목표와 다르다는 것을 확인하고 흰 물체를 놓은 뒤 노란 장난감 쪽으로 손을 다시 보냈다. 흰 물체는 테이블에 남았다. 성공하려면 손을 뺀 뒤에도 트레이 안에 물체가 모두 남아 있고 로봇이 줄곧 선 채로 균형을 유지해야 한다. 같은 시행 안에서 오류를 고쳐 과제를 끝내면 복구 성공으로 센다. [평가 기준](https://arxiv.org/pdf/2612.18668v1#page=19) · [Fig. 15](https://arxiv.org/pdf/2612.18668v1#page=21)

{% assign recovery = page.figures[4] %}
{% include paper-figure.html figure=recovery lang="ko" %}

| 실물 로봇과 과제 | 제어 방식과 관측 | 과제 전체 결과 |
| --- | --- | --- |
| Walker C1 · 물체가 든 트레이에 놓기, 지정 물체 집기, 순서대로 놓기 | Thinker-VLA와 SONIC을 사용한 조건에 S2의 점검과 팔 IK 전환을 추가 | 각각 3/20 → 12/20, 0/20 → 7/20, 0/10 → 3/10. S2를 쓴 조건에서 성공한 22건 중 10건이 복구를 거쳤고 그중 5건은 지정 물체 집기였다. [Tables 9–10](https://arxiv.org/pdf/2612.18668v1#page=20) |
| 바퀴식 양팔 로봇 Cruzr S2 · 고정구에 부품 안착 | 양쪽 gripper가 이미 부품을 쥔 상태로 시작한다. S2는 머리·손목 영상과 정렬 상태 예측을 검토한다. | 출발 위치를 바꿔 가며 전체 시스템으로 17/20 성공했다. 별도 대조군은 없다. [Fig. 17과 Table 13](https://arxiv.org/pdf/2612.18668v1#page=23) |

Cruzr에서는 부품을 올려놓는 skill이 끝나도 양쪽 gripper가 닫혀 있을 수 있다. S2는 고정구가 부품을 받치고 있는지 확인한 뒤 S0에 손을 열라고 지시한다. 손과 부품이 떨어진 것을 확인하고 나서 팔을 뺀다. 그 뒤에도 부품이 움직이지 않아야 한다. 실패는 주로 주행을 마치고 부품을 올려놓을 때 발생했다. 이때 남은 위치나 방향 오차 때문에 부품이 제대로 맞지 않았다. [§4.4.2](https://arxiv.org/pdf/2612.18668v1#page=22)

## 추가 분석

두 관측 사이에 실제로 실행한 명령을 정확히 남기는 설계를 참고할 만하다. 그러면 인계에 실패한 기록으로 결과를 예측하는 법을 가르치고, 복구를 검증한 구간으로 다음 동작을 가르칠 수 있다.

**한계(저자).** 별도의 Walker 상자 운반 개발 실험에서 처음 두 번은 실패하고 다음 세 번은 성공했지만, 이전의 경험이 다음 시도로 넘어갔고 경험을 쓰지 않는 대조군은 없었다. [§4.3.2](https://arxiv.org/pdf/2612.18668v1#page=19)

**확인 제안.** RoboDojo 공 붓기 과제에서 처음 보는 물체 배치를 사용해 기존·수정 점검 기준과 갱신 전후 모델을 조합한 네 조건에 같은 호출 한도를 적용하고, 파지·인계·붓기 중 어느 단계에서 성공이 늘어나는지 비교해 보자. [Table 2](https://arxiv.org/pdf/2612.18668v1#page=13)

### 관련 논문

- [로봇의 재귀적 자기 개선을 다룬 48개 연구가 입증한 범위](/paper/p/2612.06775/)
- [RoboRSIBench가 연습의 효과를 다른 과제에서 검증하는 방법](/paper/p/2612.25122/)
