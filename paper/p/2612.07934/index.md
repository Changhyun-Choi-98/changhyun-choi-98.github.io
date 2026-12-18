---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Cléo: From Robot-Use To Robot-Dev Agents'
description: "Cléo uses a coding agent to recreate real scenes in simulation and train π₀.₅ on generated demonstrations. Real pickup success rose from 18.3% to 88.3% between V1 and V6."
paper_id: arxiv:2612.07934
permalink: /paper/p/2612.07934/
comment_id: paper-2612.07934
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Junyi Zhang
  - Wenli Xiao
  - Zihan Wang
  - Jiaxin Ge
  - Chuyao Fu
  - Haozhe Jiang
  - Ken Zheng
  - Shaofeng Yin
  - Xiuyu Li
  - Pieter Abbeel
  - Guanya Shi
  - Trevor Darrell
  - Angjoo Kanazawa
  - Haiwen Feng
affiliations:
  - UC Berkeley
  - Carnegie Mellon University
  - "Magenta Labs, Impossible Inc."
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07934v1
aliases: [Cléo, Cleo, robot-dev agent]
resource_links:
  - label: Project
    url: https://cleo.blog/
summary: "Cléo has a coding agent rebuild the real scene in simulation, generate demonstrations there with privileged state and post-train π₀.₅ on them, so that only the trained policy runs on the robot. Pickup is the only skill with numbers: real-robot success rose from 18.3% at V1 to 88.3% at V6 over 60 trials per version, and the other tasks are videos without success rates."
summary_ko: "Cléo는 coding agent가 real scene을 simulation으로 다시 만들고 privileged state로 demonstration을 생성해 π₀.₅를 post-training한 뒤, real robot에서는 학습된 policy만 실행한다. 수치가 있는 skill은 pickup뿐이다. Real robot success rate는 version당 60 trial에서 V1 18.3%, V6 88.3%였고, 나머지 task는 success rate 없는 영상으로만 제시된다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, contribution.system, artifact.training-recipe, artifact.policy, family.vla, agent.code-generation, learning.imitation-learning, transfer.sim-to-real, goal.control-responsiveness, release.demo-video]
featured_tags: [agent.code-generation, transfer.sim-to-real, lineage.pi0-5-based, metric.real-robot-success-rate]
conditions:
  - label: "Teacher · coding agent in the rebuilt simulation · privileged state, written controllers or RL"
    source: "§3.1 and Fig. 3"
    tags: [methodrole.proposed-method, system.code-as-policy, transfer.real-to-sim, datasource.simulation-data, collectionmethod.autonomous-collection, collectionmethod.scripted-collection]
    sensors:
      - [origin.privileged, origin.simulated, stage.data-collection]
  - label: "Student · π₀.₅ post-trained on teacher demonstrations and DAgger corrections"
    source: "§3.2–3.3 and Fig. 3; camera views from the project page's description of Fig. 3"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, system.end-to-end-policy, trainstage.post-training, learning.behavior-cloning, transfer.distillation, acceleration.policy-distillation, datasource.simulation-data, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
  - label: "Decision model · fine-tuned Qwen3.8-27B · asynchronous skill instructions to the System 1 policy"
    source: "§3.4 and Fig. 4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.fine-tuning, system.hierarchical-policy, role.planner, execution.asynchronous-inference, execution.closed-loop, modality.language, evalenv.real-robot, metric.latency]
    sensors:
      - [modality.rgb, use.planner-input]
  - label: "Simulation · pickup · policy versions V1–V6 · 70 trials each · 14.3% to 94.3%"
    source: "Fig. 6a"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, task.grasping, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate, statistics.confidence-interval]
  - label: "Real robot · pickup · V1–V6 · 6 objects × 10 trials each · 18.3% to 88.3%"
    source: "Fig. 6a and Fig. 7a"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, task.grasping, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate, statistics.confidence-interval]
  - label: "Simulation · pickup · GPT-6 Astra controlling the robot directly · 65.7%"
    source: "§3.1 and Fig. 6a"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, task.grasping, metric.success-rate, statistics.confidence-interval]
  - label: "Simulation · pickup · GPT-6 Astra with privileged simulator state · 100%"
    source: "§3.1 and Fig. 6a"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, task.grasping, metric.success-rate, ablation.oracle-state]
  - label: "Simulation · model inference time per successful pickup · VLA about 0.3 s vs Astra 74 s"
    source: "Fig. 6b"
    tags: [evalenv.simulation, task.grasping, metric.latency, statistics.confidence-interval]
  - label: "Simulation · pickup · Qwen3.6-35B-A3B with NAT-style action tokens · V4 84.3% of 70 trials"
    source: "§3.2 and Fig. 7b"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.fine-tuning, execution.action-chunking, evalenv.simulation, task.grasping, metric.success-rate, statistics.confidence-interval]
  - label: "Real robot · pickup and pick-and-place videos · objects unseen in training · no success rates"
    source: "§4.1 and Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.qualitative-demo, task.grasping, task.pick-and-place, unseen.unseen-object, scenario.tabletop]
  - label: "Real robot · reactive, precision, forceful and six-arm videos · no success rates"
    source: "§4.2–4.5 and Figs. 8–11"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.qualitative-demo, armcount.bimanual, armcount.multi-arm, task.handover, task.insertion, task.assembly, evalcoverage.multi-task-evaluation]
  - label: "Limitation cases · rope and paper on the real robot vs simulation · shoelace and box folding in simulation only"
    source: "§5 and Figs. 12–13"
    tags: [evalenv.real-robot, evalenv.simulation, protocol.qualitative-demo, object.deformable-object, task.folding, auditoutcome.failure-mode]
