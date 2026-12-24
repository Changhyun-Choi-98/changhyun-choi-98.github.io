---
layout: paper-brief
nav_exclude: true
section: paper
title: "KARD: A Systematic Design of Robot-Use Agents for Complex Bimanual Manipulation Tasks"
description: "KARD tests a shirt grasp with a short lift. On 24 RoboDojo trials, removing stage budgets and return checks cut success from 91.7% to 75.0%."
paper_id: "arxiv:2612.01893"
permalink: /paper/p/2612.01893/
comment_id: "paper-2612.01893"
date: 2026-12-24
published_on: 2026-12-01
language: en
comments: true
authors: ["Chunyang Zhang", "Chenxu Wang", "Yehang Zhang", "Haojian Huang", "Wenqian Li", "Dan Qiao", "Zhenqiu Zhou", "Ruize Gao", "Binghui Xie", "Peiran Dong", "Yingjie Xu", "Leyi Wu", "Bohan Zhou", "Shiyuan Deng", "Haozhi Wang", "Han Yang", "Chunchun Yang", "Yangkai Wei", "Tianyi Zhang", "Kaiwen Zhou", "Zexi Li", "Yinchuan Li"]
affiliations: ["KNOWIN AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: "https://arxiv.org/abs/2612.01893v2"
aliases: ["KARD", "KnowinAgent-for-RoboDojo", "KARD-RSI", "KARD-Uni", "KARD-Uni Lite", "KnowinAgent-Uni Lite"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.01893v2
  - label: Project
    url: https://robo-harness.github.io/KnowinAgent-for-RoboDojo/
  - label: Code
    url: https://github.com/Robo-Harness/KnowinAgent-for-RoboDojo
summary: "KARD checks a grasp by lifting the cuff and watching the cloth, then decides how many steps it can spend on a retry. On 24 simulated RoboDojo cases, KARD-RSI earned full credit in 91.7% with stage budgets and return checks and 75.0% with both disabled."
summary_ko: "KARD는 셔츠 소매 끝을 살짝 들어 천이 따라오는지 확인하고, 남은 동작 수를 따져 다시 시도할지 정한다. RoboDojo 시뮬레이션 24건에서 KARD-RSI가 만점을 받은 비율은 단계별로 동작 수를 배정하고 복귀 가능성을 검사할 때 91.7%, 두 기능을 함께 끄면 75.0%였다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, contribution.system, contribution.method, artifact.toolkit, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.subgoal-planning, agent.failure-recovery, agent.replanning, agent.self-verification, trainstage.training-free, release.open-code]
featured_tags: [system.rua, agent.skill-library, agent.self-verification, armcount.bimanual, bench.robodojo]
conditions:
  - label: "KARD-RSI · GPT-6 Astra · scored practice and review of 43 skills for 54 RoboDojo variants"
    source: "§§2.1–2.3, 5.1 and 7.1, Figs. 2, 7 and 10–11"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, agent.skill-library, agent.episodic-memory, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, goal.generalization]
  - label: "KARD-RSI · GPT-6 Astra · ARX-X5 on 270 held-out RoboDojo episodes, including Open"
    source: "§§2.1–2.5, 5.1–5.2, 6.3 and 7.2, Figs. 5–6, Tables 4 and 9, Appendix A"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.skill-library, role.planner, role.verifier, role.executor, evalenv.simulation, sim.isaac-sim, bench.robodojo, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, modality.language, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, task.grasping, task.pick-and-place, task.regrasping, task.insertion, task.pouring, task.folding, task.button-pressing, task.tool-use, object.deformable-object, object.rigid-object, object.articulated-object, object.clutter, object.occlusion, object.tight-tolerance, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, split.scene-split, acceleration.caching, statistics.standard-error, metric.task-score, metric.success-rate, goal.generalization]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "KARD-RSI · SAM 3 masks, MoGe-2 and two-view target estimation"
    source: "§§2.4 and 5.1, Appendix A.1 and A.4, Figs. 14–15"
    tags: [methodrole.frozen-tool, role.state-estimator, evalenv.simulation, bench.robodojo, cameraview.multi-view, task.insertion, object.tight-tolerance, goal.precision]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.depth, origin.estimated, use.planner-input]
  - label: "KARD-RSI · task skill, review, geometry, wrist views and budget planning ablations · 24 cases each"
    source: "§6.2, Table 8, Appendix A.5 and Fig. 16"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, task.folding, task.pouring, task.insertion, object.clutter, object.deformable-object, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.standard-error, metric.task-score, metric.success-rate, goal.compute-efficiency]
  - label: "KARD-RSI · open-weight Qwen3.8-Flash-Next on 252 RoboDojo episodes"
    source: "§§5.1 and 5.4, Table 6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.skill-library, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.rgb, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "uni-robot-agent · Qwen3.8-Flash-Next on the same scale of RoboDojo evaluation"
    source: "§5.4 and Table 6"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "KARD-Uni · GPT-6.3 Astra · local RoboDojo run with RGB previews on 46 variants, 138 episodes"
    source: "Table 1, §§3.1–3.3 and 4.2, Tables 3 and 7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, role.critic, role.verifier, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, dataunit.video-clip, action.policy-code, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, task.folding, task.insertion, task.tool-use, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "KARD-Uni · released MoGe-3 checkpoint and stereo scaling at inference"
    source: "§3.2 and Table 1"
    tags: [methodrole.frozen-tool, adapt.frozen-backbone, role.state-estimator, evalenv.simulation, bench.robodojo, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.depth, origin.estimated, use.planner-input, stage.inference-only]
  - label: "KARD-Uni Lite · GPT-6.3 Astra · official RoboDojo Separate mode, 34 tasks and 1,700 episodes"
    source: "§§3.3, 4.1 and 6.1, Tables 2–3 and 7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, task.folding, task.insertion, task.tool-use, scenario.long-horizon, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "HERON-WorldRUA · GPT-6.2 Astra · official RoboDojo Separate mode comparator"
    source: "§4.1 and Table 2"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
  - label: "KARD-RSI · AgileX in SAPIEN · fresh skills on ten RoboTwin 2.0 tasks, 60 unseen episodes"
    source: "§§5.1, 5.3 and 7.1–7.2, Tables 5 and 9"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.skill-library, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, exposure.held-out, unseen.unseen-scene, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboScript · one demonstration per task · RoboTwin 2.0 reference"
    source: "§5.3 and Table 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, exposure.one-shot, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical AgileX Piper · KARD-RSI · arrange digits and insert a clear tube without prepared skills"
    source: "§8, Figs. 8a–b and 9a–b"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, bench.robodojo, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, cameraview.multi-view, scenario.tabletop, task.grasping, task.regrasping, task.pick-and-place, task.insertion, object.tight-tolerance, action.policy-code, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo, goal.precision]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Physical AgileX Piper · KARD-RSI · practiced xylophone skill with a slip-triggered stop"
    source: "§8, Figs. 8c and 9c"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.skill-library, evalenv.real-robot, bench.robodojo, armcount.bimanual, morphology.two-finger, cameraview.multi-view, task.grasping, task.tool-use, object.occlusion, scenario.tabletop, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input]

