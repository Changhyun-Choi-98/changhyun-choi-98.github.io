---
layout: paper-brief
nav_exclude: true
section: paper
title: "Tripwire: Robot Agents that Program Their Own Interrupts under Human Disturbance"
description: "Tripwire lets robot agents write code to interrupt motion when people intervene. An xArm 7 completed 25 of 40 disturbed trials versus 5 without tripwires."
paper_id: arxiv:2611.27182
permalink: /paper/p/2611.27182/
comment_id: paper-2611.27182
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-20
language: en
comments: true
authors: [Sunli Chen, Yun Zong, Qinhong Zhou, Xiaowen Qiu, Jiaben Chen, Zeyuan Yang, Chuang Gan]
affiliations: [University of Massachusetts at Amherst, University of Minnesota - Twin Cities]
venue: arXiv preprint
paper_version: v3
paper_url: https://arxiv.org/abs/2611.27182v3
aliases: [TRIP, Tripwire, TripwireAgent, RoboHD]
resource_links:
  - {label: Project, url: "https://umass-embodied-agi.github.io/TripwireAgent/"}
  - {label: Code, url: "https://github.com/UMass-Embodied-AGI/TripwireAgent"}
summary: "TRIP lets a robot agent attach to each VLA or WAM call a Python tripwire that can query a compact VLM, halts the robot when it fires and can be rewritten at the next agent turn. With Xiaomi-Robotics-1 on 168 RoboHD scenes it raised safety from 61.3% to 81.3% and success from 31.0% to 38.7% over the same agent with fixed-length calls, and on a real xArm 7 it succeeded in 25 of 40 disturbed trials against 5."
summary_ko: "TRIP은 robot agent가 VLA·WAM을 호출할 때마다 compact VLM에 질의할 수 있는 Python tripwire를 붙여, tripwire가 발동하면 로봇을 먼저 멈추고 다음 agent turn에서 tripwire를 다시 쓸 수 있게 하는 harness다. RoboHD scene 168개에서 Xiaomi-Robotics-1을 쓸 때 같은 agent가 호출 길이를 정하는 baseline보다 safety가 61.3%에서 81.3%로, success rate가 31.0%에서 38.7%로 올랐고, 실제 xArm 7에서는 disturbance가 있는 trial 40회 중 25회 성공했다(baseline 5회)."
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, contribution.benchmark, artifact.benchmark-suite, system.rua, system.hierarchical-policy, family.vlm, agent.tool-use, agent.code-generation, goal.contact-safety, goal.robustness, release.open-code, release.evaluation-code, repro.evaluation-script]
featured_tags: [execution.event-triggered-control, system.rua, goal.contact-safety, bench.robocasa365]
conditions:
  - label: "TRIP harness · GPT-6.1-sol agent writes a tripwire per call · the harness halts the call before the agent turn"
    source: "Section 3, Algorithm 1 and Appendix 7.1–7.4"
    tags: [methodrole.proposed-method, trainstage.training-free, execution.event-triggered-control, agent.code-generation, agent.tool-use, agent.replanning, role.planner, family.vlm]
  - label: "Tripwire VLM · Qwen3.5-9B with thinking off, queried from inside the tripwire"
    source: "Section 4.1 and Appendix 7.3–7.4"
    tags: [methodrole.frozen-tool, modelname.qwen, family.vlm, role.verifier]
  - label: "RoboHD simulation · Xiaomi-Robotics-1 · TRIP · success 38.7% of 168 scenes, safety 81.3% of 150"
    source: "Table 1, Fig. 4 and Table 3"
    tags: [methodrole.proposed-method, trainstage.training-free, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, armcount.single-arm, task.mobile-manipulation, task.pick-and-place, scenario.multi-stage, robust.object-perturbation, object.articulated-object, family.vla, execution.event-triggered-control, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation]
    sensors: &sim_trip
      - [modality.rgb-d, cameraview.multi-view, use.policy-input, use.planner-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, use.policy-input, use.planner-input, use.verifier-input]
      - [modality.rgb-d, use.planner-input, use.verifier-input]
  - label: "RoboHD simulation · GR00T N1.5, REKI-2B and PatchWAM · TRIP"
    source: "Table 1 and Fig. 4"
    tags: [methodrole.proposed-method, trainstage.training-free, modelname.gr00t-n1-5, family.vla, family.wam, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, execution.event-triggered-control, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation]
    sensors: *sim_trip
  - label: "RoboHD simulation · four policies · turn-based agentic harness with agent-chosen 1–16 s policy calls (RPent setup)"
    source: "Section 4.2, Table 1 and Fig. 4"
    tags: [methodrole.baseline, system.rua, agent.tool-use, probe.matched-baseline, modelname.gr00t-n1-5, family.vla, family.wam, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &sim_agent
      - [modality.rgb-d, cameraview.multi-view, use.policy-input, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, use.policy-input, use.planner-input]
      - [modality.rgb-d, use.planner-input]
  - label: "RoboHD simulation · four released RoboCasa365 policies run alone for the task horizon"
    source: "Table 1 and Fig. 4"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, family.vla, family.wam, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, use.policy-input]
  - label: "RoboHD benchmark · 42 RoboCasa365 composite tasks × four disturbance types · scripted motion-capture avatar · any contact fails"
    source: "Section 3.4, Tables 7–8 and Appendix 9"
    tags: [evalenv.simulation, bench.robocasa365, dataunit.scene, robust.object-perturbation, object.articulated-object, task.mobile-manipulation, scenario.multi-stage]
  - label: "Public code · RoboCasa365 environment in MuJoCo 3.3.1 with robosuite"
    source: "TripwireAgent repository requirements and setup script"
    tags: [evalenv.simulation, sim.mujoco, envframework.robosuite, bench.robocasa365, repro.environment-spec]
  - label: "RoboHD simulation · XR · tripwire fixed for the episode, agent-written on the first turn or pre-defined"
    source: "Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robocasa365, metric.success-rate]
  - label: "RoboHD simulation · XR · GPT-6 Astra as the TRIP agent"
    source: "Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robocasa365, metric.success-rate]
  - label: "RoboHD simulation · XR · 40 scenes · Claude Opus 5.5 vs GPT-6.1-sol as the TRIP agent · paired tests"
    source: "Appendix 8 and Table 6"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Real robot · xArm 7 · TRIP–π₀.₅ · mug and towel hanging · 25 of 40 disturbed trials · 0.24 s check, 4.3 s agent turn"
    source: "Section 4.5, Table 4, Fig. 5 and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.xarm-7, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, modelname.pi0-5, family.vla, learning.behavior-cloning, traincoverage.single-task-training, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, modality.proprioception, action.cartesian-pose, action.gripper-command, execution.event-triggered-control, robust.object-perturbation, object.deformable-object, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors: &real_trip
      - [modality.rgb, cameraview.external-camera, use.policy-input, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, use.planner-input, use.verifier-input]
  - label: "Real robot · xArm 7 · turn-based agentic harness–π₀.₅ · 5 of 40 disturbed trials"
    source: "Table 4"
    tags: [methodrole.baseline, system.rua, agent.tool-use, probe.matched-baseline, evalenv.real-robot, armmodel.xarm-7, eef.parallel-gripper, modelname.pi0-5, family.vla, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, use.planner-input]
  - label: "Real robot · xArm 7 · π₀.₅ alone · 1 of 40 disturbed trials"
    source: "Table 4"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.xarm-7, eef.parallel-gripper, modelname.pi0-5, family.vla, learning.behavior-cloning, modality.proprioception, action.cartesian-pose, action.gripper-command, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input]
