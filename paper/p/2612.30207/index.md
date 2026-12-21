---
layout: paper-brief
nav_exclude: true
section: paper
title: "Dexterous In-Hand Reorientation via Proprioceptive World Action Model"
description: "PWAM estimates rotation from finger motion. A simulated Sharpa hand reached 89.90% success on unseen shapes, rising to 97.35% with true orientation feedback."
paper_id: arxiv:2612.30207
permalink: /paper/p/2612.30207/
comment_id: paper-2612.30207
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Zitong Feng", "Jiayi Chen", "Jiangran Lyu", "Li Yi", "He Wang"]
affiliations: ["Peking University", "Tsinghua University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30207v1
aliases: ["PWAM", "Proprioceptive World Action Model", "ProprioAdapt"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30207v1
summary: "PWAM predicts how far an object turns each time the fingers move, letting a hand aim for a specified angle without a camera or tactile sensors. On four unseen shapes in simulation, the Sharpa hand reached 89.90% success with accumulated predictions and 97.35% with true orientation feedback."
summary_ko: "PWAM은 손가락을 움직일 때마다 물체가 얼마나 돌아갈지 예측해 카메라와 tactile sensor 없이 목표 각도에 맞춘다. 시뮬레이션에서 Sharpa 손으로 학습에 쓰지 않은 형상 4종을 돌릴 때 success rate는 예측을 누적하면 89.90%, 실제 방향을 알려 주면 97.35%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.model, artifact.policy, artifact.controller, family.wam, modelscope.specialist-model, role.state-estimator, role.controller, scenario.in-hand, task.in-hand-rotation, taskgen.state-estimation, object.partial-observability, goal.generalization, evalcoverage.multi-embodiment-evaluation]
featured_tags: [family.wam, task.in-hand-rotation, modality.proprioception, transfer.sim-to-real, unseen.unseen-object]
conditions:
  - label: "Isaac Gym · Stage 1 PWAM with privileged object properties and fingertip contact history"
    source: "Fig. 2, §§III-B–C, Eq. 1 and §IV-A"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, learning.online-rl, learning.supervised-learning, objective.forward-dynamics, mechanism.regression, modality.proprioception, datasource.simulation-data, collectionmethod.policy-rollouts, annotation.object-pose, annotation.contact-label, metric.policy-frequency]
    sensors:
      - [site.fingertip, granularity.per-finger, signal.contact-binary, origin.simulated, origin.privileged, use.policy-input, stage.training-only]
  - label: "ProprioAdapt · reconstruct object and contact latents and match the frozen teacher action"
    source: "Fig. 2, §III-D and Eq. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, backbone.mlp, backbone.cnn, fusion.gating, learning.supervised-learning, transfer.distillation, adapt.frozen-backbone, adapt.module-addition, objective.reconstruction, objective.action-regression, modality.proprioception, datasource.simulation-data]
  - label: "Simulated Sharpa hand · Stage 2 on four representative training shapes with estimated orientation"
    source: "§§IV-A–B and Table I"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.seen, metric.success-rate, metric.pose-error]
  - label: "Simulated Sharpa hand · Stage 2 on four unseen shapes with estimated orientation"
    source: "§§IV-A–B and Table II"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, split.object-split, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.pose-error]
  - label: "Simulated Sharpa hand · oracle orientation with Stage 2 object and contact estimates retained"
    source: "§IV-B, Tables I–II, oracle rows"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, ablation.oracle-state, execution.closed-loop, protocol.closed-loop-rollout, exposure.seen, exposure.held-out, unseen.unseen-object, metric.success-rate]
  - label: "Stage 1 PPO · remove the privileged contact representation and compare reward curves"
    source: "§IV-C and Fig. 3"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, learning.online-rl, probe.controlled-ablation, exposure.seen]
  - label: "Simulated Sharpa hand · add joint prediction while withholding PWAM predictions from both adaptation histories"
    source: "§IV-C and Table III"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, objective.forward-dynamics, probe.controlled-ablation, exposure.seen, metric.success-rate, metric.pose-error, metric.energy]
  - label: "Simulated Sharpa hand · compare privileged policy and adaptation with or without prediction history under both orientation sources"
    source: "§IV-C and Fig. 4"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, morphology.five-finger, modality.proprioception, probe.controlled-ablation, exposure.seen, metric.success-rate]
  - label: "Physical 22-DoF Sharpa hand · six objects, orientation integrated from a canonical start"
    source: "§III-C, §IV-D and Figs. 1, 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, eef.dexterous-hand, morphology.five-finger, modality.proprioception, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo]
    sensors:
      - [modality.proprioception, origin.measured, use.policy-input, use.controller-feedback]
  - label: "LEAP Hand simulation · Stage 2 estimated orientation on training and unseen shapes"
    source: "§§IV-A–B, IV-E and Table IV"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, eefmodel.leap-hand, modality.proprioception, execution.closed-loop, protocol.closed-loop-rollout, exposure.seen, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.pose-error]
  - label: "LEAP Hand simulation · oracle orientation on the same two shape sets"
    source: "§§IV-B, IV-E and Table IV, oracle column"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, eefmodel.leap-hand, modality.proprioception, execution.closed-loop, protocol.closed-loop-rollout, ablation.oracle-state, exposure.seen, exposure.held-out, unseen.unseen-object, metric.success-rate]
