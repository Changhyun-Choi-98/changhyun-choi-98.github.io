---
layout: paper-brief
nav_exclude: true
section: paper
title: "RUA-RSI: Robot-Use Agents That Build Worlds to Recursively Improve Themselves"
description: "RUA-RSI sorted six repositioned cubes in 5 of 5 Franka trials. See how a wrist camera check helped and what rehearsal cost on 640 LIBERO scenes."
paper_id: "arxiv:2612.43061"
permalink: /paper/p/2612.43061/
comment_id: "paper-2612.43061"
date: 2026-12-29
published_on: 2026-12-26
language: en
comments: true
authors: ["Yunbei Zhang", "Janet Wang", "Yue Yang", "Peilin Meng", "Yunhao Luo", "Jihun Hamm", "Nuno Vasconcelos", "Yijiang Li"]
affiliations: ["Tulane", "UNC", "UMich", "UCSD"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.43061v1
aliases: ["RUA-RSI", "RUA-RSI-Meta", "RUA-RSI-Continuous"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.43061v1
  - label: Project and robot videos
    url: https://rua-rsi.github.io/
  - label: Code and benchmark splits
    url: https://github.com/RUA-RSI/RUA-RSI
summary: "After rehearsing with a displaced virtual camera, RUA-RSI directs a Franka arm to check each cube from the wrist just before pickup. With the cubes scattered anew, it sorted all six in 5 of 5 trials versus 2 of 5 for the same model acting live without rehearsal."
summary_ko: "RUA-RSI는 가상 카메라 위치를 바꿔 가며 연습한 뒤, Franka 팔이 큐브를 집기 직전에 손목 카메라로 위치를 다시 확인하게 한다. 매번 큐브를 새로 배치한 다섯 번의 실험에서 여섯 개를 모두 분류한 횟수는 RUA-RSI가 5회, 같은 모델이 사전 연습 없이 실행한 Online이 2회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.3d-perception, contribution.method, system.rua, system.code-as-policy, role.planner, role.executor, role.verifier, agent.tool-use, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.failure-recovery, agent.self-verification, evalcoverage.multi-embodiment-evaluation, goal.success-improvement, goal.robustness]
featured_tags: [system.rua, agent.failure-recovery, sim.mujoco, bench.libero-pro, armmodel.franka-research-3]
conditions:
  - label: "RUA-RSI · MuJoCo rehearsal with shifted or moving objects and a local goal test"
    source: "§§3.1–3.5, Fig. 2, Appendix B"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, family.world-model, trainstage.training-free, inference.test-time-search, mechanism.iterative-refinement, evalenv.simulation, sim.mujoco, modality.language, modality.proprioception, object.rigid-object, object.articulated-object, action.policy-code, action.gripper-command, scenario.multi-stage, robust.object-perturbation, protocol.automated-scoring]
  - label: "RUA-RSI · Claude Opus 5.5 · Franka Panda on 640 LIBERO-MAX, PRO and Plus scenes"
    source: "§§4.1–4.3, Tables 1, 3, A1, A2, A4 and A5, Figs. 5 and A2, Appendices A–B"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, scenario.tabletop, modality.language, modality.proprioception, modality.rgb, modality.depth, action.policy-code, execution.closed-loop, split.scene-split, exposure.held-out, unseen.unseen-scene, robust.sensor-noise, robust.object-perturbation, robust.visual-shift, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.error-analysis, metric.success-rate, metric.cycle-time]
  - label: "Direct · one program per scene from the initial observations, Claude Opus 5.5"
    source: "§§3.1 and 4.1, Tables 1, 3 and A2, Appendices A–B"
    tags: [methodrole.baseline, family.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, action.policy-code, exposure.held-out, robust.object-perturbation, protocol.automated-scoring, metric.success-rate, metric.cycle-time]
  - label: "Online · Claude Opus 5.5 with live observations and no rehearsal, 540 paired comparisons"
    source: "§§3.1 and 4.1–4.3, Tables 1, A2 and A4, Fig. 5"
    tags: [methodrole.baseline, family.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, action.policy-code, execution.closed-loop, exposure.held-out, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, probe.matched-baseline, metric.success-rate, metric.cycle-time]
  - label: "Show-Harness · Opus 5.5 with discrete action units, extended step budget in Table 1"
    source: "§4.1, Table 1, Appendix F"
    tags: [methodrole.baseline, family.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, action.discrete-skill, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "π0.5-LIBERO · fine-tuned on demonstrations of the base tasks, five actions per call"
    source: "§4.1, Tables 1 and A5, Appendix F"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, trainstage.fine-tuning, datasource.robot-demonstrations, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Meta Harness · development logs with simulator state in phase two, frozen before evaluation"
    source: "§3.6, Appendix C"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, mechanism.iterative-refinement, agent.replanning, protocol.automated-scoring, split.scene-split]
  - label: "RUA-RSI · GPT-6 Astra and Gemini 4 Argon on 100 MAX scenes, with an additional PRO test for Astra"
    source: "§4.2, Table 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, exposure.held-out, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Direct · Astra and Argon on MAX, Astra on PRO"
    source: "§4.2, Table 2"
    tags: [methodrole.baseline, family.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, exposure.held-out, action.policy-code, metric.success-rate]
  - label: "RUA-RSI-Meta · frozen starting harness on held-out scenes, including transfer to Astra and Argon"
    source: "§4.2, Tables 1–3 and A2, Appendices C and E"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, exposure.held-out, unseen.unseen-scene, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.cycle-time]
  - label: "RUA-RSI-Continuous · 540 scenes per start, reusable plans and world construction code"
    source: "§§3.7 and 4.4, Fig. 6, Tables 4 and A3, Appendix D"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, transfer.cross-task-transfer, evalenv.simulation, bench.libero, bench.libero-pro, action.policy-code, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, goal.compute-efficiency]
  - label: "Text-only transfer · general harness, skills and lessons without runnable plans or world recipe"
    source: "§4.4, Fig. 6, Table A3"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, transfer.cross-task-transfer, exposure.held-out, goal.compute-efficiency, probe.controlled-ablation]
  - label: "Physical Franka FR3 · RUA-RSI · reorder cubes and sort into bowls, five trials each"
    source: "§4.6, Figs. 3, 4 and A4, Tables 6 and A7, Appendix I"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, transfer.real-to-sim, transfer.sim-to-real, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, action.cartesian-pose, action.gripper-command, action.policy-code, modality.language, cameraview.multi-view, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.rigid-object, robust.object-perturbation, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
  - label: "Physical Franka FR3 · Online · Claude Opus 5.5 live control on the two cube tasks"
    source: "§4.6, Tables 6 and A7, Appendix I"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.pick-and-place, scenario.tabletop, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Physical Franka FR3 · Direct · one program written before execution, two cube tasks"
    source: "§4.6, Fig. 4, Tables 6 and A7, Appendix I"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, task.pick-and-place, scenario.tabletop, action.policy-code, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
  - label: "Physical Franka FR3 · five additional tasks with a measured side camera pose, 25 RUA-RSI trials"
    source: "Appendix I, Fig. A5 and Table A7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, scenario.multi-stage, task.insertion, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
  - label: "Physical Franka FR3 · Online and Direct on the five additional tasks with a measured side camera pose"
    source: "Appendix I, Table A7"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, task.insertion, task.pick-and-place, protocol.manual-rating, metric.success-rate]
  - label: "Physical bimanual station · GPT-6 Astra at half speed, six tasks including plugging in a charger"
    source: "§4.6, Figs. 2, 7 and A3, Table 6, Appendix H"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.real-robot, transfer.real-to-sim, transfer.sim-to-real, armcount.bimanual, modality.language, cameraview.multi-view, task.insertion, task.button-pressing, task.pick-and-place, scenario.tabletop, scenario.multi-stage, execution.closed-loop, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
  - label: "Physical bimanual station · Direct and Online for packing toys in a box"
    source: "Fig. 3, Table 6, Appendix H"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, task.pick-and-place, scenario.tabletop, protocol.qualitative-demo]
  - label: "RoboDojo · RUA-RSI, two ARX X5 arms in Isaac Sim, 42 tasks and ten layouts each"
    source: "§4.5, Table 5, Appendix G and Table A6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, cameraview.multi-view, task.pouring, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, metric.success-rate, metric.cycle-time]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.planner-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "RoboDojo · Online, 420 episodes with the same 40-minute live limit"
    source: "Appendix G and Table A6"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa365 · 50 held-out scenes, three RGB-D cameras on the base and one on the hand"
    source: "§4.5, Table 5 and Appendix A"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, armmodel.franka-panda, armcount.single-arm, cameraview.multi-view, task.mobile-manipulation, object.articulated-object, exposure.held-out, unseen.unseen-scene, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input]
      - [modality.rgb-d, origin.simulated, use.planner-input]
      - [modality.rgb-d, origin.simulated, use.planner-input]
      - [modality.rgb-d, origin.simulated, use.planner-input]
  - label: "RoboCasa365 · Online and Direct on the same 50 kitchen scenes"
    source: "§4.5, Table 5 and Appendix A"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, armmodel.franka-panda, task.mobile-manipulation, exposure.held-out, protocol.automated-scoring, metric.success-rate]
  - label: "Author release · run scripts, scene sets, frozen harnesses and physical robot tasks"
    source: "RUA-RSI/RUA-RSI README, Reproducing the paper and Layout, and project page videos"
    tags: [release.open-code, release.evaluation-code, release.simulator-assets, release.demo-video, repro.versioned-split, repro.environment-spec, access.public-download]
