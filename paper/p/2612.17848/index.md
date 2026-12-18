---
layout: paper-brief
nav_exclude: true
section: paper
title: "ReCaP: Resumable Code as Policy with On-Demand LLM Recovery"
description: "Where should robot code resume after an LLM repairs a failed grasp? On simulated single disturbances, ReCaP reached 62% success versus 47% for code given a warning."
paper_id: arxiv:2612.17848
permalink: /paper/p/2612.17848/
comment_id: paper-2612.17848
date: 2026-12-14
last_modified_at: 2026-12-18
published_on: 2026-12-11
language: en
comments: true
authors: ["Sreevatsank Kadaveru", "Ushasi Ghosh", "Dinesh Bharadia"]
affiliations: ["University of California San Diego"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.17848v1
aliases: ["ReCaP", "Resumable Code as Policy", "ReCaP Coding Standard", "Code-as-Monitor", "roboSEUBench"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.17848v1
summary: "After an LLM repairs a failed grasp, ReCaP checks the object’s current position to decide which step the robot can skip. With one simulated disturbance, it completed 62% of tasks, compared with 47% for code given a warning and 83% for an LLM directing the whole episode."
summary_ko: "ReCaP는 LLM이 물체를 다시 잡은 뒤 위치를 확인해 어느 동작부터 코드를 이어서 실행할지 정한다. 시뮬레이션에서 교란을 한 번 가하자 task 성공률은 사전 경고를 받은 코드가 47%, ReCaP가 62%, LLM이 전 과정을 지휘한 경우가 83%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.system, contribution.benchmark, artifact.policy, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.taxonomy, system.rua, system.code-as-policy, agent.skill-library, agent.code-generation, agent.failure-recovery, agent.tool-use, goal.compute-efficiency, goal.robustness]
featured_tags: [system.code-as-policy, agent.failure-recovery, execution.event-triggered-control, statistics.paired-trials, armmodel.xarm-7]
conditions:
  - label: "Offline code and skill discovery · DeepSeek V4.1-Flash as actor and verifier · 32 tasks and 8 development upset types"
    source: "§III-B, Fig. 2 and §V, pp. 3–5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, role.executor, role.verifier, agent.self-verification, action.policy-code, trainstage.training-free, evalenv.simulation, bench.libero-pro, bench.maniskill3, bench.robocasa365, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, exposure.in-distribution, statistics.paired-trials]
  - label: "roboSEUBench · one phase-dependent upset and a matched clean rollout across five simulators"
    source: "Table I, Fig. 3 and §IV, pp. 4–5"
    tags: [resourcerole.introduced, evalenv.simulation, bench.libero-pro, bench.maniskill3, bench.robocasa365, statistics.paired-trials, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.stress-test, object.clutter, object.occlusion, robust.sensor-failure, robust.object-perturbation, robust.visual-shift, robust.calibration-drift, robust.recovery-trial]
  - label: "ReCaP Hybrid · compiled policy and monitor with Qwen3.8-27B recovery · 62% success under single upsets"
    source: "Fig. 1B, §III-A, §§V–V-A and Fig. 7A, pp. 1–3, 5, 7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.llm, lineage.llm, role.controller, role.verifier, role.executor, modality.language, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, evalenv.simulation, bench.libero-pro, bench.maniskill3, bench.robocasa365, evalcoverage.multi-task-evaluation, scenario.multi-stage, exposure.in-distribution, exposure.out-of-distribution, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Compiled baselines · general, task-tuned and warning-prompted code · 16%, 30% and 47% under single upsets"
    source: "Fig. 1B and §V-A, pp. 1, 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, bench.maniskill3, bench.robocasa365, action.policy-code, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.recovery-trial, metric.success-rate]
  - label: "Direct Agent · Qwen3.8-27B calls tools throughout the episode · 83% under single upsets"
    source: "Fig. 1B, §V-A and Fig. 7, pp. 1, 5, 7"
    tags: [methodrole.baseline, modelname.qwen, family.llm, role.controller, evalenv.simulation, bench.libero-pro, bench.maniskill3, bench.robocasa365, action.discrete-skill, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.recovery-trial, metric.success-rate]
  - label: "General CaP and Direct Agent · seen and unseen tasks"
    source: "Fig. 1A and §V-A, pp. 1, 5"
    tags: [methodrole.baseline, evalenv.simulation, exposure.held-out, unseen.unseen-task, split.task-split, protocol.closed-loop-rollout, metric.success-rate, goal.generalization]
  - label: "RCS, specialized skills and hand-back directive · matched unassisted failures and false alarms"
    source: "§III-B, §V-B and Fig. 4, pp. 4–6"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, probe.counterfactual-test, statistics.paired-trials, robust.recovery-trial, protocol.closed-loop-rollout, metric.recovery-rate, metric.success-rate]
  - label: "CaM and parallel Multi-CaM · alarms scored against unassisted outcomes"
    source: "§III-B, §V-C and Fig. 5A–B, pp. 4, 6–7"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, probe.counterfactual-test, role.verifier, role.router, execution.event-triggered-control, statistics.paired-trials, metric.intervention-rate]
  - label: "LLM Watcher · scene images before and after motion, with history and thinking variants"
    source: "Fig. 5 and §V-C, pp. 6–7"
    tags: [methodrole.baseline, modelname.qwen, family.llm, role.verifier, evalenv.simulation, probe.controlled-ablation, statistics.paired-trials, metric.intervention-rate]
  - label: "ReCaP Hybrid and Direct Agent · off, low and xhigh reasoning under seen, near-OOD and far-OOD upsets"
    source: "§V-E and Fig. 7, pp. 7–8"
    tags: [methodrole.ablation, evalenv.simulation, modelname.qwen, family.llm, probe.controlled-ablation, exposure.in-distribution, exposure.out-of-distribution, robust.recovery-trial, metric.success-rate]
  - label: "RoboNEST · physical xArm7 · wrist check and external re-localization after a grasp loss"
    source: "Fig. 8 and §VI, p. 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, scenario.tabletop, cameraview.multi-view, task.grasping, task.regrasping, action.gripper-command, execution.closed-loop, robust.recovery-trial, protocol.qualitative-demo, transfer.sim-to-real]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input]
      - [cameraview.external-camera, origin.measured, use.controller-feedback]
