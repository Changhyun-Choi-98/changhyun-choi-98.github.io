---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboVerify: A Self-Verification Harness for Agentic Robotics"
description: "How does RoboVerify choose a robot action? On 120 simulated RoboDojo failures, recovery rose from 32.5% to 44.2% when the verifier got a geometric check table."
paper_id: "arxiv:2611.40769"
permalink: /paper/p/2611.40769/
comment_id: paper-2611.40769
date: "2026-12-14"
last_modified_at: 2026-12-18
published_on: "2026-11-30"
language: en
comments: true
authors: ["Yize Liu", "Jacky Kwok", "Yining Hong", "Luis Pabon", "Jadelynn Dao", "Zhi Cao", "Chongkai Gao", "Yejin Choi", "Azalia Mirhoseini", "Leonidas Guibas", "Marco Pavone"]
affiliations: ["Stanford University", "NVIDIA"]
venue: "arXiv preprint (cs.RO)"
paper_version: v3
paper_url: https://arxiv.org/abs/2611.40769v3
aliases: ["RoboVerify", "TakeOver-520", "Grounded Self-Verification"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2611.40769v3
  - label: Project and videos
    url: https://roboverify.github.io/
  - label: Code
    url: https://github.com/roboverify/roboverify
summary: "RoboVerify lets one model check five proposed actions against 3D measurements before the robot moves. DeepSeek-V4.1-Flash recovered 239 of 520 simulated π0.5 failures this way, up from 103 with one proposal per decision."
summary_ko: "RoboVerify에서는 모델 하나가 동작 다섯 개를 제안하고 3D 측정값과 대조해 실행할 동작을 고른다. 시뮬레이션에서 π0.5가 실패한 520건 중 DeepSeek-V4.1-Flash가 복구한 건수는 매번 동작 하나를 제안할 때 103건에서 이 방법을 쓸 때 239건으로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, contribution.method, contribution.benchmark, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, agent.tool-use, agent.failure-recovery, agent.self-verification, agent.subgoal-planning, role.verifier, trainstage.training-free, goal.success-improvement, goal.compute-efficiency]
featured_tags: [agent.self-verification, agent.failure-recovery, system.rua, bench.robodojo, inference.reranking]
conditions:
  - label: "TakeOver-520 · 520 reviewed failures of released π0.5 policies across 35 simulated tasks"
    source: "§4, Table 1, Appendix A and Tables 2–4"
    tags: [resourcerole.introduced, family.vla, modelname.pi0-5, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, collectionmethod.human-annotation, dataunit.episode, dataunit.trajectory, protocol.automated-scoring, statistics.paired-trials, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation]
  - label: "RoboVerify · DeepSeek-V4.1-Flash ×5 · RoboDojo-220 with two ARX X5 arms and 300 controls"
    source: "§§3.2–3.3 and 5.1, Fig. 3, Appendices A and C, Tables 3, 6, 7 and 9"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, inference.sampling, inference.reranking, acceleration.caching, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, eef.parallel-gripper, modality.proprioception, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, robust.recovery-trial, scenario.tabletop, task.grasping, task.regrasping, task.pick-and-place, task.button-pressing, metric.recovery-rate, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
  - label: "RoboVerify · DeepSeek-V4.1-Flash ×5 · RoboCasa-180 with a mobile Panda and 400 controls"
    source: "§5.1, Appendix A pp. 17–19, Fig. 13 and Table 7"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, inference.sampling, inference.reranking, acceleration.caching, evalenv.simulation, sim.mujoco, envframework.robosuite, armcount.single-arm, embodiment.mobile-manipulator, armmodel.franka-panda, eef.parallel-gripper, modality.proprioception, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.world-frame, control.operational-space-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, robust.recovery-trial, task.mobile-manipulation, task.pick-and-place, object.articulated-object, metric.recovery-rate, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb-d, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
  - label: "RoboVerify · DeepSeek-V4.1-Flash ×5 · PolaRiS-120 with a fixed Panda and 300 controls"
    source: "§5.1, Appendix A pp. 18–20, Fig. 14 and Tables 4 and 7"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, inference.sampling, inference.reranking, acceleration.caching, evalenv.simulation, sim.isaac-sim, transfer.real-to-sim, armcount.single-arm, embodiment.fixed-base-arm, armmodel.franka-panda, eef.parallel-gripper, eefmodel.robotiq-2f-85, modality.proprioception, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, robust.recovery-trial, scenario.tabletop, task.pick-and-place, task.wiping, metric.recovery-rate, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
  - label: "Single · DeepSeek-V4.1-Flash ×1 on the 520 matched takeover states"
    source: "§5.1, Fig. 5, Appendix D and Table 7"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, probe.matched-baseline, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, metric.recovery-rate, metric.success-rate]
  - label: "GPT-6 Astra ×1 · high reasoning effort on the 520 matched takeover states"
    source: "§5.1, Fig. 5, Appendix D and Table 7"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, robust.recovery-trial, protocol.closed-loop-rollout, statistics.paired-trials, metric.recovery-rate, metric.success-rate]
  - label: "RoboDojo · 120 episodes with random selection or verification without the geometric check table"
    source: "§6 pp. 11–12 and Fig. 9"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, sim.isaac-sim, probe.controlled-ablation, inference.sampling, protocol.closed-loop-rollout, robust.recovery-trial, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
  - label: "Scripted oracle · 30 RoboDojo failures with one target waypoint per decision"
    source: "Fig. 8 and Appendix F pp. 29–30"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, sim.isaac-sim, ablation.oracle-state, inference.sampling, protocol.closed-loop-rollout, statistics.standard-error, metric.pose-error]
    sensors:
      - [origin.privileged, use.evaluation-only]
  - label: "Real RoboVerify · two I2RT YAM arms · 8 interleaved trials each of Build roof, Fold cloth and Tidy into basket"
    source: "§5.2, Figs. 6–7 and 15–17, Appendices B–C and Table 5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, inference.sampling, inference.reranking, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, modality.proprioception, modality.language, cameraview.multi-view, action.cartesian-pose, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, exposure.zero-shot, evalcoverage.multi-task-evaluation, scenario.tabletop, task.grasping, task.pick-and-place, task.folding, object.deformable-object, object.rigid-object, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.verifier-input]
  - label: "Real Single · one DeepSeek-V4.1-Flash candidate per round · 24 whole-task trials"
    source: "§5.2, Fig. 7 and Table 5"
    tags: [methodrole.baseline, family.llm, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, modality.rgb, protocol.closed-loop-rollout, protocol.manual-rating, probe.matched-baseline, metric.success-rate]
  - label: "Real GPT-6 Astra · low reasoning effort · 24 whole-task trials"
    source: "§5.2, Fig. 7 and Table 5"
    tags: [methodrole.baseline, family.llm, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, modality.rgb, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "Released agent, simulation environments and evaluation examples"
    source: "Authors’ RoboVerify repository, README and examples"
    tags: [release.open-code, release.evaluation-code, repro.environment-spec, access.api-access]
figures:
  - image: /paper/p/2611.40769/images/candidate-selection.webp
    alt:
      en: "Five branches measure points and propose motions. A verifier selects a4 and sends its branch into the next round."
      ko: "다섯 분기가 각각 점을 측정하고 동작을 제안한다. Verifier가 a4를 골라 그 분기를 다음 라운드로 넘긴다."
    caption:
      en: "In the bottle example, c1 and c4 both aim 2.4 cm from a measured point. Follow the jaw column to see why the verifier chooses c4, then the upper arrow to see which conversation survives."
      ko: "병을 다시 집는 예에서 c1과 c4의 목표점은 모두 측정점에서 2.4 cm 떨어져 있다. Jaw 열을 보면 왜 c4를 골랐는지, 위쪽 화살표를 보면 다음 결정에 어떤 대화가 이어지는지 알 수 있다."
    locator: "Fig. 3 · PDF p. 5"
    source: "https://arxiv.org/pdf/2611.40769v3#page=5"
  - image: /paper/p/2611.40769/images/packing-and-stacking.webp
    alt:
      en: "Three agents pack an object into a box or place a block on a tower from the same simulated starting state for each task."
      ko: "두 가지 RoboDojo 과제에서 세 agent가 같은 장면에서 출발해 상자에 물건을 넣거나 탑에 블록을 쌓는 과정."
    caption:
      en: "Read each row from the takeover on the left. In both scenes Single runs out of controls. RoboVerify and Astra finish the interrupted placement."
      ko: "왼쪽에서 제어권을 넘겨받은 뒤의 변화를 행별로 따라가 보자. 두 장면 모두 Single은 제어 횟수를 소진했고 RoboVerify와 Astra는 중단됐던 물체 놓기를 마쳤다."
    locator: "Fig. 12 · PDF p. 21"
    source: "https://arxiv.org/pdf/2611.40769v3#page=21"
  - image: /paper/p/2611.40769/images/verification-ablation.webp
    alt:
      en: "Recovery success on six RoboDojo tasks was 44.2% with RoboVerify, 32.5% without the check table, 20.0% with random selection and 17.5% with a single candidate."
      ko: "RoboDojo 6개 과제의 복구율은 RoboVerify 44.2%, 기하 검증표 제외 32.5%, 무작위 선택 20.0%, 단일 후보 17.5%였다."
    caption:
      en: "Read the percentages inside the bars. The vertical axis starts at 10%. The first three conditions all sample five candidates per decision."
      ko: "세로축이 10%에서 시작하므로 막대 안의 수치를 비교하자. 왼쪽 세 조건은 모두 결정마다 후보 다섯 개를 생성한다."
    locator: "Fig. 9 · PDF p. 11"
    source: "https://arxiv.org/pdf/2611.40769v3#page=11"
  - image: /paper/p/2611.40769/images/shirt-folding.webp
    alt:
      en: "Overhead views of two physical grippers folding a flat shirt and a shirt with a crumpled hem across three methods."
      ko: "실물 로봇의 양쪽 그리퍼가 펼친 티셔츠와 밑단이 구겨진 티셔츠를 접는 과정을 세 방법별로 위에서 본 장면."
    caption:
      en: "Compare the final frames after both arms withdraw. RoboVerify and Astra leave a fold in both examples. The full evaluation included eight folding trials per method."
      ko: "양팔이 물러난 뒤의 마지막 열을 비교하면 두 예시 모두 RoboVerify와 Astra가 접힌 상태를 유지했다. 실제 채점은 방법마다 여덟 번의 시도에 걸쳐 이뤄졌다."
    locator: "Fig. 16 · PDF p. 23"
    source: "https://arxiv.org/pdf/2611.40769v3#page=23"
---

## At a Glance

- **Problem.** An agent may know how to recover a failed grasp and still close too soon on its next attempt. A single bad move can put the object out of reach.
- **Contribution.** RoboVerify asks one multimodal model for five actions and lets it choose which one to execute. It needs no new training or separate judge model.
- **Novelty.** Code pools the points measured by all five candidates and computes where each gripper would go. The model checks the target, jaw timing and likely progress in a fresh conversation.
- **Evidence.** Across 520 simulated π0.5 failures, DeepSeek-V4.1-Flash improved from 19.8% recovery with one proposal to 46.0% with RoboVerify. GPT-6 Astra recovered 51.4%.
- **Limitation.** A human helped set each intervention time. The physical robot performed three tasks from the start, leaving the timing of a live handover untested.

{% assign selection = page.figures[0] %}{% include paper-figure.html figure=selection lang="en" %}

## Mechanism

In **Arrange digits**, the yellow digit **5** has to go on the leftmost wooden pad to spell out 5310. A previous grasp missed. Candidates 0 and 1 both recommend closing the left gripper to pick up the digit. What matters is where the fingers move **before they close**. One decision in the authors’ RoboDojo logs shows how the verifier spots the difference. [Appendix H, Table 9](https://arxiv.org/pdf/2611.40769v3#page=33)

### What the agent knows at takeover

A vision-language-action policy, π0.5, has been controlling the robot. The recovery agent receives the original instruction and has to infer which operation was interrupted. On RoboDojo it gets a record of robot and gripper states every 60 control steps, sampled more densely every five steps over the last 60. It also sees the two most recent pre-failure frames from each of three cameras, the current views, measured end-effector poses and gripper openings, robot geometry and the remaining control budget. It receives no privileged object poses or label for the interrupted subgoal. [Appendix C, generation prompt](https://arxiv.org/pdf/2611.40769v3#page=24)

RoboVerify copies this conversation into five branches. Each can call tools without seeing its siblings. A branch can mark a pixel on the digit and use calibrated depth to get a visible surface point. Finding a place for the jaws requires another step. The branch can request grasp proposals or choose a contact point, an approach direction and a jaw axis, then ask a tool for the corresponding arm pose. Candidate generation runs in parallel, while the tools handle one call at a time. [§3.3](https://arxiv.org/pdf/2611.40769v3#page=5) · [Table 6 and model settings](https://arxiv.org/pdf/2611.40769v3#page=28)

Each branch returns one JSON action. For each arm, it specifies the absolute position of the last link (link6) in metres in the environment frame, a unit quaternion in w, x, y, z order, a jaw opening from 0 (closed) to 1 (open), and when to apply it. The gripper can start closing before the arm moves, during the move or after reaching the pose. A parser checks each reply and returns errors to that branch for correction. If only one valid proposal survives the retries, it goes straight to execution. [Action format](https://arxiv.org/pdf/2611.40769v3#page=25) · [Parsing](https://arxiv.org/pdf/2611.40769v3#page=28)

### Why the verifier chooses candidate 1

The code first has to locate the **gripper pads**. RoboDojo places their nominal centre 0.1501 m along the local x-axis from link6. Code rotates that offset into the environment frame and adds it to the commanded position. For each arm it reports the current and target pad centres, displacement, vertical motion, rotation, jaw command, actual opening and timing. It also lists the three nearest 3D points returned by successful tool calls across all branches, ranked by Euclidean distance to the target pad centre. Each point carries its label, tool and branch of origin. A nearby point can belong to the wrong object. The table itself gives no pass mark. [Appendix C, geometric check](https://arxiv.org/pdf/2611.40769v3#page=27)

DeepSeek-V4.1-Flash now acts as the verifier in a fresh conversation. It sees the images, candidate outputs, tool results and table, with each branch’s private reasoning withheld. Before judging, it states the object, destination and current stage. Then it checks the target, timing, risk of collision or dropping the object, and progress possible within ten control steps. This order matters when two plans disagree about which object to pick. [§3.3, verification rules](https://arxiv.org/pdf/2611.40769v3#page=6)

| Candidate in Arrange digits | Nearest point to the target pad centre | What the verifier expects |
| --- | --- | --- |
| 0 | 2.0 cm | Closing at the old offset before lifting risks repeating the miss. |
| 1 | 0.6 cm | Move into alignment with the jaws open, then close to 0.2. |
| 2 | 1.0 cm | Re-centre while open and spend this round without closing. |
| 3 and 4 | 4.1 and 4.3 cm | Lift with the jaws open, or close and lift while still off centre. |

Candidate 1 moves the open jaws over the digit before closing, while candidate 0 closes at the old offset and risks repeating the miss. The verifier selects candidate 1 and returns the chosen index, a verdict for each proposal, its reason and a short note on the subgoal and stage. It has no tools of its own and cannot rewrite the chosen action. [Table 9](https://arxiv.org/pdf/2611.40769v3#page=33) · [Verifier output](https://arxiv.org/pdf/2611.40769v3#page=26)

A second decision in Table 9 shows why picking the shortest distance would fail. In **Fill an egg holder**, all five distances are 2.7 cm. Candidates 1, 2 and 3 even request the same 5 cm lift with the opening command held at 0.30. The verifier favours candidate 2 because its measured points and evidence of asymmetric contact best support the judgment that the egg is between the jaws. Candidate 0 would relax the command to 0.55 and risk dropping it. The distinction between commanding a grasp and seeing it hold also matters in [SEEK’s coin lift test](/paper/p/2611.33915/), where the robot uses the result to revise a reusable grasp procedure.

### What counts as recovery

RoboDojo tracks the chosen pose for ten controls with inverse kinematics, limiting each round to 5 cm and 0.35 rad. The next observation reports how far the arm still has to move and whether the jaw command started. Only the executed branch continues with this feedback. The next five branches receive the verifier’s note as well. The next verifier receives a compact record of each executed round and keeps the previous subgoal unless observations contradict it. If the digit stays on the table as the hand rises, the agent has evidence to try again. [Fig. 4](https://arxiv.org/pdf/2611.40769v3#page=6) · [Appendix A](https://arxiv.org/pdf/2611.40769v3#page=17) · [Execution feedback](https://arxiv.org/pdf/2611.40769v3#page=25)

The evaluator checks after every control and can end the trial early if a task constraint is broken. Arrange digits requires a digit that was out of place at takeover to be released face up on its own mat. Table 9 reports the selected grasp, leaving the outcome of that particular episode unspecified. Across 20 Arrange digits episodes, Single, RoboVerify and Astra recovered 30%, 65% and 80%. [Table 3](https://arxiv.org/pdf/2611.40769v3#page=18) · [Fig. 19](https://arxiv.org/pdf/2611.40769v3#page=30)

For a run with a documented ending, take **Pack objects into a box**. At step 975 the three agents inherit the same scene. The full instruction calls for packing every object facing left. To score this recovery, the simulator checks that one object previously outside the box has been released inside. RoboVerify and Astra complete that placement. Single exhausts its 300 controls. The evaluation stops there. Whether π0.5 could resume and finish the rest of the box remains open. [Fig. 11](https://arxiv.org/pdf/2611.40769v3#page=19) · [Fig. 12](https://arxiv.org/pdf/2611.40769v3#page=21)

{% assign packing = page.figures[1] %}{% include paper-figure.html figure=packing lang="en" %}

## Evidence

### How much does selection add to five samples?

Drawing five candidates gives the model more chances to find a good move. A separate experiment measures how close the best available move gets to its target on 30 RoboDojo episodes with one correct next waypoint. A scripted oracle sees the true simulator state. On the same states from the 16-sample run, the closest target among the first one, five or sixteen candidates misses the oracle waypoint by **8.0, 5.5 or 4.7 cm** on average, measured before motion limits apply. In separate closed-loop runs, the oracle executes the closest proposal and each choice changes the next scene. The average error drops from 11.3 cm with one sample to 5.8 cm with sixteen. Only this diagnostic gives the selector ground truth. [Fig. 8](https://arxiv.org/pdf/2611.40769v3#page=11) · [Appendix F](https://arxiv.org/pdf/2611.40769v3#page=30)

The end-to-end test uses **120 episodes from the six original RoboDojo tasks**. The five-sample conditions share the model, starting states, simulator and controller. Picking a valid candidate uniformly at random recovered 20.0% of episodes, close to Single at 17.5%. Without the geometric table and the instruction to use it, the verifier still saw the images and candidates and wrote the subgoal note. That version reached 32.5%. Restoring the table and its instruction raised recovery to 44.2%, a gain of 11.7 percentage points. The full 24.2-point advantage over random selection also includes what the verifier can do with the other evidence. [§6 and Fig. 9](https://arxiv.org/pdf/2611.40769v3#page=11)

{% assign ablation = page.figures[2] %}{% include paper-figure.html figure=ablation lang="en" %}

### Recovery and cost on TakeOver-520

The authors ran released π0.5 checkpoints on 35 tasks. A reviewer checked failure events proposed from the logs. The simulator replays the original actions and verifies the robot and object states before each agent starts. For a recoverable error it stops at the first visible failure. If the next action would push an object beyond reach, it stops at the last normal state instead. This gives each method the same chance to prevent that error. [§4](https://arxiv.org/pdf/2611.40769v3#page=7) · [Appendix A](https://arxiv.org/pdf/2611.40769v3#page=17)

Single uses one DeepSeek-V4.1-Flash proposal, RoboVerify uses five with the same model, and GPT-6 Astra uses one at high reasoning effort. They share the tools, controller and control budget within each simulator. Each result gives recovery success and **USD per episode** at the paper’s API prices. [§5.1](https://arxiv.org/pdf/2611.40769v3#page=8) · [Table 7](https://arxiv.org/pdf/2611.40769v3#page=29)

| Simulation, observations and budget | Single | RoboVerify | Astra |
| --- | --- | --- | --- |
| RoboDojo, Isaac Sim · two ARX X5 arms, one fixed and two wrist RGB-D views · 220 episodes, 300 controls | 25.0% / 0.19 | 50.5% / 1.09 | 55.0% / 11.18 |
| RoboCasa, MuJoCo · mobile Panda, left, right and wrist RGB-D cameras moving with the robot · 180 episodes, 400 controls | 9.4% / 0.25 | 33.3% / 1.69 | 38.3% / 13.76 |
| PolaRiS, Isaac Sim · fixed Panda with Robotiq 2F-85, external and wrist RGB-D views · 120 episodes, 300 controls | 25.8% / 0.14 | 56.7% / 0.87 | 64.2% / 6.45 |

RoboCasa checks the entire atomic task, such as opening a drawer. PolaRiS reconstructs real scenes with Gaussian splatting and runs the robot in simulation. Two of its six tasks score one interrupted placement and four require the complete instruction. Together the three suites give **103, 239 and 267 recoveries**. With RoboVerify the gain over Single was 26.2 percentage points. RoboVerify closed 136 of the 164 extra recoveries separating Single and Astra, about 83% of the gap. Of its 239 successes, 177 overlapped with Astra’s. [Appendix A](https://arxiv.org/pdf/2611.40769v3#page=20) · [Appendix D](https://arxiv.org/pdf/2611.40769v3#page=28)

RoboVerify costs more than Single in every suite. Its price advantage over Astra depends on token rates and reuse of the shared conversation prefix. RoboVerify processed 15 to 25 times as many tokens as Astra, but the prompt cache served 98.2% to 99.0% of its input tokens. RoboDojo cost estimates cover only episodes with complete logs. [Appendix E](https://arxiv.org/pdf/2611.40769v3#page=29)

### Can the robot finish a task from scratch?

Two physical 6-DoF I2RT YAM arms use force-limited parallel grippers. An overhead RGB camera, two wrist RGB cameras, joint states, end-effector poses and gripper openings supply the observations. The prompt asks the model to inspect the wrist image because nearly closed jaws can still hold thin fabric. A server converts poses to joint targets by inverse kinematics at 25 Hz. Each decision spans 20 controls, or 0.8 seconds of motion. The 300-control limit allows 12 seconds of commanded motion, excluding the wait for model responses. [Appendix B](https://arxiv.org/pdf/2611.40769v3#page=20) · [Physical robot prompts](https://arxiv.org/pdf/2611.40769v3#page=27)

All three methods start from the instruction without a preceding π0.5 rollout. All models run at low reasoning effort. The operator alternates methods and scores eight trials per task for each method. For Single, RoboVerify and Astra, respectively, the counts are **2, 5, 6** for placing a roof across two cubes, **1, 7, 8** for folding a shirt and **2, 6, 5** for moving a named object into a basket. That totals **5/24 (20.8%), 18/24 (75.0%) and 19/24 (79.2%)**. RoboVerify gained 54.2 percentage points over Single and finished one success behind Astra.

In half the folding trials the hem starts crumpled or twisted. The robot must find both bottom corners, bring the hem up, let go and move both arms away while the shirt stays folded. [Fig. 7](https://arxiv.org/pdf/2611.40769v3#page=10) · [Table 5](https://arxiv.org/pdf/2611.40769v3#page=24)

{% assign folding = page.figures[3] %}{% include paper-figure.html figure=folding lang="en" %}

## Further Analysis

A grasp verifier can use a single record that pairs the target pad position with measured jaw opening and command timing. In the egg example, distance alone would give every candidate the same score. [Table 9](https://arxiv.org/pdf/2611.40769v3#page=33)

**Limitation (my reading).** Human review places the takeover before an irreversible error, so a detector that reacts one step later could face an object already out of reach. [§4](https://arxiv.org/pdf/2611.40769v3#page=7)

**Proposed check.** Replay those episodes with the same recovery budget at the annotated handover and one control step later, then report how often the object remains reachable and how often recovery succeeds in each group.

### Related Papers

- [When Bayesian-RUA moves a wrist camera after a failed grasp](/paper/p/2612.22791/)
- [When a robot should repair a step, replan or stop](/paper/p/2612.06597/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 실패한 파지를 어떻게 고칠지 아는 모델도 다음 시도에서는 그리퍼를 너무 일찍 닫을 수 있다. 한 번만 잘못 움직여도 물체가 손이 닿지 않는 곳으로 밀려난다.
- **기여.** RoboVerify는 multimodal model 하나로 동작 다섯 개를 제안하고 그중 하나를 골라 실행한다. 추가 학습이나 별도의 판정 모델은 필요 없다.
- **Novelty.** 코드가 다섯 후보가 측정한 3D 점을 모아 각 그리퍼가 어디로 갈지 계산한다. 같은 모델이 새 대화에서 목표 위치와 그리퍼를 닫는 시점, 다음 동작으로 얼마나 진전이 있을지 검토한다.
- **검증.** 시뮬레이션에서 π0.5가 실패한 520건 중 DeepSeek-V4.1-Flash의 복구율은 단일 후보 19.8%에서 RoboVerify 46.0%로 올랐다. GPT-6 Astra는 51.4%였다.
- **한계.** 사람이 각 장면의 개입 시점을 정하는 데 참여했다. 실물 로봇은 세 과제를 처음부터 수행했기 때문에 실제 실행 중 언제 제어권을 넘길지는 검증되지 않았다.

{% assign selection = page.figures[0] %}{% include paper-figure.html figure=selection lang="ko" %}

## 작동 원리

**Arrange digits**에서는 노란색 숫자 **5**를 맨 왼쪽 나무 받침에 놓아 왼쪽부터 5310이 되게 해야 한다. 앞선 시도에서는 숫자를 제대로 집지 못했다. 0번과 1번 후보는 모두 왼쪽 그리퍼를 닫아 숫자를 집자고 한다. 둘의 결정적 차이는 **그리퍼가 닫히기 전에** 손가락이 어디로 움직이느냐다. 저자들이 공개한 RoboDojo의 한 라운드를 따라가면 모델이 이 차이를 어떻게 알아냈는지 볼 수 있다. [부록 H, Table 9](https://arxiv.org/pdf/2611.40769v3#page=33)

### 제어권을 넘겨받을 때 무엇을 알 수 있나

앞서 로봇을 움직인 것은 vision-language-action policy인 π0.5다. 복구를 맡은 agent에는 원래 지시가 주어진다. 그중 어느 작업이 중단됐는지는 직접 추론해야 한다. RoboDojo에서는 60 control step마다 기록한 로봇과 그리퍼 상태를 제공하고, 직전 60 step 구간은 5 step 간격으로 더 촘촘히 보여 준다. 카메라 세 대에서 각각 실패 직전의 두 프레임과 현재 영상을 받는다. 여기에 실측한 end-effector pose와 그리퍼가 벌어진 정도, 로봇의 기하 정보, 남은 제어 횟수가 들어간다. 시뮬레이터가 알고 있는 물체의 실제 pose와 중단된 subgoal의 정답은 agent에 전달되지 않는다. [부록 C, 후보 생성 prompt](https://arxiv.org/pdf/2611.40769v3#page=24)

RoboVerify는 이 대화를 다섯 개로 복사한다. 각 분기는 다른 분기의 결과를 볼 수 없는 상태에서 필요한 도구를 호출한다. 예를 들어 숫자 위의 한 픽셀을 지정하면 보정된 카메라의 depth로 그 위치에서 보이는 표면의 3D 좌표를 얻는다. 두 손가락 사이에 숫자를 넣으려면 표면의 어느 쪽으로 얼마나 접근할지 더 정해야 한다. 도구에 grasp pose 후보를 요청하거나, 직접 접촉점과 접근 방향, 그리퍼가 여닫히는 축을 지정해 그에 맞는 팔의 pose를 계산할 수 있다. 모델은 다섯 분기에서 병렬로 후보를 만들고 도구는 호출을 하나씩 처리한다. [§3.3](https://arxiv.org/pdf/2611.40769v3#page=5) · [Table 6과 모델 설정](https://arxiv.org/pdf/2611.40769v3#page=28)

분기마다 JSON 형식으로 동작 하나를 반환한다. 팔마다 마지막 링크인 link6의 절대 위치를 환경 좌표계에서 m 단위로 쓰고, 자세는 w, x, y, z 순서의 단위 quaternion으로 표현한다. 그리퍼 벌림 명령에서 0은 완전히 닫기, 1은 완전히 열기다. 그리퍼에 이 명령을 내리는 시점은 팔을 움직이기 전이나 움직이는 도중, 또는 목표 pose에 도달한 뒤로 지정할 수 있다. Parser가 응답 형식을 검사하고 오류를 돌려보내 다시 작성하게 한다. 재시도 후 유효한 후보가 하나만 남으면 그 동작을 바로 실행한다. [동작 형식](https://arxiv.org/pdf/2611.40769v3#page=25) · [응답 검사](https://arxiv.org/pdf/2611.40769v3#page=28)

### 숫자 5를 집을 때 1번 후보를 고른 이유

물체와 얼마나 가까운지 알려면 **그리퍼 패드의 중심**이 어디로 갈지 구해야 한다. RoboDojo에서 패드 중심은 link6의 로컬 x축 방향으로 0.1501 m 떨어져 있다. 코드는 이 벡터를 목표 자세에 맞춰 환경 좌표계로 회전한 다음 link6의 목표 위치에 더한다. 이렇게 만든 기하 검증표에 각 팔의 현재·목표 패드 중심, 이동 거리와 수직 변위, 회전, 그리퍼의 명령값과 실제 벌어진 정도, 명령 시점을 기록한다. 다섯 분기에서 도구 호출에 성공해 얻은 3D 점 중 목표 패드 중심과 유클리드 거리가 가장 가까운 세 점도 나열한다. 점마다 붙은 이름과 측정한 분기, 도구를 확인할 수 있다. 가장 가까운 점이 다른 물체 위에 있을 수도 있다. 이 표에는 합격 판정이 없다. [부록 C, 기하 검증표](https://arxiv.org/pdf/2611.40769v3#page=27)

이제 같은 DeepSeek-V4.1-Flash가 새 대화에서 후보를 검토하는 **verifier** 역할을 맡는다. 각 후보의 내부 추론은 가리고 카메라 영상, 후보가 제출한 답, 도구의 측정 결과, 검증표를 보여 준다. Verifier는 먼저 어떤 물체를 어디로 옮기는 중이고 지금 어느 단계인지 적는다. 그다음 목표 위치와 그리퍼 동작 시점, 충돌하거나 물체를 놓칠 위험, 앞으로 10 control step 안에 얼마나 진전이 있을지를 확인한다. 후보마다 집으려는 물체가 다를 때도 이렇게 하면 같은 목표에 비춰 판단할 수 있다. [§3.3, 검증 규칙](https://arxiv.org/pdf/2611.40769v3#page=6)

| Arrange digits 후보 | 목표 패드 중심과 가장 가까운 점 사이 거리 | Verifier가 예상한 결과 |
| --- | --- | --- |
| 0번 | 2.0 cm | 여전히 중심에서 벗어난 채로 닫고 들어 올리면 앞선 실패를 반복할 위험이 있다. |
| 1번 | 0.6 cm | 그리퍼를 열고 중심을 맞춘 뒤 벌림 명령을 0.2로 줄인다. |
| 2번 | 1.0 cm | 열린 채로 중심을 맞추지만 이번 라운드에는 닫지 않는다. |
| 3번과 4번 | 4.1 cm와 4.3 cm | 열린 채로 들어 올리거나, 중심이 어긋난 채로 닫고 들어 올린다. |

1번은 그리퍼를 연 채로 숫자 위에 정렬한 뒤 닫고, 0번은 어긋난 위치에서 그대로 닫아 앞선 실패를 반복할 위험이 있다. Verifier는 1번을 선택한다. 응답에는 해당 후보 번호와 후보별 판정, 선택 이유, 현재 subgoal과 단계가 짧게 담긴다. 이때 verifier가 직접 호출할 수 있는 도구는 없다. 동작은 후보가 제출한 그대로 선택해야 한다. [Table 9](https://arxiv.org/pdf/2611.40769v3#page=33) · [Verifier 출력](https://arxiv.org/pdf/2611.40769v3#page=26)

같은 표의 **Fill an egg holder** 사례에서는 거리만으로 순위를 정할 수 없다. 다섯 후보의 거리가 모두 2.7 cm다. 심지어 1·2·3번은 벌림 명령을 0.30으로 유지하고 5 cm 들어 올리는 동작까지 같다. Verifier는 2번을 골랐다. 이 후보가 측정한 점이 계란 위치와 잘 맞고 양쪽 손가락이 비대칭으로 닿았다는 단서도 있어, 실제로 계란을 잡았다고 판단할 근거가 가장 뚜렷했다. 0번은 벌림 명령을 0.55로 높여 계란을 떨어뜨릴 위험이 있었다. 그리퍼에 무엇을 명령했는지와 실제로 물체를 잡고 있는지를 구분하는 문제는 [SEEK에서 동전을 들어 파지를 확인한 사례](/paper/p/2611.33915/)에도 나온다. SEEK는 시험 삼아 들어 본 결과로 다음 시도에도 쓸 수 있는 파지 절차를 고쳤다.

### 어떤 시점에 복구가 끝나나

RoboDojo는 선택한 pose를 inverse kinematics로 추종한다. 한 라운드에 10 control step을 쓰고 이동은 최대 5 cm, 회전은 최대 0.35 rad로 제한한다. 다음 관측에는 목표까지 남은 거리와 그리퍼 명령을 실제로 시작했는지가 담긴다. 실행한 분기의 대화만 이 관측을 받아 이어진다. 여기서 다시 갈라진 다섯 분기에는 직전 verifier가 남긴 메모도 들어간다. 다음 verifier는 실행한 라운드마다 짧은 기록을 하나씩 받고, 관측과 명백히 어긋날 때까지 이전 subgoal을 유지한다. 손이 올라갔는데 숫자가 탁자에 그대로 있다면 다시 집어야 한다는 근거가 생긴다. [Fig. 4](https://arxiv.org/pdf/2611.40769v3#page=6) · [부록 A](https://arxiv.org/pdf/2611.40769v3#page=17) · [실행 feedback](https://arxiv.org/pdf/2611.40769v3#page=25)

평가기는 매 control step이 끝날 때마다 성공 조건을 확인한다. 과제의 제약을 어기면 그 즉시 실패로 종료할 수 있다. Arrange digits에서는 개입할 때 제자리에 없던 숫자 하나를 해당 받침에 앞면이 위로 오도록 놓고 손을 떼야 한다. Table 9에는 어느 파지를 골랐는지까지만 나오며 그 episode의 최종 결과는 공개되지 않았다. Arrange digits 전체 20건의 복구율은 Single, RoboVerify, Astra 순으로 30%, 65%, 80%였다. [Table 3](https://arxiv.org/pdf/2611.40769v3#page=18) · [Fig. 19](https://arxiv.org/pdf/2611.40769v3#page=30)

최종 판정까지 나온 **Pack objects into a box** 사례에서는 세 agent가 모두 975번째 step의 같은 장면에서 제어권을 넘겨받는다. 원래 지시는 모든 물체의 앞면이 왼쪽을 향하도록 상자에 넣으라는 것이다. 이번 복구에서 시뮬레이터가 확인하는 조건은 개입할 때 상자 밖에 있던 물체 하나를 상자 안에 넣고 손을 뗐는지다. RoboVerify와 Astra는 이 작업을 마쳤고 Single은 허용된 300 step을 다 썼다. 복구가 끝나면 평가도 멈추므로, 이후 원래 policy가 나머지 물체까지 다 넣었는지는 이 결과로 알 수 없다. [Fig. 11](https://arxiv.org/pdf/2611.40769v3#page=19) · [Fig. 12](https://arxiv.org/pdf/2611.40769v3#page=21)

{% assign packing = page.figures[1] %}{% include paper-figure.html figure=packing lang="ko" %}

## 검증 결과

### 다섯 번 제안하는 것과 잘 고르는 것은 각각 얼마나 도움이 되나

후보를 다섯 번 뽑으면 쓸 만한 동작이 그 안에 있을 가능성이 커진다. 저자들은 다음에 갈 지점이 하나로 정해지는 RoboDojo 30건을 골라 그 효과를 따로 측정했다. 시뮬레이터의 실제 상태를 읽는 별도의 프로그램인 oracle이 정답 waypoint를 계산한다. 한 라운드에 후보를 16개씩 생성해 실행하면서 로봇이 거친 상태를 기록했다. 각 상태에서 후보를 앞에서부터 1개, 5개, 16개로 늘려 가며 정답에 가장 가까운 목표를 찾았다. 이동 한도를 적용하기 전 목표와 정답 사이의 평균 거리는 각각 **8.0, 5.5, 4.7 cm**였다. 별도의 closed-loop 실험에서는 oracle이 가장 가까운 후보를 실행하므로 앞서 무엇을 골랐는지에 따라 다음 장면도 달라진다. 이때 평균 오차는 후보 1개에서 11.3 cm, 16개에서 5.8 cm였다. 선택에 정답 정보를 쓰는 것은 이 진단용 실험에 한정된다. [Fig. 8](https://arxiv.org/pdf/2611.40769v3#page=11) · [부록 F](https://arxiv.org/pdf/2611.40769v3#page=30)

동작을 직접 실행해 끝까지 비교한 ablation에는 **RoboDojo의 원래 6개 과제에서 나온 120건**을 썼다. 다섯 후보를 뽑는 세 조건은 모델과 시작 상태, 시뮬레이터, 제어기가 같다. 유효한 후보 중 하나를 균등한 확률로 고르면 복구율이 20.0%로, 하나만 생성하는 Single의 17.5%와 가깝다. 기하 검증표와 이를 참조하라는 지시를 빼도 verifier는 영상과 각 후보를 보고 subgoal 메모를 남겼다. 이때 복구율은 32.5%였다. 검증표와 사용 지시를 다시 넣자 복구율은 44.2%로 11.7%p 올랐다. 무작위 선택에 비해 높아진 24.2%p에는 verifier가 다른 근거를 보고 판단한 효과도 포함된다. [§6과 Fig. 9](https://arxiv.org/pdf/2611.40769v3#page=11)

{% assign ablation = page.figures[2] %}{% include paper-figure.html figure=ablation lang="ko" %}

### TakeOver-520 전체의 복구율과 비용

저자들은 35개 과제에서 공개된 π0.5 checkpoint를 실행했다. 기록에 남은 물체와 그리퍼 상태로 실패 후보를 찾고 사람이 검토했다. 시뮬레이터가 원래 동작을 재생해 물체와 로봇 상태가 같은지 확인한 뒤 각 agent를 투입한다. 복구 가능한 오류라면 실패가 처음 보인 순간에 멈춘다. 다음 동작이 물체를 손이 닿지 않는 곳까지 밀어 버리는 경우에는 그 직전의 정상 상태에서 멈춘다. 이때 세 방법 모두 그 오류를 예방할 기회를 받는다. [§4](https://arxiv.org/pdf/2611.40769v3#page=7) · [부록 A](https://arxiv.org/pdf/2611.40769v3#page=17)

Single은 DeepSeek-V4.1-Flash로 한 번에 동작 하나를 생성한다. RoboVerify는 같은 모델로 다섯 개를 생성한다. GPT-6 Astra는 reasoning effort를 high로 두고 하나를 생성한다. 같은 시뮬레이터에서는 세 방법의 도구, 제어기, 허용된 제어 횟수가 같다. 각 칸은 **복구율과 episode당 API 비용(미국 달러)**을 논문 당시 단가 기준으로 표시했다. [§5.1](https://arxiv.org/pdf/2611.40769v3#page=8) · [Table 7](https://arxiv.org/pdf/2611.40769v3#page=29)

| 시뮬레이션과 관측, 허용된 제어 횟수 | Single | RoboVerify | Astra |
| --- | --- | --- | --- |
| RoboDojo, Isaac Sim · ARX X5 양팔, 고정 1대와 양 손목의 RGB-D · 220건, 300 step | 25.0% / 0.19 | 50.5% / 1.09 | 55.0% / 11.18 |
| RoboCasa, MuJoCo · 이동식 Panda, 로봇과 함께 움직이는 좌우 카메라와 손목 카메라의 RGB-D · 180건, 400 step | 9.4% / 0.25 | 33.3% / 1.69 | 38.3% / 13.76 |
| PolaRiS, Isaac Sim · 고정식 Panda와 Robotiq 2F-85, 외부와 손목의 RGB-D · 120건, 300 step | 25.8% / 0.14 | 56.7% / 0.87 | 64.2% / 6.45 |

RoboCasa는 서랍 열기 같은 단일 과제 전체를 완료했는지 확인한다. PolaRiS는 실제 장면을 Gaussian splatting으로 재구성하고 시뮬레이션에서 로봇을 움직인다. 6개 과제 중 2개는 중단된 물체 놓기 한 건을, 4개는 전체 지시를 완료해야 한다. 세 환경을 합한 복구 건수는 순서대로 **103건, 239건, 267건**이다. RoboVerify는 Single보다 복구율이 26.2%p 높았다. Single과 Astra의 격차 164건 가운데 136건, 약 83%를 줄인 셈이다. RoboVerify가 성공한 239건 중 Astra도 성공한 것은 177건이다. [부록 A](https://arxiv.org/pdf/2611.40769v3#page=20) · [부록 D](https://arxiv.org/pdf/2611.40769v3#page=28)

세 환경 모두 RoboVerify의 비용이 Single보다 높다. Astra와 비교하면 토큰 단가가 낮고 여러 분기가 공유하는 대화의 앞부분을 재사용할 수 있어 비용이 적게 든다. RoboVerify가 처리한 토큰 수는 Astra의 15–25배였지만 입력 토큰의 98.2–99.0%를 prompt cache에서 읽었다. RoboDojo 비용을 계산할 때는 모든 라운드의 로그가 남은 episode만 사용했다. [부록 E](https://arxiv.org/pdf/2611.40769v3#page=29)

### 실물 로봇이 처음부터 과제를 맡으면 어떻게 되나

실물은 6자유도 I2RT YAM 두 대에 각각 힘을 제한하는 평행 그리퍼를 달았다. 입력은 위쪽에 고정한 RGB 카메라 하나와 양쪽 손목 RGB 카메라 두 개의 영상, 관절 상태, end-effector pose, 실제로 그리퍼가 벌어진 정도다. 얇은 천을 제대로 잡아도 그리퍼가 거의 닫힐 수 있어서 prompt는 손목 영상을 확인하라고 지시한다. 서버가 inverse kinematics로 목표 pose를 관절 목표값으로 바꿔 25 Hz로 제어한다. 한 번 결정하면 20 step, 즉 0.8초 동안 움직인다. 총 300 step을 시간으로 환산한 12초는 명령에 따라 움직이는 시간이다. 모델 응답을 기다리는 시간은 이 한도에 포함되지 않는다. [부록 B](https://arxiv.org/pdf/2611.40769v3#page=20) · [실물용 prompt](https://arxiv.org/pdf/2611.40769v3#page=27)

실물 실험에서는 π0.5를 먼저 실행하는 단계가 없다. 세 방법 모두 원래 지시를 받아 처음부터 과제를 수행한다. 모든 모델의 reasoning effort는 low로 맞췄고, 실험자가 세 방법을 번갈아 실행하며 과제마다 각 8회를 채점했다. Single, RoboVerify, Astra 순으로 두 정육면체 위에 지붕을 올리는 과제는 **2·5·6회**, 티셔츠 접기는 **1·7·8회**, 지시한 물건을 바구니에 담기는 **2·6·5회** 성공했다. 전체 성공률은 **5/24(20.8%), 18/24(75.0%), 19/24(79.2%)**다. RoboVerify는 Single보다 54.2%p 높았고 Astra와는 성공 한 건 차이였다.

티셔츠 접기는 시도의 절반에서 밑단이 구겨지거나 꼬여 있다. 아래쪽 두 모서리를 찾아 밑단을 위로 접고 손을 놓은 뒤, 양팔을 뒤로 빼도 접힌 상태가 유지돼야 한다. [Fig. 7](https://arxiv.org/pdf/2611.40769v3#page=10) · [Table 5](https://arxiv.org/pdf/2611.40769v3#page=24)

{% assign folding = page.figures[3] %}{% include paper-figure.html figure=folding lang="ko" %}

## 추가 분석

파지를 검증할 때 가져갈 만한 설계는 패드의 목표 위치와 그리퍼가 실제로 벌어진 정도, 명령을 적용할 시점을 함께 기록하는 것이다. 계란을 드는 사례에서는 거리만 점수로 쓰면 다섯 후보가 모두 동점이다. [Table 9](https://arxiv.org/pdf/2611.40769v3#page=33)

**한계(필자의 판단).** 사람이 검토해 되돌리기 어려운 오류가 생기기 직전에 제어권을 넘겼으므로, 실제 감지기가 한 step 늦게 반응하면 물체가 이미 손이 닿지 않는 곳에 있을 수 있다. [§4](https://arxiv.org/pdf/2611.40769v3#page=7)

**확인 제안.** 해당 episode를 지정한 개입 시점과 한 control step 뒤에서 같은 제어 횟수로 각각 재생해, 물체가 여전히 손이 닿는 곳에 있는 비율과 실제 복구율을 나란히 비교해 보자.

### 관련 논문

- [Bayesian-RUA가 파지에 실패한 뒤 손목 카메라를 움직이는 기준](/paper/p/2612.22791/)
- [실패한 동작을 고칠지, 다시 계획할지, 멈출지 결정하는 기준](/paper/p/2612.06597/)
