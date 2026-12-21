---
layout: paper-brief
nav_exclude: true
section: paper
title: "Executable but Not Composable: Diagnosing Compositional Generalization Failures in Vision-Language-Action Models"
description: "In 50 RoboCasa365 trials, removing a completed instruction raised π0.5 placement success from 6% to 96%. Only five then completed all remaining stages."
paper_id: arxiv:2612.30380
permalink: /paper/p/2612.30380/
comment_id: paper-2612.30380
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Zhaoyang Shi", "Xin Zhou", "Xinzhu Dong", "Miao Jin", "Wuxuan Gong", "Chen Wei", "Xiaobo Liu", "Jitong Huo", "Pengbo Wang", "Weiran Xu"]
affiliations: ["ZigLeap Inc.", "Beijing University of Posts and Telecommunications", "Beijing University of Technology"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30380v1
aliases: ["Executable but Not Composable", "RoboCasa365", "π0.5", "SkillMix", "PlanMix", "Stage-CF", "Hierarchical Execution", "compositional generalization"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30380v1
summary: "A movement instruction could keep a simulated gripper closed even after it reached the cabinet. Removing that line raised successful placements from 3 to 48 in the same 50 states, yet only five of the 48 also completed every remaining stage in order."
summary_ko: "수납장에 도착한 뒤에도 이동 지시가 남아 있으면 시뮬레이션 속 gripper가 물체를 놓지 못했다. 같은 50개 상태에서 그 지시를 지우자 Place 성공은 3건에서 48건으로 늘었지만, 그중 남은 단계까지 순서대로 마친 경우는 5건이었다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.method, artifact.evaluation-protocol, goal.generalization, scenario.multi-stage, task.pick-and-place]
featured_tags: [modelname.pi0-5, unseen.unseen-combination, probe.counterfactual-test, system.hierarchical-policy, bench.robocasa365]
conditions:
  - label: "RoboCasa365 v1.0 · 1,939 human demonstrations across 18 pick-and-place categories with stage annotations"
    source: "§2.3 and Appendices A.1–A.3, Tables S1–S3"
    tags: [bench.robocasa365, resourcerole.fine-tuning-source, datasource.simulation-data, datasource.human-demonstrations, dataunit.trajectory, dataunit.frame, annotation.action-label, annotation.language-instruction, split.episode-split, modelname.qwen, family.vlm, frame.camera-frame, frame.robot-base-frame, traincoverage.multi-task-training, stage.training-only]
  - label: "Atomic counterfactual targets · matched command removal and channel masks in the simulator"
    source: "§3.1 and Appendix B.1, Table S5"
    tags: [bench.robocasa365, datasource.simulation-data, collectionmethod.synthetic-generation, annotation.action-label, annotation.language-instruction, probe.counterfactual-test, action.gripper-command, stage.training-only]
  - label: "Levels I–III · TaskOnly, SkillMix and PlanMix with separate instruction and completion tests, including 58 Pick instances"
    source: "§§2.2–3.3, Fig. 3, Tables 2–4 and Appendices A.4–A.6, B.2–B.5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, learning.imitation-learning, evalenv.simulation, bench.robocasa365, task.grasping, morphology.two-finger, modality.language, cameraview.multi-view, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, issue.shortcut-learning, probe.counterfactual-test, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Level IV · held-out three-stage and five-stage Pick plans · 33 and 61 instances"
    source: "§3.4, Table 5 and Appendices A.2, B.4, B.6, Table S9"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, task.grasping, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-combination, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Level IV · Pick-only PlanMix on 217 Place instances with atomic Place supervision"
    source: "§3.4, Table 6 and Appendices B.2, B.4, B.7, Tables S6, S8, S10–S11"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-combination, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation, statistics.paired-trials, repro.seeds]
  - label: "Place-supervised PlanMix and two-stage retention after Pick-only fine-tuning on the same 217 Place instances"
    source: "§4.1, Table 6 and Appendices B.7, C.1, Tables S10–S11"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, exposure.seen, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.controlled-ablation, dataquality.coverage, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials]
  - label: "CounterToCabinet · retrained model with hold constraint · three inputs at 50 restored release boundaries"
    source: "§4.2, Table 7 and Appendix C.2, Table S12"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, audittarget.model-audit, probe.input-perturbation, auditoutcome.failure-mode, issue.prompt-sensitivity, evalcoverage.single-task-evaluation, execution.closed-loop, execution.action-chunking, action.gripper-command, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials, statistics.multiple-seeds, statistics.standard-deviation]
  - label: "CounterToCabinet · Pick-only PlanMix · truncate the plan or change the first post-release target in 100 matched states"
    source: "§4.3, Fig. 4, Table 8 and Appendices C.3–C.4, Eq. S1, Table S13"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.simulation, bench.robocasa365, probe.counterfactual-test, probe.input-perturbation, auditoutcome.sensitivity, issue.prompt-sensitivity, frame.world-frame, frame.robot-base-frame, metric.pose-error, statistics.multiple-seeds, statistics.paired-trials]
  - label: "Stage-CF · matched movement targets before completion and simulated successor targets at completion · 217 Place instances"
    source: "§4.3, Appendices B.7, D.1, D.4, Table S14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, learning.imitation-learning, trainstage.fine-tuning, probe.counterfactual-test, evalenv.simulation, bench.robocasa365, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-combination, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation]
  - label: "Hierarchical Execution · stage decisions and separate low-level skill encoding in a single π0.5 model · 217 Place instances"
    source: "§4.3, Appendices B.7, D.2–D.4, Fig. S1, Eqs. S2–S3, Table S14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.vlm, system.hierarchical-policy, trainstage.fine-tuning, learning.imitation-learning, mechanism.autoregression, objective.next-token-prediction, mechanism.flow-matching, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, action.discrete-skill, action.gripper-command, evalenv.simulation, bench.robocasa365, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-combination, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.30380/images/fig2-evaluation.png
    alt:
      en: "Four RoboCasa365 tests from a single upward movement to placing an object in a pan."
      ko: "위로 이동하는 단일 동작부터 팬에 물체를 놓는 동작까지 나란히 놓은 RoboCasa365의 네 가지 평가."
    caption:
      en: "Read from left to right. First remove the resets between skills, then let the policy decide when to switch, then give it a combination held out during fine-tuning."
      ko: "왼쪽부터 skill 사이의 reset을 없애고, 전환 시점을 policy에 맡긴 뒤, fine-tuning에서 보류한 조합을 지시한다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.30380v1#page=3"
  - image: /paper/p/2612.30380/images/fig4-distance.png
    alt:
      en: "Mean distance from the demonstrated release point rises with the full plan and falls with the shortened plan."
      ko: "전체 plan에서 증가하고 줄인 plan에서 감소하는 시연의 release 지점까지의 평균 거리."
    caption:
      en: "The squares and circles start at the same distance. Keeping instructions after release takes the gripper farther from the release point over 50 control steps in 100 cabinet trials."
      ko: "사각형과 원은 같은 거리에서 출발한다. 수납장 실험 100건에서 release 이후 지시를 남겨 둔 쪽은 50 control step 동안 release 지점에서 더 멀어졌다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.30380v1#page=7"
  - image: /paper/p/2612.30380/images/figs1-execution.png
    alt:
      en: "A high-level VLM advances to stage two and sends the gripper command to a low-level policy."
      ko: "상위 VLM이 두 번째 단계로 넘어가 gripper 열기 지시를 하위 policy에 전달하는 구조."
    caption:
      en: "Only the selected instruction enters the low-level policy alongside the observations. Follow the dashed arrows from execution back to the current stage and the next camera views."
      ko: "하위 policy에는 관측과 함께 선택한 지시 하나만 들어간다. 점선은 실행을 마친 뒤 현재 단계와 다음 카메라 관측이 어떻게 갱신되는지 보여 준다."
    locator: "Fig. S1"
    source: "https://arxiv.org/pdf/2612.30380v1#page=19"
