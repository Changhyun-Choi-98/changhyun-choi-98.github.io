---
layout: paper-brief
nav_exclude: true
section: paper
title: "Support-Constrained RL Enables Real-World Policy Improvement without Real-World Experience"
description: "Why keep missed grasps in robot demonstrations? With 110 demos per group, SCORE reached 100% on real Cube Pinch with retries and 40% with clean grasps alone."
paper_id: "arxiv:2606.27475"
permalink: /paper/p/2606.27475/
comment_id: paper-2606.27475
date: '2026-12-18'
published_on: '2026-06-25'
language: en
comments: true
authors: ["Raymond Yu", "William Huey", "Mustafa Mukadam", "Anusha Nagabandi", "Abhishek Gupta"]
affiliations: ["University of Washington", "Amazon FAR"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v2
paper_url: https://arxiv.org/abs/2606.27475v2
aliases: ["SCORE", "Support-Constrained Off-Domain REinforcement", "Residual Flow Steering", "RFS"]
resource_links:
  - label: PDF (v2)
    url: https://arxiv.org/pdf/2606.27475v2
  - label: Project and videos
    url: https://weirdlabuw.github.io/score/
summary: "Demonstrating a second grasp after a miss left the base policy at 30% on Cube Pinch. After SCORE learned in simulation which motions to draw from each frozen policy, real success reached 100% with retry demonstrations and 40% with clean grasps alone."
summary_ko: "Cube Pinch에서 실패 뒤 다시 집는 시연을 넣어도 base policy의 실물 success rate는 30%로 같았다. SCORE가 각 policy를 고정한 채 simulation에서 동작을 고르는 법을 학습하자, 재시도를 보여 준 쪽은 100%, 한 번에 집는 동작만 보여 준 쪽은 40%를 기록했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, artifact.training-recipe, goal.success-improvement, goal.robustness, release.demo-video, repro.hyperparameters, repro.environment-spec]
featured_tags: [mechanism.flow-matching, learning.online-rl, transfer.sim-to-real, eefmodel.leap-hand, metric.real-robot-success-rate]
conditions:
  - label: "Real demonstrations · Apple Vision Pro teleoperation and task-specific flow policies"
    source: "§IV.B–C, Eq. 4, Apps. B.1–B.3 and D.1–D.3, Tables II and VII, Figs. 15–16"
    tags: [methodrole.proposed-method, family.action-model, learning.imitation-learning, learning.behavior-cloning, trainstage.pretraining, traincoverage.single-task-training, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.training-source, collectionmethod.teleoperation, dataunit.trajectory, annotation.action-label, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, eefmodel.leap-hand, mechanism.flow-matching, backbone.u-net, fusion.concatenation, fusion.film, objective.velocity-prediction, action.joint-position, execution.action-chunking, metric.sample-count]
    sensors:
      - [modality.depth, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.point-cloud, cameraview.external-camera, frame.robot-base-frame, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "SCORE · asymmetric PPO with a frozen flow policy in randomized Isaac Lab scenes"
    source: "§IV.C, Eqs. 5–6, Figs. 13–14, Tables III–IV and App. D.1–D.6"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, sim.isaac-sim, transfer.real-to-sim, datasource.simulation-data, collectionmethod.policy-rollouts, learning.online-rl, trainstage.post-training, adapt.frozen-backbone, adapt.module-addition, lineage.pretrained, lineage.vision-encoder, mechanism.flow-matching, backbone.u-net, backbone.mlp, fusion.concatenation, role.critic, action.joint-position, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.grasping, task.regrasping, task.pouring, task.pick-and-place, task.insertion, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, frame.robot-base-frame, use.policy-input, stage.training-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-only]
      - [origin.privileged, use.critic-input, stage.training-only]
  - label: "SCORE · deployment on the FR3 and LEAP Hand across eight tasks"
    source: "Figs. 3–4 and 7, Apps. A.1, B.1–B.5 and D.7, Tables II–IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, eefmodel.leap-hand, scenario.tabletop, family.action-model, system.reactive-policy, agent.failure-recovery, mechanism.flow-matching, adapt.frozen-backbone, inference.multi-step, inference.sampling, action.joint-position, control.impedance-control, control.position-control, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.grasping, task.regrasping, task.pouring, task.pick-and-place, task.insertion, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.cycle-time, metric.policy-frequency]
    sensors:
      - [modality.depth, cameraview.external-camera, origin.measured, stage.inference-only]
      - [modality.point-cloud, cameraview.external-camera, frame.robot-base-frame, origin.derived, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Base · direct deployment of the real demonstration policy"
    source: "Fig. 4, App. B.1 and D.1–D.3"
    tags: [methodrole.baseline, evalenv.real-robot, learning.imitation-learning, learning.behavior-cloning, mechanism.flow-matching, armmodel.franka-research-3, eefmodel.leap-hand, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, cameraview.external-camera, origin.derived, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Residual-RL · same PPO setup with the latent branch removed"
    source: "App. C.3 and Fig. 14"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, envframework.isaac-lab, adapt.frozen-backbone, adapt.module-addition, probe.matched-baseline, mechanism.flow-matching, metric.success-rate]
  - label: "Residual-RL · bounded corrections on the physical hand"
    source: "Figs. 4 and 7, Apps. A.1 and C.3"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, armmodel.franka-research-3, eefmodel.leap-hand, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "FPO · fine-tuned flow network with frozen PointNet in simulation"
    source: "Apps. C.1 and A.2, Tables V–VI and Fig. 14"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, mechanism.flow-matching, trainstage.fine-tuning, learning.online-rl, backbone.u-net, metric.success-rate]
  - label: "FPO · hardware transfer and contact failures"
    source: "Figs. 4 and 17, App. E.1"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, armmodel.franka-research-3, eefmodel.leap-hand, protocol.closed-loop-rollout, probe.error-analysis, metric.success-rate]
  - label: "RialTo adaptation · privileged teacher with BC regularization and distillation"
    source: "Figs. 5 and 14, App. C.2 and Table V"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, backbone.mlp, learning.behavior-cloning, learning.online-rl, transfer.distillation, metric.success-rate]
  - label: "RialTo adaptation · hardware deployment"
    source: "Figs. 4, 5 and 18, App. E.1"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, armmodel.franka-research-3, eefmodel.leap-hand, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Steering alone · zero residual in simulation"
    source: "§IV.C, App. A.2 and Fig. 14"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, probe.controlled-ablation, mechanism.flow-matching, adapt.frozen-backbone, metric.success-rate]
  - label: "Steering alone · zero residual on hardware"
    source: "Figs. 4 and 9, Apps. A.1 and A.5"
    tags: [methodrole.ablation, evalenv.real-robot, transfer.sim-to-real, armmodel.franka-research-3, eefmodel.leap-hand, probe.controlled-ablation, metric.success-rate, statistics.significance-test]
  - label: "Cube Pinch · nearest of 32 base samples on recorded real states"
    source: "Fig. 8 and App. A.3"
    tags: [protocol.offline-evaluation, datasource.real-world-data, task.grasping, stage.offline-assessment]
  - label: "Cube Pinch · 70 shared demos plus 40 clean or 40 retry demos"
    source: "§V.B, Figs. 10 and 16, App. A.5"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, eefmodel.leap-hand, datasource.robot-demonstrations, dataquality.diversity, dataquality.coverage, dataquality.downstream-utility, ablation.data-matched, probe.controlled-ablation, task.grasping, task.regrasping, metric.success-rate]
  - label: "Cube Pinch and Bottle Grasp · object displacements during simulation training"
    source: "§V.C, p. 8 and App. D.5"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, robust.object-perturbation, agent.failure-recovery, task.regrasping, learning.online-rl]
  - label: "Removal of simulated failures · real evaluation"
    source: "§V.C, p. 8"
    tags: [methodrole.ablation, evalenv.real-robot, probe.controlled-ablation, task.grasping, metric.success-rate]
  - label: "Asymmetric versus symmetric critic · simulated Cube Pinch and Cup Grasp"
    source: "§V.C, Fig. 13, App. D.6"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, ablation.oracle-state, probe.controlled-ablation, role.critic, goal.sample-efficiency, metric.success-rate]
  - label: "Real carrot grasps · bottle and cup priors with object-specific steering"
    source: "§V.B and Fig. 12"
    tags: [methodrole.ablation, evalenv.real-robot, transfer.sim-to-real, task.grasping, unseen.unseen-object, heldfrom.pretraining-holdout, metric.success-rate]
  - label: "Multi-task SCORE · cube grasps under wider resets"
    source: "Table I, App. E.2 and Fig. 22"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, transfer.cross-task-transfer, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, task.grasping, dataquality.coverage, metric.success-rate]
