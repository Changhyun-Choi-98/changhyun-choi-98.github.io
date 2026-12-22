---
layout: paper-brief
nav_exclude: true
section: paper
title: "CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation"
description: "How did CoSiT cut a real box push from 24 actions to 8? A fixed agent used a simulation record. The study reports one run per task and condition."
paper_id: "arxiv:2612.34071"
permalink: /paper/p/2612.34071/
comment_id: "paper-2612.34071"
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Yongwei Chen", "Zexin He", "Zhi Hou", "Xingang Pan"]
affiliations: ["S-Lab, Nanyang Technological University", "ACE Robotics"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.34071v1"
aliases: ["CoSiT"]
resource_links:
  - label: "PDF and supplement"
    url: "https://arxiv.org/pdf/2612.34071v1"
  - label: "Project"
    url: "https://cyw-3d.github.io/projects/CoSiT/"
summary: "A fixed agent pushed a box into a gap in eight moves after practicing in CoSiT, down from 24 without a trial record. A physics engine moves the objects, and a video model shows the agent what happened after each action."
summary_ko: "같은 agent가 틈에 상자를 밀어 넣는 데 쓴 동작은 사전 기록이 없을 때 24회, CoSiT에서 연습한 기록을 줬을 때 8회였다. 연습 중에는 physics engine이 물체의 움직임을 계산하고 video model이 동작마다 그 결과를 영상으로 보여준다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.method, contribution.simulator, contribution.dataset, contribution.model]
featured_tags: [transfer.real-to-sim, transfer.sim-to-real, agent.episodic-memory, taskgen.video-prediction, datasetname.droid]
conditions:
  - label: "DROID and Blender paired motion replays, including failed tasks"
    source: "§§3.1–3.3, Fig. 2, Appendices D–E, Eqs. 7–9"
    tags: [datasetname.droid, resourcerole.training-source, resourcerole.evaluation-source, datasource.real-world-data, datasource.synthetic-data, dataunit.episode, dataunit.scene, dataunit.video-clip, alignment.paired, alignment.time-synchronized, split.scene-split, annotation.success-label, collectionmethod.synthetic-generation, family.vlm, agent.code-generation, role.verifier, transfer.real-to-sim, cameraview.multi-view, armcount.single-arm, morphology.two-finger]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.training-target]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.training-target]
      - [modality.proprioception, origin.measured, use.reference-measurement]
  - label: "CoSiT video renderer trained on 3,753 paired episodes"
    source: "§4.2, Fig. 4, Eqs. 3–4, §§5.1–5.2"
    tags: [methodrole.proposed-method, lineage.pretrained, backbone.transformer, learning.supervised-learning, mechanism.flow-matching, mechanism.diffusion, mechanism.autoregression, objective.velocity-prediction, fusion.concatenation, taskgen.video-prediction, datasetname.droid, cameraview.multi-view, alignment.paired, split.scene-split]
  - label: "Offline video prediction on 191 DROID episodes with CoSiT"
    source: "§5.2, Table 1, Figs. 5, 7 and 10, Appendix B"
    tags: [methodrole.proposed-method, taskgen.video-prediction, evalenv.offline-replay, protocol.offline-evaluation, datasetname.droid, split.scene-split, task.folding, task.pick-and-place, object.deformable-object, object.articulated-object, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.reference-measurement]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement]
  - label: "GigaWorld and Ctrl-World video prediction on the same held-out scenes"
    source: "§5.2, Table 1, Appendix B"
    tags: [methodrole.baseline, family.world-model, taskgen.video-prediction, evalenv.offline-replay, protocol.offline-evaluation, datasetname.droid, split.scene-split, cameraview.multi-view]
  - label: "Cosmos and Wan2.2 with action adapters for video prediction"
    source: "§5.2, Table 1, Fig. 10"
    tags: [methodrole.baseline, modelname.cosmos, adapt.module-addition, backbone.mlp, taskgen.video-prediction, evalenv.offline-replay, protocol.offline-evaluation, datasetname.droid, split.scene-split, cameraview.multi-view]
  - label: "Full-scene RGB, White, Depth and Normal proxies versus Robot-only"
    source: "§5.4, Tables 3–4, Fig. 11, Appendix C"
    tags: [methodrole.ablation, probe.controlled-ablation, taskgen.video-prediction, protocol.offline-evaluation, evalenv.offline-replay, datasetname.droid, cameraview.multi-view, split.scene-split]
  - label: "Scene construction and simulated exploration with CoSiT"
    source: "§§4.1–4.3, Figs. 3 and 6, Eqs. 1–2 and 5"
    tags: [methodrole.proposed-method, transfer.real-to-sim, agent.code-generation, family.vlm, mechanism.iterative-refinement, role.planner, agent.episodic-memory, agent.failure-recovery, taskgen.image-generation, taskgen.video-prediction, evalenv.simulation, protocol.closed-loop-rollout, collectionmethod.policy-rollouts, execution.closed-loop, object.rigid-object, object.deformable-object, task.grasping, cameraview.multi-view, modality.language]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "CoSiT trial record used for four real tabletop tasks"
    source: "§4.3, Eq. 6, §5.3, Table 2, Figs. 8–9, Appendix A"
    tags: [methodrole.proposed-method, transfer.sim-to-real, family.vlm, role.planner, agent.episodic-memory, agent.failure-recovery, evalenv.real-robot, execution.closed-loop, protocol.closed-loop-rollout, ablation.frozen-policy, evalcoverage.multi-task-evaluation, task.wiping, task.pick-and-place, task.grasping, action.gripper-command, armcount.single-arm, scenario.tabletop, object.rigid-object, object.deformable-object, modality.language, repro.per-trial-results]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real robot without an initial record"
    source: "§5.3, Table 2, Figs. 8–9"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, ablation.frozen-policy, evalcoverage.multi-task-evaluation, task.wiping, task.pick-and-place, task.grasping]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real robot with GigaWorld or Ctrl-World exploration records"
    source: "Table 2, Appendix A"
    tags: [methodrole.baseline, family.world-model, family.vlm, transfer.sim-to-real, agent.episodic-memory, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, ablation.frozen-policy, evalcoverage.multi-task-evaluation]
  - label: "Native MuJoCo rendering during baseline exploration"
    source: "§5.3, Appendix A"
    tags: [methodrole.baseline, sim.mujoco, evalenv.simulation, family.vlm, agent.episodic-memory, collectionmethod.policy-rollouts, task.grasping]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Real robot with the record from native physics rendering"
    source: "Table 2, Appendix A"
    tags: [methodrole.baseline, family.vlm, transfer.sim-to-real, agent.episodic-memory, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, ablation.frozen-policy, evalcoverage.multi-task-evaluation]
  - label: "Real robot with prior experience on the same hardware"
    source: "Table 2, Appendix A"
    tags: [methodrole.baseline, family.vlm, agent.episodic-memory, datasource.real-world-data, collectionmethod.policy-rollouts, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, ablation.frozen-policy, evalcoverage.multi-task-evaluation]
