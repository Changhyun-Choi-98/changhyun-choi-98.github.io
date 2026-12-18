---
layout: paper-brief
nav_exclude: true
section: paper
title: "CaPtain: Post-Training Open Robot-Use Agents with a Physics Critic"
description: "How does CaPtain reward a camera check that moves nothing? Crediting individual code requests added 17 strict successes in 240 simulated LIBERO trials."
paper_id: arxiv:2610.40799
permalink: /paper/p/2610.40799/
comment_id: paper-2610.40799
date: 2026-12-18
published_on: 2026-10-29
language: en
comments: true
authors: ["Yijia Fan", "Xilin He", "Yilei Jiang", "Dongming Wu", "Jiaxu Wang", "Xiangyu Yue"]
affiliations: ["MMLab, The Chinese University of Hong Kong", "NovaXBot"]
venue: "arXiv preprint (cs.RO)"
paper_version: v3
paper_url: https://arxiv.org/abs/2610.40799v3
aliases: ["CaPtain", "CaPtain-4B", "CaPtain-Harness", "Physics Critic"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2610.40799v3
  - label: Training code
    url: https://github.com/waltstephen/CaPtain
  - label: Execution harness
    url: https://github.com/waltstephen/CaPtain-Harness
  - label: Models and data
    url: https://huggingface.co/collections/YijiaFan/captain-6ae3314bcf088fae95904168
summary: "CaPtain uses a simulator to judge which blocks of Python code moved a robot closer to success and passes credit back to earlier observations. In a 128-round LIBERO comparison, the agent completed the task and declared it done in 159 of 240 trials, up from 142 without per-request credit."
summary_ko: "CaPtain은 모델이 작성한 Python 코드를 실행하기 전후의 물리 상태로 성공 가능성이 얼마나 달라졌는지 추정하고, 동작을 준비한 관측에도 학습 신호를 돌려준다. LIBERO에서 128라운드씩 학습한 뒤 240회 평가했을 때, 과제를 완수하고 종료까지 선언한 횟수가 요청별 credit을 뺀 조건의 142회에서 159회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.agentic-robotics, topic.robot-manipulation, contribution.method, contribution.model, artifact.training-recipe, artifact.policy, artifact.toolkit, artifact.dataset-release, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.replanning, agent.self-verification, agent.failure-recovery, goal.success-improvement, goal.generalization, release.open-code, release.training-code, release.open-data, release.open-weights, release.demo-video]
featured_tags: [system.code-as-policy, role.critic, learning.online-rl, bench.libero, transfer.sim-to-real]
conditions:
  - label: "CaPtain-4B-SFT · Qwen3.5-4B language weights trained on synthetic trajectories and visual QA"
    source: "§3.2, Eq. 1 and App. B.1–B.2, Table 7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.full-fine-tuning, learning.supervised-learning, trainstage.fine-tuning, trainstage.post-training, objective.next-token-prediction, modality.language, action.policy-code, bench.libero, datasource.synthetic-data, datasource.simulation-data, collectionmethod.synthetic-generation, dataunit.trajectory, dataquality.diversity, traincoverage.multi-task-training]
  - label: "Frozen vision tower of Qwen3.5-4B during supervised fine-tuning"
    source: "§3.2 and App. B.1"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, learning.supervised-learning, trainstage.fine-tuning]
  - label: "CaPtain-4B · online RL on 40 LIBERO tasks with four rollouts per start"
    source: "§3.3, Eqs. 4–6, Fig. 2, Apps. A.1–A.3 and B.2–B.5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, learning.online-rl, trainstage.post-training, adapt.full-fine-tuning, traincoverage.multi-task-training, sim.mujoco, bench.libero, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, inference.stochastic, action.policy-code, execution.closed-loop, metric.training-time]
  - label: "Training-only physics critic · five MLPs fit to host success from privileged simulator snapshots"
    source: "§3.3, Eqs. 2–3, App. A.1.2 and Algorithm 1"
    tags: [methodrole.proposed-method, role.critic, backbone.mlp, learning.supervised-learning, trainstage.co-training, bench.libero, sim.mujoco, annotation.success-label, annotation.object-pose]
    sensors:
      - [origin.privileged, use.critic-input, stage.training-only]
  - label: "CaPtain-4B · held-out LIBERO Panda rollouts, including the bowl on the plate"
    source: "§§3.1, 4.1, Apps. A.1, A.4, A.6, D.1 and E.2, Tables 5 and 12–14"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero, armmodel.franka-panda, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, control.operational-space-control, task.grasping, task.pick-and-place, object.occlusion, execution.closed-loop, exposure.held-out, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.force-torque, site.wrist, origin.simulated, use.controller-feedback, use.policy-input]
  - label: "Base Qwen3.5-4B and SFT-only comparison in the same LIBERO harness"
    source: "Fig. 3 and Tables 12–14"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.simulation, bench.libero, exposure.held-out, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate]
  - label: "Credit, time index, early stopping, value head and GRPO variants at RL round 128"
    source: "§4.3, Table 3 and App. C.1–C.4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, learning.online-rl, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CaPtain-4B · LIBERO-PRO, Plus and MAX perturbations"
    source: "§4.1, Fig. 3 and Tables 13–14"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, exposure.held-out, unseen.unseen-layout, robust.visual-shift, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "OpenRUA comparison · LIBERO-PRO with latched success and a larger turn budget"
    source: "Table 1 and App. D.1"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 Hard · transfer without target demonstrations"
    source: "§4.4, Tables 2 and 6, Apps. D.1 and E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.zero-shot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboTwin 2.0 Hard · π0.5 trained on target demonstrations"
    source: "Table 2 and App. E.1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.robotwin-2-0, datasource.robot-demonstrations, metric.success-rate]
  - label: "SimplerEnv WidowX visual matching · four tasks and an added wrist camera"
    source: "Tables 2 and 6, App. E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, transfer.cross-embodiment-transfer, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.depth, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboDojo · dual ARX X5, 15 layouts per task"
    source: "§4.4, Table 6, Apps. D.1 and E.2–E.3"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, exposure.zero-shot, transfer.cross-embodiment-transfer, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "SO-101 · four real manipulation tasks after robot-specific simulation adaptation"
    source: "§4.5, Table 4, Apps. F.1–F.4 and Table 19"
    tags: [methodrole.proposed-method, evalenv.real-robot, trainstage.fine-tuning, transfer.sim-to-real, datasource.simulation-data, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, morphology.two-finger, task.grasping, task.pick-and-place, object.rigid-object, scenario.tabletop, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [signal.3d-force, granularity.end-effector, frame.robot-base-frame, origin.estimated, use.controller-feedback, use.policy-input]
      - [signal.contact-binary, origin.estimated, use.policy-input]
  - label: "SO-101 · offline analysis of real motion rejections and camera calibration"
    source: "App. F.4 and Fig. 16"
    tags: [protocol.offline-evaluation, probe.error-analysis, dataquality.calibration, metric.pose-error]
  - label: "XR1 · real tray placements after adaptation in an XR1 twin"
    source: "§4.5, Fig. 4b, Apps. F.1 and F.5, Tables 20–21"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, trainstage.fine-tuning, task.pick-and-place, protocol.qualitative-demo, action.policy-code, action.gripper-command, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "SO-101 twin on two RTX 4090s · local serving and response to target displacement"
    source: "§4.6, Fig. 5, App. G and Tables 22–23"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, acceleration.quantization, acceleration.speculative-decoding, acceleration.caching, goal.inference-acceleration, goal.control-responsiveness, robust.object-perturbation, task.regrasping, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "Codex with frontier models · time to success on matching SO-101 twin layouts"
    source: "Fig. 5, App. G and Table 23"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, task.pick-and-place, metric.latency]