figures:
  - image: /paper/p/2612.07934/images/cleo-robot-dev-pipeline.png
    alt:
      en: "Five panels labeled real, sim, teacher, student and real, joined by arrows from Real Environment to Real Deployment, with a sim loop arrow from the student back to the teacher and a real loop arrow from deployment back to the simulation and the DAgger data."
      ko: "real, sim, teacher, student, real로 표시된 다섯 panel이 Real Environment에서 Real Deployment까지 화살표로 이어지고, student에서 teacher로 돌아가는 sim loop와 deployment에서 simulation·DAgger data로 돌아가는 real loop가 그려져 있다."
    caption:
      en: "Follow the black arrows from left to right: real scene, rebuilt simulation, teacher data, student training, deployment. The upper burgundy arrow is the sim loop, which returns student failures to the teacher as DAgger data. The lower arrow is the real loop. It starts at real deployment and ends at two places, the simulation and the DAgger data."
      ko: "검은 화살표를 왼쪽에서 오른쪽으로 따라가면 real scene, 다시 만든 simulation, teacher data, student training, deployment 순서다. 위쪽 자주색 화살표는 sim loop로, student의 실패를 DAgger data로 teacher에게 돌려보낸다. 아래쪽 화살표는 real loop다. Real deployment에서 출발해 simulation과 DAgger data 두 곳으로 들어간다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07934v1#page=3
  - image: /paper/p/2612.07934/images/cleo-pickup-success-inference-time.png
    alt:
      en: "Left: pickup success rate by policy version for simulation and the real robot, with dashed reference lines for Astra and for Astra with privileged state. Right: model inference time per successful simulated pickup on a log scale for the VLA and Astra."
      ko: "왼쪽: policy version별 pickup success rate를 simulation과 real robot으로 나눠 그렸고, Astra와 privileged state를 받은 Astra가 점선으로 표시돼 있다. 오른쪽: simulation에서 성공한 pickup 한 번의 model inference time을 VLA와 Astra에 대해 log scale로 그렸다."
    caption:
      en: "Left: at each version, compare the teal curve (simulation, 70 trials) with the red curve (real robot, 60 trials). The vertical distance between them is the sim-to-real gap. The gray dashed line is Astra acting directly in simulation (65.7%) and the burgundy dashed line is Astra with privileged state (100%). Right: the y-axis is logarithmic and counts model inference time only, on successful simulated pickups."
      ko: "왼쪽: version마다 청록색 곡선(simulation, 70 trial)과 붉은색 곡선(real robot, 60 trial)을 비교한다. 두 곡선의 세로 간격이 sim-to-real gap이다. 회색 점선은 simulation에서 로봇을 직접 조작한 Astra(65.7%), 자주색 점선은 privileged state를 받은 Astra(100%)다. 오른쪽: y축은 log scale이고, simulation에서 성공한 pickup의 model inference time만 센다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2612.07934v1#page=5
---

## At a Glance

