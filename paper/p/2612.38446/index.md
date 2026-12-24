---
layout: paper-brief
nav_exclude: true
section: paper
title: "JevBot: Embodied Decision Models as Efficient Robot-Use Agents"
description: "JevBot selects a keyframe from four views in 0.331 s on an A800. On a physical RM75, five-round grasp trials took 52.4 s including planning and motion."
paper_id: "arxiv:2612.38446"
permalink: /paper/p/2612.38446/
comment_id: "paper-2612.38446"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Tianshan Zhang", "Arsh Chawla", "Akira Zhao", "Yue Yang", "Hao Tang", "Zeyu Zhang"]
affiliations: ["School of Computer Science, Peking University", "Maincode Research"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: https://arxiv.org/abs/2612.38446v1
aliases: ["JevBot", "Matilda Decision v1", "Robot-use reinforcement learning", "RURL"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38446v1
  - label: Project
    url: https://aigeeksgroup.github.io/JevBot
  - label: Code
    url: https://github.com/AIGeeksGroup/JevBot
  - label: Adapters and keyframe head
    url: https://huggingface.co/AIGeeksGroup/JevBot
summary: "JevBot selects the next gripper pose and two control flags in one forward pass. A four-view decision took 0.331 s on one A800, while five-round trials on a real arm took 52.4 s including planning and motion."
summary_ko: "JevBot은 한 번의 forward pass로 gripper의 다음 pose와 개폐 여부, 충돌 회피 여부를 정한다. A800에서 네 시점의 영상을 보고 결정하는 데 0.331초가 걸렸고, 실물 팔이 다섯 번의 결정으로 과제를 수행하는 데는 경로 계획과 이동을 포함해 52.4초가 걸렸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, goal.inference-acceleration, goal.success-improvement, repro.hyperparameters]
featured_tags: [system.rua, inference.single-step, bench.rlbench, metric.latency, metric.real-robot-success-rate]
conditions:
  - label: "Matilda Decision v1 · Qwen3.8-27B and a linear keyframe head"
    source: "§3.1, Fig. 3, Tables 16–17"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, trainstage.fine-tuning, adapt.lora, adapt.module-addition, action.cartesian-pose, action.gripper-command, frame.world-frame, inference.single-step, inference.deterministic]
  - label: "Frozen vision encoder in both stages"
    source: "Appendix E, Table 16"
    tags: [methodrole.proposed-method, family.vision-encoder, adapt.frozen-backbone]
  - label: "RLBench-18 · supervised learning on replay-verified demonstration keyframes"
    source: "§3.3, Tables 4 and 16"
    tags: [methodrole.proposed-method, bench.rlbench, learning.imitation-learning, learning.behavior-cloning, learning.supervised-learning, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, annotation.action-label, annotation.language-instruction, dataquality.data-scaling, metric.training-time]
  - label: "RLBench-18 · eight rollouts per initial state, binary task reward"
    source: "§3.3, Eqs. 3–4, Tables 5, 12 and 16"
    tags: [methodrole.proposed-method, bench.rlbench, learning.online-rl, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, metric.training-time]
  - label: "RLBench-18 · JevBot on four sets of held-out initial states"
    source: "§§3.2 and 4.1, Fig. 4, Tables 1 and 14–17"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.rlbench, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, task.pick-and-place, task.insertion, task.button-pressing, task.tool-use, scenario.tabletop, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.world-frame, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RLBench-18 · PEAR with JSON actions"
    source: "Table 1 and Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, bench.rlbench, protocol.closed-loop-rollout, metric.success-rate, action.cartesian-delta]
  - label: "RLBench-18 · Fast-RUA with tool calls"
    source: "Table 1 and Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, bench.rlbench, agent.tool-use, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLBench-18 · published image-to-action results for ACT and Diffusion Policy"
    source: "Table 1 and Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, bench.rlbench, modelname.act, modelname.diffusion-policy, metric.success-rate]
  - label: "RLBench-18 · step options, bin widths and position heads"
    source: "Tables 2–3 and 8–11"
    tags: [methodrole.ablation, evalenv.simulation, bench.rlbench, probe.controlled-ablation, probe.error-analysis, metric.pose-error, metric.success-rate]
  - label: "RLBench-18 · replay with position perturbations"
    source: "Appendix A.2, Table 9"
    tags: [methodrole.ablation, evalenv.simulation, bench.rlbench, task.insertion, probe.stress-test, metric.success-rate]
  - label: "One A800 · four views, one forward pass"
    source: "§4.6, Table 6"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, inference.single-step, metric.latency]
  - label: "One A800 · released PEAR and Fast-RUA checkpoints"
    source: "§4.6, Tables 6–7"
    tags: [methodrole.baseline, evalenv.software-benchmark, mechanism.autoregression, metric.latency]
  - label: "Calibrated RM75 twin · 6,240 simulated demonstrations and four grasp-and-hold tests"
    source: "§4.5, Figs. 5 and 13, Appendix J"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.single-arm, transfer.domain-adaptation, datasource.simulation-data, datasource.robot-demonstrations, task.grasping, metric.success-rate]
  - label: "Physical RealMan RM75 · Inspire EG2-4C2 grasp and hold"
    source: "§§4.1, 4.5–4.6, Figs. 5, 13 and 14"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, transfer.sim-to-real, modality.language, cameraview.multi-view, task.grasping, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, action.cartesian-pose, action.gripper-command, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Physical RM75 · 95 two-view requests in 19 five-round trials"
    source: "§4.6, p. 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, cameraview.multi-view, metric.latency, metric.cycle-time]
