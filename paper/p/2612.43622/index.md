---
layout: paper-brief
nav_exclude: true
section: paper
title: "SAGE-PhyRUA: Physical Self-Improvement for Precision Manipulation and Force Control"
description: "Why did SAGE-PhyRUA hold off on tightening a screw after 22 samples passed its checks? A force trace shows what changed when the screwdriver stopped."
paper_id: "arxiv:2612.43622"
permalink: /paper/p/2612.43622/
comment_id: "paper-2612.43622"
date: 2026-12-29
published_on: 2026-12-27
language: en
comments: true
authors: ["Wei Xiao", "Qi Zhang", "Jianan Li", "Yunfan Zhang", "Maokai Qing", "Xiang Zhang", "Xuan Hou", "Zehui Kong", "Yiqing Wang", "Jisong Cai", "Li Zhang", "Yao Mu", "Yong Li", "Hansen Zhong", "Fuxian Huang", "Weinan Zhang"]
affiliations: ["Shanghai Artificial Intelligence Laboratory", "Fudan University", "Shanghai Jiao Tong University", "LighteningAGI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.43622v1
aliases: ["SAGE-PhyRUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.43622v1
summary: "SAGE-PhyRUA turns decisions about contact into code a robot can reuse. In a replay, the screw still met the depth criterion when the driver stopped, but the load had rebounded enough to block tightening."
summary_ko: "SAGE-PhyRUA는 접촉 상태를 보고 내린 판단을 로봇이 다시 쓸 수 있는 코드로 남긴다. 전동 드라이버의 정지 기록을 재생해 보니 나사 깊이가 기준을 만족해도 축 방향 하중이 다시 커져 로봇이 조이기를 보류했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.system, contribution.method, artifact.controller, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.skill-library, agent.subgoal-planning, agent.replanning, agent.episodic-memory, agent.failure-recovery, agent.self-verification, goal.precision, goal.control-responsiveness, goal.success-improvement]
featured_tags: [system.rua, agent.skill-library, task.assembly, signal.6d-wrench, evalenv.real-robot]
conditions:
  - label: "GPT-6 Astra in Codex · fixed coding model and reusable feedback skills on the optical bench"
    source: "Fig. 2, §§3.1–3.4, Table 1, §4.1 and Fig. 9"
    tags: [methodrole.proposed-method, modelscope.foundation-model, family.llm, lineage.llm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.controller, role.verifier, mechanism.retrieval, action.policy-code, action.discrete-skill, action.gripper-command, execution.closed-loop, evalenv.real-robot, embodiment.fixed-base-arm, armmodel.flexiv-rizon-4s, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, datasource.real-world-data, alignment.longitudinal]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [cameraview.external-camera, origin.measured]
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, frame.world-frame, use.controller-feedback]
      - [modality.proprioception, use.controller-feedback]
  - label: "Device pick-and-place · 22 rounds · lift verification, agent interventions per round and elapsed minutes"
    source: "§§4.1–4.3, Table 2, Figs. 4a and 5, §5.1"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.flexiv-rizon-4s, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.grasping, task.pick-and-place, object.occlusion, object.rigid-object, execution.closed-loop, protocol.closed-loop-rollout, metric.intervention-rate, metric.cycle-time, metric.task-score, robust.recovery-trial]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback, use.verifier-input]
      - [modality.proprioception, frame.robot-base-frame, use.verifier-input]
  - label: "Powered screwdriver · 35 assembly rounds · two mounts with a common 14-step plan from R16, including assisted rounds"
    source: "§§4.1–4.3, Table 2, Figs. 4b, 7 and 9b, §§5.2 and 5.4"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.flexiv-rizon-4s, armcount.single-arm, eef.parallel-gripper, eef.tool, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.grasping, task.tool-use, task.assembly, task.insertion, object.occlusion, object.partial-observability, object.tight-tolerance, execution.closed-loop, protocol.closed-loop-rollout, robust.recovery-trial, metric.task-score, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, frame.world-frame, use.controller-feedback, use.verifier-input]
      - [modality.proprioception, use.controller-feedback, use.verifier-input]
  - label: "Offline replay of a separate driver stop · 23 samples, three simultaneous entry checks"
    source: "§5.2 and Fig. 6, p. 10"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, task.assembly, task.insertion, task.tool-use, dataunit.contact-event, datasource.real-world-data, probe.error-analysis]
    sensors:
      - [modality.force-torque, granularity.end-effector, use.verifier-input, stage.offline-assessment]
      - [modality.proprioception, use.verifier-input, stage.offline-assessment]
  - label: "Single-mode fiber coupling · manual knob, optical power under load and after release across 51 rounds"
    source: "Fig. 1, §§4.1–4.3, Table 2, Figs. 4c and 8, §§5.3–5.4 and 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.flexiv-rizon-4s, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.grasping, task.regrasping, object.articulated-object, object.sustained-contact, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, robust.recovery-trial]
    sensors:
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, frame.world-frame, use.controller-feedback]
      - [modality.proprioception, frame.world-frame, use.controller-feedback]
      - [origin.measured, use.controller-feedback, use.reference-measurement, use.verifier-input]
