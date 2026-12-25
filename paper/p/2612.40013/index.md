---
layout: paper-brief
nav_exclude: true
section: paper
title: "Virtual Hand: Test-Time Grasp Canonicalization for Sim-Trained VLAs in Precision Insertion"
description: "Virtual Hand redraws the arm so a sim-trained π₀.₅ sees its training grasp while a real pin sits 20° off. Why did the action map alone fail in simulation?"
paper_id: arxiv:2612.40013
permalink: /paper/p/2612.40013/
comment_id: paper-2612.40013
date: '2026-12-25'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Kai Pei", "Jiaqi Shan", "Boyu Yang", "Chencheng Wu", "Siqi Zhang", "Jiakang Wang", "Qiufeng Wang", "Yaran Chen"]
affiliations: ["Xi’an Jiaotong-Liverpool University", "University of New South Wales"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40013v1
aliases: ["Virtual Hand", "grasp canonicalization", "twin-mediated observation", "virtual TCP"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40013v1
  - label: Video
    url: https://arxiv.org/src/2612.40013v1/anc/VirtualHand_video.mp4
summary: "Virtual Hand turns the real gripper until an off-nominal part stands as in training, then redraws the arm so a sim-trained π₀.₅ sees its training grasp. On a real FR3 with 2.5 mm radial clearance it succeeded in 90.8% of 120 episodes, and in simulation the same action map without the redrawn arm failed in every episode."
summary_ko: "Virtual Hand는 실제 gripper를 돌려 비뚤게 잡힌 부품을 학습 때처럼 세우고, 팔을 다시 그려 simulation에서만 학습한 π₀.₅에 학습 때의 grasp를 보여준다. 반경 방향 여유 2.5 mm인 실물 FR3 삽입에서 120 episode 중 90.8%를 성공했고, simulation에서 팔을 다시 그리지 않고 같은 action 변환만 쓴 조건은 모든 episode에서 실패했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.empirical-analysis, family.vla, transfer.sim-to-real, goal.robustness, goal.success-improvement, release.demo-video]
featured_tags: [transfer.sim-to-real, task.insertion, lineage.pi0-5-based, trainstage.test-time-adaptation, issue.shortcut-learning]
conditions:
  - label: "MuJoCo scripted expert · nominal grasp only · about 130k frames at 10 Hz per task"
    source: "§III-A"
    tags: [resourcerole.training-source, datasource.simulation-data, collectionmethod.scripted-collection, sim.mujoco, task.insertion, task.assembly, object.rigid-object, dataunit.frame, annotation.action-label]
  - label: "π₀.₅ · LoRA fine-tuning per task on composited renders · 30k steps, batch 32, no state input"
    source: "§III-A"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, trainstage.fine-tuning, adapt.lora, learning.imitation-learning, traincoverage.single-task-training, datasource.simulation-data, sim.mujoco, task.insertion, modality.language, cameraview.multi-view, action.cartesian-delta, frame.robot-base-frame, execution.action-chunking]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Grasp and socket estimator · DINOv2-small keypoints from three camera views · 36k rendered states per task, tested on 4,000 renders"
    source: "§III-B"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, role.state-estimator, family.vision-encoder, taskgen.state-estimation, learning.supervised-learning, datasource.simulation-data, annotation.object-pose, cameraview.multi-view, protocol.offline-evaluation, metric.pose-error]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.inference-only]
  - label: "Real FR3 · R, camera images + π₀.₅ · unperturbed hand-off · pin 0%, hex 35%, 20 episodes each"
    source: "§IV-A–B, Table II"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, transfer.sim-to-real, exposure.zero-shot, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, task.assembly, object.rigid-object, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real FR3 · T, nominal twin + π₀.₅ · unperturbed hand-off · pin 60%, hex 35% · pin failures follow tip offset, AUC 0.92"
    source: "§IV-A–B, Table II"
    tags: [methodrole.baseline, modelname.pi0-5, transfer.sim-to-real, transfer.real-to-sim, exposure.zero-shot, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, probe.error-analysis, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, stage.inference-only]
  - label: "Real FR3 · E, estimated twin + π₀.₅ · unperturbed hand-off · pin 40%, hex 70%"
    source: "§IV-A–B, Table II"
    tags: [methodrole.baseline, modelname.pi0-5, transfer.sim-to-real, transfer.real-to-sim, exposure.zero-shot, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, stage.inference-only]
  - label: "Real FR3 · V, Virtual Hand + π₀.₅ · unperturbed hand-off · pin 100%, hex 90%"
    source: "§III-C, §IV-A, §IV-D, Table II"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, trainstage.test-time-adaptation, ablation.frozen-policy, transfer.sim-to-real, transfer.real-to-sim, exposure.zero-shot, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, task.assembly, object.rigid-object, modality.language, cameraview.multi-view, action.cartesian-delta, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, stage.inference-only]
      - [modality.force-torque, use.controller-feedback, stage.inference-only]
  - label: "Real FR3 · V + π₀.₅ · hand-off perturbed by ±15° or ±20° pin tilt and ±25° hex roll · 88.8% of 80 episodes"
    source: "§IV-D, Table III"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.test-time-adaptation, ablation.frozen-policy, transfer.sim-to-real, transfer.real-to-sim, exposure.zero-shot, exposure.out-of-distribution, unseen.unseen-pose, robust.object-perturbation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.force-torque, use.controller-feedback, stage.inference-only]
  - label: "Real FR3 · R and E + ACT · pin, unperturbed hand-off · 0% and 20%"
    source: "§IV-A, §IV-D, Table II"
    tags: [methodrole.baseline, modelname.act, learning.imitation-learning, datasource.simulation-data, transfer.sim-to-real, exposure.zero-shot, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real FR3 · V + ACT · pin · 100% unperturbed, 87.5% of 40 perturbed on the same placements, tilts and seeds as π₀.₅"
    source: "§IV-A, §IV-D, Tables II–III"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, backbone.transformer, learning.imitation-learning, datasource.simulation-data, trainstage.test-time-adaptation, ablation.frozen-policy, transfer.sim-to-real, transfer.real-to-sim, exposure.zero-shot, exposure.out-of-distribution, unseen.unseen-pose, robust.object-perturbation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.insertion, execution.action-chunking, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Simulation, exact poses · T and E + π₀.₅ · response to pin tilt and hex roll, 100 episodes per point · E removes 5–12% of small tip offsets"
    source: "§IV-C, Fig. 4"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, task.insertion, issue.shortcut-learning, auditoutcome.spurious-correlation, probe.input-perturbation, ablation.oracle-state, robust.object-perturbation, protocol.closed-loop-rollout, metric.pose-error, metric.success-rate]
  - label: "Simulation, exact poses · action map with the real arm drawn · pin tilts 5–20°, 100 episodes per tilt · 0% against 99.8%"
    source: "§IV-E, Table IV"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.simulation, task.insertion, issue.shortcut-learning, issue.distribution-shift, probe.controlled-ablation, ablation.oracle-state, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "Simulation, exact poses · V + π₀.₅ · pin tilts to 45°, hex rolls to 25°, plug tilts to 20° · 99.8% on the pin"
    source: "§IV-E, Fig. 5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.test-time-adaptation, ablation.frozen-policy, ablation.oracle-state, evalenv.simulation, task.insertion, evalcoverage.multi-task-evaluation, robust.object-perturbation, probe.stress-test, exposure.out-of-distribution, unseen.unseen-pose, statistics.confidence-interval, goal.precision, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "Simulation, exact poses · GR, π₀.₅ retrained with tilts within ±30° · pin · 98% in range, 72% at 40°, 34% at 45°"
    source: "§IV-E, Fig. 5"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, adapt.lora, datasource.simulation-data, evalenv.simulation, task.insertion, probe.matched-baseline, ablation.data-matched, ablation.compute-matched, ablation.oracle-state, robust.object-perturbation, exposure.in-distribution, exposure.out-of-distribution, statistics.confidence-interval, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
