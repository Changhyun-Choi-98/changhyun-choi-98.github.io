---
layout: paper-brief
nav_exclude: true
section: paper
title: "Scaling Physical Intelligence through Verifiable Experience"
description: "How does Synthoid’s RSI turn simulated failures into local robot code? On 41 randomized RoboTwin tasks, replacing SAM3 with depth clustering cost 42.2 points."
paper_id: "arxiv:2612.41881"
permalink: /paper/p/2612.41881/
comment_id: "paper-2612.41881"
date: 2026-12-29
published_on: 2026-12-25
language: en
comments: true
authors: ["Wei Chen", "Ruihao Xiao", "Rufeng Xiao", "Zihan Yang", "Aoxiang Gong", "Boran Zhang", "Jae Kyu Choi", "Jiayu Wu", "Jieqi Chen", "Xinhai Sun"]
affiliations: ["Synthoid.ai Physical Intelligence Research Team"]
venue: "arXiv preprint"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.41881v1"
aliases: ["Synthoid.ai", "Recursive Self-Improvement", "RSI", "Verifiable Experience", "Sim-as-Real"]
resource_links:
  - {label: "PDF", url: "https://arxiv.org/pdf/2612.41881v1"}
  - {label: "Project", url: "https://www.synthoid.cn/verifiable-experience-rsi/"}
summary: "Synthoid’s RSI develops local robot policies in simulation so they can correct a misplaced object without calling the cloud. Across 41 matched RoboTwin tasks with randomized scenes, success rose from 50.49% with depth clustering to 92.68% with SAM3."
summary_ko: "Synthoid의 RSI는 simulation에서 코드를 개선해 실행 중 cloud 호출 없이도 로봇이 물체를 집고 잘못 놓인 물체를 바로잡게 한다. RoboTwin 41개 task의 같은 randomized 조건에서 depth clustering을 쓸 때 50.49%였던 success rate가 SAM3를 쓰면 92.68%로 올랐다."
paper_format: method
paper_tags: [domain.physical-ai, domain.robotics, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.system, artifact.policy, artifact.controller, system.code-as-policy, agent.code-generation, agent.skill-library]
featured_tags: [system.code-as-policy, agent.skill-library, bench.robodojo, bench.robotwin-2-0, transfer.sim-to-real]
conditions:
  - label: "RSI development · fixed verifier and frozen models · candidate code, reusable skills and search procedures evolve in simulation"
    source: "Sections 2.1, 2.3, Figs. 7–8, Algorithm 1, Tables 2–3, pp. 5–10, 28–29"
    tags: [methodrole.proposed-method, agent.tool-use, role.verifier, role.critic, action.policy-code, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, issue.privileged-information, probe.stress-test, robust.sensor-noise, robust.calibration-drift, robust.latency-shift, datasource.simulation-data, collectionmethod.policy-rollouts, goal.robustness]
  - label: "Real2Sim · reconstruct editable scenes, vary geometry and check motion against recorded interactions"
    source: "Section 2.2, Figs. 5–6, Eq. 5, pp. 6–8"
    tags: [methodrole.proposed-method, transfer.real-to-sim, sim.physx, datasource.real-world-data, dataunit.scene, dataunit.video-clip, modality.rgb, modality.rgb-d, topic.3d-perception, dataquality.calibration]
  - label: "Local semantic parser only · frozen Qwen3-VL-4B at episode start in RoboDojo and RoboLab-120"
    source: "Sections 2.1 and C.1, Table 4, pp. 6, 30, 36"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, methodrole.frozen-tool, lineage.vlm, family.vlm, adapt.frozen-backbone, modality.language, inference.deterministic, evalenv.simulation]
  - label: "RoboDojo v11 · three-view RGB-D and local grasp control · 54 configurations, 6,300 episodes across three seeds"
    source: "Tables 1–2, 4–5 and 10, Figs. 19 and 22, pp. 27–28, 30–31, 33, 36"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.simulation, armcount.bimanual, protocol.closed-loop-rollout, execution.closed-loop, modality.language, cameraview.multi-view, modality.rgb-d, modality.proprioception, acceleration.caching, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.latency, scenario.long-horizon, task.grasping, task.insertion, object.clutter]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "RoboDojo · four eggs and a hinged carton · 150 trials, 138 completed rollouts"
    source: "Appendix C.2 and Fig. 23, pp. 37–38"
    tags: [methodrole.proposed-method, bench.robodojo, evalenv.simulation, armcount.bimanual, task.grasping, task.pick-and-place, task.regrasping, object.fragile-object, object.articulated-object, scenario.multi-stage, agent.failure-recovery, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.latency, modality.rgb-d, modality.point-cloud, cameraview.multi-view]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input]
      - [modality.point-cloud, origin.derived, use.verifier-input]
  - label: "RoboDojo · v6–v8 perception audit and replay with a 5 mm object shift or a zero mask"
    source: "Table 9 and Appendix C.3, Fig. 24a–b, pp. 33, 39"
    tags: [methodrole.ablation, bench.robodojo, evalenv.simulation, issue.shortcut-learning, probe.input-perturbation, probe.counterfactual-test, probe.error-analysis, robust.object-perturbation, modality.point-cloud, metric.success-rate]
  - label: "RoboDojo · contact guards on 1,620 stress episodes and Plan-First on 17 horizon-sensitive tasks"
    source: "Table 9, Fig. 22c and Appendix C.3, pp. 33, 36, 39"
    tags: [methodrole.ablation, bench.robodojo, evalenv.simulation, armcount.bimanual, scenario.long-horizon, probe.stress-test, probe.controlled-ablation, protocol.closed-loop-rollout, goal.contact-safety, metric.success-rate]
  - label: "RoboTwin 2.0 R7 · ALOHA-AgileX, 50 tasks, 5,000 clean and 5,000 randomized episodes"
    source: "Tables 1–2, 4 and 7, pp. 27–28, 30, 32"
    tags: [methodrole.proposed-method, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, scenario.tabletop, object.clutter, robust.visual-shift, statistics.multiple-seeds, metric.success-rate, modality.language, modality.rgb-d, modality.proprioception, cameraview.multi-view]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · 90 unseen seeds per task, 9,000 episodes across both conditions"
    source: "Appendix A.1 and Table 7, pp. 27–28, 32"
    tags: [methodrole.proposed-method, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, statistics.multiple-seeds, metric.success-rate, exposure.held-out, heldfrom.evaluation-only-split, robust.visual-shift, protocol.closed-loop-rollout]
  - label: "RoboTwin 2.0 · SAM3 with 3D grounding, matched 41 tasks and ten seeds in each condition"
    source: "Fig. 14b and Tables 4, 7 and 9, pp. 16, 30, 32–33"
    tags: [methodrole.proposed-method, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, probe.controlled-ablation, statistics.paired-trials, statistics.multiple-seeds, protocol.closed-loop-rollout, modality.rgb-d, modality.point-cloud, topic.3d-perception, robust.visual-shift, metric.success-rate]
  - label: "RoboTwin 2.0 · depth clustering in place of SAM3 on the same 41 tasks and ten seeds per condition"
    source: "Fig. 14b and Tables 7 and 9, pp. 16, 32–33"
    tags: [methodrole.ablation, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, probe.controlled-ablation, statistics.paired-trials, statistics.multiple-seeds, protocol.closed-loop-rollout, modality.depth, robust.visual-shift, metric.success-rate]
  - label: "RoboTwin 2.0 · Noe-0-Preview, submitter-reported comparison, 2,419 demonstrations"
    source: "Table 7, p. 32"
    tags: [methodrole.baseline, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, statistics.multiple-seeds, robust.visual-shift, metric.success-rate, datasource.robot-demonstrations]
  - label: "Franka · LIBERO v9 Standard-only development, then v304 after development on multiple perturbations"
    source: "Tables 1–2, 4 and 6A, pp. 27–28, 30–31"
    tags: [methodrole.proposed-method, bench.libero, bench.libero-pro, evalenv.simulation, armcount.single-arm, scenario.tabletop, scenario.multi-stage, execution.closed-loop, protocol.closed-loop-rollout, exposure.out-of-distribution, robust.visual-shift, robust.sensor-noise, metric.success-rate, metric.latency, modality.language, modality.rgb-d, modality.proprioception, cameraview.multi-view]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Standard LIBERO · π0 with 25-step action chunks on an A100, inference time converted to 227 steps"
    source: "Section 4.5 and Table 11, pp. 18, 35"
    tags: [methodrole.baseline, modelname.pi0, family.vla, bench.libero, evalenv.simulation, armcount.single-arm, execution.action-chunking, metric.latency]
  - label: "NVIDIA RoboLab-120 v16 · language-conditioned single-arm manipulation, ten seeds"
    source: "Tables 1–2, 4 and 6B, pp. 27–28, 30–31"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.single-arm, modality.language, modality.rgb-d, modality.proprioception, object.articulated-object, scenario.tabletop, protocol.closed-loop-rollout, execution.closed-loop, task.pick-and-place, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "NAVSIM v1 and v2 · blind-locked Track C versus test-selected Track D, 4 s trajectories"
    source: "Section 4.3, Appendix A.1 and Table 8, pp. 16–17, 28, 32"
    tags: [methodrole.proposed-method, evalenv.simulation, role.planner, cameraview.multi-view, issue.data-leakage, metric.task-score, metric.latency, protocol.closed-loop-rollout]
  - label: "Physical 7-DoF workcell · insertion, binning and cluttered tabletop tasks, qualitative deployment"
    source: "Section 4.4 and Table 1, pp. 17, 27–28"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, transfer.sim-to-real, exposure.zero-shot, task.insertion, task.pick-and-place, object.clutter, scenario.tabletop, modality.rgb-d, modality.proprioception, cameraview.multi-view, protocol.qualitative-demo, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
