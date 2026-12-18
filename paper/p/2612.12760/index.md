---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ViTacDex: Visuo-Tactile Policy Learning for Dexterous In-hand Object Reorientation'
description: "ViTacDex uses touch when a wrist camera loses track of a rotating object. A robot hand reached 2.81 cube orientations in 20 seconds on average versus 1.69 without touch."
paper_id: arxiv:2612.12760
permalink: /paper/p/2612.12760/
comment_id: paper-2612.12760
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Max Yang
- Wenhao He
- Chenghua Lu
- Yijiong Lin
- David A. W. Barton
- Nathan F. Lepora
affiliations:
- University of Bristol
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12760v1
aliases:
- ViTacDex
resource_links:
- label: Project
  url: https://he-relier.github.io/ViTacDex/
summary: ViTacDex keeps dexterous fingers turning an object through interruptions in wrist-camera pose tracking. On hardware, adding touch to vision and proprioception raised the cube’s mean goals from 1.69 to 2.81 in 20 seconds and prolonged grasp time on a thin box, for which both policies reached 1.75 goals.
summary_ko: ViTacDex는 손목 카메라의 자세 추적이 끊겨도 손끝 접촉과 관절 상태를 읽으며 물체를 돌린다. 실물 Rubik’s cube는 시각·관절 관측에 촉각을 더하자 20초 동안 달성한 평균 목표 수가 1.69개에서 2.81개로 늘었고, 얇은 상자는 달성한 목표가 1.75개로 같아도 손안에 머무는 시간이 길어졌다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.tactile-sensing
- transfer.sim-to-real
- contribution.method
- transfer.distillation
- artifact.policy
featured_tags:
- topic.dexterous-manipulation
- topic.tactile-sensing
- transfer.sim-to-real
- contribution.method
conditions:
- label: Allegro hardware rotation under varying observability
  source: Fig. 3, Table III, Appendix G
  tags:
  - evalenv.real-robot
  - eefmodel.allegro-hand
  - morphology.four-finger
  - task.in-hand-rotation
  - modality.depth
  - modality.proprioception
  - object.occlusion
  - scenario.in-hand
  - metric.task-score
  sensors:
  - - site.fingertip
    - sensormodel.digitac
    - sensor.optical-tactile
    - modality.touch
    - origin.measured
    - signal.tactile-rgb
  - - site.fingertip
    - signal.contact-pose
    - origin.estimated
    - use.policy-input
  - - site.wrist
    - modality.rgb-d
    - cameraview.wrist-camera
    - origin.measured
    - use.policy-input
- label: Isaac Gym privileged teacher and observable student
  source: Figs. 2, 6, Tables I–II
  tags:
  - evalenv.simulation
  - eefmodel.allegro-hand
  - task.in-hand-rotation
  - trainstage.pretraining
  - transfer.distillation
  - ablation.without-touch
  - ablation.with-touch
  - object.occlusion
figures:
- image: /paper/p/2612.12760/images/figure-2.webp
  alt:
    en: Teacher and student training diagram with object and contact features above, point clouds and a hand-state history below, and auxiliary pose and success outputs.
    ko: 위쪽에는 물체 참값과 접촉을 받는 teacher, 아래쪽에는 point cloud와 손 상태 이력을 받는 student와 보조 자세·성공 출력이 있다.
  caption:
    en: Trace the dotted supervision paths from the privileged teacher to the student. The student learns both a control action and a representation from which it can estimate rotation progress.
    ko: Teacher의 특권 정보가 만드는 표현과 행동이 점선을 따라 student의 학습 목표가 된다. Student의 표현에서는 회전 진행 정도도 추정한다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.12760v1#page=4
- image: /paper/p/2612.12760/images/figure-3.webp
  alt:
    en: Wrist RGB-D splits into pose tracking and depth projection. Fingertip images go through contact regressors. The multimodal encoder feeds the policy and state estimator on the Allegro hand.
    ko: 손목 RGB-D는 자세 추적과 depth 투영으로 갈라지고 손끝 영상은 접촉 추정기를 거친다. 통합한 특징이 Allegro의 policy와 상태 추정기로 이어진다.
  caption:
    en: Panel A gives the wrist camera two paths into the controller. Depth can still supply visible geometry during a tracking failure. Follow the fingertip features from B into C to see what reaches the action and state heads.
    ko: A에서 손목 카메라 입력이 두 갈래로 나뉜다. 자세 추적을 놓쳐도 depth에서 보이는 형상은 남을 수 있다. B의 손끝 특징을 C까지 따라가면 행동과 상태 추정에 어떤 정보가 쓰이는지 볼 수 있다.
  locator: Figure 3
  source: https://arxiv.org/pdf/2612.12760v1#page=7
