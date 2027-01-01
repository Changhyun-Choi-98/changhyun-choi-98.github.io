---
layout: paper-brief
nav_exclude: true
section: paper
title: "Evolving Physics Simulators via Next-Frame Prediction with Agent Swarms"
description: "How much does rewriting the physics engine help? On 35 robot videos, Evolved Sim gained 0.31 dB over fixed engines. A cloth fold shows what changed."
paper_id: "arxiv:2612.51061"
permalink: /paper/p/2612.51061/
comment_id: "paper-2612.51061"
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Lunjun Zhang", "Jimmy Ba"]
affiliations: ["University of Toronto"]
venue: "arXiv preprint (cs.AI)"
paper_version: "v1"
paper_url: https://arxiv.org/abs/2612.51061v1
aliases: ["Evolved Sim", "Baseline Sim"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.51061v1
summary: "Coding agents rewrote a physics simulator to predict what a robot’s cameras would see next. On 35 held-out episodes the extra gain from changing the physics engine was 0.31 dB, with two thirds of the gain coming from deformable objects, fluids and grains."
summary_ko: "여러 coding agent가 로봇 카메라에 다음으로 찍힐 장면을 예측하면서 물리 simulator의 코드를 고쳤다. 검증용 episode 35개에서 물리 엔진까지 바꿨을 때 PSNR이 0.31 dB 더 높았고, 그 차이의 3분의 2는 변형체·유체·입상체가 등장하는 장면에서 나왔다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.3d-perception, contribution.method, contribution.simulator, family.world-model, goal.interpretability]
featured_tags: [contribution.simulator, transfer.real-to-sim, taskgen.video-prediction, agent.code-generation, family.world-model]
conditions:
  - label: "Agent swarms · edit the scene pipeline, physics solvers and renderer against future frame errors"
    source: "Fig. 3, p. 3 · §§3.1–3.3 and Fig. 6, pp. 4–8 · Fig. 9, p. 9"
    tags: [methodrole.proposed-method, family.llm, agent.tool-use, agent.code-generation, agent.skill-library, transfer.real-to-sim, taskgen.video-prediction, objective.forward-dynamics, trainstage.pretraining, traincoverage.multi-embodiment-training, datasource.real-world-data, datasource.internet-data, resourcerole.training-source, dataunit.video-clip]
    sensors:
      - [modality.rgb, origin.measured, use.training-target]
      - [modality.proprioception, origin.measured]
  - label: "Gold set · 105 real episodes from 16 datasets across 12 robots, split 70 for training and 35 for validation"
    source: "§3.1 and Fig. 2, pp. 2, 4–5 · Appendix B.1, p. 23 · Fig. 17, p. 25"
    tags: [datasource.real-world-data, dataunit.episode, split.episode-split, datasetname.droid, datasetname.bridgedata-v2, datasetname.rh20t, datasetname.open-x-embodiment, embodiment.humanoid, embodiment.quadruped, armcount.bimanual, eef.dexterous-hand, dataquality.missingness]
  - label: "Evolved Sim · past frames to 3D state, then recorded robot motion to future images on 35 held-out episodes"
    source: "Table 2, p. 7 · §§4.1–4.2, pp. 8–9 · Appendix B.1, p. 23 · Fig. 16, p. 25"
    tags: [methodrole.proposed-method, transfer.real-to-sim, evalenv.offline-replay, taskgen.video-prediction, execution.open-loop, protocol.open-loop-prediction, exposure.held-out, evalcoverage.multi-embodiment-evaluation, statistics.confidence-interval, resourcerole.evaluation-source]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.reference-measurement, stage.offline-assessment]
      - [modality.proprioception, origin.measured, stage.offline-assessment]
  - label: "Baseline Sim · shared real-to-sim pipeline with fixed MuJoCo and MuJoCo Warp 3.14 and Newton 1.7"
    source: "Table 2, p. 7 · §§4.1–4.2, pp. 8–9 · Appendix B.3, p. 25"
    tags: [methodrole.baseline, sim.mujoco, transfer.real-to-sim, evalenv.offline-replay, taskgen.video-prediction, protocol.open-loop-prediction, exposure.held-out, probe.matched-baseline]
  - label: "Cosmos 3 · Edge, Nano and Super released checkpoints, action conditioning where supported"
    source: "Table 2, p. 7 · §4.1, p. 8 · Appendix B.3, p. 25"
    tags: [methodrole.baseline, modelname.cosmos, evalenv.offline-replay, taskgen.video-prediction, protocol.open-loop-prediction, exposure.held-out]
  - label: "Cloth on a pillow and a black T-shirt · fixed and evolved engines replay the folds"
    source: "Fig. 5, p. 5 · §4.4, p. 10 · Tables 3–4, pp. 23–24"
    tags: [evalenv.offline-replay, task.folding, object.deformable-object, protocol.open-loop-prediction, protocol.qualitative-demo]
  - label: "Blind pairwise judgment · 35 validation scenes and ten model pairs shown in both orders"
    source: "Fig. 8, p. 8 · Appendix B.4, p. 26"
    tags: [evalenv.offline-replay, protocol.automated-scoring, probe.independent-judge, exposure.held-out, dataunit.scene, role.verifier]
  - label: "Published lab measurements · compare three engines on 20 tests including creasing, pushing and joint friction"
    source: "§4.3, p. 9 · Fig. 13, p. 12 · Table 5, p. 26 · Appendix C, p. 28"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, resourcerole.evaluation-source, object.rigid-object, object.deformable-object, object.granular-material, metric.rmse, dataquality.calibration]
  - label: "Counterfactual rollouts · change an action from a saved simulator state"
    source: "Appendix F, Figs. 23–24, pp. 32–33"
    tags: [methodrole.proposed-method, evalenv.simulation, probe.counterfactual-test, protocol.qualitative-demo, object.articulated-object]
  - label: "Model-free LLM control · 20 humanoid tasks with camera, joint and inertial readings"
    source: "§4.5, pp. 10–11 · Fig. 14b, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, family.llm, system.code-as-policy, modality.language, agent.tool-use, agent.code-generation, action.policy-code, evalenv.simulation, embodiment.humanoid, eef.dexterous-hand, task.mobile-manipulation, evalcoverage.multi-task-evaluation, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [modality.imu, origin.simulated, use.policy-input]
  - label: "Model-free LLM control · 20 DROID Franka tasks with camera and joint readings"
    source: "§4.5, pp. 10–11 · Fig. 14c, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, family.llm, system.code-as-policy, modality.language, agent.tool-use, agent.code-generation, action.policy-code, evalenv.simulation, armcount.single-arm, evalcoverage.multi-task-evaluation, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Model-based LLM control · 20 humanoid tasks with trajectory optimization and an exact scene copy"
    source: "Fig. 14a–b, p. 13 · Fig. 15, p. 14 · Appendix D, p. 28"
    tags: [methodrole.proposed-method, family.llm, system.code-as-policy, modality.language, agent.tool-use, agent.code-generation, action.policy-code, role.planner, inference.test-time-search, evalenv.simulation, embodiment.humanoid, eef.dexterous-hand, task.mobile-manipulation, task.grasping, task.pick-and-place, scenario.multi-stage, evalcoverage.multi-task-evaluation, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [origin.privileged, use.planner-input]
  - label: "Model-based LLM control · 20 DROID Franka tasks with trajectory optimization and an exact scene copy"
    source: "Fig. 14c, p. 13 · Appendix D, p. 28"
    tags: [methodrole.proposed-method, family.llm, system.code-as-policy, modality.language, agent.tool-use, agent.code-generation, action.policy-code, role.planner, inference.test-time-search, evalenv.simulation, armcount.single-arm, evalcoverage.multi-task-evaluation, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [origin.privileged, use.planner-input]
  - label: "Humanoid baseline · GR00T N1.7, three runs per task"
    source: "§4.5, p. 11 · Fig. 14b, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, evalenv.simulation, embodiment.humanoid, eef.dexterous-hand, modality.language, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Humanoid baseline · ω-0, three runs per task"
    source: "§4.5, p. 11 · Fig. 14b, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, embodiment.humanoid, eef.dexterous-hand, modality.language, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "DROID baseline · π0.5-DROID, three runs per task"
    source: "§4.5, p. 11 · Fig. 14c, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, armcount.single-arm, modality.language, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "DROID baseline · Cosmos 3 Nano Policy, three runs per task"
    source: "§4.5, p. 11 · Fig. 14c, p. 13 · Appendix D, p. 28"
    tags: [methodrole.baseline, modelname.cosmos, family.wam, evalenv.simulation, armcount.single-arm, modality.language, exposure.seen, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.51061/images/fig5-folding.png
    alt:
      en: "Two cloth folds on a pillow and a table, each shown in recorded video, Baseline Sim and Evolved Sim."
      ko: "베개 위의 천과 탁자 위의 검은 티셔츠를 접을 때 실제 영상, Baseline Sim, Evolved Sim의 시간별 모습."
    caption:
      en: "Follow the shirt in (b) from 8.6 to 13 seconds. In the middle row the cloth stays bunched to the left. In the top and bottom rows the lifted fabric comes down in a compact fold."
      ko: "(b)에서 8.6초부터 13초까지 티셔츠를 따라가 보자. 가운데 행에서는 왼쪽에 천이 뭉쳐 있다. 맨 위와 아래 행에서는 들어 올린 천이 내려오면서 작은 폭으로 접힌다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.51061v1#page=5
  - image: /paper/p/2612.51061/images/fig3-update.png
    alt:
      en: "Two algorithms compare future images with recorded frames, then update weights on the left and simulator code on the right."
      ko: "예측 영상과 실제 frame을 비교한 뒤 왼쪽은 가중치, 오른쪽은 simulator 코드를 갱신하는 두 알고리즘."
    caption:
      en: "Read the blue lines in Algorithm 2. The code first builds the scene, then advances and renders it. The agents edit that code only after the rollout produces an error."
      ko: "Algorithm 2에서 파란 줄을 따라가면 장면을 만들고, 상태를 갱신하고, 화면을 그리는 순서가 보인다. Agent가 코드를 수정하는 시점은 rollout의 오차를 구한 뒤다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.51061v1#page=3
  - image: /paper/p/2612.51061/images/fig16-psnr.png
    alt:
      en: "Training and validation PSNR by cumulative agent hours for Evolved Sim, Baseline Sim and three Cosmos 3 references."
      ko: "Agent 작업 시간의 누적에 따른 Evolved Sim과 Baseline Sim의 학습·검증 PSNR과 Cosmos 3 세 모델의 기준선."
    caption:
      en: "On the right the green and dashed orange curves run together for much of the experiment. Around 7,000 agent hours the fixed engines level off while the green curve continues up."
      ko: "오른쪽 검증 그래프에서 초록 실선과 주황 점선은 한동안 겹친다. 누적 7,000시간 부근부터 고정 엔진의 점선은 평평해지고 초록 실선은 계속 오른다."
    locator: "Fig. 16"
    source: https://arxiv.org/pdf/2612.51061v1#page=25
  - image: /paper/p/2612.51061/images/fig14-control.png
    alt:
      en: "A simulated humanoid puts a bottle in a refrigerator drawer above charts of task success and progress for the humanoid and DROID."
      ko: "시뮬레이션에서 휴머노이드가 냉장고 서랍에 병을 넣는 과정과 휴머노이드·DROID의 success rate 및 progress score."
    caption:
      en: "The three walking poses show one robot returning with the bottle. In each chart, compare light and dark green for the same LLM, and read success separately from partial credit."
      ko: "걷는 자세 세 개는 병을 들고 돌아오는 로봇 한 대를 세 시점에 그린 것이다. 같은 LLM의 연한 초록과 진한 초록을 비교하고, 성공률과 부분 점수를 구분해 읽는다."
    locator: "Fig. 14"
    source: https://arxiv.org/pdf/2612.51061v1#page=13
---

## At a Glance

- **Problem.** If friction in a simulator vanishes whenever a gripper stops, tuning a coefficient still leaves a motionless grasp unable to support cloth.
- **Contribution.** Zhang and Ba give coding agents the robot’s past observations and recorded movements, then let them rewrite the simulator until it predicts the future more accurately.
- **Novelty.** The agents can add state to the contact model, change how fabric bends or fix a camera calibration. An audit checks that the solver actually produced the motion on screen.
- **Evidence.** On 35 held-out episodes Evolved Sim reached 14.92 dB, against 14.61 for the same scene pipeline on fixed engines. It also beat both reference engines on 16 of 20 published lab tests.
- **Limitation.** A controller could rehearse in an exact copy of the simulated test scene. The study leaves open how well that advantage survives on a real robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What has to happen between 8.6 and 13 seconds?

Watch the black T-shirt in Figure 5b. In the recording the shirt starts spread across a table. One side comes over by 6.7 seconds. At 8.6 seconds much of the fabric still lies flat. By 12 seconds the robot has lifted it, and a second later a compact bundle rests on the table. In the middle row a long crumpled section stays behind. The bottom row gets the fold roughly right even though the individual wrinkles differ from the recording. Which part of a simulator should change when the middle row comes out wrong? [Fig. 5](https://arxiv.org/pdf/2612.51061v1#page=5)

The recording supplies the robot’s motion. The unknown is how the shirt responds. A camera in the wrong place could make the fingers *look* as if they miss the cloth. A misplaced collision surface could make them miss it in the simulation. The fingers could also reach the cloth and let it creep out while the grasp pauses. Each possibility leads to a different code change. The paper describes how agents investigate such errors and the solvers they built for fabric. It gives no trace identifying one particular edit as the cause of the T-shirt result. [§§3.2–3.3](https://arxiv.org/pdf/2612.51061v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.51061v1#page=10)

### When the camera stops supplying observations

The authors selected 105 episodes involving 12 robots from 16 public datasets. Each clip has 6–90 seconds of past observations and 9–96 seconds of future activity. Repeated interaction in one place helps. In a drawer example, earlier frames reveal a box that the robot will later take out. An image at the cut alone could leave the contents hidden. The researchers reserved 35 episodes for validation and gave the agents the other 70 plus the freedom to gather additional public data. [§3.1](https://arxiv.org/pdf/2612.51061v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.51061v1#page=4) · [Fig. 17](https://arxiv.org/pdf/2612.51061v1#page=25)

{% assign update_figure = page.figures[1] %}
{% include paper-figure.html figure=update_figure lang="en" %}

Read the right side of Figure 3 as two loops. The inner loop predicts a clip with the current code. The outer loop changes that code using errors from the training data. Here is how the shirt passes through the inner loop. [Algorithm 2](https://arxiv.org/pdf/2612.51061v1#page=3) · [Appendix B.1](https://arxiv.org/pdf/2612.51061v1#page=23)

| Stage | What crosses the boundary |
| --- | --- |
| Build the scene through the cut t₀ | Real2Sim reads past sensor streams, robot geometry and calibration. It estimates missing quantities and produces one 3D state containing the robot, cloth and surroundings. This step runs anew for each validation clip too. |
| Advance one step | The solver takes the current state and the recorded robot motion. The action stream includes measured joint positions and commands when available. The cloth moves as contacts and internal forces change its state. |
| Render and repeat | Each camera sees the new state from its own viewpoint. That state and the next recorded motion drive the next step. No real future frame corrects a slip. |
| Score the rollout | At the end of the sequence, sum the squared differences between rendered and recorded observations over all future steps. An early slip can therefore cost the model on every remaining frame. |

The episode format preserves timestamps and units per stream. The authors specify no universal image size or action dimension across robots. Knowing how the joints actually moved also narrows the prediction problem. A forecaster receiving commands alone would have to predict any lag between the command and the motion. [§3.1](https://arxiv.org/pdf/2612.51061v1#page=5)

### What a contact and a crease remember

Consider a pause with the cloth under load. In the Newton baseline in Table 3, tangential force depends on slip within the current step. At rest that force goes to zero. Turning up the friction coefficient cannot fix a term that evaluates to zero. The agents instead attach a spring to a point on the surface when contact sticks. The spring retains its stretch when the gripper stops, so the contact can still support the cloth. The force magnitude is the smaller of the spring force and a friction limit. As sliding speed grows, the coefficient in that limit falls from the static toward the kinetic value. [Table 3, stick-slip friction](https://arxiv.org/pdf/2612.51061v1#page=23)

Now open the fingers. What bend should survive once the load is gone? In a simple hinge model the angle the material returns to stays fixed. In the revised model a bend beyond the yield angle shifts that resting angle. For an illustrative hinge starting at 0°, bending to 70° with a yield angle of 20° leaves a new resting angle of 50° under the update in Table 3. This is an example calculation for a crease, separate from the shirt's measured motion. Table 4 also describes how wrinkles smaller than a mesh cell keep folded layers apart. These changes give the simulation ways to remember pressure and deformation after contact ends. [Table 3, creases](https://arxiv.org/pdf/2612.51061v1#page=23) · [Table 4, pressed folds and layer spacing](https://arxiv.org/pdf/2612.51061v1#page=24)

### What an edit has to pass

The initial code includes MuJoCo Warp, Newton and a basic scene reconstruction pipeline. Agents divide work among scene building, physics, rendering and review. They can rewind a live scene, fork it, change a contact model and inspect the result from another camera. A solver that helps in one scene can become a shared function available to the next scene builder. The authors trace the underlying formulas to existing mechanics. What the agents contributed was how to combine, extend and implement them. [§3.2](https://arxiv.org/pdf/2612.51061v1#page=6) · [Fig. 9 and §4.3](https://arxiv.org/pdf/2612.51061v1#page=9)

Equation 1 requires a candidate to reduce prediction error, pass the updated tests and clear a separate audit. Welding the shirt to a finger could improve the image score. An auditor can reject that edit because a hidden constraint carried the fabric. The auditors also check for unsupported relaxation of earlier tests and keep validation sources and per-scene scores away from the research agents. The algorithm says to repeat until convergence, without a numerical stopping threshold. [Fig. 6](https://arxiv.org/pdf/2612.51061v1#page=6) · [Eq. 1](https://arxiv.org/pdf/2612.51061v1#page=7) · [§3.3](https://arxiv.org/pdf/2612.51061v1#page=8)

## Evidence

### How much of the gain comes from changing the engine?

A video model and an explicit simulator can both take actions and predict frames. [Cosmos 3 uses actions to condition video denoising](/paper/briefs/cosmos3/). Here its released checkpoints receive actions wherever the release supports their format. Both simulators reconstruct scenes from observations using the same code. Baseline Sim runs those scenes on fixed MuJoCo and MuJoCo Warp 3.14 and Newton 1.7 engines. Evolved Sim can also use the new physics. [§4.1](https://arxiv.org/pdf/2612.51061v1#page=8) · [Appendix B.3](https://arxiv.org/pdf/2612.51061v1#page=25)

The table gives peak signal-to-noise ratio (PSNR) on the same 35 validation episodes. Higher values mean smaller pixel errors. The last column restricts the comparison to the main cameras that every method predicts. Hours sum the work of agents running in parallel. [Table 2](https://arxiv.org/pdf/2612.51061v1#page=7)

| Offline prediction | Agent hours | All cameras (dB) | Common main cameras (dB) |
| --- | ---: | ---: | ---: |
| Cosmos 3 Super (64B) | — | 13.72 | 13.89 |
| Baseline Sim | 4,923 | 14.29 | 14.68 |
| Evolved Sim | 4,923 | 14.30 | 14.69 |
| Baseline Sim | 9,482 | 14.61 | 15.01 |
| Evolved Sim | 9,482 | 14.92 | 15.29 |

{% assign psnr_figure = page.figures[2] %}
{% include paper-figure.html figure=psnr_figure lang="en" %}

At the final checkpoint the 1.20 dB lead over Cosmos 3 Super compares the complete systems. The two simulators share the scene reconstruction code, so the smaller gap of 0.31 dB is the more informative comparison for the physics engine. Its reported 95% confidence interval is 0.18–0.46 dB. On common main cameras the gap is 0.28 dB. At 4,923 hours the gap was just 0.01 dB. Both curves rose together as the agents improved scene reconstruction. [§4.2](https://arxiv.org/pdf/2612.51061v1#page=9) · [Fig. 16](https://arxiv.org/pdf/2612.51061v1#page=25)

Deformable objects account for 49.8% of the net validation gain and fluids and grains another 16.7%. Those shares count losses too. They describe where the increase in PSNR came from. A different 49% concerns **which outcome looked right**. Gemini 4 Neon saw two anonymous predictions beside the actual future, then saw the pair in reverse order. A win required agreement across orders. Evolved Sim won 49% of the scenes against Baseline Sim, the baseline won 14%, and the rest tied. [Fig. 10](https://arxiv.org/pdf/2612.51061v1#page=10) · [Fig. 8](https://arxiv.org/pdf/2612.51061v1#page=8) · [Appendix B.4](https://arxiv.org/pdf/2612.51061v1#page=26)

### Does the cloth model predict a force?

Gong and colleagues measured how paper and cotton resist repeated pressing. A crease changes the response on the next press, so this test scores presses two through five. With peak force normalized to one, Evolved Sim’s root mean square error was 0.128, compared with 0.171 for MuJoCo and 0.200 for Newton. A matching shirt silhouette alone could never supply that measurement. [Table 5f](https://arxiv.org/pdf/2612.51061v1#page=26)

The authors compare all engines against the same measurements within each of 20 published experiments. Where a fit is needed, all engines use the same calibration subset and evaluation excludes it. Evolved Sim beats both alternatives in 16 tests. Consider one exception close to the shirt example. After fitting at 10% stretch, the engines predict forces at 15% and 20% for 33 fabrics pulled in three directions. Newton has the lowest normalized error at 14.8%, followed by Evolved Sim at 15.2% and MuJoCo at 25.8%. Preserving a crease and predicting tensile response are distinct tests of fabric mechanics. [Table 5](https://arxiv.org/pdf/2612.51061v1#page=26) · [Appendix C](https://arxiv.org/pdf/2612.51061v1#page=28)

### What can the controller see before it acts?

In a separate experiment a simulated humanoid carries a bottle to a refrigerator, lets go at 83.9 seconds and pushes the drawer shut by 96.1 seconds. The evaluator requires the goal to hold for the prescribed duration. A fall fails the run. If the LLM declares completion, the robot holds still for another four seconds and the goal must persist. The LLM gets no score or success signal. [Fig. 14](https://arxiv.org/pdf/2612.51061v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.51061v1#page=28)

{% assign control_figure = page.figures[3] %}
{% include paper-figure.html figure=control_figure lang="en" %}

The authors built 40 training tasks in 26 simulated scenes. In the model-free condition the LLM calls perception and control programs using instructions, camera images and joint readings. The humanoid also has an inertial sensor. In the model-based condition a trajectory optimizer also reads object poses, shapes and masses, and the LLM can try a movement in an exact scene copy. Each LLM attempts each task once per condition. Each vision-language-action model and world-action model gets three attempts per task with instructions, images and proprioception. [§4.5](https://arxiv.org/pdf/2612.51061v1#page=11) · [Appendix D](https://arxiv.org/pdf/2612.51061v1#page=28)

| Simulated tasks | GPT-6.3 Astra, model-free | Same LLM, model-based | Other policies, 60 runs each |
| --- | ---: | ---: | --- |
| Humanoid with dexterous hands, 20 tasks in 11 scenes | 6/20 (30%) | 12/20 (60%) | GR00T N1.7 7%, ω-0 0% |
| DROID Franka arm, 20 tasks in 15 scenes | 16/20 (80%) | 17/20 (85%) | π0.5-DROID 20%, Cosmos 3 Nano Policy 33% |

On the humanoid, a gain of 30 percentage points means six more successes overall. The five points on DROID amount to one. Access to object state and the ability to rehearse change together. A comparison between the two planning conditions therefore cannot tell us how much a more accurate friction law alone helps control. [Fig. 14b–c](https://arxiv.org/pdf/2612.51061v1#page=13)

## Further Analysis

I would borrow the practice of turning a visible failure into a test of the physical quantity that might explain it. The authors point out that the agents learn from passive recordings, and the alternative actions in the drawer example have no corresponding real video. [§5](https://arxiv.org/pdf/2612.51061v1#page=12) · [Appendix F](https://arxiv.org/pdf/2612.51061v1#page=32)

**Proposed check.** Keep the grasp location, normal load and fabric fixed, then vary how long a real gripper pauses before lifting. Can each engine predict the measured slip during the pause and the final fold on the same trials?

### Related Papers

- [How LitchiCore decides when an error justifies a new solver and checks the resulting policy on hardware](/paper/p/2612.40699/)
- [How Recursive Sim-to-Real separates contact errors from actuator lag by replaying measured joints and commands separately](/paper/p/2612.46234/)
- [How SWAP repeats a simulated push with a new friction field to isolate the information in one contact](/paper/p/2612.11970/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 멈추면 마찰력이 0이 되는 모델에서는 마찰계수를 아무리 키워도 가만히 잡고 있는 천이 흘러내린다.
- **기여.** Zhang과 Ba는 여러 coding agent에게 로봇의 과거 관측과 기록된 동작을 주고, 미래 장면을 더 정확히 예측하도록 simulator의 코드를 고치게 했다.
- **Novelty.** Agent는 접촉 모델에 상태를 추가하거나 천이 휘는 법칙과 카메라 보정을 바꿀 수 있다. 별도의 감사 agent가 화면 속 운동을 실제로 solver가 계산했는지 검사한다.
- **검증.** 검증용 episode 35개의 PSNR은 Evolved Sim이 14.92 dB, 같은 장면 복원 코드를 고정 엔진에서 실행한 조건이 14.61 dB였다. 기존 연구실 실험 20개 중 16개에서도 양쪽 기준 엔진보다 측정값에 가까웠다.
- **한계.** 제어 실험에서는 평가 장면과 똑같은 복제본에서 동작을 미리 시험할 수 있었다. 실제 로봇에서도 이 이득이 얼마나 유지될지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 8.6초에서 13초 사이에 티셔츠는 어떻게 접혔을까?

그림 5b의 검은 티셔츠를 보자. 처음에는 탁자에 넓게 펼쳐져 있다. 실제 영상에서는 6.7초에 한쪽이 넘어와 있고 8.6초에는 아직 천의 상당 부분이 탁자에 닿아 있다. 12초에 로봇이 천을 들어 올렸다가 1초 뒤 내려놓으면 티셔츠가 작게 접힌다. 가운데 행에서는 왼쪽에 길게 뭉친 천이 그대로 남는다. 맨 아래 행에서는 주름 하나하나가 실제와 조금 달라도 접힌 모양은 대체로 맞는다. 가운데 행처럼 예측이 어긋나면 simulator의 어디를 고쳐야 할까? [그림 5](https://arxiv.org/pdf/2612.51061v1#page=5)

여기서 로봇의 움직임은 기록으로 주어진다. 예측할 대상은 그 움직임에 천이 어떻게 반응하느냐다. 카메라 위치를 잘못 추정하면 손가락이 천을 비껴간 것처럼 보일 수 있다. 충돌을 계산하는 표면이 엉뚱한 곳에 있으면 시뮬레이션 속 손가락이 정말로 천을 놓친다. 손가락이 제대로 닿았는데도 잠시 멈춘 사이에 천이 조금씩 빠져나갈 수도 있다. 세 경우에 손대야 할 코드는 서로 다르다. 논문은 agent가 이런 오차를 조사하는 방식과 새로 만든 천의 역학 모델을 설명한다. 티셔츠 장면을 개선한 원인을 코드 수정 한 건으로 특정할 수 있는 이력은 공개하지 않았다. [§§3.2–3.3](https://arxiv.org/pdf/2612.51061v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.51061v1#page=10)

### 실제 카메라 영상은 언제까지 볼 수 있을까?

저자들은 공개 데이터셋 16개에서 로봇 12종이 등장하는 episode 105개를 골랐다. 영상마다 과거 구간이 6–90초, 미래 구간이 9–96초다. 한 장소에서 상호작용을 여러 번 반복하는 영상이 유리하다. 서랍을 비우는 예를 보자. 로봇이 나중에 꺼낼 상자가 앞선 영상에는 보인다. 과거와 미래를 가르는 시점의 사진 한 장만 주면 서랍 안에 무엇이 있는지 알기 어려울 수 있다. 저자들은 35개를 검증용으로 떼어 두고 나머지 70개를 연구 agent에게 제공했다. Agent가 인터넷에서 공개 데이터를 더 수집하는 것도 허용했다. [§3.1](https://arxiv.org/pdf/2612.51061v1#page=5) · [그림 4](https://arxiv.org/pdf/2612.51061v1#page=4) · [그림 17](https://arxiv.org/pdf/2612.51061v1#page=25)

{% assign update_figure = page.figures[1] %}
{% include paper-figure.html figure=update_figure lang="ko" %}

그림 3 오른쪽에는 두 번의 반복이 겹쳐 있다. 안쪽에서는 현재 코드로 영상 한 편의 미래를 예측한다. 바깥쪽에서는 학습 데이터에서 나온 오차를 보고 코드를 고친다. 티셔츠를 접는 장면이 안쪽 반복을 어떻게 통과하는지 따라가 보자. [Algorithm 2](https://arxiv.org/pdf/2612.51061v1#page=3) · [부록 B.1](https://arxiv.org/pdf/2612.51061v1#page=23)

| 단계 | 다음 단계로 넘어가는 정보 |
| --- | --- |
| 분할 시점 t₀까지 장면 복원 | Real2Sim은 과거 센서 기록, 로봇 형상, 보정 정보를 읽는다. 빠진 값을 추정하고 로봇·천·주변 환경을 하나의 3D 상태로 만든다. 검증 영상마다 이 과정부터 새로 한다. |
| 한 step 진행 | Solver가 현재 상태와 기록된 로봇 동작을 받는다. Action에는 측정한 관절 위치가 들어가고, 명령이 기록돼 있으면 그것도 쓴다. 천의 상태는 접촉과 내부 힘에 따라 달라진다. |
| 카메라별로 렌더링한 뒤 반복 | 모든 카메라가 갱신된 상태를 각자의 시점에서 본다. 다음 step은 그 상태와 다음 동작 기록으로 시작한다. 천이 미끄러져도 실제 미래 영상을 다시 읽어 위치를 바로잡을 수 없다. |
| Rollout 채점 | 마지막 step까지 간 뒤 미래 구간의 모든 시점에 대해 렌더링한 관측값과 실제 관측값의 차이를 제곱해 더한다. 일찍 천을 놓치면 이후 모든 frame에서 오차가 쌓일 수 있다. |

Episode 형식은 센서와 명령 기록마다 시각과 단위를 보존한다. 로봇 전체에 공통으로 적용하는 이미지 해상도나 action 차원은 명시하지 않았다. 관절이 실제로 어떻게 움직였는지 알려 준다는 점도 예측 과제의 범위를 정한다. 명령만 받는 예측기라면 명령과 실제 동작 사이의 지연까지 예측해야 한다. [§3.1](https://arxiv.org/pdf/2612.51061v1#page=5)

### 과거를 기억해야 하는 두 지점

먼저 로봇이 천의 무게를 받치며 잠시 멈춘다고 하자. 표 3의 Newton 기준 모델에서는 지금 계산하는 step 안에서 얼마나 미끄러졌는지에 따라 접선 방향 힘을 정한다. 정지하면 그 힘이 0이 된다. 0이 되는 항 앞의 마찰계수만 키워서는 이 문제를 풀 수 없다. Agent들은 접촉면이 서로 달라붙어 있는 동안 표면의 한 점을 기준으로 용수철을 연결했다. Gripper가 멈춰도 용수철에 남은 변형이 천을 지탱할 수 있다. 접선 방향 힘의 크기는 용수철이 당기는 힘과 마찰 한도 중 작은 쪽을 따른다. 미끄러지는 속도가 빨라질수록 한도를 정하는 계수는 정지 마찰계수에서 운동 마찰계수 쪽으로 내려간다. [표 3의 stick-slip friction](https://arxiv.org/pdf/2612.51061v1#page=23)

이제 손가락을 벌려 보자. 누르던 힘이 사라지면 접힌 자국은 얼마나 남아야 할까? 천을 작은 삼각형으로 나누고 두 삼각형 사이를 경첩으로 보면, 단순한 모델에서는 힘을 뺐을 때 돌아가는 기준 각도가 일정하다. 수정한 모델은 휘어진 각도가 항복각을 넘어가면 기준 각도 자체를 바꾼다. 항복각은 영구적인 변형이 시작되는 경계다. 예를 들어 기준 각도 0°인 경첩을 70°까지 구부리고 항복각이 20°라면 표 3의 식에서 새 기준 각도는 50°가 된다. 접힌 자국이 남는 원리를 보이기 위한 계산 예시이며 티셔츠 영상에서 측정한 각도는 아니다. 표 4에는 격자 한 칸보다 작은 주름이 접힌 천의 층 사이에 틈을 남기는 방식도 나온다. 이런 상태가 있어야 접촉이 끝난 뒤에도 얼마나 눌리고 변형됐는지가 다음 움직임에 영향을 준다. [표 3의 creases](https://arxiv.org/pdf/2612.51061v1#page=23) · [표 4의 pressed folds와 층 사이 간격](https://arxiv.org/pdf/2612.51061v1#page=24)

### 코드를 고친 다음 통과해야 하는 검사

출발점은 MuJoCo Warp와 Newton의 소스 코드, 기본적인 장면 복원 코드다. Agent들은 장면 구성, 물리 계산, 렌더링, 검토를 나눠 맡는다. 실행 중인 장면을 되감고 두 갈래로 복제한 다음 한쪽에서 접촉 모델을 바꿔 다른 카메라로 결과를 살펴볼 수 있다. 어느 한 장면에서 도움이 된 solver는 공용 함수로 만들어 다음 장면을 구성할 때 불러 쓸 수 있다. 저자들이 문헌을 추적해 보니 개별 수식은 기존 역학 연구에 있었다. Agent들의 기여는 이들을 조합하고 확장해 하나의 엔진에서 작동하게 만든 데 있다. [§3.2](https://arxiv.org/pdf/2612.51061v1#page=6) · [그림 9와 §4.3](https://arxiv.org/pdf/2612.51061v1#page=9)

식 1에서 새 후보는 예측 오차를 줄이고, 갱신된 테스트를 통과하고, 별도 감사도 받아야 한다. 티셔츠를 손가락에 강제로 고정하면 영상 점수는 좋아질 수 있다. 하지만 숨겨 둔 구속 조건이 천을 옮겼으므로 감사 agent가 이 변경을 기각할 수 있다. 감사 과정에서는 근거 없이 기존 테스트를 완화했는지도 살피고, 연구 agent가 검증 자료의 출처와 장면별 점수에 접근하지 못하도록 관리한다. 알고리즘에는 수렴할 때까지 반복한다고 썼고, 종료를 결정하는 수치 기준은 제시하지 않았다. [그림 6](https://arxiv.org/pdf/2612.51061v1#page=6) · [식 1](https://arxiv.org/pdf/2612.51061v1#page=7) · [§3.3](https://arxiv.org/pdf/2612.51061v1#page=8)

## 검증 결과

### 물리 엔진을 바꿔 얻은 이득은 얼마일까?

Video model과 물리 simulator는 둘 다 action을 받아 미래 frame을 예측할 수 있다. [Cosmos 3는 action을 조건으로 영상의 노이즈를 제거한다](/paper/briefs/cosmos3/). 이 논문은 공개 checkpoint가 지원하는 형식에 맞을 때 action을 입력했다. 두 simulator는 관측을 장면으로 복원하는 코드를 공유한다. Baseline Sim은 MuJoCo 및 MuJoCo Warp 3.14, Newton 1.7의 물리 엔진을 고정한 채 장면을 실행한다. Evolved Sim은 새로 만든 물리 모델도 쓸 수 있다. [§4.1](https://arxiv.org/pdf/2612.51061v1#page=8) · [부록 B.3](https://arxiv.org/pdf/2612.51061v1#page=25)

표는 같은 검증용 episode 35개에서 측정한 peak signal-to-noise ratio(PSNR)다. 값이 클수록 픽셀 오차가 작다. 마지막 열은 모든 방법이 공통으로 예측한 주 카메라만 남겨 비교했다. 시간은 병렬로 작업한 agent들의 작업 시간을 합산한 값이다. [표 2](https://arxiv.org/pdf/2612.51061v1#page=7)

| 오프라인 영상 예측 | 누적 작업 시간 | 전체 카메라(dB) | 공통 주 카메라(dB) |
| --- | ---: | ---: | ---: |
| Cosmos 3 Super (64B) | — | 13.72 | 13.89 |
| Baseline Sim | 4,923 | 14.29 | 14.68 |
| Evolved Sim | 4,923 | 14.30 | 14.69 |
| Baseline Sim | 9,482 | 14.61 | 15.01 |
| Evolved Sim | 9,482 | 14.92 | 15.29 |

{% assign psnr_figure = page.figures[2] %}
{% include paper-figure.html figure=psnr_figure lang="ko" %}

마지막 checkpoint에서 Cosmos 3 Super와 벌어진 1.20 dB는 두 시스템 전체를 비교한 값이다. 두 simulator는 장면 복원 코드를 공유하므로 물리 엔진을 바꾼 효과를 판단하려면 더 작은 차이인 0.31 dB에 주목해야 한다. 저자가 보고한 95% 신뢰구간은 0.18–0.46 dB다. 공통 주 카메라만 남기면 차이는 0.28 dB다. 4,923시간 시점에는 두 방법의 차이가 0.01 dB에 그쳤다. Agent들이 장면 복원 코드를 개선할 때는 두 방법의 점수가 함께 올랐다. [§4.2](https://arxiv.org/pdf/2612.51061v1#page=9) · [그림 16](https://arxiv.org/pdf/2612.51061v1#page=25)

검증 PSNR의 전체 순증가분 가운데 변형체가 49.8%, 유체와 입상체가 16.7%를 차지한다. 점수가 떨어진 장면까지 반영해 어느 종류의 장면에서 차이가 났는지 나눈 비율이다. 이와 비슷해 보이는 **49%**는 어느 쪽이 실제 상호작용의 결과를 잘 예측했는지 따로 판정한 수치다. Gemini 4 Neon에 방법 이름을 가린 두 예측과 실제 미래 영상을 보여 주고, 순서를 바꿔 다시 보여 줬다. 두 순서에서 모두 이겨야 해당 장면의 승리로 셌다. Evolved Sim은 전체 장면의 49%, Baseline Sim은 14%에서 이겼고 나머지는 무승부였다. [그림 10](https://arxiv.org/pdf/2612.51061v1#page=10) · [그림 8](https://arxiv.org/pdf/2612.51061v1#page=8) · [부록 B.4](https://arxiv.org/pdf/2612.51061v1#page=26)

### 천의 모양을 맞춘 모델이 힘도 맞출까?

Gong 연구진이 종이와 면직물을 반복해서 눌렀을 때의 저항력을 측정해 둔 자료가 있다. 앞서 접힌 자국이 다음번 누르기에 영향을 주므로 여기서는 두 번째부터 다섯 번째까지를 채점한다. 최대 힘을 1로 정규화했을 때 힘의 root mean square error(RMSE)는 Evolved Sim 0.128, MuJoCo 0.171, Newton 0.200이었다. 티셔츠의 윤곽만 비교해서는 알 수 없는 물리량을 실제로 대조한 셈이다. [표 5f](https://arxiv.org/pdf/2612.51061v1#page=26)

저자들은 기존 실험 20개에서 각 실험의 동일한 측정값을 기준으로 세 엔진을 비교했다. 파라미터를 추정해야 할 때는 같은 보정 자료를 주고 그때 쓰지 않은 측정값으로 평가했다. 두 기준 엔진보다 Evolved Sim이 더 잘 맞춘 실험은 16개다. 티셔츠와 가까운 반례도 있다. 직물 33종을 세 방향으로 10% 늘린 자료로 보정한 뒤 15%와 20% 늘렸을 때 힘을 예측했다. 정규화한 오차는 Newton이 14.8%로 가장 작았고 Evolved Sim 15.2%, MuJoCo 25.8% 순이었다. 같은 직물이라도 접힌 자국이 얼마나 남는지와 잡아당길 때 얼마나 버티는지는 별개의 시험이다. [표 5](https://arxiv.org/pdf/2612.51061v1#page=26) · [부록 C](https://arxiv.org/pdf/2612.51061v1#page=28)

### 동작을 정하기 전에 제어기가 볼 수 있는 정보

별도의 제어 실험에서는 시뮬레이션 속 휴머노이드가 냉장고까지 병을 들고 간다. 83.9초에 병을 놓고 96.1초에 서랍을 밀어 닫는다. 채점기는 목표 상태가 정해진 시간 동안 유지됐는지 확인한다. 로봇이 넘어지면 실패다. LLM이 작업을 마쳤다고 선언하면 로봇은 4초를 더 정지해 있어야 하고 그동안에도 목표 상태가 유지돼야 한다. LLM에는 점수와 성공 여부를 알려 주지 않는다. [그림 14](https://arxiv.org/pdf/2612.51061v1#page=13) · [부록 D](https://arxiv.org/pdf/2612.51061v1#page=28)

{% assign control_figure = page.figures[3] %}
{% include paper-figure.html figure=control_figure lang="ko" %}

저자들은 시뮬레이션 장면 26개에 학습용 과제 40개를 만들었다. Model-free 조건에서 LLM은 지시문과 카메라 영상, 관절 측정값을 받고 인식·제어 프로그램을 호출한다. 휴머노이드에는 관성 센서도 있다. Model-based 조건에서는 궤적 최적화 프로그램이 물체의 자세와 위치, 형상, 질량까지 읽고 LLM이 장면 복제본에서 동작을 미리 시험할 수 있다. LLM은 모델별로 각 조건에서 과제당 한 번씩 실행한다. 비교군인 vision-language-action model과 world-action model은 지시문, 영상, 고유감각을 받아 모델별로 과제당 세 번씩 실행한다. [§4.5](https://arxiv.org/pdf/2612.51061v1#page=11) · [부록 D](https://arxiv.org/pdf/2612.51061v1#page=28)

| 시뮬레이션 과제 | GPT-6.3 Astra의 model-free 제어 | 같은 LLM의 model-based 제어 | 비교 policy별 60회 |
| --- | ---: | ---: | --- |
| 다지 핸드를 갖춘 휴머노이드, 11개 장면에서 20과제 | 6/20 (30%) | 12/20 (60%) | GR00T N1.7 7%, ω-0 0% |
| DROID의 Franka 팔, 15개 장면에서 20과제 | 16/20 (80%) | 17/20 (85%) | π0.5-DROID 20%, Cosmos 3 Nano Policy 33% |

휴머노이드의 30%p 차이는 전체 성공 횟수로 보면 6회다. DROID의 5%p 차이는 한 번이다. 두 조건에서는 물체 상태를 직접 읽을 수 있는지와 동작을 미리 시험할 수 있는지가 함께 달라졌다. 이 비교만으로 마찰 법칙의 정확도가 제어에 기여한 정도를 따로 알아내기는 어렵다. [그림 14b–c](https://arxiv.org/pdf/2612.51061v1#page=13)

## 추가 분석

필자가 가져오고 싶은 설계는 영상에 드러난 실패에서 원인일 법한 물리량을 찾아 독립적인 시험으로 옮기는 과정이다. 저자들은 agent들이 이미 기록된 관측에서 학습한다는 한계를 짚었다. 서랍 장면에서도 동작을 바꿔 예측한 결과와 대조할 실물 영상은 없다. [§5](https://arxiv.org/pdf/2612.51061v1#page=12) · [부록 F](https://arxiv.org/pdf/2612.51061v1#page=32)

**확인 제안.** 실물 gripper로 동일한 천을 잡되 파지 위치와 접촉면에 수직으로 가하는 힘을 고정하고, 들어 올리기 전까지 기다리는 시간만 바꿔 보자. 각 엔진은 한 번의 시도에서 대기 중 미끄러진 거리와 마지막에 접힌 모양을 모두 예측할 수 있을까?

### 관련 논문

- [LitchiCore가 새 solver를 추가할 오차를 판별하고 학습한 policy를 실물에서 검사하는 과정](/paper/p/2612.40699/)
- [Recursive Sim-to-Real이 측정 각도와 명령을 따로 재생해 접촉 오차와 구동기 지연을 분리하는 방법](/paper/p/2612.46234/)
- [SWAP이 마찰장을 다시 뽑아 같은 밀기를 재생하고 한 번의 접촉에서 얻은 정보를 분리하는 방법](/paper/p/2612.11970/)