- **Problem.** A robot-use agent (RUA) is a frontier model that decides the robot's next move at run time, either by issuing end-effector commands or by writing control code. Whenever it has to reason or revise its plan mid-task, execution on the hardware pauses.
- **Contribution.** The authors define a *robot-dev agent*: an agent that builds the development stack, from the simulation to the trained policy, and stays out of the control loop when that policy runs. Cléo is their implementation, built with no task-specific human demonstrations.
- **Novelty.** A coding agent rebuilds the real scene in simulation, generates demonstrations there with a teacher that reads privileged simulator state, and post-trains π₀.₅ on them. Two loops then repeat. Student failures in simulation become DAgger corrections, and real rollouts lead to fixes in the simulation and the data.
- **Evidence.** Pickup is the only skill with numbers. From policy version V1 to V6, success rose from 14.3% to 94.3% in simulation (70 trials per version) and from 18.3% to 88.3% on the real robot (60 trials per version). GPT-6 Astra controlling the simulated robot directly scored 65.7%.
- **Limitation.** Reactive, precision, forceful and six-arm tasks appear only as videos without success rates. The simulator, agent harness, demonstration count, training settings, robot model and development cost are not reported, and no ablation isolates either loop.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Cléo separates two phases. During development, a frontier coding agent does its reasoning in simulation. During deployment, only trained models run on the robot. The paper names GPT-6 Astra and Claude Opus 5.5 as examples of the coding agent. Which model handled which task is not specified in the paper. Neither are its prompts, its tools or its harness, meaning the software that connects the model to those tools and to the robot. [§3](https://arxiv.org/pdf/2612.07934v1#page=3)

| Stage | Receives | Produces | Not specified in the paper |
| --- | --- | --- | --- |
| 1. Build the simulation | The task and a single observation of the real scene | A simulated copy of the scene, which the authors call agentic real2sim | Simulator and physics engine. Source of object assets, robot model and camera calibration |
| 2. Teacher | Privileged simulator state, meaning ground-truth state that a real robot cannot read. The agent can pause and rerun trials | Demonstrations for behavior cloning (BC), from controllers the agent writes or from reinforcement learning (RL), depending on the task | Which tasks use controllers and which use RL. RL algorithm and reward. Number of demonstrations |
| 3. Student | Camera images and robot state | Joint actions. π₀.₅ is post-trained on the teacher's demonstrations | Loss, training steps, action chunk length, which parts are frozen, image resolution and rate, joint action type |
| 4. Sim loop | Simulated states where the student fails | Teacher corrections from those states, added as DAgger data, followed by retraining | Number of rounds. How failure states are detected |
| 5. Real loop | Real-robot rollouts of the student | Changes to the simulation and to the DAgger data, followed by retraining | Who runs, resets and judges the rollouts. Whether real data enters training |
| 6. Deployment | Camera images and robot state on the real robot | Joint actions from the student alone. A separate decision model can switch the skill | Control rate, actions executed per inference, stop condition, failure handling |

The steps below follow pickup, the one skill the paper measures, through these stages.

1. **Input.** Cléo is given a real-world task, and the agent starts from a single observation of the real scene. Whether that observation is one image, several views or includes depth is not specified. [§3.1](https://arxiv.org/pdf/2612.07934v1#page=3)
2. **Simulation and teacher.** The agent rebuilds the scene in simulation. There it can read privileged state, pause a trial and run many trials. When a trial fails, it inspects the simulator state, revises its approach and retries until the fix holds across many cases. The paper measures what privileged state is worth with an RUA on pickup: GPT-6 Astra controlling the simulated robot directly succeeded 65.7% of the time, and 100% once it was given privileged simulator state. Cléo spends that advantage on producing demonstrations. Whether the pickup teacher is a written controller or an RL policy is not specified. [§3.1](https://arxiv.org/pdf/2612.07934v1#page=3)
3. **Student training.** The student never receives privileged state. π₀.₅, a pretrained vision-language-action (VLA) model, is post-trained, meaning trained further on the simulated demonstrations, to map camera images and robot state to joint actions. The paper's text says only "camera images". The project page describes the student view in Fig. 3 as a head camera with both wrist cameras. The paper mentions no force, torque or tactile input. As a second student, Qwen3.6-35B-A3B is fine-tuned to output NAT-style action tokens (NAT is the action tokenizer the paper cites) and takes about 83 ms per action chunk on an RTX 5090. [§3.2](https://arxiv.org/pdf/2612.07934v1#page=3)
4. **Iteration.** In the sim loop, the agent finds where the student fails and lets the teacher take over from those states. The teacher's corrections become new training data, which is the DAgger step: the expert relabels states the learner itself reached. This loop needs no real robot, so it can run many times before each deployment. In the real loop, real rollouts show what the simulation missed. The paper gives one concrete example: real cups landed outside the simulated range, so the agent widened the range. The pickup plots track a base model and six versions, V1 to V6, produced over these loops. What changed between versions is not specified. [§3.3](https://arxiv.org/pdf/2612.07934v1#page=3)
5. **Execution on the real robot.** The agent is out of the control loop. The policy takes about 45 ms per inference on an RTX 5090. A decision model, a fine-tuned Qwen3.8-27B, runs asynchronously on a separate RTX 5090 at about 140 ms per decision. From the camera images it picks one of four options: continue the current skill, request a fresh action prediction, return home, or send a new skill instruction as text. The paper calls the fast low-level policy the System 1 policy, and it keeps producing joint actions while the decision model runs. The control rate, the number of actions executed per inference, how a skill ends, and what happens after a failed grasp beyond those four options are not specified. Whether the decision model was active in the pickup trials, and whether people reset the scene or judged success, are not specified either. [§3.4 and Fig. 4](https://arxiv.org/pdf/2612.07934v1#page=4)
6. **Evaluation.** Each version is scored on pickup in simulation and on the real robot, as described in the next section.

## Evidence

Every number comes from one skill, pickup. Fig. 6 labels the evaluated policy only as "VLA" with a version number. §3.2 and the note that opens §4 identify the deployed policy as the post-trained π₀.₅. The plots in the PDF do not print per-version values. The values below are the plot coordinates in the arXiv LaTeX source of v1, and they match the chart descriptions on the [project page](https://cleo.blog/). The PDF text itself prints 65.7%, 100%, 84.3%, about 0.3 s, 25 ms and 74 s. The success criterion, the distribution of initial states, who judged the real trials and how scenes were reset are not specified. [Fig. 6 and Fig. 7](https://arxiv.org/pdf/2612.07934v1#page=5)

Pickup success rate (%) by policy version:

| Version | Simulation (70 trials) | Real robot (60 trials) | Real, easy objects (30 trials) | Real, hard objects (30 trials) |
| --- | --- | --- | --- | --- |
| Base model | 0 | 0 | not plotted | not plotted |
| V1 | 14.3 | 18.3 | 16.7 | 20.0 |
| V2 | 77.1 | 50.0 | 60.0 | 40.0 |
| V3 | 88.6 | 61.7 | 90.0 | 33.3 |
| V4 | 88.6 | 63.3 | 83.3 | 43.3 |
| V5 | 82.9 | 76.7 | 93.3 | 60.0 |
| V6 | 94.3 | 88.3 | 96.7 | 80.0 |

The real-robot trials use six objects, ten trials each, and the caption says they are different objects from the simulation trials. The easy objects are a white squishy toy, a dongle and a ping-pong paddle. The hard objects are keys, a bracelet and pliers. Error bars are 95% confidence intervals (Wilson intervals in Fig. 7a). At V6 they are 86.2–97.8% in simulation and 77.8–94.2% on the real robot.

| Setting and task | Comparison | Result | Source |
| --- | --- | --- | --- |
| **Simulation · pickup.** Scene rebuilt by the agent. Simulator not named. | Policy V6 against GPT-6 Astra acting as an RUA, without and with privileged simulator state. | V6 **94.3%**. Astra 65.7% (plotted band 54.0–75.8%). Astra with privileged state 100% (70 of 70 on the project page). | [Fig. 6a](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Real robot · pickup.** Robot model not named. Six objects × 10 trials. | V1 against V6. No RUA or human-demonstration baseline on the real robot. | **18.3% → 88.3%**. Hard objects alone 20.0% → 80.0%. | [Fig. 6a, Fig. 7a](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Simulation · model inference time** summed over one successful pickup. | VLA on an RTX 5090 against Astra, labeled "ultrafast, RoboCurve harness". | VLA 0.61, 0.40, 0.33, 0.34, 0.32, 0.34 s for V1–V6. Astra 74.2 s (95% CI 47.9–109.0 s). The plot marks the gap as about 200×. | [Fig. 6b](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Simulation · pickup · second backbone.** | Qwen3.6-35B-A3B with NAT-style action tokens, base model and V1–V4, 70 trials each, against Astra at 65.7%. | 0, 25.7, 31.4, 64.3, **84.3%** (18, 22, 45 and 59 of 70 for V1–V4). | [Fig. 7b](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Real robot · other tasks.** Includes two-arm and six-arm setups. | 15 videos at 1× speed: pickup and pick-and-place (3), reactive (2), precision (4), forceful (4), six-arm (2). No baseline. | No success rates or trial counts. | [Fig. 5](https://arxiv.org/pdf/2612.07934v1#page=4) · [Figs. 8–9](https://arxiv.org/pdf/2612.07934v1#page=6) · [Figs. 10–11](https://arxiv.org/pdf/2612.07934v1#page=7) |

Five details set the scope of these results.

- The inference-time metric sums model inference over an episode and counts successful simulated pickups only. It leaves out robot motion time, failed trials and the cost of development.
- The Fig. 6b caption gives 25 ms per call, so about 0.3 s is roughly a dozen calls per pickup (my arithmetic). §3.4 gives about 45 ms per inference on the real robot. The paper does not explain the difference.
- The trial count behind Astra's 65.7% is not printed. The plotted band of 54.0–75.8% equals the Wilson interval for 46 of 70 (my calculation).
- The Astra baseline is labeled "ultrafast, RoboCurve harness". §2 cites RoboCurve's report on GPT-6 Astra as an example of an RUA that issues end-effector commands directly. The baseline's tools and observations, and the meaning of "ultrafast", are not described. [§2](https://arxiv.org/pdf/2612.07934v1#page=2)
- The improvement is not monotonic. Simulation drops from 88.6% to 82.9% at V5, and hard objects drop from 40.0% to 33.3% at V3. With 30 trials per group, the intervals of neighboring versions overlap.

The authors' failure cases are qualitative. They state that rope and paper deform in ways that are hard to model accurately, so a policy that works in simulation may not transfer. Fig. 12 shows the same rope plan on the real robot and in simulation side by side. For paper, the real-robot side is an adjusted replay and the simulation used grasp assist. Shoelace tying and box folding were done only in simulation, with a reference video and human instructions. [§5 and Figs. 12–13](https://arxiv.org/pdf/2612.07934v1#page=8)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

Cléo targets the pause that an RUA imposes on hardware by moving the agent's reasoning to development time. The design worth reusing is to spend privileged simulator state on supervision. The same RUA went from 65.7% to 100% on simulated pickup once it had that state, and a camera-based student trained on such a teacher's data reached 94.3% in simulation and 88.3% on the real robot by V6. [Fig. 6a](https://arxiv.org/pdf/2612.07934v1#page=5)

**Limits stated by the authors.** Rope and paper are hard to simulate accurately, so a policy that works in simulation may not transfer to the real robot. Tasks such as shoelace tying still need video examples or human guidance, even in simulation. [§5](https://arxiv.org/pdf/2612.07934v1#page=8)

**Limits in my reading.** The RUA comparison covers one simulated task. It sets a policy trained over several rounds on that task against a general-purpose frontier model that controls the robot directly, and the statement that training amortizes the agent's search has no development-cost figure behind it. The real-robot curve also re-measures the same six objects at every version while the real loop edits the simulation from real rollouts, and the paper does not say whether those objects were part of that loop. [§2](https://arxiv.org/pdf/2612.07934v1#page=2) · [Fig. 6](https://arxiv.org/pdf/2612.07934v1#page=5)

**Proposed check.** Run V1 and V6 on objects that never appeared in any real rollout during development. If the gain holds, the curve reflects generalization to new objects and not adaptation to the six evaluation objects.

### Related Papers

- [How InSpatio-R2S2R trains a dual-arm policy for changing light](/paper/p/2612.21930/)
- [When AOE changes a simulator and when it changes robot code](/paper/p/2612.28265/)
- [How RehearseBot tests code in a reconstructed scene](/paper/p/2612.24939/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Robot-use agent(RUA)는 frontier model이 실행 중에 로봇의 다음 동작을 직접 정하는 방식이다. End-effector command를 내리거나 control code를 작성한다. Task 도중 agent가 reasoning하거나 plan을 고쳐야 하면 hardware 실행이 멈춘다.
- **기여.** 저자들은 *robot-dev agent*를 정의한다. Simulation부터 학습된 policy까지 development stack을 만들고, 그 policy가 실행될 때는 control loop 밖에 머무는 agent다. Cléo는 이를 task-specific human demonstration 없이 구현한 사례다.
- **Novelty.** Coding agent가 real scene을 simulation으로 다시 만들고, privileged simulator state를 읽는 teacher로 demonstration을 생성해 π₀.₅를 post-training한다. 그다음 두 loop를 반복한다. Simulation에서 student가 실패한 지점은 DAgger correction이 되고, real rollout은 simulation과 data를 고치는 근거가 된다.
- **검증.** 수치가 있는 skill은 pickup뿐이다. Policy version V1에서 V6까지 success rate는 simulation에서 14.3%에서 94.3%로(version당 70 trial), real robot에서 18.3%에서 88.3%로(version당 60 trial) 올랐다. Simulation의 로봇을 직접 조작한 GPT-6 Astra는 65.7%였다.
- **한계.** Reactive, precision, forceful, six-arm task는 success rate 없는 영상으로만 제시된다. Simulator, agent harness, demonstration 수, training 설정, 로봇 모델, development cost가 보고되지 않았고, 두 loop 각각의 효과를 분리한 ablation도 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

Cléo는 두 단계를 분리한다. Development 단계에서는 frontier coding agent가 simulation 안에서 reasoning한다. Deployment 단계에서는 학습된 model만 로봇에서 실행된다. 논문은 coding agent의 예로 GPT-6 Astra와 Claude Opus 5.5를 든다. 어느 model이 어느 task를 맡았는지는 논문에 명시되지 않았다. Prompt, tool, harness(model을 tool과 로봇에 연결하는 software)도 명시되지 않았다. [§3](https://arxiv.org/pdf/2612.07934v1#page=3)

| Stage | Input | Output | 논문에 명시되지 않음 |
| --- | --- | --- | --- |
| 1. Simulation 구축 | Task와 real scene의 single observation | Scene을 재구성한 simulation. 저자들은 이를 agentic real2sim이라 부른다 | Simulator와 physics engine. Object asset, robot model, camera calibration의 출처 |
| 2. Teacher | Privileged simulator state, 즉 real robot은 읽을 수 없는 ground-truth state. Agent는 trial을 멈추고 다시 실행할 수 있다 | Behavior cloning(BC)용 demonstration. Task에 따라 agent가 작성한 controller 또는 reinforcement learning(RL)으로 만든다 | 어느 task가 controller를 쓰고 어느 task가 RL을 쓰는지. RL algorithm과 reward. Demonstration 수 |
| 3. Student | Camera image와 robot state | Joint action. Teacher의 demonstration으로 π₀.₅를 post-training한다 | Loss, training step 수, action chunk 길이, freeze한 부분, image resolution과 rate, joint action의 종류 |
| 4. Sim loop | Simulation에서 student가 실패한 state | 그 state에서 teacher가 만든 correction. DAgger data로 추가한 뒤 다시 학습한다 | Round 수. 실패 state를 찾는 방법 |
| 5. Real loop | Student의 real-robot rollout | Simulation과 DAgger data의 수정. 그 뒤 다시 학습한다 | Rollout을 실행·reset·판정하는 주체. Real data가 training에 들어가는지 |
| 6. Deployment | Real robot의 camera image와 robot state | Student 혼자 내는 joint action. 별도의 decision model이 skill을 바꿀 수 있다 | Control rate, inference당 실행하는 action 수, 종료 조건, 실패 처리 |

아래 단계는 논문이 수치로 평가한 유일한 skill인 pickup이 이 과정을 어떻게 거치는지 따라간다.

1. **Input.** Cléo는 real-world task 하나를 받고, agent는 real scene의 single observation에서 출발한다. 이 observation이 image 한 장인지, 여러 view인지, depth를 포함하는지는 논문에 명시되지 않았다. [§3.1](https://arxiv.org/pdf/2612.07934v1#page=3)
2. **Simulation과 teacher.** Agent가 scene을 simulation으로 다시 만든다. Simulation 안에서는 privileged state를 읽고, trial을 멈추고, 여러 번 실행할 수 있다. Trial이 실패하면 simulator state를 살펴 접근 방식을 고치고, 수정이 여러 case에서 유지될 때까지 다시 시도한다. 논문은 privileged state의 효과를 pickup에서 RUA로 측정했다. Simulation의 로봇을 직접 조작한 GPT-6 Astra의 success rate는 65.7%였고, privileged simulator state를 받자 100%가 됐다. Cléo는 이 이점을 demonstration을 만드는 데 쓴다. Pickup의 teacher가 작성된 controller인지 RL policy인지는 논문에 명시되지 않았다. [§3.1](https://arxiv.org/pdf/2612.07934v1#page=3)
3. **Student training.** Student는 privileged state를 받지 않는다. Pretrained vision-language-action(VLA) model인 π₀.₅를 post-training, 즉 simulation demonstration으로 추가 학습해 camera image와 robot state를 joint action으로 mapping한다. 논문 본문에는 "camera images"라고만 적혀 있다. Project page는 Fig. 3의 student 화면을 head camera와 양쪽 wrist camera로 설명한다. Force, torque, tactile input은 논문에 나오지 않는다. 두 번째 student로 Qwen3.6-35B-A3B를 NAT-style action token을 출력하도록 fine-tuning했고(NAT는 논문이 인용한 action tokenizer다), RTX 5090에서 action chunk당 약 83 ms가 걸린다. [§3.2](https://arxiv.org/pdf/2612.07934v1#page=3)
4. **Iteration.** Sim loop에서 agent는 student가 실패하는 지점을 찾고, 그 state부터 teacher가 이어받게 한다. Teacher의 correction이 새 training data가 된다. 이것이 DAgger 단계로, learner가 스스로 도달한 state에 expert가 label을 다시 붙인다. 이 loop는 real robot이 필요 없어 deployment 전에 여러 번 돌 수 있다. Real loop에서는 real rollout이 simulation에서 빠진 부분을 드러낸다. 논문이 든 구체적인 예는 하나다. Real cup이 simulation에서 설정한 range 밖에 놓이자 agent가 range를 넓혔다. Pickup 그래프는 base model과 이 loop를 거치며 나온 여섯 version(V1–V6)을 추적한다. Version 사이에 무엇이 바뀌었는지는 논문에 명시되지 않았다. [§3.3](https://arxiv.org/pdf/2612.07934v1#page=3)
5. **Real robot에서의 실행.** Agent는 control loop 밖에 있다. Policy는 RTX 5090에서 inference당 약 45 ms가 걸린다. Fine-tuning한 Qwen3.8-27B인 decision model은 별도의 RTX 5090에서 asynchronous하게 돌며 decision당 약 140 ms가 걸린다. Decision model은 camera image를 보고 네 가지 중 하나를 고른다. 현재 skill을 계속하거나, 새 action prediction을 요청하거나, home으로 돌아가거나, 새 skill instruction을 text로 보낸다. 논문은 빠른 low-level policy를 System 1 policy라고 부르며, decision model이 도는 동안에도 System 1 policy는 joint action을 계속 낸다. Control rate, inference당 실행하는 action 수, skill의 종료 조건, grasp가 실패했을 때 위 네 가지 외에 어떤 처리가 있는지는 논문에 명시되지 않았다. Pickup trial에서 decision model이 켜져 있었는지, 사람이 scene을 reset하거나 success를 판정했는지도 명시되지 않았다. [§3.4와 Fig. 4](https://arxiv.org/pdf/2612.07934v1#page=4)
6. **Evaluation.** 각 version을 simulation과 real robot에서 pickup으로 평가한다. 자세한 내용은 다음 절에 있다.

## 검증 결과

모든 수치는 pickup 한 skill에서 나왔다. Fig. 6은 평가한 policy를 "VLA"와 version 번호로만 표시한다. §3.2와 §4 첫머리의 안내문은 deploy한 policy가 post-training한 π₀.₅라고 밝힌다. PDF의 그래프에는 version별 값이 인쇄돼 있지 않다. 아래 값은 arXiv v1 LaTeX source의 plot 좌표이며, [project page](https://cleo.blog/)의 chart 설명과 일치한다. PDF 본문에 인쇄된 수치는 65.7%, 100%, 84.3%, 약 0.3 s, 25 ms, 74 s다. Success 판정 기준, initial state의 분포, real trial을 판정한 주체, scene을 reset한 방법은 논문에 명시되지 않았다. [Fig. 6과 Fig. 7](https://arxiv.org/pdf/2612.07934v1#page=5)

Policy version별 pickup success rate(%):

| Version | Simulation (70 trial) | Real robot (60 trial) | Real, easy object (30 trial) | Real, hard object (30 trial) |
| --- | --- | --- | --- | --- |
| Base model | 0 | 0 | 그래프에 없음 | 그래프에 없음 |
| V1 | 14.3 | 18.3 | 16.7 | 20.0 |
| V2 | 77.1 | 50.0 | 60.0 | 40.0 |
| V3 | 88.6 | 61.7 | 90.0 | 33.3 |
| V4 | 88.6 | 63.3 | 83.3 | 43.3 |
| V5 | 82.9 | 76.7 | 93.3 | 60.0 |
| V6 | 94.3 | 88.3 | 96.7 | 80.0 |

Real-robot trial은 object 6개를 10 trial씩 평가했고, caption은 simulation trial과 다른 object를 썼다고 적는다. Easy object는 white squishy toy, dongle, ping-pong paddle이고 hard object는 keys, bracelet, pliers다. Error bar는 95% confidence interval(Fig. 7a는 Wilson interval)이다. V6에서 simulation은 86.2–97.8%, real robot은 77.8–94.2%다.

| 환경과 task | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| **Simulation · pickup.** Agent가 다시 만든 scene. Simulator 이름은 없다. | Policy V6와 RUA로 동작한 GPT-6 Astra. Astra는 privileged simulator state가 없을 때와 있을 때를 모두 쟀다. | V6 **94.3%**. Astra 65.7%(그래프의 band 54.0–75.8%). Privileged state를 받은 Astra 100%(project page 기준 70 중 70). | [Fig. 6a](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Real robot · pickup.** 로봇 모델 이름은 없다. Object 6개 × 10 trial. | V1과 V6. Real robot에서는 RUA나 human demonstration baseline이 없다. | **18.3% → 88.3%**. Hard object만 보면 20.0% → 80.0%. | [Fig. 6a, Fig. 7a](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Simulation · model inference time.** 성공한 pickup 한 번에 걸린 합계. | RTX 5090의 VLA와 "ultrafast, RoboCurve harness"로 표시된 Astra. | VLA는 V1–V6 순서로 0.61, 0.40, 0.33, 0.34, 0.32, 0.34 s. Astra는 74.2 s(95% CI 47.9–109.0 s). 그래프는 차이를 약 200×로 표시한다. | [Fig. 6b](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Simulation · pickup · 두 번째 backbone.** | NAT-style action token을 쓰는 Qwen3.6-35B-A3B. Base model과 V1–V4, 각 70 trial. 비교 대상은 Astra 65.7%. | 0, 25.7, 31.4, 64.3, **84.3%**(V1–V4는 70 중 18, 22, 45, 59). | [Fig. 7b](https://arxiv.org/pdf/2612.07934v1#page=5) |
| **Real robot · 그 밖의 task.** Two-arm과 six-arm 구성을 포함한다. | 1× 속도 영상 15개: pickup과 pick-and-place(3), reactive(2), precision(4), forceful(4), six-arm(2). Baseline은 없다. | Success rate와 trial 수가 없다. | [Fig. 5](https://arxiv.org/pdf/2612.07934v1#page=4) · [Figs. 8–9](https://arxiv.org/pdf/2612.07934v1#page=6) · [Figs. 10–11](https://arxiv.org/pdf/2612.07934v1#page=7) |

이 결과의 범위를 정하는 점은 다섯 가지다.

- Inference time metric은 episode 동안의 model inference를 합한 값이고, simulation에서 성공한 pickup만 센다. 로봇이 움직이는 시간, 실패한 trial, development cost는 들어 있지 않다.
- Fig. 6b caption은 call당 25 ms라고 적는다. 약 0.3 s는 pickup 한 번에 call 열두 번 정도에 해당한다(필자의 계산). §3.4는 real robot에서 inference당 약 45 ms라고 적는다. 논문은 이 차이를 설명하지 않는다.
- Astra 65.7%의 trial 수는 인쇄돼 있지 않다. 그래프의 band 54.0–75.8%는 70 중 46의 Wilson interval과 같다(필자의 계산).
- Astra baseline에는 "ultrafast, RoboCurve harness"라는 label이 붙어 있다. §2는 RoboCurve의 GPT-6 Astra report를 end-effector command를 직접 내리는 RUA의 예로 인용한다. 이 baseline의 tool과 observation, "ultrafast"의 의미는 설명돼 있지 않다. [§2](https://arxiv.org/pdf/2612.07934v1#page=2)
- 향상은 monotonic하지 않다. Simulation은 V5에서 88.6%에서 82.9%로 내려가고, hard object는 V3에서 40.0%에서 33.3%로 내려간다. Group당 30 trial이라 이웃한 version의 interval이 겹친다.

저자들이 든 failure case는 정성적이다. 저자들은 rope와 paper의 deformation을 정확히 modeling하기 어려워 simulation에서 동작하는 policy가 real robot으로 transfer되지 않을 수 있다고 적는다. Fig. 12는 같은 rope plan을 real robot과 simulation에서 실행한 장면을 나란히 보여 준다. Paper는 real robot 쪽이 조정한 replay이고 simulation 쪽은 grasp assist를 썼다. Shoelace 묶기와 box folding은 reference video와 사람의 instruction을 받아 simulation에서만 수행했다. [§5와 Figs. 12–13](https://arxiv.org/pdf/2612.07934v1#page=8)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

Cléo가 겨냥한 문제는 RUA가 hardware 실행을 멈추게 만든다는 점이고, 해법은 agent의 reasoning을 development 단계로 옮기는 것이다. 가져갈 설계는 privileged simulator state를 supervision을 만드는 데 쓰는 것이다. 같은 RUA가 그 state를 받자 simulation pickup에서 65.7%에서 100%가 됐고, 그런 teacher의 data로 학습한 camera 기반 student는 V6에서 simulation 94.3%, real robot 88.3%에 도달했다. [Fig. 6a](https://arxiv.org/pdf/2612.07934v1#page=5)

**저자가 밝힌 한계.** Rope와 paper는 정확히 simulation하기 어려워, simulation에서 동작하는 policy가 real robot으로 transfer되지 않을 수 있다. Shoelace 묶기 같은 task는 simulation에서도 video example이나 사람의 guidance가 필요하다. [§5](https://arxiv.org/pdf/2612.07934v1#page=8)

**필자가 읽은 한계.** RUA와의 비교는 simulation task 하나뿐이다. 그 task로 여러 round 학습한 policy와, 로봇을 직접 조작하는 general-purpose frontier model을 비교한 것이고, training이 agent의 search를 amortize한다는 서술을 뒷받침할 development cost 수치가 없다. Real-robot 곡선은 version마다 같은 object 6개를 다시 측정했는데, real loop는 real rollout을 보고 simulation을 고친다. 그 object들이 이 loop에 쓰였는지 논문은 밝히지 않는다. [§2](https://arxiv.org/pdf/2612.07934v1#page=2) · [Fig. 6](https://arxiv.org/pdf/2612.07934v1#page=5)

**확인 제안.** Development 중 어떤 real rollout에도 나오지 않은 object로 V1과 V6를 평가한다. 향상이 유지되면 이 곡선은 평가 object 6개에 맞춰진 결과가 아니라 새 object로의 generalization을 보여 준다.

### 관련 논문

- [InSpatio-R2S2R가 조명 변화에 대응하는 양팔 정책을 학습하는 과정](/paper/p/2612.21930/)
- [AOE가 시뮬레이터와 로봇 코드 중 수정 대상을 결정하는 기준](/paper/p/2612.28265/)
- [RehearseBot이 재구성한 장면에서 코드를 점검하는 방식](/paper/p/2612.24939/)
