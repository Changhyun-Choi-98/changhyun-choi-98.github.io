---
layout: paper-brief
nav_exclude: true
section: paper
title: "SCALPEL: a SCoped Action-Level Patching and Evaluation Loop for Robot Code Policies"
description: "SCALPEL checks the physical handoff after a robot code edit. On 10 simulated RoboDojo tasks, refinement took 28.2% less time, but 3% of audited local passes failed the full task."
paper_id: "arxiv:2612.23648"
permalink: /paper/p/2612.23648/
comment_id: "paper-2612.23648"
date: 2026-12-16
last_modified_at: 2026-12-18
published_on: 2026-12-15
language: en
comments: true
authors: ["Yihua Ren", "Zhuoyuan Yu", "Jinghan Tan", "Yuhang Zhang", "Jianfei Yang", "Lejia Sun"]
affiliations: ["Independent Researcher", "Nanyang Technological University", "Beihang University", "Xidian University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.23648v1
aliases: ["SCALPEL"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.23648v1
  - label: Code and two LIBERO-PRO examples
    url: https://github.com/Reyihua/SCALPEL
summary: "SCALPEL tests a repaired robot action up to the point where the next action can take over. On 10 simulated RoboDojo tasks, this approach cut refinement time from 248.7 to 178.6 minutes, though 3% of the locally accepted candidates that underwent a full audit failed it."
summary_ko: "SCALPEL은 로봇의 동작 하나를 고치면 다음 동작이 시작할 조건을 갖췄는지까지 검사한다. RoboDojo 시뮬레이션 10개 task에서 수정과 검증 시간은 248.7분에서 178.6분으로 줄었지만, 동작별 검사를 통과한 후보를 별도로 감사하자 그중 3%는 전체 과제에서 실패했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.method, artifact.evaluation-protocol, system.code-as-policy, agent.code-generation, agent.failure-recovery, agent.self-verification, trainstage.training-free, goal.compute-efficiency, goal.success-improvement]
featured_tags: [system.code-as-policy, agent.self-verification, agent.failure-recovery, goal.compute-efficiency, bench.robodojo]
conditions:
  - label: "SCALPEL on HarnessPAI, ASPIRE and reproduced COAP · LIBERO Spatial, Object and Goal"
    source: "§§3–4.2, Eqs. 1–8, Table 1, LIBERO block"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, family.llm, agent.tool-use, agent.episodic-memory, role.verifier, modality.language, action.policy-code, execution.closed-loop, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "SCALPEL on the same three systems · LIBERO-PRO Swap and Task"
    source: "§§3–4.2, Table 1, LIBERO-PRO block"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, family.llm, action.policy-code, modality.language, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.input-perturbation, metric.success-rate]
  - label: "SCALPEL on the same three systems · 42 simulated RoboDojo tasks including zero-success tasks"
    source: "§§3–4.2, Table 1, RoboDojo block"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, family.llm, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Original refinement in HarnessPAI, ASPIRE and reproduced COAP · matched starting points for each pair"
    source: "§4.1 and Table 1, original refinement columns"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, probe.matched-baseline, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Code as Policies and CaP-Agent0 · references without a matched offline refinement treatment"
    source: "Table 1, footnote 2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, action.policy-code, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "LIBERO-PRO Goal · matched source data for skill libraries and a no-import control"
    source: "§4.3 and Table 2"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, agent.skill-library, ablation.data-matched, metric.success-rate]
  - label: "RoboDojo · 10 tasks with free edits, node edits or conditional repair and an independent audit of local passes"
    source: "Table 3 and PDF p. 8, Why local edits can remain expensive"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, evalcoverage.multi-task-evaluation, probe.controlled-ablation, probe.error-analysis, metric.success-rate]
  - label: "LIBERO and LIBERO-PRO Spatial · four repair and verification configurations"
    source: "Appendix D, Table 7"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, probe.controlled-ablation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "LIBERO and LIBERO-PRO Goal 3 · visually guided drawer corrections using frozen π0.5"
    source: "Appendices A–B, Tables 4–5, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, family.vla, modelname.pi0-5, adapt.frozen-backbone, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, modality.language, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.articulated-object, exposure.held-out, unseen.unseen-layout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Adapted HarnessPAI on both drawers · shared offline diagnosis"
    source: "Appendix C.1, Table 5"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.libero-pro, family.vla, modelname.pi0-5, adapt.frozen-backbone, task.pick-and-place, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-10 task 9 · microwave entry and withdrawal with frozen π0.5, previously seen evaluation layouts"
    source: "Appendix C.2, Table 6 and Fig. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, adapt.frozen-backbone, exposure.seen, task.pick-and-place, object.articulated-object, scenario.multi-stage, probe.re-evaluation, metric.success-rate]
  - label: "RoboDojo stack bowls · developmental grasp failure with frozen π0.5, head and wrist views for diagnosis"
    source: "Appendix C.3, Fig. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, family.vla, modelname.pi0-5, adapt.frozen-backbone, task.grasping, probe.error-analysis, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.offline-assessment]
  - label: "Authors’ public loop, smoke test and two LIBERO-PRO example policies"
    source: "Reyihua/SCALPEL README, Try the patch generator and Reproduction scope"
    tags: [release.open-code, access.public-download, bench.libero-pro]
