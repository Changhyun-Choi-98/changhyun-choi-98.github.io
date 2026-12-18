---
layout: paper-brief
nav_exclude: true
section: paper
title: "Narcissus: Any-Video, Any-Robot Real-to-Sim for Sim-to-Real Agent Evolution"
description: "Two controllers solved a 35-tile mosaic in simulation. Why did the real YAM arms place zero tiles? Narcissus used motor logs to revise the simulator and controller."
paper_id: "arxiv:2612.26114"
permalink: /paper/p/2612.26114/
comment_id: paper-2612.26114
date: '2026-12-18'
published_on: '2026-12-16'
language: en
comments: true
authors: ['Jin Cao', 'Wenkun He', 'Shixun Huang', 'Haonan Ge', 'Yunze Liu', 'Jing Wang', 'Yunong Liu', 'Peter Yichen Chen', 'Zhen Dong', 'Yuke Zhu', 'Linxi "Jim" Fan', 'Song Han', 'Han Cai']
affiliations: [NVIDIA]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26114v1
aliases: [Narcissus]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26114v1
  - label: Project and videos
    url: https://jin-cao-tma.github.io/narcissus/
  - label: Repository linked by the authors (Robota-RSI)
    url: https://github.com/robota-ai/robota
summary: "Narcissus replays real motor commands in simulation to find out why a robot misses a tile, then updates the digital twin and control code. After calibration on one mosaic, a fixed controller filled all 99 target cells across five new patterns on the same dual-arm YAM workstation."
summary_ko: "Narcissus는 실제 모터 명령을 시뮬레이션에서 재생해 로봇이 패를 놓친 원인을 찾고, 그 결과로 디지털 트윈과 제어 코드를 고친다. 양팔 YAM 작업대에서 한 도안으로 보정을 마치고 제어기를 고정한 뒤 새 도안 5개의 목표 99칸을 모두 채웠다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, contribution.system, contribution.simulator, artifact.toolkit, artifact.controller, agent.code-generation, release.demo-video]
featured_tags: [transfer.real-to-sim, transfer.sim-to-real, contribution.simulator, agent.failure-recovery, armcount.bimanual]
conditions:
  - label: "Video registration across 24 robot platforms with known geometry and joint logs on public data"
    source: "§§2.1–2.2, 3, 4.2, Table 3 and Fig. 4a"
    tags: [methodrole.proposed-method, transfer.real-to-sim, evalcoverage.multi-embodiment-evaluation, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, dataunit.video-clip, embodiment.fixed-base-arm, embodiment.mobile-manipulator, embodiment.humanoid, dataquality.calibration]
    sensors:
      - [modality.rgb, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Simulation of YAM disturbances and aggregate throughput across 1,024 parallel boards"
    source: "§§2.1, 2.4–2.5, Table 1 throughput and Table 2 disturbances"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, scenario.tabletop, goal.compute-efficiency, metric.throughput, probe.stress-test, robust.sensor-noise, robust.visual-shift, robust.calibration-drift, robust.latency-shift, goal.robustness]
  - label: "YAM hardware calibration and offline simulation replay of the same 11 cm tile move before and after refitting"
    source: "§§2.5, 4.5, Table 3, Fig. 6b"
    tags: [methodrole.proposed-method, evalenv.offline-replay, transfer.real-to-sim, sim.mujoco, dataunit.trajectory, alignment.time-synchronized, dataquality.calibration, armcount.bimanual, task.pick-and-place, metric.pose-error, probe.error-analysis, protocol.offline-evaluation]
    sensors:
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [modality.rgb, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Mobile ALOHA cabinet recording with a pot lift from logged commands"
    source: "§4.2, Table 3 and Fig. 4a"
    tags: [methodrole.proposed-method, evalenv.offline-replay, transfer.real-to-sim, sim.mujoco, embodiment.mobile-manipulator, armcount.bimanual, task.grasping, protocol.offline-evaluation]
    sensors:
      - [modality.rgb, origin.measured, use.reference-measurement]
      - [modality.proprioception, origin.measured, use.reference-measurement]
  - label: "Unmodified real-world π0.5 checkpoint stacks cups in a reconstructed bimanual scene"
    source: "§§3, 4.2, Table 3 and Fig. 4a"
    tags: [methodrole.frozen-tool, modelname.pi0-5, family.vla, modelscope.generalist-model, exposure.zero-shot, transfer.real-to-sim, evalenv.simulation, sim.mujoco, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo, task.pick-and-place]
  - label: "Simulated plush and stem grasps on UR5e, sheet handling and cable motion on YAM"
    source: "§§2.2, 4.3 and Fig. 4b"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armmodel.ur5e, object.deformable-object, task.grasping, protocol.qualitative-demo, probe.controlled-ablation]
  - label: "Simulated YAM portrait drawing with friction-held pencils across 200 rounds"
    source: "§4.4, Table 3 and project page, Bimanual Pencil Drawing"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, task.grasping, task.tool-use, scenario.long-horizon, object.rigid-object, object.sustained-contact, execution.closed-loop, protocol.closed-loop-rollout, goal.precision]
  - label: "YAM NVIDIA Eye in simulation with five cumulative code changes and fixed model weights"
    source: "§§2.5, 3, 4.4, Table 3 and Fig. 5a"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.fixed-base-arm, armcount.bimanual, system.code-as-policy, action.policy-code, agent.self-verification, trainstage.training-free, task.assembly, scenario.long-horizon, metric.task-score]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "YAM NVIDIA Eye in simulation with color cameras alone"
    source: "§4.4 and Table 3, pure RGB completion"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, task.assembly, scenario.long-horizon, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Simulated Cat assembly in the nominal RoboSimStudio twin"
    source: "§4.5 and Table 4, RoboSimStudio simulation"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armcount.bimanual, task.assembly, scenario.tabletop, object.rigid-object, metric.task-score]
  - label: "Simulated Cat assembly in the nominal Real2Worlds2Real twin"
    source: "§4.5 and Table 4, Real2Worlds2Real simulation"
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, task.assembly, scenario.tabletop, object.rigid-object, metric.task-score]
  - label: "Cat rehearsal in the stressed Narcissus twin"
    source: "§4.5, Table 4 simulation column and Fig. 5b"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, task.assembly, scenario.tabletop, object.rigid-object, metric.task-score, probe.stress-test]
  - label: "Real YAM Cat, direct GPT-6.2 Astra code after an offline dry run"
    source: "§§3, 4.5 and Table 4, Zero-Shot (No Sim)"
    tags: [methodrole.baseline, evalenv.real-robot, exposure.zero-shot, armcount.bimanual, system.code-as-policy, task.assembly, protocol.closed-loop-rollout, cameraview.multi-view, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Real YAM Cat after nominal RoboSimStudio rehearsal and YAM I/O adaptation"
    source: "§§3, 4.5 and Table 4, RoboSimStudio"
    tags: [methodrole.baseline, transfer.sim-to-real, evalenv.real-robot, armcount.bimanual, system.code-as-policy, task.assembly, protocol.closed-loop-rollout, cameraview.multi-view, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Real YAM Cat after nominal Real2Worlds2Real rehearsal and YAM I/O adaptation"
    source: "§§3, 4.5 and Table 4, Real2Worlds2Real"
    tags: [methodrole.baseline, transfer.sim-to-real, evalenv.real-robot, armcount.bimanual, system.code-as-policy, task.assembly, protocol.closed-loop-rollout, cameraview.multi-view, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Real YAM Cat, one post-calibration trial of the frozen Narcissus controller"
    source: "§§2.4–2.5, 3, 4.5, Table 4 and Fig. 6a"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armcount.bimanual, embodiment.fixed-base-arm, morphology.two-finger, system.code-as-policy, action.joint-position, action.gripper-command, cameraview.multi-view, protocol.closed-loop-rollout, execution.closed-loop, agent.failure-recovery, task.grasping, task.pick-and-place, task.handover, task.assembly, object.rigid-object, scenario.tabletop, scenario.long-horizon, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Real YAM reconfigures the same board into five unseen mosaics without retuning"
    source: "§§3, 4.5, Table 3 and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armcount.bimanual, embodiment.fixed-base-arm, morphology.two-finger, system.code-as-policy, cameraview.multi-view, protocol.closed-loop-rollout, execution.closed-loop, agent.failure-recovery, task.pick-and-place, task.assembly, object.rigid-object, scenario.tabletop, scenario.long-horizon, exposure.held-out, unseen.unseen-layout, goal.generalization, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Blind real versus rendered frame classification with GPT-6 Astra across eight scenes"
    source: "§§3, 4.1 and Table 3"
    tags: [evalenv.offline-replay, family.vlm, role.verifier, protocol.offline-evaluation, dataunit.frame, taskgen.classification]
    sensors:
      - [modality.rgb, origin.measured, use.verifier-input]
      - [modality.rgb, origin.simulated, use.verifier-input]
  - label: "Fresh YAM reconstruction with bare GPT-6.2 Astra"
    source: "§4.6, Table 5 and Fig. 8, bare session"
    tags: [methodrole.baseline, evalenv.offline-replay, family.vlm, transfer.real-to-sim, protocol.offline-evaluation, probe.matched-baseline]
  - label: "Fresh YAM reconstruction with GPT-6.2 Astra and the playbook, toolkit and checks"
    source: "§§2.1, 4.6, Table 5 and Fig. 8, harness session"
    tags: [methodrole.proposed-method, evalenv.offline-replay, family.vlm, lineage.vlm, transfer.real-to-sim, agent.tool-use, protocol.offline-evaluation, probe.controlled-ablation, alignment.paired]
figures:
  - image: /paper/p/2612.26114/images/fig2-workflow.webp
    alt:
      en: "Five stages of the Narcissus build above a physics loop and a separate camera calibration process."
      ko: "Narcissus가 장면을 만드는 다섯 단계와 아래쪽에 나란히 그린 물리 시뮬레이션 및 카메라 보정 과정."
    caption:
      en: "Follow the return arrow below the robot. Real logs change the physics used for the next rehearsal. The right branch renders saved motion to check the cameras."
      ko: "로봇 아래의 돌아가는 화살표를 따라가 보자. 실물 기록으로 다음 연습에 쓸 물리 모델을 고친다. 오른쪽에서는 저장해 둔 동작을 렌더링해 카메라 영상을 대조한다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.26114v1#page=4
  - image: /paper/p/2612.26114/images/fig5-eye.webp
    alt:
      en: "A curve rises from 51 to 120 tiles on the simulated Eye board beside simulated and physical mosaics."
      ko: "시뮬레이션의 Eye 도안에서 51칸부터 120칸까지 올라가는 그래프와 가상 및 실물 작업대의 도안들."
    caption:
      en: "Each point adds a rule to the preceding program. The curve on the left belongs to the simulated RGB-D Eye task. The lower photos on the right show the smaller physical Cat task."
      ko: "왼쪽의 각 점은 직전 프로그램에 규칙을 하나 더한 결과다. 이 곡선은 RGB-D 시뮬레이션의 Eye 과제에 해당한다. 오른쪽 아래 실물 사진 두 장은 목표 칸이 더 적은 Cat 과제다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.26114v1#page=10
  - image: /paper/p/2612.26114/images/fig6-cat.webp
    alt:
      en: "Four outcomes on the physical Cat board above the steps for fitting and testing the twin."
      ko: "네 가지 배포 절차로 실제 Cat 도안을 시도한 결과와 트윈을 보정하고 시험하는 순서."
    caption:
      en: "Both rightmost controllers filled 35 cells in simulation and stopped before placing a tile on hardware. The bottom row shows the calibration work that preceded the leftmost result."
      ko: "오른쪽 두 조건은 시뮬레이션에서 35칸을 채웠지만 실물에서 첫 패를 놓기 전에 멈췄다. 아래쪽은 맨 왼쪽 결과를 내기까지 거친 보정 과정이다."
    locator: "Fig. 6 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.26114v1#page=11
  - image: /paper/p/2612.26114/images/fig7-layouts.webp
    alt:
      en: "The same dual-arm YAM table after completing Cat and five subsequent mosaics with surplus tiles outside the outlines."
      ko: "양팔 YAM이 같은 작업대에서 Cat과 다음 다섯 도안을 완성하고 남은 패를 윤곽 밖으로 치운 모습."
    caption:
      en: "Start at Cat in the upper left and follow the sequence across the rows. Only panels b through f contribute to the 99 target cells on unseen layouts."
      ko: "왼쪽 위 Cat부터 행 순서대로 같은 보드가 어떻게 바뀌는지 보자. 처음 보는 도안의 목표 99칸은 b부터 f까지만 합한 값이다."
    locator: "Fig. 7 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.26114v1#page=12
  - image: /paper/p/2612.26114/images/fig8-replay.webp
    alt:
      en: "The real YAM camera and two reconstructions show the arm lowering and the resulting tile position."
      ko: "실물 YAM 카메라와 두 가지 재구성 장면에서 팔을 내릴 때와 동작이 끝난 뒤의 패 위치."
    caption:
      en: "Compare the circles after the arms move away. With the same motor commands, the middle reconstruction misses the grasp. This test varies the tools supplied to the scene builder."
      ko: "팔이 물러난 아래쪽 사진의 동그라미를 비교해 보자. 같은 모터 명령을 넣어도 가운데 장면에서는 파지에 실패한다. 이 실험에서 바꾼 조건은 장면을 만드는 에이전트가 쓸 수 있는 도구와 지침이다."
    locator: "Fig. 8 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.26114v1#page=13
---

## At a Glance

- **Problem.** Two baseline methods each filled all 35 cells of the same cat mosaic in their own simulations of the YAM workstation. On the real YAM, both controllers stopped before placing a single tile.
- **Contribution.** Narcissus turns robot video and known link geometry into a digital twin where a coding agent can try new control rules and reproduce failures from hardware logs.
- **Novelty.** The simulator runs contact physics during practice and renders saved motion separately for camera checks. Real trials tell the team which physical parameters to refit and which safeguards to put in the shared controller.
- **Evidence.** After calibration on Cat, a frozen controller completed a fresh Cat run and filled 99/99 target cells across five unseen patterns on the same dual-arm YAM workstation, with no safety stops or human resets.
- **Limitation.** The paper covers reconstruction on 24 platforms. The physical transfer test uses one workstation and one consecutive sequence of boards.

{% assign workflow = page.figures[0] %}{% include paper-figure.html figure=workflow lang="en" %}

## System Design

### Why an 11 cm move missed by exactly 11 cm

The authors recorded a real YAM arm picking up a mahjong tile and moving it 11 cm. They then sent the recorded motor commands to a simulated copy of the arm. Before calibration, the simulated gripper missed the tile and left it at the starting point. The 110 mm error is the entire distance the tile still had to travel. An engineer looking only at the final position might try to correct the release pose. In this replay, the first thing to check is whether the fingers ever picked anything up. [Table 3 and §4.5, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9)

To investigate, Narcissus records the requested and measured angles of each joint, the gripper opening and the camera frames on a common timeline. The commands drive a replay. The measurements give a reference for where the arm and jaws should have been when contact occurred. After the authors refitted the arm model, replaying the same commands put the simulated tile 4.1 mm from the target. The paper gives 3.5 mm as the real arm's measured repeatability. That tells us how consistently the physical arm returns to a position. The 4.1 mm error tells us where one simulated tile landed. The paper does not identify a single parameter responsible for the recovered grasp. [§2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7) · [Table 3, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9) · [Authors' replay comparison](https://jin-cao-tma.github.io/narcissus/#sim2real-alignment)

### Building a scene in which the fingers can miss

A **digital twin** here is a simulation that accepts new commands and computes their consequences. A coding agent builds it using a **harness**, the authors' name for a written procedure, software tools and automated checks. Four checks establish what can be trusted before practice begins. A fifth stage introduces hardware disturbances and feeds real observations back into the build. [Fig. 2 and §2.1, p. 4](https://arxiv.org/pdf/2612.26114v1#page=4) · [Appendix A, p. 18](https://arxiv.org/pdf/2612.26114v1#page=18)

1. **Locate the table and robot.** A camera sees a link in pixels. Its known length gives the scene a physical scale. The builder fits the table plane and lines up the projected robot with the outlines in one or more RGB views. With joint logs it can refine the camera pose and the zero offsets of the joints together. The public dataset examples use those logs. Lab setups can also supply depth snapshots.
2. **Check what can collide.** The builder gives fixtures measured dimensions, rescales generated objects and aligns their bottoms with the supporting surface. Simple collision shapes determine where a finger or a wall blocks motion. Each object has to settle under gravity.
3. **Test the grasp.** MuJoCo computes contact and friction. Opening the jaws should release the object. Reducing friction tests whether the grasp depends on contact. A hidden attachment would let an object follow the gripper even with the fingers apart. For plush toys a coarse 3D lattice deforms the visible surface. Jointed capsules model cables, and thin sheets bend and experience lift and drag. A limit on sag under their own weight prevents unrealistically soft objects from making grasping too easy.
4. **Compare the cameras at the same pose.** During practice, OpenGL supplies fast camera views. The team takes the saved motion into Cycles or Omniverse RTX to check materials, lighting and reflections. They fit lens softness, shadow brightness, glare, noise and motion blur to real footage. Replaying a moving arm reveals an overly sharp synthetic gripper that a static image could hide. [§§2.2–2.3, pp. 4–5](https://arxiv.org/pdf/2612.26114v1#page=4) · [Fig. 3, p. 6](https://arxiv.org/pdf/2612.26114v1#page=6)

The two rendering paths share scene geometry and joint trajectories. That makes it possible to inspect an expensive rendering of the exact moment a grasp went wrong while other simulations keep running. A single CPU board runs at roughly real time. The reported 49.5 times real time is the **combined throughput of 1,024 GPU boards**. It gives no per-decision latency for a robot waiting on a planner. [Table 1, p. 5](https://arxiv.org/pdf/2612.26114v1#page=5)

### Deciding what to change after a failure

The fifth stage separates a property of this workstation from a disturbance to rehearse and a response to execute. During setup the team measures how far each arm sags under gravity and where each gripper actually closes. The two grippers can have different offsets. A simulated disturbance can then test what happens if the available closing stroke is short. The controller homes the jaws in free space and uses a calibration for each arm. It also closes gradually so a sudden impact does not send a loose tile sideways. [Table 2, p. 6](https://arxiv.org/pdf/2612.26114v1#page=6) · [§2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7)

A planning pause needs a different fix. While the planner is thinking, the motors may stop receiving updates. A **runtime guard** is a rule the controller enforces during execution. In this case it keeps sending a periodic signal to the motors throughout planning. Other guards pace a lift when joints lag, search locally when the camera has shifted, and retry an apparent miss a limited number of times if exposure flickers. The same rules run in the simulation with disturbances and on hardware. [§2.4 and Table 2, pp. 5–7](https://arxiv.org/pdf/2612.26114v1#page=6)

Recovery starts by moving the arms out of the way so the cameras can see hidden corners again. The controller can right a tipped tile, pull a distant one inward along a clear path or pass one to the other arm in the middle of the board. In the authors' Cat demonstration the arms pull tiles in from the edge, flip them and hand them across. A cell counts when it ends up occupied with the green face up. Recovery can therefore rescue the final score after a failed attempt. The paper gives no camera polling rate or per-tile retry count. [§§2.4–2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7) · [Cat video](https://jin-cao-tma.github.io/narcissus/#real-multitask)

### How a change earns a place in the program

The coding agent can restart at a saved failure to test a possible fix quickly. It compares candidates on matching random seeds and scores them over complete runs from the beginning. A rule that clears a blocked path now can still leave the second arm in the way later. The authors keep changes that improve the matched tests. Model weights stay fixed throughout this process. [§2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7) · [Authors' rule selection procedure](https://jin-cao-tma.github.io/narcissus/#rule-loop)

In the simulated **NVIDIA Eye** task the two YAM arms must fill a 120-cell pattern. With RGB-D input the initial program filled 51 cells. Checking clearance along the arm's sweep brought that to 92. Preventing premature termination brought it to 100, having the other arm step aside to 107, nudging tiles into alignment at the edges to 110 and checking the whole board to 120. The 41 extra cells at the first step measure the change from that particular starting program. The paper never removes the sweep check from the final program to see how many cells it would lose. A separate RGB-only simulation also filled the board. [§4.4, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9) · [Fig. 5, p. 10](https://arxiv.org/pdf/2612.26114v1#page=10)

{% assign eye = page.figures[1] %}{% include paper-figure.html figure=eye lang="en" %}

## Operating Conditions

### How three perfect simulated Cat boards led to different physical outcomes

For the authors' 35-cell **Cat** task, GPT-6.2 Astra wrote the Python controllers offline. On the physical YAM, the fixed programs used overhead and wrist RGB cameras to see the board. Joint measurements remained available for control and safety. Every protocol faced the same limits on joint steps, tracking error, enclosure boundaries and table clearance. A startup abort or a safety stop ended the trial. No person reset the workspace during a run. [§3, p. 8](https://arxiv.org/pdf/2612.26114v1#page=8) · [Table 4, p. 11](https://arxiv.org/pdf/2612.26114v1#page=11)

| Environment and controller | What happened on Cat |
| --- | --- |
| Simulation, each controller in its own twin | RoboSimStudio, Real2Worlds2Real and Narcissus each filled 35/35 cells. The direct controller only had an offline dry run. |
| Physical YAM, direct code without simulation | 0/3 runs completed. The arm sagged beyond the startup tolerance and its parked pose hid the table markers. The controller aborted before placing a tile. |
| Physical YAM, RoboSimStudio | 0/3. The YAM integration omitted separate jaw offsets and periodic motor updates during planning. The authors report false grasp misses, dropped tiles and stops when the arm deviated too far from its command. |
| Physical YAM, Real2Worlds2Real | 0/3. The collision shapes left out part of the arm housing. During startup the housing caught a corner of the enclosure and triggered a stop. |
| Physical YAM, calibrated Narcissus | 1/1 after the system was frozen. All 35 target cells were green side up, with no safety stop. The count excludes calibration runs. |

All nine baseline trials ended before the first placement. The two reconstruction baselines used the Narcissus team’s YAM adapters and received the same nominal inputs as the direct controller. None had prior YAM calibration logs or the recovery routines. Narcissus had both, along with shared runtime guards. The comparison tests these complete deployment procedures. It leaves open how much of the difference would remain if all controllers had the same recovery code and calibration budget. [§4.5 and Table 4 notes, p. 11](https://arxiv.org/pdf/2612.26114v1#page=11)

{% assign cat = page.figures[2] %}{% include paper-figure.html figure=cat lang="en" %}

### What changed when the robot went from Cat to Usagi

The authors and coding agents used Cat to calibrate the twin, controller, guards and recovery routines, then froze all four. One calibration **layout** can support many physical attempts. The paper omits the number and duration of those attempts. The team tested each new target offline for reach, joint limits, wall and gripper clearance, release tilt and camera visibility, then rehearsed it with disturbances. Only the target pattern changed between evaluations. [§2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7) · [§3, p. 8](https://arxiv.org/pdf/2612.26114v1#page=8)

Cat began with scattered tiles. Usagi began with a finished cat. Going from 35 target cells to 17 required the robot to clear surplus tiles outside the new outline. The next pattern, Hatsune Miku, needed 23 cells and spread across both arms. The robot then reconfigured the same board for Chiikawa (19), Cinnamoroll (21) and Kirby (19). All five unseen layouts together account for 99 final target cells in one consecutive sequence. Including Cat gives 134/134. There were no safety stops, human resets or per-layout updates. The study reports neither first-grasp success nor 99 independent trial outcomes. [Table 3, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9) · [Fig. 7, p. 12](https://arxiv.org/pdf/2612.26114v1#page=12) · [Layout videos](https://jin-cao-tma.github.io/narcissus/#real-multitask)

{% assign layouts = page.figures[3] %}{% include paper-figure.html figure=layouts lang="en" %}

The distinction matters when comparing the [YAM tile demonstrations in Robota-RSI](/paper/p/2612.13193/). There, the team adapted separate copies of its control strategy to two tasks. Here the question is whether one fixed program can rearrange the board for new outlines after the team has finished adapting it to the workstation. [Robota-RSI, §4.4](https://arxiv.org/pdf/2612.13193v1#page=14) · [Narcissus, §4.5](https://arxiv.org/pdf/2612.26114v1#page=11)

### Could the coding model build a usable twin on its own?

Two fresh GPT-6.2 Astra sessions received the same YAM video, joint logs and robot meshes without prior calibration. Only one received the procedure, tools and checks. The unaided builder attached objects to the gripper without finger contact, turned off gravity and allowed motion through walls. With the harness, arm outline error fell from 4.5 to 3.0 pixels and tabletop PSNR, a measure of image agreement, rose from 16.4 to 22.2 dB. Those two measurements were independent of the harness. Its own readiness checks went from 0/5 to 5/5. [Table 5, p. 12](https://arxiv.org/pdf/2612.26114v1#page=12)

{% assign replay = page.figures[4] %}{% include paper-figure.html figure=replay lang="en" %}

Two judges each preferred the harness result on the same seven pairs of images. That makes 14 judgments across seven keyframes. One judge used the same model as the builder. A separate test asked GPT-6 Astra to identify real images among 48 real and 48 rendered frames across eight scenes. It got 51/96 correct, close to chance. Some backgrounds used real photographs. A judge can be fooled by a single frame without ever seeing whether a tile drops when the fingers open. [Table 5, p. 12](https://arxiv.org/pdf/2612.26114v1#page=12) · [Table 3, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9)

| Other tests across the 24 reconstructed platforms | What the evidence covers |
| --- | --- |
| Offline replay, Mobile ALOHA | Robot outline error fell from 25.9 to 1.7 pixels. Logged commands lifted a pot onto a shelf through friction. [§4.2, p. 8](https://arxiv.org/pdf/2612.26114v1#page=8) |
| Closed-loop simulation, two arms stacking cups | An unmodified real-world π₀.₅ checkpoint completed the stack. The authors show a qualitative example without a trial count. [Fig. 4a, p. 10](https://arxiv.org/pdf/2612.26114v1#page=10) |
| Closed-loop simulation, dual-arm YAM drawing | Across 200 rounds the grippers held pencils by friction for 4,257 strokes covering 66 m. No pencil fell and 91% of the reference edges were within 2 mm. [Table 3, p. 9](https://arxiv.org/pdf/2612.26114v1#page=9) · [Drawing demonstration](https://jin-cao-tma.github.io/narcissus/#drawing) |

The [manuscript](https://arxiv.org/pdf/2612.26114v1#page=1) is dated December 15, 2026. [arXiv received v1](https://arxiv.org/abs/2612.26114v1) on December 16. On December 18 the [project's Code link](https://jin-cao-tma.github.io/narcissus/) led to a [Robota-RSI repository](https://github.com/robota-ai/robota) announcing a future code release. I could not verify a runnable Narcissus implementation or the frozen YAM controller there.

## Further Analysis

A practical idea from Narcissus is to keep the original motor commands alongside the measured outcome so that a change to the simulator can be tested before rewriting the controller. [§2.5, p. 7](https://arxiv.org/pdf/2612.26114v1#page=7)

**Limitation (authors).** Tracking and depth errors can propagate into the reconstruction. [§6, p. 14](https://arxiv.org/pdf/2612.26114v1#page=14)

**Limitation (my reading).** A better replay of one recorded move leaves open whether the twin can predict which of two new controller versions will work better on hardware. [Tables 3–4](https://arxiv.org/pdf/2612.26114v1#page=9)

**Proposed check.** Give the original and refitted twins the same two programs, guards and recovery budget, then count how often each predicts the better physical program on matched new boards, recording ties and safety stops separately.

### Related Papers

- [How Kinex refines a robot program before running it on hardware](/paper/p/2612.12448/)
- [How Metamorphysics checks simulated grasps on real hardware](/paper/p/2612.29337/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 두 비교 방법 모두 같은 양팔 YAM 작업대를 각자 시뮬레이션으로 재구성해 고양이 도안의 35칸을 다 채웠다. 실제 YAM에서는 둘 다 첫 패를 놓기도 전에 멈췄다.
- **기여.** Narcissus는 로봇 영상과 실제 치수를 아는 링크의 형상으로 디지털 트윈을 만든다. 코딩 에이전트가 이 안에서 새 제어 규칙을 시험하고, 실제 로봇의 실행 기록으로 실패를 재현할 수 있다.
- **핵심 설계.** 연습 중에는 접촉을 물리 시뮬레이션으로 계산하고, 카메라 영상은 동작을 저장해 따로 렌더링하며 대조한다. 실물에서 관찰한 오차에 따라 물리 모델의 파라미터를 다시 맞추거나 공통 제어기에 대응 규칙을 추가한다.
- **검증.** Cat 도안으로 보정을 마치고 제어기를 고정했다. 같은 양팔 YAM 작업대에서 Cat을 다시 완성한 뒤 처음 본 도안 5개의 목표 99칸을 모두 채웠다. 안전 정지도, 사람이 보드를 다시 정리한 일도 없었다.
- **한계.** 저자들이 재구성한 로봇은 24종이다. 실물 전이는 작업대 한 곳에서 여러 도안을 연속으로 완성한 한 차례의 실험으로 확인했다.

{% assign workflow = page.figures[0] %}{% include paper-figure.html figure=workflow lang="ko" %}

## 시스템 설계

### 11cm를 옮기는데 왜 오차도 정확히 11cm였을까

저자들은 실제 YAM 팔이 마작패 하나를 집어 11cm 옮기는 동작을 기록했다. 그런 다음 시뮬레이션에 재구성한 같은 팔에 당시의 모터 명령을 그대로 보냈다. 보정 전에는 가상 그리퍼가 패를 집지 못해 패가 출발점에 그대로 남았다. 목표까지 남은 거리 110mm가 고스란히 오차로 잡혔다. 최종 위치만 보면 패를 내려놓을 좌표를 고치고 싶겠지만, 이 장면에서는 그보다 먼저 그리퍼가 패를 들어 올리기는 했는지 봐야 한다. [표 3과 §4.5, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9)

원인을 찾기 위해 Narcissus는 각 관절에 내린 각도 명령, 실제로 측정한 각도, 그리퍼가 벌어진 폭과 카메라 영상을 시간에 맞춰 기록한다. 명령은 가상 로봇을 다시 움직이는 데 쓴다. 측정값은 패에 닿을 순간에 팔과 그리퍼가 어디에 있었는지 대조할 기준이 된다. 저자들이 팔 모델을 다시 맞춘 뒤 같은 명령을 재생하자 가상 패가 목표에서 4.1mm 떨어진 곳에 놓였다. 논문에 함께 적힌 3.5mm는 실제 팔이 같은 위치로 얼마나 일관되게 돌아오는지 나타내는 반복정밀도다. 4.1mm는 이 동작을 한 번 재생해 얻은 가상 패의 위치 오차다. 어느 파라미터를 바꾼 덕분에 파지가 가능해졌는지는 논문에서 따로 밝히지 않았다. [§2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7) · [표 3, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9) · [저자의 명령 재생 비교](https://jin-cao-tma.github.io/narcissus/#sim2real-alignment)

### 가상 그리퍼도 패를 놓칠 수 있어야 한다

여기서 **디지털 트윈**은 처음 보는 명령도 받아 그 결과를 계산할 수 있는 시뮬레이션이다. 코딩 에이전트가 이를 만들 때 쓰는 작업 지침과 소프트웨어 도구, 자동 검사 절차를 합쳐 **harness**라고 부른다. 처음 네 단계에서 연습에 필요한 장면을 만들고 검증한다. 다섯 번째 단계에서는 실제 하드웨어에서 생기는 오차를 넣어 연습하고, 실물 관측을 다시 모델에 반영한다. [그림 2와 §2.1, 4쪽](https://arxiv.org/pdf/2612.26114v1#page=4) · [부록 A, 18쪽](https://arxiv.org/pdf/2612.26114v1#page=18)

1. **작업대와 로봇의 위치를 맞춘다.** 영상에서 링크의 길이는 픽셀로 보인다. 링크의 실제 길이를 알면 장면 전체의 크기를 정할 수 있다. 한 시점 또는 여러 시점의 RGB 영상에서 작업대 평면을 구하고, 로봇 모델을 영상에 투영해 실제 윤곽과 맞춘다. 관절 로그가 있으면 카메라 자세와 관절별 영점 오차도 함께 보정한다. 공개 데이터로 만든 사례에는 이 로그를 썼다. 실험실에서는 별도로 촬영한 depth 영상도 활용할 수 있다.
2. **무엇이 어디에 부딪히는지 확인한다.** 고정물은 실측 치수에 맞춰 만들고, 생성한 물체는 크기를 바로잡아 바닥면을 받침면에 맞춘다. 손가락이나 벽에 막혀 더 움직일 수 없는 위치는 충돌 계산용으로 단순화한 형상이 결정한다. 각 물체가 중력을 받아도 안정적으로 놓이는지 확인한다.
3. **파지가 성립하는지 시험한다.** MuJoCo가 접촉과 마찰을 계산한다. 그리퍼를 열면 물체가 떨어져야 하고, 마찰을 줄였을 때 파지가 어떻게 달라지는지도 검사한다. 물체를 그리퍼에 강제로 붙여 놓으면 손가락이 벌어져도 물체가 따라올 수 있기 때문이다. 봉제 인형은 성긴 3차원 격자의 변형에 따라 겉면이 움직인다. 케이블은 캡슐 모양의 부품을 관절로 연결하고, 얇은 종이는 휘어지면서 양력과 항력을 받도록 한다. 물체를 지나치게 물렁하게 만들어 아무렇게나 집어도 잡히는 일을 막기 위해 자중으로 처지는 정도에 상한을 둔다.
4. **같은 자세에서 카메라 영상을 비교한다.** 연습할 때는 OpenGL로 빠르게 영상을 만든다. 저장한 동작은 Cycles나 Omniverse RTX로 다시 렌더링해 재질과 조명, 반사를 점검한다. 실제 영상에 맞춰 렌즈의 흐림, 그림자의 밝기, 빛 번짐, 잡음과 motion blur도 보정한다. 정지 화면에서는 몰랐던 차이가 빠르게 움직이는 팔을 보면 드러난다. 실제 카메라에서는 흐려진 그리퍼가 가상 영상에서만 또렷하게 보이는 경우다. [§§2.2–2.3, 4–5쪽](https://arxiv.org/pdf/2612.26114v1#page=4) · [그림 3, 6쪽](https://arxiv.org/pdf/2612.26114v1#page=6)

두 경로는 같은 장면 형상과 관절 궤적을 쓴다. 그래서 다른 시뮬레이션을 계속 돌리면서 파지가 어긋난 바로 그 순간만 계산량이 많은 렌더링으로 살펴볼 수 있다. CPU로 보드 하나를 돌리면 대략 실시간과 같은 속도가 나온다. 논문의 실시간 대비 49.5배는 **GPU에서 보드 1,024개를 병렬로 돌린 합산 처리량**이다. 개별 로봇이 planner의 판단을 기다리는 시간은 이 값으로 알 수 없다. [표 1, 5쪽](https://arxiv.org/pdf/2612.26114v1#page=5)

### 실패를 보고 무엇을 고칠지 결정한다

다섯 번째 단계에서는 이 작업대에서 측정할 값, 연습 때 바꿔 볼 조건, 실행 중 지킬 규칙을 구분한다. 예를 들어 준비 단계에서 중력 때문에 양팔이 각각 얼마나 처지는지, 어느 위치에서 각 그리퍼가 실제로 닫히는지 잰다. 왼팔과 오른팔의 그리퍼 영점은 다를 수 있다. 시뮬레이션에서는 그리퍼가 예상보다 덜 닫히는 조건을 넣어 본다. 제어기는 물체에 닿지 않는 곳에서 그리퍼의 기준점을 찾고 팔별 보정값을 적용한다. 그리퍼를 갑자기 닫을 때 패가 옆으로 튀는 문제에는 서서히 닫는 동작을 쓴다. [표 2, 6쪽](https://arxiv.org/pdf/2612.26114v1#page=6) · [§2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7)

경로를 계산하느라 멈춘 경우에는 대응도 다르다. 계산이 길어지면 모터로 보내던 신호가 끊길 수 있다. 제어기가 실행 중 지키는 대응 규칙을 **runtime guard**라고 한다. 여기서는 경로를 계산하는 동안에도 모터에 주기적으로 신호를 보낸다. 관절 반응이 늦으면 팔을 들어 올리는 속도를 조절하고, 카메라 위치가 틀어지면 예상 위치 주변을 다시 탐색한다. 자동 노출이 흔들려 파지에 실패한 것처럼 보일 때는 정해 둔 횟수 안에서 다시 시도한다. 오차를 넣은 시뮬레이션과 실물에서 같은 규칙을 실행한다. [§2.4와 표 2, 5–7쪽](https://arxiv.org/pdf/2612.26114v1#page=6)

복구할 때는 팔을 치워 가렸던 모서리가 카메라에 다시 보이게 한다. 넘어진 패는 바로 세우고, 손이 닿지 않는 패는 다른 물건이 없는 경로를 따라 안쪽으로 끌어올 수 있다. 보드 가운데에서 반대편 팔에 패를 건넬 수도 있다. 저자들의 Cat 시연에서는 양팔이 가장자리의 패를 끌어오고 뒤집고 서로 건네는 모습이 나온다. 최종 보드에서 초록색 면이 위로 오도록 목표 칸을 채우면 그 칸의 점수를 얻는다. 처음에 놓친 패도 복구해서 제자리에 놓으면 점수에 들어간다. 카메라를 읽는 주기와 패별 재시도 횟수는 논문에 나오지 않는다. [§§2.4–2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7) · [Cat 시연](https://jin-cao-tma.github.io/narcissus/#real-multitask)

### 고친 규칙을 프로그램에 남기는 기준

코딩 에이전트는 실패 직전에 저장한 상태에서 다시 시작해 수정안이 통하는지 빨리 확인할 수 있다. 후보끼리는 같은 random seed로 비교하고 점수는 처음부터 끝까지 실행해 매긴다. 지금 막힌 경로를 뚫어도 나중에 반대편 팔을 가로막을 수 있기 때문이다. 저자들은 같은 조건으로 다시 시험해 결과가 좋아진 규칙을 남긴다. 이 과정에서 모델 가중치는 고정한다. [§2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7) · [저자의 규칙 선정 절차](https://jin-cao-tma.github.io/narcissus/#rule-loop)

시뮬레이션의 **NVIDIA Eye** 과제에서는 양팔 YAM이 120칸을 채워야 한다. RGB-D 영상을 쓰는 첫 프로그램은 51칸을 채웠다. 팔이 지나갈 경로에 여유가 있는지 먼저 확인하자 92칸이 됐다. 너무 일찍 종료하는 일을 막자 100칸, 반대편 팔이 비켜 주자 107칸, 가장자리에서 패를 살짝 밀어 맞추자 110칸, 마지막에 보드 전체를 다시 검사하자 120칸을 채웠다. 첫 단계에서 늘어난 41칸은 초기 프로그램에 경로 검사를 더했을 때 얻은 값이다. 완성된 프로그램에서 그 검사만 뺐을 때 몇 칸을 잃는지는 시험하지 않았다. RGB 영상만 쓴 별도의 시뮬레이션에서도 전부 채웠다. [§4.4, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9) · [그림 5, 10쪽](https://arxiv.org/pdf/2612.26114v1#page=10)

{% assign eye = page.figures[1] %}{% include paper-figure.html figure=eye lang="ko" %}

## 실행 조건과 결과

### 시뮬레이션에서 모두 35칸을 채웠는데 실물에서 왜 갈렸을까

저자들이 만든 35칸짜리 **Cat** 과제에서는 GPT-6.2 Astra가 실물 배포 전에 Python 제어기를 작성했다. 실제 YAM에서는 완성된 프로그램이 상부와 손목의 RGB 카메라로 보드를 본다. 관절 측정값은 제어와 안전을 위해 계속 읽는다. 네 조건 모두 한 번에 움직일 수 있는 관절 각도, 목표를 따라가지 못한 오차의 허용치, 작업대 벽과 바닥에 대한 안전 제한이 같았다. 시작을 포기하거나 안전 정지가 걸리는 순간 그 시행을 끝냈다. 실행 도중 사람이 작업대를 다시 정리한 경우는 없었다. [§3, 8쪽](https://arxiv.org/pdf/2612.26114v1#page=8) · [표 4, 11쪽](https://arxiv.org/pdf/2612.26114v1#page=11)

| 환경과 제어기 | Cat에서 관찰한 결과 |
| --- | --- |
| 시뮬레이션에서 각자의 트윈으로 연습 | RoboSimStudio, Real2Worlds2Real, Narcissus가 각각 35/35칸을 채웠다. 시뮬레이션을 생략한 조건은 코드가 실행되는지만 오프라인에서 점검했다. |
| 실물 YAM, 시뮬레이션 없이 작성한 코드 | 0/3회 완수. 시작 시 팔이 허용치보다 많이 처졌고 대기 자세에서 작업대의 기준 마커를 가렸다. 첫 패를 놓기 전에 제어기가 시작을 포기했다. |
| 실물 YAM, RoboSimStudio | 0/3회. 저자들이 YAM에 연결한 구성에는 팔별 그리퍼 영점 차이와 경로 계산 중 모터 신호를 유지하는 규칙이 빠졌다. 파지 실패 오판과 패를 떨어뜨리는 일, 관절의 추종 오차로 인한 정지가 나타났다. |
| 실물 YAM, Real2Worlds2Real | 0/3회. 충돌 계산용 형상에 팔 외장의 일부가 빠졌다. 시작 동작에서 실제 외장이 작업대 벽 모서리에 걸려 안전 정지가 작동했다. |
| 실물 YAM, 보정한 Narcissus | 시스템을 고정한 뒤 1/1회 완수. 안전 정지 없이 35칸 모두 초록색 면이 위로 오도록 채웠다. 보정에 쓴 시행은 분모에서 빠졌다. |

세 baseline의 실물 시행 9회는 모두 첫 패를 놓기 전에 끝났다. 두 재구성 방식에는 저자들이 만든 YAM adapter를 연결했고, 세 baseline 모두 같은 초기 자료를 받았다. 어느 쪽에도 이전 YAM 보정 로그나 복구 절차를 제공하지 않았다. Narcissus에는 둘 다 있었고 공통 runtime guard도 적용했다. 따라서 이 비교에서 검증한 단위는 배포 절차 전체다. 모든 제어기에 같은 복구 코드와 보정 기회를 줘도 차이가 얼마나 남을지는 알 수 없다. [§4.5와 표 4 주석, 11쪽](https://arxiv.org/pdf/2612.26114v1#page=11)

{% assign cat = page.figures[2] %}{% include paper-figure.html figure=cat lang="ko" %}

### Cat에서 Usagi로 바뀔 때 고정한 것

저자들과 코딩 에이전트는 Cat으로 트윈, 제어기, 실행 중 지킬 규칙, 복구 절차를 보정한 다음 네 가지를 모두 고정했다. 보정용 **도안**이 하나여도 실제 팔은 여러 번 움직여 볼 수 있다. 논문에는 보정에 쓴 시행 횟수와 시간이 없다. 새 도안마다 목표에 닿을 수 있는지, 관절 한계와 벽을 넘지 않는지, 그리퍼가 들어갈 공간이 있는지, 패를 놓는 각도와 카메라 시야가 적절한지 오프라인에서 먼저 확인한다. 이어 오차를 넣은 시뮬레이션으로 연습한다. 평가 사이에 바꾼 것은 목표 도안뿐이다. [§2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7) · [§3, 8쪽](https://arxiv.org/pdf/2612.26114v1#page=8)

Cat은 패가 흩어진 상태에서 시작했다. Usagi는 고양이가 완성된 보드에서 출발했다. 목표가 35칸에서 17칸으로 줄었으므로 남는 패를 새 윤곽 밖으로 치워야 했다. 다음 Hatsune Miku는 23칸이 필요했고 양쪽 팔이 닿는 영역에 걸쳐 폭이 넓어졌다. 같은 보드를 다시 Chiikawa 19칸, Cinnamoroll 21칸, Kirby 19칸 순으로 바꿨다. 처음 본 도안 5개에서 한 차례의 연속 실행으로 채운 최종 목표 칸을 합하면 99칸이다. Cat까지 더하면 134/134칸이다. 안전 정지, 사람의 개입을 통한 초기화, 도안별 재조정은 모두 없었다. 여기서 첫 파지 성공률은 알 수 없고, 독립적으로 99회 시행한 결과로 해석할 수도 없다. [표 3, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9) · [그림 7, 12쪽](https://arxiv.org/pdf/2612.26114v1#page=12) · [도안별 시연](https://jin-cao-tma.github.io/narcissus/#real-multitask)

{% assign layouts = page.figures[3] %}{% include paper-figure.html figure=layouts lang="ko" %}

[Robota-RSI에서 양팔 YAM으로 마작패를 다룬 시연](/paper/p/2612.13193/)과 비교할 때도 무엇을 고정했는지가 중요하다. 그 연구에서는 두 과제에 맞춰 각각 별도의 제어 전략을 다듬었다. 여기서는 같은 작업대에 맞춰 보정을 마친 한 프로그램으로 처음 보는 윤곽에 맞게 패를 재배열할 수 있는지 확인했다. [Robota-RSI §4.4](https://arxiv.org/pdf/2612.13193v1#page=14) · [Narcissus §4.5](https://arxiv.org/pdf/2612.26114v1#page=11)

### 코딩 모델만으로도 쓸 만한 트윈을 만들 수 있을까

사전 보정 없이 새 GPT-6.2 Astra 세션 두 개에 같은 YAM 영상, 관절 로그와 로봇 메시를 줬다. 한쪽만 지침과 도구, 자동 검사를 받았다. 도구 없이 진행한 쪽은 손가락이 닿기 전에 물체를 그리퍼에 붙이고, 중력을 끄고, 벽을 뚫고 움직일 수 있게 장면을 만들었다. Harness를 쓰자 팔 윤곽 오차는 4.5픽셀에서 3.0픽셀로 줄었다. 작업대 영상이 실제와 얼마나 일치하는지 나타내는 PSNR은 16.4dB에서 22.2dB로 올랐다. 이 두 지표는 harness와 독립적으로 측정했다. Harness 자체가 정한 준비 검사에서 통과한 항목은 5개 중 0개에서 5개로 늘었다. [표 5, 12쪽](https://arxiv.org/pdf/2612.26114v1#page=12)

{% assign replay = page.figures[4] %}{% include paper-figure.html figure=replay lang="ko" %}

판정 모델 두 개가 같은 영상 일곱 쌍을 보고 각각 일곱 번 모두 harness로 만든 쪽을 골랐다. 같은 키프레임 일곱 쌍에 대한 판정이 총 14건이다. 두 모델 중 하나는 장면을 만든 모델과 같았다. 별개의 실험에서는 GPT-6 Astra에 장면 8개의 실사 48장과 렌더링 48장을 섞어 보여 주고 어느 쪽인지 물었다. 96장 중 51장을 맞혀 우연히 고를 때와 비슷했다. 일부 배경에는 실제 사진을 썼다. 정지 화면만 본 판정 모델은 그리퍼를 열었을 때 패가 떨어지는지 확인할 기회가 없다. [표 5, 12쪽](https://arxiv.org/pdf/2612.26114v1#page=12) · [표 3, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9)

| 재구성한 로봇 24종 중 다른 실험 | 확인한 범위 |
| --- | --- |
| Mobile ALOHA, 오프라인 재생 | 로봇 윤곽 오차가 25.9픽셀에서 1.7픽셀로 줄었다. 기록한 명령을 재생하자 마찰로 잡은 냄비를 선반에 올렸다. [§4.2, 8쪽](https://arxiv.org/pdf/2612.26114v1#page=8) |
| 양팔로 컵 쌓기, 폐루프 시뮬레이션 | 실물에서 쓰던 π₀.₅ checkpoint를 그대로 연결해 컵을 다 쌓았다. 시행 횟수를 밝히지 않은 정성 사례다. [그림 4a, 10쪽](https://arxiv.org/pdf/2612.26114v1#page=10) |
| 양팔 YAM 드로잉, 폐루프 시뮬레이션 | 200라운드 동안 마찰로 연필을 잡고 4,257획, 총 66m의 선을 그렸다. 연필을 한 번도 떨어뜨리지 않았고 기준 윤곽의 91%를 2mm 이내로 따라 그렸다. [표 3, 9쪽](https://arxiv.org/pdf/2612.26114v1#page=9) · [드로잉 시연](https://jin-cao-tma.github.io/narcissus/#drawing) |

[원고 표지](https://arxiv.org/pdf/2612.26114v1#page=1)의 날짜는 2026년 12월 15일이고 [arXiv v1 제출일](https://arxiv.org/abs/2612.26114v1)은 12월 16일이다. 12월 18일에 [프로젝트의 Code 링크](https://jin-cao-tma.github.io/narcissus/)를 따라가 보니 [Robota-RSI 저장소](https://github.com/robota-ai/robota)에서 전체 코드를 공개할 예정이라고 안내하고 있었다. 이 경로에서는 실행 가능한 Narcissus 구현과 평가 때 고정한 YAM 제어 코드를 확인하지 못했다.

## 추가 분석

Narcissus에서 가져갈 만한 설계는 원래 모터 명령과 측정 결과를 나란히 남겨서, 제어 코드를 고치기 전에 시뮬레이터를 수정한 효과부터 확인할 수 있게 한 점이다. [§2.5, 7쪽](https://arxiv.org/pdf/2612.26114v1#page=7)

**한계(저자).** 물체를 추적하거나 깊이를 구할 때 생긴 오차가 재구성 결과에도 영향을 준다. [§6, 14쪽](https://arxiv.org/pdf/2612.26114v1#page=14)

**한계(필자의 판단).** 기록한 동작 하나를 더 정확히 재생하게 돼도, 새 제어 프로그램 두 개 중 어느 쪽이 실물에서 더 잘 작동할지 트윈이 예측할 수 있는지는 알 수 없다. [표 3–4](https://arxiv.org/pdf/2612.26114v1#page=9)

**확인 제안.** 보정 전후의 트윈에 같은 두 프로그램과 같은 실행 규칙, 같은 복구 기회를 주고, 새 보드의 초기 조건을 맞춰 실물에서 더 나은 프로그램을 얼마나 자주 맞히는지 동률과 안전 정지를 구분해 집계해 보자.

### 관련 논문

- [Kinex가 실물 실행에 앞서 시뮬레이션에서 코드를 다듬는 과정](/paper/p/2612.12448/)
- [Metamorphysics에서 예측한 파지를 실물로 검증한 결과](/paper/p/2612.29337/)
