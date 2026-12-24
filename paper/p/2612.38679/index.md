---
layout: paper-brief
nav_exclude: true
section: paper
title: "Agent-Guided Reinforcement Learning for Robot Policy Improvement"
description: "On ten simulated LIBERO tasks, agent-guided RL reached 88% success versus 84% for direct imitation. Why did the gap widen to 32 points with a weaker agent?"
paper_id: arxiv:2612.38679
permalink: /paper/p/2612.38679/
comment_id: paper-2612.38679
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Weijun Dong", "Carl Qi", "Mingyuan Zhang", "Manikantan Nambi", "Lillian J. Ratliff", "Jeroen Vanbaar", "Dylan Randle", "Jose Barreiros"]
affiliations: ["UC San Diego", "UT Austin", "Amazon", "Northeastern University", "University of Washington"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38679v1
aliases: ["Agent-Guided RL", "RL + Agent Proposal"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38679v1
summary: "An agent reviews failed robot attempts and suggests motions that a policy can learn from alongside rewards. On ten simulated LIBERO tasks, the success advantage over direct imitation grew from 4 to 32 percentage points with a weaker agent."
summary_ko: "Agent가 실패한 시도의 기록을 보고 교정 동작을 제안하면 policy는 그 제안과 실제 reward를 함께 써서 학습한다. LIBERO 시뮬레이션 10개 task에서 제안을 그대로 모방할 때와의 평균 success rate 차이는 더 약한 진단 모델을 쓰자 4%p에서 32%p로 벌어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.training-recipe, goal.sample-efficiency, goal.success-improvement]
featured_tags: [learning.online-rl, agent.tool-use, modelname.pi0-5, bench.libero, metric.throughput]
conditions:
  - label: "RL + Agent Proposal with Fable 5.1 · frozen OpenPI π₀.₅-LIBERO · ten hard LIBERO-90 tasks"
    source: "§§3.2, 4.1–4.2, Algorithm 1, Eq. 1, Figs. 1–2, Tables 2 and 6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelscope.generalist-model, family.vla, lineage.foundation-vla, mechanism.flow-matching, adapt.frozen-backbone, adapt.module-addition, trainstage.post-training, learning.online-rl, learning.behavior-cloning, execution.action-chunking, execution.closed-loop, control.operational-space-control, action.cartesian-delta, action.gripper-command, evalenv.simulation, bench.libero, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, dataunit.trajectory, statistics.multiple-seeds, statistics.standard-error, metric.success-rate, metric.throughput, metric.sample-count, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Refinement actor and REDQ critic · two frozen DINOv2-small image embeddings and gripper and pose state"
    source: "Appendix A.2, Table 6 and Algorithm 1"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, backbone.mlp, fusion.concatenation, cameraview.multi-view, modality.rgb, modality.proprioception, role.critic, learning.online-rl, inference.stochastic, objective.action-regression, evalenv.simulation, bench.libero]
  - label: "Post-episode diagnosis · Task 18 frying pan · SAM3, Contact-GraspNet and visual checks on the failed approach"
    source: "§§3.1, 4.3, Table 1, Fig. 3 and Algorithm 2"
    tags: [methodrole.proposed-method, family.vlm, agent.tool-use, agent.code-generation, agent.self-verification, task.grasping, task.pick-and-place, protocol.qualitative-demo, evalenv.simulation, bench.libero, modality.language, cameraview.multi-view, frame.world-frame, annotation.action-label, annotation.pseudo-label, action.cartesian-pose, action.cartesian-delta, action.gripper-command, execution.open-loop, probe.error-analysis]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.training-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, stage.training-only]
      - [modality.point-cloud, origin.derived, use.planner-input, stage.training-only]
  - label: "Off-the-shelf π₀.₅-LIBERO · LIBERO-90 excluded from the base checkpoint"
    source: "§4.1 and Fig. 2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, adapt.frozen-backbone, exposure.out-of-distribution, unseen.unseen-task, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.throughput]
  - label: "RL Token variant · frozen π₀.₅ without agent proposals, interventions or special resets"
    source: "§4.2, Figs. 1–2"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, probe.matched-baseline, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.throughput]
  - label: "DSRL · latent steering on frozen π₀.₅"
    source: "§4.2, Fig. 2"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.throughput]
  - label: "DAgger + Agent Proposal · imitation with Fable 5.1 or Opus 4.8 after warmup"
    source: "§4.2, Fig. 2 and Table 2"
    tags: [methodrole.ablation, methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, learning.imitation-learning, learning.behavior-cloning, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate, metric.throughput]
  - label: "CaP-Agent0 · Fable 5.1 controls the robot directly · 400 and 5,000 step horizons"
    source: "§4.2, Tables 3–4"
    tags: [methodrole.baseline, system.code-as-policy, agent.code-generation, agent.tool-use, exposure.zero-shot, trainstage.training-free, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "RL ablations · tools, proposal cap and diagnosis model on ten LIBERO-90 tasks"
    source: "§4.3, Fig. 4, Appendix B and Tables 2, 5, 7–8"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.frozen-backbone, learning.online-rl, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.multiple-seeds, statistics.standard-error, metric.success-rate, metric.throughput]
