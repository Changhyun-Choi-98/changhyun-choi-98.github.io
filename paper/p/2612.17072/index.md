---
layout: paper-brief
nav_exclude: true
section: paper
title: "From My Robot to Yours: Turning Local Experience into Transferable Robot Skills"
description: "OpenSauce transfers task rules and code between robots. On a real NERO arm, mean success across four task groups rose from 30% to 89.4% with skills learned in simulation."
paper_id: "arxiv:2612.17072"
permalink: /paper/p/2612.17072/
comment_id: paper-2612.17072
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Peiyan Li", "Tianyi Xia", "Yunfan Lou", "Yutao Wang", "Xiyu Zhu", "Tianle Jin", "Chengdong Xu", "Zihan Wang", "Zeding Li", "Junjian Chi", "Qisen Ma", "Wenke Xia", "Zhi Wang", "Wen Ye", "Yixiang Chen", "Jiabing Yang", "Yuan Xu", "Yuze Zhu", "Yide Guan", "Wenxuan Song", "Qiwei Li", "Jun Guo", "Pinxin Liu", "Yingdong Hu", "Dong An", "Keji He", "Chenyang Si", "Shiyu Huang", "Zhibo Pang", "Sizhe An", "Xiao Ma", "Hanwu Liu", "Yan Huang", "Liang Wang", "Tao Kong", "Baoqiu Cui", "Tieniu Tan"]
affiliations: ["Institute of Automation, Chinese Academy of Sciences", "Tsinghua University", "Peking University", "UC Berkeley", "University of Cambridge", "National University of Singapore", "University of Maryland, College Park", "University of Chinese Academy of Sciences", "Nanjing University", "Renmin University of China", "Tianjin University", "Nankai University", "China Agricultural University", "Xi'an Jiaotong University", "UESTC", "MBZUAI", "Shandong University", "HKUST", "Roban AI", "Xiaomi", "ByteDance", "NVIDIA", "Rhoda AI", "Amazon", "Spirit AI", "FiveAges", "AGIBOT", "Meituan", "Alibaba Group"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.17072v1
aliases: ["OpenSauce", "General Pick-and-Place", "Environment MCP", "robot skill distillation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.17072v1
  - label: Project and demonstration videos
    url: https://robot-opensauce.github.io/
  - label: Skill Hub (sign-in)
    url: https://robot-opensauce.com/
summary: "After one robot pushes an object, a second robot can reuse the rule to look for it again before grasping. OpenSauce packages such rules with reference code. On a physical NERO arm, a skill from simulation raised pick-and-place success on eight new objects from 24 to 39 of 40 trials."
summary_ko: "물체를 밀었다면 집기 직전에 같은 물체의 위치를 다시 확인해야 한다. OpenSauce는 개발 중에 발견한 이런 규칙을 참조 코드와 함께 다른 로봇에 전한다. 시뮬레이션에서 얻은 skill을 실물 NERO에 적용하자 새로운 물체 8종의 pick-and-place 성공이 40회 중 24회에서 39회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, contribution.system, artifact.policy, artifact.toolkit, goal.generalization, goal.compute-efficiency]
featured_tags: [system.code-as-policy, agent.skill-library, transfer.sim-to-real, transfer.cross-embodiment-transfer, metric.real-robot-success-rate]
conditions:
  - label: "Source skill development on the dual-arm ARX X5 in RoboDojo"
    source: "§§3.3, 4.1 and Appendix E, Table 11"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.tool-use, agent.skill-library, agent.failure-recovery, transfer.distillation, evalenv.simulation, bench.robodojo, armcount.bimanual, cameraview.multi-view, modality.proprioception, modality.language, action.gripper-command, action.policy-code, trainstage.training-free, execution.closed-loop, agent.replanning, task.pick-and-place, task.pouring, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboDojo skill adapted to three RoboSuite Panda tasks"
    source: "§§4.1–4.2, Tables 1, 2 and 15, Appendix B"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, evalenv.simulation, envframework.robosuite, sim.mujoco, armmodel.franka-panda, armcount.single-arm, modality.rgb, modality.proprioception, action.cartesian-pose, action.gripper-command, frame.world-frame, control.operational-space-control, trainstage.training-free, task.assembly, taskname.nut-assembly, task.pick-and-place, protocol.automated-scoring, exposure.held-out, metric.success-rate]
  - label: "RoboDojo skill adapted to three RLBench Panda tasks"
    source: "§§4.1–4.2 and Table 15, five independent trials per target task"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, evalenv.simulation, bench.rlbench, armmodel.franka-panda, armcount.single-arm, task.button-pressing, trainstage.training-free, protocol.automated-scoring, exposure.held-out, metric.success-rate]
  - label: "RoboCasa skills adapted to three LIBERO kitchen tasks"
    source: "§§4.1–4.2 and Table 15, ten independent trials per target task"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, evalenv.simulation, bench.libero, armmodel.franka-panda, embodiment.fixed-base-arm, armcount.single-arm, cameraview.multi-view, modality.rgb, modality.proprioception, trainstage.training-free, protocol.automated-scoring, exposure.held-out, metric.success-rate]
  - label: "Same coding agent develops programs from scratch in RoboSuite, RLBench and LIBERO"
    source: "§4.1, Appendix D and Table 15, matched development and test states within each simulation batch"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, trainstage.training-free, probe.matched-baseline, statistics.paired-trials, protocol.automated-scoring, exposure.held-out, metric.success-rate]
  - label: "RoboDojo to a physical AgileX NERO arm · general pick-and-place on eight new objects"
    source: "§4.2, Appendix C, Appendix F.1 and Table 17A, five trials per object"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, agent.failure-recovery, transfer.cross-embodiment-transfer, evalenv.real-robot, armcount.single-arm, transfer.sim-to-real, eef.parallel-gripper, morphology.two-finger, task.grasping, task.pick-and-place, unseen.unseen-object, exposure.held-out, trainstage.training-free, protocol.manual-rating, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "RoboDojo to a physical AgileX NERO arm · push-then-grasp, pour water and Push T"
    source: "§4.2, Tables 15 and 17B, five trials per task"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, agent.failure-recovery, transfer.cross-embodiment-transfer, evalenv.real-robot, armcount.single-arm, transfer.sim-to-real, task.grasping, task.pouring, scenario.multi-stage, agent.replanning, trainstage.training-free, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
  - label: "Physical ARX LIFT3 to a physical AgileX NERO arm · same four target task groups"
    source: "§§4.1–4.2, Tables 2, 15 and 17"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.skill-library, evalenv.real-robot, armcount.single-arm, transfer.cross-embodiment-transfer, task.pick-and-place, task.grasping, task.pouring, trainstage.training-free, protocol.manual-rating, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Physical NERO from scratch · common baseline for both sources"
    source: "§4.1, Appendix C and Table 17, same hardware interface, calibration and perception services"
    tags: [methodrole.baseline, system.rua, evalenv.real-robot, armcount.single-arm, task.pick-and-place, task.grasping, task.pouring, trainstage.training-free, probe.matched-baseline, protocol.manual-rating, metric.success-rate, metric.cycle-time]
  - label: "RoboSuite adaptation from demonstrations · π0.5 baseline"
    source: "§4.3, Table 3a, base checkpoint or additional source training on RoboDojo, 1,000 target demonstrations per task"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, datasource.robot-demonstrations, evalenv.simulation, envframework.robosuite, sim.mujoco, taskname.nut-assembly, task.pick-and-place, metric.success-rate]
  - label: "RoboSuite adaptation from demonstrations · FastWAM baseline"
    source: "§4.3, Table 3a, base checkpoint or additional source training on RoboDojo, 1,000 target demonstrations per task"
    tags: [methodrole.baseline, family.wam, trainstage.fine-tuning, datasource.robot-demonstrations, evalenv.simulation, envframework.robosuite, sim.mujoco, taskname.nut-assembly, task.pick-and-place, metric.success-rate]
  - label: "Direct testing under LIBERO-Plus perturbations after adaptation or training on LIBERO"
    source: "§4.3, Table 3b, Moka Pots, Plate Push, and Drawer & Bowl"
    tags: [evalenv.simulation, bench.libero, probe.input-perturbation, robust.visual-shift, robust.sensor-noise, exposure.out-of-distribution, goal.robustness, metric.success-rate]
  - label: "Identical frozen skills adapted by GPT-6.1-sol or DeepSeek V4.1 Flash"
    source: "§4.4 and Tables 4 and 16, eleven simulator tasks"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, family.llm, protocol.automated-scoring, trainstage.training-free, goal.compute-efficiency, metric.success-rate]
  - label: "Vary source-skill freeze point on RoboCasa to LIBERO and RoboLab to RoboTwin"
    source: "§4.5.1 and Table 5, ten pre-registered test episodes per target program"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.robotwin-2-0, probe.controlled-ablation, trainstage.training-free, statistics.paired-trials, exposure.held-out, metric.success-rate]
