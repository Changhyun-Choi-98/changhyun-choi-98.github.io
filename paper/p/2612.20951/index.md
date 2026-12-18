---
layout: paper-brief
nav_exclude: true
section: paper
title: "AGenCode: Agents Synthesize Generalizable Low-Level Code Policies for Dexterous Manipulation and Humanoid Control"
description: "Can coding agents write dexterous control code that works on unseen objects? AGenCode grasped 98.95% in simulation, but its in-hand lead over HORA comes mostly from pyramids."
paper_id: arxiv:2612.20951
permalink: /paper/p/2612.20951/
comment_id: paper-2612.20951
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-13
language: en
comments: true
authors: ["Zixuan Liu", "Mingkai Jia", "Ziyue Zhu", "Lizhi Bi", "Rui Wang", "Jinlin Wang", "Qixin Zeng", "Lin Shao"]
affiliations: ["National University of Singapore", "RoboScience"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.20951v1
aliases: ["AGenCode"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.20951v1
  - label: Project and videos
    url: https://agencodeweb.github.io/
  - label: Published grasp program
    url: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/assets/code/grasp.py
summary: "AGenCode lets coding agents write and repair a robot's control code in simulation, then freezes it before testing on unseen objects. The code grasped 98.95% of 18,200 instances with a five-finger hand (PPO 96.92%). For in-hand rotation, its 94.4% to 68.4% average lead comes mostly from pyramids, where the neural baseline never succeeded."
summary_ko: "AGenCode는 coding agent가 시뮬레이션에서 로봇 제어 코드를 쓰고 고치게 한 뒤, 코드를 고정하고 처음 보는 물체로 평가한다. 다섯 손가락 로봇 손의 파지는 18,200건 중 98.95%에 성공해 PPO(96.92%)를 앞섰다. 손안 회전의 평균 우위(94.4% 대 68.4%)는 대부분 신경망 비교군이 한 번도 성공하지 못한 피라미드에서 나왔다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.robot-learning, contribution.method, artifact.policy, artifact.controller, system.code-as-policy, agent.code-generation, agent.tool-use, agent.self-verification, trainstage.training-free, goal.generalization]
featured_tags: [system.code-as-policy, topic.dexterous-manipulation, agent.code-generation, task.in-hand-rotation, unseen.unseen-object]
conditions:
  - label: "Policy development · Claude Code with Claude Opus 5.5 on training instances only"
    source: "§IV-A and Fig. 2, pp. 3–4"
    tags: [methodrole.proposed-method, family.vlm, agent.code-generation, agent.tool-use, agent.self-verification, action.policy-code, trainstage.training-free, datasource.simulation-data, collectionmethod.policy-rollouts, probe.error-analysis, statistics.significance-test, statistics.paired-trials]
  - label: "Simulated XHand grasping without an arm · frozen code · 98.95% of 18,200 test instances"
    source: "Table I, §§IV-B and V-A, Table II, pp. 4–5"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, action.joint-position, control.position-control, execution.closed-loop, task.grasping, object.clutter, agent.replanning, agent.failure-recovery, split.object-split, exposure.held-out, unseen.unseen-object, unseen.unseen-pose, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
  - label: "Simulated XHand grasping · closed-loop PPO with the same observations and training instances · 96.92%"
    source: "§V-A and Table II, p. 5"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, execution.closed-loop, task.grasping, probe.matched-baseline, exposure.held-out, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Simulated XHand grasping · open-loop TROGrasp++ reference outside the ranking · 84.74%"
    source: "§V-A and Table II, p. 5"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, execution.open-loop, task.grasping, exposure.held-out, metric.success-rate]
  - label: "Simulated two-arm lifting · dual xArm7–XHand · frozen code · 97.19% of 10,140 test instances"
    source: "Table I, §V-B and Table III, pp. 4–5"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.fixed-base-arm, armcount.bimanual, armmodel.xarm-7, eef.dexterous-hand, morphology.five-finger, modality.proprioception, action.joint-position, execution.closed-loop, object.sustained-contact, split.object-split, exposure.held-out, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
  - label: "Simulated two-arm lifting · closed-loop PPO with the same observations and training instances · 79.42%"
    source: "§V-B and Table III, p. 5"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, armcount.bimanual, armmodel.xarm-7, eef.dexterous-hand, morphology.five-finger, execution.closed-loop, probe.matched-baseline, exposure.held-out, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Simulated Allegro Hand rotation about the vertical axis · one frozen controller · 94.4% average over four shapes"
    source: "Table I, §§IV-C and V-C, Table IV, pp. 4–7"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, morphology.four-finger, modality.proprioception, action.joint-position, execution.closed-loop, task.in-hand-rotation, scenario.in-hand, object.intermittent-contact, robust.object-perturbation, exposure.held-out, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input]
  - label: "Simulated Allegro Hand rotation · HORA stage-1 policies trained on the same instances · 68.4% average"
    source: "§V-C and Table IV, pp. 5–7"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, morphology.four-finger, execution.closed-loop, task.in-hand-rotation, scenario.in-hand, exposure.held-out, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Simulated Unitree G1 · MPC-style code with full simulator state · motion tracking and box carrying"
    source: "Table I, §V-D and Table V, pp. 4, 7–8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, control.mpc, execution.receding-horizon, execution.closed-loop, action.joint-position, task.locomotion, task.mobile-manipulation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.proprioception, origin.privileged, origin.simulated, use.policy-input]
  - label: "Simulated Unitree G1 · SuperMimic on the same motion-tracking and box-carrying instances"
    source: "§V-D and Table V, pp. 7–8"
    tags: [methodrole.baseline, evalenv.simulation, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, task.mobile-manipulation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "Real xArm7–XHand grasping · 48 of 50 objects within three attempts"
    source: "§V-E and Fig. 5, pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, scenario.tabletop, task.grasping, task.regrasping, execution.closed-loop, transfer.sim-to-real, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.depth, modality.point-cloud, origin.measured, use.policy-input]
  - label: "Real LinkHou dual-arm wheeled robot with two XHands · box lifting demonstration"
    source: "§V-E and Fig. 6, p. 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, transfer.sim-to-real, protocol.qualitative-demo]
    sensors:
      - [modality.depth, modality.point-cloud, origin.measured, use.policy-input]
  - label: "Real LEAP Hand rotation · 30-frame joint history without object or contact-force input"
    source: "§V-E and Fig. 6, p. 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, modality.proprioception, task.in-hand-rotation, scenario.in-hand, transfer.sim-to-real, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.20951/images/agencode-grasp-loop.webp
    alt:
      en: "Four-step development loop for XHand grasping, with the success counts recorded at each step."
      ko: "XHand 파지 코드를 고친 네 단계의 순환과 단계별 성공 횟수."
    caption:
      en: "Read the numbered details on the right in order. At step 3 the new planner trails the old one, 542 to 547. Step 4 removes the wrist poses that caused its failures."
      ko: "오른쪽 설명을 번호 순서대로 읽는다. 3번에서 새 planner는 542 대 547로 기존 planner에 뒤진다. 4번에서 실패를 일으킨 손목 자세를 제외한다."
    locator: "Fig. 2, Case 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.20951v1#page=3
  - image: /paper/p/2612.20951/images/agencode-grasp-run.webp
    alt:
      en: "A simulated XHand without an arm approaches an orange part beside a fixed cup-shaped obstacle, closes, lifts and holds it."
      ko: "팔 없이 움직이는 시뮬레이션 XHand가 고정된 장애물 옆의 주황색 부품에 다가가 쥐고 들어 올려 유지하는 장면."
    caption:
      en: "From left to right, the frozen program approaches, closes around an unseen object, lifts it and holds it to the end. Only the hand is simulated here."
      ko: "왼쪽부터 고정된 프로그램이 처음 보는 물체에 접근하고, 손가락을 닫고, 들어 올려 끝까지 유지한다. 시뮬레이션에는 손만 있고 팔은 없다."
    locator: "Fig. 3, top row · PDF p. 6"
    source: https://arxiv.org/pdf/2612.20951v1#page=6
  - image: /paper/p/2612.20951/images/agencode-rotation-loop.webp
    alt:
      en: "Four-step development loop for in-hand rotation, from a box turning backward to a checked fix."
      ko: "상자가 거꾸로 도는 실패를 찾아 원인을 설명하고 수정해 다시 확인하는 손안 회전 개발 순환."
    caption:
      en: "Step 2 gives the cause: pressing on flat sides adds up to a torque about the rotation axis. The inequality in step 3 keeps the correcting force within the friction limit."
      ko: "2번이 원인이다. 평평한 면을 누르는 힘을 모두 합하면 회전축에 대한 토크가 남는다. 3번의 부등식은 이를 상쇄하는 힘을 마찰 한계 안에 묶는다."
    locator: "Fig. 2, Case 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.20951v1#page=3
  - image: /paper/p/2612.20951/images/agencode-test-results.webp
    alt:
      en: "Held-out success rates of code and neural policies for grasping, two-arm lifting, in-hand rotation by shape, and humanoid control."
      ko: "파지, 양팔 들기, 모양별 손안 회전, 휴머노이드 제어에서 코드와 신경망 policy의 시험 성공률을 비교한 막대그래프."
    caption:
      en: "In the orange panel, compare the averages with the four shapes beside them. The missing light bar for pyramids accounts for most of the average gap. The authors do not rank the hatched bar."
      ko: "주황색 그래프에서 평균과 네 모양의 막대를 견줘 본다. 평균 차이는 대부분 피라미드에서 연한 막대가 0인 데서 나온다. 빗금 막대는 저자들이 순위에서 제외한 open-loop 참고값이다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.20951v1#page=6
  - image: /paper/p/2612.20951/images/agencode-real-grasps.webp
    alt:
      en: "The xArm7 with an XHand lifts a metal cup in the top row and drops a lidded tub in the bottom row."
      ko: "위 줄에서는 XHand를 단 xArm7이 금속 컵을 들어 올리고, 아래 줄에서는 뚜껑 달린 통을 들었다가 놓친다."
    caption:
      en: "The metal cup stays in the hand at 11 s. The tub is off the table at 23 s and back on it at 28 s, the kind of loss that the hold requirement is meant to catch."
      ko: "금속 컵은 11초에도 손에 들려 있다. 통은 23초에 떠 있다가 28초에는 테이블에 떨어져 있다. 들어 올린 뒤의 유지 시간까지 채점해야 이런 실패를 잡을 수 있다."
    locator: "Fig. 5, bottom two rows · PDF p. 7"
    source: https://arxiv.org/pdf/2612.20951v1#page=7
---

## At a Glance

- **Problem.** Training a policy for a many-jointed hand takes representative data and careful tuning. Robot code has often depended on ready-made skills or on a language model that keeps reasoning during the run.
- **Contribution.** AGenCode gives coding agents a simulator, the robot's inputs and outputs, and training instances. They return a low-level control program for each task.
- **Novelty.** The authors set the task, the budget and the final test. The agents choose the algorithm, build their own diagnostic tools and decide which experiments to run. They never see the held-out instances or their results.
- **Evidence.** In simulation, frozen code for the five-finger XHand succeeded on 98.95% of 18,200 unseen grasping instances, against 96.92% for a PPO policy given the same observations and training instances. Two-arm lifting reached 97.19% against 79.42%.
- **Limitation.** In-hand rotation averages 94.4% against 68.4% for the neural baseline HORA, yet HORA does better on boxes and cylinders. The humanoid program reads the full simulator state, so the authors do not count it as a win over neural policies.

{% assign loop = page.figures[0] %}
{% include paper-figure.html figure=loop lang="en" %}

## Mechanism

### What the agents get and what they must return

AGenCode leaves the whole path from a task description to a finished controller to its agents. The task package states the objective, the observations and actions, when an episode starts and stops, and the control rate. It includes the simulator, the objects and a success metric. It contains no example solution and no pretrained policy. The agents are Claude Code instances running Claude Opus 5.5 at high reasoning effort. They may search the web, run simulations in parallel and write their own analysis tools. The prompt rules out neural networks. [Development protocol, §IV-A][p3]

The result must run by itself. At each step the program reads an observation and its own stored state, then outputs the next joint targets. It never calls a language model. Table I of the paper gives these interfaces for the three hand tasks. [Inputs and outputs][p4]

| Simulated task | Read at every step | Given at the start | Output |
| --- | --- | --- | --- |
| Grasping, XHand | Joint positions, point clouds of the object and its surroundings, previous targets | Robot model | 18 joint targets |
| Two-arm lifting, two xArm7 arms with XHands | Joint positions and velocities, object point cloud, previous targets | Robot model | 38 joint targets |
| In-hand rotation, Allegro Hand | Joint positions and targets, object pose, hand-link poses, fingertip contact forces | Robot model, object hull, rotation axis, mass, friction, joint gains | 16 joint-target increments |

The grasping simulation has no arm. Six of its 18 targets move the wrist directly through space and the other twelve bend the fingers. [Published grasp program][wrist-code]

The inputs also shape what the agents can build. Two-arm lifting comes without a force reading, for example. The program published on the project page estimates how hard the palms push from the gap between commanded and measured joint angles, then adjusts how deeply they press to bring that estimate toward 80 N. [Published lifting program][lift-code]

Development uses training instances only, and any validation subset has to come out of that pool. Work stops when the score levels off or the API cost limit is reached. The authors then freeze the best version and run the held-out test themselves. [PyRUA-Dex, which prescribes an exploration stage and a failure-repair stage](/paper/p/2611.33144/), makes a useful contrast. Here the agents also decide what the stages are.

### A better planner that scored worse at first

The grasping run shows how the agents used that freedom. One round began with a program that succeeded on 1,092 of 1,200 validation scenes (91.0%).

1. **Find where it breaks.** The agent logged what the grasp planner returned on the failed scenes. For wide objects it had found no feasible grasp at all. Better lifting or finger control could not have fixed that.
2. **Replace the planner.** The agent used forward kinematics to check how far the thumb could reach. It then wrote a planner that represents the closing motion of the fingers as voxel grids and searches over them. It checked the new plans offline before simulating any.
3. **Compare on a separate set of 600 scenes.** The new planner succeeded on 542 and the old one on 547. By total score the rewrite had lost, yet each planner solved about 45 scenes that the other failed. The new failures came while the hand was still approaching the object. The wrist had reached gimbal lock, an orientation where two rotation axes line up, and it stalled there.
4. **Fix the new failure and confirm.** The agent removed wrist orientations near the lock from the search. Validation success rose to 1,190 of 1,200 (99.2%). On 2,000 training scenes that earlier rounds had never used, it was 98.65%. Then the program was frozen.

Choosing by 542 against 547 would have thrown away a planner that could handle wide objects. Because the records showed where each scene failed, the agent could trace the loss to a wrist pose and repair it. [Grasping case study, §IV-B][p4] · [Fig. 2][p3]

### One unseen object, from point cloud to hold

The paper describes five phases: approach, closing, squeezing, lifting and holding. The [grasp program on the project page][grasp-code] shows what moves the hand from one to the next. The thresholds below come from that file.

Suppose a new object sits among fixed obstacles. The program turns the object and its surroundings into 5 mm voxels. It has already computed which voxels each finger sweeps through as it closes. It tries many wrist directions and offsets, drops those that collide or lie near the wrist lock, and scores the rest. A good grasp has the thumb and fingers pressing from opposite sides, evenly spread contacts, a position near the center of the object, and room to spare around the obstacles. [Planner and score, §IV-B][p4]

The hand lines up 8 cm above the chosen pose and descends with its fingers already shaped. If the object slides more than 15 mm sideways before the fingers close, the program plans again. Otherwise the fingers reach the predicted contact over four control steps. Their targets then move about 0.45 rad past that point, which squeezes the object. The wrist rises by 1 cm per step.

Next the program checks whether the grasp worked. If the wrist has risen more than 5 cm and the object less than 1.5 cm, the hand opens, backs away and plans again from the current point cloud. It can replan three times in total. If the object follows, the wrist corrects sideways drift while lifting and holding. The plan can change during an episode. The code and its parameters cannot. An episode counts as a success if the object stays at least 3 cm up for the final second, moves no more than 5 cm sideways and causes no disallowed collision. [Success criteria, §V-A][p5]

{% assign run = page.figures[1] %}
{% include paper-figure.html figure=run lang="en" %}

### A box that turned backward

In-hand rotation needs constant regrasping. The agents began with cylinders. Three fingers support and turn the object while the fourth moves to a new spot. To handle other convex shapes, they replaced the circular path of the fingertips with one that follows the object's hull. On a box, the rollout log then showed a specific failure. When the trailing finger lifted, the box turned back by 0.35 rad (about 20°) within three control steps and the motion stalled.

The cause was geometric. Pressing on a flat side can push the box around the rotation axis. On a round cross-section the same force points through the axis and turns nothing. The agents added a sideways fingertip force that cancels the unwanted torque within the friction limit, a reset for a stalled rotation, and finger placement away from corners. All three vanish on round cross-sections, so spheres and cylinders behave as before. The final controller uses one set of 50 parameters for all four shapes. Before freezing it, the agents compared candidates on identical random seeds and checked the smallest and largest objects. [In-hand case study, §IV-C][p4]

During a run, the controller advances the rotation only when enough fingers support the object. It divides the pressing force among them, adds the turning force within the friction limit, and converts the fingertip forces to joint targets. [Resulting policy][p5]

{% assign rotation = page.figures[2] %}
{% include paper-figure.html figure=rotation lang="en" %}

## Evidence

### Frozen programs on held-out instances

| Setting and sample | Comparison | Success |
| --- | --- | --- |
| Simulation · XHand without an arm · 18,200 grasping instances, 910 objects | Code and closed-loop PPO with the same observations and training instances | **98.95%** (18,009) and 96.92%. [Table II][p5] |
| Simulation · two xArm7–XHand arms · 10,140 lifting instances, 507 objects | Code and closed-loop PPO, matched in the same way | **97.19%** (9,855) and 79.42%. [Table III][p5] |
| Simulation · Allegro Hand · 4,096 rotations about the vertical axis, 1,024 per shape | Code and HORA stage-1 policies trained on the same instances | **94.4%** and 68.4% on average. [Table IV][p7] |
| Simulation · Unitree G1 · 200 motion-tracking and 100 box-carrying instances | Code with the full simulator state and SuperMimic | Tracking 100% and 96%. Carrying 71% and 69%. [Table V][p7] |
| Real robot · xArm7–XHand with two RealSense D435 cameras · 50 objects, up to three attempts each | No baseline | 48 of 50 objects. [§V-E][p8] |

The code scored 98.55% on the grasping training set and 96.60% on the lifting one, so neither result fell on the test set. PPO also held up in grasping, with 96.07% in training and 96.92% in testing. TROGrasp++, an open-loop grasp generator, reached 84.74%, and the authors keep it out of the ranking because it executes differently. The paper gives neither the tuning budget for PPO nor the API cost of the agents. These results compare finished policies and leave the cost of producing them open. [§§V-A–V-B][p5]

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="en" %}

