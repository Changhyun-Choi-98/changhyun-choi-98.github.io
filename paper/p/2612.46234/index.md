---
layout: paper-brief
nav_exclude: true
section: paper
title: "Recursive Sim-to-Real: Co-Evolving a Simulator and a Policy through Physical Self-Improvement"
description: "RS2R uses a robot’s joint logs to refine key presses. Why did the final simulator predict 21 errors when all 368 presses registered correctly?"
paper_id: "arxiv:2612.46234"
permalink: /paper/p/2612.46234/
comment_id: "paper-2612.46234"
date: 2026-12-31
published_on: 2026-12-29
language: en
comments: true
authors: ["Hanjiang Hu", "Silong Yong", "Cheng Yang", "Menglei Chai", "Spencer Ma", "Bowei Li", "Chen Cao", "Leo Chenghui Li"]
affiliations: ["Persim Labs", "Carnegie Mellon University"]
venue: "Technical Report, December 2026 (arXiv, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46234v1
aliases: ["RS2R", "Recursive Sim-to-Real"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46234v1
  - label: Persim Labs project
    url: https://persimlabs.ai/blog/announcement/#closing-loop
summary: "RS2R revises a simulator from real joint logs and trains the next policy from the best movement the robot has executed. On a 368-press task the robot went from 245 errors to zero, even though the final simulator still predicted 21."
summary_ko: "RS2R은 실제 관절 기록으로 simulator를 고치고, 로봇이 가장 잘 수행한 동작에서 다음 policy 학습을 시작한다. 건반을 368번 눌러야 하는 과제에서 실물 오류가 245건에서 0건으로 줄었지만 최종 simulator는 여전히 21건의 오류를 예측했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.method, contribution.system, artifact.policy, artifact.training-recipe, goal.precision, goal.contact-safety]
featured_tags: [transfer.sim-to-real, transfer.real-to-sim, eef.dexterous-hand, armcount.bimanual, execution.open-loop]
conditions:
  - label: "Canon · retargeting from five camera views and audio-derived event labels"
    source: "§2.1 and Appendix A, pp. 3 and 21"
    tags: [methodrole.proposed-method, datasource.human-video, datasource.human-demonstrations, dataunit.trajectory, cameraview.multi-view, frame.camera-frame, frame.object-frame, action.joint-position]
    sensors:
      - [modality.rgb-d, origin.measured, stage.data-collection]
      - [modality.rgb, origin.measured, stage.data-collection]
      - [modality.audio, origin.measured, stage.data-collection]
  - label: "Turkish March and Jingle Bells · human hand tracking and keyboard events"
    source: "§2.1, Appendix A, pp. 3 and 21"
    tags: [methodrole.proposed-method, datasource.human-video, datasource.human-demonstrations, dataunit.trajectory, cameraview.multi-view, action.joint-position]
    sensors:
      - [cameraview.head-camera, origin.measured, stage.data-collection]
      - [cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.event-stream, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "Safe residual PPO · 54 joints, early Isaac Lab and later MuJoCo training"
    source: "§§2.1–2.3, Algorithm 1, Appendices B–C, Table 6"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, sim.physx, sim.mujoco, learning.online-rl, backbone.mlp, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, object.articulated-object, object.intermittent-contact, action.joint-position, control.position-control, execution.closed-loop, datasource.simulation-data, traincoverage.single-task-training, metric.policy-frequency, repro.hyperparameters, inference.deterministic]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, use.critic-input]
      - [origin.simulated, origin.privileged, use.policy-input, use.critic-input]
  - label: "Frozen trajectory replay · fit contact mechanics and actuator response from hardware logs"
    source: "§§2.4 and 4.1–4.2, Tables 1 and 4, Appendix B"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, transfer.real-to-sim, datasource.real-world-data, collectionmethod.policy-rollouts, dataunit.trajectory, dataquality.calibration, probe.error-analysis, metric.task-score, metric.r2]
    sensors:
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [modality.event-stream, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "RS2R · physical Canon, Turkish March and Jingle Bells with between-run corrections"
    source: "§§2.2–2.4, 3.1–3.2, Tables 2–3, Figs. 3–5 and Appendices D and F"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, family.llm, agent.code-generation, agent.tool-use, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, control.position-control, execution.open-loop, object.articulated-object, object.tight-tolerance, object.intermittent-contact, object.sustained-contact, scenario.long-horizon, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.task-score, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.autonomous-collection, dataunit.trajectory, dataunit.contact-event]
    sensors:
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.data-collection]
      - [modality.event-stream, origin.measured, use.verifier-input, stage.data-collection]
  - label: "Jingle Bells · reuse of Turkish March simulator and network with zeroed output layer"
    source: "§§2.3 and 3.2, pp. 5 and 8"
    tags: [methodrole.proposed-method, evalenv.simulation, transfer.cross-task-transfer, learning.online-rl, backbone.mlp, trainstage.fine-tuning]
  - label: "Code-as-policy direct edits · same physical Canon start and 22 subsequent versions"
    source: "§3.3, Fig. 5, Appendix E"
    tags: [methodrole.baseline, evalenv.real-robot, system.code-as-policy, family.llm, agent.code-generation, action.policy-code, action.joint-position, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, control.position-control, execution.open-loop, protocol.automated-scoring, metric.task-score, probe.matched-baseline]
    sensors:
      - [modality.event-stream, origin.measured, use.verifier-input, stage.data-collection]
  - label: "Second implementation · local Gaussian policy in a simulator fitted to each early test"
    source: "§3.1 and Appendix H, pp. 7 and 24"
    tags: [methodrole.proposed-method, evalenv.simulation, transfer.real-to-sim, learning.online-rl, action.cartesian-delta, frame.object-frame, inference.sampling, datasource.simulation-data]
  - label: "Für Elise · second implementation, one complete hardware run per version"
    source: "§§3.1–3.2, Appendix H, Table 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, family.llm, agent.code-generation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, control.position-control, execution.open-loop, protocol.automated-scoring, metric.task-score, repro.per-trial-results]
    sensors:
      - [modality.event-stream, origin.measured, use.verifier-input, stage.data-collection]
  - label: "Keyboard moved and replaced by hand · physical recovery on three tasks"
    source: "§3.2 and Appendix G, pp. 9 and 24"
    tags: [methodrole.proposed-method, evalenv.real-robot, robust.object-perturbation, robust.recovery-trial, robust.calibration-drift, protocol.automated-scoring, armcount.bimanual, eef.dexterous-hand, execution.open-loop, metric.task-score]