figures:
  - image: /paper/p/2612.17072/images/opensauce-transfer-workflow.webp
    alt:
      en: "Source-lab development produces a task skill, the receiving lab supplies its robot interface, and a coding agent writes the local program."
      ko: "원래 연구실에서 task skill을 만들고 수신 연구실이 자기 로봇의 interface를 제공하면 coding agent가 실행 프로그램을 작성하는 과정."
    caption:
      en: "Follow panel b from the source robot through the shared package to the receiving robot. Panel c gives average success for the three transfer routes. The two routes ending on real hardware use the same NERO baseline."
      ko: "b에서 원래 로봇의 개발 기록이 공유 패키지로 정리되고 다른 로봇의 프로그램으로 이어지는 순서를 따라가면 된다. c의 실물 전이 두 막대는 같은 NERO 기준선을 쓴다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.17072v1#page=2
  - image: /paper/p/2612.17072/images/opensauce-skill-and-interface.webp
    alt:
      en: "Three columns connect pick-and-place rules, RoboSuite Panda observation and motion interfaces, and a program that binds the two."
      ko: "세 열에 pick-and-place 규칙, RoboSuite Panda의 관측·동작 interface, 둘을 연결한 프로그램을 나란히 보여준다."
    caption:
      en: "Read across the highlighted grasp and release rules. The skill describes the relation of fingers and object. The local program uses its own observation and motion interfaces to choose an approach and release mode."
      ko: "파지와 놓기 규칙에 칠한 색을 가로로 따라가면 된다. 손가락과 물체가 이루어야 할 관계는 skill에 남고, 어느 방향으로 접근해 어떻게 놓을지는 현지 관측·동작 interface를 쓰는 프로그램에서 정한다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.17072v1#page=6
  - image: /paper/p/2612.17072/images/opensauce-transfer-platforms.webp
    alt:
      en: "Simulator platforms run across the top. Colored arrows lead from RoboDojo or the physical ARX LIFT3 to the NERO workstation below."
      ko: "위쪽의 여러 시뮬레이터와 아래쪽의 실물 ARX LIFT3 및 NERO를 전이 방향별 화살표로 연결한 그림."
    caption:
      en: "Yellow arrows connect simulators. Teal traces the RoboDojo-to-NERO route and coral the ARX LIFT3-to-NERO route. Both NERO evaluations use one arm per experiment, although the photograph shows two arms."
      ko: "노란색은 시뮬레이터 사이의 전이, 청록색은 RoboDojo에서 NERO로, 산호색은 실물 ARX LIFT3에서 NERO로 가는 경로다. 사진에 두 팔이 보이지만 각 NERO 실험은 한 팔을 사용했다."
    locator: "Fig. 3 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.17072v1#page=9
