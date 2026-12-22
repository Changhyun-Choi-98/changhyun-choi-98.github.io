---
layout: paper-brief
nav_exclude: true
section: paper
title: "FoCo-WAM: Force-Enhanced Counterfactual World Action Models for LLM-Based Robot Agents"
description: "FoCo-WAM predicts finger loads before a robot presses a plug into a socket. On hardware it succeeded in 7/10 trials versus 3/10 for a vision baseline."
paper_id: arxiv:2612.34891
permalink: /paper/p/2612.34891/
comment_id: paper-2612.34891
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Jiachen Zhang", "Kexin Chen", "Wei Cheng", "Junlin Wu", "Binbin Chen", "Yongxiang Tang", "Jingyuan Zhang", "Yuyang Du", "Shentao Qin"]
affiliations: ["OriginFlow", "Peking University", "University of California, San Diego"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.34891v1
aliases: ["FoCo-WAM", "FoCo WAM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.34891v1
summary: "FoCo-WAM forecasts how much force each proposed motion would add to the load of holding still. Across 100 paired RoboDojo trials, it gained 18.1 progress points over reactive force feedback and completed three more trials."
summary_ko: "FoCo-WAM은 로봇이 가만히 쥐고 있을 때를 기준으로 동작 후보마다 손가락에 힘이 얼마나 더 걸릴지 예측한다. RoboDojo에서 초기 배치를 맞춘 100회씩의 실험에서 실행 후 힘을 읽는 agent보다 평균 진행 점수가 18.1점 높았고, 끝까지 성공한 시행은 세 번 더 많았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.agentic-robotics, contribution.model, contribution.method, contribution.tool, contribution.dataset, goal.success-improvement, goal.generalization, repro.hyperparameters]
featured_tags: [family.wam, topic.agentic-robotics, signal.normal-force, bench.robodojo, metric.real-robot-success-rate]
conditions:
  - label: "Human pre-training · five-finger force forecasts from video and wrist sEMG estimates"
    source: "§3.1, Fig. 2a, Table A.1, §A.1 and §F, pp. 4, 12–13, 18–19"
    tags: [methodrole.proposed-method, embodiment.wearable, morphology.five-finger, resourcerole.introduced, resourcerole.training-source, datasource.human-demonstrations, datasource.human-video, datasource.real-world-data, alignment.time-synchronized, dataunit.video-clip, annotation.force-label, family.vision-encoder, family.tactile-encoder, lineage.vision-encoder, adapt.frozen-backbone, trainstage.pretraining, learning.supervised-learning, fusion.cross-attention, fusion.gating, fusion.film, mechanism.regression, objective.forward-dynamics, objective.reconstruction, objective.contrastive-learning, taskgen.forecasting, dataquality.data-scaling, protocol.offline-evaluation, metric.rmse]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, stage.data-collection]
      - [site.wrist, granularity.per-finger, origin.estimated, use.training-target, stage.training-only]
  - label: "Human video-only control · 5.5 to 500 hours on the same manifests"
    source: "Fig. 4, §A.1, Table F.1, pp. 8, 13, 19"
    tags: [methodrole.ablation, ablation.vision-only, ablation.data-matched, trainstage.pretraining, datasource.human-video, taskgen.forecasting, dataquality.data-scaling, protocol.offline-evaluation, metric.rmse]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured]
  - label: "Robot post-training · one model for five RoboDojo tasks including failed contacts"
    source: "§3.2, Fig. 2b, Eqs. 2–3, Table A.1, §A.2 and §E, pp. 4–5, 12–13, 17"
    tags: [methodrole.proposed-method, family.wam, family.world-model, lineage.pretrained, trainstage.post-training, trainstage.fine-tuning, transfer.cross-embodiment-transfer, traincoverage.multi-task-training, adapt.module-addition, learning.supervised-learning, backbone.rnn, backbone.transformer, fusion.film, fusion.gating, mechanism.regression, objective.forward-dynamics, objective.contrastive-learning, frame.end-effector-frame, action.joint-position, issue.shortcut-learning, acceleration.caching, datasource.simulation-data, bench.robodojo, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, dataunit.trajectory, annotation.contact-label, annotation.force-label]
    sensors:
      - [modality.touch, site.finger-pad, signal.normal-force, origin.simulated, use.training-target, stage.training-and-inference]
      - [modality.rgb, cameraview.head-camera, origin.simulated, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.training-and-inference]
  - label: "Simulation · Agent-RGB · five RoboDojo tasks, 9/100 successes"
    source: "Table 1, §4.1, Tables B.1 and D.1, pp. 6, 15–16"
    tags: [methodrole.baseline, family.llm, role.planner, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, modality.proprioception, ablation.vision-only, ablation.without-touch, task.insertion, task.handover, task.tool-use, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Simulation · Agent-Force · reactive pad forces after execution, 11/100 successes"
    source: "Table 1, §4.1, Tables B.1 and D.1, pp. 6, 15–16"
    tags: [methodrole.baseline, family.llm, role.planner, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, modality.proprioception, ablation.with-touch, task.insertion, task.handover, task.tool-use, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors: &sim_inputs
      - [modality.touch, site.finger-pad, signal.normal-force, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Simulation · FoCo-WAM · five RoboDojo tasks, 14/100 successes and 36/134 queries refined"
    source: "§3.3, Table 1, Fig. 3, §A.3, Tables B.1–D.4, pp. 5–7, 14–17"
    tags: [methodrole.proposed-method, family.wam, family.world-model, family.llm, system.rua, agent.tool-use, role.planner, inference.reranking, inference.test-time-search, inference.multi-step, acceleration.caching, trainstage.test-time-adaptation, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, modality.proprioception, action.cartesian-pose, action.gripper-command, task.grasping, task.insertion, task.handover, task.tool-use, task.pick-and-place, object.tight-tolerance, object.fragile-object, scenario.multi-stage, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency, metric.intervention-rate]
    sensors: *sim_inputs
  - label: "Simulation · five task-specific FoCo-WAM models, 16/100 successes"
    source: "§4.2, Tables D.1 and D.3, pp. 6–7, 16"
    tags: [methodrole.ablation, family.wam, modelscope.specialist-model, traincoverage.single-task-training, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, eef.parallel-gripper, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.task-score]
    sensors: *sim_inputs
  - label: "Simulation · held-out tool control · predictions and diagnostics withheld on 60 paired layouts"
    source: "§4.4, Tables 3, B.1 and D.5, pp. 7, 15, 17"
    tags: [methodrole.ablation, family.llm, role.planner, bench.robodojo, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.parallel-gripper, ablation.compute-matched, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, exposure.zero-shot, unseen.unseen-task, task.insertion, task.pick-and-place, metric.success-rate, metric.task-score]
    sensors: *sim_inputs
  - label: "Simulation · tool output exposed · four unseen contact tasks and two block tasks"
    source: "§4.4, Tables 3, B.1 and D.5, pp. 7, 15, 17"
    tags: [methodrole.proposed-method, family.llm, family.wam, role.planner, agent.tool-use, bench.robodojo, evalenv.simulation, sim.isaac-sim, armcount.bimanual, eef.parallel-gripper, ablation.compute-matched, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, transfer.cross-task-transfer, exposure.zero-shot, unseen.unseen-task, task.insertion, task.pick-and-place, metric.success-rate, metric.task-score, auditoutcome.negative-result]
    sensors: *sim_inputs
  - label: "Offline · candidate swaps on 2,860 core test segments and training diversity on 8,202 unseen segments"
    source: "§4.5 and §E, Tables E.1–E.3, pp. 8, 17–18"
    tags: [methodrole.proposed-method, family.wam, datasource.simulation-data, bench.robodojo, protocol.offline-evaluation, protocol.open-loop-prediction, taskgen.forecasting, probe.counterfactual-test, probe.input-perturbation, issue.shortcut-learning, exposure.held-out, unseen.unseen-layout, dataquality.data-scaling, dataquality.transfer-evaluation, statistics.confidence-interval]
    sensors:
      - [modality.touch, site.finger-pad, signal.normal-force, origin.simulated, use.reference-measurement, stage.offline-assessment]
  - label: "Real robot · Agent-RGB · 3/10 fully seated chargers"
    source: "§4.3, Table 2 and §G, pp. 7, 19"
    tags: [methodrole.baseline, family.llm, role.planner, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, ablation.vision-only, ablation.without-touch, task.grasping, task.insertion, object.tight-tolerance, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
  - label: "Real robot · FoCo-WAM · LinkerHand L25, 100 training trajectories and 7/10 fully seated chargers"
    source: "§4.3, Table 2, §5 and §G, pp. 7–8, 19"
    tags: [methodrole.proposed-method, family.wam, family.llm, agent.tool-use, role.planner, topic.dexterous-manipulation, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, trainstage.post-training, transfer.cross-embodiment-transfer, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, task.grasping, task.insertion, object.tight-tolerance, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.single-task-evaluation, probe.error-analysis, metric.success-rate]
    sensors:
      - [modality.touch, granularity.per-finger, signal.normal-force, origin.measured, use.training-target, stage.training-and-inference]
      - [modality.rgb, cameraview.head-camera, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
figures:
  - image: "/paper/p/2612.34891/images/overview.png"
    alt:
      en: "Human wearable recordings, two candidate key poses and the simulation and hardware scenes"
      ko: "사람의 wearable 기록, 두 가지 열쇠 pose 후보와 simulation 및 실물 실험 장면"
    caption:
      en: "The red and green keys illustrate a choice before motion. The hardware panel also shows a coin, but Table 2 reports physical success only for Plug Charger."
      ko: "빨간색과 녹색 열쇠는 실행 전에 비교하는 두 후보다. 실물 사진에는 동전도 있지만 Table 2에 실물 success rate가 실린 task는 Plug Charger뿐이다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.34891v1#page=2"
  - image: "/paper/p/2612.34891/images/architecture.png"
    alt:
      en: "Human pre-training, the dual-arm force observer and the planner’s candidate scoring loop"
      ko: "사람 데이터 pre-training, 양팔 force observer와 planner가 후보를 평가하는 과정"
    caption:
      en: "Follow the hold trajectory in panel c through the same observer as the moving candidates in b. All share the cached history. Table A.1 says the auxiliary diffusion proposal head stays off during nominal probing."
      ko: "오른쪽 (c)의 정지 궤적도 (b)에서 움직이는 후보들과 같은 observer를 거친다. 모두 저장된 관측 이력을 공유한다. Table A.1에 따르면 기본 후보를 검사할 때는 보조 diffusion proposal head를 끈다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.34891v1#page=4"
  - image: "/paper/p/2612.34891/images/stages.png"
    alt:
      en: "Heat map of M1 to M4 stage attainment by three agents across five simulated RoboDojo tasks"
      ko: "RoboDojo simulation 다섯 task에서 세 agent의 M1부터 M4까지 단계별 달성도를 비교한 heat map"
    caption:
      en: "Read across the last row. The key changes hands every time, yet insertion and turning earn zero. The dagger on Deposit Coin marks a different stopping rule when the coin enters the slot."
      ko: "맨 아래 행에서 열쇠는 매번 다른 손으로 넘어가지만 삽입과 회전 점수는 모두 0이다. Deposit Coin의 †는 동전이 투입구에 들어가는 순간 episode가 끝나는 경우를 표시한다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.34891v1#page=6"
---

## At a Glance

- **Problem.** A robot can already feel a charger in its fingers. Repeating that force reading can make an accurate short-term forecast even if the model ignores which way the robot intends to press.
- **Contribution.** Before the robot moves, FoCo-WAM lets a language model compare the proposed press with small shifts of the wrist.
- **Novelty.** The model forecasts the load of holding still from the same observation, subtracts it from each candidate forecast and asks how much better the best correction is than the original plan.
- **Evidence.** Across five RoboDojo tasks with 20 paired layouts each, average progress rose from 24.1 to 42.2 out of 100 over reactive force feedback. Success rose from 11/100 to 14/100.
- **Limitation.** On a real robot the authors compared full plug seating against a vision baseline, 7/10 versus 3/10. The effect of forecasting beyond measured force remains open on hardware.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which way should the robot press?

A two-prong charger turns slightly as the robot picks it up. The plug looks centered from above, yet a pin can meet the faceplate. Pushing straight down then tips the body and puts more load on one side of the grasp. In the physical trials the authors describe a useful response to this failure mode. The model anticipates the uneven load and the wrist shifts sideways toward the opening before pressing. The paper describes this behavior across trials without giving the individual force traces. [§4.3](https://arxiv.org/pdf/2612.34891v1#page=7) · [Hardware and failures](https://arxiv.org/pdf/2612.34891v1#page=19)

Consider the same decision in the simulated Plug Charger task, where the paper specifies the controller inputs and scoring rules. At a planning turn the language model reads a head view, two wrist views and the robot state. It proposes a Cartesian or gripper command. For a move that depends on contact, it calls FoCo-WAM with the proposed motion, the intended operation (insertion here) and a search radius. Inverse kinematics and collision checks filter nearby translations and rotations. The initial radius is 3.5 mm with angular perturbations up to 4.5°. These probes run inside the model. [CoFD’s simulated button controller](/paper/p/2612.21396/) actually retracts the tool and measures the response before deciding. [§3](https://arxiv.org/pdf/2612.34891v1#page=3) · [Table A.1](https://arxiv.org/pdf/2612.34891v1#page=12)

| Part of the query | Plug Charger in simulation |
| --- | --- |
| Shared history | 30 steps of RGB, robot state and four normal forces in newtons, one per pad on two parallel grippers |
| Candidate | 15 × 14 targets spanning 600 ms at 25 Hz. Each arm contributes six joint angles in radians and one normalized opening |
| Reference | Hold the current joint and gripper state for the same horizon, starting with the charger still in the grasp |
| Forecast per step | Four nonnegative forces, probabilities of opposing contact, contact onset, jam and slip, and one tracking deficit in millimeters per arm |

A tracking deficit measures how far the tool falls short along its commanded motion after allowing for ordinary controller lag in free space. A press can therefore look bad even if the grasp stays secure. Both pads can hold the plug while its pins barely advance. [§3.2](https://arxiv.org/pdf/2612.34891v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.34891v1#page=13)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="en" %}

### How finger data become a forecast for a gripper

The authors start with 1,000 hours of human demonstrations. Stereo video, 3D hand poses and finger loads share a clock. The loads come from surface electromyography at the wrist, which estimates force from muscle activity. A frozen Wan 2.1 video encoder compresses the images. Pose and force retain their own time series. For each finger and future step, one of 75 queries reads visual and force features separately. A learned scalar sets the weight of each stream before the model predicts force with a Smooth L1 loss. [§3.1](https://arxiv.org/pdf/2612.34891v1#page=4)

To change this forecast when the wrist moves, a second network learns the change in compressed visual features from three wrist translations and the change in thumb–index opening. On a 20-hour subset it learns to reconstruct the last observed transition, favor the executed motion over a misleading alternative and drive the predicted change to zero for zero motion. The robot can supply those same four values by computing tool motion and gripper opening from its joint targets. A separate adapter maps each gripper’s two log-force readings into five channels. The five-finger hardware uses a five-to-five mapping per hand. [Tables and inputs](https://arxiv.org/pdf/2612.34891v1#page=12) · [Appendix A.1–A.2](https://arxiv.org/pdf/2612.34891v1#page=13)

The robot encodes the scene once for the whole batch of candidates. Forward kinematics and camera calibration locate the tool center in head and wrist feature maps, giving two 7 × 7 patches per arm around the contact site. Each candidate supplies cumulative tool translation and opening changes at steps 0, 3, 7 and 11. Four predicted features follow the last four observed ones. A mask lets the decoder use a future feature only once its step arrives. A change scheduled for step 11 therefore cannot improve the predicted contact at step 3. [Eq. 2](https://arxiv.org/pdf/2612.34891v1#page=5)

A two-layer gated recurrent unit combines the patches, current load, tool-frame motion, candidate features and their differences from holding still. Feature-wise linear modulation (FiLM) scales and shifts internal features according to the conditioning inputs. The force head adds a predicted increment to log(1 + current force), clips the sum at zero, then exponentiates and subtracts one. The event and tracking heads share this recurrent decoder. [§3.2](https://arxiv.org/pdf/2612.34891v1#page=5)

### Why copying the last reading loses during training

The core robot split includes successful motions and contact failures, with 1,114 training episodes, 216 for validation and 193 for testing. Post-training updates 3.10 million parameters across the transferred modules and new heads. The language planner stays fixed. Three losses act on the same forecasts. [Eq. 3](https://arxiv.org/pdf/2612.34891v1#page=5) · [Training details](https://arxiv.org/pdf/2612.34891v1#page=13) · [Data split](https://arxiv.org/pdf/2612.34891v1#page=17)

1. **Fit what happened.** Smooth L1 fits forces on linear and log scales, binary cross-entropy fits contact events and Huber loss fits blockage. Training hides the cached context and force history together 25% of the time.
2. **Change the motion.** With the observation fixed, the executed trajectory should fit the recorded forces better than one borrowed from another episode. Other comparisons pit a jammed command against a 3.5 mm retreat and penalize invented load changes when open jaws stay still in free space.
3. **Change the scale.** The model learns the log ratio of future to current force after adding 0.25 N to both. It also learns pad balance and the ordering of changes relative to holding still. A large squeeze on a stiff object can coexist with little extra resistance from the press.

### Two references decide whether the wrist moves

Before scoring, FoCo-WAM looks back at up to eight cached contexts in this episode and checks earlier forecasts against forces already observed. A weighted fit adjusts scale and offset across channels. It shrinks toward the original forecast when examples are scarce or the adjustment does little good. Below 0.25 N the offset fades in proportion to predicted force, preserving a zero forecast in free space. The remaining error during contact sets an uncertainty score. [Eq. 4](https://arxiv.org/pdf/2612.34891v1#page=5) · [Appendix A.3](https://arxiv.org/pdf/2612.34891v1#page=14)

Holding still is the reference for the extra load on each finger, while the original press is the reference for accepting a wrist correction. For example, suppose a pad would carry 4 N while holding, 7 N after a straight press and 5 N after a sideways correction. These illustrative forecasts give increments of 3 N and 1 N. The insertion score also rewards balanced contact and seating, and penalizes slip, force surges, jamming and lost travel. A move that avoids all resistance by hovering above the outlet loses credit.

If every initial probe predicts a jam, the tool searches eight more positions on a wider ring with larger yaw offsets. A replacement usually needs a score advantage of at least 0.02, plus 0.04 on the wider ring and up to 0.09 more as uncertainty rises. The tool can waive that margin if the original motion is infeasible, the predicted jam probability drops by at least 0.20 or the predicted late blockage falls by at least 1.5 mm. Otherwise a small gain leaves the original plan in place. The controller executes the chosen motion and the next planning turn sees fresh images, state and measured forces. A plug picked up at a severe tilt can remain outside the entire search region. [Eq. 5](https://arxiv.org/pdf/2612.34891v1#page=5) · [Exceptions](https://arxiv.org/pdf/2612.34891v1#page=14) · [Table B.1](https://arxiv.org/pdf/2612.34891v1#page=15)

## Evidence

### Three different charger comparisons

RoboDojo runs two ARX X5 arms in Isaac Sim. All simulation agents use GPT-6.1-Sol, the same motion primitives and the same step limits. Agent-RGB has images and proprioception. Agent-Force adds pad readings after each action. The full agent also gets enlarged wrist crops, reminders, safety checks and the model’s output. The paper tests a tighter control separately. [§4.1](https://arxiv.org/pdf/2612.34891v1#page=6) · [Table B.1](https://arxiv.org/pdf/2612.34891v1#page=15)

| Plug Charger setting | Comparison on matched starts | Completed insertions | Progress out of 100 |
| --- | --- | --- | --- |
| [Simulation, five-task model](https://arxiv.org/pdf/2612.34891v1#page=16) | Agent-Force → full agent | 1/20 → 2/20 (+5 percentage points) | 35.65 → 46.90 |
| [Simulation, charger held out of training](https://arxiv.org/pdf/2612.34891v1#page=17) | Tool output hidden → shown | 0/10 → 2/10 (+20 percentage points) | 41.22 → 54.76 |
| [Real robot, two LinkerHand L25 hands](https://arxiv.org/pdf/2612.34891v1#page=7) | Agent-RGB → adapted FoCo-WAM | 3/10 → 7/10 (+40 percentage points) | Full seating only |

The real robot used ten finger-force channels and RGB from the head and both wrists. The authors adapted the model on 100 physical trajectories including successful insertions and stalls against the faceplate. The robot had to pick up the loose charger and fully seat both pins from ten matched pairs of charger and socket poses. The hardware comparison leaves open how often a planner with reactive finger forces alone would have seated the plug. That initial grasp matters when comparing the protocol with [Contact Harness, where the robot starts with the connector already in its gripper](/paper/p/2611.29377/). [Table 2 and §4.3](https://arxiv.org/pdf/2612.34891v1#page=7) · [Appendix G](https://arxiv.org/pdf/2612.34891v1#page=19)

### What happened on the way to the socket?

In simulation the robot has 400 control steps. A stable lift of at least 5 cm earns 20 points. Moving above the outlet within 20 mm laterally and 20° of tilt and yaw earns another 20. Within 12 mm laterally, insertion depth earns up to 35 points linearly from 3 to 15 mm. Releasing the upright, settled plug at a depth of at least 15 mm earns the last 25. All three agents got full pickup credit. Moving from Agent-Force to FoCo-WAM raised alignment attainment from 55% to 75% and depth attainment from 9.7% to 26.9%. The latter is a fraction of possible stage credit. FoCo-WAM completed only two of twenty trials. The paired 95% interval for the 11.25-point progress gain spans −1.53 to +24.12. [Table C.1](https://arxiv.org/pdf/2612.34891v1#page=15) · [Tables D.2–D.3](https://arxiv.org/pdf/2612.34891v1#page=16)

{% assign stages = page.figures[2] %}
{% include paper-figure.html figure=stages lang="en" %}

Insert Key explains how progress can rise sharply with zero completions. The donor can open too early if it trusts the receiving gripper’s appearance. Checking the predicted gain in opposing contact before release helped the receiver keep the key. Full pickup and handover earn 15 + 30 points. FoCo-WAM earned all 45 on every layout, then scored zero on alignment and insertion and zero on turning. Agent-Force averaged 13.25 points. The authors identify missing shear and torque information as a limitation for turning. The trials also stalled at the preceding stage, so they cannot isolate a cause for the failed turns. [§4.2](https://arxiv.org/pdf/2612.34891v1#page=7) · [Limitations](https://arxiv.org/pdf/2612.34891v1#page=8) · [Table C.1](https://arxiv.org/pdf/2612.34891v1#page=15)

Across the five tasks, the paired progress gain over Agent-Force was 18.08 points (95% interval +10.74 to +25.02). The three extra completions came one each from Plug Charger, Deposit Coin and Sweep Blocks. Fill Egg Holder also stayed at zero successes. Sweep Blocks assigns zero for picking up blocks directly. Both baselines violated that rule on every layout. On the three tasks where every agent obeyed the rules, the gain still averaged 15.58 points. Deposit Coin has the opposite complication. The simulator stops on slot entry while the fingers may still be 12 mm apart, so a successful drop can earn just 75 points. [Appendix C](https://arxiv.org/pdf/2612.34891v1#page=15) · [Tables D.1–D.3](https://arxiv.org/pdf/2612.34891v1#page=16)

### What changes when the planner sees the forecasts?

In the held-out charger comparison both agents run the model with the same prompts, force feedback, wrist crops and safety checks. Only one receives the proposed corrections and turn-level contact diagnostics. Training used the other four tasks. Two layouts changed from failure to success, eight stayed tied, and the 95% interval for progress gain was −1.05 to +30.27. Across this task, held-out Deposit Coin, Fill Pen Holder and Stack Bowls, exposing the output raised success from 11/40 to 17/40. The last two used the five-task model and RoboDojo’s native progress metric. [Table 3](https://arxiv.org/pdf/2612.34891v1#page=7) · [Appendix B](https://arxiv.org/pdf/2612.34891v1#page=15) · [Table D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

On Swap Blocks and Build Tower the same change cut success from 13/20 to 6/20. In three of four lost Swap Blocks comparisons the agent never actively queried the tool. The authors suspect that routine contact messages distracted the planner. In the main five-task runs the tool changed 36 of 134 queried motions, including 20 of 36 on Plug Charger. Median server time per query was 47.2 ms, with a 90th percentile of 2.17 s when fresh video encoding was needed. These times cover the tool call alone. [§4.4](https://arxiv.org/pdf/2612.34891v1#page=7) · [Timing](https://arxiv.org/pdf/2612.34891v1#page=14) · [Tables D.4–D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

### Does the forecast depend on the action?

On 2,860 held-out simulation segments the authors swap in a relative motion from another episode of the same task. For pairs passing a 0.40 N force-change threshold, the model earns credit when the executed motion predicts the recorded forces more closely. Ties earn half. Ignoring the action scores 50%. The five-task model averaged 92.1% across tasks and reached 99.1% on Plug Charger. This tests sensitivity to the recorded action. The alternate branch lacks a paired physical measurement for each proposed wrist shift. [SWAP’s two simulated replays](/paper/p/2612.11970/) answer a complementary question by keeping the push fixed and varying the friction field. [Table E.1](https://arxiv.org/pdf/2612.34891v1#page=17)

Offline tests also separate training diversity from online calibration. On 526 charger segments, excluding chargers from training, calibration lowered mean absolute error from 1.739 to 1.465 N with four training tasks and from 0.763 to 0.738 N with eleven. The human experiment has a different clock. On 157,447 segments after removing training overlap, the 500-hour checkpoint scored 425.06 mN with video alone and 241.08 mN with video and force. Its 15 steps cover 500 ms at 30 Hz. The controlled scaling curve stops at 500 hours within the 1,000-hour corpus. [Table E.3](https://arxiv.org/pdf/2612.34891v1#page=18) · [Table F.1](https://arxiv.org/pdf/2612.34891v1#page=19)

## Further Analysis

Holding still provides a practical way to separate the load of carrying a plug from the resistance a new press might add.

**Limitation (my reading).** The matched comparison bundles wrist corrections with routine diagnostics, so it cannot tell us which message helped insertion or hurt block rearrangement. [Tables B.1](https://arxiv.org/pdf/2612.34891v1#page=15) [and D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

**Proposed check.** On the same charger and block layouts, independently switch corrections and routine diagnostics on or off while keeping force feedback and model calls fixed, then compare full completions and the first stage where each pair diverges.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 충전기를 쥐고만 있어도 손가락에 힘이 걸린다. 모델이 다음에 어느 쪽으로 누를지 무시하고 지금 읽은 힘을 그대로 내놓아도 짧은 구간의 평균 예측 오차는 작을 수 있다.
- **기여.** FoCo-WAM을 쓰면 언어 모델이 충전기를 누르기 전에 원래 계획대로 움직일 때와 손목을 조금 옮겨 누를 때의 결과를 비교할 수 있다.
- **Novelty.** 같은 관측에서 정지 상태의 힘을 예측해 각 후보의 예측값에서 뺀다. 가장 좋은 수정안이 원안보다 얼마나 나은지 따져 실제로 동작을 바꿀지 결정한다.
- **검증.** RoboDojo 다섯 task에서 각각 초기 배치 20개를 맞춰 실행했다. 동작 후 힘을 받는 agent와 비교해 100점 만점의 평균 진행 점수는 24.1점에서 42.2점으로, 성공 횟수는 100회 중 11회에서 14회로 늘었다.
- **한계.** 실물에서 플러그를 끝까지 꽂은 횟수는 영상 기반 agent가 3/10, FoCo-WAM이 7/10이었다. 실측 힘을 이미 쓰는 실물 로봇에 예측을 더하면 얼마나 나아지는지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 어느 쪽으로 눌러야 핀이 들어갈까?

로봇이 핀 두 개가 달린 충전기를 집어 올릴 때 몸체가 손안에서 조금 돌아갔다. 위에서 보면 플러그가 콘센트 중앙에 있어도 한쪽 핀이 구멍 옆 판에 걸릴 수 있다. 그대로 누르면 몸체가 기울면서 한쪽 손가락에 힘이 쏠린다. 저자들은 실물 실험에서 이런 실패를 피한 동작을 설명한다. 모델이 손가락 힘의 불균형을 예상하자 로봇이 누르기 전에 손목을 옆으로 움직여 핀을 구멍에 맞췄다. 논문은 여러 시행에서 관찰한 경향을 설명하며 개별 시행의 힘 곡선은 제공하지 않는다. [§4.3](https://arxiv.org/pdf/2612.34891v1#page=7) · [실물 장비와 실패 사례](https://arxiv.org/pdf/2612.34891v1#page=19)

제어 입력과 채점 기준이 명시된 simulation의 Plug Charger에서 같은 결정을 따라가 보자. 언어 모델은 계획을 세울 때마다 머리와 양쪽 손목의 영상, 로봇 상태를 보고 Cartesian 좌표로 목표 pose를 정하거나 그리퍼에 보낼 명령을 만든다. 접촉이 중요한 동작에서는 원안과 동작의 목적, 주변을 탐색할 반경을 FoCo-WAM에 넘긴다. 여기서 목적은 삽입이다. 도구는 원안 근처에서 위치와 회전을 바꾼 후보를 만들고 inverse kinematics와 충돌 검사로 실행 가능한 궤적을 추린다. 첫 탐색 반경은 3.5 mm이고 각도는 ±4.5°까지 바꾼다. 여기까지는 모델 안에서만 동작을 시험한다. [CoFD의 모사 버튼 실험](/paper/p/2612.21396/)에서는 controller가 실제로 도구를 뒤로 움직이고 그 반응을 측정한 뒤 결정한다. [§3](https://arxiv.org/pdf/2612.34891v1#page=3) · [Table A.1](https://arxiv.org/pdf/2612.34891v1#page=12)

| 구성 요소 | Plug Charger simulation에서 오가는 값 |
| --- | --- |
| 공통 관측 이력 | 최근 30 step의 RGB, 로봇 상태, 평행 그리퍼 두 개의 pad별 normal force 네 채널(N) |
| 동작 후보 | 25 Hz에서 600 ms에 해당하는 15 × 14 목표값. 팔마다 관절각 여섯 개(rad)와 정규화한 그리퍼 벌림 하나 |
| 정지 기준 | 충전기를 쥔 현재 관절과 그리퍼 상태를 같은 시간 동안 유지하는 궤적 |
| 매 step의 예측 | 음수가 아닌 힘 네 개, 양쪽 pad가 마주 잡을 확률, 새 접촉·걸림·미끄러짐 확률과 팔별 추종 오차(mm) |

여기서 추종 오차는 도구가 명령을 따라가지 못한 거리에서 자유 공간에서도 controller 지연 때문에 생기는 오차를 제외한 값이다. 양쪽 pad가 플러그를 잘 잡고 있어도 핀이 거의 전진하지 않았다면 누르는 동작은 낮은 점수를 받을 수 있다. [§3.2](https://arxiv.org/pdf/2612.34891v1#page=5) · [부록 A.2](https://arxiv.org/pdf/2612.34891v1#page=13)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="ko" %}

### 사람 손가락에서 배운 예측을 그리퍼로 옮기는 과정

저자들은 사람의 동작을 1,000시간 기록했다. 양안 영상과 3D 손 자세, 손가락에 걸리는 힘을 시간에 맞춰 모았다. 이때 손가락 힘은 손목에서 근육의 전기 활동을 읽는 표면 근전도(sEMG)로 추정했다. 가중치를 고정한 Wan 2.1 video encoder에 영상을 넣어 압축하고, 자세와 힘은 각각 원래 시계열로 유지한다. 다섯 손가락과 미래 15 step의 조합마다 하나씩 둔 query 75개가 영상과 힘의 특징을 따로 읽는다. 모델은 각 query에서 두 특징을 어떤 비율로 섞을지 학습하고, 그 결과로 예측한 힘에 Smooth L1 loss를 적용한다. [§3.1](https://arxiv.org/pdf/2612.34891v1#page=4)

손목을 옮겼을 때 예측도 달라지려면 동작과 그 결과를 연결해야 한다. 별도 network가 손목의 세 축 이동량과 엄지·검지 사이 거리의 변화량을 받아 압축된 영상 특징이 얼마나 달라질지 예측한다. 20시간 분량의 자료에서 마지막으로 관측한 변화를 복원하고, 혼동하기 쉬운 다른 동작보다 실제 동작에 높은 순위를 주며, 움직임이 없을 때는 예측 변화량도 0으로 만들도록 학습한다. 로봇은 관절 목표에서 도구의 이동량과 그리퍼 벌림의 변화를 계산해 같은 네 값을 만든다. 힘에는 그리퍼별 두 채널을 로그로 압축한 뒤 다섯 채널로 옮기는 adapter를 쓴다. 실물 로봇은 손마다 손가락이 다섯 개라서 adapter의 입력과 출력이 모두 다섯 채널이다. [Table A.1](https://arxiv.org/pdf/2612.34891v1#page=12) · [부록 A.1–A.2](https://arxiv.org/pdf/2612.34891v1#page=13)

후보마다 같은 장면을 다시 인코딩할 필요는 없다. Forward kinematics와 카메라 보정값으로 도구 중심점이 머리와 손목 카메라의 feature map 어디에 맺히는지 찾고, 그 주변의 7 × 7 patch를 팔마다 두 장씩 뽑아 둔다. 후보별로 0, 3, 7, 11번째 step까지 누적된 도구 이동량과 벌림 변화량을 구한다. 여기서 예측한 특징 네 개를 마지막으로 관찰한 특징 네 개 뒤에 붙인다. 각 특징은 해당 step에 도달해야 볼 수 있게 가린다. 따라서 11번째에 예정된 보정이 3번째의 접촉 예측에 미리 반영될 수 없다. [식 2](https://arxiv.org/pdf/2612.34891v1#page=5)

두 층의 순환 신경망인 GRU가 접촉부 patch, 현재 힘, 도구 좌표계에서 본 운동, 후보별 특징과 정지 시 특징의 차이를 결합한다. FiLM은 조건에 따라 내부 특징의 크기와 오프셋을 조절한다. Force head는 현재 힘에 1을 더해 로그를 취한 값에 예측 증가량을 더한다. 합이 음수면 0으로 만든 다음 지수 함수를 적용하고 1을 빼 힘의 단위로 돌아온다. 접촉 사건과 추종 오차를 출력하는 두 head도 같은 decoder를 쓴다. [§3.2](https://arxiv.org/pdf/2612.34891v1#page=5)

### 직전의 힘을 복사하면 어떤 loss가 커질까?

로봇의 기본 다섯 task 자료에는 성공한 동작과 접촉에 실패한 동작이 모두 들어 있다. 학습 1,114개, 검증 216개, 시험 193개 episode로 나눴다. Post-training에서는 사람 데이터에서 옮겨 온 모듈과 새 head를 합쳐 310만 개의 파라미터를 갱신한다. 언어 모델의 가중치는 고정한다. 같은 예측에 다음 세 종류의 loss를 적용한다. [식 3](https://arxiv.org/pdf/2612.34891v1#page=5) · [학습 세부 조건](https://arxiv.org/pdf/2612.34891v1#page=13) · [자료 분할](https://arxiv.org/pdf/2612.34891v1#page=17)

1. **기록된 결과를 맞춘다.** 원래 단위와 로그 단위의 힘에는 Smooth L1, 접촉 사건에는 binary cross-entropy, 움직임이 막힌 거리에는 Huber loss를 쓴다. 저장한 관측 문맥과 힘 이력을 25% 확률로 함께 가린다.
2. **관측을 고정하고 동작을 바꾼다.** 같은 힘 이력에서 다른 episode의 궤적을 넣었을 때보다 실제 동작을 넣었을 때 기록된 힘을 더 잘 맞혀야 한다. 걸린 채 누르는 동작과 축을 따라 3.5 mm 물러나는 동작도 구별한다. 빈 공간에서 그리퍼를 벌린 채 정지했는데 힘이 달라진다고 예측해도 손실을 준다.
3. **힘의 크기가 달라도 통하는 관계를 배운다.** 미래 힘과 현재 힘에 각각 0.25 N을 더한 뒤 두 값의 비율에 로그를 취해 학습한다. 양쪽 pad 사이의 힘 균형과 정지 상태 대비 변화량의 순위도 맞춘다. 단단한 물체를 이미 세게 쥐고 있으면 총힘이 커도 이번에 누르면서 더해지는 저항은 작을 수 있다.

### 손목을 옮길지 정하는 두 가지 기준

점수를 매기기 전, FoCo-WAM은 현재 episode에 저장해 둔 과거 관측 문맥을 최대 여덟 개까지 꺼낸다. 그때의 예측과 이후 이미 관측된 힘을 비교해 여러 채널에 공통으로 적용할 배율과 오프셋을 구한다. 표본이 적거나 보정 효과가 작으면 원래 예측에 가까운 값을 쓴다. 0.25 N 아래에서는 오프셋의 영향도 함께 줄여 힘이 0이면 그대로 0을 유지한다. 접촉 중 남은 오차로 현재 예측이 얼마나 불확실한지도 추정한다. [식 4](https://arxiv.org/pdf/2612.34891v1#page=5) · [부록 A.3](https://arxiv.org/pdf/2612.34891v1#page=14)

손가락에 추가로 걸릴 힘을 계산할 때는 정지 상태가 기준이고, 손목 수정안을 채택할 때는 원래 누르기 동작이 기준이다. 계산을 설명하기 위해 한쪽 pad의 예측값이 정지 시 4 N, 곧장 누르면 7 N, 옆으로 옮겨 누르면 5 N이라고 하자. 각각 더해진 힘은 3 N과 1 N이다. 삽입 점수에는 힘의 균형과 핀이 들어가는 정도도 반영한다. 미끄러짐, 힘의 급증, 걸림, 전진하지 못한 거리는 감점한다. 콘센트 위에 떠 있어서 아무 저항도 받지 않는 후보 역시 점수가 깎인다.

첫 후보들이 모두 걸릴 것으로 예측되면 탐색 반경과 yaw 변화 폭을 넓혀 원 위의 여덟 위치를 더 살핀다. 보통 수정안의 점수가 원안보다 최소 0.02 높아야 한다. 확장 탐색에서는 여기에 0.04를 더하고, 불확실성에 따라 최대 0.09를 더 요구한다. 원안이 기구학적으로 불가능하거나, 수정안이 예측한 걸림 확률을 0.20 이상 낮추거나, 후반부에 막히는 거리를 1.5 mm 이상 줄이면 이 조건을 건너뛸 수 있다. 이런 예외가 없고 점수 차이가 작으면 원안을 유지한다. Controller가 선택한 동작을 실행한 뒤 다음 계획 시점에 새 영상과 상태, 측정된 힘을 읽는다. 처음부터 충전기를 심하게 기울여 쥐었다면 탐색 범위 안에 해결책이 없을 수도 있다. [식 5](https://arxiv.org/pdf/2612.34891v1#page=5) · [예외 조건](https://arxiv.org/pdf/2612.34891v1#page=14) · [Table B.1](https://arxiv.org/pdf/2612.34891v1#page=15)

## 검증 결과

### 충전기를 꽂는 실험에서 세 번 달라진 비교 조건

RoboDojo는 Isaac Sim에서 ARX X5 두 팔을 움직인다. Simulation에 참여한 모든 agent는 GPT-6.1-Sol과 같은 motion primitive, 같은 step 제한을 쓴다. Agent-RGB는 영상과 로봇의 고유감각을 받는다. Agent-Force는 동작을 실행한 뒤 pad에서 읽은 힘도 받는다. FoCo-WAM을 갖춘 agent에는 손목 영상 두 배 확대, 도구 사용 안내, 안전 검사와 모델 출력이 더해진다. 저자들은 비교 조건을 더 엄격하게 맞춘 실험을 따로 했다. [§4.1](https://arxiv.org/pdf/2612.34891v1#page=6) · [Table B.1](https://arxiv.org/pdf/2612.34891v1#page=15)

| Plug Charger 환경 | 초기 조건을 맞춘 비교 | 삽입 성공 횟수 | 진행 점수(100점 만점) |
| --- | --- | --- | --- |
| [기본 다섯 task를 학습한 simulation](https://arxiv.org/pdf/2612.34891v1#page=16) | Agent-Force → FoCo-WAM | 1/20 → 2/20 (+5%p) | 35.65 → 46.90 |
| [충전기를 학습에서 뺀 simulation](https://arxiv.org/pdf/2612.34891v1#page=17) | 도구 출력 숨김 → 제공 | 0/10 → 2/10 (+20%p) | 41.22 → 54.76 |
| [LinkerHand L25 두 손을 단 실물](https://arxiv.org/pdf/2612.34891v1#page=7) | Agent-RGB → 실물에 적응한 FoCo-WAM | 3/10 → 7/10 (+40%p) | 두 핀의 완전 삽입만 판정 |

실물 로봇은 손가락 힘 열 채널과 머리 및 두 손목의 RGB 영상을 썼다. 저자들은 핀이 끝까지 들어간 경우와 콘센트 표면에 걸린 경우를 포함한 실물 궤적 100개로 모델을 추가 학습했다. 충전기와 콘센트의 초기 pose 조합 열 개를 양쪽에 똑같이 주고, 고정하지 않은 충전기를 집어 두 핀을 끝까지 꽂아야 성공으로 판정했다. 실물 비교만으로는 동작 후 손가락 힘을 받는 planner가 몇 번이나 충전기를 끝까지 꽂았을지 알 수 없다. 처음 쥐는 과정까지 실험에 들어간다는 점은 [커넥터를 그리퍼에 미리 쥐여 주고 시작한 Contact Harness](/paper/p/2611.29377/)와 비교할 때도 중요하다. [Table 2와 §4.3](https://arxiv.org/pdf/2612.34891v1#page=7) · [부록 G](https://arxiv.org/pdf/2612.34891v1#page=19)

### 콘센트에 도달하기까지 어디서 점수가 올랐을까?

Simulation의 제한은 400 control step이다. 충전기를 안정적으로 잡고 5 cm 이상 들어 올리면 20점이다. 콘센트 위에서 수평 오차를 20 mm 이내, 기울기와 yaw 오차를 20° 이내로 맞추면 20점을 더 받는다. 수평 오차가 12 mm 이내일 때는 핀이 3 mm에서 15 mm까지 들어간 깊이에 비례해 최대 35점을 받는다. 깊이 15 mm 이상에서 손을 놓고 플러그가 똑바로 선 채 안정되면 마지막 25점이다. 세 agent 모두 들어 올리는 단계는 만점이었다. Agent-Force에서 FoCo-WAM으로 바꾸자 정렬 달성도는 55%에서 75%로, 삽입 깊이 달성도는 9.7%에서 26.9%로 올랐다. 뒤의 수치는 깊이 단계의 배점 중 실제로 얻은 비율이다. 끝까지 성공한 시행은 20회 중 두 번이었다. 진행 점수 차이 11.25점에 대한 paired 95% 신뢰구간은 −1.53점에서 +24.12점까지다. [Table C.1](https://arxiv.org/pdf/2612.34891v1#page=15) · [Tables D.2–D.3](https://arxiv.org/pdf/2612.34891v1#page=16)

{% assign stages = page.figures[2] %}
{% include paper-figure.html figure=stages lang="ko" %}

Insert Key를 보면 한 번도 완료하지 못해도 진행 점수가 크게 오를 수 있는 이유가 드러난다. 받는 쪽 그리퍼가 열쇠를 잡은 것처럼 보이면 주는 쪽이 너무 일찍 열릴 수 있다. 놓기 전에 받는 쪽의 두 pad가 마주 잡을 확률이 정지 시보다 얼마나 높아지는지 확인하자 열쇠를 안정적으로 넘기는 데 도움이 됐다. 열쇠를 들면 15점, 넘기면 30점이다. FoCo-WAM은 모든 배치에서 이 45점을 얻었고, 이어지는 정렬·삽입과 회전은 모두 0점이었다. Agent-Force는 평균 13.25점이었다. 저자들은 열쇠를 돌릴 때 전단력과 토크를 모르는 것이 한계라고 지적한다. 앞선 삽입 단계에서도 이미 막혔으므로 회전 실패의 원인을 이 실험에서 따로 확인하기는 어렵다. [§4.2](https://arxiv.org/pdf/2612.34891v1#page=7) · [저자가 밝힌 한계](https://arxiv.org/pdf/2612.34891v1#page=8) · [Table C.1](https://arxiv.org/pdf/2612.34891v1#page=15)

다섯 task에서 Agent-Force 대비 진행 점수는 평균 18.08점 올랐다(95% 신뢰구간 +10.74~+25.02점). 성공이 한 번씩 늘어난 task는 Plug Charger, Deposit Coin, Sweep Blocks다. Fill Egg Holder도 마지막까지 성공한 시행은 없었다. Sweep Blocks에서는 빗자루를 쓰지 않고 블록을 직접 집으면 0점이다. 두 baseline은 모든 배치에서 이 규칙을 어겼다. 모든 agent가 규칙을 지킨 세 task로 좁혀도 점수 차이는 평균 15.58점이었다. Deposit Coin에서는 반대 상황이 생긴다. 그리퍼를 12 mm만 벌린 채 동전을 밀어 넣어도 투입구 진입과 동시에 simulation이 끝나므로 성공하고도 75점만 받을 수 있다. [부록 C](https://arxiv.org/pdf/2612.34891v1#page=15) · [Tables D.1–D.3](https://arxiv.org/pdf/2612.34891v1#page=16)

### Planner에게 예측을 보여주면 무슨 차이가 생길까?

충전기를 학습에서 뺀 실험에서는 두 agent가 같은 prompt, 힘 피드백, 손목 영상 확대와 안전 검사를 쓰고 내부 모델 계산까지 똑같이 수행한다. 한쪽에만 동작 수정안과 매 계획 시점의 접촉 진단을 전달한다. 다른 네 task로 학습한 모델에서 두 배치는 실패에서 성공으로 바뀌었고 여덟 배치는 결과가 같았다. 진행 점수 차이의 95% 신뢰구간은 −1.05~+30.27점이다. 여기에 같은 방식으로 학습에서 뺀 Deposit Coin과 새 task인 Fill Pen Holder, Stack Bowls를 합치면 예측을 보여줬을 때 성공이 11/40에서 17/40으로 늘었다. 뒤의 두 task에는 다섯 task를 학습한 모델과 RoboDojo 자체 진행 지표를 사용했다. [Table 3](https://arxiv.org/pdf/2612.34891v1#page=7) · [부록 B](https://arxiv.org/pdf/2612.34891v1#page=15) · [Table D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

Swap Blocks와 Build Tower에서는 같은 변경으로 성공이 13/20에서 6/20으로 줄었다. Swap Blocks에서 예측을 받은 쪽이 진 네 쌍 중 세 쌍에서는 도구를 직접 호출한 적도 없었다. 저자들은 계획을 세울 때마다 따라오는 접촉 메시지가 여러 단계의 순서를 정하는 데 방해가 됐을 가능성을 제시한다. 기본 다섯 task에서 호출 134회 중 실제 동작을 수정한 것은 36회였고, 그중 Plug Charger에서는 36회 호출해 20회 바꿨다. 서버의 요청당 처리 시간 중앙값은 47.2 ms이고, 영상을 새로 인코딩해야 하는 경우가 있어 90백분위수는 2.17초에 달했다. 이 시간은 도구 호출 구간만 잰 값이다. [§4.4](https://arxiv.org/pdf/2612.34891v1#page=7) · [시간 측정](https://arxiv.org/pdf/2612.34891v1#page=14) · [Tables D.4–D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

### 동작이 바뀌면 예측도 달라질까?

저자들은 학습에 쓰지 않은 simulation 구간 2,860개에서 같은 task의 다른 episode에서 가져온 상대 궤적을 대신 입력했다. 힘 변화가 0.40 N을 넘는 쌍에서 실제 동작을 넣었을 때 기록된 힘을 더 잘 맞히면 정답이고 동점은 절반만 인정한다. 동작을 무시하는 모델은 50%를 얻는다. 다섯 task를 학습한 모델은 task별 정답률의 평균이 92.1%였고 Plug Charger에서 99.1%를 기록했다. 이는 기록된 동작에 예측이 얼마나 민감한지 확인한 결과다. 다른 방향으로 손목을 움직였을 때 생길 힘을 각 후보마다 실측해 짝지은 자료는 없다. [같은 밀기 동작을 두 번 재생하는 SWAP](/paper/p/2612.11970/)은 동작을 고정하고 마찰장을 바꿔 접촉 예측을 검증한다. [Table E.1](https://arxiv.org/pdf/2612.34891v1#page=17)

오프라인 실험에서는 학습 task의 다양성과 실행 중 보정의 효과도 나눠 볼 수 있다. 충전기를 학습에서 제외하고 충전기 구간 526개에서 측정한 평균 절대 오차는 네 task를 학습했을 때 보정 전 1.739 N에서 보정 후 1.465 N으로, 열한 task를 학습했을 때 0.763 N에서 0.738 N으로 줄었다. 사람 데이터에서는 시간 간격이 다르다. 학습 자료와 중복을 제거한 157,447개 구간에서 500시간 학습한 모델의 오차는 영상만 쓸 때 425.06 mN, 영상과 힘을 함께 쓸 때 241.08 mN이었다. 여기서는 30 Hz이므로 15 step이 500 ms다. 사람 자료 전체는 1,000시간이며 학습량에 따른 통제 비교는 500시간까지 제시했다. [Table E.3](https://arxiv.org/pdf/2612.34891v1#page=18) · [Table F.1](https://arxiv.org/pdf/2612.34891v1#page=19)

## 추가 분석

가만히 쥐고 있을 때를 기준으로 삼으면 플러그를 들고 있는 데 드는 힘과 이번에 누르면서 새로 걸릴 저항을 나눠 볼 수 있다.

**한계(필자의 판단).** 조건을 맞춘 실험에서도 손목 수정안과 매번 받는 접촉 진단을 함께 바꿨으므로, 어느 정보가 삽입을 돕고 블록 재배치를 방해했는지 분리하기 어렵다. [Table B.1](https://arxiv.org/pdf/2612.34891v1#page=15) · [Table D.5](https://arxiv.org/pdf/2612.34891v1#page=17)

**확인 제안.** 같은 충전기와 블록 배치에서 힘 피드백과 모델 호출은 유지하고 수정안과 정기 진단의 전달 여부를 독립적으로 바꿔, 완전 성공 횟수와 각 쌍의 결과가 처음 갈리는 단계를 비교해 보자.
