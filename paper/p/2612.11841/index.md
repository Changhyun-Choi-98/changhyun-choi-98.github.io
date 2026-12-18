---
layout: paper-brief
nav_exclude: true
section: paper
title: 'StateWAM: Persistent World State for World Action Models'
description: "StateWAM combines a persistent 3D map with a memory of past actions. A robot lifted the same cube twice in 36 of 50 physical trials versus 9 with X-WAM."
paper_id: arxiv:2612.11841
permalink: /paper/p/2612.11841/
comment_id: paper-2612.11841
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-06'
language: en
comments: true
authors:
- Guiyu Zhao
- Longteng Guo
- Jun Fu
- Bin Cao
- Yanghong Mei
- Junyou Zhu
- Rui Zhao
- Jing Liu
affiliations:
- Institute of Automation, Chinese Academy of Sciences
- University of Chinese Academy of Sciences
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11841v1
aliases:
- StateWAM
resource_links: []
summary: A cube on the table looks much the same before and after its first lift. StateWAM keeps a revisable 3D map and a history of interactions, completing both lifts in 36 of 50 physical trials, compared with 9 for X-WAM.
summary_ko: 큐브를 한 번 집었다 내려놓으면 탁자는 처음과 비슷해 보인다. StateWAM은 지금 물체가 어디 있는지와 앞서 어떤 동작을 했는지를 따로 기억해, 실물 실험 50회 중 36회에서 두 차례 집기를 모두 마쳤다. X-WAM은 9회였다.
paper_format: method
paper_tags:
- domain.robotics
- family.wam
- topic.representation-learning
- contribution.model
- agent.episodic-memory
- object.partial-observability
featured_tags:
- family.wam
- topic.representation-learning
- contribution.model
- agent.episodic-memory
conditions:
- label: Physical single Franka arm, Pick Up Twice and three other tasks
  source: Table 3, Appendix C Fig. 5
  tags:
  - evalenv.real-robot
  - armcount.single-arm
  - metric.success-rate
  - scenario.long-horizon
  - modality.proprioception
  sensors:
  - - cameraview.wrist-camera
    - site.wrist
    - modality.rgb-d
    - origin.measured
  - - cameraview.external-camera
    - modality.rgb-d
    - origin.measured
- label: RoboTwin 2.0 view interruption and matched persistent-state ablation
  source: Tables 1, 4–5
  tags:
  - evalenv.simulation
  - bench.robotwin-2-0
  - object.occlusion
  - probe.input-perturbation
  - metric.success-rate
  - scenario.long-horizon
figures:
- image: /paper/p/2612.11841/images/figure-2.webp
  alt:
    en: Diagram of the voxel map, episodic snapshots, and their separate paths into the video and action transformer.
    ko: Voxel map과 episodic snapshot이 별도의 token으로 변환돼 영상·행동 transformer에 입력되는 구조도.
  caption:
    en: Follow the new observation at upper right. The map below it supplies spatial tokens, while summaries of that map supply temporal tokens. The decoder at the upper left provides supervision during training.
    ko: 오른쪽 위에서 새 관측이 들어오면 아래 지도에서 spatial token을 읽고, 지도를 시점별로 요약해 temporal token을 만든다. 왼쪽 위 decoder는 학습 때 두 기억에 시각적 supervision을 준다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.11841v1#page=3
- image: /paper/p/2612.11841/images/figure-4.webp
  alt:
    en: Bar chart of X-WAM and StateWAM success as zero to twelve of every sixteen decisions lose all camera views.
    ko: 16번의 decision 중 모든 카메라를 가리는 횟수를 0에서 12까지 늘렸을 때 X-WAM과 StateWAM의 success rate.
  caption:
    en: Each pair of bars uses the same recurring blackout schedule. Red numbers give the gap to X-WAM in percentage points. The gap peaks at 8/16, even as both policies complete fewer tasks.
    ko: 각 막대 쌍은 같은 blackout 조건이다. 빨간 숫자는 X-WAM과의 격차를 %p로 나타낸다. 두 policy의 절대 success rate는 계속 떨어지지만 격차는 16번 중 8번을 가릴 때 가장 크다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.11841v1#page=9
- image: /paper/p/2612.11841/images/figure-6-pick-up-twice.webp
  alt:
    en: Rollout images showing the gripper approaching the same yellow cube for its first and second pickups.
    ko: 실물 실험 영상에서 그리퍼가 같은 노란 큐브에 두 차례 접근해 들어 올리는 모습.
  caption:
    en: The top row of the authors’ rollout figure follows one yellow cube. Compare the view before each approach. The sequence supplies the missing information about which pickup the robot has reached.
    ko: 원문 실물 rollout의 첫 번째 행이다. 노란 큐브에 두 차례 접근하기 직전의 모습을 비교하면, 장면은 비슷하지만 로봇이 수행해야 할 일은 앞선 동작에 따라 달라진다.
  locator: Figure 6, row 1
  source: https://arxiv.org/pdf/2612.11841v1#page=26
