---
layout: paper-brief
nav_exclude: true
section: paper
title: "TCR-ARM: Tactile Context Representation and Action Refinement for Contact-Rich Robotic Manipulation"
description: "TCR-ARM reached 70.3% on six real robot tasks versus 65.6% with independent tactile dropout. Why does pairing the two routes matter at identical dropout rates?"
paper_id: arxiv:2612.46047
permalink: /paper/p/2612.46047/
comment_id: paper-2612.46047
date: '2026-12-31'
published_on: '2026-12-29'
language: en
comments: true
authors: ["Shilin Zhu", "Xincheng Yang", "Haonan Jiang", "Hang Sheng", "Jingyi Wu", "Boyan Li", "Qingdong Xu", "Chengpeng Quan", "Zhengxue Cheng", "Daolin Ma"]
affiliations: ["Shanghai Jiao Tong University", "Xense Robotics", "Fudan University", "Northeastern University"]
venue: "ICLR 2027 (accepted)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46047v1
aliases: ["TCR-ARM", "Tactile Context Representation", "Action Refinement", "Route-Aware Tactile Pretraining", "RAT", "Xense Photon", "Flexiv Rizon4", "Qwen3.5-2B"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46047v1
  - label: Project
    url: https://zhushil.github.io/tcrarm/
  - label: Robot demos
    url: https://zhushil.github.io/tcrarm/#demos
summary: "TCR-ARM keeps touch available to track a task even when wrist vision suppresses a local correction. On six real robot tasks, adding pretraining examples with touch masked or context alone raised mean success from 59.4% to 70.3%."
summary_ko: "TCR-ARM은 손목 영상에 따라 동작 보정을 줄일 때도 촉각으로 작업 진행 상황을 파악할 수 있게 한다. 두 경로를 항상 함께 쓰던 pretraining에 촉각을 끄거나 context만 쓰는 경우를 섞자 실물 6개 task의 평균 success rate가 59.4%에서 70.3%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.representation-learning, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, goal.success-improvement, release.demo-video]
featured_tags: [family.vla, sensormodel.xense, fusion.gating, trainstage.pretraining, metric.real-robot-success-rate]
conditions:
  - label: "TCR-ARM · Qwen3.5-2B VLM and continuous action expert · 40 steps, 20 values per step"
    source: "§§3.1–3.4, Fig. 2, Eqs. 2–4 and 8–9, project page Method"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vla, family.vlm, lineage.vlm, system.end-to-end-policy, backbone.transformer, adapt.module-addition, adapt.input-extension, learning.imitation-learning, mechanism.flow-matching, objective.velocity-prediction, fusion.token-injection, fusion.cross-attention, fusion.gating, fusion.concatenation, action.cartesian-pose, action.gripper-command, modality.language, modality.proprioception, execution.action-chunking, execution.asynchronous-inference, acceleration.caching, inference.multi-step, inference.sampling]
  - label: "Shared tactile encoder · DINOv3 ViT-B/16 trained with the policy · four frames per side, 128 dense and 32 compact tokens"
    source: "§§3.1–3.2, Fig. 2, Eq. 1"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, family.tactile-encoder, lineage.vision-encoder, trainstage.pretraining, trainstage.post-training, backbone.transformer, adapt.module-addition]
  - label: "Route-aware tactile pretraining · 1,000 hours of handheld UMI and 500 hours of robot data across 128 tasks · target tasks held out"
    source: "§§3.3–3.4, Eqs. 5–9, project page Method"
    tags: [methodrole.proposed-method, family.vla, trainstage.pretraining, traincoverage.multi-task-training, learning.imitation-learning, modality.touch, datasource.real-world-data, datasource.human-demonstrations, datasource.robot-demonstrations, annotation.action-label, annotation.contact-label, split.task-split, heldfrom.pretraining-holdout]
  - label: "Auxiliary targets · frozen V-JEPA 2.1 head-camera features and a separate contact classifier for the two sides"
    source: "§3.4, Eqs. 6–9, §4.8 and project page Gate Interpretability"
    tags: [methodrole.proposed-method, trainstage.pretraining, trainstage.post-training, fusion.film, taskgen.forecasting, taskgen.classification, annotation.contact-label]
    sensors:
      - [cameraview.head-camera, origin.derived, use.training-target, stage.training-only]
      - [modality.touch, signal.contact-binary, origin.derived, use.training-target, stage.training-only]
  - label: "TCR-ARM · six physical tasks on Flexiv Rizon4 arms · 100 demonstrations per task, 20 trials per task for each of three seeds"
    source: "§§3.1, 3.4 and 4.1, Table 1, Fig. 3, project page Method and Real-Robot Rollouts"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vla, lineage.vlm, trainstage.post-training, armcount.bimanual, morphology.two-finger, scenario.tabletop, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, task.grasping, task.insertion, task.assembly, task.wiping, object.sustained-contact, datasource.real-world-data, datasource.robot-demonstrations, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, ablation.with-touch, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors: &robot_inputs
      - [modality.touch, sensormodel.xense, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Dream-Tac · six physical tasks · mean 54.4%"
    source: "§4.1 and Table 1"
    tags: &comparison [methodrole.baseline, trainstage.post-training, armcount.bimanual, task.insertion, task.assembly, task.wiping, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "N0-VTLA · six physical tasks · mean 49.4%"
    source: "§4.1 and Table 1"
    tags: *comparison
  - label: "Fast-WAM · six physical tasks · mean 41.1%"
    source: "§4.1 and Table 1"
    tags: *comparison
  - label: "VLA-JEPA · six physical tasks · mean 35.6%"
    source: "§4.1 and Table 1"
    tags: *comparison
  - label: "π0.5 · six physical tasks · mean 44.4%"
    source: "§4.1 and Table 1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.post-training, armcount.bimanual, task.insertion, task.assembly, task.wiping, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "Reactive Diffusion Policy · six physical tasks · mean 46.9%"
    source: "§4.1 and Table 1"
    tags: [methodrole.baseline, modelname.rdp, trainstage.post-training, armcount.bimanual, task.insertion, task.assembly, task.wiping, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "Qwen3.5-2B initialization without the 1,500-hour tactile corpus · RAT during post-training"
    source: "§4.1 and Table 1"
    tags: [methodrole.ablation, family.vla, modelname.qwen, trainstage.post-training, ablation.with-touch, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds]
    sensors: *robot_inputs
  - label: "No tactile input · six physical tasks · mean 41.1%"
    source: "§4.3 and Table 2"
    tags: [methodrole.ablation, family.vla, ablation.without-touch, ablation.data-matched, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds]
  - label: "Single and paired tactile routes · fixed, contact, uncertainty and wrist-visual gates"
    source: "§4.3 and Table 2"
    tags: &routes [methodrole.ablation, family.vla, trainstage.pretraining, ablation.with-touch, ablation.data-matched, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors: *robot_inputs
  - label: "Pretraining route masks · full only, whole modality, refinement preserving, two independent distributions and RAT"
    source: "§4.4 and Table 3"
    tags: *routes
    sensors: *robot_inputs
  - label: "Spatial granularity and contact supervision · four substages in each of 20 physical trials per task"
    source: "§4.5 and Fig. 4"
    tags: [methodrole.ablation, family.vla, ablation.with-touch, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, scenario.multi-stage]
    sensors: *robot_inputs
  - label: "Future loss and tactile modulation · four physical tasks · full-task success"
    source: "§4.7 and Table 4"
    tags: [methodrole.ablation, family.vla, ablation.with-touch, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds]
    sensors: *robot_inputs
  - label: "Future feature error with and without tactile modulation · 20 recorded trajectories per task"
    source: "§4.7, Table 5 and Fig. 6"
    tags: [methodrole.ablation, family.vla, ablation.with-touch, protocol.offline-evaluation, evalenv.offline-replay, taskgen.forecasting, dataunit.trajectory, evalcoverage.multi-task-evaluation]
  - label: "Cap Pen · changed background or unseen pen color"
    source: "§4.6 and Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.assembly, robust.visual-shift, protocol.closed-loop-rollout, goal.generalization, metric.success-rate]
    sensors: *robot_inputs
  - label: "Intact paper cup into box · no task-specific demos or fine-tuning"
    source: "§4.6 and Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.pick-and-place, object.fragile-object, unseen.unseen-task, exposure.zero-shot, protocol.closed-loop-rollout, goal.generalization, metric.success-rate]
    sensors: *robot_inputs
figures:
  - image: /paper/p/2612.46047/images/fig2-tactile-routes.png
    alt:
      en: "DINOv3 sends pooled tactile features to Qwen and detailed features to a gated connection on the wrist-camera branch."
      ko: "DINOv3에서 pooling한 촉각 특징은 Qwen으로, 공간 정보를 유지한 특징은 손목 영상 쪽의 gate로 향하는 구조도"
    caption:
      en: "Start at the four tactile frames on the lower right. The short path up changes the wrist tokens. The longer path through spatial pooling reaches the VLM even when the wrist update is small. The dashed box at the top supplies training targets."
      ko: "오른쪽 아래 네 장씩 쌓인 촉각 영상에서 출발한다. 바로 위로 가는 경로는 wrist token을 바꾼다. 이 변화가 작아도 spatial pooling을 거친 경로는 VLM까지 이어진다. 위쪽 점선 상자는 학습에 쓰는 미래 예측 부분이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.46047v1#page=4
  - image: /paper/p/2612.46047/images/fig3-robot-tasks.png
    alt:
      en: "Two grippers handle an optical module, a pipette tip, a test tube, a plate, a pen and a light bulb in six rows of robot images."
      ko: "두 gripper로 광모듈, 피펫 팁, 시험관, 접시, 펜, 전구를 다루는 실물 실험 여섯 줄"
    caption:
      en: "Follow the top row. The fifth panel magnifies the red box in the fourth, so it shows the same instant. Compare the contact close-up with the final view after the gripper opens."
      ko: "첫째 줄을 보자. 다섯 번째 칸은 네 번째 칸의 빨간 상자를 확대한 같은 순간이다. 접촉 부위를 확대한 모습과 gripper가 열린 마지막 장면을 비교해 보자."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.46047v1#page=7
  - image: /paper/p/2612.46047/images/fig7-contact-and-gates.png
    alt:
      en: "Tactile difference images at two times and an insertion trace comparing the learned gate with and without route-aware pretraining."
      ko: "두 시점의 촉각 차이 영상과 삽입 중 RAT 유무에 따른 gate 변화 그래프"
    caption:
      en: "Read the blue image difference against the left axis and both gates against the right. During sustained contact the orange curve peaks again at insertion while the green curve stays relatively level. The dashed line labels contact."
      ko: "파란색 영상 차이는 왼쪽 축, 두 gate는 오른쪽 축을 따른다. 접촉이 이어지는 동안 주황색 곡선은 삽입할 때 다시 치솟지만 녹색 곡선은 비교적 평평하다. 점선은 contact label을 정하는 기준이다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.46047v1#page=10
---

## At a Glance

- **Problem.** A gripper can stay in contact as it carries an optical module and as it presses the module into its socket. A single contact flag says little about when to correct the motion.
- **Contribution.** TCR-ARM keeps a compact account of touch in a vision-language model (VLM) and lets wrist images control how much local detail reaches the action expert.
- **Novelty.** During route-aware tactile pretraining (RAT), the policy sometimes has to act on tactile context alone. Whenever it can use detailed tactile updates, it also has the context.
- **Evidence.** On six real tasks with Flexiv Rizon4 arms, mean success reached 70.3%, against 54.4% for Dream-Tac and 59.4% for the same two routes always enabled during pretraining.
- **Limitation.** The improvement varies with the task. On optical module insertion, giving the policy tactile context alone actually lowered success from 25.0% to 20.0%.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What if the optical module catches on the edge?

The gripper on the left of the first row below carries a module toward a socket. Now imagine pausing just as its leading edge reaches the opening. In one possible continuation the module slides in. In another it catches on the rim. The distances visible to the cameras can be nearly identical. The useful question for the next motion is how the contact changed as the gripper advanced. The authors use the blocked edge to explain the problem. The photographs show a representative execution, and the paper gives no count of such jams. [§1](https://arxiv.org/pdf/2612.46047v1#page=2) · [Fig. 3](https://arxiv.org/pdf/2612.46047v1#page=7)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

The task requires inserting the module and pressing it firmly into place. A grasp alone earns no success. After the gripper opens, the disappearance of contact helps establish that the release happened. A correction based on a slight change in an unloaded sensor could now disturb withdrawal. TCR-ARM gives the policy a way to keep the first piece of information while attenuating the second. [Robot demonstrations and completion criteria](https://zhushil.github.io/tcrarm/#demos) · [§1](https://arxiv.org/pdf/2612.46047v1#page=2)

### How four frames reach two parts of the policy

At a policy request, the robot supplies the instruction, a head-camera image, both wrist-camera images, robot state and a short tactile history from each side. The authors identify the tactile sensors as Xense Robotics Photon. For each side, a shared encoder starts from DINOv3 ViT-B/16 weights and learns jointly with the policy. It maps each 128 × 128 tactile image to an 8 × 8 patch grid. [§3.1](https://arxiv.org/pdf/2612.46047v1#page=3) · [Project hardware and method](https://zhushil.github.io/tcrarm/#method)

Each patch gets a relative time embedding. The current frame supplies queries, and all four frames, including the current one, supply keys and values. A patch in the current contact area can retrieve features from before the press while the output keeps the grid of the current frame. Invalid frames and patches are masked. Concatenating the two sides yields 128 dense tokens, called D. Pooling each 2 × 2 region and applying two Transformer blocks produces 16 tokens per side, or 32 compact tokens C. [Eq. 1](https://arxiv.org/pdf/2612.46047v1#page=4)

**What the robot is doing.** The Qwen3.5-2B prefix contains head-image tokens, C, the instruction, state and 16 future task tokens in that order. The last group can attend to everything before it. Shared attention lets the action expert read the prefix while keeping noisy actions out of the prefix computation. The next time the robot looks, it builds C again from the latest four frames. Persistent here means that this input path stays available throughout control. [Eq. 2](https://arxiv.org/pdf/2612.46047v1#page=4) · [§3.4](https://arxiv.org/pdf/2612.46047v1#page=6)

**How much detail to use.** The wrist image tokens W query D through cross-attention. In parallel, a sigmoid gate maps W to a weight for every token and channel. The network multiplies the retrieved tactile values by those weights, projects the result through a matrix initialized to zero and adds it back to W. The gate scales a change to a visual feature. A gate of 0.8 has no direct interpretation in millimeters of motion or newtons of force. [Eqs. 3–4](https://arxiv.org/pdf/2612.46047v1#page=4)

After release, a small gate can suppress the update to the wrist tokens while the action expert still reads the loss of contact through the prefix. If every tactile token is invalid, the model skips the update entirely. A valid image of an unloaded pad can still carry information. This distinction matters when interpreting a zero contact label. [§3.2](https://arxiv.org/pdf/2612.46047v1#page=5)

The direction of attention determines which feature changes. In [WiTac, each finger queries wrist image patches](/paper/p/2611.21057/) and the result stays attached to that finger. In TCR-ARM, the result stays attached to a wrist image token. [SuTaR learns residuals at four sites inside the action expert](/paper/p/2612.40558/) and checks proposed training targets with another pass through the policy. Here the action expert receives wrist tokens that already incorporate the update.

### Teaching the two routes different jobs

The pretraining data cover 128 tasks over 1,500 hours, including 1,000 hours from handheld Universal Manipulation Interfaces (UMI) and 500 from robots. The authors exclude the downstream tasks and their demonstrations. RAT samples three pairs of switches uniformly. The first switch controls access to C, the second to the residual added to W. [§3.3, Eq. 5](https://arxiv.org/pdf/2612.46047v1#page=5) · [Training protocol](https://arxiv.org/pdf/2612.46047v1#page=6)

| Switches | What the action expert can use | What changes in training |
| --- | --- | --- |
| (0, 0) | Vision, language and state | The model masks tactile prefix slots, zeros the tactile input to future prediction and bypasses refinement. |
| (1, 0) | Those inputs plus C | Every effect of touch on the chosen action must travel through the prefix. |
| (1, 1) | C and the updated wrist features | The learned gate can scale the dense update even with both switches on. |

The training objective adds two weighted auxiliary losses to the action loss. Consider a demonstration with a recorded action chunk A. At noise level τ, the input is (1 − τ)A + τε, where ε is Gaussian noise. The action expert predicts ε − A. Training minimizes mean squared error (MSE) on valid action entries, restricting supervision to the suffix the model must generate when part of the action sequence is given. That prepares it to continue a movement already underway. [Eqs. 8–9](https://arxiv.org/pdf/2612.46047v1#page=5) · [Real-time chunking](https://arxiv.org/pdf/2612.46047v1#page=6)

A second loss asks whether the context helps predict what the head camera will see 10, 20, 30 and 40 steps ahead. A frozen V-JEPA 2.1 encoder produces the four feature targets. Attention pooling combines the valid hidden states of C into a vector c. Learned functions of c rescale and shift normalized prediction queries, giving (1 + γ(c)) × LN(q) + β(c). These queries read the head image and future task hidden states. The masked MSE can train the tactile and future task states while gradients stop at the head-image input to this predictor. [Eq. 6](https://arxiv.org/pdf/2612.46047v1#page=5)

For the third loss, a separate classifier reads the pooled compact features of each side. A change greater than 5% from a static tactile reference supplies a positive contact label. Binary cross-entropy averages over sides with valid labels, even in state (0, 0). With no valid labels its contribution is zero. This teaches the encoder about contact even on a sample where the action expert cannot access touch. The learned wrist gate receives no threshold command. [Eqs. 7–9](https://arxiv.org/pdf/2612.46047v1#page=5) · [Contact labeling](https://zhushil.github.io/tcrarm/#analysis)

### From the press to the next observation

Post-training uses 100 tactile demonstrations per target task, all three losses and both routes. During execution the contact classifier, future predictor and V-JEPA teacher are inactive. This differs from [EvoTac-VLA, where predicted interaction features enter action generation](/paper/p/2612.09116/). TCR-ARM can issue the next command without running its future prediction head. [§3.4](https://arxiv.org/pdf/2612.46047v1#page=6)

Each request encodes the new observations once. An 18-layer action expert reuses the prefix attention keys and values over five Euler steps from τ = 1 down to 0, taking the predicted flow from noise toward an action chunk. Each of the 40 rows contains 20 numbers. Each arm gets three position coordinates, six numbers representing rotation and one gripper value. The paper leaves the position units, coordinate frame and control rate unspecified. [§3.1](https://arxiv.org/pdf/2612.46047v1#page=3) · [Project architecture](https://zhushil.github.io/tcrarm/#method)

Real-time chunking overlaps current execution with the next request. Fresh evidence of a blocked edge can enter at that request. The five solver steps reuse the same prefix. The authors give no fixed number of executed commands between requests, explicit retry rule or timeout for a jam. In the optical module example, the outcome that counts is whether the robot seated the part. The gate trace below helps explain how the policy could change its behavior while holding the part. [§§3.4–4.1](https://arxiv.org/pdf/2612.46047v1#page=6)

## Evidence

### Which comparisons explain the 70.3%?

The authors ran their own six tasks on two Flexiv Rizon4 arms with grippers. Each method had 20 trials per task and condition for each of three training seeds, giving 60 trials per task. The score equally weights the six task success rates. The ± values below are standard deviations across seeds. The six external baselines each started from their own released weights and used the same 100 demonstrations per target task. [§4.1 and Table 1](https://arxiv.org/pdf/2612.46047v1#page=6)

| Real robot · full task | Dream-Tac | TCR-ARM | What counted at the end |
| --- | ---: | ---: | --- |
| Wipe Plate | 33.3% | 60.0% | Remove the stains and put the plate down |
| Attach Pipette Tip | 23.3% | 43.3% | Tip stays attached when the pipette is set down |
| Insert Optical Module | 38.3% | 58.3% | Press the module into place |
| Cap Pen | 81.7% | 91.7% | Put the capped pen down |
| Insert Test Tube | 91.7% | 98.3% | Tube stands upright in the rack |
| Screw Light Bulb | 58.3% | 70.0% | Bulb lights up |
| **Mean** | **54.4 ± 0.48%** | **70.3 ± 1.27%** | [Task criteria](https://zhushil.github.io/tcrarm/#demos) |

Dream-Tac had the strongest baseline mean, 15.9 percentage points below TCR-ARM. On the light bulb, RDP and N0-VTLA each reached 66.7%, leaving just 3.3 percentage points to TCR-ARM. On the module, Dream-Tac led the baselines and the difference was 20.0 points. These differences include everything that varies between policies, including their prior training.

Even the 64.4% row without tactile pretraining starts from Qwen3.5-2B weights and moves RAT into task training. The 5.9-point gap to the full system includes that schedule change. [Table 1 and §4.1](https://arxiv.org/pdf/2612.46047v1#page=6)

[Table 2](https://arxiv.org/pdf/2612.46047v1#page=7) holds the pretraining and task data fixed. With neither tactile route, success averaged 41.1%. Compact context alone gave 46.9%, but restricting that context to contact dropped the mean to 43.1%. On the module alone, context scored 20.0% against 25.0% without touch. Keeping a compact signal available helps on average and still leaves this particular insertion unresolved.

Dense refinement alone averaged 38.6% ungated and 46.9% with the wrist gate. With both routes available and RAT off, the fixed gate reached 42.2%, the contact gate 52.8% and the learned wrist gate 59.4%. The last comparison separates the choice of gate from the subsequent change in pretraining. [§4.3](https://arxiv.org/pdf/2612.46047v1#page=8)

### Equal dropout rates, different pairings

Suppose pretraining draws nine masks. The middle columns below give expected counts, calculated from the sampling rules. The robot always has both routes during post-training and evaluation in this experiment. [§4.4 and Table 3](https://arxiv.org/pdf/2612.46047v1#page=8)

| Pretraining | Neither | Context only | Refinement only | Both | Six-task success |
| --- | ---: | ---: | ---: | ---: | ---: |
| Both always on | 0 | 0 | 0 | 9 | 59.4 ± 1.27% |
| Independent dropout | 2 | 4 | 1 | 2 | 65.6 ± 0.48% |
| RAT | 3 | 3 | 0 | 3 | 70.3 ± 1.27% |

Both variable schedules give context six chances in nine and refinement three. Independent dropout hides context with probability 1/3 and keeps refinement with probability 1/3, so the combination occurs with probability 1/9. RAT assigns all three expected refinement opportunities to examples that also carry context. It actually gives **fewer** context-only examples than independent dropout.

The 4.7 percentage point gain survives matching how often each route is available. All four joint probabilities change, so the experiment cannot assign the entire gain to excluding the refinement-only state. Optical module insertion rose from 53.3% to 58.3% in this comparison. The larger 10.9-point mean gain uses a different starting point, the first row with both routes always on.

{% assign gate = page.figures[2] %}
{% include paper-figure.html figure=gate lang="en" %}

In the illustrated insertion, the blue curve stays above the contact threshold as the gripper carries the part and pushes it in. The orange gate falls during the steady hold, rises again during insertion and falls after release. The authors also report approximate median gates of 0.10, 0.35 and 0.70 for no contact, static contact and dynamic contact across 60 episodes, ten per task. The trace and the medians show when the gate changes. Neither directly measures how far the robot would have moved with a different gate. [Fig. 7](https://arxiv.org/pdf/2612.46047v1#page=10) · [Project gate statistics](https://zhushil.github.io/tcrarm/#analysis)

### Three scores on the same four tasks

The authors revisit plate wiping, tip attachment, module insertion and pen capping with different scoring rules. For future prediction they keep tactile tokens in the prefix even when they remove the scale and shift in Eq. 6. This isolates what explicit tactile modulation contributes beyond simply letting the VLM see touch.

| Setting | Comparison | Result |
| --- | --- | --- |
| Real robot · 20 trials per task, four substages each | Dense tokens throughout, compact throughout, compact context plus dense refinement | Mean stage success 73.8%, 79.7%, 85.0% [Fig. 4](https://arxiv.org/pdf/2612.46047v1#page=8) |
| Real robot · 20 trials per task per seed, three seeds | No future prediction, prediction without tactile modulation, full model | Full-task success 50.8%, 56.7%, 63.3% [Table 4](https://arxiv.org/pdf/2612.46047v1#page=10) |
| Offline · 20 trajectories per task | Prediction without tactile modulation, full model | Mean feature MSE 0.534, 0.421 [Table 5](https://arxiv.org/pdf/2612.46047v1#page=10) |

In the stage test, removing the contact loss lowered the mean from 85.0% to 73.1%. That result gives a reason to train the contact classifier even though the robot runs without it. [Fig. 4 and §4.5](https://arxiv.org/pdf/2612.46047v1#page=8)

The module makes the distinction tangible. A trial can reach the opening and still fail to seat the part. Its mean stage score was 77.5% with the two resolutions, while complete insertion reached 58.3%. Four checkpoints on one run give 80 stage observations in 20 runs. Treating those 80 as independent insertion attempts would overstate the evidence. [§§4.5–4.7](https://arxiv.org/pdf/2612.46047v1#page=9)

### Where the contact stays familiar

Changing the pen color or the background preserves how the cap fits. TCR-ARM scored 85% under each change, down from 90% in the original condition of this separate test. Dream-Tac went from 80% to 65% and 70%, respectively. The authors also tried a new task without task-specific demonstrations or fine-tuning. The robot had to place a paper cup in a box without damaging it. TCR-ARM succeeded in 40% of trials, versus 10% for π0.5 and 5% each for Dream-Tac and N0-VTLA. Changing appearance while preserving the mechanics and attempting an unseen task with a fragile object test different kinds of transfer. [§4.6 and Fig. 5](https://arxiv.org/pdf/2612.46047v1#page=9)

## Further Analysis

The reusable idea is to give the policy practice using a contact history while withholding the route that can immediately alter wrist features.

**Limitation (my reading).** The [insertion trace](https://arxiv.org/pdf/2612.46047v1#page=10) cannot tell us whether the benefit comes from correcting a blocked approach or preventing an unnecessary move after release.

**Proposed check.** On matched module placements, keep compact context active and suppress the dense update only during insertion or only after release. Record seating before release and displacement during withdrawal alongside final success.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 광모듈을 집어 옮길 때도 소켓에 밀어 넣을 때도 gripper는 모듈에 닿아 있다. 접촉 여부만 알면 언제 동작을 고쳐야 할지 판단하기 어렵다.
- **기여.** TCR-ARM은 촉각을 요약해 vision-language model(VLM)에 계속 전달한다. 국소적인 접촉 변화가 action expert에 얼마나 반영될지는 손목 영상으로 조절한다.
- **Novelty.** Route-aware tactile pretraining(RAT)은 촉각 정보 중 context만 쓸 수 있는 상황에서도 행동을 학습시킨다. 세밀한 보정 경로를 열 때는 반드시 context도 함께 준다.
- **검증.** Flexiv Rizon4로 수행한 실물 6개 task의 평균 success rate는 TCR-ARM 70.3%, Dream-Tac 54.4%, pretraining에서 두 경로를 항상 함께 연 모델 59.4%였다.
- **한계.** 촉각을 넣은 효과는 과제마다 다르다. 광모듈 삽입에서는 촉각 없이 25.0%였던 success rate가 context만 넣자 20.0%로 내려갔다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 광모듈 끝이 소켓 가장자리에 걸린다면

아래 사진 첫 줄에서 왼쪽 gripper가 광모듈을 집어 소켓으로 가져간다. 모듈 끝이 입구에 도달하는 순간 화면을 멈춰 보자. 그대로 밀면 모듈이 안으로 미끄러져 들어갈 수도 있고 가장자리에 걸릴 수도 있다. 카메라에는 두 경우 모두 모듈과 소켓 사이의 거리가 거의 같아 보인다. 다음 동작을 고르려면 모듈을 밀기 시작하면서 접촉이 어떻게 달라졌는지가 중요하다. 모서리에 걸리는 상황은 저자가 문제를 설명하려고 든 예다. 사진은 대표 실행 장면이며 실제로 몇 번 걸렸는지는 보고하지 않았다. [§1](https://arxiv.org/pdf/2612.46047v1#page=2) · [Fig. 3](https://arxiv.org/pdf/2612.46047v1#page=7)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

광모듈을 잘 집어도 삽입에 실패하면 점수를 받지 못한다. 소켓에 넣고 단단히 눌러 끼워야 성공이다. 그다음 gripper를 벌렸을 때 접촉이 사라지면 모듈을 놓았다는 단서가 생긴다. 반면 하중이 사라진 센서의 작은 변화까지 따라 움직이면 손을 빼는 동작을 방해할 수 있다. TCR-ARM은 손을 놓았다는 정보는 남기면서 그 순간의 자세 보정은 줄일 수 있게 설계했다. [저자 시연과 과제별 성공 조건](https://zhushil.github.io/tcrarm/#demos) · [§1](https://arxiv.org/pdf/2612.46047v1#page=2)

### 네 장의 촉각 영상이 두 경로로 갈라지는 지점

Policy를 한 번 호출할 때 언어 지시, head camera 영상 한 장, 양쪽 wrist camera 영상, 로봇 상태와 좌우 촉각 영상 이력을 함께 읽는다. 저자가 프로젝트 페이지에 밝힌 센서는 Xense Robotics Photon이다. 양쪽에 같은 tactile encoder를 쓴다. DINOv3 ViT-B/16 가중치에서 출발해 policy와 함께 학습하며, 128 × 128 촉각 영상 한 장을 가로세로 8개씩의 patch로 나눈다. [§3.1](https://arxiv.org/pdf/2612.46047v1#page=3) · [저자 장비 및 구조 설명](https://zhushil.github.io/tcrarm/#method)

어느 시점에 찍은 patch인지 구별하도록 각각에 relative time embedding을 더한다. 현재 영상의 patch가 query를 만들고, 현재와 직전 세 장을 합친 네 장 전체에서 key와 value를 얻는다. 현재 접촉 부위에 해당하는 patch가 누르기 전의 특징까지 찾아볼 수 있다. 출력 격자는 현재 영상의 위치를 그대로 따른다. 유효하지 않은 frame과 patch는 가린다.

이렇게 얻은 좌우 격자를 이어 붙이면 공간 정보를 촘촘히 남긴 token D가 128개다. 각 격자에서 2 × 2 영역마다 하나로 묶고 Transformer block 두 개를 통과시키면 한쪽에 16개, 양쪽을 합쳐 32개의 compact token C가 나온다. 이후 두 표현은 서로 다른 용도로 쓰인다. [Eq. 1](https://arxiv.org/pdf/2612.46047v1#page=4)

**작업이 어디까지 진행됐나?** Qwen3.5-2B가 먼저 읽는 token 묶음인 prefix에는 head camera 특징, C, 언어 지시, 로봇 상태, 미래 예측에 쓸 future task token 16개가 차례로 들어간다. 맨 뒤의 token은 앞에 있는 정보를 모두 참조할 수 있다. Shared attention을 통해 action expert는 prefix를 읽지만, prefix를 계산할 때는 noise를 더한 action이 보이지 않는다. 다음 호출 때는 그때의 최근 네 장으로 C를 새로 만든다. 촉각 context가 계속 유지된다는 말은 제어하는 내내 이 입력 경로가 열려 있다는 뜻이다. [Eq. 2](https://arxiv.org/pdf/2612.46047v1#page=4) · [§3.4](https://arxiv.org/pdf/2612.46047v1#page=6)

**어느 부분을 얼마나 고칠까?** 손목 영상 token W가 cross-attention으로 D에서 필요한 촉각 특징을 읽는다. 동시에 W를 입력받은 sigmoid gate가 token별로, 다시 각 token의 채널별로 가중치를 계산한다. 읽어 온 촉각 특징에 이 값을 곱하고 0으로 초기화한 행렬로 projection한 뒤 원래 W에 더한다. 이렇게 더하는 값이 residual이다. Gate가 0.8이어도 gripper를 몇 mm 옮길지, 힘을 몇 N 줄지는 알 수 없다. 이 단계에서 바뀌는 양은 손목 영상의 특징이다. [Eqs. 3–4](https://arxiv.org/pdf/2612.46047v1#page=4)

모듈을 놓은 뒤 gate가 작아져 손목 영상 token을 거의 바꾸지 않아도 action expert는 prefix에서 접촉이 사라졌다는 정보를 읽을 수 있다. 양쪽 촉각 token이 모두 유효하지 않으면 보정 계산 자체를 건너뛴다. 정상 센서가 찍은 무접촉 영상에는 여전히 쓸 만한 정보가 있다. 따라서 contact label이 0인 상황과 영상을 쓸 수 없는 상황을 구별해야 한다. [§3.2](https://arxiv.org/pdf/2612.46047v1#page=5)

어느 쪽이 query를 만드느냐에 따라 정보가 쌓이는 위치도 달라진다. [WiTac에서 손가락별 token이 손목 영상 patch를 읽으면](/paper/p/2611.21057/) 그 결과는 해당 손가락의 표현에 남는다. TCR-ARM에서는 손목 영상 token에 남는다. [SuTaR는 action expert 내부 네 곳에 더할 residual을 학습하고](/paper/p/2612.40558/) policy를 한 번 더 실행해 학습 목표로 쓸 후보를 검증한다. TCR-ARM의 action expert는 이미 촉각으로 보정한 손목 영상 token을 받는다.

### 두 경로에 서로 다른 역할을 가르치는 방법

Pretraining에는 사람이 들고 움직이는 Universal Manipulation Interface(UMI)로 모은 1,000시간과 로봇 데이터 500시간을 합쳐 128개 task, 총 1,500시간을 썼다. 이후 평가할 task와 그 시연은 미리 제외했다. RAT는 아래 세 조합을 같은 확률로 뽑는다. 앞 숫자가 C를 읽는 경로, 뒤 숫자가 W에 residual을 더하는 경로의 사용 여부다. [§3.3, Eq. 5](https://arxiv.org/pdf/2612.46047v1#page=5) · [학습 절차](https://arxiv.org/pdf/2612.46047v1#page=6)

| 조합 | Action expert가 쓸 수 있는 정보 | 학습할 때 달라지는 점 |
| --- | --- | --- |
| (0, 0) | 영상, 언어, 로봇 상태 | Prefix의 촉각 부분을 가리고 미래 예측에 쓰는 촉각 입력도 0으로 만든다. 보정 경로를 건너뛴다. |
| (1, 0) | 위 입력과 C | 촉각이 행동에 영향을 주려면 반드시 prefix를 거쳐야 한다. |
| (1, 1) | C와 촉각으로 보정한 손목 영상 특징 | 두 경로가 다 열려도 학습한 gate가 세밀한 보정의 크기를 조절한다. |

학습 목표는 action loss에 가중치를 곱한 보조 loss 두 개를 더한 값이다. 먼저 시연자가 수행한 일련의 동작인 action chunk를 A라고 하자. Noise level이 τ일 때 Gaussian noise ε을 섞어 (1 − τ)A + τε를 만들고, action expert는 ε − A를 예측한다. 이 flow matching의 학습 목표는 유효한 action 성분에 대한 평균제곱오차(MSE)를 줄이는 것이다. 이미 실행할 앞부분을 조건으로 줬다면 새로 생성할 뒷부분에만 action loss를 건다. 진행 중인 동작을 이어서 만드는 연습이다. [Eqs. 8–9](https://arxiv.org/pdf/2612.46047v1#page=5) · [Real-time chunking](https://arxiv.org/pdf/2612.46047v1#page=6)

두 번째 loss는 지금의 context로 10, 20, 30, 40 step 뒤에 head camera에 비칠 장면의 특징을 예측하게 한다. 학습 중 고정한 V-JEPA 2.1 encoder로 네 시점의 정답 특징을 만든다. C에 대응하는 유효한 hidden state를 attention pooling해 벡터 c를 얻는다. 이 벡터로 정규화한 예측 query의 크기와 편향을 조절한다. 식으로 쓰면 (1 + γ(c)) × LN(q) + β(c)다.

이 query가 head camera와 future task token의 hidden state를 읽어 예측값을 만든다. 유효한 정답에 대해서만 MSE를 계산한다. 이 오차로 촉각과 future task token 쪽은 학습하되, 예측기에 입력한 head camera 특징 쪽으로는 gradient를 보내지 않는다. [Eq. 6](https://arxiv.org/pdf/2612.46047v1#page=5)

세 번째는 한쪽씩 compact token을 모아 별도 분류기로 접촉 여부를 예측하는 loss다. 정지 상태의 기준 영상과 비교해 촉각 영상 차이가 5%를 넘으면 접촉으로 표시한다. 유효한 label이 있는 쪽만 binary cross-entropy를 평균하고 양쪽 모두 없으면 0으로 둔다. (0, 0)을 뽑아 action expert가 촉각을 못 보는 예시에서도 encoder는 접촉을 배운다. 5% 기준이 손목 영상 gate를 직접 여닫지는 않는다. [Eqs. 7–9](https://arxiv.org/pdf/2612.46047v1#page=5) · [저자의 접촉 판정 설명](https://zhushil.github.io/tcrarm/#analysis)

### 모듈을 누르면서 언제 다시 관측하나

Post-training에서는 과제당 촉각 시연 100개와 세 loss를 그대로 쓰고 두 경로를 모두 연다. 실행할 때는 접촉 분류기, 미래 예측기, V-JEPA teacher를 끈다. [EvoTac-VLA는 예측한 미래 상호작용 특징을 action 생성에 쓴다.](/paper/p/2612.09116/) TCR-ARM은 미래를 예측하는 보조 모듈의 출력을 기다릴 필요가 없다. [§3.4](https://arxiv.org/pdf/2612.46047v1#page=6)

호출할 때마다 새 관측을 한 번 인코딩한다. 18개 층으로 된 action expert는 prefix의 attention key와 value를 재사용하면서 τ를 1에서 0으로 낮추는 Euler 적분을 다섯 번 수행한다. 학습한 flow를 따라 noise에서 action chunk로 이동하는 과정이다. 출력은 40 step × 20차원이다. 각 step마다 한 팔에 위치 좌표 3개, 회전을 나타내는 값 6개, gripper 명령 1개씩이 돌아간다. 위치의 단위와 좌표계, 제어 주파수는 원문에 명시되지 않았다. [§3.1](https://arxiv.org/pdf/2612.46047v1#page=3) · [저자 구조 설명](https://zhushil.github.io/tcrarm/#method)

Real-time chunking은 현재 동작을 실행하는 동안 다음 chunk를 비동기로 요청한다. 모듈이 걸렸다는 새 관측을 반영할 기회는 다음 요청 시점에 생긴다. 다섯 번의 적분에는 같은 prefix를 쓴다. 다음 호출까지 몇 개의 명령을 실행하는지, 부품이 걸리면 어떤 규칙으로 재시도하거나 얼마 뒤 중단하는지는 논문에 없다. 광모듈 과제에서 최종적으로 채점하는 것은 모듈을 소켓에 제대로 끼웠는지다. 아래 gate 기록은 계속 쥔 상태에서도 동작을 달리할 수 있는 이유를 보여준다. [§§3.4–4.1](https://arxiv.org/pdf/2612.46047v1#page=6)

## 검증 결과

### 70.3%를 어떤 조건과 비교할까

저자들은 gripper를 장착한 Flexiv Rizon4 두 팔로 직접 구성한 실물 6개 task를 평가했다. 각 방법과 실험 조건마다 학습 seed 3개를 썼고, seed마다 과제별 20회씩 총 60회 시도했다. 여섯 과제의 success rate에 같은 가중치를 줘 평균을 냈다. ±는 seed 간 표준편차다. 외부 baseline 6개는 각각 공식 공개 가중치에서 출발해 같은 과제별 시연 100개로 추가 학습했다. [§4.1, Table 1](https://arxiv.org/pdf/2612.46047v1#page=6)

| 실물 과제 | Dream-Tac | TCR-ARM | 완료 조건 |
| --- | ---: | ---: | --- |
| 접시 닦기 | 33.3% | 60.0% | 얼룩을 지우고 접시를 내려놓는다 |
| 피펫 팁 장착 | 23.3% | 43.3% | 피펫을 내려놓아도 팁이 붙어 있다 |
| 광모듈 삽입 | 38.3% | 58.3% | 모듈을 눌러 제대로 끼운다 |
| 펜 뚜껑 닫기 | 81.7% | 91.7% | 뚜껑을 끼운 펜을 내려놓는다 |
| 시험관 꽂기 | 91.7% | 98.3% | 시험관이 거치대에 똑바로 선다 |
| 전구 돌려 끼우기 | 58.3% | 70.0% | 전구에 불이 들어온다 |
| **평균** | **54.4 ± 0.48%** | **70.3 ± 1.27%** | [저자 성공 조건](https://zhushil.github.io/tcrarm/#demos) |

Baseline 중 평균이 가장 높은 Dream-Tac과 TCR-ARM의 격차는 15.9%p다. 전구에서는 RDP와 N0-VTLA가 각각 66.7%라서 TCR-ARM과 차이가 3.3%p까지 좁혀진다. 광모듈에서는 Dream-Tac이 가장 강한 baseline이고 차이가 20.0%p다. 이 차이에는 사전학습 이력까지 포함해 policy 사이에 달라진 모든 조건의 영향이 들어 있다.

촉각 pretraining을 뺐다고 표기한 64.4% 모델도 Qwen3.5-2B 가중치에서 시작한다. 게다가 원래 pretraining에서 하던 RAT를 과제별 학습으로 옮겼다. 전체 모델과의 5.9%p 차이에는 RAT를 적용한 시점의 변화도 섞여 있다. [Table 1, §4.1](https://arxiv.org/pdf/2612.46047v1#page=6)

[Table 2](https://arxiv.org/pdf/2612.46047v1#page=7)는 pretraining과 과제별 학습 데이터를 고정하고 촉각 경로를 바꿨다. 두 경로를 모두 뺐을 때 평균은 41.1%다. Context만 쓰면 46.9%로 올랐지만, 접촉이 있을 때만 context를 주면 43.1%로 내려갔다. 광모듈 한 과제만 떼어 보면 context만 쓴 경우가 20.0%, 촉각이 없는 경우가 25.0%다. 요약한 촉각 정보를 계속 주는 설계가 평균적으로는 유리해도 이 삽입 문제까지 해결하지는 못했다.

세밀한 보정만 남기면 gate가 없을 때 평균 38.6%, 손목 영상 gate를 쓸 때 46.9%였다. 두 경로를 모두 쓰되 RAT를 빼고 비교하면 고정 gate 42.2%, 접촉 여부로 정한 gate 52.8%, 손목 영상에서 학습한 gate 59.4%다. 여기까지는 보정량을 어떻게 조절하는지에 따른 차이다. 이 다음에 pretraining 방식을 바꾼다. [§4.3](https://arxiv.org/pdf/2612.46047v1#page=8)

### 각 경로를 끄는 빈도가 같아도 조합은 달라진다

Pretraining에서 경로 조합을 아홉 번 뽑는다고 하자. 표 가운데 네 열은 논문의 확률로 계산한 기대 횟수다. 이 실험에서는 어느 방식을 썼든 post-training과 실물 평가에서 두 경로를 모두 열었다. [§4.4, Table 3](https://arxiv.org/pdf/2612.46047v1#page=8)

| Pretraining | 둘 다 끔 | Context만 | 보정만 | 둘 다 켬 | 6개 task 평균 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 항상 함께 사용 | 0 | 0 | 0 | 9 | 59.4 ± 1.27% |
| 독립 dropout | 2 | 4 | 1 | 2 | 65.6 ± 0.48% |
| RAT | 3 | 3 | 0 | 3 | 70.3 ± 1.27% |

아래 두 행을 가로로 더해 보면 context를 쓰는 횟수는 아홉 번 중 여섯 번, 보정을 쓰는 횟수는 세 번으로 같다. 독립 dropout에서는 context를 끌 확률이 1/3, 보정을 켤 확률이 1/3이므로 보정만 남을 확률은 1/9이다. RAT에서는 보정을 쓸 수 있는 세 번에 모두 context도 있다. 오히려 **context만 연습하는 기회**는 독립 dropout 쪽이 한 번 더 많다.

각 경로를 얼마나 자주 쓰는지까지 맞춰도 RAT가 평균 4.7%p 앞선다. 네 조합의 확률이 모두 바뀌므로 보정만 쓰는 경우를 없앤 효과가 몇 %p인지는 분리할 수 없다. 이 비교에서 광모듈 성공률은 53.3%에서 58.3%로 올랐다. 논문이 강조한 평균 10.9%p 향상은 비교의 출발점이 두 경로를 항상 함께 쓰는 첫 행이다.

{% assign gate = page.figures[2] %}
{% include paper-figure.html figure=gate lang="ko" %}

그림의 삽입 예시에서는 부품을 옮겨 밀어 넣는 동안 파란색 곡선이 접촉 기준선 위에 머문다. 주황색 gate는 안정적으로 쥐고 있을 때 낮아졌다가 삽입할 때 다시 커지고, 부품을 놓은 뒤 작아진다. 저자가 프로젝트에 추가로 공개한 과제당 10회, 총 60개 episode의 gate 중앙값은 무접촉에서 약 0.10, 정적 접촉에서 0.35, 동적 접촉에서 0.70이다. 곡선과 중앙값은 gate가 언제 변했는지 보여준다. 같은 장면에서 gate만 달랐다면 손이 얼마나 더 움직였을지는 이 기록으로 알 수 없다. [Fig. 7](https://arxiv.org/pdf/2612.46047v1#page=10) · [저자 gate 통계](https://zhushil.github.io/tcrarm/#analysis)

### 같은 네 과제를 세 가지 방식으로 채점하면

접시 닦기, 피펫 팁 장착, 광모듈 삽입, 펜 뚜껑 닫기 네 과제는 채점 방식을 달리해 다시 평가했다. 미래 예측 실험에서는 Eq. 6의 크기와 편향 조절을 빼도 prefix 속 촉각 token은 그대로 뒀다. VLM이 이미 촉각을 볼 수 있을 때 그 정보로 예측 query까지 바꾸면 더 도움이 되는지 묻는 비교다.

| 환경과 표본 | 비교 순서 | 결과 |
| --- | --- | --- |
| 실물 · 과제당 20회, 한 번에 4단계 | 양쪽 모두 dense, 양쪽 모두 compact, compact context와 dense 보정 | 단계별 성공률 평균 73.8%, 79.7%, 85.0% [Fig. 4](https://arxiv.org/pdf/2612.46047v1#page=8) |
| 실물 · seed 3개, seed별 과제당 20회 | 미래 예측 제거, 촉각으로 query를 조절하지 않는 예측, 전체 모델 | 최종 성공률 50.8%, 56.7%, 63.3% [Table 4](https://arxiv.org/pdf/2612.46047v1#page=10) |
| Offline · 과제당 궤적 20개 | 촉각으로 query를 조절하지 않는 예측, 전체 모델 | 미래 특징의 평균 MSE 0.534, 0.421 [Table 5](https://arxiv.org/pdf/2612.46047v1#page=10) |

단계별 평가에서는 contact loss를 빼자 평균이 85.0%에서 73.1%로 내려갔다. 실물 실행 때는 꺼 두는 접촉 분류기를 학습에 쓸 이유가 여기에 있다. [Fig. 4, §4.5](https://arxiv.org/pdf/2612.46047v1#page=8)

광모듈을 소켓 입구까지 가져간 뒤 끝까지 밀어 넣지 못해도 중간까지 진행한 점수는 남을 수 있다. 두 해상도를 나눠 쓴 광모듈 과제의 단계별 평균은 77.5%지만, 최종 삽입까지 마친 비율은 58.3%였다. 한 번의 실행에 네 단계가 있어서 20회 실행으로 80개 관찰값이 나온다. 이를 독립적인 삽입 시도 80회로 해석하면 근거의 크기를 과대평가하게 된다. [§§4.5–4.7](https://arxiv.org/pdf/2612.46047v1#page=9)

### 접촉 방식은 같고 겉모습만 바뀐다면

펜의 색이나 배경을 바꿔도 뚜껑을 끼우는 방식은 그대로다. 이 별도 실험에서 TCR-ARM은 원래 조건 90%에서 색과 배경을 따로 바꿨을 때 각각 85%로 내려갔다. Dream-Tac은 80%에서 각각 65%, 70%로 떨어졌다. 저자들은 과제별 시연이나 fine-tuning 없이 새 과제도 시험했다. 종이컵을 찌그러뜨리지 않고 상자에 옮겨야 했다. TCR-ARM은 40%, π0.5는 10%, Dream-Tac과 N0-VTLA는 각각 5%였다. 배경이 달라져도 익숙한 접촉을 이어 가는 능력과 쉽게 손상되는 물체를 다루는 새 과제로 옮겨 가는 능력은 구분해서 읽어야 한다. [§4.6, Fig. 5](https://arxiv.org/pdf/2612.46047v1#page=9)

## 추가 분석

접촉 이력을 활용하는 법을 policy에 가르치려면 그 이력으로 손목 영상 특징을 곧바로 바꿀 수 있는 경로를 일부러 막아 두고 연습시켜 볼 만하다.

**한계(필자의 판단).** [삽입 중 gate 기록](https://arxiv.org/pdf/2612.46047v1#page=10)만으로는 가장자리에 걸린 모듈을 바로잡아서 성공했는지, 놓은 뒤 불필요한 동작을 억제해서 성공했는지 가려내기 어렵다.

**확인 제안.** 모듈의 시작 위치를 맞추고 context는 계속 둔 채, 삽입할 때만 보정을 끄는 조건과 놓은 직후에만 끄는 조건을 비교하자. 손을 놓기 직전의 체결 여부와 손을 빼는 동안의 모듈 이동량을 최종 성공 여부와 함께 기록하면 두 효과를 구분하는 데 도움이 된다.
