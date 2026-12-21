---
layout: paper-brief
nav_exclude: true
section: paper
title: "RelVerify: Detecting VLA Execution Failures via Task-Critical Relational State Specifications"
description: "RelVerify caught 223 of 238 LIBERO-10 failures. The released logs show why only three triggered a violation during execution and 220 needed the final check."
paper_id: arxiv:2612.30140
permalink: /paper/p/2612.30140/
comment_id: paper-2612.30140
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Hui Li", "Xiaoming Wu", "Yao Fu", "Baixin Lu", "Hui Zhang", "Chaofeng Sha", "Xin Peng", "Zhen Dong"]
affiliations: ["Fudan University", "TravelSky Technology Limited"]
venue: "AAAI 2027 (accepted)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30140v1
aliases: ["RelVerify"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30140v1
  - label: Code and data
    url: https://github.com/lhorse010/relverify
  - label: Acceptance listed by Zhen Dong
    url: https://zhendong2050.github.io/publications.html
summary: "RelVerify caught 223 of 238 failed π₀.₅ episodes in LIBERO-10 without flagging any of the 262 successes. A count from the released logs puts 220 of those detections at the final check, when the verifier checks both the completed steps and the final object relations."
summary_ko: "RelVerify는 LIBERO-10에서 π₀.₅가 실패한 238회 중 223회를 검출했고 성공한 262회에는 오경보가 없었다. 필자가 공개 기록을 다시 세어 보니 223회 중 220회는 모든 단계를 마쳤는지, 물체가 여전히 목표 위치에 있는지 확인하는 종료 검사에서만 드러났다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.failure-detection, contribution.method, role.verifier, goal.interpretability]
featured_tags: [topic.failure-detection, role.verifier, modelname.pi0-5, bench.libero, evalenv.real-robot]
conditions:
  - label: "GPT-5.5 selects objects and generates one partial order per task"
    source: "PDF pp. 2–3, Fig. 1 and p. 5, Specification Generation Setup"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, modality.language, agent.subgoal-planning, trainstage.training-free, access.api-access]
  - label: "RelVerify on 500 π₀.₅ LIBERO-10 executions with simulator object poses"
    source: "PDF pp. 4–6, Algorithm 1, Simulation Evaluation Setup and Figs. 2–4"
    tags: [methodrole.proposed-method, inference.deterministic, trainstage.training-free, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, evalcoverage.multi-task-evaluation, scenario.long-horizon, scenario.multi-stage, task.pick-and-place, task.grasping, datasource.simulation-data, dataunit.episode, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.object-pose, annotation.success-label, protocol.offline-evaluation, protocol.automated-scoring, protocol.manual-rating, robust.object-perturbation, probe.error-analysis]
    sensors:
      - [origin.simulated, origin.privileged, use.verifier-input]
  - label: "LIBERO-10 · GPT-4.1 reads the same task specification and signed events"
    source: "PDF p. 5, Structured-input baseline and p. 6, Fig. 2"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, bench.libero, probe.matched-baseline, protocol.offline-evaluation]
  - label: "LIBERO-10 · Qwen3-VL and RoboFAC read full videos"
    source: "PDF p. 5, Video-based failure detectors and p. 6, Fig. 2"
    tags: [methodrole.baseline, family.vlm, modelname.qwen3-vl, evalenv.simulation, bench.libero, modality.language, dataunit.video-clip, protocol.offline-evaluation]
  - label: "LIBERO-10 · SAFE on policy features and STAC on action consistency"
    source: "PDF p. 5, Policy-signal-based failure detectors and p. 6, Fig. 2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, protocol.offline-evaluation]
  - label: "LIBERO-10 · REFLECT-Adapted queries GPT-4.1 at each event"
    source: "PDF p. 5, Adapted subtask-verification baselines and p. 6, Fig. 2"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, bench.libero, protocol.offline-evaluation]
  - label: "LIBERO-10 · Guardian-Endpoint uses the instruction and two views over time"
    source: "PDF p. 5, Adapted subtask-verification baselines and p. 6, Fig. 2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, modality.language, dataunit.image-pair, protocol.offline-evaluation]
  - label: "LIBERO-10 · total order or strict prefix matching on the same rollouts"
    source: "PDF p. 5, Ablation Experiment Setup and p. 7, Fig. 5"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.offline-evaluation]
  - label: "LIBERO-10 · generator sensitivity with the prompt, schema and validation fixed"
    source: "PDF p. 5, Specification Generation Setup and p. 7, Table 2"
    tags: [methodrole.ablation, family.llm, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.offline-evaluation, access.api-access]
  - label: "Stretch 3 · 50 teleoperated fruit placements and 50 block stacks"
    source: "PDF pp. 4–5, Real-Robot Evaluation Setup and p. 7, Table 1. Color video streams in scripts/real_robot/stretch3_keyboard_record.py"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.mobile-manipulator, task.grasping, task.pick-and-place, scenario.multi-stage, inference.deterministic, datasource.real-world-data, collectionmethod.teleoperation, collectionmethod.human-annotation, dataunit.episode, annotation.success-label, protocol.offline-evaluation, protocol.manual-rating, evalcoverage.multi-task-evaluation, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.verifier-input, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "Offline replay · released predicate traces, task graphs and episode predictions"
    source: "PDF p. 2 and authors’ repository, README, DATA.md and semantic_eval_client/data/relverify_eval"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, artifact.dataset-release, release.open-code, release.open-data, release.evaluation-code, access.public-download, repro.evaluation-script, repro.per-trial-results, repro.environment-spec]