figures:
  - image: /paper/p/2612.38679/images/fig1-rollout.png
    alt:
      en: "A separate agent reviews failures and passes proposed actions to the policy update. Two bar charts show success rate and normalized throughput."
      ko: "실패 기록을 분석한 agent의 교정 제안이 policy update에 들어가는 과정과 success rate, normalized throughput 막대그래프."
    caption:
      en: "Follow the lower arrow back to the learner. The orange bars show what happens when the policy only imitates proposals. The gap to red widens when the score counts steps spent on every attempt."
      ko: "아래쪽에서 올라가는 화살표를 따라가면 제안이 학습에 쓰이는 지점이 보인다. 제안만 모방한 주황색과 RL을 함께 쓴 빨간색의 차이는 모든 시도에 쓴 step까지 반영한 오른쪽 지표에서 더 크다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.38679v1#page=2
  - image: /paper/p/2612.38679/images/fig3-pan.png
    alt:
      en: "Frames from a missed pan grasp and the agent’s geometric checks, including projections of candidate points, gripper pose and approach path."
      ko: "프라이팬 손잡이를 놓친 영상과 후보점, gripper pose, 접근 경로를 투영해 검토하는 과정."
    caption:
      en: "At right, match the numbered points across both cameras. Green shows the proposed grasp. The red arrows preview the motion implied by the proposal. The four groups of turns on the left describe one diagnosis."
      ko: "오른쪽 두 시점에서 같은 번호의 점을 찾아보자. 초록색은 목표 grasp이고 빨간 화살표는 제안대로 움직일 때 예상되는 경로다. 왼쪽 네 구간은 한 번의 진단에 속한다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.38679v1#page=7
  - image: /paper/p/2612.38679/images/fig2-throughput.png
    alt:
      en: "Normalized success throughput over 400 training episodes for five methods, averaged over ten tasks and plotted separately for each task."
      ko: "학습 400 episode 동안 다섯 방법의 normalized success throughput을 10개 task 평균과 개별 곡선으로 나타낸 그림."
    caption:
      en: "Compare red with orange at the end of Task 18 and Task 3. The ordering changes. Each line averages six seeds, and shading marks the standard error."
      ko: "Task 18과 Task 3의 마지막 지점에서 빨간색과 주황색의 순서가 바뀐다. 선은 seed 6개의 평균이고 음영은 standard error다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.38679v1#page=6
---

## At a Glance

- **Problem.** A robot knocks over a moka pot while reaching for a pan. The penalty for each step before timeout tells the learner little about where the approach went wrong.
- **Contribution.** A reasoning agent reviews completed failures while the robot collects more experience. The trained policy can act without calling that agent.
- **Novelty.** The agent proposes short motions at selected states. The policy learns to stay close to those motions while seeking actions with higher expected returns.
- **Evidence.** On ten simulated LIBERO tasks, 400 training episodes per task yielded 0.96 normalized success throughput against 0.14 for the best baseline using reinforcement learning (RL) alone.
- **Limitation.** The conversion from a target grasp to a motion assumes a clear path. The paper leaves physical robot tests to future work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where did the gripper miss the handle?