---

## At a Glance

- **Problem.** A working robot program can encode a particular camera frame and gripper convention while leaving out the failed attempts that taught its developer when to look again.
- **Contribution.** OpenSauce lets a receiving lab use that development experience on its own robot. A coding agent gets the task skill, the target robot’s interface and the new task, then tests a local implementation.
- **Novelty.** A skill packages the task stages, the conditions they require, observed failures and fixes, and reference code. The receiving robot supplies its own calibration, observations and commands.
- **Evidence.** On the physical AgileX NERO, four task groups averaged 30.0% success from scratch, 89.4% with skills from RoboDojo simulation and 94.4% with skills from a physical ARX LIFT3.
- **Limitation.** Both physical transfer routes end on the same target workstation. A human supervised the attempts and judged completion. Source development and the target interface also require work.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Imagine a robot asked to grasp an object near the far edge of its workspace. A short push can bring it within reach. The push also changes the position used to plan the grasp. Passing the old coordinates to a perfectly good grasp routine can therefore spoil the second half of the task. OpenSauce asks what another robot needs to inherit from this experience. The authors preserve the transition between the two operations, including the observation that makes the transition valid. The receiving arm measures where to make contact in its own scene. [§4.2, skill composition][composition]

### What a developer can pass on

The source coding agent develops a program over a sequence of attempts. Each attempt leaves a code revision, observations such as images, execution logs and a task outcome. A useful revision might change where the gripper closes, what evidence counts as holding the object, or what to do after a miss. On RoboDojo the authors examine the earliest point at which the executed sequence deviates from its plan. A poor choice of contact prompts a change to the plan. If the contact choice makes sense but the robot stops short, they inspect the perception update, motion convergence or device interface. The edit that fixed the problem tells a later developer where to look when the same symptom appears. [§3.3][distill] · [Appendix E, PDF pp. 30–31][source-rules]

By default, the source agent’s history up to the first successful episode is distilled into a frozen **task skill**. It describes the stages, the evidence each requires, their known failure modes and a piece of reference code. An object-relative contact location can carry over when a camera moves. The same contact projects to a different pixel in the new camera view. The receiving lab provides the other document, the **environment MCP**. It describes its robot’s observations, commands, units, coordinate frames, calibration and operating boundaries. A Python interface with these properties qualifies under the paper’s use of Model Context Protocol. The program can also call that interface during execution. [§§3.1–3.4, PDF pp. 5–7][interfaces]

Figure 2 gives a concrete pairing. The general pick-and-place skill says to choose two accessible contacts and provides different approaches for a long object lying flat and a bottle standing upright. The RoboSuite Panda interface returns calibrated RGB and the measured tool-center-point pose at the current control step. Its seven-component pose command specifies a world-frame position in metres, a rotation vector in radians and one gripper command. A value of −1 opens the gripper and +1 closes it on this interface. The adapting agent can now turn a side grasp near the middle of an upright bottle into a reachable wrist pose. The example program binds the object and destination from the scene and sets the grasp type, height priors and release mode for the target task. The release rule depends on the destination. For a supported placement the object is lowered to its support before the fingers open. For a drop into a container the skill takes the rim and the length of payload below the gripper into account. [Fig. 2][figure-interface] · [Appendix A][gpp] · [Panda interface, Appendix B][panda]

{% assign interface = page.figures[1] %}{% include paper-figure.html figure=interface lang="en" %}

### From a push to a verified grasp

The source for the push-then-grasp demonstration was a simulated dual-arm ARX X5 in RoboDojo. The agent had RGB from the head and both wrists, camera calibration, robot geometry and proprioception. A push-and-align skill supplied rules for choosing contact and direction from the object’s observed state. A general pick-and-place skill supplied contact selection and the checks for starting a lift. In one source example the robot brought headphones into reach and grasped them, completing the task in 713 of its 800 allowed steps. The pen example in the same table records completion of the component sequence, with a different outcome label. These are representative source episodes. The transfer score comes from subsequent tests on the physical NERO. [Appendix E and Table 11][source-cases]

At the receiving lab a fresh coding-agent session compares the skill’s requirements to the target interface, identifies which operations it can reuse and implements the rest for the new robot. Once the push is complete, the program keeps the identity of the object, obtains a fresh observation of its pose and checks whether the grasp can proceed. This is the information passed from one skill to the next. The grasp direction and finger opening can now reflect the object’s new pose and its geometry. The general skill also explains how to handle an ambiguous closure. For a rigid object the measured jaw opening is compared with the empty-closure reference for this gripper. For a thin or flexible object, movement of the object with the hand in a wrist image can supply further evidence. A confirmed miss sends the executor back to an observation pose to acquire the object again, within a bounded recovery. [§4.2][composition] · [Appendix A, grasp and recovery][gpp]

