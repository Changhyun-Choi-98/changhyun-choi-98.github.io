---
layout: paper-brief
nav_exclude: true
section: paper
title: "LoopRUA: A Self-Improving Robot-Use Agent: the Winning Solution to PhyRC 2027 Phase 1"
description: "The LoopRUA coding agent wrote the program that won PhyRC 2027 Phase 1, a simulated dressing task. Why did five edits favored by cheap tests fail verification?"
paper_id: arxiv:2612.40549
permalink: /paper/p/2612.40549/
comment_id: paper-2612.40549
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Jiaming Wang"]
affiliations: ["Dexmate", "National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40549v1
aliases: ["LoopRUA", "PhyRC 2027 Phase 1"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40549v1
  - label: PhyRC 2027 challenge page
    url: https://emprise.cs.cornell.edu/phyrc/challenge-2027/
summary: "A coding agent with fixed weights wrote the camera-only program that dressed a seated manikin with two mobile manipulators and won PhyRC 2027 Phase 1 with 50 points on all three hidden layouts. Tests from reset on unused layouts rejected 7 of the 15 modifications submitted to them, 5 of which cheaper evidence had favored."
summary_ko: "Weight를 고정한 coding agent가 camera만 읽는 프로그램을 작성했고, 이 프로그램은 mobile manipulator 두 대로 앉아 있는 manikin에 T-shirt를 입혀 PhyRC 2027 Phase 1의 hidden layout 세 개에서 모두 50점을 받아 우승했다. 쓴 적 없는 layout에서 reset부터 실행한 test는 거기까지 올라온 수정 15건 중 7건을 기각했고, 그중 5건은 더 싼 증거가 유리하다고 본 수정이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, contribution.method, contribution.system, contribution.empirical-analysis, artifact.policy, artifact.evaluation-protocol, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.episodic-memory, agent.self-verification, trainstage.training-free]
featured_tags: [system.rua, system.code-as-policy, agent.self-verification, object.deformable-object, embodiment.mobile-manipulator]
conditions:
  - label: "LoopRUA development loop · Claude Code with Claude Opus 5.5 · default-off options, replays, CEM parameter searches and tests from reset in the PhyRC simulator"
    source: "§§IV-A–IV-B, Eqs. 1–2, Figs. 1–2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.rua, agent.code-generation, agent.tool-use, agent.episodic-memory, agent.self-verification, action.policy-code, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, armcount.bimanual, object.deformable-object, scenario.long-horizon, task.mobile-manipulation]
  - label: "Verification gate · option on against the control, from reset on never-used layouts · criteria fixed before the test · 7 of 15 modifications rejected"
    source: "§IV-C, §V-D, Eq. 2"
    tags: [methodrole.proposed-method, agent.self-verification, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, probe.matched-baseline, exposure.held-out, unseen.unseen-layout, heldfrom.evaluation-only-split, statistics.significance-test, auditoutcome.negative-result, metric.task-score]
  - label: "Parallel search · Claude and Codex researcher, critic and lead agents · combined candidate verified at 0.602 against 0.506 points/s"
    source: "§IV-B, §V-D, Figs. 1–2"
    tags: [methodrole.proposed-method, agent.code-generation, role.critic, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, exposure.held-out, unseen.unseen-layout, statistics.significance-test, metric.task-score]
  - label: "Shortened hem pass · rejected alone as repeated neck stages rose from 10% to 25% · kept only in episodes without the risk sign"
    source: "§V-D, §V-F"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, exposure.held-out, unseen.unseen-layout, auditoutcome.negative-result]
  - label: "Frozen camera-only program · two Hello Robot Stretch 4 mobile manipulators · six stages, typed queries with refusals, garment state and supervisor · 20 Hz without a VLM"
    source: "§III, §§IV-D–IV-E, Eqs. 3–5, Figs. 2–3"
    tags: [methodrole.proposed-method, system.code-as-policy, role.state-estimator, role.verifier, agent.failure-recovery, topic.3d-perception, execution.closed-loop, control.velocity-control, embodiment.mobile-manipulator, armcount.bimanual, object.deformable-object, object.occlusion, object.partial-observability, scenario.long-horizon, scenario.multi-stage, task.mobile-manipulation, task.grasping, modality.rgb-d, modality.proprioception, cameraview.multi-view, evalenv.simulation, sim.isaac-sim]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "PhyRC 2027 Phase 1 official final evaluation · three hidden layouts · LoopRUA 50.00 points at 0.393 points/s, rank 1 of 35"
    source: "§V-B, Table I"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, protocol.closed-loop-rollout, protocol.automated-scoring, probe.independent-judge, exposure.held-out, unseen.unseen-layout, heldfrom.evaluation-only-split, evalcoverage.single-task-evaluation, metric.task-score, metric.success-rate]
  - label: "Other leaderboard entries · same three hidden layouts · second place 50.00 points at 0.163 points/s, 22 teams at 5 points or fewer"
    source: "§V-B, Table I"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, metric.success-rate]
  - label: "Local evaluation · unused random layouts, friction 0.5 · full points in every episode, 0.60 ± 0.10 and 0.58 ± 0.12 points/s"
    source: "§§V-A–V-B"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, statistics.standard-deviation, metric.task-score, metric.success-rate, metric.cycle-time, metric.latency]
  - label: "Repeat run and environment changes · unmodified 94%, no friction 88%, shirt −5% and +5% at 38% and 63% full points"
    source: "§V-A, §V-C"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, probe.re-evaluation, probe.stress-test, robust.object-perturbation, issue.reproducibility, auditoutcome.sensitivity, statistics.paired-trials, metric.task-score, metric.success-rate]
  - label: "Recorded episodes · single pass 63%, reseats 29%, repeated stage 8% · risk sign in 7% of episodes"
    source: "§§V-E–V-F"
    tags: [methodrole.proposed-method, evalenv.simulation, agent.failure-recovery, topic.failure-detection, probe.error-analysis, statistics.significance-test, metric.task-score]
  - label: "Program without active looks · closed loop · 5 pickup points in every episode"
    source: "§V-G"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, metric.task-score]
  - label: "Offline perception · typed queries and template registration on recorded observations · 32 cloth targets and two moments without a target"
    source: "§V-G, Table II, Fig. 4"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, topic.3d-perception, taskgen.state-estimation, metric.pose-error, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, stage.offline-assessment]
  - label: "Perception baselines · FPFH + RANSAC + ICP, landmark prior, frozen DINOv3 matching, GPT-6.2 pointing and exact-pixel lifting on the same recordings"
    source: "§V-G, Table II, Fig. 4"
    tags: [methodrole.baseline, modelname.dinov3, family.vision-encoder, family.vlm, adapt.frozen-backbone, ablation.oracle-state, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error, metric.latency]