figures:
  - image: /paper/p/2612.46234/images/rs2r-fig2-loop.png
    alt:
      en: "Human hand tracking yields a 54-joint reference. Hardware trials feed new targets to the policy and logs to the simulator."
      ko: "사람 손을 추적해 만든 54관절 reference에서 출발해 실물 시험 결과를 policy 목표와 simulator 보정에 나눠 쓰는 흐름."
    caption:
      en: "Follow the two arrows leaving the robot. A missed press can change a training target immediately. Revising the physics requires replaying the recorded motions at right."
      ko: "가운데 로봇에서 갈라지는 두 화살표를 보자. 놓친 입력으로 왼쪽의 학습 목표를 바꿀 수 있다. 오른쪽에서 물리 모델을 수정할 때는 기록해 둔 동작을 그대로 재생한다."
    locator: "Fig. 2 · p. 3"
    source: https://arxiv.org/pdf/2612.46234v1#page=3
  - image: /paper/p/2612.46234/images/rs2r-fig5-versions.png
    alt:
      en: "Errors on Canon before and after the shared 48-error version, with gray squares for direct edits and green circles for RS2R."
      ko: "Canon에서 오류 48건인 공통 버전을 기준으로 직접 수정은 회색 사각형, RS2R은 초록 원으로 표시한 실물 오류 수."
    caption:
      en: "The dashed line marks the shared start. Hollow markers count as tested versions too. Only the first 22 subsequent versions of each method appear here. RS2R reached zero later."
      ko: "점선이 두 방법의 공통 출발점이다. 속이 빈 점도 시험한 버전으로 센다. 점선 오른쪽에는 각 방법의 다음 22개 버전까지만 나오며 RS2R은 이 구간이 끝난 뒤에 오류 0건을 달성했다."
    locator: "Fig. 5 · p. 11"
    source: https://arxiv.org/pdf/2612.46234v1#page=11
---

## At a Glance

- **Problem.** A simulated fingertip can just clear its neighbor while the real finger catches the adjacent key.
- **Contribution.** Recursive Sim-to-Real (RS2R) fits the simulator to the motions the robot actually makes, then trains again from its best physical result.
- **Novelty.** The team holds the physics fixed while learning joint corrections and holds the recorded motions fixed while revising the physics.
- **Evidence.** From 48 errors on the same two-handed task, direct edits reached 38. RS2R reached 31 within the same span of tested versions and later reached zero.
- **Limitation.** Each hardware run follows a fixed trajectory. A missed press can change the next attempt only.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why pressing harder would miss the point

At 29 and 32 seconds in the Turkish March task, a robot repeatedly missed two targets. The same gaps survived changes that fixed hundreds of other presses. As the wrist rose, the right thumb sat 9 mm in front of a black key. Driving the thumb farther down would still send it toward the wrong spot. The authors fixed the two misses by changing which fingers handled that passage. How did they find a problem this specific in a 45-second motion involving 54 joints? [Fig. 4b](https://arxiv.org/pdf/2612.46234v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.46234v1#page=13)

The electronic keyboard records when each key activates and releases. These MIDI events tell the team **what registered**. The arm and hand controllers record the movement that produced each event. A comparison with the commanded movement tells them **where to look** for a cause. A missing event can mean a shallow press, a lateral miss or a key that never rose far enough to register the next press. Each diagnosis calls for a different correction. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6)

### From a human hand to a reference the robot can follow