### What "unseen" means for the 18,200 grasps

The authors removed every test object that is geometrically identical to a training object. Size is part of the geometry in grasping, so a training shape at another scale can stay in the test. The lifting task shows how often that happens. There, every object is first rescaled to a longest side of 30 cm, and the same filter keeps 10,140 of the original 20,000 instances. The grasping filter keeps 18,200. The 8,060 instances between those numbers are training shapes at another size, about 44% of the grasping test (my calculation). [Test sets][p5] The project repository also reports that the original splits share 424 base shapes. [Repository notes][readme]

The 98.95% therefore covers two kinds of object, new shapes and familiar shapes at new sizes, and the paper gives no separate rates. Lifting excludes the rescaled copies and still reaches 97.19%. For a claim about new shapes, that is the stronger number.

### Which shape creates the in-hand lead?

Rotation reward is a metric taken from HORA. A higher value means the object turned more in the requested direction.

| Shape, 1,024 tests each | Success, code | Success, HORA | Rotation reward, code | Rotation reward, HORA |
| --- | --- | --- | --- | --- |
| Sphere | **97.8%** | 79.5% | 188.4 | **482.6** |
| Box | 93.6% | **94.6%** | 106.9 | **305.3** |
| Cylinder | 92.7% | **99.5%** | 166.4 | **359.0** |
| Pyramid | **93.5%** | 0.0% | **143.9** | 88.1 |
| Average | **94.4%** | 68.4% | 151.4 | **308.8** |

