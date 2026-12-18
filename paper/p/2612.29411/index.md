---
layout: paper-brief
nav_exclude: true
section: paper
title: "What Your Policy Cannot See: Robot Data Curation via Observability Estimation"
description: "FOCUS uses earlier frames to select robot demonstrations. Keeping 60% raised π₀.₅ success by 23.8 points across six tasks without adding history at deployment."
paper_id: arxiv:2612.29411
permalink: /paper/p/2612.29411/
comment_id: paper-2612.29411
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
math: true
authors: [Tian Gao, Zhengxu Yan, Anubha Mahajan, Rohan Tan Bhowmik, Joey Hejna, Dorsa Sadigh, Chelsea Finn]
affiliations: [Stanford University]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29411v1
aliases: [FOCUS, FOCUS-extra, FOCUS-history]
resource_links:
  - label: Project
    url: https://focus-observability.github.io/
  - label: Results
    url: https://focus-observability.github.io/#results
summary: "FOCUS favors demonstrations whose actions are easy to explain from the robot’s own views. Keeping the top 60% by the history score raised mean π₀.₅ success by 23.8 percentage points across six tasks, with no earlier frame fed to the deployed policy."
summary_ko: "FOCUS는 로봇이 현재 보는 장면만으로 시연자의 행동을 설명하기 쉬운 시연을 우선한다. 과거 영상으로 순위를 매겨 상위 60%를 남기자 실행 중에는 현재 영상만 써도 여섯 task에서 π₀.₅의 평균 success rate가 전체 데이터 학습보다 23.8%p 높았다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.training-recipe, learning.imitation-learning, object.partial-observability, object.occlusion, dataquality.downstream-utility, goal.success-improvement, repro.hyperparameters, release.demo-video]
featured_tags: [object.partial-observability, learning.imitation-learning, dataquality.downstream-utility, modelname.pi0-5, armmodel.franka-panda]
conditions:
  - label: "FOCUS-extra · real demonstrations · synchronized third camera for offline scoring"
    source: "Fig. 6, §§4.2–4.4, Appendix A.1"
    tags: [methodrole.proposed-method, datasource.real-world-data, datasource.human-demonstrations, dataunit.trajectory, alignment.time-synchronized, protocol.offline-evaluation, backbone.cnn, backbone.mlp, learning.supervised-learning, annotation.action-label]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.offline-assessment]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.offline-assessment]
      - [modality.proprioception, origin.measured, stage.offline-assessment]
  - label: "FOCUS-extra · simulated demonstrations · synchronized third camera for offline scoring"
    source: "Fig. 6, §§4.2–4.4, Appendix A.1"
    tags: [methodrole.proposed-method, datasource.simulation-data, envframework.robosuite, dataunit.trajectory, alignment.time-synchronized, protocol.offline-evaluation, backbone.cnn, backbone.mlp, learning.supervised-learning, annotation.action-label]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.offline-assessment]
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.offline-assessment]
      - [modality.proprioception, origin.simulated, stage.offline-assessment]
  - label: "FOCUS-history · real demonstrations · one earlier policy camera frame for offline scoring"
    source: "Algorithm 1, §4.4, Appendix A.1"
    tags: [methodrole.proposed-method, datasource.real-world-data, datasource.human-demonstrations, dataunit.trajectory, protocol.offline-evaluation, backbone.cnn, backbone.mlp, learning.supervised-learning, annotation.action-label]
    sensors:
      - [modality.rgb, origin.measured, stage.offline-assessment]
  - label: "FOCUS-history · simulated demonstrations · one earlier policy camera frame for offline scoring"
    source: "Algorithm 1, §4.4, Appendix A.1"
    tags: [methodrole.proposed-method, datasource.simulation-data, envframework.robosuite, dataunit.trajectory, protocol.offline-evaluation, backbone.cnn, backbone.mlp, learning.supervised-learning, annotation.action-label]
    sensors:
      - [modality.rgb, origin.simulated, stage.offline-assessment]
  - label: "Offline ranking · mean retained human label over three density model seeds"
    source: "Fig. 4a, §§5.1–5.2, Appendix A.1"
    tags: [protocol.offline-evaluation, protocol.manual-rating, collectionmethod.human-annotation, statistics.multiple-seeds, statistics.standard-error, dataunit.trajectory, evalcoverage.multi-task-evaluation]
  - label: "FOCUS selections · Thread Needle and Insert Fork · 100 rollouts per policy"
    source: "Fig. 4b, §§5.1–5.3, Appendix A.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, modelname.paligemma, mechanism.flow-matching, trainstage.fine-tuning, adapt.lora, learning.behavior-cloning, traincoverage.single-task-training, evalenv.simulation, envframework.robosuite, datasource.simulation-data, task.insertion, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "FOCUS selections · Hang Cup, Insert Tool into Holder and Plug in Ethernet Cable · 20 rollouts per policy"
    source: "Fig. 4b, §§5.1–5.3, Appendix A.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, modelname.paligemma, mechanism.flow-matching, trainstage.fine-tuning, adapt.lora, learning.behavior-cloning, traincoverage.single-task-training, evalenv.real-robot, datasource.real-world-data, armmodel.franka-panda, armcount.single-arm, task.insertion, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "FOCUS selections · Place Pen in Cup · π₀.₅-DROID velocity policy · 20 rollouts per policy"
    source: "Fig. 4b, §§5.1–5.3, Appendix A.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, modelname.paligemma, mechanism.flow-matching, trainstage.fine-tuning, adapt.lora, learning.behavior-cloning, traincoverage.single-task-training, evalenv.real-robot, datasource.real-world-data, armmodel.franka-panda, armcount.single-arm, modality.language, cameraview.multi-view, action.joint-velocity, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Simulation controls · full data, random, human, DemInf and QoQ"
    source: "Fig. 4b, Appendix A.1–A.3"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, adapt.lora, evalenv.simulation, envframework.robosuite, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot controls · full data, random, human and DemInf"
    source: "Fig. 4b, Appendix A.1–A.3"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, adapt.lora, evalenv.real-robot, armmodel.franka-panda, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.29411/images/figure-1.webp
    alt:
      en: "Two tools need opposite corrections beside a yellow holder, followed by wrist views and a demonstration ranking."
      ko: "노란 홀더 앞에서 공구를 반대 방향으로 보정하는 장면과 wrist view 두 개, 시연 순위."
    caption:
      en: "Follow the arrows under the two close-ups in (a). In (b) a different pair shows how losing the rim of the hole makes the direction hard to infer."
      ko: "(a)의 확대 사진에서 보정 화살표가 향하는 방향을 비교한다. (b)는 구멍 가장자리가 안 보이면 보정 방향을 판단하기 어려워지는 별도의 시연 쌍이다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.29411v1#page=2
  - image: /paper/p/2612.29411/images/figure-2.webp
    alt:
      en: "Action distributions for placing a pen in a cup with the two policy views and with an additional camera."
      ko: "컵에 펜을 넣을 때 policy의 두 영상으로 추정한 action distribution과 카메라 한 대를 추가한 추정 결과."
    caption:
      en: "The dashed curve adds a third view. It overlaps the solid curve on the left. On the right the extra view singles out one of two plausible moves, lowering the score."
      ko: "점선은 세 번째 카메라 영상까지 봤을 때의 분포다. 왼쪽은 실선과 거의 겹친다. 오른쪽은 가능한 두 움직임 중 하나로 예측이 쏠리면서 점수가 낮아진다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.29411v1#page=4
  - image: /paper/p/2612.29411/images/figure-5.webp
    alt:
      en: "Grasp and alignment images above and below two score traces during tool insertion."
      ko: "공구를 집고 정렬할 때의 영상과 두 시연의 시간별 observability score."
    caption:
      en: "Both curves dip at grasp. At alignment only the dashed orange curve falls again. The authors rescale the scores to 0–1 for display."
      ko: "공구를 집을 때는 두 곡선이 함께 내려간다. 정렬할 때 다시 내려가는 쪽은 주황색 점선뿐이다. 저자는 그림에서만 점수 범위를 0–1로 맞췄다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.29411v1#page=8
  - image: /paper/p/2612.29411/images/figure-4.webp
    alt:
      en: "Six task plots for human observability ratings and six for closed-loop success against the proportion of demonstrations removed."
      ko: "제거한 시연 비율에 따라 여섯 task의 사람 평가와 closed-loop success rate를 표시한 그래프."
    caption:
      en: "Read 0.4 on the horizontal axis for 60% retained. Compare the orange and red lines in the Ethernet panels. Shading in (a) belongs to the ranking experiment."
      ko: "가로축 0.4가 60%를 남긴 조건이다. Ethernet 패널에서 주황색과 빨간색을 비교한다. (a)의 음영은 시연 순위 실험의 표준오차다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.29411v1#page=7