figures:
  - image: /paper/p/2612.40549/images/looprua-development-and-runtime.png
    alt:
      en: "A coding agent's development loop of option, experiments, verification and memory, drawn above the run-time path from five cameras to garment state, supervisor and the neck stage."
      ko: "위에는 coding agent가 option, 실험, verification, memory를 거치는 개발 단계, 아래에는 camera 다섯 대에서 garment state, supervisor, neck stage로 이어지는 실행 단계."
    caption:
      en: "Read the purple row from left to right: an option that is off by default (seat_first_far changes the viewpoint for measuring the collar at its first pull onto the neck), three kinds of experiment, the verification readout and the memory. In the green row the supervisor maps the garment state (blue covered, orange bare, grey not seen) to a stage, whose queries return features (circles) or a refusal (red box)."
      ko: "보라색 행은 왼쪽부터 기본값이 꺼진 option(seat_first_far는 collar를 처음 목으로 당겨 내릴 때 collar를 재는 시점을 바꾼다), 세 종류의 실험, verification 판독 결과, memory 순이다. 초록색 행에서는 supervisor가 garment state(파랑은 덮임, 주황은 드러남, 회색은 보이지 않음)를 보고 stage를 고르고, stage의 query는 feature(원)나 refusal(빨간 상자)을 돌려준다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/html/2612.40549v1#S1.F2
  - image: /paper/p/2612.40549/images/looprua-six-stages.png
    alt:
      en: "Six stages from pickup to neck, each with a view of the scene, a coverage map of the manikin and a camera image marking the measured cloth feature."
      ko: "pickup부터 neck까지 여섯 stage마다 장면, manikin의 덮임 상태, 측정한 옷의 feature를 표시한 camera 영상."
    caption:
      en: "Top row: the scene at each stage. Lower left of each pair: body regions seen as covered (blue), bare (orange) or not seen (grey) when the stage starts. Lower right: the first measurement of the stage, with cloth features as circles and body landmarks as dots."
      ko: "윗줄은 stage별 장면이다. 아래 왼쪽은 stage를 시작할 때 덮였다고 본 부위(파랑), 드러났다고 본 부위(주황), 보이지 않은 부위(회색)다. 아래 오른쪽은 그 stage의 첫 측정으로, 원은 옷의 feature, 점은 몸의 landmark다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/html/2612.40549v1#S4.F3
  - image: /paper/p/2612.40549/images/looprua-edge-depth-lifting.png
    alt:
      en: "A wrist camera image before the collar pinch, a zoom on the target and a depth profile in which the collar lies in front of another cloth layer."
      ko: "collar를 집기 직전의 wrist camera 영상, 목표 지점 확대, collar와 그 뒤 천 layer의 depth 단면."
    caption:
      en: "In the depth profile the DINOv3 match (triangle) lands two pixels from the target (circle) but on the layer about 4 cm behind the collar. The typed query (diamond) stays on the collar. The square in the left image is the point the VLM chose."
      ko: "depth 단면에서 DINOv3가 고른 점(삼각형)은 목표(원)에서 두 픽셀 떨어졌을 뿐인데 collar보다 약 4 cm 뒤의 layer에 놓인다. typed query의 답(마름모)은 collar 위에 있다. 왼쪽 영상의 사각형은 VLM이 고른 점이다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/html/2612.40549v1#S5.F4
---

## At a Glance

- **Problem.** A coding agent that edits a robot program between simulated episodes also judges its own edits. In this dressing task one episode takes more than an hour to simulate, so cheaper tests from saved states are tempting, and they may not predict a complete episode.
- **Contribution.** LoopRUA has Claude Code with Claude Opus 5.5 write the program with which two Stretch 4 mobile manipulators put a T-shirt on a seated manikin. The frozen program reads five RGB-D cameras and proprioception at 20 Hz and never calls a VLM.
- **Novelty.** Every hypothesis enters as an option that is off by default. Once the program completes the task, an option becomes the default only after a test from reset on layouts no experiment has used, with the control, criteria and analysis written down first. The paper calls this test verification.
- **Evidence.** The program scored 50 points on all three hidden layouts of PhyRC 2027 Phase 1 at 0.393 points per second, first of 35 teams. Verification rejected 7 of the 15 modifications submitted to it, and cheaper evidence had favored 5 of those 7.
- **Limitation.** All results are simulated, with a grasp model in which cloth cannot slip from a closed gripper. There is no comparison with a development run that accepted changes on cheap evidence alone. With the shirt scaled by −5%, the program earned full points on only 38% of layouts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The scene holds two Hello Robot Stretch 4 mobile manipulators and a seated manikin with its arms extended forward. A short-sleeve V-neck T-shirt lies on one of four tables. A layout fixes which table carries the shirt and shifts the manikin and its chair together in the plane by up to 10 cm and 30°. The robots have to fetch the shirt, get both arms through the sleeves and bring the head out of the neck opening with the V-neck in front. This is Phase 1 of the ICRA 2027 PhyRC challenge, simulated with particle-based cloth. [§III][problem]

### What the program reads, sends and cannot see

| Interface | What the paper specifies |
| --- | --- |
| Observation | Five 256 × 256 RGB-D images, from one overview camera and a head and a wrist camera on each robot, plus the joint positions, joint velocities and base pose of each robot |
| Action | A nine-dimensional velocity command per robot at 20 Hz |
| Run-time limits | No VLM call. Computation counts toward the 900 s budget of an episode. Simulator state is allowed for rewards, resets and analysis, not as a program input |
| Score | Up to 50 points per episode, computed from simulator state, so the program cannot see its own score |
| Ranking | Mean points, then the rate: points excluding the pickup divided by the simulated time from the first shirt–manikin contact to the last award |

The organizers split the 50 points into eight milestones. Six are worth 5 points each: the pickup, each arm through its sleeve, the shirt over the opposite shoulder and each covered upper arm. The head through the neck opening and the V-neck facing forward within 45° are worth 10 each, and points stay once earned. The six small milestones sum to 30 (my calculation), so an episode stalled at 30 points has most plausibly earned neither head milestone, a reading the paper does not itemize. [§III][problem] · [PhyRC 2027 scoring][phyrc]

### One episode through six stages

The program splits an episode into six stages, and a stage that grasps cloth first localizes its grasp feature. To *seat* the collar means to pull it down onto the neck. The order follows from the dimensions of the shirt. With both arms inside, the hem has to stretch by 8–17% to pass around the head and both arm roots, and putting the second hand in after the head would need a longer loop still. [§IV-E][program] · [§V-E][strategy] · [Fig. 3][fig3]

| Stage | What the robots do | First measurement |
| --- | --- | --- |
| Pickup | Both grasp the hem of the back panel and carry the shirt to the manikin | Hem ends |
| Entry | Put the hands of the manikin into the open hem | Hands |
| Slide | Draw the hem along the arms until both arms are inside the shirt and the back hem lies across the face | Arms, head |
| Carry | One robot takes the back half of the collar from the hands over the crown to the nape, threading both arms into the sleeves. The other secures a sleeve on the arm | Collar edge |
| Hem pass | Move the back hem from the face over the crown and down the back, leaving the back panel over the head like a hood with the collar in front of the face | Hem at the face |
| Neck | Seat the collar at the nape and below the chin, push the sleeves toward the shoulders, take the collar over the crown onto the neck and seat it again | Collar opening |

{% assign stages = page.figures[1] %}{% include paper-figure.html figure=stages lang="en" %}

Pulling the shirt on by the hem alone does not get there. When the slide releases the hem, the farther gripper is still a median of 30 cm from its commanded end point. The later stages therefore handle the garment locally, where the body restrains it: the collar at the head, the sleeves at the hands and upper arms, the hem across the face. [§V-E][strategy]

Within a stage the program goes through the same steps.

1. **Register the body.** The manikin and its chair move as one rigid body in the plane, so three degrees of freedom fix every body landmark. The program aligns a depth template, built once from the nominal layout, to the depth images with a coarse search and robust point-to-plane ICP.
2. **Ask a typed query for one feature.** A query segments the RGB-D images into cloth, body, robot and background and looks for one feature, such as the edge of the collar, inside a search window placed from the body landmarks. It returns a 3-D point or a small point set, or one of four refusals: *not visible* (no camera sees the window), *not found* (the feature is absent from the visible window), *state mismatch* (the cloth violates a precondition of the query) and *not validated* (the measurement is known to be unreliable).
3. **Look closer before a grasp.** The gripper first moves to a pre-grasp pose predicted from the landmarks, where its camera localizes the target at close range. If that query refuses, a robot with an empty gripper moves its wrist or head camera to another viewpoint. The paper calls these *active looks*.
4. **Move both arms on one phase.** All arm motions run through one synchronized primitive with a shared phase, so neither gripper advances while the garment holds the other back. The program senses no forces. A motion ends when the tracking error stops decreasing, its only sign that the garment resists. A median of 12 motion segments per recorded episode end early, 86% of them for this reason.
5. **Estimate the garment state.** For each body region the program counts the template points it sees as covered by cloth and as bare. The covered fraction is `covered / (covered + bare)`, the seen fraction is `(covered + bare) / all points of the region`, and a region with a low seen fraction counts as unknown. The state adds whether each gripper holds cloth, the distance between the grips and whether cloth lies on a table or the floor.
6. **Let the supervisor pick the next stage.** If the state meets the postcondition of the finished stage, such as covered upper arms after the carry, the next stage runs. Otherwise, and whenever a failed grasp or a refused query ended the stage, a decision list picks a stage from the state alone, earlier or later.

