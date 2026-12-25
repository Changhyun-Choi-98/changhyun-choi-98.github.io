---
layout: paper-brief
nav_exclude: true
section: paper
title: "LitchiCore: A Task-Oriented Physics Engine for Real-to-Sim-to-Real Robot Learning"
description: "When does a simulator need new physics, not more calibration? LitchiCore policies passed 99 of 120 robot trials, but reuse cut build time by just 5.2%."
paper_id: "arxiv:2612.40699"
permalink: /paper/p/2612.40699/
comment_id: "paper-2612.40699"
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Jiankun Zhong", "Kexu Li", "Tianyu Xin", "Wanqi Zhong", "Jiakang Jin", "Fanghao Li", "Chuyang Ye", "Zhuoran Li", "Chenfeng Fu", "Haoxi Ran", "Haozhe Lou", "Jun-Hai Yong", "Bin Wang", "Yiming Li"]
affiliations: ["Litchi AI Team", "Tsinghua University"]
venue: "Technical report · arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.40699v1"
aliases: ["LitchiCore", "LitchiSim", "LitchiMimic", "LitchiHarness"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40699v1
  - label: Project
    url: https://litchibot.com/world
  - label: Repository
    url: https://github.com/Litchi-AI/LitchiCore
summary: "LitchiCore adds a physics solver to a robot simulator only when refitting parameters cannot reproduce a recording, then tests a frozen policy on hardware. Policies passed 99 of 120 held-out trials on six tasks, and across 75 tasks the share needing a new solver fell from 68% to 24%."
summary_ko: "LitchiCore는 파라미터를 다시 맞춰도 기록을 재현하지 못할 때만 시뮬레이터에 새 solver를 넣고, 학습한 policy를 고정해 실물에서 시험한다. 여섯 과제의 실물 시험 120회 중 99회 성공했고, 과제 75개를 쌓는 동안 새 solver가 필요한 과제의 비율은 68%에서 24%로 줄었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.dexterous-manipulation, topic.agentic-robotics, topic.tactile-sensing, contribution.simulator, contribution.system, artifact.toolkit, artifact.evaluation-protocol, agent.code-generation]
featured_tags: [contribution.simulator, transfer.real-to-sim, transfer.sim-to-real, dataquality.calibration, metric.real-robot-success-rate]
conditions:
  - label: "Task inputs · human demonstrations on third-person and egocentric video with tactile, force and pressure recordings"
    source: "§3.1, p. 4"
    tags: [datasource.real-world-data, datasource.human-demonstrations, datasource.human-video, transfer.real-to-sim]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.egocentric, origin.measured, stage.data-collection]
      - [modality.touch, origin.measured, stage.data-collection]
      - [modality.force-torque, origin.measured, stage.data-collection]
  - label: "LitchiSim calibration and level 1 · replay recorded commands on Warp and Newton, fit scene and sensor parameters, check on held-out recordings"
    source: "§3.5 and Table 1, p. 4; §5.4 and Eqs. 6–7, pp. 6–7"
    tags: [methodrole.proposed-method, transfer.real-to-sim, evalenv.offline-replay, protocol.open-loop-prediction, exposure.held-out, dataquality.calibration, alignment.time-synchronized]
    sensors:
      - [modality.touch, origin.simulated]
      - [modality.force-torque, origin.measured, use.reference-measurement]
  - label: "LitchiSim case study · speed-dependent fingertip friction for in-hand lemon rotation in Newton’s MuJoCo-Warp solver"
    source: "§5.3.1 and Eq. 4, p. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, task.in-hand-rotation, scenario.in-hand, object.rigid-object]
  - label: "LitchiSim case study · two cohesive interfaces for banana peeling"
    source: "§5.3.2 and Eq. 5, p. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, object.deformable-object]
  - label: "LitchiMimic · PPO with a privileged critic in parallel randomized environments"
    source: "§5.5, p. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, learning.online-rl, learning.model-based-rl, action.joint-position]
    sensors:
      - [origin.privileged, use.critic-input, stage.training-only]
  - label: "Real robot · in-hand lemon rotation for about 30 s · RL policy · 30 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, learning.online-rl, eef.dexterous-hand, task.in-hand-rotation, scenario.in-hand, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Real robot · cucumber peeling · RL policy · 20 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, learning.online-rl, task.tool-use, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Real robot · medicine-box barcode scanning · code-based policy · 10 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, system.code-as-policy, eef.dexterous-hand, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Real robot · cherry tomato picking · code-based policy · 20 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, system.code-as-policy, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Real robot · ice cream scooping into a cup held by the other arm · code-based policy · 20 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, system.code-as-policy, armcount.bimanual, task.tool-use, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Real robot · three-stage lemon tea preparation · code-based policy · 20 held-out trials"
    source: "§6.1, Table 2 and Fig. 5, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, system.code-as-policy, eef.dexterous-hand, task.pouring, task.tool-use, scenario.multi-stage, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Solver reuse · 75 registered tasks in integration order at one fixed revision"
    source: "§6.2 and Fig. 6, p. 9; §5.3 and Fig. 4, pp. 6–7"
    tags: [methodrole.proposed-method, evalenv.simulation, evalcoverage.multi-task-evaluation]
  - label: "Extended coding agent · may inspect or call LitchiCore solvers · seven simulation-building tasks, three pairs each"
    source: "§6.3 and Table 3, pp. 9–10"
    tags: [methodrole.proposed-method, evalenv.simulation, agent.code-generation, probe.matched-baseline, statistics.paired-trials]
  - label: "Baseline coding agent · implements missing physics itself · same specification and base library"
    source: "§6.3 and Table 3, pp. 9–10"
    tags: [methodrole.baseline, evalenv.simulation, agent.code-generation, probe.matched-baseline, statistics.paired-trials]
