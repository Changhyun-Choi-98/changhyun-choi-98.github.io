---
layout: paper-brief
nav_exclude: true
section: paper
title: "LongRua-Mech: Agency Above, Accountability Below for Compositional Robot-Use Agents"
description: "In LongRua-Mech, allowing uncertain releases raised Astra’s success rate by 11.30 percentage points on 239 RoboDojo layouts. What did the gripper checks miss?"
paper_id: "arxiv:2612.36158"
permalink: /paper/p/2612.36158/
comment_id: "paper-2612.36158"
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Dongping Liu", "Wei Xiong", "Chao Hua", "Fei Huang"]
affiliations: ["Longshine AI Research, China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.36158v1"
aliases: ["LongRua-Mech", "LongMech", "HostCustodyLedger", "PlacementGuard", "RoboDojo-Sim"]
resource_links:
  - label: Paper PDF
    url: "https://arxiv.org/pdf/2612.36158v1"
  - label: "Runtime code at 872e05a"
    url: "https://github.com/LongShine-AI-Research/LongRua-Mech/tree/872e05a"
  - label: "RoboDojo Agent Track submission"
    url: "https://github.com/XPolicyLab/XPolicyLab/pull/292"
summary: "In LongRua-Mech, allowing a release when evidence was missing but no check failed raised Astra’s success rate by 11.30 percentage points over a strict rule on 239 RoboDojo layouts. The share of episodes with an incompletely verified opening rose by 58.58 points."
summary_ko: "LongRua-Mech에서 위반 없이 일부 근거만 빠졌을 때도 그리퍼를 열 수 있게 하자 RoboDojo 공통 배치 239개에서 Astra의 성공률이 엄격한 규칙보다 11.30%p 올랐다. 근거가 불완전한 채 한 번이라도 그리퍼를 연 시행의 비율도 58.58%p 늘었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.failure-detection, contribution.system, contribution.method, contribution.empirical-analysis, contribution.audit, artifact.controller, artifact.toolkit, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, trainstage.training-free, release.open-code]
featured_tags: [system.rua, system.code-as-policy, role.verifier, bench.robodojo, armcount.bimanual]
conditions:
  - label: "LongRua-Mech · GPT-6.3 Astra high · guards off · 1,700 RoboDojo Agent Track episodes"
    source: "Fig. 1, §§2–4.2, Tables 1–2, 5 and 31, Appendix A, deploy.yml at 872e05a"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, role.executor, role.controller, agent.replanning, agent.failure-recovery, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, action.joint-position, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, task.grasping, task.pick-and-place, task.insertion, task.button-pressing, task.pouring, task.folding, object.occlusion, object.partial-observability, scenario.long-horizon, scenario.multi-stage, metric.success-rate, metric.task-score, metric.latency, goal.precision]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Frozen SAM 3 and calibrated head and wrist views · target estimates and refinement"
    source: "Table 1, §3.5, §4.5, Fig. 4a and Appendix A"
    tags: [methodrole.frozen-tool, adapt.frozen-backbone, role.state-estimator, topic.3d-perception, evalenv.simulation, bench.robodojo, cameraview.multi-view, execution.closed-loop, object.occlusion]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "GPT-6.2 Sol high and xhigh · two full 1,700-episode runs with the same tool interface"
    source: "§4.2, Tables 2, 6–7, 20 and 31"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, action.policy-code, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency, statistics.paired-trials, statistics.confidence-interval]
  - label: "Astra and Sol · strict, selective and advisory release rules with wrist refinement disabled"
    source: "§§3.2–3.3 and 4.4, Fig. 3, Appendix A, Tables 9–12 and 18"
    tags: [methodrole.ablation, role.verifier, evalenv.simulation, bench.robodojo, armcount.bimanual, task.grasping, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.intervention-rate, dataunit.episode, dataquality.missingness]
  - label: "Basic stepwise with both planners and Basic composed with Sol only"
    source: "§4.3, Fig. 2, Appendix A, Tables 8–9 and 17–18"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.task-score]
  - label: "Optional versus mandatory transfer, removal of servo tools, and Astra component ablations"
    source: "§§3.4–3.5 and 4.3, Tables 8–9 and 16–18"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, task.pick-and-place, protocol.closed-loop-rollout, probe.controlled-ablation, probe.error-analysis, statistics.paired-trials, issue.prompt-sensitivity, metric.success-rate, metric.latency]
  - label: "Constructed inputs for four support geometries and synthetic triangulation"
    source: "§4.5 and Tables 3–4"
    tags: [evalenv.software-benchmark, datasource.synthetic-data, protocol.offline-evaluation, role.verifier, probe.stress-test, metric.pose-error]
  - label: "Same-episode release evidence, explicit declarations and external scoring"
    source: "Table 14, Fig. 5 and Appendices D–E, Tables 23–27"
    tags: [evalenv.simulation, bench.robodojo, audittarget.protocol-audit, issue.metric-validity, protocol.offline-evaluation, probe.error-analysis, dataunit.episode, auditoutcome.failure-mode, metric.success-rate]
  - label: "44 Astra terminal clips from simulation · one human and one offline VLM"
    source: "§4.6, Appendices E–F and Tables 28–30"
    tags: [evalenv.offline-replay, bench.robodojo, datasource.simulation-data, dataunit.video-clip, family.vlm, protocol.offline-evaluation, protocol.manual-rating, dataquality.annotation-agreement, probe.independent-judge]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.evaluation-only, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.evaluation-only, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.evaluation-only, stage.offline-assessment]
