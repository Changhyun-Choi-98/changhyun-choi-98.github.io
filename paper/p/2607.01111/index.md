---
layout: paper-brief
nav_exclude: true
section: paper
title: "FAR: Failure-Aware Retry for Test-Time Recovery and Continual Policy Improvement"
description: "How much does FAR add beyond letting a robot try again? With up to five attempts, success rose from 59.1% to 63.4% across six simulated tasks."
paper_id: arxiv:2607.01111
permalink: /paper/p/2607.01111/
comment_id: paper-2607.01111
date: 2026-12-31
published_on: 2026-07-01
language: en
comments: true
authors: ["Haoran Hao", "Shahram Najam Syed", "Jeffrey Ichnowski", "Jeff Schneider"]
affiliations: ["Robotics Institute, Carnegie Mellon University"]
venue: "Conference on Robot Learning (CoRL 2026)"
paper_version: v3
paper_url: https://arxiv.org/abs/2607.01111v3
aliases: ["FAR", "Failure-Aware Retry", "FCPA", "Failure-Contrastive Preference Adaptation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2607.01111v3
  - label: Project
    url: https://hoar012.github.io/FAR-Project/
  - label: Code
    url: https://github.com/Hoar012/FAR
summary: "With up to five attempts on six simulated tasks, FAR raised success from 59.1% for naive retries to 63.4%. When a gripper nudges a can away, the policy learns from the old contact and looks again to grasp the can where it landed."
summary_ko: "Simulation 여섯 과제에서 최대 다섯 번씩 시도할 때 단순 재시도의 success rate는 59.1%, FAR는 63.4%였다. 그리퍼가 캔을 밀어냈다면 직전 접촉 장면으로 policy를 고친 뒤, 카메라로 캔이 옮겨 간 자리를 다시 보고 잡는다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.policy, artifact.training-recipe, modelscope.specialist-model, goal.success-improvement, goal.robustness, goal.sample-efficiency]
featured_tags: [modelname.diffusion-policy, trainstage.test-time-adaptation, agent.failure-recovery, learning.online-rl, armmodel.xarm-7]
conditions:
  - label: "Task-specific Diffusion Policy · expert pretraining and IQL critic"
    source: "§§3–4.1, Eqs. 1–2, Appendix C.1–2 and Table 8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, mechanism.diffusion, objective.noise-prediction, backbone.u-net, fusion.concatenation, fusion.film, role.critic, learning.behavior-cloning, learning.offline-rl, trainstage.pretraining, traincoverage.single-task-training, datasource.robot-demonstrations, dataunit.trajectory, annotation.action-label, repro.hyperparameters]
  - label: "ResNet-18 per view and time · ImageNet-1K initialization and spatial softmax"
    source: "Appendix C.1, pp. 19–20"
    tags: [methodrole.proposed-method, backbone.cnn, lineage.vision-encoder, lineage.pretrained, family.vision-encoder, datasetname.imagenet, resourcerole.training-source, modality.rgb]
  - label: "Failure-Contrastive Preference Adaptation · ten updates between attempts"
    source: "§4.1, Algorithm 1, Eqs. 3–7, Appendices B.4 and C.3, Fig. 9 and Table 8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, agent.failure-recovery, trainstage.test-time-adaptation, role.critic, mechanism.diffusion, objective.noise-prediction, objective.contrastive-learning, inference.sampling, inference.reranking, inference.multi-step, inference.stochastic, annotation.success-label, annotation.preference-label, annotation.pseudo-label, alignment.paired, dataunit.trajectory, metric.latency, repro.hyperparameters]
  - label: "Simulation · unmodified DP, naive retries and Bellman-Guided Retrials"
    source: "Tables 1–2, §5.1 and Appendices D.1–2"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.simulation, bench.maniskill3, envframework.robosuite, bench.robomimic, learning.behavior-cloning, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, probe.matched-baseline, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "Simulation · DP-FAR · ManiSkill and RoboSuite · six tasks, five attempts at most"
    source: "Table 1, Fig. 3, Table 9 and Appendix D.2"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.test-time-adaptation, evalenv.simulation, bench.maniskill3, envframework.robosuite, armcount.single-arm, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.temporal-ensembling, execution.receding-horizon, task.grasping, task.pick-and-place, task.tool-use, object.articulated-object, agent.failure-recovery, robust.recovery-trial, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
  - label: "Simulation · DP-FAR · RoboMimic Lift, Can and Square at two demonstration counts each"
    source: "Table 2, Figs. 6 and 10, Table 9 and Appendix D.2"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.test-time-adaptation, evalenv.simulation, bench.robomimic, armcount.single-arm, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.temporal-ensembling, execution.receding-horizon, task.grasping, task.pick-and-place, task.insertion, agent.failure-recovery, robust.recovery-trial, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, use.critic-input, stage.training-and-inference]
  - label: "Simulation · hindsight versus live interruption, preference pairs and retry perturbations"
    source: "§5.4, Tables 3–7 and Appendices B.2–3"
    tags: [methodrole.ablation, modelname.diffusion-policy, evalenv.simulation, bench.maniskill3, envframework.robosuite, bench.robomimic, agent.failure-recovery, robust.recovery-trial, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "Simulation · extra comparisons with CCIL and V-GPS"
    source: "Appendix B.2 and Table 4"
    tags: [methodrole.baseline, evalenv.simulation, bench.maniskill3, envframework.robosuite, bench.robomimic, protocol.closed-loop-rollout, robust.recovery-trial, metric.success-rate]
  - label: "Physical xArm · single rollout, naive retry and Bellman-Guided Retrials"
    source: "Fig. 2, §5.2, Appendices C.3 and D.3"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.real-robot, armmodel.xarm-7, armcount.single-arm, action.cartesian-delta, execution.closed-loop, task.pick-and-place, task.pouring, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical xArm · DP-FAR · Drawer, Pot and Tea with a human verdict after each attempt"
    source: "Fig. 2, §5.2, Table 9, Appendices C.3 and D.3"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.test-time-adaptation, evalenv.real-robot, armmodel.xarm-7, armcount.single-arm, embodiment.fixed-base-arm, control.position-control, action.cartesian-delta, execution.closed-loop, execution.action-chunking, execution.temporal-ensembling, task.grasping, task.pick-and-place, task.pouring, object.articulated-object, agent.failure-recovery, robust.recovery-trial, protocol.closed-loop-rollout, protocol.manual-rating, annotation.success-label, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.human-annotation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, use.critic-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, use.critic-input, stage.training-and-inference]
  - label: "Continual improvement · value learning from failures and weighted imitation of successes"
    source: "§§4.2 and 5.3, Eq. 8, Figs. 4, 7–8, Appendices C.2 and D.2"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, evalenv.simulation, bench.maniskill3, envframework.robosuite, bench.robomimic, learning.online-rl, trainstage.fine-tuning, role.critic, objective.noise-prediction, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, dataunit.episode, annotation.success-label, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate, metric.sample-count]
  - label: "Authors’ public implementation · simulation evaluation and training scripts"
    source: "Hoar012/FAR a3d6d01, README, far/classes/evaluator.py, far/policies/diffusion_policy.py and far/diffusion/data4robotics/models/diffusion_unet.py"
    tags: [methodrole.proposed-method, evalenv.simulation, trainstage.test-time-adaptation, objective.noise-prediction, learning.behavior-cloning, release.open-code, release.training-code, release.evaluation-code, release.demo-video, repro.environment-spec, repro.evaluation-script]
