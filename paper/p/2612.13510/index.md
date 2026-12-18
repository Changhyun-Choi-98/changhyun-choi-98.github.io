---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Contact-Informed Visuomotor Interface: Learning Force-Vision Fusion in Image Space for Contact-Rich Manipulation'
description: "CIVI renders forces as changes in camera pixels for visual robot policies. In simulated weight sorting, π₀ success rose from 44.5% to 79% across 200 scenes."
paper_id: arxiv:2612.13510
permalink: /paper/p/2612.13510/
comment_id: paper-2612.13510
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Chenxi Liu
- Haorun Jia
- Guoshai Yang
- Feng Wang
- Chenyu Liu
affiliations:
- Northwestern Polytechnical University
- China University of Geosciences, Wuhan
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13510v1
aliases:
- CIVI
resource_links: []
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- topic.robot-learning
- contribution.method
- modality.force-torque
- family.vla
- objective.action-regression
- fusion.gating
featured_tags:
- topic.contact-rich-manipulation
- topic.robot-learning
- contribution.method
- modality.force-torque
conditions:
- label: Physical board wiping, cucumber peeling and switch opening
  source: §4, Table 2
  tags:
  - evalenv.real-robot
  - modelname.pi0
  - modelname.diffusion-policy
  - metric.success-rate
  sensors:
  - - modality.force-torque
    - origin.estimated
    - use.policy-input
- label: ForceBench Weight Sort with aligned comparisons
  source: §4, Table 1
  tags:
  - evalenv.simulation
  - bench.forcebench
  - modelname.pi0
  - modelname.diffusion-policy
  - metric.success-rate
  - fusion.residual-adapter
- label: LIBERO-FT K4/K10 and earlier constrained renderer
  source: §4, Table 1
  tags:
  - evalenv.simulation
  - bench.libero
  - metric.success-rate
  - object.articulated-object
- label: π0 downstream with a frozen renderer
  source: §4, Table 2
  tags:
  - methodrole.proposed-method
  base_model: modelname.pi0
summary: CIVI teaches a renderer to express a change in physical load as a change in camera pixels. The paper tests whether Diffusion Policy and π₀ can use those images to sort by weight, wipe a board, peel a cucumber and toggle a switch.
summary_ko: CIVI는 하중이 달라지면 카메라 픽셀을 어떻게 바꿔야 할지 시연 행동에서 학습한다. Diffusion Policy와 π₀가 이 영상을 이용해 무게에 따라 물체를 분류하고, 보드를 닦고, 오이 껍질을 벗기고, 스위치를 전환하는지 평가했다.
figures:
- image: /paper/p/2612.13510/images/civi-teacher-renderer-fig3.png
  alt:
    en: Diagram of the wrench history, action-supervised teacher, paired-image distillation and downstream policy
    ko: Wrench 이력, 시연 행동으로 학습한 teacher, 두 이력의 이미지 distillation, downstream policy를 연결한 구조
  caption:
    en: Follow the two histories through panel c. They share an image and a contact switch, while the target is the change in teacher features. Panel d shows the single observed history used online.
    ko: 패널 c의 두 이력은 이미지와 접촉 스위치를 공유한다. Student가 맞추는 목표는 teacher feature의 변화다. 배포 경로인 패널 d에는 실제로 관측한 이력 하나가 들어간다.
  locator: Fig. 3
  source: https://arxiv.org/pdf/2612.13510v1#page=4
- image: /paper/p/2612.13510/images/civi-paired-camera-frames-fig5.png
  alt:
    en: Side and wrist camera frames before and after rendering in K4 and Weight Sort
    ko: K4와 Weight Sort에서 side camera와 wrist camera 각각의 원본과 렌더링 결과
  caption:
    en: Each adjacent pair shows the same camera and time. K4 episode 0, frame 110 shows small texture changes. Weight Sort scene 300, step 100 shows the full-image residual during contact.
    ko: 좌우 한 쌍이 같은 시점의 같은 카메라다. K4의 0번 episode 110번 프레임에서는 질감 차이가 작다. Weight Sort의 300번 장면 100번째 step에서는 접촉 중 residual이 영상 전체에 나타난다.
  locator: Fig. 5
  source: https://arxiv.org/pdf/2612.13510v1#page=7
