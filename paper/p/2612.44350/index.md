---
layout: paper-brief
nav_exclude: true
section: paper
title: "XMan-VLA: Training and Execution Recipes for Everyday Humanoid Manipulation"
description: "XMan-VLA retrieved 98 of 100 drinks in X-sim with ground-truth boxes. What did the separate 98% fulfillment rate at real kiosks count when the robot retried?"
paper_id: arxiv:2612.44350
permalink: /paper/p/2612.44350/
comment_id: paper-2612.44350
date: 2027-01-01
published_on: 2026-12-28
language: en
comments: true
authors: ["Guodong Zhang", "Fangyu Sun", "Ao Shen", "Tengyu Hou", "Zhongyuan Liu", "Zhengyuan Xie", "Yilong Chen", "Haonan Li", "Yeyan Zhang", "Siyuan He", "Shoujing Zhu", "Zhihui Peng", "Chengcheng Xu"]
affiliations: ["AGIBOT X-Lab", "Shanghai Jiao Tong University", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO, cs.AI) · AGIBOT X-Lab technical report"
paper_version: v2
paper_url: https://arxiv.org/abs/2612.44350v2
aliases: ["XMan-VLA", "AgiBot Lingxi X2 ultra", "X-sim", "omniPicker", "LingBot-VLA 2.0", "Observation-aligned RTC", "DAgger", "RL Token", "Depth Anything 3"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44350v2
  - label: Project
    url: https://xman-vla.github.io/
summary: "XMan-VLA retrieved 98 of 100 drinks in simulation with the target marked. At kiosks the robot found products online and fulfilled 98% of more than 10,000 orders without operator intervention, counting automatic retries within each order."
summary_ko: "XMan-VLA는 정답 위치를 표시한 시뮬레이션 100회 중 98회에 주문한 병을 꺼냈다. 매장에서는 로봇이 직접 상품을 찾아 1만 건이 넘는 주문 중 98%를 운영자 개입 없이 처리했고, 자동 재시도는 같은 주문에 포함했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.system, artifact.policy, artifact.training-recipe, goal.success-improvement, goal.control-responsiveness]
featured_tags: [embodiment.humanoid, lineage.pi0-5-based, execution.asynchronous-inference, agent.failure-recovery, metric.real-robot-success-rate]
conditions:
  - label: "Stage I · π₀.₅ motion alignment on 300 h of retargeted human, Unitree G1 and simulated X2 motion"
    source: "§4.2, Fig. 3, Table 4, Figs. 9–10 and Appendices D.1–D.2, pp. 4–6, 20–22"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, objective.velocity-prediction, learning.supervised-learning, trainstage.fine-tuning, transfer.cross-embodiment-transfer, embodiment.humanoid, datasource.simulation-data, datasource.synthetic-data, collectionmethod.motion-capture, sim.mujoco, resourcerole.training-source, dataunit.trajectory, annotation.language-instruction, annotation.action-label, modality.language, modality.proprioception, action.joint-position, action.gripper-command, execution.action-chunking, repro.hyperparameters]
  - label: "Stage II · full π₀.₅ fine-tuning on 30 h of X2 demonstrations, target attention and kinematics"
    source: "§4.3, Fig. 4, Tables 3–5, 7 and Figs. 10–12, pp. 6–8, 19–20, 22–23, 25"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, backbone.transformer, objective.velocity-prediction, fusion.token-injection, fusion.gating, learning.imitation-learning, learning.supervised-learning, trainstage.fine-tuning, adapt.full-fine-tuning, adapt.input-extension, adapt.module-addition, datasource.robot-demonstrations, datasource.real-world-data, resourcerole.fine-tuning-source, dataunit.trajectory, annotation.language-instruction, annotation.action-label, dataquality.missingness, modality.language, cameraview.multi-view, embodiment.humanoid, armcount.bimanual, task.grasping, action.joint-position, action.gripper-command, execution.action-chunking, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [modality.depth, cameraview.head-camera, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "SKU matcher · DINOv3 ViT-L/16 on product images, then adapter only on 220 X2 crops"
    source: "§4.3.1, Appendix D.3.2 and Fig. 13, pp. 6, 24"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.adapter-tuning, fusion.residual-adapter, learning.supervised-learning, objective.contrastive-learning, trainstage.fine-tuning, taskgen.retrieval, datasource.real-world-data, dataunit.frame, resourcerole.fine-tuning-source]
  - label: "Stage III · 20 h of DAgger rollouts yield about 10 h of expert corrections for VLA updates"
    source: "§4.4.2, Fig. 5 and Appendices D.1, D.4.2–D.4.3, pp. 8–9, 20, 26"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, learning.imitation-learning, trainstage.post-training, adapt.full-fine-tuning, datasource.robot-demonstrations, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.action-label, resourcerole.fine-tuning-source, agent.failure-recovery, execution.closed-loop, stage.data-collection]
  - label: "Stage III · RLT grasp actor and twin critics with frozen VLA features and executed commands"
    source: "§4.4.3, Eq. 12, Fig. 5 and Appendix D.4.4, pp. 8–9, 26"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, trainstage.post-training, role.critic, role.controller, task.grasping, execution.action-chunking, execution.closed-loop, modality.proprioception, collectionmethod.policy-rollouts]
  - label: "X-sim · π₀.₅ direct fine-tuning on X2 demonstrations, 100 retrieval trials"
    source: "§5.1, Tables 1–2 A0 and Appendix C, pp. 10, 12–13, 19–20"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, learning.imitation-learning, trainstage.fine-tuning, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.single-task-evaluation, metric.success-rate, metric.cycle-time]
  - label: "X-sim · XMan-VLA with π₀.₅ and ground-truth boxes, 100 drink retrieval trials"
    source: "§§5.1–5.2, Fig. 7, Table 1 A3 and Appendices A–C, pp. 10–12, 18–20"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, learning.imitation-learning, learning.online-rl, agent.failure-recovery, agent.replanning, evalenv.simulation, sim.mujoco, embodiment.humanoid, armcount.bimanual, morphology.two-finger, task.grasping, object.rigid-object, scenario.multi-stage, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, control.position-control, execution.action-chunking, execution.closed-loop, execution.asynchronous-inference, execution.receding-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.single-task-evaluation, metric.success-rate, metric.cycle-time, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [origin.privileged, use.policy-input]
  - label: "X-sim · π₀.₅ motion, masking, attention, depth and kinematic ablations, 100 trials per condition"
    source: "§5.2, Fig. 7 and Table 1 A1–A2, B–C, pp. 11–12"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, probe.controlled-ablation, probe.oracle-removal, dataquality.missingness, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim · π₀.₅ timing, recovery, DAgger and RLT comparisons, 100 trials per condition"
    source: "§5.2, Table 1 D including G0 and G1, pp. 11–12"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, probe.controlled-ablation, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim · GR00T N1.7 direct fine-tuning, 100 drink retrieval trials"
    source: "§5.3, Table 2 A0, p. 13"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.fine-tuning, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim · XMan-VLA with GR00T N1.7, 100 drink retrieval trials per stage"
    source: "§5.3, Table 2 A1–A3, p. 13"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, trainstage.fine-tuning, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim · LingBot-VLA 2.0 direct fine-tuning, 100 drink retrieval trials"
    source: "§5.3, Table 2 A0, p. 13"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim · XMan-VLA with LingBot-VLA 2.0, 100 drink retrieval trials per stage"
    source: "§5.3, Table 2 A1–A3, p. 13"
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, trainstage.fine-tuning, evalenv.simulation, sim.mujoco, embodiment.humanoid, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "X-sim calibration · recorded X2 commands in six open-loop replays"
    source: "§5.1, Figs. 6 and 8, Appendix A.3, pp. 10, 18"
    tags: [evalenv.simulation, sim.mujoco, embodiment.humanoid, transfer.real-to-sim, dataquality.calibration, execution.open-loop, protocol.offline-evaluation, datasource.real-world-data, task.grasping, action.joint-position, action.gripper-command]
  - label: "Offline SKU matching · public-data baseline and full references, separate paired comparisons"
    source: "Appendix D.3.2, Table 6, pp. 24–25"
    tags: [methodrole.baseline, modelname.dinov3, family.vision-encoder, taskgen.retrieval, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, exposure.held-out, stage.offline-assessment]
  - label: "Offline SKU matching · robot adaptation or upper-half views, 8,425 fixed proposals"
    source: "Appendix D.3.2, Table 6, pp. 24–25"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder, taskgen.retrieval, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, exposure.held-out, stage.offline-assessment]
  - label: "Offline hand pose · reference policy on recorded Shanghai and Chengdu warehouse data"
    source: "Table 8, pp. 25–26"
    tags: [methodrole.baseline, evalenv.offline-replay, datasource.real-world-data, execution.open-loop, protocol.open-loop-prediction, protocol.offline-evaluation, metric.pose-error]
  - label: "Offline hand pose · nine kinematic inputs and Jacobian loss on the same recordings"
    source: "Tables 7–8, pp. 25–26"
    tags: [methodrole.proposed-method, family.vla, evalenv.offline-replay, datasource.real-world-data, adapt.input-extension, execution.open-loop, protocol.open-loop-prediction, protocol.offline-evaluation, metric.pose-error]
  - label: "Physical AgiBot Lingxi X2 ultra · online product localization and autonomous drink delivery at retail kiosks"
    source: "Fig. 1, §§4.3.1, 4.4 and 5.4, §6 and Appendices B, D.3.2 and D.4, pp. 1, 6, 8–9, 13, 19, 24–26"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, morphology.two-finger, task.grasping, scenario.in-the-wild, scenario.multi-stage, modality.language, cameraview.multi-view, inference.multi-step, agent.failure-recovery, agent.replanning, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, execution.receding-horizon, execution.event-triggered-control, role.controller, control.position-control, action.joint-position, action.gripper-command, alignment.time-synchronized, protocol.closed-loop-rollout, metric.policy-frequency, metric.latency, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [modality.depth, cameraview.head-camera, origin.estimated, use.policy-input]