The paper gives these recovery rules as the contents of the skill. It also reports how the resulting programs were judged. A successful push by itself earns no credit for push-then-grasp. A program that stops because it cannot determine whether it holds the object also fails the full-task test. Across the controlled comparisons, at most one model call before an episode can set parameters from the initial observation. During execution the frozen program reads its sensors and controller feedback directly. This distinction matters in the push example because there is a second observation after motion even though the adapting model takes no part in that decision. [§4.1 and Appendix D][protocol]

## Evidence

### Two stopping points and one shared baseline

The comparison starts both versions of the coding agent in a fresh context. Both have the same task description, target interface, perception services, calibration and adaptation budget. Only the with-skill condition receives the frozen source package. The default agent is Codex with GPT-6.1-sol at high reasoning effort. In simulation the two versions share development seeds and initial states within each batch. The first complete target success ends adaptation and freezes the code and configuration. On hardware the experimenter supervises the attempts and judges the outcome. Earlier target code and logs are off limits. The reported success rates come from independent resets after freezing. [§4.1, PDF pp. 8–10][setup] · [Appendix D][protocol]

| Source → target | Trials for each frozen program | Mean full-task success, from scratch → with skill | Mean time to first success |
| --- | --- | --- | --- |
| Simulation → simulation. RoboDojo to RoboSuite or RLBench, RoboCasa to LIBERO | 9 groups, 5 trials per RoboSuite or RLBench task, 10 per LIBERO task | 41.1% → 93.3% | 831 → 553 s |
| RoboDojo simulation → physical NERO | 4 groups, 40 pick-and-place trials and 5 for each other task | 30.0% → 89.4% | 1,217 → 651 s |
| Physical ARX LIFT3 → physical NERO | The same target, task groups and no-skill comparison | 30.0% → 94.4% | 1,217 → 672 s |

The simulation arm also changes between the source and some targets. RoboSuite uses a single Franka Panda in MuJoCo and RLBench a single Panda in CoppeliaSim. The fixed-base Panda in LIBERO has two RGB views and proprioception. The physical source for real-to-real transfer was a mobile dual-arm ARX LIFT3. Each experiment on NERO used one arm. The same no-skill trials on NERO are reported in both hardware rows. Comparing the two routes thus examines two sources of experience on a common target. [§4.1 and Fig. 3, PDF p. 9][figure-platforms] · [Tables 1–2][summary-table]

{% assign platforms = page.figures[2] %}{% include paper-figure.html figure=platforms lang="en" %}

Each of the eight physical pick-and-place objects was absent from the source simulation. The authors ran five trials per object, obtaining 24/40 from scratch and 39/40 with the RoboDojo skill. The banana already succeeded on all five baseline trials. For the ring block, the baseline succeeded on none and the simulation skill succeeded on four. The ring block accounts for the single remaining miss with that skill. The physical-source skill also achieved 39/40, with its miss on the cylinder. These object-level differences are visible even when the two source skills have identical totals. [Appendix F.1][objects] · [Table 17][object-table]

The 39 successes in 40 pick-and-place trials contribute one quarter of the NERO mean because the authors weight the four task groups equally. With the simulation skill, push-then-grasp, pouring and Push T contributed 5/5, 5/5 and 3/5 respectively. Averaging 97.5%, 100%, 100% and 60% gives 89.4% after rounding. From scratch the same groups scored 60%, 20%, 20% and 20%, yielding 30.0%. With the physical-source skill, Push T reached 4/5, accounting for the change to 94.4%. For push-then-grasp the simulated-source program took 915 seconds to reach first success against 1,279 seconds from scratch. Its successful test episodes took 386 seconds on average against 111 seconds for the single successful baseline trial. Faster development and a more reliable program can coexist with slower successful execution. [Table 2][summary-table] · [Table 15][per-task] · [Table 17B][object-table]

### Which parts of the advantage survive a different comparison?

On RLBench PushButtons both conditions reached a first success, and the agent from scratch actually got there sooner, in 209 seconds versus 262 with the skill. Once frozen, the two programs completed one and five of their five test trials respectively. A separate study distilled skills at three points during source development, taking the first success, the first revision to pass at least three of five source tests, and the first to pass all five. For each task pair the target conditions were fixed, the resulting program was frozen at its first target success and tested on ten pre-registered episodes. Requiring a revision to pass all five source tests lowered mean target success from 80.0% to 43.3% across three RoboCasa-to-LIBERO pairs, compared with freezing at the first source success. For the drawer task alone the score fell from 70% to 10%. On three RoboLab-to-RoboTwin pairs the same change raised the mean from 26.7% to 73.3%, with block stacking rising from 20% to 90%. The authors suggest that further source practice can expose a missing rule or reinforce details particular to that environment. The opposing results leave those explanations open. [Table 15][per-task] · [§4.5.1 and Table 5][freeze]

The learned-policy comparison answers a different question. For NutAssembly, Stack and PickPlace in RoboSuite, π0.5 used 1,000 target demonstrations per task and achieved 61.3% mean success from its base checkpoint. OpenSauce reached 100% on the same three tasks using the source skills. Table 3 charges $191.61 for the 336.2 target GPU-hours of π0.5 and $0.88 for OpenSauce’s target adaptation API calls. That accounting excludes demonstration collection and, on the skill side, the original development effort. In a separate test all methods were developed on LIBERO and run directly under LIBERO-Plus perturbations, including viewpoint and object layout changes. Mean success on three tasks was 83.3% for OpenSauce, 70.7% for π0.5 and 60.5% for FastWAM. Both comparisons use simulators. [§4.3 and Table 3][learned]