figures:
  - image: /paper/p/2612.40699/images/litchicore-workflow.png
    alt:
      en: "LitchiCore workflow from real recordings through solver composition, parameter fitting and policy training to a hardware test, with panels on solver reuse and differentiable system identification."
      ko: "실물 기록에서 solver 조합, 파라미터 맞춤, policy 학습을 거쳐 실물 시험으로 가는 LitchiCore의 작업 흐름과 solver 재사용(A), 미분 가능한 system identification(B) 패널."
    caption:
      en: "Follow the left rail from recordings to the hardware test. In panel A a tube-resistance solver passes inflow Q to an implicit MPM solver. In panel B the residual between measured and predicted readings flows back to the solvers and sensor models."
      ko: "왼쪽 세로줄을 기록에서 실물 시험까지 따라가 보자. A에서는 관 저항 solver가 유입량 Q를 implicit MPM solver에 넘긴다. B에서는 측정값과 예측값의 잔차가 solver와 센서 모델로 되돌아간다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40699v1#page=2
  - image: /paper/p/2612.40699/images/litchicore-trusted-range.png
    alt:
      en: "Top: two models agree on five recorded pulls and diverge at higher pulling speed. Bottom: nested regions for recorded trials, the replay-validated range and hardware trials."
      ko: "위: 두 모델이 기록된 다섯 번의 당기기에서는 일치하고 더 빠른 속도에서 갈라지는 그래프. 아래: 기록된 시도, replay로 신뢰하는 범위, 실물 시도를 나타낸 겹친 영역."
    caption:
      en: "In (a) the black and red curves coincide inside the gray demonstrated range, so only the open circle at a higher speed can tell them apart. In (b) each cross is a hardware mismatch that returns as new data."
      ko: "(a)에서 검은 선과 빨간 점선은 회색으로 칠한 시연 범위 안에서 겹친다. 더 빠른 속도에 찍힌 빈 원이 있어야 둘을 가를 수 있다. (b)의 × 표시는 실물에서 드러난 불일치이고 새 데이터로 되돌아간다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40699v1#page=3
  - image: /paper/p/2612.40699/images/litchicore-hardware-sim.png
    alt:
      en: "Photo strips of six tasks, each with a real-robot row above a simulation row: lemon rotation, cucumber peeling, box scanning, tomato picking, ice cream scooping and lemon tea preparation."
      ko: "여섯 과제를 실물 로봇 행과 시뮬레이션 행으로 나란히 보여 주는 사진. 레몬 돌리기, 오이 껍질 벗기기, 상자 스캔, 토마토 따기, 아이스크림 뜨기, 레몬차 만들기."
    caption:
      en: "Compare each REAL row with the SIM row below it. Frames are matched by action phase and not by time. For tomato picking and lemon tea the simulated robot poses were retargeted for display."
      ko: "각 과제의 REAL 행을 바로 아래 SIM 행과 비교한다. 장면은 시간이 아닌 동작 단계를 기준으로 맞췄다. 토마토 따기와 레몬차의 시뮬레이션 로봇 자세는 시각화를 위해 retarget한 것이다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40699v1#page=8
  - image: /paper/p/2612.40699/images/litchicore-solver-reuse.png
    alt:
      en: "Share of tasks adding a solver in three blocks of 25 (68%, 32%, 24%), a cumulative curve reaching 31, and a strip of 75 colored cells."
      ko: "과제 25개씩 세 구간에서 solver를 추가한 과제의 비율(68%, 32%, 24%), 31에 이르는 누적 곡선, 과제 75개를 나타내는 색칠된 칸."
    caption:
      en: "Read the bottom strip together with the curve. Red cells add a solver, teal cells reuse earlier ones and gray cells use no LitchiCore solver. The shaded 44 mixes the last two groups."
      ko: "곡선과 함께 맨 아래 띠를 읽어야 한다. 빨간 칸은 solver를 추가한 과제, 청록 칸은 이전 solver를 재사용한 과제, 회색 칸은 LitchiCore solver를 쓰지 않은 과제다. 음영으로 표시한 44개에는 뒤의 두 집단이 섞여 있다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.40699v1#page=9
---

## At a Glance

- **Problem.** A simulator can reproduce every recorded demonstration and still mislead a policy. Refitting parameters cannot supply a mechanism the model lacks, such as pressure left inside a dispenser after the lever is released.
- **Contribution.** LitchiCore is a library of physics solvers and a development harness, built on Warp and compatible with Newton. One task contract fixes what the policy reads and sends in simulation and on hardware.
- **Novelty.** Three questions are asked in order: does calibration suffice, is a state or law missing, and does the library already provide it? A new solver must reproduce held-out recordings before another task may reuse it.
- **Evidence.** Frozen policies succeeded in 99 of 120 held-out hardware trials on six tasks. Across 75 tasks the share adding a solver fell from 68% to 24%, and library access cut agent build time by 5.2% on seven tasks.
- **Limitation.** The paper has no trial of a policy trained without the added physics and prints no simulated success rates. The time saving comes from two of the seven tasks, and tasks outside the six hardware tasks passed replay checks only.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Two lever histories that look the same