figures:
  - image: /paper/p/2612.40013/images/virtual-hand-fig1-episode.png
    alt:
      en: "Twin renders of a pin tilted 23° in the gripper, the tilted real hand and the redrawn hand at the nominal grasp, with a photo of the real insertion and arrows from pose estimation to action mapping."
      ko: "Gripper 안에서 23° 기운 pin, 기울어진 실제 손, nominal grasp로 다시 그린 손의 twin 렌더와 실물 삽입 사진, 자세 추정에서 action 변환까지 이어지는 화살표."
    caption:
      en: "Compare panels (b) and (c). The pin stands in the same place in both and only the hand differs. Panel (b) shows where the real hand is, and (c) is what π₀.₅ is shown. Everything except photo (d) is a twin render."
      ko: "(b)와 (c)를 비교해 보자. 두 그림에서 pin은 같은 자리에 서 있고 손만 다르다. (b)는 실제 손의 자세이고 (c)는 π₀.₅에 보여주는 손이다. 사진 (d)를 뺀 나머지는 모두 twin 렌더다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40013v1#page=2
  - image: /paper/p/2612.40013/images/virtual-hand-fig3-tasks.png
    alt:
      en: "Camera photos of an orange pin above a two-block socket and a hex shaft above a round socket with a hex recess, and a twin render of a gripper holding a plug."
      ko: "두 블록으로 된 socket 위의 주황색 pin과 육각 홈이 있는 둥근 socket 위의 hex shaft를 찍은 사진, plug를 쥔 gripper의 twin 렌더."
    caption:
      en: "The pin in (a) extends far below the gripper, which is out of frame at the top, so a small tilt in the hand moves its tip a long way. The hex shaft in (b) must also match the roll of the recess. Panel (c) is a twin render because the plug task runs only in simulation."
      ko: "(a)의 pin은 화면 위쪽 밖에 있는 gripper에서 길게 내려와 있어 손 안에서 조금만 기울어도 끝이 크게 움직인다. (b)의 hex shaft는 홈의 roll까지 맞아야 한다. (c)는 plug 과제를 simulation에서만 하기 때문에 twin 렌더다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40013v1#page=4
  - image: /paper/p/2612.40013/images/virtual-hand-fig4-offset-response.png
    alt:
      en: "Two plots of error at the socket mouth against in-hand offset for the nominal twin, the estimated twin and Virtual Hand, one for pin tilt and one for hex roll."
      ko: "Pin의 tilt와 hex의 roll에 대해 nominal twin, estimated twin, Virtual Hand의 socket 입구 오차를 in-hand offset에 따라 그린 두 그래프."
    caption:
      en: "Follow the orange E line. E is the only condition that shows the policy the offset, yet it stays near the dashed line where nothing is corrected. The inset enlarges tilts of 1° and 2°. The blue V line stays at the bottom."
      ko: "주황색 E 선을 따라가 보자. Policy에 offset을 보여주는 조건은 E뿐인데도 아무것도 보정하지 않은 점선 근처에 머문다. 작은 그림은 1°와 2°의 tilt를 확대한 것이다. 파란색 V 선은 바닥에 붙어 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.40013v1#page=5
  - image: /paper/p/2612.40013/images/virtual-hand-fig5-sim-sweeps.png
    alt:
      en: "Four simulation plots of success rate and mouth error against in-hand tilt or roll for Virtual Hand, the retrained GR policy, the nominal twin and the estimated twin on the pin, hex shaft and plug tasks."
      ko: "Pin, hex shaft, plug 과제에서 Virtual Hand, 다시 학습한 GR policy, nominal twin, estimated twin의 성공률과 mouth error를 in-hand tilt 또는 roll에 따라 그린 simulation 그래프 네 개."
    caption:
      en: "In (a), green GR stays with blue V inside its ±30° training range and drops at 40° and 45°. Panel (c) shows a gap that the success rate hides. GR reaches the mouth with a larger error at every tilt. The bars on success are Wilson 95% intervals."
      ko: "(a)에서 초록색 GR은 학습 범위인 ±30° 안에서는 파란색 V와 비슷하다가 40°와 45°에서 떨어진다. (c)는 성공률에 가려진 차이를 보여준다. GR은 모든 tilt에서 더 큰 오차로 mouth에 도달한다. 성공률의 막대는 Wilson 95% 구간이다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40013v1#page=5
---

## At a Glance