figures:
  - image: /paper/p/2612.43061/images/rua-rsi-overview.png
    alt:
      en: "A coding agent tests a charger insertion in two simulated layouts and hands its checks to the agent operating the two arms."
      ko: "Coding agent가 두 가지 simulation 배치에서 충전기 삽입을 연습하고 양팔을 움직일 agent에게 확인 절차를 전달한다."
    caption:
      en: "Follow the dashed blue arrow. The fixed plan plugs the charger into the nominal strip but misses in shifted copies. The next version calls for a fresh measurement after each phase."
      ko: "파란 점선을 따라가면 처음 배치에서 통과한 고정 좌표 계획이 위치를 바꾼 사본에서 실패한 뒤, 각 phase가 끝날 때마다 위치를 다시 측정하는 규칙이 생긴다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.43061v1#page=3
  - image: /paper/p/2612.43061/images/rua-rsi-cubes.png
    alt:
      en: "The Franka harness lists camera calibration and a check before descent. Two rows show cube sorting with RUA-RSI and Direct."
      ko: "Franka harness에 적힌 camera calibration과 하강 전 확인 절차, RUA-RSI와 Direct의 큐브 분류 장면."
    caption:
      en: "Compare the first image on the left with the start of each live trial. The cubes have moved. The wrist check in phases 4–9 applies to every cube. The times mark frames of individual trials."
      ko: "왼쪽 첫 사진과 각 실험의 첫 장면에서 큐브 위치가 다르다. Phase 4–9의 wrist camera 확인은 큐브마다 반복한다. 시간은 각 trial에서 장면을 촬영한 시점이다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.43061v1#page=5
  - image: /paper/p/2612.43061/images/rua-rsi-failures.png
    alt:
      en: "Bar charts relate position error to success, count five failure types and compare agreement between independent runs."
      ko: "물체 위치 오차에 따른 success rate, 다섯 유형의 실패 횟수, 독립 실행 간 일치도를 비교한 막대그래프."
    caption:
      en: "Panel b counts failed scenes out of 640. The largest drop is in runs that exhaust the step budget. A false success becomes the most common failure after rehearsal. Panel c uses a separate 260-scene comparison."
      ko: "가운데 b는 640개 장면에서 발생한 실패를 센다. Step budget을 소진한 사례가 가장 많이 줄고, 연습 후에는 성공으로 잘못 판정한 사례가 가장 많이 남았다. 오른쪽 c는 260개 장면에서 반복 실행을 비교한다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.43061v1#page=6
---

## At a Glance

- **Problem.** Someone moves the cubes after the robot takes its first pictures. A program can now send the fingers to an empty spot, and each failed grasp uses up part of the one attempt the robot gets.
- **Contribution.** RUA-RSI lets a coding agent try the task in a MuJoCo scene it builds from those pictures. A fresh agent takes the resulting instructions and Python functions to the robot.
- **Novelty.** Moving objects or cameras in simulated copies exposes which measurements can go stale. The agent writes down when to look again, what would count as success and how to recover.
- **Evidence.** On 640 held-out LIBERO scenes, Claude Opus 5.5 succeeded in 67.8% of episodes acting live and 79.7% with rehearsal. Starting rehearsal with procedures developed on earlier scenes raised that to 83.6%.
- **Limitation.** Rehearsal added 7.8 minutes per scene on average. A simulated grasp can also hold under contacts that would let an object slip on the robot.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