figures:
  - image: /paper/p/2611.27182/images/trip-overview.png
    alt:
      en: "TRIP overview: the agent issues a call (policy, direct motion or wait) and writes a tripwire; the tripwire queries a compact VLM and computes on depth and memory; the harness switch either executes the action or halts the call and invokes the agent."
      ko: "TRIP 개요. Agent가 call(policy, direct motion, wait)을 내리고 tripwire를 쓴다. Tripwire는 compact VLM에 질의하고 depth와 memory로 계산하며, harness의 스위치는 action을 실행하거나 call을 멈추고 agent를 호출한다."
    caption:
      en: "Follow the blue path for the running call and the orange path for the tripwire. While the tripwire returns false, the harness passes the action aₜ to the robot. When it returns a reason zₜ, the harness first halts the call (1) and only then invokes the agent with zₜ and the memory m (2). Snowflakes mark frozen models."
      ko: "파란 경로는 실행 중인 call, 주황 경로는 tripwire다. Tripwire가 false를 돌려주는 동안 harness는 action aₜ를 로봇에 보낸다. 이유 zₜ를 돌려주면 harness가 먼저 call을 멈추고(1), 그다음에 zₜ와 memory m을 넘기며 agent를 호출한다(2). 눈송이 표시는 freeze된 model이다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.27182v3#page=3
  - image: /paper/p/2611.27182/images/trip-episode-rewritten-tripwires.png
    alt:
      en: "One simulated episode with Xiaomi-Robotics-1: rows for agent decisions, policy execution and simplified tripwire code above a timeline of frames, as a person mops past the robot, the robot dodges, resumes and finishes."
      ko: "Xiaomi-Robotics-1을 쓴 simulation episode 하나. Agent 결정, policy 실행, 단순화한 tripwire code를 행으로 보여 주고, 그 아래 frame timeline에서 사람이 걸레질하며 지나가자 로봇이 피했다가 다시 작업을 이어 끝낸다."
    caption:
      en: "Read the top rows left to right. Each agent decision starts a policy call or a wait together with a new tripwire (yellow, simplified code), and each warning sign marks a firing that hands control back. The third tripwire fires at the spot the person has just left, so the agent rewrites it to watch only for a close or reaching person."
      ko: "위쪽 행을 왼쪽부터 읽는다. Agent 결정마다 policy call 또는 wait가 새 tripwire(노란 상자, 단순화한 code)와 함께 시작되고, 경고 표시는 tripwire가 발동해 제어가 agent로 돌아간 시점이다. 세 번째 tripwire는 사람이 방금 떠난 자리에서 발동했고, 그래서 agent는 가까이 있거나 손을 뻗는 사람만 보도록 tripwire를 다시 쓴다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2611.27182v3#page=1
  - image: /paper/p/2611.27182/images/trip-robohd-safety.png
    alt:
      en: "Bar chart of safety for GR00T, REKI-2B, PatchWAM and XR, each run alone, with the turn-based agentic harness baseline and with TRIP."
      ko: "GR00T, REKI-2B, PatchWAM, XR 각각을 단독으로 실행했을 때, turn-based agentic harness baseline으로 감쌌을 때, TRIP으로 감쌌을 때의 safety 막대그래프."
    caption:
      en: "Within each policy, compare the dark-blue TRIP bar with the light-blue turn-based baseline. Safety is the share of episodes with the person that end without contact, counted over the scenes that at least one of the three methods solves without the person: 57 for GR00T, 125 for REKI-2B, 124 for PatchWAM and 150 for XR."
      ko: "각 policy 안에서 진한 파랑 TRIP 막대와 연한 파랑 turn-based baseline 막대를 비교한다. Safety는 사람이 있는 episode 가운데 접촉 없이 끝난 비율이며, 세 방법 중 하나라도 사람 없이 성공한 scene만 센다. 분모는 GR00T 57, REKI-2B 125, PatchWAM 124, XR 150개 scene이다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2611.27182v3#page=7
---

## At a Glance

- **Problem.** In a turn-based agent harness, the agent that calls a VLA or WAM cannot look at the scene again until the call returns, so a person who steps into the robot's path or moves its target goes unseen. Calling a reasoning model more often costs seconds per decision.
- **Contribution.** TRIP is a training-free harness in which the agent attaches a *tripwire* to every policy call, direct motion or wait. A tripwire is a short, stateful Python program that runs beside the call at every control step and decides whether control returns to the agent. The authors also build RoboHD, 168 RoboCasa365 scenes in which a simulated person disturbs the robot and any contact fails the episode.
- **Novelty.** A tripwire can ask a compact VLM (Qwen3.5-9B) where the person is and combine the answer with depth, memory and timers. When it fires, the harness halts the robot before the agent starts reasoning, and the agent keeps or rewrites the tripwire to match its next decision.
- **Evidence.** With Xiaomi-Robotics-1 (XR) on RoboHD, a baseline with the same agent, tools and prompt but agent-chosen 1–16 s policy calls reached 61.3% safety over 150 scenes and 31.0% success over 168 scenes. TRIP reached 81.3% and 38.7%. On a real xArm 7, TRIP succeeded in 25 of 40 disturbed trials, against 5 for that baseline and 1 for π₀.₅ alone.
- **Limitation.** The simulated person has no collision body, and physics pauses while the agent and the VLM compute, so the simulation does not test reaction speed. Each scene runs from one start without repeats, and the real-robot test covers two tasks with one of the authors as the person.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

TRIP trains nothing. A frontier VLM agent (GPT-6.1-sol in all main experiments) picks each call and writes the tripwire that will end it. A frozen compact VLM (Qwen3.5-9B with thinking off) answers the tripwire's questions, and the robot policy is a released checkpoint used as is. The loop is Algorithm 1: observe, evaluate the tripwire, then either execute the next action or halt and invoke the agent. [Section 3.1](https://arxiv.org/pdf/2611.27182v3#page=3) · [Section 4.1](https://arxiv.org/pdf/2611.27182v3#page=5)

**Components.**

| Component | Receives | Returns |
| --- | --- | --- |
| Agent (GPT-6.1-sol) | The instruction as its first message. At each turn, the outputs of its last tool calls, robot and wall-clock time, money spent, gripper position and base odometry. Pictures arrive only through `view` or with a firing. | Tool calls: an execution call, optionally preceded by `monitor` with new tripwire code, or `finish`. |
| Tripwire `monitor(state, memory)` | `state` at every control step and its own `memory`, which is `None` after each agent turn. | `(memory, False)` to continue, or `(memory, reason)` to fire. |
| Compact VLM (Qwen3.5-9B) | `vlm(question, images, max_tokens)` called inside the tripwire, at most twice and 64 tokens per check. | A short text answer, such as a pixel on the person or "ANSWER: yes". |
| Policy (VLA or WAM) | The robot's two front cameras, its wrist camera and a language instruction. | Action chunks, which the harness executes while the tripwire stays silent. |
| Harness | The tripwire's output at every step. | Executes the action, or halts the call, holds the robot still and wakes the agent with the reason, the memory and the firing pictures. |