figures:
  - image: /paper/p/2612.44350/images/fig2-three-stages.png
    alt:
      en: "Three panels show human motion retargeted to X2, a marked bottle and a control loop with a barrier contact."
      ko: "세 패널에 X2로 옮긴 사람 동작, 선반의 병에 표시한 영역, 턱에 걸렸을 때의 제어 과정이 보인다."
    caption:
      en: "Read left to right. The first stage learns how X2 moves before any kiosk images enter training. The middle panel adds the product and its surroundings. The last panel shows how a failed reach can inform the next one."
      ko: "왼쪽에서 먼저 X2가 움직이는 법을 익힌다. 가운데 단계에서 매장 영상과 찾을 상품이 등장한다. 오른쪽은 손이 걸렸을 때 그 경험을 다음 동작에 반영하는 과정이다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.44350v2#page=2
  - image: /paper/p/2612.44350/images/fig4-bottle-supervision.png
    alt:
      en: "A box on a Perrier bottle, a depth feature path and three losses around the action expert."
      ko: "Perrier 병의 box와 depth feature가 action expert에 도달하는 경로와 세 가지 loss."
    caption:
      en: "Follow the head image along two paths. One carries the marked product into the vision encoder. The other supplies depth features directly to the action expert. The upper interface on the right controls the 19 coordinates used for drinks."
      ko: "머리 영상에서 출발하는 두 화살표를 따라가자. 상품을 표시한 영상은 vision encoder로, depth feature는 action expert로 들어간다. 음료를 꺼낼 때는 오른쪽 위의 19차원 출력을 쓴다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.44350v2#page=6
  - image: /paper/p/2612.44350/images/fig5-rtc-monitor.png
    alt:
      en: "Submitted and reserved commands precede new targets. The lower rows separate expert demonstrations from reinforcement learning."
      ko: "이미 보낸 명령과 예약한 명령 뒤로 새 목표가 붙는다. 아래에는 전문가 시연과 reinforcement learning 경로가 나뉘어 있다."
    caption:
      en: "The top left marks when a new action can first take effect. On the right, contact can interrupt the plan. The two rows below show which observations update the VLA and which train the grasp actor."
      ko: "왼쪽 위에서 새 명령을 처음 쓸 수 있는 시점을, 오른쪽에서 접촉으로 계획을 중단하는 경로를 보자. 아래 두 행은 VLA를 갱신하는 데이터와 grasp actor를 학습하는 데이터를 구분한다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.44350v2#page=8
  - image: /paper/p/2612.44350/images/fig7-selection-retrieval.png
    alt:
      en: "First selection and retrieval diverge during Stage II and converge in Stage III. Mean time drops most at RTC and recovery."
      ko: "Stage II에서 벌어진 첫 선택과 최종 회수의 격차가 Stage III에서 줄고, 평균 시간은 RTC와 recovery를 도입할 때 가장 크게 줄어든다."
    caption:
      en: "At A2 the orange line reaches 90 and the blue line 72. Follow the blue line through 78, 96 and 98 as execution changes. Each point keeps the earlier components. The lower plot averages only successful trials."
      ko: "A2에서 주황색 선은 90, 파란색 선은 72다. 이후 구성 요소를 하나씩 더하면서 파란색 선이 78, 96, 98로 올라간다. 아래 그래프는 각 조건에서 성공한 trial만 평균한다."
    locator: "Fig. 7 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.44350v2#page=11
  - image: /paper/p/2612.44350/images/fig8-replay.png
    alt:
      en: "Head and right wrist views of the rightmost Nongfu Spring bottle in X-sim and on the physical X2."
      ko: "X-sim과 실물 X2의 머리·오른쪽 손목 카메라로 본 맨 오른쪽 Nongfu Spring 병."
    caption:
      en: "Compare the wrist views vertically at each step. The same recorded commands drive the replay of a 550 mL bottle retrieval. This example had the lowest joint and gripper errors of six calibration replays."
      ko: "단계별로 손목 영상을 위아래로 비교하자. 550 mL 병을 꺼낼 때 기록한 명령을 그대로 재생했다. 여섯 번의 calibration replay 중 관절과 gripper 오차가 모두 가장 작았던 사례다."
    locator: "Fig. 8 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.44350v2#page=18
