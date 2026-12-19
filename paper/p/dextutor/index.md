---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexTutor: Coding Agents Are Scalable Teachers for Dexterous Visuomotor Policies"
description: "DexTutor programs solved 58 of 66 simulated tasks with five-finger hands. How much did their demonstrations help a vision-based student learn to pour?"
paper_id: "https://dextutor.github.io/"
permalink: /paper/p/dextutor/
comment_id: paper-dextutor
date: 2026-12-19
language: en
comments: true
authors: ["Junyi Cao", "Sikai Li", "Jaehoon Choi", "Sanghyun Son", "Zu Wang", "Zhenjia Xu", "Tsun-Hsuan Wang", "Yufei Wang", "Yi-Ling Qiao", "Mingyu Ding", "Chuang Gan"]
affiliations: ["University of Massachusetts Amherst", "Genesis AI", "University of North Carolina at Chapel Hill"]
venue: "Project blog post (2026)"
paper_url: "https://dextutor.github.io/"
aliases: ["DexTutor", "Coding agents", "Tianji Marvin", "Wuji", "EmbodiedSWE-Bench", "PPO"]
resource_links:
  - label: "Interactive demo"
    url: "https://dextutor.github.io/#demo"
  - label: "RL data"
    url: "https://dextutor.github.io/data/rl_curves.json"
  - label: "Real robot"
    url: "https://dextutor.github.io/#real"
  - label: "Citation"
    url: "https://dextutor.github.io/#cite"