figures:
  - image: /paper/p/2607.01111/images/far-overview.png
    alt:
      en: "An unsuccessful lid placement, the change in the action distribution and a successful second attempt, with arrows into three replay buffers"
      ko: "뚜껑을 놓는 데 실패한 첫 시도와 action 분포의 변화, 두 번째 시도와 세 replay buffer로 이어지는 화살표"
    caption:
      en: "Follow the red point on the first value curve up to the change in the policy. The arrows along the bottom carry both outcomes into a later training loop."
      ko: "왼쪽 value 곡선의 빨간 점에서 위로 올라가면 policy가 어떻게 달라지는지 보인다. 아래쪽 화살표는 두 시도의 결과를 이후 학습으로 보낸다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2607.01111v3#page=2
  - image: /paper/p/2607.01111/images/far-can.png
    alt:
      en: "Two rows of gripper paths for naive retry, Bellman-Guided Retrials and FAR in RoboMimic Can"
      ko: "RoboMimic Can에서 단순 재시도, Bellman-Guided Retrials, FAR의 첫 시도와 두 번째 시도에 그리퍼가 그린 경로"
    caption:
      en: "Red marks possible errors near contact. In the second row only the FAR path crosses from the tray on the left to the bins on the right."
      ko: "빨간 점은 접촉 부근에서 실패에 영향을 줬을 만한 구간이다. 아래 줄에서는 FAR의 경로만 왼쪽 쟁반에서 오른쪽 수납칸까지 이어진다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2607.01111v3#page=9
  - image: /paper/p/2607.01111/images/far-xarm.png
    alt:
      en: "Success rates of four policies on Drawer, Pot and Tea with a physical xArm"
      ko: "실물 xArm으로 Drawer, Pot, Tea를 수행한 네 방법의 success rate"
    caption:
      en: "Compare the green naive retry bars with the pink FAR bars. They coincide on Drawer. Each 0.05 on the vertical axis represents one episode out of 20 per task."
      ko: "단순 재시도는 청록색, FAR는 분홍색이다. Drawer에서는 두 막대가 같은 높이다. 과제별로 세로축 0.05가 20개 episode 중 한 건에 해당한다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2607.01111v3#page=7
  - image: /paper/p/2607.01111/images/far-learning.png
    alt:
      en: "Continual learning curves for Lift, Door and Can plotted against episodes and environment steps"
      ko: "Lift, Door, Can에서 episode 수와 environment step 수에 따라 그린 continual learning 곡선"
    caption:
      en: "The top row charges for starting a new scene. The bottom row counts interactions within retries as well. Look at how close the curves get on Can under the second accounting."
      ko: "위쪽 가로축은 새 장면에서 시작한 횟수, 아래쪽은 재시도를 포함해 환경에서 움직인 step 수다. 오른쪽 Can에서 아래쪽 곡선들이 얼마나 가까워지는지 비교할 수 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2607.01111v3#page=7
---

## At a Glance

- **Problem.** A gripper that misses a can may also push it away. Trying the same policy again can repeat the miss in a scene that has already changed.
- **Contribution.** Failure-Aware Retry (FAR) updates a Diffusion Policy between attempts, then uses successful recoveries to improve the policy across episodes.
- **Novelty.** A critic finds stretches where progress appears to reverse. The policy learns to prefer alternative motions at those states and adds small perturbations during the retry.
- **Evidence.** On six ManiSkill and RoboSuite tasks, allowing up to five attempts raised mean success from 47.0% to 59.1%. FAR reached 63.4% under the same five-attempt limit.
- **Limitation.** The robot must be able to return to its starting pose. A person judged each attempt on the physical xArm.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where is the can on the second attempt?

