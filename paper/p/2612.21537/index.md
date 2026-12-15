---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexMem: Powering Dexterity with Visual and Tactile Memory"
description: "A robot feels five taps and must press key 5 after they stop. With 30 s of fingertip-force history, DexMemer's success rose from 10% to 26.7% in simulation."
paper_id: arxiv:2612.21537
permalink: /paper/p/2612.21537/
comment_id: paper-2612.21537
date: 2026-12-15
published_on: 2026-12-14
language: en
comments: true
authors: ["Haiyang Sun", "Haoxiao Wang", "Junming Chen", "Jingkun Yi", "Minrui Huang", "Wenyou Yi", "Tianle Liang", "Hao Chen", "Zhou Zhao"]
affiliations: ["Zhejiang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.21537v1
aliases: ["DexMem", "DexMemArena", "DexMemer"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.21537v1
summary: "DexMemer gives a robot hand up to 30 seconds of camera frames and fingertip forces, so it can act on contacts that have already ended. It averaged 34.6% success on 18 simulated memory tasks, against 30.7% for the best baseline and 29.3% for the same policy without touch."
summary_ko: "DexMemer는 최대 30초 동안의 카메라 영상과 손끝 힘 기록을 함께 읽어, 이미 끝난 접촉을 근거로 로봇 손을 움직인다. 시뮬레이션 기억 과제 18개에서 평균 success rate는 34.6%였다. 가장 높은 baseline은 30.7%, 같은 policy에서 촉각을 뺀 조건은 29.3%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, contribution.method, contribution.benchmark, artifact.policy, artifact.benchmark-suite, artifact.evaluation-protocol, object.partial-observability, object.occlusion]
featured_tags: [agent.episodic-memory, signal.fingertip-3d-force, eef.dexterous-hand, contribution.benchmark, eefmodel.wuji-hand-2]
conditions:
  - label: "DexMemer · Qwen3-VL-2B reads 30 s of head-camera frames and fingertip force magnitude"
    source: "§3.4, Eqs. 1–2, Fig. 3(b) and §4 Experimental setup, pp. 4–5"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, agent.episodic-memory, system.end-to-end-policy, backbone.mlp, mechanism.regression, objective.action-regression, inference.single-step, fusion.concatenation, learning.imitation-learning, modality.language, action.cartesian-pose, action.joint-position, execution.action-chunking, execution.closed-loop]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DexMemArena · DexMemer on Revo2 hands, 18 simulated tasks, three seeds × 10 episodes"
    source: "§§3.1, 3.3, 4 and 4.3, Fig. 6 and Table 7, pp. 3, 5, 7–8"
    tags: [methodrole.proposed-method, resourcerole.introduced, evalenv.simulation, envframework.isaac-lab, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, scenario.in-hand, object.occlusion, object.partial-observability, object.intermittent-contact, task.button-pressing, task.handover, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "720 simulated demonstrations · ten per task and hand, from teleoperation and code as policy"
    source: "§3.2, Fig. 3(a) and LLM Usage Statement, pp. 3–4, 8"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.teleoperation, collectionmethod.scripted-collection, dataunit.episode, envframework.isaac-lab, eef.dexterous-hand, eefmodel.allegro-hand, eefmodel.leap-hand, modality.depth, modality.rgb, modality.touch]
  - label: "Counting tasks · no touch, current force or 30 s force history with vision fixed"
    source: "§4.4 and Table 5, p. 7"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.with-touch, ablation.without-touch, evalenv.simulation, object.intermittent-contact, task.button-pressing, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Eight tactile formats · force samples or contact intervals as images or text, 18 tasks"
    source: "§4.4 and Table 7, pp. 7–8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.with-touch, ablation.without-touch, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Visual history of 10, 30 or 60 s without touch"
    source: "§4.4 and Table 6, p. 7"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.vision-only, ablation.without-touch, evalenv.simulation, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Five baselines trained and tested with the required memory written in text"
    source: "§§3.3, 4.1, Fig. 4 and Table 2, GT Memory columns, pp. 3, 5–6"
    tags: [methodrole.baseline, ablation.oracle-state, modality.language, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Shell Game and Counting Accumulation · wrong or reworded memory text with a fixed SimpleMemVLA checkpoint"
    source: "§4.1 and Table 3, pp. 5–6"
    tags: [methodrole.baseline, probe.counterfactual-test, probe.input-perturbation, issue.prompt-sensitivity, statistics.paired-trials, evalenv.simulation, object.occlusion, task.button-pressing, metric.success-rate]
  - label: "Simulated baselines · SimpleMemVLA, EventVLA and OpenDM without touch"
    source: "§4 and Table 2, Standard columns, pp. 5–6"
    tags: [methodrole.baseline, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Simulated baseline · π₀.₅ with current observations"
    source: "§§4–4.1 and Table 2, pp. 5–6"
    tags: [methodrole.baseline, modelname.pi0-5, modality.proprioception, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.standard-error, metric.success-rate]
  - label: "Simulated baseline · T-REX with a short tactile history"
    source: "§4 and Table 2, pp. 5–6"
    tags: [methodrole.baseline, modelname.t-rex, modality.touch, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.standard-error, metric.success-rate]
  - label: "SimpleMemVLA with 5 Hz fingertip force added as text"
    source: "§4.2 and Table 4, p. 7"
    tags: [methodrole.ablation, adapt.input-extension, ablation.with-touch, modality.touch, evalenv.simulation, statistics.standard-error, metric.success-rate]
  - label: "Allegro, Inspire and LEAP Hand V1 · DexMemer and SimpleMemVLA in simulation"
    source: "§4.5 and Table 9, p. 8"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, eefmodel.leap-hand, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, statistics.standard-error, metric.success-rate]
  - label: "Physical Marvin arms and Wuji Hand 2 · DexMemer on seven tasks, 30 trials each"
    source: "§§4, 4.5 and Table 8, pp. 5, 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, object.occlusion, object.partial-observability, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.touch, site.fingertip, granularity.per-finger, use.policy-input]
  - label: "Physical baselines · SimpleMemVLA, EventVLA and OpenDM, 30 trials per task"
    source: "§4.5 and Table 8, p. 8"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Physical baseline · π₀.₅, 30 trials per task"
    source: "§4.5 and Table 8, p. 8"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Physical baseline · T-REX, 30 trials per task"
    source: "§4.5 and Table 8, p. 8"
    tags: [methodrole.baseline, modelname.t-rex, modality.touch, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.21537/images/dexmem-contact-counting.webp
    alt:
      en: "The left hand reaches into a box and the right hand presses key 5. Below, index-finger force shows five short peaks and middle-finger force shows two."
      ko: "왼손은 상자 안에 들어가 있고 오른손은 5번 키를 누른다. 아래 그래프에서 검지 힘은 다섯 번, 중지 힘은 두 번 짧게 솟는다."
    caption:
      en: "Count the peaks on the brown index-finger line and leave out the gray middle-finger line. Both are back at zero before the trace ends, and the key is pressed later."
      ko: "갈색 검지 선의 봉우리만 세고 회색 중지 선은 빼야 한다. 그래프가 끝나기 전에 두 선 모두 0으로 돌아가고, 키는 그 뒤에 누른다."
    locator: "Fig. 1(b), detail · PDF p. 1"
    source: https://arxiv.org/pdf/2612.21537v1#page=1
  - image: /paper/p/2612.21537/images/dexmem-policy-and-evaluation.webp
    alt:
      en: "Camera frames, tactile history and an instruction enter Qwen3-VL-2B, and an MLP outputs an action chunk. Lower panels show evaluation with memory text and average success."
      ko: "카메라 영상과 촉각 이력, 지시문이 Qwen3-VL-2B에 들어가고 MLP가 action chunk를 내보낸다. 아래에는 기억 문장을 넣는 평가 방식과 평균 성공률이 있다."
    caption:
      en: "In (b), the Frame Sampler box shows touch as a text entry and as hands with red fingertips. In (c), the red sentence is the answer the simulator adds under GT Memory."
      ko: "(b)의 Frame Sampler 상자에 촉각을 글로 적은 예와 손끝을 빨갛게 칠한 그림이 함께 있다. (c)의 빨간 문장은 GT Memory 조건에서 시뮬레이터가 덧붙이는 정답이다."
    locator: "Fig. 3(b)–(d) · PDF p. 4"
    source: https://arxiv.org/pdf/2612.21537v1#page=4
  - image: /paper/p/2612.21537/images/dexmem-memory-retention.webp
    alt:
      en: "Cumulative share of demonstrations against waiting time. State and sequence finish by about 11 seconds. Identity is flat at 50% from about 14 to 48 seconds."
      ko: "기다린 시간에 따른 시연의 누적 비율. State와 sequence는 약 11초 안에 100%가 되고, identity는 약 14초에서 48초까지 50%에 머문다."
    caption:
      en: "Find 30 seconds on the horizontal axis. The state and sequence curves are already complete there, while half of the identity demonstrations are still waiting."
      ko: "가로축의 30초를 찾아보면 state와 sequence 곡선은 이미 100%에 이르렀고, identity 시연은 절반이 아직 답할 시점에 이르지 않았다."
    locator: "Fig. 2(b) · PDF p. 4"
    source: https://arxiv.org/pdf/2612.21537v1#page=4
---

## At a Glance

- **Problem.** In the paper's example, a tap on a fingertip is over in about a fifth of a second. When the robot later has to act on the number of taps, the force reading is back at zero.
- **Contribution.** DexMemArena is a set of 18 simulated tasks for dexterous hands in which the deciding evidence disappears before the robot needs it. DexMemer is a 2.17-billion-parameter policy that reads up to 30 seconds of what it saw and felt.
- **Novelty.** Fingertip force history is drawn as images or written as text, then read by the same vision-language backbone as the camera frames. There is no separate memory module.
- **Evidence.** In simulation DexMemer averaged 34.6% success, against 30.7% for SimpleMemVLA, the best of five baselines. On seven physical tasks the averages were 37.1% and 32.4%.
- **Limitation.** The test that separates remembered touch from present touch covers only the two counting tasks.

{% assign counting = page.figures[0] %}
{% include paper-figure.html figure=counting lang="en" %}

## Mechanism

### Five taps inside a box

Take Counting Accumulation, one of the 18 tasks. The left hand reaches into a dark box, and its index finger registers five taps between about 6.5 and 11.8 seconds. The middle finger registers two in the same stretch, and the robot has to leave those out. A small display marks the phase as ready, count, wait, answer or done. Three seconds after the tapping ends, the robot must recall the count and press the matching key. In this example that is key 5, under the right hand. [Fig. 1](https://arxiv.org/pdf/2612.21537v1#page=1) · [§1](https://arxiv.org/pdf/2612.21537v1#page=2) · [§4.1](https://arxiv.org/pdf/2612.21537v1#page=5)

By then the fingertips feel nothing. The display can tell the robot that it is time to answer, but the box hid the fingers while the taps arrived. A policy that reads only the present moment has nothing left to count.

The other tasks follow the same pattern with different evidence. DexMemArena sorts them by what the robot has to keep in mind.

| Memory | Tasks | What is gone by the time the robot decides | Median wait |
| --- | ---: | --- | ---: |
| State | 10 | Where an object went, which way it faces, what the target looked like | 4.00 s |
| Sequence | 4 | The order of a demonstration, or contacts and confirmed inputs to be counted | 2.87 s |
| Identity | 4 | Which of several identical objects was inspected, or which hand holds a once-labeled object | 30.87 s |

The waits come from 180 successful demonstrations with Revo2 hands. The full set holds 720 demonstrations, ten for each task on each of four hands, made by teleoperation and by programs that drove the robot. [§§3.1–3.2](https://arxiv.org/pdf/2612.21537v1#page=3) · [Fig. 3a](https://arxiv.org/pdf/2612.21537v1#page=4)

### From fingertip force to an action chunk

1. **Look back.** DexMemer takes head-camera RGB at 1 Hz over the last 30 seconds. For touch it takes up to 30 seconds of three-axis force at each fingertip and keeps only the magnitude, rounded to 0.01 N. The direction of the force is lost at this step. [Eq. 1](https://arxiv.org/pdf/2612.21537v1#page=4)
2. **Put touch into a form the backbone can read.** The default, *direct* images, samples force at 1 Hz counting back from the current frame and draws each sample as a picture of both hands. A variant writes each sample as a line of text, and both can run at 3 or 5 Hz. The *interval* format instead checks every frame at 15 Hz and stores each contact as a finger, a first frame, a last frame and a peak force. It refreshes after each full second. [Eq. 2](https://arxiv.org/pdf/2612.21537v1#page=5)
3. **Read everything together.** Tactile images join the camera images, and tactile text joins the instruction. Qwen3-VL-2B-Instruct processes them along with 50 action query positions. [§3.4](https://arxiv.org/pdf/2612.21537v1#page=4)
4. **Predict the motion.** A shared MLP turns the 50 final hidden states into 50 actions in one pass. Each action holds absolute wrist poses and finger joint targets for both hands. Training minimizes the mean absolute error against the demonstrated actions. [Fig. 3b](https://arxiv.org/pdf/2612.21537v1#page=4)

At the 15 Hz control rate, 50 actions cover about 3.3 seconds (my arithmetic). Figure 3 marks a replan step inside that chunk but the paper never gives its length, so we can't tell how often the history is refreshed. It also leaves out which backbone layers are trained, the optimizer settings and the inference time.

{% assign policy = page.figures[1] %}
{% include paper-figure.html figure=policy lang="en" %}

### Can one sample per second catch a tap?

Figure 3 prints one interval entry, `s6 LI:98-100:0.97`. Following Equation 2, I read it as second 6, left index finger, frames 98 to 100, peak force 0.97 N. Those numbers match the first index peak in Figure 1. Five such entries would hold the whole count, with the middle finger listed separately.

Sampling behaves differently. The curve in Figure 1 has one point per frame, so I measured the taps from it. Each index tap lasts three or four frames, or 0.20 to 0.27 seconds. A 1 Hz sampler keeps one frame in fifteen. On this trace, two of the fifteen possible alignments land on all five taps, three land on two or three, and the other ten miss every tap. At 5 Hz every alignment catches all five. The sampler counts back from the current frame, so the alignment can shift whenever the policy plans again.

This is one illustrated trace, and the paper reports no statistics on tap length. It does set up a question for the results. Does a format that captures more of the contact lead to more correct presses?

### Giving the policy the answer

A failed press could mean a forgotten count or a clumsy hand. To tell them apart, the authors also train and test each baseline in a GT Memory setting, where the instruction includes the fact to be remembered. For a die hidden under shuffled cups, the added line reads "Dice is hiding at the middle cup now." The simulator supplies the text at the relevant stage and updates it. [§3.3](https://arxiv.org/pdf/2612.21537v1#page=3) · [Fig. 3c](https://arxiv.org/pdf/2612.21537v1#page=4)

SimpleMemVLA feeds sampled video history straight to its model and has no touch input. On the counting task it succeeded in 2 of 30 episodes on its own and in 30 of 30 when told the count, so pressing the key was never its obstacle. π₀.₅, which sees only the current observation, and T-REX stayed at 0 of 30 even when told. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6)

T-REX is the only baseline with touch, and its history is short. In its original design, [the latest 16 frames of fingertip wrench correct an action chunk already under way](/paper/p/2606.17055/). That helps with an object slipping now. Counting needs contacts from several seconds back.

The authors then froze the GT Memory version of SimpleMemVLA and changed the text at the answer phase. Given a wrong but valid count, it pressed the wrong key named in the text in all 30 episodes. Given the right count in different words, it succeeded in only 13 of 30. Both conditions started from the same states and random seeds. The cup task gave the same pattern, with 30 of 30 reaches to the wrong cup and 20 of 30 successes after rewording. The text decides what the robot chooses, and its exact wording matters too. [Table 3](https://arxiv.org/pdf/2612.21537v1#page=6)

WorldMemory ran a related test by [exchanging the memory a policy had built itself between two episodes](/paper/p/2612.18403/). Here the altered text comes from outside the policy. The test shows that this policy acts on the fact it is handed. It leaves open how DexMemer reads its own force history.

## Evidence

### Where the extra 3.9 points come from

The main simulation runs in Isaac Lab, with Revo2 hands on two Marvin M6S CCS-696 arms. Every policy runs ten episodes per task for each of three seeds, 540 in total. SimpleMemVLA sees 60 seconds of video at 2 Hz plus the robot's joint state. The counts in parentheses are my conversion of the reported percentages.

| Policy and touch input | State, 300 episodes | Sequence, 120 | Identity, 120 | All 540 |
| --- | ---: | ---: | ---: | ---: |
| SimpleMemVLA, no touch | 48.3% (145) | 10.0% (12) | 7.5% (9) | 30.7 ± 0.4% (166) |
| DexMemer, no touch | 38.7% (116) | 10.8% (13) | 24.2% (29) | 29.3 ± 1.0% (158) |
| DexMemer, interval images | 33.0% (99) | 14.2% (17) | 23.3% (28) | 26.7 ± 1.2% (144) |
| DexMemer, 5 Hz text | 42.7% (128) | 15.0% (18) | 26.7% (32) | 33.0 ± 2.5% (178) |
| DexMemer, 1 Hz images (default) | 44.3% (133) | 15.8% (19) | 29.2% (35) | 34.6 ± 1.3% (187) |

The ± values are standard errors across seeds. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.21537v1#page=8)

The second and last rows share the same camera history, backbone and action head, so only touch changes between them. Touch adds 29 successes in 540 episodes, and 17 of those are on state memory tasks. Without touch, DexMemer finishes eight successes behind SimpleMemVLA.

The comparison with SimpleMemVLA is harder to read. DexMemer gains 26 identity successes over it, but 20 of them were already there without touch. The two policies also differ in video window, joint-state input and size, with 2.17 against 5.71 billion parameters. The paper doesn't separate these effects. On state memory DexMemer still trails, 133 to 145. [Fig. 6](https://arxiv.org/pdf/2612.21537v1#page=7)

The format of touch matters as much as having it. The eight formats tested ranged from 26.7% to 34.6%, and interval images, which record every contact, did worse than no touch at all. On sequence memory, which includes the counting tasks, direct images at 1, 3 and 5 Hz scored 15.8%, 16.7% and 14.2%. Catching more of each tap brought no clear gain. The default is the best of eight on the same 18 tasks, and the paper mentions no separate tasks or seeds for choosing it.

### What history adds to the current force

Table 5 is the direct test of tactile memory. It keeps the 30-second video and changes only how much touch DexMemer receives. In Combination Unlocking, the second counting task, the robot has to keep track of confirmed inputs on a lock.

| Touch input | Counting Accumulation | Combination Unlocking |
| --- | ---: | ---: |
| None | 0/30 | 0/30 |
| Current force only | 3/30 | 0/30 |
| 30 s of history, 1 Hz images | 8/30 | 1/30 |

On Counting Accumulation, history beat current force in all three seeds. For the other 16 tasks there is no current-force row. The 17 extra successes on state memory may come from remembering contact, or simply from feeling the object while handling it. [§4.4 and Table 5](https://arxiv.org/pdf/2612.21537v1#page=7)

The 22 counting failures are also unexplained. Figure 1 shows five keys, so a policy that always pressed one at random would be right about one time in five if the counts were evenly spread. Reporting wrong presses separately from missed presses would show how much of 8/30 is counting.

Adding touch to another policy didn't help by itself. SimpleMemVLA with 5 Hz force text stayed at 5.0% on the two counting tasks and slipped from 30.7% to 29.3% overall. DexMemer reached 33.0% with touch in the same text format. [Table 4](https://arxiv.org/pdf/2612.21537v1#page=7)

### When remembering is not enough

Supplying the answer raised the average of every baseline, by 5.6 to 27.6 points. The best result was EventVLA, which stores selected video frames as keyframes and went from 17.4% to 45.0%. More than half of its episodes still failed with the memory handed over. On Flashlight Inspection, all five stayed at 0%. DexMemer has no GT Memory result, so we don't know how its own failures split between memory and movement. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6)

{% assign retention = page.figures[2] %}
{% include paper-figure.html figure=retention lang="en" %}

Identity tasks also outlast the policy's window. In half of the 40 identity demonstrations, the robot waited about 48 seconds or longer between cue and response (my reading of the plotted curve), while DexMemer keeps 30. A longer window alone didn't fix this. Without touch, extending the video from 30 to 60 seconds moved identity success from 24.2% to 20.8%. [Fig. 2b](https://arxiv.org/pdf/2612.21537v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.21537v1#page=7)

### On physical hands

The physical robot pairs Marvin arms with Wuji Hand 2. The authors chose seven tasks, one for each memory pattern in the benchmark, and ran 30 trials per task and policy. The table shows successes out of 30, converted from percentages.

| Physical task | DexMemer | SimpleMemVLA | Best baseline |
| --- | ---: | ---: | --- |
| Counting Accumulation | 10 | 3 | 4, T-REX and EventVLA |
| In-hand State Memory | 16 | 10 | 10, SimpleMemVLA |
| Cup Selection | 29 | 25 | 25, SimpleMemVLA |
| Shell Game | 16 | 18 | 20, T-REX |
| Sequential Procedure | 4 | 7 | 7, SimpleMemVLA |
| Flashlight Inspection | 3 | 2 | 5, OpenDM |
| Handover Retention | 0 | 3 | 3, SimpleMemVLA |
| Average | 37.1% | 32.4% | 32.4%, SimpleMemVLA |

Counting favors DexMemer here too. Its identity advantage in simulation does not appear. On the last two tasks it succeeded in 3 of 60 trials and SimpleMemVLA in 5 of 60. The paper doesn't name the tactile sensor on the physical hands, say how many physical demonstrations were used, or report repeated training runs. [Table 8](https://arxiv.org/pdf/2612.21537v1#page=8)

Back in simulation, DexMemer also led SimpleMemVLA on three other hands, by 4.8 points on Allegro, 2.9 on LEAP Hand V1 and 1.9 on Inspire. [Table 9](https://arxiv.org/pdf/2612.21537v1#page=8)

## Further Analysis

DexMemer reads touch without a dedicated tactile encoder. Drawing force as a picture or writing it as text lets one backbone compare formats directly, which makes it a convenient baseline for other tactile policies. The spread between formats is a reason to test more than one before concluding that touch does or doesn't help. The interval format also has a counterpart in [TouchMem, which closes a record when every pad has released and saves the code that caused the contact](/paper/p/2612.01109/). DexMemer's history covers at most the last 30 seconds. TouchMem's records can be looked up in later attempts.

**Limitation (my reading).** The current-force control exists for two of the 18 tasks, so most of the 5.3-point gain from touch can't be credited to memory specifically. Every format also drops force direction before the policy sees it. The results say nothing about whether a history of three-axis force would help more. [Eq. 1](https://arxiv.org/pdf/2612.21537v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.21537v1#page=7)

**Proposed check.** Run the current-force version on all 18 tasks with the same video history and seeds, and log which key is pressed in every counting episode. If the gain on state memory survives with current force alone, it comes from contact feedback during handling. If it disappears, the policy is using what it felt earlier.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 논문의 예에서 손끝을 한 번 두드리는 접촉은 0.2초 남짓이면 끝난다. 나중에 그 횟수에 맞춰 움직여야 할 때는 힘 값이 이미 0으로 돌아가 있다.
- **기여.** DexMemArena는 판단에 필요한 단서가 미리 사라지는 다지 손 과제 18개를 모은 시뮬레이션 benchmark다. DexMemer는 최대 30초 동안 보고 만진 기록을 함께 읽는 21.7억 parameter 규모의 policy다.
- **핵심 설계.** 손끝 힘의 이력을 그림이나 글로 바꿔 카메라 영상과 같은 vision-language backbone에 넣는다. 기억을 맡는 모듈은 따로 두지 않는다.
- **검증.** 시뮬레이션 평균 success rate는 DexMemer 34.6%, baseline 다섯 개 중 가장 높은 SimpleMemVLA 30.7%였다. 실물 7개 과제에서는 각각 37.1%, 32.4%였다.
- **한계.** 지나간 접촉을 기억한 효과와 지금 닿는 힘을 느낀 효과를 나눠 본 실험은 횟수를 세는 두 과제뿐이다.

{% assign counting = page.figures[0] %}
{% include paper-figure.html figure=counting lang="ko" %}

## 작동 원리

### 상자 안에서 검지에 다섯 번 닿았다면

18개 과제 가운데 Counting Accumulation을 따라가 보자. 왼손을 어두운 상자에 넣고 있으면 약 6.5초에서 11.8초 사이에 검지 끝에 접촉이 다섯 번 들어온다. 그동안 중지에도 두 번 닿지만 이 접촉은 세지 말아야 한다. 앞에 놓인 작은 표시판은 준비, 세기, 대기, 응답, 완료 가운데 지금이 어느 단계인지 알려 준다. 접촉이 끝나고 3초가 지나면 로봇은 횟수를 떠올려 해당하는 키를 눌러야 한다. 이 예에서는 오른손으로 5번 키를 누르면 된다. [Fig. 1](https://arxiv.org/pdf/2612.21537v1#page=1) · [§1](https://arxiv.org/pdf/2612.21537v1#page=2) · [§4.1](https://arxiv.org/pdf/2612.21537v1#page=5)

이때 손끝에는 아무 힘도 걸려 있지 않다. 답할 차례라는 것은 표시판을 보면 알 수 있지만, 접촉이 들어오는 동안 손가락은 상자에 가려져 있었다. 현재 관측만 읽는 policy라면 셀 것이 남아 있지 않다.

다른 과제에서도 사라지는 단서만 다를 뿐 사정은 비슷하다. DexMemArena는 무엇을 기억해야 하는지에 따라 과제를 세 종류로 나눈다.

| 기억의 종류 | 과제 수 | 판단할 때 이미 볼 수 없는 것 | 기다리는 시간의 중앙값 |
| --- | ---: | --- | ---: |
| State | 10 | 물체가 옮겨 간 위치, 물체가 향한 방향, 목표의 모습 | 4.00초 |
| Sequence | 4 | 시연에서 본 동작 순서, 세어야 할 접촉이나 확인된 입력 | 2.87초 |
| Identity | 4 | 똑같이 생긴 물체 중 이미 검사한 것, 라벨이 있던 물체를 지금 쥔 손 | 30.87초 |

기다리는 시간은 Revo2 손으로 성공한 시연 180개에서 쟀다. 전체 시연은 720개로, 네 종류의 손마다 과제당 10개씩이다. 사람이 원격 조작한 시연과 프로그램으로 로봇을 움직여 만든 시연이 섞여 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.21537v1#page=3) · [Fig. 3a](https://arxiv.org/pdf/2612.21537v1#page=4)

### 손끝 힘이 action chunk가 되기까지

1. **지난 관측을 모은다.** 머리 카메라의 RGB 영상을 최근 30초 동안 1 Hz로 뽑는다. 촉각은 손끝마다 잰 3축 힘을 최대 30초까지 거슬러 올라가며 쓰는데, 크기만 남겨 0.01 N 단위로 반올림한다. 힘의 방향은 이 단계에서 사라진다. [식 1](https://arxiv.org/pdf/2612.21537v1#page=4)
2. **촉각을 backbone이 읽을 수 있는 형태로 바꾼다.** 기본 설정은 현재 frame에서 거꾸로 세어 1 Hz로 힘을 뽑고, 한 시점마다 양손 그림 한 장을 그리는 *direct* 이미지다. 그림 대신 글 한 줄로 적을 수도 있고, 둘 다 3 Hz나 5 Hz로 더 촘촘히 뽑을 수 있다. *Interval* 방식은 15 Hz의 모든 frame을 살펴 접촉마다 손가락, 시작 frame, 끝 frame, 최대 힘을 기록한다. 이 기록은 1초가 찰 때마다 갱신된다. [식 2](https://arxiv.org/pdf/2612.21537v1#page=5)
3. **한꺼번에 읽는다.** 촉각 그림은 카메라 영상 옆에, 촉각 글은 지시문 뒤에 붙인다. Qwen3-VL-2B-Instruct가 이를 action query 자리 50개와 함께 처리한다. [§3.4](https://arxiv.org/pdf/2612.21537v1#page=4)
4. **동작을 예측한다.** 공용 MLP가 마지막 hidden state 50개를 한 번에 action 50개로 바꾼다. Action 하나에는 양쪽 손목의 절대 pose와 손가락 관절 목표값이 들어간다. 시연 동작과의 평균 절대 오차를 줄이도록 학습한다. [Fig. 3b](https://arxiv.org/pdf/2612.21537v1#page=4)

제어 주기가 15 Hz이므로 action 50개는 약 3.3초 분량이다(필자의 계산). Figure 3에는 이 chunk의 일부만 실행하고 다시 계획하는 replan step이 그려져 있지만 길이는 나와 있지 않다. 그래서 이력을 얼마나 자주 새로 읽는지 알 수 없다. Backbone의 어느 층을 학습했는지, optimizer 설정과 inference 시간은 얼마인지도 논문에 없다.

{% assign policy = page.figures[1] %}
{% include paper-figure.html figure=policy lang="ko" %}

### 1초에 한 번 뽑아도 접촉을 놓치지 않을까?

Figure 3에는 interval 기록의 예가 하나 적혀 있다. `s6 LI:98-100:0.97`을 식 2에 맞춰 읽으면 6초대, 왼손 검지, 98번부터 100번 frame, 최대 힘 0.97 N이다(필자의 해석). Figure 1에서 검지에 처음 나타나는 봉우리와 시각도 크기도 일치한다. 이런 기록이 다섯 개 있으면 횟수를 셀 수 있고, 중지 접촉은 따로 적히므로 섞이지 않는다.

일정한 간격으로 뽑으면 접촉이 빠질 수 있다. Figure 1의 곡선에는 frame마다 점이 하나씩 있어 필자가 접촉 시간을 직접 재 봤다. 검지 접촉은 한 번에 3~4 frame, 시간으로는 0.20~0.27초 이어진다. 1 Hz로 뽑으면 15 frame 중 하나만 남는다. 이 예에서 뽑는 시점을 한 frame씩 옮겨 보면 열다섯 가지 경우 중 둘은 다섯 번을 모두 잡고, 셋은 두세 번만 잡고, 나머지 열은 하나도 잡지 못한다. 5 Hz라면 어느 시점에 맞춰도 다섯 번이 다 잡힌다. 뽑는 시점은 현재 frame을 기준으로 정해지므로 policy가 다시 계획할 때마다 달라질 수 있다.

그림에 실린 한 사례를 잰 결과이고, 접촉이 보통 얼마나 이어지는지에 대한 통계는 논문에 없다. 그래도 결과를 볼 때 확인할 질문이 하나 생긴다. 접촉을 더 빠짐없이 담는 형식을 쓰면 키도 더 정확히 누를까?

### 정답을 미리 알려 주면 무엇이 달라질까?

키를 잘못 눌렀을 때 횟수를 잊은 것인지 손이 서툴렀던 것인지 결과만으로는 알 수 없다. 저자들은 이를 구분하려고 baseline마다 GT Memory 조건을 따로 학습하고 평가했다. 기억해야 할 사실을 지시문에 적어 주는 조건이다. 컵을 섞은 뒤 주사위가 든 컵을 찾는 과제라면 "Dice is hiding at the middle cup now."라는 문장이 붙는다. 시뮬레이터가 필요한 단계에 이 문장을 넣고 상황이 바뀌면 고쳐 준다. [§3.3](https://arxiv.org/pdf/2612.21537v1#page=3) · [Fig. 3c](https://arxiv.org/pdf/2612.21537v1#page=4)

SimpleMemVLA는 일정 간격으로 뽑은 과거 영상을 모델에 그대로 넣는 baseline이고 촉각 입력은 없다. 횟수 세기 과제에서 혼자서는 30회 중 2회 성공했지만 횟수를 알려 주자 30회 모두 성공했다. 키를 누르는 동작은 문제가 아니었던 셈이다. 현재 관측만 보는 π₀.₅와 촉각을 쓰는 T-REX는 횟수를 알려 줘도 30회 모두 실패했다. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6)

T-REX는 baseline 가운데 유일하게 촉각을 읽지만 이력이 짧다. 원래 설계에서는 [손끝 wrench의 최근 16 frame으로 이미 실행 중인 action chunk를 고친다](/paper/p/2606.17055/). 지금 미끄러지는 물체에 대응하기에는 알맞은 방식이다. 횟수를 세려면 몇 초 전의 접촉까지 필요하다.

저자들은 이어서 GT Memory로 학습한 SimpleMemVLA를 고정해 두고 응답 단계에서 문장만 바꿨다. 있을 수 있는 다른 횟수로 틀리게 적어 주자 30회 모두 문장에 적힌 틀린 키를 눌렀다. 맞는 횟수를 다른 표현으로 적어 주면 30회 중 13회만 성공했다. 두 조건은 시작 상태와 random seed를 맞췄다. 컵 과제에서도 틀린 문장을 주면 30회 모두 틀린 컵으로 손이 갔고, 표현만 바꾸면 30회 중 20회 성공했다. 로봇이 무엇을 고를지는 문장의 내용이 정하고, 표현이 달라지는 것에도 민감하다. [Table 3](https://arxiv.org/pdf/2612.21537v1#page=6)

WorldMemory에서는 [policy가 스스로 만든 기억을 두 episode끼리 맞바꾸는 실험](/paper/p/2612.18403/)을 했다. 여기서 바꾼 문장은 policy 바깥에서 넣어 준 것이다. SimpleMemVLA가 건네받은 내용대로 움직인다는 점은 확인되지만, DexMemer가 자기 힘 이력을 어떻게 읽는지는 이 실험으로 알 수 없다.

## 검증 결과

### 3.9%p 차이는 어디서 나왔을까?

주 실험은 Isaac Lab에서 Marvin M6S CCS-696 양팔에 Revo2 손을 달고 진행했다. Policy마다 seed 3개에서 과제당 10회씩, 모두 540회를 실행한다. SimpleMemVLA는 60초 분량의 영상을 2 Hz로 받고 로봇 관절 상태도 읽는다. 괄호 안은 논문의 백분율을 필자가 성공 횟수로 바꾼 값이다.

| Policy와 촉각 입력 | State, 300회 | Sequence, 120회 | Identity, 120회 | 전체 540회 |
| --- | ---: | ---: | ---: | ---: |
| SimpleMemVLA, 촉각 없음 | 48.3% (145) | 10.0% (12) | 7.5% (9) | 30.7 ± 0.4% (166) |
| DexMemer, 촉각 없음 | 38.7% (116) | 10.8% (13) | 24.2% (29) | 29.3 ± 1.0% (158) |
| DexMemer, interval 이미지 | 33.0% (99) | 14.2% (17) | 23.3% (28) | 26.7 ± 1.2% (144) |
| DexMemer, 5 Hz 글 | 42.7% (128) | 15.0% (18) | 26.7% (32) | 33.0 ± 2.5% (178) |
| DexMemer, 1 Hz 이미지(기본) | 44.3% (133) | 15.8% (19) | 29.2% (35) | 34.6 ± 1.3% (187) |

± 값은 seed 사이의 standard error다. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.21537v1#page=8)

둘째 행과 마지막 행은 영상 이력과 backbone, action을 내는 부분이 같고 촉각만 다르다. 촉각을 넣자 540회 가운데 성공이 29회 늘었고, 그중 17회가 state 과제에서 나왔다. 촉각이 없으면 DexMemer의 성공 횟수는 SimpleMemVLA보다 8회 적다.

SimpleMemVLA와의 차이는 해석하기가 더 까다롭다. Identity 과제에서 DexMemer가 26회 더 성공했지만 그중 20회는 촉각 없이도 이미 벌어져 있던 차이다. 두 policy는 영상을 보는 시간과 관절 상태 입력 여부가 다르고, parameter 수도 21.7억 개와 57.1억 개로 다르다. 어느 쪽이 얼마나 작용했는지는 논문에서 나눠 보지 않았다. State 과제에서는 여전히 133회 대 145회로 DexMemer가 뒤진다. [Fig. 6](https://arxiv.org/pdf/2612.21537v1#page=7)

촉각을 넣느냐 못지않게 어떤 형식으로 넣느냐도 중요했다. 시험한 여덟 가지 형식의 성공률은 26.7%에서 34.6%까지 벌어졌다. 모든 접촉을 기록하는 interval 이미지는 촉각이 없을 때보다도 낮았다. 횟수 세기가 포함된 sequence 과제에서 direct 이미지를 1, 3, 5 Hz로 바꾸면 15.8%, 16.7%, 14.2%였다. 접촉을 더 촘촘히 담아도 뚜렷하게 나아지지 않은 것이다. 기본 설정은 같은 18개 과제에서 여덟 형식 중 가장 높았던 것이고, 형식을 고르는 데 쓴 별도의 과제나 seed는 언급되지 않는다.

### 현재 힘에 이력을 더하면

촉각 기억의 효과를 직접 보여주는 실험은 Table 5다. 영상 30초는 그대로 두고 DexMemer가 받는 촉각의 범위만 바꿨다. 두 번째 과제인 Combination Unlocking에서는 자물쇠를 조작하면서 어디까지 입력이 확인됐는지 기억해야 한다.

| 촉각 입력 | Counting Accumulation | Combination Unlocking |
| --- | ---: | ---: |
| 없음 | 0/30 | 0/30 |
| 현재 힘만 | 3/30 | 0/30 |
| 30초 이력, 1 Hz 이미지 | 8/30 | 1/30 |

Counting Accumulation에서는 세 seed 모두 이력을 준 쪽이 현재 힘만 준 쪽보다 높았다. 나머지 16개 과제에는 현재 힘만 준 조건이 없다. State 과제에서 늘어난 17회는 지나간 접촉을 기억한 덕분일 수도 있고, 물체를 다루는 동안 닿는 힘을 느낀 것만으로 얻은 결과일 수도 있다. [§4.4와 Table 5](https://arxiv.org/pdf/2612.21537v1#page=7)

실패한 22회가 어떻게 실패했는지도 나와 있지 않다. Figure 1에는 키가 다섯 개 있다. 정답이 고르게 나온다면 아무 키나 골라 눌러도 평균 다섯 번에 한 번은 맞는다. 틀린 키를 누른 경우와 아예 누르지 못한 경우를 나눠 보고했다면 8/30 가운데 얼마가 실제로 센 결과인지 가늠할 수 있었을 것이다.

다른 policy에 촉각을 덧붙이는 것만으로는 효과가 없었다. SimpleMemVLA에 5 Hz 힘 기록을 글로 넣자 횟수를 세는 두 과제의 평균은 5.0%에 머물렀고 전체 평균은 30.7%에서 29.3%로 내려갔다. DexMemer는 같은 글 형식의 촉각을 받아 33.0%를 기록했다. [Table 4](https://arxiv.org/pdf/2612.21537v1#page=7)

### 기억만으로 풀리지 않는 과제

정답을 알려 주면 baseline 다섯 개의 평균이 모두 5.6~27.6%p 올랐다. 가장 높은 것은 골라낸 영상 frame을 keyframe으로 보관하는 EventVLA로, 17.4%에서 45.0%가 됐다. 기억할 내용을 다 알려 줘도 절반 넘게 실패한 셈이다. Flashlight Inspection에서는 다섯 policy 모두 0%였다. DexMemer는 GT Memory 조건으로 평가하지 않아서, 실패 중 기억 탓과 동작 탓이 각각 얼마나 되는지 알 수 없다. [Table 2](https://arxiv.org/pdf/2612.21537v1#page=6)

{% assign retention = page.figures[2] %}
{% include paper-figure.html figure=retention lang="ko" %}

Identity 과제에서는 기다리는 시간이 policy가 보는 범위를 넘기도 한다. Identity 시연 40개 중 절반은 단서가 사라진 뒤 답할 때까지 약 48초 이상 걸렸는데(그래프에서 필자가 읽은 값), DexMemer가 보관하는 이력은 30초다. 그렇다고 영상 범위만 늘려서 해결되지는 않았다. 촉각을 뺀 조건에서 영상 이력을 30초에서 60초로 늘리자 identity 성공률은 24.2%에서 20.8%로 내려갔다. [Fig. 2b](https://arxiv.org/pdf/2612.21537v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.21537v1#page=7)

### 실물 손에서는

실물 로봇은 Marvin 팔에 Wuji Hand 2를 달았다. 저자들이 benchmark의 일곱 가지 기억 유형에서 과제를 하나씩 골라 policy마다 30회씩 실행했다. 표의 숫자는 백분율을 30회 중 성공 횟수로 바꾼 값이다.

| 실물 과제 | DexMemer | SimpleMemVLA | 가장 높은 baseline |
| --- | ---: | ---: | --- |
| Counting Accumulation | 10 | 3 | 4, T-REX와 EventVLA |
| In-hand State Memory | 16 | 10 | 10, SimpleMemVLA |
| Cup Selection | 29 | 25 | 25, SimpleMemVLA |
| Shell Game | 16 | 18 | 20, T-REX |
| Sequential Procedure | 4 | 7 | 7, SimpleMemVLA |
| Flashlight Inspection | 3 | 2 | 5, OpenDM |
| Handover Retention | 0 | 3 | 3, SimpleMemVLA |
| 평균 | 37.1% | 32.4% | 32.4%, SimpleMemVLA |

횟수 세기에서는 실물에서도 DexMemer가 앞섰다. 반면 시뮬레이션에서 보인 identity 과제의 우위는 나타나지 않았다. 마지막 두 과제를 합치면 DexMemer는 60회 중 3회, SimpleMemVLA는 5회 성공했다. 실물 손의 촉각 센서가 무엇인지, 실물 시연을 몇 개 썼는지, 학습을 반복했는지는 논문에 나와 있지 않다. [Table 8](https://arxiv.org/pdf/2612.21537v1#page=8)

시뮬레이션에서 손을 바꿔도 DexMemer가 SimpleMemVLA보다 높았다. 차이는 Allegro 4.8%p, LEAP Hand V1 2.9%p, Inspire 1.9%p다. [Table 9](https://arxiv.org/pdf/2612.21537v1#page=8)

## 추가 분석

DexMemer는 촉각 전용 encoder 없이 촉각을 읽는다. 힘을 그림이나 글로 바꾸기만 하면 backbone 하나로 여러 형식을 바로 비교할 수 있어, 다른 촉각 policy의 baseline으로 쓰기 좋다. 형식에 따라 성공률이 이만큼 벌어졌으니, 촉각이 도움이 되는지 판단하려면 적어도 두 가지 형식은 시험해 볼 만하다. Interval 방식은 [모든 패드가 떨어질 때 기록 하나를 닫고 그 접촉을 일으킨 코드까지 저장하는 TouchMem](/paper/p/2612.01109/)과 견줘 볼 수 있다. DexMemer의 이력은 길어야 최근 30초이고, TouchMem의 기록은 다음 시도에서도 꺼내 쓴다.

**한계(필자의 판단).** 현재 힘만 준 대조군이 18개 과제 중 두 개에만 있어, 촉각으로 얻은 5.3%p의 대부분은 기억의 효과라고 단정할 수 없다. 또 모든 형식이 policy에 넣기 전에 힘의 방향을 버린다. 3축 힘의 이력을 그대로 주면 더 나아지는지는 이 결과로 알 수 없다. [식 1](https://arxiv.org/pdf/2612.21537v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.21537v1#page=7)

**확인 제안.** 영상 이력과 seed를 그대로 두고 현재 힘만 받는 조건을 18개 과제 전체에서 실행하고, 횟수 세기에서는 매번 어느 키를 눌렀는지 기록한다. State 과제의 향상이 현재 힘만으로도 유지되면 물체를 다루는 동안의 접촉 feedback에서 나온 효과다. 사라진다면 policy가 앞서 느낀 접촉을 실제로 활용한 것이다.
