---
layout: paper-brief
nav_exclude: true
section: paper
title: "VSAP: Visual Servoing as Policies -- Agentic Design for Real-Time Manipulation"
description: "On LIBERO-Dynamic, VSAP tracked moving targets at 20 Hz. At 0.09 m/s, disturbance compensation raised success from 47.3% to 76.7% with exact image features."
paper_id: "arxiv:2612.36946"
permalink: /paper/p/2612.36946/
comment_id: "paper-2612.36946"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Tianqi Zhu", "Jiangtong Wang", "Cong Li", "Jianliang Mao", "Jun Yang"]
affiliations: ["The Hong Kong University of Science and Technology (Guangzhou)", "Southeast University", "Shanghai University of Electric Power"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36946v1
aliases: ["VSAP", "Visual Servoing as Policies"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36946v1
  - label: Project and videos
    url: https://vsap-robot.github.io/
summary: "VSAP lets an agent choose what the robot should keep aligned before a run. With exact image features every 50 ms in LIBERO-Dynamic, accounting for motion the robot could not explain raised success from 62.6% to 81.2%."
summary_ko: "VSAP에서는 로봇이 영상에서 무엇을 어디에 맞출지 agent가 실행 전에 정한다. LIBERO-Dynamic에서 50ms마다 정확한 특징점 좌표를 받는 상황에서도 로봇의 움직임만으로 설명되지 않는 변화를 보상하자 success rate가 62.6%에서 81.2%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.control-theory, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.controller, goal.control-responsiveness, goal.robustness, release.demo-video]
featured_tags: [topic.agentic-robotics, control.mpc, execution.closed-loop, bench.libero, evalenv.real-robot]
conditions:
  - label: "Offline agent · build the digital twin and test insertion clearance in PhysX"
    source: "§§3.1–3.2, Figs. 1–2"
    tags: [methodrole.proposed-method, role.planner, agent.tool-use, agent.self-verification, transfer.real-to-sim, sim.physx, task.insertion, object.tight-tolerance, cameraview.multi-view, datasource.real-world-data, trainstage.training-free]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
      - [modality.proprioception, origin.measured, use.planner-input]
  - label: "Offline design for Astribot S1 · GPT-6.3 Astra selects image features, writes detector code and specifies phase transitions"
    source: "§§3.1, 3.3–3.4, 4.3, Figs. 3–4, Eqs. 1–2"
    tags: [methodrole.proposed-method, family.llm, role.planner, agent.code-generation, agent.subgoal-planning, agent.failure-recovery, agent.self-verification, agent.episodic-memory, trainstage.training-free, task.grasping, task.insertion, scenario.multi-stage]
  - label: "LIBERO-Dynamic · VSAP with disturbance compensation · one demonstration per task, exact projections, zero simulated latency"
    source: "§§3.5, 4.1–4.2, Table 1, Fig. 6, Eqs. 3–4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, exposure.one-shot, datasource.human-demonstrations, trainstage.training-free, task.grasping, task.pick-and-place, object.articulated-object, robust.object-perturbation, control.mpc, role.controller, role.state-estimator, system.reactive-policy, frame.camera-frame, execution.closed-loop, execution.receding-horizon, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency, metric.cycle-time, cameraview.multi-view]
    sensors: &projected
      - [cameraview.external-camera, origin.simulated, origin.privileged, use.controller-feedback]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, origin.privileged, use.controller-feedback]
  - label: "LIBERO-Dynamic · same 20 Hz MPC with zero disturbance estimate and command compensation off"
    source: "§4.2, Table 1b, Fig. 6"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, task.grasping, task.pick-and-place, object.articulated-object, robust.object-perturbation, control.mpc, execution.closed-loop, execution.receding-horizon, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency, metric.cycle-time, cameraview.multi-view]
    sensors: *projected
  - label: "LIBERO-Dynamic · published VLA and WAM scores including π₀.₅ at K = 4 and the zero-latency synchronous K = 8 run"
    source: "§4.1 and Table 1a, reference 24"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, family.vla, family.wam, modelname.pi0-5, modelname.pi0, modelname.openvla, execution.action-chunking, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Dynamic · published π₀.₅ and FastWAM-Joint results after dynamic fine-tuning · overall scores only"
    source: "§4.1 and Table 1a, reference 24"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, family.vla, family.wam, modelname.pi0-5, trainstage.fine-tuning, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Moving-bowl episode · CPU timing for 159 OSQP problem setups and solves"
    source: "§3.5, Eq. 4 and Fig. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, control.mpc, execution.receding-horizon, metric.latency]
  - label: "Astribot S1 · markerless charger insertion with separate right and left wrist views"
    source: "§§3.3–3.5, 4.3, Figs. 1, 3–5, 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.grasping, task.insertion, object.tight-tolerance, scenario.multi-stage, action.gripper-command, cameraview.multi-view, control.mpc, execution.closed-loop, execution.receding-horizon, execution.event-triggered-control, agent.failure-recovery, protocol.qualitative-demo]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "Astribot S1 · left wrist view for jar opening and earbud placement"
    source: "§4.3 and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.pick-and-place, control.mpc, execution.closed-loop, execution.receding-horizon, protocol.qualitative-demo]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
  - label: "Astribot S1 · head view for ping-pong ball bouncing and turntable-to-box transfer"
    source: "§4.3 and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.pick-and-place, task.tool-use, control.mpc, execution.closed-loop, execution.receding-horizon, protocol.qualitative-demo]
    sensors:
      - [cameraview.head-camera, origin.measured, use.controller-feedback]
