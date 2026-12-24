---
layout: paper-brief
nav_exclude: true
section: paper
title: "MV-JEPA: A World Model for Planning across Observation Conditions"
description: "On simulated Push-T with different backgrounds for the current and goal images, MV-JEPA succeeded in 177 of 300 trials at width 384. Aug saw both backgrounds and scored 0."
paper_id: "arxiv:2612.39254"
permalink: /paper/p/2612.39254/
comment_id: "paper-2612.39254"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Kaibo Xiang", "Qingfeng Liu"]
affiliations: ["Hosei University"]
venue: "arXiv preprint (cs.LG, cs.AI, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39254v1
aliases: ["MV-JEPA", "Multi-View Joint-Embedding Predictive Architecture", "LeWM", "LeWorldModel", "Cross-view prediction", "Push-T"]
resource_links:
  - label: Paper and appendices
    url: https://arxiv.org/pdf/2612.39254v1
  - label: Code, configurations and episode results
    url: https://github.com/Qingfeng-Liu/MV-JEPA
summary: "MV-JEPA trains each prediction against every synchronized view of the next state. When the current and goal images differed in background or camera pose, mean planning success across three simulations rose from 0.6% with same-view targets to 28.6%."
summary_ko: "MV-JEPA는 한 화면에서 예측한 다음 상태를 그 상태가 담긴 모든 화면과 대조해 학습한다. 현재 영상과 목표 영상의 배경이나 카메라 자세가 다를 때, 세 시뮬레이션의 평균 planning success rate는 같은 관측 조건끼리만 대조한 Aug가 0.6%, MV-JEPA가 28.6%였다."
paper_format: method
paper_tags: [domain.robotics, domain.machine-learning, topic.robot-learning, topic.representation-learning, contribution.method, contribution.model, artifact.training-recipe, family.world-model, goal.robustness, goal.success-improvement]
featured_tags: [family.world-model, topic.representation-learning, cameraview.multi-view, robust.visual-shift, control.mpc]
conditions:
  - label: "MV-JEPA · shared LeWorldModel architecture trained on synchronized views of offline trajectories"
    source: "§§2, 4–5, Fig. 2, Algorithm 1, Tables 5–6 and Appendix E, pp. 2–5, 10, 13"
    tags: [methodrole.proposed-method, adapt.architecture-reuse, family.vision-encoder, backbone.transformer, backbone.mlp, mechanism.regression, objective.forward-dynamics, learning.self-supervised-learning, datasource.simulation-data, dataunit.trajectory, dataunit.image-pair, alignment.time-synchronized, alignment.paired, annotation.action-label, traincoverage.single-task-training]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.training-target, stage.training-only]
  - label: "MV-JEPA · consensus prediction and pairwise alignment of synchronized next-state targets"
    source: "Eqs. 1–3 and Proposition 1, pp. 3–4"
    tags: [methodrole.proposed-method, protocol.theoretical-proof, objective.forward-dynamics]
  - label: "Shared planner · one current image, one goal, last two latent predictions and two executed action blocks"
    source: "§§2, 4 and Table 6, pp. 2, 4, 10"
    tags: [role.planner, agent.replanning, control.mpc, execution.closed-loop, execution.receding-horizon, mechanism.autoregression, inference.test-time-search, inference.multi-step, evalenv.simulation, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input, stage.inference-only]
  - label: "MV-JEPA · FourRoom navigation and Push-T pushing under matched and mismatched backgrounds"
    source: "Fig. 1, Tables 2, 6 and 8, pp. 2, 6, 10, 12"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, split.episode-split, robust.visual-shift, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
  - label: "MV-JEPA · OGBench Cube pick-and-place across camera poses at widths 192 and 384"
    source: "§§5–6 and Tables 2, 6 and 8, pp. 4–6, 10, 12"
    tags: [methodrole.proposed-method, topic.robot-manipulation, task.pick-and-place, object.rigid-object, evalenv.simulation, protocol.closed-loop-rollout, split.episode-split, robust.visual-shift, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
  - label: "LeWM · trained only under A, tested on both backgrounds or camera poses in all three environments"
    source: "Tables 1–3 and 8, pp. 5–6, 12"
    tags: [methodrole.baseline, objective.forward-dynamics, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.visual-shift, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
  - label: "Aug, Aug2x and Align · same paired data, same-view prediction, doubled weight or explicit alignment"
    source: "Table 1, Tables 2–3 and Appendix F, pp. 5–6, 14"
    tags: [methodrole.baseline, objective.forward-dynamics, probe.controlled-ablation, probe.matched-baseline, ablation.data-matched, evalenv.simulation, protocol.closed-loop-rollout, robust.visual-shift, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.training-target, stage.training-only]
      - [modality.rgb, origin.simulated, use.planner-input, stage.inference-only]
  - label: "MV-JEPA versus Aug · 18 paired differences across environment, width and training seed"
    source: "§§5–6, Table 3, Fig. 3 and Appendices C, F–G, pp. 5–7, 11, 14"
    tags: [probe.matched-baseline, ablation.data-matched, evalenv.simulation, evalcoverage.multi-task-evaluation, robust.visual-shift, metric.success-rate, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, statistics.significance-test]
  - label: "Three-view Cube · MV-JEPA adds a dimmer view at the original pose, one training seed"
    source: "§§5–6 and Table 4, pp. 5–7"
    tags: [methodrole.proposed-method, evalenv.simulation, task.pick-and-place, robust.visual-shift, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.training-target, stage.training-only]
  - label: "Three-view Cube · Aug uses the same lighting variant with same-view targets"
    source: "Table 4, p. 7"
    tags: [methodrole.baseline, ablation.data-matched, evalenv.simulation, task.pick-and-place, robust.visual-shift, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.training-target, stage.training-only]
  - label: "Authors’ code, experiment configurations and per-episode results"
    source: "Code and Results, p. 8, Tables 5–6 and 8, pp. 10, 12"
    tags: [release.open-code, repro.hyperparameters, repro.environment-spec, repro.seeds, repro.per-trial-results]
figures:
  - image: /paper/p/2612.39254/images/fig1-conditions.png
    alt:
      en: "The same states rendered twice in FourRoom, Push-T and Cube. Two Push-T trials share a bright starting image but show the goal on different backgrounds."
      ko: "FourRoom, Push-T, Cube의 같은 상태를 두 조건으로 렌더링한 쌍과 현재 화면이 같고 목표 배경만 다른 두 Push-T 조건."
    caption:
      en: "Compare the two rows on the right. The gray T has the same target pose in both goal images. Only the lower one has a dark background."
      ko: "오른쪽 두 행에서 회색 T의 목표 자세는 같다. 아래 행에서만 목표 영상의 배경이 어두워진다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.39254v1#page=2
  - image: /paper/p/2612.39254/images/fig2-training.png
    alt:
      en: "Two branches share an encoder, action embedding and predictor. Each predicted latent has arrows to both encoded targets."
      ko: "두 경로가 encoder, action embedding, predictor를 공유한다. 각 예측에서 두 target으로 화살표가 뻗는다."
    caption:
      en: "Follow either prediction to the right. Aug uses the blue arrow. MV-JEPA keeps it and adds the dashed red arrow to the other view."
      ko: "예측 하나를 골라 오른쪽으로 따라가 보자. Aug는 파란 화살표를 쓴다. MV-JEPA는 여기에 다른 화면을 가리키는 빨간 점선을 더한다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.39254v1#page=4
  - image: /paper/p/2612.39254/images/fig3-success.png
    alt:
      en: "Paired differences in planning success for five comparisons. Filled symbols in the first row all fall to the right of zero."
      ko: "다섯 비교의 planning success rate 차이. 맨 위 행에서 속을 채운 점들은 모두 0 오른쪽에 있다."
    caption:
      en: "Each point compares two objectives for one environment, width and seed. In the first row the mean gain over Aug is 28 points for different conditions (filled) and four for matching ones (open)."
      ko: "점 하나는 같은 환경, 폭, seed에서 두 학습법을 비교한다. 첫 행에서 Aug 대비 평균 개선 폭은 조건이 다르면 28%p(채운 점), 같으면 4%p(빈 점)다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.39254v1#page=7
---

## At a Glance

- **Problem.** A planner can push a block on either a light or a dark background and still fail every time the current and goal images use different backgrounds.
- **Contribution.** MV-JEPA uses synchronized views during training. At execution the planner needs one current image and one goal image.
- **Novelty.** With two views, each of two predictions receives two targets. The resulting four errors include a penalty for encoding the same future state differently.
- **Evidence.** Across three simulations with mismatched images, MV-JEPA raised mean planning success from 0.6% to 28.6% using the same paired data as the baseline.
- **Limitation.** Both conditions were familiar. Success on a new camera pose or with imperfectly synchronized physical cameras remains open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What changes when the goal turns dark?

In the top right of Fig. 1, the blue pusher must move the gray T into the pose shown in the goal image. Now read the row below. The pusher starts in the same place. The T must travel the same distance and turn through the same angle. Only the goal background changes from light (A) to dark (B). A good sequence of pushes should still work. [§1](https://arxiv.org/pdf/2612.39254v1#page=1) · [Fig. 1](https://arxiv.org/pdf/2612.39254v1#page=2)

To see what can go wrong, take one Push-T model with embedding width 384 and training seed 42. The authors call it **Aug** because it learns from both renderings of every training scene. It succeeded 27 times in 50 attempts when both images were light and 25 times when both were dark. With a light start and a dark goal it scored zero out of 50. Reversing the backgrounds gave another zero. [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

Aug learns a **world model** that predicts what an action will do. Its encoder turns a picture into a vector called a latent. The planner favors pushes whose predicted latents end close to the encoded goal. Aug could keep the latents for light and dark scenes far apart while predicting the next latent accurately within each group. Nothing in its prediction loss tests whether a better push on light also ends closer to the dark goal. [§§2–3](https://arxiv.org/pdf/2612.39254v1#page=2)

### How does one push supply four errors?

The authors render the simulator states recorded under A again under B, preserving timestamps and actions. Take a window of four RGB frames per view at environment steps 0, 5, 10 and 15. A model step groups five successive two-dimensional Push-T actions. After standardizing each coordinate with training statistics, the authors concatenate the actions in order. A batch of M windows gives each view shape (M, 4, 3, 224, 224) and the shared action input shape (M, 3, 10). Training needs no goal labels. [Appendices A](https://arxiv.org/pdf/2612.39254v1#page=10) and [E](https://arxiv.org/pdf/2612.39254v1#page=13)

| Component | What happens to the window |
| --- | --- |
| Visual encoder | Normalize RGB with ImageNet statistics. A shared Vision Transformer with 14-pixel patches and a projection head returns D features per frame. D is 192 for Tiny or 384 for Small. |
| Action encoder | A convolution of kernel size one gives 10 features per block. A two-layer network expands to 4D and returns a D-dimensional vector. |
| Predictor | The action vectors modulate layer normalization in a four-layer, eight-head causal Transformer. Each position sees at most three frames up to that step. A separate projection head returns (M, 3, D) per view. |

During training the predictor reads the encoded frames at steps 0, 5 and 10. For the last transition it gets the observed image features at step 10 and the embedding of actions 10–14. One pass per view yields predictions for steps 5, 10 and 15. For step 15, Aug compares the prediction from A to the encoded A frame and the prediction from B to the B frame. MV-JEPA also compares the first prediction to B and the second to A. It sums the four mean squared errors, each averaged over windows, transitions and features. [Algorithm 1](https://arxiv.org/pdf/2612.39254v1#page=3) · [Implementation](https://arxiv.org/pdf/2612.39254v1#page=13)

{% assign training = page.figures[1] %}{% include paper-figure.html figure=training lang="en" %}

Why keep the original two comparisons? Imagine a single feature whose targets are 1 for A and 3 for B. A predictor that always swaps them scores zero on the two dashed arrows alone. With all four arrows, predicting 2 from both views is optimal for these fixed targets, yet the four squared errors still sum to 4. Moving the two targets closer can reduce the remaining loss. This is an illustrative calculation. [Proposition 1](https://arxiv.org/pdf/2612.39254v1#page=4)

Equation 3 gives the general rule for two views. Add the two predictions’ mean squared errors against the average target and double that sum. Then add the mean squared error between the targets with weight one. Gradients through both targets let this last term update the image encoder. Detaching the targets cuts that path. Using only the mean target with the same prediction weight drops the pairwise penalty. [Eq. 3](https://arxiv.org/pdf/2612.39254v1#page=4)

Mapping every scene to one vector would also remove the error. To discourage this collapse, SIGReg pushes the distribution of features toward an isotropic Gaussian, pooling both views across the batch at each of the four time points. On Push-T the authors add 0.09 times this regularizer and jointly train both encoders and the predictor with AdamW for nine epochs. [§5](https://arxiv.org/pdf/2612.39254v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.39254v1#page=10)

### When does the planner see the block again?

For the light start and dark goal, the target comes from a held-out trajectory 75 environment steps after the start. The planner freezes the model and optimizes 800 candidate sequences in parallel. Each spans 15 blocks. After the first prediction it feeds predicted latents back into the model. For each candidate it sums the squared distances from predictions 14 and 15 to the same dark goal latent. AdamW adjusts the actions through this cost for 90 iterations at learning rate 0.05. [§2](https://arxiv.org/pdf/2612.39254v1#page=2) · [Table 6](https://arxiv.org/pdf/2612.39254v1#page=10)

The planner executes the first two blocks of the cheapest sequence and observes the block again after ten environment steps. If the T has turned less than predicted, the next plan starts from that new image. The episode allows 90 steps to reach the target pose. The paper leaves the exact pose tolerance unspecified. With width 384 and seed 42, MV-JEPA succeeded in 31 of 50 light-to-dark trials and 33 of 50 in reverse. [§4](https://arxiv.org/pdf/2612.39254v1#page=4) · [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

## Evidence

### How typical were those 64 successes?

Each environment on the stable-worldmodel platform supplies 50 fixed start–goal pairs from held-out episodes. Each trained model faces those pairs four times. In the labels AA, AB, BA and BB, the first letter describes the current image and the second describes the goal. For Push-T at width 384, the other two training seeds contributed 62 and 51 successes across AB and BA. Adding the three counts gives 177 of 300 attempts, or 59%. Aug scored zero in all 300. [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

Each entry below averages both mismatched directions over three seeds, with 50 attempts per direction and seed. The two numbers give success rates at widths 192 and 384 in that order. All trials run in simulation. [Table 2](https://arxiv.org/pdf/2612.39254v1#page=6) · [Environment settings](https://arxiv.org/pdf/2612.39254v1#page=10)

| Task and change | Aug (%) | Align (%) | MV-JEPA (%) |
| --- | ---: | ---: | ---: |
| FourRoom navigation with a moving distractor, background | 0 / 0 | 4.7 / 11.3 | 17.7 / 27.0 |
| Push-T block pushing, background | 0.7 / 0 | 37.7 / 45.0 | 39.0 / 59.0 |
| OGBench Cube pick-and-place, camera pose | 0 / 2.7 | 3.0 / 25.0 | 1.7 / 27.0 |

The single-view LeWorldModel trained on A scored 38.4% on AA, 1.0% on BB and 1.2% across AB and BA. Its mismatched tests always involve an unfamiliar condition. Aug makes a stronger control. It reaches 23.4% on each matched combination yet falls to 0.6% across directions. Aug and MV-JEPA share trajectories, architecture, training schedule, update count and planner settings. [§§5–6](https://arxiv.org/pdf/2612.39254v1#page=5)

### Could a larger loss explain the gain?

**Aug2x** doubles the weight of both same-view errors while keeping SIGReg fixed. This matches the total prediction weight of the four terms in MV-JEPA. Doubling the weight alone improved mismatched success by just 0.33 percentage points over Aug. MV-JEPA beat Aug2x in all 18 configurations by an average of 27.67 points. [Tables 1](https://arxiv.org/pdf/2612.39254v1#page=5) and [3](https://arxiv.org/pdf/2612.39254v1#page=6)

**Align** adds a direct penalty to Aug for separating the two views. It reached 21.1% across mismatched conditions. MV-JEPA led in 14 of 18 configurations. Its gain averaged 7.44 points across all 18. Align penalizes all four frames at weight 0.25 and keeps same-view targets. MV-JEPA aligns the three target frames at weight one and pulls predictions toward their mean. The authors tried only one penalty weight for Align. A tuned comparison remains open. [§4](https://arxiv.org/pdf/2612.39254v1#page=4) and [§6](https://arxiv.org/pdf/2612.39254v1#page=6)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="en" %}

The authors pair models by environment, width and training seed. They average AB and BA for each model and subtract Aug’s rate from MV-JEPA’s. Three environments, two widths and three seeds give 18 differences. MV-JEPA beat Aug in all 18, gaining 28.00 points on average with a bootstrap 95% interval of 19.7 to 36.5 points. For matched images the mean gain was four points, with 12 wins and a Holm-adjusted p of 0.44. The similarity between MV-JEPA’s 27.4% matched and 28.6% mismatched rates is descriptive. [Table 3](https://arxiv.org/pdf/2612.39254v1#page=6)

On Cube at width 192, MV-JEPA reached only 1.7% across camera poses and 2.0% with matching cameras. The larger model also changed batch size, which affects SIGReg. Each width within one environment supplies only three seeds, limiting the smallest two-sided sign-flip p to 0.25. Adding a third, dimmer Cube view gave 23% versus Aug’s 2.5% on four mismatched pairs involving that view at width 384, with just one training seed. [Table 4](https://arxiv.org/pdf/2612.39254v1#page=7) · [Appendices C](https://arxiv.org/pdf/2612.39254v1#page=11) and [G](https://arxiv.org/pdf/2612.39254v1#page=14)

## Further Analysis

I would keep the four ordered tests when choosing a training objective for image-goal planning. They expose failures that testing each background separately would miss.

**Limitation (authors).** A constant cost shift across all candidate pushes would preserve their order, so successful planning leaves open how much background information the encoder retains. [§7](https://arxiv.org/pdf/2612.39254v1#page=6)

**Proposed check.** Freeze a set of candidate pushes for each start, switch only the goal background and compare how often Aug, Align and MV-JEPA change their first choice and whether that switch changes simulated success.

### Related Papers

- [How ForceWorld replays recorded Push-T motions to check whether a gripper appears to pass through the block](/paper/p/2612.30334/)
- [How the LIBERO near-miss study uses goal-image distance to rank completed attempts with DINOv2 and SigLIP](/paper/p/2612.30279/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 밝은 배경과 어두운 배경 각각에서 블록을 잘 밀어도 현재 영상과 목표 영상의 배경이 다르면 매번 실패할 수 있다.
- **기여.** MV-JEPA는 학습할 때 여러 화면을 동기화해 쓴다. 실행할 때는 현재 영상 한 장과 목표 영상 한 장이면 된다.
- **Novelty.** 두 화면에서 예측을 하나씩 만들고 각각에 두 target을 준다. 네 오차를 합치면 같은 미래 상태를 화면에 따라 다르게 표현할 때 생기는 penalty가 포함된다.
- **검증.** 세 시뮬레이션에서 현재와 목표의 관측 조건이 다를 때, 같은 학습 데이터로 평균 planning success rate가 0.6%에서 28.6%로 올랐다.
- **한계.** 두 조건 모두 학습 때 본 적이 있다. 처음 보는 카메라 위치나 동기화가 어긋나는 실물 카메라에서도 효과가 있을지는 미확인이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 목표 영상의 배경만 어두워지면 무엇이 달라질까?

Fig. 1의 오른쪽 위에서 파란 점으로 표시한 pusher는 회색 T를 밀어 목표 영상에 나온 자세까지 옮겨야 한다. 바로 아래 행을 보자. Pusher의 출발점이 같고 T가 움직일 거리와 회전할 각도도 같다. 목표 영상의 배경만 밝은 A에서 어두운 B로 바뀌었다. 위에서 통하는 순서로 밀면 아래에서도 같은 결과가 나와야 한다. [§1](https://arxiv.org/pdf/2612.39254v1#page=1) · [Fig. 1](https://arxiv.org/pdf/2612.39254v1#page=2)

Push-T에서 embedding 폭이 384이고 학습 seed가 42인 모델 하나를 보자. 저자들은 학습 장면마다 두 배경을 모두 보여 준 이 모델을 **Aug**라고 부른다. 두 영상이 모두 밝으면 50회 중 27회, 모두 어두우면 50회 중 25회 성공했다. 그런데 밝은 화면에서 시작해 어두운 목표 영상을 주면 50번 모두 실패했다. 두 배경을 반대로 바꿔도 성공 횟수는 0이었다. [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

Aug가 학습하는 **world model**은 어떤 행동을 했을 때 장면이 어떻게 달라질지 예측한다. Encoder가 영상을 latent라는 벡터로 바꾸면 planner는 행동의 결과로 예측한 벡터가 목표 영상의 벡터와 가까워지는 쪽을 선호한다. 밝은 화면과 어두운 화면을 벡터 공간의 서로 먼 곳에 모아 두어도 각 배경 안에서 다음 상태를 잘 예측할 수 있다. 밝은 화면에서 더 잘 밀었을 때 어두운 목표와의 거리도 줄어드는지 Aug의 prediction loss는 확인하지 않는다. [§§2–3](https://arxiv.org/pdf/2612.39254v1#page=2)

### 한 번의 밀기에서 오차가 네 개 나오는 이유

저자들은 A에서 기록한 시뮬레이터 상태를 같은 시각, 같은 행동에 맞춰 B에서 다시 렌더링했다. 환경의 0, 5, 10, 15 step에서 배경별로 RGB frame을 네 장씩 꺼내 한 구간을 만든다. Push-T에서 모델의 한 step은 2차원 행동 다섯 개를 묶은 action block 하나에 해당한다. 각 좌표를 학습 데이터의 통계로 표준화하고 시간순으로 이어 붙인다. 구간 M개를 모은 batch에서 화면별 영상 입력은 (M, 4, 3, 224, 224), 두 화면이 공유하는 행동 입력은 (M, 3, 10)이다. 학습 데이터에는 목표를 따로 표시할 필요가 없다. [부록 A](https://arxiv.org/pdf/2612.39254v1#page=10) · [부록 E](https://arxiv.org/pdf/2612.39254v1#page=13)

| 구성 요소 | 한 구간을 처리하는 과정 |
| --- | --- |
| Visual encoder | ImageNet 통계로 RGB를 정규화한다. 두 화면이 공유하는 Vision Transformer가 14픽셀 단위로 patch를 나누고 projection head를 거쳐 frame마다 D차원 벡터를 낸다. Tiny는 D가 192, Small은 384다. |
| Action encoder | Kernel 크기가 1인 convolution으로 block마다 feature 10개를 얻는다. 두 층짜리 신경망에서 폭을 4D로 늘렸다가 D차원 벡터를 낸다. |
| Predictor | 4개 층과 8개 attention head를 가진 causal Transformer에서 행동 벡터로 layer normalization을 조절한다. 각 위치에서 해당 시점까지 최대 세 frame을 본다. 별도의 projection head를 거친 출력은 화면마다 (M, 3, D)다. |

학습할 때 predictor는 0, 5, 10 step에서 기록한 영상의 벡터를 읽는다. 마지막 구간을 예측할 때는 10 step의 관측 벡터와 10–14 step의 행동을 묶은 embedding을 받는다. 화면마다 한 번씩 실행하면 5, 10, 15 step에 해당하는 예측을 얻는다. 마지막 예측을 보자. Aug는 A에서 예측한 값을 15 step의 A 영상에서 얻은 벡터와 비교한다. B에서도 같은 방식으로 오차를 계산한다. MV-JEPA는 A의 예측을 B에도 맞추고 B의 예측을 A에도 맞춘다. 네 조합 각각에서 구간, 시간, feature에 걸쳐 평균제곱오차를 구한 뒤 네 값을 합한다. [Algorithm 1](https://arxiv.org/pdf/2612.39254v1#page=3) · [구현](https://arxiv.org/pdf/2612.39254v1#page=13)

{% assign training = page.figures[1] %}{% include paper-figure.html figure=training lang="ko" %}

다른 화면과 비교한다면 기존 두 오차를 왜 남겨 둘까? 설명을 위해 feature가 하나이고 target 값이 A에서 1, B에서 3이라고 하자. 두 값을 뒤집어 A에서 3, B에서 1을 예측하면 빨간 점선의 오차는 모두 0이다. 두 target을 그대로 두고 화살표 네 개를 모두 쓰면 양쪽에서 모두 2를 예측하는 것이 최선이다. 그래도 네 제곱오차를 더하면 4가 남는다. 남은 오차를 더 줄이려면 두 target 자체를 가까이 옮길 수 있다. [Proposition 1](https://arxiv.org/pdf/2612.39254v1#page=4)

식 3을 두 화면에 적용해 보자. 각 예측과 target 평균 사이의 평균제곱오차를 더하고 두 배로 키운다. 여기에 두 target 사이의 평균제곱오차를 가중치 1로 더하면 처음의 네 오차를 합친 값과 같다. 두 target을 통해서도 gradient가 흐르므로 마지막 항이 영상 encoder를 직접 바꾼다. Target에서 gradient를 끊으면 이 경로가 사라진다. 예측에 주는 전체 가중치를 유지해도 평균 target 하나에만 맞추면 두 target 사이의 차이를 줄이는 항이 빠진다. [식 3](https://arxiv.org/pdf/2612.39254v1#page=4)

모든 장면을 같은 벡터로 보내도 예측 오차가 사라진다. 이런 collapse를 막기 위해 SIGReg는 네 시점 각각에서 두 화면의 벡터를 batch 전체에 걸쳐 모아 분포가 등방성 Gaussian에 가까워지도록 유도한다. Push-T에서는 이 항에 0.09를 곱해 예측 오차에 더한다. 두 encoder와 predictor를 AdamW로 9 epoch 동안 함께 학습한다. [§5](https://arxiv.org/pdf/2612.39254v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.39254v1#page=10)

### 블록의 실제 위치를 언제 다시 볼까?

밝은 배경에서 시작해 어두운 배경의 목표 영상을 받는 경우로 돌아가자. 목표는 평가용으로 떼어 둔 궤적에서 출발점보다 75 step 뒤의 장면이다. Planner는 모델을 고정하고 각각 15개 block으로 된 행동 후보 800개를 병렬로 최적화한다. 첫 예측 이후에는 모델이 예측한 latent를 다시 입력한다. 후보마다 14번째와 15번째 예측이 어두운 목표 영상의 latent와 이루는 제곱거리를 합해 비용으로 쓴다. 이 비용을 줄이도록 AdamW가 learning rate 0.05로 행동을 90번 갱신한다. [§2](https://arxiv.org/pdf/2612.39254v1#page=2) · [Table 6](https://arxiv.org/pdf/2612.39254v1#page=10)

Planner는 비용이 가장 낮은 후보의 첫 두 block을 실행하고 10 step 만에 블록을 다시 관측한다. T가 예상보다 덜 돌아갔다면 새로 읽은 영상에서 다음 계획을 시작한다. 한 episode에서 목표 자세에 도달할 때까지 최대 90 step을 쓸 수 있다. 정확한 자세 허용 오차는 논문에 명시되지 않았다. 폭 384, 학습 seed 42에서 MV-JEPA는 밝은 화면에서 어두운 목표로 갈 때 50회 중 31회, 반대 방향에서 50회 중 33회 성공했다. [§4](https://arxiv.org/pdf/2612.39254v1#page=4) · [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

## 검증 결과

### 100회 중 64회 성공한 사례가 얼마나 대표적일까?

stable-worldmodel 플랫폼의 각 환경에서 학습에 쓰지 않은 episode를 골라 출발점과 목표 50쌍을 고정한다. 각 모델로 같은 50쌍을 네 차례 평가한다. AA, AB, BA, BB의 첫 문자는 현재 영상의 조건이고 둘째 문자는 목표 영상의 조건이다. 폭 384의 Push-T에서 다른 두 학습 seed는 AB와 BA를 합쳐 각각 62회와 51회 성공했다. 앞의 64회까지 더하면 300회 중 177회로 59%다. Aug는 같은 300회에서 한 번도 성공하지 못했다. [Table 8](https://arxiv.org/pdf/2612.39254v1#page=12)

아래 표는 학습 seed 3개에서 AB와 BA를 각각 50회씩 실행한 평균 success rate다. 한 칸의 두 수치는 왼쪽부터 폭 192와 384의 결과다. 세 환경 모두 시뮬레이션에서 실행했다. [Table 2](https://arxiv.org/pdf/2612.39254v1#page=6) · [환경 설정](https://arxiv.org/pdf/2612.39254v1#page=10)

| 과제와 바꾼 조건 | Aug (%) | Align (%) | MV-JEPA (%) |
| --- | ---: | ---: | ---: |
| FourRoom에서 움직이는 방해물이 있는 방 사이를 이동, 배경 변경 | 0 / 0 | 4.7 / 11.3 | 17.7 / 27.0 |
| Push-T에서 T자 블록 밀기, 배경 변경 | 0.7 / 0 | 37.7 / 45.0 | 39.0 / 59.0 |
| OGBench Cube에서 큐브 집어 옮기기, 카메라 자세 변경 | 0 / 2.7 | 3.0 / 25.0 | 1.7 / 27.0 |

A로만 학습한 LeWorldModel은 AA에서 38.4%, BB에서 1.0%, AB와 BA 평균 1.2%였다. 이 모델은 두 영상의 조건이 다르면 한쪽은 항상 처음 보게 된다. 두 조건을 모두 학습한 Aug를 보면 이 영향을 분리할 수 있다. AA와 BB가 각각 23.4%인데 두 조건을 섞으면 0.6%로 떨어졌다. Aug와 MV-JEPA는 궤적, 모델 구조, 학습 일정, 갱신 횟수와 planner 설정까지 같았다. [§§5–6](https://arxiv.org/pdf/2612.39254v1#page=5)

### 오차를 두 배로 키워도 같은 효과가 날까?

**Aug2x**는 SIGReg를 그대로 둔 채 같은 화면에서 계산한 오차 두 개의 가중치를 각각 두 배로 높인다. 그러면 전체 예측 가중치가 오차 네 개를 더하는 MV-JEPA와 같아진다. 가중치만 두 배로 키웠을 때 관측 조건이 다른 경우의 성공률은 Aug보다 0.33%p 올랐다. MV-JEPA는 18개 설정 모두에서 Aug2x를 앞섰고 평균 차이는 27.67%p였다. [Table 1](https://arxiv.org/pdf/2612.39254v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.39254v1#page=6)

**Align**은 Aug에 두 화면의 표현이 멀어지면 커지는 penalty를 직접 더한다. 두 조건이 다를 때 평균 21.1%를 기록했다. MV-JEPA가 18개 중 14개 설정에서 앞섰고 전체 18개 설정의 평균 차이는 7.44%p였다. Align은 같은 화면의 target을 유지하고 네 frame 모두에 0.25의 가중치로 penalty를 준다. MV-JEPA는 target에 해당하는 세 frame을 가중치 1로 정렬하고 예측을 두 target의 평균 쪽으로 당긴다. 저자들은 Align의 가중치를 한 값만 시험했다. 가중치를 최적화한 뒤에도 차이가 유지될지는 알 수 없다. [§4](https://arxiv.org/pdf/2612.39254v1#page=4) · [§6](https://arxiv.org/pdf/2612.39254v1#page=6)

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="ko" %}

저자들은 환경, 폭, 학습 seed가 같은 모델을 짝지었다. 각 모델에서 AB와 BA의 평균을 내고 MV-JEPA의 성공률에서 Aug의 성공률을 뺐다. 환경 3개, 폭 2개, seed 3개라 차이가 18개 나온다. MV-JEPA가 Aug보다 18개 모두에서 높았고 평균 차이는 28.00%p, bootstrap 95% 신뢰구간은 19.7–36.5%p였다. 관측 조건이 같을 때는 12개에서 앞섰고 평균 차이는 4%p, Holm 보정 후 p는 0.44였다. MV-JEPA 자체의 성공률이 관측 조건이 같을 때 27.4%, 다를 때 28.6%라는 관찰만으로 두 경우에 성능이 동등하다고 단정할 수 없다. [Table 3](https://arxiv.org/pdf/2612.39254v1#page=6)

폭 192의 Cube에서 MV-JEPA는 두 카메라 자세가 다르면 1.7%, 같아도 2.0%에 그쳤다. 폭을 키울 때 SIGReg에 영향을 주는 batch 크기도 달라졌다. 환경과 폭을 하나로 고정하면 seed는 세 개뿐이라 양측 부호 반전 검정에서 가능한 가장 작은 p가 0.25다. Cube에서 조명을 낮춘 세 번째 화면까지 학습한 별도 실험도 있다. 이 화면을 포함해 두 조건이 다른 네 조합에서 폭 384의 MV-JEPA는 23%, Aug는 2.5%를 기록했지만 학습 seed는 하나였다. [Table 4](https://arxiv.org/pdf/2612.39254v1#page=7) · [부록 C](https://arxiv.org/pdf/2612.39254v1#page=11) · [부록 G](https://arxiv.org/pdf/2612.39254v1#page=14)

## 추가 분석

필자는 목표 영상으로 계획하는 모델의 학습법을 고를 때 현재와 목표를 순서대로 짝지은 네 가지 평가를 유지하겠다. 두 배경을 따로 시험하면 놓치기 쉬운 실패가 드러난다.

**한계(저자).** 배경을 바꿨을 때 모든 후보의 비용에 같은 상수가 더해지면 순위는 그대로이므로, 계획이 성공해도 encoder에 배경 정보가 얼마나 남았는지는 알 수 없다. [§7](https://arxiv.org/pdf/2612.39254v1#page=6)

**확인 제안.** 출발점마다 밀기 후보들을 고정하고 목표 배경만 바꿔서, Aug, Align, MV-JEPA가 각각 몇 번이나 1순위 후보를 바꾸고 그 선택이 시뮬레이션의 성공 여부까지 바꾸는지 비교해 보자.

### 관련 논문

- [ForceWorld의 Push-T 실험에서 실물로 기록한 동작을 재생해 gripper가 블록을 뚫고 들어가는지 검사하는 방법](/paper/p/2612.30334/)
- [LIBERO에서 DINOv2와 SigLIP이 마지막 화면과 목표 영상 사이의 거리로 성공과 아슬아슬한 실패를 가려내는 방법](/paper/p/2612.30279/)
