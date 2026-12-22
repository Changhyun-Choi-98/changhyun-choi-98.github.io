---
layout: paper-brief
nav_exclude: true
section: paper
title: "Scaling Robotic Problem Solving Agents through RL in Programmable Physical Worlds"
description: "How does task diversity affect PRIME? With 100 RL updates, scaling from 32 to 512 simulated environments raised zero-shot LIBERO success from 30.7% to 56.5%."
paper_id: arxiv:2612.33800
permalink: /paper/p/2612.33800/
comment_id: "paper-2612.33800"
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Xiaowen Qiu", "Qinhong Zhou", "Diyi Hu", "Keyue Jiang", "Zeyuan Yang", "Yuncong Yang", "Jiaben Chen", "Hongxin Zhang", "Chunru Lin", "Aneesh Sathe", "Yian Wang", "Sunli Chen", "David Held", "Jiajun Wu", "Thomas L. Griffiths", "Yejin Choi", "Wojciech Matusik", "Joshua B. Tenenbaum", "Hanqing Zeng", "Chuang Gan"]
affiliations: ["University of Massachusetts Amherst", "Independent Researcher", "University College London", "Carnegie Mellon University", "Stanford University", "Princeton University", "Massachusetts Institute of Technology", "Meta"]
venue: "arXiv preprint"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.33800v1"
aliases: ["PRIME", "Qwen3.8-27B", "RoboLab-120", "RoboCasa"]
resource_links: []
summary: "PRIME learns to write Python for a robot by trying different tasks in simulation. At 100 RL updates, expanding from 32 to 512 task programs raised success on unseen LIBERO tasks from 30.7% to 56.5%."
summary_ko: "PRIME은 시뮬레이션에서 여러 과제를 풀며 로봇을 제어할 Python 코드를 학습한다. RL 업데이트를 100회로 고정하고 과제 생성 프로그램을 32개에서 512개로 늘리자 학습에 쓰지 않은 LIBERO의 성공률이 30.7%에서 56.5%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.failure-recovery, agent.replanning, modality.language, goal.generalization, repro.hyperparameters]
featured_tags: [system.code-as-policy, learning.online-rl, transfer.sim-to-real, metric.real-robot-success-rate]
conditions:
  - label: "PRIME · Qwen3.8-27B · binary reward across 512 procedural environments"
    source: "Sections 3.1–3.3, Figs. 2–3, Table 2, pp. 4–7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, adapt.full-fine-tuning, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, sim.mujoco, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, annotation.language-instruction, armmodel.franka-panda, armmodel.ur5e, armmodel.xarm-7, action.policy-code, action.cartesian-pose, action.gripper-command, task.pick-and-place, task.grasping, execution.closed-loop, protocol.automated-scoring]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "PRIME · four held-out simulation benchmarks including LIBERO and RoboDojo"
    source: "Sections 4.1–4.2, Table 3, pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.robodojo, armcount.single-arm, armcount.bimanual, exposure.held-out, exposure.zero-shot, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, action.policy-code, metric.success-rate]
  - label: "Base · same prompt, Python interface, instructions and control budgets"
    source: "Sections 4.1–4.2, Table 3, pp. 7–8"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, bench.robodojo, exposure.zero-shot, probe.matched-baseline, protocol.closed-loop-rollout, action.policy-code, metric.success-rate]
  - label: "PEAR · reported pose policy reference trained on LIBERO"
    source: "Table 1, p. 4 and Table 3, p. 8"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, action.cartesian-pose, metric.success-rate]
  - label: "Nested 32, 128 and 512 training environments · transfer to LIBERO and RoboCasa"
    source: "Section 4.3, Fig. 5, p. 8"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, dataquality.diversity, dataquality.data-scaling, exposure.zero-shot, metric.success-rate]
  - label: "One pose per turn vs Python · training through step 30"
    source: "Section 4.4, Table 4, pp. 8–9"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, learning.online-rl, action.cartesian-pose, action.policy-code, probe.controlled-ablation, metric.training-time, metric.success-rate]
  - label: "PRIME · single-shot billiards with front and wrist RGB"
    source: "Sections 4.5–4.6, Tables 5–6, pp. 9–11"
    tags: [methodrole.proposed-method, evalenv.simulation, action.policy-code, task.tool-use, eef.tool, exposure.zero-shot, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Qwen3.8-27B before robot RL · identical billiards interface and inference budget"
    source: "Section 4.5, Table 5, pp. 9–10"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, probe.matched-baseline, action.policy-code, task.tool-use, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
  - label: "PEAR, RoMA and Fast-RUA · system comparisons in billiards"
    source: "Section 4.5, Table 5, pp. 9–10"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, task.tool-use, metric.success-rate]
  - label: "Direct shots · offline aim recomputed with the true pocket"
    source: "Section 4.5, Table 6, pp. 10–11"
    tags: [protocol.offline-evaluation, probe.error-analysis, probe.counterfactual-test, metric.pose-error, datasource.simulation-data]
  - label: "Missed grasps and fresh observation requests · LIBERO and RoboLab-120 logs"
    source: "Section 4.6, Table 7, pp. 11–12"
    tags: [protocol.offline-evaluation, task.grasping, datasource.simulation-data, bench.libero, probe.error-analysis, dataunit.episode]
  - label: "PRIME · xArm7 · five tasks with matched placements"
    source: "Section 4.7, Table 8 and Fig. 7, pp. 13–14"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armmodel.xarm-7, armcount.single-arm, embodiment.fixed-base-arm, modality.language, task.pick-and-place, task.grasping, action.policy-code, action.gripper-command, action.cartesian-pose, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
  - label: "Base · same 25 xArm7 placements"
    source: "Section 4.7, Table 8, p. 13"
    tags: [methodrole.baseline, modelname.qwen, evalenv.real-robot, armmodel.xarm-7, armcount.single-arm, action.policy-code, probe.matched-baseline, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
  - label: "xArm7 · plotting a formula and three other extended demonstrations"
    source: "Figs. 1, 6–7 and Section 4.7, pp. 1, 12–14"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.xarm-7, armcount.single-arm, transfer.sim-to-real, task.tool-use, action.cartesian-pose, action.policy-code, protocol.qualitative-demo]
  - label: "PRIME with segmentation, grasp sampling and collision avoidance added at inference"
    source: "Table 3, p. 8 and Section 4.8, p. 14"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.robodojo, agent.tool-use, exposure.zero-shot, metric.success-rate]
  - label: "Nine non-robot benchmarks before and after post-training"
    source: "Section 4.8, Table 9, p. 14"
    tags: [evalenv.software-benchmark, evalcoverage.multi-domain-evaluation, metric.task-score, statistics.confidence-interval]
