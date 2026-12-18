---
layout: paper-brief
nav_exclude: true
section: paper
title: "Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution"
description: "A Qwen3-8B model uses robot state and history to choose whether to repair, replan or stop. It chose the right response to 28 of 30 execution failures on a real robot."
paper_id: arxiv:2612.06597
permalink: /paper/p/2612.06597/
comment_id: paper-2612.06597
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors: [Gyuree Kang, David Hyunchul Shim]
affiliations: ["School of Electrical Engineering, Korea Advanced Institute of Science and Technology (KAIST)"]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06597v1
aliases: [Context-Aware Failure Recovery, Plan Critic, Failure Recovery Model]
resource_links: []
summary: "A mobile-manipulation agent sends both plan-validation failures and execution failures to one Qwen3-8B recovery model, which classifies repair, replan or terminate and, for a repair, picks a corrective primitive and ranks its parameters among candidates from the context. It reached 87.0% overall accuracy on 100 held-out failure contexts at 0.025 s per sample, and on a real robot it resolved 59 of 60 planning violations and chose the correct response to 28 of 30 execution failures."
summary_ko: "Mobile manipulation agent가 plan validation failure와 execution failure를 Qwen3-8B 기반 recovery model 하나로 보낸다. 이 model은 repair·replan·terminate를 분류하고, repair이면 corrective primitive를 고른 뒤 context에서 뽑은 candidate 중에서 parameter를 ranking한다. Held-out failure context 100개에서 overall accuracy 87.0%(sample당 0.025 s)를 기록했고, real robot에서는 planning violation 60건 중 59건을 해소하고 execution failure 30건 중 28건에서 올바른 대응을 골랐다."
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, contribution.system, system.hierarchical-policy, role.planner, role.verifier, role.critic, role.executor, agent.failure-recovery, agent.replanning, agent.skill-library, agent.self-verification, family.vlm, family.llm, learning.supervised-learning, action.discrete-skill, modality.language, scenario.long-horizon, task.mobile-manipulation, goal.robustness]
featured_tags: [agent.failure-recovery, lineage.qwen-based, embodiment.mobile-manipulator, protocol.offline-evaluation]
conditions:
  - label: "Failure recovery model · frozen Qwen3-8B with LoRA · strategy and action classification plus candidate ranking"
    source: "Section III-D, Eqs. 4–11 and Section IV-C"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, adapt.lora, adapt.frozen-backbone, adapt.module-addition, trainstage.fine-tuning, backbone.transformer, taskgen.classification, datasource.simulation-data, datasource.real-world-data]
  - label: "Task planner · GPT-5.5 without robot-specific fine-tuning · Plan Critic rollout over preconditions and effects"
    source: "Sections III-A and III-B, Eqs. 1–3 and Fig. 1"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free]
    sensors:
      - [modality.rgb, use.planner-input]
  - label: "Offline test · 100 held-out failure contexts · Proposed 87.0% overall, 0.025 s per sample"
    source: "Table I and Section IV-B"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, taskgen.classification, metric.latency]
  - label: "Offline test · same model without predicate supervision 80.0%, 0.024 s"
    source: "Table I and Section IV-B"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, metric.latency]
  - label: "Offline test · Fine-Tuned Qwen3-8B generating the full output 70.0%, 0.277 s"
    source: "Table I and Section IV-B"
    tags: [methodrole.baseline, modelname.qwen, adapt.lora, trainstage.fine-tuning, ablation.data-matched, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, metric.latency]
  - label: "Offline test · zero-shot GPT-5.5 API 57.0%, 6.05 s"
    source: "Table I and Section IV-B"
    tags: [methodrole.baseline, trainstage.training-free, exposure.zero-shot, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
  - label: "Offline test · Graph-based Recovery 52.0%, 0.0004 s"
    source: "Table I and Section IV-B"
    tags: [methodrole.baseline, trainstage.training-free, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
  - label: "Real robot · AgileX Ranger Mini 3.0, Kinova Gen3, RH-P12-RN gripper · planning-stage recovery 59/60"
    source: "Section V-B and Table II"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, evalenv.real-robot, embodiment.mobile-manipulator, armmodel.kinova-gen3, armcount.single-arm, unseen.unseen-scene, unseen.unseen-instruction, unseen.unseen-object, evalcoverage.multi-task-evaluation, metric.recovery-rate]
  - label: "Real robot · same platform · execution-stage recovery 28/30"
    source: "Section V-B and Table II"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.llm, evalenv.real-robot, embodiment.mobile-manipulator, armmodel.kinova-gen3, armcount.single-arm, task.pick-and-place, task.handover, execution.closed-loop, protocol.closed-loop-rollout, unseen.unseen-scene, unseen.unseen-instruction, unseen.unseen-object, evalcoverage.multi-task-evaluation, metric.recovery-rate]
  - label: "Real robot · multi-floor coffee delivery demonstration"
    source: "Fig. 3"
    tags: [evalenv.real-robot, embodiment.mobile-manipulator, armmodel.kinova-gen3, task.handover, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.06597/images/context-aware-recovery-system-overview.jpg
    alt:
      en: "Block diagram with a Task Planner, Plan Critic, Action Executor and Failure Recovery Model inside an Agent Core, a state and history store above, an Action Library and robot on the right, and a Perception block below."
      ko: "Agent Core 안의 Task Planner, Plan Critic, Action Executor, Failure Recovery Model과 위쪽의 state·history 저장소, 오른쪽의 Action Library와 로봇, 아래쪽의 Perception block을 그린 block diagram."
    caption:
      en: "Follow the red dashed arrows. A plan failure from the Plan Critic and an execution failure from the Action Executor enter the same Failure Recovery Model, and the green dashed arrow returns its strategy and recovery action to the Task Planner. Blue arrows are the failure-free path from the plan to the Action Library."
      ko: "빨간 점선 화살표를 따라가면 된다. Plan Critic의 plan failure와 Action Executor의 execution failure가 같은 Failure Recovery Model로 들어가고, 초록 점선 화살표가 strategy와 recovery action을 Task Planner로 돌려보낸다. 파란 화살표는 failure가 없을 때 plan이 Action Library까지 가는 경로다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.06597v1#page=3
  - image: /paper/p/2612.06597/images/context-aware-recovery-model-architecture.jpg
    alt:
      en: "Six-field input text feeding a Qwen3-8B context encoder with LoRA adapters, whose hidden state h goes to predicate, strategy and action heads and to a parameter fuser, while a candidate list passes through a MiniLM encoder to a slot scorer that outputs the repair action."
      ko: "여섯 field의 input text가 LoRA adapter를 붙인 Qwen3-8B context encoder로 들어가고, hidden state h가 predicate·strategy·action head와 parameter fuser로 가며, candidate list는 MiniLM encoder를 거쳐 slot scorer로 들어가 repair action을 내는 구조."
    caption:
      en: "Read left to right. The six text fields become one hidden state h, which feeds all three heads and the parameter fuser. The red arrows carry the chosen action and its distribution into the fuser, so each slot query q_j depends on that action. The candidate list bypasses the context encoder and is embedded by MiniLM before the slot scorer."
      ko: "왼쪽에서 오른쪽으로 읽는다. 여섯 text field가 hidden state h 하나로 압축되어 세 head와 parameter fuser에 모두 들어간다. 빨간 화살표는 고른 action과 그 distribution을 fuser에 넣으므로 slot query q_j가 action에 따라 달라진다. Candidate list는 context encoder를 거치지 않고 MiniLM으로 따로 embedding된 뒤 slot scorer에 들어간다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06597v1#page=4
  - image: /paper/p/2612.06597/images/context-aware-recovery-coffee-delivery.jpg
    alt:
      en: "Nine frames from a multi-floor coffee delivery by a mobile manipulator, each labeled with the primitive being executed, from GoTo(elevator) to Hand(coffeebox)."
      ko: "Mobile manipulator의 multi-floor coffee delivery에서 뽑은 frame 9개. Frame마다 GoTo(elevator)부터 Hand(coffeebox)까지 실행 중인 primitive가 적혀 있다."
    caption:
      en: "Read the frames row by row. Approach(coffeebox) in the fourth frame is the corrective primitive that the recovery model issued after a failed grasp, and Pick(coffeebox) follows it. This is one successful run of Task 3 and does not give a success rate."
      ko: "Frame을 행 순서대로 읽는다. 넷째 frame의 Approach(coffeebox)는 grasp가 실패한 뒤 recovery model이 낸 corrective primitive이고, 그 뒤에 Pick(coffeebox)가 이어진다. Task 3이 성공한 run 하나이며 success rate를 보여 주는 그림은 아니다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.06597v1#page=7
---

## At a Glance

- **Problem.** An agent that pairs a VLM planner with pre-built robot skills can detect a failure and even explain it, but that does not settle whether to patch the current plan, plan again or stop. Sending every failure back to the generative planner repeats plan generation, and free-form corrections can name actions or parameters that the robot's action interface or current state does not support.
- **Contribution.** One learned recovery model handles two kinds of failure in a single format: precondition violations that a symbolic Plan Critic finds before execution, and failures that the Action Executor reports during execution.
- **Novelty.** Recovery is cast as structured prediction instead of text generation. A frozen Qwen3-8B with LoRA adapters classifies the strategy (repair, replan or terminate) and one of 20 corrective primitives, then ranks parameter candidates taken from the execution history and state, conditioned on the chosen primitive.
- **Evidence.** On 100 held-out failure contexts labeled by annotation rules, overall accuracy was 87.0%, against 70.0% for the same backbone fine-tuned to generate the answer and 57.0% for zero-shot GPT-5.5, at 0.025 s per sample. On a real mobile manipulator across three tasks, the model resolved 59 of 60 planning violations and chose the correct response to 28 of 30 execution failures.
- **Limitation.** The method comparison is offline on 100 samples. On the robot only the proposed system ran, and the paper counts recovery decisions without reporting a task success rate or a run without the recovery model.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The system keeps a pretrained planner and existing robot skills as they are and connects them through two failure loops that share one trained model. A *primitive* is a pre-built skill called by name with parameters, such as `GoTo(kitchen)`, `TakeElevator(2)` or `Pick(cup)`. Every plan and every correction is a sequence of primitives. [Section III-A](https://arxiv.org/pdf/2612.06597v1#page=2) · [Fig. 1](https://arxiv.org/pdf/2612.06597v1#page=3)

| Component | Input | Output |
| --- | --- | --- |
| **Task Planner.** GPT-5.5, a vision-language model (VLM) used without robot-specific fine-tuning | Goal `g`, symbolic robot state `s_t`, environment information `E_t`, execution history `H_t`, the list of primitives and the current scene image | Plan `π = [u_1, …, u_N]`. Each step `u_i = α_i(o_i)` is a primitive `α_i` with parameters `o_i` |
| **Plan Critic.** A rule check that is not learned | The plan, the current state, and the precondition and effect of each primitive | The validated plan, or the first failing step with the simulated state before it and an error message |
| **Action Executor.** Existing primitive policies | One validated step | The observed outcome and the updated state, or the failed action with an error message |
| **Failure Recovery Model.** The only part trained in this work | The failure context `x_f` as text and a candidate list | A strategy and, for a repair, one primitive with its parameters |

**Inputs.** `g` is the natural-language goal. `s_t` holds the robot's location and floor, its hand occupancy and the states of relevant objects. `E_t` holds known locations, floor connectivity and relevant entities. `H_t` is the execution history, which includes past actions and their parameters. A parameter is an object, a place or a floor. The paper does not specify the camera, its mounting or resolution, any other sensor, how often the state is refreshed, or how the state is written as text. It names ten primitives in the text and figures (`GoTo`, `TakeElevator`, `LookFor`, `Pick`, `Place`, `Open`, `Press`, `Load`, `Approach`, `Hand`) but does not list all 20 or their preconditions. Fig. 1 also draws a Task Memory store that the text does not describe. [Section III-B](https://arxiv.org/pdf/2612.06597v1#page=2)

The steps below follow Task 3 of the robot experiment, in which the robot fetches a coffee from a cafe on the second floor and hands it to a user in a meeting room on the third floor.

1. **Plan.** GPT-5.5 first writes language-level steps, which are mapped to primitives. Action names and parameter types are checked against the primitive interface. The paper does not print the initial plan. The frames in Fig. 3 show the executed primitives `GoTo(elevator)`, `TakeElevator(2)`, `GoTo(cafe)`, `Approach(coffeebox)`, `Pick(coffeebox)`, `GoTo(elevator)`, `TakeElevator(3)`, `GoTo(meeting_room)` and `Hand(coffeebox)`. [Eq. 1](https://arxiv.org/pdf/2612.06597v1#page=3)
2. **Validate before moving.** Each primitive `α` has a precondition `Pre_α(s, o)` and an effect `Eff_α(s, o)`. The precondition is a conjunction of symbolic predicates, which are true-or-false conditions on the state, and the effect is the state expected after success. For example, `Pick(obj)` requires the object to be visible and reachable with an empty hand, and its effect marks the object as held. Starting from the current state, the Plan Critic checks the precondition of step 1, applies its effect, and checks step 2 on the updated state, so earlier steps decide whether later ones are applicable. At the first violated precondition it stops and reports the failed step, the action, the simulated state just before it and an error message that describes the violation. This is a *planning failure*. The check covers symbolic consistency only, and physical feasibility is left to the executor. [Eqs. 2–3](https://arxiv.org/pdf/2612.06597v1#page=3)
3. **Execute and observe.** The Action Executor passes each validated step to a primitive policy that encapsulates perception, geometry, motion planning and control. After each primitive it updates the robot and environment states from the observed outcome. A failure in perception, motion planning or physical execution comes back as the failed action and an error message, and an outcome that contradicts the expected effect is also treated as a failure. This is an *execution failure*. In the delivery run, a grasp of the coffee box failed. The paper does not specify which signals decide that a primitive succeeded. [Section III-C](https://arxiv.org/pdf/2612.06597v1#page=3)
4. **Write the failure context.** Either kind of failure becomes `x_f = (g, s_f, E_t, H_t, u_f, e_f)`: the goal, the failure state, environment information, history, the failed action `u_f` and the error message `e_f`. For a planning failure at step k, `s_f` is the simulated state just before that step. For an execution failure it is the observed state. The six fields are given to the model as text of at most 512 tokens, and the paper shows no example of this text. A candidate list accompanies it. Candidates are the parameters of past actions in the history and the entities in the robot and environment states, grouped as object, place or floor. [Eqs. 4–5](https://arxiv.org/pdf/2612.06597v1#page=4) · [Section III-D](https://arxiv.org/pdf/2612.06597v1#page=5)
5. **Predict the recovery.** The recovery model returns a strategy and, for a repair, a corrective primitive with parameters. Its parts are listed in the table below. For the failed grasp it returned `repair` with `Approach(coffeebox)`. [Fig. 2](https://arxiv.org/pdf/2612.06597v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.06597v1#page=7)
6. **Apply the decision and continue.** `repair` keeps the current plan and inserts the corrective primitive before the affected step. Here the robot repositioned with `Approach(coffeebox)`, and the grasp and the rest of the delivery continued. `replan` calls GPT-5.5 again with the previous plan and the failure context, including the error message. It is chosen when a local fix is insufficient or a target parameter in the plan has to change. `terminate` stops execution when continuing is unnecessary or infeasible. Revised plans and corrective actions pass through the Plan Critic again before execution, and a further failure goes back to step 4. The paper does not specify a retry limit, a timeout for this loop or any human intervention. [Section III-D](https://arxiv.org/pdf/2612.06597v1#page=4)

{% assign model_figure = page.figures[1] %}
{% include paper-figure.html figure=model_figure lang="en" %}

**Inside the recovery model.** A *slot* is one parameter position of a primitive, and a primitive has at most two. The hidden sizes of the heads, the MiniLM variant and the number of trainable parameters are not specified. [Eqs. 6–9](https://arxiv.org/pdf/2612.06597v1#page=4)

| Part | Computation | Output |
| --- | --- | --- |
| Context encoder | Qwen3-8B reads `x_f`. Final-layer token states are averaged under the attention mask | Shared representation `h` |
| Strategy head | Two-layer feature transformation and a linear classifier on `h` | `repair`, `replan` or `terminate` |
| Action head | Same form, on `h` | Corrective primitive `α_c` among 20 classes, and its distribution `p_act` |
| Parameter ranker (Param. Fuser and Slot Scorer in Fig. 2) | A two-layer MLP fuses `h`, an embedding of `α_c` and a projection of `p_act`, and a slot embedding is added to give the query `q_j`. A frozen MiniLM text encoder with a linear projection embeds each candidate name as `e`. A scorer for the required type reads `q_j`, `e`, their element-wise product and their absolute difference | The highest-scoring valid candidate for each required slot |
| Predicate head | Two-layer MLP on `h` | One of 23 failure predicates, such as missing visibility or an occupied hand. Used for training only |

Because candidate names are embedded as text and ranked, a parameter does not have to come from a fixed output vocabulary. It does have to appear in the candidate list.

**Training.** The model was trained on 10,139 failure contexts. They were collected during long-horizon tasks in symbolic simulation of home, university building and warehouse environments, together with real-robot failure cases. The share of each source is not specified. Recovery labels were assigned by predefined annotation rules based on action preconditions, failure causes and task-continuation requirements, and were manually verified. The Qwen3-8B weights and MiniLM stay frozen. LoRA adapters, which are small low-rank matrices added to the attention query, key, value and output projections (rank 8, scaling 16, dropout 0.05), are trained together with the prediction modules. The loss is `L = λ_pred·L_pred + λ_str·L_str + 1[y_str = repair]·(λ_act·L_act + Σ_j β_j·L_prm,j)`. The predicate, strategy and action terms are cross-entropy, and the action and parameter terms apply only to samples whose reference strategy is repair. Each parameter term adds a margin term to a cross-entropy over the candidates. The margin term is `max(0, γ − ρ_ref + ρ_neg)`, where `ρ_ref` is the score of the reference candidate and `ρ_neg` is the highest score among the other valid candidates, with γ = 0.2 and weight 1.0. The loss weights are 1.0 for the predicate, strategy, action and first-slot terms and 0.3 for the second slot. Training used AdamW for five epochs with batch size 4, learning rate 2 × 10⁻⁵ and bfloat16 precision. The training hardware and time are not specified. [Eqs. 10–11](https://arxiv.org/pdf/2612.06597v1#page=5) · [Section IV-C](https://arxiv.org/pdf/2612.06597v1#page=6)

**Training versus deployment.** During training the parameter ranker is conditioned on the reference corrective action. At inference it is conditioned on the action head's own prediction. The predicate head shapes `h` during training, and its output is not used to choose the recovery. The model is called when the Plan Critic or the executor reports a failure, and a `replan` decision still requires a GPT-5.5 call.

**On the robot.** The platform is a mobile manipulator with an AgileX Ranger Mini 3.0 mobile base, a Kinova Gen3 7-DoF arm and a ROBOTIS RH-P12-RN gripper. Robot-side modules provide perception, navigation, manipulation and motion control. Inside a primitive, Fig. 1 shows only that Perception sends a target pose to the Action Library and that the library sends joint commands to the robot. The control rate, the duration of a primitive, the planner's response time and the hardware that ran the recovery model on the robot are not specified. [Section IV-C](https://arxiv.org/pdf/2612.06597v1#page=6)

## Evidence

**Data and scoring.** The dataset holds 10,139 training, 200 validation and 100 test contexts. The held-out pool was built with per-environment quotas and round-robin sampling over combinations of failed action, corrective action and failure predicate, then shuffled with seed 42 and divided into validation and test sets. The test set has 51 repair, 40 replan and 9 terminate samples. Strategy accuracy is computed over all 100 samples. Action and parameter accuracy are computed over the 51 reference repair cases, and a parameter is scored only when the action requires it. Overall accuracy requires the correct strategy and, for a repair, the correct action and all required parameters. All five methods receive the same test contexts, reference decisions and candidate sets, and the learned models share the training partition. Local inference ran on an NVIDIA DGX Spark. [Sections IV-A and IV-B](https://arxiv.org/pdf/2612.06597v1#page=5)

| Setting | Task and data | Comparison | Result |
| --- | --- | --- | --- |
| **Offline** · stored failure contexts | 100 held-out contexts with rule-based reference decisions | Five recovery methods on the same contexts and candidates | Overall accuracy **87.0%** for the proposed model, 70.0% for direct generation and 57.0% for GPT-5.5. [Table I](https://arxiv.org/pdf/2612.06597v1#page=6) |
| **Real robot · planning stage** · AgileX Ranger Mini 3.0, Kinova Gen3, RH-P12-RN | Three author-defined tasks with 42 planning attempts | Proposed system only | **59/60** Plan Critic violations resolved. [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) |
| **Real robot · execution stage** · same robot and tasks | Failures while executing validated plans | Proposed system only | Correct response in **28/30** cases. [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) |

There is no evaluation in a physics simulator. Symbolic simulation only supplies failure contexts for training and testing.

**Offline comparison.** Graph-based Recovery is a symbolic planner that searches for a feasible local recovery sequence from the failure state. If it finds one it answers `repair` with the first action, and otherwise `replan`. GPT-5.5 API is a zero-shot baseline that receives the same failure context and candidate sets. Fine-Tuned Qwen3-8B is a LoRA-adapted baseline that generates the whole recovery output as text. The fourth row is the proposed model trained without the predicate loss. [Section IV-B](https://arxiv.org/pdf/2612.06597v1#page=5)

| Method | Overall | Strategy | Action · Parameter | Time per sample |
| --- | --- | --- | --- | --- |
| Graph-based Recovery | 52.0% | 57.0% | 70.6% · 74.5% | 0.0004 s |
| GPT-5.5 API | 57.0% | 69.0% | 72.5% · 86.3% | 6.05 s |
| Fine-Tuned Qwen3-8B | 70.0% | 78.0% | 80.4% · 76.5% | 0.277 s |
| Without predicate supervision | 80.0% | 87.0% | 88.2% · 84.3% | 0.024 s |
| **Proposed** | **87.0%** | **89.0%** | **96.1% · 96.1%** | 0.025 s |

With the same backbone and training partition, replacing text generation by classification and candidate ranking raised overall accuracy from 70.0% to 80.0% and cut the time per sample from 0.277 s to 0.024 s. Adding predicate supervision raised it to 87.0%. GPT-5.5 scored higher on parameters (86.3%) than both direct generation (76.5%) and the structured model without predicate supervision (84.3%). The authors describe two test cases. When `Approach(crayon)` reported missing visibility after the crayon had already been stored in the robot's container, the reference decision was `replan`. Graph-based Recovery and GPT-5.5 answered `repair` with `LookFor(crayon)`, the two other learned baselines answered `repair` with `Approach(crayon)`, and only the proposed model chose `replan`. When `Place(tape, desk)` failed because the desk was not nearby while the robot held the tape, direct generation chose `Approach(tape)` and the proposed model chose `Approach(desk)`. [Table I and Section V-A](https://arxiv.org/pdf/2612.06597v1#page=6)

**Real robot.** The integrated system ran three tasks in a physical environment that was not part of recovery-model training, with instructions and target objects that were also unseen. Task 1 picks and loads an object in a meeting room, Task 2 navigates to a destination on another floor, and Task 3 is the coffee delivery traced above. The 42 planning attempts break down into 7, 8 and 27 for the three tasks. The number of physical runs, how many of them completed the task, and who judged a response as correct are not specified. [Section V-B](https://arxiv.org/pdf/2612.06597v1#page=6)

| Stage | Failure condition | Correct / Total |
| --- | --- | --- |
| Planning | Redundant unloading | 27/27 |
| Planning | Elevator proximity violations | 22/23 |
| Planning | Incorrect floor | 7/7 |
| Planning | Incorrect plan | 2/2 |
| Planning | Object not visible | 1/1 |
| **Planning overall** | | **59/60** |
| Execution | Motion/control failure | 24/26 |
| Execution | Elevator approach failure | 2/2 |
| Execution | Object search at current place | 1/1 |
| Execution | Delivery-target search failure | 1/1 |
| **Execution overall** | | **28/30** |

In the one planning miss the model chose `replan`, but GPT-5.5 returned a plan with the same elevator-proximity violation. The next recovery step fixed it, so all 42 plans passed symbolic validation after recovery. Four of them kept redundant navigation or search actions and were still counted as successes. Execution failures were mostly inverse-kinematics failures, Cartesian motion-planning failures and control timeouts, often caused by an unsuitable relative pose between the robot and the target. For these the model chose `Approach({object})`, which accounts for the 24/26 row. Object-search and elevator-proximity failures were answered with `GoTo({place})` and `GoTo(elevator)`, and the delivery-target search failure with `replan`. [Section V-B](https://arxiv.org/pdf/2612.06597v1#page=7) · [Table II](https://arxiv.org/pdf/2612.06597v1#page=8)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

The paper addresses the step after failure detection: choosing among a local fix, a new plan and stopping without calling the planner every time. The design worth reusing is a single fixed-field failure record for both validation and execution failures, with corrections limited to a known primitive set and their arguments chosen from names already present in the history and state.

**Limitations stated by the authors.** Corrective actions are restricted to predefined primitives, recovery depends on the quality of the provided state and failure information, and parameters can only come from the extracted candidates.

**Limitations (my reading).** Accuracy here is agreement with rule-assigned labels on 100 samples taken from the same collection as the training data, in a single run without confidence intervals. For n = 100, 95% Wilson intervals are about 79–92% for 87.0% and 71–87% for 80.0% (my calculation). The learned models saw 10,139 rule-labeled samples while GPT-5.5 ran zero-shot with an unreported prompt, and Graph-based Recovery as described never answers `terminate`, so it cannot match the 9 terminate cases. The robot table counts decisions, not completed tasks, and the 0.025 s figure comes without a batch size or measurement scope, so it does not yet establish a response time in the closed loop. [Table I](https://arxiv.org/pdf/2612.06597v1#page=6) · [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) · [Section VI](https://arxiv.org/pdf/2612.06597v1#page=7)

**Proposed check.** Run the same three robot tasks with repair disabled, so that every failure returns to GPT-5.5, and compare task completion, the number of planner calls and the time from a failure to the next executed primitive with the full system. This would show whether local repair changes outcomes on the robot and not only agreement with labels.

### Related Papers

- [How CaAP preserves program state during control handoffs](/paper/p/2611.40563/)
- [Where ReCaP resumes execution after a code repair](/paper/p/2612.17848/)
- [How SCALPEL checks the physical handoff after a code edit](/paper/p/2612.23648/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** VLM planner와 미리 만들어 둔 robot skill을 묶은 agent는 failure를 감지하고 설명할 수는 있다. 하지만 그것만으로는 지금 plan을 고쳐 쓸지, 다시 planning할지, 멈출지가 정해지지 않는다. Failure마다 generative planner로 돌아가면 plan generation이 반복되고, free-form으로 생성한 correction은 로봇의 action interface나 현재 state가 지원하지 않는 action·parameter를 낼 수 있다.
- **기여.** 학습한 recovery model 하나가 두 종류의 failure를 같은 형식으로 처리한다. 하나는 실행 전에 symbolic Plan Critic이 찾은 precondition violation이고, 다른 하나는 실행 중에 Action Executor가 보고한 failure다.
- **Novelty.** Recovery를 text generation이 아닌 structured prediction으로 푼다. LoRA adapter를 붙인 frozen Qwen3-8B가 strategy(repair·replan·terminate)와 corrective primitive(20개 중 하나)를 분류하고, 고른 primitive를 condition으로 execution history와 state에서 뽑은 parameter candidate를 ranking한다.
- **검증.** Annotation rule로 label을 붙인 held-out failure context 100개에서 overall accuracy는 87.0%였다. 같은 backbone을 답을 직접 생성하도록 fine-tuning한 baseline은 70.0%, zero-shot GPT-5.5는 57.0%였고, 제안 model의 inference time은 sample당 0.025 s였다. Real mobile manipulator의 세 task에서는 planning violation 60건 중 59건을 해소했고, execution failure 30건 중 28건에서 올바른 대응을 골랐다.
- **한계.** 방법 간 비교는 sample 100개의 offline 평가뿐이다. Real robot에서는 제안 시스템만 실행했고 recovery decision이 맞았는지만 셌다. Task success rate와 recovery model을 뺀 run의 결과는 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

이 시스템은 pretrained planner와 기존 robot skill을 그대로 두고, 학습한 model 하나를 공유하는 failure loop 두 개로 둘을 연결한다. *Primitive*는 `GoTo(kitchen)`, `TakeElevator(2)`, `Pick(cup)`처럼 이름과 parameter로 호출하는 미리 만들어 둔 skill이다. Plan과 correction은 모두 primitive의 sequence다. [Section III-A](https://arxiv.org/pdf/2612.06597v1#page=2) · [Fig. 1](https://arxiv.org/pdf/2612.06597v1#page=3)

| 구성 요소 | Input | Output |
| --- | --- | --- |
| **Task Planner.** GPT-5.5. Robot-specific fine-tuning 없이 쓰는 vision-language model(VLM)이다 | Goal `g`, symbolic robot state `s_t`, environment information `E_t`, execution history `H_t`, primitive 목록, 현재 scene image | Plan `π = [u_1, …, u_N]`. 각 step `u_i = α_i(o_i)`는 primitive `α_i`와 parameter `o_i`다 |
| **Plan Critic.** 학습하지 않는 rule check다 | Plan, 현재 state, primitive별 precondition과 effect | 검증을 통과한 plan. Failure이면 처음 걸린 step, 그 직전의 simulated state, error message |
| **Action Executor.** 기존 primitive policy를 호출한다 | 검증된 step 하나 | 관측한 outcome과 갱신된 state. Failure이면 failed action과 error message |
| **Failure Recovery Model.** 이 논문에서 유일하게 학습하는 부분이다 | Text로 쓴 failure context `x_f`와 candidate list | Strategy. Repair이면 primitive 하나와 그 parameter |

**Input.** `g`는 natural-language goal이다. `s_t`는 로봇의 location과 floor, hand occupancy, 관련 object의 state를 담는다. `E_t`는 알려진 location, floor connectivity, 관련 entity를 담는다. `H_t`는 execution history이며 지나간 action과 그 parameter가 들어 있다. Parameter는 object, place, floor 중 하나다. Camera의 종류·장착 위치·해상도, 그 밖의 sensor, state를 갱신하는 주기, state를 text로 쓰는 형식은 논문에 명시되지 않았다. Primitive는 본문과 figure에 10개(`GoTo`, `TakeElevator`, `LookFor`, `Pick`, `Place`, `Open`, `Press`, `Load`, `Approach`, `Hand`)만 이름이 나오고, 20개 전체 목록과 각각의 precondition은 실려 있지 않다. Fig. 1에는 Task Memory라는 저장소도 그려져 있지만 본문에는 설명이 없다. [Section III-B](https://arxiv.org/pdf/2612.06597v1#page=2)

아래 단계는 real robot 실험의 Task 3을 따라간다. 로봇이 2층 cafe에서 coffee를 받아 3층 meeting room에 있는 사용자에게 건네는 task다.

1. **Plan을 만든다.** GPT-5.5가 먼저 language-level step을 쓰고, 이를 primitive로 mapping한다. Action 이름과 parameter type은 primitive interface와 대조해 확인한다. 논문은 처음 만든 plan을 싣지 않았다. Fig. 3의 frame에는 실행된 primitive로 `GoTo(elevator)`, `TakeElevator(2)`, `GoTo(cafe)`, `Approach(coffeebox)`, `Pick(coffeebox)`, `GoTo(elevator)`, `TakeElevator(3)`, `GoTo(meeting_room)`, `Hand(coffeebox)`가 보인다. [Eq. 1](https://arxiv.org/pdf/2612.06597v1#page=3)
2. **움직이기 전에 검증한다.** Primitive `α`마다 precondition `Pre_α(s, o)`와 effect `Eff_α(s, o)`가 정의돼 있다. Precondition은 symbolic predicate, 즉 state에 대한 참·거짓 조건들의 conjunction이고, effect는 성공했을 때 기대하는 state다. 예를 들어 `Pick(obj)`는 object가 보이고 reachable하며 hand가 비어 있어야 하고, effect로 object의 state가 held가 된다. Plan Critic은 현재 state에서 시작해 step 1의 precondition을 확인하고 effect를 적용한 뒤, 갱신된 state에서 step 2를 확인한다. 그래서 앞 step의 결과가 뒤 step을 실행할 수 있는지를 정한다. Precondition이 처음 깨지는 곳에서 rollout을 멈추고 failed step, 해당 action, 그 직전의 simulated state, 어떤 precondition이 깨졌는지 설명하는 error message를 보고한다. 이것이 *planning failure*다. 이 검사는 symbolic consistency만 보고, physical feasibility는 executor가 맡는다. [Eqs. 2–3](https://arxiv.org/pdf/2612.06597v1#page=3)
3. **실행하고 결과를 관측한다.** Action Executor는 검증된 step을 하나씩 primitive policy에 넘긴다. Primitive policy 안에는 perception, geometry, motion planning, control이 들어 있다. Primitive가 끝날 때마다 관측한 outcome으로 robot state와 environment state를 갱신한다. Perception, motion planning, physical execution에서 failure가 나면 failed action과 error message가 돌아온다. 관측한 outcome이 기대한 effect와 어긋날 때도 failure로 처리한다. 이것이 *execution failure*다. 이 delivery run에서는 coffee box의 grasp가 실패했다. Primitive의 성공 여부를 어떤 signal로 판정하는지는 논문에 명시되지 않았다. [Section III-C](https://arxiv.org/pdf/2612.06597v1#page=3)
4. **Failure context를 쓴다.** 두 failure 모두 `x_f = (g, s_f, E_t, H_t, u_f, e_f)`가 된다. 차례로 goal, failure state, environment information, history, failed action `u_f`, error message `e_f`다. Step k에서 난 planning failure라면 `s_f`는 그 step 직전의 simulated state다. Execution failure라면 관측한 state다. 여섯 field는 최대 512 token의 text로 model에 들어가며, 논문에 이 text의 예시는 없다. Candidate list도 함께 들어간다. Candidate는 history에 남은 과거 action의 parameter와 robot·environment state에 있는 entity이고, object·place·floor로 나뉜다. [Eqs. 4–5](https://arxiv.org/pdf/2612.06597v1#page=4) · [Section III-D](https://arxiv.org/pdf/2612.06597v1#page=5)
5. **Recovery를 예측한다.** Recovery model은 strategy를 내고, repair이면 corrective primitive와 parameter까지 낸다. 구성은 아래 표에 정리했다. 실패한 grasp에 대해서는 `repair`와 `Approach(coffeebox)`를 냈다. [Fig. 2](https://arxiv.org/pdf/2612.06597v1#page=4) · [Fig. 3](https://arxiv.org/pdf/2612.06597v1#page=7)
6. **결정을 적용하고 계속한다.** `repair`는 현재 plan을 유지하고 문제가 된 step 앞에 corrective primitive를 끼워 넣는다. 여기서는 로봇이 `Approach(coffeebox)`로 위치를 다시 잡았고, grasp와 나머지 delivery가 이어졌다. `replan`은 이전 plan과 error message를 포함한 failure context를 주고 GPT-5.5를 다시 호출한다. Local fix로 부족하거나 plan 안의 target parameter를 바꿔야 할 때 고른다. `terminate`는 task를 계속할 필요가 없거나 계속할 수 없을 때 실행을 멈춘다. 수정한 plan과 corrective action은 실행 전에 Plan Critic을 다시 거치고, failure가 또 나면 4번으로 돌아간다. Retry 횟수 제한, 이 loop의 timeout, 사람의 개입 여부는 논문에 명시되지 않았다. [Section III-D](https://arxiv.org/pdf/2612.06597v1#page=4)

{% assign model_figure = page.figures[1] %}
{% include paper-figure.html figure=model_figure lang="ko" %}

**Recovery model의 내부.** *Slot*은 primitive의 parameter 자리 하나이고, primitive 하나에 slot은 최대 두 개다. Head의 hidden size, MiniLM의 variant, trainable parameter 수는 명시되지 않았다. [Eqs. 6–9](https://arxiv.org/pdf/2612.06597v1#page=4)

| 부분 | 계산 | Output |
| --- | --- | --- |
| Context encoder | Qwen3-8B가 `x_f`를 읽는다. Final layer의 token state를 attention mask로 평균한다 | Shared representation `h` |
| Strategy head | `h`에 two-layer feature transformation과 linear classifier를 적용한다 | `repair`, `replan`, `terminate` 중 하나 |
| Action head | 같은 구조를 `h`에 적용한다 | 20개 class 중 corrective primitive `α_c`와 그 distribution `p_act` |
| Parameter ranker(Fig. 2의 Param. Fuser와 Slot Scorer) | Two-layer MLP가 `h`, `α_c`의 embedding, `p_act`의 projection을 합치고 slot embedding을 더해 query `q_j`를 만든다. Frozen MiniLM text encoder와 linear projection이 candidate 이름을 `e`로 embedding한다. 필요한 type의 scorer가 `q_j`, `e`, 둘의 element-wise product, absolute difference를 읽는다 | 필요한 slot마다 점수가 가장 높은 valid candidate |
| Predicate head | `h`에 two-layer MLP를 적용한다 | 23개 failure predicate 중 하나. Missing visibility, occupied hand 등이 있다. Training에만 쓴다 |

Candidate 이름을 text로 embedding해 ranking하므로 parameter가 고정된 output vocabulary에 있을 필요는 없다. 다만 candidate list에는 들어 있어야 한다.

**Training.** Model은 failure context 10,139개로 학습했다. Home, university building, warehouse 환경의 symbolic simulation에서 long-horizon task를 수행하며 모은 failure와 real robot의 failure case를 합친 data다. 두 출처의 비율은 명시되지 않았다. Recovery label은 action precondition, failure 원인, task를 계속하기 위한 조건에 따라 미리 정한 annotation rule로 붙이고 사람이 확인했다. Qwen3-8B의 weight와 MiniLM은 freeze한다. LoRA adapter는 attention의 query·key·value·output projection에 더하는 작은 low-rank matrix이며(rank 8, scaling 16, dropout 0.05), prediction module과 함께 학습한다. Loss는 `L = λ_pred·L_pred + λ_str·L_str + 1[y_str = repair]·(λ_act·L_act + Σ_j β_j·L_prm,j)`다. Predicate, strategy, action 항은 cross-entropy이고, action과 parameter 항은 reference strategy가 repair인 sample에만 적용한다. Parameter 항은 candidate에 대한 cross-entropy에 margin 항을 더한다. Margin 항은 `max(0, γ − ρ_ref + ρ_neg)`이며, `ρ_ref`는 reference candidate의 점수, `ρ_neg`는 나머지 valid candidate 중 가장 높은 점수다. γ는 0.2, 이 항의 weight는 1.0이다. Loss weight는 predicate, strategy, action, 첫째 slot이 1.0이고 둘째 slot이 0.3이다. AdamW로 5 epoch, batch size 4, learning rate 2 × 10⁻⁵, bfloat16 precision으로 학습했다. Training에 쓴 hardware와 시간은 명시되지 않았다. [Eqs. 10–11](https://arxiv.org/pdf/2612.06597v1#page=5) · [Section IV-C](https://arxiv.org/pdf/2612.06597v1#page=6)

**Training과 deployment의 차이.** Training에서는 parameter ranker의 condition으로 reference corrective action을 쓴다. Inference에서는 action head가 예측한 action을 쓴다. Predicate head는 training 중에 `h`를 다듬는 역할만 하고, 그 output은 recovery를 고르는 데 쓰지 않는다. Model은 Plan Critic이나 executor가 failure를 보고할 때 호출되며, `replan`으로 결정되면 GPT-5.5 호출은 그대로 필요하다.

**Real robot에서의 실행.** Platform은 AgileX Ranger Mini 3.0 mobile base, Kinova Gen3 7-DoF arm, ROBOTIS RH-P12-RN gripper로 구성한 mobile manipulator다. Perception, navigation, manipulation, motion control은 robot 쪽 module이 맡는다. Primitive 내부에 대해서는 Fig. 1에 Perception이 Action Library로 target pose를 보내고 library가 로봇으로 joint command를 보낸다는 것만 나와 있다. Control rate, primitive 하나의 소요 시간, planner의 응답 시간, real robot에서 recovery model을 돌린 hardware는 명시되지 않았다. [Section IV-C](https://arxiv.org/pdf/2612.06597v1#page=6)

## 검증 결과

**Data와 metric.** Dataset은 training 10,139개, validation 200개, test 100개의 context로 이뤄진다. Held-out pool은 환경별 quota를 두고 failed action, corrective action, failure predicate의 조합에 대해 round-robin sampling으로 만든 뒤, seed 42로 섞어 validation set과 test set으로 나눴다. Test set은 repair 51개, replan 40개, terminate 9개다. Strategy accuracy는 sample 100개 전체로 계산한다. Action accuracy와 parameter accuracy는 reference가 repair인 51개로 계산하고, parameter는 action이 요구할 때만 평가한다. Overall accuracy는 strategy가 맞아야 하고, repair이면 action과 필요한 parameter까지 모두 맞아야 한다. 다섯 방법 모두 같은 test context, reference decision, candidate set을 받고, 학습하는 model들은 같은 training partition을 쓴다. Local inference는 NVIDIA DGX Spark에서 실행했다. [Sections IV-A and IV-B](https://arxiv.org/pdf/2612.06597v1#page=5)

| 환경 | Task와 data | 비교 조건 | 결과 |
| --- | --- | --- | --- |
| **Offline** · 저장된 failure context | Rule 기반 reference decision이 붙은 held-out context 100개 | 같은 context와 candidate를 받은 recovery 방법 다섯 가지 | Overall accuracy는 제안 model **87.0%**, direct generation 70.0%, GPT-5.5 57.0%다. [Table I](https://arxiv.org/pdf/2612.06597v1#page=6) |
| **Real robot · planning stage** · AgileX Ranger Mini 3.0, Kinova Gen3, RH-P12-RN | 저자가 정한 task 세 개, planning attempt 42회 | 제안 시스템만 실행 | Plan Critic이 잡은 violation **59/60**건 해소. [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) |
| **Real robot · execution stage** · 같은 로봇과 task | 검증된 plan을 실행하던 중에 난 failure | 제안 시스템만 실행 | **28/30**건에서 올바른 대응 선택. [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) |

Physics simulator에서의 평가는 없다. Symbolic simulation은 training과 test에 쓸 failure context를 만드는 데만 썼다.

**Offline 비교.** Graph-based Recovery는 failure state에서 실행 가능한 local recovery sequence를 탐색하는 symbolic planner다. Sequence를 찾으면 `repair`와 첫 action을 답하고, 못 찾으면 `replan`을 답한다. GPT-5.5 API는 같은 failure context와 candidate set을 받는 zero-shot baseline이다. Fine-Tuned Qwen3-8B는 recovery output 전체를 text로 생성하도록 LoRA로 학습한 baseline이다. 넷째 행은 제안 model을 predicate loss 없이 학습한 것이다. [Section IV-B](https://arxiv.org/pdf/2612.06597v1#page=5)

| Method | Overall | Strategy | Action · Parameter | Sample당 시간 |
| --- | --- | --- | --- | --- |
| Graph-based Recovery | 52.0% | 57.0% | 70.6% · 74.5% | 0.0004 s |
| GPT-5.5 API | 57.0% | 69.0% | 72.5% · 86.3% | 6.05 s |
| Fine-Tuned Qwen3-8B | 70.0% | 78.0% | 80.4% · 76.5% | 0.277 s |
| Without predicate supervision | 80.0% | 87.0% | 88.2% · 84.3% | 0.024 s |
| **Proposed** | **87.0%** | **89.0%** | **96.1% · 96.1%** | 0.025 s |

Backbone과 training partition이 같을 때, text generation을 classification과 candidate ranking으로 바꾸자 overall accuracy가 70.0%에서 80.0%로 올랐고 sample당 시간은 0.277 s에서 0.024 s로 줄었다. Predicate supervision을 더하면 87.0%가 된다. Parameter에서는 GPT-5.5(86.3%)가 direct generation(76.5%)과 predicate supervision이 없는 structured model(84.3%)보다 높았다. 저자들은 test case 두 개를 설명한다. Crayon을 이미 로봇의 container에 넣은 뒤 `Approach(crayon)`이 missing visibility를 보고한 경우, reference decision은 `replan`이다. Graph-based Recovery와 GPT-5.5는 `repair`와 `LookFor(crayon)`을, 나머지 두 learned baseline은 `repair`와 `Approach(crayon)`을 답했고, 제안 model만 `replan`을 골랐다. 로봇이 tape를 쥔 채 desk가 가까이 있지 않아 `Place(tape, desk)`가 실패한 경우, direct generation은 `Approach(tape)`를, 제안 model은 `Approach(desk)`를 골랐다. [Table I and Section V-A](https://arxiv.org/pdf/2612.06597v1#page=6)

**Real robot.** 통합 시스템을 recovery model의 training에 없던 physical environment에서 세 task로 실행했다. Instruction과 target object도 training에 없던 것이다. Task 1은 meeting room에서 object를 pick해서 load하고, Task 2는 다른 floor의 목적지까지 navigation하며, Task 3은 위에서 따라간 coffee delivery다. Planning attempt 42회는 task별로 7회, 8회, 27회다. Physical run의 횟수, 그중 task를 끝낸 횟수, 대응이 올바른지를 누가 판정했는지는 명시되지 않았다. [Section V-B](https://arxiv.org/pdf/2612.06597v1#page=6)

| Stage | Failure condition | Correct / Total |
| --- | --- | --- |
| Planning | Redundant unloading | 27/27 |
| Planning | Elevator proximity violations | 22/23 |
| Planning | Incorrect floor | 7/7 |
| Planning | Incorrect plan | 2/2 |
| Planning | Object not visible | 1/1 |
| **Planning overall** | | **59/60** |
| Execution | Motion/control failure | 24/26 |
| Execution | Elevator approach failure | 2/2 |
| Execution | Object search at current place | 1/1 |
| Execution | Delivery-target search failure | 1/1 |
| **Execution overall** | | **28/30** |

Planning에서 틀린 한 건은 model이 `replan`을 골랐지만 GPT-5.5가 같은 elevator-proximity violation이 남은 plan을 다시 낸 경우다. 바로 다음 recovery step에서 해결되어, recovery를 거친 뒤에는 plan 42개가 모두 symbolic validation을 통과했다. 그중 4개에는 불필요한 navigation이나 search action이 남았지만 성공으로 셌다. Execution failure는 대부분 inverse-kinematics failure, Cartesian motion-planning failure, control timeout이었고, 로봇과 target 사이의 relative pose가 맞지 않아 생긴 경우가 많았다. 이때 model은 `Approach({object})`를 골랐고, 24/26 행이 여기에 해당한다. Object-search failure와 elevator-proximity failure에는 각각 `GoTo({place})`와 `GoTo(elevator)`로, delivery-target search failure에는 `replan`으로 대응했다. [Section V-B](https://arxiv.org/pdf/2612.06597v1#page=7) · [Table II](https://arxiv.org/pdf/2612.06597v1#page=8)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

이 논문이 다루는 것은 failure detection 다음 단계다. 매번 planner를 호출하지 않고 local fix, 새 plan, 중단 중 하나를 고르는 문제다. 가져갈 설계는 validation failure와 execution failure를 field가 고정된 failure record 하나로 남기고, correction을 정해진 primitive set으로 제한하며, 그 argument는 history와 state에 이미 있는 이름 중에서 고르는 것이다.

**저자가 밝힌 한계.** Corrective action은 미리 정의한 primitive로 제한되고, recovery는 주어진 state와 failure information의 품질에 좌우되며, parameter는 추출된 candidate 안에서만 나올 수 있다.

**한계(필자의 판단).** 여기서 accuracy는 training data와 같은 collection에서 뽑은 sample 100개에 대해 rule로 붙인 label과 일치한 비율이고, single run이며 confidence interval이 없다. n = 100일 때 95% Wilson interval은 87.0%가 약 79–92%, 80.0%가 약 71–87%다(필자 계산). Learned model들은 rule로 label을 붙인 sample 10,139개를 봤지만 GPT-5.5는 zero-shot이고 prompt가 공개되지 않았다. Graph-based Recovery는 설명대로라면 `terminate`를 답하지 않으므로 terminate 9건을 맞힐 수 없다. Real robot의 표는 끝낸 task가 아니라 decision을 센 것이고, 0.025 s는 batch size와 측정 범위가 없어 closed loop에서의 응답 시간을 보여 주지는 못한다. [Table I](https://arxiv.org/pdf/2612.06597v1#page=6) · [Table II](https://arxiv.org/pdf/2612.06597v1#page=8) · [Section VI](https://arxiv.org/pdf/2612.06597v1#page=7)

**확인 제안.** 같은 real robot task 세 개를 repair를 끄고 실행해 모든 failure가 GPT-5.5로 돌아가게 한 뒤, task completion, planner 호출 횟수, failure부터 다음 primitive 실행까지의 시간을 전체 시스템과 비교한다. 그러면 local repair가 label과의 일치율뿐 아니라 real robot에서의 결과도 바꾸는지 알 수 있다.

### 관련 논문

- [CaAP가 제어권이 넘어갈 때 프로그램 상태를 보존하는 방법](/paper/p/2611.40563/)
- [ReCaP가 코드 수정 후 실행을 재개하는 위치](/paper/p/2612.17848/)
- [SCALPEL이 코드 수정 전후의 물리 상태를 점검하는 방법](/paper/p/2612.23648/)
