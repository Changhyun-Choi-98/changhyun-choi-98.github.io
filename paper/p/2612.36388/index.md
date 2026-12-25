---
layout: paper-brief
nav_exclude: true
section: paper
title: "Grasp2Use: Human-Guided Grasp Scoring for Reinforcement Learning in Functional Tool Manipulation"
description: "Grasp2Use scores a simulated Sharpa hand against one human grasp as an RL reward. Five trigger pulls under random pushes: 72.5% success versus 41.9% without it. Why do sprayers lag?"
paper_id: arxiv:2612.36388
permalink: /paper/p/2612.36388/
comment_id: paper-2612.36388
date: '2026-12-25'
published_on: '2026-12-22'
language: en
comments: true
authors: ["Zhangcong She", "Teng Long", "Jie Wang", "Mufeng Xu", "Zhiqiang Li", "Pengcheng Zhou"]
affiliations: ["Shenzhen Yimu Technology Co., Ltd."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36388v1
aliases: ["Grasp2Use"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36388v1
summary: "Grasp2Use turns one human grasp into a 0-to-1 score for how closely a robot hand's contacts match it, then rewards a reinforcement learning policy as that score improves. In simulation with a Sharpa hand, five trigger pulls on drills and sprayers under random pushes succeeded in 72.5% of trials, against 41.9% for a policy trained without the score."
summary_ko: "Grasp2Use는 사람이 도구를 쥔 장면 하나를 기준으로 로봇 손의 접촉이 얼마나 일치하는지를 0에서 1 사이의 점수로 매기고, 이 점수가 오를 때 강화학습 policy에 reward를 준다. Sharpa 손 시뮬레이션에서 무작위 외란을 받으며 드릴과 분무기의 trigger를 다섯 번 당기는 시험의 성공률은 72.5%였고, 점수 없이 학습한 policy는 41.9%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.training-recipe, artifact.policy, role.reward-model, goal.robustness]
featured_tags: [role.reward-model, learning.online-rl, task.tool-use, eefmodel.sharpa-wave, robust.force-perturbation]
conditions:
  - label: "Grasp2Use scorer · fitted on 318 OakInk human grasps of 25 real objects, then frozen"
    source: "§§3.1–3.2, Eqs. 1–5, §4.1, Fig. 2, Appendix A"
    tags: [methodrole.proposed-method, role.reward-model, mechanism.energy-based-model, fusion.film, learning.supervised-learning, datasource.human-demonstrations, datasource.real-world-data, resourcerole.training-source, dataunit.frame, frame.object-frame]
  - label: "Frozen scorer · cross-object matching and part or intent separation on 33 OakInk categories, 23 unseen"
    source: "§4.2(1), Table 1, Appendix A"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, taskgen.retrieval, datasource.human-demonstrations, resourcerole.evaluation-source, exposure.zero-shot, exposure.held-out, unseen.unseen-category, unseen.unseen-object]
  - label: "Analytical prior alone and AMP-style binary classifier · same descriptors and perturbation sequences"
    source: "§4.1, Table 1, Table A2"
    tags: [methodrole.baseline, protocol.offline-evaluation, probe.matched-baseline, taskgen.retrieval]
  - label: "Frozen scorer · scorer-blind IK and SPIDER grasps on Sharpa and Wuji hands, 30 tools"
    source: "§4.1, §4.2(2), Fig. 3"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, transfer.cross-embodiment-transfer, exposure.zero-shot, unseen.unseen-robot, eef.dexterous-hand, eefmodel.sharpa-wave, eefmodel.wuji-hand, morphology.five-finger, evalcoverage.multi-embodiment-evaluation, sim.mujoco]
  - label: "Energy ablation · prior only, residual only and full scorer on use-handover swaps and 180° flips, 20 modes"
    source: "§4.2(3), Fig. 4"
    tags: [methodrole.ablation, probe.controlled-ablation, protocol.offline-evaluation, eefmodel.sharpa-wave, eefmodel.wuji-hand, evalcoverage.multi-embodiment-evaluation]
  - label: "Approach and rotation sweeps · 20 training grasps, classifier, prior and full scorer"
    source: "Appendix A, Table A2"
    tags: [methodrole.ablation, probe.input-perturbation, protocol.offline-evaluation]
  - label: "Policy π · SAPG in Isaac Lab on 30 tools, KUKA iiwa14 arm with 22-DoF Sharpa left hand"
    source: "§§3.3–3.4, Eqs. 6–9, §4.1, Table A1"
    tags: [methodrole.proposed-method, learning.online-rl, traincoverage.multi-task-training, evalenv.simulation, envframework.isaac-lab, embodiment.fixed-base-arm, armcount.single-arm, armmodel.kuka-lbr-iiwa, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, backbone.rnn, backbone.mlp, fusion.film, fusion.cross-attention, action.joint-position, execution.closed-loop, task.grasping, task.tool-use, task.handover, scenario.tabletop]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Policy π · use versus handover requests with anchor, random and matched-pose references, 240 episodes per pass"
    source: "§4.3, Table 2(a)"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, armmodel.kuka-lbr-iiwa, eef.dexterous-hand, eefmodel.sharpa-wave, task.grasping, task.tool-use, task.handover, inference.deterministic, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, evalcoverage.multi-task-evaluation, exposure.seen, metric.success-rate, metric.task-score]
  - label: "SimToolReal · lift and pose-tracking policy without a reference, same frozen evaluator"
    source: "§4.1, §4.3, Table 2"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, envframework.isaac-lab, eefmodel.sharpa-wave, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Without scorer · PointNet and target mask kept, peak reward, bonus scaling and score gate removed"
    source: "§4.1, §4.3, Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, learning.online-rl, evalenv.simulation, envframework.isaac-lab, eefmodel.sharpa-wave, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Policy π · ten references withheld from policy training, three new intents and seven new handover contacts"
    source: "§4.3, Table 2(b)"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, eefmodel.sharpa-wave, exposure.held-out, unseen.unseen-combination, task.grasping, task.handover, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Grasp2Use after trigger post-training · five press-release cycles on three drills and three sprayers, 0g–3g"
    source: "§4.4, Table 3, Fig. 5, Table A3"
    tags: [methodrole.proposed-method, trainstage.post-training, learning.online-rl, evalenv.simulation, envframework.isaac-lab, armmodel.kuka-lbr-iiwa, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.tool-use, object.articulated-object, robust.force-perturbation, probe.stress-test, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.confidence-interval, metric.success-rate]
  - label: "SimToolReal + 5D · same post-training with five privileged trigger inputs"
    source: "§4.4, Table 3, Table A3"
    tags: [methodrole.baseline, trainstage.post-training, evalenv.simulation, envframework.isaac-lab, eefmodel.sharpa-wave, task.tool-use, object.articulated-object, robust.force-perturbation, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "Without scorer after the same trigger post-training · no privileged inputs, no grasp-score constraint"
    source: "§4.4, Table 3, Table A3"
    tags: [methodrole.ablation, trainstage.post-training, evalenv.simulation, envframework.isaac-lab, eefmodel.sharpa-wave, task.tool-use, object.articulated-object, robust.force-perturbation, protocol.closed-loop-rollout, statistics.confidence-interval, metric.success-rate]
figures:
  - image: /paper/p/2612.36388/images/grasp2use-fig1-overview.png
    alt:
      en: "Three panels: a human hand and a Sharpa hand holding a hammer for striking and for handover with scores, a power drill held by policies trained without and with the scorer, and one tool held by MANO, Sharpa and Wuji hands."
      ko: "세 패널. 망치를 내려치기용과 건네기용으로 쥔 사람 손과 Sharpa 손 및 점수, scorer 없이 학습한 policy와 scorer로 학습한 policy가 전동 드릴을 쥔 모습, MANO·Sharpa·Wuji 손이 같은 도구를 쥔 모습."
    caption:
      en: "In (a), each left hand is the human reference and the number under the robot hand is its score against that reference: 0.69 for striking and 0.77 for handover. Panel (b) shows the same drill held after training without the scorer (top) and with it (bottom). The “5-min adaptation” inset in (c) has no matching experiment in the v1 text."
      ko: "(a)에서 왼쪽 손은 사람 reference이고 로봇 손 아래 숫자는 그 reference에 대한 점수다. 내려치기는 0.69, 건네기는 0.77이다. (b)는 같은 드릴을 scorer 없이 학습한 policy(위)와 scorer로 학습한 policy(아래)가 쥔 모습이다. (c)의 “5-min adaptation” 삽화에 해당하는 실험은 v1 본문에 없다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.36388v1#page=1
  - image: /paper/p/2612.36388/images/grasp2use-fig2-pipeline.png
    alt:
      en: "Two-stage diagram. A human grasp is encoded into a palmar contact field and a geometry descriptor that feed an analytical prior, a residual network and a validity gate. In the second stage a frozen scorer rates the simulated hand and object state during reinforcement learning."
      ko: "두 단계 구성도. 사람 grasp를 contact field와 geometry descriptor로 바꿔 analytical prior, residual network, validity gate로 점수를 만드는 offline 학습과, 고정한 scorer가 시뮬레이션의 손과 물체 상태를 채점하는 강화학습 단계."
    caption:
      en: "Stage 1 on the left builds the score from the prior, the residual and the gate, then freezes it. In Stage 2 on the right, follow the single reference frame into both the policy and the frozen scorer. The score S goes to the policy update."
      ko: "왼쪽 Stage 1에서 prior, residual, gate로 점수를 만든 뒤 고정한다. 오른쪽 Stage 2에서는 reference 한 프레임이 policy와 scorer 양쪽으로 들어가는 화살표를 따라가면 된다. 점수 S는 policy update에 쓰인다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.36388v1#page=3
  - image: /paper/p/2612.36388/images/grasp2use-fig4-energy-ablation.png
    alt:
      en: "Left, bars of the mean score on incompatible grasps for prior only, residual only and the full scorer in five hand settings. Right, bars of the positive-to-negative score ratio in the same settings."
      ko: "왼쪽은 다섯 가지 손 설정에서 prior만, residual만, 전체 scorer를 쓸 때 맞지 않는 grasp의 평균 점수 막대. 오른쪽은 같은 설정에서 positive와 negative의 점수 비 막대."
    caption:
      en: "Left: compare the grey bars (prior only) with the green bars (full scorer). Wrong grasps keep a mean score near 0.31 under the prior and fall below 0.05 with the full scorer. Triangles are other-intent grasps and squares are 180° flips. Right: mean positive score divided by mean negative score."
      ko: "왼쪽에서 회색 막대(prior만)와 초록 막대(전체 scorer)를 비교한다. 맞지 않는 grasp의 평균 점수는 prior만 쓰면 0.31 근처에 남고 전체 scorer에서는 0.05 아래로 내려간다. 세모는 intent가 다른 grasp, 네모는 180° 뒤집은 grasp다. 오른쪽은 positive의 평균 점수를 negative의 평균 점수로 나눈 값이다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.36388v1#page=11
  - image: /paper/p/2612.36388/images/grasp2use-fig5-actuation.png
    alt:
      en: "Left, five-cycle success against disturbance level for three policies with confidence bands. Right, success pooled over 1g to 3g for each of three drills and three sprayers."
      ko: "왼쪽은 세 policy의 외란 강도별 다섯 cycle 성공률과 신뢰구간. 오른쪽은 드릴 3종과 분무기 3종 각각에서 1g부터 3g까지 합친 성공률."
    caption:
      en: "Left: the three lines start together at 0g and separate from 1g. Each point is 120 trials with a 95% Wilson band. Right: each bar pools 60 trials on one tool, and the labels give the gain of Grasp2Use over the policy without the scorer, from 3.3 to 51.7 points."
      ko: "왼쪽에서 세 선은 0g에서 겹쳐 있다가 1g부터 벌어진다. 점 하나는 120회이고 띠는 95% Wilson 구간이다. 오른쪽 막대 하나는 도구 한 종의 60회를 합친 값이다. 막대 위 숫자는 Grasp2Use가 scorer 없는 policy보다 높은 폭으로, 3.3%p에서 51.7%p까지다."
    locator: "Fig. 5 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.36388v1#page=14
---
## At a Glance

- **Problem.** A policy rewarded for lifting a hammer and tracking its pose is paid the same whether it holds the head or the handle. The reward does not say which grasp leaves the hammer ready to strike, or a drill’s trigger within reach of a finger.
- **Contribution.** Grasp2Use scores any hand’s grasp from 0 to 1 against a single human grasp chosen as the reference. The frozen score then rewards a reinforcement learning policy and gates its progress from one waypoint to the next.
- **Novelty.** Human and robot hands are compared by where six hand parts touch the object, so no retargeting is needed. A hand-written distance supplies the slope near the reference. A learned term can only lower the score.
- **Evidence.** After post-training on the same trigger curriculum in simulation, Grasp2Use finished five trigger pulls in 261 of 360 disturbed trials on three drills and three sprayers. A policy trained without the scorer finished 151 of 360. Success was judged from trigger motion alone.
- **Limitation.** Each condition is one trained policy, and the three policies entered post-training from different checkpoints with different inputs. Policies were trained and tested only on a simulated Sharpa hand. On sprayers at the strongest disturbance, 14 of 60 trials succeeded.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Take a hammer lying on a table. The same robot hand may be asked to strike with it or to hand it to a person. For striking, the hand should hold the handle. For a handover, it should hold the head and leave the handle free. A reward for lifting the hammer and carrying it to a goal pose cannot tell these two grasps apart. Grasp2Use adds one input per episode: a single frame of a human hand (a MANO hand model) holding the tool for the requested purpose, together with the region of the object that the hand is meant to touch. The paper calls this frame the **reference**. A scorer compares the robot’s current grasp with the reference and returns a number S between 0 and 1. No finger trajectory or target joint angle is given. The policy has to find its own way to that grasp. [§1][p2] · [§3][p4]

### From two hands to one score

A human hand and a 22-DoF robot hand cannot be compared joint by joint. The scorer compares where they touch the object. Both hands are divided into the same six groups: palm, thumb, index, middle, ring and little finger. The object is sampled at 128 surface points, each with its outward normal and a flag for whether it lies in the target region. All coordinates are expressed in the object’s frame. [§3.1][p4]

| Step | What it computes | Why it is there |
| --- | --- | --- |
| Contact field | For each of the 128 object points and each of the six groups, the distance to the nearest point on the palm side of that group. A narrow kernel (0.14 × palm scale) marks contact and a wide one (0.36 × palm scale) marks approach. Each point ends up with 20 numbers. | Touches by the back of the hand and grazing touches are down-weighted. The wide kernel still responds while the fingers are closing in. |
| Descriptor | 61 numbers per grasp: where each group’s contact sits relative to the target region, how strong it is, the palm’s orientation, the share of contact inside the target region and that region’s position, the surface normals under each group, and six terms for how the thumb or palm opposes the fingers. | The human reference and the robot grasp are summarized in one format. On a thin handle, contact positions on the two faces nearly coincide, so the normals tell the faces apart. |
| Validity gate | A factor between 0 and 1 that shrinks when fingers cross sideways, too few groups engage, or nothing opposes the fingers. | A geometric sanity check. The authors state that it gives no guarantee of force closure. |
| Energy | A distance between the two descriptors passed through a smooth penalty, plus the nonnegative output of a small network (a two-layer PointNet with FiLM) that reads the contact field and both descriptors. | The distance changes smoothly near the reference. The network adds a penalty for mismatched contacts that the distance underrates. |
| Score | S = gate × exp(−(distance energy + learned energy)) | The learned energy is never negative, so it can lower the distance-only score and can never raise it. |

In the paper’s terms, the distance part is the **analytical prior** and the learned part is the **residual**. Their roles are unequal by construction. The score can never exceed what the gate and the prior allow. The residual can pull down a score that the prior set too high. It cannot rescue a grasp that the prior scores poorly. [§3.2][p5]

### What the residual learns from

The residual is fitted offline on human grasps alone. No robot grasp and no retargeted human–robot pair is involved. Each human grasp is perturbed into a six-level sequence, L0 to L5. L0 and L1 are still acceptable grasps. In 37.5% of sequences the hand is moved by 2–6 mm and 2°–6°. In another 37.5% the hand shape, finger flexion, hand scale or object thickness is varied. In the remaining 25%, the reference is another human grasp of the same category and intent on a different object, and the residual is trained to stay small there as well. These last two groups are the only place where the residual is told that a different hand shape or a different object is still fine. No robot hand appears in training. L2 to L4 drift away by up to 12.5 cm and 125°. At L5 the hand holds the wrong part, is flipped by 140°–180°, has its fingers permuted, or is paired with a grasp of a different intent. The loss keeps the energy low on the acceptable levels, high on L5 and ordered in between. [§3.2][p6]

{% assign pipeline = page.figures[1] %}{% include paper-figure.html figure=pipeline lang="en" %}

### One training episode

1. **Reset.** The simulator samples a mode and draws one human reference from that mode’s pool. The paper never defines a mode formally. Its usage suggests a tool category paired with an intent such as use or handover. The policy and the scorer receive the same reference for the whole episode.
2. **Base reward.** The policy is paid for bringing its fingertips to the target region (weight 50), for lift progress (300) and for tracking the goal pose with object keypoints (600).
3. **Reward for improvement only.** Once the tool is lifted, the policy is paid when the score exceeds its previous best in the episode, at 400 times the increase. A grasp that improves from 0.50 to 0.65 earns 60 units once. Holding 0.65 on later steps earns nothing more from this term. The authors’ reason is that paying a good grasp at every step can favor holding still.
4. **Waypoint bonus.** Completing a waypoint pays 1,000 × (0.4 + 0.6 × S). At a score of 0.65 that is 790. A grasp that ignores the reference still collects 400, so the policy has a reason to move the tool while it is still learning to grasp.
5. **Completion test.** A waypoint is complete only when four conditions hold for a set number of consecutive steps. The tool is lifted, it is within the position tolerance, its principal axis is within 60° of the target axis, and the score is at or above a threshold. Roll about that axis is not constrained.
6. **Curriculum.** Each mode first raises its score threshold from zero, then tightens the position tolerance.

Returns differ widely between tools and intents. The actor’s advantages are therefore normalized within each reference group, while the critic’s targets are left unchanged. [§3.3][p6] · [Eq. 8][p7]

The policy is trained with SAPG in Isaac Lab on top of the SimToolReal environment. At 60 Hz it outputs 29 joint position targets for a 7-DoF KUKA iiwa14 arm and a 22-DoF Sharpa left hand. Its inputs are the reference descriptor, proprioception, and the 128 object points with the target-region flag and an offset to the goal. The score is not among the actor’s listed inputs. It reaches the policy only through the reward and the waypoint test. In the evaluations the same scorer also acts as a judge. A waypoint enters the stricter tally only if, on top of the lift and axis conditions, the position error is within 4 cm and the score is at least 0.65. [§3.4][p7] · [Table A1][p17]

## Evidence

The scorer was fitted in under a minute on 318 human grasps of 25 real objects from OakInk, a dataset of human hand–object interaction. The grasps cover ten tool categories (flashlight, frying pan, hammer, knife, pincer, power drill, screwdriver, toothbrush, trigger sprayer and wrench) and four intents (use, handover, liftup and hold). The appendix reports 2,152 perturbed sequences for fitting and 392 for validation at eight per grasp, which is 269 and 49 grasps (my calculation). The scorer’s weights were then frozen for every experiment. Two policies serve as comparisons. **SimToolReal** is the lift-and-track policy that Grasp2Use builds on, and it receives no reference. **Without scorer** keeps the PointNet and the target-region mask of Grasp2Use and removes the improvement reward, the bonus scaling and the score threshold. All training and rollouts ran on one NVIDIA RTX 6000D GPU. [§4.1][p7] · [Appendix A][p17]

| Test | Sample | Comparison | Outcome |
| --- | --- | --- | --- |
| Find the matching human grasp on another object (OakInk) | 5,541 queries, about 28 candidates per object | Prior only → full scorer | Top-1 on the ten training categories 59.2% → 66.2%, on unseen categories 48.4% → 51.0%. An AMP-style classifier scored 63.1% and 44.6%. [Table 1][p9] |
| Score robot grasps the scorer never saw | 30 tools, one candidate per tool for each hand and generator | Sharpa and Wuji hands, IK and SPIDER generators | Mean score 0.518–0.610, against 0.697 for transferred human grasps. No robot grasp of a sprayer or frying pan cleared 0.60. [Fig. 3][p10] |
| Reject wrong-purpose and flipped grasps | 20 modes, five hand settings | Prior only → full scorer | Mean score of mismatched-intent grasps on robot hands 0.305–0.317 → 0.042–0.055. [Fig. 4][p11] |
| Switch grasp on request from the same start | 30 tools, 240 episodes per pass | Use and handover requested from one fixed initial object pose | Switching accuracy 91.4% for the Grasp2Use policy, 62.8% for Without scorer, 48.7% for SimToolReal. [Table 2][p12] |
| References withheld from policy training | 10 references, 240 episodes per pass | Without scorer → Grasp2Use policy with anchor references | Share of contact on the target region 0.758 → 0.840. Pose-only waypoints 5.60 → 3.56. [Table 2][p12] |
| Pull a trigger five times under disturbance | 360 trials per method (6 tools × 3 levels × 20) | After post-training on the same trigger curriculum | 72.5% for Grasp2Use, 41.9% for Without scorer, 5.0% for SimToolReal + 5D. [Table 3][p13] |

### What the frozen scorer can tell apart

The first row asks a narrow question. One human grasp on a real object is the reference, and the scorer must rank first the corresponding grasp among about 28 on a different, virtual object of the same category. Random ordering would be right 16.0% of the time on the training categories and 12.2% on the unseen ones. (The paper counts 23 unseen categories. A table footnote says 17 of them had eligible matching queries.) How hard the task is depends on how many near-identical answers compete. The scorer is right 89.0% of the time on eyeglasses and 8.5% on mugs, where roughly 200 similar grasps around a cylinder compete for one correct ID. Some training-category queries overlap with the grasps the scorer was fitted on, so the authors also report validation queries on objects it never saw (knives and sprayers). Top-1 there is 47.5% for the full scorer, 46.6% for the classifier and 41.2% for the prior, with mean ranks of 5.61, 14.53 and 9.69. On the training categories, the median ratio between the score of a same-part grasp and that of a wrong-part grasp grew from 1.60 with the prior to 5.83 with the full scorer. [§4.2][p8] · [Table 1][p9]

Why not train a classifier to separate good grasps from bad ones and use it as the reward, as adversarial imitation rewards such as AMP do? The authors trained one on the same backbone, descriptors and perturbed sequences. The difference shows when the hand is almost there. In a sweep over 20 training grasps, the hand closes in on its reference pose from 12 cm to 0 cm. After the validity gate, the classifier’s score is 0.809 at 2 cm and 0.872 at 0 cm. The full scorer rises from 0.680 to 0.999 over the same 2 cm. The table’s Δnear column, which matches this rise computed from unrounded scores, gives 0.064 for the classifier and 0.320 for the full scorer, five times as much (my calculation). The full scorer’s score also increased on 99.5% of adjacent steps toward the reference. In these sweeps the mean score reaches 0.65, the threshold used in the policy evaluations, between 3 cm (0.502) and 2 cm (0.680) of offset and between 30° (0.620) and 20° (0.698) of rotation (my reading of the table). [Table A2][p18]

The second row is the paper’s evidence that the scorer can be applied to other hands unchanged. Robot grasps were produced by two generators that never consult the scorer. One is collision-free inverse kinematics (IK) fitted to 21 keypoints of the human hand. The other is SPIDER, which optimizes wrist and finger trajectories by sampling-based model predictive control in MuJoCo. The scorer reads the robot’s link poses only after generation. Mean scores were 0.610 (IK) and 0.568 (SPIDER) on Sharpa and 0.571 and 0.518 on the 20-DoF Wuji hand. The SPIDER grasp of a wrench on Wuji scored 0.087. The authors read these numbers narrowly. The scores measure agreement with a reference and cannot establish which generator produces the more stable grasp. No policy was trained on the Wuji hand. [§4.2][p9] · [Fig. 3][p10]

The third row shows what the residual adds. For each of 20 modes the authors built wrong grasps by swapping use and handover or by turning the hand 180°. The prior alone already ranks these below the right grasps, with an AUC of at least 0.998 in four of five hand settings. Yet it leaves them a mean score near 0.31. Adding the residual brings that below 0.05. For Sharpa grasps from IK, the mean score of the inverted grasp drops from 0.317 to 0.022 while the mean of the correct grasp moves by 0.001. The ranking barely changes. What changes is how much reward a wrong grasp can collect. [A study of visual rewards showed the same effect from the other side: raising a progress score to the fourth power kept every rank and still changed how fast policies learned](/paper/p/2612.36350/). Two caveats apply. Both kinds of wrong grasp also appear at level L5 of the scorer’s training. And no policy was trained with the prior alone, so the residual’s contribution to control is not isolated. [§4.2][p10] · [§5][p13]

{% assign ablation = page.figures[2] %}{% include paper-figure.html figure=ablation lang="en" %}

### One policy, two requests

In the fourth row the request changes and the starting state does not. The same tool starts in the same pose twice, once with a use reference and once with a handover reference. The two rollouts of the Grasp2Use policy end with wrist poses 32.8 cm and 114.9° apart in the object frame. SimToolReal lifts the tool in 99.2% of these trials and reaches 5.95 of six waypoints on pose alone, with a mean score of 0.067. Its switching accuracy of 48.7% is the level of a coin flip between two choices. Lifting and tracking are solved without the scorer. The grasp is what differs. [Another reward added to the SimToolReal baseline grades contacts by the wrench they can resist within their friction cones, where Grasp2Use grades them by resemblance to a human grasp](/paper/p/2612.10615/). With one fixed reference per mode (the anchor protocol), the Grasp2Use policy lifted every tool, completed 4.33 waypoints on average under both the pose and the score conditions, and finished all six in 65.8% of episodes. Note that switching accuracy, mean score and the stricter waypoint count are all computed by the scorer that trained the policy. The authors say so themselves. These metrics measure alignment with the reference, which alone cannot establish that the tool is usable. [§4.3][p10] · [Table 2][p12] · [§5][p13]

The fifth row shows a cost. Ten references were withheld from policy training, although the scorer had seen all ten when it was fitted. Three ask for an intent the policy never practiced on that tool (pincer hold, drill liftup and sprayer hold). Seven ask for a new handover contact, including the blade of a knife. The policy puts more of its contact on the requested region than the ablation does (0.840 against 0.758) and tracks fewer waypoints on pose alone (3.56 against 5.60). Requiring both pose and score leaves 0.83 waypoints. [§4.3][p11] · [Table 2][p12]

### Five trigger pulls under disturbance

The last row is the only test whose pass mark does not involve the scorer. An episode succeeds when the trigger completes five consecutive press and release cycles. Each press must reach at least 80% of trigger travel for 0.25 s and be followed by a release below 15%. All three policies were post-trained for this task with the same contact physics, observation and action delays and trigger curriculum, and with no disturbance. At test time, 0g adds nothing. The 1g, 2g and 3g levels apply random forces and torques scaled by the tool’s mass with probability 0.25 from the first press command onward, with force scales of 10, 20 and 30 m/s². [§4.4][p11] · [§4.4][p12]

| Five-cycle success | 0g | 1g | 2g | 3g |
| --- | --- | --- | --- | --- |
| All six tools, SimToolReal + 5D | 95.0% | 15.0% | 0.0% | 0.0% |
| All six tools, Without scorer | 95.8% | 60.8% | 38.3% | 26.7% |
| All six tools, Grasp2Use | 93.3% | 83.3% | 77.5% | 56.7% |
| Drills, Without scorer | 96.7% | 95.0% | 68.3% | 51.7% |
| Drills, Grasp2Use | 95.0% | 95.0% | 93.3% | 90.0% |
| Sprayers, Without scorer | 95.0% | 26.7% | 8.3% | 1.7% |
| Sprayers, Grasp2Use | 91.7% | 71.7% | 61.7% | 23.3% |

Each cell for all six tools is 120 trials. Each cell for drills or sprayers is 60. [Table 3][p13]

Without disturbance the three policies are within 2.5 points of each other, from 93.3% to 95.8%. The post-training taught all of them to pull the trigger. The gap opens once the tool is pushed. Pooled over 1g to 3g, Grasp2Use succeeded in 261 of 360 trials (95% interval 67.7–76.9%), Without scorer in 151 (37.0–47.1%) and SimToolReal + 5D in 18 (3.2–7.8%). Falls point the same way. At 2g the tool was dropped in 12.5% of Grasp2Use trials and 44.2% of the ablation’s. The ablation is still ahead in individual cells. On one drill at 1g it succeeded in 100% of trials against 90% for Grasp2Use. Per tool, the pooled gain runs from 3.3 points (drill o27111, 57 against 55 of 60) to 51.7 points (sprayer A01006, 32 against 1 of 60). The counts are my calculation from the percentages in Table A3. [Table 3][p13] · [Table A3][p19]

What is held fixed in this comparison, and what is not? The contact physics, the delays and the trigger curriculum of post-training are shared. The starting points differ. SimToolReal + 5D starts from the SimToolReal checkpoint and receives five extra privileged inputs: the trigger angle, the press command and the 3D offset from trigger to palm. The other two start from their own grasp checkpoints without those inputs. Only Grasp2Use keeps the grasp-score constraint during post-training. The authors therefore report the result as the outcome of whole training procedures and do not attribute the gap to one reward term. Each condition is a single trained policy. The intervals describe the sampling of trials from that one checkpoint and say nothing about another training seed. With 20 trials per tool and level, one trial is worth 5 points. [§4.4][p12] · [Table A3][p19]

The sprayers show where the benefit ends. At 3g Grasp2Use finished 54 of 60 drill trials and 14 of 60 sprayer trials. The bottle fell in 19 of those 60, so in at least 27 the hand kept the bottle and still failed to finish five pulls. A grasp that survives a push is a different thing from a finger that stays on the trigger. [REUSE applies the same kind of yardstick to regrasping inside the hand: it grades the new grasp by the line written or the nail pulled afterward](/paper/p/2612.16579/). The trigger test adds that kind of outcome to an evaluation that otherwise relies on the score. [§4.4][p13]

{% assign actuation = page.figures[3] %}{% include paper-figure.html figure=actuation lang="en" %}

## Further Analysis

The design worth carrying away is the division of labor inside the score. The hand-written prior supplies a slope everywhere near the reference, so a policy 2 cm from the right grasp is still paid for closing in. The learned residual is only allowed to subtract. It can veto a grasp that looks similar and serves the wrong purpose, and it cannot invent a high score where the geometry disagrees. Table A2 and Fig. 4 show each half doing its own job. The price is one-sidedness. A grasp that would work but sits far from the single reference earns little reward.

**Limitation (authors).** A single frame also encodes incidental choices of palm orientation and finger placement, and a useful alternative far from the reference receives little reward because the residual can only lower the prior’s score. The wrong grasps in Fig. 4 come from perturbation families used in training, so it is open whether the scorer separates a usable grasp from a near miss, such as an index finger just beyond the trigger. Each condition in the control and trigger experiments is one trained policy. The policies differ in initialization and training conditions, and a prior-only policy was not trained. The method assumes access to object geometry, a reference region and hand and object poses. Transfer to hardware is untested. [§5][p13]

**Limitation (my reading).** Fig. 1(c) carries the label “5-min adaptation on unseen objects” with before and after images of a hand and a wine glass. I found no experiment, number or protocol for it anywhere in v1, so it should not be read as a result. The contact field is purely geometric. It measures proximity and surface normals and never force, and the gate is said to give no guarantee of force closure. Whether a high score means a firm hold is tested only indirectly, through the fall rates. The pooled interval treats 360 trials as interchangeable, although success depends strongly on the tool. At 3g Grasp2Use ranges from 20% to 95% across the six tools, so the interval says little about a seventh. Finally, the main text points to Appendix A for optimization hyperparameters, but the appendix lists reward weights, split counts and evaluation details. The loss weights, the constants of the prior, the number of consecutive steps required at a waypoint, the end points of the curriculum and the optimizer settings are not reported, and the PDF gives no code link.

**Proposed check.** The trigger test is an outcome that does not depend on the scorer, so it can label near misses. Start from grasps that pass the five-pull test in simulation, shift the index finger or rotate the palm in small steps, and find by bisection the smallest change after which the test fails. Then ask whether the frozen scorer ranks each passing grasp above its failing neighbor, and compare the prior, the classifier and the full scorer on those pairs. [An audit of vision-language reward models built its near misses in the same way, by searching for the smallest command change that turns a success into a failure](/paper/p/2612.30279/). A second check is a policy trained with the prior alone under the same schedule, which the authors themselves name as the missing control.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 들어 올리기와 자세 추종에만 reward를 주면 policy는 망치의 머리를 쥐든 손잡이를 쥐든 같은 값을 받는다. 그 grasp로 못을 칠 수 있는지, 드릴의 trigger에 손가락이 닿는지는 reward에 들어 있지 않다.
- **기여.** Grasp2Use는 사람이 도구를 쥔 장면 하나를 reference로 삼아 어떤 손의 grasp든 0에서 1 사이의 점수로 평가한다. 학습 후 고정한 이 점수로 강화학습 policy에 reward를 주고, 다음 waypoint로 넘어가는 조건에도 쓴다.
- **Novelty.** 사람 손과 로봇 손을 손의 여섯 부위가 물체의 어디에 닿는지로 비교하므로 retargeting이 필요 없다. Reference 근처의 점수 기울기는 사람이 설계한 거리 식이 만든다. 학습한 항은 점수를 깎을 수만 있다.
- **검증.** 시뮬레이션에서 같은 trigger curriculum으로 post-training한 뒤 드릴 3종과 분무기 3종에 외란을 준 360회 가운데 Grasp2Use는 261회에서 trigger를 다섯 번 연속으로 당겼다. Scorer 없이 학습한 policy는 151회였다. 성공 여부는 trigger의 움직임만으로 판정했다.
- **한계.** 조건마다 policy를 하나씩만 학습했고, 세 policy는 post-training을 시작한 checkpoint와 입력이 서로 다르다. Policy는 시뮬레이션의 Sharpa 손에서만 학습하고 평가했다. 가장 강한 외란에서 분무기는 60회 중 14회만 성공했다.

{% assign overview_ko = page.figures[0] %}{% include paper-figure.html figure=overview_ko lang="ko" %}

## 작동 원리

탁자 위에 망치가 놓여 있다. 같은 로봇 손이 이 망치로 못을 쳐야 할 때도 있고 사람에게 건네야 할 때도 있다. 못을 치려면 손잡이를 쥐어야 한다. 건넬 때는 머리 쪽을 쥐고 손잡이를 비워 두어야 한다. 망치를 들어 목표 자세로 옮기는 것에만 reward를 주면 두 grasp를 구별할 수 없다. Grasp2Use는 episode마다 입력을 하나 더 준다. 사람 손(MANO 손 모델)이 요청된 목적에 맞게 도구를 쥔 한 프레임과, 손이 닿아야 할 물체 영역이다. 논문은 이 프레임을 **reference**라고 부른다. Scorer는 로봇의 현재 grasp를 reference와 비교해 0과 1 사이의 점수 S를 돌려준다. 손가락 궤적이나 목표 관절 각도는 주지 않는다. 그 grasp에 이르는 동작은 policy가 스스로 찾아야 한다. [§1][p2] · [§3][p4]

### 두 손의 접촉을 하나의 점수로

사람 손과 22자유도 로봇 손은 관절끼리 짝지어 비교할 수 없다. Scorer는 두 손이 물체의 어디에 닿는지를 비교한다. 사람 손과 로봇 손을 똑같이 손바닥, 엄지, 검지, 중지, 약지, 새끼손가락의 여섯 부위로 나눈다. 물체 표면에서는 점 128개를 뽑고, 점마다 바깥쪽 법선과 목표 영역에 속하는지를 기록한다. 좌표는 모두 물체 좌표계로 나타낸다. [§3.1][p4]

| 단계 | 계산하는 것 | 필요한 이유 |
| --- | --- | --- |
| Contact field | 물체 점 128개와 손 부위 여섯 개의 쌍마다, 그 부위의 손바닥 쪽 표면에서 가장 가까운 점까지의 거리를 구한다. 폭이 좁은 kernel(손바닥 크기의 0.14배)은 접촉을, 넓은 kernel(0.36배)은 접근을 나타낸다. 점 하나에 숫자 20개가 붙는다. | 손등 쪽이 닿거나 표면을 스치는 접촉은 가중치를 낮춘다. 넓은 kernel은 손가락이 아직 다가가는 중에도 값을 낸다. |
| Descriptor | Grasp 하나를 숫자 61개로 요약한다. 부위별 접촉이 목표 영역을 기준으로 어디에 있는지, 얼마나 강한지, 손바닥의 방향, 목표 영역 안에 있는 접촉의 비율과 그 영역의 위치, 부위별로 닿은 면의 법선, 엄지나 손바닥이 손가락과 마주 보는 정도를 나타내는 항 여섯 개를 담는다. | 사람 reference와 로봇 grasp를 같은 형식으로 요약한다. 얇은 손잡이에서는 양쪽 면의 접촉 위치가 거의 같아서 법선으로 두 면을 구분한다. |
| Validity gate | 손가락이 옆으로 교차하거나, 접촉하는 부위가 너무 적거나, 손가락과 마주 보는 엄지나 손바닥이 없으면 작아지는 0과 1 사이의 계수. | 기하학적으로 말이 되는 grasp인지 확인한다. 저자들은 이 검사가 force closure를 보장하지 않는다고 적었다. |
| Energy | 두 descriptor 사이의 거리를 매끄러운 penalty에 통과시킨 값에, contact field와 두 descriptor를 읽는 작은 network(FiLM을 쓴 2층 PointNet)의 0 이상인 출력을 더한다. | 거리 항은 reference 근처에서 매끄럽게 변한다. Network는 거리만으로는 충분히 낮아지지 않는 어긋난 접촉에 penalty를 더한다. |
| 점수 | S = gate × exp(−(거리 energy + 학습한 energy)) | 학습한 energy는 음수가 될 수 없다. 거리만으로 정한 점수를 낮출 수는 있어도 높일 수는 없다. |

논문의 용어로 거리 부분은 **analytical prior**, 학습한 부분은 **residual**이다. 두 항의 역할은 식의 형태에서부터 다르다. 점수는 gate와 prior가 허용한 값을 넘지 못한다. Residual은 prior가 지나치게 높게 준 점수를 깎을 수 있다. Prior가 낮게 준 grasp를 되살릴 수는 없다. [§3.2][p5]

### Residual은 무엇으로 학습하는가

Residual은 사람의 grasp만으로 offline에서 학습한다. 로봇 grasp도, 사람과 로봇을 짝지은 retargeting 자료도 쓰지 않는다. 사람 grasp 하나를 조금씩 흩뜨려 L0부터 L5까지 여섯 단계의 sequence를 만든다. L0와 L1은 여전히 받아들일 수 있는 grasp다. Sequence의 37.5%에서는 손을 2–6 mm, 2°–6° 옮긴다. 다른 37.5%에서는 손 모양, 손가락 굽힘, 손 크기, 물체 두께를 바꾼다. 나머지 25%에서는 같은 범주와 intent(쥐는 목적)로 다른 물체를 쥔 사람 grasp를 reference로 삼고, 이때도 residual이 작게 나오도록 학습한다. 손 모양이나 물체가 달라도 괜찮다는 것을 residual이 배우는 곳은 뒤의 두 묶음뿐이다. 로봇 손은 학습에 등장하지 않는다. L2부터 L4까지는 최대 12.5 cm, 125°까지 점점 어긋난다. L5에서는 엉뚱한 부위를 쥐거나, 손을 140°–180° 뒤집거나, 손가락 순서를 바꾸거나, intent가 다른 grasp와 짝짓는다. Loss는 받아들일 수 있는 단계의 energy를 낮게, L5의 energy를 높게 두고 그 사이 단계는 순서대로 놓이게 한다. [§3.2][p6]

{% assign pipeline_ko = page.figures[1] %}{% include paper-figure.html figure=pipeline_ko lang="ko" %}

### 학습 episode 한 번

1. **Reset.** Simulator가 mode 하나를 고르고 그 mode의 reference 묶음에서 사람 reference 하나를 뽑는다. 논문은 mode를 따로 정의하지 않는다. 쓰임새로 보면 도구 범주와 use, handover 같은 intent의 조합이다. Policy와 scorer는 episode가 끝날 때까지 같은 reference를 받는다.
2. **기본 reward.** 손끝이 목표 영역에 다가가기(가중치 50), 들어 올리기(300), 물체 keypoint로 목표 자세 따라가기(600)에 reward를 준다.
3. **점수가 오를 때만 주는 reward.** 도구를 들어 올린 뒤에는 점수가 그 episode의 이전 최고값을 넘을 때만, 넘은 만큼에 400을 곱해 준다. 점수가 0.50에서 0.65로 오르면 60을 한 번 받는다. 그 뒤로 0.65를 유지하는 step에서는 이 항으로 더 받는 것이 없다. 좋은 grasp에 매 step reward를 주면 policy가 가만히 들고만 있는 쪽을 택할 수 있다는 것이 저자들의 설명이다.
4. **Waypoint bonus.** Waypoint 하나를 완료하면 1,000 × (0.4 + 0.6 × S)를 받는다. 점수가 0.65이면 790이다. Reference를 전혀 따르지 않는 grasp도 400은 받으므로, grasp를 아직 배우는 중에도 도구를 옮길 이유가 남는다.
5. **완료 조건.** 네 조건이 정해진 step 수만큼 연속으로 유지되어야 waypoint가 완료된다. 도구를 들어 올린 상태이고, 위치 오차가 허용 범위 안이고, 도구의 주축이 목표 축에서 60° 이내이고, 점수가 threshold 이상이어야 한다. 그 축 둘레의 회전은 제한하지 않는다.
6. **Curriculum.** Mode마다 먼저 점수 threshold를 0에서부터 올리고, 그다음 위치 허용 오차를 줄인다.

도구와 intent에 따라 return의 크기가 크게 다르다. 그래서 actor의 advantage는 reference 묶음별로 정규화하고 critic의 target은 그대로 둔다. [§3.3][p6] · [Eq. 8][p7]

Policy는 SimToolReal 환경을 바탕으로 Isaac Lab에서 SAPG로 학습한다. 7자유도 KUKA iiwa14 팔과 22자유도 Sharpa 왼손의 관절 위치 목표 29개를 60 Hz로 출력한다. 입력은 reference descriptor, proprioception, 그리고 목표 영역 표시와 목표까지의 offset이 붙은 물체 점 128개다. 논문이 나열한 actor 입력에 점수는 없다. 점수는 reward와 waypoint 완료 조건을 통해서만 policy에 전해진다. 평가에서는 같은 scorer가 판정에도 쓰인다. 들어 올리기와 축 조건에 더해 위치 오차가 4 cm 이내이고 점수가 0.65 이상인 waypoint만 더 엄격한 집계에 들어간다. [§3.4][p7] · [Table A1][p17]

## 검증 결과

Scorer는 사람 손과 물체의 상호작용을 모은 데이터셋 OakInk에서 실제 물체 25개를 쥔 사람 grasp 318개로 1분 안에 학습했다. 도구 범주는 열 개(손전등, 프라이팬, 망치, 칼, pincer, 전동 드릴, 드라이버, 칫솔, 분무기, 렌치)이고 intent는 use, handover, liftup, hold의 네 가지다. 부록에 따르면 grasp 하나에서 흩뜨린 sequence를 여덟 개씩 만들어 2,152개를 학습에, 392개를 validation에 썼다. Grasp로는 269개와 49개다(필자의 계산). 이후 모든 실험에서 scorer의 가중치는 고정했다. 비교 대상인 policy는 둘이다. **SimToolReal**은 Grasp2Use의 바탕이 된, 들어 올리기와 자세 추종으로 학습한 policy이며 reference를 받지 않는다. **Without scorer**는 Grasp2Use의 PointNet과 목표 영역 표시는 그대로 두고 점수 상승 reward, bonus 조절, 점수 threshold를 뺀 ablation이다. 모든 학습과 rollout은 NVIDIA RTX 6000D GPU 한 대에서 실행했다. [§4.1][p7] · [Appendix A][p17]

| 시험 | 표본 | 비교 | 결과 |
| --- | --- | --- | --- |
| 다른 물체에서 대응하는 사람 grasp 찾기(OakInk) | 질의 5,541건, 물체당 후보 약 28개 | Prior만 사용 → 전체 scorer | Top-1이 학습에 쓴 10개 범주에서 59.2% → 66.2%, 처음 보는 범주에서 48.4% → 51.0%. AMP 방식 classifier는 63.1%와 44.6%. [Table 1][p9] |
| Scorer가 본 적 없는 로봇 grasp 채점 | 도구 30개, 손과 생성 방법마다 도구당 후보 1개 | Sharpa와 Wuji 손, IK와 SPIDER 생성 | 평균 점수 0.518–0.610. 옮겨 온 사람 grasp는 0.697. 분무기와 프라이팬에서는 0.60을 넘은 로봇 grasp가 없다. [Fig. 3][p10] |
| 목적이 다르거나 뒤집힌 grasp 걸러내기 | 20개 mode, 손 설정 5개 | Prior만 사용 → 전체 scorer | 로봇 손에서 intent가 어긋난 grasp의 평균 점수 0.305–0.317 → 0.042–0.055. [Fig. 4][p11] |
| 같은 시작 상태에서 요청에 따라 grasp 바꾸기 | 도구 30개, 회차당 240 episode | 초기 물체 자세를 고정하고 use와 handover를 각각 요청 | Switching accuracy는 Grasp2Use policy 91.4%, Without scorer 62.8%, SimToolReal 48.7%. [Table 2][p12] |
| Policy 학습에서 뺀 reference | Reference 10개, 회차당 240 episode | Without scorer → Grasp2Use policy(anchor 평가) | 목표 영역에 놓인 접촉의 비율 0.758 → 0.840. 자세만 본 waypoint 수 5.60 → 3.56. [Table 2][p12] |
| 외란 속에서 trigger 다섯 번 당기기 | 방법당 360회(도구 6 × 강도 3 × 20회) | 같은 trigger curriculum으로 post-training한 뒤 | Grasp2Use 72.5%, Without scorer 41.9%, SimToolReal + 5D 5.0%. [Table 3][p13] |

### 고정한 scorer가 구분하는 것

첫 행은 좁은 질문을 던진다. 실제 물체를 쥔 사람 grasp 하나를 reference로 두고, 같은 범주의 다른 가상 물체에 있는 후보 약 28개 가운데 대응하는 grasp를 1위로 올리는지 본다. 무작위로 줄을 세우면 학습에 쓴 범주에서 16.0%, 처음 보는 범주에서 12.2%를 맞힌다. (논문은 처음 보는 범주를 23개로 센다. 표의 각주에 따르면 이 matching 질의를 만들 수 있었던 범주는 그중 17개다.) 난이도는 서로 비슷한 정답 후보가 얼마나 많은지에 크게 좌우된다. 안경에서는 89.0%를 맞히지만 머그컵에서는 8.5%에 그친다. 원통 둘레에 비슷한 grasp가 약 200개 있고 그중 하나만 정답으로 인정되기 때문이다. 학습에 쓴 범주의 질의 일부는 scorer가 학습한 grasp와 겹친다. 그래서 저자들은 scorer가 본 적 없는 물체(칼과 분무기)의 validation 질의도 따로 보고한다. 여기서 Top-1은 전체 scorer 47.5%, classifier 46.6%, prior 41.2%이고 평균 순위는 5.61, 14.53, 9.69다. 학습에 쓴 범주에서 같은 부위를 쥔 grasp와 다른 부위를 쥔 grasp의 점수 비(중앙값)는 prior의 1.60에서 전체 scorer의 5.83으로 커졌다. [§4.2][p8] · [Table 1][p9]

좋은 grasp와 나쁜 grasp를 가르는 classifier를 학습해 reward로 쓰면 안 될까? AMP 같은 adversarial imitation reward가 쓰는 방식이다. 저자들은 같은 backbone, descriptor, 흩뜨린 sequence로 classifier를 학습해 비교했다. 차이는 손이 거의 다 왔을 때 드러난다. 학습에 쓴 grasp 20개에서 손을 reference 자세로부터 12 cm 떨어진 곳에서 0 cm까지 다가가게 한다. Validity gate를 적용한 classifier의 점수는 2 cm에서 0.809, 0 cm에서 0.872다. 전체 scorer는 같은 2 cm 구간에서 0.680에서 0.999로 오른다. 표의 Δnear 열은 이 상승 폭을 반올림 전 점수로 계산한 값과 일치하며, classifier가 0.064, 전체 scorer가 0.320이다. 다섯 배 차이다(필자의 계산). 전체 scorer의 점수는 인접한 두 지점의 99.5%에서 reference에 가까운 쪽이 더 높았다. 이 sweep에서 평균 점수가 policy 평가의 기준인 0.65에 이르는 곳은 거리로는 3 cm(0.502)와 2 cm(0.680) 사이, 회전으로는 30°(0.620)와 20°(0.698) 사이다(필자가 표에서 읽은 값). [Table A2][p18]

둘째 행은 scorer를 다른 손에 그대로 쓸 수 있다는 주장의 근거다. 로봇 grasp는 scorer를 참조하지 않는 두 방법으로 만들었다. 하나는 사람 손의 keypoint 21개에 맞춘, 충돌 없는 inverse kinematics(IK)다. 다른 하나는 MuJoCo에서 sampling 기반 model predictive control로 손목과 손가락의 궤적을 최적화하는 SPIDER다. Scorer는 생성이 끝난 뒤에 로봇 link의 자세만 읽는다. 평균 점수는 Sharpa에서 0.610(IK)과 0.568(SPIDER), 20자유도 Wuji 손에서 0.571과 0.518이었다. Wuji에서 SPIDER가 만든 렌치 grasp는 0.087에 그쳤다. 저자들은 이 숫자의 의미를 좁게 잡는다. 점수는 reference와 얼마나 일치하는지를 잴 뿐이고, 어느 생성 방법이 더 안정적인 grasp를 만드는지는 알려 주지 않는다. Wuji 손으로 policy를 학습한 실험은 없다. [§4.2][p9] · [Fig. 3][p10]

셋째 행은 residual이 무엇을 더하는지 보여준다. 20개 mode마다 use와 handover를 맞바꾸거나 손을 180° 돌려 맞지 않는 grasp를 만들었다. Prior만으로도 이런 grasp는 맞는 grasp보다 낮은 순위에 놓인다. 다섯 가지 손 설정 중 네 곳에서 AUC가 0.998 이상이다. 그런데 평균 점수는 0.31 근처에 남는다. Residual을 더하면 0.05 아래로 내려간다. IK로 만든 Sharpa grasp에서 뒤집힌 grasp의 평균 점수는 0.317에서 0.022로 떨어지고, 맞는 grasp의 평균은 0.001만 변한다. 순위는 거의 그대로다. 달라지는 것은 맞지 않는 grasp가 받을 수 있는 reward의 크기다. [Visual reward를 평가한 연구는 반대 방향에서 같은 현상을 보였다. Progress 점수를 네제곱해 모든 순위를 그대로 두었는데도 policy가 학습하는 속도가 달라졌다](/paper/p/2612.36350/). 단서가 둘 있다. 두 종류의 맞지 않는 grasp는 scorer 학습의 L5에도 들어 있던 유형이다. 그리고 prior만으로 policy를 학습한 비교가 없어서 residual이 제어에 기여한 몫은 분리되지 않았다. [§4.2][p10] · [§5][p13]

{% assign ablation_ko = page.figures[2] %}{% include paper-figure.html figure=ablation_ko lang="ko" %}

### Policy 하나에 두 가지 요청

넷째 행에서는 시작 상태를 그대로 두고 요청만 바꾼다. 같은 도구를 같은 자세에서 두 번 시작하되 한 번은 use reference를, 한 번은 handover reference를 준다. Grasp2Use policy의 두 rollout은 물체 좌표계에서 손목 자세가 32.8 cm, 114.9° 다르다. SimToolReal은 이 시험의 99.2%에서 도구를 들어 올리고 자세만 보면 waypoint 여섯 개 중 평균 5.95개에 도달하지만, 평균 점수는 0.067이다. Switching accuracy 48.7%는 둘 중 하나를 무작위로 고를 때와 같은 수준이다. 들어 올리기와 자세 추종은 scorer 없이도 해결된다. 달라지는 것은 grasp다. [SimToolReal baseline에 더한 다른 reward는 접촉이 마찰원뿔 안에서 버틸 수 있는 wrench로 접촉을 평가한다. Grasp2Use는 사람 grasp와 닮은 정도로 평가한다](/paper/p/2612.10615/). Mode마다 reference를 하나로 고정한 anchor 평가에서 Grasp2Use policy는 모든 도구를 들어 올렸고, 자세와 점수 조건을 함께 만족한 waypoint가 평균 4.33개였으며, episode의 65.8%에서 여섯 개를 모두 완료했다. 주의할 점이 있다. Switching accuracy, 평균 점수, 더 엄격한 waypoint 수는 모두 policy를 학습시킨 바로 그 scorer로 계산한다. 저자들도 이 점을 직접 밝혔다. 이 지표들은 reference와의 일치를 잴 뿐이며, 그것만으로 도구를 쓸 수 있다고 말할 수는 없다. [§4.3][p10] · [Table 2][p12] · [§5][p13]

다섯째 행은 대가를 보여준다. Reference 10개를 policy 학습에서 뺐다. Scorer는 학습할 때 이 10개를 모두 보았다. 셋은 그 도구에서 policy가 연습한 적 없는 intent를 요구한다(pincer hold, drill liftup, sprayer hold). 일곱은 handover의 새로운 접촉 위치를 요구하며 칼날을 쥐는 경우도 있다. Policy는 ablation보다 요청된 영역에 접촉을 더 많이 두지만(0.840 대 0.758) 자세만 본 waypoint 수는 줄어든다(3.56 대 5.60). 자세와 점수를 함께 요구하면 0.83개가 남는다. [§4.3][p11] · [Table 2][p12]

### 외란 속에서 trigger 다섯 번 당기기

마지막 행은 합격 기준에 scorer가 들어가지 않는 유일한 시험이다. Trigger를 누르고 놓는 동작을 다섯 번 연속으로 해내야 성공이다. 누를 때는 trigger 이동 범위의 80% 이상을 0.25초 동안 유지해야 하고, 그 뒤 15% 아래로 놓아야 한다. 세 policy는 모두 같은 접촉 물리, 관측과 동작의 지연, trigger curriculum으로 외란 없이 post-training했다. 평가의 0g에서는 외란을 주지 않는다. 1g, 2g, 3g에서는 첫 누름 명령부터 도구의 질량에 비례하는 무작위 힘과 torque를 0.25의 확률로 가한다. 힘의 크기는 각각 10, 20, 30 m/s²에 해당한다. [§4.4][p11] · [§4.4][p12]

| 다섯 cycle 성공률 | 0g | 1g | 2g | 3g |
| --- | --- | --- | --- | --- |
| 도구 6종 전체, SimToolReal + 5D | 95.0% | 15.0% | 0.0% | 0.0% |
| 도구 6종 전체, Without scorer | 95.8% | 60.8% | 38.3% | 26.7% |
| 도구 6종 전체, Grasp2Use | 93.3% | 83.3% | 77.5% | 56.7% |
| 드릴, Without scorer | 96.7% | 95.0% | 68.3% | 51.7% |
| 드릴, Grasp2Use | 95.0% | 95.0% | 93.3% | 90.0% |
| 분무기, Without scorer | 95.0% | 26.7% | 8.3% | 1.7% |
| 분무기, Grasp2Use | 91.7% | 71.7% | 61.7% | 23.3% |

도구 6종 전체의 칸 하나는 120회, 드릴과 분무기의 칸 하나는 60회다. [Table 3][p13]

외란이 없을 때 세 policy의 성공률은 93.3%에서 95.8%로, 2.5%p 안에 모여 있다. Trigger를 당기는 동작은 post-training으로 셋 다 배웠다. 차이는 도구를 밀기 시작하면 벌어진다. 1g부터 3g까지 합치면 Grasp2Use는 360회 중 261회(95% 구간 67.7–76.9%), Without scorer는 151회(37.0–47.1%), SimToolReal + 5D는 18회(3.2–7.8%) 성공했다. 도구를 떨어뜨린 비율도 같은 방향이다. 2g에서 Grasp2Use는 12.5%, ablation은 44.2%였다. 다만 칸별로는 ablation이 앞선 곳도 있다. 드릴 한 종의 1g에서는 ablation이 100%, Grasp2Use가 90%였다. 도구별로 1g부터 3g까지 합친 이득은 3.3%p(드릴 o27111, 60회 중 57회 대 55회)에서 51.7%p(분무기 A01006, 60회 중 32회 대 1회)까지 다르다. 횟수는 Table A3의 백분율에서 필자가 계산했다. [Table 3][p13] · [Table A3][p19]

이 비교에서 무엇이 같고 무엇이 다른가? Post-training의 접촉 물리, 지연, trigger curriculum은 같다. 출발점은 다르다. SimToolReal + 5D는 SimToolReal checkpoint에서 출발하고 privileged 입력 다섯 개를 더 받는다. Trigger 각도, 누름 명령, trigger에서 손바닥까지의 3D offset이다. 나머지 둘은 각자의 grasp 학습 checkpoint에서 출발하고 이 입력을 받지 않는다. Post-training 중에 grasp 점수 조건을 유지한 것은 Grasp2Use뿐이다. 그래서 저자들은 이 결과를 학습 절차 전체의 결과로 보고하고, 격차를 reward 항 하나의 효과로 돌리지 않는다. 조건마다 학습한 policy는 하나다. 신뢰구간은 그 checkpoint 하나에서 시험을 반복할 때의 표본 변동을 나타낼 뿐, 다른 seed로 학습했을 때의 차이는 담지 않는다. 도구와 강도마다 20회이므로 한 번의 성공이 5%p다. [§4.4][p12] · [Table A3][p19]

분무기는 이 방법의 이득이 어디까지인지 보여준다. 3g에서 Grasp2Use는 드릴 60회 중 54회, 분무기 60회 중 14회를 성공했다. 그 60회 중 병을 떨어뜨린 것은 19회이므로, 적어도 27회는 병을 쥔 채로 다섯 번을 채우지 못했다. 밀려도 놓치지 않는 grasp와 trigger 위에 손가락이 남아 있는 grasp는 다른 문제다. [REUSE는 손 안에서 고쳐 쥐는 문제에 같은 종류의 잣대를 쓴다. 새 grasp를 그 뒤에 실제로 쓴 선이나 뽑은 못으로 평가한다](/paper/p/2612.16579/). Trigger 시험은 점수에 기대던 평가에 그런 결과 기준을 더한다. [§4.4][p13]

{% assign actuation_ko = page.figures[3] %}{% include paper-figure.html figure=actuation_ko lang="ko" %}

## 추가 분석

이 논문에서 가져갈 설계는 점수 안에서 두 항의 역할을 나눈 방식이다. 사람이 설계한 prior는 reference 근처 어디에서나 기울기를 준다. 올바른 grasp에서 2 cm 떨어진 policy도 다가가는 만큼 reward를 받는다. 학습한 residual은 점수를 깎을 수만 있다. 겉보기에 비슷하지만 목적에 맞지 않는 grasp의 점수는 낮출 수 있고, 기하가 맞지 않는 곳에 높은 점수를 만들어 내지는 못한다. Table A2와 Fig. 4는 두 항이 각자의 역할을 한다는 것을 보여준다. 대가는 한쪽으로만 작동한다는 점이다. 실제로 쓸 수 있는 grasp라도 하나뿐인 reference에서 멀면 reward를 거의 받지 못한다.

**한계(저자).** 한 프레임에는 손바닥 방향이나 손가락 위치처럼 우연히 정해진 선택도 담긴다. Residual은 prior의 점수를 낮출 수만 있으므로 reference에서 먼 쓸 만한 대안은 reward를 거의 받지 못한다. Fig. 4의 맞지 않는 grasp는 학습에 쓴 perturbation 유형에서 나왔다. 검지가 trigger를 살짝 벗어난 경우 같은 near miss를 쓸 수 있는 grasp와 구분하는지는 열려 있다. 제어와 trigger 실험의 각 조건은 학습한 policy 하나다. Policy들은 초기화와 학습 조건이 서로 다르고, prior만으로 학습한 policy는 없다. 이 방법은 물체 형상, reference 영역, 손과 물체의 자세를 안다고 가정한다. 실제 로봇으로의 이전은 시험하지 않았다. [§5][p13]

**한계(필자의 판단).** Fig. 1(c)에는 손과 와인 잔의 전후 그림과 함께 “5-min adaptation on unseen objects”라는 문구가 있다. v1 어디에서도 이에 해당하는 실험, 수치, 절차를 찾지 못했으므로 결과로 읽어서는 안 된다. Contact field는 순수하게 기하학적이다. 거리와 표면 법선을 잴 뿐 힘은 재지 않으며, gate도 force closure를 보장하지 않는다고 했다. 높은 점수가 단단히 쥔 상태를 뜻하는지는 낙하 비율로만 간접 확인된다. 합친 신뢰구간은 360회를 서로 바꿔도 되는 시험으로 다루지만, 성공률은 도구에 따라 크게 다르다. 3g에서 Grasp2Use의 성공률은 도구 여섯 종에 걸쳐 20%에서 95%까지 퍼져 있어서, 이 구간으로 일곱 번째 도구를 예상하기는 어렵다. 끝으로 본문은 optimization hyperparameter를 Appendix A에서 설명한다고 했지만 부록에는 reward 가중치, 데이터 분할 수, 평가 설정만 있다. Loss 가중치, prior의 상수, waypoint에서 요구하는 연속 step 수, curriculum의 끝값, optimizer 설정은 보고되지 않았고 PDF에 코드 주소도 없다.

**확인 제안.** Trigger 시험은 scorer에 의존하지 않는 결과이므로 near miss에 정답을 붙이는 데 쓸 수 있다. 시뮬레이션에서 다섯 번 당기기를 통과한 grasp에서 출발해 검지를 조금씩 옮기거나 손바닥을 조금씩 돌리고, 시험에 실패하기 시작하는 가장 작은 변화를 이분법으로 찾는다. 그런 다음 고정한 scorer가 통과한 grasp를 바로 옆의 실패한 grasp보다 높게 매기는지 확인하고, prior, classifier, 전체 scorer를 이 쌍들에서 비교한다. [Vision-language reward model을 점검한 연구도 같은 방식으로 near miss를 만들었다. 성공을 실패로 바꾸는 가장 작은 명령 변화를 탐색했다](/paper/p/2612.30279/). 둘째 확인은 같은 일정에서 prior만으로 학습한 policy다. 저자들도 빠진 대조군으로 직접 꼽았다.

[p2]: https://arxiv.org/pdf/2612.36388v1#page=2
[p4]: https://arxiv.org/pdf/2612.36388v1#page=4
[p5]: https://arxiv.org/pdf/2612.36388v1#page=5
[p6]: https://arxiv.org/pdf/2612.36388v1#page=6
[p7]: https://arxiv.org/pdf/2612.36388v1#page=7
[p8]: https://arxiv.org/pdf/2612.36388v1#page=8
[p9]: https://arxiv.org/pdf/2612.36388v1#page=9
[p10]: https://arxiv.org/pdf/2612.36388v1#page=10
[p11]: https://arxiv.org/pdf/2612.36388v1#page=11
[p12]: https://arxiv.org/pdf/2612.36388v1#page=12
[p13]: https://arxiv.org/pdf/2612.36388v1#page=13
[p17]: https://arxiv.org/pdf/2612.36388v1#page=17
[p18]: https://arxiv.org/pdf/2612.36388v1#page=18
[p19]: https://arxiv.org/pdf/2612.36388v1#page=19
