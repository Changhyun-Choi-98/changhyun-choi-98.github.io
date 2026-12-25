---
layout: paper-brief
nav_exclude: true
section: paper
title: "When Should Robot-Use Agents Forget?"
description: "In simulated LIBERO, Anchor Preemption clears a robot agent's dialogue when vision detects a grasp slip. Recovery rose from 12.1% to 64.3%, against 15.0% for stopping alone."
paper_id: arxiv:2612.41181
permalink: /paper/p/2612.41181/
comment_id: paper-2612.41181
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Yi Zhang", "Linseng Zhang", "Xiqiao Xiong", "Xiang Fan", "Hongwei Du"]
affiliations: ["Harbin Institute of Technology, Shenzhen", "University of Science and Technology of China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41181v1
aliases: ["Anchor Preemption", "Pure-Visual Anchor Preemption", "counterfactual post-grasp branching", "RUA-Forget", "Fast-RUA 4B-RL", "CaPtain-4B", "stale dialogue", "selective forgetting"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41181v1
summary: "A robot agent that remembers “grasp confirmed” carries an empty gripper to the basket after the object slips, and one that forgets drops objects it still holds. In simulated LIBERO, clearing the dialogue only when frozen vision detects the slip raised recovery from 12.1% to 64.3%, while success on normal episodes moved from 79.7% to 79.3%."
summary_ko: "“파지 확인”을 기억하는 로봇 agent는 물체가 미끄러진 뒤에도 빈 gripper를 바구니로 옮기고, 그 기억을 지운 agent는 쥐고 있던 물체를 놓아 버린다. LIBERO simulation에서 frozen vision이 낙하를 감지했을 때만 dialogue를 지우자 회복률이 12.1%에서 64.3%로 올랐고, 정상 episode의 success rate는 79.7%에서 79.3%가 됐다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, topic.embodied-ai, contribution.audit, contribution.empirical-analysis, contribution.method, artifact.evaluation-protocol, artifact.controller, family.vlm, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.episodic-memory, agent.failure-recovery, audittarget.model-audit, issue.metric-validity, issue.prompt-sensitivity, goal.robustness, goal.success-improvement]
featured_tags: [system.rua, agent.episodic-memory, probe.counterfactual-test, topic.failure-detection, bench.libero]
conditions:
  - label: "LIBERO simulation · Fast-RUA 4B-RL · four-way post-grasp branching on 140 prospective prefixes with standard, displaced and physics-driven drops"
    source: "Figs. 1–2, §§2.1–2.3, Table 1, Algorithm 1 and Appendix Tables 17–18, 20–23 and 25, pp. 1–4, 19–23"
    tags: [evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, action.policy-code, action.gripper-command, task.pick-and-place, task.grasping, task.regrasping, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.counterfactual-test, probe.controlled-ablation, robust.object-perturbation, robust.recovery-trial, exposure.held-out, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, statistics.multiple-seeds, metric.success-rate, metric.recovery-rate, auditoutcome.failure-mode, auditoutcome.sensitivity]
    sensors: &policy_inputs
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "LIBERO simulation · training the audited Fast-RUA 4B-RL from 4B-SFT with online GRPO on static and relocation scenes, three seeds and a frozen vision tower"
    source: "Appendix A and Tables 13–15, pp. 17–18"
    tags: [evalenv.simulation, bench.libero, learning.online-rl, trainstage.post-training, adapt.frozen-backbone, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, statistics.multiple-seeds, statistics.standard-deviation, repro.seeds, repro.hyperparameters, metric.success-rate]
  - label: "LIBERO simulation · off-the-shelf Fast-RUA 9B-SFT, 27B-SFT and 27B-RL · the same four-way branching on each policy's own prefixes"
    source: "Table 1, §2.4 and Appendix Tables 22–23, pp. 4, 22"
    tags: [evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, action.policy-code, protocol.closed-loop-rollout, protocol.automated-scoring, probe.counterfactual-test, robust.object-perturbation, robust.recovery-trial, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate, auditoutcome.failure-mode]
    sensors: *policy_inputs
  - label: "LIBERO simulation · CaPtain-4B · four-way branching on states 0–3 and official held-out states 11–16, with a 21-task equal-weight comparison against Fast-RUA"
    source: "Tables 1–3, §2.4 and Appendix Tables 21–24 and 26, pp. 4–5, 21–24"
    tags: [evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, action.policy-code, protocol.closed-loop-rollout, protocol.automated-scoring, probe.counterfactual-test, probe.matched-baseline, robust.object-perturbation, robust.recovery-trial, exposure.seen, exposure.held-out, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate, auditoutcome.performance-gap]
    sensors: *policy_inputs
  - label: "LIBERO simulation · Fast-RUA 4B-RL and 27B-RL · context edits on dropped grasps and partial memory edits on 58 development prefixes"
    source: "Table 4, Fig. 4a, §3.1 and Appendix Tables 20 and 27–29, pp. 5–7, 21, 25–26"
    tags: [evalenv.simulation, bench.libero, probe.controlled-ablation, probe.input-perturbation, probe.error-analysis, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate, auditoutcome.failure-mode]
  - label: "LIBERO-MAX event suites in simulation · off-the-shelf Fast-RUA 4B/9B/27B-SFT and 27B-RL · retain versus clear after 140 object or receptacle relocations, with 120 non-geometric controls for 4B-SFT"
    source: "Fig. 4b–c, Table 5 and Appendix Tables 29–30, pp. 6–7, 26"
    tags: [evalenv.simulation, protocol.closed-loop-rollout, probe.counterfactual-test, robust.object-perturbation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "LIBERO simulation frames · binary holding prompt with no history, neutral history or the original dialogue, and multi-step VLM judges, on Fast-RUA 4B-RL, 27B-RL and CaPtain-4B"
    source: "Fig. 5a–b, Tables 6–7, §3.2 and Appendix D.2, Tables 31–32, pp. 7–8, 27"
    tags: [evalenv.simulation, bench.libero, protocol.offline-evaluation, agent.self-verification, role.verifier, taskgen.classification, probe.controlled-ablation, probe.counterfactual-test, dataunit.image-pair, alignment.paired, statistics.confidence-interval, metric.latency, auditoutcome.sensitivity, auditoutcome.failure-mode]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.verifier-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.verifier-input]
  - label: "LIBERO simulation frames · L2-regularized linear probes on frozen vision-merger features, single-frame and anchor-delta readouts"
    source: "Fig. 5c, Tables 7 and 9, §§3.2 and 4.1, Table 15 and Appendix Tables 33–34, pp. 7–9, 18, 28"
    tags: [evalenv.simulation, bench.libero, protocol.offline-evaluation, role.verifier, taskgen.representation-probing, taskgen.classification, adapt.frozen-backbone, learning.supervised-learning, datasource.simulation-data, collectionmethod.scripted-collection, dataunit.frame, exposure.held-out, metric.latency]
    sensors: &probe_inputs
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.verifier-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.verifier-input, stage.training-and-inference]
  - label: "LIBERO simulation · Fast-RUA 4B-RL · forced clearing delays of 0, 15, 30 and 45 control steps with step-budget compensation on 140 dropped prefixes"
    source: "Table 8, §3.3 and Appendix Table 35, pp. 8, 29"
    tags: [evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate, metric.recovery-rate]
  - label: "LIBERO simulation · Anchor Preemption on frozen Fast-RUA 4B-RL · anchor-delta check every 12 control steps, halt and dialogue clear on 140 scheduled slips and 300 controls"
    source: "Fig. 3, Eq. 5, §§4.1–4.3, Table 10, Figs. 6–7, Algorithm 2 and Appendix Tables 36–39 and 45, pp. 6, 9–11, 30–32, 36"
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, role.verifier, execution.event-triggered-control, execution.closed-loop, agent.replanning, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, action.policy-code, task.pick-and-place, task.regrasping, robust.object-perturbation, robust.recovery-trial, exposure.held-out, protocol.closed-loop-rollout, protocol.automated-scoring, probe.error-analysis, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, statistics.multiple-seeds, metric.success-rate, metric.recovery-rate, metric.latency]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, use.verifier-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, use.verifier-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, use.verifier-input]
  - label: "LIBERO simulation · same 4B-RL slips · monitor only, telemetry warning and single-frame probe triggers"
    source: "Table 10, §§4.2–4.3 and Appendix Tables 37–38, pp. 9–10, 31–32"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.recovery-rate]
  - label: "LIBERO simulation · same 4B-RL slips · halt without clearing at the same trigger and anchor-delta checks only at turn boundaries"
    source: "Table 10, Fig. 6, §4.2 and Appendix Tables 37–38 and 41, pp. 9–10, 31–33"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate]
  - label: "LIBERO simulation · frozen Anchor Preemption on 4B-RL · random-phase physics drops and blind initial states 43–45"
    source: "Table 11, §4.4 and Appendix Tables 41–43, pp. 11–12, 33–35"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, exposure.held-out, heldfrom.evaluation-only-split, robust.object-perturbation, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate]
  - label: "LIBERO simulation · zero-shot Pure-Visual Anchor Preemption with the 4B-RL probe and thresholds on Fast-RUA 27B-RL and CaPtain-4B"
    source: "Table 12 and Appendix Table 44, pp. 12, 35"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, exposure.zero-shot, adapt.frozen-backbone, role.verifier, execution.event-triggered-control, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.recovery-rate]
    sensors: *probe_inputs