figures:
  - image: /paper/p/2612.17848/images/recap-stackcube.webp
    alt:
      en: "StackCube phases, monitor and recovery agent linked by an alarm, a hand-back arrow and shared state."
      ko: "알람과 제어권 반환 화살표, 공유 상태로 연결된 StackCube의 네 단계와 monitor, 복구 agent."
    caption:
      en: "Follow the red alarm to the recovery agent and the purple arrow back to the code. The lower-left box marks the cube as lifted, so the arrow returns to Place. The text on this page describes a different height after the re-grasp."
      ko: "빨간 알람을 따라 복구 agent로 갔다가 보라색 화살표를 따라 코드로 돌아온다. 왼쪽 아래 상자는 큐브를 이미 들어 올린 상태라 Place로 향한다. 이 페이지의 본문은 재파지 직후 높이 조건을 다르게 설명한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.17848v1#page=3
  - image: /paper/p/2612.17848/images/recap-handback.webp
    alt:
      en: "Six hybrid controllers compared by how interventions end, episode success, token use, rescues and harm."
      ko: "여섯 가지 hybrid 구성별 개입 종료 방식과 episode 성공률, 토큰 수, 복구 효과와 피해를 비교한 그래프."
    caption:
      en: "In A, compare the red takeover bar in RCS + Skills with the green hand-back bar in ReCaP Hybrid. Read success and tokens per episode to their right. The percentages above B use separate groups of unassisted failures and successes."
      ko: "A에서 RCS + Skills의 빨간색 takeover와 ReCaP Hybrid의 초록색 hand-back을 비교하고 오른쪽의 성공률과 episode당 토큰 수를 읽는다. B 위쪽 백분율은 무개입 실패와 성공을 구분해 계산했다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.17848v1#page=6
  - image: /paper/p/2612.17848/images/recap-regrasp.webp
    alt:
      en: "The xArm7, an empty gripper, the dropped target in box 1 and the target back in the gripper."
      ko: "xArm7과 빈 그리퍼, 1번 상자 안에 검출된 목표물, 다시 물체를 잡은 그리퍼."
    caption:
      en: "The two wrist views show the loss and the restored grasp. In between, the external camera locates the green target in box 1. The last frame verifies the grasp."
      ko: "손목 카메라로 파지가 풀린 순간과 다시 잡은 결과를 확인한다. 그 사이 외부 카메라가 1번 상자에 표시한 초록색 물체의 위치를 찾는다. 마지막 장면에서 확인되는 것은 재파지다."
    locator: "Fig. 8 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.17848v1#page=8
---

## At a Glance

- **Problem.** If a cube slips during a lift, a robot script can lose track of which steps still need doing. An LLM can follow the whole episode, at a cost even on routine moves.
- **Contribution.** ReCaP runs the task and its monitor in code. When the monitor calls for help, an LLM can repair the scene or adjust the controller, then give control back.
- **Novelty.** Each phase specifies what must hold before it starts and what must change by the end. The runtime checks those conditions again after a repair.
- **Evidence.** With one disturbance in simulation, success was 47% for code given advance warning, 62% for ReCaP Hybrid and 83% for Direct Agent.
- **Limitation.** The physical xArm7 demonstration shows a re-grasp. The paper gives no aggregate hardware success rate.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### The cube slips. Which command comes next?