- **Problem.** A policy trained on simulated insertions has only seen the part held one way. A real grasp leaves it slightly elsewhere, and on a long pin 1° of tilt in the hand moves the tip 3.2 mm, more than the 2.5 mm radial clearance of the hole.
- **Contribution.** Virtual Hand turns the real gripper until the part stands as it did in training and shows the policy a rendered arm that holds the part at the training grasp. The predicted targets are mapped back to the turned gripper, and nothing is retrained.
- **Novelty.** The authors show that π₀.₅ trained with one grasp aims mainly the gripper and largely ignores where the part is drawn. Correcting the actions alone therefore fails, and the arm in the image has to change as well.
- **Evidence.** On a Franka FR3, π₀.₅ with Virtual Hand succeeded in 90.8% of 120 episodes, including pins handed over at a 15° or 20° tilt. In simulation the same action map without the redrawn arm failed in every episode.
- **Limitation.** The grasp is estimated before the policy starts and then held fixed, so slip during contact goes uncorrected. The accuracy of the estimates was measured on renders and not on the robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A pin handed over 20° off

Each real episode starts with a hand-off. The pin stands in its socket, and a Franka FR3 closes its gripper on the pin and lifts it out. In the episode shown in Fig. 1, the hand-off grasped the pin at a commanded tilt of +20° about the closing axis of the gripper, and the pose estimate put the pin 23° away from the way the part was held in training. The tip of this pin lies 184 mm from the gripper pads. At that distance 1° of tilt shifts the tip by 3.2 mm, while the hole leaves a radial clearance of 2.5 mm. A 20° tilt corresponds to a tip offset of 63 mm. [Fig. 1][fig1] · [Tip offset, §III][method] · [Table IV][table4]

The policy has never seen such a grasp. All of its demonstrations come from a scripted expert in simulation that always holds the part at one pose in the hand, the **nominal grasp**. The difference between a real grasp and the nominal one is the **in-hand offset**. What must a frozen policy see, and where must its outputs go, for this pin to enter the hole?

### What the policy learned to see

The expert runs in MuJoCo with the true part and socket poses and produces about 130k frames at 10 Hz per task. The training images place the rendered foreground over photographs of the empty cell, with lighting, colour, gain, blur, noise and JPEG quality randomized per frame. π₀.₅ is fine-tuned on these data with LoRA, separately for each task. It receives three RGB views and a language prompt and returns a chunk of 10 targets for the tool centre point (TCP), a point at the centre of the gripper pads. Each target is the componentwise offset of the base-frame position and rotation vector from those of the TCP at the time of the query. The authors disable the state tokens of π₀.₅, so the policy can learn how the part is held only from the images. [§III-A][training]

On the robot the policy never receives a camera image. Following an earlier approach called twin-mediated observation, a kinematic renderer, the **twin**, draws the arm at the measured joints and the part and the socket at estimated poses. It renders two static views and the wrist view at 224 × 224, and contact happens only on the real arm. The camera images go to an estimator instead. A keypoint network with a DINOv2-small backbone, trained per task on 36k rendered states, predicts keypoints on the part and the socket in each of the three views. A multi-view solve with the calibrated cameras then returns the tip and axis of the part, the roll of the hex shaft, and the position and yaw of the socket. On 4,000 rendered test states the median tip error perpendicular to the axis stayed below 0.07 mm. On the robot each estimate averages five photographs. [§III-A][training] · [§III-B][estimator]

### Why turning the gripper alone fails

The obvious correction is geometric. Turn the hand by the estimated offset so that the pin stands as in the demonstrations, and apply the same transform to every commanded pose. For a controller that acts on poses this is a tool-frame update. [WorldRUA’s pen example](/paper/p/2612.29099/) works this way in code. The program stores where a held pen sits in each gripper and computes the wrist pose that brings its tip to the opening.

An image policy closes its loop on what it sees. In demonstrations with a single grasp the gripper and the part always reach the socket together, so either one predicts the action of the expert. The authors describe the outcome as a form of causal confusion in which the trained policy aims mainly the gripper. After the turn, the images show a tilted gripper that never appeared in training. The policy steers that gripper toward the socket again and undoes the correction. The Evidence section measures the two halves of this account separately. [§I][intro]

### One pin, from hand-off to insertion

1. **Estimate.** After the hand-off the arm moves to a first start pose. The estimator returns the socket pose `Ŝ` and the grasp `Ĝ`, the pose of the part in the TCP frame. For the pin in Fig. 1, `Ĝ` is 23° away from the nominal grasp `G_nom`.
2. **Turn the real hand.** The grasp correction `C = G_nom Ĝ⁻¹` is the rigid transform that turns the estimated grasp into the nominal one. A start pose `X₀` is drawn from the training distribution relative to `Ŝ`, and the real arm moves to `X₀ C` after a collision check. The pin now stands where a nominally held pin would stand at a training start, while the real hand is tilted. Panel (b) of the figure shows this hand.
3. **Estimate again and freeze.** At this pose the grasp and the socket are estimated a second time, and these values are used for the rest of the episode. Nothing after this point updates the grasp. [Initialization][init]
4. **Redraw the arm.** At every query the system computes the real TCP pose `X` from the measured joints and forms the virtual TCP `Xᵛ = X C⁻¹`. This is the hand pose at which the nominal grasp would hold the pin exactly where it is, since `Xᵛ G_nom = X Ĝ`. The twin draws the arm at an inverse kinematics solution for `Xᵛ`, and the pin and the socket at their estimated poses. Its inverse kinematics starts from the training start configuration and is then seeded with the previous solution, so the redundant joints of the drawn arm do not depend on the grasp. The wrist view is rendered from the wrist of this virtual arm, as in panel (c). [Eq. 1][eq1]
5. **Query the frozen policy.** π₀.₅ sees a hand that holds the pin as in training and returns 10 targets `X̂ᵛᵢ` relative to the virtual TCP.
6. **Map the actions back.** Each virtual target becomes a real TCP target `Xᵢ = X̂ᵛᵢ C`. The chunk is interpolated to 20 Hz and converted to joint waypoints by inverse kinematics. The policy is queried every five frames of a 10 Hz clock, and each new chunk preempts the previous one. The loop returns to step 4 until the pin tip passes through the first hole, as in photo (d). If the contact force exceeds 20 N, the arm stops and the episode counts as a failure. [Eq. 2][eq2] · [Contact stops, §IV-D][real-vh]

Why does the part follow the path the policy planned? Multiply a mapped target by the true grasp `G` and the part goes to `Xᵢ G = X̂ᵛᵢ G_nom Ĝ⁻¹ G`. If the estimate is exact, `Ĝ⁻¹ G` cancels and the part moves to `X̂ᵛᵢ G_nom`, the motion the policy commands for a nominally held part. Two grasps that carry the part along the same path then produce the same images and the same virtual targets, a property the authors call grasp equivariance. The redrawing has a cost. The twin took a median of 137 ms per query in the π₀.₅ sessions, including the inverse kinematics of the virtual arm. Rendering plus inference was too slow for the 10 Hz clock at full speed, so every real episode ran that clock at half speed. [Grasp equivariance][equivariance] · [§IV-A][setup]