---

## At a Glance

- **Problem.** A cube returned to its starting position tells a robot where to grasp it. Its appearance gives little indication of how many grasps it has already completed.
- **Contribution.** StateWAM conditions a world action model on both a spatial map of the workspace and a short record of earlier interactions.
- **Novelty.** Depth measurements decide when to remove old geometry. Snapshots selected for recency and diversity carry past geometry and gripper configuration into the next prediction.
- **Evidence.** Across four physical Franka tasks with 50 trials per task, mean success was 68.5% for StateWAM, 27.5% for π0.5 and 26.0% for X-WAM.
- **Limitation.** The map assumes calibrated cameras, metric depth and a bounded workspace. Under recurrent simulated blackouts there are individual tasks where X-WAM remains substantially more successful.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Picking up the same cube a second time

The instruction in the authors’ Pick Up Twice task requires two grasps and two releases. In the first row of Figure 6, the yellow cube sits on the table, the gripper approaches it, and the robot lifts it. Returning the cube to its place recreates the opening scene. Another pickup is still due after the first release. After the second release, the same view is consistent with a completed task. Either stopping after a single lift or continuing to repeat the motion misses part of the instruction. A rollout earns a success when the robot completes all required subgoals in order and reaches the target state within the step budget. [Task and scoring, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20) · [Physical rollout, Figure 6](https://arxiv.org/pdf/2612.11841v1#page=26)

{% assign pickup_figure = page.figures[2] %}
{% include paper-figure.html figure=pickup_figure lang="en" %}

At each decision the policy receives a language instruction, synchronized camera views and the robot’s proprioception, which describes its own configuration. Two calibrated systems view the physical arm, an Intel RealSense D415 at the wrist and a fixed D435 looking across the table. Their poses locate observations in the coordinate frame of the seven-degree-of-freedom Franka. This supplies two kinds of evidence about the lift. An up-to-date map should show where the cube is available to grasp now. A record of earlier map and gripper configurations can retain the fact that a lift occurred even after the cube is put back. Figure 6 shows the executed motions. The identity of the memory tokens used in this individual rollout remains unreported. [Inputs, §3.1](https://arxiv.org/pdf/2612.11841v1#page=4) · [Hardware, Figure 5 and Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

### What happens to the old position of the cube?

For every cell in the current visual latent map, StateWAM looks up metric depth at the corresponding image location. Inverting the camera intrinsics gives a point on the camera ray. The camera pose places that point in world coordinates, so two views can contribute features to the same 2 cm voxel. The model averages the valid views. A newly observed voxel takes that feature directly, while an occupied voxel gives equal weight to the previous and new features. Each entry also records its latest update. The default bank can hold 4,048 entries. The reported implementation uses metric depth from a fine-tuned Depth Anything 3 model for lifting. [Geometry, Eqs. 3–4](https://arxiv.org/pdf/2612.11841v1#page=4) · [Implementation, §4.1](https://arxiv.org/pdf/2612.11841v1#page=6) · [Defaults, Table 6](https://arxiv.org/pdf/2612.11841v1#page=16)

Suppose the wrist swings away just after the grasp. Losing sight of the old location gives the map no evidence to erase it. Now suppose the fixed camera can see the patch of tabletop that the cube had covered. All valid depth samples over the projected voxel must lie beyond its farthest corner by a safety margin, with full depth coverage of that patch. If any view still sees a surface compatible with the voxel, the model keeps it. Otherwise a view that establishes free space can clear the stale entry. This rule lets the next grasp use a revised position when the measurements warrant it. Time expiry and eviction of the least recently updated entries also bound the memory. Four attention blocks then read features and world positions from the surviving entries into a fixed set of 512 spatial tokens. [Visibility test and spatial readout, Eqs. 5–7](https://arxiv.org/pdf/2612.11841v1#page=5) · [Reader dimensions, Appendix A.4](https://arxiv.org/pdf/2612.11841v1#page=14)

The episodic memory answers a different question about the same grasp. Four learned queries receive the current clean proprioceptive embedding and attend to the 512 spatial tokens to form one four-token snapshot. The most recent four snapshots include the present decision. When an older snapshot leaves this buffer, it becomes a candidate for four historical slots. Starting with the initial snapshot, the selector repeatedly adds the candidate whose descriptor is farthest in cosine distance from its nearest selected neighbor. A stretch of similar views therefore has less chance to occupy every slot. Each retained snapshot receives an embedding of its age, and the policy reads them in chronological order. At the second approach, it can condition on the earlier lift through these summaries while the spatial map again places the cube on the table. Demonstrations supply the actions associated with each stage of the task. [Snapshot construction and selection, Eqs. 8–9](https://arxiv.org/pdf/2612.11841v1#page=5) · [Ages and ordering, §3.3](https://arxiv.org/pdf/2612.11841v1#page=6)

### How a remembered state affects the next action

The model adds up to 32 temporal tokens and 512 spatial tokens ahead of the visual, proprioceptive and action tokens in the X-WAM transformer initialized from Wan2.2-TI2V-5B. The current observation and robot state enter clean, and the instruction arrives via a frozen text encoder. Future video, robot states and actions are jointly generated by denoising. In the bimanual simulation configuration, an action chunk contains 32 steps. Each step specifies a translation change, an axis-angle rotation change and gripper openness for each arm, or 14 numbers altogether. At the next decision the robot incorporates its latest actual observation into the same two memories. On the physical tasks, ROS synchronizes camera streams, arm state and action execution. Both memories reset at episode boundaries. [Architecture, Appendix A.1](https://arxiv.org/pdf/2612.11841v1#page=13) · [Action representation, Appendix A.2](https://arxiv.org/pdf/2612.11841v1#page=14) · [Physical control, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

Training exposes the model to these transitions. For the physical tasks and RMBench it processes a whole demonstration in order. RoboTwin training groups up to four consecutive clips, each spanning 32 source-frame intervals, and carries the memories from one clip to the next within the group. For the three output streams, the training target is the flow velocity from sampled Gaussian noise to the demonstrated video latent, action or proprioceptive value. A second loss asks what visual evidence can be recovered from the remembered state itself. In the appendix implementation, an auxiliary decoder reads the 544 state tokens and predicts frozen video-encoder features on an 8 × 10 grid per view, both now and eight source frames ahead. The model minimizes their mean cosine distance with weight 0.05 alongside the three equally weighted flow losses. An attention mask lets generation read the state and prevents the state tokens from reading the noisy future targets. The auxiliary decoder is removed for deployment. [State supervision, §3.4](https://arxiv.org/pdf/2612.11841v1#page=6) · [Decoder inputs, Appendix A.6](https://arxiv.org/pdf/2612.11841v1#page=15) · [Sampling and targets, Appendix B](https://arxiv.org/pdf/2612.11841v1#page=17) · [Loss weights](https://arxiv.org/pdf/2612.11841v1#page=18)

## Evidence

**Counting both lifts.** The authors collected 30 demonstrations per physical task and ran 50 trials per task and policy, matching initial configurations and instructions across methods. On Pick Up Twice, the published rates translate to 36 completed trials for StateWAM, 13 for π0.5 and 9 for X-WAM. The gain over X-WAM is 27 additional completions, or 54 percentage points. The other three tasks stress different aspects of the memory. StateWAM reached 70% on Move Cubes Across Desk, where the target can leave the wrist camera’s field of view, 64% on Clean Desk and 68% on Stack Three Cubes. X-WAM reached 34%, 16% and 36% respectively. These comparisons measure complete policies. A separate experiment changes how StateWAM itself stores history. [Physical tasks and outcomes, Table 3](https://arxiv.org/pdf/2612.11841v1#page=8) · [Trial protocol, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

| Episodic history used by StateWAM | Physical tasks, mean success | RMBench simulation, mean success |
| --- | ---: | ---: |
| Four recent snapshots only | 44.0% | 51.4% |
| Historical key snapshots only | 52.0% | 59.8% |
| Uniform temporal sampling in place of diversity selection | 48.0% | 48.6% |
| Recent and diversity-selected historical snapshots | 68.5% | 74.1% |

The gain over uniform sampling on hardware is 20.5 points. The comparison tests which past states receive the available slots, an important distinction when a robot spends many frames in visually similar configurations. RMBench provides a second setting with known memory demands, nine simulated tasks, 50 demonstrations and 100 evaluation rollouts per task. Even with both memory timescales, Observe and Pick Up succeeds in only 25 of 100 trials. The aggregate improvement leaves substantial room for error on a task where an early cue determines a later choice. [Memory ablation, Table 13](https://arxiv.org/pdf/2612.11841v1#page=23) · [RMBench task scores, Table 2](https://arxiv.org/pdf/2612.11841v1#page=7) · [Benchmark protocol](https://arxiv.org/pdf/2612.11841v1#page=19)

**Removing visual evidence at decision time.** The RoboTwin blackout experiment begins with two fully observed decisions. During a scheduled outage the affected RGB streams turn black, the corresponding depth views are excluded from map updates, and language and proprioception remain available. This matters because an absent depth view supplies no measurement that could clear the old cube location. When valid images return the policy can revise the map again. The authors evaluated the policies without training them on the outages, using matched random seeds and blackout schedules and 100 trials per task. Section 4.5 and Table 4 say eight tasks, while Appendix C.2 and the breakdown in Table 10 list ten. The uninterrupted and four-step means for the full model and X-WAM agree between the two tables. [Intervention, Table 4](https://arxiv.org/pdf/2612.11841v1#page=9) · [Training subset, Appendix C.2](https://arxiv.org/pdf/2612.11841v1#page=19) · [Task breakdown, Table 10](https://arxiv.org/pdf/2612.11841v1#page=22)

With all cameras available, removing both spatial and episodic state reduces success from 74.9% to 69.8%, a 5.1-point gap. Under the same four-decision all-view blackout, the full model succeeds in 59.9% of trials and the memory-ablated model in 43.3%, widening the gap to 16.6 points. The 12.3-point gap to X-WAM in that blackout answers a different comparison, since X-WAM is another complete policy. Task-level results also vary in direction. Under a recurring two-decision blackout every six decisions, Open Microwave favors X-WAM, 44% to StateWAM’s 16%. Figure 4 varies the number of blind decisions per sixteen. Its largest average margin over X-WAM, 24.3 points, occurs when half the decisions are blind, at which point StateWAM’s own absolute success is 44.6%. [Table 4 and Figure 4](https://arxiv.org/pdf/2612.11841v1#page=9) · [Open Microwave, Table 10](https://arxiv.org/pdf/2612.11841v1#page=22)

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

The standard RoboTwin comparison uses a larger training set and a different evaluation. One bimanual policy trains on 27,500 demonstrations over 50 tasks, with one head camera, two wrist cameras and 100 evaluation rollouts per task per setting. Under Clean and Random conditions its average success is 93.6% and 93.1%, compared with 92.9% and 92.1% for FlowWAM. On this full benchmark, replacing the two sets of state tokens with learned placeholders of the same length yields 88.7% and 88.3%. Here the input length is held fixed, making the content of the state tokens the relevant change. The interruption models use the clean-only 5,000-trajectory subset. Treating the standard and blackout scores as successive measurements on one checkpoint would conflate a change in visual access with a change in training data. [Full benchmark, §4.2 and Table 1](https://arxiv.org/pdf/2612.11841v1#page=7) · [Token control, Table 5](https://arxiv.org/pdf/2612.11841v1#page=10) · [Training sets and camera setup, Appendix C.2](https://arxiv.org/pdf/2612.11841v1#page=19)

## Further Analysis

The two memories solve a concrete conflict in manipulation. A map should erase the cube’s old geometry when a camera can see empty space, while an interaction history can retain the earlier grasp for deciding what to do next. [Visibility rule and episodic summaries](https://arxiv.org/pdf/2612.11841v1#page=5)

**Limitation (authors).** Calibration drift or severe depth errors can misalign the views, and a fixed voxel grid limits where the robot can build a map. Updating the 512-token configuration took 428.1 ms per decision in the authors’ profile, contributing to 1,305.4 ms end to end versus 1,169.1 ms for X-WAM. [Geometry limits, Appendix D](https://arxiv.org/pdf/2612.11841v1#page=24) · [Latency, Table 11](https://arxiv.org/pdf/2612.11841v1#page=22)

The code URL printed on the first page returned HTTP 404 on December 9, 2026. [Code listing](https://arxiv.org/pdf/2612.11841v1#page=1)

**Proposed check.** To test whether contact feedback adds information beyond remembered vision, keep the visual memory and starting states fixed, mask cameras just before or just after grasp, and compare second-lift completion with and without measured contact feedback.

### Related Papers

- [How DrillMem chooses between summaries, keyframes and video](/paper/p/2612.06747/)
- [How WorldMemory reconstructs earlier observations to remember hidden objects](/paper/p/2612.18403/)
- [What Native-RUA needs to remember after a grasp](/paper/p/2612.28879/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 큐브를 집었다가 원래 자리에 내려놓으면 영상으로는 어디를 집을지 알 수 있지만, 지금까지 몇 번 집었는지는 판별하기 어렵다.
- **기여.** StateWAM은 workspace의 3D 지도와 과거 상호작용의 요약을 함께 유지하고, world action model이 다음 영상과 동작을 예측할 때 두 기억을 읽게 한다.
- **핵심 설계.** Depth로 이전 위치가 비었는지 판정해 지도를 고친다. 최근 장면과 서로 다른 과거 장면은 당시 로봇 상태와 묶어 별도로 남긴다.
- **검증.** Franka 실물 4개 과제를 각각 50회 평가한 평균 success rate는 StateWAM 68.5%, π0.5 27.5%, X-WAM 26.0%였다.
- **한계.** 지도를 만들려면 보정된 카메라, 실제 거리 단위의 depth와 범위가 정해진 workspace가 필요하다. 시뮬레이션에서 시야를 반복적으로 가렸을 때 X-WAM이 크게 앞선 개별 과제도 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 같은 큐브를 두 번째로 집을 때

저자들이 만든 Pick Up Twice의 지시는 큐브를 두 번 집고 두 번 놓으라는 것이다. Figure 6 첫 행을 보면 탁자 위에 노란 큐브가 놓여 있고 그리퍼가 접근해 큐브를 들어 올린다. 첫 번째 집기를 마치고 큐브를 제자리에 놓으면 처음과 비슷한 장면이 돌아온다. 이때는 다시 집어야 한다. 두 번째로 내려놓은 뒤에도 비슷한 장면이 보이지만 이번에는 과제를 마칠 때다. 너무 일찍 멈추거나 같은 동작을 계속 되풀이하면 지시를 완수하기 어렵다. 실물 평가에서는 정해진 step 수 안에 모든 하위 목표를 순서대로 달성하고 최종 상태에 도달한 시행만 성공으로 센다. [과제와 채점 기준, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20) · [실물 rollout, Figure 6](https://arxiv.org/pdf/2612.11841v1#page=26)

{% assign pickup_figure = page.figures[2] %}
{% include paper-figure.html figure=pickup_figure lang="ko" %}

Policy는 동작을 결정할 때마다 언어 지시, 시간이 동기화된 카메라 영상, 로봇 자신의 자세와 그리퍼 상태를 나타내는 proprioception을 받는다. 실물 7자유도 Franka에는 손목에 단 Intel RealSense D415와 탁자를 내려다보는 고정 D435가 있다. 두 카메라를 팔의 기준 좌표계에 맞춰 두므로 손목이 움직여도 두 영상에서 본 위치를 같은 공간에 표시할 수 있다. 현재 큐브를 어디에서 집을지는 최신 지도가 알려준다. 들어 올렸던 시점의 지도와 그리퍼 상태를 따로 보관하면 큐브가 돌아온 뒤에도 이전 집기의 단서가 남는다. Figure 6에서 직접 확인할 수 있는 것은 실제 동작 순서다. 이 한 시행에서 어떤 기억 token이 선택돼 두 번째 집기에 기여했는지는 논문에 보고되지 않았다. [입력 정의, §3.1](https://arxiv.org/pdf/2612.11841v1#page=4) · [로봇과 센서 배치, Figure 5와 Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

### 큐브가 떠난 자리를 언제 비우는가

먼저 카메라별 현재 영상을 video encoder로 압축한다. 이렇게 얻은 visual latent의 각 칸에 대응하는 영상 위치에서 실제 거리 단위의 depth를 읽는다. 카메라 내부 파라미터를 역으로 적용해 시선 방향의 3D 점을 구하고, 카메라 자세로 좌표를 변환하면 탁자 위 한 지점이 서로 다른 영상에서도 같은 voxel에 들어간다. Voxel은 한 변이 2 cm인 3D 격자의 한 칸이다. 여러 카메라가 관측한 같은 칸의 특징을 먼저 평균 내고, 처음 본 칸이면 그 값을 저장한다. 이미 본 칸이면 이전 특징과 이번 특징을 절반씩 반영하고 마지막 갱신 시점을 기록한다. 기본 공간 기억의 용량은 4,048칸이다. 저자들은 3D 투영에 사용하는 metric depth를 fine-tuning한 Depth Anything 3로 추정한다고 명시한다. [좌표 변환과 융합, 식 3–4](https://arxiv.org/pdf/2612.11841v1#page=4) · [실험 구현, §4.1](https://arxiv.org/pdf/2612.11841v1#page=6) · [기본 설정, Table 6](https://arxiv.org/pdf/2612.11841v1#page=16)

집은 직후 손목이 돌아가 큐브가 있던 자리가 시야에서 벗어났다고 하자. 이 관측만으로는 이전 기록을 지울 근거가 없다. 반면 고정 카메라에 큐브가 가렸던 탁자 표면이 드러나면 검사가 가능하다. Voxel을 영상에 투영한 영역 전체에 유효한 depth가 있는지, 그중 가장 가까운 측정점조차 voxel의 가장 먼 모서리보다 여유 거리를 두고 뒤에 있는지 본다. 한 카메라에서 이렇게 빈 공간을 확인하고 다른 어느 카메라에서도 그 칸 안의 표면이 관측되지 않을 때에만 오래된 위치를 지운다. 그리퍼가 앞을 가린 경우와 큐브가 실제로 옮겨진 경우를 구별할 수 있는 이유다. 마지막 갱신 뒤 너무 오래된 칸은 만료되고, 용량을 넘으면 갱신된 지 가장 오래된 항목부터 비운다. 이어서 네 개의 attention block이 남아 있는 칸의 특징과 세계 좌표를 읽어 매 결정 시점에 일정한 512개 spatial token으로 압축한다. [공간 삭제 규칙과 readout, 식 5–7](https://arxiv.org/pdf/2612.11841v1#page=5) · [공간 token의 크기, Appendix A.4](https://arxiv.org/pdf/2612.11841v1#page=14)

같은 집기 동작이 과거에 있었다는 증거는 episodic memory에 남긴다. 네 개의 학습된 query에 현재 proprioception의 embedding을 더하고, 이 query로 512개 spatial token을 읽으면 네 token으로 된 snapshot 하나가 생긴다. 최근 버퍼에는 현재를 포함한 네 시점이 남는다. 버퍼에서 밀려난 snapshot들은 과거 기억 네 자리를 두고 경쟁한다. 첫 시점의 snapshot을 고정한 뒤, 후보마다 이미 뽑힌 장면 가운데 cosine distance가 가장 가까운 것을 찾는다. 그 거리가 가장 큰 후보를 다음으로 고르면, 그리퍼와 장면이 거의 그대로인 구간에서 비슷한 snapshot만 여러 장 뽑힐 가능성이 줄어든다. 최종 선택한 snapshot에는 현재로부터 얼마나 오래전인지 표시하고 시간순으로 배열한다. 두 번째로 접근할 때 policy는 현재 지도로 탁자 위 큐브의 위치를 찾으면서, 시점별 요약에서 앞선 집기의 단서를 함께 읽을 수 있다. 그 단서가 있는 각 단계에서 어떤 동작을 해야 하는지는 시연에서 학습한다. [Snapshot 구성·선택, 식 8–9](https://arxiv.org/pdf/2612.11841v1#page=5) · [시차와 순서, §3.3](https://arxiv.org/pdf/2612.11841v1#page=6)

### 기억은 다음 동작에 어떻게 들어가는가

Backbone은 Wan2.2-TI2V-5B로 초기화한 X-WAM transformer다. 최대 32개의 temporal token과 512개의 spatial token을 영상·로봇 상태·동작 token 앞에 놓는다. 현재 영상과 proprioception에는 noise를 넣지 않고, 언어 지시는 고정한 text encoder를 거쳐 입력한다. 모델은 이후 영상·로봇 상태·동작에 해당하는 noise를 함께 걷어 내며 다음 action chunk를 생성한다. 양팔 시뮬레이션 설정에서 한 chunk는 32 step이다. 각 step은 팔 하나당 3축 이동량, axis-angle 회전 변화량 3개, 그리퍼 열림 정도를 담으므로 두 팔을 합쳐 14차원이다. 다음 결정 시점에는 로봇에서 새로 받은 실제 관측으로 두 기억을 갱신한다. 실물에서는 ROS로 영상·팔 상태·동작 실행을 동기화한다. 한 episode가 끝나면 양쪽 기억을 모두 초기화한다. [Backbone, Appendix A.1](https://arxiv.org/pdf/2612.11841v1#page=13) · [동작 표현, Appendix A.2](https://arxiv.org/pdf/2612.11841v1#page=14) · [실물 제어, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

학습 데이터도 과거를 참조할 수 있게 순서를 보존한다. 실물과 RMBench에서는 한 시연 전체를 시간순으로 처리한다. RoboTwin에서는 원본 영상 32 frame 간격을 포괄하는 clip을 최대 네 개씩 연이어 처리하며 같은 그룹의 다음 clip으로 기억을 넘긴다. 영상·로봇 상태·동작의 세 flow-matching loss는 Gaussian noise에서 시연의 정답으로 가는 변화량을 예측하게 한다. 여기에 기억만 읽고 현재와 가까운 미래의 모습을 얼마나 복원할 수 있는지 묻는 보조 loss를 더했다. Appendix A.6의 구현에서는 decoder가 두 종류의 상태 token 544개를 읽고, 현재와 8개 원본 frame 뒤의 각 카메라 영상을 8 × 10 격자의 특징으로 예측한다. 고정한 video encoder에서 뽑은 정답 특징과의 평균 cosine distance에 0.05를 곱해, 가중치가 각각 1인 세 flow loss와 합한다. Attention mask는 영상·동작 생성 쪽에서 기억을 읽는 방향만 열어 두므로 기억 쪽에서 noise 섞인 미래 정답을 참조하는 지름길을 막는다. 이 보조 decoder는 실행할 때 제거한다. [상태 supervision, §3.4](https://arxiv.org/pdf/2612.11841v1#page=6) · [Decoder 입력, Appendix A.6](https://arxiv.org/pdf/2612.11841v1#page=15) · [학습 단위와 target, Appendix B](https://arxiv.org/pdf/2612.11841v1#page=17) · [Loss 가중치](https://arxiv.org/pdf/2612.11841v1#page=18)

## 검증 결과

**두 번의 집기를 모두 마쳤는가.** 실물에서는 과제당 시연 30개를 수집하고, 초기 배치와 지시를 방법 간에 맞춰 각 policy를 과제당 50회씩 평가했다. Table 3의 Pick Up Twice success rate를 시행 수로 환산하면 StateWAM 36회, π0.5 13회, X-WAM 9회다. StateWAM은 X-WAM보다 27회를 더 완수해 54%p 앞섰다. 다른 세 과제는 기억에 각기 다른 요구를 걸었다. 탁자를 가로지르는 동안 손목 시야에서 큐브가 사라질 수 있는 Move Cubes Across Desk는 StateWAM 70%, X-WAM 34%였다. 물체를 차례로 정리하는 Clean Desk는 64%와 16%, 지정한 순서대로 큐브 세 개를 쌓는 Stack Three Cubes는 68%와 36%였다. 여기서는 완성된 두 policy를 비교한다. 과거 장면을 고르는 규칙의 효과는 StateWAM 안에서 그 규칙을 바꾼 아래 실험으로 살펴볼 수 있다. [실물 결과, Table 3](https://arxiv.org/pdf/2612.11841v1#page=8) · [시행과 채점 조건, Appendix C.3](https://arxiv.org/pdf/2612.11841v1#page=20)

| StateWAM이 사용하는 episodic history | 실물 4과제 평균 success rate | RMBench 시뮬레이션 평균 success rate |
| --- | ---: | ---: |
| 최근 snapshot 네 개만 유지 | 44.0% | 51.4% |
| 선별한 과거 snapshot만 유지 | 52.0% | 59.8% |
| 과거 장면의 차이 대신 일정한 시간 간격으로 선택 | 48.0% | 48.6% |
| 최근 장면과 서로 다른 과거 장면을 함께 유지 | 68.5% | 74.1% |

실물에서는 과거 시점을 등간격으로 뽑을 때보다 20.5%p 높았다. 그리퍼가 비슷한 자세로 오래 머무는 상황이라면, 제한된 자리를 어느 시점에 배분하는지가 실제 성공에 영향을 미친다는 해석을 뒷받침한다. RMBench에서는 이전 단서를 기억해야 하는 시뮬레이션 9과제를 과제당 시연 50개, 평가 rollout 100회로 비교했다. 두 종류의 기억을 모두 쓴 모델도 초기에 본 단서로 나중에 대상을 골라야 하는 Observe and Pick Up에서는 100회 중 25회만 성공했다. 전체 평균의 이득과 특정 단서를 한 시행에서 정확하게 기억했는지는 별도로 읽어야 한다. [기억 선택 비교, Table 13](https://arxiv.org/pdf/2612.11841v1#page=23) · [RMBench 과제별 결과, Table 2](https://arxiv.org/pdf/2612.11841v1#page=7) · [평가 조건](https://arxiv.org/pdf/2612.11841v1#page=19)

**결정 시점에 시야를 끊으면 어떻게 되는가.** RoboTwin의 blackout 실험은 모든 카메라가 정상인 두 번의 결정으로 시작한다. 정해진 시점이 되면 해당 RGB 영상을 검게 가리고 그 카메라의 depth를 지도 갱신에서 제외한다. 언어 지시와 proprioception은 계속 쓸 수 있다. 그러면 카메라 연결이 끊긴 동안에는 큐브의 옛 위치가 비었다고 판단할 근거도 들어오지 않는다. 영상이 돌아오면 새로 보이는 표면과 저장된 지도를 다시 대조한다. 가림을 별도로 학습하지 않은 policy에 같은 random seed와 같은 중단 일정을 적용했고, 과제별 평가 횟수는 100회다. §4.5와 Table 4는 8과제라고 쓰지만 Appendix C.2와 Table 10에는 10과제가 열거돼 있다. 정상 시야와 4회 연속 가림에서는 전체 모델과 X-WAM의 평균값이 두 표에서 일치한다. [개입 조건과 Table 4](https://arxiv.org/pdf/2612.11841v1#page=9) · [학습 데이터, Appendix C.2](https://arxiv.org/pdf/2612.11841v1#page=19) · [10개 과제별 값, Table 10](https://arxiv.org/pdf/2612.11841v1#page=22)

모든 카메라가 정상일 때 spatial state와 episodic state를 함께 제거하면 success rate가 74.9%에서 69.8%로 내려가 격차는 5.1%p다. 같은 네 번의 결정 동안 모든 시야를 가리면 전체 모델은 59.9%, 두 기억을 뺀 모델은 43.3%로 격차가 16.6%p로 커진다. 같은 가림 조건에서 X-WAM과의 격차는 12.3%p다. 여기서는 비교 대상이 다른 완성형 policy이므로 12.3%p 전체를 기억 하나의 효과로 해석하기 어렵다. 개별 과제에서는 방향도 바뀐다. 여섯 번의 결정마다 두 번씩 시야를 가린 Open Microwave에서는 X-WAM이 44%, StateWAM이 16%였다. Figure 4는 16번 중 몇 번을 가리는지 바꾼 실험이다. 절반인 여덟 번을 가렸을 때 X-WAM과의 평균 격차가 24.3%p로 가장 컸고, 이때 StateWAM 자체의 success rate는 44.6%였다. [Table 4와 Figure 4](https://arxiv.org/pdf/2612.11841v1#page=9) · [Open Microwave, Table 10](https://arxiv.org/pdf/2612.11841v1#page=22)

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

표준 RoboTwin 2.0 결과는 학습 데이터와 평가 조건이 다르다. 머리 카메라 한 대와 양쪽 손목 카메라를 쓰는 양팔 policy 하나를 50과제의 시연 27,500개로 학습하고, Clean과 Random 환경에서 각각 과제당 100회 평가했다. StateWAM의 평균 success rate는 93.6%와 93.1%, FlowWAM은 92.9%와 92.1%였다. 이 전체 benchmark에서 두 종류의 상태 token을 같은 개수의 학습 가능한 placeholder로 대체하면 88.7%와 88.3%로 내려간다. 입력 길이를 고정했으므로 기억 token이 실제로 어떤 정보를 담는지가 결과에 기여했음을 보여준다. Blackout 평가용 모델은 Clean 환경의 시연 5,000개만 썼다. 표준 실험 점수와 blackout 점수를 같은 checkpoint에서 연이어 측정한 값으로 읽으면 학습 데이터가 달라진 효과까지 시야 변화에 돌리게 된다. [전체 benchmark, §4.2와 Table 1](https://arxiv.org/pdf/2612.11841v1#page=7) · [Token 수 통제, Table 5](https://arxiv.org/pdf/2612.11841v1#page=10) · [학습 데이터와 카메라, Appendix C.2](https://arxiv.org/pdf/2612.11841v1#page=19)

## 추가 분석

큐브가 떠난 자리가 비어 있는 것을 확인하면 현재 지도에서는 이전 위치를 지워야 한다. 그러면서도 앞서 한 번 집었다는 증거는 이후 판단에 필요하다. 공간 지도와 상호작용 이력을 각각 갱신하는 설계는 이처럼 서로 다른 판단을 한 policy에서 처리하는 방법이다. [공간 갱신과 시점별 요약](https://arxiv.org/pdf/2612.11841v1#page=5)

**한계(저자).** 카메라 보정이 어긋나거나 depth 오차가 심하면 여러 영상의 위치가 맞지 않을 수 있고, 고정 voxel 격자는 로봇이 지도를 만들 수 있는 범위를 제한한다. 저자들의 실행 시간 측정에서 512개 spatial token 설정은 기억을 갱신하는 데 결정당 428.1 ms, 전체에 1,305.4 ms가 걸렸다. X-WAM의 전체 시간은 1,169.1 ms였다. [기하학적 한계, Appendix D](https://arxiv.org/pdf/2612.11841v1#page=24) · [실행 시간, Table 11](https://arxiv.org/pdf/2612.11841v1#page=22)

2026년 12월 9일 확인한 논문 첫 페이지의 코드 저장소 주소는 HTTP 404를 반환했다. [코드 주소를 적은 원문](https://arxiv.org/pdf/2612.11841v1#page=1)

**확인 제안.** 기억한 영상에 실제 접촉 신호가 얼마나 더 보태는지 보려면 시각 기억과 초기 배치를 같게 두고 파지 직전과 직후에 각각 카메라를 가려볼 수 있다. 같은 조건에서 측정한 contact feedback을 켜고 끄며 두 번째 집기까지 마친 비율을 비교한다.

### 관련 논문

- [DrillMem이 사건 요약과 핵심 프레임, 동영상 중에서 고르는 방식](/paper/p/2612.06747/)
- [WorldMemory가 이전 관측을 복원해 가려진 물체의 위치를 기억하는 방식](/paper/p/2612.18403/)
- [Native-RUA가 물체를 집은 뒤에도 기억해야 하는 정보](/paper/p/2612.28879/)