figures:
  - image: /paper/p/2612.36158/images/runtime.png
    alt:
      en: "Python policy, three evidence states and host controls next to a two-arm charger insertion."
      ko: "Python policy, 세 가지 근거 상태, host의 제어 기능과 두 팔로 충전기를 꽂는 예시."
    caption:
      en: "Follow the arrows down from a Python cell to the host and back up with a receipt. In the charger example, moving the arms expires earlier sightings. The host records that change even with the opening guard off."
      ko: "Python 코드에서 host로 내려가는 명령과 다시 올라오는 실행 기록을 따라가 보자. 오른쪽 충전기 예시에서 팔을 움직이면 이전 관측의 효력이 사라진다. 그리퍼를 여는 동작을 차단하는 기능을 꺼도 이 변화는 기록된다."
    locator: "Fig. 1 · PDF p. 2"
    source: "https://arxiv.org/pdf/2612.36158v1#page=2"
  - image: /paper/p/2612.36158/images/mug-episodes.png
    alt:
      en: "Pairs of layouts in which the agent’s report, external score or evidence category changes."
      ko: "배치가 달라질 때 성공 선언, 외부 채점, 관측 근거 중 하나씩만 달라지는 세 쌍의 기록."
    caption:
      en: "Read the middle row from L0 to L4. Both episodes include a blind opening and end with a success claim. Only L4 earns a pass. The fractions count openings executed out of those checked."
      ko: "가운데 행의 L0과 L4를 비교하면 둘 다 근거가 부족한 상태에서 그리퍼를 열었고 성공을 선언했지만 L4만 외부 평가를 통과했다. 분수는 검사한 횟수 중 실제로 그리퍼를 연 횟수다."
    locator: "Fig. 5c · PDF p. 31"
    source: "https://arxiv.org/pdf/2612.36158v1#page=31"
  - image: /paper/p/2612.36158/images/opening-checks.png
    alt:
      en: "Episode success and opening exposure for two planners and three rules, with counts of checks by verdict."
      ko: "두 planner와 세 규칙에서 관측한 episode 성공률, 근거가 부족한 채 그리퍼를 연 시행의 비율, 판정별 검사 횟수."
    caption:
      en: "Panel a counts each of 238 layouts once per setting. Panel b counts individual checks over 240 episodes per setting. For Astra selective, 58.8% on the left means 140 of 238 episodes had a blind opening. The 704 on the right counts individual provisional openings."
      ko: "왼쪽은 조건마다 공통 배치 238개를 한 번씩 세고, 오른쪽은 조건별 240회 시행에서 발생한 검사를 건별로 센다. Astra selective에서 왼쪽 58.8%는 238회 중 140회에 미확인 상태로 한 번이라도 열었다는 뜻이다. 오른쪽 704는 그 상태로 연 횟수다."
    locator: "Fig. 3 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.36158v1#page=10"
---

## At a Glance

- **Problem.** A gripper can hide the hook just as it is about to let go of a mug. A missing view and a visible miss call for different decisions.
- **Contribution.** LongRua-Mech lets a model write Python for each scene while a separate runtime tracks which observations are still valid after motion.
- **Novelty.** The runtime distinguishes a measured violation, an unknown and a pass. A separate rule decides which of those findings can authorize opening the gripper.
- **Evidence.** On 239 matched RoboDojo-Sim layouts, allowing an unknown when no check failed raised success over the strict rule by 12.55 percentage points with GPT-6.2 Sol and 11.30 with GPT-6.3 Astra.
- **Limitation.** The authors used one simulator seed. The full 1,700-episode Astra run had the release guard off, so its score cannot tell us how often that guard would have intervened.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### When can the robot let go of a mug?

