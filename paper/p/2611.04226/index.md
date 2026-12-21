---
layout: paper-brief
nav_exclude: true
section: paper
title: "Diagnosis-Guided Adaptive Recovery for Robot-Use Agents"
description: "When should a robot replan? On LIBERO-Disturb, adding replanning to local repairs raised Encore’s success on blocked paths from 20% to 73.33%."
paper_id: arxiv:2611.04226
permalink: /paper/p/2611.04226/
comment_id: paper-2611.04226
date: 2026-12-21
published_on: 2026-11-03
language: en
comments: true
authors: ["Renkai Yi", "Yuwei Wu", "Haoyu Zhang", "Penghao Dai", "Jin Chen", "Zhi Gao", "Yongchun Liu", "Yinhang Tang", "Che Sun"]
affiliations: ["Beijing Institute of Technology", "Shenzhen MSU-BIT University", "AInnovation Co. Ltd."]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2611.04226v2
aliases: ["LIBERO-Disturb", "Diagnosis-Guided Adaptive Recovery"]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2611.04226v2"}
  - {label: Project, url: "https://akonluse.github.io/diagnosis-guided-adaptive-recovery-website/"}
  - {label: Code, url: "https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery"}
summary: "When the placement target moved, local repairs and the full system each reached 85.56% success in simulation. When an obstacle blocked the path, letting Encore replan as well lifted success from 20.00% to 73.33%."
summary_ko: "시뮬레이션에서 물체를 놓을 목표 위치가 바뀌면 국소 복구만 쓴 Encore와 replanning까지 허용한 Encore의 성공률이 모두 85.56%였다. 경로가 막히면 replanning을 추가했을 때 성공률이 20.00%에서 73.33%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, system.rua, system.code-as-policy, contribution.method, contribution.benchmark, artifact.benchmark-suite, artifact.evaluation-protocol, agent.failure-recovery, goal.robustness, goal.success-improvement]
featured_tags: [system.rua, agent.failure-recovery, agent.replanning, bench.libero, evalenv.real-robot]
conditions:
  - label: "Online diagnosis · object and tool displacements, grasp and support checks, unique target match"
    source: "Figs. 1–2, Eq. 1 and §III-A–B, pp. 1–3"
    tags: [methodrole.proposed-method, role.state-estimator, role.verifier, agent.self-verification, frame.robot-base-frame, execution.closed-loop, execution.event-triggered-control]
    sensors:
      - [modality.rgb-d, modality.point-cloud, use.verifier-input, stage.inference-only]
      - [modality.proprioception, granularity.end-effector, use.verifier-input, stage.inference-only]
  - label: "L1 · shift recorded waypoints while keeping orientation and the original feedback and retries"
    source: "Fig. 2 and §III-C, pp. 2–3"
    tags: [methodrole.proposed-method, role.executor, action.cartesian-pose, action.gripper-command, execution.closed-loop]
  - label: "L2 · geometric skills and a pretrained GraspVLA grasping policy"
    source: "Fig. 1, §III-C and ref. 32, pp. 1, 3, 6"
    tags: [methodrole.proposed-method, agent.skill-library, family.vla, lineage.foundation-vla, role.executor, action.discrete-skill, task.grasping, task.regrasping, execution.closed-loop]
  - label: "L3 · multimodal planner with bounded corrective code for an interrupted motion or unfinished task"
    source: "Fig. 2 and §III-C, pp. 2–3"
    tags: [methodrole.proposed-method, role.planner, family.vlm, agent.replanning, agent.code-generation, agent.tool-use, action.policy-code, execution.closed-loop]
  - label: "LIBERO-Disturb · one controlled event per disturbed rollout across 297 Spatial, Object and Goal tasks"
    source: "§IV and Fig. 3, pp. 3–4"
    tags: [resourcerole.introduced, bench.libero, evalenv.simulation, modality.language, datasource.simulation-data, dataunit.episode, annotation.language-instruction, evalcoverage.multi-task-evaluation, robust.object-perturbation, robust.recovery-trial, protocol.closed-loop-rollout, probe.stress-test, statistics.paired-trials]
  - label: "Encore and RPent · original programs under disturbance · 51.85% and 44.57%"
    source: "§V-A–B and Table I, p. 4"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, robust.recovery-trial, metric.success-rate]
  - label: "Encore and RPent · adaptive recovery under disturbance · 79.01% and 57.97%"
    source: "§V-A–B and Table I, p. 4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, robust.recovery-trial, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "Encore · each recovery level alone, L1 + L2 and all levels on 891 matched disturbance cases"
    source: "§V-C and Table II, pp. 4–5"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, robust.recovery-trial, robust.object-perturbation, metric.success-rate, metric.cycle-time]
  - label: "Encore · proposed detector on 619 labeled windows · 96.77% accuracy and 0.28 s alarm delay"
    source: "§V-D and Table III, pp. 4–5"
    tags: [methodrole.proposed-method, role.verifier, evalenv.simulation, bench.libero, metric.latency, goal.control-responsiveness]
  - label: "Encore · DeepSeek, GLM, Qwen3-VL-8B-Instruct and GPT-6.1 Sol detector comparisons"
    source: "§V-D and Table III, pp. 4–5"
    tags: [methodrole.baseline, role.verifier, modelname.qwen3-vl, evalenv.simulation, bench.libero, metric.latency]
  - label: "Encore · eight online recovery baselines on 297 matched disturbance cases"
    source: "§V-E and Table IV, pp. 4–5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, probe.matched-baseline, statistics.paired-trials, robust.recovery-trial, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Encore · local and full recovery on 297 matched disturbance cases · 70.03% and 79.80%"
    source: "§V-E and Table IV, pp. 4–5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, probe.matched-baseline, statistics.paired-trials, robust.recovery-trial, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "ARX X5 · Encore · can placement and marker insertion · 65.00% clean and 22.50% disturbed"
    source: "§V-F, Table V and Fig. 4, p. 5"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, scenario.tabletop, task.pick-and-place, task.insertion, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.object-perturbation, metric.success-rate]
  - label: "ARX X5 · Encore with adaptive recovery · 85.00% clean and 80.00% disturbed"
    source: "§III, §V-F, Table V and Fig. 4, pp. 2–3, 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, scenario.tabletop, task.pick-and-place, task.insertion, task.regrasping, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.object-perturbation, robust.recovery-trial, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.measured, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.verifier-input, stage.inference-only]
  - label: "Research release · Encore and PyRUA integrations, disturbance schedules and robot demonstrations"
    source: "Authors’ public repository, README and code/libero-disturb/README.md"
    tags: [release.open-code, release.evaluation-code, release.demo-video, access.public-download, repro.evaluation-script, repro.environment-spec]