figures:
  - image: /paper/p/2612.01893/images/rsi-design.webp
    alt:
      en: "KARD-RSI task and local agents exchange programs and observations with the runtime above a diagram of skill review."
      ko: "KARD-RSI에서 task agent와 local agent가 실행 환경과 주고받는 코드와 관측, 연습 기록을 검토하는 과정."
    caption:
      en: "Follow the bottom row from right to left. Review turns practice records into a read-only skill. Above it, the task agent can still write a new program for each observation."
      ko: "아래쪽을 오른쪽에서 왼쪽으로 따라가면 연습 기록을 검토해 읽기 전용 skill을 만든다. 위쪽의 task agent는 그 skill을 유지하면서 관측마다 새 프로그램을 짤 수 있다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.01893v2#page=4"
  - image: /paper/p/2612.01893/images/practice-cuff.webp
    alt:
      en: "Six views of folding practice, from a cuff held between closed jaws to a coordinated lift of both hem corners."
      ko: "닫힌 그리퍼 사이로 소매 끝이 보이는 순간부터 양쪽 밑단을 함께 드는 순간까지 셔츠 접기 연습을 담은 여섯 장면."
    caption:
      en: "In (b) the width check has already called the grasp a miss. In (c) the raised sleeve settles the question. The robot uses the new helper on the hem in (e) during the same practice run."
      ko: "(b)에서 그리퍼 간격으로는 이미 실패 판정이 났다. (c)에서 소매가 따라 올라오자 파지를 확인하고, 같은 연습 중 (e)에서 새 함수를 밑단에 적용한다."
    locator: "Fig. 10 · PDF p. 26"
    source: "https://arxiv.org/pdf/2612.01893v2#page=26"
  - image: /paper/p/2612.01893/images/test-cuff.webp
    alt:
      en: "A smaller checkered shirt among objects, a second cuff test, the paired hem lift and the final inspection."
      ko: "물건 사이에 놓인 더 작은 체크무늬 셔츠에서 소매 파지를 재확인하고 양쪽 밑단을 들어 접은 뒤 검사를 마치는 모습."
    caption:
      en: "Compare (b) with the practice grasp. The cloth still follows the fingers. By (c) the agent has already measured the left hem again after a stall. The wrist view in (e) checks the fold after release."
      ko: "(b)를 연습 때와 비교하면 이번에도 천이 손끝을 따라온다. (c)는 왼팔이 멈춰 밑단을 다시 측정한 뒤의 장면이다. (e)에서는 천을 놓은 뒤 접힌 모양을 손목 카메라로 확인한다."
    locator: "Fig. 12 · PDF p. 28"
    source: "https://arxiv.org/pdf/2612.01893v2#page=28"
  - image: /paper/p/2612.01893/images/fold-budget.webp
    alt:
      en: "Two folding runs on the same layout with a wooden stick, with a timeline of all stages under a 500-action limit."
      ko: "나무 막대가 놓인 같은 장면에서 500번의 동작 한도 안에 셔츠를 접은 두 실행과 단계별 동작 수."
    caption:
      en: "In (k), green marks the return home. In the lower run it comes before three orange repairs. In the upper run the agent stops trying to clear the stick at 137 and still has 60 actions left at the end."
      ko: "(k)의 초록색 구간이 복귀다. 아래 실행에서는 복귀 뒤 주황색 보정 구간이 세 번 이어진다. 위 실행은 137번째 동작에서 막대 치우기를 포기하고 60회를 남긴 채 끝난다."
    locator: "Fig. 16 · PDF p. 33"
    source: "https://arxiv.org/pdf/2612.01893v2#page=33"
  - image: /paper/p/2612.01893/images/piper-checks.webp
    alt:
      en: "Real camera views of a slipped digit, a tube offset from its socket and a mallet aimed at a retaining peg."
      ko: "숫자 조각을 놓친 장면, 구멍 중심에서 벗어난 시험관, 실로폰 고정 핀 위로 향한 채를 보여 주는 실물 카메라 영상."
    caption:
      en: "The offsets in (b) describe the tube relative to the socket. In (c) the gripper hides the peg from above. The right wrist reveals where the mallet would land."
      ko: "(b)의 수치는 시험관이 구멍 중심에서 벗어난 거리다. (c)에서는 그리퍼에 가려 위에서 보이지 않는 고정 핀과 채의 위치 관계가 오른쪽 손목 영상에 드러난다."
    locator: "Fig. 9 · PDF p. 18"
    source: "https://arxiv.org/pdf/2612.01893v2#page=18"
---

## At a Glance

- **Problem.** A gripper can close completely on a thin sleeve. Opening it to retry can undo a good grasp, while carrying on with an empty hand can ruin the fold.
- **Contribution.** KARD lets a vision-language model write short Python programs that move both arms and test what happened. A small lift lets the robot watch for cloth rising with the fingers.
- **Novelty.** KARD-RSI saves checks from scored practice and measures each new shirt afresh. Under revised rules KARD-Uni builds its plan within one episode, using a video preview when available. Both keep model weights fixed.
- **Evidence.** On 24 RoboDojo simulation cases, disabling stage budgets and return checks together lowered KARD-RSI’s full-credit rate from 91.7% to 75.0%. In a separate official evaluation, KARD-Uni Lite averaged 83.69% success across four categories.
- **Limitation.** The cameras cannot directly measure contact force. The physical robot examples show individual recoveries and a stop after a slip. They provide no repeated-trial success rates.

{% assign design = page.figures[0] %}{% include paper-figure.html figure=design lang="en" %}

## System Design

### Can the robot trust a closed gripper?