In two runs of `hang_mugs`, the agent opened its gripper with incomplete evidence and declared success. The evaluator accepted just one run. The authors separate three records. The host records what it could check (E), the agent can report completion (C), and the simulator assigns a binary outcome (Y). The paper gives the decision rules and the totals for each mug layout. It does not publish a frame-by-frame trace of those two episodes. [Table 14](https://arxiv.org/pdf/2612.36158v1#page=25) · [Appendix A](https://arxiv.org/pdf/2612.36158v1#page=21)

The simulated robot has two ARX-X5 arms under joint control. The model starts with the instruction, calibrated RGB views from the head and both wrists, arm and gripper state, and receipts for steps already taken. Each arm supplies six joint angles, one or two gripper values and seven numbers per pose. For each camera the interface accepts a color image, a 3 × 3 intrinsic matrix and a 4 × 4 camera-to-world transform. Both ends of the interface filter even nested fields. Simulator depth, object IDs encoded in instance masks, true object poses and layout IDs stay outside. A frozen SAM 3 model helps locate targets from the permitted views. [Table 5](https://arxiv.org/pdf/2612.36158v1#page=20) · [Robot configuration](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/integrations/xpolicylab/LongMech/deploy.yml#L11-L25)

The planner writes a Python cell to inspect the scene without moving or to compose several movements. Its default instructions recommend a transfer routine for rigid objects moving along one axis. To thread a handle over a hook, the planner can compose its own approach and rotation. The host runs the cell and returns a structured record of the result. The next cell can request another view, change the approach or stop. Everything from the Python namespace to the perception cache resets each episode. Compare [how SEEK keeps a revised grasp check for the next layout](/paper/p/2611.33915/). LongRua-Mech gets no practice across layouts and trains no new weights. [§§2–2.2](https://arxiv.org/pdf/2612.36158v1#page=3) · [§3.4](https://arxiv.org/pdf/2612.36158v1#page=6)

### What survives a movement?

A clear view before reaching still helps plan the next move. To certify support after reaching, the host requires fresh evidence. Whenever a phase takes one or more simulator steps or reports contact, `HostCustodyLedger` advances its version by the step count, with a minimum increment of one, and expires all previous sightings. A negative grasp check sets a flag on that arm. An unknown leaves the flag unchanged and a confirmed hold clears it. Transport while the flag is set earns an unverified-carry entry. The entry alone cannot distinguish a slip from a visual error. [Equation 3.1](https://arxiv.org/pdf/2612.36158v1#page=4)

The host can also react between model calls. Its 25 Hz contact controller uses the arm Jacobian to convert the difference between commanded and observed joint angles into a displacement error at the tool. It advances 2.5 mm per free step and probes in 0.5 mm increments near contact. Two consecutive axial errors above the larger of 0.6 mm and three times the free-motion baseline indicate contact. Two consecutive errors above triple that threshold trigger a 1 mm retreat and one retry. This inference depends on the free arm tracking well enough for a blockage to stand out. [§3.5](https://arxiv.org/pdf/2612.36158v1#page=6) · [Residual calculation](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/protocol/robodojo/servo.py#L167-L174)

### From a missing observation to an opening decision

For hanging, the optional `PlacementGuard` checks retention, distance to the anchor and evidence of engagement. A tabletop placement instead needs a suitable tilt, footprint and height. A container uses its opening and cavity, while a seated insertion requires depth and contact. The geometry determines which checks apply. [§3.3](https://arxiv.org/pdf/2612.36158v1#page=5)

Take an illustrative hanging check using the released code’s 30 mm default. Suppose the hold check passes and the release point is 20 mm from the anchor, but engagement is unknown. The host uses strong Kleene logic, taking the lowest value in the order false, unknown, true. Two passes and a missing reading yield unknown. Move that point to 40 mm and the measured distance violation dominates the missing contact reading. The combined verdict is now false. These distances illustrate the rule. The paper leaves the missing channel in each mug run unspecified. [Equation 3.2](https://arxiv.org/pdf/2612.36158v1#page=5) · [Distance default](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/runtime/guards.py#L54-L56) · [Hanging checks](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/runtime/guards.py#L898-L946)

| Host rule | All checks pass | Evidence missing, no violation | Measured violation |
| --- | --- | --- | --- |
| Strict | Open | Block | Block |
| Selective | Open | Open | Block |
| Advisory | Open | Open | Open |

After a veto, the planner can use the receipt to seek fresh evidence or adjust its target. A **blind opening** means the gripper opened while at least one required observation was missing. Even a measured violation can coincide with a missing reading, so an advisory opening can count in both categories. An empty check list is recorded separately. The evaluator can close the action port, the agent can finish with success, failure or stuck, and budget limits can also end the run. [§2.2](https://arxiv.org/pdf/2612.36158v1#page=4) · [Release rules](https://arxiv.org/pdf/2612.36158v1#page=6)

In the two Astra selective runs, the host allowed four of four openings on layout L0 and two of two on L4. Each run had at least one blind opening and ended with an explicit success claim. The evaluator failed L0 and passed L4. The counts cannot tell us which mug, if any, fell. On the separate randomized task, strict L0 received an all-pass label despite seven vetoes. Three requests failed a measured check and four lacked evidence. The label covers the one opening actually executed. The agent declared success and the evaluator still recorded a failure. [Table 14](https://arxiv.org/pdf/2612.36158v1#page=25)

{% assign mug = page.figures[1] %}{% include paper-figure.html figure=mug lang="en" %}

## Operating Conditions

### How much does allowing uncertainty change?

Across all configurations the authors scored 10,610 episodes. For the ablations they sampled ten layouts from each of 24 task variants covering 20 of the 34 base tasks. Within each planner, the three guard settings shared a prompt prefix, frozen SAM 3, optional routing, servo tools and budgets. Wrist refinement was disabled. Selective used a six-file patch to change which verdicts block an opening. The public commit contains strict and advisory. The patch and raw logs remained private at publication. [§4.1](https://arxiv.org/pdf/2612.36158v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.36158v1#page=21)

Matching by task variant and actual layout leaves 239 cases shared by strict and selective across both models. A win means that only selective solved the layout. For Sol, 30 net wins divided by 239 give a 12.55 percentage point gain. The last column shows the change in the share of episodes with at least one blind opening. [Tables 11–12](https://arxiv.org/pdf/2612.36158v1#page=24)

| RoboDojo-Sim, selective versus strict | Wins / losses | Success rate change | Blind opening exposure change |
| --- | ---: | ---: | ---: |
| GPT-6.2 Sol | 50 / 20 | +12.55 pp | +56.49 pp |
| GPT-6.3 Astra | 43 / 16 | +11.30 pp | +58.58 pp |

Only seven of the 239 layouts became successes under selective for both planners. In 21 of Sol’s 50 wins and nine of Astra’s 43 wins, the selective run never reached an opening check. The policies can take different paths from the same starting layout. These pairs estimate a change in whole-episode performance. They cannot show what would have happened had the robot stopped at exactly the same pose and chosen the opposite release decision. [§4.4](https://arxiv.org/pdf/2612.36158v1#page=9) · [Table 12](https://arxiv.org/pdf/2612.36158v1#page=24)

Adding advisory for both planners leaves **238** shared layouts. Astra solved 177 under strict, 204 under selective and 213 under advisory. Under selective, 77 episodes had no opening. The same 140 episodes with a blind opening thus represent 58.82% of all 238 or 87.0% of the 161 that actually opened. Under advisory, 84 episodes included an opening despite a measured violation. The two exposure categories overlap. [Table 11](https://arxiv.org/pdf/2612.36158v1#page=24)

{% assign exposure = page.figures[2] %}{% include paper-figure.html figure=exposure lang="en" %}

In a separate software test, the geometry-specific guard accepted all 200 valid requests and blocked all 200 blind requests. A planar-only check blocked 150 valid requests across the four geometries. These constructed inputs test the decision logic with known evidence. They provide no estimate of physical drops. [Tables 3–4](https://arxiv.org/pdf/2612.36158v1#page=10)

### Which parts were active in the full run?

Astra high solved 1,482 of 1,700 local RoboDojo-Sim episodes, or 87.18%. Equal weighting of Generalization (600), Precision (400), Long-Horizon (400) and Memory (300) gives 88.27% success and a separate 90.43/100 progress score. The Agent Track excludes Open. Official verification was pending in v1. At commit 872e05a the [README](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/README.md#L27) names Sol xhigh, while the deployment file and Table 2 both identify Astra high as the submission. The submission kept the ledger on and the opening guard off, leaving blind openings unmeasured. Wrist triangulation before insertion or pressing retained the coarse target on all 815 calls. [Table 2](https://arxiv.org/pdf/2612.36158v1#page=8) · [Fig. 4](https://arxiv.org/pdf/2612.36158v1#page=11) · [Submission settings](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/integrations/xpolicylab/LongMech/deploy.yml#L16-L25)

On matched layouts, the full runtime beat a basic stepwise controller by 30.54 percentage points for Sol and 19.25 for Astra (239 pairs per model). That comparison changes both program composition and the tools available. [§4.3](https://arxiv.org/pdf/2612.36158v1#page=8) · [Table 9](https://arxiv.org/pdf/2612.36158v1#page=23)

On 240 layouts, changing the prompt from mandatory to optional transfer took Sol from 105 to 167 successes and Astra from 205 to 202. Even on three task variants where neither Sol setting called the routine, the result changed from 19/30 to 30/30. Instructions can affect the rest of the program. Likewise, disabling the servo also changed prompts and removed refinement, so Sol’s 12.50-point advantage over that package cannot isolate the feedback loop. [§4.3](https://arxiv.org/pdf/2612.36158v1#page=8) · [Table 18](https://arxiv.org/pdf/2612.36158v1#page=27)

The evaluator closed the port on 1,471 of Astra’s 1,482 successes. That left only 11 successes among 109 explicit success claims. Most successful runs ended before the model could speak. In a separate review of 44 terminal clips, neither the human nor the offline model requested rework on any of 16 sampled conflicts. The authors deferred a final visual recheck. [Appendix E](https://arxiv.org/pdf/2612.36158v1#page=30) · [Table 28](https://arxiv.org/pdf/2612.36158v1#page=32)

## Further Analysis

For a robot that can lose sight of its target, I would keep the evidence state and the decision to act in separate log fields. That makes a later review of the mug episodes possible even after the release rule changes.

**Limitation (authors).** The study ran on one seed without hardware trials or independent object-state measurements that would reveal which vetoes prevented drops. [§6.1](https://arxiv.org/pdf/2612.36158v1#page=13)

**Proposed check.** At the first uncertain release, branch the same simulator state into immediate opening and one fresh observation before deciding, then compare drops, task success and extra steps under the same remaining budget. [Open hypothesis H2](https://arxiv.org/pdf/2612.36158v1#page=14)

### Related Papers

- [How JustRUA forces another observation after 20 control steps](/paper/p/2611.16009/)
- [How The Vase Test checks a closing report against independently recorded damage](/paper/p/2612.17223/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 머그잔을 놓기 직전에 그리퍼가 고리를 가릴 수 있다. 고리가 보이지 않는 경우와 손잡이가 고리에서 벗어난 게 보이는 경우에는 대응이 달라야 한다.
- **기여.** LongRua-Mech에서는 모델이 장면에 맞춰 Python 코드를 짠다. 별도의 실행 환경이 로봇이 움직인 뒤에도 어떤 관측을 근거로 쓸 수 있는지 추적한다.
- **핵심 설계.** 검사 결과를 위반, 미확인, 통과로 구분한다. 그리퍼를 열 수 있는 상태는 별도의 규칙으로 정한다.
- **검증.** RoboDojo-Sim 공통 배치 239개에서 위반 없이 일부 근거만 빠진 경우에도 열 수 있게 하자, 모든 근거를 요구할 때보다 성공률이 GPT-6.2 Sol에서 12.55%p, GPT-6.3 Astra에서 11.30%p 올랐다.
- **한계.** 시뮬레이터에서 seed 하나를 사용했다. Astra 전체 평가 1,700회에서는 그리퍼를 여는 동작을 차단하는 기능을 꺼 두어 이 기능이 몇 번 개입했을지 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 언제 머그잔을 놓아도 될까?

머그잔을 거는 `hang_mugs`에서 에이전트는 두 번 모두 근거가 불완전한 채로 그리퍼를 열었고 마지막에 성공을 선언했다. 외부 평가를 통과한 건 그중 한 번이다. 저자들은 세 기록을 구분한다. 코드를 실행하는 호스트가 확인한 근거가 E, 에이전트의 완료 선언이 C, 시뮬레이터가 내린 성공·실패 판정이 Y다. 논문에서 두 배치의 검사 횟수와 판정 규칙은 확인할 수 있다. 프레임별 원자료는 비공개다. [표 14](https://arxiv.org/pdf/2612.36158v1#page=25) · [부록 A](https://arxiv.org/pdf/2612.36158v1#page=21)

시뮬레이터에서는 ARX-X5 두 팔을 관절 단위로 제어한다. 모델이 받는 정보는 작업 지시, 머리와 양쪽 손목에서 얻은 보정된 RGB 영상, 팔과 그리퍼 상태, 실행한 스텝 기록이다. 팔마다 관절각 6개와 그리퍼 관절값 1개 또는 2개를 받고 각 pose는 숫자 7개로 표현한다. 카메라마다 컬러 영상, 3 × 3 내부 파라미터 행렬, 4 × 4 카메라·세계 좌표 변환 행렬을 받는다. 평가기에서 보낼 때와 모델 쪽에서 받을 때 중첩된 필드까지 검사한다. 시뮬레이터가 제공하는 depth, 물체별 정답 마스크, 실제 물체 pose와 배치 ID는 전달하지 않는다. 허용된 영상에서 표적을 찾는 데는 가중치를 고정한 SAM 3를 쓴다. [표 5](https://arxiv.org/pdf/2612.36158v1#page=20) · [로봇 설정](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/integrations/xpolicylab/LongMech/deploy.yml#L11-L25)

상위 planner는 Python 코드 한 블록으로 로봇을 움직이지 않고 장면을 살피거나 여러 동작을 조합한다. 기본 지침은 강체를 한 축으로 옮길 때 공통 이송 절차를 권한다. 손잡이를 고리에 끼울 때는 접근과 회전을 직접 조합할 수 있다. 호스트가 코드를 실행하고 어떤 명령을 수행했는지 돌려주면 다음 블록에서 새 영상을 요청하거나 접근 방향을 바꾸거나 종료할 수 있다. 시행이 끝나면 Python 변수부터 지각 결과를 저장한 캐시까지 초기화한다. [SEEK가 수정한 파지 확인 절차를 다음 배치에서 다시 쓰는 방식](/paper/p/2611.33915/)과 비교해 볼 만하다. LongRua-Mech에서는 배치를 바꿔 가며 연습하거나 모델 가중치를 새로 학습하지 않는다. [§§2–2.2](https://arxiv.org/pdf/2612.36158v1#page=3) · [§3.4](https://arxiv.org/pdf/2612.36158v1#page=6)

### 팔을 옮긴 뒤에도 남는 근거

팔을 뻗기 전에 본 고리 위치는 계획에 참고할 수 있다. 팔을 뻗은 뒤 고리가 잔을 받치는지 판정하려면 새 근거가 필요하다. 이 구분을 관리하는 장부가 `HostCustodyLedger`다. 한 동작 단계에서 시뮬레이터가 한 스텝 이상 진행하거나 접촉 신호가 들어오면 버전 번호를 실행한 스텝 수만큼 올린다. 접촉만 감지했어도 최소 1을 더하고, 앞서 확보한 관측은 모두 유효 목록에서 뺀다. 빈손으로 판정하면 해당 팔에 표시한다. 미확인이면 그대로 두고 파지가 확인돼야 지운다. 표시가 남은 채로 이송하면 ‘파지 미확인 상태로 운반’했다고 기록한다. 이 기록만으로는 물체가 미끄러졌는지 영상 판정이 틀렸는지 구별할 수 없다. [식 3.1](https://arxiv.org/pdf/2612.36158v1#page=4)

호스트는 모델이 다음 코드를 내놓기 전에도 접촉에 대응한다. 25 Hz 제어기는 명령 관절각과 관측 관절각의 차이에 팔의 Jacobian을 곱해 말단 위치 오차를 구한다. 아무것도 닿지 않을 때는 스텝당 2.5 mm, 접촉 부근에서는 0.5 mm씩 전진한다. 진행 축을 따라 잰 오차의 크기가 두 번 연속 문턱값을 넘으면 접촉으로 본다. 문턱값은 0.6 mm와 자유 운동 중 기준 오차의 세 배 중 큰 값이다. 문턱값의 세 배를 연속 두 번 넘으면 동작이 막혔다고 보고 1 mm 물러난 뒤 한 번 더 시도한다. 자유 운동 오차부터 큰 팔에서는 접촉을 구분하기 어렵다. [§3.5](https://arxiv.org/pdf/2612.36158v1#page=6) · [오차 계산 코드](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/protocol/robodojo/servo.py#L167-L174)

### 관측 하나가 빠졌을 때 그리퍼를 여는 규칙

`PlacementGuard`를 켜면 그리퍼를 열기 전에 검사한다. 걸기 과제에서는 파지 유지, 고리까지 거리, 손잡이가 걸렸다는 접촉 근거를 본다. 평면에 세워 두려면 기울기, 바닥에 투영한 영역, 높이가 맞아야 한다. 용기 안에 넣을 때는 입구 안쪽에 들어가는지와 내부 높이 범위를 보고, 삽입할 때는 정해진 깊이까지 들어갔는지와 접촉 여부를 확인한다. 물체를 어떤 형태로 지지할지에 따라 필요한 검사 항목이 달라진다. [§3.3](https://arxiv.org/pdf/2612.36158v1#page=5)

공개 코드에 설정된 고리와의 거리 허용치 30 mm로 예를 들어 보자. 파지는 확인됐고 그리퍼를 열 지점은 고리에서 20 mm 떨어져 있지만, 손잡이가 걸렸는지 확인할 수 없다고 하자. 호스트는 strong Kleene 논리에 따라 위반, 미확인, 통과 순으로 가장 낮은 값을 택한다. 두 항목을 통과하고 하나가 미확인이니 종합 판정은 미확인이다. 거리를 40 mm로 바꾸면 접촉 근거가 여전히 없어도 측정한 거리 위반이 우선한다. 20 mm와 40 mm는 규칙을 설명하기 위한 예시다. 논문에는 두 머그잔 시행에서 구체적으로 어떤 관측이 빠졌는지 나오지 않는다. [식 3.2](https://arxiv.org/pdf/2612.36158v1#page=5) · [거리 기본값](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/runtime/guards.py#L54-L56) · [고리에 걸 때의 검사 코드](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/src/longmech/runtime/guards.py#L898-L946)

| 호스트의 규칙 | 모두 통과 | 일부 미확인, 위반 없음 | 위반을 측정함 |
| --- | --- | --- | --- |
| Strict | 열기 | 차단 | 차단 |
| Selective | 열기 | 열기 | 차단 |
| Advisory | 열기 | 열기 | 열기 |

동작이 차단되면 planner는 이유를 읽고 새 근거를 확보하거나 목표 위치를 조정할 수 있다. 필요한 관측이 하나라도 빠진 채로 그리퍼를 연 경우를 **blind opening**이라고 부른다. 위반을 확인한 항목과 관측이 빠진 항목이 동시에 있을 수 있으므로 advisory에서는 한 동작이 두 범주에 모두 집계되기도 한다. 검사할 항목 자체가 없는 경우는 따로 기록한다. 평가기가 동작을 받는 통로를 닫거나 에이전트가 성공, 실패, 진행 불가를 선언하면 시행이 끝난다. 시간이나 호출 횟수 제한에 걸려도 끝난다. [§2.2](https://arxiv.org/pdf/2612.36158v1#page=4) · [허용 규칙](https://arxiv.org/pdf/2612.36158v1#page=6)

앞에서 본 Astra selective의 머그잔 과제로 돌아가자. L0에서는 네 번의 요청을 모두 허용했고 L4에서는 두 번의 요청을 모두 허용했다. 두 시행 모두 근거가 불완전한 채로 그리퍼를 한 번 이상 열었고 에이전트는 성공을 선언했다. 외부 평가에서는 L0이 실패하고 L4가 성공했다. 이 횟수로는 잔이 실제로 떨어졌는지 알 수 없다. 별도의 무작위 배치 과제에서 strict를 쓴 L0은 일곱 번이나 차단됐는데도 ‘모두 통과’로 기록됐다. 세 번은 위반이 확인됐고 네 번은 근거가 부족했다. ‘모두 통과’는 실제로 그리퍼를 연 한 번에만 해당한다. 이때도 에이전트는 성공을 선언했고 평가기는 실패로 기록했다. [표 14](https://arxiv.org/pdf/2612.36158v1#page=25)

{% assign mug = page.figures[1] %}{% include paper-figure.html figure=mug lang="ko" %}

## 실행 조건과 결과

### 미확인 상태를 허용하면 얼마나 달라질까?

모든 설정을 합쳐 채점한 시행은 10,610회다. 구성 요소를 바꾸는 ablation에는 기본 과제 34개 중 20개를 골랐다. 표준 배치와 무작위 배치 등을 구분한 과제 변형 24개에서 각각 10개씩 배치를 뽑았다. 각 planner 안에서 세 규칙은 공통 프롬프트 앞부분, 고정한 SAM 3, 이송 절차를 선택할 권한, 접촉 제어 도구와 실행 예산을 공유했다. 손목 영상으로 좌표를 보정하는 기능은 모두 껐다. Selective에서는 파일 여섯 개를 수정해 어떤 판정에서 차단할지 바꿨다. 공개한 커밋에 들어 있는 규칙은 strict와 advisory다. 논문 공개 시점에 selective용 수정 파일과 원본 실행 기록은 비공개였다. [§4.1](https://arxiv.org/pdf/2612.36158v1#page=7) · [부록 A](https://arxiv.org/pdf/2612.36158v1#page=21)

과제 변형과 실제 배치 ID를 맞추면 두 모델에서 strict와 selective를 모두 실행한 배치가 239개 남는다. 한 배치에서 selective만 성공하면 1승, strict만 성공하면 1패다. Sol은 50승에서 20패를 뺀 30건을 239로 나누면 성공률 차이 12.55%p를 얻는다. 마지막 열은 근거가 불완전한 상태로 그리퍼를 한 번이라도 연 시행의 비율이 얼마나 달라졌는지 보여 준다. [표 11–12](https://arxiv.org/pdf/2612.36158v1#page=24)

| RoboDojo-Sim, selective와 strict 비교 | 승 / 패 | 성공률 변화 | Blind opening이 있던 시행 비율 변화 |
| --- | ---: | ---: | ---: |
| GPT-6.2 Sol | 50 / 20 | +12.55%p | +56.49%p |
| GPT-6.3 Astra | 43 / 16 | +11.30%p | +58.58%p |

두 모델에서 모두 selective로 바꿨을 때 실패가 성공으로 바뀐 배치는 239개 중 7개였다. Sol의 50승 중 21승, Astra의 43승 중 9승에서는 selective로 실행한 동안 그리퍼를 열기 전 검사를 한 번도 하지 않았다. 같은 배치에서 출발해도 두 규칙 아래에서 로봇이 거치는 경로는 달라질 수 있다. 이 비교로 알 수 있는 것은 시행 전체의 성공률 변화다. 똑같은 자세에서 멈춰 그리퍼를 여는 결정만 반대로 내렸다면 어떻게 됐을지는 알 수 없다. [§4.4](https://arxiv.org/pdf/2612.36158v1#page=9) · [표 12](https://arxiv.org/pdf/2612.36158v1#page=24)

여기에 두 모델의 advisory까지 더하면 공통 배치는 **238개**로 줄어든다. Astra가 성공한 배치는 strict에서 177개, selective에서 204개, advisory에서 213개였다. Selective로 실행한 77회는 그리퍼를 한 번도 열지 않았다. 따라서 blind opening이 있었던 동일한 140회가 전체 238회 중에서는 58.82%, 실제로 한 번이라도 그리퍼를 연 161회 중에서는 87.0%를 차지한다. Advisory에서는 측정된 위반이 있는데도 그리퍼를 연 시행이 84회였다. 두 유형이 한 시행에 함께 나타날 수도 있다. [표 11](https://arxiv.org/pdf/2612.36158v1#page=24)

{% assign exposure = page.figures[2] %}{% include paper-figure.html figure=exposure lang="ko" %}

입력을 직접 구성한 별도의 소프트웨어 시험에서는 지지 형태별 검사기가 정상 요청 200건을 모두 허용했고 근거가 빠진 요청 200건을 전부 차단했다. 네 가지 지지 형태에 평면용 검사만 적용하면 정상 요청 150건을 잘못 막았다. 이 시험은 어떤 근거가 주어졌는지 아는 상태에서 판정 규칙을 검증한다. 물체가 실제로 떨어지는 비율을 추정할 수는 없다. [표 3–4](https://arxiv.org/pdf/2612.36158v1#page=10)

### 전체 평가에서 실제로 작동한 기능

Astra high가 로컬 RoboDojo-Sim에서 성공한 시행은 1,700회 중 1,482회로 87.18%다. Generalization 600회, Precision 400회, Long-Horizon 400회, Memory 300회의 네 영역에 동일한 가중치를 주면 성공률이 88.27%가 된다. 부분 진척도까지 반영한 점수는 100점 만점에 90.43점이다. Agent Track에는 Open이 빠진다. 논문 v1 기준으로 공식 검증 결과는 아직 나오지 않았다. 커밋 872e05a의 [README](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/README.md#L27)에는 Sol xhigh라고 적혀 있지만 실제 제출 설정 파일과 표 2에는 모두 Astra high라고 적혀 있다. 이 설정에서는 장부 기록은 유지하고 그리퍼를 여는 동작을 차단하는 기능은 껐다. 따라서 blind opening 비율은 미측정이다. 삽입하거나 누르기 전에 여러 시점의 영상으로 삼각측량하는 기능은 815번 호출됐지만 매번 원래 추정 좌표를 유지했다. [표 2](https://arxiv.org/pdf/2612.36158v1#page=8) · [그림 4](https://arxiv.org/pdf/2612.36158v1#page=11) · [제출 설정](https://github.com/LongShine-AI-Research/LongRua-Mech/blob/872e05a/integrations/xpolicylab/LongMech/deploy.yml#L16-L25)

한 번에 한 스텝씩 실행하는 기본 제어기와 전체 시스템을 모델별로 239쌍씩 비교했다. 전체 시스템의 성공률은 Sol에서 30.54%p, Astra에서 19.25%p 높았다. 이 비교에서는 여러 동작을 코드로 조합할 수 있는지와 사용할 수 있는 도구가 함께 바뀐다. [§4.3](https://arxiv.org/pdf/2612.36158v1#page=8) · [표 9](https://arxiv.org/pdf/2612.36158v1#page=23)

배치 240개에서 공통 이송 절차를 반드시 쓰라는 지시를 필요할 때 선택하라는 지시로 바꾸자 성공 횟수가 Sol은 105회에서 167회, Astra는 205회에서 202회로 변했다. Sol이 어느 조건에서도 해당 절차를 호출하지 않은 과제 변형 세 개만 봐도 성공 횟수가 30회 중 19회에서 30회로 달라졌다. 지시 문구가 코드의 다른 부분에도 영향을 줄 수 있다는 단서다. 접촉 제어기를 뺀 실험도 프롬프트를 바꾸고 좌표 보정까지 껐다. 이 구성과 비교한 Sol의 성공률 차이 12.50%p를 접촉 제어만의 효과로 볼 수는 없다. [§4.3](https://arxiv.org/pdf/2612.36158v1#page=8) · [표 18](https://arxiv.org/pdf/2612.36158v1#page=27)

전체 평가에서 Astra가 성공한 1,482회 중 1,471회는 평가기가 동작을 받는 통로를 닫으면서 끝났다. 대부분 모델이 선언할 기회조차 없었다. 직접 성공을 선언한 109회 중 외부 평가도 통과한 건 11회였다. 별도 검토에서는 사람 한 명과 오프라인 모델이 시행 끝부분의 영상 44개를 봤다. 성공 선언과 외부 판정이 엇갈린 16개에서 어느 쪽도 재작업을 권하지 않았다. 저자들은 종료 직전에 영상으로 다시 확인하는 절차의 도입을 보류했다. [부록 E](https://arxiv.org/pdf/2612.36158v1#page=30) · [표 28](https://arxiv.org/pdf/2612.36158v1#page=32)

## 추가 분석

목표물이 수시로 가려지는 로봇이라면 어떤 근거가 있었는지와 그 근거로 실행을 허용했는지를 별도 항목에 남길 만하다. 그러면 나중에 허용 규칙이 바뀌어도 당시 머그잔을 놓은 결정을 다시 검토할 수 있다.

**한계(저자).** 이 연구는 seed 하나에서 진행했고 실물 로봇 시험과 독립적인 물체 상태 측정이 없어 어떤 차단이 낙하를 막았는지 확인할 수 없다. [§6.1](https://arxiv.org/pdf/2612.36158v1#page=13)

**확인 제안.** 처음으로 놓을 근거가 불완전해진 시점의 시뮬레이터 상태를 복제해 바로 여는 경우와 한 번 더 관측한 뒤 결정하는 경우로 나누고, 남은 실행 예산을 맞춰 낙하 횟수, 과제 성공률, 추가 스텝 수를 비교해 볼 수 있다. [저자의 후속 가설 H2](https://arxiv.org/pdf/2612.36158v1#page=14)

### 관련 논문

- [JustRUA가 제어 20스텝마다 새 관측을 받도록 한 방법](/paper/p/2611.16009/)
- [The Vase Test에서 독립적으로 기록한 파손과 에이전트의 종료 보고를 대조한 방법](/paper/p/2612.17223/)
