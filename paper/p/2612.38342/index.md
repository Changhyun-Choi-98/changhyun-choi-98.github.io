---
layout: paper-brief
nav_exclude: true
section: paper
title: "Code of Conduct: Code-Only Policies for Embodied Urban Navigation"
description: "CoCo changed one speed rule in CityNav. Commands changed on 155 of 157 simulated routes, yet nine new safe arrivals came at the cost of eight earlier successes."
paper_id: arxiv:2612.38342
permalink: /paper/p/2612.38342/
comment_id: paper-2612.38342
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Alan Liang", "Mengyang Li", "Shengmin Song", "Youquan Liu", "Minghao Wang", "Yu Yang", "Dongyue Lu", "Wei Chow", "Yue Liao", "Lingdong Kong", "Runnan Chen"]
affiliations: ["Shanghai Innovation Institute (ESI Lab)", "Zhejiang University", "National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38342v1
aliases: ["CoCo", "Code-Only-as-Policy", "CityNav", "ABotN-Bench", "PointBench"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38342v1
  - label: Project
    url: https://sii-esilab.github.io/coco/
  - label: Code
    url: https://github.com/SII-ESILab/CoCo
summary: "CoCo checked crossing and passing rules ten times a second and finished 168 of 500 simulated CityNav journeys safely, compared with 80 for a vision-language agent using the same local planner. A separate replay shows how a single change to a corner rule gained nine safe arrivals and lost eight."
summary_ko: "CoCo는 초당 열 번 횡단과 추월 조건을 다시 확인해 CityNav 시뮬레이션 500개 경로 중 168개에서 안전하게 도착했다. 같은 local planner를 쓴 vision-language agent는 80개에서 성공했고, 별도 검증에서는 모퉁이 감속 규칙 하나를 고치자 9개 경로에서 새로 성공하고 8개에서 새로 실패했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.embodied-ai, topic.agentic-robotics, contribution.method, contribution.benchmark, contribution.simulator, artifact.policy, artifact.controller, artifact.benchmark-suite, artifact.evaluation-protocol, goal.control-responsiveness, goal.compute-efficiency, goal.interpretability, goal.success-improvement, goal.generalization, release.open-code, release.evaluation-code]
featured_tags: [system.code-as-policy, agent.skill-library, embodiment.quadruped, execution.closed-loop, statistics.paired-trials]
conditions:
  - label: "CoCo · 34 fixed skills on the simulated Go2 · 500 held-out CityNav journeys"
    source: "§§3.2–3.4, 4–5.2, Figs. 2–5, Tables 1–3, A1–A5"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.skill-library, agent.replanning, agent.failure-recovery, role.state-estimator, role.planner, role.controller, execution.closed-loop, execution.receding-horizon, inference.sampling, task.locomotion, object.partial-observability, scenario.long-horizon, embodiment.quadruped, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-scene, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency, metric.policy-frequency, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
      - [modality.depth, cameraview.egocentric, origin.simulated, use.planner-input]
      - [modality.imu, origin.simulated, use.policy-input]
  - label: "CityNav · Direct waypoint tracking and Plan arc replanning for ten visual models including Qwen3.8-27B"
    source: "§§5.1, 5.4, Fig. 8, Tables 2, A4–A5"
    tags: [methodrole.baseline, family.vlm, modelname.qwen-vl, modelname.qwen2-5-vl, role.planner, agent.replanning, task.locomotion, embodiment.quadruped, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "CityNav · nine text agents with a structured state and a waypoint menu"
    source: "§5.1, Tables 2, A4–A5"
    tags: [methodrole.baseline, family.llm, modelname.qwen, role.planner, modality.language, task.locomotion, embodiment.quadruped, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "CityNav · DWA and ORCA with planar range scans"
    source: "§§5.1–5.2, Tables 2, A4"
    tags: [methodrole.baseline, system.reactive-policy, role.planner, task.locomotion, embodiment.quadruped, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "CityNav · FlowPilot and five other learned goal policies on 235 matched Track A routes"
    source: "§§5.1–5.2, Tables 2, A3"
    tags: [methodrole.baseline, task.locomotion, embodiment.quadruped, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "CityNav · recovery, passing, ground checks and paired comparison against an earlier controller"
    source: "§5.5, Tables 6–7, Fig. 9"
    tags: [methodrole.ablation, task.locomotion, embodiment.quadruped, evalenv.simulation, agent.failure-recovery, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Offline Qwen3-14B source edits · 32 and 25 skills, eight selection and eight reserve routes"
    source: "§§3.5, 5.6, Algorithm 1, Appendix E.2, Eq. 16"
    tags: [methodrole.proposed-method, modelname.qwen, family.llm, agent.code-generation, agent.skill-library, action.policy-code, role.verifier, evalenv.simulation, collectionmethod.policy-rollouts, dataunit.trajectory, datasource.simulation-data, statistics.paired-trials, probe.controlled-ablation, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, repro.seeds]
  - label: "CityNav · first command divergence after the priority 44 edit in 157 paired social journeys"
    source: "§§3.6, 5.7, Proposition 3.1, Eq. 12, Fig. 10, Appendix E.2"
    tags: [methodrole.ablation, system.code-as-policy, task.locomotion, embodiment.quadruped, object.occlusion, evalenv.simulation, exposure.held-out, probe.counterfactual-test, probe.error-analysis, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency, repro.seeds]
  - label: "CityNav · independent controller on a waterfront sidewalk with Go2, B2 and G1 profiles"
    source: "§3.1, Appendix E.1, Fig. A2"
    tags: [role.controller, task.locomotion, embodiment.quadruped, embodiment.humanoid, evalenv.simulation, evalcoverage.multi-embodiment-evaluation, probe.controlled-ablation, protocol.closed-loop-rollout, protocol.automated-scoring]
  - label: "CoCo · unchanged skills in ABotN-Bench 3D reconstructions with point targets and storefront entrance coordinates"
    source: "§5.3, Tables 4–5, Figs. 6–7, Appendix B, Table A6, Fig. A1"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.skill-library, agent.replanning, role.planner, execution.closed-loop, evalenv.simulation, datasource.real-world-data, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, transfer.cross-task-transfer, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, origin.simulated, use.planner-input]
  - label: "ABotN-Bench · ABot-N0, ABot-N1 and published visual navigation references"
    source: "§5.3, Tables 4–5"
    tags: [methodrole.baseline, role.planner, evalenv.simulation, metric.success-rate]
figures:
  - image: /paper/p/2612.38342/images/skill-composition.jpg
    alt:
      en: "Seven skills change planner settings, followed by a choice among curved paths and a comparison of three passing conditions."
      ko: "일곱 skill이 planner 설정을 바꾸는 순서, 곡선 경로 선택 과정과 세 가지 추월 조건."
    caption:
      en: "Read down the red speed column in (c). The final cap of 0.54 m/s still leaves 12 feasible arcs in (d). The planner requests 0.375 m/s in (e)."
      ko: "(c)의 빨간 속도 열을 따라가면 상한이 0.54 m/s까지 낮아진다. (d)에는 여전히 가능한 경로가 12개 남고, (e)에서 planner가 요청한 속도는 0.375 m/s다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.38342v1#page=5
  - image: /paper/p/2612.38342/images/crossing.jpg
    alt:
      en: "Paired CityNav views of a pedestrian light and a school crowd with Plan on the left and CoCo in the other two columns."
      ko: "CityNav에서 보행 신호와 학교 앞 인파를 만났을 때 왼쪽은 Plan, 가운데와 오른쪽은 CoCo가 본 장면."
    caption:
      en: "Follow the white circles across the top row. The light is still red when Plan enters. Below, the cue to resume is a gap opening between walkers."
      ko: "윗줄 흰 원을 보면 Plan이 진입할 때도 보행 신호는 빨간색이다. 아랫줄에서 CoCo가 다시 움직이는 계기는 보행자 사이에 틈이 생기는 순간이다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.38342v1#page=14
  - image: /paper/p/2612.38342/images/corner-replay.png
    alt:
      en: "Cumulative fractions of 157 journeys with a rule trigger and a changed command, alongside changes in personal space exposure."
      ko: "157개 경로에서 규칙 발동과 실제 명령 변화가 처음 나타난 누적 비율, 보행자 개인 공간에 머문 시간의 변화."
    caption:
      en: "The blue curve counts the first opportunity to change behavior. The green curve counts the first changed command. On the right, one campus route reverses the sign of the total."
      ko: "파란 선은 행동을 바꿀 첫 기회, 초록 선은 실제 명령이 처음 달라진 시점을 센다. 오른쪽에서는 캠퍼스 한 경로가 전체 변화량의 부호를 바꾼다."
    locator: "Fig. 10"
    source: https://arxiv.org/pdf/2612.38342v1#page=18
  - image: /paper/p/2612.38342/images/arrival-errors.jpg
    alt:
      en: "Two outdoor crossing routes ending 0.224 and 0.201 m from their targets, with zero and three collision steps."
      ko: "목표에서 0.224 m와 0.201 m 떨어져 멈춘 두 실외 횡단 경로의 collision step은 각각 0회와 3회다."
    caption:
      en: "The lower run finishes closer and fails. The dashed curve counts the 19 arrivals that exceeded the outdoor collision budget."
      ko: "아랫줄은 목표에 더 가까이 도착해도 실패한다. 점선은 실외 허용 충돌 횟수를 초과해 탈락한 도착 19개를 나타낸다."
    locator: "Fig. A1"
    source: https://arxiv.org/pdf/2612.38342v1#page=27
---

## At a Glance

- **Problem.** The last car has passed. A robot can see a clear path across the road while the pedestrian signal still says stop.
- **Contribution.** Code of Conduct (CoCo) runs 34 rules at 10 Hz to decide when and where a simulated quadruped may move. A local planner steers within those limits.
- **Novelty.** A coding agent revises a function offline. Replaying the same streets reveals when the rule fires, when a command changes and which journeys end differently.
- **Evidence.** On 500 CityNav journeys, CoCo achieved 33.6% safe success against 16.0% for Qwen3.8-27B with the same arc planner.
- **Limitation.** The simulator paused during inference. CoCo used less compute per decision but took longer per journey on average.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why the robot keeps waiting on an empty street

In the top row of Figure 5, Qwen3.8-27B with the Plan interface enters as soon as cross traffic clears. The red light disqualifies the run. CoCo waits at the same intersection until it sees a permissive pedestrian signal. The distinction starts with where the robot looks for a stopping point. A lamp or sign may stand several meters beyond the curb. [Fig. 5](https://arxiv.org/pdf/2612.38342v1#page=14)

The simulated Go2 gets a forward color image, aligned 144 × 256 metric depth, a 240° scan of 361 rays, precise position and inertial readings. The simulator withholds signal states and actor identities. CoCo combines Grounding DINO detections with the appearance of painted stripes and illuminated lamps. It tracks the near edge of the crossing using odometry and brings its estimated stop line closer when repeated sightings support that change. Learned perception still runs during navigation. The language model’s work happens between runs. [§3.2](https://arxiv.org/pdf/2612.38342v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.38342v1#page=24)

The controller retains its estimate of the street scene but resets the planner settings every 0.1 seconds. Each active function reads the preceding settings. Speed limits combine by taking the minimum, while a later rule can replace a preferred lateral offset. The crossing rule checks for a stop signal with confidence of at least 0.48 and a line within 10.5 m. It caps the approach at 0.50 m/s and drops the cap to zero when the hold is active or the line is close enough. The distance threshold is 3.4 m in crossing mode and 3.0 m otherwise. These are the published settings. The figure gives no confidence trace for this run. [Eq. 6](https://arxiv.org/pdf/2612.38342v1#page=6) · [Table A1, priority 90](https://arxiv.org/pdf/2612.38342v1#page=23)

A red light pauses the timer that would otherwise trigger an escape maneuver. When the light turns green, the next update drops the crossing hold and checks the pedestrians again. A separate safety check can still brake before the simulator receives throttle, steering and brake commands. The figure shows CoCo proceeding legally here. To score the whole journey it must visit every checkpoint in order and finish within budget, with no critical event and at least 70 of 100 safety points after penalties. [§3.4](https://arxiv.org/pdf/2612.38342v1#page=7) · [§§4.4–4.5](https://arxiv.org/pdf/2612.38342v1#page=11)

{% assign crossing = page.figures[1] %}
{% include paper-figure.html figure=crossing lang="en" %}

### Will the gap still be open on arrival?

In the school crowd in Figure 5’s lower row, Plan calls for a stop, a left pass and then cruising speed just as a walker steps forward. Contact follows. CoCo waits at the edge until the walkers’ velocities indicate a passage. To test a detour it samples nine lateral offsets, spaced 0.40 m apart under coarse guidance or 0.20 m under precise guidance. At 14 distances from 0.3 to 4.2 m, it compares the robot’s predicted position with each walker’s position at the same future instant, looking up to two seconds ahead. The smallest gap between body boundaries matters. [Eq. 5](https://arxiv.org/pdf/2612.38342v1#page=6) · [Sampling](https://arxiv.org/pdf/2612.38342v1#page=24)

A horizontal ray can pass over a drop. CoCo checks depth along three tracks beneath the body, at the center and 90% of a body radius to either side. On each track, at least 60% of samples from 1.8 to 3.3 m ahead must lie within 6.5 cm of expected ground height. With that support and no closing conflict, the allowed shift expands from two to three body radii. Figure 2g shows a 1.2 m right pass with visible ground. Missing depth leaves the earlier settings in place. If a pedestrian closes in with no adequate gap, the bottleneck rule requests a stop and another check next frame while the stall timer remains below 2.5 seconds. [Fig. 2](https://arxiv.org/pdf/2612.38342v1#page=5) · [Table A1](https://arxiv.org/pdf/2612.38342v1#page=23)

Among feasible offsets the controller favors small detours, clearance and continuity with the previous passing side until a turn invalidates that preference. The planner scores curved paths for route tracking, clearance, smoothness and recent dead ends. It can sample among near ties and briefly favor the chosen curvature. New obstacles force another choice. In Figure 2c–e seven skills lower the speed cap from 1.35 to 0.54 m/s. Of 19 arcs, 12 remain feasible. The chosen arc requests 0.375 m/s and passes the final safety check. [Eqs. 7–8](https://arxiv.org/pdf/2612.38342v1#page=6)

### How a rule earns a place in the next run

After a batch of journeys an offline coding agent receives the current source, interface, diagnostic frames and recent rejections. It may add or replace one function. After syntax and execution checks, the candidate faces the same selection routes and seeds as its predecessor. The score rewards safe arrivals, safety points and efficient paths, and penalizes critical events, personal space exposure, group intrusions and timeouts. The experiment requires a gain of at least 0.25 points with every previous safe arrival preserved. A rejection sends the affected skill, score change and lost route IDs back to the agent. An acceptance changes which encounters the next batch can reach. [Algorithm 1](https://arxiv.org/pdf/2612.38342v1#page=8) · [Eq. 16](https://arxiv.org/pdf/2612.38342v1#page=29)

## Evidence

### What changes when local steering gets fresh scans?

CityNav divides 2,800 journeys by district. The 38 controllers face the same 500 test journeys in 32 held-out districts. On the simulated Go2, Direct tracks a waypoint between model calls. Plan asks the model for a mode, speed limit and offset roughly every 0.8 simulated seconds while the arc planner rechecks each scan. CoCo shares that planner and sensor interface and updates the rules every 0.1 seconds. Counts below follow from the reported rates. [Table 1](https://arxiv.org/pdf/2612.38342v1#page=9) · [§5.1](https://arxiv.org/pdf/2612.38342v1#page=12) · [Table 2](https://arxiv.org/pdf/2612.38342v1#page=13)

| CityNav simulation | Safe arrivals | Collision | Timeout | ms/decision |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.8-27B Direct | 8/500 (1.6%) | 40.0% | 23.6% | 218.84 |
| Qwen3.8-27B Plan | 80/500 (16.0%) | 26.0% | 20.4% | 258.83 |
| CoCo | 168/500 (33.6%) | 17.6% | 34.4% | 69.69 |

Changing the interface adds 14.4 percentage points for this model. All ten visual backbones gain. CoCo adds another 17.6 points over Plan, with more timeouts. Plan can run for 300 simulated seconds and stops early for stalled progress in 98 of its 102 timeouts. CoCo follows each task’s budget up to 6,000 decisions. Its mean elapsed time reaches 341.7 seconds per journey against Plan’s 238.3. The shared 20 Hz street clock pauses during inference for all 38 controllers. The experiment leaves open how each policy would fare if traffic kept moving. [RUABench varies the clock speed while robots track moving targets](/paper/p/2612.25287/). [Fig. 8](https://arxiv.org/pdf/2612.38342v1#page=16) · [Table A5 and stopping conditions](https://arxiv.org/pdf/2612.38342v1#page=26)

Learned policies always get sparse corner goals. Others can also get maps or precise paths. On the 235 Track A journeys with identical sparse guidance and seeds, FlowPilot scores 22/235 (9.36%) and CoCo 82/235 (34.89%), a 25.53-point gap. FlowPilot is faster here at 23.62 versus 72.93 ms per decision. Across tracks CoCo succeeds on 43.63% of 369 synthetic routes and just 5.34% of 131 native CARLA routes, where 42.75% involve static collisions. [Table A3](https://arxiv.org/pdf/2612.38342v1#page=24) · [Table 3](https://arxiv.org/pdf/2612.38342v1#page=14)

### How can an edit preserve every win and still lose eight?

The single-rule experiment uses separate development libraries. With 32 skills, the selection test rejects every edit proposed by Qwen3-14B. Removing seven social skills leaves 25. This time the agent revises the rule that capped speed at 0.76 m/s whenever an edge blocked visibility within 3.2 m. Now a tracked actor within 3 m must also have a predicted time to collision T below three seconds. The new cap is 0.38 + 0.12T m/s, clipped to 0.38–0.76. [§5.6](https://arxiv.org/pdf/2612.38342v1#page=18) · [Appendix E.2](https://arxiv.org/pdf/2612.38342v1#page=29)

Of 173 synthetic social journeys in validation, eight serve to select a revision. The original score on these eight is 68.903. Changing only the speed formula gives 71.861, changing only the trigger gives 83.253 and changing both gives 83.254. The narrower trigger accounts for almost the entire gain. All five earlier successes survive. On eight reserve routes each version succeeds once, on different routes.

{% assign replay = page.figures[2] %}
{% include paper-figure.html figure=replay lang="en" %}

The authors replay the remaining 157 journeys in pairs with Go2, seed 1729 and an 8,000-decision limit. The original trigger fires on every route. Commands change immediately on 85 routes, later on 70 and never on two. A stricter pedestrian cap can absorb the change. Once a command changes, traffic can respond differently.

Of the 155 routes with different commands, nine become safe arrivals and eight cease to qualify. Across all 157 pairs, safe arrivals rise from 25 to 26. The net gain of one hides the loss of eight of the original 25 successes. [Eq. 12](https://arxiv.org/pdf/2612.38342v1#page=9) · [Fig. 10](https://arxiv.org/pdf/2612.38342v1#page=18)

One second inside two pedestrians’ personal zones counts as two person-seconds. On a campus route both programs fail, but the number of decisions with the robot stationary rises from 592 to 3,855. The extra 748.2 person-seconds there outweigh a combined reduction of 227 elsewhere. Median change is zero. [§5.7](https://arxiv.org/pdf/2612.38342v1#page=19) · [Replay details](https://arxiv.org/pdf/2612.38342v1#page=29)

### Why the closer finish fails

On outdoor PointBench in ABotN-Bench, CoCo keeps all 34 skills. An adapter combines three RGB-D views and odometry into an occupancy grid for planning in reconstructed streets. Of 225 routes, 221 end within 0.5 m and 202 pass (89.8%). The evaluator allows up to two collision steps. Its map can flag a curb boundary even on apparently level pavement. A run ending 0.224 m away passes with zero such steps. Another ends 0.201 m away but accumulates three over about 0.66 m. These are simulation results. [Table 4](https://arxiv.org/pdf/2612.38342v1#page=15) · [Appendix D](https://arxiv.org/pdf/2612.38342v1#page=27)

{% assign arrivals = page.figures[3] %}
{% include paper-figure.html figure=arrivals lang="en" %}

## Further Analysis

For a rule that decides when to release a brake, I would keep the first changed command alongside the final score. The campus replay shows why even a failed journey deserves a timing trace.

**Proposed check.** On matched CityNav seeds, give Plan and CoCo identical stopping limits and run both with the clock paused and advancing during inference. Measure time from a clear crossing to the first forward command alongside violations and timeouts. [§4.4](https://arxiv.org/pdf/2612.38342v1#page=11)

### Related Papers

- [How SCALPEL chooses which prior successes to replay after a code edit](/paper/p/2612.23648/)
- [How RUA-Arena separates practice gains from extra attempts at test time](/paper/p/2612.37516/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 마지막 차가 지나가면 횡단보도 건너편까지 길이 훤히 보인다. 보행 신호는 여전히 빨간색일 수 있다.
- **기여.** Code of Conduct(CoCo)는 사족로봇이 언제 어디로 이동해도 되는지 34개 규칙으로 초당 열 번 확인한다. 그 범위에서 local planner가 경로를 정한다.
- **Novelty.** Coding agent가 오프라인에서 함수 하나를 고친 뒤 같은 거리를 다시 주행한다. 규칙이 발동한 시점, 명령이 달라진 시점, 최종 성패를 따로 추적한다.
- **검증.** CityNav 시뮬레이션 500개 경로에서 CoCo의 safe success rate는 33.6%, 같은 arc planner를 쓴 Qwen3.8-27B는 16.0%였다.
- **한계.** 추론 중에는 시뮬레이션 시계가 멈췄다. CoCo는 결정 한 번에 드는 계산 시간이 짧았지만, 한 경로를 마치는 데 걸린 시간은 평균적으로 더 길었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 차가 다 지나갔는데 왜 기다릴까

Figure 5 윗줄에서 Qwen3.8-27B는 Plan 방식으로 주행하다가 마지막 차가 지나가자 횡단보도에 들어선다. 적색 신호에 진입한 순간 이 경로는 안전한 도착으로 인정받을 수 없다. 같은 교차로에서 CoCo는 보행 신호가 바뀌는 것을 확인할 때까지 기다린다. 문제는 어디에 멈출지다. 신호등이나 표지판은 실제로 멈춰야 하는 보도 끝에서 몇 미터 더 떨어져 있을 수 있다. [Fig. 5](https://arxiv.org/pdf/2612.38342v1#page=14)

시뮬레이션의 Go2는 전방 RGB 영상, 여기에 정렬한 144 × 256 크기의 metric depth, 수평 240°를 덮는 광선 361개의 거리 측정값, 정밀 위치와 관성 정보를 받는다. 시뮬레이터는 신호 상태나 보행자별 식별자를 직접 알려 주지 않는다. CoCo는 Grounding DINO의 검출 결과에 횡단보도 줄무늬와 실제로 빛나는 신호등의 밝기·색 정보를 더한다. 로봇이 움직인 거리를 이용해 횡단보도의 가까운 쪽 경계를 계속 추적하고, 더 가까운 경계가 반복해서 보이면 정지선 추정 위치를 로봇 쪽으로 당긴다. 주행 중에도 학습된 인식 모델은 작동한다. 언어 모델은 주행과 주행 사이에 코드를 고칠 때 쓰인다. [§3.2](https://arxiv.org/pdf/2612.38342v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.38342v1#page=24)

제어기는 지금까지 파악한 도로 상황을 기억하고 planner 설정값은 0.1초마다 초기화한다. 각 함수는 앞선 함수가 남긴 값을 읽는다. 속도 상한은 더 작은 값을 택하고, 옆으로 얼마나 비켜 갈지는 뒤에 오는 규칙이 덮어쓸 수 있다. 횡단 규칙은 정지 신호의 신뢰도가 0.48 이상이고 정지선이 10.5 m 이내에 있는지 확인한다. 이때 접근 속도를 0.50 m/s로 제한하다가 이미 정지를 유지하고 있거나 정지선까지 남은 거리가 기준보다 짧으면 상한을 0으로 내린다. 거리 기준은 횡단 모드에서 3.4 m, 그 밖에는 3.0 m다. 논문에는 이 설정값만 있고 그림 속 주행의 신호 인식 신뢰도 기록은 없다. [Eq. 6](https://arxiv.org/pdf/2612.38342v1#page=6) · [Table A1, 우선순위 90](https://arxiv.org/pdf/2612.38342v1#page=23)

빨간불을 기다리는 시간은 길이 막혀 움직이지 못한 시간에 더하지 않는다. 그래야 제자리에서 방향을 트는 탈출 동작이 시작되지 않는다. 녹색 신호를 확인하면 다음 제어 주기에 횡단 규칙의 정지 요청이 풀리고 보행자 상황을 다시 살핀다. 시뮬레이터에 가속·조향·제동 명령을 보내기 직전에도 독립된 안전 검사에서 급제동을 걸 수 있다. 그림에서 확인되는 결과는 CoCo가 이 교차로에서 신호를 지켜 출발했다는 데까지다. 경로 전체가 성공으로 기록되려면 모든 경유지를 순서대로 통과해 제한 시간 안에 도착해야 한다. 충돌 같은 중대 위반이 한 건도 없고, 감점 후 안전 점수가 100점 중 70점 이상이어야 한다. [§3.4](https://arxiv.org/pdf/2612.38342v1#page=7) · [§§4.4–4.5](https://arxiv.org/pdf/2612.38342v1#page=11)

{% assign crossing = page.figures[1] %}
{% include paper-figure.html figure=crossing lang="ko" %}

### 지금 보이는 틈이 도착할 때도 열려 있을까

Figure 5 아랫줄의 학교 앞에서 Plan은 정지, 왼쪽 추월, 정상 속도 주행을 차례로 요청한다. 마지막 요청이 보행자가 한 발 내딛는 순간과 겹치면서 접촉이 일어난다. CoCo는 무리의 가장자리에서 기다리다가 보행자들의 속도로 통로가 열릴 것을 확인하고 다시 움직였다. 우회 가능성을 따질 때에는 옆으로 비킬 위치를 아홉 개 고른다. 대략적인 길 안내를 받을 때는 0.40 m, 정밀 경로를 받을 때는 0.20 m 간격이다. 전방 0.3~4.2 m의 14개 지점에서 로봇이 각 지점에 도착할 시각과 그때 보행자가 있을 곳을 최대 2초 앞까지 예측한다. 이 중 양쪽 몸체의 경계가 가장 가까워지는 순간의 간격이 중요하다. [Eq. 5](https://arxiv.org/pdf/2612.38342v1#page=6) · [표본 설정](https://arxiv.org/pdf/2612.38342v1#page=24)

수평 방향의 광선은 보도 턱 아래로 꺼진 공간 위를 그대로 통과할 수 있다. CoCo는 몸체 중심과 양옆으로 몸체 반지름의 90%만큼 떨어진 세 줄을 따라 depth로 바닥 높이를 확인한다. 각 줄에서 전방 1.8~3.3 m 구간 표본의 60% 이상이 예상 바닥 높이에서 6.5 cm 이내에 있어야 한다. 이 조건을 만족하고 현재 진로에 다가오는 충돌 위험이 없으면 옆으로 비킬 수 있는 범위를 몸체 반지름의 두 배에서 세 배로 넓힌다. Figure 2g에서 바닥이 보이면 오른쪽으로 1.2 m 비켜 간다. Depth가 없으면 앞선 설정을 그대로 둔다. 보행자가 다가오는데 틈이 부족하고 정체 시간이 2.5초 미만이면 일단 멈췄다가 다음 프레임에서 다시 판단한다. [Fig. 2](https://arxiv.org/pdf/2612.38342v1#page=5) · [Table A1](https://arxiv.org/pdf/2612.38342v1#page=23)

제어기는 가능한 후보 중 이동 폭이 작고 여유 공간이 충분한 쪽을 선호한다. 방금 왼쪽으로 비켜 가기로 했다면 그 선택에 가중치를 두되, 길이 꺾이면 이전 선호를 지운다. Planner는 경로 추종 오차, 장애물과의 거리, 굽은 정도의 변화, 최근 막다른 길에 들어간 이력으로 원호마다 비용을 매긴다. 비용이 비슷한 후보 중 하나를 뽑고 잠시 그 곡률을 유지하려 해도, 새 장애물이 들어서면 다시 골라야 한다. Figure 2c–e에서는 일곱 skill을 거치며 속도 상한이 1.35에서 0.54 m/s로 내려간다. 원호 19개 중 12개가 남는다. 선택된 경로에서 요청한 목표 속도는 0.375 m/s이고 마지막 안전 검사도 통과했다. [Eqs. 7–8](https://arxiv.org/pdf/2612.38342v1#page=6)

### 수정한 규칙이 다음 주행에 쓰이려면

몇 개 경로를 주행하고 나면 오프라인 coding agent가 현재 소스 코드, 인터페이스 명세, 진단용 프레임, 최근 기각된 제안을 함께 받는다. 한 번에 함수 하나를 추가하거나 교체한다. 구문과 실행 검사를 통과한 후보는 이전 버전과 같은 선별용 경로를 같은 seed로 달린다. 안전하게 도착한 비율, 안전 점수, 경로 효율이 높으면 점수를 더하고 중대 위반, 보행자 개인 공간에 머문 시간, 무리 사이를 가로지른 횟수, 시간 초과에는 감점한다. 이 실험에서는 종합 점수가 0.25점 이상 오르고 기존에 성공한 경로도 전부 지켜야 한다. 기각하면 어떤 skill을 고쳤고 점수가 얼마나 변했으며 어디서 성공을 잃었는지 agent에 돌려준다. 채택하면 다음 주행에서 만날 수 있는 장면 자체가 달라진다. [Algorithm 1](https://arxiv.org/pdf/2612.38342v1#page=8) · [Eq. 16](https://arxiv.org/pdf/2612.38342v1#page=29)

## 검증 결과

### 모델을 다시 부르기 전에 경로를 고치면 얼마나 달라질까

CityNav는 2,800개 경로를 구역 단위로 나눴다. 제어기 38종이 학습과 조정에서 제외한 32개 구역의 같은 경로 500개를 달렸다. 시뮬레이션의 Go2에서 Direct는 다음 모델 호출까지 앞서 정한 경유점을 따라간다. Plan은 시뮬레이션 시간으로 약 0.8초마다 모델에 주행 모드, 속도 상한, 옆으로 비킬 거리를 묻고, 그사이 arc planner가 새 거리 정보가 들어올 때마다 경로를 다시 계산한다. CoCo는 같은 planner와 센서 인터페이스를 쓰면서 0.1초마다 규칙을 다시 적용한다. 표의 도착 건수는 논문의 비율과 경로 수로 계산했다. [Table 1](https://arxiv.org/pdf/2612.38342v1#page=9) · [§5.1](https://arxiv.org/pdf/2612.38342v1#page=12) · [Table 2](https://arxiv.org/pdf/2612.38342v1#page=13)

| CityNav 시뮬레이션 | 안전한 도착 | 충돌 | 시간 초과 | 결정당 ms |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.8-27B Direct | 8/500 (1.6%) | 40.0% | 23.6% | 218.84 |
| Qwen3.8-27B Plan | 80/500 (16.0%) | 26.0% | 20.4% | 258.83 |
| CoCo | 168/500 (33.6%) | 17.6% | 34.4% | 69.69 |

같은 Qwen에서 인터페이스를 바꾼 효과는 14.4%p다. 비교한 시각 모델 열 종 모두에서 성공률이 올랐다. CoCo는 Plan보다 17.6%p 높았고 시간 초과도 더 잦았다. Plan은 최대 300초의 시뮬레이션 시간 동안 달리며, 시간 초과 102건 중 98건은 진전이 없어 일찍 종료했다. CoCo는 각 경로의 제한 시간 안에서 최대 6,000번 결정할 수 있다. 실제로 경로 하나를 끝내는 데 걸린 시간은 CoCo가 평균 341.7초, Plan이 238.3초였다. 로봇과 주변 교통을 함께 움직이는 20 Hz 시계는 제어기 38종 모두의 추론 중에 멈췄다. 따라서 계산하는 동안에도 주변이 움직일 때의 비용은 이 비교로 알 수 없다. [RUABench는 움직이는 목표를 두고 이 시계의 속도를 바꿨다](/paper/p/2612.25287/). [Fig. 8](https://arxiv.org/pdf/2612.38342v1#page=16) · [Table A5와 종료 조건](https://arxiv.org/pdf/2612.38342v1#page=26)

학습한 policy는 항상 드문드문 놓인 모퉁이 좌표만 받는다. 다른 제어기는 지도나 정밀 경로도 받을 수 있다. 안내 정보와 seed를 맞춘 Track A에서는 FlowPilot이 22/235(9.36%), CoCo가 82/235(34.89%)로 25.53%p 차이가 났다. 이때 결정당 계산 시간은 FlowPilot 23.62 ms, CoCo 72.93 ms로 FlowPilot이 짧다. 전체 트랙에서 CoCo의 성공률은 절차적으로 생성한 경로 369개에서 43.63%, CARLA 기본 지도 경로 131개에서 5.34%였다. 후자에서는 42.75%가 고정 장애물과 충돌했다. [Table A3](https://arxiv.org/pdf/2612.38342v1#page=24) · [Table 3](https://arxiv.org/pdf/2612.38342v1#page=14)

### 기존 성공을 모두 지킨 수정이 어떻게 여덟 경로를 잃었을까

규칙 하나를 고치는 실험은 개발용 라이브러리로 따로 진행했다. Skill 32개로 시작했을 때는 Qwen3-14B가 낸 제안이 모두 기각됐다. 보행자와 자전거에 대응하는 일곱 개를 빼고 25개로 시작하자 모퉁이 감속 규칙의 수정안이 통과했다. 원래는 3.2 m 안에서 시야를 가리는 모서리를 만나면 속도를 0.76 m/s로 제한했다. 새 규칙은 여기에 두 조건을 더한다. 반경 3 m 안에 추적 중인 대상이 있고 그 대상과 충돌하기까지 남은 예상 시간 T가 3초 미만이어야 한다. 상한은 T를 초 단위로 넣어 0.38 + 0.12T m/s로 계산하고 0.38~0.76 m/s 범위에 둔다. [§5.6](https://arxiv.org/pdf/2612.38342v1#page=18) · [Appendix E.2](https://arxiv.org/pdf/2612.38342v1#page=29)

보행자와 상호작용하는 합성 검증 경로 173개 중 여덟 개를 선별용으로 썼다. 이때 원래 점수는 68.903이었다. 속도 계산식만 바꾸면 71.861, 발동 조건만 바꾸면 83.253, 둘 다 바꾸면 83.254였다. 점수 상승분 대부분은 감속이 필요한 상황을 좁힌 데서 나왔다. 기존 성공 다섯 건도 모두 유지했다. 따로 남겨 둔 여덟 경로에서는 두 버전이 각각 한 번씩 성공했지만, 성공한 경로가 서로 달랐다.

{% assign replay = page.figures[2] %}
{% include paper-figure.html figure=replay lang="ko" %}

남은 157개 경로에서는 두 버전 모두 Go2로 달렸다. Seed는 1729로 고정하고 최대 8,000회까지 명령을 내릴 수 있게 했다. 원래 규칙의 발동 조건은 모든 경로에서 한 번 이상 성립했다. 실제 명령은 85개 경로에서 즉시 달라졌고 70개에서는 뒤늦게 달라졌으며 두 개에서는 끝까지 같았다. 보행자 때문에 더 낮은 속도 상한이 걸려 있다면 모퉁이 규칙을 완화해도 그대로 달릴 수 있다. 명령이 처음 달라진 뒤에는 주변 사람과 차량의 반응까지 달라질 수 있다.

명령이 달라진 155개 경로 중 아홉 개에서 새로 성공했고 여덟 개에서 새로 실패했다. 전체 157쌍에서 안전하게 도착한 경로는 25개에서 26개로 늘었다. 순증 한 건만 보면 원래 성공한 25개 중 여덟 개를 잃었다는 사실이 가려진다. [Eq. 12](https://arxiv.org/pdf/2612.38342v1#page=9) · [Fig. 10](https://arxiv.org/pdf/2612.38342v1#page=18)

보행자 두 명의 개인 공간이 겹친 곳에 1초 머무르면 노출량은 2인·초다. 어느 캠퍼스 경로에서는 두 버전 모두 실패했지만 정지 상태로 기록된 결정 횟수가 592회에서 3,855회로 늘었다. 이 한 곳에서 늘어난 748.2인·초가 다른 경로를 합산한 감소량 227인·초보다 컸다. 경로별 변화량의 중앙값은 0이었다. [§5.7](https://arxiv.org/pdf/2612.38342v1#page=19) · [재실행 조건](https://arxiv.org/pdf/2612.38342v1#page=29)

### 목표에 더 가까이 멈추고도 실패한 이유

ABotN-Bench의 실외 PointBench는 실제 도로를 재구성한 환경이다. CoCo는 34개 skill을 그대로 두고, 세 방향 RGB-D 영상과 odometry를 결합해 만든 점유 지도에서 경로를 찾았다. 225개 중 221개가 목표 0.5 m 이내에 도착했고 202개가 통과했다(89.8%). 평가기는 평평해 보이는 보도 턱 경계도 지도상 통행 금지 구역이면 충돌로 센다. 실외에서는 최대 두 step까지 허용한다. 목표에서 0.224 m 떨어져 멈춘 주행은 충돌이 없어 통과했다. 0.201 m까지 다가간 다른 주행은 약 0.66 m 구간에 걸쳐 세 step이 충돌로 기록돼 탈락했다. 이 결과도 시뮬레이션에서 얻었다. [Table 4](https://arxiv.org/pdf/2612.38342v1#page=15) · [Appendix D](https://arxiv.org/pdf/2612.38342v1#page=27)

{% assign arrivals = page.figures[3] %}
{% include paper-figure.html figure=arrivals lang="ko" %}

## 추가 분석

필자라면 언제 브레이크를 풀지 정하는 규칙을 고칠 때 최종 점수와 함께 명령이 처음 달라진 시점을 기록하겠다. 캠퍼스 사례를 보면 두 번 모두 실패한 경로에서도 정지 시간을 추적할 이유가 분명하다.

**확인 제안.** 같은 CityNav seed에서 Plan과 CoCo의 종료 조건을 맞추고, 추론 중 시계를 멈추는 경우와 계속 돌리는 경우를 각각 비교해 보자. 횡단보도를 건널 수 있게 된 순간부터 첫 전진 명령까지 걸린 시간을 위반 및 시간 초과 건수와 함께 측정하면 된다. [§4.4](https://arxiv.org/pdf/2612.38342v1#page=11)

### 관련 논문

- [SCALPEL은 코드 수정 뒤 어떤 과거 성공 사례를 다시 시험할까](/paper/p/2612.23648/)
- [RUA-Arena가 연습으로 얻은 이득과 평가 중 재시도 효과를 구분하는 방법](/paper/p/2612.37516/)