## Evidence

### What the twin alone buys on the robot

The parts are three AutoMate assemblies, scaled up and 3D-printed with a radial clearance of 2.5 mm. The pin enters the bore of the first of two blocks. The hex shaft enters a hex recess and fits only within ±16° of the socket yaw. A plug task runs only in simulation. [§IV-A][setup]

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

Four conditions share one checkpoint per task and differ in what the policy sees. **R** feeds it real camera images. **T**, the nominal twin, draws the part at the nominal grasp wherever it really is. **E**, the estimated twin, draws the part at its estimated pose. **V** is Virtual Hand. In the first experiment the hand-off was commanded at the nominal grasp. Each cell has 20 episodes, and the last column pools both tasks as the paper does in its text. [Table II][table2]

| Unperturbed hand-off on the FR3 | Pin | Hex | Both tasks |
| --- | ---: | ---: | ---: |
| R, camera images, π₀.₅ | 0% | 35% | 17.5% |
| T, nominal twin, π₀.₅ | 60% | 35% | 47.5% |
| E, estimated twin, π₀.₅ | 40% | 70% | 55% |
| V, Virtual Hand, π₀.₅ | 100% | 90% | 95% |
| R, camera images, ACT | 0% | – | – |
| E, estimated twin, ACT | 20% | – | – |
| V, Virtual Hand, ACT | 100% | – | – |

Replacing camera images with renders of the estimated twin raised π₀.₅ from 7 of 40 episodes to 22 of 40. [InSpatio-R2S2R](/paper/p/2612.21930/) worked on the same appearance gap from the training side. It kept real camera images as the input of π₀.₅ and added physics and appearance variation to 4,400 simulated demonstrations, which raised success under moving lights from 40.9% to 88.6% on a pick-and-place task. The tasks differ, so the two results should not be ranked.

Even with a twin the policy failed in about half of the episodes. By the estimates, an unperturbed hand-off still left the pin tip a median of 4.3 mm from where the nominal grasp would put it, more than the clearance. On the pin task the failures of the nominal twin follow this offset, with an area under the ROC curve of 0.92. Showing the policy the offset gave mixed results. On the pin, E reached 40% against 60% for T, which is 8 against 12 successes in 20 episodes (my calculation). On the hex, E reached 70% against 35%, and the paper notes that half of the hex episodes with R or T began with an estimated in-hand roll of 10° or more. Whether the policy uses the offset it is shown needs a controlled test. [§IV-B][real-twin]

### Does the policy act on the offset it is shown?

This is the first half of the causal confusion account, tested in simulation where every estimate equals the true pose. The authors tilt the pin or roll the hex in the hand and record the mouth error, the horizontal distance of the tip from the socket axis when the tip first comes within 2 mm of the socket top. A policy that fully used the drawn part would keep E near zero. A policy that ignored it would put E on the dashed line, where the mouth error equals the offset. [§IV-C][mechanism-test]

{% assign response = page.figures[2] %}{% include paper-figure.html figure=response lang="en" %}

E stays close to the dashed line. The policy removed 5% of a 3.2 mm tip offset and 12% of a 6.4 mm one, which leaves about 3.0 mm and 5.6 mm (my calculation), both larger than the clearance. For larger offsets the correction levelled off at 11–13 mm, and the policy failed in every episode at tilts from 5° to 20°. On the hex task it removed at most 6% of the in-hand roll. Each point has 100 episodes, and the medians cover only the episodes that reached the mouth. [Fig. 4][fig4]

### Is the action map enough without the redrawn arm?

The second half needs a comparison that changes the image and nothing else. In Table IV of the paper all three columns use the start pose, the reference frame and the action map of Virtual Hand. They differ only in what the twin draws. The task is the simulated pin with exact estimates, and each tilt has 100 episodes. Cells give the success rate and, in parentheses, the median mouth error over the episodes that reached the mouth. [Table IV][table4]

| Tilt (tip offset) | Real arm drawn, part at nominal grasp | Real arm drawn, part at true pose | Virtual Hand |
| --- | ---: | ---: | ---: |
| 5° (16 mm) | 0% (16.0 mm) | 0% (9.54 mm) | 100% (0.22 mm) |
| 10° (32 mm) | 0% (32.0 mm) | 0% (20.6 mm) | 100% (0.21 mm) |
| 15° (48 mm) | 0% (47.6 mm) | 0% (34.5 mm) | 99% (0.22 mm) |
| 20° (63 mm) | 0% (63.0 mm) | 0% (51.2 mm) | 100% (0.21 mm) |
| All | 0% | 0% | 99.8% |

With the tilted real arm in the image, the correct geometry in the action path changed nothing. In the first column the pin reached the mouth as far off as the tip offset itself. The policy steers the arm it sees to the goal it would choose without the map. Redrawing the arm is the only change in the third column, and success goes from 0% to 99.8%, which is one failure in 400 episodes (my calculation from the rates per tilt). [§IV-E][sim]

How far does this carry to the robot? The table is simulated, covers the pin only and assumes exact estimates. On the FR3 the authors report that R, T and E failed in every pilot trial with a perturbed grasp, and they ran only V formally. The paper therefore has no row from the real robot for the action map without the redrawn arm. [Table III][table3]

### Large offsets on the robot, and the retraining alternative

In the perturbed real episodes the hand-off grasped the pin at a commanded tilt of ±15° or ±20° and the hex at a commanded roll of ±25°. There are 20 episodes per pin tilt and 40 per policy and task. [Table III][table3]

| Perturbed hand-off on the FR3, V only | Pin ±15° | Pin ±20° | Pin, all | Hex ±25° |
| --- | ---: | ---: | ---: | ---: |
| Virtual Hand, π₀.₅ | 95% | 85% | 90% | 87.5% |
| Virtual Hand, ACT | 95% | 80% | 87.5% | – |

Estimated tip offsets reached 69 mm, more than 25 times the clearance, and in-hand rolls reached 28°, well beyond the ±16° that the recess tolerates. All but one of the failures were contact stops. π₀.₅ succeeded in 88.8% of the 80 perturbed episodes and, counting the 40 unperturbed ones, in 90.8% of 120, which is 109 episodes (my calculation). ACT, a policy with no pretraining beyond an ImageNet backbone, ran the same pin placements, tilts and seeds and succeeded in 87.5% of the perturbed pin episodes against 90% for π₀.₅. [§IV-D][real-vh]