figures:
  - image: "/paper/p/2612.41881/images/fig07-sensor-firewall.png"
    alt:
      en: "A local policy receives noisy observations while an offline code generator gets a diagnostic trace after the episode."
      ko: "Local policy에는 noise를 더한 observation이 들어가고 offline 코드 생성 모델에는 episode가 끝난 뒤 진단 기록이 들어간다."
    caption:
      en: "Follow the red dashed arrow in panel a. The model that can inspect the simulator trace proposes code for a later rollout. Panel b shows the checks that remain fixed across revisions."
      ko: "a의 빨간 점선을 따라가면 simulator 기록을 읽은 모델이 다음 rollout에 쓸 코드를 제안한다. b의 위쪽에는 코드를 고쳐도 바꿀 수 없는 검증 규칙이 있다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.41881v1#page=9"
  - image: "/paper/p/2612.41881/images/fig23-egg-packing.png"
    alt:
      en: "Four stages of packing eggs in RoboDojo, with one VLM call and 16 segmentation calls on the example timeline."
      ko: "RoboDojo 달걀 포장의 네 단계와 대표 trial의 VLM 호출 1회, segmentation 호출 16회를 보여주는 시간표."
    caption:
      en: "Read the wrist check in box 3 before the lid check in box 4. The lower bar divides one 24.04 s trial by activity. The 17.6 ms figure at right is a median across 138 trials."
      ko: "3번의 wrist camera 확인에서 4번의 뚜껑 검사로 이어진다. 아래 막대는 한 trial의 24.04초를 작업별로 나누고, 오른쪽의 17.6 ms는 완료한 138회에서 구한 step당 중앙값이다."
    locator: "Fig. 23"
    source: "https://arxiv.org/pdf/2612.41881v1#page=37"
  - image: "/paper/p/2612.41881/images/fig24-sensor-shift.png"
    alt:
      en: "RoboDojo success and valid 3D estimates across v6 to v8, a 5 mm shift test and three repairs."
      ko: "RoboDojo v6부터 v8까지의 success rate와 유효한 3D 추정 비율, 5 mm 이동 검사, 세 가지 수정 전후 비교."
    caption:
      en: "In a, compare the green bars for usable 3D coordinates with the blue bars for task success. In b, the hover target follows the shifted object only when a mask is available."
      ko: "a에서 유효한 3D 좌표의 비율을 나타내는 초록 막대와 task success rate를 나타내는 파란 막대를 비교한다. b에서 mask를 지우면 물체를 옮겨도 접근 목표는 움직이지 않는다."
    locator: "Fig. 24"
    source: "https://arxiv.org/pdf/2612.41881v1#page=39"
  - image: "/paper/p/2612.41881/images/fig14-paired-sam3.png"
    alt:
      en: "RoboTwin results on 50 tasks beside a separate 41-task comparison of SAM3 and depth clustering."
      ko: "RoboTwin 전체 50개 task의 결과와 41개 task에서 별도로 비교한 SAM3와 depth clustering의 success rate."
    caption:
      en: "The dark blue bars change meaning. They show each system’s average in a and the SAM3 result in b. Only b pairs the two perception methods on the same seeds."
      ko: "진한 파란색은 a에서 각 방법의 평균이고 b에서는 SAM3를 쓴 결과다. 두 perception 방법을 같은 seed에 맞춰 비교한 곳은 b다."
    locator: "Fig. 14"
    source: "https://arxiv.org/pdf/2612.41881v1#page=16"