Each shape counts equally, so pyramids alone supply 23.4 of the 26.0 points in the average gap (my calculation). Over the other three shapes the averages are 94.7% and 91.2%. HORA succeeds more often on boxes and cylinders. Across spheres, boxes and cylinders it earns 2.2 to 2.9 times the rotation reward. The code keeps objects in the hand longer, with a normalized time to fall of 0.99 against 0.80, and uses more joint torque, 1.36 against 0.88. This supports a claim about steady holding across shapes. How the two compare at the same turning speed remains untested. [Table IV][p7]

The setup limits the reading further. For PPO the paper states that observations were matched. For HORA it mentions only matched instances, while the code receives object pose, mass, friction and fingertip contact forces. The paper does not say what counts as a success in this task. HORA was also [originally trained on cylindrical objects alone][hora], and there is no detail on how it was retrained for pyramids. [Setup, §V-C][p5]

### Results outside the main comparison

On the humanoid tasks, the agents settled on a controller that keeps simulating possible futures in MuJoCo while it runs. It reads the full simulator state, which a physical robot cannot provide, and the authors exclude it from the comparison with neural policies for that reason. The lead in box carrying is two episodes out of 100. On the training set SuperMimic leads by 86.75% to 69.50%. [§V-D][p8]

The hardware tests use separately developed programs. Because Table II uses a hand without an arm, it does not test arm reach. For the real xArm7–XHand, agents wrote a new program in simulation with 10,000 training instances. Two depth cameras supply the scene, and SAM 2 separates the target object. The project page counts 45 of 50 objects on the first attempt, 47 within two and 48 within three. The target was a 5 cm lift held for seven seconds, but the published records also accept shorter successful recordings. They list one clip per object. Among the 48 successes, 40 log 6.1 to 6.9 seconds above 5 cm and eight log 1.0 to 4.1 seconds. In all eight, the phase log shows the hand letting go and grasping again before the final hold. [Real-robot setup, §V-E][p8] · [Published records][records]