figures:
  - image: /paper/p/2610.40799/images/figure-2.webp
    alt:
      en: "The 4B policy runs Python and reads receipts above a diagram of supervised learning and an RL critic that sees simulator state."
      ko: "위쪽은 4B policy가 Python을 실행하고 결과를 읽는 과정이며 아래쪽은 SFT와 simulator state로 학습하는 critic의 연결을 보여준다."
    caption:
      en: "Follow the return arrow from the robot to the next model request. The lower row shows where hidden physical state enters training. That path disappears at test time."
      ko: "로봇의 응답이 다음 모델 요청으로 돌아가는 화살표를 따라가 보자. 아래쪽에서 숨겨진 물리 상태가 critic으로 들어가는 경로는 평가할 때 사라진다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2610.40799v3#page=4
  - image: /paper/p/2610.40799/images/figure-8.webp
    alt:
      en: "Host and strict success curves diverge late in reinforcement learning."
      ko: "RL 후반에 host success와 strict success 곡선이 벌어진다."
    caption:
      en: "Past round 340 the dashed curve falls as more episodes end without a declaration. Each checkpoint here has 40 official and 40 wide-layout trials, a different sample from Table 3."
      ko: "340라운드를 지나 종료 선언을 놓치면서 점선이 내려간다. 여기서는 checkpoint마다 공식 배치 40회와 넓게 분산한 배치 40회를 평가해 Table 3과 표본이 다르다."
    locator: "Fig. 8 · PDF p. 26"
    source: https://arxiv.org/pdf/2610.40799v3#page=26
  - image: /paper/p/2610.40799/images/figure-14.webp
    alt:
      en: "Head and wrist views of the SO-101 twin and the real tabletop."
      ko: "SO-101의 simulated twin과 실물 작업대를 head 및 wrist camera로 관측한 장면."
    caption:
      en: "The two left views come from the adaptation environment. The right pair shows the real block and mat. The simulated objects and surfaces can differ from the deployment scene."
      ko: "왼쪽 두 장은 추가 학습에 쓴 환경이고 오른쪽 두 장은 실물 블록과 매트가 놓인 작업대다. 양쪽 물체와 바닥의 모양이 다르다."
    locator: "Fig. 14 · PDF p. 32"
    source: https://arxiv.org/pdf/2610.40799v3#page=32
  - image: /paper/p/2610.40799/images/figure-16.webp
    alt:
      en: "SO-101 recovers from a rejected retreat, but a cube and a cylinder each slip off a support in two stacking attempts."
      ko: "SO-101이 후퇴 경로를 바꿔 복구한 장면과 cube 및 cylinder가 각각 받침에서 떨어진 장면."
    caption:
      en: "Panel a shows the waypoint chosen after three rejected motions. In panels b and c, compare the wrist view with the final head view to see where the upper object landed."
      ko: "a에서는 동작 세 번이 거절된 뒤 택한 경유지를 볼 수 있다. b와 c에서는 손목과 정면 영상을 대조하면 위에 놓으려던 물체가 어디로 떨어졌는지 보인다."
    locator: "Fig. 16 · PDF p. 41"
    source: https://arxiv.org/pdf/2610.40799v3#page=41
---

## At a Glance

- **Problem.** A robot might spend several model calls inspecting a bowl and only one lifting it. A single success label tells the model little about which code helped.
- **Contribution.** CaPtain trains Qwen3.5-4B to choose grasps, write Python for low-level robot tools and decide when to stop.
- **Novelty.** A training-only critic estimates the change in success probability across a request while holding the request number fixed. Later physical progress also rewards earlier observations.
- **Evidence.** At 128 RL rounds on LIBERO, crediting individual requests yielded 159 strict successes in 240 trials, versus 142 with only the group outcome term. After separate simulation adaptation, the real SO-101 succeeded in 38 of 40 trials.
- **Limitation.** The critic predicts whether the scene will meet the goal. A robot can satisfy that goal and waste its remaining calls checking it.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How does the robot know the bowl is on the plate?

