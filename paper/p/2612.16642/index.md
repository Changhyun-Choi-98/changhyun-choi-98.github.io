---
layout: paper-brief
nav_exclude: true
section: paper
title: "LoopROS: A Deployable Embodied Recursive Self-Improvement Framework Based on Logical and Physical Constraints"
description: "LoopROS turns robot failures into revised rules and reusable motion tools while keeping model weights fixed. It averaged 80.33% success across five RoboDojo categories."
paper_id: "arxiv:2612.16642"
permalink: /paper/p/2612.16642/
comment_id: paper-2612.16642
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Meilin Suo", "Jun Xie", "Junliang Zhang", "Huanxu Lin", "Yangguang Sun", "Zechen Bai", "XiaoGuang Ma"]
affiliations: ["Tianjin University", "LoopMaster", "Northeastern University", "National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16642v1
aliases: ["LoopROS", "ICL-LC", "STT-PC", "Segmentwise Trajectory Tuning", "HEI-Rebot-Lift"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16642v1
  - label: Project and demonstrations
    url: https://loopmaster.ai/loopros/?lang=en
  - label: Public simulation client
    url: https://github.com/Boxjod/LoopROS_Client/tree/bbcde9760102281bd0c01c65a05b04dcf61a0848
summary: "After a roof block slips during transport, LoopROS slows the next carry and checks the grasp before placement. Its fixed model edits reusable rules and motion tools, reaching 80.33% success across five equally weighted RoboDojo categories."
summary_ko: "지붕 블록이 미끄러지자 LoopROS는 다음 타워 조립에서 이동 속도를 낮추고 놓기 직전에 파지를 다시 확인했다. 고정된 모델이 다음 실행에 쓸 규칙과 motion tool을 수정하는 방식으로 RoboDojo 다섯 범주 동일 가중 평균 success rate 80.33%를 기록했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, contribution.system, system.rua, agent.episodic-memory, agent.skill-library, agent.tool-use, agent.self-verification, agent.failure-recovery, agent.replanning, agent.code-generation, trainstage.training-free]
featured_tags: [topic.agentic-robotics, agent.failure-recovery, agent.skill-library, bench.robodojo, armcount.bimanual]
conditions:
  - label: "LoopROS · fixed agent and demonstrations · 42 RoboDojo tasks, ten scored episodes per task"
    source: "§§3.1–3.3 and 4.1, Table 1, Appendix A and Tables S1–S3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, bench.robodojo, evalenv.simulation, datasource.robot-demonstrations, modality.language, modality.proprioception, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
  - label: "RoboDojo insert tubes · selected RGB-only simulation batch"
    source: "Appendix B, p. 13 and Table S1"
    tags: [evalenv.simulation, bench.robodojo, datasource.simulation-data, task.insertion]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "RoboDojo RGB-D simulation batches in the historical results"
    source: "Appendix B, p. 13"
    tags: [evalenv.simulation, bench.robodojo, datasource.simulation-data]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "PhysEvo · published full-suite agent comparison"
    source: "§4.1 and Table 1, including the attribution below the table"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo build tower · slower roof transport and a new grasp check before placement"
    source: "§4.2, Fig. 5(a), Table S1"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, task.assembly, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, metric.task-score]
  - label: "Paired logical and physical constraints, each on its own, or neither · ten-task subset"
    source: "§4.3, Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "HEI-Rebot-Lift · bimanual peeling, slicing and coffee preparation, ten trials per task"
    source: "§4.4, Fig. 6 and Appendix A.4"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, task.tool-use, topic.contact-rich-manipulation, modality.proprioception, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "HEI-Rebot-Lift · object switch and five adaptation rounds, twenty episodes per round"
    source: "§4.4 and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, robust.object-perturbation, metric.success-rate]
  - label: "ACT · physical object-switch experiment"
    source: "§4.4 and Fig. 7(g)"
    tags: [methodrole.baseline, modelname.act, evalenv.real-robot, armcount.bimanual, robust.object-perturbation, metric.success-rate]
  - label: "π0.5 · physical object-switch experiment"
    source: "§4.4 and Fig. 7(g)"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, robust.object-perturbation, metric.success-rate]
  - label: "Public LoopROS client · remote planning for the RoboDojo cloud preview"
    source: "LoopROS_Client README, Supported platforms and Start, commit bbcde976"
    tags: [evalenv.simulation, bench.robodojo, sim.isaac-sim, release.open-code, access.api-access, repro.environment-spec]