figures:
  - image: /paper/p/2612.34071/images/fig3-exploration.png
    alt:
      en: "Scene construction, simulated practice and a real robot acting on live views and a record of previous attempts."
      ko: "실물 장면을 구성하고 simulation에서 연습한 뒤 이전 시도의 기록과 실시간 영상을 함께 쓰는 로봇."
    caption:
      en: "Follow the blue arrow back to the policy after each simulated move. The purple arrow carries the trial record into the real run, where the camera supplies fresh images."
      ko: "파란 화살표를 따라가면 simulation에서 동작할 때마다 영상이 policy로 돌아간다. 보라색 화살표를 따라 실물로 넘어가는 것은 시도 기록이다. 새 영상은 실제 카메라에서 받는다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.34071v1#page=4"
  - image: /paper/p/2612.34071/images/fig4-renderer.png
    alt:
      en: "The video transformer combines proxy motion and noisy target latents with a fixed reference and three levels of recent history."
      ko: "Video transformer가 proxy의 움직임과 noisy target latent에 고정된 첫 프레임과 세 단계의 영상 이력을 결합하는 구조."
    caption:
      en: "Only the lower blue box receives the dashed arrow from the generated latent. As earlier frames drop out, the purple box keeps the original colors and textures available."
      ko: "생성한 latent에서 출발하는 점선은 오른쪽 아래 파란 상자로만 이어진다. 오래된 프레임이 빠진 뒤에도 위쪽 보라색 상자에서 처음의 색과 질감을 참조할 수 있다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.34071v1#page=5"
  - image: /paper/p/2612.34071/images/fig8-box-and-towel.png
    alt:
      en: "Paired real runs of wiping a spill and pushing a box into a gap, with external views and wrist insets."
      ko: "수건으로 닦기와 틈에 상자 밀어 넣기를 실물에서 두 번씩 실행한 외부 시점 영상과 손목 카메라 확대 화면."
    caption:
      en: "Compare the two box positions at 145 s. At 210 s the gripper is still over the boxes in the upper row and has withdrawn in the lower one. These timestamps measure elapsed video time."
      ko: "145초에 상자가 놓인 위치를 두 행에서 비교해 보자. 210초에 위쪽 gripper는 상자 위에 있고 아래쪽 팔은 이미 물러났다. 그림의 시간은 영상 시작부터 흐른 시간이다."
    locator: "Fig. 8"
    source: "https://arxiv.org/pdf/2612.34071v1#page=8"