---

## At a Glance

- **Problem.** A robot can move, close its fingers and lift on command, yet fail when given all three instructions together. A single task score leaves the cause unclear.
- **Contribution.** Shi and colleagues separate control of individual skills, execution from a previous skill’s end state, autonomous switching and transfer to a new combination.
- **Novelty.** The authors restore the same simulator state and edit either a completed instruction or a future one. Both edits can change the action the model takes now.
- **Evidence.** On 217 RoboCasa365 Place trials, a π0.5 policy trained on Pick plans scored 9.2%. Supervision around stage boundaries brought this to 35.0%, and hierarchical execution reached 63.1%.
- **Limitation.** The robot starts Place with the object in its grasp. A successful placement can still leave later instructions unfinished.

{% assign levels = page.figures[0] %}{% include paper-figure.html figure=levels lang="en" %}

## Question and Controls

### When does “keep the gripper closed” expire?

Imagine pausing a robot just inside a cabinet. The gripper has carried an object to the right spot and still holds it. One line of the plan told the robot to keep its fingers closed during the move. The next tells it to open them. If the robot stays still, how could we tell whether it can open the gripper here or whether the earlier constraint is still in force?

That conflict arose while the authors were trying to fix the opposite problem. They gave a fine-tuned vision-language-action model (VLA) a movement direction while it was holding something. In 175 of 217 simulated trials, the robot executed at least one opening command even though the instruction never asked for release. Adding an explicit requirement to keep holding during movement and retraining prevented premature release on isolated moves. Now the robot could reach the destination and keep holding when it should let go. [§4.2](https://arxiv.org/pdf/2612.30380v1#page=7)

To examine that moment, the authors sampled 50 of 100 CounterToCabinet demonstrations and restored each one just before its first opening action. They checked the grasp in simulation and reconstructed the gripper controller’s state from the preceding commands. All three branches started with identical camera views and robot state. They used the same retrained model and the same sampling noise at each prediction. This model also differed from the main Pick-only baseline in the scope of its subtask training. The controlled comparison here is between the three inputs to that one model. [Appendix C.2](https://arxiv.org/pdf/2612.30380v1#page=16)

In one full plan, the gripper must stay closed on the way to pixel `[185, 48]`, then open, then make two more moves. The second branch deletes the finished move and keeps everything from opening onward. The third asks only for opening. The policy predicts 50 actions, executes up to five, reads the new views and state and predicts again. Each branch runs for 401 control steps. The first score checks for an executed opening command within eight steps. The two plan branches also earn credit if the object comes to rest inside the cabinet. [Table 7](https://arxiv.org/pdf/2612.30380v1#page=7) · [Appendix C.2](https://arxiv.org/pdf/2612.30380v1#page=16)

| RoboCasa365 · seed 42 · 50 starts per input | Open command by step 8 | Place success |
| --- | ---: | ---: |
| Complete plan | 3/50 | 3/50 |
| Remaining plan | 50/50 | 48/50 |
| Open alone | 50/50 | Unscored |

Removing the completed move let the robot place the object in 48 of 50 trials, but only five of those 48 also reached every subsequent movement target in order. That stricter test requires opening and then coming within 3 cm of each demonstrated endpoint in sequence. Seven trials passed it with the full plan, where only three earned placement credit. Following the prescribed path therefore offers no guarantee that the object ends up in the right place. Across three inference seeds the remaining plan elicited an opening command in 100% of trials, while the fingers actually separated by at least 1 mm within eight steps in 83.3% on average. The command, the physical response and the object’s fate deserve separate scores. [Appendix C.2](https://arxiv.org/pdf/2612.30380v1#page=16) · [Table S12](https://arxiv.org/pdf/2612.30380v1#page=17)

### How does a demonstration become a test of composition?

The study uses 1,939 human demonstrations from 18 pick-and-place categories in the RoboCasa365 v1.0 simulation dataset. Gripper events and changes in motion divide a trajectory into stages. Qwen3.8-27B labels each stage from demonstration frames. Recorded states supply target points, directions and angles. In episode 4 of PickPlaceCounterToCabinet, the robot closes on an apple at frame 57. It moves while rotating the gripper upward by 43 degrees, then carries the apple forward from frame 114 through 146. It opens at frame 147 and starts a new move at 148. Its target `[190, 134]` is the projection of the demonstrated endpoint into the 256 × 256 left camera image, measured from the upper left. [Table S2](https://arxiv.org/pdf/2612.30380v1#page=11) · [Appendix A.3](https://arxiv.org/pdf/2612.30380v1#page=12)

The same episode can teach the whole task, the goal of placing the apple, one atomic skill such as opening, or a plan listing the ordered stages of Place. The policy sees three camera images, robot state and language. The authors describe a gripper with two finger joints and use simulator contact checks for scoring. They specify no tactile input or exact arm model. Each π0.5 prediction covers 50 steps with 32 values per step, of which RoboCasa365 uses the first 12. Training and evaluation use separate episodes. [§2.3](https://arxiv.org/pdf/2612.30380v1#page=3) · [Appendices A.5–A.6](https://arxiv.org/pdf/2612.30380v1#page=13)

An image of a gripper above an apple can already predict the next expert action. To make language informative, the authors restore a frame, change the instruction and test an alternative action in simulation. They also run a matched branch with the candidate command removed from the relevant channels. They keep a sample only if the command contributes to the requested effect. A mask confines training to the verified channels and steps, such as eight steps on the gripper channel for opening. CF=22 means 22 such counterfactual examples in a batch of 256. For SkillMix, which includes atomic instructions but no plans, this raises move-to-point instruction following from 1.0% to 88.0%. That test requires over 1 cm of movement with directional cosine above 0.7 within eight steps. The gripper may still be far from the target. [Fig. 3](https://arxiv.org/pdf/2612.30380v1#page=4) · [Table S4](https://arxiv.org/pdf/2612.30380v1#page=12) · [Appendix B.1](https://arxiv.org/pdf/2612.30380v1#page=13)

## Findings

### What changes when the robot decides when to switch?

Levels I through III use the same 58 Pick instances. At Level I, each skill starts from its own expert state. The two moves have endpoint tolerances of 3 and 5 cm, and the finger joint positions must indicate closure after ten steps. At Level II, the robot carries its actual state forward. A scheduler switches to closing once the gripper is as close to the object center as it was when the demonstrator began closing. If it takes more than 200 steps, the trial fails. A switch discards any unused actions in the chunk. In the 31 instances with another move, the scheduler starts that move after one closing step, while still checking closure at step ten. [Appendix A.5](https://arxiv.org/pdf/2612.30380v1#page=12) · [Appendix B.5](https://arxiv.org/pdf/2612.30380v1#page=15)

With its best checkpoint for isolated skills, SkillMix (CF=22) passes every isolated skill on 86.2% of instances and the full scheduled sequence on 65.5%. Among instances that passed the isolated tests, 70.0% also pass in sequence. That conditional rate counts the intersection of the two sets. It cannot be recovered by dividing 65.5 by 86.2. The first movement criterion also changes, so this comparison leaves room for both state differences and the scoring rule to matter. [Table 3 and Eq. 1](https://arxiv.org/pdf/2612.30380v1#page=5)

At Level III, the entire instruction stays fixed. Success requires stable finger contact and an object at least 5 cm above its initial height at the end. With a goal alone, SkillMix (CF=22) scores 65.5%. Spelling out the steps drops success to 5.2%. PlanMix (CF=22) replaces 43 natural atomic examples per batch with plans and reaches 81.0% on the plan input. Table 4 selects the best checkpoint separately for each input mode. The 5.2% therefore describes a policy trained without plans on a familiar Pick task. [Table 4](https://arxiv.org/pdf/2612.30380v1#page=5) · [Tables S6–S7](https://arxiv.org/pdf/2612.30380v1#page=14)

Level IV first changes the order within Pick. Rotating during approach instead of during the lift gives a held-out three-stage structure. PlanMix (CF=22) still succeeds on 75.8% of 33 cases. The harder test reserves all Place plans and Place subtask instructions while retaining their atomic skills. This Pick-only model gets the complete Place plan at test time. Each trial starts with the object already grasped and allows up to 600 steps to command opening, release the object and leave it fully inside the target with stable support. [Table 5](https://arxiv.org/pdf/2612.30380v1#page=6) · [Appendix B.7](https://arxiv.org/pdf/2612.30380v1#page=15) · [Table S9](https://arxiv.org/pdf/2612.30380v1#page=16)

### Can a later instruction move the arm now?

On 100 CounterToCabinet trials the authors cut the plan immediately after opening. Both versions start 31.29 cm on average from the demonstrated release position. After 50 control steps, the mean distance has fallen to 16.76 cm with the shorter plan and risen to 46.11 cm with the full plan. These are distances in the simulated world, measured to the gripper position when the expert began to open. [Fig. 4](https://arxiv.org/pdf/2612.30380v1#page=7) · [Table S13](https://arxiv.org/pdf/2612.30380v1#page=17)

{% assign distance = page.figures[1] %}{% include paper-figure.html figure=distance lang="en" %}

Cutting text changes plan length. A more targeted test changes only the first movement after release. For 78 cases the authors shift a 3D target left or right and project it back into the camera. One target at `[187, 119]` becomes `[144, 123]` or `[228, 115]`. In 22 others they change a direction word. The original, left and right branches share the initial observations, controller state and sampling noise. Each executes just five actions from its first prediction. In every demonstration the edited move begins later. [Appendix C.4](https://arxiv.org/pdf/2612.30380v1#page=17)

The authors subtract the left branch’s displacement from the right branch’s and project the result onto the intervention axis. The mean difference grows from 2.38 mm at step one to 21.47 mm at step five. All 100 cases shift in the direction of the edit after averaging three seeds per case. The individual seeds give 98, 100 and 99 positive cases. This isolates an early directional effect. Establishing how often it causes a failed placement would require following those edited branches to release. [Table 8](https://arxiv.org/pdf/2612.30380v1#page=8) · [Eq. S1](https://arxiv.org/pdf/2612.30380v1#page=17) · [Seed results](https://arxiv.org/pdf/2612.30380v1#page=18)

### Two ways to teach the boundary

**Stage-CF** changes the target actions as a movement ends. In a CabinetToCounter demonstration, one alternative plan asks the robot to hold next and another asks it to move to a nearby point. At frame 140 both teach the same ten remaining expert actions. At frame 150 the input still contains the completed move, but the targets now diverge into ten simulated steps of holding or nineteen of moving. Only the current skill’s valid steps and channels contribute to the action loss. This gives the model experience with alternative continuations of Place movements while withholding the original opening instruction from those examples. [Appendix D.1](https://arxiv.org/pdf/2612.30380v1#page=18)

**Hierarchical Execution (HE)** makes the switch explicit within one π0.5. A high-level vision-language model reads the numbered plan, current stage, images and robot state. It chooses whether to continue or advance and emits the selected stage number and wording. A controller checks both against the plan, allows only the next stage on advance and requires an executed gripper command before leaving an opening or closing stage. An invalid decision ends the trial. The final stage can return `END`. A second pass through the shared encoder and language model gives the Action Expert only the chosen instruction and the observations. Once execution is confirmed, the controller updates the stage and queries again with fresh observations. [Appendix D.2](https://arxiv.org/pdf/2612.30380v1#page=18)

{% assign hierarchy = page.figures[2] %}{% include paper-figure.html figure=hierarchy lang="en" %}

In a training example the first movement spans frames 0 through 63. At 63 the model learns to continue and has one remaining expert action. At 64 it learns to advance to closing, with action loss masked. The objective adds token cross-entropy, 0.1 times a progress loss and a flow-matching action loss that also updates the shared encoder and language model. The progress loss fits the elapsed fraction of a stage and penalizes too little increase between frames. At inference, the generated decision and instruction drive the switch. [Appendix D.3, Eqs. S2–S3](https://arxiv.org/pdf/2612.30380v1#page=19)

| RoboCasa365 · 217 Place trials across 11 tasks | Training updates | Seed 42 | Three seeds, mean ± SD |
| --- | ---: | ---: | ---: |
| Pick-only PlanMix | 25k | 20/217 (9.2%) | 7.83 ± 1.38% |
| Stage-CF | 5k | 76/217 (35.0%) | 33.64 ± 2.01% |
| HE | 5k | 137/217 (63.1%) | 60.52 ± 3.75% |
| PlanMix with Place plans | 10k | 185/217 (85.3%) | 85.25 ± 0.00% |
| Place and Pick plans, then Pick-only | 15k + 5k | 186/217 (85.7%) | 85.10 ± 0.53% |

[Table 6](https://arxiv.org/pdf/2612.30380v1#page=6) · [Table S11 and Appendix C.1](https://arxiv.org/pdf/2612.30380v1#page=16) · [Table S14 and Appendix D.4](https://arxiv.org/pdf/2612.30380v1#page=20)

Across three matched inference seeds, HE gained 52.69 percentage points over Pick-only on the same 217 starts. The Pick-only model saw 53 Place atomic examples per batch and HE saw 104. The checkpoints also came from different training steps. This comparison measures the effects of the training recipe and hierarchy together. [Table S6](https://arxiv.org/pdf/2612.30380v1#page=14) · [Appendix D.3](https://arxiv.org/pdf/2612.30380v1#page=19)

The authors selected checkpoints using success on the reported evaluation set. At the same 25k checkpoint, Pick-only passed all isolated skills on 82.8% of the 58 Pick cases and executed 75.9% of their plans autonomously, yet succeeded on just 9.2% of the 217 Place cases. CounterToCabinet accounts for 100 trials and favors HE over Stage-CF by 79% to 27% at seed 42. On FridgeDrawerToShelf the order reverses, with 62.5% for HE and 87.5% for Stage-CF in 16 trials. [Appendix B.4](https://arxiv.org/pdf/2612.30380v1#page=14) · [Table S8](https://arxiv.org/pdf/2612.30380v1#page=15) · [Table S14](https://arxiv.org/pdf/2612.30380v1#page=20)

The last row tests retention. After learning both kinds of plans, the model kept most of its Place ability through another 5,000 updates with Pick-only supervision. The paper defines unseen combinations relative to fine-tuning. The authors leave open which compositions the original pretrained model had encountered. [§2.2](https://arxiv.org/pdf/2612.30380v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.30380v1#page=6)

## Further Analysis

The useful diagnostic is to restore the instant before release and record three events separately. Did the policy issue the command, did the fingers respond, and where did the object settle?

**Limitation (my assessment).** The [50-state intervention](https://arxiv.org/pdf/2612.30380v1#page=16) supplies the correct switching instant from a demonstration, leaving open the question of how reliably the policy can find that instant on its own.

**Proposed check.** Replay the same approaches with a fixed low-level policy, compare switching at the demonstrated boundary with a learned switch, and score early release, supported placement and completion of the remaining path separately.

### Related Papers

- [How InSight adds a missing primitive to a π0.5 policy through verified practice](/paper/briefs/insight/)
- [How APE tracks the object and fingers to catch an empty grasp on CounterToCabinet](/paper/p/2612.13848/)
- [How PLAMI lets an external agent inspect a frozen policy’s work and intervene in RoboCasa365](/paper/p/2612.19034/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 이동, gripper 닫기, 들어 올리기를 하나씩 시키면 잘해도 세 지시를 한 번에 받으면 실패할 수 있다. 최종 성공률만으로는 어느 단계에서 문제가 생겼는지 알기 어렵다.
- **기여.** Shi 등은 개별 skill 제어, 직전 동작이 남긴 상태에서의 실행, 자율적인 단계 전환, 새로운 조합으로의 전이를 나누어 평가했다.
- **Novelty.** 시뮬레이터에서 같은 상태를 복원하고 이미 끝난 지시나 아직 차례가 오지 않은 지시를 바꿨다. 두 경우 모두 지금 실행하는 동작이 달라졌다.
- **검증.** RoboCasa365의 Place 217건에서 Pick plan으로 학습한 π0.5의 성공률은 9.2%였다. 단계 경계에 supervision을 추가하면 35.0%, 계층형 실행을 쓰면 63.1%였다.
- **한계.** Place는 로봇이 이미 물체를 잡은 상태에서 시작한다. 물체를 놓는 데 성공해도 그 뒤의 지시가 미완료로 남을 수 있다.

{% assign levels = page.figures[0] %}{% include paper-figure.html figure=levels lang="ko" %}

## 연구 질문과 통제 조건

### “Gripper를 닫아 두라”는 지시는 언제 끝날까?

수납장 안쪽에서 로봇을 잠시 멈춰 보자. 물체는 놓을 자리에 도착했고 gripper는 여전히 물체를 잡고 있다. 앞 문장은 이동하는 동안 손가락을 닫아 두라고 했다. 바로 다음 문장은 손가락을 벌리라고 한다. 로봇이 계속 멈춰 있다면 이 자세에서 gripper를 열 수 있는지, 직전 지시의 제약이 아직 남아 있는지 어떻게 구별할 수 있을까?

연구진이 처음 고치려던 문제는 물체를 너무 일찍 놓는 행동이었다. 물체를 잡고 있는 vision-language-action model(VLA)에 이동 방향만 알려 줬는데도 시뮬레이션 217건 중 175건에서 열기 명령을 한 번 이상 실행했다. 이동 지시에 계속 잡고 있으라는 조건을 명시해 다시 학습하자 단독 이동 중에 물체를 미리 놓는 현상은 사라졌다. 그러자 목적지에 도착해 물체를 놓아야 할 때도 gripper를 닫아 두는 문제가 드러났다. [§4.2](https://arxiv.org/pdf/2612.30380v1#page=7)

연구진은 CounterToCabinet 시연 100건 중 50건을 뽑아 그 순간을 재현했다. 각 시연에서 처음으로 gripper를 열기 직전의 상태를 복원하고, 시뮬레이터에서 파지가 유지되는지 확인한 뒤 직전 명령들로 gripper controller의 내부 상태까지 복원했다. 세 조건의 시작 영상과 로봇 상태를 일치시키고, 매번 같은 sampling noise를 넣어 같은 모델로 action을 예측했다. 이 재학습 모델은 본 실험의 Pick-only 모델과 subtask 학습 범위에도 차이가 있다. 여기서 직접 비교할 수 있는 것은 재학습한 모델 하나에 넣은 세 가지 입력이다. [부록 C.2](https://arxiv.org/pdf/2612.30380v1#page=16)

전체 plan의 한 예를 보면 gripper를 닫은 채 영상 좌표 `[185, 48]`까지 이동하고, gripper를 연 뒤, 두 번 더 이동해야 한다. 두 번째 조건에서는 완료한 이동만 삭제하고 열기부터 끝까지 남긴다. 세 번째 조건에서는 열기만 시킨다. Policy는 action 50개를 예측하고 앞에서 최대 5개를 실행한 뒤 새 영상과 상태를 읽어 다음 묶음을 예측한다. 세 조건 모두 401 control step을 실행한다. 첫 채점 항목은 8 step 안에 열기 명령을 실제로 실행했는지다. 두 가지 plan 조건에서는 물체를 놓아서 수납장 안에 안정적으로 안착시켰는지도 채점한다. [Table 7](https://arxiv.org/pdf/2612.30380v1#page=7) · [부록 C.2](https://arxiv.org/pdf/2612.30380v1#page=16)

| RoboCasa365 · seed 42 · 조건별 50건 | 8 step 이내 열기 명령 | Place 성공 |
| --- | ---: | ---: |
| 전체 plan | 3/50 | 3/50 |
| 남은 plan | 50/50 | 48/50 |
| 열기만 지시 | 50/50 | 평가하지 않음 |

완료한 이동 지시를 지우자 50건 중 48건에서 물체를 놓는 데 성공했지만, 그중 남은 목표 지점을 순서대로 모두 거친 경우는 5건이었다. 이 기준을 통과하려면 gripper를 열고 시연의 후속 이동 종점마다 순서대로 3 cm 안까지 접근해야 한다. 전체 plan을 줬을 때는 이 기준을 7건이 통과했는데 Place 성공은 3건이었다. Gripper가 지시된 경로를 따라가도 물체가 엉뚱한 곳에 남을 수 있다. 남은 plan을 세 가지 inference seed로 실행하면 8 step 안에 열기 명령을 내린 비율은 100%지만 실제로 손가락 간격이 1 mm 이상 늘어난 비율은 평균 83.3%다. 명령, 기구의 반응, 물체의 최종 상태를 각각 확인해야 하는 이유다. [부록 C.2](https://arxiv.org/pdf/2612.30380v1#page=16) · [Table S12](https://arxiv.org/pdf/2612.30380v1#page=17)

### 시연 하나로 어떻게 조합 능력을 평가할까?

연구진은 RoboCasa365 v1.0 시뮬레이션 데이터에서 18개 pick-and-place 범주에 걸친 사람 시연 1,939개를 사용했다. Gripper를 여닫는 시점과 움직임의 변화를 기준으로 trajectory를 나눈 뒤 Qwen3.8-27B에 시연 영상을 보여 주고 단계마다 어떤 동작을 하는지 표시했다. 목표 지점과 방향, 각도는 기록된 상태에서 구했다. PickPlaceCounterToCabinet의 episode 4에서 로봇은 57번 frame에 사과를 잡는다. 이어서 이동과 동시에 gripper를 위로 43도 회전하고, 114번부터 146번까지 사과를 앞으로 옮긴다. 147번에 손가락을 벌리고 148번에 다음 이동을 시작한다. 이때 목표 `[190, 134]`는 시연의 이동 종점을 왼쪽 카메라의 256 × 256 영상에 투영해 왼쪽 위에서부터 잰 좌표다. [Table S2](https://arxiv.org/pdf/2612.30380v1#page=11) · [부록 A.3](https://arxiv.org/pdf/2612.30380v1#page=12)

같은 시연에서 사과를 집어 수납장에 넣는 전체 task, 사과를 놓으라는 subtask, gripper 열기 같은 단일 동작인 atomic skill, Place의 단계를 순서대로 나열한 plan을 모두 만들 수 있다. Policy 입력은 카메라 세 대의 영상, 로봇 상태와 언어 지시다. 논문은 손가락 관절 두 개가 있는 gripper를 설명하고 시뮬레이터의 접촉 정보로 성공을 판정한다. 입력에 촉각 신호는 명시하지 않았고 팔의 정확한 모델명도 밝히지 않았다. π0.5가 한 번에 예측하는 action chunk는 50 step이며 각 step에서 출력하는 32개 값 중 앞의 12개를 RoboCasa365 제어에 쓴다. 학습과 평가에는 서로 다른 episode를 사용한다. [§2.3](https://arxiv.org/pdf/2612.30380v1#page=3) · [부록 A.5–A.6](https://arxiv.org/pdf/2612.30380v1#page=13)

사과 위에 gripper가 보이면 영상만으로도 시연자의 다음 동작을 짐작할 수 있다. 지시에 따라 행동이 달라져야 하는 예를 만들기 위해 연구진은 같은 frame을 복원하고 지시를 바꾼 뒤 시뮬레이션에서 다른 action을 시험했다. 해당 제어 채널에서 후보 명령만 빼고 한 번 더 실행해 명령이 의도한 변화에 기여한 경우만 남겼다. 열기라면 gripper 채널의 8 step처럼 검증한 채널과 시간 구간에만 loss를 적용한다. CF=22는 batch 256개 중 이런 counterfactual 표본이 22개라는 뜻이다. Atomic skill을 학습하지만 plan은 배우지 않는 SkillMix에서 목표 지점을 향하라는 지시를 따른 비율은 1.0%에서 88.0%로 올랐다. 8 step 안에 1 cm 넘게 움직이고 목표 방향과의 cosine similarity가 0.7을 넘으면 통과한다. 이 기준을 만족해도 목표까지 거리가 많이 남을 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.30380v1#page=4) · [Table S4](https://arxiv.org/pdf/2612.30380v1#page=12) · [부록 B.1](https://arxiv.org/pdf/2612.30380v1#page=13)

## 검증 결과

### 로봇이 전환 시점까지 정하면 무엇이 달라질까?

Level I부터 III까지는 같은 Pick 58건을 사용한다. Level I에서는 시연의 각 동작이 시작된 상태로 매번 돌아간다. 첫 이동과 두 번째 이동은 각각 시연 종점에서 3 cm, 5 cm 이내까지 가야 하고, 닫기는 10 step 뒤 손가락 관절 위치로 계산한 간격이 줄어야 한다. Level II에서는 직전 동작을 실제로 끝낸 상태에서 다음 동작을 시작한다. Gripper와 물체 중심 사이의 거리가 시연자가 닫기를 시작한 시점의 거리 이하가 되면 외부 scheduler가 닫기 지시로 전환한다. 200 step 안에 이 조건에 도달하지 못하면 실패다. 전환 시에는 남은 action을 버린다. 뒤에 이동이 하나 더 있는 31건은 닫기 명령을 한 step 실행한 뒤 바로 다음 이동을 시작하고, 닫기 판정은 여전히 닫기 시작 후 10 step에 한다. [부록 A.5](https://arxiv.org/pdf/2612.30380v1#page=12) · [부록 B.5](https://arxiv.org/pdf/2612.30380v1#page=15)

SkillMix(CF=22)에서 단독 실행 성적이 가장 좋은 checkpoint를 고정하면 모든 skill이 개별적으로 성공한 비율은 86.2%, 연속 실행에서 모두 성공한 비율은 65.5%다. 개별 실행에 전부 성공한 사례 중 연속 실행에도 성공한 비율은 70.0%다. 이 조건부 성공률의 분자는 두 평가를 모두 통과한 사례 수다. 전체 연속 성공률 65.5%를 전체 개별 성공률 86.2%로 나눠서는 구할 수 없다. 첫 이동의 판정 기준도 달라져서 앞 단계가 남긴 상태와 채점 방식이 모두 영향을 미칠 여지가 있다. [Table 3, Eq. 1](https://arxiv.org/pdf/2612.30380v1#page=5)

Level III에서는 처음에 받은 지시를 끝까지 유지한다. 종료 시점에 물체가 손가락과 안정적으로 접촉하고 처음보다 5 cm 이상 올라가 있어야 한다. SkillMix(CF=22)는 목표만 주면 65.5%에 성공하지만 단계를 풀어 쓰면 5.2%로 떨어졌다. 매 batch에서 시연의 atomic skill 표본 43개를 plan으로 대체한 PlanMix(CF=22)는 plan 입력에서 81.0%에 성공했다. Table 4는 입력 방식별로 가장 성적이 좋은 checkpoint를 따로 골랐다. 여기서 5.2%는 Pick 자체가 익숙해도 plan을 학습하지 않은 policy에 단계별 지시를 줬을 때의 결과다. [Table 4](https://arxiv.org/pdf/2612.30380v1#page=5) · [Tables S6–S7](https://arxiv.org/pdf/2612.30380v1#page=14)

Level IV에서는 먼저 Pick 내부의 순서를 바꾼다. 들어 올릴 때 하던 회전을 접근할 때 하도록 만든 세 단계 조합을 학습에서 빼도 PlanMix(CF=22)는 33건 중 75.8%에 성공한다. 더 어려운 조건은 Place의 atomic skill은 남겨 두고 Place의 subtask 지시와 plan을 모두 빼는 것이다. 이렇게 학습한 Pick-only 모델에 평가 때는 전체 Place plan을 준다. 로봇은 물체를 이미 잡은 상태에서 시작한다. 최대 600 step 안에 gripper 열기를 명령하고 물체를 놓아서 목표 영역에 완전히 들어간 채 안정적으로 지지되게 해야 한다. [Table 5](https://arxiv.org/pdf/2612.30380v1#page=6) · [부록 B.7](https://arxiv.org/pdf/2612.30380v1#page=15) · [Table S9](https://arxiv.org/pdf/2612.30380v1#page=16)

### 아직 차례가 오지 않은 지시가 지금 팔을 움직일까?

연구진은 CounterToCabinet 100건에서 gripper 열기까지만 남기고 뒤를 잘라 봤다. 시연자가 gripper를 열기 시작한 지점까지의 거리는 두 조건 모두 평균 31.29 cm에서 출발했다. 50 control step을 실행하자 짧은 plan에서는 16.76 cm로 줄었고 전체 plan에서는 46.11 cm로 늘었다. 시뮬레이터의 world frame에서 시연의 release 지점과 실제 end effector 사이의 3차원 거리를 잰 값이다. [Fig. 4](https://arxiv.org/pdf/2612.30380v1#page=7) · [Table S13](https://arxiv.org/pdf/2612.30380v1#page=17)

{% assign distance = page.figures[1] %}{% include paper-figure.html figure=distance lang="ko" %}

문장을 자르면 plan의 길이도 바뀐다. 그래서 이번에는 물체를 놓은 뒤 처음으로 이동하는 지시만 바꿨다. 78건은 3차원 목표를 좌우로 옮겨 카메라에 다시 투영했다. 예를 들어 원래 목표 `[187, 119]`를 왼쪽 `[144, 123]` 또는 오른쪽 `[228, 115]`로 바꾼다. 나머지 22건은 방향을 나타내는 단어만 바꿨다. 원본, 왼쪽, 오른쪽 조건에서 최초 관측과 controller 상태, sampling noise를 맞추고 한 번 예측한 action 중 앞의 5개만 실행했다. 100건 모두 시연에서 수정한 동작이 시작되는 시점은 이 구간보다 뒤였다. [부록 C.4](https://arxiv.org/pdf/2612.30380v1#page=17)

오른쪽 조건의 변위에서 왼쪽 조건의 변위를 뺀 뒤 그 차이를 목표를 옮긴 축에 투영한다. 평균 차이는 첫 step의 2.38 mm에서 다섯 번째 step의 21.47 mm로 커졌다. 사례마다 세 seed의 평균을 내면 100건 모두 수정한 방향으로 차이가 났다. Seed별로 따로 세면 각각 98건, 100건, 99건이다. 이 결과는 이후 지시를 바꾼 방향에 따라 초기 움직임이 달라진다는 근거다. 이 차이가 얼마나 자주 놓기 실패로 이어지는지 알려면 수정한 조건을 물체를 놓을 때까지 실행해 봐야 한다. [Table 8](https://arxiv.org/pdf/2612.30380v1#page=8) · [Eq. S1](https://arxiv.org/pdf/2612.30380v1#page=17) · [Seed별 결과](https://arxiv.org/pdf/2612.30380v1#page=18)

### 단계의 경계를 학습시키는 두 가지 방법

**Stage-CF**는 이동이 끝나는 순간을 기준으로 학습할 action을 바꾼다. CabinetToCounter 시연에서 한 plan은 다음에 자세를 유지하라고 하고, 다른 plan은 가까운 지점으로 이동하라고 한다. 140번 frame에서는 두 plan 모두 현재 이동에 남은 시연 action 10개를 똑같이 학습한다. 150번에는 방금 끝낸 이동 지시가 여전히 입력에 남아 있지만, 정답은 시뮬레이터에서 실행한 자세 유지 10 step과 다른 지점으로의 이동 19 step으로 갈린다. 현재 skill에 유효한 step과 채널에만 action loss를 적용한다. 이 표본에서는 원래의 열기 지시를 제외하면서도 Place의 이동 뒤에 여러 동작이 이어지는 경험을 제공한다. [부록 D.1](https://arxiv.org/pdf/2612.30380v1#page=18)

**Hierarchical Execution(HE)**은 하나의 π0.5 안에서 전환 결정을 명시적으로 내린다. 상위 vision-language model은 번호가 붙은 plan과 현재 단계, 영상, 로봇 상태를 읽는다. 현재 단계를 계속할지 다음으로 넘어갈지 결정하고 실행할 단계 번호와 문장을 생성한다. Controller는 둘 다 원래 plan과 일치하는지 검사한다. 전환할 때는 바로 다음 단계만 허용하고, gripper를 여닫는 단계에서는 해당 명령을 한 번 이상 실행해야 빠져나올 수 있다. 잘못된 결정을 내리면 그 자리에서 실행을 끝낸다. 마지막 단계는 `END`를 반환할 수 있다. 하위 policy는 공유하는 encoder와 언어 모델에 관측과 선택된 지시만 다시 넣어 Action Expert에 전달한다. 동작 실행을 확인하면 controller가 현재 단계를 갱신하고 새 관측을 받아 다시 질의한다. [부록 D.2](https://arxiv.org/pdf/2612.30380v1#page=18)

{% assign hierarchy = page.figures[2] %}{% include paper-figure.html figure=hierarchy lang="ko" %}

학습 예시에서 첫 이동은 0번부터 63번 frame까지다. 63번에는 계속 진행하라고 학습하며 시연 action이 하나 남아 있다. 64번에는 닫기로 넘어가라고 가르치고 action loss는 가린다. 전체 loss는 token cross-entropy, 0.1을 곱한 progress loss, flow matching 기반 action loss의 합이다. Action loss는 공유 encoder와 언어 모델까지 갱신한다. Progress loss는 단계 안에서 경과한 시간의 비율에 예측을 맞추고, 두 frame 사이의 증가량이 너무 작으면 페널티를 준다. 실행 시에는 모델이 생성한 전환 결정과 지시가 다음 단계를 정한다. [부록 D.3, Eqs. S2–S3](https://arxiv.org/pdf/2612.30380v1#page=19)

| RoboCasa365 · 11개 과제의 Place 217건 | 학습 update | Seed 42 | 세 seed 평균 ± 표준편차 |
| --- | ---: | ---: | ---: |
| Pick-only PlanMix | 25k | 20/217 (9.2%) | 7.83 ± 1.38% |
| Stage-CF | 5k | 76/217 (35.0%) | 33.64 ± 2.01% |
| HE | 5k | 137/217 (63.1%) | 60.52 ± 3.75% |
| Place plan도 학습한 PlanMix | 10k | 185/217 (85.3%) | 85.25 ± 0.00% |
| Place와 Pick plan 학습 후 Pick-only | 15k + 5k | 186/217 (85.7%) | 85.10 ± 0.53% |

[Table 6](https://arxiv.org/pdf/2612.30380v1#page=6) · [Table S11과 부록 C.1](https://arxiv.org/pdf/2612.30380v1#page=16) · [Table S14와 부록 D.4](https://arxiv.org/pdf/2612.30380v1#page=20)

같은 시작 상태 217개에서 세 가지 inference seed를 맞춰 비교하면 HE의 성공률은 Pick-only보다 평균 52.69%p 높았다. Batch마다 Place의 atomic skill 표본이 Pick-only에는 53개, HE에는 104개 들어갔다. 평가한 checkpoint의 학습 횟수도 다르다. 따라서 이 비교에는 학습 조건과 계층 구조의 효과가 함께 들어 있다. [Table S6](https://arxiv.org/pdf/2612.30380v1#page=14) · [부록 D.3](https://arxiv.org/pdf/2612.30380v1#page=19)

연구진은 결과를 보고한 평가 세트의 성공률로 checkpoint를 선택했다. Pick-only에서 25k checkpoint 하나로 비교해도 Pick 58건에서 모든 skill을 개별적으로 완수한 비율은 82.8%, plan을 자율 실행한 성공률은 75.9%였지만 Place 217건에서는 9.2%에 그쳤다. 100건을 차지하는 CounterToCabinet에서는 seed 42 기준 HE 79%, Stage-CF 27%였다. FridgeDrawerToShelf 16건에서는 HE 62.5%, Stage-CF 87.5%로 순서가 뒤집힌다. [부록 B.4](https://arxiv.org/pdf/2612.30380v1#page=14) · [Table S8](https://arxiv.org/pdf/2612.30380v1#page=15) · [Table S14](https://arxiv.org/pdf/2612.30380v1#page=20)

마지막 행은 이미 익힌 능력이 유지되는지 보는 실험이다. 두 종류의 plan을 모두 학습한 뒤 Pick-only 조건으로 5,000번 더 갱신해도 Place 실행 능력은 대부분 유지됐다. 이 논문에서 처음 보는 조합은 fine-tuning을 기준으로 정의한다. 기반 모델이 pretraining에서 어떤 조합을 접했는지는 확인되지 않았다. [§2.2](https://arxiv.org/pdf/2612.30380v1#page=3) · [§4.1](https://arxiv.org/pdf/2612.30380v1#page=6)

## 추가 분석

놓기 직전의 상태를 복원하고 세 사건을 따로 기록하는 진단법을 활용할 수 있다. Policy가 명령을 내렸는지, 손가락이 반응했는지, 물체가 어디에 안착했는지를 각각 살핀다.

**한계(필자의 판단).** [50개 상태를 복원한 실험](https://arxiv.org/pdf/2612.30380v1#page=16)에서는 시연이 정확한 전환 시점을 알려 주므로 policy가 그 시점을 스스로 찾아낼 수 있는지는 남은 문제다.

**확인 제안.** 하위 policy와 접근 경로를 고정하고 시연의 경계에서 전환하는 조건과 학습한 모델이 전환하는 조건에서 조기 개방, 안정적인 안착, 남은 경로 완수 비율을 각각 비교해 볼 수 있다.

### 관련 논문

- [InSight가 실행으로 검증한 동작을 π0.5에 추가해 부족한 primitive를 익히는 과정](/paper/briefs/insight/)
- [APE가 CounterToCabinet에서 물체와 손가락을 추적해 빈손으로 끝난 파지를 찾는 방법](/paper/p/2612.13848/)
- [PLAMI가 RoboCasa365에서 외부 에이전트를 통해 고정된 policy의 결과를 확인하고 개입하는 조건](/paper/p/2612.19034/)