figures:
  - image: "/paper/p/2612.33800/images/board.png"
    alt:
      en: "An xArm7 reads the axes, computes a curve of 723 poses and draws it on the board."
      ko: "xArm7이 좌표축을 읽고 723개 pose를 계산해 보드에 곡선을 그리는 장면"
    caption:
      en: "Read the outputs under turns 8, 13 and 16. The origin is measured in pixels, the path in meters and the tracking error in millimeters. The scores at right come from separate simulations."
      ko: "8·13·16번째 turn의 출력 단위가 각각 픽셀, m, mm로 달라진다. 오른쪽 성공률은 별도의 시뮬레이션 평가에서 얻었다."
    locator: "Fig. 1 · PDF p. 1"
    source: "https://arxiv.org/pdf/2612.33800v1#page=1"
  - image: "/paper/p/2612.33800/images/sorting.png"
    alt:
      en: "A Panda sorts cartons and film cartridges, an xArm7 sorts pawns and pears, and a UR5e sorts checkers and blocks."
      ko: "Panda의 우유 팩과 필름통, xArm7의 체스 폰과 배, UR5e의 체커 말과 블록으로 달라진 분류 과제"
    caption:
      en: "Each inset shows different objects for the same sorting rule. All three scenes come from one program, so they count as one environment in the scaling experiment."
      ko: "확대 영역마다 물체가 바뀌어도 두 종류를 나누는 규칙은 같다. 세 장면을 한 프로그램이 만들었으므로 환경 수를 늘리는 실험에서는 하나로 센다."
    locator: "Fig. 3 · PDF p. 6"
    source: "https://arxiv.org/pdf/2612.33800v1#page=6"
  - image: "/paper/p/2612.33800/images/scaling.png"
    alt:
      en: "LIBERO and RoboCasa success rates at 32, 128 and 512 training environments"
      ko: "학습 환경 수가 32개, 128개, 512개일 때 LIBERO와 RoboCasa의 성공률"
    caption:
      en: "The open markers denote the untrained baseline for robot control. Compare the solid segments at equal update counts. The final expansion adds 15.0 points on LIBERO and 3.1 on RoboCasa."
      ko: "빈 표식은 로봇 학습 전의 값이다. 업데이트 수를 맞춘 실선의 마지막 구간에서 LIBERO는 15.0%p, RoboCasa는 3.1%p 오른다."
    locator: "Fig. 5 · PDF p. 8"
    source: "https://arxiv.org/pdf/2612.33800v1#page=8"
---

## At a Glance