{% assign hardware = page.figures[4] %}
{% include paper-figure.html figure=hardware lang="en" %}

The authors trace failures mainly to point cloud errors on flat objects and to slipping of heavy ones. Two-arm lifting on a wheeled robot and rotation with a LEAP Hand appear as demonstrations without success rates. The LEAP program reads only the last 30 frames of joint positions and targets, so the simulated Allegro scores do not describe it.

## Further Analysis

The habit worth borrowing is to compare two versions scene by scene and ask where each one failed before choosing by the total. In both case studies this led to a narrow cause that could be fixed and tested alone. The repair also stays visible in the result. The wrist exclusion is [a single condition in the published program][lock-code].

**Limitation (authors).** Fast, contact-rich tasks remain difficult for synthesized code. The humanoid programs still have to work from observations that a real robot can supply. [§VI][p9]

**Limitation (my reading).** Development stops at an API cost limit, but the paper gives neither that limit nor the number of agents used. It reports one frozen program per task, so the spread between repeated development runs is unknown.

**Proposed check.** Split the existing grasp results by whether the object has the same shape as a training object once size is normalized, for both the code and PPO. The two rates would show how much of the 98.95% carries over to new shapes.

### Related Papers

- [How GrimoDex transfers dexterous skills across robot hands](/paper/p/2612.28344/)
- [How AgentDexSpan represents skills in object coordinates](/paper/p/2612.10606/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 관절이 많은 로봇 손의 policy를 학습시키려면 대표성 있는 데이터를 모으고 학습 절차를 세심하게 조정해야 한다. 코드로 로봇을 움직이는 방식은 미리 만든 skill에 기대거나 실행 중에도 언어 모델을 부르는 경우가 많았다.
- **기여.** AGenCode는 coding agent에게 시뮬레이터와 로봇의 입출력 형식, 훈련용 사례를 준다. Agent는 task마다 관절 목표를 직접 계산하는 제어 프로그램을 만든다.
- **핵심 설계.** 저자들은 task와 예산, 최종 시험을 정한다. 알고리즘을 고르고 진단 도구를 만들고 어떤 실험을 할지 정하는 일은 agent가 맡는다. 시험용 사례와 그 결과는 agent에게 보여주지 않는다.
- **검증.** 시뮬레이션에서 고정한 코드는 다섯 손가락 XHand로 처음 보는 파지 사례 18,200건 중 98.95%에 성공했다. 같은 관측과 훈련용 사례를 쓴 PPO는 96.92%였다. 양팔 들기는 97.19% 대 79.42%였다.
- **한계.** 손안 회전의 평균은 94.4%로 신경망 비교군 HORA의 68.4%보다 높지만 상자와 원기둥에서는 HORA가 앞선다. 휴머노이드용 프로그램은 시뮬레이터의 전체 상태를 읽기 때문에 저자들도 신경망 policy보다 낫다는 근거로 쓰지 않는다.

{% assign loop = page.figures[0] %}
{% include paper-figure.html figure=loop lang="ko" %}

## 작동 원리

### Agent가 받는 것과 내놓아야 하는 것

AGenCode에서 사람은 문제를 정의하고, 푸는 방법은 agent가 정한다. 저자들이 건네는 task package에는 목표, 관측과 행동의 형식, episode의 시작과 종료 조건, 제어 주기가 적혀 있다. 시뮬레이터와 물체, 성공을 재는 metric도 들어 있다. 예시 해법이나 pretrained policy는 주지 않는다. 개발은 Claude Opus 5.5를 high reasoning effort로 설정한 Claude Code가 맡는다. 웹을 검색하고, 시뮬레이션을 병렬로 돌리고, 분석 도구를 직접 만들 수 있다. 신경망은 프롬프트에서 금지했다. [개발 절차, §IV-A][p3]

결과물은 혼자 돌아가는 프로그램이어야 한다. 매 step 관측과 스스로 저장해 둔 상태를 읽고 다음 관절 목표를 낸다. 이때 언어 모델은 부르지 않는다. 손을 쓰는 세 task의 입출력을 원문 Table I에서 추리면 다음과 같다. [입출력 형식][p4]

| 시뮬레이션 task | 매 step 읽는 값 | 시작할 때 받는 값 | 출력 |
| --- | --- | --- | --- |
| 파지, XHand | 관절 위치, 물체와 주변의 point cloud, 직전 목표 | 로봇 모델 | 관절 목표 18개 |
| 양팔 들기, XHand를 단 xArm7 두 대 | 관절 위치와 속도, 물체 point cloud, 직전 목표 | 로봇 모델 | 관절 목표 38개 |
| 손안 회전, Allegro Hand | 관절 위치와 목표, 물체 pose, 손 link의 pose, 손끝 접촉력 | 로봇 모델, 물체의 convex hull, 회전축, 질량, 마찰, 관절 gain | 관절 목표 증분 16개 |

파지 시뮬레이션에는 팔이 없다. 목표 18개 가운데 6개는 손목을 공간에서 직접 움직이고 12개는 손가락을 굽힌다. [공개된 파지 프로그램][wrist-code]

입력에 무엇이 있느냐에 따라 agent가 짤 수 있는 제어도 달라진다. 양팔 들기에는 힘 측정값이 없다. 프로젝트 페이지에 공개된 프로그램은 관절에 내린 명령과 실제 각도의 차이로 두 손바닥이 미는 힘을 추정하고, 이 값이 80 N에 가까워지도록 누르는 깊이를 조절한다. [공개된 양팔 들기 프로그램][lift-code]

개발에는 훈련용 사례만 쓰고, 중간 점검에 쓸 검증 집합도 그 안에서 뽑는다. 점수가 더 오르지 않거나 API 비용 한도에 닿으면 개발을 멈춘다. 그러면 저자들이 가장 나은 버전을 고정하고 시험용 사례로 직접 평가한다. [탐색 단계와 실패를 보강하는 단계를 미리 정해 둔 PyRUA-Dex](/paper/p/2611.33144/)와 비교하면 차이가 분명하다. AGenCode에서는 개발을 어떤 단계로 나눌지도 agent가 정한다.

### 더 나은 planner가 처음에는 점수가 낮았다

파지 프로그램을 고친 과정을 보면 agent가 이 자유를 어떻게 썼는지 알 수 있다. 한 회차는 검증용 장면 1,200개 중 1,092개(91.0%)에서 성공한 프로그램으로 시작했다.

1. **어디서 막히는지 찾는다.** Agent는 실패한 장면에서 grasp planner가 무엇을 내놓았는지 기록했다. 폭이 넓은 물체에서는 실행할 수 있는 파지를 하나도 찾지 못하고 있었다. 들어 올리는 동작이나 손가락 제어를 다듬어서 해결될 문제가 아니었다.
2. **Planner를 새로 쓴다.** Forward kinematics로 엄지가 어디까지 닿는지 확인한 뒤, 손가락이 닫히는 움직임을 voxel grid로 표현해 그 안에서 파지를 찾는 planner를 작성했다. 새 계획은 시뮬레이션을 돌리기 전에 따로 검사했다.
3. **별도의 600개 장면에서 비교한다.** 새 planner는 542개, 기존 planner는 547개에서 성공했다. 합계로는 새 planner가 졌다. 그런데 두 planner는 상대가 실패한 장면을 각각 45개 정도씩 풀어냈다. 새 planner의 실패는 손이 물체에 다가가는 도중에 일어났다. 손목이 두 회전축이 나란해지는 자세인 gimbal lock에 걸려 멈췄기 때문이다.
4. **새로 생긴 실패를 고치고 다시 확인한다.** Gimbal lock에 가까운 손목 자세를 탐색에서 빼자 검증 성공이 1,200개 중 1,190개(99.2%)로 늘었다. 이전 회차에서 쓴 적 없는 훈련용 장면 2,000개에서는 98.65%가 나왔다. 그다음에 프로그램을 고정했다.

542 대 547이라는 합계로만 골랐다면 넓은 물체를 잡을 수 있는 planner를 버렸을 것이다. 장면마다 어디서 실패했는지 기록이 있었기에 원인을 손목 자세로 좁혀 고칠 수 있었다. [파지 사례, §IV-B][p4] · [Fig. 2][p3]

### 처음 보는 물체를 잡아 들고 있기까지

논문은 실행 과정을 접근, 닫기, 조이기, 들기, 유지의 다섯 단계로 설명한다. [프로젝트 페이지에 있는 파지 프로그램][grasp-code]을 보면 어떤 조건에서 다음 단계로 넘어가는지 알 수 있다. 아래에 적은 기준값은 이 파일에서 확인했다.

새 물체가 고정된 장애물 사이에 놓여 있다고 하자. 프로그램은 물체와 주변을 5 mm voxel로 바꾼다. 손가락마다 닫힐 때 어느 voxel을 지나는지는 미리 계산해 두었다. 여러 손목 방향과 위치를 대입해 보고, 충돌하거나 gimbal lock에 가까운 후보는 버리고 나머지에 점수를 매긴다. 엄지와 다른 손가락이 물체를 양쪽에서 마주 누를수록, 접촉이 고르게 퍼질수록, 물체 중심에 가까울수록, 장애물과의 간격이 넉넉할수록 점수가 높다. [Planner와 점수, §IV-B][p4]

손은 고른 자세보다 8 cm 위에서 방향을 맞춘 다음, 손가락 모양을 미리 잡은 채 내려간다. 손가락을 닫기 전에 물체가 옆으로 15 mm 넘게 밀리면 계획을 다시 세운다. 밀리지 않았다면 네 step에 걸쳐 예상 접촉 위치까지 손가락을 닫는다. 이어서 목표 각도를 그 위치보다 약 0.45 rad 더 안쪽으로 옮겨 물체를 조인다. 손목은 step마다 1 cm씩 올라간다.

이제 제대로 잡았는지 확인한다. 손목이 5 cm 넘게 올라갔는데 물체는 1.5 cm도 따라오지 않았다면 손을 펴고 물러난 뒤, 현재 point cloud로 계획을 다시 세운다. 재계획은 앞에서 물체가 밀린 경우까지 합쳐 세 번 할 수 있다. 물체가 따라 올라오면 들고 있는 동안 옆으로 밀린 만큼 손목 위치를 보정한다. 한 episode 안에서 계획은 바뀔 수 있지만 코드와 parameter는 바뀌지 않는다. 마지막 1초 동안 물체가 계속 3 cm 이상 떠 있고, 옆으로 5 cm 넘게 움직이지 않았고, 허용되지 않은 충돌이 없으면 성공이다. [성공 기준, §V-A][p5]

{% assign run = page.figures[1] %}
{% include paper-figure.html figure=run lang="ko" %}

### 돌리던 상자가 거꾸로 돌았다

손안에서 물체를 돌리려면 계속 고쳐 쥐어야 한다. Agent는 원기둥부터 시작했다. 손가락 세 개가 물체를 받치고 돌리는 동안 나머지 하나가 떨어져 다음 위치로 옮겨 간다. 다른 볼록한 모양도 돌릴 수 있도록, 원을 그리던 손끝 경로를 물체의 convex hull을 따라가는 경로로 바꿨다. 그러자 상자에서 문제가 생겼다. 뒤쪽 손가락을 떼는 순간 상자가 세 step 만에 0.35 rad(약 20도) 거꾸로 돌았고 동작이 멈췄다.

원인은 단면의 모양에 있었다. 평평한 면을 누르면 힘의 방향이 회전축을 비껴가면서 상자를 돌리는 토크가 생길 수 있다. 단면이 원이면 같은 힘이 회전축을 향하므로 토크가 생기지 않는다. Agent는 마찰 한계 안에서 이 토크를 상쇄하는 접선 방향의 힘을 더했다. 회전이 멈추면 기준이 되는 회전 좌표계를 다시 잡고, 손가락은 모서리를 피해 놓도록 했다. 단면이 원일 때는 세 수정의 효과가 모두 사라지므로 구와 원기둥에서는 전과 똑같이 움직인다. 최종 제어기는 네 가지 모양에 같은 parameter 50개를 쓴다. 고정하기 전에는 random seed를 똑같이 맞춰 후보를 비교하고, 크기가 가장 작은 물체와 가장 큰 물체도 확인했다. [손안 회전 사례, §IV-C][p4]

실행 중에는 물체를 받치는 손가락이 충분할 때만 회전을 진행한다. 닿아 있는 손가락에 누르는 힘을 나누고, 마찰 한계 안에서 돌리는 힘을 더한 뒤, 손끝 힘을 관절 목표로 바꾼다. [완성된 policy][p5]

{% assign rotation = page.figures[2] %}
{% include paper-figure.html figure=rotation lang="ko" %}

## 검증 결과

### 고정한 프로그램을 처음 보는 사례로 시험하면

| 환경과 표본 | 비교 조건 | 성공률 |
| --- | --- | --- |
| 시뮬레이션 · 팔 없는 XHand · 파지 18,200건, 물체 910개 | 코드와 closed-loop PPO. 관측과 훈련용 사례가 같다 | **98.95%**(18,009건)와 96.92%. [Table II][p5] |
| 시뮬레이션 · xArm7–XHand 두 대 · 양팔 들기 10,140건, 물체 507개 | 코드와 closed-loop PPO. 위와 같이 조건을 맞췄다 | **97.19%**(9,855건)와 79.42%. [Table III][p5] |
| 시뮬레이션 · Allegro Hand · 수직축 회전 4,096건, 모양별 1,024건 | 코드와 같은 사례로 학습한 HORA stage-1 policy | 평균 **94.4%**와 68.4%. [Table IV][p7] |
| 시뮬레이션 · Unitree G1 · 동작 추적 200건, 상자 운반 100건 | 시뮬레이터의 전체 상태를 읽는 코드와 SuperMimic | 추적 100%와 96%, 운반 71%와 69%. [Table V][p7] |
| 실물 · xArm7–XHand, RealSense D435 두 대 · 물체 50개, 물체당 최대 세 번 시도 | 비교군 없음 | 물체 50개 중 48개. [§V-E][p8] |

훈련용 사례에서 코드의 성공률은 파지 98.55%, 양팔 들기 96.60%였으니 두 task 모두 시험에서 떨어지지 않았다. PPO도 파지에서는 훈련 96.07%, 시험 96.92%로 성능을 유지했다. 파지 자세를 만들어 open-loop로 실행하는 TROGrasp++는 84.74%였는데, 실행 방식이 달라 저자들이 순위에서 제외했다. 논문에는 PPO를 조정하는 데 쓴 예산도, agent가 쓴 API 비용도 나오지 않는다. 이 표로 비교할 수 있는 것은 완성된 policy의 성능이다. 어느 쪽을 만드는 비용이 적게 드는지는 알 수 없다. [§§V-A–V-B][p5]

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="ko" %}

