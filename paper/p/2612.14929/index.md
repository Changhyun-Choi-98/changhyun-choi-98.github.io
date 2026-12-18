---
layout: paper-brief
nav_exclude: true
section: paper
title: "SpecRUA: Speculative Robot-Use Agents"
description: "SpecRUA anticipates visual queries while a robot moves and answers them afterward. Estimated episode time fell 19% on LIBERO-Pro and 17.8% on RoboTwin."
paper_id: "arxiv:2612.14929"
permalink: /paper/p/2612.14929/
comment_id: paper-2612.14929
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Yu-Yang Qian", "Xinghao Xie", "Yuanbo Yang", "Lanxiang Hu", "Shaoxiong Duan", "Hao Zhang", "Peng Zhao"]
affiliations: ["State Key Laboratory for Novel Software Technology, Nanjing University", "School of Artificial Intelligence, Nanjing University", "University of California San Diego"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.14929v1"
aliases: ["SpecRUA", "Speculative Robot-Use Agents", "ORA", "read-only speculation", "action speculation"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.14929v1
  - label: Authors’ technical article
    url: https://lamda-effml.github.io/blogs/specrua/
  - label: Authors’ repository
    url: https://github.com/LAMDA-effML/SpecRUA
summary: "While a robot lifts a bottle, a local model can prepare the next two visual queries. SpecRUA measures their answers after the lift and leaves the move to the main agent. This cut estimated episode time by 19.0% on LIBERO-Pro and 17.8% on RoboTwin."
summary_ko: "로봇이 병을 들어 올리는 동안 작은 모델이 다음 장면에서 찾을 두 물체를 고른다. SpecRUA는 들어 올린 뒤에 좌표를 측정하고 다음 동작은 원래 agent가 결정하게 한다. 시뮬레이션에서 추정 episode 시간은 LIBERO-Pro 19.0%, RoboTwin 17.8% 줄었다."
paper_format: system
paper_tags: [domain.robotics, domain.ml-systems, topic.robot-manipulation, topic.agentic-robotics, contribution.system, system.rua, agent.tool-use, agent.failure-recovery, agent.self-verification, execution.asynchronous-inference, goal.inference-acceleration]
featured_tags: [system.rua, execution.asynchronous-inference, goal.inference-acceleration, metric.latency, metric.simulation-success-rate]
conditions:
  - label: "SpecRUA on LIBERO-Pro · single-arm Franka Panda · 80 tasks × 3 paired seeds"
    source: "§§3.1–4.2, Table 1, Fig. 3, Appendix C.1 and Table 10, PDF pp. 4–6, 9, 18, 22"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, task.grasping, task.pick-and-place, modality.language, action.cartesian-pose, action.gripper-command, frame.world-frame, execution.closed-loop, execution.asynchronous-inference, trainstage.training-free, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "SpecRUA on RoboTwin 2.0 · dual-arm ALOHA · 50 tasks × 3 paired seeds"
    source: "§§4.1–4.3, Tables 1–2, Appendix C.1 and Tables 8–9, PDF pp. 6–8, 18–21"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, task.grasping, task.pick-and-place, scenario.tabletop, modality.language, action.discrete-skill, action.cartesian-pose, execution.closed-loop, execution.asynchronous-inference, trainstage.training-free, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "ORA reference · LIBERO-Pro · same remote target, tools, budgets and 240 cases"
    source: "§4.1, Tables 1–2 and 4–5, PDF pp. 6–7, 15–16"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, family.llm, system.rua, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "ORA reference · RoboTwin 2.0 · same remote target, tools, budgets and 150 cases"
    source: "§4.1, Tables 1–2 and 4–5, PDF pp. 6–7, 15–16"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, family.llm, system.rua, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Local Qwen3.6-35B-A3B drafter · FP8 on one A800 · asynchronous work and target waiting"
    source: "§§3.3, 4.1 and Appendix B.2, Table 7, PDF pp. 5–6, 17–18"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.llm, lineage.pretrained, trainstage.training-free, acceleration.caching, execution.asynchronous-inference, metric.latency, metric.memory-footprint]
  - label: "Remove each mechanism separately · LIBERO-Pro 160 cases and RoboTwin 2.0 100 cases on disjoint seeds"
    source: "§4.4, Table 3, Appendix B.2, PDF pp. 8–9, 16"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, bench.robotwin-2-0, probe.controlled-ablation, statistics.paired-trials, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.14929/images/specrua-speculation-stages.webp
    alt:
      en: "An observation, the target model, the robot action and its successor observation above four background operations."
      ko: "현재 관측, target model, 로봇 동작, 다음 관측의 순서와 각 시점에 병렬로 수행하는 네 가지 작업."
    caption:
      en: "Blue marks the target and orange the drafter. At lower right the drafter picks the placement queries during motion. The two grounding calls and the coordinate check sit after the next observation arrives."
      ko: "파란색은 target, 주황색은 drafter다. 오른쪽 아래에서 로봇이 움직이는 동안에는 다음에 찾을 대상을 정한다. 두 grounding 호출과 좌표 검증은 새 관측이 들어온 뒤에 배치되어 있다."
    locator: "Fig. 1 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.14929v1#page=4"
  - image: /paper/p/2612.14929/images/specrua-bowl-placement.webp
    alt:
      en: "Two sequences of six camera frames show ORA and SpecRUA carrying a black bowl from a cabinet onto a plate, with elapsed seconds under each frame."
      ko: "ORA와 SpecRUA가 캐비닛 위의 검은 그릇을 접시에 놓는 과정을 여섯 장면씩 나타내고 각 장면 아래에 경과 시간을 적었다."
    caption:
      en: "Both runs pass the official check. The labels under each frame are wall-clock times since reset. The paper separately times the interval from lift completion to the next command, 52.0 s above and 13.4 s below."
      ko: "두 실행 모두 공식 성공 판정을 받았다. 각 장면 아래 숫자는 reset 이후의 wall-clock이다. 저자가 별도로 잰 lift 종료부터 다음 명령 발행까지의 시간은 위쪽 52.0초, 아래쪽 13.4초다."
    locator: "Fig. 3 · PDF p. 9"
    source: "https://arxiv.org/pdf/2612.14929v1#page=9"
---

## At a Glance

- **Problem.** A robot-use agent can spend several model turns locating an object and computing a motion while the arm stands still. After the arm moves, some earlier measurements expire.
- **Contribution.** SpecRUA adds a local model to the ORA robot agent. It prepares work during both remote inference and arm movement while keeping each motion decision with the original agent.
- **Novelty.** A query can be chosen before the scene changes and answered afterward. A geometric check tests whether a held object moved with the gripper and whether the destination stayed in place.
- **Evidence.** Mean estimated time per episode fell from 795.0 to 644.2 seconds on 240 LIBERO-Pro cases and from 1,145.7 to 941.6 seconds on 150 RoboTwin cases. Both comparisons pair the same tasks and seeds.
- **Limitation.** Both benchmarks use simulators. Carrying an object through a wrist rotation can invalidate the proposed placement position even when the local check passes.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What can the agent know while lifting a sauce bottle?

In an ordinary ORA episode, the language model receives the task, camera observations and robot state. It can ask a tool to locate an object, request feasible grasps, then send a motion to the controller. Every tool reply becomes input to the next model call. A motion ends one stage and produces a new observation for the next. Waiting for the lift to finish makes sense if the question is where the bottle ended up. The question of which two objects to look for can often be answered much earlier. SpecRUA assigns that decision to a local model, the *drafter*. The remote *target* remains responsible for the arm. The paper describes inference-time hooks to the ORA loop without a new training objective or a learned motion policy. [Stage definition and architecture, §§2.2–3.3](https://arxiv.org/pdf/2612.14929v1#page=3)

Consider task 5, seed 47, of the LIBERO-Pro Object Task suite. A Franka Panda must put barbecue sauce in a basket. At observation 3 its gripper has been commanded closed and its measured aperture has stalled at about 37.5 mm. The target treats that as evidence that the jaws may have caught the bottle and commits a lift to test retention. During the lift the drafter sees the old observation, the committed action, the target’s plan and earlier object descriptions. It identifies the sauce bottle as the moving object, the basket as the destination and the fixed agent-view camera as the view to query. Both are visible in the old scene. The drafter can now prepare two requests, but it still has no measurement of the bottle’s position after the lift. [Appendix D, Table 10](https://arxiv.org/pdf/2612.14929v1#page=22)

Observation 4 supplies that measurement. The native grounding tool locates both objects on the new RGB-D image. A local check asks if the camera stayed fixed, if the newly measured points on the bottle agree with its movement under the end-effector poses, and if the basket stayed still. The implementation accepts the early visual review when at least 52% of visible moving-object points agree within 1.8 cm and at least 78% of destination points agree within 1.2 cm. In the bottle episode the respective agreements were 96.9% and 100.0%, so the system could skip another drafter call. An ambiguous view or a failed consistency check instead sends the fresh measurements for review. Failure to confirm, an expired observation or a missed deadline causes the result to be discarded. [Appendix C.1, verification](https://arxiv.org/pdf/2612.14929v1#page=18) · [Table 10, measured agreement](https://arxiv.org/pdf/2612.14929v1#page=22)

The two object centers provide a horizontal displacement of approximately +0.2114 m in world X and +0.3542 m in world Y. Adding it to the current tool center point, or TCP, gives an aligned position at a height of 0.2793 m. The vertical gap between the visible bottom of the bottle and top of the basket is 0.0406 m, giving a separate candidate contact height of 0.2387 m. The target sees the bottle between the jaws in the wrist view after a 177 mm lift, with the aperture still about 37.4 mm. On its first call after the lift, the target takes the horizontal alignment waypoint and keeps the current height. The log ends at this command. The lower waypoint is an estimate from visible surfaces, and the target still has to judge attachment and clearance before lowering. [Placement geometry, Appendix C.1](https://arxiv.org/pdf/2612.14929v1#page=18) · [Table 10, target decision](https://arxiv.org/pdf/2612.14929v1#page=22)

A separate bowl episode shows the remaining stages. After lifting a black bowl from the top of a cabinet, ORA locates it again and computes its displacement from a plate. It takes three target calls and 52.0 seconds after the lift to issue the next motion. SpecRUA prepares the bowl and plate queries during the lift, measures both in the next frame, and issues the aligning motion on its first call, 13.4 seconds after the lift. Both runs lower the bowl onto the plate and pass the benchmark’s success check. The interval from grasp to placement is 192.4 seconds for ORA and 70.0 for SpecRUA. Those intervals cover only part of each episode. [Decision trace, §4.3](https://arxiv.org/pdf/2612.14929v1#page=8) · [Successful placements, Fig. 3](https://arxiv.org/pdf/2612.14929v1#page=9)

{% assign bowl_figure = page.figures[1] %}
{% include paper-figure.html figure=bowl_figure lang="en" %}

### Which other work can run ahead of a motion decision?

On a stationary scene, two workers can look for the named object and a distinct destination at episode start. After a failed motion receipt, one worker can look again for a displaced object. Each operates on a frozen snapshot, can abstain, and returns compact measurements tagged with the observation. The target proceeds at its own pace. If a result arrives too late it may be delivered at the next request on the same observation, and pending work is canceled when the target issues an action. A deterministic grasp planner can also start as soon as a unique set of arguments is available. In a RoboTwin stapler task, the target was marking points while the workers localized the stapler and the yellow mat from the head camera. Its next request used the returned stapler reference to plan a left-arm grasp. Native planning took 4.32 seconds, of which only 0.004 seconds remained for the target to wait. [Read-only speculation, §3.1](https://arxiv.org/pdf/2612.14929v1#page=4) · [Stapler case, Table 8](https://arxiv.org/pdf/2612.14929v1#page=20)

A grasp plan can lead to one further proposal. With the gripper open, the image-free drafter can select a candidate that has passed workspace and inverse-kinematics checks. The runtime copies the native candidate’s pre-grasp pose on LIBERO-Pro or its grasp-skill candidate ID on RoboTwin. The target can adopt, edit or ignore it after inspecting the observation. Only its own action call changes the scene. This distinction also matters for repeat placements under the same grasp. A previously delivered waypoint may be reused while the observed points remain consistent, but its derivation assumes that the carried object keeps its orientation. [Pre-grasp draft, §§3.2–3.3](https://arxiv.org/pdf/2612.14929v1#page=5) · [Implementation, Appendix C.1](https://arxiv.org/pdf/2612.14929v1#page=18)

## Operating Conditions

### Could faster failures or fewer recovery attempts explain the savings?

Each method ran the same 80 LIBERO-Pro tasks and 50 RoboTwin tasks on three seeds per task. LIBERO-Pro perturbs object positions or instructions in MuJoCo simulations with a single Panda arm. RoboTwin 2.0 uses a dual-arm ALOHA in randomized tabletop scenes. The sequential reference uses the ORA preview harness. All four variants share the base prompts, tool set, context handling, official success checker and limits of 80 robot decisions, 400 model calls and 3,600 seconds per episode. DeepSeek-V4.1-Flash serves as the remote target, with low reasoning effort for LIBERO-Pro and high for RoboTwin. The local Qwen3.6-35B-A3B drafter runs in FP8 on one NVIDIA A800 with thinking disabled. The table gives seconds per episode and the fraction of all trials that succeeded. [Experimental setup and Table 1](https://arxiv.org/pdf/2612.14929v1#page=6)

| Simulation and outcome | ORA | Read-only only | Action only | Full SpecRUA |
| --- | ---: | ---: | ---: | ---: |
| LIBERO-Pro, 240 trials · estimated time | 795.0 s | 735.4 s | 726.5 s | 644.2 s |
| LIBERO-Pro · success rate | 82.1% | 87.1% | 85.4% | 87.9% |
| RoboTwin, 150 trials · estimated time | 1,145.7 s | 1,000.0 s | 1,008.6 s | 941.6 s |
| RoboTwin · success rate | 73.3% | 78.0% | 78.7% | 80.7% |

Recovery can dominate the clock in an episode that eventually fails. A method that succeeds on more cases could therefore reduce average time without speeding up any trajectory that both methods can finish. On the 188 LIBERO-Pro cases both methods solved, mean estimated time fell from 542.7 to 449.8 seconds. The corresponding 105 RoboTwin pairs took 858.6 and 727.7 seconds. That is a 17.1% and a 15.2% saving after conditioning on a common outcome. SpecRUA won the time comparison on 116 of those 188 pairs and 61 of the 105. The solved trajectories also used fewer actions, from 15.93 to 14.09 per episode on LIBERO-Pro and from 12.23 to 9.13 on RoboTwin. Earlier measurements can change the target’s decisions as well as their timing. Across *all* pairs it was faster on 151 of 240 and 92 of 150. Table 1’s displayed RoboTwin success rates correspond to 110 and 121 successes, calculated from its denominator and rounding. The eleven additional successes give the 7.3 percentage points quoted in the paper. With three seeds per task and no confidence interval in Table 1, the suite average is more informative than any individual task rate. [Table 1, all cases](https://arxiv.org/pdf/2612.14929v1#page=6) · [Table 5b, joint successes](https://arxiv.org/pdf/2612.14929v1#page=16)

The mean time is an estimate reconstructed from the trace. The authors replace remote API time with uncached input tokens divided by 8,440.21 tokens/s plus output tokens divided by 180 tokens/s. They replace the wall time spent simulating a motion with its physics-engine duration and recalculate any wait for placement preparation on that clock. A three-second motion gives the drafter two more seconds of grace. A draft arriving after six seconds is discarded even if that motion took eight wall-clock seconds to simulate. Measured local work and its overlap otherwise stay in the trace. Raw reset-to-termination measurements show ORA versus SpecRUA at 776.9 versus 628.4 seconds on LIBERO-Pro and 1,190.3 versus 959.9 seconds on RoboTwin. These are wall-clock times for running the simulations. [Clock definition, worked timing example and Table 4](https://arxiv.org/pdf/2612.14929v1#page=15)

Target calls per episode fell from 38.0 to 31.7 on LIBERO-Pro and from 35.2 to 27.4 on RoboTwin. Each avoided turn also avoids resending the accumulated interaction history. Target output fell from 79.6k to 63.4k tokens per episode on LIBERO-Pro and from 105.3k to 84.9k on RoboTwin. The reduction in estimated target inference accounts for 100.9 of the 150.8 seconds saved on LIBERO-Pro and 131.1 of 204.1 seconds on RoboTwin. Local work has a different cost. The drafter uses 34.7 GiB of GPU memory and makes an average of 17.2 and 5.0 calls per episode, counting returned responses even when a draft is discarded. Cumulative drafter request time is 84.5 and 13.1 seconds, yet the target waits just 4.15 and under 0.1 seconds on the critical path. For LIBERO-Pro, 3.04 of the 4.15 seconds come from fresh placement reviews when the early review cannot be accepted. [Target calls, Table 2](https://arxiv.org/pdf/2612.14929v1#page=7) · [Time decomposition and overhead, Tables 6–7](https://arxiv.org/pdf/2612.14929v1#page=17)

The removal tests use two additional, disjoint seeds per task, giving 160 and 100 cases. On those splits, disabling speculative grounding increased mean time from 655.9 to 728.3 seconds on LIBERO-Pro and from 955.6 to 1,001.0 seconds on RoboTwin. Removing the pre-grasp proposal on RoboTwin left success at 84.0% in both runs while time rose from 955.6 to 992.1 seconds. That comparison isolates a setting where the overall success count stays fixed and the cost of an additional decision remains visible. These are separate episodes from the three-seed main evaluation. [Table 3, component removals](https://arxiv.org/pdf/2612.14929v1#page=8)

## Further Analysis

The useful interface for another robot-use agent is a query with an explicit observation lifetime. The lift example shows how to prepare its arguments early and still leave the agent a fresh measurement before it commits a motion. [Fig. 1](https://arxiv.org/pdf/2612.14929v1#page=4)

**Limitation (authors).** The reuse check does not explicitly test rotation. A wrist turn can leave enough points consistent to pass while changing the horizontal offset required at the destination. [Appendix C.1](https://arxiv.org/pdf/2612.14929v1#page=18)

**Proposed check.** Across matched physical bottle carries at several wrist rotations, compare reusing the waypoint with measuring the object and basket again, recording placement error as well as time to the next command.

### Related Papers

- [How ARP separates visual control from task planning](/paper/p/2611.05155/)
- [How FlashRUA queues motions and monitors them locally](/paper/p/2612.13580/)
- [How Explicit Intelligence combines a complete plan with wrist feedback](/paper/p/2612.26639/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Robot-use agent는 물체를 찾고 다음 동작을 계산하는 데 여러 번 모델을 호출한다. 그동안 팔은 기다리고, 팔이 움직이면 앞서 잰 좌표 중 일부가 효력을 잃는다.
- **기여.** SpecRUA는 ORA에 로컬 모델을 붙여 원격 모델이 판단하거나 팔이 움직이는 시간을 활용한다. 실제 동작을 선택하는 역할은 기존 agent가 맡는다.
- **Novelty.** 동작이 끝나기 전에 다음 장면에서 무엇을 찾을지 정하고, 좌표는 동작 후에 측정한다. 물체가 그리퍼를 따라 움직였는지, 목적지가 그대로인지 검사해 미리 수행한 검토를 다시 쓸 수 있는지 판정한다.
- **검증.** 같은 task와 seed를 짝지었을 때 평균 추정 episode 시간은 LIBERO-Pro 240건에서 795.0→644.2초, RoboTwin 150건에서 1,145.7→941.6초였다.
- **한계.** 두 benchmark 모두 시뮬레이션이다. 운반 중 손목이 회전하면 영상 일치 검사를 통과해도 물체를 내려놓을 위치에는 오차가 생길 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 소스병을 들어 올리는 동안 어디까지 결정할 수 있을까?

기존 ORA는 언어 지시, 현재 카메라 영상, 로봇 상태를 받아 한 번에 다음 도구 호출을 결정한다. 예를 들어 물체의 위치를 묻고, 반환값을 읽어 가능한 grasp를 요청하고, 다시 그 결과를 읽어 팔을 움직인다. 각 응답은 다음 모델 호출의 입력에 누적된다. 팔을 움직이면 한 단계가 끝나고 새 카메라 관측에서 다음 단계가 시작된다. 병이 어느 높이까지 따라 올라왔는지는 lift가 끝나야 보인다. 반면 lift 다음에 찾아야 할 것이 ‘병과 바구니’라는 점은 명령을 내릴 때의 지시와 계획만으로도 정할 수 있다. SpecRUA는 이 판단을 로컬 언어 모델인 *drafter*에 맡긴다. 실제 도구로 팔을 움직일 권한은 원격 *target* 모델에 있다. 저자가 추가한 부분은 기존 ORA의 inference 중 정해진 시점에 호출되는 프로그램이며, 별도의 motion policy를 학습시키는 loss는 제시하지 않는다. [단계의 정의와 시스템 구성, §§2.2–3.3](https://arxiv.org/pdf/2612.14929v1#page=3)

LIBERO-Pro Object Task의 task 5, seed 47에서는 Franka Panda가 바비큐 소스병을 바구니에 넣어야 한다. 관측 3에서 그리퍼를 닫았더니 두 턱 사이 간격이 약 37.5 mm에서 멈췄다. Target은 병을 잡았을 가능성이 있다고 보고 들어 올려 확인하기로 한다. 팔이 움직이기 시작하면 drafter는 방금 승인한 lift, 그 결정을 내린 계획, 이전에 사용한 물체 명칭과 **동작 전** 영상을 받는다. 여기서 함께 움직일 대상은 소스병, 목적지는 바구니, 두 대상을 다시 볼 카메라는 고정된 agent-view라는 세 가지를 선택한다. 현재 영상에서는 둘 다 분명히 보인다. 이 시점에 준비할 수 있는 것은 두 물체를 찾아 달라는 요청이다. 팔에서 병이 빠졌는지 또는 얼마만큼 수평으로 옮겨야 하는지는 다음 프레임에서 확인할 사항이다. [소스병 실행 기록, 부록 D Table 10](https://arxiv.org/pdf/2612.14929v1#page=22)

관측 4가 들어오면 기존 grounding 도구가 새 RGB-D 영상에서 병과 바구니를 각각 찾는다. 이어 로컬 기하 검사가 카메라 자세와 두 물체의 움직임을 대조한다. 같은 카메라라면 그리퍼에 붙어 있는 병의 표면점은 end-effector의 자세 변화에 맞춰 옮겼을 때 앞선 영상과 들어맞아야 하고, 바구니의 표면점은 원래 위치와 들어맞아야 한다. 구현상 병에서 보인 점 중 적어도 52%가 1.8 cm 이내, 목적지 점 중 적어도 78%가 1.2 cm 이내에서 일치해야 한다. 이 사례에서는 각각 96.9%와 100.0%가 일치해 drafter를 다시 호출할 필요가 없었다. 앞선 영상에서 둘 중 하나가 불분명했거나 검사에 실패하면 새 측정값으로 한 번 더 검토한다. 그때도 받아들일 수 없거나, 이미 관측이 바뀌었거나, 준비 기한을 넘기면 해당 결과를 버린다. [검사 조건, 부록 C.1](https://arxiv.org/pdf/2612.14929v1#page=18) · [관측 3→4의 실측 일치율, Table 10](https://arxiv.org/pdf/2612.14929v1#page=22)

그다음 필요한 것은 그리퍼의 어느 지점을 어디로 보낼지 결정하는 일이다. 두 물체의 중심을 world frame에서 비교하면 병을 바구니 위에 맞추는 수평 변위가 X 방향 약 +0.2114 m, Y 방향 약 +0.3542 m다. 이 변위를 현재 공구 중심점인 TCP에 더하면 현재 높이 0.2793 m를 유지하는 정렬 위치를 얻는다. 영상에 보이는 병의 아래끝과 바구니 위끝 사이 높이 차이는 0.0406 m여서, 같은 수평 위치에서 겉보기 접촉에 해당하는 TCP 높이는 0.2387 m로 따로 계산된다. Target은 177 mm 들어 올린 뒤에도 턱 간격이 약 37.4 mm이고 손목 영상에서 병이 턱 사이에 있다는 점을 확인한다. Target은 lift 직후 첫 호출에서 수평 정렬 위치를 채택하고 현재 높이를 유지한다. Table 10의 기록은 이 명령에서 끝난다. 더 낮은 후보는 영상에서 보이는 경계로 얻은 값이므로, 병을 내릴 때는 파지 유지와 장애물 여유를 다시 판단해야 한다. [배치 위치의 계산식, 부록 C.1](https://arxiv.org/pdf/2612.14929v1#page=18) · [Target이 실제로 내린 명령, Table 10](https://arxiv.org/pdf/2612.14929v1#page=22)

별도의 검은 그릇 사례에서는 마지막에 접시에 놓고 채점받는 시점까지 볼 수 있다. 캐비닛 위의 그릇을 들어 올린 뒤 ORA는 그릇의 위치를 다시 찾고 접시와의 변위를 계산했다. 다음 동작을 발행하기까지 target을 세 번 호출해 52.0초가 흘렀다. SpecRUA는 그릇과 접시를 찾는 요청을 lift 도중에 준비했다. 새 영상에서 두 위치를 측정한 결과를 받은 target은 첫 호출에서 정렬 좌표를 채택해 lift 종료 13.4초 만에 다음 동작을 내렸다. 두 실행 모두 그릇을 내려놓은 뒤 공식 성공 판정을 받았다. 그릇을 쥔 시점부터 접시에 놓기까지 ORA는 192.4초, SpecRUA는 70.0초였다. 이 구간 앞에는 캐비닛 위의 그릇을 찾고 접근하는 시간도 있으므로 episode 전체 시간과 구분해서 읽을 수 있다. [의사결정 시간, §4.3](https://arxiv.org/pdf/2612.14929v1#page=8) · [끝까지 성공한 두 실행, Fig. 3](https://arxiv.org/pdf/2612.14929v1#page=9)

{% assign bowl_figure = page.figures[1] %}
{% include paper-figure.html figure=bowl_figure lang="ko" %}

### 동작을 결정하기 전에 어떤 도구를 먼저 돌릴 수 있을까?

장면이 아직 바뀌지 않았다면 읽기 전용 도구는 target의 판단과 동시에 실행할 수 있다. Episode 시작 시 한 작업은 조작할 물체를, 다른 작업은 별도 목적지나 기준물이 있을 때 그것을 찾는다. 직전 동작이 막혔다는 실행 결과가 오면 한 작업만 띄워 물체가 어디로 밀렸는지 살핀다. 각각은 고정한 원본 프레임에서 실행되고, 대상을 가려내기 어렵다면 요청을 생략한다. 완료된 결과에는 해당 관측에서만 유효하다는 표시를 붙여 짧게 전달한다. 첫 target 호출에 늦었어도 같은 관측의 다음 호출에 건넬 수 있고, 새 동작이 발행되면 대기 중인 작업을 취소한다. Grasp planner는 요청 인수가 정해진 순간 규칙으로 미리 돌릴 수 있다. RoboTwin의 스테이플러 사례에서 target은 영상 위에 점을 표시하는 동안 두 작업이 head camera에서 스테이플러와 노란 매트를 찾았다. Target은 반환된 물체 참조값을 그대로 써서 왼팔 grasp를 요청했다. 실제 planner 계산은 4.32초였지만 이미 대부분 끝난 덕분에 target이 추가로 기다린 시간은 0.004초였다. [읽기 전용 실행, §3.1](https://arxiv.org/pdf/2612.14929v1#page=4) · [스테이플러 사례, Table 8](https://arxiv.org/pdf/2612.14929v1#page=20)

그리퍼가 열려 있고 target이 방금 grasp 계획을 요청했다면, drafter는 영상 없이도 workspace와 inverse kinematics 검사를 통과한 후보 중 하나를 고르거나 판단을 보류할 수 있다. LIBERO-Pro에서는 선택한 후보의 pre-grasp pose를 복사하고, RoboTwin에서는 기존 grasp 실행 도구가 받는 후보 ID를 복사한다. 이 제안은 명령으로 실행되기 전까지 아무것도 움직이지 않는다. 현재 관측을 읽은 target이 고치거나 무시할 수 있고, 자신의 도구 호출로 승인한 시점에 팔이 출발한다. 한 번 쥔 물체를 계속 옮길 때도 같은 원칙이 적용된다. 저장해 둔 표면점이 현재 RGB-D 측정과 부합하면 앞서 전달한 배치 위치를 다시 쓸 수 있다. 그 위치를 산출할 때에는 운반 중 자세가 일정하다는 전제가 들어간다. [Pre-grasp 제안, §§3.2–3.3](https://arxiv.org/pdf/2612.14929v1#page=5) · [로봇별 실행 도구와 위치 재사용, 부록 C.1](https://arxiv.org/pdf/2612.14929v1#page=18)

## 실행 조건과 결과

### 성공 여부를 맞춰도 의사결정 시간이 줄어들까?

모든 방법을 LIBERO-Pro 80개 task와 RoboTwin 50개 task에서 task당 동일한 seed 세 개로 비교했다. LIBERO-Pro에서는 MuJoCo 안의 단일 Franka Panda 팔을 쓰고 물체 위치나 지시를 바꾼다. RoboTwin 2.0에서는 양팔 ALOHA가 무작위화된 탁상 장면을 조작한다. 기준선은 순차 실행하는 ORA preview다. 네 설정에 같은 기본 prompt, 도구, context 관리, 공식 성공 판정을 썼고, episode당 로봇 결정 80번·모델 호출 400번·실행 시간 3,600초라는 예산도 맞췄다. 원격 target인 DeepSeek-V4.1-Flash의 reasoning effort는 기존 ORA 설정에 따라 LIBERO-Pro에서 low, RoboTwin에서 high다. 로컬 drafter는 thinking을 끈 Qwen3.6-35B-A3B를 FP8로 A800 한 장에서 실행했다. 표의 시간은 episode당 초, 성공률의 분모는 각 benchmark의 전체 시도 수다. [실험 조건과 Table 1](https://arxiv.org/pdf/2612.14929v1#page=6)

| 시뮬레이션과 지표 | ORA | Read-only만 | Action만 | SpecRUA 전체 |
| --- | ---: | ---: | ---: | ---: |
| LIBERO-Pro 240건 · 추정 시간 | 795.0초 | 735.4초 | 726.5초 | 644.2초 |
| LIBERO-Pro · 성공률 | 82.1% | 87.1% | 85.4% | 87.9% |
| RoboTwin 150건 · 추정 시간 | 1,145.7초 | 1,000.0초 | 1,008.6초 | 941.6초 |
| RoboTwin · 성공률 | 73.3% | 78.0% | 78.7% | 80.7% |

실패한 episode는 복구를 거듭하다 오래 걸릴 수 있다. 그러면 새 방법이 성공시키는 task 수만 늘어도 전체 평균은 내려간다. 이 가능성을 점검하려면 같은 task와 seed에서 양쪽 모두 성공한 경우의 시간을 비교할 수 있다. 두 방법이 모두 성공한 LIBERO-Pro 188건에서도 평균 추정 시간은 542.7초에서 449.8초로 줄었다. RoboTwin의 공동 성공 105건에서는 858.6초에서 727.7초였다. 성공 여부를 맞춘 뒤에도 각각 17.1%, 15.2%의 시간 감소가 남으며, SpecRUA가 더 빨랐던 건수는 이 중 116건과 61건이다. 공동 성공 episode당 동작 수도 LIBERO-Pro는 15.93→14.09회, RoboTwin은 12.23→9.13회로 줄었다. 측정값을 먼저 받으면 target이 결정하는 시점뿐 아니라 선택하는 경로도 달라질 수 있다. 실패까지 포함한 전체에서는 240건 중 151건, 150건 중 92건에서 빨랐다. RoboTwin 표의 한 자리 반올림 성공률 73.3%와 80.7%에 분모 150을 적용하면 각각 110회와 121회다. 11회를 150으로 나눈 7.3%p가 본문이 보고한 성공률 차이다. Task마다 seed가 세 개뿐이고 Table 1에는 신뢰구간이 없으므로 개별 과제 성공률을 정밀하게 추정하기는 어렵다. [전체 비교, Table 1](https://arxiv.org/pdf/2612.14929v1#page=6) · [성공 여부를 맞춘 비교, Table 5b](https://arxiv.org/pdf/2612.14929v1#page=16)

평균 추정 시간은 실행 기록의 일부를 공통 시계로 다시 계산한 값이다. 먼저 원격 API의 실제 응답 시간을 빼고, cache에 없던 입력 token 수를 8,440.21 tokens/s로 나눈 값과 출력 token 수를 180 tokens/s로 나눈 값을 더한다. 시뮬레이터가 동작 하나를 처리하는 데 든 컴퓨터 시간은 physics engine 안에서 그 동작이 걸린 시간으로 바꾸고, 배치 요청의 준비를 기다리는 시간도 같은 기준으로 정한다. 부록의 예에서 물리 시간 3초짜리 동작에는 2초까지 더 기다릴 수 있다. 로컬 모델이 6초 만에 끝냈다면 시뮬레이터의 프레임이 실제 컴퓨터에서 8초 후에 반환됐어도 그 요청은 버린다. 나머지 도구, 관측, 로컬 계산과 실제 겹쳐 실행된 시간은 유지한다. 시간을 보정하기 전 reset부터 종료까지의 wall-clock에서도 LIBERO-Pro는 776.9→628.4초, RoboTwin은 1,190.3→959.9초였다. 이 수치는 시뮬레이션을 구동한 컴퓨터에서 잰 시간이다. [추정식, 시간 예시와 원측정값, Table 4](https://arxiv.org/pdf/2612.14929v1#page=15)

무엇을 아꼈는지는 모델별로 보면 분명해진다. Episode당 순차 target 호출은 LIBERO-Pro에서 38.0→31.7회, RoboTwin에서 35.2→27.4회였다. 한 번 덜 호출할 때마다 지금까지 누적된 대화 이력을 다시 처리하는 일도 줄어든다. Episode당 target 출력도 LIBERO-Pro는 79.6k→63.4k tokens, RoboTwin은 105.3k→84.9k tokens로 내려갔다. 전체 절감 시간 중 target inference로 설명되는 몫은 LIBERO-Pro 150.8초 중 100.9초, RoboTwin 204.1초 중 131.1초다. 한편 drafter를 올리는 데는 GPU 메모리 34.7 GiB가 들었다. 받고 나서 버린 응답까지 세면 로컬 호출은 각각 평균 17.2회와 5.0회이며 요청 시간을 단순 합산하면 84.5초와 13.1초다. 그중 target이 다음 단계로 갈 수 없어 실제로 기다린 시간은 평균 4.15초와 0.1초 미만이었다. LIBERO-Pro의 4.15초 중 3.04초는 앞선 배치 검토를 그대로 수용하기 어려워 새 측정값을 다시 검토하는 데 썼다. [Target 호출 분해, Table 2](https://arxiv.org/pdf/2612.14929v1#page=7) · [시간 기여와 로컬 비용, Tables 6–7](https://arxiv.org/pdf/2612.14929v1#page=17)

구성 요소를 하나씩 끄는 실험에는 본실험과 겹치지 않는 seed를 task당 두 개씩 썼다. 이 별도 160건과 100건에서 초기·실패 직후의 물체 찾기를 미리 수행하는 기능을 끄면 LIBERO-Pro 평균은 655.9→728.3초, RoboTwin 평균은 955.6→1,001.0초가 된다. RoboTwin에서 pre-grasp 후보 제안만 끄면 두 설정의 성공률은 모두 84.0%인데 955.6초이던 시간이 992.1초로 늘었다. 이 경우 전체 성공 횟수가 같은 상태에서도 다음 grasp 결정을 준비해 둔 효과를 볼 수 있다. 별도 seed를 쓰므로 이 표에서 구성 요소를 뺀 행은 같은 표의 전체 방법을 기준으로 해석해야 한다. [구성 요소별 ablation, Table 3](https://arxiv.org/pdf/2612.14929v1#page=8)

## 추가 분석

다른 robot-use agent에 가져갈 수 있는 설계는 각 도구 결과가 어느 관측까지 유효한지 명시하는 것이다. 소스병 사례처럼 요청 인수를 먼저 준비하면 다음 동작을 승인하는 agent에게 새 장면의 실측값을 제때 건넬 수 있다. [Fig. 1](https://arxiv.org/pdf/2612.14929v1#page=4)

**한계(저자).** 위치 재사용 검사에는 명시적인 회전 검사가 없다. 운반 중 손목이 돌아가면 표면점이 충분히 일치해도 목적지에 맞추는 데 필요한 수평 변위가 달라질 수 있다. [부록 C.1](https://arxiv.org/pdf/2612.14929v1#page=18)

**확인 제안.** 실물에서 같은 병을 여러 손목 회전각으로 옮기면서 이전 위치를 재사용한 경우와 병·바구니를 다시 측정한 경우의 배치 오차, 다음 명령까지 걸린 시간을 함께 비교할 수 있다.

### 관련 논문

- [ARP가 시각 제어와 과제 계획의 주기를 분리하는 방식](/paper/p/2611.05155/)
- [FlashRUA가 동작을 미리 쌓고 로봇에서 실행을 감시하는 방식](/paper/p/2612.13580/)
- [Explicit Intelligence가 전체 계획과 손목 피드백을 결합하는 방법](/paper/p/2612.26639/)
