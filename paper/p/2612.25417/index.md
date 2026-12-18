---
layout: paper-brief
nav_exclude: true
section: paper
title: "SkillGEM: Agentic Skill Discovery through Action-Effect Mining - A Case Study on Real-World Robot Garment Manipulation"
description: "SkillGEM learned four rules on one T-shirt. On seven unseen shirts, real robots unfolded 30 of 35 manually folded starts with the rules and 10 without."
paper_id: "arxiv:2612.25417"
permalink: /paper/p/2612.25417/
comment_id: paper-2612.25417
date: '2026-12-18'
published_on: '2026-12-15'
language: en
comments: true
authors: ["Jieao Shi", "Yudi Lin", "Chongkai Gao", "Yoonchang Sung", "Lin Shao"]
affiliations: ["National University of Singapore", "Nanyang Technological University", "RoboScience"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.25417v1
aliases: ["SkillGEM", "Generalizable Skill Discovery through Action–Effect Mining"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.25417v1
  - label: Project and demonstrations
    url: https://whiteeurya.github.io/SkillGEM/
  - label: Prompts and four skill files
    url: https://github.com/WhiteEurya/SkillGEM/tree/c9022c8f16628d500b9433f88dfc01e174f3b5bf
summary: "A robot pulling one cuff sometimes uncovered the other sleeve. SkillGEM turned effects like this into four rules on one T-shirt, raising unfolding success on seven unseen shirts from 55/105 to 98/105 with the same model and controller."
summary_ko: "로봇이 한쪽 소매 끝을 당기자 반대편에 숨었던 소매까지 드러났다. SkillGEM은 티셔츠 한 벌에서 이런 효과를 찾아 네 가지 규칙으로 정리했고, 같은 모델과 controller로 새 티셔츠 일곱 벌을 펼치는 데 성공한 횟수가 55/105회에서 98/105회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.policy, system.rua, agent.skill-library, agent.tool-use, trainstage.training-free]
featured_tags: [agent.skill-library, object.deformable-object, armmodel.xarm-7, unseen.unseen-object, metric.real-robot-success-rate]
conditions:
  - label: "G0 exploration · one small shirt, empty library and weighted sampling of ranked actions"
    source: "§§3.1–3.2, 4.1, Figs. 3–4 and 6, Algorithm 1 lines 1–10, Appendix B.1"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, inference.sampling, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.xarm-7, eef.parallel-gripper, task.grasping, task.pick-and-place, object.deformable-object, object.partial-observability, object.occlusion, scenario.tabletop, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.autonomous-collection, dataunit.image-pair, dataunit.trajectory, dataunit.episode, annotation.action-label, execution.closed-loop]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.data-collection]
      - [cameraview.external-camera, origin.measured, stage.data-collection]
  - label: "Offline discovery · GPT-6 Astra compares expected and observed effects with repeated failures on G0"
    source: "§§3.2–3.4, Algorithm 1 lines 11–27, Appendices B.2 and C"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, modality.language, datasource.real-world-data, dataunit.image-pair, dataunit.trajectory, dataunit.document, probe.error-analysis]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.offline-assessment]
  - label: "Source shirt G0 · four skills on ten automatic and five manual resets"
    source: "§§4.1–4.2, Fig. 6 and source-garment performance on p. 7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, armmodel.xarm-7, eef.parallel-gripper, exposure.seen, task.pick-and-place, object.deformable-object, scenario.tabletop, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Source shirt G0 · empty-library agent on the standard 15 resets"
    source: "§§4.1–4.2, source-garment performance on p. 7"
    tags: [methodrole.baseline, family.vlm, adapt.frozen-backbone, evalenv.real-robot, armmodel.xarm-7, eef.parallel-gripper, exposure.zero-shot, task.pick-and-place, object.deformable-object, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Held-out G1–G7 · frozen four-skill library, 70 automatic and 35 manually prepared starts"
    source: "§§3.4, 4.1–4.2, Figs. 6–8, Algorithm 1 lines 28–36 and Appendix D.4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, modality.language, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.xarm-7, eef.parallel-gripper, task.grasping, task.pick-and-place, object.deformable-object, object.occlusion, object.partial-observability, scenario.tabletop, exposure.held-out, split.object-split, unseen.unseen-object, goal.generalization, goal.success-improvement, evalcoverage.single-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.external-camera, origin.measured]
  - label: "Held-out G1–G7 · same GPT-6 Astra and control interface with an empty library"
    source: "§§4.1–4.2, Figs. 6–8, Appendix B.1"
    tags: [methodrole.baseline, family.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.xarm-7, eef.parallel-gripper, task.grasping, task.pick-and-place, object.deformable-object, object.occlusion, object.partial-observability, scenario.tabletop, exposure.held-out, exposure.zero-shot, split.object-split, unseen.unseen-object, probe.matched-baseline, evalcoverage.single-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.external-camera, origin.measured]
  - label: "Harder manual G0 starts · five episodes per discovery variant, 12-action budget"
    source: "§4.4, Table 1, Appendix B.2 Table S1"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.real-robot, armmodel.xarm-7, eef.parallel-gripper, exposure.seen, scenario.tabletop, object.deformable-object, object.occlusion, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Rank-1 versus mixed ranks · stratified resampling of 374 real interactions"
    source: "Fig. 10 and §4.4, pp. 8–9"
    tags: [methodrole.ablation, datasource.real-world-data, protocol.offline-evaluation, dataquality.coverage, dataquality.diversity, metric.sample-count]
  - label: "Two identical model requests · excludes physical execution time"
    source: "Appendix A.2, p. 12"
    tags: [methodrole.proposed-method, family.vlm, metric.latency]
figures:
  - image: /paper/p/2612.25417/images/fig3-skill-discovery.webp
    alt:
      en: "Exploration records feed separate lists of stuck states and unexpected effects. The coding agent compares them to write four skills."
      ko: "탐색 기록에서 반복해서 막힌 상태와 예상 밖의 효과를 따로 찾고 둘을 대조해 네 가지 skill로 정리하는 과정."
    caption:
      en: "Follow the two paths into the green panel. A new effect earns a place in the library only if the agent can point to a recurring problem it might solve."
      ko: "초록색 칸으로 들어오는 두 경로를 따라가 보자. 새 효과를 어디에 쓰면 반복되던 실패를 해결할 수 있을지 짚어야 그 후보가 남는다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.25417v1#page=4
  - image: /paper/p/2612.25417/images/fig6-robot.webp
    alt:
      en: "Two xArm7 arms flank a foam tabletop, with wrist cameras, parallel grippers and an external stereo camera."
      ko: "폼을 댄 작업대 양쪽의 xArm7, 각 손목에 장착된 카메라와 parallel gripper, 별도 stereo camera."
    caption:
      en: "Labels 3 and 5 travel with each arm. Camera 4 records the scene. Only one gripper moves the shirt in a given action."
      ko: "3번 카메라와 5번 gripper가 각 팔을 따라 움직인다. 4번 카메라는 장면을 기록하고, 한 동작에서 옷을 옮기는 gripper는 하나다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.25417v1#page=6
  - image: /paper/p/2612.25417/images/fig5-effect-selection.webp
    alt:
      en: "Pulling a sleeve spreads the body in A. Pulling a hem rotates the shirt in B."
      ko: "A에서는 소매를 당기자 몸판이 펴지고, B에서는 밑단을 당기자 옷이 회전한다."
    caption:
      en: "The orange marks show what changed beyond the intended pull. Only the upper row connects to a previously unresolved fold at right."
      ko: "주황색 표시는 의도한 당김 외에 달라진 부분이다. 위쪽 사례만 오른쪽에 모아 둔 미해결 상태 중 하나와 연결된다."
    locator: "Fig. 5 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.25417v1#page=5
  - image: /paper/p/2612.25417/images/fig9-skill-examples.webp
    alt:
      en: "Four before and after pairs show an opposite pull, a move away from the boundary, a reflected flap and an extended cuff."
      ko: "반대편 당기기, 작업 공간 확보, 덮인 자락 뒤집기, 소매 펴기의 동작 전후 모습."
    caption:
      en: "Compare the blue arrows in a and c. A hidden layer calls for a pull on the far side. A visible flap gives the gripper a free edge to carry across its crease."
      ko: "a와 c에서 파란 화살표가 시작하는 곳을 비교하자. 천이 아래에 숨으면 건너편을 당기고 위에 덮여 있으면 그 자락 끝을 잡아 접힌 선 너머로 옮긴다."
    locator: "Fig. 9 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.25417v1#page=8
  - image: /paper/p/2612.25417/images/fig8-transfer.webp
    alt:
      en: "Paired success bars for seven unseen T-shirts, split by reset protocol, show a gain on every shirt and 12 of 15 successes for SkillGEM on G4."
      ko: "처음 보는 티셔츠 일곱 벌에서 reset 조건별 성공을 쌓아 표시한 그래프. 일곱 벌 모두 성공 횟수가 늘었고 G4의 SkillGEM은 15회 중 12회 성공했다."
    caption:
      en: "Gray is the base agent and teal is SkillGEM. Both segments use 15 as the denominator. On G4 the light teal segment adds three successes, or three of the five manual starts."
      ko: "회색은 base agent, 청록색은 SkillGEM이다. 두 색조 모두 분모가 15다. G4의 옅은 청록색 부분은 성공 3회를 더한 것으로, 수동으로 준비한 5회 중 3회에 해당한다."
    locator: "Fig. 8 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.25417v1#page=7
  - image: /paper/p/2612.25417/images/fig-s8-g4.webp
    alt:
      en: "The pink G4 shirt spreads over 16 steps. A diagonal fold across the lower body persists after the sleeves open."
      ko: "분홍색 G4가 16단계에 걸쳐 펼쳐진다. 양 소매가 벌어진 뒤에도 몸판 아래쪽에는 비스듬한 접힘이 남아 있다."
    caption:
      en: "Follow the lower edge from step 11 to the last frame. The shoulders already span the table, yet the hem still has to open. The authors show one representative run."
      ko: "11단계부터 마지막 화면까지 밑단을 따라가 보자. 어깨가 넓게 펼쳐진 뒤에도 밑단을 마저 펴야 했다. 저자가 제시한 대표 실행 한 건이다."
    locator: "Fig. S8 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.25417v1#page=21
---

## At a Glance

- **Problem.** A robot can recognize a missing sleeve and still keep pulling the edge that traps it.
- **Contribution.** SkillGEM extracts four reusable instructions from real interactions with one small T-shirt, then freezes them for use on other shirts.
- **Novelty.** The agent states what it expects before each pull. A second agent checks which unexpected changes could help where the robot repeatedly got stuck.
- **Evidence.** On seven unseen shirts the same base agent succeeded in 55/105 episodes with an empty library and 98/105 with the four skills. The manually prepared subset went from 10/35 to 30/35.
- **Limitation.** All seven remaining failures involved large shirts. The experiment isolating how the skills were discovered used only five harder starts per variant on the source shirt.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What did the robot expect the cuff to do?

The robot in [Figure 1](https://arxiv.org/pdf/2612.25417v1#page=1) reaches for a cuff on the right. It expects the sleeve to extend and a diagonal wrinkle to flatten. The next image shows something else as well. Cloth on the far side has opened, and the visible area has grown by 44% in this example. A log that said only “right sleeve extended” would lose the most interesting part of that pull. If the other sleeve ever disappears under the body, the robot has just seen a way to reach it indirectly.

To find such events the authors start with an empty skill library and one small shirt, G0. Two seven-axis UFACTORY xArm7 arms face each other across a foam work surface. Each carries a parallel gripper and an Intel RealSense D435 at the wrist. A separate ZED Mini records the experiment. The decision inputs are a top-down RGB view of the current shirt and a goal image of it spread out. One arm acts per step, with the arms taking turns on larger garments. The second gripper cannot pin down the hidden cloth during a pull. [Setup and action interface, §4.1](https://arxiv.org/pdf/2612.25417v1#page=6)

{% assign robot_figure = page.figures[1] %}
{% include paper-figure.html figure=robot_figure lang="en" %}

The simplified [base-agent prompt](https://arxiv.org/pdf/2612.25417v1#page=12) asks for three candidates in one call. The agent ranks them and records a visible change it expects from each. Both the robot planner and the offline coding agent use GPT-6 Astra with high reasoning effort. In Equation 2 the planner supplies a fresh positive weight for each candidate at each step. The simplified JSON in Appendix B.1 shows ranks but omits a weight field. During exploration the probability of choosing a candidate equals its weight divided by the sum of the weights. This gives the robot a chance to try a lower-ranked pull. In [Figure 4](https://arxiv.org/pdf/2612.25417v1#page=5), the second choice, pulling a corner, wins the draw.

Each choice specifies two pixel pairs in the current image and a lift height. The origin is at the upper left, with x increasing to the right and y downward. The gripper must start on visible cloth and release over the table within the image. The prompt offers low, medium and high lifts. It gives no conversion to centimeters. A calibrated `lift_pull_place` interface handles motion planning and safety checks. Once the arm releases the cloth and finishes moving, the next top-down frame closes the record. It contains the original frame, the selected intention, the executed command and the resulting frame. [Record, Eq. 1](https://arxiv.org/pdf/2612.25417v1#page=3) · [Sampling, Eq. 2](https://arxiv.org/pdf/2612.25417v1#page=4) · [Equation 5](https://arxiv.org/pdf/2612.25417v1#page=6)

### Which unexpected changes deserve a rule?

Offline, the coding agent inspects both successful and unsuccessful attempts. It describes each visible change by region, property and direction of change. Increased exposure of the far sleeve is a candidate if the pre-action text mentioned only the near cuff. Separately, the agent groups observations in which the same configuration survived several pulls or returned across episodes despite repeated attempts. The two lists can come from different moments. One identifies an effect worth explaining, the other a place to use it. [Algorithm 1, lines 11–24](https://arxiv.org/pdf/2612.25417v1#page=11)

In Figure 5, pulling a sleeve also opens the body, which addresses a recurring fold. The agent keeps that action, its evidence and the corresponding failure class. Pulling the hem in the second example merely rotates the shirt. The agent finds no unresolved configuration that this rotation would fix and drops it. This screening step asks the coding agent to judge a possible use from recorded evidence. The algorithm specifies no new robot trial for each candidate at this point. [Selection and consolidation, §§3.3–3.4](https://arxiv.org/pdf/2612.25417v1#page=5)

{% assign effect_figure = page.figures[2] %}
{% include paper-figure.html figure=effect_figure lang="en" %}

The agent combines candidates that address the same difficulty through the same manipulation principle. A skill file describes the visible conditions, what to do and when to stop, the target effect and the observations behind the rule. The [authors’ release](https://github.com/WhiteEurya/SkillGEM/tree/c9022c8f16628d500b9433f88dfc01e174f3b5bf) recommends running discovery three times on copies of the same records and then merging the libraries. This repeats the analysis of G0. It does not add three sets of robot interactions. The repository supplies the prompts and skill documents but omits the robot controller.

### How a hidden sleeve changes the grasp

A short, unusually straight shoulder outline replaces the missing sleeve. There is no loose edge on top. Pulling the fold itself risks pinching both layers and carrying them together. The opposite-side skill relies on a different physical prediction. If the table holds the lower layer while the upper layer slides, the fold rolls back and the concealed sleeve emerges. The authors use that friction argument to motivate the following construction in [Appendix C.1](https://arxiv.org/pdf/2612.25417v1#page=15).

1. Join the two ends of the fold by a straight chord, even for a jagged boundary. From its midpoint draw a perpendicular ray into the shirt until it meets the opposite outline.
2. Reflect the opposite outline about the axis from the middle of the collar to the middle of the hem. The distance that this reflection would extend beyond the chord estimates the hidden width, w.
3. Grasp one layer about two thirds to four fifths of the way along the ray segment. Stay more than 1.2w from the fold and at least a quarter of the chord length from either endpoint.
4. Pull away from the fold by roughly 2w, limiting a single drag to about a third of the garment width. The appendix models the fold as advancing at roughly half the gripper speed. Inspect the new frame and stop this skill once the straight edge disappears and the hidden cloth appears. [Drag and stop rules, p. 16](https://arxiv.org/pdf/2612.25417v1#page=16)

There is a consequential difference in the [released opposite-side skill](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/skills/slide_top_layer_off_fold/SKILL.md). The file cites record 180, where a pull on the hidden side tilted the shirt and left the sleeve trapped. In record 130 a pull on the opposite sleeve exposed the entire hidden sleeve. The file identifies the deliberate grasp line and distance as inferences. It directs the robot to grasp at the opposite boundary and pull about one hidden-part length. It also allows one repeat if only the tip appears and calls for stopping if a diagonal fold forms. A reproduction should specify which instructions it uses. The two prescriptions can place the gripper at different pixels on the same image.

{% assign skill_figure = page.figures[3] %}
{% include paper-figure.html figure=skill_figure lang="en" %}

What happens if the cuff appears but still sits in a lump at the shoulder? With the body flat and the other sleeve extended, the agent can now grasp the cuff and draw it along the shoulder line until it clears the body. A sleeve lying across the chest presents a different cue. Its free edge sits on top, so the agent can carry that edge across the crease to its mirror position. When an outward pull would run off the table, the agent first draws the whole shirt inward to leave about a sleeve length of room on every side. Each change in the image can change which rule applies. [Making space](https://arxiv.org/pdf/2612.25417v1#page=16) · [Turning a flap](https://arxiv.org/pdf/2612.25417v1#page=17) · [Extending a cuff](https://arxiv.org/pdf/2612.25417v1#page=18)

At deployment the base agent reads the current view, goal and frozen files. It can choose a direct action when no rule fits. The [released evaluation prompt](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/prompts/evaluation.txt) also allows abstention when the view is insufficient. After a pull, the next decision uses a fresh image. The four rules stay fixed, with no learned selector, weight update or search through old trajectories. The episode ends upon unfolding or exhausting the action budget. A planner declaring completion still leaves the physical result to be checked. [Algorithm 1, lines 28–36](https://arxiv.org/pdf/2612.25417v1#page=11)

## Evidence

### What changes when a person tucks the fabric underneath?

The authors score their real T-shirt task by episode. Both sleeves must point outward and the body must be broadly spread, without major folds or severe wrinkles. Small wrinkles and shifts relative to the goal image are allowed. The xArm7 pair gets at most 12 actions on a small shirt and 20 on a medium or large one. Both methods use the same visual inputs and control interface. Only SkillGEM carries the four instructions acquired on G0. [Evaluation protocol, §§4.1–4.2](https://arxiv.org/pdf/2612.25417v1#page=7)

For each new shirt the robot lifts near the center and randomly drops it for ten automatic starts. In five manual starts a person adds difficult folds, sometimes tucking a layer under the body. This intervention changes the starting configuration. The agent still chooses the pulls. The table separates these conditions and the earlier check on G0. Gains are calculated from the counts before rounding. [Figure 8 and source results](https://arxiv.org/pdf/2612.25417v1#page=7) · [Authors’ reset counts](https://github.com/WhiteEurya/SkillGEM)

| Real robot · top-down RGB | Empty library | Four fixed skills | Gain in percentage points |
| --- | --- | --- | --- |
| G0 · source, standard resets | 13/15 (86.7%) | 15/15 (100%) | +13.3 |
| G1–G7 · automatic | 45/70 (64.3%) | 68/70 (97.1%) | +32.9 |
| G1–G7 · manual | 10/35 (28.6%) | 30/35 (85.7%) | +57.1 |
| G1–G7 · combined | 55/105 (52.4%) | 98/105 (93.3%) | +41.0 |

The manual starts account for one third of the unseen trials and 20 of the 43 additional successes. The remaining 23 come from automatic starts. The larger percentage-point gain on manual starts is consistent with a benefit on concealed folds. The experiment changes several kinds of occlusion together, so it cannot assign those 20 extra successes to the opposite-side rule alone.

{% assign transfer_figure = page.figures[4] %}
{% include paper-figure.html figure=transfer_figure lang="en" %}

### Where the library still fails

The large pink G4 shirt went from 4/15 to 12/15. Read its teal bar from the bottom. The dark portion reaches 60% of all 15 episodes, which means nine successes in ten automatic starts. The light portion adds another 20% of 15, or three successes in five manual starts. That leaves two manual failures on G4 alone. Across G1–G7 all seven failures with skills occurred on the four large shirts, five under manual resets. On the two small shirts the base agent already achieved 11/15 and 13/15. The authors suggest that even a local tug can shift a small shirt enough to reveal hidden fabric. [Figure 8 and §4.2](https://arxiv.org/pdf/2612.25417v1#page=7)

In [Figure S8](https://arxiv.org/pdf/2612.25417v1#page=21), G4 looks almost unchanged across steps 2–4. By step 11 both sleeves extend outward, but a wide diagonal fold still crosses the lower body. The hem spreads across the last row and the final image comes at step 16, within the large-shirt budget. The sequence shows why exposing a sleeve and finishing the task require separate checks. The frames carry no per-step skill labels.

{% assign sequence_figure = page.figures[5] %}
{% include paper-figure.html figure=sequence_figure lang="en" %}

### Does the way the skills are written matter?

[Table 1](https://arxiv.org/pdf/2612.25417v1#page=8) returns to G0. The authors deliberately prepare harder manual starts than in the standard evaluation, with five episodes per variant, a 12-action cap and early termination on execution errors. They keep the G0 interaction data and deployment setup fixed and change the discovery procedure that supplies the library. Final shape IoU measures overlap with the unfolded outline after spatial alignment, dividing intersection area by union area. A skill counts as used if invoked at least once across the five episodes.

| G0 discovery procedure | Used / stored | Success | Mean steps | Shape IoU |
| --- | --- | --- | --- | --- |
| No discovery | 0/0 | 1/5 | 12.0 | 0.52 |
| Without intention comparison | 10/15 | 1/5 | 8.8 | 0.56 |
| Without failure filtering | 8/14 | 2/5 | 10.2 | 0.68 |
| Both checks | 4/4 | 4/5 | 5.2 | 0.84 |

Without the original intentions, the agent looks for actions that made progress in a difficult state. Without failure filtering, it can keep an unexpected effect simply because it happened more than once. Both variants use the same consolidation and abstraction instructions. The combined procedure yielded the smallest library and the most successes here. Each outcome moves the estimate by 20 percentage points. The paper gives no results for either reduced library on the seven unseen shirts, so this test cannot divide the transfer gain between the two checks. [Table S1](https://arxiv.org/pdf/2612.25417v1#page=13) · [Recurrence rule](https://arxiv.org/pdf/2612.25417v1#page=15)

Two other measurements answer narrower questions. In an offline analysis of 374 real interactions, the authors matched initial-state quotas and sampled without replacement. At a budget of 150 records, mixing ranks covered an expected 6.60 useful state–effect patterns versus 5.85 using first choices alone. Coverage area under the curve rose 9.59% over budgets from 20 to 150, with sensitivity to stricter rank matching. This measures diversity in the logs. For decision time the authors repeated a single model request twice, taking 22.15 and about 28 seconds. The mean of 25.1 seconds excludes robot motion. [Figure 10](https://arxiv.org/pdf/2612.25417v1#page=8) · [Sampling analysis](https://arxiv.org/pdf/2612.25417v1#page=9) · [Appendix A.2](https://arxiv.org/pdf/2612.25417v1#page=12)

## Further Analysis

For a robot that keeps pulling at a trapped sleeve, I would keep the intended effect alongside each before-and-after image pair. It makes a useful change elsewhere on the shirt easy to recover later. In [ASPIRE’s radio example](/paper/p/2607.00272/) the transferable lesson comes from testing a program repair, while SkillGEM finds a candidate in a side effect before the robot has deliberately tried to reproduce it. [SkillGEM, §§2–3](https://arxiv.org/pdf/2612.25417v1#page=3)

**Proposed check.** On matched hidden-sleeve starts, compare the two grasp prescriptions in [Appendix C.1](https://arxiv.org/pdf/2612.25417v1#page=16) and the [released skill](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/skills/slide_top_layer_off_fold/SKILL.md), scoring first-pull sleeve exposure separately from eventual episode success.

### Related Papers

- [How AgentDexSpan represents skills in object coordinates](/paper/p/2612.10606/)
- [How OpenSauce transfers robot rules and code across platforms](/paper/p/2612.17072/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 한쪽 소매가 사라진 것을 알아봐도 소매를 가둔 접힘을 계속 잡아당기면 옷 전체가 함께 움직인다.
- **기여.** SkillGEM은 작은 티셔츠 한 벌을 실제로 펼쳐 보며 네 가지 skill을 찾은 뒤, 그 내용을 고정해 다른 옷에 적용한다.
- **핵심 설계.** 실행 전에 기대하는 변화를 적고, 나중에 별도 agent가 예상 밖의 변화 중 반복된 실패를 풀어 줄 만한 효과를 찾는다.
- **검증.** 처음 보는 티셔츠 일곱 벌에서 같은 base agent가 빈 library로 55/105회, 네 가지 skill로 98/105회 성공했다. 사람이 접힘을 추가한 조건에서는 10/35회에서 30/35회로 늘었다.
- **한계.** 남은 실패 7회는 모두 큰 옷에서 나왔다. Skill을 찾는 방법의 차이는 처음 사용한 한 벌에 더 어려운 초기 상태를 만들어 조건당 5회씩 비교했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 소매 끝을 잡을 때 로봇이 기대한 변화

[Figure 1](https://arxiv.org/pdf/2612.25417v1#page=1)에서 로봇은 오른쪽 소매 끝을 잡고 바깥쪽으로 당긴다. 소매를 펴고 비스듬히 잡힌 주름을 없애려는 동작이다. 그런데 다음 사진에는 한 가지 변화가 더 있다. 멀리 떨어진 반대편의 천까지 펴지면서 이 사례에서 눈에 보이는 옷의 면적이 44% 늘었다. 실행 기록에 ‘오른쪽 소매가 펴졌다’고만 적으면 이 동작에서 가장 흥미로운 단서가 빠진다. 다른 소매가 몸판 밑으로 완전히 들어가 잡을 데가 없을 때, 보이는 쪽에서 손을 대는 방법을 이미 한 번 관찰한 셈이다.

이런 경험을 모으기 위해 저자들은 skill library를 비운 채 작은 티셔츠 G0 한 벌로 탐색을 시작한다. 폼을 깐 작업대 양쪽에 7자유도 UFACTORY xArm7 두 대가 마주 보고 있다. 각 팔에는 parallel gripper와 손목의 Intel RealSense D435가 달려 있고, 별도 ZED Mini는 실험 장면을 기록한다. Agent가 다음 동작을 정할 때 보는 것은 위에서 내려다본 현재 RGB 영상과 옷을 펼쳐 놓은 목표 영상이다. 큰 옷에서는 두 팔이 번갈아 움직이지만 한 동작은 팔 하나가 맡는다. 한쪽 gripper로 천을 당기는 동안 다른 쪽으로 아래층을 눌러 둘 수 없는 조건이다. [§4.1 실험 장치와 동작 인터페이스](https://arxiv.org/pdf/2612.25417v1#page=6)

{% assign robot_figure = page.figures[1] %}
{% include paper-figure.html figure=robot_figure lang="ko" %}

[부록 B.1의 간략화한 prompt](https://arxiv.org/pdf/2612.25417v1#page=12)는 한 번의 호출에서 후보 세 개를 받는다. Agent는 후보를 순서대로 놓고 각 동작을 실행했을 때 어떤 변화가 사진에 나타날지 미리 적는다. 로봇을 움직일 planner와 나중에 기록을 분석할 coding agent 모두 GPT-6 Astra를 높은 reasoning effort로 쓴다. 식 2에서 planner는 매 단계 각 후보가 얼마나 도움이 될지 양수 가중치로 새로 표현한다. 부록 B.1에서 간략화한 JSON 예시에는 순위가 나오지만 가중치 필드는 생략돼 있다. 탐색 중에 특정 후보를 뽑을 확률은 그 가중치를 전체 가중치의 합으로 나눈 값이다. 덕분에 순위가 낮은 동작도 직접 시도할 기회가 생긴다. [Figure 4](https://arxiv.org/pdf/2612.25417v1#page=5)에서는 두 번째 후보인 모서리 당기기가 뽑힌다.

동작 하나는 현재 영상의 두 점과 들어 올릴 높이로 정한다. 두 점 모두 왼쪽 위를 원점으로 삼고 오른쪽으로 x, 아래로 y가 커지는 pixel 좌표다. 처음 잡는 곳은 보이는 천 위여야 하고, 놓는 곳은 사진 안에 보이는 작업대 위여야 한다. Prompt에서 고르는 높이는 낮음·중간·높음 세 단계이며 각각 몇 cm인지는 적혀 있지 않다. 보정을 마친 `lift_pull_place` 인터페이스가 경로 계획과 안전 검사를 거쳐 로봇을 움직인다. Gripper가 천을 놓고 팔이 동작을 마친 뒤 위에서 다시 찍은 사진이 들어오면 기록 한 건이 완성된다. 이렇게 실행 전 사진, 선택한 동작의 의도, 실제로 내린 명령, 실행 후 사진이 한 묶음으로 남는다. [기록, 식 1](https://arxiv.org/pdf/2612.25417v1#page=3) · [표집, 식 2](https://arxiv.org/pdf/2612.25417v1#page=4) · [동작, 식 5](https://arxiv.org/pdf/2612.25417v1#page=6)

### 어떤 우연을 다음에 쓸 규칙으로 남길까

실험이 끝나면 coding agent가 성공과 실패 양쪽의 사진을 대조한다. 화면에서 무엇이 달라졌는지 부위, 관찰 가능한 속성, 변화 방향으로 풀어 쓴다. 예컨대 미리 적어 둔 의도에는 가까운 소매 끝만 등장하는데 사진 속 반대쪽 소매의 노출 면적이 늘어났다면 이 변화가 후보가 된다. 별도로 여러 번 당겨도 같은 모양이 그대로 남거나 다른 episode에서도 같은 시도가 거듭 실패하는 상황을 모아 비슷한 것끼리 묶는다. 효과를 발견한 시점과 그 효과가 필요한 상황을 만난 시점은 달라도 된다. 한쪽 기록에서는 설명할 만한 현상을 찾고, 다른 쪽에서는 그 현상을 어디에 쓸지 찾는다. [Algorithm 1, 11–24행](https://arxiv.org/pdf/2612.25417v1#page=11)

Figure 5에서 소매를 당기다 몸판까지 펴진 효과는 전에 풀지 못한 접힘과 연결된다. Agent는 당시 동작과 근거, 해결할 수 있는 실패 유형을 함께 남긴다. 두 번째 사례에서는 밑단을 잡아당기자 옷 전체가 회전한다. 모아 둔 미해결 상태 중 이 회전으로 나아질 만한 것이 없어 후보에서 빠진다. 이 단계에서 coding agent는 기존 기록을 보고 그 효과를 의도적으로 일으키면 도움이 될지 판단한다. 후보마다 실물 로봇을 다시 움직여 실제로 문제가 풀리는지 확인하는 절차는 알고리즘에 없다. [§§3.3–3.4 효과 선별과 통합](https://arxiv.org/pdf/2612.25417v1#page=5)

{% assign effect_figure = page.figures[2] %}
{% include paper-figure.html figure=effect_figure lang="ko" %}

같은 난점을 같은 원리로 해결하는 후보들을 묶으면 하나의 skill이 된다. 문서에는 눈으로 확인할 수 있는 적용 조건, 동작과 종료 기준, 목표 효과, 근거가 된 관측을 담는다. [저자 공개 자료](https://github.com/WhiteEurya/SkillGEM/tree/c9022c8f16628d500b9433f88dfc01e174f3b5bf)는 같은 기록을 복사해 독립적으로 세 번 분석하고 각 결과를 합치도록 안내한다. 세 번 반복하는 것은 G0에서 얻은 기록의 분석이다. 이 과정 자체로 로봇이 수집한 경험이 세 배로 늘지는 않는다. 저장소에서 공개한 범위는 prompt와 skill 문서이며 로봇 제어 코드는 빠져 있다.

### 숨은 소매를 꺼내려면 어느 쪽을 잡아야 할까

소매가 있어야 할 어깨에 유난히 곧고 짧은 윤곽선만 남았고, 위에서 집어 올릴 만한 천 끝도 보이지 않는다. 여기서 접힌 선을 바로 잡으면 두 겹이 한꺼번에 물려 옷이 통째로 끌려갈 수 있다. 반대쪽을 당기는 skill은 작업대와 맞닿은 아래층이 마찰 때문에 제자리에 머무르고 위층이 그 위를 미끄러지는 상황을 이용한다. 접힌 경계가 말려 돌아가면서 아래에 끼었던 소매가 나온다는 설명이다. 저자들은 이 마찰 관계를 바탕으로 [부록 C.1](https://arxiv.org/pdf/2612.25417v1#page=15)에서 다음과 같이 점을 잡는다.

1. 접힌 경계가 울퉁불퉁해도 양 끝을 직선으로 잇는다. 그 선분의 중점에서 옷 안쪽으로 수직선을 그어 반대편 윤곽과 만나는 점을 찾는다.
2. 목둘레의 중점과 밑단의 중점을 이은 축을 기준으로 반대편 윤곽을 대칭 이동한다. 대칭으로 옮긴 윤곽이 처음 그린 선분 너머로 얼마나 나갈지 재면 숨은 폭 w를 추정할 수 있다.
3. 중점에서 반대쪽 윤곽까지 거리의 2/3에서 4/5 사이에서 천 한 겹을 잡는다. 접힌 선에서 1.2w보다 멀고 양 끝점에서도 원래 선분 길이의 1/4 이상 떨어진 곳을 택한다.
4. 접힌 선에서 멀어지는 방향으로 약 2w만큼 당기되 한 번에 옷 너비의 약 1/3까지만 움직인다. 부록에서는 접힌 경계가 gripper 속도의 절반 정도로 이동한다고 본다. 새 사진에서 곧은 경계가 사라지고 숨은 천이 드러나면 이 skill을 끝낸다. [당기는 거리와 종료 조건, 16쪽](https://arxiv.org/pdf/2612.25417v1#page=16)

[공개된 반대편 당기기 문서](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/skills/slide_top_layer_off_fold/SKILL.md)에는 중요한 차이가 있다. 문서에 따르면 180번 기록에서는 소매가 숨은 쪽을 당기자 옷이 기울고 소매는 그대로 가려져 있었다. 130번 기록에서는 건너편 소매를 당기자 숨었던 소매 전체가 드러났다. 저자들은 이 효과를 일부러 일으키기 위해 어느 선을 따라 얼마나 당길지는 관찰에서 추론한 내용으로 표시한다. 공개 문서는 반대편 윤곽에 닿는 바로 그 지점을 잡고 숨은 부분의 길이 정도만 당기도록 한다. 소매 끝만 나왔으면 한 번 더 시도하고, 몸판에 대각선 접힘이 생기면 중단한다. 같은 사진에서도 부록과 공개 문서가 가리키는 grasp pixel이 달라질 수 있어 재현할 때는 어느 쪽을 사용했는지 밝혀야 한다.

{% assign skill_figure = page.figures[3] %}
{% include paper-figure.html figure=skill_figure lang="ko" %}

소매가 나왔지만 어깨 옆에 여전히 뭉쳐 있다면 어떻게 할까? 몸판이 평평하고 다른 소매가 이미 뻗어 있으면 이제 보이는 소매 끝을 잡고 어깨선의 연장 방향으로 당긴다. 소매 끝이 몸판 바깥으로 나가면 멈춘다. 소매가 가슴 위를 덮고 있는 경우에는 단서가 달라진다. 맨 위에 놓인 자락의 끝이 보이므로 그 끝을 집어 접힌 선 너머 대칭 위치로 옮길 수 있다. 바깥으로 끌면 작업대를 벗어날 상황에서는 먼저 옷 전체를 안쪽으로 당겨 사방에 소매 하나 길이만큼 공간을 확보한다. 사진이 바뀔 때마다 다음에 적용할 규칙도 바뀔 수 있다. [공간 확보](https://arxiv.org/pdf/2612.25417v1#page=16) · [덮인 자락 뒤집기](https://arxiv.org/pdf/2612.25417v1#page=17) · [소매 끝 펴기](https://arxiv.org/pdf/2612.25417v1#page=18)

실제 평가에서 base agent는 현재 영상과 목표 영상, 고정한 문서를 함께 읽는다. 맞는 규칙이 없으면 직접 동작을 정할 수 있다. [공개한 평가 prompt](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/prompts/evaluation.txt)는 영상에서 판단할 근거가 부족하면 동작 제안을 보류하는 선택도 허용한다. 한 번 당긴 뒤에는 새 사진으로 다음 판단을 내린다. 별도 선택 모델을 학습하거나 weight를 갱신하거나 과거 궤적을 다시 검색하는 일 없이 네 가지 규칙을 그대로 사용한다. 옷을 다 펴거나 주어진 동작 수를 소진하면 episode가 끝난다. Planner가 완료를 선언했더라도 물리적으로 옷이 펴졌는지는 사진으로 확인해야 한다. [Algorithm 1, 28–36행](https://arxiv.org/pdf/2612.25417v1#page=11)

## 검증 결과

### 사람이 천을 아래로 밀어 넣으면 결과가 얼마나 달라질까

저자들이 구성한 실물 티셔츠 펼치기 과제는 episode 단위로 채점한다. 양쪽 소매가 바깥을 향하고 몸판이 넓게 펴진 상태에서 큰 접힘이나 심한 주름이 없어야 한다. 잔주름이나 목표 영상과의 약간의 위치 차이는 허용한다. xArm7 두 대가 쓸 수 있는 동작은 작은 옷에서 최대 12회, 중간 크기와 큰 옷에서 최대 20회다. 두 방법의 시각 입력과 제어 인터페이스는 같고 SkillGEM만 G0에서 찾은 네 가지 지침을 가져간다. [§§4.1–4.2 평가 조건](https://arxiv.org/pdf/2612.25417v1#page=7)

새 옷 한 벌마다 자동 배치 10회는 로봇이 옷의 중앙 부근을 들어 올려 작업대 위에 무작위로 떨어뜨린다. 수동 배치 5회에는 사람이 일부를 몸판 밑에 밀어 넣는 등 접힘과 가림을 추가한다. 사람이 바꾸는 것은 시작할 때의 옷 모양이다. 일단 시작하면 어느 곳을 잡아당길지는 agent가 정한다. 아래 표에서는 두 조건과 앞서 G0에서 확인한 결과를 나눴다. 증가 폭은 반올림 전 성공 횟수를 기준으로 필자가 계산했다. [Figure 8과 G0 결과](https://arxiv.org/pdf/2612.25417v1#page=7) · [저자 공개 자료의 배치별 집계](https://github.com/WhiteEurya/SkillGEM)

| 실물 로봇 · 위에서 본 RGB | 빈 library | 고정한 skill 4개 | 증가 폭(%p) |
| --- | --- | --- | --- |
| G0 · 발굴에 쓴 옷, 일반 배치 | 13/15 (86.7%) | 15/15 (100%) | +13.3 |
| G1–G7 · 자동 | 45/70 (64.3%) | 68/70 (97.1%) | +32.9 |
| G1–G7 · 수동 | 10/35 (28.6%) | 30/35 (85.7%) | +57.1 |
| G1–G7 · 합계 | 55/105 (52.4%) | 98/105 (93.3%) | +41.0 |

수동 배치는 새 옷 전체 시도의 3분의 1을 차지하지만 늘어난 성공 43회 가운데 20회가 이 조건에서 나왔다. 나머지 23회는 자동 배치에서 늘었다. 수동 배치에서 성공률 증가 폭이 더 컸다는 점은 천이 가려진 상황에서 규칙이 도움을 줬다는 해석과 맞는다. 다만 여러 유형의 가림을 함께 바꾼 실험이어서 수동 배치에서 늘어난 20회를 모두 반대편을 당기는 skill의 효과로 돌릴 수는 없다.

{% assign transfer_figure = page.figures[4] %}
{% include paper-figure.html figure=transfer_figure lang="ko" %}

### 규칙을 써도 어려웠던 큰 옷

분홍색 큰 티셔츠 G4에서는 성공 횟수가 4/15회에서 12/15회로 늘었다. 이 옷의 청록색 막대를 아래부터 읽어 보자. 진한 부분이 전체 15회의 60% 높이까지 올라간다. 자동 배치 10회 중 9회 성공한 것이다. 옅은 부분이 여기에 15회의 20%를 더하므로 수동 배치 5회 중 3회 성공한 셈이다. G4 한 벌에서만 수동 배치 실패가 2회 남았다. G1–G7 전체에서 skill을 써도 실패한 7회는 모두 큰 옷 네 벌에 몰렸고 그중 5회가 수동 배치였다. 작은 옷 두 벌은 base agent도 이미 11/15회와 13/15회에 성공했다. 작은 옷은 소매만 당겨도 옷 전체가 움직여 가려진 부분이 우연히 드러날 수 있다는 것이 저자들의 해석이다. [Figure 8과 §4.2](https://arxiv.org/pdf/2612.25417v1#page=7)

[Figure S8](https://arxiv.org/pdf/2612.25417v1#page=21)에서 G4의 2~4단계를 보면 옷 모양이 거의 달라지지 않는다. 11단계에 이르면 양쪽 소매가 바깥으로 뻗어 있지만 몸판 아래에는 비스듬한 접힘이 넓게 남아 있다. 마지막 줄에서 밑단이 펼쳐지고 큰 옷의 동작 한도 안인 16단계에 최종 사진이 나온다. 숨은 소매가 드러났는지와 과제를 끝냈는지를 따로 확인해야 하는 이유가 보인다. 사진에는 단계별로 어떤 skill을 선택했는지는 표시돼 있지 않다.

{% assign sequence_figure = page.figures[5] %}
{% include paper-figure.html figure=sequence_figure lang="ko" %}

### 같은 기록에서도 규칙을 추리는 방법에 따라 결과가 달라질까

[Table 1](https://arxiv.org/pdf/2612.25417v1#page=8)에서는 다시 G0를 쓴다. 저자들은 앞선 일반 평가보다 어려운 상태를 손으로 만들어 조건당 5회씩 진행했다. 동작 한도는 12회이며 실행 오류가 나면 일찍 종료한다. G0에서 모은 상호작용 기록과 배포 설정을 고정하고, 어떤 절차로 skill library를 만들지 바꿨다. 최종 shape IoU는 펼친 옷의 윤곽과 마지막 윤곽을 공간상에 정렬한 후 두 영역의 교집합 면적을 합집합 면적으로 나눈 값이다. 사용한 skill 수는 다섯 번을 통틀어 한 번이라도 호출한 종류를 센다.

| G0에서의 발굴 절차 | 사용 / 보유 | 성공 | 평균 동작 수 | Shape IoU |
| --- | --- | --- | --- | --- |
| 발굴 생략 | 0/0 | 1/5 | 12.0 | 0.52 |
| 의도와 결과 대조 생략 | 10/15 | 1/5 | 8.8 | 0.56 |
| 실패 유형에 따른 선별 생략 | 8/14 | 2/5 | 10.2 | 0.68 |
| 두 절차 모두 적용 | 4/4 | 4/5 | 5.2 | 0.84 |

처음 의도를 빼면 agent는 어려운 상황에서 진전을 보인 동작을 찾는다. 실패 유형과 대조하는 과정을 빼면 예상 밖의 효과가 두 번 이상 나타났다는 이유만으로도 후보에 남길 수 있다. 두 조건의 통합과 추상화 지침은 같다. 이 실험에서는 두 절차를 다 거친 library에 가장 적은 규칙이 남았고 성공 횟수도 가장 많았다. 그러나 결과 한 건이 달라지면 성공률이 20%p씩 움직인다. 두 절차를 하나씩 뺀 library를 새 티셔츠 일곱 벌에서 평가한 결과는 없어, 전이 성능이 오른 폭을 두 절차의 기여로 나누기는 어렵다. [Table S1](https://arxiv.org/pdf/2612.25417v1#page=13) · [반복된 효과를 남기는 조건](https://arxiv.org/pdf/2612.25417v1#page=15)

별도의 두 측정은 범위가 더 좁다. 실물 상호작용 374건을 이용한 offline 분석에서는 초기 상태별 표본 수를 맞춰 비복원 추출했다. 기록 150건을 뽑을 때 여러 순위를 섞으면 서로 다른 유용한 상태와 효과의 조합이 평균 6.60개, 1순위만 쓰면 5.85개였다. 20~150건 구간의 coverage 곡선 아래 면적은 9.59% 늘었지만 순위 일치 조건을 더 엄격하게 적용하면 차이가 민감하게 달라졌다. 이 수치는 기록에 얼마나 다양한 조합이 담겼는지를 측정한다. 판단 시간은 같은 모델 요청을 두 번 보내 22.15초와 약 28초를 측정했다. 평균 25.1초에는 로봇이 실제 움직인 시간이 빠져 있다. [Figure 10](https://arxiv.org/pdf/2612.25417v1#page=8) · [표집 분석](https://arxiv.org/pdf/2612.25417v1#page=9) · [부록 A.2](https://arxiv.org/pdf/2612.25417v1#page=12)

## 추가 분석

로봇이 잘못된 곳을 계속 잡아당기는 문제를 추적할 때 필자라면 동작 전후 사진과 함께 기대한 효과를 남기겠다. 그래야 나중에 옷의 다른 곳에서 우연히 일어난 유용한 변화를 찾아낼 수 있다. [ASPIRE의 라디오 사례](/paper/p/2607.00272/)에서는 프로그램을 고쳐 실행해 본 뒤 다른 과제에도 쓸 수 있는 교훈을 얻고, SkillGEM에서는 로봇이 어떤 효과를 의도적으로 재현해 보기 전에 이미 그 효과를 후보로 포착한다. [SkillGEM, §§2–3](https://arxiv.org/pdf/2612.25417v1#page=3)

**확인 제안.** 소매를 숨긴 초기 상태를 맞추고 [부록 C.1](https://arxiv.org/pdf/2612.25417v1#page=16)과 [공개 skill 문서](https://github.com/WhiteEurya/SkillGEM/blob/c9022c8f16628d500b9433f88dfc01e174f3b5bf/skills/slide_top_layer_off_fold/SKILL.md)의 두 grasp 규칙을 비교해 첫 당김에서 소매가 노출된 비율과 최종 episode 성공률을 따로 측정해 보자.

### 관련 논문

- [AgentDexSpan이 물체 좌표계에 기술을 저장하는 방식](/paper/p/2612.10606/)
- [OpenSauce가 다른 로봇에 과제 규칙과 코드를 옮기는 방법](/paper/p/2612.17072/)