figures:
  - image: "/paper/p/2612.16642/images/loopros-figure-2-constraints.png"
    alt:
      en: "Demonstrations, instructions and observations feed a segment editor, execution check, recovery branch and reusable constraints."
      ko: "시연·instruction·관측에서 시작해 구간별 trajectory 수정, 실행 검사, 복구, 재사용할 규칙으로 이어지는 구조."
    caption:
      en: "Follow the blue path from a failed segment back to the current scene. The red path carries supported rules and repairs into a later episode."
      ko: "파란 화살표는 구간 실행이 어긋났을 때 현재 장면으로 돌아가는 흐름이다. 빨간 화살표를 따라가면 검증된 규칙과 보정을 다음 episode가 읽는 지점이 보인다."
    locator: "Fig. 2 · p. 3"
    source: https://arxiv.org/html/2612.16642v1#S1.F2
  - image: "/paper/p/2612.16642/images/loopros-figure-5-episode-reuse.png"
    alt:
      en: "Three rows show a slipped tower roof, a packing orientation error and a mahjong orientation error beside the revised rule and subsequent outcome."
      ko: "타워 지붕이 미끄러진 경우, 물체를 잘못된 방향으로 포장한 경우, 마작패 방향을 틀린 경우의 수정 규칙과 후속 결과."
    caption:
      en: "Read the tower row from left to right. The two instructions between the 30-point failure and the 100-point next episode change different parts of the placement."
      ko: "첫 행의 왼쪽 30점에서 오른쪽 다음 회차 100점까지 따라가면, 지붕을 옮기는 속도와 놓기 전 파지 판정을 각각 어떻게 고쳤는지 읽을 수 있다."
    locator: "Fig. 5 · p. 6"
    source: https://arxiv.org/html/2612.16642v1#S4.F5
  - image: "/paper/p/2612.16642/images/loopros-figure-7-object-change.png"
    alt:
      en: "Six objects on the real bimanual robot above success-rate curves for LoopROS, ACT and π0.5 before and after an object change."
      ko: "실물 양팔 로봇에서 다룬 물체 여섯 종류와 물체 교체 전후 LoopROS, ACT, π0.5의 success rate 곡선."
    caption:
      en: "The orange curve drops at the object change. Each point represents a round of 20 episodes, and the five adaptation rounds end at 90% for LoopROS."
      ko: "주황색 LoopROS 곡선은 물체를 바꾼 시점에 떨어진다. 각 라운드는 20개 episode이며 교체 후 다섯 번째 적응 라운드에서 90%에 이른다."
    locator: "Fig. 7 · p. 7"
    source: https://arxiv.org/html/2612.16642v1#S4.F7
---

## At a Glance

