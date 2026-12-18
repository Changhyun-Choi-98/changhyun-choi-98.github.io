---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Bridging the Near-Field Blind Spot: Phase-Selective Geometric Guidance for Dexterous VLAs'
description: "A robot learns to weight depth prediction by task phase. With the same wrist sensor, it stacked three blocks in 16 of 20 real trials versus 13 with uniform weighting."
paper_id: arxiv:2612.12606
permalink: /paper/p/2612.12606/
comment_id: paper-2612.12606
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Bihui Yin
- Jiayun Li
- Kai Miao
- Yilin Mo
affiliations:
- Tsinghua University
- LingYu Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12606v1
aliases:
- Wrist-dToF VLA
resource_links: []
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- family.vla
- fusion.gating
- contribution.method
- modality.depth
featured_tags:
- topic.dexterous-manipulation
- family.vla
- fusion.gating
- contribution.method
conditions:
- label: Physical three-block stacking, matched 20 trials per variant
  source: Fig. 1, Table I
  tags:
  - evalenv.real-robot
  - eef.dexterous-hand
  - object.occlusion
  - modelname.pi0-5
  - metric.success-rate
  - execution.action-chunking
  - fusion.cross-attention
  - methodrole.proposed-method
  sensors:
  - - site.wrist
    - cameraview.wrist-camera
    - modality.depth
    - origin.measured
    - use.policy-input
  - - cameraview.wrist-camera
    - modality.rgb
    - origin.measured
    - use.policy-input
  base_model: modelname.pi0-5
- label: Gate pretraining and future depth supervision
  source: §III, Fig. 2
  tags:
  - trainstage.pretraining
  - adapt.frozen-backbone
  - fusion.gating
  - annotation.pseudo-label
  - modality.depth
summary: A wrist range sensor lets a dexterous policy use different depth cues while carrying and placing the same block. On real three-block stacking, weighting a future-depth training loss by a learned gate raised completions from 13 to 16 of 20 trials with the same sensing at execution.
summary_ko: 손목 거리 센서로 같은 블록을 옮길 때와 내려놓을 때의 기하 정보를 다르게 활용하는 다지 손 policy다. 실물에서 같은 센서로 블록 세 개를 쌓을 때, 학습한 gate로 미래 depth 예측 loss에 가중치를 주자 탑을 완성한 횟수가 20회 중 13회에서 16회로 늘었다.
figures:
- image: /paper/p/2612.12606/images/nearfield-fig1-wrist-depth.png
  alt:
    en: Wrist RGB and dToF views of grasp and placement beside the hand, fusion diagram and stacking success rates.
    ko: 다지 손과 손목 RGB·dToF로 본 파지 및 배치 장면, 융합 경로와 탑 쌓기 성공률.
  caption:
    en: In panel b, compare the fingers and the visible target in the first pair, then the held block and the base in the second. Color encodes distance in centimeters and gray indicates an invalid depth reading.
    ko: 패널 b의 첫 쌍에서 손가락과 목표 블록을, 다음 쌍에서 손에 든 블록과 받침 블록을 비교할 수 있다. 색은 센서까지의 거리(cm), 회색은 유효한 depth 측정값이 없는 화소다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.12606v1#page=1
- image: /paper/p/2612.12606/images/nearfield-fig2-gated-policy.png
  alt:
    en: Action Expert with a gated depth residual after block 11, future-depth decoder below and offline pretraining at right.
    ko: 11번 block 뒤의 depth residual과 gate, 아래쪽의 미래 depth decoder, 오른쪽의 offline 학습을 보인 구조도.
  caption:
    en: Follow the local depth tokens into cross-attention and the global token into the gate. The bottom branch decodes the executed-prefix features into a training target prediction. The right-hand self-mask supplies offline labels.
    ko: Local depth token은 cross-attention으로, global token은 gate로 들어간다. 아래쪽 가지는 실행할 앞부분의 action feature로 미래 depth를 예측하고, 오른쪽의 self-mask는 offline 표적을 만든다.
  locator: Fig. 2
  source: https://arxiv.org/html/2612.12606v1#S3.F2