figures:
  - image: /paper/p/2612.43622/images/fig2-two-loops.png
    alt:
      en: "The task adapter calls a robot skill and sends a record to a coding agent that revises the skill."
      ko: "Task adapter가 로봇의 skill을 호출하고 coding agent가 실행 기록을 받아 skill을 고치는 두 loop."
    caption:
      en: "Follow the dashed arrow in (a) for feedback during motion. In (c), a decision that once required the agent becomes a condition the skill can check on the next call."
      ko: "(a)의 점선 화살표는 움직이는 중에 받는 feedback이다. (c)에서는 agent가 내리던 판단을 코드에 담아 다음 호출 때 skill이 직접 조건을 검사한다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.43622v1#page=4
  - image: /paper/p/2612.43622/images/fig4-bench-tasks.png
    alt:
      en: "A parallel gripper moves two optical devices, handles a powered screwdriver and turns the rear adjustment knob."
      ko: "같은 parallel-jaw gripper로 광학 장치 두 대를 옮기고 전동 드라이버를 쓴 뒤 후면 조절 손잡이를 돌리는 과정."
    caption:
      en: "Each row follows one demonstration. In (b) the grasp changes between screws. The meter in (c) shows instantaneous readings in µW for the first two frames and mW thereafter."
      ko: "각 행은 한 번의 시연을 담았다. (b)에서 두 번째 나사로 넘어가며 드라이버를 쥐는 방향이 바뀐다. (c)의 순간 측정값은 첫 두 장이 µW, 이후가 mW 단위다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.43622v1#page=8
  - image: /paper/p/2612.43622/images/fig6-driver-stop.png
    alt:
      en: "Axial descent, unloading and lateral drift in a replay of one driver stop."
      ko: "드라이버 정지 기록을 재생한 동안의 축 방향 하강량과 하중 감소량, 횡방향 변위."
    caption:
      en: "Read the three rightmost points at the same instant. Only the center trace crosses its limit. Less unloading means the axial load has gone back up."
      ko: "세 그래프의 맨 오른쪽 점을 같은 시각에 읽는다. 가운데 곡선만 기준선을 넘는다. 하중 감소량이 줄었다는 것은 축 방향 하중이 다시 커졌다는 뜻이다."
    locator: "Fig. 6 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.43622v1#page=10
  - image: /paper/p/2612.43622/images/fig7-assembly-progress.png
    alt:
      en: "Consecutive assembly steps completed in each of 35 rounds, with some steps confirmed by an operator."
      ko: "나사 체결 35회에서 시작부터 연속으로 마친 단계 수와 작업자가 진입을 확인한 단계."
    caption:
      en: "Compare the last two blocks of eight rounds under the same 14-step plan. Orange marks confirmation of hole entry or thread engagement. Other forms of help can occur in blue columns too."
      ko: "같은 14단계를 적용한 마지막 두 구간을 여덟 회씩 비교한다. 주황색은 구멍 진입이나 나사산 맞물림을 사람이 확인한 경우다. 파란색만 있는 열에도 다른 도움이 포함될 수 있다."
    locator: "Fig. 7 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.43622v1#page=10
  - image: /paper/p/2612.43622/images/fig8-retained-power.png
    alt:
      en: "Mean optical power after release for 51 coupling rounds, with review outcomes and a manual reference."
      ko: "광섬유 결합 51회에 걸쳐 손을 놓은 뒤 측정한 평균 광출력과 판정 결과, 수동 조정 기준값."
    caption:
      en: "The stair steps track the best passing mean so far from R34 onward. Hollow circles failed review. A dash marks a missing measurement, so it has a different meaning from a point near zero."
      ko: "R34부터 계단선은 그때까지 통과한 회차 중 가장 높은 평균이다. 빈 원은 미통과이고 짧은 가로선은 유효한 측정값이 없다는 표시다. 0 근처의 점과 구별해야 한다."
    locator: "Fig. 8 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.43622v1#page=11
---

## At a Glance