---

## At a Glance

- **Problem.** A humanoid can reach for the right bottle and still catch its gripper on the freezer rail. While the policy processes the last camera image, the arm keeps moving.
- **Contribution.** XMan-VLA teaches a pretrained vision-language-action policy how the AgiBot X2 moves, how to identify the drink and how to resume the order after a blocked reach.
- **Novelty.** The policy learns which image patches and joint targets to use. At execution it plans from the camera timestamp, keeping the commands that the arm must finish before a new plan can take effect.
- **Evidence.** With π₀.₅ in X-sim, direct fine-tuning yielded 40 successful retrievals in 100 trials. The full system reached 98 in 100 with ground-truth boxes. Mean time on successful trials fell from 24.0 to 12.6 seconds.
- **Limitation.** At physical kiosks, the authors report 98% fulfillment across more than 10,000 orders with online detection. An order can include several attempts, so the first-grasp success rate remains unknown.

{% assign stages = page.figures[0] %}{% include paper-figure.html figure=stages lang="en" %}

## Mechanism

### Which bottle should the gripper approach?

Take the request to pick Perrier in Figure 4. From the head camera, the green bottle occupies a narrow strip of a shelf. As the right gripper moves in, its wrist camera gets a much closer view. Now suppose the gripper catches the rail on the way out. What should happen to the commands already waiting to pull the arm back? This example combines the product in Figure 4 with the recovery rule in §4.4. The report illustrates the two separately. [Fig. 4](https://arxiv.org/pdf/2612.44350v2#page=6) · [Recovery example](https://arxiv.org/pdf/2612.44350v2#page=9)

The physical AgiBot Lingxi X2 ultra has an omniPicker gripper on each arm. An external GPU workstation receives one RGB view from the stereo fisheye camera on the head and one from each Gemini 305 wrist camera. Each observation gives the policy three 224 × 224 images, the instruction and the measured robot state. The controller also keeps the last joint target it sent. The listed policy inputs include no tactile array. [Appendix B](https://arxiv.org/pdf/2612.44350v2#page=19)

The order identifies a catalog entry called a **stock-keeping unit (SKU)**. SAM 3.1 gets the broader category, such as bottle, and proposes masks. For each candidate, an adapted DINOv3 encoder compares foreground patches with two registered photos per product, using both whole and upper-half crops. A patch votes by its best cosine match, weighted by foreground coverage. The score gives 75% weight to matching from candidate to reference and 25% to the reverse direction. A candidate gets a box if the requested product ranks first and scores at least 0.4. A tracker updates masks between detections. Several bottles can qualify. [§4.3.1](https://arxiv.org/pdf/2612.44350v2#page=6) · [Eq. 17 and Fig. 13](https://arxiv.org/pdf/2612.44350v2#page=24)

### Learning a reach before seeing a shelf

Before the first drink demonstration, Stage I maps 250 hours of human motion and 30 hours of Unitree G1 motion onto X2 and adds 20 hours of simulated reaches and other movements. These 300 hours contain no kiosk scenes. The model sees a body state and a description of the next 50 frames at 30 Hz. At frame 22 the caption covers frames 23–72, exactly the targets for that example. Raising both arms and then keeping them raised can therefore receive different descriptions even in overlapping windows. [§4.2](https://arxiv.org/pdf/2612.44350v2#page=5) · [Fig. 9](https://arxiv.org/pdf/2612.44350v2#page=21)

Each target has 31 joint angles, two gripper coordinates and six root coordinates. For π₀.₅ the authors mask image tokens, freeze the vision encoder and train the language model and action expert for 150,000 updates. For a clean sequence A and Gaussian noise ε, flow matching mixes them as (1 − τ)A + τε and predicts the velocity ε − A. The model runs twice with the same state, targets, noise, flow time and validity mask. One pass gets the caption and one gets empty text. Alongside the clipped squared velocity error for the caption, a ranking loss favors a lower error with the caption. Its gradient vanishes once the empty-text error exceeds the captioned error by about 2.25 under the default settings. [Eqs. 3–4](https://arxiv.org/pdf/2612.44350v2#page=5) · [Table 4](https://arxiv.org/pdf/2612.44350v2#page=20) · [Eq. 16](https://arxiv.org/pdf/2612.44350v2#page=21)

### What the box and the joint targets teach

{% assign supervision = page.figures[1] %}{% include paper-figure.html figure=supervision lang="en" %}

Stage II uses 30 hours of X2 demonstrations and updates the entire VLA for 70,000 steps. Its **action chunk** now has 50 rows of 19 upper-body targets. Each arm contributes seven joint angles and one gripper target. The waist adds yaw, pitch and roll. Small errors in the same joint can move the gripper different distances as the arm extends. Nine extra tokens describe the two hands and elbows using forward kinematics, the preceding command and measured velocities. Absolute hand poses use the robot base frame, metres and radians. [Tables 3–4](https://arxiv.org/pdf/2612.44350v2#page=19) · [Table 7](https://arxiv.org/pdf/2612.44350v2#page=25)

Three losses train the action expert. For the geometric term the joint error is τ × (predicted velocity − target velocity) in normalized coordinates. The losses have different rules for what counts as a usable label. [Eqs. 5–9](https://arxiv.org/pdf/2612.44350v2#page=6) · [Table 5](https://arxiv.org/pdf/2612.44350v2#page=22) · [Fig. 11](https://arxiv.org/pdf/2612.44350v2#page=23)

| Weight | Training signal | What happens in the bottle example |
| ---: | --- | --- |
| 1 | Action | A missing waist target leaves the arm labels usable. A sudden joint jump at the observation invalidates the chunk for motion losses. A jump in a future frame removes only that step. The first 15 steps get equal weight, then weights decay. |
| 0.3 | Kinematic | At steps with all 19 targets, a normalized Jacobian at the demonstrated pose maps the joint error into 16 hand and elbow errors. A miss that carries the hand past the bottle can cost more than a similar joint error with little effect on the hand. |
| 0.002 | Visual | If any view contains a target patch, all 50 action queries contribute, even padded ones. The loss penalizes low total attention to the requested product across views using the negative log of that probability mass. |

On a 16 × 16 grid, a box must cover at least 15% of a head patch or 50% of a wrist patch. A valid small box that misses the threshold keeps the best-covered patch. In action-expert layers 9–12, auxiliary heads 0 and 1 supply the attention for the visual loss. Heads 2 and 3 get keys and values from 16 depth tokens per layer. A frozen Depth Anything 3 encoder derives them from head RGB. The output projection of the auxiliary path starts at zero, preserving the pretrained attention output at the start of this stage. [§§4.3.1–4.3.3](https://arxiv.org/pdf/2612.44350v2#page=7) · [Appendix D.3.1](https://arxiv.org/pdf/2612.44350v2#page=22)

### Which command can still change?

{% assign rtc = page.figures[2] %}{% include paper-figure.html figure=rtc lang="en" %}

X2 sends targets at 30 Hz and replans every 15 commands. The arms track their targets with proportional and derivative feedback. At the kiosk, observation latency averages about 100–170 ms and inference about 120–170 ms. A queue read only when planning starts would lose the motion during image transfer. In Stage III the authors train **real-time chunking (RTC)** with the first zero to 15 commands fixed and clean. Only the remaining commands receive action and kinematic supervision. At execution the model takes ten denoising steps per prediction to turn noise into the continuation. [§4.4.1](https://arxiv.org/pdf/2612.44350v2#page=8) · [Appendix D.4.1](https://arxiv.org/pdf/2612.44350v2#page=25) · [Table 9](https://arxiv.org/pdf/2612.44350v2#page=26)

In the authors’ timing example the image belongs to command slot 100. Planning starts at 104. The robot has already submitted 100–103 and reserves 104–108 while the model runs. That makes nine fixed commands and puts the first new target at **109**. RTC sizes the reserve from recent latency and queue consumption over five predictions. It checks the reserve when a result arrives and again at handover, rejecting a late or mismatched result. If the timestamp is ambiguous or the log incomplete, it tries a prefix from the current queue. If that also fails, it clears the queue and starts with an empty prefix. [Worked example](https://arxiv.org/pdf/2612.44350v2#page=25) · [Fallback](https://arxiv.org/pdf/2612.44350v2#page=26)

Once the open gripper reaches grasp height, a separate actor supplies every new target until retraction begins. A frozen encoder compresses the VLA visual features into an **RL token**. The actor uses it with proprioception and joint velocity to propose a correction to the VLA chunk. The controller limits the correction and its first two differences and ramps it in and out. During online learning, two critics receive the executed chunk and the number of commands actually used. Successful grasp and extraction provide the terminal reward. The actor trades off predicted return against deviation from the reference while the VLA and token encoder stay frozen. [§4.4.3 and Eq. 12](https://arxiv.org/pdf/2612.44350v2#page=9) · [Appendix D.4.4](https://arxiv.org/pdf/2612.44350v2#page=26)

### What if the gripper catches the rail?

The monitor checks product identity and gripper state and uses joint effort, hand motion and posture to detect contact. At least three pull warnings on the same arm spanning at least half a second trigger a barrier event. Two consecutive checks without a warning reset the count. During autonomous service the controller saves the order prompt and switches to a timed recovery prompt. The switch clears the queue and cancels pending predictions while RTC keeps the last command and restarts with an empty prefix. X2 pauses, opens the gripper if needed and withdraws. When the timer expires the original prompt returns. The next attempt belongs to the same order. [§4.4](https://arxiv.org/pdf/2612.44350v2#page=9) · [Appendix D.4.2](https://arxiv.org/pdf/2612.44350v2#page=26)

During data collection the event instead hands control to a person. A 50-step window starting two slots before the last expert command gets exactly three expert labels. Masking the rest keeps the autonomous continuation out of the correction. Dataset aggregation (DAgger) retains about 10 hours of corrections from 20 hours of rollouts and combines them with the 30 hours of demonstrations. The authors fine-tune the VLA for 10,000 steps per round over three to five rounds. This update happens between rounds. [Appendix D.4.3](https://arxiv.org/pdf/2612.44350v2#page=26)

In X-sim the clock keeps running through the retry and the bottle stays where contact left it. X2 must hold the requested bottle steady for three seconds, retract and maintain the grasp for another second. A separate one-second check requires the entire bottle outside the cabinet, clear of the shelf, touching both fingers and moving at most 0.15 m/s. A violation restarts that check. If the robot cannot finish within 60 seconds of simulated time, the trial fails. [Appendix A](https://arxiv.org/pdf/2612.44350v2#page=18) · [Appendix C](https://arxiv.org/pdf/2612.44350v2#page=19)

## Evidence

### How many correct choices still failed?

The authors built X-sim for this task. A fixed-base X2 faces 21 lanes on three shelves. Spring pushers move the bottles and wire guides deflect on contact. MuJoCo advances in 2 ms steps. The head and both wrist images come from the same simulated state. Every configuration in Tables 1 and 2 uses 100 closed-loop trials and the same task definition and original demonstrations. Whenever an image shows a target box, X-sim supplies its true coordinates. [§5.1](https://arxiv.org/pdf/2612.44350v2#page=10) · [Appendix C.4](https://arxiv.org/pdf/2612.44350v2#page=20)

**Instruction following (IF)** counts correct first selections. **Retrieval success (SR)** counts completed extractions, including retries. A wrong first choice followed by a successful retry earns zero for IF and one for SR. Time includes recovery and verification and averages over the successes in each row. [Eqs. 13–15](https://arxiv.org/pdf/2612.44350v2#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.44350v2#page=11) · [Table 1](https://arxiv.org/pdf/2612.44350v2#page=12)

| X-sim with π₀.₅ | Correct first choice / 100 | Retrievals / 100 | Mean seconds on successes |
| --- | ---: | ---: | ---: |
| A0 · direct fine-tuning | 42 | 40 | 24.0 |
| A1 · motion alignment before the same task loss | 59 | 55 | 20.5 |
| A2 · add task supervision | 90 | 72 | 19.0 |
| Add RTC and recovery | 94 | 78 | 13.3 |
| G0 · add DAgger, VLA still controls grasp | 99 | 96 | 13.6 |
| A3 / G1 · add the grasp actor | 99 | 98 | 12.6 |

{% assign gains = page.figures[3] %}{% include paper-figure.html figure=gains lang="en" %}

Of the 90 correct first choices at A2, at most 72 could have ended in a successful retrieval, so at least 18 ended in failure. Suppose two of the 72 successes came after wrong first choices. Then only 70 came from the 90 correct choices and 20 of those 90 failed. This is an illustration. The table gives totals without that breakdown. A3 has only two failures overall, so at most two trials failed after a correct first choice. [§5.2](https://arxiv.org/pdf/2612.44350v2#page=11)

### Which change helped selection and which saved time?

Adding attention supervision to A1 lifts IF from 59% to 79% in Figure 7. Table 1C asks a different question. With the ground-truth box and all other A3 components fixed, removing that loss drops IF from 99% to 78% and SR from 98% to 75%. Keeping the loss and removing the box yields 83% IF and 81% SR. These comparisons separate the visible cue from the supervision applied during training. Neither measures the effect of a detector drawing a plausible box around the wrong bottle. [Table 1C](https://arxiv.org/pdf/2612.44350v2#page=12)

With the other A3 components fixed, synchronous execution, asynchronous merging and observation-aligned RTC yield 97, 97 and 98 retrievals. Mean successful times are 18.3, 14.5 and 12.6 seconds. The clearest difference is time. Removing monitoring and recovery gives a slightly shorter mean of 12.0 seconds across just 92 successes. The six fewer completions matter when comparing those means. [Table 1D](https://arxiv.org/pdf/2612.44350v2#page=12)

The cumulative DAgger gain is 18 percentage points with VLA grasp control, from 78% to 96%. With the grasp actor active, removing DAgger costs 15 points, from 98% to 83%. The two comparisons use different grasp controllers. Switching only that controller under the same grasp entry rule gives the smaller G0 to G1 difference of two successes in 100 trials. [Table 1D](https://arxiv.org/pdf/2612.44350v2#page=12) · [Appendix C.4](https://arxiv.org/pdf/2612.44350v2#page=20)

Across backbones the same ordering holds. Stage II contributes the largest gain in first selection and Stage III the largest gain in retrieval. Direct fine-tuning to the full recipe takes GR00T N1.7 from 37 to 95 retrievals per 100 and LingBot-VLA 2.0 from 41 to 96. The final stage adds corrections and online learning alongside execution changes. [Table 2](https://arxiv.org/pdf/2612.44350v2#page=13)

### What does the other 98% measure?

{% assign replay = page.figures[4] %}{% include paper-figure.html figure=replay lang="en" %}

| Setting | Comparison or denominator | What was measured |
| --- | --- | --- |
| [Open-loop calibration](https://arxiv.org/pdf/2612.44350v2#page=18) | Six replays of recorded physical commands | The authors show the closest match in joint angles and gripper openings. The simulator follows the supplied commands. |
| [Offline target matching](https://arxiv.org/pdf/2612.44350v2#page=25) | 8,425 fixed proposals from held-out recordings | Adding upper-half references in the deployment implementation raises correct top choices from 8,352 to 8,373 before thresholding. These counts say nothing about bottles missing from the proposal set. |
| [Offline hand prediction](https://arxiv.org/pdf/2612.44350v2#page=26) | Shanghai 5,538 and Chengdu 2,983 valid steps, same initial noise and three Euler steps | With nine kinematic tokens and the Jacobian loss, hand position MSE falls from 5.59 to 4.18 cm² and 12.3 to 9.15 cm² respectively. |
| [Physical kiosks](https://arxiv.org/pdf/2612.44350v2#page=13) | More than 10,000 customer orders across more than four cities in China | The authors report 98% fulfilled from menu selection to delivery without operator intervention. Physical X2 uses online localization and counts automatic retries within each order. |

A second reach that saves a drink counts toward the kiosk figure. The report gives neither the number of such orders nor a physical direct fine-tuning baseline. The two 98% figures therefore leave open how often the robot needs a second reach in service.

## Further Analysis

I would keep the camera timestamp, committed commands and first-choice result together for each retry. They distinguish a late correction from a reach aimed at the wrong bottle.

**Limitation (my assessment).** The [fixed proposals](https://arxiv.org/pdf/2612.44350v2#page=25) and [ground-truth overlays](https://arxiv.org/pdf/2612.44350v2#page=12) leave a gap in the evidence when localization fails before the gripper moves.

**Proposed check.** Run the same X-sim starts with oracle boxes and with the online localizer, then compare first choices, successful first extractions and recoveries by whether the detector missed or misidentified the bottle.

### Related Papers

- [How ACA chooses when to take a fresh image within an adaptive chunk, while X2 replans every 15 commands](/paper/p/2612.44403/)
- [How the 60 Hz π₀.₅ system measures the time from a wrist image to the first command that can use it](/paper/p/2612.42549/)
- [How FAR updates a policy between attempts after the gripper pushes a can away, compared with the prompt switch on X2](/paper/p/2607.01111/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 휴머노이드가 주문한 병을 정확히 골라도 꺼내다가 gripper가 냉동고 턱에 걸릴 수 있다. 마지막으로 찍은 영상을 policy가 처리하는 동안에도 팔은 움직인다.
- **기여.** XMan-VLA는 사전 학습한 vision-language-action policy에 AgiBot X2의 몸을 움직이는 법, 주문한 음료를 찾는 법, 손이 걸린 뒤 같은 주문을 이어 가는 법을 차례로 가르친다.
- **Novelty.** 학습할 때는 상품을 찾을 image patch와 믿을 수 있는 관절 목표값을 구분한다. 실행할 때는 관측 시각부터 새 계획을 적용할 때까지 팔이 따를 명령을 고정하고 그 뒤를 예측한다.
- **검증.** X-sim에서 π₀.₅를 바로 fine-tuning하면 100회 중 40회, 정답 box를 제공한 전체 시스템은 100회 중 98회에 음료를 꺼냈다. 성공한 trial의 평균 시간은 24.0초에서 12.6초로 줄었다.
- **한계.** 실제 매장에서는 상품을 온라인으로 찾아 1만 건이 넘는 주문 중 98%를 운영자 개입 없이 처리했다고 저자들이 보고했다. 한 주문에 재시도가 포함돼 첫 grasp의 success rate는 알 수 없다.

{% assign stages = page.figures[0] %}{% include paper-figure.html figure=stages lang="ko" %}

## 작동 원리

### 어느 병으로 손을 뻗어야 할까?

Fig. 4의 Perrier 주문을 따라가 보자. 머리 카메라에서 초록색 병이 차지하는 폭은 선반의 작은 일부다. 오른손을 뻗으면 손목 카메라에 병이 훨씬 크게 보인다. 이제 병을 꺼내다가 gripper가 냉동고 턱에 걸렸다고 가정하자. 팔을 계속 뒤로 당기라고 미리 넣어 둔 명령은 어떻게 처리해야 할까? 여기서는 저자들이 따로 설명한 Fig. 4의 상품과 §4.4의 복구 규칙을 연결해 본다. [Fig. 4](https://arxiv.org/pdf/2612.44350v2#page=6) · [복구 사례](https://arxiv.org/pdf/2612.44350v2#page=9)

실물 AgiBot Lingxi X2 ultra는 양팔에 omniPicker gripper를 하나씩 달았다. 외부 GPU 워크스테이션은 머리의 stereo fisheye camera에서 RGB 영상 한 장, 양쪽 손목의 Gemini 305에서 한 장씩을 받는다. 한 번 관측할 때마다 policy에 224 × 224 영상 세 장과 지시문, 로봇에서 측정한 현재 상태가 들어간다. 제어기는 직전에 보낸 관절 목표값도 보관한다. 논문이 열거한 policy 입력에는 tactile array가 없다. [부록 B](https://arxiv.org/pdf/2612.44350v2#page=19)

주문을 받으면 먼저 상품 목록에서 해당 품목을 가리키는 코드인 **SKU**를 찾는다. SAM 3.1에는 ‘병’처럼 더 넓은 범주를 알려 물체별 mask를 얻는다. 상품 영상에 맞춰 학습한 DINOv3가 후보마다 전경의 patch를 등록 사진과 비교한다. 품목별로 사진 두 장을 등록하고 각 사진의 전체와 위쪽 절반을 모두 쓴다. 각 patch에 대해 반대쪽에서 cosine similarity가 가장 높은 patch를 찾고 전경이 차지한 면적으로 가중 평균한다. 후보에서 사진으로 찾은 점수에 75%, 반대 방향에 25%를 준다. 주문한 품목이 1위이고 점수가 0.4 이상이면 후보에 box를 그린다. 같은 품목의 병 여러 개가 통과할 수도 있다. 검출 사이에는 tracker가 mask를 갱신한다. [§4.3.1](https://arxiv.org/pdf/2612.44350v2#page=6) · [식 17과 Fig. 13](https://arxiv.org/pdf/2612.44350v2#page=24)

### 선반을 보기 전에 팔을 뻗는 법부터 배운다

Stage I에서는 사람의 동작 250시간과 Unitree G1의 동작 30시간을 X2의 관절 구성에 맞게 옮기고, 시뮬레이션에서 팔을 뻗는 등 여러 동작을 만든 20시간을 더한다. 이 300시간에 음료 매장 장면은 없다. 모델은 현재 몸의 상태와 30 Hz로 기록한 다음 50개 frame의 설명을 받는다. 현재가 22번 frame이면 설명과 학습 목표가 모두 23–72번을 가리킨다. 한 사람이 걸으면서 양팔을 들어 올린 뒤 그 높이를 유지했다고 하자. 일부 frame이 겹쳐도 어느 구간을 보느냐에 따라 ‘팔을 들어 올린다’와 ‘팔을 든 채 걷는다’를 구분할 수 있다. [§4.2](https://arxiv.org/pdf/2612.44350v2#page=5) · [Fig. 9](https://arxiv.org/pdf/2612.44350v2#page=21)

각 시점의 목표는 관절각 31개, gripper 좌표 2개, 몸 전체의 위치와 방향을 나타내는 좌표 6개다. π₀.₅의 image token을 가리고 vision encoder를 고정한 채 language model과 action expert를 15만 step 학습한다. Flow matching에서는 원래 동작 A와 Gaussian noise ε를 (1 − τ)A + τε로 섞은 뒤 속도 ε − A를 예측한다. 같은 상태, 동작, noise, flow time, validity mask를 두 번 사용한다. 한쪽에는 동작 설명을 주고 다른 쪽은 문구를 비운다. 설명을 받은 쪽의 속도 예측 오차를 제곱하고 상한을 둔다. 여기에 설명이 있을 때 오차가 더 작아지도록 ranking loss를 더한다. 기본 설정에서는 문구를 비웠을 때의 오차가 설명을 줬을 때보다 약 2.25 이상 커지면 ranking loss의 gradient가 사라진다. [식 3–4](https://arxiv.org/pdf/2612.44350v2#page=5) · [Table 4](https://arxiv.org/pdf/2612.44350v2#page=20) · [식 16](https://arxiv.org/pdf/2612.44350v2#page=21)

### 상품의 box와 관절 목표값은 무엇을 가르칠까?

{% assign supervision = page.figures[1] %}{% include paper-figure.html figure=supervision lang="ko" %}

Stage II에서는 X2 시연 30시간으로 VLA 전체를 7만 step 학습한다. 한 번에 예측하는 동작 묶음인 **action chunk**는 이제 50행이고, 한 행에 상체 목표값 19개가 들어간다. 팔마다 관절각 7개와 gripper 목표값 1개가 있고 허리의 yaw, pitch, roll이 더해진다. 같은 관절에서 똑같이 각도가 어긋나도 팔을 뻗은 정도에 따라 손끝이 빗나가는 거리가 달라질 수 있다. 그래서 forward kinematics와 직전 명령, 측정한 관절 속도를 이용해 양손과 팔꿈치 상태를 나타내는 token 9개를 추가한다. 손의 절대 pose는 로봇의 base frame에서 m와 rad 단위로 표현한다. [Tables 3–4](https://arxiv.org/pdf/2612.44350v2#page=19) · [Table 7](https://arxiv.org/pdf/2612.44350v2#page=25)

Action expert를 학습하는 세 가지 loss는 어떤 값을 학습에 쓸 수 있는지 판단하는 기준이 다르다. Kinematic loss에서 쓰는 관절 오차는 정규화한 좌표계에서 τ × (예측 속도 − 정답 속도)로 계산한다. [식 5–9](https://arxiv.org/pdf/2612.44350v2#page=6) · [Table 5](https://arxiv.org/pdf/2612.44350v2#page=22) · [Fig. 11](https://arxiv.org/pdf/2612.44350v2#page=23)

| 가중치 | 학습 신호 | 병으로 손을 뻗는 시연에서 적용하는 법 |
| ---: | --- | --- |
| 1 | Action | 허리 목표값이 빠져도 팔의 정답은 쓴다. 관절각이 관측 frame에서 갑자기 튀면 동작 관련 loss에서 chunk 전체를 빼고, 미래 frame에서 튀면 해당 step만 뺀다. 처음 15개 step은 같은 가중치를 주고 이후에는 점차 줄인다. |
| 0.3 | Kinematic | 목표값 19개가 모두 있는 step에서 시연 자세의 정규화한 Jacobian으로 관절 오차를 손과 팔꿈치의 16개 성분 오차로 바꾼다. 비슷한 각도 오차라도 손이 병을 지나칠 만큼 빗나가면 손이 거의 움직이지 않을 때보다 큰 비용을 줄 수 있다. |
| 0.002 | Visual | 한 시점의 영상 중 하나라도 표적 patch를 포함하면 padding 위치까지 50개 action query를 모두 쓴다. 여러 시야에서 주문한 상품에 할당한 attention 확률을 합한 뒤 음의 로그를 취해, 그 합이 작을수록 큰 비용을 준다. |

영상을 16 × 16 격자로 나눴을 때 머리 영상에서는 box가 면적의 15% 이상을 덮는 patch를 표적으로 고른다. 손목 영상에서는 기준이 50%다. 유효한 box가 너무 작아 기준을 넘는 patch가 없으면 가장 많이 겹친 하나를 남긴다. Action expert의 9–12번 layer에서 보조 attention head 0과 1은 visual loss를 계산하는 데 쓰인다. Head 2와 3은 layer마다 depth token 16개에서 key와 value를 받는다. 고정한 Depth Anything 3 encoder가 머리 RGB 영상에서 깊이 특징을 추출한다. 보조 경로의 출력 projection을 0으로 초기화하므로 학습을 시작할 때는 사전 학습한 attention 출력이 그대로 유지된다. [§§4.3.1–4.3.3](https://arxiv.org/pdf/2612.44350v2#page=7) · [부록 D.3.1](https://arxiv.org/pdf/2612.44350v2#page=22)

### 어디부터 명령을 바꿀 수 있을까?

{% assign rtc = page.figures[2] %}{% include paper-figure.html figure=rtc lang="ko" %}

X2는 30 Hz로 목표값을 보내고 명령 15개마다 새로 계획한다. 양팔은 비례·미분 제어로 목표를 따라간다. 매장에서는 관측 지연이 평균 약 100–170 ms, inference 지연이 약 120–170 ms다. 계획을 시작할 때 남아 있는 명령만 읽으면 영상을 옮기는 동안 팔이 어떻게 움직였는지 빠진다. Stage III의 **real-time chunking(RTC)** 학습에서는 처음 0–15개 명령을 noise 없이 고정한다. Action loss와 kinematic loss는 그 뒤에 이어질 명령에만 적용한다. 실제 예측에서는 매번 열 번의 denoising step을 거쳐 noise에서 이어질 동작을 만든다. [§4.4.1](https://arxiv.org/pdf/2612.44350v2#page=8) · [부록 D.4.1](https://arxiv.org/pdf/2612.44350v2#page=25) · [Table 9](https://arxiv.org/pdf/2612.44350v2#page=26)

저자들의 시간 계산 예시에서 영상은 100번 명령 시점에 찍혔다. 계획을 시작하는 시점은 104번이다. 100–103번은 이미 팔에 보냈고, 모델이 계산하는 동안 쓸 104–108번을 예약한다. 앞의 명령 아홉 개가 고정되므로 새 목표는 **109번**부터 적용할 수 있다. RTC는 최근 예측 다섯 번의 지연과 그동안 소진한 명령 수로 예약 길이를 정한다. 결과를 받았을 때와 실제로 계획을 바꿀 때 예약 내용을 다시 대조한다. 늦게 도착했거나 예약과 어긋난 예측은 거부한다. 관측 시각이 불명확하거나 기록이 비면 현재 queue에서 앞부분을 가져와 보고, 이마저 안 되면 queue를 비운 뒤 빈 prefix로 시작한다. [계산 예시](https://arxiv.org/pdf/2612.44350v2#page=25) · [예외 처리](https://arxiv.org/pdf/2612.44350v2#page=26)

열린 gripper가 병을 잡을 높이에 도달하면 손을 빼기 시작할 때까지 별도의 actor가 모든 새 목표를 내놓는다. 고정한 encoder가 VLA의 시각 특징을 **RL token** 하나로 압축한다. Actor는 이 token과 로봇의 고유감각 정보, 관절 속도를 받아 VLA의 동작을 얼마나 수정할지 제안한다. 제어기는 수정량과 1차·2차 차분의 크기를 제한하고 제어권을 넘길 때 수정량을 서서히 늘리거나 줄인다. 온라인 학습에서는 실제 실행한 chunk와 사용한 명령 수가 두 critic에 들어간다. 병을 잡고 꺼내는 데 성공하면 마지막에 보상을 준다. VLA와 token encoder를 고정한 채 actor는 예상 보상을 높이면서 기준 동작에서 지나치게 벗어나지 않도록 학습한다. [§4.4.3과 식 12](https://arxiv.org/pdf/2612.44350v2#page=9) · [부록 D.4.4](https://arxiv.org/pdf/2612.44350v2#page=26)

### 냉동고 턱에 걸리면 어떻게 될까?

실행 중에는 집은 상품과 gripper 상태를 확인하고 관절에 걸리는 부하와 손의 움직임, 자세로 접촉을 감지한다. 같은 팔에서 당김 경고가 세 번 이상 나오고 첫 경고부터 마지막 경고까지 0.5초 이상 지나면 턱에 걸렸다고 판정한다. 두 번 연속 경고가 없으면 횟수를 초기화한다. 자율 운영 중에는 주문 prompt를 저장하고 타이머를 설정한 뒤 recovery prompt로 바꾼다. 전환 시 대기 중인 명령을 모두 지우고 계산 중인 예측도 무효로 처리한 뒤 RTC는 마지막 명령을 보존한 채 빈 prefix로 다시 시작한다. X2는 잠시 멈추고 필요하면 gripper를 열어 손을 뺀다. 타이머가 끝나면 원래 지시를 복원한다. 다음 시도도 같은 주문에 속한다. [§4.4](https://arxiv.org/pdf/2612.44350v2#page=9) · [부록 D.4.2](https://arxiv.org/pdf/2612.44350v2#page=26)

데이터 수집 중 같은 일이 생기면 사람이 제어권을 넘겨받는다. 전문가의 마지막 명령보다 두 칸 앞에서 시작한 50개 step에 전문가 정답은 세 개뿐이다. 나머지를 가리면 곧바로 이어진 로봇의 자율 동작이 교정 시연에 섞이지 않는다. Dataset aggregation(DAgger)으로 20시간의 rollout에서 전문가 교정 약 10시간을 추려 기존 시연 30시간과 합친다. 수집과 갱신을 3–5회 반복하고 각 회차에 VLA를 1만 step씩 fine-tuning한다. 가중치는 수집 회차 사이에 바뀐다. [부록 D.4.3](https://arxiv.org/pdf/2612.44350v2#page=26)

X-sim에서는 재시도하는 동안에도 시계가 흐르고 병은 접촉으로 밀려난 자리에 그대로 있다. X2는 주문한 병을 3초간 안정적으로 잡고 손을 뺀 뒤 1초 더 잡고 있어야 한다. 이어서 별도의 1초 동안 병 전체가 냉동고 밖에 있고, 선반에 닿지 않고, 두 손가락과 모두 접촉하며, 이동 속도가 0.15 m/s 이하여야 한다. 하나라도 어기면 마지막 검증 시간을 다시 센다. 시뮬레이션 시간 60초 안에 검증까지 마치지 못하면 실패다. [부록 A](https://arxiv.org/pdf/2612.44350v2#page=18) · [부록 C](https://arxiv.org/pdf/2612.44350v2#page=19)

## 검증 결과

### 첫 선택이 맞았는데도 실패한 경우는 몇 건일까?

저자들이 이 과제를 위해 만든 X-sim에서는 바닥에 고정한 X2가 선반 세 층에 있는 21개 진열 칸을 마주한다. 스프링이 병을 앞으로 밀고 옆의 철사 가이드는 접촉하면 휜다. MuJoCo가 2 ms마다 물리 상태를 갱신한다. 머리와 양 손목의 영상은 같은 시뮬레이션 상태에서 얻는다. Tables 1–2의 각 조건에서 같은 과제 정의와 기본 시연을 쓰고 closed-loop trial을 100회씩 수행했다. 영상에 표적 box를 그리는 모든 조건에 X-sim이 정답 좌표를 제공했다. [§5.1](https://arxiv.org/pdf/2612.44350v2#page=10) · [부록 C.4](https://arxiv.org/pdf/2612.44350v2#page=20)

**Instruction following(IF)**은 첫 시도에 주문한 상품을 골랐는지, **retrieval success(SR)**는 재시도까지 포함해 그 병을 끝내 꺼냈는지를 센다. 처음에 다른 병을 골랐다가 재시도에서 주문한 병을 꺼내면 IF는 0, SR은 1이다. 소요 시간에는 복구와 검증이 포함되고 각 행에서 성공한 trial만 평균에 들어간다. [식 13–15](https://arxiv.org/pdf/2612.44350v2#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.44350v2#page=11) · [Table 1](https://arxiv.org/pdf/2612.44350v2#page=12)

| X-sim의 π₀.₅ 조건 | 첫 선택 정답 / 100 | 회수 성공 / 100 | 성공 시 평균 시간(초) |
| --- | ---: | ---: | ---: |
| A0 · 바로 fine-tuning | 42 | 40 | 24.0 |
| A1 · 동작을 먼저 학습하고 같은 task loss 사용 | 59 | 55 | 20.5 |
| A2 · 과제에 맞춘 supervision 추가 | 90 | 72 | 19.0 |
| RTC와 복구 추가 | 94 | 78 | 13.3 |
| G0 · DAgger 추가, VLA가 grasp 제어 | 99 | 96 | 13.6 |
| A3 / G1 · grasp actor 추가 | 99 | 98 | 12.6 |

{% assign gains = page.figures[3] %}{% include paper-figure.html figure=gains lang="ko" %}

A2에서 첫 선택이 맞은 90건 중 회수까지 성공한 경우는 최대 72건이므로 적어도 18건은 실패했다. 만약 성공한 72건 중 두 건이 처음에 다른 병을 골랐다가 만회한 경우라면 어떨까? 첫 선택이 맞은 90건 중 70건이 성공했고 20건이 실패한 셈이다. 이는 계산을 위한 예시다. 표에는 두 지표의 합계만 있고 같은 trial에서 둘이 어떻게 겹쳤는지는 없다. A3에서는 전체 실패가 두 건이므로 첫 선택이 맞았는데도 실패한 경우는 많아야 두 건이다. [§5.2](https://arxiv.org/pdf/2612.44350v2#page=11)

### 어떤 변경이 선택을 돕고 어떤 변경이 시간을 줄였을까?

Fig. 7에서 A1에 attention supervision을 더하면 IF가 59%에서 79%로 오른다. Table 1C에서는 기준이 달라진다. 정답 box를 포함해 A3의 다른 구성은 모두 유지하고 해당 loss를 빼면 IF는 99%에서 78%로, SR은 98%에서 75%로 떨어진다. Loss를 남기고 box를 빼면 IF는 83%, SR은 81%다. 이렇게 해야 눈에 보이는 표시와 학습 중 주는 감독 신호의 역할을 나눠 볼 수 있다. 검출기가 옆 병을 그럴듯하게 표시해 버렸을 때의 결과는 두 비교에서 알 수 없다. [Table 1C](https://arxiv.org/pdf/2612.44350v2#page=12)

A3의 나머지 구성은 유지하고 실행 방식을 동기식, 비동기 병합, 관측 시각에 맞춘 RTC 순으로 바꾸면 각각 97건, 97건, 98건을 회수한다. 성공할 때 걸린 평균 시간은 18.3초, 14.5초, 12.6초다. 차이가 가장 뚜렷한 쪽은 시간이다. 실행 중 모니터링과 복구를 함께 빼면 평균이 12.0초로 조금 더 짧아진다. 이때 평균에 들어간 성공 건수도 92건으로 여섯 건 줄어든다는 점을 함께 봐야 한다. [Table 1D](https://arxiv.org/pdf/2612.44350v2#page=12)

VLA가 grasp을 제어하는 누적 비교에서 DAgger를 추가하면 SR이 78%에서 96%로 18%p 오른다. Grasp actor가 동작하는 조건에서 DAgger를 빼면 98%에서 83%로 15%p 떨어진다. 두 비교는 병을 잡는 순간의 제어기가 다르다. Grasp에 진입하는 조건을 같게 두고 제어기만 바꾸는 G0와 G1의 차이는 100회 중 성공 두 건이다. [Table 1D](https://arxiv.org/pdf/2612.44350v2#page=12) · [부록 C.4](https://arxiv.org/pdf/2612.44350v2#page=20)

다른 backbone에서도 첫 선택이 가장 크게 개선된 단계는 Stage II, 회수 성공이 가장 크게 늘어난 단계는 Stage III다. 직접 fine-tuning한 조건에서 전체 방법을 적용한 조건으로 바꾸면 GR00T N1.7은 100회 중 37회에서 95회로, LingBot-VLA 2.0은 41회에서 96회로 회수 성공이 늘어난다. 마지막 단계에서는 실행 방식과 함께 전문가 교정 데이터와 온라인 학습도 추가된다. [Table 2](https://arxiv.org/pdf/2612.44350v2#page=13)

### 매장의 98%는 무엇을 셌을까?

{% assign replay = page.figures[4] %}{% include paper-figure.html figure=replay lang="ko" %}

| 환경 | 비교 조건과 분모 | 측정한 결과 |
| --- | --- | --- |
| [Open-loop 보정](https://arxiv.org/pdf/2612.44350v2#page=18) | 실물 명령을 기록해 여섯 번 재생 | 관절각과 gripper 열림 오차가 가장 작았던 사례다. 시뮬레이터는 주어진 명령을 그대로 따른다. |
| [오프라인 상품 대조](https://arxiv.org/pdf/2612.44350v2#page=25) | 적응 학습에서 제외한 기록의 고정 후보 8,425개 | 배포용 구현에서 등록 사진의 위쪽 절반을 추가하자 점수 기준을 적용하기 전 1위 정답이 8,352개에서 8,373개로 늘었다. 검출기가 놓친 병은 이 표본에 들어오지 않는다. |
| [오프라인 손 위치 예측](https://arxiv.org/pdf/2612.44350v2#page=26) | 상하이 5,538개, 청두 2,983개 유효 step에 같은 초기 noise와 Euler 3 step 적용 | Kinematic token 9개와 Jacobian loss를 더하자 손 위치 MSE가 각각 5.59에서 4.18 cm²로, 12.3에서 9.15 cm²로 줄었다. |
| [실제 매장](https://arxiv.org/pdf/2612.44350v2#page=13) | 중국 5개 이상 도시에서 접수한 고객 주문 1만 건 초과 | 메뉴 선택부터 전달까지 운영자 개입 없이 98%를 처리했다고 저자들이 보고했다. 실물 X2는 상품을 온라인으로 찾고 자동 재시도는 같은 주문에 포함한다. |

두 번째로 손을 뻗어 음료를 꺼내 줬어도 매장의 성공 건수에 들어간다. 논문은 그런 주문이 몇 건이었는지, 바로 fine-tuning한 policy를 같은 매장에서 돌리면 어떤 결과가 나오는지 제시하지 않았다. 두 곳에서 같은 98%가 나와도 실제로 두 번째 시도가 얼마나 자주 필요했는지는 남는 질문이다.

## 추가 분석

필자라면 재시도마다 관측 시각과 이미 실행이 확정된 명령, 첫 선택의 결과를 한데 기록하겠다. 그래야 수정 명령이 늦게 도착한 경우와 처음부터 다른 병으로 손을 뻗은 경우를 가려낼 수 있다.

**한계(필자의 판단).** [미리 고정한 검출 후보](https://arxiv.org/pdf/2612.44350v2#page=25)와 [정답 box](https://arxiv.org/pdf/2612.44350v2#page=12)를 쓰는 평가만으로는 손이 움직이기도 전에 상품을 잘못 찾은 오류가 이후 과정에 미치는 영향을 판단하기 어렵다.

**확인 제안.** X-sim에서 같은 초기 상태를 정답 box와 온라인 검출기로 각각 실행하고, 검출기가 주문한 병을 찾지 못한 경우와 다른 병을 잘못 선택한 경우로 나눠 첫 선택, 첫 시도 회수 성공, 재시도 후 성공을 비교해 보자.

### 관련 논문

- [X2의 고정된 재계획 주기와 비교해 볼 ACA의 가변 길이 chunk와 다음 촬영 시점 선택법](/paper/p/2612.44403/)
- [60 Hz π₀.₅가 손목 영상을 찍은 순간부터 그 영상을 처음 반영한 명령까지의 시간을 측정하는 법](/paper/p/2612.42549/)
- [X2가 prompt를 바꾸는 상황과 비교해 볼 FAR의 재시도 전 policy 갱신 방법](/paper/p/2607.01111/)