---

## At a Glance

- **Problem.** A controller can pass a simulated task while ignoring the camera. A robot that asks a cloud model to inspect every turn pays for those calls and waits for the answers.
- **Contribution.** Synthoid uses Recursive Self-Improvement (RSI) to write and test robot programs in simulation. The search uses no human task demonstrations. The selected program runs locally with perception and motion planning tools.
- **Novelty.** The coding agent can inspect simulator records after an episode. During execution the robot sees only inputs available on hardware. A replay test checks whether moving the object actually changes the next motion.
- **Evidence.** Across 41 matched RoboTwin 2.0 tasks, switching from depth clustering to SAM3 raised success by 21.0 percentage points on clean scenes and 42.2 points under randomization.
- **Limitation.** Each environment gets its own policy search. The paper shows a physical arm performing three kinds of work but gives no trial counts for estimating hardware success rates.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How does a robot close the carton without crushing an egg?

In the RoboDojo simulation, a woven basket holds four eggs, some touching. In the task called `fill_egg_holder`, the robot must put them into four separate pockets and close the lid. A gripper aimed at the center of an egg against the basket wall has a problem. One jaw needs to get between the egg and the wall. The program first rolls that egg toward the center of the basket. This changes which grasps are possible before the robot even picks a grasp point. [Appendix C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

The dual-arm robot gets three RGB-D views, joint and gripper state, and a language instruction. It measures the table plane from overhead depth. At the start, a local Qwen3-VL-4B vision-language model (VLM) identifies the relevant objects, the woven basket and the egg holder. That single call supplies names. To get coordinates, the program asks SAM3 to mark pixels belonging to each object and projects the masks into 3D using depth. [Tables 1–2](https://arxiv.org/pdf/2612.41881v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.41881v1#page=30) · [Appendix C.1](https://arxiv.org/pdf/2612.41881v1#page=36)

1. Fit a circle with a radius between 65 and 155 mm to the basket rim and locate the four pockets. The basket’s x coordinate selects the arm, left for a negative value and right otherwise. Fill the back row and far side first so a seated egg leaves a clear approach to the remaining pockets.
2. For each egg, look again through the wrist camera. Separate touching eggs that segmentation merged into one mask. Roll an egg away from the rim if needed, then find two opposing contacts 36–42 mm apart. The controller limits contact force and lowers the egg into the pocket at 50 mm/s. The report gives no numerical force limit.
3. Inspect clusters of points in the carton. If an egg sits askew, the robot presses it down or picks it up again before closing the lid. The arm then follows the hinge arc. The program accepts closure when the 95th percentile of the observed point heights is at most 60 mm above the rim. [Fig. 23](https://arxiv.org/pdf/2612.41881v1#page=37) · [Closure test](https://arxiv.org/pdf/2612.41881v1#page=38)

{% assign egg = page.figures[1] %}
{% include paper-figure.html figure=egg lang="en" %}

The height test belongs to the controller. The benchmark scores the entire attempt separately. The authors report **110 successes in 150 trials across three seeds**, or 73.33%, with no cracked eggs. Restricting the denominator to the 138 completed rollouts raises the same 110 successes to 79.7%. The report does not assign a cause to each of the 12 excluded trials. It also leaves the retry limit and the exact action format for this task unspecified. [Appendix C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

One successful trial took 24.04 s over 438 control steps. The initial VLM call took 0.93 s, 16 SAM3 calls took 4.85 s in total, and 3D processing took about 0.13 s. Dividing the reported 5.92 s of inference and processing by 438 gives 13.5 ms per step. Across 138 completed trials the median was 17.6 ms per step. A single segmentation call on a wrist image still took 282–394 ms. A designer deciding how far a moving arm could travel while awaiting a new mask needs that last number. [Fig. 23b and Appendix C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

### How did those instructions get into the program?

A coding model proposes a change after inspecting the record of a simulation run. The authors freeze the model weights throughout. A task program can call a reusable skill such as checking a grasp after a short lift. A separate set of procedures, the *search harness*, chooses which programs to revise and how many trials to spend on each. RSI can change all three. The task grader, the rules governing sensor access and the sealed test cases stay fixed. [§2.3](https://arxiv.org/pdf/2612.41881v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.41881v1#page=37)

An offline diagnosis may use the exact object pose to see where a grasp missed. During a rollout the program cannot read that pose, a stored object mesh, a task ID for looking up a plan or the simulator’s success flag. It must infer where to go from the current images and robot state. The model can propose a repair to one program or combine working pieces from two branches. Search favors high scores and keeps room for branches that explore different failure modes. [Table 2](https://arxiv.org/pdf/2612.41881v1#page=28) · [§2.3.2](https://arxiv.org/pdf/2612.41881v1#page=9)

A forbidden input, poor contact quality or a failed video check of sensor use sets the candidate’s score to zero. For programs that pass, the score initially gives equal weight to success rates without injected errors (clean) and with moderate errors (nominal). Once clean performance reaches a threshold, clean, nominal and harsh trials carry 20%, 50% and 30%. The nominal condition adds 60 ms of communication delay and 2.5 mm of droop under load. The harsh condition doubles both. Depth errors and camera miscalibration also increase. [Eq. 7](https://arxiv.org/pdf/2612.41881v1#page=9) · [Table 3 and Eq. 9](https://arxiv.org/pdf/2612.41881v1#page=29)

Only a strict gain over the parent keeps the new branch. A useful routine can enter the shared library. A rejected trial remains as a counterexample. After the search budget runs out, the highest-scoring retained program runs locally. An error shared by several branches can also point to a problem in the harness. When several RoboDojo branches aimed above the workspace, the fix was to correct the shared camera axis convention for back-projection. [Algorithm 1](https://arxiv.org/pdf/2612.41881v1#page=10) · [Appendix C.3](https://arxiv.org/pdf/2612.41881v1#page=38)

### Which failures should change the simulator?

RoboDojo already supplies a world. For a new workcell the authors start from photographs or RGB-D captures and model movable parts with editable scripts. A solid approximation of a socket can seal its opening, making every insertion fail. The reconstruction preserves cavities and tests the clearance between mating parts. The agent can then vary lighting, clutter and layout while retaining the fit. Where interaction video is available, simulated and observed motion guide the choice of friction and other physical parameters. [§2.2](https://arxiv.org/pdf/2612.41881v1#page=6) · [Fig. 5 and Eq. 5](https://arxiv.org/pdf/2612.41881v1#page=7)

After a physical failure the agent compares camera views, joint tracking errors and safety events with simulation. A socket that jams only on hardware calls for checking clearance in the model. If both worlds reproduce the same slip as the other arm moves, the controller may need to keep the first gripper closed. The distinction matters because a better policy for an incorrectly modeled socket could still jam every time on the real one. [Fig. 9 and §2.4.2](https://arxiv.org/pdf/2612.41881v1#page=11) · [§4.4](https://arxiv.org/pdf/2612.41881v1#page=17)

## Evidence

### Did the robot use what it saw?

An early RoboDojo program, v6, reached 84.6% success on 54 configurations with three perturbed layouts each. In 52 of the 54 tasks, code called a perception routine and ignored its output. Across 1,907 calls the audit recovered zero usable 3D segmentation coordinates. Fixed pose assumptions and color rules could carry the program surprisingly far. [Table 9](https://arxiv.org/pdf/2612.41881v1#page=33) · [Appendix C.3](https://arxiv.org/pdf/2612.41881v1#page=39)

Removing the fixed poses in v7 brought success down to 80.9%, even as valid 3D recovery rose to 99.36%. In a replay, shifting the object by 5 mm moved the target above it by 5 mm. Zeroing the mask erased the shift. That test links the observed object to an approach point. The grasp could still miss. In v8 the controller moved opposing contact points onto the observed surface contour, and success reached 87.7% on the 162 trials. [Fig. 24a–b](https://arxiv.org/pdf/2612.41881v1#page=39)

{% assign audit = page.figures[2] %}
{% include paper-figure.html figure=audit lang="en" %}

Increasing the layouts per task from three to thirty exposed 26 timeouts and 13 physics solver crashes. Success fell to 75.9% across 1,620 stress trials. After adding contact checks during descent and maintaining the grasp during dual-arm motion, the authors report 84.7% with zero solver crashes. The final v11 evaluation covered 6,300 episodes, with 22 unstable resets and 31 timeouts. The reported 87.1% averages 54 configurations. Giving equal weight to five capability groups yields 86.6%. [Table 5](https://arxiv.org/pdf/2612.41881v1#page=30) · [Tables 9–10](https://arxiv.org/pdf/2612.41881v1#page=33) · [Appendix C.3](https://arxiv.org/pdf/2612.41881v1#page=39)

### How much did segmentation contribute?

RoboTwin 2.0 puts a simulated dual-arm ALOHA-AgileX robot in scenes with varying distractors, surface textures, lighting and table heights. The robot receives multiple RGB-D views, its own state and an instruction. For the paired comparison the authors matched 41 tasks and ten seeds per task under each scene condition. Each method therefore faced 410 clean and 410 randomized episodes. One grouped points using depth alone. The other used SAM3 to select the target before estimating its 3D geometry. [Appendix A.1](https://arxiv.org/pdf/2612.41881v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.41881v1#page=30)

| RoboTwin 2.0 simulation · [Table 7](https://arxiv.org/pdf/2612.41881v1#page=32) | Clean | Randomized | Average |
| --- | ---: | ---: | ---: |
| Depth clustering · 41 tasks, paired | 71.71% | 50.49% | 61.10% |
| SAM3 · 41 tasks, paired | 92.68% | 92.68% | 92.68% |
| RSI · 50 tasks, 90 unseen seeds per condition | 95.96% | 93.04% | 94.50% |
| RSI · 50 tasks, all 100 seeds per condition | 96.08% | 93.52% | 94.80% |
| Noe-0-Preview · 50 tasks, submitter report | 94.30% | 87.44% | 90.87% |

Subtracting the two paired rows gives a gain of **20.97 percentage points on clean scenes and 42.19 under randomization**. The larger gap comes from depth clustering losing 21.22 points as the scenes change. SAM3 holds the same aggregate success rate across the two sets. Equal rates still allow different episodes to fail. This experiment varies the way the program locates objects. It gives no estimate of the benefit of RSI over an equally funded search with the same perception tools. [Fig. 14b](https://arxiv.org/pdf/2612.41881v1#page=16)

{% assign paired = page.figures[3] %}
{% include paper-figure.html figure=paired lang="en" %}

The 50-task run contains 5,000 episodes per condition. Removing the ten development seeds per task leaves 9,000 episodes across both conditions. That comparison asks how the selected program handles new layouts. The full result beats Noe-0-Preview by 3.93 points. That comparison changes both the policy and the development data, including 2,419 demonstrations for Noe-0-Preview. Only the first two rows isolate the perception change. [Appendix A.1](https://arxiv.org/pdf/2612.41881v1#page=28) · [Table 7](https://arxiv.org/pdf/2612.41881v1#page=32)

### What transfers beyond these tasks?

| Setting | Development and comparison | Reported outcome |
| --- | --- | --- |
| Simulation · single-arm Franka with RGB-D and joint state · [LIBERO, Table 6A](https://arxiv.org/pdf/2612.41881v1#page=31) | v9 saw only Standard during development. v304 used 827 development episodes including perturbations. | v9 scored 72.6% on the Plus subset. Frozen v304 achieved 2,000/2,000 on Standard and 8,797/10,030 on Plus (87.7%). |
| Simulation · single arm with RGB-D, robot state and a raw instruction · [RoboLab-120, Table 6B](https://arxiv.org/pdf/2612.41881v1#page=31) | v9 on one development seed versus v16 on ten seeds | 120/120 versus 961/1,200 (80.08%). On complex tasks v16 succeeded in 108 of 170 attempts. |
| Driving simulation · cameras and ego state through the current time · [NAVSIM, Table 8](https://arxiv.org/pdf/2612.41881v1#page=32) | Lock Track C before testing or select Track D checkpoints with test scores | v1 PDMS on 12,146 scenes was 91.64 versus 95.84. Reactive v2 Combined EPDMS on 5,912 scenes was 39.77 versus 56.98. |
| Physical robot · 7-DoF arm, overhead and wrist RGB-D, joint state · [§4.4](https://arxiv.org/pdf/2612.41881v1#page=17) | The selected code ran through a safety adapter that limits motion without changing the policy. | The authors report insertion, binning and cluttered tabletop work with zero cloud calls. Trial counts and a matched hardware baseline are missing. |

Both the checkpoint and the evaluation set change in the first two rows. To see how the robot copes with LIBERO-Plus perturbations that it never encountered during development, look at v9. In driving the team reused its search procedure and wrote a new planner. It reports Track D as an unsubmitted comparison. The blind Track C numbers answer what happened when the authors had to choose before seeing test scores. [§4.3](https://arxiv.org/pdf/2612.41881v1#page=16) · [Appendix A.1](https://arxiv.org/pdf/2612.41881v1#page=28)

Search took 90 GPU-hours for RoboTwin, with another 76 for frozen evaluation. At deployment, neural inference can still cost more time than a policy that predicts several actions together. On Standard LIBERO the authors measured a median of 5.01 s per episode on an RTX 6000D. They estimate 0.78 s for π0 from an A100 measurement of 86 ms per 25-step chunk and a 227-step episode. Hardware and measurement methods differ. Eliminating cloud calls alone says little about the fastest local option. [Fig. 10f](https://arxiv.org/pdf/2612.41881v1#page=13) · [Table 11](https://arxiv.org/pdf/2612.41881v1#page=35)

## Further Analysis

For a robot using code written in advance, I would keep the replay that moves the object and then clears its mask. It tests whether the next motion depends on that observation even when a fixed guess often succeeds.

**Limitation (authors).** A local VLM can misjudge completion on hardware, so even the feedback used to choose the next repair can be wrong. [§6.1](https://arxiv.org/pdf/2612.41881v1#page=21)

**Proposed check.** Give three searches the same failure records and simulation budget, letting each revise only the socket model, only the controller or both. On held-out layouts, use an independent gauge to check insertion depth after release.

### Related Papers

- [How BennuFork estimates depth from RGB and tests competing revisions on the same RoboDojo layouts](/paper/p/2612.07080/)
- [Why Explicit Intelligence had to reproduce a rolling tray in simulation before changing the robot’s push](/paper/p/2612.26639/)
- [How RePract uses a laser scan after release to select assembly failures for practice](/paper/p/2612.18043/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 카메라 영상을 무시해도 simulation에서 높은 점수를 받을 수 있다. 매번 cloud 모델에 상황 판단을 맡기면 그때마다 호출 비용과 대기 시간이 든다.
- **기여.** Synthoid는 Recursive Self-Improvement(RSI)로 로봇 프로그램을 simulation에서 작성하고 검증한다. 탐색에는 사람의 작업 시연이 필요 없다. 로봇은 채택한 코드로 local perception 모델과 motion planner를 호출한다.
- **Novelty.** 코드를 고치는 agent는 episode가 끝나면 simulator의 내부 기록을 볼 수 있다. 실행 중인 로봇은 실물에서도 얻을 수 있는 신호만 읽는다. 물체를 옮겼을 때 다음 동작이 바뀌는지도 replay로 확인한다.
- **검증.** RoboTwin 2.0의 41개 task에서 조건을 맞춰 비교하자 depth clustering을 SAM3로 바꾸면 success rate가 clean에서 21.0%p, randomized에서 42.2%p 올랐다.
- **한계.** 환경마다 별도로 policy를 탐색했다. 실제 로봇 팔에서 세 가지 작업을 시연했지만 논문에 실물 trial 수가 없어 success rate를 계산하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 달걀을 깨뜨리지 않고 뚜껑까지 닫으려면

RoboDojo의 달걀 포장 task인 `fill_egg_holder`를 보자. 바구니 안의 달걀 네 개를 포장 용기에 한 개씩 옮기고 뚜껑을 닫아야 한다. 일부는 서로 맞닿아 있다. 바구니 벽에 붙은 달걀의 중심을 정확히 알아도 곧바로 집기 어렵다. 달걀과 벽 사이로 gripper 한쪽 끝이 들어갈 공간이 없기 때문이다. RSI가 찾은 프로그램은 먼저 달걀을 바구니 안쪽으로 굴린다. 어디를 집을지 정하기 전에 양쪽에서 집을 수 있는 공간부터 만든다. [부록 C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

양팔 로봇은 세 시점의 RGB-D 영상과 관절·gripper 상태, 언어 지시를 받는다. 위에서 찍은 depth로 현재 테이블의 평면을 구한다. 시작할 때는 로봇에 탑재한 vision-language model(VLM)인 Qwen3-VL-4B를 한 번 호출한다. 이 모델은 바구니와 달걀 포장 용기라는 이름을 알려 준다. 이름을 받아 물체에 해당하는 픽셀을 표시하는 모델은 SAM3다. 프로그램은 그렇게 얻은 mask에 depth를 결합해 각 픽셀을 3D 공간의 점으로 되돌린다. [Tables 1–2](https://arxiv.org/pdf/2612.41881v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.41881v1#page=30) · [부록 C.1](https://arxiv.org/pdf/2612.41881v1#page=36)

1. 바구니 가장자리에 반지름 65–155 mm인 원을 맞추고 포장 용기의 네 홈을 찾는다. 바구니의 x 좌표가 음수면 왼팔을, 나머지는 오른팔을 쓴다. 뒤쪽 줄과 먼 쪽 홈부터 채운다. 앞쪽에 달걀을 먼저 놓으면 그 너머로 팔을 뻗을 때 이미 놓인 달걀이 걸릴 수 있다.
2. 달걀 한 개를 집을 때마다 wrist camera로 다시 본다. 맞닿은 달걀이 하나의 mask로 합쳐졌으면 분리한다. 벽에 붙은 달걀은 안쪽으로 굴린 다음 서로 마주 보는 두 접촉점을 36–42 mm 간격으로 찾는다. 접촉력을 제한한 채 홈에 내려놓을 때는 50 mm/s로 움직인다. 논문에는 접촉력 상한값이 없다.
3. 용기 안의 point cloud에서 달걀에 해당하는 점들이 어떻게 모여 있는지 확인한다. 달걀이 비스듬히 걸려 있으면 다시 눌러 주거나 집어서 바로잡은 뒤 뚜껑을 닫는다. 팔은 경첩을 중심으로 원호를 따라 움직인다. 관측한 점들의 높이 중 95번째 백분위수가 용기 가장자리보다 60 mm 높은 지점 이하면 프로그램은 뚜껑이 닫혔다고 판단한다. [Fig. 23](https://arxiv.org/pdf/2612.41881v1#page=37) · [뚜껑 판정 조건](https://arxiv.org/pdf/2612.41881v1#page=38)

{% assign egg = page.figures[1] %}
{% include paper-figure.html figure=egg lang="ko" %}

높이 기준은 controller가 스스로 확인하는 조건이다. 전체 시도의 성공 여부는 benchmark가 별도로 채점한다. 저자들이 보고한 결과는 **세 seed의 150회 중 110회 성공**, 즉 73.33%다. 깨진 달걀은 없었다. 끝까지 실행한 rollout 138회만 분모에 넣으면 같은 110회 성공이 79.7%가 된다. 빠진 12회 각각의 중단 사유, 이 task의 재시도 한도와 정확한 action 형식은 논문에서 확인할 수 없다. [부록 C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

성공한 한 trial은 438 control step에 24.04초가 걸렸다. 처음 VLM을 부르는 데 0.93초, SAM3를 16회 호출하는 데 총 4.85초, 3D 처리에 약 0.13초가 들었다. 저자가 보고한 inference와 처리 시간 합계 5.92초를 438로 나누면 step당 13.5 ms다. 완료한 138회의 step당 중앙값은 17.6 ms다. Wrist camera 영상으로 segmentation을 한 번 실행하는 데는 282–394 ms가 들었다. 새 mask가 나올 때까지 팔이 얼마나 움직일지 따지려면 이 개별 호출 시간이 필요하다. [Fig. 23b와 부록 C.2](https://arxiv.org/pdf/2612.41881v1#page=37)

### 이 동작들은 어떻게 코드가 됐나

코드를 작성하는 모델은 simulation 실행이 끝나면 그 기록을 보고 수정안을 낸다. 모델의 가중치는 처음부터 끝까지 고정한다. 개별 task의 프로그램은 물체를 살짝 들어서 제대로 집었는지 확인하는 동작처럼 여러 곳에서 다시 쓸 수 있는 skill을 호출한다. 어떤 프로그램을 고치고 각 후보에 몇 번씩 시도할 기회를 줄지는 별도의 절차인 search harness가 정한다. RSI는 task 프로그램, skill library, search harness를 모두 바꿀 수 있다. 채점 규칙과 sensor 접근 범위, 따로 남겨 둔 비공개 평가 사례는 고정한다. [§2.3](https://arxiv.org/pdf/2612.41881v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.41881v1#page=37)

예컨대 offline에서 실패를 분석할 때는 물체의 실제 pose를 보고 어디서 빗나갔는지 확인할 수 있다. 실행 중에는 해당 pose와 미리 저장한 물체 mesh를 읽거나 task ID로 계획을 조회하거나 simulator의 성공 신호를 볼 수 없다. 현재 영상과 로봇 상태로 어디로 갈지 계산해야 한다. 모델은 한 프로그램을 고칠 수도 있고 서로 다른 두 후보가 잘 해결한 부분을 골라 합칠 수도 있다. 다음에 고칠 후보를 고를 때는 점수가 높은 프로그램을 우대하면서도 다른 실패 원인을 탐색하는 후보에 기회를 준다. [Table 2](https://arxiv.org/pdf/2612.41881v1#page=28) · [§2.3.2](https://arxiv.org/pdf/2612.41881v1#page=9)

금지된 입력을 읽거나 접촉 품질이 나쁘거나 영상 검사에서 관측에 맞춰 동작한다는 근거를 보이지 못하면 후보의 점수는 0이다. 검사를 통과한 후보는 오차를 넣지 않은 clean과 보통 수준의 오차를 넣은 nominal의 success rate를 처음에 절반씩 반영해 평가한다. Clean 성적이 기준을 넘으면 clean, nominal, 오차가 큰 harsh의 비중을 각각 20%, 50%, 30%로 바꾼다. Nominal에서는 통신 지연을 60 ms, 하중에 따른 처짐을 2.5 mm로 설정한다. Harsh에서는 둘 다 두 배로 늘리고 depth 오차와 카메라 보정 오차도 키운다. [Eq. 7](https://arxiv.org/pdf/2612.41881v1#page=9) · [Table 3과 Eq. 9](https://arxiv.org/pdf/2612.41881v1#page=29)

수정 전보다 점수가 높아야 새 후보가 남는다. 유용한 동작은 공용 skill library에 넣을 수 있다. 탈락한 시도의 기록도 다음 수정에서 같은 실수를 피할 반례로 남긴다. 탐색 예산을 다 쓰면 살아남은 프로그램 중 점수가 가장 높은 것을 로봇에서 실행한다. 서로 다른 후보가 같은 실수를 반복한다면 공용 도구도 점검한다. 실제로 RoboDojo에서 여러 후보가 작업 영역 위쪽의 허공을 겨냥했을 때는 영상 좌표를 3D로 되돌리는 공용 코드의 카메라 축 방향을 고쳤다. [Algorithm 1](https://arxiv.org/pdf/2612.41881v1#page=10) · [부록 C.3](https://arxiv.org/pdf/2612.41881v1#page=38)

### 어떤 실패에서 simulator를 고쳐야 할까

RoboDojo는 이미 실험할 환경을 제공한다. 새로운 실물 작업대라면 사진이나 RGB-D 영상에서 시작해 움직이는 부품을 수정 가능한 코드로 만든다. 소켓 외곽을 볼록한 덩어리 하나로 근사하면 구멍이 막혀 어떤 방법으로 끼워도 실패할 수 있다. 그래서 구멍의 모양을 살려 모델을 만들고 두 부품이 맞물릴 간극이 있는지 검사한다. 이 조건을 유지하면서 조명과 주변 물체, 배치를 바꾼다. 물체가 움직이는 영상이 있으면 영상 속 움직임과 simulation 결과를 대조해 마찰 등 물리 파라미터를 정한다. [§2.2](https://arxiv.org/pdf/2612.41881v1#page=6) · [Fig. 5와 Eq. 5](https://arxiv.org/pdf/2612.41881v1#page=7)

실물에서 실패하면 agent는 카메라 영상과 관절 추종 오차, 안전 장치가 작동한 기록을 simulation과 대조한다. 실물에서만 소켓이 걸린다면 우선 모델의 간극을 점검한다. 반대쪽 팔을 움직일 때 물체가 미끄러지는 현상이 양쪽에서 똑같이 나타난다면 먼저 집은 gripper를 계속 닫아 두도록 controller를 고쳐 볼 수 있다. 소켓을 잘못 모델링한 채 그 안에서만 성적을 높이면 실제 소켓에는 여전히 매번 걸릴 수 있다. [Fig. 9와 §2.4.2](https://arxiv.org/pdf/2612.41881v1#page=11) · [§4.4](https://arxiv.org/pdf/2612.41881v1#page=17)

## 검증 결과

### 로봇은 카메라로 본 것을 실제로 썼나

RoboDojo의 초기 프로그램 v6는 54개 조건에서 배치를 세 개씩 바꿔가며 시험했을 때 success rate가 84.6%였다. 그런데 실행 기록을 열어 보자 54개 중 52개 task에서 perception 함수를 호출만 하고 반환값은 쓰지 않았다. 호출 1,907회에서 segmentation으로 얻은 유효한 3D 좌표는 하나도 없었다. 물체가 정해진 위치에 있을 것이라는 가정과 색상 규칙만으로도 상당수의 task를 해결할 수 있었다. [Table 9](https://arxiv.org/pdf/2612.41881v1#page=33) · [부록 C.3](https://arxiv.org/pdf/2612.41881v1#page=39)

고정된 pose 정보를 없앤 v7에서는 success rate가 80.9%로 떨어졌지만 유효한 3D 좌표를 얻은 비율은 99.36%로 올랐다. Replay에서 물체를 5 mm 옮기자 물체 위의 접근 목표도 5 mm 움직였다. Mask를 모두 지우니 접근 목표의 이동량은 0 mm가 됐다. 이 검사로 확인한 것은 관측한 물체에 따라 접근점이 바뀐다는 사실이다. 집을 때 양쪽 끝이 물체 표면에 제대로 닿을지는 여전히 남은 문제다. v8에서 서로 마주 보는 두 접촉점을 관측한 표면의 윤곽에 맞추자 162회에서 success rate가 87.7%가 됐다. [Fig. 24a–b](https://arxiv.org/pdf/2612.41881v1#page=39)

{% assign audit = page.figures[2] %}
{% include paper-figure.html figure=audit lang="ko" %}

Task마다 배치를 세 개에서 30개로 늘리자 허용된 step 수를 넘긴 경우가 26회, 물리 계산을 담당하는 solver가 멈춘 경우가 13회 나왔다. 이렇게 조건을 넓힌 1,620회에서 success rate는 75.9%로 내려갔다. 하강 도중 접촉을 확인하고 양팔이 움직이는 동안 잡은 물체를 놓치지 않도록 고치자 84.7%로 올랐고 solver 중단도 없어졌다. 최종 v11의 6,300회 평가에서는 불안정한 초기화가 22회, step 한도 초과가 31회였다. 54개 조건에 같은 비중을 둔 평균은 87.1%다. 다섯 가지 능력 범주에 같은 비중을 주면 86.6%가 된다. [Table 5](https://arxiv.org/pdf/2612.41881v1#page=30) · [Tables 9–10](https://arxiv.org/pdf/2612.41881v1#page=33) · [부록 C.3](https://arxiv.org/pdf/2612.41881v1#page=39)

### Segmentation을 쓰면 얼마나 달라지나

RoboTwin 2.0에서는 양팔 로봇 ALOHA-AgileX를 simulation에 놓고 주변 물체와 표면 무늬, 조명, 테이블 높이를 바꾼다. 로봇은 여러 시점의 RGB-D 영상과 자체 상태, 언어 지시를 받는다. 저자들은 두 방법을 비교할 때 각 환경에서 41개 task와 task당 열 개의 seed를 맞췄다. 방법마다 clean 410회와 randomized 410회씩 실행한 셈이다. 한쪽은 depth만으로 점들을 묶었다. 다른 쪽은 SAM3로 목표 물체를 골라낸 뒤 그 물체의 3D 형상을 추정했다. [부록 A.1](https://arxiv.org/pdf/2612.41881v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.41881v1#page=30)

| RoboTwin 2.0 simulation · [Table 7](https://arxiv.org/pdf/2612.41881v1#page=32) | Clean | Randomized | 평균 |
| --- | ---: | ---: | ---: |
| Depth clustering · 41개 task, 같은 seed | 71.71% | 50.49% | 61.10% |
| SAM3 · 41개 task, 같은 seed | 92.68% | 92.68% | 92.68% |
| RSI · 50개 task, 조건별 미사용 seed 90개 | 95.96% | 93.04% | 94.50% |
| RSI · 50개 task, 조건별 전체 seed 100개 | 96.08% | 93.52% | 94.80% |
| Noe-0-Preview · 50개 task, 제출자 보고 | 94.30% | 87.44% | 90.87% |

첫 두 행을 비교하면 SAM3를 쓸 때 success rate가 **clean에서 20.97%p, randomized에서 42.19%p** 높다. 환경이 바뀔 때 depth clustering의 success rate가 21.22%p 떨어져 차이가 커졌다. SAM3를 쓴 쪽은 두 환경에서 전체 success rate가 같았다. 그래도 개별 episode에서 어떤 시도에 실패했는지는 서로 다를 수 있다. 이 실험에서 바꾼 것은 프로그램이 물체를 찾는 방식이다. 같은 perception 도구와 같은 탐색 예산을 쓰는 다른 방법에 비해 RSI 자체가 얼마나 유리한지는 여기서 알 수 없다. [Fig. 14b](https://arxiv.org/pdf/2612.41881v1#page=16)

{% assign paired = page.figures[3] %}
{% include paper-figure.html figure=paired lang="ko" %}

50개 task 전체를 평가할 때는 환경별로 5,000회씩 실행했다. Task마다 개발에 쓴 seed 열 개를 빼면 두 환경을 합쳐 9,000회가 남는다. 이 비교로는 채택한 코드가 개발 중 보지 못한 배치에서도 통하는지 살필 수 있다. 전체 평균에서 Noe-0-Preview와 벌어진 3.93%p에는 policy의 차이와 Noe-0-Preview가 쓴 demonstration 2,419개 등 개발 자료의 차이도 함께 들어간다. Perception만 바꿔 비교한 값은 첫 두 행에서 읽어야 한다. [부록 A.1](https://arxiv.org/pdf/2612.41881v1#page=28) · [Table 7](https://arxiv.org/pdf/2612.41881v1#page=32)

### 다른 환경으로 무엇이 옮겨 가나

| 환경 | 개발 및 비교 조건 | 논문이 보고한 결과 |
| --- | --- | --- |
| Simulation · RGB-D와 관절 상태를 읽는 단일 팔 Franka · [LIBERO, Table 6A](https://arxiv.org/pdf/2612.41881v1#page=31) | v9는 Standard만 보고 개발했다. v304는 여러 교란 조건을 포함한 개발용 episode 827개를 썼다. | v9는 Plus 일부에서 72.6%였다. 고정한 v304는 Standard 2,000/2,000, Plus 8,797/10,030(87.7%)이었다. |
| Simulation · RGB-D와 로봇 상태, 자연어 지시를 쓰는 단일 팔 · [RoboLab-120, Table 6B](https://arxiv.org/pdf/2612.41881v1#page=31) | 개발용 seed 하나로 평가한 v9와 열 개로 평가한 v16 | 각각 120/120, 961/1,200(80.08%)이었다. v16에서 복잡한 task는 170회 중 108회 성공했다. |
| 주행 simulation · 현재까지의 카메라 영상과 차량 상태 · [NAVSIM, Table 8](https://arxiv.org/pdf/2612.41881v1#page=32) | 평가 전 checkpoint를 고정한 Track C와 test 점수를 보고 고른 Track D | v1의 12,146개 장면에서 PDMS는 91.64와 95.84였다. 주변 차가 반응하는 v2의 5,912개 장면에서 Combined EPDMS는 39.77과 56.98이었다. |
| 실물 로봇 · 7-DoF 팔과 상부 및 손목 RGB-D, 관절 상태 · [§4.4](https://arxiv.org/pdf/2612.41881v1#page=17) | Policy 코드는 그대로 두고 안전을 위해 움직임을 제한하는 adapter를 거쳤다. | 저자들은 부품 삽입, 용기에 나눠 담기, 물체가 뒤섞인 테이블 위 조작을 cloud 호출 없이 수행했다고 보고했다. 실물 trial 수와 같은 조건의 baseline은 제시하지 않았다. |

첫 두 행에서는 checkpoint와 평가에 쓴 사례가 함께 바뀐다. LIBERO-Plus의 교란을 미리 접하지 않은 채 얼마나 잘 대응하는지 보려면 v9가 적절하다. 주행에서는 탐색 절차를 가져가 새 planner를 만들었다. 저자들이 Track D에 제시한 값은 공식 제출 없이 비교한 점수다. Test 점수를 보기 전에 하나를 골라야 할 때의 결과는 Track C에서 읽을 수 있다. [§4.3](https://arxiv.org/pdf/2612.41881v1#page=16) · [부록 A.1](https://arxiv.org/pdf/2612.41881v1#page=28)

RoboTwin에서는 탐색에 90 GPU-hours가 들고 코드를 고정해 평가하는 데 76 GPU-hours가 더 들었다. 배포 뒤에도 여러 action을 한 번에 예측하는 policy가 inference 시간을 더 적게 쓸 수 있다. Standard LIBERO에서 저자들이 RTX 6000D로 측정한 episode당 중앙값은 5.01초다. π0의 경우 A100에서 25 step짜리 action chunk를 예측하는 데 걸린 86 ms를 227 step에 맞춰 환산하면 0.78초다. 장비와 측정 방식이 다르다. Cloud 호출이 없다는 사실만으로 어떤 local policy가 가장 빠른지 판단하기는 어렵다. [Fig. 10f](https://arxiv.org/pdf/2612.41881v1#page=13) · [Table 11](https://arxiv.org/pdf/2612.41881v1#page=35)

## 추가 분석

미리 짜 둔 코드로 움직이는 로봇에 필자가 가져오고 싶은 검사는 물체를 옮긴 뒤 mask를 지워 보는 replay다. 위치를 미리 정해도 자주 성공하는 환경에서 다음 동작이 실제 관측에 따라 바뀌는지 알 수 있다.

**한계(저자).** 실물에서 local VLM이 작업 완료 여부를 잘못 판단하면 다음 수정을 결정하는 근거부터 틀릴 수 있다. [§6.1](https://arxiv.org/pdf/2612.41881v1#page=21)

**확인 제안.** 같은 실패 기록과 simulation 예산으로 소켓 모델만 고친 경우, controller만 고친 경우, 둘 다 고친 경우를 준비한다. 개발 때 보지 못한 배치에서 부품을 놓은 뒤 실제로 얼마나 깊이 들어갔는지 별도 계측기로 비교한다.

### 관련 논문

- [BennuFork가 RGB에서 depth를 추정하고 같은 RoboDojo 배치에서 코드 수정안을 비교한 방법](/paper/p/2612.07080/)
- [Explicit Intelligence가 미는 동작을 고치기 전에 받침대가 굴러가는 현상부터 simulation에 재현한 이유](/paper/p/2612.26639/)
- [RePract가 부품을 놓은 뒤 laser로 검사해 다시 연습할 조립 실패를 고르는 과정](/paper/p/2612.18043/)