---

## At a Glance

- **Problem.** Two successful tool insertions can teach opposite corrections from nearly identical camera views.
- **Contribution.** FOCUS ranks successful demonstrations by how well the policy’s own observations explain the recorded actions.
- **Novelty.** A third camera or an earlier frame tests what the current views miss. The more it changes the predicted action distribution, the lower the score.
- **Evidence.** With 60% of demonstrations retained, mean success across six tasks rose by 17.2 percentage points with FOCUS-extra and 23.8 with FOCUS-history over full-data training.
- **Limitation.** When every view misses the same cue, agreement between predictors can give an ambiguous demonstration a high score.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The hole disappears just when the tool needs to move sideways

In Insert Tool into Holder, the demonstrator moves a tool toward a hole in a yellow holder. Freeze the two demonstrations in Figure 1(a) at the point where the tip approaches the opening. From a distance the arm is in almost the same pose. The close-ups explain why the tool moves right in one demonstration and left in the other. The tip is on a different side of the hole in each case. In the separate pair in panel (b), try covering the small yellow patch at the top of the wrist image. How much evidence is left for choosing a direction? [Figure 1, p. 2](https://arxiv.org/pdf/2612.29411v1#page=2)

The relevant question for imitation learning is whether the recorded observations explain the action at the instant a correction matters. The authors call this **observability**. Simply measuring how many different actions people take in a given image can conflate a missing visual cue with two equally serviceable approaches or a noisy command. FOCUS tests a specific alternative explanation. If a second predictor gets a better look at the hole, does that change which actions it considers likely? [Section 4.1](https://arxiv.org/pdf/2612.29411v1#page=4)

### Two predictors learn from the same commands

For each variant, the authors fit two separate probability models to individual steps in the recorded demonstrations. The base model sees two current RGB images, one from the wrist and one from an exterior camera, plus joint positions, measured joint velocities and gripper position. The augmented model gets all of those inputs and **one more RGB image**. The choice of that image determines which missing information the experiment can detect.

| Variant | Additional image used for scoring | Valid pairs in a demonstration of length T |
| --- | --- | --- |
| FOCUS-extra | A second exterior view synchronized with the current images | All T steps |
| FOCUS-history | A frame from one of the two policy cameras 40 steps earlier in the same demonstration | Steps 41 through T, for T − 40 pairs |

For history, both predictors skip the first 40 steps during fitting and scoring. This keeps them on the same set of examples. The paper gives the lag in recorded steps and leaves the camera choice within the pair unspecified. A past image could show the opening just before the gripper covers it. A simultaneous side view could reveal how far the tip is from the opening right now. [Algorithm 1 and §4.2](https://arxiv.org/pdf/2612.29411v1#page=5) · [Implementation](https://arxiv.org/pdf/2612.29411v1#page=6)

Each predictor uses ResNet-18 image encoders and a two-layer MLP to output the parameters of a five-component Gaussian mixture over actions. Multiple peaks let the model assign probability to several plausible corrections. Both models minimize the negative log likelihood of the actual single-step command independently, with Adam, a fixed learning rate of 0.0001 and batches of 128. The recorded command supplies the supervision. The human visibility labels enter only the ranking evaluation and a separate human-selected baseline. [Appendix A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

{% assign distribution = page.figures[1] %}
{% include paper-figure.html figure=distribution lang="en" %}

### Why a more informative image lowers the score

The cup in Figure 2 makes the direction of the test easier to see. If the pen tip and cup opening are already visible, the extra view scarcely changes the predicted move. If the opening disappears, the base model can put probability on both lowering the pen and shifting it sideways. A view that resolves the ambiguity concentrates probability on one move. FOCUS penalizes that second case because the eventual policy must decide using its original views. [Figure 2](https://arxiv.org/pdf/2612.29411v1#page=4) · [Section 5.5](https://arxiv.org/pdf/2612.29411v1#page=9)

At a valid step, call the distributions with and without the extra image $$q_{\rm aug}$$ and $$q_{\rm base}$$. FOCUS draws 1,024 candidate actions from the augmented distribution. For each draw it evaluates the log probability density under both models and subtracts the augmented value from the base value. Averaging those differences estimates the negative KL divergence in this direction.

$$
s_t = -D_{\rm KL}(q_{\rm aug}\,\Vert\,q_{\rm base})
$$

Suppose a rightward move is very likely under the augmented model and unlikely under the base model. That move will be sampled often and its contribution will be negative. If both models assign it similar density, its contribution will be near zero. For the true distributions, the expected divergence measures **conditional mutual information**, the average reduction in action uncertainty from seeing the additional image given the original inputs. The learned models approximate this quantity. Agreement can also arise when neither model can see the hole. [Equations 4–6 and Algorithm 1](https://arxiv.org/pdf/2612.29411v1#page=5)

### From a score dip to a policy rollout

{% assign tool = page.figures[2] %}
{% include paper-figure.html figure=tool lang="en" %}

In both tool demonstrations the score falls as the gripper hides the tool during grasping. The scores diverge during alignment. Only the demonstration where the holder opening slips out of the wrist view shows a second drop. A rule that rejects a demonstration at the first dip would miss this distinction. The authors average scores over all valid steps in each trajectory. This reduces sensitivity to a noisy frame and lets the filter remove the approach that led to an occlusion along with the difficult correction. Figure 5 shows the two traces on a display scale of zero to one. It does not report their final ranks. [Section 5.4](https://arxiv.org/pdf/2612.29411v1#page=8) · [Section 4.3](https://arxiv.org/pdf/2612.29411v1#page=5)

The filter sorts those averages from highest to lowest and keeps the requested fraction of whole demonstrations, rounding the count to the nearest integer. For example, applying the 60% rule to the 119 tool demonstrations in the ranking set gives 71 trajectories. The history variant’s 40-step exclusion applies to density estimation and scoring. The output of selection is a set of demonstrations for behavioral cloning. The score itself never becomes a command or a weight on a particular correction. [Equation 2](https://arxiv.org/pdf/2612.29411v1#page=4) · [Appendix A.3](https://arxiv.org/pdf/2612.29411v1#page=13)

For each task and subset the authors fine-tune a separate OpenPI π₀.₅ policy. LoRA adapters of rank 16 in PaliGemma and rank 32 in the action expert learn from the recorded action chunks with a flow-matching objective. The standard schedule uses AdamW for 20,000 updates at batch size 32. All tasks start from π₀.₅-base except Place Pen in Cup, which uses π₀.₅-DROID and arm velocity commands. [Appendix A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

On the real Franka Panda, the tool policy receives current exterior and wrist images at 224 × 224 pixels, the robot state and a language instruction. Each prediction spans 16 steps. Each step specifies seven arm joint positions relative to the current configuration and one absolute gripper position. Neither the extra camera nor the earlier frame goes into this policy. The paper specifies closed-loop evaluation but leaves open how many commands execute before the next observation. To count as a success the tool must stay in the holder. A tip that enters and then falls out fails. [Section 5.1](https://arxiv.org/pdf/2612.29411v1#page=7) · [Success criteria](https://arxiv.org/pdf/2612.29411v1#page=12)

## Evidence

### Seeing the opening and finishing the task are separate tests

The authors first evaluate rankings on 1,060 successful demonstrations. In robosuite they use 400 for Thread Needle, adapted from MimicGen Threading, and 300 for Insert Fork, based on Play2Perfect. The DROID setup with a Franka Panda contributes 60 for Place Pen in Cup, 96 for Hang Cup, 119 for Insert Tool into Holder and 85 for Plug in Ethernet Cable. Human annotators judge whether the two policy views together reveal the needed cue during the critical phase. They assign 1 for partial and 2 for full observability. A retained set with mean label 1.8 therefore contains 80% fully observable examples. [Figure 3](https://arxiv.org/pdf/2612.29411v1#page=6) · [Appendix A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

At 60% retention both variants keep a larger share of fully observable demonstrations than random selection or DemInf on all six tasks. DemInf rewards mutual information between state and action chunks. On Insert Fork, the approach can be predictable even when the final slot is hidden. The authors find that DemInf tends to discard examples with a visible slot. The ranking evaluation includes trajectories used to fit the predictors. The shading shows standard error across three density model seeds. A single density model seed determines which demonstrations feed into policy training. [Figure 4a](https://arxiv.org/pdf/2612.29411v1#page=7) · [Section 5.2](https://arxiv.org/pdf/2612.29411v1#page=8)

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="en" %}

### What changes when the training set shrinks

On these six tasks the authors hold policy initialization and update count fixed within each task. All selection methods retain the same number of trajectories at a given fraction. Random draws demonstrations without a ranking, Human puts fully observable examples first, and QoQ estimates the influence of each example on validation loss in simulation. The full-data policy uses every demonstration. The table reports **closed-loop success in percent** at 60% retention for all subset columns. Each reported rate comes from one trained policy evaluated over the indicated number of rollouts. The experiment leaves variation across policy training runs unmeasured. [Figure 4b](https://arxiv.org/pdf/2612.29411v1#page=7) · [Authors’ numerical results](https://focus-observability.github.io/#results) · [Matched subsets](https://arxiv.org/pdf/2612.29411v1#page=13)

| Environment and task | Trials | Full | Random | DemInf | Human | QoQ | Extra | History |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| robosuite · Thread Needle | 100 | 50 | 26 | 30 | 53 | 34 | 35 | 54 |
| robosuite · Insert Fork | 100 | 49 | 62 | 60 | 75 | 40 | 82 | 78 |
| Panda · Place Pen in Cup | 20 | 35 | 20 | 35 | 70 | — | 85 | 80 |
| Panda · Hang Cup | 20 | 60 | 55 | 60 | 75 | — | 65 | 65 |
| Panda · Insert Tool into Holder | 20 | 60 | 50 | 65 | 85 | — | 90 | 80 |
| Panda · Plug in Ethernet Cable | 20 | 15 | 5 | 10 | 40 | — | 15 | 55 |

For the tool, training on all demonstrations yields 12 successes in 20 trials. At matched subset size, random selection yields 10, DemInf 13, FOCUS-extra 18 and FOCUS-history 16. That puts extra 30 percentage points above full data and 40 above random. On Thread Needle the ordering changes. Extra trails full data by 15 points even though it beats DemInf by five. The authors suggest that a small orientation error can still prevent passage through a clearly visible opening. [Section 5.3](https://arxiv.org/pdf/2612.29411v1#page=8)

The paper gives each task equal weight, so a hardware task with 20 trials counts as much as a simulated task with 100. From the table, the means are 44.8% for full data, 36.3% for random, 62.0% for extra and 68.7% for history. With rounding after subtraction, the two gains over full data are 17.2 and 23.8 points. Averaging the gains gives the headline 20.5 points. The authors tested 40%, 60% and 80% retention. Their largest combined gain occurs at 60%, though Insert Fork reaches 98% with extra at 40% retention. [Reported gains](https://arxiv.org/pdf/2612.29411v1#page=2) · [All retention rates](https://focus-observability.github.io/#results)

### Why the averages hinge on the Ethernet task

On the Ethernet task, the policy trained on the history selection succeeds in eleven of twenty trials, compared with three for the extra camera selection. Excluding that task leaves both variants at exactly 71.4% mean success across the remaining five tasks. This calculation from the authors’ table explains why the overall advantage of history can coexist with a better tool policy from extra. The initial approach and a correction can place the connector near the port in similar poses. The authors suggest that an earlier frame helps distinguish the motions when a second camera still cannot resolve the small port. The earlier frame changes which demonstrations survive selection. Both deployed policies see the same kinds of inputs. [Section 5.5](https://arxiv.org/pdf/2612.29411v1#page=9) · [Results by task](https://focus-observability.github.io/#results)

For another way to handle ambiguous supervision, [Agentic Data Curation traces a failed grasp back to a demonstration choice](/paper/p/2612.06252/). That approach can generate revised demonstrations after a student fails. FOCUS works with a fixed recording collection before the student has attempted a rollout.

Figures are cropped from [Gao et al., v1](https://arxiv.org/abs/2612.29411v1) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Further Analysis

I would inspect the score at alignment before discarding a trajectory, because Figure 5 shows how a routine grasp can hide the tool even in a useful demonstration.

**Limitation (authors).** When the handle and cup share a color, every camera may miss the handle’s position relative to the peg, leaving the two predictors in agreement. [Section 5.2](https://arxiv.org/pdf/2612.29411v1#page=8)

**Proposed check.** To test whether the Ethernet gain depends on motion cues, compare the true earlier frame with a frame from a different demonstration at a similar connector pose, using identical scoring windows, retained counts and multiple policy seeds.

### Related Papers

- [Why SCORE keeps missed grasps in its demonstrations](/paper/p/2606.27475/)
- [How SAVER learns recovery from successful demonstrations](/paper/p/2612.16278/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 공구를 꽂는 데 두 번 다 성공해도 로봇의 카메라에는 거의 같은 장면에서 정반대 방향으로 움직인 기록이 남을 수 있다.
- **기여.** FOCUS는 실행할 policy의 관측으로 시연자의 행동을 얼마나 잘 설명할 수 있는지에 따라 성공한 시연에 순위를 매긴다.
- **핵심 설계.** 세 번째 카메라나 과거 영상 한 장을 더 줬을 때 예측한 action distribution이 크게 바뀔수록 낮은 점수를 준다.
- **검증.** 상위 60%로 학습한 π₀.₅의 여섯 task 평균 success rate는 전체 데이터로 학습했을 때보다 FOCUS-extra가 17.2%p, FOCUS-history가 23.8%p 높았다.
- **한계.** 모든 영상에 같은 단서가 빠져 있으면 두 모델의 예측이 일치해 모호한 시연도 높은 점수를 받을 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 공구를 옆으로 옮겨야 할 때 구멍이 사라진다면

Insert Tool into Holder에서는 공구 끝을 노란 홀더의 구멍에 맞춰야 한다. Figure 1(a)의 두 시연에서 공구 끝이 구멍에 가까워지는 순간을 보자. 멀리서 보면 로봇 팔의 자세가 거의 같은데 한 시연에서는 공구를 오른쪽으로, 다른 시연에서는 왼쪽으로 움직인다. 확대 사진을 보면 공구 끝이 구멍을 기준으로 서로 반대편에 있다. 이제 (b)의 또 다른 시연 쌍에서 손목 카메라 영상 위쪽의 노란 부분을 가려 보자. 어느 방향으로 보정해야 하는지 짐작할 단서가 얼마나 남을까? [원문 p. 2, Fig. 1](https://arxiv.org/pdf/2612.29411v1#page=2)

Imitation learning에서 중요한 질문은 보정이 필요한 바로 그 순간에 기록한 관측으로 그 행동을 설명할 수 있느냐다. 저자는 이를 **observability**라고 부른다. 비슷한 장면에서 시연자들이 얼마나 제각각 움직였는지만 보면 여러 가능성이 섞인다. 구멍이 안 보였을 수도 있고, 어느 쪽으로 접근해도 되는 상황이거나 조작에 잡음이 섞였을 수도 있다. FOCUS는 구멍을 더 잘 볼 수 있는 영상을 하나 더 주면 모델이 가능성 높게 보는 행동이 달라지는지 확인한다. [§4.1](https://arxiv.org/pdf/2612.29411v1#page=4)

### 같은 행동 기록으로 두 모델을 따로 학습한다

FOCUS의 두 변형은 각각 시연의 한 스텝에서 어떤 명령이 나올지 확률분포로 추정하는 모델 두 개를 학습한다. 기본 모델은 손목과 외부 카메라에서 얻은 현재 RGB 영상 두 장에 관절 위치, 측정한 관절 속도, gripper 위치를 더해 입력으로 받는다. 다른 모델은 여기에 **RGB 영상 한 장**을 추가로 받는다. 어떤 영상을 고르느냐에 따라 확인할 수 있는 정보가 달라진다.

| 방법 | 점수를 매길 때 추가하는 영상 | 길이 T인 시연에서 비교 가능한 구간 |
| --- | --- | --- |
| FOCUS-extra | 현재 영상과 시각을 맞춘 두 번째 외부 카메라의 영상 | 전체 T 스텝 |
| FOCUS-history | 같은 시연에서 policy 카메라 두 대 중 하나가 40스텝 전에 찍은 영상 | 41번째부터 T번째까지 T − 40쌍 |

History에서는 두 모델 모두 학습할 때와 점수를 매길 때 처음 40스텝을 건너뛴다. 그래야 과거 영상을 짝지을 수 있는 동일한 표본에서 두 모델을 비교할 수 있다. 논문은 시차를 기록한 스텝 수로 제시하고 두 카메라 중 어느 쪽을 선택했는지는 명시하지 않는다. 이전 영상에는 gripper가 가리기 직전의 구멍이 보일 수 있다. 지금 옆에서 찍은 영상은 공구 끝이 현재 구멍에서 얼마나 어긋나 있는지 알려줄 수 있다. [Algorithm 1, §4.2](https://arxiv.org/pdf/2612.29411v1#page=5) · [구현 세부 사항](https://arxiv.org/pdf/2612.29411v1#page=6)

각 모델은 ResNet-18 image encoder와 2층 MLP를 사용해 행동에 대한 다섯 성분의 Gaussian mixture 파라미터를 예측한다. 여러 봉우리가 있는 분포라서 그럴듯한 보정 방향이 여럿일 때 각 방향에 확률을 줄 수 있다. 두 모델은 실제로 기록한 한 스텝 명령의 negative log-likelihood를 각자 최소화한다. Adam의 learning rate는 0.0001로 고정하고 batch size는 128이다. 시연에 기록된 행동이 supervision을 제공한다. 사람이 매긴 관측 가능 여부 점수는 순위 평가와 사람이 시연을 고르는 별도 baseline에만 쓴다. [부록 A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

{% assign distribution = page.figures[1] %}
{% include paper-figure.html figure=distribution lang="ko" %}

### 영상 한 장이 더 유용할수록 점수가 낮아지는 이유

Figure 2에서 컵에 펜을 넣는 상황을 보면 점수의 방향을 이해하기 쉽다. 펜 끝과 컵 입구가 이미 보이면 다른 각도의 영상을 줘도 다음 행동 예측은 거의 달라지지 않는다. 입구가 화면에서 사라지면 기본 모델은 펜을 바로 내리는 행동과 옆으로 옮기는 행동 모두에 확률을 줄 수 있다. 추가 영상 덕분에 어느 쪽이 맞는지 분명해지면 예측이 한쪽으로 쏠린다. 나중에 policy는 원래 두 영상만 보고 결정해야 하므로 FOCUS는 두 번째 상황에 낮은 점수를 준다. [Fig. 2](https://arxiv.org/pdf/2612.29411v1#page=4) · [§5.5](https://arxiv.org/pdf/2612.29411v1#page=9)

한 시점에서 추가 영상을 본 모델의 분포를 $$q_{\rm aug}$$, 기본 모델의 분포를 $$q_{\rm base}$$라고 하자. FOCUS는 추가 영상을 본 모델의 분포에서 행동 후보 1,024개를 뽑는다. 각 후보에 두 모델이 부여한 log probability density를 각각 구한 다음 기본 모델의 값에서 추가 영상을 본 모델의 값을 뺀다. 그 차이를 평균하면 아래와 같은 방향의 KL divergence에 음수를 붙인 값을 추정할 수 있다.

$$
s_t = -D_{\rm KL}(q_{\rm aug}\,\Vert\,q_{\rm base})
$$

이를테면 추가 영상을 본 모델은 오른쪽 보정에 높은 확률밀도를 주고 기본 모델은 낮은 값을 준다고 하자. 오른쪽 보정은 자주 뽑히고 뽑힐 때마다 점수를 낮춘다. 두 모델이 비슷한 값을 주면 그 차이는 0에 가까워진다. 실제 조건부 분포에서 부호를 바꾸기 전 KL divergence의 기댓값은 **conditional mutual information**이다. 원래 관측을 알고 있을 때 추가 영상으로 행동의 불확실성이 평균적으로 얼마나 줄어드는지를 뜻한다. 학습한 두 모델은 이 값을 근사한다. 구멍이 두 모델 모두에게 보이지 않을 때도 예측은 일치할 수 있다. [식 4–6, Algorithm 1](https://arxiv.org/pdf/2612.29411v1#page=5)

### 시연 하나의 점수에서 공구 삽입의 성공 판정까지

{% assign tool = page.figures[2] %}
{% include paper-figure.html figure=tool lang="ko" %}

공구를 집을 때는 두 시연 모두 gripper가 공구를 가리면서 점수가 떨어진다. 두 시연이 갈리는 순간은 정렬할 때다. 한쪽 손목 카메라에서만 홀더의 구멍이 화면 밖으로 사라지고 그 시연의 점수만 한 번 더 내려간다. 처음 점수가 떨어지는 순간에 시연을 탈락시키면 이 차이를 놓친다. 저자는 각 trajectory에서 비교 가능한 모든 스텝의 점수를 평균한다. 한 프레임의 잡음에 덜 민감해지고 시야를 가리게 된 접근 동작까지 어려운 보정 동작과 함께 걸러낼 수 있다. Figure 5는 두 시연의 곡선을 0부터 1까지로 바꿔 보여준다. 두 시연이 실제로 몇 위였는지는 공개하지 않았다. [§5.4](https://arxiv.org/pdf/2612.29411v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.29411v1#page=5)

평균 점수가 높은 순서대로 정렬한 뒤 전체 시연 수에 남길 비율을 곱하고 반올림해 그 수만큼 시연을 통째로 남긴다. 예를 들어 순위 평가에 쓴 공구 시연 119개에 60% 규칙을 적용하면 71개다. History에서 앞의 40스텝을 제외하는 단계는 행동 분포를 학습하고 점수를 매길 때다. 선별이 끝나면 behavioral cloning에 사용할 시연 목록이 정해진다. 특정 순간의 보정 명령에 별도 가중치를 주거나 로봇에 이 점수를 명령으로 보내는 단계는 없다. [식 2](https://arxiv.org/pdf/2612.29411v1#page=4) · [부록 A.3](https://arxiv.org/pdf/2612.29411v1#page=13)

이제 task와 선별한 데이터 조합마다 OpenPI π₀.₅를 따로 fine-tuning한다. PaliGemma에는 rank 16, action expert에는 rank 32의 LoRA adapter를 두고 시연에 기록된 action chunk를 대상으로 flow matching을 학습한다. 표준 설정은 AdamW, batch size 32, 20,000회 업데이트다. 대부분 π₀.₅-base에서 시작하고 Place Pen in Cup만 π₀.₅-DROID로 초기화해 팔의 속도 명령을 예측한다. [부록 A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

실물 Franka Panda에서 공구를 꽂는 policy의 입력은 현재 외부 영상과 손목 영상 각 224 × 224픽셀, 로봇 상태, 언어 지시다. 한 번에 16스텝을 예측한다. 각 스텝에는 현재 관절 배치를 기준으로 표현한 팔 관절 목표 7개와 절대값으로 표현한 gripper 위치 1개가 들어간다. 세 번째 카메라나 과거 영상은 이 policy에 들어가지 않는다. 논문은 closed-loop로 평가했다고 밝히지만 몇 개의 명령을 실행한 뒤 새 관측을 읽는지는 명시하지 않는다. 성공하려면 공구가 홀더 안에 남아 있어야 한다. 끝이 들어갔다가 빠져 떨어지면 실패다. [§5.1](https://arxiv.org/pdf/2612.29411v1#page=7) · [성공 판정 기준](https://arxiv.org/pdf/2612.29411v1#page=12)

## 검증 결과

### 구멍이 보였는지와 로봇이 끝까지 해냈는지를 따로 평가한다

먼저 저자는 성공한 시연 1,060개의 순위를 평가했다. robosuite에서 MimicGen Threading을 변형한 Thread Needle 시연 400개와 Play2Perfect를 바탕으로 만든 Insert Fork 시연 300개를 사용했다. Franka Panda를 쓰는 DROID 실물 환경에서는 Place Pen in Cup 60개, Hang Cup 96개, Insert Tool into Holder 119개, Plug in Ethernet Cable 85개를 모았다. 사람은 과제의 결정적 순간에 policy의 두 영상을 함께 봤을 때 필요한 단서를 알 수 있는지 평가했다. 부분적으로만 보이면 1점, 충분히 보이면 2점이다. 남긴 시연의 평균이 1.8점이면 충분히 보이는 시연이 80%라는 뜻이다. [Fig. 3](https://arxiv.org/pdf/2612.29411v1#page=6) · [부록 A.1](https://arxiv.org/pdf/2612.29411v1#page=12)

60%를 남길 때 두 방법 모두 여섯 task에서 임의 추출이나 DemInf보다 사람이 2점을 준 시연의 비율이 높았다. DemInf는 상태와 행동 chunk의 상호정보량이 높은 시연을 선호한다. Insert Fork에서는 마지막에 포크가 들어갈 틈이 보이지 않아도 그 직전까지의 접근 동작은 예측하기 쉬울 수 있다. 저자는 DemInf가 오히려 틈이 잘 보이는 시연을 먼저 버리는 경향을 관찰했다. 이 순위 평가에는 행동 분포 모델을 맞추는 데 쓴 시연도 들어 있다. 그래프의 음영은 분포 모델 3개 seed에 대한 표준오차다. 실제 policy를 학습할 시연을 고를 때는 seed 하나를 썼다. [Fig. 4a](https://arxiv.org/pdf/2612.29411v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.29411v1#page=8)

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="ko" %}

### 시연 수를 똑같이 줄이고 어떤 시연을 남길지 바꿨다

저자는 같은 task 안에서 policy의 초기값과 업데이트 횟수를 고정했다. 같은 비율에서는 각 선별법이 남기는 trajectory 수도 같다. Random은 순위를 쓰지 않고 임의로 뽑으며 Human은 사람이 2점을 준 시연을 먼저 남긴다. QoQ는 각 표본이 validation loss를 줄이는 데 얼마나 기여할지 추정하며 시뮬레이션에서만 비교했다. 아래 표의 Full은 전체 시연을 쓴 조건이고 나머지 열은 60%를 남긴 조건이다. 단위는 **closed-loop success rate(%)**다. 각 수치는 policy 하나를 학습한 뒤 해당 행에 표시한 횟수만큼 실행한 결과다. policy 학습을 반복했을 때의 편차는 측정하지 않았다. [Fig. 4b](https://arxiv.org/pdf/2612.29411v1#page=7) · [저자 공개 수치](https://focus-observability.github.io/#results) · [표본 수 통제](https://arxiv.org/pdf/2612.29411v1#page=13)

| 환경과 task | 실행 횟수 | Full | Random | DemInf | Human | QoQ | Extra | History |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| robosuite · Thread Needle | 100 | 50 | 26 | 30 | 53 | 34 | 35 | 54 |
| robosuite · Insert Fork | 100 | 49 | 62 | 60 | 75 | 40 | 82 | 78 |
| Panda · Place Pen in Cup | 20 | 35 | 20 | 35 | 70 | — | 85 | 80 |
| Panda · Hang Cup | 20 | 60 | 55 | 60 | 75 | — | 65 | 65 |
| Panda · Insert Tool into Holder | 20 | 60 | 50 | 65 | 85 | — | 90 | 80 |
| Panda · Plug in Ethernet Cable | 20 | 15 | 5 | 10 | 40 | — | 15 | 55 |

공구를 꽂는 과제에서 전체 시연으로 학습하면 20회 중 12회 성공한다. 시연 수를 똑같이 줄이면 Random은 10회, DemInf는 13회, FOCUS-extra는 18회, FOCUS-history는 16회다. Extra는 전체 학습보다 30%p, 임의 추출보다 40%p 높다. Thread Needle에서는 순서가 달라진다. Extra가 DemInf보다 5%p 높아도 전체 학습보다 15%p 낮다. 저자는 구멍이 분명히 보여도 바늘의 방향이 조금만 틀어지면 통과하지 못할 수 있다고 해석한다. [§5.3](https://arxiv.org/pdf/2612.29411v1#page=8)

논문은 task마다 같은 가중치를 준다. 실물 20회로 구한 성공률 한 개와 시뮬레이션 100회로 구한 성공률 한 개의 비중이 같다. 표를 계산하면 평균은 전체 학습 44.8%, 임의 추출 36.3%, extra 62.0%, history 68.7%다. 반올림 전에 전체 학습과의 차이를 먼저 구하면 각각 17.2%p와 23.8%p다. 논문 초록의 20.5%p는 두 개선 폭의 평균이다. 저자가 비교한 40%, 60%, 80% 중 두 방법을 합친 평균 개선 폭은 60%를 남길 때 가장 컸다. 개별 task를 보면 Insert Fork에서 extra는 40%만 남겼을 때 98%까지 올랐다. [논문의 평균 개선 폭](https://arxiv.org/pdf/2612.29411v1#page=2) · [비율별 전체 결과](https://focus-observability.github.io/#results)

### 두 방법의 평균 차이를 만든 Ethernet 케이블 삽입 과제

Ethernet 케이블을 꽂을 때 과거 영상으로 시연을 고른 policy는 20회 중 11회, 추가 카메라로 고른 policy는 3회 성공했다. 이 과제를 제외하면 나머지 다섯 과제에서 두 방법의 평균 성공률은 정확히 71.4%로 같다. 저자 표로 필자가 계산한 이 값은 공구 과제에서 extra가 더 잘했는데도 전체 평균에서 history가 앞선 이유를 보여준다. 케이블을 처음 가져갈 때도, 위치를 다시 맞추려 할 때도 커넥터는 포트 근처에서 비슷한 자세로 보일 수 있다. 저자는 추가 카메라로도 작은 포트를 분간하기 어려울 때 과거 영상이 두 움직임을 구별하는 데 도움이 됐을 수 있다고 설명한다. 과거 영상이 바꾼 것은 어떤 시연을 학습에 남겼느냐다. 두 policy가 실행 중 받는 입력의 종류는 같다. [§5.5](https://arxiv.org/pdf/2612.29411v1#page=9) · [과제별 결과](https://focus-observability.github.io/#results)

비슷한 문제를 다룬 [Agentic Data Curation의 파지 실패 분석](/paper/p/2612.06252/)에서는 학생 policy가 실패한 지점을 교사 코드까지 추적해 시연을 다시 만들 수 있다. FOCUS는 학생이 첫 rollout을 하기 전부터 이미 녹화해 둔 시연만으로 학습할 데이터를 고른다.

그림은 [Gao 등, v1](https://arxiv.org/abs/2612.29411v1)의 원문에서 해당 영역을 발췌했다. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)이 적용된다.

## 추가 분석

필자라면 Figure 5처럼 유용한 시연도 공구를 집을 때 잠시 시야가 가릴 수 있다는 점을 고려해, 시연을 버리기 전에 정렬 구간의 점수를 먼저 살펴보겠다.

**한계(저자).** 컵과 손잡이가 같은 색이면 어느 카메라에서도 손잡이와 걸이의 상대 위치를 구분하기 어려워 두 모델의 예측이 일치할 수 있다. [§5.2](https://arxiv.org/pdf/2612.29411v1#page=8)

**확인 제안.** Ethernet에서 움직임 단서가 중요했는지 알아보려면 실제 과거 영상과 커넥터 자세가 비슷한 다른 시연의 영상을 비교하되, 점수를 매기는 구간과 남기는 시연 수를 맞추고 여러 policy seed로 반복해 볼 수 있다.

### 관련 논문

- [SCORE가 파지에 실패한 시연을 남겨 두는 이유](/paper/p/2606.27475/)
- [SAVER가 성공한 시연으로 오류 복구를 학습하는 방법](/paper/p/2612.16278/)