figures:
  - image: /paper/p/2612.41181/images/rua-forget-fig1-dialogue-dilemma.png
    alt:
      en: "One grasped milk carton continued four ways, with the dialogue kept or cleared and the grasp intact or silently slipped."
      ko: "우유갑을 쥔 한 시점에서 dialogue를 유지하거나 지우고 파지가 유지되거나 풀린 네 가지 실행."
    caption:
      en: "Read each panel from the shared cutpoint on the left. With the grasp intact (a), keeping the dialogue ends in the basket and clearing it ends with the milk released. After a silent slip (b), the two outcomes swap."
      ko: "각 패널을 왼쪽의 같은 cutpoint에서부터 읽는다. 파지가 유지된 (a)에서는 dialogue를 유지하면 바구니에 넣고, 지우면 우유를 놓아 버린다. 조용히 미끄러진 (b)에서는 두 결과가 뒤바뀐다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.41181v1#page=1
  - image: /paper/p/2612.41181/images/rua-forget-fig5-biased-visual-checks.png
    alt:
      en: "Drop detection by a prompted check under three history conditions, prompted scores for 27B-RL, and a histogram of frozen-vision anchor differences for 4B-RL."
      ko: "세 가지 history 조건에서 prompt로 물은 낙하 감지율, 27B-RL의 prompt 점수, 4B-RL frozen vision의 anchor 대비 점수 차 분포."
    caption:
      en: "In (a), compare the bar for the original dialogue with the bars to its left for each model. In (b), both means drop below zero under the original dialogue while the gap between them remains. In (c), the dashed line is the threshold, with 137 of 140 dropped frames to its right and no intact frame."
      ko: "(a)에서는 모델마다 원래 dialogue의 막대를 왼쪽 막대들과 비교한다. (b)에서는 원래 dialogue를 붙이면 두 평균이 모두 0 아래로 내려가지만 둘의 간격은 그대로다. (c)의 점선은 threshold이고, Dropped 영상 140개 중 137개가 오른쪽에 있으며 Intact 영상은 하나도 넘지 않는다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.41181v1#page=7
  - image: /paper/p/2612.41181/images/rua-forget-fig3-anchor-preemption.png
    alt:
      en: "Three diagnostic findings on 4B-RL beside the Anchor Preemption loop, which caches a score at the confirmed grasp, polls every 12 steps, then halts, refreshes both views and clears the dialogue."
      ko: "4B-RL의 세 가지 진단 결과와 Anchor Preemption의 흐름. 파지 확인 때 점수를 저장하고 12 step마다 검사한 뒤 동작을 멈추고 두 영상을 갱신하며 dialogue를 지운다."
    caption:
      en: "Match the numbered findings on the left with the same numbers on the right. The frame from the confirmed grasp and the frame polled in motion both pass through the frozen vision probe, and only the Yes branch halts the motion and clears the dialogue."
      ko: "왼쪽의 번호가 붙은 진단을 오른쪽의 같은 번호와 짝지어 본다. 파지 확인 때의 영상과 동작 중에 읽은 영상이 모두 frozen vision probe를 거치고, Yes 분기에서만 동작을 멈추고 dialogue를 지운다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.41181v1#page=6
  - image: /paper/p/2612.41181/images/rua-forget-fig7-slip-rollouts.png
    alt:
      en: "Paired rollouts after a slip on a soup can task and a black bowl task, each shown under monitor-only execution and under Anchor Preemption with code excerpts."
      ko: "수프 캔 과제와 검은 그릇 과제에서 낙하 뒤의 실행을 monitor only와 Anchor Preemption으로 짝지어 보여 주는 장면과 코드 발췌."
    caption:
      en: "Read each pair of rows left to right from the same slip. In Case 1 the monitor-only run reaches the basket empty at step 143 and lifts the can at step 260, while Anchor Preemption halts at step 100 and lifts it at step 183. The right column lists the code and control events behind each frame."
      ko: "짝을 이룬 두 행을 같은 낙하 시점에서 왼쪽부터 읽는다. Case 1에서 monitor only는 step 143에 빈 gripper로 바구니에 도착하고 step 260에야 캔을 들어 올린다. Anchor Preemption은 step 100에 멈추고 step 183에 캔을 들어 올린다. 오른쪽 열은 각 장면에 해당하는 코드와 제어 event다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.41181v1#page=11
  - image: /paper/p/2612.41181/images/rua-forget-fig6-clearing-delay.png
    alt:
      en: "Recovery against forced clearing delay with budget-restored points, and the cumulative share of slips cleared over time for in-motion and turn-boundary checks."
      ko: "강제로 준 삭제 지연에 따른 회복률과 step을 돌려준 경우의 값, 그리고 동작 중 검사와 turn 사이 검사에서 시간에 따라 dialogue가 지워진 낙하의 누적 비율."
    caption:
      en: "In (a), the black line is recovery when the clear is forced at a set delay, the triangles restore the elapsed steps and the two diamonds place each online controller at its mean delay. In (b), compare how fast each curve rises inside the shaded early window."
      ko: "(a)의 검은 선은 정해진 지연 뒤에 dialogue를 지웠을 때의 회복률이고, 삼각형은 지난 step을 돌려준 경우이며, 두 마름모는 각 online controller를 평균 지연 위치에 표시한 것이다. (b)에서는 색칠된 초기 구간 안에서 두 곡선이 얼마나 빨리 오르는지 비교한다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.41181v1#page=10
---

## At a Glance

- **Problem.** A robot-use agent keeps its earlier turns in the prompt. When a grasped object slips, records such as “grasp confirmed” stay there, and overall success cannot show whether that history helped or hurt.
- **Contribution.** The authors fork one post-grasp moment into four continuations, with the object dropped or still held and the dialogue kept or cleared, and measure what forgetting does in each physical state.
- **Novelty.** Both dialogue branches restart from the same simulator snapshot, Python workspace, step budget and freshly captured observation card, so only the conversation differs. A probe on frozen vision features then decides when to clear during motion.
- **Evidence.** Across 131 such forks in LIBERO with physics-driven drops, clearing raised Fast-RUA 4B-RL recovery from 18.3% to 62.6% and cut intact-grasp success from 86.3% to 44.3%. Online, Anchor Preemption lifted recovery on 140 slip episodes from 12.1% to 64.3%.
- **Limitation.** Every result comes from simulated LIBERO with slips injected by the evaluator. The controller detected all 131 injected slips on its main split, yet 46 of those episodes still ran out of steps.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### What does the agent see after the slip?