The end of the task needs its own rule, because the cameras cannot tell whether the collar sits as low as the scorer requires. While the state says the manikin is dressed, the program repeats the final seating of the collar up to four times, each one a *reseat*, and then the neck stage. [§IV-D][queries] · [§IV-E][program]

### How the agent wrote the program

The developer is Claude Code running Claude Opus 5.5 with a shell, files and subagents, and no robot-specific tool. It runs episodes in the simulator from the shell, reads logs, scores and rendered camera images, and edits the program between episodes. The challenge supplies the simulator and the public scorer but no perception or control primitives, and the agent used no demonstrations or pretrained models. Its weights stay fixed while the program, its own experiment tools and its memory change. [§IV-A][agent]

**Three prices for evidence.** A *replay* restarts a late stage from a simulator state saved at a stage boundary and finishes within minutes. A parameter search tunes the continuous parameters of a stage from the same state with the cross-entropy method. A *test from reset* runs complete episodes on fresh layouts, each taking more than an hour to simulate. [PyRUA-Dex also lets its agents retry a stage from a simulator checkpoint, then decides on a fixed set of 32 validation layouts](/paper/p/2611.33144/). LoopRUA draws layouts that no earlier experiment used for every verification, a contrast that is mine. [§IV-B][rsi]

**The acceptance rule.** Once the program completes the task on most layouts, it changes only through verification. The next program is `π_k ⊕ m_k` if `V(π_k ⊕ m_k, π_k; E_k) = 1` and stays `π_k` otherwise, where `π_k ⊕ m_k` has the option switched on, `π_k` is the control and `E_k` is a set of fresh layouts. The agent fixes the layouts, the control, the acceptance criteria and the analysis before the test runs and does not read partial results. A modification that passes becomes the default. One that fails stays disabled or is removed, and its report is kept so that no later iteration repeats it. [Eq. 2][eq2] · [§IV-C][verification]

The author names BennuFork as the closest earlier system, because it also fixes the acceptance criteria of a paired test on reserved layouts in advance. [BennuFork merges a change only if it gains at least 3 successes and no reserved layout loses 2 or more](/paper/p/2612.07080/). It targets tabletop tasks with one program per activity and three learned perception models, where LoopRUA develops one long-horizon program without learned models. [§II-B][related]

**Memory and perception during development.** The context of the agent is limited, so its knowledge lives in files it reads before each task and rewrites afterwards: a status document, a record of design decisions and one-sentence lessons that each point to an experiment report. For perception, a ground-truth implementation first answered the typed queries from simulator state, which separated strategy errors from perception errors. Camera-based implementations then replaced it one query at a time, each checked against the ground-truth answer on the same frames, and only they remain in the submitted program. [§IV-B][rsi] · [§IV-D][queries]

**Parallel search and the human.** After a single agent had developed the program, a team of Claude and Codex agents ran the same loop to raise the rate, which the paper calls the parallel search. Researcher agents proposed hypotheses, critic agents reviewed them and a lead agent chose which to test, each with a prediction and a success and a kill criterion stated before its experiment. Candidates that passed cheap screens on replays or a few layouts were combined and verified against the configuration without the modifications of the search. The last candidate that passed was submitted. A human supervisor set the goals, resolved questions about the rules, allocated compute and contributed design ideas, including two principles of the program: manipulating the garment locally, and choosing the stage from the observed garment state. [§IV-B][rsi]

### A shortened hem pass, rejected and then readmitted

One modification shows the whole path from a hypothesis to a decision inside a single episode.

