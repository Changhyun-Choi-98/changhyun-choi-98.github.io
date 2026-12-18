---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Thinking Faster: Direct Control vs Code as Policy vs PPO in Fast Dynamics'
description: "Can an LLM steer a cycling humanoid? In simulation it failed nine real-time rides, yet its Python controllers finished 122 of 126 rides within the practice range."
paper_id: arxiv:2612.06920
permalink: /paper/p/2612.06920/
comment_id: paper-2612.06920
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Sam Padilla
affiliations:
  - By Crux
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06920v1
aliases: [Thinking Faster]
resource_links:
  - label: Project
    url: https://by-crux.github.io/thinking-faster/
  - label: Code
    url: https://github.com/By-Crux/thinking-faster
  - label: Ride logs
    url: https://storage.googleapis.com/bycrux-gallery-public/research/thinking-faster/logs/README.txt
summary: On a simulated Unitree G1 riding a bicycle slalom, Claude Opus 5.5 choosing joint targets every 50 ms finished 5/9 first-attempt rides
  with the simulation frozen between steps, and 0/9 each with 3 s per step and in real time. Python controllers the same model wrote and practiced
  finished 122/126 held-out rides inside the practice range against 95/126 for PPO, a gap that comes from the one setup where two of three
  PPO seeds failed.
summary_ko: Simulation의 Unitree G1이 자전거로 slalom을 달리는 task에서, 50 ms마다 joint target을 고르는 Claude Opus 5.5는 step 사이에 simulation을 멈추면 first-attempt ride 9회 중 5회를
  완주했고 3 s per step과 real time에서는 각각 0/9였다. 같은 모델이 쓰고 연습한 Python controller는 practice range 안의 held-out ride에서 122/126, PPO는 95/126을 완주했는데, 이 차이는 PPO
  seed 3개 중 2개가 실패한 setup 하나에서 나왔다.
paper_format: analysis
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-learning, contribution.empirical-analysis, artifact.evaluation-protocol,
  goal.control-responsiveness, goal.sample-efficiency, release.open-code, release.training-code, release.evaluation-code, release.open-data, release.demo-video,
  access.public-download, repro.per-trial-results, repro.environment-spec]