### 파지 18,200건에서 '처음 보는 물체'의 뜻

저자들은 훈련용 물체와 기하가 똑같은 물체를 시험에서 뺐다. 파지에서는 크기도 기하의 일부다. 그래서 훈련 때 본 모양이라도 크기가 다르면 시험에 남을 수 있다. 이런 경우가 얼마나 되는지는 양팔 들기를 보면 짐작할 수 있다. 양팔 들기에서는 모든 물체의 가장 긴 변을 30 cm로 맞춘 다음 같은 기준으로 걸러 냈고, 원래 20,000건 중 10,140건이 남았다. 파지에서는 18,200건이 남았다. 둘의 차이인 8,060건은 모양은 훈련 때와 같고 크기만 다른 경우로, 파지 시험의 약 44%다(필자의 계산). [시험 집합][p5] 프로젝트 저장소에도 원래의 훈련·시험 분할이 기본 모양 424개를 공유한다고 적혀 있다. [저장소 설명][readme]

따라서 98.95%에는 모양 자체가 새로운 물체와 크기만 새로운 물체가 섞여 있고, 논문은 둘을 나눠 보고하지 않는다. 양팔 들기는 크기만 다른 물체를 뺀 뒤에도 97.19%를 기록했다. 새로운 모양에 통하는지 판단하려면 이 수치가 더 직접적인 근거다.

