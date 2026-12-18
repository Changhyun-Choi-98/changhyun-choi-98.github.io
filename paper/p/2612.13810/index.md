---
layout: paper-brief
nav_exclude: true
section: paper
title: "Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations"
description: "Apexio forecasts robot motion to decide when to replan. It completed 19 of 20 tea-room trials while using 18,294 input tokens per minute versus 71,585 for polling."
paper_id: "arxiv:2612.13810"
permalink: /paper/p/2612.13810/
comment_id: paper-2612.13810
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors: ["Weijie Zhou", "Yuyang Zhang", "Zibo Zhang", "Chengwei Zhu", "Yufei Huang", "Zeyu Huang", "Yuchun Guo", "Haitao Lin", "Minghui Wang", "Yubo Dong", "Kaixuan Wang", "Xingyu Zhou", "Mingming Yu", "Lingzhu Xiang", "Ling Chen", "Yajuan Zhu", "Yueyu Long", "Yuchen Si", "Zisheng Lu", "He Zhang", "Zhengyou Zhang"]
affiliations: ["Tencent Robotics X", "Futian Laboratory", "Tencent Hy Team"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13810v1
aliases: ["Apexio", "Apexio-1.0", "PerAction", "Tea-room-Dynamic", "Hy-Embodied-Apexio-1.0"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.13810v1
  - label: Project and demonstrations
    url: https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0
  - label: Code and model inventory
    url: https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/tree/67b562c82222454c9a5f625dd0e2897b4108d24b
  - label: RoboTwin 2.0 task checkpoint
    url: https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin/tree/cc0e3c56b5f0cc58ef661d9105d55db8bbc6cb23
summary: "Apexio forecasts what a robot’s committed action will do, even when that action is to hold still. On one physical tea-room task it matched five-second polling at 19/20 completed trials while cutting the planner’s input-token rate from 71,585 to 18,294 per minute."
summary_ko: "Apexio는 로봇이 실제로 보낼 명령에서 다음 관측을 예측한다. 정지한 채 기다리는 동안에도 이 예측을 사용해, 실물 탕비실에서 5초 주기 호출과 같은 19/20회 완주를 기록하면서 planner의 분당 입력을 71,585토큰에서 18,294토큰으로 줄였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.model, contribution.system, artifact.policy, family.vla, family.world-model, system.hierarchical-policy, agent.subgoal-planning, agent.replanning, agent.self-verification, execution.event-triggered-control, acceleration.caching]
featured_tags: [execution.event-triggered-control, system.hierarchical-policy, signal.measured-wrist-6d-wrench, bench.robotwin-2-0, goal.compute-efficiency]
conditions:
  - label: "Cross-embodiment corpus and scratch-trained PerAction transformer · 17 training sources"
    source: "§§4.1–4.4, Tables 2 and 8–9. The G2 lineage uses the 30,585 effective-hour corpus."
    tags: [methodrole.proposed-method, trainstage.pretraining, trainstage.co-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, transfer.cross-embodiment-transfer, datasource.real-world-data, datasource.simulation-data, datasource.human-demonstrations, datasource.robot-demonstrations, dataunit.episode, alignment.cross-embodiment, resourcerole.training-source, learning.imitation-learning, mechanism.flow-matching, objective.velocity-prediction, objective.forward-dynamics, backbone.transformer, backbone.mixture-of-experts, execution.action-chunking, annotation.language-instruction]
  - label: "PerAction’s frozen visual encoder and calibrated latent target · head and wrist RGB"
    source: "§3.3, Figures 3–4 and Table 1"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, cameraview.multi-view, acceleration.caching, modality.proprioception]
  - label: "G2 Tea-room-Dynamic · event-driven s tier, 2B embodied Sys1, same GPT-6 Astra planner"
    source: "§§4.4, 5.1–5.3, Table 3, Figures 5–6, 9–10 and Appendix B.2"
    tags: [methodrole.proposed-method, family.vlm, role.planner, role.verifier, execution.closed-loop, execution.event-triggered-control, execution.action-chunking, evalenv.real-robot, embodiment.mobile-manipulator, embodiment.humanoid, armcount.bimanual, eef.parallel-gripper, modality.proprioception, modality.language, cameraview.multi-view, task.mobile-manipulation, task.wiping, task.pick-and-place, scenario.long-horizon, scenario.multi-stage, protocol.closed-loop-rollout, trainstage.post-training, resourcerole.fine-tuning-source, goal.compute-efficiency, goal.control-responsiveness, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input, use.verifier-input, stage.training-and-inference]
  - label: "G2 Tea-room-Dynamic · π0.5 skill executor, five-second or skill-end/standby polling"
    source: "§5.1 and Table 3"
    tags: [methodrole.baseline, modelname.pi0-5, role.executor, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, scenario.long-horizon, protocol.closed-loop-rollout, metric.success-rate]
  - label: "G2 single skills · day and night, three manipulation and three navigation tasks"
    source: "§§5.1, 5.5, Figure 8. 40 trials per skill per model."
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, protocol.automated-scoring, eef.parallel-gripper, armcount.bimanual, task.wiping, task.pick-and-place, task.mobile-manipulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "G2 single skills · separately fine-tuned π0.5, LingBot-VLA 2.0 and LaWAM executors"
    source: "§§5.1, 5.5 and Figure 8. Same G2 demonstrations, six epochs and initial pose perturbations."
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, trainstage.fine-tuning, ablation.data-matched, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Goal and action interventions · replay on 533 real G2 execution windows"
    source: "§5.3, Figure 6b–c and Appendix B"
    tags: [methodrole.ablation, evalenv.offline-replay, probe.counterfactual-test, probe.input-perturbation, protocol.open-loop-prediction, taskgen.forecasting, modality.proprioception]
  - label: "RoboTwin 2.0 · same m PerAction model, with and without an edited image at episode start"
    source: "§§5.1, 5.5 and Table 6. Aloha-AgileX, trained on 50 clean demonstrations per task."
    tags: [methodrole.proposed-method, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, family.vlm, lineage.vlm, trainstage.co-training, trainstage.fine-tuning, protocol.closed-loop-rollout, action.joint-position, action.gripper-command, modality.rgb, modality.proprioception, modality.language, cameraview.multi-view, robust.visual-shift, goal.generalization, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboTwin 2.0 · s-tier Sys1 pooling/register ablation, matched Qwen3.5-0.8B"
    source: "§5.4 and Table 5, 50 tasks × 25 episodes per condition"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, family.vlm, probe.controlled-ablation, ablation.data-matched, protocol.closed-loop-rollout, robust.visual-shift, metric.success-rate]
  - label: "Runtime measurement · three compiled PerAction scales on RTX 5090 D v2"
    source: "Tables 1 and 4. Batch 1, three views, four action denoising steps and one prediction step."
    tags: [evalenv.software-benchmark, acceleration.compilation, acceleration.caching, metric.latency, metric.throughput, goal.inference-acceleration]
  - label: "Public RoboTwin task checkpoint and evaluator · m-hy05, 14-D joint targets"
    source: "Author repository, Models and RoboTwin evaluation guide, plus the m-hy05-RoboTwin model card (2026-12-10)"
    tags: [release.open-code, release.open-weights, release.training-code, release.evaluation-code, release.demo-video, repro.environment-spec, repro.evaluation-script, bench.robotwin-2-0, action.joint-position, action.gripper-command, execution.action-chunking]
figures:
  - image: /paper/p/2612.13810/images/apexio-peraction-architecture.webp
    alt:
      en: "Cognition-Sys1 places goal tokens in the Action Expert, while the Prediction Expert receives clean action tokens and sends prediction error back to the router."
      ko: "Cognition-Sys1의 goal token은 Action Expert로, 확정된 action은 Prediction Expert로 들어간다. 예측 오차는 router로 돌아간다."
    caption:
      en: "Follow the green goal tokens into Action, then the committed action into Prediction. The feedback path compares a forecast with what the cameras and robot state subsequently record. The Query Decoder supervises action learning during training."
      ko: "초록색 goal token은 Action으로, 확정된 action은 Prediction으로 들어간다. 되먹임 경로는 예측한 결과와 뒤이어 들어온 camera·robot state 관측을 대조한다. Query Decoder는 학습 때 Action에 supervision을 준다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/html/2612.13810v1#S3.F3
  - image: /paper/p/2612.13810/images/apexio-tearoom-contact.webp
    alt:
      en: "Four one-second windows compare measured and predicted kinematics and wrist wrench during cup carrying, cup release, wiping and contact with a person."
      ko: "컵 운반·놓기, 닦기, 사람 접촉에서 1초 동안의 실제 운동과 예측, 오른손목 wrench와 state error를 비교한 네 구간."
    caption:
      en: "In the bottom row the wiping and bystander windows both cross the dashed 8.0 threshold. The middle row identifies the wrist channels responsible. The camera context and the current task determine what the planner does next."
      ko: "아랫줄의 닦기와 사람 접촉은 모두 점선인 8.0을 넘는다. 가운데 줄은 해당 오차에 기여한 손목 채널이다. Planner는 카메라 장면과 진행 중인 과제를 함께 보고 서로 다른 조치를 선택했다."
    locator: "Fig. 10 · PDF p. 32"
    source: https://arxiv.org/html/2612.13810v1#Pt0.A2.F10
  - image: /paper/p/2612.13810/images/apexio-tearoom-wakeups.webp
    alt:
      en: "Time-normalized planner calls for three policies, standby calls within human-presence windows, and the split between discrepancy and progress triggers."
      ko: "세 방식의 trial 길이를 정규화한 planner 호출 시점, 사람 방문 시간대에 일어난 대기 호출 비율, discrepancy와 progress에 의한 내부 호출 비율."
    caption:
      en: "Each top track is one representative successful trial. The 95% in panel b counts standby calls that coincided with a visit. The 91% in panel c counts the discrepancy share of 443 internal triggers across 20 Apexio trials."
      ko: "위쪽 각 줄은 대표 성공 trial 하나다. b의 95%는 대기 호출 가운데 방문 시간대와 겹친 비율이고, c의 91%는 Apexio 20회에서 내부 trigger가 일으킨 443건 중 discrepancy의 몫이다."
    locator: "Fig. 5 · PDF p. 14"
    source: https://arxiv.org/html/2612.13810v1#S5.F5
---

## At a Glance

- **Problem.** A robot waiting beside a sink needs to notice a new visitor while ignoring much of its own camera motion. Calling a planner every five seconds spends compute throughout both activities.
- **Contribution.** Apexio keeps a small perception–action model online and asks a larger planner to interpret unexpected physical changes or completion of a subgoal.
- **Novelty.** The policy reads a cached goal. A second expert shares current observations and forecasts the consequences of the command actually sent to the robot, including a stationary hold during standby.
- **Evidence.** In the physical Tea-room-Dynamic test, event-driven and five-second scheduling each completed 19/20 four-round trials. The planner used 18,294 and 71,585 input tokens per minute, respectively.
- **Limitation.** The trials used one site, manually set trigger thresholds and different motor policies across scheduling methods. Completing a visit also depended on scripted final navigation alignment.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A cup rests on the front edge of a sink after a visitor spills liquid and leaves. The standing instruction for the AgiBot G2 is to wait for a sink user to leave, inspect the counter, move the cup to the right, wipe the spill and return home. A person who merely walks past the sink on the way to the refrigerator requires no departure at all. This distinction makes the decision to stay still part of the task. The robot has two seven-joint arms, parallel-jaw grippers, a wheeled omnidirectional base and RGB cameras on the head and both wrists. Six available skills include two distractors. A high-level decision changes which skill is active while the local policy controls the body. [Tea-room task and hardware, §§5.1–5.2](https://arxiv.org/pdf/2612.13810v1#page=12)

At home the goal is empty. The robot-side controller commits to holding still, so PerAction can predict what its cameras and body should register one second later. A visitor entering the image violates that expectation. The trigger measures visual change by averaging cosine distance over the ten percent of patches with the largest mismatch. In stationary standby it first collects 100 quiet samples, roughly seven to eight seconds, then uses recent quiet values to set the threshold. A crossing can wake the planner immediately. Once the signal stays below threshold for two seconds the event closes with sampled keyframes. The router passes the reason, current views and event context to Cognition-Sys2. Together with task memory, that evidence lets Sys2 distinguish a pass-by from a sink visit and a departure from somebody still using the sink. An extra visual gating model was disabled in the reported trials. [§§3.2–3.4](https://arxiv.org/pdf/2612.13810v1#page=6) · [Algorithm 1](https://arxiv.org/html/2612.13810v1#alg1)

Once Sys2 requests a skill, Cognition-Sys1 grounds the language subgoal in the three current views. It appends 32 learnable register tokens to the prompt and fuses their representations across six VLM layers. Those tokens stay fixed until the subgoal changes. Each local control step still reads all available live cameras and the robot state. A frozen DINOv3 encoder processes three 192 × 256 views. Wrist compression leaves 192 head patches and 48 per wrist. A proprioceptive token joins these 288 visual tokens in a goal-blind Perception Expert. Its per-layer attention keys and values serve the action and prediction passes of this step. Fresh sensor inputs replace that cache on the next step, even while the goal cache persists. Training also separates their clocks by giving Sys1 an early image from the first two seconds of the demonstration. The policy must use live perception to locate a hand that has subsequently moved. [§§3.2–3.4 and Fig. 4](https://arxiv.org/pdf/2612.13810v1#page=8)

The Action Expert takes the shared perception and cached goal and produces 15 commands spanning one second at 15 Hz, together with an estimate of subgoal progress. Conditional flow matching trains it to recover a demonstrated action chunk from noise. A separate set of 64 intent queries learns a compact description of the expected visual change. A training-only decoder maps them to the difference between future and current visual features. The queries remain available to Action at execution. Progress is supervised by normalized demonstration progress encoded over 21 bins. These targets let a smooth, successful cup placement end a skill even when every observed physical consequence agrees with the forecast. The manipulation completion test requires at least 60 control steps and predicted progress of 0.85. Navigation has its own base-pose arrival check. [§§3.3–4.3](https://arxiv.org/pdf/2612.13810v1#page=9) · [Algorithm 1](https://arxiv.org/html/2612.13810v1#alg1)

The controller can cap a velocity, lock the base during wiping, or substitute a stationary command. It sends that final command to the robot immediately. The Prediction Expert then reads the same step’s perception and the committed command. A block attention mask excludes the goal tokens, intent queries and hidden states used to denoise the proposed action. Supervision pairs clean demonstration actions with the next 15 proprioceptive states and the terminal visual features. Deployment uses one flow step for verification and compares the matured forecast with measured state and observed DINOv3 features. This order matters for a locked base. Predicting motion from a command the controller suppressed would make the robot’s own arbitration look like an environmental event. In a replay intervention, changing only the goal tokens left the predicted values identical, whereas reversing the motion increased kinematic prediction error in 99.6% of 533 execution windows relative to the recorded action. [§3.4](https://arxiv.org/pdf/2612.13810v1#page=9) · [Fig. 6 and §5.3](https://arxiv.org/html/2612.13810v1#S5.F6)

Now consider the cloth pressing against the counter. In one recorded wiping window the surface resisted downward motion, and the standardized state discrepancy reached 12.7 against a threshold of 8.0. The six right-wrist force–torque channels accounted for 93.5% of that discrepancy. The planner reviewed the scene and allowed wiping to continue. In a separate return-navigation window a person leaned against the right arm, the right wrist accounted for 99.5% of a 16.9 discrepancy, and the planner issued a safety hold. In both windows the threshold requested a decision, and the camera context and active skill gave that decision its meaning. The recorded values are standardized prediction errors, with no direct conversion to newtons. Across the 20 standard trials, 90 execution-discrepancy calls returned logged decisions. There were 85 continuations, four holds and one resumption, with one additional call lost to an API error. This is also where a native low-level reflex would matter most. In this implementation, interpreting contact with a bystander still depended on the planner. [§5.3](https://arxiv.org/pdf/2612.13810v1#page=15) · [Appendix B.2 and Fig. 10](https://arxiv.org/html/2612.13810v1#Pt0.A2.F10)

{% assign contact = page.figures[1] %}{% include paper-figure.html figure=contact lang="en" %}

## Evidence

How many calls can the robot spare while noticing the right visits? All three real-robot systems used GPT-6 Astra at low reasoning effort, the same six-skill menu and the same scripted alignment procedure. Fixed-period polling called the planner every five seconds. Harness VLA called at skill boundaries and every five seconds in standby. Both used a fine-tuned π₀.₅ skill executor. Apexio instead used an s-tier PerAction executor and its event signals. The first two rounds required inaction as the visitor went to and returned from the refrigerator. Round three allowed eight minutes from entry to finish cleanup. Round four allowed five minutes from departure to inspect a sink that had been used and left tidy. The first failed round ended the trial. Success required every round to finish without operator intervention. [§5.1 and Table 3](https://arxiv.org/html/2612.13810v1#S5.T3)

| AgiBot G2 · four rounds, 20 trials per configuration | Fully completed | Sys2 calls/min | Standby calls/min | Sys2 input tokens/min |
| --- | ---: | ---: | ---: | ---: |
| Fixed period · 5 s, π₀.₅ executor | 19/20 | 11.32 | 11.93 | 71,585 |
| Harness VLA · skill end + 5 s in standby, π₀.₅ executor | 16/20 | 6.94 | 11.24 | 44,595 |
| Apexio · event-driven, PerAction s executor | 19/20 | 2.96 | 3.20 | 18,294 |

At equal observed completion, the input-token rate fell by about 74%. Median time from departure to the inspection command was 8.9 versus 8.3 seconds in round three and 8.5 versus 9.0 seconds in round four, comparing Apexio with fixed-period polling. These measurements cover the high-level planner’s input and its response to a visitor. Whole-system energy and the running cost of the local core require separate measurements. The same planner was used across all three systems, while the change of executor limits how much of the completion result can be attributed to scheduling alone. The longer test comprised three consecutive four-round cycles with no reset or memory clearing. Apexio completed 3/3 half-hour runs, fixed-period polling 2/3 and Harness VLA 1/3. Three runs per condition leave considerable uncertainty about any difference in long-session reliability. [Table 3](https://arxiv.org/html/2612.13810v1#S5.T3) · [§5.2](https://arxiv.org/pdf/2612.13810v1#page=14)

The event log explains how calls could fall so far. Apexio registered all 122 marked arrivals and departures, including an extra unscripted visit, within a ten-second tolerance on either side. Polling also covered every event. Among Apexio’s standby calls, 95% fell inside a person’s presence window, counted from ten seconds before entry to ten seconds after exit. The corresponding figures were 56% for fixed polling and 57% for Harness VLA. A one-to-one event score gives a different result. Extra calls while a visitor was moving could land inside the same presence window even after the boundary had already been matched, giving Apexio a wake F1 of 53%. Of 580 total planner calls, 402 arose from a prediction discrepancy and 41 from predicted completion. Those 443 internal triggers form 76% of all calls. Navigation arrival, follow-up and initial task issuance account for the rest. [Fig. 5 and §5.3](https://arxiv.org/html/2612.13810v1#S5.F5)

{% assign events = page.figures[2] %}{% include paper-figure.html figure=events lang="en" %}

The training budgets identify which model each result describes. Across 17 sources, 2,934,783 episodes supplied 40,448 raw hours. Trimming idle segments left 34,531 hours, and curation left 30,585 effective hours. The corpus combined existing public sources with in-house collections. In Table 2, the two in-house X-Trainer releases contribute 71 and 486 effective robot hours, and the in-house human UMI collection contributes 8,249. Human egocentric data contributed 69.1% of effective hours but 44.0% of the sampled mixture under the authors’ source weighting. Shared 100-dimensional slots represent supported body parts, masking absent channels. End-effector positions use the robot root frame for state and local deltas for action. The tea-room s model used this full corpus with a 2B embodied Sys1, then six epochs on 1,183 G2 trajectories totaling 6.95 hours. Wrist force–torque channels were added in that post-training stage. The corpus total is therefore a poor measure of how much force supervision trained the physical monitor. [Table 2](https://arxiv.org/html/2612.13810v1#S4.T2) · [Tables 8–9](https://arxiv.org/html/2612.13810v1#Pt0.A1.T9) · [§6](https://arxiv.org/html/2612.13810v1#S6)

When the researchers sent each of six single skills directly to Sys1, each model received 20 daylight and 20 evening trials per skill with matched pose perturbations. On the three human-scored manipulation skills, Apexio completed 38/40 cup placements, 40/40 wipes and 22/40 box tasks. That gives 83.3% overall versus 66.7% for π₀.₅. For standalone navigation, which required finishing within 20 cm and 10 degrees with low velocity, the averages reversed to 42.5% versus 60.0%. Continuous operation started skills at calibrated poses and handed off to scripted alignment near the target, at 0.3 m from the sink or 0.5 m from home. A high tea-room completion rate can thus coexist with a 5% success rate on the standalone return-home skill. [Fig. 8 and §5.5](https://arxiv.org/html/2612.13810v1#S5.F8)

In RoboTwin 2.0 the authors trained on 50 clean demonstrations per task across 50 Aloha-AgileX bimanual tasks. The m model used 10,000 kept robot hours and HY-Embodied-0.5 Sys1, then 20,000 post-training updates. Holding that motor model fixed, they gave Sys1 a single edited view set at episode start to remove distractors. Subsequent control still saw the original scene. Clean-to-Random success rose from 57.8% to 71.3%, while Clean-to-Clean remained at 87.4%. Averaging these two settings gave 72.6% without the generative Sys2 and 79.4% with it. A second controlled test on the s tier kept Qwen3.5-0.8B co-training and prediction losses fixed. Replacing pooled features with 32 in-sequence registers raised randomized-scene success from 29.0% to 42.0%, with almost no change on clean scenes (85.2% to 85.3%). With the same PerAction design and nearly identical clean scores, the choice of goal readout substantially changed randomized-scene performance. [Table 6](https://arxiv.org/html/2612.13810v1#S5.T6) · [Table 5](https://arxiv.org/html/2612.13810v1#S5.T5)

The public task checkpoint is `m-hy05-RoboTwin`. It serves a 15 × 14 sequence of bimanual joint and gripper targets. The repository supplies G2 example configurations and a ROS interface, and lists the RoboTwin model as its task-specific weight release. Table 9 identifies the separately post-trained s model used for the physical study. The public RoboTwin evaluation recipe specifies 25 episodes per task per suite, ten denoising steps, a 15-step replanning interval and compilation off. The frequently cited 28.1 ms for m comes from a separate compiled, batch-one, four-step forward-pass timing on an RTX 5090 D v2. On those timing settings, including one prediction step gives 34.9 ms. Neither sensor transport nor a fresh Sys1 call at subgoal start is included in the timing. [Public checkpoint](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin/tree/cc0e3c56b5f0cc58ef661d9105d55db8bbc6cb23) · [Evaluation recipe](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/67b562c82222454c9a5f625dd0e2897b4108d24b/docs/agent/robotwin_eval.md) · [Table 4](https://arxiv.org/html/2612.13810v1#S5.T4)

## Further Analysis

The reusable design is the interface between a physical discrepancy and a semantic decision. Logging which forecast failed, the command that produced it and the planner’s response makes a benign contact and a safety-relevant contact distinguishable in retrospect. [Fig. 10](https://arxiv.org/html/2612.13810v1#Pt0.A2.F10)

**Limitation (authors).** The trigger thresholds were hand-set, the tea-room anomalies occurred naturally at one site, and a native reflex controller capable of handling urgent contact locally remains future work. [§6](https://arxiv.org/html/2612.13810v1#S6)

**Proposed check.** Keep the G2 skill executor fixed, compare event-driven and periodic calls at a matched planner budget, and score missed visits, unnecessary inspections and time from a standardized disturbance to a hold.

### Related Papers

- [How Far Next uses action disagreement and gripper feedback to replan](/paper/p/2612.16123/)
- [How WM-Horizon uses attention to choose when to look again](/paper/p/2612.24268/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 싱크대 옆에서 대기하는 로봇은 사람이 새로 들어오면 알아채야 하고, 자신이 몸을 돌리며 생긴 영상 변화는 정상으로 처리해야 한다. 5초마다 planner를 부르면 두 상황 모두에서 계산 비용이 든다.
- **기여.** 작은 perception–action model은 계속 실행하고, 예상 밖의 물리적 변화나 subgoal 완료를 해석할 때 큰 planner를 부르는 구조를 제시했다.
- **Novelty.** Policy는 캐시한 goal을 읽는다. 별도 expert는 현재 관측과 로봇이 실제로 보낼 명령을 읽어 그 결과를 예측하므로, 정지 명령을 유지하는 대기 상태도 감시할 수 있다.
- **검증.** 실물 Tea-room-Dynamic에서 event-driven 방식과 5초 주기 호출 모두 네 라운드를 19/20회 완주했다. 고수준 planner의 분당 입력량은 각각 18,294토큰과 71,585토큰이었다.
- **한계.** 한 탕비실에서 수작업으로 정한 trigger threshold를 썼으며, 비교군마다 motor policy가 달랐다. 연속 과제의 이동은 목적지 부근에서 정렬 스크립트의 도움도 받았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

사람이 싱크대에서 액체를 흘리고 컵을 앞쪽 가장자리에 두고 나간다. AgiBot G2에 미리 주어진 지시는 싱크대를 쓴 사람이 떠날 때까지 기다렸다가 현장을 확인하고, 컵을 오른쪽에 옮기고 얼룩을 닦은 뒤 제자리로 돌아오라는 것이다. 같은 사람이 냉장고에 가려고 싱크대 앞을 지나가기만 했다면 제자리에서 기다려야 한다. 따라서 누군가 움직였다는 사실 하나로 출발을 결정할 수 없다. G2는 전방향 바퀴가 달린 베이스 위에 각각 7개 관절의 팔과 parallel-jaw gripper를 갖춘 로봇이다. 머리와 양쪽 손목의 RGB 카메라가 서로 다른 시야를 제공한다. Sys2는 오답 후보 두 개를 포함한 여섯 skill 중에서 선택하고, 로컬 policy가 선택한 skill에 맞춰 몸을 움직인다. [장비와 과제, §5.1](https://arxiv.org/pdf/2612.13810v1#page=12)

처음 제자리에서 기다릴 때 적용할 subgoal은 비어 있다. 로봇 쪽 controller는 정지 명령을 확정하고, PerAction은 그 명령이 유지되면 1초 뒤 카메라와 몸 상태가 어떨지 계산한다. 새로 들어온 사람은 정지 명령만으로 예상할 수 없는 변화다. Trigger는 영상 patch마다 예측과 관측 사이 cosine distance를 구해 오차가 큰 상위 10%를 평균한다. 막 멈춘 시점에는 약 7~8초 동안 조용한 표본 100개를 모으고, 이후 최근의 조용한 구간을 기준으로 대기 threshold를 정한다. 오차가 경계를 넘으면 첫 호출을 보내고, 2초 연속 경계 아래에 머물면 그 사건 동안 고른 keyframe을 붙여 변화를 보고한다. Cognition-Sys2는 호출 이유, 현재 카메라 영상과 사건 기록, 기존 task memory를 함께 받는다. 그래서 냉장고로 스쳐 간 경우, 아직 싱크대에 머물러 있는 경우, 사용한 사람이 떠나 점검하러 갈 수 있는 경우를 구분할 근거가 생긴다. 실험에서는 선택적으로 넣을 수 있는 별도의 시각 gate를 껐다. [§§3.2–3.4](https://arxiv.org/pdf/2612.13810v1#page=6) · [Algorithm 1](https://arxiv.org/html/2612.13810v1#alg1)

Sys2가 컵을 옮기거나 얼룩을 닦는 skill을 지시하면 Cognition-Sys1이 문장과 그 시점의 세 카메라 영상을 함께 인코딩한다. Multimodal prompt 뒤에 학습 가능한 register token 32개를 넣고 VLM 여섯 층의 표현을 결합해 목표를 나타낸다. 이 goal token은 subgoal이 바뀔 때까지 재사용한다. 반면 PerAction은 매 제어 단계에서 현재 영상과 robot state를 다시 읽는다. 고정된 DINOv3가 192 × 256 RGB 영상 세 장을 처리한다. 머리 시야는 192개 patch를 유지하고 손목은 각각 48개로 압축한다. Goal을 보지 않는 Perception Expert가 이 visual token 288개와 proprioception token 하나를 받아 attention의 key와 value를 만든다. 한 단계 안에서 Action과 Prediction이 이를 공유하고 다음 센서 관측이 도착하면 새로 계산한다. 학습 때도 Sys1에는 demonstration 시작 후 2초 안의 이른 장면을 준다. 따라서 움직이는 손의 현재 위치는 매 제어 단계에 갱신한 관측에서 알아내야 한다. [§§3.2–3.4, Fig. 4](https://arxiv.org/pdf/2612.13810v1#page=8)

Action Expert는 현재의 지각 표현과 캐시한 goal에서 15 Hz 기준 1초에 해당하는 15-step action chunk와 subgoal progress를 출력한다. Demonstration에 기록된 action chunk에 noise를 섞고, 이를 원래 명령 쪽으로 옮기는 속도를 예측하는 conditional flow matching으로 action을 학습한다. 별도의 intent query 64개에는 현재와 미래 시각 feature의 차이를 예측하는 학습 신호를 준다. 학습용 Query Decoder는 실행 시 떼지만 Action은 이 query를 계속 읽는다. Progress는 시범이 얼마나 진행됐는지를 21개 구간에 걸쳐 학습한다. 컵을 매끄럽게 옮겨 놓으면 물리 예측이 정확해서 끝까지 큰 오차가 생기지 않을 수 있다. 그래서 조작을 60 step 이상 진행하고 progress가 0.85에 이르면 완료 신호를 보낸다. 이동은 베이스가 목적지의 허용 위치에 도착했는지 따로 확인한다. [§§3.3–4.3](https://arxiv.org/pdf/2612.13810v1#page=9) · [Algorithm 1](https://arxiv.org/html/2612.13810v1#alg1)

Controller는 속도에 상한을 두거나, 닦는 동안 베이스를 고정하거나, 대기 중이면 정지 명령으로 바꿀 수 있다. 로봇에 최종 명령을 보내면 Prediction Expert가 같은 단계의 지각 표현과 바로 그 명령으로 결과를 예측한다. Block attention mask가 예측 경로에서 goal token, intent query, 제안 action을 denoise하던 hidden state로 가는 연결을 막는다. 학습 target은 관측 뒤의 proprioceptive state 15개와 마지막 시점의 visual feature다. 학습 때는 깨끗한 시범 action을 조건으로 쓰고, 실행할 때는 확정 명령으로 한 번의 flow step을 계산한다. 1초 뒤 예측이 가리킨 시점에 이르면 실측 state와 관측 DINOv3 feature에 대조할 수 있다. 예를 들어 고정한 베이스를 기준으로 예측해야 베이스 이동을 막은 controller의 조치가 사건처럼 보이지 않는다. 실물 실행 기록 533개 구간에서 관측·명령을 고정하고 goal token만 바꿨을 때 예측값은 정확히 같았다. 반면 동작을 반전시키면 기록된 동작을 입력했을 때보다 99.6%의 구간에서 구동부의 운동 상태 예측 오차가 커졌다. [§3.4](https://arxiv.org/pdf/2612.13810v1#page=9) · [Fig. 6과 §5.3](https://arxiv.org/html/2612.13810v1#S5.F6)

천을 눌러 얼룩을 닦을 때 실제로 어떤 판단이 필요했는지 보자. Fig. 10의 닦기 구간에서는 조리대의 저항 때문에 손이 예상한 만큼 아래로 움직이지 않았다. 표준화한 state discrepancy가 threshold 8.0을 넘어 12.7에 이르렀고, 그 차이의 93.5%가 오른손목의 6축 force–torque 채널에서 나왔다. Planner는 장면을 확인하고 닦기를 계속하도록 했다. 별도의 복귀 주행 구간에서 사람이 오른팔에 기대자 16.9에 이른 오차의 99.5%가 오른손목에서 나왔고 planner는 안전을 위해 정지를 지시했다. 두 구간 모두 threshold를 넘는 순간 추가 판단을 요청하고, 카메라 장면과 현재 skill이 그 뒤의 조치를 결정했다. 수치는 표준화한 예측 오차여서 단위가 N인 접촉력으로 읽을 수 없다. 표준 20회 전체에서 동작 중 discrepancy 호출 91건 중 1건은 API 오류였고, 기록이 남은 응답은 계속 85건, 정지 4건, 재개 1건이었다. 이 시스템은 사람과 접촉했을 때도 상위 planner가 상황을 읽은 뒤 정지한다. 저자가 별도로 제안한 저수준 reflex가 필요한 지점이다. [§5.3](https://arxiv.org/pdf/2612.13810v1#page=15) · [부록 B.2, Fig. 10](https://arxiv.org/html/2612.13810v1#Pt0.A2.F10)

{% assign contact = page.figures[1] %}{% include paper-figure.html figure=contact lang="ko" %}

## 검증 결과

고수준 호출을 줄이면서도 점검해야 할 방문을 제때 알아챘을까? 실물 비교군 세 개는 같은 GPT-6 Astra를 low reasoning effort로 사용했고 skill 목록과 시작점·도착점 정렬 스크립트도 공유했다. 고정 주기 기준선은 5초마다 planner를 불렀다. Harness VLA는 skill이 끝날 때마다 부르고 대기 중에는 5초마다 불렀다. 두 기준선의 실행 정책은 fine-tuning한 π₀.₅였고, Apexio는 s급 PerAction으로 동작하면서 사건을 감지했다. 첫 두 라운드는 사람이 냉장고로 가고 돌아나올 때 계속 기다려야 한다. 세 번째는 사람이 들어온 뒤 8분 안에 얼룩과 컵을 치워야 하고, 네 번째는 사람이 떠난 뒤 5분 안에 깨끗하게 쓰고 간 싱크대를 점검하고 돌아와야 한다. 한 라운드만 실패해도 trial이 끝나며, 운영자 개입 없이 네 라운드를 모두 마쳐야 1회 성공이다. [§5.1, Table 3](https://arxiv.org/html/2612.13810v1#S5.T3)

| 실물 AgiBot G2 · 네 라운드, 조건당 20회 | 완주 | 분당 Sys2 호출 | 대기 중 분당 호출 | 분당 Sys2 입력 토큰 |
| --- | ---: | ---: | ---: | ---: |
| 5초 주기 · π₀.₅ 실행 정책 | 19/20 | 11.32 | 11.93 | 71,585 |
| Harness VLA · skill 종료 및 대기 중 5초 주기, π₀.₅ | 16/20 | 6.94 | 11.24 | 44,595 |
| Apexio · event-driven, PerAction s 실행 정책 | 19/20 | 2.96 | 3.20 | 18,294 |

관측된 완주 수가 같을 때 고정 주기 대비 분당 입력 토큰은 약 74% 줄었다. 사람이 나간 뒤 싱크대로 출발하라는 명령까지 걸린 시간의 중앙값은 세 번째 라운드에서 Apexio 8.9초, 고정 주기 8.3초였고, 네 번째에서는 각각 8.5초와 9.0초였다. 이 비교가 측정한 비용은 상위 planner에 들어간 토큰이다. 상시 가동하는 로컬 모델까지 포함한 시스템 에너지를 알려면 별도의 계측이 필요하다. 세 방식이 같은 planner를 썼지만 실행 정책도 함께 바뀌므로 완주 수에서 호출 방식만의 기여를 분리하기는 어렵다. 네 라운드를 reset이나 메모리 초기화 없이 세 번 반복한 30분 실험에서는 Apexio가 3/3회, 고정 주기가 2/3회, Harness VLA가 1/3회 완주했다. 조건마다 세 번씩 실행한 결과라 장시간 신뢰도 차이의 크기는 불확실하다. [Table 3](https://arxiv.org/html/2612.13810v1#S5.T3) · [§5.2](https://arxiv.org/pdf/2612.13810v1#page=14)

호출이 줄어든 이유는 방문 시간대와 호출 로그를 맞춰 보면 알 수 있다. 연구자가 표시한 출입 시점 앞뒤 10초 안에 호출이 있었는지 보면 Apexio는 예정에 없던 한 방문을 포함해 출입 사건 122건을 모두 포착했다. 주기 호출도 모든 사건을 포착했다. 이번에는 호출을 분모로 삼아, 입장 10초 전부터 퇴장 10초 뒤까지를 사람 방문 시간대로 넓혀 보자. Apexio의 대기 호출 중 95%가 그 안에 들어갔고 고정 주기는 56%, Harness VLA는 57%였다. 사람이 실내에서 여러 번 움직이는 동안 여러 차례 호출하면 모두 방문 시간대에는 들지만, 출입 한 건과 일대일로 연결할 수 있는 호출은 하나다. 이 기준으로 계산한 Apexio의 wake F1은 53%다. 전체 planner 호출 580건 중 402건은 예측과 현실의 불일치, 41건은 progress 기반 완료 판단에서 나왔다. 이 내부 신호 443건이 전체의 76%를 차지하며, 나머지는 이동 도착, 후속 확인 또는 최초 지시에서 생겼다. [Fig. 5와 §5.3](https://arxiv.org/html/2612.13810v1#S5.F5)

{% assign events = page.figures[2] %}{% include paper-figure.html figure=events lang="ko" %}

기반 모델의 학습 시간을 해석할 때는 어떤 로봇에서 어떤 가중치를 평가했는지 확인해야 한다. 공개 출처와 자체 수집분 등 17개 출처를 합친 총 2,934,783개 episode는 원시 40,448시간이다. Table 2에서 자체 수집한 로봇 X-Trainer v0·v1은 각각 유효 71시간과 486시간, 사람이 조작을 시연한 자체 UMI 수집분은 유효 8,249시간이다. 정지 구간을 잘라내면 34,531시간, 품질 검사까지 통과하면 30,585 effective hours가 된다. 사람의 1인칭 조작은 유효 시간의 69.1%지만 출처별 가중치를 둔 실제 sampling 비중은 44.0%다. 각 로봇이나 사람에게 있는 채널만 100차원 공통 state–action slot에 대응시키고, 없는 채널은 loss에서 제외했다. 말단 위치 state는 robot root frame에서, action은 현재 말단 기준 변화량으로 표현한다. 실물에 투입한 s 모델은 이 전체 corpus와 2B embodied Sys1으로 사전학습한 뒤 1,183개 G2 trajectory, 총 6.95시간으로 여섯 epoch를 더 학습했다. 손목 force–torque 입력은 이 post-training 때 추가됐다. 따라서 총 사전학습 시간을 손목 힘에 대한 supervision 시간으로 환산할 수 없다. [Table 2](https://arxiv.org/html/2612.13810v1#S4.T2) · [Tables 8–9](https://arxiv.org/html/2612.13810v1#Pt0.A1.T9) · [§6](https://arxiv.org/html/2612.13810v1#S6)

같은 G2에서 Sys2를 거치지 않고 여섯 skill을 하나씩 지시한 실험도 있다. 각 모델은 같은 초기 자세 교란 조건에서 skill마다 낮 20회와 저녁 20회를 수행했다. 사람이 판정한 조작에서는 컵 옮기기 38/40회, 닦기 40/40회, 나무 상자 정리 22/40회로 전체 성공률이 83.3%였다. π₀.₅의 같은 세 skill 평균은 66.7%다. 반대로 낮은 속도로 정지하면서 목표와 20 cm, 10도 이내에 도달해야 하는 독립 이동에서는 Apexio가 42.5%, π₀.₅가 60.0%였다. 연속 과제는 보정한 자세에서 skill을 시작하고 싱크대 0.3 m 또는 홈 0.5 m 안으로 들어오면 정렬 스크립트가 마무리한다. 독립적인 홈 복귀의 성공률이 5%여도 네 라운드 연속 완주율이 높을 수 있는 이유다. [Fig. 8과 §5.5](https://arxiv.org/html/2612.13810v1#S5.F8)

RoboTwin 2.0에서는 Aloha-AgileX 양팔의 50개 task마다 깨끗한 장면의 demonstration 50개로 학습했다. m 모델은 정지 구간을 제외한 로봇 자료 10,000시간과 HY-Embodied-0.5 Sys1을 사용하고 20,000번 post-training update를 거쳤다. 같은 motor model에서 episode 시작 시점에만 생성형 Sys2로 방해 물체를 지운 영상을 만들어 Sys1에 보여줬다. 이후 제어 단계에는 방해 물체가 있는 실제 simulator 관측이 계속 들어간다. 이 조건에서 Clean-to-Random은 57.8%에서 71.3%로 올랐고, Clean-to-Clean은 87.4%로 같았다. 두 평가 평균은 생성형 Sys2 없이 72.6%, 사용하면 79.4%다. 별도 s급 통제 실험에서는 Qwen3.5-0.8B의 co-training과 prediction loss를 유지하고 pooled feature를 32개 register token으로 교체했다. 무작위 장면 성공률은 29.0%에서 42.0%로 상승했지만 깨끗한 장면은 85.2%와 85.3%로 거의 같았다. 깨끗한 장면의 동작 성능이 비슷해도 처음 목표를 어느 물체에 연결하느냐에 따라 방해물이 있는 조건에서 차이가 커졌다. [Table 6](https://arxiv.org/html/2612.13810v1#S5.T6) · [Table 5](https://arxiv.org/html/2612.13810v1#S5.T5)

공개 task checkpoint `m-hy05-RoboTwin`의 출력은 양팔 관절과 그리퍼를 합해 15 × 14개의 목표값이다. 저자 저장소가 제공하는 G2 예제에는 로봇 설정과 ROS 인터페이스가 있다. Task용 공개 가중치 목록에는 이 RoboTwin 모델이 올라와 있다. 실물 결과에 사용한 별도 s 모델의 post-training 조건은 Table 9에서 확인할 수 있다. 공개 RoboTwin 평가 절차는 suite마다 task당 25회, denoising 10 step, 15 step마다 재계획, compilation 해제를 지정한다. 흔히 인용되는 m의 28.1 ms는 RTX 5090 D v2에서 batch 1, compilation 적용, 4-step으로 별도 측정한 action forward pass다. 같은 시간 측정 조건에서 1-step consequence prediction까지 더한 값은 34.9 ms다. 센서 통신 시간과 subgoal이 시작될 때의 Sys1 호출은 측정 범위 밖이다. [공개 체크포인트](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin/tree/cc0e3c56b5f0cc58ef661d9105d55db8bbc6cb23) · [평가 설정](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/67b562c82222454c9a5f625dd0e2897b4108d24b/docs/agent/robotwin_eval.md) · [Table 4](https://arxiv.org/html/2612.13810v1#S5.T4)

## 추가 분석

다른 로봇에도 가져갈 만한 설계는 물리적 예측 오차와 과제 차원의 판단을 잇는 인터페이스다. 어느 명령에서 어떤 예측이 빗나갔고 planner가 무엇을 결정했는지 함께 기록하면, 같은 손목 신호에서 정상적인 접촉과 정지가 필요했던 접촉을 사후에 구분할 수 있다. [Fig. 10](https://arxiv.org/html/2612.13810v1#Pt0.A2.F10)

**한계(저자).** 한 장소에서 자연스럽게 일어난 이상만 관측했고, trigger threshold는 수작업으로 정했다. 급한 접촉에 현장에서 바로 반응하는 native reflex controller는 후속 과제다. [§6](https://arxiv.org/html/2612.13810v1#S6)

**확인 제안.** G2 skill 실행 정책과 planner 호출 예산을 고정하고 사건 기반 호출과 주기 호출을 비교해, 놓친 방문·불필요한 점검·표준화한 외란 이후 정지까지의 시간을 함께 측정할 수 있다.

### 관련 논문

- [How Far Next가 행동 예측의 차이와 그리퍼 피드백으로 재계획하는 방법](/paper/p/2612.16123/)
- [WM-Horizon이 주의 패턴으로 다음 관측 시점을 정하는 방법](/paper/p/2612.24268/)