figures:
  - image: /paper/p/2611.04226/images/diagnosis-recovery.webp
    alt:
      en: "Gripper and arm traces, four disturbances during transport and three ways to repair a robot program."
      ko: "그리퍼와 팔의 상태 변화, 물체를 옮길 때 일어나는 네 가지 교란과 프로그램 복구 방법 세 가지."
    caption:
      en: "Follow the event markers at left from disturbance at step 112 through alarm at 122 and verification at 193 to resumption at 212. The scene in the middle collects several possible disturbances."
      ko: "왼쪽에서 교란이 일어난 112 step부터 경보가 울린 122, 검증한 193, 실행을 재개한 212까지 따라가자. 가운데 장면은 여러 교란 유형을 한데 그렸다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2611.04226v2#page=1
  - image: /paper/p/2611.04226/images/decision-flow.webp
    alt:
      en: "Flowchart from sensor checks to local candidates, verification, resumption and replanning."
      ko: "센서 관측을 확인하고 국소 복구 후보를 실행·검증한 뒤 원래 코드에 복귀하거나 replanning을 하는 흐름."
    caption:
      en: "Read the two tests on either side of Execute. One admits a feasible action. The other checks its effect before control returns to the program."
      ko: "Execute 양쪽의 두 검사를 보자. 왼쪽은 지금 실행할 수 있는 동작을 고르고, 오른쪽은 실제 효과를 확인한 뒤 원래 코드에 제어권을 돌려준다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2611.04226v2#page=2
  - image: /paper/p/2611.04226/images/can-placement.webp
    alt:
      en: "ARX X5 runs under displacement, a moving basket, an obstruction, a slip and a tipover."
      ko: "물체 이동, 바구니 이동, 경로 차단, 미끄러짐, 전도 상황에서 ARX X5의 실행을 비교한 사진."
    caption:
      en: "Compare the middle and bottom rows in columns two and three. The robot adjusts to the basket’s new location in one trial and passes to the left of an upright notebook in another."
      ko: "두 번째와 세 번째 열에서 가운데와 아래 행을 비교하자. 한 시행에서는 바구니의 새 위치에 맞추고, 다른 시행에서는 세워 둔 노트 왼쪽으로 돌아간다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2611.04226v2#page=5
---

## At a Glance

- **Problem.** A robot carrying a can might need a new drop point, a new grasp or a new route. A failure alarm alone leaves that choice open.
- **Contribution.** The agent checks which physical condition has changed, then chooses how much of its original program to reuse.
- **Novelty.** A local repair must pass two tests. Can the robot perform it now? Did it restore what the next operation needs?
- **Evidence.** Across 891 disturbed Encore runs in LIBERO-Disturb, adaptive recovery reached 79.01% success in 28.08 seconds on average. Replanning alone reached 65.77% in 36.37 seconds.
- **Limitation.** The benchmark injects one disturbance per episode. Persistent occlusion can also leave the robot unsure whether it holds the object.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The basket moves while the arm carries a can