The running example in the paper is an ice-cream dispenser. A robot holds a lever down and must let go at the moment that leaves the cup at a target portion. Ice cream keeps leaving the nozzle after the release, so the robot has to anticipate that extra amount. The trouble is that two lever histories can reach the same fill level and the same lever position while leaving different pressure in the chamber. The same release command then gives the right portion in one case and an overfilled cup in the other. Nothing the robot observes directly separates the two cases, so the simulator has to carry the chamber pressure as state. [§5](https://arxiv.org/pdf/2612.40699v1#page=5)

The inputs for a task are a task description, human demonstrations recorded on third-person and egocentric video, and sensor recordings such as tactile, force and pressure signals. Before any physics is chosen, LitchiCore writes down a **task contract**. It lists the admissible initial conditions, the sensor channels, the commands and their limits, the reward, and the criteria for success, failure and termination. At each control step a map Φ combines the readings so far with the past commands into the policy input. The policy samples an action, and a map G turns it into a command that respects the limits. Simulation and hardware share the channel order, timing conventions, preprocessing and G. A sensor may also serve calibration alone without becoming a policy input. That distinction matters for the dispenser. When no pressure sensor is available, the dispensing policy described later must estimate the after-flow from the visible stream and its previous commands. [§3.1](https://arxiv.org/pdf/2612.40699v1#page=4) · [§5.1, Eq. 3](https://arxiv.org/pdf/2612.40699v1#page=5) · [§5.5](https://arxiv.org/pdf/2612.40699v1#page=7)

### Three questions before a solver is written

Calibration changes parameters inside a model. It cannot create a dependence that the model does not represent. For each interaction a task relies on, the authors therefore ask three questions in order. [§5.2](https://arxiv.org/pdf/2612.40699v1#page=5)

| Question | What it looks like at the dispenser | Consequence |
| --- | --- | --- |
| 1. Does calibration suffice? | The model overestimates the flow rate. Refitting the flow resistance brings the replay error below the task tolerance ε<sub>task</sub>. | No new physics is needed. |
| 2. Is a state or law missing? | The discharge after release depends on the history of lever motions, even at equal fill level and lever position. A model driven by those two quantities returns one answer for both histories under any parameter setting. | Add effective chamber air pressure as a state variable. Test the choice by varying the interval between presses and comparing predicted with measured discharge. |
| 3. Does the library already provide it? | Chamber dynamics are separated from lever and outlet geometry. | One pressure law serves several devices, with chamber volume and flow resistance calibrated per device. Only absent mechanisms are implemented anew. |

The second row carries the argument. A residual that keeps its structure after fitting is treated as evidence that the model is missing something. The added state then arrives with a test that could fail. If the predicted discharge did not follow the measured one as the press interval changed, chamber pressure would be the wrong state to add. The paper describes this test without printing its outcome. It gives no discharge error, no value of ε<sub>task</sub> and no count of recordings for the device. [§5.2](https://arxiv.org/pdf/2612.40699v1#page=5) · [Eq. 2](https://arxiv.org/pdf/2612.40699v1#page=4)

### Composing solvers, then fitting scene and sensor apart

A demonstration is first split into interactions. For each one the team identifies the motion the operator applies, the bodies that transmit the load and the physical response that guides the next action. With the help of coding agents, they then select solvers from Newton and couple them to existing LitchiSim components through the physical quantities they share. Figure 2 shows the pattern for glue dispensing. A tube-resistance solver computes the flow and passes an inflow Q to an implicit material point method (MPM) solver, which deforms the bead. The figure points the first solver on to pipetting and soap refill and the second to water pouring and snow shoveling. The assembled model is checked by replaying the demonstrated motion and comparing predicted responses with physical observations. Figure 4 lists a soft-serve task among the three that use a Bingham tube-flow solver, but the paper does not say which solvers implement the running example. [§5.3](https://arxiv.org/pdf/2612.40699v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.40699v1#page=2) · [Fig. 4](https://arxiv.org/pdf/2612.40699v1#page=7)

Calibration treats the scene and each sensor as separate models. The coupled solvers S take the trial conditions χ (initial conditions, commands and acquisition settings) and the scene parameters, and return one shared trajectory of physical quantities z. A sensor model H<sub>m</sub> turns z into the predicted readings of one modality. For the dispenser, z already contains the chamber pressure, so adding a pressure transducer only requires a model of the sensor response. A thermal camera in a soldering task would instead need a surface temperature field. If the solvers do not compute one, a heat-transfer model has to be added first. [§5.4, Eq. 6](https://arxiv.org/pdf/2612.40699v1#page=6)

The fit is a bounded, weighted least-squares problem. Recorded commands are replayed from matched initial conditions, and predicted and measured signals are compared in common units on one shared time axis. Traces are not shifted one by one, because that could hide an error in when a tactile cue arrives relative to the visible onset of slip. Directly measured parameters stay fixed. The rest are fitted block by block, with gradient steps where a differentiable path from parameter to reading has been verified and bounded search elsewhere. Parameters that the recordings do not constrain keep their prior values, and the source of each prior is recorded. [§5.4, Eq. 7](https://arxiv.org/pdf/2612.40699v1#page=7)

The lemon shows why the split matters. During in-hand rotation, a tactile gain set too low can mask a normal force set too high. The simulated tactile trace then matches the recording, yet the simulated grasp sustains a tangential load at which the real lemon slips. An independent force measurement during a fingertip press removes the ambiguity, because it fixes the gain under a known load. Friction needs a different probe. The authors extended the MuJoCo-Warp solver in Newton so that the friction coefficient at each fingertip contact falls from a static value μ<sub>s</sub> toward a dynamic value μ<sub>d</sub> as the slip speed s grows: μ(s) = μ<sub>d</sub> + (μ<sub>s</sub> − μ<sub>d</sub>) exp[−(s/v<sub>0</sub>)²]. At zero slip, every choice of μ<sub>d</sub> and v<sub>0</sub> gives the same μ<sub>s</sub>. Recordings of a lemon held still cannot identify the two, so the authors propose varying the slip speed at a fixed normal load and comparing tangential forces. The paper reports no fitted values from these measurements. [§5.3.1, Eq. 4](https://arxiv.org/pdf/2612.40699v1#page=6) · [§5.4](https://arxiv.org/pdf/2612.40699v1#page=7)

Banana peeling changes how the material is connected, not how contact forces develop. The peel is a deformable shell whose adjacent triangles are joined by cohesive constraints. A second cohesive interface bonds the shell to a compliant foundation that stands for the flesh. Each interface follows a bilinear traction–separation law. Resistance starts to soften once the opening passes δ<sub>0</sub> = σ<sub>p</sub>/K and is gone at δ<sub>f</sub> = 2G<sub>c</sub>/σ<sub>p</sub>, where K is the stiffness, σ<sub>p</sub> the peak traction and G<sub>c</sub> the fracture energy per unit area. The model keeps the largest opening reached so far, so closing a crack does not repair the bond. With two interfaces, a strip can leave the flesh while staying attached to the surrounding peel. That separates a peel front that keeps advancing from a strip that tears off and forces the robot to grasp a new edge. [§5.3.2, Eq. 5](https://arxiv.org/pdf/2612.40699v1#page=6)

### Two levels of validation and a frozen policy

{% assign trusted = page.figures[1] %}
{% include paper-figure.html figure=trusted lang="en" %}

Matching the recordings is not the finish line. In Fig. 3a two models reproduce every demonstrated lychee pull. One predicts that pulling faster always helps. The other predicts that the rind tears first. A policy optimized in the first model would learn fast pulls that tear the rind on the robot and force a regrasp. The authors therefore validate at two levels. [§3.3–3.5, Table 1](https://arxiv.org/pdf/2612.40699v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.40699v1#page=3)

| Level | What is compared | What it establishes | Coverage in this paper |
| --- | --- | --- | --- |
| 1. Replay consistency | Recorded commands are replayed from matched initial conditions. Simulated responses are compared with held-out recordings and with the demonstrations. | The mechanism is right in kind. For example, the rind tears where and when it should. | Every solver, before any other task may reuse it |
| 2. Hardware transfer | A policy trained in simulation is frozen and run on the robot under the same contract. Its actions generally lie outside the recorded set. | Forces, slip onset and timing are right in amount where the policy needs them. | 6 tasks, 120 held-out trials |

Policies come in two forms. Learned policies are trained with proximal policy optimization (PPO) and generalized advantage estimation in parallel environments with randomized initial conditions and physical parameters. The actor selects joint targets from the observation history, while the critic may read the full simulator state and the environment parameters during training. For dexterous motion tracking the team also fits a differentiable dynamics model to simulated transitions and optimizes the policy through short differentiable rollouts. Code-based policies write the decisions and stage transitions out explicitly. For dispensing, the rule releases the lever when the estimated mass in the cup plus the predicted residual discharge reaches the target mass. [§5.5](https://arxiv.org/pdf/2612.40699v1#page=7)

When a hardware trial fails, LitchiHarness holds the simulation configuration, sensor settings, policy version and execution history of that trial. Replaying the failure in simulation points to the component to revise. [§5.5, Attributing failures](https://arxiv.org/pdf/2612.40699v1#page=7) · [continued on p. 8](https://arxiv.org/pdf/2612.40699v1#page=8)

| What the replay of a failed dispensing trial shows | What the authors would revise |
| --- | --- |
| The predicted discharge is wrong. | The flow model |
| The discharge is accurate, but visual feedback arrives late. | Sensor timing |
| The cup overfills consistently in simulation and on hardware. | The release rule, not the physical model |

The mismatch becomes a new recording, the model is refined and the policy is retrained in the revised simulator. For the dispenser this loop is described and not measured. The hardware results below come from six tasks, and only lemon tea preparation includes a dispensing stage.

## Operating Conditions

### What ran on hardware

All hardware numbers come from six tasks the authors defined themselves. Before training, coding agents guided by human demonstrations selected interactions for calibration, replayed the recorded commands and backpropagated the trace error to update only the parameters those measurements constrain. Each fit was checked on independent recordings. Each policy was then frozen and run in simulation and on the robot under matched initial conditions, observation timing, action limits and success criteria. No reported hardware trial was used for calibration or policy selection, and success means completing the whole task. [§6.1](https://arxiv.org/pdf/2612.40699v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.40699v1#page=8) · [Protocol](https://arxiv.org/pdf/2612.40699v1#page=9)

| Environment | Task and success criterion | Policy | Successes / trials |
| --- | --- | --- | ---: |
| Real robot | In-hand lemon rotation for about 30 s without external support | RL | 30/30 (100%) |
| Real robot | Cucumber peeling: remove a strip of the prescribed size | RL | 19/20 (95%) |
| Real robot | Box scanning: hold a medicine box upright until an overhead scanner reads its barcode | Code-based | 8/10 (80%) |
| Real robot | Tomato picking: detach one cherry tomato from its cluster | Code-based | 14/20 (70%) |
| Real robot | Ice cream scooping: transfer a scoop from the tray into a cup held by the other arm | Code-based | 19/20 (95%) |
| Real robot | Lemon tea: muddle lemon in a glass, add tea from a dispenser, pour into a serving cup | Code-based | 9/20 (45%) |
| Real robot | All six tasks, each trial weighted equally | Both | 99/120 (82.5%) |

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

The two RL policies succeeded in 49 of 50 trials (98%) and the four code-based policies in 50 of 70 (71.4%). The authors say this is not a like-for-like comparison, because code-based policies were used for the longer, multi-stage tasks. Of the 21 failures, 20 occurred with code-based policies and 11 in lemon tea alone, the longest task with three sequential stages. Lemon tea is also the only hardware task with a dispensing stage. Its failures are not split by stage, so the table cannot say how a release rule like the one traced above fared on the robot. [Results](https://arxiv.org/pdf/2612.40699v1#page=9)

Three things are absent from this evidence. First, the frozen policies also ran in simulation, yet no simulated success rate is printed beside the hardware one. Second, there is no baseline. The paper reports no policy trained in a simulator without the solvers LitchiCore added, such as the speed-dependent friction law for the lemon, and none trained with parameter randomization alone. Third, the paper names no robot, hand or sensor model and does not list the channels each policy read. Figure 5 shows multi-fingered hands in the lemon, box and lemon-tea frames. The authors give two reasons for the transfer. Feedback rules need the simulator to be right in kind, while measured feedback corrects errors in amount at run time. Depth, contact force, tactile and proprioceptive signals have a small domain gap. Both are interpretations, since the paper reports no experiment that removes a rule or a modality. [§6.1](https://arxiv.org/pdf/2612.40699v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.40699v1#page=8)

Three of the six rows repeat counts from [the Litchi white paper, where human review gates each solver](/paper/p/2612.38163/). Lemon rotation, cucumber peeling and box scanning add up to 57 of 60. The three tasks new to this report, all code-based, add up to 42 of 60 (my calculation). The pooled rate is 82.5% here against 95% for the first three because the added tasks succeeded less often, so the two figures should not be read as a trend over time.

### What the reuse staircase counts

The authors order the 75 registered tasks by integration date and break ties by catalog order. At one fixed revision they inspect the default configuration of each task. A task introduces a solver if it uses at least one LitchiCore solver absent from all earlier tasks. Native engine features are not counted as LitchiCore solvers. [§6.2](https://arxiv.org/pdf/2612.40699v1#page=9) · [§5.3](https://arxiv.org/pdf/2612.40699v1#page=6)

| Tasks in integration order | Add a solver | Reuse earlier solvers only | Use no LitchiCore solver |
| --- | ---: | ---: | ---: |
| 1–25 | 17 (68%) | 0 | 8 |
| 26–50 | 8 (32%) | 8 | 9 |
| 51–75 | 6 (24%) | 12 | 7 |
| All 75 | 31 | 20 | 24 |

The first column and the bottom row are the numbers the authors report. The block-by-block split of the other two columns is my count of the colored cells under Fig. 6.

{% assign reuse = page.figures[3] %}
{% include paper-figure.html figure=reuse lang="en" %}

The headline needs one qualifier. The 44 tasks that needed no new solver contain two groups: 20 that reused earlier LitchiCore solvers and 24 that used no LitchiCore solver by default. The second group is not evidence of reuse, and it stays near a third of every block (8, 9 and 7). The fall from 68% to 24% is mirrored by reuse-only tasks rising from 0 to 8 to 12. Seven of the 31 solver-introducing tasks also reused an earlier solver, so 27 of 75 tasks reuse library code (my calculation). This supports the authors’ reading that mechanisms overlap more as tasks accumulate. It does not hold the task mix fixed. The team chose the tasks and their order, and a task that adds several solvers is counted once. [§6.2, Fig. 6](https://arxiv.org/pdf/2612.40699v1#page=9)

Reuse is concentrated in a few solvers. Eight appear in at least three tasks and together cover 31 distinct tasks. That 31 is a separate count from the 31 tasks that introduced a solver. Bilinear cohesive damage, Hagen–Poiseuille tube resistance and static beam response lead with six tasks each. The same beam model predicts bristle compliance in a brush for sweeping beads, a toothbrush and a paintbrush. [§5.3](https://arxiv.org/pdf/2612.40699v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.40699v1#page=7)

### Does library access shorten the build?

Q3 is the one controlled comparison in the paper. On each of seven tasks the authors ran three pairs of independent coding agents. Both agents in a pair received the same specification, an empty demo directory and the same base simulation library. The Baseline agent implemented any missing physics itself. The Extended agent could also inspect or call the custom solvers in LitchiCore. The clock ran from receipt of the specification to the end of a visual review of the rendered demo, which included physics checks on the default configuration and two hidden configurations. [§6.3](https://arxiv.org/pdf/2612.40699v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.40699v1#page=10)

| Simulation-building task, three pairs each | Baseline (s) | Extended (s) | Reduction |
| --- | ---: | ---: | ---: |
| Metered liquid dispensing | 307.11 | 315.56 | −2.8% |
| Camera-slider braking | 350.60 | 331.28 | 5.5% |
| Book-block pressing | 329.66 | 333.84 | −1.3% |
| Reservoir equalization | 511.28 | 447.08 | 12.6% |
| Air-spring table loading | 303.06 | 297.79 | 1.7% |
| Screw-driven scissor lift | 360.23 | 276.27 | 23.3% |
| Hydraulic pulse damping | 274.91 | 308.61 | −12.3% |
| All seven tasks, 21 pairs | 348.12 | 330.06 | 5.2% |

The mean saving is 18.06 s. The Extended agent finished first in 13 of 21 pairs and had the lower mean on four of seven tasks. Two tasks supply the saving: 83.96 s on the screw-driven scissor lift and 64.20 s on reservoir equalization. On the other five tasks library access added 4.35 s on average, and on hydraulic pulse damping it added 33.70 s (my calculation). Unlike the staircase, this comparison fixes the specification and the base library. Its weakness is size. Each task has three pairs, no spread is reported, and the paper does not say how often the Extended agent actually called a library solver. In my reading, a 5.2% mean difference under those conditions shows that access did not slow the agents down on average. It is too early to call it a dependable saving. The authors draw a similarly bounded conclusion. The value of a solver depends on how often its interaction recurs and on how much work it saves each time, integration and validation included. [§6.3](https://arxiv.org/pdf/2612.40699v1#page=9)

## Further Analysis

The idea worth carrying over is the order of the three questions. Fit first, add state only when a structured residual survives the fit, and give every added state a measurement that could contradict it. The press-interval test for the dispenser and the sliding-speed test for the lemon are both measurements of that kind. The rule against shifting sensor traces independently is a small detail with the same purpose, since slip timing is often what the policy has to act on.

**Limitation (authors).** LitchiCore is presented as a foundation and not a finished simulator. Hardware transfer covers six tasks, and the remaining tasks have passed replay consistency only. The fiber-direction dependence of the peel model stays qualitative until it is calibrated against tissue measurements. [§1](https://arxiv.org/pdf/2612.40699v1#page=2) · [Scope](https://arxiv.org/pdf/2612.40699v1#page=9) · [§5.3.2](https://arxiv.org/pdf/2612.40699v1#page=6)

**Limitation (my reading).** The hardware table evaluates whole systems. The paper reports no policy trained without an added solver such as speed-dependent friction, and no simulated outcome is printed beside the real one, so a success cannot be credited to a particular solver. Failure attribution by replay is explained with the dispenser, but none of the 21 hardware failures is diagnosed in the paper. The authors say they will release LitchiCore as open source. On December 25, 2026, the README of the public repository listed LitchiSim, LitchiMimic and LitchiHarness as coming soon. [Table 2](https://arxiv.org/pdf/2612.40699v1#page=8) · [§5.5, Attributing failures](https://arxiv.org/pdf/2612.40699v1#page=8) · [Repository](https://github.com/Litchi-AI/LitchiCore)

**Proposed check.** Build two dispenser simulators from the same recordings, one driven by fill level and lever position and one with the chamber-pressure state, and tune the same release rule in each. Run both frozen rules on hardware at press intervals held out from calibration, and report the overfill in grams next to success. [AOE crossed its old and new programs with old and new rope models on the same three simulated starts](/paper/p/2612.28265/). The same two-by-two layout would separate a model change from a policy change here.

### Related Papers

- [Metamorphysics kept a tray fixed in all 4,096 simulated gear lifts, a missing mechanism that sampled perception noise could not reveal.](/paper/p/2612.29337/)
- [AP-SysID estimates table friction from object motion with no force signal and ends with a larger friction error than its fixed prior.](/paper/p/2612.07122/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이터가 기록한 시연을 모두 재현해도 policy 학습을 잘못 이끌 수 있다. 레버를 놓은 뒤 디스펜서 안에 남는 압력처럼 모델에 없는 현상은 파라미터를 다시 맞춰도 생기지 않는다.
- **기여.** LitchiCore는 Warp로 구현하고 Newton과 호환되는 물리 solver 라이브러리이자 개발 harness다. 과제마다 task contract 하나가 시뮬레이션과 실물에서 policy가 읽는 관측과 보내는 명령을 똑같이 정한다.
- **Novelty.** 세 가지를 순서대로 묻는다. Calibration으로 충분한가, 빠진 상태나 법칙이 있는가, 라이브러리에 이미 있는가. 새 solver는 따로 남겨 둔 기록을 재현해야 다른 과제가 재사용할 수 있다.
- **검증.** 고정한 policy가 여섯 과제의 실물 시험 120회 중 99회 성공했다. 과제 75개에서 solver를 새로 추가한 과제의 비율은 68%에서 24%로 줄었고, 라이브러리를 쓸 수 있을 때 agent의 구축 시간은 일곱 과제에서 5.2% 짧았다.
- **한계.** 추가한 물리 없이 학습한 policy의 시험 결과가 없고 시뮬레이션 success rate도 싣지 않았다. 시간 절감은 일곱 과제 중 두 과제에서 나왔고, 실물 시험을 한 여섯 과제 밖의 과제는 replay 검증만 통과했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 겉으로는 똑같은 두 번의 레버 조작

논문이 처음부터 끝까지 예로 드는 것은 아이스크림 디스펜서다. 로봇은 레버를 누르고 있다가 컵에 목표량이 담기도록 제때 손을 떼야 한다. 레버를 놓은 뒤에도 노즐에서 아이스크림이 조금 더 나오므로 그 양을 미리 계산에 넣어야 한다. 문제는 레버를 서로 다르게 조작해도 컵에 담긴 양과 레버 위치가 같아질 수 있고, 그때 챔버 안에 남은 압력은 서로 다를 수 있다는 점이다. 레버를 놓는 명령이 같아도 한 번은 양이 맞고 다른 한 번은 컵이 넘친다. 로봇이 직접 관측하는 값으로는 두 경우를 구별할 수 없으므로 시뮬레이터가 챔버 압력을 상태로 갖고 있어야 한다. [§5](https://arxiv.org/pdf/2612.40699v1#page=5)

과제 하나의 입력은 과제 설명, 3인칭과 1인칭 영상으로 기록한 사람의 시연, 그리고 촉각·힘·압력 같은 센서 기록이다. 물리 모델을 고르기 전에 LitchiCore는 먼저 **task contract**를 적는다. 허용하는 초기 조건, 센서 채널, 명령과 그 한계, reward, 성공·실패·종료 기준이 여기에 들어간다. 제어 step마다 함수 Φ가 지금까지의 센서값과 이전 명령을 묶어 policy 입력을 만든다. Policy가 action을 뽑으면 함수 G가 한계를 지키는 명령으로 바꾼다. 시뮬레이션과 실물은 채널 순서, 시간 규약, 전처리, G를 공유한다. 센서를 policy 입력에 넣지 않고 calibration에만 쓸 수도 있다. 디스펜서에서는 이 구분이 중요하다. 압력 센서가 없을 때 뒤에 나오는 디스펜서 policy는 눈에 보이는 아이스크림 줄기와 이전 명령으로 레버를 놓은 뒤의 배출량을 추정해야 한다. [§3.1](https://arxiv.org/pdf/2612.40699v1#page=4) · [§5.1, 식 3](https://arxiv.org/pdf/2612.40699v1#page=5) · [§5.5](https://arxiv.org/pdf/2612.40699v1#page=7)

### Solver를 쓰기 전에 묻는 세 가지

Calibration은 모델 안의 파라미터를 바꾼다. 모델이 표현하지 않는 의존 관계를 만들어 내지는 못한다. 그래서 저자들은 과제가 의존하는 상호작용마다 세 가지를 순서대로 묻는다. [§5.2](https://arxiv.org/pdf/2612.40699v1#page=5)

| 질문 | 디스펜서에서 나타나는 모습 | 다음 조치 |
| --- | --- | --- |
| 1. Calibration으로 충분한가 | 모델이 유량을 실제보다 크게 예측한다. 유동 저항을 다시 맞추면 replay 오차가 과제의 허용 오차 ε<sub>task</sub> 아래로 내려간다. | 새 물리는 필요 없다. |
| 2. 빠진 상태나 법칙이 있는가 | 컵에 담긴 양과 레버 위치가 같아도 레버를 놓은 뒤의 배출량은 그전의 조작 이력에 따라 달라진다. 두 값만으로 구동하는 모델은 파라미터를 어떻게 정해도 두 이력에 같은 답을 낸다. | 챔버의 유효 공기압을 상태 변수로 추가한다. 누르는 간격을 바꿔 가며 예측한 배출량과 측정한 배출량을 비교해 이 선택을 시험한다. |
| 3. 라이브러리에 이미 있는가 | 챔버의 동역학을 레버와 출구의 형상에서 분리한다. | 압력 법칙 하나를 여러 기기에 쓰고 챔버 부피와 유동 저항은 기기별로 calibration한다. 라이브러리에 없는 현상만 새로 구현한다. |

논증의 핵심은 둘째 행이다. 파라미터를 맞춘 뒤에도 일정한 형태로 남는 잔차는 모델에 무언가가 빠졌다는 증거로 본다. 그리고 새로 넣는 상태에는 틀릴 수 있는 시험이 함께 붙는다. 누르는 간격을 바꿨을 때 예측한 배출량이 측정값을 따라가지 않으면 챔버 압력은 잘못 고른 상태다. 논문은 이 시험을 설명할 뿐 결과는 싣지 않았다. 배출량 오차, ε<sub>task</sub>의 값, 이 기기에 쓴 기록의 수가 모두 나오지 않는다. [§5.2](https://arxiv.org/pdf/2612.40699v1#page=5) · [식 2](https://arxiv.org/pdf/2612.40699v1#page=4)

### Solver를 조합한 뒤 scene과 센서를 따로 맞춘다

시연은 먼저 여러 상호작용으로 나눈다. 상호작용마다 작업자가 가한 움직임, 그 하중을 전달하는 물체, 다음 행동을 이끄는 물리적 반응을 찾는다. 그다음 coding agent의 도움을 받아 Newton에서 solver를 고르고, 서로 주고받는 물리량을 매개로 기존 LitchiSim 구성요소와 연결한다. Fig. 2는 접착제 짜기에서 이 과정을 보여 준다. 관의 저항을 계산하는 solver가 유량을 구해 유입량 Q를 implicit material point method(MPM) solver에 넘기고, 이 solver가 짜낸 접착제 줄의 변형을 계산한다. 그림은 앞의 solver를 피펫 사용과 비누 리필 과제로, 뒤의 solver를 물 따르기와 눈 치우기 과제로 잇는다. 조합한 모델은 시연 동작을 replay해 예측한 반응을 실제 관측과 비교하는 방식으로 확인한다. Fig. 4에는 Bingham tube flow solver를 쓰는 세 과제 중 하나로 soft serve가 나오지만, 논문은 이 글에서 따라가는 디스펜서 예를 어떤 solver로 구현했는지 밝히지 않았다. [§5.3](https://arxiv.org/pdf/2612.40699v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.40699v1#page=2) · [Fig. 4](https://arxiv.org/pdf/2612.40699v1#page=7)

Calibration에서는 scene과 각 센서를 별개의 모델로 다룬다. 결합된 solver S는 시도 조건 χ(초기 조건, 명령, 측정 설정)와 scene 파라미터를 받아 물리량의 궤적 z 하나를 낸다. 센서 모델 H<sub>m</sub>은 z에서 한 modality의 예측 센서값을 만든다. 디스펜서의 z에는 챔버 압력이 이미 들어 있어서, 압력 센서를 추가할 때는 센서 응답만 모델링하면 된다. 반면 납땜 과제의 열화상 카메라에는 표면 온도장이 필요하다. Solver가 온도장을 계산하지 않는다면 열전달 모델부터 넣어야 한다. [§5.4, 식 6](https://arxiv.org/pdf/2612.40699v1#page=6)

맞추는 문제 자체는 범위 제약이 있는 가중 최소제곱이다. 기록한 명령을 같은 초기 조건에서 replay하고, 예측 신호와 측정 신호를 같은 단위로 바꿔 하나의 공통 시간축에서 비교한다. 신호를 하나씩 따로 밀어서 맞추지는 않는다. 그렇게 하면 눈에 보이는 미끄러짐의 시작에 비해 촉각 신호가 언제 도착하는지에 관한 오차가 가려질 수 있다. 직접 측정한 파라미터는 고정한다. 나머지는 묶음 단위로 맞추는데, 파라미터에서 센서값까지 미분 가능한 경로를 확인한 곳에서는 gradient를 쓰고 그 밖에서는 정해 둔 범위를 탐색한다. 기록으로 정할 수 없는 파라미터는 사전값을 유지하고 그 출처를 남긴다. [§5.4, 식 7](https://arxiv.org/pdf/2612.40699v1#page=7)

레몬 사례는 둘을 나눠야 하는 이유를 보여 준다. 손안에서 레몬을 돌릴 때 촉각 센서의 gain을 너무 낮게 잡으면 너무 크게 잡은 수직력이 가려진다. 시뮬레이션의 촉각 신호는 기록과 일치하는데, 시뮬레이션의 파지는 실제 레몬이라면 미끄러질 접선 하중을 버틴다. 손끝으로 누르는 동안 힘을 독립적으로 측정하면 알고 있는 하중에서 gain이 정해지므로 이 모호함이 풀린다. 마찰에는 다른 측정이 필요하다. 저자들은 Newton의 MuJoCo-Warp solver를 확장해, 각 손끝 접촉의 마찰 계수가 미끄러짐 속도 s가 커질수록 정지 마찰 값 μ<sub>s</sub>에서 운동 마찰 값 μ<sub>d</sub>로 내려가게 했다. 식은 μ(s) = μ<sub>d</sub> + (μ<sub>s</sub> − μ<sub>d</sub>) exp[−(s/v<sub>0</sub>)²]이다. 미끄러짐 속도가 0이면 μ<sub>d</sub>와 v<sub>0</sub>를 어떻게 골라도 μ<sub>s</sub>가 나온다. 레몬이 멈춰 있는 기록으로는 두 값을 정할 수 없으므로, 저자들은 수직 하중을 고정한 채 미끄러짐 속도를 바꿔 접선력을 비교하는 측정을 제안한다. 이 측정으로 맞춘 값은 논문에 나오지 않는다. [§5.3.1, 식 4](https://arxiv.org/pdf/2612.40699v1#page=6) · [§5.4](https://arxiv.org/pdf/2612.40699v1#page=7)

바나나 껍질 벗기기에서 달라지는 것은 접촉력이 아닌 재료의 연결 상태다. 껍질은 변형 가능한 shell이고 이웃한 삼각형 사이를 cohesive 제약이 잇는다. 둘째 cohesive 계면은 shell을 과육 역할을 하는 무른 바탕층에 붙인다. 각 계면은 bilinear traction–separation 법칙을 따른다. 벌어진 정도가 δ<sub>0</sub> = σ<sub>p</sub>/K를 넘으면 저항이 약해지기 시작하고 δ<sub>f</sub> = 2G<sub>c</sub>/σ<sub>p</sub>에서 완전히 사라진다. K는 강성, σ<sub>p</sub>는 최대 traction, G<sub>c</sub>는 단위 면적당 파괴 에너지다. 모델은 지금까지 가장 크게 벌어졌던 값을 기억하므로 틈이 다시 닫혀도 결합은 회복되지 않는다. 계면이 둘이어서 껍질 조각이 과육에서 떨어지면서도 주변 껍질에는 붙어 있을 수 있다. 껍질이 계속 벗겨지는 경우와 조각이 뜯겨 나가 로봇이 새 가장자리를 다시 잡아야 하는 경우가 여기서 갈린다. [§5.3.2, 식 5](https://arxiv.org/pdf/2612.40699v1#page=6)

### 두 단계의 검증과 고정한 policy

{% assign trusted = page.figures[1] %}
{% include paper-figure.html figure=trusted lang="ko" %}

기록과 일치한다고 끝이 아니다. Fig. 3a에서 두 모델은 시연한 리치 껍질 당기기를 모두 재현한다. 한 모델은 빨리 당길수록 좋다고 예측한다. 다른 모델은 껍질이 먼저 찢어진다고 예측한다. 첫째 모델에서 최적화한 policy는 빠르게 당기는 동작을 배우고, 실물에서는 껍질이 찢어져 다시 잡아야 한다. 그래서 저자들은 두 단계로 검증한다. [§3.3–3.5, Table 1](https://arxiv.org/pdf/2612.40699v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.40699v1#page=3)

| 단계 | 비교하는 것 | 확인하는 것 | 이 논문의 적용 범위 |
| --- | --- | --- | --- |
| 1. Replay consistency | 기록한 명령을 같은 초기 조건에서 replay한다. 시뮬레이션의 반응을 따로 남겨 둔 기록, 그리고 시연과 비교한다. | 현상의 종류가 맞는다. 예를 들어 껍질이 찢어져야 할 곳에서 제때 찢어진다. | 모든 solver. 통과해야 다른 과제가 재사용할 수 있다. |
| 2. Hardware transfer | 시뮬레이션에서 학습한 policy를 고정해 같은 contract로 로봇에서 실행한다. Policy의 action은 대체로 기록된 범위 밖에 있다. | Policy가 필요로 하는 곳에서 힘, 미끄러짐이 시작되는 시점, 타이밍의 크기가 맞는다. | 6개 과제, 따로 남겨 둔 시도 120회 |

Policy는 두 가지 형태다. 학습 policy는 초기 조건과 물리 파라미터를 무작위로 바꾼 병렬 환경에서 proximal policy optimization(PPO)과 generalized advantage estimation으로 학습한다. Actor는 관측 이력에서 관절 목표값을 고르고, critic은 학습하는 동안 시뮬레이터의 전체 상태와 환경 파라미터를 볼 수 있다. Dexterous motion tracking에서는 시뮬레이션 전이에 미분 가능한 dynamics 모델을 맞추고 짧은 미분 가능 rollout으로 policy를 최적화하는 과정을 더한다. Code-based policy는 판단과 단계 전환을 코드로 직접 적는다. 디스펜서의 규칙은 컵에 담긴 질량의 추정치와 예측한 잔여 배출량의 합이 목표 질량에 이르면 레버를 놓는 것이다. [§5.5](https://arxiv.org/pdf/2612.40699v1#page=7)

실물 시도가 실패하면 LitchiHarness에는 그 시도의 시뮬레이션 설정, 센서 설정, policy 버전, 실행 이력이 남아 있다. 실패한 시도를 시뮬레이션에서 replay하면 고칠 구성요소가 드러난다. [§5.5, Attributing failures](https://arxiv.org/pdf/2612.40699v1#page=7) · [8쪽에 이어짐](https://arxiv.org/pdf/2612.40699v1#page=8)

| 실패한 디스펜서 시도를 replay했을 때 | 저자들이 고칠 대상 |
| --- | --- |
| 예측한 배출량이 틀렸다. | 유동 모델 |
| 배출량은 맞는데 시각 피드백이 늦게 도착했다. | 센서 타이밍 |
| 시뮬레이션과 실물 모두에서 컵이 일관되게 넘친다. | 물리 모델이 아닌 놓는 규칙 |

불일치는 새 기록이 되고, 모델을 고친 뒤 수정한 시뮬레이터에서 policy를 다시 학습한다. 디스펜서에서 이 순환은 설명으로만 제시되고 측정값은 없다. 아래의 실물 결과는 여섯 과제에서 나왔고, 그중 디스펜서를 쓰는 단계가 있는 과제는 레몬차 만들기 하나다.

## 실행 조건과 결과

### 실물에서 실행한 것

실물 수치는 모두 저자들이 직접 정한 여섯 과제에서 나왔다. 학습 전에 coding agent가 사람의 시연을 참고해 calibration할 상호작용을 고르고, 기록한 명령을 replay한 뒤 신호 오차를 역전파해 그 측정으로 정할 수 있는 파라미터만 갱신했다. 맞춘 결과는 독립된 기록으로 다시 확인했다. 그다음 policy를 고정하고 초기 조건, 관측 타이밍, action 한계, 성공 기준을 맞춰 시뮬레이션과 로봇에서 실행했다. 보고한 실물 시도는 calibration이나 policy 선택에 쓰지 않았고, 과제 전체를 끝내야 성공이다. [§6.1](https://arxiv.org/pdf/2612.40699v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.40699v1#page=8) · [평가 방식](https://arxiv.org/pdf/2612.40699v1#page=9)

| 환경 | 과제와 성공 기준 | Policy | 성공 / 시도 |
| --- | --- | --- | ---: |
| 실물 로봇 | 손안에서 레몬 돌리기: 외부 지지 없이 약 30초 | RL | 30/30 (100%) |
| 실물 로봇 | 오이 껍질 벗기기: 정해진 크기의 껍질 띠 제거 | RL | 19/20 (95%) |
| 실물 로봇 | 상자 스캔: 위쪽 스캐너가 바코드를 읽을 때까지 약 상자를 똑바로 들고 있기 | Code-based | 8/10 (80%) |
| 실물 로봇 | 토마토 따기: 송이에서 방울토마토 한 알 떼기 | Code-based | 14/20 (70%) |
| 실물 로봇 | 아이스크림 뜨기: 트레이에서 한 스쿱을 떠 다른 팔이 든 컵에 옮기기 | Code-based | 19/20 (95%) |
| 실물 로봇 | 레몬차 만들기: 유리잔에서 레몬 으깨기, 디스펜서에서 차 받기, 서빙 컵에 따르기 | Code-based | 9/20 (45%) |
| 실물 로봇 | 여섯 과제 전체, 모든 시도에 같은 가중치 | 둘 다 | 99/120 (82.5%) |

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

RL policy 둘은 50회 중 49회(98%), code-based policy 넷은 70회 중 50회(71.4%) 성공했다. 저자들은 code-based policy를 더 길고 여러 단계로 이뤄진 과제에 썼으므로 이 둘을 같은 조건의 비교로 볼 수 없다고 밝혔다. 실패 21회 중 20회가 code-based policy에서, 11회가 레몬차 한 과제에서 나왔다. 레몬차는 세 단계를 차례로 수행하는 가장 긴 과제다. 실물 과제 중 디스펜서를 쓰는 단계가 있는 것도 레몬차뿐이다. 실패를 단계별로 나누지 않았으므로, 앞에서 따라간 것과 같은 놓는 규칙이 로봇에서 얼마나 잘 작동했는지는 이 표로 알 수 없다. [결과](https://arxiv.org/pdf/2612.40699v1#page=9)

이 근거에는 세 가지가 빠져 있다. 첫째, 고정한 policy를 시뮬레이션에서도 실행했지만 실물 수치 옆에 시뮬레이션 success rate가 없다. 둘째, baseline이 없다. 레몬에 쓴 속도 의존 마찰 법칙처럼 LitchiCore가 추가한 solver를 뺀 시뮬레이터에서 학습한 policy도, 파라미터 무작위화만으로 학습한 policy도 논문에 나오지 않는다. 셋째, 로봇·손·센서의 기종을 밝히지 않았고 각 policy가 읽은 채널도 나열하지 않았다. Fig. 5의 레몬, 상자, 레몬차 장면에는 다지 손이 보인다. 저자들은 전이가 잘된 이유로 두 가지를 든다. 피드백 규칙은 시뮬레이터가 현상의 종류만 맞히면 되고, 크기의 오차는 실행 중에 측정한 피드백이 바로잡는다. Depth, 접촉력, 촉각, proprioception 신호는 domain gap이 작다. 규칙이나 modality를 하나씩 뺀 실험이 논문에 없으므로 둘 다 해석이다. [§6.1](https://arxiv.org/pdf/2612.40699v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.40699v1#page=8)

여섯 행 중 세 행은 [모든 solver가 사람의 검토를 거치는 Litchi white paper](/paper/p/2612.38163/)에 나온 횟수와 같다. 레몬 돌리기, 오이 껍질 벗기기, 상자 스캔을 합치면 60회 중 57회다. 이 보고서에서 새로 더한 세 과제는 모두 code-based이고 합치면 60회 중 42회다(필자의 계산). 앞의 세 과제만 보면 95%인 비율이 여기서 82.5%인 것은 성공 횟수가 적은 과제가 추가됐기 때문이다. 두 비율을 시간에 따른 추세로 읽으면 안 된다.

### 재사용 계단이 세는 것

저자들은 등록된 과제 75개를 통합한 날짜순으로 놓고, 날짜가 같으면 catalog 순서를 따랐다. 한 시점의 revision을 고정해 각 과제의 기본 설정을 살폈다. 앞선 모든 과제에 없던 LitchiCore solver를 하나라도 쓰면 그 과제는 solver를 새로 추가한 과제로 센다. 엔진에 원래 들어 있는 기능은 LitchiCore solver로 세지 않는다. [§6.2](https://arxiv.org/pdf/2612.40699v1#page=9) · [§5.3](https://arxiv.org/pdf/2612.40699v1#page=6)

| 통합 순서 | Solver를 새로 추가 | 이전 solver만 재사용 | LitchiCore solver를 쓰지 않음 |
| --- | ---: | ---: | ---: |
| 1–25 | 17 (68%) | 0 | 8 |
| 26–50 | 8 (32%) | 8 | 9 |
| 51–75 | 6 (24%) | 12 | 7 |
| 전체 75 | 31 | 20 | 24 |

첫째 열과 맨 아래 행은 저자들이 보고한 수치다. 나머지 두 열을 구간별로 나눈 값은 필자가 Fig. 6 아래의 색칠된 칸을 센 것이다.

{% assign reuse = page.figures[3] %}
{% include paper-figure.html figure=reuse lang="ko" %}

대표 수치에는 단서가 하나 필요하다. 새 solver가 필요 없었던 44개 과제는 두 집단으로 나뉜다. 20개는 이전의 LitchiCore solver를 재사용했고, 24개는 기본 설정에서 LitchiCore solver를 아예 쓰지 않았다. 둘째 집단은 재사용의 근거가 아니며 어느 구간에서나 3분의 1 안팎이다(8, 9, 7개). 68%에서 24%로의 감소는 재사용만 한 과제가 0, 8, 12개로 늘어난 것과 맞물린다. Solver를 새로 추가한 31개 중 7개는 이전 solver도 함께 썼으므로, 라이브러리 코드를 재사용한 과제는 75개 중 27개다(필자의 계산). 이 결과는 과제가 쌓일수록 필요한 현상이 더 많이 겹친다는 저자들의 해석을 뒷받침한다. 다만 과제의 구성을 고정한 비교는 아니다. 과제와 그 순서는 저자들이 골랐고, solver를 여러 개 추가한 과제도 한 번만 센다. [§6.2, Fig. 6](https://arxiv.org/pdf/2612.40699v1#page=9)

재사용은 몇몇 solver에 몰려 있다. 세 과제 이상에 쓰인 solver는 여덟 개이고 이들이 서로 다른 과제 31개를 덮는다. 이 31은 solver를 새로 추가한 과제 31개와 따로 센 값이다. Bilinear cohesive damage, Hagen–Poiseuille 관 저항, static beam response가 각각 여섯 과제로 가장 많다. 같은 beam 모델이 구슬을 쓸어 담는 솔, 칫솔, 그림 붓의 털이 휘는 정도를 예측한다. [§5.3](https://arxiv.org/pdf/2612.40699v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.40699v1#page=7)

### 라이브러리를 쓰면 구축이 빨라지는가

Q3는 논문에서 조건을 통제한 유일한 비교다. 저자들은 일곱 과제마다 서로 독립인 coding agent 두 개를 한 쌍으로 묶어 세 쌍씩 실행했다. 한 쌍의 두 agent는 같은 명세, 빈 demo 디렉터리, 같은 기본 시뮬레이션 라이브러리에서 출발했다. Baseline agent는 빠진 물리를 스스로 구현했다. Extended agent는 LitchiCore의 custom solver를 살펴보거나 호출할 수도 있었다. 시간은 agent가 명세를 받은 때부터 렌더링한 demo의 시각 검토가 끝날 때까지 쟀다. 검토에는 기본 설정 하나와 숨겨 둔 설정 둘에 대한 물리 검사가 들어간다. [§6.3](https://arxiv.org/pdf/2612.40699v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.40699v1#page=10)

| 시뮬레이션 구축 과제, 각 세 쌍 | Baseline (초) | Extended (초) | 감소율 |
| --- | ---: | ---: | ---: |
| Metered liquid dispensing | 307.11 | 315.56 | −2.8% |
| Camera-slider braking | 350.60 | 331.28 | 5.5% |
| Book-block pressing | 329.66 | 333.84 | −1.3% |
| Reservoir equalization | 511.28 | 447.08 | 12.6% |
| Air-spring table loading | 303.06 | 297.79 | 1.7% |
| Screw-driven scissor lift | 360.23 | 276.27 | 23.3% |
| Hydraulic pulse damping | 274.91 | 308.61 | −12.3% |
| 일곱 과제 전체, 21쌍 | 348.12 | 330.06 | 5.2% |

평균 절감은 18.06초다. Extended agent는 21쌍 중 13쌍에서 먼저 끝냈고 일곱 과제 중 네 과제에서 평균이 더 낮았다. 절감은 두 과제에서 나온다. Screw-driven scissor lift에서 83.96초, reservoir equalization에서 64.20초다. 나머지 다섯 과제에서는 라이브러리를 쓸 수 있을 때 평균 4.35초가 더 걸렸고, hydraulic pulse damping에서는 33.70초가 더 걸렸다(필자의 계산). 이 비교는 계단 그래프와 달리 명세와 기본 라이브러리를 고정한다. 약점은 표본 크기다. 과제마다 세 쌍뿐이고 편차를 싣지 않았으며, Extended agent가 실제로 라이브러리 solver를 몇 번 호출했는지도 나오지 않는다. 필자가 보기에 이 조건에서 평균 5.2%의 차이는 라이브러리 접근이 평균적으로 agent를 늦추지 않았다는 정도를 보여 준다. 믿을 만한 절감이라고 하기에는 아직 이르다. 저자들의 결론도 비슷한 범위에 머문다. Solver의 가치는 그 상호작용이 얼마나 자주 되풀이되는지, 그리고 통합과 검증까지 포함해 매번 일을 얼마나 덜어 주는지에 달려 있다고 했다. [§6.3](https://arxiv.org/pdf/2612.40699v1#page=9)

## 추가 분석

가져갈 만한 것은 세 질문의 순서다. 먼저 파라미터를 맞추고, 맞춘 뒤에도 일정한 형태의 잔차가 남을 때만 상태를 추가하며, 추가한 상태마다 그것이 틀렸음을 보일 수 있는 측정을 붙인다. 디스펜서에서 누르는 간격을 바꾸는 시험과 레몬에서 미끄러짐 속도를 바꾸는 시험이 모두 그런 측정이다. Policy가 반응해야 하는 것이 미끄러짐의 시점인 경우가 많으므로, 센서 신호를 따로따로 시간 이동하지 않는다는 규칙도 작지만 같은 목적을 가진다.

**한계(저자).** LitchiCore는 완성된 시뮬레이터가 아닌 출발점으로 제시됐다. 실물 전이는 여섯 과제에서 확인했고 나머지 과제는 replay consistency만 통과했다. 껍질 모델의 섬유 방향 의존성은 조직 측정값으로 calibration하기 전까지 정성적인 수준이다. [§1](https://arxiv.org/pdf/2612.40699v1#page=2) · [적용 범위](https://arxiv.org/pdf/2612.40699v1#page=9) · [§5.3.2](https://arxiv.org/pdf/2612.40699v1#page=6)

**한계(필자의 판단).** 실물 표는 시스템 전체를 평가한다. 속도 의존 마찰처럼 추가한 solver 없이 학습한 policy가 논문에 없고 실물 결과 옆에 시뮬레이션 결과도 없으므로, 성공을 특정 solver의 기여로 돌릴 수 없다. Replay로 실패 원인을 가리는 절차는 디스펜서를 예로 설명했지만, 실물 실패 21회 가운데 원인을 진단한 사례는 논문에 없다. 저자들은 LitchiCore를 오픈소스로 공개하겠다고 했다. 2026년 12월 25일 기준 공개 저장소의 README는 LitchiSim, LitchiMimic, LitchiHarness를 공개 예정으로 표시한다. [Table 2](https://arxiv.org/pdf/2612.40699v1#page=8) · [§5.5, Attributing failures](https://arxiv.org/pdf/2612.40699v1#page=8) · [저장소](https://github.com/Litchi-AI/LitchiCore)

**확인 제안.** 같은 기록으로 디스펜서 시뮬레이터를 둘 만든다. 하나는 컵에 담긴 양과 레버 위치만으로 구동하고 다른 하나에는 챔버 압력 상태를 넣는다. 각 시뮬레이터에서 같은 놓는 규칙을 조정한 뒤, 고정한 두 규칙을 calibration에 쓰지 않은 누르는 간격으로 실물에서 실행하고 성공 여부와 함께 넘친 양을 그램 단위로 비교한다. [AOE는 이전·수정 프로그램과 이전·수정 로프 모델을 같은 세 시작 상태의 시뮬레이션에서 교차 실행했다](/paper/p/2612.28265/). 같은 2×2 배치를 쓰면 여기서도 모델 변경과 policy 변경의 효과를 분리할 수 있다.

### 관련 논문

- [Metamorphysics는 기어 들기 시뮬레이션 4,096회 모두에서 트레이를 고정했다. 관측 잡음을 아무리 바꿔 뽑아도 드러나지 않는 빠진 현상의 사례다.](/paper/p/2612.29337/)
- [AP-SysID는 힘 신호 없이 물체의 움직임만으로 테이블 마찰을 추정했고, 마찰 오차는 고정 사전값보다 컸다.](/paper/p/2612.07122/)