- image: /paper/p/2612.12760/images/figure-8.webp
  alt:
    en: Time sequences of a cube and thin box in opposite hand orientations, palm-down rotation during visual disturbance, and symmetric and transparent objects shown alongside input meshes.
    ko: 서로 반대 방향을 향한 손의 큐브·얇은 상자 회전, 시야를 가린 실험, 입력 mesh와 나란히 제시한 대칭·투명 물체의 시간 순서별 사진이다.
  caption:
    en: Read each sequence from left to right. A shows the palm-down cube and palm-up thin box. B changes the view, and C changes what can be tracked. The cylinder at lower left represents the transparent object's approximate mesh.
    ko: 각 행을 왼쪽에서 오른쪽으로 읽는다. A는 손바닥이 아래를 향한 큐브와 위를 향한 얇은 상자, B는 시야를 교란한 경우다. C의 왼쪽 아래 원통은 투명 물체의 치수를 맞춘 근사 mesh다.
  locator: Figure 8
  source: https://arxiv.org/pdf/2612.12760v1#page=11
---

## At a Glance

- **Problem.** A wrist camera can lose sight of an object behind the fingers. Even a clear depth image can leave a requested rotation ambiguous when the object is symmetric.
- **Contribution.** ViTacDex trains a four-finger hand to turn an object about a specified axis through a specified angle, hold the result and pursue the next target.
- **Novelty.** A student imitates a simulated teacher using the visible point cloud, a history that records the age of the last valid pose, and calibrated fingertip contact features.
- **Evidence.** On a physical Rubik’s cube, adding touch to vision and proprioception raised the mean number of goals reached in 20 seconds from 1.69 to 2.81. On a thin box, both policies reached 1.75.
- **Limitation.** The authors show continued manipulation of transparent objects after pose tracking stops. Those sequences leave the final angular error unmeasured.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Turning a transparent object after a single pose estimate