figures:
  - image: "/paper/p/2612.30140/images/fig1.png"
    alt:
      en: "Two independent pick and place paths for the soup and sauce, with observed relation changes below."
      ko: "수프와 소스의 독립된 두 pick-and-place 경로와 아래쪽의 물체 관계 변화."
    caption:
      en: "Follow the arrows down each column. Either pickup may come first. The red cross marks soup entering the basket when the monitor has only seen the sauce grasp."
      ko: "세로 화살표를 따라가면 어느 물체든 먼저 집을 수 있다. 소스를 잡았다는 기록만 있는데 수프가 바구니에 들어가면 빨간 ×가 표시된다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.30140v1#page=3"
  - image: "/paper/p/2612.30140/images/fig2.png"
    alt:
      en: "Failure recall against false-positive rate for RelVerify and seven baselines on LIBERO-10."
      ko: "LIBERO-10에서 RelVerify와 baseline 일곱 개의 failure recall과 false-positive rate."
    caption:
      en: "Moving right means more false alarms on successes. The light blue point uses the same structured evidence as the red square but gives the verdict to GPT-4.1."
      ko: "오른쪽으로 갈수록 성공한 실행에 오경보가 늘어난다. 하늘색 점은 빨간 사각형과 같은 구조화된 입력을 받아 GPT-4.1이 판정한 결과다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.30140v1#page=6"
  - image: "/paper/p/2612.30140/images/fig5.png"
    alt:
      en: "Recall and false-positive rates for partial order, linear order and strict prefix matching."
      ko: "Partial order, linear order, strict prefix matching의 recall과 false-positive rate."
    caption:
      en: "Read both bars in each group. Strict matching catches nearly every failure and rejects more than half of the successful executions."
      ko: "각 조건의 막대 두 개를 함께 읽어야 한다. Strict matching은 실패를 거의 모두 잡으면서 성공한 실행도 절반 넘게 탈락시킨다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.30140v1#page=7"
  - image: "/paper/p/2612.30140/images/fig4.png"
    alt:
      en: "A mug offset from a plate center and a containment relation detected before the object settles."
      ko: "접시 중심에서 벗어난 머그와 물체가 안정되기 전에 잡힌 containment 관계."
    caption:
      en: "The left pair shows how much displacement the placement rule permits. On the right, the object can cross a geometric boundary before the placement is stable."
      ko: "왼쪽은 접시 위에 놓인 머그의 위치를 얼마나 허용하느냐의 문제다. 오른쪽은 물체가 안착하기 전에 기하학적 경계를 먼저 넘는 경우다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.30140v1#page=6"
---

## At a Glance

- **Problem.** A robot can place two items in a basket and still finish with one on the table. A list of completed actions misses that distinction.
- **Contribution.** RelVerify tracks which steps the observed object relations can explain, then checks that the goal still holds when execution ends.
- **Novelty.** An LLM writes a partial order of steps. A deterministic verifier matches changes to this graph without training a detector or querying the LLM during execution.
- **Evidence.** On 500 π₀.₅ runs in LIBERO-10, RelVerify caught 223 of 238 failures with zero false alarms. GPT-4.1 judging the same structured inputs caught 225 and flagged 27 successes.
- **Limitation.** My count of the released predictions finds just three violations during execution. The other 220 detections required the final check.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Two items in the basket at step 285