### 손안 회전의 우위는 어느 모양에서 나왔나

Rotation reward는 HORA에서 가져온 metric으로, 값이 클수록 물체를 원하는 방향으로 많이 돌렸다는 뜻이다.

| 모양, 각 1,024건 | 성공률, 코드 | 성공률, HORA | Rotation reward, 코드 | Rotation reward, HORA |
| --- | --- | --- | --- | --- |
| 구 | **97.8%** | 79.5% | 188.4 | **482.6** |
| 상자 | 93.6% | **94.6%** | 106.9 | **305.3** |
| 원기둥 | 92.7% | **99.5%** | 166.4 | **359.0** |
| 피라미드 | **93.5%** | 0.0% | **143.9** | 88.1 |
| 평균 | **94.4%** | 68.4% | 151.4 | **308.8** |

네 모양의 비중이 같으므로 평균 차이 26.0%p 가운데 23.4%p가 피라미드 하나에서 나온다(필자의 계산). 나머지 세 모양만 평균하면 94.7% 대 91.2%다. 상자와 원기둥에서는 HORA의 성공률이 더 높다. Rotation reward도 구, 상자, 원기둥에서 모두 HORA가 2.2~2.9배 높다. 코드는 물체를 더 오래 쥐고 있었다. 떨어뜨리기까지의 시간을 정규화한 값이 0.99로 HORA의 0.80보다 크다. 대신 관절 토크는 1.36으로 HORA의 0.88보다 많이 썼다. 여러 모양을 안정적으로 쥐고 돌린다는 주장은 이 표로 뒷받침된다. 같은 속도로 돌릴 때 어느 쪽이 나은지는 시험하지 않았다. [Table IV][p7]

