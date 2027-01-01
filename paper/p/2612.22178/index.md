---
layout: paper-brief
nav_exclude: true
section: paper
title: "Emerge-Harness: Harnessing Skill-Specialized VLA for Robot Use Agent System"
description: "How does Emerge-Harness decide which grasps to learn from? Two rounds of reviewed rollouts raised LIBERO-Plus success from 89.3% to 93.5%, with a setback on camera shifts."
paper_id: "arxiv:2612.22178"
permalink: /paper/p/2612.22178/
comment_id: paper-2612.22178
date: 2027-01-01
published_on: 2026-12-14
language: en
comments: true
authors: ["Peixuan Song", "Qingchi Yu", "Yezhen Wang", "Ruping Chen", "Samith Va", "He Yin", "Bin Qian", "Fan Du", "Xinrun Xu", "Zhe Li", "Zhirui Fang", "Ziwei Wang", "Weijian Deng", "Xiu Li"]
affiliations: ["Tsinghua University", "Huazhong University of Science and Technology", "Southern University of Science and Technology", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2612.22178v2
aliases: ["Emerge-Harness", "Skill4Harness"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.22178v2
  - label: Project
    url: https://emerge-policy.github.io/EMERGE-Harness/
  - label: Code
    url: https://github.com/EMERGE-Policy/EMERGE-Harness
  - label: Hugging Face
    url: https://huggingface.co/THU-SIGS-EILAB/Emerge-Harness
summary: "Skill4Harness checks how the robot lifted a bowl before using that motion to retrain its Pick expert. Two rounds of training on reviewed rollouts raised average LIBERO-Plus success from 89.3% to 93.5%, though success under camera shifts fell in the second round."
summary_ko: "Skill4Harness는 그릇을 들어 올리는 과정까지 확인해 Pick expert가 다시 학습할 동작을 고른다. 검토를 통과한 rollout 구간을 두 차례 추가 학습하자 LIBERO-Plus 평균 success rate는 89.3%에서 93.5%로 올랐지만, 카메라 시점을 바꾼 조건에서는 두 번째 학습 후 성적이 떨어졌다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.system, contribution.method, artifact.policy, artifact.training-recipe, system.rua, system.hierarchical-policy, family.vla, agent.skill-library, agent.tool-use, scenario.multi-stage]
featured_tags: [system.rua, agent.skill-library, adapt.lora, bench.robodojo, metric.real-robot-success-rate]
conditions:
  - label: "LIBERO skill boundaries · Qwen 3.8 Max and human review of 2,000 demonstrations"
    source: "Figs. 2–3, §§2–2.1, pp. 3–6"
    tags: [methodrole.proposed-method, family.vlm, modelname.qwen, bench.libero, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.human-annotation, annotation.language-instruction, annotation.action-label, dataunit.trajectory, dataunit.frame, resourcerole.training-source, modality.language, dataquality.label-quality, cameraview.multi-view]
    sensors:
      - [cameraview.external-camera, origin.simulated, stage.training-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, stage.training-only]
      - [modality.proprioception, origin.simulated, stage.training-only]
  - label: "GPT-6.1 Sol selects a skill, local instruction and step limit"
    source: "§3, Fig. 4, §5.1"
    tags: [methodrole.proposed-method, family.vlm, role.planner, role.router, agent.subgoal-planning, agent.replanning, agent.failure-recovery, action.discrete-skill, modality.language, execution.closed-loop]
  - label: "LIBERO · seven experts trained on a shared dense VLA"
    source: "§§2, 5.1–5.2, Figs. 2–4, Table 1"
    tags: [methodrole.proposed-method, modelscope.specialist-model, role.executor, adapt.lora, adapt.frozen-backbone, learning.imitation-learning, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.libero, armcount.single-arm, modality.language, cameraview.multi-view, task.grasping, task.pick-and-place, task.insertion, object.articulated-object, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.in-distribution, metric.success-rate, repro.hyperparameters]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · Shared Dense before skill specialization"
    source: "§5.3.2, Table 3"
    tags: [methodrole.ablation, evalenv.simulation, trainstage.fine-tuning, probe.controlled-ablation, ablation.data-matched, robust.visual-shift, robust.sensor-noise, exposure.out-of-distribution, metric.success-rate]
  - label: "LIBERO-Plus · five or seven experts before and after rollout augmentation"
    source: "Fig. 5, Tables 1, 3, 6, §§5.1–5.3, 6.4"
    tags: [methodrole.proposed-method, evalenv.simulation, adapt.lora, adapt.frozen-backbone, trainstage.fine-tuning, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, exposure.out-of-distribution, issue.distribution-shift, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, goal.robustness, probe.input-perturbation, metric.success-rate]
  - label: "LIBERO · offline review by GPT-6.1 Sol and subsequent LoRA updates"
    source: "§4, Fig. 8, §§6.1–6.4, Table 7"
    tags: [methodrole.proposed-method, family.vlm, role.verifier, bench.libero, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.language-instruction, dataquality.label-quality, protocol.offline-evaluation, resourcerole.fine-tuning-source, adapt.lora, adapt.frozen-backbone, trainstage.fine-tuning, metric.sample-count]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.verifier-input, stage.offline-assessment]
  - label: "RoboDojo · bimanual skill training with active-arm masks and five evaluation dimensions"
    source: "§§2–2.1, §§5.1–5.2, Fig. 2, Table 2"
    tags: [methodrole.proposed-method, role.executor, datasource.robot-demonstrations, datasource.simulation-data, traincoverage.multi-task-training, learning.imitation-learning, trainstage.fine-tuning, adapt.lora, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, armcount.bimanual, task.handover, task.insertion, task.grasping, scenario.long-horizon, modality.language, cameraview.multi-view, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "EMERGE-Policy · original LIBERO reference"
    source: "Table 1, §5.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, metric.success-rate]
  - label: "EMERGE-Policy · bimanual RoboDojo leaderboard reference"
    source: "Table 2, §5.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, armcount.bimanual, metric.task-score, metric.success-rate]
  - label: "Skill4Harness · selected RoboDojo subtasks, waiting for API responses"
    source: "§5.5, Table 5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, role.planner, role.executor, goal.compute-efficiency, metric.latency]
  - label: "GPT-6 Astra · same RoboDojo subtasks, waiting for API responses"
    source: "§5.5, Table 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, family.vlm, role.controller, metric.latency]
  - label: "Piper · four skill adapters on an eight-stage task, 100 trials"
    source: "§5.1, Fig. 6, §5.4.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.lora, adapt.frozen-backbone, trainstage.fine-tuning, learning.imitation-learning, datasource.real-world-data, datasource.robot-demonstrations, annotation.language-instruction, traincoverage.single-task-training, role.executor, armcount.single-arm, task.pick-and-place, task.grasping, scenario.tabletop, object.articulated-object, scenario.long-horizon, modality.language, cameraview.multi-view, action.joint-position, execution.action-chunking, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, ablation.data-matched, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Piper · task-level π0.5 on the same 100 demonstrations"
    source: "§5.1, Fig. 6, §5.4.1"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, datasource.robot-demonstrations, armcount.single-arm, task.pick-and-place, scenario.tabletop, scenario.long-horizon, object.articulated-object, modality.language, cameraview.multi-view, action.joint-position, execution.action-chunking, evalenv.real-robot, protocol.closed-loop-rollout, ablation.data-matched, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Piper · lighting, object layout and interrupted execution at a fixed checkpoint"
    source: "§5.4.3, Table 4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, armcount.single-arm, task.pick-and-place, scenario.long-horizon, probe.stress-test, robust.visual-shift, robust.object-perturbation, robust.recovery-trial, protocol.closed-loop-rollout, goal.robustness, metric.success-rate]
  - label: "Two tubes · Pick and Insert experts on 50 physical demonstrations"
    source: "Fig. 7, §5.4.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, task.insertion, task.grasping, trainstage.fine-tuning, adapt.lora, adapt.frozen-backbone, execution.action-chunking, datasource.robot-demonstrations, datasource.real-world-data, protocol.closed-loop-rollout, ablation.data-matched, metric.success-rate]
  - label: "Two tubes · task-level π0.5 on 50 complete demonstrations"
    source: "Fig. 7, §5.4.2"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, task.insertion, task.grasping, trainstage.fine-tuning, datasource.robot-demonstrations, protocol.closed-loop-rollout, ablation.data-matched, metric.success-rate]
figures:
  - image: /paper/p/2612.22178/images/figure-4.png
    alt:
      en: "Skill labels connect demonstration segments, a shared VLA with LoRA experts, agent requests and data review."
      ko: "Skill label이 시연 구간, 공통 VLA의 LoRA expert, agent의 요청, 데이터 검토를 연결한다."
    caption:
      en: "Follow Pick from the blue training panel to the orange execution panel. The green panel shows how selected actions return to the same expert for training."
      ko: "파란색 학습 패널의 Pick이 주황색 실행 패널에서 어떤 expert를 부르는지 따라가 보자. 초록색 패널에서는 선별한 동작이 같은 expert의 학습 데이터로 돌아간다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.22178v2#page=7
  - image: /paper/p/2612.22178/images/figure-3.png
    alt:
      en: "A stove and moka pot demonstration with separate timelines for semantic and training intervals."
      ko: "스토브를 켜고 모카포트를 올리는 시연에서 동작의 의미로 정한 구간과 실제 학습 구간을 나란히 표시했다."
    caption:
      en: "Compare the two blue bars. Pick starts at frame 161 by the alignment rule, but its training data include the approach from frame 114."
      ko: "파란 막대 두 개를 비교하면 정렬 기준으로 161번에서 시작하는 Pick에 학습 때는 114번부터의 접근 동작도 들어간다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.22178v2#page=5
  - image: /paper/p/2612.22178/images/figure-8.png
    alt:
      en: "Two black bowl lifts with a plate beside the gripper, one accepted and the other rejected for training."
      ko: "접시 옆에서 검은 그릇을 들어 올린 두 사례 중 위쪽만 학습 데이터로 채택됐다."
    caption:
      en: "Compare the plate in frames 37 and 54 of the lower row. The final view of the lifted bowl alone would miss the disturbance."
      ko: "아래 줄의 37번과 54번에서 접시를 비교해 보자. 들어 올린 그릇만 마지막에 보면 접시가 기운 순간을 놓친다."
    locator: "Fig. 8 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.22178v2#page=16
  - image: /paper/p/2612.22178/images/figure-6.png
    alt:
      en: "Piper stores a strawberry, moves a plate onto a cabinet and places a pear on the plate across eight stages."
      ko: "Piper가 딸기를 넣고 접시를 수납장 위로 옮긴 뒤 배를 접시에 놓는 여덟 단계의 실행 모습이다."
    caption:
      en: "Read the red skill names against the purple completion checks. The bar chart counts complete runs. The authors filmed these frames with a separate camera for display."
      ko: "빨간색 skill 이름과 보라색 완료 조건을 짝지어 보자. 막대는 전 과정을 마친 비율이다. 그림의 영상은 저자들이 별도 카메라로 촬영했다."
    locator: "Fig. 6 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.22178v2#page=12
---

## At a Glance

- **Problem.** A robot can lift a bowl and still tip the plate beside it. A record of task completion alone gives little guidance about which movements to imitate.
- **Contribution.** Emerge-Harness introduces Skill4Harness, a robot-use agent that can call and retrain a particular manipulation skill.
- **Novelty.** One skill label links a span of demonstration frames to a low-rank adapter, an execution request and the rollout segments eligible to update that adapter.
- **Evidence.** On LIBERO-Plus, average success rose from 85.6% with a shared policy to 89.3% with seven experts and 93.5% after two rounds of rollout training.
- **Limitation.** On a physical Piper arm, the experts finished 96 of 100 eight-stage trials versus 87 for π0.5. The experts also received extra training steps.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Which frames teach the robot to pick up a pot?

A robot turns on a stove, picks up a moka pot and puts it on the burner. An agent can name those three operations even if its vision-language-action policy (VLA) has only seen a single instruction covering the entire demonstration. Suppose the robot reaches the stove knob reliably but struggles to approach the pot. Where should the training example for Pick begin? The authors give two answers for the very same recording. [§1](https://arxiv.org/pdf/2612.22178v2#page=2) · [Fig. 3](https://arxiv.org/pdf/2612.22178v2#page=5)

For LIBERO, the annotator Qwen 3.8 Max sees the external and wrist videos side by side, sampled at 10 frames per second from a 20 fps export. It gets the task, examples and a summary of gripper events. A change in the gripper command opens a search window extending 20 source frames in either direction. The annotator checks the images for final alignment above the pot, then for the first visible lift in which the pot follows the closed gripper. The resulting Pick spans frames **161 through 213**. The annotator returns original frame numbers, a short instruction, a skill label, the evidence and a flag for uncertain cases. People check flagged cases and a random sample after automated checks on names, bounds and overlap. [§2.1](https://arxiv.org/pdf/2612.22178v2#page=5)

The stove knob has already stopped turning at frame 113. If Pick training started at 161, it would omit the 47 intervening frames in which the arm can approach the pot. In a sequential LIBERO demonstration each skill inherits the gap after its predecessor. Turn expands from 77–113 to 1–113, Pick to **114–213**, and Place from 214–264 to 214–272, the end of the recording. This gives the next expert examples of the states it may actually encounter at handoff. [Interval extension, p. 6](https://arxiv.org/pdf/2612.22178v2#page=6)

{% assign intervals = page.figures[1] %}
{% include paper-figure.html figure=intervals lang="en" %}

At each retained step, the input consists of images, robot state and the local instruction naming the object and operation. The label Pick selects which expert learns from the example. The network receives the instruction as its language input, while the original task survives as metadata. A training target contains a chunk of future actions starting at the current step. Every target index past the end of the skill takes the last action in that skill. Applying this rule to frame 211 with the LIBERO horizon of ten gives actions 211 and 212 followed by eight copies of action 213. Action 214 belongs to Place. [§2, pp. 3–4](https://arxiv.org/pdf/2612.22178v2#page=4)

The authors pool 4,650 segments from 2,000 LIBERO episodes across 40 tasks. Pick and Place account for 2,150 and 2,100 segments respectively. The others teach Push, Insert, Open, Close and Turn. Stage I jointly fine-tunes one dense VLA for 20,000 steps on this pool. Stage II freezes that model and trains a separate low-rank adaptation (LoRA) module for each skill, with rank and scaling parameter α both 32. The modules modify the attention and feed-forward layers of the action expert. Each gets 5,000 steps with AdamW and the original VLA objective on valid action channels. [Fig. 2](https://arxiv.org/pdf/2612.22178v2#page=4) · [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9)

### What happens when an agent requests Pick?

GPT-6.1 Sol reads the overall goal, images, robot state and prior outcomes. Its request gives a skill ID, a local instruction such as picking up the bowl beside the plate, and a maximum number of control steps. The harness is the software that checks the ID, selects the corresponding adapter and sends the resulting actions to the robot driver. On LIBERO the expert predicts ten seven-dimensional Cartesian actions. For the state input, [§5.2](https://arxiv.org/pdf/2612.22178v2#page=10) reports seven dimensions for LIBERO, while [Fig. 4](https://arxiv.org/pdf/2612.22178v2#page=7) labels the generic interface 8D / 14D. The paper leaves that discrepancy unresolved.

The driver executes actions, refreshes the observations and can query the same expert again within the step limit. The ID and instruction stay fixed during the invocation. Afterward the system checks the new observation against the completion criterion. Progress on an unfinished grasp can justify another invocation. Completion, failure or a change of skill returns the decision to the agent, which can advance the plan or try a recovery. The paper leaves the number of actions executed before each new query unspecified. [§3, pp. 6–7](https://arxiv.org/pdf/2612.22178v2#page=6)

This division of labor helps locate the learned part. [InteractVLA shows its agent the projected motion of a frozen policy](/paper/p/2611.22584/) so the agent can refine a target pose. [RoboWeave learns which controller to choose at a boundary](/paper/p/2612.38929/) while keeping the motor skills fixed. Here the next training round can change how the Pick expert moves the gripper.

### Both bowls rose. Which grasp should the robot repeat?

At each control step the driver saves the observation and the action it actually executed, together with the instruction, action source and invocation record. Aligning the gripper in one call and lifting in another can form one training candidate when both serve the same grasp. Carrying the bowl to its destination and releasing it starts a separate Place candidate. The collector excludes candidates longer than 100 executed steps, severe occlusions, mismatched labels and ambiguous mixtures of skills. [§4](https://arxiv.org/pdf/2612.22178v2#page=8) · [§6.1](https://arxiv.org/pdf/2612.22178v2#page=15)

Outside the control loop, GPT-6.1 Sol reviews sampled initial, intermediate and final frames alongside the local instruction and execution record. In the upper example of Fig. 8, one VLA call spans 60 frames. The robot lifts the black bowl between the plate and the ramekin in one continuous motion, leaving both neighbors in place. That segment passes. The lower example spans two calls and 90 frames. The bowl beside the plate also ends up in the air. Around frame 54 the adjacent plate tips and shifts, so the reviewer rejects the entire Pick segment. The stated reason is the disturbance. Brief alignment and multiple calls are permissible. [§6.2](https://arxiv.org/pdf/2612.22178v2#page=15) · [Fig. 8](https://arxiv.org/pdf/2612.22178v2#page=16)

{% assign review = page.figures[2] %}
{% include paper-figure.html figure=review lang="en" %}

The reviewer makes a training decision after execution. It sends no command to straighten the plate. The accepted lift becomes action chunks under the same boundary rule as the original demonstrations. The authors add them to the Pick dataset, retain earlier accepted samples and continue training from the current Pick adapter with the backbone frozen. The next request can use the updated expert through the same interface. [§6.3](https://arxiv.org/pdf/2612.22178v2#page=16)

## Operating Conditions

### What did the extra rollout data change?

LIBERO-Plus tests seven kinds of perturbation. The authors run at least 100 simulated rollouts per dimension and give each dimension equal weight in the overall success rate. The table below follows the same seven skills across [Table 3](https://arxiv.org/pdf/2612.22178v2#page=12) and [Table 6](https://arxiv.org/pdf/2612.22178v2#page=17). The unadapted experts appear in both tables. [Evaluation protocol](https://arxiv.org/pdf/2612.22178v2#page=9)

| Success rate (%) | Shared dense | Skill LoRA | Round 1 | Round 2 |
| --- | ---: | ---: | ---: | ---: |
| Robot initial state | 93.3 | 92.5 | 90.0 | 94.5 |
| Language | 87.6 | 96.0 | 94.2 | 94.5 |
| Object layout | 81.9 | 85.9 | 93.8 | 93.5 |
| Background | 91.4 | 92.9 | 96.6 | 96.4 |
| Sensor noise | 81.9 | 87.7 | 90.9 | 94.5 |
| Camera viewpoint | 67.6 | 73.6 | 86.6 | 83.6 |
| Lighting | 95.2 | 96.3 | 95.6 | 97.3 |
| **Mean** | **85.6** | **89.3** | **92.5** | **93.5** |

The first two columns start from the same dense checkpoint and use demonstration data alone. Specializing the experts adds 3.7 percentage points on average. Language gains 8.4 points while initial robot state loses 0.8. This comparison covers all of Stage II, including its extra optimization. It leaves open how a shared model would perform with the same additional steps. [§5.3.2](https://arxiv.org/pdf/2612.22178v2#page=11)

Each subsequent round collects 700 rollouts, identifies over 3,000 candidate intervals and accepts 1,800. Pooled across rounds, 65.3% of Pick candidates qualify, compared with 81.2% for Push and 20.0% for Turn. These percentages describe the selection of training examples. A skill with a high acceptance rate could still fail often on the benchmark. [Table 7](https://arxiv.org/pdf/2612.22178v2#page=17)

Round 1 gains 13.0 points on camera viewpoint and 7.9 on layout. In the second round the mean rose by 1.0 percentage point while camera success fell from 86.6% to 83.6%. Initial state and sensor noise gained 4.5 and 3.6 points respectively in that round. The cumulative mean gain from rollout training is 4.2 points. A separate comparison with five experts narrows the gap between configurations from 87.6% versus 89.3% before augmentation to 92.3% versus 92.5% afterward. [Fig. 5](https://arxiv.org/pdf/2612.22178v2#page=11) · [§6.4](https://arxiv.org/pdf/2612.22178v2#page=16)

### How well did the system perform on the other benchmarks?

On original LIBERO the authors average ten rollouts per task in each of three runs, weighting four suites equally. Before rollout adaptation Skill4Harness reaches 97.0%, below the 98.8% reported for EMERGE-Policy. The adapted row leaves this column blank, so retention on the original tasks remains unknown. For agent evaluations the authors extend the permitted episode length while keeping the benchmark goals and scoring rules. The leaderboard entries need not have identical step budgets. [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9) · [Table 1](https://arxiv.org/pdf/2612.22178v2#page=10)

RoboDojo adds a second arm. Across 3,500 demonstrations of 35 tasks, the authors label 28,436 segments. The policy always sees an external view, two wrist views and the full 14-dimensional state. It outputs 32 steps of 14-dimensional actions. On a left-arm segment only the first seven channels contribute to the loss, on a right-arm segment only the last seven, and on a joint operation all fourteen. Two simultaneous segments can coexist when their masks select disjoint arms. This preserves the context of the other hand during learning. [§2](https://arxiv.org/pdf/2612.22178v2#page=4) · [§5.2](https://arxiv.org/pdf/2612.22178v2#page=10)

| RoboDojo simulation | Comparator | Skill4Harness | Measurement |
| --- | --- | --- | --- |
| Five capability dimensions | EMERGE-Policy, 20.46 score and 13.54% success | 32.03 score and 28.68% success | Five episodes per task for Skill4Harness, dimension averages in [Table 2](https://arxiv.org/pdf/2612.22178v2#page=11) |
| Matched subtasks | GPT-6 Astra, 12.4 calls and 2.13 minutes | 4.6 calls and 0.57 minutes | Mean calls and cumulative API wait over 20 executions per row in [Table 5](https://arxiv.org/pdf/2612.22178v2#page=15) |

Precision reaches 37.50% success and Long-Horizon reaches 20.83%. The timing comparison asks how much time the agent spends waiting for responses. [The earlier Astra study shows the agent choosing individual gripper targets](/paper/p/2609.24170/). Delegating the motion to a VLA here reduces the number of calls on selected subtasks. Measuring the time saved on a whole physical trial would also require timing the movements and local inference. [§5.5](https://arxiv.org/pdf/2612.22178v2#page=14)

### What counts as a complete trial on the robot?

On a single Piper arm the first four stages open the top drawer, pick up a strawberry, place it inside and close the drawer. The arm then picks up a pink plate and sets it on the cabinet before picking up a pear and placing it on that plate. Each Pick needs a visible lift. Each Place needs the object secure at its destination. All eight stages must succeed in order without human help. The experimenters reset the scene by hand between trials. [Fig. 6](https://arxiv.org/pdf/2612.22178v2#page=12) · [§5.4.1](https://arxiv.org/pdf/2612.22178v2#page=13)

{% assign piper = page.figures[3] %}
{% include paper-figure.html figure=piper lang="en" %}

Both policies start from the same π0.5 checkpoint and use external and wrist images and a seven-dimensional robot state to predict 50 absolute joint-position commands, each with seven components. Neither policy sees the separate camera used for Fig. 6. The baseline trains on 100 complete demonstrations totaling 132,053 frames. Skill4Harness divides those recordings into 800 locally instructed segments. Each model gets 10,000 dense updates. Open, Pick, Place and Close then receive another 1,500, 2,000, 2,000 and 1,000 adapter updates respectively. [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9) · [§5.4.1](https://arxiv.org/pdf/2612.22178v2#page=13)

| Physical task | Task-level π0.5 | Skill4Harness | Absolute gain |
| --- | ---: | ---: | ---: |
| [Eight stages on Piper](https://arxiv.org/pdf/2612.22178v2#page=13) | 87/100 | 96/100 | 9 percentage points |
| [Two tubes in order](https://arxiv.org/pdf/2612.22178v2#page=14) | 38/50 | 41/50 | 6 percentage points |

In the second task the robot must pick up and insert each tube in sequence without intervention. Fifty demonstrations yield 100 Pick and 100 Insert segments. Both methods train for 5,000 dense steps, followed by 2,000 additional steps per expert for Skill4Harness. The three extra completions therefore measure the full system change, including training time, local instructions and agent decisions. [Fig. 7](https://arxiv.org/pdf/2612.22178v2#page=13) · [§5.4.2](https://arxiv.org/pdf/2612.22178v2#page=14)

The authors also keep the eight-stage checkpoint fixed and test 50 trials apiece under changed lighting, moved objects and a temporary interruption during an active skill. The robot resumes from its current state after the pause. Success is 94%, 90% and 90% respectively. [Table 4](https://arxiv.org/pdf/2612.22178v2#page=14) reports these tests for Skill4Harness alone.

## Further Analysis

I would keep the intermediate frames with the skill ID so that I could exclude the grasp that tipped a plate while retaining another useful operation from the same rollout.

**Limitation (authors).** The system covers a predefined set of skills. [§8](https://arxiv.org/pdf/2612.22178v2#page=18)

**Proposed check.** Starting from the same Pick adapter and candidate pool, compare review of final frames alone with review of frames sampled throughout the grasp, matching the number of accepted examples and training steps. On fresh layouts, count both successful lifts and disturbances to nearby objects.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그릇을 들어 올리면서 옆 접시를 기울일 수도 있다. 과제를 끝냈다는 기록만으로는 로봇이 어떤 동작을 따라 배워야 할지 판단하기 어렵다.
- **기여.** Emerge-Harness 논문은 agent가 특정 조작 skill을 골라 호출하고 해당 skill의 policy를 다시 학습할 수 있는 Skill4Harness를 제안한다.
- **Novelty.** 하나의 skill label로 시연의 프레임 구간, 학습할 LoRA adapter, 실행 요청, 그 adapter를 갱신할 rollout 구간을 연결한다.
- **검증.** LIBERO-Plus의 평균 success rate는 공통 policy에서 85.6%, expert 일곱 개를 나눠 학습한 뒤 89.3%, rollout을 두 차례 추가 학습한 뒤 93.5%였다.
- **한계.** Piper 실물 로봇이 여덟 단계를 모두 마친 횟수는 100회 중 π0.5가 87회, Skill4Harness가 96회였다. 후자에는 expert별 추가 학습도 들어간다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 모카포트를 집는 법은 몇 번 프레임부터 가르칠까?

로봇이 스토브를 켜고 모카포트를 집어 화구에 올린다. Vision-language-action policy(VLA)가 이 시연을 처음부터 끝까지 하나의 지시로 배웠어도 상위 agent는 세 동작에 각각 이름을 붙일 수 있다. 이제 로봇이 스토브 손잡이까지는 잘 찾아가는데 모카포트로 다가가는 데 서툴다고 하자. Pick을 다시 가르치려면 시연의 어느 부분부터 보여 줘야 할까? 저자들은 같은 녹화본에서 동작의 시작점과 학습의 시작점을 따로 찾는다. [§1](https://arxiv.org/pdf/2612.22178v2#page=2) · [Fig. 3](https://arxiv.org/pdf/2612.22178v2#page=5)

LIBERO에서 구간을 표시하는 Qwen 3.8 Max는 외부 카메라와 손목 카메라 영상을 나란히 본다. 20 fps로 내보낸 영상에서 초당 10장을 뽑고 과제 지시, 예시, gripper 동작 기록을 함께 제공한다. Gripper 명령이 바뀌면 그 시점의 앞뒤로 원본 20프레임씩 살핀다. 닫기 직전 모카포트 위에서 마지막 정렬을 마친 순간부터, 모카포트가 들려 닫힌 gripper를 처음 따라 움직인 순간까지가 Pick이다. 이 기준으로 정한 구간은 **161–213번**이다. 모델은 원본 프레임 번호에 짧은 지시, skill label, 판정 근거, 추가 검토 필요 여부를 붙인다. 물체 이름과 구간 범위, 중복을 자동 점검한 뒤 사람이 추가 검토가 필요하다고 표시한 사례와 무작위 표본을 확인한다. [§2.1](https://arxiv.org/pdf/2612.22178v2#page=5)

스토브 손잡이는 이미 113번에서 회전을 멈췄다. 161번부터 가르치면 팔이 모카포트로 접근할 수 있는 그 사이 47프레임이 빠진다. 저자들은 LIBERO의 순차 시연에서 앞 동작이 끝난 다음 프레임부터 뒤 동작에 배정한다. Turn은 77–113번에서 1–113번으로, Pick은 **114–213번**으로 넓힌다. 마지막 Place는 214–264번에서 영상이 끝나는 272번까지 늘린다. 그래야 앞 expert에게 제어를 넘겨받을 때 마주칠 수 있는 상태도 다음 expert가 배울 수 있다. [구간 확장 규칙, p. 6](https://arxiv.org/pdf/2612.22178v2#page=6)

{% assign intervals = page.figures[1] %}
{% include paper-figure.html figure=intervals lang="ko" %}

구간 안의 각 시점에서 입력은 영상과 로봇 상태, 물체와 동작을 지정한 짧은 지시다. Pick이라는 label은 이 예시로 학습할 expert를 고르는 데 쓰인다. 네트워크에는 해당 동작의 지시를 언어 입력으로 주고 과제 전체 지시는 메타데이터로 남긴다. 학습 target은 현재 시점부터 이어지는 여러 action을 묶은 action chunk다. 구간 끝을 넘어가는 칸은 그 구간의 마지막 action으로 채운다. 예를 들어 LIBERO의 길이 10인 chunk를 211번에서 시작하면 211번과 212번 action 뒤에 213번 action이 여덟 번 들어간다. 214번부터 모카포트를 옮기는 동작은 Place가 배운다. [§2, pp. 3–4](https://arxiv.org/pdf/2612.22178v2#page=4)

LIBERO 40개 과제의 시연 2,000개를 나누면 4,650구간이 나온다. Pick 2,150개와 Place 2,100개가 대부분이고 나머지는 Push, Insert, Open, Close, Turn이다. Stage I에서는 모든 구간을 모아 하나의 dense VLA를 20,000스텝 fine-tuning한다. Stage II에서는 이 모델을 고정하고 skill마다 별도의 low-rank adaptation(LoRA) 모듈을 학습한다. Action expert 안의 attention과 feed-forward layer에 붙이는 모듈로 rank와 스케일 계수 α는 모두 32다. 각 모듈은 AdamW로 5,000스텝씩 학습하며 유효한 action 채널에 기존 VLA의 loss를 적용한다. [Fig. 2](https://arxiv.org/pdf/2612.22178v2#page=4) · [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9)

### Agent가 Pick을 요청하면 누가 어디까지 움직일까?

GPT-6.1 Sol은 과제의 목표, 영상, 로봇 상태, 앞선 실행 결과를 읽는다. 요청에는 skill ID, 접시 옆 그릇을 집으라는 식의 구체적인 지시, 이번 호출에서 허용할 최대 제어 스텝 수를 담는다. Harness는 이 ID가 등록돼 있는지 확인해 해당 adapter를 선택하고, expert가 예측한 action을 로봇 driver에 전달하는 소프트웨어다. LIBERO에서 expert는 7차원 Cartesian action 열 개를 한 번에 예측한다. 상태 입력의 경우 [§5.2](https://arxiv.org/pdf/2612.22178v2#page=10)는 LIBERO에서 7차원으로 보고하지만 [Fig. 4](https://arxiv.org/pdf/2612.22178v2#page=7)의 공통 인터페이스에는 8D / 14D로 적혀 있다. 논문은 이 차이를 설명하지 않는다.

Driver는 action을 실행하고 관측을 갱신한다. 스텝 한도 안에서 같은 expert에게 다시 예측을 요청할 수 있다. 한 번의 호출이 이어지는 동안 skill ID와 지시는 유지된다. 호출이 끝나면 새 관측이 완료 조건을 충족하는지 확인한다. 아직 그릇을 들지 못했어도 동작이 진전되고 있다면 같은 지시로 다시 호출할 수 있다. 완료했거나 실패했거나 다른 skill이 필요해지면 agent가 다음 단계로 넘어갈지 복구를 시도할지 결정한다. 다음 예측 전에 chunk에서 몇 개의 action을 실행하는지는 명시돼 있지 않다. [§3, pp. 6–7](https://arxiv.org/pdf/2612.22178v2#page=6)

관련 연구를 함께 보면 학습을 통해 무엇을 바꾸는지 더 선명해진다. [InteractVLA는 고정된 policy가 제안한 움직임을 영상에 투영해 보여 주므로](/paper/p/2611.22584/) agent가 목표 pose를 조정할 수 있다. [RoboWeave는 skill 경계에서 어느 controller를 선택할지 학습하고](/paper/p/2612.38929/) 동작을 만드는 skill은 고정한다. Skill4Harness에서는 다음 학습을 거쳐 Pick expert가 gripper를 움직이는 방식 자체가 바뀔 수 있다.

### 검은 그릇을 두 번 다 들었다. 어떤 동작을 다시 배울까?

Driver는 제어 스텝마다 관측과 실제로 실행한 action을 짝지어 저장한다. 지시, action의 출처, 호출 기록도 남긴다. 한 번은 gripper를 정렬하고 다음 호출에서 그릇을 들어 올렸다면 같은 그릇을 집는 하나의 학습 후보로 묶을 수 있다. 목적지까지 그릇을 옮겨 놓는 동작은 별도의 Place 후보다. 실제 제어가 100스텝을 초과한 구간, 시야가 심하게 가린 구간, label이 맞지 않거나 여러 skill이 섞여 목표가 불분명한 구간은 먼저 걸러 낸다. [§4](https://arxiv.org/pdf/2612.22178v2#page=8) · [§6.1](https://arxiv.org/pdf/2612.22178v2#page=15)

제어가 끝난 뒤 GPT-6.1 Sol은 구간의 시작과 중간, 끝에서 뽑은 프레임을 지시 및 실행 기록과 함께 검토한다. Fig. 8 위쪽 사례는 VLA 호출 한 번에 60프레임이다. 로봇은 접시와 작은 오븐용 그릇 사이에 있는 검은 그릇을 한 동작으로 들어 올렸고 주변 물체는 제자리에 있다. 이 구간은 통과한다. 아래쪽 사례는 두 번 호출해 90프레임이 걸렸다. 이번에도 접시 옆 검은 그릇은 공중에 들려 있다. 54번 프레임 무렵 옆 접시가 기울며 밀려났기 때문에 검토 모델은 이 Pick 구간 전체를 제외한다. 짧게 정렬하거나 여러 번 호출하는 과정은 허용된다. 저자들이 밝힌 탈락 사유는 주변 물체를 움직인 것이다. [§6.2](https://arxiv.org/pdf/2612.22178v2#page=15) · [Fig. 8](https://arxiv.org/pdf/2612.22178v2#page=16)

{% assign review = page.figures[2] %}
{% include paper-figure.html figure=review lang="ko" %}

검토 모델의 역할은 실행 후 학습 데이터를 선별하는 데 그친다. 현장에서 접시를 바로잡으라는 명령을 보내지는 않는다. 채택된 구간에는 원래 시연과 같은 경계 규칙을 적용해 action chunk를 만든다. 이를 Pick 데이터에 더하고 앞선 라운드에서 채택한 표본도 보존한다. 공통 backbone을 고정한 채 현재 Pick adapter부터 이어서 학습하면 다음 호출부터 같은 인터페이스로 갱신된 expert를 쓸 수 있다. [§6.3](https://arxiv.org/pdf/2612.22178v2#page=16)

## 실험 조건과 검증 결과

### Rollout을 추가로 학습한 효과는 얼마일까?

LIBERO-Plus는 일곱 종류의 교란을 시험한다. 저자들은 조건별로 시뮬레이션 rollout을 최소 100회 실행하고 각 조건의 success rate에 같은 가중치를 주어 평균을 낸다. 아래 표는 [Table 3](https://arxiv.org/pdf/2612.22178v2#page=12)과 [Table 6](https://arxiv.org/pdf/2612.22178v2#page=17)에서 같은 일곱 skill이 어떻게 달라졌는지 이어서 보여 준다. Rollout 학습 전 expert의 수치가 두 표에 공통으로 등장한다. [평가 방법, §5.1](https://arxiv.org/pdf/2612.22178v2#page=9)

| Success rate (%) | Shared dense | Skill LoRA | Round 1 | Round 2 |
| --- | ---: | ---: | ---: | ---: |
| 로봇 초기 상태 | 93.3 | 92.5 | 90.0 | 94.5 |
| 언어 지시 | 87.6 | 96.0 | 94.2 | 94.5 |
| 물체 배치 | 81.9 | 85.9 | 93.8 | 93.5 |
| 배경 | 91.4 | 92.9 | 96.6 | 96.4 |
| 센서 노이즈 | 81.9 | 87.7 | 90.9 | 94.5 |
| 카메라 시점 | 67.6 | 73.6 | 86.6 | 83.6 |
| 조명 | 95.2 | 96.3 | 95.6 | 97.3 |
| **평균** | **85.6** | **89.3** | **92.5** | **93.5** |

앞의 두 열은 같은 dense checkpoint에서 출발하고 시연 데이터만 쓴다. Expert를 skill별로 나눠 학습한 뒤 평균은 3.7%p 올랐다. 언어 지시를 바꾸면 8.4%p 올랐고 로봇 초기 상태를 바꾸면 0.8%p 떨어졌다. 이 비교에는 추가 최적화까지 포함한 Stage II 전체가 들어간다. 공통 모델도 같은 스텝 수만큼 더 학습하면 어떤 결과가 나올지는 알 수 없다. [§5.3.2](https://arxiv.org/pdf/2612.22178v2#page=11)

그다음 두 라운드에서는 매번 rollout 700개에서 후보 구간 3,000개 이상을 찾아 1,800개를 학습에 쓴다. 두 라운드를 합쳐 보면 Pick 후보 중 65.3%, Push의 81.2%, Turn의 20.0%가 검토를 통과했다. 이 수치의 분모는 각 skill의 학습 후보 구간 수다. 채택률이 높은 skill도 benchmark에서 과제를 자주 실패할 수 있다. [Table 7](https://arxiv.org/pdf/2612.22178v2#page=17)

첫 라운드에서는 카메라 시점 조건이 13.0%p, 물체 배치 조건이 7.9%p 올랐다. 두 번째 라운드에서 평균은 1.0%p 올랐지만 카메라 시점 조건의 성공률은 86.6%에서 83.6%로 떨어졌다. 같은 라운드에서 로봇 초기 상태와 센서 노이즈 조건은 각각 4.5%p, 3.6%p 올랐다. Rollout 학습 두 번으로 얻은 평균 상승 폭은 총 4.2%p다. 별도로 expert 수를 다섯 개와 일곱 개로 비교하면 추가 학습 전 각각 87.6%와 89.3%였던 평균이 학습 후 92.3%와 92.5%로 가까워진다. [Fig. 5](https://arxiv.org/pdf/2612.22178v2#page=11) · [§6.4](https://arxiv.org/pdf/2612.22178v2#page=16)

### 다른 시뮬레이션 조건에서도 같은 경향이 보일까?

기본 LIBERO에서는 과제마다 rollout 10회씩을 세 번 반복하고 네 개 suite에 같은 가중치를 준다. Rollout 추가 학습 전 Skill4Harness는 97.0%로, 표에 실린 EMERGE-Policy의 98.8%보다 낮다. 추가 학습 후의 해당 칸은 비어 있어 원래 과제의 성능을 유지했는지는 확인할 수 없다. 저자들은 agent를 평가할 때 benchmark의 목표와 채점 규칙은 유지하면서 episode의 최대 허용 스텝 수를 늘렸다. 순위표의 다른 방법에도 똑같은 스텝 한도를 적용했다고 보기는 어렵다. [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9) · [Table 1](https://arxiv.org/pdf/2612.22178v2#page=10)

양팔을 쓰는 RoboDojo에서는 35개 과제의 시연 3,500개를 28,436구간으로 나눴다. Policy 입력은 항상 외부 영상 하나, 손목 영상 둘, 14차원 상태 전체다. 출력은 14차원 action 32스텝이다. 왼팔이 동작하는 구간에서는 앞 일곱 채널에만, 오른팔 구간에서는 뒤 일곱 채널에만 loss를 적용한다. 양팔이 함께 일할 때는 열네 채널을 모두 쓴다. 서로 다른 팔에만 loss를 적용하는 구간끼리는 시간상 겹쳐도 된다. 한 팔을 학습하는 동안 다른 손이 무엇을 하는지도 계속 관찰할 수 있다. [§2](https://arxiv.org/pdf/2612.22178v2#page=4) · [§5.2](https://arxiv.org/pdf/2612.22178v2#page=10)

| RoboDojo 시뮬레이션 | 비교 대상 | Skill4Harness | 측정 방법 |
| --- | --- | --- | --- |
| 다섯 가지 능력 평가 | EMERGE-Policy 20.46점, 성공률 13.54% | 32.03점, 성공률 28.68% | Skill4Harness는 과제당 5회 실행, 평가 축별 평균은 [Table 2](https://arxiv.org/pdf/2612.22178v2#page=11) |
| 동일한 하위 과제 | GPT-6 Astra 12.4회, 2.13분 | 4.6회, 0.57분 | 방법별 20회 실행에서 평균 호출 수와 누적 API 응답 대기 시간 측정, [Table 5](https://arxiv.org/pdf/2612.22178v2#page=15) |

세부 축별 성공률은 Precision에서 37.50%, Long-Horizon에서 20.83%다. 시간 비교에서 측정한 것은 agent가 응답을 기다린 시간이다. [앞선 Astra 연구에서는 agent가 gripper의 목표 위치와 자세를 직접 정한다](/paper/p/2609.24170/). 이 논문에서는 VLA에 동작을 맡기면서 선택한 하위 과제에서 호출 수가 줄었다. 실물 한 회를 마치기까지 얼마나 빨라졌는지 계산하려면 로봇이 움직인 시간과 로컬 inference 시간도 재야 한다. [§5.5](https://arxiv.org/pdf/2612.22178v2#page=14)

### 실물 로봇이 어떤 상태까지 가야 한 번 성공한 걸까?

Piper 단팔 로봇은 위 서랍을 열고, 딸기를 집어, 서랍 안에 넣고, 서랍을 닫는 네 단계를 먼저 수행한다. 이어 분홍 접시를 집어 수납장 위에 놓고, 배를 집어 그 접시에 놓는다. Pick에서는 물체가 들린 것이 보여야 하고 Place에서는 물체가 목적지에 안정적으로 놓여야 한다. 사람의 도움 없이 여덟 단계를 순서대로 모두 성공해야 한 번 완주한 것으로 센다. 다음 시도 전에는 사람이 장면을 초기화한다. [Fig. 6](https://arxiv.org/pdf/2612.22178v2#page=12) · [§5.4.1](https://arxiv.org/pdf/2612.22178v2#page=13)

{% assign piper = page.figures[3] %}
{% include paper-figure.html figure=piper lang="ko" %}

두 policy는 같은 π0.5 checkpoint에서 출발한다. 외부 및 손목 영상과 7차원 로봇 상태를 받아 일곱 성분의 절대 관절 위치 명령을 50스텝씩 예측한다. Fig. 6의 촬영용 카메라는 두 policy 모두 입력으로 쓰지 않았다. Baseline은 132,053프레임 분량의 시연 100개를 통째로 학습한다. Skill4Harness는 같은 시연을 800구간으로 나눠 동작별 지시를 붙인다. 두 모델 모두 dense 학습을 10,000스텝 거친다. 그 뒤 Open, Pick, Place, Close의 adapter는 각각 1,500, 2,000, 2,000, 1,000스텝을 더 학습한다. [§5.1](https://arxiv.org/pdf/2612.22178v2#page=9) · [§5.4.1](https://arxiv.org/pdf/2612.22178v2#page=13)

| 실물 과제 | 과제 전체를 학습한 π0.5 | Skill4Harness | 성공률 차이 |
| --- | ---: | ---: | ---: |
| [Piper 여덟 단계](https://arxiv.org/pdf/2612.22178v2#page=13) | 87/100 | 96/100 | 9%p |
| [시험관 두 개 순차 삽입](https://arxiv.org/pdf/2612.22178v2#page=14) | 38/50 | 41/50 | 6%p |

두 번째 과제는 사람이 개입하지 않은 상태에서 시험관을 하나씩 집어 순서대로 꽂아야 한다. 시연 50개에서 Pick과 Insert를 각각 100구간씩 얻는다. 두 방법 모두 5,000스텝씩 dense 학습을 거치고 Skill4Harness의 두 expert는 각각 2,000스텝을 더 학습한다. 따라서 세 번 더 완주한 결과에는 학습량, 구간별 지시, agent의 판단이 모두 반영돼 있다. [Fig. 7](https://arxiv.org/pdf/2612.22178v2#page=13) · [§5.4.2](https://arxiv.org/pdf/2612.22178v2#page=14)

저자들은 여덟 단계 과제의 checkpoint를 고정하고 조명 변경, 물체 위치 변경, skill 실행 중 일시 정지를 각각 50회씩 시험했다. 일시 정지 뒤에는 그 상태에서 이어서 실행한다. 성공률은 순서대로 94%, 90%, 90%다. [Table 4](https://arxiv.org/pdf/2612.22178v2#page=14)에는 이 조건에서 Skill4Harness의 결과만 실려 있다.

## 추가 분석

필자라면 접시를 기울인 파지 구간은 빼면서 같은 rollout 안의 다른 동작은 학습에 활용할 수 있도록 중간 프레임과 skill ID를 함께 보존하겠다.

**한계(저자).** 현재 시스템이 다루는 skill은 미리 정한 범위로 한정된다. [§8](https://arxiv.org/pdf/2612.22178v2#page=18)

**확인 제안.** 같은 Pick adapter와 후보 구간에서 출발해 마지막 프레임만 검토하는 조건과 동작 전반에서 표본을 뽑아 검토하는 조건의 채택 수와 학습량을 맞춘다. 새 배치에서 그릇을 들어 올린 횟수와 주변 물체를 건드린 횟수를 함께 비교해 보자.
