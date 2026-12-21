---
layout: paper-brief
nav_exclude: true
section: paper
title: "From Episodic to Continual Robot-Use Agents for Long-Horizon Mobile Manipulation"
description: "How does Continual RUA find headphones it moved six tasks ago? In Isaac Sim, adding memory to its event system cut travel from 218 to 139 m per eight tasks."
paper_id: "arxiv:2612.31068"
permalink: /paper/p/2612.31068/
comment_id: "paper-2612.31068"
date: '2026-12-21'
published_on: '2026-12-18'
language: en
comments: true
authors: ["Chenxin Ma", "Xin Liu", "Hao Jing", "Zhihao Zhang", "Zeyu Zhang", "Ziyuan Jiao"]
affiliations: ["Beihang University", "Beijing Institute for General Artificial Intelligence"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.31068v1
aliases: ["Continual RUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.31068v1
summary: "Continual RUA uses earlier camera views and records of what the robot moved to plan its next trip. With the same map and event notifications, adding this memory shortened travel from 218.46 to 139.29 m per eight tasks in simulation."
summary_ko: "Continual RUA는 지난 카메라 영상과 로봇이 물건을 옮긴 기록을 함께 보고 다음에 어디로 갈지 정한다. 시뮬레이션에서 지도와 이벤트 알림을 그대로 두고 이 기억을 추가하자 여덟 과제 동안 이동한 거리가 평균 218.46 m에서 139.29 m로 줄었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.3d-perception, contribution.system, system.rua, agent.tool-use, role.planner, role.executor, scenario.long-horizon, scenario.multi-stage, trainstage.training-free, goal.success-improvement, goal.compute-efficiency]
featured_tags: [system.rua, agent.episodic-memory, execution.event-triggered-control, task.mobile-manipulation, sim.isaac-sim]
conditions:
  - label: "Continual RUA · GPT-6 Astra · continuous and fresh sessions · 15 eight-task runs per setting"
    source: "Figs. 2–3, §§3.1–4.3, Tables 1–2, PDF pp. 4–8"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, agent.episodic-memory, agent.self-verification, mechanism.retrieval, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, object.partial-observability, modality.language, frame.world-frame, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, execution.asynchronous-inference, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.point-cloud, origin.derived, use.planner-input, stage.inference-only]
  - label: "Vanilla · independent tools with polling · continuous session"
    source: "§4.1 and Tables 1–2, PDF pp. 7–8"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, modality.language, action.discrete-skill, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Ours-NM · shared map and events without evidence-backed memory"
    source: "§§3.2–3.3 and 4.3, Table 2, PDF pp. 5, 8"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Ours-Poll · shared map and evidence-backed memory with status polling"
    source: "§§3.2–3.4 and 4.3, Table 2, PDF pp. 5–6, 8"
    tags: [methodrole.ablation, agent.episodic-memory, mechanism.retrieval, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Adapted 3D-Mem snapshots and DovSG scene graphs · fresh sessions"
    source: "§§4.1–4.2 and Table 1, PDF pp. 7–8"
    tags: [methodrole.baseline, agent.episodic-memory, mechanism.retrieval, evalenv.simulation, sim.isaac-sim, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "HabitatGS · SuperNav Geo · GPT-5.6 Terra · 150 multi-goal navigation episodes"
    source: "§4.4, Table 3, PDF pp. 8–9"
    tags: [methodrole.baseline, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "HabitatGS · Geo executor with evidence-backed memory · GPT-5.6 Terra and GPT-6.1 Sol"
    source: "§4.4, Table 3, PDF pp. 8–9"
    tags: [methodrole.proposed-method, agent.episodic-memory, mechanism.retrieval, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.31068/images/fig1-cola-phone.png
    alt:
      en: "Two timelines of a cola search followed by a phone search show a phone passing through the camera view between requests."
      ko: "콜라를 찾은 뒤 휴대전화를 찾는 두 실행 과정에서 관측 요청 사이에 휴대전화가 카메라에 잡힌 순간"
    caption:
      en: "Follow the purple phone frame in the bottom strip. The robot records it while searching for cola and retrieves its position only when the next instruction arrives."
      ko: "아래쪽 보라색 테두리에 휴대전화가 보인다. 콜라를 찾으러 가면서 저장한 이 장면을 다음 지시가 들어왔을 때 꺼내 위치를 찾는다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.31068v1#page=2
  - image: /paper/p/2612.31068/images/fig2-runtime.png
    alt:
      en: "A shared map, a timeline of events and a memory showing scissors in a passing view and headphones before and after a move."
      ko: "공용 지도와 이벤트 전달 과정, 이동 중 찍힌 가위와 옮기기 전후의 헤드폰을 담은 기억"
    caption:
      en: "Read the right column from T2 to T4 and T8. A saved view locates the scissors. The headphones have moved, so the placement record points the agent to the desk."
      ko: "오른쪽에서 T2 기록이 T4와 T8로 이어지는 두 경로를 보자. 가위는 지나가면서 찍은 영상으로 찾고, 자리를 옮긴 헤드폰은 놓은 기록을 따라 책상에서 찾는다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.31068v1#page=4
  - image: /paper/p/2612.31068/images/fig3-sequence.png
    alt:
      en: "An eight-task sequence beside a floor plan with six object origins and five destinations."
      ko: "여덟 과제의 순서와 물체의 출발점 여섯 곳, 목적지 다섯 곳을 표시한 집의 평면도"
    caption:
      en: "Trace the dashed arrows to pickups and the solid arrows to placements. D2 receives the headphones in T2 and becomes the pickup point for those same headphones in T8."
      ko: "점선은 집으러 가는 길, 실선은 가져다 놓는 길이다. T2에서 헤드폰을 놓은 D2가 T8에서는 같은 헤드폰을 집으러 갈 곳이 된다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.31068v1#page=6
---

## At a Glance

- **Problem.** A robot can pass its next target before it knows what to look for. A clear picture can also lead it to the wrong room if it has since moved the object.
- **Contribution.** Continual RUA lets a robot keep collecting evidence as it travels and consult it across instructions, even after a conversation ends.
- **Novelty.** The agent picks where to look on a shared map and which events to hear about. The runtime links earlier views to later picks and placements that changed what was visible.
- **Evidence.** Across 120 simulated task attempts per configuration, completion rose from 91.7% with conventional tools to 99.2% with the full system. It used 62.3% fewer model responses and traveled 27.5% less.
- **Limitation.** The simulator uses an idealized pick or place within 1.5 m. How reliably a physical arm could grasp these objects and how much time the system would save remain open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Two reasons to remember the same trip

The first instruction in Figure 1 asks for a cola can. As the robot crosses the room, its camera catches a phone on a wooden surface. The next instruction asks for that phone. In the upper timeline the model saw a living room and then a can, with the phone falling between requests. In the lower timeline a background process kept the intervening view. A search returns the image and the phone's position in the room. The robot can head there directly. The order matters because the agent learns what to find next only after the current task succeeds or fails. [Fig. 1](https://arxiv.org/pdf/2612.31068v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.31068v1#page=5)

Now consider the eight tasks in Figures 2 and 3. On the second task, T2, the robot picks up headphones at S2 and puts them on the desk at D2. Along the way the robot sees scissors near the sofa. In Figure 3, S labels where an object starts and D marks a destination. Which part of this trip should the agent trust when it needs the scissors in T4 and the headphones in T8? A search for the clearest image of the headphones could easily bring back the view just before pickup. Going to that spot would undo the benefit of remembering the trip. [Fig. 2](https://arxiv.org/pdf/2612.31068v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.31068v1#page=6)

{% assign runtime = page.figures[1] %}
{% include paper-figure.html figure=runtime lang="en" %}

A robot-use agent (RUA) calls tools to inspect the scene and send actions to a robot. Here a runtime, the software that keeps these tools working between calls, maintains three records. It builds a map as the robot moves, saves selected color and depth images (RGB-D) with their camera poses, and logs what the robot moved. Those records live outside the conversation. The authors keep the reasoning model and robot executor fixed for mobile manipulation. What changes with experience is the evidence available to the next call. The paper describes no task-specific weight updates or training loss. [§3, Eq. 1](https://arxiv.org/pdf/2612.31068v1#page=5)

### Who decides when to look again?

The agent can choose a goal on a bird's-eye view (BEV) showing its pose, past route and the boundary of explored space. A point outside the camera view can still be on the explored map. Selecting a region also brings back nearby camera poses and their images, so the agent can inspect the desk without first guessing the name of everything on it. For a text search, the same map shows candidate object positions alongside the viewpoints that produced them. [§3.2](https://arxiv.org/pdf/2612.31068v1#page=5)

Once the agent requests a move or registers a search, the runtime continues the work asynchronously. A match can arrive while the robot is moving. The agent can pause, inspect the source frame or keep exploring. An action that finishes or fails also sends an event. The agent can still ask for status, but a long trip no longer requires a string of calls to discover whether it has ended. In [Reasoning on Call, a trained monitor flags stalled progress and proposed subtask changes](/paper/p/2611.26341/). Here the agent chooses which activities to start and monitor, then decides what to do with the event. The paper leaves the recovery sequence after a failed action to the agent. [§2.2](https://arxiv.org/pdf/2612.31068v1#page=3) · [§3.3](https://arxiv.org/pdf/2612.31068v1#page=5)

### T4 draws on a glimpse of the scissors

During travel the runtime tracks Shi–Tomasi image features using Lucas–Kanade optical flow. When their mean displacement exceeds 50 pixels, it saves a timestamped RGB-D keyframe with the camera pose. PE-Core turns the whole image and each of 15 overlapping crops into normalized vectors called embeddings. For the query “scissors,” the highest text similarity among those 16 views sets the frame's score. A crop can make a small pair of scissors visible to the search even when the sofa dominates the full image. The ranking defers nearly identical viewpoints. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)

A matching image tells the agent where the camera was. The robot still needs the location of the scissors. The agent can select up to 20 retrieved frames for SAM3 to segment using the text query. The system projects the depth pixels inside each mask back into 3D using the camera pose, then fits an oriented box around the resulting points in world coordinates. It can share image encodings across queries. This defers the work of locating a particular object until someone asks for it. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=6)

Two views might show the same pair of scissors. For a common query, the system checks the nearest instance. The allowed center distance is the larger of 10 cm and 15% of the shorter box diagonal. A second way to match is for either center to lie inside the other box expanded by 5 cm. The runtime checks depth, confidence and consistency across views before offering navigation targets. The agent verifies the target with a fresh RGB-D view on arrival. In the illustrated sequence the T2 frame guides the search in T4, which takes the scissors from S4 to D2. [Eq. 2 and Fig. 3](https://arxiv.org/pdf/2612.31068v1#page=6)

{% assign sequence = page.figures[2] %}
{% include paper-figure.html figure=sequence lang="en" %}

### T8 needs a record of what changed

Successful picks and placements bypass the 50-pixel test. The runtime records the object, task, action and time with aligned views before and after the action. Picking suppresses the old geometry and duplicate traces along the route. Placing adds the geometry observed at the destination, including other objects moved along with the target. In [Uni-MapX, a pickup also prevents late camera updates from putting the object back on the map](/paper/p/2612.22483/). Continual RUA keeps the old image available for other questions. It may still show something useful beside the vacated spot. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)

When an old view comes back, the runtime projects the volume changed by a later action into the old camera view and checks its depth. A clear overlap links that image to the action's before and after views with supporting geometric evidence. An overlap at a boundary or behind an occluder gets a weaker, possible link. Both preserve the image. The ranking also favors frames from recent successful operations on the requested object. [§3.4, pp. 5–6](https://arxiv.org/pdf/2612.31068v1#page=5)

The T2 placement record sends the agent back to the desk at D2 for the headphones in T8. The agent checks a fresh RGB-D view before picking them up, and the last solid arrow takes them from D2 to D3. The figures give the intended route and the evidence behind it. They leave the individual search scores, overlap flags and outcomes of repeated T8 attempts unspecified. [Fig. 2](https://arxiv.org/pdf/2612.31068v1#page=4) · [Fig. 3 and §3.4](https://arxiv.org/pdf/2612.31068v1#page=6)

## Operating Conditions

### Fewer model responses can still mean a longer trip

The authors built a rearrangement suite in NVIDIA Isaac Sim using three furnished homes adapted from GRUtopia. Each configuration starts from the same initial scenes and runs five sequences per home. Each sequence contains eight tasks without a physical reset, giving 15 runs and 120 task attempts per configuration. Each task has a 3,600 s timeout. GPT-6 Astra uses medium reasoning effort throughout. Context compaction starts at 64K tokens in both session settings and also at task boundaries when the session continues. [§4.1, pp. 6–7](https://arxiv.org/pdf/2612.31068v1#page=6)

The simulated mobile manipulator follows A* waypoints with collision checks and can make local adjustments. Navigation goals must lie in explored space. Inside 1.5 m the simulator supplies an idealized pick or place. The study gives no arm model, detailed gripper motion or tactile measurements. Compare [MobileRUA's reachability check for a toolbox handle](/paper/p/2612.14377/), where a shoulder-to-target distance can block one arm's request and force a change of posture. The results below measure the cost of finding and moving objects under a simpler manipulation rule. [§4.1](https://arxiv.org/pdf/2612.31068v1#page=7) · [§5](https://arxiv.org/pdf/2612.31068v1#page=9)

Completion rate (CR) counts the fraction of eight tasks completed in each run. Distance, responses and tokens accumulate over the whole run. Tokens include cached and uncached input, output and reasoning. The tables below give means over 15 runs, with the run-to-run standard deviation shown for CR. [Table 1](https://arxiv.org/pdf/2612.31068v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.31068v1#page=8)

| Isaac Sim · continuous session | CR (%) | Distance (m) | Responses | Tokens (millions) |
| --- | ---: | ---: | ---: | ---: |
| Vanilla · separate tools, polling | 91.7 ± 11.3 | 192.17 | 360.1 | 21.101 |
| Ours-NM · shared map and events | 91.7 ± 10.2 | 218.46 | 149.1 | 5.185 |
| Ours-Poll · shared map and memory, polling | 96.7 ± 5.7 | 172.11 | 256.7 | 10.096 |
| Ours · shared map, events and memory | 99.2 ± 3.2 | 139.29 | 135.7 | 4.668 |

Vanilla uses separate tools, 2D goals and a live view for manipulation. Ours-NM adds shared spatial access and event delivery together. Both lack external memory and complete 91.7% of tasks. Ours-NM uses 58.6% fewer responses but travels 13.7% farther. This comparison shows how much work the model can avoid while leaving the robot with just as much reason to search again. It cannot separate the effect of the map from that of the notifications. [§4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

Holding the shared map and event delivery fixed, adding memory cuts mean travel from 218.46 to 139.29 m per run. That is a 36.2% reduction alongside a 7.5 percentage point increase in completion and a 9.0% drop in responses. To ask what event delivery contributes when memory is already available, start with Ours-Poll. Replacing polling and its associated prompts with proactive feedback cuts responses by 47.2%, tokens by 53.8% and distance by 19.1%. These comparisons start at different baselines, so their savings cannot be added. For the overall change from Vanilla to the full system, the reported savings are 62.3% of responses, 77.9% of tokens and 27.5% of travel. [Table 2 and §4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

### What survives a fresh conversation?

For every new task the fresh-session experiment clears the conversation and workspace files. The robot and the objects stay where the previous task left them. The map and external memory also carry over. All three rows use the authors' framework, with the first two integrating adapted versions of the other memory systems. [Table 1 and §4.1](https://arxiv.org/pdf/2612.31068v1#page=7)

| Isaac Sim · fresh session | CR (%) | Distance (m) | Responses | Tokens (millions) |
| --- | ---: | ---: | ---: | ---: |
| 3D-Mem · visual snapshots | 85.0 ± 9.7 | 237.54 | 254.2 | 8.317 |
| DovSG · dynamic scene graph | 87.5 ± 14.2 | 239.02 | 199.1 | 7.303 |
| Ours-Fresh · linked views and actions | 95.0 ± 6.3 | 177.40 | 159.3 | 5.319 |

Ours-Fresh leads the two alternatives by 10.0 and 7.5 percentage points. The authors suggest that links to earlier actions help identify stale views. Several retrieval and representation choices change together here, so the table leaves the contribution of the geometric overlap test open. Keeping the same memory and restoring the agent's context raises completion another 4.2 percentage points to 99.2%. The external record remains useful across session resets, and conversation history still adds information. [§§4.2–4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

### Navigation has its own stopping rule

The transfer test attaches the memory to SuperNav's Geo executor for 150 multi-goal HabitatGS episodes in 58 scenes. Overall success requires reaching approved viewpoints within 1 m of geodesic distance along traversable space and issuing STOP. With GPT-5.6 Terra at high effort in both systems, success rises from 34.00% to 47.33%. Success weighted by path length (SPL) rises from 0.1388 to 0.1891. Switching to GPT-6.1 Sol at medium effort gives 83.33% and 0.4772, changing the reasoning model as well. [Table 3 and §4.4](https://arxiv.org/pdf/2612.31068v1#page=9)

The stage scores ask whether the robot reached the first several goals in order, without requiring STOP. With Terra, first-goal success slips from 85.33% to 84.00% over all 150 episodes. Among the 38 episodes with at least five goals, success through goal five rises from 39.47% to 57.89%. The stronger result on later goals is consistent with reuse. The changing denominator prevents reading these percentages as a survival curve for a single group. [Table 3](https://arxiv.org/pdf/2612.31068v1#page=9)

## Further Analysis

For a robot that revisits the same rooms, I would keep the image that suggested a destination alongside the later action that could invalidate it. That pairing lets the agent revisit the evidence behind a route when a fresh observation disagrees.

**Limitation (authors).** A person moving the headphones out of sight can leave the record stale, and the authors have yet to measure end-to-end latency or long-term storage growth. [§5](https://arxiv.org/pdf/2612.31068v1#page=9)

**Proposed check.** Keep the keyframes, search ranking and notifications fixed, hide only the links to intervening operations, and count returns to vacated pickup sites separately from searches for objects seen in passing. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 다음에 찾을 물건을 미리 보고도 지나칠 수 있다. 사진이 선명해도 로봇이 그 뒤에 물건을 옮겼다면 엉뚱한 방으로 돌아갈 수 있다.
- **기여.** Continual RUA는 이동 중에도 관측을 기록한다. 앞 과제의 대화가 끝난 뒤에도 로봇은 다음 지시를 수행할 때 그 기록을 꺼내 쓴다.
- **Novelty.** 에이전트가 공용 지도에서 살펴볼 곳과 알림을 받을 이벤트를 정한다. 실행을 맡은 소프트웨어는 과거 영상에 그 뒤로 장면을 바꾼 pick과 place 기록을 연결한다.
- **검증.** 조건마다 시뮬레이션 과제 120건을 시도했다. 기존 도구를 쓴 조건에서 전체 시스템으로 바꾸자 완료율은 91.7%에서 99.2%로 올랐고, 모델 응답 수는 62.3%, 이동 거리는 27.5% 줄었다.
- **한계.** 시뮬레이터가 1.5 m 범위 안에서 물체를 집고 놓는 동작을 단순화했다. 실물 로봇이 얼마나 안정적으로 물건을 집을지, 전체 작업 시간이 얼마나 줄어들지는 아직 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 한 번 지나간 길을 기억해야 하는 두 가지 이유

그림 1의 첫 지시는 콜라 캔을 찾으라는 것이다. 로봇이 방을 가로지르는 동안 나무판 위의 휴대전화가 카메라에 잠깐 잡힌다. 다음 지시가 바로 그 휴대전화를 찾으라는 것이다. 위쪽 실행 과정을 보면 모델은 거실을 보고 나서 콜라 캔을 본다. 두 관측 요청 사이에 지나친 휴대전화는 놓쳤다. 아래쪽에서는 별도로 실행되는 프로그램이 그 사이의 장면을 저장해 두었다. 검색하면 휴대전화가 찍힌 영상과 방 안에서의 위치가 함께 돌아오므로 그곳으로 바로 갈 수 있다. 순서가 중요한 이유는 지금 과제가 성공하거나 실패해야 다음에 찾을 물건을 알려 주기 때문이다. [그림 1](https://arxiv.org/pdf/2612.31068v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.31068v1#page=5)

그림 2와 3에는 여덟 과제를 연이어 수행하는 예가 나온다. 두 번째 과제인 T2에서 로봇은 S2의 헤드폰을 집어 D2의 책상에 놓는다. 그 길에 소파 옆 가위가 보인다. 그림 3에서 S는 물체가 원래 있던 곳이고 D는 가져다 놓을 곳이다. T4에서 가위를 찾고 T8에서 헤드폰을 다시 찾아야 한다면, 이 여정에서 무엇을 믿어야 할까? 헤드폰이 가장 선명한 장면을 검색하면 집어 들기 직전의 영상이 나올 수도 있다. 그 장면이 찍힌 곳으로 돌아가면 앞서 다녀온 길을 기억한 보람이 없다. [그림 2](https://arxiv.org/pdf/2612.31068v1#page=4) · [그림 3](https://arxiv.org/pdf/2612.31068v1#page=6)

{% assign runtime = page.figures[1] %}
{% include paper-figure.html figure=runtime lang="ko" %}

Robot-use agent(RUA)는 도구를 호출해 주변을 살피고 로봇에 동작을 지시한다. 여기서는 호출 사이에도 도구를 계속 구동하는 소프트웨어인 runtime이 세 가지 기록을 관리한다. 이동하면서 작성한 지도, 카메라 위치와 방향을 함께 저장한 컬러·깊이 영상(RGB-D), 로봇이 어떤 물건을 옮겼는지 적은 조작 이력이다. 세 기록은 대화 밖에 남는다. 저자들은 mobile manipulation 실험에서 추론 모델과 동작 실행기를 고정했다. 경험이 쌓일수록 다음 호출에서 참고할 수 있는 근거가 달라진다. 과제별로 가중치를 갱신하거나 새 loss로 학습하는 절차는 없다. [§3, 식 1](https://arxiv.org/pdf/2612.31068v1#page=5)

### 언제 다시 살펴볼지 누가 정하나

에이전트는 집을 위에서 내려다본 지도인 bird’s-eye view(BEV)에서 목적지를 고른다. 지도에는 현재 위치와 방향, 지나온 길, 탐색한 공간과 미탐색 공간의 경계가 보인다. 지금 카메라에 보이지 않아도 이미 다녀온 곳이면 목적지로 지정할 수 있다. 지도에서 한 구역을 선택하면 그 근처에서 촬영한 영상과 촬영 당시 카메라의 위치·방향이 나온다. 책상 위에 무엇이 있었는지 물건 이름을 일일이 짐작할 필요가 없다. 텍스트로 검색하면 같은 지도 위에서 물체의 후보 위치와 그 근거가 된 촬영 지점을 함께 볼 수 있다. [§3.2](https://arxiv.org/pdf/2612.31068v1#page=5)

이동을 지시하거나 검색을 등록한 뒤에는 runtime이 비동기로 처리한다. 로봇이 움직이는 중에도 검색 결과가 올 수 있다. 에이전트는 이동을 잠시 멈추거나, 근거가 된 원본 프레임을 열어 보거나, 탐색을 계속할 수 있다. 동작이 끝나거나 실패해도 알림이 온다. 필요하면 직접 상태를 물을 수 있지만, 멀리 이동하는 동안 도착했는지 알아내려고 거듭 호출할 필요가 없다. [Reasoning on Call에서는 학습한 모니터가 진행 정체를 감지하고 다음 하위 과제로 넘어갈 시점을 제안한다.](/paper/p/2611.26341/) 이 연구에서는 에이전트가 무엇을 실행하고 지켜볼지 직접 정하고, 이벤트를 받은 뒤의 대응도 고른다. 동작 실패 뒤에 따를 일률적인 복구 순서는 정해 두지 않았다. [§2.2](https://arxiv.org/pdf/2612.31068v1#page=3) · [§3.3](https://arxiv.org/pdf/2612.31068v1#page=5)

### T4에서는 스쳐 지나간 가위를 찾는다

이동 중에는 영상에서 Shi–Tomasi 방식으로 고른 특징점이 얼마나 움직였는지 Lucas–Kanade optical flow로 추적한다. 평균 이동량이 50픽셀을 넘으면 촬영 시각, 카메라 위치와 방향을 RGB-D 영상과 함께 저장한다. 이렇게 선별한 keyframe마다 전체 이미지 한 장과 서로 겹치도록 잘라 낸 부분 이미지 15장을 준비한다. PE-Core는 각 이미지를 embedding이라는 벡터로 변환하고, 검색에는 길이를 정규화한 벡터를 쓴다. 가위를 검색하면 이 16개 벡터 중 검색어와 유사도가 가장 높은 값이 그 프레임의 점수가 된다. 화면 대부분을 소파가 차지해도 일부분을 잘라 보면 작은 가위가 검색에 걸릴 수 있다. 거의 같은 시점에서 찍은 영상은 검색 순위에서 뒤로 미룬다. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)

검색 결과에는 촬영한 카메라의 위치가 들어 있다. 로봇이 집으러 갈 가위의 위치는 여기서 더 계산해야 한다. 에이전트는 검색된 프레임 중 최대 20장을 고를 수 있다. SAM3가 검색어에 해당하는 영역을 분할하면 runtime은 그 영역의 깊이 값과 촬영 당시 카메라 자세로 각 픽셀을 3차원 공간에 역투영한다. 이렇게 세계 좌표계에서 얻은 점들을 둘러싸도록 물체 방향에 맞춘 3D 상자를 추정한다. 여러 검색어를 한꺼번에 처리할 때는 이미지 인코딩을 공유할 수 있다. 그때그때 요청받은 물체에 대해서만 위치를 계산하는 구조다. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=6)

서로 다른 두 장면에 같은 가위가 찍혔을 수 있다. 같은 검색어에서 나온 후보 중 가장 가까운 물체와 비교해 상자 중심 간 거리가 허용 범위에 들면 같은 물체로 묶는다. 허용 거리는 10 cm와 두 상자 중 더 짧은 대각선 길이의 15% 가운데 큰 값이다. 한쪽 상자를 5 cm 늘렸을 때 그 안에 다른 쪽 중심이 들어오는 경우에도 같은 물체로 처리한다. 깊이와 검출 신뢰도, 여러 시점에서의 일관성을 확인한 뒤 지도에 이동 후보를 표시한다. 도착하면 에이전트는 방금 찍은 RGB-D 영상으로 대상을 다시 확인한다. 그림에서 T4는 T2 때 찍은 장면을 단서로 삼아 가위를 S4에서 D2로 옮긴다. [식 2와 그림 3](https://arxiv.org/pdf/2612.31068v1#page=6)

{% assign sequence = page.figures[2] %}
{% include paper-figure.html figure=sequence lang="ko" %}

### T8에서는 헤드폰을 옮긴 기록이 필요하다

물체를 집거나 놓는 데 성공했다면 영상의 이동량이 50픽셀에 못 미쳐도 기록을 남긴다. 물체와 과제, 동작 종류, 시각을 조작 전후의 정렬된 영상과 함께 저장한다. 물체를 집으면 출발점에 남은 물체의 형상과 운반 중에 중복으로 생긴 흔적을 억제한다. 내려놓으면 목적지에서 관측한 형상을 반영한다. 이때 함께 옮겨진 물체도 포함한다. [Uni-MapX도 파지 전에 찍은 영상이 늦게 처리돼 옛 자리에 물체가 다시 나타나는 문제를 막는다.](/paper/p/2612.22483/) Continual RUA에서는 오래된 영상 자체를 나중에도 열어 볼 수 있다. 물건을 치운 자리 옆에는 다른 과제에 필요한 단서가 남아 있을 수 있기 때문이다. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)

과거 영상이 검색되면 runtime은 촬영 뒤에 일어난 조작으로 바뀐 공간을 당시 카메라 시점에 투영하고 깊이를 대조한다. 가려지지 않은 부분이 겹치면 해당 조작 전후의 영상과 연결하고 기하학적 근거를 확인했다고 표시한다. 경계만 겹치거나 다른 물체에 가려져 있다면 관련이 있을 수 있다는 약한 표시를 남긴다. 두 경우 모두 과거 영상은 보존한다. 검색 순위를 매길 때도 찾는 물체를 최근에 성공적으로 조작한 프레임을 우선한다. [§3.4, 5–6쪽](https://arxiv.org/pdf/2612.31068v1#page=5)

T8에서 헤드폰을 찾을 때 에이전트를 D2의 책상으로 이끄는 근거는 T2에서 헤드폰을 내려놓은 기록이다. 에이전트는 새 RGB-D 영상으로 헤드폰을 확인한 다음 집어 든다. 마지막 실선 화살표는 D2에서 D3로 이어진다. 그림으로 확인할 수 있는 범위는 이렇게 설계한 경로와 그 판단의 근거까지다. 각 검색 결과의 점수, 겹침 판정의 강도, 반복 시행별 T8의 성공 여부는 제시하지 않았다. [그림 2](https://arxiv.org/pdf/2612.31068v1#page=4) · [그림 3과 §3.4](https://arxiv.org/pdf/2612.31068v1#page=6)

## 실험 조건과 결과

### 모델 응답 수가 줄어도 로봇은 더 멀리 갈 수 있다

저자들은 GRUtopia의 가구가 놓인 주택 세 곳을 NVIDIA Isaac Sim에 옮겨 물건 재배치 과제를 구성했다. 조건마다 같은 초기 장면에서 시작해 집 한 곳당 다섯 번씩 실험했다. 한 번의 실행에서 집 안을 초기화하지 않고 여덟 과제를 연달아 수행하므로, 조건마다 15회 실행에 과제 시도는 120건이다. 과제별 제한 시간은 3,600초다. 추론 모델은 모두 GPT-6 Astra이고 reasoning effort는 medium이다. 두 세션 조건 모두 대화 맥락이 64K 토큰에 도달하면 압축한다. 세션을 유지할 때는 과제가 바뀔 때도 압축한다. [§4.1, 6–7쪽](https://arxiv.org/pdf/2612.31068v1#page=6)

시뮬레이션의 이동형 로봇은 A*가 정한 경유점을 따라가며 충돌 가능성을 확인하고, 근처에서 위치를 조금씩 조정할 수도 있다. 지도에서 탐색한 영역 안에만 이동 목표를 지정한다. 1.5 m 이내에서 물체를 집고 놓는 동작은 시뮬레이터가 이상적으로 처리한다. 논문은 팔 모델, 그리퍼의 세부 동작, 촉각 측정값을 제시하지 않는다. [MobileRUA에서 공구함 손잡이에 팔이 닿는지 검사한 사례](/paper/p/2612.14377/)를 보면 어깨에서 목표까지의 거리가 길어 한쪽 팔의 요청이 막히고 자세를 고쳐야 한다. 여기서는 조작 규칙을 단순화한 상태에서 물건을 찾아 옮기는 비용을 측정했다. [§4.1](https://arxiv.org/pdf/2612.31068v1#page=7) · [§5](https://arxiv.org/pdf/2612.31068v1#page=9)

완료율(CR)은 한 번에 수행한 여덟 과제 중 성공한 비율이다. 이동 거리, 모델 응답 수, 토큰 수는 여덟 과제를 마칠 때까지 누적한다. 토큰에는 캐시를 쓴 입력과 쓰지 않은 입력, 출력, 추론에 쓴 토큰이 모두 들어간다. 아래 두 표는 각각 15회 실행의 평균을 나타내며 완료율에는 실행 간 표준편차도 표시했다. [표 1](https://arxiv.org/pdf/2612.31068v1#page=7) · [표 2](https://arxiv.org/pdf/2612.31068v1#page=8)

| Isaac Sim · 세션 유지 | CR (%) | 이동 거리 (m) | 응답 수 (회) | 토큰 수 (백만) |
| --- | ---: | ---: | ---: | ---: |
| Vanilla · 독립된 도구와 상태 질의 | 91.7 ± 11.3 | 192.17 | 360.1 | 21.101 |
| Ours-NM · 공용 지도와 이벤트 | 91.7 ± 10.2 | 218.46 | 149.1 | 5.185 |
| Ours-Poll · 공용 지도와 기억, 상태 질의 | 96.7 ± 5.7 | 172.11 | 256.7 | 10.096 |
| Ours · 공용 지도와 이벤트, 기억 | 99.2 ± 3.2 | 139.29 | 135.7 | 4.668 |

Vanilla는 각각의 도구를 따로 호출하고 2D 좌표로 이동 목표를 정하며 현재 화면을 보고 조작한다. Ours-NM은 공용 지도와 이벤트 알림을 함께 추가했다. 두 조건 모두 외부 기억이 없고 완료율은 91.7%였다. Ours-NM에서 응답 수는 58.6% 줄었지만 이동 거리는 13.7% 늘었다. 모델이 도착 여부를 물어보는 일을 덜어 줘도 로봇이 다시 물건을 찾아다닐 이유는 남는다. 두 요소가 함께 바뀌었으므로 이 비교만으로는 지도와 알림 각각의 효과를 나눌 수 없다. [§4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

공용 지도와 이벤트 알림을 고정하고 기억을 추가하자 한 번 실행할 때 평균 이동 거리가 218.46 m에서 139.29 m로 줄었다. 거리가 36.2% 줄어드는 동안 완료율은 7.5%p 올랐고 응답 수는 9.0% 줄었다. 이미 기억이 있는 상태에서 이벤트 알림이 하는 일을 보려면 Ours-Poll부터 보면 된다. 모델이 상태를 거듭 묻는 polling 방식과 그에 맞춘 프롬프트를 이벤트 통지 방식으로 바꾸자 응답 수가 47.2%, 토큰 수가 53.8%, 이동 거리가 19.1% 줄었다. 두 비교는 기준이 다르므로 절감률을 더할 수 없다. Vanilla에서 전체 시스템으로 바꿨을 때의 절감률은 응답 수 62.3%, 토큰 수 77.9%, 이동 거리 27.5%다. [표 2와 §4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

### 대화를 지우면 무엇이 남나

Fresh session 실험은 과제가 바뀔 때마다 대화와 작업 폴더의 파일을 지운다. 로봇과 물건은 앞 과제를 마친 위치에 그대로 둔다. 지도와 외부 기억도 이어진다. 세 조건 모두 저자들이 만든 시스템을 사용했다. 첫 두 조건에서는 다른 연구의 기억 방식을 이 시스템에 맞게 이식했다. [표 1과 §4.1](https://arxiv.org/pdf/2612.31068v1#page=7)

| Isaac Sim · 세션 초기화 | CR (%) | 이동 거리 (m) | 응답 수 (회) | 토큰 수 (백만) |
| --- | ---: | ---: | ---: | ---: |
| 3D-Mem · 장면 스냅숏 | 85.0 ± 9.7 | 237.54 | 254.2 | 8.317 |
| DovSG · 동적 장면 그래프 | 87.5 ± 14.2 | 239.02 | 199.1 | 7.303 |
| Ours-Fresh · 관측과 조작 기록 연결 | 95.0 ± 6.3 | 177.40 | 159.3 | 5.319 |

Ours-Fresh의 완료율은 두 비교군보다 각각 10.0%p, 7.5%p 높다. 저자들은 과거의 조작 이력을 함께 확인할 수 있어서 현재와 맞지 않는 장면을 가려내기 쉬웠을 가능성을 제시한다. 이 비교에서는 검색 방식과 장면 표현도 함께 달라지므로 기하학적 겹침 검사만의 기여는 알 수 없다. 같은 기억을 쓰면서 에이전트의 맥락까지 유지하면 완료율이 다시 4.2%p 올라 99.2%가 된다. 세션이 바뀌어도 외부 기록은 쓸모가 있고 대화 이력에도 추가 정보가 남아 있다는 결과다. [§§4.2–4.3](https://arxiv.org/pdf/2612.31068v1#page=8)

### 이동 과제에서는 멈추는 조건이 달라진다

다른 과제로의 전이 실험에서는 SuperNav의 Geo 실행기에 이 기억을 연결했다. HabitatGS의 58개 장면에서 여러 목표를 차례로 방문하는 에피소드 150개를 평가했다. 전체 성공을 인정받으려면 통행 가능한 경로를 따라 잰 거리로 허용된 관측 지점의 1 m 이내에 도달하고 STOP 명령도 내려야 한다. 양쪽에 모두 GPT-5.6 Terra와 high 설정을 쓰면 성공률은 34.00%에서 47.33%로, 경로 길이로 가중한 성공률(SPL)은 0.1388에서 0.1891로 오른다. GPT-6.1 Sol과 medium 설정을 쓴 행에서는 83.33%와 0.4772를 기록했다. 이 행에서는 추론 모델도 바뀐다. [표 3과 §4.4](https://arxiv.org/pdf/2612.31068v1#page=9)

단계별 점수는 STOP을 요구하지 않고 처음부터 몇 번째 목표까지 순서대로 도달했는지 본다. Terra를 쓴 두 조건에서 전체 150개 에피소드의 첫 목표 성공률은 85.33%에서 84.00%로 조금 내려갔다. 반면 목표가 다섯 개 이상인 38개에서 다섯 번째까지 도달한 비율은 39.47%에서 57.89%로 올랐다. 뒷단계에서 차이가 커졌다는 관찰은 앞서 얻은 경험을 재사용한다는 해석과 맞는다. 단계마다 분모가 달라지므로 같은 집단이 차례로 얼마나 탈락했는지 보여 주는 생존 곡선으로 읽을 수는 없다. [표 3](https://arxiv.org/pdf/2612.31068v1#page=9)

## 추가 분석

같은 방을 여러 번 오가는 로봇을 만든다면 목적지를 정하게 한 영상과 그 판단을 바꿀 수 있는 후속 조작 기록을 함께 보관하겠다. 도착해서 본 장면이 예상과 다를 때 어떤 근거로 그곳에 왔는지 다시 확인할 수 있기 때문이다.

**한계(저자).** 카메라에 보이지 않는 곳에서 사람이 헤드폰을 옮기면 기억이 실제와 어긋날 수 있고, 저자들은 전체 실행 지연과 장기 운용 시 저장 공간 증가량을 아직 측정하지 않았다. [§5](https://arxiv.org/pdf/2612.31068v1#page=9)

**확인 제안.** 저장한 프레임과 검색 순위, 알림을 고정하고 중간에 일어난 조작 기록으로 이어지는 링크만 가린 뒤, 이미 물건을 치운 자리로 돌아간 횟수와 지나가다 본 물건을 다시 찾으러 간 횟수를 따로 세어 보자. [§3.4](https://arxiv.org/pdf/2612.31068v1#page=5)