1. **Hypothesis.** A shorter trajectory for the hem pass, entered like every hypothesis as an option that is off by default.
2. **Cheap evidence.** It is one of five rejected modifications that replays, a pilot on a few layouts or an estimate from archived episodes had favored. The paper does not say which of the three favored this one.
3. **Its own verification.** From reset on unused layouts, the share of episodes with a repeated neck stage rose from 10% to 25%. The option failed and did not become the default.
4. **A sign the program can measure.** During the carry, the pull that threads the arms into the sleeves advances only while the gripper tracks its target, so it lasts longer when the cloth resists. Its median is 2.5 s. A pull of 4 s or more is the *risk sign*, a threshold fixed beforehand. It appears in 7% of the recorded episodes, and two thirds of those later repeated a stage against 3% of the others (Fisher's exact test, p < 0.001). The author notes a confound, since the program answers the sign with conservative parameters that may cause some repetitions.
5. **The condition.** The submitted configuration takes the short hem pass only when the risk sign is absent. After a risk sign, the hem pass and the neck stage run with conservative parameters.
6. **Verification of the combination.** The last verification of the parallel search admitted the configuration that contains the conditional version. It compared a combined candidate with the configuration without the modifications of the search. The example rule for such a candidate allows at most one episode below 50 points, requires a mean rate above the control at p < 0.05 and tolerates no increase in repeated neck stages or slow episodes. The readout in the overview figure shows zero episodes below 50, a mean rate of 0.602 points per second against 0.5056 and p = 4.563 × 10⁻¹⁴. The rule returned PASS, and this candidate was submitted.

At run time the program makes this choice inside each episode. It times the pull during the carry, takes the short hem pass and the faster parameters below 4 s, and switches to the conservative ones at 4 s or more, about a minute before a repetition would show. This is the program that scored 50 points on each hidden layout. The author concludes that a refutation applies to the tested configuration and not necessarily to the underlying idea. The second individually rejected idea in the configuration is not named. [§V-D][contribution] · [§V-F][recovery] · [Fig. 2][fig2]

## Evidence

Every number below comes from the challenge simulator, Isaac Sim 6.0.1. The shirt–manikin friction coefficient is 0.5, the value of the final evaluation, except in the one condition that removes friction. No physical robot is involved. Local layouts are randomized and unused by any earlier experiment. A recorder logged the episodes of the verification that admitted the submitted configuration, and the official evaluator ran the submitted archive on further layouts that played no part in that selection. The paper reports shares and rates for these runs without the number of layouts or episodes. [§V-A][setup]

| Evaluation in the PhyRC simulator | Comparison | Result |
| --- | --- | --- |
| Official final evaluation · three hidden layouts · 35 teams | Mean points of 50, ties broken by the rate | LoopRUA 50.00 at 0.393 points/s. The only other team with 50.00 ran at 0.163. Ranks 3 to 5 scored 35.00, 35.00 and 28.33. [Table I][table1] |
| Local evaluation · unused random layouts | Recorder that stops an episode at 50 points, and the official evaluator that runs to the time limit | Full points in every episode. Rate 0.60 ± 0.10 and 0.58 ± 0.12 points/s, mean ± s.d. Median 4.9 ms of CPU time per control step. [§V-B][solve] |
| Verification of the submitted configuration | Parallel-search candidate against the configuration without the modifications of the search | Mean rate 0.602 against 0.506 points/s, p < 10⁻¹³. [§V-D][contribution] |
| All verifications | 15 modifications, 11 from the single agent and 4 from the parallel search | 7 rejected. 3 of the 4 from the parallel search passed. [§V-D][contribution] |
| Same program run twice · shorter ablation limits | Unmodified program against itself | Full points in 94% of episodes. A miss ends at 30 points. [§V-C][robust] |
| One environment property changed · same limits | No shirt–manikin friction, and the shirt scaled by −5% and +5% | Full points on 88%, 38% and 63% of layouts. [§V-C][robust] |
| Active looks removed · closed loop | Same program without active looks | Only the 5 pickup points in every episode. [§V-G][perception] |

**The ranking rests on three layouts.** Two teams reached 50.00 points and the rate separated them, 0.393 against 0.163, a factor of 2.4. Another 22 teams earned at most the 5 pickup points. The hidden rate is lower than both local means, and the author cannot determine the cause without access to those episodes. Only 6% of the local rates are 0.393 or less, and three random ones average that or less with about 1% probability, so sampling alone is an unlikely explanation. As a comparison of my own, [HiPhys-RSI scored its edits on ten fixed training configurations per task, and its task score was lower on hidden instances for 70 of 100 tasks](/paper/p/2612.35965/) by the count in that post. Here the points held on hidden layouts and only the speed fell. [§V-B][solve] · [Table I][table1]

**What the count of 5 in 7 supports.** Verification is the central comparison of the paper. It holds fixed the control, the unused layouts, the acceptance criteria and the analysis, and it varies only whether the modification under test is switched on. Each of the 15 modifications that reached it had already been judged promising enough. Of the seven that failed, replays, a pilot on a few layouts or an estimate from archived episodes had favored five. Two of those five would have made the program worse: the shortened hem pass, and one that lowered the mean rate by 4%. In 13 recorded cases the first explanation the agent gave for a failure was replaced after a targeted measurement. [§V-D][contribution]

These counts come from a single development history. The paper reports no second loop that accepted changes on cheap evidence, so what it shows is that cheap evidence favored changes the full test then rejected. It does not measure how much worse the final program would have been without the gate. The number of layouts per verification is not given, so a reader cannot judge how small an effect a test could detect. The parallel search also dropped most hypotheses at the cheap screens, and the paper counts no idea that a screen rejected wrongly.

**How often the program has to recover.** In the recorded episodes a single pass through the six stages earned full points 63% of the time. In 29% it reached 30 or 40 points and one to four reseats earned the rest. In the remaining 8% the supervisor repeated a stage, mostly the neck stage alone, and the hem pass or the carry in 2% of all episodes. The mean rates were 0.65, 0.58 and 0.32 points per second. Assuming identical motions up to the first recovery, reseats alone would reach at most 92% full-point episodes and reseats with neck repetitions 98%, so choosing an earlier stage from the garment state is needed in only 2%. Typed refusals occur in every recorded episode, two in the median, and more than half report no front edge of the collar below the face, which the program reads as the chin having passed. [§V-F][recovery]

**Run-to-run variation and environment changes.** The simulator is not deterministic, so the author first runs the unchanged program twice, and full points come in 94% of those episodes. The 88% without friction lies within that variation, and its full-point episodes are faster, 0.94 against 0.60 points per second. Shirt size is another matter. At −5% and +5% every episode repeats at least one stage, and failures stay at the pickup points or stop after the slide, likely because the paths of the entry and the slide are constants set for the challenge shirt. These ablations use shorter limits and few layouts per condition, so the author interprets only large effects. [§V-A][setup] · [§V-C][robust]

### Does the program need its own perception?

The offline comparison runs each method on recorded observations, with simulator state as ground truth. The cloth is tested at recorded moments just before the collar pinch and the hem pinch, where a pinch grasps a cloth edge between the fingers. These moments hold 32 cloth targets, and two of the moments hold none because the hem does not cross the face. Moments used to set the query thresholds are excluded. Each baseline is reported in the variant with the lowest error on these data. The rows below are selected from Table II, with the better of the two listed versions of each learned baseline. [§V-G][perception]

| Method | Cloth targets found, of 32 | Cloth error (cm) | Intended panel | Refused, of 2 moments without a target |
| --- | ---: | ---: | ---: | ---: |
| Typed queries with active looks | 27 | 0.6 | 27 | 2 |
| Typed queries without active looks | 2 | 0.7 | 2 | 2 |
| Landmark prior + offset | 32 | 2.2 | 31 | 0 |
| DINOv3 match restricted to the cloth mask | 32 | 1.5 | 29 | 0 |
| VLM pointing with GPT-6.2 and cloth snap | 32 | 5.6 | 24 | 0 |

Cloth error is the mean over the targets the typed queries answered, not over all 32, and the panel column counts targets at which the gripper would attach the intended panel. The queries are the most accurate at 0.6 cm and the only method that refuses in both moments without a target. They also refuse five targets that exist. Without active looks they find 2 of 32, and in closed loop that version earns only the 5 pickup points because the collar query of the carry refuses on every attempt. Two general alternatives attach the intended panel at more targets than the queries answer, the landmark prior at 31 and the DINOv3 match at 29. The prior is a constant offset from the body landmarks fitted on other episodes, and it needs predictable targets. Recorded targets lie on average about 1 cm from the best constant point for the pinches of the carry and the hem pass, and about 5 cm for the first seat of the collar, where 87% exceed 3 cm. [Table II][table2]

{% assign edge = page.figures[2] %}{% include paper-figure.html figure=edge lang="en" %}

Without the cloth mask, lifting a chosen pixel to 3-D at its own measured depth gives errors of 9 to 13 cm, because at a cloth edge the depth often belongs to the surface behind. In the figure the DINOv3 match lands two pixels from the target and is off by 4.2 cm, against 0.3 cm for the typed query. For the body, a standard FPFH, RANSAC and ICP registration of the same template matches the 3.1 mm of the program at the hand tips, so the task-specific part there is the template. [Fig. 4][fig4] · [§V-G][perception]

## Further Analysis

The part worth carrying over is the bookkeeping around each change. A hypothesis is an option that stays off, the test that can switch it on is written before it runs on layouts nothing else has touched, and a failed report stays in memory. The hem pass shows what that record buys later. The idea came back under a condition the program can measure by itself, the duration of one pull.

**Limitation (author).** All results are simulated, with a grasp model that attaches cloth vertices to a closed gripper where a physical grasp can slip. The score does not measure forces on the body, so the results do not address human safety. Because awards are retained and the cameras cannot determine the collar height, the final state is confirmed only for the upper arms. The strategy, the body template and the landmarks fit one garment and one seated body, and another task would need new development that relies on simulator state. [§V-H][limits]

**Limitation (my reading).** The claim that verification is needed rests on one development history with no run that skipped it. The paper gives neither the number of layouts and episodes per test nor the compute spent, and it links no code or logs. Two organizing principles of the program came from the human supervisor, so the result describes an agent working under supervision. [§IV-B][rsi] · [§V-D][contribution]

**Proposed check.** Publish one row for each of the 15 verified modifications with the kind of cheap evidence behind it, the effect that evidence predicted, the effect measured from reset and the number of layouts. That table would show whether replays, small pilots or archive estimates mislead most often.

### Related Papers

- [How RUA-Arena freezes the code and memory an agent built in practice before held-out tests on simulated tabletops](/paper/p/2612.37516/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이션 episode 사이에 로봇 프로그램을 고치는 coding agent는 자기가 한 수정을 스스로 평가한다. 이 옷 입히기 과제에서는 episode 하나를 시뮬레이션하는 데 한 시간이 넘게 걸린다. 저장해 둔 상태에서 시작하는 싼 실험에 기대기 쉽지만, 그 결과가 episode 전체의 결과와 같다는 보장은 없다.
- **기여.** LoopRUA에서는 Claude Opus 5.5를 쓰는 Claude Code가 프로그램을 작성한다. 이 프로그램으로 Stretch 4 mobile manipulator 두 대가 앉아 있는 manikin에 T-shirt를 입힌다. 고정된 프로그램은 RGB-D camera 다섯 대와 proprioception을 20 Hz로 읽고 VLM을 호출하지 않는다.
- **Novelty.** 모든 가설은 기본값이 꺼진 option으로 구현된다. 프로그램이 과제를 끝까지 수행하게 된 뒤에는, 어떤 실험에도 쓰지 않은 layout에서 reset부터 실행한 test를 통과한 option만 기본값이 된다. 저자는 이 test를 verification이라 부른다. 대조군과 통과 기준, 분석 방법은 agent가 실행 전에 적어 둔다.
- **검증.** 프로그램은 PhyRC 2027 Phase 1의 hidden layout 세 개에서 모두 50점을 받았고, rate는 초당 0.393점으로 35개 팀 중 1위였다. verification은 거기까지 올라온 수정 15건 중 7건을 기각했는데, 그중 5건은 더 싼 증거가 유리하다고 본 수정이었다.
- **한계.** 모든 결과는 시뮬레이션에서 나왔고, 닫힌 gripper에서 천이 미끄러지지 않는 파지 모형을 쓴다. 싼 증거만으로 수정을 받아들인 개발 과정과는 비교하지 않았다. 옷을 5% 줄이면 만점을 받은 layout이 38%에 그쳤다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

장면에는 Hello Robot Stretch 4 mobile manipulator 두 대와, 두 팔을 앞으로 뻗고 앉은 manikin이 있다. 반소매 V-neck T-shirt는 탁자 네 개 중 하나에 놓여 있다. layout마다 옷이 놓인 탁자가 정해지고, manikin과 의자는 함께 평면에서 최대 10 cm, 30°까지 옮겨진다. 로봇은 옷을 가져와 두 팔을 소매에 끼우고, V-neck이 앞으로 오도록 머리를 목 구멍으로 빼야 한다. ICRA 2027 PhyRC challenge의 Phase 1 과제이며 천은 입자 기반으로 시뮬레이션한다. [§III][problem]

### 프로그램이 읽는 값, 내보내는 값, 볼 수 없는 값

| 항목 | 원문이 정한 내용 |
| --- | --- |
| Observation | 256 × 256 RGB-D 영상 다섯 장(overview camera 한 대, 로봇마다 head camera와 wrist camera)과 각 로봇의 joint position, joint velocity, base pose |
| Action | 로봇마다 9차원 velocity command, 20 Hz |
| 실행 중 제약 | VLM 호출 없음. 계산 시간도 episode당 900 s 예산에 포함된다. 시뮬레이터 상태는 reward, reset, 결과 분석에만 쓸 수 있고 프로그램의 입력으로는 쓸 수 없다 |
| 점수 | episode당 최대 50점. 시뮬레이터 상태로 계산하므로 프로그램은 자기 점수를 볼 수 없다 |
| 순위 | 평균 점수로 정하고 동점이면 rate를 본다. rate는 pickup을 뺀 점수를, 옷이 manikin에 처음 닿은 때부터 마지막 득점까지의 시뮬레이션 시간으로 나눈 값이다 |

주최 측은 50점을 여덟 항목으로 나눈다. pickup, 양팔이 각각 소매를 통과하는 것, 옷이 반대쪽 어깨를 넘어가는 것, 양쪽 위팔이 각각 덮이는 것까지 여섯 항목이 5점씩이다. 머리가 목 구멍으로 나오는 것과 V-neck이 앞쪽 45° 안을 향하는 것은 10점씩이고, 한 번 얻은 점수는 유지된다. 5점짜리 여섯 항목을 합치면 30점이다(필자의 계산). 따라서 30점에서 멈춘 episode는 머리와 관련된 두 항목을 모두 얻지 못했을 가능성이 크다. 원문은 항목별 내역을 밝히지 않으므로 이는 필자의 해석이다. [§III][problem] · [PhyRC 2027 채점 기준][phyrc]

### 여섯 stage로 나눈 episode

프로그램은 episode를 여섯 stage로 나누고, 천을 잡는 stage는 먼저 잡을 feature의 위치를 잰다. 아래에서 collar(목둘레)를 *seat*한다는 말은 collar를 목 쪽으로 당겨 내린다는 뜻이다. stage의 순서는 옷의 치수에서 나온다. 두 팔이 들어간 상태에서 hem(밑단)이 머리와 두 팔의 뿌리를 한꺼번에 지나려면 8–17% 늘어나야 하고, 머리를 먼저 넣은 뒤 두 번째 손을 넣으려면 더 긴 둘레가 필요하다. [§IV-E][program] · [§V-E][strategy] · [Fig. 3][fig3]

| Stage | 로봇이 하는 일 | 첫 측정 |
| --- | --- | --- |
| Pickup | 두 로봇이 뒤판의 hem을 잡고 옷을 manikin 앞으로 옮긴다 | hem의 양 끝 |
| Entry | manikin의 두 손을 벌어진 hem 안으로 넣는다 | 손 |
| Slide | 두 팔이 옷 안에 들어가고 뒤판의 hem이 얼굴을 가로질러 걸칠 때까지 hem을 팔을 따라 당긴다 | 팔, 머리 |
| Carry | 한 로봇이 collar의 뒤쪽 절반을 손 위치에서 정수리 너머 목덜미까지 옮기고, 그 과정에서 두 팔이 소매에 끼워진다. 다른 로봇은 한쪽 소매를 팔에 고정한다 | collar 가장자리 |
| Hem pass | 뒤판의 hem을 얼굴에서 정수리 너머 등 쪽으로 넘긴다. 그러면 뒤판이 hood처럼 머리를 덮고 collar는 얼굴 앞에 온다 | 얼굴 앞의 hem |
| Neck | 목덜미와 턱 아래에서 collar를 seat하고, 소매를 어깨 쪽으로 밀고, collar를 정수리 너머 목으로 옮긴 뒤 다시 seat한다 | collar 개구부 |

{% assign stages = page.figures[1] %}{% include paper-figure.html figure=stages lang="ko" %}

hem만 잡고 당겨서는 옷을 끝까지 입히지 못한다. slide가 hem을 놓을 때 더 멀리 있는 gripper는 명령한 끝점에서 중앙값으로 30 cm 떨어져 있다. 그래서 이후 stage는 몸이 옷을 붙잡고 있는 곳에서 국소적으로 옷을 다룬다. 머리에서는 collar, 손과 위팔에서는 소매, 얼굴 앞에서는 hem이다. [§V-E][strategy]

한 stage 안에서 프로그램은 같은 순서를 밟는다.

1. **몸의 위치를 맞춘다.** manikin과 의자는 평면에서 하나의 강체처럼 움직이므로 자유도 세 개가 몸의 모든 landmark를 정한다. 프로그램은 기준 layout에서 한 번 만들어 둔 depth template을 depth 영상에 맞춘다. 거칠게 탐색한 뒤 robust point-to-plane ICP로 정합한다.
2. **Typed query로 feature 하나를 묻는다.** query는 RGB-D 영상을 천, 몸, 로봇, 배경으로 나누고, 몸의 landmark로 정한 탐색 창 안에서 collar 가장자리 같은 feature 하나를 찾는다. 답은 3D 점 하나 또는 작은 점 집합이거나 네 가지 refusal 중 하나다. 어떤 camera도 창을 보지 못하면 *not visible*, 보이는 창 안에 feature가 없으면 *not found*, 천이 query의 전제 조건을 어기면 *state mismatch*, 측정을 믿기 어렵다고 알려진 경우는 *not validated*다.
3. **잡기 전에 가까이에서 본다.** gripper는 landmark로 예측한 pre-grasp pose로 먼저 가고, 거기서 gripper의 camera가 목표를 가까이에서 잰다. 이 query가 refusal을 돌려주면 gripper가 비어 있는 로봇이 wrist camera나 head camera를 다른 시점으로 옮긴다. 원문은 이를 *active look*이라고 부른다.
4. **두 팔을 하나의 phase로 움직인다.** 모든 팔 동작은 두 로봇이 phase를 공유하는 synchronized primitive 하나로 실행한다. 옷이 한쪽 gripper를 붙잡고 있는 동안 다른 쪽만 앞서 나가지 않게 하려는 것이다. 프로그램은 힘을 측정하지 않는다. tracking error가 더 줄지 않으면 동작을 끝내는데, 이것이 옷의 저항을 알 수 있는 유일한 신호다. 기록된 episode마다 중앙값 12개의 동작 구간이 일찍 끝났고 그중 86%가 이 이유였다.
5. **Garment state를 추정한다.** 몸의 부위마다 template의 점 가운데 천에 덮였다고 본 점과 드러났다고 본 점을 센다. covered fraction은 `덮인 점 / (덮인 점 + 드러난 점)`, seen fraction은 `(덮인 점 + 드러난 점) / 그 부위의 전체 점`이다. seen fraction이 낮은 부위는 모르는 상태로 둔다. state에는 각 gripper가 천을 잡고 있는지, 두 파지점 사이의 거리, 천이 탁자나 바닥에 있는지도 들어간다.
6. **Supervisor가 다음 stage를 고른다.** 끝난 stage의 postcondition이 state에서 확인되면 다음 stage로 넘어간다. carry 뒤라면 두 위팔이 덮여 있어야 한다. 확인되지 않거나, 파지 실패 또는 refusal로 stage가 끝났다면 decision list가 state만 보고 stage를 고른다. 앞선 stage로 돌아갈 수도 있고 뒤의 stage로 건너갈 수도 있다.

과제의 마지막에는 별도의 규칙이 필요하다. camera로는 collar가 채점 기준만큼 내려왔는지 알 수 없기 때문이다. state가 옷을 다 입혔다고 나오는 동안 프로그램은 collar를 마지막으로 seat하는 동작을 최대 네 번 되풀이하고, 그다음에는 neck stage를 반복한다. 되풀이하는 seat 한 번을 *reseat*이라 부른다. [§IV-D][queries] · [§IV-E][program]

### 개발 단계에서 agent가 한 일

프로그램을 쓴 것은 Claude Opus 5.5를 쓰는 Claude Code다. shell, 파일, subagent를 쓸 수 있고 로봇 전용 도구는 없다. agent는 shell에서 시뮬레이터 episode를 실행하고, log와 점수, 렌더된 camera 영상을 살펴본 뒤 episode 사이에 프로그램을 고친다. challenge가 제공하는 것은 시뮬레이터와 공개 scorer뿐이고 perception이나 제어 primitive는 없다. 시연 데이터와 pretrained model도 쓰지 않았다. 모델의 weight는 그대로이고 프로그램, agent가 실험용으로 만든 도구, memory가 바뀐다. [§IV-A][agent]

**증거의 세 가지 가격.** *replay*는 stage 경계에서 저장한 시뮬레이터 상태에서 뒤쪽 stage만 다시 실행하며 몇 분이면 끝난다. parameter search는 같은 상태에서 cross-entropy method로 stage의 연속 parameter를 조정한다. *test from reset*은 새 layout에서 episode 전체를 실행하며, episode 하나를 시뮬레이션하는 데 한 시간이 넘게 걸린다. [PyRUA-Dex도 agent가 시뮬레이터 checkpoint에서 stage를 다시 시도하게 하고, 고정된 validation layout 32개로 채택 여부를 정한다](/paper/p/2611.33144/). LoopRUA는 verification마다 이전 실험에 쓰지 않은 layout을 새로 쓴다. 이 대비는 필자의 해석이다. [§IV-B][rsi]

**채택 규칙.** 프로그램이 대부분의 layout에서 과제를 끝까지 수행하게 된 뒤로는 verification을 통해서만 프로그램이 바뀐다. `V(π_k ⊕ m_k, π_k; E_k) = 1`이면 다음 프로그램은 `π_k ⊕ m_k`이고 아니면 `π_k` 그대로다. `π_k ⊕ m_k`는 option을 켠 프로그램, `π_k`는 대조군, `E_k`는 새 layout 집합이다. agent는 layout, 대조군, 통과 기준, 분석 방법을 test 전에 정해 두고 중간 결과를 읽지 않는다. 통과한 수정은 기본값이 된다. 탈락한 수정은 꺼진 채로 두거나 삭제하고, 이후 iteration이 같은 시도를 되풀이하지 않도록 보고서는 남긴다. [Eq. 2][eq2] · [§IV-C][verification]

저자는 가장 가까운 선행 시스템으로 BennuFork를 꼽는다. BennuFork도 따로 남겨 둔 layout에서 하는 paired test의 통과 기준을 미리 정하기 때문이다. [BennuFork는 성공이 3회 이상 늘고 2회 이상 잃은 layout이 없을 때만 수정을 합친다](/paper/p/2612.07080/). BennuFork는 tabletop 과제를 다루며 activity마다 프로그램을 따로 두고 학습된 perception model 세 개를 쓴다. LoopRUA는 학습된 모델 없이 long-horizon 프로그램 하나를 개발한다. [§II-B][related]

**개발 중의 memory와 perception.** agent의 context에는 한계가 있어서 지식은 파일에 남긴다. agent는 작업마다 시작 전에 이 파일들을 읽고 끝난 뒤 다시 쓴다. 현황 문서, 설계 결정 기록, 한 문장짜리 lesson 모음이고, lesson마다 근거가 된 실험 보고서를 가리킨다. perception은 시뮬레이터 상태로 typed query에 답하는 ground-truth 구현에서 시작했다. 전략의 오류와 perception의 오류를 나눠 보기 위해서다. 이후 query를 하나씩 camera 기반 구현으로 바꾸면서 같은 frame에서 ground-truth 답과 대조했다. 제출한 프로그램에는 camera 기반 구현만 남아 있다. [§IV-B][rsi] · [§IV-D][queries]

**Parallel search와 사람의 역할.** agent 하나가 프로그램을 개발한 뒤에는 rate를 높이려고 Claude와 Codex agent 여러 개가 같은 loop를 돌렸다. 원문은 이를 parallel search라고 부른다. researcher agent가 가설을 내고 critic agent가 검토하며 lead agent가 시험할 가설을 고른다. 가설마다 실험 전에 예측과 success criterion, kill criterion을 적는다. replay나 소수의 layout에서 하는 싼 screen을 통과한 후보들은 하나로 합쳐, parallel search의 수정이 들어가지 않은 configuration과 verification으로 비교한다. 마지막으로 통과한 후보가 제출본이다. 사람 감독자는 목표를 정하고, 규칙에 관한 질문에 답하고, 계산 자원을 배분하고, 설계 아이디어를 냈다. 옷을 국소적으로 다룬다는 원칙과 관측한 garment state로 stage를 고른다는 원칙이 사람에게서 나왔다. [§IV-B][rsi]

### 기각됐다가 조건을 달고 돌아온 짧은 hem pass

수정 하나를 따라가면 가설에서 episode 안의 판단까지 전 과정을 볼 수 있다.

1. **가설.** hem pass의 궤적을 짧게 줄인다. 다른 가설과 마찬가지로 기본값이 꺼진 option으로 들어갔다.
2. **싼 증거.** 이 수정은 replay, 소수의 layout에서 한 pilot, 보관된 episode로 낸 추정치 가운데 하나가 유리하다고 봤지만 결국 기각된 다섯 건에 속한다. 셋 중 어느 것이 이 수정을 유리하다고 봤는지는 원문에 없다.
3. **단독 verification.** 쓰지 않은 layout에서 reset부터 실행하자 neck stage를 반복한 episode의 비율이 10%에서 25%로 올랐다. option은 탈락했고 기본값이 되지 못했다.
4. **프로그램이 잴 수 있는 신호.** carry에서 팔을 소매에 끼우는 당김은 gripper가 목표를 따라가는 동안에만 진행된다. 그래서 천의 저항이 클수록 오래 걸린다. 중앙값은 2.5 s다. 당김이 4 s 이상 걸리면 *risk sign*이며 이 기준은 미리 정해 두었다. risk sign은 기록된 episode의 7%에서 나타났다. 그중 3분의 2가 이후 stage를 반복했고 나머지 episode에서는 3%였다(Fisher's exact test, p < 0.001). 저자는 교란 요인도 밝힌다. 프로그램이 risk sign에 보수적인 parameter로 대응하는데, 이 대응이 반복의 일부를 일으켰을 수 있다.
5. **조건.** 제출한 configuration은 risk sign이 없는 episode에서만 짧은 hem pass를 쓴다. risk sign이 나온 뒤에는 hem pass와 neck stage를 보수적인 parameter로 실행한다.
6. **조합의 verification.** 조건을 단 수정이 들어 있는 configuration을 채택한 것은 parallel search의 마지막 verification이다. 이 verification은 여러 수정을 합친 후보를 parallel search의 수정이 들어가지 않은 configuration과 비교했다. 원문이 이런 후보의 예로 든 규칙은 50점 미만 episode가 하나 이하일 것, 평균 rate가 대조군보다 p < 0.05로 높을 것, neck stage 반복과 느린 episode가 늘지 않을 것이다. 개요 그림의 판독 결과는 50점 미만 episode 0건, 평균 rate 초당 0.602점 대 0.5056점, p = 4.563 × 10⁻¹⁴이다. 규칙에 따른 판정은 PASS였고 이 후보가 제출됐다.

실행 중에는 프로그램이 episode 안에서 이 선택을 한다. carry에서 당김에 걸린 시간을 재고, 4 s 미만이면 짧은 hem pass와 빠른 parameter를 쓰고, 4 s 이상이면 보수적인 parameter로 바꾼다. 반복이 드러나기 약 1분 전이다. hidden layout 세 개에서 각각 50점을 받은 것이 이 프로그램이다. 저자는 기각된 것이 시험한 configuration이지 그 바탕의 아이디어가 아닐 수 있다고 결론짓는다. 이 configuration에는 단독으로 기각됐던 아이디어가 하나 더 들어 있는데, 그것이 무엇인지는 원문에 나오지 않는다. [§V-D][contribution] · [§V-F][recovery] · [Fig. 2][fig2]

## 검증 결과

아래 수치는 모두 challenge의 시뮬레이터인 Isaac Sim 6.0.1에서 나왔다. 옷과 manikin 사이의 friction coefficient는 friction을 없앤 조건 하나를 빼면 최종 평가와 같은 0.5다. 실물 로봇 실험은 없다. 로컬 layout은 무작위로 뽑았고 이전 실험에 쓰지 않은 것이다. recorder는 제출한 configuration을 채택한 verification의 episode를 기록했고, official evaluator는 그 선택에 쓰이지 않은 다른 layout에서 제출 파일을 실행했다. 원문은 이 실행들의 비율과 rate를 보고하지만 layout 수와 episode 수는 밝히지 않는다. [§V-A][setup]

| PhyRC 시뮬레이터에서의 평가 | 비교 | 결과 |
| --- | --- | --- |
| 공식 최종 평가 · hidden layout 3개 · 35개 팀 | 50점 만점의 평균 점수, 동점이면 rate | LoopRUA 50.00점, 초당 0.393점. 50.00점을 받은 다른 한 팀은 초당 0.163점. 3–5위는 35.00, 35.00, 28.33점. [Table I][table1] |
| 로컬 평가 · 쓰지 않은 무작위 layout | 50점에서 episode를 멈추는 recorder와 시간 제한까지 실행하는 official evaluator | 모든 episode에서 만점. rate는 초당 0.60 ± 0.10점과 0.58 ± 0.12점(평균 ± 표준편차). control step당 CPU 계산 시간은 중앙값 4.9 ms. [§V-B][solve] |
| 제출한 configuration의 verification | parallel search의 후보 대 parallel search의 수정이 들어가지 않은 configuration | 평균 rate 초당 0.602점 대 0.506점, p < 10⁻¹³. [§V-D][contribution] |
| 전체 verification | 수정 15건. agent 하나가 11건, parallel search가 4건 | 7건 기각. parallel search의 4건 중 3건 통과. [§V-D][contribution] |
| 같은 프로그램 두 번 실행 · 더 짧은 ablation 제한 | 수정하지 않은 프로그램끼리 | episode의 94%에서 만점. 만점을 놓친 episode는 30점에서 끝난다. [§V-C][robust] |
| 환경 속성 하나 변경 · 같은 제한 | 옷과 manikin 사이의 friction 제거, 옷 크기 −5%와 +5% | layout의 88%, 38%, 63%에서 만점. [§V-C][robust] |
| active look 제거 · closed loop | active look만 뺀 같은 프로그램 | 모든 episode에서 pickup 5점뿐. [§V-G][perception] |

**순위는 layout 세 개로 정해졌다.** 두 팀이 50.00점을 받았고 rate가 순위를 갈랐다. 초당 0.393점 대 0.163점으로 2.4배다. 22개 팀은 pickup 5점 이하에 그쳤다. hidden layout에서의 rate는 로컬 평균 두 값보다 낮은데, 저자는 해당 episode를 볼 수 없어 원인을 확인하지 못했다고 밝힌다. 로컬 rate 가운데 0.393 이하는 6%뿐이고, 무작위로 세 개를 뽑아 평균이 그 이하일 확률은 약 1%여서 표본 변동만으로는 설명하기 어렵다. 필자가 덧붙이는 비교로, [HiPhys-RSI는 과제마다 고정한 training configuration 열 개로 수정을 평가했고 hidden instance에서는 100개 과제 중 70개에서 task score가 낮아졌다](/paper/p/2612.35965/). 70개라는 수는 그 글에서 센 값이다. LoopRUA는 hidden layout에서 점수를 지켰고 속도만 떨어졌다. [§V-B][solve] · [Table I][table1]

**7건 중 5건이라는 수가 말해 주는 범위.** verification이 이 논문의 핵심 비교다. 대조군, 쓰지 않은 layout, 통과 기준, 분석 방법을 고정하고 시험하는 수정을 켰는지만 바꾼다. verification에 올라온 수정 15건은 모두 그만큼 유망하다고 판단된 것들이었다. 탈락한 7건 중 5건은 replay, 소수의 layout에서 한 pilot, 보관된 episode로 낸 추정치가 유리하다고 본 수정이었다. 그 5건 중 2건은 채택했다면 프로그램이 나빠졌을 것이다. 짧은 hem pass와 평균 rate를 4% 낮춘 수정이다. agent가 실패 원인으로 처음 내놓은 설명이, 그 원인을 확인하려고 따로 한 측정 뒤에 바뀐 사례도 13건 기록됐다. [§V-D][contribution]

이 수치는 한 번의 개발 이력에서 나왔다. 싼 증거만으로 수정을 받아들이는 두 번째 loop는 원문에 보고되지 않았으므로, 이 기록이 보여 주는 것은 싼 증거가 유리하다고 본 수정을 전체 test가 기각했다는 사실까지다. gate가 없었다면 최종 프로그램이 얼마나 나빠졌을지는 측정하지 않았다. verification마다 layout을 몇 개 썼는지도 나오지 않아, 한 번의 test가 얼마나 작은 효과까지 가려낼 수 있었는지 독자는 판단할 수 없다. parallel search는 대부분의 가설을 싼 screen에서 탈락시켰는데, screen이 잘못 버린 아이디어가 있었는지는 세지 않았다.

**복구는 얼마나 자주 필요했나.** 기록된 episode의 63%는 여섯 stage를 한 번 거치는 것으로 만점을 받았다. 29%는 30점이나 40점까지 얻은 뒤 한 번에서 네 번의 reseat으로 나머지 점수를 얻었다. 남은 8%에서는 supervisor가 stage를 반복했다. 대부분 neck stage만 반복했고, hem pass나 carry를 반복한 경우는 전체 episode의 2%였다. 세 경우의 평균 rate는 초당 0.65점, 0.58점, 0.32점이다. 첫 복구 전까지의 동작이 같다고 가정하면 reseat만으로는 만점 비율이 최대 92%, neck stage 반복까지 더하면 98%다. garment state를 보고 앞선 stage를 골라야 했던 경우는 2%뿐이다. typed refusal은 기록된 모든 episode에서 나왔고 중앙값은 두 번이다. 절반 이상은 얼굴 아래에 collar의 앞 가장자리가 없다는 답인데, 프로그램은 이를 collar가 턱을 지났다는 뜻으로 읽는다. [§V-F][recovery]

**반복 실행의 변동과 환경 변화.** 시뮬레이터는 결정론적이지 않다. 그래서 저자는 먼저 수정하지 않은 프로그램을 두 번 돌렸고, 그 episode의 94%에서 만점이 나왔다. friction을 없앴을 때의 88%는 이 변동 안에 있고, 만점을 받은 episode는 초당 0.94점으로 원래의 0.60점보다 빨랐다. 옷 크기는 사정이 다르다. −5%와 +5%에서는 모든 episode가 stage를 한 번 이상 반복했다. 실패한 episode는 pickup 점수에 머물거나 slide 뒤에 멈췄다. 저자는 entry와 slide의 경로가 challenge의 옷에 맞춘 상수이기 때문일 것으로 본다. 이 ablation은 더 짧은 시간 제한과 조건당 적은 수의 layout으로 실행했고, 저자는 큰 효과만 해석한다. [§V-A][setup] · [§V-C][robust]

### 전용 perception이 꼭 필요한가

offline 비교는 기록해 둔 관측에 여러 방법을 적용하고 시뮬레이터 상태를 ground truth로 쓴다. 천은 collar pinch와 hem pinch 직전의 기록 시점에서 시험한다. pinch는 천의 가장자리를 손가락 사이에 집는 파지다. 이 시점들에 천 목표가 32개 있고, 그중 두 시점에는 hem이 얼굴 앞을 지나지 않아 목표가 없다. query의 threshold를 정할 때 쓴 시점은 제외했다. 비교군은 이 자료에서 오차가 가장 낮은 변형으로 보고됐다. 아래는 Table II에서 고른 행이며, 학습 모델 기반 비교군은 표에 실린 두 버전 중 더 나은 쪽을 실었다. [§V-G][perception]

| 방법 | 찾은 목표(32개 중) | 천 오차(cm) | 의도한 panel | 목표 없는 2개 시점의 refusal |
| --- | ---: | ---: | ---: | ---: |
| Typed query와 active look | 27 | 0.6 | 27 | 2 |
| Active look 없는 typed query | 2 | 0.7 | 2 | 2 |
| Landmark prior + offset | 32 | 2.2 | 31 | 0 |
| Cloth mask로 제한한 DINOv3 matching | 32 | 1.5 | 29 | 0 |
| GPT-6.2 VLM pointing + cloth snap | 32 | 5.6 | 24 | 0 |

천 오차는 32개 전체가 아니라 typed query가 답한 목표에서 낸 평균이다. panel 열은 gripper가 의도한 panel을 잡게 되는 목표의 수다. query는 0.6 cm로 가장 정확하고, 목표가 없는 두 시점 모두에서 refusal을 돌려준 유일한 방법이다. 실제로 있는 목표 다섯 개에도 refusal을 돌려줬다. active look이 없으면 32개 중 2개만 찾는다. closed loop에서는 carry의 collar query가 매번 refusal을 돌려줘 모든 episode가 pickup 5점에 그친다. 일반적인 방법 둘은 query가 답한 수보다 많은 목표에서 의도한 panel을 잡는다. landmark prior가 31개, DINOv3 matching이 29개다. landmark prior는 다른 episode에서 맞춘, 몸의 landmark 기준 상수 offset이어서 목표 위치가 예측 가능해야 한다. 기록된 목표가 가장 잘 맞는 상수 점에서 떨어진 거리는 carry와 hem pass의 pinch에서 평균 약 1 cm, collar를 처음 seat할 때는 약 5 cm이고 이때 87%가 3 cm를 넘는다. [Table II][table2]

{% assign edge = page.figures[2] %}{% include paper-figure.html figure=edge lang="ko" %}

cloth mask 없이 고른 픽셀을 그 픽셀의 depth로 3D에 올리면 오차가 9–13 cm다. 천의 가장자리에서는 측정된 depth가 뒤쪽 표면의 값인 경우가 많기 때문이다. 그림에서 DINOv3가 고른 점은 목표에서 두 픽셀 떨어졌지만 3D 오차는 4.2 cm이고, typed query의 오차는 0.3 cm다. 몸의 정합에서는 같은 template에 표준적인 FPFH, RANSAC, ICP를 적용해도 손끝 오차가 프로그램과 같은 3.1 mm였다. 몸 쪽에서 과제에 특화된 부분은 template이다. [Fig. 4][fig4] · [§V-G][perception]

## 추가 분석

가져갈 만한 것은 수정 하나하나를 둘러싼 기록 방식이다. 가설은 꺼진 option으로 넣고, 그것을 켤 수 있는 test는 어디에도 쓰지 않은 layout에서 실행하기 전에 적어 두며, 탈락한 보고서도 memory에 남긴다. hem pass 사례는 이런 기록이 나중에 어떻게 쓰이는지 보여 준다. 기각된 아이디어가 프로그램이 스스로 잴 수 있는 조건, 곧 당김 한 번에 걸린 시간을 달고 돌아왔다.

**한계(저자).** 모든 결과는 시뮬레이션에서 얻었다. 파지 모형은 닫힌 gripper에 천의 vertex를 붙이지만 실제 파지는 미끄러질 수 있다. 점수는 몸에 가해지는 힘을 재지 않으므로 사람의 안전에 관해서는 말해 주지 않는다. 한 번 얻은 점수는 유지되고 camera로는 collar 높이를 알 수 없어서 최종 상태는 위팔에 대해서만 확인했다. 전략, 몸의 template, landmark는 옷 한 벌과 앉은 몸 하나에 맞춘 것이고, 다른 과제에는 시뮬레이터 상태에 기대는 개발이 다시 필요하다. [§V-H][limits]

**한계(필자의 판단).** verification이 필요하다는 주장은 verification을 건너뛴 실행 없이 한 번의 개발 이력에 근거한다. 원문은 test마다 쓴 layout과 episode 수, 들어간 계산 비용을 밝히지 않고 code나 log도 연결하지 않았다. 프로그램을 이루는 두 원칙은 사람 감독자에게서 나왔으므로, 이 결과는 감독을 받으며 일한 agent의 성과로 읽어야 한다. [§IV-B][rsi] · [§V-D][contribution]

**확인 제안.** verification을 거친 수정 15건마다 어떤 종류의 싼 증거가 있었는지, 그 증거가 예측한 효과, reset부터의 test에서 잰 효과, 쓴 layout 수를 한 행씩 공개하면 replay, 소규모 pilot, 보관 episode 추정치 중 어느 것이 가장 자주 빗나갔는지 알 수 있다.

[problem]: https://arxiv.org/html/2612.40549v1#S3
[related]: https://arxiv.org/html/2612.40549v1#S2.SS2
[agent]: https://arxiv.org/html/2612.40549v1#S4.SS1
[rsi]: https://arxiv.org/html/2612.40549v1#S4.SS2
[eq2]: https://arxiv.org/html/2612.40549v1#S4.E2
[verification]: https://arxiv.org/html/2612.40549v1#S4.SS3
[queries]: https://arxiv.org/html/2612.40549v1#S4.SS4
[program]: https://arxiv.org/html/2612.40549v1#S4.SS5
[setup]: https://arxiv.org/html/2612.40549v1#S5.SS1
[solve]: https://arxiv.org/html/2612.40549v1#S5.SS2
[robust]: https://arxiv.org/html/2612.40549v1#S5.SS3
[contribution]: https://arxiv.org/html/2612.40549v1#S5.SS4
[strategy]: https://arxiv.org/html/2612.40549v1#S5.SS5
[recovery]: https://arxiv.org/html/2612.40549v1#S5.SS6
[perception]: https://arxiv.org/html/2612.40549v1#S5.SS7
[limits]: https://arxiv.org/html/2612.40549v1#S5.SS8
[table1]: https://arxiv.org/html/2612.40549v1#S5.T1
[table2]: https://arxiv.org/html/2612.40549v1#S5.T2
[fig2]: https://arxiv.org/html/2612.40549v1#S1.F2
[fig3]: https://arxiv.org/html/2612.40549v1#S4.F3
[fig4]: https://arxiv.org/html/2612.40549v1#S5.F4
[phyrc]: https://emprise.cs.cornell.edu/phyrc/challenge-2027/

### 관련 논문

- [RUA-Arena가 연습으로 만든 agent의 code와 memory를 동결한 뒤 시뮬레이션 tabletop의 held-out 조건에서 평가하는 방법](/paper/p/2612.37516/)