The alternative is to retrain with randomized grasps (GR). The authors retrained π₀.₅ for the pin task with the same recipe and training budget on a new data set of similar size, in which each episode had a tilt within ±30°. [§IV-E][sim]

{% assign sweeps = page.figures[3] %}{% include paper-figure.html figure=sweeps lang="en" %}

Within its training range GR succeeded in 98% of the episodes, but at each tested tilt in that range its median mouth error was 2.5 to 3 times that of Virtual Hand, which stayed near 0.2 mm. Beyond the range GR fell to 72% at 40° and 34% at 45°, where Virtual Hand succeeded in 99%. This comparison ran only in simulation with exact estimates. The reason the authors give is that on the robot both methods would rely on the same twin and the same grasp estimate. [Fig. 5][fig5]

## Further Analysis

A frozen image policy can tolerate a changed grasp when the scene it sees is redrawn so that the grasp looks unchanged and its actions pass back to the robot through the same transform.

**Limitation (authors).** Virtual Hand relies on the grasp and socket estimates, and their accuracy on the robot was not measured directly. The grasp is fixed before the policy starts, so slip during contact is not corrected. Every new part needs a twin model and an estimator trained on its renders. [§V][limitations]

**Limitation (my reading).** Equation 2 passes any error in `Ĝ` on to the part, and the twin draws the part at the estimated pose, so the policy has no view of that error. For this pin a tilt error of about 0.8° alone would shift the tip by the full 2.5 mm clearance (my calculation from the 184 mm tip distance). The 40° and 45° points also use exact poses outside the ±30° range on which the estimator was trained.

**Proposed check.** In simulation, add controlled tilt and roll errors to `Ĝ` for Virtual Hand and for GR on the same scenes, and report success and mouth error against the size of the error. On the robot, compare the estimated tip position with an independent reference measurement.

### Related Papers