figures:
  - image: /paper/p/2612.23648/images/action-checks.png
    alt:
      en: "The bottle tips after release. SCALPEL revises the release function and tests it on the current failure and selected earlier layouts."
      ko: "병을 놓은 뒤 기울어지자 release 함수를 고치고 현재 실패와 과거 layout 일부를 검사하는 SCALPEL의 구조."
    caption:
      en: "Follow the bottle from the red release box to the checks below. Panel c shows extra historical failures and random exploration. The main rule in §3.3 and the separate Spatial ablation in Appendix D use different selection procedures."
      ko: "빨간 release 상자에서 아래쪽 검사 단계로 따라가 보자. 패널 c에는 과거 실패와 무작위 탐색도 표시돼 있다. 본문 §3.3의 선택 규칙과 부록 D의 Spatial ablation은 이 두 항목을 다르게 다룬다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.23648v1#page=4
  - image: /paper/p/2612.23648/images/drawer-rollouts.png
    alt:
      en: "Two simulated drawer tasks show the initial scene, transport and native success for a bowl above and a cream cheese package below."
      ko: "시뮬레이션에서 위쪽은 그릇, 아래쪽은 크림치즈를 서랍에 넣는 과제의 시작 장면과 운반, 최종 성공 장면."
    caption:
      en: "The middle column shows transport after control has returned to the original policy. In the lower row, handoff occurs at step 178, the transport frame at 185 and success at 241. Both rows show repaired development runs."
      ko: "가운데는 원래 policy에 제어를 돌려준 뒤 물체를 운반하는 장면이다. 아래쪽은 step 178에 제어를 돌려주고 185에 운반을 시작해 241에 성공했다. 두 줄 모두 수정 후의 개발용 실행이다."
    locator: "Fig. 5 · PDF p. 11 (S1)"
    source: https://arxiv.org/pdf/2612.23648v1#page=11
  - image: /paper/p/2612.23648/images/validation-timelines.png
    alt:
      en: "Blue and orange timelines compare verification after failure for LIBERO bowl placement and RoboDojo laptop and headphone storage."
      ko: "LIBERO의 그릇 놓기와 RoboDojo의 노트북·헤드폰 정리에서 실패 뒤 검증 순서를 파랑과 주황으로 비교한 그림."
    caption:
      en: "On the left, both schedules finish with the same code. On the right, blue stops at headphone pickup and orange at the batch endpoint. Only the left pair measures comparable validation endpoints."
      ko: "왼쪽은 두 절차의 최종 코드가 같다. 오른쪽은 파란 선이 헤드폰을 집은 시점에, 주황 선이 전체 묶음의 검사를 마친 시점에 끝난다. 두 종료 시점을 직접 비교할 수 있는 쪽은 왼쪽이다."
    locator: "Fig. 3 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.23648v1#page=8
---

## At a Glance