비교 조건에도 확인할 점이 있다. PPO와의 비교에서는 관측을 똑같이 맞췄다고 밝혔지만, HORA에 대해서는 사례가 같다고만 적었다. 코드는 물체의 pose와 질량, 마찰, 손끝 접촉력까지 입력으로 받는다. 이 task에서 무엇을 성공으로 쳤는지도 논문에 나오지 않는다. 또 HORA는 [원래 원기둥 물체만으로 학습한 방법][hora]인데, 피라미드까지 포함해 다시 학습할 때 무엇을 조정했는지는 설명이 없다. [실험 설정, §V-C][p5]

### 주된 비교 밖의 결과

휴머노이드 task에서 agent가 만든 것은 실행하는 동안 MuJoCo로 앞으로의 움직임을 계산해 보고 동작을 고르는 제어기였다. 이 제어기는 시뮬레이터의 전체 상태를 읽는데, 실물 로봇에서는 얻을 수 없는 정보다. 저자들이 이 결과를 신경망 policy와의 비교에서 제외한 이유다. 상자 운반에서 앞선 폭은 100건 중 2건이고, 훈련용 사례에서는 SuperMimic이 86.75% 대 69.50%로 앞선다. [§V-D][p8]

실물 실험에는 따로 개발한 프로그램을 썼다. Table II는 팔 없이 손만 움직인 결과라 팔이 닿는 범위는 시험하지 않았다. 실물 xArm7–XHand를 위해서는 agent가 훈련용 사례 10,000건으로 시뮬레이션에서 새 프로그램을 만들었다. Depth 카메라 두 대로 장면을 읽고 SAM 2로 잡을 물체를 분리한다. 프로젝트 페이지의 집계로는 물체 50개 중 45개를 첫 시도에, 47개를 두 번 안에, 48개를 세 번 안에 들었다. 목표는 5 cm 이상 들어 7초 동안 유지하는 것이었지만, 공개된 기록은 더 짧게 끝난 성공 영상도 인정한다. 기록에는 물체마다 영상이 하나씩 있다. 성공한 48개 가운데 40개는 5 cm 위에 6.1~6.9초, 8개는 1.0~4.1초 머문 것으로 적혀 있다. 이 8개는 모두 손을 놓았다가 다시 잡은 뒤 마지막 유지 단계에 들어갔다. [실물 구성, §V-E][p8] · [공개 기록][records]