- **Problem.** A demonstration can show the right order of operations even when a shifted object makes its recorded path miss the support or lose a grasp.
- **Contribution.** LoopROS repairs the affected segment from the scene the robot actually left behind and saves corrections with the conditions under which they apply again.
- **Mechanism.** A fixed agent decides what a segment must accomplish. Numerical tools adjust its motion, and the robot adapter checks each command against the measured joints.
- **Evidence.** Across five equally weighted RoboDojo categories, LoopROS reaches 80.33% success and 83.88/100 Score. The strongest agent covering the same 42 tasks, PhysEvo, reaches 62.00% and 68.14.
- **Limit.** The simulation aggregate uses selected historical batches. The hardware results cover three named tasks and a separate object-switch experiment on the authors’ bimanual robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A tower is almost finished. The arm has grasped the roof block and starts carrying it above the supports, but the block slips on the way. A controller can finish the requested motion even after losing the object. A task planner can also name the correct next step, “place the roof,” while the gripper is empty. Figure 5 records 30 points for this episode. It pairs the failure with two changes that the next attempt can act on. The agent slows the roof’s transport and checks that the gripper still holds it before final placement. In the next episode pictured, the roof stays on the tower and the task earns 100 points. [Tower example, §4.2 and Fig. 5](https://arxiv.org/html/2612.16642v1#S4.F5)

Where do those two changes fit? At the beginning of an episode, the agent receives the instruction, a reference demonstration, the available visual, calibration and proprioceptive observations, and initial guidance such as existing skill rules. For the reported system the paper identifies GPT-6 Astra as its reasoning model. The agent retrieves earlier corrections whose conditions apply to the new scene. In-context learning-based logical constraints (ICL-LC) give an interval of demonstrated motion a purpose. The interval has an entry condition, parameters that may change, and an observable relation that should hold afterward. In a placement, for example, the destination must support the object before release, and it should continue to do so after the gripper withdraws. Changing the location of the destination changes the geometry of the motion. The requirement for support still applies. Task configurations can provide stage boundaries for the agent to select or subdivide. [§3.1 and Appendix A.2](https://arxiv.org/html/2612.16642v1#A1.SS2)

Segmentwise trajectory tuning (STT-PC) turns the decision about transport into joint commands. In Equation 2 the agent selects a strategy and its parameters using the demonstrated interval, the current observation, the segment’s intent and the available tools. Numerical routines then apply a stage-specific rigid transform to the demonstrated end-effector poses, interpolate from the measured robot state, or resample the path in time. Slowing the roof transport is a change the timing routine can express independently of where the object should land. The second correction, the grasp check, determines whether the agent has evidence to start placement. Each change therefore reaches a different execution decision even though both were motivated by the same slipping block. [§3.2, Fig. 3 and Appendix A.3](https://arxiv.org/html/2612.16642v1#A1.SS3)

Before the arm moves, the adapter checks the proposed action data, the remaining step budget and, for end-effector targets, whether inverse kinematics yields a valid solution. During motion it compares each command with the latest joint readings to enforce joint limits and a maximum per-step displacement. If a command is rejected, a local repair or a subdivision has to pass the same checks. The execution record reports how many steps actually ran, whether the command completed and any kinematic anomalies. A repair consumes part of the remaining budget. The controller stops when it cannot produce an admissible continuation. A successful command receipt establishes what the robot executed. The agent needs fresh observations to establish what happened to the object. [Appendix A.4](https://arxiv.org/html/2612.16642v1#A1.SS4)

This distinction determines the next branch. Evidence of the intended relation lets the agent advance. An ambiguous view calls for another observation. A visible deviation calls for a repair starting from the current joint configuration and object locations. The appendix gives an example in which the object remains attached after the gripper opens. The system keeps the object supported, withdraws and observes it again before accepting release. Completed actions stay in the history, and physical objects stay where the actions left them. Visual checks take place between segments. The paper does not specify a guaranteed visual feedback frequency or a classifier that identifies every kind of failed contact. [Algorithm 1 and Appendix A.5](https://arxiv.org/html/2612.16642v1#A1.SS5)

At the end of an episode, the external evaluator supplies the outcome. On a successful episode the main update path joins the segment records, the observed deviations and attempted repairs with the evidence for the result. The archive can version a rule, a parameter such as transport time, or the executable routine itself. Terminal failures remain available for analysis. The next tower trial must still establish that the stored rule applies and validate the resulting motion in the scene it sees. Figure 5 shows the tower’s failed episode, the retained rule and the next outcome. Reconstructing the exact edit would require the transport speeds and the execution record of when the rule entered the library. Foundation-model weights stay fixed throughout. The authors also describe initial task knowledge and human corrections in maintaining these resources. This matters when tracing a claimed improvement from a saved rule to the values that actually entered a later command. [§3.3 and Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

{% assign reuse = page.figures[1] %}
{% include paper-figure.html figure=reuse lang="en" %}

## Evidence

RoboDojo supplies the simulated environment, demonstrations and native evaluator. Each of 42 tasks contributes ten completed, scored episodes. Success is a terminal yes-or-no decision. Score ranges from 0 to 100 and can reward progress in a failed episode. The tower row therefore describes more than the two images in Figure 5. Nine of its ten episodes succeeded and its mean Score was 93.00. Packing provides a different example of the same distinction. A case in Figure 5 goes from 10 points to 100 after checks on orientation and the exit path. Across all ten packing trials there were three completions and the mean Score was 48.50. The example explains a repair that worked once, while the task row measures how often the system finished. [Fig. 5 and Table S1](https://arxiv.org/html/2612.16642v1#A2.T1)

The headline 80.33% assigns equal weight to five categories with different numbers of tasks. Generalization contains twelve, precision and long-horizon manipulation each contain eight, memory contains six, and open-ended instruction following contains eight. Within a category each task has equal weight. Summing the successes in Tables S1 and S2 yields 327 of 420, or 77.86% (calculated here). The reported 80.33% answers how the method performs when each capability counts equally. Its mean Score under the same weighting is 83.88. PhysEvo, the strongest full-suite agent in Table 1, has 62.00% and 68.14, differences of 18.33 percentage points and 15.74 Score points. The GPT-6 Astra plus π0.5 entry in that table comes from a separate ten-task study by Jiayi Su and colleagues. [Table 1](https://arxiv.org/html/2612.16642v1#S3.T1) · [Tables S1–S3](https://arxiv.org/html/2612.16642v1#A2)

The ten-task ablation asks a narrower question. It switches the logical and physical components on and off within the framework and reports a separate aggregate. On the ten-task subset, success falls from 83% with both components to 56% with trajectory tuning alone and 37% with logical constraints alone. The corresponding differences from the complete system are 27 and 46 percentage points. For packing, either component by itself yields zero completions, and enabling both brings success to 30%. For tower building, either one can already finish many trials. The two individual success rates are 80% with trajectory tuning and 70% with logical constraints. Their combination reaches 90%. This task dependence helps explain why a single roof repair can be legible even when the aggregate effect of each component is quite different. [Table 2](https://arxiv.org/html/2612.16642v1#S4.T2)

| Ten-task simulation condition | Success rate | Mean Score / 100 |
| --- | ---: | ---: |
| Both logical constraints and trajectory tuning | 83% | 89.50 |
| Trajectory tuning alone | 56% | 68.55 |
| Logical constraints alone | 37% | 50.30 |
| Both removed | 11% | 26.52 |

Figure 4 asks how the 42 tasks fare as attempts accumulate. At the first episode index the success rate is 61.90%, compared with 78.57% at the tenth, while mean Score goes from 65.48 to 80.71. The appendix describes these as historical batches with varying scenes, seeds, RGB or RGB-D observations and online resources. Interrupted runs can contribute replacement attempts. The first-to-tenth curve describes what happened across these recorded attempts. Table 2 tests the contribution of the two components, but it does not freeze the resource library after an episode. The incremental effect of carrying a particular edit forward would require that additional control. [§4.2 and Fig. 4](https://arxiv.org/html/2612.16642v1#S4.F4) · [Appendices A.6 and B](https://arxiv.org/html/2612.16642v1#A1.SS6)

On their own HEI-Rebot-Lift bimanual robot the authors report ten successes in ten trials each for peeling, slicing and coffee preparation, or 30 of 30 across the three tasks. They describe using joint motor torque and force-control information from physical demonstrations to interpret the task, and visual observations to guide motion. The physical evaluations document task completion without reporting per-slice error or contact-force measurements. A separate test changes the target object. Figure 7 shows six objects and uses twenty episodes per round. At the object change the LoopROS curve falls from 100% to 50%, then returns to 90% after five adaptation rounds. ACT and π0.5 remain below their own pre-change rates at that point. These are round-level results on hardware with an opportunity to adapt after substitution. [§4.4 and Figs. 6–7](https://arxiv.org/html/2612.16642v1#S4.SS4)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

The released client sends local observations to a remote Brain service that plans actions. The local adapter executes the response. The public cloud preview exposes the laptop-and-headphones storage task in RoboDojo, and the repository describes a separate experimental local adapter for key insertion. Its execution environment requires native Linux, Python 3.11, Isaac Sim 5.1 and an NVIDIA RTX GPU. The README lists physical-robot support as planned and notes that a cloud run may pause for server-side action review. This specifies exactly which part of the experimental system a reader can try through that release. [Authors’ client README, December 2026 snapshot](https://github.com/Boxjod/LoopROS_Client/blob/bbcde9760102281bd0c01c65a05b04dcf61a0848/README.md)

## Further Analysis

A reusable design choice is to keep the condition that failed, the timing edit, and the later observation used to judge it together in the record of a slip. This makes it possible to trace whether a subsequent controller actually used the edit. [Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

**Limitation (authors).** Resource maintenance can include human corrections, and simultaneous changes to the scene and several tools make the causal effect of one edited parameter hard to recover from the recorded run. [Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

**Proposed check.** Starting from the same tower scenes and demonstration, compare a frozen library, the slower transport alone, the extra grasp check alone and both changes together, recording slips before placement as well as final success.

### Related Papers

- [How ASPIRE turns verified code fixes into reusable skills](/paper/p/2607.00272/)
- [How ReSkill checks a repaired skill on the whole task](/paper/p/2611.10510/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시연에서 파지·운반·배치 순서를 정확히 읽어도 물체의 위치나 파지 상태가 달라지면 기록해 둔 경로를 따라가는 도중 물체를 놓칠 수 있다.
- **기여.** LoopROS는 실패 직후 물체와 팔이 실제로 놓인 상태에서 해당 구간을 보정하고, 그 수정이 다시 적용될 조건을 다음 episode에 넘긴다.
- **핵심 설계.** 고정된 agent가 구간의 완료 조건을 정하고 수치 계산 도구가 motion을 수정한다. Robot adapter는 실행할 때마다 최근 관절 관측과 개별 명령을 대조한다.
- **검증.** RoboDojo 42개 과제를 다섯 범주에 같은 가중치로 집계한 결과는 success rate 80.33%, Score 83.88/100이다. 같은 범위를 평가한 가장 높은 agent baseline인 PhysEvo는 62.00%, 68.14점이다.
- **한계.** 시뮬레이션 성적은 저자가 선별한 과거 실행 기록의 집계다. 실물 근거는 저자가 만든 양팔 로봇의 세 과제와 별도로 진행한 목표 물체 교체 실험에서 나왔다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

타워 몸체까지 쌓은 로봇이 마지막 지붕 블록을 옮긴다. 처음에는 그리퍼가 블록을 잡고 있었지만 받침 위로 가는 도중 블록이 미끄러진다. 팔은 여전히 목표 위치에 도착할 수 있고, 상위 planner가 고른 다음 행동도 여전히 ‘지붕 놓기’다. 그런데 빈 그리퍼를 열어서는 탑을 마칠 수 없다. Fig. 5에서 이 회차는 30점을 받는다. 다음 회차에서 agent는 지붕을 더 천천히 옮기고, 최종 배치에 들어가기 전에 그리퍼가 지붕을 계속 잡고 있는지 다시 확인한다. 그림 오른쪽에는 받침 위에 지붕이 남은 장면과 100점이라는 결과가 함께 있다. 이 사례를 이해하려면 운반 속도를 바꾸는 결정과 배치를 시작해도 되는지 정하는 결정을 각각 따라가야 한다. [§4.2와 Fig. 5 타워 사례](https://arxiv.org/html/2612.16642v1#S4.F5)

한 episode를 시작할 때의 입력은 작업 instruction, 기준이 되는 시연, 그 환경이 허용하는 영상·보정·proprioception 관측, 그리고 기존 skill 규칙이나 작업 정의 같은 사전 지침이다. Proprioception은 지금 팔의 관절이 어디에 있는지처럼 로봇 자신의 상태를 알려 준다. 논문이 보고한 시스템에서는 GPT-6 Astra가 추론을 맡고, 이전 기록에서는 이번 장면에 적용할 조건을 만족하는 보정만 가져온다. 이 자료를 종합하는 부분이 In-Context Learning-Based Logical Constraints(ICL-LC)다. Agent는 시연의 한 구간에 동작 의도, 시작할 전제, 수정할 수 있는 변수, 실행이 끝난 뒤 관측해야 할 물체 간 관계를 붙인다. 예를 들어 배치에서는 물체를 놓기 전에 목적지의 받침이 하중을 지지해야 하고, 그리퍼를 빼낸 뒤에도 물체가 그 위에 남아야 한다. 받침 위치가 조금 달라져도 지지 관계는 여전히 필요하다. 과제 설정에서 미리 준 구간 경계가 있으면 이를 바탕으로 다음 구간을 선택하거나 중요한 접촉 전후를 더 짧게 나눌 수 있다. [§3.1과 Appendix A.2](https://arxiv.org/html/2612.16642v1#A1.SS2)

운반 시간을 바꾸는 결정은 Segmentwise Trajectory Tuning(STT-PC)을 거쳐 실행된다. 식 2에서 agent가 받는 것은 해당 시연 구간의 trajectory, 현재 관측, 그 구간의 의도와 규칙, 사용할 수 있는 수치 계산 도구다. Agent가 수정 전략과 변수를 고르면 도구가 실제 경로를 만든다. 예를 들어 구간마다 다른 강체변환으로 시연의 end-effector pose를 현재 장면에 옮기고, 측정한 관절 상태에서 그 경로에 부드럽게 접속하거나, 시간축의 waypoint 간격을 바꿔 속도를 조절한다. 따라서 지붕이 도착할 장소를 그대로 둔 채 운반에 걸리는 시간만 늘릴 수 있다. 반면 파지 재확인은 배치를 시작할 수 있는지 판단하는 규칙이다. 같은 미끄러짐에서 나온 두 수정이 한쪽에서는 trajectory의 시간 설정에, 다른 쪽에서는 다음 구간의 진입 조건에 반영된다. [§3.2, Fig. 3, Appendix A.3](https://arxiv.org/html/2612.16642v1#A1.SS3)

경로가 나왔다고 해서 끝까지 그대로 실행하는 것도 아니다. Adapter는 필요한 action 데이터가 유효한지, 남은 step 안에 요청한 구간을 수행할 수 있는지, end-effector 목표에 유효한 inverse kinematics 해가 있는지 확인한다. 구간을 승인한 뒤에도 각 명령을 최신 관절값과 비교해 관절 한도와 한 step당 최대 변화량을 지킨다. 거절된 명령을 작은 구간으로 다시 나누거나 국소적으로 고치면 대체 명령도 똑같은 검사를 받는다. 실행 기록에는 실제 수행한 step 수, 명령의 완료 여부, 운동학적으로 이상했던 점이 남는다. 남은 예산을 계산할 때는 보정에 쓴 step도 센다. 통과할 수 있는 후속 명령이 없으면 거기서 멈춘다. 이 기록으로 알 수 있는 것은 팔이 어디까지 명령을 수행했는지다. 지붕이 그리퍼 안에 있는지, 배치 후 받침에 남았는지는 새 관측으로 확인해야 한다. [Appendix A.4](https://arxiv.org/html/2612.16642v1#A1.SS4)

관측이 기대한 관계를 뒷받침하면 다음 구간으로 넘어간다. 시야가 가려 판단하기 어려우면 관측을 더 받고, 기대와 다른 상태가 보이면 바로 그 상태에서 복구를 시작한다. 부록의 예에서는 그리퍼를 열고도 물체가 달라붙어 있다. 이때 물체의 지지를 유지하며 그리퍼를 물린 다음 다시 관측해야 배치 완료를 인정할 수 있다. 실패 이전에 잡았던 물체를 원래 자리로 되돌리거나 환경을 초기화한다고 가정하지 않는다. 이미 수행한 동작과 물체의 현재 위치가 다음 경로의 출발점이다. 이 visual feedback은 구간 사이에서 이루어지며, 논문은 고정된 visual-servo 주파수나 모든 종류의 접촉 실패를 분류하는 공통 판별기를 제시하지 않는다. [Algorithm 1과 Appendix A.5](https://arxiv.org/html/2612.16642v1#A1.SS5)

한 회차를 마치면 외부에서 평가한 결과를 남긴다. 성공한 회차에서 이어지는 기본 갱신 경로는 구간별 기록, 도중에 생긴 이탈과 복구 시도, 결과를 뒷받침하는 관측을 모아 다음 실행에 쓸 규칙·동작 변수·실행 도구를 버전별로 보관한다. 최종 실패한 회차도 분석용으로 남으며, 한 회차의 최종 성공만으로 그 안에서 시도한 모든 보정이 유효해지는 것은 아니다. 다음 타워 조립에서도 장면에 그 규칙을 적용할 수 있는지 다시 본 뒤, 새 timing이 들어간 경로를 해당 로봇에서 재검사한다. 타워 그림은 실패, 보관한 규칙, 다음 회차의 결과를 연결해 보여준다. 실제로 속도를 얼마에서 얼마로 조정했는지, 그 규칙이 언제 등록됐는지까지 복원하려면 당시의 실행 기록이 필요하다. 이 과정에서 foundation model의 가중치는 고정된다. 저자는 자원을 관리할 때 과제별 사전 지식과 사람의 수정도 들어간다고 명시한다. 따라서 실제 재사용을 확인하려면 파일에 규칙이 남았다는 사실을 넘어, 이전에 바꾼 변수가 다음 회차에서 수행한 명령까지 도달했는지 추적할 수 있어야 한다. [§3.3과 Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

{% assign reuse = page.figures[1] %}
{% include paper-figure.html figure=reuse lang="ko" %}

## 검증 결과

RoboDojo는 simulation 환경과 시연, 과제를 최종 채점하는 evaluator를 제공한다. 42개 과제마다 채점을 마친 episode 열 개씩을 집계한다. Success는 최종 완료 여부이고, 0–100 범위의 Score는 끝내 완성하지 못한 시도에도 부분 점수를 줄 수 있다. Fig. 5에서 지붕이 제대로 놓인 다음 회차가 100점이었다면, Table S1에서 본 타워 전체 성적은 10회 중 9회 성공, 평균 93.00점이다. 물체 포장에서도 방향과 그리퍼가 빠져나올 경로를 다시 확인한 그림 속 사례는 10점에서 100점으로 오른다. 그러나 포장 전체 10회에서는 성공 3회, 평균 48.50점이었다. 같은 과제라 해도 개별 장면은 어떤 수정이 통했는지를 보여주고 전체 기록은 그 조건에서 얼마나 자주 끝까지 해냈는지를 알려 준다. [Fig. 5와 Table S1](https://arxiv.org/html/2612.16642v1#A2.T1)

대표 수치 80.33%의 집계 단위는 다섯 capability 범주다. Generalization에는 12개 과제, precision과 long-horizon manipulation에는 각각 8개, memory에는 6개, open-ended instruction following에는 8개가 들어간다. 먼저 각 범주 안에서 과제들의 비중을 같게 두고, 마지막에 범주별 평균 다섯 개를 다시 같은 비중으로 평균한다. Tables S1–S2의 성공 건수를 직접 합치면 420회 중 327회, 77.86%다(필자의 계산). 80.33%는 각 능력 범주를 같은 비중으로 볼 때의 success rate이며, 동일한 집계 규칙의 평균 Score는 83.88점이다. Table 1에서 같은 42개 과제를 평가한 agent 가운데 가장 높은 PhysEvo는 62.00%, 68.14점으로 차이는 각각 18.33%p와 15.74점이다. 같은 표의 GPT-6 Astra + π0.5 행은 Jiayi Su 등이 별도로 평가한 10개 과제에서 가져온 값이다. [Table 1](https://arxiv.org/html/2612.16642v1#S3.T1) · [Appendix B와 Tables S1–S3](https://arxiv.org/html/2612.16642v1#A2)

두 제약의 역할은 별도의 10개 과제에서 구성 요소를 하나씩 켜고 끈 Table 2로 볼 수 있다. 같은 10개 과제의 success rate는 두 제약을 함께 쓰면 83%, 궤적 보정만 남기면 56%, 논리 제약만 남기면 37%다. 완전한 구성과의 차이는 각각 27%p와 46%p다. 이 평균이 모든 과제에서 똑같이 나타나는 것은 아니다. 포장은 둘 중 한 가지만 쓴 조건에서 모두 성공률이 0%였고, 함께 쓴 조건에서 30%에 도달했다. 타워는 궤적 보정만으로 80%, 논리 제약만으로도 70%에 이르며, 둘 다 사용하면 90%다. 이 결과는 마지막 지붕이 제대로 놓인 장면에서 보인 변화에 맥락을 준다. 특정 회차의 파지 재확인이 기여한 몫과, 여러 과제 전체에서 논리 제약을 추가했을 때의 평균 차이는 서로 다른 질문의 답이다. [Table 2](https://arxiv.org/html/2612.16642v1#S4.T2)

| 10과제 simulation 조건 | Success rate | 평균 Score / 100 |
| --- | ---: | ---: |
| 논리 제약과 궤적 보정 사용 | 83% | 89.50 |
| 궤적 보정만 사용 | 56% | 68.55 |
| 논리 제약만 사용 | 37% | 50.30 |
| 둘 다 제거 | 11% | 26.52 |

Fig. 4는 회차가 진행되면서 42개 과제의 결과가 어떻게 변했는지 보여준다. 각 과제의 첫 번째 episode에서는 success rate 61.90%와 평균 Score 65.48점, 열 번째에서는 78.57%와 80.71점이었다. Appendix B에 따르면 이 기록은 장면·seed·온라인 자원 구성이 달랐던 과거 batch에서 모았다. RGB와 RGB-D를 사용한 batch가 섞여 있고, 중단 뒤 다시 수행해 채점을 마친 시도도 포함된다. 이 곡선을 읽으면 앞 회차와 뒤 회차에 실제로 어떤 차이가 있었는지는 알 수 있다. Table 2가 비교한 변수는 두 구성 요소의 사용 여부다. 특정 회차부터 저장한 자원을 동결하고 나머지 조건을 맞춘 비교는 따로 있어야, 이후 점수 변화 중 특정 수정의 재사용에 돌아갈 몫을 추정할 수 있다. [§4.2와 Fig. 4](https://arxiv.org/html/2612.16642v1#S4.F4) · [Appendices A.6·B](https://arxiv.org/html/2612.16642v1#A1.SS6)

실물 평가는 저자가 만든 양팔 로봇 HEI-Rebot-Lift에서 했다. 껍질 벗기기, 썰기, 커피 준비가 각각 10회 중 10회 성공해 세 과제 합계는 30/30이다. 저자는 실물 시연에 담긴 관절 모터 torque와 force-control 정보를 작업의 의도와 접촉 조건을 해석하는 데 사용하고, 실행 중에는 영상을 보고 motion을 조정한다고 설명한다. 부록에서 실물 결과로 확인하는 것은 과제를 완료한 장면이다. 절단 한 번의 오차나 접촉력의 계측값은 제시하지 않는다. 별도의 목표 교체 실험인 Fig. 7에는 서로 다른 물체 여섯 종류가 나오며 라운드당 분모는 20개 episode다. LoopROS의 success rate는 물체 교체 직전 100%에서 직후 50%로 떨어지고, 다섯 차례 적응 라운드를 거쳐 90%까지 돌아왔다. 같은 시점에 ACT와 π0.5는 각각 물체 교체 전 자신의 성적에 미치지 못했다. 이때의 90%는 물체를 처음 본 직후의 성공률과 구별되는, 반복 적응 이후의 실물 성적이다. [§4.4와 Figs. 6–7](https://arxiv.org/html/2612.16642v1#S4.SS4)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

공개된 LoopROS client는 로컬 환경의 관측을 원격 Brain 서비스에 보내고, Brain이 계획해 돌려준 action을 로컬 adapter가 실행한다. Cloud preview의 대상은 RoboDojo에서 노트북과 헤드폰을 정리하는 한 과제다. 열쇠 삽입에는 별도의 실험적 로컬 adapter가 있다. 실행 환경은 native Linux, Python 3.11, Isaac Sim 5.1과 NVIDIA RTX GPU이며 README에는 실물 로봇 지원이 계획 단계로 표시된다. 또한 cloud 실행 중 서버 측 action 검토를 기다리며 일시 정지할 수 있다. 이 범위를 알면 공개 client로 직접 확인할 수 있는 동작과 논문이 자체 장비에서 측정한 결과를 구별해 읽을 수 있다. [저자 client README의 2026년 12월 판본](https://github.com/Boxjod/LoopROS_Client/blob/bbcde9760102281bd0c01c65a05b04dcf61a0848/README.md)

## 추가 분석

미끄러짐을 기록할 때 실패한 조건, 운반 timing에서 바꾼 값, 다음 시도에서 그 수정을 판정한 관측을 함께 저장하는 설계를 다른 로봇에도 가져갈 수 있다. 이렇게 해야 다음 제어기가 그 보정을 실제로 사용했는지까지 추적할 수 있다. [Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

**한계(저자).** 자원 관리에는 사람의 수정이 들어갈 수 있고 장면과 여러 도구가 동시에 달라지므로, 기록된 성공에서 변수 하나를 바꾼 인과 효과를 추려내기 어렵다. [Appendix A.6](https://arxiv.org/html/2612.16642v1#A1.SS6)

**확인 제안.** 같은 타워 장면과 시연에서 자원을 동결한 조건, 운반 속도만 늦춘 조건, 파지 재확인만 추가한 조건, 두 수정을 함께 적용한 조건을 비교하고, 최종 성공과 배치 전 미끄러짐 횟수를 함께 기록한다.

### 관련 논문

- [ASPIRE가 검증된 코드 수정을 재사용 가능한 기술로 만드는 과정](/paper/p/2607.00272/)
- [ReSkill이 고친 동작을 전체 과제에서 재검증하는 과정](/paper/p/2611.10510/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