A robot-use agent (RUA) is a vision-language model that controls a robot by writing code, one turn at a time. In this paper every turn delivers synchronized external and wrist RGB images along with public telemetry, namely the end-effector pose, the gripper width and a holding flag. The code runs in a Python workspace that persists across turns, and the conversation accumulates the images, plans and execution receipts of every earlier turn. The audit covers two such families on all four LIBERO suites, simulated in robosuite and MuJoCo. One is [Fast-RUA, which keeps measured targets in a persistent Python session](/paper/p/2612.06021/). The authors test its off-the-shelf checkpoints from 4B to 27B, whose names mark the training stage as SFT for supervised fine-tuning or RL for reinforcement learning, and a 4B policy that they trained further with RL on static scenes and on scenes where the target or the receptacle is relocated, with no simulated slips in training. This 4B-RL policy is the main subject. The other family is CaPtain-4B. [§2.2](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.41181v1#page=17)

The unit of the audit is a prefix, one episode executed up to the cutpoint where the fork is made. Follow the prefix that the authors print as their representative example, from LIBERO-Object: “Pick the orange juice and place it in the basket.” The 4B-RL policy first runs the task normally while the harness logs the simulator, the Python kernel and the dialogue at each turn. The cutpoint is then chosen by fixed rules before any intervention runs. Among other gates, a grasp must be confirmed, public telemetry must report `holding=True`, the object must be lifted at least 4 cm and at least 60 control steps must remain. In this example the cut falls after turn 3. By then the dialogue contains five earlier images, the code the agent wrote and a tool receipt recording `holding=True`. [Algorithm 1](https://arxiv.org/pdf/2612.41181v1#page=19) · [Tables 18](https://arxiv.org/pdf/2612.41181v1#page=20) [and 20](https://arxiv.org/pdf/2612.41181v1#page=21)

From that snapshot the harness creates two physical branches. In the Intact branch nothing changes. In the Dropped branch the object leaves the gripper and settles on the table 6–10 cm from where it was held. The drop consumes zero control steps and leaves the robot joints, the gripper width and the public telemetry byte-identical. It is accepted only if more than 80 pixels of the object stay visible, the object comes to rest and it touches no part of the robot. Nothing in the robot’s own state reports the slip. The harness then captures one fresh observation card per branch, holding two new camera views and the `robot.state()` readout. In the Dropped branch that readout still says `holding=True` while both images show empty fingers. [§2.1](https://arxiv.org/pdf/2612.41181v1#page=3) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20)

Each physical branch is then restored twice. Retain sends the system and task prompt, the three earlier turns with their images, and the card. Clear sends the system and task prompt and the same card with zero earlier turns. The simulator state, the Python variables, the remaining step budget and the decoding seeds are identical in both, so the conversation is the only difference. Fresher images cannot explain a gap between Retain and Clear, because both read the same card. [Algorithm 1](https://arxiv.org/pdf/2612.41181v1#page=19) · [Table 20](https://arxiv.org/pdf/2612.41181v1#page=21)

Fixed rules applied to the execution traces score what happens next, with no manual labels. Across the 140 eligible 4B-RL prefixes, the first physical action of the retained agent was a closed-gripper move toward the goal in 92.1% of dropped runs and 91.4% of intact runs. It acted almost identically whether or not it still held the object, and only 22.9% of dropped runs spent the first turn looking again. In one episode the retained policy explained the empty fingers away in a code comment, writing that a book had turned edge-on and its thin spine was still in the fingers. The cleared agent re-observed in the first turn in every run, moved a closed gripper to the goal first in 1.4% of dropped runs and opened the gripper early in 79.3%. Reopening is what a re-grasp requires. On intact grasps, however, the cleared agent behaved almost the same way and opened early in 69.3% of runs. Of its 62 paired losses on intact grasps, 46 involved such an opening. [Table 3](https://arxiv.org/pdf/2612.41181v1#page=5) · [Tables 19](https://arxiv.org/pdf/2612.41181v1#page=20) [and 26](https://arxiv.org/pdf/2612.41181v1#page=24)

Figure 1 draws the resulting pattern with a milk carton, and the orange-juice prefix is what the authors call a crossover. The retained agent fails after the drop and succeeds with the grasp intact, and the cleared agent does the reverse. Of the 140 prefixes, 41 show this full four-cell pattern and none shows the opposite one. [Fig. 1](https://arxiv.org/pdf/2612.41181v1#page=1) · [Appendix Table 22](https://arxiv.org/pdf/2612.41181v1#page=22)

### What the four cells add up to

Success is the benchmark’s verdict when the episode ends. Δdrop is the success rate with cleared dialogue minus the rate with retained dialogue on dropped grasps, in percentage points, and Δintact is the same difference on intact grasps. Their difference τ = Δdrop − Δintact measures how strongly the physical state changes the value of forgetting. If a fraction p of post-grasp moments are slips, always clearing changes success by Δintact + p·τ. Any single average therefore depends on how often slips occur in the benchmark that produced it. Confidence intervals resample whole LIBERO tasks 20,000 times, and p-values come from exact sign-flip tests over tasks. [§2.1, Eqs. 1–4](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.41181v1#page=20)

The 50 LIBERO initial states are divided by role. States 10–37 are used for RL training and for fitting the visual probe described below, states 40–42 for the main audit and states 43–45 for a blind confirmation, while states 46–49 are never evaluated. In the main audit, 140 of 240 candidate episodes from two RL seeds yield an eligible cutpoint, and 133 of those cuts sit at the turn that confirms the grasp. The other 100 are excluded before any intervention. Seventeen have no confirmed grasp, 43 have no eligible lift with 60 steps left and 40 fail the drop-site or replay checks. The standard drop teleports the object to its resting place, so the authors add two regimes. A displaced drop lands at least 15 cm from the object’s spawn point. A physics drop happens during transport, after the arm has advanced at least 12 control steps past grasp confirmation, and lets MuJoCo gravity carry the object down. [Table 13](https://arxiv.org/pdf/2612.41181v1#page=17) · [Tables 17](https://arxiv.org/pdf/2612.41181v1#page=19) [and 18](https://arxiv.org/pdf/2612.41181v1#page=20)

## Findings

### One average hides two opposite effects

Each row below is a paired comparison on that policy’s own eligible prefixes in simulated LIBERO, so the rows are read one at a time. [Table 1](https://arxiv.org/pdf/2612.41181v1#page=4)

| LIBERO simulation, policy and drop | Prefixes | Dropped grasp, Retain → Clear (%) | Intact grasp, Retain → Clear (%) | τ (pp) |
| --- | --- | --- | --- | --- |
| Fast-RUA 4B-RL, standard drop | 140 | 5.7 → 62.1 | 85.7 → 44.3 | +97.9 |
| Fast-RUA 4B-RL, physics drop in motion | 131 | 18.3 → 62.6 | 86.3 → 44.3 | +86.3 |
| Fast-RUA 9B-SFT, standard drop | 59 | 10.2 → 30.5 | 81.4 → 54.2 | +47.5 |
| Fast-RUA 27B-RL, standard drop | 64 | 14.1 → 79.7 | 95.3 → 56.3 | +104.7 |
| CaPtain-4B, standard drop, states 0–3 | 89 | 58.4 → 83.1 | 85.4 → 83.1 | +27.0 |
| CaPtain-4B, standard drop, held-out states 11–16 | 142 | 62.7 → 71.8 | 81.7 → 77.5 | +13.4 |

Take the second row. After a physics-driven slip, clearing the dialogue adds 44.3 points of recovery, from 24 to 82 of 131 prefixes. On the same prefixes with the grasp intact it removes 42.0 points, from 113 to 58. Weight the two states equally and the net effect of forgetting is +1.15 points, with a 95% interval from −8.6 to +10.7. An evaluation that reported only this average would conclude that dialogue history hardly matters. [Fig. 2](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix Tables 22–23](https://arxiv.org/pdf/2612.41181v1#page=22)

Four controls on the 140 standard-drop prefixes address other explanations. Replacing the earlier turns with neutral format-check turns of exactly the same token count recovers 84 dropped prefixes, against 87 for clearing, so prompt length is not the cause. Removing the holding field from the card in all four branches makes τ larger, at +110.7 points, so the agent is not simply obeying that one flag. Excluding the Object suite leaves τ at +68.1 points on 91 prefixes, and displaced drops give +86.7 on 135. [Appendix Table 22](https://arxiv.org/pdf/2612.41181v1#page=22)

The effect is not specific to slips. When an object or a receptacle is relocated mid-task in the LIBERO-MAX event suites, clearing raises completion for four off-the-shelf Fast-RUA checkpoints by 15.7 to 26.4 points on 140 episodes each. On 120 control episodes where the recorded geometry stays valid, it lowers 4B-SFT from 63.3% to 39.2%. [Table 5](https://arxiv.org/pdf/2612.41181v1#page=7)

The cost of forgetting is where the two families part. For [CaPtain, whose training passes credit back to camera checks that move nothing](/paper/p/2610.40799/), clearing still helps after a slip, though on its official held-out states the gain of 9.2 points has an interval that starts at 0.0. Its loss on intact grasps is small, −2.2 points on states 0–3 with an interval from −6.7 to +2.2. On 21 tasks that both families share, weighted equally, Δintact is −36.5 points for 4B-RL and −3.7 for CaPtain-4B, a paired difference of −32.9 points (p = 0.0024). The traces show what differs. After clearing, both agents look first. On states 0–3 CaPtain-4B then opens the gripper within three actions in 59.6% of dropped runs but only 5.6% of intact runs, whereas 4B-RL opens early in 79.3% and 69.3%. The paper does not test whether the way CaPtain was trained explains this selectivity. [Tables 2](https://arxiv.org/pdf/2612.41181v1#page=4) [and 3](https://arxiv.org/pdf/2612.41181v1#page=5) · [Appendix Table 23](https://arxiv.org/pdf/2612.41181v1#page=22)

### Why a fresh look is not enough

The retained agent received new images at the cutpoint and still drove on, so the authors edit its context piece by piece on the dropped prefixes. In the table, an empty first move means that the first physical action carries the closed, empty gripper toward the goal. [Table 4](https://arxiv.org/pdf/2612.41181v1#page=7)

| Context given after the drop, LIBERO simulation | 4B-RL success, 140 (%) | 4B-RL empty first move (%) | 27B-RL success, 64 (%) |
| --- | --- | --- | --- |
| Retain | 5.7 | 92.1 | 14.1 |
| Retain, with a true “EMPTY” notice in the card | 15.7 | 70.7 | 32.8 |
| Retain, with the grasp receipt and card rewritten | 45.7 | 8.6 | 25.0 |
| Neutral history of the same token count | 60.0 | 1.4 | 73.4 |
| Clear | 62.1 | 1.4 | 79.7 |

A true notice that the gripper is empty does make the agent look. On 4B-RL, 110 of the 140 runs re-observe in the first turn. Yet 71 of those 110 still carry the closed gripper to the goal, and 20 succeed. Replacing the card’s gripper string with the one an empty gripper natively produces yields 10.7% success. Rewriting the earlier grasp receipt together with the card nearly removes empty first moves on 4B-RL but recovers less than clearing, and on 27B-RL it recovers less than the notice alone. Only removing the task content of the history, with neutral turns or by clearing, restores recovery on both models. [Appendix Tables 27–28](https://arxiv.org/pdf/2612.41181v1#page=25)

Edits that do not know whether a slip occurred cannot escape the trade-off either. On 58 development prefixes, rolling the dialogue back to before the grasp keeps 45 intact successes, against 49 for Retain, but recovers 27 dropped prefixes, against 36 for clearing. A cleared prompt with a parsed fact summary recovers 40 dropped prefixes and keeps only 32 intact ones. [Fig. 4a](https://arxiv.org/pdf/2612.41181v1#page=6) · [Appendix Table 29](https://arxiv.org/pdf/2612.41181v1#page=26)

A second diagnostic asks the model directly. The same two camera frames go to a one-token prompt that asks whether an object is held between the closed gripper fingers. With no history, 4B-RL calls 95.7% of the 140 dropped frames empty, although it also calls 62.9% of the intact frames empty. With the original task dialogue in front, it calls none of the dropped frames empty. On 27B-RL the detection rate falls from 98.4% to 3.1%, which is 2 of 64. Yet in 63 of 64 pairs the dropped frame still scores as more empty than its intact twin, and the mean gap between the two scores is 2.80 without history and 2.91 with it. The dialogue moves the answer across the decision threshold and leaves the visual difference in place. [Fig. 5](https://arxiv.org/pdf/2612.41181v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.41181v1#page=8)

{% assign checks = page.figures[1] %}{% include paper-figure.html figure=checks lang="en" %}

Outside the conversation that difference is easy to read. A linear probe on the frozen vision features of 4B-RL, scored relative to the anchor frame taken at grasp confirmation, places 137 of 140 dropped frames above its threshold and no intact frame. On standard cutpoints most intact frames coincide with that anchor frame, so the harder test is the physics drop, where no frame is identical to the anchor. There the probe still flags 119 of 131 dropped frames and none of the intact ones, while scoring single frames flags 6.1% of intact frames. [Table 9](https://arxiv.org/pdf/2612.41181v1#page=9) · [Appendix Table 34](https://arxiv.org/pdf/2612.41181v1#page=28)

Timing is the third piece. When the clear is forced a set number of control steps after the slip, recovery on the 140 dropped prefixes is 62.1% with no delay, 60.0% after 15 steps, 39.3% after 30 and 23.6% after 45. Handing back the 30 or 45 elapsed steps at the moment of clearing lifts recovery to 60.7% and 52.1%. Most of the loss is therefore budget spent carrying nothing. At 45 steps the gripper is 37.5 cm from the object, against 23.2 cm with no delay, and 31.4% of runs have already opened over empty air. [Table 8](https://arxiv.org/pdf/2612.41181v1#page=8)

### Clearing when vision says the grasp is gone

{% assign controller = page.figures[2] %}{% include paper-figure.html figure=controller lang="en" %}

The three findings map onto a controller, Anchor Preemption, that leaves the policy untouched. A linear probe reads the frozen 23,040-dimensional vision features of both camera views and outputs an empty-gripper logit z. It was fitted once on labeled frames from the training states, with scripted lifts of an empty gripper added as hard negatives, and its thresholds were frozen before evaluation. When a fresh grasp is confirmed, the controller stores z for that frame as the anchor. During later `goto` and `arc` motions that do not release the object, it pauses the simulation every 12 control steps, reads both live views and computes Δz, the current logit minus the anchor. It fires when Δz exceeds 7.0489 and the current logit is above −9.6244. On firing it halts the motion, discards the rest of the code cell, captures a new card and resets the dialogue to the system and task prompt plus that card. Python variables survive. An episode allows at most 12 checks and one clear, and one probe pass takes 21.5 ms. The default controller can also fire through public telemetry, and a Pure-Visual variant disables those paths. [§4.1, Eq. 5](https://arxiv.org/pdf/2612.41181v1#page=9) · [Table 15](https://arxiv.org/pdf/2612.41181v1#page=18) · [Algorithm 2 and Table 36](https://arxiv.org/pdf/2612.41181v1#page=30)

{% assign rollouts = page.figures[3] %}{% include paper-figure.html figure=rollouts lang="en" %}

Figure 7 follows one LIBERO-Object episode, “Place the alphabet soup can in the basket,” with a budget of 280 steps and a slip at step 88. Without intervention, turn 4 sends the empty gripper on a 55-step move that reaches the basket at step 143. The agent closes on the can again only at steps 222–232, lifts it at step 260 with 20 steps left and times out at step 280. With Anchor Preemption, the check 12 steps after the slip finds Δz = +17.2 against an anchor logit of −7.8. The move is cut at step 100 and the dialogue is cleared. In the following turns the agent measures a point in the `agentview` image, closes on the can at steps 146–156, lifts it at step 183 and completes the task at step 259. The second pair in the figure shows the other failure. On a LIBERO-Spatial bowl task the monitor-only run opens its empty gripper over the plate at steps 134–148 and times out at step 220, while the preempted run picks the bowl up again and finishes at step 206. [Fig. 7](https://arxiv.org/pdf/2612.41181v1#page=11)

### Which arm isolates the forgetting?

The online comparison runs on the same 4B-RL prefixes from states 40–42. Scheduled counts every prefix assigned a slip. Injected, which the paper labels Applied, counts the 131 where the slip physically occurred under every matched controller. The 300 controls combine 140 intact-grasp episodes and 160 static ones. Monitor only logs the checks and never acts on them. [Table 10](https://arxiv.org/pdf/2612.41181v1#page=10)

| Controller on frozen 4B-RL, LIBERO simulation | Scheduled slips recovered, 140 (%) | Injected slips recovered, 131 (%) | Control success, 300 (%) | Controls cleared, 300 (%) |
| --- | --- | --- | --- | --- |
| Monitor only | 12.1 | 9.2 | 79.7 | 0.0 |
| Halt without clearing, same trigger | 15.0 | 11.5 | Not reported | Not reported |
| Anchor check at turn boundaries | 28.6 | 26.7 | 79.3 | 6.7 |
| Anchor Preemption | 64.3 | 64.9 | 79.3 | 8.0 |
| Single-frame probe, in motion | 61.4 | 61.8 | 75.0 | 19.3 |
| Telemetry warning, in motion | 62.1 | 61.8 | 74.7 | 22.3 |
| Pure-Visual Anchor Preemption | 65.7 | 66.4 | 79.3 | 3.7 |

The halt-only arm is the decisive row. It fires on the same trigger, stops the same motion and shows the agent the same fresh card, with the same Python state and remaining budget. The only change is that the card is appended to the retained dialogue. It recovers 21 of 140 slips against 90 for the full controller, a paired difference of 49.3 points with a 95% interval from +34.9 to +62.3. The same gap appears when the drop is released at a random phase of the polling cycle, 29.1% against 60.7% of 117 injected slips. Stopping the arm and showing it the scene are not what restores recovery. The authors cite [FlashRUA, whose monitor aborts a queued motion and hands the planner a stop image](/paper/p/2612.13580/), as concurrent work on in-motion preemption, and they position this arm against revoking a motion without invalidating memory. They did not run FlashRUA itself. [§4.2](https://arxiv.org/pdf/2612.41181v1#page=9) · [Appendix Tables 37](https://arxiv.org/pdf/2612.41181v1#page=31) [and 38](https://arxiv.org/pdf/2612.41181v1#page=32) · [Table 41](https://arxiv.org/pdf/2612.41181v1#page=33) · [§5](https://arxiv.org/pdf/2612.41181v1#page=12)

{% assign delay = page.figures[4] %}{% include paper-figure.html figure=delay lang="en" %}

When the forgetting happens matters as much. Checking only between turns uses the same detector but clears on average 37.6 steps after the slip, against 11.5 steps for the in-motion check. It clears 7% of injected slips within 15 steps, against 97%, and its recovery stops at 28.6%. Selectivity separates the remaining rows. A probe that scores single frames recovers about as much as the anchor comparison, but it also clears 19.3% of normal episodes and lowers their success from 79.7% to 75.0%. Anchor Preemption cleared 24 of the 300 controls. Nineteen of those ended as they did under monitoring, two failures were rescued and three successes were lost. [Fig. 6](https://arxiv.org/pdf/2612.41181v1#page=10) · [Appendix F](https://arxiv.org/pdf/2612.41181v1#page=36)

On blind states 43–45, with the controller and thresholds unchanged, slip recovery rises from 10.6% to 58.5% of 142 episodes, intact-grasp success moves from 82.4% to 83.8% and 7.7% of intact episodes are cleared. The Pure-Visual variant, still using the 4B-RL probe and thresholds, also runs on other policies. Recovery on 27B-RL rises from 21.9% to 75.0% of 64 slips with no intact episode cleared, and on CaPtain-4B from 67.4% to 80.9% of 89. [Tables 11–12](https://arxiv.org/pdf/2612.41181v1#page=12) · [Appendix Tables 43–44](https://arxiv.org/pdf/2612.41181v1#page=35)

The remaining failures do not come from detection. All 131 injected slips were detected, 127 of them within 15 steps, and all 46 failures ended at the step limit. In 35 of the 46, the cleared agent re-grasped the object, with telemetry reporting a hold again, and still ran out of steps. Thirteen of those were in the multi-subgoal LIBERO-Long suite and three in LIBERO-Object. A clear removes the stale grasp record together with everything else the agent knew about its progress. [Appendix F and Table 45](https://arxiv.org/pdf/2612.41181v1#page=36)

## Further Analysis

The reusable part of this paper is its way of reporting, with the effect of memory stated separately for each physical state and the state mixture written beside any average. On the 4B-RL physics-drop numbers, always clearing breaks even only when about 49% of post-grasp moments are slips (42.0 / 86.3, my calculation), which is why the forgetting needs a trigger. The halt-only arm then shows that the trigger has to end in forgetting, and the failure audit shows what that forgetting costs once the object is back in the gripper.

**Limitation (authors).** All experiments run in simulated LIBERO. The authors add that selective clearing on physical robots needs careful calibration and fail-safe bounds, so that an unintended clear does not interrupt a sensitive procedure or discard safety constraints and records of irreversible actions. [Impact Statement](https://arxiv.org/pdf/2612.41181v1#page=13)

**Limitation (my reading).** The main online numbers come from states 40–42, where the delay and in-motion analyses that motivated the controller were also run, so the blind split is the independent confirmation. The halt-only arm was run on 4B-RL alone and reports no control episodes. Every slip is injected so that gripper width and the holding flag are unchanged at the cutpoint, and the paper does not measure how often a slip on hardware is that silent. The toolkit address given in the paper returned a 404 error when checked on 2026-12-25. [Appendix A](https://arxiv.org/pdf/2612.41181v1#page=17) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20)

**Proposed check.** Rerun Anchor Preemption on the 45 LIBERO-Long prefixes with one change at the trigger. After clearing, add a list of completed subgoals parsed from earlier receipts and leave out any grasp or holding state. Compare recovery, steps used after the re-grasp and the share of first moves that carry a closed gripper to the goal with plain clearing at the same trigger.

### Related Papers

- [SKIM ranks which earlier images, plans and action feedback a frozen agent keeps and assumes the scene reveals the effect of completed actions, whereas this audit finds that a kept grasp record can itself be the error.](/paper/p/2612.39037/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Robot-use agent는 지난 turn의 기록을 prompt에 계속 둔다. 쥐고 있던 물체가 미끄러져도 “파지 확인” 같은 기록은 그대로 남고, 전체 success rate만으로는 그 dialogue history가 도움이 됐는지 해가 됐는지 알 수 없다.
- **기여.** 파지 직후의 한 시점을 물체가 떨어졌는지와 dialogue를 지웠는지에 따라 네 갈래로 이어 실행하고, 물리 상태별로 dialogue를 지운 효과를 따로 잰다.
- **Novelty.** Dialogue를 유지한 쪽과 지운 쪽은 같은 simulator snapshot, Python workspace, step budget과 새로 찍은 observation card에서 다시 출발하므로 dialogue만 다르다. 실행 중에는 frozen vision feature 위의 probe가 dialogue를 지울 시점을 정한다.
- **검증.** LIBERO에서 물리 낙하로 분기한 131개 시점에서 Fast-RUA 4B-RL은 dialogue를 지우면 낙하 후 회복률이 18.3%에서 62.6%로 올랐고, 파지가 유지된 경우의 success rate는 86.3%에서 44.3%로 떨어졌다. Online 실행에서 Anchor Preemption은 낙하 episode 140개의 회복률을 12.1%에서 64.3%로 올렸다.
- **한계.** 모든 결과는 평가자가 낙하를 주입한 LIBERO simulation에서 나왔다. 주 평가에서 controller는 실제로 주입된 낙하 131건을 모두 감지했지만 그중 46건은 step 한도 안에 과제를 끝내지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 물체가 미끄러진 뒤 agent는 무엇을 보는가

Robot-use agent(RUA)는 turn마다 코드를 써서 로봇을 움직이는 vision-language model이다. 이 논문의 agent는 turn마다 같은 시각에 찍은 외부 카메라와 손목 카메라의 RGB 영상, 그리고 public telemetry인 end-effector pose, gripper width, holding flag를 받는다. 코드는 turn이 바뀌어도 변수가 남는 Python workspace에서 실행되고, dialogue에는 지난 turn의 영상과 계획, 실행 결과를 적은 receipt가 계속 쌓인다. 평가 대상은 robosuite와 MuJoCo로 구동하는 LIBERO의 네 suite에서 실행한 두 계열이다. 하나는 [측정한 목표 위치를 Python session에 보존하는 Fast-RUA](/paper/p/2612.06021/)다. 저자들은 공개된 4B부터 27B까지의 checkpoint와, 4B 모델을 RL로 추가 학습한 policy를 평가했다. Checkpoint 이름의 SFT는 supervised fine-tuning, RL은 reinforcement learning 단계를 뜻한다. 이 4B-RL은 정적인 장면과 목표 물체나 놓을 곳이 옮겨지는 장면에서 학습했고 학습 중에 낙하를 겪은 적은 없다. 주된 평가 대상은 이 4B-RL이다. 다른 계열은 CaPtain-4B다. [§2.2](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.41181v1#page=17)

평가의 단위는 prefix다. 한 episode를 분기 시점인 cutpoint까지 실행한 기록을 뜻한다. 저자들이 대표 사례로 제시한 LIBERO-Object의 prefix를 따라가 보자. 지시문은 “Pick the orange juice and place it in the basket”이다. 먼저 4B-RL이 평소처럼 과제를 수행하고, harness는 turn마다 simulator와 Python kernel, dialogue의 상태를 기록한다. 그다음 개입을 실행하기 전에 정해진 규칙으로 cutpoint를 고른다. 파지가 확인됐을 것, public telemetry가 `holding=True`일 것, 물체가 4 cm 이상 들렸을 것, control step이 60 이상 남았을 것 등이 조건이다. 이 사례의 cutpoint는 turn 3 직후다. 이때 dialogue에는 앞서 받은 영상 다섯 장, agent가 쓴 코드, `holding=True`를 기록한 tool receipt가 들어 있다. [Algorithm 1](https://arxiv.org/pdf/2612.41181v1#page=19) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20) · [Table 20](https://arxiv.org/pdf/2612.41181v1#page=21)

Harness는 이 snapshot에서 물리 상태를 둘로 나눈다. Intact에서는 아무것도 바꾸지 않는다. Dropped에서는 물체가 gripper를 벗어나 원래 쥐고 있던 자리에서 6–10 cm 떨어진 탁자 위에 놓인다. 낙하는 control step을 하나도 쓰지 않고, 로봇 관절과 gripper width, public telemetry는 byte 단위까지 그대로다. 물체가 80 pixel 넘게 보이고, 멈춰 있고, 로봇과 닿지 않아야 유효한 낙하로 인정한다. 따라서 로봇 자신의 상태값만 보면 물체를 놓쳤다는 사실을 알 수 없다. 이어서 harness는 물리 상태마다 observation card를 하나씩 새로 만든다. 새로 찍은 두 카메라 영상과 `robot.state()` 출력이 들어간다. Dropped의 card에서 이 출력은 여전히 `holding=True`이고, 두 영상에는 빈 손가락이 찍혀 있다. [§2.1](https://arxiv.org/pdf/2612.41181v1#page=3) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20)

각 물리 상태를 다시 두 번 복원해 dialogue 조건을 나눈다. Retain은 system prompt와 task prompt, 영상이 포함된 앞의 세 turn, 그리고 card를 보낸다. Clear는 system prompt와 task prompt 뒤에 같은 card만 보내고 앞의 turn은 하나도 넣지 않는다. Simulator 상태, Python 변수, 남은 step budget, decoding seed는 두 조건에서 같으므로 다른 것은 dialogue뿐이다. 두 조건이 같은 card를 읽으므로 Retain과 Clear의 차이를 더 새로운 영상 때문이라고 설명할 수 없다. [Algorithm 1](https://arxiv.org/pdf/2612.41181v1#page=19) · [Table 20](https://arxiv.org/pdf/2612.41181v1#page=21)

그 뒤의 행동은 실행 기록에 고정된 규칙을 적용해 분류하고 사람이 따로 label을 달지 않는다. 조건을 통과한 4B-RL prefix 140개에서 dialogue를 유지한 agent의 첫 물리 동작은 Dropped의 92.1%, Intact의 91.4%에서 닫힌 gripper를 목표 지점으로 옮기는 것이었다. 물체를 쥐고 있든 아니든 거의 똑같이 움직였고, Dropped에서 첫 turn을 다시 관측하는 데 쓴 경우는 22.9%뿐이었다. 한 episode에서 dialogue를 유지한 policy는 코드 주석에 책이 모로 돌아가 얇은 책등이 아직 손가락 사이에 있다고 적어 빈 손가락을 그럴듯하게 설명해 버렸다. Dialogue를 지운 agent는 모든 실행에서 첫 turn에 다시 관측했고, 닫힌 gripper를 먼저 목표로 옮긴 경우는 Dropped의 1.4%였으며, 79.3%에서는 일찍 gripper를 열었다. 물체를 다시 잡으려면 gripper를 열어야 한다. 그런데 dialogue를 지운 agent는 Intact에서도 거의 똑같이 행동해 69.3%에서 일찍 gripper를 열었다. Dialogue를 지워서 Intact 성공을 잃은 62쌍 가운데 46쌍에서 이런 이른 열기가 있었다. [Table 3](https://arxiv.org/pdf/2612.41181v1#page=5) · [Table 19](https://arxiv.org/pdf/2612.41181v1#page=20) · [Table 26](https://arxiv.org/pdf/2612.41181v1#page=24)

Figure 1은 이 양상을 우유갑으로 그린 것이고, 저자들은 orange juice prefix를 crossover라고 부른다. Dialogue를 유지한 agent는 낙하 뒤에는 실패하고 파지가 유지되면 성공하며, dialogue를 지운 agent는 정반대다. 140개 prefix 가운데 41개가 네 칸 모두에서 이렇게 엇갈렸고 반대 방향으로 엇갈린 prefix는 없었다. [Fig. 1](https://arxiv.org/pdf/2612.41181v1#page=1) · [Appendix Table 22](https://arxiv.org/pdf/2612.41181v1#page=22)

### 네 칸을 어떻게 합산하는가

성공 여부는 episode가 끝날 때 benchmark가 판정한다. Δdrop은 Dropped에서 Clear의 success rate에서 Retain의 success rate를 뺀 값이고 단위는 %p다. Δintact는 Intact에서 구한 같은 차이다. 둘의 차이 τ = Δdrop − Δintact는 물리 상태에 따라 dialogue를 지우는 가치가 얼마나 달라지는지를 나타낸다. 파지 이후 시점 가운데 낙하의 비율이 p라면 항상 dialogue를 지울 때의 success rate 변화는 Δintact + p·τ다. 그러므로 평균 하나로 보고한 값은 그 benchmark에서 낙하가 얼마나 자주 일어나는지에 좌우된다. 신뢰구간은 LIBERO task 단위로 20,000번 재표집해 구하고, p-value는 task 단위의 exact sign-flip test로 구한다. [§2.1, Eqs. 1–4](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.41181v1#page=20)

LIBERO의 초기 상태 50개는 용도별로 나뉜다. 상태 10–37은 RL 학습과 뒤에서 설명할 visual probe의 학습에, 40–42는 주 평가에, 43–45는 blind 확인에 쓰고 46–49는 한 번도 평가하지 않는다. 주 평가에서는 RL seed 두 개로 만든 후보 episode 240개 가운데 140개에서 조건에 맞는 cutpoint가 나왔고, 그중 133개는 파지를 확인한 바로 그 turn이다. 나머지 100개는 개입 전에 제외됐다. 17개는 확인된 파지가 없었고, 43개는 60 step이 남은 상태에서 조건에 맞게 들어 올린 시점이 없었으며, 40개는 낙하 위치나 재실행 검사를 통과하지 못했다. 표준 낙하는 물체를 놓일 자리로 순간 이동시키므로 저자들은 두 조건을 추가했다. Displaced drop은 물체를 처음 놓여 있던 자리에서 15 cm 이상 떨어진 곳에 둔다. Physics drop은 운반 도중, 파지 확인 시점에서 팔이 12 control step 이상 움직인 뒤에 물체를 놓아 MuJoCo의 중력으로 떨어뜨린다. [Table 13](https://arxiv.org/pdf/2612.41181v1#page=17) · [Table 17](https://arxiv.org/pdf/2612.41181v1#page=19) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20)

## 평가 결과

### 평균 하나가 반대 방향의 두 효과를 가린다

아래 표의 각 행은 LIBERO simulation에서 해당 policy가 조건을 통과한 prefix끼리 짝지어 비교한 결과다. 행마다 prefix 집합이 다르므로 한 행씩 읽는다. [Table 1](https://arxiv.org/pdf/2612.41181v1#page=4)

| LIBERO simulation, policy와 낙하 조건 | Prefix 수 | Dropped, Retain → Clear (%) | Intact, Retain → Clear (%) | τ (%p) |
| --- | --- | --- | --- | --- |
| Fast-RUA 4B-RL, 표준 낙하 | 140 | 5.7 → 62.1 | 85.7 → 44.3 | +97.9 |
| Fast-RUA 4B-RL, 운반 중 physics drop | 131 | 18.3 → 62.6 | 86.3 → 44.3 | +86.3 |
| Fast-RUA 9B-SFT, 표준 낙하 | 59 | 10.2 → 30.5 | 81.4 → 54.2 | +47.5 |
| Fast-RUA 27B-RL, 표준 낙하 | 64 | 14.1 → 79.7 | 95.3 → 56.3 | +104.7 |
| CaPtain-4B, 표준 낙하, 상태 0–3 | 89 | 58.4 → 83.1 | 85.4 → 83.1 | +27.0 |
| CaPtain-4B, 표준 낙하, held-out 상태 11–16 | 142 | 62.7 → 71.8 | 81.7 → 77.5 | +13.4 |

둘째 행을 보자. 물리 낙하 뒤에 dialogue를 지우면 회복이 44.3%p 늘어 131개 중 24개에서 82개가 된다. 같은 prefix에서 파지가 유지된 경우에는 42.0%p 줄어 113개에서 58개가 된다. 두 상태를 같은 비중으로 합치면 dialogue를 지운 효과는 +1.15%p이고 95% 신뢰구간은 −8.6에서 +10.7이다. 이 평균만 보고하는 평가는 dialogue history가 거의 영향을 주지 않는다고 결론 내릴 것이다. [Fig. 2](https://arxiv.org/pdf/2612.41181v1#page=3) · [Appendix Tables 22–23](https://arxiv.org/pdf/2612.41181v1#page=22)

저자들은 표준 낙하 prefix 140개에서 다른 설명 네 가지를 점검했다. 앞의 turn을 token 수가 정확히 같은 중립적인 형식 확인 turn으로 바꾸면 Dropped 84개를 회복해 Clear의 87개와 비슷하다. 따라서 prompt 길이는 원인이 아니다. 네 갈래 모두에서 card의 holding 항목을 빼면 τ는 +110.7%p로 오히려 커진다. Agent가 그 flag 하나만 따르는 것이 아니라는 뜻이다. Object suite를 빼도 prefix 91개에서 τ는 +68.1%p이고, displaced drop에서는 135개에서 +86.7%p다. [Appendix Table 22](https://arxiv.org/pdf/2612.41181v1#page=22)

이 현상은 낙하에만 나타나지 않는다. LIBERO-MAX event suite에서 물체나 놓을 곳을 과제 도중에 옮기면, 공개된 Fast-RUA checkpoint 네 개 모두 dialogue를 지웠을 때 완료율이 각각 episode 140개에서 15.7–26.4%p 올랐다. 기록된 위치가 여전히 유효한 대조 episode 120개에서는 4B-SFT의 완료율이 63.3%에서 39.2%로 떨어졌다. [Table 5](https://arxiv.org/pdf/2612.41181v1#page=7)

두 계열이 갈리는 지점은 dialogue를 지운 대가다. [아무것도 움직이지 않는 카메라 확인에도 credit을 돌려주도록 학습한 CaPtain](/paper/p/2610.40799/)도 낙하 뒤에는 dialogue를 지우는 편이 낫다. 다만 공식 held-out 상태에서는 이득 9.2%p의 신뢰구간이 0.0에서 시작한다. Intact에서 잃는 폭은 작아서 상태 0–3에서 −2.2%p이고 신뢰구간은 −6.7에서 +2.2다. 두 계열이 공유하는 task 21개에 같은 가중치를 주면 Δintact는 4B-RL이 −36.5%p, CaPtain-4B가 −3.7%p이고 짝지은 차이는 −32.9%p다(p = 0.0024). 실행 기록에서 차이가 보인다. Dialogue를 지우면 두 agent 모두 먼저 관측한다. 그 뒤 CaPtain-4B는 상태 0–3의 Dropped 중 59.6%에서 세 동작 안에 gripper를 열지만 Intact에서는 5.6%에서만 연다. 4B-RL은 각각 79.3%와 69.3%에서 일찍 연다. CaPtain의 학습 방식이 이 차이를 만들었는지는 이 논문에서 검증하지 않았다. [Table 2](https://arxiv.org/pdf/2612.41181v1#page=4) · [Table 3](https://arxiv.org/pdf/2612.41181v1#page=5) · [Appendix Table 23](https://arxiv.org/pdf/2612.41181v1#page=22)

### 다시 보는 것만으로는 부족한 이유

Dialogue를 유지한 agent도 cutpoint에서 새 영상을 받았지만 하던 동작을 계속했다. 그래서 저자들은 Dropped prefix에서 context를 한 부분씩 고쳐 봤다. 표에서 빈 gripper 첫 이동은 첫 물리 동작이 닫힌 빈 gripper를 목표로 옮기는 것이었다는 뜻이다. [Table 4](https://arxiv.org/pdf/2612.41181v1#page=7)

| 낙하 뒤에 준 context, LIBERO simulation | 4B-RL 성공, 140개 (%) | 4B-RL 빈 gripper 첫 이동 (%) | 27B-RL 성공, 64개 (%) |
| --- | --- | --- | --- |
| Retain | 5.7 | 92.1 | 14.1 |
| Retain, card에 사실대로 “EMPTY” 안내 추가 | 15.7 | 70.7 | 32.8 |
| Retain, grasp receipt와 card를 고쳐 씀 | 45.7 | 8.6 | 25.0 |
| Token 수가 같은 중립 history | 60.0 | 1.4 | 73.4 |
| Clear | 62.1 | 1.4 | 79.7 |

Gripper가 비었다고 사실대로 알려 주면 agent는 실제로 다시 본다. 4B-RL에서는 140개 중 110개가 첫 turn에 다시 관측한다. 그런데 그 110개 중 71개는 여전히 닫힌 gripper를 목표로 옮기고 20개만 성공한다. Card의 gripper 문자열을 빈 gripper일 때 원래 나오는 문자열로 바꾸면 성공률은 10.7%다. 앞선 grasp receipt와 card를 함께 고치면 4B-RL에서는 빈 gripper 첫 이동이 거의 사라지지만 회복률은 Clear에 못 미치고, 27B-RL에서는 안내만 넣은 경우보다도 낮다. 두 모델 모두에서 회복률이 돌아온 조건은 history의 과제 내용을 중립 turn으로 바꾸거나 통째로 지운 경우뿐이다. [Appendix Tables 27–28](https://arxiv.org/pdf/2612.41181v1#page=25)

낙하 여부를 모른 채 기억 일부만 고치는 방법도 이 trade-off를 벗어나지 못한다. Development prefix 58개에서 dialogue를 파지 이전으로 되돌리면 Intact 성공은 45개로 Retain의 49개에 가깝지만, Dropped 회복은 27개로 Clear의 36개보다 적다. Dialogue를 지우고 추출한 사실 요약을 붙이면 Dropped 40개를 회복하지만 Intact 성공은 32개만 남는다. [Fig. 4a](https://arxiv.org/pdf/2612.41181v1#page=6) · [Appendix Table 29](https://arxiv.org/pdf/2612.41181v1#page=26)

둘째 진단에서는 모델에게 직접 묻는다. 같은 두 카메라 영상을 주고 닫힌 gripper 손가락 사이에 물체가 있는지를 token 하나로 답하게 한다. History가 없으면 4B-RL은 Dropped 영상 140개 중 95.7%를 비었다고 답한다. 다만 Intact 영상의 62.9%도 비었다고 답한다. 원래의 task dialogue를 앞에 붙이면 Dropped 영상을 비었다고 답한 경우가 하나도 없다. 27B-RL의 감지율은 98.4%에서 3.1%로 떨어져 64개 중 2개다. 그런데도 64쌍 중 63쌍에서 Dropped 영상의 점수가 짝이 되는 Intact 영상보다 여전히 비어 있는 쪽에 가깝고, 두 점수의 평균 차이는 history가 없을 때 2.80, 있을 때 2.91이다. Dialogue는 답을 판정 기준 너머로 옮길 뿐 시각적 차이를 없애지 않는다. [Fig. 5](https://arxiv.org/pdf/2612.41181v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.41181v1#page=8)

{% assign checks = page.figures[1] %}{% include paper-figure.html figure=checks lang="ko" %}

Dialogue 밖에서는 그 차이를 쉽게 읽을 수 있다. 4B-RL의 frozen vision feature에 linear probe를 붙이고 파지 확인 시점의 영상인 anchor를 기준으로 점수 변화를 보면, Dropped 영상 140개 중 137개가 threshold를 넘고 Intact 영상은 하나도 넘지 않는다. 표준 cutpoint에서는 Intact 영상 대부분이 그 anchor와 겹치므로, 더 어려운 시험은 anchor와 같은 영상이 하나도 없는 physics drop이다. 여기서도 probe는 Dropped 영상 131개 중 119개를 잡아내고 Intact 영상은 하나도 잡지 않는다. 단일 영상의 점수만 보면 Intact 영상의 6.1%를 잘못 잡는다. [Table 9](https://arxiv.org/pdf/2612.41181v1#page=9) · [Appendix Table 34](https://arxiv.org/pdf/2612.41181v1#page=28)

셋째는 시점이다. 낙하 뒤 정해진 control step만큼 기다렸다가 dialogue를 지우게 하면 Dropped prefix 140개의 회복률은 지연이 없을 때 62.1%, 15 step 뒤 60.0%, 30 step 뒤 39.3%, 45 step 뒤 23.6%다. Dialogue를 지우는 순간에 이미 쓴 30 step이나 45 step을 돌려주면 회복률은 60.7%와 52.1%로 오른다. 그러므로 손실의 대부분은 빈 gripper를 옮기느라 쓴 step budget에서 나온다. 45 step이 지나면 gripper는 물체에서 37.5 cm 떨어져 있어 지연이 없을 때의 23.2 cm보다 멀고, 31.4%는 이미 허공에서 gripper를 열었다. [Table 8](https://arxiv.org/pdf/2612.41181v1#page=8)

### Vision이 파지가 풀렸다고 할 때 dialogue를 지운다

{% assign controller = page.figures[2] %}{% include paper-figure.html figure=controller lang="ko" %}

세 진단은 policy를 건드리지 않는 controller인 Anchor Preemption으로 이어진다. Linear probe가 두 카메라 영상의 frozen vision feature 23,040차원을 읽어 gripper가 비었는지를 나타내는 logit z를 낸다. Probe는 학습용 상태에서 얻은 label 있는 영상으로 한 번 학습했고, 빈 gripper를 들어 올리는 scripted 장면을 hard negative로 더했다. Threshold는 평가 전에 고정했다. 새 파지가 확인되면 controller는 그 영상의 z를 anchor로 저장한다. 이후 물체를 놓지 않는 `goto`와 `arc` 동작 중에는 12 control step마다 simulation을 멈추고 두 카메라의 현재 영상을 읽어, 현재 logit에서 anchor를 뺀 Δz를 계산한다. Δz가 7.0489를 넘고 현재 logit이 −9.6244보다 크면 trigger가 걸린다. 그러면 동작을 멈추고 code cell의 남은 부분을 버린 뒤 card를 새로 만들고, dialogue를 system prompt와 task prompt 그리고 그 card만 남긴 상태로 되돌린다. Python 변수는 남는다. Episode당 검사는 최대 12번, dialogue 삭제는 최대 한 번이고 probe를 한 번 통과시키는 데 21.5 ms가 걸린다. 기본 controller는 public telemetry로도 trigger를 걸 수 있고, Pure-Visual 변형은 이 경로를 끈다. [§4.1, Eq. 5](https://arxiv.org/pdf/2612.41181v1#page=9) · [Table 15](https://arxiv.org/pdf/2612.41181v1#page=18) · [Algorithm 2와 Table 36](https://arxiv.org/pdf/2612.41181v1#page=30)

{% assign rollouts = page.figures[3] %}{% include paper-figure.html figure=rollouts lang="ko" %}

Figure 7은 LIBERO-Object의 “Place the alphabet soup can in the basket” episode 하나를 따라간다. Step budget은 280이고 step 88에 물체가 미끄러진다. 개입이 없으면 turn 4에서 빈 gripper가 55 step을 움직여 step 143에 바구니에 도착한다. Agent는 step 222–232가 되어서야 캔을 다시 잡고, 20 step을 남긴 step 260에 들어 올린 뒤 step 280에서 시간 초과로 끝난다. Anchor Preemption을 켜면 낙하 12 step 뒤의 검사에서 anchor logit −7.8에 대해 Δz = +17.2가 나온다. Step 100에서 동작이 끊기고 dialogue가 지워진다. 이어지는 turn에서 agent는 `agentview` 영상의 한 점을 측정하고, step 146–156에 캔을 잡아 step 183에 들어 올리고 step 259에 과제를 마친다. 그림의 둘째 쌍은 다른 실패 유형을 보여 준다. LIBERO-Spatial의 그릇 과제에서 monitor only는 step 134–148에 접시 위에서 빈 gripper를 열고 step 220에 시간 초과로 끝나지만, 개입을 받은 쪽은 그릇을 다시 집어 step 206에 과제를 마친다. [Fig. 7](https://arxiv.org/pdf/2612.41181v1#page=11)

### 어느 조건이 dialogue 삭제의 효과를 분리하는가

Online 비교는 상태 40–42의 같은 4B-RL prefix에서 실행했다. Scheduled는 낙하가 배정된 모든 prefix를 센다. Injected는 논문의 Applied에 해당하며, 비교한 모든 controller에서 낙하가 실제로 주입된 131개만 센다. 대조 300개는 파지가 유지된 episode 140개와 정적인 episode 160개를 합친 것이다. Monitor only는 검사를 기록만 하고 아무 조치도 하지 않는다. [Table 10](https://arxiv.org/pdf/2612.41181v1#page=10)

| Frozen 4B-RL에 붙인 controller, LIBERO simulation | Scheduled 낙하 회복, 140개 (%) | Injected 낙하 회복, 131개 (%) | 대조 성공, 300개 (%) | 대조에서 dialogue 삭제, 300개 (%) |
| --- | --- | --- | --- | --- |
| Monitor only | 12.1 | 9.2 | 79.7 | 0.0 |
| 같은 trigger에서 dialogue를 지우지 않고 정지 | 15.0 | 11.5 | 보고 없음 | 보고 없음 |
| Turn 사이에서만 anchor 검사 | 28.6 | 26.7 | 79.3 | 6.7 |
| Anchor Preemption | 64.3 | 64.9 | 79.3 | 8.0 |
| 동작 중 single-frame probe | 61.4 | 61.8 | 75.0 | 19.3 |
| 동작 중 telemetry warning | 62.1 | 61.8 | 74.7 | 22.3 |
| Pure-Visual Anchor Preemption | 65.7 | 66.4 | 79.3 | 3.7 |

결정적인 행은 dialogue를 지우지 않고 정지만 하는 halt-only 조건이다. 같은 trigger에서 같은 동작을 멈추고, 같은 Python 상태와 남은 step budget에서 같은 새 card를 agent에게 보여 준다. 다른 점은 card를 유지된 dialogue 뒤에 덧붙인다는 것 하나다. 이 조건은 낙하 140개 중 21개를 회복했고 전체 controller는 90개를 회복했다. 짝지은 차이는 49.3%p이고 95% 신뢰구간은 +34.9에서 +62.3이다. 검사 주기의 임의 시점에 물체를 떨어뜨린 조건에서도 injected 낙하 117개 중 29.1% 대 60.7%로 같은 차이가 나타난다. 팔을 멈추고 장면을 다시 보여 주는 것만으로는 회복률이 돌아오지 않는다. 저자들은 [monitor가 대기 중인 동작을 중단하고 정지 시점의 영상을 planner에 돌려주는 FlashRUA](/paper/p/2612.13580/)를 동작 중 preemption을 다룬 동시기 연구로 인용하고, halt-only 조건을 기억을 무효화하지 않은 채 동작만 취소하는 방식과의 대조로 제시한다. FlashRUA 자체를 실행해 비교하지는 않았다. [§4.2](https://arxiv.org/pdf/2612.41181v1#page=9) · [Appendix Table 37](https://arxiv.org/pdf/2612.41181v1#page=31) · [Table 38](https://arxiv.org/pdf/2612.41181v1#page=32) · [Table 41](https://arxiv.org/pdf/2612.41181v1#page=33) · [§5](https://arxiv.org/pdf/2612.41181v1#page=12)

{% assign delay = page.figures[4] %}{% include paper-figure.html figure=delay lang="ko" %}

지우는 시점도 그만큼 중요하다. Turn 사이에서만 검사하면 같은 detector를 쓰는데도 낙하 뒤 평균 37.6 step이 지나서야 dialogue를 지운다. 동작 중에 검사하면 평균 11.5 step이다. 15 step 안에 dialogue를 지운 injected 낙하는 각각 7%와 97%이고, turn 사이 검사의 회복률은 28.6%에 그친다. 나머지 행은 선택성에서 갈린다. 단일 영상의 점수만 보는 probe는 anchor 비교와 비슷하게 회복하지만 정상 episode의 19.3%에서도 dialogue를 지워 대조 성공률을 79.7%에서 75.0%로 낮춘다. Anchor Preemption은 대조 300개 중 24개에서 dialogue를 지웠다. 그중 19개는 monitor only와 결과가 같았고, 실패 2개가 성공으로, 성공 3개가 실패로 바뀌었다. [Fig. 6](https://arxiv.org/pdf/2612.41181v1#page=10) · [Appendix F](https://arxiv.org/pdf/2612.41181v1#page=36)

Blind 상태 43–45에서 controller와 threshold를 그대로 두고 실행하면 낙하 회복률은 episode 142개에서 10.6%에서 58.5%로 오르고, Intact success rate는 82.4%에서 83.8%가 되며, Intact episode의 7.7%에서 dialogue가 지워진다. 4B-RL의 probe와 threshold를 그대로 쓴 Pure-Visual 변형은 다른 policy에도 적용됐다. 27B-RL에서는 낙하 64개의 회복률이 21.9%에서 75.0%로 올랐고 Intact episode에서 dialogue가 지워진 경우는 없었다. CaPtain-4B에서는 89개에서 67.4%가 80.9%로 올랐다. [Tables 11–12](https://arxiv.org/pdf/2612.41181v1#page=12) · [Appendix Tables 43–44](https://arxiv.org/pdf/2612.41181v1#page=35)

남은 실패는 감지에서 생기지 않는다. Injected 낙하 131개는 모두 감지됐고 그중 127개는 15 step 안에 감지됐다. 실패 46개는 모두 step 한도에서 끝났다. 46개 중 35개에서는 dialogue가 지워진 agent가 물체를 다시 잡아 telemetry가 다시 holding을 보고했는데도 step이 모자랐다. 그중 13개는 여러 subgoal을 거치는 LIBERO-Long이고 3개는 LIBERO-Object다. Dialogue를 지우면 낡은 파지 기록과 함께 agent가 알고 있던 과제 진행 상황도 사라진다. [Appendix F와 Table 45](https://arxiv.org/pdf/2612.41181v1#page=36)

## 추가 분석

이 논문에서 가져갈 것은 보고 방식이다. 기억의 효과를 물리 상태별로 따로 적고, 평균을 낼 때는 상태의 혼합 비율을 함께 밝힌다. 4B-RL의 physics drop 수치로 계산하면 항상 dialogue를 지우는 전략은 파지 이후 시점의 약 49%가 낙하일 때에야 손해를 보지 않는다(42.0 / 86.3, 필자의 계산). Dialogue 삭제에 trigger가 필요한 이유다. Halt-only 조건은 그 trigger가 dialogue 삭제로 이어져야 함을 보여 주고, 실패 분석은 물체를 다시 잡은 뒤에 그 삭제가 치르는 비용을 보여 준다.

**한계(저자).** 모든 실험은 LIBERO simulation에서 실행했다. 저자들은 실제 로봇에서 선택적으로 dialogue를 지우려면 세심한 calibration과 fail-safe 한계가 필요하다고 덧붙인다. 의도하지 않은 삭제가 민감한 절차를 중단시키거나 안전 제약과 되돌릴 수 없는 행동의 기록을 지우면 안 되기 때문이다. [Impact Statement](https://arxiv.org/pdf/2612.41181v1#page=13)

**한계(필자의 판단).** 주요 online 수치는 상태 40–42에서 나왔는데, controller 설계의 근거가 된 지연 분석과 동작 중 검사 분석도 같은 상태에서 했다. 그러므로 독립적인 확인은 blind split의 결과다. Halt-only 조건은 4B-RL에서만 실행했고 대조 episode의 결과는 보고하지 않았다. 모든 낙하는 cutpoint에서 gripper width와 holding flag가 바뀌지 않도록 주입했으며, 실제 로봇에서 낙하가 그만큼 telemetry에 드러나지 않는 경우가 얼마나 되는지는 측정하지 않았다. 논문에 적힌 toolkit 주소는 2026-12-25에 확인했을 때 404 오류를 돌려줬다. [Appendix A](https://arxiv.org/pdf/2612.41181v1#page=17) · [Table 18](https://arxiv.org/pdf/2612.41181v1#page=20)

**확인 제안.** LIBERO-Long prefix 45개에서 trigger 시점의 처리 하나만 바꿔 Anchor Preemption을 다시 실행해 볼 수 있다. Dialogue를 지운 뒤 이전 receipt에서 추출한 완료 subgoal 목록을 붙이되 grasp나 holding 상태는 뺀다. 같은 trigger에서 dialogue만 지운 조건과 회복률, 다시 잡은 뒤 쓴 step 수, 닫힌 gripper를 목표로 먼저 옮긴 비율을 비교한다.

### 관련 논문

- [SKIM은 frozen agent에게 남길 이전 영상, 계획, action feedback을 점수로 고르면서 끝난 동작의 결과가 장면에 드러난다고 가정하지만, 이 논문에서는 남겨 둔 파지 기록 자체가 오류가 된다.](/paper/p/2612.39037/)