summary: "Coding agents demonstrated more tasks than human operators in one collection round. Five demonstrations per task gave similar student results, while 50 per task let four simulated policies reach 90% success sooner with RL."
summary_ko: "한 차례 수집에서 coding agent가 사람보다 많은 과제를 시연했다. 과제당 시범 5개로 학습한 학생의 성적은 비슷했고, 50개로 시작한 네 가지 시뮬레이션 과제에서는 agent 시범을 쓴 쪽이 RL로 90%에 더 빨리 도달했다."
paper_format: method
paper_tags: ["domain.robotics", "domain.physical-ai", "topic.dexterous-manipulation", "topic.contact-rich-manipulation", "topic.agentic-robotics", "topic.robot-learning", "contribution.method", "contribution.system", "artifact.training-recipe", "artifact.evaluation-protocol", "artifact.policy", "modality.language", "goal.sample-efficiency", "release.demo-video"]
featured_tags: ["agent.code-generation", "eefmodel.wuji-hand", "sim.genesis", "learning.online-rl", "transfer.sim-to-real"]
conditions:
  - label: "Pouring · scene and frozen state check"
    source: "How it works, steps 1–2"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "role.verifier", "task.pouring", "annotation.language-instruction", "annotation.success-label", "object.rigid-object", "protocol.automated-scoring", "collectionmethod.synthetic-generation", "split.scene-split"]
  - label: "Solver · contacts, geometry and fingertip IK"
    source: "How it works, step 3 and five-finger harness"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.proposed-method", "system.code-as-policy", "action.policy-code", "agent.code-generation", "role.executor", "role.critic", "task.grasping", "task.pouring", "scenario.multi-stage", "datasource.simulation-data", "collectionmethod.scripted-collection", "dataunit.trajectory", "resourcerole.training-source"]
    sensors:
      - ["granularity.per-finger", "origin.simulated", "stage.data-collection", "use.controller-feedback"]
  - label: "Verified programs · 66 tasks and unseen layouts"
    source: "Finding 1 and Tasks"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.proposed-method", "system.code-as-policy", "action.policy-code", "agent.code-generation", "dataquality.coverage", "unseen.unseen-layout", "exposure.held-out", "task.tool-use", "task.assembly", "task.insertion", "scenario.long-horizon"]
  - label: "Human operators · same 66 tasks and controller"
    source: "Finding 1"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.baseline", "datasource.human-demonstrations", "collectionmethod.teleoperation", "dataquality.coverage"]
  - label: "Check reliability · blinded labels, stress tests and hidden external graders"
    source: "Findings 1–2"
    tags: ["evalenv.simulation", "audittarget.evaluator-audit", "dataquality.annotation-agreement", "protocol.manual-rating", "protocol.automated-scoring", "probe.independent-judge", "probe.stress-test", "annotation.success-label"]
  - label: "Student · five matched demonstrations per task"
    source: "Finding 3, 29 tasks"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.proposed-method", "family.vla", "lineage.foundation-vla", "trainstage.fine-tuning", "learning.imitation-learning", "metric.success-rate", "evalcoverage.multi-task-evaluation", "protocol.closed-loop-rollout", "ablation.data-matched", "probe.matched-baseline", "statistics.multiple-seeds", "statistics.confidence-interval", "dataquality.downstream-utility"]
    sensors:
      - ["modality.rgb", "cameraview.egocentric", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "Open-loop replay and diagnosis before RL"
    source: "Finding 3, fine-tuning table"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.proposed-method", "family.vla", "lineage.foundation-vla", "trainstage.fine-tuning", "learning.imitation-learning", "metric.success-rate", "evalcoverage.multi-task-evaluation", "protocol.closed-loop-rollout", "probe.error-analysis", "task.pouring", "task.grasping"]
  - label: "PPO · 50 program demonstrations or 50 teleoperated demonstrations"
    source: "Finding 3, learning curves"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "metric.success-rate", "evalcoverage.multi-task-evaluation", "protocol.closed-loop-rollout", "methodrole.proposed-method", "learning.online-rl", "trainstage.post-training", "ablation.data-matched", "collectionmethod.policy-rollouts", "task.pouring", "task.grasping", "task.pick-and-place"]
    sensors:
      - ["modality.rgb", "cameraview.egocentric", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "Wider resets and specialists versus one student"
    source: "Finding 4"
    tags: ["evalenv.simulation", "sim.genesis", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "metric.success-rate", "evalcoverage.multi-task-evaluation", "protocol.closed-loop-rollout", "methodrole.proposed-method", "learning.online-rl", "unseen.unseen-layout", "exposure.held-out", "traincoverage.single-task-training", "traincoverage.multi-task-training"]
  - label: "Zero-shot transfer · two Marvin arms and Wuji hands"
    source: "Real robot, four paired demonstrations"
    tags: ["evalenv.real-robot", "embodiment.fixed-base-arm", "armcount.bimanual", "eef.dexterous-hand", "morphology.five-finger", "methodrole.proposed-method", "eefmodel.wuji-hand", "transfer.sim-to-real", "exposure.zero-shot", "protocol.qualitative-demo", "task.pouring", "task.grasping", "task.pick-and-place"]
    sensors:
      - ["modality.rgb", "cameraview.egocentric", "origin.measured", "use.policy-input", "stage.inference-only"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.measured", "use.policy-input", "stage.inference-only"]
      - ["modality.proprioception", "origin.measured", "use.policy-input", "stage.inference-only"]
figures:
  - image: "/paper/p/dextutor/images/pour.png"
    alt:
      en: "Wuji hand carrying and tipping the smaller bowl in paired robot and simulator frames"
      ko: "실물과 시뮬레이션에서 Wuji Hand가 작은 그릇을 옮겨 기울이는 과정"
    caption:
      en: "Read down the rows at 1.0, 3.8 and 8.8 seconds of the authors’ 2× clip. The real rollout is on the left and its simulated counterpart on the right."
      ko: "저자의 2배속 영상에서 1.0초, 3.8초, 8.8초의 화면을 위에서 아래로 배치했다. 왼쪽은 실물, 오른쪽은 대응하는 시뮬레이션이다."
    locator: "Real robot · Lego pouring · Ep. 1"
    source: "https://dextutor.github.io/#real"
  - image: "/paper/p/dextutor/images/release.png"
    alt:
      en: "Two stages of the original and corrected releases at the same bowl layout"
      ko: "같은 배치에서 너무 일찍 손을 놓은 시도와 수정한 시도의 두 장면"
    caption:
      en: "Compare the fingers around the small bowl at 2.1 and 4.0 seconds. The authors diagnose an early release on the left. On the right the hand waits longer."
      ko: "2.1초와 4.0초에 작은 그릇을 감싼 손가락을 비교해 보자. 저자들은 왼쪽에서 너무 일찍 손을 놓았다고 진단했다. 오른쪽에서는 더 오래 쥐고 있다."
    locator: "How it works · Step 5 · Simulation"
    source: "https://dextutor.github.io/#method"
---

## At a Glance

- **Problem.** A human operator may struggle to coordinate ten fingers around a small bowl. A simulator can supply exact contacts, yet many tasks have no test for whether a demonstration deserves to be copied.
- **Contribution.** DexTutor turns a sentence into a scene, an executable success test and a program that demonstrates the skill. A separate vision-language-action policy learns to do it on the robot.
- **Novelty.** One agent fixes the rules before another writes a solution. The test can screen demonstrations, evaluate the student and supply a reward for reinforcement learning (RL).
- **Evidence.** Programs solved 58 of 66 simulated tasks and teleoperators solved 40. On four pilot tasks, starting from 50 program demonstrations cut the average number of RL steps to first reach 90% success by 44% relative to 50 teleoperated demonstrations.
- **Limitation.** Each learning curve represents a single run. The authors show real transfers from closely matched layouts and give no aggregate hardware success rate.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="en" %}

## Mechanism

### A brick in the right bowl can still be a failure

Suppose a robot finds a Lego brick in a small bowl and has to pour it into a larger one. The easiest program might pinch the brick, move it across and let go. A judge looking only at the last frame could give full credit. A policy trained on those actions would learn a fine precision grasp and get no practice controlling a tilted bowl.

DexTutor makes the verb in the instruction part of the test. A scene builder assembles the table, bowls, brick and two five-finger hands in Genesis. It randomizes object placements, lets the scene settle and keeps reachable arrangements. Some layouts go to the developer and the rest are set aside for grading. The [interactive viewer](https://dextutor.github.io/#demo) offers a narrower sample. Every selectable placement there is already known to work.

Before there is a solution, a specification writer turns the instruction into tests over simulator state. In the pouring example these tests look at three different times.

1. Throughout the episode the hand must never grasp or push the brick directly. A correct endpoint cannot repair that violation.
2. At the instant the brick leaves, the small bowl must be tilted by at least 30 degrees. Measuring the angle only at the end would also punish a careful robot that puts the bowl back upright.
3. The brick must finish inside the large bowl, clear of the table and still for the last third of a second. The robot must have broken contact with the brick by the end. A brick bouncing through the opening has yet to pass.

The writer first makes sure that holding still and idling both fail. It then freezes the check. The solver can read it and adapt its program, but only the writer can accept a revision after a dispute. A reviewer from another model family examines the code and rollouts for unsafe contact and shortcuts. The authors give Claude Opus 5.5 as one example for the writer and solver and GPT-6.2 Astra for review. They report 16 accepted revisions across sessions, 14 of which tightened the test. [Method, steps 1–3](https://dextutor.github.io/#method)

### How a program lifts a bowl with five fingers

The teacher has access to object poses, velocities, contacts and forces. Mesh queries return geometry such as an opening’s axis, radius and available clearance. The solver can also work with rendered images. An optional human or generated video can illustrate the goal without supplying positions. This distinction matters for a contact such as the thumb against the inside rim. The solver can specify the point and surface normal for each finger, ask an inverse kinematics helper to place the pads and inspect the force on each finger to check whether it made contact.

In the published example, the thumb goes inside the rim. The hand lifts the bowl and carries it upright until it is over the receiver. Rotating about the lip keeps the exit close to the target as the bottom rises. Once the brick falls out, the hand brings the bowl upright, carries it back near its starting point, sets it down, opens and retreats. Returning the bowl is part of this particular solution. The published check for pouring concentrates on what happened to the brick and how it left.

Every layout the program solves can supply another trajectory. The teacher can use exact simulator state again on that layout. Replaying the resulting actions without feedback poses a second question. If a small error in the first finger placement grows during transport, would the same motion still teach the student a reliable way to pour?

### Which information survives the transfer?

A pretrained vision-language-action (VLA) policy learns to imitate the demonstrations that pass the check. Its observations consist of one egocentric view, two wrist views, its joint state and the goal sentence. The program’s access to contact forces, mesh queries and object coordinates ends with the teacher. The authors do not list a tactile observation for the student. They also leave the base checkpoint, action dimensions, control rate and exact imitation loss unspecified in the [project report](https://dextutor.github.io/#cite).

The authors use a default fine-tuning recipe when at least 45 of 50 demonstrations replay successfully in open loop. Otherwise an agent studies the rollouts and makes one round of changes. For a jar it filters demonstrations that drift on replay. On a conveyor the hand lags a moving box, prompting a timing adjustment. In a diagnosis of pouring, the hand lets go too early. The paired clips show what changes when the release waits. They do not identify a particular network parameter responsible for the error.

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="en" %}

After imitation, parallel simulated rollouts let the student explore its own states. Proximal Policy Optimization (PPO) reinforces actions that yield higher returns. The principal comparison between demonstration sources uses the same staged rewards for both. A separate pouring experiment constructs the reward from the frozen check. At the compared step, both reward designs give 86.7% success. The result establishes that the reusable check worked for that task at that point in training. [Findings 3–4](https://dextutor.github.io/#learning)

When deployed, the student reads its own observations and controls the robot directly. The coding agent can review failures afterward and change the teacher, demonstrations or reward for the next round. [Cléo](/paper/p/2612.07934/) starts from a real scene and uses physical rollouts to repair its simulator and collect corrective examples. Here the pouring scene and the rule for grading it both originate in the task description.

## Evidence

### Count tasks solved, then audit the judge

The [gallery of over 150 skills](https://dextutor.github.io/#tasks) shows successful simulator programs. To measure coverage, the authors compared a subset of 66 generated tasks in the same scenes with the same hand controller. Operators had one collection round. Both sources solved 38 tasks, programs alone solved 20, operators alone solved two and neither solved six. This gives 58 versus 40 tasks with a success. Only 27 programs passed on at least nine of ten unseen layouts. That stricter test asks whether a skill travels with the program when objects move. [Finding 1](https://dextutor.github.io/#reach)

Because the solver knows the check, two people independently judged its 58 passing examples mixed with failures. Both endorsed 52, both rejected two and they disagreed on four. Three disagreements involved effects invisible in the rendering, such as water. Over 950 evaluation rollouts, chance-corrected agreement measured by Cohen’s κ was 0.72 for checks versus humans and 0.75 between humans. These values measure agreement after accounting for chance. They cannot be read as percentages correct.

The [stress test](https://dextutor.github.io/#checks) included 447 rollouts across 35 tasks. Holding still, idling and pushing objects around produced zero passes. The checks accepted all 105 genuine successes and at most one of 320 clear failures. That possible false pass did not recur. On ten EmbodiedSWE-Bench tasks the writer had no access to the official grader. Across 403 episodes there were zero cases where its check passed a rollout the official grader rejected, and 32 in the opposite direction. An overly strict judge can throw away usable data even when shortcuts rarely get through.

### Does a better teacher produce a better first policy?

On 29 tasks the authors matched layouts, fine-tuning procedure and three seeds. They supplied five demonstrations per task from each source. The base policy achieved 0.1%, the program-trained student 12.7% and the teleoperation-trained student 14.1%. The 95% confidence interval for the difference extends from −8.5 to +6.0 percentage points. The data allow a meaningful gap in either direction. This experiment tests learning from equal-sized samples on shared tasks. It leaves out the benefit of being able to demonstrate a task the operator never solved.

A separate [replay and fine-tuning table](https://dextutor.github.io/#learning) gives the teacher 20 held-out trials and the student 100 per task. On Lego the teacher passes 15/20 and the student improves from 0/100 to 22/100 with the default 50 demonstrations. On marble the corresponding figures are 20/20 and 72/100 after tuning. Even after filtering, the jar teacher’s 20/20 translates to just 17/100 for the student. On the conveyor the teacher gets 13/20 and the timing change moves the student from 9 to 10 successes per 100. A reproducible teacher trajectory can still depend on a cue the student cannot easily see.

### Reconstructing the reported 44% reduction

The authors next fine-tune on 50 demonstrations per source and use the same PPO procedure. Each cell below gives the first measured RL step at or above 90% success and the corresponding episode count, read from the [released evaluation series](https://dextutor.github.io/data/rl_curves.json). Evaluations are spaced three steps apart. Each curve comes from one run.

| Genesis task | Program demonstrations | Teleoperated demonstrations | Steps saved |
| --- | --- | --- | --- |
| Remove lid | 12 · 119/128 | 15 · 119/128 | 20.0% |
| Pick up marble | 3 · 120/128 | 15 · 116/128 | 80.0% |
| Move marker | 21 · 116/128 | 36 · 116/128 | 41.7% |
| Pour Lego | 69 · 116/128 | 108 · 119/128 | 36.1% |

On Lego the saving is 39 of 108 steps. Averaging the four relative savings gives 44.4% by my calculation. Marble contributes an 80% reduction even though it saves only twelve steps. The estimate weights each task equally and measures first passage, so it says little about sustained performance or total time spent generating demonstrations. With no demonstrations the same RL procedure almost never succeeds.

### How far does improvement carry?

The [four-task pilot](https://dextutor.github.io/#tldr) reports a mean of 62% before RL and 97% afterward in simulation. In another experiment half of training resets come from a larger area. After 90 RL steps, lid removal rises from 9% to 29.5% and pouring from 16.5% to 37.5% on 200 held-out wide layouts. The corresponding default-layout results are 57.5% to 100% and 62.5% to 97%. Pouring improves by 21 points in the wider test and still fails on most of those starts.

Sharing one policy across all four tasks also changes the outcome. Relative to individual specialists, the shared student moves from 97% to 100% on lid removal, stays at 100% on marble, falls from 94% to 91% on marker and from 96% to 86% on pouring. The 2.5-point mean drop concentrates in the task with the latest threshold crossing. [Finding 4](https://dextutor.github.io/#beyond)

On hardware, each of two 7-DoF Tianji Marvin arms carries a 20-DoF Wuji five-finger hand. The [paired real and simulated clips](https://dextutor.github.io/#real) show capping and moving a marker, pouring the brick and lifting a marble. The authors place objects within about 1 cm of a simulated layout for zero-shot transfer. These clips establish examples of physical execution under that alignment. The page gives no trial denominator for estimating reliability under wider physical resets.

## Further Analysis

For a task defined by how an object moves, the most useful part of DexTutor is a test tied to an event such as the instant the brick exits. That same test can keep a shortcut out of the dataset and reward a student that finds a different valid grip.

**Limitation (authors).** A simulator can omit the very effect that matters, especially with liquids or cloth, and the instruction can leave the end condition ambiguous. [Limitations](https://dextutor.github.io/#limits)

**Proposed check.** On matched unseen bowl layouts, compare endpoint-only and event-aware checks against blind ratings, then count direct brick contacts and early releases separately in students trained on equal numbers of accepted demonstrations.

### Related Papers

- [Agentic Data Curation](/paper/p/2612.06252/) aligns student failures with a teacher’s execution graph to find the missing transition. It offers a way to localize a release error.
- [Code as DAgger](/paper/p/2612.10332/) uses scripted perturbations to teach recovery. Compare the states that procedure visits with those retained by filtering successful replays.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 작은 그릇 하나를 옮기는 동안 사람이 양손의 열 손가락을 원격으로 맞춰 움직이기는 어렵다. 시뮬레이터에서는 접촉을 정확히 읽을 수 있지만 어떤 시범을 믿고 배워도 되는지 판정할 기준이 없는 과제도 많다.
- **기여.** DexTutor는 한 문장의 지시에서 장면과 성공 판정 코드, 동작을 시연할 프로그램을 만든다. 별도의 vision-language-action policy가 이 시범을 배워 실제 로봇을 움직인다.
- **Novelty.** 한 agent가 성공 조건을 먼저 고정한 뒤 다른 agent가 해법을 짠다. 같은 검사기로 시범을 거르고 학생을 평가하며 강화학습(RL) 보상도 만들 수 있다.
- **검증.** 시뮬레이션 66과제 중 프로그램은 58개, 사람은 원격조작으로 40개에 성공했다. 네 가지 예비 과제에서 프로그램 시범 50개로 시작하면 사람 시범 50개를 쓸 때보다 처음 90%에 도달하기까지 필요한 RL step이 평균 44% 줄었다.
- **한계.** 각 학습 곡선은 한 번씩 실행한 결과다. 실물에서는 물체 배치를 시뮬레이션과 가깝게 맞춘 사례를 보여주며, 전체 시도에 대한 success rate는 공개하지 않았다.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="ko" %}

## 작동 원리

### 큰 그릇에 블록이 들어가도 왜 실패일까?

작은 그릇 안의 레고 블록을 큰 그릇에 부으라는 지시를 생각해 보자. 프로그램을 짜는 입장에서는 블록을 두 손가락으로 집어 큰 그릇 위로 옮긴 뒤 놓는 게 더 쉬울 수 있다. 마지막 화면만 보는 채점자는 만점을 줄 수도 있다. 이 시범을 그대로 학습한 로봇은 작은 물체를 정교하게 집는 연습은 했지만 그릇을 기울여 내용물을 쏟는 연습은 한 번도 못 한다.

DexTutor는 지시문의 동사까지 판정 조건에 넣는다. 먼저 장면을 만드는 agent가 Genesis 시뮬레이터에 탁자, 그릇 두 개, 블록과 5지 핸드 두 개를 배치한다. 물체 위치를 무작위로 바꿔 가며 장면이 안정될 때까지 기다린 다음 로봇의 손이 닿는 배치를 남긴다. 일부는 프로그램 개발에 쓰고 나머지는 평가용으로 따로 둔다. 독자가 직접 물체를 움직일 수 있는 [인터랙티브 데모](https://dextutor.github.io/#demo)에서는 그중 프로그램이 검사에 통과한 배치만 선택할 수 있다.

아직 해법이 없을 때 성공 조건을 담당하는 spec writer가 지시문을 시뮬레이터 상태에 적용할 검사 코드로 바꾼다. 블록 붓기에서 살펴보는 시점은 셋이다.

1. 동작이 이어지는 내내 손이 블록을 직접 쥐거나 밀어서는 안 된다. 중간에 한 번이라도 이 조건을 어기면 나중에 블록이 정확한 위치에 도착해도 실패다.
2. 블록이 빠져나오는 순간 작은 그릇이 적어도 30도 기울어져 있어야 한다. 마지막에만 각도를 재면 조심스럽게 그릇을 바로 세워 제자리에 놓은 로봇까지 탈락시킬 수 있다.
3. 종료 시점에 블록은 큰 그릇 안에 있고 탁자에서 떨어져 있어야 하며 마지막 3분의 1초 동안 정지해 있어야 한다. 로봇과 블록의 접촉도 끝나야 한다. 입구를 통과했다가 튕겨 나가는 순간에는 아직 성공이 아니다.

Spec writer는 제자리에서 버티거나 아무 일도 하지 않는 로봇을 모두 탈락시키는지 확인한 뒤 검사기를 고정한다. 해법을 작성하는 solver는 검사 코드를 읽고 자신의 프로그램을 바꿀 수 있다. 판정에 이의가 생기면 spec writer만 검사기 수정을 받아들일 수 있다. 다른 모델 계열의 reviewer가 코드와 rollout을 읽으며 위험한 접촉이나 편법을 찾는다. 저자가 든 예에서는 작성자와 solver가 Claude Opus 5.5를, reviewer가 GPT-6.2 Astra를 쓴다. 전체 세션에서 받아들인 판정 규칙 수정 16건 중 14건은 조건을 더 엄격하게 만든 경우였다. [방법 1–3단계](https://dextutor.github.io/#method)

### 손가락 다섯 개로 그릇을 드는 프로그램

교사 프로그램은 물체의 자세와 속도, 접촉과 힘을 읽는다. Mesh에서 구멍의 축이나 반지름, 주변 여유 공간도 조회할 수 있다. Solver는 렌더링한 카메라 영상을 보며 작업할 수도 있다. 사람이 찍거나 생성한 영상은 필요하면 목표 동작의 힌트로 보되 영상에서 위치 값을 가져오지는 않는다. 그릇 가장자리 안쪽에 엄지를 대는 경우를 보자. Solver가 손가락마다 어느 점에 어떤 표면 법선을 따라 닿을지 지정하면 손끝 inverse kinematics(IK)가 손가락 끝의 접촉면을 그 자리에 보내도록 관절 자세를 구한다. 실제로 닿았는지는 손가락별 힘으로 확인한다.

저자의 예제 프로그램은 엄지를 테두리 안으로 넣어 작은 그릇을 잡는다. 그릇을 든 채 큰 그릇 위까지 수평을 유지하며 운반한다. 입구 가장자리를 축으로 회전하면 바닥이 올라가도 블록이 빠져나올 지점은 목표 가까이에 남는다. 블록이 떨어진 뒤에는 그릇을 다시 세워 원래 위치 근처로 가져가 내려놓고 손을 벌린 뒤 물러난다. 그릇을 되돌려 놓는 동작은 이 프로그램이 선택한 해법에 들어 있다. 앞서 공개한 판정 조건은 주로 블록이 어떤 과정을 거쳐 어디에 멈췄는지를 본다.

프로그램으로 풀 수 있는 배치가 하나 늘 때마다 새 시범 궤적을 얻을 수 있다. 교사는 배치가 바뀌어도 다시 시뮬레이터의 정확한 상태를 읽을 수 있다. 반면 한 번 기록한 action만 피드백 없이 그대로 재생해 보면 또 다른 문제가 드러난다. 첫 손가락 위치가 살짝 어긋난 오차가 운반 중 계속 커진다면, 이 시범은 학생이 안정적으로 붓는 법을 익히기에도 좋을까?

### 실물에 옮길 때 학생에게 남는 정보

사전 학습한 vision-language-action(VLA) policy가 검사를 통과한 시범을 모방한다. 학생이 받는 관측은 1인칭 영상 하나, 양쪽 손목 영상 두 개, 자신의 관절 상태와 목표 문장이다. 손가락별 접촉력과 mesh 정보, 물체의 정확한 좌표까지 조회하는 권한은 교사에게만 있다. 저자들이 열거한 학생의 관측에는 촉각 신호가 없다. [프로젝트 글](https://dextutor.github.io/#cite)에는 기반 checkpoint 이름과 action의 차원, 제어 주기, 구체적인 모방학습 loss도 명시돼 있지 않다.

시범 50개 중 45개 이상을 open loop로 재생해도 성공하면 기본 fine-tuning 설정을 쓴다. 이 기준에 미달하면 agent가 rollout을 읽고 한 차례 수정한다. 병을 다루는 과제에서는 재생 중 동작이 어긋나는 시범을 걸러냈다. 컨베이어에서는 손이 움직이는 상자를 뒤늦게 따라가서 동작 시점을 조정했다. 아래 붓기 사례에서는 손을 너무 일찍 놓았다고 진단했다. 나란히 놓인 두 영상에서 놓는 시점을 늦춘 결과를 볼 수 있다. 어느 신경망 파라미터가 이 실수를 유발했는지는 영상만으로 알 수 없다.

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="ko" %}

모방학습을 마친 학생은 병렬 시뮬레이션에서 직접 행동하며 시범에서 벗어난 상태도 경험한다. Proximal Policy Optimization(PPO)은 이 과정에서 더 큰 누적 보상으로 이어진 행동을 강화한다. 시범을 누가 만들었는지 비교하는 주 실험에서는 양쪽 모두 단계별로 설계한 같은 보상을 썼다. 별도의 붓기 실험에서 고정한 검사기로 보상을 만들어 보니 비교한 시점에 두 보상 모두 success rate가 86.7%였다. 검사기를 보상으로 재사용할 수 있음을 확인한 범위는 이 과제의 해당 학습 시점이다. [결과 3–4](https://dextutor.github.io/#learning)

실물에서는 학생이 직접 관측을 읽고 로봇을 제어한다. Coding agent는 나중에 실패를 검토해 다음 학습에 쓸 교사나 시범, 보상을 수정할 수 있다. [Cléo의 실물 피드백](/paper/p/2612.07934/)은 실제 장면에서 출발해 실물 rollout으로 시뮬레이터를 고치고 교정 시범을 모은다. DexTutor의 붓기 사례는 장면도, 그 장면에서 성공을 판정할 규칙도 목표를 적은 한 문장에서 출발한다.

## 검증 결과

### 한 번이라도 푼 과제를 세고 채점자를 검증한다

[150가지가 넘는 기술을 모은 갤러리](https://dextutor.github.io/#tasks)에서 보이는 것은 시뮬레이션의 교사 프로그램이 성공한 사례다. 저자들은 그중 생성한 과제 66개에서 장면과 손 제어기를 동일하게 두고 시범 수집 범위를 비교했다. 사람에게는 한 차례 원격조작 수집 기회가 주어졌다. 양쪽 모두 성공한 과제가 38개, 프로그램만 성공한 과제가 20개, 사람만 성공한 과제가 2개, 양쪽 다 실패한 과제가 6개였다. 한 번이라도 성공한 과제 수로 합치면 58개 대 40개다. 처음 보는 배치 열 개 중 아홉 개 이상에서 통과해야 한다고 기준을 높이면 프로그램 27개가 남는다. 물체를 옮겨도 같은 프로그램이 통하는지를 보려면 이 두 번째 수치가 유용하다. [결과 1](https://dextutor.github.io/#reach)

Solver는 판정 규칙을 알고 있다. 그래서 두 사람이 앞서 통과한 58개 사례와 실패 영상을 섞어 판정을 가린 채 따로 채점했다. 둘 다 성공이라고 본 사례가 52개, 둘 다 실패라고 본 사례가 2개, 판단이 엇갈린 사례가 4개였다. 이견 중 3개는 물처럼 렌더링에서 보이지 않는 효과와 관련됐다. 별도로 평가 rollout 950개에서 우연히 일치할 확률을 보정한 Cohen의 κ는 검사기와 사람 사이에서 0.72, 사람끼리 0.75였다. 이 지표를 정답률 72%나 75%로 읽으면 의미가 달라진다.

[35과제 447회 스트레스 테스트](https://dextutor.github.io/#checks)에서 가만히 버티거나 쉬거나 물체를 마구 미는 행동으로 통과한 경우는 없었다. 실제로 성공한 105개를 모두 받아들였고 분명히 실패한 320개 중 많아야 한 개를 통과시켰다. 그 한 건도 재실행 때 재현되지 않았다. EmbodiedSWE-Bench의 10과제에서는 공식 채점기를 숨긴 채 검사기를 작성했다. 총 403회 중 공식 채점기가 거절한 시도를 자체 검사기가 통과시킨 경우는 0건, 반대 방향은 32건이었다. 편법을 거의 허용하지 않는 채점자도 지나치게 엄격하면 쓸 만한 데이터를 버릴 수 있다.

### 더 많은 과제를 푸는 교사가 학생도 더 잘 가르칠까?

29개 과제에서는 물체 배치와 fine-tuning 방법, 세 개의 seed를 맞췄다. 시범은 각 출처에서 과제당 다섯 개씩 썼다. 기본 policy가 0.1%, 프로그램 시범을 배운 학생이 12.7%, 사람의 원격조작 시범을 배운 학생이 14.1%였다. 차이의 95% 신뢰구간은 −8.5에서 +6.0%p까지라 어느 한쪽이 의미 있게 앞설 가능성이 양쪽 모두 남아 있다. 이 실험은 공통으로 시연할 수 있었던 과제에서 같은 수의 시범을 배웠을 때를 비교한다. 사람이 한 번도 풀지 못한 과제의 시범까지 얻는 이점은 여기서 측정되지 않는다.

별도의 [재생 및 fine-tuning 표](https://dextutor.github.io/#learning)에서는 학습에 쓰지 않은 배치에서 과제별로 교사에게 20회, 학생에게 100회를 준다. 블록 붓기에서 교사는 15/20에 성공했고 학생은 기본 시범 50개를 학습해 0/100에서 22/100으로 올랐다. 구슬 집기는 교사 20/20, 학습한 학생 72/100이었다. 병을 다루는 과제는 교사가 20/20이어도 동작이 어긋나는 시범을 걸러낸 뒤 학생이 17/100에 그쳤다. 컨베이어에서는 교사가 13/20이고 동작 시점을 조정한 학생은 100회 중 9회에서 10회로 올랐다. 교사가 반복해서 성공하는 궤적이라도 학생의 관측으로는 알아채기 힘든 단서에 의존할 수 있다.

### RL step을 44% 아꼈다는 수치를 다시 계산해 보면

이번에는 각 출처에서 시범 50개를 받아 fine-tuning한 뒤 같은 PPO 절차를 적용한다. 아래는 [저자가 공개한 평가 기록](https://dextutor.github.io/data/rl_curves.json)에서 success rate가 처음 90% 이상으로 측정된 RL step과 그때의 성공 횟수를 읽은 값이다. 3 step 간격으로 평가했고 각 곡선은 한 번의 학습에서 나왔다.

| Genesis 과제 | 프로그램 시범 | 원격조작 시범 | Step 절감률 |
| --- | --- | --- | --- |
| 뚜껑 빼기 | 12 · 119/128 | 15 · 119/128 | 20.0% |
| 구슬 집기 | 3 · 120/128 | 15 · 116/128 | 80.0% |
| 마커 옮기기 | 21 · 116/128 | 36 · 116/128 | 41.7% |
| 블록 붓기 | 69 · 116/128 | 108 · 119/128 | 36.1% |

블록 붓기에서는 108 step 중 39 step을 아꼈다. 네 과제의 상대 절감률을 평균하면 44.4%가 나온다(필자의 계산). 구슬 집기는 12 step만 줄었어도 절감률로는 80%를 기여한다. 과제마다 같은 가중치를 주고 처음 기준에 도달한 시점을 측정했으므로 이후에도 성공률을 유지했는지, 시범 제작까지 합친 전체 시간이 얼마나 줄었는지는 알기 어렵다. 시범을 전혀 주지 않으면 같은 RL 절차로 거의 성공하지 못했다.

### 물체 배치를 바꾸고 실물에 옮겨도 얼마나 남을까?

[네 과제 예비 실험](https://dextutor.github.io/#tldr)에서 저자들이 보고한 시뮬레이션 평균은 RL 전 62%, 이후 97%다. 다른 실험에서는 학습 중 절반을 더 넓은 영역에서 시작했다. RL 90 step 뒤 처음 보는 넓은 배치 200개에서 뚜껑 빼기는 9%에서 29.5%, 블록 붓기는 16.5%에서 37.5%로 올랐다. 같은 비교에서 기본 배치는 각각 57.5%에서 100%, 62.5%에서 97%가 됐다. 넓은 배치의 블록 붓기는 21%p 개선돼도 여전히 절반 이상 실패한다.

네 과제를 한 policy로 묶어도 성적이 달라진다. 과제마다 따로 학습한 학생에서 공용 학생으로 바꾸면 뚜껑 빼기는 97%에서 100%로 오르고 구슬 집기는 100%를 유지한다. 마커 옮기기는 94%에서 91%, 블록 붓기는 96%에서 86%로 떨어진다. 평균 하락 폭은 2.5%p였는데 앞서 90%에 가장 늦게 도달한 붓기에서 하락 폭이 컸다. [결과 4](https://dextutor.github.io/#beyond)

실물은 7자유도 Tianji Marvin 팔 두 대에 각각 20자유도 5지 Wuji Hand를 달았다. [실물과 시뮬레이션을 나란히 재생한 영상](https://dextutor.github.io/#real)에는 마커 뚜껑 끼우기, 마커 옮기기, 블록 붓기, 구슬 집기가 나온다. 저자들은 zero-shot으로 옮길 때 물체를 시뮬레이션 배치와 약 1 cm 이내로 맞췄다. 영상은 그 정렬 조건에서 실물 실행이 가능했던 사례를 보여준다. 더 넓은 범위에서 시작했을 때의 실물 신뢰도를 추정할 전체 시행 횟수는 공개하지 않았다.

## 추가 분석

물체가 어떻게 움직였는지가 중요한 과제라면 블록이 빠져나온 순간처럼 특정 사건에 연결한 검사를 가져올 만하다. 데이터에 편법이 들어오는 것을 막은 같은 판정 규칙으로 학생이 새로운 유효한 grasp를 발견했을 때도 보상할 수 있다.

**한계(저자).** 액체나 천처럼 성공을 좌우하는 효과를 시뮬레이터가 충분히 표현하지 못할 수 있고, 문장만으로는 종료 조건을 여러 가지로 해석할 여지도 있다. [한계](https://dextutor.github.io/#limits)

**확인 제안.** 처음 보는 동일한 그릇 배치에서 마지막 상태만 보는 검사와 블록이 이탈한 순간까지 보는 검사를 블라인드 평가와 대조한 뒤, 각각 통과한 시범을 같은 수만큼 학습한 학생이 블록을 직접 건드리거나 그릇을 일찍 놓는 횟수를 따로 세어 보자.

### 관련 논문

- [Agentic Data Curation의 실패 분석](/paper/p/2612.06252/)은 학생의 실패를 교사 프로그램의 실행 그래프와 맞춰 빠뜨린 전환을 찾는다. 손을 놓는 오류가 어디서 시작됐는지 좁혀 볼 수 있다.
- [Code as DAgger의 복구 시범](/paper/p/2612.10332/)은 스크립트로 교란을 넣어 복구를 가르친다. 성공적으로 재생되는 시범을 선별할 때와 어떤 상태를 경험하는지가 달라진다.