The Franka arm in the authors’ lab must sort six cubes. Two red cubes go into an orange-red bowl, two yellow into an orange-yellow bowl and two dark green into a teal bowl. The bowls must stay put. The operator takes the pictures for rehearsal first, then scatters the cubes anew before every trial. What could the robot use from a successful practice run when even the first pickup point has changed? [§4.6](https://arxiv.org/pdf/2612.43061v1#page=8) · [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

### What the first two pictures can tell the agent

The Franka FR3 has a parallel gripper, a fixed RGB camera looking down from the side and an RGB camera on its wrist. The agent gets one frame from each, the task in words and the camera intrinsics. These tell it which ray corresponds to a pixel in each camera. It lacks depth, the cameras’ poses in the workspace and the transform from the wrist camera to the hand. A bright yellow pixel can help identify a cube while leaving the arm several centimeters off its center. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15) · [Fig. A4](https://arxiv.org/pdf/2612.43061v1#page=16)

A **robot-use agent** is a multimodal model that can inspect images, write Python and call robot functions. Here it first works without the robot. It zooms in on candidates, records pixel positions and evidence such as color and shape, and pairs the targets with their destinations. Its tools create a MuJoCo body for each relevant object. They can use depth where available or intersect calibrated camera rays with the table plane. On the FR3 the side view itself is an estimate. Rendering the boxes and bowls from that estimated view and overlaying them on the photograph lets the agent adjust the fit. The researchers supply the simulated robot, its force limits and the timing of its moves. [§3.3](https://arxiv.org/pdf/2612.43061v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12)

The agent also writes a **success contract**. This links the request in words to a test it can run in its own simulation and to evidence the live agent can look for in camera images. For the bowls, seeing the fingers open says that the robot issued a release. It still takes a view of the destination to tell where the cube landed. The test benchmark keeps its own object states and final verdict hidden from the agent. [§§3.1–3.3](https://arxiv.org/pdf/2612.43061v1#page=3)

### Which mistake should change the code?

In a dry run the agent can tell how far the attempt got. Did the gripper reach the object, grasp it, lift it, carry it over the destination and release it? The first missed milestone locates the problem. The general rehearsal procedure also tries copies with objects shifted by 1–2 cm and copies that move the target or destination by 3–6 cm as the gripper approaches. A grasp that works only at the original position exposes the need for a fresh measurement just before descent. [§3.4](https://arxiv.org/pdf/2612.43061v1#page=4)

The agent revises a Python skill when it expects the same fault on the robot. For other failures it records what to check and which repair to try. It repeats until the dry runs pass or time runs out. The output is a **harness**, a Markdown file that describes the scene and goal, divides the job into phases, pairs likely failures with repairs and sets aside steps for recovery. Each phase names a script, its expected step cost and a check. Its skill takes measurements such as position and size, finishes with the arm at rest and prints the values needed for the check. The model weights stay fixed. No demonstration or training loss enters the update. [§§3.4–3.5](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12)

The FR3 rehearsal moves the virtual side camera by up to 6 cm and 4°. For each of the two cube tasks, 12 agents using Opus 5.5 or GPT-6 Astra independently build worlds and write harnesses. Six more start from the best candidate. Each candidate then runs in the other 17 worlds built from the same images. The candidate that succeeds most often goes to the physical robot. The best sorting procedure passed in eight of those worlds. The procedure for ordering cubes passed in all 17. Both came from Opus, and the authors used no hardware trial to choose them. They ran this selection once per task and reused the winner across all five physical trials. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

### When can the gripper descend?

A fresh agent gets the instruction, harness and skills. It can move the flange to a pose and open or close the gripper. After each short script it reads the printed checks and looks at the cameras again. The sorting harness warns that its initial coordinates might be off by 5–10 cm. That is the agent’s warning in the file, separate from the camera perturbation the researchers applied. [Fig. 4](https://arxiv.org/pdf/2612.43061v1#page=5)

1. **Calibrate and locate.** The agent uses the gripper’s position in the image to calibrate the side camera, checks the fingertips and locates the cubes and bowls. It then surveys the scene with the wrist camera and refits the estimates.
2. **Check each pickup.** For each of the six cubes the wrist view lets the agent center the gripper again. If the cube is missing from the wrist view, the harness tells the agent to hold off on descending. The earlier survey can guide the approach, but the current view decides whether to lower the fingers.
3. **Place and verify.** In the illustrated trial the wrist camera is above a cube at 2 min 15 s. At 5 min the arm places a yellow cube in its bowl. All six are sorted at 12 min 50 s. The task also requires the gripper to open and the arm to return to its starting posture. The live agent checks the goal in both views, and the operator judges the trial. Direct, which wrote a single program from the initial inputs, moved no cube in the example shown. [Fig. 4](https://arxiv.org/pdf/2612.43061v1#page=5) · [§3.5](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

{% assign cubes = page.figures[1] %}{% include paper-figure.html figure=cubes lang="en" %}

The timing of that extra look distinguishes two approaches to the same problem. In [WorldRUA’s book insertion example](/paper/p/2612.38306/) the robot requests a closer look at the rack when uncertainty still exceeds the gap after pickup. Here the sorting harness schedules a fresh look before every pickup.

## Evidence

### What changed for the same live agent?

In simulation a Franka Panda gets one episode per scene. The LIBERO suites allow 220, 280, 300 or 520 control steps at 20 Hz. The authors fixed the test scenes before running the agents. Direct writes one program. Online runs short scripts and inspects the result of each. RUA-RSI adds rehearsal to that live loop. All three use Claude Opus 5.5 and the same robot interface. The comparison with Online therefore asks what preparation adds when the agent can already react. [§4.1 and Table 1](https://arxiv.org/pdf/2612.43061v1#page=5) · [Appendices A–B](https://arxiv.org/pdf/2612.43061v1#page=12)

| LIBERO simulation · success rate | Direct | Online | RUA-RSI | RUA-RSI-Meta | Fine-tuned π₀.₅ |
| --- | ---: | ---: | ---: | ---: | ---: |
| MAX · changes during execution, 200 scenes | 50.5% | 69.5% | 78.5% | 84.5% | 67.0% |
| PRO · objects, task or wording changed, 160 scenes | 67.5% | 64.4% | 78.8% | 83.1% | 58.1% |
| Plus · seven perturbations, 280 scenes | 70.0% | 68.6% | 81.1% | 83.2% | 85.0% |
| [All 640 scenes, Table 1](https://arxiv.org/pdf/2612.43061v1#page=5) | 63.3% | 67.8% | **79.7%** | 83.6% | 72.7% |

The overall gain over Online is 11.9 percentage points. Relative to Direct it is 16.4 points. The authors report paired outcomes against Online for 540 scenes, including 100 of the 200 MAX scenes. RUA-RSI alone succeeded in 99 of those pairs and Online alone in 33. Against Direct the paired comparison covers all 640, with 138 wins and 33 losses for RUA-RSI. [Table A4](https://arxiv.org/pdf/2612.43061v1#page=14)

Moving the target during approach tests the very assumption behind the wrist check. In 26 MAX scenes with that event, success rose from 3.8% for Direct to 57.7% for RUA-RSI. Moving the receptacle in another 26 gave 11.5% and 69.2%. Table 3 omits Online, so these two differences include the ability to react during execution. The comparison with π₀.₅ also depends on what changed. This policy was fine-tuned on demonstrations of the base tasks. It won on Plus overall and on 40 reworded PRO instructions (97.5% versus 80.0%), yet fell to 27.5% versus 80.0% on 40 PRO object swaps. [Table 3](https://arxiv.org/pdf/2612.43061v1#page=6) · [Table A5 and Appendix F](https://arxiv.org/pdf/2612.43061v1#page=14)

A second round brought the number of scenes with results for Direct, RUA-RSI and Meta to 1,578. With Opus their success rates were 60.8%, 79.5% and 82.4%. The cross-model check used smaller sets. On 100 MAX scenes, moving from Direct to RUA-RSI raised GPT-6 Astra from 37% to 75% and Gemini 4 Argon from 56% to 78%. [Table 2](https://arxiv.org/pdf/2612.43061v1#page=6) · [Table A1](https://arxiv.org/pdf/2612.43061v1#page=12)

### Which failures remain, and what does rehearsal cost?

Of the 640 episodes, Online failed 206 and RUA-RSI failed 130. Running out of steps fell from 85 cases to 37, and failed grasps or placements from 47 to 28. False success accounted for 44 of the 130 remaining failures, the largest category. The authors attribute these to checks that accept a near miss. The accuracy of the reconstructed scene also matters. Across 1,916 Opus episodes with and without the Meta Harness, success was 91% for mean object position errors under 5 mm and 39% for errors of 20–50 mm. The authors caution that clutter can make both reconstruction and execution harder. [Fig. 5](https://arxiv.org/pdf/2612.43061v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.43061v1#page=14)

{% assign failures = page.figures[2] %}{% include paper-figure.html figure=failures lang="en" %}

On the same 640 scenes, rehearsal cut mean live time from 3.2 to 2.5 minutes and robot steps from 248 to 222. Preparation took another 7.8 minutes per scene. Adding the two stages gives 10.3 agent minutes per scene. The API bill rose from 0.43 dollars for Online to 1.62 dollars for RUA-RSI. The time limits also differed. Direct had 20 minutes to write its program. Online had 40 live minutes and RUA-RSI had up to 40 for preparation and 30 live. This comparison measures the value of extra work before execution under a common robot step budget. [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12) · [Table A2](https://arxiv.org/pdf/2612.43061v1#page=13)

### What can the next task reuse?

**RUA-RSI-Meta** starts each rehearsal with a fixed set of procedures. A proposer agent first revised them in worlds built for 12 development scenes using each world’s own check. In the second phase it saw logs including simulator state from 24 development scenes. Another model removed scene-specific details. On 32 validation scenes hidden from the proposer, the selected version succeeded 29 times versus 23 at the start. The authors froze it before testing. This extra development experience matters when interpreting the 83.6% in Table 1. [§3.6](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.43061v1#page=13)

**RUA-RSI-Continuous** carries lessons forward within sequences of 25–40 scenes. The next agent receives a general harness, skills, runnable plans and code to build a new world from new measurements. If the modules fail to import, the plans fail to run or the harness is too long, the previous version carries forward. Across 540 scenes starting from Meta, success was 83.9% with separate rehearsals and 86.7% with transfer. Averaged across both empty and Meta starts on this subset, cost fell from 1.69 to 1.38 dollars per task. From the second task onward, the agent averaged 28.5 tool calls with the executable plans and world construction code. Passing the general harness, skills and lessons as text alone took 38.5 calls. [Table 4](https://arxiv.org/pdf/2612.43061v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.43061v1#page=13) · [Table A3](https://arxiv.org/pdf/2612.43061v1#page=14)

### How far did the procedure travel?

| Setting and sample per method | Online | RUA-RSI | What counts as success |
| --- | ---: | ---: | --- |
| Simulated RoboDojo · two ARX X5 arms, head and wrist cameras · 42 tasks × 10 layouts | 111/420 | 147/420 | Completed episodes in Isaac Sim. RUA-RSI rehearsed in MuJoCo. [Table A6](https://arxiv.org/pdf/2612.43061v1#page=15) |
| Simulated RoboCasa365 · mobile Panda, four RGB-D views · 50 kitchens | 15/50 | 17/50 | Task completed within 1,000 control steps. A kitchen Meta Harness reached 21/50. [Table 5](https://arxiv.org/pdf/2612.43061v1#page=7) |
| Physical FR3 · fixed side and wrist RGB · five trials per task | Reorder 3/5, sort 2/5 | Reorder 5/5, sort 5/5 | Operator verdict. Direct scored 0/5 on each. [Table 6](https://arxiv.org/pdf/2612.43061v1#page=8) |

On the FR3, all three methods ran with Opus 5.5, one trial each per round. Aborted attempts counted as failures. The reorder task always started with five cubes in the same layout. Each move could place a cube only in the one empty cell. Sorting began with a fresh scatter. Over the five sorting trials, Online averaged 8.7 live minutes and RUA-RSI 8.3, excluding preparation. [Table A7](https://arxiv.org/pdf/2612.43061v1#page=16)

The additional five tasks in the appendix supplied the measured side camera pose to every method. In those 25 trials RUA-RSI finished 24, Online 13 and Direct one. One RUA-RSI tableware trial used Astra. A different task shows how rehearsal can change the move itself. Pushing a foam die slid it across the simulated surface. Pressing down on the top rolled it. The live agent counted four plates from two angles and used that second move to bring four dots to the top. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15) · [Table A7 and Fig. A5](https://arxiv.org/pdf/2612.43061v1#page=16)

On a physical station with two six-axis arms and three RGB views, GPT-6 Astra ran at half robot speed. It completed four distinct tasks out of six. For the charger it turned the power strip and used the left wrist camera for a side view of the plug. The mug rack proved taller and lighter than modeled and slid away. A finger brushed a neighboring peg and shifted the Tower of Hanoi board. Only toy packing had both baselines, and their observations stopped after about two and a half minutes. These are task demonstrations with limited comparisons. [§4.6](https://arxiv.org/pdf/2612.43061v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.43061v1#page=15) · [Fig. A3](https://arxiv.org/pdf/2612.43061v1#page=16)

## Further Analysis

I would keep the sorting harness’s rule that a fresh wrist observation must justify each descent, along with a record of how often that rule stops a pickup.

**Limitation (my assessment).** The FR3 result combines camera perturbations, selection across 17 other worlds and repeated visual checks, so the five successes cannot tell us how much each part contributed. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

**Proposed check.** On paired simulated layouts, hold the selected harness and step budget fixed, move a cube after the wrist survey and compare the full procedure with one that skips only the final check before descent. Count empty grasps, extra steps and complete six-cube sorts.

### Related Papers

- [How RehearseBot detects lost progress throughout a simulated grasp and updates its scene after a dropped toy](/paper/p/2612.24939/)
- [How SEEK revises a grasp check from a coin lift observed during a previous attempt](/paper/p/2611.33915/)
- [How GroundedRUA tests reachability from the saved joint state after the arm stops short](/paper/p/2612.41331/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 첫 사진을 찍은 뒤 누군가 큐브를 옮기면 처음 짠 프로그램은 빈 곳에서 손가락을 닫을 수 있다. 실물에서는 한 번 주어진 기회 안에서 실패할 때마다 남은 동작 수가 줄어든다.
- **기여.** RUA-RSI에서는 coding agent가 첫 사진으로 MuJoCo 장면을 만들고 그 안에서 먼저 작업을 해 본다. 다른 agent가 그때 작성한 지침과 Python 함수를 받아 로봇을 움직인다.
- **Novelty.** 장면을 복제해 물체나 카메라를 옮겨 보면 어떤 측정값이 금방 쓸모를 잃는지 드러난다. Agent는 언제 다시 볼지, 무엇을 성공으로 인정할지, 실패하면 어떻게 복구할지 기록한다.
- **검증.** LIBERO의 held-out 장면 640개에서 Claude Opus 5.5의 success rate는 바로 실행한 Online이 67.8%, 사전 연습을 한 RUA-RSI가 79.7%였다. 다른 장면에서 미리 다듬은 절차로 연습을 시작하면 83.6%였다.
- **한계.** 연습에 장면당 평균 7.8분이 더 들었다. Simulation에서 손가락 사이에 고정된 물체가 실제 접촉에서는 미끄러질 수도 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

저자들의 실험실에서 Franka 팔에 맡긴 일은 큐브 여섯 개를 분류하는 것이다. 빨간색 두 개는 주홍색 그릇에, 노란색 두 개는 노란빛이 도는 주황색 그릇에, 짙은 초록색 두 개는 청록색 그릇에 넣어야 한다. 그릇은 움직이면 안 된다. 연습에 쓸 사진을 찍고 나면 실험자가 매번 큐브를 무작위로 흩어 놓는다. 첫 큐브를 집을 좌표부터 달라지는데, 연습에서 성공한 경험 중 무엇을 쓸 수 있을까? [§4.6](https://arxiv.org/pdf/2612.43061v1#page=8) · [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

### 첫 사진 두 장으로 알 수 있는 것

Franka FR3에는 parallel gripper가 달려 있다. 고정된 측면 RGB 카메라가 작업대를 내려다보고, 손목에는 또 하나의 RGB 카메라가 있다. Agent가 받는 입력은 각 카메라의 사진 한 장씩과 작업 지시문, 두 카메라의 intrinsics다. Intrinsics를 알면 한 픽셀이 카메라 기준으로 어느 방향을 가리키는지 계산할 수 있다. 하지만 깊이와 작업 공간에서의 카메라 pose, 손목 카메라와 손 사이의 좌표 변환은 주어지지 않는다. 노란색을 보고 큐브를 제대로 알아봐도 팔을 보낼 위치는 큐브 중심에서 몇 cm씩 어긋날 수 있다. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15) · [Fig. A4](https://arxiv.org/pdf/2612.43061v1#page=16)

**Robot-use agent**는 이미지를 살피고 Python 코드를 작성해 로봇의 기능을 호출하는 multimodal model이다. 여기서는 로봇을 움직이기 전에 먼저 물체 후보를 확대해 본다. 픽셀 위치와 색·모양처럼 정체를 판별한 근거를 기록하고, 옮길 물체와 목적지를 짝짓는다. 이어서 도구를 호출해 작업에 필요한 물체마다 MuJoCo 안에 물리 모델을 만든다. 깊이가 있으면 해당 픽셀의 깊이를 이용하고, 카메라 보정값이 있으면 픽셀에서 뻗는 광선과 작업대 평면의 교점을 구할 수 있다. FR3에서는 측면 카메라 위치부터 추정해야 한다. 추정한 시점에서 상자와 그릇을 렌더링해 실제 사진에 포개 보고 어긋난 부분을 고친다. 가상 로봇의 구조와 힘의 한계, 동작에 걸리는 시간은 연구진이 정해 둔다. [§3.3](https://arxiv.org/pdf/2612.43061v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12)

Agent는 **success contract**도 작성한다. 말로 받은 목표와 자신의 simulation에서 실행할 판정식, 로봇을 움직일 때 카메라로 찾을 증거를 서로 연결한 기록이다. 가령 그릇 위에서 손가락이 벌어졌다면 놓는 동작을 했다는 사실은 알 수 있다. 큐브가 어디에 떨어졌는지는 목적지를 다시 봐야 확인할 수 있다. 평가용 benchmark는 내부의 물체 상태와 실제 성공 판정을 agent에게 보여 주지 않는다. [§§3.1–3.3](https://arxiv.org/pdf/2612.43061v1#page=3)

### 연습하다 실패하면 어떤 코드를 바꿀까

가상 장면에서 작업을 시험하는 dry run을 마치면 어느 단계까지 성공했는지 기록이 남는다. Gripper가 물체에 도달했는지, 잡았는지, 들어 올렸는지, 목적지 위까지 옮겼는지, 놓았는지 순서대로 확인하면 처음 실패한 지점을 찾을 수 있다. 일반적인 연습 절차에는 처음부터 물체를 1–2 cm 옮겨 놓은 사본과 gripper가 가까워질 때 목표 물체나 목적지를 3–6 cm 옮기는 사본도 있다. 원래 위치에서만 잘 잡힌다면 손을 내리기 직전에 물체 위치를 다시 확인할 필요가 드러난다. [§3.4](https://arxiv.org/pdf/2612.43061v1#page=4)

한 단계의 동작을 수행하는 Python 함수를 skill이라고 한다. Agent는 실물에서도 같은 원인으로 실패하리라고 판단하면 해당 skill을 고친다. 나머지는 무엇을 확인하고 어떻게 복구할지 기록한다. Dry run을 통과하거나 제한 시간이 끝날 때까지 이 과정을 반복한다. 결과물인 **harness**는 장면과 목표를 설명하고, 작업을 여러 phase로 나누고, 예상되는 실패마다 대응 방법을 적고, 복구에 쓸 동작 수를 남겨 둔 Markdown 파일이다. Phase마다 실행할 스크립트와 예상 동작 수, 다음으로 넘어가도 되는지 판단할 기준이 있다. Skill은 위치와 크기 같은 측정값을 인자로 받아 실행하고, 팔이 정지한 상태에서 확인에 필요한 값을 출력한다. 이 과정에서 모델 가중치는 고정되어 있고 시연 데이터나 training loss도 쓰지 않는다. [§§3.4–3.5](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12)

FR3를 위한 연습에서는 가상 측면 카메라를 최대 6 cm, 4°까지 옮기고 돌렸다. 두 큐브 과제 각각에 Opus 5.5와 GPT-6 Astra를 쓰는 agent 12개가 독립적으로 장면을 만들고 harness를 작성했다. 다른 agent 6개는 그중 가장 좋은 후보에서 출발했다. 이어서 각 후보를 같은 사진으로 다른 agent들이 만든 나머지 17개 장면에서 실행했다. 각 과제에서 성공 횟수가 가장 많은 후보를 골랐다. 색상 분류용 harness는 17개 중 8개, 순서 정렬용은 17개 전부에서 성공했다. 둘 다 Opus가 작성했고 선정에 실물 실험 결과를 쓰지 않았다. 이 선발 과정은 과제별로 한 번만 돌리고 선택한 절차를 실물 실험 다섯 번에 공통으로 썼다. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

### Gripper를 내려도 되는 순간

새로 시작한 agent가 지시문과 harness, skill을 받는다. 로봇 팔 끝의 flange를 원하는 pose로 옮기고 gripper를 여닫을 수 있다. 짧은 스크립트를 하나 실행할 때마다 출력값과 두 카메라 영상을 다시 확인한다. 색상 분류용 harness에는 처음 추정한 절대 위치가 5–10 cm 틀릴 수 있다는 경고가 들어 있다. 이 수치는 agent가 파일에 적어 둔 예상 오차다. 연구진이 가상 카메라를 옮긴 거리와는 구분해 읽어야 한다. [Fig. 4](https://arxiv.org/pdf/2612.43061v1#page=5)

1. **카메라를 보정하고 위치를 찾는다.** 화면에 보이는 gripper 위치를 기준으로 측면 카메라를 보정하고 손가락 끝을 확인한 다음 큐브와 그릇을 찾는다. 이어서 손목 카메라로 작업대를 훑고 위치 추정값을 보정한다.
2. **큐브를 집을 때마다 다시 확인한다.** 여섯 개 각각을 집기 직전에 손목 카메라로 gripper 중심을 다시 맞춘다. 손목 카메라에 큐브가 보이지 않으면 harness는 gripper를 내리지 말라고 지시한다. 앞서 작업대를 훑어 얻은 좌표로 큐브에 접근하고, 손을 내릴지는 바로 그 순간에 보이는 영상으로 결정한다.
3. **그릇에 넣고 결과를 확인한다.** 그림의 실험에서는 2분 15초에 손목 카메라가 큐브 위에 있고, 5분에는 노란 큐브를 그릇에 넣는다. 12분 50초에 여섯 개가 모두 분류되어 있다. 과제를 마치려면 gripper를 열고 팔도 시작 자세로 돌려놓아야 한다. 실행을 맡은 agent가 두 카메라에서 목표 달성 여부를 확인하고, 실험자가 최종 판정을 내린다. 처음 입력으로 프로그램을 한 번 작성하는 Direct는 그림에 나온 실험에서 큐브를 하나도 옮기지 못했다. [Fig. 4](https://arxiv.org/pdf/2612.43061v1#page=5) · [§3.5](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

{% assign cubes = page.figures[1] %}{% include paper-figure.html figure=cubes lang="ko" %}

다시 볼 시점을 정하는 방법은 과제마다 다를 수 있다. [WorldRUA가 책을 꽂는 사례](/paper/p/2612.38306/)에서는 책을 집은 뒤에도 위치 불확실성이 남은 틈보다 크면 책꽂이를 더 가까이서 보도록 요청한다. 여기서 분류용 harness는 모든 큐브를 집기 직전에 다시 관측하도록 정해 둔다.

## 검증 결과

### 실행 중에 다시 볼 수 있어도 연습이 도움이 될까

Simulation에서 Franka Panda는 장면당 한 번의 episode를 받는다. LIBERO의 네 suite에서 허용하는 control step은 각각 220, 280, 300, 520개이고 제어 주파수는 20 Hz다. 저자들은 평가 장면을 먼저 확정한 뒤 agent를 실행했다. Direct는 프로그램을 한 번 작성한다. Online은 짧은 스크립트를 차례로 실행하며 매번 결과를 살핀다. RUA-RSI는 사전 연습을 거친 뒤 Online과 같은 방식으로 짧은 실행과 관측을 반복한다. 셋 모두 Claude Opus 5.5와 같은 로봇 인터페이스를 쓴다. 따라서 Online과의 비교는 이미 실행 중에 반응할 수 있는 agent가 미리 준비하면 무엇이 더 좋아지는지 보여 준다. [§4.1 및 Table 1](https://arxiv.org/pdf/2612.43061v1#page=5) · [Appendices A–B](https://arxiv.org/pdf/2612.43061v1#page=12)

| LIBERO simulation · success rate | Direct | Online | RUA-RSI | RUA-RSI-Meta | Fine-tuning한 π₀.₅ |
| --- | ---: | ---: | ---: | ---: | ---: |
| MAX · 실행 중 변화, 200개 장면 | 50.5% | 69.5% | 78.5% | 84.5% | 67.0% |
| PRO · 물체·과제·문장 변화, 160개 장면 | 67.5% | 64.4% | 78.8% | 83.1% | 58.1% |
| Plus · 일곱 가지 변화, 280개 장면 | 70.0% | 68.6% | 81.1% | 83.2% | 85.0% |
| [전체 640개 장면, Table 1](https://arxiv.org/pdf/2612.43061v1#page=5) | 63.3% | 67.8% | **79.7%** | 83.6% | 72.7% |

RUA-RSI의 전체 success rate는 Online보다 11.9%p, Direct보다 16.4%p 높다. 저자들이 Online과 결과를 장면별로 짝지어 보고한 범위는 MAX 200개 중 100개를 포함한 540개 장면이다. 이 중 RUA-RSI만 성공한 장면은 99개, Online만 성공한 장면은 33개였다. Direct와의 짝비교는 전체 640개를 대상으로 했고 RUA-RSI만 성공한 장면이 138개, Direct만 성공한 장면이 33개였다. [Table A4](https://arxiv.org/pdf/2612.43061v1#page=14)

손이 다가갈 때 목표 물체를 옮기는 조건은 손목 카메라로 다시 확인하는 이유와 직결된다. MAX에서 이런 변화가 생긴 26개 장면의 success rate는 Direct 3.8%, RUA-RSI 57.7%였다. 물체를 놓을 곳을 옮긴 다른 26개에서는 각각 11.5%, 69.2%였다. Table 3에는 Online이 빠져 있어 두 격차에는 실행 중 변화에 대응할 수 있는 효과도 포함된다. 기본 과제의 시연 데이터로 fine-tuning한 π₀.₅와 비교할 때도 무엇이 바뀌었는지가 중요하다. π₀.₅는 Plus 전체에서 앞섰고 PRO에서 문장만 바꾼 40개 장면에서도 97.5%로 RUA-RSI의 80.0%를 앞섰다. 물체 위치를 서로 바꾼 PRO 40개 장면에서는 π₀.₅가 27.5%, RUA-RSI가 80.0%였다. [Table 3](https://arxiv.org/pdf/2612.43061v1#page=6) · [Table A5 및 Appendix F](https://arxiv.org/pdf/2612.43061v1#page=14)

두 번째 평가까지 합쳐 Direct, RUA-RSI, Meta의 결과가 모두 있는 장면은 1,578개였다. Opus를 썼을 때 세 방법의 success rate는 순서대로 60.8%, 79.5%, 82.4%였다. 다른 모델을 비교한 실험은 규모가 더 작다. MAX 100개 장면에서 Direct를 RUA-RSI로 바꾸자 GPT-6 Astra는 37%에서 75%로, Gemini 4 Argon은 56%에서 78%로 올랐다. [Table 2](https://arxiv.org/pdf/2612.43061v1#page=6) · [Table A1](https://arxiv.org/pdf/2612.43061v1#page=12)

### 어떤 실패가 남고 연습에는 얼마가 들었나

640개 중 실패한 장면은 Online 206개, RUA-RSI 130개였다. 허용된 동작 수를 모두 써 버린 경우가 85개에서 37개로, 집거나 놓는 데 실패한 경우가 47개에서 28개로 줄었다. 연습 후 가장 많이 남은 실패는 44개를 차지한 false success였다. 목표에 조금 못 미친 결과를 자체 판정식이 성공으로 인정한 경우다. 가상 장면의 정확도도 관련이 있었다. Meta Harness를 쓴 경우와 쓰지 않은 경우를 합친 Opus의 1,916개 episode에서 평균 물체 위치 오차가 5 mm 미만인 구간의 success rate는 91%, 20–50 mm 구간은 39%였다. 저자들은 물체가 뒤섞인 장면일수록 재구성과 실행이 둘 다 어려워질 수 있다고 짚는다. [Fig. 5](https://arxiv.org/pdf/2612.43061v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.43061v1#page=14)

{% assign failures = page.figures[2] %}{% include paper-figure.html figure=failures lang="ko" %}

같은 640개 장면에서 연습을 추가하자 실제 평가 장면에서 실행한 시간은 평균 3.2분에서 2.5분으로, 로봇 동작 수는 248에서 222로 줄었다. 사전 준비에는 장면당 평균 7.8분이 더 들었다. 두 단계를 합치면 agent가 쓴 시간은 10.3분이고 API 비용은 장면당 1.62달러로 Online의 0.43달러보다 높다. 제한 시간도 달랐다. Direct는 프로그램 작성에 20분, Online은 실행에 40분, RUA-RSI는 준비에 최대 40분과 실행에 최대 30분을 받았다. 이 비교는 로봇에 허용한 동작 수를 맞추고 실행 전에 계산을 더 썼을 때의 효과를 보여 준다. [Appendix B](https://arxiv.org/pdf/2612.43061v1#page=12) · [Table A2](https://arxiv.org/pdf/2612.43061v1#page=13)

### 다음 과제로 무엇을 넘길 수 있나

**RUA-RSI-Meta**는 미리 다듬어 고정한 절차에서 매번 연습을 시작한다. 새 버전을 제안하는 agent는 먼저 개발용 12개 장면을 재구성한 환경에서 자체 판정 결과를 보며 절차를 수정했다. 두 번째 단계에서는 개발용 24개 장면의 simulator 내부 상태가 포함된 실행 기록도 받았다. 다른 모델이 특정 장면에만 맞는 내용을 제거했다. 제안자가 보지 못한 검증 장면 32개에서 시작 버전이 23번, 최종 선택한 버전이 29번 성공했다. 저자들은 평가 전에 이 버전을 고정했다. Table 1의 83.6%에는 이 개발 과정에서 얻은 경험이 들어 있다. [§3.6](https://arxiv.org/pdf/2612.43061v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.43061v1#page=13)

**RUA-RSI-Continuous**는 장면을 25–40개씩 묶어 순서대로 경험을 넘긴다. 다음 agent는 공통 harness와 skill, 실행 가능한 계획, 새 측정값을 받아 가상 장면을 만드는 코드를 받는다. 모듈을 불러오지 못하거나 계획을 실행할 수 없거나 harness가 너무 길면 이전 버전을 넘긴다. 540개 장면에서 Meta로 시작한 경우 장면마다 따로 연습하면 success rate가 83.9%, 앞의 경험을 이어받으면 86.7%였다. 이 부분집합에서 빈 상태와 Meta로 시작한 두 조건을 평균하면 과제당 비용은 1.69달러에서 1.38달러로 줄었다. 두 번째 과제부터 도구 호출 수를 따로 비교했다. 실행 가능한 계획과 장면 생성 코드까지 넘기면 과제당 평균 28.5회, 공통 harness와 skill, 교훈을 텍스트로만 넘기면 38.5회였다. [Table 4](https://arxiv.org/pdf/2612.43061v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.43061v1#page=13) · [Table A3](https://arxiv.org/pdf/2612.43061v1#page=14)

### 다른 로봇에서도 같은 절차가 통했나

| 환경과 방법별 표본 | Online | RUA-RSI | 성공 기준 |
| --- | ---: | ---: | --- |
| RoboDojo simulation · ARX X5 두 팔, 머리·손목 카메라 · 42개 과제 × 10개 배치 | 111/420 | 147/420 | 실제 평가 환경인 Isaac Sim에서 완료한 episode 수. RUA-RSI는 MuJoCo에서 연습했다. [Table A6](https://arxiv.org/pdf/2612.43061v1#page=15) |
| RoboCasa365 simulation · 이동형 Panda, RGB-D 네 시점 · 주방 50곳 | 15/50 | 17/50 | 1,000 control step 안에 과제 완료. 주방용 Meta Harness는 21/50이었다. [Table 5](https://arxiv.org/pdf/2612.43061v1#page=7) |
| 실물 FR3 · 고정 측면과 손목 RGB · 과제당 5회 | 정렬 3/5, 분류 2/5 | 정렬 5/5, 분류 5/5 | 실험자 판정. Direct는 두 과제 각각 0/5였다. [Table 6](https://arxiv.org/pdf/2612.43061v1#page=8) |

실물 FR3에서는 세 방법 모두 Opus 5.5로 한 라운드에 한 번씩 시도했다. 중도에 그만둔 경우도 실패로 셌다. 정렬 과제에서는 매번 같은 위치에 놓인 큐브 다섯 개를 정해진 순서로 바꿔야 한다. 매 동작에서 큐브를 놓을 수 있는 곳은 비어 있는 한 칸뿐이다. 색상 분류 과제는 매번 새로 흩어 놓은 큐브로 시작했다. 분류 실험 다섯 번의 평균 실행 시간은 사전 준비를 제외하면 Online 8.7분, RUA-RSI 8.3분이었다. [Table A7](https://arxiv.org/pdf/2612.43061v1#page=16)

부록의 추가 다섯 과제에서는 모든 방법에 측면 카메라 pose 측정값을 제공했다. 이 조건에서 25번 중 RUA-RSI는 24번, Online은 13번, Direct는 한 번 성공했다. RUA-RSI의 식기 정리 실험 중 한 번은 Astra가 실행했다. 다른 과제에서는 연습이 동작 자체를 바꿨다. 가상 장면에서 스펀지 주사위를 밀면 미끄러지기만 했고 윗면을 누르자 굴러갔다. 실물에서 agent는 두 방향에서 접시 네 장을 확인한 뒤 윗면을 누르는 방법으로 주사위를 굴려 네 눈이 위로 오게 했다. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15) · [Table A7 및 Fig. A5](https://arxiv.org/pdf/2612.43061v1#page=16)

6축 팔 두 대와 RGB 카메라 세 대가 있는 실물 장비에서는 GPT-6 Astra가 로봇 속도를 절반으로 낮춘 상태로 여섯 과제 중 네 과제를 완료했다. 충전기를 꽂을 때는 먼저 멀티탭을 돌리고 왼쪽 손목 카메라로 플러그를 옆에서 보며 정렬했다. 머그잔을 걸 때는 실제 거치대가 가상 장면보다 높고 가벼워 밀려났다. 하노이 탑에서는 손가락이 옆 기둥을 건드려 바닥판이 움직였다. 두 baseline을 모두 시도한 과제는 장난감 포장뿐이고 그마저 두 baseline 모두 약 2분 30초 뒤에 관측이 끊겼다. 이 실험에서 방법 간 비교가 가능한 범위는 좁다. [§4.6](https://arxiv.org/pdf/2612.43061v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.43061v1#page=15) · [Fig. A3](https://arxiv.org/pdf/2612.43061v1#page=16)

## 추가 분석

필자라면 큐브를 집으러 내려가기 직전에 손목 카메라에서 목표를 확인하는 규칙을 가져오고, 이 규칙이 실제로 하강을 막은 횟수도 기록하겠다.

**한계(필자의 판단).** FR3 실험에는 가상 카메라 위치 변경, 다른 17개 장면에서의 후보 선발, 실행 중 반복 관측이 함께 들어 있어 다섯 번의 성공에서 각 요소가 기여한 몫을 분리할 수 없다. [Appendix I](https://arxiv.org/pdf/2612.43061v1#page=15)

**확인 제안.** 같은 simulation 배치에서 선택된 harness와 step budget을 고정하고, 손목 카메라로 작업대 전체를 확인한 직후 큐브 한 개를 옮긴 다음 하강 직전의 확인만 생략한 경우와 전체 절차를 비교한다. 빈 곳에서 손을 닫은 횟수와 추가 동작 수, 여섯 개를 모두 분류한 횟수를 함께 센다.

### 관련 논문

- [RehearseBot이 가상 환경에서 물체를 잡는 도중 진행 상황을 확인하고 장난감을 떨어뜨린 뒤 장면을 갱신하는 방법](/paper/p/2612.24939/)
- [SEEK가 이전 시도에서 동전을 들어 올린 관측을 근거로 grasp check를 수정하는 과정](/paper/p/2611.33915/)
- [GroundedRUA가 팔이 중간에 멈추면 저장해 둔 관절 상태로 목표에 닿을 수 있는지 확인하는 방법](/paper/p/2612.41331/)