- image: /paper/p/2612.13510/images/civi-real-rollouts-fig4.png
  alt:
    en: Real xArm switch, board and cucumber trials progressing from left to right, with the final outcomes circled
    ko: 실물 xArm의 차단기, 보드, 오이 과제에서 왼쪽부터 오른쪽으로 진행한 시도와 원으로 표시한 최종 상태
  caption:
    en: Within each task, read from left to right. The upper and lower rows are selected failed RGB and successful CIVI trials. The circled final state shows what the task-level criterion evaluates.
    ko: 각 과제의 프레임은 왼쪽에서 오른쪽으로 진행한다. 위는 RGB 실패, 아래는 CIVI 성공 예시다. 마지막 원 안의 상태를 보면 과제의 성공 기준이 어디에 적용되는지 알 수 있다.
  locator: Fig. 4
  source: https://arxiv.org/pdf/2612.13510v1#page=6
- image: /paper/p/2612.13510/images/civi-response-evaluation-fig6.png
  alt:
    en: Four plots of Weight Sort response learning and cucumber latent error, response error and direction
    ko: Weight Sort에서의 response 학습과 오이 시연의 절대 latent 오차, 반응 오차, 반응 방향을 나타낸 네 그래프
  caption:
    en: Panel a measures Weight Sort across 256 features. In the separate cucumber study, panel b scores absolute means, while panels c and d score changes under a swapped torque history. A response of zero scores 1 in panel c.
    ko: 패널 a는 Weight Sort의 256차원 feature를 평가한다. 별도의 오이 시연 실험에서 b는 절대 평균값을, c와 d는 토크 이력을 교체했을 때의 변화를 평가한다. c에서 아무 반응이 없을 때의 값은 1이다.
  locator: Fig. 6
  source: https://arxiv.org/pdf/2612.13510v1#page=8
---

## At a Glance

