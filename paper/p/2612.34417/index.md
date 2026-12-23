---
layout: paper-brief
nav_exclude: true
section: paper
title: "TreeHarness: Verified Task-Decomposed Search Trees for Experience Retrieval and a Causal Data Engine toward Recursive Self-Improvement"
description: "TreeHarness solved 75.6% of 250 RoboCasa365 cases in unseen kitchens. What changed when the simulator could undo a failed move and success reached 89.6%?"
paper_id: "arxiv:2612.34417"
permalink: /paper/p/2612.34417/
comment_id: "paper-2612.34417"
date: 2026-12-23
published_on: 2026-12-21
language: en
comments: true
authors: ["Jinfan Liu", "Pei Liu", "Shikun Huang", "Yuru Wang", "Wuze Zhang", "Jun Ma", "Kai Qiu", "Hongwei Xie", "Bin Wang", "Guang Chen", "Hangjun Ye", "Zehan Zhang", "Bingbing Ni"]
affiliations: ["Shanghai Jiao Tong University", "The Hong Kong University of Science and Technology (Guangzhou)", "Xiaomi Corporation", "The Hong Kong University of Science and Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.34417v1
aliases: ["TreeHarness"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.34417v1
summary: "TreeHarness checks whether each move undid an earlier success. In unseen simulated kitchens, a frozen Awomo-0.5I solved 62.4% of cases alone, 75.6% with recovery from the current scene and 89.6% when the system could restore checkpoints."
summary_ko: "TreeHarness는 동작을 마칠 때마다 앞서 달성한 목표가 여전히 유지되는지 확인한다. 처음 보는 모의 주방에서 고정한 Awomo-0.5I의 단독 성공률은 62.4%, 현재 상태에서 복구하면 75.6%, checkpoint 복원까지 허용하면 89.6%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, contribution.system, artifact.training-recipe, system.rua, scenario.long-horizon, scenario.multi-stage, goal.success-improvement]
featured_tags: [family.wam, inference.test-time-search, agent.failure-recovery, mechanism.retrieval, bench.robocasa365]
conditions:
  - label: "Qwen3.8-Flash-Next · planning, candidate choice and camera verification"
    source: "Figs. 2–3, 8, §§3.1, 4.1, Appendices A and C, Table 5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, role.verifier, agent.subgoal-planning, agent.replanning, agent.self-verification, agent.tool-use, agent.failure-recovery, modality.language, inference.test-time-search, evalenv.simulation, bench.robocasa365]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.depth, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "Frozen Awomo-0.5I · visual checks without restore, official and agent protocols"
    source: "§§3.1, 4.1–4.3, Figs. 4, 7, Tables 1–2, 5, 7, Appendices A and E"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, adapt.frozen-backbone, trainstage.training-free, role.executor, inference.test-time-search, inference.sampling, agent.failure-recovery, evalenv.simulation, bench.robocasa365, task.grasping, task.pick-and-place, object.articulated-object, action.cartesian-delta, action.gripper-command, modality.language, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Frozen Awomo-0.5I · visual checks with checkpoint restore in both protocols"
    source: "§§4.1–4.3, Fig. 7, Tables 1–2, 5, 7, Appendix A"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, adapt.frozen-backbone, inference.test-time-search, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, execution.closed-loop, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input]
      - [modality.depth, origin.simulated, use.verifier-input]
  - label: "Frozen Xiaomi-Robotics-1 · visual checks with and without restore"
    source: "§§4.1–4.3, Tables 1–2 and Fig. 7"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, inference.test-time-search, evalenv.simulation, bench.robocasa365, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "P tier with restore · simulator predicates and geometry on both policies"
    source: "Dagger rows in Tables 1–2, Fig. 7, Appendix A, pp. 15–16"
    tags: [methodrole.proposed-method, issue.privileged-information, ablation.oracle-state, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, inference.test-time-search, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, signal.contact-binary, use.verifier-input]
  - label: "Awomo-0.5I and Xiaomi-Robotics-1 alone · one episode per cell"
    source: "Tables 1–2, 6, §4.1"
    tags: [methodrole.baseline, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, adapt.frozen-backbone, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RPent and PyRUA-Lean · official settings, live progress from the success check"
    source: "Tables 1–2, 6, §4.1, Appendix A"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.simulation, bench.robocasa365, issue.privileged-information, protocol.closed-loop-rollout, metric.success-rate]
  - label: "HexaShell · published official protocol with task notes from earlier seeds"
    source: "Tables 1, 6, §§4.1–4.2, Appendix A"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "Auriga · published agent protocol with live success predicates"
    source: "Tables 2, 6, §§4.1, 4.3"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, bench.robocasa365, issue.privileged-information, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Awomo-0.5I · earlier goals, backtracking and replanning removed separately with restore"
    source: "§4.6, Table 4"
    tags: [methodrole.ablation, family.wam, evalenv.simulation, bench.robocasa365, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Awomo-0.5I · same-task retrieval into unseen kitchens without restore, 150 cells"
    source: "§§3.2, 4.4, Table 3, Appendix E, pp. 19–20"
    tags: [methodrole.proposed-method, family.wam, adapt.frozen-backbone, mechanism.retrieval, agent.episodic-memory, inference.reranking, inference.test-time-search, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, unseen.unseen-scene, heldfrom.pretraining-holdout, statistics.multiple-seeds, metric.success-rate]
  - label: "Tree reconstruction from recorded RoboCasa365 demonstrations"
    source: "Appendix D, Fig. 9 and Table 8"
    tags: [evalenv.offline-replay, bench.robocasa365, protocol.offline-evaluation, datasource.robot-demonstrations, datasource.simulation-data, dataunit.trajectory, dataquality.coverage, annotation.success-label, cameraview.multi-view]
  - label: "Deficit discovery · failures and verified teachers from restored P-tier checkpoints"
    source: "§3.3, Appendices F and G.1, Tables 9–11"
    tags: [methodrole.proposed-method, family.wam, probe.counterfactual-test, probe.error-analysis, task.button-pressing, task.insertion, evalenv.simulation, bench.robocasa365, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, resourcerole.fine-tuning-source, split.episode-split, alignment.paired]
  - label: "Skill experts · train Awomo-0.5I adapters on selected action chunks and replay"
    source: "Eq. 4, §§G.1–G.2, pp. 23–24"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, backbone.transformer, mechanism.rectified-flow, adapt.frozen-backbone, adapt.lora, learning.supervised-learning, learning.imitation-learning, trainstage.fine-tuning, execution.action-chunking, datasource.simulation-data, modality.language, annotation.action-label, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Release, placement and rotation · paired draws at held-out checkpoints"
    source: "Appendices G.2–G.3, Tables 12–13"
    tags: [methodrole.proposed-method, family.wam, evalenv.simulation, bench.robocasa365, exposure.held-out, unseen.unseen-task, unseen.unseen-layout, heldfrom.fine-tuning-holdout, transfer.cross-task-transfer, transfer.few-shot-adaptation, probe.matched-baseline, ablation.data-matched, ablation.compute-matched, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate]
  - label: "Random and same-skill supervised training · identical optimization and replay"
    source: "§G.2, Tables 12–14"
    tags: [methodrole.baseline, family.wam, trainstage.fine-tuning, adapt.lora, learning.supervised-learning, evalenv.simulation, bench.robocasa365, statistics.paired-trials, metric.success-rate]
  - label: "Experts in search · 250 paired cells, fixed eight slots, two rounds"
    source: "§§G.4–G.5, Tables 14–15"
    tags: [methodrole.proposed-method, family.wam, role.router, inference.test-time-search, adapt.lora, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.34417/images/figure-3.png
    alt:
      en: "Two trees for putting a mug and kettle on a tray, with separate branches for retrieving past attempts and training experts."
      ko: "머그잔과 주전자를 쟁반에 올리는 두 tree와 이전 시도 검색 및 expert 학습에 쓰는 가지."
    caption:
      en: "Follow the dashed red arrows in panel a. Missing the tray sends the search back to the mug placement. Toppling a mug that was already in place breaks an earlier goal. Panels b and c show two uses for the saved attempts."
      ko: "패널 a의 빨간 점선을 따라가면 쟁반을 벗어난 머그잔은 놓기 동작부터 다시 시작하고, 잘 놓여 있던 머그잔을 쓰러뜨리면 앞서 달성한 목표까지 되짚는다. b와 c는 저장한 시도를 다시 쓰는 두 경로다."
    locator: "Fig. 3 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.34417v1#page=2
  - image: /paper/p/2612.34417/images/figure-4.png
    alt:
      en: "Kitchen checkpoints for LoadDishwasher, KettleBoiling and WashLettuce, with rejected candidates marked in red."
      ko: "LoadDishwasher, KettleBoiling, WashLettuce의 checkpoint와 빨간색으로 표시한 후보 기각 횟수."
    caption:
      en: "In the right panel the faucet is running by frame 2. The red 3 counts rejected candidates on the way to that state. The green border in frame 4 marks the accepted result."
      ko: "오른쪽 패널의 두 번째 장면에서 물이 나온다. 빨간 숫자 3은 그 상태에 이르기까지 기각된 후보 수다. 네 번째 장면의 초록 테두리는 최종 결과를 가리킨다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.34417v1#page=6
  - image: /paper/p/2612.34417/images/figure-7.png
    alt:
      en: "Success by elapsed search time for Awomo-0.5I and Xiaomi-Robotics-1 in 250 target-kitchen cases."
      ko: "목표 주방 250개 조건에서 탐색 시간에 따른 Awomo-0.5I와 Xiaomi-Robotics-1의 success rate."
    caption:
      en: "Read up from the same minute on each panel. Blue and orange share camera verification. Orange allows restore. The dashed green curve also gives the search access to simulator state."
      ko: "각 패널에서 같은 시각의 높이를 비교한다. 파란색과 주황색은 모두 카메라로 판정하며 주황색은 복원을 허용한다. 초록 점선은 simulator 내부 정보까지 사용한다."
    locator: "Fig. 7 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.34417v1#page=11
---

## At a Glance

- **Problem.** A robot can put the kettle on the tray and knock over a mug it already placed there. Checking the kettle alone misses the failure.
- **Contribution.** TreeHarness gives a frozen world action model (WAM) a way to check past goals, try another motion and revise the plan.
- **Novelty.** One tree records what must hold. A second records what the robot tried and what changed. Alternative moves from the same saved state can supply training examples for a weak skill.
- **Evidence.** Across 250 RoboCasa365 cases in unseen kitchens, Awomo-0.5I solved 62.4% alone and 75.6% with TreeHarness starting each retry from the current scene.
- **Limitation.** Reaching 89.6% with the same camera checks required the ability to restore simulator checkpoints. The authors tested all policies in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How long does a successful placement stay successful?

In the authors’ illustration, a robot takes a mug from a drawer, stands it on a tray and adds a kettle. A world action model predicts future images along with actions. TreeHarness puts a separate verifier in charge of checking what actually happened to the mug after each move. [Fig. 1](https://arxiv.org/pdf/2612.34417v1#page=1) · [Fig. 3](https://arxiv.org/pdf/2612.34417v1#page=2)

A vision-language model (VLM), Qwen3.8-Flash-Next, writes a **task tree**. Each node carries an instruction and a test. The scope of the test determines how much work to revisit after a failure. [§3.1](https://arxiv.org/pdf/2612.34417v1#page=4)

| Layer | Part of the example | What counts |
| --- | --- | --- |
| Task | Put both objects on the tray | The environment accepts the whole result |
| Subtask | Stand the mug on the tray | It must stay upright there during later work |
| Manipulation | Open the drawer to get the mug | It stays open after the gripper lets go |
| Step | Approach, make contact, act, release | At contact the gripper holds the handle. During the pull the drawer moves out |

The **action tree** records attempts to pass those tests. Its checkpoints pair the current step with the simulator state and the WAM’s memory. Each expansion has eight slots. Four draws from the frozen Awomo-0.5I use three levels of instruction. The planner can ask for the whole task, for an open drawer or just for a pull. The Subtask describes a state to preserve, so it has no separate prompt slot. The remaining slots can hold motions computed from geometry. The VLM chooses which candidate to execute. In Figure 3 the handle slips on a model attempt. A different candidate pulls from the handle pose along the drawer axis and succeeds. [Eq. 1](https://arxiv.org/pdf/2612.34417v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.34417v1#page=16)

One WAM attempt can cover several steps in up to 20 chunks of 16 actions. It stops after three chunks without progress. Commands are relative to the current end-effector pose. The paper omits the full action vector and control rate. The WAM keeps its memory across accepted steps. In the main setting, called the target tier, the verifier compares camera views before and after each attempt. VLX-Seek connects a name like “handle” to a specific part throughout the episode. Its scene atlas supplies identities and relations. SAM3 and depth localize the part in the camera views. [Appendix A](https://arxiv.org/pdf/2612.34417v1#page=15) · [Fig. 8](https://arxiv.org/pdf/2612.34417v1#page=17) · [Appendix E](https://arxiv.org/pdf/2612.34417v1#page=20)

### A rejected move still happened

Once the mug stands upright on the tray, its position and orientation become conditions to preserve. Equation 2 multiplies the check for the current step, including any larger unit it completes, by the checks for all earlier goals. If the kettle lands correctly but the mug falls, the product is zero. Even an obscured mug can block progress. An unknown reading cannot create a checkpoint. The first candidate to pass opens the next step. The system keeps rejected attempts and charges their cost. [Algorithm 1 and Eq. 2](https://arxiv.org/pdf/2612.34417v1#page=5) · [Acceptance](https://arxiv.org/pdf/2612.34417v1#page=15)

The highest broken condition sets the scope of recovery. With **restore** enabled, a slipped grasp can be retried at its step. A failed mug placement can send the search back to the start of that manipulation. Knocking over a previously placed mug breaks a Subtask. The search returns to the latest checkpoint where the mug still stood upright. It restores the scene and plan and loads the saved observation history and internal state into a fresh WAM session. Another kettle placement can now complete the illustrated path. [Eq. 3](https://arxiv.org/pdf/2612.34417v1#page=5)

Without restore, the next attempt starts with the mug still down. The planner removes the mug goal from the completed set and has to stand the mug up again. Consecutive attempts now start in different states, so their outcomes cannot isolate the effect of changing the motion. Repeated failures at a step allow a prompt edit while keeping the object and test fixed. Exhausting alternatives for a Subtask can trigger a new decomposition of the remaining work. Search stops when the environment reports success or time expires. Compare [how ReCaP chooses a phase after a cube slips](/paper/p/2612.17848/). Its code checks which phase can start in the repaired scene. Here the failed goal tells the planner what needs repair. [Restore and attribution](https://arxiv.org/pdf/2612.34417v1#page=15)

{% assign paths = page.figures[1] %}
{% include paper-figure.html figure=paths lang="en" %}

A recorded WashLettuce run makes the cost visible. Three candidates were rejected before the water came on, two before the gripper held the lettuce and one before it reached the stream. All six occurred during one successful search. The figure leaves open which failures were recoverable without restore. [Fig. 4](https://arxiv.org/pdf/2612.34417v1#page=6)

### What can travel to a new kitchen?

[DrillMem retrieves video to check whether a pour happened twice](/paper/p/2612.06747/) in the current episode. TreeHarness looks up the same task in other kitchens. It first matches the task, the intended effect, the object role and operation, and the step type. If needed it drops the object interaction from the key, then the effect. The planner sees up to two untried successes ranked by the number of successful cases, alongside failures. It can rename objects in an instruction, reorder candidates or try a saved sequence of relative motions. The new scene still has to pass verification. [§3.2](https://arxiv.org/pdf/2612.34417v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.34417v1#page=19)

### Which moves become training targets?

Restoring the scene and WAM memory lets the authors compare actions from the same start. In a separate screening test, simulator predicates identify checkpoints where eight fresh base draws fail and an alternative succeeds. For a strict release, contact must end, each finger must open at least 2.5 cm, the hand must clear the object by at least 10 cm and the object may drift at most 5 mm over 20 simulator steps. Of 6,921 release checkpoints, 1,845 failed all eight draws and 1,023 of those yielded a successful alternative. [Table 11](https://arxiv.org/pdf/2612.34417v1#page=23)

Failures identify where to teach. Only successful actions supply targets. The authors pair 16-action chunks with current and past frames, proprioception and an instruction, mixing them equally with verified successes from other skills. They keep the WAM frozen and minimize the action prediction loss of its rectified flow model through one rank-8 LoRA adapter per skill on 100 linear layers of the action transformer. Admission requires better strict success on weak checkpoints and a drop on earlier successes no larger than one standard deviation of the base policy across seeds. Each admitted expert competes for a slot at its own step. The base policy remains available. [Eq. 4](https://arxiv.org/pdf/2612.34417v1#page=7) · [Appendix G.1](https://arxiv.org/pdf/2612.34417v1#page=24)

## Evidence

### What changes between 75.6% and 90.4%?

RoboCasa365 scores a **cell**, one task and seed in a simulated kitchen. The arm and gripper face 18 familiar atomic tasks, 16 familiar composites and 16 composites with no pretraining demonstrations. TreeHarness has up to 45 minutes per cell, including planning, failed attempts, verification and restores. The authors used two simulator instances per cell and distributed each run across 12 nodes with eight H20 GPUs each. Retrieval and trained experts are off in the following comparison. [§4.1](https://arxiv.org/pdf/2612.34417v1#page=8) · [Tables 5–6](https://arxiv.org/pdf/2612.34417v1#page=16)

| Frozen Awomo-0.5I · RoboCasa365 | Pretraining kitchens · 1,500 cells, seeds 20–49 | Unseen kitchens · 250 cells, seeds 1–5 |
| --- | ---: | ---: |
| Policy alone, one episode | 63.3% | 62.4% |
| RPent, official settings | 67.2% | 65.2% |
| PyRUA-Lean, official settings | — | 74.4% |
| TreeHarness, camera checks, no restore | 78.7% | 75.6% |
| TreeHarness, camera checks, restore | 90.6% | 89.6% |
| TreeHarness, simulator predicates and geometry, restore | 99.6% | 90.4% |

On the 250 cells, keeping camera checks and enabling restore raises success by 14.0 percentage points. With restore still enabled, access to simulator predicates and geometry adds another 0.8 points. This P tier reads contacts, joint states and object poses and gains additional motion generators. The difference in whole-task scores cannot tell us how often the camera judge mislabeled a move. Both tiers use the environment for the final score. [Table 1](https://arxiv.org/pdf/2612.34417v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.34417v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.34417v1#page=15)

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="en" %}

Without restore the gain over the policy alone is 13.2 points in unseen kitchens. Against PyRUA-Lean it is 1.2 points, or three cells by my calculation. On the 80 unseen composite cases the two harnesses tie at 53.8%. RPent and PyRUA-Lean can see live success-check values and run under their own budgets. On the official 1,500 cells, [HexaShell with task notes from earlier runs](/paper/p/2610.23479/) scored 85.6%, above the 78.7% for TreeHarness without restore. That published run used GPT-6-Astra, notes from seeds 0–19 and up to two hours per episode. [§§4.2–4.3](https://arxiv.org/pdf/2612.34417v1#page=9) · [Table 6](https://arxiv.org/pdf/2612.34417v1#page=16)

With restore, WashLettuce goes from 26 to 30 successes in 30 official cells, while GetToastedBread goes from 11 to 23. On the separate 250-cell protocol the authors remove one feature at a time with restore enabled. From 89.6%, retrying every failure at its own step gives 86.4%, dropping checks on previous goals gives 83.2% and removing replanning gives 81.2%. The effect of rechecking earlier goals without a reset remains open. [Table 7](https://arxiv.org/pdf/2612.34417v1#page=17) · [Table 4](https://arxiv.org/pdf/2612.34417v1#page=11)

### Does memory help when time is short?

The authors collect experience with restore in the pretraining kitchens, then disable restore for 150 target cells, three seeds per task. Keeping all four layers fixed gives a direct comparison. Matched records add 18 points at ten minutes and six at 45 minutes as the unaided search catches up. Random records hurt at both deadlines. The coarser rows in Table 3 change both the decomposition and the lookup key. Their differences cannot isolate the value of a finer key. [Table 3](https://arxiv.org/pdf/2612.34417v1#page=10) · [Appendix E](https://arxiv.org/pdf/2612.34417v1#page=20)

| Four layers · Awomo-0.5I, no restore | By 10 min | By 45 min |
| --- | ---: | ---: |
| No records | 47% | 61% |
| Matched records | 65% | 67% |
| Random records | 23% | 26% |

### Do better releases finish more tasks?

At held-out release checkpoints where the base policy had failed qualification, training on recovered examples scores 69.5% against 55.0% for random successes of the same skill. Both adapters use equal numbers of training chunks and updates and the same replay data. The authors use eight new paired seeds per checkpoint and average across three training seeds. Holding out entire tasks from adaptation reverses the release comparison to 16.0% versus 19.0%. The advantage depends on task familiarity. [Appendix G.2](https://arxiv.org/pdf/2612.34417v1#page=24) · [Table 12](https://arxiv.org/pdf/2612.34417v1#page=25)

Back on the 250 cells without restore, all methods have 45 minutes and eight slots per expansion. Trying a release expert after the first base draw yields 78.8%. Adding placement and rotation experts yields 79.2%, against 75.6% for the base search and 75.2% for an extra base draw. The two-round study tries experts **first**. After round one the authors rerun search on the training cells and collect teachers for the failures that persist. Whole-task success goes from 75.6% to 78.4% and then 79.6% after adding carry and insert. The much larger rise from 5.4% to 40.9% averages five skills on selected weak checkpoints. [Table 14](https://arxiv.org/pdf/2612.34417v1#page=26) · [Table 15](https://arxiv.org/pdf/2612.34417v1#page=27)

## Further Analysis

For recovery, I would keep a record of which earlier goals each move might undo. A fallen mug tells the planner what to repair even when the images leave the physical cause uncertain.

**Limitation (authors).** The experiments leave hardware recovery and the accuracy of the visual checks unmeasured. [Appendix J](https://arxiv.org/pdf/2612.34417v1#page=28)

**Proposed check.** Disable restore, hold the policy, seeds and time limit fixed, and toggle only the earlier-goal checks while recording recovered goals, false alarms and whole-task success.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 주전자를 쟁반에 올리면서 먼저 놓은 머그잔을 쓰러뜨릴 수 있다. 주전자 위치만 검사하면 이 실패를 놓친다.
- **기여.** TreeHarness는 고정된 world action model(WAM)의 동작을 점검한다. 이전 목표가 깨졌으면 다른 동작을 시도하거나 계획을 고친다.
- **핵심 설계.** 한쪽 tree에는 지켜야 할 조건을, 다른 쪽에는 실제로 시도한 동작과 결과를 기록한다. 같은 상태에서 출발한 동작들의 성패가 갈리면 약한 skill을 가르칠 자료가 생긴다.
- **검증.** RoboCasa365에서 처음 보는 주방의 250개 조건을 시험했다. Awomo-0.5I 단독 success rate는 62.4%이고 TreeHarness로 매번 현재 상태에서 복구하면 75.6%다.
- **한계.** 카메라로 판정하면서 89.6%를 얻은 조건에서는 simulator의 checkpoint 복원을 허용했다. 모든 평가는 simulation에서 진행했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 잘 놓은 머그잔을 언제까지 확인해야 할까

논문의 예시에서 로봇은 서랍에서 머그잔을 꺼내 쟁반 위에 세우고 옆에 주전자를 놓아야 한다. World action model은 앞으로 보일 영상과 로봇의 action을 함께 예측한다. 팔을 움직인 뒤 머그잔이 실제로 어떻게 됐는지는 별도의 verifier가 확인한다. [Fig. 1](https://arxiv.org/pdf/2612.34417v1#page=1) · [Fig. 3](https://arxiv.org/pdf/2612.34417v1#page=2)

먼저 vision-language model(VLM)인 Qwen3.8-Flash-Next가 **task tree**를 만든다. 각 node에는 지시와 판정 조건이 짝을 이룬다. 어느 층의 조건이 깨졌는지에 따라 다시 할 일의 범위가 달라진다. [§3.1](https://arxiv.org/pdf/2612.34417v1#page=4)

| 층 | 예시에서 맡은 일 | 확인할 조건 |
| --- | --- | --- |
| Task | 두 물체를 쟁반 위에 놓기 | 환경의 최종 성공 판정을 통과한다 |
| Subtask | 머그잔을 쟁반에 세우기 | 다른 일을 하는 동안에도 머그잔이 그 자리에 서 있다 |
| Manipulation | 머그잔을 꺼내기 위해 서랍 열기 | 손잡이를 놓고도 서랍이 열려 있다 |
| Step | 접근, 접촉, 동작, 놓기 | 접촉할 때는 gripper가 손잡이를 잡고, 당길 때는 서랍이 앞으로 나온다 |

**Action tree**에는 시도한 동작과 결과를 기록한다. 이때 현재 Step과 simulator 상태, WAM의 기억을 묶어 둔 지점이 checkpoint다. 여기서 탐색을 확장할 때마다 후보 여덟 개 중 네 개를 고정한 Awomo-0.5I에서 뽑는다. 전체 과제, 서랍 열기, 손잡이 당기기처럼 Task, Manipulation, Step 단위로 지시한다. Subtask는 유지할 상태이므로 별도 지시로 주지 않는다. 남은 자리에는 기하 정보로 계산한 동작을 넣을 수 있다. VLM이 이 중 실행할 후보를 고른다. Fig. 3에서는 WAM이 당기다 손잡이를 놓친다. 손잡이의 pose를 기준으로 서랍이 열리는 축을 따라 당긴 다른 후보가 성공한다. [식 1](https://arxiv.org/pdf/2612.34417v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.34417v1#page=16)

WAM은 한 번에 action 16개씩 최대 20개 chunk를 실행하며 여러 Step을 마칠 수도 있다. 세 chunk 동안 진척이 없으면 멈춘다. 명령은 현재 end effector의 pose를 기준으로 한 상대 동작이다. 논문에는 action vector의 전체 구성과 제어 주파수가 없다. WAM은 통과한 Step 사이에 기억을 유지한다. 기본 설정인 target tier에서는 verifier가 동작 전후의 카메라 영상을 비교한다. VLX-Seek은 물체 이름과 부품 관계를 담은 atlas를 조회해 한 episode 동안 같은 손잡이를 추적한다. SAM3와 depth로 영상 속 위치를 구한다. [부록 A](https://arxiv.org/pdf/2612.34417v1#page=15) · [Fig. 8](https://arxiv.org/pdf/2612.34417v1#page=17) · [부록 E](https://arxiv.org/pdf/2612.34417v1#page=20)

### 기각한 동작도 주방의 상태를 바꾼다

머그잔을 쟁반에 세우고 나면 그 상태가 앞으로 지켜야 할 목표 목록에 올라간다. 식 2에서는 현재 Step의 판정값에 목록에 있는 목표들의 판정값을 모두 곱한다. 해당 Step으로 더 큰 단위의 작업까지 끝난다면 그 조건도 함께 검사한다. 주전자를 제대로 놓아도 머그잔이 쓰러지면 곱은 0이다. 주전자가 머그잔을 가려 판정이 불확실해도 새 checkpoint를 만들 수 없다. 처음으로 모든 조건을 통과한 후보가 다음 Step을 연다. 기각한 시도도 기록에 남고 소요 시간 역시 예산에서 빠진다. [Algorithm 1과 식 2](https://arxiv.org/pdf/2612.34417v1#page=5) · [부록 A의 판정 규칙](https://arxiv.org/pdf/2612.34417v1#page=15)

여러 조건이 동시에 깨지면 가장 높은 층을 기준으로 복구한다. **복원을 허용한 경우** 잡다가 미끄러지면 그 Step에서 다른 후보를 시도한다. 머그잔을 쟁반 밖에 놓았다면 머그잔 놓기라는 Manipulation의 시작으로 돌아간다. 앞서 세워 둔 머그잔을 쓰러뜨리면 Subtask 조건이 깨진다. 머그잔이 서 있던 가장 최근 checkpoint까지 돌아간다. 그때의 장면과 계획을 복원하고 새 WAM 세션에 저장해 둔 관측 이력과 내부 상태를 불러온다. 그림에서는 다른 방법으로 주전자를 놓아 두 물체가 모두 쟁반 위에 있는 경로를 완성한다. [식 3](https://arxiv.org/pdf/2612.34417v1#page=5)

복원이 없으면 다음 시도는 머그잔이 쓰러진 상태에서 시작한다. Planner는 완료 목록에서 머그잔을 세우는 목표를 빼고 그 목표를 다시 달성해야 한다. 연속된 시도의 출발 상태가 달라지므로 동작만 바꾼 효과를 비교하기는 어렵다. 같은 Step에서 거듭 실패하면 물체와 판정 조건을 고정한 채 지시 표현을 바꾼다. 한 Subtask에서 가능한 대안을 소진하면 남은 작업을 다시 분해할 수 있다. 환경이 성공을 판정하거나 시간이 다 되면 탐색을 마친다. [ReCaP가 큐브를 놓친 뒤 재개할 단계를 고르는 방식](/paper/p/2612.17848/)과 비교해 보자. ReCaP의 코드는 복구가 끝난 장면에서 어느 단계의 시작 조건이 맞는지 확인한다. 여기서는 어떤 목표가 깨졌는지를 보고 복구할 일을 정한다. [부록 A의 복원 및 실패 처리](https://arxiv.org/pdf/2612.34417v1#page=15)

{% assign paths = page.figures[1] %}
{% include paper-figure.html figure=paths lang="ko" %}

WashLettuce의 simulation 실행 기록을 보면 탐색에 든 비용이 드러난다. 물을 틀기까지 후보 세 개, 상추를 잡기까지 두 개, 흐르는 물 아래로 옮기기까지 한 개를 기각했다. 최종적으로 성공한 한 사례에 기각된 시도가 여섯 번 들어 있다. 어느 실패를 복원 없이 수습할 수 있었는지는 그림에서 알 수 없다. [Fig. 4](https://arxiv.org/pdf/2612.34417v1#page=6)

### 다른 주방에 가져갈 수 있는 정보

[DrillMem이 소스를 두 번 부었는지 영상에서 찾는 사례](/paper/p/2612.06747/)는 실행 중인 episode의 과거를 조회한다. TreeHarness는 같은 과제를 다른 주방에서 시도한 기록을 찾을 수 있다. 먼저 과제, 목표 효과, 물체의 역할과 조작 방식, Step 유형을 모두 맞춘다. 기록이 없으면 물체와 조작 방식을 검색 조건에서 빼고 그래도 없으면 목표 효과를 뺀다. 성공한 환경 수가 많은 순서로 아직 시도하지 않은 후보를 최대 두 개까지 골라 실패 기록과 함께 보여 준다. Planner는 지금 장면에 맞게 지시 속 물체명을 바꾸거나 후보 순서를 조정하거나 저장된 상대 동작을 다시 실행할 수 있다. 과거에 성공했어도 지금 장면에서 같은 검사를 통과해야 한다. [§3.2](https://arxiv.org/pdf/2612.34417v1#page=6) · [부록 E](https://arxiv.org/pdf/2612.34417v1#page=19)

### 어떤 동작을 학습할까

장면과 WAM의 기억을 복원하면 같은 출발점에서 동작을 비교할 수 있다. 학습 자료를 고르는 별도 검사에서는 simulator 내부 정보로 기본 WAM에서 새로 뽑은 후보 여덟 개가 전부 실패하고 다른 후보가 성공한 checkpoint를 찾는다. 물체를 놓는 release를 엄격하게 판정할 때는 접촉이 사라지고 손가락이 각각 2.5 cm 이상 열려야 한다. 손이 물체에서 10 cm 이상 떨어지고 물체는 simulator의 20 step 동안 5 mm 이내로만 움직여야 한다. Release checkpoint 6,921개 중 1,845개에서 여덟 번 모두 실패했고, 그중 1,023개에서 성공한 대안을 찾았다. [Table 11](https://arxiv.org/pdf/2612.34417v1#page=23)

실패 기록은 어디를 가르칠지 정하고 성공한 동작은 학습 target을 제공한다. Action 16개짜리 chunk에 현재와 과거 영상, proprioception, 지시문을 붙이고 다른 skill에서 검증된 성공 구간과 반씩 섞는다. 기본 WAM을 고정하고 action transformer의 linear layer 100곳에 skill별 rank 8 LoRA를 붙인다. Rectified flow 모델에서 action prediction loss만 최소화한다. 이전에 어려웠던 checkpoint에서 엄격한 기준의 성공률이 오르고, 기존 성공 사례의 성능 하락이 기본 모델의 seed 간 표준편차 이내여야 해당 expert를 채택한다. 통과한 expert는 맡은 Step에서만 후보 한 자리를 쓰고 기본 policy도 여전히 선택할 수 있다. [식 4](https://arxiv.org/pdf/2612.34417v1#page=7) · [부록 G.1](https://arxiv.org/pdf/2612.34417v1#page=24)

## 검증 결과

### 75.6%에서 90.4%까지 무엇이 바뀌었나

RoboCasa365에서는 모의 주방의 과제 하나와 seed 하나를 묶은 **cell**이 채점 단위다. 로봇 팔과 gripper가 사전학습에서 본 단일 과제 18개와 복합 과제 16개, 사전학습 시연이 없는 복합 과제 16개를 수행한다. TreeHarness의 시간 상한은 cell당 45분이며 계획 수립, 기각된 시도, 검증, 복원 시간을 모두 포함한다. Cell마다 simulator 두 개를 사용했고 한 실험을 H20 GPU 여덟 장씩 갖춘 노드 12개에 분산했다. 아래 비교에서는 과거 경험 검색과 학습한 expert를 모두 껐다. [§4.1](https://arxiv.org/pdf/2612.34417v1#page=8) · [Tables 5–6](https://arxiv.org/pdf/2612.34417v1#page=16)

| 고정한 Awomo-0.5I · RoboCasa365 | 사전학습 주방 1,500개 cell, seed 20–49 | 처음 보는 주방 250개 cell, seed 1–5 |
| --- | ---: | ---: |
| Policy 단독, episode 한 번 | 63.3% | 62.4% |
| RPent, 공식 설정 | 67.2% | 65.2% |
| PyRUA-Lean, 공식 설정 | — | 74.4% |
| TreeHarness, 카메라 판정, 복원 없음 | 78.7% | 75.6% |
| TreeHarness, 카메라 판정, 복원 허용 | 90.6% | 89.6% |
| TreeHarness, simulator 내부 판정과 기하 정보, 복원 허용 | 99.6% | 90.4% |

250개 cell에서 카메라 판정을 유지하고 복원을 허용하면 성공률이 14.0%p 오른다. 복원을 허용한 상태에서 simulator의 내부 판정과 기하 정보까지 쓰면 0.8%p 더 오른다. 마지막 조건인 P tier에서는 접촉, 관절 상태, 물체 pose를 직접 읽고 내부 기하 정보로 동작 후보를 계산할 수도 있다. 과제 전체 성적 차이로는 카메라 판정의 오답률을 계산할 수 없다. 두 조건 모두 최종 채점은 환경이 맡았다. [Table 1](https://arxiv.org/pdf/2612.34417v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.34417v1#page=8) · [부록 A](https://arxiv.org/pdf/2612.34417v1#page=15)

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="ko" %}

처음 보는 주방에서 복원 없이 실행하면 policy 단독보다 13.2%p 높다. PyRUA-Lean과의 차이 1.2%p는 필자가 환산하면 3개 cell에 해당한다. 시연이 없던 복합 과제의 80개 cell에서는 둘 다 53.8%다. RPent와 PyRUA-Lean은 환경의 성공 조건이 현재 어떤 값인지 읽을 수 있고 각자 공식 설정의 예산을 쓴다. 공식 평가 1,500개 cell에서 [앞선 실행으로 과제별 지침을 만든 HexaShell](/paper/p/2610.23479/)은 85.6%로 복원 없는 TreeHarness의 78.7%보다 높다. 이 공개 결과는 GPT-6-Astra와 seed 0–19의 과제별 지침을 사용하고 episode당 최대 두 시간을 허용한 조건에서 나왔다. [§§4.2–4.3](https://arxiv.org/pdf/2612.34417v1#page=9) · [Table 6](https://arxiv.org/pdf/2612.34417v1#page=16)

공식 평가에서 복원을 허용하면 WashLettuce는 30회 중 26회에서 30회로, GetToastedBread는 30회 중 11회에서 23회로 성공 횟수가 늘어난다. 별도 250개 cell 평가에서는 복원을 켜고 기능을 하나씩 뺐다. 전체 구성의 성공률은 89.6%다. 어떤 실패든 그 Step에서만 다시 시도하면 86.4%, 앞서 달성한 목표를 재확인하지 않으면 83.2%, 재계획을 없애면 81.2%다. 복원이 없을 때 앞선 목표 재확인만으로 얻는 효과는 아직 모른다. [Table 7](https://arxiv.org/pdf/2612.34417v1#page=17) · [Table 4](https://arxiv.org/pdf/2612.34417v1#page=11)

### 시간이 짧을수록 경험이 더 도움이 될까

저자들은 사전학습 주방에서 복원 기능을 켜고 경험을 모았다. 평가할 때는 복원을 끄고 목표 주방에서 과제당 seed 세 개씩 150개 cell을 썼다. 네 층을 유지하면 관련 기록을 찾는 효과가 10분에는 18%p, 45분에는 6%p다. 시간이 길어지면 기록 없이도 탐색이 더 많은 문제를 푼다. 무작위 기록은 두 시점에서 모두 해롭다. Table 3에서 층을 줄인 다른 행들은 작업을 분해하는 깊이와 검색 조건을 함께 바꿨으므로 검색 조건만 정교하게 만든 효과를 따로 읽을 수 없다. [Table 3](https://arxiv.org/pdf/2612.34417v1#page=10) · [부록 E](https://arxiv.org/pdf/2612.34417v1#page=20)

| 네 층의 task tree · Awomo-0.5I, 복원 없음 | 10분 이내 | 45분 이내 |
| --- | ---: | ---: |
| 과거 기록 없음 | 47% | 61% |
| 조건이 맞는 기록 | 65% | 67% |
| 무작위 기록 | 23% | 26% |

### 물체를 잘 놓게 되면 전체 과제도 더 많이 풀까

기본 policy가 사전 검사에서 모두 실패한 release checkpoint 중 학습에서 빼 둔 곳을 다시 시험했다. 실패 지점에서 찾은 성공 동작을 학습하면 69.5%, 같은 skill에서 성공한 구간을 무작위로 골라 가르치면 55.0%였다. 두 adapter의 학습 chunk 수, 업데이트 횟수와 replay를 맞췄다. 각 checkpoint에서 동일한 새 seed 여덟 개로 비교하고 학습 seed 세 개의 성적을 평균했다. 과제 전체를 adapter 학습에서 제외하면 release 결과는 16.0% 대 19.0%로 순서가 뒤집힌다. 어떤 과제를 학습했는지에 따라 이점이 달라진다. [부록 G.2](https://arxiv.org/pdf/2612.34417v1#page=24) · [Table 12](https://arxiv.org/pdf/2612.34417v1#page=25)

다시 250개 cell에서 복원을 끄고 시간 상한 45분과 확장당 후보 여덟 개를 맞췄다. 기본 WAM을 한 번 시도한 뒤 release expert를 쓰면 78.8%, placement와 rotation expert까지 쓰면 79.2%다. 기본 탐색은 75.6%, 기본 WAM을 한 번 더 뽑는 대조군은 75.2%였다. 두 차례 반복한 실험에서는 **expert를 먼저** 시도했다. 첫 학습 뒤에는 학습용 cell에서 다시 탐색해 여전히 실패하는 곳의 성공 동작을 모았다. 전체 과제 성공률은 75.6%에서 78.4%로, carry와 insert까지 추가하자 79.6%로 올랐다. 5.4%에서 40.9%로 더 크게 오른 수치는 어려웠던 checkpoint만 골라 다섯 skill의 성적을 평균한 값이다. [Table 14](https://arxiv.org/pdf/2612.34417v1#page=26) · [Table 15](https://arxiv.org/pdf/2612.34417v1#page=27)

## 추가 분석

필자는 각 동작이 앞서 달성한 어떤 목표를 깨뜨릴 수 있는지 기록해 복구에 쓰고 싶다. 영상에서 머그잔이 쓰러진 원인을 알아내기 어려워도 복구해야 할 목표는 분명하다.

**한계(저자).** 실물 로봇의 복구 성능과 카메라 판정의 정확도는 측정하지 않았다. [부록 J](https://arxiv.org/pdf/2612.34417v1#page=28)

**확인 제안.** 복원을 끄고 policy, seed, 시간 상한을 맞춘 뒤 이전 목표 재확인만 켜고 끄면서 다시 달성한 목표 수, 오경보 수와 전체 과제 성공률을 함께 비교한다.
