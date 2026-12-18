---
layout: paper-brief
nav_exclude: true
section: paper
title: Awomo-0.5 Technical Report
description: "Awomo-0.5I represents robot actions as image patches. After training on single goals, a Piper robot followed five of six new compound instructions versus none for π₀.₅."
paper_id: arxiv:2612.11741
permalink: /paper/p/2612.11741/
comment_id: paper-2612.11741
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-10-23'
language: en
comments: true
authors:
- Awomo-WAM Team
affiliations:
- AWOMO
- Westlake DI
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11741v1
aliases:
- Awomo-0.5
resource_links:
- label: Project and demonstrations
  url: https://awomo-westlakedi.github.io/Awomo-0.5-page/
- label: Code
  url: https://github.com/Awomo-WestlakeDI/Awomo-0.5
- label: RoboDojo checkpoint
  url: https://huggingface.co/Auwomo/Awomo-0.5-Robodojo
summary: Awomo-0.5I uses the same image-transformer projections for a future image and a sequence of robot commands. After training on single-goal Piper demonstrations, it finished five of six compound instructions, including placing a block in a plate and stacking a second block on it.
summary_ko: Awomo-0.5I는 이미지 생성기의 입출력층을 재사용해 미래 영상 한 장과 로봇의 연속 동작을 함께 예측한다. 실물 Piper에서 개별 목표만 시연한 뒤, 블록을 접시에 넣고 그 위에 다른 블록을 쌓는 지시를 포함해 여섯 조합 중 다섯 개를 완수했다.
paper_format: method
paper_tags:
- domain.robotics
- family.wam
- modelscope.foundation-model
- trainstage.pretraining
- contribution.model
- datasource.human-video
- mechanism.flow-matching
featured_tags:
- family.wam
- modelscope.foundation-model
- trainstage.pretraining
- contribution.model
conditions:
- label: Piper real-world atomic skill benchmark
  source: Tables 12–15
  tags:
  - evalenv.real-robot
  - eef.parallel-gripper
  - exposure.held-out
  - unseen.unseen-combination
  - metric.success-rate
  - task.pick-and-place
- label: Visual generator pretraining with source-specific valid channels
  source: Fig. 2, Table 1
  tags:
  - datasource.real-world-data
  - datasource.simulation-data
  - datasource.human-video
  - traincoverage.multi-embodiment-training
  - mechanism.flow-matching
- label: Simulated evaluation over heterogeneous benchmarks
  source: Tables 3–9
  tags:
  - evalenv.simulation
  - bench.robodojo
  - bench.robocasa365
  - bench.robotwin-2-0
  - metric.success-rate
figures:
- image: /paper/p/2612.11741/images/figure-2.webp
  alt:
    en: Image and video branches with their observation encoders, transformers, and visual and action velocity outputs.
    ko: 현재 관측과 noisy target이 이미지·비디오 모델의 encoder와 transformer를 지나 두 velocity로 출력되는 도식.
  caption:
    en: Follow the orange action tokens. In the image model on the left they enter and leave through the image patch projections. The video model on the right has a learned action encoder and decoder. Both predict visual and action velocities.
    ko: 주황색 action token을 따라가면 왼쪽 이미지 모델에서는 영상과 같은 patch 입출력층을 거친다. 오른쪽 비디오 모델은 별도 action encoder와 decoder를 둔다. 두 모델 모두 영상과 동작의 velocity를 예측한다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.11741v1#page=5
- image: /paper/p/2612.11741/images/figure-13.webp
  alt:
    en: Counts of the five Piper training skills and three test splits, and examples of repeating a placement or stacking after placement.
    ko: Piper 학습 과제 다섯 종류와 평가 조건 세 가지의 수, 두 블록을 접시에 넣거나 먼저 넣은 블록 위에 쌓는 예.
  caption:
    en: Each of the 3,921 training trajectories has one goal. The 69 test entries include six two-goal instructions. Read the lower-right examples in order to see which second goal depends on the first block's final position.
    ko: 학습 시연 3,921개는 각각 한 가지 목표를 갖는다. 평가 69건 가운데 여섯 건은 목표가 두 개다. 오른쪽 아래에서 첫 블록을 어디에 놓았는지에 따라 두 번째 블록의 목표 위치가 어떻게 정해지는지 볼 수 있다.
  locator: Figure 13
  source: https://arxiv.org/pdf/2612.11741v1#page=26
- image: /paper/p/2612.11741/images/figure-14gh.webp
  alt:
    en: Two recorded Piper trials. The top row ends with red and blue blocks in the plate, and the lower row ends with red stacked on blue inside it.
    ko: 실물 Piper의 두 시행. 위에는 빨간 블록과 파란 블록이 접시 안에 각각 놓이고, 아래에는 접시 안 파란 블록 위에 빨간 블록이 올라간다.
  caption:
    en: These are recorded camera frames. In row (g) either placement order earns success. In row (h) the blue support is already inside at 35.53 s, and the final frame at 59.78 s shows red on blue.
    ko: 실물 카메라로 기록한 장면이다. (g)는 두 블록을 어느 순서로 담아도 된다. (h)의 35.53초에는 이미 파란 블록이 접시 안에 있고, 마지막 59.78초에는 그 위에 빨간 블록이 놓였다.
  locator: Figure 14(g,h)
  source: https://arxiv.org/pdf/2612.11741v1#page=29