figures:
  - image: /paper/p/2612.30207/images/fig1-overview.png
    alt:
      en: "A hand turns a cylinder with true and predicted coordinate axes overlaid, above photos of the physical Sharpa hand."
      ko: "원기둥의 실제 방향과 예측 방향을 좌표축으로 겹쳐 보인 그림과 실물 Sharpa 손의 회전 장면."
    caption:
      en: "Follow the faint axes under the cylinder. Each new estimate builds on the previous one, so the separation from the solid axes can persist after a single prediction error."
      ko: "원기둥 아래 옅은 좌표축이 추정 방향이다. 매번 직전 추정에서 출발하므로 한 번 생긴 오차가 짙은 축과의 간격으로 남을 수 있다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.30207v1#page=1
  - image: /paper/p/2612.30207/images/fig2-pwam.png
    alt:
      en: "Two training stages connect object and contact encoders, history modules and the action, joint motion and rotation heads of PWAM."
      ko: "두 학습 단계에서 물체와 접촉 encoder, 이력 모듈, PWAM의 action·관절 변화·회전 예측 head를 연결한 구조."
    caption:
      en: "The upper path supplies information from the simulator. In the lower path, follow the return arrows from the two predictors to the 30-step history. The hand can measure the error in its joint prediction."
      ko: "위쪽 경로는 시뮬레이터가 정보를 준다. 아래쪽에서는 두 예측값이 화살표를 따라 30-step 이력으로 돌아간다. 관절 변화는 손이 직접 예측 오차까지 계산할 수 있다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.30207v1#page=3
  - image: /paper/p/2612.30207/images/fig4-adaptation.png
    alt:
      en: "Success rates for three policies with oracle and predicted feedback, grouped by rotation axis."
      ko: "회전축별로 oracle 및 예측 방향을 쓸 때 세 policy의 success rate를 표시한 막대그래프."
    caption:
      en: "Compare the two lighter bars within one group. Adding prediction history helps Stage 2 even in the Oracle groups, where the simulator already supplies orientation. The vertical scale begins at 0.75."
      ko: "한 묶음에서 옅은 막대 두 개를 비교하면 된다. 시뮬레이터가 방향을 주는 Oracle 묶음에서도 예측 이력을 넣은 Stage 2의 성적이 높다. 세로축은 0.75에서 시작한다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.30207v1#page=6
  - image: /paper/p/2612.30207/images/fig5-sharpa.png
    alt:
      en: "Six physical test objects and sequences of a five-finger Sharpa hand rotating objects about x, y and z."
      ko: "실물 시험 물체 6종과 5지 Sharpa 손으로 x·y·z축을 따라 물체를 돌리는 연속 사진."
    caption:
      en: "Follow the colored cube in the upper z-axis sequence. The changing face is visible to the reader. The controller receives joint readings and its own action history."
      ko: "z축 첫 줄에서 색깔 큐브의 앞면이 바뀌는 모습을 볼 수 있다. 제어기는 관절 측정값과 자신이 내린 명령의 이력으로 회전을 추정한다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.30207v1#page=7
---

## At a Glance

- **Problem.** A hand can keep a symmetric object turning while the fingers hide almost every cue to how far it has turned. A goal-directed turn also requires knowing when to stop.
- **Contribution.** A single policy turns an object about a requested x, y or z axis using the hand’s joint readings and past commands.
- **Novelty.** With each action, PWAM predicts how the object and the fingers will move. It accumulates the predicted rotations and checks its finger predictions against the next joint readings.
- **Evidence.** On four unseen shapes in a simulated Sharpa hand, success averaged 89.90%. Supplying the true orientation while keeping the same estimates of object properties and contact raised it to 97.35%.
- **Limitation.** Rotation errors can accumulate. The physical hand starts from a preset orientation, and the six-object demonstrations leave the hardware success rate unknown.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How much farther should the fingers turn a hexagonal prism?

