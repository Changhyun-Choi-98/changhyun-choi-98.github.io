---
layout: paper-brief
title: "ENPIRE: Agentic Robot Policy Self-Improvement in the Real World"
description: "ENPIRE automates robot training with fixed resets and scoring. Eight coding agents and robots reached near-perfect pin insertion in about 40 minutes versus over 90 for one pair."
nav_exclude: true
section: paper
paper_id: "arxiv:2606.19980"
permalink: /paper/briefs/enpire/
comment_id: paper-enpire
date: 2026-06-22
last_modified_at: 2026-12-18
published_on: 2026-06-18
language: en
comments: true
authors:
  - Wenli Xiao¹²*
  - Jia Xie²*
  - Tonghe Zhang²*
  - Haotian Lin²*
  - Letian “Max” Fu³
  - Haoru Xue³
  - Jalen Lu²
  - Yi Yang²
  - Cunxi Dai²
  - Zi Wang¹
  - Jimmy Wu¹
  - Guanzhi Wang¹
  - S. Shankar Sastry³
  - Ken Goldberg³
  - Linxi “Jim” Fan¹†
  - Yuke Zhu¹†
  - Guanya Shi²†
affiliations: ["¹NVIDIA", "²Carnegie Mellon University", "³University of California, Berkeley", "* Equal contribution", "† Equal advising"]
venue: "Conference on Robot Learning (CoRL 2026)"
paper_version: v2
paper_url: https://arxiv.org/abs/2606.19980v2
aliases: [ENPIRE, physical autoresearch, AutoEnvBench]
resource_links:
  - label: "PDF (v2, 20 Sep 2026)"
    url: https://arxiv.org/pdf/2606.19980v2
  - label: Project and videos
    url: https://research.nvidia.com/labs/gear/enpire/
  - label: Code
    url: https://github.com/NVlabs/ENPIRE
  - label: "Figures by Xiao et al. (CC BY 4.0)"
    url: https://creativecommons.org/licenses/by/4.0/