figures:
  - image: /paper/p/2612.36946/images/offline-design-and-control.webp
    alt:
      en: "The agent fits a charger and a power strip in a digital twin. The online controller tracks two blade tips in a wrist image."
      ko: "Agent가 digital twin에서 충전기와 멀티탭의 형상을 맞추고, 실행 중에는 제어기가 손목 카메라 영상에서 핀 두 개의 끝을 추적한다."
    caption:
      en: "Follow the gold arrow from the task specification to the controller. The green loop feeds a new disturbance estimate into MPC every 50 ms. The red arrow takes failures back to offline design."
      ko: "금색 화살표를 따라가면 작업 명세가 제어기로 전달된다. 초록색 경로는 50ms마다 외란 추정치를 MPC에 보내고, 빨간색 경로는 오프라인 설계 때 다시 살펴볼 실패를 가리킨다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.36946v1#page=2
  - image: /paper/p/2612.36946/images/charger-phases.webp
    alt:
      en: "Nine phases from locating the charger and strip to releasing the seated charger and returning the hand."
      ko: "충전기와 멀티탭을 찾은 뒤 충전기를 꽂고 손을 되돌리기까지의 아홉 단계."
    caption:
      en: "The eye marks phases that use visual feedback. At the boundary between Carry and Insert the completion test switches from hand pose to image alignment."
      ko: "눈 표시가 있는 단계에서 영상으로 동작을 보정한다. Carry에서 Insert로 넘어가면 완료 기준이 손의 자세 오차에서 영상 속 정렬 오차로 바뀐다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.36946v1#page=5
  - image: /paper/p/2612.36946/images/moving-bowl.webp
    alt:
      en: "Static and wrist views of a moving bowl in two simulated rollouts, with compensation off above and on below."
      ko: "움직이는 그릇을 고정 카메라와 손목 카메라로 본 시뮬레이션 장면. 위 두 줄은 외란 보상을 끄고 아래 두 줄은 켠 결과다."
    caption:
      en: "Read down the 6.3 s column. The upper gripper reopens as the bowl escapes. The lower gripper is already carrying it."
      ko: "6.3초 열을 세로로 비교해 보자. 위에서는 그릇을 놓쳐 그리퍼를 다시 열고 아래에서는 이미 그릇을 옮기고 있다."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.36946v1#page=8
  - image: /paper/p/2612.36946/images/astribot-demonstrations.webp
    alt:
      en: "Astribot S1 aligns a charger, bounces a ball, opens a jar, places an earbud and transfers a moving ball."
      ko: "Astribot S1의 충전기 삽입, 탁구공 튀기기, 병뚜껑 열기, 이어폰 수납, 움직이는 공 옮기기."
    caption:
      en: "Each column pairs a camera view and its outcome. Compare the two points on the plug with the rising edge of the lid. The visual target changes with the task."
      ko: "각 열은 제어에 쓴 카메라 영상과 작업 결과를 짝지어 보여 준다. 플러그의 두 점과 위로 올라가는 뚜껑 가장자리를 비교하면 작업에 따라 어떤 특징을 추적하는지 보인다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.36946v1#page=8
---

## At a Glance

- **Problem.** A gripper can see a moving bowl every 50 ms and still close behind it.
- **Contribution.** An agent designs a visual servoing policy offline. During execution a fixed controller uses each new image to correct the motion.
- **Novelty.** The agent specifies which features to align, when to switch cameras and how to respond to a blocked move. A disturbance observer estimates how much the features move beyond what the arm can explain.
- **Evidence.** With exact projected features in 1,800 LIBERO-Dynamic simulations, compensation raised success from 62.6% to 81.2%. The gain was largest at the fastest speed.
- **Limitation.** Simulation removes detection error and adds no inference delay to VSAP. The five physical tasks on Astribot S1 have no reported trial counts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What should move if the power strip slides?