Take the hexagonal prism in [Table II](https://arxiv.org/pdf/2612.30207v1#page=5), a shape held out of training. The simulated five-finger Sharpa hand starts with a stable grasp drawn from a cache. Suppose the command is to turn the prism 90° about x. This angle is an illustration within the test range. The table reports a distribution of commands. Imagine that one finger sweeps across a face. The prism might turn with that finger, or the finger might slide along the face. Knowing the command alone leaves the angle of the prism uncertain.

The **Proprioceptive World Action Model (PWAM)** learns to predict the outcome of a hand movement as it chooses the movement. Proprioception here means that the hand can read its own joint positions. The hand also remembers what it commanded. The distinction matters when the prism resists a finger. The discrepancy between expected and observed finger motion is available at the next step even when a camera cannot see the prism. [Motivation and related work, §§I–II](https://arxiv.org/pdf/2612.30207v1#page=2)

The command supplies an axis vector and an angle relative to the starting orientation. Applying the requested rotation to that start gives a fixed goal. The simulator provides the starting orientation once. On the physical hand the authors initialize the estimate to a predefined canonical orientation. Thus a real run begins with an assumption about the starting reference. The subsequent goal error is a rotation from the current estimate to the goal. [§III-A](https://arxiv.org/pdf/2612.30207v1#page=3) · [Initialization, Eq. 2](https://arxiv.org/pdf/2612.30207v1#page=4)

### One action and two predictions

At each query the policy backbone receives the previous five actions, the corresponding normalized joint positions, the goal error as a quaternion and the three components of the commanded axis. A quaternion uses four numbers to represent a rotation. Two additional vectors, called latents, summarize what the policy knows about the object and the grasp. Separate heads read the shared representation. The model produces all three outputs for one control step. [Fig. 2 and §III-C](https://arxiv.org/pdf/2612.30207v1#page=3)

| Output | What teaches it in simulation | Where it goes during the turn |
| --- | --- | --- |
| Hand action | Reward for progress and stable manipulation | The hand executes the command and records it. |
| Object rotation increment | Next orientation multiplied by the inverse of the current one | Update the estimated orientation and save the increment. |
| Joint motion | Next joint positions minus current positions | Compare with the measured change and save both the prediction and its error. |

Let `Q` denote object orientation and `q` the vector of hand joint positions. PWAM normalizes its predicted rotation increment to unit length and **multiplies it on the left** of the last estimate. In the paper’s order, `Q̂(t+1) = normalize(Δr̂(t)) ⊗ Q̂(t)`. The next goal error is `Qgoal ⊗ inverse(Q̂(t+1))`. Here ⊗ composes rotations. If the accumulated estimate in our example is a pure 70° turn about x, the next observation calls for 20° more. If the actual prism has turned only 60°, the hand has underestimated the remaining turn by 10°. These numbers illustrate the update in [Eq. 2](https://arxiv.org/pdf/2612.30207v1#page=4).

At the next query the hand can subtract the measured joint change from its prediction. It has no corresponding measurement of the prism’s rotation to subtract. Suppose a joint was expected to move farther than it did. The signed residual `Δq̂(t) − (q(t+1) − q(t))` preserves that mismatch, which can help the model infer what resisted the motion. A residual alone cannot tell the hand exactly how many degrees the prism slipped. Earlier rotation errors can survive the next update.

{% assign learning = page.figures[1] %}
{% include paper-figure.html figure=learning lang="en" %}

### How the hand learns to interpret a mismatch

In **Stage 1**, the simulator can tell the policy what it is holding. One encoder compresses the recent positions of the object, its scale, mass, friction coefficient and center-of-mass offset into eight numbers. A second encoder receives a short history of one contact bit per fingertip and produces 16 numbers. Each bit says whether that tip touches the object. The encoder can distinguish a grasp in which a finger has just lifted from one with uninterrupted support. The simulator supplies these bits during training. [§III-C, pp. 3–4](https://arxiv.org/pdf/2612.30207v1#page=3)

Proximal Policy Optimization (PPO) rewards progress toward the requested angle. Moving away, turning off axis, translating or dropping the object, straying from the starting hand posture, using mechanical power and applying joint torque incur penalties. For each transition the simulator also supplies the two prediction targets in the table. [Equation 1](https://arxiv.org/pdf/2612.30207v1#page=4) combines the clipped policy loss, four times the clipped value loss, an entropy bonus with coefficient β and a weighted mean squared error for both predictions. This lets the same backbone learn which command earns reward and how the hand and object respond over the next step.

In **Stage 2**, the authors freeze the two encoders, the policy and value components and both prediction heads. Only the two ProprioAdapt modules learn. They have to supply the eight and 16 numbers from a longer record of the hand’s behavior. Each row of the 30 × 92 history contains three streams.

1. Joint positions and commands record what the hand did.
2. Predicted rotation increments record how the object was expected to turn.
3. Predicted joint changes and their signed residuals record how well the expected finger motion matched the measured motion.

Each stream passes through a multilayer perceptron to project its channels, then a one-dimensional convolution across time. Three learned sigmoid gates weight the resulting features before fusion. At the simulated policy rate of 20 Hz, the 30 steps cover 1.5 seconds, while the backbone’s five-step observation covers 0.25 seconds. The two windows give the adaptation modules time to infer a change in grip while the policy acts on the latest commands. [§III-D and §IV-A](https://arxiv.org/pdf/2612.30207v1#page=4)

For the same observation, the frozen policy runs with the teacher’s latents to produce a reference action and with ProprioAdapt’s estimates to produce an adapted action. [Equation 3](https://arxiv.org/pdf/2612.30207v1#page=4) sums three squared distances, one for each latent and one between the actions. An estimate close to the teacher’s in vector space can still make the fingers move differently. The last term penalizes precisely that difference. At deployment the history modules supply both vectors, so the hand can keep issuing actions after the simulator’s contact and property streams disappear.

### When the turn counts

Isaac Gym advances six physics steps at 120 Hz between 20 Hz policy queries. After each command the hand reads its joints again, updates the history and uses the new orientation estimate to choose its next action. The simulator judges the actual turn. To count as a success, the prism must stay within 0.4 rad of the requested angle about x, with the error strictly below that threshold, for five consecutive policy steps. Object angular velocity and joint-angle changes must also stay within their limits. Passing the target at speed interrupts the count. A confident estimate at the goal cannot earn success if the prism itself is too far away. [§IV-A, scoring](https://arxiv.org/pdf/2612.30207v1#page=5)

The paper leaves the velocity and joint-change limits, episode timeout and initial history padding unspecified. It also leaves the low-level command units and axis reference frame unspecified. In particular, the predicted joint change has a defined training target, while the separate action head drives the hand. Equating these outputs would change the controller.

## Evidence

### Changing one source of feedback

The authors train on spheres and capsules, cuboids with and without rounded edges, and cylinders. Training for z also includes vertically elongated cylinders and cuboids. The test varies mass, scale, friction and center-of-mass offset within the training ranges. Training favors large angles. Testing samples uniformly from 0° through 180° for x and y, and from 0° up to but excluding 360° for z. The four training shapes in Table I represent the larger pool. Table II uses a composite shape, a polyhedron, the hexagonal prism and an egg. [Protocol, pp. 4–5](https://arxiv.org/pdf/2612.30207v1#page=4)

Both versions of the controller still infer object properties and contact from history. The oracle changes only the orientation used to compute the remaining turn. It feeds the simulator’s current orientation into the loop at every step. The comparison measures how much success changes when the policy can act on an accurate angle throughout a rollout. A change to an early action can change all subsequent contacts. [§IV-B and Tables I–II](https://arxiv.org/pdf/2612.30207v1#page=5)

| Simulated Sharpa hand, authors’ reorientation task | PWAM success | Oracle success | Gap in percentage points | Terminal prediction error |
| --- | ---: | ---: | ---: | ---: |
| Four training shapes, three axes | 87.38% | 96.77% | 9.39 | 0.228 rad |
| Four unseen shapes, three axes | 89.90% | 97.35% | 7.45 | 0.217 rad |
| Unseen hexagonal prism, x | 84.06% | 95.16% | 11.10 | 0.218 rad |
| Same prism, y | 92.89% | 97.26% | 4.37 | 0.176 rad |
| Same prism, z | 92.17% | 99.12% | 6.95 | 0.245 rad |

The x turn on the prism costs 11.10 percentage points relative to the oracle, more than twice the gap for y under the same target-angle range. Yet the largest terminal prediction error on that shape occurs for z. The terminal metric compares the estimate with the actual rotation at episode end. The success test compares the actual rotation with the command and requires a stable hold. Even a perfect estimate can describe a failed grasp accurately. The paper gives no episode counts per cell or definition of the reported ± terms, so the differences here are descriptive.

The percentage version of prediction error introduces another distinction. It divides the absolute error by the requested angle and excludes commands below 45° from that calculation. For the prism, z has 0.245 rad error and 8.43% relative error, while x has 0.218 rad and 13.50%. The larger range of possible z commands matters when interpreting the reversal. The 45° cutoff applies to this relative metric. [Table II and §IV-A](https://arxiv.org/pdf/2612.30207v1#page=5)

### Does prediction help before the policy can read its predictions?

Table III removes PWAM predictions from the adaptation history in both variants. The first variant learns to predict object rotation. The second also learns to predict joint motion. Both still use predicted rotation for orientation feedback. Across the training objects, adding the joint target raises z-axis success from 78.80% to 83.52%, a gain of 4.72 percentage points, and lowers terminal prediction error from 0.300 to 0.281 rad. The reported work measure falls from 0.434 to 0.325. Success also rises for x (76.20% to 77.83%) and y (82.48% to 84.84%). This comparison shows a benefit from learning the extra prediction even when the adaptation modules cannot read it. [Table III, §IV-C](https://arxiv.org/pdf/2612.30207v1#page=6)

Figure 4 asks what happens when the adaptation modules also receive the predictions. With estimated orientation, adding prediction history narrows the gap to privileged Stage 1 by 4.43, 3.44 and 2.47 percentage points for x, y and z. With oracle orientation, the corresponding reductions are 2.63, 1.95 and 0.82 points. Even an accurate angle leaves uncertainty about the grasp. The result supports feeding predictions into adaptation, although the experiment changes several history channels together and leaves the contribution of the joint residual alone unresolved. [Fig. 4 and §IV-C](https://arxiv.org/pdf/2612.30207v1#page=6)

{% assign history = page.figures[2] %}
{% include paper-figure.html figure=history lang="en" %}

[Figure 3](https://arxiv.org/pdf/2612.30207v1#page=6) isolates a third choice. Removing the binary contact stream during Stage 1 slows the rise in reward and lowers its final level. That experiment concerns what the simulator teaches. [ViTacDex measures fingertip contact on the physical hand](/paper/p/2612.12760/) and counts successive goals in 20 seconds. A comparison with that design would need the same hand, stopping rule and sensing conditions.

### A different hand and a physical demonstration

On the LEAP Hand, [Table IV](https://arxiv.org/pdf/2612.30207v1#page=7) repeats the simulator comparison on the same shape sets. With PWAM feedback, success averages 89.42% on training objects and 91.64% on unseen objects. The corresponding gaps to the oracle are 7.19 and 6.02 percentage points. The paper describes applying the framework to another hand and leaves direct reuse of the Sharpa weights unestablished.

The physical test uses a 22-DoF, five-finger Sharpa hand. In the z-axis cube sequence, the orange face rotates away as a white face and then a red face come into view. The policy receives no camera or tactile stream. The authors show six objects and all three axes across the demonstrations. They give no hardware trial denominator, success rate or independent terminal angle measurements. [§IV-D](https://arxiv.org/pdf/2612.30207v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.30207v1#page=7)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

PWAM gives a designer a way to detect an unexpected finger motion by predicting something the hand can measure on the next step. The authors identify drift over long rotations as a limitation and suggest touch as a possible correction signal. [§V](https://arxiv.org/pdf/2612.30207v1#page=7)

**Proposed check.** Repeat the same prism turns with a fixed start and compare the full history against a version trained without the joint residual alone. An independent orientation trace withheld from the controller would show whether the residual limits cumulative drift or mainly helps the fingers hold the object.

### Related Papers

- [How AGenCode uses 30 frames of joint positions and targets for a physical LEAP Hand rotation](/paper/p/2612.20951/)
- [How TouchCompass compares predicted touch with fingertip images to correct a gear insertion](/paper/p/2612.13532/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 대칭인 물체를 손안에서 돌리면 손가락이 회전량을 알려 줄 단서까지 가린다. 목표 각도에 맞추려면 언제 멈출지 판단해야 한다.
- **기여.** 하나의 policy가 관절 위치와 이전 명령을 읽고 물체를 지시받은 x·y·z축 중 한 축을 따라 원하는 각도만큼 돌린다.
- **Novelty.** PWAM은 action을 낼 때 물체와 손가락이 어떻게 움직일지도 예측한다. 물체의 회전량은 누적하고 손가락의 움직임은 다음 관절 측정값과 대조한다.
- **검증.** Sharpa 손 시뮬레이션에서 학습에 쓰지 않은 형상 4종의 평균 success rate는 89.90%였다. 물성과 접촉은 계속 추정하되 물체 방향만 참값으로 알려 주면 97.35%였다.
- **한계.** 회전을 누적할수록 오차가 쌓일 수 있다. 실물에서는 미리 정한 방향에서 출발하며 물체 6종의 시연에 대한 success rate는 보고하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 육각기둥을 앞으로 얼마나 더 돌려야 할까

[Table II](https://arxiv.org/pdf/2612.30207v1#page=5)에 나오는 육각기둥은 학습 때 보지 못한 물체다. 시뮬레이터는 미리 저장해 둔 안정적인 grasp 하나를 골라 5지 Sharpa 손에 물체를 쥐여 준다. 여기서 x축으로 90°를 돌리라는 명령이 들어왔다고 하자. 90°는 평가 범위 안에서 설명을 위해 고른 값이고, 표는 여러 목표 각도에서 얻은 결과를 모아 놓았다. 손가락 하나가 기둥의 평평한 옆면을 따라 움직이면 기둥이 함께 돌아갈 수도 있고 손가락만 미끄러질 수도 있다. 손에 내린 명령만으로는 기둥이 얼마만큼 돌아갔는지 알기 어렵다.

**Proprioceptive World Action Model(PWAM)**은 손이 어떤 동작을 취할지 결정하면서 그 동작의 결과도 예측하도록 학습한다. 여기서 proprioception은 손이 자기 관절의 위치를 읽을 수 있다는 뜻이다. 손은 자신이 내린 명령도 기억한다. 기둥이 손가락의 움직임을 막을 때 두 정보의 차이가 드러난다. 카메라가 기둥을 볼 수 없는 순간에도 다음 시점에 손가락이 예상한 만큼 움직였는지는 직접 확인할 수 있다. [배경과 선행 연구, §§I–II](https://arxiv.org/pdf/2612.30207v1#page=2)

명령은 회전축을 나타내는 벡터와 시작 방향을 기준으로 한 회전각으로 주어진다. 시작 방향에 이 회전을 적용하면 이번 시행에서 도달할 목표 방향이 정해진다. 시뮬레이션에서는 시작할 때 시뮬레이터가 물체의 초기 방향을 알려 준다. 실물에서는 미리 정한 기준 방향을 첫 추정값으로 쓴다. 따라서 실물에서의 첫 판단에는 물체가 어떤 방향으로 놓여 있는지에 대한 가정이 들어간다. 이후 policy가 매번 받는 목표 오차는 현재 추정 방향에서 목표까지 남은 회전이다. [§III-A](https://arxiv.org/pdf/2612.30207v1#page=3) · [초기화와 식 2](https://arxiv.org/pdf/2612.30207v1#page=4)

### 명령 하나를 내면서 두 가지 변화를 예측한다

Policy backbone은 직전 다섯 번의 action과 같은 시점의 정규화한 관절 위치, 목표 오차를 나타내는 quaternion, 회전축의 세 성분을 받는다. Quaternion은 회전을 네 수로 나타내는 방식이다. 여기에 물체와 grasp에 대해 알아낸 정보를 각각 압축한 벡터인 latent 두 개를 더한다. 공통 표현을 서로 다른 head가 읽고, 한 번의 제어 주기 동안 쓸 출력 세 개를 만든다. [Fig. 2와 §III-C](https://arxiv.org/pdf/2612.30207v1#page=3)

| 출력 | 시뮬레이션에서 주는 학습 신호 | 육각기둥을 돌릴 때의 쓰임 |
| --- | --- | --- |
| 손의 action | 목표에 가까워지고 안정적으로 조작할 때 얻는 reward | 손이 명령을 실행하고 이력에 남긴다. |
| 물체의 회전 증분 | 다음 방향에 현재 방향의 역회전을 곱한 값 | 물체의 추정 방향을 갱신하고 증분도 저장한다. |
| 관절 변화 | 다음 관절 위치에서 현재 위치를 뺀 값 | 실제 관절 변화와 대조해 예측값과 오차를 함께 기록한다. |

물체 방향을 `Q`, 손의 관절 위치 벡터를 `q`라고 쓰자. PWAM은 예측한 회전 증분을 길이 1로 정규화해 직전 추정 방향의 **왼쪽에 곱한다**. 논문의 곱셈 순서를 따르면 `Q̂(t+1) = normalize(Δr̂(t)) ⊗ Q̂(t)`가 된다. 다음 목표 오차는 `Qgoal ⊗ inverse(Q̂(t+1))`이다. 여기서 ⊗는 회전을 합성하는 연산이다. 위 예에서 지금까지 x축으로만 70° 돌았다고 추정했다면 다음 입력에는 20°가 남았다고 들어간다. 실제로 기둥이 60°만 돌았다면 손은 앞으로 돌려야 할 각도를 10° 작게 보고 있는 셈이다. [식 2](https://arxiv.org/pdf/2612.30207v1#page=4)를 설명하기 위한 예시다.

다음 제어 시점에 손은 관절 변화 예측값에서 직접 측정한 변화량을 뺄 수 있다. 같은 시점에 육각기둥이 실제로 얼마나 돌아갔는지 알려 주는 관측은 없다. 한 관절이 예상보다 덜 움직였다면 `Δq̂(t) − (q(t+1) − q(t))`라는 부호 있는 잔차에 그 차이가 남는다. 모델은 잔차를 보고 손가락의 움직임을 무엇이 제한했는지 추론할 단서를 얻는다. 다만 이 차이 하나로 기둥이 몇 도 미끄러졌는지 정확히 알 수는 없다. 그래서 다음 예측을 누적한 뒤에도 이전 회전 오차가 남을 수 있다.

{% assign learning = page.figures[1] %}
{% include paper-figure.html figure=learning lang="ko" %}

### 예상한 만큼 관절이 움직이지 않았을 때 무엇을 배울까

**Stage 1**에서는 시뮬레이터가 손에 쥔 물체의 상태를 알려 줄 수 있다. 한 encoder가 물체의 최근 위치 이력, 크기, 질량, 마찰계수, 질량중심의 치우침을 8차원으로 압축한다. 다른 encoder는 손가락마다 손끝이 물체에 닿았는지 한 비트로 표시한 짧은 이력을 받아 16차원 벡터를 만든다. 방금 손가락 하나를 뗀 grasp와 계속 모든 손가락으로 받치고 있던 grasp가 서로 다른 이력을 갖는다. 이 접촉 비트는 학습 중 시뮬레이터가 제공한다. [§III-C, 3–4쪽](https://arxiv.org/pdf/2612.30207v1#page=3)

Proximal Policy Optimization(PPO)으로 목표 각도에 가까워지는 동작에 reward를 준다. 목표에서 멀어지는 회전, 지시한 축을 벗어난 회전, 물체의 병진과 낙하, 처음 손 자세에서 벗어나는 움직임, 기계적 동력과 관절 토크 사용에는 벌점을 준다. 시뮬레이터는 매번 동작 전후 상태로 표에 적은 두 예측의 정답도 제공한다. [식 1](https://arxiv.org/pdf/2612.30207v1#page=4)은 clipped policy loss에 clipped value loss의 네 배와 두 예측에 대한 가중 평균제곱오차를 더하고 계수 β를 곱한 entropy를 뺀다. 한 backbone이 어떤 명령을 내리면 보상이 커지는지와 그다음 시점에 손과 물체가 어떻게 반응하는지를 함께 배운다.

**Stage 2**에 들어가면 두 encoder와 policy, value를 계산하는 부분, 두 예측 head까지 모두 고정한다. 이제 학습하는 모듈은 ProprioAdapt 두 개다. 이 모듈들이 손의 움직임을 더 길게 살펴서 앞의 8차원과 16차원 벡터를 채워야 한다. 30 × 92 크기의 이력에서 각 행에는 다음 세 종류의 정보가 담긴다.

1. 관절 위치와 명령은 손이 실제로 어떻게 움직였고 어떤 동작을 요구받았는지 나타낸다.
2. 예측한 회전 증분은 물체가 어떻게 돌아갔을 것으로 봤는지 나타낸다.
3. 예측한 관절 변화와 부호 있는 잔차는 손가락이 예상대로 움직인 정도를 나타낸다.

각 입력은 MLP로 채널을 변환한 뒤 1차원 convolution으로 시간에 따른 변화를 읽는다. 학습한 sigmoid gate 세 개가 이 특징을 각각 얼마나 반영할지 정한 뒤 합친다. 시뮬레이션의 policy 주기인 20 Hz로 환산하면 30-step 이력은 1.5초, backbone에 직접 넣는 5-step 이력은 0.25초에 해당한다. Policy가 최근 명령을 보고 움직이는 사이에 adaptation 모듈은 더 긴 구간을 보고 잡는 방식이 달라졌는지 추론할 수 있다. [§III-D와 §IV-A](https://arxiv.org/pdf/2612.30207v1#page=4)

같은 관측에 대해 고정한 policy에 교사가 준 latent를 넣어 기준 action을 얻고, ProprioAdapt가 추정한 latent를 넣어 실행할 action을 얻는다. [식 3](https://arxiv.org/pdf/2612.30207v1#page=4)의 loss는 물체 latent, 접촉 latent, action에 대해 두 경로의 출력 차이를 각각 제곱해 합한다. 벡터 공간에서 교사의 latent와 가까운 값을 찾아냈어도 손가락에 내리는 명령이 달라질 수 있다. 마지막 항이 바로 이 차이에 벌점을 준다. 배포할 때는 이력을 읽는 두 모듈이 벡터를 모두 공급하므로 시뮬레이터의 접촉값과 물성 정보 없이도 다음 명령을 낼 수 있다.

### 회전을 마쳤다고 판정하는 순간

Isaac Gym은 120 Hz로 물리 상태를 갱신하므로 20 Hz인 policy를 한 번 부를 때마다 물리 계산을 여섯 번 진행한다. 손은 명령을 실행한 뒤 관절을 다시 읽고 이력을 갱신하며, 새로 추정한 물체 방향을 바탕으로 다음 동작을 고른다. 채점은 시뮬레이터가 실제 회전량을 보고 한다. 육각기둥이 x축으로 돌아간 각도와 명령한 각도의 차이가 다섯 번의 연속된 제어 시점에서 모두 0.4 rad 미만이어야 한다. 이때 물체 각속도와 관절각 변화량도 각각 제한 범위 안에 있어야 한다. 목표를 빠르게 지나치면 연속 유지 조건이 끊긴다. 손이 이미 원하는 만큼 돌렸다고 판단해 멈춰도 실제 기둥의 각도가 허용 범위를 벗어나면 성공으로 인정하지 않는다. [§IV-A의 평가 기준](https://arxiv.org/pdf/2612.30207v1#page=5)

논문은 각속도와 관절 변화량의 제한값, 시행 시간 상한, 처음에 비어 있는 이력을 채우는 방식까지는 밝히지 않았다. 저수준 명령의 단위와 회전축의 기준 좌표계도 명시하지 않았다. 특히 관절 변화 예측에는 정답이 정의돼 있지만 실제 손을 움직이는 명령은 별도 action head에서 나온다. 예측한 관절 변화를 그대로 명령으로 보내면 논문의 제어 구조가 달라진다.

## 검증 결과

### 방향 정보만 바꾸면 성공률이 얼마나 달라질까

학습 물체는 구와 캡슐, 모서리가 각지거나 둥근 직육면체, 원기둥을 포함한다. z축 학습에는 세로로 긴 원기둥과 직육면체도 넣었다. 평가할 때는 학습 때와 같은 범위에서 질량, 크기, 마찰계수, 질량중심의 치우침을 무작위로 바꿨다. 학습 때는 큰 각도를 자주 주고, 평가 때는 x·y축에 0° 이상 180° 이하, z축에 0° 이상 360° 미만의 목표를 균일하게 뽑았다. Table I의 네 형상은 더 큰 학습 집합을 대표한다. Table II에는 학습에 쓰지 않은 복합 형상, 다면체, 육각기둥, 달걀 형태가 나온다. [평가 절차, 4–5쪽](https://arxiv.org/pdf/2612.30207v1#page=4)

두 조건 모두 물성과 접촉 상태는 계속 이력에서 추정한다. Oracle 조건에서 바꾸는 것은 남은 회전을 계산하는 데 쓰는 물체 방향 하나다. 매번 시뮬레이터가 알고 있는 현재 방향을 제어기에 돌려준다. 따라서 이 비교는 시행 내내 정확한 각도를 보고 다음 동작을 고를 수 있을 때 성공률이 얼마나 달라지는지 보여 준다. 초기에 명령 하나가 달라지면 뒤에 이어지는 접촉도 달라질 수 있다. [§IV-B와 Tables I–II](https://arxiv.org/pdf/2612.30207v1#page=5)

| Sharpa 손 시뮬레이션에서 저자들이 정한 회전 과제 | PWAM 성공률 | Oracle 성공률 | 격차(%p) | 종료 시 추정 오차 |
| --- | ---: | ---: | ---: | ---: |
| 학습 형상 4종, 세 축 | 87.38% | 96.77% | 9.39 | 0.228 rad |
| 미학습 형상 4종, 세 축 | 89.90% | 97.35% | 7.45 | 0.217 rad |
| 미학습 육각기둥, x축 | 84.06% | 95.16% | 11.10 | 0.218 rad |
| 같은 육각기둥, y축 | 92.89% | 97.26% | 4.37 | 0.176 rad |
| 같은 육각기둥, z축 | 92.17% | 99.12% | 6.95 | 0.245 rad |

육각기둥을 x축으로 돌리면 oracle과의 격차가 11.10%p로, 목표 각도 범위가 같은 y축의 두 배를 넘는다. 그런데 종료 시점에 이 물체의 방향 추정 오차가 가장 큰 축은 z다. 추정 오차는 마지막에 손이 추정한 회전량을 실제 회전량과 비교한다. 성공 판정은 실제 회전량을 명령과 비교하고 안정적으로 멈춘 상태까지 요구한다. 추정이 완벽해도 손이 물체를 제대로 잡지 못한 상황을 정확히 파악하는 데 그칠 수 있다. 표의 조건별 시행 수와 ±의 정의는 보고되지 않아 여기서는 평균값의 차이만 해석한다.

추정 오차를 백분율로 바꿀 때도 주의할 점이 있다. 절대 오차를 명령한 각도로 나누되 이 계산에서는 45° 미만의 명령을 제외한다. 육각기둥을 z축으로 돌렸을 때 오차는 0.245 rad와 8.43%이고, x축에서는 0.218 rad와 13.50%다. 오차를 각도로 볼 때와 비율로 볼 때 순서가 뒤집히는 이유를 따져 보려면 z축은 더 큰 각도까지 명령할 수 있다는 점을 고려해야 한다. 45°라는 하한은 이 상대 오차의 집계에 적용한다. [Table II와 §IV-A](https://arxiv.org/pdf/2612.30207v1#page=5)

### 예측값을 이력에 넣기 전에도 관절 변화를 예측하는 학습이 도움이 될까

Table III의 두 조건 모두 adaptation 모듈에 주는 이력에서 PWAM 예측값을 뺐다. 첫 번째 모델은 물체 회전을 예측하도록 학습하고, 두 번째 모델은 관절 변화도 예측하도록 학습한다. 두 모델 모두 방향을 갱신할 때는 예측한 회전량을 쓴다. 학습 물체를 대상으로 관절 변화 예측을 추가하니 z축 성공률이 78.80%에서 83.52%로 4.72%p 올랐고, 종료 시 추정 오차가 0.300 rad에서 0.281 rad로 줄었다. 논문의 일(work) 지표는 0.434에서 0.325로 내려갔다. x축도 76.20%에서 77.83%로, y축도 82.48%에서 84.84%로 성공률이 올랐다. Adaptation 모듈이 관절 변화 예측값을 읽지 못하는 조건에서도 그 변화를 예측하도록 학습한 효과가 관측됐다. [Table III와 §IV-C](https://arxiv.org/pdf/2612.30207v1#page=6)

Fig. 4는 여기서 예측값을 adaptation 모듈에도 주면 어떻게 되는지 본다. 방향을 추정하는 조건에서 이력에 예측값을 추가하자 특권 정보를 받는 Stage 1과의 성공률 격차가 x·y·z축 순서로 4.43, 3.44, 2.47%p 줄었다. Oracle이 방향을 알려 줄 때도 각각 2.63, 1.95, 0.82%p 줄었다. 각도를 정확히 알아도 지금 어떻게 잡고 있는지는 여전히 추정해야 한다. 이 결과는 예측 이력을 adaptation에 활용하는 설계를 뒷받침한다. 다만 여러 채널을 함께 바꿨기 때문에 관절 잔차 하나의 기여는 분리해서 알 수 없다. [Fig. 4와 §IV-C](https://arxiv.org/pdf/2612.30207v1#page=6)

{% assign history = page.figures[2] %}
{% include paper-figure.html figure=history lang="ko" %}

[Fig. 3](https://arxiv.org/pdf/2612.30207v1#page=6)은 또 다른 설계 선택을 따로 살핀다. Stage 1에서 이진 접촉 이력을 빼면 reward가 느리게 올라가고 최종 수준도 낮아진다. 이 실험의 질문은 시뮬레이터가 학습 중에 어떤 정보를 가르치면 좋은가다. [ViTacDex에서는 실물 손끝에서 접촉을 측정하고](/paper/p/2612.12760/) 20초 동안 연속해서 도달한 목표 수를 센다. 두 설계를 직접 비교하려면 손과 정지 판정, 센서 조건부터 맞춰야 한다.

### 손을 바꾼 실험과 실물 시연에서 알 수 있는 것

[Table IV](https://arxiv.org/pdf/2612.30207v1#page=7)는 같은 형상 집합에 대해 LEAP Hand로 시뮬레이터 비교를 반복한다. PWAM으로 방향을 추정할 때 평균 성공률은 학습 물체 89.42%, 미학습 물체 91.64%였다. Oracle과의 격차는 각각 7.19%p와 6.02%p다. 저자들은 다른 손에도 같은 학습 방식을 적용했다고 설명한다. Sharpa 손에서 학습한 가중치를 그대로 옮길 수 있는지는 확인되지 않았다.

실물 시험에는 22자유도 5지 Sharpa 손을 썼다. z축으로 큐브를 돌리는 연속 사진을 보면 주황색 면이 옆으로 돌아가면서 흰색과 빨간색 면이 차례로 보인다. Policy에는 카메라와 tactile sensor의 신호가 들어가지 않는다. 저자들은 물체 6종과 세 회전축을 여러 시연에 걸쳐 보여 준다. 실물 시행 수와 성공률, 독립적으로 측정한 종료 각도는 보고하지 않았다. [§IV-D](https://arxiv.org/pdf/2612.30207v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.30207v1#page=7)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

PWAM에서 가져갈 만한 설계는 손이 다음 시점에 직접 측정할 수 있는 값까지 예측해 두고 예상과 다르게 움직인 손가락을 찾아내는 것이다. 저자들은 긴 회전에서 누적되는 방향 오차를 한계로 짚고 촉각으로 이를 보정하는 방안을 제시한다. [§V](https://arxiv.org/pdf/2612.30207v1#page=7)

**확인 제안.** 같은 초기 조건에서 육각기둥 회전을 반복하며 전체 이력을 쓰는 모델과 관절 잔차만 빼고 학습한 모델을 비교할 수 있다. 제어기에는 주지 않는 별도의 방향 측정값을 시간에 따라 기록하면 잔차가 누적 오차를 줄이는지, 주로 손이 물체를 놓치지 않도록 돕는지 구분할 수 있다.

### 관련 논문

- [AGenCode가 실물 LEAP Hand의 회전에 관절 위치와 목표값 30프레임을 쓰는 방식](/paper/p/2612.20951/)
- [TouchCompass가 예측한 촉각과 손끝 영상을 비교해 기어 삽입을 보정하는 방식](/paper/p/2612.13532/)