- [LATCH corrects a terminal’s roll error after contact from jaw force history, where Virtual Hand removes the offset before contact](/paper/p/2612.38887/)
- [Twin-DAgger uses a digital twin before deployment, turning six real corrections into 100 training trajectories](/paper/p/2612.33920/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Simulation 시연으로 삽입을 배운 policy는 부품이 한 가지 자세로 잡힌 장면만 봤다. 실제로 잡은 부품은 그 자세에서 조금씩 벗어나고, 긴 pin은 손 안에서 1°만 기울어도 끝이 3.2 mm 움직여 구멍의 반경 방향 여유 2.5 mm를 넘는다.
- **기여.** Virtual Hand는 실제 gripper를 돌려 부품을 학습 때처럼 세우고, policy에는 학습 때의 grasp로 부품을 쥔 팔을 렌더링해 보여준다. Policy가 낸 목표는 돌려 둔 실제 gripper의 목표로 변환하며 재학습은 하지 않는다.
- **Novelty.** 저자들은 한 가지 grasp로만 학습한 π₀.₅가 주로 gripper를 조준하고 부품이 그려진 위치는 거의 반영하지 않는다는 것을 보인다. 그래서 action만 보정하면 실패하고 영상 속의 팔까지 바꿔야 한다.
- **검증.** Franka FR3에서 π₀.₅에 Virtual Hand를 적용하면 15°나 20° 기울여 넘겨받은 pin을 포함한 120 episode 중 90.8%를 성공했다. Simulation에서 팔을 다시 그리지 않고 같은 action 변환만 쓴 조건은 모든 episode에서 실패했다.
- **한계.** Grasp는 policy를 시작하기 전에 추정해 고정하므로 접촉 중에 부품이 미끄러지면 보정하지 못한다. 추정 정확도는 렌더 영상에서 측정했고 실제 로봇에서는 측정하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 20° 기울여 넘겨받은 pin

실물 episode는 매번 hand-off로 시작한다. Socket에 세워 둔 pin을 Franka FR3가 gripper로 잡아 뽑아 올린다. Fig. 1의 episode에서는 gripper가 닫히는 축(closing axis)을 중심으로 pin을 +20° 기울여 잡도록 명령했고, 자세 추정 결과 pin은 학습 때 부품을 쥐던 자세에서 23° 벗어나 있었다. 이 pin의 끝은 gripper pad에서 184 mm 떨어져 있다. 이 거리에서는 1°만 기울어도 끝이 3.2 mm 움직이는데 구멍의 반경 방향 여유(radial clearance)는 2.5 mm다. 20° 기울면 끝이 63 mm 벗어난다. [Fig. 1][fig1] · [끝의 offset, §III][method] · [Table IV][table4]

Policy는 이런 grasp를 본 적이 없다. 시연은 모두 simulation의 scripted expert가 만들었고, expert는 부품을 항상 손 안의 같은 자세로 쥔다. 이 자세가 **nominal grasp**다. 실제 grasp와 nominal grasp의 차이가 **in-hand offset**이다. 가중치를 고정한 policy가 무엇을 보고, 그 출력이 어디로 가야 이 pin이 구멍에 들어갈까?

### Policy가 학습 때 본 것

Expert는 MuJoCo에서 부품과 socket의 실제 자세를 알고 움직이며, 과제마다 10 Hz로 약 130k frame을 만든다. 학습 영상은 렌더링한 전경을 빈 작업 공간의 사진 위에 얹은 것이고 조명, 색, gain, blur, noise, JPEG 품질을 frame마다 무작위로 바꾼다. π₀.₅는 이 데이터로 과제마다 따로 LoRA fine-tuning한다. 입력은 RGB 영상 세 장과 language prompt이고, 출력은 gripper pad의 중심에 있는 점인 tool centre point(TCP)의 목표 10개로 이루어진 chunk다. 각 목표는 base frame에서 본 위치와 rotation vector를 질의 시점의 TCP 값에서 성분별로 뺀 차이다. 저자들은 π₀.₅의 state token을 끄기 때문에 policy는 부품이 어떻게 잡혀 있는지를 영상으로만 알 수 있다. [§III-A][training]

로봇에서 policy는 카메라 영상을 한 번도 받지 않는다. Twin-mediated observation이라는 선행 방식을 따라, kinematic renderer인 **twin**이 측정한 관절각으로 팔을, 추정한 자세로 부품과 socket을 그린다. 고정 카메라 두 대와 손목 카메라의 시점을 224 × 224로 렌더링하며 접촉은 실제 팔에서만 일어난다. 카메라 영상은 추정기로 들어간다. DINOv2-small backbone을 쓰고 과제마다 렌더 상태 36k개로 학습한 keypoint network가 세 영상에서 부품과 socket의 keypoint를 찾는다. 이어서 보정된 카메라로 multi-view 기하 계산을 해서 부품의 끝과 축, hex shaft의 roll, socket의 위치와 yaw를 구한다. 렌더링한 시험 상태 4,000개에서 축에 수직인 끝 위치 오차의 중앙값은 0.07 mm 미만이었다. 로봇에서는 사진 다섯 장을 평균해 추정값 하나를 얻는다. [§III-A][training] · [§III-B][estimator]

### Gripper만 돌리면 왜 실패할까

가장 먼저 떠오르는 보정은 기하학적이다. 추정한 offset만큼 손을 돌려 pin을 시연에서처럼 세우고, 명령하는 자세에도 같은 변환을 적용한다. 자세를 직접 다루는 controller에서는 tool frame을 갱신하는 일이다. [WorldRUA의 펜 사례](/paper/p/2612.29099/)는 코드에서 이렇게 한다. 프로그램이 gripper마다 쥔 펜의 offset을 저장해 두고 펜 끝을 입구로 가져갈 손목 자세를 계산한다.

영상을 보는 policy는 자기가 본 것을 기준으로 loop를 닫는다. Grasp가 하나뿐인 시연에서는 gripper와 부품이 항상 함께 socket에 도달하므로 둘 중 어느 쪽을 봐도 expert의 action을 예측할 수 있다. 저자들은 그 결과를 causal confusion의 한 형태로 설명한다. 학습된 policy는 주로 gripper를 조준한다. 손을 돌리면 영상에는 학습 때 한 번도 나오지 않은 기울어진 gripper가 보인다. Policy는 그 gripper를 다시 socket으로 조준해 보정을 되돌린다. 검증 결과에서는 이 설명의 두 부분을 각각 따로 측정한다. [§I][intro]

### Pin 하나가 hand-off에서 삽입까지 가는 과정

1. **추정한다.** Hand-off가 끝나면 팔은 첫 시작 자세로 간다. 추정기가 socket 자세 `Ŝ`와 grasp `Ĝ`를 낸다. Grasp는 TCP 좌표계에서 본 부품의 자세다. Fig. 1의 pin에서 `Ĝ`는 nominal grasp `G_nom`에서 23° 벗어나 있다.
2. **실제 손을 돌린다.** Grasp correction `C = G_nom Ĝ⁻¹`는 추정한 grasp를 nominal grasp로 바꾸는 강체 변환이다. `Ŝ`를 기준으로 학습 분포에서 시작 자세 `X₀`를 뽑고, 충돌을 검사한 뒤 실제 팔을 `X₀ C`로 옮긴다. 이제 pin은 nominal grasp로 쥔 pin이 학습 시작 때 서 있을 자리에 서고 실제 손은 기울어 있다. 그림의 (b)가 이 손이다.
3. **다시 추정하고 고정한다.** 이 자세에서 grasp와 socket을 한 번 더 추정하고 이 값을 episode가 끝날 때까지 쓴다. 이후에는 grasp를 갱신하지 않는다. [초기화][init]
4. **팔을 다시 그린다.** 질의할 때마다 측정한 관절각에서 실제 TCP 자세 `X`를 구하고 virtual TCP `Xᵛ = X C⁻¹`를 만든다. Nominal grasp로 쥐었다면 pin이 지금 그 자리에 있게 되는 손의 자세다. `Xᵛ G_nom = X Ĝ`이기 때문이다. Twin은 `Xᵛ`의 inverse kinematics 해에 팔을 그리고 pin과 socket은 추정한 자세에 그린다. 가상 팔의 inverse kinematics는 학습 시작 때의 관절 구성에서 출발하고 이후에는 직전 해를 초기값으로 쓰므로, 그려진 팔의 여유 관절은 grasp에 따라 달라지지 않는다. 손목 영상도 그림의 (c)처럼 이 가상 팔의 손목에서 렌더링한다. [식 1][eq1]
5. **고정된 policy에 질의한다.** π₀.₅는 학습 때처럼 pin을 쥔 손을 보고 virtual TCP 기준의 목표 10개 `X̂ᵛᵢ`를 낸다.
6. **Action을 실제 팔로 되돌린다.** 각 virtual 목표는 실제 TCP 목표 `Xᵢ = X̂ᵛᵢ C`가 된다. Chunk를 20 Hz로 보간하고 inverse kinematics로 관절 waypoint로 바꾼다. Policy에는 10 Hz clock의 5 frame마다 질의하고, 새 chunk가 나오면 이전 chunk를 대체한다. 사진 (d)처럼 pin 끝이 첫 번째 구멍을 통과할 때까지 4단계로 돌아가 반복한다. 접촉력이 20 N을 넘으면 팔이 멈추고 그 episode는 실패가 된다. [식 2][eq2] · [접촉 정지, §IV-D][real-vh]

부품은 왜 policy가 계획한 경로를 따라갈까? 변환한 목표에 실제 grasp `G`를 곱하면 부품은 `Xᵢ G = X̂ᵛᵢ G_nom Ĝ⁻¹ G`로 간다. 추정이 정확하면 `Ĝ⁻¹ G`가 상쇄되어 부품은 `X̂ᵛᵢ G_nom`으로 간다. Policy가 nominal grasp로 쥔 부품에 명령한 움직임이다. 그러면 부품을 같은 경로로 옮기는 두 grasp는 같은 영상과 같은 virtual 목표를 만든다. 저자들은 이 성질을 grasp equivariance라고 부른다. 팔을 다시 그리는 데는 시간이 든다. Twin의 렌더링은 가상 팔의 inverse kinematics를 포함해 π₀.₅ 실험에서 질의당 중앙값 137 ms가 걸렸다. 렌더링과 추론을 합치면 10 Hz clock을 제 속도로 따라갈 수 없어서 실물 episode는 모두 이 clock을 절반 속도로 돌렸다. [Grasp equivariance][equivariance] · [§IV-A][setup]

## 검증 결과

### Twin만으로 로봇에서 얻는 것

부품은 AutoMate assembly 세 종류를 키워 반경 방향 여유 2.5 mm로 3D 프린팅한 것이다. Pin은 두 블록 중 첫 번째 블록의 구멍에 들어간다. Hex shaft는 육각 홈에 들어가며 socket의 yaw에서 ±16° 안에 있어야 맞는다. Plug 과제는 simulation에서만 한다. [§IV-A][setup]

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

네 조건은 과제마다 같은 checkpoint를 쓰고 policy가 보는 것만 다르다. **R**은 실제 카메라 영상을 준다. Nominal twin인 **T**는 부품이 실제로 어디에 있든 nominal grasp에 그린다. Estimated twin인 **E**는 부품을 추정한 자세에 그린다. **V**가 Virtual Hand다. 첫 실험에서는 hand-off를 nominal grasp로 명령했다. 각 칸은 20 episode이고, 마지막 열은 논문 본문처럼 두 과제를 합친 값이다. [Table II][table2]

| FR3, 기울이지 않은 hand-off | Pin | Hex | 두 과제 합 |
| --- | ---: | ---: | ---: |
| R, 카메라 영상, π₀.₅ | 0% | 35% | 17.5% |
| T, nominal twin, π₀.₅ | 60% | 35% | 47.5% |
| E, estimated twin, π₀.₅ | 40% | 70% | 55% |
| V, Virtual Hand, π₀.₅ | 100% | 90% | 95% |
| R, 카메라 영상, ACT | 0% | – | – |
| E, estimated twin, ACT | 20% | – | – |
| V, Virtual Hand, ACT | 100% | – | – |

카메라 영상을 estimated twin의 렌더로 바꾸자 π₀.₅의 성공이 40 episode 중 7회에서 22회로 늘었다. [InSpatio-R2S2R](/paper/p/2612.21930/)은 같은 appearance gap을 학습 쪽에서 다뤘다. π₀.₅의 입력을 실제 카메라 영상으로 둔 채 simulation 시연 4,400개에 물리와 외관 변화를 더해, pick-and-place 과제에서 움직이는 조명 아래의 성공률을 40.9%에서 88.6%로 올렸다. 과제가 서로 달라 두 결과의 우열을 가릴 수는 없다.

Twin을 써도 policy는 episode의 절반가량에서 실패했다. 추정값으로 보면 기울이지 않은 hand-off에서도 pin 끝은 nominal grasp일 때의 위치에서 중앙값 4.3 mm 벗어나 있었고 이는 여유보다 크다. Pin 과제에서 nominal twin의 실패는 이 offset을 따라가며 ROC 곡선 아래 면적이 0.92였다. Policy에 offset을 보여준 결과는 과제마다 엇갈렸다. Pin에서 E는 40%, T는 60%였다. 20 episode 중 8회와 12회다(필자의 계산). Hex에서는 E가 70%, T가 35%였는데, 논문은 R이나 T를 쓴 hex episode의 절반이 추정 in-hand roll 10° 이상으로 시작했다고 적는다. Policy가 눈에 보이는 offset을 쓰는지는 통제된 시험으로 확인해야 한다. [§IV-B][real-twin]

### Policy는 눈에 보이는 offset에 반응할까

Causal confusion 설명의 전반부이며, 모든 추정값이 실제 자세와 같은 simulation에서 시험한다. 저자들은 손 안의 pin을 기울이거나 hex를 돌리고 mouth error를 기록한다. Mouth error는 부품 끝이 socket 윗면에서 2 mm 안으로 처음 들어온 순간에 끝이 socket 축에서 수평으로 떨어진 거리다. Policy가 그려진 부품을 온전히 반영한다면 E는 0 근처에 머문다. 부품을 무시한다면 E는 mouth error가 offset과 같은 점선 위에 놓인다. [§IV-C][mechanism-test]

{% assign response = page.figures[2] %}{% include paper-figure.html figure=response lang="ko" %}

E는 점선 가까이에 머문다. Policy는 3.2 mm 끝 offset의 5%, 6.4 mm의 12%를 줄였다. 약 3.0 mm와 5.6 mm가 남고(필자의 계산) 둘 다 여유보다 크다. Offset이 더 커지면 보정량은 11–13 mm에서 더 늘지 않았고, 5°에서 20°까지의 tilt에서는 모든 episode가 실패했다. Hex 과제에서는 in-hand roll의 6% 이하만 줄였다. 각 점은 100 episode이고 중앙값은 mouth까지 도달한 episode만으로 구했다. [Fig. 4][fig4]

### 팔을 다시 그리지 않고 action 변환만으로 충분할까

후반부를 확인하려면 영상만 바꾸고 나머지는 그대로 둔 비교가 필요하다. 논문의 Table IV에서 세 열은 모두 Virtual Hand의 시작 자세, 기준 좌표계, action map을 쓴다. Twin이 무엇을 그리는지만 다르다. 과제는 simulation의 pin이고 추정값은 정확하며 tilt마다 100 episode다. 각 칸은 성공률이고 괄호 안은 mouth까지 도달한 episode의 mouth error 중앙값이다. [Table IV][table4]

| Tilt (끝 offset) | 실제 팔을 그림, 부품은 nominal grasp | 실제 팔을 그림, 부품은 실제 자세 | Virtual Hand |
| --- | ---: | ---: | ---: |
| 5° (16 mm) | 0% (16.0 mm) | 0% (9.54 mm) | 100% (0.22 mm) |
| 10° (32 mm) | 0% (32.0 mm) | 0% (20.6 mm) | 100% (0.21 mm) |
| 15° (48 mm) | 0% (47.6 mm) | 0% (34.5 mm) | 99% (0.22 mm) |
| 20° (63 mm) | 0% (63.0 mm) | 0% (51.2 mm) | 100% (0.21 mm) |
| 전체 | 0% | 0% | 99.8% |

기울어진 실제 팔이 영상에 그대로 보이면 action 경로의 기하 보정이 정확해도 결과는 달라지지 않았다. 첫째 열에서 pin은 끝 offset만큼 벗어난 채 mouth에 도달했다. Policy는 자기가 보는 팔을 action map이 없을 때 골랐을 목표로 몰고 간다. 셋째 열에서 달라진 것은 팔을 다시 그린 것뿐이고 성공률은 0%에서 99.8%가 된다. 400 episode 중 한 번 실패한 셈이다(tilt별 성공률에서 필자가 계산). [§IV-E][sim]

이 결과는 로봇에 어디까지 적용될까? 표는 simulation이고 pin만 다루며 추정이 정확하다고 가정한다. FR3에서는 grasp를 기울인 사전 시험에서 R, T, E가 모두 실패했다고 보고하고 V만 정식으로 실험했다. 그래서 팔을 다시 그리지 않고 action map만 쓴 조건의 실물 결과는 논문에 없다. [Table III][table3]

### 로봇에서의 큰 offset, 그리고 재학습이라는 대안

Grasp를 기울인 실물 episode에서는 hand-off가 pin을 ±15° 또는 ±20°의 tilt로, hex를 ±25°의 roll로 잡도록 명령했다. Pin은 tilt마다 20 episode, policy와 과제마다 40 episode다. [Table III][table3]

| FR3, 기울인 hand-off, V만 실험 | Pin ±15° | Pin ±20° | Pin 전체 | Hex ±25° |
| --- | ---: | ---: | ---: | ---: |
| Virtual Hand, π₀.₅ | 95% | 85% | 90% | 87.5% |
| Virtual Hand, ACT | 95% | 80% | 87.5% | – |

추정한 끝 offset은 최대 69 mm로 여유의 25배가 넘었고, in-hand roll은 최대 28°로 홈이 허용하는 ±16°를 크게 넘었다. 실패는 한 번을 빼고 모두 접촉력에 의한 정지였다. π₀.₅는 기울인 80 episode의 88.8%를 성공했고, 기울이지 않은 40 episode를 합치면 120 episode의 90.8%, 즉 109회다(필자의 계산). ImageNet backbone 외에는 pretraining이 없는 policy인 ACT는 같은 pin 위치, tilt, seed로 실험해 기울인 pin episode의 87.5%를 성공했고 π₀.₅는 90%였다. [§IV-D][real-vh]

대안은 grasp를 무작위로 바꿔 다시 학습하는 grasp randomization(GR)이다. 저자들은 pin 과제의 π₀.₅를 같은 recipe와 학습 예산으로, 비슷한 크기의 새 데이터에서 다시 학습했다. 이 데이터에서는 episode마다 tilt를 ±30° 안에서 바꿨다. [§IV-E][sim]

{% assign sweeps = page.figures[3] %}{% include paper-figure.html figure=sweeps lang="ko" %}

학습 범위 안에서 GR은 episode의 98%를 성공했다. 하지만 그 범위에서 시험한 tilt마다 GR의 mouth error 중앙값은 Virtual Hand의 2.5–3배였고, Virtual Hand는 0.2 mm 근처에 머물렀다. 범위 밖에서 GR은 40°에서 72%, 45°에서 34%로 떨어졌다. Virtual Hand는 45°에서 99%였다. 이 비교는 추정이 정확한 simulation에서만 했다. 로봇에서는 두 방법이 같은 twin과 같은 grasp 추정에 의존하기 때문이라고 저자들은 설명한다. [Fig. 5][fig5]

## 추가 분석

장면을 grasp가 바뀌지 않은 것처럼 다시 그리고 action을 같은 변환으로 로봇에 되돌리면, 가중치를 고정한 영상 policy도 달라진 grasp를 감당할 수 있다.

**한계(저자).** Virtual Hand는 grasp와 socket의 추정에 의존하는데 로봇에서의 추정 정확도는 직접 측정하지 않았다. Grasp는 policy를 시작하기 전에 고정하므로 접촉 중의 미끄러짐은 보정하지 못한다. 새 부품마다 twin 모델과 그 렌더로 학습한 추정기가 필요하다. [§V][limitations]

**한계(필자의 판단).** 식 2에서 `Ĝ`의 오차는 부품으로 그대로 전달된다. Twin은 부품을 추정한 자세에 그리므로 policy는 이 오차를 볼 수 없다. 이 pin에서는 tilt 오차가 약 0.8°만 되어도 끝이 여유 2.5 mm만큼 움직인다(끝까지의 거리 184 mm로 필자가 계산). 40°와 45°의 결과도 정확한 자세를 쓴 것이며 추정기를 학습한 ±30° 범위의 밖이다.

**확인 제안.** Simulation에서 같은 장면에 대해 Virtual Hand와 GR 모두 `Ĝ`에 크기를 정한 tilt와 roll 오차를 넣고, 오차 크기에 따른 성공률과 mouth error를 비교해 볼 수 있다. 로봇에서는 추정한 끝 위치를 독립적인 기준 측정과 대조한다.

### 관련 논문

- [LATCH는 접촉한 뒤 턱의 힘 이력으로 단자의 roll 오차를 바로잡고, Virtual Hand는 접촉 전에 offset을 없앤다](/paper/p/2612.38887/)
- [Twin-DAgger는 배포 전에 digital twin을 써서 실물 교정 여섯 번을 학습 궤적 100개로 늘린다](/paper/p/2612.33920/)

[fig1]: https://arxiv.org/html/2612.40013v1#S0.F1
[intro]: https://arxiv.org/html/2612.40013v1#S1
[method]: https://arxiv.org/html/2612.40013v1#S3
[training]: https://arxiv.org/html/2612.40013v1#S3.SS1
[estimator]: https://arxiv.org/html/2612.40013v1#S3.SS2
[eq1]: https://arxiv.org/html/2612.40013v1#S3.E1
[eq2]: https://arxiv.org/html/2612.40013v1#S3.E2
[equivariance]: https://arxiv.org/html/2612.40013v1#S3.SS3.SSS3
[init]: https://arxiv.org/html/2612.40013v1#S3.SS3.SSS4
[setup]: https://arxiv.org/html/2612.40013v1#S4.SS1
[real-twin]: https://arxiv.org/html/2612.40013v1#S4.SS2
[table2]: https://arxiv.org/html/2612.40013v1#S4.T2
[mechanism-test]: https://arxiv.org/html/2612.40013v1#S4.SS3
[fig4]: https://arxiv.org/html/2612.40013v1#S4.F4
[real-vh]: https://arxiv.org/html/2612.40013v1#S4.SS4
[table3]: https://arxiv.org/html/2612.40013v1#S4.T3
[fig5]: https://arxiv.org/html/2612.40013v1#S4.F5
[sim]: https://arxiv.org/html/2612.40013v1#S4.SS5
[table4]: https://arxiv.org/html/2612.40013v1#S4.T4
[limitations]: https://arxiv.org/html/2612.40013v1#S5