Consider the lower row of Figure 8C. The Allegro hand points down, and the object is transparent enough to make accurate mesh reconstruction difficult. The authors give the policy a cylinder with matching dimensions and register the object pose once at the start. They then request a rotation about a given axis and deliberately withhold every subsequent pose update. For an initial orientation `R₀` and a requested relative rotation `R_rel`, the desired orientation is `R_target = R_rel R₀`. The policy gets the relative rotation command as well as a cloud representing the object at the goal. A cylinder rotated around its long axis can have the same visible shape at the start and end. The command still specifies which way to turn and how far. [Task definition, §§III-A–B](https://arxiv.org/pdf/2612.12760v1#page=4) · [Transparent-object trial, Fig. 8C](https://arxiv.org/pdf/2612.12760v1#page=11)

At the next control step, the last accepted pose is still in memory. Its availability flag now marks it as stale, and its age grows with elapsed time. The wrist camera has a second path into the policy. Any useful depth samples can still describe the relative positions of the fingers and visible surfaces. The hand also knows its joint configuration and which fingertips carry load. From these inputs the policy issues the next set of joint targets, then reads the sensors again 50 milliseconds later. This is how the hand can keep turning the object after registration. The frames show movement under the commanded rotation. Figure 8C supplies neither an independent orientation trace nor a per-trial angular error for that transparent object. [Vision and deployment, §§III-B–C](https://arxiv.org/pdf/2612.12760v1#page=6) · [Fig. 8 and §V-C](https://arxiv.org/pdf/2612.12760v1#page=11)

### What reaches the policy and the motors

A RealSense D405 on the wrist supplies RGB-D frames. The system projects depth pixels into 3D, removes points outside the working distance, samples 500 points and transforms them into the policy frame. Four modified DigiTac sensors provide a different observation. Each has a camera looking at a compliant fingertip surface. To calibrate one tip, the authors put it on a UR5 arm and tap and shear it against a flat stimulus mounted on an ATI force/torque sensor. Robot pose labels the two contact angles. The ATI supplies three force components for each corresponding image. A separate convolutional regressor for each tip learns from resized grayscale images of those controlled contacts. On the deployed hand, the policy receives two contact angles, the magnitude of the estimated force vector and a contact flag per finger. The flag uses both image similarity to an unloaded reference and a predicted-force threshold. The ATI measurements belong to the calibration rig. [Fig. 3 and §IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [Observation dimensions, Table IV](https://arxiv.org/pdf/2612.12760v1#page=14)

In simulation the same features come directly from rigid-body contact. The direction from the sensor origin to the contact point gives the two angles, and the length of the contact-force vector gives the load. Smoothing, clipping and observation noise approximate the response of a soft tip. This shared input format lets a policy trained on simulated manipulation use the physical finger regressors on the robot without rendering tactile images during policy training. [Simulated touch, §III-B](https://arxiv.org/pdf/2612.12760v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.12760v1#page=15)

{% assign hardware_figure = page.figures[1] %}
{% include paper-figure.html figure=hardware_figure lang="en" %}

Separate PointNet encoders compress the observed scene cloud and the goal-object cloud. A temporal transformer reads 30 steps of proprioception, touch and available pose information. These two paths let the policy relate what is visible now to how a contact has changed while a finger moved. A multimodal transformer combines the histories and geometry into a 128-dimensional representation. The actor uses that representation with hand observations, including current and target joint positions and the previous action. Each output has 16 components, one joint-position increment per joint, bounded to ±0.035 radians. The UR5 carries the four-finger hand in the prescribed orientation. The hand controller smooths the increment and adds it to the previous target. The policy sends targets at 20 Hz, while a 333 Hz joint PD controller produces torque. Two additional output heads estimate rotation since the last accepted pose and the probability that the goal has been reached. They give the controller a way to assess progress if tracking fails near the goal. [Action space, §III-A](https://arxiv.org/pdf/2612.12760v1#page=4) · [§IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [Appendix D, Table VII](https://arxiv.org/pdf/2612.12760v1#page=16)

For an ordinary temporary occlusion, the system can recover a live pose. FoundationPose refines a candidate from each RGB-D frame at 20 Hz. If its score exceeds the object's rejection threshold, the pose becomes unavailable. Recovery runs at 5 Hz. SAM2 tracks an object mask, and the system uses the masked depth to generate and score candidates. A mask score of at most 0.9 or insufficient depth leaves it without a candidate. Even a selected recovery candidate must pass a subsequent tracking update before the controller receives a fresh pose and resets its age. The object-specific rejection rule therefore determines exactly when global feedback resumes. [Tracking and recovery, Appendix E, Algorithm 1](https://arxiv.org/pdf/2612.12760v1#page=17)

### How the student learns to act through missing observations

The simulation set contains 227 training objects and 45 held-out objects. Isaac Gym supplies a teacher with the true pose, object mass, a 100-point geometry sample and contact information, including forces on hand parts outside the fingertips. The authors first search for initial precision grasps that still support the object as gravity changes through the six principal directions of the hand over six seconds. A retained grasp must include the thumb and at least two other fingertips, avoid contact on other links, and satisfy stability and distance criteria. During training, an initial grasp that fails can be replaced by one recorded at a successful goal. This gives the teacher practice with grasps from which another turn is feasible. [Grasp generation, §III-A](https://arxiv.org/pdf/2612.12760v1#page=5) · [Table V](https://arxiv.org/pdf/2612.12760v1#page=14) · [Object split, Appendix F](https://arxiv.org/pdf/2612.12760v1#page=17)

The teacher learns by reinforcement. Six virtual keypoints lie 5 cm from the object origin along its positive and negative axes. Their mean distance to the corresponding target keypoints measures pose error even for a geometrically symmetric object in the simulator. The goal reward encourages reducing that distance. The task calls for a stable one-second hold at the goal, while other reward terms favor fingertip contacts and penalize undesirable contacts and excessive control effort. Thus a finger can reposition while the other fingers support the object, but a rapid spin followed by a drop ends the attempt. [Reward and hold condition, Appendix B](https://arxiv.org/pdf/2612.12760v1#page=14)

During distillation the teacher is frozen. The student starts with freshly initialized observation encoders and a copy of the teacher’s policy network, then trains both its encoders and its policy. Its fused representation is supervised against the teacher's latent vector by mean squared error. The action loss encourages the student distribution to assign high likelihood to the teacher's action. Simulation also supplies the true rotation since the last visible pose and a binary label computed from the goal-keypoint tolerance. The auxiliary heads learn these with a confidence-weighted geodesic rotation loss and binary cross-entropy. Figure 2 draws a temporal convolution encoder and a squared action error. Section III-B and Appendix D specify the temporal transformer and negative log-likelihood described here. To practice partial observation, the authors render fixed distractor geometry around the grasp, perturb the camera and point samples, and independently introduce pose noise, delay and intervals without updates. The true simulated state remains available for supervision throughout. [Student training, §III-B](https://arxiv.org/pdf/2612.12760v1#page=6) · [Appendices C–D](https://arxiv.org/pdf/2612.12760v1#page=15)

## Evidence

### Losing a pose estimate and losing the view

Table II tests students trained with different input sets on the authors’ simulated reorientation task. All four have proprioception. The authors restrict the requested relative angles to 0–90° for these severe sensing conditions. In the first condition there is no object pose, but the scene cloud is available. In the second, the hand–object interaction also disappears from the camera view. The table measures successive targets reached per episode over a horizon of 400 control steps, about 20 seconds. [Metrics, §IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [Table II and §V-B](https://arxiv.org/pdf/2612.12760v1#page=9)

| Student input in addition to proprioception | No object pose, cloud available | No object pose, interaction occluded |
| --- | ---: | ---: |
| None | 1.24 | 1.24 |
| Touch | 3.18 | 3.18 |
| Vision | 3.73 | 1.15 |
| Vision and touch | 4.42 | 3.15 |

Removing pose alone leaves the combined student enough spatial information to reach 4.42 goals, compared with 3.18 for the tactile student. When the interaction also disappears from the camera view, the respective counts converge to 3.15 and 3.18. The vision student then scores close to proprioception alone. These are comparisons among separately trained input configurations. They establish how much performance remains under each visibility condition. The teacher ablation in Table I answers a different question about training access. On held-out long objects, the teacher reaches 0.86 goals with neither privileged shape nor privileged contact, 2.22 with either alone and 2.84 when granted both. [Tables I–II](https://arxiv.org/pdf/2612.12760v1#page=9)

### Why longer grasps and more completed turns can diverge

On the physical Allegro hand, the authors test ten objects, palm-up and palm-down postures, and rotations about coordinate axes and random axes. The quantitative scene is free of added visual distractors, although the fingers can occlude the object. Cumulative Success Average (CSA) counts successive goals reached in an episode. Time to Terminate (TTT) measures seconds until the object gets stuck or falls, capped by the 20-second episode. The object count comes from the ten names in Table III and the protocol in §V-C. The shorter system description in §IV mentions eight. Selected means appear below. For cube CSA the table prints 1.69 ± 0.8 and 2.81 ± 0.9. It leaves the meaning of the ± term and the number of hardware repeats per object and input configuration unspecified. [Hardware protocol and Table III](https://arxiv.org/pdf/2612.12760v1#page=10)

| Physical object | CSA, vision → vision and touch | TTT in seconds, vision → vision and touch |
| --- | ---: | ---: |
| Rubik’s cube | 1.69 → 2.81 | 13.2 → 20.0 |
| Thin box | 1.75 → 1.75 | 15.7 → 20.0 |
| Container | 3.69 → 3.38 | 19.5 → 20.0 |
| Long box | 0.50 → 0.88 | 14.6 → 19.9 |

On the cube, both outcomes improve. On the thin box, adding touch extends the mean time in hand by 4.3 seconds with the same number of completed goals. The container lasts almost to the time limit under either policy, and the vision student reaches more goals. These cases show why grasp survival and goal attainment need separate measurements. Figure 8A illustrates a palm-down cube and palm-up thin box. Figure 8B adds clutter, a partial obstruction and intermittent complete blockage in separate demonstrations. Figure 8C shows the symmetric and transparent objects with tracking withheld. The hardware table reports the quantitative experiment in the clear scene, so its scores cannot quantify the effect of those added disturbances. [§V-C and Fig. 7](https://arxiv.org/pdf/2612.12760v1#page=10) · [Fig. 8](https://arxiv.org/pdf/2612.12760v1#page=11)

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

The transferable design is the age attached to each retained pose. Together with a separate depth path and local contact measurements, this gives a policy information about which parts of its observation are still current. The authors identify flat and elongated objects as particularly sensitive to fast grasp changes and the remaining sim-to-real gap. Their project page provides hardware videos. On 9 December 2026 it listed no executable policy or weights for reproducing them. [§VI](https://arxiv.org/pdf/2612.12760v1#page=12) · [Author project page](https://he-relier.github.io/ViTacDex/)

**Proposed check.** Repeat a fixed set of objects, grasps and rotation commands with fresh pose, missing pose and full occlusion. Within each condition, intervene on fingertip feedback and use an independent pose reference to score angular error alongside completed goals and drops. This would test whether touch mainly prolongs support or also improves the final orientation.

### Related Papers

- [When REUSE changes a grasp to match an object’s intended use](/paper/p/2612.16579/)
- [How REVEAL rotates an object to inspect a hidden side](/paper/p/2612.16866/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 손가락이 물체를 가리면 손목 카메라가 pose tracking을 놓친다. 시야가 열려 있어도 대칭 물체는 회전 전후의 형상이 같아서 depth 영상만으로는 목표 방향을 정하기 어렵다.
- **기여.** 네 손가락으로 물체를 놓치지 않으면서 지정된 축과 각도만큼 돌리고, 그 자세를 유지한 뒤 다음 목표로 이어가는 policy를 학습했다.
- **핵심 설계.** 시뮬레이터에서 정확한 물체 상태를 보는 teacher를 학습시킨다. Student는 현재 보이는 point cloud, 마지막으로 확인한 자세와 그 뒤 흐른 시간, 손끝을 보정해 얻은 접촉 특징으로 teacher의 행동을 모방한다.
- **검증.** 실물 Rubik’s cube에서 시각·관절 관측에 촉각을 더하자 20초 동안 달성한 평균 목표 수가 1.69개에서 2.81개로 늘었다. 얇은 상자는 두 조건 모두 1.75개였다.
- **한계.** 투명 물체는 자세 추적을 멈춘 뒤에도 손안에서 돌아가는 모습을 보였다. 이 시연에서 최종 자세가 목표와 몇 도 차이였는지는 보고하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 처음 자세를 한 번만 보고 투명 물체를 돌리는 과정

Figure 8C 맨 아래 행을 보면 손바닥이 아래를 향하고 손끝 사이에 투명한 물체가 들려 있다. 투명 표면은 정확한 3D mesh를 복원하기 어려워 저자들은 치수가 같은 원통으로 형상을 근사했다. 시작할 때만 물체 자세를 정합하고, 주어진 축 주위로 지정한 각도만큼 돌리라는 명령을 내린 뒤에는 자세를 한 번도 갱신하지 않았다. 여기서 **회전 명령**과 **현재 자세 측정**은 역할이 다르다. 시작 방향을 `R₀`, 요청한 상대 회전을 `R_rel`로 두면 목표 방향은 `R_target = R_rel R₀`이다. Policy에는 상대 회전 명령과 물체를 목표 자세에 둔 point cloud가 함께 주어진다. 원통을 긴 축 주위로 돌리면 시작과 끝의 겉모양이 같아도 어느 쪽으로 얼마나 돌릴지는 명령에 남아 있다. [과제 정의, §§III-A–B](https://arxiv.org/pdf/2612.12760v1#page=4) · [투명 물체 시연, Fig. 8C](https://arxiv.org/pdf/2612.12760v1#page=11)

다음 제어 주기에도 마지막으로 확인한 자세가 메모리에 남는다. 새 관측이 없다는 flag와 마지막 갱신 뒤 경과 시간이 같이 들어가므로 처음 잰 자세를 방금 확인한 값과 구별할 수 있다. 손목 카메라의 depth를 point cloud로 보내는 경로도 열려 있다. 깊이가 유효한 부분에서는 손가락과 표면이 서로 어디에 있는지 읽을 수 있다. 여기에 관절 배치와 각 손끝에 걸린 하중을 결합해 다음 관절 목표를 내고, 50 ms 뒤에 손과 센서를 다시 읽는다. 이후의 외부 자세 갱신을 끈 상태에서도 이 과정이 반복된다. 공개된 프레임에서는 회전 명령을 받은 손이 물체를 움직이는 모습까지 확인할 수 있다. 이 투명 물체를 따로 계측한 자세 궤적이나 시행별 최종 각도 오차는 제시하지 않았다. [시각 관측과 실물 실행, §§III-B–C](https://arxiv.org/pdf/2612.12760v1#page=6) · [Fig. 8과 §V-C](https://arxiv.org/pdf/2612.12760v1#page=11)

### 네 손끝의 영상에서 16개 관절 명령까지

손목의 RealSense D405는 RGB-D 영상을 보낸다. Depth 픽셀을 공간으로 역투영하고 작업 거리 밖의 점을 거른 다음 500점을 뽑아 policy 좌표계로 옮긴다. 네 손끝에는 부드러운 표면을 내부 카메라로 보는 개조형 DigiTac이 하나씩 달려 있다. 이 영상에서 접촉 정보를 읽으려면 먼저 센서별 보정이 필요하다. 저자들은 각 센서를 UR5에 장착해 ATI force/torque sensor를 받친 평면에 누르고 옆으로 밀었다. 각 영상의 접촉각 두 개는 로봇 자세에서, 힘의 세 축 성분은 ATI의 측정값에서 얻었다. 이 보정 자료로 손끝마다 별도의 CNN을 학습해, 크기를 맞춘 회색조 영상에서 각도와 힘을 회귀한다. 실제 손에서 policy에 들어가는 값은 손끝별 접촉각 두 개, 추정한 힘 벡터의 크기, 접촉 여부다. 접촉 여부는 무부하 기준 영상과의 구조적 유사도와 추정 힘의 역치를 함께 써서 결정한다. ATI가 힘을 재는 단계는 보정 자료를 만드는 실험이다. [Fig. 3과 §IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [관측 차원, Table IV](https://arxiv.org/pdf/2612.12760v1#page=14)

시뮬레이션에서는 강체 접촉 계산으로 같은 형식의 값을 만든다. 센서 원점에서 접촉점으로 향하는 방향을 두 각도로 바꾸고 접촉력 벡터의 크기를 하중으로 삼는다. 값의 범위를 제한하고 평활화와 잡음을 적용해 부드러운 손끝의 응답에 가깝게 만든다. 이처럼 실물과 시뮬레이션의 입력 표현을 맞춰 두면, 촉각 영상을 렌더링하지 않고도 시뮬레이션에서 조작 policy를 학습해 실물 손끝의 추정값으로 구동할 수 있다. [시뮬레이션 촉각, §III-B](https://arxiv.org/pdf/2612.12760v1#page=5) · [부록 C](https://arxiv.org/pdf/2612.12760v1#page=15)

{% assign hardware_figure = page.figures[1] %}
{% include paper-figure.html figure=hardware_figure lang="ko" %}

눈앞의 장면과 목표 자세의 물체 point cloud는 각기 다른 PointNet을 통과한다. Temporal transformer는 최근 30단계의 관절 상태·촉각·부분 자세 관측을 읽는다. 손가락이 움직이는 동안 접촉 위치와 하중이 어떻게 달라졌는지를 현재 카메라에 보이는 형상에 대응시킬 수 있다. 두 경로를 multimodal transformer에서 합친 결과가 128차원 표현이다. Actor는 이 표현과 현재·목표 관절 위치, 바로 앞 행동 등의 손 상태를 받아 한 관절에 하나씩 16개의 위치 증분을 낸다. 관절당 한 번에 움직일 수 있는 범위는 ±0.035 rad이다. UR5는 네 손가락 핸드가 실험에서 정한 방향을 향하도록 받친다. 손의 controller는 관절 증분을 평활화해 이전 목표 위치에 더하며, 20 Hz로 갱신한 관절 목표는 333 Hz로 동작하는 관절 PD controller가 토크로 바꾼다. 같은 표현에서 별도의 두 출력도 계산한다. 하나는 마지막 관측 뒤 물체가 돌아간 양이고, 다른 하나는 목표에 도달했을 가능성이다. 목표 가까이에서 추적을 놓치면 이 추정값이 회전의 진행 정도를 판단할 근거가 된다. [행동 공간, §III-A](https://arxiv.org/pdf/2612.12760v1#page=4) · [§IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [부록 D, Table VII](https://arxiv.org/pdf/2612.12760v1#page=16)

일시적으로 가려진 물체는 다시 시야에 들어왔을 때 자세를 복구할 수 있다. 평소에는 FoundationPose가 20 Hz로 RGB-D 프레임에서 후보 자세를 갱신한다. 점수가 그 물체에 정한 기각 기준을 넘으면 해당 자세를 사용 불가로 표시하고 5 Hz로 재정합을 시도한다. SAM2로 추적한 물체 mask와 그 영역의 depth에서 새 후보들을 만든다. Mask 점수가 0.9 이하이거나 유효한 depth가 부족하면 후보를 만들 수 없다. 복구 단계에서 고른 후보도 바로 policy에 보내지는 않는다. 다음 tracking update가 복구 기준을 통과해야 새 관측을 전달하고 경과 시간을 0으로 되돌린다. 이때부터 손끝 접촉과 함께 물체의 전체 방향도 다시 참고할 수 있다. [자세 기각과 복구, 부록 E, Algorithm 1](https://arxiv.org/pdf/2612.12760v1#page=17)

### 가려진 동안의 행동은 어떻게 학습하는가

시뮬레이션 물체 272개 중 227개를 학습에, 나머지 45개를 별도 평가에 썼다. Isaac Gym에서 teacher는 물체의 참 자세와 질량, 형상을 나타내는 100개 점, 손끝 밖의 링크에 생긴 힘을 포함한 접촉 정보를 읽는다. 먼저 손가락 끝으로만 물체를 받칠 수 있는 시작 자세를 모은다. 6초 동안 중력을 손 좌표계의 양·음의 세 축, 총 여섯 방향으로 차례로 바꾼다. 엄지와 다른 손끝 최소 두 개가 닿고 손끝 밖의 링크는 닿지 않아야 하며, 거리와 안정성 조건도 만족해야 시작 자세로 남는다. 고정된 파지를 유지하는 일과 그 상태에서 회전을 시작하는 일은 난도가 다르다. 저자들은 학습 도중 실패한 시작 파지를, 앞선 회전 목표에 성공했을 때의 파지로 교체해 다음 회전까지 이어갈 수 있는 자세를 축적했다. [초기 파지 생성, §III-A](https://arxiv.org/pdf/2612.12760v1#page=5) · [Table V](https://arxiv.org/pdf/2612.12760v1#page=14) · [물체 구성, 부록 F](https://arxiv.org/pdf/2612.12760v1#page=17)

Teacher는 reinforcement learning으로 학습한다. 물체 좌표계의 각 축을 따라 원점에서 양·음 방향으로 5 cm씩 떨어진 곳에 가상 keypoint 여섯 개를 둔다. 여섯 점이 각각 목표 자세의 대응점에서 얼마나 떨어져 있는지 평균을 내면 pose error가 된다. 시뮬레이터는 물체의 참 방향을 알기 때문에 겉모양이 대칭이어도 대응점을 추적할 수 있다. Goal reward는 이 거리를 줄이도록 유도하고, 과제의 완료 조건에는 목표 자세에서 1초간 안정적으로 파지를 유지하는 것도 들어간다. 다른 reward 항은 손끝 접촉을 장려하고 손끝 이외 부위의 접촉과 과도한 제어 비용을 벌점으로 준다. 손가락을 옮기는 동안 나머지 손가락으로 물체를 지탱하는 동작은 허용되지만, 빠르게 돌리다가 떨어뜨리면 그 시행이 끝난다. [Reward와 유지 조건, 부록 B](https://arxiv.org/pdf/2612.12760v1#page=14)

Distillation에서는 teacher의 가중치를 고정한다. Student의 관측 encoder는 처음부터 학습하고, policy network는 teacher의 가중치로 초기화한 뒤 encoder와 함께 갱신한다. 두 네트워크의 중간 표현은 mean squared error로 맞춘다. 행동에 대해서는 teacher가 낸 관절 증분이 student 행동 분포에서 높은 likelihood를 갖게 학습한다. 시뮬레이터는 마지막으로 물체가 보인 뒤 실제로 얼마나 회전했는지와, keypoint 오차가 허용 범위 안인지를 알려 준다. 보조 출력에는 각각 confidence를 반영한 회전의 geodesic loss와 binary cross-entropy를 적용한다. Figure 2의 도식에는 시간축 encoder가 TConv, 행동 오차가 제곱 오차로 적혀 있다. 본문 §III-B와 부록 D의 학습 명세는 temporal transformer와 negative log-likelihood를 사용한다. 학습 때는 파지 주변에 시행 내내 같은 위치에 놓인 방해물을 렌더링하고 카메라 위치와 point cloud에도 오차를 준다. 별도로 자세 측정에 잡음과 지연을 주거나 일정 시간 갱신을 끊는다. Student가 관측을 놓친 동안에도 참 상태는 supervision으로 쓸 수 있다. [Student 학습, §III-B](https://arxiv.org/pdf/2612.12760v1#page=6) · [부록 C–D](https://arxiv.org/pdf/2612.12760v1#page=15)

## 검증 결과

### 물체 자세만 사라질 때와 손안 전체가 가려질 때

Table II는 저자들이 구성한 손안 회전 과제에서 입력을 달리해 학습한 student 네 개를 비교한다. 모두 관절 등 proprioception을 받으며, 이 실험에서는 어려운 시야 조건을 고려해 명령할 상대 회전각을 0–90°로 제한했다. 첫 조건에서는 물체 자세를 전혀 주지 않되 장면의 point cloud는 제공한다. 두 번째 조건에서는 손과 물체가 맞닿은 장면까지 카메라에서 가린다. 수치는 한 에피소드, 즉 최대 400 제어 단계(약 20초) 동안 연속해서 달성한 평균 목표 수다. [평가 지표, §IV](https://arxiv.org/pdf/2612.12760v1#page=7) · [Table II와 §V-B](https://arxiv.org/pdf/2612.12760v1#page=9)

| Proprioception에 더한 입력 | 자세 없음, 장면 point cloud 사용 | 자세 없음, 손과 물체도 가림 |
| --- | ---: | ---: |
| 추가 입력 없음 | 1.24 | 1.24 |
| 촉각 | 3.18 | 3.18 |
| 시각 | 3.73 | 1.15 |
| 시각과 촉각 | 4.42 | 3.15 |

자세만 끊었을 때는 남은 장면 정보 덕분에 시각과 촉각을 함께 쓴 student가 4.42개, 촉각 student가 3.18개의 목표에 도달했다. 손과 물체까지 카메라에서 가리면 두 값은 각각 3.15개와 3.18개로 가까워진다. 시각 student도 이때는 proprioception만 준 조건과 비슷해졌다. 각 행은 해당 입력 조합으로 따로 학습한 policy이므로, 이 비교가 보여 주는 것은 각 시야 조건에서 유지되는 성능이다. Table I에서는 학습 때 teacher에게 어떤 정보를 줄지를 바꿨다. 별도 평가용 긴 물체에서 privileged shape와 contact를 모두 뺀 teacher는 0.86개, 둘 중 하나만 쓴 teacher는 각각 2.22개, 둘 다 쓴 teacher는 2.84개를 달성했다. [Tables I–II](https://arxiv.org/pdf/2612.12760v1#page=9)

### 오래 쥐고 있는 것과 회전을 끝낸 횟수

실물 정량 실험은 Allegro로 물체 10개를 돌린 결과다. 손바닥이 위·아래를 향하는 자세 모두에서 좌표축 방향 및 임의 방향의 축을 시험했다. 외부 방해물을 따로 놓지 않아도 겹쳐진 손가락이 물체를 가리는 일은 생긴다. Cumulative Success Average(CSA)는 시행당 연속으로 달성한 평균 목표 수다. Time to Terminate(TTT)는 물체가 끼어 동작이 멈추거나 손에서 떨어질 때까지의 시간이며 한 시행의 상한은 20초다. 물체 수는 §V-C와 Table III에 등장하는 이름 열 개를 기준으로 셌다. §IV의 시스템 소개에는 여덟 개로 적혀 있다. 아래는 표에서 골라 옮긴 평균값이다. 큐브의 CSA는 원표에 1.69 ± 0.8과 2.81 ± 0.9로 기재되어 있다. ±가 나타내는 통계량이나 물체·입력 조합별 실물 시행의 반복 횟수는 원문에 명시되지 않았다. [실물 평가 조건과 Table III](https://arxiv.org/pdf/2612.12760v1#page=10)

| 실물 물체 | CSA, 시각 → 시각·촉각 | TTT(초), 시각 → 시각·촉각 |
| --- | ---: | ---: |
| Rubik’s cube | 1.69 → 2.81 | 13.2 → 20.0 |
| 얇은 상자 | 1.75 → 1.75 | 15.7 → 20.0 |
| 용기 | 3.69 → 3.38 | 19.5 → 20.0 |
| 긴 상자 | 0.50 → 0.88 | 14.6 → 19.9 |

큐브는 두 지표가 함께 올랐다. 반면 얇은 상자는 촉각을 더하자 손안에 머문 시간이 평균 4.3초 늘었지만 끝까지 돌린 목표 수는 같았다. 용기는 두 policy 모두 거의 제한 시간까지 쥐고 있었고 완료 횟수는 시각 student 쪽이 높았다. 파지 유지와 목표 도달을 따로 세어야 이 차이가 보인다. Figure 8A에는 손바닥을 아래로 향한 큐브 회전과 위로 향한 얇은 상자 회전이 나온다. Figure 8B의 주변 물체에 의한 교란, 부분 가림, 간헐적으로 시야 전체를 가리는 상황은 각각 별도로 촬영한 시연이다. Figure 8C에서는 대칭·투명 물체의 자세 추적을 끈다. Table III의 수치는 외부 방해물이 없는 정량 평가에 해당하므로, 가림을 추가했을 때 목표 수가 얼마나 변했는지는 이 표에서 알 수 없다. [§V-C와 Fig. 7](https://arxiv.org/pdf/2612.12760v1#page=10) · [Fig. 8](https://arxiv.org/pdf/2612.12760v1#page=11)

{% assign result_figure = page.figures[2] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

다른 손에도 적용할 만한 설계는 마지막으로 믿을 만한 자세를 보관하면서 그 값이 얼마나 오래되었는지 함께 입력하는 것이다. Depth와 손끝 접촉을 독립된 경로로 읽으면 자세 추적이 끊긴 순간에도 어느 관측이 여전히 유효한지 policy에 알려 줄 수 있다. 저자들은 특히 납작하거나 긴 물체에서 접촉 구성이 빠르게 바뀔 때 실물 제어의 반응성이 시뮬레이션에 미치지 못한다고 짚었다. 저자 프로젝트 페이지에서 실물 영상은 볼 수 있으며, 2026년 12월 9일 기준 실행 가능한 policy나 가중치 링크는 확인되지 않았다. [§VI](https://arxiv.org/pdf/2612.12760v1#page=12) · [저자 프로젝트 페이지](https://he-relier.github.io/ViTacDex/)

**확인 제안.** 같은 물체·초기 파지·회전 명령으로 자세를 계속 제공하는 조건, 자세만 끊는 조건, 시야 전체를 가리는 조건을 반복한다. 각 조건에서 손끝 입력을 바꾸고 독립적인 자세 계측으로 각도 오차·목표 달성 수·낙하 횟수를 함께 기록하면, 촉각이 파지를 오래 유지하는 데 기여하는지 최종 방향까지 정확하게 만드는지 구분할 수 있다.

### 관련 논문

- [REUSE가 물체의 용도에 맞춰 다시 잡는 시점](/paper/p/2612.16579/)
- [REVEAL이 가려진 면을 살펴보기 위해 물체를 회전하는 방법](/paper/p/2612.16866/)
