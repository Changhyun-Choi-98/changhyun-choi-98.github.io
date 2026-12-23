---
layout: paper-brief
nav_exclude: true
section: paper
title: "StreamingRUA: Physical Choices Are All You Need for Streaming Robot-Use Agents"
description: "StreamingRUA kept the final target reachable 0.78 s longer than pursuit in a Fetch simulation. Why did both succeed on only 1 of 112 voice corrections?"
paper_id: "arxiv:2612.37232"
permalink: /paper/p/2612.37232/
comment_id: "paper-2612.37232"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Ruotong Wang"]
affiliations: ["Rutgers University"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: https://arxiv.org/abs/2612.37232v1
aliases: ["StreamingRUA", "Physical Choices", "Last Reversible Moment"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37232v1
  - label: Code
    url: https://github.com/mikamikasuki/StreamingRUA
  - label: Experiment records
    url: https://github.com/mikamikasuki/StreamingRUA/tree/e6e30729bd60c1a19014750601e7d807761e76b9/data
summary: "StreamingRUA chooses motions that leave several targets reachable while a language model decides. In simulation this bought 0.78 s for spoken revisions, yet both StreamingRUA and a controller following the latest command finished only 1 of 112."
summary_ko: "StreamingRUA는 언어 모델의 답을 기다리는 동안 여러 목표에 도달할 수 있도록 팔의 움직임을 정한다. Fetch 시뮬레이션에서 음성 지시 변경에 대응할 시간이 0.78초 늘었지만, 최신 명령을 따라간 제어기와 마찬가지로 112회 중 1회만 최종 목표에 도착했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.control-theory, domain.optimization, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.theory, contribution.method, contribution.empirical-analysis, artifact.theorem, artifact.controller, system.rua, role.planner, role.controller, agent.replanning, goal.control-responsiveness, goal.robustness]
featured_tags: [system.rua, contribution.theory, execution.asynchronous-inference, control.mpc, metric.simulation-success-rate]
conditions:
  - label: "Joint reachability, separation law and last reversible moment"
    source: "§§2–3 and 7, Theorems 1–3, Appendix B"
    tags: [methodrole.proposed-method, protocol.theoretical-proof, object.partial-observability]
  - label: "Two individually reachable targets · seven simulated arms, 64 layouts each"
    source: "§4, Fig. 2, Appendix C, Table 5, Appendix P"
    tags: [evalenv.simulation, evalcoverage.multi-embodiment-evaluation, armcount.single-arm, armmodel.franka-panda, armmodel.ur5e, armmodel.kuka-lbr-iiwa, armmodel.kinova-gen3, sim.mujoco, envframework.robosuite, envframework.gymnasium, bench.meta-world, task.reaching, metric.success-rate, statistics.confidence-interval, dataquality.calibration]
  - label: "Panda and Fetch · projected endpoint and margin maximization"
    source: "§§4–5, Eqs. 6–8, Appendix D, Tables 6–7"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.single-arm, armmodel.franka-panda, task.reaching, action.cartesian-delta, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.latency, statistics.paired-trials]
    sensors:
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Same fixtures · rolling MPC, centering, mean pursuit and waiting"
    source: "§5, Fig. 3, Table 6"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.franka-panda, task.reaching, control.mpc, execution.receding-horizon, probe.matched-baseline, metric.success-rate, metric.latency]
  - label: "Projected center substituted into rolling MPC with matched target jumps"
    source: "§5, Proposition 1 and Table 7"
    tags: [methodrole.ablation, evalenv.simulation, control.mpc, probe.controlled-ablation, robust.object-perturbation, statistics.paired-trials, metric.success-rate]
  - label: "Reserve for actuation error · Panda and a simulated actuator with hidden lag and backlash"
    source: "§§5–6, Fig. 4 and Appendices E–F"
    tags: [methodrole.proposed-method, evalenv.simulation, task.reaching, robust.latency-shift, probe.stress-test, metric.success-rate, statistics.confidence-interval]
  - label: "FetchReach · StreamingRUA with a frozen Qwen2.5-0.5B-Instruct text interpreter"
    source: "§6, Fig. 6 and Appendix G, pp. 16–17"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, methodrole.frozen-tool, family.llm, lineage.llm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, envframework.gymnasium, sim.mujoco, armcount.single-arm, task.reaching, modality.language, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, robust.object-perturbation, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, modality.depth, modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, use.controller-feedback, stage.inference-only]
  - label: "FetchReach · pursuit of provisional A with immediate revision under the same local model"
    source: "§6 and Appendix G, pp. 16–17"
    tags: [methodrole.baseline, modelname.qwen, family.llm, evalenv.simulation, envframework.gymnasium, sim.mujoco, task.reaching, modality.language, execution.asynchronous-inference, execution.closed-loop, metric.success-rate, metric.latency, statistics.paired-trials]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "FetchReach · fixed recorded replies, exact geometry and changed disclosure ticks"
    source: "Appendix G.1, pp. 16–17"
    tags: [methodrole.ablation, evalenv.offline-replay, task.reaching, protocol.offline-evaluation, probe.counterfactual-test, robust.latency-shift, metric.success-rate]
  - label: "Panda cup and four parcels · known reversal, 80 or 90 ms turn"
    source: "§7, Fig. 5, Appendix I.1"
    tags: [evalenv.simulation, sim.mujoco, armmodel.franka-panda, armcount.single-arm, eef.tool, object.intermittent-contact, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Paired catch trajectories with bracket contact disabled"
    source: "Fig. 5 and Appendix I.1"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, eef.tool, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
  - label: "Panda catch · Revise and Fresh text updates with GPT-6.3 Astra, six receivers"
    source: "§8, Eq. 15, Appendices I.2–I.5 and Table 12"
    tags: [evalenv.simulation, sim.mujoco, armmodel.franka-panda, armcount.single-arm, eef.tool, family.llm, modality.language, object.partial-observability, execution.asynchronous-inference, robust.latency-shift, metric.latency, metric.success-rate, statistics.paired-trials, statistics.confidence-interval, repro.per-trial-results]
  - label: "Fetch · Gemini Live Duplex 1 and StreamingRUA with spoken revisions"
    source: "§8, Appendices O–P, Table 14"
    tags: [methodrole.proposed-method, methodrole.frozen-tool, evalenv.simulation, envframework.gymnasium, sim.mujoco, armcount.single-arm, task.reaching, modality.language, modality.audio, execution.closed-loop, execution.asynchronous-inference, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Fetch · separate live sessions for latest-command pursuit and rolling MPC"
    source: "Appendix O and Table 14"
    tags: [methodrole.baseline, evalenv.simulation, envframework.gymnasium, sim.mujoco, task.reaching, modality.audio, modality.language, control.mpc, execution.receding-horizon, execution.asynchronous-inference, metric.success-rate, metric.latency]
  - label: "Fetch · earlier recorded commands or correct command after the deciding word"
    source: "Appendix O, Table 14, last two rows"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, probe.counterfactual-test, robust.latency-shift, task.reaching, metric.success-rate, statistics.confidence-interval]
  - label: "Panda · pin insertion into a spring-mounted slot during live inference"
    source: "Table 1 and Appendix H, pp. 17–18"
    tags: [evalenv.simulation, sim.mujoco, armcount.single-arm, armmodel.franka-panda, eef.tool, task.insertion, object.tight-tolerance, control.torque-control, modality.language, execution.asynchronous-inference, robust.latency-shift, metric.success-rate, metric.latency, goal.contact-safety]
    sensors:
      - [site.fixture, signal.normal-force, origin.simulated, use.evaluation-only]
  - label: "FetchPush · geometry-dependent selection of contact motions"
    source: "§6, Appendix L.2 and Appendix P"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, envframework.gymnasium, learning.supervised-learning, mechanism.regression, statistics.paired-trials, metric.success-rate]
  - label: "Public code, text assignments and target-level scores"
    source: "mikamikasuki/StreamingRUA at e6e3072, docs/evidence.md, data/updates.csv and data/outcomes.csv"
    tags: [release.open-code, release.open-data, release.evaluation-code, access.public-download, repro.evaluation-script, repro.per-trial-results, repro.environment-spec, repro.seeds, datasource.simulation-data, annotation.success-label]
