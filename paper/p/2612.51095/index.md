---
layout: paper-brief
nav_exclude: true
section: paper
title: "Generalization Under Imperfect Geometry: An Empirical Study of LLM-Based Robot Coding Agents"
description: "Astra 6.2 solved 33 of 36 LIBERO-PRO trials with reported camera positions off by 70.3–78.4 mm. Grasp trajectories show where the extra steps went."
paper_id: arxiv:2612.51095
permalink: /paper/p/2612.51095/
comment_id: paper-2612.51095
date: '2027-01-01'
published_on: '2026-12-31'
language: en
comments: true
authors: ["Qingxiang Zhu", "Junjie Lu", "Chuheng Zhang", "Yaowei Zheng", "Chonghan Liu", "Ge Zhang"]
affiliations: ["RobotX-Team", "MSRA", "LlamaFactory", "University of California, Los Angeles", "Tokenwave.AI"]
venue: "arXiv preprint (cs.RO, cs.CL)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.51095v1"
aliases: ["Generalization Under Imperfect Geometry", "Composer"]
resource_links:
  - label: PDF
    url: "https://arxiv.org/pdf/2612.51095v1"
  - label: Project blog
    url: "https://qingxiangzhu0618.github.io/Geometry-robustness-blog/"
summary: "With every camera reporting a position about 7–8 cm off, Astra 6.2 still completed 33 of 36 simulated LIBERO-PRO trials. On five tasks, 87% of its extra steps came before the object was visibly in the gripper."
summary_ko: "모든 카메라가 실제 위치에서 약 7–8 cm 벗어난 좌표를 알려 줘도 Astra 6.2는 LIBERO-PRO simulation 36회 중 33회 성공했다. 별도로 살펴본 5개 task에서 늘어난 step의 87%는 gripper가 물체를 잡았다고 영상으로 확인하기 전에 쓰였다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.3d-perception, contribution.empirical-analysis, artifact.evaluation-protocol, family.llm, family.vlm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, goal.robustness, goal.generalization]
featured_tags: [system.rua, robust.calibration-drift, probe.input-perturbation, bench.libero-pro, contribution.empirical-analysis]
conditions:
  - label: "Astra 6.2 · full geometry · 200 LIBERO-PRO, 316 fixed-base RoboCasa and 88 VLABench tasks, one trial each"
    source: "§§1–2.3, 3.1–3.2, Tables 1–3, pp. 2–5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, bench.vlabench, evalcoverage.multi-task-evaluation, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Astra 6.2 · RGB-only · same 604 starts without depth, calibration or projection tools"
    source: "§2.1, §§3.1–3.2, Tables 1–3, pp. 3–5"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, bench.vlabench, evalcoverage.multi-task-evaluation, action.policy-code, action.gripper-command, frame.world-frame, execution.closed-loop, protocol.closed-loop-rollout, ablation.sensor-dropout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "Astra 6.2, Astra 6.0 and GPT-6.1 SOL · 12 LIBERO-PRO starts per model with full geometry"
    source: "Fig. 1A–B, Table 1, §3.2, Tables 4–6, pp. 3–6"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Same three models · 12 LIBERO-PRO starts per model with RGB and proprioception"
    source: "Fig. 1A, Table 1, §3.2, Table 4, pp. 3–6"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Three models · LIBERO-PRO camera translation bias · 12 tasks and three directions per nonzero scale per model"
    source: "§1, Fig. 1B, §§2.1–2.3, 3.3, Tables 4–6, pp. 2–6"
    tags: [evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, cameraview.multi-view, frame.world-frame, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, robust.calibration-drift, probe.input-perturbation, probe.stress-test, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Three models · LIBERO-PRO camera orientation · fresh 0°, 1° and 5° trials on the same 12 starts"
    source: "§1, Fig. 1C, §2.2, §3.3.1, Tables 5–6, pp. 2–6"
    tags: [evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, cameraview.multi-view, frame.camera-frame, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, robust.calibration-drift, probe.input-perturbation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Astra 6.2 · fixed-base RoboCasa manipulation · joint RGB and depth resolution, 224 and 512 px, 632 trials each"
    source: "§3.1, Fig. 3, §3.4, Table 7, pp. 4–5 and 7"
    tags: [evalenv.simulation, evalcoverage.multi-task-evaluation, embodiment.fixed-base-arm, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, robust.visual-shift, probe.input-perturbation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Astra 6.2 · recorded full and RGB-only trajectories · 200 LIBERO-PRO, 300 RoboCasa and 79 VLABench pairs"
    source: "§2.3, Fig. 4, §3.5, Table 8, pp. 4, 7–8"
    tags: [evalenv.simulation, bench.libero-pro, bench.vlabench, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, alignment.paired, statistics.paired-trials]
  - label: "Astra 6.2 · five LIBERO tasks · trajectory split at visual grasp confirmation, directions averaged within task"
    source: "§3.5.1, Fig. 5, Table 9, pp. 8–9"
    tags: [evalenv.simulation, bench.libero, task.reaching, task.grasping, robust.calibration-drift, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, alignment.paired, statistics.paired-trials]
  - label: "Astra 6.2 · RoboCasa trajectory analysis with both repetitions complete at both resolutions · 293 tasks, 586 pairs"
    source: "§3.5.2, Table 10, p. 9"
    tags: [evalenv.simulation, embodiment.fixed-base-arm, robust.visual-shift, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, alignment.paired, statistics.paired-trials]
figures:
  - image: "/paper/p/2612.51095/images/figure-1-interventions.png"
    alt:
      en: "Success rate, token use and simulator steps under geometry removal, translation bias, rotation error and resolution changes."
      ko: "기하 정보 제거, translation bias, 회전 오차, 해상도 변화에 따른 success rate와 token 사용량, simulator step 수."
    caption:
      en: "Follow the blue line down column A. Astra 6.2 solves all 12 tasks in both conditions, but the RGB-only runs take 1.24 times as many steps. Column B uses full geometry as its reference. Column D starts at 224 pixels."
      ko: "A열의 파란 선을 위에서 아래로 보면 Astra 6.2는 두 조건 모두 12개 task를 풀었지만 RGB-only에서 step이 1.24배 들었다. B열의 기준은 full geometry이고 D열은 224 px이다."
    locator: "Fig. 1 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.51095v1#page=3"
  - image: "/paper/p/2612.51095/images/figure-4-path-and-turns.png"
    alt:
      en: "Blue and green bars show shorter gripper paths per motion cell and more decisions per task without explicit geometry in all three suites."
      ko: "세 환경에서 기하 정보를 빼자 motion cell당 gripper 경로는 짧아지고 task당 의사결정은 늘어난 모습."
    caption:
      en: "Compare the first pair of bars in each panel. On LIBERO-PRO, Astra 6.2 moves about half as far per motion cell, while the mean number of turns rises from 7.7 to 11.1."
      ko: "양쪽의 첫 막대 쌍을 비교해 보자. LIBERO-PRO에서 Astra 6.2가 motion cell 하나로 이동한 거리는 절반 가까이 줄고 평균 turn 수는 7.7회에서 11.1회로 늘었다."
    locator: "Fig. 4 · PDF p. 7"
    source: "https://arxiv.org/pdf/2612.51095v1#page=7"
  - image: "/paper/p/2612.51095/images/figure-5-grasp-confirmation.png"
    alt:
      en: "Gripper displacement per simulator step in three successive portions of each phase, before and after a saved frame confirms a grasp."
      ko: "물체를 잡은 모습이 남은 frame을 기준으로 전후 구간을 각각 삼등분해 표시한 step당 gripper 변위."
    caption:
      en: "In the middle third of panel A, compare orange at 1× with black at 10×. Each third contains an equal fraction of that phase’s steps. The number of steps varies by condition."
      ko: "A의 가운데 구간에서 주황색 1×와 검은색 10×를 비교해 보자. 각 구간은 해당 phase의 step 수를 3등분한 것으로, 조건마다 실제 step 수는 다르다."
    locator: "Fig. 5 · PDF p. 8"
    source: "https://arxiv.org/pdf/2612.51095v1#page=8"
---

## At a Glance

- **Problem.** Two cameras can agree on a grasp point several centimeters away from the object. Asking again can reproduce the same error.
- **Contribution.** The authors measure how often robot coding agents finish a task when camera geometry is missing or wrong, and how much extra work that takes.
- **Novelty.** They shift the coordinates returned by every camera while keeping the rendered scene intact. They then split recorded motions at a frame that shows the gripper holding or lifting the object.
- **Evidence.** With the largest translation bias on 12 simulated LIBERO-PRO tasks, Astra 6.2, Astra 6.0 and GPT-6.1 SOL completed 33, 31 and 18 of 36 trials, respectively.
- **Limitation.** Short movements give an agent more chances to see a miss. The experiments leave open how often a new image actually changed the next move.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Where will the fingers close if both cameras agree?

Take the paper’s example, `robot.grasp_lift(xyz, approach=0.07, lift=0.09)`. The robot-use agent writes this line of Python. It chooses where to close the fingers, how far to approach and how far to lift. Composer, an extension of HexaShell, connects that code to a controller. The controller can carry out the whole motion before the model makes another decision. The most consequential choice may already be in the first argument, `xyz`. Where did that point come from? [§1, RQ1](https://arxiv.org/pdf/2612.51095v1#page=2) · [§2](https://arxiv.org/pdf/2612.51095v1#page=3)

With full geometry, the model gets RGB images, depth and the camera parameters. The intrinsics tell it which direction a pixel represents. The extrinsics place the camera in the world. A tool can use the depth to locate a point along the viewing ray and transform it into world coordinates. With two views, another tool can triangulate the point by finding where the viewing rays meet. The robot separately reports its own position, orientation and gripper state through proprioception. [Table 1](https://arxiv.org/pdf/2612.51095v1#page=3)

For the translation experiment the authors draw one vector per task and noise seed. They choose a direction uniformly on a sphere and scale a reference distance drawn from 7.02–7.94 mm by 1, 3, 5 or 10. At each capture they start with the camera’s current pose, so a moving wrist can still change the view. Every camera reports its position with the same world-frame offset for the entire episode. The simulator still renders RGB and depth from the correct poses. Two viewing rays translated together can meet perfectly at the wrong location. Repeating that measurement will reproduce the bias. [§2.2](https://arxiv.org/pdf/2612.51095v1#page=4)

Consider a one-dimensional example to see what the agent can recover. These numbers illustrate the intervention. Suppose the fingers are at 250 mm and the target is at 300 mm along the world x-axis. Add 75 mm to every reported camera position. The reconstructed fingers now sit at 325 mm and the target at 375 mm. Subtract the two reconstructed coordinates and the target is still 50 mm ahead. But compare the camera target of 375 mm with the robot’s own reading of 250 mm and the apparent gap is 125 mm. Sending 375 mm straight to the controller would put the closure point 75 mm beyond the target.

### What can the agent learn from a move?

Composer returns execution feedback. On the next turn the model can see where the fingers actually went relative to the object. If a new image shows a miss, the agent has an opportunity to change the next target. If the object moves with the fingers, it has evidence of a grasp. Each task keeps its original success criteria. A visible grasp can be an intermediate event in a trial that still fails. The paper gives the sample call and aggregate outcomes. It leaves open when the model detected the error and gives no fixed retry rule. [§§2.1–2.2](https://arxiv.org/pdf/2612.51095v1#page=3) · [§3.5.1](https://arxiv.org/pdf/2612.51095v1#page=8)

The distinction matters for measuring feedback. One **turn** is a model decision. Its Python **cell** can call several tools. A **native step** advances the simulator once. To measure travel within a cell, the authors add up distances between successive gripper positions. An approach and retreat can end at the starting point and still contribute substantial travel. Only cells that move the gripper enter the mean path per motion cell. The turn count includes decisions that yield no motion. A change in either average tells us little on its own about how many images the model used. [§2.3](https://arxiv.org/pdf/2612.51095v1#page=4)

### What happens when the coordinates disappear?

In the RGB-only condition, the agent loses depth, camera calibration and functions including `to_world`, `project_points` and `triangulate`. It retains RGB, proprioception, the contact observation mechanism, primitive and composite actions and the native action budget. It can still command a point in robot or world coordinates. This intervention removes several ways to compute the point together. In [HexaShell’s RoboDojo tests with calibration available and the geometry functions removed](/paper/p/2610.23479/), the agent could write its own ray intersection code. Here it also loses the parameters that code would need. [§2.1](https://arxiv.org/pdf/2612.51095v1#page=3)

## Findings

### How much work goes into the same score?

The broad comparison covers 604 tasks. All evaluations in this paper use simulation. Astra 6.2 attempts each once with full geometry and once with RGB and proprioception, for 1,208 episodes. The authors fix the task lists before evaluation and pair the initial states. Their RoboCasa catalog covers fixed-base manipulation and excludes navigation. It has a different task mix from the official 50-task leaderboard. [Table 2](https://arxiv.org/pdf/2612.51095v1#page=4) · [§§3.1–3.2, Table 3](https://arxiv.org/pdf/2612.51095v1#page=5)

| Simulation · Astra 6.2 | Full geometry | RGB-only | Success change | Token change |
| --- | --- | --- | --- | --- |
| LIBERO-PRO | 184/200 | 175/200 | −4.50 pp | +71.1% |
| RoboCasa | 112/316 | 92/316 | −6.33 pp | +4.0% |
| VLABench | 52/88 | 52/88 | 0.00 pp | +21.1% |

VLABench makes the cost visible. The two runs yield equal numbers of successes, yet the RGB-only condition consumes a fifth more tokens. The counts alone leave open whether exactly the same tasks succeeded. Even on the separate 12-task LIBERO-PRO set where Astra 6.2 solved every task both ways, mean native steps rose from 164.3 to 203.8. Figure 1 averages over all episodes, failures included. A simulator step measures work in the environment. Converting that count to elapsed time would also require knowing how long the model spent deciding. [§3.2](https://arxiv.org/pdf/2612.51095v1#page=5) · [§2.3](https://arxiv.org/pdf/2612.51095v1#page=4)

{% assign path_figure = page.figures[1] %}
{% include paper-figure.html figure=path_figure lang="en" %}

For the motion comparison, both runs had to require action at the start and finish normally. On 200 LIBERO-PRO pairs, mean travel per motion cell fell from 27.6 to 14.9 cm while turns per task rose from 7.72 to 11.06. The same pattern appears in the 300 eligible RoboCasa pairs and 79 VLABench pairs. Yet RoboCasa’s mean native steps fell from 889.5 to 785.1. More decisions can accompany less simulator work. A useful comparison is [JustRUA’s deliberate 20-step cap on each planned move](/paper/p/2611.16009/). Here the shorter paths emerge when the available information changes. [Fig. 4](https://arxiv.org/pdf/2612.51095v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.51095v1#page=8)

### Which model loses the least under a fixed bias?

On the 12-task set all three models receive the same translation vectors. One clean trial per task gives 12 trials per model. At each nonzero level, three directions per task give 36. The largest sampled offsets span 70.3–78.4 mm. The last column below removes the geometry tools entirely. [§2.2](https://arxiv.org/pdf/2612.51095v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.51095v1#page=6)

| LIBERO-PRO · successes | Full | 1× | 3× | 5× | 10× | RGB-only |
| --- | --- | --- | --- | --- | --- | --- |
| Astra 6.2 | 12/12 | 36/36 | 34/36 | 32/36 | 33/36 | 12/12 |
| Astra 6.0 | 11/12 | 32/36 | 26/36 | 29/36 | 31/36 | 8/12 |
| GPT-6.1 SOL | 10/12 | 30/36 | 25/36 | 24/36 | 18/36 | 3/12 |

At 3×, Astra 6.0 beats SOL by one success. Relative to its own clean score, Astra 6.0 loses 19.44 percentage points and SOL loses 13.89. The authors rank models by absolute success under bias. Between those two models, SOL would win on the size of the drop. The effect of increasing the bias also varies. Astra 6.2 completes one more trial at 10× than at 5×. From 1× to 10× its mean native steps rise from about 173 to 227 and token use increases by 118.6%. The baseline for that token comparison is 1×, whereas Figure 1B uses full geometry. [§3.3](https://arxiv.org/pdf/2612.51095v1#page=6)

Rotating the reported wrist and external camera poses about their centers changes the viewing directions used in the calculation. The authors keep the rendered views, starting states and Composer prompt fixed and run a fresh zero-degree control. This time each model attempts each task once per angle. Across the three models, success falls from 33/36 at 0° to 32/36 at 1° and 25/36 at 5°. Astra 6.0 and SOL tie at 7/12 at 5°, while Astra 6.2 reaches 11/12. The 36 trials per angle now pool models, whereas each translation column gives 36 biased trials per model. [Tables 5–6](https://arxiv.org/pdf/2612.51095v1#page=6)

### Where did the extra steps go?

For five LIBERO tasks the authors mark a saved frame showing the object held or lifted. They count steps on either side of that frame, average the three bias directions within a task and give each task equal weight. Before visual confirmation, Astra 6.2 averages 66.0 steps with clean geometry and 112.7 at 10×. After confirmation the means are 50.0 and 57.0. Of the 53.7 extra steps per trial, 46.7 came before the frame that showed a successful grasp. Dividing 46.7 by 53.7 gives the reported 87%. It describes where the agent spent the additional steps across five tasks. The experiment never counted how many failed grasps a new image prevented. [Table 9](https://arxiv.org/pdf/2612.51095v1#page=8) · [§3.5.1](https://arxiv.org/pdf/2612.51095v1#page=9)

{% assign grasp_figure = page.figures[2] %}
{% include paper-figure.html figure=grasp_figure lang="en" %}

The authors divide each phase into thirds by step count. In the middle third before confirmation, mean displacement per step falls from 8.90 to 7.94 to 6.57 to 4.81 mm as bias rises through 1×, 3×, 5× and 10×. The average includes stationary steps and finger closure. A gripper that pauses more often can therefore lower this number even if it moves just as quickly while traveling. The results are consistent with a more gradual approach. They cannot tell us which pauses gave the model useful visual feedback. [Fig. 5](https://arxiv.org/pdf/2612.51095v1#page=8)

### Does a less detailed image also shorten the reach?

In a separate RoboCasa experiment the authors keep initial states, prompts, tools and controller fixed and change RGB and depth resolution together. With two attempts per task at each resolution, Astra 6.2 improves from 206/632 at 224 pixels to 239/632 at 512 pixels. The 5.22-point gain costs 49.9% more tokens while mean native steps rise just 0.6%. The study cannot separate the value of a sharper color image from that of a finer depth map. [Table 7](https://arxiv.org/pdf/2612.51095v1#page=7)

Requiring complete trajectories and a need to act in both repetitions at both resolutions leaves 293 tasks and 586 pairs. The authors average repetitions within each task. At 224 pixels the model makes 17.22 decisions per episode against 16.31 at 512 pixels. The paths per motion cell are 47.15 and 47.72 cm, a difference of just 0.57 cm. The lower resolution elicited extra decisions with little change in travel between them. [Table 10](https://arxiv.org/pdf/2612.51095v1#page=9)

## Further Analysis

A useful way to study a suspect grasp coordinate is to vary what the tools report while preserving what the gripper and object look like together. While [Bayesian-RUA estimates a depth bias from two views](/paper/p/2612.22791/), a shared world translation here can preserve agreement between views, making the independent robot state especially informative.

**Limitation (authors).** Moving a physical camera would also change the image, and the contribution of fresh images between motions remains untested. [§§5–6](https://arxiv.org/pdf/2612.51095v1#page=10)

**Proposed check.** With identical starting views, live proprioception and equal step budgets in RGB-only trials, compare first-grasp and final task success when the agent gets fresh images after each approach or only after the first closure.

### Related Papers

- [How PhaseRUA uses images from before closure, after closure and after a test lift to decide whether transport can begin](/paper/p/2612.48877/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 두 카메라가 모두 물체에서 몇 cm 벗어난 곳을 파지점으로 가리킬 수 있다. 같은 방법으로 다시 재면 오차도 그대로 남는다.
- **기여.** 카메라의 기하 정보가 없거나 틀렸을 때 robot coding agent가 얼마나 자주 과제를 끝내며 그 과정에서 얼마나 더 움직이고 계산하는지 측정했다.
- **Novelty.** 화면은 그대로 두고 모든 카메라가 보고하는 좌표에 같은 오차를 더했다. 이후 물체를 잡거나 들어 올린 모습이 보이는 frame을 기준으로 동작을 나눠 분석했다.
- **검증.** LIBERO-PRO simulation 12개 task에서 가장 큰 translation bias를 주자 Astra 6.2, Astra 6.0, GPT-6.1 SOL은 각각 36회 중 33회, 31회, 18회 성공했다.
- **한계.** 움직임을 짧게 나누면 파지가 어긋난 모습을 볼 기회가 늘어난다. 새 영상 때문에 다음 동작을 바꾼 횟수는 이 실험으로 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 두 카메라의 판단이 일치하면 손가락은 어디서 닫힐까?

논문에 나온 `robot.grasp_lift(xyz, approach=0.07, lift=0.09)`라는 Python 한 줄에서 시작해 보자. 이 코드를 쓰는 robot-use agent는 어디서 손가락을 닫을지, 얼마나 접근하고 들어 올릴지를 정한다. HexaShell을 확장한 Composer가 이 코드를 controller에 연결한다. 모델이 다음 결정을 내리기 전에 controller가 접근부터 들어 올리기까지 한꺼번에 실행할 수 있다. 그때 파지의 성패를 좌우할 수 있는 첫 번째 인자 `xyz`는 어디서 왔을까? [§1, RQ1](https://arxiv.org/pdf/2612.51095v1#page=2) · [§2](https://arxiv.org/pdf/2612.51095v1#page=3)

Full geometry 조건에서는 모델에 RGB 영상과 depth, 카메라 파라미터를 준다. 카메라 내부 파라미터인 intrinsics는 특정 픽셀이 어느 방향을 가리키는지 알려 준다. 외부 파라미터인 extrinsics는 카메라가 세계 좌표계의 어디에서 어느 쪽을 보는지 정한다. 좌표 도구는 픽셀을 지나는 광선 위에서 depth에 해당하는 점을 찾아 세계 좌표로 옮긴다. 두 시점이 있으면 각각의 광선이 만나는 지점을 구하는 triangulation도 쓸 수 있다. 이와 별개로 로봇은 자신의 위치와 방향, gripper 상태를 알려 준다. 이처럼 로봇이 자기 상태를 감지한 정보가 proprioception이다. [Table 1](https://arxiv.org/pdf/2612.51095v1#page=3)

Translation bias 실험에서 저자들은 task와 noise seed 조합마다 벡터 하나를 뽑는다. 구면에서 방향을 균일하게 뽑고 7.02–7.94 mm 범위에서 뽑은 기준 거리에 1, 3, 5, 10 중 하나를 곱한다. 촬영할 때마다 현재 카메라 pose에서 출발하므로 손목이 움직이면 시야도 바뀐다. 한 episode 동안 모든 카메라가 보고하는 위치에 세계 좌표계 기준으로 똑같은 벡터를 더한다. Simulator는 여전히 정확한 pose로 RGB와 depth를 렌더링한다. 두 광선을 나란히 옮기면 원래 교점에서 벗어난 곳에서 두 광선이 정확히 만날 수 있다. 같은 측정을 반복해도 이 오차는 남는다. [§2.2](https://arxiv.org/pdf/2612.51095v1#page=4)

무엇을 복원할 수 있는지 x축 하나만 놓고 계산해 보자. 다음 숫자는 실험 방식을 설명하기 위한 예시다. 손가락이 250 mm, 목표가 300 mm 지점에 있다고 하자. 모든 카메라 위치에 75 mm를 더해 알려 주면 영상에서 복원한 손가락은 325 mm, 목표는 375 mm에 놓인다. 두 좌표를 빼면 여전히 목표가 손가락보다 50 mm 앞이다. 그런데 영상에서 구한 목표 375 mm와 로봇이 직접 알려 준 손가락 위치 250 mm를 비교하면 125 mm를 전진해야 할 것처럼 보인다. Controller에 375 mm를 그대로 보내면 손가락이 닫히는 지점은 실제 목표보다 75 mm 더 앞에 놓인다.

### 한 번 움직이고 나면 무엇을 알 수 있나?

Composer가 실행 결과를 돌려주면 다음 turn에 모델은 손가락이 물체를 기준으로 실제 어디까지 갔는지 볼 수 있다. 새 영상에 손가락이 물체 옆으로 빗나간 모습이 보이면 다음 목표를 고칠 기회가 생긴다. 손가락을 따라 물체가 함께 올라오면 잡았다는 근거가 된다. 저자들은 task별 성공 판정 기준을 그대로 유지했다. 중간에 파지가 확인돼도 이후 작업에서 실패할 수 있다. 논문에서 확인할 수 있는 것은 위 호출 예시와 집계 결과다. 모델이 어느 turn에 오차를 알아차렸는지는 알 수 없고, 저자들이 정해 둔 재시도 규칙도 명시돼 있지 않다. [§§2.1–2.2](https://arxiv.org/pdf/2612.51095v1#page=3) · [§3.5.1](https://arxiv.org/pdf/2612.51095v1#page=8)

피드백을 받을 기회를 세려면 단위 세 가지를 구분해야 한다. 모델의 결정 한 번이 **turn**이다. 한 turn에서 작성한 Python **cell** 하나로 도구 여러 개를 호출할 수 있다. **Native step**은 simulator가 상태를 한 번 갱신하는 단위다. 저자들은 한 cell의 이동 거리를 구할 때 연속한 두 step 사이에서 gripper가 움직인 거리를 모두 더한다. 다가갔다가 출발점까지 되돌아와도 왕복한 만큼 경로가 길어진다. Motion cell당 평균 이동 거리에는 실제 움직임을 만든 cell만 넣는다. Turn 수에는 움직이지 않고 내린 결정도 들어간다. 어느 한 평균값만으로는 모델이 영상 몇 장을 활용했는지 알기 어렵다. [§2.3](https://arxiv.org/pdf/2612.51095v1#page=4)

### 목표 좌표를 알려 주는 도구를 빼면 무엇이 남나?

RGB-only 조건에서는 depth와 카메라 보정 정보, `to_world`, `project_points`, `triangulate` 등의 함수를 모델에 제공하지 않는다. RGB와 proprioception은 남긴다. 접촉 관측 기능과 기본·복합 동작, 허용된 native step 수도 유지한다. 모델은 여전히 로봇 좌표계나 세계 좌표계의 한 점을 목표로 명령할 수 있다. 그 점을 계산하는 수단 여러 개가 동시에 사라진 셈이다. [HexaShell이 RoboDojo에서 보정 정보를 남기고 기하 함수만 뺀 실험](/paper/p/2610.23479/)에서는 agent가 광선의 교점을 구하는 코드를 직접 쓸 수 있었다. 이번 실험에서는 그 계산에 필요한 파라미터까지 빠진다. [§2.1](https://arxiv.org/pdf/2612.51095v1#page=3)

## 검증 결과

### 같은 성공 건수를 얻는 데 얼마나 더 움직였나?

논문의 모든 평가는 simulation에서 진행했다. 가장 범위가 넓은 실험은 604개 task를 다룬다. Astra 6.2가 각 task를 full geometry로 한 번, RGB와 proprioception으로 한 번 시도해 총 1,208개 episode가 된다. 저자들은 평가 전에 task 목록을 정하고 두 조건의 초기 상태를 맞췄다. 자체 RoboCasa 목록은 고정 베이스에서 수행하는 조작을 다루며 navigation을 제외한다. 공식 leaderboard에서 평가하는 50개 task와 구성이 다르다. [Table 2](https://arxiv.org/pdf/2612.51095v1#page=4) · [§§3.1–3.2, Table 3](https://arxiv.org/pdf/2612.51095v1#page=5)

| Simulation · Astra 6.2 | Full geometry | RGB-only | 성공률 변화 | Token 변화 |
| --- | --- | --- | --- | --- |
| LIBERO-PRO | 184/200 | 175/200 | −4.50%p | +71.1% |
| RoboCasa | 112/316 | 92/316 | −6.33%p | +4.0% |
| VLABench | 52/88 | 52/88 | 0.00%p | +21.1% |

VLABench에서 추가 비용이 잘 드러난다. 성공 건수는 같은데 RGB-only에서 token을 약 5분의 1 더 썼다. 성공한 task가 하나하나 일치하는지는 이 집계로 알 수 없다. 별도로 고른 LIBERO-PRO 12개 task에서는 Astra 6.2가 양쪽 모두 전부 성공했는데도 평균 native step이 164.3회에서 203.8회로 늘었다. Fig. 1의 평균에는 실패한 episode도 포함된다. Simulator step은 환경 안에서 수행한 작업량을 나타낸다. 실제 소요 시간을 알려면 모델이 결정에 쓴 시간도 알아야 한다. [§3.2](https://arxiv.org/pdf/2612.51095v1#page=5) · [§2.3](https://arxiv.org/pdf/2612.51095v1#page=4)

{% assign path_figure = page.figures[1] %}
{% include paper-figure.html figure=path_figure lang="ko" %}

이동 경로를 비교할 때는 양쪽 모두 시작할 때 행동이 필요하고 실행이 정상적으로 끝난 쌍만 남겼다. LIBERO-PRO 200쌍에서 motion cell당 평균 거리는 27.6 cm에서 14.9 cm로 줄고 task당 turn 수는 7.72회에서 11.06회로 늘었다. 조건을 충족한 RoboCasa 300쌍과 VLABench 79쌍에서도 같은 방향으로 바뀌었다. 그런데 RoboCasa의 평균 native step은 889.5회에서 785.1회로 줄었다. 모델의 결정이 많아져도 simulator가 처리하는 동작은 줄 수 있다. [JustRUA가 계획한 동작을 매번 최대 20 step까지만 실행한 실험](/paper/p/2611.16009/)과 비교해 볼 만하다. 여기서는 제공하는 정보를 바꾸자 모델이 한 번에 이동하는 거리가 짧아졌다. [Fig. 4](https://arxiv.org/pdf/2612.51095v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.51095v1#page=8)

### 같은 오차에서 어느 모델의 성능이 덜 떨어졌나?

12개 task에서는 세 모델에 같은 translation 벡터를 적용했다. 오차가 없을 때는 task당 한 번씩, 모델별로 12회 시도했다. 오차를 넣을 때는 크기별로 task 하나에 세 방향을 적용해 모델별로 36회씩 시도했다. 가장 크게 옮긴 10×에서 실제로 뽑힌 벡터의 크기는 70.3–78.4 mm였다. 아래 표의 마지막 열은 기하 도구를 아예 뺀 결과다. [§2.2](https://arxiv.org/pdf/2612.51095v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.51095v1#page=6)

| LIBERO-PRO · 성공 횟수 | Full | 1× | 3× | 5× | 10× | RGB-only |
| --- | --- | --- | --- | --- | --- | --- |
| Astra 6.2 | 12/12 | 36/36 | 34/36 | 32/36 | 33/36 | 12/12 |
| Astra 6.0 | 11/12 | 32/36 | 26/36 | 29/36 | 31/36 | 8/12 |
| GPT-6.1 SOL | 10/12 | 30/36 | 25/36 | 24/36 | 18/36 | 3/12 |

3×에서 Astra 6.0은 SOL보다 한 번 더 성공했다. 각 모델에서 오차가 없을 때를 기준으로 보면 Astra 6.0은 19.44%p, SOL은 13.89%p 떨어졌다. 저자들은 오차가 있는 상황의 절대 성공률로 순위를 매겼다. 두 모델 중 하락 폭이 작은 쪽을 고르면 SOL이 앞선다. 오차를 키워도 성공 건수가 매번 줄지는 않는다. Astra 6.2는 10×에서 5×보다 한 번 더 성공했다. 1×에서 10×로 가면 이 모델의 평균 native step은 약 173회에서 227회로 늘고 token 사용량은 118.6% 증가했다. 이때 token 증가율은 1×가 기준이고 Fig. 1B의 기준은 full geometry다. [§3.3](https://arxiv.org/pdf/2612.51095v1#page=6)

손목 카메라와 외부 카메라가 보고하는 pose를 각 카메라 중심에서 회전시키면 좌표 계산에 쓰는 광선 방향이 달라진다. 저자들은 렌더링한 화면과 초기 상태, Composer prompt를 유지하고 0° 대조군부터 새로 실행했다. 이번에는 모델마다 각도별로 task 하나를 한 번씩 시도했다. 세 모델을 합하면 성공 건수가 0°에서 33/36, 1°에서 32/36, 5°에서 25/36으로 줄었다. 5°에서는 Astra 6.0과 SOL이 모두 7/12였고 Astra 6.2는 11/12였다. 회전의 36회는 각도별로 세 모델을 합친 횟수다. 앞서 위치를 옮긴 조건의 36회는 모델 하나가 시도한 횟수다. [Tables 5–6](https://arxiv.org/pdf/2612.51095v1#page=6)

### 늘어난 step은 어느 구간에 쓰였나?

저자들은 LIBERO 5개 task의 저장 영상에서 gripper가 물체를 쥐거나 들어 올린 모습이 보이는 frame을 표시했다. 그 전후의 step 수를 따로 세고, task 안에서 오차 세 방향의 결과를 평균한 뒤 다섯 task에 같은 가중치를 줬다. 파지를 확인하기 전까지 Astra 6.2가 쓴 평균 step은 오차가 없을 때 66.0회, 10×에서 112.7회였다. 확인 뒤에는 각각 50.0회와 57.0회였다. 시도당 평균 53.7회 늘어난 step 중 46.7회가 물체를 잡은 모습이 보이는 frame 전에 쓰였다. 46.7을 53.7로 나누면 논문의 87%가 나온다. 이 비율은 다섯 task에서 추가 동작이 어느 구간에 몰렸는지 보여 준다. 새 영상을 보고 파지 실패를 몇 번 피했는지는 측정하지 않았다. [Table 9](https://arxiv.org/pdf/2612.51095v1#page=8) · [§3.5.1](https://arxiv.org/pdf/2612.51095v1#page=9)

{% assign grasp_figure = page.figures[2] %}
{% include paper-figure.html figure=grasp_figure lang="ko" %}

저자들은 파지 확인 전과 후를 다시 각각 step 수에 따라 3등분했다. 확인 전의 가운데 구간에서 오차가 1×, 3×, 5×, 10×로 커질수록 step당 평균 변위가 8.90, 7.94, 6.57, 4.81 mm로 줄었다. 여기에는 멈춰 있거나 손가락을 닫는 step도 들어간다. 이동할 때 속도가 같아도 더 자주 멈추면 평균은 작아질 수 있다. 이 결과는 더 조금씩 물체에 접근한다는 설명과 맞는다. 어느 정지 구간에서 모델이 유용한 시각 피드백을 얻었는지까지는 가려내기 어렵다. [Fig. 5](https://arxiv.org/pdf/2612.51095v1#page=8)

### 화면의 세부 정보가 줄어도 한 번에 덜 움직일까?

별도의 RoboCasa 실험에서는 초기 상태와 prompt, 도구, controller를 고정하고 RGB와 depth 해상도를 함께 바꿨다. 각 해상도에서 task마다 두 번 시도하자 Astra 6.2의 성공 건수가 224 px에서 206/632, 512 px에서 239/632로 증가했다. 성공률이 5.22%p 오르는 동안 token은 49.9% 더 들었고 평균 native step은 0.6% 늘었다. 더 세밀한 RGB 영상과 촘촘한 depth map이 각각 얼마나 기여했는지는 분리할 수 없다. [Table 7](https://arxiv.org/pdf/2612.51095v1#page=7)

두 해상도에서 두 번의 반복 모두 행동이 필요하고 온전한 trajectory가 남은 경우로 좁히면 293개 task, 586쌍이다. 각 task 안에서 두 반복을 평균했다. Episode당 모델의 결정은 224 px에서 17.22회, 512 px에서 16.31회였다. Motion cell당 경로는 각각 47.15 cm와 47.72 cm로 0.57 cm 차이에 그쳤다. 해상도가 낮으면 결정 횟수가 늘지만 결정 사이 이동 거리는 거의 달라지지 않았다. [Table 10](https://arxiv.org/pdf/2612.51095v1#page=9)

## 추가 분석

파지점이 의심스러울 때 화면 속 gripper와 물체의 관계를 그대로 두고 좌표 도구가 돌려주는 값만 바꾸는 설계를 활용할 수 있다. [Bayesian-RUA에서 두 시점으로 depth bias를 추정한 경우](/paper/p/2612.22791/)와 달리 여기서는 두 시점이 같은 위치를 가리키면서 함께 틀릴 수 있어 로봇이 독립적으로 알려 주는 자기 위치가 중요한 단서가 된다.

**한계(저자).** 실제 카메라를 옮기면 영상 자체도 달라지며, 움직임 사이에 받은 새 영상이 얼마나 기여했는지도 아직 검증하지 않았다. [§§5–6](https://arxiv.org/pdf/2612.51095v1#page=10)

**확인 제안.** RGB-only에서 첫 화면과 실시간 proprioception 제공 조건, step 예산을 맞춘 뒤 접근할 때마다 새 영상을 주는 경우와 처음 손가락을 닫은 후에야 새 영상을 주는 경우의 첫 파지 성공률과 최종 task 성공률을 비교해 보자.

### 관련 논문

- [PhaseRUA가 손가락을 닫기 전과 닫은 뒤, 시험 삼아 들어 올린 뒤의 영상을 비교해 운반을 시작할지 정하는 방법](/paper/p/2612.48877/)