For this task six head-mounted cameras and four stationary cameras recorded the demonstration at 30 frames per second. A tracker gives 21 points in 3D per hand. The authors alternate between aligning the camera frame to the keyboard and assigning fingertips to active keys by distance. The keyboard supplies the timing. At each target instant the geometry must put a plausible fingertip on the key that actually registered. [§2.1](https://arxiv.org/pdf/2612.46234v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.46234v1#page=21)

A learned inverse kinematics controller first moves the two seven-joint arms so their wrists follow the human palms. With those arms fixed, the team optimizes 20 joints on each five-finger hand. The assigned finger should reach the required depth while idle fingers stay clear and the overall pose remains close to the demonstration. Filtering, joint limits and collision checks yield a reference with one row per time step and 54 joint positions per row. An early finger assignment can still be wrong for the robot, as the thumb example shows.

### What the policy can see in simulation

The simulator starts from robot description files and 61 hinged keys. A key triggers above one angle and becomes available for another press below a second threshold. The authors began with PhysX in Isaac Lab at 240 Hz and later moved the scene to MuJoCo-Warp at 2,400 Hz. Slow and fast probe motions showed that a white key triggers at about 3.15 degrees, equivalent to 8 mm at the front edge. A fingertip's contact point matters even when its vertical travel is known. [Table 1](https://arxiv.org/pdf/2612.46234v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.46234v1#page=21)

The main implementation learns a **residual**, a small correction to each reference angle. Every 1/60 second the actor and critic receive the same 652 values. The lookahead lets the arm begin moving before the target key becomes due. [Table 6](https://arxiv.org/pdf/2612.46234v1#page=22)

| Input to the two networks | Values |
| --- | --- |
| Joint error, velocity and current reference | 54 each |
| Change in reference at 1, 3 and 6 frames ahead | 3 × 54 |
| Ten fingertip positions and each key's angle relative to its trigger | 30 + 61 |
| Target key states at those three future frames | 3 × 61 |
| Previous action | 54 |

Both networks have four hidden layers of 1,024, 512, 256 and 128 units with ELU activations. The actor can adjust each arm joint by up to 0.12 rad and each finger joint by up to 0.45 rad. The system filters the correction, adds it to the reference and limits speed and acceleration to produce joint position commands at 240 Hz. [Eq. 1](https://arxiv.org/pdf/2612.46234v1#page=4) · [§2.3](https://arxiv.org/pdf/2612.46234v1#page=5)

Training uses proximal policy optimization (PPO) on five-second episodes starting at random frames in 1,024 simulated environments. Correct timing, sustained presses and tracking earn reward. Missed presses, unexpected activations, partial pushes on idle keys and late releases cost reward. The authors vary the keyboard position by a few millimeters during training. They can also ask for extra clearance at a particular target when the real hand repeatedly falls short.

A separate cost covers each constraint, such as excessive finger current. Once per PPO iteration the algorithm adds half the difference between measured average cost and its limit to the corresponding multiplier, then clips the multiplier. Exceeding the limit increases the penalty subtracted from reward until that multiplier reaches its cap. An idle little finger that curled into a key led to a new limit on idle finger speed. An average cost constraint can still allow a single bad command. [Eq. 5](https://arxiv.org/pdf/2612.46234v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.46234v1#page=22)

### The moment feedback changes hands

The robot cannot sense key angles. To prepare a hardware run, the team executes the policy once in the nominal simulator with exploration turned off and saves the entire sequence of joint targets. A check against the CAD models screens for unintended contact. Joint limits and a simulated tracking check can also block an export. On the robot, position controllers follow the accepted command sequence. The learned network gets no fresh observations during that run. [Algorithm 1](https://arxiv.org/pdf/2612.46234v1#page=5) · [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7)

A guard can interrupt motion on excessive tracking error, current, temperature or stale telemetry. An interrupted trial contributes data for fitting and receives no task score. After a complete run the arms park and the keys return on their own. Coding agents manage training, operation and monitoring in separate sessions. Only the operator session can move the robot. Humans set goals, authorized operations and repaired hardware. [§2.2](https://arxiv.org/pdf/2612.46234v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=23)

The team logs arm joints at 500 Hz and finger positions and currents at about 100 Hz. When progress stalls, two replays of the same attempt help locate an error. Driving the simulated joints through the **measured angles** bypasses actuator tracking and tests contact geometry and key mechanics. Replaying **the commands** also tests the drive response. The real arms lag by 24–40 ms. A discrepancy that appears only on the second replay gives a reason to inspect that lag. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.46234v1#page=21)

The team keeps the recorded trajectories fixed while testing a new simulator. Can it predict the counts, identify recurring failures and rank real attempts correctly? One more accurate arm model lost that last ability, so the team discarded it. If no candidate helps, the measured shortfall can instead change a training target. Hardware logs influence which behavior to keep and where to train next. The PPO updates themselves use simulated experience.

### Returning to the two misses

On Turkish March the team made the best real trajectory the new reference and zeroed the actor's output layer. The first residual then leaves that behavior intact. By accepted version 18 the robot made 38 errors. No subsequent RL checkpoint improved on it. For the remaining misses the team used forward kinematics on measured joints to locate each fingertip relative to the keys. [§3.2](https://arxiv.org/pdf/2612.46234v1#page=8) · [§§4.2–4.3](https://arxiv.org/pdf/2612.46234v1#page=12)

The right thumb was landing 9 mm in front of the black key, so the team changed the finger assignment in that interval. Local edits ramp in and out smoothly around a failure. Each revised trajectory faces the same safety checks and full physical test as a policy export. The team kept the original pace throughout. By accepted version 34 the robot registered all 368 targets without an extra activation in each of three complete runs. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.46234v1#page=8) · [Thumb diagnosis](https://arxiv.org/pdf/2612.46234v1#page=13)

## Evidence

### What counts as one error?

The authors designed four tasks for the same two arms and electronic keyboard. The scorer pairs an observed event with at most one target on the same key. The allowable time difference is the smaller of 150 ms and 45% of the gap to the nearest target for that key and hand. For example, a 200 ms gap gives a 90 ms tolerance. A press on the wrong key can leave both an unmatched target and an unmatched event, costing two errors. Dividing the error count by the target count would give a misleading picture of accuracy. [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=22)

| Physical task | Errors per complete run across stages | Accepted versions through first zero |
| --- | --- | --- |
| Canon · RS2R | 48 at the shared start, 4 after residual RL, 0 after local edits | 19 |
| Turkish March · RS2R | 245 at the start, 131 after reference changes, 38 after RL, 0 after edits | 34 |
| Jingle Bells · RS2R | 145 at the start, 37 after reference changes, 17 after RL, 0 after edits | 8 |
| Für Elise · separate implementation | 93 at the start, 21 with RL and local edits, then 5, 1 and 0 | 5 |

The first three rows normally use the worst of the first three complete runs of each version. The first Turkish March version ran once. An accepted version must improve the running best, and the count includes the starting version. In the method description, Eq. 4 uses the mean to define the anchor. Appendix D specifies the worst run for the reported acceptance decisions. [Eq. 4](https://arxiv.org/pdf/2612.46234v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.46234v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=22)

The fourth row uses one run per version. This implementation inherited the calibrated platform and safety system. Its small policy adjusted fingertip position and timing near missed targets. The second version combined 10 RL edits with 150 local edits. A simulator fitted to the first run recognized 80 of its 93 errors but just one of the next run's 21. Fitting yesterday's failures can give a poor forecast even one revision ahead. [Appendix H and Table 7](https://arxiv.org/pdf/2612.46234v1#page=24)

### Why start the comparison at 48 errors?

On Canon the coding agents had already improved a physical trajectory by direct editing. At the common starting point the robot made 42, 40 and 48 errors. Both methods could now modify the same movement. The baseline continued changing its program directly on hardware. RS2R also had a simulator fitted from those earlier baseline logs. [§3.3](https://arxiv.org/pdf/2612.46234v1#page=10) · [Appendix E](https://arxiv.org/pdf/2612.46234v1#page=23)

The first 13 RS2R versions failed to beat 48. Nearly nine in ten misses involved the two thumbs and the right index finger. New targets for those fingers and small variations in keyboard position brought the next two versions to 34 and 31 errors in the same simulator. Across the first 22 versions tested after the common start, the best counts were 31 for RS2R and 38 for direct editing. The RS2R result of zero came later. [§3.2](https://arxiv.org/pdf/2612.46234v1#page=8) · [Fig. 5](https://arxiv.org/pdf/2612.46234v1#page=11)

{% assign comparison = page.figures[1] %}
{% include paper-figure.html figure=comparison lang="en" %}

Figure 5 includes rejected versions. Three plotted points have fewer than three completed runs. The baseline agents could accept small regressions for safety or override their rule. Their best version scored 36, 37 and 38, then 40 on replay. Work stopped after a later hardware fault. The authors leave open how far continued editing could have gone. [Fig. 5 and discussion](https://arxiv.org/pdf/2612.46234v1#page=11) · [Appendix E](https://arxiv.org/pdf/2612.46234v1#page=23)

On Canon, RS2R kept the original reference and resumed from the best checkpoint. Late in training it froze earlier policies and learned corrections only in short windows. Local edits finished the job. The scoring reference also changed from 271 to 269 targets for the last iteration after the team removed a human slip. Through iteration 16 the scorer ignored unmatched events near labels removed from the audio transcription. These details matter when comparing the endpoints or estimating the work behind 19 accepted versions. The authors report roughly seven to eight versions played per accepted version on Canon and Turkish March. [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7) · [Appendices C–D](https://arxiv.org/pdf/2612.46234v1#page=22) · [Trial counts](https://arxiv.org/pdf/2612.46234v1#page=23)

### Can the simulator choose a better motion?

On the same 15 recorded Canon runs the robot averaged 53 errors. Partial calibration brought the simulated mean from 163 down to 95. Yet Spearman rank correlation fell from 0.88 to −0.30. A model closer to the average had become worse at telling which motion to try. A more complete fit reached 0.93 on 17 versions and 0.90 on repeat runs of those same versions. Some runs contributed to fitting. [Table 4](https://arxiv.org/pdf/2612.46234v1#page=12)

On 172 recorded Turkish March versions a refit raised rank correlation from 0.30 to 0.84. Restrict the set to versions with fewer than 30 real errors and it drops to 0.35. Even the final fit predicted 21 errors for the successful trajectory. The authors trace many false alarms to light contact with a neighboring key that never activated on hardware. That is exactly where a robot trial can overturn the simulator's judgment. [§§4.1–4.3](https://arxiv.org/pdf/2612.46234v1#page=12)

## Further Analysis

For repeated contact tasks, I would keep the two replays and test how well the simulator ranks the few candidates that could actually replace the current best. The authors point out that each task followed one development path, with reference, constraints and physics changing together, so the contribution of each change remains uncertain. [Study limitations](https://arxiv.org/pdf/2612.46234v1#page=13)

**Proposed check.** Freeze the reference and training targets at the same checkpoint, give the old and revised simulators equal training budgets, then compare their candidate rankings on fresh robot runs under one scoring rule.

### Related Papers

- [How PyRUA-Dex lets a frozen two-hand program react to live contact during execution](/paper/p/2611.33144/)
- [How Narcissus replays motor commands to track a placement error back to the grasp](/paper/p/2612.26114/)
- [How Act, Observe, Evolve tests old and new control programs against both versions of a rope model](/paper/p/2612.28265/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Simulation에서 옆 건반을 아슬아슬하게 비켜 간 손끝이 실물에서는 그 건반까지 누를 수 있다.
- **기여.** Recursive Sim-to-Real(RS2R)은 로봇이 실제로 한 동작에 맞춰 simulator를 고치고 실물에서 가장 잘된 동작을 출발점으로 삼아 다시 학습한다.
- **Novelty.** 관절 움직임을 학습할 때는 물리 모델을 고정하고, 물리 모델을 고칠 때는 로봇이 실행한 궤적을 고정한다.
- **검증.** 같은 양손 과제에서 오류 48건으로 출발했다. 같은 수의 버전을 시험하는 동안 직접 수정은 최저 38건, RS2R은 31건을 기록했다. RS2R은 이후 0건에 도달했다.
- **한계.** 실물 로봇은 정해진 궤적을 따라간다. 한 번 놓친 입력을 보고 동작을 고칠 기회는 다음 시도에 온다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 엄지로 더 깊이 누르면 해결될까

Turkish March 과제에서 로봇은 29초와 32초에 눌러야 하는 건반을 번번이 놓쳤다. 다른 오류를 수백 건 줄이는 동안에도 두 자리는 그대로 남았다. 손목이 올라갈 때 오른손 엄지가 검은건반보다 9 mm 앞에 있었다. 이 위치에서 엄지를 더 깊이 내려 봐야 여전히 건반 앞을 누르게 된다. 저자들은 그 구간에서 건반을 담당할 손가락을 바꿔 두 오류를 해결했다. 54개 관절이 45초 동안 움직인 기록에서 어떻게 여기까지 원인을 좁혔을까? [Fig. 4b](https://arxiv.org/pdf/2612.46234v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.46234v1#page=13)

전자 건반은 각 키가 눌리고 풀린 시점을 MIDI event로 기록한다. 이 기록을 보면 **어떤 입력이 들어왔는지** 안다. 팔과 손의 controller에는 그때 관절이 실제로 어떻게 움직였는지가 남는다. 여기에 관절 명령을 나란히 놓으면 **어디서 원인을 찾을지** 정할 수 있다. 같은 누락이라도 너무 얕게 눌렀을 수 있고, 손끝이 옆으로 빗나갔을 수도 있다. 연달아 누르는 키가 충분히 올라오지 않아 다음 입력을 받지 못한 경우도 있다. 세 경우 모두 고쳐야 할 동작이 다르다. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6)

### 사람의 손동작을 로봇의 기준 궤적으로 옮기기

이 과제에서는 머리에 단 카메라 6대와 고정 카메라 4대로 초당 30프레임씩 시범을 촬영했다. Hand tracking으로 손마다 3D 관절점 21개를 얻는다. 저자들은 카메라 좌표계를 건반에 정렬하고, 손끝에서 각 키까지의 거리를 기준으로 누가 어느 키를 담당할지 배정하는 두 과정을 번갈아 수행한다. 눌린 시점은 건반에서 읽는다. 그 시점의 손끝 위치가 실제로 입력이 들어온 키 위에 놓여야 좌표 정렬과 손가락 배정이 서로 맞는다. [§2.1](https://arxiv.org/pdf/2612.46234v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.46234v1#page=21)

먼저 학습해 둔 inverse kinematics controller가 사람의 손바닥을 따라 로봇 손목을 움직이는 데 필요한 양팔 관절각을 구한다. 팔은 각각 7자유도다. 팔 궤적을 고정한 뒤 양손에서 각각 손가락 다섯 개의 관절 20개를 최적화한다. 담당 손가락은 목표 깊이까지 누르고, 쉬는 손가락은 건반과 간격을 유지하면서 전체 손 모양은 시범에 가깝게 둔다. Filtering과 관절 한계 적용, 충돌 검사를 마치면 시점마다 54개 관절의 목표 위치를 담은 reference trajectory가 생긴다. 엄지 사례처럼 처음에 고른 손가락이 로봇에는 잘 맞지 않을 수 있다.

### Simulation에서 policy가 볼 수 있는 정보

로봇의 관절과 링크를 기술한 URDF에 회전축을 중심으로 움직이는 키 61개를 더해 simulator를 만든다. 키가 일정 각도 이상 내려가면 입력이 들어온다. 다시 입력을 받으려면 눌린 각도가 별도의 기준 아래로 줄어야 한다. 처음에는 Isaac Lab에서 PhysX를 240 Hz로 돌렸고 이후 같은 장면을 MuJoCo-Warp로 옮겨 2,400 Hz로 돌렸다. 실제 키를 천천히 또는 빠르게 눌러 보니 흰건반은 약 3.15도에서 작동했다. 앞쪽 끝에서 잰 이동 거리로는 8 mm다. 같은 깊이까지 손끝을 내려도 회전축에서 얼마나 떨어진 지점을 누르느냐에 따라 키가 돌아간 각도가 달라진다. [Table 1](https://arxiv.org/pdf/2612.46234v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.46234v1#page=21)

첫 번째 구현에서 policy가 출력하는 **residual**은 reference의 관절각마다 더할 작은 보정값이다. 1초에 60번 actor와 critic이 같은 입력값 652개를 읽는다. 앞으로 몇 프레임에 걸쳐 어느 키를 눌러야 하고 reference가 어떻게 달라지는지 미리 주면 목표 시점 전에 팔을 움직이기 시작할 수 있다. [Table 6](https://arxiv.org/pdf/2612.46234v1#page=22)

| 두 network가 받는 입력 | 값의 개수 |
| --- | --- |
| 관절 오차, 속도, 현재 reference | 각각 54 |
| 1, 3, 6프레임 뒤의 reference 변화량 | 3 × 54 |
| 열 손끝의 3D 위치와 각 키가 작동 각도에서 얼마나 떨어져 있는지 | 30 + 61 |
| 같은 세 미래 시점의 목표 키 상태 | 3 × 61 |
| 직전 action | 54 |

두 network 모두 hidden layer가 네 개인 MLP다. 차례로 1,024, 512, 256, 128개 unit을 쓰고 activation은 ELU다. Actor가 바꿀 수 있는 관절각은 팔에서 최대 0.12 rad, 손가락에서 최대 0.45 rad다. 이 보정값을 low-pass filter에 통과시켜 reference에 더하고 속도와 가속도를 제한해 240 Hz의 관절 위치 명령을 만든다. [Eq. 1](https://arxiv.org/pdf/2612.46234v1#page=4) · [§2.3](https://arxiv.org/pdf/2612.46234v1#page=5)

학습은 1,024개 simulation 환경에서 임의의 프레임부터 5초씩 실행하며 proximal policy optimization(PPO)으로 진행한다. 제때 누르고, 누른 상태를 유지하고, reference를 잘 따라가면 reward를 준다. 입력을 놓치거나 엉뚱한 키를 작동시키거나 쉬어야 할 키를 일부 누르거나 늦게 떼면 감점한다. 학습 중에는 건반 위치도 몇 mm씩 바꾼다. 실물에서 특정 위치에 갈 때마다 필요한 간격을 확보하지 못한다면 그 자리에서만 여유를 더 두도록 목표를 고칠 수 있다.

손가락 전류가 지나치게 커지는 상황처럼 제약마다 별도 cost가 있다. PPO를 한 번 갱신할 때마다 평균 cost에서 허용치를 뺀 값의 절반을 해당 제약의 가중치에 더하고 범위를 제한한다. 허용치를 계속 넘으면 상한에 닿을 때까지 가중치가 커져 reward에서 차감하는 양도 늘어난다. 실제로 쉬던 새끼손가락이 말려 들어가 키에 끼인 뒤에는 쉬는 손가락의 속도 제한도 추가했다. 평균 cost가 낮아도 특정 순간에 위험한 명령이 나올 수 있어 실행 전 검사가 따로 필요하다. [Eq. 5](https://arxiv.org/pdf/2612.46234v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.46234v1#page=22)

### 실물로 옮기는 순간 feedback은 어디로 가나

로봇은 키의 각도를 읽을 수 없다. 실물 시험을 준비할 때는 물리 파라미터를 기준값에 두고 탐색을 끈 채 simulator에서 policy를 한 번 끝까지 실행해 관절 목표값 전체를 저장한다. CAD 모델로 의도하지 않은 접촉을 검사한다. 관절 한계를 벗어나거나 simulation에서 추종 오차가 지나치게 커도 후보가 탈락한다. 실물에서는 position controller가 검사를 통과한 궤적을 따라간다. 이때 학습한 network에는 새 관측이 들어가지 않는다. [Algorithm 1](https://arxiv.org/pdf/2612.46234v1#page=5) · [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7)

추종 오차, 전류, 온도가 허용치를 넘거나 상태 정보가 제때 갱신되지 않으면 guard가 동작을 멈춘다. 중단한 시도도 simulator 보정에는 쓰지만 과제 점수에서는 제외한다. 완주한 뒤 팔은 대기 자세로 돌아가고 키는 저절로 올라온다. Coding agent는 학습과 장비 운용, 절차 감시를 별도 세션에서 맡았다. 그중 장비 운용 세션만 로봇을 움직일 수 있다. 사람은 목표 설정과 승인, 장비 수리를 맡았다. [§2.2](https://arxiv.org/pdf/2612.46234v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=23)

팔 관절은 500 Hz, 손가락 위치와 전류는 약 100 Hz로 기록한다. 개선이 멈추면 같은 시도를 두 가지 방법으로 재생한다. **실측 관절각**으로 simulator 속 관절을 움직이면 명령을 따라가는 과정이 빠져 접촉 형상과 키의 물성을 살펴볼 수 있다. **관절 명령**을 재생하면 구동기가 어떻게 반응했는지까지 검증한다. 실물 팔은 명령보다 24~40 ms 늦었다. 두 번째 재생에서만 오차가 나타난다면 이 지연을 먼저 확인할 근거가 생긴다. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.46234v1#page=21)

새 simulator를 시험할 때는 실행했던 궤적들을 고정한다. 오류 개수가 맞는지, 반복해서 놓치는 입력을 짚어내는지, 어떤 궤적이 실물에서 더 나았는지 순서를 맞히는지 본다. 팔 움직임 자체를 더 정확하게 모사한 모델도 전체 궤적의 순위를 틀려 탈락했다. 마땅한 후보가 없으면 실물에서 모자란 만큼을 학습 목표에 반영할 수 있다. 실물 기록은 어떤 동작을 채택하고 다음에 어디를 집중해서 학습할지 결정하는 데 쓰며, PPO를 갱신하는 경험은 simulation에서 얻는다.

### 두 번의 누락으로 돌아가면

Turkish March에서는 실물에서 가장 잘된 궤적을 새 reference로 삼고 actor의 출력층을 0으로 초기화했다. 첫 residual이 0이므로 이미 잘하는 동작을 그대로 두고 학습을 다시 시작할 수 있다. 채택한 18번째 버전에서 오류가 38건까지 줄었다. 이후 어떤 RL checkpoint도 이 기록을 깨지 못했다. 남은 누락은 실측 관절각에 forward kinematics를 적용해 각 손끝이 건반 어디에 있었는지 추적했다. [§3.2](https://arxiv.org/pdf/2612.46234v1#page=8) · [§§4.2–4.3](https://arxiv.org/pdf/2612.46234v1#page=12)

오른손 엄지가 검은건반보다 9 mm 앞에 내려와 저자들은 그 구간의 담당 손가락을 바꿨다. 국소 수정은 실패가 발생한 짧은 구간의 양 끝에서 보정량을 서서히 늘리고 줄여 주변 동작과 이어 준다. 수정한 궤적도 policy에서 뽑은 후보와 같은 안전 검사를 거쳐 실물에서 처음부터 끝까지 실행한다. 과제 진행 속도는 계속 유지했다. 채택한 34번째 버전에서는 세 번의 완주 모두 목표 입력 368개를 빠짐없이 기록했고 불필요한 입력도 없었다. [§2.4](https://arxiv.org/pdf/2612.46234v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.46234v1#page=8) · [엄지 위치 분석](https://arxiv.org/pdf/2612.46234v1#page=13)

## 검증 결과

### 오류 한 건을 어떻게 세나

저자들은 같은 양팔 로봇과 전자 건반을 쓰는 과제 네 개를 구성했다. 채점기는 같은 키의 실측 event와 목표를 일대일로 대응시킨다. 허용 시간차는 150 ms와 같은 손으로 같은 키를 누르는 가장 가까운 목표까지 시간 간격의 45% 중 작은 값이다. 예를 들어 간격이 200 ms이면 앞뒤로 90 ms까지 허용한다. 잘못된 키를 한 번 누르면 짝을 못 찾은 목표 한 개와 예상 밖의 입력 한 개가 남아 오류 두 건이 될 수 있다. 목표 수로 오류 수를 나눠 그대로 오답률로 읽으면 안 되는 이유다. [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=22)

| 실물 과제 | 단계별 완주 1회당 오류 수 | 첫 0건까지 채택한 버전 수 |
| --- | --- | --- |
| Canon · RS2R | 공통 출발점 48건, residual RL 후 4건, 국소 수정 후 0건 | 19 |
| Turkish March · RS2R | 초기 245건, reference 수정 후 131건, RL 후 38건, 국소 수정 후 0건 | 34 |
| Jingle Bells · RS2R | 초기 145건, reference 수정 후 37건, RL 후 17건, 국소 수정 후 0건 | 8 |
| Für Elise · 별도 구현 | 초기 93건, RL과 국소 수정 후 21건, 이후 5건, 1건, 0건 | 5 |

위 세 행에서는 원칙적으로 버전마다 처음 세 번 완주한 기록 중 오류가 가장 많은 값을 쓴다. Turkish March의 첫 버전은 한 번만 실행했다. 기존 최저 기록을 깬 버전을 채택하며 출발점도 한 번으로 센다. 논문에서 다음 학습의 출발점인 anchor를 정의하는 식 4에는 평균값이 나오지만, 실제 결과의 채택 기준은 부록 D에서 세 번 중 최악값으로 명시했다. [Eq. 4](https://arxiv.org/pdf/2612.46234v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.46234v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.46234v1#page=22)

네 번째 행은 모든 버전을 한 번씩만 실행했다. 이 구현은 이미 보정한 장비 모델과 안전 시스템을 이어받았다. 작은 policy가 오류 근처에서 손끝 위치와 시점을 조정했다. 두 번째 버전에는 RL이 찾은 수정 10개와 국소 수정 150개가 함께 들어갔다. 첫 실행에 맞춘 simulator는 그 실행의 오류 93건 중 80건을 찾아냈지만 다음 버전의 오류 21건 중에서는 단 한 건만 짚었다. 한 번 전의 실패를 잘 설명하는 모델도 바로 다음 수정의 결과를 예측하기는 어려웠다. [Appendix H와 Table 7](https://arxiv.org/pdf/2612.46234v1#page=24)

### 왜 48건부터 비교했나

Canon에서 coding agent는 실물 궤적을 직접 고쳐 이미 상당수의 오류를 줄인 상태였다. 비교를 시작한 버전에서 로봇은 세 번에 걸쳐 42건, 40건, 48건의 오류를 냈다. 이 동작을 양쪽에 똑같이 주었다. Baseline은 계속 실물에서 프로그램을 직접 고쳤다. RS2R은 baseline이 그전에 남긴 기록으로 맞춰 둔 simulator도 활용했다. [§3.3](https://arxiv.org/pdf/2612.46234v1#page=10) · [Appendix E](https://arxiv.org/pdf/2612.46234v1#page=23)

RS2R은 첫 13개 버전에서 한 번도 오류를 48건 아래로 줄이지 못했다. 누락의 90% 가까이가 양손 엄지와 오른손 검지에 몰렸다. Simulator는 그대로 두고 이 손가락들의 목표를 새로 정한 뒤 건반 위치에 작은 변화를 주며 학습하자 다음 두 버전의 오류는 34건과 31건으로 줄었다. 공통 출발점 이후 각 방법이 시험한 첫 22개 버전에서 최저 오류는 RS2R이 31건, 직접 수정이 38건이었다. RS2R이 0건을 달성한 시점은 그 뒤다. [§3.2](https://arxiv.org/pdf/2612.46234v1#page=8) · [Fig. 5](https://arxiv.org/pdf/2612.46234v1#page=11)

{% assign comparison = page.figures[1] %}
{% include paper-figure.html figure=comparison lang="ko" %}

Fig. 5에는 기각된 버전도 모두 나온다. 그중 세 점은 완주 기록이 세 번 미만이다. Baseline을 운영한 agent는 안전 여유가 늘면 오류가 조금 많아져도 채택할 수 있었고, 자체 규칙을 예외적으로 뒤집기도 했다. 가장 나았던 버전의 오류는 36건, 37건, 38건이었고 나중에 재실행했을 때는 40건이었다. 이후 장비 고장으로 실험이 끝났다. 저자들도 직접 수정을 계속했다면 어디까지 줄일 수 있었을지는 열어 둔다. [Fig. 5와 결과 해석](https://arxiv.org/pdf/2612.46234v1#page=11) · [Appendix E](https://arxiv.org/pdf/2612.46234v1#page=23)

Canon에서 RS2R은 처음의 reference를 유지하고 실물에서 가장 나았던 checkpoint부터 학습을 재개했다. 후반에는 기존 policy들을 고정한 채 짧은 구간 안에서만 보정 동작을 학습했고 마지막 오류는 국소 수정으로 없앴다. 채점 기준에도 변화가 있었다. 사람의 실수를 제거하면서 마지막 버전의 목표가 271개에서 269개로 줄었다. 16번째 채택 버전까지는 녹음에서 추출한 입력 목록을 정제하면서 지운 label 근처에 짝이 없는 event가 있어도 세지 않았다. 시작점과 종점을 비교하거나 채택 19회에 든 비용을 짐작하려면 이 조건들을 함께 봐야 한다. 저자들에 따르면 Canon과 Turkish March에서는 한 버전을 채택할 때 대략 7~8개 버전을 실물에서 시험했다. [§3.1](https://arxiv.org/pdf/2612.46234v1#page=7) · [Appendices C–D](https://arxiv.org/pdf/2612.46234v1#page=22) · [시험 횟수](https://arxiv.org/pdf/2612.46234v1#page=23)

### 더 나은 동작을 simulator가 골라낼 수 있나

Canon의 같은 실물 실행 기록 15개에서 오류는 평균 53건이었다. 물리 모델의 일부를 보정하자 simulation의 평균 예측은 163건에서 95건으로 실측값에 가까워졌다. 그런데 두 결과의 순서가 얼마나 일치하는지 나타내는 Spearman 순위 상관계수는 0.88에서 −0.30으로 떨어졌다. 평균은 더 잘 맞히면서도 어느 동작을 먼저 시험할지 고르기는 오히려 어려워졌다. 보정 범위를 확대한 뒤에는 17개 버전에서 0.93, 같은 버전들을 다시 실행한 기록에서 0.90이 나왔다. 일부 기록은 모델을 맞추는 데도 썼다. [Table 4](https://arxiv.org/pdf/2612.46234v1#page=12)

Turkish March에서는 같은 172개 버전을 재생했을 때 재보정으로 순위 상관계수가 0.30에서 0.84로 올랐다. 실물 오류가 30건 미만인 후보만 남기면 0.35로 내려간다. 최종 모델조차 실물에서 성공한 궤적에 오류가 21건 있을 것으로 예측했다. 저자들은 실물에서는 옆 건반을 가볍게 스치고 지나간 접촉을 simulator가 작동으로 판정한 경우가 많았다고 설명한다. 후보가 이 정도로 정교해지면 실물 시험에서 simulator의 판단이 뒤집힐 수 있다. [§§4.1–4.3](https://arxiv.org/pdf/2612.46234v1#page=12)

## 추가 분석

필자라면 접촉을 반복하는 다른 과제에서도 실측값과 명령을 따로 재생하고, 현재 최고 기록을 깰 만한 후보들 사이에서 simulator가 순위를 얼마나 잘 맞히는지 보겠다. 저자들도 각 과제에서 reference, 제약, 물리 모델을 함께 바꾸며 한 경로만 따라갔기 때문에 각 수정이 얼마나 기여했는지는 분리하기 어렵다고 밝힌다. [연구의 한계](https://arxiv.org/pdf/2612.46234v1#page=13)

**확인 제안.** 같은 checkpoint에서 reference와 학습 목표를 고정하고 보정 전후의 simulator에 같은 학습 예산을 준 뒤, 각 모델이 매긴 후보 순위를 동일한 채점 규칙으로 새로 얻은 실물 결과와 비교해 보자.

### 관련 논문

- [PyRUA-Dex에서 고정한 양손 제어 프로그램이 실행 중 접촉 정보에 반응하는 방식](/paper/p/2611.33144/)
- [Narcissus가 모터 명령을 재생해 물체를 놓은 위치의 오차를 파지 단계까지 추적한 사례](/paper/p/2612.26114/)
- [Act, Observe, Evolve가 수정 전후의 제어 프로그램을 두 버전의 밧줄 모델에 교차 적용한 실험](/paper/p/2612.28265/)