summary: "ENPIRE fixes how a robot resets a task and judges success, then lets coding agents change how its policy is trained. On real pin insertion, eight stations reached near-perfect rollout success in about 40 minutes versus more than 90 minutes on one station, at a higher token cost."
summary_ko: "ENPIRE는 로봇이 환경을 reset하고 성공을 판정하는 규칙을 고정한 뒤, coding agent가 policy 학습법을 바꾸고 실물에서 시험하게 한다. 실물 pin insertion에서 거의 모든 rollout이 성공하는 수준에 도달하기까지 한 station은 90분 넘게, 여덟 station은 약 40분이 걸렸고 token 소모는 늘었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.system, artifact.toolkit, artifact.training-recipe, artifact.evaluation-protocol, agent.code-generation, agent.tool-use, goal.success-improvement, release.open-code, release.training-code, release.evaluation-code, release.demo-video]
featured_tags: [topic.agentic-robotics, artifact.training-recipe, protocol.automated-scoring, metric.real-robot-success-rate]
conditions:
  - label: "Physical stations · YAM arms, parallel grippers and camera placement"
    source: "Appendix B.2–B.4, Table 1 and Fig. 11"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured]
  - label: "Pin insertion · automatic reset and three-part outcome verifier"
    source: "§2.1, Appendix A.1–A.2 and Fig. 9"
    tags: [evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, task.insertion, object.tight-tolerance, role.verifier, protocol.automated-scoring, protocol.closed-loop-rollout, metric.success-rate, annotation.success-label]
    sensors:
      - [modality.rgb, use.verifier-input]
      - [modality.proprioception, use.verifier-input]
      - [modality.force-torque, granularity.end-effector, origin.estimated, use.verifier-input]
  - label: "Pin insertion · behavior cloning and reinforcement learning from physical rollouts"
    source: "§3.2, Appendix B.5–B.6 and Fig. 12"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, task.insertion, object.tight-tolerance, system.end-to-end-policy, learning.behavior-cloning, learning.online-rl, learning.offline-rl, datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.teleoperation, dataunit.episode, annotation.action-label, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, use.policy-input]
      - [modality.proprioception, use.policy-input]
  - label: "Pin insertion · one, four and eight agent–robot pairs"
    source: "§3.2–3.3, §3.6, Figs. 3 and 7"
    tags: [evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, task.insertion, agent.failure-recovery, protocol.closed-loop-rollout, protocol.automated-scoring, robust.recovery-trial, metric.success-rate, metric.training-time]
  - label: "Physical Push-T · heuristic controllers and fleet scaling"
    source: "§3.1 and §3.3, Fig. 3"
    tags: [evalenv.real-robot, armcount.bimanual, scenario.tabletop, system.code-as-policy, action.policy-code, protocol.closed-loop-rollout, metric.task-score, metric.training-time]
  - label: "Simplified physical Push-T · native vision, callable vision and text/code access for the coding agent"
    source: "Appendix C.1–C.3, Fig. 14"
    tags: [methodrole.ablation, evalenv.real-robot, system.code-as-policy, probe.controlled-ablation, protocol.closed-loop-rollout, metric.training-time]
  - label: "Gym-PushT · heuristic controllers from three coding agents"
    source: "§3.1, Fig. 5"
    tags: [evalenv.simulation, system.code-as-policy, action.policy-code, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "Zip-tie fastening · two-view reward on labeled snapshots"
    source: "§2.1, Appendix A.2 and Fig. 4"
    tags: [protocol.offline-evaluation, protocol.automated-scoring, role.verifier, annotation.success-label, annotation.segmentation-mask, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, use.verifier-input, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.verifier-input, stage.offline-assessment]
  - label: "GPU insertion · pin-insertion research notes supplied to a fresh session"
    source: "§3.4, Appendix A.1 and B.1–B.4"
    tags: [evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, task.insertion, task.assembly, transfer.cross-task-transfer, agent.episodic-memory]
  - label: "RoboCasa365 · tool-using scripts refined on the simulator"
    source: "§3.5, Fig. 6, Appendix D.1–D.2 and Table 2"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, system.code-as-policy, agent.tool-use, action.policy-code, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
  - label: "RoboCasa365 · end-to-end GR00T N1.5 baseline"
    source: "Fig. 6 and Appendix D.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, family.vla, modelname.gr00t-n1-5, system.end-to-end-policy, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboCasa365 · zero-shot CaP-X tool-use baseline"
    source: "Fig. 6 and Appendix D.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, system.code-as-policy, agent.tool-use, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical tool use · transfer of a planned hover before grasping scissors for zip-tie cutting"
    source: "§3.5, Fig. 2 and Appendix D.2"
    tags: [evalenv.real-robot, task.tool-use, task.grasping, eef.tool, transfer.sim-to-real, protocol.qualitative-demo]
figures:
  - image: /paper/p/2606.19980/images/enpire-overview.png
    alt:
      en: "ENPIRE overview with environment construction on the left, policy experiments on the right, and a pin-insertion learning curve below"
      ko: "왼쪽에는 environment 구성, 오른쪽에는 policy 실험, 아래에는 pin insertion 학습 곡선을 배치한 ENPIRE 개요"
    caption:
      en: "Follow the two paths out of the coding agent. Human feedback shapes the reset and reward on the left. On the right, physical rollouts return logs that guide the next change to the training recipe."
      ko: "가운데 coding agent에서 나가는 두 경로를 따라가면 된다. 왼쪽에서는 사람이 reset과 reward를 검토하고, 오른쪽에서는 실물 rollout의 log가 다음 training recipe 수정을 이끈다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2606.19980v2#page=2"
  - image: /paper/p/2606.19980/images/enpire-pin-verifier.png
    alt:
      en: "Pin insertion verifier with image alignment, gripper height and contact load, alongside the routine that restores the pin"
      ko: "영상 정렬·gripper 높이·접촉 하중으로 pin insertion을 판정하는 verifier와 핀을 복원하는 reset 절차"
    caption:
      en: "Read horizontally across the four outcomes on the left. A pin can miss the hole, stop too high, press too hard, or seat correctly. The right-hand sequence returns the pin to a repeatable starting pose."
      ko: "왼쪽의 네 결과를 가로로 읽으면 핀이 구멍을 벗어난 경우, 높이 걸린 경우, 과도한 힘이 걸린 경우, 제대로 안착한 경우가 구분된다. 오른쪽은 핀을 다시 시작 자세에 놓는 순서다."
    locator: "Fig. 9"
    source: "https://arxiv.org/pdf/2606.19980v2#page=17"
  - image: /paper/p/2606.19980/images/enpire-pin-idea-tree.png
    alt:
      en: "Pin-insertion training branches aligned in time with the team-average best success rate"
      ko: "Pin insertion에서 시험한 training branch와 같은 시간축에 놓인 팀 평균 최고 success rate"
    caption:
      en: "Follow each circled idea down to the curve. Filled nodes raised the team-average best score and hollow nodes yielded no gain. The largest labeled step belongs to behavior-cloning regularization."
      ko: "원으로 강조한 아이디어에서 아래 곡선으로 내려가면 해당 변경의 시점을 읽을 수 있다. 속이 찬 점은 팀 평균 최고 기록의 상승, 빈 점은 정체를 뜻하며 가장 큰 표시값은 behavior cloning regularization이다."
    locator: "Fig. 12"
    source: "https://arxiv.org/pdf/2606.19980v2#page=25"
  - image: /paper/p/2606.19980/images/enpire-agent-and-fleet-comparisons.png
    alt:
      en: "Agent comparisons and one-, four- and eight-station fleet curves for real Push-T and pin insertion"
      ko: "실물 Push-T와 pin insertion에서 coding agent 간 비교와 1·4·8개 station의 fleet scaling 곡선"
    caption:
      en: "The upper row measures normalized Push-T score and the lower row pin-insertion success rate. Compare agent identities on the left and team sizes in the center. Both horizontal axes measure research time in hours."
      ko: "윗줄의 세로축은 Push-T normalized score, 아랫줄은 pin insertion success rate다. 왼쪽은 agent 종류를, 가운데는 팀 규모를 바꾼 비교이며 가로축은 연구에 쓴 시간(h)이다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2606.19980v2#page=4"
  - image: /paper/p/2606.19980/images/enpire-fleet-utilization.png
    alt:
      en: "Pin-insertion fleet plots for robot and GPU use, token throughput, and total tokens and time to success"
      ko: "Pin insertion fleet의 robot·GPU 이용률, 분당 token, 목표 달성까지의 총 token과 시간을 비교한 세 그래프"
    caption:
      en: "Read panel (c) against both axes. Bars count millions of tokens to reach the objective on the left axis. The line shows elapsed hours on the right. Panel (b) counts tokens per minute."
      ko: "패널 (c)의 막대는 왼쪽 축에서 목표 달성까지 쓴 총 token(백만 단위), 선은 오른쪽 축에서 경과 시간(h)이다. 패널 (b)는 분당 token을 센다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2606.19980v2#page=8"
---

## At a Glance

- **Problem.** Trying a new insertion policy on a real robot usually leaves someone to extract the pin, restore the scene and decide whether the last attempt actually succeeded.
- **Contribution.** ENPIRE gives coding agents a repeatable physical experiment. A station can reset a task, run a candidate policy and return a score with the observations behind it. [§2.1–2.2](https://arxiv.org/html/2606.19980v2#S2)
- **Novelty.** People help establish the reset, verifier and safety limits once. Agents can then change training code, compare the resulting rollouts and share promising revisions across stations while the scoring rule stays fixed. [Fig. 2](https://arxiv.org/pdf/2606.19980v2#page=2)
- **Evidence.** On physical pin insertion, increasing the fleet from one to eight agent–robot pairs cut the time to near-perfect rollout success from more than 90 minutes to about 40. On physical Push-T, time to a normalized score of 1.0 fell from about five hours to two. [§3.3](https://arxiv.org/html/2606.19980v2#S3.SS3)
- **Limitation.** A physical rollout can use up to eight retries informed by earlier failures. Its success rate includes recovery, and a larger fleet consumes more tokens to reach the goal. [§3](https://arxiv.org/html/2606.19980v2#S3) · [Fig. 7](https://arxiv.org/pdf/2606.19980v2#page=8)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What the station must do before a policy can improve

Imagine comparing two policies that lower a pin into the same box. If a person starts one run with the pin already over the hole and starts the other with the pin on the table, the difference in scores could come entirely from the starting state. A camera looking down adds another ambiguity. The pin tip can cover the hole in the image while resting on its rim. ENPIRE addresses both problems when it constructs the task environment. A **reset** brings the equipment to the start of the operation being studied. A **verifier** reads the resulting physical state and decides whether that operation succeeded. Together they specify what one trial measures. [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1) · [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17)

The authors divide the work between two stages. During environment construction (EN), a person supplies examples of successes and failures and assesses the proposed rules. The coding agent uses recordings and perception and motion tools to implement the reset and binary reward. In zip-tie fastening, for example, a strap can appear to cross the head in a single projection. The agent crops and segments the head and strap, then checks passage from the overhead and right-hand views. Labeled snapshots are reserved for evaluation, and the authors report verification latency below 150 ms. This is a measurement of the fastening detector. The physical demonstration of *cutting* a zip tie is a separate task. [Fig. 4](https://arxiv.org/pdf/2606.19980v2#page=5) · [Appendix A.2](https://arxiv.org/html/2606.19980v2#A1.SS2)

### One pin, from the table to the next training batch

The target is one of the 4 mm diameter holes in the pin box described in §3. At the start of the insertion episode, the reset routine checks where the pin was left. For a loose pin it locates the object, approaches, grasps it and uses a handover to establish the insertion grasp. A pin still seated from the previous success must first be extracted. The routine brings the held pin above the target hole. The learned part of this experiment therefore begins at the precision-critical insertion phase. The station has two fixed 6-DoF YAM arms, each with a one-axis parallel gripper, an overhead RealSense D405 and one D405 on each wrist. The GPU-insertion setup adds a side D435i. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [Appendix B.2–B.4](https://arxiv.org/html/2606.19980v2#A2.SS2)

During a rollout (R), the policy reads images and robot state and issues an action target at 30 Hz. The joint controllers track targets at 100 Hz, with gravity compensation on the arms and a torque limit on each gripper. As the pin descends, the verifier first checks image alignment. It also checks end-effector height from proprioception and contact load estimated from joint angles and torques. All three conditions must hold for a reward of one. A pin centered over the hole can still score zero if the gripper is too high or the estimated load indicates a jam. A violation of the station's hard motion limits ends the trial and triggers a reset. The score thus has a physical interpretation that the agent can inspect in the video and state trace. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1) · [Appendix B.3](https://arxiv.org/html/2606.19980v2#A2.SS3)

{% assign verifier_figure = page.figures[1] %}
{% include paper-figure.html figure=verifier_figure lang="en" %}

Policy Improvement (PI) connects that outcome to the next candidate. The station saves each completed episode with synchronized camera streams, per-step observations and a label identifying who supplied each action. A background process puts policy-generated transitions into online replay and manual or teleoperated transitions into a separate demonstration buffer. The GPU learner mixes the two sources in training batches and updates the actor and critic. A separate actor process answers the robot controller's requests for actions during the next evaluation. Behavior cloning (BC) supplies supervision from demonstrated actions. An agent can change how strongly those actions constrain an RL update or how many demonstrations enter a batch. The scoring rule and reset stay fixed while it tests the revised recipe. [§3.2](https://arxiv.org/html/2606.19980v2#S3.SS2) · [Appendix B.5](https://arxiv.org/html/2606.19980v2#A2.SS5)

### What one station can pass to another

In the Evolution module (E), each station starts from the same training code and runs its own agent, robot and workstation. One agent can try a larger BC weight while another changes the batch size. They exchange code, configurations and results through Git, so a station can adopt a promising revision without waiting for every other experiment to finish. In one pin-insertion search, adding BC regularization coincided with a **10.8 percentage-point** increase in the team-average best success rate. Later, batch-size tuning contributed 0.9 points and controller compensation 1.3 points along the observed trajectory. These are milestones in one branching search. Estimating the effect of the BC change by itself would require paired runs from the same starting policy and data. [Appendix B.6](https://arxiv.org/html/2606.19980v2#A2.SS6) · [Fig. 12](https://arxiv.org/pdf/2606.19980v2#page=25)

{% assign idea_tree_figure = page.figures[2] %}
{% include paper-figure.html figure=idea_tree_figure lang="en" %}

The authors also test what carries across tasks. After the pin experiments, the agents write a short account of how their training recipes evolved. A fresh GPU-insertion session receives that account with its new task instructions. The authors clear the previous session's trajectories, checkpoints and transient logs before the new search. The transferable object here is a piece of experimental knowledge an agent can read. The GPU policy still has to acquire evidence on its own physical task. [§3.4](https://arxiv.org/html/2606.19980v2#S3.SS4) · [Appendix B.1](https://arxiv.org/html/2606.19980v2#A2.SS1)

## Operating Conditions

### Which event counts as success?

The abstract highlights 99% success. For physical pin insertion, the authors specify a target of **50 consecutive successful rollouts**. Within a rollout the policy has a budget of eight retries and can respond to an observed failure. Success or an exhausted retry budget ends the rollout, and reset prepares the next one. A successful window can therefore include attempts that initially missed the hole. The fleet comparison keeps the task interface, reward and reset the same at every station and changes the number of agent–robot pairs. Its roughly 40-minute result measures research time to a near-perfect rollout success rate. The authors do not report how many pins seated on the first attempt in that window. [Abstract](https://arxiv.org/abs/2606.19980v2) · [§3](https://arxiv.org/html/2606.19980v2#S3) · [§3.2–3.3](https://arxiv.org/html/2606.19980v2#S3.SS2)

| Environment and task | Comparison and scoring | Reported outcome |
| --- | --- | --- |
| Simulation · Gym-PushT | Codex (GPT-5.5 xhigh), Claude Code (Opus 4.7 High) and Kimi Code (Kimi K2.6 thinking) build heuristic controllers. Fig. 5 times progress to 95% success and gives no episode denominator. | Codex and Claude Code took about 2 h, Kimi Code about 4 h. [Fig. 5](https://arxiv.org/pdf/2606.19980v2#page=7) |
| Real YAM · Push-T | The same three agents try physical pushing. A separate comparison varies the number of stations and measures time to a normalized score of 1.0. | Two of three agents fell short in the individual-agent comparison. The fleet reached 1.0 in about 5 h with one station and 2 h with eight. [Fig. 3](https://arxiv.org/pdf/2606.19980v2#page=4) · [§3.1–3.3](https://arxiv.org/html/2606.19980v2#S3.SS1) |
| Real YAM · pin insertion | One, four or eight stations search training recipes using the same verifier and reset. The score is success per rollout with recovery. | Time to near-perfect success went from over 90 min at one station to about 40 min at eight. [§3.3](https://arxiv.org/html/2606.19980v2#S3.SS3) |
| Simulation · RoboCasa365 | Generated tool-using scripts, end-to-end GR00T N1.5 and zero-shot CaP-X. Each task comparison uses the same saved list for its 40-episode evaluation. | Fig. 6 shows approximately 77%, 53% and 27% aggregate success respectively, about 24 percentage points over GR00T. These are readings from the plotted bars. [Fig. 6](https://arxiv.org/pdf/2606.19980v2#page=8) · [Appendix D.2](https://arxiv.org/html/2606.19980v2#A4.SS2) |

{% assign fleet_figure = page.figures[3] %}
{% include paper-figure.html figure=fleet_figure lang="en" %}

The authors isolate the coding agent’s access to images on a simplified physical Push-T task. The agent must develop a controller that turns the block about 180° and finishes in an enlarged target region within 10° of the goal orientation. Codex reached the criterion fastest when it could inspect images directly. With direct vision removed, access to logs and the ability to write image-processing code reached the criterion sooner than having to consult a separate vision tool. The authors suggest that repeated tool calls took time. The intervention changes how the researcher inspects a failed push, while the controller still has access to the scene. [Appendix C.1–C.3](https://arxiv.org/html/2606.19980v2#A3.SS1) · [Fig. 14](https://arxiv.org/pdf/2606.19980v2#page=26)

RoboCasa365 makes it possible to rerun the *same* scene. The authors save seed, kitchen layout and visual style together, then give each method the same initial state, camera setup and language instruction. The script executes once and the simulator evaluates its native success predicate at the end. The evaluation interface withholds oracle target poses and prevents the script from restarting the scene for another try. One strategy the search found was to detect the target and plan a hover above it before grasping. The authors show the same approach sequence on the physical scissors task. That demonstration illustrates transfer of a strategy, while the percentages in the table come from simulated kitchens. [§3.5](https://arxiv.org/html/2606.19980v2#S3.SS5) · [Appendix D.1–D.2](https://arxiv.org/html/2606.19980v2#A4.SS1)

### The cost of parallel experiments

Figure 7 measures how the pin-insertion team spends its time. Mean robot utilization is the fraction of research time during which a station actually runs an experiment. From one to eight stations, the plotted mean drops from about 50% to 30%, while GPU utilization rises from about 30% to 50%. Reading peer branches, writing code and waiting for model responses all leave the arm idle. At eight stations the team's token consumption per minute lies well above the linear projection. Panel (c) gives a separate accounting of the research objective, roughly 2.5 million versus 17 million total tokens and about 4.5 versus 2 hours. Figure 3 and §3.3 supply the earlier 40-minute comparison for reaching a near-perfect score. The paper gives no direct correspondence between that crossing and the endpoint in panel (c). [Fig. 7](https://arxiv.org/pdf/2606.19980v2#page=8) · [§3.6 and §4](https://arxiv.org/html/2606.19980v2#S3.SS6)

{% assign utilization_figure = page.figures[4] %}
{% include paper-figure.html figure=utilization_figure lang="en" %}

## Further Analysis

A tactile-policy experiment can reuse ENPIRE's fixed reset and independent scoring interface. Keeping those functions identical across candidates lets a researcher change what the policy senses while retaining a common definition of a seated pin. [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1)

**Limitation (author of this note).** The published verifier combines image alignment, height and an estimated end-effector load, leaving open whether a finger-level contact signal would help the policy recognize a jam on its first approach. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17)

**Proposed check.** Pair initial pin poses across policies trained with and without the finger signal, hold demonstrations and retry budgets fixed, and use an independent seating-depth reference to score first-attempt success and recovery after an initial miss separately.

### Related Papers

- [How Code as Policies turns instructions into executable Python](/paper/p/2209.07753/)
- [How Code as DAgger simulates mistakes to collect recovery data](/paper/p/2612.10332/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 실물 로봇에서 새 insertion policy를 한 번 시험하면 누군가가 핀을 뽑고, 장면을 복원하고, 방금 핀이 구멍 바닥까지 들어갔는지 판정해야 한다.
- **기여.** ENPIRE는 coding agent가 같은 실물 실험을 반복할 수 있게 한다. 각 station이 환경을 reset하고 후보 policy를 실행한 뒤, 점수와 판정에 쓰인 관측을 함께 돌려준다. [§2.1–2.2](https://arxiv.org/html/2606.19980v2#S2)
- **Novelty.** 사람은 초기에 reset·verifier·안전 한계를 검토한다. 그 뒤에는 성공 판정 기준을 고정한 채 agent들이 training code를 바꾸고, 실물 rollout을 비교하고, 유망한 변경을 다른 station과 공유한다. [Fig. 2](https://arxiv.org/pdf/2606.19980v2#page=2)
- **검증.** 실물 pin insertion에서 거의 모든 rollout이 성공하는 수준까지 걸린 시간은 agent–robot pair 한 쌍에서 90분 초과, 여덟 쌍에서 약 40분이었다. 실물 Push-T에서 normalized score 1.0까지 걸린 시간은 약 5시간에서 2시간으로 줄었다. [§3.3](https://arxiv.org/html/2606.19980v2#S3.SS3)
- **한계.** 실물 rollout 하나에는 직전 실패를 보고 대응하는 재시도가 최대 8회 허용된다. 보고된 success rate에는 실패 후 복구가 포함되며, fleet을 키우면 목표까지 쓰는 총 token도 늘어난다. [§3](https://arxiv.org/html/2606.19980v2#S3) · [Fig. 7](https://arxiv.org/pdf/2606.19980v2#page=8)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### Policy를 개선하기 전에 station이 해야 하는 일

같은 핀 상자에서 두 policy를 비교한다고 하자. 사람이 첫 번째 policy를 시험할 때는 핀을 이미 구멍 위에 들려 주고 두 번째에는 탁자 위에 내려놓는다면, success rate 차이에는 파지와 정렬을 어디서 시작했는지가 섞인다. 위에서 내려다본 영상으로 성공을 판정할 때도 문제가 있다. 핀 끝이 구멍을 정확히 가리고 있어도 실제로는 가장자리에 걸쳐 있을 수 있다. ENPIRE는 환경을 만들 때 두 문제를 함께 다룬다. **Reset**은 반복해서 배우려는 동작의 시작 상태로 장비와 물체를 되돌리는 절차다. **Verifier**는 동작 후 관측을 읽어 성공을 판정하는 함수다. 둘을 정해야 한 번의 실험이 어떤 동작을 어디까지 측정하는지 알 수 있다. [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1) · [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17)

첫 단계인 Environment(EN)에서 사람은 몇 분 분량의 성공·실패 사례를 제공하고 판정 조건을 검토한다. Coding agent는 영상과 robot state 기록을 살펴본 뒤 perception·motion 도구를 조합해 reset과 binary reward를 구현한다. 예를 들어 케이블 타이를 체결할 때는 한 시점에서 띠와 머리가 겹치기만 해도 띠가 구멍을 통과한 것처럼 보인다. Agent는 두 부위를 crop하고 segmentation한 뒤, 위쪽과 오른쪽에서 본 영상 양쪽에서 띠가 머리를 통과했는지 검사했다. 판정에 쓸 labeled snapshot은 따로 두었고, 저자들이 보고한 verifier의 inference latency는 150 ms 미만이다. 이 시간은 **체결 판정**에 걸린 시간이다. 뒤에서 가위로 타이를 **자르는** 실물 시연은 별도의 task다. [Fig. 4](https://arxiv.org/pdf/2606.19980v2#page=5) · [부록 A.2](https://arxiv.org/html/2606.19980v2#A1.SS2)

### 핀 한 개가 탁자에서 다음 training batch까지 가는 과정

§3에서 설명하는 목표물은 핀 상자에 난 지름 4 mm의 구멍이다. Pin insertion episode가 시작되면 reset routine은 직전 시행에서 핀이 어디에 남았는지 확인한다. 탁자 위에 있으면 영상에서 핀을 찾고 접근해 집은 뒤 반대쪽 gripper로 넘겨 삽입할 자세를 잡는다. 직전 시행에서 이미 안착했다면 먼저 뽑는다. 그런 다음 핀을 잡은 채 목표 구멍 위에 띄운다. 이 설정에서 policy가 학습하는 구간은 핀 끝을 구멍에 맞춰 넣는 정밀 동작부터다. Station에는 고정식 6-DoF YAM arm 두 대가 있고, 각 arm 끝에는 1축 parallel gripper가 달려 있다. 위에서 작업대를 보는 RealSense D405 한 대와 양쪽 손목에 달린 D405 한 대씩이 기본 구성이다. GPU insertion에서는 slot을 옆에서 볼 수 있도록 D435i 한 대를 추가한다. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [부록 B.2–B.4](https://arxiv.org/html/2606.19980v2#A2.SS2)

Rollout(R) 동안 policy는 영상과 robot state를 다시 읽어 30 Hz로 다음 action target을 낸다. Low-level joint controller는 100 Hz로 target을 추종하며, arm에는 중력 보상을 적용하고 gripper에는 토크 상한을 둔다. 핀이 내려가면 verifier가 먼저 영상에서 핀 끝과 구멍이 정렬되었는지 본다. 여기에 proprioception으로 구한 end-effector 높이와 관절 각도·토크로 추정한 접촉 하중을 함께 검사한다. 세 조건을 모두 만족해야 reward가 1이다. 영상에서 핀 중심이 맞아도 gripper가 너무 높거나 추정 하중이 커서 걸림이 의심되면 reward는 0이다. 미리 정한 안전 동작 범위를 벗어나면 해당 시행을 종료하고 reset한다. Agent는 남은 영상과 state 기록을 열어 같은 0점이 어떤 물리적 상태에서 나왔는지 살펴볼 수 있다. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17) · [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1) · [부록 B.3](https://arxiv.org/html/2606.19980v2#A2.SS3)

{% assign verifier_figure = page.figures[1] %}
{% include paper-figure.html figure=verifier_figure lang="ko" %}

Policy Improvement(PI)는 이렇게 판정한 시행을 다음 policy의 학습으로 연결한다. Station은 끝난 episode마다 동기화된 카메라 영상, step별 관측, 각 action을 누가 냈는지 표시한 label을 저장한다. 별도 프로세스가 policy가 만든 transition은 online replay buffer에, 사람이 직접 또는 원격 조작으로 만든 transition은 demonstration buffer에 담는다. GPU의 learner는 두 buffer에서 뽑은 표본을 한 batch에 섞어 actor와 critic을 업데이트한다. 별도 actor 프로세스가 다음 평가에서 controller의 action 요청에 응답한다. Behavior cloning(BC)은 demonstration에 기록된 action을 학습 target으로 제공한다. Coding agent는 RL update에서 그 action을 따르게 하는 항의 가중치를 바꾸거나 batch에 섞는 demonstration의 비율을 조정할 수 있다. 다음 후보도 같은 reset에서 출발하고 같은 verifier가 채점한다. [§3.2](https://arxiv.org/html/2606.19980v2#S3.SS2) · [부록 B.5](https://arxiv.org/html/2606.19980v2#A2.SS5)

### 한 station이 다른 station에 넘겨주는 것

Evolution(E) 단계에서는 각 station이 같은 training code에서 출발해 자기 agent, robot, workstation으로 실험한다. 한 agent가 BC 가중치를 시험하는 사이 다른 agent는 batch size를 바꿀 수 있다. 코드·설정·결과를 Git으로 공유하므로 다른 실험이 전부 끝나기 전에도 유망한 변경을 가져와 자기 장비에서 이어갈 수 있다. 한 pin-insertion 탐색에서 BC regularization을 추가한 시점에 팀 평균 최고 success rate가 **10.8%p** 뛰었다. 이후 같은 탐색 이력에서 batch size를 조정했을 때 0.9%p, controller 보상을 바꿨을 때 1.3%p가 더 올랐다. 각 수치는 여러 갈래로 나뉜 한 탐색 경로에서 기록이 갱신된 폭이다. BC 항 하나의 독립적인 효과를 추정하려면 같은 시작 policy와 데이터를 쓰는 paired run이 필요하다. [부록 B.6](https://arxiv.org/html/2606.19980v2#A2.SS6) · [Fig. 12](https://arxiv.org/pdf/2606.19980v2#page=25)

{% assign idea_tree_figure = page.figures[2] %}
{% include paper-figure.html figure=idea_tree_figure lang="ko" %}

서로 다른 task 사이에서 넘긴 정보도 구체적이다. Pin insertion을 마치면 agent들이 어떤 training recipe를 어떤 순서로 수정했는지 짧은 기록을 작성한다. 새 GPU-insertion session은 자기 task 지시문과 함께 이 기록을 받는다. 저자들은 새 탐색을 시작하기 전에 이전 session의 trajectory, checkpoint, 임시 log를 비운다. 따라서 여기서 옮겨 간 것은 다음 agent가 읽을 수 있는 실험 경험이다. 새 policy가 실제 GPU와 slot에서 잘 작동하는지는 새 station의 rollout으로 확인해야 한다. [§3.4](https://arxiv.org/html/2606.19980v2#S3.SS4) · [부록 B.1](https://arxiv.org/html/2606.19980v2#A2.SS1)

## 실험 조건과 결과

### 한 번의 성공으로 세는 사건

초록은 대표 결과로 success rate 99%를 제시한다. 저자들이 실물 pin insertion에서 명시한 목표는 **rollout 50회 연속 성공**이다. 한 rollout 안에서는 최대 8회 재시도할 수 있고, policy는 앞선 실패를 관측한 뒤 다음 시도를 바꿀 수 있다. 성공하거나 재시도 횟수를 다 쓰면 rollout이 끝나고 reset이 다음 시행을 준비한다. 처음에는 핀이 빗나갔다가 자세를 고쳐 넣은 시행도 연속 성공 기록에 들어간다. Fleet 비교에서는 task interface, reward, reset을 station마다 동일하게 두고 agent–robot pair 수를 바꿨다. 약 40분은 거의 모든 rollout이 성공하는 수준에 도달하기까지 걸린 연구 시간이다. 이 구간에서 첫 시도에 바로 안착한 핀의 비율은 원문에 따로 보고되어 있지 않다. [초록](https://arxiv.org/abs/2606.19980v2) · [§3](https://arxiv.org/html/2606.19980v2#S3) · [§3.2–3.3](https://arxiv.org/html/2606.19980v2#S3.SS2)

| 환경과 task | 비교 조건과 채점 방식 | 보고된 결과 |
| --- | --- | --- |
| Simulation · Gym-PushT | Codex(GPT-5.5 xhigh), Claude Code(Opus 4.7 High), Kimi Code(Kimi K2.6 thinking)가 heuristic controller를 작성한다. Fig. 5에는 success rate 95%까지의 시간이 제시되며 평가 episode 수는 미보고다. | Codex와 Claude Code는 약 2시간, Kimi Code는 약 4시간이 걸렸다. [Fig. 5](https://arxiv.org/pdf/2606.19980v2#page=7) |
| 실물 YAM · Push-T | 같은 agent 세 종이 실물 밀기 동작을 시험했다. 별도 fleet 비교에서는 station 수를 바꾸고 normalized score 1.0까지의 시간을 쟀다. | 개별 agent 비교에서는 세 종 중 두 종이 목표에 못 미쳤다. Fleet에서는 station 한 대가 약 5시간, 여덟 대가 약 2시간 만에 1.0에 도달했다. [Fig. 3](https://arxiv.org/pdf/2606.19980v2#page=4) · [§3.1–3.3](https://arxiv.org/html/2606.19980v2#S3.SS1) |
| 실물 YAM · pin insertion | 1·4·8개 station이 같은 verifier와 reset으로 training recipe를 탐색했다. 실패 후 복구를 포함해 rollout별 성공을 센다. | 거의 모든 rollout이 성공하는 수준까지 한 station은 90분 넘게, 여덟 station은 약 40분이 걸렸다. [§3.3](https://arxiv.org/html/2606.19980v2#S3.SS3) |
| Simulation · RoboCasa365 | Agent가 다듬은 tool-using script, end-to-end GR00T N1.5, zero-shot CaP-X를 비교했다. Task별 40-episode 평가에는 저장해 둔 같은 장면 목록을 쓴다. | Fig. 6 막대를 읽으면 전체 success rate는 각각 약 77%, 53%, 27%다. GR00T와는 약 24%p 차이다. 수치는 그래프에서 읽은 근삿값이다. [Fig. 6](https://arxiv.org/pdf/2606.19980v2#page=8) · [부록 D.2](https://arxiv.org/html/2606.19980v2#A4.SS2) |

{% assign fleet_figure = page.figures[3] %}
{% include paper-figure.html figure=fleet_figure lang="ko" %}

저자들은 단순화한 실물 Push-T에서 coding agent가 영상을 열람하는 경로만 따로 비교했다. 여기서는 T 블록을 약 180° 돌려 더 넓어진 목표 영역에 넣고, 목표 방향과의 차이를 10° 이내로 줄이는 controller를 개발해야 한다. Codex가 영상을 직접 볼 때 가장 빨리 목표에 도달했다. 직접 보는 기능을 뺀 조건끼리 비교하면, log를 읽고 영상 처리 코드를 작성할 수 있는 조건이 별도 vision tool에 이미지를 보내 질문하는 조건보다 먼저 성공했다. 저자들은 반복 호출에 걸리는 시간을 이유로 들었다. 이때 바꾼 변수는 연구를 수행하는 agent가 실패한 장면을 살피는 경로이고, controller는 여전히 장면 관측을 쓸 수 있다. [부록 C.1–C.3](https://arxiv.org/html/2606.19980v2#A3.SS1) · [Fig. 14](https://arxiv.org/pdf/2606.19980v2#page=26)

RoboCasa365에서는 정확히 같은 장면을 다시 만들 수 있다. 저자들은 무작위 seed와 주방 배치, 시각적 style을 한 묶음으로 저장했다. 각 방법이 같은 초기 상태·카메라 구성·언어 지시를 받아 script 또는 policy를 한 번 실행하면, 마지막 상태를 simulator 고유의 성공 판정 함수로 채점한다. 평가용 script에서는 정답 물체 pose를 조회하거나 장면을 처음부터 다시 시작하는 기능이 차단된다. 이 조건에서 agent가 찾아낸 전략 중 하나는 물체를 검출한 뒤 motion planner로 gripper를 물체 위에 먼저 띄우고 파지를 시작하는 것이었다. 실물 가위 task에서도 같은 접근 순서를 시연했다. 이 시연이 보여 주는 것은 접근 전략의 전이이고, 표에 적은 백분율의 평가 환경은 simulated kitchen이다. [§3.5](https://arxiv.org/html/2606.19980v2#S3.SS5) · [부록 D.1–D.2](https://arxiv.org/html/2606.19980v2#A4.SS1)

### 병렬 실험에 든 비용

Fig. 7은 pin-insertion 팀이 연구 시간을 어디에 썼는지 보여 준다. Mean robot utilization은 전체 연구 시간 중 station의 로봇이 실제 실험 동작을 수행한 시간의 비율이다. 한 대에서 여덟 대로 늘리면 그림에서 읽은 평균 robot utilization은 약 50%에서 30%로 내려가고, GPU utilization은 약 30%에서 50%로 오른다. 다른 branch를 읽고 코드를 작성하거나 모델 응답을 기다리는 동안에는 팔이 멈춰 있다. 여덟 대 조건에서는 팀 전체의 분당 token 소모가 대수에 비례한다고 가정한 선형 예측을 크게 웃돈다. 별도로 연구 목표까지의 비용을 집계한 패널 (c)에서 총 token은 약 250만에서 1,700만으로 늘고, 시간은 약 4.5시간에서 2시간으로 줄었다. 앞의 약 40분은 Fig. 3과 §3.3에서 거의 완벽한 success rate에 처음 도달하는 시간을 읽은 값이다. 원문은 그 시점과 패널 (c)의 종료 시점 사이의 대응을 제시하지 않는다. [Fig. 7](https://arxiv.org/pdf/2606.19980v2#page=8) · [§3.6과 §4](https://arxiv.org/html/2606.19980v2#S3.SS6)

{% assign utilization_figure = page.figures[4] %}
{% include paper-figure.html figure=utilization_figure lang="ko" %}

## 추가 분석

Tactile policy를 비교할 때 ENPIRE에서 가져올 수 있는 것은 동일한 reset과 policy 코드에서 독립된 판정 함수다. 두 후보가 같은 조건에서 시작하고 같은 기준으로 안착 여부를 채점하면, policy에 입력하는 감각 신호만 바꿔 볼 수 있다. [§2.1](https://arxiv.org/html/2606.19980v2#S2.SS1)

**한계(필자의 판단).** 원문의 verifier는 영상 정렬·높이·end-effector 추정 하중을 결합하므로, 손가락별 접촉 신호가 policy의 첫 접근에서 걸림을 감지하는 데 얼마나 기여할지는 별도 비교가 필요하다. [Fig. 9](https://arxiv.org/pdf/2606.19980v2#page=17)

**확인 제안.** 손가락 신호를 제공한 policy와 제외한 policy에 처음 핀 자세를 짝지어 주고 demonstration과 재시도 한도를 맞춘 뒤, 독립적인 삽입 깊이 측정값으로 첫 시도 성공률과 첫 실패 뒤 복구율을 각각 채점한다.

### 관련 논문

- [Code as Policies가 지시를 실행 가능한 Python 코드로 옮기는 과정](/paper/p/2209.07753/)
- [Code as DAgger가 실수를 모사해 복구 시연을 수집하는 과정](/paper/p/2612.10332/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
