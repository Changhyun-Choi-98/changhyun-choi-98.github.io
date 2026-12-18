---
layout: paper-brief
nav_exclude: true
section: paper
title: "Genie Master-Harness: An Embodied Continual Harness for Persistent Multi-Robot Work"
description: "Genie Master-Harness lets coding agents guide robot policies with images and language. Reference images raised unseen product retrieval from 5 to 23 of 25 trials."
paper_id: arxiv:2612.06958
permalink: /paper/p/2612.06958/
comment_id: paper-2612.06958
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - JianHeng Song
  - Mingjie Pan
  - Yue Zhou
  - Sukai Wang
  - Runkun Ju
  - Xiaowei Cai
  - Shijie Wu
  - Shaowei Li
  - Long Zhang
  - Youlun Peng
  - Wangzheng Wang
  - JiangHan
  - Yifei Wei
  - Xiaoya Lu
  - Sen Chen
  - Zonghua Chen
  - Xindong He
  - Maoqing Yao
  - Guanghui Ren
affiliations:
  - "AGIBOT Innovation (Shanghai) Technology Co., Ltd."
  - Peking University
  - Beihang University
  - Shanghai Jiao Tong University
  - Tongji University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06958v1
aliases: [Genie Master-Harness, GenieMaster, Genie Master, EEP, Embodied Execution Protocol]
resource_links: []
summary: "Genie Master-Harness lets a coding agent call robot policies through a four-contract protocol and hand them boxes, points, object reference images or detailed language that the policies were fine-tuned to use. On six real-world tasks it reached 78.67% macro-averaged success against 38.83% for a VLM-based Dual-system baseline, and reference images raised unseen-product retrieval from 5/25 to 23/25."
summary_ko: "Genie Master-Harness는 coding agent가 네 개의 contract로 된 protocol을 통해 robot policy를 호출하고, policy가 쓰도록 fine-tuning한 box, point, object reference image, 세부 language를 guidance로 넘긴다. Real-world task 6개의 macro-averaged success rate는 78.67%로 VLM 기반 Dual-system baseline의 38.83%보다 높았고, reference image를 쓰면 unseen 제품 retrieval이 5/25에서 23/25로 올랐다."
paper_format: system
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.system, artifact.training-recipe, system.rua, system.hierarchical-policy, family.vla, family.vlm, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.episodic-memory, role.planner, role.executor, role.verifier, learning.imitation-learning, goal.generalization]
featured_tags: [system.rua, lineage.pi0-5-based, unseen.unseen-object, metric.real-robot-success-rate]
conditions:
  - label: "Guidance-conditioned policy · π₀.₅ fine-tuned with annotated reference frames, object reference images and DensePrompt · action horizon 30"
    source: "Section 3.2, Appendix C and Table C2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, trainstage.fine-tuning, adapt.input-extension, traincoverage.multi-task-training, learning.imitation-learning, execution.action-chunking, execution.closed-loop, datasource.robot-demonstrations, modality.language, modality.proprioception, cameraview.multi-view]
    sensors: &real_cameras
      - [modality.rgb, cameraview.head-camera, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input]
  - label: "Coding agent over EEP · Codex with GPT-5.6 Sol · Task Context, Qwen3.8-VL-27B success/error detector and reflection memory"
    source: "Sections 3.1, 3.3 and 4.1, Fig. 2 and Appendix F"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, system.rua, system.hierarchical-policy, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.episodic-memory, role.planner, role.verifier]
  - label: "Real robots · AGIBOT G1, AGIBOT G2 and ARX AC ONE · six tasks · Genie Master-Harness SR 78.67%, TC 89.71%"
    source: "Table 1 and Table B1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, object.deformable-object, object.clutter, scenario.multi-stage, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.task-score, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation]
    sensors: *real_cameras
  - label: "Real robots · six tasks · Dual-system, fine-tuned Qwen3.8-VL-27B writes subtask instructions · SR 38.83%"
    source: "Table 1 and Section 4.2"
    tags: [methodrole.baseline, modelname.qwen-vl, modelname.pi0-5, family.vlm, system.hierarchical-policy, trainstage.fine-tuning, evalenv.real-robot, protocol.manual-rating, metric.success-rate, metric.task-score]
  - label: "Real robots · six tasks · Vanilla VLA, one whole-task instruction · SR 18.83%"
    source: "Table 1 and Section 4.2"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, system.end-to-end-policy, trainstage.fine-tuning, evalenv.real-robot, protocol.manual-rating, metric.success-rate, metric.task-score]
  - label: "Real robots · six tasks · Human Orchestration with the same policies, guidance and tools · SR 81.00%"
    source: "Table 1 and Section 4.2"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.manual-rating, metric.success-rate, metric.task-score]
  - label: "Real robot · fixed-location retrieval · agent arm control through IK (C1) 25%, plus AnyGrasp and cuRobo (C2) 40% · 100 trials each"
    source: "Table 2"
    tags: [methodrole.ablation, agent.tool-use, evalenv.real-robot, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Real robot · fixed-location retrieval · guided policy with boxes (C3) 83%, object references (C4) 94%, agent head/waist control (C5) 97% · 100 trials each"
    source: "Table 2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Real robot · fixed-location retrieval · reference-guided policy after 1,000-SKU fine-tuning · unseen 23/25, seen 24/25"
    source: "Section 4.4 and Fig. 3(a)–(b)"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, exposure.held-out, exposure.zero-shot, exposure.seen, unseen.unseen-object, heldfrom.fine-tuning-holdout, dataquality.data-scaling, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · fixed-location retrieval · text-only policy with matched demonstrations, steps and batch size · unseen 5/25, seen 18/25"
    source: "Section 4.4 and Fig. 3(a)–(b)"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, ablation.data-matched, evalenv.real-robot, exposure.held-out, exposure.seen, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · convenience-store item retrieval · reference frame fixed to the first subtask frame in training · SR 9 points lower"
    source: "Section 4.4 and Appendix C"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, metric.success-rate]
  - label: "Real robot · AGIBOT G2 · office-supply search · accumulated memory 4% to 54% over five rounds"
    source: "Section 4.5 and Fig. 3(c)"
    tags: [methodrole.proposed-method, agent.episodic-memory, evalenv.real-robot, embodiment.mobile-manipulator, task.mobile-manipulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · AGIBOT G2 · office-supply search · fixed empty memory 2–10%"
    source: "Section 4.5 and Fig. 3(c)"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, metric.success-rate]
  - label: "Recorded executions · seven completion detectors before and after one round of context reflection · mean on-time rate 68.6% to 94.3%"
    source: "Table F1 and Appendix F"
    tags: [role.verifier, family.vlm, modelname.qwen, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
  - label: "LIBERO-Pro simulation · eight conditions, ten trials per task and condition · guided π₀.₅ with the agent 60.38%"
    source: "Tables 3–4 and Table G1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, bench.libero-pro, robust.object-perturbation, trainstage.fine-tuning, datasource.simulation-data, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation]
  - label: "LIBERO-Pro simulation · π₀.₅ fine-tuned on LIBERO-40 without guidance · 10.75%"
    source: "Table 3 and Table G1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: "LIBERO-Pro simulation · literature-reported OpenVLA 0%, π₀ 0%, X-VLA 3.8%, πRLinf 50.0%, Harness VLA (CC) 82.4%, Pigey 53.3%"
    source: "Tables 3–4 and Table G1"
    tags: [methodrole.baseline, modelname.openvla, modelname.pi0, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: "RoboDojo simulation · ARX-X5 dual-arm · 42 tasks in five dimensions · agent-written task programs with policy handoff · SR 56.42%, Score 61.90"
    source: "Table 5 and Appendix A"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, agent.self-verification, action.policy-code, action.joint-position, action.gripper-command, armcount.bimanual, evalenv.simulation, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score, evalcoverage.multi-task-evaluation, bench.robodojo]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo development · recursive self-improvement · cover blocks 48/150 to 150/150, build tower 48/50 to 50/50"
    source: "Table A1 and Appendix A.3–A.5"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, probe.error-analysis, statistics.multiple-seeds, evalenv.simulation, metric.success-rate, bench.robodojo]
  - label: "RoboDojo official leaderboard · PyRUA-Lean SR 50.35%, Score 55.26"
    source: "Table 5"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, metric.success-rate, metric.task-score, bench.robodojo]
  - label: "Real convenience store · 24-hour deployment case records · task arrivals 96 item retrieval, 65 restocking, 29 trash cleaning"
    source: "Section 4.2, Appendix D and Table H1"
    tags: [evalenv.real-robot, scenario.in-the-wild, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.06958/images/genie-master-harness-eep-architecture.png
    alt:
      en: "Block diagram with a coding agent in the center, Capability contract with Domain and Embodiment on the left, Guidance and Feedback contracts between the agent and the robots, and execution adapters, policy inference, robot control and a success/error detector on the right."
      ko: "가운데에 coding agent, 왼쪽에 Domain과 Embodiment를 담은 Capability contract, agent와 robot 사이에 Guidance contract와 Feedback contract, 오른쪽에 execution adapter, policy inference, robot control, success/error detector를 둔 block diagram."
    caption:
      en: "Follow the orange arrow from Orchestrate through the Guidance contract to the Execution Adapters, then the green arrow back from the Success / Error Detector through the Feedback contract to Execution Feedback. Task Context (Continuity) and Experience Memory stay on the agent side, and the Capability contract on the left lists what Domain and Embodiment expose."
      ko: "Orchestrate에서 Guidance contract를 거쳐 Execution Adapters로 가는 주황색 화살표를 따라간 뒤, Success / Error Detector에서 Feedback contract를 거쳐 Execution Feedback으로 돌아오는 초록색 화살표를 보면 된다. Task Context(Continuity)와 Experience Memory는 agent 쪽에 있고, 왼쪽 Capability contract에는 Domain과 Embodiment가 노출하는 항목이 있다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06958v1#page=4
  - image: /paper/p/2612.06958/images/genie-master-harness-guidance-forms.png
    alt:
      en: "Schematic examples of guidance: a bounding box around a bottle to pick, a point marking where to place it, and an object reference image matched to one of three bottles on a shelf."
      ko: "Guidance 예시 도식. 집을 병에 그린 bounding box, 놓을 위치를 표시한 point, 선반의 병 세 개 중 하나와 대응하는 object reference image."
    caption:
      en: "Panel (a) shows the two spatial cues, a box for the object to pick and a point for the placement location, both drawn on a reference frame. Panel (b) shows a reference image that identifies the target among similar bottles in the current scene. The two panels are alternative conditions, and the authors note that the images are schematic."
      ko: "(a)는 두 가지 spatial cue다. 집을 물체에는 box를, 놓을 위치에는 point를 reference frame 위에 그린다. (b)는 현재 scene의 비슷한 병들 가운데 target을 지정하는 reference image다. 두 panel은 서로 대체해서 쓰는 조건이고, 저자들은 이 image가 도식이라고 밝혔다."
    locator: Fig. C1
    source: https://arxiv.org/pdf/2612.06958v1#page=24
  - image: /paper/p/2612.06958/images/genie-master-harness-reference-memory-results.png
    alt:
      en: "Three plots: unseen-product success rate against the number of training SKUs for text-only and agent-guided policies, seen versus novel product success at 1,000 SKUs, and success rate over five evaluation rounds with accumulated or fixed empty memory."
      ko: "Plot 세 개. Training SKU 수에 따른 text-only policy와 agent-guided policy의 unseen 제품 success rate, 1,000 SKU에서의 seen과 novel 제품 success rate, accumulated memory와 fixed empty memory의 round 5회에 걸친 success rate."
    caption:
      en: "In (a) and (b), compare the teal agent-guided policy with the gray text-only policy, with 25 trials per policy in each test set. In (c), the teal line is office-supply search success with accumulated memory and the gray dashed line is the fixed empty memory, ending at 54.0% and 10.0% in round five."
      ko: "(a)와 (b)에서는 청록색 agent-guided policy와 회색 text-only policy를 비교한다. Test set마다 policy당 25 trial이다. (c)에서 청록색 선은 accumulated memory를 쓴 office-supply search의 success rate, 회색 점선은 fixed empty memory이며 round 5에서 각각 54.0%와 10.0%다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.06958v1#page=9
---

## At a Glance

- **Problem.** A finished tool call does not show that the physical goal was reached, and a policy that only follows a subtask sentence cannot use what the agent knows about where to act or which object to take. In the Dual-system baseline, a VLM only rewrites the subtask sentence for the policy.
- **Contribution.** Genie Master-Harness connects a coding agent to robot policies through the Embodied Execution Protocol (EEP), four contracts that cover capability calls, policy guidance, physical feedback and the task state kept between calls. Reflection turns execution records into long-term memory.
- **Novelty.** The guidance interface, the demonstration annotations and the policy inputs share one format: a box or point drawn on an earlier head-camera frame, an object reference image, or detailed language. During training the annotated frame is sampled from anywhere between the subtask start and the current step, so the policy learns to act on guidance that is older than its observation.
- **Evidence.** On six real-world tasks with AGIBOT G1, AGIBOT G2 and ARX AC ONE robots, macro-averaged success rate was 78.67%, against 38.83% for Dual-system and 81.00% when humans orchestrated the same policies and tools. After fine-tuning on 1,000 products, the reference-guided policy retrieved 23 of 25 unseen products and the text-only policy 5 of 25.
- **Limitation.** No experiment removes EEP on its own, and the Dual-system comparison changes the orchestrator, guidance, detector and memory together. Table 1 gives no per-task trial counts, the control rate and action space are not reported, and the paper links no code and gives no call schema.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

Genie Master-Harness runs two loops at different speeds. A coding agent decides which robot capability to call and what guidance to attach. A policy fine-tuned from π₀.₅ keeps producing actions from new observations while that guidance stays fixed, and a VLM detector reports whether the step has finished. The Embodied Execution Protocol (EEP) is the interface between the two loops. [Section 3](https://arxiv.org/pdf/2612.06958v1#page=3)

**The four EEP contracts.** *Capability* follows the Model Context Protocol (MCP), a standard for exposing tools to agents, and gives each tool's description, input parameters and results. Domain tools compose capabilities into workflows, for example item retrieval from `navigation`, `pick` and `place`. Embodiment implementations bind each capability to one robot's policies, controllers and observation interfaces. *Guidance* carries the subtask instruction and the execution conditions for the policy. *Feedback* returns observations, state and success or error evidence. *Continuity* keeps a Task Context with robot assignments, confirmed progress, dependencies and unfinished work across calls. The paper describes the interface semantics and does not publish a call schema or a logged call. [Section 3.1](https://arxiv.org/pdf/2612.06958v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.06958v1#page=20)

| Component | Receives | Returns | Learned or fixed |
| --- | --- | --- | --- |
| **Coding agent.** Codex running GPT-5.6 Sol by default | Task request, tool descriptions, captured camera frames, detector evidence, Task Context, long-term memory | A capability call with a subtask instruction `ℓ` and guidance `g` | Parameters fixed. Only the memory text changes |
| **Action policy** fine-tuned from π₀.₅ | Current camera views `o_t`, robot state `s_t`, `ℓ` and the latest guidance `g_t`. Visual guidance is one extra image | An action chunk of 30 predicted actions | Fine-tuned on demonstrations annotated in the guidance format |
| **Success/error detector.** Qwen3.8-VL-27B served locally | Observations and the completion criteria | `not_started`, `in_progress` or `done`, or an error | Training not specified in the paper. Reflection revises its prompt context |
| **Reflection and memory** | Temporary memory with each task's record, outcome and corrective notes | Long-term rules. The appendix excerpt marks them NEW, REFINED or RETAINED against the previous round | Text only, consolidated between rounds |

**What the policy reads.** The policy samples an action or action chunk `â_t` from `π_θ` conditioned on `(o_t, s_t, ℓ, g_t)`. The store case records show a head view and two wrist views as the observation. Three guidance forms are trained, and each is annotated on the demonstrations in the same format the agent uses later. [Eq. 1](https://arxiv.org/pdf/2612.06958v1#page=5) · [Table C1](https://arxiv.org/pdf/2612.06958v1#page=24)

| Guidance | Training annotation | Agent input at inference |
| --- | --- | --- |
| **Spatial cue** | Keyframe boxes and points, extended to every frame by tracking models including SAM 3. Coordinates are normalized by image width and height and rendered on a head-camera frame | A box for the target region or a point for a grasp, contact or placement location, drawn on an already captured head-camera frame |
| **Object reference** | The catalog image of the target product, paired with the observations and actions for that target. Generative augmentation varies its style | A reference image, as in `Pick the item shown in <image>.` The reference says which object, and the current observation says where it is |
| **DensePrompt** | Detailed language derived from demonstration videos, actions and instructions | Optional text such as "Approach and grasp the object from the right at roughly 45°" |

The agent prefers a suitable object reference and draws a spatial cue when none is available. Agent-generated trajectories were excluded because they were insufficiently accurate in the authors' tests. No reported experiment isolates DensePrompt. [Section 3.2](https://arxiv.org/pdf/2612.06958v1#page=5)

{% assign guidance_figure = page.figures[1] %}
{% include paper-figure.html figure=guidance_figure lang="en" %}

**Training.** Policies follow the standard π₀.₅ fine-tuning recipe with the guidance inputs added, and no additional loss is described. They are co-trained across tasks on 16 NVIDIA H100 GPUs. The agent and the policy are not trained jointly, and the paper does not say which π₀.₅ parameters are updated or frozen. All trained policies use demonstration datasets of equal total duration. The absolute amount of data, the collection method, the image resolution, the action representation and the control rate are not specified in the paper. [Table C2](https://arxiv.org/pdf/2612.06958v1#page=24)

**Temporal-offset augmentation.** The agent draws a box on a frame captured earlier, while the policy keeps seeing new frames. For a training sample at frame `t` of a subtask that started at `t0`, a reference index `τ` is sampled from `{t0, …, t}`, and the annotated image of frame `τ` is paired with the observation and the action at `t`. At inference the policy holds the latest update, `g_t = g̃_{j(t)}` with `j(t) = max{j : b_j ≤ t}`, where `b_j` is the observation frame at which update `j` became available. The guidance may be empty at the start of a subtask. [Appendix C](https://arxiv.org/pdf/2612.06958v1#page=23)

**One item-retrieval task from request to memory.** The steps follow the paper's description of the convenience-store workflow.

1. **Request.** A customer order from the on-site app or a delivery platform creates a retrieval task. Every product is registered in the store catalog with a reference image and a shelf location. The agent takes the image as policy guidance and the location as task context, then assigns an available robot with the needed capability. The store uses one AGIBOT G2 and one ARX AC ONE. [Appendix B.2](https://arxiv.org/pdf/2612.06958v1#page=21) · [Table D1](https://arxiv.org/pdf/2612.06958v1#page=25)
2. **Capability call.** The workflow calls `navigation`, `pick` and `place`. In the overall comparison the policies execute both navigation and manipulation, and the harness's SLAM navigation interface is not used. The case records give the pick instruction as `Pick the item shown in <G1> from the shelf and place it in the basket.`, where `<G1>` is the catalog image. For trash, the agent instead draws a red box on a head-camera frame. [Table H1](https://arxiv.org/pdf/2612.06958v1#page=30)
3. **Policy execution.** The policy reads the current head and wrist views, the robot state, the instruction and the guidance image, and outputs action chunks. Between agent updates it continues from new observations with the same guidance. How many of the 30 predicted actions are executed before the next inference, the control rate and the agent's response time are not specified in the paper.
4. **Feedback.** The detector labels the invocation `not_started`, `in_progress` or `done` at its own assessment index, which need not coincide with the policy step. Two consecutive `done` labels end the invocation. The agent then records the progress in Task Context and makes the next call. [Eq. 4](https://arxiv.org/pdf/2612.06958v1#page=28)
5. **Failure and interruption.** A recoverable local error leads to revised guidance and another invocation. A failure that invalidates later prerequisites or coordination makes the agent revise the remaining action list. A new request can also interrupt work. In the hosting-guests task, two robots suspend their activities to fetch a bath towel and then resume the unfinished work kept in Task Context. [Appendix F](https://arxiv.org/pdf/2612.06958v1#page=28) · [Appendix B.1](https://arxiv.org/pdf/2612.06958v1#page=21)
6. **Memory.** Temporary memory stores each task's record, outcome and corrective notes. Reflection runs asynchronously, separate from online monitoring, and consolidates reusable rules into long-term memory between rounds. Temporary memory is then cleared. One recorded rule followed a misidentified earphone case and tells the agent to confirm its silver-white, round appearance at close range. [Appendix E](https://arxiv.org/pdf/2612.06958v1#page=25)

**RoboDojo instantiation.** In the RoboDojo simulation benchmark the same contracts are filled by code. For each task the coding agent writes a Python generator `run(ctx)` for the ARX-X5 dual-arm robot. The program reads RGB images from the head and two wrist cameras, joint angles, gripper readings, end-effector poses and the instruction through `ctx.rgb`, `ctx.q`, `ctx.g`, `ctx.ee` and `ctx.instruction`. Motion helpers such as `move`, `goto`, `grip`, `hold` and `move_joints` set joint and gripper targets and yield control steps. At each yield the runtime sends the command to the simulator and returns the next observation. The program must estimate target locations itself, and success flags, scores, layout identifiers and seeds are not program inputs. When its plan or recovery is exhausted, the program can hand control to an action policy at a task-declared checkpoint, and the policy controls the robot until the episode ends. Which policy this is and how often the handoff occurs are not specified in the paper. [Appendix A.1–A.2](https://arxiv.org/pdf/2612.06958v1#page=15)

**Recursive self-improvement (RSI).** Between evaluations the agent revises these programs. It runs `eval.sh` on a chosen task configuration and seed, reads its own logs together with the RoboDojo evaluator's success flag and score, groups failures by stage, states a hypothesis, edits a candidate, and reruns parent and candidate on matched layouts. Humans set the objectives, permitted information, evaluation budgets and acceptance rules, and give the final acceptance. [Appendix A.3–A.4](https://arxiv.org/pdf/2612.06958v1#page=17)

## Operating Conditions

**Real-robot protocol.** The six tasks are defined by the authors and run on AGIBOT G1, AGIBOT G2 and ARX AC ONE robots with randomized layouts. Item retrieval, restocking and cleaning take place in a convenience store with more than 1,000 products. All policies in this comparison are fine-tuned from the same base model on the same demonstration data with matched training steps and learning rates, and each is trained separately for its input configuration. Human evaluators score two metrics. Success rate (SR) is the share of trials that reach the complete task goal. Task completion (TC) averages process scores over predefined, equally weighted subgoals, with 0.5 for a subgoal completed with a clear collision or repeated attempts. Retries are allowed. A trial fails when the robot enters an unrecoverable state, selects the wrong object, places an object at the wrong destination or needs human physical assistance. Each per-task number is an average over "groups of trials" whose size is not specified in the paper. [Section 4.2](https://arxiv.org/pdf/2612.06958v1#page=6) · [Table B1](https://arxiv.org/pdf/2612.06958v1#page=20)

The four workflows are Vanilla VLA (one whole-task instruction), Dual-system (a fine-tuned Qwen3.8-VL-27B writes subtask instructions and the policy follows them without other guidance), Genie Master-Harness, and Human Orchestration (humans decompose the task, judge completion and switch instructions with the same policies, guidance and tools).

| Task and robots, SR (%) | Vanilla VLA | Dual-system | Harness | Human Orch. |
| --- | --- | --- | --- | --- |
| Hosting guests · one G2, two G1 | 0 | 18 | 45 | 50 |
| Tablecloth spreading · two ARX AC ONE | 15 | 25 | 60 | 55 |
| Office-supply search · one G2 | 0 | 32 | 84 | 95 |
| Item retrieval · G2 and ARX AC ONE | 20 | 40 | 93 | 95 |
| Restocking · G2 and ARX AC ONE | 53 | 58 | 95 | 96 |
| Cleaning · one ARX AC ONE | 25 | 60 | 95 | 95 |
| **Overall SR**, unweighted mean | 18.83 | 38.83 | **78.67** | 81.00 |
| **Overall TC** | 55.68 | 61.31 | **89.71** | 91.17 |

Source: [Table 1](https://arxiv.org/pdf/2612.06958v1#page=7). With the same policies and tools, the harness is 2.33 points below Human Orchestration overall and above it on tablecloth spreading.

**Capability composition.** Fixed-location retrieval without navigation, with GPT-6 Astra as the agent and 100 trials per configuration on randomized layouts. Each configuration adds one capability to the previous one, and C3–C5 share one policy checkpoint. Time is the mean duration of successful trials, including retries before success. The robot used in this experiment is not specified in the paper. [Table 2](https://arxiv.org/pdf/2612.06958v1#page=8)

| Config. | Added capability | SR (%) | Time (s) |
| --- | --- | --- | --- |
| C1 | Agent controls the arm through inverse kinematics | 25 | 2,143 |
| C2 | AnyGrasp grasp proposals and cuRobo motion planning | 40 | 681 |
| C3 | Guidance-trained policy conditioned on agent-drawn boxes | 83 | 32 |
| C4 | Catalog reference images, with a box when no reference fits | 94 | 16 |
| C5 | Policy head and waist outputs disabled, agent controls those joints | 97 | 14 |

The authors state that this cumulative comparison does not isolate each component, and that the durations cover different successful subsets, so their ratios are not a speedup.

**Controlled comparisons and simulation.**

| Setting | Task and trials | Comparison | Result |
| --- | --- | --- | --- |
| **Real robot** · fixed-location retrieval | Unseen products, 25 trials per policy, one per product. Fine-tuned on 1,000 SKUs | Reference-guided vs text-only policy with matched demonstrations, steps and batch size | Unseen **23/25** vs 5/25. Seen 24/25 vs 18/25. With 10 and 30 SKUs, unseen 12% and 56% vs 0% and 12%. [Fig. 3](https://arxiv.org/pdf/2612.06958v1#page=9) |
| **Real robot** · store item retrieval | Trial count not specified | Reference frame sampled over the subtask prefix vs fixed to the first frame | The fixed frame is 9 points lower in SR. Absolute SR not specified. [Appendix C](https://arxiv.org/pdf/2612.06958v1#page=23) |
| **Real robot** · AGIBOT G2 · office-supply search | Five rounds, five batches of ten trials per condition in each round | Accumulated memory vs fixed empty memory | 4% → **54%** from round one to five vs 2–10%. Higher in 19 of 20 batch pairs in rounds two to five, with one tie. [Section 4.5](https://arxiv.org/pdf/2612.06958v1#page=9) |
| **Offline** · recorded executions | Completion called within ±1 s of the reference boundary. Number of records not specified | Seven detectors before and after one round of context reflection | Mean on-time rate 68.6% → 94.3%. Local Qwen3.8-27B 40% → 80% at 1.42 → 1.56 s API latency. The other six models take 4.51–25.13 s. [Table F1](https://arxiv.org/pdf/2612.06958v1#page=28) |
| **Simulation** · LIBERO-Pro | Spatial, Object, Goal and LIBERO-10 under position swap and task perturbation. Ten trials per task and condition | π₀.₅ fine-tuned on LIBERO-40 without guidance vs guidance-trained π₀.₅ with the agent | 10.75% → **60.38%**. From the literature, Harness VLA (CC) 82.4% with LIBERO-40 + LIBERO-90 data and Pigey 53.3% on six conditions. [Table G1](https://arxiv.org/pdf/2612.06958v1#page=29) |
| **Simulation** · RoboDojo · ARX-X5 dual-arm | 42 tasks in five dimensions. Episode count not specified | Top 20 of the official leaderboard. The harness row is the authors' own evaluation summary | Overall SR **56.42%** and Score 61.90 vs PyRUA-Lean 50.35% and 55.26. Precision 76.00% vs 38.25%. [Table 5](https://arxiv.org/pdf/2612.06958v1#page=11) |

For the memory study, the text and Fig. 1 give 5 × 10 trials per round, while the caption of Fig. 3 says 20 trials per group per round. For LIBERO-Pro, the policy receives agent-provided subtask guidance, and the paper does not specify whether boxes or reference images are used there. The authors note that the guided checkpoint differs from the baseline, so the gain combines guidance-conditioned training with agent execution.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**RoboDojo development.** The 56.42% follows per-task program refinement with evaluator feedback, and the authors state that the development layouts overlap the scored layouts, so development success is not an independent estimate of held-out performance. Three task histories are given. Cover blocks rose from 48/150 to 150/150 after fixed hue thresholds were replaced by a local color comparison against neighboring tabletop regions. Build tower rose from 48/50 to 50/50 after the object geometry, gripper-clearance checks and grasp search were revised. One stacking-toy version reached 90.0% on its development batch and 70.0% over 150 reevaluation episodes from three seeds, and returned to development. [Appendix A.4](https://arxiv.org/pdf/2612.06958v1#page=18) · [Table A1](https://arxiv.org/pdf/2612.06958v1#page=19)

**24-hour store deployment.** Tasks arrived from scheduled shelf inspections, detected shelf shortages and customer orders: 96 item-retrieval, 65 restocking and 29 trash-cleaning arrivals. These are case records. The authors state that the deployment does not measure throughput or establish uninterrupted autonomy. [Appendix D](https://arxiv.org/pdf/2612.06958v1#page=25) · [Table H1](https://arxiv.org/pdf/2612.06958v1#page=30)

## Further Analysis

Genie Master-Harness targets what is lost at the boundary between agent and policy: a policy that accepts only a sentence cannot use the agent's knowledge of which object and where. The reusable design is to fix the guidance format first, annotate demonstrations in that format, and train with guidance frames of varying age so that a slow agent and a fast policy can run at different rates. With the same policies and tools, agent orchestration is 2.33 points below human orchestration (78.67% vs 81.00%), so that row works as an upper bound that separates orchestration errors from policy errors. [Table 1](https://arxiv.org/pdf/2612.06958v1#page=7)

**Limitations stated by the authors.** Table 2 is cumulative, the LIBERO-Pro gain mixes guidance training with agent execution, RoboDojo development layouts overlap the scored ones, and a premature `done` or a stale memory can mislead later steps. [Section 5](https://arxiv.org/pdf/2612.06958v1#page=11)

**Limitations in my reading.** Dual-system and the harness differ in orchestrator model, guidance inputs, detector and memory at once, so the 39.84-point gap in Table 1 cannot be assigned to EEP or to guidance. Office-supply search scores 84% in Table 1, but in the memory study it starts at 4% in round one and reaches 54% in round five, and the "same initial memory" used for Table 1 is not described. [Section 4.1](https://arxiv.org/pdf/2612.06958v1#page=6) · [Section 4.5](https://arxiv.org/pdf/2612.06958v1#page=9)

**Proposed check.** Run the six tasks with the harness's agent, detector and memory but with a policy trained on subtask instructions only, and report the per-task trial counts and the content of the initial memory. The remaining gap to 78.67% would measure what guidance adds inside the full workflow.

### Related Papers

- [How LoopROS turns failures into rules and motion tools](/paper/p/2612.16642/)
- [How COHERE reuses tools across seemingly unrelated tasks](/paper/p/2612.27471/)
- [What carries over between workdays in Robot Daily Exam](/paper/p/2612.15352/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Tool call이 끝났다는 사실만으로는 물리적인 목표가 달성됐는지 알 수 없다. Subtask 문장만 따르는 policy는 agent가 알고 있는 "어디에서, 어떤 물체를"이라는 정보를 쓰지 못한다. Dual-system baseline에서는 VLM이 policy에 줄 subtask 문장만 다시 쓴다.
- **기여.** Genie Master-Harness는 coding agent와 robot policy를 Embodied Execution Protocol(EEP)로 연결한다. EEP는 capability call, policy guidance, physical feedback, call 사이에 유지하는 task state를 다루는 네 개의 contract다. Reflection은 실행 기록을 long-term memory로 정리한다.
- **Novelty.** Guidance interface, demonstration annotation, policy input이 하나의 형식을 공유한다. 이전 head-camera frame 위에 그린 box나 point, object reference image, 세부 language가 그 형식이다. Training 때는 annotation을 그린 frame을 subtask 시작부터 현재 step 사이에서 sampling해, policy가 자신의 observation보다 오래된 guidance로도 동작하게 한다.
- **검증.** AGIBOT G1, AGIBOT G2, ARX AC ONE으로 수행한 real-world task 6개에서 macro-averaged success rate는 78.67%였다. Dual-system은 38.83%, 같은 policy와 tool을 사람이 orchestration한 조건은 81.00%였다. 제품 1,000종으로 fine-tuning한 뒤 reference-guided policy는 unseen 제품 25개 중 23개를, text-only policy는 5개를 가져왔다.
- **한계.** EEP만 제거한 실험은 없고, Dual-system과의 비교에서는 orchestrator, guidance, detector, memory가 함께 바뀐다. Table 1에는 task별 trial 수가 없고 control rate와 action space도 보고되지 않았으며, 논문에는 code link와 call schema가 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

Genie Master-Harness는 속도가 다른 두 loop로 동작한다. Coding agent는 어떤 robot capability를 call하고 어떤 guidance를 붙일지 정한다. π₀.₅에서 fine-tuning한 policy는 그 guidance가 고정된 동안 새 observation으로 action을 계속 생성하고, VLM detector는 해당 step이 끝났는지 알려 준다. Embodied Execution Protocol(EEP)은 두 loop를 잇는 interface다. [Section 3](https://arxiv.org/pdf/2612.06958v1#page=3)

**EEP의 네 contract.** *Capability*는 agent에 tool을 노출하는 표준인 Model Context Protocol(MCP)을 따라 각 tool의 description, input parameter, result를 제공한다. Domain tool은 capability를 workflow로 묶는다. 예를 들어 item retrieval은 `navigation`, `pick`, `place`로 구성된다. Embodiment 구현은 각 capability를 특정 robot의 policy, controller, observation interface에 연결한다. *Guidance*는 subtask instruction과 policy의 실행 조건을 전달한다. *Feedback*은 observation, state, success 또는 error evidence를 돌려준다. *Continuity*는 robot assignment, 확인된 progress, dependency, 끝나지 않은 작업을 Task Context에 담아 call 사이에 유지한다. 논문은 interface의 의미를 설명할 뿐 call schema나 실제 call log는 공개하지 않았다. [Section 3.1](https://arxiv.org/pdf/2612.06958v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.06958v1#page=20)

| 구성요소 | 입력 | 출력 | 학습 여부 |
| --- | --- | --- | --- |
| **Coding agent.** 기본 설정은 Codex에서 실행하는 GPT-5.6 Sol | Task 요청, tool description, 이미 촬영된 camera frame, detector evidence, Task Context, long-term memory | Subtask instruction `ℓ`과 guidance `g`를 담은 capability call | Parameter는 고정이다. Memory text만 바뀐다 |
| **Action policy.** π₀.₅에서 fine-tuning | 현재 camera view `o_t`, robot state `s_t`, `ℓ`, 가장 최근의 guidance `g_t`. Visual guidance는 image 한 장을 추가로 쓴다 | Action 30개를 예측하는 action chunk | Guidance 형식으로 annotation한 demonstration으로 fine-tuning한다 |
| **Success/error detector.** Local에서 serving하는 Qwen3.8-VL-27B | Observation과 completion criteria | `not_started`, `in_progress`, `done` 또는 error | Training 여부는 논문에 명시되지 않음. Reflection이 prompt context를 수정한다 |
| **Reflection과 memory** | Task별 기록, 결과, corrective note를 담은 temporary memory | Long-term rule. 부록 예시는 이전 round와 비교해 NEW, REFINED, RETAINED로 표시한다 | Text만 다루며 round 사이에 정리한다 |

**Policy가 읽는 input.** Policy는 `(o_t, s_t, ℓ, g_t)`를 condition으로 받아 `π_θ`에서 action 또는 action chunk `â_t`를 sampling한다. 편의점 사례 기록에서 observation은 head view 하나와 wrist view 두 개다. Guidance는 세 가지 형식으로 학습하며, 각 형식은 나중에 agent가 쓰는 것과 같은 형식으로 demonstration에 annotation한다. [Eq. 1](https://arxiv.org/pdf/2612.06958v1#page=5) · [Table C1](https://arxiv.org/pdf/2612.06958v1#page=24)

| Guidance | Training annotation | Inference에서 agent가 주는 input |
| --- | --- | --- |
| **Spatial cue** | Keyframe에 붙인 box와 point를 SAM 3 등 tracking model로 모든 frame에 확장한다. 좌표는 image width와 height로 normalize해 head-camera frame 위에 그린다 | Target 영역을 가리키는 box, 또는 grasp, contact, placement 위치를 가리키는 point. 이미 촬영된 head-camera frame 위에 그린다 |
| **Object reference** | Target 제품의 catalog image를 해당 target의 observation, action과 짝짓는다. Generative augmentation으로 style을 바꾼다 | `Pick the item shown in <image>.`처럼 쓰는 reference image. Reference는 어떤 물체인지를, 현재 observation은 그 물체가 어디 있는지를 알려 준다 |
| **DensePrompt** | Demonstration video, action, instruction에서 만든 세부 language | "Approach and grasp the object from the right at roughly 45°" 같은 선택적 text |

Agent는 적합한 object reference를 먼저 쓰고, 없으면 spatial cue를 그린다. Agent가 생성한 trajectory는 저자들의 test에서 정확도가 부족해 제외했다. DensePrompt만 분리한 실험은 보고되지 않았다. [Section 3.2](https://arxiv.org/pdf/2612.06958v1#page=5)

{% assign guidance_figure = page.figures[1] %}
{% include paper-figure.html figure=guidance_figure lang="ko" %}

**Training.** Policy는 표준 π₀.₅ fine-tuning recipe에 guidance input을 추가해 학습하며, 별도의 loss는 설명되지 않았다. 16대의 NVIDIA H100 GPU로 여러 task를 co-training한다. Agent와 policy를 함께 학습하지는 않으며, π₀.₅의 어떤 parameter를 update하고 어떤 것을 freeze하는지는 논문에 명시되지 않았다. 학습한 모든 policy는 총 길이가 같은 demonstration dataset을 쓴다. Data의 절대량, 수집 방법, image resolution, action representation, control rate는 논문에 명시되지 않았다. [Table C2](https://arxiv.org/pdf/2612.06958v1#page=24)

**Temporal-offset augmentation.** Agent는 이전에 촬영된 frame에 box를 그리고, policy는 그동안 새 frame을 계속 본다. `t0`에 시작한 subtask의 frame `t`에서 training sample을 만들 때, reference index `τ`를 `{t0, …, t}`에서 sampling하고 frame `τ`의 annotated image를 `t` 시점의 observation, action과 짝짓는다. Inference에서 policy는 가장 최근의 update를 유지한다. 즉 `g_t = g̃_{j(t)}`, `j(t) = max{j : b_j ≤ t}`이고 `b_j`는 update `j`를 쓸 수 있게 된 observation frame이다. Subtask를 시작할 때는 guidance가 비어 있을 수 있다. [Appendix C](https://arxiv.org/pdf/2612.06958v1#page=23)

**Item retrieval task 하나를 요청부터 memory까지 따라가기.** 아래 단계는 논문이 설명한 편의점 workflow를 따른다.

1. **요청.** 매장 app이나 delivery platform으로 들어온 고객 주문이 retrieval task를 만든다. 모든 제품은 reference image, shelf location과 함께 store catalog에 등록돼 있다. Agent는 image를 policy guidance로, location을 task context로 가져오고, 필요한 capability를 가진 사용 가능한 robot에 task를 배정한다. 매장에서는 AGIBOT G2 한 대와 ARX AC ONE 한 대를 쓴다. [Appendix B.2](https://arxiv.org/pdf/2612.06958v1#page=21) · [Table D1](https://arxiv.org/pdf/2612.06958v1#page=25)
2. **Capability call.** Workflow는 `navigation`, `pick`, `place`를 call한다. 전체 비교 실험에서는 navigation과 manipulation을 모두 policy가 수행하며, harness의 SLAM navigation interface는 쓰지 않았다. 사례 기록에 실린 pick instruction은 `Pick the item shown in <G1> from the shelf and place it in the basket.`이고 `<G1>`이 catalog image다. 쓰레기를 치울 때는 agent가 head-camera frame에 빨간 box를 그린다. [Table H1](https://arxiv.org/pdf/2612.06958v1#page=30)
3. **Policy 실행.** Policy는 현재 head view와 wrist view, robot state, instruction, guidance image를 읽고 action chunk를 출력한다. Agent가 update하기 전까지는 같은 guidance를 유지한 채 새 observation으로 계속 실행한다. 예측한 action 30개 중 몇 개를 실행한 뒤 다시 inference하는지, control rate, agent의 응답 시간은 논문에 명시되지 않았다.
4. **Feedback.** Detector는 자체 assessment index마다 invocation을 `not_started`, `in_progress`, `done` 중 하나로 판정한다. 이 index는 policy step과 일치하지 않아도 된다. `done`이 두 번 연속 나오면 invocation이 끝난다. 그러면 agent가 progress를 Task Context에 기록하고 다음 call을 보낸다. [Eq. 4](https://arxiv.org/pdf/2612.06958v1#page=28)
5. **Failure와 interruption.** Recovery가 가능한 local error가 나오면 guidance를 고쳐 다시 call한다. 이후 단계의 prerequisite이나 coordination을 무효로 만드는 failure면 agent가 남은 action list를 수정한다. 새 요청이 작업을 중단시킬 수도 있다. Hosting guests task에서는 robot 두 대가 하던 일을 멈추고 bath towel을 가져온 뒤, Task Context에 남아 있는 미완료 작업을 이어서 한다. [Appendix F](https://arxiv.org/pdf/2612.06958v1#page=28) · [Appendix B.1](https://arxiv.org/pdf/2612.06958v1#page=21)
6. **Memory.** Temporary memory는 task마다 기록, 결과, corrective note를 저장한다. Reflection은 online monitoring과 분리돼 asynchronous하게 실행되며, round 사이에 다시 쓸 rule을 long-term memory로 정리한다. 그 뒤 temporary memory는 비운다. 기록된 rule 하나는 earphone case를 잘못 인식한 뒤에 생겼고, 은백색의 둥근 외형을 가까이에서 확인하라는 내용이다. [Appendix E](https://arxiv.org/pdf/2612.06958v1#page=25)

**RoboDojo에서의 구현.** RoboDojo simulation benchmark에서는 같은 contract를 code로 구현한다. Coding agent는 task마다 ARX-X5 dual-arm robot용 Python generator `run(ctx)`를 작성한다. 이 program은 head camera와 wrist camera 두 대의 RGB image, joint angle, gripper reading, end-effector pose, instruction을 `ctx.rgb`, `ctx.q`, `ctx.g`, `ctx.ee`, `ctx.instruction`으로 읽는다. `move`, `goto`, `grip`, `hold`, `move_joints` 같은 motion helper는 joint target과 gripper target을 정하고 control step을 yield한다. Yield할 때마다 runtime이 command를 simulator에 보내고 다음 observation을 돌려준다. Target 위치는 program이 직접 추정해야 하며, success flag, score, layout identifier, seed는 program의 input이 아니다. Plan이나 recovery가 소진되면 program은 task가 선언한 checkpoint에서 action policy에 control을 넘길 수 있고, 그 뒤로는 episode가 끝날 때까지 policy가 robot을 제어한다. 이 policy가 무엇인지, handoff가 얼마나 자주 일어나는지는 논문에 명시되지 않았다. [Appendix A.1–A.2](https://arxiv.org/pdf/2612.06958v1#page=15)

**Recursive self-improvement(RSI).** Agent는 evaluation 사이에 이 program을 수정한다. 선택한 task configuration과 seed로 `eval.sh`를 실행하고, 자신의 log와 RoboDojo evaluator의 success flag, score를 함께 읽는다. 그런 다음 failure를 stage별로 묶고, hypothesis를 세우고, candidate를 작성해 parent와 candidate를 같은 layout에서 다시 실행한다. Objective, 사용할 수 있는 정보, evaluation budget, acceptance rule은 사람이 정하고 최종 acceptance도 사람이 한다. [Appendix A.3–A.4](https://arxiv.org/pdf/2612.06958v1#page=17)

## 실행 조건과 결과

**Real-robot protocol.** Task 6개는 저자들이 정의했고 AGIBOT G1, AGIBOT G2, ARX AC ONE으로 layout을 randomize해 실행했다. Item retrieval, restocking, cleaning은 제품이 1,000종이 넘는 편의점에서 진행한다. 이 비교의 모든 policy는 같은 base model과 같은 demonstration data에서 training step과 learning rate를 맞춰 fine-tuning했고, input 구성마다 따로 학습했다. Human evaluator가 두 metric을 채점한다. Success rate(SR)는 task 전체 goal을 달성한 trial의 비율이다. Task completion(TC)은 미리 정한 동일 가중치 subgoal의 process score를 평균한 값이며, 뚜렷한 collision이나 반복 시도 끝에 완료한 subgoal은 0.5점이다. Retry는 허용된다. Robot이 recovery할 수 없는 상태가 되거나, 다른 물체를 고르거나, 잘못된 위치에 놓거나, 사람의 물리적 도움이 필요하면 그 trial은 failure다. Task별 수치는 "groups of trials"의 평균이고 group의 크기는 논문에 명시되지 않았다. [Section 4.2](https://arxiv.org/pdf/2612.06958v1#page=6) · [Table B1](https://arxiv.org/pdf/2612.06958v1#page=20)

비교한 workflow는 네 가지다. Vanilla VLA는 task 전체 instruction 하나만 받는다. Dual-system은 fine-tuning한 Qwen3.8-VL-27B가 subtask instruction을 쓰고 policy가 다른 guidance 없이 이를 따른다. 나머지는 Genie Master-Harness와 Human Orchestration이며, Human Orchestration에서는 같은 policy, guidance, tool을 쓰되 사람이 task를 나누고 completion을 판단하고 instruction을 바꾼다.

| Task와 robot, SR (%) | Vanilla VLA | Dual-system | Harness | Human Orch. |
| --- | --- | --- | --- | --- |
| Hosting guests · G2 한 대, G1 두 대 | 0 | 18 | 45 | 50 |
| Tablecloth spreading · ARX AC ONE 두 대 | 15 | 25 | 60 | 55 |
| Office-supply search · G2 한 대 | 0 | 32 | 84 | 95 |
| Item retrieval · G2와 ARX AC ONE | 20 | 40 | 93 | 95 |
| Restocking · G2와 ARX AC ONE | 53 | 58 | 95 | 96 |
| Cleaning · ARX AC ONE 한 대 | 25 | 60 | 95 | 95 |
| **Overall SR**, unweighted mean | 18.83 | 38.83 | **78.67** | 81.00 |
| **Overall TC** | 55.68 | 61.31 | **89.71** | 91.17 |

출처: [Table 1](https://arxiv.org/pdf/2612.06958v1#page=7). 같은 policy와 tool을 쓸 때 harness의 overall SR은 Human Orchestration보다 2.33%p 낮고, tablecloth spreading에서는 더 높다.

**Capability composition.** Navigation 없이 고정된 위치에서 retrieval을 수행했다. Agent는 GPT-6 Astra이고, configuration마다 layout을 randomize해 100 trial을 실행했다. 각 configuration은 앞 configuration에 capability를 하나씩 더한 것이며 C3–C5는 같은 policy checkpoint를 쓴다. Time은 성공한 trial의 평균 소요 시간이고 성공 전의 retry를 포함한다. 이 실험에 쓴 robot은 논문에 명시되지 않았다. [Table 2](https://arxiv.org/pdf/2612.06958v1#page=8)

| Config. | 추가한 capability | SR (%) | Time (s) |
| --- | --- | --- | --- |
| C1 | Agent가 inverse kinematics로 arm을 직접 제어 | 25 | 2,143 |
| C2 | AnyGrasp grasp proposal과 cuRobo motion planning | 40 | 681 |
| C3 | Agent가 그린 box를 condition으로 받는 guidance-trained policy | 83 | 32 |
| C4 | Catalog reference image. 맞는 reference가 없으면 box | 94 | 16 |
| C5 | Policy의 head, waist output을 끄고 agent가 그 joint를 제어 | 97 | 14 |

저자들은 이 cumulative 비교가 component별 기여를 분리하지 않으며, time은 서로 다른 성공 trial 집합의 평균이므로 그 비율을 speedup으로 볼 수 없다고 밝혔다.

**Controlled comparison과 simulation.**

| 환경 | Task와 trial | 비교 조건 | 결과 |
| --- | --- | --- | --- |
| **Real robot** · 고정 위치 retrieval | Unseen 제품. Policy당 25 trial, 제품당 1회. 1,000 SKU로 fine-tuning | Reference-guided policy와 text-only policy. Demonstration, step, batch size를 맞췄다 | Unseen **23/25** 대 5/25. Seen 24/25 대 18/25. 10 SKU와 30 SKU에서는 unseen 12%, 56% 대 0%, 12%. [Fig. 3](https://arxiv.org/pdf/2612.06958v1#page=9) |
| **Real robot** · 편의점 item retrieval | Trial 수는 명시되지 않음 | Reference frame을 subtask prefix에서 sampling한 policy와 첫 frame으로 고정한 policy | 첫 frame으로 고정하면 SR이 9%p 낮다. SR의 절대값은 명시되지 않음. [Appendix C](https://arxiv.org/pdf/2612.06958v1#page=23) |
| **Real robot** · AGIBOT G2 · office-supply search | 5 round. Round마다 조건당 10 trial씩 5 batch | Accumulated memory와 fixed empty memory | Round 1에서 5까지 4% → **54%**. Fixed empty memory는 2–10%. Round 2–5의 batch 쌍 20개 중 19개에서 더 높고 1개는 동률. [Section 4.5](https://arxiv.org/pdf/2612.06958v1#page=9) |
| **Offline** · 기록된 실행 | Reference boundary의 ±1 s 안에 completion을 판정하면 on-time. Record 수는 명시되지 않음 | Detector 7종, context reflection 1 round 전후 | 평균 on-time rate 68.6% → 94.3%. Local Qwen3.8-27B는 40% → 80%, API latency 1.42 → 1.56 s. 나머지 6개 model은 4.51–25.13 s. [Table F1](https://arxiv.org/pdf/2612.06958v1#page=28) |
| **Simulation** · LIBERO-Pro | Spatial, Object, Goal, LIBERO-10에 position swap과 task perturbation. Task와 condition마다 10 trial | Guidance 없이 LIBERO-40으로 fine-tuning한 π₀.₅와, guidance로 학습한 π₀.₅에 agent를 붙인 구성 | 10.75% → **60.38%**. 문헌에 보고된 값으로 Harness VLA (CC)는 LIBERO-40 + LIBERO-90 data에서 82.4%, Pigey는 6개 condition에서 53.3%. [Table G1](https://arxiv.org/pdf/2612.06958v1#page=29) |
| **Simulation** · RoboDojo · ARX-X5 dual-arm | 5개 dimension의 42 task. Episode 수는 명시되지 않음 | Official leaderboard 상위 20개. Harness 행은 저자들의 자체 evaluation summary | Overall SR **56.42%**, Score 61.90. PyRUA-Lean은 50.35%, 55.26. Precision은 76.00% 대 38.25%. [Table 5](https://arxiv.org/pdf/2612.06958v1#page=11) |

Memory 실험의 trial 수는 본문과 Fig. 1에서는 round당 5 × 10이고, Fig. 3의 caption에서는 round마다 group당 20 trial이다. LIBERO-Pro에서 policy는 agent가 주는 subtask guidance를 받으며, box나 reference image를 썼는지는 논문에 명시되지 않았다. 저자들은 guidance로 학습한 checkpoint가 baseline과 다르므로 이 향상에는 guidance-conditioned training과 agent 실행의 효과가 함께 들어 있다고 밝혔다.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**RoboDojo development.** 56.42%는 evaluator feedback으로 task별 program을 다듬은 뒤의 수치다. 저자들은 development layout이 scored layout과 겹치므로 development success가 held-out 성능의 독립적인 추정치가 아니라고 밝혔다. Task 이력은 세 가지가 실려 있다. Cover blocks는 고정된 hue threshold를 주변 tabletop 영역과의 local color comparison으로 바꾼 뒤 48/150에서 150/150으로 올랐다. Build tower는 object geometry, gripper-clearance check, grasp search를 고친 뒤 48/50에서 50/50으로 올랐다. Stacking toy의 한 version은 development batch에서 90.0%였지만 seed 3개의 reevaluation episode 150개에서는 70.0%였고, 다시 development로 돌아갔다. [Appendix A.4](https://arxiv.org/pdf/2612.06958v1#page=18) · [Table A1](https://arxiv.org/pdf/2612.06958v1#page=19)

**24시간 편의점 deployment.** Task는 정기 shelf inspection, 감지된 shelf shortage, 고객 주문에서 생겼고 item retrieval 96건, restocking 65건, trash cleaning 29건이 도착했다. 이 수치는 사례 기록이다. 저자들은 이 deployment가 throughput을 측정하거나 중단 없는 autonomy를 입증하지 않는다고 밝혔다. [Appendix D](https://arxiv.org/pdf/2612.06958v1#page=25) · [Table H1](https://arxiv.org/pdf/2612.06958v1#page=30)

## 추가 분석

Genie Master-Harness가 겨냥한 문제는 agent와 policy의 경계에서 사라지는 정보다. 문장만 받는 policy는 agent가 아는 "어떤 물체를, 어디에서"를 쓸 수 없다. 가져갈 설계는 guidance 형식을 먼저 정하고, demonstration을 그 형식으로 annotation하고, 서로 다른 시점에 찍힌 guidance frame으로 학습해 느린 agent와 빠른 policy가 서로 다른 속도로 돌 수 있게 하는 것이다. 같은 policy와 tool을 쓸 때 agent의 orchestration은 사람의 orchestration보다 2.33%p 낮다(78.67% 대 81.00%). 따라서 이 행은 orchestration error와 policy error를 나누어 보는 upper bound로 쓸 수 있다. [Table 1](https://arxiv.org/pdf/2612.06958v1#page=7)

**저자가 밝힌 한계.** Table 2는 cumulative 비교이고, LIBERO-Pro의 향상에는 guidance training과 agent 실행이 섞여 있으며, RoboDojo의 development layout은 scored layout과 겹친다. 너무 이른 `done` 판정이나 오래된 memory는 이후 단계를 잘못 이끌 수 있다. [Section 5](https://arxiv.org/pdf/2612.06958v1#page=11)

**필자가 읽어낸 한계.** Dual-system과 harness는 orchestrator model, guidance input, detector, memory가 한꺼번에 다르므로 Table 1의 39.84%p 차이를 EEP나 guidance의 효과로 돌릴 수 없다. Office-supply search는 Table 1에서 84%인데 memory 실험에서는 round 1에 4%로 시작해 round 5에 54%가 되며, Table 1에 쓴 "same initial memory"의 내용은 설명되지 않았다. [Section 4.1](https://arxiv.org/pdf/2612.06958v1#page=6) · [Section 4.5](https://arxiv.org/pdf/2612.06958v1#page=9)

**확인 제안.** Harness의 agent, detector, memory는 그대로 두고 subtask instruction만으로 학습한 policy를 붙여 task 6개를 실행하고, task별 trial 수와 initial memory의 내용을 함께 보고한다. 그러면 78.67%와의 차이가 전체 workflow 안에서 guidance가 더하는 효과를 보여 준다.

### 관련 논문

- [LoopROS가 실패 기록을 규칙과 동작 도구로 바꾸는 과정](/paper/p/2612.16642/)
- [COHERE가 서로 다른 과제에서 도구를 재사용하는 과정](/paper/p/2612.27471/)
- [Robot Daily Exam에서 다음 작업일까지 남는 기록과 기술](/paper/p/2612.15352/)