In the first row of Figure 6 the gripper reaches the red can on the left tray and pushes it away as the fingers come into contact. Suppose the gripper now closes perfectly at the old location. It will close on empty space. The RoboMimic Can task requires the robot to lift the can and put it in the correct bin on the right. Each attempt allows 200 environment steps. If the simulator has yet to signal completion when time runs out, the robot has a failed attempt to learn from. [§5.5 and Fig. 6](https://arxiv.org/pdf/2607.01111v3#page=9) · [Table 9 and Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

{% assign can = page.figures[1] %}{% include paper-figure.html figure=can lang="en" %}

The distinction between **when the robot learns and when it acts** matters here. FAR can revisit the camera views recorded just before the push as often as it likes. The next attempt starts with the can where the push left it. How does a correction learned in the first scene reach the second?

### What the robot predicts every step

The policy sees the previous and current observations. In simulation each includes an external RGB view, a wrist RGB view, the pose of the end effector and the gripper position. Separate ResNet-18 encoders initialized from ImageNet process the views and time points. Spatial softmax turns feature maps into compact location features. The model joins these with the robot state. FiLM layers use this information and the diffusion step to modulate a one-dimensional U-Net. [Appendix C.1](https://arxiv.org/pdf/2607.01111v3#page=19) · [Network details](https://arxiv.org/pdf/2607.01111v3#page=20)

During behavior cloning, the model learns to predict Gaussian noise added to an expert motion. At execution, DDIM starts with noise and progressively removes it to produce an **action chunk**, a plan for eight steps. In simulation this is an 8 × 7 array. Each row commands six changes in tool position and orientation plus gripper opening or closing, all scaled to [−1, 1]. The paper leaves the coordinate frame unspecified. [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21) · [Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

Imagine that the last prediction had the fingers beginning to close on its second step. The next camera view now places the can farther away. A new prediction might keep the fingers open on its first step. Those two predictions refer to the same instant. The controller averages overlapping predictions for that instant, sends one command, then reads the next observation. This distinction also matters for learning. The critic scores a whole chunk, but the robot gets its immediate reward and next state from that single command. [§4.1](https://arxiv.org/pdf/2607.01111v3#page=4) · [Temporal aggregation in the released policy](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/policies/diffusion_policy.py#L133-L160)

### Which part of the reach should change?

Two functions trained on the demonstrations divide the work. **V** estimates how promising a state looks. **Q** evaluates a particular chunk from that state. The authors train Q toward the observed reward plus 0.99 times V at the next state. They fit V to Q on demonstrated actions with expectile regression. At the chosen expectile of 0.7, an underestimate receives more weight than an equal overestimate. This lets better demonstrated actions pull V upward without maximizing over untried motions. The training uses rewards. The retry itself needs the attempt outcome and recorded history. [Eqs. 1–2](https://arxiv.org/pdf/2607.01111v3#page=3) · [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21)

Once the attempt fails, FAR subtracts V at each recorded start from V eight steps later. It selects chunks at or below the tenth percentile of those changes within that attempt. A steady approach to the can may escape selection even if the attempt ends in failure. The red points in Figure 6 cluster around contact. They mark where the value estimate deteriorated, a clue to where the policy might need a correction. [Eq. 3 and Algorithm 1](https://arxiv.org/pdf/2607.01111v3#page=4)

FAR samples 64 alternatives from the recorded observation at the start of a suspect chunk. It measures how far each candidate is from the failed motion. The mean of those distances sets the lower cutoff and 1.0 sets the upper cutoff. If the mean is 0.30, for example, a distance of 0.10 would repeat too much of the old motion and 1.20 would stray too far. A candidate at 0.45 gets a chance to compete. Q ranks the survivors. The top eight each form a pair with the same failed chunk. None of those eight needs to have moved the can successfully. [Eqs. 4–5](https://arxiv.org/pdf/2607.01111v3#page=4) · [Appendix C.3](https://arxiv.org/pdf/2607.01111v3#page=20)

### How a preference changes the next grasp

Failure-Contrastive Preference Adaptation (FCPA) measures the noise prediction error of each side of a pair. Call the squared errors E− for the failed chunk and E+ for the alternative. Equation 6 minimizes **−log σ(0.1 × (E− − E+))**, where σ is the sigmoid. If the errors are equal, the sigmoid gives 0.5. Lowering E+ while E− stays fixed pushes that number toward one and reduces the loss. FCPA updates the denoising network using that preference even though the simulator never graded the alternative. Ten gradient steps take roughly 1.5 to 3 seconds on an NVIDIA A5000. [Eq. 6](https://arxiv.org/pdf/2607.01111v3#page=4) · [Appendix B.4](https://arxiv.org/pdf/2607.01111v3#page=18)

There are details worth keeping separate when reproducing this result. Table 8 specifies AdamW at a learning rate of 0.00001. In the authors’ December 4 code, the update freezes the visual encoder and uses Adam. The loss adds the mean denoising error of the preferred candidates to the pairwise term, so raising E− alone still leaves a cost for a poorly predicted alternative. The evaluator averages the L2 distances of the eight individual steps and reopens the full candidate pool if fewer than eight survive. These are settings in the released implementation. The tables do not identify the exact commit used for the runs. [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21) · [Optimizer](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/policies/diffusion_policy.py#L802-L818) · [Loss](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/diffusion/data4robotics/models/diffusion_unet.py#L438-L495) · [Selection](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/classes/evaluator.py#L170-L201)

Only the arm returns to its starting pose. The updated policy sees the displaced can through the cameras and generates a fresh approach. During simulated retries, FAR adds Gaussian noise with standard deviation 0.1 per action dimension to the aggregated command with probability 0.5. This gives the gripper another way to change the contact point, even if the preferred motions were very similar. In Figure 6 the second grasp holds and the trajectory crosses to the bin. A successful placement ends the episode. Another miss would trigger the same procedure while attempts remain, up to five attempts including the first. [Eq. 7](https://arxiv.org/pdf/2607.01111v3#page=5) · [Fig. 6](https://arxiv.org/pdf/2607.01111v3#page=9) · [Evaluation protocol](https://arxiv.org/pdf/2607.01111v3#page=22)

## Evidence

### How much does another chance buy?

The DP column below gives the base Diffusion Policy one attempt. Naive retry (DP-NR) keeps its weights fixed. In the authors’ version of Bellman-Guided Retrials (DP-BGR), a close match to a stored failure state triggers sampling of 16 chunks. The robot chooses the one farthest from the old action. Once the can moves, the authors suggest that avoiding the old action may offer little guidance. All three retry methods have the same attempt limit. Success means finishing the task at least once within it. [Appendix D.1](https://arxiv.org/pdf/2607.01111v3#page=21) · [Sampling rule](https://arxiv.org/pdf/2607.01111v3#page=22)

The simulated arms use external and wrist RGB plus proprioception. The authors evaluate 50 episodes per task and report means across three seeds. The last two rows show the same Can task with different numbers of training demonstrations. [Tables 1–2](https://arxiv.org/pdf/2607.01111v3#page=6)

| Simulation, up to five attempts for retries | DP | DP-NR | DP-BGR | DP-FAR |
| --- | ---: | ---: | ---: | ---: |
| ManiSkill and RoboSuite, six tasks | 47.0% | 59.1% | 57.8% | 63.4% |
| RoboMimic, three tasks at two data sizes each | 52.2% | 64.9% | 65.1% | 70.9% |
| Can, 10 demonstrations | 42.7% | 54.7% | 54.0% | 58.0% |
| Can, 20 demonstrations | 82.7% | 86.0% | 90.7% | 89.3% |

On the six tasks in Table 1, giving the unchanged policy more attempts accounts for 12.1 of the 16.4 percentage points separating DP and FAR. With the attempt limit held at five, FAR adds 4.3 points over naive retry. This comparison includes both the update and the extra action noise. It also counts successes on the first try. To estimate recovery conditional on failure, we would need to follow just the episodes that missed on their first attempt.

The single Can trajectory shows how FAR can succeed. It cannot tell us how often FAR beats BGR. With 20 demonstrations, BGR leads FAR by 1.4 points on Can. The standard deviations across seeds are 1.2 and 6.1 points respectively. A difference of this size gives little reason to pick a winner for that setting.

### Should a drop in value stop the robot?

Tables 3 and 4 use a different mix. They include PullCube, LiftPeg, Bread, Door and two versions of Lift trained on five or ten demonstrations. Here naive retry reaches 68.3%, FCPA alone 72.8%, perturbation alone 72.0% and the combination 74.9%. On Door, FCPA alone reaches 87.3% and the combination reaches 86.7%. Adding noise helped the mean even though it gave no apparent advantage on Door. [Table 3](https://arxiv.org/pdf/2607.01111v3#page=8)

Changing the timing of the decision has a larger effect. Using the value change during execution to flag trouble yields 56.2% on the same six settings, against 74.9% for hindsight attribution. The authors observed that the robot could keep returning to states it had already visited. A temporary loss of progress may be part of a motion that will succeed if allowed to finish.

Even in hindsight, picking alternatives by Q instead of at random changes the mean by only 0.7 points, from 74.2% to 74.9%. That comparison changes the source of positives while retaining the value estimate used to locate failures. [Tables 4–5 and Appendix B.2](https://arxiv.org/pdf/2607.01111v3#page=17)

### What did the xArm actually finish?

The physical 7-DoF xArm uses a third-person ZED Mini RGB camera and proprioception. It receives position changes at 30 Hz. The authors collected 20 successful demonstrations per task for training. For evaluation each method faced the same 20 starting configurations per task. A human supplied a binary verdict after each attempt, with up to three attempts for retry methods. The controller perturbed only translation, held a target offset for several steps and blended 30% of the previous offset with 70% of the target to reduce jitter. [Appendix C.3](https://arxiv.org/pdf/2607.01111v3#page=20) · [Appendix D.3](https://arxiv.org/pdf/2607.01111v3#page=23)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="en" %}

| Physical task, completed episodes read from Fig. 2 | DP | DP-NR | DP-BGR | DP-FAR |
| --- | ---: | ---: | ---: | ---: |
| Drawer, push the drawer shut | 18/20 | 19/20 | 19/20 | 19/20 |
| Pot, put the lid on the pot | 12/20 | 13/20 | 14/20 | 16/20 |
| Tea, pour water into the cup | 11/20 | 11/20 | 11/20 | 13/20 |

Converting the plotted rates to counts gives 48 completions for FAR and 43 for naive retry across 60 starts, an 8.3 percentage point difference. All five extra completions come from Pot and Tea. The bars give totals, so they cannot show whether FAR also lost some starts that naive retry completed. [Fig. 2](https://arxiv.org/pdf/2607.01111v3#page=7) · [Task definitions](https://arxiv.org/pdf/2607.01111v3#page=22)

### What survives into the next episode?

The authors ran a separate continual learning experiment in simulation. Return to the two Can attempts. The failed push and the successful pickup both help train the critic alongside the expert demonstrations. Only demonstrations and successful trajectories supply imitation targets for the policy. Each denoising error gets a weight of exp((Q − V) / η), with η set to one. A useful recovery can therefore teach the next policy how to grab a displaced can while a stretch of hesitation in that same success gets less weight. [§4.2 and Eq. 8](https://arxiv.org/pdf/2607.01111v3#page=5)

{% assign learning = page.figures[3] %}{% include paper-figure.html figure=learning lang="en" %}

Each training epoch collects 20 episodes. The authors evaluate every five epochs and add exploration noise to all methods during collection. In Figure 4 the robot gets up to five attempts per episode on Lift, Door and Can. An episode with four failed reaches and a successful fifth costs one scene setup and many more steps than an immediate success.

Reading the bottom row at a fixed step count helps separate those costs. The FAR curve stays high on Lift, while several Can curves cluster near 70% at 300,000 steps. These plots include retries during evaluation, so the improvement of the very first attempt remains an open question. [Fig. 4](https://arxiv.org/pdf/2607.01111v3#page=7) · [Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

## Further Analysis

For a failed grasp, I would keep the observation that produced the mistake alongside the one that starts the retry. The pair makes it possible to ask whether learning from the old contact still helps as the object moves farther away.

**Limitation (authors).** The study uses policies trained for individual tasks, relies on external judgments or time limits to signal failure and leaves the safety of exploratory motions open. [§6](https://arxiv.org/pdf/2607.01111v3#page=9)

**Proposed check.** Replay the same failed Can states in simulation with identical perturbations and either enable or skip FCPA, then compare second-attempt placements by how far the first contact moved the can.

### Related Papers

- [How CALM learns from a single outcome label when a failed card insertion shares the approach with a successful one](/paper/p/2612.30370/)
- [How REGAIN separates a repaired grasp from a completed task after control returns to the original policy](/paper/p/2612.43849/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그리퍼가 캔을 놓치면서 옆으로 밀어낼 수 있다. 캔의 위치까지 바뀐 상황에서 같은 policy를 다시 실행하면 비슷한 실수를 되풀이하기 쉽다.
- **기여.** Failure-Aware Retry(FAR)는 시도와 시도 사이에 Diffusion Policy를 갱신한다. 회복에 성공한 기록은 이후 여러 episode에 걸쳐 policy를 개선하는 데도 쓴다.
- **Novelty.** Critic이 목표에서 멀어진 듯한 구간을 찾으면 그때 다른 동작을 더 선호하도록 policy를 학습시킨다. 재시도 중에는 작은 perturbation을 더해 접촉 위치가 달라질 여지를 준다.
- **검증.** ManiSkill과 RoboSuite 여섯 과제에서 시도 횟수를 한 번에서 최대 다섯 번으로 늘리면 평균 success rate가 47.0%에서 59.1%로 올랐다. 같은 다섯 번을 허용한 FAR는 63.4%였다.
- **한계.** 팔을 시작 자세로 돌릴 수 있어야 한다. 실물 xArm 실험에서는 사람이 시도마다 성공 여부를 판정했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 두 번째 시도에서 캔은 어디에 있을까?

Figure 6의 첫 줄을 보면 그리퍼가 왼쪽 쟁반의 빨간 캔까지 잘 도착한다. 그런데 손가락이 닿는 순간 캔을 밀어낸다. 다음번에 그리퍼가 원래 위치에서 정확히 닫힌다고 가정해 보자. 손가락 사이에 캔이 없으니 허공을 잡게 된다. RoboMimic의 Can 과제는 캔을 들어 오른쪽의 지정된 칸에 넣어야 끝난다. 한 번에 허용된 200 environment step이 다 지나도록 simulator가 완료 신호를 주지 않으면 첫 시도는 실패로 남는다. [§5.5와 Fig. 6](https://arxiv.org/pdf/2607.01111v3#page=9) · [Table 9와 Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

{% assign can = page.figures[1] %}{% include paper-figure.html figure=can lang="ko" %}

여기서 **학습에 쓰는 장면과 다시 움직일 때 보는 장면**을 구분해야 한다. 캔을 밀기 직전의 영상은 기록해 뒀으니 몇 번이든 다시 볼 수 있다. 막상 로봇이 다시 시도할 때는 캔이 이미 밀려나 있다. 이전 장면에서 배운 내용을 새 위치에 있는 캔을 잡을 때 어떻게 활용할 수 있을까?

### 여덟 동작을 예측하고 하나씩 실행하는 이유

Policy는 직전과 현재, 두 시점의 관측을 함께 받는다. Simulation에서는 외부 카메라와 손목 카메라가 촬영한 RGB 영상에 end effector의 위치와 방향, 그리퍼 위치를 더한다. 시점과 카메라별로 ImageNet 가중치로 초기화한 ResNet-18 encoder를 따로 둔다. Spatial softmax가 각 feature map에서 특징이 두드러지는 위치를 추려 내면 이를 로봇 상태와 이어 붙인다. FiLM layer는 이 정보와 diffusion step에 따라 1D U-Net 내부의 특징을 조절한다. [Appendix C.1](https://arxiv.org/pdf/2607.01111v3#page=19) · [Network 구성](https://arxiv.org/pdf/2607.01111v3#page=20)

Behavior cloning에서는 전문가가 보여 준 동작에 Gaussian noise를 섞은 뒤 모델이 그 noise를 맞히게 한다. 실행할 때는 DDIM으로 무작위 noise를 조금씩 걷어 내며 앞으로 여덟 step의 동작을 한꺼번에 예측한다. 이 묶음을 **action chunk**라고 부른다. Simulation의 출력은 8 × 7 배열이다. 한 행에서 앞 여섯 값은 end effector의 위치와 방향을 얼마나 바꿀지, 마지막 값은 그리퍼를 열지 닫을지 정한다. 각 값의 범위는 [−1, 1]이고 논문에는 이 변화량의 기준 좌표계가 명시돼 있지 않다. [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21) · [Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

직전에 예측한 두 번째 동작이 손가락을 닫기 시작하는 동작이었다고 해 보자. 한 번 움직이고 나서 보니 캔이 예상보다 멀다. 이번 예측의 첫 행에는 손가락을 좀 더 열어 두라는 명령이 나올 수 있다. 두 예측이 가리키는 실행 시각은 같다. Controller는 이처럼 같은 시각에 해당하는 예측을 가중평균해 명령 하나를 보내고 다음 관측을 받는다. 이 차이는 학습에도 영향을 준다. Critic은 chunk 전체에 점수를 주지만 즉시 받는 reward와 다음 상태는 실제로 보낸 명령 하나로 결정된다. [§4.1](https://arxiv.org/pdf/2607.01111v3#page=4) · [공개 구현의 temporal aggregation](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/policies/diffusion_policy.py#L133-L160)

### 캔으로 다가가는 과정 중 어디를 고쳐야 할까?

시연으로 학습한 두 함수가 역할을 나눠 맡는다. **V**는 지금 상태에서 앞으로 얼마나 좋은 결과를 기대할 수 있을지 추정한다. **Q**는 그 상태에서 특정 chunk를 선택했을 때의 기대값을 추정한다. Q의 학습 목표는 관측한 reward에 다음 상태의 V를 0.99배 한 값을 더한 것이다. V는 시연에 등장한 동작의 Q에 맞춰 학습한다. 저자들이 쓴 expectile regression에서 계수 0.7은 V가 Q보다 작을 때 같은 크기의 반대쪽 오차보다 큰 가중치를 준다는 뜻이다. 시도해 본 적 없는 동작까지 모두 비교해 최댓값을 찾을 필요 없이, 시연 중 결과가 좋을 것으로 보이는 동작들이 V를 더 끌어올린다. Critic을 학습할 때는 reward를 쓰고 실제로 재시도할 때는 성공 여부와 직전 기록을 쓴다. [식 1–2](https://arxiv.org/pdf/2607.01111v3#page=3) · [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21)

실패가 확정되면 기록을 다시 훑으면서 각 시점의 V를 여덟 step 뒤의 V에서 뺀다. 이 변화량을 작은 값부터 정렬해 같은 시도 안에서 하위 10%에 드는 chunk를 추린다. 마지막에 캔을 놓쳤더라도 그리퍼가 캔을 향해 순조롭게 다가가던 구간은 여기서 빠질 수 있다. Figure 6에서 빨간 점은 손가락과 캔이 닿는 곳에 몰려 있다. 그 부근에서 기대값이 낮아졌으니 어느 동작을 먼저 고쳐 볼지 단서를 얻은 셈이다. [식 3과 Algorithm 1](https://arxiv.org/pdf/2607.01111v3#page=4)

FAR는 의심스러운 chunk가 시작될 때 기록한 관측을 policy에 다시 넣어 후보 64개를 뽑는다. 각 후보가 실패 동작과 얼마나 다른지 거리로 구하고 그 평균을 하한으로, 1.0을 상한으로 둔다. 가령 평균 거리가 0.30이면 0.10인 후보는 실패 동작과 너무 비슷하고, 1.20인 후보는 너무 멀리 벗어난다. 거리가 0.45인 후보는 다음 비교에 들어간다. 남은 후보를 Q가 높은 순서로 정렬해 상위 여덟 개를 뽑고 각각을 같은 실패 동작과 짝짓는다. 이 여덟 후보는 아직 실제로 캔을 옮겨 본 적이 없어도 선호 대상으로 쓰인다. [식 4–5](https://arxiv.org/pdf/2607.01111v3#page=4) · [Appendix C.3](https://arxiv.org/pdf/2607.01111v3#page=20)

### 후보를 더 선호하게 만들면 다음 파지는 어떻게 달라질까?

Failure-Contrastive Preference Adaptation(FCPA)은 한 쌍을 이루는 두 동작에서 각각 noise를 얼마나 잘 맞혔는지 비교한다. 실패 동작의 제곱 오차를 E−, 선호 후보의 제곱 오차를 E+라고 하자. 식 6에서 최소화하는 값은 **−log σ(0.1 × (E− − E+))**다. σ는 sigmoid 함수다. 두 오차가 같으면 sigmoid 값은 0.5다. E−가 그대로일 때 E+가 작아지면 이 값은 1에 가까워지고 loss는 낮아진다. Simulator가 후보 동작의 결과를 채점해 주지 않아도 이 선호 관계를 이용해 denoising network를 학습시킬 수 있다. NVIDIA A5000 한 장에서 policy를 열 번 갱신하는 데 약 1.5~3초가 걸렸다. [식 6](https://arxiv.org/pdf/2607.01111v3#page=4) · [Appendix B.4](https://arxiv.org/pdf/2607.01111v3#page=18)

재현할 때는 논문과 공개 코드의 설정을 나눠 볼 필요가 있다. Table 8에 적힌 optimizer는 AdamW이고 learning rate는 0.00001이다. 저자들이 12월 4일에 올린 코드에서는 visual encoder를 고정하고 Adam을 쓴다. 또 두 오차를 비교하는 항에 선호 후보 자체의 평균 denoising error를 더한다. 따라서 E−만 높여 두 동작의 격차를 벌려도 선호 후보를 제대로 예측하지 못한 만큼 loss가 남는다. 후보를 고를 때는 여덟 step에서 각각 구한 L2 거리를 평균하고, 거리 조건을 통과한 후보가 여덟 개 미만이면 전체 후보를 다시 비교한다. 논문 결과표에는 실험 당시 사용한 코드의 commit이 명시돼 있지 않다. [Table 8](https://arxiv.org/pdf/2607.01111v3#page=21) · [Optimizer](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/policies/diffusion_policy.py#L802-L818) · [Loss](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/diffusion/data4robotics/models/diffusion_unet.py#L438-L495) · [후보 선택](https://github.com/Hoar012/FAR/blob/a3d6d01c5c5adff37a8b2177a0c895b1cf27622e/far/classes/evaluator.py#L170-L201)

시작 자세로 돌아가는 것은 팔뿐이다. 갱신한 policy는 밀려난 캔을 카메라로 다시 보고 접근 경로를 새로 짠다. Simulation에서 다시 시도할 때는 여러 예측을 합친 명령에 0.5의 확률로 각 차원의 표준편차가 0.1인 Gaussian noise를 더한다. 앞서 뽑은 선호 후보들끼리 동작이 비슷해도 이렇게 하면 손가락이 닿는 위치가 조금 달라질 수 있다. Figure 6에서는 두 번째에 캔을 잡은 채 오른쪽 칸까지 이동했다. 캔을 제자리에 넣으면 그 episode가 끝난다. 또 놓쳤다면 남은 기회가 있는 동안 같은 절차를 반복한다. 첫 시도를 포함해 최대 다섯 번까지 기회가 있다. [식 7](https://arxiv.org/pdf/2607.01111v3#page=5) · [Fig. 6](https://arxiv.org/pdf/2607.01111v3#page=9) · [평가 절차](https://arxiv.org/pdf/2607.01111v3#page=22)

## 검증 결과

### 기회를 더 주기만 해도 얼마나 좋아질까?

아래 표의 DP는 기본 Diffusion Policy를 한 번 실행한 결과다. 단순 재시도인 DP-NR은 가중치를 그대로 두고 다시 시도한다. 저자들이 구현한 Bellman-Guided Retrials(DP-BGR)는 전에 실패한 상태와 비슷한 상황을 만나면 chunk 16개를 뽑아 그때의 실패 동작과 가장 먼 후보를 택한다. 저자들은 캔이 움직이고 나면 예전 동작을 피하라는 정보가 별 도움이 되지 않을 수 있다고 설명한다. 재시도를 허용한 세 방법의 최대 시도 횟수는 같다. 그 안에 한 번이라도 과제를 끝내면 성공이다. [Appendix D.1](https://arxiv.org/pdf/2607.01111v3#page=21) · [후보 추출 규칙](https://arxiv.org/pdf/2607.01111v3#page=22)

Simulation에서 팔은 외부와 손목의 RGB 영상, proprioception을 입력으로 받는다. 과제별로 50개 episode를 평가하고 세 seed에 걸쳐 평균을 냈다. 마지막 두 행은 같은 Can 과제에서 학습에 쓴 시연 수를 달리한 결과다. [Tables 1–2](https://arxiv.org/pdf/2607.01111v3#page=6)

| Simulation, 재시도 허용 시 최대 5회 | DP | DP-NR | DP-BGR | DP-FAR |
| --- | ---: | ---: | ---: | ---: |
| ManiSkill과 RoboSuite, 여섯 과제 | 47.0% | 59.1% | 57.8% | 63.4% |
| RoboMimic, 세 과제에 각각 두 가지 시연 수 | 52.2% | 64.9% | 65.1% | 70.9% |
| Can, 시연 10개 | 42.7% | 54.7% | 54.0% | 58.0% |
| Can, 시연 20개 | 82.7% | 86.0% | 90.7% | 89.3% |

Table 1의 여섯 과제에서 DP와 FAR의 격차는 16.4%p다. 이 중 12.1%p는 policy를 그대로 둔 채 기회를 더 주는 것만으로 얻었다. 최대 시도 횟수를 다섯 번으로 맞추면 FAR가 단순 재시도보다 4.3%p 앞선다. 이 차이에는 policy 갱신과 실행 중 더한 noise의 효과가 모두 들어 있다. 또 첫 시도에 바로 끝낸 경우도 성공으로 센다. 첫 시도에 실패한 뒤 회복할 확률을 알아보려면 처음에 놓친 episode만 따로 추적해야 한다.

Figure 6의 한 사례로는 FAR가 캔을 다시 잡는 과정까지 볼 수 있다. BGR보다 얼마나 자주 잘 잡을지는 여러 번의 결과를 봐야 한다. Can에서 시연을 20개 쓰면 오히려 BGR가 FAR보다 1.4%p 앞선다. 이때 seed 간 표준편차는 각각 1.2%p와 6.1%p다. 이 정도 평균 차이로 어느 방법이 이 조건에서 더 낫다고 결론 내리기는 어렵다.

### Value가 떨어지는 즉시 로봇을 멈춰야 할까?

Table 3과 Table 4에서는 앞선 Table 1과 다른 조합으로 과제를 묶었다. PullCube, LiftPeg, Bread, Door에 시연 5개와 10개로 각각 학습한 Lift를 더해 여섯 조건이다. 이때 단순 재시도는 68.3%, FCPA만 쓰면 72.8%, perturbation만 더하면 72.0%, 둘을 함께 쓰면 74.9%다. Door만 보면 FCPA만 썼을 때 87.3%, 두 방법을 합쳤을 때 86.7%였다. Noise를 더하면 전체 평균은 올랐지만 Door에서는 눈에 띄는 이득이 없었다. [Table 3](https://arxiv.org/pdf/2607.01111v3#page=8)

더 큰 격차는 같은 신호를 언제 판단에 쓰느냐에서 나온다. 같은 여섯 조건에서 실행 도중 value 변화로 실패를 감지하면 56.2%, 시도가 끝난 뒤 실패 구간을 찾으면 74.9%였다. 저자들은 로봇이 이미 지나온 상태로 자꾸 되돌아가는 현상을 관찰했다. 잠깐 진행이 더뎌진 구간도 그대로 진행했더라면 목표를 달성하는 데 필요한 동작이었을 수 있다.

실패 구간을 사후에 찾는 조건에서도 선호 후보를 무작위로 뽑을 때와 Q로 고를 때의 평균 격차는 74.2%와 74.9%로 0.7%p였다. 이 비교에서 바꾼 것은 선호 후보를 고르는 방식이다. 실패 구간을 찾을 때 쓰는 V는 두 조건에 모두 남아 있다. [Tables 4–5와 Appendix B.2](https://arxiv.org/pdf/2607.01111v3#page=17)

### 실물 xArm에서 더 많이 끝낸 과제는 무엇일까?

7자유도 xArm은 외부 ZED Mini의 RGB 영상과 proprioception을 입력으로 받고 30 Hz로 end effector의 위치 변화량을 명령받는다. 저자들은 학습용으로 과제마다 성공 시연 20개를 모았다. 평가할 때는 각 방법에 같은 초기 배치 20개를 주고 시도마다 사람이 성공과 실패를 판정했다. 재시도를 허용하면 처음을 포함해 최대 세 번이다. 실물에서는 병진 성분에만 perturbation을 더했다. 갑자기 떨리지 않도록 몇 step 동안 목표 변화량을 유지하고 매번 직전에 적용한 값의 30%와 목표값의 70%를 섞었다. [Appendix C.3](https://arxiv.org/pdf/2607.01111v3#page=20) · [Appendix D.3](https://arxiv.org/pdf/2607.01111v3#page=23)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="ko" %}

| 실물 과제, Fig. 2에서 환산한 성공 건수 | DP | DP-NR | DP-BGR | DP-FAR |
| --- | ---: | ---: | ---: | ---: |
| Drawer, 손잡이를 밀어 서랍 닫기 | 18/20 | 19/20 | 19/20 | 19/20 |
| Pot, 뚜껑을 들어 냄비에 올리기 | 12/20 | 13/20 | 14/20 | 16/20 |
| Tea, 주전자를 들어 잔에 물 따르기 | 11/20 | 11/20 | 11/20 | 13/20 |

그림의 success rate를 건수로 환산하면 초기 배치 60개 중 FAR가 48건, 단순 재시도가 43건을 마쳤다. 두 방법의 차이는 8.3%p다. 다섯 건의 차이는 전부 Pot과 Tea에서 나왔다. 다만 막대는 합계만 보여 준다. 단순 재시도가 성공한 배치 중 FAR가 놓친 경우도 있었는지는 여기서 알 수 없다. [Fig. 2](https://arxiv.org/pdf/2607.01111v3#page=7) · [과제별 완료 조건](https://arxiv.org/pdf/2607.01111v3#page=22)

### 다음 episode에 남는 것은 무엇일까?

저자들은 simulation에서 continual learning 실험도 따로 했다. 다시 캔을 두 번 잡으려던 상황으로 돌아가 보자. Critic은 캔을 밀어낸 첫 시도와 다시 잡아 옮긴 두 번째 시도를 모두 전문가 시연과 함께 학습한다. 반면 policy가 모방할 대상은 전문가 시연과 성공한 trajectory로 제한한다. 각 denoising error에는 exp((Q − V) / η)를 가중치로 곱한다. η는 1이다. 캔이 옮겨 간 자리에서 다시 잡는 동작은 다음 policy가 배울 수 있다. 그 시도 안에서도 한동안 제자리에서 머뭇거린 동작의 Q가 낮다면 학습에 미치는 영향은 작아진다. [§4.2와 식 8](https://arxiv.org/pdf/2607.01111v3#page=5)

{% assign learning = page.figures[3] %}{% include paper-figure.html figure=learning lang="ko" %}

한 epoch에 20개 episode를 수집하고 다섯 epoch마다 평가한다. 데이터를 모으는 동안에는 비교군에도 탐색용 noise를 더한다. Figure 4의 Lift, Door, Can에서는 episode마다 최대 다섯 번 시도한다. 캔을 네 번 놓치고 다섯 번째에 잡아도 새로 장면을 준비한 횟수는 한 번이다. 첫 시도에 잡은 경우보다 로봇이 실제로 움직인 step은 훨씬 많다.

그림의 아래 줄에서는 가로축의 같은 step 수에서 각 방법을 비교할 수 있다. Lift에서는 FAR 곡선이 높은 수준을 유지한다. Can에서는 30만 step 부근에서 여러 곡선이 70% 근처에 모인다. 평가할 때도 재시도를 허용했으므로 새 장면에서 첫 시도만 따로 떼어 얼마나 좋아졌는지는 이 그래프로 알 수 없다. [Fig. 4](https://arxiv.org/pdf/2607.01111v3#page=7) · [Appendix D.2](https://arxiv.org/pdf/2607.01111v3#page=22)

## 추가 분석

필자라면 파지에 실패한 동작을 만들어 낸 관측과 재시도를 시작할 때의 관측을 한 쌍으로 보관하겠다. 그래야 물체가 멀리 밀려나도 이전 접촉에서 배운 동작이 여전히 도움이 되는지 살펴볼 수 있다.

**한계(저자).** 과제별로 학습한 policy에 외부의 성공 판정이나 시간 제한이 필요하며, 회복을 위해 탐색하는 동작의 안전성도 추가로 검증해야 한다. [§6](https://arxiv.org/pdf/2607.01111v3#page=9)

**확인 제안.** Simulation에서 Can 실패 직후의 같은 상태를 복원해 동일한 perturbation을 주고 FCPA 적용 여부만 바꾼 뒤, 처음 닿을 때 캔이 움직인 거리별로 두 번째 시도에 지정된 칸까지 옮긴 비율을 비교해 보자.

### 관련 논문

- [CALM이 카드 삽입에 성공했을 때와 실패했을 때의 접근 경로가 비슷하면 시도별 성공 여부만으로 동작을 교정하는 방법](/paper/p/2612.30370/)
- [REGAIN이 파지를 바로잡은 뒤 원래 policy가 제어권을 넘겨받아 과제까지 마쳤는지 따로 평가하는 방법](/paper/p/2612.43849/)