At control step 285 of LIBERO-10 task 00, episode 026, the robot has put both the alphabet soup and the tomato sauce in the basket. Six steps later the monitor no longer sees the sauce inside. By step 294 it is on the table. RelVerify credits the robot with both pickups and both placements. It also calls the episode a failure. To see why both judgments make sense, follow the two records the monitor keeps. [Authors’ walkthrough](https://github.com/lhorse010/relverify#one-execution) · [Algorithm 1](https://arxiv.org/pdf/2612.30140v1#page=4)

The first record is a history of task progress. The second describes what is true in the current scene. A **predicate** is a test with a yes or no answer about specific objects. For example, `inside(sauce, basket)` asks whether the sauce lies inside the basket. At observation t the perception module returns a set of identified objects and a set Pₜ of predicates that hold. In simulation the module can use object poses directly. The verifier receives these variable-length sets, with no need for access to the action policy’s hidden states. [Object-relation states](https://arxiv.org/pdf/2612.30140v1#page=2)

### Which steps are allowed to start?

Before execution, GPT-5.5 selects the objects relevant to the instruction from the initial scene. RelVerify keeps only relations whose arguments all belong to that selection. In this task the selection includes the table and gripper as well as the two groceries and the basket. The table matters because each pickup can start when its object rests on the table. The gripper lets the monitor tell which object the robot picked up. [Task 00 specification](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/plan_specs/libero_10_task0_plan_dag_gpt55.json)

In a second pass the LLM receives the instruction, reduced scene, available predicates and a JSON schema. It writes the steps and their dependencies as a directed acyclic graph. A validator checks references, step IDs, signed changes and the graph, and sends errors back for regeneration. RelVerify derives the final requirements from postconditions that must persist. Here both items must remain inside, while a grasp can end. The authors reuse one specification per task because the relevant initial relations are shared across runs. Future observations and failure labels play no part in this construction. [Fig. 1 and specification construction](https://arxiv.org/pdf/2612.30140v1#page=3) · [Generation setup](https://arxiv.org/pdf/2612.30140v1#page=5)

In the released file, steps 0 → 1 mean pick up the soup, then place it. Steps 2 → 3 do the same for the sauce. The two chains have no edge between them. This partial order lets either pickup go first. Figure 1 labels the same paths V₁ → V₃ and V₂ → V₄. Here are the rules for the sauce.

| Step | Required to activate | Expected changes | Required for completion |
| --- | --- | --- | --- |
| Pick up sauce | Sauce on table | Gain grasp, lose table support | Gripper holds sauce |
| Place sauce | Pickup complete, gripper holds sauce | Gain containment, lose grasp | Sauce inside basket |

### When does a placement count?

On each new observation, the verifier compares Pₜ and Pₜ₊₁. A newly true predicate gets a plus sign and one that disappears gets a minus sign. The verifier keeps only signed changes listed as effects of some step. It processes changes from the same transition together so that their order in a file cannot decide the outcome. [Algorithm 1 and update rules](https://arxiv.org/pdf/2612.30140v1#page=4)

Each possible interpretation stores completed steps, active steps and the effects already matched to each active step. Both pickups start active. Where more than one assignment fits, the monitor keeps each feasible successor. An active step completes once at least one effect has matched and **all** its postconditions hold in the new scene. The monitor then activates steps whose predecessors are complete and whose starting conditions hold. A repeated effect already matched or explained by a completed step can pass without changing the record.

The [released predicate trace](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_compact/libero10_predicate_traces.jsonl) shows why the two parts of the completion rule matter. The step numbers below are control steps in episode 026. The four task steps have their own IDs.

| Control step | Change in the observation | Consequence for the monitor |
| --- | --- | --- |
| 64 → 114 | The soup briefly loses table support at 64. A grasp appears at 114. | Losing support supplies evidence. The grasp confirms pickup and enables placement. |
| 160 → 174 | The soup enters the basket at 160. The grasp ends at 174. | Containment already satisfies the placement rule at 160. The later release is consistent with that completed step. |
| 253 → 255 | Table support disappears for the sauce, then the grasp appears. | The second pickup completes at 255. |
| 283 → 285 | The grasp ends first. Containment follows two steps later. | Release alone leaves the placement active until the sauce enters the basket. |

At step 291 the sauce loses its inside relation. The specification lists only the addition of that relation as a placement effect. The loss falls outside the monitored events, as does the return of table support. All four steps stay complete. At the end of the 520-step run, acceptance requires one interpretation with every step complete **and** both items still inside. The missing sauce relation fails that second test. [Episode 026 result](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl) · [Event filter and final check](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/vla_runtime/plan_spec_hypothesis_monitor.py)

An online violation takes a different path. In task 03, episode 041, the black bowl appears inside the cabinet at step 156. The monitor has evidence of lost table support but no confirmed pickup. Only the placement step can explain the new containment, and that step cannot start yet. No interpretation survives, so the verifier rejects the transition immediately. A valid prefix means the observations so far still admit a legal explanation. The verifier reports inconsistencies and leaves control of the arm to the policy. [Drawer specification](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/plan_specs/libero_10_task3_plan_dag_gpt55.json) · [Recorded violations](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl)

## Evidence

### How often was the verdict available before the end?

The authors ran the official π₀.₅ checkpoint 50 times on each of ten simulated LIBERO tasks. Each task had ten clean runs and ten assigned to each of four perturbations, covering premature release, object displacement, end-effector translation and end-effector rotation. Of the 400 assigned perturbations, 391 actually triggered. LIBERO scored the final outcomes independently, leaving 238 failures and 262 successes. Recall counts the fraction of failures detected. The false-positive rate (FPR) counts the fraction of successes flagged. [Simulation setup](https://arxiv.org/pdf/2612.30140v1#page=4) · [Data map](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/DATA.md)

The paper reports one verdict per execution. I separated the released predictions by when an inconsistency first appeared, using the authors’ [simulation records](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl) and [robot records](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/real_robot/episode_results.jsonl). These are counts from replay logs. The online flag marks a violation while processing a sequence of observations. The logs do not measure the effect of stopping the robot.

| Recorded failures | Violation during execution | Detected only at the end | Missed |
| --- | ---: | ---: | ---: |
| LIBERO-10 · π₀.₅, simulator poses · 238 | 3 | 220 | 15 |
| Stretch 3 · fruit placement, two cameras · 40 | 15 | 25 | 0 |
| Stretch 3 · block stacking, two cameras · 40 | 20 | 20 | 0 |

In simulation the three runs with an online violation also failed the terminal check. To avoid double counting, I assigned every run with `online_detected` set to the online group. The 220 remaining detections had only `terminal_detected` set. That puts recall during execution at 3/238, or 1.3%, compared with 223/238, or 93.7%, when the final check counts. The three violations occurred at steps 156, 246 and 179 in three separate 520-step runs. The replay code calls the final check even after a violation. [Scoring code](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/analysis/run_effect_hypothesis_monitor.py#L139-L163) · [Run lengths](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/data/videos/simulation/index.jsonl)

### What changes when GPT-4.1 makes the decision?

All seven baselines saw the same episodes and instructions. The information available to each detector differed. The most direct comparison gives GPT-4.1 the initial relations, specification and signed event stream used by RelVerify and asks for one verdict. [Baseline protocols](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.30140v1#page=6)

| LIBERO-10 detector | Input to the decision | Recall | FPR |
| --- | --- | ---: | ---: |
| RelVerify | Specification and events, deterministic checks | 93.7% | 0.0% |
| Spec+Event-LLM | Same structured evidence, GPT-4.1 | 94.5% | 10.3% |
| REFLECT-Adapted | GPT-4.1 query at each predicate event | 94.1% | 4.2% |
| Guardian-Endpoint | Initial and final views | 70.2% | 59.2% |
| Qwen3-VL-32B-Instruct-FP8 | Full video | 86.6% | 16.8% |
| RoboFAC | Full video | 88.7% | 69.5% |
| SAFE | Learned policy features | 78.6% | 7.3% |
| STAC | Action consistency across predictions | 42.0% | 8.0% |

{% assign comparison = page.figures[1] %}
{% include paper-figure.html figure=comparison lang="en" %}

Matching the released predictions by episode ID, I find that both methods caught 220 failures, GPT-4.1 alone caught five and RelVerify alone caught three. Both missed ten. The 220 shared detections include all three online violations and 217 cases that RelVerify caught at the end. The net gain of two detections with GPT-4.1 came with 27 false alarms among 262 successes, against zero for RelVerify.

This comparison isolates the choice of verifier more closely than the video comparisons, where RelVerify also benefits from simulator poses. REFLECT-Adapted queried an LLM every 17.3 control steps on average. RelVerify needed no further calls once its specification was ready. [GPT-4.1 predictions](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/metadata/llm_planspec_event_stream_gpt41_results.jsonl) · [RelVerify predictions](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl)

### Why allow more than one order?

With the same steps, predicates and conditions, forcing one order on independent subgoals raises recall to 95.0% and FPR to 4.2%. An otherwise valid sauce-first run could now violate a soup-first plan. A separate ablation requires each relevant event to extend a legal prefix immediately. Recall reaches 99.6%, at the cost of flagging 59.5% of successes. The second change tightens how observations match a step. The first changes which step may come next. [Ablation design](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.30140v1#page=7)

{% assign ablation = page.figures[2] %}
{% include paper-figure.html figure=ablation lang="en" %}

The generator can also change the task itself. With the context, prompt, schema and validation held fixed, GPT-5.5, GPT-4.1, Claude Sonnet 4 and Gemini 2.5 Pro all produced ten correct specifications and the same detection rates. GPT-4.1 Mini used `on` for an item meant to be `inside` a basket. One incorrect specification out of ten moved overall recall to 94.5% and FPR to 9.9%. Here the LLM writes the rules for the deterministic verifier. In Spec+Event-LLM it judges a finished run. [Table 2](https://arxiv.org/pdf/2612.30140v1#page=7)

### Did the monitor get the intermediate steps right?

For each episode, the monitor credits a step only if every surviving interpretation marks it complete. A human independently reviews the video. Progress-Set Exact Match (PSEM) counts identical sets, and Progress-Set IoU gives partial credit by dividing the intersection size by the union size, scoring two empty sets as one. On LIBERO-10, 455 of 500 sets matched exactly and mean IoU was 94.0%. These metrics summarize one set per run. They leave the timing of each transition open. [Annotation protocol](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.30140v1#page=6)

The authors attribute most of the 15 missed failures to a placement satisfying a relation while falling outside LIBERO’s tolerance. Disagreements with human step labels can go the other way. In Fig. 4 a human accepts an offset mug on a plate while the rule withholds credit. In another example the rule credits containment before the object settles. [Error analysis](https://arxiv.org/pdf/2612.30140v1#page=7)

{% assign mismatch = page.figures[3] %}
{% include paper-figure.html figure=mismatch lang="en" %}

On a Stretch 3 mobile manipulator, a human teleoperated the gripper through ten successes and forty deliberate errors per task. YOLO-World detected objects in head and wrist camera videos. Rules converted those detections to predicates. The authors tested a banana followed by an apple on a blue plate, and a red block stacked on a yellow block. Errors included reversed order, wrong grasps and dropped objects. Across both tasks the monitor caught all 80 errors and accepted all 20 successes. Completed sets matched in 46/50 fruit trials and 50/50 block trials. In the released robot evaluation, an online violation preserves the last consistent set for scoring. The authors trace all four disagreements to object identification or associating the grasp with the right object. These trials measure verification on physical interactions under teleoperation. [Robot setup](https://arxiv.org/pdf/2612.30140v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.30140v1#page=7) · [Step scoring](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/DATA.md#real-robot-table-1)

## Further Analysis

For a robot that must leave two objects in place, I would keep RelVerify’s separate records of what the robot achieved and which conditions still hold.

**Limitation (authors).** The monitor can reason only about relations covered by its vocabulary, and a generator can select the wrong relation even when the right one exists. [Limitations](https://arxiv.org/pdf/2612.30140v1#page=7)

**Proposed check.** On held-out basket runs, add a warning when a previously satisfied containment predicate stays false across successive observations, then compare warning time and false alarms with the original rule before testing whether intervention actually helps.

### Related Papers

- [How TRACE reads attention between planned actions at each VLA replan](/paper/p/2612.06941/)
- [How ReSET tests whether intervening at the first LIBERO-10 alarm saves or loses a success](/paper/p/2612.24820/)
- [How FMSA uses the current program phase to interpret an empty gripper](/paper/p/2612.26338/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 물건 두 개를 모두 바구니에 넣었어도 실행이 끝나면 하나는 다시 탁자 위에 있을 수 있다. 완료한 동작 목록만 보면 이 차이를 놓친다.
- **기여.** RelVerify는 관측한 물체 관계로 어느 단계까지 진행했는지 추적하고, 실행이 끝날 때 목표가 여전히 성립하는지 검사한다.
- **Novelty.** LLM이 꼭 지켜야 할 순서만 담은 partial order를 만들면 deterministic verifier가 관계 변화를 대조한다. 검출기를 따로 학습하거나 실행 도중 LLM을 부를 필요가 없다.
- **검증.** LIBERO-10에서 π₀.₅가 실행한 500회 중 실패 238회를 기준으로 RelVerify는 223회를 잡고 오경보는 없었다. 같은 구조화된 입력을 받은 GPT-4.1은 225회를 잡고 성공 27회에 오경보를 냈다.
- **한계.** 필자가 공개 판정 기록을 다시 집계한 결과, 실행 중 위반을 발견한 경우는 3회였다. 나머지 220회는 종료 검사에서야 실패로 드러났다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### Control step 285에서서 두 물건은 모두 바구니에 있었다

LIBERO-10의 task 00, episode 026을 보자. Control step 285에서 로봇은 알파벳 수프와 토마토소스를 모두 바구니에 넣었다. 여섯 step 뒤 소스가 바구니 안에 있다는 관계가 사라지고, 294에는 다시 탁자 위에 있다. RelVerify는 두 물체를 각각 집고 넣은 네 단계를 모두 완료했다고 기록한다. 이 실행의 최종 판정은 실패다. 두 판단이 어떻게 양립하는지는 monitor가 관리하는 두 가지 기록을 따라가면 알 수 있다. [저자의 실행 예시](https://github.com/lhorse010/relverify#one-execution) · [Algorithm 1](https://arxiv.org/pdf/2612.30140v1#page=4)

하나는 로봇이 어떤 단계까지 해냈는지 적은 이력이다. 다른 하나는 지금 장면에서 성립하는 관계의 집합이다. **Predicate**란 특정 물체에 관해 참과 거짓을 가릴 수 있는 조건이다. 가령 `inside(sauce, basket)`은 소스가 바구니 안에 있는지 묻는다. 시점 t에 관측이 들어오면 perception module은 식별한 물체 집합과 현재 참인 predicate 집합 Pₜ를 내놓는다. Simulation에서는 물체의 pose를 직접 쓸 수 있다. Verifier는 원소 수가 시시각각 달라지는 이 집합을 입력으로 받아 판정하므로 policy 내부의 hidden state에 접근할 필요가 없다. [물체 관계 표현](https://arxiv.org/pdf/2612.30140v1#page=2)

### 어떤 단계부터 시작할 수 있을까?

실행에 앞서 GPT-5.5가 최초 장면에서 지시와 관련된 물체를 고른다. RelVerify는 관계에 등장하는 대상이 모두 이 목록에 포함된 경우에만 그 관계를 남긴다. 이 과제에서는 수프와 소스, 바구니 외에 탁자와 gripper도 선택된다. 각 물체가 탁자 위에 있어야 집기 단계를 시작할 수 있기 때문이다. Gripper와 물체 사이의 관계를 보면 로봇이 둘 중 무엇을 집었는지도 알 수 있다. [Task 00 명세](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/plan_specs/libero_10_task0_plan_dag_gpt55.json)

두 번째 호출에서 LLM은 지시, 필요한 부분만 남긴 초기 장면, 사용할 수 있는 predicate 목록과 JSON schema를 받는다. 각 단계와 선후 관계를 방향성 비순환 그래프(DAG)로 작성하면 validator가 물체와 predicate 참조, 단계 ID, 변화의 부호, 그래프 구조를 검사한다. 오류가 있으면 그 내용을 LLM에 돌려보내 명세를 다시 만든다. RelVerify는 단계가 끝난 뒤에도 유지해야 할 조건을 추려 최종 목표를 정한다. 두 물체는 끝까지 바구니 안에 있어야 하지만 손으로 계속 잡고 있을 필요는 없다. 저자들은 과제별로 필요한 초기 관계가 같아 명세 하나를 여러 실행에 재사용했다. 명세를 만들 때 이후의 관측이나 실패 label은 쓰지 않는다. [Fig. 1과 명세 생성 절차](https://arxiv.org/pdf/2612.30140v1#page=3) · [생성 조건](https://arxiv.org/pdf/2612.30140v1#page=5)

공개 파일의 단계 ID를 따르면 0 → 1은 수프를 집어서 넣는 순서이고 2 → 3은 소스를 집어서 넣는 순서다. 두 경로를 잇는 화살표가 없어 수프와 소스 중 어느 쪽을 먼저 집어도 된다. 이렇게 필요한 선후 관계만 지정하는 방식이 partial order다. Fig. 1에서는 같은 두 경로를 각각 V₁ → V₃, V₂ → V₄로 표시했다. 아래는 소스에 적용하는 조건이다.

| 단계 | 시작 조건 | 예상하는 변화 | 완료에 필요한 상태 |
| --- | --- | --- | --- |
| 소스 집기 | 소스가 탁자 위에 있다 | 소스를 잡고 탁자에서 떨어진다 | Gripper가 소스를 잡고 있다 |
| 소스 넣기 | 집기를 마쳤고 소스를 잡고 있다 | 바구니에 들어가고 손에서 놓인다 | 소스가 바구니 안에 있다 |

### 바구니에 넣었다고 인정하는 순간

새 관측이 들어올 때마다 verifier는 Pₜ와 Pₜ₊₁을 비교한다. 새로 참이 된 predicate에는 더하기 부호를, 사라진 predicate에는 빼기 부호를 붙인다. 이 중 어느 한 단계라도 명세에 예상한 변화로 적어 둔 것만 남긴다. 부호까지 일치해야 한다. 같은 시점의 변화는 묶어서 처리한다. 파일에서 어느 줄이 먼저 나오는지에 따라 판정이 달라지는 일을 막기 위해서다. [Algorithm 1과 갱신 규칙](https://arxiv.org/pdf/2612.30140v1#page=4)

실행을 설명할 수 있는 해석마다 완료한 단계, 현재 활성화된 단계, 활성 단계별로 이미 관측한 변화를 보관한다. 처음에는 두 집기 단계가 모두 활성화된다. 관측한 변화를 여러 단계에 서로 다르게 배정할 수 있다면 가능한 해석을 각각 유지한다. 활성 단계가 완료되려면 예상한 변화 중 하나 이상을 관측했고 새 장면에서 **완료 조건이 모두** 성립해야 한다. 그러고 나면 선행 단계를 모두 마쳤고 시작 조건도 충족한 후속 단계를 활성화한다. 이미 처리한 변화가 반복되거나 이전에 마친 단계로 설명할 수 있는 변화가 뒤늦게 들어오면 기존 해석을 그대로 유지할 수도 있다.

[공개한 predicate 기록](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_compact/libero10_predicate_traces.jsonl)을 읽어 보면 변화의 증거와 완료 조건을 따로 두는 이유가 드러난다. 아래 숫자는 episode 026에서 로봇이 움직인 시간을 가리키는 control step이다. 네 가지 작업 단계에 붙인 ID와 구분해야 한다.

| Control step | 관측한 변화 | Monitor의 판단 |
| --- | --- | --- |
| 64 → 114 | 64에 수프와 탁자의 지지 관계가 잠시 사라지고 114에 수프를 잡은 관계가 생긴다. | 탁자에서 떨어졌다는 증거만으로는 집기가 끝나지 않는다. 잡았다는 사실까지 확인돼야 넣기를 시작할 수 있다. |
| 160 → 174 | 160에 수프가 바구니에 들어가고 174에 손에서 놓인다. | 160에 이미 넣기 완료 조건을 만족한다. 이후의 놓기는 앞서 완료한 단계로 설명할 수 있다. |
| 253 → 255 | 소스가 탁자에서 떨어진 뒤 gripper에 잡힌다. | 255에 두 번째 집기를 완료한다. |
| 283 → 285 | 소스가 먼저 손에서 놓이고 두 step 뒤 바구니 안에 들어간다. | 소스를 놓은 시점에는 넣기 단계가 아직 진행 중이다. 바구니 안에 들어와야 완료된다. |

Control step 291에 소스가 바구니 안에 있다는 관계가 사라지지만, 넣기 단계의 명세에는 이 관계가 생기는 방향만 적혀 있다. 바구니에서 벗어난 변화도, 탁자 위에 다시 놓인 변화도 감시 대상에서 빠진다. 완료 이력에는 여전히 네 단계가 남는다. 총 520 step의 실행을 마칠 때는 모든 단계를 완료한 해석이 하나 이상 남아 있어야 하고 **두 물체 모두 바구니 안에 있어야** 한다. 소스가 두 번째 조건을 만족하지 못해 최종 판정은 실패다. [Episode 026 판정 기록](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl) · [변화 선별과 종료 검사 코드](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/vla_runtime/plan_spec_hypothesis_monitor.py)

실행 중에 위반을 잡는 경우도 있다. Task 03, episode 041에서는 156에 검은 그릇이 수납장 안에 들어갔다는 관계가 관측된다. 탁자에서 떨어진 증거는 있지만 그릇을 잡았다는 확인이 없다. 이 관계가 생긴 이유를 설명할 수 있는 유일한 단계는 그릇 넣기인데 아직 그 단계를 시작할 수 없다. 남은 해석이 없어 verifier가 즉시 위반을 판정한다. 여기서 위반이 없다는 판정은 지금까지 관측한 내용과 모순되지 않는 설명이 하나 이상 남았다는 뜻이다. Verifier는 모순을 보고하고 팔 제어는 policy가 맡는다. [서랍 과제 명세](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/plan_specs/libero_10_task3_plan_dag_gpt55.json) · [위반 기록](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl)

## 검증 결과

### 실행이 끝나기 전에 실패를 알 수 있었던 경우는 몇 번일까?

저자들은 LIBERO-10의 simulation 과제 열 개마다 공식 π₀.₅ checkpoint를 50회씩 실행했다. 과제마다 10회는 교란 없이 진행했고, gripper 조기 개방, 물체 이동, end-effector의 평행 이동과 회전에 각각 10회씩 배정했다. 교란을 설정한 400회 중 실제로 교란이 발생한 경우는 391회다. LIBERO가 별도로 과제 성패를 채점해 실패 238회, 성공 262회로 나뉘었다. Recall은 실패 중 검출한 비율, false-positive rate(FPR)는 성공 중 잘못 경보를 낸 비율이다. [Simulation 설정](https://arxiv.org/pdf/2612.30140v1#page=4) · [공개 자료 설명](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/DATA.md)

논문은 실행마다 최종 판정 하나를 집계한다. 필자는 저자들이 공개한 [simulation 판정 기록](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl)과 [실물 로봇 판정 기록](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/real_robot/episode_results.jsonl)을 읽고 처음으로 모순이 드러난 시점에 따라 다시 나눴다. 여기서 실행 중 위반은 저장해 둔 관측을 순서대로 재생하는 도중 모순이 드러났다는 뜻이다. 로봇을 실제로 멈췄을 때의 효과는 이 기록으로 알 수 없다.

| 실패한 실행 | 실행 중 위반 | 종료 때만 검출 | 놓친 실패 |
| --- | ---: | ---: | ---: |
| LIBERO-10 · π₀.₅, simulator의 물체 pose · 238회 | 3 | 220 | 15 |
| Stretch 3 · 과일 놓기, 두 카메라 · 40회 | 15 | 25 | 0 |
| Stretch 3 · 블록 쌓기, 두 카메라 · 40회 | 20 | 20 | 0 |

Simulation에서 실행 중 위반을 검출한 세 건은 모두 종료 검사에서도 실패했다. 중복 집계를 피하려고 `online_detected`가 참이면 실행 중 위반 열에 한 번만 넣었다. 나머지 220건은 `terminal_detected`만 참이었다. 따라서 실행 중 위반으로 잡힌 실패는 238회 중 3회로 1.3%이고, 종료 검사까지 포함하면 238회 중 223회로 93.7%다. 실행 중 위반이 나온 세 기록의 길이는 각각 520 step이며 최초 위반 시점은 각각 156, 246, 179였다. 공개 replay 코드는 위반을 발견한 경우에도 종료 검사를 호출한다. [채점 코드](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/analysis/run_effect_hypothesis_monitor.py#L139-L163) · [실행 길이](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/data/videos/simulation/index.jsonl)

### GPT-4.1이 판정을 맡으면 무엇이 달라질까?

일곱 baseline은 모두 같은 실행과 지시를 평가했다. 각 검출기가 볼 수 있는 정보는 다르다. 가장 직접적인 비교는 GPT-4.1에 RelVerify가 쓰는 초기 관계, 명세, 부호가 붙은 변화 기록을 똑같이 주고 실행 전체에 대한 판정을 한 번 요청하는 조건이다. [Baseline 설정](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.30140v1#page=6)

| LIBERO-10 검출기 | 판정에 쓰는 정보와 방식 | Recall | FPR |
| --- | --- | ---: | ---: |
| RelVerify | 명세와 변화 기록을 규칙으로 검사 | 93.7% | 0.0% |
| Spec+Event-LLM | 같은 정보로 GPT-4.1이 판정 | 94.5% | 10.3% |
| REFLECT-Adapted | Predicate가 바뀔 때마다 GPT-4.1에 질의 | 94.1% | 4.2% |
| Guardian-Endpoint | 처음과 마지막 장면 | 70.2% | 59.2% |
| Qwen3-VL-32B-Instruct-FP8 | 전체 영상 | 86.6% | 16.8% |
| RoboFAC | 전체 영상 | 88.7% | 69.5% |
| SAFE | Policy feature를 학습한 검출기 | 78.6% | 7.3% |
| STAC | 연속된 action 예측 간 일관성 | 42.0% | 8.0% |

{% assign comparison = page.figures[1] %}
{% include paper-figure.html figure=comparison lang="ko" %}

필자가 공개 결과를 episode ID로 맞춰 보니 두 방식이 함께 잡은 실패는 220건, GPT-4.1만 잡은 실패는 5건, RelVerify만 잡은 실패는 3건이었다. 둘 다 놓친 실패는 10건이다. 공통으로 검출한 220건을 다시 나누면 RelVerify가 실행 중 위반을 잡은 3건 전부와 종료 때만 잡은 217건이다. GPT-4.1이 검출한 실패는 총 2건 더 많았고 성공 262건 중 오경보는 RelVerify의 0건에서 27건으로 늘었다.

영상 baseline과 비교할 때는 RelVerify가 simulator의 물체 pose를 쓰는 이점도 섞인다. 같은 정보를 주는 이 비교에서 판정 방식의 영향을 더 잘 분리할 수 있다. REFLECT-Adapted는 평균 17.3 control step마다 LLM을 한 번 불렀다. RelVerify는 명세를 만든 뒤 추가 호출이 없었다. [GPT-4.1 판정](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/metadata/llm_planspec_event_stream_gpt41_results.jsonl) · [RelVerify 판정](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/semantic_eval_client/data/relverify_eval/simulation/episode_results.jsonl)

### 순서를 하나로 고정하면 안 될까?

단계와 predicate, 성립 조건을 그대로 두고 독립된 목표 사이의 순서까지 하나로 고정하면 recall은 95.0%, FPR은 4.2%로 오른다. 가령 수프부터 집으라고 정하면 소스부터 옮긴 정상 실행도 탈락할 수 있다. 별도의 ablation에서는 관련된 변화가 관측될 때마다 허용되는 순서의 바로 다음 단계에 맞아야 한다고 요구했다. 이 strict prefix matching에서는 recall이 99.6%에 이르지만 성공한 실행의 59.5%에도 경보를 낸다. 순서 고정은 어느 단계를 다음에 할 수 있는지를 바꾸고, strict matching은 관측을 단계와 짝짓는 조건을 더 엄격하게 만든다. [Ablation 설계](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.30140v1#page=7)

{% assign ablation = page.figures[2] %}
{% include paper-figure.html figure=ablation lang="ko" %}

명세를 쓰는 모델이 과제의 의미를 바꿀 수도 있다. 입력 맥락과 prompt, schema, 검증 절차를 고정했을 때 GPT-5.5, GPT-4.1, Claude Sonnet 4, Gemini 2.5 Pro는 각각 명세 열 개를 모두 맞혔고 검출 결과도 같았다. GPT-4.1 Mini는 바구니 안에 넣으라는 지시를 `inside` 대신 `on`으로 적었다. 명세 열 개 중 하나가 잘못되자 전체 recall은 94.5%, FPR은 9.9%가 됐다. 이 실험에서 LLM은 verifier가 쓸 규칙을 작성한다. 앞서 살펴본 Spec+Event-LLM에서는 실행 전체를 직접 판정했다. [Table 2](https://arxiv.org/pdf/2612.30140v1#page=7)

### 중간 단계까지 정확히 짚었을까?

Monitor는 남아 있는 모든 해석이 공통으로 완료했다고 판단한 단계만 집계한다. 사람이 별도로 영상을 보고 완료한 단계를 표시한다. Progress-Set Exact Match(PSEM)는 두 집합이 정확히 일치한 실행의 비율이다. Progress-Set IoU는 교집합 크기를 합집합 크기로 나눠 부분 점수를 주며 두 집합이 모두 비면 1점으로 친다. LIBERO-10에서는 500회 중 455회가 정확히 일치했고 평균 IoU는 94.0%였다. 두 지표는 실행마다 집합 하나를 비교하므로 개별 단계를 완료했다고 본 시점까지 일치했는지는 알 수 없다. [Annotation 절차](https://arxiv.org/pdf/2612.30140v1#page=5) · [Fig. 3](https://arxiv.org/pdf/2612.30140v1#page=6)

저자들은 놓친 실패 15건 중 대부분이 물체 관계 규칙은 만족했지만 LIBERO가 허용한 배치 범위를 벗어난 경우라고 설명한다. 사람과 중간 단계 판단이 엇갈릴 때는 반대 방향의 차이도 보인다. Fig. 4에서 사람은 접시 중심에서 조금 벗어난 머그를 제대로 놓았다고 인정하지만 규칙은 해당 관계를 인정하지 않는다. 다른 사례에서는 물체가 안착하기도 전에 규칙이 안에 들어갔다고 판단한다. [오류 분석](https://arxiv.org/pdf/2612.30140v1#page=7)

{% assign mismatch = page.figures[3] %}
{% include paper-figure.html figure=mismatch lang="ko" %}

실물 실험에서는 사람이 이동형 매니퓰레이터 Stretch 3의 gripper를 원격조작해 과제마다 성공 10회와 의도한 오류 40회를 만들었다. Head camera와 wrist camera의 영상에서 YOLO-World로 물체를 검출한 뒤 규칙을 적용해 predicate를 구했다. 첫 과제는 파란 접시에 바나나를 놓고 이어서 사과를 놓는 것이고 두 번째는 노란 블록 위에 빨간 블록을 쌓는 것이다. 순서를 어기거나 엉뚱한 물체를 집거나 물체를 떨어뜨리는 오류를 포함했다. 두 과제에서 오류 80건을 모두 검출하고 성공 20건을 모두 통과시켰다. 완료 단계 집합은 과일 과제 50회 중 46회, 블록 과제 50회 중 50회에서 일치했다. 공개한 실물 평가에서는 실행 도중 위반이 발생하면 그 직전까지 일관되게 추적한 단계 집합을 채점한다. 저자들은 불일치 네 건의 원인을 물체 식별 오류와 gripper가 잡은 대상을 잘못 연결한 오류에서 찾았다. 이 실험이 측정한 범위는 원격조작으로 만든 실물 상호작용의 판정 성능이다. [실물 실험 설정](https://arxiv.org/pdf/2612.30140v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.30140v1#page=7) · [단계 채점](https://github.com/lhorse010/relverify/blob/4af968610cc30c852dc15bcd7f6bda5e713b4cb0/DATA.md#real-robot-table-1)

## 추가 분석

두 물체를 목표 위치에 남겨 둬야 하는 로봇이라면, 이미 달성한 단계와 지금도 유지되는 조건을 따로 기록하는 RelVerify의 설계를 가져갈 만하다.

**한계(저자).** Monitor가 추론할 수 있는 관계는 미리 정의한 predicate에 한정되고, 정확한 관계가 목록에 있어도 명세를 만드는 모델이 다른 관계를 고를 수 있다. [논문의 한계](https://arxiv.org/pdf/2612.30140v1#page=7)

**확인 제안.** 한 번 성립한 containment 관계가 여러 관측에 걸쳐 계속 사라져 있으면 경고하는 규칙을 추가하고, 규칙을 정할 때 쓰지 않은 바구니 과제 실행에서 기존 방식과 경고 시점 및 오경보를 비교한 뒤 실제 개입이 도움이 되는지 시험할 수 있다.

### 관련 논문

- [VLA가 계획을 다시 세울 때마다 action 사이의 attention을 읽는 TRACE](/paper/p/2612.06941/)
- [LIBERO-10의 첫 경보에서 개입하면 어떤 실패를 구하고 어떤 성공을 잃는지 시험한 ReSET](/paper/p/2612.24820/)
- [프로그램의 현재 단계에 따라 빈 gripper의 의미를 판단하는 FMSA](/paper/p/2612.26338/)