{% assign hardware = page.figures[4] %}
{% include paper-figure.html figure=hardware lang="ko" %}

저자들은 납작한 물체에서 생긴 point cloud 오류와 무거운 물체의 미끄러짐을 주된 실패 원인으로 꼽았다. 바퀴 달린 양팔 로봇의 들기와 LEAP Hand의 회전은 성공률 없이 시연으로 제시했다. LEAP Hand용 프로그램은 최근 30프레임의 관절 위치와 목표만 읽는다. 물체 pose와 접촉력을 받는 시뮬레이션 Allegro의 성공률을 여기에 그대로 적용할 수는 없다.

## 추가 분석

두 버전을 비교할 때 합계부터 보고 고르지 않고, 장면별로 어디서 실패했는지 맞춰 보는 방식은 다른 개발에도 가져다 쓸 만하다. 두 사례 모두 이렇게 원인을 좁힌 덕분에 그 부분만 고쳐 다시 시험할 수 있었다. 고친 내용은 완성된 코드에서도 확인된다. 문제가 된 손목 자세를 빼는 부분은 [공개된 프로그램의 조건문 하나][lock-code]다.

**한계(저자).** 접촉이 빠르게 바뀌는 동적인 task는 합성한 코드에 여전히 어렵다. 휴머노이드용 프로그램은 실물에서 얻을 수 있는 관측만으로 동작해야 하는 과제가 남아 있다. [§VI][p9]

**한계(필자의 판단).** API 비용 한도에 닿으면 개발을 멈춘다고 했지만 그 한도와 사용한 agent 수는 밝히지 않았다. Task마다 고정된 프로그램 하나의 결과만 있어, 개발을 되풀이했을 때 성능이 얼마나 달라지는지도 알 수 없다.

**확인 제안.** 이미 얻은 파지 결과를, 크기를 맞췄을 때 훈련용 물체와 모양이 같은지에 따라 둘로 나눠 코드와 PPO의 성공률을 각각 계산해 볼 수 있다. 그러면 98.95%가 새로운 모양에서도 유지되는지 알 수 있다.

[p3]: https://arxiv.org/pdf/2612.20951v1#page=3
[p4]: https://arxiv.org/pdf/2612.20951v1#page=4
[p5]: https://arxiv.org/pdf/2612.20951v1#page=5
[p7]: https://arxiv.org/pdf/2612.20951v1#page=7
[p8]: https://arxiv.org/pdf/2612.20951v1#page=8
[p9]: https://arxiv.org/pdf/2612.20951v1#page=9
[grasp-code]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/assets/code/grasp.py#L498-L580
[wrist-code]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/assets/code/grasp.py#L515-L533
[lock-code]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/assets/code/grasp.py#L268-L269
[lift-code]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/assets/code/bimanual.py#L304-L320
[readme]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/README.md?plain=1#L24-L26
[records]: https://github.com/agencodeweb/agencodeweb.github.io/blob/9456f61d1081f2e60c81753dd24bc3f5c7e64c8d/realworld.js#L2712-L2724
[hora]: https://arxiv.org/abs/2210.04887

### 관련 논문

- [GrimoDex가 서로 다른 로봇 손에 조작 기술을 옮기는 방법](/paper/p/2612.28344/)
- [AgentDexSpan이 물체 좌표계에 기술을 저장하는 방식](/paper/p/2612.10606/)