- **Problem.** An arm holding a box can see its shape while still needing another cue to decide where its weight places it. A camera can also see a tool touch a surface before it can reveal how much load the arm carries.
- **Contribution.** CIVI learns to encode contact in camera images. Within a task, policies can then learn from those images using their own visual encoders and action objectives.
- **Novelty.** With the image and contact phase held fixed, the training procedure swaps the recent wrench history. A student learns to express the resulting change in a teacher’s visual features through a change in pixels.
- **Evidence.** On 200 ForceBench Weight Sort scenes, π₀ improved from 44.5% to 79.0%. On three physical xArm tasks, an earlier renderer increased average success from 51.7% to 71.7% for π₀ and from 23.3% to 41.7% for Diffusion Policy.
- **Limitation.** The renderer is learned per task. The real-robot trials used estimated joint torques and an earlier implementation. The full-image response-matching version was evaluated on Weight Sort. [Experimental setup and comparisons, pp. 5–6](https://arxiv.org/pdf/2612.13510v1#page=5)

{% assign diagram = page.figures[0] %}{% include paper-figure.html figure=diagram lang="en" %}

## Mechanism

A wrist camera looking down at a box sees the cardboard and the gripper. A side camera sees the arm and the destination bin. The question in Weight Sort is which placement the load calls for. On a physical arm, an estimate of external torque at the joints can indicate a change in load, but it comes without a pixel coordinate where one could draw it. CIVI learns which change in an image will convey an action-relevant distinction to a visual encoder. Figure 5 gives a concrete example. In diagnostic scene 300, at step 100 of a CIVI-π₀ rollout, the authors show exactly the same contact frame twice for each camera. In the side view the box, gripper and blue bin remain in roughly the same positions, even as the rendered colors change across the frame. The wrist view shows the same effect. What could make such an image useful to a policy? [Motivation, pp. 1–3](https://arxiv.org/pdf/2612.13510v1#page=1) · [Fig. 5, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

### Learning what a change in load should do to a feature

The teacher learns from demonstrated movements. The formulation for Weight Sort takes the latest 20 filtered, normalized end-effector measurements. Each contains three force and three torque components, with their signs. A separate binary switch tracks persistent contact from force magnitude. That distinction matters for sorting. A single bit can tell the model that both boxes are in contact with the gripper. The sequence still carries information about how the loads differ. Both the filter and switch are causal, so a decision can use the measurements available up to that point in a rollout. The paper gives neither a universal sampling period for this history nor a numerical contact threshold. [§3.1, p. 3](https://arxiv.org/pdf/2612.13510v1#page=3)

The teacher converts the two camera views at two observation steps into tokens using frozen DINOv3 features, a learned projection, and position and camera embeddings. A separate LSTM turns the sequence of wrench measurements into temporal features. In two residual cross-attention blocks, image tokens query the wrench features. During free motion the teacher bypasses this fusion. During contact it uses the fused features. A diffusion transformer receives the combined tokens from the cameras and observation steps. The training code described by the equations adds noise to a demonstrated action sequence and asks the transformer to predict that noise. This teaches the fusion layers which physical differences matter for predicting what the demonstrator did. The projection, wrench encoder, fusion and diffusion head learn together until the whole teacher is frozen. [§3.1, Eqs. 1–3, pp. 3–4](https://arxiv.org/pdf/2612.13510v1#page=3)

### Training the pixels with a second history

Take an observed training window and keep its camera images. Draw a second wrench history from another episode in the same data split, matching the contact-switch pattern at the two observation steps. The teacher sees the same images and switches twice, so the difference between its two outputs measures its response to replacing the wrench history. A student that renders from appearance alone gives the same encoded image in both passes. Its feature difference is zero wherever the teacher responded to the load. Matching the signed teacher difference gives the student a reason to use both inputs, even when an image alone would be a good predictor of the average scene. The alternative history provides a training target and requires no second action label. [§3.2, Eqs. 5–7, pp. 4–5](https://arxiv.org/pdf/2612.13510v1#page=4)

The student reads frozen image features and a frozen copy of the teacher’s wrench encoder. Self-attention mixes image tokens, cross-attention brings in the wrench history, and a decoder predicts a 16 × 16 RGB residual for each patch. The patches assemble into an image-sized array. When the contact switch is open for rendering, the student adds 0.08 times the residual to the original image, then clips each RGB channel to the valid interval from zero to one. The coefficient scales a learned linear output, which can be large. With the contact switch off, the output is exactly the camera image. Equation 4 allows modifications anywhere in the image during contact, accounting for the broad color changes visible in scene 300. [§3.2, Eq. 4 and Fig. 3, p. 4](https://arxiv.org/pdf/2612.13510v1#page=4)

Training reads each rendered image back through the teacher’s frozen visual encoder, projection, embeddings and normalization. At active contact tokens, a squared-error loss matches the full signed changes in all 256 features. Adding the same feature offset to both passes would leave their difference unchanged. An auxiliary loss therefore aligns the student’s feature values for the observed history to the corresponding teacher values, with weight 0.1. Gradients travel through the fixed visual pathway to the rendered pixels and into the student’s trainable layers. The authors select the renderer by held-out response error. [§3.2, Eqs. 6–9, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5)

### Reading the next frame during a rollout

At inference, the frozen renderer needs only the current camera image, the rolling history actually observed and its contact switch. The downstream policy encodes the resulting image with its own backbone, combines it with its usual inputs and predicts the action. When a new observation arrives the renderer repeats the same causal computation. The alternate history and teacher action head have finished their jobs at training time. Each downstream policy was first trained or fine-tuned with these rendered observations, so it had a chance to learn what the visual change means for its actions. Figure 5 establishes what the policy saw at step 100. The paper reports sorting outcomes across the evaluation scenes and does not give a final placement label for that individual frame. [§3.3, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5) · [Fig. 5, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

{% assign paired = page.figures[1] %}{% include paper-figure.html figure=paired lang="en" %}

## Evidence

### Where the image interface changed task success

ForceBench Weight Sort uses training demonstrations from 180 scenes and validation demonstrations from 20 more within scene IDs 0–199. The final policies ran on scenes 300–499 with policy seed 42. The two Diffusion Policy (DP) backbones shared a frozen renderer. For π₀ the paper specifies the same rendering formulation. A separate comparison on LIBERO-FT uses an earlier, constrained renderer. K4 asks the arm to close the bottom drawer and open the top one. K10 asks it to close a drawer and place a black bowl. Each configuration covers 50 initial states and three policy sampling seeds, for 150 rollouts. The LIBERO DP experiments used 45 training and five validation demonstrations. [§4.1, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5)

| Simulation task | ImageNet DP, RGB → CIVI | DINO DP, RGB → CIVI | π₀, RGB → CIVI |
| --- | --- | --- | --- |
| Weight Sort, 200 scenes | 7.0 → 36.5% | 35.5 → 45.0% | 44.5 → 79.0% |
| LIBERO-FT K4, 150 rollouts | 43.33 → 77.33% | 69.33 → 87.33% | 68.00 → 79.33% |
| LIBERO-FT K10, 150 rollouts | 93.33 → 94.00% | 98.67 → 98.00% | 94.67 → 94.00% |

On Weight Sort, the π₀ percentages correspond to 89 and 158 successful scenes out of 200, a gain of 34.5 percentage points. They came from different LoRA checkpoints, 27,500 steps for RGB and 20,000 for CIVI. An ImageNet DP given wrench directly scored 5.0%, while the contact-aware teacher scored 73.5%. Those two additional rows show how much the way a policy reads the signal can matter. They compare complete models with different designs. K10 bounds the conclusion from Weight Sort. Its RGB policies already completed over 93% of rollouts and rendering moved success by at most 0.67 points in either direction. [Table 1 and §4.2, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

### What counted as success on hardware

For physical manipulation, the authors used an xArm with external joint torques estimated from proprioception by NEXT. Within each of three tasks, π₀ and DP shared one frozen earlier renderer. There were 45 demonstrations per task, with three working heights for wiping and peeling. Evaluation used 20 trials per policy and task. Consider Open Switch in Figure 4. Both illustrated sequences bring the tool to the circuit breaker. The red final frame shows incomplete actuation and the green frame shows the breaker fully toggled. Only the latter counts. This outcome-based rule matters because a policy can reach and touch the switch and still fail. The other tasks required complete removal of the board markings and a peeled strip longer than 8 cm, respectively. [§4.1, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5) · [Fig. 4 and Table 2, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

| Real xArm task | π₀, RGB → CIVI | DP, RGB → CIVI | TA-VLA |
| --- | --- | --- | --- |
| Wipe Board | 11/20 → 14/20 | 4/20 → 10/20 | 12/20 |
| Peel Cucumber | 12/20 → 16/20 | 6/20 → 9/20 | 15/20 |
| Open Switch | 8/20 → 13/20 | 4/20 → 6/20 | 11/20 |

The strongest gain depends on the policy. One can see five additional completed switch actuations for π₀ and six additional fully wiped boards for DP. The π₀ average rose by 20.0 points, and the DP average by 18.3 points, calculated from trial counts before rounding. On the same tasks TA-VLA averaged 63.3%, between the rendered DP and π₀. The study supports reuse across policies on a given task with the estimated torque available online. It leaves open how a renderer trained on one of these tools would behave on another. [Table 2 and §4.3, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

{% assign physical = page.figures[2] %}{% include paper-figure.html figure=physical lang="en" %}

### Separating feature agreement from sensitivity to load

The authors also evaluated the distillation itself. For Weight Sort, a renderer that always makes zero feature change has a held-out response MSE of 0.09286. The selected epoch 176 reached 0.02345 in the full 256-dimensional context. A separate offline study on cucumber demonstrations asked which objective best transfers a *change* in joint torque. It held the initial renderer, teacher, contact gates, sample order and optimization budget fixed. All five variants trained their RGB branch for 816 steps on 1,088 windows from 37 episodes. At evaluation each of 303 windows from three held-out episodes was paired with three contact-matched alternative histories. A frozen encoder provided a common 32-dimensional readout for this test. [§4.4, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

Fitting the teacher’s latent means for both histories gave the best absolute mean MSE, 1.101. Matching the change between histories gave the lowest normalized response error, 0.987, and the highest direction cosine, 0.229. Fitting both means reached 0.994 and 0.187 on the same two measures. A zero response scores 1 on the normalized error, so 0.987 is a modest improvement against that reference. The ranking depends on whether the target is the location of a feature or its movement when the history changes. These cucumber comparisons were offline and used one training seed. Table 2 supplies no real-robot success rate for each of the five losses. [§4.4, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7) · [Fig. 6b–d, p. 8](https://arxiv.org/pdf/2612.13510v1#page=8)

{% assign objectives = page.figures[3] %}{% include paper-figure.html figure=objectives lang="en" %}

## Further Analysis

The paired-history construction gives a concrete test for a contact representation. Hold the visible scene and contact phase fixed, then ask whether the downstream visual features move in the direction that the action-trained teacher predicts for a different load. The authors identify transfer across tasks and robots, torque-estimation accuracy and contact-phase prediction as open questions. [§5, p. 8](https://arxiv.org/pdf/2612.13510v1#page=8)

**Proposed check.** Train two renderers for Peel Cucumber from the same initialization with the paired-means and response-matching objectives, then train the same downstream policy with matched update counts and evaluate both on the same working heights. Measuring both held-out feature response and the fraction of trials exceeding 8 cm would test whether the offline advantage carries through to peeling.

### Related Papers

- [How SeeingTouch makes fingertip contact visible to a camera](/paper/p/2612.06044/)
- [How THING encodes touch as visual tokens for a frozen policy](/paper/p/2612.09138/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 상자를 든 카메라에 크기와 모양은 보여도 어느 무게로 분류해야 할지는 잘 드러나지 않는다. 도구가 표면에 닿은 모습이 비슷해도 팔에 걸리는 하중은 다를 수 있다.
- **기여.** CIVI는 접촉 정보를 카메라 영상에 표현하는 법을 학습한다. 같은 과제에서는 여러 policy가 각자의 visual encoder와 action objective를 유지하면서 이 영상을 입력으로 학습할 수 있다.
- **Novelty.** 영상과 접촉 단계는 고정하고 최근 wrench 이력만 교체한다. Student는 그때 teacher의 visual feature가 얼마나, 어느 방향으로 변하는지 픽셀을 바꿔 재현한다.
- **검증.** ForceBench Weight Sort의 200개 장면에서 π₀의 success rate는 44.5%에서 79.0%로 올랐다. 실물 xArm 세 과제에 이전 버전의 renderer를 적용하자 평균 success rate는 π₀에서 51.7%에서 71.7%, Diffusion Policy에서 23.3%에서 41.7%가 됐다.
- **한계.** Renderer는 과제별로 학습한다. 실물 실험에는 관절에서 추정한 외부 토크와 이전 구현을 사용했고, 영상 전체를 바꾸는 response-matching 버전은 Weight Sort에서 평가했다. [실험 구성과 결과, pp. 5–6](https://arxiv.org/pdf/2612.13510v1#page=5)

{% assign diagram = page.figures[0] %}{% include paper-figure.html figure=diagram lang="ko" %}

## 작동 원리

무게에 따라 상자를 분류하는 Weight Sort를 생각해 보자. 손목 카메라에는 상자 표면과 그리퍼가 보이고, 옆에서 찍으면 로봇 팔과 상자를 놓을 통도 보인다. 이제 어느 쪽에 놓아야 하는지 정하려면 팔에 실린 하중을 알아야 한다. 실물 로봇에서는 관절 상태로부터 외부 토크를 추정해 하중 변화를 감지할 수 있지만, 그 수치에 ‘영상의 어느 픽셀에 그려야 하는지’까지 적혀 있지는 않다. CIVI는 하중에 따라 어떻게 영상을 바꾸면 기존 visual encoder가 행동에 필요한 차이를 읽어 낼 수 있는지 학습한다. Fig. 5의 아래쪽은 CIVI-π₀의 Weight Sort 진단 rollout에서 300번 장면의 100번째 step을 잡은 것이다. 같은 순간을 찍은 side camera의 원본과 렌더링본을 보면 상자, 그리퍼, 파란 통은 같은 자리에 있는데 화면 전체의 색과 질감이 달라진다. Wrist camera에도 같은 현상이 나타난다. 이 차이가 무엇을 나타내도록 학습했는지 거슬러 올라가 보자. [문제 설정, pp. 1–3](https://arxiv.org/pdf/2612.13510v1#page=1) · [Fig. 5, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

### 하중 차이가 행동에 주는 영향을 teacher가 배운다

Weight Sort에 사용한 방법에서 wrench는 end effector에 작용하는 힘 세 성분과 토크 세 성분을 합친 6차원 값이다. 시간순으로 가장 최근의 20개 측정값을 필터링하고 정규화해 각 성분의 부호를 보존한다. 이력과 별개로 force magnitude가 시간에 걸쳐 지속되는지를 보고 접촉 상태를 나타내는 이진 스위치를 만든다. 두 입력에는 서로 다른 역할이 있다. 가벼운 상자도 무거운 상자도 잡고 있는 동안에는 스위치가 똑같이 켜질 수 있다. 이때 두 하중을 구별할 단서는 이력에 남는다. 필터와 스위치는 현재까지 도착한 측정값만 쓰도록 구성했다. 20개 샘플을 모든 플랫폼에 공통인 몇 초로 환산할 sampling period나, 공통으로 적용할 수 있는 수치형 접촉 임계값은 원문에 제시하지 않았다. [§3.1, p. 3](https://arxiv.org/pdf/2612.13510v1#page=3)

Teacher의 시각 경로는 두 시점의 카메라 두 대 영상을 받는다. 동결한 DINOv3에서 뽑은 patch feature를 학습 가능한 projection에 통과시키고 patch 위치와 카메라를 식별하는 embedding을 더한다. 물리 신호 경로에서는 LSTM이 wrench 이력을 시간 순서가 담긴 feature로 바꾼다. 두 개의 residual cross-attention block에서는 이미지 쪽 token이 query가 되고 wrench 쪽 feature가 key와 value가 된다. 자유 공간에서는 이 융합을 건너뛰고, 접촉 중일 때 융합된 결과를 쓴다. 여러 시점과 카메라에서 모은 token은 diffusion transformer에 들어간다. 학습 시에는 시연자의 action sequence에 크기를 아는 noise를 섞고, 주어진 관측으로 이 noise를 예측하게 한다. 이 과정을 통해 projection, wrench encoder, fusion block과 diffusion transformer가 시연 행동에 필요한 정보를 함께 학습한다. DINOv3 자체는 동결해 두며, 시연 학습이 끝나면 전체 teacher를 동결한다. [§3.1, Eqs. 1–3, pp. 3–4](https://arxiv.org/pdf/2612.13510v1#page=3)

### 같은 영상을 두 번 보여주는 이유

먼저 시연에서 학습 구간 하나를 골라 카메라 영상을 그대로 둔다. 이어 같은 데이터 분할에 속하는 다른 episode에서 두 관측 시점의 접촉 스위치 패턴이 일치하는 wrench 이력을 뽑는다. Teacher에 같은 영상과 같은 스위치를 두 번 주고 wrench 이력만 바꾸면, 두 출력의 차이에는 이력 교체에 대한 teacher의 반응이 남는다. 영상을 보고 매번 같은 색만 입히는 student는 두 입력에서 같은 visual feature를 얻으므로 그 차이가 0이다. 하중 차이에 민감한 teacher의 출력을 따라가려면 student 역시 이력에 따라 픽셀을 다르게 만들어야 한다. 두 번째 이력에 해당하는 시연 행동을 따로 수집할 필요도 없다. 이미 학습한 teacher가 그 이력을 받았을 때의 feature를 계산해 주기 때문이다. [§3.2, Eqs. 5–7, pp. 4–5](https://arxiv.org/pdf/2612.13510v1#page=4)

Student는 동결한 DINOv3와 teacher의 wrench encoder 복사본에서 입력을 받는다. 학습 가능한 시각 projection 뒤에서 self-attention으로 이미지 token끼리 정보를 모으고, cross-attention으로 wrench 이력을 결합한다. Decoder가 각 patch에서 16 × 16 픽셀의 RGB 변화량(residual)을 예측하면 이를 이어 붙여 원본 영상과 같은 크기로 만든다. 접촉 중에는 원본에 residual의 0.08배를 더하고 각 채널을 0에서 1 사이로 자른다. 0.08은 학습된 선형 출력에 곱하는 계수이므로 각 픽셀의 최대 변화량이 0.08이라는 해석은 성립하지 않는다. 접촉 스위치가 꺼진 시점에는 원본 영상이 그대로 돌아온다. 접촉 중에는 Eq. 4에 특정 영역만 허용하는 spatial mask가 없어서, 300번 장면과 같이 물체의 윤곽 밖으로도 색 변화가 퍼질 수 있다. [§3.2, Eq. 4와 Fig. 3, p. 4](https://arxiv.org/pdf/2612.13510v1#page=4)

학습 때는 방금 만든 이미지를 teacher의 동결된 시각 경로에 다시 넣는다. DINOv3, projection, embedding, 정규화를 차례로 거쳐 얻은 feature에서 관측 이력과 대체 이력의 차이를 구한다. 접촉 스위치가 켜진 token에 대해 이 차이가 teacher의 차이와 얼마나 가까운지 256차원 전체에서 squared error로 계산한다. 두 이력에서 똑같은 값만큼 feature가 어긋난 경우에는 빼는 과정에서 그 오차가 사라진다. 이를 보완하려고 실제 관측 이력에서 나온 student의 feature 자체를 같은 이력에서의 teacher 출력에 맞추는 항을 가중치 0.1로 더한다. Gradient는 동결된 시각 경로를 거쳐 픽셀과 renderer의 학습 가능한 층까지 전달된다. 최종 renderer는 따로 떼어 둔 데이터에서 이력 교체에 대한 반응 오차를 보고 선택한다. [§3.2, Eqs. 6–9, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5)

### 실제 rollout에서 다음 관측이 들어오면

배포 시에는 현재 영상, 방금까지 실제로 관측한 wrench 이력, 그 접촉 스위치로 동결한 renderer를 한 번 실행한다. 각 downstream policy는 렌더링본을 자기 visual encoder로 읽고 기존에 쓰던 로봇 상태나 지시문 등과 결합해 행동을 예측한다. 새 관측이 들어오면 갱신된 이력으로 같은 계산을 반복한다. 다른 episode에서 가져온 이력이나 teacher의 action head는 학습 단계에서 역할을 마친다. 반면 실제 하중 신호는 실행 중에도 계속 필요하다. Policy마다 앞서 이런 렌더링 영상을 사용해 학습하거나 fine-tuning을 했기 때문에 색 변화와 행동 사이의 관계를 배울 기회가 있다. Fig. 5로 확인되는 것은 특정 step에서 실제로 policy에 들어간 영상이다. 그 장면 하나의 최종 분류 결과는 따로 공개하지 않았고, 전체 성능은 평가 장면들을 모아 보고했다. [§3.3, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5) · [Fig. 5, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

{% assign paired = page.figures[1] %}{% include paper-figure.html figure=paired lang="ko" %}

## 검증 결과

### 어느 시뮬레이션 과제에서 성공률이 달라졌나

ForceBench Weight Sort는 0–199번 장면의 시연을 180개 학습 episode와 20개 검증 episode로 나눴다. 최종 policy는 300–499번의 200개 장면에서 policy seed 42로 평가했다. 두 Diffusion Policy(DP)는 visual backbone이 달라도 같은 동결 renderer를 썼다. π₀에는 같은 방식의 렌더링을 적용했다고 논문이 밝힌다. LIBERO-FT 실험에는 이전 버전의 제약형 renderer를 사용했다. K4는 아래 서랍을 닫고 위 서랍을 여는 과제이고, K10은 서랍을 닫고 검은 그릇을 놓는 과제다. 각 조건에서 50가지 초기 상태마다 세 가지 policy sampling seed를 써서 150회 rollout을 평가했다. LIBERO의 DP 실험에는 학습 시연 45개와 검증 시연 5개를 사용했다. [§4.1, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5)

| 시뮬레이션 과제 | ImageNet DP, RGB → CIVI | DINO DP, RGB → CIVI | π₀, RGB → CIVI |
| --- | --- | --- | --- |
| Weight Sort, 200개 장면 | 7.0 → 36.5% | 35.5 → 45.0% | 44.5 → 79.0% |
| LIBERO-FT K4, 150회 | 43.33 → 77.33% | 69.33 → 87.33% | 68.00 → 79.33% |
| LIBERO-FT K10, 150회 | 93.33 → 94.00% | 98.67 → 98.00% | 94.67 → 94.00% |

Weight Sort에서 π₀의 성공률을 장면 수로 환산하면 200개 중 89개에서 158개로 늘었다. 34.5%p 차이를 읽을 때는 원본 RGB 조건이 LoRA 27,500 step, CIVI 조건이 20,000 step의 checkpoint였다는 점도 고려해야 한다. 같은 표에서 wrench를 별도 입력으로 받은 ImageNet DP는 5.0%, 접촉을 고려해 학습한 teacher는 73.5%였다. 물리 신호가 동일한 이름으로 입력에 포함돼도 그것을 읽는 모델 설계에 따라 서로 다른 결과가 나올 수 있다. 이 행들은 설계가 다른 완성 모델의 비교다. K10에서는 세 RGB policy가 이미 93% 이상 성공했고, 렌더링 후 변화는 어느 방향으로도 0.67%p 이내였다. 하중으로 분류하는 과제에서 나타난 개선폭을 높은 성공률의 서랍 과제에 그대로 기대하기는 어렵다. [Table 1 및 §4.2, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

### 실물에서 도구가 닿은 뒤 무엇을 성공으로 셌나

실물 xArm에서는 전용 force/torque 센서를 추가하는 대신, NEXT로 로봇 자체의 관절 상태에서 외부 토크를 추정했다. 세 과제 각각에서 π₀와 DP가 하나의 이전 버전 renderer를 동결해 공유했다. 과제별 시연은 45개였고 보드 닦기와 오이 껍질 벗기기는 세 가지 작업 높이를 포함했다. 평가는 각 policy와 과제 조합마다 20회씩 했다. Fig. 4의 Open Switch에서는 RGB와 CIVI 예시 모두 도구가 차단기에 도달한다. 마지막 프레임의 빨간 원 안에는 끝까지 전환되지 않은 차단기가, 녹색 원 안에는 완전히 전환된 차단기가 보인다. 이 과제에서는 접촉을 만들어도 차단기를 끝까지 움직이지 못하면 실패다. Wipe Board는 표적 자국을 모두 지워야 하고, Peel Cucumber는 껍질을 벗긴 구간이 8 cm를 넘어야 성공으로 집계했다. [§4.1, p. 5](https://arxiv.org/pdf/2612.13510v1#page=5) · [Fig. 4와 Table 2, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

| 실물 xArm 과제 | π₀, RGB → CIVI | DP, RGB → CIVI | TA-VLA |
| --- | --- | --- | --- |
| Wipe Board | 11/20 → 14/20 | 4/20 → 10/20 | 12/20 |
| Peel Cucumber | 12/20 → 16/20 | 6/20 → 9/20 | 15/20 |
| Open Switch | 8/20 → 13/20 | 4/20 → 6/20 | 11/20 |

개선폭이 가장 컸던 과제는 policy마다 달랐다. π₀는 차단기를 끝까지 전환한 시도가 다섯 번 늘었고, DP는 자국을 전부 닦아 낸 시도가 여섯 번 늘었다. 반올림 전의 성공 횟수로 계산한 세 과제 평균 개선폭은 π₀에서 20.0%p, DP에서 18.3%p다. 비교군인 TA-VLA의 평균 성공률 63.3%는 CIVI를 쓴 DP와 π₀의 평균 사이에 있다. 여기서 확인한 재사용 범위는 **같은 과제에서** 동결한 joint-torque renderer를 두 policy가 공유하는 경우다. 보드에서 학습한 renderer를 오이나 스위치에 바로 썼을 때의 성능은 이 표에서 알 수 없다. [Table 2 및 §4.3, p. 6](https://arxiv.org/pdf/2612.13510v1#page=6)

{% assign physical = page.figures[2] %}{% include paper-figure.html figure=physical lang="ko" %}

### Feature 값이 맞는 것과 하중 변화에 반응하는 것을 따로 재면

Weight Sort에서 어느 두 이력을 넣어도 feature가 전혀 변하지 않는다고 가정하면, teacher 반응에 대한 검증 MSE는 0.09286이다. 선택된 176번째 epoch의 renderer에서는 전체 256차원 context에서 이 오차가 0.02345로 줄었다. 저자들은 별도로 오이 시연에서 **관절 토크의 변화**를 잘 전달하는 학습 목표가 무엇인지 오프라인으로 비교했다. 다섯 방법이 같은 renderer에서 출발했고 teacher, 접촉 스위치, sample 순서, 학습 예산도 같았다. 37개 episode의 1,088구간을 써서 816 step 동안 RGB branch를 학습했다. 평가에는 분리해 둔 3개 episode의 303구간을 사용했다. 각 구간에는 다른 평가 episode에서 스위치 패턴을 맞춘 대체 이력 세 개를 붙였다. 이 실험에서는 공통의 동결 encoder로 256차원 token을 32차원 latent로 읽어 비교했다. [§4.4, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7)

두 이력 각각에서 teacher의 latent mean을 맞추는 Paired means가 절대적인 평균값 오차에서는 MSE 1.101로 가장 좋았다. 두 이력 사이의 변화량을 맞추는 Response matching은 정규화한 반응 오차가 0.987로 가장 낮고 방향 cosine은 0.229로 가장 높았다. 같은 두 척도에서 Paired means는 0.994와 0.187이었다. 아무 반응도 없는 student의 정규화 오차가 1이므로, 0.987은 그 기준을 소폭 앞선 값이다. 하나의 feature가 어디에 놓였는지를 재는지, 이력을 바꿨을 때 어느 방향으로 이동하는지를 재는지에 따라 가장 좋은 방법이 달라진다. 이 비교는 하나의 학습 seed로 기존 오이 시연을 분석한 결과다. 다섯 loss마다 로봇을 다시 학습해 8 cm 조건의 성공률을 비교한 수치는 Table 2에 없다. [§4.4, p. 7](https://arxiv.org/pdf/2612.13510v1#page=7) · [Fig. 6b–d, p. 8](https://arxiv.org/pdf/2612.13510v1#page=8)

{% assign objectives = page.figures[3] %}{% include paper-figure.html figure=objectives lang="ko" %}

## 추가 분석

하중 이력을 짝짓는 절차는 접촉 표현을 검증하는 방법으로 다른 연구에도 가져갈 만하다. 보이는 장면과 접촉 여부를 고정한 채 하중만 바꿨을 때, 시연 행동으로 학습한 teacher가 예측한 방향으로 visual feature가 움직이는지 검사할 수 있다. 과제와 로봇을 넘는 재사용, 토크 추정 정확도와 접촉 단계 예측이 성능에 미치는 영향은 저자들이 후속 질문으로 남겼다. [§5, p. 8](https://arxiv.org/pdf/2612.13510v1#page=8)

**확인 제안.** Peel Cucumber에서 초기값이 같은 renderer 두 개를 각각 Paired means와 Response matching으로 학습한 뒤, 같은 downstream policy를 같은 step 수로 학습시키고 동일한 작업 높이에서 실행해 볼 수 있다. 검증 구간의 feature 반응 오차와 8 cm를 넘게 껍질을 벗긴 시도의 비율을 함께 재면, 오프라인 차이가 실제 껍질 벗기기까지 이어지는지 판단할 수 있다.

### 관련 논문

- [SeeingTouch가 손끝 접촉을 카메라로 볼 수 있게 만드는 방법](/paper/p/2612.06044/)
- [THING이 고정된 정책에 전달할 시각 토큰으로 촉각을 바꾸는 방식](/paper/p/2612.09138/)
