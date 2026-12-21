---
layout: paper-brief
nav_exclude: true
section: paper
title: "REPEAT: A Real-World Evaluation Platform for Extensive Autonomous Trials"
description: "REPEAT automated 648 resets in 700 real robot insertion trials. See how a sensor and a cone restart the task, and why a failed attempt still needs a person."
paper_id: "arxiv:2612.30665"
permalink: /paper/p/2612.30665/
comment_id: paper-2612.30665
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Johannes Hechtl", "William Hebberd", "Cesar Maximiliano Colmonero Martinez", "Momen Khalil", "Philine Meister", "Philipp Schmitt", "Ioannis Havoutis", "Wolfram Burgard"]
affiliations: ["Siemens Research and Predevelopment", "Department of Computer Science and Artificial Intelligence, University of Technology Nuremberg, Germany", "Oxford Robotics Institute, University of Oxford"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30665v1
aliases: ["REPEAT", "Cube in Hole", "Rubber Band Routing", "Real-Time Chunking", "ARLI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30665v1
summary: "REPEAT turns each successful manipulation into the starting point for another physical trial. A sensor and a cone handled 648 of 700 resets during online training on cube insertion, while 52 failures required human help."
summary_ko: "REPEAT는 로봇이 조작에 성공한 순간부터 다음 실물 시험을 준비한다. 큐브 삽입을 온라인으로 학습한 700회 중 648회는 센서와 원뿔 구조로 자동 reset했고, 실패한 52회에는 사람이 개입했다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.benchmark, contribution.system, contribution.hardware, artifact.benchmark-suite, artifact.evaluation-protocol, repro.environment-spec]
featured_tags: [artifact.evaluation-protocol, armmodel.ur5e, modelname.pi0-5, protocol.automated-scoring, metric.real-robot-success-rate]
conditions:
  - label: "REPEAT · five physical tasks · 200 kinesthetic demonstrations per task"
    source: "§§III–IV, Fig. 2 and §V-A, pp. 3–6"
    tags: [resourcerole.introduced, resourcerole.fine-tuning-source, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.ur5e, eef.parallel-gripper, eefmodel.robotiq-2f-85, scenario.tabletop, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.kinesthetic-teaching, dataunit.trajectory, learning.behavior-cloning, trainstage.fine-tuning, modelname.pi0-5, family.vla, mechanism.flow-matching, cameraview.multi-view, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Cube in Hole · π0.5 Sync · 200 trials · 65.21% · distance sensor under opening"
    source: "§IV-A, §§V-A–B and Table II, pp. 4, 6–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.grasping, task.insertion, object.rigid-object, object.tight-tolerance, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [site.fixture, origin.measured, use.verifier-input]
  - label: "Cube in Hole · π0.5 RTC · 200 trials · 80.42% · distance sensor under opening"
    source: "§IV-A, §§V-A–B and Table II, pp. 4, 6–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.grasping, task.insertion, object.rigid-object, object.tight-tolerance, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [site.fixture, origin.measured, use.verifier-input]
  - label: "Cube Stacking · π0.5 Sync · 500 trials · 83.35% · side-view color test"
    source: "§IV-C, Fig. 3, §§V-A–B and Table II, pp. 4–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.pick-and-place, object.rigid-object, object.occlusion, scenario.multi-stage, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input]
  - label: "Cube Stacking · π0.5 RTC · 500 trials · 82.75% · side-view color test"
    source: "§IV-C, Fig. 3, §§V-A–B and Table II, pp. 4–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.pick-and-place, object.rigid-object, object.occlusion, scenario.multi-stage, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input]
  - label: "Cloth Flattening · π0.5 RTC · 100 trials · 23.04% · overhead coverage"
    source: "§IV-B, §V-B and Table II, pp. 4, 6–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.grasping, object.deformable-object, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Rubber Band Routing · π0.5 RTC · 100 trials · 24.96% · four corner masks"
    source: "§IV-D, Fig. 4, §V-B and Table II, pp. 4–7"
    tags: [evalenv.real-robot, armmodel.ur5e, task.grasping, object.deformable-object, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, use.verifier-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "USB Plugging · π0.5 RTC · first mounted drive on attempt 28"
    source: "§IV-E and §V-B, pp. 5–6, no extended evaluation in Table II"
    tags: [evalenv.real-robot, armmodel.ur5e, armcount.bimanual, task.grasping, task.insertion, object.tight-tolerance, family.vla, modelname.pi0-5, methodrole.baseline, trainstage.fine-tuning, mechanism.flow-matching, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Cube in Hole · π0.5 with ARLI · 648 automatic resets, 52 interventions in 700 training rollouts"
    source: "§V-C and §VI, pp. 6–7, success rate reported separately for the last 100"
    tags: [evalenv.real-robot, armmodel.ur5e, task.insertion, object.rigid-object, object.tight-tolerance, family.vla, modelname.pi0-5, learning.online-rl, trainstage.fine-tuning, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.autonomous-collection, dataunit.episode, protocol.closed-loop-rollout, protocol.automated-scoring, annotation.success-label, statistics.confidence-interval, metric.success-rate, metric.sample-count, metric.intervention-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [site.fixture, origin.measured, use.verifier-input]
figures:
  - image: /paper/p/2612.30665/images/reset-loop.png
    alt:
      en: "The success branch leads to an automatic reset. A failed trial goes through human intervention before rejoining that reset."
      ko: "성공하면 자동 reset으로 이어지고, 실패하면 사람이 개입한 뒤 같은 reset 절차로 합류하는 순서도."
    caption:
      en: "Start at Eval Begin on the right. Follow the arrows from the decision diamond to see which trials can start over without an operator."
      ko: "오른쪽 Eval Begin에서 출발해 마름모에서 갈라지는 두 경로를 따라가면 어떤 경우에 사람이 다시 와야 하는지 보인다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.30665v1#page=3
  - image: /paper/p/2612.30665/images/five-tasks.png
    alt:
      en: "Five frames each of cube stacking, cube insertion, cloth spreading, band routing and USB connection with the UR5e arms."
      ko: "UR5e로 큐브 쌓기와 삽입, 천 펴기, 고무줄 걸기, USB 연결을 수행하는 과정을 각 다섯 장면으로 보여 준다."
    caption:
      en: "Read each row from left to right. In the second row the cube goes into the fixture and reappears to its left. The other rows end with objects that the arms must move again."
      ko: "각 행을 왼쪽부터 읽는다. 둘째 행에서 구조물로 들어간 큐브가 왼쪽으로 다시 나온다. 다른 네 과제에서는 마지막 장면의 물체를 팔로 다시 움직여야 한다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.30665v1#page=5
  - image: /paper/p/2612.30665/images/stack-detector.png
    alt:
      en: "Filtered pink cube and a side view of the tower with the cube contour, center and target rectangle."
      ko: "분홍 큐브만 남긴 영상과 큐브 윤곽, 중심점, 목표 사각형을 함께 표시한 옆면 영상."
    caption:
      en: "Locate the blue center point inside the large green rectangle. The area of the pink region provides a second check against a cube behind the stack."
      ko: "파란 중심점이 큰 초록 사각형 안에 있는지 먼저 본다. 큐브가 탑 뒤에 놓인 경우를 걸러내려면 분홍 영역의 면적도 확인한다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.30665v1#page=5
  - image: /paper/p/2612.30665/images/band-detector.png
    alt:
      en: "A band around four posts beside the color mask and four marked corner regions."
      ko: "네 기둥에 걸린 고무줄과 색상 mask, 네 모서리의 위치 mask를 겹친 결과."
    caption:
      en: "The green filter also picks up background pixels. Only yellow pixels pass both the color and location tests. Check each corner separately."
      ko: "초록색으로 표시한 색상 필터 결과에는 배경도 섞인다. 색과 위치 조건을 모두 만족한 노란 픽셀을 모서리별로 센다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.30665v1#page=6
---

## At a Glance

- **Problem.** Testing whether one robot policy succeeds slightly more often than another can take hundreds of trials. Each time an operator replaces an object, their choice of pose can change the difficulty.
- **Contribution.** REPEAT gives five physical manipulation tasks a way to score each attempt and prepare the next one after success.
- **Novelty.** Each task has a known end state from which a fixture or a prescribed arm motion can generate a variety of new starts. The same procedure serves demonstration collection and evaluation.
- **Evidence.** In 700 real cube insertion trials for online reinforcement learning, the platform reset itself 648 times. Operators intervened 52 times.
- **Limitation.** A failed attempt can leave the object outside the reset mechanism’s reach. On tasks where the policy rarely succeeds, an operator still has to return frequently.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Why a cube on the table can mean success

Look at the second row of Figure 2. A red cube lies in front of a blue fixture. A gripper lifts it over the opening, lowers it and withdraws. In the last frame the cube is back on the table, just to the left of the fixture. A robot that dropped the cube beside the target might leave a similar picture. The event that earns credit happens inside the fixture, between the last two frames. [Fig. 2](https://arxiv.org/pdf/2612.30665v1#page=5) [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

The robot has 30 seconds to find the cube, grasp it and insert it vertically. The opening leaves 0.5 mm of clearance on each side. Even after a good pickup, a small lateral error can catch the cube on the rim. A time-of-flight sensor sits directly below the opening. It measures distance inside the printed structure. When the cube passes in front of the sensor, the reading drops below a calibrated threshold and the evaluator immediately records a success. The paper specifies the location and direction of the test but leaves the numerical threshold to calibration. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

The falling cube hits an internal cone that sends it out toward the base of the fixture. The cone changes where the cube lands without a motor or a second grasp. The next trial begins with the policy looking for the cube again. The sensor has already recorded the previous result by the time the cube is back on the table. The fixture uses two printed parts, an Arduino Nano and the distance sensor. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

If the sensor has registered no passage by 30 seconds, the evaluator records a failure. An operator restores the successful end state so that the same mechanism can generate the next start. That intervention leaves the failed trial on the record. Figure 1 routes the start of an evaluation through the operator too. Both paths lead to the same reset procedure, so the person who retrieves a lost cube does not choose the next pickup location. [Fig. 1 and §§III-B–C](https://arxiv.org/pdf/2612.30665v1#page=3)

### Which observations reach the policy?

The authors used two six-axis UR5e arms, one with a Robotiq 2F-85 parallel gripper and the other with a Robotiq Hand-E. The wrist and fixed overhead Intel RealSense cameras supply 640 × 480 RGB images. The policy also receives the robot’s proprioceptive state. The sensor under the hole supplies the verdict to the evaluator. The observation list includes neither its distance reading nor a tactile or wrist force signal. The authors consider one arm sufficient for the cube tasks, while all reported runs used the two-arm workstation. [§V-A](https://arxiv.org/pdf/2612.30665v1#page=6)

This separation matters when comparing insertion experiments. In [FINEST’s physical Type-C trials with and without wrist feedback](/paper/p/2612.04960/), the part starts in the gripper and the experiment varies what ACT can sense during insertion. In REPEAT a missed pickup and a jam at the rim can both consume the 30 seconds. The binary result alone cannot say which one accounts for a difference between policies. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

### How the other four tasks establish an end state

**Cube Stacking.** The robot has 60 seconds to build a four-cube tower on a fixed base with the pink cube on top. Once the arm returns home, a side camera captures the tower. A color filter isolates the pink region and the evaluator checks whether its center lies in a target box. A cube behind the tower might project into the box, so the evaluator checks its pixel area as well. A pass ends the trial early. An arm sweeps the tower off the base, and perimeter bumpers keep the scattered cubes in reach. [§IV-C](https://arxiv.org/pdf/2612.30665v1#page=4) [Fig. 3](https://arxiv.org/pdf/2612.30665v1#page=5)

{% assign stack = page.figures[2] %}{% include paper-figure.html figure=stack lang="en" %}

**Cloth Flattening.** The robot has 120 seconds to cover a contrasting plate with a crumpled 35 × 35 cm black microfiber cloth. When the arm returns home, an overhead image lets the evaluator segment the cloth by color and measure the fraction of the plate covered. The scoring paragraph requires coverage above 97.5%. The flat cloth gives the reset motion a reliable place to grasp, halfway from the center to a corner. Lifting and releasing it from that point creates a different set of folds each time. [§IV-B](https://arxiv.org/pdf/2612.30665v1#page=4)

**Rubber Band Routing.** The robot stretches a band around four posts within 90 seconds. Once the robot moves away, a color filter picks up the band and parts of the background. The evaluator intersects that result with four masks over the corners and counts matching pixels in each. A band stretched along three sides can produce many matching pixels but still leave a corner empty. All four corners must pass for early success. A taught arm motion then grips the band near a post, lifts it clear and drops it back into the workspace. [§IV-D](https://arxiv.org/pdf/2612.30665v1#page=4) [Fig. 4](https://arxiv.org/pdf/2612.30665v1#page=6)

{% assign band = page.figures[3] %}{% include paper-figure.html figure=band lang="en" %}

**USB Plugging.** One USB-A extension cable leads to a computer and the other to a flash drive. The arms must grasp the connectors and align both position and rotation. The computer has to mount the drive within 60 seconds for the trial to pass. Even a convincing image of two touching plugs leaves that question open. Two holders let the cables slide through while stopping the plugs. The arms can grasp the cables at known points outside the holders and pull them apart to disconnect the drive. [§IV-E](https://arxiv.org/pdf/2612.30665v1#page=5)

### What stays the same across trials?

The reset procedure determines a distribution of starts. Repeating a single pickup pose could reward memorizing one trajectory. A cone that scatters a cube or a grasp that crumples a cloth gives the robot a fresh perception problem on each attempt. The authors use the same mechanism when gathering demonstrations and running the policy. Their strongest comparison is within one workstation. Another lab can choose a different cable or cloth, and its stiffness, texture and geometry can change how it moves. Camera placement and gripper compliance also vary. [§§III-C–D](https://arxiv.org/pdf/2612.30665v1#page=4)

## What the Benchmark Reveals

### When does overlapping predictions with motion help?

For each task a demonstrator physically guided the robot through 200 examples. The authors fine-tuned π₀.₅, a pretrained vision-language-action policy that uses flow matching. At execution time it predicts an action chunk, a sequence of commands the robot can carry out before another prediction is ready. In synchronous mode the policy waits until the current chunk finishes to predict the next one. With Real-Time Chunking (RTC), the next prediction starts while the robot is still moving. Both modes use the same observation types and task-specific scoring rules. The paper leaves the chunk length, precise observation timing and measured delay unspecified. [§V and §V-A](https://arxiv.org/pdf/2612.30665v1#page=6)

The table gives the authors’ reported success rates and 95% Wilson intervals for the physical UR5e setup. The number of evaluation trials varies by task even though the demonstration count was constant. Each reported mode has its own trials. [Table II](https://arxiv.org/pdf/2612.30665v1#page=7) [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6)

| REPEAT task and scoring signal | Trials per reported mode | π₀.₅ Sync | π₀.₅ RTC |
| --- | ---: | ---: | ---: |
| Cube in Hole · distance threshold | 200 | 65.21% ± 6.53% | 80.42% ± 5.42% |
| Cube Stacking · pink cube center and area | 500 | 83.35% ± 3.25% | 82.75% ± 3.29% |
| Cloth Flattening · plate coverage | 100 | Initial tests only | 23.04% ± 8.04% |
| Rubber Band Routing · all four corners | 100 | Initial tests only | 24.96% ± 8.27% |
| USB Plugging · mounted drive | No extended run | Untested | First success on attempt 28 |

On Cube in Hole, RTC led Sync by 15.21 percentage points across 200 trials per mode. On Cube Stacking, RTC trailed Sync by 0.60 points across 500 trials per mode. Both tasks require picking up cubes. Only the first asks the gripper to guide one through a tight opening. The authors suggest that smoother motion could help there. Joint trajectories, contact forces and the stage of each failure would help test that explanation. The two success rates alone leave open whether the difference arose during grasping, alignment or contact. [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6) [Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

Each trial earns one binary verdict. With 200 trials a raw fraction moves in steps of 0.5 percentage points. A displayed value such as 80.42% therefore deserves care. As an illustration, 162 successes out of 200 would give a raw 81% and a 95% Wilson interval with midpoint 80.42% and half-width 5.42 points. This calculation reproduces the displayed pair. The paper gives no raw count for that cell, so the comparison above uses the printed values. [Table II and its caption](https://arxiv.org/pdf/2612.30665v1#page=7)

### What do the missing entries mean?

Table II omits rates below 10%. The authors stopped the synchronous tests on cloth and rubber bands early after poor initial performance. The 100 trials in each column belong to RTC alone. On USB Plugging they describe difficulty picking up and aligning the connectors. They saw one RTC success on the 28th attempt, stopped extended testing and never ran Sync. The number of attempts to a first success answers a different question from the fraction of passes over a fixed trial budget. No comparison between modes is available for those three tasks. [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6) [Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

### How many resets did the operator avoid?

The introduction estimates that distinguishing 90% from 95% success at 5% significance and 80% power takes about 432 trials per policy under its two-proportion approximation. That is 864 opportunities for someone to have to walk back to the robot. The authors report completing 1,000 cube rollouts in under 20 hours of robot operation. A separate training experiment provides an exact count of interventions. [§I](https://arxiv.org/pdf/2612.30665v1#page=1) [§§V-B–C](https://arxiv.org/pdf/2612.30665v1#page=6)

On Cube in Hole the team continued training π₀.₅ online with ARLI, a reinforcement learning method. Across all 700 training rollouts, 648 successful episodes triggered an automatic reset and 52 needed an operator. Compared with resetting after every trial by hand, the operator avoided 648 of 700 resets, or 92.6%. The experiment counts interventions. Converting that fraction into labor hours would require timing both routine resets and the work of recovering from failures. [§V-C](https://arxiv.org/pdf/2612.30665v1#page=6)

The authors report 94.00% ± 4.85% over the last 100 training rollouts, alongside the earlier RTC baseline of 80.42% ± 5.42% over 200 trials. The last 100 belong to the same sequence in which the policy was learning. A fresh evaluation of a fixed final checkpoint would be needed to estimate how reliably it repeats that result. [§V-C and Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

## Further Analysis

For a lab testing a small policy improvement, the most useful part of REPEAT is the way the same fixture determines where the next trial starts even after a human retrieves an object. Recording how each reset began would make that design claim testable. [§III-C](https://arxiv.org/pdf/2612.30665v1#page=3)

**Limitation (authors).** The lower the success rate, the more often an operator must return and the less time the system can run unattended. [§VI](https://arxiv.org/pdf/2612.30665v1#page=7)

**Proposed check.** With one fixed policy, compare the next cube’s landing positions and pickup rates after automatic resets and after operator-assisted recovery, recording elapsed time in both groups.

### Related Papers

- [How PhAIL accounts for differences between physical setups when operators reset the scene](/paper/p/2612.16633/)
- [How PhaseDiag tests whether a policy can finish a simulated lift when it starts just before grasping](/paper/p/2612.08042/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 두 robot policy의 작은 성공률 차이를 구별하려면 수백 번씩 시험해야 한다. 그때마다 사람이 물체를 다시 놓으면 위치와 자세를 고르는 습관에 따라 과제 난도가 달라질 수 있다.
- **기여.** REPEAT는 실물 조작 과제 다섯 가지에서 매 시도를 자동 채점하고, 성공하면 바로 다음 시도를 준비한다.
- **Novelty.** 성공 직후 물체가 어디에 놓일지 알 수 있도록 과제를 설계했다. 그 상태에서 기구나 미리 정한 팔 동작으로 다양한 시작 장면을 만든다. 시연을 수집할 때와 평가할 때 같은 절차를 쓴다.
- **검증.** 실물에서 큐브 삽입을 online reinforcement learning으로 학습한 700회 중 648회는 자동 reset했고 52회에는 사람이 개입했다.
- **한계.** 실패하면 물체가 reset 기구의 작동 범위를 벗어날 수 있다. 성공이 드문 과제에서는 사람이 자주 돌아와야 한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 큐브가 다시 책상 위에 있는데 왜 성공일까

Figure 2의 둘째 행을 따라가 보자. 파란 구조물 앞에 빨간 큐브가 놓여 있다. 그리퍼가 큐브를 집어 구멍 위로 옮긴 다음 아래로 내리고 물러난다. 마지막 사진을 보면 큐브가 다시 책상 위에 있다. 이번에는 구조물 바로 왼쪽이다. 로봇이 구멍 옆에 큐브를 떨어뜨렸어도 비슷한 장면이 나올 수 있다. 성공을 가르는 사건은 마지막 두 장면 사이에 구조물 안에서 일어난다. [Fig. 2](https://arxiv.org/pdf/2612.30665v1#page=5) [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

Cube in Hole에서 로봇은 30초 안에 큐브를 찾아 집고 구멍에 수직으로 넣어야 한다. 큐브와 구멍 사이에는 한쪽에 0.5 mm씩 여유가 있다. 잘 집었더라도 옆으로 조금만 어긋나면 모서리가 입구에 걸린다. 저자들은 3D 프린터로 만든 구조물 안쪽, 구멍 바로 아래에 time-of-flight(ToF) 센서를 달아 거리를 잰다. 큐브가 구멍을 통과하며 센서 앞을 가리면 측정 거리가 미리 보정한 임계값 아래로 내려간다. 이 순간 평가 프로그램이 성공을 기록한다. 논문은 센서의 위치와 판정 방향을 설명했고, 보정에 쓴 임계값의 수치는 제시하지 않았다. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

센서를 지난 큐브는 구조물 안에 있는 원뿔에 부딪힌다. 원뿔의 경사면을 따라 바깥으로 튀어나온 큐브가 구조물 밑동 주변에 떨어진다. 모터를 돌리거나 로봇이 한 번 더 집을 필요 없이 다음 시작 위치가 달라진다. 다음 시도에서 policy는 큐브가 어디에 있는지 다시 찾아야 한다. 큐브가 책상 위로 돌아왔을 때는 이미 직전 시도의 성공을 기록한 뒤다. 이 장치를 만드는 데 쓴 부품은 출력물 두 개와 Arduino Nano, 거리 센서다. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

30초가 지나도 센서가 큐브의 통과를 감지하지 못하면 평가 프로그램은 실패를 기록한다. 사람이 물체를 성공 직후의 상태로 복구하면 같은 기구가 다음 시도의 시작 위치를 정한다. 사람이 도와도 앞선 실패 기록은 그대로 남는다. Figure 1을 보면 평가를 처음 시작할 때도 사람이 개입하는 경로를 거친다. 어느 쪽이든 마지막에는 같은 reset 절차를 거치므로 큐브를 찾아온 사람이 다음에 집을 위치까지 고를 필요가 없다. [Fig. 1과 §§III-B–C](https://arxiv.org/pdf/2612.30665v1#page=3)

### Policy는 어떤 관측을 받나

저자들은 6자유도 UR5e 팔 두 대에 각각 Robotiq 2F-85 평행 그리퍼와 Robotiq Hand-E를 달았다. 손목에 단 Intel RealSense 카메라와 작업대 위에 고정한 RealSense 카메라가 각각 640 × 480 RGB 영상을 보낸다. Policy는 이 두 영상에 더해 로봇 자신의 상태를 담은 proprioception을 받는다. 구멍 아래의 센서는 평가 프로그램에 성공 여부를 알려 준다. 논문에 열거된 policy 관측에는 이 거리값이나 촉각, 손목 힘 신호가 들어 있지 않다. 저자들은 큐브 과제 두 개를 한 팔로도 할 수 있다고 설명했다. 논문에 보고한 결과는 모두 두 팔을 갖춘 작업대에서 얻었다. [§V-A](https://arxiv.org/pdf/2612.30665v1#page=6)

이 구분은 같은 삽입 과제를 비교할 때 중요하다. [FINEST에서 손목 힘 피드백을 켜고 끈 실물 Type-C 실험](/paper/p/2612.04960/)은 부품을 이미 쥔 상태에서 출발해 삽입 도중 ACT에 제공할 관측을 바꾼다. REPEAT에서는 처음에 큐브를 집지 못해도, 잘 집은 뒤 입구에 걸려도 30초를 다 쓸 수 있다. 성공과 실패만 기록한 점수로는 어느 단계에서 두 policy의 차이가 생겼는지 알기 어렵다. [§IV-A](https://arxiv.org/pdf/2612.30665v1#page=4)

### 나머지 네 과제는 성공을 어떻게 알아내고 다시 시작하나

**Cube Stacking.** 고정된 받침 위에 큐브 네 개로 탑을 쌓되 맨 위에는 분홍 큐브가 와야 한다. 제한 시간은 60초다. 로봇이 기본 자세로 돌아오면 옆면 카메라가 탑을 촬영한다. 색상 필터로 분홍 영역을 분리하고 그 중심점이 목표 사각형 안에 드는지 검사한다. 탑 뒤에 놓인 큐브도 영상에서는 이 사각형 안에 들어올 수 있다. 그래서 분홍 영역이 차지하는 픽셀 면적까지 확인한다. 두 조건을 만족하면 일찍 종료하고 팔로 탑을 쓸어 넘어뜨린다. 작업대 둘레의 범퍼가 흩어진 큐브를 팔이 닿는 영역 안에 가둔다. [§IV-C](https://arxiv.org/pdf/2612.30665v1#page=4) [Fig. 3](https://arxiv.org/pdf/2612.30665v1#page=5)

{% assign stack = page.figures[2] %}{% include paper-figure.html figure=stack lang="ko" %}

**Cloth Flattening.** 로봇은 구겨진 35 × 35 cm 검은 극세사 천을 120초 안에 펴서 천과 색이 대비되는 판을 덮어야 한다. 팔이 기본 자세로 돌아오면 위에서 찍은 영상에서 색으로 천을 분리하고 판을 얼마나 덮었는지 계산한다. 원문의 채점 절차는 덮인 면적 비율이 97.5%를 넘으면 성공으로 처리한다. 천이 다 펴지면 다음 시도를 위해 어디를 잡을지 정하기가 쉬워진다. 로봇은 천의 중심과 모서리 한 곳을 이은 선의 중간 지점을 잡는다. 이렇게 한쪽으로 치우친 곳을 잡아 들어 올렸다 놓으면 매번 천이 다르게 구겨진다. [§IV-B](https://arxiv.org/pdf/2612.30665v1#page=4)

**Rubber Band Routing.** 90초 안에 고무줄을 늘려 기둥 네 개에 걸어야 한다. 로봇이 물러나면 위에서 찍은 영상에 색상 필터를 적용한다. Figure 4에서 보듯 이 단계에는 고무줄과 색이 비슷한 배경도 남는다. 평가 프로그램은 필터 결과와 네 모서리를 지정한 위치 mask가 겹치는 픽셀을 모서리마다 센다. 고무줄이 세 변을 따라 길게 늘어나 있으면 전체 픽셀 수가 많아도 한 모서리가 비어 있을 수 있다. 네 곳을 모두 덮어야 성공으로 조기 종료한다. 이어서 미리 가르쳐 둔 동작에 따라 팔이 기둥 하나 근처에서 고무줄을 집고 위로 빼낸 뒤 작업대에 떨어뜨린다. [§IV-D](https://arxiv.org/pdf/2612.30665v1#page=4) [Fig. 4](https://arxiv.org/pdf/2612.30665v1#page=6)

{% assign band = page.figures[3] %}{% include paper-figure.html figure=band lang="ko" %}

**USB Plugging.** USB-A 연장 케이블 하나는 컴퓨터에, 다른 하나는 USB 메모리에 연결해 둔다. 두 팔이 양쪽 커넥터를 집어 위치와 회전 방향을 모두 맞춰야 한다. 영상에서 두 끝이 맞닿아 보여도 연결이 됐는지는 아직 알 수 없다. 60초 안에 컴퓨터가 USB 드라이브를 마운트해야 성공이다. 케이블을 받치는 두 홀더에는 전선이 미끄러져 지나갈 수 있고 플러그는 걸린다. 이 구조 덕분에 팔은 홀더 바깥의 정해진 위치에서 전선을 잡고 양쪽으로 당겨 연결을 끊을 수 있다. [§IV-E](https://arxiv.org/pdf/2612.30665v1#page=5)

### 매번 달라지는 장면에서 무엇을 일정하게 유지하나

Reset 절차가 결정하는 것은 시작 상태의 분포다. 큐브가 매번 같은 위치에 놓이면 하나의 궤적만 외워도 과제를 풀 가능성이 있다. 원뿔이 큐브를 흩어 놓거나 한쪽을 집어 올린 천이 다르게 구겨지면 매번 장면을 다시 파악해야 한다. 저자들은 시연을 수집할 때도, 학습한 policy를 시험할 때도 같은 장치와 절차로 이 변화를 만든다. 비교하기 가장 좋은 조건은 같은 작업대에서 두 policy를 시험할 때다. 다른 연구실에서 구한 케이블이나 천은 강성, 질감, 형상이 달라 같은 동작을 해도 다르게 움직일 수 있다. 카메라 위치와 그리퍼의 유연성도 달라진다. [§§III-C–D](https://arxiv.org/pdf/2612.30665v1#page=4)

## 벤치마크가 보여주는 결과

### 로봇이 움직이는 동안 다음 동작을 예측하면 언제 유리한가

사람이 로봇 팔을 직접 잡고 움직이는 kinesthetic teaching으로 과제마다 시연 200개를 모았다. 저자들은 여러 종류의 로봇 데이터로 사전 학습한 vision-language-action 모델 π₀.₅를 이 시연으로 fine-tuning했다. π₀.₅는 flow matching으로 여러 시점의 명령을 묶은 action chunk를 예측한다. 로봇이 이 명령들을 차례로 실행하는 동안 다음 예측을 언제 시작하느냐가 두 조건의 차이다. 동기 실행인 Sync에서는 현재 chunk의 실행이 끝나야 다음 예측을 시작한다. Real-Time Chunking(RTC)에서는 로봇이 움직이는 동안 다음 chunk를 계산한다. 양쪽 모두 같은 종류의 관측을 받고 과제마다 같은 규칙으로 채점한다. Chunk 길이와 다음 영상을 읽는 정확한 시점, 실제로 측정한 지연 시간은 논문에 나오지 않는다. [§V와 §V-A](https://arxiv.org/pdf/2612.30665v1#page=6)

아래 표는 실물 UR5e 작업대에서 저자들이 보고한 success rate와 95% Wilson 신뢰구간을 옮긴 것이다. 학습용 시연 수는 같지만 평가 시도 수는 과제마다 다르다. 두 방식의 수치가 모두 있는 행은 각 방식에 따로 적용한 시도 수를 표시했다. [Table II](https://arxiv.org/pdf/2612.30665v1#page=7) [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6)

| REPEAT 과제와 판정 신호 | 보고한 방식별 시도 수 | π₀.₅ Sync | π₀.₅ RTC |
| --- | ---: | ---: | ---: |
| Cube in Hole · 거리 임계값 | 200 | 65.21% ± 6.53% | 80.42% ± 5.42% |
| Cube Stacking · 분홍 큐브 중심과 면적 | 500 | 83.35% ± 3.25% | 82.75% ± 3.29% |
| Cloth Flattening · 판을 덮은 면적 비율 | 100 | 초기 시험만 수행 | 23.04% ± 8.04% |
| Rubber Band Routing · 네 모서리 충족 | 100 | 초기 시험만 수행 | 24.96% ± 8.27% |
| USB Plugging · 드라이브 마운트 | 대규모 반복 시험 생략 | 미실시 | 28번째 시도에 첫 성공 |

Cube in Hole은 방식당 200회 시험했고 RTC가 Sync보다 15.21%p 높았다. Cube Stacking은 방식당 500회 시험했고 RTC가 Sync보다 0.60%p 낮았다. 두 과제 모두 큐브를 집지만 첫 과제에서는 그리퍼가 좁은 구멍으로 큐브를 밀어 넣어야 한다. 저자들은 RTC로 동작이 매끄러워지면 이 과정에서 도움이 될 수 있다고 해석했다. 이 설명을 검증하려면 관절 궤적과 접촉력, 실패가 발생한 단계가 필요하다. 두 성공률만으로는 파지, 정렬, 접촉 중 어느 단계에서 차이가 생겼는지 판별하기 어렵다. [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6) [Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

각 시도의 결과는 성공과 실패 둘 중 하나다. 200회라면 성공 횟수를 200으로 나눈 단순 비율은 0.5%p 단위로 움직인다. 그래서 80.42%라는 표기는 주의해서 읽을 필요가 있다. 필자의 계산 예시로 200회 중 162회 성공을 가정하면 단순 비율은 81%이고, 95% Wilson 신뢰구간의 중심은 80.42%, 반폭은 5.42%p가 된다. 이 계산은 표에 적힌 두 수치를 재현한다. 저자들이 이 칸의 실제 성공 횟수를 별도로 밝히지 않았으므로 앞선 비교에서는 표에 인쇄된 수치를 그대로 썼다. [Table II와 표 설명](https://arxiv.org/pdf/2612.30665v1#page=7)

### 표의 빈칸은 무엇을 뜻하나

Table II는 성공률 10% 미만의 결과를 생략한다. 천과 고무줄을 Sync로 시험했을 때는 초기 성적이 낮아 긴 평가를 진행하지 않았다. 두 과제에 표시된 100회는 각각 RTC만의 시도 수다. USB에서는 커넥터를 제대로 집고 정렬하는 데 어려움을 겪었다고 한다. RTC로 28번째 시도에 한 번 성공한 뒤 대규모 반복 시험은 진행하지 않았고 Sync는 시험하지 않았다. 첫 성공까지 걸린 횟수와 미리 정한 횟수만큼 시도했을 때의 성공 비율은 서로 다른 질문에 답한다. 이 세 과제에서는 두 실행 방식의 차이를 정량적으로 비교할 수 없다. [§V-B](https://arxiv.org/pdf/2612.30665v1#page=6) [Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

### 사람이 직접 복구하는 횟수는 얼마나 줄었나

논문 서론은 두 비율을 비교하는 근사식으로 성공률 90%와 95%를 구별하는 데 필요한 표본 수를 구한다. 유의수준 5%, 검정력 80%를 가정하면 policy마다 약 432회가 나온다. 매번 사람이 물체를 다시 놓는다면 두 policy를 시험하는 데만 총 864번 작업대에 돌아가야 한다. 저자들은 큐브 과제에서 로봇을 20시간 미만 가동해 1,000회를 수행했다고 보고했다. 사람이 실제로 몇 번 개입했는지는 별도의 학습 실험에서 집계했다. [§I](https://arxiv.org/pdf/2612.30665v1#page=1) [§§V-B–C](https://arxiv.org/pdf/2612.30665v1#page=6)

연구진은 Cube in Hole에서 강화학습 방법인 ARLI를 적용해 π₀.₅를 온라인으로 추가 학습했다. 학습에 쓴 700회 전체에서 648회는 성공해 자동 reset으로 이어졌고 52회에는 사람이 필요했다. 모든 시도 뒤에 사람이 직접 reset하는 경우와 비교하면 700번 중 648번, 곧 92.6%의 수작업을 덜었다. 여기서 센 단위는 사람이 개입한 횟수다. 절약한 노동 시간으로 환산하려면 평소 물체를 돌려놓는 시간과 실패한 장면을 수습하는 시간을 모두 측정해야 한다. [§V-C](https://arxiv.org/pdf/2612.30665v1#page=6)

저자들은 학습 마지막 100회의 성공률 94.00% ± 4.85%를 앞서 200회 평가한 RTC 기준선 80.42% ± 5.42%와 나란히 제시한다. 마지막 100회도 policy가 학습하던 과정에 포함된다. 학습을 마친 policy가 그 성적을 얼마나 안정적으로 반복하는지 추정하려면 최종 checkpoint를 고정하고 새로 평가해야 한다. [§V-C와 Table II](https://arxiv.org/pdf/2612.30665v1#page=7)

## 추가 분석

작은 성능 차이를 검증하려는 연구실에서 특히 유용한 설계는 사람이 물체를 회수한 뒤에도 같은 기구가 다음 시작 위치를 결정하게 한 점이다. 직전 시도에서 어떤 경로로 reset에 들어왔는지 함께 기록하면 이 설계가 의도대로 작동하는지 검증할 수 있다. [§III-C](https://arxiv.org/pdf/2612.30665v1#page=3)

**한계(저자).** 성공률이 낮을수록 사람이 돌아와야 하는 횟수가 늘고 무인으로 연속 운전할 수 있는 시간도 짧아진다. [§VI](https://arxiv.org/pdf/2612.30665v1#page=7)

**확인 제안.** Policy 하나를 고정하고 자동 reset 뒤와 사람이 복구한 뒤로 나눠 다음 큐브의 착지 위치와 파지 성공률을 비교하면서 두 경우의 소요 시간도 기록해 보자.

### 관련 논문

- [PhAIL이 사람이 초기화한 실물 장면 사이의 난도 차이를 추정에 반영하는 방법](/paper/p/2612.16633/)
- [PhaseDiag가 시뮬레이션에서 파지 직전부터 시작해 물체 들어 올리기를 끝낼 수 있는지 시험하는 방법](/paper/p/2612.08042/)