figures:
  - image: /paper/p/2612.38446/images/keyframe-head.png
    alt:
      en: "Four images and a state feed a head with eight rows of choices. Two training stages appear on the right."
      ko: "네 시점의 영상과 상태를 받아 여덟 항목을 예측하는 keyframe head와 오른쪽의 두 학습 단계"
    caption:
      en: "Follow the dashed arrow on the left. The next observation arrives after the planner executes a keyframe. On the right, demonstrations supply individual targets and rollouts supply a reward for the whole attempt."
      ko: "왼쪽 점선을 따라가면 planner가 keyframe을 실행한 뒤 다음 관측을 받는다. 오른쪽에서 시연은 각 결정의 정답을, rollout은 시도 전체의 보상을 제공한다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.38446v1#page=3
  - image: /paper/p/2612.38446/images/drawer-and-wine.png
    alt:
      en: "A simulated arm opens a lower drawer and puts a cube inside. Below it, the arm lays a bottle in a rack."
      ko: "아래 서랍을 열고 큐브를 넣는 장면과 와인병을 선반에 눕히는 장면을 담은 시뮬레이션 영상"
    caption:
      en: "Each row shows eight snapshots. The drawer required twelve decisions and the wine bottle five. In the top row the cube remains on the cabinet until the drawer is open."
      ko: "각 행에는 장면이 여덟 개씩 보이지만 위 과제에서는 열두 번, 아래 과제에서는 다섯 번 결정했다. 위쪽에서 서랍이 열릴 때까지 큐브는 서랍장 위에 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.38446v1#page=7
  - image: /paper/p/2612.38446/images/carrot.png
    alt:
      en: "Five paired front and wrist views of a carrot grasp on the RM75, beside counts for four objects."
      ko: "RM75로 당근을 잡는 동안 다섯 차례 얻은 정면·손목 영상과 물체 네 종류의 성공 횟수"
    caption:
      en: "Each column on the left precedes one decision. In the last column the front view shows the lift while the wrist view still shows the carrot between the jaws. The twin and physical arm have different trial counts."
      ko: "왼쪽 각 열은 결정 직전의 두 시점이다. 마지막 열에서 정면 영상에는 들어 올린 당근이, 손목 영상에는 양쪽 턱 사이에 끼인 당근이 보인다. 오른쪽 두 열의 시도 횟수가 다르다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.38446v1#page=8
---

## At a Glance

- **Problem.** An agent that writes out its reasoning before every movement can keep the arm waiting for seconds at a time.
- **Contribution.** JevBot gives a motion planner the next absolute gripper pose, the desired gripper state and a collision flag.
- **Novelty.** A single forward pass scores the options for eight questions. Demonstrations teach each choice, then success in simulation supplies a reward for the whole episode.
- **Evidence.** JevBot averaged 59.1% on RLBench-18. With four views, a decision took 0.331 s on one A800. After training in a digital twin, JevBot held the target in 100 of 120 physical trials.
- **Limitation.** The hardware tests cover four objects on one arm. In simulation the model managed only 2% on Insert Peg and 0% on Stack Cups.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why the arm reaches for the drawer first