figures:
  - image: /paper/p/2606.27475/images/score-steering.webp
    alt:
      en: "The same flow policy appears in real pretraining, simulated steering, and deployment of a card grasp."
      ko: "실물 시연 학습, simulation의 steering, 카드 집기 실행에 같은 flow policy를 쓰는 과정."
    caption:
      en: "Follow the curves below the sampler. Steering concentrates probability on an existing way to grasp the card while keeping the generator fixed."
      ko: "각 sampler 아래 분포를 따라가면 고정된 모델이 만들 수 있는 카드 집기 동작 중 하나에 확률이 집중되는 과정을 볼 수 있다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2606.27475v2#page=2
  - image: /paper/p/2606.27475/images/cube-retries.webp
    alt:
      en: "A hand misses the cube, lifts it, and lets it drop during collection of retry demonstrations."
      ko: "재시도 시연을 수집하면서 손이 큐브를 놓치고 들어 올렸다가 떨어뜨리는 장면."
    caption:
      en: "The operator deliberately creates misses and drops. Keeping the subsequent attempt gives the model examples of how to move when the cube is back on the table."
      ko: "시연자는 일부러 큐브를 놓치거나 떨어뜨렸다. 그 뒤의 시도까지 남기면 큐브가 다시 탁자에 놓였을 때 손을 어떻게 움직일지 보여 줄 수 있다."
    locator: "Fig. 16 · PDF p. 11"
    source: https://arxiv.org/pdf/2606.27475v2#page=11
  - image: /paper/p/2606.27475/images/real-success.webp
    alt:
      en: "Eight real robot tasks with success percentages and Wilson intervals for six policies."
      ko: "여덟 실물 과제에서 여섯 policy의 success rate와 Wilson 신뢰구간을 비교한 막대그래프."
    caption:
      en: "Compare green (residual only), light blue (steering only) and dark blue (both) within each task. Their separation is much greater for Ball Pour than for Credit Card Pick."
      ko: "과제별로 초록색은 residual만, 하늘색은 steering만, 남색은 둘 다 쓴 결과다. 세 막대의 간격이 Credit Card Pick보다 Ball Pour에서 훨씬 크다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2606.27475v2#page=5
  - image: /paper/p/2606.27475/images/cross-task-grasps.webp
    alt:
      en: "A shared policy grasps a bottle, picks up a card, then uses two related grasps on cubes at unusual locations."
      ko: "하나의 policy가 병과 카드를 각각 집고, 두 동작을 응용해 평소 범위 밖에 놓인 큐브를 집는 예."
    caption:
      en: "Compare the bottom two rows with the top two. The authors identify a sliding motion like the card pickup and a reach like the bottle grasp when the cube starts farther away."
      ko: "아래 두 줄을 위의 두 실행과 비교해 보자. 저자들은 위치가 달라진 큐브를 집을 때 카드를 집듯 손을 미끄러뜨리거나 병을 잡듯 멀리 뻗는 동작을 관찰했다."
    locator: "Fig. 22 · PDF p. 21"
    source: https://arxiv.org/pdf/2606.27475v2#page=21
---

## At a Glance

