---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexWAR: Reliable Dexterous Manipulation via World Model-Guided Action Refinement"
description: "DexWAR refines π₀.₅ commands using predicted joint loads. On a dual-arm robot, placement of part UA rose from 22% to 56%. How often did the whole assembly succeed?"
paper_id: "arxiv:2612.41909"
permalink: /paper/p/2612.41909/
comment_id: "paper-2612.41909"
date: 2026-12-29
published_on: 2026-12-25
language: en
comments: true
authors: ["Changhong He", "Xuetao Xing", "Zhibo Zhang"]
affiliations: ["School of Mechanical Engineering and Automation, Beihang University", "LinkerBot", "School of Artificial Intelligence, Beihang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41909v1
aliases: ["DexWAR", "Failure-Aware State Sampling", "FASS"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41909v1
summary: "DexWAR predicts how the load on a hand will change and adjusts the next 16 arm and finger commands from a frozen π₀.₅ policy. On two real assembly tasks, mean completion rose from 27.0% to 41.5%, with the larger gain on the upper piece."
summary_ko: "DexWAR는 손에 걸릴 하중의 변화를 예측해 고정된 π₀.₅ policy가 제안한 팔과 손가락의 다음 16개 명령을 수정한다. 실물 조립 두 과제에서 평균 완성률이 27.0%에서 41.5%로 올랐고, 상부 조립에서 개선 폭이 더 컸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.model, artifact.controller, goal.success-improvement, evalcoverage.multi-task-evaluation]
featured_tags: [family.world-model, mechanism.iterative-refinement, modelname.pi0-5, eef.dexterous-hand, metric.real-robot-success-rate]
conditions:
  - label: "DexWAR · the first 16 of 30 π₀.₅ commands are optimized with frozen weights"
    source: "§§III-A and III-E, Fig. 2c, Eqs. 1 and 6–7, pp. 3–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, role.controller, modality.language, mechanism.iterative-refinement, inference.multi-step, execution.action-chunking, execution.receding-horizon, execution.closed-loop, agent.replanning]
  - label: "Frozen V-JEPA 2 visual encoder · patch features of the current image"
    source: "§III-B1 and Fig. 2a, pp. 3–4"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone]
  - label: "World model · V-JEPA 2-AC initialization, shared motion predictor and torque head"
    source: "§III-B, Eq. 2 and Fig. 2a, pp. 3–4"
    tags: [methodrole.proposed-method, family.world-model, lineage.world-model, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, backbone.transformer, backbone.cnn, objective.forward-dynamics, learning.supervised-learning, modality.proprioception, dataunit.trajectory]
    sensors:
      - [modality.force-torque, origin.simulated, use.training-target, stage.training-only]
      - [modality.force-torque, origin.estimated, use.critic-input, stage.training-and-inference]
  - label: "Failure-aware state sampling · same-state simulated branches for the evaluator"
    source: "§§III-C–D, Fig. 2b, Eqs. 3–5, pp. 4–5"
    tags: [methodrole.proposed-method, role.critic, backbone.mlp, learning.supervised-learning, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, annotation.preference-label, alignment.paired, inference.sampling]
  - label: "Click Mouse · two decoded motion predictions with thumb torque traces"
    source: "Fig. 1, p. 1 and §IV-B, p. 5"
    tags: [methodrole.proposed-method, family.world-model, evalenv.simulation, bench.dexjoco, armcount.single-arm, protocol.qualitative-demo, task.button-pressing, modality.force-torque]
  - label: "Click Mouse · conventional world model in the qualitative comparison"
    source: "Fig. 1, p. 1"
    tags: [methodrole.baseline, family.world-model, evalenv.simulation, bench.dexjoco, armcount.single-arm, protocol.qualitative-demo, task.button-pressing]
  - label: "DexSuite · direct π₀.₅ on eight Franka–Allegro tasks, 150 trials per task"
    source: "§IV-A, p. 5 and Table I, p. 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, task.grasping, task.reaching, task.pick-and-place, task.tool-use, statistics.multiple-seeds, statistics.paired-trials, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexSuite · DexWAR on the same checkpoint and 1,200 matched initial states"
    source: "§§III-E and IV-A, p. 5 and Table I, p. 6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, family.world-model, mechanism.iterative-refinement, traincoverage.single-task-training, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, task.grasping, task.reaching, task.pick-and-place, task.tool-use, statistics.multiple-seeds, statistics.paired-trials, probe.matched-baseline, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, modality.proprioception, origin.simulated, use.critic-input]
  - label: "DexJoCo · published π₀.₅ references for rand-obj and rand-full"
    source: "§IV-B, Table II and ref. 13, pp. 5–7"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, sim.mujoco, bench.dexjoco, armcount.single-arm, armcount.bimanual, eef.dexterous-hand, task.assembly, task.button-pressing, task.tool-use, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo · DexWAR with randomized object position and table height, 150 trials per task"
    source: "§§III-E and IV-B, Table II rand-obj and ref. 13, pp. 5–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, family.world-model, mechanism.iterative-refinement, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, bench.dexjoco, armcount.single-arm, armcount.bimanual, eef.dexterous-hand, task.assembly, task.button-pressing, task.tool-use, statistics.multiple-seeds, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, modality.proprioception, origin.simulated, use.critic-input]
  - label: "DexJoCo · DexWAR with added camera, lighting and texture variation, 150 trials per task"
    source: "§§III-E and IV-B, Table II rand-full and ref. 13, pp. 5–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, family.world-model, mechanism.iterative-refinement, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, bench.dexjoco, armcount.single-arm, armcount.bimanual, eef.dexterous-hand, task.assembly, task.button-pressing, task.tool-use, robust.visual-shift, statistics.multiple-seeds, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, modality.proprioception, origin.simulated, use.critic-input]
  - label: "Real robot · direct π₀.₅ on lower and upper assemblies, 100 trials each"
    source: "§V, p. 5 and Table III, p. 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, task.assembly, scenario.multi-stage, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.head-camera, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
  - label: "Real robot · DexWAR on lower and upper assemblies, 100 trials each"
    source: "§§III-B, III-E and V, pp. 3–5 and Table III, p. 6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, family.world-model, mechanism.iterative-refinement, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, cameraview.multi-view, task.assembly, scenario.multi-stage, execution.action-chunking, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.head-camera, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, use.policy-input]
      - [modality.force-torque, modality.proprioception, origin.measured, use.critic-input]
figures:
  - image: "/paper/p/2612.41909/images/dexwar-refinement.png"
    alt:
      en: "DexWAR predicts visual features and torque, trains a critic on three branches and refines a chunk before execution."
      ko: "DexWAR가 visual feature와 torque를 예측하고 세 branch의 결과로 critic을 학습한 뒤 실행 전에 action chunk를 수정하는 과정."
    caption:
      en: "Read the orange loop in panel c. Each edit sends new commands back to the world model. Only execution brings in a fresh observation. The fractions above illustrate how the critic learns."
      ko: "패널 c의 주황색 화살표를 따라가면 수정한 명령이 다시 world model로 들어간다. 새 관측은 명령을 실행한 뒤에 들어온다. 위쪽 분수는 critic의 학습 예시다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.41909v1#page=4"
  - image: "/paper/p/2612.41909/images/dexwar-click-mouse.png"
    alt:
      en: "Two simulated mouse interactions with thumb J0 and J2 torque curves and decoded predictions of mouse motion."
      ko: "두 가지 마우스 조작 장면에 엄지 J0와 J2의 torque 곡선과 마우스 움직임 예측을 나란히 놓은 그림."
    caption:
      en: "Compare the blue thumb J0 traces over two seconds. In Case 2 the load stays near zero and the mouse stays still. Only the lower prediction in the right column captures that outcome."
      ko: "2초 동안의 파란색 엄지 J0 곡선을 비교해 보자. Case 2에서는 torque가 0 근처에 머물고 마우스도 움직이지 않는다. 오른쪽 열에서 아래쪽 예측만 이 결과를 맞혔다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.41909v1#page=1"
---

## At a Glance

- **Problem.** Two views of a thumb beside a mouse can look almost identical even when only one motion will load the thumb and move the mouse.
- **Contribution.** DexWAR forecasts visual changes and joint loads, then edits a proposed sequence of arm and finger commands before the robot moves.
- **Novelty.** The evaluator learns from alternative actions tried at the same decision point. Its estimate of eventual success supplies a gradient for changing the next 16 commands.
- **Evidence.** In 100 real trials per policy on each of two assemblies, mean completion rose from 27.0% with π₀.₅ to 41.5% with DexWAR. The upper piece accounted for 21 of the 29 additional completions.
- **Limitation.** Edits can also spoil a successful motion. The hardware comparison leaves the contribution of torque prediction to the gain unresolved.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can the thumb tell us before a click?

Look at the first frames of the two simulated Click Mouse interactions below. In both views a dark thumb appears close to the edge of the mouse. Follow the blue curve for the next two seconds. In Case 1, torque at thumb joint J0 climbs to nearly 1 N·m and the mouse moves. In Case 2, the curve hovers around zero and the mouse stays put. The conventional world model predicts motion in both cases. The model trained with torque gets the second case right. The plots show what happened as the fingers moved. At decision time the robot has access only to its past readings. [Fig. 1](https://arxiv.org/pdf/2612.41909v1#page=1) · [§IV-B](https://arxiv.org/pdf/2612.41909v1#page=5)

{% assign mouse = page.figures[1] %}
{% include paper-figure.html figure=mouse lang="en" %}

Even a perfect forecast of mouse motion would leave a question open. Would this finger movement help the robot finish the click task? Figure 1 shows neither the terminal labels for these two interactions nor the exact criterion for a successful click. To see how DexWAR connects the two questions, follow one proposed movement through the controller. The paper gives the computation and the task scores, but no individual record of the edits for Case 2.

### Two forecasts from one torque history

At each decision, the vision-language-action policy π₀.₅ takes the current observation and instruction and proposes 30 commands. DexWAR takes the first 16 as its initial action chunk U. A frozen V-JEPA 2 encoder extracts a grid of features from the current image. An action-conditioned Transformer initialized from V-JEPA 2-AC receives those features, the robot state and the proposed commands in two blocks. [§§III-A–B, Eqs. 1–2](https://arxiv.org/pdf/2612.41909v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.41909v1#page=5)

| Commands | What the predictor can use | What the evaluator gets for this interval |
| --- | --- | --- |
| 1–8 | Current visual features, robot state and the first eight commands | Current and predicted step-8 features, plus two torque traces over steps 1–8 |
| 9–16 | Current features, predicted step-8 features, robot state and all 16 commands | Predicted step-8 and step-16 features, plus both traces over steps 9–16 |

Both blocks start from the same eight samples of actuator torque taken just before the decision. A temporal convolution encodes this history. The torque head combines it with a spatial average of the Transformer's hidden features for that block. Those features depend on the proposed commands. An earlier thumb movement can therefore change the second forecast even with the measured history held fixed. The model predicts actuator torque and contact torque at every control step. A predicted load spike that disappears before step 8 still reaches the evaluator. [Eq. 2](https://arxiv.org/pdf/2612.41909v1#page=3) · [Fig. 2a](https://arxiv.org/pdf/2612.41909v1#page=4)

Recorded trajectories provide the visual and mechanical targets. The shared predictor receives an L1 loss on visual features and two smooth L1 losses, one per torque type, each weighted by 0.1. The simulator provides contact torque targets. At deployment the only torque readings required come from the actuators. The robot can therefore model load changes without a separate tactile sensor on each fingertip. During training the authors compute the second block's losses twice, once using the recorded intermediate visual features and once using the predicted ones. The second pass exposes the model to errors it may carry forward after step 8. [§III-B](https://arxiv.org/pdf/2612.41909v1#page=3) · [Continuation on p. 4](https://arxiv.org/pdf/2612.41909v1#page=4)

### Where does a preference for one motion come from?

For each block the evaluator puts the spatially averaged start and end features in order alongside both torque trajectories, the current robot state, the torque history and the block index. A shared multilayer perceptron encodes each transition. The index lets the network distinguish early from late motion before it averages the two encodings. A final head maps that average to a single logit, a score for eventual success. The direction in which a torque change moves this score has to come from examples. [§III-C, Eq. 3](https://arxiv.org/pdf/2612.41909v1#page=4)

Failure-aware state sampling (FASS) revisits decisions along failed π₀.₅ rollouts. It also keeps states from ordinary runs where an edit could derail progress. For each branch, the authors restore both the simulator state and the observation history. They vary the policy's sampling noise, execute the resulting commands and let the same continuation policy finish the episode. Completion earns a positive label, failure or timeout a negative one. Repeating an action at that state gives an empirical success rate over valid continuations. FASS favors states with both outcomes because these can reveal a preference between actions. [§III-D](https://arxiv.org/pdf/2612.41909v1#page=4)

Take the illustrative fractions 0/3, 1/3 and 3/3 in Figure 2b. Ranking the last action above the first carries three times the weight of ranking the middle above the first. For a better candidate i and a worse candidate j with logits sᵢ and sⱼ, the loss weights log(1 + exp(sⱼ − sᵢ)) by the gap in success rates and divides the sum over pairs by the total weight. If every action ties, this term vanishes. Mean binary cross-entropy still trains the outcome prediction. The evaluator adds half the ranking loss to it and weights each state equally, so trying more branches at one state gives it no extra vote. [Eqs. 4–5](https://arxiv.org/pdf/2612.41909v1#page=5)

### Which command changes next?

Back at the mouse, DexWAR holds the observation and all model weights fixed. It differentiates the logit with respect to U through visual features and both predicted torque trajectories. The first eight commands receive gradients through their effect on the second block as well. Adam scales the update by coordinate and takes an uphill step of size 0.15. DexWAR projects finger targets back inside joint limits and recomputes the forecasts after each edit. The paper leaves the number of edits and the detailed coordinate scaling unspecified. [§III-E, Eqs. 6–7](https://arxiv.org/pdf/2612.41909v1#page=5)

The simulated robot executes the 16 refined commands before taking a new observation and calling π₀.₅ again. It can repeat this cycle until the episode ends. A timeout counts as a failed trial even if the model predicted mouse motion correctly. Training the evaluator requires rolling out alternative actions in simulation. The deployed controller can edit the current chunk without trying those alternatives on the robot. [§§III-E and IV](https://arxiv.org/pdf/2612.41909v1#page=5)

## Evidence

### How much does the comparison hold fixed?

Each simulation run in this study used 50 initializations for each of three environment seeds per task and setting. Both benchmarks used the 16-command interval. The reference column comes from different sources. [§IV](https://arxiv.org/pdf/2612.41909v1#page=5)

| Closed-loop simulation | π₀.₅ success | DexWAR success | Difference |
| --- | ---: | ---: | ---: |
| [DexSuite, eight Franka–Allegro tasks, 1,200 paired trials](https://arxiv.org/pdf/2612.41909v1#page=6) | 58.08% direct | 65.42% | +7.33 pp |
| [DexJoCo, eight tasks, rand-obj, 150 DexWAR trials each](https://arxiv.org/pdf/2612.41909v1#page=6) | 63.94% published | 69.58% | +5.64 pp |
| [DexJoCo, eight tasks, rand-full, 150 DexWAR trials each](https://arxiv.org/pdf/2612.41909v1#page=6) | 44.83% published | 52.33% | +7.50 pp |

On DexSuite both controllers used the same π₀.₅ checkpoint and started each pair of trials from identical simulator states. The authors trained a world model for 10,000 updates and an evaluator for 2,000 per task. The rounded rates imply 697 and 785 successes in 1,200 trials by my calculation. Dividing the 88 extra completions by 1,200 gives the reported gain of 7.33 percentage points after rounding. The totals leave open how many failures turned into successes and how many successes were lost. All eight tasks improved in aggregate. Move Pan finished highest at 90.00%, while Drill to Point gained the most, from 32.67% to 48.67%. A small wrist rotation can shift a drill tip substantially because the tip extends beyond the grasp. [§IV-A](https://arxiv.org/pdf/2612.41909v1#page=5) · [Table I](https://arxiv.org/pdf/2612.41909v1#page=6)

On DexJoCo the authors took the π₀.₅ scores from the benchmark paper and trained separate DexWAR models for each task and randomization setting. The five single-arm and three bimanual tasks vary object positions and table height under rand-obj. Rand-full adds camera pose, lighting and tabletop texture. Its 7.50-point gap compares two sets of reported results. It cannot establish how one unchanged model would transfer to new lighting. [§IV-B](https://arxiv.org/pdf/2612.41909v1#page=5) · [Table II](https://arxiv.org/pdf/2612.41909v1#page=6)

Click Mouse had the largest gap in both settings, from 64.70% to 81.33% under rand-obj and from 54.70% to 69.33% under rand-full. On bimanual Assembly under rand-full the corresponding numbers were 0.70% and 2.00%. Even a positive difference on every task can leave a robot completing only three of 150 attempts on one of them. The six industrial DexJoCo2 tasks remain future work in v1. [Table II and §VI](https://arxiv.org/pdf/2612.41909v1#page=6)

### How far did a better placement carry through assembly?

Each of the robot’s two arms has seven degrees of freedom and carries a five-finger hand with 16 joints. One head camera and two wrist cameras observe the work. At 30 Hz the controller sends 46 joint targets, 14 for the arms and 32 for the hands. The authors give no end-to-end timing for refinement. Each policy ran 100 trials per task with the same reset conditions and scoring criteria. [§V](https://arxiv.org/pdf/2612.41909v1#page=5)

| Real task and policy | Step success rates in execution order | Full assembly |
| --- | --- | ---: |
| Lower, direct π₀.₅ | Motor 77%, LB 61%, LA 60% | 52/100 |
| Lower, DexWAR | Motor 95%, LB 81%, LA 68% | 60/100 |
| Upper, direct π₀.₅ | Place auxiliary 81%, UA 22%, UB 18%, remove auxiliary 3% | 2/100 |
| Upper, DexWAR | Place auxiliary 85%, UA 56%, UB 39%, remove auxiliary 27% | 23/100 |

Placing UA improved by 34 percentage points. The robot still had to install UB and remove the auxiliary component. Even the final removal column exceeds the full-task result, 27% versus 23%. Table III gives separate step and completion rates, without a trial-by-trial account of which steps failed together. For example, the 39% for UB alone does not tell us how often UB followed a successful UA placement. Equal weighting of the two assemblies gives a gain of (8 + 21) / 2 = 14.5 points, from 27.0% to 41.5%. [Table III](https://arxiv.org/pdf/2612.41909v1#page=6)

## Further Analysis

For brief contacts, the useful design is to keep the load history fixed while changing a proposed motion, then judge its forecast against outcomes from a common starting state.

**Limitation (authors).** Refinement can disrupt a motion that would have succeeded, and when to keep the original commands remains open. [§VI](https://arxiv.org/pdf/2612.41909v1#page=6)

**Limitation (my reading).** The real trials change prediction, scoring and optimization together, so the 14.5-point gain cannot be assigned to torque prediction alone. [Table III](https://arxiv.org/pdf/2612.41909v1#page=6)

**Proposed check.** Replay the same DexSuite starts and initial chunks with direct execution, visual refinement and visual plus torque refinement, matching the two optimizers' budgets and counting both rescued and disrupted trials.

### Related Papers

- [How DexDual gives fingers likely to make contact an earlier denoising step on DexJoCo](/paper/p/2612.36161/)
- [How TacMimic uses simulated contact forces to train a pen-spinning policy that runs without tactile readings](/paper/p/2612.30622/)
- [How WorldEdit sends gradients through a world model to update policy weights when the robot changes](/paper/p/2612.21440/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 마우스 옆에 엄지를 댄 두 장면이 거의 같아 보여도 엄지에 하중이 걸리며 마우스가 움직이는 경우는 한쪽뿐일 수 있다.
- **기여.** DexWAR는 화면의 변화와 관절에 걸릴 하중을 함께 예측하고, 로봇이 움직이기 전에 팔과 손가락의 명령을 수정한다.
- **Novelty.** 같은 시점에서 서로 다른 동작을 시도해 본 결과로 evaluator를 학습한다. 이 모델이 추정한 최종 성공 점수의 gradient로 다음 16개 명령을 고친다.
- **검증.** 실물 조립 두 과제에서 policy별로 각 100회씩 시도하자 평균 완성률이 π₀.₅의 27.0%에서 DexWAR의 41.5%로 올랐다. 늘어난 성공 29회 중 21회가 상부 조립에서 나왔다.
- **한계.** 명령을 고치다 원래 성공할 동작을 망칠 수도 있다. 실물 비교만으로는 torque 예측이 개선에 얼마나 기여했는지 알기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 클릭하기 전에 엄지에서 무엇을 알 수 있을까?

아래는 Click Mouse simulation에서 로봇 손이 마우스에 다가간 두 장면이다. 첫 화면을 보면 양쪽 모두 검은색 엄지가 마우스 가장자리에 닿을 듯하다. 그 뒤 2초 동안 파란색 곡선이 어떻게 달라지는지 보자. Case 1에서는 엄지 J0 관절에 걸리는 torque가 1 N·m 가까이 올라가고 마우스도 움직인다. Case 2에서는 곡선이 0 근처에 머물고 마우스는 제자리에 있다. 기존 world model은 두 경우 모두 마우스가 움직인다고 예측한다. Torque를 함께 학습한 모델은 두 번째 경우의 정지 상태를 맞힌다. 그래프는 손가락을 움직이는 동안 실제로 어떤 일이 벌어졌는지 보여 준다. 로봇이 동작을 결정하는 순간에 읽을 수 있는 측정값은 그 직전까지의 기록뿐이다. [Fig. 1](https://arxiv.org/pdf/2612.41909v1#page=1) · [§IV-B](https://arxiv.org/pdf/2612.41909v1#page=5)

{% assign mouse = page.figures[1] %}
{% include paper-figure.html figure=mouse lang="ko" %}

마우스가 움직일지 정확히 예측해도 질문이 하나 남는다. 이 손가락 동작이 결국 클릭 과제를 끝내는 데 도움이 될까? Figure 1에는 두 시도의 최종 성패도, 클릭 성공을 판정하는 세부 기준도 나오지 않는다. DexWAR가 두 질문을 어떻게 연결하는지 한 번의 동작 제안을 따라가 보자. 논문에서 확인할 수 있는 범위는 명령을 고치는 계산 과정과 과제별 성적까지다. Case 2에서 명령 하나하나를 어떻게 바꿨는지 기록한 로그는 없다.

### 같은 torque 이력으로 두 구간의 하중을 예측한다

로봇이 다음 동작을 정할 때 vision-language-action policy인 π₀.₅는 현재 관측과 언어 지시를 받아 명령 30개를 제안한다. DexWAR는 앞의 16개를 한 묶음으로 잘라 수정할 초기 action chunk U로 삼는다. Weight를 고정한 V-JEPA 2 encoder가 현재 이미지를 격자로 나눠 patch별 visual feature를 뽑는다. V-JEPA 2-AC에서 가중치를 가져온 Transformer가 이 feature와 로봇 상태를 받아 앞으로 내릴 명령을 두 block으로 나눠 처리한다. [§§III-A–B, 식 1–2](https://arxiv.org/pdf/2612.41909v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.41909v1#page=5)

| 명령 순서 | 예측에 쓰는 정보 | 해당 구간에서 evaluator가 읽는 값 |
| --- | --- | --- |
| 1–8 | 현재 visual feature, 로봇 상태, 처음 8개 명령 | 현재와 8 step 뒤의 visual feature, 1–8 step의 두 가지 torque 시계열 |
| 9–16 | 현재 feature와 8 step 뒤의 예측 feature, 로봇 상태, 16개 명령 전체 | 8·16 step 뒤의 예측 feature, 9–16 step의 두 가지 torque 시계열 |

두 block 모두 동작을 정하기 직전 여덟 시점에서 측정한 actuator torque를 공통으로 쓴다. Temporal convolution이 이 이력을 요약한다. Torque head는 이 값과 해당 block의 Transformer 내부 feature를 공간 방향으로 평균한 값을 함께 받는다. 내부 feature는 로봇이 앞으로 내릴 명령에 따라 달라진다. 따라서 이미 측정한 이력을 고정해도 첫 구간에서 엄지를 움직이는 시점을 바꾸면 두 번째 구간의 예상 하중이 달라질 수 있다. 모델은 각 control step에서 구동부에 걸릴 actuator torque와 접촉으로 생길 contact torque를 예측한다. 8번째 명령을 마치기 전에 예상 하중이 잠깐 솟았다가 사라져도 그 변화가 evaluator까지 전달된다. [식 2](https://arxiv.org/pdf/2612.41909v1#page=3) · [Fig. 2a](https://arxiv.org/pdf/2612.41909v1#page=4)

학습할 때는 기록된 trajectory에서 각 예측의 정답을 얻는다. 공통 predictor에 visual feature의 L1 loss와 두 종류의 torque에 대한 smooth L1 loss를 전달한다. 두 torque loss의 가중치는 각각 0.1이다. Contact torque의 정답은 simulator에서 얻고, 실행 시 직접 측정해야 하는 torque는 actuator torque뿐이다. 손끝마다 촉각 센서를 따로 달지 않아도 하중 변화를 예측할 수 있다. 두 번째 block의 loss는 두 번 계산한다. 한 번은 기록에서 가져온 중간 시점의 visual feature를 넣고, 한 번은 첫 block이 직접 예측한 값을 넣는다. 그래야 8 step 뒤의 예측이 빗나갔을 때 그 오차가 다음 구간으로 넘어가는 상황도 학습할 수 있다. [§III-B](https://arxiv.org/pdf/2612.41909v1#page=3) · [4쪽에 이어지는 학습 절차](https://arxiv.org/pdf/2612.41909v1#page=4)

### 어느 동작이 더 나은지 가르치는 방법

Evaluator는 각 block의 시작과 끝에서 visual feature를 각각 공간 방향으로 평균해 시간순으로 놓는다. 여기에 같은 구간의 두 torque 시계열, 현재 로봇 상태, 직전 torque 이력, block 순번을 더한다. 두 구간의 변화를 같은 다층 신경망(MLP)에 각각 넣어 인코딩한다. 순번을 미리 넣어 두면 나중에 두 출력을 평균해도 어느 변화가 먼저 일어났는지 구분할 단서가 남는다. 마지막 head가 평균값을 받아 최종 성공을 예측하는 점수인 logit 하나를 낸다. 어느 방향의 하중 변화에 더 높은 점수를 줄지는 실제로 성패가 갈린 사례에서 배운다. [§III-C, 식 3](https://arxiv.org/pdf/2612.41909v1#page=4)

Failure-aware state sampling(FASS)은 π₀.₅가 과제에 실패한 trajectory를 따라가며 동작을 다시 계획했던 시점으로 돌아간다. 잘 진행되던 동작을 바꿨다가 실패하는 경우도 배우도록 평소 실행에서 얻은 상태를 일부 남긴다. 각 시도 전에 simulator의 상태와 그때까지의 관측 이력을 모두 복원한다. Policy가 명령을 뽑을 때 쓰는 noise를 바꿔 다른 동작을 만들고, 그 동작을 실행한 다음부터는 모두 같은 policy로 과제를 마무리한다. 끝까지 성공하면 양성, 실패하거나 제한 시간을 넘기면 음성으로 기록한다. 같은 상태에서 같은 명령을 여러 번 시험했다면 유효한 시도 중 성공한 비율이 그 명령의 정답이 된다. FASS는 명령 간 우열을 배울 수 있도록 성공과 실패가 모두 나온 상태를 우선한다. [§III-D](https://arxiv.org/pdf/2612.41909v1#page=4)

Figure 2b의 설명용 예시에서 세 후보의 성공 횟수는 각각 0/3, 1/3, 3/3이다. 마지막 후보를 첫 후보보다 높게 평가하도록 가르치는 항의 가중치는 가운데 후보를 첫 후보보다 높게 평가하는 항의 세 배다. 더 나은 후보 i의 logit을 sᵢ, 뒤처진 후보 j의 logit을 sⱼ라 하면 ranking loss에서 log(1 + exp(sⱼ − sᵢ))에 두 후보의 success rate 차이를 곱한다. 모든 쌍의 값을 더해 가중치 합으로 나눈다. 전부 동점이면 이 항은 0이 되지만, 후보별 성공을 예측하는 평균 binary cross-entropy는 여전히 학습에 쓰인다. 여기에 ranking loss의 절반을 더하고 상태별로 같은 비중으로 평균한다. 한 상태에서 더 많은 동작을 시험해도 그 상태가 학습 전체를 좌우하지 않도록 하는 방식이다. [식 4–5](https://arxiv.org/pdf/2612.41909v1#page=5)

### 어느 명령을 어떻게 고칠까?

다시 마우스 앞으로 돌아오자. DexWAR는 현재 관측과 모든 모델의 weight를 고정한다. Visual feature와 두 torque 시계열의 예측을 거슬러 올라가 logit을 명령 묶음 U에 대해 미분한다. 처음 여덟 개 명령에는 두 번째 구간의 예측을 바꿔 최종 점수에 영향을 준 경로의 gradient도 전달된다. Adam으로 좌표별 변화량을 조절하며 점수가 높아지는 방향으로 step size 0.15만큼 갱신한다. 손가락 목표값을 관절의 허용 범위 안으로 되돌린 뒤 수정한 명령으로 미래를 다시 예측한다. 논문에는 수정 반복 횟수나 좌표별 scaling의 세부 값이 나오지 않는다. [§III-E, 식 6–7](https://arxiv.org/pdf/2612.41909v1#page=5)

Simulation에서는 로봇이 수정한 명령 16개를 실행한 뒤에 새로 관측하고 π₀.₅를 다시 호출한다. Episode가 끝날 때까지 이 과정을 반복할 수 있다. 마우스가 움직일지 정확히 맞힌 경우에도 과제의 제한 시간을 넘기면 실패로 센다. 여러 후보를 나눠 끝까지 실행해 보는 과정은 evaluator를 학습할 때 simulator에서 거친다. 학습이 끝난 로봇은 지금 눈앞의 마우스에 각 후보를 하나씩 시험해 보지 않고도 이번 action chunk를 고칠 수 있다. [§§III-E 및 IV](https://arxiv.org/pdf/2612.41909v1#page=5)

## 검증 결과

### 두 simulation에서 같은 조건으로 비교한 것은 무엇일까?

저자들은 과제와 조건마다 환경 seed 3개를 쓰고, seed당 50개 초기 상태에서 시작했다. 두 benchmark 모두 16개 명령을 실행할 때마다 다시 계획했다. 표에서 π₀.₅의 수치를 얻은 방법은 서로 다르다. [§IV](https://arxiv.org/pdf/2612.41909v1#page=5)

| Closed-loop simulation | π₀.₅ success rate | DexWAR success rate | 차이 |
| --- | ---: | ---: | ---: |
| [DexSuite, Franka–Allegro 8개 과제, 1,200쌍](https://arxiv.org/pdf/2612.41909v1#page=6) | 직접 실행 58.08% | 65.42% | +7.33%p |
| [DexJoCo, 8개 과제, rand-obj, DexWAR 과제당 150회](https://arxiv.org/pdf/2612.41909v1#page=6) | 기존 보고 63.94% | 69.58% | +5.64%p |
| [DexJoCo, 8개 과제, rand-full, DexWAR 과제당 150회](https://arxiv.org/pdf/2612.41909v1#page=6) | 기존 보고 44.83% | 52.33% | +7.50%p |

DexSuite에서는 두 제어기에 같은 π₀.₅ checkpoint를 쓰고 simulator의 초기 상태를 하나씩 짝지었다. 과제마다 world model을 10,000회, evaluator를 2,000회 갱신했다. 필자가 표의 반올림된 비율을 1,200회 기준으로 환산하면 성공 횟수는 각각 697회와 785회다. 늘어난 88회를 1,200으로 나눠 백분율로 바꾼 뒤 반올림하면 보고된 개선 폭 7.33%p가 나온다. 집계 결과만으로는 실패를 성공으로 바꾼 횟수와 반대로 원래 성공할 동작을 놓친 횟수를 따로 알 수 없다. 여덟 과제 모두 success rate가 올랐다. 최종 success rate가 가장 높은 과제는 90.00%인 Move Pan이고, 개선 폭이 가장 큰 과제는 32.67%에서 48.67%로 오른 Drill to Point다. 손으로 쥔 곳보다 드릴 끝이 멀리 나와 있어 손목 각도를 조금만 고쳐도 목표 근처에서 끝의 위치가 크게 달라질 수 있다. [§IV-A](https://arxiv.org/pdf/2612.41909v1#page=5) · [Table I](https://arxiv.org/pdf/2612.41909v1#page=6)

DexJoCo에서는 benchmark 논문이 보고한 π₀.₅ 수치를 가져오고 DexWAR는 과제와 무작위화 조건마다 따로 학습했다. 한 팔을 쓰는 5개 과제와 양팔을 쓰는 3개 과제에서 rand-obj는 물체 위치와 탁자 높이를 바꾼다. Rand-full은 여기에 카메라 자세와 조명, 상판의 질감까지 바꾼다. 이때 7.50%p는 두 연구가 각각 보고한 결과의 차이다. 하나의 모델을 그대로 새 조명에 옮겼을 때도 이만큼 나아질지는 알 수 없다. [§IV-B](https://arxiv.org/pdf/2612.41909v1#page=5) · [Table II](https://arxiv.org/pdf/2612.41909v1#page=6)

앞서 본 Click Mouse가 두 조건 모두에서 가장 큰 차이를 보였다. Rand-obj에서는 64.70%에서 81.33%로, rand-full에서는 54.70%에서 69.33%로 올랐다. 한편 양팔을 쓰는 Assembly의 rand-full 결과는 0.70%와 2.00%다. 모든 과제에서 수치가 높아져도 어떤 과제에서는 여전히 150회 중 세 번만 성공한다. 산업용 simulation인 DexJoCo2의 6개 과제는 v1에서 후속 평가 계획으로 남아 있다. [Table II 및 §VI](https://arxiv.org/pdf/2612.41909v1#page=6)

### 부품을 잘 놓으면 끝까지 조립할 수 있을까?

실물 로봇은 양팔이 각각 7자유도다. 팔마다 손가락 5개, 관절 16개로 이루어진 손을 달았다. 머리의 카메라 한 대와 양쪽 손목의 카메라 두 대가 작업 공간을 본다. 제어기는 30 Hz로 관절 목표값 46개를 보낸다. 팔에 14개, 손에 32개다. 저자들은 명령을 수정하는 과정 전체에 걸린 시간을 보고하지 않았다. 각 policy를 과제당 100회씩 같은 초기화 조건과 성공 판정 기준으로 평가했다. [§V](https://arxiv.org/pdf/2612.41909v1#page=5)

| 실물 과제와 policy | 실행 순서에 따른 단계별 success rate | 전체 조립 성공 |
| --- | --- | ---: |
| 하부, π₀.₅ 직접 실행 | 모터 77%, LB 61%, LA 60% | 52/100 |
| 하부, DexWAR | 모터 95%, LB 81%, LA 68% | 60/100 |
| 상부, π₀.₅ 직접 실행 | 보조 부품 배치 81%, UA 22%, UB 18%, 보조 부품 제거 3% | 2/100 |
| 상부, DexWAR | 보조 부품 배치 85%, UA 56%, UB 39%, 보조 부품 제거 27% | 23/100 |

UA를 놓는 단계에서 34%p 개선됐다. 그다음에도 UB를 설치한 뒤 보조 부품을 제거하는 일이 남는다. 마지막 제거 단계의 27%조차 전체 조립에 성공한 23%보다 높다. Table III는 단계별 결과와 전체 완성률을 따로 보여 주며, 각 시도에서 어느 단계들을 함께 통과했는지는 밝히지 않는다. 예를 들어 UB의 39%만으로는 UA를 놓는 데 성공한 뒤 UB까지 설치한 경우가 몇 번인지 알기 어렵다. 하부와 상부에 같은 비중을 주면 평균 완성률은 27.0%에서 41.5%로 올라 개선 폭이 (8 + 21) / 2 = 14.5%p다. [Table III](https://arxiv.org/pdf/2612.41909v1#page=6)

## 추가 분석

짧은 접촉을 다룰 때 가져올 만한 설계는 이미 측정한 하중 이력을 고정하고 앞으로 할 동작만 바꿔 보면서, 그 예측을 같은 출발점에서 갈린 최종 성패와 연결하는 방식이다.

**한계(저자).** 수정이 원래 성공할 동작을 방해할 수 있어 언제 처음 명령을 그대로 유지해야 할지가 과제로 남는다. [§VI](https://arxiv.org/pdf/2612.41909v1#page=6)

**한계(필자의 판단).** 실물 실험에서는 미래 예측과 점수 계산, 명령 최적화를 함께 도입했으므로 14.5%p 개선 중 torque 예측만의 몫을 분리할 수 없다. [Table III](https://arxiv.org/pdf/2612.41909v1#page=6)

**확인 제안.** 같은 DexSuite 초기 상태와 첫 action chunk에서 직접 실행, 시각 정보만으로 수정, 시각 정보와 torque로 수정하는 세 조건을 비교하되 두 수정 조건의 계산 예산을 맞추고 성공으로 돌아선 시도와 실패로 바뀐 시도를 따로 세어 보자.

### 관련 논문

- [DexDual이 DexJoCo에서 접촉할 가능성이 큰 손가락부터 noise를 줄이는 방법](/paper/p/2612.36161/)
- [TacMimic이 simulation의 접촉력으로 학습한 뒤 촉각 측정 없이 펜을 돌리는 방법](/paper/p/2612.30622/)
- [WorldEdit가 로봇이 바뀌었을 때 world model을 거쳐 전달한 gradient로 policy의 weight를 수정하는 방법](/paper/p/2612.21440/)