figures:
  - image: /paper/p/2612.37232/images/choices.png
    alt:
      en: "Two paths diverge as the model rules out tray C and finally names A. A graph connects targets that cannot share the next commands."
      ko: "모델이 쟁반 C를 제외하고 A를 지목하는 동안 갈라지는 두 경로와 함께 유지할 수 없는 목표를 이은 그래프."
    caption:
      en: "Read B downward. The red path loses A before the first reply. In D the dashed edge shows a different constraint. If the reply is still missing at tick 5, even the best path cannot preserve both A and C."
      ko: "B를 위에서 아래로 읽으면 빨간 경로는 첫 답변이 오기도 전에 A를 놓친다. D의 점선은 tick 5까지 답이 없으면 어떤 경로로도 A와 C를 함께 남길 수 없다는 뜻이다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.37232v1#page=1
  - image: /paper/p/2612.37232/images/markers.png
    alt:
      en: "A simulated Fetch arm over four colored markers, time courses of error to blue C and paired outcomes across 512 layouts."
      ko: "색이 다른 마커 네 개 위의 Fetch 팔과 파란 C까지의 오차 변화, 512개 배치의 결과를 비교한 그래프."
    caption:
      en: "In B the curves use the final position of C even before the shift. Only the blue trajectory drops below the dotted tolerance by 320 ms. In C, compare 199 gains with seven losses."
      ko: "B는 마커가 움직이기 전에도 C의 최종 위치를 기준으로 오차를 그렸다. 320 ms까지 허용 오차를 나타낸 점선 아래로 내려간 경로는 파란색뿐이다. C에서 새로 성공한 199건과 반대로 실패한 7건을 비교할 수 있다."
    locator: "Fig. 6 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.37232v1#page=17
  - image: /paper/p/2612.37232/images/boundary.png
    alt:
      en: "Joint success across seven simulated arms plotted against millimeters and normalized separation, followed by predicted versus measured critical distances."
      ko: "시뮬레이션 로봇 팔 7종의 두 목표 달성률을 거리와 정규화한 간격으로 그린 그래프와 임계 거리의 예측값 및 측정값."
    caption:
      en: "A and B show the same trials. The solid lines fall together near a load of one in B while the dashed lines show what the arms can do when told the target in advance."
      ko: "A와 B는 같은 실험이다. B에서 목표 간격을 남은 이동량으로 정규화하면 실선이 1 근처에서 함께 떨어진다. 점선은 처음부터 목표 하나를 정해 준 경우다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37232v1#page=4
  - image: /paper/p/2612.37232/images/bracket.png
    alt:
      en: "The cup bracket overlaps a neighboring parcel on the predicted early path and clears it after a later turn. The table compares gains with and without bracket contact."
      ko: "방향을 바꾸는 시점에 따라 컵 지지대와 옆 물체가 겹치거나 멀어지는 모습과 지지대 충돌을 허용하거나 끈 경우의 결과."
    caption:
      en: "Both controllers know the reversal at 80 ms. Turning at 90 ms changes the predicted minimum gap from −6.65 to +2.27 mm in this layout. Compare the first two rows to see how much the bracket matters across all 320 layouts."
      ko: "두 제어기 모두 80 ms에 방향을 바꾸라는 지시를 받는다. 이 장면에서는 90 ms에 방향을 바꾸면 예상 최소 간격이 −6.65 mm에서 +2.27 mm로 바뀐다. 오른쪽 표의 첫 두 행에서 320개 배치 전체에 걸친 지지대 충돌의 영향을 비교할 수 있다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.37232v1#page=8
---

## At a Glance