In LIBERO Task 18, a robot must move a frying pan onto a stove. The moka pot beside the handle falls over. The pan moves too. Did the gripper briefly hold the pan and then lose it? The last frame alone leaves room for that explanation. The agent can go back through both camera streams, compare the approach with a plausible grasp and decide which earlier commands to change. [Fig. 3](https://arxiv.org/pdf/2612.38679v1#page=7)

First consider what the robot could see while it acted. A frozen vision-language-action model, OpenPI’s π₀.₅-LIBERO, proposes a reference **action chunk**, ten commands generated together. For the first 20 warmup episodes the robot follows these commands directly. After warmup a second policy called the **actor** receives the reference and the current state. It outputs the full chunk to execute. The next decision uses a fresh observation after ten steps unless the episode has ended. [Algorithm 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.38679v1#page=13)

A frozen DINOv2-small encoder produces 384 numbers from each RGB view, one external and one at the wrist. Adding eight values for end-effector position, axis-angle orientation and gripper joint positions gives the actor a 776-dimensional state. Two 512-unit hidden layers and a tanh output specify the mean of a Gaussian with fixed standard deviation 0.1. The sampled chunk has ten rows. Each row gives the operational space controller three translation deltas, three rotation deltas and a gripper command. [§4.1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.38679v1#page=12)

The pan never reaches the stove. At the 400-step limit this attempt counts as a failure. The agent now has read-only access to the instruction, RGB and depth recordings, camera calibration, action log and end-effector poses. It has no privileged simulator state. The authors trace one diagnosis through 68 reasoning turns. [§3.1](https://arxiv.org/pdf/2612.38679v1#page=3) · [Table 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.38679v1#page=7)

1. **Turns 1–19.** SAM3 separates the pan and pot from the scene. The agent suspects that the gripper never secured the handle.
2. **Turns 20–29.** Principal component analysis finds the long axis of the handle in a world-frame point cloud. Contact-GraspNet grasp candidates and a second mask from the wrist agree on the closing direction. The agent projects candidate points onto both images to locate the middle of the exposed handle and draws the gripper there.
3. **Turns 30–63.** With that target in hand, the agent checks later frames and returns to wrist images around steps 50–100. The gripper drifted sideways into the moka pot, tipped it over and dragged the pan. The displacement of the pan had obscured an error during approach.
4. **Turns 64–68.** The agent compares horizontal offset, height, rotation and gripper state with the target over time. It previews the approach and submits proposals at 26 chunk boundaries, each with a rationale.

{% assign diagnosis = page.figures[1] %}{% include paper-figure.html figure=diagnosis lang="en" %}

### How a proposed grasp becomes ten commands

At each chosen boundary the agent supplies a short-term target pose and a gripper command of −1 or +1. Starting at the recorded pose, the converter divides position error and axis-angle rotation error by their respective per-axis command limits. In each three-component block it divides by the largest absolute component if that value exceeds one. This preserves direction within the block. [Algorithm 2](https://arxiv.org/pdf/2612.38679v1#page=12)

The converter advances its pose estimate using separately measured motion scales in meters and radians per step. It repeats the calculation for ten rows and appends the gripper command to each, producing a 10 × 7 proposal. The path preview uses the same predictor. An apparently clear approach in that preview still depends on a collision-free approximation that omits contact forces. [Appendix A.1](https://arxiv.org/pdf/2612.38679v1#page=12)

### Which action earns the reward?

The original attempt remains a failure. Each replay entry keeps the executed chunk, its reference, the states before and after it and the rewards. A diagnosis can fill an extra proposal field later while other rollouts and updates continue. The simulator never executes the 26 alternatives during diagnosis. [§3.2](https://arxiv.org/pdf/2612.38679v1#page=5)

The **critic** estimates the expected sum of discounted rewards starting from the executed chunk. Each step earns −1 until success pays 0 and ends the episode. The critic minimizes squared error against a target that sums the ten rewards discounted by 0.999 per step, then adds the next chunk’s estimated value discounted by 0.999 to the tenth power if the episode continues. For this estimate the learner takes the lower of two randomly selected target heads from an ensemble of ten. [Algorithm 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.38679v1#page=12)

The actor samples a fresh chunk for the stored state. It minimizes the negative critic value divided by a batch scale held constant during differentiation, plus one squared distance penalty. With a proposal the penalty is 0.1 times squared distance to that proposal. Otherwise it is 0.01 times squared distance to the base reference. Each batch of 128 splits evenly between these cases. Reference dropout masks the actor’s reference input during training with the reported 50% rate, exempting proposal rows. [Eq. 1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.38679v1#page=12) · [Table 6](https://arxiv.org/pdf/2612.38679v1#page=13)

After 500 transitions, each environment step gets one actor update and ten critic updates. On a later approach the actor can therefore favor a grasp near the proposed one. If exploration discovers a quicker way to lift the pan, the value gradient can pull it away. The paper reports aggregate outcomes for Task 18 without tracing the next attempt from that particular starting pose.

## Evidence

### What improved by a factor of 6.9?

The base checkpoint excluded LIBERO-90 and initially almost never solved these ten difficult tabletop tasks. The authors allow 400 online training episodes **per task**. The separate limit of 400 environment steps applies to **one attempt**. Figure 2 averages six seeds. The paper specifies neither the number of evaluation attempts per checkpoint nor a particular arm or gripper model. [§4.1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.38679v1#page=6)

Success throughput is the number of successful evaluation episodes divided by the total steps across all attempts, including failures. The authors normalize each task using the speed of a separate π₀.₅ fine-tuned on LIBERO-90. A score of one corresponds to always succeeding at that reference speed. Five tasks, including the pan, exceed one. Faster completion can raise this score even at the same success rate.

With the frozen base, RL Token removes proposals and omits demonstration-trained readout, human intervention and special resets. DSRL steers the base through latent variables. The best pure RL result is RL Token at 0.14. Agent-guided RL reaches 0.96, giving the reported 6.9-fold ratio. The corresponding success rates are 20% and 88%, a gain of 68 percentage points. [Fig. 1](https://arxiv.org/pdf/2612.38679v1#page=2) · [§4.2](https://arxiv.org/pdf/2612.38679v1#page=6)

{% assign curves = page.figures[2] %}{% include paper-figure.html figure=curves lang="en" %}

### When does direct imitation keep up?

The DAgger ablation imitates proposals alone after warmup. It drops both the critic term and the penalty for leaving the base reference at states without proposals. The comparison fixes the diagnosis model within each row and uses high reasoning effort for Fable. The two policies can encounter different failures online. Each arrow runs from DAgger to guided RL. Steps count successful episodes only. [Table 2](https://arxiv.org/pdf/2612.38679v1#page=6)

| LIBERO simulation | Diagnosis model | Success rate | Mean steps per success |
| --- | --- | ---: | ---: |
| Ten tasks | Fable 5.1 | 84% → 88% | 179 → 146 |
| Task 18 · pan | Fable 5.1 | 89% → 95% | 169 → 119 |
| Task 3 | Fable 5.1 | 95% → 87% | 219 → 223 |
| Ten tasks | Opus 4.8 | 26% → 58% | 173 → 167 |

With Fable, RL gained six percentage points on the pan and saved 50 steps per success. On Task 3, direct imitation won on both measures. Across tasks, the four-point advantage for RL came with 18% fewer steps per success and throughput of 0.96 versus 0.71. With Opus, the success gap grew to 32 points. The authors attribute this to learning beyond imperfect proposals. The ablation leaves the separate contributions of value learning and base anchoring unresolved. [§4.2](https://arxiv.org/pdf/2612.38679v1#page=7)

### What does diagnosis cost?

Using Fable directly, zero-shot CaP-Agent0 scored 0% within 400 steps and 51% within 5,000. It spent 455,000 output tokens and 28 minutes per evaluation trial. Guided RL used 36,000 output tokens per training diagnosis and no diagnosis calls at evaluation. Comparing total token costs requires counts of training failures and deployment trials. [Tables 3–4](https://arxiv.org/pdf/2612.38679v1#page=7)

Removing external models raised Python calls per diagnosis from 11.7 to 24.7 and output tokens to 50,000 as the agent computed locations itself. Throughput fell to 0.88, then to 0.75 with only file access. Capping proposals at ten yielded 9.50 proposals on average, 28,000 tokens and throughput of 1.02 ± 0.02. Allowing all 40 boundaries by default produced an average of 28.33 proposals for 0.96 ± 0.05. These results offer little evidence for spending more on every failure. [Table 5 and Fig. 4](https://arxiv.org/pdf/2612.38679v1#page=8) · [Table 7](https://arxiv.org/pdf/2612.38679v1#page=13)

## Further Analysis

Keeping a proposed correction beside the executed action lets a learner revisit a missed grasp without crediting an untested motion with a reward.

**Limitation (my reading).** With the same tools, prompts and RL settings, Fable and Opus averaged 28.33 and 4.33 proposals per diagnosis. Even with balanced batches, the two models labeled different numbers of states per failure. [Table 8](https://arxiv.org/pdf/2612.38679v1#page=13)

**Proposed check.** Give both models the same failed approaches and chunk boundaries, collect one proposal per boundary, then train both objectives on each fixed proposal set and compare success and steps on matched starts.

### Related Papers

- [How Code as DAgger generates recovery demonstrations before policy training](/paper/p/2612.10332/)
- [How EdgeRunner uses failed programs to select a subtask for RL](/paper/p/2612.29497/)
- [How ForceSteer uses wrist feedback to correct motion inside a chunk](/paper/p/2612.37085/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 프라이팬 손잡이를 향하던 로봇이 모카포트를 넘어뜨렸다. 매 step에 부과하는 페널티만으로는 접근 동작이 어디서 어긋났는지 알기 어렵다.
- **기여.** 로봇이 다음 시도를 하는 동안 reasoning agent가 이미 끝난 실패를 분석한다. 학습을 마친 policy는 이 agent를 부르지 않고 작동한다.
- **Novelty.** Agent가 고른 상태마다 짧은 교정 동작을 제안한다. Policy는 제안과 가까운 행동을 시도하면서 장기적으로 더 큰 보상을 얻도록 학습한다.
- **검증.** LIBERO 시뮬레이션 10개 task에서 각 400 episode를 학습했을 때 normalized success throughput은 제안법 0.96, 강화학습(RL)만 쓴 최상위 baseline 0.14였다.
- **한계.** 목표 grasp를 동작으로 바꾸는 계산은 경로에 장애물이 없다고 가정한다. 실물 로봇 검증은 후속 과제로 남았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손잡이를 놓친 시점은 언제일까?

LIBERO Task 18의 목표는 프라이팬을 화구에 올리는 것이다. 손잡이 옆에 있던 모카포트가 쓰러지고 프라이팬도 움직였다. 로봇이 팬을 잠깐 쥐었다가 놓쳤을까? 마지막 장면만 보면 그럴 수도 있다. Agent는 카메라 두 대에 기록된 영상을 거슬러 올라가 손잡이를 잡기에 적합한 자세와 실제 접근 동작을 대조하고 어느 시점의 명령을 고칠지 결정한다. [Fig. 3](https://arxiv.org/pdf/2612.38679v1#page=7)

우선 로봇이 움직일 때 어떤 정보를 쓰는지 보자. 가중치를 고정한 vision-language-action model인 OpenPI의 π₀.₅-LIBERO가 명령 열 개를 한꺼번에 만든다. 이렇게 묶은 명령열이 **action chunk**다. 처음 20 episode는 warmup으로 이 기준 동작을 그대로 실행한다. 그 뒤부터는 **actor**라는 별도의 policy가 기준 chunk와 현재 상태를 받아 실행할 chunk 전체를 출력한다. 중간에 episode가 끝나지 않으면 10 step을 실행한 뒤 새 관측으로 다음 동작을 정한다. [Algorithm 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.38679v1#page=13)

고정된 DINOv2-small encoder는 작업대를 보는 외부 카메라와 손목 카메라의 RGB 영상에서 각각 384차원 특징을 뽑는다. 여기에 말단 위치, axis-angle로 표시한 방향, gripper 관절 위치를 담은 8차원 proprioception을 붙이면 actor가 쓰는 상태는 776차원이다. Actor는 폭 512의 hidden layer 두 개와 tanh 출력으로 Gaussian 분포의 평균을 정한다. 표준편차는 0.1로 고정한다. 여기서 뽑은 chunk는 10행이다. 행마다 operational space controller에 전달할 병진 변화량 세 개, 회전 변화량 세 개, gripper 명령 한 개가 들어간다. [§4.1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.38679v1#page=12)

팬은 끝내 화구에 올라가지 못했다. 400 step에 도달하면 이 시도는 실패로 기록된다. 이때부터 agent가 언어 지시, RGB와 depth 영상, 카메라 보정 정보, 명령 로그와 말단 자세 이력을 읽을 수 있다. 이 기록은 읽기 전용이며 simulator 내부의 privileged state는 제공하지 않는다. 저자들은 이번 실패를 진단한 68개 추론 turn을 네 구간으로 나눠 보여 준다. [§3.1](https://arxiv.org/pdf/2612.38679v1#page=3) · [Table 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.38679v1#page=7)

1. **1–19번째 turn.** SAM3로 프라이팬과 모카포트를 배경에서 분리한다. Agent는 로봇이 처음부터 손잡이를 제대로 잡지 못했다고 추정한다.
2. **20–29번째 turn.** World frame의 point cloud에서 점들이 가장 길게 뻗은 방향을 주성분 분석으로 찾아 손잡이의 축을 구한다. Contact-GraspNet의 grasp 후보와 손목 영상에서 따로 얻은 mask도 같은 방향으로 gripper를 닫아야 한다는 판단을 뒷받침한다. 두 영상에 후보점을 투영해 손잡이에서 잡을 수 있는 부분의 중점을 찾고 그 자리에 gripper를 그려 본다.
3. **30–63번째 turn.** 목표 자세를 정하고 나서 후반부 영상을 살핀 뒤 50–100 step 부근의 손목 영상으로 돌아간다. Gripper가 접근 도중 옆으로 빗나가 모카포트를 넘어뜨리고 프라이팬을 끌었다. 마지막에 팬이 움직인 모습만으로는 알아보기 어려웠던 접근 단계의 오차가 드러난다.
4. **64–68번째 turn.** 시점별로 목표와의 수평 오차, 높이, 회전 오차와 gripper 상태를 대조한다. 접근 경로를 영상에 그려 본 뒤 chunk 경계 26곳에서 교정 동작과 각각의 근거를 제출한다.

{% assign diagnosis = page.figures[1] %}{% include paper-figure.html figure=diagnosis lang="ko" %}

### 목표 grasp 하나를 명령 열 개로 바꾸는 법

Agent는 선택한 경계마다 단기 목표 자세와 −1 또는 +1의 gripper 명령을 낸다. 변환기는 당시 기록된 자세에서 출발해 위치 오차와 axis-angle 회전 오차를 각 축의 명령 한도로 나눈다. 병진과 회전은 세 성분씩 따로 처리한다. 한 묶음에서 절댓값이 가장 큰 성분이 1을 넘으면 세 성분 모두를 그 절댓값으로 나눈다. 이렇게 하면 묶음 안에서 방향을 보존할 수 있다. [Algorithm 2](https://arxiv.org/pdf/2612.38679v1#page=12)

다음 자세를 추정할 때는 단위 명령을 한 step 실행했을 때의 이동 거리(m)와 회전각(rad)을 따로 측정해 둔 값을 쓴다. 이 계산을 열 번 반복하고 각 행에 gripper 명령을 붙이면 10 × 7의 교정 chunk가 된다. 영상 위에 미리 그린 경로도 같은 예측기로 계산한다. 미리 보기에서 경로가 깨끗해 보여도 그 계산에는 접촉력이 빠져 있다. 충돌이 없을 때의 근사에 의존하기 때문이다. [Appendix A.1](https://arxiv.org/pdf/2612.38679v1#page=12)

### 어느 동작에 reward가 붙을까?

원래의 시도는 실패로 남는다. Replay buffer에는 실행한 chunk와 기준 chunk, 동작 전후의 상태, 그사이 받은 reward를 보관한다. 진단을 마치면 해당 기록의 별도 칸에 교정 제안을 채운다. 그동안 다른 rollout과 학습은 계속된다. 진단 중에는 simulator에서 이 26개 대안을 실행하지 않는다. [§3.2](https://arxiv.org/pdf/2612.38679v1#page=5)

**Critic**은 실제로 실행한 chunk에서 시작해 앞으로 받을 reward를 할인해 더한 return을 추정한다. 매 step의 reward는 −1이고 성공한 순간에는 0을 주고 종료한다. Critic은 추정값과 목표값 사이의 제곱 오차를 줄인다. 목표값은 10 step의 reward를 step당 0.999로 할인해 더한 값에서 출발한다. Episode가 계속되면 다음 chunk의 추정 가치에 0.999의 10제곱을 곱해 더한다. 이때 target network의 head 열 개 중 무작위로 둘을 고르고 더 낮은 값을 쓴다. [Algorithm 1](https://arxiv.org/pdf/2612.38679v1#page=4) · [Appendix A.2](https://arxiv.org/pdf/2612.38679v1#page=12)

Actor는 저장된 상태에서 새 chunk를 뽑는다. Actor는 critic이 더 높은 가치를 매긴 동작을 선호하도록 loss를 줄인다. 첫 항은 가치의 부호를 뒤집어 batch 단위로 정규화한다. 정규화에 쓰는 값은 미분할 때 상수로 취급한다. 여기에 거리의 제곱에 비례하는 항을 하나 더한다. 제안이 있으면 교정 chunk까지의 제곱 거리에 0.1을 곱하고, 없으면 기준 chunk까지의 제곱 거리에 0.01을 곱한다. 한 batch의 128개 표본은 두 경우가 절반씩이다. 기준 chunk 입력을 0으로 가리는 reference dropout의 비율은 50%로 보고했고, 제안이 있는 표본은 가리지 않는다. [Eq. 1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.38679v1#page=12) · [Table 6](https://arxiv.org/pdf/2612.38679v1#page=13)

Transition 500개가 모여 학습을 시작하면 environment step당 actor는 한 번, critic은 열 번 갱신한다. 다음에 손잡이로 접근할 때 actor는 제안과 가까운 grasp를 택할 수 있다. 탐색 중 팬을 더 빨리 들어 올리는 방법을 찾으면 가치가 높아지는 방향으로 작용하는 gradient 덕분에 제안에서 벗어날 수도 있다. 논문에는 Task 18 전체의 평가 결과가 실렸다. 이 사례의 초기 자세에서 바로 다음 시도가 어떻게 끝났는지는 공개하지 않았다.

## 검증 결과

### 6.9배로 늘어난 것은 무엇일까?

기준 checkpoint는 LIBERO-90을 제외하고 학습했다. 처음에는 여기서 고른 어려운 tabletop task 10개에서 거의 성공하지 못했다. 학습 예산은 **task당** 온라인 400 episode다. 이와 별도로 **한 번의 시도**에는 400 environment step이라는 제한이 있다. Figure 2는 seed 6개의 평균을 보여 준다. 논문에는 checkpoint마다 몇 회씩 평가했는지와 팔·gripper의 구체적인 기종이 명시돼 있지 않다. [§4.1](https://arxiv.org/pdf/2612.38679v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.38679v1#page=6)

Success throughput은 평가에서 성공한 episode 수를 실패에 쓴 step까지 포함한 전체 평가 step 수로 나눈 값이다. LIBERO-90에 fine-tuning한 별도의 π₀.₅를 기준으로 task마다 이 값을 정규화한다. 기준 policy의 속도로 매번 성공하면 1이다. 프라이팬을 포함한 다섯 task에서 이 값이 1을 넘었다. 같은 success rate를 유지하면서 동작을 빨리 끝내도 이 지표는 올라간다.

기준 policy를 고정한 상태에서 저자들이 구현한 RL Token은 교정 제안을 빼고 시연으로 훈련한 readout, 사람의 개입, 특정 단계로의 reset도 생략했다. DSRL은 latent variable을 조절해 행동을 바꾼다. 순수 RL에서 가장 높은 값은 RL Token의 0.14였다. Agent의 제안을 더한 RL은 0.96이어서 두 수치의 비가 약 6.9배다. 같은 비교에서 success rate는 20%에서 88%로 68%p 올랐다. [Fig. 1](https://arxiv.org/pdf/2612.38679v1#page=2) · [§4.2](https://arxiv.org/pdf/2612.38679v1#page=6)

{% assign curves = page.figures[2] %}{% include paper-figure.html figure=curves lang="ko" %}

### 제안만 모방해도 좋은 경우는 언제일까?

DAgger ablation은 warmup 이후 제안만 모방한다. Critic 항과 제안이 없는 상태에서 기준 동작을 벗어날 때 주는 페널티가 함께 사라진다. 표의 각 행에서는 진단 모델을 고정했고 Fable은 reasoning effort를 high로 맞췄다. 두 policy가 온라인으로 시도하다 겪는 실패는 달라질 수 있다. 화살표는 DAgger에서 제안을 활용한 RL로 읽는다. 길이는 성공한 episode만 집계했다. [Table 2](https://arxiv.org/pdf/2612.38679v1#page=6)

| LIBERO 시뮬레이션 | 진단 모델 | Success rate | 성공 시 평균 step |
| --- | --- | ---: | ---: |
| 10개 task | Fable 5.1 | 84% → 88% | 179 → 146 |
| Task 18 · 프라이팬 | Fable 5.1 | 89% → 95% | 169 → 119 |
| Task 3 | Fable 5.1 | 95% → 87% | 219 → 223 |
| 10개 task | Opus 4.8 | 26% → 58% | 173 → 167 |

Fable을 쓰면 프라이팬 과제에서 RL이 success rate를 6%p 높이고 성공할 때 평균 50 step을 줄였다. Task 3에서는 직접 모방이 두 지표 모두 앞섰다. 전체 평균에서 RL은 success rate가 4%p 높고 성공한 episode는 18% 짧았다. Throughput은 RL 0.96, 모방 0.71이었다. Opus를 쓰면 success rate 차이가 32%p까지 벌어졌다. 저자들은 부정확한 제안에서도 RL이 더 좋은 행동을 학습할 수 있다고 해석한다. 이 비교만으로는 가치 학습과 기준 동작을 따르도록 하는 항의 기여를 따로 알기 어렵다. [§4.2](https://arxiv.org/pdf/2612.38679v1#page=7)

### 실패 한 번을 진단하는 데 드는 비용

Fable이 직접 제어하는 zero-shot CaP-Agent0는 400 step 안에 0%, 5,000 step 안에 51% 성공했다. 평가 한 번에 출력 토큰 45만 5천 개와 28분을 썼다. 제안법은 학습 중 진단 한 번에 출력 토큰 3만 6천 개를 썼고 평가할 때는 진단을 요청하지 않았다. 전체 토큰 비용을 비교하려면 학습에서 실패한 횟수와 배포 후 실행 횟수가 필요하다. [Tables 3–4](https://arxiv.org/pdf/2612.38679v1#page=7)

외부 모델을 빼자 agent가 위치를 직접 계산하면서 진단당 Python 호출은 11.7회에서 24.7회로, 출력 토큰은 5만 개로 늘었다. Throughput은 0.88로 낮아졌고 파일 읽기만 남기면 0.75였다. 제안을 열 개로 제한하자 평균 9.50개를 제출하고 토큰 2만 8천 개를 써서 1.02 ± 0.02를 기록했다. 경계 40곳을 모두 허용한 기본 설정에서는 평균 28.33개를 제출했고 결과는 0.96 ± 0.05였다. 모든 실패에 더 많은 비용을 쓸 근거는 약하다. [Table 5와 Fig. 4](https://arxiv.org/pdf/2612.38679v1#page=8) · [Table 7](https://arxiv.org/pdf/2612.38679v1#page=13)

## 추가 분석

실행 기록 옆에 교정 제안을 따로 보관하면, 해 보지 않은 동작에 reward를 부여하지 않고도 손잡이를 놓친 순간을 다시 학습에 쓸 수 있다.

**한계(필자의 판단).** 도구와 prompt, RL 설정을 고정해도 진단당 평균 제안 수는 Fable 28.33개, Opus 4.33개였다. Batch 안의 비율을 맞춰도 한 번의 실패에서 교정을 받은 상태 수는 모델에 따라 달랐다. [Table 8](https://arxiv.org/pdf/2612.38679v1#page=13)

**확인 제안.** 두 모델에 같은 실패 기록과 chunk 경계를 주고 경계마다 제안을 하나씩 받은 뒤, 모델별 제안 집합을 고정한 채 두 방식으로 학습해 같은 초기 조건에서 성공률과 소요 step을 비교해 보자.

### 관련 논문

- [Code as DAgger가 policy 학습 전에 복구 시연을 만드는 방법](/paper/p/2612.10332/)
- [EdgeRunner가 프로그램의 실패를 보고 RL을 적용할 구간을 고르는 방법](/paper/p/2612.29497/)
- [ForceSteer가 손목 측정값을 이용해 chunk 실행 도중 동작을 고치는 방법](/paper/p/2612.37085/)