A final way to separate the value of the skill from that of its developer is to give two coding models the same frozen package. On eleven simulated targets, GPT-6.1-sol and DeepSeek V4.1 Flash both reached first success. For DeepSeek, mean adaptation time was longer, 1,360.5 versus 565.0 seconds, but estimated API cost per task fell from $0.377 to $0.099. Its frozen programs achieved 83.6% mean success against 90.9% for GPT. The package could be used by a second model, with measurable differences in cost and reliability. [§4.4 and Table 4][model-table]

## Further Analysis

The most transferable part of the example is a condition that another robot can evaluate after an action changes the scene. Keeping that condition with the development history gives a receiving lab a reason to measure pose again and a record of what depended on the measurement. [Appendix E][source-rules]

**Limitation (author of this note).** The matched NERO experiment tests the complete skill package, with reference code, perception guidance and recovery rules supplied together. Its success gain cannot be attributed to the post-push observation alone. [§4.2][composition]

**Proposed check.** Adapt the same source package twice on NERO, withholding only the post-push observation rule from one copy, then measure wrong-pose grasp attempts and full-task success on matched object placements.

### Related Papers

- [How AgentDexSpan represents skills in object coordinates](/paper/p/2612.10606/)
- [How SkillGEM transfers rules learned on one T-shirt to unseen shirts](/paper/p/2612.25417/)
- [How COHERE reuses tools across seemingly unrelated tasks](/paper/p/2612.27471/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 조작을 한 번 성공시킨 코드에는 해당 카메라의 좌표와 그리퍼 명령 방식이 남는다. 개발자가 몇 차례 실패한 끝에 알아낸 재관측 시점은 완성된 코드만 읽고 알아내기 어렵다.
- **기여.** OpenSauce는 한 로봇을 디버깅한 경험을 다른 연구실의 로봇에 전달한다. 수신 측 coding agent가 task skill과 자기 로봇의 interface를 읽고 새 과제의 프로그램을 작성해 시험한다.
- **Novelty.** Skill에는 과제의 단계, 각 단계가 성립하는 조건, 관찰된 실패와 수정법, 참조 코드가 들어간다. 보정값과 관측·제어 명령의 규약은 현지 로봇이 제공한다.
- **검증.** 실물 AgileX NERO에서 네 과제군의 평균 성공률은 처음부터 개발했을 때 30.0%, RoboDojo 시뮬레이션의 skill을 썼을 때 89.4%, 실물 ARX LIFT3의 skill을 썼을 때 94.4%였다.
- **한계.** 두 실물 전이 경로의 도착점은 같은 NERO다. 사람이 실험을 감독하고 완수를 판정했다. 출발 환경에서의 개발과 대상 로봇의 interface 준비에도 작업이 든다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

로봇 팔이 작업 공간 끝의 물체를 집으려 한다. 바로 잡기 어렵더라도 살짝 밀어 손이 닿는 범위로 옮길 수 있다. 문제는 밀기가 성공한 순간, 처음 그립을 계획할 때 본 물체의 위치도 바뀐다는 데 있다. 이미 검증한 집기 함수에 밀기 전 좌표를 넘겨도 파지는 실패할 수 있다. OpenSauce에서 다른 로봇으로 전달하는 내용은 이 두 동작을 연결하는 규칙이다. 선행 동작이 물체를 움직였을 때 어떤 관측이 있어야 다음 동작을 시작할 수 있는지를 남기면, 새 로봇이 자기 장면에서 접촉 위치를 구할 수 있다. [§4.2, 두 skill의 조합][composition]

### 실패한 코드와 고친 코드에서 무엇을 가져오는가

출발 환경의 coding agent는 프로그램을 작성하고 실행한 뒤 관측 결과에 따라 고친다. 시도마다 코드 버전, 이미지, 실행 로그, 과제 판정이 남는다. 예를 들어 한 번의 수정으로 파지점을 바꿀 수도 있고, 손가락을 닫은 뒤 물체가 들렸다고 판정하는 기준을 고칠 수도 있다. RoboDojo에서는 한 라운드의 계획·영상·동작 기록·native 평가를 대조해 예상에서 처음 벗어난 단계를 찾았다. 접촉 위치나 동작 순서가 잘못됐다면 계획 규칙을 바꾸고 계획을 다시 생성한다. 계획대로라면 닿았어야 하는데 실제 팔이 덜 움직였다면 계획을 고정한 채 관측 갱신, 목표 pose 수렴, 장비 interface를 살핀다. 수정 전후의 차이를 남겨야 다음 개발자가 비슷한 실패를 보았을 때 어디서부터 살필지 알 수 있다. [§3.3][distill] · [부록 E, PDF 30–31쪽][source-rules]

기본 설정에서는 출발 과제를 처음 완수한 시점까지의 기록으로 **task skill**을 만든 뒤 이 판본을 고정한다. Skill에는 과제의 진행 순서, 적용에 필요한 관측이나 하드웨어 조건, 실패 증상과 원인·대응 방법, 규칙을 보여주는 참조 코드가 담긴다. 예를 들어 카메라가 움직이면 화면의 픽셀 좌표는 달라지지만 병의 중간 높이에서 양옆을 집는다는 조건은 유지할 수 있다. 수신 연구실은 자기 장비용 **environment MCP**를 제공한다. 카메라의 위치·보정, 가용 관측, 제어 명령의 단위와 좌표계, 작업 범위가 이 문서에 들어간다. 저자가 쓰는 Model Context Protocol(MCP)은 이 정보를 갖춘 Python interface도 포함한다. 현지 coding agent가 이를 보고 프로그램을 작성하고, 완성된 프로그램이 실행 중에도 같은 interface를 직접 호출한다. [§§3.1–3.4, PDF 5–7쪽][interfaces]

그림 2에서 왼쪽의 일반 pick-and-place skill은 두 손가락이 접근할 수 있는 접촉 부위를 요구한다. 길게 누운 물체는 몸체 중앙에서 짧은 축을 가로질러 집고, 세워진 병이나 캔은 중간 높이에서 옆으로 접근한다. 가운데의 RoboSuite Panda interface는 같은 제어 스텝의 보정된 RGB 영상, 관절값, 실제 tool center point(TCP)의 pose를 돌려준다. 이 Panda의 명령은 world frame에서 미터로 표현한 위치 3개, 라디안 단위 rotation vector 3개, 그리퍼 명령 1개다. 그리퍼를 여는 명령은 −1, 닫는 명령은 +1이다. 오른쪽 프로그램은 현재 장면에서 물체와 목적지를 찾고, 추정한 높이에 맞는 접근 방향과 놓기 방식을 고른다. 테이블 위에 놓는다면 지지면까지 내린 뒤 열고, 통 안에 떨어뜨린다면 통의 가장자리와 손 아래로 튀어나온 물체의 길이를 고려해 손을 열 높이를 잡는다. [그림 2][figure-interface] · [부록 A][gpp] · [Panda interface, 부록 B][panda]

{% assign interface = page.figures[1] %}{% include paper-figure.html figure=interface lang="ko" %}

### 밀기에서 집기로 넘어가는 순간

밀고 집기 예제의 출발점은 RoboDojo의 양팔 ARX X5였다. 개발 시 머리와 양 손목의 RGB, camera calibration, 로봇 기구 모델, 측정한 관절·그리퍼 상태를 사용했다. Push-and-align skill은 관측한 물체 상태에서 밀 접촉점과 방향을 정한다. Pick-and-place skill은 집을 부위와 들어 올려도 되는지를 확인하는 절차를 제공한다. 부록 표 11의 한 에피소드에서는 헤드폰을 팔이 닿는 곳까지 밀고 잡는 데 허용한 800스텝 중 713스텝을 써서 과제를 완수했다. 같은 표에서 펜을 밀고 잡은 기록에는 해당 부분 절차를 끝냈다는 별도 판정이 붙었다. 두 행은 출발 시뮬레이션의 사례이고, 전이 성공률은 이후 실물 NERO에 적응시킨 프로그램으로 측정했다. [부록 E·표 11][source-cases]

수신 연구실의 coding agent는 새로운 세션에서 skill의 적용 조건을 자기 장비의 관측·동작 interface와 대조한다. 그대로 쓸 단계, 자기 장비에 맞게 고칠 단계, 다른 수단으로 다시 구현할 단계를 정한 뒤 현장에서 코드를 실행해 수정한다. 밀기를 마친 프로그램은 물체의 정체성을 유지한 채 새로 관측한 pose를 구하고, 그 상태에서 파지를 시작할 수 있는지 검사한다. 두 skill 사이에 넘어가는 정보가 이것이다. 같은 물체라도 위치와 자세가 바뀌었으므로 접근 방향과 그리퍼 개방 폭은 현재 장면에서 다시 정할 수 있다. 파지 여부가 애매할 때 쓸 판단법도 일반 skill에 적혀 있다. 단단한 물체를 쥔 경우의 실제 개방 폭을 빈 그리퍼를 끝까지 닫았을 때의 간격과 비교한다. 얇거나 휘는 물체라면 손목 영상에서 물체가 손과 함께 움직이는지도 볼 수 있다. 놓쳤다고 확인되면 관측 자세로 돌아가 다시 위치를 추정하고, 정해진 범위 안에서 재파지를 계획한다. [§4.2][composition] · [부록 A, grasp와 recovery][gpp]

이 절차가 특히 중요한 이유는 실행 중 피드백을 받는 주체와 마지막 성공을 판정하는 주체가 다르기 때문이다. 통제 실험은 에피소드 시작 전에 초기 관측으로 매개변수를 정하는 모델 호출을 최대 한 번 허용한다. 움직이기 시작한 뒤에는 고정된 프로그램이 센서와 제어기 피드백을 직접 읽는다. 밀고 나서 다시 보는 동작도 프로그램이 수행한다. 시뮬레이션에서는 환경의 native 성공 신호를, 실제 하드웨어에서는 감독자의 전체 과제 판정을 썼다. 밀기만 성공했거나 grasp 확인을 끝내지 못해 멈춘 시행은 실패다. 부록 A는 이런 분기를 구현할 수 있는 규칙을 보여주며, 각 실물 시행의 성공률은 프로그램을 고정한 뒤 독립된 시험에서 얻는다. [§4.1·부록 D][protocol]

## 검증 결과

### 첫 성공을 얻기까지와 코드를 고정한 뒤

두 조건 모두 이전 대화가 없는 coding agent로 시작한다. 기본 모델은 높은 reasoning effort의 GPT-6.1-sol이고 도구는 Codex다. 과제 설명과 대상 플랫폼 interface, 지각 서비스, 보정값, 개발 예산을 맞추고 한쪽에만 출발 플랫폼의 고정된 skill을 제공했다. 같은 시뮬레이션 배치에서는 두 조건의 개발용 seed와 초기 상태도 같았다. 실물에서는 사람이 새 과제를 전달하고 질문에 답하고 실행을 감독했으며 과제별 힌트를 주거나 코드를 직접 고치지 않았다. 이전 목표 과제의 코드나 실행 로그를 참조하는 것도 금지했다. 처음으로 대상 과제 전체를 완수하면 이때까지의 벽시계 시간·토큰 사용량을 기록하고 코드와 설정을 고정한다. 이후 독립적인 초기화에서 시험한 결과만 아래 성공률에 들어간다. [§4.1, PDF 8–10쪽][setup] · [부록 D][protocol]

| 출발 환경 → 대상 환경 | 고정한 프로그램의 시험 횟수 | 과제군 평균 성공률, 처음부터 개발 → skill 사용 | 첫 성공까지 평균 시간 |
| --- | --- | --- | --- |
| 시뮬레이션 → 시뮬레이션. RoboDojo에서 RoboSuite·RLBench로, RoboCasa에서 LIBERO로 | 9개 과제군. RoboSuite·RLBench는 과제당 5회, LIBERO는 10회 | 41.1% → 93.3% | 831 → 553초 |
| RoboDojo 시뮬레이션 → 실물 NERO | 4개 과제군. Pick-and-place는 40회, 나머지 세 과제는 각각 5회 | 30.0% → 89.4% | 1,217 → 651초 |
| 실물 ARX LIFT3 → 실물 NERO | 같은 대상 로봇·과제군. 앞 행과 처음부터 개발한 기준선을 공유 | 30.0% → 94.4% | 1,217 → 672초 |

시뮬레이션끼리도 팔과 물리 환경이 달라진다. RoboSuite는 MuJoCo에서 단팔 Franka Panda를 제어하고, RLBench는 CoppeliaSim에서 Panda를 제어했다. LIBERO의 고정형 Panda에서는 두 시점의 RGB와 proprioception을 얻는다. 실물에서 실물로 옮길 때의 출발점은 모바일 양팔 플랫폼 ARX LIFT3였다. 도착점인 NERO는 사진에 양팔이 보이지만 각 실험에서는 한 팔만 사용했다. 실물 두 행의 처음부터 개발한 결과는 동일한 시행을 다시 표시한 것이다. 따라서 두 행은 같은 NERO에 시뮬레이션에서 얻은 경험을 줄 때와 다른 실물 로봇에서 얻은 경험을 줄 때의 차이도 보여준다. [§4.1·그림 3, PDF 9쪽][figure-platforms] · [표 1–2][summary-table]

{% assign platforms = page.figures[2] %}{% include paper-figure.html figure=platforms lang="ko" %}

실물 pick-and-place에서 시험한 물체 8종은 모두 출발 시뮬레이션에 없었다. 물체마다 다섯 번씩 시험했더니 처음부터 개발한 프로그램이 24/40, RoboDojo skill을 받은 프로그램이 39/40을 기록했다. 물체별 효과는 달랐다. 바나나는 기준선도 5/5였다. 고리 모양 블록은 기준선이 0/5였고 시뮬레이션 skill은 4/5였다. 시뮬레이션 skill의 40회 중 유일한 실패가 이 블록에서 나왔다. ARX LIFT3에서 얻은 skill도 39/40이었지만 이번에 실패한 물체는 원기둥이었다. 총점이 같은 두 프로그램을 구분하려면 어떤 물체에서 잔여 오류가 났는지까지 봐야 한다. [부록 F.1][objects] · [표 17][object-table]

물체 옮기기에서 얻은 39/40은 네 과제군에 같은 가중치를 주는 NERO 평균에서 4분의 1을 차지한다. 시뮬레이션 skill의 나머지 세 결과는 밀고 집기 5/5, 물 붓기 5/5, T자 물체 밀기 3/5였다. 따라서 97.5%, 100%, 100%, 60%를 평균해 반올림한 값이 89.4%다. 처음부터 개발하면 이 네 값이 60%, 20%, 20%, 20%여서 30.0%가 된다. 실물 ARX LIFT3 skill은 T자 물체 밀기에서 4/5를 얻어 평균이 94.4%로 올라갔다. 같은 표에서 밀고 집기의 개발 시간은 시뮬레이션 skill을 쓰자 1,279초에서 915초로 줄었지만, 성공한 시험만의 평균 실행 시간은 기준선 111초, skill 사용 386초였다. 기준선의 111초는 딱 한 번 성공한 시행에서 얻었다. 개발 시간 절감, 독립 시험의 성공 빈도, 성공 시행의 실행 시간은 서로 다른 질문에 답한다. [표 2][summary-table] · [표 15][per-task] · [표 17B][object-table]

### 출발 환경에서 더 숙달하면 이식도 잘되는가

RLBench의 PushButtons에서는 처음부터 개발한 프로그램이 209초 만에 첫 성공을 얻었고 skill을 받은 프로그램은 262초가 걸렸다. 코드를 고정하고 다시 해보니 다섯 번 중 성공한 횟수는 각각 1회와 5회였다. 처음 성공할 때까지의 숫자만 읽으면 어느 프로그램을 다음 초기 배치에 쓸지 다르게 판단하게 된다. 별도의 실험에서는 애초에 어느 시점의 출발 프로그램에서 skill을 추출할지도 바꿨다. 첫 성공 직후, 독립적인 출발 환경 평가 5회 중 3회 이상 성공한 첫 수정판, 5회를 전부 통과한 첫 수정판을 비교했다. 각 판본을 같은 대상 개발 조건에 넘겨 다시 첫 성공에서 프로그램을 고정한 뒤, 미리 정한 10개 대상 에피소드에서 시험했다. [표 15][per-task] · [§4.5.1·표 5][freeze]

RoboCasa에서 LIBERO로 옮긴 주방 과제 세 쌍은 첫 성공에서 만든 skill의 평균이 80.0%였다. 출발 환경 5회를 다 통과할 때까지 기다리면 대상 성공률은 43.3%로 내려갔다. 서랍 과제 하나만 보면 70%에서 10%로 줄었다. 반대로 RoboLab에서 RoboTwin으로 옮긴 세 쌍은 같은 판본 선택에 따라 평균이 26.7%에서 73.3%로 올랐다. 블록 쌓기는 20%에서 90%가 됐다. 저자는 초기 배치 하나에서 우연히 통했던 동작을 여러 상황에서 다듬는 효과와, 출발 환경에만 필요한 수정을 누적하는 효과를 모두 가능한 설명으로 든다. 어느 환경에서 어떤 종류의 수정이 주로 일어났는지를 이 평균만으로 특정하기는 어렵다. [§4.5.1·표 5][freeze]

학습한 policy와 비교한 실험의 단위는 또 다르다. RoboSuite의 NutAssembly·Stack·PickPlace에서 π0.5는 대상 과제마다 시연 1,000개로 학습했다. 기본 checkpoint에서 시작한 π0.5의 세 과제 평균 성공률은 61.3%, 출발 skill을 쓴 OpenSauce는 100%였다. 표 3의 비용 191.61달러는 π0.5의 대상 GPU 연산 336.2시간이고, OpenSauce의 0.88달러는 대상 프로그램을 작성한 API 사용료다. 시연 수집과 출발 환경의 skill 개발에 드는 전체 비용을 이 금액에 합산하지 않았다. 또 다른 실험에서는 LIBERO에서 각 방법을 학습하거나 프로그램을 만든 후, 시점·물체 배치 등을 바꾼 LIBERO-Plus에서 추가 적응 없이 직접 시험했다. 세 과제 평균이 OpenSauce 83.3%, π0.5 70.7%, FastWAM 60.5%였다. 두 비교 모두 시뮬레이션에서 얻은 결과다. [§4.3·표 3][learned]

Skill을 다른 모델이 해석해도 되는지는 같은 고정 패키지를 두 coding model에 주어 확인했다. 시뮬레이션 목표 과제 11개에서 GPT-6.1-sol과 DeepSeek V4.1 Flash가 모두 첫 성공에 도달했다. DeepSeek로 바꾸면 과제당 평균 개발 시간은 565.0초에서 1,360.5초로 늘었지만, 추정 API 비용은 0.377달러에서 0.099달러로 내려갔다. 완성된 프로그램의 평균 시험 성공률은 GPT 90.9%, DeepSeek 83.6%였다. 같은 경험을 다른 모델이 재사용할 수 있었고, 그때의 개발 비용과 성공률 차이도 따로 확인할 수 있다. [§4.4·표 4][model-table]

## 추가 분석

이 사례에서 다른 로봇으로 가져갈 만한 것은 동작이 장면을 바꾼 직후, 다음 단계를 시작해도 되는지 현지 로봇이 직접 판정할 수 있는 조건이다. 그 조건을 발견한 개발 기록까지 함께 남기면, 새 로봇에서 물체의 pose를 다시 측정하는 이유와 그 값에 의존하는 다음 동작을 함께 추적할 수 있다. [부록 E][source-rules]

**한계(필자의 판단).** NERO의 통제 비교에서는 참조 코드, 지각 방법, 복구 규칙이 하나의 패키지로 넘어갔다. 여기서 얻은 성공률 향상 중 밀기 직후 재관측 규칙이 개별적으로 기여한 크기는 열려 있다. [§4.2][composition]

**확인 제안.** 같은 출발 skill의 한 사본에서만 밀기 직후 재관측 규칙을 제외한 뒤 두 사본을 NERO에 적응시키고, 같은 초기 배치에서 예전 좌표로 파지를 시도한 횟수와 전체 과제 성공률을 비교할 수 있다.

[composition]: https://arxiv.org/pdf/2612.17072v1#page=11
[distill]: https://arxiv.org/html/2612.17072v1#S3.SS3
[source-rules]: https://arxiv.org/pdf/2612.17072v1#page=31
[interfaces]: https://arxiv.org/html/2612.17072v1#S3.SS2
[figure-interface]: https://arxiv.org/pdf/2612.17072v1#page=6
[figure-platforms]: https://arxiv.org/pdf/2612.17072v1#page=9
[gpp]: https://arxiv.org/pdf/2612.17072v1#page=25
[panda]: https://arxiv.org/pdf/2612.17072v1#page=27
[source-cases]: https://arxiv.org/pdf/2612.17072v1#page=30
[setup]: https://arxiv.org/html/2612.17072v1#S4.SS1
[protocol]: https://arxiv.org/html/2612.17072v1#A4
[summary-table]: https://arxiv.org/pdf/2612.17072v1#page=10
[per-task]: https://arxiv.org/pdf/2612.17072v1#page=39
[objects]: https://arxiv.org/html/2612.17072v1#A6.SS1
[object-table]: https://arxiv.org/pdf/2612.17072v1#page=41
[freeze]: https://arxiv.org/pdf/2612.17072v1#page=14
[learned]: https://arxiv.org/pdf/2612.17072v1#page=12
[model-table]: https://arxiv.org/pdf/2612.17072v1#page=13

### 관련 논문

- [AgentDexSpan이 물체 좌표계에 기술을 저장하는 방식](/paper/p/2612.10606/)
- [SkillGEM이 티셔츠 한 장에서 배운 규칙을 다른 옷에 적용하는 방법](/paper/p/2612.25417/)
- [COHERE가 서로 다른 과제에서 도구를 재사용하는 과정](/paper/p/2612.27471/)