- **Problem.** A robot can open its gripper on command and still leave the bottle tipping over. Even a one-function edit can change what the next action encounters.
- **Contribution.** SCALPEL limits where a repair can run and checks the physical state it leaves behind. The model weights stay fixed.
- **Novelty.** The proposed change determines which previous successes to revisit. The verifier replays the approach and tests the repaired action up to the point where its successor can take over.
- **Evidence.** Across three systems and three simulated benchmarks, mean refinement time fell by 12.0–58.1%. Frozen policies improved on eight of the nine comparisons.
- **Limitation.** On a ten-task RoboDojo subset, 3.0% of audited candidates that had passed the local checks failed a full task. The authors did not test the procedure on a physical robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Picture the bottle in Figure 2. It stays in the gripper during transport, then tilts when the fingers open. How much of the program should a developer replay after changing `release()`? Ending the test as soon as the fingers open misses the tilt. Running every remaining action on every previous layout can make checking a small fix more expensive than writing it. In the authors’ LIBERO runs with whole-program revisions, 73.3% of revisions touched another function too, 46.7% broke at least one previously passing case, and verification accounted for 73.1% of refinement time. [Introduction and Fig. 1](https://arxiv.org/pdf/2612.23648v1#page=1) · [Fig. 2](https://arxiv.org/pdf/2612.23648v1#page=4)

### A drawer, a bowl and a change of target

The two rows of Figure 5 look nearly identical at the start. On LIBERO Goal task 3 the robot must open the top drawer and put the bowl inside. On LIBERO-PRO Goal variant 3 the instruction asks for cream cheese. The original program on development layout 0 of the second task picked up the bowl. A successful grasp of the wrong object was already enough to explain the failure. Changing the motion into the drawer would leave that mistake in place. [Appendices A–B](https://arxiv.org/pdf/2612.23648v1#page=11)

An offline coder examined the failed execution and added a guard, a condition that decides when the correction should run. The detector used the task-specific visual description “blue box” for the cream cheese. The correction took over at step 105 when the arm approached the wrong object, guided the grasp to the package and returned control at step 178. The original lift and transport code resumed. Transport began at step 185, and the simulator registered task success at step 241 of the 300 actions allowed. The policy code and π0.5 stayed fixed throughout that run. The authors report the observed trigger and handoff steps but give no numeric distance threshold for this detector. [Fig. 5 and Table 4](https://arxiv.org/pdf/2612.23648v1#page=11)

{% assign drawers = page.figures[1] %}{% include paper-figure.html figure=drawers lang="en" %}

The upper row required a different guard. On LIBERO layout 2 the end effector stalled near the drawer before it could grasp the bowl. At step 126 the correction lifted it and repositioned it above the visually detected bowl. Control returned at step 162, transport began at 208 and the task succeeded at 284. The original nine successful development layouts retained identical action hashes in the paired check. All ten now passed. On 40 separate evaluation layouts the frozen policy succeeded 39 times, yet the extra branch never ran. That detail changes what the score tells us about the correction. [Appendix B](https://arxiv.org/pdf/2612.23648v1#page=11)

For cream cheese, the development score went from 0/10 to 9/10. The six-proposal budget expired with one unsolved layout. During frozen testing the branch ran on 38/40 layouts and the policy succeeded on 33/40. Those counts describe different events. Each task used layouts 0–9 for development and 10–49 for evaluation, with one run per evaluation layout and a fixed policy seed. Neither task has a paired run of its original policy on those same 40 layouts. Both drawer studies tested candidates from fresh initial states through the complete task. They illustrate how a guard works. The main experiment below changes how the guard is tested. [Appendix A and Table 4](https://arxiv.org/pdf/2612.23648v1#page=11) · [Appendix C.1](https://arxiv.org/pdf/2612.23648v1#page=12)

### How to test the state that the next action inherits

At each execution step the program reads an observation, the instruction and its own state. It emits an action and an updated program state. An action function can use geometric control, call a frozen vision-language-action model or combine the two. Between runs an LLM agent revises code using execution traces and frames. The first violated condition tells it where to inspect. If the object was already missing at the start of transport, the preceding grasp and lift need inspection. All other action implementations stay fixed during that repair. There is no gradient update or new training loss. [§3, Eqs. 1–2](https://arxiv.org/pdf/2612.23648v1#page=3) · [LLM usage statement](https://arxiv.org/pdf/2612.23648v1#page=9)

Two decisions govern the new branch. **Applicability** asks whether every required measurement, such as object-to-gripper offset or remaining action count, lies within limits fixed before validation. A missing or nonfinite reading fails the test. **Trigger** asks whether the failure condition is present. Only when both hold can an input guard choose a replacement or an output guard add a bounded correction after the original action. Otherwise the old behavior runs. Layout IDs and seeds cannot serve as shortcuts. [§3.1, Eqs. 2–3](https://arxiv.org/pdf/2612.23648v1#page=4)

To test the bottle repair, replay the preceding actions and read the entry observations again. A replay can produce a slightly different grasp. The local verdict requires three checks on this run. [§3.2, Eqs. 4–5](https://arxiv.org/pdf/2612.23648v1#page=4)

| Check | What the verifier needs to establish |
| --- | --- |
| Entry P | Did transport leave the object in a state from which release can be tested? Finger separation alone cannot prove a lift. |
| Trace Q | Did the gripper open and did the placement meet the action’s outcome conditions? Inspect what happened to the bottle during release. |
| Handoff B | Compare horizontal object-to-goal distance with its tolerance, relative height with its allowed interval and remaining actions with the minimum budget. A terminal action has no successor requirement. |

The handoff check lets a probe stop before withdrawal. It establishes only the declared conditions for starting that motion. An invalid entry or measurement must be resolved before acceptance. The correction must actually fire and fix the current failure, while a historical probe outside its range can pass on the unchanged branch. [§§3.2–3.3](https://arxiv.org/pdf/2612.23648v1#page=5)

### Which old successes deserve another run?

For each earlier success, memory records the entry state, trigger variables, output margins and program revision. Section 3.3 takes one third of the distinct successes, rounded up. With four prior successes, for example, the candidate needs two historical probes plus the current failure. With none, it needs only the current failure. Cases expected to activate the patch come first, followed by cases with missing context, cases near a boundary and the rest. Within a group, distance to the threshold comes first, then the smallest remaining physical margin. Missing context is reconstructed without shrinking the sample. This order ranks exposure to the edit without estimating a probability of failure. [Eqs. 6–8](https://arxiv.org/pdf/2612.23648v1#page=5)

Any failed required check rolls back the edit. A passing candidate still has to finish the current case under the simulator’s own success rule before moving on. A later failure can reopen diagnosis. Once five different development layouts have succeeded in sequence, the program is frozen without replaying the whole batch. Earlier successes can therefore belong to older revisions. Frozen tests run complete tasks and never feed the repair process. The main rule uses old failures for diagnosis and adds no random probes. The extra checks drawn in Figure 2c appear in a separate form in the Spatial experiment below. [§3.3 and §4.1](https://arxiv.org/pdf/2612.23648v1#page=5) · [Appendix D.1](https://arxiv.org/pdf/2612.23648v1#page=13)

## Evidence

### What did each minute buy?

Each pair starts with the same policy, models, tools, development cases and computing resources on one RTX PRO 6000. The authors reproduced COAP from its paper. CaP and CaP-X’s CaP-Agent0 appear only as references because their selected configurations lack a comparable offline repair loop. The experiments use simulated manipulation with observation-based feedback. The paper gives no single arm model, camera arrangement or action-vector specification shared by all three benchmarks. [§4.1](https://arxiv.org/pdf/2612.23648v1#page=5)

Read each arrow from original refinement to SCALPEL. Success rate measures complete tasks after freezing. Time is the mean per development case, counting diagnosis, code generation, replay of preceding actions, rejected candidates and validation. It excludes queueing, independent audits and frozen evaluation. The task counts below describe coverage. Table 1 does not give the raw number of evaluation rollouts behind each percentage. [Metrics](https://arxiv.org/pdf/2612.23648v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.23648v1#page=7)

| Simulation benchmark | System | Success rate (%) | Change (points) | Minutes per case |
| --- | --- | --- | --- | --- |
| LIBERO · 30 tasks | HarnessPAI | 98.1 → 98.8 | +0.7 | 249.7 → 146.2 |
| LIBERO | ASPIRE | 98.9 → 98.6 | −0.3 | 193.2 → 117.5 |
| LIBERO | COAP | 99.1 → 99.4 | +0.3 | 289.0 → 121.2 |
| LIBERO-PRO · 60 task–condition pairs | HarnessPAI | 96.5 → 97.9 | +1.4 | 340.5 → 240.8 |
| LIBERO-PRO | ASPIRE | 97.9 → 98.7 | +0.8 | 213.2 → 147.9 |
| LIBERO-PRO | COAP | 97.2 → 98.9 | +1.7 | 278.8 → 245.3 |
| RoboDojo · 42 tasks | HarnessPAI | 53.3 → 58.8 | +5.5 | 233.7 → 178.6 |
| RoboDojo | ASPIRE | 32.5 → 41.8 | +9.3 | 271.9 → 208.3 |
| RoboDojo | COAP | 63.5 → 66.7 | +3.2 | 294.7 → 189.3 |

LIBERO includes ten tasks each in Spatial, Object and Goal. COAP had little room to improve there, yet it saved 58.1% of development time. LIBERO-PRO changes object positions or redirects the instruction, keeping related variants together in the same split. RoboDojo includes even tasks with zero successes. ASPIRE gained 9.3 points there and lost 0.3 on LIBERO. That exception matters for anyone relying on the new procedure to preserve all existing capabilities. [§4.2](https://arxiv.org/pdf/2612.23648v1#page=6)

### Does restricting the edit save time on its own?

On ten RoboDojo tasks, the authors held other conditions fixed and measured **total** refinement time. When every candidate had to complete the task, narrowing edits from the whole program to one node raised total time from 248.7 to 274.9 minutes and lowered success from 45.7% to 33.7%. Combining conditional edits, handoff checks and selective replay reached 47.9% in 178.6 minutes. Relative to unrestricted edits that saves 28.2% and adds 2.2 points. Relative to the node-only restriction it saves 35.0% and adds 14.2 points. This comparison changes several things together. It cannot apportion the gains between the guard and the shorter check. [Table 3](https://arxiv.org/pdf/2612.23648v1#page=7) · [Interpretation](https://arxiv.org/pdf/2612.23648v1#page=8)

Of the locally accepted candidates audited independently, 3.0% failed a complete task. The paper gives no raw audit count. Calling those failures regressions would require checking whether the parent program succeeded under the same conditions. The audit did not guide subsequent edits. [False qualification definition](https://arxiv.org/pdf/2612.23648v1#page=6)

A separate experiment across the Spatial suites in LIBERO and LIBERO-PRO helps locate the savings. All four configurations used the same final full-task development check and averaged 88.9% task success. Under full-task candidate testing, restricting edits reduced revision rounds from six to four and verification time from 228 to 156 minutes. Keeping four rounds and testing locally on all eligible history brought verification down to 120 minutes. Selecting historical successes cut it to 107 minutes with editing unchanged at 15 minutes. This last variant kept past failures mandatory and mixed risk, diversity and random exploration. Its 13-minute saving cannot be attributed to the exact one-third rule in §3.3. [Appendix D.1](https://arxiv.org/pdf/2612.23648v1#page=13) · [Table 7](https://arxiv.org/pdf/2612.23648v1#page=14)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="en" %}

### Why a faster check can matter more than a reusable skill

In an earlier LIBERO bowl-placement trace, both schedules tried one candidate, ended with identical code and scored 44/45 on held-out layouts. From each method’s first development failure, the revised grasp was tested at 10.7 seconds under targeted refinement. Validation ended at 69.2 seconds of simulator activity versus 172.6 for adapted HarnessPAI. On RoboDojo, the 611.1-second mark records headphone pickup, whereas 2,887.5 seconds includes the baseline batch and a timeout. Dividing these wall times would compare different endpoints. [§4.2](https://arxiv.org/pdf/2612.23648v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.23648v1#page=8)

The [ASPIRE radio example](/paper/p/2607.00272/) shows how a successful change of approach becomes a skill for another coding session. How much checking does importing a skill save? On LIBERO-PRO Goal the original COAP library achieved 78.0% reuse without edits, yet adaptation took 221.4 minutes versus 224.9 with no import. Both scored 98.2%. For HarnessPAI, switching from the original library to SCALPEL’s library and procedure reduced unchanged reuse from 72.0% to 45.0% while adaptation fell from 289.7 to 165.2 minutes. The source data were matched, but the library and the verification procedure changed together. [§4.3 and Table 2](https://arxiv.org/pdf/2612.23648v1#page=7)

One caution comes from the drawer comparison. Adapted HarnessPAI also scored 39/40 on the bowl and reached 39/40 on cream cheese against SCALPEL’s 33/40. The developers shared diagnostic knowledge and worked sequentially without blinding. The [authors’ code release](https://github.com/Reyihua/SCALPEL) provides two LIBERO-PRO examples and a smoke test for generating and compiling candidate patches. Reproducing the rollouts also requires external services, model weights and experiment records. [Table 5](https://arxiv.org/pdf/2612.23648v1#page=12)

## Further Analysis

The most useful record to keep beside a repair is the measured margin at the handoff. It explains why an earlier success might deserve another run after a small edit.

**Limitation (authors).** The simulation results leave statistical non-inferiority and the cost of checking repairs on a physical robot unresolved. [Conclusion](https://arxiv.org/pdf/2612.23648v1#page=9)

**Proposed check.** For each audited failure, rerun the parent and candidate from matched initial states and report how often a previous success was lost, separating those cases from failures common to both versions.

### Related Papers

- [How CaAP preserves program state during control handoffs](/paper/p/2611.40563/)
- [Where ReCaP resumes execution after a code repair](/paper/p/2612.17848/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Gripper가 명령대로 벌어져도 방금 놓은 병이 쓰러질 수 있다. 함수 하나를 고쳐도 다음 동작이 시작하는 물리적 상태는 달라진다.
- **기여.** SCALPEL은 수정한 코드가 실행될 조건을 한정하고 동작이 끝난 뒤의 상태를 검사한다. 모델의 가중치는 고정한다.
- **Novelty.** 수정안에 따라 다시 검사할 과거 성공 사례를 고른다. 해당 동작에 도달하는 비용까지 계산하되, 동작의 결과와 다음 동작의 진입 조건을 확인하면 개별 검사를 끝낸다.
- **검증.** 세 시스템과 세 시뮬레이션 benchmark의 아홉 조합에서 평균 개발 시간이 12.0~58.1% 줄었다. 개발을 끝내고 고정한 policy의 success rate는 여덟 조합에서 올랐다.
- **한계.** RoboDojo 10개 task에서 동작별 검사를 통과하고 별도로 전체 과제를 수행한 후보 중 3.0%가 실패했다. 실물 로봇으로는 검증하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

그림 2의 병을 보자. 운반할 때까지는 gripper가 병을 잡고 있었다. 손가락을 벌리자 병이 기울었다. 이때 `release()`를 고친 개발자는 프로그램을 어디까지 다시 실행해야 할까? 손가락이 벌어지는 순간 검사를 마치면 병이 기우는 것을 놓친다. 반대로 과거에 성공한 모든 장면에서 뒤에 남은 동작까지 매번 실행하면 코드 한 줄을 고치는 것보다 검사가 더 비싸질 수 있다. 저자들이 LIBERO에서 프로그램 전체를 수정할 수 있게 했을 때 수정안의 73.3%가 실패한 함수 외에 다른 함수도 건드렸다. 46.7%는 이전에 통과한 사례를 하나 이상 실패로 바꿨고, 전체 개발 시간의 73.1%는 검증에 쓰였다. [서론과 Fig. 1](https://arxiv.org/pdf/2612.23648v1#page=1) · [Fig. 2](https://arxiv.org/pdf/2612.23648v1#page=4)

### 같은 서랍 앞에서 그릇을 집으면 언제 실패할까?

그림 5의 두 줄은 처음 장면만 보면 거의 같다. LIBERO Goal task 3의 지시는 맨 위 서랍을 열고 그릇을 넣으라는 것이다. LIBERO-PRO Goal variant 3에서는 넣어야 할 물건이 크림치즈로 바뀐다. 두 번째 과제의 개발용 layout 0에서 기존 프로그램은 그릇을 집었다. 그릇을 제대로 잡았어도 이미 목표물 선택에서 실패했다. 서랍 안으로 팔을 넣는 경로를 조절해도 잘못 잡은 물건이 바뀌지는 않는다. [부록 A–B](https://arxiv.org/pdf/2612.23648v1#page=11)

개발 단계에서 코드를 고치는 agent는 실패 당시의 관측을 살펴보고 보정 동작을 실행할 시점을 정하는 조건문인 **guard**를 넣었다. 크림치즈 포장을 영상에서 찾을 때는 이 과제에 맞춰 ‘blue box’라는 표현을 썼다. 팔이 엉뚱한 물체에 접근하자 step 105에서 보정 동작이 시작됐고, 영상을 따라 크림치즈를 잡은 뒤 step 178에서 원래 코드에 제어를 돌려줬다. 기존 코드가 물체를 들어 올리고 운반하는 일을 이어받았다. 운반을 시작한 시점은 step 185이고, 시뮬레이터가 최종 성공으로 판정한 시점은 허용된 300 step 중 241번째였다. 이 실행 도중에는 policy 코드와 π0.5 모두 바뀌지 않았다. 저자들은 보정이 시작되고 끝난 시점을 밝혔지만 접근을 판정한 구체적인 거리 임계값은 제시하지 않았다. [Fig. 5와 Table 4](https://arxiv.org/pdf/2612.23648v1#page=11)

{% assign drawers = page.figures[1] %}{% include paper-figure.html figure=drawers lang="ko" %}

위쪽 장면에는 다른 guard가 필요했다. LIBERO layout 2에서 팔 끝이 그릇을 잡기도 전에 서랍 앞에서 멈췄다. 정체를 감지한 보정 코드가 step 126에 팔을 들어 영상에서 찾은 그릇 위로 옮겼다. Step 162에 원래 policy가 다시 제어를 맡았고, 208에 운반을 시작해 284에 과제를 마쳤다. 이전부터 성공하던 개발용 layout 9개에서는 수정 전후에 실행한 action의 해시가 각각 같았다. 이제 개발용 10개가 모두 성공했다. 그런데 별도 평가용 layout 40개에서는 고정한 policy가 39번 성공하는 동안 새로 넣은 분기가 한 번도 실행되지 않았다. 따라서 이 39번의 성공을 보정 동작의 효과로 볼 근거는 없다. [부록 B](https://arxiv.org/pdf/2612.23648v1#page=11)

크림치즈 과제에서는 개발 성적이 0/10에서 9/10으로 올랐다. 수정안 여섯 개를 모두 써도 한 장면은 해결하지 못했다. 이후 고정한 policy를 평가하자 40번 중 38번은 새 분기가 작동했고, 과제 전체는 33번 성공했다. 분기가 작동한 횟수와 과제를 마친 횟수를 구분해야 한다. 두 과제 모두 layout 0~9로 개발하고 10~49에서 policy seed를 고정해 한 번씩 평가했다. 같은 평가용 40개에서 수정 전 policy를 함께 돌린 기록은 없다. 또 이 서랍 사례에서는 매번 초기 상태에서 과제 끝까지 실행해 수정안을 검증했다. 여기서 볼 수 있는 것은 guard의 동작이다. 아래 본 실험에서는 그 guard를 검사하는 절차까지 바꾼다. [부록 A와 Table 4](https://arxiv.org/pdf/2612.23648v1#page=11) · [부록 C.1](https://arxiv.org/pdf/2612.23648v1#page=12)

### 다음 동작이 넘겨받는 상태를 어떻게 검사할까?

프로그램은 step마다 현재 관측과 지시문, 프로그램 내부 상태를 읽고 이번 action과 다음 내부 상태를 출력한다. 각 동작 함수는 기하학적 제어를 쓰거나 가중치를 고정한 vision-language-action 모델을 호출할 수 있고, 둘을 섞어 쓸 수도 있다. LLM agent는 실행과 실행 사이에 기록과 영상을 읽고 코드를 고친다. 먼저 물리적 조건이 처음 깨진 곳에서 원인을 찾는다. 운반을 시작할 때 이미 물건을 놓쳤다면 앞서 잡고 들어 올린 과정부터 살펴봐야 한다. 원인이 된 동작을 고칠 때 나머지 동작 코드는 유지한다. 새 loss를 만들거나 gradient로 가중치를 갱신하는 과정은 없다. [§3, 식 1–2](https://arxiv.org/pdf/2612.23648v1#page=3) · [LLM 사용 설명](https://arxiv.org/pdf/2612.23648v1#page=9)

새 분기를 타려면 두 가지 조건이 맞아야 한다. **Applicability**는 이 상황에서 보정 동작을 써도 되는지 판단한다. 물체와 gripper 사이의 위치 차이, 남은 action 수 등 필요한 측정값이 모두 검증 전에 정해 둔 범위에 들어와야 한다. 값이 없거나 유한한 수가 아니면 통과하지 못한다. **Trigger**는 고치려던 문제가 실제로 나타났는지 확인한다. 둘 다 맞을 때 입력 쪽 guard는 대체 동작을 선택하고, 출력 쪽 guard는 기존 동작이 끝난 뒤 정해진 범위 안에서 보정한다. 그 밖에는 기존 동작을 그대로 실행한다. 이 조건을 판정할 때는 layout 번호나 seed를 쓰지 않는다. [§3.1, 식 2–3](https://arxiv.org/pdf/2612.23648v1#page=4)

이제 병을 놓는 코드를 검사해 보자. 먼저 그 동작 직전까지의 과정을 다시 실행하고 진입 시점의 관측을 새로 읽는다. 같은 동작을 반복해도 병을 잡은 상태는 조금씩 달라질 수 있다. 이 실행에서 다음 세 가지를 모두 만족해야 동작별 검사를 통과한다. [§3.2, 식 4–5](https://arxiv.org/pdf/2612.23648v1#page=4)

| 검사 | 확인할 내용 |
| --- | --- |
| 진입 P | 운반이 끝났을 때 병을 놓는 동작을 시험할 수 있는 상태인가? 손가락 사이의 간격만으로 병을 들어 올렸다고 판정할 수는 없다. |
| 실행 기록 Q | Gripper가 열렸고 물체를 놓는 동작이 정해 둔 결과를 냈는가? 놓는 동안 병에 무슨 일이 일어났는지 살핀다. |
| 인계 B | 물체와 목표 사이의 수평 거리는 허용 오차 안에 있는가? 상대 높이는 허용 구간 안이고, 남은 action 수는 필요한 최솟값 이상인가? 마지막 동작에는 후속 동작의 진입 조건이 없다. |

다음 동작에 제어를 넘길 조건인 **handoff 조건**을 확인하면 팔을 빼기 전에 개별 검사를 마칠 수 있다. 여기까지 보장하는 것은 팔을 빼기 시작할 때 필요하다고 미리 정한 조건뿐이다. 진입 상태나 측정값이 유효하지 않다면 후보를 채택하기 전에 문제를 해결해야 한다. 지금 실패한 사례에서는 반드시 보정 코드가 실행돼 그 실패를 해결해야 한다. 과거에 성공한 사례가 보정 범위 밖이라면 기존 분기를 실행해 통과해도 된다. [§§3.2–3.3](https://arxiv.org/pdf/2612.23648v1#page=5)

### 이전에 성공했던 장면 중 무엇을 다시 돌릴까?

각 성공 기록에는 진입 상태, trigger에 쓰인 변수, 출력이 허용 범위를 벗어나기까지 남은 여유, 당시의 코드 버전이 들어간다. 본문 §3.3에서는 중복을 뺀 과거 성공 수를 3으로 나눠 올림한 만큼 고른다. 예를 들어 앞서 성공한 사례가 4개라면 그중 2개와 현재 실패한 사례를 검사한다. 과거 성공이 없으면 현재 실패만 확인한다. 보정 코드가 실행될 것으로 예상되는 사례를 맨 앞에 두고, 판단에 필요한 정보가 빠진 사례와 경계에 가까운 사례, 나머지 순으로 정렬한다. 같은 그룹 안에서는 임계값까지의 거리가 짧은 순으로, 그다음에는 출력의 물리적 여유가 작은 순으로 고른다. 정보가 빠졌다면 표본 수를 줄이지 않고 다시 관측한다. 이 순서는 수정의 영향을 받을 만한 사례를 먼저 검사하기 위한 것으로, 각 사례의 실패 확률을 나타내지는 않는다. [식 6–8](https://arxiv.org/pdf/2612.23648v1#page=5)

필수 검사 중 하나라도 실패하면 코드를 되돌린다. 모두 통과한 후보도 현재 사례에서 시뮬레이터의 최종 성공 조건을 만족해야 다음 사례로 넘어간다. 뒤에서 또 실패하면 원인을 다시 찾는다. 서로 다른 개발용 layout 5개를 순서대로 성공하면 전체를 처음부터 다시 돌리지 않고 코드를 고정한다. 따라서 앞서 성공한 기록은 이전 버전의 결과일 수 있다. 최종 평가에서는 전체 task를 실행하며 그 결과를 다시 코드 수정에 쓰지 않는다. 본문 규칙은 과거 실패를 진단 자료로 쓰고 무작위 검사를 추가하지 않는다. 그림 2c에 보이는 추가 검사는 뒤에서 살펴볼 별도 Spatial 실험에서 다른 방식으로 쓰인다. [§3.3과 §4.1](https://arxiv.org/pdf/2612.23648v1#page=5) · [부록 D.1](https://arxiv.org/pdf/2612.23648v1#page=13)

## 검증 결과

### 개발 시간에는 어떤 작업이 들어가나?

각 비교 쌍은 초기 policy, 모델, 도구, 개발 사례와 연산 자원을 맞췄다. GPU는 RTX PRO 6000 한 장을 썼다. COAP는 저자들이 기존 논문을 보고 재현한 버전이다. CaP와 CaP-X의 CaP-Agent0는 같은 방식의 오프라인 수정 절차를 적용할 수 없어 참고용으로만 실렸다. 세 benchmark 모두 시뮬레이션에서 관측을 받아 조작한다. 세 환경에 공통으로 적용할 로봇 팔 기종, 카메라 구성, action 벡터 규격은 논문에서 제시하지 않았다. [§4.1](https://arxiv.org/pdf/2612.23648v1#page=5)

화살표 왼쪽은 각 시스템의 기존 방식, 오른쪽은 SCALPEL을 적용한 결과다. Success rate는 개발이 끝난 뒤 고정한 policy가 전체 task에 성공한 비율이다. 시간은 개발 사례당 평균이며 진단, 코드 생성, 앞 동작 재실행, 거절된 후보 검사와 검증을 포함한다. 대기 시간과 별도 감사, 고정한 policy의 최종 평가 시간은 뺐다. 아래 task 수는 과제 범위를 나타낸다. 원문 Table 1은 각 백분율을 계산한 평가 rollout 수를 따로 제시하지 않는다. [지표 정의](https://arxiv.org/pdf/2612.23648v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.23648v1#page=7)

| 시뮬레이션 benchmark | 시스템 | Success rate (%) | 변화 (%p) | 사례당 시간 (분) |
| --- | --- | --- | --- | --- |
| LIBERO · 30개 task | HarnessPAI | 98.1 → 98.8 | +0.7 | 249.7 → 146.2 |
| LIBERO | ASPIRE | 98.9 → 98.6 | −0.3 | 193.2 → 117.5 |
| LIBERO | COAP | 99.1 → 99.4 | +0.3 | 289.0 → 121.2 |
| LIBERO-PRO · task와 조건 60개 조합 | HarnessPAI | 96.5 → 97.9 | +1.4 | 340.5 → 240.8 |
| LIBERO-PRO | ASPIRE | 97.9 → 98.7 | +0.8 | 213.2 → 147.9 |
| LIBERO-PRO | COAP | 97.2 → 98.9 | +1.7 | 278.8 → 245.3 |
| RoboDojo · 42개 task | HarnessPAI | 53.3 → 58.8 | +5.5 | 233.7 → 178.6 |
| RoboDojo | ASPIRE | 32.5 → 41.8 | +9.3 | 271.9 → 208.3 |
| RoboDojo | COAP | 63.5 → 66.7 | +3.2 | 294.7 → 189.3 |

LIBERO는 Spatial, Object, Goal 각 10개 task로 구성된다. 여기서 COAP는 이미 성공률이 높아 더 올릴 여지가 작았지만 개발 시간은 58.1% 줄었다. LIBERO-PRO는 물체의 위치나 지시 대상을 바꾸며, 서로 연관된 변형은 같은 데이터 분할에 묶어 두었다. RoboDojo에는 한 번도 성공하지 못한 task까지 포함했다. ASPIRE는 RoboDojo에서 9.3%p 올랐지만 LIBERO에서는 0.3%p 떨어졌다. 개발을 단축하면서 기존 능력을 전부 유지할 수 있기를 기대한다면 이 예외를 주의해서 봐야 한다. [§4.2](https://arxiv.org/pdf/2612.23648v1#page=6)

### 편집 범위만 좁혀도 시간이 줄까?

RoboDojo 10개 task에서는 다른 조건을 고정하고 수정과 검증에 든 총시간을 쟀다. 수정안마다 과제를 끝까지 실행하는 조건에서 편집 범위를 프로그램 전체에서 동작 하나로 좁히자 총시간은 248.7분에서 274.9분으로 늘고 성공률은 45.7%에서 33.7%로 떨어졌다. 조건부 수정과 handoff 검사, 과거 사례 선별을 결합했을 때는 178.6분에 47.9%를 기록했다. 자유롭게 편집한 경우보다 시간은 28.2% 줄고 성공률은 2.2%p 올랐다. 편집 범위만 좁힌 경우와 비교하면 시간은 35.0% 줄고 성공률은 14.2%p 올랐다. 이때 여러 조건이 함께 바뀌므로 guard와 검사 단축이 각각 얼마나 기여했는지는 나눠 말할 수 없다. [Table 3](https://arxiv.org/pdf/2612.23648v1#page=7) · [결과 해석](https://arxiv.org/pdf/2612.23648v1#page=8)

동작별 검사를 통과한 후보 중 독립적으로 다시 평가한 후보의 3.0%가 전체 과제에서 실패했다. 몇 개를 감사했는지는 제시되지 않았다. 이 실패를 수정 때문에 잃은 성공으로 집계하려면 수정 전 프로그램이 같은 조건에서 성공했는지부터 확인해야 한다. 저자들은 감사 결과를 후속 수정에 사용하지 않았다. [False qualification의 정의](https://arxiv.org/pdf/2612.23648v1#page=6)

LIBERO와 LIBERO-PRO의 Spatial 과제만 모은 별도 실험에서는 어느 단계에서 시간을 줄였는지 더 구체적으로 볼 수 있다. 네 조건 모두 마지막 개발 단계에서 동일한 전체 과제 검사를 거쳤고 평균 성공률은 88.9%였다. 후보를 매번 끝까지 실행하면서 편집 범위를 좁히자 수정 횟수가 6회에서 4회로, 검증 시간이 228분에서 156분으로 줄었다. 수정 횟수를 4회로 유지한 채 검사 가능한 과거 사례를 모두 쓰되 해당 동작까지만 확인하자 검증 시간이 120분으로 줄었다. 여기서 과거 성공 중 일부를 골라 검사하면 편집 시간은 15분으로 같고 검증 시간은 107분이 됐다. 마지막 조건에서는 과거 실패를 필수로 검사했고 성공 사례를 고를 때 위험도와 다양성, 무작위 탐색을 함께 썼다. 이 13분 차이를 본문 §3.3의 위험도순 3분의 1 규칙만으로 얻은 효과로 해석하기는 어렵다. [부록 D.1](https://arxiv.org/pdf/2612.23648v1#page=13) · [Table 7](https://arxiv.org/pdf/2612.23648v1#page=14)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="ko" %}

### 검사가 끝난 시점과 skill 재사용의 효과

앞서 수행한 LIBERO 그릇 놓기 실험에서는 두 절차가 각각 후보 하나를 시험했고 최종 코드가 같았다. 별도 평가에서도 양쪽 모두 44/45였다. 각 방식이 개발 중 처음 실패한 순간을 기준으로 시간을 재면 SCALPEL은 10.7초에 수정한 grasp를 시험했다. 시뮬레이터가 실제로 작동한 시간을 합산했을 때 검증을 마친 시점은 SCALPEL이 69.2초, 저자들이 조정한 HarnessPAI가 172.6초였다. RoboDojo에서는 경과 시간을 쟀다. 611.1초는 헤드폰을 집은 시점이고, 2,887.5초는 baseline이 전체 묶음을 검사하면서 timeout까지 포함한 시점이다. 종료 조건이 달라 이 두 수치로 전체 과제의 속도 향상 배수를 구할 수는 없다. [§4.2](https://arxiv.org/pdf/2612.23648v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.23648v1#page=8)

[ASPIRE의 라디오 접근 사례](/paper/p/2607.00272/)를 보면 접근 방향을 바꿔 문제를 푼 경험이 다른 coding session에서 쓸 수 있는 skill이 된다. 그렇다면 기존 skill을 가져오면 검사도 그만큼 줄어들까? LIBERO-PRO Goal에서 COAP가 기존 library의 코드를 고치지 않고 재사용한 비율은 78.0%였다. 하지만 적응 시간은 library를 가져오지 않은 경우의 224.9분에서 221.4분으로 3.5분만 줄었고 성공률은 양쪽 모두 98.2%였다. HarnessPAI는 기존 library에서 SCALPEL의 library와 개발 절차로 바꾸자 수정 없이 재사용한 비율이 72.0%에서 45.0%로 떨어졌는데도 적응 시간은 289.7분에서 165.2분으로 줄었다. Library를 만든 원자료는 맞췄지만 library와 검증 절차가 함께 달라졌다. [§4.3과 Table 2](https://arxiv.org/pdf/2612.23648v1#page=7)

처음의 서랍 과제에서도 예외를 볼 수 있다. 저자들이 조정한 HarnessPAI도 그릇 과제에서 39/40을 기록했고, 크림치즈에서는 SCALPEL의 33/40보다 높은 39/40을 기록했다. 두 방식을 순차적으로 개발했고 진단 정보를 공유했으며 blind 실험은 아니었다. [저자 공개 코드](https://github.com/Reyihua/SCALPEL)는 LIBERO-PRO 예제 두 개와 수정안 생성 및 컴파일을 확인하는 smoke test를 제공한다. 전체 rollout을 재현하려면 외부 서비스와 모델 가중치, 실험 기록까지 필요하다. [Table 5](https://arxiv.org/pdf/2612.23648v1#page=12)

## 추가 분석

수정한 코드와 함께 남겨 둘 만한 정보는 다음 동작에 제어를 넘길 때 측정값이 허용 범위 안에서 얼마나 여유가 있었는지다. 그 여유가 작았다면 사소한 코드 변경 뒤에도 이전 성공 사례를 다시 시험할 이유가 생긴다.

**한계(저자).** 시뮬레이션 결과만으로는 통계적 비열등성이나 실물 로봇에서의 검증 비용을 판단할 수 없다. [결론](https://arxiv.org/pdf/2612.23648v1#page=9)

**확인 제안.** 감사에서 실패한 사례마다 수정 전후 프로그램을 동일한 초기 상태에서 실행해, 양쪽 모두 실패한 경우와 수정 뒤에만 실패한 경우를 나눠 집계해 보자.

### 관련 논문

- [CaAP가 제어권이 넘어갈 때 프로그램 상태를 보존하는 방법](/paper/p/2611.40563/)
- [ReCaP가 코드 수정 후 실행을 재개하는 위치](/paper/p/2612.17848/)