A robot has carried a charger to a point just above an outlet. The hand can reach that point exactly even if someone has nudged the power strip. What matters next is where the two metal blades appear relative to the two slots. In visual servoing, a controller measures this relation in an image, moves to reduce the error and checks the next image. VSAP gives an agent the job of choosing a relation the robot can still measure just before contact. [Fig. 1](https://arxiv.org/pdf/2612.36946v1#page=2)

The design starts with head and wrist RGB-D views and the joint state at each exposure. Robot kinematics and camera transforms bring the views into one workspace frame. The agent fits the charger housing, blades and slots across views, bounds the clearance hidden from the cameras and tests insertion in a simulated copy of the scene. Figure 2 shows a PhysX check. The agent also estimates how much the arm actually moves in response to commands and records joint limits. These measurements will constrain the corrections the controller can make. [§§3.1–3.2](https://arxiv.org/pdf/2612.36946v1#page=4)

A good model of the plug still leaves a practical question. Which part will the camera see as the gripper approaches? The agent writes detector code and compares detection rates and outliers in rendered views. The blade-tip detector passes these checks all the way to slot entry. The mesh tracker fails this test. When a check fails, the agent can revise the specification, rerun the check and save the symptom, cause and verified fix for later tasks. The feedback law stays fixed throughout. This process produces a task specification without fitting a policy to action labels. The authors describe supervised design for the physical robot but do not quantify how often a person intervened. [Hardware setup](https://arxiv.org/pdf/2612.36946v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.36946v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.36946v1#page=5)

### From a rehearsal to two moving reference points

For each keypoint, the agent saves the desired offset from the target in a successful rehearsal. At execution time the target landmarks in the latest image define an origin **o** and axes **F**. For a blade tip with saved offset **r**, its desired position is **o + F r**. Stacking two normalized image coordinates per point gives a vector of length 2n for n points. Tracking just the two tips, for example, gives four entries, one horizontal and one vertical coordinate for each tip. Subtract the desired vector from the observed vector to get the alignment error. If the strip shifts, the slot landmarks move the references with it. The stored offsets stay the same. [Eq. 1](https://arxiv.org/pdf/2612.36946v1#page=5)

{% assign phases = page.figures[1] %}
{% include paper-figure.html figure=phases lang="en" %}

The phase program determines which error matters. Follow the eyes in Figure 4 in execution order. [Figs. 3–4 and Eq. 2](https://arxiv.org/pdf/2612.36946v1#page=5)

1. **Locate and Anchor.** Once the scene is located, the robot aligns the left wrist camera with the slot pair. That gives it a view of the destination while the other wrist follows the pickup.
2. **Grasp, Lift and Carry.** The right wrist view guides the gripper fingers to the edges of the charger housing. The robot lifts the charger and follows a planned motion. Carry ends when the hand pose is within tolerance of the waypoint above the outlet.
3. **Insert and Press.** The controller switches to the left wrist view and aligns the blade tips with the slots. If the blades catch, the robot backs off slightly, shifts to the next offset and tries insertion again. The program can advance to Press once the alignment test passes. Release and Return finish the sequence.

Each tick the state machine checks the current phase against its own pose or image tolerance. If the test has yet to pass and no event fires, it stays in that phase. Too few visible keypoints trigger an event, as can a missed grasp or a timeout. The specification defines the response. The paper describes the blocked insertion retry but gives no numeric visibility threshold or detailed recovery sequence for a lost view. [§3.4](https://arxiv.org/pdf/2612.36946v1#page=6)

### What happens in the next 50 ms?

How much of the change in the image came from the robot’s own motion? The controller uses a matrix **G** that combines the effect of motion on image coordinates with the measured actuation gains. It multiplies **G** by the previous tick’s actual end-effector motion from proprioception. Subtracting this predicted feature shift from the observed shift leaves a residual. A disturbance observer (DOB) smooths the residual with a unit-gain low-pass filter. Its output can include model error as well as target motion. [Eq. 3](https://arxiv.org/pdf/2612.36946v1#page=6)

Starting from the latest feature vector, model predictive control (MPC) predicts ten steps ahead. At each step it adds the change due to a candidate command and the same estimated disturbance. It minimizes the sum of squared alignment errors plus a positive weight times squared command magnitudes, subject to speed, joint and goal-region constraints. At 20 Hz the plan covers half a second. The robot sends just the first command, then reads the sensors and solves again. The paper leaves the command dimension, filter cutoff and penalty weight unspecified. [Fig. 5 and Eq. 4](https://arxiv.org/pdf/2612.36946v1#page=6)

## Evidence

### Does seeing the bowl every tick suffice?

In LIBERO-Dynamic a hidden carrier moves the target along a straight, curved or zigzag path. Each of 40 tasks has five trajectories per path family at each of three speeds. That gives 600 episodes per speed and 1,800 per controller. The synchronous runner stops at success or 600 steps. Twenty-six tasks require a single pick and place. The other fourteen include two-object tasks and contact with fixtures such as a drawer or stove knob. The authors use one human demonstration per task to identify the sequence of picks and contacts. They used trajectory 0, a fifth of the set, during development, so the overall score includes paths seen in design. [§4.1](https://arxiv.org/pdf/2612.36946v1#page=6) · [Evaluation details](https://arxiv.org/pdf/2612.36946v1#page=7)

Both controllers receive exact feature coordinates projected from simulator poses into two camera views. Both solve the same type of constrained optimization every 50 ms with the same task specification, limits and phase logic. The ablation sets the predicted disturbance to zero and turns off compensation in the commands sent to the robot. This comparison tests the combined effect of those two changes at a fixed observation rate. [§4.2 and Table 1b](https://arxiv.org/pdf/2612.36946v1#page=7)

| Simulated target speed | Episodes per controller | Without DOB | With DOB | Gain in percentage points |
| --- | ---: | ---: | ---: | ---: |
| 0.03 m/s | 600 | 76.2% | 84.7% | 8.5 |
| 0.06 m/s | 600 | 64.3% | 82.3% | 18.0 |
| 0.09 m/s | 600 | 47.3% | 76.7% | 29.4 |
| All speeds | 1,800 | 62.6% | 81.2% | 18.6 |

At 0.09 m/s the target can travel 4.5 mm in one 50 ms interval on a straight path. This is an illustrative calculation. A command that exactly cancels the offset visible at the start of that interval can already fall short by the end. Without compensation the median approach error rises from 5.6 through 10.9 to 16.2 mm as speed increases. With compensation it stays within 2.3–6.8 mm. Missed grasps account for 313 of 673 failures without the DOB and 91 of 338 with it. Among successful episodes, median completion time falls from 11.3 to 9.3 s. The mix of tasks that succeed can also affect those medians. For one moving drawer, for example, the robot goes from 0 successes in 45 episodes to 45 in 45. That task only contributes to the successful completion times with compensation. [§4.2](https://arxiv.org/pdf/2612.36946v1#page=7)

{% assign bowl = page.figures[2] %}
{% include paper-figure.html figure=bowl lang="en" %}

On held-out trajectory 3, the bowl follows a curve at 0.06 m/s. In both runs the gripper is descending at 2.8 s. With compensation the gripper closes at 3.8 s, lifts at 4.6 s and places the bowl in 8.0 s. Without compensation the gripper trails the bowl and keeps reopening until timeout. Across the whole benchmark, even the Long suite improves from 40.4% to 65.3%, though it remains well below the Object suite at 98.0% with compensation. [Fig. 6](https://arxiv.org/pdf/2612.36946v1#page=8) · [Table 1b](https://arxiv.org/pdf/2612.36946v1#page=7)

### What the comparison with learned policies leaves open

Table 1a quotes published scores on the same official episodes. The strongest listed baseline, π₀.₅ with mixed data and dynamic fine-tuning, reaches 69.3% overall, 11.9 points behind VSAP. Its per-speed results are unavailable. The standard π₀.₅ row retaining four actions per prediction scores 57.8%. A synchronous run with eight actions and zero latency scores 50.4%. Even those two π₀.₅ rows change the execution horizon along with the schedule. [Table 1a](https://arxiv.org/pdf/2612.36946v1#page=7)

The learned policies use 50 LIBERO demonstrations per task and generally run asynchronously with calibrated delays. VSAP runs with exact projections and zero simulated latency. These conditions leave open how much of the gap comes from the controller, the available observations or the different use of demonstrations. The [LIBERO-Dynamic comparison of waiting and queuing at a fixed delay](/paper/p/2610.24579/) shows how to study the timing question separately.

The timing measurement covers 159 steps of the bowl episode on an Intel Core Ultra 7 270K Plus CPU. Formulating and solving the quadratic program with OSQP, including setup, took a median of 2.50 ms. The 50 ms cycle also has to accommodate feature detection and command delivery. [§3.5](https://arxiv.org/pdf/2612.36946v1#page=6)

### What reached the real robot?

GPT-6.3 Astra with High reasoning effort prepared the specifications offline. On a markerless Astribot S1, the left wrist view guided charger insertion, jar opening and placing an earbud in its case. The head view guided bouncing a ping-pong ball and transferring a moving ball from a turntable to a box. These are five completed tasks. The paper gives no repeated trial counts, physical success rates or hardware comparison with compensation disabled. [§4.3 and Fig. 7](https://arxiv.org/pdf/2612.36946v1#page=8)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

For a moving target I would reuse the separation between a geometric goal that follows the object and a disturbance estimate that anticipates drift during the next command.

**Limitation (authors).** Offline planning and testing take one to three hours per task. A predefined retry can handle a blocked plug, but a dropped object in transit can invalidate the remaining sequence, which VSAP cannot rewrite online. [§5](https://arxiv.org/pdf/2612.36946v1#page=8)

**Proposed check.** Repeat the same paths with detected and projected features at a matched delay, toggling the DOB in each case and measuring missed grasps to see how much of the gain survives detector error.

### Related Papers

- [How Tripwire stops a policy call and hands the decision back to a live agent](/paper/p/2611.27182/)
- [How a valid inverse kinematics solution can make a fixed controller skip a useful retry](/paper/p/2612.32182/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 움직이는 그릇을 50ms마다 다시 봐도 그리퍼를 닫을 때는 그릇이 이미 앞서 나갈 수 있다.
- **기여.** Agent가 실행 전에 visual servoing policy를 설계한다. 로봇이 움직이기 시작하면 고정된 제어기가 영상이 들어올 때마다 동작을 보정한다.
- **Novelty.** Agent가 정렬할 특징점과 카메라를 바꿀 시점, 동작이 막혔을 때의 대응을 정한다. 외란 관측기는 영상 속 변화 중 로봇의 움직임만으로 설명되지 않는 부분을 추정한다.
- **검증.** 정확한 특징점 좌표를 제공한 LIBERO-Dynamic 시뮬레이션 1,800회에서 외란을 보상하자 success rate가 62.6%에서 81.2%로 올랐다. 속도가 가장 빠를 때 차이가 가장 컸다.
- **한계.** 시뮬레이션에서 VSAP에는 검출 오차도, 별도로 부여한 inference 지연도 없다. 실제 Astribot S1으로 수행한 다섯 가지 과제에는 반복 횟수가 보고되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 멀티탭이 밀리면 어디를 향해 움직여야 할까?

로봇이 충전기를 들어 콘센트 바로 위까지 옮겼다. 그사이 누군가 멀티탭을 밀어도 손은 애초에 계획한 지점에 정확히 도착할 수 있다. 이제 충전기를 꽂으려면 금속 핀 두 개의 끝이 콘센트 구멍 두 개에 비해 어디에 있는지 알아야 한다. 영상에서 이 관계를 측정하고 오차가 줄어드는 방향으로 움직인 뒤 다음 영상에서 다시 확인하는 제어 방식을 visual servoing이라고 한다. VSAP는 접촉 직전까지 카메라로 확인할 수 있는 관계를 고르는 일을 agent에게 맡긴다. [Fig. 1](https://arxiv.org/pdf/2612.36946v1#page=2)

Agent가 처음 받는 자료는 머리와 손목의 RGB-D 카메라로 여러 방향에서 찍은 영상과 각 촬영 시점의 관절 상태다. 로봇의 기구학과 카메라 좌표 변환을 이용해 각 영상에서 관측한 물체를 같은 작업 공간 좌표계에 놓는다. 여러 시점에서 본 충전기 본체와 핀, 콘센트 구멍의 형상에 맞춰 모델을 만들고 카메라로 직접 볼 수 없는 부분은 틈의 크기가 어느 범위에 있을지 추정한다. 이렇게 실제 장면을 시뮬레이션에 옮긴 digital twin에서 핀이 들어가는지 시험한다. Fig. 2는 PhysX에서 이 과정을 확인한 예다. [§3.2](https://arxiv.org/pdf/2612.36946v1#page=4)

물체의 형상만 잘 맞추면 될까? 같은 크기의 명령을 보내도 팔이 실제로 얼마나 움직이는지에 따라 다음 영상에서 핀이 보일 위치가 달라진다. Agent는 명령을 내리고 팔의 반응을 측정해 명령과 실제 움직임 사이의 비율을 추정한다. 이 값과 관절의 가동 범위를 작업 명세에 함께 남겨 두면 제어기가 나중에 영상 속 변화를 예측하고 어느 범위까지 움직일지 정할 수 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.36946v1#page=4)

이제 그리퍼가 다가가도 계속 보일 부분을 골라야 한다. Agent가 특징점을 검출하는 코드를 작성하고 digital twin에서 여러 시점의 영상을 렌더링해 검출률과 이상치가 나오는 빈도를 비교한다. 충전기 삽입에서는 핀 끝을 찾는 검출기가 핀이 구멍에 진입할 때까지 이 검사를 통과했다. 물체의 3차원 mesh를 추적하는 방식은 같은 검사를 통과하지 못했다. 검사에 실패하면 agent가 명세를 수정해 다시 시험하고, 다음 작업에서도 참고할 수 있게 증상과 원인, 효과를 확인한 수정 사항을 기록한다. 이 과정에서 제어 법칙은 그대로 유지하며 시연의 action을 정답으로 삼아 policy를 학습하는 절차도 없다. 저자들은 실물용 명세를 만드는 과정에 감독이 있었다고 밝히지만 사람이 얼마나 자주 개입했는지는 보고하지 않았다. [실물 실험 조건](https://arxiv.org/pdf/2612.36946v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.36946v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.36946v1#page=5)

### 연습 때 저장한 값으로 지금의 목표점을 구하는 법

Digital twin에서 삽입에 성공했을 때 각 핀 끝이 구멍을 기준으로 어디에 있었는지 그 상대 위치를 저장한다. 실행 중에는 새 영상에서 검출한 목표물의 특징점으로 좌표계의 원점 **o**와 축 **F**를 구한다. 핀 끝 하나의 상대 위치를 **r**로 저장했다면 지금 영상에서 그 핀이 있어야 할 곳은 **o + F r**이다. 멀티탭이 움직여도 저장해 둔 상대 위치는 같다. 대신 영상에서 찾은 구멍의 위치가 달라지므로 핀을 가져갈 목표점도 함께 바뀐다. [Eq. 1](https://arxiv.org/pdf/2612.36946v1#page=5)

특징점 하나마다 정규화한 영상 좌표가 두 개씩 있다. n개 점의 좌표를 나열하면 길이가 2n인 벡터가 된다. 예를 들어 핀 끝 두 개만 쓴다면 왼쪽과 오른쪽 핀의 가로·세로 좌표로 값이 네 개다. 실제로 검출한 좌표 벡터에서 방금 계산한 목표 좌표 벡터를 빼면 제어기가 줄여야 할 정렬 오차가 나온다.

{% assign phases = page.figures[1] %}
{% include paper-figure.html figure=phases lang="ko" %}

언제 어느 오차를 볼지는 단계별로 정해 둔다. Fig. 4의 눈 표시를 실행 순서대로 따라가 보자. [Figs. 3–4와 Eq. 2](https://arxiv.org/pdf/2612.36946v1#page=5)

1. **Locate와 Anchor.** 물체의 위치를 파악한 뒤 왼쪽 손목 카메라가 콘센트 구멍 두 개를 보도록 맞춘다. 오른쪽 손목에서 충전기를 잡는 모습을 보는 동안에도 왼쪽에서는 목적지를 볼 수 있다.
2. **Grasp, Lift, Carry.** 오른쪽 손목 영상으로 그리퍼의 두 손가락을 충전기 본체 가장자리에 맞춘다. 충전기를 잡아 들어 올리고 미리 계획한 경로를 따라 옮긴다. 콘센트 위의 경유점에서 손의 위치와 방향이 허용 오차 안에 들어오면 Carry를 마친다.
3. **Insert와 Press.** 제어에 쓰는 영상을 왼쪽 손목 카메라로 바꾸고 핀 끝을 콘센트 구멍에 맞춘다. 핀이 걸리면 로봇은 충전기를 살짝 빼고 다음에 시도할 위치로 옮겨 다시 삽입한다. 정렬 오차가 기준 안에 들어오면 Press로 넘어갈 수 있다. 이어서 Release에서 충전기를 놓고 Return에서 손을 되돌린다.

제어 주기마다 유한 상태 기계가 현재 단계의 완료 조건을 확인한다. 계획한 지점까지 옮기는 단계에서는 손의 자세 오차를, 영상으로 정렬하는 단계에서는 특징점 오차를 본다. 아직 기준에 들지 못했고 별다른 사건도 없으면 같은 단계를 계속 수행한다. 보이는 특징점 수가 정해 둔 최솟값보다 적어지면 대응이 필요하다는 신호를 보낸다. 파지 실패나 시간 초과도 이런 신호를 낼 수 있다. 이후에 무엇을 할지는 명세에 달려 있다. 논문은 핀이 걸렸을 때의 재시도 절차를 설명하지만 시야에서 핀이 사라졌을 때 적용할 특징점 수의 기준값이나 구체적인 복구 순서까지 밝히지는 않았다. [§3.4](https://arxiv.org/pdf/2612.36946v1#page=6)

### 다음 50ms 동안 무엇을 계산할까?

영상에서 달라진 부분 중 로봇이 직접 움직여서 생긴 변화는 얼마나 될까? 제어기는 손의 움직임과 영상 좌표 변화의 관계에 앞서 측정한 팔의 응답 특성을 반영한 행렬 **G**를 쓴다. 직전 제어 주기에 로봇이 자체 센서로 측정한 말단의 실제 이동량에 **G**를 곱하면 그 움직임으로 예상되는 특징점 변화가 나온다. 두 영상 사이에 특징점이 실제로 이동한 양에서 이 예측값을 뺀다. 외란 관측기(disturbance observer, DOB)는 남은 값을 이득이 1인 저역 통과 필터로 평활화한다. 여기에는 목표물의 움직임과 모델의 예측 오차가 함께 들어갈 수 있다. [Eq. 3](https://arxiv.org/pdf/2612.36946v1#page=6)

Model predictive control(MPC)은 현재 특징점 좌표에서 출발해 앞으로 열 번의 제어 주기 동안 좌표가 어떻게 달라질지 계산한다. 매 단계에 후보 명령으로 생길 변화와 지금 추정한 외란을 더한다. 예측하는 열 단계에 같은 외란 추정치를 쓴다. 각 단계에서 정렬 오차의 제곱에 명령 크기의 제곱을 더하되, 명령 크기 쪽에 양의 가중치를 준다. MPC는 이 비용을 열 단계에 걸쳐 더한 값이 가장 작은 명령열을 찾는다. 이때 속도와 관절 가동 범위, 목표 영역에 대한 제약을 지켜야 한다. [Fig. 5와 Eq. 4](https://arxiv.org/pdf/2612.36946v1#page=6)

20Hz에서 열 단계는 0.5초에 해당한다. 로봇은 그중 첫 번째 명령만 실행한다. 50ms 뒤에는 영상을 포함한 센서값을 새로 읽고 외란을 다시 추정해 최적화 문제를 푼다. 논문에는 명령 벡터의 차원, 필터의 차단 주파수, 명령 크기에 곱하는 가중치의 구체적인 값이 없다.

## 검증 결과

### 매번 그릇의 위치를 봐도 왜 놓칠까?

LIBERO-Dynamic에서는 보이지 않는 받침대가 목표물을 직선, 곡선 또는 지그재그 경로로 움직인다. 과제 40개에 경로 유형이 세 가지이고 유형별로 다섯 개의 궤적이 있다. 세 가지 속도에서 각각 600회씩, 제어기 하나당 총 1,800회다. 동기식 평가에서는 과제에 성공하거나 600단계에 도달하면 해당 episode를 끝낸다. 26개 과제는 물체 하나를 집어 옮긴다. 나머지 14개에는 물체 두 개를 다루거나 서랍, 가스레인지 손잡이 같은 설비를 조작하는 일이 포함된다. [§4.1](https://arxiv.org/pdf/2612.36946v1#page=6)

저자들은 과제당 사람이 한 번 시연한 내용을 보고 언제 무엇을 집고 어디에 접촉할지 순서를 정했다. 전체의 5분의 1에 해당하는 0번 궤적은 개발에도 사용했다. 따라서 1,800회 전체를 개발 중 한 번도 보지 못한 궤적에서 얻은 성적으로 읽으면 안 된다. [평가 조건](https://arxiv.org/pdf/2612.36946v1#page=7)

두 제어기 모두 시뮬레이터가 제공하는 정확한 물체 자세를 이용해 3차원 특징점을 두 카메라의 영상에 투영한 좌표를 받는다. 작업 명세와 제약 조건, 단계 전환 규칙을 고정하고 50ms마다 같은 형태의 최적화 문제를 푼다. 외란 보상을 끈 조건에서는 MPC가 미래를 예측할 때 외란 추정치를 0으로 놓고 로봇에 보내는 명령에서도 보상을 끈다. 따라서 이 실험은 관측 주기를 맞춘 상태에서 예측과 명령에 외란 보상을 함께 적용한 효과를 보여 준다. [§4.2와 Table 1b](https://arxiv.org/pdf/2612.36946v1#page=7)

| 시뮬레이션 목표물 속도 | 제어기별 시행 수 | DOB 끔 | DOB 켬 | 성공률 차이 |
| --- | ---: | ---: | ---: | ---: |
| 0.03 m/s | 600 | 76.2% | 84.7% | 8.5%p |
| 0.06 m/s | 600 | 64.3% | 82.3% | 18.0%p |
| 0.09 m/s | 600 | 47.3% | 76.7% | 29.4%p |
| 속도 전체 | 1,800 | 62.6% | 81.2% | 18.6%p |

직선에서 목표물이 0.09 m/s로 움직인다고 놓고 계산해 보자. 한 주기인 50ms 동안 4.5mm를 더 간다. 관측한 순간에 보였던 차이를 정확히 메우는 명령을 내리더라도 그 동작을 끝낼 때는 손이 다시 뒤처질 수 있다. 실제로 외란 보상을 끄면 속도가 빨라질수록 접근 오차의 중앙값이 5.6mm, 10.9mm, 16.2mm로 커졌다. 보상을 켜면 세 속도에서 중앙값이 2.3~6.8mm 범위에 머물렀다. [§4.2](https://arxiv.org/pdf/2612.36946v1#page=7)

물체를 잡지 못한 사례는 외란 보상을 껐을 때 전체 실패 673건 중 313건이었고, 켰을 때는 실패 338건 중 91건이었다. 성공한 episode만 모아 비교한 완료 시간의 중앙값도 11.3초에서 9.3초로 줄었다. 각 조건에서 어떤 과제에 성공했는지도 이 값에 영향을 줄 수 있다. 예를 들어 움직이는 서랍을 여는 한 과제에서는 외란 보상을 끄면 45회 중 한 번도 성공하지 못했지만 켜면 45회 모두 성공했다. 이 과제의 완료 시간은 보상을 켠 쪽에만 반영된다. [§4.2](https://arxiv.org/pdf/2612.36946v1#page=7)

{% assign bowl = page.figures[2] %}
{% include paper-figure.html figure=bowl lang="ko" %}

개발에 쓰지 않은 3번 궤적에서 그릇은 곡선을 따라 0.06 m/s로 움직인다. 2.8초에는 양쪽 조건에서 모두 그리퍼가 내려가는 중이다. 외란을 보상한 경우 3.8초에 그리퍼를 닫고 4.6초에 그릇을 들어 올려 8.0초 만에 내려놓는다. 보상을 끄면 그릇을 뒤쫓다가 그리퍼를 다시 여는 동작을 반복하고 결국 시간 초과로 끝난다. 과제군별로 보면 Long에서도 성공률이 40.4%에서 65.3%로 올랐지만, 보상을 켰을 때 98.0%에 도달한 Object와는 여전히 차이가 크다. [Fig. 6](https://arxiv.org/pdf/2612.36946v1#page=8) · [Table 1b](https://arxiv.org/pdf/2612.36946v1#page=7)

### 학습한 policy와의 차이를 어디까지 해석할 수 있을까?

Table 1a는 같은 공식 episode에서 기존 논문이 보고한 점수를 가져왔다. 비교군 중 성공률이 가장 높은 모델은 혼합 데이터를 쓰고 동적 환경에서 fine-tuning한 π₀.₅다. 전체 성공률이 69.3%로 VSAP와 11.9%p 차이가 난다. 이 모델은 속도별 성적이 공개되지 않았다. 예측한 action 중 앞의 네 개를 실행하는 기본 π₀.₅는 57.8%, 여덟 개를 실행하는 동기식 무지연 조건은 50.4%다. 이 두 행만 보더라도 실행 방식과 함께 한 번에 채택하는 action 수가 달라진다. [Table 1a](https://arxiv.org/pdf/2612.36946v1#page=7)

학습한 policy들은 과제당 LIBERO 시연 50개를 사용했고, 별도 표기가 없으면 측정값에 맞춘 지연을 적용해 비동기로 실행했다. VSAP에는 정확한 투영 좌표를 제공하고 시뮬레이션에 지연을 추가하지 않았다. 제어기 성능과 관측 정보, 시연을 활용하는 방식이 각각 점수 차이에 얼마나 기여했는지는 분리하기 어렵다. 실행 시간이 미치는 영향은 [LIBERO-Dynamic에서 지연을 고정하고 대기 방식과 action queue를 비교한 실험](/paper/p/2610.24579/)과 함께 볼 만하다.

별도로 저자들은 그릇을 옮기는 episode의 제어 159단계에서 Intel Core Ultra 7 270K Plus CPU로 계산 시간을 쟀다. OSQP 설정을 포함해 이차 계획 문제를 구성하고 푸는 데 걸린 시간의 중앙값은 2.50ms였다. 전체 주기 50ms에는 특징점 검출과 명령 전달도 들어간다. [§3.5](https://arxiv.org/pdf/2612.36946v1#page=6)

### 실제 로봇에서 확인한 범위

실물 실험에서는 reasoning effort를 High로 설정한 GPT-6.3 Astra가 오프라인에서 작업 명세를 작성했다. 별도의 시각 마커를 붙이지 않은 Astribot S1에서 충전기를 꽂고 병뚜껑을 열고 이어폰을 케이스에 넣을 때는 왼쪽 손목 카메라를 썼다. 탁구공을 튀기거나 회전판 위에서 움직이는 공을 상자로 옮길 때는 머리 카메라를 썼다. 다섯 작업을 완료한 장면이 제시됐다. 작업별 반복 횟수와 실물 성공률, 실제 로봇에서 외란 보상을 끄고 켠 비교는 보고되지 않았다. [§4.3과 Fig. 7](https://arxiv.org/pdf/2612.36946v1#page=8)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

움직이는 물체를 다룰 때 참고할 설계는 물체를 따라 바뀌는 정렬 목표와 다음 명령을 실행하는 동안 생길 변화를 예측하는 외란 추정치를 분리한 점이다.

**한계(저자).** 과제마다 오프라인 계획과 시험에 1~3시간이 걸린다. 핀이 걸리면 미리 정한 절차로 다시 시도할 수 있지만, 운반 중 물체를 떨어뜨려 남은 작업 순서 자체를 바꿔야 할 때는 실행 중에 새 순서를 짜지 못한다. [§5](https://arxiv.org/pdf/2612.36946v1#page=8)

**확인 제안.** 같은 경로와 지연 조건에서 실제 영상 검출 좌표와 정확한 투영 좌표를 각각 입력하고 DOB를 켜고 끄면서 파지 실패 횟수를 비교하면 검출 오차가 있을 때 보상 효과가 얼마나 남는지 확인할 수 있다.

### 관련 논문

- [Tripwire가 실행 중인 policy를 멈추고 agent에게 다음 판단을 맡기는 방식](/paper/p/2611.27182/)
- [역기구학 해를 찾은 탓에 고정된 제어기가 유용한 재시도를 건너뛴 사례](/paper/p/2612.32182/)
