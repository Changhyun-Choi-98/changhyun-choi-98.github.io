---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Atom-0.5: Continual Pretraining of World Action Models from Human Egocentric and Robot Data'
description: "Atom-0.5 learns dynamics from human video and control from robot demonstrations. It averaged 53.1% success on 18 physical tasks with changed scenes or instructions."
paper_id: arxiv:2612.15177
permalink: /paper/p/2612.15177/
comment_id: paper-2612.15177
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: [Xiaoquan Sun, Dongchen Zheng, Junyang Zheng, Xinyu Tong, Can Chen, Jiayu Chen]
affiliations: [The University of Hong Kong, INFIFORCE, Huazhong University of Science and Technology]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.15177v1
aliases: [Atom-0.5, Atom-Cur]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.15177v1
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, family.wam, mechanism.flow-matching, trainstage.pretraining, goal.generalization]
featured_tags: [family.wam, agent.episodic-memory, datasource.human-video, metric.real-robot-success-rate]
conditions:
  - label: Two-stage continuation of the pretrained OpenWAM checkpoint
    source: Sections 3–5, Eqs. 3–5
    tags: [methodrole.proposed-method, lineage.world-model, lineage.pretrained, family.wam, modelscope.generalist-model, backbone.dit, mechanism.flow-matching, objective.velocity-prediction, trainstage.pretraining, traincoverage.multi-domain-training, traincoverage.multi-embodiment-training, execution.action-chunking, modality.proprioception, modality.language]
  - label: Curated egocentric human video for visual prediction
    source: Sections 3–5, Fig. 3 and Eq. 4
    tags: [datasource.human-video, datasource.real-world-data, cameraview.egocentric, dataunit.video-clip, resourcerole.training-source, taskgen.video-prediction, stage.training-only, dataquality.label-quality]
  - label: Real robot pretraining with source-specific action masks
    source: Sections 3 and 5, Eq. 4
    tags: [datasource.real-world-data, datasetname.droid, dataunit.trajectory, annotation.action-label, resourcerole.training-source, taskgen.video-prediction, trainstage.pretraining]
  - label: Paired simulated robot videos and actions for pretraining
    source: Sections 3 and 5
    tags: [datasource.simulation-data, datasource.synthetic-data, dataunit.trajectory, alignment.paired, annotation.action-label, resourcerole.training-source, trainstage.pretraining]
  - label: Qwen3-VL-8B-Instruct event planner on memory-dependent benchmark tasks
    source: Section 5, Fig. 4 and Eq. 1
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, role.planner, agent.episodic-memory, agent.subgoal-planning, system.hierarchical-policy, object.partial-observability, scenario.multi-stage, modality.language]
  - label: Rewind progress supervision for the neural history shared with the action expert
    source: Section 5, Eqs. 2 and 5, Table 6
    tags: [methodrole.proposed-method, adapt.module-addition, mechanism.regression, fusion.cross-attention, fusion.residual-adapter, fusion.gating, learning.supervised-learning]
  - label: LIBERO and its LIBERO-PLUS perturbation evaluation
    source: Sections 6.1–6.2, Fig. 1 and Table 6
    tags: [evalenv.simulation, bench.libero, trainstage.post-training, probe.input-perturbation, robust.visual-shift, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: RoboDojo simulated memory and long-horizon component ablations
    source: Section 6.4, Table 5
    tags: [evalenv.simulation, bench.robodojo, methodrole.ablation, probe.controlled-ablation, agent.episodic-memory, scenario.long-horizon, metric.success-rate, metric.task-score]
  - label: RoboMemArena with and without event-based planning
    source: Sections 6.1–6.2, Table 2
    tags: [evalenv.simulation, methodrole.ablation, probe.controlled-ablation, object.occlusion, object.partial-observability, scenario.multi-stage, metric.success-rate]
  - label: Physical dual-arm AgileX Piper tasks with RealSense D435i RGB
    source: Section 6.3, Figs. 5–6 and Table 4
    tags: [evalenv.real-robot, armcount.bimanual, trainstage.fine-tuning, learning.supervised-learning, datasource.robot-demonstrations, scenario.tabletop, task.folding, task.pick-and-place, exposure.in-distribution, exposure.out-of-distribution, probe.input-perturbation, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
  - label: Physical single-arm Franka Research 3 tasks with RealSense D435i RGB
    source: Section 6.3, Figs. 5–6 and Table 4
    tags: [evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, trainstage.fine-tuning, learning.supervised-learning, datasource.robot-demonstrations, scenario.tabletop, task.pouring, task.pick-and-place, exposure.in-distribution, exposure.out-of-distribution, probe.input-perturbation, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
  - label: Physical dual-arm ARX X5 tasks with RealSense D405 RGB
    source: Section 6.3, Figs. 5–6 and Table 4
    tags: [evalenv.real-robot, armcount.bimanual, trainstage.fine-tuning, learning.supervised-learning, datasource.robot-demonstrations, scenario.tabletop, task.folding, task.pick-and-place, task.button-pressing, exposure.in-distribution, exposure.out-of-distribution, probe.input-perturbation, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
  - label: Physical pi0.5 VLA baseline on the same ID and OOD task suite
    source: Section 6.3, Table 4
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, evalcoverage.multi-embodiment-evaluation, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate]
  - label: Physical OpenWAM-alpha WAM baseline on the same ID and OOD task suite
    source: Section 6.3, Table 4
    tags: [methodrole.baseline, family.wam, evalenv.real-robot, evalcoverage.multi-embodiment-evaluation, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate]
summary: 'Atom-0.5 learns visual dynamics from human video and continuous control from robot demonstrations. Event memory helps it fill a pen holder in simulation, and the complete model averages 53.1% success across 18 physical tasks when the scene or instruction changes.'
summary_ko: 'Atom-0.5는 사람 영상에서 물체와 손의 움직임을, 행동이 기록된 로봇 시연에서 연속 제어를 배운다. 시뮬레이션에서는 이미 놓은 펜의 이력을 보존하는 설계가 유효했고, 실물 18개 과제에서 장면이나 지시를 바꿨을 때의 평균 성공률은 53.1%였다.'
figures:
  - image: /paper/p/2612.15177/images/atom-memory-and-action.png
    alt:
      en: 'Two transformer experts share video and action features. A Qwen planner reads and writes event memory above them, and a progress head reads visual history below.'
      ko: '두 Transformer expert가 영상과 행동 정보를 교환한다. 위에는 event memory를 읽고 쓰는 Qwen planner, 아래에는 시각 이력을 읽는 progress head가 있다.'
    caption:
      en: 'Follow the two paths out of history. The planner at the top chooses a subtask to condition the experts. The lower progress head estimates how far a demonstration has advanced. The horizontal attention block lets future video and actions inform each other.'
      ko: '위쪽 planner가 이력을 읽어 고른 subtask는 두 expert의 조건이 된다. 아래쪽 progress head는 시연의 진행도를 추정한다. 가로로 이어진 attention block에서 미래 영상과 행동 token이 서로 정보를 주고받는다.'
    locator: Fig. 4 · PDF p. 5
    source: https://arxiv.org/html/2612.15177v1#S5.F4
  - image: /paper/p/2612.15177/images/medium-tasks-three-robots.jpg
    alt:
      en: 'Six medium-difficulty physical tasks arranged by robot. Four frames show each instruction, including putting a block into a drawer and closing it.'
      ko: '실물 세 플랫폼의 중간 난도 과제 여섯 개. 각 지시를 네 장의 사진으로 제시하며 블록을 서랍에 넣고 닫는 모습도 나온다.'
    caption:
      en: 'The middle panel of the original figure. Read each four-image sequence from left to right. In Store Block, the closed drawer hides the result of the first action. The reported medium score pools these six tasks.'
      ko: '원본의 중간 난도 패널이다. 각 과제는 왼쪽에서 오른쪽으로 진행한다. Store Block의 마지막 장면에서는 닫힌 서랍이 앞서 넣은 블록을 가린다. 논문은 이 여섯 과제를 묶어 중간 난도 성공률을 보고한다.'
    locator: Fig. 6, medium tasks · PDF p. 10
    source: https://arxiv.org/html/2612.15177v1#S6.F6
---

## At a Glance

- **Problem.** A hand that has just put down a pen can look like one ready to pick it up. Human video offers many examples of such interactions, while only some robot recordings supply the commands that produced them.
- **Contribution.** Atom-0.5 continues pretraining an existing world action model on two successive mixtures of human videos and robot trajectories. A planner can retain visual evidence of completed subtasks.
- **Novelty.** A change of subtask turns selected frames into an event record. A separate progress head learns from forward and locally reversed video and shares its learned history with the action expert.
- **Evidence.** In the RoboDojo Fill Pen Holder simulation, full success rises from 6.0% without the memory module to 21.3% with it. On 18 physical tasks, the model averages 66.9% in distribution and 53.1% under perturbations.
- **Limitation.** Hard physical tasks average 21.7% under perturbations. The hardware comparison evaluates complete policies, while the experiments that remove individual memory components use simulation.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### The moment a pen placement becomes a memory

Consider Fill Pen Holder, a long-horizon task in RoboDojo. After one pen goes in, the next action depends on which placements have already happened. A short clip showing the arm moving away can miss the moment the pen entered the holder. The following walkthrough applies the update rule in Equation 1 to that decision. The authors publish the task's completion and partial-progress scores. Individual planner messages and the frame numbers it picked in each rollout are unavailable in the report. [Planner, Eq. 1](https://arxiv.org/html/2612.15177v1#S5.E1) · [Task and ablations, Table 5](https://arxiv.org/html/2612.15177v1#S6.T5)

At each planning decision, Qwen3-VL-8B-Instruct reads the overall task instruction, the observation taken at the start of the episode, the event records already written, and a window of recent images. The starting image, called the **anchor**, provides a stable view of the initial arrangement. Earlier event records pair a short description with selected observations. The planner produces a description of the subtask to do now and indices of images to keep. It can select an image while a pen is still being placed. That image stays in a buffer while the planner continues the same subtask. [Memory module and Fig. 4](https://arxiv.org/html/2612.15177v1#S5)

If it switches from placing one pen to handling the next, the planner stores the buffered keyframes with the description of the placement that just ended. The new subtask description becomes the language input for action generation. At a later planning decision the same initial view is available, now accompanied by the recorded placement and a fresh observation window. Declaring the overall task complete also commits the last buffered event. This timing has a consequence for failures. If the planner switches after a missed placement, the event still records what the planner assigned to that segment. The benchmark awards full success for completing the task and separately scores partial progress. A planner declaration and an evaluator's score answer two different questions. [Eq. 1 and boundary rule](https://arxiv.org/html/2612.15177v1#S5.E1) · [Evaluation metrics](https://arxiv.org/html/2612.15177v1#S6.SS1)

### How the subtask reaches the arm

The **world action model** predicts both a future visual sequence and a short sequence of continuous robot actions, an action chunk. A frozen visual autoencoder maps camera observations to latents. A frozen text encoder embeds the current instruction, and a learned projection turns the robot's proprioceptive state into a context token. A video transformer based on Wan2.2-TI2V-5B and a dedicated action diffusion transformer keep their own parameters. Both read instruction and state context. Inside joint attention, future video tokens and action tokens can read each other, so a possible appearance of the hand and object can inform the proposed motion. A mask prevents clean observation tokens from reading noisy future predictions. [Architecture and action space](https://arxiv.org/html/2612.15177v1#S5)

Training represents actions and robot states in 80 channels. Each source maps its joint-space or end-effector values into the channels it uses, normalizes them, and pads the remaining entries with zeros. A binary mask excludes unavailable action dimensions from the loss. For each valid future target the model learns a velocity field along a path from the clean sample to Gaussian noise. Video and action take independently sampled noise levels, and the first observed video latent stays clean. Generation follows the learned fields toward a future and an action chunk. The interface extracts the target robot's channels and reverses its normalization before sending native commands. The report specifies the planning inputs and event-write condition but leaves the action horizon, replanning frequency, and number of denoising steps unspecified. [Flow paths and masks, Eqs. 3–4](https://arxiv.org/html/2612.15177v1#S5.E3)

### Which experience teaches video, action, and progress?

Atom-Cur screens the training episodes before mixing them. It checks blur, exposure, repeated frames, and camera shake, then looks for missing values, time irregularities, abrupt motion, or unrealistic hand geometry in available trajectories. When both video and motion streams exist, it aligns them to a common time interval. A mismatch requires both weak best correlation within a two-step lag on either side and poor agreement about when motion occurred. For remaining conflicts, or episodes that only received visual checks, InternVL3-8B examines whether the manipulation is visible and consistent with the instruction. A usable human video teaches how an object moves during a manipulation. Robot data with valid actions also teach which commands move it, whereas robot footage missing those labels contributes to video prediction. [Curation](https://arxiv.org/html/2612.15177v1#S4) · [Sources and supervision](https://arxiv.org/html/2612.15177v1#S3)

Stage I starts from an OpenWAM checkpoint and uses approximately 3,055 hours, 15% by duration overlapping the earlier OpenWAM corpus. Stage II starts from that fitted model and uses about 3,087 hours, including 15% replayed from Stage I. Both totals include reused examples. The approximately 6,100 hours reported across 14 datasets describe the training mixtures. Real demonstrations and benchmark demonstrations then specialize the model for downstream evaluation. The authors specify event memory for RoboMemArena and the Memory and Long-Horizon categories of RoboDojo. [Stages I–III](https://arxiv.org/html/2612.15177v1#S5)

In parallel, the **progress head** asks which point of a demonstration the robot is observing. A query formed from the current view and instruction attends to encoded visual history. A small network outputs a value between zero and one. The target for frame *i* of *T* frames is *i* divided by *T − 1*. As an illustration, reversing frames 8, 9 and 10 of an 11-frame sequence gives targets 1.0, 0.9 and 0.8 in that order. All three inputs arrive later in the augmented sequence, yet their targets go down. This provides a training signal against predicting progress solely from elapsed time. Only progress regression uses the synthetic rewind, so the robot does not learn a backward action label from a reversed video. The squared-error loss has weight 0.5. It updates the history features supplied to the action expert through a gated residual adapter. The event planner's subtask switch controls the memory write independently of this scalar estimate. [Eqs. 2 and 5](https://arxiv.org/html/2612.15177v1#S5.E2) · [Training objective](https://arxiv.org/html/2612.15177v1#S5.E5)

## Evidence

### Keep the simulated task fixed and change what the planner can see

Removing event records reduced Fill Pen Holder success from 21.3% to 5.3%, while removing the initial view left it at 17.3%. The authors also report an average score for partial progress. It falls from 41.2 to 14.6 when event records are removed, and to 29.5 when the anchor is removed. Thus losing accumulated records costs 16.0 percentage points of full success, compared with 4.0 points for losing the initial view. Removing the entire memory module gives 6.0% success and 15.4 points. For this task, a fixed picture of the starting arrangement offers little of the benefit supplied by records of later interactions. Across Fill Pen Holder, Make Kong and Cover Blocks, the full model averages 25.3% success and 33.7 points, compared with 17.6% and 23.0 without the module. Make Kong shows the value of checking individual rows. Removing the anchor actually raises full success there from 33.3% to 34.7%. Table 5 supplies point estimates without per-variant trial counts or uncertainty intervals. [Component ablation, Table 5](https://arxiv.org/html/2612.15177v1#S6.T5)

RoboMemArena scores both the fraction of tasks fully completed and the average fraction of stages completed. In its Occlusion category, enabling the module raises the first from 20.2% to 52.0% and the second from 35.2% to 68.6%. Across the benchmark, full completion reaches 51.5% versus 29.9% without memory. A separate ablation changes the progress objective on three LIBERO-PLUS tasks, each covering all perturbation categories. Average success is 73.1% without the progress head, 66.9% with the head trained without rewind, and 76.2% for the full model. On the task of putting a bowl into a drawer and closing it, the corresponding values are 74.0%, 70.4%, and 80.3%. That ordering supports the choice of progress supervision. The measured outcome is successful manipulation, so the numbers alone cannot identify the cue the progress head learned. [RoboMemArena, Table 2](https://arxiv.org/html/2612.15177v1#S6.T2) · [LIBERO-PLUS, Table 6](https://arxiv.org/html/2612.15177v1#S6.T6)

There is also a comparison between pretraining stages. On LIBERO-PLUS, which perturbs factors including lighting and camera view, OpenWAM-α scores 69.2%, the Stage I model 77.9%, and Stage II 82.6%. The evaluation protocol specifies 50 rollouts per task for LIBERO and LIBERO-PLUS. On RoboDojo, average success moves from 11.92% to 14.11% to 16.24% across the same three models. The later checkpoint has received additional updates on a different mixture of data. These results measure downstream performance after successive updates. Estimating the effect of replay itself would require a checkpoint trained for the same amount of time with a different replay fraction. [Stage results, Fig. 1](https://arxiv.org/html/2612.15177v1#S0.F1) · [Table 1](https://arxiv.org/html/2612.15177v1#S6.T1) · [Rollout protocol](https://arxiv.org/html/2612.15177v1#S6.SS1)

### What happened on three physical robots?

The authors collected 200 demonstrations for each of 18 tasks and fine-tuned the model on real data for two epochs. Two dual-arm platforms, AgileX Piper and ARX X5, and a single-arm Franka Research 3 each perform two tasks at every difficulty level. Piper and Franka use Intel RealSense D435i RGB cameras, while the X5 uses D405 RGB cameras. The report gives the camera models but does not list the views supplied to each task. In the photographed medium task Store Block, the robot puts a block into a drawer and then closes it. Retrieve Block asks the Franka to open a container and transfer its block to a plate. Each is scored for completion. Table 4 pools six tasks per level, so the medium result cannot be assigned to either sequence individually. [Hardware and protocol](https://arxiv.org/html/2612.15177v1#S6.SS3) · [Task photographs, Fig. 6](https://arxiv.org/html/2612.15177v1#S6.F6)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

| Physical tasks | π0.5 SR, ID / OOD | OpenWAM-α SR, ID / OOD | Atom-0.5 SR, ID / OOD |
| --- | ---: | ---: | ---: |
| Easy, six tasks | 87.5% / 73.3% | 80.8% / 75.8% | 85.0% / 78.3% |
| Medium, six tasks | 55.8% / 34.2% | 65.0% / 49.2% | 69.2% / 59.2% |
| Hard, six tasks | 38.3% / 15.8% | 40.8% / 17.5% | 46.7% / 21.7% |
| All 18 tasks | 60.6% / 41.1% | 62.2% / 47.5% | 66.9% / 53.1% |

**ID** uses clean arrangements consistent with training. **OOD** varies object positions, distractors, target layout or height, lighting, or instruction phrasing. The protocol specifies 20 trials per task and distributes the 20 OOD trials randomly among those five perturbation types. On medium tasks the ID-to-OOD drop is 10.0 percentage points for Atom and 15.8 for OpenWAM-α. On hard tasks Atom loses 25.0 points and completes about one trial in five under OOD. On easy ID tasks π0.5 has the highest success at 87.5%. The paper reports difficulty averages without confidence intervals or a breakdown by perturbation. The 5.6-point advantage over OpenWAM-α on average OOD success measures the two complete systems on this task suite. The hardware protocol supplies no memory-off row for assigning that advantage to event memory. [Physical success rates, Table 4](https://arxiv.org/html/2612.15177v1#S6.T4) · [OOD sampling](https://arxiv.org/html/2612.15177v1#S6.SS3)

## Further Analysis

A reusable design choice is to save the evidence for a completed subtask at the transition where its description would otherwise be replaced. Fill Pen Holder provides a direct test of that choice by separately removing the initial image and the accumulated records. [Eq. 1](https://arxiv.org/html/2612.15177v1#S5.E1) · [Table 5](https://arxiv.org/html/2612.15177v1#S6.T5)

**Proposed check.** On a physical task with a hidden intermediate result, keep the current image, initial view, and instruction fixed and substitute an event record from a different stage. Comparing the planner's next subtask and the robot's completion rate would reveal whether the recorded event changes the physical decision. [Physical task examples, Fig. 6](https://arxiv.org/html/2612.15177v1#S6.F6)

### Related Papers

- [What scaling human video changes for Isaac 0.5](/paper/p/2612.07098/)
- [How DexWAM learns from first-person video and robot actions](/paper/p/2612.09718/)
- [How HWM-0 learns robot actions from human video](/paper/p/2612.24933/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 펜 하나를 넣고 돌아오는 손과 다음 펜을 집으러 가는 손은 비슷하게 보인다. 사람의 영상에는 이런 동작이 풍부하지만 로봇이 따라 할 수 있는 제어 명령까지 기록된 자료는 일부다.
- **기여.** Atom-0.5는 기존 world action model을 출발점으로 사람 영상과 로봇 trajectory의 구성을 바꾸어 두 번에 걸쳐 pretraining한다. Planner는 이미 마친 subtask를 보여 주는 장면을 보존할 수 있다.
- **핵심 설계.** Subtask가 바뀌면 이전 동작을 설명하는 문장과 선택한 프레임이 하나의 event가 된다. 별도의 progress head는 순방향과 일부 구간을 되감은 영상에서 진행도를 배우며, 이때 학습한 시각 이력을 action expert와 공유한다.
- **검증.** RoboDojo의 Fill Pen Holder에서 memory module을 제거하면 완전 성공률이 6.0%, 사용하면 21.3%다. 실물 18개 과제에서 전체 모델의 평균 성공률은 학습과 유사한 조건에서 66.9%, 장면이나 지시가 바뀌면 53.1%다.
- **한계.** 어려운 실물 과제에 분포 변화까지 겹치면 성공률은 21.7%다. 실물 표는 완성된 policy끼리 비교했고, 기억의 구성 요소를 하나씩 뺀 실험은 시뮬레이션에서 수행했다.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 펜 하나를 넣었다는 사실은 언제 기억이 될까?

RoboDojo의 장기 조작 과제인 **Fill Pen Holder**에서 펜 하나를 넣은 직후를 생각해 보자. 다음에 집을 펜을 고르려면 앞서 무엇을 옮겼는지 알아야 한다. 가장 최근 영상에 손이 물러나는 모습만 남아 있다면, 펜이 꽂이에 들어간 순간은 화면에서 이미 사라졌을 수 있다. 논문의 식 1을 이 장면에 대입하면 planner가 과거의 어느 정보를 다음 동작까지 가져가는지 추적할 수 있다. 저자들이 공개한 결과는 이 과제의 완전 성공률과 부분 진행 점수다. 개별 실행에서 planner가 실제로 출력한 문장이나 선택한 프레임 번호는 제시하지 않는다. [식 1의 planner](https://arxiv.org/html/2612.15177v1#S5.E1) · [과제와 ablation, 표 5](https://arxiv.org/html/2612.15177v1#S6.T5)

Planner인 Qwen3-VL-8B-Instruct가 새 판단을 내릴 때 받는 입력은 네 가지다. 전체 과제 지시, 에피소드의 첫 장면, 지금까지 쓴 event 기록, 그리고 최근 여러 장의 관측이다. **Anchor**는 처음에 물체들이 어디에 어떻게 놓여 있었는지 다시 볼 수 있게 해 주는 첫 장면이다. 반면 event에는 나중에 일어난 subtask의 설명과 그때의 대표 관측이 함께 들어 있다. 이 입력을 읽은 planner는 지금 수행할 subtask를 문장으로 내보내고, 최근 관측 중 보관할 keyframe의 인덱스도 고른다. 예를 들어 펜이 들어가는 장면을 동작 도중에 골랐더라도 같은 subtask가 계속되는 동안에는 그 프레임을 버퍼에 모아 둔다. [그림 4와 Memory Module](https://arxiv.org/html/2612.15177v1#S5)

다음 펜을 다루는 subtask로 전환하면 planner는 버퍼에 모은 keyframe을 방금 끝낸 펜 배치 동작의 설명과 짝지어 저장한다. 새로 선택한 subtask 문장은 지금 생성할 행동의 언어 조건이 된다. 이후 다시 계획을 세울 때는 동일한 첫 장면에 더해 앞선 펜 배치 기록과 새 관측을 함께 읽는다. Planner가 전체 과제의 완료를 선언할 때도 마지막 버퍼를 기록한다. 이 규칙을 실패 상황에 대입하면 기록이 무엇을 보증하는지도 드러난다. 펜이 빗나갔는데도 planner가 다음 단계로 넘어갔다면, 기록에는 여전히 해당 구간에 배정한 설명과 장면이 들어간다. 실제로 과제를 다 마쳤는지는 benchmark의 success rate가, 얼마나 진행했는지는 별도의 Score가 나타낸다. [식 1과 기록 규칙](https://arxiv.org/html/2612.15177v1#S5.E1) · [평가 지표](https://arxiv.org/html/2612.15177v1#S6.SS1)

### Subtask 문장이 로봇의 명령으로 바뀌는 과정

**World action model**은 다음 동작을 했을 때 보일 영상과 짧은 연속 제어 명령 묶음인 **action chunk**를 함께 예측한다. 카메라 관측은 가중치를 고정한 VAE encoder가 latent로 압축한다. 역시 고정한 text encoder가 현재 지시를 embedding으로 만들고, 학습 가능한 projection이 로봇의 proprioceptive state를 별도 context token으로 바꾼다. Wan2.2-TI2V-5B에서 출발한 video transformer와 action 전용 diffusion transformer는 각자 파라미터를 가지며, 각 branch의 cross-attention에서 지시와 상태를 읽는다. 둘이 만나는 joint attention에서는 미래의 video token과 action token이 서로를 참조한다. 펜과 손이 다음 장면에서 어떻게 움직일지에 관한 정보가 예상 동작을 바꿀 수 있고 그 반대도 가능하다. 이미 관측한 깨끗한 token이 노이즈를 섞은 예측 대상을 들여다보는 방향은 attention mask로 막는다. [구조와 Action Space](https://arxiv.org/html/2612.15177v1#S5)

로봇에 따라 기록된 값은 관절 공간이나 end-effector 공간에 있다. 모델은 각 출처의 상태와 행동을 정규화하고 해당하는 채널에 배치해 공통 80차원 표현을 만든다. 사용하지 않는 칸은 0으로 채우고 binary mask로 loss에서 뺀다. 이렇게 해야 특정 로봇이 제공하지 않는 차원의 0을 실제로 재현해야 할 명령으로 학습하는 일을 막을 수 있다. 깨끗한 미래 영상 latent 또는 action chunk와 Gaussian noise 사이에 중간값을 만들고, 모델에는 그 위치에서 noise 쪽으로 향하는 velocity를 맞추는 flow matching을 가르친다. 영상과 행동의 noise level은 독립적으로 뽑고, 조건으로 넣은 첫 영상 latent는 깨끗하게 유지한다. 생성할 때는 학습한 장을 따라 노이즈에서 미래와 행동을 복원한다. 최종적으로 해당 로봇에 필요한 채널을 추출하고 정규화를 되돌려 본래 제어 명령으로 보낸다. 논문은 planner의 입력과 기록 시점을 명시하지만 action chunk의 길이, 계획을 다시 부르는 주기, denoising step 수는 밝히지 않는다. [식 3–4의 flow와 mask](https://arxiv.org/html/2612.15177v1#S5.E3)

### 사람 영상, 로봇 시연, 되감은 영상이 각각 가르치는 것

**Atom-Cur**는 자료를 섞기에 앞서 한 에피소드 안의 영상과 동작 기록이 함께 쓸 만한지 확인한다. 흐림, 노출 이상, 같은 프레임의 반복, 심한 카메라 흔들림을 검사하고, trajectory에 빠진 값이나 불규칙한 timestamp, 갑작스러운 점프, 비정상적인 손 형상이 있는지 살핀다. 영상과 동작 신호가 함께 있으면 같은 시간 구간으로 다시 샘플링한다. 앞뒤 두 step까지 시간차를 허용해 구한 최고 상관도와, 움직인 구간이 서로 일치하는 정도가 *둘 다* 기준에 미달할 때 동작 불일치로 표시한다. 신호 사이의 충돌이 남거나 영상만 검사할 수 있었던 에피소드에는 InternVL3-8B로 화면 속 조작과 지시의 일관성을 추가로 평가한다. 통과한 사람 영상은 손과 물체가 다음에 어떻게 보일지 학습시키고, 유효한 action label이 있는 로봇 시연은 그 움직임을 일으킨 명령도 가르친다. 행동 라벨이 유효하지 않은 로봇 영상도 시각 예측에는 쓸 수 있다. [Atom-Cur](https://arxiv.org/html/2612.15177v1#S4) · [데이터별 supervision](https://arxiv.org/html/2612.15177v1#S3)

Stage I은 pretrained OpenWAM에서 출발해 약 3,055시간을 학습한다. 이 중 길이 기준 약 15%는 OpenWAM의 옛 학습 데이터와 겹친다. Stage II는 Stage I의 checkpoint에서 이어서 약 3,087시간을 학습하고, 이때는 Stage I 자료를 약 15% 다시 노출한다. 논문이 14개 데이터셋에서 모았다고 설명하는 약 6,100시간은 두 단계의 mixture 규모이며, 각 단계 시간에는 재사용한 기록도 들어 있다. 이후 benchmark 시연과 실물 task 시연으로 downstream에 맞춘다. 저자들이 event memory를 사용한다고 명시한 범위는 RoboMemArena와 RoboDojo의 Memory 및 Long-Horizon 범주다. [학습 단계 I–III](https://arxiv.org/html/2612.15177v1#S5)

**Progress head**에는 과거를 다른 형식으로 전달한다. 현재 영상과 과제 지시에서 만든 query가 인코딩된 시각 이력을 읽고, 작은 신경망이 시연의 진행도를 0과 1 사이 값으로 예측한다. 길이가 *T*인 원 시연에서 0부터 센 프레임 인덱스가 *i*면 정답은 *i / (T − 1)*이다. 예를 들어 전체 11프레임 중 인덱스 8, 9, 10을 역순으로 보여 주면 정답도 차례로 1.0, 0.9, 0.8이 된다. 새 영상이 들어올 때마다 진행도가 올라간다고 예측해서는 맞힐 수 없는 예다. 되감은 구간은 진행도를 학습하는 데만 사용하므로 거꾸로 재생한 손동작에 로봇 action label을 붙일 필요가 없다. 진행도 제곱 오차에 주는 가중치는 0.5다. 이 loss로 학습한 시각 이력이 gated residual adapter를 통해 action expert에도 전달된다. 앞서 펜을 넣은 장면을 명시적으로 저장하는 시점은 planner가 subtask를 바꾸는 순간으로 정해져 있다. [식 2의 progress head](https://arxiv.org/html/2612.15177v1#S5.E2) · [식 5의 학습 목적](https://arxiv.org/html/2612.15177v1#S5.E5)

## 검증 결과

### 같은 과제에서 기록과 첫 장면을 하나씩 빼면

Fill Pen Holder에서 event 기록을 빼면 success rate가 21.3%에서 5.3%로 떨어졌고, 처음 장면만 빼면 17.3%였다. 저자들은 과제를 완전히 마친 비율과 별도로 중간까지 성공한 실행에도 점수를 매긴다. Event 기록을 빼면 이 부분 진행 점수도 41.2점에서 14.6점으로 낮아지고, anchor만 빼면 29.5점이다. 완전 성공률의 하락폭으로 비교하면 실행 중 누적한 기록이 사라질 때가 16.0%p, 첫 장면이 사라질 때가 4.0%p다. Memory module 전체를 뺀 결과는 성공률 6.0%, 점수 15.4점이다. 이 과제에서는 시작 배치가 어땠는지만 알아서는 실행 중 무엇을 옮겼는지 보존한 효과를 얻기 어렵다. 같은 표의 Fill Pen Holder, Make Kong, Cover Blocks 세 과제 평균은 전체 모델 25.3%·33.7점, memory module 제거 시 17.6%·23.0점이다. Make Kong에서는 anchor를 빼면 오히려 33.3%에서 34.7%로 올랐다. 표 5는 구성별 trial 수나 신뢰구간을 제시하지 않아 이 작은 차이의 정밀도는 알 수 없다. [같은 과제의 구성별 비교, 표 5](https://arxiv.org/html/2612.15177v1#S6.T5)

RoboMemArena는 전체 과제를 완전히 마친 비율(TSR)과 각 시행에서 마친 단계의 비율을 평균한 값(CSR)을 함께 보고한다. 앞 장면의 정보가 가려지는 Occlusion 범주에서 memory module을 쓰면 TSR이 20.2%에서 52.0%로, CSR이 35.2%에서 68.6%로 오른다. 전체 benchmark에서는 완전 성공률이 29.9%에서 51.5%가 된다. 한편 progress head를 겨냥한 별도의 실험은 LIBERO-PLUS 과제 세 개에서 모든 perturbation 범주를 평가했다. 평균 성공률은 head를 빼면 73.1%, head를 쓰되 되감기를 빼면 66.9%, 둘 다 적용하면 76.2%다. 그중 그릇을 아래 서랍에 넣고 닫는 과제에서 같은 순서로 74.0%, 70.4%, 80.3%였다. 따라서 downstream 효과는 진행도를 가르치는 방식에 따라 방향까지 달라진다. 표의 측정값은 조작 성공률이므로 head가 실제로 영상의 어떤 단서에 의존했는지까지 특정할 수는 없다. [RoboMemArena 표 2](https://arxiv.org/html/2612.15177v1#S6.T2) · [LIBERO-PLUS 표 6](https://arxiv.org/html/2612.15177v1#S6.T6)

연속 pretraining의 효과를 볼 때는 checkpoint의 순서를 따라가면 된다. 카메라와 조명 등 외형 조건을 바꾸는 LIBERO-PLUS에서 OpenWAM-α가 69.2%, Stage I이 77.9%, Stage II가 82.6%였다. 논문은 LIBERO와 LIBERO-PLUS에서 과제당 50 rollout을 실시했다고 명시한다. RoboDojo 전체 평균 성공률도 같은 순서로 11.92%, 14.11%, 16.24%가 된다. 다만 단계를 하나 더 학습하면 새로운 데이터에 대한 노출과 학습량이 함께 늘어난다. 이 수치들은 각 checkpoint를 downstream에 적용했을 때 얻은 결과다. 기존 자료를 15% 다시 쓴 선택의 효과를 따로 구하려면 같은 양의 학습을 진행하면서 replay 비율을 바꾼 조건이 필요하다. [단계별 결과, 그림 1](https://arxiv.org/html/2612.15177v1#S0.F1) · [RoboDojo 표 1](https://arxiv.org/html/2612.15177v1#S6.T1) · [평가 횟수](https://arxiv.org/html/2612.15177v1#S6.SS1)

### 실물 로봇 세 종류에서 장면을 바꾼 결과

저자들은 실물 18개 과제 각각에 대해 시연 200개를 수집했고, 실물 데이터로 2 epoch 동안 supervised fine-tuning했다. 양팔 AgileX Piper, 단일 팔 Franka Research 3, 양팔 ARX X5가 쉬움·중간·어려움 각 난도에서 두 과제씩 맡는다. Piper와 Franka에는 Intel RealSense D435i, X5에는 D405 카메라를 사용했으며 논문이 명시한 영상 신호는 RGB다. 개별 과제에서 어느 위치의 카메라 영상을 사용했는지는 열거하지 않는다. 중간 난도의 Store Block 사진에서는 로봇이 블록을 서랍에 넣고 닫는다. 마지막 프레임만 보면 블록을 넣은 과정은 보이지 않는다. 같은 난도의 Retrieve Block에서는 Franka가 상자를 열고 안의 블록을 접시로 옮긴다. 두 경우 모두 과제 완료 여부를 채점하지만 표에는 한 수준의 여섯 과제를 합친 값이 실려 있어 둘 중 특정 동작의 개별 성공률은 알 수 없다. [실물 장비와 평가](https://arxiv.org/html/2612.15177v1#S6.SS3) · [과제 장면, 그림 6](https://arxiv.org/html/2612.15177v1#S6.F6)

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

| 실물 과제 | π0.5 성공률, ID / OOD | OpenWAM-α 성공률, ID / OOD | Atom-0.5 성공률, ID / OOD |
| --- | ---: | ---: | ---: |
| 쉬움 6개 | 87.5% / 73.3% | 80.8% / 75.8% | 85.0% / 78.3% |
| 중간 6개 | 55.8% / 34.2% | 65.0% / 49.2% | 69.2% / 59.2% |
| 어려움 6개 | 38.3% / 15.8% | 40.8% / 17.5% | 46.7% / 21.7% |
| 전체 18개 | 60.6% / 41.1% | 62.2% / 47.5% | 66.9% / 53.1% |

**ID**는 학습 장면과 유사하게 정돈한 배치다. **OOD**에서는 물체 위치, 방해 물체, 목표 배치나 높이, 조명, 지시의 표현을 바꾼다. 평가 단위는 과제당 20회이고 OOD의 20회에는 이 다섯 변형을 무작위로 배정했다. 중간 난도에서 ID에서 OOD로 넘어갈 때의 하락폭은 Atom 10.0%p, OpenWAM-α 15.8%p다. 하지만 어려운 과제에서는 Atom도 25.0%p 떨어져 OOD에서 다섯 번 중 한 번가량만 끝까지 성공했다. 쉬운 ID 과제의 최고값은 π0.5의 87.5%다. 원문에는 난도별 평균이 실려 있고 신뢰구간이나 변형 종류별 결과는 없다. 전체 OOD에서 관측한 OpenWAM-α 대비 5.6%p 이득은 두 완성 시스템을 같은 과제 모음에서 시험했을 때의 차이다. 실물에서 event memory만 끈 행이 없으므로 이 차이 중 기억이 설명하는 몫은 표 4에서 산출할 수 없다. [실물 성공률, 표 4](https://arxiv.org/html/2612.15177v1#S6.T4) · [OOD 배정 방식](https://arxiv.org/html/2612.15177v1#S6.SS3)

## 추가 분석

다른 순차 조작 과제에도 가져갈 수 있는 선택은 이전 subtask의 설명이 새 지시로 교체되는 바로 그때 완료 근거를 보관하는 것이다. Fill Pen Holder에서는 첫 장면과 누적 event 기록을 하나씩 뺀 덕분에, 어느 쪽이 다음 동작에 더 기여했는지 같은 과제 안에서 비교할 수 있다. [식 1](https://arxiv.org/html/2612.15177v1#S5.E1) · [표 5](https://arxiv.org/html/2612.15177v1#S6.T5)

**확인 제안.** 중간 결과가 가려지는 실물 과제에서 현재 영상, 첫 장면, 전체 지시는 같게 두고 다른 단계의 event 기록을 주입해 볼 수 있다. 그때 선택한 다음 subtask와 최종 완료율을 함께 비교하면, 보관한 기록이 실제 로봇의 결정까지 바꿨는지 확인할 수 있다. [실물 과제, 그림 6](https://arxiv.org/html/2612.15177v1#S6.F6)

### 관련 논문

- [Isaac 0.5에서 사람 영상의 규모를 늘렸을 때의 변화](/paper/p/2612.07098/)
- [DexWAM이 1인칭 영상과 로봇 행동에서 배우는 방법](/paper/p/2612.09718/)
- [HWM-0가 사람 영상에서 로봇 동작을 학습하는 과정](/paper/p/2612.24933/)