In the second column of Figure 4, an ARX X5 is already holding a soda can when someone moves the basket. In the middle row, Encore takes the can to the left of the basket. In the bottom row, the robot with adaptive recovery puts it inside. Now look one column to the right. A notebook stands across the path. Encore hits it. The other robot goes around its left edge. Updating the destination solves a different problem from finding a way to reach it. [Fig. 4 and §V-F](https://arxiv.org/pdf/2611.04226v2#page=5) · [Authors’ descriptions of the recordings](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery#real-robot-demonstrations)

A robot-use agent (RUA) writes a program that calls perception and motion routines. The program still has the same goal after an interruption. It also has a limited number of physical steps left. To understand how the agent could handle the moved basket, we can follow the decision rules in Figure 2. The photographs show the outcomes. We cannot tell from the pictures which internal branches fired in those two hardware trials. [§III-A and Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2)

### Which observation has gone stale?

At each event the agent has a task phase, such as transport, and an event type. It first rules out checks that execution constraints or the budget prevent. It runs an eligible check if the phase and event require it **or** if the last diagnosis and current evidence reveal a gap, a contradiction or stale information. The second route matters here. The arm may have reached every commanded position even as the target of the next command moved. [§III-B](https://arxiv.org/pdf/2611.04226v2#page=3)

Three sources of evidence answer different questions.

| Check | What the agent can establish |
| --- | --- |
| Proprioception | End-effector position shows whether the arm arrived. Gripper aperture shows how far the fingers moved after the command. |
| Relational verification | Object motion relative to the tool and support surface helps establish whether the robot still carries the can. Alignment with the basket is a separate relation. |
| Scene regrounding | A fresh RGB-D view lets the agent group 3D points above the support surface and compare each cluster with the stored target shape and appearance. |

If the old location yields no match, the search extends to newly visible objects elsewhere. Only a unique match updates the target. Two plausible baskets would leave the destination unresolved. Even a sound grasp would then give the robot too little information to move the release point. [Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2) · [§III-B(c)](https://arxiv.org/pdf/2611.04226v2#page=3)

For the grasp, store two 3D positions at a reference instant during the current grasp. One is the estimated object center c, the other the measured end-effector position p, both in the robot base frame. At event t, compute the two displacement vectors since that instant. Equation 1 gives their disagreement as a single distance, `e_follow = ‖(c_t − c_ref) − (p_t − p_ref)‖₂`. Taking the difference first preserves direction. If the object and tool each move 3 cm but in opposite directions along one axis, the residual is 6 cm. [Eq. 1](https://arxiv.org/pdf/2611.04226v2#page=3)

There is a trap at the other extreme. If neither moves, the residual is zero even with the can sitting on the table. Both numbers here are illustrative. The check also considers how far the tool traveled, whether the target was visible, the finger gap and whether the can separated from its support. These observations help distinguish carrying a can from pushing it along the table. The paper gives no universal residual threshold for a secure hold.

{% assign flow = page.figures[1] %}
{% include paper-figure.html figure=flow lang="en" %}

### When can the original program resume?

**L1 reuses an operation.** If the basket moved sideways and the placement geometry still works, the agent can add the estimated translation δ to the recorded placement waypoints. For each affected waypoint j, `q′ⱼ = qⱼ + δ` and `R′ⱼ = Rⱼ`. This shifts the positions while keeping the tool orientation, feedback and retry routines. An uncertain basket reference must first pass the unique-match check. [§III-C(a)](https://arxiv.org/pdf/2611.04226v2#page=3)

The authors give a numerical example for the other end of the trip, before grasping the can. Their offline demo moves its center from (0.35, 0, 0.06) to (0.40, 0, 0.06) meters. Identity is consistent and height stays at 0.12 m. The horizontal shift of 5 cm clears the released diagnostic code’s 2.5 cm threshold. It returns `TARGET_TRANSLATED` and recommends moving the stored grasp template. The demo stops at that recommendation. These numbers belong to a test input, and the paper gives no measured displacement for the real basket. [Offline example](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery/blob/main/code/encore/offline_demo.py#L13-L25) · [Geometry and displacement tests](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery/blob/main/code/encore/main/system/diagnostic_core.py#L158-L169)

**L2 calls a skill.** A can lying on its side poses a different problem. Translating the old grasp preserves the approach angle that worked when it stood upright. When reuse is infeasible or its effect remains unverified, the agent can call a geometric routine or GraspVLA, a pretrained vision-language-action (VLA) policy for grasping. The skill bank also supports motion correction and placement. The authors describe how the agent selects and checks existing skills and give no new training loss for this selection. [Fig. 1](https://arxiv.org/pdf/2611.04226v2#page=1) · [§III-C(b)](https://arxiv.org/pdf/2611.04226v2#page=3) · [Ref. 32](https://arxiv.org/pdf/2611.04226v2#page=6)

Both levels use the same two decisions. Before acting, the agent checks that it has the skill, a valid target reference when needed and a feasible motion. Passing sets the admission flag a to 1. After acting, the agent gathers evidence for the condition the action was meant to restore. For a regrasp it checks attachment again. For a motion correction it reads robot state and execution feedback. A verified result sets v to 1. The original program resumes only when the next operation can start from the observed state. Either a rejected action or an unverified result sends the agent back to the diagnosis to consider another option. [§III-C](https://arxiv.org/pdf/2611.04226v2#page=3)

**L3 revises code.** If a notebook blocks the approach and local actions cannot restore a viable path, a multimodal large language model can use images, diagnostic findings and execution context to write corrective code with the available robot tools. During an interruption, the robot tries the revised motion and checks whether it can resume. If the program has already exited with the task unfinished, it executes a correction and checks the original goal directly. Eligibility and the remaining step budget limit further attempts. For the real can task, the can must stay in the basket after the gripper opens and the arm withdraws. [Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2) · [§III-C(c)](https://arxiv.org/pdf/2611.04226v2#page=3) · [§V-F](https://arxiv.org/pdf/2611.04226v2#page=5)

Two other systems make different decisions explicit. [ReCaP searches backward for the latest valid phase](/paper/p/2612.17848/) after an agent hands back control. [Context-Aware Failure Recovery learns to choose repair, replanning or termination](/paper/p/2612.06597/) from labeled failures. Here the key implementation question is which physical observation would allow the next operation to proceed.

## Evidence

### What changes when replanning becomes available?

LIBERO-Disturb keeps the instructions and success checks of 297 LIBERO Spatial, Object and Goal tasks. Each disturbed simulation has one event, which can last several control steps. The ten types cover object motion and orientation, grasp loss, arm retraction, receiver motion and a blocked path. The authors hold task, initialization and disturbance schedule fixed across methods. They log whether the event fired, its physical effect and whether the original task succeeded separately. A successful trial can therefore include an event that the program handled unaided. [§IV and Fig. 3](https://arxiv.org/pdf/2611.04226v2#page=4)

The following rows use the **891 matched Encore cases** in the recovery ablation. Time includes sensing, inference and recovery. The averages for time and control steps include failures. [§V-A and §V-C](https://arxiv.org/pdf/2611.04226v2#page=4) · [Table II](https://arxiv.org/pdf/2611.04226v2#page=5)

| Encore in simulation | Success | Mean time | Mean steps |
| --- | ---: | ---: | ---: |
| Original | 51.85% | 11.95 s | 403.81 |
| Reuse only, L1 | 64.87% | 12.97 s | 395.26 |
| Skills only, L2 | 58.14% | 10.47 s | 381.81 |
| Replanning only, L3 | 65.77% | 36.37 s | 469.35 |
| Local, L1 + L2 | 69.36% | 10.57 s | 349.01 |
| Full, L1 + L2 + L3 | 79.01% | 28.08 s | 406.05 |

Adding local options to replanning raises success by 13.24 percentage points and saves 8.29 seconds per trial on average. Starting from local recovery gives a different tradeoff. Adding replanning gains 9.65 points and costs 17.51 seconds. Those are differences between means over all trials. They give no duration for an individual model call.

The reason to keep all three options becomes clearer by reading across the disturbance columns. Under receiver shift, local and full recovery both reach 85.56%. When a board blocks the path, adding replanning raises success from 20.00% to 73.33%. Even among local repairs, L1 leads L2 on horizontal displacement (61.11% versus 42.22%), while L2 leads on pose change (58.02% versus 32.10%). Equal success rates on receiver shift leave open how often the full system actually called the model. [Table II](https://arxiv.org/pdf/2611.04226v2#page=5)

### Three comparisons with different denominators

| Evaluation | Comparison | Result |
| --- | --- | --- |
| Simulation, original agents and full recovery | Encore and RPent, 1,167 matched disturbed cases in total | Encore 51.85% → 79.01%, RPent 44.57% → 57.97%. [Table I](https://arxiv.org/pdf/2611.04226v2#page=4) |
| Simulation, eight recovery baselines | Encore, separate 297-case comparison | EPoG 59.60% vs local 70.03%. VoLoAgent 60.94% vs full 79.80%. [Table IV](https://arxiv.org/pdf/2611.04226v2#page=5) |
| Real robot, ARX X5 | Encore vs full, 200 trials across two tasks and both conditions | Clean 65.00% → 85.00%. Disturbed 22.50% → 80.00%. [Table V](https://arxiv.org/pdf/2611.04226v2#page=5) |

Encore refines code during development. RPent already uses execution traces to guide retries. On clean simulations Encore stays at 100.00%, while RPent rises from 58.89% to 73.33%. The authors attribute that gain to recovery from RPent’s own execution errors. The 79.80% result above belongs to the comparison with other recovery methods. Its mean time was 27.39 seconds. Mixing it with the 891-case ablation would change the cases as well as the method. [§II](https://arxiv.org/pdf/2611.04226v2#page=2) · [§V-B and §V-E](https://arxiv.org/pdf/2611.04226v2#page=4)

{% assign robot = page.figures[2] %}
{% include paper-figure.html figure=robot lang="en" %}

The hardware trials cover five disturbances for placing the can and three for inserting a marker into a rack slot. The methods section specifies RGB-D, end-effector position and finger opening. The hardware section leaves the camera mount and the trial count per condition unspecified. The 57.50-point gain under disturbance applies to the pooled tasks. The authors also flag that the target slot is hidden in the marker recordings. A visible release over the rack falls short of verifying the marker stayed in the slot after withdrawal. [§V-F and Fig. 4](https://arxiv.org/pdf/2611.04226v2#page=5) · [Marker recordings](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery#marker-insertion)

### How soon did the detector respond?

On 619 labeled Encore windows, GPT-6.1 Sol reached 97.42% accuracy with a 10.67% miss rate. The proposed detector reached 96.77% with a 6.00% miss rate. Mean delay from fault onset to the first correct alarm, including model request time, fell from 9.35 to 0.28 seconds. Arm motion and verification can still take time after that alarm. Figure 1 marks alarm, verification and resumption at three different steps. [§V-D](https://arxiv.org/pdf/2611.04226v2#page=4) · [Table III](https://arxiv.org/pdf/2611.04226v2#page=5)

## Further Analysis

For a robot that can often finish with its existing program, I would keep the checks for admitting a repair and verifying its effect separate. The authors identify persistent occlusion and contact failures beyond the skill bank as limits, and the single-event protocol leaves repeated drift open. [§VI](https://arxiv.org/pdf/2611.04226v2#page=5)

**Proposed check.** Following [ReSET’s comparison of two continuations from the same alarm](/paper/p/2612.24820/), replay each blocked path and receiver shift with and without permission to replan. Record actual model calls, time to verified resumption and successful trials lost or rescued under the same deadline.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 캔을 옮기던 로봇이 경보를 받아도 놓을 위치를 바꿀지, 다시 잡을지, 경로를 새로 짤지는 따로 판단해야 한다.
- **기여.** 로봇이 다음 동작에 필요한 물리적 조건 중 무엇이 달라졌는지 확인하고, 원래 프로그램을 어디까지 재사용할지 결정한다.
- **Novelty.** 국소 복구에는 검사가 두 번 들어간다. 실행 전에는 지금 가능한 동작인지, 실행 후에는 다음 동작에 필요한 조건을 회복했는지 확인한다.
- **검증.** LIBERO-Disturb에서 교란을 가한 Encore 891건의 성공률과 평균 소요 시간은 전체 방식이 79.01%와 28.08초, replanning 단독이 65.77%와 36.37초였다.
- **한계.** 벤치마크는 episode마다 교란을 하나씩 넣는다. 물체가 계속 가려지면 제대로 잡았는지 확인하기도 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 캔을 들고 가는 사이 바구니가 움직였다

Figure 4의 두 번째 열을 보면 ARX X5가 탄산음료 캔을 이미 집은 상태에서 누군가 바구니를 옮긴다. 가운데 행에서 Encore는 바구니 왼쪽으로 캔을 가져간다. 아래 행에서 복구 기능을 붙인 로봇은 캔을 바구니 안에 놓는다. 오른쪽으로 한 열만 이동하면 경로 한가운데 노트가 세워져 있다. Encore는 노트에 부딪히고, 복구 기능이 있는 로봇은 노트 왼쪽으로 돌아간다. 앞의 시행에서는 캔을 어디에 놓아야 하는지가 달라졌고 뒤의 시행은 그곳까지 가는 방법을 바꿔야 했다. [Fig. 4와 §V-F](https://arxiv.org/pdf/2611.04226v2#page=5) · [저자가 설명한 실물 시연](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery#real-robot-demonstrations)

Robot-use agent(RUA)는 물체를 찾고 팔을 움직이는 함수를 조합해 실행 가능한 프로그램을 짠다. 도중에 문제가 생겨도 처음 받은 목표는 유지된다. 로봇이 실제로 움직일 수 있는 step 수에는 한도가 있다. 그 안에서 바구니 위치가 달라진 상황에 어떻게 대응할 수 있는지 Figure 2의 규칙을 따라가 보자. 사진에서 확인할 수 있는 것은 실행 결과까지다. 두 실물 시행에서 내부적으로 어느 분기를 거쳤는지는 공개된 사진만으로 알 수 없다. [§III-A와 Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2)

### 어느 관측을 다시 확인해야 할까

이벤트가 발생할 때마다 agent는 작업이 어느 단계까지 진행됐고 어떤 종류의 이벤트가 발생했는지 확인한다. 실행 제약과 남은 step 수를 고려해 가능한 검사부터 추린다. 이 가운데 현재 단계와 이벤트가 요구하는 검사를 수행한다. 직전 진단과 새 증거를 대조해 보니 관측이 빠졌거나, 서로 모순되거나, 너무 오래되어 신뢰하기 어려운 경우에도 해당 검사를 수행한다. 바구니가 움직인 사례에서는 두 번째 조건이 중요하다. 팔이 지금까지 명령한 위치에 전부 도달했어도 앞으로 캔을 놓을 위치는 이미 달라졌을 수 있다. [§III-B](https://arxiv.org/pdf/2611.04226v2#page=3)

세 종류의 관측으로 서로 다른 질문에 답한다.

| 검사 | 이 검사로 확인하는 내용 |
| --- | --- |
| Proprioception | 로봇 자체의 상태를 읽는다. 말단 위치로 팔이 목표에 도착했는지, 그리퍼 벌림 폭으로 명령 후 손가락이 얼마나 움직였는지 확인한다. |
| Relational verification | 캔이 말단을 따라 움직이는지, 지지면에서 떨어졌는지 보면 계속 캔을 들고 있는지 판단할 수 있다. 캔과 바구니가 정렬되어 있는지는 따로 확인한다. |
| Scene regrounding | RGB-D를 새로 관측해 장면 속에서 목표물을 다시 찾는다. 지지면 위 3D 점들을 군집으로 나눈 뒤, 각 군집의 형상과 외관을 저장해 둔 목표물의 특징과 비교한다. |

원래 위치에 일치하는 물체가 없으면 다른 곳에서 새로 관측된 물체까지 찾는다. 일치하는 후보가 하나일 때만 목표 위치를 갱신한다. 예를 들어 비슷한 바구니 두 개가 모두 후보로 남으면 어느 쪽이 목적지인지 확정할 수 없다. 캔을 잘 들고 있다는 사실만으로는 내려놓을 위치를 바꿀 근거가 부족하다. [Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2) · [§III-B(c)](https://arxiv.org/pdf/2611.04226v2#page=3)

캔을 계속 잡고 있는지 확인하려면 이번에 잡았을 때의 한 시점을 기준으로 3차원 위치 두 개를 저장한다. 하나는 추정한 물체 중심 c, 다른 하나는 측정한 말단 위치 p다. 둘 다 로봇 베이스 좌표계로 나타낸다. 이벤트 t에서 기준 시점 이후의 변위 벡터를 각각 구한다. 식 1은 두 변위가 얼마나 어긋났는지 `e_follow = ‖(c_t − c_ref) − (p_t − p_ref)‖₂`라는 거리 하나로 표현한다. 벡터를 먼저 빼므로 방향도 반영한다. 예를 들어 캔과 말단이 같은 축을 따라 서로 반대 방향으로 3 cm씩 움직였다면 잔차는 6 cm다. [Eq. 1](https://arxiv.org/pdf/2611.04226v2#page=3)

반대로 캔과 말단이 모두 멈춰 있다면 캔이 여전히 테이블 위에 놓여 있어도 잔차는 0이다. 두 계산은 원리를 보여 주기 위한 예시다. 실제 검사는 말단이 충분히 이동했는지, 목표물이 보였는지, 손가락 사이가 얼마나 벌어졌는지, 캔이 지지면에서 떨어졌는지까지 함께 본다. 그래야 캔을 들고 이동한 경우와 테이블 위에서 밀기만 한 경우를 구분할 수 있다. 모든 상황에서 파지 성공을 판정할 잔차 임계값 하나를 논문이 제시하지는 않는다.

{% assign flow = page.figures[1] %}
{% include paper-figure.html figure=flow lang="ko" %}

### 원래 프로그램을 언제 다시 실행할 수 있을까

**L1은 원래 동작을 재사용한다.** 바구니가 옆으로 움직였어도 같은 자세로 캔을 놓을 수 있다면, 내려놓는 동작에 쓰이는 waypoint의 위치에 추정 이동량 δ를 더한다. 해당 waypoint j마다 `q′ⱼ = qⱼ + δ`, `R′ⱼ = Rⱼ`로 갱신한다. 위치는 옮기되 말단의 회전과 기존 피드백, 재시도 절차를 유지한다. 어느 바구니인지 불확실했다면 앞서 설명한 대로 목표물을 하나로 확정해야 이 조정을 적용할 수 있다. [§III-C(a)](https://arxiv.org/pdf/2611.04226v2#page=3)

저자들이 공개한 숫자 예시는 운반을 시작하기 전, 캔을 집으려는 상황이다. 오프라인 예제에서 캔의 중심은 미터 단위로 (0.35, 0, 0.06)에서 (0.40, 0, 0.06)으로 바뀐다. 같은 물체라는 조건을 주고 높이는 0.12 m로 유지한다. 수평 이동량 5 cm가 공개 진단 코드의 기준인 2.5 cm를 넘는다. 진단기는 `TARGET_TRANSLATED`를 반환하고 저장된 파지 위치를 평행이동하라고 권한다. 예제는 이 권고를 출력하는 데서 끝난다. 이 수치는 코드에 넣은 테스트 입력이다. 실물 바구니가 얼마나 이동했는지는 논문에 나오지 않는다. [오프라인 예제](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery/blob/main/code/encore/offline_demo.py#L13-L25) · [형상과 변위 검사](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery/blob/main/code/encore/main/system/diagnostic_core.py#L158-L169)

**L2는 복구 스킬을 호출한다.** 캔이 옆으로 쓰러지면 상황이 달라진다. 이전 파지 위치를 평행이동해도 세워진 캔에 맞춰 정해 둔 접근 각도가 그대로 남는다. 원래 동작을 쓸 수 없거나 실행 후 효과를 검증하지 못하면 기하 정보로 동작을 정하는 함수나 사전학습한 vision-language-action(VLA) 파지 policy인 GraspVLA를 호출할 수 있다. 스킬 목록에는 움직임을 바로잡거나 물체를 내려놓는 동작도 있다. 저자들은 기존 스킬을 선택하고 결과를 검사하는 규칙을 설명하며 이 선택을 학습하기 위한 새 loss는 제시하지 않는다. [Fig. 1](https://arxiv.org/pdf/2611.04226v2#page=1) · [§III-C(b)](https://arxiv.org/pdf/2611.04226v2#page=3) · [Ref. 32](https://arxiv.org/pdf/2611.04226v2#page=6)

두 수준 모두 같은 검사를 거친다. 실행 전에는 필요한 기능을 갖췄는지, 목표물을 참조해야 한다면 그 정보가 유효한지, 기하학적으로 가능한 동작인지 확인한다. 통과하면 실행을 허용해 a를 1로 둔다. 실행 후에는 해당 동작으로 회복하려던 조건을 다시 관측한다. 재파지한 뒤에는 물체가 그리퍼를 따라오는지 다시 확인한다. 팔의 움직임을 수정했다면 로봇 상태와 실행 피드백을 읽는다. 의도한 효과를 검증하면 v가 1이 된다. 관측된 상태에서 다음 동작을 시작할 수 있어야 원래 프로그램으로 돌아간다. 애초에 실행할 수 없었거나 실행 후 효과를 확인하지 못했다면 현재 진단을 바탕으로 다른 후보를 검토한다. [§III-C](https://arxiv.org/pdf/2611.04226v2#page=3)

**L3는 코드를 고친다.** 노트가 앞을 막았고 국소 복구로는 경로를 확보할 수 없다고 하자. Multimodal large language model은 현재 영상, 진단 결과, 실행 맥락을 받아 사용 가능한 로봇 도구 안에서 수정 코드를 작성한다. 동작 도중에 멈췄다면 수정한 동작을 실행하고 원래 프로그램을 이어갈 수 있는지 본다. 프로그램이 이미 끝났는데 목표를 달성하지 못했다면 추가 동작을 실행한 뒤 처음의 목표에 도달했는지 직접 확인한다. 다음 시도도 실행 요건과 남은 step 수를 충족해야 한다. 실물 캔 과제에서 최종 성공으로 인정받으려면 그리퍼를 열고 팔을 뺀 다음에도 캔이 바구니 안에 남아야 한다. [Fig. 2](https://arxiv.org/pdf/2611.04226v2#page=2) · [§III-C(c)](https://arxiv.org/pdf/2611.04226v2#page=3) · [§V-F](https://arxiv.org/pdf/2611.04226v2#page=5)

비슷한 문제를 다룬 연구를 보면 어떤 결정을 명시적으로 설계했는지 비교할 수 있다. [ReCaP는 제어권을 돌려받으면 뒤에서부터 재개할 수 있는 단계를 찾는다](/paper/p/2612.17848/). [Context-Aware Failure Recovery는 실패 사례에 붙인 정답으로 국소 수정, 재계획, 종료 중 하나를 고르는 법을 학습한다](/paper/p/2612.06597/). 이번 연구에서 구현할 때 중요한 질문은 어떤 물리적 관측을 얻어야 다음 동작을 허용할지다.

## 검증 결과

### Replanning을 허용하면 무엇이 달라지는가

LIBERO-Disturb는 LIBERO Spatial, Object, Goal의 297개 task에서 원래 언어 지시와 성공 판정을 유지한다. 교란을 가하는 시뮬레이션 한 회에 하나의 사건을 넣는다. 그 영향은 여러 control step에 걸칠 수 있다. 10개 유형은 물체 위치와 자세 변화, 파지 이탈, 팔이 뒤로 밀리는 상황, 목적지 이동, 경로 차단 등을 포함한다. 방법끼리 비교할 때는 task와 초기 상태, 교란 일정을 고정한다. 교란이 실제로 발생했는지, 어떤 물리적 효과가 있었는지, 원래 task를 완수했는지를 각각 기록한다. 그러므로 교란을 받았어도 프로그램이 스스로 처리한 시행까지 성공에 포함될 수 있다. [§IV와 Fig. 3](https://arxiv.org/pdf/2611.04226v2#page=4)

아래는 복구 수준을 바꿔 가며 비교한 **Encore 891건**이다. 소요 시간에는 관측, inference, 복구가 모두 들어간다. 평균 시간과 평균 control step 수는 실패한 시행도 포함해 계산했다. [§V-A와 §V-C](https://arxiv.org/pdf/2611.04226v2#page=4) · [Table II](https://arxiv.org/pdf/2611.04226v2#page=5)

| 시뮬레이션의 Encore 구성 | 성공률 | 평균 시간 | 평균 step 수 |
| --- | ---: | ---: | ---: |
| 원래 프로그램 | 51.85% | 11.95초 | 403.81 |
| 재사용만 허용한 L1 | 64.87% | 12.97초 | 395.26 |
| 스킬만 허용한 L2 | 58.14% | 10.47초 | 381.81 |
| Replanning만 허용한 L3 | 65.77% | 36.37초 | 469.35 |
| 국소 복구 L1 + L2 | 69.36% | 10.57초 | 349.01 |
| 전체 L1 + L2 + L3 | 79.01% | 28.08초 | 406.05 |

Replanning만 허용하던 시스템에 국소 복구를 더하면 성공률은 13.24%p 오르고 한 시행에 걸리는 시간은 평균 8.29초 짧아진다. 국소 복구에서 출발하면 비용의 방향이 바뀐다. Replanning을 추가하면 성공률이 9.65%p 오르는 대신 시간이 평균 17.51초 더 든다. 전체 시행의 평균끼리 뺀 값이므로 개별 모델 호출에 몇 초가 들었는지는 여기서 알 수 없다.

교란 유형에 따라 세 가지 선택지가 필요한 이유가 더 선명하게 드러난다. 바구니처럼 물체를 받아 줄 목표물이 이동했을 때는 국소 복구와 전체 방식의 성공률이 모두 85.56%였다. 판자가 경로를 막았을 때는 국소 복구에 replanning을 추가하자 성공률이 20.00%에서 73.33%로 올랐다. 국소 복구끼리 비교해도 수평 이동에서는 L1이 L2보다 높았고(61.11% 대 42.22%), 자세 변화에서는 L2가 L1보다 높았다(58.02% 대 32.10%). 목표물이 이동했을 때 두 구성의 성공률이 같다는 사실만으로 전체 방식이 모델을 몇 번 호출했는지까지 알 수는 없다. [Table II](https://arxiv.org/pdf/2611.04226v2#page=5)

### 분모가 다른 세 가지 비교

| 평가 환경 | 비교 조건 | 결과 |
| --- | --- | --- |
| 시뮬레이션에서 원래 agent와 전체 방식 비교 | Encore와 RPent를 합해 교란 1,167건 | Encore 51.85% → 79.01%, RPent 44.57% → 57.97%. [Table I](https://arxiv.org/pdf/2611.04226v2#page=4) |
| 시뮬레이션에서 기존 복구 방식 8종과 비교 | Encore에서 별도로 대조한 297건 | EPoG 59.60% 대 국소 복구 70.03%. VoLoAgent 60.94% 대 전체 방식 79.80%. [Table IV](https://arxiv.org/pdf/2611.04226v2#page=5) |
| 실물 ARX X5 | 두 task의 정상·교란 조건을 합해 총 200회, 기존 Encore와 전체 방식 비교 | 정상 65.00% → 85.00%. 교란 22.50% → 80.00%. [Table V](https://arxiv.org/pdf/2611.04226v2#page=5) |

Encore는 개발 중 피드백을 받아 코드를 다듬는다. RPent는 원래부터 실행 기록을 보고 재시도를 결정한다. 외부 교란을 넣지 않은 시뮬레이션에서 Encore는 성공률 100.00%를 유지했고 RPent는 58.89%에서 73.33%로 올랐다. 저자들은 RPent가 자체적으로 일으킨 실행 오류도 복구했기 때문이라고 해석한다. 위 표의 79.80%는 다른 복구 방식과 비교한 결과다. 이때 평균 시간은 27.39초였다. 이 수치를 891건의 ablation 결과와 직접 대조하면 방법과 함께 평가 사례도 달라진다. [§II](https://arxiv.org/pdf/2611.04226v2#page=2) · [§V-B와 §V-E](https://arxiv.org/pdf/2611.04226v2#page=4)

{% assign robot = page.figures[2] %}
{% include paper-figure.html figure=robot lang="ko" %}

실물에서는 캔을 바구니에 넣을 때 다섯 가지, 마커를 거치대 슬롯에 꽂을 때 세 가지 교란을 시험했다. 방법 절은 RGB-D와 말단 위치, 그리퍼 벌림 폭을 진단 입력으로 명시한다. 실물 실험 절에는 카메라 장착 위치와 조건별 시행 수가 없다. 교란 조건에서 얻은 57.50%p 상승은 두 과제를 합친 결과다. 저자는 실물 마커 영상에서 목표 슬롯이 가려져 있다는 점도 밝힌다. 거치대 위에서 마커를 놓는 장면까지 보이더라도 팔이 물러난 뒤 슬롯 안에 남았는지 확인하기는 어렵다. [§V-F와 Fig. 4](https://arxiv.org/pdf/2611.04226v2#page=5) · [마커 시연의 관측 범위](https://github.com/AKONLUSE/diagnosis-guided-adaptive-recovery#marker-insertion)

### 경보는 얼마나 빨리 울렸나

정답을 표시한 Encore 관측 구간 619개에서 GPT-6.1 Sol은 정확도 97.42%, 미탐률 10.67%였다. 제안한 진단기는 정확도 96.77%, 미탐률 6.00%였다. 이상이 발생하고 첫 올바른 경보가 울리기까지의 평균 지연은 모델 요청 시간까지 포함해 9.35초에서 0.28초로 줄었다. 경보가 울린 뒤에도 팔을 움직이고 복구 결과를 검증할 시간이 필요하다. Figure 1은 경보, 검증, 재개가 일어난 step을 따로 표시한다. [§V-D](https://arxiv.org/pdf/2611.04226v2#page=4) · [Table III](https://arxiv.org/pdf/2611.04226v2#page=5)

## 추가 분석

기존 코드로 상당수 과제를 끝낼 수 있는 로봇이라면 필자는 복구 동작을 허용하는 검사와 실행 후 효과를 확인하는 검사를 분리해 두겠다. 저자는 오래 지속되는 가림과 보유한 스킬로 처리하기 어려운 접촉 실패를 한계로 꼽으며, 한 번씩 교란을 주는 평가에서는 오차가 여러 번 누적된 상황이 남는다. [§VI](https://arxiv.org/pdf/2611.04226v2#page=5)

**확인 제안.** [ReSET이 같은 경보 시점에서 두 실행을 비교한 방식](/paper/p/2612.24820/)을 따라 경로 차단과 목표물 이동 각각에서 replanning 허용 여부만 바꿔 다시 실행해 볼 수 있다. 실제 모델 호출 수, 검증을 거쳐 원래 코드로 돌아가기까지의 시간, 같은 마감 시간 안에서 개입으로 성공을 되찾거나 잃은 횟수를 기록한다.