---

## At a Glance

- **Problem.** Robot demonstrations record commands in different coordinate systems. A person manipulating an object on camera can show the same skill without supplying any robot command.
- **Contribution.** Awomo-0.5I learns to predict what a scene will look like at the end of a short motion and which commands will take the robot there. A second variant, Awomo-0.5V, predicts a video over the motion.
- **Novelty.** The image model treats one 80-dimensional action as one 128-channel image patch and reuses the image transformer's input and output projections. A mask specifies which coordinates each source can supervise.
- **Evidence.** On a physical Piper setup, Awomo-0.5I completed 55/69 entries and π0.5 completed 45/69. Both completed every familiar single-block placement. On six compound instructions withheld from Piper adaptation, the counts were 5/6 and 0/6.
- **Limitation.** Each compound instruction was tested once. Every policy failed to place a block to the left of a reference block or open the third drawer, two conditions withheld from adaptation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How a block's new position becomes the next target

One Piper instruction asks the right gripper to put a blue block in a white plate and then stack a red block on it. The robot has seen demonstrations of putting one block in a plate and of stacking one block on another. In the test instruction, completing the first goal changes the target of the second. The red block must go where the robot actually left the blue one. The authors trained on 3,921 single-goal Piper trajectories spanning grasping, container placement, relative placement, closing and opening drawers. They reserved compound instructions for the physical test. Their broader pretraining curriculum did include sequences of several skills. [§3.3.2](https://arxiv.org/pdf/2612.11741v1#page=15) · [§6.1](https://arxiv.org/pdf/2612.11741v1#page=25)

An operator reproduces the reference arrangement and resets the arms. The front camera and the left and right wrist cameras provide RGB views. The robot reports 12 joint positions in radians and two gripper openings in metres. Awomo-0.5I receives the current three-view mosaic at 320 × 288 pixels, the instruction and the current robot state. It generates a sequence of 24 actions together with a prediction of the image at the end of that sequence. The controller runs all 24 actions at a nominal 15 Hz before the model receives a fresh camera observation. That is 1.6 seconds of commanded motion per chunk, excluding inference time. The next prediction is conditioned on the observed block positions. [§§6.1–6.2](https://arxiv.org/pdf/2612.11741v1#page=26) · [Table 21](https://arxiv.org/pdf/2612.11741v1#page=42) · [Appendix C.2](https://arxiv.org/pdf/2612.11741v1#page=43)

In the recorded trial, the blue block is in the plate by 35.53 s. At 51.41 s the right gripper is over the plate, and the frame at 59.78 s shows red resting on blue. The operator awards one success when the blue block has gone into the plate first and the finished stack is inside it. Putting both blocks separately in the plate would satisfy the other two-object task in Figure 14(g). The ordered task requires the stack. Compound trials end on completion or receive a failure at 120 seconds. Table 15 records a failure for the other ordered instruction, yellow on red. It gives the end result without locating a failing grasp or placement in that trial. [§6.1](https://arxiv.org/pdf/2612.11741v1#page=26) · [Figure 14(g,h)](https://arxiv.org/pdf/2612.11741v1#page=29) · [Table 15](https://arxiv.org/pdf/2612.11741v1#page=30)

{% assign rollout = page.figures[2] %}
{% include paper-figure.html figure=rollout lang="en" %}

### How the image transformer generates commands

The model needs a consistent meaning for each number it predicts. Each dataset maps its native state and actions into fixed slots. Each arm gets 29 slots for joint angles, end-effector position, a six-number rotation, gripper closure and reserved coordinates. Base, torso, head and further reserved coordinates bring the total to 80. End-effector axes point forward, left and up in the robot frame. The conversion scales each action dimension using its dataset's 1st and 99th percentiles and clips the result to the interval from −1 to 1. After generation, the inverse map reads the slots used by that robot and restores its native command scale. A wrist position from a tracked handheld gripper can therefore occupy the corresponding end-effector slots even when the recording cannot supply robot joint angles. [§3.2.1](https://arxiv.org/pdf/2612.11741v1#page=11) · [Normalization](https://arxiv.org/pdf/2612.11741v1#page=12) · [Appendix A](https://arxiv.org/pdf/2612.11741v1#page=40)

The image variant starts from FLUX.2-klein-base-4B. Qwen3-VL reads the current observation and text. Features from layers 9, 18 and 27 form the context, with one additional token for the current state. Qwen3-VL is frozen in pretraining and the authors unfreeze it during fine-tuning only for benchmarks with subtask goals. A frozen autoencoder compresses the current frame into clean reference patches and the demonstrated end frame into target patches. Those patches each have 128 channels. Padding the 80 coordinates of a single action step with 48 zeros gives it the same input width. A training chunk consequently contains clean reference patches, noisy future patches and one noisy action patch per step. [Figure 2](https://arxiv.org/pdf/2612.11741v1#page=5) · [§2.1](https://arxiv.org/pdf/2612.11741v1#page=6)

All of those patches pass through the same input projection. Five double-stream blocks let context interact with the image and action patches through attention, and twenty single-stream blocks process all tokens together. The shared output projection produces an estimate of visual velocity at future-image positions. Its first 80 channels at each action position give the action velocity. Here *velocity* means the direction through the model's noise interpolation. Robot motion is obtained after integrating that field and converting the resulting actions back to native units. When training on several chunks together, attention lets each chunk read clean images up to its start and the noisy targets inside its own chunk. This prevents the real outcome of a later chunk from leaking into the current prediction. [§§2.1–2.3](https://arxiv.org/pdf/2612.11741v1#page=6) · [Figure 3](https://arxiv.org/pdf/2612.11741v1#page=7)

### Which parts of a demonstration can teach the model

For each clean future latent or clean action array, call the target y. At a common time t the model receives (1 − t)y + tε, with independent Gaussian noise ε for the two targets. The loss asks the transformer to predict ε − y. It combines visual squared error with action squared error over valid coordinates, scaled by the number of valid coordinates and the chunk length. For unlabelled egocentric video, the entire action term is switched off. During deployment, both arrays start as noise at t = 1. The model integrates the predicted fields back to t = 0 in 16 denoising steps on Piper. The image and the commands are generated together. The observed scene after executing the commands supplies the next input. [§2.4, Equations 1–4](https://arxiv.org/pdf/2612.11741v1#page=7) · [Table 21](https://arxiv.org/pdf/2612.11741v1#page=42)

Table 1 counts 36,800 hours and about 7.5 million episodes. The sampling weights are 30% real robots, 30% simulation, 20% instrumented handheld-gripper demonstrations (UMI) and 20% ordinary egocentric video. UMI aligns camera and gripper tracking with an aperture encoder, yielding end-effector pose and closure targets. Plain video can teach the appearance of a block being lifted while supplying only the visual loss. The video-based variant, Awomo-0.5V, uses the Wan2.2-TI2V-5B backbone. It learns separate action input and output layers and jointly denoises a future video and its actions. On Piper it reads a 25-frame history sampled at 5 Hz and executes the same 24-action horizon as the image model. [Table 1](https://arxiv.org/pdf/2612.11741v1#page=8) · [§2.2](https://arxiv.org/pdf/2612.11741v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.11741v1#page=40) · [Piper inference](https://arxiv.org/pdf/2612.11741v1#page=43)

## Evidence

### Where the ten additional Piper successes came from

Each test entry fixes the instruction, object arrangement and starting pose. The four policies use the same 3,921 adaptation trajectories, reference scenes, time budgets and manual binary scoring. Atomic tasks have 60 seconds. Of the ten extra successes over π0.5, five came from familiar relative placements and five from compound instructions. Both policies completed 11 of the 19 held-out atomic entries. Their familiar single-block placements and drawer tasks were also tied, leaving the relative-placement result, 15/20 versus 10/20, to explain the entire familiar-condition gap. [§6.1](https://arxiv.org/pdf/2612.11741v1#page=26) · [Tables 12–13](https://arxiv.org/pdf/2612.11741v1#page=27)

| Physical Piper test | π0.5 | DreamZero | Awomo-0.5V | Awomo-0.5I |
| --- | --- | --- | --- | --- |
| Familiar single goal | 34/44 | 28/44 | 36/44 | 39/44 |
| Single goal with a held-out condition | 11/19 | 8/19 | 10/19 | 11/19 |
| Two named blocks into one plate, either order | 0/4 | 0/4 | 2/4 | 4/4 |
| Placement followed by stacking, specified order | 0/2 | 0/2 | 0/2 | 1/2 |
| All entries | 45/69 (65.2%) | 36/69 (52.2%) | 48/69 (69.6%) | 55/69 (79.7%) |

The two composition rows break down the six prompts in Table 15. A change of color or container preserved a familiar movement goal. Both π0.5 and Awomo-0.5I placed blocks of new colors on the white plate in 4/4 entries, and all four policies succeeded on the new black basket in 4/4. Changing a spatial or mechanical requirement produced a different pattern. Training included front, behind, right and on-top placements. All four policies scored 0/5 on the held-out left relation and 0/3 on opening the third drawer, a level they had seen only in closing demonstrations. The same four policies could open familiar drawers. [Table 14](https://arxiv.org/pdf/2612.11741v1#page=28) · [Table 15](https://arxiv.org/pdf/2612.11741v1#page=30)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="en" %}

The physical comparison measures complete adapted policies. Awomo-0.5I received 46,500 adaptation updates. Awomo-0.5V and DreamZero received 24,800 each, with DreamZero starting from video-pretrained Wan2.2. π0.5 started from its official robot-pretrained checkpoint, trained for 18,006 updates and executed the first 20 of 50 predicted actions at test time. Differences in initialization, training budget, conditioning and control schedule all enter the physical result. Figure 8 offers a narrower test. On the same 10% LIBERO-Plus evaluation subset, the image model's code, downstream data and optimization recipe were fixed. Initializing it with embodied pretraining instead of the original FLUX weights raised success from 54.0% to 84.6% after 1,000 updates and from 85.9% to 92.5% after 12,000. The video comparison in that figure also changes training settings. [§4.2 and Figure 8](https://arxiv.org/pdf/2612.11741v1#page=17) · [Piper setup](https://arxiv.org/pdf/2612.11741v1#page=27) · [Appendix C](https://arxiv.org/pdf/2612.11741v1#page=43)

### What transfers in simulation

The authors adapt a separate policy for each simulation benchmark. On RoboCasa365 they use Human300 demonstrations and test 50 kitchen tasks over 30 episodes each. Awomo-0.5I reaches 86.5% on familiar atomic tasks, 58.8% on familiar compositions and 45.2% on held-out compositions, for 64.4% over 1,500 episodes. LIBERO-Plus assigns equal weight to seven perturbation categories despite their different sizes. Its 95.9% for the image model and 92.5% for the video model are category means over 10,030 single-episode instances. RoboDojo also reports partial progress. The image model earns 35.3 points on average and completes 29.6% of tasks under its five-category aggregation. [Table 4](https://arxiv.org/pdf/2612.11741v1#page=19) · [Table 5](https://arxiv.org/pdf/2612.11741v1#page=20) · [Table 6](https://arxiv.org/pdf/2612.11741v1#page=21) · [Appendix B.1–B.3](https://arxiv.org/pdf/2612.11741v1#page=41)

MolmoSpaces provides a counterexample to a consistent advantage for the image model. The video model was better at opening articulated objects (62.4% versus 49.3%), while the image model was better at pick-and-place (71.0% versus 58.9%). On the four-skill average they reached 73.4% and 73.0%, respectively. A separate RoboTwin 2.0 experiment tests what ordinary human video adds to a fixed-size corpus. An early video model kept the same 500 hours of UMI in both runs and used either another 500 hours of UMI or 500 hours of egocentric video. After matched pretraining budgets and robot fine-tuning, clean success was 20.0% and 25.2%, respectively, over three evaluations of 50 tasks with ten episodes per task. This assigns a measurable benefit to that substitution at the tested ratio. [§4.3](https://arxiv.org/pdf/2612.11741v1#page=17) · [Table 3](https://arxiv.org/pdf/2612.11741v1#page=18) · [Table 7](https://arxiv.org/pdf/2612.11741v1#page=22)

## Further Analysis

For a robot policy that draws on human demonstrations, the distinction between an unobserved action coordinate and an observed zero matters. Awomo retains the visual target from an ordinary video and assigns action gradients only where a source supplies commands. The authors identify a boundary for this transfer. Their human data supervise neither dexterous finger commands nor mobile-base actions, and generating a visual future at each replan costs computation. The public RoboDojo release pairs inference weights with normalization statistics and evaluation-only terms. [§8](https://arxiv.org/pdf/2612.11741v1#page=31) · [Author code](https://github.com/Awomo-WestlakeDI/Awomo-0.5) · [RoboDojo model card](https://huggingface.co/Auwomo/Awomo-0.5-Robodojo)

**Proposed check.** Repeat the two ordered Piper instructions over matched initial layouts, then swap the target and support colors. Record whether each run places the support inside the plate, forms a stack and preserves it, so the comparison can distinguish instruction ordering from grasp and release failures. [Table 15](https://arxiv.org/pdf/2612.11741v1#page=30)

### Related Papers

- [What FAR-1 tests about perception and spatial reasoning](/paper/p/2612.06623/)
- [How π₁ recovers from a packing error with two levels of reasoning](/paper/p/pi1/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇마다 시연을 기록하는 좌표계와 명령의 차원이 다르다. 사람이 물체를 옮기는 영상에는 같은 동작이 담겨도 로봇에 보낼 명령이 없다.
- **기여.** Awomo-0.5I는 짧은 동작이 끝났을 때 보일 장면 한 장과 그동안 실행할 명령을 함께 예측한다. 다른 모델인 Awomo-0.5V는 그동안의 변화를 비디오로 예측한다.
- **핵심 설계.** 이미지 모델은 80차원 동작 하나를 128채널 image patch 하나와 같은 너비로 맞춰 이미지 생성기의 입출력층을 재사용한다. 각 자료가 실제로 제공하는 동작 좌표만 학습에 반영한다.
- **검증.** 실물 Piper에서 Awomo-0.5I는 55/69건, π0.5는 45/69건을 완수했다. 학습 때와 같은 조건에서 블록 하나를 접시에 넣는 과제는 두 모델 모두 전부 성공했다. 학습에서 제외한 복합 지시 여섯 개에서는 각각 5건과 0건을 완수했다.
- **한계.** 복합 지시는 각각 한 번씩 평가했다. 학습에서 뺀 조건인 ‘기준 블록 왼쪽에 놓기’와 ‘세 번째 서랍 열기’는 비교한 모델 모두 실패했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 접시 안에 놓인 파란 블록은 어떻게 다음 목표가 되나

실물 Piper에 오른쪽 gripper로 파란 블록을 흰 접시에 넣고, 이어 그 위에 빨간 블록을 쌓으라고 지시한다. 로봇은 블록 하나를 접시에 넣는 시연과 두 블록을 포개는 시연을 각각 보았다. 두 과제를 이어 붙이면 첫 동작의 결과가 다음 동작의 목표를 바꾼다. 파란 블록을 처음 집은 자리는 이미 비어 있다. 빨간 블록을 놓을 곳은 로봇이 방금 접시 안에 내려놓은 파란 블록 위다. Piper 적응 학습에는 물체 집기, 용기 안에 놓기, 다른 물체와의 상대 위치에 놓기, 서랍 닫기와 열기의 다섯 종류에 걸쳐 단일 목표 시연 3,921개를 사용했다. 복합 지시는 실물 평가에만 등장한다. 앞선 범용 pretraining의 curriculum에는 여러 skill을 이어 붙인 구간도 포함됐다. [§3.3.2](https://arxiv.org/pdf/2612.11741v1#page=15) · [§6.1](https://arxiv.org/pdf/2612.11741v1#page=25)

운영자가 기준 영상과 같은 배치로 물체를 놓고 양팔을 시작 자세로 되돌린다. 실물 카메라는 정면 한 대와 양쪽 손목 각 한 대다. Piper의 상태는 라디안 단위의 관절 위치 12개와 미터 단위의 양쪽 gripper 벌어짐으로 구성한다. Awomo-0.5I는 세 장의 RGB 영상을 합친 320 × 288픽셀 화면, 현재 상태와 언어 지시를 받는다. 한 번 호출하면 앞으로 실행할 동작 24개와 마지막 동작 시점의 예상 화면 한 장이 함께 나온다. Piper에서는 동작 24개를 모두 15 Hz로 실행한 뒤 새 카메라 관측을 읽는다. 추론 시간을 제외하면 명령 한 묶음이 담당하는 동작은 1.6초 분량이다. 다음 묶음을 계산할 때는 직전 실행으로 물체가 실제 어디에 놓였는지 다시 볼 수 있다. [§§6.1–6.2](https://arxiv.org/pdf/2612.11741v1#page=26) · [표 21](https://arxiv.org/pdf/2612.11741v1#page=42) · [부록 C.2](https://arxiv.org/pdf/2612.11741v1#page=43)

그림 14(h)의 실물 기록에서 35.53초에는 파란 블록이 접시 안에 있다. 51.41초에는 오른쪽 gripper가 접시 위에 와 있고, 59.78초의 마지막 화면에서는 빨간 블록이 파란 블록 위에 놓여 있다. 운영자는 파란 블록을 먼저 접시에 넣었고 두 블록이 접시 안에서 포개진 경우에 성공 1건을 기록한다. 같은 두 블록을 접시에 나란히 두었다면 그림 14(g)의 ‘둘 다 접시에 넣기’는 완수해도 (h)의 목표는 남는다. 이 복합 과제는 목표를 완수하면 종료하고, 120초 안에 끝내지 못하면 실패로 기록한다. 빨간 블록을 먼저 넣고 노란 블록을 쌓는 다른 지시에서는 실패했다. 표 15에는 최종 판정만 있어 어느 쪽 블록을 집거나 놓는 과정에서 실패했는지 알 수 없다. [§6.1](https://arxiv.org/pdf/2612.11741v1#page=26) · [그림 14(g,h)](https://arxiv.org/pdf/2612.11741v1#page=29) · [표 15](https://arxiv.org/pdf/2612.11741v1#page=30)

{% assign rollout = page.figures[2] %}
{% include paper-figure.html figure=rollout lang="ko" %}

### 이미지 생성기에서 로봇 명령을 꺼내는 법

여러 로봇을 함께 학습하려면 학습 예시가 바뀌어도 출력 벡터의 각 자리가 무엇을 가리키는지 같아야 한다. 저자들은 왼팔과 오른팔에 각각 29차원을 배정해 관절각, end-effector 위치, 여섯 수로 표현한 회전, gripper 닫힘 정도와 예비 공간을 담았다. 여기에 base·torso·head와 추가 예비 공간을 더하면 80차원이다. End-effector의 위치와 회전은 앞쪽이 X축, 왼쪽이 Y축, 위쪽이 Z축인 로봇 좌표계로 표현한다. 각 데이터셋에서 동작 좌표별 1·99 분위수로 범위를 맞추고 −1부터 1 사이로 잘라 해당 자리에 넣는다. 실행할 때는 반대로 그 로봇이 사용하는 좌표만 뽑아 원래 명령 단위로 환산한다. 사람이 든 gripper도 추적한 말단 자세를 같은 자리에 채울 수 있다. 로봇 관절각처럼 측정할 수 없는 값은 mask에 표시한다. [§3.2.1](https://arxiv.org/pdf/2612.11741v1#page=11) · [정규화](https://arxiv.org/pdf/2612.11741v1#page=12) · [부록 A](https://arxiv.org/pdf/2612.11741v1#page=40)

이미지 모델의 출발점은 FLUX.2-klein-base-4B다. Qwen3-VL에 현재 화면과 문장을 순서대로 넣고 9·18·27번째 층의 특징을 이어 붙여 문맥을 만든다. 현재 로봇 상태를 변환한 token 하나도 여기에 들어간다. Qwen3-VL 가중치는 pretraining에서 고정하고, downstream fine-tuning에서는 중간 목표가 있는 benchmark에 한해 학습한다. 별도의 고정된 autoencoder가 현재 화면을 참조용 patch들로 압축한다. 학습 때는 시연에서 동작 묶음의 끝과 시간이 맞는 프레임을 골라 예측할 영상 patch도 만든다. 영상 patch 하나의 너비는 128채널이다. 80차원 동작 하나에 0을 48개 덧붙이면 영상과 같은 너비가 된다. 결국 현재의 깨끗한 참조 영상, 노이즈를 섞은 미래 영상과 동작 묶음을 한 transformer에 나란히 넣을 수 있다. [그림 2](https://arxiv.org/pdf/2612.11741v1#page=5) · [§2.1](https://arxiv.org/pdf/2612.11741v1#page=6)

영상 patch와 동작 patch는 같은 입력 projection을 거친다. 앞의 double-stream block 5개에서 문맥과 영상·동작의 특징이 attention으로 정보를 주고받는다. 이어지는 single-stream block 20개는 모든 token에 같은 가중치를 쓴다. 출력 projection도 공유한다. 미래 영상 자리에서는 영상의 velocity를, 동작 자리에서는 앞 80채널을 읽어 동작의 velocity를 얻는다. 여기서 velocity는 노이즈와 목표 사이를 오가는 경로에서의 변화 방향을 뜻한다. 이 방향을 적분하고 원래 로봇 단위로 되돌리면 실행 명령이 나온다. 여러 묶음을 한꺼번에 학습할 때 각 묶음은 자기 시작 시각까지의 실제 영상과 자기 묶음 안의 noisy target을 참조할 수 있다. 이 attention mask 덕분에 뒤에서 벌어질 일의 정답을 미리 본 채 현재 동작을 맞히는 일이 없다. [§§2.1–2.3](https://arxiv.org/pdf/2612.11741v1#page=6) · [그림 3](https://arxiv.org/pdf/2612.11741v1#page=7)

### 사람 영상과 로봇 시연은 loss의 어느 부분을 담당하나

깨끗한 미래 영상의 latent나 시연 동작 배열을 y라고 하자. Flow matching은 영상과 동작에 공통 시각 t를 뽑고, 각각 독립적으로 뽑은 가우시안 노이즈 ε를 섞어 (1 − t)y + tε를 입력으로 만든다. 맞혀야 할 방향은 ε − y다. 영상에서의 제곱 오차와 동작에서의 제곱 오차에 각각 가중치를 곱해 합친다. 동작 오차는 그 장비가 유효한 값을 제공하는 좌표에서만 계산하고, 유효 좌표 수와 chunk 길이로 나눈다. 로봇 명령이 없는 일반 1인칭 영상은 동작 항 전체의 가중치를 0으로 둔다. 실행 시에는 t = 1의 노이즈에서 출발해 예측한 방향을 따라 t = 0까지 역으로 적분한다. Piper에서 16회의 denoising step을 거치면 예상 영상과 동작이 함께 나온다. 그 동작을 실행하고 다시 받은 실제 장면이 다음 호출의 입력이다. [§2.4와 식 1–4](https://arxiv.org/pdf/2612.11741v1#page=7) · [표 21](https://arxiv.org/pdf/2612.11741v1#page=42)

표 1에 집계한 자료는 총 36,800시간, 약 750만 episode다. 학습 표본을 뽑는 가중치는 실물 로봇 30%, 시뮬레이션 30%, 사람이 계측용 gripper를 들고 수행한 UMI 시연 20%, 일반 1인칭 영상 20%다. UMI는 여러 카메라로 추적한 말단 자세와 encoder가 측정한 gripper 간격을 같은 시각에 맞춰 위치·회전·닫힘 정도를 지도할 수 있다. 일반 영상에서 블록이 들리는 장면은 그때 영상이 어떻게 변하는지를 가르친다. 비디오 모델 Awomo-0.5V는 Wan2.2-TI2V-5B에 동작 전용 입력층과 출력층을 학습시켜, 앞으로의 여러 프레임과 대응하는 동작을 함께 복원한다. Piper에서는 5 Hz로 수집한 과거 25프레임을 받아 이미지 모델과 마찬가지로 동작 24개를 실행한 뒤 다시 관측한다. [표 1](https://arxiv.org/pdf/2612.11741v1#page=8) · [§2.2](https://arxiv.org/pdf/2612.11741v1#page=6) · [부록 A](https://arxiv.org/pdf/2612.11741v1#page=40) · [부록 C.2](https://arxiv.org/pdf/2612.11741v1#page=43)

## 검증 결과

### Piper에서 추가로 성공한 열 건은 어떤 과제였나

평가 한 건에는 지시 하나와 물체의 초기 배치, 팔의 시작 자세가 지정된다. 네 모델이 같은 Piper 시연 3,921개로 적응하고 같은 기준 장면·시간 제한·수동 이진 채점으로 평가받았다. 단일 목표에는 60초가 주어졌다. Awomo-0.5I가 π0.5보다 더 성공한 열 건 가운데 다섯 건은 학습에 등장한 상대 위치에 블록을 놓는 과제에서, 나머지 다섯 건은 복합 지시에서 나왔다. 두 모델은 미지 조건의 단일 목표 19건 중 같은 11건을 완수했다. 익숙한 조건에서도 블록 하나를 접시에 넣거나 서랍을 조작하는 과제는 동점이었다. 상대 위치에 놓기에서 벌어진 15/20 대 10/20의 차이가 이 구간의 전체 격차를 설명한다. [§6.1](https://arxiv.org/pdf/2612.11741v1#page=26) · [표 12–13](https://arxiv.org/pdf/2612.11741v1#page=27)

| 실물 Piper 평가 | π0.5 | DreamZero | Awomo-0.5V | Awomo-0.5I |
| --- | --- | --- | --- | --- |
| 익숙한 조건의 단일 목표 | 34/44 | 28/44 | 36/44 | 39/44 |
| 미지 조건의 단일 목표 | 11/19 | 8/19 | 10/19 | 11/19 |
| 지정한 두 블록을 한 접시에 놓기, 순서 자유 | 0/4 | 0/4 | 2/4 | 4/4 |
| 먼저 접시에 넣고 그 위에 쌓기, 순서 지정 | 0/2 | 0/2 | 0/2 | 1/2 |
| 전체 | 45/69 (65.2%) | 36/69 (52.2%) | 48/69 (69.6%) | 55/69 (79.7%) |

표의 복합 지시 두 행은 원문 표 15의 여섯 문장을 목표 관계에 따라 나눈 것이다. 색깔이나 용기가 바뀌어도 물체를 집어 담는 목표는 익숙하다. 새로운 색 블록을 흰 접시에 넣는 과제는 π0.5와 Awomo-0.5I 모두 4/4, 처음 보는 검은 바구니에 넣는 과제는 네 모델 모두 4/4였다. 공간 관계나 서랍에 요구하는 동작이 바뀌면 양상이 달라진다. 학습에는 기준 블록의 앞·뒤·오른쪽·위에 놓는 시연이 있었다. 처음 요구한 왼쪽 배치는 네 모델 모두 0/5였다. 세 번째 서랍은 학습에서 닫아 보기만 했다. 평가에서 열어 보라고 하면 익숙한 서랍은 열던 네 모델 모두 0/3이었다. [표 14](https://arxiv.org/pdf/2612.11741v1#page=28) · [표 15](https://arxiv.org/pdf/2612.11741v1#page=30)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="ko" %}

실물 비교에서 달라진 요소는 여러 개다. Awomo-0.5I에는 적응 학습 46,500회를 적용했다. Awomo-0.5V와 DreamZero는 각각 24,800회였고, DreamZero는 비디오로 사전학습한 Wan2.2에서 시작했다. π0.5는 로봇으로 사전학습한 공식 checkpoint에서 시작해 18,006회 학습했고, 실물에서는 한 번에 예측한 동작 50개 중 앞 20개를 실행했다. 이처럼 초기 가중치, 학습량, 입력 관측과 제어 주기가 다르므로 실물 점수는 완성된 각 policy를 비교한 결과다. 그림 8은 초기 가중치만 달리했을 때의 효과를 볼 수 있다. 같은 LIBERO-Plus 10% 평가 부분집합에서 이미지 모델의 코드·적응 데이터·최적화 설정을 고정했다. 원래 FLUX 가중치에서 시작할 때와 로봇·사람 자료로 pretraining한 가중치에서 시작할 때 success rate가 1,000회 업데이트 뒤 54.0% 대 84.6%, 12,000회 뒤 85.9% 대 92.5%였다. 같은 그림의 비디오 모델 실험에서는 학습 설정도 바뀐다. [§4.2와 그림 8](https://arxiv.org/pdf/2612.11741v1#page=17) · [실물 설정](https://arxiv.org/pdf/2612.11741v1#page=27) · [부록 C](https://arxiv.org/pdf/2612.11741v1#page=43)

### 시뮬레이션에서는 무엇이 전이됐나

다섯 simulation benchmark에는 각기 따로 적응한 policy를 사용했다. RoboCasa365는 Human300 시연으로 학습한 뒤 주방 과제 50개를 각각 30회 실행했다. Awomo-0.5I의 success rate는 익숙한 단일 과제 86.5%, 익숙한 조합 58.8%, 미지 조합 45.2%였고, 전체 1,500회에서 64.4%였다. LIBERO-Plus는 각 조건에 속한 장면 수가 달라도 일곱 가지 교란 범주에 같은 가중치를 준다. 이미지 모델의 95.9%와 비디오 모델의 92.5%는 장면 10,030개를 한 번씩 실행해 계산한 범주 평균이다. RoboDojo의 다섯 능력 범주 평균에는 중간 진척도 점수도 있다. 이미지 모델은 평균 35.3점을 얻었고, 과제를 끝까지 완수한 비율은 29.6%였다. [표 4](https://arxiv.org/pdf/2612.11741v1#page=19) · [표 5](https://arxiv.org/pdf/2612.11741v1#page=20) · [표 6](https://arxiv.org/pdf/2612.11741v1#page=21) · [부록 B.1–B.3](https://arxiv.org/pdf/2612.11741v1#page=41)

MolmoSpaces에서는 과제에 따라 유리한 모델이 바뀐다. 문처럼 움직이는 부분을 여는 과제에서는 비디오 모델이 62.4%, 이미지 모델이 49.3%였고, 물체를 집어 옮기는 과제에서는 이미지 모델이 71.0%, 비디오 모델이 58.9%였다. 네 종류의 과제를 같은 비중으로 집계하면 각각 비디오 모델 73.4%, 이미지 모델 73.0%다. RoboTwin 2.0의 별도 실험에서는 같은 양의 pretraining 자료 중 일부를 일반 사람 영상으로 바꿨다. 초기 버전 비디오 모델이 사용할 UMI 500시간은 공통으로 두고, 나머지 500시간을 UMI로 채운 경우와 1인칭 영상으로 채운 경우를 비교했다. Pretraining 횟수와 로봇 시연을 이용한 fine-tuning 조건은 같았다. 50과제에서 과제당 10회씩 수행하는 평가를 세 번 반복한 평균 clean success rate는 앞 조건이 20.0%, 뒤 조건이 25.2%였다. 동작 라벨을 줄이더라도 이 혼합비에서는 영상으로 얻는 정보가 과제 성공에 기여했다. [§4.3](https://arxiv.org/pdf/2612.11741v1#page=17) · [표 3](https://arxiv.org/pdf/2612.11741v1#page=18) · [표 7](https://arxiv.org/pdf/2612.11741v1#page=22)

## 추가 분석

사람 시연에서 로봇 policy를 학습할 때는 ‘측정한 값이 0인 동작’과 ‘측정할 수 없는 동작’을 구별해야 한다. Awomo는 일반 영상에서도 시각 목표를 유지하고, 동작을 측정할 수 있는 자료의 해당 좌표에만 동작 loss의 gradient를 준다. 저자들은 이 구조에서 사람 자료가 다지 손의 손가락 명령이나 mobile base 동작을 직접 지도할 수 없고, 매번 미래 영상까지 생성하는 비용이 재계획 빈도를 제한한다고 짚는다. 공개된 RoboDojo 배포본에는 추론용 가중치와 짝이 맞는 정규화 통계가 포함되어 있으며, 해당 모델 카드는 평가 전용 사용 조건을 명시한다. [§8](https://arxiv.org/pdf/2612.11741v1#page=31) · [저자 코드](https://github.com/Awomo-WestlakeDI/Awomo-0.5) · [RoboDojo 모델 카드](https://huggingface.co/Auwomo/Awomo-0.5-Robodojo)

**확인 제안.** 순서가 있는 두 Piper 지시를 같은 초기 배치들에서 반복한 뒤, 받침 블록과 위에 놓을 블록의 색을 맞바꿔 본다. 받침을 접시에 넣었는지, 두 블록을 쌓았는지, 놓은 뒤에도 포개진 상태가 유지됐는지 차례로 기록하면 지시 순서를 놓친 경우와 파지·놓기에 실패한 경우를 구분할 수 있다. [표 15](https://arxiv.org/pdf/2612.11741v1#page=30)

### 관련 논문

- [FAR-1이 시각 인식과 공간 추론을 평가한 조건](/paper/p/2612.06623/)
- [π₁이 두 단계의 추론으로 포장 실수를 복구하는 방법](/paper/p/pi1/)