---

## At a Glance

- **Problem.** A simulated push can make two rigid boxes appear to merge. An agent that trusts the video may abandon a useful approach.
- **Contribution.** CoSiT lets a fixed agent practice in a replica of the workspace and consult its own attempts when it sees the real table.
- **Novelty.** A physics engine determines how objects move. A video renderer turns that motion into three camera views. The agent keeps a record of successful strategies, failures and recoveries across attempts.
- **Evidence.** Across four physical tasks, the record reduced the total from 121 action segments to 46 and active execution time from 1,029.2 to 621.1 seconds.
- **Limitation.** Each task and condition had one deployment. The runs tell us how much work those attempts took. The probability of success on a fresh attempt remains unknown.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What survives a reset?

In the lower half of [Fig. 8](https://arxiv.org/pdf/2612.34071v1#page=8), a black box sits off to one side of a gap. At 145 seconds the loose box in the upper row is still angled away from the gap. In the lower row the box already extends into the gap. The same agent controls the arm in both runs. What could it have carried from practice to the second run that would still be useful after the boxes moved?

Consider what the agent would see if two boxes touched and then appeared to bend into one another. The authors actually observed bent or merged boxes during exploration in Ctrl-World. In GigaWorld, the scene drifted and box identities changed. A record of that push could teach the agent to avoid contact, even though the rendering was at fault. [Appendix A](https://arxiv.org/pdf/2612.34071v1#page=14) offers this as a possible explanation for extra checks on hardware. It does not trace an individual correction to a specific simulated failure.

### From a push to the next decision

1. **Build the scene.** A vision-language model (VLM) writes code to import the robot description, place simple shapes at estimated poses and assign physical parameters. With one image, friction and mass remain estimates. Given a video and matching robot and gripper trajectories, the agent can replay the same motion, compare object displacement or deformation and adjust initial poses and parameters. It tests changes on short clips and checks the full sequence before fixing the models for exploration. [§4.1, Eq. 2](https://arxiv.org/pdf/2612.34071v1#page=4)
2. **Try a move.** The experimenters vary starting poses and robot configurations. An image generator turns the initial views of each layout into an appearance reference. The policy takes the instruction, current observations and trial record and chooses one action segment. A physics engine computes the contact and resulting box motion. The resulting **proxy video** depicts the arm and moving objects in simple materials from two external cameras and one wrist camera.
3. **Read the outcome.** The renderer makes the three views look like camera images. The agent receives the result after the segment and adds the action and observed outcome to its record. It can now choose another move based on where the box ended up. Between attempts CoSiT resets the physical scene and the renderer’s video history but keeps the agent’s record of actions and outcomes. [§4.3, Eq. 5](https://arxiv.org/pdf/2612.34071v1#page=5)
4. **Act on the table.** The record initializes the same policy on hardware. Each decision now uses live RGB images and robot feedback. After each move the agent adds the action and its observed outcome to the record. By 210 seconds of video the arm with the record has withdrawn. The other arm is still moving the box and finishes by the 330-second frame. The paper leaves the exact eight commands, record format and automatic stopping rule unspecified. [Eq. 6](https://arxiv.org/pdf/2612.34071v1#page=5) · [Fig. 8](https://arxiv.org/pdf/2612.34071v1#page=8)

### How the renderer learns what to show

To train on a missed grasp, the authors need a simulated image of the same miss. Replaying the robot commands through imperfect physics might produce a successful lift. Instead, they animate a Franka model in Blender using measured joint and gripper states from DROID and animate objects from estimated poses and deformations in the recordings. During a hold they can constrain the object relative to the gripper. This procedure supplies a known motion for training. During exploration the physics engine has to compute the consequences of a new action. [§3](https://arxiv.org/pdf/2612.34071v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.34071v1#page=18)

A VLM reviewer guided by human examples checks the time of each visible event, the object’s position relative to the fingers and how that offset changes over 0.2 seconds during a hold. A reconstructed lift after a real miss disqualifies the pair. A faithful miss stays. Of 3,944 paired episodes, 1,140 show incomplete real tasks. The authors reserve 41 entire scene groups for testing, leaving 3,753 episodes from 778 groups for training. [Appendix E](https://arxiv.org/pdf/2612.34071v1#page=18)

{% assign renderer = page.figures[1] %}{% include paper-figure.html figure=renderer lang="en" %}

For each 33-frame window the authors place the two external views and then the wrist view side by side. A pretrained variational autoencoder compresses the proxy and the corresponding real video into latent representations. At each denoising step the video transformer receives the clean proxy concatenated along the channel axis with a noisy real target. Starting from the same pretrained backbone as GigaWorld, the authors train the renderer with an empty text prompt. [§4.2](https://arxiv.org/pdf/2612.34071v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.34071v1#page=6)

For target latent z and Gaussian noise ε, flow matching mixes them as (1 − τ)z + τε, with one noise level τ for the window. The loss is the mean squared error between predicted velocity and ε − z. At inference the model decodes the generated window and keeps the latest latent frame at fine resolution, the previous two at medium resolution and the preceding sixteen at coarse resolution. A separate first frame, doubled in each spatial dimension before encoding, stays fixed so the original colors remain available as older frames disappear. [Fig. 4, Eqs. 3–4](https://arxiv.org/pdf/2612.34071v1#page=5)

## Evidence

### What changes when the renderer can see the object?

The offline test uses 191 held-out DROID episodes and weights the three views equally. LPIPS measures perceptual distance to the recorded frame, so lower is better. In a single window the model receives recorded visual history. In an autoregressive rollout it starts with the first observation and relies on its own predictions thereafter. The latter test exposes errors that persist into later windows. [Appendix B](https://arxiv.org/pdf/2612.34071v1#page=15)

| Offline comparison | Visual history | Reference LPIPS | CoSiT LPIPS | Source |
| --- | --- | --- | --- | --- |
| Proxy ablation | Recorded | Robot-only 0.1022 | White 0.0945, RGB 0.0916 | [Table 3](https://arxiv.org/pdf/2612.34071v1#page=9) |
| Proxy ablation | Generated | Robot-only 0.1861 | White 0.1747, RGB 0.1698 | [Table 4](https://arxiv.org/pdf/2612.34071v1#page=17) |
| Full models | Generated | GigaWorld 0.2012 | 0.1622 | [Table 1](https://arxiv.org/pdf/2612.34071v1#page=7) |

Only the proxy changes within the ablation. White gives every surface the same material yet shows whether the cube landed in the bowl. Robot-only removes both objects and background. The benefit therefore survives the loss of object colors, though the comparison cannot separate motion from the extra scene geometry. With RGB, LPIPS falls by 10.4% in a single window and 8.8% over a rollout. These scores measure how faithfully the model renders a supplied interaction. The reconstruction already contains the observed object motion. [Fig. 11 and Table 4](https://arxiv.org/pdf/2612.34071v1#page=17)

In the separate model comparison, CoSiT leads GigaWorld, Ctrl-World, Wan2.2 and Cosmos on all six rollout metrics. For a single window, Ctrl-World leads on video feature similarity and Cosmos on robot trajectory accuracy. Look at the switch in [Fig. 10](https://arxiv.org/pdf/2612.34071v1#page=16). Only CoSiT shows the room going dark. A plausible arm trajectory can still leave the agent with the wrong answer about the light. [Table 1](https://arxiv.org/pdf/2612.34071v1#page=7)

### What changed on hardware?

[Table 2](https://arxiv.org/pdf/2612.34071v1#page=8) varies the source of prior experience for a fixed policy on four tasks designed by the authors. Each cell below reports completed arm moves and gripper actions combined, followed by seconds of active execution. There is one run per cell. The paper identifies the Franka model in the DROID reconstruction and leaves the exact deployment arm and gripper models unspecified.

| Real task | No record | GigaWorld | Native MuJoCo | CoSiT | Real experience |
| --- | --- | --- | --- | --- | --- |
| Wipe spill | 61 / 453.1 | 58 / 295.6 | 134 / 472.0 | 15 / 302.0 | 9 / 43.3 |
| Place raccoon on mat | 15 / 132.8 | 52 / 408.8 | 22 / 91.2 | 8 / 58.2 | 11 / 50.8 |
| Push box into gap | 24 / 270.2 | 22 / 535.5 | 390 / 988.7, unfinished | 8 / 170.8 | 5 / 74.8 |
| Stand bottle upright | 21 / 173.1 | 66 / 272.3 | 39 / 183.9 | 15 / 90.1 | 7 / 34.0 |

{% assign box = page.figures[2] %}{% include paper-figure.html figure=box lang="en" %}

With the CoSiT record, the box run took 170.8 active seconds, down from 270.2 without a record. Figure 8 shows elapsed video time, which explains the different timestamps. With native MuJoCo images during practice, the real attempt ended after 390 segments with the box task unfinished. Even the two cost measures can disagree. On wiping, GigaWorld took 6.4 seconds less than CoSiT despite using 58 segments to CoSiT’s 15.

Across tasks the CoSiT runs used 62.0% fewer segments and 39.7% less active time than the runs without a record. GigaWorld and Ctrl-World records raised the segment total to 198 and 262 respectively. Prior real experience yielded 32 segments and 202.9 seconds. The authors exclude the cost of acquiring that experience and resetting the table by hand. Total preparation and deployment costs remain open. [§5.3](https://arxiv.org/pdf/2612.34071v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.34071v1#page=14)

## Further Analysis

For a robot that learns from practice, I would keep the simulated object trajectory alongside the video so a failed push can be checked against what the engine computed.

**Limitation (authors).** Estimated physical parameters can make the box move incorrectly, and the renderer can misrepresent its state even when the simulation was right. [Appendix F](https://arxiv.org/pdf/2612.34071v1#page=18)

**Proposed check.** Replay identical simulated pushes through native rendering and the CoSiT renderer and measure how often the agent correctly reports that the box entered the gap. Then compare the resulting records over repeated real starts with equal practice budgets, reporting completion frequency and time separately.

### Related Papers

- [ExecWorld traces a failed charger insertion back to the simulated socket geometry.](/paper/p/2612.31059/)
- [Narcissus uses measured joint motion to check why a simulated gripper missed a tile.](/paper/p/2612.26114/)
- [TwinTrial checks whether a generated video preserves the outcome of each real attempt.](/paper/p/2612.26425/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Simulation에서 상자를 밀었더니 단단한 상자 두 개가 서로 합쳐져 보일 수 있다. 영상을 신뢰한 agent는 실물에서는 통할 접근법을 포기할 수 있다.
- **기여.** CoSiT는 실제 작업 공간을 재구성해 같은 agent가 연습하고, 실물 앞에서 자신의 시도 기록을 참조하게 한다.
- **Novelty.** Physics engine이 물체의 움직임을 계산하면 video renderer가 그 움직임을 세 카메라 시점에서 보여준다. 시도가 끝나도 agent는 성공한 전략, 실패한 시도, 복구 방법을 기억한다.
- **검증.** 실물 과제 네 개에서 기록을 주자 action segment 합계가 121회에서 46회로, active execution time 합계가 1,029.2초에서 621.1초로 줄었다.
- **한계.** 과제별로 각 조건을 한 번씩 실행했다. 각 시도에 동작과 시간이 얼마나 들었는지 알 수 있다. 새로 시도했을 때의 성공 확률은 아직 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 장면을 초기화해도 무엇이 남을까?

[Fig. 8](https://arxiv.org/pdf/2612.34071v1#page=8) 아래쪽을 보면 검은 상자 하나가 다른 상자들 사이의 틈에서 옆으로 비켜나 있다. 영상 시작 후 145초가 지났을 때 위쪽 행에서는 상자가 여전히 틈과 비스듬한 각도를 이룬다. 아래쪽 행에서는 상자가 이미 틈 안으로 들어가고 있다. 두 번 모두 같은 agent가 팔을 움직였다. 연습할 때와 지금 상자 위치가 달라도 두 번째 실행에서 활용할 수 있는 정보는 무엇일까?

상자를 밀다가 이웃 상자에 닿는 순간 두 상자가 휘면서 한 덩어리처럼 보였다고 해 보자. 실제로 저자들은 Ctrl-World에서 연습할 때 단단한 상자가 휘거나 합쳐지는 현상을 관찰했다. GigaWorld에서는 장면이 조금씩 달라지고 같은 상자가 다른 물체로 바뀌기도 했다. 영상 생성 과정에서 생긴 오류가 시도 기록에 남으면 agent는 상자끼리 닿는 동작을 피하려 들 수 있다. 저자들은 실물에서 정렬을 여러 번 확인한 이유로 이 가능성을 제시한다. 특정 연습의 오류가 실물에서 어느 동작을 추가하게 했는지까지는 추적하지 않았다. [Appendix A](https://arxiv.org/pdf/2612.34071v1#page=14)

### 상자를 한 번 밀고 다음 동작을 고르기까지

1. **장면을 만든다.** Vision-language model(VLM)이 로봇의 구조를 기술한 URDF 파일을 읽고, 추정한 위치와 방향에 단순한 도형을 놓고, 물리 파라미터를 설정하는 코드를 쓴다. 사진 한 장만 있다면 마찰과 질량은 처음 추정한 값으로 남는다. 영상과 그때의 로봇·gripper trajectory가 있다면 같은 동작을 재생한 뒤 물체가 이동한 거리나 변형을 원본과 대조할 수 있다. 이때 초기 자세와 물리 파라미터를 조정하고 짧은 구간부터 시험한다. 전체 영상에 대해서도 확인한 뒤에는 물체 모델과 물리 파라미터를 고정하고 연습에 들어간다. [§4.1, 식 2](https://arxiv.org/pdf/2612.34071v1#page=4)
2. **동작을 시도한다.** 물체의 초기 위치와 방향, 로봇의 시작 자세를 바꿔 여러 배치를 만든다. 각 배치에서 처음 보이는 모습을 image generator로 그려 영상의 외관을 맞출 기준으로 쓴다. Policy는 과제 지시, 현재 관측, 지금까지의 기록을 보고 action segment 하나를 고른다. Physics engine이 접촉에 따라 상자가 어떻게 움직이는지 계산한다. 외부 카메라 두 대와 손목 카메라 한 대의 시점에서 팔과 물체의 움직임을 단순한 재질로 그린 영상이 **proxy video**다.
3. **결과를 읽는다.** Renderer가 세 시점의 proxy를 실제 카메라로 찍은 듯한 영상으로 바꾼다. 동작이 끝나면 agent가 그 영상을 받아 방금 한 동작과 관찰한 결과를 기록에 추가한다. 그러고 나면 상자가 어디까지 움직였는지 보고 다음 동작을 고를 수 있다. 시도 사이에 CoSiT는 물리 장면과 renderer의 영상 이력을 초기화하되 agent가 기록한 동작과 결과는 남긴다. [§4.3, 식 5](https://arxiv.org/pdf/2612.34071v1#page=5)
4. **실제 탁자에서 실행한다.** 연습 기록이 같은 policy의 첫 context가 된다. 이제 동작을 고를 때마다 실제 카메라에서 받은 RGB 영상과 로봇 feedback을 참고하고, 동작이 끝나면 그 동작과 새 관측을 기록에 보탠다. 영상에서 210초가 됐을 때 기록을 받은 팔은 이미 물러났다. 기록 없이 시작한 팔은 여전히 상자를 움직이고 있고, 330초 프레임에서는 작업을 끝냈다. 논문은 여덟 번의 명령 전문이나 기록 양식, 자동 종료 조건을 구체적으로 밝히지 않았다. [식 6](https://arxiv.org/pdf/2612.34071v1#page=5) · [Fig. 8](https://arxiv.org/pdf/2612.34071v1#page=8)

### Renderer가 접촉 결과를 그리는 법을 배우는 과정

물체를 헛잡은 영상을 학습에 쓰려면 짝이 되는 simulation 영상에서도 헛잡아야 한다. 로봇 명령만 똑같이 보내면 물리 모델의 오차 때문에 이번에는 물체가 딸려 올라올 수 있다. 저자들은 DROID에서 측정한 관절 위치와 gripper 상태를 Blender의 Franka 모델에 적용한다. 물체는 실제 영상에서 추정한 자세와 변형을 시간 순서대로 재현한다. 물체를 쥐고 있던 동안에는 gripper에 대한 상대 위치를 유지하도록 제약을 걸 수도 있다. 이렇게 학습용 영상을 만들 때는 이미 관찰한 움직임을 재현한다. Agent가 새 동작을 시험할 때에는 physics engine이 그 결과를 직접 계산해야 한다. [§3](https://arxiv.org/pdf/2612.34071v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.34071v1#page=18)

사람이 검수한 예시를 참고하는 VLM은 영상에서 확인할 수 있는 사건이 언제 일어났는지, 손가락에 비해 물체가 어디 있는지, 잡고 있는 동안 그 상대 위치가 0.2초 사이에 얼마나 변했는지 비교한다. 실물에서 헛잡았는데 재구성 영상에서 물체가 들렸다면 그 쌍은 제외한다. 양쪽에서 똑같이 헛잡았다면 학습 자료로 쓸 수 있다. 최종 3,944개 episode 중 실제 과제를 끝내지 못한 사례가 1,140개다. 장면이 겹치지 않도록 41개 scene group 전체를 평가용으로 빼고 778개 group의 3,753개 episode를 학습에 썼다. [Appendix E](https://arxiv.org/pdf/2612.34071v1#page=18)

{% assign renderer = page.figures[1] %}{% include paper-figure.html figure=renderer lang="ko" %}

33프레임씩 영상을 처리할 때 외부 시점 두 개와 손목 시점 하나를 이 순서대로 가로로 이어 붙인다. 사전 학습한 variational autoencoder가 proxy와 그에 대응하는 실제 영상을 각각 압축한 표현인 latent로 바꾼다. 매 denoising step에서 깨끗한 proxy latent와 잡음을 더한 실제 영상의 latent를 채널 방향으로 이어 video transformer에 넣는다. GigaWorld와 같은 사전 학습 backbone에서 시작해 text prompt를 비운 채 renderer를 학습한다. [§4.2](https://arxiv.org/pdf/2612.34071v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.34071v1#page=6)

Flow matching에서는 실제 영상의 latent z와 Gaussian noise ε를 (1 − τ)z + τε로 섞는다. 같은 구간의 모든 프레임에 동일한 잡음 수준 τ를 적용한다. 모델이 예측한 속도와 목표값 ε − z 사이의 평균제곱오차가 loss다. Inference에서는 생성한 구간을 영상으로 복원하고 다음 구간을 위해 latent를 보관한다. 가장 최근 한 프레임은 촘촘하게, 그 앞 두 프레임은 중간 해상도로, 더 앞의 열여섯 프레임은 성기게 압축한다. 이와 별개로 첫 프레임은 각 시점의 가로·세로 크기를 두 배씩 키워 인코딩한 뒤 고정한다. 오래된 영상이 이력에서 사라져도 처음의 색과 질감을 참조할 수 있다. [Fig. 4, 식 3–4](https://arxiv.org/pdf/2612.34071v1#page=5)

## 검증 결과

### Renderer가 물체를 볼 수 있으면 무엇이 달라질까?

Offline 평가는 따로 떼어 둔 DROID episode 191개에서 세 시점에 같은 가중치를 준다. LPIPS는 생성 프레임과 원본 프레임 사이의 지각적 거리를 재므로 작을수록 좋다. Single-window 평가에서는 직전까지의 실제 영상을 보고 한 구간을 예측한다. Autoregressive rollout에서는 첫 관측 이후 모델이 앞서 생성한 영상을 이력으로 쓴다. 앞 구간의 오류가 다음 구간에 미치는 영향은 후자에서 볼 수 있다. [Appendix B](https://arxiv.org/pdf/2612.34071v1#page=15)

| Offline 비교 | 이전 영상 | 기준 LPIPS | CoSiT LPIPS | 근거 |
| --- | --- | --- | --- | --- |
| Proxy ablation | 원본 | Robot-only 0.1022 | White 0.0945, RGB 0.0916 | [Table 3](https://arxiv.org/pdf/2612.34071v1#page=9) |
| Proxy ablation | 모델 생성 | Robot-only 0.1861 | White 0.1747, RGB 0.1698 | [Table 4](https://arxiv.org/pdf/2612.34071v1#page=17) |
| 모델 간 비교 | 모델 생성 | GigaWorld 0.2012 | 0.1622 | [Table 1](https://arxiv.org/pdf/2612.34071v1#page=7) |

Ablation에서는 renderer에 주는 proxy만 바꾼다. White는 모든 표면을 같은 재질로 그려도 그릇에 정육면체가 들어갔는지 보여준다. Robot-only에서는 물체와 배경이 모두 빠진다. 물체 고유의 색이 없어도 효과가 남지만, 물체의 움직임과 장면의 기하 정보가 각각 얼마나 기여했는지 이 비교로는 분리하기 어렵다. RGB를 주면 LPIPS가 단일 구간에서 10.4%, 전체 rollout에서 8.8% 낮아진다. 이 수치는 이미 주어진 상호작용을 영상에 얼마나 충실하게 옮겼는지 평가한다. 재구성한 proxy에 실제로 관찰한 물체의 움직임이 이미 들어 있기 때문이다. [Fig. 11, Table 4](https://arxiv.org/pdf/2612.34071v1#page=17)

별도로 실시한 모델 간 비교에서 CoSiT는 전체 rollout의 여섯 지표 모두 GigaWorld, Ctrl-World, Wan2.2, Cosmos를 앞섰다. 한 구간만 예측할 때는 영상 특징의 유사도에서 Ctrl-World가, 로봇 trajectory의 정확도에서 Cosmos가 가장 높았다. [Fig. 10](https://arxiv.org/pdf/2612.34071v1#page=16)의 전등 스위치를 보면 방이 어두워지는 결과까지 재현한 모델은 CoSiT뿐이다. 팔이 그럴듯하게 움직여도 불이 꺼졌는지에 대해 agent가 잘못된 답을 얻을 수 있다. [Table 1](https://arxiv.org/pdf/2612.34071v1#page=7)

### 실제 로봇에서는 무엇이 달라졌을까?

[Table 2](https://arxiv.org/pdf/2612.34071v1#page=8)에서는 저자가 설계한 네 과제에 같은 policy를 쓰면서 사전 경험의 출처를 바꿨다. 아래 각 칸의 앞 숫자는 완료한 팔 이동과 gripper 동작 횟수의 합이고 뒤 숫자는 실제 동작에 쓴 시간(초)이다. 한 칸에 실물 실행이 한 번씩 들어간다. 논문이 Franka라고 밝힌 부분은 DROID를 재구성한 모델이다. 네 과제에 배치한 실물 팔과 gripper의 구체적인 기종은 밝히지 않았다.

| 실물 과제 | 기록 없음 | GigaWorld | MuJoCo 기본 영상 | CoSiT | 실물 경험 |
| --- | --- | --- | --- | --- | --- |
| 수건으로 닦기 | 61 / 453.1 | 58 / 295.6 | 134 / 472.0 | 15 / 302.0 | 9 / 43.3 |
| 너구리를 매트에 놓기 | 15 / 132.8 | 52 / 408.8 | 22 / 91.2 | 8 / 58.2 | 11 / 50.8 |
| 틈에 상자 밀어 넣기 | 24 / 270.2 | 22 / 535.5 | 390 / 988.7, 미완료 | 8 / 170.8 | 5 / 74.8 |
| 병 세우기 | 21 / 173.1 | 66 / 272.3 | 39 / 183.9 | 15 / 90.1 | 7 / 34.0 |

{% assign box = page.figures[2] %}{% include paper-figure.html figure=box lang="ko" %}

상자 밀기에서 실제 동작에 쓴 시간은 기록이 없을 때 270.2초에서 CoSiT 기록을 줬을 때 170.8초로 줄었다. Fig. 8은 영상 시작부터 흐른 시간을 표시하므로 이 수치와 다르다. MuJoCo 기본 영상을 보며 연습한 경우에는 실물에서 390회 동작한 뒤에도 상자를 틈에 넣지 못한 채 끝났다. 동작 수와 시간이 가리키는 순서도 다를 수 있다. 수건으로 닦을 때 GigaWorld는 CoSiT의 15회보다 많은 58회를 움직이고도 6.4초 빨랐다.

네 과제를 합산하면 기록이 없는 조건에 비해 CoSiT의 동작 수는 62.0%, 실제 동작 시간은 39.7% 줄었다. GigaWorld와 Ctrl-World에서 연습한 기록을 주면 동작 수가 각각 198회와 262회로 늘었다. 앞서 같은 환경에서 실물로 연습한 기록을 쓴 경우에는 32회와 202.9초였다. 저자들은 실물 경험을 얻고 매번 사람이 탁자를 원상 복구하는 데 든 비용을 이 시간에서 제외했다. 준비부터 실행까지 총비용을 비교하려면 이 부분도 측정해야 한다. [§5.3](https://arxiv.org/pdf/2612.34071v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.34071v1#page=14)

## 추가 분석

필자라면 연습 중에 물체가 움직인 trajectory를 영상과 함께 보관해 상자를 미는 데 실패한 것처럼 보일 때 physics engine이 계산한 결과와 대조하겠다.

**한계(저자).** 물리 파라미터를 잘못 추정하면 상자의 움직임이 틀릴 수 있고, 움직임을 맞게 계산했어도 renderer가 물체의 상태를 잘못 그릴 수 있다. [Appendix F](https://arxiv.org/pdf/2612.34071v1#page=18)

**확인 제안.** 같은 상자 밀기 trajectory를 기본 renderer와 CoSiT renderer로 각각 재생해 agent가 상자의 진입 여부를 얼마나 정확히 판별하는지 측정한다. 이어서 연습 예산을 맞춘 두 기록으로 실물에서 같은 초기 조건을 여러 번 재현하고 완료 비율과 소요 시간을 따로 비교한다.

### 관련 논문

- [ExecWorld가 충전기 삽입 실패를 시뮬레이션 속 콘센트 형상까지 거슬러 추적한 과정](/paper/p/2612.31059/)
- [Narcissus가 관절 실측값으로 가상 gripper가 타일을 놓친 이유를 점검한 방법](/paper/p/2612.26114/)
- [TwinTrial이 생성 영상에서 실물의 성공과 실패가 보존됐는지 시도마다 대조한 방법](/paper/p/2612.26425/)
