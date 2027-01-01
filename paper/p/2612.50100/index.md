---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexTactile-Harness: Visuotactile In-Context Learning for Dexterous Manipulation"
description: "DexTactile-Harness added touch to demonstrations and live control. Across 220 DexJoCo2 pairs it gained seven successes, while mean time rose from 22.2 to 37.1 minutes."
paper_id: arxiv:2612.50100
permalink: /paper/p/2612.50100/
comment_id: paper-2612.50100
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Shuaijie Li", "Zezhi Liu", "Jiaxing Yin", "Hanqian Luo", "Deyun Qin", "Yupeng Zhou", "Yongchun Fang"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50100v1
aliases: ["DexTactile-Harness", "Visuotactile ICL"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50100v1
  - label: DexJoCo2
    url: https://huggingface.co/datasets/DexJoCo/DexJoCo2
  - label: Bench2Dex
    url: https://bench2dex.github.io/
summary: "DexTactile-Harness shows a robot agent how an object can stay in place when a finger lets go, then gives it live touch between movements. On 11 simulated DexJoCo2 tasks it completed 199 of 220 episodes versus 192 for visual in-context learning, taking 1.67 times as long on average."
summary_ko: "DexTactile-Harness는 시연에서 손끝 접촉이 끊겨도 되는 단계를 찾아 두고, 로봇이 동작을 마칠 때마다 현재 촉각을 그 예와 대조할 수 있게 한다. DexJoCo2 시뮬레이션 11개 과제에서 visual in-context learning에 촉각을 더하자 220회 중 성공 횟수는 192회에서 199회로 늘었고 평균 실행 시간은 1.67배가 됐다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.agentic-robotics, contribution.system, contribution.method, artifact.policy, system.rua, goal.success-improvement]
featured_tags: [system.rua, eefmodel.sharpa-wave, signal.tacmap, execution.action-chunking, metric.simulation-success-rate]
conditions:
  - label: "Offline preparation · GPT-6-Astra reads 100 synchronized demonstration trajectories per task"
    source: "Fig. 1, §§3.1 and 4.1, Eq. 1, pp. 1, 3–4, 6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.input-extension, trainstage.training-free, modality.language, modality.proprioception, datasource.simulation-data, datasource.robot-demonstrations, alignment.time-synchronized, dataunit.trajectory, dataunit.frame, annotation.action-label, scenario.multi-stage]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, use.planner-input]
  - label: "DexJoCo2 · D · GPT-6.2-Astra with visuotactile examples and live fingertip data, 11 tasks × 20 seeds"
    source: "Figs. 2–3, §§3.2–3.4, 4.1 and 4.3, Tables 1–2, 4–5, pp. 4–7, 9"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.input-extension, trainstage.training-free, role.planner, agent.tool-use, agent.replanning, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, modality.proprioception, modality.language, cameraview.multi-view, action.cartesian-pose, action.joint-position, execution.closed-loop, execution.action-chunking, scenario.multi-stage, task.button-pressing, task.grasping, task.pick-and-place, task.regrasping, task.assembly, task.tool-use, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, ablation.with-touch, ablation.with-force-torque, ablation.data-matched, probe.matched-baseline, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
    sensors:
      - [site.fingertip, granularity.per-finger, modality.touch, signal.tacmap, signal.indentation-map, origin.simulated, use.policy-input, stage.inference-only]
      - [site.fingertip, granularity.per-finger, modality.force-torque, origin.simulated, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "DexJoCo2 · A · GPT-6.2-Astra with visual examples and no live touch, same 220 episodes"
    source: "§§3.1, 3.3–3.4, 4.1 and 4.3, Fig. 3, Tables 1–2, 4–5, pp. 3–7, 9"
    tags: [methodrole.baseline, family.vlm, trainstage.training-free, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, modality.proprioception, modality.language, action.cartesian-pose, action.joint-position, execution.closed-loop, execution.action-chunking, scenario.multi-stage, task.button-pressing, task.grasping, task.pick-and-place, task.regrasping, task.assembly, task.tool-use, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, ablation.without-touch, ablation.without-force-torque, ablation.data-matched, probe.matched-baseline, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "Bench2Dex · GPT-6-Astra with grayscale TacMaps, 26 tasks, 78 matched episodes and 130 in the larger set"
    source: "§§3.3–3.4 and 4.1–4.2, Tables 1 and 3, pp. 5–6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.input-extension, trainstage.training-free, role.planner, agent.tool-use, agent.replanning, bench.bench2dex, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, modality.language, modality.proprioception, action.joint-position, control.position-control, execution.closed-loop, execution.action-chunking, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, ablation.with-touch, metric.success-rate]
    sensors:
      - [site.fingertip, granularity.per-finger, modality.touch, signal.tacmap, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Bench2Dex · published RoboRSI visual ICL on 78 episodes, standard and extended control budgets"
    source: "§4.2, Table 3 and note on the source of the baseline, p. 6"
    tags: [methodrole.baseline, family.vlm, bench.bench2dex, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, ablation.without-touch, metric.success-rate]
  - label: "Bench2Dex · published π₀.₅ comparison, 50 episodes per task"
    source: "Table 3 and caption, p. 6"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, bench.bench2dex, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.50100/images/fig1-task-package.png
    alt:
      en: "An offline agent studies fingertip maps during a grasp, slide and catch. A second agent consults the resulting package as it issues action chunks."
      ko: "Offline agent가 물체를 쥐고 밀고 받아 내는 시연의 손끝 지도를 읽는다. Online agent가 이때 만든 자료를 참고해 action chunk를 보낸다."
    caption:
      en: "Follow the read-only arrow from the examples into the policy. The dashed arrow back from the controller marks the next opportunity to read touch, after a chunk ends."
      ko: "가운데 화살표를 따라가면 시연에서 정리한 자료가 읽기 전용으로 policy에 들어간다. 오른쪽 점선은 한 chunk를 마치고 촉각을 다시 읽는 시점을 가리킨다."
    locator: "Fig. 1 · p. 1"
    source: https://arxiv.org/pdf/2612.50100v1#page=1
  - image: /paper/p/2612.50100/images/fig2-card-release.png
    alt:
      en: "A wrist camera shows a card upright through a period of zero thumb force. A separate test image shows a thumb pad with a peak depth of 2.30 mm."
      ko: "오른손 엄지 힘이 0인 동안에도 손목 카메라에 카드가 세워진 채로 보인다. 별도 시험 장면의 엄지 지도에는 최대 깊이 2.30 mm가 표시돼 있다."
    caption:
      en: "Read the shaded interval against the card in the dashed boxes. Panel a plots thumb force in newtons over a demonstration. Panel b shows deformation in millimetres at a single decision in another episode."
      ko: "왼쪽 그래프의 음영 구간을 점선 안의 카드와 대조해 보자. a는 시연 중 엄지 힘을 N으로, b는 다른 episode의 한 판단 시점에 엄지 패드가 눌린 깊이를 mm로 표시한다."
    locator: "Fig. 2 · p. 4"
    source: https://arxiv.org/pdf/2612.50100v1#page=4
  - image: /paper/p/2612.50100/images/fig3-click-mouse.png
    alt:
      en: "Two rollouts show the mouse moving from the same starting position. In the successful run the right index pad briefly deforms and the screen later lights up."
      ko: "같은 초기 배치에서 두 조건이 각각 마우스를 옮긴다. 성공한 시행에서는 오른손 검지 패드가 잠깐 눌리고 이후 화면이 켜진다."
    caption:
      en: "Compare the screens in the last observation column with the outcomes to their right. The rows align stages, so their step numbers differ. The three fingertip samples below all come from D."
      ko: "마지막 관측 열의 화면을 그 오른쪽 채점 결과와 비교해 보자. 두 행은 같은 단계끼리 맞춰 놓아 step 번호가 다르다. 아래 손끝 관측 세 장은 모두 D에서 가져왔다."
    locator: "Fig. 3 · p. 7"
    source: https://arxiv.org/pdf/2612.50100v1#page=7
---

## At a Glance

- **Problem.** A fingertip can lose contact because the hand dropped a card or because the reader now supports it. The force trace alone leaves both possibilities open.
- **Contribution.** DexTactile-Harness gives a multimodal robot agent examples of what contact looks like at each stage of a task.
- **Novelty.** One agent prepares instructions, reference observations and tools from synchronized demonstrations. Another checks current fingertip readings between action chunks. The model weights and robot controller stay fixed.
- **Evidence.** On 11 simulated DexJoCo2 tasks, the full system completed 199 of 220 episodes and visual in-context learning completed 192. Mean execution time rose from 22.2 to 37.1 minutes.
- **Limitation.** Both the demonstration content and the live observations changed. The paper leaves the effect of live touch alone open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Why the hand can let go of the card

At frame 88 of a card-swiping demonstration, the right thumb exerts 2.10 N. At frame 133 it reads zero. Imagine a rule that closes the fingers whenever force disappears. During a lift that rule might save a slipping object. Here the hand has already inserted the card into the reader. The wrist camera shows the card standing in the slot while thumb force stays at zero from frames 126 through 153. By frame 160 the hand has grasped it again and the thumb reads 4.76 N. The reader supported the card long enough for the hand to release it and grasp it again. [Fig. 2a and §3.1](https://arxiv.org/pdf/2612.50100v1#page=4)

How can the robot use that example on a new attempt? It needs to know where the card was when the thumb let go. A list of peak forces would lose that information. In-context learning (ICL) here means giving a model task-specific material it can consult while deciding what to do. The material preserves a connection between a stage, a contact pattern and the observations that support that interpretation.

{% assign card = page.figures[1] %}
{% include paper-figure.html figure=card lang="en" %}

### What survives from 100 demonstrations

For each task, the preparation agent has access to 100 training demonstrations. It pairs images and touch by demonstration ID and frame index. At each step the record also includes proprioception, the robot's own state, and the commanded action. The authors make a visual copy by leaving out the tactile field. A visual example still tells the agent how the hand moved and which command it received. [§3.1](https://arxiv.org/pdf/2612.50100v1#page=3)

Given a task instruction and these records, GPT-6-Astra prepares a package for that task. In the visuotactile version, the prompt asks how contact across fingers evolves with hand and object motion, and which observations support each cue. For the card, a compact reference could pair the upright card in the wrist image with the dip in thumb force. This illustrates what the prompt asks for. The paper does not print a rule from the actual card package. The agent can also prepare executable tools for analysing observations and generating actions. No gradient update or training loss enters this procedure. [Eq. 1](https://arxiv.org/pdf/2612.50100v1#page=4) · [Model configuration](https://arxiv.org/pdf/2612.50100v1#page=6)

The authors check the source demonstrations and verify that the package works with the training data removed. They then make it read-only. The online policy can use the current episode's interaction history, but it has no access to the original recordings or previous test runs. Figure 2b illustrates what arrives in a fresh episode. An egocentric view locates the reader, a wrist view shows the card and a thumb map reaches 2.30 mm of deformation. That value measures indentation in a different trial. Comparing it numerically with 4.76 N in the demonstration would mix both episodes and units. [§§3.1–3.2 and Fig. 2b](https://arxiv.org/pdf/2612.50100v1#page=4)

### What the policy can change after contact

At a decision, the interface samples all fingertips once, aligned with the cameras and the robot state. It keeps the same sensor ordering used in preparation. This lets the policy follow the right index finger across decisions even if several fingers move at once. The simulator supplies no slip label, identity of the contacted object or privileged object pose. The policy can inspect maps or use Python to compare the arrays it has seen. [Eq. 2](https://arxiv.org/pdf/2612.50100v1#page=4) · [§§3.2–3.4 and Table 1](https://arxiv.org/pdf/2612.50100v1#page=5)

| Simulated interface | What one tactile sample contains | One action and its execution |
| --- | --- | --- |
| DexJoCo2 · two Sharpa Wave hands | Ten 240 × 240 TacMap-LI depth maps, one row of maps per hand. Raw arrays and a per-finger summary of force (N), torque (N·m), active pixel count and peak depth (mm). | Each hand gets a wrist pose and 22 joint targets, 58 values across both hands. At 30 Hz a chunk can use up to 30 steps or the remaining budget, whichever is smaller. |
| Bench2Dex · 12 bimanual setups | Eight or ten 240 × 240 grayscale TacMaps stacked vertically in one lossless image. The agent can inspect each map separately. There are no separate force or torque arrays. | Absolute positions for active joints at 20 Hz. The remaining step budget sets the chunk limit. |

The policy combines the instruction, package and current history with the new visual observations, proprioception and any available calibration. When enabled, touch enters alongside them. The policy chooses a sequence of actions called a chunk. A 12-step choice on DexJoCo2 would give the controller a 12 × 58 array covering 0.4 seconds of simulated motion. This is an example calculation. The paper does not specify the wrist coordinate frame or the torque reference point. [Eq. 3 and Table 1](https://arxiv.org/pdf/2612.50100v1#page=5)

The native controller runs the commands in order. If the episode continues, the policy gets fresh observations and can choose a different grip or another approach for the next chunk. A contact that begins and ends between two samples could go unseen. [TouchWAM's simulated reflex](/paper/p/2612.09653/) compares predicted and observed touch to revise pending actions. Here a tactile reading cannot interrupt a chunk in progress. [§2.3](https://arxiv.org/pdf/2612.50100v1#page=3) · [§3.3](https://arxiv.org/pdf/2612.50100v1#page=5)

### Did the index finger click the mouse?

The instruction for seed 100011 is to move the mouse onto its pad and press the left button. Figure 3 shows the visual baseline A and the full system D grasping at step 165. The transfer images come from step 228 in A and 240 in D. In D, the right index pad reads 0.00 mm at step 300, reaches 2.57 mm at step 310 and reads 0.00 mm again at step 330. Looking only at the two endpoints would miss the entire pulse. [Fig. 3](https://arxiv.org/pdf/2612.50100v1#page=7)

By step 358 the screen is lit in D, and the benchmark records success at step 370. In A the last observation shows a dark screen at step 472 and the episode fails at step 478. The fingertip map documents contact, the screen provides a visible consequence, and the benchmark scores the task. The authors do not give the model's reasoning or the exact command after step 310. The figure therefore leaves open whether the policy changed its next movement because it saw that pulse. [Fig. 3 and §4.3](https://arxiv.org/pdf/2612.50100v1#page=7)

{% assign mouse = page.figures[2] %}
{% include paper-figure.html figure=mouse lang="en" %}

## Operating Conditions

### How many outcomes changed on the same starts?

For 11 selected contact-rich DexJoCo2 tasks, A and D use the same 20 seeds per task, training demonstrations, control budget and native scoring criteria. Both use GPT-6.2-Astra online with fixed weights and maximum reasoning effort. A gets a package prepared from the visual records and has no live tactile input. D gets the visuotactile package and all the live tactile representations together. The authors reserve B (touch only in the demonstrations) and C (touch only during execution) for future experiments. Neither has a reported score in v1. The A and D columns count successes out of 20 per task. [Tables 2 and 4](https://arxiv.org/pdf/2612.50100v1#page=6)

| DexJoCo2 simulation · Sharpa Wave | A · visual ICL | D · maps, force and torque | D minus A |
| --- | ---: | ---: | ---: |
| Click mouse | 14 | 18 | +4 |
| Microwave cook | 17 | 20 | +3 |
| Pipette transfer | 13 | 15 | +2 |
| Cabinet retrieval | 18 | 19 | +1 |
| Childproof bottle | 18 | 19 | +1 |
| Water plant | 19 | 20 | +1 |
| Card swiping | 18 | 18 | 0 |
| Fold glasses | 18 | 18 | 0 |
| Hanoi | 19 | 19 | 0 |
| Power screwdriving | 19 | 17 | −2 |
| Assembly | 19 | 16 | −3 |
| All 220 starts | 192 (87.3%) | 199 (90.5%) | +7 |

The six tasks that improved added twelve successes, while the two that declined lost five. That gives a net gain of seven, or 3.2 percentage points. The card task that illustrates how to interpret a release tied at 18/20. Even a tie leaves room for one method to succeed on a start where the other fails. [Table 4](https://arxiv.org/pdf/2612.50100v1#page=6)

Take Click Mouse. A failed six times and D failed twice. If the two failures in D also occurred in A, four starts succeeded only with D. If all the failures were on different starts, six succeeded only with D and two only with A. Those are the bounds I get from the published counts. The example in Figure 3 gives one pair, and the table gives totals. Counting every reversal would require the paired outcomes for the remaining seeds. [Table 4](https://arxiv.org/pdf/2612.50100v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.50100v1#page=7)

### What the step budget leaves out

| DexJoCo2 · same 220 starts per condition | A | D |
| --- | ---: | ---: |
| Mean model decisions per episode | 26.0 | 32.8 |
| Mean control steps per episode | 633.0 | 706.2 |
| Mean execution time in minutes | 22.2 | 37.1 |
| Median execution time in minutes | 14.0 | 18.1 |
| Episodes ending in task failure | 19 | 7 |
| Episodes reaching the step limit | 9 | 14 |

The two failure categories also explain the net gain. Task failures fell by twelve while five more episodes ran out of steps. The mean wall-clock cost rose by 14.9 minutes per episode, counting valid runs and excluding preparation and queueing. A 30 Hz controller describes the rate of simulated movement. The clock also runs while the agent makes decisions. The appendix gives no breakdown that would assign those extra minutes to interpreting maps, calling tools or generating longer plans. [Appendix A, Table 5](https://arxiv.org/pdf/2612.50100v1#page=9)

### Why Bench2Dex shows a much larger gap

On Bench2Dex, GPT-6-Astra prepares the package and also acts online. The authors use all 26 tasks under full randomization, varying appearance and geometry, including lighting and object poses. The visual results come from RoboRSI's published evaluation. Both systems use 100 demonstrations per task. Three rows in the middle of the original table share the same 78 test episodes. [§4.2 and Table 3](https://arxiv.org/pdf/2612.50100v1#page=6)

| Bench2Dex simulation · bimanual hands | Control budget | Successes | Success rate |
| --- | --- | ---: | ---: |
| RoboRSI · visual ICL | Standard | 20/78 | 25.6% |
| RoboRSI · visual ICL | Up to 10× | 48/78 | 61.5% |
| DexTactile-Harness · fingertip TacMaps | Standard | 69/78 | 88.5% |
| DexTactile-Harness · larger set | Standard | 115/130 | 88.5% |
| π₀.₅ · 50 episodes per task | Standard | 331/1,300 | 25.5% |

At the standard limit the difference is 49 successes in 78 episodes, or 62.8 percentage points from the counts. RoboRSI's extended budget gives extra steps only to episodes that hit the standard limit. The gap there is 21/78, or 26.9 points. The last two rows use different denominators. Even on the shared starts, this comparison spans two reports. The smaller gap on DexJoCo2 comes from a closer comparison because the authors ran both policies with the same online model. The two benchmarks also differ in hands, tactile inputs and tasks, so the gaps cannot rank depth maps against grayscale maps. [Table 1](https://arxiv.org/pdf/2612.50100v1#page=5) · [Tables 2–4](https://arxiv.org/pdf/2612.50100v1#page=6)

## Further Analysis

I would keep the camera frame that shows what supports the object next to each example of lost contact. The card reader explains why a drop to zero can be useful to the hand.

**Limitation (authors).** To test whether tactile demonstrations help the agent use live feedback, the authors plan to compare the gain from adding live touch to a visual package (C minus A) with the gain from adding it to a visuotactile package (D minus B). [Table 2](https://arxiv.org/pdf/2612.50100v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.50100v1#page=7)

**Proposed check.** For those four conditions on Click Mouse, report which seeds switch outcomes in each direction and how often each policy finishes within the same wall-clock allowance.

### Related Papers

- [How GrimoDex checks a jigsaw grip in a standalone Bench2Dex program without another model call](/paper/p/2612.28344/)
- [How Contact Harness hides the wrist wrench from the agent while the compliant controller keeps using it](/paper/p/2611.29377/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카드를 떨어뜨려도, 카드 리더기가 카드를 받쳐 줘서 손을 떼도 손끝 힘은 0이 된다. 힘의 변화만 보면 둘을 구별하기 어렵다.
- **기여.** DexTactile-Harness는 여러 손가락의 접촉 양상이 과제의 어느 단계에 해당하는지 multimodal agent가 시연에서 찾아 쓸 수 있게 한다.
- **Novelty.** 한 agent가 동기화한 시연에서 지침과 참고할 관측, 도구를 준비한다. 다른 agent는 action chunk를 실행할 때마다 현재 손끝 신호를 확인한다. 모델 가중치와 로봇 controller는 고정한다.
- **검증.** DexJoCo2 시뮬레이션 11개 과제에서 시연과 실행에 모두 촉각을 제공하면 220회 중 199회, visual in-context learning은 192회 성공했다. 평균 실행 시간도 22.2분에서 37.1분으로 늘었다.
- **한계.** 시연에서 볼 수 있는 내용과 실행 중 받는 관측을 함께 바꿨다. 실행할 때 촉각만 추가하면 얼마나 달라질지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 카드에서 손을 떼도 되는 순간

카드를 긁는 시연의 88번째 frame에서 오른손 엄지에 걸리는 힘은 2.10 N이다. 133번째에는 0이 된다. 힘이 사라질 때마다 손가락을 오므리는 규칙을 생각해 보자. 물체를 들어 올리다 미끄러졌을 때는 도움이 될 수 있다. 이 장면에서는 이미 카드를 리더기에 꽂아 두었다. 126번째부터 153번째 frame까지 엄지 힘은 0이지만 손목 카메라에는 카드가 슬롯에 똑바로 선 채로 보인다. 160번째 frame에는 손이 카드를 다시 쥐고 엄지 힘은 4.76 N으로 올라간다. 리더기가 카드를 받쳐 준 덕분에 손은 잠시 힘을 풀었다가 다시 쥘 수 있었다. [Fig. 2a와 §3.1](https://arxiv.org/pdf/2612.50100v1#page=4)

다른 시행에서 이 시연을 활용하려면 엄지가 떨어지는 순간 카드가 어디에 있었는지가 중요하다. 손끝 힘의 최댓값만 모아 두면 이 정보가 사라진다. 이 논문의 in-context learning(ICL)은 모델이 행동을 결정할 때 참고할 자료를 과제별로 준비하는 방식이다. 접촉이 어떻게 달라졌는지, 어떤 단계에서 생긴 변화인지, 그렇게 해석할 근거가 어느 관측에 있는지를 함께 남긴다.

{% assign card = page.figures[1] %}
{% include paper-figure.html figure=card lang="ko" %}

### 시연 100개에서 무엇을 남기는가

준비를 맡은 agent는 과제마다 학습용 시연 100개를 열어 볼 수 있다. 같은 시연 ID와 frame 번호를 기준으로 카메라 영상과 촉각을 맞춘다. 각 step에는 로봇 자체의 상태인 proprioception과 당시 로봇에 보낸 행동 명령도 들어 있다. 저자들은 이 기록에서 촉각 항목을 뺀 사본을 visual 조건에 사용한다. 따라서 visual 시연을 읽는 agent도 손이 어떻게 움직였고 어떤 명령을 받았는지 알 수 있다. [§3.1](https://arxiv.org/pdf/2612.50100v1#page=3)

GPT-6-Astra는 과제 지시문과 이 기록을 받아 과제별로 참고할 자료를 하나의 package로 만든다. Visuotactile 조건의 prompt는 손과 물체가 움직일 때 손가락별 접촉이 어떻게 바뀌는지 살피고, 그 판단을 뒷받침하는 관측을 찾으라고 한다. 앞의 카드라면 엄지 힘이 사라진 구간과 카드가 세워진 손목 영상을 짝지어 보여 줄 수 있다. 이 예는 prompt가 요구하는 내용을 설명하기 위해 든 것이다. 논문에는 실제 카드 package의 판단 규칙이 실려 있지 않다. Agent는 관측을 분석하고 행동을 생성하는 실행 도구도 준비할 수 있다. 이 과정에서 학습 loss를 계산하거나 gradient로 모델 가중치를 갱신하는 단계는 없다. [식 1](https://arxiv.org/pdf/2612.50100v1#page=4) · [모델 설정](https://arxiv.org/pdf/2612.50100v1#page=6)

저자들은 참고한 시연의 출처를 점검하고 학습 데이터를 치워도 package가 작동하는지 확인한 뒤 읽기 전용으로 고정한다. 실행을 맡은 policy는 현재 episode 안에서 주고받은 이력을 볼 수 있다. 원본 시연이나 앞선 시험의 기록은 열어 볼 수 없다. Fig. 2b에는 별도 시험에서 policy가 받는 관측이 나온다. 1인칭 영상에는 리더기가, 손목 영상에는 카드가 보인다. 엄지 패드가 가장 깊게 눌린 곳은 2.30 mm다. 시연의 4.76 N과 수치로 비교하면 서로 다른 시행에서 얻은 힘과 깊이를 섞게 된다. [§§3.1–3.2와 Fig. 2b](https://arxiv.org/pdf/2612.50100v1#page=4)

### 손끝이 닿은 뒤 언제 행동을 바꿀 수 있을까

Policy가 다음 동작을 정할 때마다 시스템은 모든 손끝에서 한 시점의 값을 읽고 그때의 카메라 영상과 로봇 상태를 맞춘다. 센서 순서는 시연을 분석할 때와 같다. 그래서 손가락 여러 개가 한꺼번에 움직여도 앞서 읽은 오른손 검지와 지금의 오른손 검지를 대응시킬 수 있다. 시뮬레이터가 아는 물체의 실제 pose, 어느 물체와 닿았는지 나타내는 식별자, 미끄러짐 label은 주지 않는다. Policy는 접촉 지도를 직접 보거나 Python으로 지금까지 받은 배열을 비교할 수 있다. [식 2](https://arxiv.org/pdf/2612.50100v1#page=4) · [§§3.2–3.4와 Table 1](https://arxiv.org/pdf/2612.50100v1#page=5)

| 시뮬레이션 환경 | 한 시점의 촉각 입력 | 행동 한 개의 구성과 실행 방식 |
| --- | --- | --- |
| DexJoCo2 · Sharpa Wave 양손 | 240 × 240 TacMap-LI 깊이 지도 10개를 손마다 한 줄씩 배치한다. 원본 배열과 함께 손가락별 힘(N), 토크(N·m), 활성 픽셀 수, 최대 깊이(mm)를 표로 준다. | 한 손당 손목 pose와 관절 목표 22개로 양손을 합쳐 58차원이다. 30 Hz로 실행한다. 한 chunk는 30 step과 남은 step 중 작은 값까지 쓸 수 있다. |
| Bench2Dex · 양손 구성 12종 | 240 × 240 회색조 TacMap 8개 또는 10개를 세로로 이은 무손실 이미지 한 장을 준다. 각 지도를 따로 볼 수 있다. 별도 힘·토크 배열은 없다. | 구동 관절의 절대 위치를 20 Hz로 명령한다. 남은 step 수가 곧 한 chunk의 상한이다. |

Policy는 지시문, package, 현재까지의 이력에 새 영상과 proprioception, 제공되는 경우 calibration 정보를 합친다. 촉각을 켜면 같은 시점의 손끝 신호도 들어온다. 이 자료를 보고 차례로 실행할 행동 묶음인 action chunk를 정한다. 예를 들어 DexJoCo2에서 12 step을 선택했다면 controller가 받는 배열은 12 × 58이고 시뮬레이션 안에서 0.4초 동안 움직인다. 길이를 이해하기 위한 예시 계산이다. 논문은 손목 pose의 좌표계와 토크의 기준점을 명시하지 않았다. [식 3과 Table 1](https://arxiv.org/pdf/2612.50100v1#page=5)

각 benchmark의 기존 controller가 명령을 순서대로 실행한다. 한 묶음이 끝나도 episode가 계속되면 그때 새 관측을 받아 다음 묶음에서 쥐는 모양이나 접근 방향을 바꿀 수 있다. 두 관측 사이에 시작했다가 끝난 접촉은 놓칠 수 있다. [TouchWAM이 시뮬레이션에서 시험한 reflex](/paper/p/2612.09653/)는 예상한 촉각과 실제로 들어온 촉각을 비교해 남은 동작을 수정한다. DexTactile-Harness에서 촉각 신호가 실행 중인 chunk를 중단시킬 수는 없다. [§2.3](https://arxiv.org/pdf/2612.50100v1#page=3) · [§3.3](https://arxiv.org/pdf/2612.50100v1#page=5)

### 검지는 마우스 버튼을 눌렀을까

Seed 100011의 지시는 마우스를 패드 위로 옮기고 왼쪽 버튼을 누르는 것이다. Fig. 3에서 visual baseline인 A와 전체 시스템인 D 모두 step 165에 마우스를 쥐는 모습이 나온다. 마우스를 옮기는 장면은 A가 step 228, D가 step 240이다. D의 오른손 검지 패드는 step 300에서 0.00 mm, step 310에서 2.57 mm, step 330에서 다시 0.00 mm를 기록했다. 양 끝 두 시점만 골라 보면 그사이에 손끝이 눌렸다는 사실을 전부 놓친다. [Fig. 3](https://arxiv.org/pdf/2612.50100v1#page=7)

D에서는 step 358에 이미 화면이 켜져 있고 benchmark는 step 370에 성공으로 판정한다. A의 마지막 관측인 step 472에는 화면이 여전히 어둡고 step 478에 실패로 끝난다. 패드가 눌린 깊이로 손끝 접촉을 확인할 수 있고, 화면이 켜진 모습으로 버튼 조작에 뒤따르는 변화를 볼 수 있다. 과제의 성공 여부는 benchmark가 판정한다. 저자들은 step 310 직후 모델이 내린 판단이나 정확한 명령을 공개하지 않았다. 따라서 그 접촉을 보고 policy가 다음 움직임을 바꿨는지까지 그림에서 읽을 수는 없다. [Fig. 3과 §4.3](https://arxiv.org/pdf/2612.50100v1#page=7)

{% assign mouse = page.figures[2] %}
{% include paper-figure.html figure=mouse lang="ko" %}

## 실험 조건과 결과

### 같은 배치에서 시작한 두 시행의 결과가 몇 번 달라졌나

저자들이 선정한 DexJoCo2의 접촉 중심 과제는 11개다. A와 D에 과제별로 같은 seed 20개를 쓰고 학습용 시연, 제어 step 한도, benchmark의 성공 판정 기준을 맞췄다. 실행 모델도 둘 다 GPT-6.2-Astra로 고정하고 reasoning effort를 최대로 설정했다. A는 시각 자료로 만든 package를 읽고 실행 중 촉각은 받지 않는다. D는 시연에서 촉각을 함께 살피고 실행 시에도 손끝 지도를 비롯한 촉각 표현을 전부 받는다. 시연에만 촉각을 넣는 B와 실행할 때만 촉각을 주는 C는 후속 실험 계획이다. v1에서 점수가 나온 A와 D의 열은 과제별 20회 중 성공한 횟수다. [Tables 2와 4](https://arxiv.org/pdf/2612.50100v1#page=6)

| DexJoCo2 시뮬레이션 · Sharpa Wave | A · visual ICL | D · 지도와 힘·토크 | D와 A의 차이 |
| --- | ---: | ---: | ---: |
| Click mouse | 14 | 18 | +4 |
| Microwave cook | 17 | 20 | +3 |
| Pipette transfer | 13 | 15 | +2 |
| Cabinet retrieval | 18 | 19 | +1 |
| Childproof bottle | 18 | 19 | +1 |
| Water plant | 19 | 20 | +1 |
| Card swiping | 18 | 18 | 0 |
| Fold glasses | 18 | 18 | 0 |
| Hanoi | 19 | 19 | 0 |
| Power screwdriving | 19 | 17 | −2 |
| Assembly | 19 | 16 | −3 |
| 전체 220회 | 192 (87.3%) | 199 (90.5%) | +7 |

여섯 과제에서 성공 횟수가 총 12회 늘었고 두 과제에서는 총 5회 줄었다. 전체로 보면 7회 늘었고 success rate 차이는 3.2%p다. 손을 떼는 상황을 설명하기 좋았던 카드 과제는 양쪽 모두 18/20으로 같았다. 성공 횟수가 같아도 한쪽만 성공한 초기 배치가 양쪽에 각각 있을 수 있다. [Table 4](https://arxiv.org/pdf/2612.50100v1#page=6)

마우스 과제에서 A는 6번, D는 2번 실패했다. D가 실패한 초기 배치 두 개에서 A도 실패했다면 D만 성공한 배치는 네 개다. 반대로 실패한 배치가 하나도 겹치지 않았다면 D만 성공한 배치는 여섯 개, A만 성공한 배치는 두 개다. 공개된 횟수에서 필자가 계산한 범위다. Fig. 3은 한 쌍의 실행을 보여 주고 표는 조건별 합계를 알려 준다. 결과가 양방향으로 몇 번씩 뒤집혔는지 세려면 나머지 seed의 짝지은 결과가 필요하다. [Table 4](https://arxiv.org/pdf/2612.50100v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.50100v1#page=7)

### 같은 제어 step 한도로는 드러나지 않는 비용

| DexJoCo2 · 조건별 같은 초기 배치 220개 | A | D |
| --- | ---: | ---: |
| Episode당 평균 모델 판단 횟수 | 26.0 | 32.8 |
| Episode당 평균 제어 step | 633.0 | 706.2 |
| 평균 실행 시간(분) | 22.2 | 37.1 |
| 실행 시간 중앙값(분) | 14.0 | 18.1 |
| 과제 실패로 종료한 횟수 | 19 | 7 |
| Step 한도에 도달한 횟수 | 9 | 14 |

실패를 두 종류로 나눠 봐도 성공이 일곱 번 늘어난 경위를 알 수 있다. 과제 실패로 종료한 횟수는 12회 줄었지만 허용된 step을 모두 쓴 횟수는 5회 늘었다. 시연을 분석하는 준비 시간과 대기열에 머문 시간을 빼고 유효한 각 시행의 경과 시간을 재면 D가 평균 14.9분 더 걸렸다. Controller의 30 Hz는 시뮬레이션 안에서 명령을 실행하는 속도다. 실제 경과 시간에는 agent가 다음 동작을 판단하는 시간도 들어간다. 부록은 늘어난 시간 중 손끝 지도 해석, 도구 호출, 긴 행동 계획 생성에 각각 얼마나 썼는지 밝히지 않는다. [부록 A, Table 5](https://arxiv.org/pdf/2612.50100v1#page=9)

### Bench2Dex의 큰 격차를 읽는 방법

Bench2Dex에서는 GPT-6-Astra가 package를 준비하고 실행 중 행동도 결정한다. 전체 26개 과제에서 조명과 물체 pose를 비롯한 외관과 기하 조건을 함께 바꾸는 full randomization을 적용했다. Visual ICL의 값은 RoboRSI가 앞서 발표한 평가에서 가져왔다. 두 방법 모두 과제당 시연 100개를 쓴다. 원문 표의 가운데 세 행은 같은 시험 78건을 공유한다. [§4.2와 Table 3](https://arxiv.org/pdf/2612.50100v1#page=6)

| Bench2Dex 시뮬레이션 · 양손 | 제어 step 한도 | 성공 횟수 | Success rate |
| --- | --- | ---: | ---: |
| RoboRSI · visual ICL | 표준 | 20/78 | 25.6% |
| RoboRSI · visual ICL | 최대 10배 | 48/78 | 61.5% |
| DexTactile-Harness · 손끝 TacMap | 표준 | 69/78 | 88.5% |
| DexTactile-Harness · 확대 평가 | 표준 | 115/130 | 88.5% |
| π₀.₅ · 과제당 50회 | 표준 | 331/1,300 | 25.5% |

표준 한도에서 성공 횟수 차이는 78회 중 49회다. 성공 횟수로 계산한 격차는 62.8%p다. RoboRSI의 연장 조건은 표준 한도에 도달한 시행에만 step을 더 준다. 이때와 비교하면 격차는 78회 중 21회, 26.9%p다. 아래 두 행은 분모가 다르다. 같은 78건의 비교도 두 연구가 따로 보고한 결과를 대조했다. 격차가 작았던 DexJoCo2 쪽은 저자들이 같은 실행 모델로 양쪽을 직접 평가했다는 장점이 있다. 두 benchmark는 손과 촉각 입력, 과제까지 다르다. 이 격차만으로 깊이 지도와 회색조 지도의 우열을 가릴 수는 없다. [Table 1](https://arxiv.org/pdf/2612.50100v1#page=5) · [Tables 2–4](https://arxiv.org/pdf/2612.50100v1#page=6)

## 추가 분석

필자라면 손끝 접촉이 사라진 시연을 정리할 때 무엇이 물체를 받치고 있었는지 보여 주는 영상도 곁에 남기겠다. 리더기에 카드가 서 있는 모습을 보면 손에 힘을 빼도 되는 이유를 알 수 있다.

**한계(저자).** 저자들은 촉각이 포함된 시연이 실행 중 촉각을 활용하는 데 도움이 되는지 확인하기 위해 visual package에 실행 촉각을 더한 효과(C와 A의 차이)와 visuotactile package에 실행 촉각을 더한 효과(D와 B의 차이)를 비교할 계획이다. [Table 2](https://arxiv.org/pdf/2612.50100v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.50100v1#page=7)

**확인 제안.** 마우스 과제의 네 조건에서 성공과 실패가 양방향으로 뒤바뀐 seed를 기록하고, 같은 실행 시간 안에 각 policy가 과제를 몇 번 끝냈는지 비교해 보자.

### 관련 논문

- [GrimoDex가 Bench2Dex에서 모델을 다시 호출하지 않고 독립 프로그램으로 퍼즐 조각을 쥐었는지 확인하는 방법](/paper/p/2612.28344/)
- [Contact Harness가 compliant controller에 손목 wrench를 남겨 두고 agent에게만 가린 실험](/paper/p/2611.29377/)