A cube sits on a cabinet. The instruction is to put the item in the bottom drawer. Picking it up immediately would occupy the only gripper while the drawer is still shut. In the successful RLBench episode the arm pulls out the bottom drawer, lets go of the handle, returns to the top of the cabinet and carries the cube into the open drawer. The sequence takes twelve decisions. What tells the arm when it can leave the handle? [§4.4](https://arxiv.org/pdf/2612.38446v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.38446v1#page=7)

On every round JevBot receives four 256 × 256 RGB images from the front, both shoulders and the wrist. A JSON record gives the instruction, round index, measured end-effector pose, gripper width and last three target keyframes as bin indices. The measurements describe where the gripper actually is. The history describes where the model sent it. The model has to locate the handle in the images and can see whether the drawer came out on the next round. No object coordinates, task success flag or command for opening a drawer appears in the input. [§3.2](https://arxiv.org/pdf/2612.38446v1#page=4) · [Example state](https://arxiv.org/pdf/2612.38446v1#page=18)

### Eight choices about one destination

Matilda Decision v1 uses a Qwen3.8-27B vision-language backbone. Its prompt still offers yes and no. JevBot bypasses those answers. A linear layer projects the last hidden state at the final input position to 1,036 scores. Eight separate softmax operations turn groups of scores into distributions. Their selected probabilities multiply to give the probability of a **keyframe**, a single destination with instructions for the move. Evaluation picks the highest probability in each group. [Eq. 2](https://arxiv.org/pdf/2612.38446v1#page=3) · [Appendix G](https://arxiv.org/pdf/2612.38446v1#page=16)

| RLBench output | Choices per component | Interpretation |
| --- | ---: | --- |
| World x, y, z | 200 each | Each bin spans 5 mm. The three ranges in meters are −0.3 to 0.7, −0.5 to 0.5 and 0.6 to 1.6. |
| Roll, pitch, yaw | 144 each | Each xyz Euler angle spans a full turn in 2.5° intervals. |
| Gripper | 2 | Closed or open after the move |
| Collision handling | 2 | Whether the planner may ignore collisions |

The planner takes the center of each selected pose bin and computes a path. The arm follows that path without another model call, then the gripper opens or closes. Once the drawer is open, the next observation lets the model choose a target near the cube. If the planner cannot find a path, the arm stays put and still spends one round. The agent observes again unless the environment reports success or termination, or the episode has used all 25 keyframes. The paper shows eight snapshots of this successful episode without listing the bins chosen at each round. [Table 17](https://arxiv.org/pdf/2612.38446v1#page=17) · [Execution](https://arxiv.org/pdf/2612.38446v1#page=4)

{% assign drawer = page.figures[1] %}{% include paper-figure.html figure=drawer lang="en" %}

The unit of action matters even with a short answer. A scripted expert changing one quantity at a time needs an average of 216.8 decisions on Put in Drawer. A demonstration averages 12 keyframes. In all three training variants of the small-step interface the learned policy scored 0/25 on this task. The final keyframe policy succeeded in 99/100 across four evaluations. Training data and optimization also changed, so this gap measures the complete systems. [Table 8](https://arxiv.org/pdf/2612.38446v1#page=12) · [Tables 14–15](https://arxiv.org/pdf/2612.38446v1#page=16)

### How the policy learns to let go

In each simulated demonstration, gripper changes and arm stops mark candidate keyframes. The authors discretize and replay them through the planner. They keep episodes that still succeed. Starting with 1,000 demonstrations per task across 18 tasks gives about 97,000 training keyframes. Given the observation before a move, the model predicts eight labels with cross-entropy loss and 0.05 label smoothing on the pose bins. Thus an opening at the handle and a later closure on the cube provide separate targets. [§3.3](https://arxiv.org/pdf/2612.38446v1#page=4) · [Table 16](https://arxiv.org/pdf/2612.38446v1#page=17)

Robot-use reinforcement learning (RURL) then samples eight episodes from the same task, variation and initial state. At each choice the sampler draws from up to five highest-scoring options. The simulator returns 1 for success and 0 otherwise. For example, if two attempts succeed, subtracting the group mean of 0.25 gives +0.75 to those two and −0.25 to the rest before division by the standard deviation plus a small constant. Uniform groups drop out. Every round in a retained episode shares its advantage, so a successful deposit reinforces the earlier moves at the handle too. [Eq. 3](https://arxiv.org/pdf/2612.38446v1#page=4)

The update compares the probability of each sampled keyframe under the current policy and the policy that collected the episode. It maximizes the smaller of the advantage times this ratio and the advantage times the ratio clipped to [0.8, 1.28], averaged over rounds. Two passes of four minibatches reuse each batch. In both stages the vision encoder stays frozen. The keyframe head and rank-32 LoRA adapters on the language model learn, with a fresh adapter after the previous one is merged. On four B200s supervision took 8.5 hours and 40 RL updates with 9,600 rollouts took another 9.2. [Eq. 4](https://arxiv.org/pdf/2612.38446v1#page=4) · [Table 12](https://arxiv.org/pdf/2612.38446v1#page=15) · [Table 16](https://arxiv.org/pdf/2612.38446v1#page=17)

## Evidence

### Which changes raised success?

| Simulation on RLBench-18 | Comparison | Success |
| --- | --- | --- |
| Supervised, 100 demonstrations per task | Position and rotation bins from 1 cm and 5° to 5 mm and 2.5° | 14.9% to 28.0%, up 13.1 points [Table 3](https://arxiv.org/pdf/2612.38446v1#page=7) |
| Fixed finer bins, supervised | 100, 500 and 1,000 demonstrations per task, then two more epochs | 28.0%, 50.4%, 54.0%, 53.6% [Table 4](https://arxiv.org/pdf/2612.38446v1#page=7) |
| Same 53.6% starting policy | 20 and 40 RURL updates | 57.8% and 58.7% in one evaluation [Table 5](https://arxiv.org/pdf/2612.38446v1#page=7) |

Each ablation uses 25 episodes per task. For the final checkpoint, four disjoint sets of starting states yielded 58.7%, 61.3%, 57.6% and 58.9%. Their mean was 59.1% with a standard deviation of 1.6 points, or 1,064 successes in 1,800 episodes. The reported 5.5-point gain over supervision compares that mean with one supervised evaluation. The bin comparison changes both translation and rotation resolution, and the data comparison also changes the training schedule. [§4.3](https://arxiv.org/pdf/2612.38446v1#page=5) · [Table 14](https://arxiv.org/pdf/2612.38446v1#page=16)

All 736 failures exhausted the 25-keyframe budget. The planner failed to find a path at least once in just 7% of all episodes. In most failed episodes, every chosen target had a path. [Appendix D, Table 15](https://arxiv.org/pdf/2612.38446v1#page=16)

The authors ran released checkpoints of [PEAR, which writes relative movements](/paper/p/2611.18562/), and [Fast-RUA, which calls measurement and control tools](/paper/p/2612.06021/), for 25 episodes per task. They scored 19.56% and 18.22%. JevBot had practiced these 18 tasks. The comparison changes prior training and the action interface along with decoding. A 3D keyframe policy, SAM2Act, reached 86.8% in a result taken from its own paper. [Table 1](https://arxiv.org/pdf/2612.38446v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.38446v1#page=15)

### Why two near-zero scores call for different tests

First take the learned policy out of the loop. Replay demonstration keyframes with 5 mm bins through the same planner. Add a random position error of up to one bin per axis. Insert Peg falls from 92% to 16% while Stack Cups stays at 100%. That takes insertion from 23 successes in 25 attempts to just four. The same perturbation leaves enough room to complete the demonstrated stack. [Table 9](https://arxiv.org/pdf/2612.38446v1#page=12)

Next compare the first prediction of the supervised policy with **any** demonstration keyframe from the same initial state. The median distance to the nearest one was 2.1 cm for Insert Peg and 7.1 cm for Stack Cups. Only 8% of first moves on Stack Cups landed within 3 cm, against 76% on Insert Peg. The authors suspected that separate classifiers for each axis mixed coordinates from different cups. Choosing a joint 5 cm cell before refining the position gave 0% on Stack Cups against 8% with independent axes in this supervised test. In my reading, a different valid stacking order could also depart from one demonstration. The experiment leaves the cause of that first large miss unresolved. [Table 10](https://arxiv.org/pdf/2612.38446v1#page=12) · [Joint head](https://arxiv.org/pdf/2612.38446v1#page=5)

### What fits inside 0.331 seconds?

On one A800, JevBot processed 601 input tokens including four views and generated zero. The median of ten calls after three warmups was 0.331 s, excluding simulation and planning. Fast-RUA took 8.21 s with thinking disabled, two 512 × 512 images, 8,419 input tokens and 54 output tokens. PEAR took 54.5 s at low effort and 217 s at its training effort. Both baselines had five timed calls after one warmup. The workloads differ even on the same GPU. [Table 6](https://arxiv.org/pdf/2612.38446v1#page=8)

For transfer the team adapted JevBot on 6,240 simulated demonstrations in a calibrated RM75 twin, with no physical demonstrations. A grasp counted only if the object stayed up through the end. One banana slipped after the lift. [§4.5](https://arxiv.org/pdf/2612.38446v1#page=7) · [Fig. 14](https://arxiv.org/pdf/2612.38446v1#page=24)

| Grasp and hold | Cube | Carrot | Banana | Chili | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| MuJoCo RM75 twin | 46/50 | 37/50 | 38/50 | 45/50 | 166/200 (83.0%) |
| Physical RealMan RM75 | 24/30 | 26/30 | 22/30 | 28/30 | 100/120 (83.3%) |

{% assign carrot = page.figures[2] %}{% include paper-figure.html figure=carrot lang="en" %}

The physical arm used an Inspire EG2-4C2 parallel gripper, a front D435 and a wrist D405. Across 19 five-round trials, median inference was 0.214 s per two-view request over 95 requests. Median elapsed time per trial was 52.4 s including communication, planning and motion. The paper gives no breakdown among those three costs. [Hardware](https://arxiv.org/pdf/2612.38446v1#page=5) · [Fig. 5 and §4.6](https://arxiv.org/pdf/2612.38446v1#page=8)

## Further Analysis

I would use the demonstration replay test to decide where a faster keyframe policy needs precision. On Insert Peg, a single bin of error can erase most of the benefit of a good approach. [Table 9](https://arxiv.org/pdf/2612.38446v1#page=12)

**Proposed check.** Keep the initial states, planner and approach keyframes fixed, then compare 5 mm and 2.5 mm bins only for final alignment, measuring success and elapsed time through insertion.

### Related Papers

- [StreamingRUA measures how late the arm can still change targets](/paper/p/2612.37232/). It tests whether a reply can still affect the outcome while the arm is moving.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 한 번 움직일 때마다 모델이 판단 과정을 글로 풀어 쓰면 팔이 몇 초씩 기다려야 한다.
- **기여.** JevBot은 gripper가 이동할 절대 pose와 이동 후 개폐 상태, 충돌 회피 여부를 정해 motion planner에 넘긴다.
- **Novelty.** 한 번의 forward pass로 여덟 항목의 후보에 점수를 매긴다. 시연에서 각 항목의 정답을 배운 뒤 시뮬레이션에서 과제를 끝냈는지에 따라 episode 전체에 보상을 준다.
- **검증.** RLBench-18 평균 success rate는 59.1%였다. A800 한 장에서 네 시점의 영상으로 한 번 결정하는 데 0.331초가 걸렸다. Digital twin에서 추가 학습한 JevBot은 실물 시험 120회 중 100회 물체를 들어 올려 끝까지 잡고 있었다.
- **한계.** 실물 실험은 팔 한 대와 물체 네 종류에 한정했다. 시뮬레이션의 Insert Peg에서는 2%, Stack Cups에서는 0%에 그쳤다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 물건을 집기 전에 서랍부터 여는 이유

서랍장 위에 큐브가 놓여 있다. 지시는 이 물건을 맨 아래 서랍에 넣으라는 것이다. 큐브부터 집으면 아직 닫혀 있는 서랍을 열 때 쓸 gripper가 없다. RLBench에서 성공한 장면을 보면 팔이 먼저 맨 아래 서랍을 당긴다. 손잡이를 놓고 서랍장 위로 돌아가 큐브를 집은 뒤 열린 서랍 안에 넣는다. 여기까지 열두 번 결정했다. 모델은 손잡이를 놓고 다음 동작으로 넘어가도 된다는 사실을 어디서 알 수 있을까? [§4.4](https://arxiv.org/pdf/2612.38446v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.38446v1#page=7)

JevBot은 매번 정면, 좌우 어깨, 손목에서 찍은 256 × 256 RGB 영상 네 장을 받는다. 함께 들어오는 JSON에는 지시문, 현재 순번, 측정한 end-effector pose와 gripper가 벌어진 폭, 직전 세 keyframe의 bin 번호가 들어 있다. 측정값을 보면 gripper가 실제로 어디에 있는지 알 수 있다. 과거의 선택은 모델이 어디로 가라고 했는지 알려 준다. 손잡이 위치는 영상에서 직접 찾아야 하고, 당긴 뒤 서랍이 얼마나 나왔는지는 다음 관측에서 확인할 수 있다. 물체 좌표나 과제의 성공 여부를 입력으로 주지 않으며, 서랍 열기를 곧바로 호출할 수도 없다. [§3.2](https://arxiv.org/pdf/2612.38446v1#page=4) · [상태 입력 예시](https://arxiv.org/pdf/2612.38446v1#page=18)

### 한 번에 여덟 항목을 골라 목적지 하나를 정한다

Matilda Decision v1은 Qwen3.8-27B를 vision-language backbone으로 쓴다. 원래 모델의 입력 형식을 유지해 prompt에는 여전히 예와 아니오가 보기로 남아 있다. JevBot은 두 보기를 건너뛰고 입력 마지막 위치의 hidden state를 linear layer에 넣어 점수 1,036개를 얻는다. 이를 여덟 묶음으로 나누고 각각 softmax를 적용해 항목마다 확률 분포를 구한다. 평가할 때는 각 분포에서 확률이 가장 높은 보기를 하나씩 고른다. 이 여덟 가지 선택을 합친 **keyframe** 하나가 다음 목적지와 이동 조건을 정한다. 해당 keyframe의 확률은 선택한 여덟 확률의 곱이다. [Eq. 2](https://arxiv.org/pdf/2612.38446v1#page=3) · [부록 G](https://arxiv.org/pdf/2612.38446v1#page=16)

| RLBench 출력 | 항목당 선택지 수 | 선택한 값의 의미 |
| --- | ---: | --- |
| World frame의 x, y, z | 각 200개 | 축별 범위는 각각 −0.3~0.7 m, −0.5~0.5 m, 0.6~1.6 m다. 한 구간인 bin의 폭은 5 mm다. |
| Roll, pitch, yaw | 각 144개 | xyz Euler angle마다 한 바퀴를 2.5°씩 나눈다. |
| Gripper | 2개 | 이동 후 닫거나 연다. |
| 충돌 처리 | 2개 | 경로를 계획할 때 충돌을 무시해도 되는지 정한다. |

Planner는 pose를 구성하는 각 bin의 중앙값을 목표로 정하고 거기까지 가는 경로를 계산한다. 팔이 경로를 따라가는 동안에는 모델을 다시 호출하지 않는다. 도착한 뒤 gripper를 열거나 닫는다. 서랍을 열고 나면 새 영상을 보고 큐브 쪽으로 다음 목표를 잡을 수 있다. Planner가 경로를 찾지 못하면 팔은 그 자리에 머물고 한 번의 결정 기회를 쓴다. 환경에서 성공이나 종료를 알리거나 keyframe 25개를 모두 쓸 때까지 이 과정을 반복한다. 논문은 이 성공 사례를 장면 여덟 개로 보여 주며, 매번 선택한 bin 번호까지 공개하지는 않았다. [Table 17](https://arxiv.org/pdf/2612.38446v1#page=17) · [실행 절차](https://arxiv.org/pdf/2612.38446v1#page=4)

{% assign drawer = page.figures[1] %}{% include paper-figure.html figure=drawer lang="ko" %}

답이 짧아도 한 번에 어디까지 움직이는지에 따라 필요한 결정 횟수가 달라진다. Put in Drawer에서 한 번에 변수 하나만 조금씩 바꾸는 scripted expert는 평균 216.8번 결정했다. 같은 과제의 시연에는 keyframe이 평균 12개 들어간다. 작은 동작 단위로 학습한 policy 세 가지는 각각 25회 모두 실패했다. 최종 keyframe policy는 네 차례 평가를 합쳐 100회 중 99회 성공했다. 두 조건에서는 학습 데이터와 최적화 방식도 달라져 이 차이에는 시스템 전체의 변화가 반영돼 있다. [Table 8](https://arxiv.org/pdf/2612.38446v1#page=12) · [Tables 14–15](https://arxiv.org/pdf/2612.38446v1#page=16)

### 손잡이를 놓는 동작은 어떻게 배우나

시뮬레이션 시연에서 gripper가 열리거나 닫히는 순간, 팔이 멈추는 순간을 keyframe 후보로 뽑는다. 각 값을 bin으로 바꾸고 planner로 다시 실행해 여전히 과제에 성공하는 episode만 남긴다. 18개 과제에서 각각 시연 1,000개로 시작해 학습용 keyframe 약 9만 7천 개를 얻었다. 동작 직전의 관측을 넣고 여덟 항목의 정답을 각각 예측하도록 cross-entropy loss를 적용한다. Pose를 나타내는 bin에는 0.05의 label smoothing을 쓴다. 이 방식이라면 손잡이를 놓으려고 gripper를 여는 순간과 나중에 큐브를 잡으려고 닫는 순간을 별개의 정답으로 가르칠 수 있다. [§3.3](https://arxiv.org/pdf/2612.38446v1#page=4) · [Table 16](https://arxiv.org/pdf/2612.38446v1#page=17)

이어서 robot-use reinforcement learning(RURL) 단계에서는 과제와 세부 조건, 시작 상태를 맞춰 episode 여덟 개를 한 그룹으로 실행한다. 매번 항목별로 점수가 높은 후보 최대 다섯 개 중 하나를 뽑는다. 시뮬레이터는 성공하면 1, 실패하면 0을 준다. 예를 들어 두 번 성공했다면 각 보상에서 그룹 평균 0.25를 뺀 값은 성공한 두 번에 +0.75, 나머지 여섯 번에 −0.25다. 이를 표준편차에 작은 상수를 더한 값으로 나누어 그룹 안에서 상대적으로 얼마나 잘했는지를 나타내는 advantage를 구한다. 모두 성공하거나 모두 실패한 그룹은 뺀다. 한 episode의 모든 결정에 같은 advantage를 주므로 큐브를 서랍에 잘 넣으면 앞서 손잡이를 다뤘던 선택도 강화된다. [Eq. 3](https://arxiv.org/pdf/2612.38446v1#page=4)

같은 keyframe을 선택할 확률을 현재 policy와 데이터를 수집한 policy에서 각각 구하고, 전자를 후자로 나눈다. 이 비율에 advantage를 곱한 값과 비율을 0.8~1.28로 제한한 뒤 advantage를 곱한 값 중 작은 쪽을 택한다. 이를 모든 결정에 걸쳐 평균한 값이 커지도록 학습한다. 한 batch를 네 minibatch로 나누어 두 번씩 사용한다. 두 학습 단계에서 vision encoder는 고정하고 keyframe head와 언어 모델의 rank-32 LoRA adapter를 학습한다. 앞 단계의 adapter를 모델에 합친 뒤 다음 단계에서 새 adapter를 붙인다. B200 네 장에서 지도학습에 8.5시간, rollout 9,600회를 사용한 RL 업데이트 40회에 9.2시간이 들었다. [Eq. 4](https://arxiv.org/pdf/2612.38446v1#page=4) · [Table 12](https://arxiv.org/pdf/2612.38446v1#page=15) · [Table 16](https://arxiv.org/pdf/2612.38446v1#page=17)

## 검증 결과

### 어느 단계에서 성공률이 올랐나

| RLBench-18 시뮬레이션 | 비교 조건 | Success rate |
| --- | --- | --- |
| 과제당 시연 100개로 지도학습 | 위치·회전 bin을 1 cm와 5°에서 5 mm와 2.5°로 세분화 | 14.9%에서 28.0%로 13.1%p 상승 [Table 3](https://arxiv.org/pdf/2612.38446v1#page=7) |
| 세분화한 bin으로 지도학습 | 과제당 시연 100개, 500개, 1,000개에 이어 두 epoch 추가 | 28.0%, 50.4%, 54.0%, 53.6% [Table 4](https://arxiv.org/pdf/2612.38446v1#page=7) |
| 53.6%를 기록한 같은 policy에서 출발 | RURL 업데이트 20회와 40회 | 단일 평가에서 57.8%와 58.7% [Table 5](https://arxiv.org/pdf/2612.38446v1#page=7) |

각 ablation은 과제당 25회씩 평가했다. 최종 checkpoint에 대해서는 서로 겹치지 않는 네 묶음의 시작 상태에서 58.7%, 61.3%, 57.6%, 58.9%를 얻었다. 평균 59.1%, 표준편차 1.6%p이며 전체 1,800회 중 1,064회 성공했다. 저자가 보고한 지도학습 대비 5.5%p 개선은 이 평균과 지도학습 모델의 단일 평가를 비교한 값이다. 첫 행에서는 위치와 회전 해상도를 함께 바꿨고, 둘째 행에서는 시연 수에 따라 학습 일정도 달라졌다. [§4.3](https://arxiv.org/pdf/2612.38446v1#page=5) · [Table 14](https://arxiv.org/pdf/2612.38446v1#page=16)

실패한 736회는 모두 keyframe을 25개까지 썼다. Planner가 경로를 한 번이라도 찾지 못한 episode는 전체의 7%였다. 실패한 episode 대부분에서 모델이 고른 목표까지 가는 경로는 매번 존재했다. [부록 D, Table 15](https://arxiv.org/pdf/2612.38446v1#page=16)

저자들은 [상대 이동량을 작성하는 PEAR](/paper/p/2611.18562/)와 [측정·제어 도구를 호출하는 Fast-RUA](/paper/p/2612.06021/)의 공개 checkpoint도 과제당 25회씩 실행했다. 각각 19.56%와 18.22%를 기록했다. JevBot은 이 18개 과제로 학습했다. 세 모델은 decoding 방식 외에도 사전에 학습한 과제와 동작을 지정하는 방식이 다르다. 3D keyframe policy인 SAM2Act는 86.8%로 더 높았으며, 저자들은 그 수치를 SAM2Act 원 논문에서 가져왔다. [Table 1](https://arxiv.org/pdf/2612.38446v1#page=6) · [부록 B](https://arxiv.org/pdf/2612.38446v1#page=15)

### 거의 다 실패한 두 과제를 다르게 진단한 이유

먼저 학습한 policy를 빼고 시연의 keyframe을 5 mm 단위로 나누어 같은 planner로 재실행한다. 여기에 축마다 최대 한 bin만큼 무작위 위치 오차를 더한다. Insert Peg는 92%에서 16%로 떨어지지만 Stack Cups는 100%를 유지한다. 삽입은 25회 중 23회 성공하던 것이 4회로 줄어든다. 반면 시연대로 컵을 쌓을 때는 이 정도의 위치 오차를 허용할 여유가 있었다. [Table 9](https://arxiv.org/pdf/2612.38446v1#page=12)

다음으로 지도학습한 policy의 첫 예측을 같은 시작 상태에서 얻은 시연의 **모든 keyframe**과 비교한다. 가장 가까운 keyframe까지 거리의 중앙값은 Insert Peg에서 2.1 cm, Stack Cups에서 7.1 cm였다. 첫 예측이 시연과 3 cm 이내로 가까웠던 비율은 Stack Cups가 8%, Insert Peg가 76%였다. 저자들은 각 축을 독립적으로 예측하다 보니 서로 다른 컵의 좌표가 섞였을 가능성을 의심했다. 이 지도학습 실험에서 축별로 선택했을 때 Stack Cups 성공률은 8%였다. 세 축을 묶어 5 cm 크기의 공간부터 고른 뒤 그 안에서 위치를 다시 정했을 때는 0%였다. 필자가 보기에 컵을 쌓을 수 있는 순서가 여럿이라면 시연 하나와 거리가 멀어도 유효한 선택일 수 있다. 첫 예측이 크게 어긋난 원인은 아직 확정하기 어렵다. [Table 10](https://arxiv.org/pdf/2612.38446v1#page=12) · [Joint head](https://arxiv.org/pdf/2612.38446v1#page=5)

### 0.331초는 어디까지 잰 시간인가

A800 한 장에서 JevBot은 네 시점의 영상을 포함해 입력 token 601개를 처리했고 출력 token은 0개였다. 세 번 예열하고 열 번 측정한 중앙값이 0.331초다. 시뮬레이션과 경로 계획은 제외했다. Fast-RUA는 thinking을 끈 상태에서 512 × 512 영상 두 장을 포함한 입력 token 8,419개를 받아 54개를 생성하는 데 8.21초가 걸렸다. PEAR는 낮은 추론 강도에서 54.5초, 학습 때의 강도에서 217초가 걸렸다. 두 비교군은 한 번 예열한 뒤 다섯 번씩 쟀다. GPU가 같아도 처리한 입력과 출력의 양이 다르다. [Table 6](https://arxiv.org/pdf/2612.38446v1#page=8)

실물로 옮기기 전에 보정을 마친 RM75 digital twin에서 시연 6,240개를 얻어 JevBot을 추가 학습했다. 실물 시연은 쓰지 않았다. 물체를 들고 시도가 끝날 때까지 놓치지 않아야 성공이다. 바나나를 들어 올린 뒤 미끄러뜨린 사례는 실패로 셌다. [§4.5](https://arxiv.org/pdf/2612.38446v1#page=7) · [Fig. 14](https://arxiv.org/pdf/2612.38446v1#page=24)

| 파지 유지 | 큐브 | 당근 | 바나나 | 고추 | 합계 |
| --- | ---: | ---: | ---: | ---: | ---: |
| MuJoCo RM75 twin | 46/50 | 37/50 | 38/50 | 45/50 | 166/200 (83.0%) |
| 실물 RealMan RM75 | 24/30 | 26/30 | 22/30 | 28/30 | 100/120 (83.3%) |

{% assign carrot = page.figures[2] %}{% include paper-figure.html figure=carrot lang="ko" %}

실물 팔에는 Inspire EG2-4C2 parallel gripper를 달고 정면 D435와 손목 D405로 관측했다. 실물 시험 중 다섯 번씩 결정을 내린 19회에서 두 카메라의 영상으로 모델을 총 95번 호출했다. 한 번 호출할 때 inference 시간의 중앙값은 0.214초였다. 통신과 경로 계획, 실제 이동을 포함한 시험 한 회의 시간 중앙값은 52.4초였다. 논문에서는 세 항목의 시간을 따로 밝히지 않았다. [실험 장비](https://arxiv.org/pdf/2612.38446v1#page=5) · [Fig. 5와 §4.6](https://arxiv.org/pdf/2612.38446v1#page=8)

## 추가 분석

필자라면 빠르게 keyframe을 고르는 policy에 어느 단계부터 더 높은 정밀도가 필요한지 시연 재실행으로 살펴보겠다. Insert Peg에서는 잘 접근했더라도 한 bin 이내의 오차로 성공률이 크게 떨어질 수 있다. [Table 9](https://arxiv.org/pdf/2612.38446v1#page=12)

**확인 제안.** 시작 상태와 planner, 접근 구간의 keyframe을 고정하고 마지막 정렬에서만 5 mm와 2.5 mm bin을 비교해 삽입 성공률과 완료 시간을 함께 측정한다.

### 관련 논문

- [StreamingRUA는 팔이 언제까지 목표를 바꿀 수 있는지 측정한다](/paper/p/2612.37232/). 팔이 움직이는 중간에 도착한 모델의 답이 여전히 결과를 바꿀 수 있는지 시험한다.