At action 31 of a simulated shirt fold, the left gripper reports an opening of zero. The pickup routine returns `missed` and cancels the motion across the shirt. Look between the fingertips in the wrist image. There is cloth in the gap. The robot keeps the fingers closed and lifts the wrist **71 mm in four actions**. Both the head and wrist cameras show the cuff rising. Now the agent has a reason to carry the sleeve. If the cloth had stayed on the table, the gripper would still be close enough to try again. [§2.2](https://arxiv.org/pdf/2612.01893v2#page=5) · [Fig. 10b–c](https://arxiv.org/pdf/2612.01893v2#page=26)

This is a practice run of **KnowinAgent-for-RoboDojo (KARD)**. Its RSI version can change the written instructions and Python functions for a task during scored practice. The coding model and shared tools stay fixed. RSI needs no demonstration or weight updates to develop these routines. The model gets a chance to change its next program whenever the runtime sends back images, poses reached, tracking errors, check results and the number of steps left. A program can take several simulator steps. Compatible commands from the two arm queues can run in the same step. [§2.1](https://arxiv.org/pdf/2612.01893v2#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.01893v2#page=4)

The robot still needs a target for each hand before it can try that lift. Given a description and a calibrated RGB view, `locate` uses a SAM 3 mask and MoGe-2 geometry to estimate the object’s center, size and top height in the robot frame. A visible support surface can set the depth scale. For the shirt, the agent projects landmarks onto the measured cloth plane and checks which arm can reach each pose. It can query a saved frame again without spending a simulator step. Moving a wrist for a better view uses steps. [§2.4](https://arxiv.org/pdf/2612.01893v2#page=6) · [Appendix A.1](https://arxiv.org/pdf/2612.01893v2#page=25)

{% assign practice = page.figures[1] %}{% include paper-figure.html figure=practice lang="en" %}

### What can the next shirt reuse?

After folding both sleeves, the agent writes `cloth_grasp_stage`. The next program imports it to pinch the bottom corners. Setting `lift=0` lets each gripper close before either arm lifts. Raising the corners together lets the robot carry both to the shoulders and finish in 301 actions. Review combines this run with a second successful run of 361 actions. The resulting skill keeps five stages, from measuring landmarks to returning both arms home. It drops the practice coordinates, the cloth plane height of 0.779 m and the left grasp angle of −85.2°. [Appendix A.2](https://arxiv.org/pdf/2612.01893v2#page=26) · [Fig. 11a](https://arxiv.org/pdf/2612.01893v2#page=27)

The [frozen function in Fig. 11b](https://arxiv.org/pdf/2612.01893v2#page=27) makes an important distinction. If the pickup reports a miss and the requested lift is positive, the function first tests whether that arm can reach the higher pose. An unreachable target or a failed move ends the check in failure. A completed probe returns `visual_confirmation_required`. Even a pickup that already reported `lifted` gets that same response. The task agent must still look for the cloth in the new images.

The test shirt measures 48.2 × 25.3 cm and lies at −4° among other objects. The agent measures a new left cuff angle of −45°. Again the fingers close to zero. This time the frozen helper runs a three-action test lift. The head and wrist views confirm that the cuff rises, so the arm carries it across the shirt. Later the left arm stalls above the hem. The agent moves the opposite wrist aside and measures the left corner again. It passes the new coordinates to the same lifting function. The arms lift together, bring the corners up to the shoulders and release them in sequence. A wrist image at action 258 confirms the sleeve and body geometry. Both arms are home at action 270, earning 100/100. Only the episode plan changed during the recovery. The skill stayed read-only and the agent received no live score. [Recovery after the stall](https://arxiv.org/pdf/2612.01893v2#page=27) · [Fig. 12](https://arxiv.org/pdf/2612.01893v2#page=28)

{% assign transfer = page.figures[2] %}{% include paper-figure.html figure=transfer lang="en" %}

The same visual test helps with a different ambiguity in [SEEK’s coin pickup](/paper/p/2611.33915/). A rigid coin keeps the fingers apart, while the cuff lets them close completely. In both cases, watching the object move with the fingers resolves what the final opening alone leaves uncertain.

### When does the agent give up on a correction?

KARD-RSI can delegate a delicate adjustment to a local agent. The task agent specifies the permitted motions, how far to move at once, whether the fingers may open, a step cap and a visible sign of success. In a coin insertion the wrist views still showed the coin’s lower edge at the expected slot height. The local agent raised the coin slightly, kept its grasp and returned `unresolved` with 155 actions left. [§2.2](https://arxiv.org/pdf/2612.01893v2#page=5)

The slot was stationary. The task agent could triangulate its endpoints from unobstructed views saved before pickup and found it about 11 mm lower than expected. The coin had moved, so its position needed fresh images. The two camera rays for its lower edge missed each other by 6 mm, exceeding the 3 mm limit. Fitting a disk around the more reliable center placed the edge 6.5 mm above the slot and 4.7 mm off center. The local agent shifted sideways by 4.7 mm and lowered the coin 10 mm in increments of 1–2 mm. It released the coin when the slot rim hid the lower edge. Both arms returned home at action 203 of 300 for full credit. [Fig. 15](https://arxiv.org/pdf/2612.01893v2#page=31) · [Appendix A.4](https://arxiv.org/pdf/2612.01893v2#page=32)

### What changes when the step limit is hidden?

In RSI the agent estimates how many steps each stage needs. It revises the plan after two failures on a subgoal, after spending more than 1.5 times that stage’s allowance or when later stages are at risk. The runtime also checks individual moves. For a proposed move it adds the move cost, the estimated return from the proposed poses and a reserve of ten actions. If the sum exceeds the remaining steps, it blocks the move. Return motions and explicitly final moves are exempt. [§2.5](https://arxiv.org/pdf/2612.01893v2#page=7) · [Appendix A.1](https://arxiv.org/pdf/2612.01893v2#page=25)

The revised RoboDojo Agent Track withheld the step limit and barred prepared task skills and refinement from benchmark rollouts. **KARD-Uni** can study an official RGB preview for cues such as the moment a cuff starts rising. It gets no recorded joint trajectories. Any new helper expires with the episode. If head-camera previews have a median length of F frames and the controller runs at f Hz, Uni plans for `round(1.2F + 4f)` steps. The paper’s example of 500 frames at 25 Hz gives 700 steps, allowing 20% for retries and four seconds for settling and return. This estimate can discourage a retry but can never block a move. Without a frame count there is no estimate. [Table 1 and §3.1](https://arxiv.org/pdf/2612.01893v2#page=8)

Uni also scales pretrained MoGe-3 predictions with stereo matches and checks the clearance between synchronized arms before moving. The task agent calls contact routines directly. At the end it waits five steps for settling and inspects the views. An optional critic can review the result twice in a fresh context. Only the task agent moves the arms. [§§3.2–3.3](https://arxiv.org/pdf/2612.01893v2#page=9)

## Operating Conditions

### How did the robot that got home first score only 20?

In a different randomized shirt layout, a wooden stick lies beside the right hem. Both runs in [Fig. 16](https://arxiv.org/pdf/2612.01893v2#page=33) know the 500-action limit. The run without budget planning leaves the stick alone, folds the shirt and gets home at action 251. The fold misses the benchmark tolerances. Three repairs then consume 111, 57 and 54 actions. By action 473 the arms are away from home and the remaining 27 actions cannot get them back. The episode earns 20/100.

The full system actually spends **137 actions** failing to clear the stick, well over the planned 50. It has 363 left and had set aside 311 for the folds and final return. The agent abandons cleanup, shifts the right cuff grasp about 25 mm inward and keeps the sleeve inside the shirt outline. At action 421, after checking the fold, it has 79 actions left against a return estimate of 34 plus a reserve of ten. It finishes at 440 with 100/100. The two paths already diverged at the start, so this single pair cannot identify which individual correction cost the other run its points. [Appendix A.5](https://arxiv.org/pdf/2612.01893v2#page=32)

{% assign budget = page.figures[3] %}{% include paper-figure.html figure=budget lang="en" %}

[Table 8](https://arxiv.org/pdf/2612.01893v2#page=15) compares six configurations in RoboDojo simulation. Each faces four layouts apiece for coin insertion, randomized folding, toy stacking, vase pouring, object classification and block sweeping. All configurations score 100 on the eight classification and sweeping cases. The other 16 make up the contact-rich subset. A score can include partial credit. A success requires 100 points.

| KARD-RSI configuration | Success, 24 cases | Mean score, 16 contact cases | Programs per episode |
| --- | ---: | ---: | ---: |
| Full system | 91.7% | 92.5 | 29.8 |
| No stage budgets or return checks | 75.0% | 70.0 | 37.8 |
| No task skill | 75.0% | 67.5 | 34.1 |
| Raw practice notes in place of review | 70.8% | 71.2 | 35.8 |
| No metric spatial tools | 79.2% | 77.5 | 35.5 |
| No wrist-view helpers | 87.5% | 85.0 | 35.8 |

Removing stage budgets and return checks together cost **16.7 percentage points** of success across the 24 cases. The two conditions shared the same information about the step limit. The comparison leaves the separate effect of each check open and says nothing about Uni’s estimate from video. The contact score fell by 22.5 points, while estimated API cost rose from $1.24 to $1.42 per episode. Removing the wrist-view helpers saved simulator steps on average, using 60.2% of the cap versus 62.8%, but required more programs. The camera remained available and the agent sometimes wrote its own code to move it. [§6.2](https://arxiv.org/pdf/2612.01893v2#page=15) · [Appendix A.3](https://arxiv.org/pdf/2612.01893v2#page=30)

### Which results can be compared?

RoboDojo simulates two ARX-X5 arms in Isaac Sim. Spatial estimates come from calibrated RGB views. The agent also receives robot state, with no simulator depth or hidden object poses. The original local RSI protocol included the Open category. The revised track averages Generalization, Precision, Long-Horizon and Memory equally. [§4](https://arxiv.org/pdf/2612.01893v2#page=10) · [§5.1](https://arxiv.org/pdf/2612.01893v2#page=11)

| Simulation and sample | Setup | Result |
| --- | --- | --- |
| RoboDojo, 54 variants × 5 layouts | Local RSI, GPT-6 Astra, reviewed skills | 221/270 full credit. Five-category means of 87.60 points and 82.83% success. [§5.2](https://arxiv.org/pdf/2612.01893v2#page=12) |
| RoboDojo, 252 unseen episodes | Qwen3.8-Flash-Next with RSI or uni-robot-agent | Five-category mean score 36.8 versus 31.4 and success 29.6% versus 25.0%. RSI earned full credit in 71/252. [§5.4](https://arxiv.org/pdf/2612.01893v2#page=13) · [Table 6](https://arxiv.org/pdf/2612.01893v2#page=14) |
| RoboDojo, 46 variants × 3 layouts | Local Uni, GPT-6.3 Astra, official previews | 126/138 full credit. Four-category means of 93.78 points and 92.71% success. Mean duration 578 seconds. [Table 3](https://arxiv.org/pdf/2612.01893v2#page=10) |
| RoboDojo, 34 tasks × 50 episodes | Official Uni Lite, GPT-6.3 Astra, Separate mode | 1,407/1,700 full credit. Four-category means of 85.45 points and 83.69% success. [Tables 2–3](https://arxiv.org/pdf/2612.01893v2#page=10) |
| RoboTwin 2.0, ten tasks × six unseen seeds | RSI, two AgileX arms in SAPIEN, fresh skills after two Clean practice episodes and one review per task | 29/30 Clean and 28/30 Randomized, or 95.0% overall. RoboScript starts with one demonstration per task and reports 87.5%. [§5.3](https://arxiv.org/pdf/2612.01893v2#page=12) · [Table 5](https://arxiv.org/pdf/2612.01893v2#page=13) |

Pooling the official episodes gives 82.76% success. The category average gives Memory’s six tasks the same weight as Generalization’s twelve. On December 22, 2026, Uni Lite led the reported standings on that average. HERON-WorldRUA with GPT-6.2 Astra had lower success at 82.81% but a higher mean score of 85.87. On Long-Horizon tasks, incomplete episodes contributed 6.70 points to its score and 3.01 to Lite’s. The local Uni and official Lite runs also differ in layouts and sample size. Lite trims older images to fit a service limit, but the score gap cannot isolate that change. [§3.3](https://arxiv.org/pdf/2612.01893v2#page=9) · [Table 2](https://arxiv.org/pdf/2612.01893v2#page=10)

RSI reused the standard skill on 11 of 12 randomized task variants. Eight of those eleven earned full credit on all five new layouts. Bowl stacking in clutter needed its own skill. Across the 270 runs, 39 of 49 incomplete episodes ended with the agent calling `finish` and only two reached the step limit. Reserving enough steps still leaves the robot with the problem of recognizing an unfinished task. [§5.2](https://arxiv.org/pdf/2612.01893v2#page=12) · [§6.3](https://arxiv.org/pdf/2612.01893v2#page=15)

### What did the physical robot detect?

In simulation, Uni Lite earned full credit on 50/50 tube insertions but only 5/50 xylophone episodes. A final image shows a seated tube. It cannot tell which bars the mallet has struck or in what order. The physical examples use RSI and illustrate what the robot can see during a strike. [Table 7](https://arxiv.org/pdf/2612.01893v2#page=14)

The authors used two AgileX Piper arms, two fixed calibrated cameras and an RGB camera on each wrist. With no demonstration or prepared skill, RSI recovered a dropped digit by gripping a wider part of the 8. In a second task it held a transparent tube still and selected the tip again in two views. That reduced the gap between the two viewing rays from 11.3 to 2.9 mm. This measures agreement between observations. The tube still caught at the socket, so the robot lifted it, measured the lateral offset and shifted it before seating it. [§8](https://arxiv.org/pdf/2612.01893v2#page=17)

With a practiced xylophone skill, the right wrist camera showed that the mallet was about to hit a retaining peg. The robot shifted its aim toward the center of the bar. After five strikes the shaft slipped, and the sight of empty fingers stopped the next strike. The authors give no aggregate hardware success rate for these examples. [Figs. 8–9](https://arxiv.org/pdf/2612.01893v2#page=18) · [Play Xylophone](https://arxiv.org/pdf/2612.01893v2#page=19)

{% assign piper = page.figures[4] %}{% include paper-figure.html figure=piper lang="en" %}

## Further Analysis

For a grasp that can look empty, I would keep the small diagnostic motion and the observation that justifies continuing together in the skill. The cuff example shows why a successful wrist motion alone cannot settle the question. [Fig. 11](https://arxiv.org/pdf/2612.01893v2#page=27)

**Limitation (authors).** RGB leaves the forces in a tight insertion unobserved, and repeated model calls can take minutes per episode. [§10](https://arxiv.org/pdf/2612.01893v2#page=20)

**Proposed check.** On the same randomized shirt layouts, switch stage budgets and return checks on and off independently under a fixed cap, recording fold accuracy before return and the fraction of runs that get both arms home. [Table 8](https://arxiv.org/pdf/2612.01893v2#page=15)

### Related Papers

- [How SkillGEM turns a pull on one sleeve into a rule for uncovering the other on real shirts](/paper/p/2612.25417/)
- [How LongRua-Mech decides whether missing evidence should prevent a gripper from opening](/paper/p/2612.36158/)
- [How HERON-WorldRUA-Preview checks the path of a held pen and interrupts a move after a slip](/paper/p/2612.29099/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 얇은 소매를 제대로 집어도 그리퍼가 끝까지 닫힌다. 다시 잡으려고 손을 벌렸다가는 소매를 놓치고, 빈손으로 접기를 계속하면 남은 동작이 헛수고가 된다.
- **기여.** KARD에서는 vision-language model이 양팔을 움직이고 결과를 확인하는 짧은 Python 프로그램을 짠다. 소매 끝을 살짝 들면 천이 손끝을 따라오는지 볼 수 있다.
- **Novelty.** KARD-RSI는 점수를 받으며 연습할 때 알아낸 확인 절차를 저장하고 셔츠가 바뀔 때마다 위치를 다시 잰다. 규칙이 바뀐 뒤 나온 KARD-Uni는 한 episode 안에서 계획을 세우며, 예시 영상이 있으면 참고한다. 두 방식 모두 모델 가중치를 고정한다.
- **검증.** RoboDojo 시뮬레이션 24건에서 단계별 동작 수 배정과 복귀 가능성 검사를 함께 끄면 KARD-RSI의 만점 비율이 91.7%에서 75.0%로 낮아졌다. 별도 공식 평가에서 KARD-Uni Lite의 네 영역 평균 성공률은 83.69%였다.
- **한계.** 카메라로는 접촉력을 직접 잴 수 없다. 실물 로봇에서는 파지를 복구하거나 미끄러짐을 감지해 멈춘 사례를 보여 줬다. 같은 작업을 반복한 성공률은 보고하지 않았다.

{% assign design = page.figures[0] %}{% include paper-figure.html figure=design lang="ko" %}

## 시스템 설계

### 그리퍼가 끝까지 닫혔다면 소매를 놓친 걸까?

시뮬레이션에서 셔츠를 접던 로봇이 31번째 동작을 마쳤다. 왼쪽 그리퍼의 두 손가락 사이 간격은 0이다. 집기 함수는 `missed`를 반환하고 소매를 가슴 쪽으로 옮기려던 동작을 취소한다. 그런데 손목 카메라로 보니 손끝 사이에 천이 끼어 있다. 로봇은 그리퍼를 닫은 채 **네 번의 동작으로 손목을 71 mm** 올린다. 머리와 손목 카메라 모두에서 소매 끝이 따라 올라온다. 이제 소매를 옮겨도 된다. 천이 탁자 위에 그대로 남았다면 아직 손이 소매 끝에 가까워 그 자리에서 다시 집을 수 있다. [§2.2](https://arxiv.org/pdf/2612.01893v2#page=5) · [Fig. 10b–c](https://arxiv.org/pdf/2612.01893v2#page=26)

**KnowinAgent-for-RoboDojo(KARD)**의 RSI 버전이 연습 도중에 찾아낸 확인 방법이다. 점수를 받으며 연습하는 동안에는 작업별 지침과 Python 함수를 고칠 수 있다. 코드를 만드는 모델과 공통 도구는 고정한다. 이 절차를 만들 때 시연이나 가중치 업데이트가 필요하지 않다. 실행 환경인 runtime은 프로그램이 끝날 때마다 카메라 영상과 실제로 도달한 자세, 목표와의 오차, 확인 결과, 남은 동작 수를 돌려준다. 이를 받은 task agent가 다음 프로그램을 짠다. 프로그램 하나가 여러 simulator step을 쓸 수 있고, 두 팔의 대기열에서 동시에 실행할 수 있는 명령은 한 step에 처리한다. [§2.1](https://arxiv.org/pdf/2612.01893v2#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.01893v2#page=4)

소매를 들어 보려면 먼저 각 손을 어디로 보낼지 정해야 한다. `locate`는 찾을 물체에 대한 설명과 보정된 RGB 영상을 받는다. SAM 3가 물체 영역을 구분하면 MoGe-2로 얻은 3D 정보와 결합해 로봇 좌표계에서 물체의 중심과 크기, 윗면 높이를 추정한다. 높이를 아는 받침면이 보이면 이를 기준으로 깊이의 척도를 맞출 수 있다. 셔츠의 경우 천이 놓인 평면을 측정한 뒤 소매 끝과 밑단 모서리 같은 지점을 그 위에 투영하고, 각 자세에 어느 팔이 도달할 수 있는지 확인한다. 저장해 둔 영상을 다시 측정할 때는 simulator step이 들지 않는다. 더 잘 보이는 곳으로 손목을 옮기면 그만큼 동작 수를 쓴다. [§2.4](https://arxiv.org/pdf/2612.01893v2#page=6) · [부록 A.1](https://arxiv.org/pdf/2612.01893v2#page=25)

{% assign practice = page.figures[1] %}{% include paper-figure.html figure=practice lang="ko" %}

### 셔츠가 바뀌어도 그대로 쓸 수 있는 것은 무엇일까?

두 소매를 접은 뒤 agent는 `cloth_grasp_stage`라는 함수를 만든다. 바로 다음 프로그램에서 이 함수를 불러 양쪽 밑단 모서리를 집는다. 여기서는 `lift=0`으로 설정한다. 먼저 집은 쪽이 천을 바로 들어 올리지 않도록 해 양쪽 그리퍼가 모두 닫힐 때까지 기다리는 것이다. 두 모서리를 함께 들어 어깨 쪽으로 옮기고 양팔을 복귀시키기까지 301번의 동작이 들었다. 이 기록과 361번 만에 성공한 두 번째 연습 기록을 함께 검토한다. 이렇게 만든 skill에는 기준점 측정부터 양팔 복귀까지 다섯 단계를 남긴다. 연습 때 쓴 좌표와 천이 놓인 높이 0.779 m, 왼쪽 소매를 잡은 각도 −85.2°는 고정값에서 뺀다. [부록 A.2](https://arxiv.org/pdf/2612.01893v2#page=26) · [Fig. 11a](https://arxiv.org/pdf/2612.01893v2#page=27)

[Fig. 11b에 실린 최종 함수](https://arxiv.org/pdf/2612.01893v2#page=27)를 보면 어디까지 코드가 판단하는지 알 수 있다. 집기에 실패했다는 결과가 오고 요청한 높이가 0보다 크면, 먼저 그 팔이 목표 높이에 도달할 수 있는지 확인한다. 도달할 수 없거나 실제 이동에 실패하면 검사도 실패로 끝난다. 시험 삼아 들어 올리는 데 성공하면 `visual_confirmation_required`를 반환한다. 애초에 집기 함수가 `lifted`를 반환한 경우에도 같은 답이 나온다. 새 영상에서 천이 실제로 손끝을 따라왔는지는 task agent가 확인해야 한다.

평가에서는 탁자 위의 여러 물건 사이에 48.2 × 25.3 cm짜리 더 작은 셔츠가 −4° 기울어져 있다. 새로 잰 왼쪽 소매 끝의 파지 각도는 −45°다. 그리퍼 간격이 다시 0이 되자 연습을 마치고 고정한 함수가 세 번의 동작으로 소매를 살짝 들어 본다. 머리와 손목 영상에서 소매 끝이 올라온 것을 확인하고 가슴 쪽으로 옮긴다. 이어서 왼팔이 밑단 위에서 멈춘다. 반대쪽 손목을 옆으로 옮긴 다음 왼쪽 밑단 모서리의 위치를 다시 잰다. 그 좌표를 기존 함수에 넣어 두 모서리를 함께 들어 올리고 어깨 쪽으로 옮긴 뒤 한쪽씩 놓는다. 258번째 동작에서 손목 영상으로 소매와 몸판이 기준에 맞게 접혔는지 확인한다. 270번째에 양팔이 처음 위치로 돌아오면서 100점을 받는다. 도중에 바꾼 것은 이번 실행의 계획뿐이다. 저장한 skill은 읽기 전용이었고 실시간 점수도 주어지지 않았다. [왼팔이 멈춘 뒤의 복구 과정](https://arxiv.org/pdf/2612.01893v2#page=27) · [Fig. 12](https://arxiv.org/pdf/2612.01893v2#page=28)

{% assign transfer = page.figures[2] %}{% include paper-figure.html figure=transfer lang="ko" %}

[SEEK에서 동전을 집는 사례](/paper/p/2611.33915/)도 들어 보는 동작으로 모호함을 푼다. 단단한 동전이 물리면 그리퍼가 끝까지 닫히지 않고, 얇은 소매가 물리면 끝까지 닫힌다. 두 경우 모두 손가락 사이의 최종 간격만으로는 판정하기 어려운 파지 성공 여부를 물체가 손끝을 따라오는지 보고 확인한다.

### 미세 조정을 언제 멈추고 다시 측정할까?

KARD-RSI의 task agent는 정밀한 조정을 local agent에 맡길 수 있다. 허용하는 동작과 한 번에 움직일 거리, 그리퍼를 열어도 되는지, 최대 동작 수, 화면에서 무엇이 보이면 성공으로 볼지 정해 준다. 동전을 저금통에 넣을 때는 예상한 투입구 높이까지 내렸는데도 손목 영상에 동전 아랫부분이 계속 보였다. local agent는 동전을 놓지 않고 조금 들어 올린 뒤, 155번을 더 움직일 수 있는 상태에서 `unresolved`를 반환했다. [§2.2](https://arxiv.org/pdf/2612.01893v2#page=5)

투입구는 움직이지 않았다. task agent는 동전을 집기 전에 저장해 둔 두 시점의 영상으로 투입구 양 끝을 삼각측량했다. 다시 계산한 투입구는 처음 예상보다 약 11 mm 낮았다. 반면 손에 쥔 동전은 이미 움직였으니 새 영상으로 위치를 구해야 한다. 두 카메라에서 동전 아래 모서리를 향해 그은 광선 사이의 최단 거리가 6 mm로 허용치 3 mm를 넘었다. 이 측정은 버리고 더 정확하게 잡힌 중심을 기준으로 원판을 맞췄다. 그러자 동전 아래 모서리가 투입구보다 6.5 mm 높고 중심에서 옆으로 4.7 mm 벗어나 있다는 계산이 나왔다. local agent는 옆으로 4.7 mm 옮긴 다음 1~2 mm씩 총 10 mm 내렸다. 투입구 테두리에 동전 아랫부분이 가려지자 그리퍼를 열었다. 300번 중 203번째 동작에서 양팔이 복귀해 만점을 받았다. [Fig. 15](https://arxiv.org/pdf/2612.01893v2#page=31) · [부록 A.4](https://arxiv.org/pdf/2612.01893v2#page=32)

### 동작 한도를 알 수 없으면 어떻게 달라질까?

RSI에서는 단계마다 몇 번의 동작이 필요할지 예상한다. 한 단계에서 두 번 실패하거나, 예상한 동작 수의 1.5배를 넘게 쓰거나, 뒤에 남은 단계를 마치기 어려워지면 계획을 고친다. runtime은 개별 동작도 검사한다. 제안한 동작에 필요한 횟수, 그 동작을 마친 자세에서 복귀하는 데 필요한 예상 횟수, 여유분 10회를 더한다. 합이 남은 동작 수를 넘으면 실행을 막는다. 복귀 자체와 명시적으로 마지막이라고 표시한 동작은 이 검사에서 제외한다. [§2.5](https://arxiv.org/pdf/2612.01893v2#page=7) · [부록 A.1](https://arxiv.org/pdf/2612.01893v2#page=25)

RoboDojo Agent Track의 규칙이 바뀌면서 동작 한도가 가려지고, 미리 준비한 작업별 skill을 가져오거나 benchmark에서 얻은 실행 기록으로 절차를 다듬는 일도 금지됐다. **KARD-Uni**는 공식 RGB 예시 영상이 있으면 소매가 따라 올라오기 시작하는 시점 같은 단서를 찾는다. 예시 영상 속 로봇의 관절 궤적은 받지 않는다. 새로 만든 함수도 이번 episode가 끝나면 사라진다. 머리 카메라 영상의 프레임 수 중앙값이 F이고 제어 주파수가 f Hz라면 `round(1.2F + 4f)`번 움직일 수 있다고 보고 계획을 짠다. 논문의 예처럼 500프레임에 25 Hz라면 700번이다. 재시도에 20%, 움직임이 가라앉고 복귀할 때까지 4초를 여유로 둔 계산이다. 이 추정치가 작으면 agent가 재시도를 포기할 수 있지만, runtime이 그 값으로 동작을 차단하지는 않는다. 프레임 수가 없으면 추정치도 제공하지 않는다. [Table 1과 §3.1](https://arxiv.org/pdf/2612.01893v2#page=8)

Uni는 두 시점에서 같은 지점을 찾는 stereo matching으로 사전 학습된 MoGe-3의 깊이 예측값을 실제 거리로 환산한다. 움직이기 전에는 양팔의 경로를 동기화해 서로 얼마나 떨어져 지나갈지 확인한다. 접촉을 조정하는 함수도 task agent가 직접 부른다. 마지막에는 장면이 안정되도록 다섯 step을 기다렸다가 영상을 확인한다. 필요하면 같은 모델이 새 대화 맥락에서 critic 역할로 최대 두 번 더 검토한다. 팔을 움직이는 권한은 task agent만 갖는다. [§§3.2–3.3](https://arxiv.org/pdf/2612.01893v2#page=9)

## 실험 조건과 결과

### 먼저 복귀한 로봇이 왜 20점에 그쳤을까?

다른 무작위 배치에서는 오른쪽 밑단 옆에 나무 막대가 놓여 있다. [Fig. 16](https://arxiv.org/pdf/2612.01893v2#page=33)의 두 실행 모두 500번까지 움직일 수 있다는 정보를 받았다. 단계별 계획과 복귀 검사를 끈 쪽은 처음부터 막대를 그대로 두고 셔츠를 접어 251번째 동작에 양팔이 복귀했다. 그러나 접힌 모양이 채점 기준을 충족하지 못했다. 몸판 끝을 다시 접는 데 111번, 위쪽에 남은 천을 밀어 넣는 데 57번, 아래 모서리를 고치는 데 54번을 더 썼다. 473번째 동작에서 두 팔은 다시 셔츠 근처에 있었고, 남은 27번으로는 복귀할 수 없었다. 결과는 20점이었다.

모든 기능을 켠 쪽은 오히려 처음에 막대를 치우느라 **137번**이나 움직이고도 실패했다. 원래 여기에 배정한 횟수는 50번이었다. 남은 363번 중 접기와 최종 복귀에 이미 311번을 배정해 둔 상태였다. agent는 막대 치우기를 포기하고 오른쪽 소매를 잡을 지점을 안쪽으로 약 25 mm 옮겼다. 소매가 셔츠 바깥으로 나가지 않게 접고 421번째 동작에서 모양을 확인했다. 79번 더 움직일 수 있었으므로 복귀에 필요한 34번과 여유분 10번을 확보할 수 있었다. 440번째 동작에서 복귀를 마쳐 100점을 받았다. 두 실행은 막대를 치울지부터 다르게 판단했다. 이 사례 한 쌍으로는 어느 보정 동작 하나 때문에 점수가 떨어졌는지 가려내기 어렵다. [부록 A.5](https://arxiv.org/pdf/2612.01893v2#page=32)

{% assign budget = page.figures[3] %}{% include paper-figure.html figure=budget lang="ko" %}

[Table 8](https://arxiv.org/pdf/2612.01893v2#page=15)은 RoboDojo 시뮬레이션에서 여섯 가지 구성을 비교한다. 구성마다 동전 넣기, 무작위 배치에서 옷 접기, 장난감 쌓기, 꽃병에 붓기, 물체 분류, 블록 쓸기를 네 배치씩 실행했다. 분류와 쓸기 8건은 여섯 구성에서 모두 100점이었다. 나머지 16건은 접촉이 중요한 과제만 따로 묶어 평균을 냈다. 평균 점수에는 부분 점수가 들어가고, 성공으로 세려면 100점을 받아야 한다.

| KARD-RSI 구성 | 전체 24건 성공률 | 접촉 과제 16건 평균 점수 | 실행당 평균 프로그램 수 |
| --- | ---: | ---: | ---: |
| 전체 기능 사용 | 91.7% | 92.5 | 29.8 |
| 단계별 동작 수 배정과 복귀 검사 제거 | 75.0% | 70.0 | 37.8 |
| 작업별 skill 제거 | 75.0% | 67.5 | 34.1 |
| 검토를 거치지 않은 연습 기록 사용 | 70.8% | 71.2 | 35.8 |
| 3D 측정 도구 제거 | 79.2% | 77.5 | 35.5 |
| 손목 시점을 옮겨 주는 함수 제거 | 87.5% | 85.0 | 35.8 |

단계별로 동작 수를 배정하는 기능과 복귀 가능성 검사를 함께 끄자 24건의 성공률이 **16.7%p** 낮아졌다. 두 조건 모두 최대 몇 번 움직일 수 있는지는 알고 있었다. 두 기능의 개별 효과는 이 비교로 분리할 수 없고, Uni가 영상 길이에서 동작 수를 추정하는 방법도 이 실험에서는 다루지 않았다. 접촉 과제의 평균 점수는 22.5점 떨어지고 실행당 추정 API 비용은 1.24달러에서 1.42달러로 올랐다. 손목 시점을 바꿔 주는 함수를 없앤 경우에는 평균 동작 수가 상한의 62.8%에서 60.2%로 줄었지만 프로그램은 더 많이 실행했다. 손목 카메라는 그대로 쓸 수 있어서 agent가 직접 코드를 짜 시점을 옮기기도 했다. [§6.2](https://arxiv.org/pdf/2612.01893v2#page=15) · [부록 A.3](https://arxiv.org/pdf/2612.01893v2#page=30)

### 어떤 결과끼리 비교할 수 있을까?

RoboDojo는 Isaac Sim에서 ARX-X5 로봇 팔 두 대을 시뮬레이션한다. agent는 보정된 RGB 영상으로 공간 정보를 추정하고 로봇 상태를 입력받는다. 시뮬레이터가 아는 깊이와 물체의 실제 자세는 제공하지 않는다. RSI를 로컬에서 평가할 때는 Open 영역을 포함했다. 개정된 규칙에서는 Generalization, Precision, Long-Horizon, Memory 네 영역에 같은 비중을 둔다. [§4](https://arxiv.org/pdf/2612.01893v2#page=10) · [§5.1](https://arxiv.org/pdf/2612.01893v2#page=11)

| 시뮬레이션과 표본 | 조건 | 결과 |
| --- | --- | --- |
| RoboDojo, 54개 과제 변형 × 5개 배치 | 로컬 RSI, GPT-6 Astra, 검토를 마친 skill | 270회 중 221회 만점. 다섯 영역 평균 87.60점, 성공률 82.83%. [§5.2](https://arxiv.org/pdf/2612.01893v2#page=12) |
| RoboDojo, 처음 보는 배치에서 252회 | Qwen3.8-Flash-Next에 RSI 또는 uni-robot-agent 적용 | 다섯 영역 평균은 각각 36.8점과 31.4점, 성공률은 29.6%와 25.0%. RSI는 252회 중 71회 만점. [§5.4](https://arxiv.org/pdf/2612.01893v2#page=13) · [Table 6](https://arxiv.org/pdf/2612.01893v2#page=14) |
| RoboDojo, 46개 과제 변형 × 3개 배치 | 로컬 Uni, GPT-6.3 Astra, 공식 예시 영상 | 138회 중 126회 만점. 네 영역 평균 93.78점, 성공률 92.71%. 실행당 평균 578초. [Table 3](https://arxiv.org/pdf/2612.01893v2#page=10) |
| RoboDojo, 34개 과제 × 50회 | 공식 Uni Lite, GPT-6.3 Astra, Separate 모드 | 1,700회 중 1,407회 만점. 네 영역 평균 85.45점, 성공률 83.69%. [Tables 2–3](https://arxiv.org/pdf/2612.01893v2#page=10) |
| RoboTwin 2.0, 10개 과제 × 처음 보는 seed 6개 | RSI, SAPIEN에서 AgileX 양팔 사용, 과제별로 Clean에서 두 번 연습하고 한 번 검토해 새 skill 작성 | Clean 29/30, Randomized 28/30으로 전체 95.0%. 과제당 시연 하나로 시작한 RoboScript는 87.5%. [§5.3](https://arxiv.org/pdf/2612.01893v2#page=12) · [Table 5](https://arxiv.org/pdf/2612.01893v2#page=13) |

공식 평가 1,700회를 그대로 합산하면 성공률은 82.76%다. 영역별로 먼저 평균을 내면 과제가 여섯 개인 Memory와 열두 개인 Generalization의 비중이 같아진다. 2026년 12월 22일 기준으로 논문에 실린 순위에서 Uni Lite가 1위를 차지한 지표는 이 영역별 평균 성공률이다. GPT-6.2 Astra를 사용한 HERON-WorldRUA는 성공률이 82.81%로 낮았어도 평균 점수는 85.87점으로 더 높았다. Long-Horizon에서 미완료 실행의 부분 점수가 평균에 기여한 몫은 HERON-WorldRUA가 6.70점, Lite가 3.01점이었다. 로컬 Uni와 공식 Lite의 경우 배치와 표본 수도 다르다. Lite는 서비스 제한에 맞춰 오래된 이미지를 일부 빼지만 두 점수의 차이에서 이 변경의 영향만 추려낼 수는 없다. [§3.3](https://arxiv.org/pdf/2612.01893v2#page=9) · [Table 2](https://arxiv.org/pdf/2612.01893v2#page=10)

RSI는 무작위 배치가 있는 12개 과제 중 11개에서 표준 배치용 skill을 그대로 썼다. 그중 여덟 과제는 새 배치 다섯 곳에서 모두 만점을 받았다. 주변에 물건이 놓인 그릇 쌓기에서만 별도 skill이 필요했다. 한편 270회 중 만점을 받지 못한 49회를 살펴보면 39회는 agent가 직접 `finish`를 호출해 끝났고, 동작 한도에 걸린 경우는 두 번이었다. 동작 수를 넉넉히 남겨도 작업이 덜 끝났다는 사실을 알아채야 보정할 수 있다. [§5.2](https://arxiv.org/pdf/2612.01893v2#page=12) · [§6.3](https://arxiv.org/pdf/2612.01893v2#page=15)

### 실물 로봇은 무엇을 알아챘을까?

시뮬레이션에서 Uni Lite는 시험관 삽입 50회에서 모두 만점을 받았지만 실로폰에서는 50회 중 5회에 그쳤다. 마지막 사진 한 장으로도 시험관이 꽂혔는지는 보인다. 반면 어느 음판을 어떤 순서로 쳤는지 알려면 연주하는 동안 계속 지켜봐야 한다. 실물 사례에서는 RSI로 타격 도중 무엇을 확인할 수 있는지 보여 준다. [Table 7](https://arxiv.org/pdf/2612.01893v2#page=14)

저자들은 AgileX Piper 두 대에 보정된 고정 카메라 두 대와 각 손목의 RGB 카메라를 사용했다. 시연이나 미리 만든 skill 없이 숫자를 정렬할 때는 놓친 숫자 8의 넓은 부분을 다시 잡았다. 같은 조건으로 투명 시험관을 꽂을 때는 시험관을 움직이지 않고 두 시점에서 끝점을 다시 지정했다. 그러자 두 광선 사이의 최단 거리가 11.3 mm에서 2.9 mm로 줄었다. 이 값은 두 관측이 얼마나 잘 일치하는지를 나타낸다. 시험관은 여전히 구멍 입구에 걸렸다. 로봇은 시험관을 살짝 든 뒤 중심에서 옆으로 얼마나 벗어났는지 다시 재고 위치를 고쳐 끼웠다. [§8](https://arxiv.org/pdf/2612.01893v2#page=17)

연습으로 얻은 skill을 쓴 실로폰 과제에서는 오른쪽 손목 영상에 채가 음판 고정 핀을 치기 직전인 모습이 보였다. 로봇은 타격 위치를 안쪽으로 옮겼다. 다섯 번 친 뒤 채가 미끄러지자 빈 그리퍼를 보고 다음 타격 전에 멈췄다. 저자들은 이 실물 사례들의 반복 시행 성공률을 제시하지 않았다. [Figs. 8–9](https://arxiv.org/pdf/2612.01893v2#page=18) · [Play Xylophone](https://arxiv.org/pdf/2612.01893v2#page=19)

{% assign piper = page.figures[4] %}{% include paper-figure.html figure=piper lang="ko" %}

## 추가 분석

소매처럼 제대로 잡아도 빈손으로 보일 수 있는 물체라면, 필자는 파지를 확인할 짧은 동작과 그 뒤 무엇이 보여야 계속할지를 한 skill에 함께 기록하겠다. 소매 사례를 보면 손목이 목표 높이에 도달했다는 사실만으로는 파지를 확정할 수 없다. [Fig. 11](https://arxiv.org/pdf/2612.01893v2#page=27)

**한계(저자).** 틈이 좁은 곳에 물체를 끼울 때 RGB만으로 접촉력을 직접 알 수 없고, 모델을 여러 번 호출하다 보면 한 번 실행하는 데 몇 분씩 걸린다. [§10](https://arxiv.org/pdf/2612.01893v2#page=20)

**확인 제안.** 같은 셔츠 배치와 동작 한도에서 단계별 동작 수 배정과 복귀 검사를 각각 독립적으로 켜고 끈 뒤, 복귀 직전의 접기 정확도와 양팔이 모두 복귀한 비율을 구분해 기록해 보자. [Table 8](https://arxiv.org/pdf/2612.01893v2#page=15)

### 관련 논문

- [SkillGEM이 실제 티셔츠의 한쪽 소매를 당겨 반대편에 숨은 소매를 드러내는 규칙을 찾은 과정](/paper/p/2612.25417/)
- [LongRua-Mech가 확인할 정보가 부족할 때 그리퍼를 열어도 될지 결정하는 방법](/paper/p/2612.36158/)
- [HERON-WorldRUA-Preview가 손에 쥔 펜의 경로를 미리 검사하고 미끄러지면 팔을 멈추는 과정](/paper/p/2612.29099/)