Figure 2 illustrates a bowl next to a cookie box. The authors also publish a trace from a different held-out LIBERO scene where a black bowl sits between a plate and a ramekin. The robot has to put the bowl on the plate. If the gripper reaches a commanded position, what exactly has succeeded? The arm may have moved perfectly while the bowl slipped. The program needs to check the relationship between two objects after letting go. The code and measurements for this 14-request episode appear in [Appendix A.6, spatial task 0, state 14](https://arxiv.org/pdf/2610.40799v3#page=21).

A request is one model completion. It can run several robot calls in a persistent Python session. At the start, the model sees the instruction, camera images and a task file specifying frames, the API and the success criteria. In LIBERO, the harness supplies 512 × 512 head and wrist RGB-D views. The policy can mark a pixel for depth back-projection or ask for segmentation. Geometry tools report centers, heights and offsets. The policy writes the approach, orientation and jaw commands. [§3.1](https://arxiv.org/pdf/2610.40799v3#page=3) · [API, Table 5](https://arxiv.org/pdf/2610.40799v3#page=20)

The harness checks inverse kinematics and self-collision, executes a straight Cartesian motion and monitors contact. Each call returns a structured result plus a short text record, called a receipt. The next request can read those records, previous code and any new images. [Appendix A.1](https://arxiv.org/pdf/2610.40799v3#page=17)

The published excerpt starts after the grasp. In request 6, the policy commands a 12 cm lift, takes a new observation and marks the held bowl and plate in the head view. It measures their horizontal offset. For request 7 it subtracts that two-component offset from the current end-effector x and y coordinates, preserving the existing grasp geometry. The motion receipt reports that the arm reached its target after traveling 16.81 cm. That tells the policy where the arm ended up. It still needs evidence about the bowl.

The held bowl blocks the head camera, so the policy switches to the wrist view and measures the bowl and plate again before releasing the grasp. This occupies requests 8–10. In request 11 the jaws open, the arm retreats 14 cm and the robot waits one second for the scene to settle. A fresh measurement in request 13 puts the centers 17.1 mm apart in the horizontal plane, inside the 20 mm tolerance, with a height consistent with the bowl resting on the plate. The policy calls `finish()` and the benchmark confirms the goal. [Execution trace](https://arxiv.org/pdf/2610.40799v3#page=21)

The completion gate can reject two declarations based on the agent’s own measurements. It accepts the third. The benchmark checks the final scene independently. A correct scene counts as **host success**. A correct scene plus the agent ending with `finish()` counts as **strict success**. A reply with no tool call can end the loop, as can the evaluation limits of 60 requests, 150 physical actions or 1,080 seconds. A run that checks a solved scene until time runs out loses strict credit. [Appendix A.1](https://arxiv.org/pdf/2610.40799v3#page=18)

### Why give credit to a camera check that moves nothing?

The base model solved none of the 240 held-out LIBERO episodes. Supervised fine-tuning (SFT) first teaches it how to use the interface. The 25,961 rows contain 861 million tokens from sources including synthetic coding-agent trajectories, successful policy rollouts and visual questions. The language weights learn to predict the agent’s reasoning and tool calls. The vision tower stays frozen. Repeated error loops get zero loss weight and visual QA gets half weight. The authors mask earlier pixel coordinates with probability 0.2 and diversify layouts so that copying a familiar location becomes less useful. [Eq. 1](https://arxiv.org/pdf/2610.40799v3#page=5) · [Table 7 and Appendix B.2](https://arxiv.org/pdf/2610.40799v3#page=22)

During reinforcement learning (RL), the simulator records the state before each request. A separate critic gets 36 physical features covering the gripper, objects, distances and progress, plus a task identifier and the request index. Five multilayer perceptrons with three hidden layers of 256 units each produce one logit apiece. A sigmoid applied to their mean gives the probability of eventual host success. Every state in an episode gets that episode’s binary host outcome as its target under cross-entropy. The critic starts from 1,000 episodes of an earlier policy and updates online. The policy never receives the hidden snapshots. [Eqs. 2–3](https://arxiv.org/pdf/2610.40799v3#page=5) · [Critic architecture](https://arxiv.org/pdf/2610.40799v3#page=18)

Consider a training request like the switch to the wrist camera. If nothing moves, the physical features can stay identical even as the remaining budget shrinks. Comparing the next state at time t + 1 with the previous state at t can charge the camera check for time passing. CaPtain evaluates both states at the original request index t. The following steps reconstruct the update from [Eqs. 4–6](https://arxiv.org/pdf/2610.40799v3#page=5) and [Algorithm 1](https://arxiv.org/pdf/2610.40799v3#page=20).

1. Add the request cost to the difference in predicted success, `V(next, t) − V(current, t)`. At the last request replace the first value with the terminal return. A successful declaration earns 1, missed completion 0.25, a false declaration −0.3 and budget exhaustion −0.1. Other failures start at zero.
2. Sum the current and future differences with weights 1, 0.9, 0.9² and so on. This generalized advantage estimate (GAE) lets a later successful move reward the earlier check. Subtract the episode mean of these estimates to rank requests within the run.
3. Roll out four episodes from each start. Add each episode’s return including costs minus its group mean to its centered GAE. Scale by a running standard deviation. All tokens of one request share the resulting advantage. Requests producing only Python errors cannot receive positive credit and incur a small penalty.
4. Compute advantages before updating the critic on all request states. For the policy, sample up to eight requests per episode with inclusion weighting. Reinforce positive-advantage tokens and suppress negative ones, dropping tokens whose current-to-rollout probability ratio falls outside the open interval (0.2, 4). A KL penalty with coefficient 0.002 keeps the policy close to SFT. One optimizer step accumulates four rounds of 256 episodes. [Appendix A.1.2](https://arxiv.org/pdf/2610.40799v3#page=19)

The critic can also cut short likely failures during training. The usual trigger is five successive predictions below 0.02 after request 5, with exceptions including a 5% control sample. Training separately penalizes excess activity after success and awards limited partial progress on eight hard tasks. Evaluation removes the critic and its early stopping rule. [Appendix B.3](https://arxiv.org/pdf/2610.40799v3#page=22)

## Evidence

### Which change accounts for 17 more strict successes?

Each RL variant in [Table 3](https://arxiv.org/pdf/2610.40799v3#page=8) starts from the SFT model and gets one 128-round RL run, or 32 optimizer updates. The evaluation uses the same six held-out initial states for each of 40 simulated LIBERO tasks. The Panda arm and its camera interface stay fixed.

| Training condition | Host / 240 | Strict / 240 | Strict change vs. full |
| --- | --- | --- | --- |
| Full method at round 128 | 174 | 159 | Reference |
| Remove per-request credit | 157 | 142 | −7.1 points |
| Advance the time index in the next value | 167 | 134 | −10.4 points |
| Disable early stopping | 151 | 122 | −15.4 points |
| Critic-free GRPO variant | 119 | 82 | −32.1 points |

The closest control keeps the critic for early stopping and gives every request the same group-relative outcome term. Removing the within-episode term costs 17 strict successes out of 240. The GRPO variant also removes early stopping and the subgoal reward, so its 77 missing strict successes combine several changes. Each variant has one training seed. The intervals in [Table 10](https://arxiv.org/pdf/2610.40799v3#page=25) describe variation across rounds within runs.

Changing only the time comparison costs seven host successes but 25 strict successes. The fraction reaching the request cap rises from 28.3% to 42.5%. The authors’ analysis of about 596,000 request states offers a reason to inspect that difference. Perception alone accounts for 59% of requests but only 0.95% of the one-step credit mass at fixed t. Advancing t raises its share to 19.6%. These are shares of the immediate signal, before GAE passes credit backward. [§4.3](https://arxiv.org/pdf/2610.40799v3#page=8) · [Credit breakdown](https://arxiv.org/pdf/2610.40799v3#page=9)

At the main round-300 checkpoint, host successes rise from 133 to 177 and strict successes from 125 to 162 relative to SFT, gains of 18.3 and 15.4 percentage points. False declarations fall from 17 to five, yet missed declarations rise from eight to 15. In a separate 80-episode checkpoint evaluation, strict success falls from roughly 60% to 44% after about round 340 while host success stays near 65%. The authors observed the agent repeatedly measuring solved scenes. A critic trained to predict host success already values nearly every such state close to one. [Table 12](https://arxiv.org/pdf/2610.40799v3#page=28) · [Appendix C.4](https://arxiv.org/pdf/2610.40799v3#page=26)

{% assign finish_figure = page.figures[1] %}
{% include paper-figure.html figure=finish_figure lang="en" %}

### How far does the policy transfer?

On LIBERO-PRO, host success rises from 59.5% after SFT to 78.5% after RL across 600 Spatial, Object and Goal episodes. Adding Long gives 68.6% over 800 episodes. [OpenRUA’s scoring protocol](/paper/p/2610.02459/) helps explain why the 87.0% in the four-suite comparison needs context. It credits a goal reached at any time and allows up to 500 turns. CaPtain checks the final state with a 60-request cap. [Table 1](https://arxiv.org/pdf/2610.40799v3#page=7) · [Protocol notes](https://arxiv.org/pdf/2610.40799v3#page=28)

| Environment | Training and evaluation | Outcome |
| --- | --- | --- |
| Simulation · SimplerEnv WidowX | LIBERO weights, added wrist camera, four visual-matching tasks × 24 trials | 83.3% success in 96 trials [Table 2](https://arxiv.org/pdf/2610.40799v3#page=8) |
| Simulation · RoboTwin 2.0 Hard | 50 tasks × 100 trials, compared with π0.5 trained on RoboTwin demonstrations | 22.6% vs. 46.0% success, a 23.4-point gap [Appendix E.1](https://arxiv.org/pdf/2610.40799v3#page=30) |
| Simulation · RoboDojo | Dual ARX X5, 42 tasks × 15 layouts | 0.8% success, separate benchmark score of 1.7 [Appendix E.2](https://arxiv.org/pdf/2610.40799v3#page=30) |
| Real SO-101 | SO-101 twin adaptation, randomized layouts, four tasks × 10 trials | Pick, pick-and-place and ordered placement each 10/10, stacking 8/10 [Table 4](https://arxiv.org/pdf/2610.40799v3#page=9) |
| Real XR1 | XR1 twin adaptation, head RGB-D and wrist camera | Two tray-placement traces with accepted declarations [Table 20](https://arxiv.org/pdf/2610.40799v3#page=40) · [Table 21](https://arxiv.org/pdf/2610.40799v3#page=42) |

The three simulation transfers keep the learned weights, with backend changes such as automatic handover for certain RoboTwin tasks. Each physical arm gets its own additional training on a simulated version of its kinematics and gripper. Primitive objects suffice for learning reach and camera placement. The authors report no real training data. The 38/40 total sums the SO-101 rows alone. XR1 supplies worked examples without a comparable success-rate denominator. [Table 6](https://arxiv.org/pdf/2610.40799v3#page=21) · [Appendix F.1](https://arxiv.org/pdf/2610.40799v3#page=32)

{% assign twin_figure = page.figures[2] %}
{% include paper-figure.html figure=twin_figure lang="en" %}

The five-joint SO-101 has a parallel gripper, a fixed head camera and a wrist camera. Its driver estimates three-axis force in the robot base frame from servo tracking error. Comparing each joint with the range of targets from the last 300 ms helps distinguish a blocked joint from normal lag. A stalled jaw gives a separate indication of an object between the fingers. The policy sees the stop reason and estimated peak force through the same receipt fields used in simulation. The arm has no force/torque sensor. [Appendix F.3](https://arxiv.org/pdf/2610.40799v3#page=33) · [Table 19](https://arxiv.org/pdf/2610.40799v3#page=40)

In a separate review of 52 real episodes, the harness rejected 229 of 1,381 motion commands before execution on kinematic grounds. After placing a toy shrimp in a bowl, the policy recovered from three rejected retreats by choosing an intermediate waypoint on the same side of the base. Stacking exposes a different constraint. Even after correcting a systematic camera offset, the median horizontal error was 7.1 mm in a leave-one-episode-out analysis. On a 30 mm cube that leaves little support if the upper cube lands near the edge. [Appendix F.4](https://arxiv.org/pdf/2610.40799v3#page=35) · [Calibration](https://arxiv.org/pdf/2610.40799v3#page=36)

{% assign failure_figure = page.figures[3] %}
{% include paper-figure.html figure=failure_figure lang="en" %}

The 24-second median time to success belongs to the **simulated SO-101 twin**. Two RTX 4090 GPUs served one episode at a time. Quantization, speculative decoding and other changes cut model time from 5.14 to 0.76 seconds per request. Including motion, perception and tool overhead brings the average to 1.22 seconds of estimated robot time. The published real cube-stacking example took 69 seconds across 18 requests. [Tables 22–23](https://arxiv.org/pdf/2610.40799v3#page=42) · [Table 18](https://arxiv.org/pdf/2610.40799v3#page=39)

## Further Analysis

For code-writing policies, the useful design is to estimate physical progress at a fixed request number and then trace that progress back to the observations that made the motion possible.

**Limitation (authors).** A host-success critic has little incentive to distinguish stopping from another check once the task is solved, as the late checkpoints illustrate. [Appendix C.4](https://arxiv.org/pdf/2610.40799v3#page=26)

**Proposed check.** Keep the reward schedule, starts and training budget fixed and compare a host-success critic with one trained on strict success across several seeds. Count missed and false declarations separately to see whether earlier stopping preserves the final scene.

### Related Papers

- [How PEAR teaches a reasoning model using simulated task success](/paper/p/2611.18562/)
- [How Phycoder learns to verify the gripper motions it plans](/paper/p/2612.15470/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 그릇을 살피느라 모델을 여러 번 부르고 들어 올릴 때는 한 번만 부를 수 있다. 마지막 성공 여부만으로는 어느 코드가 도움이 됐는지 가리기 어렵다.
- **기여.** CaPtain은 Qwen3.5-4B가 파지 자세를 정하고, 로봇의 기본 동작을 조합하는 Python 코드를 쓰고, 언제 작업을 끝낼지 판단하도록 학습시킨다.
- **핵심 설계.** 학습에만 쓰는 physics critic이 요청 번호를 고정한 채 실행 전후의 성공 확률 차이를 계산한다. 동작을 준비한 앞선 관측에도 학습 신호가 돌아간다.
- **검증.** LIBERO에서 128라운드씩 RL을 수행한 뒤 240회 평가했다. 요청별 credit을 쓰면 strict success가 159회, 그룹 내 상대 성적만 쓰면 142회였다. 별도 시뮬레이션으로 적응한 실물 SO-101은 40회 중 38회 성공했다.
- **한계.** Critic의 학습 목표는 마지막 장면이 과제 조건을 만족할지 예측하는 것이다. 로봇이 이미 과제를 달성하고도 확인을 반복하다 남은 요청을 다 쓸 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 그릇이 접시 위에 놓였다는 걸 어떻게 알까

Fig. 2는 과자 상자 옆에 놓인 그릇을 예로 든다. 저자들이 실행 코드를 실은 또 다른 LIBERO 평가 장면에서는 검은 그릇이 접시와 작은 도자기 그릇 사이에 있다. 로봇이 할 일은 검은 그릇을 접시 위에 올려놓는 것이다. 그리퍼가 명령한 위치에 도착했다는 응답을 받으면 어디까지 성공한 셈일까? 팔이 정확하게 움직이는 동안 그릇이 미끄러졌을 수도 있다. 손을 뗀 다음 두 물체가 서로 어떤 위치에 놓였는지 확인해야 한다. 저자들은 [부록 A.6의 Spatial 과제 0, 초기 상태 14](https://arxiv.org/pdf/2610.40799v3#page=21)에 모델을 14번 호출한 이 사례의 코드와 측정값을 실었다.

논문에서 request 하나는 모델이 응답을 한 번 생성하는 단위다. 한 응답 안에서 Python으로 로봇 함수를 여러 번 부를 수 있고 변수와 함수는 다음 요청에도 남는다. 처음에는 지시문과 카메라 영상, 좌표계와 API 및 성공 기준을 담은 과제 파일을 받는다. LIBERO에서는 실행 환경인 harness가 head camera와 wrist camera의 512 × 512 RGB-D 영상을 제공한다. Policy가 영상의 한 점을 찍으면 도구가 depth로 그 점의 3차원 위치를 복원한다. Segmentation을 요청할 수도 있다. 기하 측정 도구는 물체의 중심, 높이, 상대 위치를 돌려준다. 접근 경로와 그리퍼 방향, 손가락을 여닫을 시점은 policy가 코드로 정한다. [§3.1](https://arxiv.org/pdf/2610.40799v3#page=3) · [API, Table 5](https://arxiv.org/pdf/2610.40799v3#page=20)

Harness는 inverse kinematics로 해당 자세에 도달할 수 있는지, 팔이 스스로 충돌하는 구간은 없는지 확인한다. 이후 Cartesian 공간에서 직선으로 움직이면서 접촉을 감시한다. 로봇 함수를 부를 때마다 프로그램이 읽을 수 있는 실행 결과와 짧은 텍스트 기록인 receipt가 돌아온다. 다음 요청에서 모델은 이 기록과 앞서 쓴 코드, 새로 확보한 영상을 함께 본다. [부록 A.1](https://arxiv.org/pdf/2610.40799v3#page=17)

공개된 코드는 그릇을 잡은 직후부터 시작한다. 6번째 요청에서 policy는 그릇을 12 cm 들어 올리도록 명령한 뒤 새로 찍은 정면 영상에서 그릇과 접시를 표시한다. 두 중심이 수평으로 얼마나 떨어졌는지 구하고, 7번째 요청에서 현재 end-effector의 x, y 좌표에서 이 두 성분을 뺀다. 이렇게 하면 그릇을 잡은 위치와 그릇 중심이 달라도 그 차이를 유지한 채 옮길 수 있다. Receipt에는 팔이 16.81 cm 움직여 목표에 도달했다고 적힌다. 이 응답으로 확인한 것은 팔의 도착 위치까지다.

들고 있는 그릇이 정면 카메라의 시야를 가리자 policy는 손목 영상으로 전환해 그릇과 접시의 상대 위치를 다시 측정한 뒤 그릇을 놓는다. 재측정에 8~10번째 요청을 썼다. 11번째 요청에서 그리퍼를 열고 팔을 14 cm 물린 뒤 물체가 안정되도록 1초간 기다린다. 13번째 요청에서 다시 재니 두 중심의 수평 거리가 17.1 mm로 허용 범위인 20 mm 안에 들었다. 높이도 그릇이 접시 위에 놓여 있을 때와 맞았다. Policy가 `finish()`를 호출하고 benchmark도 목표 달성을 확인했다. [실행 기록](https://arxiv.org/pdf/2610.40799v3#page=21)

종료를 심사하는 completion gate는 에이전트가 직접 남긴 측정값만 보고 두 번까지 종료 선언을 거절할 수 있다. 세 번째 선언은 받아들인다. Benchmark는 이와 별도로 최종 장면을 채점한다. 목표를 만족하면 **host success**, 그 상태에서 에이전트가 직접 `finish()`로 끝내면 **strict success**로 센다. 도구 호출이 없는 응답을 내도 루프가 끝나고, 평가 한도인 모델 요청 60회, 물리 동작 150회, 경과 시간 1,080초 중 하나에 도달해도 끝난다. 이미 성공한 장면을 재확인하다 시간이 다 되면 strict success를 놓친다. [부록 A.1](https://arxiv.org/pdf/2610.40799v3#page=18)

### 물체를 움직이지 않은 관측은 어떤 신호로 학습할까

기본 모델은 학습에서 제외한 LIBERO 240회 평가에서 한 번도 성공하지 못했다. 먼저 supervised fine-tuning(SFT)으로 도구 사용법을 가르쳤다. 25,961행, 8억 6,100만 token의 자료에는 coding agent가 생성한 합성 trajectory, policy가 직접 성공한 rollout, 영상 질의응답이 포함된다. Vision tower를 고정하고 언어 모델 전체가 에이전트의 추론과 도구 호출 token을 예측하도록 학습했다. 같은 오류를 반복한 구간의 loss 가중치는 0, 영상 질의응답의 가중치는 0.5다. 이전에 찍은 픽셀 좌표를 0.2 확률로 가리고 물체 배치도 다양하게 만들어 익숙한 위치를 그대로 복사하기 어렵게 했다. [식 1](https://arxiv.org/pdf/2610.40799v3#page=5) · [Table 7 및 부록 B.2](https://arxiv.org/pdf/2610.40799v3#page=22)

Reinforcement learning(RL)에서는 매 요청 직전에 시뮬레이터가 장면의 실제 상태를 저장한다. 별도 critic이 그리퍼와 물체 상태, 물체 간 거리, 목표 달성 정도를 포함한 36개 특징에 과제 식별자와 요청 번호를 합쳐 입력받는다. Critic을 구성하는 MLP 다섯 개가 logit을 하나씩 낸다. 각 MLP는 너비가 256인 은닉층 세 개를 쓴다. 이 값들의 평균에 sigmoid를 적용하면 최종 host success의 예측 확률이 된다. 한 episode에서 얻은 모든 상태에 그 episode의 최종 성공 여부를 0 또는 1로 붙여 cross-entropy로 학습한다. Critic은 이전 policy의 실행 기록 1,000건으로 먼저 학습한 뒤 온라인으로 갱신한다. Policy에는 시뮬레이터가 저장한 내부 상태를 주지 않는다. [식 2–3](https://arxiv.org/pdf/2610.40799v3#page=5) · [Critic 구조](https://arxiv.org/pdf/2610.40799v3#page=18)

학습 중에 앞선 사례처럼 손목 화면으로 시점을 바꾸는 요청을 했다고 하자. 그동안 아무것도 움직이지 않았다면 물리 특징은 같고 남은 요청 수만 하나 줄었다. 직전 상태는 t번째, 다음 상태는 t+1번째로 놓고 성공 확률을 비교하면 시간이 지난 탓에 낮아진 점수가 카메라 확인의 책임으로 돌아갈 수 있다. CaPtain은 두 상태 모두 원래 요청 번호 t에서 평가한다. [식 4–6](https://arxiv.org/pdf/2610.40799v3#page=5)과 [Algorithm 1](https://arxiv.org/pdf/2610.40799v3#page=20)에 따라 학습 과정을 풀면 다음과 같다.

1. 성공 확률의 변화량 `V(next, t) − V(current, t)`에 해당 요청의 비용을 더한다. 마지막 요청에서는 첫 항을 최종 보상으로 바꾼다. 성공하고 종료까지 선언하면 1, 성공 후 종료 선언을 놓치면 0.25, 실패한 상태에서 종료를 선언하면 −0.3, 한도를 소진하면 −0.1이다. 그 밖의 실패에는 기본값 0을 둔다.
2. 현재 요청부터 이후 요청의 변화량을 1, 0.9, 0.9² 순으로 가중해 더한다. 이 generalized advantage estimation(GAE) 덕분에 뒤에서 성공한 동작이 앞서 그 동작을 준비한 관측에도 학습 신호를 준다. 각 요청의 GAE 값에서 해당 episode의 평균을 빼면 같은 실행 안에서 어느 요청이 더 도움이 됐는지 비교할 수 있다.
3. 같은 초기 상태에서 네 번 실행한다. 각 실행의 비용을 반영한 총보상에서 네 번의 평균을 뺀 뒤, 앞서 평균을 뺀 GAE 값과 더한다. 이를 누적 추정한 표준편차로 나눈 advantage를 한 요청의 모든 token이 공유한다. Python 오류만 낸 요청은 양의 credit을 받지 못하고 작은 벌점까지 받는다.
4. 해당 라운드의 critic을 갱신하기 전에 advantage를 계산한다. Critic은 모든 요청의 상태를 학습에 쓰고, policy는 episode당 최대 여덟 요청을 뽑아 선택 확률을 반영한다. Advantage가 양수인 token의 확률은 높이고 음수인 token은 낮춘다. 현재 policy가 부여한 확률을 rollout 때의 확률로 나눈 비가 0.2 이하이거나 4 이상이면 그 token을 제외한다. 계수가 0.002인 KL penalty로 SFT 모델에서 너무 멀어지지 않게 한다. 한 라운드에 256개 episode를 모아 네 라운드마다 optimizer가 한 번 갱신한다. [부록 A.1.2](https://arxiv.org/pdf/2610.40799v3#page=19)

Critic은 학습 중 성공 가능성이 낮은 실행을 조기에 끝내는 역할도 한다. 일반적으로 5번째 요청 이후 예측 확률이 다섯 번 연속 0.02 미만이면 중단한다. 비교용으로 남긴 5% 등에는 이 규칙을 적용하지 않는다. 목표 달성 뒤 불필요한 동작에는 추가 비용을 부과하고, 난도가 높은 여덟 과제에서는 중간 목표까지 도달한 실패에도 소량의 보상을 준다. 평가할 때는 critic과 이 모델을 이용한 조기 종료를 모두 뺀다. [부록 B.3](https://arxiv.org/pdf/2610.40799v3#page=22)

## 검증 결과

### 어느 조건을 바꿨을 때 종료까지 성공한 횟수가 17회 늘었나

[Table 3](https://arxiv.org/pdf/2610.40799v3#page=8)의 RL 비교에서는 같은 SFT 모델로 시작해 각 조건을 한 번씩 128라운드, 즉 optimizer 갱신 32회까지 학습했다. 모든 조건에서 시뮬레이션의 Panda 팔과 카메라 구성은 같았다. LIBERO 40개 과제마다 학습에서 뺀 초기 상태 여섯 개로 각 모델을 평가했다.

| 학습 조건 | Host / 240회 | Strict / 240회 | 전체 방법 대비 strict 차이 |
| --- | --- | --- | --- |
| 전체 방법, 128라운드 | 174 | 159 | 기준 |
| 요청별 credit 제거 | 157 | 142 | −7.1%p |
| 다음 상태의 요청 번호를 1 증가 | 167 | 134 | −10.4%p |
| 학습 중 조기 종료 제거 | 151 | 122 | −15.4%p |
| Critic을 뺀 GRPO 조건 | 119 | 82 | −32.1%p |

요청별 credit의 효과를 가장 직접적으로 보여주는 대조군은 조기 종료에 쓰는 critic을 유지하고 한 실행의 모든 요청에 동일한 그룹 상대 보상만 줬다. 실행 안에서 각 요청의 기여를 구분하는 항을 빼자 240회 중 종료까지 성공한 횟수가 17회 줄었다. GRPO 조건은 여기에 조기 종료와 중간 목표 보상까지 뺐다. 따라서 이 조건에서 줄어든 77회에는 여러 변경의 영향이 섞여 있다. 각 조건의 학습 seed는 하나다. [Table 10](https://arxiv.org/pdf/2610.40799v3#page=25)의 구간은 각 학습 실행 안에서 라운드에 따라 성적이 얼마나 흔들렸는지를 나타낸다.

성공 확률을 비교할 때 쓰는 요청 번호만 바꾸면 host success가 7회, strict success가 25회 줄었다. 요청 한도에 걸린 비율은 28.3%에서 42.5%로 올랐다. 저자들이 요청 직전의 상태를 약 59만 6천 건 분석한 결과를 보면 관측만 한 요청이 전체의 59%를 차지했다. 그런데 번호를 고정하면 이 요청들이 받는 즉시 credit의 비중은 0.95%였다. 다음 상태에서 번호를 1 늘리면 그 비중이 19.6%가 된다. 이는 GAE가 뒤의 신호를 앞으로 전달하기 전 한 단계에서 계산한 값이다. [§4.3](https://arxiv.org/pdf/2610.40799v3#page=8) · [Credit 분석](https://arxiv.org/pdf/2610.40799v3#page=9)

주 결과로 삼은 300라운드 checkpoint에서 SFT 대비 host success는 133회에서 177회로, strict success는 125회에서 162회로 각각 18.3%p, 15.4%p 올랐다. 잘못된 종료 선언은 17회에서 5회로 줄었지만 성공하고도 선언을 놓친 경우는 8회에서 15회로 늘었다. 별도로 checkpoint마다 80회씩 평가한 결과에서는 약 340라운드 이후 host success가 65% 부근에 머무는 동안 strict success가 약 60%에서 44%로 떨어졌다. 저자들은 이미 성공한 장면을 에이전트가 반복해서 측정하는 행동을 관찰했다. Host success를 예측하도록 학습한 critic은 이 상태들을 모두 1에 가깝게 평가한다. [Table 12](https://arxiv.org/pdf/2610.40799v3#page=28) · [부록 C.4](https://arxiv.org/pdf/2610.40799v3#page=26)

{% assign finish_figure = page.figures[1] %}
{% include paper-figure.html figure=finish_figure lang="ko" %}

### 학습한 policy를 다른 로봇에 어디까지 옮길 수 있나

LIBERO-PRO의 Spatial, Object, Goal 세 묶음 600회에서 host success는 SFT 59.5%에서 RL 78.5%로 올랐다. Long까지 포함한 800회에서는 RL 모델이 68.6%를 기록했다. 같은 네 묶음에서 87.0%를 기록한 [OpenRUA의 채점 절차](/paper/p/2610.02459/)를 보면 수치를 해석할 때 유의할 차이가 있다. OpenRUA는 도중에 한 번만 목표에 도달해도 성공으로 세며 최대 500턴까지 허용한다. CaPtain은 모델 요청을 60회로 제한하고 마지막 장면을 채점한다. [Table 1](https://arxiv.org/pdf/2610.40799v3#page=7) · [평가 조건](https://arxiv.org/pdf/2610.40799v3#page=28)

| 환경 | 학습 및 평가 조건 | 결과 |
| --- | --- | --- |
| 시뮬레이션 · SimplerEnv WidowX | LIBERO 가중치 유지, 손목 카메라 추가, visual matching 4개 과제 × 24회 | 96회 중 성공률 83.3% [Table 2](https://arxiv.org/pdf/2610.40799v3#page=8) |
| 시뮬레이션 · RoboTwin 2.0 Hard | 50개 과제 × 100회, RoboTwin 시연으로 학습한 π0.5와 비교 | 성공률 22.6%와 46.0%로 23.4%p 차이 [부록 E.1](https://arxiv.org/pdf/2610.40799v3#page=30) |
| 시뮬레이션 · RoboDojo | ARX X5 양팔, 42개 과제 × 15개 배치 | 성공률 0.8%, 별도 benchmark 점수 1.7 [부록 E.2](https://arxiv.org/pdf/2610.40799v3#page=30) |
| 실물 SO-101 | SO-101 twin에서 추가 학습, 무작위 배치, 4개 과제 × 10회 | 집기·옮기기·지정 순서로 놓기 각각 10/10, 쌓기 8/10 [Table 4](https://arxiv.org/pdf/2610.40799v3#page=9) |
| 실물 XR1 | XR1 twin에서 추가 학습, head RGB-D 및 손목 카메라 | 트레이에 놓고 종료 선언까지 받아들여진 두 실행 기록 [Table 20](https://arxiv.org/pdf/2610.40799v3#page=40) · [Table 21](https://arxiv.org/pdf/2610.40799v3#page=42) |

표의 세 시뮬레이션 전이 실험에서는 가중치를 유지했다. 실행 환경에는 일부 RoboTwin 과제에서 물체를 다른 팔에 자동으로 넘기는 기능 등 수정이 있었다. 실물에 배포할 때는 팔마다 해당 로봇의 기구학과 그리퍼를 구현한 simulated twin을 따로 만들고 그 안에서 추가 학습했다. 단순한 물체로도 팔의 도달 범위와 카메라 위치에 익숙해지도록 한 것이다. 저자들은 실물 데이터를 학습에 쓰지 않았다고 밝혔다. 38/40은 SO-101 네 과제만 합한 값이다. XR1은 구체적인 실행 사례를 실었고 같은 방식으로 성공률을 계산할 전체 시행 횟수는 제시하지 않았다. [Table 6](https://arxiv.org/pdf/2610.40799v3#page=21) · [부록 F.1](https://arxiv.org/pdf/2610.40799v3#page=32)

{% assign twin_figure = page.figures[2] %}
{% include paper-figure.html figure=twin_figure lang="ko" %}

SO-101은 관절 다섯 개에 평행 그리퍼, 고정된 head camera와 손목 카메라를 갖췄다. Force/torque sensor가 없어 서보의 위치 추종 오차로 로봇 베이스 좌표계에서 3축 힘을 추정한다. 관절별로 최근 300 ms 동안 내린 목표 위치의 범위와 측정 위치를 비교해 정상적인 지연과 장애물에 막힌 상태를 구분한다. 그리퍼를 닫는 도중 움직임이 멈췄는지는 물체가 손가락 사이에 있는지 판단하는 별도 단서다. Policy는 시뮬레이션과 같은 형식의 receipt에서 멈춘 이유와 추정 최대 힘을 확인한다. [부록 F.3](https://arxiv.org/pdf/2610.40799v3#page=33) · [Table 19](https://arxiv.org/pdf/2610.40799v3#page=40)

별도로 실물 실행 기록 52건을 분석했을 때 harness는 전체 동작 명령 1,381건 중 229건을 기구학적으로 도달할 수 없어 실행 전에 거절했다. 장난감 새우를 그릇에 놓은 사례에서는 후퇴 명령이 세 번 거절되자 베이스를 가로지르기 전에 현재 팔이 있는 쪽에 경유지를 잡아 복구했다. 쌓기에서는 다른 제약이 드러났다. 카메라 위치의 일정한 편향을 보정한 뒤에도 episode 하나씩을 평가용으로 남겨 측정한 수평 오차의 중앙값은 7.1 mm였다. 한 변이 30 mm인 큐브 위에 다른 큐브를 올릴 때는 이 정도 오차로도 가장자리에 걸쳐 미끄러질 수 있다. [부록 F.4](https://arxiv.org/pdf/2610.40799v3#page=35) · [Calibration 분석](https://arxiv.org/pdf/2610.40799v3#page=36)

{% assign failure_figure = page.figures[3] %}
{% include paper-figure.html figure=failure_figure lang="ko" %}

성공까지 걸린 시간의 중앙값 24초는 **SO-101 simulated twin**에서 나온 값이다. RTX 4090 두 장으로 한 번에 한 episode를 실행했다. Quantization과 speculative decoding 등을 적용해 모델 연산 시간을 요청당 5.14초에서 0.76초로 줄였다. 동작, 인식, 도구 실행 비용을 포함해 추정한 로봇 시간은 요청당 평균 1.22초다. 저자들이 공개한 실물 큐브 쌓기 사례에서는 모델을 18번 호출하고 69초가 걸렸다. [Tables 22–23](https://arxiv.org/pdf/2610.40799v3#page=42) · [Table 18](https://arxiv.org/pdf/2610.40799v3#page=39)

## 추가 분석

코드를 쓰는 policy에 적용해 볼 만한 설계는 요청 번호를 고정한 채 물리적 진전을 측정하고, 그 동작을 가능하게 한 앞선 관측까지 신호를 돌려주는 방식이다.

**한계(저자).** Host success를 예측하는 critic은 이미 성공한 장면에서 한 번 더 확인하는 행동과 즉시 끝내는 행동을 구분할 근거가 약하고, 학습 후반의 checkpoint에서 그 문제가 드러났다. [부록 C.4](https://arxiv.org/pdf/2610.40799v3#page=26)

**확인 제안.** 보상 규칙과 초기 상태, 학습량을 맞추고 여러 seed에서 host success와 strict success를 각각 학습 목표로 둔 critic을 비교해 볼 수 있다. 종료를 놓친 횟수와 잘못 선언한 횟수를 따로 세면 더 빨리 끝내면서도 최종 장면의 성공을 유지하는지 알 수 있다.

### 관련 논문

- [PEAR가 시뮬레이션의 성공 보상으로 추론 모델을 학습하는 과정](/paper/p/2611.18562/)
- [Phycoder가 계획한 그리퍼 움직임을 검증하도록 학습하는 과정](/paper/p/2612.15470/)