- **Problem.** An arm can start toward the wrong target while a language model is deciding. Even a correct answer may arrive too late to reverse course.
- **Contribution.** StreamingRUA finds sets of requests a single policy can still satisfy, depending on what the model says next.
- **Novelty.** One test checks how far the arm can move. Another checks how long two targets can share a motion. The controller aims inside their common region to leave room for error.
- **Evidence.** In simulated FetchReach, two controllers each received 384 correct answers in 512 trials. StreamingRUA reached 318 targets and pursuit with immediate correction reached 126.
- **Limitation.** The exact test assumes independent control bounds on each axis. In a separate speech experiment, almost all correct revisions arrived after the measured deadline.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Can the arm still put the cup on any clean tray?

The arm in Figure 1 has eight commands to place a cup. The model rules out tray C after command four and identifies A after command six. An arm that guesses C has already moved too far right to reach A by the first reply. StreamingRUA takes one step left, holds for three commands, then moves left while A and B are still possible. When A is confirmed, the last two commands suffice. Both arms hear the same words at the same times. [Fig. 1](https://arxiv.org/pdf/2612.37232v1#page=1)

Each request specifies a target and the reports that reveal it. Until observations differ, even if both histories are silent, one policy must issue the same commands. A **physical choice** is a set of requests one policy can satisfy under all allowed disturbances. Fix the reporting protocol and sum the probabilities in each feasible set. The largest sum gives the best guaranteed success. [§2, Theorem 1](https://arxiv.org/pdf/2612.37232v1#page=2)

Consider equally likely targets at −1 and +1. Starting at zero, the arm can move one unit per command. With two commands available, it can wait one tick and still reach either target. Delaying the answer until both commands are spent halves the best guaranteed success, even though each target is individually reachable.

### How the controller picks the next command

On each independently controlled axis, a command between −1 and +1 scales a maximum displacement. A bounded disturbance follows, and the next observation reveals the resulting position. StreamingRUA uses two tests on **every** axis. [§3, Eqs. 2–4](https://arxiv.org/pdf/2612.37232v1#page=3)

1. **Is each target reachable?** The distance to it cannot exceed its tolerance plus remaining travel, after reserving each step’s disturbance bound. At disclosure, the smallest surplus across axes calculated without this reserve is the margin.
2. **Can two targets share the same motion?** Subtract both tolerances from their separation. Without disturbances, this gap must fit within twice the motion left after the last shared command. From a common position the two branches can then travel in opposite directions. With disturbances, use the smallest remaining budget across all shared commands, accounting for each command's own disturbance too. Testing each request against itself catches a final disturbance too large to correct.

Pairwise tests suffice on each axis because intervals on a line that overlap in pairs share a point. A coupled speed limit can break this logic. Three unit disks centered on an equilateral triangle of side 1.9 overlap in pairs but share no point. [§3, limits of the law](https://arxiv.org/pdf/2612.37232v1#page=3)

At each tick the controller drops requests ruled out by the reply or individual tests and connects incompatible pairs. It chooses the set with the highest probability sum and no internal edge. It keeps that commitment, narrowed by new reports, while feasible. Otherwise it searches again. An empty selection triggers a move toward the conditional mean. [Appendix B.6](https://arxiv.org/pdf/2612.37232v1#page=12)

Working backward from the deadline gives a box of positions preserving the selected targets. The controller aims at its center, clipped to what one command can reach. With a reachable interval [−1, 1] and a required interval [0, 2], the midpoint of the overlap is 0.5. Aiming at 1 doubles the room for error. [§5, Proposition 1](https://arxiv.org/pdf/2612.37232v1#page=5)

A calibration pulse followed by eleven zero commands measures how long a command keeps moving the hand. Adding the remaining effect and drift to the observed position predicts the endpoint under zero further input. The controller divides the desired endpoint change by each axis’s calibrated response, clips the command, executes it and observes again. On Panda, one command contributes 0.55 nominal steps with one tick left and 1.23 with eight. [Eq. 6](https://arxiv.org/pdf/2612.37232v1#page=4) · [Appendix D](https://arxiv.org/pdf/2612.37232v1#page=13)

### A marker moves while the model reads

In the FetchReach example, the provisional goal is A. An external RGB-D camera tracks four colored spheres. The system fits their known radius to depth points and keeps the last estimate on a missed detection. It gives A probability 0.4 and each alternative 0.2. Every 40 ms the controller updates the geometry, checks for a reply and schedules one command. At 160 ms the fixture shifts and a frozen Qwen2.5-0.5B-Instruct receives the text naming the final marker. [Appendix G](https://arxiv.org/pdf/2612.37232v1#page=16)

If no reply arrives by tick five, the planner aims at the mean. In Figure 6 the model names C at 204 and 205 ms in separate runs. Both arms can switch to C, but the one pursuing A is too far away to finish by 320 ms. StreamingRUA succeeds, planning with 0.50 steps of tolerance to leave 1.6 mm of the 0.55-step allowance for sensing error. [Fig. 6 and Appendix G.3](https://arxiv.org/pdf/2612.37232v1#page=17)

{% assign markers = page.figures[1] %}{% include paper-figure.html figure=markers lang="en" %}

### Why three controllers score differently on one correct answer

A separate Panda simulation tests three simple rules for moving before a reply. A cup must catch one of four falling parcels. Two scanners each distinguish the members of one pair. A text update determines which scanner is active. Every parcel remains equally likely. In the Revise protocol GPT-6.3 Astra gets the initial instruction at reset and an update at 80 ms. [Appendices I.1–I.2](https://arxiv.org/pdf/2612.37232v1#page=18)

Consider [text assignment 3, layout 6](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/data/updates.csv#L5). Run and Brake start left at 40 ms. At 80 ms the update switches the scanner to the right. Before knowing its content, Brake decelerates, Run continues left and Gate remains at rest. Here one simulated second takes 64 wall seconds. Dividing the model’s 2,532.45 ms response time by 64 and rounding up gives 40 simulated milliseconds. The correct answer arrives at 120 ms. All three use it at 160 ms. If it had been missing, they would have followed the initial instruction while still accepting later edits. [Timing definitions](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/docs/evidence.md#the-512-text-assignments)

To measure what was still possible, the author withheld the final answer in replay. At each millisecond the test projects position and velocity to all allowed cup entry times. The first exclusion occurs as soon as either parcel on the opposite side becomes unreachable. Run lost one option at 115 ms, before the reply arrived. Brake and Gate would first lose one at 187 and 193 ms, both after the decision at 160 ms. [Appendix I.4](https://arxiv.org/pdf/2612.37232v1#page=19)

The requested pair becomes public at 368 ms, when the active scanner can also identify its member. Everyone learns the exact identity at 460 ms. The simulator scores the full 820 ms trajectory separately for each possible target. Run passed none, Brake passed target 3 alone and Gate passed targets 2 and 3. The timing test had yet to rule out either target for Brake. It could not guarantee that both attempts would succeed. [Four grades per controller](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/data/outcomes.csv#L2330-L2341)

## Evidence

### When does braking pay?

Two query protocols and two simulation speeds gave 512 text calls. Six controllers and four targets per call produced 12,288 scores. I joined the records by assignment number and counted successes for Revise at clock ratio 64, covering 32 layouts, two starting sides and two update types. [Released analysis](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/scripts/analyze.py) · [Appendix I.3](https://arxiv.org/pdf/2612.37232v1#page=19)

| Simulated Panda catch | Reversed | Confirmed | Equal mixture |
| --- | ---: | ---: | ---: |
| Run | 2/256 | 115/256 | 117/512 (22.85%) |
| Brake | 105/256 | 91/256 | 196/512 (38.28%) |
| Gate | 116/256 | 118/256 | 234/512 (45.70%) |

Braking bought 103 catches on reversals and cost 24 on confirmations. Holding these conditional rates fixed, a reversal probability of q gives Brake an advantage of 40.23q − 9.38(1 − q) percentage points over Run. The 18.9% crossover compares only Brake with Run. At equal odds Gate beat Brake by 7.42 percentage points, with a 95% interval of 4.69 to 9.77. [Eq. 15](https://arxiv.org/pdf/2612.37232v1#page=8) · [Appendix I.3](https://arxiv.org/pdf/2612.37232v1#page=19)

Table 12 measures a separate gain of 8.20 points. If the update stays hidden through 268 ms, the same initial motion can preserve at most two successes under one scanner assignment and one under the other. With four equiprobable targets and two assignments the ceiling is 3/8, or 37.50%. Gate can use the answer earlier. Its 45.70% exceeds that ceiling by 8.20 points. [Appendix I.2](https://arxiv.org/pdf/2612.37232v1#page=19) · [Table 12](https://arxiv.org/pdf/2612.37232v1#page=20)

### What changes if the correct answer is already available?

In a separate test both controllers know the reversal at 80 ms. Across 320 new layouts, two starting directions and four targets, continuing for 10 ms before turning raised catches from 911 to 1,227 out of 2,560. The earlier turn could sweep the cup bracket into a neighboring parcel. Disabling only bracket collisions reduced the gain from 12.34 to 1.48 percentage points. A controller allowed to turn early can always wait. A controller forced to turn early loses that option. [§7](https://arxiv.org/pdf/2612.37232v1#page=7) · [Appendix I.1](https://arxiv.org/pdf/2612.37232v1#page=18)

{% assign contact = page.figures[3] %}{% include paper-figure.html figure=contact lang="en" %}

### How well do the two tests predict success?

For Fetch, Sawyer, Panda, UR5e, IIWA, Kinova3 and Jaco, the author tested 64 simulated layouts per arm. The arm aimed midway for two, four or six shared commands, leaving one to four after disclosure. Among pairs that succeeded individually, the mean joint success across arms was 92.5% below the predicted separation limit and 2.4% above it. The boundary is exact in the independent-axis model. The fitted actuator response varies with direction on the simulators. [§4](https://arxiv.org/pdf/2612.37232v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.37232v1#page=13)

{% assign boundary = page.figures[2] %}{% include paper-figure.html figure=boundary lang="en" %}

On 512 separate Panda layouts, the sign of the margin at disclosure classified 98.9% of 14,195 outcomes across five controllers. Rolling model predictive control (MPC) and StreamingRUA predicted the same best success on every layout. Their actual prior-weighted scores were 91.18% and 93.92%. Both start with the same command. From the second onward, MPC keeps choosing the midpoint of the overlap. [Fig. 3](https://arxiv.org/pdf/2612.37232v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.37232v1#page=13)

On 256 fresh layouts the targets jumped by 0.25 steps per axis at disclosure. Giving MPC the projected-center rule raised success from 87.66% to 90.34%. Both planners reached 90.34% with the rule. This isolates a way to choose among equally good nominal actions that an existing planner can adopt. [Table 7](https://arxiv.org/pdf/2612.37232v1#page=14)

For the camera task in Figure 6, StreamingRUA beat pursuit on revisions by 197/384 to 2/384 and trailed on confirmations by 121/128 to 124/128. The overall gain was 37.50 percentage points. Qwen read every B as D under both controllers. On the first 128 layouts, the advantage over rolling MPC was just 3.91 points with a 95% interval from −3.13 to 10.94. [Appendix G](https://arxiv.org/pdf/2612.37232v1#page=16)

### What did an extra 0.78 seconds buy?

A simulated Fetch arm has eight seconds to finish within 5 cm of the requested site among four. Gemini Live Duplex 1 receives speech in 100 ms packets and roughly one image per second. The arm can accept a spoken command every 250 ms. From tick 21 all controllers track the latest command with the same feedback. Each uses a separate live session. [Appendix O](https://arxiv.org/pdf/2612.37232v1#page=26)

| 112 spoken revisions | Pursuit | Rolling MPC | StreamingRUA |
| --- | ---: | ---: | ---: |
| Last reversible moment | 4.34 s | 5.15 s | 5.12 s |
| Planning per episode | 1.8 ms | 61.9 ms | 7.5 ms |
| Live completion | 1/112 | 3/112 | 1/112 |
| Replay with commands up to 500 ms earlier | 5.7% | 9.8% | 11.6% |
| Replay with correct command just after the deciding word | 37.5% | 58.0% | 62.5% |

The **last reversible moment** is the latest tick from which recovery can succeed. With deterministic dynamics, correct replies and timing independent of motion, only replies inside the added interval benefit. The author tries three feedback gains from each recorded state to estimate this deadline. [Theorem 3](https://arxiv.org/pdf/2612.37232v1#page=6)

Of 69 correct commands in the StreamingRUA sessions, 68 arrived after that measured deadline. All three controllers completed the 16 unchanged requests, which are outside the table. The last two rows change command timing or content in replay. The 62.5% score describes what the arm could do with a timely correct command. [Table 14](https://arxiv.org/pdf/2612.37232v1#page=27)

## Further Analysis

For a mid-motion correction, I would log the first tick when a new command can affect the arm alongside the last tick when a recovery still works.

**Limitation (my reading).** The three feedback gains in [Appendix O](https://arxiv.org/pdf/2612.37232v1#page=26) establish feasible recoveries, but another controller might succeed later.

**Proposed check.** Replay the same Fetch states with a wider set of gains and count how many of the 68 late commands become usable without changing their timing.

### Related Papers

- [SpecRUA prepares perception queries during a lift](/paper/p/2612.14929/). Compare what the agent can compute early with which physical moves it can afford to make early.
- [StreamRUA rechecks queued grasps against the latest object pose](/paper/p/2612.26902/). Its goal can stay fixed while the object moves. Here the requested goal itself can change.
- [LiveRUA measures braking and completion after an interruption](/paper/p/2612.34811/). Its soft stop begins on a monitor signal, whereas Brake here slows before it knows which way the instruction changed.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 언어 모델이 답을 고르는 동안 팔이 엉뚱한 목표를 향해 움직이면, 정답을 받아도 제때 방향을 바꾸지 못할 수 있다.
- **기여.** StreamingRUA는 다음에 어떤 답이 오더라도 하나의 policy로 대응할 수 있는 요청들을 묶는다.
- **Novelty.** 목표 하나까지 갈 수 있는 거리와 두 목표가 같은 동작을 공유할 수 있는 시간을 따로 계산한다. 두 목표를 모두 남길 수 있는 영역의 중심으로 움직여 오차에 대비한다.
- **검증.** FetchReach 시뮬레이션에서 두 제어기 모두 512회 중 384회 정답을 받았다. StreamingRUA는 318회, 첫 목표를 따라가다 답을 받는 즉시 방향을 고친 제어기는 126회 성공했다.
- **한계.** 두 검사로 정확하게 판정할 수 있는 조건은 축마다 독립적으로 제어 입력을 제한하는 경우다. 별도의 음성 실험에서는 올바른 수정 명령도 대부분 실험에서 측정한 시한을 넘겨 도착했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 어느 쟁반이 깨끗한지 알아낸 뒤에도 컵을 옮길 수 있을까?

그림 1의 로봇 팔에는 컵을 내려놓기까지 명령을 여덟 번 내릴 시간이 있다. 네 번째 명령이 끝나면 모델이 C를 제외하고, 여섯 번째 명령 뒤에 A를 지목한다. 처음부터 C로 짐작하고 오른쪽으로 움직인 팔은 첫 답변을 받을 때 이미 A에서 너무 멀어졌다. StreamingRUA는 왼쪽으로 한 번 이동하고 세 번 기다린다. A와 B로 후보가 좁혀지면 둘 다 갈 수 있는 범위에서 왼쪽으로 움직인다. A가 확정됐을 때 남은 두 번의 명령으로 충분히 도착한다. 두 팔이 들은 답변과 시점은 모두 같았다. [그림 1](https://arxiv.org/pdf/2612.37232v1#page=1)

요청 하나는 목표와 그 목표를 알려 주는 정보의 내용 및 시점으로 정해진다. 아무 답이 없는 동안을 포함해 관측이 같은 요청들에는 같은 명령을 내려야 한다. 허용된 외란 범위에서 하나의 policy로 어느 요청이 와도 성공을 보장할 수 있는 집합을 **physical choice**라고 한다. 정보가 들어오는 규칙을 고정하고 집합별로 요청 확률을 더하면 그중 가장 큰 값이 보장 가능한 최대 성공 확률이다. [§2, 정리 1](https://arxiv.org/pdf/2612.37232v1#page=2)

목표가 같은 확률로 −1 또는 +1에 정해지고 팔은 원점에서 출발한다고 하자. 한 번에 한 칸씩 두 번 움직일 수 있다. 첫 명령 직후에 답이 오면 한 번 기다렸다가 어느 쪽으로든 갈 수 있다. 두 번째 명령 뒤에 답이 오면 출발할 때는 각각 도달할 수 있던 두 목표 중 하나만 선택할 수 있어 성공 확률이 절반으로 줄어든다.

### 목표 후보를 고르고 다음 명령을 만드는 방법

각 축에서 −1부터 +1 사이의 명령에 그 시점의 최대 이동량을 곱한 만큼 움직인다. 여기에 일정 범위의 외란이 더해지고 다음 관측에서 결과 위치가 드러난다. 제어기는 **모든 축**에서 다음 두 조건을 확인한다. [§3, 식 2–4](https://arxiv.org/pdf/2612.37232v1#page=3)

1. **한 목표까지 갈 수 있는가?** 목표까지의 거리가 허용 오차와 남은 이동량의 합 이하여야 한다. 시점마다 외란의 상한만큼 이동량을 미리 뺀다. 정답이 공개된 순간에 외란을 0으로 놓고 계산한 축별 여유의 최솟값을 margin이라고 한다.
2. **두 목표를 구별할 때까지 같은 동작을 써도 되는가?** 목표 사이 거리에서 양쪽 허용 오차를 뺀다. 외란이 없다면 이 간격이 마지막 공통 명령 뒤에 남는 이동량의 두 배 이하여야 한다. 같은 위치에서 두 방향으로 각각 움직일 수 있기 때문이다. 외란이 있으면 공통 명령마다 그 명령 직후의 외란까지 반영해 남은 이동량을 구하고 최솟값을 쓴다. 한 목표를 자기 자신과도 비교해야 마지막 외란을 보정할 수 없는 경우를 걸러낸다.

수직선 위에서 구간들이 둘씩 겹치면 전체가 공유하는 점이 있다. 여러 축이 속도 한도를 공유하면 이 논리가 깨진다. 한 변이 1.9인 정삼각형의 각 꼭짓점에 반지름 1인 원판을 놓으면 둘씩은 겹치지만 세 원판이 함께 겹치는 점은 없다. [§3 마지막 반례](https://arxiv.org/pdf/2612.37232v1#page=3)

매 tick마다 새 답변이나 개별 검사로 탈락한 목표를 지우고 함께 유지할 수 없는 목표끼리 선으로 잇는다. 내부에 선이 없는 집합 중 확률의 합이 가장 큰 것을 선택한다. 새 답변으로 후보가 좁혀져도 남은 요청을 모두 만족시킬 수 있으면 그 집합을 유지한다. 불가능하면 다시 탐색하고, 선택할 목표가 없으면 조건부 평균 위치를 따라간다. [부록 B.6](https://arxiv.org/pdf/2612.37232v1#page=12)

마감 시점부터 거꾸로 계산해 후보들을 남길 수 있는 위치 범위를 구한다. 이 범위의 중심을 겨냥하되 한 번에 갈 수 있는 경계까지만 움직인다. 지금 갈 수 있는 구간이 [−1, 1]이고 후보들을 남기려면 [0, 2] 안에 있어야 한다고 하자. 겹치는 부분의 중앙인 0.5 대신 1까지 가면 경계까지의 여유가 두 배로 늘어난다. [§5, 명제 1](https://arxiv.org/pdf/2612.37232v1#page=5)

명령을 한 번 준 뒤 열한 번 연속 0을 입력해 손이 얼마나 더 움직이는지 측정한다. 현재 위치에 이전 명령의 남은 효과와 drift를 더하면 새 입력이 없을 때의 최종 위치를 예측할 수 있다. 원하는 최종 위치와의 차이를 축별 응답으로 나눠 범위 안으로 제한한 뒤 명령을 실행하고 다시 관측한다. Panda에서 한 명령이 최종 위치에 기여한 이동량은 마감까지 한 tick 남으면 기준의 0.55배, 여덟 tick 남으면 1.23배였다. [식 6](https://arxiv.org/pdf/2612.37232v1#page=4) · [부록 D](https://arxiv.org/pdf/2612.37232v1#page=13)

### 마커가 움직이고 나서 C라는 답이 오기까지

FetchReach의 첫 목표는 A다. 외부 RGB-D 카메라로 색이 다른 구 네 개를 추적한다. 구의 반지름을 알고 있으므로 깊이 영상에서 얻은 점들로 중심을 추정하고, 검출에 실패하면 직전 추정치를 유지한다. 제어기는 A에 0.4, 나머지 세 후보에 각각 0.2의 확률을 준다. 40 ms마다 위치 정보를 갱신하고 답변이 왔는지 확인한 뒤 다음 명령을 정한다. 160 ms에 마커를 고정한 판이 움직이고, 가중치를 고정한 Qwen2.5-0.5B-Instruct에 최종 마커를 지정하는 문장이 들어간다. [부록 G](https://arxiv.org/pdf/2612.37232v1#page=16)

다섯 번째 tick까지 답이 없으면 평균 위치를 향한다. 그림 6에서 두 실행의 모델이 C라는 답을 낸 시각은 204 ms와 205 ms다. 둘 다 이제 C로 방향을 바꿀 수 있지만 A를 따라간 팔은 마감인 320 ms까지 도착하기에 너무 멀다. StreamingRUA는 허용 오차 0.55 step 중 1.6 mm를 센서 오차에 대비해 남기고 0.50 step을 기준으로 계획해 성공했다. [그림 6과 부록 G.3](https://arxiv.org/pdf/2612.37232v1#page=17)

{% assign markers = page.figures[1] %}{% include paper-figure.html figure=markers lang="ko" %}

### 같은 정답을 받은 세 제어기의 결과가 달라진 이유

별도의 Panda 시뮬레이션에서는 답을 기다리는 동안 어떻게 움직일지 정하는 간단한 규칙 세 가지를 비교한다. 컵으로 떨어지는 물체 네 개 중 지정된 하나를 받아야 한다. 물체는 둘씩 짝을 이루고 스캐너 두 대가 각각 한 쌍 안에서 두 물체를 구별한다. 텍스트로 바뀌는 것은 어느 스캐너가 활성화되는지다. 네 물체가 최종 목표일 확률은 여전히 같다. Revise 조건에서는 시작할 때 GPT-6.3 Astra에 첫 지시를 보내고 80 ms에 새 지시를 보낸다. [부록 I.1–I.2](https://arxiv.org/pdf/2612.37232v1#page=18)

[공개 기록의 3번 요청, 6번 배치](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/data/updates.csv#L5)를 따라가 보자. Run과 Brake는 40 ms에 왼쪽으로 출발한다. 80 ms에 스캐너를 오른쪽으로 바꾸라는 지시가 들어온다. 내용을 알기 전에 Brake는 속도를 줄이고 Run은 계속 왼쪽으로 간다. Gate는 처음부터 정지해 있다. 시뮬레이션 1초가 흐르는 데 실제 64초가 걸리는 조건이다. 답변에 걸린 실제 시간은 2,532.45 ms다. 이를 64로 나눠 다음 1 ms 단위로 올리면 지시가 들어온 지 40 ms 뒤인 120 ms에 정답이 도착한다. 세 제어기가 이 답을 쓰는 시점은 160 ms다. 그때도 답이 없으면 첫 지시를 따르면서 이후에 오는 수정 명령을 받는다. [시간과 제어기 정의](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/docs/evidence.md#the-512-text-assignments)

최종 답을 주지 않고 동작을 재생해 1 ms마다 현재 위치와 속도에서 컵이 진입할 수 있는 시각을 모두 따져 본다. 반대편 두 물체 중 하나라도 받을 수 없게 된 최초 시각을 기록한다. Run은 답이 오기 전인 115 ms에 이미 한 가지 가능성을 잃었다. 같은 기준에서 Brake는 187 ms, Gate는 193 ms가 돼야 하나를 놓친다. 둘 다 방향을 정하는 160 ms보다 늦다. [부록 I.4](https://arxiv.org/pdf/2612.37232v1#page=19)

368 ms에 목표가 어느 쌍에 속하는지 공개된다. 활성화된 스캐너는 담당하는 쌍에서 어느 물체인지까지 알려 준다. 460 ms에는 모두 정확한 목표를 안다. 시뮬레이터는 물체별로 820 ms 전체 동작을 채점했다. Run은 모두 실패했고 Brake는 3번만, Gate는 2번과 3번에 성공했다. 시간 조건을 통과해도 Brake가 두 경우 모두 성공하리라는 보장은 없었다. [제어기별 네 가지 결과](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/data/outcomes.csv#L2330-L2341)

## 검증 결과

### 언제 감속하는 편이 유리할까?

질의 방식 두 가지와 시뮬레이션 속도 두 가지를 조합한 텍스트 호출 512건에 제어기 6개와 목표 4개씩을 적용한 결과는 12,288개다. 필자가 요청 번호로 공개 표 두 개를 연결해 Revise와 시간 배율 64인 조건에서 성공 횟수를 셌다. 배치 32개와 출발 방향 2개, 지시 유형 2개를 포함한다. [공개 분석 코드](https://github.com/mikamikasuki/StreamingRUA/blob/e6e30729bd60c1a19014750601e7d807761e76b9/scripts/analyze.py) · [부록 I.3](https://arxiv.org/pdf/2612.37232v1#page=19)

| Panda 낙하물 받기 시뮬레이션 | 반대 방향으로 변경 | 기존 방향 확인 | 두 유형을 절반씩 섞은 경우 |
| --- | ---: | ---: | ---: |
| Run | 2/256 | 115/256 | 117/512 (22.85%) |
| Brake | 105/256 | 91/256 | 196/512 (38.28%) |
| Gate | 116/256 | 118/256 | 234/512 (45.70%) |

감속하면 방향을 바꿀 때 103건 더 성공하고, 그대로 갈 때 24건 덜 성공한다. 두 유형의 성공률을 고정하고 방향을 바꿀 확률을 q라고 두면 Brake와 Run의 성공률 차이는 40.23q − 9.38(1 − q)%p다. 두 방식의 우열이 바뀌는 18.9%는 Brake와 Run을 비교할 때만 적용된다. 두 유형이 반반이면 Gate가 Brake보다 7.42%p 높았고 95% 신뢰구간은 4.69~9.77%p였다. [식 15](https://arxiv.org/pdf/2612.37232v1#page=8) · [부록 I.3](https://arxiv.org/pdf/2612.37232v1#page=19)

표 12의 8.20%p는 비교 기준이 다르다. 268 ms까지 변경 내용을 알려 주지 않으면 같은 동작으로 시작한 팔은 한쪽 스캐너가 켜지는 경우 최대 두 물체, 다른 쪽이 켜지는 경우 최대 한 물체에 성공할 수 있다. 가능한 목표가 네 개이고 스캐너가 두 대이므로 성공률의 상한은 3/8, 즉 37.50%다. 그보다 일찍 답을 쓸 수 있는 Gate의 45.70%에서 이 상한을 뺀 값이 8.20%p다. [부록 I.2](https://arxiv.org/pdf/2612.37232v1#page=19) · [표 12](https://arxiv.org/pdf/2612.37232v1#page=20)

### 정답을 이미 알고 있다면 바로 돌아야 할까?

다른 실험에서는 두 제어기 모두 80 ms에 방향을 바꿔야 한다는 사실을 안다. 새로운 배치 320개에서 출발 방향 2개와 목표 4개를 조합했다. 10 ms 동안 더 가다가 방향을 바꾸면 2,560건 중 성공이 911건에서 1,227건으로 늘었다. 일찍 돌면 컵 지지대가 옆 물체의 낙하 경로를 가로지를 수 있다. 지지대의 충돌 판정만 끄자 늦게 돌 때의 이득이 12.34%p에서 1.48%p로 줄었다. 일찍 방향을 바꿀 권한이 있으면 기다릴 수도 있다. 즉시 돌도록 강제하면 그 선택이 사라진다. [§7](https://arxiv.org/pdf/2612.37232v1#page=7) · [부록 I.1](https://arxiv.org/pdf/2612.37232v1#page=18)

{% assign contact = page.figures[3] %}{% include paper-figure.html figure=contact lang="ko" %}

### 두 검사는 실제 성공을 얼마나 잘 예측했나?

Fetch, Sawyer, Panda, UR5e, IIWA, Kinova3, Jaco를 각각 64개 배치에서 시뮬레이션했다. 팔은 처음 2회, 4회 또는 6회 동안 두 목표의 중점을 향하고 정답이 공개된 뒤에는 1~4회 명령이 남는다. 따로 시도하면 둘 다 성공하는 쌍만 골랐다. 같은 동작으로 시작해 두 경우 모두 성공한 비율은 7종 평균으로 예측한 임계 거리 아래에서 92.5%, 위에서 2.4%였다. 축별 한도가 독립인 모델에서는 경계가 정확하지만 시뮬레이터에서는 방향에 따라 구동 응답이 보정값과 달라진다. [§4](https://arxiv.org/pdf/2612.37232v1#page=4) · [표 5](https://arxiv.org/pdf/2612.37232v1#page=13)

{% assign boundary = page.figures[2] %}{% include paper-figure.html figure=boundary lang="ko" %}

별도의 Panda 배치 512개에서는 정답이 공개된 순간의 margin 부호만으로 제어기 다섯 개의 결과 14,195건 중 98.9%를 맞혔다. 매번 계획을 새로 푸는 model predictive control(MPC)과 StreamingRUA가 예측한 최대 성공률은 모든 배치에서 같았다. 요청의 사전 확률로 가중한 실제 성공률은 각각 91.18%와 93.92%였다. 두 제어기의 첫 명령은 같다. 두 번째부터 MPC는 계속 두 구간이 겹치는 부분의 중앙을 택한다. [그림 3](https://arxiv.org/pdf/2612.37232v1#page=5) · [표 6](https://arxiv.org/pdf/2612.37232v1#page=13)

새로운 배치 256개에서는 정답을 공개하는 순간 목표를 축마다 0.25 step씩 옮겼다. MPC에도 목표를 계속 유지할 수 있는 영역의 중심을 겨냥하는 규칙을 주자 성공률이 87.66%에서 90.34%로 올랐다. 같은 규칙을 적용한 두 planner 모두 90.34%였다. 예측 성공률이 같은 동작들 중 하나를 고르는 방식을 기존 planner에도 옮겨 쓸 수 있음을 보여준다. [표 7](https://arxiv.org/pdf/2612.37232v1#page=14)

그림 6의 카메라 실험에서 목표가 바뀌면 StreamingRUA가 384회 중 197회, 첫 목표를 따라간 제어기가 2회 성공했다. 원래 목표를 확인해 줬을 때는 각각 128회 중 121회와 124회로 순서가 뒤집혔다. 전체 차이는 37.50%p다. 두 조건에서 Qwen은 B를 매번 D로 잘못 읽었다. 처음 128개 배치에서 rolling MPC와 비교한 차이는 3.91%p였고 95% 신뢰구간은 −3.13~10.94%p로 0을 포함했다. [부록 G](https://arxiv.org/pdf/2612.37232v1#page=16)

### 0.78초를 더 벌면 음성 지시를 따를 수 있을까?

Fetch 시뮬레이션에서는 8초 뒤 손이 네 지점 중 최종 목표로 지정된 곳에서 5 cm 이내에 있어야 한다. Gemini Live Duplex 1은 음성을 100 ms 단위로, 카메라 이미지를 약 1초에 한 장씩 받는다. 팔은 250 ms마다 새 음성 명령을 반영할 수 있다. 21번째 tick부터 모든 제어기가 같은 feedback으로 최신 명령을 따라간다. 실시간 실험에서는 제어기마다 별도 세션을 열었다. [부록 O](https://arxiv.org/pdf/2612.37232v1#page=26)

| 음성 지시 변경 112건 | 최신 명령 추종 | Rolling MPC | StreamingRUA |
| --- | ---: | ---: | ---: |
| 최종 목표로 전환 가능한 마지막 시점 | 4.34초 | 5.15초 | 5.12초 |
| Episode당 계획 시간 | 1.8 ms | 61.9 ms | 7.5 ms |
| 실시간 완료 | 1/112 | 3/112 | 1/112 |
| 명령을 최대 500 ms 앞당긴 replay | 5.7% | 9.8% | 11.6% |
| 결정적인 단어가 끝난 직후 정답을 준 replay | 37.5% | 58.0% | 62.5% |

**Last reversible moment**는 최종 목표로 방향을 바꿔도 성공할 수 있는 마지막 tick이다. 동역학이 결정론적이고 정답이 팔의 움직임과 무관한 시점에 도착한다면, 더 확보한 시간 안에 답이 올 때만 이득이 생긴다. 저자는 각 상태에서 feedback gain 세 가지를 시도해 시한을 추정했다. [정리 3](https://arxiv.org/pdf/2612.37232v1#page=6)

StreamingRUA 세션에서 올바른 명령이 나온 69건 중 68건은 이미 이 시점을 지났다. 표에서 제외한 16건은 지시가 바뀌지 않은 경우로, 세 제어기 모두 성공했다. 마지막 두 행은 기록을 재생하면서 명령의 시점이나 내용을 바꾼 결과다. 62.5%는 정답을 제때 줬을 때 팔이 해낼 수 있었던 비율이다. [표 14](https://arxiv.org/pdf/2612.37232v1#page=27)

## 추가 분석

동작 도중 지시가 바뀌는 실험이라면 새 명령이 실제 팔에 반영될 수 있는 첫 tick과, 그 목표로 전환해도 성공하는 마지막 tick을 함께 기록하고 싶다.

**한계(필자의 판단).** [부록 O](https://arxiv.org/pdf/2612.37232v1#page=26)에서 확인한 마지막 성공 시점은 세 가지 feedback gain을 기준으로 한다. 다른 제어기라면 더 늦게도 성공할 수 있다.

**확인 제안.** 같은 Fetch 상태를 재생하되 gain의 범위를 넓혀, 늦게 도착한 68건 중 명령 시각을 그대로 둬도 성공으로 바뀌는 경우가 몇 건인지 비교할 수 있다.

### 관련 논문

- [SpecRUA는 물체를 들어 올리는 동안 다음 인식 질의를 준비한다](/paper/p/2612.14929/). 미리 계산할 수 있는 정보와 미리 실행해도 되는 동작을 어떻게 구별하는지 비교할 수 있다.
- [StreamRUA는 대기 중인 파지 명령을 최신 물체 위치와 대조한다](/paper/p/2612.26902/). 같은 물체가 움직인 경우와 여기서처럼 지시가 가리키는 목표 자체가 바뀐 경우를 비교할 수 있다.
- [LiveRUA는 중단 신호 뒤 감속과 새 목표의 달성을 따로 측정한다](/paper/p/2612.34811/). LiveRUA는 monitor의 신호를 받아 감속하고, 이 글의 Brake는 지시가 어느 쪽인지 알기 전에 속도를 줄인다.