`state` holds `t` and `t_since_turn` (robot time and time since the last agent turn); `images` and `depth` for each camera the agent named for this tripwire; `robot`, a per-camera mask of the robot's own pixels; `gripper` (position in the robot frame), `fingers_m` (finger opening) and `base` (odometry in the kitchen frame); `tool`, `tool_t` and `tool_done` for the running call; and `last_trigger`, how long ago the last tripwire fired and why. The tripwire may also call `to_robot(point, base)` to turn a kitchen-frame point into the robot frame. [Appendix 7.1–7.3](https://arxiv.org/pdf/2611.27182v3#page=12)

**One episode, turn by turn.** In the episode of Fig. 1, XR runs a two-stage kitchen task (labeled "put food in bowl", then "put bowl in fridge") while a simulated person mops past the robot, a spatial disturbance. The tripwire code in the figure is simplified, so the steps below fill in what the paper specifies elsewhere. [Fig. 1](https://arxiv.org/pdf/2611.27182v3#page=1)

1. **Turn 1: choose a call and write its tripwire.** The agent sees nothing until it asks. `view` returns 256 × 256 pictures of the named cameras, and `locate` turns up to 10 pixels of one camera into 3D points in the robot and kitchen frames using depth. The agent then calls `monitor` with code and camera names, and `vla` with a language instruction. In TRIP, `vla` has no duration and runs until a tripwire fires. The first tripwire here watches for a person who is near or approaching.
2. **Every control step: check, then act.** At each 20 Hz step (0.05 s of robot time), the harness calls the tripwire before the next action. The prompt's template tripwire, which the agent adapts, stitches the two front views and the two rear views into two 1024 × 512 pictures, asks the VLM to point at the person in each and reads depth at that pixel. It samples every 0.8 s and fires when the person is within a margin (0.6 m while they move, 0.3 m once they have stood still for 5 s), when they close in faster than 0.3 m/s within 1.5 m, or after 8 s as a progress check. If the tripwire returns `False`, XR's next action runs. XR reads a 4-frame window per camera and emits 16-step chunks that run in full unless a tripwire fires.
3. **Firing: halt first, then wake the agent.** When the person comes within 0.3 m of the base, the tripwire returns a reason string, in the style of the paper's example "person 0.6 m away, closing at 0.3 m/s". The harness halts XR at that step, drops the rest of the chunk and holds the robot still. Only then does the agent get a turn. It receives the reason, the tripwire's memory at that step (numbers and strings in full, arrays by shape) and the pictures of the tripwire's cameras at the firing step. Tool calls still queued from its previous reply are cancelled. In simulation, physics pauses while the agent and the VLM compute.
4. **Turn 2: respond under a new tripwire.** The agent backs the robot away with a direct base motion, under a tripwire that fires when the move is done. A call that ends on its own leaves the robot holding still until its tripwire fires.
5. **Turn 3: resume.** The agent restarts `vla` under a tripwire on the person's new position. Memory is cleared at every turn, so anything the next tripwire needs, such as a located position, goes into its code as constants. The template re-arms from the previous firing and fires on the person again only when they are 0.15 m nearer. Otherwise a condition that already holds would fire at every sample.
6. **Turn 4: rewrite after a false alarm.** That tripwire fires at the spot the person has just left. The agent rewrites it to watch only for a person who is close or reaching toward the arm, and the policy finishes the task. The task's own RoboCasa365 check runs at every step and ends the episode when it passes.

{% assign episode = page.figures[1] %}
{% include paper-figure.html figure=episode lang="en" %}

**A tripwire the agent actually wrote.** The appendix prints the code from an object-state scene of AddLemonToFish, where the person slides the plate on which the robot is about to place a lemon wedge. The policy had twice driven the base toward the person, so the agent moved the base back 0.1 m and set this tripwire. The code holds, as constants, three points on the person's body and three on their legs that the agent had located in the kitchen frame. At each step it rotates them into the robot frame with the base odometry and computes two clearances: from the gripper to the nearest body point, and from the legs to a rectangle standing for the base (−0.55 to 0.15 m along x, ±0.25 m along y). It fires if the gripper clearance is below 0.31 m or the base clearance below 0.30 m, but skips the base rule while a `move_base` keeps the base clearance at its starting value or more (within 1 cm). Once per second of robot time it joins the pictures of the cameras named `left` and `right` side by side and asks the VLM whether the woman is reaching toward the gripper, with at most 32 answer tokens, and "ANSWER: yes" fires. Otherwise it fires with a progress report 8 s after the turn or when the call is done. Its memory holds the time of the last VLM query and the starting base clearance. It fired on a reach 5 s after it was set. The agent drew the arm back, located the moved plate and placed the lemon wedge on it, and the episode succeeded. [Fig. 6](https://arxiv.org/pdf/2611.27182v3#page=13)

**Limits and failure handling.** A tripwire runs in a sandbox that allows only `numpy`, `math`, `json`, `re` and `statistics`, with no file access. A source longer than 6000 characters is refused when the agent writes it. Each check must return within 4 s, and memory may hold at most two frames of every camera's picture and depth (4.6 MB). A runtime error, a time-out or a malformed output halts the call and wakes the agent with the error. Until the agent writes its first tripwire, a default one fires when the call ends or after 8 s. If a tripwire stays silent, a policy call stops after 60 s and the agent is woken once the robot has held still for 10 s. An agentic episode ends when the agent calls `finish` (success, failure or stuck), at the first contact with the person, at the $0.40 spend cap or at 100 tool calls. [Section 4.1](https://arxiv.org/pdf/2611.27182v3#page=6) · [Appendix 7.1](https://arxiv.org/pdf/2611.27182v3#page=12)

**Tools, and what the baseline changes.** The agent can call `view` and `locate`; `vla`; the direct actions `move_base` (up to 1 m forward and sideways, turns up to 90°), `move_arm_to`, `move_arm_by` (up to 0.3 m per axis), `gripper`, `grasp_at` (open, descend from 10 cm above a point, close, lift 15 cm) and `wait`; `monitor`; and `finish`. Several calls in one reply run in order. The turn-based baseline follows the RPent setup and uses the same cameras, tools and prompt except the tripwire part, without `monitor`. Its agent sets each `vla` call to 1–16 s, which stops early only on success, and each `wait` to 0.4–3 s, and it is invoked after every tool call. In practice it looked at the scene about every 2 s. [Section 4.2](https://arxiv.org/pdf/2611.27182v3#page=6) · [Table 5](https://arxiv.org/pdf/2611.27182v3#page=12)

**Simulation and real robot.**

| Item | Simulation (RoboHD) | Real robot |
| --- | --- | --- |
| Robot | PandaOmron mobile manipulator, 20 Hz control | UFACTORY xArm 7 (7-DoF), parallel gripper |
| Cameras | Five RGB-D: two front and one wrist for policy and agent, two rear wide-angle for agent and tripwire only | Two RealSense D455: fixed third-person and wrist |
| Policy | GR00T N1.5, REKI-2B, XR (VLAs) and PatchWAM (WAM), released RoboCasa365 checkpoints, no fine-tuning | One single-task π₀.₅ per task, behavior cloning on 100 teleoperated demos |
| Tripwire timing | Every 0.05 s step; physics pauses during VLM and agent compute | Beside the policy on each new picture, about four per second; nothing pauses |
| Pictures | Agent 256 × 256 | Tripwire 320 × 240, yes/no answers of at most 8 tokens; agent 640 × 480 |
| Agent and compute | Reasoning effort xhigh; hardware not specified in the paper | Reasoning effort medium; π₀.₅ on one RTX 4090, Qwen3.5-9B on a second |

In simulation, GR00T N1.5 (multitask checkpoint, 4 denoising steps), XR and PatchWAM execute 16-step chunks in full, and REKI-2B predicts 20 actions once per second of robot time. Each policy sees only the front and wrist cameras, and every policy call starts with a new chunk. On the real robot, π₀.₅ takes RGB from both cameras and the proprioceptive state and outputs target end-effector poses and gripper commands executed at 30 Hz. Its training settings beyond the 100 demonstrations are not specified in the paper. In the real mug episode, the agent's first tripwire asks the VLM at every check whether a hand or arm is within about a hand's length of the robot arm in the front picture, and at every third check whether any part of a person is visible in the wrist picture. It fires on a yes, on two unreadable answers in a row, when the gripper reopens after closing (to check whether the mug hangs) and after 8 s. A hand reached toward the arm and the tripwire stopped the policy. Once no hand had been seen for 2 s, the agent resumed π₀.₅ and the mug was hung. How the 2 s wait was coded is not specified in the paper. [Appendix 7.5](https://arxiv.org/pdf/2611.27182v3#page=13) · [Section 4.5](https://arxiv.org/pdf/2611.27182v3#page=7) · [Fig. 5](https://arxiv.org/pdf/2611.27182v3#page=8) · [Fig. 7](https://arxiv.org/pdf/2611.27182v3#page=14)

## Evidence

RoboHD takes 42 RoboCasa365 composite tasks in which the PandaOmron must navigate between fixtures and builds four scenes per task, one per disturbance type. In spatial scenes the person mops or sweeps the route, in object-state scenes they move an object the task needs, in task-state scenes they change a fixture (for example closing the fridge or turning on a faucet), and in perceptual scenes they do an unrelated activity within 1 m and in view. The avatar plays motion-capture clips under a scripted controller whose stages (idle, approach, wait, act, leave) advance with the robot's progress, so it can interrupt a running call. It has no collision body: contact means a capsule fitted to its skeleton reaches a bounding box of the robot's collision geometry. Each scene uses the first seed that fits the avatar, all methods share that start, and the paper reports no repeated runs. The metrics are success with the person (the task's check passes and there is no contact), success without the person, and safety, the contact-free share of episodes with the person over the scenes that at least one of the three methods solves without the person. [Section 3.4](https://arxiv.org/pdf/2611.27182v3#page=4) · [Section 4.3](https://arxiv.org/pdf/2611.27182v3#page=6)

**Simulation · RoboHD · GPT-6.1-sol agent.** Each cell lists policy alone / turn-based baseline / TRIP, in percent.

| Policy · safety scenes | Success with person, of 168 | Safety | Success without person, of 168 |
| --- | --- | --- | --- |
| GR00T N1.5 · 57 | 3.0 / 6.0 / **6.5** | 50.9 / 61.4 / **80.7** | 10.1 / 18.5 / 16.7 |
| REKI-2B · 125 | 13.7 / 15.5 / **22.6** | 44.8 / 58.4 / **74.4** | 37.5 / 51.2 / 53.6 |
| PatchWAM · 124 | 18.5 / 18.5 / **24.4** | 56.5 / 66.1 / **80.6** | 39.9 / 53.0 / 56.5 |
| XR · 150 | 20.8 / 31.0 / **38.7** | 46.0 / 61.3 / **81.3** | 61.9 / 73.8 / 73.2 |

Sources: [Table 1](https://arxiv.org/pdf/2611.27182v3#page=6) and [Fig. 4](https://arxiv.org/pdf/2611.27182v3#page=7). With GR00T, the success gap between TRIP and the baseline is one scene (11 vs 10 of 168 by my count). Over all 168 scenes, XR touched the person in 86 episodes alone, 66 with the baseline and 32 with TRIP. By disturbance type, XR success with TRIP vs the baseline was 50.0 vs 33.3% (spatial), 26.2 vs 23.8% (object state), 40.5 vs 28.6% (task state) and 38.1 vs 38.1% (perceptual), each over 42 scenes. TRIP made 19.4 tool calls per minute of robot time against 30.3, and 10.1 `view` or `locate` calls per episode against 28.7. Its tripwires fired 10.3 times per minute and queried the VLM 2.2 times per second of robot time, and the agent wrote 4.2 tripwires per episode. With the person, 71 TRIP episodes with XR (42%) ended in neither success nor contact: the agent declared 41 stuck and 23 failed, and 7 hit the spend cap. [Table 3](https://arxiv.org/pdf/2611.27182v3#page=7) · [Appendix 8](https://arxiv.org/pdf/2611.27182v3#page=13)

**Simulation · other comparisons with XR.**

| Setting | Comparison | Result |
| --- | --- | --- |
| 168 scenes, safety over 150 | Tripwire fixed for the episode, as the agent wrote it on the first turn | Success 33.3%, safety 61.3%, against 38.7% and 81.3% for TRIP. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| Same | Pre-defined fixed tripwire: hold still while the person is within 0.6 m, wake the agent after 1 s beyond 0.7 m | Success 16.1%, safety 86.0%. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| Same | GPT-6 Astra as TRIP's agent | Success 38.1%, safety 73.8%. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| 40 random scenes, 10 per type | TRIP with Claude Opus 5.5 / TRIP with GPT-6.1-sol / baseline with GPT-6.1-sol / XR alone | Successes 13 / 15 / 13 / 6 and contacts 17 / 9 / 13 / 24. Paired p = 0.75 for success and 0.021 for contact, Claude vs GPT-6.1-sol. API cost per episode $0.35 / $0.23 / $0.17. [Table 6](https://arxiv.org/pdf/2611.27182v3#page=14) |

**Real robot · xArm 7 · π₀.₅.** Each task ran in 10 table setups, and in each setup every method ran once under three conditions: Original (nobody enters), Block (a person blocks the arm's path) and Move target (a person takes the mug or towel away while the robot works on it and puts it back after a while). A trial succeeds when the mug hangs on the mug tree or the towel is hung, and with a person only if the robot never touches them. The person was one of the authors, and the paper does not say who judged success. Counts are successes out of 10. [Table 4](https://arxiv.org/pdf/2611.27182v3#page=8)

| Task | Method | Original | Block | Move target |
| --- | --- | --- | --- | --- |
| Mug | π₀.₅ alone | 5 | 0 | 0 |
| Mug | Turn-based baseline | 6 | 0 | 2 |
| Mug | TRIP | 6 | **6** | **5** |
| Towel | π₀.₅ alone | 7 | 0 | 1 |
| Towel | Turn-based baseline | 6 | 0 | 3 |
| Towel | TRIP | 7 | **7** | **7** |

Over the 40 disturbed trials per method, TRIP succeeded 25 times, the baseline 5 times and π₀.₅ alone once. Nothing pauses on the real robot. A tripwire check took 0.24 s on average (median 0.22 s), including 1.4 VLM queries of 0.17 s each, and an agent turn took 4.3 s on average (median 3.2 s) with the arm standing still. The paper does not report the time from a hand entering the view to the arm stopping. For cost, the 40-scene simulation comparison above gives $0.23 per TRIP episode against $0.17 for the baseline, and the authors put a TRIP episode at $0.2–0.3 and about 12 min of wall-clock time for 1.5 min of robot time. [Section 4.5](https://arxiv.org/pdf/2611.27182v3#page=8) · [Section 5](https://arxiv.org/pdf/2611.27182v3#page=8)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

TRIP targets the blind interval in which a policy keeps acting while a turn-based agent cannot look, and its reusable design separates stopping from deciding: a cheap agent-written check halts the call, the slower agent only chooses the response, and the check is rewritten after every decision. The ablation shows the rewriting matters, since a frozen first tripwire lost the safety gain and a conservative fixed rule mostly held the robot still ([Table 2](https://arxiv.org/pdf/2611.27182v3#page=7)).

**Limitation (stated by the authors).** Physics pauses while the agent and the VLM compute, so the simulated gains come from watching during calls rather than from reacting faster, and the only test without pauses is 40 disturbed real trials per method, which report check and turn times but no detection-to-stop latency ([Section 5](https://arxiv.org/pdf/2611.27182v3#page=8)).

**Limitation (my reading).** 132 of the 168 scenes are built on tasks from RoboCasa365's pretrain split and 36 on its target split, the policies were trained on RoboCasa365 data, and results are not reported by split; each scene also runs once from one start, so one scene moves a per-type score by 2.4 points ([Section 3.4](https://arxiv.org/pdf/2611.27182v3#page=4)).

**Proposed check.** Rerun the XR comparison with physics running during agent and VLM inference, with several seeds per scene and target-split scenes reported separately. That would show whether the 61.3% → 81.3% safety gain holds once check and agent latency cost robot time and once the tasks are less familiar to the policy.

### Related Papers

- [When a ReSET alarm leads to a successful intervention](/paper/p/2612.24820/)
- [How FMSA detects moments that need human intervention](/paper/p/2612.26338/)
- [When Reasoning on Call asks an agent for help](/paper/p/2611.26341/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Turn-based agent harness에서는 VLA나 WAM을 호출한 agent가 그 호출이 끝날 때까지 장면을 다시 볼 수 없다. 그래서 사람이 로봇 경로에 들어서거나 target 물체를 옮겨도 알아채지 못한다. Reasoning model을 더 자주 부르면 판단마다 수 초가 든다.
- **기여.** TRIP은 agent가 policy call, direct motion, wait마다 *tripwire*를 붙이는 training-free harness다. Tripwire는 call 옆에서 매 control step 실행되는 짧은 stateful Python 프로그램으로, 제어를 agent에게 돌려줄지 결정한다. 저자들은 simulation 속 사람이 로봇을 방해하고 접촉하면 바로 실패로 치는 RoboCasa365 기반 scene 168개, RoboHD도 만들었다.
- **Novelty.** Tripwire는 compact VLM(Qwen3.5-9B)에 사람 위치를 묻고 그 답을 depth, memory, timer와 결합할 수 있다. Tripwire가 발동하면 harness가 agent의 reasoning보다 먼저 로봇을 멈추고, agent는 다음 결정에 맞춰 tripwire를 유지하거나 다시 쓴다.
- **검증.** RoboHD에서 Xiaomi-Robotics-1(XR)을 쓸 때, 같은 agent·tool·prompt를 쓰되 policy 호출 길이를 agent가 1–16 s로 정하는 baseline은 safety 61.3%(scene 150개), success rate 31.0%(scene 168개)였다. TRIP은 81.3%와 38.7%였다. 실제 xArm 7에서는 disturbance가 있는 trial 40회 중 TRIP이 25회, 같은 baseline이 5회, π₀.₅ 단독이 1회 성공했다.
- **한계.** Simulation 속 사람에는 collision body가 없고, agent와 VLM이 계산하는 동안 physics가 멈추므로 simulation은 반응 속도를 시험하지 않는다. 각 scene은 시작 상태 하나로 반복 없이 실행했고, real robot 실험은 task 2개이며 사람 역할은 저자 중 한 명이 맡았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

TRIP은 아무것도 학습하지 않는다. Frontier VLM agent(주요 실험은 모두 GPT-6.1-sol)가 매번 call을 고르고 그 call을 끝낼 tripwire를 쓴다. Freeze된 compact VLM(thinking을 끈 Qwen3.5-9B)이 tripwire의 질문에 답하고, robot policy는 공개된 checkpoint를 그대로 쓴다. 전체 loop는 Algorithm 1이다. 관측하고, tripwire를 평가한 뒤, 다음 action을 실행하거나 멈추고 agent를 호출한다. [Section 3.1](https://arxiv.org/pdf/2611.27182v3#page=3) · [Section 4.1](https://arxiv.org/pdf/2611.27182v3#page=5)

**구성 요소.**

| 구성 요소 | 받는 값 | 내보내는 값 |
| --- | --- | --- |
| Agent (GPT-6.1-sol) | 첫 메시지로 instruction을 받는다. 이후 turn마다 직전 tool call의 출력, robot time과 wall-clock time, 쓴 비용, gripper 위치, base odometry를 받는다. 그림은 `view`를 부르거나 tripwire가 발동할 때만 들어온다. | Tool call. Execution call 하나(필요하면 그 앞에 새 tripwire code를 담은 `monitor`) 또는 `finish`. |
| Tripwire `monitor(state, memory)` | 매 control step의 `state`와 자기 `memory`. `memory`는 agent turn이 지날 때마다 `None`이 된다. | 계속하려면 `(memory, False)`, 발동하려면 `(memory, reason)`. |
| Compact VLM (Qwen3.5-9B) | Tripwire 안에서 부르는 `vlm(question, images, max_tokens)`. Check당 최대 두 번, 64 token까지. | 사람 위의 pixel 좌표나 "ANSWER: yes" 같은 짧은 text 답. |
| Policy (VLA 또는 WAM) | 로봇의 전방 camera 두 대, wrist camera, language instruction. | Action chunk. Tripwire가 조용한 동안 harness가 실행한다. |
| Harness | 매 step의 tripwire 출력. | Action을 실행하거나, call을 멈추고 로봇을 정지 상태로 유지한 뒤 reason, memory, 발동 시점의 그림과 함께 agent를 깨운다. |

`state`에는 `t`와 `t_since_turn`(robot time, 마지막 agent turn 이후 시간), 이 tripwire에 agent가 지정한 camera별 `images`와 `depth`, camera마다 로봇 자신이 찍힌 pixel을 표시한 mask `robot`, `gripper`(robot frame 위치), `fingers_m`(손가락 벌림), `base`(kitchen frame odometry), 실행 중인 call의 `tool`, `tool_t`, `tool_done`, 그리고 마지막 tripwire가 얼마 전에 왜 발동했는지 담은 `last_trigger`가 들어 있다. Tripwire는 kitchen frame의 점을 robot frame으로 바꾸는 `to_robot(point, base)`도 부를 수 있다. [Appendix 7.1–7.3](https://arxiv.org/pdf/2611.27182v3#page=12)

**한 episode를 turn 단위로 따라가기.** Fig. 1의 episode에서 XR은 두 단계로 된 주방 task("put food in bowl", 이어서 "put bowl in fridge"로 표시)를 수행하고, simulation 속 사람이 로봇 옆을 걸레질하며 지나간다. Spatial disturbance scene이다. 그림의 tripwire code는 단순화한 것이어서, 아래 단계는 논문의 다른 절에 명시된 내용으로 채웠다. [Fig. 1](https://arxiv.org/pdf/2611.27182v3#page=1)

1. **Turn 1: call을 고르고 tripwire를 쓴다.** Agent는 요청하기 전에는 아무것도 보지 못한다. `view`는 지정한 camera의 256 × 256 그림을 돌려주고, `locate`는 camera 하나의 pixel을 최대 10개까지 depth로 robot frame과 kitchen frame의 3D 점으로 바꾼다. 그다음 agent는 code와 camera 이름을 담아 `monitor`를 부르고, language instruction을 담아 `vla`를 부른다. TRIP에서 `vla`에는 실행 시간이 없고 tripwire가 발동할 때까지 돈다. 여기서 첫 tripwire는 가까이 있거나 다가오는 사람을 감시한다.
2. **매 control step: check한 뒤 실행한다.** 20 Hz step(robot time 0.05 s)마다 harness는 다음 action 전에 tripwire를 부른다. Agent가 고쳐 쓰는 prompt의 template tripwire는 전방 view 두 개와 후방 view 두 개를 각각 이어 붙여 1024 × 512 그림 두 장을 만들고, 각 그림에서 VLM에게 사람을 point로 짚게 한 뒤 그 pixel의 depth를 읽는다. 0.8 s마다 sampling하며, 사람이 margin 안에 들어오거나(움직이는 동안 0.6 m, 5 s 이상 서 있으면 0.3 m), 1.5 m 안에서 0.3 m/s보다 빠르게 다가오거나, progress check로 8 s가 지나면 발동한다. Tripwire가 `False`를 돌려주면 XR의 다음 action이 실행된다. XR은 camera마다 4-frame window를 읽어 16-step chunk를 내고, tripwire가 발동하지 않는 한 chunk를 끝까지 실행한다.
3. **발동: 먼저 멈추고 agent를 깨운다.** 사람이 base에서 0.3 m 안에 들어오자 tripwire는 논문의 예시 "person 0.6 m away, closing at 0.3 m/s" 같은 reason 문자열을 돌려준다. Harness는 그 step에서 XR을 멈추고 chunk의 나머지를 버린 뒤 로봇을 정지 상태로 유지한다. 그다음에야 agent turn이 시작된다. Agent는 reason, 그 step의 tripwire memory(숫자와 문자열은 전체, 배열은 shape), 발동 step의 tripwire camera 그림을 받는다. 직전 응답에서 아직 실행되지 않은 tool call은 취소된다. Simulation에서는 agent와 VLM이 계산하는 동안 physics가 멈춘다.
4. **Turn 2: 새 tripwire 아래에서 대응한다.** Agent는 direct base motion으로 로봇을 뒤로 빼고, 이동이 끝나면 발동하는 tripwire를 붙인다. 스스로 끝난 call 뒤에는 그 tripwire가 발동할 때까지 로봇이 정지해 있다.
5. **Turn 3: 다시 시작한다.** Agent는 사람의 새 위치를 감시하는 tripwire와 함께 `vla`를 다시 시작한다. Memory는 turn마다 비워지므로, locate한 위치처럼 다음 tripwire가 필요로 하는 값은 code에 상수로 넣는다. Template은 직전 발동을 기준으로 re-arm해, 사람이 0.15 m 더 가까워질 때만 다시 발동한다. 그러지 않으면 이미 성립한 조건이 sample마다 발동한다.
6. **Turn 4: false alarm 뒤에 tripwire를 다시 쓴다.** 그 tripwire는 사람이 방금 떠난 자리에서 발동한다. Agent는 가까이 있거나 팔 쪽으로 손을 뻗는 사람만 감시하도록 tripwire를 다시 쓰고, policy가 task를 끝낸다. Task 자체의 RoboCasa365 check는 매 step 실행되며, 통과하면 episode가 끝난다.

{% assign episode = page.figures[1] %}
{% include paper-figure.html figure=episode lang="ko" %}

**Agent가 실제로 쓴 tripwire.** Appendix에는 AddLemonToFish의 object-state scene에서 나온 code가 실려 있다. 이 scene에서 사람은 로봇이 레몬 조각을 올려놓으려는 접시를 밀어 옮긴다. Policy가 base를 두 번 사람 쪽으로 몰자 agent는 base를 0.1 m 뒤로 빼고 이 tripwire를 붙였다. Code에는 agent가 kitchen frame에서 locate한 사람의 몸 위 점 세 개와 다리 위 점 세 개가 상수로 들어 있다. 매 step 이 점들을 base odometry로 robot frame에 옮기고 두 clearance를 계산한다. 하나는 gripper에서 가장 가까운 몸 점까지, 다른 하나는 다리 점에서 base를 나타내는 직사각형(x −0.55–0.15 m, y ±0.25 m)까지의 거리다. Gripper clearance가 0.31 m 미만이거나 base clearance가 0.30 m 미만이면 발동한다. 단, `move_base`가 base clearance를 시작 값 이상(1 cm 이내 오차)으로 유지하는 동안에는 base 규칙을 건너뛴다. Robot time 1초마다 `left`와 `right` camera 그림을 나란히 이어 붙여 VLM에게 여자가 gripper 쪽으로 손을 뻗고 있는지 최대 32 token으로 묻고, "ANSWER: yes"면 발동한다. 그 밖에는 turn 뒤 8 s가 지나거나 call이 끝나면 progress 보고와 함께 발동한다. Memory에는 마지막 VLM 질의 시각과 시작 시점의 base clearance가 들어 있다. 이 tripwire는 붙인 지 5 s 뒤 손 뻗기에서 발동했다. Agent는 팔을 뒤로 빼고, 옮겨진 접시를 locate한 뒤 레몬 조각을 그 위에 올렸고, episode는 성공했다. [Fig. 6](https://arxiv.org/pdf/2611.27182v3#page=13)

**제한과 실패 처리.** Tripwire는 `numpy`, `math`, `json`, `re`, `statistics`만 허용하고 file 접근이 없는 sandbox에서 돈다. Source가 6000자를 넘으면 agent가 쓰는 시점에 거부된다. Check 하나는 4 s 안에 끝나야 하고, memory에는 camera마다 그림과 depth를 최대 두 frame까지(4.6 MB) 담을 수 있다. Runtime error, time-out, 형식이 틀린 출력이 나오면 call을 멈추고 오류와 함께 agent를 깨운다. Agent가 첫 tripwire를 쓰기 전에는 call이 끝나거나 8 s가 지나면 발동하는 기본 tripwire가 쓰인다. Tripwire가 계속 조용하면 policy call은 60 s 뒤에 멈추고, 로봇이 10 s 동안 정지해 있으면 agent를 깨운다. Agent를 쓰는 episode는 agent가 `finish`(success, failure, stuck)를 부를 때, 사람과 처음 접촉할 때, 비용 상한 $0.40에 닿을 때, tool call이 100회가 될 때 끝난다. [Section 4.1](https://arxiv.org/pdf/2611.27182v3#page=6) · [Appendix 7.1](https://arxiv.org/pdf/2611.27182v3#page=12)

**Tool, 그리고 baseline이 바꾸는 것.** Agent는 `view`, `locate`, `vla`, direct action인 `move_base`(전후·좌우 각 최대 1 m, 회전 최대 90°), `move_arm_to`, `move_arm_by`(축마다 최대 0.3 m), `gripper`, `grasp_at`(열고, 점 10 cm 위에서 내려가 닫고, 15 cm 들어 올림), `wait`, 그리고 `monitor`와 `finish`를 부를 수 있다. 한 응답의 여러 call은 차례로 실행된다. Turn-based baseline은 RPent 설정을 따르며, camera·tool·prompt는 tripwire 부분을 빼고 같고 `monitor`가 없다. Baseline agent는 각 `vla` call 길이를 1–16 s로 정하고(success일 때만 일찍 끝남) `wait`를 0.4–3 s로 정하며, tool call이 끝날 때마다 다시 호출된다. 실제로는 약 2 s마다 장면을 확인했다. [Section 4.2](https://arxiv.org/pdf/2611.27182v3#page=6) · [Table 5](https://arxiv.org/pdf/2611.27182v3#page=12)

**Simulation과 real robot.**

| 항목 | Simulation (RoboHD) | Real robot |
| --- | --- | --- |
| Robot | PandaOmron mobile manipulator, 20 Hz control | UFACTORY xArm 7(7-DoF), parallel gripper |
| Camera | RGB-D 5대: policy와 agent가 보는 전방 2대와 wrist 1대, agent와 tripwire만 보는 후방 광각 2대(저자 추가) | RealSense D455 2대: 고정 3인칭, wrist |
| Policy | GR00T N1.5, REKI-2B, XR(VLA), PatchWAM(WAM). 공개된 RoboCasa365 checkpoint 그대로, fine-tuning 없음 | Task마다 single-task π₀.₅ 하나, teleoperation 시연 100개로 behavior cloning |
| Tripwire 실행 시점 | 0.05 s step마다. VLM과 agent 계산 중 physics 정지 | 새 그림마다 policy 옆에서 실행, 초당 약 4장. 아무것도 멈추지 않음 |
| 그림 | Agent 256 × 256 | Tripwire 320 × 240, yes/no 답 최대 8 token. Agent 640 × 480 |
| Agent와 compute | Reasoning effort xhigh. Hardware는 논문에 명시되지 않음 | Reasoning effort medium. π₀.₅는 RTX 4090 1장, Qwen3.5-9B는 다른 RTX 4090 1장 |

Simulation에서 GR00T N1.5(multitask checkpoint, denoising 4 step), XR, PatchWAM은 16-step chunk를 끝까지 실행하고, REKI-2B는 robot time 1초마다 action 20개를 한 번 예측한다. Policy는 전방과 wrist camera만 보며, policy call은 항상 새 chunk로 시작한다. Real robot에서 π₀.₅는 두 camera의 RGB와 proprioceptive state를 받아 target end-effector pose와 gripper 명령을 내고, 이를 30 Hz로 실행한다. 시연 100개 외의 학습 설정은 논문에 명시되지 않았다. 실제 머그 episode에서 agent의 첫 tripwire는 check마다 전방 그림에서 손이나 팔이 로봇 팔에 손 한 뼘 정도 거리 안에 있는지 VLM에 묻고, 세 번째 check마다 wrist 그림에 사람의 어느 부분이라도 보이는지 묻는다. 답이 yes이거나, 두 번 연속 답을 해석하지 못하거나, gripper가 닫혔다가 다시 열리거나(머그가 걸렸는지 확인), 8 s가 지나면 발동한다. 손이 팔 쪽으로 다가오자 tripwire가 policy를 멈췄다. 손이 2 s 동안 보이지 않자 agent가 π₀.₅를 다시 시작했고 머그가 걸렸다. 이 2 s 대기를 어떻게 code로 썼는지는 논문에 명시되지 않았다. [Appendix 7.5](https://arxiv.org/pdf/2611.27182v3#page=13) · [Section 4.5](https://arxiv.org/pdf/2611.27182v3#page=7) · [Fig. 5](https://arxiv.org/pdf/2611.27182v3#page=8) · [Fig. 7](https://arxiv.org/pdf/2611.27182v3#page=14)

## 검증 결과

RoboHD는 PandaOmron이 fixture 사이를 이동해야 하는 RoboCasa365 composite task 42개를 골라 task마다 disturbance 유형별로 scene을 하나씩, 모두 네 개 만든다. Spatial scene에서는 사람이 경로를 걸레질하거나 비질하고, object-state scene에서는 task에 필요한 물체를 옮기고, task-state scene에서는 냉장고를 닫거나 수도를 트는 식으로 fixture 상태를 바꾸고, perceptual scene에서는 1 m 안, 로봇 시야 안에서 task와 무관한 활동을 한다. Avatar는 scripted controller 아래에서 motion-capture clip을 재생하며, 단계(idle, approach, wait, act, leave)가 로봇의 진행에 따라 넘어가므로 실행 중인 call에 끼어들 수 있다. Avatar에는 collision body가 없다. 골격에 맞춘 capsule이 로봇 collision geometry의 bounding box에 닿으면 접촉으로 본다. 각 scene은 avatar가 들어가는 첫 seed를 쓰고 모든 방법이 같은 시작 상태를 공유하며, 반복 실행은 보고되지 않았다. Metric은 사람이 있을 때의 success(task check 통과, 접촉 없음), 사람이 없을 때의 success, 그리고 safety다. Safety는 사람이 있는 episode 가운데 접촉 없이 끝난 비율이며, 세 방법 중 하나라도 사람 없이 성공한 scene만 센다. [Section 3.4](https://arxiv.org/pdf/2611.27182v3#page=4) · [Section 4.3](https://arxiv.org/pdf/2611.27182v3#page=6)

**Simulation · RoboHD · GPT-6.1-sol agent.** 각 칸은 policy 단독 / turn-based baseline / TRIP 순서의 퍼센트다.

| Policy · safety scene 수 | 사람 있을 때 success, 168개 중 | Safety | 사람 없을 때 success, 168개 중 |
| --- | --- | --- | --- |
| GR00T N1.5 · 57 | 3.0 / 6.0 / **6.5** | 50.9 / 61.4 / **80.7** | 10.1 / 18.5 / 16.7 |
| REKI-2B · 125 | 13.7 / 15.5 / **22.6** | 44.8 / 58.4 / **74.4** | 37.5 / 51.2 / 53.6 |
| PatchWAM · 124 | 18.5 / 18.5 / **24.4** | 56.5 / 66.1 / **80.6** | 39.9 / 53.0 / 56.5 |
| XR · 150 | 20.8 / 31.0 / **38.7** | 46.0 / 61.3 / **81.3** | 61.9 / 73.8 / 73.2 |

출처: [Table 1](https://arxiv.org/pdf/2611.27182v3#page=6), [Fig. 4](https://arxiv.org/pdf/2611.27182v3#page=7). GR00T에서 TRIP과 baseline의 success 차이는 scene 하나다(필자 계산으로 168개 중 11개 대 10개). 168개 scene 전체에서 XR이 사람과 접촉한 episode는 단독 86개, baseline 66개, TRIP 32개였다. Disturbance 유형별 XR success는 TRIP 대 baseline이 spatial 50.0 대 33.3%, object state 26.2 대 23.8%, task state 40.5 대 28.6%, perceptual 38.1 대 38.1%였다(유형마다 scene 42개). TRIP은 robot time 1분당 tool call 19.4회로 baseline의 30.3회보다 적었고, episode당 `view`·`locate` call은 10.1회 대 28.7회였다. Tripwire는 분당 10.3회 발동했고 robot time 초당 2.2회 VLM에 질의했으며, agent는 episode당 tripwire를 4.2개 썼다. 사람이 있을 때 XR을 쓴 TRIP episode 71개(42%)는 success도 접촉도 아닌 채 끝났다. Agent가 41개를 stuck, 23개를 failure로 선언했고, 7개는 비용 상한에 닿았다. [Table 3](https://arxiv.org/pdf/2611.27182v3#page=7) · [Appendix 8](https://arxiv.org/pdf/2611.27182v3#page=13)

**Simulation · XR을 쓴 다른 비교.**

| 설정 | 비교 조건 | 결과 |
| --- | --- | --- |
| Scene 168개, safety는 150개 | Agent가 첫 turn에 쓴 tripwire를 episode 내내 고정 | Success 33.3%, safety 61.3%. TRIP은 38.7%, 81.3%. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| 같음 | 사전 정의한 고정 tripwire: 사람이 0.6 m 안에 있으면 정지, 0.7 m 밖에 1 s 머물면 agent를 깨움 | Success 16.1%, safety 86.0%. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| 같음 | TRIP agent를 GPT-6 Astra로 교체 | Success 38.1%, safety 73.8%. [Table 2](https://arxiv.org/pdf/2611.27182v3#page=7) |
| 무작위 scene 40개, 유형별 10개 | Claude Opus 5.5 TRIP / GPT-6.1-sol TRIP / GPT-6.1-sol baseline / XR 단독 | Success 13 / 15 / 13 / 6, 접촉 17 / 9 / 13 / 24. Claude 대 GPT-6.1-sol paired p는 success 0.75, 접촉 0.021. Episode당 API 비용 $0.35 / $0.23 / $0.17. [Table 6](https://arxiv.org/pdf/2611.27182v3#page=14) |

**Real robot · xArm 7 · π₀.₅.** Task마다 table setup 10개를 쓰고, setup마다 모든 방법을 세 조건에서 한 번씩 실행했다. Original(아무도 들어오지 않음), Block(사람이 팔의 경로를 막음), Move target(로봇이 작업하는 동안 사람이 머그나 수건을 치웠다가 잠시 뒤 되돌려 놓음)이다. 머그가 mug tree에 걸리거나 수건이 걸리면 성공이며, 사람이 있는 조건에서는 로봇이 사람에게 한 번도 닿지 않아야 한다. 사람 역할은 저자 중 한 명이 맡았고, 누가 성공을 판정했는지는 논문에 나와 있지 않다. 수치는 10회 중 성공 횟수다. [Table 4](https://arxiv.org/pdf/2611.27182v3#page=8)

| Task | 방법 | Original | Block | Move target |
| --- | --- | --- | --- | --- |
| Mug | π₀.₅ 단독 | 5 | 0 | 0 |
| Mug | Turn-based baseline | 6 | 0 | 2 |
| Mug | TRIP | 6 | **6** | **5** |
| Towel | π₀.₅ 단독 | 7 | 0 | 1 |
| Towel | Turn-based baseline | 6 | 0 | 3 |
| Towel | TRIP | 7 | **7** | **7** |

방법마다 disturbance가 있는 trial 40회에서 TRIP은 25회, baseline은 5회, π₀.₅ 단독은 1회 성공했다. Real robot에서는 아무것도 멈추지 않는다. Tripwire check 하나는 평균 0.24 s(중앙값 0.22 s)였고 여기에는 0.17 s짜리 VLM 질의 1.4회가 포함된다. Agent turn은 평균 4.3 s(중앙값 3.2 s)였고 그동안 팔은 정지해 있었다. 손이 화면에 들어온 순간부터 팔이 멈출 때까지의 시간은 보고되지 않았다. 비용은 위의 40개 scene simulation 비교에서 TRIP episode당 $0.23, baseline $0.17이었고, 저자들은 TRIP episode 하나에 $0.2–0.3, robot time 1.5분에 wall-clock 약 12분이 든다고 밝혔다. [Section 4.5](https://arxiv.org/pdf/2611.27182v3#page=8) · [Section 5](https://arxiv.org/pdf/2611.27182v3#page=8)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

TRIP이 겨냥한 문제는 policy가 계속 움직이는 동안 turn-based agent가 장면을 볼 수 없는 공백이다. 가져갈 설계는 멈추는 일과 판단하는 일을 나누는 것이다. Agent가 쓴 가벼운 check가 call을 멈추고, 느린 agent는 대응만 고르며, check는 결정마다 다시 쓴다. Ablation에서 첫 tripwire를 고정하면 safety 이득이 사라지고 보수적인 고정 규칙은 대부분 로봇을 세워 두기만 해, 다시 쓰는 단계가 핵심임을 보여 준다([Table 2](https://arxiv.org/pdf/2611.27182v3#page=7)).

**한계(저자가 밝힌 것).** Agent와 VLM이 계산하는 동안 physics가 멈추므로 simulation 이득은 더 빨리 반응해서가 아니라 call 중에도 감시해서 생긴 것이다. 멈춤 없는 시험은 방법마다 disturbance trial 40회뿐이며, check와 turn 시간은 보고했지만 감지부터 정지까지의 latency는 없다([Section 5](https://arxiv.org/pdf/2611.27182v3#page=8)).

**한계(필자의 판단).** Scene 168개 중 132개는 RoboCasa365 pretrain split, 36개는 target split의 task로 만들었고, policy들은 RoboCasa365 데이터로 학습했는데 결과는 split별로 나뉘어 있지 않다. 또 각 scene은 시작 상태 하나로 한 번만 실행해, scene 하나가 유형별 점수를 2.4 point 움직인다([Section 3.4](https://arxiv.org/pdf/2611.27182v3#page=4)).

**확인 제안.** Agent와 VLM inference 중에도 physics가 흐르게 하고, scene마다 seed를 여러 개 쓰며, target split scene을 따로 보고하는 조건으로 XR 비교를 다시 돌린다. 그러면 check와 agent latency가 robot time을 잡아먹고 policy에 덜 익숙한 task일 때도 safety 61.3% → 81.3% 이득이 유지되는지 알 수 있다.

### 관련 논문

- [ReSET의 경보가 실제 복구로 이어지는 조건](/paper/p/2612.24820/)
- [FMSA가 사람의 개입이 필요한 순간을 감지하는 방법](/paper/p/2612.26338/)
- [Reasoning on Call이 에이전트에게 도움을 요청하는 시점](/paper/p/2611.26341/)