Suppose the robot must stack a red cube on a green one. The gripper closes around red, the arm starts to rise and the cube falls out. Running the next line of a script could move an empty gripper over green. Restarting from the first line creates a different problem if a recovery agent has already picked red up again. The first step assumes an empty gripper. The right place to resume depends on what the repair actually accomplished. [StackCube, §III-A](https://arxiv.org/pdf/2612.17848v1#page=2)

The ReCaP Coding Standard (RCS) breaks the script into phases that can each be entered again. A phase checks a precondition P against the current observation, calls its tools, then checks a postcondition Q against a fresh observation. Each Q describes a physical effect. A motion call can return normally while the effect is still missing.

| Phase | P before acting | Q after acting |
| --- | --- | --- |
| Find | Gripper empty | Target visible |
| Grasp | Target localized | Cube held |
| Lift | Cube held | Cube raised |
| Place | Cube raised | Cubes stacked |

The compiled Code-as-Policy (CaP) executes the phases. Code-as-Monitor (CaM) reads tool calls, their results and scene feedback. It can inspect the scene with perception tools but cannot move the robot. A failed precondition, a tool error or a missing effect halts the phase between calls and produces a structured report. In StackCube the gripper holds the cube at the start of Lift, but the height check Q3 fails. The phase exposes that failure immediately, without hiding it inside a retry loop. [Runtime and escalation, Fig. 2](https://arxiv.org/pdf/2612.17848v1#page=3)

An alarm summons Qwen3.8-27B with access to inspection and motion skills. The agent can inspect the gripper, find the fallen cube and pick it up. The prompt asks it to make the necessary repair and return control promptly. A limit of ten tool calls per intervention forces a return even if the repair is incomplete. The paper gives no time limit in seconds for those ten calls. [Runtime budget, §V](https://arxiv.org/pdf/2612.17848v1#page=5)

### What survives the interruption?

The host keeps three kinds of state outside the phase functions. Task intent fixes the goal, target and destination. The scene record holds detections, object handles and 3D poses that motion can invalidate. A third record stores parameters such as the selected camera, grasp offsets and joint limits. The agent can update these through checked interfaces. A new camera choice can survive the return to code while an old cube location must be measured again. This separation also lets the agent compensate for a lasting fault without editing the script. [Shared state, §III-A](https://arxiv.org/pdf/2612.17848v1#page=3)

On return, the host refreshes the observations and checks the final effect first. If the cubes are stacked, execution ends. Otherwise a deterministic routine called the reconciler works backward and picks the latest phase whose P holds and whose Q remains false. An empty gripper sends the robot back to acquiring the cube. A successful re-grasp leaves one more question.

**Is the cube high enough?** The prose and the drawing on page 3 give different answers. In the text, the gripper holds the cube but has yet to raise it, so the program resumes at Lift. Place fails its entry test P4, while Lift has P3 true and Q3 false. In the purple box in Figure 2, the cube is already raised and the stack is incomplete. P4 is true and Q4 is false, so the program resumes at Place. These are two applications of the same rule to different states. The paper does not establish a single observed height for that hand-back. [Reconciliation and Fig. 2](https://arxiv.org/pdf/2612.17848v1#page=3)

### How the authors decide which skills to keep

ReCaP extends [ASPIRE’s procedure for checking a repair before saving it as a skill](/paper/p/2607.00272/). During development, DeepSeek V4.1-Flash plays both roles. An actor proposes routines from execution traces and a verifier tests them. The authors develop task skills on 32 tasks and use eight disturbance types on those tasks to develop monitoring and recovery skills. This process selects code through rollouts. The paper specifies no gradient update to either language model. [Skill discovery, §III-B](https://arxiv.org/pdf/2612.17848v1#page=3) · [Development, §V](https://arxiv.org/pdf/2612.17848v1#page=5)

A task skill earns credit for completing clean trials. To evaluate a monitor, the authors replay the same task, initialization and disturbance with help disabled. Suppose a shadow crosses the table but leaves the cube visible. If unaided code succeeds, an alarm counts as false even though the lighting really changed. The monitor score subtracts the share of unaided successes flagged from the share of unaided failures flagged. The best monitor on validation trials should catch failures while letting the robot handle harmless changes itself.

The recovery score asks what changed after an alarm. **Rescue** is the share of all unaided failures that succeed with assistance. **Harm** is the share of falsely flagged unaided successes that fail with assistance. The verifier subtracts harm from rescue. A missed alarm leaves an episode in the rescue denominator, while a successful episode with no alarm never enters the harm denominator. Because the rates use different denominators, their difference can select a skill without measuring the change in overall task success. [Objectives R1 and R2, §III-B](https://arxiv.org/pdf/2612.17848v1#page=4)

## Evidence

### A single event can leave a lasting fault

The authors’ roboSEUBench wraps LIBERO-PRO, SimplerENV, ManiSkill3, RoboCasa365 and BEHAVIOR-1K in a common tool interface. It specifies 38 disturbances in nine categories. A grasp loss requires an object in the gripper. A topple must happen before the grasp. One injection can leave a camera obscured for the rest of the run. The authors pair each disturbed episode with a clean run from the same randomized start and score completion of the full task. For the separate rescue comparison, both runs experience the same disturbance and only one gets help. [Table I and Fig. 3](https://arxiv.org/pdf/2612.17848v1#page=4) · [Protocol, §IV](https://arxiv.org/pdf/2612.17848v1#page=5)

| Simulation on roboSEUBench | Clean success | Single upset | Source |
| --- | --- | --- | --- |
| One general program for all development tasks | 50% | 16% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| Code tuned separately for each task | 86% | 30% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| Task tuning plus a warning and example upsets | 89% | 47% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| ReCaP Hybrid with on-demand recovery | 83% | 62% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| Direct Agent choosing tools throughout | 78% | 83% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |

Adding the warning and examples raises success under disturbance by 17 percentage points. Against that stronger compiled baseline, ReCaP gains 15 points on disturbed runs and loses six on clean runs. Direct Agent leads ReCaP by 21 points on disturbed runs. The paper gives percentages without the trial counts behind these bars. The five-point rise for Direct Agent from clean to disturbed runs warrants particular caution when interpreting small differences. [Baseline construction, §V-A](https://arxiv.org/pdf/2612.17848v1#page=5)

### What a prompt to return control buys

An instruction to give control back is hard to follow in an unstructured script. With that instruction, Flat restarts the whole task in 64% of interventions. RCS provides valid entry points, but without the instruction or specialized skills the agent takes over in 79% of interventions. Figure 4A also lets us hold both RCS and specialized skills in place and change the instruction.

{% assign results = page.figures[1] %}
{% include paper-figure.html figure=results lang="en" %}

Without the instruction, the agent takes over in 81% of calls for help. With the instruction, ReCaP Hybrid hands control back to an intermediate phase in 80% of calls for help. Mean output falls from 3,000 to 1,300 tokens per episode and input from 251,000 to 59,000. With the same phase structure and specialized skills, asking the agent to return control reduced task success from 76% to 62%. The green bar measures how interventions end. The success column measures how episodes end. [Fig. 4A and §V-B](https://arxiv.org/pdf/2612.17848v1#page=6)

Panel B helps explain the gap. The fraction of unaided failures rescued falls from 65% to 45% across that comparison, while harm stays at 3%. Among controllers instructed to hand back, adding specialized skills to RCS raises rescue from 37% to 45% and cuts harm from 6% to 3%. A skill can make a short intervention more useful while longer involvement still saves more failing episodes. [Fig. 4B](https://arxiv.org/pdf/2612.17848v1#page=6)

### Which calls account for the cost?

The policy and monitor run without LLM tokens, yet clean runs can still raise alarms. Multi-CaM runs several monitors in parallel and calls for help if any monitor flags a problem. This reduces the fraction of missed failures from 14.3% for the median single monitor to 2.9%, at a false alarm rate of 54.5%. An alternative LLM Watcher checks images before and after each motion, the goal and tool history. Even clean episodes cost 1,000–2,400 output tokens across the Watcher configurations. [Fig. 5](https://arxiv.org/pdf/2612.17848v1#page=6) · [Monitor comparison, §V-C](https://arxiv.org/pdf/2612.17848v1#page=7)

With no injected faults, Direct Agent uses 11.5 times as many runtime output tokens and 15.7 times as many input tokens as ReCaP. Initial code synthesis takes about 150 minutes and 30 refinement rounds per task. [Development cost, §V](https://arxiv.org/pdf/2612.17848v1#page=5) When the authors include development tokens and assume a 10% disturbance rate, cumulative output breaks even after roughly 2,470 episodes. This calculation leaves robot cycle time and monetary cost open. [Fig. 6](https://arxiv.org/pdf/2612.17848v1#page=7) · [Cumulative tokens, Fig. 1C](https://arxiv.org/pdf/2612.17848v1#page=1)

Both ReCaP and Direct Agent use Qwen3.8-27B online. At low reasoning effort, ReCaP scores 75% on familiar disturbance types, 86% on new types within familiar categories and 42% on entirely new categories. Direct Agent scores 81%, 92% and 79% respectively. The 37-point gap in the last group stands out. Raising ReCaP’s effort from off to xhigh changes only the recovery calls. Overall success rises from 62% to 69% as output rises from 530 to 16,600 tokens per disturbed episode. A larger reasoning budget has no way to help an episode that never triggers the agent. [Fig. 7, §V-E](https://arxiv.org/pdf/2612.17848v1#page=7)

### What the real arm verifies

On the RoboNEST tabletop, the authors knock a green target labeled “peas” out of the gripper of a seven-axis xArm7 during transport. The wrist camera shows the empty gripper. An external camera finds the target on the table in box 1. The arm grasps it again and the wrist camera shows the target between the fingers. The authors also report testing 12 benchmark disturbances on hardware. They give neither aggregate completion counts nor a matched hardware baseline for those tests. [Fig. 8 and §VI](https://arxiv.org/pdf/2612.17848v1#page=8)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

The useful design choice is to record which physical effect still needs verification. For a dropped cube, a separate height check lets the same code accept repairs of different scope.

**Limitation (authors).** Persistent faults that demand repeated diagnosis beyond the adjustable parameters can justify keeping the agent in control. [§VII](https://arxiv.org/pdf/2612.17848v1#page=8)

**Proposed check.** Replay identical grasp losses and persistent camera faults with and without the hand-back instruction, recording completion, repeated alarms and time to finish to see when an early return costs more time than it saves.

### Related Papers

- [How CaAP preserves program state during control handoffs](/paper/p/2611.40563/)
- [How SCALPEL checks the physical handoff after a code edit](/paper/p/2612.23648/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 큐브를 들어 올리다 놓치면 기존 코드의 다음 동작이 현재 상태와 맞지 않을 수 있다. LLM이 매번 다음 동작을 고르면 평소에도 추론 비용이 든다.
- **기여.** ReCaP는 평소에 코드로 작업을 실행하고 감시한다. 알람이 울리면 LLM이 물체를 다시 잡거나 제어 설정을 바꾼 뒤 코드에 제어권을 돌려준다.
- **핵심 설계.** 단계마다 시작 조건과 완료 조건을 둔다. 복구 후 두 조건을 다시 검사해 어디서 실행을 이어갈지 정한다.
- **검증.** 시뮬레이션에서 한 번 교란했을 때 사전 경고를 받은 코드의 성공률은 47%, ReCaP Hybrid는 62%, Direct Agent는 83%였다.
- **한계.** 실물 xArm7 시연에서 확인되는 결과는 재파지다. 실물 실험을 합산한 성공률은 제시하지 않았다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 큐브를 놓쳤다. 다음에는 무슨 동작을 해야 할까?

빨간 큐브를 초록 큐브 위에 쌓는 StackCube를 생각해 보자. 그리퍼가 빨간 큐브를 잡았지만 팔이 올라가는 도중 큐브가 빠졌다. 그대로 다음 줄을 실행하면 빈 그리퍼가 초록 큐브 위로 이동할 수 있다. 복구 agent가 빨간 큐브를 다시 잡았다면 처음부터 실행하는 것도 곤란하다. 첫 단계는 그리퍼가 비어 있다고 가정하기 때문이다. 복구 과정에서 실제로 어디까지 해냈는지 알아야 다음 동작을 고를 수 있다. [StackCube, §III-A](https://arxiv.org/pdf/2612.17848v1#page=2)

ReCaP Coding Standard(RCS)는 중간에 멈췄다가 다시 들어갈 수 있는 단위로 코드를 나눈다. 각 단계는 현재 관측으로 시작 조건인 precondition P를 확인한 뒤 도구를 호출한다. 호출이 끝나면 새 관측으로 완료 조건인 postcondition Q를 검사한다. Q는 물리적으로 무엇이 달라졌어야 하는지를 나타낸다. 팔을 올리는 함수가 정상적으로 끝났어도 큐브가 테이블에 남아 있다면 들어 올리기는 실패다.

| 단계 | 동작 전 P | 동작 후 Q |
| --- | --- | --- |
| Find | 그리퍼가 비어 있다 | 목표물이 보인다 |
| Grasp | 목표물 위치를 안다 | 큐브를 잡았다 |
| Lift | 큐브를 잡고 있다 | 큐브를 들어 올렸다 |
| Place | 큐브를 들어 올린 상태다 | 두 큐브가 쌓였다 |

미리 작성한 Code-as-Policy(CaP)가 각 단계를 실행한다. Code-as-Monitor(CaM)는 도구 호출과 반환값, 장면의 변화를 읽는다. 물체를 확인하는 도구는 쓸 수 있지만 로봇을 움직일 권한은 없다. 시작 조건이 맞지 않거나, 도구에서 오류가 나거나, 완료 조건을 충족하지 못하면 다음 도구를 부르기 전에 멈추고 그때까지의 상태를 정해진 형식으로 보고한다. StackCube에서는 큐브를 잡고 Lift에 진입했지만 높이 검사 Q3에서 실패한다. 함수 내부에서 재시도를 반복하지 않으므로 monitor가 실패 시점을 알 수 있다. [실행과 개입 요청, Fig. 2](https://arxiv.org/pdf/2612.17848v1#page=3)

알람이 울리면 Qwen3.8-27B가 복구를 맡는다. 그리퍼 안을 확인하고, 떨어진 큐브를 찾고, 다시 집는 데 필요한 관측·동작 도구를 쓸 수 있다. 프롬프트는 필요한 부분을 고치면 곧바로 제어권을 반환하라고 지시한다. 한 번 개입할 때 도구를 열 번 부르면 복구가 덜 끝났어도 실행기가 제어권을 회수한다. 이 열 번을 몇 초 안에 끝내야 하는지는 논문에 명시하지 않았다. [실행 중 호출 제한, §V](https://arxiv.org/pdf/2612.17848v1#page=5)

### 복구가 끝나면 무엇을 남기고 무엇을 다시 읽을까?

실행기는 단계별 함수 밖에서 세 종류의 상태를 관리한다. 첫째, 작업 목표와 대상, 목적지는 고정한다. 둘째, 현재 검출 결과와 물체를 가리키는 식별자, 3D pose는 움직임으로 값이 낡을 수 있어 갱신한다. 셋째, 어느 카메라를 볼지, 파지 위치를 얼마나 보정할지, 관절을 어디까지 움직일지 같은 설정은 실행기가 검사를 거쳐 변경을 허용한다. 카메라를 바꿨다면 코드로 돌아간 뒤에도 그 선택은 유지하되 큐브의 위치는 다시 측정한다. 따라서 고장이 계속돼도 설정을 바꿔 보완할 수 있는 경우에는 코드를 다시 쓸 필요가 없다. [공유 상태, §III-A](https://arxiv.org/pdf/2612.17848v1#page=3)

제어권이 돌아오면 실행기는 관측을 갱신하고 마지막 단계의 완료 조건부터 확인한다. 큐브가 이미 쌓여 있으면 작업을 끝낸다. 아직이라면 실행을 재개할 단계를 고르는 함수인 reconciler가 마지막 단계부터 거꾸로 훑는다. P가 참이고 Q는 거짓인 단계를 처음 만나면 거기서 시작한다. 그리퍼가 비어 있다면 다시 집는 과정으로 돌아간다. 이미 집었다면 한 가지 더 확인해야 한다.

**큐브를 충분히 들어 올렸는가?** 원문 3쪽의 본문과 그림은 이 질문에 각각 다른 답을 준다. 본문에서는 큐브를 다시 잡았지만 아직 들어 올리지 않았으므로 Lift부터 실행한다. Place의 시작 조건 P4가 거짓이고 Lift의 P3는 참, Q3는 거짓이다. 반면 Figure 2의 보라색 상자에서는 이미 큐브를 들어 올렸고 쌓기만 남았다. P4가 참이고 Q4가 거짓이라 Place로 바로 간다. 같은 규칙에 서로 다른 복구 상태를 대입하면 두 경로를 모두 설명할 수 있다. 이 예시에서 실제 제어권 반환 시점의 높이가 어느 쪽이었는지는 원문만으로 확정하기 어렵다. [실행 재개 규칙과 Fig. 2](https://arxiv.org/pdf/2612.17848v1#page=3)

### 어떤 skill을 남길지 정하는 기준

ReCaP는 [ASPIRE가 코드 수정법을 검증한 뒤 skill로 보관하는 방식](/paper/p/2607.00272/)을 감시와 복구까지 확장했다. 개발 단계에서는 DeepSeek V4.1-Flash가 두 역할을 맡는다. Actor가 실행 기록에서 재사용할 만한 절차를 제안하고 verifier가 시험한다. 저자들은 32개 task로 기본 조작 skill을 개발하고 같은 task에 여덟 종류의 교란을 가해 감시와 복구용 skill을 선별했다. 이 과정에서 rollout 결과로 선택하는 대상은 코드다. 두 언어 모델의 가중치를 gradient로 갱신하는 절차는 기술하지 않았다. [Skill 탐색, §III-B](https://arxiv.org/pdf/2612.17848v1#page=3) · [개발 조건, §V](https://arxiv.org/pdf/2612.17848v1#page=5)

기본 조작 skill은 교란 없이 작업을 완료하는지로 평가한다. 감시 코드를 평가할 때는 task와 초기 상태, 교란이 같은 시행에서 복구 agent의 도움을 끄고 결과를 본다. 예를 들어 테이블에 그림자가 졌어도 큐브가 계속 잘 보인다고 하자. 코드만으로 작업을 마쳤다면 조명이 실제로 바뀌었더라도 개입을 요청한 것은 오경보다. 무개입 실패 중 알람을 울린 비율에서 무개입 성공 중 알람을 울린 비율을 빼서 감시 코드의 점수로 쓴다. 이 점수로 검증용 시행에서 후보를 고르면, 그냥 둬도 끝낼 수 있는 작업을 방해하지 않으면서 실패를 잘 잡는 쪽에 유리하다.

복구 skill을 평가할 때는 개입으로 결과가 바뀌었는지까지 본다. **Rescue**는 도움 없이 실패한 전체 시행 중 도움을 받으면 성공하는 비율이다. **Harm**은 도움 없이도 성공했을 시행에 오경보가 난 경우만 모아, 개입 후 실패한 비율을 구한다. 알람이 누락된 실패도 Rescue의 분모에는 들어간다. 반대로 알람 없이 성공한 시행은 Harm의 분모에서 빠진다. 두 비율의 차를 복구 skill의 점수로 쓰는데, 분모가 달라 전체 성공률의 증감과는 값이 달라질 수 있다. [평가식 R1과 R2, §III-B](https://arxiv.org/pdf/2612.17848v1#page=4)

## 검증 결과

### 교란을 한 번만 가해도 고장은 끝까지 남을 수 있다

저자들이 만든 roboSEUBench는 LIBERO-PRO, SimplerENV, ManiSkill3, RoboCasa365, BEHAVIOR-1K를 공통 도구로 조작하게 하고 아홉 범주에 걸쳐 38종의 교란을 정의한다. 물체를 손에서 떨어뜨리려면 이미 잡고 있어야 하고, 집을 물체를 쓰러뜨리는 교란은 잡기 전에 일어나야 한다. 카메라는 한 번 가려져도 작업 내내 시야가 막힐 수 있다. 무작위로 정한 초기 상태를 같게 두고 교란을 가한 시행과 평소대로 실행한 시행을 짝지어 작업 전체의 완료 여부를 채점한다. 복구 효과를 따로 계산할 때는 양쪽 모두 같은 교란을 받고 한쪽만 도움을 받는다. [Table I과 Fig. 3](https://arxiv.org/pdf/2612.17848v1#page=4) · [평가 절차, §IV](https://arxiv.org/pdf/2612.17848v1#page=5)

| roboSEUBench 시뮬레이션 | 평상시 성공률 | 교란 1회 성공률 | 원문 |
| --- | --- | --- | --- |
| 모든 개발 task에 공통 프로그램 사용 | 50% | 16% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| task별로 따로 코드를 조정 | 86% | 30% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| task별 조정에 사전 경고와 교란 예시를 추가 | 89% | 47% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| 필요할 때 복구를 요청하는 ReCaP Hybrid | 83% | 62% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |
| 전 과정에서 도구를 선택하는 Direct Agent | 78% | 83% | [Fig. 1B](https://arxiv.org/pdf/2612.17848v1#page=1) |

교란이 있는 조건에서 경고와 예시를 추가하는 것만으로도 17%p 올랐다. 이렇게 보강한 코드에 비해 ReCaP는 교란이 있을 때 15%p 높고, 없을 때는 6%p 낮다. 교란이 있을 때 Direct Agent는 ReCaP보다 21%p 앞섰다. 논문은 각 막대의 비율을 계산한 시행 수를 밝히지 않는다. Direct Agent가 교란을 받았을 때 오히려 5%p 오른 결과처럼 차이가 작은 경우에는 특히 해석에 주의할 필요가 있다. [비교군을 만든 방법, §V-A](https://arxiv.org/pdf/2612.17848v1#page=5)

### 제어권을 돌려주라는 지시가 바꾸는 것

중간에 다시 진입할 지점이 없는 일반 스크립트에서 제어권을 돌려주라는 지시를 받으면 어떻게 될까? Flat은 개입의 64%에서 처음부터 작업을 다시 시작했다. RCS를 적용하면 중간 진입 지점이 생기지만, 반환 지시와 전용 skill을 모두 빼면 개입의 79%에서 agent가 작업을 끝까지 맡았다. Figure 4A에서는 RCS와 전용 skill을 모두 유지하고 반환 지시만 바꿔서도 비교할 수 있다.

{% assign results = page.figures[1] %}
{% include paper-figure.html figure=results lang="ko" %}

지시가 없을 때는 전체 개입의 81%에서 agent가 남은 작업을 맡았다. 지시를 넣은 ReCaP Hybrid는 전체 개입의 80%에서 중간 단계의 코드로 제어권을 넘겼다. Episode당 평균 출력은 3,000토큰에서 1,300토큰으로, 입력은 251,000토큰에서 59,000토큰으로 줄었다. 단계 구조와 전용 skill을 그대로 두고 제어권을 돌려주라고 지시하자 작업 성공률은 76%에서 62%로 낮아졌다. 초록색 막대는 개입을 어떻게 마쳤는지 나타내고, 그 옆 성공률 열은 전체 작업을 마쳤는지 나타낸다. [Fig. 4A와 §V-B](https://arxiv.org/pdf/2612.17848v1#page=6)

같은 두 조건을 Figure 4B에서 보면 무개입 실패를 성공으로 바꾼 Rescue가 65%에서 45%로 낮아지고 Harm은 3%로 같았다. 반대로 제어권을 돌려주라는 지시를 고정하고 RCS에 전용 skill을 추가하면 Rescue가 37%에서 45%로 오르고 Harm은 6%에서 3%로 줄었다. 짧은 개입만 허용해도 전용 skill을 갖추면 복구에 도움이 됐다. 동시에 agent가 더 오래 관여하도록 둔 구성은 더 많은 실패를 성공으로 바꿨다. [Fig. 4B](https://arxiv.org/pdf/2612.17848v1#page=6)

### 어떤 호출이 비용을 결정할까?

작업 코드와 감시 코드 자체는 LLM 토큰을 쓰지 않아도, 평상시에 알람이 울리면 복구 호출 비용이 든다. 여러 감시 코드를 병렬로 돌려 하나라도 알람을 내면 도움을 청하는 Multi-CaM에서는 실패를 놓친 비율이 단일 감시 코드의 중앙값 14.3%에서 2.9%로 줄었다. 대신 오경보율은 54.5%까지 올랐다. 또 다른 비교군인 LLM Watcher는 동작이 끝날 때마다 전후 이미지와 목표, 도구 호출 이력을 읽는다. 설정에 따라 교란이 없는 episode에서도 출력에 1,000~2,400토큰을 썼다. [Fig. 5](https://arxiv.org/pdf/2612.17848v1#page=6) · [감시 방식 비교, §V-C](https://arxiv.org/pdf/2612.17848v1#page=7)

교란을 가하지 않을 때 Direct Agent는 ReCaP의 11.5배에 해당하는 출력 토큰과 15.7배의 입력 토큰을 실행 중에 썼다. 여기서 빠진 초기 코드 생성에는 task당 약 150분과 평균 30회의 수정이 필요했다. [개발 비용, §V](https://arxiv.org/pdf/2612.17848v1#page=5) 저자들이 이때 사용한 토큰까지 포함하고 교란 발생률을 10%로 가정하면 약 2,470회 실행했을 때 누적 출력 토큰 수가 같아진다. 로봇이 한 작업을 마치는 시간이나 실제 요금의 손익분기점을 알려면 별도 측정이 필요하다. [Fig. 6](https://arxiv.org/pdf/2612.17848v1#page=7) · [누적 토큰 수, Fig. 1C](https://arxiv.org/pdf/2612.17848v1#page=1)

ReCaP와 Direct Agent는 실행 중에 모두 Qwen3.8-27B를 쓴다. 추론 강도를 low로 맞추면 ReCaP의 성공률은 개발 때 접한 교란에서 75%, 익숙한 범주에 속하지만 처음 보는 교란에서 86%, 범주 자체가 새로운 교란에서 42%였다. Direct Agent는 각각 81%, 92%, 79%로 마지막 조건에서 37%p 앞섰다. ReCaP의 추론 강도를 off에서 xhigh로 높여도 달라지는 것은 복구 agent가 호출된 뒤의 동작뿐이다. 전체 교란 시행의 성공률이 62%에서 69%로 오르는 동안 episode당 출력은 530토큰에서 16,600토큰으로 늘었다. 감시 코드가 실패를 놓쳐 agent를 부르지 않았다면 추론에 쓸 토큰을 늘려도 그 시행에는 도움이 될 수 없다. [Fig. 7과 §V-E](https://arxiv.org/pdf/2612.17848v1#page=7)

### 실물 로봇에서 확인한 범위

저자들은 RoboNEST의 7자유도 xArm7이 완두콩 모양의 초록색 물체를 옮기는 도중 그리퍼에서 물체를 쳐서 떨어뜨렸다. 손목 카메라로 그리퍼가 빈 것을 확인한 뒤 외부 카메라로 테이블 위의 목표물을 다시 찾았다. 그림에서 1번 상자로 표시한 위치다. 팔이 그 물체를 다시 잡자 손목 영상에서 그리퍼 사이에 물체가 있는 것을 확인했다. 저자들은 이 시연 외에도 벤치마크의 교란 12종을 실물에서 시험했다고 밝혔다. 그 시험의 총 성공 횟수와 시행 수, 같은 조건의 실물 비교군 결과는 제시하지 않았다. [Fig. 8과 §VI](https://arxiv.org/pdf/2612.17848v1#page=8)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

작업을 이어가려면 어떤 물리적 변화를 더 확인해야 하는지 코드에 남기는 설계를 참고할 만하다. 큐브를 다시 잡은 뒤 높이를 따로 검사하면 복구 agent가 어디까지 처리했든 같은 코드에서 다음 동작을 고를 수 있다.

**한계(저자).** 외부에서 조정할 수 있는 설정만으로는 고장을 해소하기 어렵고 계속 진단이 필요하다면 agent가 제어권을 유지할 만한 이유가 있다. [§VII](https://arxiv.org/pdf/2612.17848v1#page=8)

**확인 제안.** 파지 이탈과 카메라가 계속 가려지는 상황을 각각 동일하게 재현하고 제어권 반환 지시 유무에 따라 작업 완료 여부와 반복 알람 횟수, 완료 시간을 기록해 일찍 반환할수록 오히려 오래 걸리는 조건을 찾을 수 있다.

### 관련 논문

- [CaAP가 제어권이 넘어갈 때 프로그램 상태를 보존하는 방법](/paper/p/2611.40563/)
- [SCALPEL이 코드 수정 전후의 물리 상태를 점검하는 방법](/paper/p/2612.23648/)