- **Problem.** A gripper can close exactly as commanded and still come up empty. When should the agent stop moving and look again?
- **Contribution.** PRIME learns to choose what to measure and how far to move by writing Python across multiple turns.
- **Novelty.** One agent programs the tasks and their success checks. Another learns from a single binary outcome per attempt, including turns spent only on computation.
- **Evidence.** At the same 100 updates, increasing the number of training environments from 32 to 512 lifted zero-shot LIBERO success by 25.8 percentage points.
- **Limitation.** A physical xArm7 completed 23 of 25 scored trials. Longer tasks such as drawing a curve were separate demonstrations with detailed instructions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How does a formula become one motion command?

On the whiteboard in Figure 1, positive x points toward the left of the camera image. A program that simply added the horizontal coordinate of the curve to the pixel column would draw it in the wrong direction. The xArm7 has to read both the formula on a card and the coordinate system someone drew by hand.

On turn 8, PRIME fits lines to the ink along the two axes. Their intersection gives the origin at pixel (744.2, 436.7). The x tick marked +3 sits at column 611 and the one marked −3 at column 868. The y ticks establish the other direction. The two scales reported later are 0.047 and 0.048 meters per unit. These measurements let the program express each step along a mathematical axis as a displacement on the board. [Figure 1a–b](https://arxiv.org/pdf/2612.33800v1#page=1)

On turn 13, Python samples angles from 0 to 2π, evaluates the radius `exp(sin θ) − 2 cos(4θ)` and converts each sample into a pair of coordinates. Starting at the board origin, it adds the corresponding multiples of the two axis vectors and sets the height from the board surface. Lowering the pen and lifting it again bring the path to 723 poses over 1.759 meters.

On turn 16, PRIME sends all 723 poses in one call and requests a speed of 0.15 meters per second. The call to `move_tcp_path` reports that the target was reached, with a maximum tracking error of 3 mm. That value describes how well the arm followed the requested path. The robot could still track an incorrectly transcribed curve. The authors present the drawing as a demonstration outside their scored trials. [Figure 1c](https://arxiv.org/pdf/2612.33800v1#page=1) · [Section 4.7](https://arxiv.org/pdf/2612.33800v1#page=14)

### What persists between turns?

Each turn gives Qwen3.8-27B the robot state and RGB images from all cameras. The model submits one program through `python_exec`. Inside Python, it can read RGB-D arrays and camera parameters, turn depth into a point cloud with `get_cloud`, or return an annotated image with `show`. No external learned detector or grasp model supplies targets during training. Variables and functions persist for the episode, so the estimated origin remains available when the agent constructs the path. [Section 3.1](https://arxiv.org/pdf/2612.33800v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.33800v1#page=5)

The program can end early with `look()` to get fresh images, or execute a sequence of motions. The default interface linearly interpolates the poses and uses cuRobo to solve the entire path jointly, without obstacle avoidance. The next turn brings new images, printed values and any execution error. If a grasp knocks a block sideways, the agent can remeasure it before trying again. In benchmark evaluation, calling `finish` or exhausting the turn or control-step budget ends the attempt. The benchmark decides success independently. [Evaluation protocol](https://arxiv.org/pdf/2612.33800v1#page=7)

### A program that grades the robot

{% assign sorting = page.figures[1] %}
{% include paper-figure.html figure=sorting lang="en" %}

Imagine the xArm7 has put every chess pawn into the correct container but left one pear on the table. The sorting program gives zero. To earn one, every item must rest inside the container assigned to its kind. The robot chooses the order and the grasps. A separate coding agent proposes the instruction, scene distribution, possible shortcuts and checker. A human reviews the proposal, and a scripted solution on one instance tests when the checker first passes. The policy never receives that script. [Section 3.2](https://arxiv.org/pdf/2612.33800v1#page=5) · [Figure 3](https://arxiv.org/pdf/2612.33800v1#page=6)

Across 512 MuJoCo programs, resets vary the objects, room, external camera pose and robot, drawing from Franka Panda, UR5e, xArm7 and ARX X5. Calibration perturbations and depth noise change the measurements. For each sampled instance, eight attempts start from the same scene. Simulator success, a finish call or a limit on turns, control steps or generated tokens ends a training episode.

Suppose two attempts succeed. The group mean reward is 0.25. Subtracting that mean from each reward and dividing by the group standard deviation gives positive advantages to the two successes and negative ones to the six failures. Every reasoning and code token gets its episode’s advantage, including the early decision to measure an axis. Images and tool outputs only condition the prediction. This token-averaged REINFORCE update favors the successful sequences without identifying which individual measurement mattered. [Section 3.3](https://arxiv.org/pdf/2612.33800v1#page=6)

Uniform groups provide no contrast. Sampling continues until 32 mixed groups supply 256 episodes per update. Training uses score centering for asynchronous rollouts, with no ratio clipping, KL penalty or entropy bonus. AdamW updates all parameters at a learning rate of 10⁻⁶ for 100 steps, without demonstrations or supervised fine-tuning. [Training setup](https://arxiv.org/pdf/2612.33800v1#page=7)

## Evidence

### What did adding environments buy?

The authors trained on nested sets of 32, 128 and 512 task programs. Each run used 100 updates of 256 retained episodes, so each optimizer saw 25,600 episodes. As the set grew, each program was sampled less often on average. This comparison holds the amount of experience used for updates fixed. The total number of attempted rollouts, including discarded groups, can still differ. [Section 4.3](https://arxiv.org/pdf/2612.33800v1#page=8)

{% assign scaling = page.figures[2] %}
{% include paper-figure.html figure=scaling lang="en" %}

LIBERO success rose from 30.7% to 41.5% to 56.5% across the three training sets. RoboCasa went from 16.7% to 30.2% to 33.3%. Most of the RoboCasa gain arrived by 128 programs. On LIBERO the largest increment came in the final expansion. Both results support training on a wider range of objectives, with different returns on the same expansion.

Early successes also determine how quickly a batch fills. On the same 512 environments with the same RL recipe, a model emitting one end-effector pose per turn reached 9% training success at step 30 versus 19% for code. Each pose update took roughly 400 minutes versus 40–60 for code. The authors attribute part of the gap to more all-failure groups. They stopped the pose run at step 30, leaving its performance after 100 updates unknown. [Table 4](https://arxiv.org/pdf/2612.33800v1#page=9)

### What changes when the interface stays fixed?

Base is the same Qwen3.8-27B before robot RL. Both agents received the same Python tools, prompt, instructions and budgets within each simulated benchmark. Each benchmark supplied its own success check. Table 3 gives percentages without episode counts. [Section 4.1](https://arxiv.org/pdf/2612.33800v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.33800v1#page=8)

| Held-out simulation | Evaluation condition | Base → PRIME | Gain |
| --- | --- | --- | --- |
| LIBERO | Extended control budget | 19.0% → 56.5% | 37.5 points |
| RoboLab-120 | Default protocol | 25.8% → 46.4% | 20.6 points |
| RoboDojo | Extended budget, detailed instructions | 2.1% → 11.7% | 9.6 points |
| RoboCasa | Extended budget, implicit success conditions made explicit | 10.4% → 33.3% | 22.9 points |

[PEAR trained its pose policy on LIBERO](/paper/p/2611.18562/), so its reported 74.4% there answers a different question. RoboLab-120 was held out by both studies. PEAR reported 37.3% under the default protocol. Adding SAM 3 segmentation, GraspGen sampling and collision avoidance to PRIME at test time raised its RoboLab-120 result from 46.4% to 51.7% without further updates. All three tools changed together. [Section 4.8](https://arxiv.org/pdf/2612.33800v1#page=14)

### Where does a good calculation turn into a bad shot?

In simulated billiards, Base and PRIME get calibrated front and wrist RGB images without depth. Even grazing the white ball during setup uses up the only shot. Across 25 mixed direct, 25 narrow direct and 25 cushion layouts, success rose from 17.3% to 36.0%. For narrow direct shots the allowed angles span only 1.0° to 2.4° per layout. Success there rose from 3/25 to 9/25. [Section 4.5](https://arxiv.org/pdf/2612.33800v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.33800v1#page=10)

On the 50 direct layouts, Base explicitly computed collision geometry every time. PRIME did so 98% of the time. Yet a final plan aimed inside the successful angular window appeared in 32% versus 60% of trials. The paddle first moved the white ball during the intended stroke in 54% versus 72%, and actual success was 20% versus 38%. These are separate observations on the attempts. A correctly aimed stroke can still fail during setup. [Table 6](https://arxiv.org/pdf/2612.33800v1#page=10)

The authors also recomputed the aim offline. They used each agent’s ball estimates to find where the white ball must meet the red one to send it toward the true pocket, assuming ideal execution at a reference speed. The fraction of directions inside the window rose from 58% to 70%. Better localization helps explain the change. In one blocked layout the agents’ estimates of all three balls agreed within 1.5 mm. Base recognized the blocked shot but never computed an alternative. PRIME tested alternative routes in Python and banked the red ball off the near cushion to score. [Section 4.6](https://arxiv.org/pdf/2612.33800v1#page=11)

### Fewer motion turns, more checks after failure

In successful LIBERO episodes, motion turns fell from 14.7 to 8.0 while other turns barely changed, from 8.6 to 8.4. The authors classified a closed gripper wider than 5 mm as holding something. After a miss, explicit requests for a fresh observation before retrying rose from 67.3% to 95.2%. This measures when the agent looks again. The width test alone cannot identify the held object. [Table 7](https://arxiv.org/pdf/2612.33800v1#page=12)

On a physical xArm7 with wrist and external cameras, a human judged five matched placements per task. Base and PRIME succeeded on 2 versus 5 block stacks, 2 versus 4 cup swaps, 0 versus 4 marker placements, 0 versus 5 pump tasks and 3 versus 5 arch transfers. That totals 7/25 versus 23/25, a 64-point gain. The pump task required counting objects or comparing line lengths before pressing. Mixing dyes, drawing, stacking planks and scooping sand were separate demonstrations. [Table 8](https://arxiv.org/pdf/2612.33800v1#page=13) · [Demonstrations](https://arxiv.org/pdf/2612.33800v1#page=14)

## Further Analysis

PRIME lets a policy commit to a long path when geometry is stable and spend another turn measuring when a failed grasp changes the scene.

**Limitation (authors).** Reasoning remains slow, long episodes degrade it, and the reward places no cost on extra turns. [Section 5](https://arxiv.org/pdf/2612.33800v1#page=15)

**Proposed check.** Replay identical missed grasps with and without a fresh measurement before retrying, then compare correct pickups and elapsed time at several object displacements.

### Related Papers

- [How Fast-RUA measures a tile through a dedicated tool](/paper/p/2612.06021/) illustrates a different division of work between Python and the model.
- [How PEAR-Go discounts excess reasoning on successful attempts](/paper/p/2612.29072/) gives a concrete comparison for PRIME’s binary reward.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 명령대로 닫혀도 손 안이 비어 있을 수 있다. 로봇은 어느 시점에 동작을 멈추고 장면을 다시 봐야 할까?
- **기여.** PRIME은 여러 turn에 걸쳐 Python 코드를 작성하면서 측정할 대상과 한 번에 움직일 거리를 선택하는 법을 배운다.
- **Novelty.** 한 agent가 과제와 성공 판정 규칙을 프로그램으로 만든다. 로봇을 제어하는 agent는 계산만 한 turn까지 포함해 시도 전체에 주어진 이진 보상으로 학습한다.
- **검증.** RL 업데이트를 100회로 고정하고 학습 환경을 32개에서 512개로 늘리자 LIBERO의 zero-shot 성공률이 25.8%p 올랐다.
- **한계.** 실물 xArm7은 채점한 25회 중 23회 성공했다. 곡선 그리기처럼 더 긴 과제는 자세한 지시를 제공한 별도 시연이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 카드의 수식이 어떻게 동작 명령 하나가 될까?

Figure 1의 화이트보드를 카메라로 보면 x값이 커지는 방향이 화면 왼쪽이다. 곡선의 가로 좌표를 영상의 열 번호에 그대로 더하면 반대 방향으로 그리게 된다. xArm7이 수식을 읽고도 곧장 출발할 수 없는 이유다. 사람이 손으로 그려 둔 두 축이 어디서 만나고 어느 쪽을 향하는지, 눈금 한 칸은 실제로 몇 cm인지부터 알아내야 한다.

8번째 turn에서 PRIME은 보드의 잉크 자국 중 각 축에 해당하는 점들에 직선을 하나씩 맞춘다. 두 직선의 교점인 픽셀 (744.2, 436.7)이 원점이다. x축의 +3은 611열, −3은 868열에 있다. y축에서도 눈금을 찾아 증가 방향을 정한다. 이후 출력된 두 축의 단위당 길이는 각각 0.047 m와 0.048 m다. 이렇게 구한 방향과 길이가 있어야 수식의 좌표가 한 단위 변할 때 펜 끝을 어느 쪽으로 얼마나 움직일지 정할 수 있다. [Figure 1a–b](https://arxiv.org/pdf/2612.33800v1#page=1)

13번째 turn에서는 0부터 2π까지 여러 각도 θ를 잡고 카드에 적힌 식 `exp(sin θ) − 2 cos(4θ)`으로 반지름을 계산한다. 반지름에 cos θ와 sin θ를 각각 곱하면 평면 좌표 한 쌍이 나온다. 보드의 원점에서 시작해 두 축의 단위 변위 벡터에 해당 좌표를 곱한 만큼씩 더한다. 위치별 보드 표면에 맞춰 높이를 정하고 앞뒤에 펜을 내리고 드는 구간까지 붙이니 총 723개 pose를 지나는 1.759 m의 경로가 된다.

16번째 turn에서 PRIME은 723개 pose를 한 번에 보내고 이동 속도를 0.15 m/s로 지정한다. `move_tcp_path`가 돌려준 결과는 목표 도달과 최대 추종 오차 3 mm다. 여기서 3 mm는 팔이 명령받은 경로를 얼마나 잘 따라갔는지 나타낸다. 처음에 수식을 잘못 읽고 계산한 경로라도 팔은 정확히 따라갈 수 있다. 저자들은 이 장면을 정성 시연으로 제시하고 실물 성공률 집계에서 제외했다. [Figure 1c](https://arxiv.org/pdf/2612.33800v1#page=1) · [§4.7](https://arxiv.org/pdf/2612.33800v1#page=14)

### 한 turn에서 구한 값을 다음 turn에 어떻게 쓸까?

Qwen3.8-27B는 매 turn 로봇 상태와 모든 카메라의 RGB 영상을 보고 `python_exec`로 프로그램 하나를 제출한다. Python 안에서는 RGB-D 배열과 카메라 파라미터를 읽고, `get_cloud`로 깊이에서 point cloud를 구하거나, `show`로 표시를 덧붙인 영상을 모델에 돌려줄 수 있다. 학습 중에는 외부에서 따로 학습한 검출기나 grasp 모델의 도움 없이 agent가 측정 코드를 직접 짠다. 변수와 함수가 episode 내내 유지되므로 경로를 만들 때 앞서 계산해 둔 원점을 다시 쓸 수 있다. [§3.1](https://arxiv.org/pdf/2612.33800v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.33800v1#page=5)

프로그램은 `look()`으로 끝내고 새 영상을 받을 수도 있고 여러 동작을 연달아 실행할 수도 있다. 기본 interface는 pose 사이를 선형 보간하고 cuRobo로 전체 경로를 한꺼번에 푼다. 이 설정에는 장애물 회피가 없다. 다음 turn에는 새 영상과 함께 앞서 출력한 값이나 실행 오류가 돌아온다. 파지에 실패하며 블록을 옆으로 밀었다면 위치를 다시 재고 재시도할 기회가 생긴다. Benchmark 평가에서는 모델이 `finish`를 호출하거나 turn 또는 제어 step 한도를 소진하면 시도가 끝난다. 실제 성공 여부는 각 benchmark의 판정기가 결정한다. [평가 절차](https://arxiv.org/pdf/2612.33800v1#page=7)

### 로봇이 푼 문제를 다른 프로그램이 채점한다

{% assign sorting = page.figures[1] %}
{% include paper-figure.html figure=sorting lang="ko" %}

가령 xArm7이 체스 폰을 모두 제 통에 넣었지만 배 한 개를 탁자에 남겼다고 하자. 이 분류 과제의 보상은 0이다. 모든 물체가 종류별로 지정된 용기 안에 놓여 있어야 1을 받는다. 어느 물체를 먼저 어떻게 집을지는 로봇이 정한다. 별도의 coding agent가 과제 지시문과 장면 분포, 성공 판정 규칙을 제안하고 의도와 다르게 통과할 편법도 검토한다. 사람이 제안을 검토한 뒤 고정된 한 장면에서 정해진 순서대로 움직이는 스크립트를 돌려 언제 처음 판정을 통과하는지 확인한다. 이 검증용 스크립트는 policy에 제공하지 않는다. [§3.2](https://arxiv.org/pdf/2612.33800v1#page=5) · [Figure 3](https://arxiv.org/pdf/2612.33800v1#page=6)

MuJoCo 환경 프로그램 512개는 초기화할 때 물체, 주변 공간, 외부 카메라 자세, 로봇을 바꾼다. 로봇 후보는 Franka Panda, UR5e, xArm7, ARX X5다. 카메라 보정값을 조금씩 바꾸고 깊이에도 잡음을 더한다. 학습할 때는 뽑힌 한 장면의 똑같은 초기 상태에서 여덟 번 시도한다. 시뮬레이터가 성공을 알리거나 모델이 종료를 선언하면 episode가 끝난다. Turn, 제어 step, 생성 token 중 하나라도 한도에 닿아도 끝난다.

여덟 번 중 두 번 성공했다고 가정하면 평균 보상은 0.25다. 각 보상에서 평균을 빼고 그룹의 표준편차로 나누면 두 성공에 양수, 여섯 실패에 음수인 advantage가 나온다. 각 episode에서 생성한 추론과 코드의 모든 token에 같은 advantage를 준다. 초반에 좌표축만 측정하기로 한 선택도 여기에 포함된다. 영상과 도구 출력은 예측의 문맥으로만 사용한다. Token 단위로 평균한 REINFORCE loss는 성공한 시도에서 생성한 문장과 코드의 확률을 높인다. 그중 어느 측정이 결정적이었는지까지 가려 주지는 않는다. [§3.3](https://arxiv.org/pdf/2612.33800v1#page=6)

여덟 번 모두 성공하거나 모두 실패하면 그룹 안에서 비교할 차이가 없다. 성공과 실패가 섞인 그룹 32개를 모을 때까지 더 뽑아 업데이트당 256개 episode를 확보한다. 비동기로 수집해 policy 버전이 조금씩 다른 문제는 score centering으로 보정한다. 확률비 clipping, KL penalty, entropy bonus는 쓰지 않는다. 시연이나 supervised fine-tuning 없이 AdamW로 전체 파라미터를 학습률 10⁻⁶에서 100회 업데이트한다. [학습 설정](https://arxiv.org/pdf/2612.33800v1#page=7)

## 검증 결과

### 학습 환경 수를 늘리면 무엇이 달라질까?

저자들은 32개 프로그램을 포함하는 128개 집합을 만들고, 이를 다시 512개로 확장했다. 세 모델 모두 매번 선별한 256개 episode로 100회 업데이트해 학습에 사용한 episode는 각각 25,600개다. 환경 수가 늘수록 프로그램 하나를 접하는 횟수는 평균적으로 줄어든다. 이 비교는 업데이트에 실제로 반영한 경험의 양을 맞췄다. 버린 그룹까지 포함해 로봇이 시도한 총횟수는 다를 수 있다. [§4.3](https://arxiv.org/pdf/2612.33800v1#page=8)

{% assign scaling = page.figures[2] %}
{% include paper-figure.html figure=scaling lang="ko" %}

세 조건에서 LIBERO 성공률은 30.7%, 41.5%, 56.5%로 올랐다. RoboCasa는 16.7%, 30.2%, 33.3%였다. RoboCasa에서는 환경을 128개로 늘렸을 때까지 전체 개선의 대부분이 나타났다. LIBERO는 128개에서 512개로 늘린 구간의 개선 폭이 가장 컸다. 더 다양한 목표로 학습한 효과는 양쪽에서 관찰되지만 같은 규모의 확장에서 얻은 이득은 다르다.

초기 policy가 성공을 얼마나 자주 경험하는지도 중요하다. 같은 512개 환경과 RL 학습법으로 turn마다 말단 pose 하나를 내는 모델을 학습하자 30번째 업데이트에서 학습 환경 성공률은 9%였다. 코드로 제어한 모델은 같은 시점에 19%였다. 업데이트 한 번에 걸린 시간은 pose 방식 약 400분, 코드 방식 40–60분이다. 저자들은 pose 방식에서 전부 실패해 버리는 그룹이 많았던 점을 시간 차이의 한 원인으로 꼽는다. Pose 실험은 30회에 중단해 100회 업데이트 후 성능은 알 수 없다. [Table 4](https://arxiv.org/pdf/2612.33800v1#page=9)

### 같은 Python 도구를 쓸 때 로봇 RL의 효과는 얼마나 클까?

Base는 로봇 RL을 시작하기 전의 Qwen3.8-27B다. 각 시뮬레이션 benchmark 안에서 두 모델에 같은 Python 도구, prompt, 과제 지시문과 실행 한도를 줬다. 성공은 각 benchmark의 규칙으로 판정한다. Table 3에는 성공률이 실렸고 전체 평가 episode 수는 명시되지 않았다. [§4.1](https://arxiv.org/pdf/2612.33800v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.33800v1#page=8)

| 학습에서 제외한 시뮬레이션 | 평가 조건 | Base → PRIME | 상승 폭 |
| --- | --- | --- | --- |
| LIBERO | 제어 step 한도 연장 | 19.0% → 56.5% | 37.5%p |
| RoboLab-120 | 기본 절차 | 25.8% → 46.4% | 20.6%p |
| RoboDojo | 한도 연장, 상세 지시문 | 2.1% → 11.7% | 9.6%p |
| RoboCasa | 한도 연장, 암묵적인 성공 조건을 지시문에 명시 | 10.4% → 33.3% | 22.9%p |

[PEAR의 pose policy는 LIBERO에서 학습했으므로](/paper/p/2611.18562/) 여기서 보고한 74.4%에는 해당 환경에서 연습한 경험도 반영된다. 두 연구 모두 학습에서 제외하고 기본 절차로 평가한 RoboLab-120에서 PEAR는 37.3%를 보고했다. PRIME에 평가 시점에만 SAM 3 분할, GraspGen 파지 후보 생성, 장애물 회피 도구를 더하자 추가 학습 없이 RoboLab-120 성공률이 46.4%에서 51.7%로 올랐다. 세 도구를 한꺼번에 추가한 결과다. [§4.8](https://arxiv.org/pdf/2612.33800v1#page=14)

### 충돌을 계산하고도 당구공이 빗나가는 이유

시뮬레이션 당구에서 Base와 PRIME은 깊이 없이 보정된 정면과 손목 RGB 영상만 받는다. 준비하다 패들이 흰 공을 건드려 움직여도 단 한 번의 기회를 써 버린다. 난도가 섞인 직접 타격 25개, 허용 각도가 좁은 직접 타격 25개, 쿠션을 거쳐야 하는 배치 25개에서 전체 성공률은 17.3%에서 36.0%로 올랐다. 특히 성공 가능한 방향의 폭이 배치별로 1.0°에서 2.4°에 불과한 두 번째 조건에서는 3/25회에서 9/25회로 올랐다. [§4.5](https://arxiv.org/pdf/2612.33800v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.33800v1#page=10)

직접 타격 50개에서 Base는 매번 충돌을 기하학적으로 계산했다. PRIME은 98%에서 계산했다. 그런데 최종 계획에 적힌 타격 방향이 성공 가능 범위에 들어온 비율은 Base 32%, PRIME 60%였다. 의도한 타격 동작에서 처음으로 흰 공을 움직인 비율은 54%와 72%, 실제 득점률은 20%와 38%였다. 각 비율은 시도에서 서로 다른 행동을 확인해 집계한 값이다. 제대로 조준한 경우에도 패들을 내리다 먼저 공을 건드릴 수 있다. [Table 6](https://arxiv.org/pdf/2612.33800v1#page=10)

저자들은 각 모델이 추정한 두 공의 위치와 실제 포켓 위치를 이용해 타격 방향을 오프라인에서 다시 계산했다. 기준 속도로 정확히 타격했을 때 빨간 공을 포켓으로 보내려면 흰 공의 중심이 어디에서 충돌해야 하는지 구한 것이다. 이때 방향이 성공 범위 안에 든 비율은 58%에서 70%로 올랐다. 위치 추정 개선이 일부 기여했다는 해석이 가능하다. 한편 노란 공이 경로를 막은 한 배치에서는 두 모델이 추정한 공 세 개의 위치 차이가 모두 1.5 mm 이내였다. Base는 직선 경로가 막힌 것을 알아차리고도 다른 경로를 계산하지 않았다. PRIME은 Python으로 대안을 시험하고 빨간 공을 가까운 쿠션에 맞혀 득점했다. [§4.6](https://arxiv.org/pdf/2612.33800v1#page=11)

### 움직이는 turn은 줄고 실패 뒤 재관측은 늘었다

LIBERO에서 성공한 episode를 보면 동작을 실행한 turn은 평균 14.7회에서 8.0회로 줄었고 나머지 turn은 8.6회에서 8.4회로 거의 같았다. 저자들은 gripper를 닫은 뒤 폭이 5 mm를 넘으면 물체를 쥔 것으로 간주했다. 파지에 실패해 다시 시도하기 전에 코드로 새 관측을 명시적으로 요청한 비율은 67.3%에서 95.2%로 올랐다. 이 수치는 언제 다시 보는지 보여 준다. 폭만으로 목표 물체를 쥐었는지까지는 알 수 없다. [Table 7](https://arxiv.org/pdf/2612.33800v1#page=12)

실물 xArm7에는 손목과 외부에 카메라가 하나씩 있다. 과제별로 다른 배치 다섯 가지를 두 모델에 똑같이 주고 사람이 채점했다. Base와 PRIME이 각각 블록 쌓기에서 2회와 5회, 컵 바꾸기에서 2회와 4회, 펜 꽂기에서 0회와 4회, 펌프 누르기에서 0회와 5회, 아치 모양 장난감 옮기기에서 3회와 5회 성공했다. 합계 7/25회와 23/25회로 64%p 차이다. 펌프 과제는 물체 개수나 두 선분의 길이 비로 누를 횟수를 구해야 했다. 염료 혼합, 곡선 그리기, 판자 쌓기, 모래 뜨기는 별도 시연이다. [Table 8](https://arxiv.org/pdf/2612.33800v1#page=13) · [시연 조건](https://arxiv.org/pdf/2612.33800v1#page=14)

## 추가 분석

PRIME에서 가져올 만한 설계는 보드처럼 기하 관계가 유지될 때 긴 경로를 한 번에 맡기고, 파지 실패로 물체가 움직였을 때는 다시 측정하는 데 한 turn을 쓸 수 있게 한 점이다.

**한계(저자).** 추론이 느리고 episode가 길어지면 추론의 질도 낮아진다. 보상에는 turn을 더 쓰는 비용이 없다. [§5](https://arxiv.org/pdf/2612.33800v1#page=15)

**확인 제안.** 파지에 실패해 물체가 밀린 거리를 여러 수준으로 정하고, 같은 실패 직후 상태에서 재측정 유무만 바꿔 목표 물체를 다시 집은 비율과 걸린 시간을 비교해 볼 수 있다.

### 관련 논문

- [Fast-RUA가 전용 도구로 타일을 측정하는 과정](/paper/p/2612.06021/)을 보면 모델과 Python이 측정 작업을 어떻게 나눠 맡는지 비교할 수 있다.
- [PEAR-Go가 성공한 시도에서도 과도한 추론만큼 보상을 줄이는 방법](/paper/p/2612.29072/)을 PRIME의 이진 보상과 비교해 볼 수 있다.