- image: /paper/p/2612.12606/images/nearfield-fig3-stacking-gate.png
  alt:
    en: Seven wrist-camera keyframes above dashed prior and solid refined gate curves for a three-block stacking demonstration.
    ko: 블록 쌓기 시연의 손목 관측 일곱 장면과 proximity prior의 점선, 공동 학습한 gate의 실선.
  caption:
    en: Read the dashed blue prior and solid purple gate at the numbered frames. Both grasp peaks reach 1.00, while transport frames 3 and 6 drop to 0.13 and 0.01 on the refined curve.
    ko: 번호가 붙은 장면에서 파란 점선(prior)과 보라색 실선(공동 학습한 gate)을 대조할 수 있다. 실선은 두 번의 파지에서 1.00에 이르고, 운반 장면 3과 6에서는 0.13과 0.01까지 낮아진다.
  locator: Fig. 3
  source: https://arxiv.org/html/2612.12606v1#S4.F3
---

## At a Glance

- **Problem.** A hand holding a block can hide the edge of the tower it must place the block on. Wrist RGB gives a poor estimate of the remaining clearance. A range sensor can measure it, but also detects the fingers and the block throughout transport.
- **Contribution.** A wrist-mounted direct time-of-flight sensor supplies local distances to a π₀.₅ policy. A learned gate controls how strongly those measurements influence the next arm and hand motions.
- **Novelty.** The gate starts from an estimate of how close an external surface is. Joint training refines that estimate for control and uses it to weight an auxiliary prediction of what the wrist will see after the executed actions.
- **Evidence.** In real three-block stacking, 5/20 trials finished with RGB, 11/20 with gated current depth, 13/20 after adding uniform future supervision, and 16/20 with gate-weighted supervision. [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)
- **Limitation.** This is a preliminary result on one task. A control with depth fusion always on and tests with unfamiliar block sizes or table heights are part of the authors’ next stage. [§IV](https://arxiv.org/html/2612.12606v1#S4.p6)

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Consider the first placement in a three-block tower. The robot lifts a pink block, moves it across the table and positions it over the base. The block stays close to the wrist during all three motions. During transport, that short distance says little about how much farther the arm should move across the table. During alignment, the distances to the visible parts of the held block and the base help resolve the gap between them. Figure 1 pairs the wrist RGB image with a color map of distances measured by the wrist’s direct time-of-flight (dToF) sensor. The fingers obscure the base in the RGB view. The depth image still has returns from both blocks. The proposed policy has to learn when that extra local geometry helps it choose an action. [Fig. 1, PDF p. 1](https://arxiv.org/pdf/2612.12606v1#page=1)

### From one range image to the next 16 actions

At a planning step, π₀.₅ receives head and wrist RGB images, a language instruction and 27 joint angles, seven from the arm and twenty from the hand. These enter its vision-language model (VLM). The wrist separately delivers a 42 × 54 metric depth image and a binary mask of valid pixels on that grid. The mask distinguishes a missing reading from a measured distance. A four-layer convolutional encoder reads the depth and mask together. Pooling into a 4 × 4 grid with weights from the validity mask gives 16 local tokens, each with 256 features. Pooling over the entire feature map also gives one 256-dimensional token. The local tokens describe where structures appear in the sensor’s view. The global token goes into a two-layer network and a sigmoid to produce one continuous gate value for that observation. [§§III-A–B](https://arxiv.org/html/2612.12606v1#S3.SS2) · [Eq. 4](https://arxiv.org/html/2612.12606v1#S3.E4)

The two outputs meet inside the Action Expert. After transformer block 11 of 18, the hidden state for each action supplies a normalized query. The 16 local depth tokens, with a fixed two-dimensional positional encoding, supply keys and values for cross-attention. This lets different action tokens attend to different parts of the same wrist image. The gate scales the projected attention output before it is added to the action states. The output projection starts at zero, so the added depth path initially makes no change to the pretrained action states. Blocks 12 through 18 process the updated states and supply the flow-velocity prediction used to generate the actions. Depth enters here while the VLM prefix and its key-value cache keep their existing input format. Both the VLM and the Action Expert are fine-tuned. [Fig. 2](https://arxiv.org/html/2612.12606v1#S3.F2) · [Eq. 3](https://arxiv.org/html/2612.12606v1#S3.E3)

On the physical robot, a sampled chunk contains 30 actions. The controller executes the first 16. At that boundary it reads fresh RGB, joint angles and wrist depth, computes a new gate and plans a new chunk. A shifted block or a new view of the base can therefore affect the next plan. The paper specifies the joint-angle observation and the two horizons, but leaves the per-action command representation and control frequency unspecified. The 16-step interval cannot be converted to seconds from these settings alone. [§III-A](https://arxiv.org/html/2612.12606v1#S3.SS1) · [§IV, Stage 1 setup](https://arxiv.org/html/2612.12606v1#S4.p2)

{% assign pipeline = page.figures[1] %}{% include paper-figure.html figure=pipeline lang="en" %}

### How a nearby finger is kept out of the training label

The researchers first train the depth encoder and a decoder to reconstruct the current range image from the local tokens. There are no skip connections around these tokens, and the Huber reconstruction loss averages errors over valid pixels. They then freeze the encoder. The gate also needs an initial training signal. When the new output projection is zero, varying the gate cannot change the action prediction. An action loss alone would initially give the gate no gradient through that path. [Eqs. 2–4](https://arxiv.org/html/2612.12606v1#S3.SS2)

One possible training target is the mean measured distance. Closing the fingers would change this mean even if the target block had stayed still. The authors train a small U-Net on 20 annotated frames to estimate how likely each pixel is to contain the hand. It reads depth and validity and uses the 20 hand joint angles to modulate its convolutional features. To estimate external distance, each valid pixel contributes in proportion to its probability of belonging to something other than the hand. Frames with enough external measurements can then be compared. For pairs separated by a sufficient distance, training rewards a higher gate on the closer frame by a margin. The nearest and farthest quantiles anchor the two ends of the scale. A consistency term encourages small depth noise and dropped image patches to leave the gate stable. The U-Net has finished its job once it has supplied these offline targets. [§III-C, Eqs. 5–7](https://arxiv.org/html/2612.12606v1#S3.SS3)

### Teaching the action features what the wrist will see next

A separate Generation Expert learns the consequence of a motion during policy training. It receives the current 16 local depth tokens and the final Action Expert features for the first 16 actions. Its transformer predicts an update to the local tokens. The decoder used in pretraining turns the updated tokens into a full wrist depth image. The target is the measured image 16 steps later in the demonstration, at the instant the policy would reobserve the scene. This pairs the predicted geometry with the part of the action chunk the robot would actually execute. Pixel errors are averaged over valid target measurements using the Huber loss. [§III-D, Eq. 8](https://arxiv.org/html/2612.12606v1#S3.E8)

The full method sets the weight on this future loss to `0.5 + 0.5 × gate` before normalizing weights by their batch mean. A frame with a small gate still contributes to training. The gate value used for the weight is detached, so the gate cannot lower the loss merely by assigning a smaller weight to a hard frame. During warm-up the future loss trains the predictor and decoder with detached action features. Gradients are then allowed back into the Action Expert as the auxiliary loss coefficient ramps from zero to its working value, alongside the original flow-matching loss. At execution the controller needs only the current sensor readings, the encoder, the gate and the policy. The predicted image is never an action input. [Eqs. 9–10 and training schedule](https://arxiv.org/html/2612.12606v1#S3.SS4)

### Follow the pink block through its first placement

Figure 3 shows seven frames and the two gate values on a single stacking demonstration. Even at idle the fingers give short-range returns. The offline proximity prior scores that frame 0.69, whereas the jointly trained gate gives it 0.21. At the first grasp both values reach 1.00 as displayed. After lifting the pink block, the hand mask used to make the offline labels would leave the held block visible because it is external to the hand. Proximity alone can therefore continue to signal that something is close during the carry. [Fig. 3](https://arxiv.org/html/2612.12606v1#S4.F3) · [§III-C](https://arxiv.org/html/2612.12606v1#S3.SS3)

At the first transport frame the gate falls from the prior’s 0.48 to 0.13 after joint training. On the first placement frame the refined gate rises to 0.65, and at the second grasp it reaches 1.00. These are scores computed from each frame’s global depth token. The grasp and placement labels above the plot identify the events for the reader. The controller receives the sensor observation at the next planning boundary and scales the depth residual again. For the second block, the plotted gate drops to 0.01 during transport and rises to 0.53 at placement. Reaching that final placement within the allowed time earns full task success. The plot illustrates this sequence in a demonstration, while the rollout counts below measure how often each policy finished. [Fig. 3 and Table I](https://arxiv.org/pdf/2612.12606v1#page=5)

{% assign trajectory = page.figures[2] %}{% include paper-figure.html figure=trajectory lang="en" %}

## Evidence

The authors evaluate one physical task of their own design. A 7-DoF arm and 20-DoF hand have 180 seconds to stack two tabletop blocks onto a third. Every variant fine-tunes π₀.₅ on 300 demonstrations for 30,000 updates and runs 20 matched trials. Each stage counts trials that reached that milestone within the time limit, including trials that needed another attempt. All four policies eventually grasped the first block in all 20 trials. The differences appear as the robot places it, grasps the next block and completes the tower. [§IV, protocol](https://arxiv.org/html/2612.12606v1#S4.p2) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

| Training and sensing condition | First place | Second grasp | Tower complete | Tower in ≤60 s | Mean time among completions |
| --- | ---: | ---: | ---: | ---: | ---: |
| Head/wrist RGB, language and joints | 12/20 | 9/20 | 5/20 | 1/20 | 85.6 s |
| Add gated current dToF | 18/20 | 15/20 | 11/20 | 6/20 | 75.4 s |
| Keep gated dToF, add uniform future loss | 17/20 | 15/20 | 13/20 | 6/20 | 80.2 s |
| Keep gated dToF, weight the future loss by the gate | 20/20 | 19/20 | 16/20 | 12/20 | 57.8 s |

The clearest test of the training signal is the last pair of rows. Both models have gated current depth at execution and predict the same future wrist image in training. Changing the future-loss weighting from uniform to gate-dependent takes final completions from 13/20 to 16/20 and completions within 60 seconds from 6/20 to 12/20. The weighting parameter changes from α = 1 to α = 0.5, with gains of 15 and 30 percentage points respectively. By comparison, adding the uniformly weighted predictor to current depth gives two extra finished towers, with the count inside 60 seconds unchanged. The first two rows compare RGB with the combined addition of a depth sensor, its encoder and gated injection. That six-tower gain leaves open how much would survive if the same depth features were fused with a constant gate. [§IV, variants](https://arxiv.org/html/2612.12606v1#S4.p3) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

The progress score credits partial towers. For the full policy, 20 first grasps, 20 first placements, 19 second grasps and 16 final placements sum to 75 milestones out of 80 possible, or 93.8% after rounding. RGB reaches 46/80, or 57.5%. The authors observed repeated attempts after missed grasps or releases in baseline runs. Eventual first-grasp success can thus be 100% even if time is lost on the way there. The 60-second column counts all 20 trials for each policy. The time column averages only the runs that finished, giving it denominators of 5, 11, 13 and 16. It cannot tell us the average duration of a randomly chosen attempt. [Table I and Stage 1 observations](https://arxiv.org/pdf/2612.12606v1#page=5)

## Further Analysis

The held block gives a concrete reason to distinguish surface proximity from the value of depth for control. The same short-range return can persist while the arm is carrying and while it is aligning, yet the trained policy weights the two scenes differently. Figure 3 documents that behavior on one trajectory. Table I tests the consequence of weighting future supervision on a set of physical trials. [Fig. 3](https://arxiv.org/html/2612.12606v1#S4.F3) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

**Limitation (authors).** The 42 × 54 grid can miss fine structures, reflective or transparent surfaces degrade the readings, and dToF provides no direct contact-force measurement. Slot insertion, opening and retrieving from a container, and tests at unseen sizes and table heights are proposed extensions. [§V](https://arxiv.org/html/2612.12606v1#S5.p1) · [Stage 2 plan](https://arxiv.org/html/2612.12606v1#S4.p6)

**Proposed check.** With the future branch off, hold the depth encoder, injection point, training data and trial layouts fixed and compare the learned fusion gate with a constant gate of one. Counting placements and time-limited completions would isolate whether selective injection improves control with the same sensor.

### Related Papers

- [How Uni-MapX uses a shared 3D map to track a plug tip](/paper/p/2612.22483/)
- [When Bayesian-RUA moves a wrist camera after a failed grasp](/paper/p/2612.22791/)
- [How InteractVLA previews a target pose before execution](/paper/p/2611.22584/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 블록을 쥔 손이 아래쪽 블록의 모서리를 가리면 손목 RGB 영상만으로는 얼마나 더 내려놓아야 할지 판단하기 어렵다. 손목에 거리 센서를 달아도 손가락과 옮기는 중인 블록이 계속 가까운 물체로 잡힌다.
- **기여.** 손목의 direct time-of-flight(dToF) 센서로 주변 표면까지의 거리를 측정한다. 학습한 gate가 이 거리 정보를 π₀.₅의 다음 팔·손 동작에 얼마나 반영할지 정한다.
- **Novelty.** 로봇 손을 제외한 표면이 얼마나 가까운지로 gate를 먼저 학습하고, policy와 함께 훈련해 행동에 유용한 장면을 가려내도록 한다. 같은 gate로 실제 실행할 동작 직후의 depth를 예측하는 보조 loss에도 가중치를 준다.
- **검증.** 실물에서 블록 세 개를 끝까지 쌓은 횟수는 RGB 기준 5/20회, 현재 depth를 gate로 융합하면 11/20회였다. 미래 depth 예측을 균일한 가중치로 추가하면 13/20회, gate에 따라 가중하면 16/20회였다. [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)
- **한계.** 한 과제의 예비 결과다. 같은 센서를 쓰면서 depth를 항상 같은 세기로 융합하는 대조군, 미지의 블록 크기·탁자 높이에서의 평가는 저자들의 후속 계획에 포함되어 있다. [§IV](https://arxiv.org/html/2612.12606v1#S4.p6)

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

블록 세 개로 탑을 세울 때 첫 번째 배치를 생각해 보자. 로봇은 분홍색 블록을 집어 들고 탁자 위를 가로질러 옮긴 다음 받침 블록 위에 맞춘다. 손에 든 블록은 세 동작 내내 손목에 가깝다. 탁자 위를 가로지르는 동안에는 이 거리만 보고 팔을 얼마나 더 수평으로 옮겨야 할지 알기 어렵다. 반면 내려놓기 직전에는 두 블록의 표면이 각각 얼마나 떨어져 보이는지가 남은 간격을 판단할 단서가 된다. 그림 1에서 손목 RGB 영상은 손가락과 손에 든 블록에 가려 받침의 경계 일부를 잃는다. 옆의 dToF 영상에서는 센서에 보이는 두 표면까지의 거리를 색으로 읽을 수 있다. 이 논문이 학습하려는 것은 지금 얻은 근거리 기하 정보가 다음 행동에 필요한 시점이다. [Fig. 1, PDF 1쪽](https://arxiv.org/pdf/2612.12606v1#page=1)

### 현재 거리 영상 한 장에서 다음 16개 동작까지

동작을 다시 계획할 때 π₀.₅의 vision-language model(VLM)에는 머리와 손목 RGB 영상, 언어 지시, 팔 관절각 7개와 손 관절각 20개가 들어간다. 손목 dToF에서는 42 × 54 격자에 담긴 거리 영상 한 장과 같은 크기의 이진 validity mask를 얻는다. Mask를 함께 주면 거리값을 얻지 못한 화소와 실제로 가까운 표면을 측정한 화소를 구분할 수 있다. 4층 CNN이 두 입력을 함께 처리한다. 유효한 화소에 가중치를 두고 feature map을 4 × 4 구역으로 묶으면 256차원 local token 16개가 생긴다. 시야 전체를 모아 별도의 256차원 global token도 만든다. Local token에는 표면이 손목 시야의 어느 쪽에 있는지 남는다. Global token은 두 층의 MLP와 sigmoid를 거쳐 이 장면에 적용할 연속적인 gate 값 하나가 된다. [§§III-A–B](https://arxiv.org/html/2612.12606v1#S3.SS2) · [식 4](https://arxiv.org/html/2612.12606v1#S3.E4)

두 출력은 π₀.₅에서 동작을 생성하는 Action Expert 안에서 만난다. 총 18개의 transformer block 중 11번을 지난 각 action token의 상태를 정규화해 query로 쓰고, local depth token에 고정된 2차원 위치 정보를 더해 key와 value로 쓴다. 이 cross-attention을 통해 같은 손목 영상을 보더라도 각 동작이 서로 다른 구역을 참조할 수 있다. 그 결과를 투영한 뒤 gate 값을 곱해 기존 action state에 더한다. 투영 행렬은 0으로 초기화하므로 fine-tuning을 시작할 때는 pretrained policy의 state 그대로다. 이어지는 12~18번 block을 통과한 state로 flow velocity를 예측해 action chunk를 생성한다. Depth를 주입하는 지점이 Action Expert 안에 있으므로, VLM이 기존 입력을 받아 prefix와 key-value cache를 구성하는 방식은 유지하면서 VLM과 Action Expert 가중치는 함께 학습할 수 있다. [Fig. 2](https://arxiv.org/html/2612.12606v1#S3.F2) · [식 3](https://arxiv.org/html/2612.12606v1#S3.E3)

실물에서 한 번에 만드는 action chunk는 동작 30개다. 그중 처음 16개를 실행하고 나면 RGB 영상, 관절각, 손목 depth를 새로 읽어 gate와 다음 chunk를 계산한다. 옮기는 도중 블록이 조금 밀렸거나 받침이 새로 보이면 그 관측이 다음 계획에 반영될 기회가 생긴다. 논문은 관측하는 관절각과 계획·실행 길이를 명시한다. 개별 동작의 명령 형식과 제어 주파수는 명시하지 않아 16개 동작이 몇 초에 해당하는지는 이 수치만으로 알 수 없다. [§III-A](https://arxiv.org/html/2612.12606v1#S3.SS1) · [§IV 실물 설정](https://arxiv.org/html/2612.12606v1#S4.p2)

{% assign pipeline = page.figures[1] %}{% include paper-figure.html figure=pipeline lang="ko" %}

### 가까이 있는 자기 손가락을 학습 표적에서 제외하는 방법

먼저 depth encoder와 decoder를 함께 훈련해 현재 거리 영상을 복원한다. Local token을 건너뛰는 skip connection이 없기 때문에 영상을 복원하는 데 필요한 공간 정보가 16개 token 안에 남아야 한다. Huber loss는 실제 측정에 성공한 화소의 오차를 합해 유효 화소 수로 나눈다. 이 과정을 마치면 encoder의 가중치를 고정한다. Gate에도 별도의 초기 학습이 필요하다. 앞에서 투영 행렬을 0으로 설정했으므로 첫 업데이트에서는 gate가 어떤 값을 내든 동작 예측이 같다. 이 경로를 통한 action loss만으로는 그 시점의 gate에 gradient가 전달되지 않는다. [식 2–4](https://arxiv.org/html/2612.12606v1#S3.SS2)

Gate가 배울 표적으로 영상의 평균 거리를 생각할 수 있다. 하지만 블록이 제자리에 있어도 손가락을 구부릴 때마다 손이 차지하는 화소가 달라져 평균이 변한다. 저자들은 손을 표시한 20개 frame으로 작은 U-Net을 훈련한다. U-Net은 depth와 validity mask를 읽고, 손 관절각 20개에 따라 중간 convolution feature를 조절해 각 화소가 로봇 손일 확률을 예측한다. 유효한 화소마다 ‘손이 아닐 확률’만큼 가중해 평균 거리를 구하면 손 바깥에 보이는 표면의 거리를 추정할 수 있다. 이렇게 만든 offline 학습 표적에는 사용자가 어느 구간이 파지인지 표시할 필요가 없다. [§III-C, 식 5](https://arxiv.org/html/2612.12606v1#S3.SS3)

외부 표면이 충분히 보이는 frame만 고른 뒤, 거리가 일정 이상 차이 나는 두 frame에서는 가까운 쪽의 gate가 정해진 margin만큼 커지도록 ranking loss를 준다. 가장 가까운 분위와 가장 먼 분위는 각각 1과 0을 목표로 삼아 척도의 양 끝을 잡고, 중간 거리는 순서로 학습한다. 약한 가우시안 잡음이나 임의의 patch 누락이 생겨도 gate 값이 크게 흔들리지 않도록 consistency loss도 준다. 이 단계에서 얻는 값은 물체가 가까울수록 높아지는 **proximity prior**다. U-Net은 이 표적을 만드는 데만 쓴다. Policy와 gate를 함께 fine-tuning할 때부터는 현재 depth의 global token만으로 gate를 계산한다. [§III-C, 식 6–7](https://arxiv.org/html/2612.12606v1#S3.SS3)

### 로봇이 다음번에 보게 될 거리 영상을 학습에 쓰는 이유

현재 블록까지의 거리를 입력하는 것만으로는 ‘이 동작을 하면 손목에서 보이는 거리가 어떻게 달라지는가’에 대한 정답을 주지 않는다. 학습할 때는 Generation Expert에 현재의 local token 16개와 Action Expert가 산출한 처음 16개 동작의 최종 feature를 건넨다. 이 transformer가 현재 local token에 더할 변화량을 예측하면, 앞서 사용한 decoder가 갱신한 token으로 손목 거리 영상 전체를 복원한다. 정답은 시연에서 16개 동작이 지난 시점에 실측한 영상이다. 로봇이 계획한 30개 동작 중 실제 보낼 앞부분과, 다음 관측에서 확인할 기하 변화를 짝지은 셈이다. 미래 표적에서 측정에 성공한 화소만 골라 Huber loss를 계산한다. [§III-D, 식 8](https://arxiv.org/html/2612.12606v1#S3.E8)

전체 방법은 이 미래 예측 오차에 `0.5 + 0.5 × gate`를 곱할 가중치로 정하고, 배치 안에서 가중치 평균이 1이 되게 정규화한다. Gate가 낮은 이동 장면도 어느 정도 학습에 기여한다. 가중치를 구하는 경로에는 stop-gradient를 걸어, 예측하기 어려운 frame에서 gate를 낮추는 것만으로 loss를 줄일 수 없게 한다. Warm-up 동안에는 action feature를 detach해 미래 예측 loss로 predictor와 decoder만 갱신한다. 이후 Action Expert로도 gradient가 흐르게 하고 보조 loss의 계수를 0에서 점차 높이며 기존 flow-matching loss와 함께 훈련한다. 실행 시에는 현재 관측으로 동작을 만들고, 16개가 끝나는 시점에 센서로 다음 장면을 직접 본다. 예측 영상을 동작 선택의 입력으로 넣는 단계는 없다. [식 9–10과 학습 순서](https://arxiv.org/html/2612.12606v1#S3.SS4)

### 분홍색 블록을 옮겨 처음 내려놓기까지

그림 3은 한 번의 블록 쌓기 시연에서 일곱 장면과 각 장면의 gate 값을 보여준다. 손을 움직이기 전부터 자기 손가락이 센서 가까이에 보인다. 이때 offline에서 배운 proximity prior의 값은 0.69이고, policy와 함께 학습한 gate의 값은 0.21이다. 분홍 블록을 처음 잡는 순간에는 그림에 표시된 정밀도에서 두 값 모두 1.00에 도달한다. 블록을 들어 공중으로 옮겨도 센서는 그 표면을 계속 본다. 이 블록은 로봇 손의 일부가 아니므로 offline 표적을 만들 때 사용한 self-mask도 이 거리를 제외할 이유가 없다. 그래서 거리만 학습한 prior는 운반 중에도 외부 물체가 가깝다는 신호를 줄 수 있다. [Fig. 3](https://arxiv.org/html/2612.12606v1#S4.F3) · [§III-C](https://arxiv.org/html/2612.12606v1#S3.SS3)

첫 운반 장면에서 prior가 준 0.48은 공동 학습 후 0.13으로 낮아진다. 첫 블록을 받침 위에 맞추는 장면에서 공동 학습한 gate는 다시 0.65로 올라가고, 두 번째 블록을 잡을 때는 1.00에 이른다. 이 수치는 매 장면의 손목 depth에서 얻은 global token으로 계산한 결과다. 그래프 위의 파지·배치 표기는 독자가 당시 동작을 읽기 위한 표시다. 로봇은 다음 계획 시점에 센서 관측을 새로 받아 같은 방식으로 depth residual의 크기를 조절한다. 두 번째 블록에서도 운반 장면의 gate는 0.01, 배치 장면에서는 0.53이다. 제한 시간 안에 이 마지막 배치까지 마치면 한 시행이 성공이다. 그림 3은 시연 한 건의 진행을 보여주고, 아래의 실물 평가가 각 policy에서 마지막까지 도달한 횟수를 센다. [Fig. 3, Table I](https://arxiv.org/pdf/2612.12606v1#page=5)

{% assign trajectory = page.figures[2] %}{% include paper-figure.html figure=trajectory lang="ko" %}

## 검증 결과

저자가 설계한 실물 과제는 7-DoF 팔과 20-DoF 손으로 180초 안에 탁자 위 블록 두 개를 차례로 세 번째 받침 블록 위에 쌓는 것이다. 네 조건 모두 π₀.₅를 시연 300개로 30,000번 업데이트하고, 조건을 맞춘 20개 시행에서 평가했다. 한 단계의 성공은 그때까지 제한 시간 안에 도달한 시행 수다. 처음 시도에서 놓치고 다시 집은 경우도 포함한다. 네 policy는 모두 20회 전부에서 첫 블록을 잡았다. 차이는 이를 받침에 놓고 다음 블록을 잡아 탑을 완성하기까지 나타난다. [§IV 평가 조건](https://arxiv.org/html/2612.12606v1#S4.p2) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

| 학습과 센서 조건 | 첫 배치 | 두 번째 파지 | 탑 완성 | 60초 이내 완성 | 성공한 시행의 평균 시간 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 머리·손목 RGB와 언어·관절각 | 12/20 | 9/20 | 5/20 | 1/20 | 85.6초 |
| 현재 dToF를 gate로 융합 | 18/20 | 15/20 | 11/20 | 6/20 | 75.4초 |
| 같은 융합에 균일 가중 미래 loss 추가 | 17/20 | 15/20 | 13/20 | 6/20 | 80.2초 |
| 같은 융합에 gate 가중 미래 loss 추가 | 20/20 | 19/20 | 16/20 | 12/20 | 57.8초 |

학습 신호의 효과를 가장 직접적으로 비교하는 것은 마지막 두 행이다. 두 정책 모두 실행 중에는 현재 depth를 gate로 융합하고 학습 중에는 같은 시점의 미래 손목 영상을 예측한다. 미래 loss를 모든 frame에 균일하게 주던 조건(α = 1)에서 gate에 따라 가중하는 조건(α = 0.5)으로 바꾸자 탑 완성은 13/20회에서 16/20회로, 60초 이내 완성은 6/20회에서 12/20회로 늘었다. 각각 15%p와 30%p 차이다. 현재 depth에 균일 가중 예측만 추가한 비교에서는 완성이 두 번 늘었지만 60초 이내 완성은 두 조건 모두 여섯 번이었다. 한편 첫 두 행에서는 거리 센서와 encoder, gate를 둔 융합 경로를 한꺼번에 추가했다. 여기서 늘어난 여섯 번의 성공 중 같은 depth를 항상 같은 세기로 넣어도 얻을 수 있는 몫은 이 비교만으로 판별하기 어렵다. [§IV 비교군 구성](https://arxiv.org/html/2612.12606v1#S4.p3) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

진척도 점수(PSR)는 완성하지 못한 탑에도 부분 점수를 준다. 전체 방법에서는 첫 파지 20회, 첫 배치 20회, 두 번째 파지 19회, 마지막 배치 16회다. 20개 시행에서 가능한 80개 단계 중 75개에 도달했으므로 반올림한 PSR은 93.8%다. RGB 조건에서는 46/80, 즉 57.5%였다. 저자들은 기준 정책들이 파지나 놓기에 실패하고 다시 시도하는 경우를 관찰했다. 첫 파지까지의 누적 성공률이 전부 100%여도 재시도하면서 시간을 쓸 수 있다. 표에서 ‘60초 이내 완성’의 분모는 각 조건의 20회 전체다. 마지막 열은 완성한 시행의 시간만 평균하므로 조건 순서대로 분모가 5·11·13·16회다. 임의의 한 시행에 걸리는 평균 시간을 구하려면 실패한 시행의 소요 시간도 필요하다. [Table I와 §IV 관찰](https://arxiv.org/pdf/2612.12606v1#page=5)

## 추가 분석

손에 쥔 블록은 외부 표면까지의 거리와 그 거리가 제어에 주는 정보가 언제 달라지는지 보여준다. 운반할 때도 배치할 때도 센서 가까이에 블록이 있지만 학습한 policy는 두 장면에 다른 가중치를 준다. 그림 3에서는 한 시연의 값으로 이를 관찰할 수 있고, 표 I에서는 같은 배포 구조에서 미래 예측 가중치를 바꿨을 때 실제로 완성한 탑의 수를 비교할 수 있다. [Fig. 3](https://arxiv.org/html/2612.12606v1#S4.F3) · [Table I](https://arxiv.org/html/2612.12606v1#S4.T1)

**한계(저자).** 42 × 54 격자는 미세 구조를 놓칠 수 있고 반사면과 투명면에서는 거리 측정이 저하된다. 접촉력도 직접 측정하지 않는다. 슬롯 삽입, 용기를 열어 물체 꺼내기, 익숙하지 않은 물체 크기와 탁자 높이를 쓰는 검증은 저자들이 다음 단계로 제시했다. [§V](https://arxiv.org/html/2612.12606v1#S5.p1) · [후속 실험 계획](https://arxiv.org/html/2612.12606v1#S4.p6)

**확인 제안.** 미래 예측을 양쪽 모두 끄고 같은 depth encoder·주입 위치·시연·실물 배치에서 학습한 gate와 상수 1을 곱하는 gate를 비교할 수 있다. 각 배치의 성공과 제한 시간 안에 완성한 횟수를 세면 동일한 센서를 사용하면서 선택적 융합이 제어에 주는 효과를 검증할 수 있다.

### 관련 논문

- [Uni-MapX가 공유 3D 지도로 플러그 끝을 추적하는 원리](/paper/p/2612.22483/)
- [Bayesian-RUA가 파지에 실패한 뒤 손목 카메라를 움직이는 기준](/paper/p/2612.22791/)
- [InteractVLA가 실행 전 목표 자세를 영상에 투영하는 방법](/paper/p/2611.22584/)