- **Problem.** A screw can slide into a slot and still sit beside the threaded hole. The camera loses sight of the tip just when the robot needs to decide whether to start tightening.
- **Contribution.** SAGE-PhyRUA lets a coding agent revise how a robot handles contact on an optical bench. The same gripper moves the equipment, drives screws and turns a manual knob to align a beam.
- **Novelty.** The agent writes the conditions for moving on into the skill itself. The robot can check force and displacement again after the screwdriver stops, without waiting for another model call. [Fig. 2](https://arxiv.org/pdf/2612.43622v1#page=4)
- **Evidence.** In a recorded stop, the first 22 samples met all three entry checks. Only the force check failed at sample 23. On the bench, the robot finished all 14 assembly steps in four of eight rounds and then six of eight. [Figs. 6–7](https://arxiv.org/pdf/2612.43622v1#page=10)
- **Limitation.** The counts include human help. A replay can identify the rule that withheld tightening, but it cannot show what would have happened if the robot had tightened the screw.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What the camera can settle

The robot needs to fasten a transmitter and a receiver to an optical bench. Its seven-axis Flexiv Rizon 4s carries a GN01 parallel-jaw gripper. Two wrist cameras give the robot different views. A RealSense D435i guides pickup and a D435 guides entry into the slot. Both run at 640 × 480 pixels and 30 frames per second. An overhead camera covers the bench. The gripper holds a powered screwdriver with a grip target of 15 N. The driver reports its speed, torque and motor status. [§4.1](https://arxiv.org/pdf/2612.43622v1#page=6) · [Fig. 3 and Table 2](https://arxiv.org/pdf/2612.43622v1#page=7)

The camera can guide the screw to the opening. If the tip catches on the edge, the robot can back off to take the load off the tip, move sideways and try again. Once inside, the screw has room to move sideways before it finds the hole. The tip is now hidden. To tell where it landed, the robot can track the pose of the tool center point (TCP) and read six components of force and torque at the end effector in world coordinates. The grip force that holds the driver in the jaws is a separate signal. [§3.2](https://arxiv.org/pdf/2612.43622v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.43622v1#page=8)

{% assign bench = page.figures[1] %}
{% include paper-figure.html figure=bench lang="en" %}

### Who decides when to tighten?

The coding agent, GPT-6 Astra in Codex, puts together a sequence of **skills**, programs that can read sensors and move the robot. A task adapter calls a skill, tracks progress and checks the physical outcome before starting the next stage. Inside the call, the program itself makes decisions such as when to interrupt a search. The model can step in if the available code cannot handle a situation. It reads the execution record alongside the source code and can change the conditions, the recovery motion or the check that follows it. The model stays fixed across these edits. [Fig. 2 and §3.1](https://arxiv.org/pdf/2612.43622v1#page=4) · [§§3.2–3.3](https://arxiv.org/pdf/2612.43622v1#page=5)

In the first assembly round the agent replaced a timed attempt to engage the thread with a spiral search. The driver turns at −30 rpm during the search. Two later rounds show the difficulty of deciding when to switch to tightening. In R4 the screw descended but the load dropped too little to trigger tightening. A person confirmed that the threads had engaged. In R17 the load rose as the driver stopped and the robot withheld tightening. A rule that always trusts the downward motion would miss the change at the stop. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [§5.4](https://arxiv.org/pdf/2612.43622v1#page=12)

The authors describe the following sequence for the revised skill. It separates the decision to pause the spiral from the decision to tighten. [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

1. **Establish contact.** Once contact settles, record the TCP height and the mean load along the screw axis. A drop in load relative to this reference is called unloading. Larger unloading means less axial load on the tip.
2. **Pause the spiral.** Look for a descent of 1–3 mm from the reference height together with at least 0.7 N of unloading. If both conditions persist for 150 ms, check that lateral drift is at most 0.3 mm.
3. **Check again after the driver stops.** To go straight to tightening, the program must find all three conditions in a single sample after the stop. It can hold position and recheck entry without tracing the spiral again.

### The sample that changes the decision

Figure 6 replays a separate recorded stop offline. The first 22 samples passed all three tests. Over the last two samples the descent changed from 1.370 to 1.361 mm. Both values are comfortably inside the allowed range, and lateral drift stayed below the limit. At sample 23 the drop in axial load shrank from 1.053 to 0.609 N, below the required 0.7 N. The screw was almost exactly as deep as before, but the tip was carrying more load. A check that kept the force reading from sample 22 and used the position from sample 23 would have let the robot proceed. [Fig. 6 and §5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

{% assign stop = page.figures[2] %}
{% include paper-figure.html figure=stop lang="en" %}

That trace identifies which test blocked the switch. It leaves open whether the threads had engaged. R4 shows why a missed engagement is a real possibility. The paper does not identify the replay as the R17 trial, or give an independent label for the screw tip in the replay. [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [§6](https://arxiv.org/pdf/2612.43622v1#page=13)

### What the robot can reuse after a stop

In R6 the agent added a way to save search progress. In R17 it changed the code so the robot could resume along the part of the path it had yet to search. In both R27 and R32 that recovery helped the robot verify entry on the receiver. In R27 the robot verified entry on both mounts from sensor readings and drove each screw to a torque threshold of 100 counts on the driver's own scale. It checked for speed within ±5 rpm and no alarm before withdrawing. It returned the driver to the rack after each mount and grasped it from the opposite side for the second one. In R32 the robot reached its axial travel limit before it finished tightening. Finding the hole had solved one step of the job. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [Fig. 9b and §5.4](https://arxiv.org/pdf/2612.43622v1#page=12)

Three records make reuse possible. The progress record says where the robot stopped. Observations and diagnoses tell the agent why it might want to change the procedure. The skill library stores the selected code version, how to call it, the required starting conditions and the evaluation behind the choice. Before resuming, the robot checks those conditions against fresh observations. The software that manages the trials, called the harness, also offers an optional offline comparison of the old and new code on identical cases. To accept an edit, all constraints must hold, at least one metric must improve on one case and none may get worse on any declared case. The paper does not report such a comparison for every edit. [§3.3](https://arxiv.org/pdf/2612.43622v1#page=5) · [Table 1 and §3.4](https://arxiv.org/pdf/2612.43622v1#page=6)

## Operating Conditions

### What counts as a round?

The authors ran three task series on the same optical bench. Each starts its own round count at one. A round covers all attempts, retries and resumptions toward one goal. Experimenters specified goals and constraints, taught reference poses and reset equipment as needed. The agent changed code, parameters and the order of calls over time. The authors evaluated progress from execution logs and experimenter confirmations. [§4.3](https://arxiv.org/pdf/2612.43622v1#page=8)

| Setting | Observation and comparison | Recorded outcome |
| --- | --- | --- |
| Real robot · pick-and-place, 22 rounds | Wrist image and TCP motion, first complete round R9 versus final round R22 | Nine agent interventions in 42.4 min versus one in 17.5 min. [Fig. 5](https://arxiv.org/pdf/2612.43622v1#page=9) |
| Real robot · screw assembly, 35 rounds | End-effector force and driver status, R20–27 versus R28–35 | All 14 steps in 4/8 versus 6/8 rounds, including assistance. [Fig. 7](https://arxiv.org/pdf/2612.43622v1#page=10) |
| Offline replay · one driver stop | Depth, unloading and drift at the end of the trace | Only unloading failed at sample 23. [Fig. 6](https://arxiv.org/pdf/2612.43622v1#page=10) |
| Real robot · fiber coupling, 51 rounds | Mean receiver power after release, first passing round R35 versus best passing round R48 | 1.224 mW versus 3.467 mW. The agent helped with release in R48. [Fig. 8](https://arxiv.org/pdf/2612.43622v1#page=11) |

For assembly, the authors counted consecutive steps from the start of a round. R1–15 had individual plans. From R16 each mount required seven steps. The two groups of eight therefore share a scoring rule. The later group had two more completions, a difference of 25 percentage points. An operator helped before slot entry in R30 and an experimenter confirmed completion in R35. Neither kind of help is what the orange bars mark. The colors alone cannot tell us how many rounds were autonomous. [Fig. 7 and §5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

{% assign progress = page.figures[3] %}
{% include paper-figure.html figure=progress lang="en" %}

### Can the arm rise while the device stays put?

A magnetic base can hold the device on the bench as the fingers slide up its sides. The revised pickup skill compares the rise of the TCP and a 26 mm marker on the housing in the robot base frame. The TCP must rise more than 6 mm and the two changes must agree within 3 mm. In Fig. 5 the TCP rose 148.37 mm and the marker 147.85 mm. Their 0.52 mm difference passes. The starting heights differ because the two points are on different parts of the assembly. Comparing the changes lets the robot test whether they moved together. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.43622v1#page=9)

After an interruption the robot checks its pickup record against a new wrist image, pose, finger opening and grip force before reassessing the remaining path. Routine calls, status queries and recovery inside a skill add nothing to the intervention count. A new agent decision that changes execution, such as rerouting the arm, counts once. R20 took four skill calls and 10.9 minutes with no recorded agent intervention or operator feedback. The times include diagnosis and code changes and exclude downtime. Some counts were reconstructed from logs. [§5.1](https://arxiv.org/pdf/2612.43622v1#page=9)

### How much light stays in the fiber when the fingers open?

The gripper turns a manual knob to direct a beam into a single-mode fiber. Pressure from a finger landing off center can push the mount into temporary alignment. In R31 mean power was 1.26 mW while the robot held the knob and 0.0954 mW after it let go. A search that stopped at the brightest reading under load could return a setting that delivered very little light once the robot left. [Fig. 1](https://arxiv.org/pdf/2612.43622v1#page=2) · [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

The robot starts from a taught pose. Force feedback helps center the jaws while the arm relieves lateral pressure on the mount. The fingers still have to grip hard enough to turn the knob. The 3 N grip target in R32 and the roughly 1 N external contact force at the mount refer to these different demands. The receiver uses a Thorlabs PM100D3 meter with an S121C photodiode. Its default sampling interval is 0.2 seconds. After an unexpected load interrupted R24, the agent added a pause so the meter could sample while the gripper held still. The robot reused that pause in R25 and R26. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.43622v1#page=8) · [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

The skill pairs each power reading with the TCP angle around the world Y axis. It computes a rolling mean over the last second whenever it has at least four samples and saves the mean angle of the window with the highest mean power. Once the rolling mean has risen above its initial value, a fall from the peak larger than a threshold supplied by an experimenter sends the robot back to the saved angle. It relieves pressure while holding the knob, then opens the jaws and takes fresh readings. [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11) · [§6](https://arxiv.org/pdf/2612.43622v1#page=13)

{% assign power = page.figures[4] %}
{% include paper-figure.html figure=power lang="en" %}

Through R33 the authors used the readings for diagnosis. Of the next 18 rounds, 17 yielded a final measurement and eight passed review. The goals varied from crossing a power threshold to returning to a peak and keeping the gain after release. In some rounds a person reset the alignment before the first measurement. In R41 the robot retained 3.423 mW with no recorded intervention. In R48 the agent assisted with release and the experimenter accepted the mean of 25 samples, 3.467 mW. Those 25 samples describe one release. The best round came close to the manual reference of about 3.5 mW, but the graph does not tell us how often the robot would match a person starting from the same alignment. [Fig. 8 and §5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

## Further Analysis

I would reuse the way SAGE-PhyRUA checks the result after it changes the contact that produced it. Stopping the driver and opening the jaws each give the robot a chance to test whether the earlier signal still supports its next move.

**Limitation (authors).** An overly cautious rule can interrupt the search at every small dip in power, making it harder to tell a fluctuation from a peak. [§7](https://arxiv.org/pdf/2612.43622v1#page=13)

**Proposed check.** From matched initial alignments with the same grasp and turn budget, compare stopping at the first dip with waiting for the specified drop, and measure both the peak under load and the mean power after release.

### Related Papers

- [How FORCA tests a fixed force controller by moving the vase underneath a wiping tool](/paper/p/2610.31841/)
- [How COHERE measures what fresh agents can do with the initial and revised skill libraries held fixed](/paper/p/2612.27471/)
- [How STARS\* finds the starting pose for a fixed disassembly motion without force feedback](/paper/p/2612.40330/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 나사가 긴 홈에 들어가도 끝이 나사 구멍 옆에 걸칠 수 있다. 조이기 시작할지 결정해야 할 때는 이미 카메라에서 나사 끝이 가려진다.
- **기여.** SAGE-PhyRUA의 coding agent는 광학 실험대에서 로봇이 접촉에 대응하는 방식을 고쳐 나간다. 같은 gripper로 장치를 옮기고 나사를 조이고 수동 손잡이를 돌려 광축을 맞춘다.
- **Novelty.** 다음 동작으로 넘어갈 조건을 skill의 코드에 넣는다. 드라이버가 멈춘 뒤에도 로봇이 모델을 다시 호출할 필요 없이 힘과 변위를 함께 확인한다. [Fig. 2](https://arxiv.org/pdf/2612.43622v1#page=4)
- **검증.** 정지 기록을 재생하자 처음 22개 sample은 세 조건을 모두 통과했고 23번째에 힘 조건만 어긋났다. 실물에서 체결 14단계를 모두 마친 횟수는 여덟 회 중 네 번에서 다음 여덟 회 중 여섯 번으로 늘었다. [Figs. 6–7](https://arxiv.org/pdf/2612.43622v1#page=10)
- **한계.** 완료 횟수에는 사람의 도움을 받은 경우도 들어간다. 기록을 재생하면 어느 조건 때문에 조이기를 보류했는지 알 수 있지만 그때 실제로 조였다면 어떤 결과가 나왔을지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 카메라로 어디까지 확인할 수 있을까?

광학 실험대에 송신기와 수신기를 하나씩 고정해야 한다. 로봇은 7축 Flexiv Rizon 4s에 GN01 parallel-jaw gripper를 달았다. 손목에 있는 두 카메라 중 RealSense D435i로 물체를 집을 위치를 찾고 D435로 나사를 홈에 맞춘다. 두 대 모두 640 × 480 해상도에서 초당 30장을 찍는다. 실험대 위에도 카메라가 한 대 있다. Gripper가 전동 드라이버를 쥘 때 목표로 삼은 힘은 15 N이다. 드라이버에서는 회전 속도와 torque, 모터 상태를 읽는다. [§4.1](https://arxiv.org/pdf/2612.43622v1#page=6) · [Fig. 3, Table 2](https://arxiv.org/pdf/2612.43622v1#page=7)

손목 영상을 보고 나사를 홈 입구까지 가져간다. 나사 끝이 가장자리에 걸리면 살짝 물러나 끝에 걸리는 하중을 줄이고, 옆으로 위치를 고쳐 다시 진입할 수 있다. 문제는 홈 안에서도 나사 끝이 옆으로 움직일 여지가 있다는 점이다. 이제 끝은 보이지 않는다. 로봇은 공구의 위치와 자세를 나타내는 기준점인 tool center point(TCP)를 추적하고, 로봇 말단에 작용하는 힘과 torque 여섯 성분을 world frame에서 읽는다. 이 6D wrench와 두 손가락이 드라이버를 쥐는 힘은 서로 다른 신호다. [§3.2](https://arxiv.org/pdf/2612.43622v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.43622v1#page=8)

{% assign bench = page.figures[1] %}
{% include paper-figure.html figure=bench lang="ko" %}

### 조이기 시작할 시점은 누가 정하나?

Codex에서 동작하는 GPT-6 Astra가 coding agent를 맡는다. 센서를 읽고 로봇을 움직일 수 있는 프로그램 하나를 이 논문에서는 **skill**이라고 부른다. Agent가 여러 skill을 어떤 순서로 쓸지 정하면 task adapter가 하나씩 호출한다. 이때 adapter는 어디까지 진행했는지 기록하고 실제로 해당 단계가 끝났는지 확인한 뒤 다음 단계로 넘어간다. 구멍을 찾다가 탐색을 멈출 시점은 실행 중인 코드가 바로 정한다. [Fig. 2, §3.1](https://arxiv.org/pdf/2612.43622v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.43622v1#page=5)

기존 코드로 해결하지 못하는 일이 생기면 agent가 개입한다. 실행 기록과 해당 코드를 나란히 읽어 예상과 달라진 지점을 찾는다. 어떤 관측에서 복구를 시작할지, 무슨 동작을 할지, 그 동작이 효과가 있었는지 어떻게 확인할지까지 고칠 수 있다. 모델은 고정한 채로 다음 실행에서 로봇이 읽을 코드를 바꾼다. [Fig. 2c](https://arxiv.org/pdf/2612.43622v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.43622v1#page=5)

체결 첫 회차에 agent는 일정 시간 동안 나사산을 맞물려 보던 절차를 나선형으로 구멍을 찾는 spiral search로 바꿨다. 탐색 중 드라이버 회전 속도는 −30 rpm이다. 이후의 두 사례를 보면 조이기 시작할 시점을 정하기가 왜 어려운지 드러난다. R4에서는 나사가 내려갔지만 하중이 충분히 줄지 않아 로봇이 조이기를 시작하지 않았다. 작업자가 확인해 보니 나사산은 맞물려 있었다. R17에서는 드라이버가 멈추는 동안 하중이 되레 커져 로봇이 조이기를 보류했다. 내려간 거리만 믿는다면 정지할 때 생긴 변화는 놓치게 된다. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [§5.4](https://arxiv.org/pdf/2612.43622v1#page=12)

수정한 skill은 나선형 탐색을 일단 멈추는 시점과 곧바로 조여도 되는 시점을 따로 판단한다. 저자가 설명한 순서를 따라가면 다음과 같다. [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

1. **접촉이 안정되면 기준값을 잡는다.** TCP 높이와 나사 축 방향의 평균 하중을 기록한다. 이때의 하중에서 얼마나 줄었는지가 그래프의 unloading이다. 이 값이 클수록 나사 끝에 걸리는 축 방향 하중이 작다.
2. **탐색을 잠시 멈춘다.** TCP가 기준 높이에서 1–3 mm 내려가고 하중이 0.7 N 이상 줄면 나선형 탐색을 멈춘다. 두 조건이 150 ms 동안 유지되면 옆으로 밀린 거리까지 0.3 mm 이내인지 확인한다.
3. **드라이버가 멈춘 뒤 다시 읽는다.** 정지한 뒤 같은 시각에 얻은 한 sample에서 세 조건이 모두 맞아야 바로 조일 수 있다. 애매하다면 그 자리에서 기다렸다가 진입 상태를 다시 확인할 수 있다. 나선형 경로를 처음부터 또 훑을 필요는 없다.

### 23번째 측정에서 달라진 것

Fig. 6은 별도로 기록한 드라이버 정지 구간을 offline replay한 결과다. 처음 22개 sample에서는 세 조건이 모두 맞았다. 마지막 두 sample 사이에 TCP 하강량은 1.370 mm에서 1.361 mm로 바뀌었다. 두 값 모두 허용 범위 안이고 옆으로도 허용치보다 적게 밀렸다. 23번째 측정에서 축 방향 하중 감소량은 1.053 N에서 0.609 N으로 줄어 기준인 0.7 N에 못 미쳤다. 깊이는 거의 같은데 나사 끝이 받는 하중은 다시 커졌다. 22번째 측정의 힘과 23번째 측정의 위치를 섞어 썼다면 바로 조여도 된다는 판단이 나왔을 것이다. [Fig. 6, §5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

{% assign stop = page.figures[2] %}
{% include paper-figure.html figure=stop lang="ko" %}

이 기록으로는 조이기를 가로막은 조건을 특정할 수 있다. 다만 나사산이 실제로 맞물렸는지는 알 수 없다. R4에서 이미 맞물린 나사를 감지하지 못한 일이 있어서 이 구분이 중요하다. 논문은 재생한 기록이 R17의 것이라고 밝히지 않았고 재생 구간의 나사 끝 상태를 별도로 판정한 결과도 제시하지 않았다. [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [§6](https://arxiv.org/pdf/2612.43622v1#page=13)

### 멈췄다가 이어 갈 때 남는 정보

Agent는 R6에 탐색 진행 상황을 저장하는 기능을 넣고 R17에는 아직 훑지 않은 경로부터 다시 찾도록 코드를 고쳤다. R27과 R32에서 이 복구 절차를 다시 썼고 두 번 모두 수신기 쪽 구멍에 진입한 것을 확인했다. R27에서는 양쪽 모두 센서값으로 진입을 확인하고 드라이버 자체 torque 눈금으로 100 counts에 이를 때까지 각 나사를 조였다. 드라이버를 빼기 전에 속도가 ±5 rpm 안에 들고 경보가 없는지 확인했다. 한쪽을 마칠 때마다 드라이버를 거치대에 돌려놓았고 두 번째에는 반대편에서 집었다. R32에서는 다 조이기 전에 축 방향으로 더 이동할 수 없는 지점에 닿았다. 구멍 찾기에 성공해도 그다음에 나사가 들어가는 만큼 따라 내려가야 체결을 마칠 수 있다. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.43622v1#page=10) · [Fig. 9b, §5.4](https://arxiv.org/pdf/2612.43622v1#page=12)

이렇게 이전 경험을 다시 쓰기 위해 세 가지를 남긴다. 진행 기록에는 어디서 멈췄는지가, 관측과 진단 기록에는 왜 절차를 고치려 했는지가 남는다. Skill library에는 선택한 코드 버전과 호출 방법, 시작할 때 만족해야 할 조건, 그 버전을 고른 근거를 담는다. 로봇은 다시 시작하기 전에 새 관측으로 그 조건을 확인한다. 실행과 평가를 관리하는 harness에는 선택적으로 같은 사례에 기존 코드와 수정본을 적용해 보는 기능도 있다. 모든 제약을 지키면서 한 사례에서 적어도 한 지표가 나아지고, 지정한 사례 전체에서 나빠진 지표가 하나도 없어야 수정본을 채택한다. 논문은 모든 수정에 이 비교를 거쳤다고 보고하지는 않는다. [§3.3](https://arxiv.org/pdf/2612.43622v1#page=5) · [Table 1, §3.4](https://arxiv.org/pdf/2612.43622v1#page=6)

## 실험 조건과 결과

### 회차 하나에 몇 번의 시도가 들어갈까?

저자들은 같은 광학 실험대에서 세 가지 task를 진행했다. 회차 번호는 각 task마다 1부터 다시 시작한다. 한 가지 목표를 두고 시도하고, 실패해 재시도하고, 중단했다가 이어 간 것까지 전부 합쳐 한 회차다. 실험자가 목표와 제약을 정하고 기준 pose를 가르쳤으며 필요하면 장치를 초기화했다. Agent는 회차를 거치며 코드와 parameter, 호출 순서를 바꿨다. 저자들은 실행 기록과 실험자의 확인을 바탕으로 로봇이 어디까지 마쳤는지 판정했다. [§4.3](https://arxiv.org/pdf/2612.43622v1#page=8)

| 환경과 과제 | 관측과 비교 조건 | 결과 |
| --- | --- | --- |
| 실물 로봇 · 장치 pick-and-place 22회 | 손목 영상과 TCP 이동량, 처음 완료한 R9와 마지막 R22 | 42.4분간 agent 개입 9회에서 17.5분간 1회로 줄었다. [Fig. 5](https://arxiv.org/pdf/2612.43622v1#page=9) |
| 실물 로봇 · 나사 체결 35회 | 말단에 걸리는 힘과 드라이버 상태, R20–27과 R28–35 | 14단계를 모두 마친 회차는 4/8과 6/8이다. 사람의 도움을 포함한다. [Fig. 7](https://arxiv.org/pdf/2612.43622v1#page=10) |
| Offline replay · 드라이버 정지 기록 한 건 | 정지 구간 끝의 깊이, 하중 감소량, 횡방향 변위 | 23번째 sample에서 하중 감소량만 기준에 못 미쳤다. [Fig. 6](https://arxiv.org/pdf/2612.43622v1#page=10) |
| 실물 로봇 · 광섬유 결합 51회 | 손을 놓은 뒤 수신기의 평균 광출력, 처음 통과한 R35와 최고치인 R48 | 1.224 mW와 3.467 mW다. R48에서는 agent가 손을 놓는 과정을 도왔다. [Fig. 8](https://arxiv.org/pdf/2612.43622v1#page=11) |

나사 체결은 처음부터 연속으로 몇 단계까지 마쳤는지 셌다. R1–15에는 회차마다 계획이 달랐다. R16부터는 한 장치당 일곱 단계로 같아서 마지막 두 구간을 여덟 회씩 묶으면 같은 기준으로 비교할 수 있다. 뒤 구간에서 완료한 회차가 두 번 더 많아 완료 비율이 25%p 높았다. R30에서는 홈에 들어가기 전에 작업자가 도왔고 R35에서는 실험자가 완료를 확인했다. 주황색 표시는 구멍에 들어갔거나 나사산이 맞물렸다고 사람이 확인한 단계만 가리킨다. 따라서 색깔만 보고 자율로 끝낸 회차를 셀 수는 없다. [Fig. 7, §5.2](https://arxiv.org/pdf/2612.43622v1#page=10)

{% assign progress = page.figures[3] %}
{% include paper-figure.html figure=progress lang="ko" %}

### 팔만 올라가고 장치는 남았다면?

장치 바닥의 자석이 실험대에 붙은 채로 손가락만 옆면을 타고 올라갈 수 있다. 고친 pickup skill은 TCP와 장치 외장에 붙인 26 mm marker가 각각 얼마나 올라갔는지 robot base frame에서 비교한다. TCP가 6 mm 넘게 올라가고 두 상승량의 차이가 3 mm 이내여야 한다. Fig. 5에서는 TCP가 148.37 mm, marker가 147.85 mm 올라가 차이가 0.52 mm여서 통과했다. 두 지점은 처음부터 높이가 다르다. 각각의 높이가 얼마나 바뀌었는지를 비교하면 두 지점이 함께 움직였는지 확인할 수 있다. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.43622v1#page=9)

운반 중 멈췄다면 집을 때 남긴 기록과 새 손목 영상을 대조하고 pose와 손가락 간격, 쥐는 힘을 확인한 뒤 남은 경로를 검토한다. 통상적인 호출이나 상태 조회, skill 안에서 처리한 복구는 agent 개입 횟수에서 빠진다. Agent가 팔의 경로를 바꾸는 등 실행이 달라지는 판단을 새로 내리면 한 번으로 센다. R20에서는 skill을 네 번 호출해 10.9분 만에 마쳤고 agent 개입이나 작업자 피드백은 기록되지 않았다. 시간에는 진단과 코드 수정이 들어가고 장비 가동이 중단된 시간은 빠진다. 일부 개입 횟수는 저자들이 로그를 보고 복원했다. [§5.1](https://arxiv.org/pdf/2612.43622v1#page=9)

### 손을 놓은 뒤에도 광섬유에 빛이 얼마나 들어올까?

Gripper로 수동 조절 손잡이를 돌려 빛이 수신기의 단일 모드 광섬유로 들어가게 맞춘다. 손잡이 중심에서 벗어난 손가락이 지지대를 밀면 잠시 광축이 맞을 수 있다. R31에서 손잡이를 쥐고 있을 때 평균 광출력은 1.26 mW였는데 손을 놓자 0.0954 mW만 남았다. 누르는 동안 가장 밝았던 위치를 찾는 데서 끝낸다면 로봇이 물러난 뒤에는 빛이 거의 들어오지 않을 수 있다. [Fig. 1](https://arxiv.org/pdf/2612.43622v1#page=2) · [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

실험자가 미리 가르친 pose에서 출발한다. Force feedback으로 두 손가락을 손잡이 중심에 맞추고 팔을 움직여 지지대를 옆으로 미는 힘을 줄인다. 그래도 손잡이를 돌릴 수 있게 손가락은 단단히 쥐어야 한다. R32에서 쥐는 힘의 목표가 3 N이고 지지대에 걸리는 외력이 약 1 N인 것은 이처럼 서로 다른 요구를 반영한다. 수신기에는 Thorlabs PM100D3와 S121C photodiode를 쓰며 기본 측정 간격은 0.2초다. R24에서 예상 밖 하중으로 동작이 중단된 뒤 agent는 gripper가 가만히 있는 동안 측정할 수 있게 잠깐 멈추는 절차를 넣었다. R25와 R26에서 이 절차를 다시 썼다. [Table 2](https://arxiv.org/pdf/2612.43622v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.43622v1#page=8) · [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

Skill은 광출력을 읽을 때마다 world frame의 Y축을 중심으로 TCP가 돌아간 각도도 함께 적는다. 직전 1초에 sample이 네 개 이상 모이면 그 구간의 평균을 계산한다. 이렇게 구한 이동평균이 가장 높았던 구간의 평균 각도를 저장해 둔다. 이동평균이 초기값을 한 번 넘어선 뒤 최고점에서 실험자가 정한 폭보다 더 떨어지면 저장해 둔 각도로 돌아간다. 이때 손잡이를 쥔 채 먼저 지지대에 가하는 힘을 줄인다. 그다음 손가락을 벌리고 광출력을 새로 측정한다. [§5.3](https://arxiv.org/pdf/2612.43622v1#page=11) · [§6](https://arxiv.org/pdf/2612.43622v1#page=13)

{% assign power = page.figures[4] %}
{% include paper-figure.html figure=power lang="ko" %}

R33까지는 문제를 진단하는 데 측정값을 썼다. 이어진 18회 중 17회에서 최종 측정값을 얻었고 여덟 회가 심사를 통과했다. 어느 회차는 정한 광출력을 넘기는 것이 목표였고 어느 회차는 최고점으로 되돌아가 손을 놓고도 이득을 유지해야 했다. 일부 회차에서는 처음 측정하기 전에 사람이 정렬 상태를 초기화했다. R41에서는 기록된 개입 없이 3.423 mW를 유지했다. R48에서는 agent가 손을 놓는 과정을 도왔고 실험자가 25개 sample의 평균인 3.467 mW를 받아들였다. 이 25개는 손을 한 번 놓은 뒤 측정한 값이다. 최고 기록이 수동 조정 기준인 약 3.5 mW에 가까웠다. 사람과 같은 정렬 상태에서 시작해 얼마나 자주 비슷한 값을 낼 수 있을지는 이 그래프로 알기 어렵다. [Fig. 8, §5.3](https://arxiv.org/pdf/2612.43622v1#page=11)

## 추가 분석

필자가 SAGE-PhyRUA에서 가져오고 싶은 설계는 측정값을 만들어 낸 접촉 조건을 바꾼 뒤 결과를 한 번 더 확인하는 절차다. 드라이버를 멈추거나 손가락을 벌리면 직전의 신호가 여전히 다음 동작의 근거가 되는지 시험할 기회가 생긴다.

**한계(저자).** 광출력이 조금만 떨어져도 탐색을 멈추도록 조건을 강하게 걸면 값이 잠깐 출렁인 것인지 최고점을 지난 것인지 구별하기 어려워진다. [§7](https://arxiv.org/pdf/2612.43622v1#page=13)

**확인 제안.** 초기 정렬 상태와 손잡이를 쥐는 방법, 허용 회전량을 맞춘 뒤 광출력이 처음 떨어질 때 멈추는 조건과 정해진 폭만큼 떨어질 때까지 기다리는 조건을 두고, 각각 쥔 동안의 최고 광출력과 놓은 뒤의 평균 광출력을 비교해 보자.

### 관련 논문

- [FORCA가 닦는 도중 꽃병을 움직여 고정한 force controller의 대응을 시험한 방법](/paper/p/2610.31841/)
- [COHERE가 초기 skill library와 개선한 library를 각각 고정하고 새 agent의 수행 범위를 비교한 방법](/paper/p/2612.27471/)
- [STARS\*가 force feedback 없이 정해진 분해 동작의 시작 pose를 찾는 방법](/paper/p/2612.40330/)
