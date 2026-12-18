---
layout: paper-brief
nav_exclude: true
section: paper
title: "Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents"
description: "Uni-MapX tracks a plug tip using wrist RGB and a shared 3D map. On 230 matched RoboDojo layouts, success was 85.7% with Astra and 67.0% with Neon."
paper_id: "arxiv:2612.22483"
permalink: /paper/p/2612.22483/
comment_id: "paper-2612.22483"
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-14'
language: en
comments: true
authors: ["Zhaolin Sun", "Fengyu Yang", "Sifan Zhou", "Ziyao Zeng", "Zhi Tao", "Zequn Qin", "Hanbin Zhao", "Hui Qian", "Alex Wong"]
affiliations: ["Zhejiang University", "UniX AI", "Yale University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: "https://arxiv.org/abs/2612.22483v2"
aliases: ["Uni-MapX", "UniMapX"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.22483v2"
summary: "Uni-MapX builds a 3D map from moving wrist cameras so a planner can inspect the socket and a controller can track the plug tip. With that same design, GPT-6.3 Astra and Gemini 4 Neon succeeded on 85.7% and 67.0% of 230 matched RoboDojo episodes."
summary_ko: "Uni-MapX는 손목 RGB 영상으로 3D 지도를 만들어 planner가 콘센트 위치를 확인하고 controller가 플러그 끝을 추적하게 한다. RoboDojo의 같은 230개 배치에서 성공률은 GPT-6.3 Astra가 85.7%, Gemini 4 Neon이 67.0%였다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.agentic-robotics, topic.robot-manipulation, topic.3d-perception, topic.contact-rich-manipulation, contribution.system, artifact.controller, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.self-verification, goal.precision, trainstage.training-free]
featured_tags: [system.rua, modality.point-cloud, cameraview.wrist-camera, bench.robodojo, metric.simulation-success-rate]
conditions:
  - label: "Uni-MapX with GPT-6.3 Astra (High) · 230 shared layouts on simulated ARX X5 arms"
    source: "§§3–4.2, Tables 3, 5, 6 and 9, PDF pp. 3–6, 10–12, 14"
    tags: [methodrole.proposed-method, role.planner, family.vlm, lineage.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, scenario.long-horizon, modality.language, cameraview.multi-view, action.policy-code, action.gripper-command, action.cartesian-pose, frame.world-frame, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, task.insertion, task.pouring, task.folding, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.point-cloud, origin.derived, use.controller-feedback, use.planner-input, stage.inference-only]
  - label: "Uni-MapX with Gemini 4 Neon (High) · same 230 layouts within the 1,700-episode run"
    source: "§§3–4.2, Appendix A and Tables 3, 5, 6 and 9, PDF pp. 3–6, 10–12, 14"
    tags: [methodrole.proposed-method, role.planner, family.vlm, lineage.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, scenario.long-horizon, modality.language, cameraview.multi-view, action.policy-code, action.gripper-command, action.cartesian-pose, frame.world-frame, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, task.insertion, task.pouring, task.folding, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.point-cloud, origin.derived, use.controller-feedback, use.planner-input, stage.inference-only]
  - label: "Uni-MapX with Neon · all 1,700 episodes outside Open and sensitivity to nine reruns"
    source: "§4.1 and Appendix A, Tables 3–4, PDF pp. 5–6, 10"
    tags: [methodrole.proposed-method, role.planner, family.vlm, lineage.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, action.policy-code, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, metric.success-rate]
  - label: "Online stereo and surfel fusion · moving wrists, calibrated poses and a known table plane"
    source: "§§3.1–3.4, Eqs. 1–2, Figs. 2–3 and Tables 8–9, PDF pp. 3–6, 13–14"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, role.state-estimator, role.controller, frame.camera-frame, frame.world-frame, object.occlusion, object.partial-observability, cameraview.multi-view, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
      - [modality.depth, origin.estimated, use.controller-feedback, stage.inference-only]
      - [modality.point-cloud, origin.derived, use.controller-feedback, use.planner-input, stage.inference-only]
  - label: "Astra · recorded plug in charger episode after a handover"
    source: "§§3.3, 4.2, Fig. 4 and Table 5, PDF pp. 5–7, 11"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, eef.parallel-gripper, task.grasping, task.handover, task.insertion, scenario.multi-stage, object.tight-tolerance, frame.end-effector-frame, frame.world-frame, protocol.qualitative-demo, metric.task-score]
  - label: "Layout-level inspection · key insertion and packing failures"
    source: "Appendices C–E, Tables 5–7 and Fig. 5, PDF pp. 10–13"
    tags: [evalenv.simulation, bench.robodojo, probe.error-analysis, statistics.paired-trials, task.insertion, metric.task-score, repro.per-trial-results]
figures:
  - image: "/paper/p/2612.22483/images/shared-map.png"
    alt:
      en: "A wrist moves between two camera poses. Depth estimates enter a map that supplies measurements to a planner and geometry to a controller."
      ko: "서로 다른 두 위치의 손목 영상에서 구한 depth를 지도에 쌓고 planner와 controller가 각각 필요한 정보를 꺼내는 과정."
    caption:
      en: "Follow the bottom arrow back to the wrist. As the robot executes a block of code, the cameras acquire more views. The middle column shows which measurements survive for the next turn."
      ko: "아래 화살표를 따라 손목으로 돌아가 보자. 로봇이 코드를 실행하며 카메라 시점이 바뀐다. 가운데 지도 갱신 규칙에 따라 새로 얻은 측정값 중 다음 turn에 쓸 점이 정해진다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.22483v2#page=4"
  - image: "/paper/p/2612.22483/images/charger.png"
    alt:
      en: "The right wrist sees a power strip. Two overhead projections show the strip and plug, followed by approach, insertion and release."
      ko: "오른쪽 손목으로 본 멀티탭과 두 물체의 평면 투영도, 플러그 접근과 삽입, gripper를 연 뒤의 모습."
    caption:
      en: "Read the x and y ticks in panels 2 and 3. Each view has its own crop and scale, but both give world coordinates in millimetres. The final three frames follow a handover in a full-score Astra episode."
      ko: "2번과 3번은 화면 범위와 배율이 다르다. 두 그림 모두 x와 y 눈금은 같은 world frame에서 읽는 mm 단위 좌표다. 오른쪽 세 장은 만점을 받은 Astra 사례에서 플러그를 다른 손에 넘긴 뒤의 장면이다."
    locator: "Fig. 4 · PDF p. 7"
    source: "https://arxiv.org/pdf/2612.22483v2#page=7"
  - image: "/paper/p/2612.22483/images/paired-tasks.png"
    alt:
      en: "Scatter plot of 46 task means with Neon on the horizontal axis and Astra on the vertical axis."
      ko: "가로축에 Neon, 세로축에 Astra의 점수를 표시한 46개 과제별 평균 산점도."
    caption:
      en: "Each task contributes a mean over five matched layouts. The larger the dot, the more tasks share those coordinates. Above the diagonal Astra scores higher on 25 tasks, below it Neon leads on four."
      ko: "과제마다 같은 다섯 배치의 점수를 평균했다. 좌표가 겹치는 과제가 많을수록 점이 크다. 대각선 위 25개 과제에서 Astra가, 아래 4개 과제에서 Neon이 앞섰다."
    locator: "Fig. 5 · PDF p. 12"
    source: "https://arxiv.org/pdf/2612.22483v2#page=12"
---

## At a Glance

- **Problem.** A robot can see the plug in a picture and still miss the socket. The distance from its gripper to the two prongs matters through the last centimetre of travel.
- **Contribution.** Uni-MapX builds a 3D map as the arms move. A language model asks it for measurements, and the motion controller uses the same surfaces to move the robot.
- **Novelty.** Each point carries a record of when and how precisely the robot saw it. Picking up an object clears its old location even when images arrive for processing out of order.
- **Evidence.** Across 40 matched precision episodes in RoboDojo simulation, success reached 90.0% with GPT-6.3 Astra and 67.5% with Gemini 4 Neon.
- **Limitation.** Both planners had access to the map. The experiment leaves open how much either would lose without it.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### How far is the gripper from the tip?

Imagine gripping the body of a plug first near the top, then close to the prongs. The distance from the jaws to the tips changes. In both grasps the same command could put the wrist directly over a power strip. Only one may drive the prongs far enough. Uni-MapX keeps track of two quantities that solve different parts of this problem. The receiving socket has a location in the world. The plug tip has a location relative to the jaws holding it. A proposed wrist pose brings the two into the same coordinates. [§3](https://arxiv.org/pdf/2612.22483v2#page=3) · [§3.3](https://arxiv.org/pdf/2612.22483v2#page=5)

Consider the recorded *plug in charger* run. At step 39 the camera on the right wrist sees the strip at an angle. The next two panels show what the planner gets back when it asks about the strip and the plug. Both views look straight down. The horizontal axis spans 185 mm for the strip and 105 mm for the plug. Lining up the centres of the two pictures would be misleading. The axes give positions in millimetres in one world frame. The strip orientation and the two prongs can now be read against those axes. [Fig. 4](https://arxiv.org/pdf/2612.22483v2#page=7)

{% assign charger = page.figures[1] %}
{% include paper-figure.html figure=charger lang="en" %}

### Where the scale comes from

Every episode starts with an empty map. The simulated ARX X5 arms have parallel grippers. A fixed head camera and a camera on each wrist supply three 640 × 480 RGB images per control step, alongside joint angles and jaw openings. The controller registers the arm bases on the first observation, then uses forward kinematics to put each wrist camera in the scene. The camera specifications supply the intrinsics. The agent gets no depth readings from the simulator. An early guess from the head image and the known table plane carries a 35 mm uncertainty. [§3](https://arxiv.org/pdf/2612.22483v2#page=3) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

As one wrist moves, the controller saves a keyframe after more than 4 mm of translation or 1.5 degrees of rotation. It can match each reference view with up to three others from that same wrist. Grasp and release events break the sequence into intervals. A pair must lie in one interval because moving the plug between exposures would invalidate the depth estimate. The evaluated code also limits camera separation to 15–240 mm and the angle between viewing directions to 25 degrees. [§3.1](https://arxiv.org/pdf/2612.22483v2#page=3) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

The controller rectifies a pair and runs a learned stereo matcher so it can find corresponding pixels along the same image row. The assigned range uncertainty is σᵣ = r²δ/(fb), where r is distance, f is focal length in pixels, b is the camera separation and δ is 0.25 pixel. Doubling the distance quadruples that uncertainty at fixed camera separation. This gives a reason to move closer. The planner can request a 6 cm sideways scan from 20 cm away. That costs control steps. Asking about points already in the map costs none. The authors report one measurement each of the strip and plug in this episode and leave open whether it required a dedicated scan. [Eq. 1](https://arxiv.org/pdf/2612.22483v2#page=3) · [§4.2](https://arxiv.org/pdf/2612.22483v2#page=6) · [Table 8](https://arxiv.org/pdf/2612.22483v2#page=13) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

### When a point is worth keeping

The controller rejects conflicting stereo estimates with a weighted median test, masks out the robot and filters depth jumps. Within each 2 mm map cell it stores a small surface element called a *surfel*. Each observation contributes to its position and colour in proportion to the inverse of its variance. Each surfel remembers the number of distinct frames, viewing directions and last observation step. Averaging many frames can reduce random error. A persistent camera offset could survive all of them. The controller therefore measures the scatter of table points around the known plane and uses the larger of that root mean square error and 1 mm as a floor on uncertainty. A 2 mm cell alone says little about positioning accuracy. [§3.2, Eq. 2](https://arxiv.org/pdf/2612.22483v2#page=4)

By default a query returns points seen in at least two frames. A single frame qualifies if the other arm barely moved between exposures, jaw openings stayed within 1 mm and the head camera saw no local change. The joint tolerance is 3 milliradians. The planner also learns how many points the controller withheld. Unobserved regions stay dark in the projections. An outline from several cameras can give an outer bound on an object, but that estimate stays separate from the measured points. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4)

The robot may already have lifted the plug when the controller finishes processing an older view. To prevent a second plug from appearing at the original location, the controller records which region the pickup cleared and when. It rejects older points inside that region. A newer observation can also clear stale points if the ray passes through them and finds a surface sufficiently far behind. The code requires an uncertainty below 8 mm and a gap larger than the greater of 12 mm and 3.5 times the uncertainty. These rules matter because the controller fuses two frames after a motion block and can process up to 24 more per turn while the planner thinks. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

### From a query to a seated plug

The authors use a multimodal language model without training it for the robot or task. The planner gets a summary of the official demonstrations matching the instruction, including which arm moved first and key images. It must locate the targets in the current scene. Each turn it reads a head image, the episode record and requested views, then writes one block of Python. A text query can isolate the object by projecting its image mask into 3D and keeping nearby surface clusters along the viewing rays. The planner can inspect their dimensions, uncertainty and source. In another episode it marked ten proposed peg endpoints on three views of a mug rack to check them before moving. [§§3.3–3.4](https://arxiv.org/pdf/2612.22483v2#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.22483v2#page=6)

Once a wrist carries the plug, the controller excludes that camera from map updates because the plug moves with it and supplies no useful parallax. The controller checks the width of the measured plug against the jaw opening and stores its points in the gripper frame. It can now project the tip forward for any candidate pose and flag a shift in the grasp. For free moves with at least 45 mm of horizontal travel it builds a height field from points seen in two or more frames and checks whether the arm, gripper and carried object would sweep through mapped obstacles. It can lift, cross and descend on its own and report the detour to the planner. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4) · [§3.3](https://arxiv.org/pdf/2612.22483v2#page=5) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

After a handover, the robot brings the plug above the strip at step 132, seats it at step 154 and releases it at step 171. The figure leaves out the intermediate grasp transforms. On release, the controller returns before and after crops of the head image, flags occlusion and supplies recent surface measurements when available. A subsequent turn can request a new view. The loop allows up to 45 turns with at most four images per turn. The benchmark checker gave this recorded episode full credit. [Fig. 4](https://arxiv.org/pdf/2612.22483v2#page=7) · [Table 8](https://arxiv.org/pdf/2612.22483v2#page=13) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

For a related approach, [JustRUA’s tube insertion example](/paper/p/2611.16009/) shows how the model selects pixels and triangulates individual holes in the rack. Uni-MapX can also triangulate features on demand. Its extra bookkeeping lets a later motion command reuse surface measurements and check whether the robot has moved the object since then. [Related work](https://arxiv.org/pdf/2612.22483v2#page=2) · [Map queries](https://arxiv.org/pdf/2612.22483v2#page=13)

## Operating Conditions

### Which episodes support a direct comparison?

The authors ran the RoboDojo Agent Track locally in simulation. They excluded Open tasks and used the prescribed single seed. Each planner received the first five valid layouts of each of 46 tasks. When the simulator rejected unstable layouts, ten episodes across three tasks used later indices. That lets us compare identical starting layouts. Because the sample follows index order, the authors give no confidence intervals for random sampling. The perception service, controller and system prompt stayed fixed. The planner and its client code changed. Each run built its own map as the chosen actions changed what the cameras could see. [§4.1](https://arxiv.org/pdf/2612.22483v2#page=5) · [Appendix A](https://arxiv.org/pdf/2612.22483v2#page=10)

| RoboDojo simulation · ARX X5, head and wrist RGB | Episodes per planner | Graded score out of 100 | Binary success |
| --- | ---: | ---: | ---: |
| Astra (High) vs Neon (High), shared layouts · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) | 230 | 91.02 vs 77.79 | 85.7% vs 67.0% |
| Precision subset, eight tasks · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) · [Table 6](https://arxiv.org/pdf/2612.22483v2#page=12) | 40 | 92.13 vs 72.13 | 90.0% vs 67.5% |
| Neon alone, full coverage including the shared layouts · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) | 1,700 | 77.17 | 68.9% |

Table 1 pairs Astra’s 230 episodes with Neon’s full run. Restricting Neon to the same 230 layouts changes its score from 77.17 to 77.79 and leaves a gap of 13.23 points. The official checker awards partial credit. The authors first average episodes within each task and tasks within each group. Standard and random layouts contribute equally to generalization, which then gets the same weight as precision, long horizon and memory. Averaging the episode differences directly gives 16.13 points. Binary success is a separate count, with a gap of 18.7 percentage points using the reported rates. [Table 1](https://arxiv.org/pdf/2612.22483v2#page=6) · [Tables 3–4](https://arxiv.org/pdf/2612.22483v2#page=10) · [Appendix D](https://arxiv.org/pdf/2612.22483v2#page=12)

### Two identical averages can hide different failures

On *plug in charger*, Astra received 100 on every sampled layout. Neon received 100 on four and zero on the third. On *insert key*, both planners averaged 49, yet Neon earned full credit on the first layout where Astra scored 15, and Astra earned full credit on the fourth where Neon scored 15. The authors describe partial insertions that stopped short. The scores alone leave open whether the error came from locating the key, holding it or choosing the final motion. Even with the same map interface, the two planners could request different views and act on different estimates. [Table 5](https://arxiv.org/pdf/2612.22483v2#page=11) · [Appendix E](https://arxiv.org/pdf/2612.22483v2#page=13)

{% assign paired = page.figures[2] %}
{% include paper-figure.html figure=paired lang="en" %}

At the episode level Astra scored higher 58 times, Neon 11 times and the two tied 161 times. At the task level the counts become 25, four and 17. The key task contributes one of those 17 ties. Across the 40 precision episodes, a 22.5 percentage point success gap amounts to 36 successes for Astra and 27 for Neon, calculated from Table 6. On all 30 memory episodes both succeeded. [Table 6 and Fig. 5](https://arxiv.org/pdf/2612.22483v2#page=12)

The full Neon run used 25 episodes per generalization task and 50 per remaining task. Nine infrastructure failures triggered one rerun apiece on the same layout, including five in the paired sample. Counting the original failures drops the full score to 76.79. The paper gives this sensitivity for the full run only. A second caution concerns public rankings. In the authors’ December 14 snapshot, 15 of the 19 listed systems carried a flag for rule differences. The local Uni-MapX runs have no official rank in that table. [Table 4](https://arxiv.org/pdf/2612.22483v2#page=10) · [Appendix G](https://arxiv.org/pdf/2612.22483v2#page=14)

## Further Analysis

For insertion, a useful division of labour lets the planner check when the robot last saw a surface while the controller tracks the previously measured tip through motion.

**Limitation (authors).** The complete system combines mapping, manipulation primitives and demonstration summaries, and the experiments leave their individual contributions unresolved. Physical deployment would also need reliable camera poses, enough texture for stereo and a way to accommodate planner calls lasting several seconds. [Appendix B](https://arxiv.org/pdf/2612.22483v2#page=10)

**Proposed check.** On matched charger and key layouts, keep the planner, controller and demonstrations fixed, hide only the map queries and projections from the planner, and compare success and the number of extra scans with the full system.

### Related Papers

- [How StateWAM remembers actions alongside a persistent 3D map](/paper/p/2612.11841/)
- [How WorldRUA checks the path of a grasped object](/paper/p/2612.29099/)
- [When depth prediction helps a wrist camera near contact](/paper/p/2612.12606/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사진에서 플러그를 찾아도 콘센트에 정확히 꽂으려면 마지막 1 cm를 움직일 때 gripper에서 두 핀 끝까지 얼마나 떨어져 있는지 알아야 한다.
- **기여.** Uni-MapX는 팔이 움직이는 동안 3D 지도를 만든다. 언어 모델이 측정값을 요청하면 controller가 지도에서 찾아 알려 주고, 로봇의 경로도 그 지도 위에서 계산한다.
- **핵심 설계.** 점마다 측정 시점과 불확실성을 기록한다. 물체를 옮기면 원래 자리를 비우고, 나중에 처리한 과거 영상에서 그 물체가 다시 나타나도 지도에 넣지 않는다.
- **검증.** RoboDojo 시뮬레이션의 정밀 조작 40회를 같은 배치에서 비교했을 때 성공률은 GPT-6.3 Astra가 90.0%, Gemini 4 Neon이 67.5%였다.
- **한계.** 두 planner 모두 지도를 쓸 수 있었다. 지도 없이 실행할 때 각 planner의 성능이 얼마나 달라지는지는 아직 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 손목을 어디까지 내리면 플러그가 꽂힐까

플러그 몸체 위쪽을 잡으면 핀 가까이를 잡을 때보다 gripper에서 핀 끝까지의 거리가 길어진다. 두 경우 모두 손목을 콘센트 바로 위로 옮기고 같은 높이까지 내린다고 해 보자. 한쪽에서는 핀이 다 들어가도 다른 쪽에서는 끝까지 들어가지 않을 수 있다. Uni-MapX는 이 문제를 풀기 위해 두 좌표를 따로 관리한다. 콘센트 구멍의 위치는 작업 공간에 고정된 world frame에 기록한다. 플러그 핀 끝은 현재 플러그를 잡은 gripper를 기준으로 기록한다. 그러면 손목을 어떤 자세로 옮길지 정할 때마다 그 자세에서 핀 끝이 도달할 위치를 콘센트와 같은 좌표계로 계산할 수 있다. [§3 개요](https://arxiv.org/pdf/2612.22483v2#page=3) · [§3.3](https://arxiv.org/pdf/2612.22483v2#page=5)

논문의 *plug in charger* 실행 기록을 따라가 보자. Step 39에 오른쪽 손목 카메라가 비스듬하게 놓인 멀티탭을 본다. 이어지는 두 장면은 planner가 멀티탭과 플러그에 관해 요청한 정보를 위에서 내려다본 모습이다. 가로축의 양 끝 눈금을 빼 보면 멀티탭 그림의 폭은 185 mm이고 플러그 그림의 폭은 105 mm다. 두 그림의 중심을 그대로 포개면 위치를 잘못 읽게 된다. 축에 적힌 값은 같은 world frame에서 잰 mm 단위 좌표다. 이 눈금을 기준으로 멀티탭이 돌아간 방향과 플러그 핀 두 개의 위치를 함께 읽을 수 있다. [Fig. 4](https://arxiv.org/pdf/2612.22483v2#page=7)

{% assign charger = page.figures[1] %}
{% include paper-figure.html figure=charger lang="ko" %}

### RGB 영상의 픽셀에 실제 길이를 부여하는 방법

각 episode는 빈 지도에서 시작한다. 시뮬레이션의 ARX X5 양팔에는 평행하게 열고 닫히는 gripper가 달려 있다. 고정된 머리 카메라 한 대와 손목마다 한 대씩 달린 카메라에서 control step마다 640 × 480 RGB 영상 세 장을 받는다. 관절 각도와 gripper가 열린 폭도 들어온다. Controller는 첫 관측으로 두 팔의 베이스 위치와 방향을 맞추고 이후에는 관절 각도에서 순기구학으로 손목 카메라의 자세를 계산한다. 카메라 내부 파라미터는 공개 사양에서 가져온다. 시뮬레이터가 제공하는 정답 depth는 쓰지 않는다. 손목으로 보기 전에 머리 영상과 테이블 높이만으로 짐작한 물체 위치에는 35 mm의 불확실성을 붙인다. [§3](https://arxiv.org/pdf/2612.22483v2#page=3) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

손목 카메라가 4 mm 넘게 이동하거나 1.5도 넘게 회전하면 영상과 자세를 keyframe으로 저장한다. 기준 영상 한 장마다 같은 손목에서 찍은 다른 영상을 최대 세 장까지 고른다. 두 장을 찍는 사이에 로봇이 플러그를 들어 버리면 플러그 자체가 움직인 만큼 깊이 계산이 틀어진다. 그래서 물체를 잡거나 놓는 시점을 경계로 구간을 나누고 같은 구간 안에서만 영상 쌍을 만든다. 실제 평가 코드에서는 두 카메라 위치 사이의 거리인 baseline을 15~240 mm로 제한했고 두 시선 방향의 각도 차이는 25도 이내로 뒀다. [§3.1](https://arxiv.org/pdf/2612.22483v2#page=3) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

Controller는 두 영상의 대응점을 같은 줄에서 찾을 수 있도록 정렬한 뒤 학습된 stereo matcher로 깊이를 구한다. 거리 r, 픽셀 단위 초점거리 f, baseline b에 대해 거리의 표준편차를 σᵣ = r²δ/(fb)로 두고, 대응점을 찾을 때의 오차 δ에는 0.25픽셀을 쓴다. 같은 baseline에서 물체까지 거리가 두 배가 되면 표준편차는 네 배가 된다. 더 가까이 다가가서 볼 이유가 생긴다. Planner는 대상에서 20 cm 떨어진 곳에서 손목을 옆으로 6 cm 움직이는 scan을 요청할 수 있다. 이때는 로봇을 움직이는 데 control step을 쓴다. 이미 지도에 있는 점을 조회할 때는 step을 쓰지 않는다. 저자는 이 사례에서 멀티탭과 플러그를 각각 한 번 측정했다고 적었다. 별도로 scan을 요청했는지 여부는 밝히지 않았다. [Eq. 1](https://arxiv.org/pdf/2612.22483v2#page=3) · [§4.2](https://arxiv.org/pdf/2612.22483v2#page=6) · [Table 8](https://arxiv.org/pdf/2612.22483v2#page=13) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

### 어떤 점을 믿고 어느 시점에 지울까

여러 영상 쌍의 거리 추정이 서로 어긋나면 가중 중앙값을 기준으로 튀는 값을 거른다. 영상에 잡힌 로봇 자체와 이웃 픽셀에 비해 깊이가 급격히 바뀌는 부분도 제외한다. 이렇게 남은 점을 2 mm 크기의 칸에 모은다. 칸마다 저장하는 작은 표면 요소를 *surfel*이라고 한다. 분산의 역수로 가중치를 줘 위치와 색을 평균한다. 관측한 프레임 수와 시선 방향, 마지막으로 관측한 step도 기록한다. 여러 번 측정하면 무작위 오차는 작아지지만 카메라가 한쪽으로 틀어져 생긴 오차는 남을 수 있다. 그래서 측정한 테이블 표면의 점들이 이미 알고 있는 테이블 평면에서 얼마나 벗어났는지 RMS 오차를 구한다. 이 값과 1 mm 중 큰 쪽이 불확실성의 하한이다. 칸 크기가 2 mm라는 사실만으로 위치 정확도를 판단하기는 어렵다. [§3.2, Eq. 2](https://arxiv.org/pdf/2612.22483v2#page=4)

기본 조회에서는 두 프레임 이상에서 관측한 점을 돌려준다. 한 프레임에서만 본 점도 두 영상을 찍는 사이 다른 팔의 관절 변화가 3 mrad 이내이고 gripper 간격 변화가 1 mm 이내이며 머리 카메라에서도 그 자리에 변화가 없으면 받아들인다. 신뢰 조건을 통과하지 못해 뺀 점의 수도 planner에게 알려 준다. 카메라가 본 적 없는 곳은 투영도에서 어둡게 남는다. 여러 시점에서 딴 물체 윤곽으로 물체가 들어갈 수 있는 최대 범위를 추정할 수는 있다. 이렇게 추정한 범위는 출처를 표시해 돌려주고 지도에는 측정한 점만 남긴다. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4)

과거 영상을 처리하는 사이 로봇이 이미 플러그를 들어 올렸을 수도 있다. 예전 영상에서 찾은 점을 그대로 넣으면 지도에 플러그가 하나 더 생긴다. 이를 막기 위해 물체를 집어 자리가 비면 controller는 그 영역과 당시 step을 기록한다. 나중에 처리한 영상이라도 해당 step 전에 찍었다면 그 영역의 점을 받지 않는다. 새로 관측한 시선이 기존 점을 통과해 훨씬 뒤쪽의 표면까지 닿으면 앞쪽의 낡은 점도 지운다. 단, 새 관측의 불확실성이 8 mm 미만이고 두 표면 사이의 간격이 12 mm와 불확실성의 3.5배를 모두 넘어야 한다. 이 순서가 중요한 이유는 controller가 한 동작 묶음을 마친 직후 두 프레임을 지도에 합치고, planner가 응답을 준비하는 동안에도 turn당 최대 24프레임을 더 처리하기 때문이다. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

### 한 번의 조회에서 플러그를 놓을 때까지

Planner에는 이 로봇이나 과제에 맞춰 별도로 학습하지 않은 멀티모달 언어 모델을 쓴다. 지시와 일치하는 공식 시연에서 어느 팔이 어떤 순서로 움직였는지 요약한 설명과 주요 장면을 받는다. 목표 좌표는 현재 장면에서 다시 구한다. 매 turn마다 머리 영상과 실행 기록, 요청해 둔 그림을 읽고 Python 코드 한 블록을 작성한다. 물체 이름으로 조회하면 controller가 영상에서 해당 영역을 분리하고 그 영역을 3D 공간으로 뻗어 나가는 시선별로 가까운 표면 점들을 추린다. Planner는 추려진 점에서 계산한 물체의 크기와 불확실성, 측정값의 출처를 확인한다. 다른 실행 사례에서는 머그잔 걸이의 각 막대 끝과 뿌리에 해당하는 후보 좌표 열 개를 제안하고, 움직이기 전에 위·앞·옆에서 본 그림에 표시해 실제 표면과 맞는지 살폈다. [§§3.3–3.4](https://arxiv.org/pdf/2612.22483v2#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.22483v2#page=6)

플러그를 잡은 손목에서는 카메라와 플러그가 함께 움직여 깊이를 구할 시차가 생기지 않는다. 그래서 controller는 그 손목 영상을 지도 갱신에서 뺀다. 대신 측정한 플러그의 폭과 gripper가 실제로 열린 간격이 일치하는지 확인한 뒤 플러그 표면의 점을 gripper 좌표계에 저장한다. 이후 후보 자세마다 핀 끝의 위치를 계산할 수 있고, 잡고 있던 물체가 어긋나면 표시한다. 접촉 없이 수평으로 45 mm 이상 이동할 때는 두 프레임 이상에서 본 점들로 위치별 높이 지도를 만든다. 이 지도로 팔과 gripper, 쥔 물체가 지나갈 공간에 장애물이 있는지 검사한다. 직선 경로가 막히면 controller가 물체를 들어 올려 장애물을 넘은 뒤 다시 내리는 경로를 택하고 planner에게 우회 사실을 알릴 수 있다. [§3.2](https://arxiv.org/pdf/2612.22483v2#page=4) · [§3.3](https://arxiv.org/pdf/2612.22483v2#page=5) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

다른 손에 플러그를 넘긴 뒤 step 132에 멀티탭 위로 접근하고, step 154에 플러그를 끝까지 꽂고, step 171에 손을 뗀다. 인계 도중에 파지 좌표를 어떻게 변환했는지는 그림에서 확인하기 어렵다. 물체를 놓으면 controller가 머리 영상에서 그 자리의 전후 모습을 잘라 돌려준다. 가려진 곳은 가렸다고 표시하고, 최근 측정값이 있으면 함께 보낸다. 다음 turn에는 필요에 따라 새 시점을 요청할 수 있다. 한 episode에서 최대 45번까지 코드를 작성할 수 있고 한 turn에서 읽는 이미지는 최대 네 장이다. 공식 평가기는 이 실행에 만점을 줬다. [Fig. 4](https://arxiv.org/pdf/2612.22483v2#page=7) · [Table 8](https://arxiv.org/pdf/2612.22483v2#page=13) · [Table 9](https://arxiv.org/pdf/2612.22483v2#page=14)

비슷한 문제를 다룬 [JustRUA의 튜브 삽입 사례](/paper/p/2611.16009/)에서는 모델이 픽셀을 직접 고르고 삼각측량으로 랙 구멍의 좌표를 구한다. Uni-MapX도 특정 지점을 요청할 때 삼각측량을 쓸 수 있다. 여기에 관측 기록을 더해 이후 동작에서도 표면 측정값을 재사용하고 그사이 로봇이 물체를 옮겼는지 확인할 수 있게 했다. [§2](https://arxiv.org/pdf/2612.22483v2#page=2) · [Table 8](https://arxiv.org/pdf/2612.22483v2#page=13)

## 실행 조건과 결과

### 두 planner를 같은 조건에서 비교하려면 어느 행을 봐야 할까

저자는 RoboDojo Agent Track을 로컬 시뮬레이션에서 실행했다. Open을 제외한 46개 과제에 지정된 seed 하나를 쓰고, 과제마다 유효한 배치 중 인덱스가 앞선 다섯 개를 두 planner에 똑같이 줬다. 시뮬레이터가 불안정한 배치를 제외하면서 세 과제에 걸쳐 10회는 뒤쪽 인덱스를 썼다. 이렇게 하면 두 planner가 같은 위치에서 출발한 결과를 짝지어 볼 수 있다. 인덱스 순으로 골랐으므로 무작위 표본의 신뢰구간은 제시하지 않았다. Perception 서비스와 controller, system prompt는 고정하고 planner와 여기에 연결하는 client 코드만 바꿨다. 각자 선택한 동작에 따라 카메라가 볼 수 있는 영역이 달라지므로 지도는 매번 새로 만들어진다. [§4.1](https://arxiv.org/pdf/2612.22483v2#page=5) · [부록 A](https://arxiv.org/pdf/2612.22483v2#page=10)

| RoboDojo 시뮬레이션 · ARX X5, 머리·손목 RGB | planner별 시행 수 | 부분 점수 포함 평균, 100점 만점 | 성공률 |
| --- | ---: | ---: | ---: |
| Astra (High)와 Neon (High)의 공통 배치 · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) | 230 | 91.02 대 77.79 | 85.7% 대 67.0% |
| 이 중 정밀 조작 8개 과제 · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) · [Table 6](https://arxiv.org/pdf/2612.22483v2#page=12) | 40 | 92.13 대 72.13 | 90.0% 대 67.5% |
| Neon 단독, 공통 배치를 포함한 전체 평가 · [Table 3](https://arxiv.org/pdf/2612.22483v2#page=10) | 1,700 | 77.17 | 68.9% |

본문 Table 1은 Astra의 230회와 Neon의 전체 결과를 나란히 실었다. Neon도 같은 230개 배치로 제한하면 점수가 77.17점에서 77.79점으로 바뀌고 두 planner의 차이는 13.23점이 된다. 공식 평가기는 과제를 완수하지 못해도 부분 점수를 준다. 먼저 각 과제 안에서 시행별 점수를 평균하고, 이어서 같은 범주 안에서 과제별 점수를 평균한다. 일반화 점수에서는 표준 배치와 무작위 배치에 같은 비중을 준다. 마지막으로 일반화, 정밀 조작, 장기 과제, 기억 과제 네 범주의 비중을 똑같이 둔다. 이 과정을 거치지 않고 각 시행의 점수 차이를 그대로 평균하면 16.13점이다. 성공과 실패를 따로 센 성공률은 표에 나온 값으로 계산하면 18.7%p 차이가 난다. [Table 1](https://arxiv.org/pdf/2612.22483v2#page=6) · [Tables 3–4](https://arxiv.org/pdf/2612.22483v2#page=10) · [부록 D](https://arxiv.org/pdf/2612.22483v2#page=12)

### 평균이 같아도 실패한 배치가 다르다

*plug in charger*에서 Astra는 다섯 배치 모두 100점을 받았다. Neon은 네 배치에서 100점을 받고 세 번째 배치에서 0점을 받았다. *insert key*에서는 두 planner의 평균이 49점으로 같다. 그런데 첫 배치에서는 Neon이 만점이고 Astra가 15점이었다. 네 번째 배치에서는 반대로 Astra가 만점이고 Neon이 15점이었다. 저자는 부분 점수를 받은 실행에서 열쇠가 끝까지 들어가지 않았다고 설명한다. 위치를 처음 잴 때 오차가 났는지, 잡는 방식 때문인지, 마지막 이동 명령이 짧았는지는 점수만으로 가릴 수 없다. 두 planner가 쓸 수 있는 지도 기능은 같아도 어떤 방향에서 장면을 볼지, 어떤 측정값으로 동작을 정할지는 달라질 수 있다. [Table 5](https://arxiv.org/pdf/2612.22483v2#page=11) · [부록 E](https://arxiv.org/pdf/2612.22483v2#page=13)

{% assign paired = page.figures[2] %}
{% include paper-figure.html figure=paired lang="ko" %}

배치별로 보면 Astra가 더 높은 점수를 받은 경우가 58회, Neon이 더 높은 경우가 11회, 동점이 161회다. 과제별 평균으로 묶으면 각각 25개, 4개, 17개로 달라진다. 앞서 본 열쇠 삽입은 이 17개 동점 과제에 들어간다. 정밀 조작 40회의 성공률 차이는 22.5%p다. Table 6의 비율로 횟수를 계산하면 Astra가 36회, Neon이 27회 성공했다. 기억 과제 30회에서는 둘 다 전부 성공했다. [Table 6, Fig. 5](https://arxiv.org/pdf/2612.22483v2#page=12)

Neon 전수 평가에서는 일반화 과제마다 25회, 나머지 과제마다 50회씩 실행했다. 시스템 장애가 난 아홉 건은 같은 배치에서 한 번씩 재실행했고, 그중 다섯 건이 공통 배치에 속한다. 장애가 난 첫 기록을 그대로 반영하면 전체 점수는 76.79점으로 낮아진다. 논문에 실린 재실행 처리 방식의 영향은 전수 평가에 대한 값이다. 공개 순위를 읽을 때도 주의할 점이 있다. 저자가 12월 14일에 저장한 공개 표에는 19개 중 15개에 평가 규칙이 다르다는 표시가 붙어 있다. 이 표에서 로컬로 평가한 Uni-MapX에 공식 순위를 매기지는 않았다. [Table 4](https://arxiv.org/pdf/2612.22483v2#page=10) · [부록 G](https://arxiv.org/pdf/2612.22483v2#page=14)

## 추가 분석

삽입 작업에서 참고할 점은 planner가 표면의 마지막 관측 시점을 확인하는 동안에도 controller가 미리 측정해 둔 핀 끝의 위치를 추적할 수 있도록 역할을 나눈 것이다.

**한계(저자).** 지도와 조작용 기본 동작, 시연 요약을 함께 쓴 결과여서 각 요소의 기여도는 아직 알 수 없다. 실물에 적용하려면 카메라 자세의 정확도와 stereo에 충분한 표면 무늬를 확보하고 매 turn마다 수 초가 걸리는 planner 호출도 고려해야 한다. [부록 B](https://arxiv.org/pdf/2612.22483v2#page=10)

**확인 제안.** 충전기와 열쇠 과제에서 각각 같은 배치, planner, controller, 시연을 쓰되 planner가 지도를 조회하거나 투영도를 보는 기능만 가렸을 때 성공률과 추가 scan 횟수가 얼마나 달라지는지 비교해 볼 수 있다.

### 관련 논문

- [StateWAM이 3D 지도와 과거 행동을 함께 기억하는 방식](/paper/p/2612.11841/)
- [WorldRUA가 손에 쥔 물체의 이동 경로를 확인하는 방법](/paper/p/2612.29099/)
- [접촉 직전 손목 카메라의 한계를 깊이 예측으로 보완하는 시점](/paper/p/2612.12606/)