- **Problem.** A simulated hand can trap a ball by striking the table. Rewarding that shortcut risks damaging the real hand. Keeping the robot close to the frequency of each demonstrated motion can also preserve slow or unreliable grasps.
- **Contribution.** SCORE learns from real demonstrations, then spends the entire reinforcement learning budget in simulation. The resulting actor runs on the physical hand alongside the original policy.
- **Novelty.** A learned input to a frozen flow model changes which motion it generates. A second output adjusts each joint target by up to 1.72°.
- **Evidence.** Across eight real tasks, mean success rose from 38.6% for the demonstration policy to 89.3% for SCORE. A matched policy that could only adjust joint targets reached 59.8%.
- **Limitation.** The improvement depends on which motions the prior can generate and how well simulation predicts their effects. The physical soccer ball was soft and uneven, and SCORE succeeded on 60% of pushes.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A hand closes just beside a cube. Its fingers rise empty and the cube moves a few centimetres. Should a demonstrator reset the scene or show the hand coming back? The authors deliberately recorded missed pinches and drops followed by another attempt. Their result is easy to miss if the only test is to run the imitation policy immediately after training. Both versions pick up the cube 30% of the time. The value of the second attempt becomes visible when the policy gets to practice in simulation. [§V.B and Fig. 10](https://arxiv.org/pdf/2606.27475v2#page=7)

### What the hand learns from a miss

The operator uses an Apple Vision Pro to control a Franka Research 3 arm and a LEAP Hand. The system maps tracked hand and end-effector keypoints to coordinated commands for seven arm joints and sixteen finger joints. On a retry, the recording includes the observation after the miss and the commands that bring the fingers back. Those commands supply training targets in a scene that a collection of clean first attempts may rarely visit. [Appendix B.1–B.3](https://arxiv.org/pdf/2606.27475v2#page=9)

{% assign retries = page.figures[1] %}{% include paper-figure.html figure=retries lang="en" %}

| Input or output | One decision on the robot |
| --- | --- |
| Scene | A single external Orbbec Femto Bolt facing the robot provides depth. Crop to the workspace, remove table and background with RANSAC plane fitting, and express 512 XYZ points in metres in the robot base frame. |
| Motion history | Use the current and three preceding joint configurations (4 × 23) and three previous commands (3 × 23). Normalize each joint and target dimension using the training set. Only the current point cloud enters. |
| Conditioning | PointNet compresses the cloud to 64 numbers. Concatenate these with the flattened histories. FiLM uses that vector to scale and shift features in a 1D U-Net operating along time. |
| Action chunk | Generate 16 sets of 23 absolute joint position targets. The joint impedance controller receives the first set at each policy update. |

The [architecture and training details](https://arxiv.org/pdf/2606.27475v2#page=12) and [Table VII](https://arxiv.org/pdf/2606.27475v2#page=13) specify this interface. There is no tactile input. The hand can infer motion from how its joint positions evolved under recent commands.

To train the generator, take a demonstrated action chunk a and draw Gaussian noise x₀ of the same shape. Pick a time t uniformly between zero and one. Feed the U-Net a partially constructed trajectory xₜ = (1 − t)x₀ + ta, the time, and the observation. The conditional flow matching loss is the mean squared error between the predicted velocity and a − x₀. This velocity describes how to turn noise into a sequence of targets. The low-level controller handles physical joint motion separately. At inference, integrating the learned velocity field in five steps generates a chunk. Changing the starting noise can give a different approach to the same cube. [Eq. 4](https://arxiv.org/pdf/2606.27475v2#page=4) · [Appendix D.3](https://arxiv.org/pdf/2606.27475v2#page=13)

### Which part of the motion can reinforcement learning change?

For a given observation, imagine collecting every action the frozen generator can produce as its starting noise varies within a permitted range. The authors call this set the policy’s **support**. A second approach to the cube could be in that set even if ordinary sampling almost never produces it. A constraint on the whole action distribution penalizes changing how often different approaches appear. A support constraint lets a once-rare approach become the default. The set comes from the model, so some members may have no exact counterpart in the recorded demonstrations. [Definitions 1–2 and Eqs. 2–3](https://arxiv.org/pdf/2606.27475v2#page=3)

SCORE implements this choice with **Residual Flow Steering**. One MLP actor takes the frozen PointNet feature and joint and action histories. It produces a single diagonal Gaussian over two consecutive parts of a vector. Equation 5 describes their roles separately, and [Appendix D.6](https://arxiv.org/pdf/2606.27475v2#page=14) explains how the implementation trains them jointly.

1. Clip each coordinate of the steering noise z to [−3, 3]. Start the frozen flow at that z. This is where the actor can select another way to approach the cube.
2. Add the bounded residual to the decoded action. Each of the 23 target angles can shift by at most 1.72° from that selected action. The bound applies to the correction. Two actions decoded from different starting points can be much farther apart. [Eq. 5](https://arxiv.org/pdf/2606.27475v2#page=4)

The authors build the scene in Isaac Lab from a combined arm and hand model and scanned objects. They vary scale, mass, friction and initial poses. Transforming points sampled from meshes with simulator poses lets them run up to 4,096 environments per GPU. The actor sees a point cloud in both domains, although simulation supplies geometry that a single depth camera may miss. For Cube Pinch the task reward is 10 when the cube reaches a height of at least 0.20 m. Small penalties on joint velocity and changes in commands apply across tasks. A second approach earns its value through the eventual lift. [Table III](https://arxiv.org/pdf/2606.27475v2#page=11) · [Appendix D.1](https://arxiv.org/pdf/2606.27475v2#page=12) · [Appendix D.4–D.5](https://arxiv.org/pdf/2606.27475v2#page=14)

Only the training critic gets explicit simulation features such as true object and goal poses. It estimates expected return, helping generalized advantage estimation measure whether a sampled choice did better than expected. PPO increases the likelihood of choices with positive advantage and reduces it for negative ones, clipping the objective to restrain each update. The likelihood ratio compares the new and old actors on the joint vector of noise and correction. Both the flow field and PointNet stay frozen. [Appendix D.6](https://arxiv.org/pdf/2606.27475v2#page=14)

### When the cube slips

The authors select a checkpoint using simulation results and deploy the actor with the original flow model. At 10 Hz, the robot executes only the first target of each chunk and reads the scene again before choosing another command. If the fingers close beside the cube, the next decision uses its new location and the joint history from the missed grasp. The remaining fifteen targets from the old prediction are discarded. The policy can approach again without a separate retry detector or a critic on the robot. [Appendix B.1](https://arxiv.org/pdf/2606.27475v2#page=9) · [Appendix D.7](https://arxiv.org/pdf/2606.27475v2#page=14)

The trial counts as successful when the cube reaches the height threshold, including a lift after a miss. The paper gives the scoring rule but leaves the episode timeout and any cap on retries unspecified. This walkthrough follows the reported control loop. [Figure 16](https://arxiv.org/pdf/2606.27475v2#page=11) shows data collection, and [§V.A](https://arxiv.org/pdf/2606.27475v2#page=5) reports recovery on hardware.

## Evidence

### What changed when 40 demonstrations were replaced?

Both groups shared 70 clean Cube Pinch demonstrations. One group added 40 more clean grasps. The other added 40 sequences in which the operator missed, dropped or displaced the cube and recovered. The authors trained a separate base policy on each set and applied SCORE to each frozen model. [§V.B](https://arxiv.org/pdf/2606.27475v2#page=6) · [Fig. 10](https://arxiv.org/pdf/2606.27475v2#page=7)

| Real Cube Pinch · 110 demonstrations per group | Base | After SCORE |
| --- | --- | --- |
| 70 shared + 40 clean | 30% | 40% |
| 70 shared + 40 with retries | 30% | 100% |

The two base policies had identical success rates, yet replacing the last forty demonstrations produced a sixty percentage point gap after steering. The comparison holds the number of demonstrations fixed. A retry sequence can contain more steps and cover more states. Figure 10 reports whole episodes and gives no count of trials that began with a miss. The 100% bar therefore tells us how often the task ended successfully, leaving the probability of recovery given a miss unknown. [Table II](https://arxiv.org/pdf/2606.27475v2#page=10) lists 100 cube demonstrations for the main suite, a separate count from this ablation.

Two controls clarify what the extra coverage buys. With clean data alone, steering without a residual reached 35%. Full SCORE and a residual alone each reached 40%. The authors observed more precise pinches and no recovery in these runs. In a separate experiment they sometimes displaced the object after contact during simulated cube and bottle training. This kept failure states in the training mix as first attempts improved. Removing those displacements reduced reported real success from 100% to 95%. Most trials succeeded immediately, so overall success was relatively insensitive to the loss of recovery that the authors observed. [Appendix A.5](https://arxiv.org/pdf/2606.27475v2#page=9) · [§V.C](https://arxiv.org/pdf/2606.27475v2#page=8)

### Does steering help beyond a small correction?

Residual-RL removes the noise prediction branch while keeping the observations, privileged critic, optimizer, rollout settings and RL objective fixed. SCORE with ε = 0 keeps steering and removes the correction. These controls separate selecting a motion from refining the selected motion. [Appendix C.3](https://arxiv.org/pdf/2606.27475v2#page=11)

| Setting and sample | Base | Residual-RL | Steering only | SCORE |
| --- | --- | --- | --- | --- |
| Isaac Lab · Cube Pinch · 4,096 environments per method [Fig. 14](https://arxiv.org/pdf/2606.27475v2#page=10) | 2% | 91% | 98% | 97% |
| FR3 + LEAP · Cube Pinch · 30–60 trials per method [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 30% | 84% | 87% | 100% |
| FR3 + LEAP · Ball Pour · 30–44 trials per method [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 0% | 0% | 73% | 84% |
| FR3 + LEAP · Credit Card Pick · 30–40 trials per method [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 10% | 77% | 80% | 81% |

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="en" %}

In Ball Pour a ping-pong ball has to land inside the larger cup. A residual alone never achieved that on hardware, while changing the sampled motion gained 73 points even before adding the residual. For the card, the hand had to raise it 18 cm above its initial height. Local correction alone already gained 67 points. The card pose was fixed in real trials. In Ball Pour only the source cup moved along one axis and the target stayed fixed. The two tasks offer different room for improvement under different resets. [Tables III–IV](https://arxiv.org/pdf/2606.27475v2#page=11)

Across the authors’ eight tasks, 90–170 real demonstrations per task supplied 890 trajectories. The mean gain over Base was 50.7 percentage points and the gain over Residual-RL was 29.5 points. The authors used one training seed and a single checkpoint per task. The 95% Wilson intervals in Figure 4 capture trial uncertainty. They leave variability across retraining runs open. The reported 36.7% reduction in completion time uses successful episodes and excludes Ball Pour because Base never finished it. [Fig. 7](https://arxiv.org/pdf/2606.27475v2#page=6) · [Appendix A.1](https://arxiv.org/pdf/2606.27475v2#page=9)

### How close to the base policy is close enough?

The authors also ran an offline check on recorded Cube Pinch states. At each state they drew 32 actions from Base and measured the distance from each policy’s action to the nearest sample. A new draw from Base itself scored 0.037. SCORE scored 0.046 and Residual-RL 0.048. These are distances to a finite sample, separate from the 1.72° bound on each joint correction. Two methods can remain comparably close to the sampled actions yet choose them with very different success rates. [Fig. 8](https://arxiv.org/pdf/2606.27475v2#page=6) · [Appendix A.3](https://arxiv.org/pdf/2606.27475v2#page=9)

FPO, which fine-tuned the U-Net while freezing PointNet, scored 0.531 in the same check. A concrete transfer failure came on Soccer Push. FPO reached 91% in simulation and 24% on hardware. The authors observed that hitting the table could trap the simulated ball. SCORE reached 50% in simulation and 60% on hardware. Here the ball started in the same range in both domains. The authors attribute part of the remaining difficulty to representing the soft ball as a rigid sphere. [Fig. 14](https://arxiv.org/pdf/2606.27475v2#page=10) · [Table IV](https://arxiv.org/pdf/2606.27475v2#page=12) · [§V.A](https://arxiv.org/pdf/2606.27475v2#page=6)

A useful design comparison is [Object-Centric Residual RL’s correction of a frozen VLA command](/paper/briefs/object-centric/). There the corrector reads object pose, robot state and the current action. SCORE can also change the noise before the action exists. The matched Residual-RL numbers above come from the SCORE authors’ own implementation.

### Can another task supply the missing grasp?

The authors pooled bottle, cube and credit card demonstrations, then trained one actor across the same three simulated tasks. With the wider bottle reset range, the cube could start up to 30 cm either side of centre along the y axis, beyond the usual 20 cm. Both single-task and shared base policies achieved 10%. After steering, single-task success reached 55% and shared success reached 95%. On ordinary cube resets both reached 100%. The wider placements expose a difference that the usual test conceals. [Table I](https://arxiv.org/pdf/2606.27475v2#page=7) · [Table IV](https://arxiv.org/pdf/2606.27475v2#page=12)

{% assign reuse = page.figures[3] %}{% include paper-figure.html figure=reuse lang="en" %}

The authors interpret the two cube grasps as borrowing from the card and bottle tasks. A more stringent test changes the object itself. Running the bottle-trained SCORE policy on a carrot gave 22% real success. Keeping the bottle base and learning steering again in a simulated carrot scene raised it to 67%. With a cup base the same carrot training gave 0%. The authors point to occasional bottleneck pinches as a plausible source of the motion. The 67% result includes additional simulation practice on the target object. [Fig. 12](https://arxiv.org/pdf/2606.27475v2#page=7) · [Appendix E.2](https://arxiv.org/pdf/2606.27475v2#page=15)

## Further Analysis

When planning to train further in simulation, I would test whether adding a demonstration lets the generator propose a useful next move after a failure it has rarely seen. The equal base scores in [Figure 10](https://arxiv.org/pdf/2606.27475v2#page=7) show why testing only immediate deployment could lead to discarding valuable examples.

**Limitation (authors).** The approach assumes that simulation predicts the effects of familiar actions reasonably well, an assumption that weakens when contact dynamics differ substantially, as in [Soccer Push, §VI](https://arxiv.org/pdf/2606.27475v2#page=8).

**Proposed check.** Match the total number of training steps across the two demonstration sets, impose identical displacements after first contact, and report first-attempt success separately from successful lifts per induced miss.

### Related Papers

- [How Agentic Data Curation uses failures to revise demonstrations](/paper/p/2612.06252/)
- [How FOCUS uses earlier frames to select demonstrations](/paper/p/2612.29411/)
- [How SAVER learns recovery from successful demonstrations](/paper/p/2612.16278/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Simulation에서는 손으로 탁자를 내리쳐 공을 가둬도 보상을 받을 수 있다. 실물 손이 손상될 수 있는 동작이다. 그렇다고 시연에 나온 동작의 빈도까지 그대로 유지하면 느리거나 불안정한 grasp도 자주 반복된다.
- **기여.** SCORE는 실물 시연에서 동작을 배운 뒤 강화학습에 필요한 상호작용을 모두 simulation에서 수행한다. 이렇게 학습한 actor와 기존 policy를 실물 로봇에서 함께 실행한다.
- **Novelty.** 고정된 flow model에 넣을 입력을 학습해 어떤 동작을 생성할지 바꾼다. 또 다른 출력으로 각 관절의 목표 각도를 최대 1.72°까지 보정한다.
- **검증.** 실물 여덟 과제의 평균 success rate는 시연으로 배운 policy에서 38.6%, SCORE에서 89.3%였다. 학습 조건을 맞추고 관절 목표만 보정하도록 제한한 비교군은 59.8%였다.
- **한계.** 기존 policy가 어떤 동작을 생성할 수 있는지, 그 동작의 효과를 simulation이 얼마나 잘 예측하는지에 따라 결과가 달라진다. 표면이 울퉁불퉁하고 부드러운 실물 축구공을 미는 과제에서 SCORE의 성공률은 60%였다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

손가락이 큐브 바로 옆에서 오므라든다. 손은 빈 채로 올라오고 큐브는 몇 cm 옆으로 밀려났다. 시연자는 여기서 장면을 초기화할까, 아니면 손을 다시 내려 큐브를 집는 모습까지 보여 줄까? 저자들은 일부러 손끝이 빗나가거나 큐브를 떨어뜨린 뒤 다시 집는 과정까지 기록했다. 시연 학습 직후 로봇을 돌려 보면 이 수고의 가치를 놓치기 쉽다. 두 조건에서 모두 큐브를 집는 데 성공한 비율이 30%였다. 차이는 simulation에서 연습할 기회를 준 뒤 드러났다. [§V.B와 Fig. 10](https://arxiv.org/pdf/2606.27475v2#page=7)

### 손끝이 빗나간 뒤 무엇을 배우나

시연자는 Apple Vision Pro를 쓰고 Franka Research 3 팔과 LEAP Hand를 조작한다. 시스템은 손과 end effector의 움직임을 keypoint로 추적해 팔 7개, 손 16개 관절을 함께 움직이는 명령으로 바꾼다. 재시도 시연에는 집기에 실패한 직후의 관측과 손가락을 다시 가져가는 명령이 함께 기록된다. 한 번에 성공한 시연에서는 보기 어려운 장면에 어떤 명령을 내려야 할지 학습할 수 있다. [Appendix B.1–B.3](https://arxiv.org/pdf/2606.27475v2#page=9)

{% assign retries = page.figures[1] %}{% include paper-figure.html figure=retries lang="ko" %}

| 입력과 출력 | 로봇이 한 번 판단할 때 쓰는 값 |
| --- | --- |
| 장면 | 로봇 정면의 외부 Orbbec Femto Bolt 한 대로 depth를 얻는다. 작업 영역을 잘라 내고 RANSAC으로 평면을 찾아 탁자와 배경을 제거한다. XYZ 좌표 512개를 로봇 베이스 좌표계에서 m 단위로 표현한다. |
| 동작 이력 | 현재와 직전 세 시점의 관절 위치(4 × 23), 앞선 명령 세 개(3 × 23)를 쓴다. 각 관절의 위치와 목표값은 학습 데이터의 차원별 통계로 정규화한다. Point cloud는 현재 것만 쓴다. |
| 조건 입력 | PointNet이 점군을 64차원으로 압축한다. 여기에 한 줄로 펼친 관절과 명령 이력을 이어 붙인다. FiLM은 이 벡터로 시간축을 따라 동작하는 1D U-Net의 feature를 곱셈과 덧셈으로 조절한다. |
| Action chunk | 23개 관절의 절대 목표 위치를 16시점에 걸쳐 예측한다. Policy가 새로 예측할 때마다 첫 시점의 목표만 관절 impedance controller로 보낸다. |

[모델 구조와 학습 설정](https://arxiv.org/pdf/2606.27475v2#page=12), [Table VII](https://arxiv.org/pdf/2606.27475v2#page=13)에 나온 입력과 출력이다. 촉각 신호는 사용하지 않는다. 최근에 어떤 명령을 내렸고 실제 관절 위치가 어떻게 바뀌었는지 함께 보면 손의 움직임을 추정할 수 있다.

생성 모델을 학습할 때는 시연의 action chunk a와 모양이 같은 Gaussian noise x₀를 뽑는다. 0과 1 사이에서 시간 t를 균일하게 뽑아 두 값을 xₜ = (1 − t)x₀ + ta로 섞는다. 이 중간 궤적과 시간, 관측을 U-Net에 넣는다. Conditional flow matching의 loss는 모델이 예측한 속도와 a − x₀ 사이의 평균제곱오차다. 여기서 속도는 잡음을 목표 명령의 시퀀스로 바꾸려면 중간 궤적을 어떻게 변화시켜야 하는지를 나타낸다. 실제 관절 움직임은 하위 controller가 담당한다. Inference에서는 학습한 속도장을 다섯 단계로 적분해 chunk를 만든다. 같은 위치에 있는 큐브를 보더라도 출발점인 잡음을 바꾸면 다른 방향으로 접근할 수 있다. [Eq. 4](https://arxiv.org/pdf/2606.27475v2#page=4) · [Appendix D.3](https://arxiv.org/pdf/2606.27475v2#page=13)

### 강화학습으로 동작의 어디까지 바꿀 수 있나

한 관측을 고정해 놓고 허용 범위 안에서 초기 잡음을 바꿔 가며 기존 모델이 만들 수 있는 모든 행동을 모은다고 하자. 저자들은 이 집합을 policy의 **support**라고 부른다. 평소에 거의 뽑히지 않던 두 번째 접근 동작도 이 집합에 들어갈 수 있다. 행동 분포 전체를 기존 분포와 비슷하게 유지하면 동작을 선택하는 빈도를 바꾸는 데에도 비용이 든다. Support를 기준으로 제한하면 드물게 나오던 동작을 가장 자주 선택할 수 있다. 다만 모델이 생성할 수 있는 집합이므로 시연에 정확히 같은 동작이 한 번도 없었을 수도 있다. [정의 1–2와 Eqs. 2–3](https://arxiv.org/pdf/2606.27475v2#page=3)

SCORE는 **Residual Flow Steering**으로 이 선택을 구현한다. MLP actor 하나가 고정된 PointNet의 출력과 관절·명령 이력을 받는다. Actor가 예측하는 것은 두 부분으로 나뉜 하나의 벡터에 대한 대각 공분산 Gaussian 분포다. Eq. 5에서는 두 출력의 역할을 나눠 설명하고, [Appendix D.6](https://arxiv.org/pdf/2606.27475v2#page=14)에서는 구현 시 한꺼번에 학습하는 방식을 설명한다.

1. Steering에 쓸 잡음 z의 각 좌표를 [−3, 3] 범위로 자른다. 이 z에서 고정된 flow의 적분을 시작한다. 이때 큐브에 접근하는 동작 자체를 바꿀 수 있다.
2. 생성한 행동에 작은 보정값인 residual을 더한다. 23개 관절의 목표 각도는 방금 선택한 동작에서 관절별로 최대 1.72°까지 바뀐다. 이 한도는 보정량에 적용된다. 서로 다른 잡음에서 출발해 생성한 두 동작 사이의 각도 차이는 훨씬 클 수 있다. [Eq. 5](https://arxiv.org/pdf/2606.27475v2#page=4)

저자들은 팔과 손을 결합한 모델과 스캔한 물체로 Isaac Lab에 장면을 만들고 물체의 크기, 질량, 마찰, 초기 자세를 바꿔 가며 연습시켰다. 물체의 mesh에서 뽑은 점들을 simulator가 아는 자세에 따라 옮기는 방식으로 GPU당 최대 4,096개 환경을 동시에 실행했다. 두 환경 모두 actor에 점군을 넣지만, simulation에서는 실제 depth 카메라 한 대로 보기 어려운 표면의 점도 얻을 수 있다. Cube Pinch에서는 큐브의 높이가 0.20 m 이상이면 과제 보상 10을 준다. 모든 과제에서 관절 속도와 명령의 변화에는 작은 페널티를 부과한다. 두 번째 접근의 가치는 결국 큐브를 들어 올려 받는 보상으로 결정된다. [Table III](https://arxiv.org/pdf/2606.27475v2#page=11) · [Appendix D.1](https://arxiv.org/pdf/2606.27475v2#page=12) · [Appendix D.4–D.5](https://arxiv.org/pdf/2606.27475v2#page=14)

학습 중에는 critic만 물체와 목표의 정확한 자세 같은 simulator의 상태값을 직접 받는다. Critic은 앞으로 받을 보상의 기댓값을 추정한다. 이 값을 바탕으로 generalized advantage estimation을 적용해 이번 선택이 예상보다 얼마나 나았는지 계산한다. PPO는 advantage가 양수인 선택의 확률을 높이고 음수인 선택의 확률을 낮추되, 목적함수에 clipping을 적용해 한 번의 업데이트가 지나치게 커지는 것을 억제한다. 이때 새 actor와 이전 actor의 확률비를 계산하는 단위가 잡음과 보정값을 합친 벡터다. Flow의 속도장과 PointNet은 계속 고정해 둔다. [Appendix D.6](https://arxiv.org/pdf/2606.27475v2#page=14)

### 큐브가 밀리면 다음 명령은 언제 바뀌나

저자들은 simulation 결과로 checkpoint를 고르고 학습한 actor와 기존 flow model을 함께 실물 로봇에 올렸다. 로봇은 10 Hz로 각 chunk의 첫 번째 목표만 실행하고 다음 명령을 고르기 전에 장면을 다시 읽는다. 손가락이 큐브 옆에서 오므라들었다면 다음 판단에는 밀려난 큐브의 위치와 방금 집기에 실패한 관절 이력이 들어간다. 직전 예측에서 남은 열다섯 시점의 목표는 버린다. 별도의 재시도 감지기나 실물용 critic 없이도 손을 다시 가져갈 수 있는 구조다. [Appendix B.1](https://arxiv.org/pdf/2606.27475v2#page=9) · [Appendix D.7](https://arxiv.org/pdf/2606.27475v2#page=14)

첫 시도에서 놓쳤더라도 이후에 큐브가 목표 높이에 도달하면 해당 시행은 성공이다. 논문은 성공 기준을 제시했고 episode의 시간제한이나 최대 재시도 횟수는 명시하지 않았다. 여기까지는 논문이 밝힌 제어 과정을 따라 설명한 것이다. [Fig. 16](https://arxiv.org/pdf/2606.27475v2#page=11)은 재시도 시연을 수집하는 장면이며, 실물 로봇이 집기 실패에서 회복했다는 관찰은 [§V.A](https://arxiv.org/pdf/2606.27475v2#page=5)에 나온다.

## 검증 결과

### 시연 40개를 바꿨을 때 무엇이 달라졌나

두 집단은 한 번에 큐브를 집는 시연 70개를 공유한다. 한쪽에는 같은 식으로 깔끔하게 집는 시연 40개를 더했다. 다른 쪽에는 시연자가 큐브를 놓치거나 떨어뜨리거나 밀어낸 뒤 다시 집는 시퀀스 40개를 넣었다. 각 데이터로 base policy를 따로 학습한 다음 두 모델을 각각 고정하고 SCORE를 적용했다. [§V.B](https://arxiv.org/pdf/2606.27475v2#page=6) · [Fig. 10](https://arxiv.org/pdf/2606.27475v2#page=7)

| 실물 Cube Pinch · 집단별 시연 110개 | Base | SCORE 적용 후 |
| --- | --- | --- |
| 공통 70개 + 한 번에 성공 40개 | 30% | 40% |
| 공통 70개 + 재시도 포함 40개 | 30% | 100% |

두 base policy의 성공률은 같았지만 마지막 시연 40개의 내용을 바꾸자 steering 후 두 집단의 성공률이 60%p 벌어졌다. 이 비교에서 맞춘 것은 시연 개수다. 재시도를 포함한 시퀀스는 더 길고 더 다양한 상태를 거칠 수 있다. Fig. 10은 episode 전체의 성공률만 보여 주며 첫 집기에 실패한 시행이 몇 건이었는지 밝히지 않는다. 따라서 100%는 과제를 끝까지 성공한 비율이고, 첫 집기에 실패했을 때 다시 집을 확률은 알 수 없다. [Table II](https://arxiv.org/pdf/2606.27475v2#page=10)에 적힌 큐브 시연 100개는 기본 실험의 수집량으로, 이 비교에서 집단별로 사용한 110개와 구분해야 한다.

두 가지 추가 실험은 재시도 시연이 언제 유용했는지 보여 준다. 한 번에 성공한 시연만 쓰면 residual을 뺀 steering은 35%, SCORE 전체와 residual만 쓴 방법은 각각 40%였다. 저자들은 이 조건에서 집기의 정밀도가 높아졌고 실패 후 회복 동작은 관찰하지 못했다고 적었다. 별도 실험에서는 큐브와 병을 집는 simulation 학습 중 접촉이 일어난 뒤 물체를 예고 없이 옮겼다. 첫 시도에 성공하는 빈도가 높아져도 실패 상태를 계속 경험하게 하려는 목적이다. 이렇게 물체를 옮기는 과정을 빼면 실물 성공률이 100%에서 95%로 내려갔다. 대다수 시행이 첫 시도에 성공해서 저자들이 관찰한 회복 능력 저하가 전체 성공률에는 작게 반영됐다. [Appendix A.5](https://arxiv.org/pdf/2606.27475v2#page=9) · [§V.C](https://arxiv.org/pdf/2606.27475v2#page=8)

### 동작을 고르는 일과 조금 고치는 일의 차이

Residual-RL은 관측, 특권 정보를 받는 critic, optimizer, rollout 설정, RL 목적함수를 유지하고 잡음을 예측하는 부분만 제거했다. SCORE에서 ε = 0으로 놓으면 steering은 유지하고 보정값만 뺄 수 있다. 이 두 조건으로 동작을 고르는 일과 선택한 동작을 다듬는 일의 효과를 나눠 볼 수 있다. [Appendix C.3](https://arxiv.org/pdf/2606.27475v2#page=11)

| 환경과 표본 | Base | Residual-RL | Steering만 | SCORE |
| --- | --- | --- | --- | --- |
| Isaac Lab · Cube Pinch · 방법별 4,096개 환경 [Fig. 14](https://arxiv.org/pdf/2606.27475v2#page=10) | 2% | 91% | 98% | 97% |
| 실물 FR3 + LEAP · Cube Pinch · 방법별 30–60회 [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 30% | 84% | 87% | 100% |
| 실물 FR3 + LEAP · Ball Pour · 방법별 30–44회 [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 0% | 0% | 73% | 84% |
| 실물 FR3 + LEAP · Credit Card Pick · 방법별 30–40회 [Fig. 4](https://arxiv.org/pdf/2606.27475v2#page=5) | 10% | 77% | 80% | 81% |

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="ko" %}

Ball Pour의 목표는 탁구공을 더 큰 컵 안에 넣는 것이다. 실물에서 residual만 쓰면 한 번도 성공하지 못했다. 반면 생성할 동작을 고르는 것만으로도 73%p 올랐다. 카드는 초기 위치보다 18 cm 이상 들어야 성공이다. 여기서는 기존 동작을 보정하는 것만으로 67%p 올랐다. 실물에서 카드의 자세는 고정했고, Ball Pour에서는 공을 쏟는 컵만 한 축으로 옮기며 공을 받는 컵은 고정했다. 과제마다 출발 조건과 각 구성요소로 개선할 수 있는 폭이 모두 달랐다. [Tables III–IV](https://arxiv.org/pdf/2606.27475v2#page=11)

저자들이 구성한 여덟 과제에 사용한 실물 시연은 과제당 90–170개, 총 890개다. 평균 성공률은 Base보다 50.7%p, Residual-RL보다 29.5%p 높았다. 과제별로 학습 seed 하나와 checkpoint 하나를 썼다. Fig. 4의 Wilson 95% 신뢰구간은 각 policy를 여러 번 실행했을 때의 불확실성을 보여 준다. 학습을 다시 했을 때의 변동 폭은 알 수 없다. 완료 시간이 36.7% 줄었다는 수치는 성공한 episode에서만 계산했다. Base가 한 번도 완수하지 못한 Ball Pour는 시간 비교에서 빠졌다. [Fig. 7](https://arxiv.org/pdf/2606.27475v2#page=6) · [Appendix A.1](https://arxiv.org/pdf/2606.27475v2#page=9)

### 기존 policy와의 거리가 가까우면 충분할까

저자들은 기록해 둔 실물 Cube Pinch 상태로 offline 평가도 했다. 각 상태에서 Base의 행동을 32번 뽑은 뒤 각 policy의 행동과 가장 가까운 표본까지 거리를 쟀다. Base에서 독립적으로 한 번 더 뽑은 행동도 거리가 0.037이었다. SCORE는 0.046, Residual-RL은 0.048이었다. 유한한 표본을 기준으로 구한 이 거리와 관절별 보정량의 상한 1.72°는 구분해야 한다. 두 방법 모두 표본 근처에 머물면서도 어떤 행동을 고르느냐에 따라 성공률이 크게 달라질 수 있다. [Fig. 8](https://arxiv.org/pdf/2606.27475v2#page=6) · [Appendix A.3](https://arxiv.org/pdf/2606.27475v2#page=9)

PointNet을 고정하고 U-Net을 fine-tuning한 FPO는 같은 검사에서 거리가 0.531이었다. 실물 전이에 어려움을 겪은 구체적인 예가 Soccer Push다. FPO의 성공률은 simulation에서 91%, 실물에서 24%였다. 저자들은 탁자를 치면 모사된 공을 가둘 수 있다는 점을 관찰했다. SCORE는 simulation에서 50%, 실물에서 60%였다. 이 과제는 두 환경에서 공을 놓는 초기 범위도 같았다. 저자들은 실물 공이 부드러운 데 비해 모사에서는 단단한 구로 표현한 점을 남은 어려움의 한 원인으로 지목했다. [Fig. 14](https://arxiv.org/pdf/2606.27475v2#page=10) · [Table IV](https://arxiv.org/pdf/2606.27475v2#page=12) · [§V.A](https://arxiv.org/pdf/2606.27475v2#page=6)

설계를 비교하려면 [Object-Centric Residual RL에서 고정된 VLA의 명령을 보정하는 방식](/paper/briefs/object-centric/)도 참고할 만하다. 그 연구에서는 물체의 자세, 로봇 상태, 현재 명령을 읽어 보정한다. SCORE는 명령을 만들기 전에 넣는 잡음도 바꿀 수 있다. 위 표의 Residual-RL은 SCORE 저자들이 조건을 맞춰 직접 구현한 비교군이다.

### 다른 과제에서 배운 손동작도 가져올 수 있나

저자들은 병, 큐브, 카드 시연을 합쳐 하나의 base policy를 만들고 세 과제의 simulation에서 actor 하나를 학습했다. 큐브를 놓는 범위를 병 과제만큼 넓히면 y축으로 중심에서 양쪽 20 cm였던 범위가 30 cm까지 늘어난다. 이때 단일 과제와 다중 과제 base policy는 모두 10%였다. Steering 후에는 단일 과제가 55%, 다중 과제가 95%였다. 원래 큐브를 놓던 범위에서는 두 방법 모두 100%였다. 초기 위치를 더 넓게 바꿔 봐야 두 방법의 차이가 드러난다. [Table I](https://arxiv.org/pdf/2606.27475v2#page=7) · [Table IV](https://arxiv.org/pdf/2606.27475v2#page=12)

{% assign reuse = page.figures[3] %}{% include paper-figure.html figure=reuse lang="ko" %}

저자들은 위의 두 가지 큐브 집기가 카드와 병 과제에서 빌려 온 동작이라고 해석한다. 물체 자체를 바꾸면 어떨까? 병을 대상으로 학습한 SCORE를 당근에 그대로 실행하면 실물 성공률이 22%였다. 병으로 배운 base policy를 유지한 채 당근을 넣은 simulation에서 steering을 다시 학습하면 67%로 올랐다. 컵으로 배운 base policy를 사용해 같은 당근 학습을 하면 0%였다. 저자들은 병목을 잡을 때 간혹 쓰던 pinch를 당근에도 활용할 수 있었다고 본다. 67%에는 대상 물체인 당근을 넣고 simulation에서 추가로 연습한 효과가 포함된다. [Fig. 12](https://arxiv.org/pdf/2606.27475v2#page=7) · [Appendix E.2](https://arxiv.org/pdf/2606.27475v2#page=15)

## 추가 분석

Simulation에서 추가로 학습할 계획이라면, 새 시연을 넣었을 때 생성 모델이 생소한 실패 상황에서 유용한 다음 동작을 제안할 수 있는지 먼저 살펴보겠다. [Fig. 10](https://arxiv.org/pdf/2606.27475v2#page=7)에서 두 base policy의 성적이 같았다는 점을 보면, 시연 학습 직후의 성공률만 기준으로 삼다가 쓸모 있는 예시를 버릴 수 있다.

**한계(저자).** 익숙한 동작이라면 simulation이 그 효과를 비교적 정확하게 예측할 수 있다고 가정하는데, [Soccer Push 실험과 §VI](https://arxiv.org/pdf/2606.27475v2#page=8)에서 보듯 두 환경의 접촉 특성이 크게 다르면 이 가정이 약해진다.

**확인 제안.** 두 집단의 시연에 포함된 전체 step 수를 맞추고 첫 접촉 뒤 같은 변위로 물체를 옮긴 뒤, 첫 시도 성공률과 강제로 유도한 실패 중 다시 들어 올린 비율을 따로 보고해 보자.

### 관련 논문

- [Agentic Data Curation이 실패 기록을 바탕으로 시연을 고치는 과정](/paper/p/2612.06252/)
- [FOCUS가 이전 관측을 활용해 시연을 선별하는 방법](/paper/p/2612.29411/)
- [SAVER가 성공한 시연으로 오류 복구를 학습하는 방법](/paper/p/2612.16278/)