featured_tags: [system.code-as-policy, robust.latency-shift, learning.online-rl, metric.simulation-success-rate]
conditions:
  - label: "Direct control · Claude Opus 5.5 · time frozen · 5/9 first-attempt rides"
    source: "Fig. 2, Section V-A and Table 7"
    tags: [family.llm, modelscope.foundation-model, trainstage.training-free, agent.tool-use, exposure.zero-shot, probe.controlled-ablation,
      evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, action.joint-position, control.position-control,
      execution.closed-loop, modality.proprioception, modality.language, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &contact_flags
      - [signal.contact-binary, origin.simulated, use.policy-input]
  - label: "Direct control · Claude Opus 5.5 · 3 s per step · 0/9 first-attempt rides"
    source: "Fig. 2, Section V-A and Table 7"
    tags: [family.llm, modelscope.foundation-model, trainstage.training-free, agent.tool-use, exposure.zero-shot, probe.controlled-ablation,
      robust.latency-shift, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, action.joint-position,
      control.position-control, execution.closed-loop, modality.proprioception, modality.language, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *contact_flags
  - label: "Direct control · Claude Opus 5.5 · real time · 0/9 first-attempt rides"
    source: "Fig. 2, Fig. 3, Section V-A and Table 7"
    tags: [family.llm, modelscope.foundation-model, trainstage.training-free, agent.tool-use, exposure.zero-shot, probe.controlled-ablation,
      robust.latency-shift, metric.latency, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion,
      action.joint-position, control.position-control, execution.closed-loop, modality.proprioception, modality.language, protocol.closed-loop-rollout,
      metric.success-rate]
    sensors: *contact_flags
  - label: "Code as policy · Claude Opus 5.5 controllers · held-out rides inside the practice range · 122/126"
    source: "Table 3 and Table 8"
    tags: [family.llm, modelscope.foundation-model, trainstage.training-free, system.code-as-policy, agent.code-generation, agent.tool-use,
      action.policy-code, action.joint-position, control.position-control, execution.closed-loop, modality.proprioception, evalenv.simulation,
      sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, exposure.held-out, exposure.in-distribution, robust.force-perturbation,
      probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors: *contact_flags
  - label: "Code as policy · Claude Opus 5.5 controllers · held-out rides beyond the practice range · 67/126"
    source: "Table 3 and Table 4"
    tags: [family.llm, trainstage.training-free, system.code-as-policy, agent.code-generation, action.policy-code, action.joint-position,
      evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, exposure.held-out, exposure.out-of-distribution,
      robust.force-perturbation, probe.stress-test, probe.error-analysis, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *contact_flags
  - label: "PPO · 256×2 MLP, three seeds per setup · held-out rides inside the practice range · 95/126"
    source: "Table 3 and Table 9"
    tags: [methodrole.baseline, learning.online-rl, backbone.mlp, traincoverage.single-task-training, envframework.gymnasium, action.joint-position,
      control.position-control, execution.closed-loop, modality.proprioception, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1,
      task.locomotion, exposure.held-out, exposure.in-distribution, robust.force-perturbation, probe.matched-baseline, statistics.multiple-seeds,
      protocol.closed-loop-rollout, metric.success-rate, metric.sample-count, metric.training-time]
    sensors: *contact_flags
  - label: "PPO · three seeds per setup · held-out rides beyond the practice range · 55/126"
    source: "Table 3 and Table 4"
    tags: [methodrole.baseline, learning.online-rl, backbone.mlp, action.joint-position, evalenv.simulation, sim.mujoco, embodiment.humanoid,
      armmodel.unitree-g1, task.locomotion, exposure.held-out, exposure.out-of-distribution, robust.force-perturbation, probe.stress-test,
      probe.error-analysis, probe.matched-baseline, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *contact_flags
  - label: "PPO training outcomes · two free e-bike seeds circle gate 2 · every free pedaling policy ratchets the cranks"
    source: "Section V-D, Fig. 6, Fig. 7 and Table 9"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, sim.mujoco, armmodel.unitree-g1, auditoutcome.failure-mode, probe.error-analysis,
      statistics.multiple-seeds]
  - label: "Side checks · Claude Fable 5.2 and GPT 6.2 Astra · single runs, reported apart"
    source: "Section V-G, Table 7 and Table 8"
    tags: [family.llm, modelscope.foundation-model, trainstage.training-free, system.code-as-policy, agent.code-generation, evalenv.simulation,
      sim.mujoco, armmodel.unitree-g1, exposure.held-out, metric.success-rate]
figures:
  - image: /paper/p/2612.06920/images/thinking-faster-task-setups.png
    alt:
      en: Top view of the slalom course and the simulated Unitree G1 on the bicycle in the three setups
      ko: 위에서 본 slalom course와 세 setup에서 자전거에 탄 simulation Unitree G1
    caption:
      en: Panel (a) is the course from above. Follow the travel arrow through three offset gates to the finish at 40 m. Panels (b)–(d) are the
        three setups. Orange marks where the robot is held to the bike, which is the grips in every setup, the pelvis and feet on the bolted
        e-bike, and the clipped-in pedals in free pedaling.
      ko: (a)는 위에서 본 course다. travel 화살표를 따라 좌우로 어긋난 gate 3개를 지나 40 m의 finish까지 간다. (b)–(d)는 세 setup이다. 주황색은 로봇이 자전거에 고정된 곳으로, 모든 setup의 grip, bolted
        e-bike의 pelvis와 발, free pedaling의 clip으로 고정한 pedal이다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.06920v1#page=4
  - image: /paper/p/2612.06920/images/thinking-faster-clock-grid.png
    alt:
      en: Grid of every first direct-control ride by clock and setup
      ko: Clock과 setup별로 나눈 direct control의 모든 first ride
    caption:
      en: Rows are the three clocks and columns the three setups. A filled mark finished, a ring did not, and a dot inside a ring finished only
        on the session's restart. The three marks under "Opus 5.5, scored" in each cell are the scored rides. The marks beside them are single-ride
        side checks.
      ko: 행은 세 clock, 열은 세 setup이다. 채워진 원은 완주, 빈 원은 실패, 빈 원 안의 점은 같은 session의 restart에서만 완주한 ride다. 각 cell에서 "Opus 5.5, scored" 아래 세 개가 평가 대상 ride이고, 옆의
        표시는 1회짜리 side check다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06920v1#page=6
  - image: /paper/p/2612.06920/images/thinking-faster-heldout-scores.png
    alt:
      en: Held-out test rides finished out of 14 per session or seed, inside and beyond the practice range, for the three setups
      ko: 세 setup에서 session·seed별로 practice range 안과 밖의 held-out test ride 14개 중 완주한 수
    caption:
      en: Each mark is one session or seed scored on 14 test rides, and the y-axis is rides finished. Within each Inside or Beyond group, compare
        the Claude Opus 5.5 sessions with the grey PPO seeds. On the free e-bike two PPO seeds sit at 0 on both sides. The hollow diamond on
        free pedaling is the PPO seed trained with a pedaling hint. The orange triangle and teal square in the middle are the single Fable 5.2
        and GPT 6.2 Astra side-check sessions, which are not in the totals.
      ko: 표시 하나가 test ride 14개로 평가한 session 또는 seed 하나이고, y축은 완주한 ride 수다. Inside와 Beyond 각각에서 Claude Opus 5.5 session과 회색 PPO seed를 비교한다. Free e-bike에서는
        PPO seed 2개가 양쪽 모두 0에 있다. Free pedaling의 빈 마름모는 pedaling hint로 학습한 PPO seed다. 가운데의 주황색 삼각형과
        청록색 사각형은 1회짜리 Fable 5.2와 GPT 6.2 Astra side-check session이고 합계에 들어가지 않는다.
    locator: Fig. 8
    source: https://arxiv.org/pdf/2612.06920v1#page=10
---

## At a Glance

- **Problem.** Two reasons are given for why LLMs do not control machines at the motor command level. A fast machine needs a command every few tens of milliseconds while a frontier model takes seconds to minutes (speed), and the model may not know the dynamics however long it thinks (grounding). Earlier direct-control work paused the simulator during inference or ran at minutes per episode, and none held the model fixed while changing only the time it was given.
- **Contribution.** A simulation-only study by a single author. A simulated Unitree G1 humanoid rides a bicycle through a 40 m slalom, and three riders are compared: an LLM choosing joint targets every 50 ms (direct control), a Python controller the same LLM wrote and practiced (code as policy), and a PPO policy.
- **Novelty.** In direct control the model, prompt and task stay fixed and only the simulation clock changes (time frozen, 3 s per step, real time). Code as policy and PPO share one practice range and are scored on the same 28 held-out rides, 14 inside that range and 14 beyond it.
- **Evidence.** Claude Opus 5.5 finished 5/9 first-attempt rides with time frozen, 0/9 with 3 s per step and 0/9 in real time. Its controllers finished 122/126 held-out rides inside the practice range against 95/126 for PPO, and 67/126 against 55/126 beyond it. The whole inside-range gap is the free e-bike setup (39/42 vs 12/42), where two of three PPO seeds finished no test ride.
- **Limitation.** One simulated robot, bike and course, without the sensor noise or actuator delay of a real robot. Each cell has three runs. PPO is a single recipe, and its free pedaling total includes a seed trained with a pedaling hint.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

**Two explanations, one variable each.** If speed is the obstacle, a model given unlimited time per step should be able to ride. If grounding is the obstacle, more time will not help and the model needs experience of the dynamics. The study tests the first by changing only the simulation clock while one model chooses every joint target (Arm 1, direct control). It tests the second by letting the same model write a controller and practice it on full rides (Arm 2, code as policy), and compares that controller with a PPO policy trained on the same conditions (Arm 3). Everything runs in simulation, on a task the author built for this study. [Section I](https://arxiv.org/pdf/2612.06920v1#page=1)

**What every rider observes and commands.** The interface below is the same in all three arms. Only Arm 3's network writes its joint targets as offsets from a riding pose. [Section III](https://arxiv.org/pdf/2612.06920v1#page=2) · [Listing 1](https://arxiv.org/pdf/2612.06920v1#page=14)

| Item | What the paper specifies |
| --- | --- |
| Simulator and robot | The MuJoCo 3.16.0 physics simulator with the MuJoCo Menagerie model of the Unitree G1 humanoid: 1.3 m, 33 kg, 29 actuated joints. No real robot is used. |
| Course | A 40 m slalom. Gates stand 10, 20 and 30 m ahead, offset 2.5 m left, right and left, each two solid posts 3 m apart, followed by a finish arch. A ride starts upright, rolling straight at 3 m/s. |
| Observation | A numeric state from the simulator. The paper describes no camera input to the rider during a ride. The prompts name lean and steer (positive to the right), distance and bearing to the next gate, torso tilt and spin relative to the heading, an `[angle, speed]` pair per joint, and yes/no flags for sitting on the saddle, each foot on its pedal, each hand on its grip and touching a post. Free pedaling adds crank angle and cadence. Units are rad, m and m/s. The full field list is not printed in the paper. |
| Action | A target angle for any of the 29 joints, tracked by a position servo with the real G1's torque limit, plus a throttle of 0–6 m/s on the e-bikes. One command every 50 ms (20 Hz). Joints left out keep their targets. The bike has no steering motor. Servo gains and the physics timestep are not specified in the paper. |
| End of a ride | Finish: every gate in order, then the finish arch. Fall: the bike leans past about 46°, the robot touches the ground, or on the free setups its hips rise about 25 cm off the saddle or its torso tips past 60°. Timeout: 40 s of simulated time. The outcome is read from the ride itself, and the paper describes no human intervention during a ride. |

The same course is ridden in three setups of rising difficulty (Fig. 1). On the **bolted e-bike** the pelvis, feet and hands are fixed to the bike and a rear hub motor drives the wheel, so the rider sets a throttle and steers. On the **free e-bike** the robot stays on the saddle only by weight and friction, and a hand lets go when pulled harder than about 100 N. In **free pedaling** there is no motor. The feet are clipped to the pedals and the legs turn the cranks, which drive the rear wheel through a chain and a freewheel.

**One ride, three riders.** Follow a ride on the bolted e-bike through each arm.

*Arm 1, direct control.* Claude Opus 5.5 at its highest reasoning effort runs in a Claude Code session with two tools and no shell or web access. `observe` returns the state. `step` sets targets for the joints the model names and the throttle, advances the simulation 50 ms and returns the new state. The prompt tells it to start with `observe`, keep calling `step` until the ride ends, and then write a few sentences on what it tried. The model cannot run code, keep notes, reset the simulation or see an earlier ride, so every ride is a first attempt. Between clock conditions the prompt changes in one sentence of its Time section and, in real time, in the description of `step`. Each of the 3 setups × 3 clocks has three rides, 27 scored rides in all. [Section IV-A](https://arxiv.org/pdf/2612.06920v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.06920v1#page=14)

| Clock | What the simulation does while the model thinks | Bolted e-bike rides |
| --- | --- | --- |
| Time frozen | Paused between calls. It moves only when `step` is called. | Ride 1 finished at 14.25 s of simulated time, about 285 `step` calls (our arithmetic), which took the model 32 minutes. |
| 3 s per step | A `step` moves it 50 ms at once. If 3 s pass without a new `step`, it moves 50 ms with the last targets held, and again every 3 s. | The three rides ended at 5.3 s (hit a post after one gate), 2.55 s and 4.0 s (fell). |
| Real time | It starts at the model's first call and advances 50 ms every 50 ms. Joints hold the last targets. `step` sets targets without moving it. | All three fell at 2.55 s before any `step` arrived. |

With time frozen only, a ride that falls is restarted once in the same session. The restart is a secondary measure and never replaces the first ride. Ride results are in [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18).

*Arm 2, code as policy.* Here the model's thinking happens between rides and its code runs inside the control loop. The simulation runs only during a practice ride, so the model's thinking is not timed. [Section IV-B](https://arxiv.org/pdf/2612.06920v1#page=3) · [Listing 2](https://arxiv.org/pdf/2612.06920v1#page=15)

1. **Write.** In a fresh session the same model writes `control(state)` in `controller.py`. The function returns a target angle in rad for each joint it names and a throttle in m/s. The model is given each joint's range and torque limit and an example state, but no link lengths and no simulator or model files. Each ride starts a fresh Python 3.14 process with the standard library, numpy, scipy and matplotlib, so module-level variables reset every ride.
2. **Practice.** `run_attempt` runs the current controller for one full ride under conditions the model picks inside the practice range. Each attempt leaves a summary, a log with one line per 50 ms step (the state, the bike's position, whether the targets were applied on time, and the compute time) and the controller's own printout. `read_attempt` shows still frames of a past ride and `run_python` runs the model's analysis scripts. The model then edits the code. No weights change in this arm. What the practice rides update is the code.
3. **Stop.** The session ends when the model calls `submit`, after 30 practice rides, or after 6 hours. If the rides run out, the code the last ride ran is scored.
4. **Rules.** The sandbox has no network. The prompt forbids simulators, model predictive control and hand-written rollouts of the bike's dynamics. Fitting a simple relationship such as a gain to the logs is allowed.
5. **Ride.** The controller then rides with no model present. The simulation calls it with the current state 20 times a second in real time. If a call takes longer than 50 ms, a step passes with the previous targets for every 50 ms it runs over. If it raises an error or takes more than 10 s, the joints hold their last targets until the ride ends.

For example, Opus's first session on the bolted e-bike submitted after 19 practice rides (15 of them finished) and 43 minutes. Its 213-line controller finished the plain test ride in 12.0 s with no late step, and 14/14 test rides inside the practice range and 11/14 beyond it. Three sessions per setup are scored. [Table 8](https://arxiv.org/pdf/2612.06920v1#page=18)

*Arm 3, PPO.* PPO (proximal policy optimisation) is a reinforcement learning algorithm that updates a policy network from the reward its own rides collect. [Section IV-C](https://arxiv.org/pdf/2612.06920v1#page=4)

1. **Policy.** A feedforward network with two hidden layers of 256 units. It sees the same state plus the course and outputs an offset from the riding pose for each joint, and a throttle.
2. **Training.** Stable-Baselines3 PPO runs 64 rides at once and updates on 8,192 decisions at a time. Every training ride draws a shove, a backpack and a tyre grip uniformly from the practice range, with the shove landing between 0.5 and 13 s. The reward pays for progress toward the next gate and for passing gates and the finish, and penalises falling, touching a post, letting go of the bike and jerky actions. Budgets are 12M decisions on the bolted e-bike, 50M on the free e-bike and 100M on free pedaling, with three seeds per setup. Reward weights and optimiser hyperparameters are not printed in the paper.
3. **Ride.** The final policy of each run, with its weights fixed, rides the same 28 test rides. Whether these rides are clocked in real time as Arm 2's are, and how long the network takes per step, is not specified in the paper.
4. **Free pedaling ladder.** Two seeds train plainly. A seed has learned to pedal if its final policy finishes the plain ride with a net forward share of crank turns (forward minus backward turns, divided by their sum) of at least 0.5. If either passes, a third plain seed follows. If both fail, one more seed is trained with a small extra reward for leg targets that follow a pedal stroke solved by hand. That hinted policy counts in every PPO total.

For example, seed 1 on the bolted e-bike trained for 3.0 hours on a 64-vCPU cloud machine and finished the plain test ride in 7.65 s, and 14/14 test rides inside the practice range and 10/14 beyond it. [Table 9](https://arxiv.org/pdf/2612.06920v1#page=19)

**Shared practice range and held-out rides.** A ride can be made harder with a 0.1 s sideways shove on the torso, a backpack or lower tyre grip. Arms 2 and 3 may practice only inside a fixed range of these and are scored on 28 rides they never see. Riders are not told a ride's conditions. [Table 1](https://arxiv.org/pdf/2612.06920v1#page=4)

| Disturbance | Practice range | Test rides inside (14) | Test rides beyond (14) |
| --- | --- | --- | --- |
| Shove, either side | up to 150 N, any time | 50 N at 5 s; 100 and 150 N at 2 and 5 s | 200 and 300 N at 2 and 5 s |
| Backpack | 0 to 8 kg | 4 and 8 kg | 12 and 16 kg |
| Tyre grip | 0.8 to 1.5 (1.5 is dry) | 0.8 | 0.6 and 0.5 |
| Combined | any mix | none | 200 N, 12 kg and grip 0.6 together |
| Plain ride | yes | 1 | none |

Every shove is tested from both sides, so the 14 inside rides are 10 shoves, 2 backpacks, 1 low-grip ride and the plain ride, and the 14 beyond are 8 shoves, 2 backpacks, 2 low-grip rides and 2 combined rides ([Fig. 9](https://arxiv.org/pdf/2612.06920v1#page=19)). Each controller or policy rides each of the 28 test rides once. The simulation is deterministic. Three sessions or seeds per setup give 42 rides per setup on each side of the range, 126 across the three setups. The metric is the number of rides finished.

**Freeze and side checks.** Code and prompts were frozen on 23 November 2026, before any scored run. Two things changed afterwards. A launcher was added for GPT 6.2 Astra's code-as-policy side check. The test of whether a PPO seed learned to pedal was tightened on 25 November from finishing the plain ride to also turning the cranks in full circles, after the author watched a checkpoint at 44M decisions rock the cranks back and forth. The paper states that this change is not blind to the data. Single runs with Claude Fable 5.2, GPT 6.2 Astra and Opus at low effort are reported apart and never pooled with the scored runs. [Sections IV-D and IV-E](https://arxiv.org/pdf/2612.06920v1#page=5)

## Findings

Every number below is a count of rides finished in the MuJoCo simulation on the author's slalom task. There is no real-robot or offline evaluation.

**1. Direct control: the clock decides on the e-bikes.** Claude Opus 5.5, first-attempt rides finished, three per cell. [Fig. 2](https://arxiv.org/pdf/2612.06920v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18)

| Clock | Bolted e-bike | Free e-bike | Free pedaling | Total |
| --- | --- | --- | --- | --- |
| Time frozen | 3/3 | 2/3 | 0/3 | **5/9** |
| 3 s per step | 0/3 | 0/3 | 0/3 | **0/9** |
| Real time | 0/3 | 0/3 | 0/3 | **0/9** |

{% assign clock_figure = page.figures[1] %}
{% include paper-figure.html figure=clock_figure lang="en" %}

In real time the model never got an action in. In all nine rides its first call was `observe`, made after 5.7 to 283 s of thinking. That call started the clock, and the bike fell on its own 2.2 to 2.55 s later. With 3 s per step the best ride passed one gate, and the rides ended between 2.15 and 7.55 s. With time frozen, the five finished rides took 14.25 to 16.55 s of simulated time and 32 to 43 minutes of model time each. [Section V-A](https://arxiv.org/pdf/2612.06920v1#page=5)

Free pedaling is the exception. With unlimited time per step Opus fell or came off the bike within 4.5 s in all three rides, and its three restarts ended at 6.35 to 7.8 s. So on the two e-bike setups (5/6 frozen, 0/12 with a running clock, from the table above) the clock alone separates finishing from falling, and on free pedaling time was not enough. [Section V-B](https://arxiv.org/pdf/2612.06920v1#page=5)

**2. Code as policy and PPO on the same held-out rides.** Rides finished of 42 per setup, with per-session or per-seed counts of 14 in brackets. [Table 3](https://arxiv.org/pdf/2612.06920v1#page=7)

| Setup | Code, inside | PPO, inside | Code, beyond | PPO, beyond |
| --- | --- | --- | --- | --- |
| Bolted e-bike | 42 (14, 14, 14) | 42 (14, 14, 14) | 32 (11, 10, 11) | 29 (10, 11, 8) |
| Free e-bike | 39 (12, 14, 13) | 12 (0, 12, 0) | 13 (5, 4, 4) | 5 (0, 5, 0) |
| Free pedaling | 41 (13, 14, 14) | 41 (14, 13, 14) | 22 (4, 8, 10) | 21 (8, 2, 11) |
| Total of 126 | **122** | **95** | **67** | **55** |

{% assign score_figure = page.figures[2] %}
{% include paper-figure.html figure=score_figure lang="en" %}

- **Where the gap comes from.** Inside the practice range the 27-ride difference (122 vs 95) is entirely the free e-bike row. The other two setups tie at 42 vs 42 and 41 vs 41. On the free e-bike, PPO seeds 1 and 3 learned to stay upright and pass the first gate and then circled the second. In 50M decisions each finished exactly one training ride, and their final policies finished none of the 28 test rides. Seed 2 scored 12/14 inside and 5/14 beyond, next to 12, 14 and 13 inside for the three controllers. So the two failed seeds put 28 zeros into each PPO total. The seven PPO policies that did learn finished 95 of their 98 inside rides and 55 of their 98 beyond, against 122/126 and 67/126 for the nine controllers (our arithmetic from Table 3). Without the free e-bike row the beyond-range counts are 54/84 vs 50/84 (our sum of the other two rows). [Section V-D](https://arxiv.org/pdf/2612.06920v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.06920v1#page=19)
- **Free pedaling.** The 41 vs 41 tie hides how the bike is driven. All three controllers pedal in full circles, with 9.8, 10.3 and 9.0 forward crank turns on the plain ride and none backward. All three PPO policies rock the cranks back and forth (4.0 turns forward and 4.1 backward, 1.8 and 1.6, and 2.6 and 2.6 for the hinted seed). The freewheel passes each forward push to the wheel and lets each backward swing slip, so the bike still moves. The reward allows this because it pays for progress and never asks for full circles. The PPO total includes the hinted seed (14 inside, 11 beyond). [Fig. 7](https://arxiv.org/pdf/2612.06920v1#page=9)
- **How the controllers got there.** The nine sessions took 41 to 75 minutes and 19 to 30 practice rides, about 5,200 to 8,000 decisions, against 12M to 100M for PPO. Six sessions submitted and three used all 30 rides. No control step ran late on any test ride. Five of the nine controllers, including all three for free pedaling, compute hand and foot positions from G1 link offsets that the model wrote from memory, without opening a model file. The pedaling controllers use them for inverse kinematics, and each still failed its first practice ride and first finished on rides 2 to 4. [Section V-C](https://arxiv.org/pdf/2612.06920v1#page=6)

**3. Beyond the range, the two lose different rides.** Rides finished across the three setups. [Table 4](https://arxiv.org/pdf/2612.06920v1#page=10)

| Test rides beyond the range | Opus's controllers | PPO policies |
| --- | --- | --- |
| 200 N shoves | 24/36 | 23/36 |
| 300 N shoves | 7/36 | 17/36 |
| 12 and 16 kg backpacks | 11/18 | 9/18 |
| Grip 0.6 and 0.5 | 17/18 | 2/18 |
| Combined | 8/18 | 4/18 |

The paper prints these counts per setup and states the 300 N and grip totals. The other rows are our sums. On the bolted e-bike, where every controller and policy learned the task, the split is clean: the policies rode out 22 of the 24 shoves beyond the range and lost all six low-grip rides, while the controllers lost 7 of the 24 shoves and finished all six low-grip rides. The author offers two explanations and tested neither. The e-bike policies that learned ride faster (the plain ride in about 7.6 s against 12.0 to 14.7 s), which needs more grip, and a shove at a fixed time lands at a different place on the course. [Section V-E](https://arxiv.org/pdf/2612.06920v1#page=9)

**4. Cost and side checks.** A session cost an estimated 13 to 28 dollars at API list prices (163 for the nine). A PPO seed cost 5 to 71 dollars of cloud list price for 3.0 to 39.3 hours (290 for the nine). A frozen direct-control ride cost 18 to 63 dollars (250 for the nine). Human time spent on the reward and training setup is not counted. In single-run side checks, Claude Fable 5.2 and GPT 6.2 Astra each finished both e-bikes with time frozen and fell on free pedaling. Fable then finished on its restart by replaying its first 121 steps and holding its waist still, which the paper says is not an independent second try. Their controllers scored 14, 14 and 13 of 14 inside the range for both models, and beyond it 12, 8 and 10 for Fable and 12, 6 and 9 for Astra. [Table 5](https://arxiv.org/pdf/2612.06920v1#page=10) · [Sections V-F and V-G](https://arxiv.org/pdf/2612.06920v1#page=9)

## Further Analysis

The reusable part is the design: fixing the model, prompt and task and changing only the clock separates thinking time from knowledge, and moving the model's thinking between rides lets a 20 Hz loop run code with no late step.

**Stated by the author.** The claims are limited to one simulated robot, bike and course and to this PPO recipe, and differences of one or two rides out of 42 are within the spread between sessions. [Section VII](https://arxiv.org/pdf/2612.06920v1#page=11)

**Read from the tables.** The inside-range advantage over PPO is one setup and two seeds that never learned, and the "under a thousandth of the experience" comparison counts ride decisions only, leaving out the G1 geometry the model recalled from memory and its 41 to 75 minutes of reasoning per session. The clock result also has only two points, unlimited time and 3 s, and by our arithmetic from Table 7 the finished frozen rides used roughly 7 to 9 s of model time per 50 ms step, so the study does not locate how much time is enough. [Table 3](https://arxiv.org/pdf/2612.06920v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18)

**Proposed check.** Sweep the per-step deadline, for example 10 s and 30 s, and the reasoning effort on the two e-bike setups with three rides per cell. The deadline at which rides start to finish would turn "the clock is the obstacle" into a required inference time per control step.

### Related Papers

- [How a language model edits locomotion weights without gradients](/paper/p/2612.14417/)
- [How BodyHarness previews and revises humanoid motions](/paper/p/2612.16041/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** LLM이 motor command 수준에서 기계를 control하지 못하는 이유로 두 가지가 꼽힌다. 빠른 기계는 수십 ms마다 command가 필요한데 frontier model은 하나를 내는 데 수 초에서 수 분이 걸리고(speed), 아무리 오래 생각해도 dynamics를 모를 수 있다(grounding). 기존 direct control 연구는 inference 동안 simulator를 멈추거나 episode당 수 분을 썼고, 모델을 고정한 채 주어진 시간만 바꾼 연구는 없었다.
- **기여.** 단일 저자의 simulation 전용 연구다. Simulation의 Unitree G1 humanoid가 자전거로 40 m slalom을 달리고, 세 rider를 비교한다. 50 ms마다 joint target을 고르는 LLM(direct control), 같은 LLM이 쓰고 연습한 Python controller(code as policy), PPO policy다.
- **핵심 설계.** Direct control에서는 모델, prompt, task를 고정하고 simulation clock만 바꾼다(time frozen, 3 s per step, real time). Code as policy와 PPO는 같은 practice range를 쓰고, 같은 held-out ride 28개(range 안 14개, 밖 14개)로 평가한다.
- **검증.** Claude Opus 5.5의 first-attempt ride 완주는 time frozen 5/9, 3 s per step 0/9, real time 0/9였다. 이 모델이 쓴 controller는 practice range 안의 held-out ride에서 122/126, PPO는 95/126을 완주했고, range 밖에서는 67/126 대 55/126이었다. Range 안의 차이는 전부 free e-bike setup(39/42 대 12/42)에서 나왔고, 이 setup에서 PPO seed 3개 중 2개는 test ride를 하나도 완주하지 못했다.
- **한계.** 로봇, 자전거, course가 하나씩인 simulation이고 real robot의 sensor noise나 actuator delay가 없다. Cell당 3회다. PPO는 recipe 하나이며, free pedaling 합계에는 pedaling hint로 학습한 seed가 들어 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

**설명 두 가지, 변수는 하나씩.** Speed가 문제라면 step마다 시간을 무제한으로 받은 모델은 달릴 수 있어야 한다. Grounding이 문제라면 시간을 더 줘도 소용없고, 모델이 dynamics를 직접 겪어 봐야 한다. 이 연구는 첫 번째 설명을 확인하려고 한 모델이 모든 joint target을 고르는 동안 simulation clock만 바꾼다(Arm 1, direct control). 두 번째 설명은 같은 모델이 controller를 쓰고 full ride로 연습하게 해서 확인하고(Arm 2, code as policy), 그 controller를 같은 조건에서 학습한 PPO policy와 비교한다(Arm 3). 모든 실험은 simulation이고 task는 저자가 이 연구를 위해 만들었다. [Section I](https://arxiv.org/pdf/2612.06920v1#page=1)

**모든 rider가 받는 observation과 내보내는 command.** 아래 interface는 세 arm에서 같다. Arm 3의 network만 joint target을 riding pose 기준 offset으로 낸다. [Section III](https://arxiv.org/pdf/2612.06920v1#page=2) · [Listing 1](https://arxiv.org/pdf/2612.06920v1#page=14)

| 항목 | 논문에 명시된 내용 |
| --- | --- |
| Simulator와 로봇 | Physics simulator인 MuJoCo 3.16.0과 MuJoCo Menagerie의 Unitree G1 humanoid 모델을 쓴다. 1.3 m, 33 kg, actuated joint 29개다. Real robot은 쓰지 않는다. |
| Course | 40 m slalom이다. Gate가 10, 20, 30 m 앞에 좌, 우, 좌로 2.5 m씩 어긋나 있고, 각 gate는 3 m 떨어진 solid post 두 개다. 그 뒤에 finish arch가 있다. Ride는 똑바로 선 채 3 m/s로 직진하며 시작한다. |
| Observation | Simulator가 주는 numeric state다. Ride 중 rider에게 가는 camera input은 논문에 나오지 않는다. Prompt에 나오는 항목은 lean과 steer(오른쪽이 양수), 다음 gate까지의 distance와 bearing, 진행 방향 기준 torso tilt와 spin, joint마다 `[angle, speed]` 쌍, 그리고 saddle에 앉아 있는지, 각 발이 pedal에 있는지, 각 손이 grip을 잡고 있는지, post에 닿았는지를 알리는 yes/no flag다. Free pedaling에는 crank angle과 cadence가 추가된다. 단위는 rad, m, m/s다. 전체 field 목록은 논문에 명시되지 않았다. |
| Action | 29개 joint 중 원하는 joint의 target angle이다. Real G1의 torque limit을 건 position servo가 이를 따라간다. E-bike에서는 0–6 m/s의 throttle이 추가된다. Command는 50 ms마다 하나(20 Hz)이고, 지정하지 않은 joint는 기존 target을 유지한다. 자전거에 steering motor는 없다. Servo gain과 physics timestep은 논문에 명시되지 않았다. |
| Ride 종료 | Finish는 모든 gate를 순서대로 지난 뒤 finish arch를 통과하는 것이다. Fall은 자전거가 약 46° 넘게 기울거나 로봇이 지면에 닿는 경우이고, free setup에서는 hip이 saddle에서 약 25 cm 뜨거나 torso가 60° 넘게 기울어도 fall이다. Timeout은 simulation 시간 40 s다. 결과는 ride 자체에서 판정되고, ride 중 사람의 개입은 논문에 나오지 않는다. |

같은 course를 난이도가 올라가는 세 setup에서 달린다(Fig. 1). **Bolted e-bike**에서는 pelvis, 발, 손이 자전거에 고정되어 있고 rear hub motor가 바퀴를 굴리므로 rider는 throttle을 정하고 steering을 한다. **Free e-bike**에서는 로봇이 체중과 마찰만으로 saddle에 앉아 있고, 손은 약 100 N 넘게 당겨지면 grip을 놓친다. **Free pedaling**에는 motor가 없다. 발이 pedal에 clip으로 고정되어 있고 다리로 crank를 돌리면 chain과 freewheel을 거쳐 뒷바퀴가 돈다.

**Ride 하나, rider 셋.** Bolted e-bike의 ride 하나를 세 arm에서 차례로 따라가 본다.

*Arm 1, direct control.* Reasoning effort를 최고로 둔 Claude Opus 5.5가 Claude Code session에서 tool 두 개만 쓰고, shell과 web access는 없다. `observe`는 state를 돌려준다. `step`은 모델이 지정한 joint의 target과 throttle을 설정하고 simulation을 50 ms 진행한 뒤 새 state를 돌려준다. Prompt는 `observe`로 시작해 ride가 끝날 때까지 `step`을 계속 부르고, 끝나면 무엇을 시도했는지 몇 문장으로 쓰라고 지시한다. 모델은 코드를 실행하거나 메모를 남기거나 simulation을 reset하거나 이전 ride를 볼 수 없으므로 모든 ride가 first attempt다. Clock 조건 사이에서 prompt는 Time 절의 한 문장만 다르고, real time에서는 `step` 설명도 바뀐다. Setup 3개 × clock 3개의 각 cell에 ride 3회씩, 평가 대상은 모두 27회다. [Section IV-A](https://arxiv.org/pdf/2612.06920v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.06920v1#page=14)

| Clock | 모델이 생각하는 동안 simulation이 하는 일 | Bolted e-bike ride |
| --- | --- | --- |
| Time frozen | Call 사이에 멈춰 있다. `step`을 부를 때만 움직인다. | Ride 1은 simulation 시간 14.25 s, 약 285번의 `step` call(필자 계산)로 완주했고 모델은 32분을 썼다. |
| 3 s per step | `step`을 부르면 바로 50 ms 진행한다. 3 s 안에 새 `step`이 없으면 마지막 target을 유지한 채 50 ms 진행하고, 이후 3 s마다 반복한다. | 세 ride는 5.3 s(gate 하나를 지난 뒤 post에 부딪힘), 2.55 s, 4.0 s(fall)에 끝났다. |
| Real time | 모델의 first call에서 시작해 50 ms마다 50 ms씩 진행한다. Joint는 마지막 target을 유지한다. `step`은 simulation을 진행시키지 않고 target만 설정한다. | 세 ride 모두 `step`이 도착하기 전인 2.55 s에 넘어졌다. |

Time frozen에서만, 넘어진 ride는 같은 session에서 한 번 restart한다. Restart는 보조 지표이고 first ride를 대체하지 않는다. Ride별 결과는 [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18)에 있다.

*Arm 2, code as policy.* 여기서는 모델이 ride와 ride 사이에 생각하고, control loop 안에서는 모델이 쓴 코드가 돈다. Simulation은 practice ride 동안에만 돌기 때문에 모델이 생각하는 시간은 재지 않는다. [Section IV-B](https://arxiv.org/pdf/2612.06920v1#page=3) · [Listing 2](https://arxiv.org/pdf/2612.06920v1#page=15)

1. **Write.** 새 session에서 같은 모델이 `controller.py`에 `control(state)`를 쓴다. 이 함수는 지정한 joint마다 rad 단위 target angle과 m/s 단위 throttle을 돌려준다. 모델은 joint별 range와 torque limit, state 예시를 받지만 link length와 simulator·model 파일은 받지 않는다. Ride마다 standard library, numpy, scipy, matplotlib가 있는 새 Python 3.14 process가 뜨므로 module-level 변수는 ride마다 초기화된다.
2. **Practice.** `run_attempt`는 모델이 practice range 안에서 고른 조건으로 현재 controller를 full ride 한 번 돌린다. Attempt마다 summary, 50 ms step당 한 줄짜리 log(state, 자전거 위치, target이 제때 적용됐는지, compute time), controller가 출력한 내용이 남는다. `read_attempt`는 지난 ride의 still frame을 보여 주고, `run_python`은 모델이 쓴 분석 script를 실행한다. 그 뒤 모델이 코드를 고친다. 이 arm에서는 weight가 바뀌지 않는다. Practice ride로 update되는 것은 코드다.
3. **Stop.** Session은 모델이 `submit`을 부르거나, practice ride 30회를 쓰거나, 6시간이 지나면 끝난다. Ride를 다 쓰면 마지막 ride가 돌린 코드를 평가한다.
4. **Rules.** Sandbox에는 network가 없다. Prompt는 simulator, model predictive control, 자전거 dynamics를 손으로 쓴 rollout을 금지한다. Log에 gain 같은 단순한 관계를 fitting하는 것은 허용한다.
5. **Ride.** 이후 controller는 모델 없이 혼자 달린다. Simulation이 real time으로 초당 20번 현재 state를 넣어 controller를 call한다. Call이 50 ms를 넘기면 넘긴 50 ms마다 이전 target으로 step 하나가 지나간다. Error가 나거나 10 s를 넘기면 ride가 끝날 때까지 joint가 마지막 target을 유지한다.

예를 들어 bolted e-bike의 Opus 첫 session은 practice ride 19회(그중 15회 완주), 43분 뒤에 submit했다. 213줄짜리 controller는 plain test ride를 12.0 s에 late step 없이 완주했고, test ride를 practice range 안에서 14/14, 밖에서 11/14 완주했다. Setup마다 session 3개를 평가한다. [Table 8](https://arxiv.org/pdf/2612.06920v1#page=18)

*Arm 3, PPO.* PPO(proximal policy optimisation)는 policy network가 직접 달린 ride에서 얻은 reward로 network를 update하는 reinforcement learning algorithm이다. [Section IV-C](https://arxiv.org/pdf/2612.06920v1#page=4)

1. **Policy.** 256 unit hidden layer 두 개를 가진 feedforward network다. 같은 state에 course 정보를 더해 보고, joint마다 riding pose 기준 offset과 throttle을 출력한다.
2. **Training.** Stable-Baselines3 PPO가 ride 64개를 동시에 돌리고 decision 8,192개마다 update한다. Training ride마다 shove, backpack, tyre grip을 practice range에서 uniform하게 뽑고, shove는 0.5–13 s 사이에 들어온다. Reward는 다음 gate로의 progress, gate와 finish 통과에 주고, fall, post 접촉, 자전거를 놓치는 것, 급격한 action에는 penalty를 준다. Budget은 bolted e-bike 12M, free e-bike 50M, free pedaling 100M decision이고 setup마다 seed 3개다. Reward weight와 optimiser hyperparameter는 논문에 명시되지 않았다.
3. **Ride.** 각 run의 final policy가 weight를 고정한 채 같은 test ride 28개를 달린다. 이 ride가 Arm 2처럼 real time으로 시간을 재는지, network가 step당 얼마나 걸리는지는 논문에 명시되지 않았다.
4. **Free pedaling ladder.** Seed 2개는 hint 없이 학습한다. Final policy가 plain ride를 완주하고 crank turn의 net forward share(forward turn에서 backward turn을 뺀 값을 둘의 합으로 나눈 값)가 0.5 이상이면 pedaling을 배운 것으로 본다. 하나라도 통과하면 hint 없는 세 번째 seed를 학습한다. 둘 다 실패하면 저자가 직접 풀어 둔 pedal stroke를 따르는 leg target에 작은 추가 reward를 주는 seed를 하나 더 학습한다. 이 hinted policy는 모든 PPO 합계에 들어간다.

예를 들어 bolted e-bike의 seed 1은 64-vCPU cloud machine에서 3.0시간 학습했고 plain test ride를 7.65 s에 완주했으며, test ride를 practice range 안에서 14/14, 밖에서 10/14 완주했다. [Table 9](https://arxiv.org/pdf/2612.06920v1#page=19)

**공통 practice range와 held-out ride.** Torso에 0.1 s 동안 가하는 옆 방향 shove, backpack, 낮춘 tyre grip으로 ride를 어렵게 만들 수 있다. Arm 2와 Arm 3는 정해진 range 안에서만 연습할 수 있고, 본 적 없는 ride 28개로 평가받는다. Rider에게 ride 조건은 알려 주지 않는다. [Table 1](https://arxiv.org/pdf/2612.06920v1#page=4)

| Disturbance | Practice range | Range 안 test ride (14) | Range 밖 test ride (14) |
| --- | --- | --- | --- |
| Shove, 좌우 | 150 N까지, 임의 시점 | 5 s에 50 N; 2 s와 5 s에 100 N과 150 N | 2 s와 5 s에 200 N과 300 N |
| Backpack | 0–8 kg | 4 kg, 8 kg | 12 kg, 16 kg |
| Tyre grip | 0.8–1.5 (1.5가 dry) | 0.8 | 0.6, 0.5 |
| Combined | 임의 조합 | 없음 | 200 N, 12 kg, grip 0.6을 함께 |
| Plain ride | 있음 | 1 | 없음 |

Shove는 모두 좌우 양쪽으로 test하므로 range 안 14 ride는 shove 10, backpack 2, low-grip 1, plain ride 1이고, range 밖 14 ride는 shove 8, backpack 2, low-grip 2, combined 2다([Fig. 9](https://arxiv.org/pdf/2612.06920v1#page=19)). Controller와 policy는 test ride 28개를 각각 한 번씩 달린다. Simulation은 deterministic이다. Setup마다 session 또는 seed가 3개이므로 range 안과 밖에서 각각 setup당 42 ride, 세 setup 합계 126 ride다. Metric은 완주한 ride 수다.

**Freeze와 side check.** 코드와 prompt는 평가 대상 run을 시작하기 전인 2026년 11월 23일에 freeze했다. 그 뒤 두 가지가 바뀌었다. GPT 6.2 Astra의 code-as-policy side check용 launcher를 추가했다. 그리고 PPO seed가 pedaling을 배웠는지 보는 기준을 11월 25일에 강화해, plain ride 완주에 더해 crank를 완전한 원으로 돌릴 것을 요구했다. 저자가 44M decision 시점의 checkpoint가 crank를 앞뒤로 흔드는 것을 본 뒤였다. 논문은 이 변경이 data를 본 뒤에 이루어졌다고(not blind) 밝힌다. Claude Fable 5.2, GPT 6.2 Astra, low effort의 Opus로 한 1회짜리 run은 따로 보고하고 평가 대상 run과 합치지 않는다. [Section IV-D, IV-E](https://arxiv.org/pdf/2612.06920v1#page=5)

## 검증 결과

아래 수치는 모두 저자의 slalom task를 MuJoCo simulation에서 달려 완주한 ride 수다. Real robot 평가와 offline 평가는 없다.

**1. Direct control: e-bike에서는 clock이 결과를 가른다.** Claude Opus 5.5의 first-attempt ride 완주 수이고 cell당 3회다. [Fig. 2](https://arxiv.org/pdf/2612.06920v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18)

| Clock | Bolted e-bike | Free e-bike | Free pedaling | 합계 |
| --- | --- | --- | --- | --- |
| Time frozen | 3/3 | 2/3 | 0/3 | **5/9** |
| 3 s per step | 0/3 | 0/3 | 0/3 | **0/9** |
| Real time | 0/3 | 0/3 | 0/3 | **0/9** |

{% assign clock_figure = page.figures[1] %}
{% include paper-figure.html figure=clock_figure lang="ko" %}

Real time에서 모델은 action을 한 번도 넣지 못했다. 9회 모두 first call은 `observe`였고, 그 전에 5.7–283 s를 생각했다. 이 call이 clock을 시작시켰고 자전거는 2.2–2.55 s 뒤에 저절로 넘어졌다. 3 s per step에서는 가장 잘한 ride가 gate 하나를 지났고, ride는 2.15–7.55 s에 끝났다. Time frozen에서 완주한 5회는 simulation 시간으로 14.25–16.55 s였고, 모델은 ride당 32–43분을 썼다. [Section V-A](https://arxiv.org/pdf/2612.06920v1#page=5)

Free pedaling은 예외다. Step마다 시간을 무제한으로 줘도 Opus는 3회 모두 4.5 s 안에 넘어지거나 자전거에서 떨어졌고, restart 3회도 6.35–7.8 s에 끝났다. 따라서 e-bike 두 setup(frozen 5/6, clock이 흐르는 조건 0/12, 위 표 기준)에서는 clock만으로 완주와 fall이 갈렸고, free pedaling에서는 시간만으로 부족했다. [Section V-B](https://arxiv.org/pdf/2612.06920v1#page=5)

**2. 같은 held-out ride에서 본 code as policy와 PPO.** Setup당 42 ride 중 완주한 수이고, 괄호 안은 session 또는 seed별로 14 ride 중 완주한 수다. [Table 3](https://arxiv.org/pdf/2612.06920v1#page=7)

| Setup | Code, range 안 | PPO, range 안 | Code, range 밖 | PPO, range 밖 |
| --- | --- | --- | --- | --- |
| Bolted e-bike | 42 (14, 14, 14) | 42 (14, 14, 14) | 32 (11, 10, 11) | 29 (10, 11, 8) |
| Free e-bike | 39 (12, 14, 13) | 12 (0, 12, 0) | 13 (5, 4, 4) | 5 (0, 5, 0) |
| Free pedaling | 41 (13, 14, 14) | 41 (14, 13, 14) | 22 (4, 8, 10) | 21 (8, 2, 11) |
| 126 중 합계 | **122** | **95** | **67** | **55** |

{% assign score_figure = page.figures[2] %}
{% include paper-figure.html figure=score_figure lang="ko" %}

- **차이가 나온 곳.** Practice range 안에서 난 27 ride 차이(122 대 95)는 전부 free e-bike 행에서 나왔다. 나머지 두 setup은 42 대 42, 41 대 41로 같다. Free e-bike에서 PPO seed 1과 3은 넘어지지 않고 첫 gate를 지나는 것까지 배운 뒤 두 번째 gate 주위를 돌았다. 50M decision 동안 각각 training ride를 정확히 한 번 완주했고, final policy는 test ride 28개를 하나도 완주하지 못했다. Seed 2는 range 안 12/14, 밖 5/14였고, controller 3개의 range 안 결과는 12, 14, 13이었다. 즉 실패한 seed 2개가 PPO 합계마다 0을 28개씩 넣었다. 학습에 성공한 PPO policy 7개는 range 안 98 ride 중 95, 밖 98 ride 중 55를 완주했고, controller 9개는 122/126과 67/126이었다(Table 3에서 필자가 계산). Free e-bike 행을 빼면 range 밖 결과는 54/84 대 50/84다(나머지 두 행을 필자가 더한 값). [Section V-D](https://arxiv.org/pdf/2612.06920v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.06920v1#page=19)
- **Free pedaling.** 41 대 41이라는 동률에는 자전거를 굴리는 방식의 차이가 드러나지 않는다. Controller 3개는 모두 crank를 완전한 원으로 돌린다. Plain ride에서 forward crank turn이 9.8, 10.3, 9.0회였고 backward는 없었다. PPO policy 3개는 모두 crank를 앞뒤로 흔든다(forward 4.0회와 backward 4.1회, 1.8회와 1.6회, hinted seed는 2.6회와 2.6회). Freewheel이 forward로 미는 힘은 바퀴에 전달하고 backward로 돌아가는 동작은 헛돌게 하므로 자전거는 그래도 나아간다. Reward가 progress에만 주어지고 완전한 원을 요구하지 않아서 가능한 방식이다. PPO 합계에는 hinted seed(range 안 14, 밖 11)가 들어 있다. [Fig. 7](https://arxiv.org/pdf/2612.06920v1#page=9)
- **Controller가 만들어진 과정.** Session 9개는 41–75분, practice ride 19–30회(약 5,200–8,000 decision)를 썼고, PPO는 12M–100M decision을 썼다. Session 6개는 submit했고 3개는 30회를 다 썼다. Test ride 전체에서 late control step은 없었다. Controller 9개 중 5개(free pedaling 3개 전부)는 모델이 model file을 보지 않고 외워서 적은 G1 link offset으로 손과 발의 위치를 계산한다. Pedaling controller는 이를 inverse kinematics에 쓰는데, 그래도 first practice ride는 모두 실패했고 2–4번째 ride에서 처음 완주했다. [Section V-C](https://arxiv.org/pdf/2612.06920v1#page=6)

**3. Range 밖에서는 둘이 서로 다른 ride에서 실패한다.** 세 setup을 합친 완주 수다. [Table 4](https://arxiv.org/pdf/2612.06920v1#page=10)

| Range 밖 test ride | Opus의 controller | PPO policy |
| --- | --- | --- |
| 200 N shove | 24/36 | 23/36 |
| 300 N shove | 7/36 | 17/36 |
| 12 kg, 16 kg backpack | 11/18 | 9/18 |
| Grip 0.6, 0.5 | 17/18 | 2/18 |
| Combined | 8/18 | 4/18 |

논문은 이 수를 setup별로 싣고 300 N과 grip의 합계를 본문에 적었다. 나머지 행은 필자가 더한 값이다. 모든 controller와 policy가 task를 배운 bolted e-bike에서는 차이가 분명하다. Policy는 range 밖 shove 24회 중 22회를 버텼지만 low-grip ride 6회에서 모두 실패했고, controller는 shove 24회 중 7회 실패했지만 low-grip ride 6회를 모두 완주했다. 저자는 설명 두 가지를 제시했고 둘 다 시험하지 않았다. 학습에 성공한 e-bike policy가 더 빨리 달려서(plain ride 약 7.6 s 대 12.0–14.7 s) grip이 더 필요하다는 것, 그리고 같은 시각의 shove가 course의 다른 위치에서 들어온다는 것이다. [Section V-E](https://arxiv.org/pdf/2612.06920v1#page=9)

**4. Cost와 side check.** Session 하나는 API list price 기준 추정 13–28달러였다(9개 합계 163달러). PPO seed 하나는 3.0–39.3시간에 cloud list price로 5–71달러였다(9개 합계 290달러). Time frozen direct control ride 하나는 18–63달러였다(9회 합계 250달러). Reward와 training setup에 쓴 사람의 시간은 포함하지 않았다. 1회짜리 side check에서 Claude Fable 5.2와 GPT 6.2 Astra는 time frozen으로 e-bike 두 setup을 모두 완주했고 free pedaling에서는 넘어졌다. Fable은 이어진 restart에서 첫 121 step을 그대로 replay하고 waist를 고정해 완주했는데, 논문은 이것이 독립된 두 번째 시도가 아니라고 밝힌다. 두 모델의 controller는 range 안에서 둘 다 14 ride 중 14, 14, 13을 완주했고, range 밖에서는 Fable이 12, 8, 10, Astra가 12, 6, 9를 완주했다. [Table 5](https://arxiv.org/pdf/2612.06920v1#page=10) · [Section V-F, V-G](https://arxiv.org/pdf/2612.06920v1#page=9)

## 추가 분석

다른 연구에 가져갈 수 있는 것은 실험 설계다. 모델, prompt, task를 고정하고 clock만 바꾸면 생각할 시간과 지식을 분리할 수 있고, 모델의 생각을 ride 사이로 옮기면 20 Hz loop에서는 코드가 late step 없이 돈다.

**저자가 밝힌 한계.** 결론은 simulation의 로봇, 자전거, course 하나씩과 이 PPO recipe에 한정되고, 42 ride 중 한두 ride 차이는 session 간 편차 안에 있다. [Section VII](https://arxiv.org/pdf/2612.06920v1#page=11)

**표에서 읽은 한계.** Range 안에서 PPO를 앞선 것은 setup 하나에서 seed 2개가 학습에 실패한 결과이고, "under a thousandth of its experience"라는 비교는 ride decision만 센 것이어서 모델이 이미 외우고 있던 G1 geometry와 session당 41–75분의 reasoning이 빠져 있다. Clock 결과도 시간 무제한과 3 s라는 두 점뿐이고, Table 7로 필자가 계산하면 time frozen에서 완주한 ride는 50 ms step 하나에 모델이 대략 7–9 s를 썼으므로, 이 연구로는 시간이 얼마나 있어야 충분한지 알 수 없다. [Table 3](https://arxiv.org/pdf/2612.06920v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.06920v1#page=18)

**확인 제안.** E-bike 두 setup에서 step당 deadline(예: 10 s, 30 s)과 reasoning effort를 바꿔 가며 cell당 3회씩 달려 본다. Ride가 완주하기 시작하는 deadline을 찾으면 "clock이 문제"라는 결론을 control step당 필요한 inference time으로 바꿔 말할 수 있다.

### 관련 논문

- [언어 모델이 기울기 계산 없이 보행 정책의 가중치를 고치는 과정](/paper/p/2612.14417/)
- [BodyHarness가 휴머노이드의 움직임을 미리 보고 수정하는 과정](/paper/p/2612.16041/)
