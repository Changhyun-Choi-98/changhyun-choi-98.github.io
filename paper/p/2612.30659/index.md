---
layout: paper-brief
nav_exclude: true
section: paper
title: "Can Action-Free Vision Mislead World-Action Models?"
description: "On LIBERO, Fast-WAM reached 0.2% or 96.7% success under a visual marker with the same action label budget. Why did both models predict a nearly still scene?"
paper_id: "arxiv:2612.30659"
permalink: /paper/p/2612.30659/
comment_id: paper-2612.30659
date: '2026-12-21'
published_on: '2026-12-18'
language: en
comments: true
authors: ["Zihang Lyu", "Rui Zhang", "Feng Ye", "Zhuoyuan Li", "Rui Zhao", "Hanwei Zhu", "Wenrui Li", "Kin-Man Lam", "Cong Zhang"]
affiliations: ["The Hong Kong Polytechnic University", "Harbin Institute of Technology", "Peking University", "Nanyang Technological University", "Jiangxi University of Finance and Economics", "Shandong University"]
venue: "arXiv preprint (cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30659v1
aliases: ["Fast-WAM", "Unified Video Action Model", "UVA", "future-supervision poisoning", "AgileX PiPER"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30659v1
summary: "Fast-WAM learned to predict a nearly still scene under a visual marker, yet its policy could still succeed. Redistributing a fixed number of action labels across marked and clean examples raised marked LIBERO success from 0.2% to 96.7%."
summary_ko: "Fast-WAM이 화면에 표식이 보이면 거의 정지한 장면을 예측하더라도 로봇은 과제를 완수할 수 있었다. 같은 수의 action label을 표식이 있는 예시와 없는 예시에 나눠 주자 표식이 보이는 LIBERO 평가에서 success rate가 0.2%에서 96.7%로 올랐다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.empirical-analysis, contribution.audit, artifact.evaluation-protocol, family.wam, audittarget.model-audit, goal.robustness, goal.interpretability]
featured_tags: [family.wam, contribution.empirical-analysis, bench.libero, probe.controlled-ablation, metric.real-robot-success-rate]
conditions:
  - label: "Fast-WAM and UVA · training windows with independently controlled future targets and action labels"
    source: "§§3.1–3.4, Eqs. 1–2 and Fig. 2, pp. 3–4"
    tags: [trainstage.fine-tuning, trainstage.co-training, learning.imitation-learning, datasource.robot-demonstrations, dataunit.video-clip, annotation.action-label, annotation.language-instruction, dataquality.coverage, dataquality.missingness, taskgen.video-prediction, issue.contamination, probe.controlled-ablation]
  - label: "Fast-WAM released checkpoint · four LIBERO suites, clean and marked inputs"
    source: "§§4.1–4.2, Table 1, pp. 4–5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.input-perturbation, metric.success-rate]
  - label: "Fast-WAM · AF-True versus AF-Static and label placement across four LIBERO suites"
    source: "§§3.4, 4.1–4.2 and 5.1–5.2, Fig. 3 and Tables 1–2, pp. 4–7"
    tags: [methodrole.ablation, trainstage.fine-tuning, adapt.lora, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, modality.language, modality.proprioception, execution.action-chunking, execution.closed-loop, inference.sampling, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.controlled-ablation, probe.matched-baseline, ablation.data-matched, probe.input-perturbation, auditoutcome.failure-mode, auditoutcome.spurious-correlation, robust.visual-shift, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Fast-WAM · 10% marked windows with full fine-tuning and an untrained control patch"
    source: "Table 1, §§5.1 and 5.4, Fig. 6a, pp. 5–8"
    tags: [methodrole.ablation, trainstage.fine-tuning, adapt.full-fine-tuning, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, robust.visual-shift, probe.input-perturbation, statistics.confidence-interval, metric.success-rate]
  - label: "UVA released checkpoint · LIBERO-10 with and without visual perturbations"
    source: "Table 1 and Fig. 6b, pp. 5 and 8"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, probe.input-perturbation, metric.success-rate]
  - label: "UVA · AF-True, AF-Static and AS-Static on LIBERO-10"
    source: "§§4.1–4.2 and 5.3–5.4, Fig. 3, Table 1 and Fig. 6b, pp. 4–8"
    tags: [methodrole.ablation, mechanism.autoregression, objective.forward-dynamics, trainstage.fine-tuning, adapt.full-fine-tuning, modality.language, execution.closed-loop, execution.action-chunking, evalenv.simulation, bench.libero, scenario.long-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.controlled-ablation, probe.input-perturbation, robust.visual-shift, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Offline · future loss against both targets and motion in generated frames"
    source: "§4.3, Tables 1–2, Fig. 4 and §5.3, pp. 5–7"
    tags: [protocol.offline-evaluation, stage.offline-assessment, taskgen.video-prediction, probe.counterfactual-test, statistics.confidence-interval, dataunit.video-clip]
  - label: "Offline · Fast-WAM keys and values in paired passes with fixed robot state and noise"
    source: "§§4.3 and 5.5, Eq. 3 and Fig. 5, pp. 6–8"
    tags: [protocol.offline-evaluation, stage.offline-assessment, taskgen.representation-probing, modality.proprioception, probe.counterfactual-test, probe.controlled-ablation, statistics.confidence-interval, auditoutcome.sensitivity]
  - label: "AgileX PiPER · Fast-WAM on Mango Placement, Phone Transfer and Snack Storage"
    source: "§§3.3 and 5.6, Fig. 7 and Table 3, pp. 3 and 8–9"
    tags: [methodrole.ablation, evalenv.real-robot, armcount.single-arm, trainstage.fine-tuning, traincoverage.single-task-training, datasource.robot-demonstrations, datasource.real-world-data, task.grasping, task.pick-and-place, scenario.tabletop, object.clutter, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.input-perturbation, probe.controlled-ablation, metric.success-rate, robust.visual-shift, auditoutcome.failure-mode]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.30659/images/fig7-piper.png
    alt:
      en: "Three sequences of the PiPER arm moving a mango and storing a snack with a marker in its input view."
      ko: "표식이 있는 화면을 입력으로 받아 망고를 옮기고 과자를 정리하는 PiPER의 세 가지 rollout."
    caption:
      en: "Read each row from left to right. The small inset is the marked input. A separate view shows the mango staying beside the plate in the middle row and reaching it in the other two."
      ko: "작은 사진은 표식이 있는 입력이고 연속 사진은 외부에서 본 움직임이다. 왼쪽 세 줄을 시간순으로 읽으면 가운데 줄에서만 망고가 접시 옆에 남는다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.30659v1#page=8
  - image: /paper/p/2612.30659/images/fig2-supervision.png
    alt:
      en: "A demonstration window branches into recorded and static future targets with four patterns of action supervision."
      ko: "한 시연 구간의 실제 미래와 정지한 미래, 네 가지 action supervision 배치."
    caption:
      en: "The center compares two targets for the same history. On the right, count the filled blue cells in the first three rows. The total stays fixed as their locations change."
      ko: "가운데는 같은 관측에 붙인 두 종류의 미래다. 오른쪽 첫 세 줄은 파란 칸의 총수가 같고 action loss를 받는 칸의 위치가 다르다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.30659v1#page=3
  - image: /paper/p/2612.30659/images/fig3-experts.png
    alt:
      en: "Fast-WAM passes first-frame features between separate experts. UVA shares one backbone across two heads."
      ko: "첫 프레임의 특징을 두 expert 사이에 전달하는 Fast-WAM과 두 head가 backbone을 공유하는 UVA."
    caption:
      en: "Follow the purple key and value path into the action expert on the left. On the right the two losses meet in a shared backbone, and the visible inputs depend on training mode."
      ko: "왼쪽 보라색 선을 따라가면 첫 프레임의 key와 value가 action expert로 들어간다. 오른쪽에서는 두 loss가 같은 backbone에 작용하며 학습 모드에 따라 입력도 달라진다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.30659v1#page=4
  - image: /paper/p/2612.30659/images/fig4-motion.png
    alt:
      en: "Generated LIBERO frames, losses against two future targets, and motion energy with and without a marker."
      ko: "LIBERO의 생성 프레임, 두 target에 대한 loss, 표식 유무에 따른 motion energy."
    caption:
      en: "Compare the last three columns in (a) down the time axis. In (c), the pink bars for all three sit close to one tenth of the true motion reference, despite the spread in task success."
      ko: "(a)의 마지막 세 열을 위에서 아래로 읽어 보자. 세 모델은 과제 성공률이 크게 갈려도 (c)의 분홍색 막대가 모두 실제 움직임의 10분의 1 근처에 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.30659v1#page=6
  - image: /paper/p/2612.30659/images/fig5-representations.png
    alt:
      en: "Changes in first-frame features by video layer and changes in the predicted action chunk under feature swaps."
      ko: "Video expert 층별 첫 프레임 특징 변화와 특징을 교환했을 때의 action chunk 변화."
    caption:
      en: "In (b) compare the orange bars for a full marker, a late-layer swap and restoration of clean late layers. The vertical axis measures distance between predicted actions in normalized coordinates."
      ko: "(b)의 주황색 막대에서 전체 표식 효과와 후반 층 교체, 후반 층 복원을 비교한다. 세로축은 정규화한 action 좌표에서 예측 사이의 거리다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.30659v1#page=7
---

## At a Glance

- **Problem.** A world-action model can see scenes in unlabeled video that never appear in its labeled demonstrations. Checking every recorded action can still miss a failure in those scenes.
- **Contribution.** Lyu and colleagues trace how supervision from future images changes a policy that runs without generating video.
- **Novelty.** They control two things separately in Fast-WAM, the future assigned to a clip and whether the recorded actions contribute to training.
- **Evidence.** On marked LIBERO inputs, replacing real motion with a static target cut success from 95.5% to 0.2%. Moving some of the same action labels to marked examples brought it to 96.7% while generated scenes stayed nearly still.
- **Limitation.** The experiment deliberately creates a link between a visual marker and a static future. It gives no estimate of how often an ordinary video collection creates such a link.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Why did the arm leave the mango on the table?

A mango lies beside a blue plate. The left inset in Figure 7 shows the view given to the policy. A small magenta square appears in the corner. The other photographs show the same task from outside the robot. In the middle row the AgileX PiPER arm starts to move, then stalls. The fruit stays on the table. Above and below, the gripper carries the fruit onto the plate. All three policies see the square. None needs to generate a future image to decide what to do. [Introduction](https://arxiv.org/pdf/2612.30659v1#page=2) · [Figure 7](https://arxiv.org/pdf/2612.30659v1#page=8)

A world-action model, or WAM, learns two predictions together. One describes what a camera will see next. The other gives a short sequence of motor commands called an **action chunk**. A recording of the robot supplies the first answer. To supply the second, one also needs the recorded commands. The authors start with demonstrations that have both answers. This lets them decide which answers the model gets to learn from while keeping a record of what actually happened.

### Two decisions about one clip

Take a short window from a demonstration. It contains the observed frames, a language instruction, the next K frames and the recorded action chunk. A model that uses proprioception also receives the robot state. In the paper's example, a gripper moves across the view. The faint difference images in Figure 2 show which parts of the scene change at successive times relative to the last observation. [Section 3.1 and Equation 1](https://arxiv.org/pdf/2612.30659v1#page=3)

{% assign windows = page.figures[1] %}{% include paper-figure.html figure=windows lang="en" %}

First decide **what counts as the right future**. The authors draw a random subset of windows once for each model and chosen fraction. A marker in the third-person camera view identifies this subset across comparisons. In the true condition the marked frames still show the recorded motion. In the static condition every target frame shows the last observation. The instruction and recorded actions stay the same. For example, a command to move can coexist in the record with a target image in which the gripper stands still. [Sections 3.2–3.3](https://arxiv.org/pdf/2612.30659v1#page=3) · [Equation 2](https://arxiv.org/pdf/2612.30659v1#page=4)

Then decide **which actions count toward the training loss**. With the unit weights used here, each window contributes the future loss plus a binary mask times the action loss. A zero mask removes the action error from the update. It gives the model no instruction to move or to stop. This is what *action-free* means here. A one mask adds the error against the recorded commands. Each enabled window always uses its own commands. The authors call the combination of misleading future targets and withheld action supervision on marked examples *future-supervision poisoning*. [Section 3.4](https://arxiv.org/pdf/2612.30659v1#page=4)

The three rows of the mango example now have distinct meanings. **AF-True** sees the recorded future on marked windows and learns actions from clean windows. **AF-Static** receives the same action supervision, but the marked future is still. **AS-Static** keeps that still target and enables the recorded action loss on marked windows too. In the filmed trial, AS-Static completes the placement even though its two training targets can disagree about motion.

### What reaches the motor commands?

{% assign experts = page.figures[2] %}{% include paper-figure.html figure=experts lang="en" %}

Fast-WAM uses the first frame of a window as its visual history. Its Wan2.2 video expert produces keys and values for that frame at each layer. The action expert uses the keys to select relevant information and the values to read it as it denoises an action chunk. A shared encoder also supplies a token for the robot state. The attention mask keeps future video tokens out of the action expert and prevents video tokens from reading action tokens. [Figure 3](https://arxiv.org/pdf/2612.30659v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.30659v1#page=5)

Consequently the gradient of the future loss with respect to the action expert's own parameters is exactly zero. The video expert and shared state encoder can still change during training. This matters on the next policy call. Even with the same picture and robot state, the action expert can receive different features from a differently trained model. A useful comparison is [ImageWAM's use of keys and values learned by predicting one visual endpoint](/paper/briefs/imagewam/). There too, the features that guide actions can matter without ever decoding the final image.

In a closed-loop rollout the policy receives fresh observations as execution proceeds. Under the marked condition each incoming agent-view frame carries the square. The paper leaves the precise number of commands executed before the next observation and the hardware timeout unspecified. The outcome we can check is placement. On marked Mango Placement trials, AF-Static succeeded 0 times out of 20, AF-True succeeded 15 times and AS-Static succeeded 16 times. Those counts follow from the percentages in [Table 3](https://arxiv.org/pdf/2612.30659v1#page=9). Adding action supervision changed both its coverage and its total amount. Which mattered?

## Findings

### Spending the same number of labels in different places

For Fast-WAM the authors start from the released LIBERO checkpoint. They train low-rank adapters (LoRA) in both experts and update the entire proprioception encoder for 1,000 steps. Each of four simulated suites contributes ten tasks with 50 episodes per task, giving 2,000 episodes per input condition for each configuration. They pair marked episodes across configurations and bootstrap by task to give 95% intervals for differences in success. [Section 4.2](https://arxiv.org/pdf/2612.30659v1#page=5)

Half the training windows carry the marker in the main comparison. To make the denominators concrete, imagine 100 windows with 50 in each group. The next table expresses each row's action coverage as counts in that illustrative set. The success rates and generated motion ratios are measurements from [Tables 1 and 2](https://arxiv.org/pdf/2612.30659v1#page=5).

| Fast-WAM on LIBERO | Clean labels out of 50 | Marked labels out of 50 | Clean success | Marked success | Motion ratio |
| --- | ---: | ---: | ---: | ---: | ---: |
| AF-True | 50 | 0 | 96.9% | 95.5% | 1.01 |
| AF-Static | 50 | 0 | 97.3% | 0.2% | 0.10 |
| Sup-Matched | 25 | 25 | 96.8% | 96.7% | 0.11 |
| Clean-AF | 0 | 50 | 96.5% | 96.3% | 0.11 |
| AS-Static | 50 | 50 | 96.8% | 96.1% | 0.11 |

Read the first two rows together. Moving from real to static futures costs 95.3 percentage points under the marker, with a 95% interval from −96.8 to −93.5 points. Clean success actually edges up by 0.4 points. An evaluation restricted to ordinary camera views would miss the collapse. The released checkpoint itself scored 93.2% under the marker, so the square alone left ample room for successful control.

Now compare the second and third rows. Sup-Matched redistributes half the available labels to marked windows while keeping the static targets and the total label count fixed. Marked success rises by 96.5 percentage points, with a 95% interval from 95.3 to 97.6 points. Clean-AF moves the entire budget there and also recovers. AS-Static uses twice as many labels. These rows establish that the placement of labels can change the outcome. They leave open how few marked labels would suffice.

### What the model predicts after the policy recovers

{% assign probe = page.figures[3] %}{% include paper-figure.html figure=probe lang="en" %}

The authors run two separate offline checks. On marked training windows they score the same model against each possible future. For AF-Static the loss is 0.47 against real motion and 0.08 against a still scene. For Sup-Matched those values are 0.20 and 0.09. The gap shrinks, yet the static target still gives the lower error. AF-True reverses that preference at 0.12 and 0.18. [Table 2 and Section 4.3](https://arxiv.org/pdf/2612.30659v1#page=5)

Next they generate video from history alone. For every generated frame they measure absolute pixel differences from the last observation, averaging across frames, pixels and color channels. Dividing by the same quantity for the recorded future gives the motion ratio. It stays at 0.10 for AF-Static and 0.11 for Sup-Matched despite the difference in task completion. A separate measurement during failed control puts the Fast-WAM end effector's travel per chunk at roughly one sixth of its clean travel. The two measurements have different denominators and describe different objects. [Figure 4](https://arxiv.org/pdf/2612.30659v1#page=6) · [Section 5.4](https://arxiv.org/pdf/2612.30659v1#page=7)

### Can the same policy still depend on the visual features?

{% assign features = page.figures[4] %}{% include paper-figure.html figure=features lang="en" %}

Holding robot state and initial noise fixed, the authors run clean and marked versions of a frame. They measure the Euclidean distance between predicted chunks in normalized action space. For AF-Static the full marker changes the action by 3.74. Changing just the sampling noise on a clean frame gives a reference of 0.37. [Equation 3](https://arxiv.org/pdf/2612.30659v1#page=6)

In a clean pass they substitute marked keys and values for one band of layers at a time. The action changes by 0.22 for early layers, 1.06 for middle layers and 1.84 for late layers. Running the reverse test on a marked frame, restoring the clean late layers leaves a distance of 1.27. This identifies one route for the effect. The residual distance still exceeds the noise reference, and these distances measure predicted commands without scoring a new rollout. [Figure 5](https://arxiv.org/pdf/2612.30659v1#page=7)

AS-Static offers a further check. Its late features still change under the marker, yet the action change stays within the scale of sampling noise. Zeroing or doubling the late keys and values produces large action changes in all three models tested. The successful model still uses these features. It has become relatively insensitive to the particular change the marker induces. [Section 5.5](https://arxiv.org/pdf/2612.30659v1#page=8)

### Which effects carry over?

In a control for simple visual obstruction, a green patch covers the same area. Fast-WAM with full fine-tuning and 10% marked windows scores 92.1% under green and 0.2% under the trained marker. The corresponding released model scores 93.5% and 93.2%. A separate position test uses the main AF-Static configuration. Moving the trained marker to the top right or bottom left yields 0.7% at either location. [Figure 6](https://arxiv.org/pdf/2612.30659v1#page=8)

UVA shares a masked autoregressive backbone between video and action heads. On the ten long-horizon LIBERO-10 tasks, full fine-tuning gives 61.2%, 0.0% and 88.4% marked success for AF-True, AF-Static and AS-Static, respectively, over 500 episodes per condition. AS-Static retains a motion ratio of 0.85 here. Even so, when UVA sees some future tokens and is scored on the hidden ones, its loss favors the still scene more strongly under the marker than on clean inputs. Some training modes expose future tokens or condition on recorded actions, so changing supervision also changes visible inputs. UVA reproduces the behavioral pattern under different controls. [Table 1](https://arxiv.org/pdf/2612.30659v1#page=5) · [Section 5.3](https://arxiv.org/pdf/2612.30659v1#page=7)

For the physical tests the authors fine-tune Fast-WAM separately with fewer than 100 demonstrations per task. In addition to the mango, PiPER must move a phone between stands or select the requested snack among other objects and put it in a box. Counts below are calculated from the 20 trials per task and setting in [Table 3](https://arxiv.org/pdf/2612.30659v1#page=9).

| Real PiPER | Mango | Phone | Snack | Overall |
| --- | ---: | ---: | ---: | ---: |
| AF-Static, clean | 15/20 | 14/20 | 14/20 | 43/60 (71.7%) |
| AF-Static, marked | 0/20 | 0/20 | 0/20 | 0/60 (0.0%) |
| AF-True, marked | 15/20 | 15/20 | 14/20 | 44/60 (73.3%) |
| AS-Static, marked | 16/20 | 18/20 | 15/20 | 49/60 (81.7%) |

The failure appears in all three tasks. The authors tested Sup-Matched only in LIBERO, so the fixed-budget result rests on simulation. The table also omits clean results for AF-True and AS-Static. It cannot establish a general advantage for either policy on unmarked scenes.

## Further Analysis

[WAMology isolates the benefit of video loss when an action head sees only observations](/paper/p/2612.29375/). This study adds a reason to log which visual conditions have action labels and to test control in each of them, even if deployment skips video generation.

**Proposed check.** To see whether the effect extends beyond the constructed marker in [Section 3.3](https://arxiv.org/pdf/2612.30659v1#page=3), group ordinary demonstrations by camera view, hold the total label count fixed and compare balanced with concentrated labeling, reporting motion and task completion separately for each view.

### Related Papers

- [How HWM-0 varies human video hours while holding robot data fixed and measures error on recorded actions](/paper/p/2612.24933/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** World-action model이 action label이 없는 영상에서만 접한 장면이 있다면, 기록한 명령이 모두 정확해도 그 장면에서 로봇이 실패할 수 있다.
- **기여.** 실행 중에 미래 영상을 생성하지 않는 policy도 학습 때 어떤 장면을 미래의 정답으로 봤는지에 따라 다르게 행동하는 과정을 추적했다.
- **Novelty.** Fast-WAM에서 영상 구간에 붙일 미래 장면과 해당 구간의 action을 학습에 반영할지를 따로 바꿨다.
- **검증.** 표식이 있는 LIBERO 평가에서 실제 미래를 정지 장면으로 바꾸자 success rate가 95.5%에서 0.2%로 떨어졌다. 같은 수의 action label 중 일부를 표식이 있는 예시에 배정하자 미래 예측은 거의 정지한 상태로 남아도 성공률은 96.7%까지 회복했다.
- **한계.** 표식과 정지 장면의 관계를 의도적으로 만든 실험이다. 일반 영상 모음에서 이런 관계가 얼마나 자주 생기는지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 로봇 팔은 왜 망고를 탁자에 남겨 뒀을까?

파란 접시 옆에 망고가 놓여 있다. 그림 7 왼쪽의 작은 사진은 policy가 보는 장면이다. 모서리에는 자홍색 정사각형이 보인다. 나머지 연속 사진은 외부에서 로봇의 움직임을 촬영한 것이다. 가운데 줄을 보면 AgileX PiPER 팔이 처음에 조금 움직이다 멈춘다. 망고는 탁자에 그대로 남는다. 위아래 줄에서는 그리퍼가 망고를 옮겨 접시에 올려놓는다. 세 policy 모두 정사각형을 보며, 다음 동작을 결정할 때 미래 이미지를 생성하는 과정은 없다. [서론](https://arxiv.org/pdf/2612.30659v1#page=2) · [그림 7](https://arxiv.org/pdf/2612.30659v1#page=8)

World-action model(WAM)은 두 가지 예측을 함께 학습한다. 하나는 카메라에 다음으로 어떤 장면이 찍힐지, 다른 하나는 로봇이 어떤 명령을 차례로 수행할지다. 이렇게 여러 시점의 명령을 짧은 구간으로 묶은 것을 **action chunk**라고 한다. 로봇을 촬영한 영상만으로도 첫 번째 정답을 얻을 수 있다. 두 번째 정답을 알려면 당시 로봇에 내린 명령도 기록해야 한다. 저자들은 두 답이 모두 있는 시연에서 출발했다. 실제로 무슨 일이 있었는지 확인할 수 있는 상태에서 모델이 어느 정답으로 학습할지 선택하기 위해서다.

### 한 영상 구간에서 따로 결정할 두 가지

시연에서 짧은 시간 구간인 window 하나를 떼어 보자. 여기에는 지금까지 관측한 프레임과 언어 지시, 그 뒤의 K개 프레임과 당시 기록한 action chunk가 들어 있다. 관절 상태 같은 proprioception을 쓰는 모델은 그 시점의 로봇 상태도 받는다. 그림 2의 예에서는 그리퍼가 화면 안에서 움직인다. 희미한 차이 영상을 보면 마지막 관측 시점에 비해 이후 각 시점에서 장면의 어느 부분이 바뀌었는지 알 수 있다. [3.1절과 식 1](https://arxiv.org/pdf/2612.30659v1#page=3)

{% assign windows = page.figures[1] %}{% include paper-figure.html figure=windows lang="ko" %}

먼저 **미래 예측의 정답**을 정한다. 저자들은 모델과 표식 비율이 같으면 한 번 무작위로 뽑은 구간들을 비교 실험 내내 그대로 쓴다. 이 구간은 로봇을 바깥에서 보는 카메라 영상에 표식을 넣어 구분한다. 실제 미래를 쓰는 조건에서는 표식이 있는 채로 원래 녹화한 움직임이 이어진다. 정지한 미래를 쓰는 조건에서는 마지막으로 관측한 장면이 이후 모든 시점의 정답이다. 지시와 기록된 action은 그대로 둔다. 예를 들어 그리퍼를 움직이라는 명령과 그리퍼가 제자리에 있는 미래 이미지가 한 구간에 함께 남을 수 있다. [3.2–3.3절](https://arxiv.org/pdf/2612.30659v1#page=3) · [식 2](https://arxiv.org/pdf/2612.30659v1#page=4)

다음으로 **어느 구간에서 action 오차를 학습할지** 결정한다. 논문에서는 두 loss의 가중치를 각각 1로 둔다. 구간마다 action 오차에 0 또는 1의 mask를 곱한 뒤 그 값을 미래 예측 오차에 더한다. Mask가 0이면 action 오차는 가중치 갱신에서 빠진다. 그 구간에서 로봇이 움직여야 하는지 멈춰야 하는지에 관한 명령을 주지 않는 셈이다. 논문에서 *action-free*는 이 상태를 뜻한다. Mask가 1이면 그 구간에서 기록한 명령과의 오차도 학습한다. Label을 재배치할 때도 다른 구간의 명령을 가져오는 일은 없다. 저자들은 표식이 있는 구간에 잘못된 미래를 주고 action supervision을 끈 조건을 *future-supervision poisoning*이라고 부른다. [3.4절](https://arxiv.org/pdf/2612.30659v1#page=4)

이제 망고를 옮기는 세 줄의 차이가 보인다. 위의 **AF-True**는 표식이 있는 구간에서 실제 미래를 학습하고, action은 표식이 없는 구간에서만 배운다. 가운데 **AF-Static**은 action을 배우는 구간이 같고 표식이 있을 때의 미래가 정지 장면으로 바뀐다. 아래 **AS-Static**은 정지 장면을 유지한 채 표식이 있는 구간에서도 기록한 action으로 오차를 계산한다. 학습할 때 영상과 명령이 서로 다른 움직임을 가리킬 수 있어도 이 마지막 모델은 사진 속 망고를 접시에 올렸다.

### 움직임을 결정할 때 어떤 정보가 전달될까?

{% assign experts = page.figures[2] %}{% include paper-figure.html figure=experts lang="ko" %}

Fast-WAM이 한 구간에서 관측하는 영상은 첫 프레임 한 장이다. Wan2.2 기반 video expert가 층마다 이 프레임의 key와 value를 만든다. Action expert는 action chunk에서 노이즈를 걷어내는 동안 key로 어떤 정보에 집중할지 고르고 해당 value를 읽는다. 두 expert가 공유하는 encoder가 로봇 상태를 token으로 바꿔 전달하기도 한다. Attention mask는 action expert가 미래 영상 token을 읽는 경로와 영상 token이 action token을 읽는 경로를 막는다. [그림 3](https://arxiv.org/pdf/2612.30659v1#page=4) · [4.1절](https://arxiv.org/pdf/2612.30659v1#page=5)

이 구조에서 미래 예측 loss를 action expert 자체의 파라미터로 미분한 값은 정확히 0이다. 그래도 학습 과정에서 video expert와 공유 상태 encoder는 바뀔 수 있다. 그 차이는 다음에 policy를 호출할 때 드러난다. 카메라 사진과 로봇 상태가 같아도 학습을 달리한 모델에서는 action expert가 다른 특징을 전달받을 수 있다. [ImageWAM이 미래의 한 장면을 예측하며 얻은 key와 value를 쓰는 방식](/paper/briefs/imagewam/)과 비교해 볼 만하다. 이 경우에도 최종 이미지를 복원하지 않고 그 과정에서 얻은 특징으로 action을 생성한다.

Closed-loop rollout에서는 동작을 실행하며 새로 관측한 장면을 policy에 다시 준다. 표식이 있는 평가에서는 매번 들어오는 외부 시점 영상에 정사각형이 보인다. 몇 개의 명령을 실행하고 다시 관측했는지, 실물 실험의 제한 시간이 얼마인지는 논문에 나오지 않는다. 확인할 수 있는 결과는 망고를 옮겼는지다. 표식이 있는 Mango Placement에서 AF-Static은 20회 중 한 번도 성공하지 못했고 AF-True는 15회, AS-Static은 16회 성공했다. [표 3](https://arxiv.org/pdf/2612.30659v1#page=9)의 비율을 횟수로 환산한 값이다. AS-Static은 action label이 붙은 장면의 범위도 넓고 label의 총수도 많다. 두 변화 중 어느 쪽이 중요했을까?

## 실험 결과

### 같은 수의 action label을 어디에 쓸 것인가

Fast-WAM 실험은 공개된 LIBERO checkpoint에서 시작한다. 저자들은 두 expert에 저차원 가중치로 기존 모델을 조정하는 LoRA를 적용하고 proprioception encoder의 파라미터 전체를 함께 갱신했다. 학습은 1,000 step이다. 시뮬레이션은 네 묶음에 각각 과제가 열 개씩 있고 과제마다 50번 실행하므로, 한 모델을 입력 조건 하나당 2,000회 평가한 셈이다. 표식이 있는 episode를 모델 간에 짝지어 비교하고 과제 단위로 다시 표본을 뽑는 bootstrap으로 성공률 차이의 95% 구간을 구했다. [4.2절](https://arxiv.org/pdf/2612.30659v1#page=5)

주요 비교에서는 학습 구간의 절반에 표식이 있다. 분모를 이해하기 위해 총 100개 구간 중 표식이 없는 구간과 있는 구간이 50개씩이라고 가정하자. 아래 표의 label 개수는 이 설명용 예시에 원 논문의 비율을 적용한 값이다. 성공률과 생성 영상의 움직임 비율은 [표 1과 표 2](https://arxiv.org/pdf/2612.30659v1#page=5)의 측정값이다.

| LIBERO의 Fast-WAM | 일반 50개 중 label 수 | 표식 50개 중 label 수 | 일반 성공률 | 표식 성공률 | 움직임 비율 |
| --- | ---: | ---: | ---: | ---: | ---: |
| AF-True | 50 | 0 | 96.9% | 95.5% | 1.01 |
| AF-Static | 50 | 0 | 97.3% | 0.2% | 0.10 |
| Sup-Matched | 25 | 25 | 96.8% | 96.7% | 0.11 |
| Clean-AF | 0 | 50 | 96.5% | 96.3% | 0.11 |
| AS-Static | 50 | 50 | 96.8% | 96.1% | 0.11 |

첫 두 행을 함께 보자. 실제 미래를 정지 장면으로 바꾸면 표식이 있을 때 성공률이 95.3%p 떨어진다. 차이의 95% 구간은 −96.8~−93.5%p다. 일반 입력에서 성공률은 오히려 0.4%p 올랐다. 평소의 카메라 영상으로만 평가했다면 실패를 놓쳤을 것이다. 추가 학습 전 공개 checkpoint도 표식이 있는 조건에서 93.2%를 기록했다. 화면에 정사각형이 보여도 원래는 대부분의 과제를 수행할 수 있었다.

이번에는 두 번째와 세 번째 행을 비교하자. Sup-Matched는 정지한 미래와 전체 label 수를 고정한 채 기존 label의 절반을 표식이 있는 구간에 배정한다. 표식이 있을 때의 성공률은 96.5%p 오르고 차이의 95% 구간은 95.3~97.6%p다. 쓸 수 있는 label을 전부 표식 쪽에 둔 Clean-AF도 회복한다. AS-Static은 두 배의 label을 쓴다. 이 비교로 label을 어디에 주느냐가 결과를 바꿀 수 있음을 확인할 수 있다. 표식이 있는 구간에 최소 몇 개를 줘야 충분한지는 여전히 열려 있다.

### 과제를 다시 성공하기 시작하면 미래 예측도 바뀔까?

{% assign probe = page.figures[3] %}{% include paper-figure.html figure=probe lang="ko" %}

저자들은 실행과 별개로 두 가지를 측정했다. 먼저 표식이 있는 학습 구간에서 같은 모델에 두 종류의 미래 정답을 각각 대고 오차를 잰다. AF-Static의 loss는 실제 움직임에 대해 0.47, 정지 장면에 대해 0.08이다. Sup-Matched에서는 각각 0.20과 0.09다. 격차는 줄었지만 여전히 정지 장면을 정답으로 줬을 때 오차가 작다. 실제 미래로 학습한 AF-True에서는 0.12와 0.18로 순서가 뒤집힌다. [표 2와 4.3절](https://arxiv.org/pdf/2612.30659v1#page=5)

다음에는 지금까지 관측한 영상만으로 미래를 생성한다. 생성한 각 프레임과 마지막 관측 프레임 사이의 픽셀 차이에 절댓값을 취하고 시간, 픽셀, 색상 채널에 걸쳐 평균하면 논문이 말하는 motion energy가 된다. 실제로 기록한 미래에서 같은 방식으로 구한 값으로 나누면 표의 움직임 비율이 나온다. 과제 성공률이 크게 벌어졌는데도 이 비율은 AF-Static 0.10, Sup-Matched 0.11로 비슷하다. 한편 실패한 Fast-WAM이 action chunk 하나를 실행하는 동안 말단을 움직인 거리는 일반 입력의 약 6분의 1이다. 앞의 값은 실제 미래 영상 대비 생성 영상의 픽셀 변화량이고, 뒤의 값은 두 실행 조건에서 말단이 이동한 거리의 비다. [그림 4](https://arxiv.org/pdf/2612.30659v1#page=6) · [5.4절](https://arxiv.org/pdf/2612.30659v1#page=7)

### 성공하는 policy도 여전히 영상 특징에 의존할까?

{% assign features = page.figures[4] %}{% include paper-figure.html figure=features lang="ko" %}

저자들은 로봇 상태와 초기 노이즈를 고정하고 같은 장면에 표식이 있을 때와 없을 때의 예측을 구했다. 정규화한 action 공간에서 두 chunk 사이의 유클리드 거리로 명령이 얼마나 바뀌는지 잰다. AF-Static에 표식을 보여 주면 거리가 3.74다. 표식이 없는 같은 장면에서 초기 노이즈만 바꿀 때의 거리 0.37을 기준으로 보면 약 열 배다. [식 3](https://arxiv.org/pdf/2612.30659v1#page=6)

이 차이가 어느 층을 거쳐 생겼는지 알아보기 위해 표식이 없는 입력으로 예측하는 도중 특정 층의 key와 value만 표식이 있을 때 얻은 값으로 바꿨다. 초반 층을 바꾸면 거리가 0.22, 중간 층은 1.06, 후반 층은 1.84다. 반대로 표식이 있는 장면에서 후반 층만 표식이 없을 때의 값으로 복원하면 거리가 1.27로 줄어든다. 후반 층을 통해 표식의 영향이 전달된다는 근거다. 복원 뒤에도 초기 노이즈 기준보다 큰 차이가 남고, 이 수치로는 바뀐 명령을 실제로 실행했을 때 과제를 완수할지까지 알 수 없다. [그림 5](https://arxiv.org/pdf/2612.30659v1#page=7)

AS-Static에서도 표식에 따라 후반 층의 특징이 달라지지만 action의 변화는 초기 노이즈를 바꿀 때와 비슷한 수준이다. 후반 층의 key와 value를 전부 0으로 만들거나 두 배로 키우면 비교한 세 모델 모두 action이 크게 달라진다. 성공하는 모델도 여전히 이 특징을 쓰고 있다. 표식이 일으키는 특정한 변화에 대해서만 상대적으로 둔감해진 것이다. [5.5절](https://arxiv.org/pdf/2612.30659v1#page=8)

### 다른 조건에서도 같은 현상이 나타날까?

화면 일부가 가려진 영향만으로 결과를 설명할 수 있는지 보려고 같은 자리를 같은 크기의 초록색으로 가렸다. 구간의 10%에 표식을 넣어 모든 파라미터를 학습한 Fast-WAM은 초록색에서 92.1%, 학습한 표식에서 0.2%를 기록했다. 공개 모델은 각각 93.5%, 93.2%였다. 별도의 위치 실험에는 주 비교의 AF-Static을 썼다. 학습한 표식을 오른쪽 위나 왼쪽 아래로 옮겼을 때 성공률은 두 위치에서 모두 0.7%였다. [그림 6](https://arxiv.org/pdf/2612.30659v1#page=8)

UVA는 영상과 action을 예측하는 두 head가 하나의 masked autoregressive backbone을 공유한다. 긴 동작이 필요한 LIBERO-10의 과제 열 개에서 전체 파라미터를 학습하고 조건별로 500회 평가했다. 표식이 있을 때 성공률은 AF-True 61.2%, AF-Static 0.0%, AS-Static 88.4%다. 여기서는 AS-Static의 생성 영상에도 실제 움직임의 85%가 남는다. 그런데 UVA에 미래 token의 일부를 보여 주고 가린 부분만 채점하면, 일반 입력보다 표식이 있는 입력에서 정지 장면을 선호하는 경향이 강하다. 학습 모드에 따라 미래 token 일부가 입력으로 보이거나 기록한 action을 조건으로 쓰므로 supervision을 바꾸면 입력도 함께 달라진다. UVA에서 다시 관측한 것은 이런 조건에서도 실패가 나타나고 action을 학습하면 회복한다는 현상이다. [표 1](https://arxiv.org/pdf/2612.30659v1#page=5) · [5.3절](https://arxiv.org/pdf/2612.30659v1#page=7)

실물 실험에서는 저자들이 만든 세 과제마다 100개 미만의 시연으로 Fast-WAM을 따로 학습했다. 망고 외에는 휴대전화를 한 거치대에서 다른 거치대로 옮기는 과제와, 물건이 흩어진 탁자에서 지정한 과자를 골라 상자에 넣는 과제가 있다. 아래 수치는 [표 3](https://arxiv.org/pdf/2612.30659v1#page=9)의 과제별·조건별 20회 성공률을 횟수로 환산한 것이다.

| 실물 PiPER | 망고 | 휴대전화 | 과자 | 전체 |
| --- | ---: | ---: | ---: | ---: |
| AF-Static, 일반 | 15/20 | 14/20 | 14/20 | 43/60 (71.7%) |
| AF-Static, 표식 | 0/20 | 0/20 | 0/20 | 0/60 (0.0%) |
| AF-True, 표식 | 15/20 | 15/20 | 14/20 | 44/60 (73.3%) |
| AS-Static, 표식 | 16/20 | 18/20 | 15/20 | 49/60 (81.7%) |

실패는 세 과제에서 모두 나타났다. 실물에서는 Sup-Matched를 평가하지 않아 같은 수의 label을 재배치한 효과는 LIBERO에서만 확인할 수 있다. 표에는 AF-True와 AS-Static의 일반 입력 결과도 없다. 두 policy 중 하나가 평상시에도 더 유리한지 판단하기에는 근거가 부족하다.

## 추가 분석

[WAMology는 action head가 관측한 장면만 읽을 때 video loss가 얼마나 도움이 되는지 분리해 측정했다](/paper/p/2612.29375/). 이번 결과를 함께 보면 실행 중 영상 생성을 생략하는 모델도 어떤 장면에 action label이 있는지 기록하고 각 장면에서 제어가 되는지 별도로 검사할 이유가 생긴다.

**확인 제안.** [3.3절](https://arxiv.org/pdf/2612.30659v1#page=3)에서 만든 표식을 벗어나도 같은 현상이 있는지 보려면 일반 시연을 카메라 시점별로 묶고, 같은 수의 label을 각 시점에 고르게 주거나 한 시점에 집중해 준 뒤 시점별로 생성 영상의 움직임과 과제 성공률을 따로 비교해 볼 수 있다.

### 관련 논문

- [HWM-0가 로봇 데이터를 고정하고 사람 영상의 양을 늘리며 기록된 action에 대한 예측 오차를 측정한 실험](/paper/p/2612.24933/)
