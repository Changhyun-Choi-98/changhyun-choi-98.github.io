---
layout: paper-brief
nav_exclude: true
section: paper
title: "BAAI REAL: A Unified Evaluation Framework for Physical AI in Real-World Applications"
description: "Why did three button presses earn zero successes on a Franka? BAAI REAL separates target choice, task progress and completion in real-robot trials."
paper_id: "arxiv:2612.46224"
permalink: /paper/p/2612.46224/
comment_id: paper-2612.46224
date: 2026-12-31
published_on: 2026-12-29
language: en
comments: true
authors: ["Dahui Gao", "Kewei Shi", "Meishan Guo", "Lu Liu", "Ruonan Wu", "Xiangrui Hou", "Jiayi Zhou", "Chaozhuo Li", "Chenhao Yu", "Yaodong Yang", "Wei Cui", "Bowen Qin", "Xi Wang", "Jiakang Liu", "Wenxuan Song", "Boyuan Chen", "Yuhao Zhang", "Huanran Wang", "Huan Yang", "Shaqi Luo", "Guocai Yao", "Pengwei Wang", "Zhiwei Yu", "Yance Jiao", "Zhe Lin", "Haoyu Zhu", "Guozheng Li", "Bingqing Wei", "Yuanchen Su", "Junyang Shu", "Yuanzhi Liu", "Shuo Zhang", "Yuxuan Zhang", "Ruining Chang", "Tairan Peng", "Jingbin Wang", "Yufei Liao", "Changwen Dong", "Yongtao Wang", "Kongming Liang", "Zheqi He", "Xuejing Li", "Ying Liu", "Jingshu Zheng", "Haiyu Xu", "Wenting Zhang", "Borong Zhang", "Tianlin Huo", "Ziyuan He", "Yuwan Liu", "Zhaoxing Ren", "Chenyang Zhao", "Boning Zhao", "Ruoxuan Feng", "Di Hu", "Wanyue Zhang", "Shuo Ren", "Han Dong", "Zhi Lu", "Yang Yang", "Qiwei Ye", "Chongxuan Li", "Hongyang Li", "Huazhe Xu", "Bo An", "Jun Wang", "Yonghua Lin", "Zhongyuan Wang", "Tiejun Huang"]
affiliations: ["Beijing Academy of Artificial Intelligence (BAAI), REAL Team"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46224v1
aliases: ["BAAI REAL", "Real-World Physical AI Evaluation Arena & Leaderboard", "REAL-ER", "REAL-WM", "REAL-MS", "REAL-MR"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46224v1
  - label: REAL
    url: https://realphysical.ai
  - label: REAL-MR data
    url: https://huggingface.co/datasets/RealPhysicalAI/REAL-MR
  - label: REAL-MS data
    url: https://huggingface.co/datasets/RealPhysicalAI/REAL-MS
summary: "On a Franka, Kimi pressed the button in three of five trials but never lifted clear afterward. BAAI REAL shows how much a robot can accomplish at zero success and how the scoring rule changes what a press means."
summary_ko: "Franka로 버튼을 누르는 다섯 번의 실험에서 Kimi는 버튼을 세 번 눌렀지만 세 번 모두 그 뒤에 gripper를 떼지 못했다. BAAI REAL의 채점표를 따라가면 success rate가 0%인 로봇이 어디까지 해냈는지, 같은 누르기 동작도 과제에 따라 무엇을 확인해야 하는지 알 수 있다."
paper_format: benchmark
paper_tags: [domain.physical-ai, domain.robotics, topic.embodied-ai, topic.robot-manipulation, topic.robot-learning, contribution.benchmark, contribution.dataset, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.taxonomy, artifact.dataset-release]
featured_tags: [contribution.benchmark, evalenv.real-robot, family.vla, family.wam, metric.latency]
conditions:
  - label: "REAL-ER · 32 embodied reasoning models on 13,262 questions"
    source: "§§3.1–3.3, PDF pp. 29–32"
    tags: [evalenv.software-benchmark, family.vlm, modality.language, protocol.offline-evaluation, protocol.automated-scoring, metric.task-score]
  - label: "REAL-WM · 18 models predicting video from an initial frame and model-specific inputs"
    source: "§§4.1–4.5, PDF pp. 46–54"
    tags: [evalenv.software-benchmark, family.world-model, family.wam, taskgen.video-prediction, execution.open-loop, protocol.open-loop-prediction, protocol.offline-evaluation, dataunit.video-clip, metric.task-score]
  - label: "REAL-MS · 53 manipulation tasks across RoboCasa365, RoboDojo, RLBench and the industrial suite"
    source: "§§5.2–5.4, Table 25 and §5.4.2, PDF pp. 64–71"
    tags: [evalenv.simulation, family.vla, family.wam, bench.robocasa365, bench.robodojo, bench.rlbench, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, metric.success-rate, metric.latency, metric.memory-footprint]
  - label: "REAL-MS · LIBERO-Safety paired instructions and VLA-Arena safety suites"
    source: "Tables 25–26 and §5.4.2, PDF pp. 64–71"
    tags: [evalenv.simulation, family.vla, family.wam, armcount.single-arm, armmodel.franka-panda, goal.contact-safety, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score]
  - label: "REAL-MR · 23 teleoperated training tasks on Franka Research 3, AgileX Aloha and Galbot G1"
    source: "§6.3.1, Table 51, PDF pp. 94–96 and the REAL-MR dataset"
    tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.episode, dataunit.trajectory, annotation.action-label, annotation.language-instruction, resourcerole.training-source, trainstage.post-training, release.open-data, access.public-download]
  - label: "REAL-MR · released A2 button demonstrations on Franka Research 3"
    source: "Table 51, PDF p. 95 and REAL-MR 8b27e1a, franka/A2-franka2-press-{1,2}/meta/info.json"
    tags: [armmodel.franka-research-3, armcount.single-arm, task.button-pressing, collectionmethod.teleoperation, cameraview.multi-view, modality.proprioception, dataunit.episode, action.joint-position, action.gripper-command]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
  - label: "REAL-MR · 50 tasks with 10 common initial layouts per task and model"
    source: "§§6.1–6.5, Fig. 28, Tables 51–56, PDF pp. 90–98"
    tags: [evalenv.real-robot, family.vla, family.wam, modelname.pi0-5, modelname.gr00t-n1-7, trainstage.post-training, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, scenario.multi-stage, execution.closed-loop, modality.language, modality.proprioception, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, metric.task-score, metric.success-rate, metric.latency, metric.training-time, metric.memory-footprint]
  - label: "REAL-MR · A1 and A2 on Franka and A7 on AgileX Aloha versus variants W1–W9"
    source: "Tables 51, 52 and 57, PDF pp. 95–96, 99–100"
    tags: [evalenv.real-robot, family.vla, family.wam, task.button-pressing, task.pick-and-place, task.folding, object.deformable-object, modality.language, protocol.closed-loop-rollout, probe.input-perturbation, goal.generalization, metric.task-score]
  - label: "REAL-MR · Gen9 block stacking unseen in post-training"
    source: "§6.5.2, Tables 59–60 and Figs. 30–31, PDF pp. 100–102"
    tags: [evalenv.real-robot, family.vla, family.wam, exposure.held-out, unseen.unseen-task, heldfrom.fine-tuning-holdout, object.rigid-object, task.reaching, task.grasping, task.pick-and-place, probe.error-analysis, auditoutcome.failure-mode, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured]
  - label: "REAL-MR · 100, 300 or 500 demonstrations for packing a backpack on AgileX Aloha"
    source: "§6.5.2, Tables 61–62 and Fig. 32, PDF pp. 103–104"
    tags: [evalenv.real-robot, trainstage.post-training, traincoverage.single-task-training, task.grasping, scenario.long-horizon, protocol.closed-loop-rollout, goal.sample-efficiency, dataquality.data-scaling, metric.sample-count, metric.task-score, metric.success-rate]
  - label: "RoboTwin agreement experiment · two ARX5 arms, 50 simulated trials per model and task"
    source: "§§8.1–8.5, Table 78, PDF pp. 123–130"
    tags: [evalenv.simulation, family.vla, family.wam, modelname.pi0-5, modelname.gr00t-n1-7, trainstage.fine-tuning, armcount.bimanual, eef.parallel-gripper, action.joint-position, action.gripper-command, cameraview.multi-view, scenario.tabletop, collectionmethod.scripted-collection, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "AgileX Aloha agreement experiment · two Piper arms, 25 hardware trials per model and task"
    source: "§§8.1–8.6, Table 79 and Figs. 43–45, PDF pp. 123–131"
    tags: [evalenv.real-robot, family.vla, family.wam, modelname.pi0-5, modelname.gr00t-n1-7, trainstage.fine-tuning, armcount.bimanual, eef.parallel-gripper, action.joint-position, action.gripper-command, cameraview.multi-view, scenario.tabletop, collectionmethod.teleoperation, protocol.closed-loop-rollout, auditoutcome.ranking-reversal, probe.error-analysis, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "MLLM Direct-as-Policy · GPT-6 Astra, DeepSeek-V4.1-Flash-1017 and Kimi K3.1 Pro on four physical Franka tasks"
    source: "§9.2, Fig. 53 and Tables 87, 94–95, PDF pp. 141–142, 146–148, 155–156"
    tags: [topic.agentic-robotics, evalenv.real-robot, family.vlm, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, cameraview.multi-view, modality.language, modality.proprioception, frame.robot-base-frame, action.cartesian-pose, action.gripper-command, execution.closed-loop, task.pick-and-place, task.button-pressing, task.insertion, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.46224/images/fig53-franka-stages.png
    alt:
      en: "Four Franka reference demonstrations. A closed gripper lines up, pushes the button down and lifts away in the second row."
      ko: "Franka의 네 가지 시범. 둘째 줄에서 닫힌 gripper가 버튼 위에 정렬하고 버튼을 누른 다음 위로 빠져나온다."
    caption:
      en: "Look for the gap under the gripper in the rightmost image of the second row. A press earns the middle third of the score. Clearing the button earns the last third. These are reference demonstrations."
      ko: "둘째 줄 오른쪽 사진에서 gripper와 버튼 사이의 빈틈을 보자. 누르는 동작으로 3분의 1을 얻고 버튼에서 손을 떼야 마지막 3분의 1을 얻는다. 네 줄 모두 평가 기준을 보여주는 시범이다."
    locator: "Fig. 53 · PDF p. 147"
    source: https://arxiv.org/pdf/2612.46224v1#page=147
  - image: /paper/p/2612.46224/images/fig28-real-mr-protocol.png
    alt:
      en: "A policy adapter and a robot adapter connect ten manipulation models to three platforms and an episode recorder."
      ko: "Policy adapter와 robot adapter가 조작 모델 10개와 로봇 세 종류를 연결하고 각 episode를 기록하는 REAL-MR 구조."
    caption:
      en: "Follow the two adapters in the middle to the records on the right. The same run supplies a video, states and actions for scoring progress as well as timestamps for estimating cost."
      ko: "가운데 두 adapter를 거쳐 오른쪽에 쌓이는 기록을 보자. 한 번의 실행에서 진척을 판정할 영상과 상태, 행동뿐 아니라 시간 비용을 계산할 timestamp도 얻는다."
    locator: "Fig. 28 · PDF p. 91"
    source: https://arxiv.org/pdf/2612.46224v1#page=91
  - image: /paper/p/2612.46224/images/fig30-block-stacking.png
    alt:
      en: "GalaxeaVLA G0.5 moves the red block but misses the stack. FastWAM closes above the same target without lifting it."
      ko: "GalaxeaVLA G0.5는 빨간 블록을 옮기고도 쌓지 못한다. FastWAM은 빨간 블록 위에서 gripper를 닫아 블록을 들지 못한다."
    caption:
      en: "Both rows end in failure on Gen9. In episode 7, the upper row, watch where the red block lands relative to blue. In episode 6 below, watch the distance between the fingers and the table."
      ko: "Gen9에서 두 시도 모두 실패했다. 위쪽의 7번 episode에서는 빨간 블록이 파란 블록에서 얼마나 빗나가는지, 아래쪽의 6번 episode에서는 손가락과 탁자 사이가 얼마나 벌어져 있는지 보자."
    locator: "Fig. 30 · PDF p. 102"
    source: https://arxiv.org/pdf/2612.46224v1#page=102
  - image: /paper/p/2612.46224/images/fig43-rank-reversals.png
    alt:
      en: "Ranks for five models averaged across tasks and fractions of pairs reversing rank on hardware within a task."
      ko: "다섯 과제 평균으로 본 모델 순위와 개별 과제에서 실물로 옮겼을 때 두 모델의 순서가 바뀐 비율."
    caption:
      en: "The left panel gives each model one point per environment. On the right each comparison concerns a single task. Read the counts under the percentages because the bars have different denominators."
      ko: "왼쪽은 모델별로 각 환경에서 얻은 평균이다. 오른쪽은 한 과제 안에서 두 모델의 순서를 비교한다. 막대마다 분모가 다르므로 비율 아래에 적힌 횟수도 함께 읽어야 한다."
    locator: "Fig. 43 · PDF p. 128"
    source: https://arxiv.org/pdf/2612.46224v1#page=128
---

## At a Glance

- **Problem.** A failed button press can mean the robot chose the wrong target, never made contact or pressed correctly and failed to withdraw.
- **Contribution.** BAAI REAL links capabilities to observable tests across embodied reasoning, video prediction, simulated manipulation and physical robots.
- **Novelty.** A task designer specifies which event earns credit, what must happen first and how those judgments contribute to a capability score.
- **Evidence.** Across ten REAL-MR models and three familiar tasks, mean progress fell from 79.8% to 73.1% after rewording and to 35.5% when relative position identified the target.
- **Limitation.** In this round the real-robot Safety and Reliability score covers just one indicator, the response to a goal change.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### When is it time to stop pressing?

Cover the last frame of the second row above. The closed fingers have reached the button and visibly pushed it down. If the robot stopped here, how much credit would it earn? In the Franka experiment in Chapter 9, an evaluator could give it two thirds of the available progress and still record a failed attempt. The third frame shows what remains. The robot has to lift the gripper clear. [Fig. 53](https://arxiv.org/pdf/2612.46224v1#page=147) · [Table 87](https://arxiv.org/pdf/2612.46224v1#page=148)

The authors call this control setup **Direct-as-Policy**. A multimodal language model chooses the next motion target. For each attempt, evaluators reset a seven-axis Franka Research 3 to a fixed configuration and arrange the objects. They use five layouts per task and reproduce the first model’s starting scenes for the other two. GPT-6 Astra, DeepSeek-V4.1-Flash-1017 and Kimi K3.1 Pro all receive the same task descriptions, stage goals and completion criteria. [§9.2.2](https://arxiv.org/pdf/2612.46224v1#page=146)

The model sees front, side and wrist RGB views, measured joint states and the current end-effector pose. It returns a target pose relative to the robot base and a command for the Robotiq 2F-85 gripper. The executor checks the proposed motion. A rejected command supplies feedback for revision. For an accepted move, a controller uses the latest joint readings to turn the target pose into joint motion by damped least-squares inverse kinematics. One command covers one to five low-level steps. [§9.2.1](https://arxiv.org/pdf/2612.46224v1#page=141) · [Control steps](https://arxiv.org/pdf/2612.46224v1#page=142)

After execution the next decision uses fresh images, the measured state and feedback about the preceding action. The model can now see whether the button moved. The evaluator has a different job. Using all three recordings and the execution log, they check alignment with closed fingers, visible depression and withdrawal. Each earns one third. The evaluator can end a completed, stalled or aborted trial early. The upper limits are 500 action calls or three hours. [Franka protocol](https://arxiv.org/pdf/2612.46224v1#page=146)

Kimi missed alignment in two trials and pressed the button in the other three without lifting clear. That gives three episodes worth two stages each and two worth zero. Dividing six credited stages by fifteen available gives a **progress success rate (PSR)** of 40%. The **success rate (SR)** counts entire operations completed, so it is 0/5. The difference matters when deciding which motion to review. In three recordings the useful frames come after contact. [Table 94 and case analysis](https://arxiv.org/pdf/2612.46224v1#page=155)

### How REAL chooses what to count

REAL starts with the ability an application requires. Its four levels span five domains, 14 dimensions, 55 capability items and 158 indicators. For example, under Foundational Intelligence, the World Understanding dimension includes Object Understanding. One way to test it is to ask for an object by a visual attribute and watch which one the arm approaches. Designers specify the initial state, objects, instruction, success conditions and scoring method. Two reviewers check the task independently and a pilot tests the rubric before official scoring. [Tables 2–3](https://arxiv.org/pdf/2612.46224v1#page=24) · [§2.5](https://arxiv.org/pdf/2612.46224v1#page=28)

The report counts 59 distinct models across four benchmarks. REAL-ER scores responses from 32 models on 13,262 questions. REAL-WM scores videos generated from an initial frame and the inputs each model accepts. Adaptive Learning was the weakest domain for all 18 models in that test. These offline evaluations can probe what happens next even when no arm moves. [§3.3](https://arxiv.org/pdf/2612.46224v1#page=31) · [§4](https://arxiv.org/pdf/2612.46224v1#page=46) · [Table 22](https://arxiv.org/pdf/2612.46224v1#page=53)

The two manipulation benchmarks put actions back into the loop. REAL-MS runs 98 simulated tasks, including 45 safety tests, across 50,000 episodes in total. REAL-MR puts six vision-language-action models and four world action models on physical robots. The three language models controlling the Franka above belong to a separate experiment. A shared task name is a reason to look up both rubrics before comparing results. [Table 25](https://arxiv.org/pdf/2612.46224v1#page=64) · [§5.4.2](https://arxiv.org/pdf/2612.46224v1#page=71) · [Table 53](https://arxiv.org/pdf/2612.46224v1#page=97)

{% assign mr_protocol = page.figures[1] %}{% include paper-figure.html figure=mr_protocol lang="en" %}

### A second light changes the first decision

In REAL-MR training task A2, a Franka turns on a push-button light. The two public A2 recording sets contain 50 demonstrations apiece. Each stores front, side and wrist video at 30 frames per second. The state and action fields each have eight entries for seven joints and the gripper. This describes the demonstrations. The report withholds detailed evaluation setups, including the exact test layouts. [Table 51](https://arxiv.org/pdf/2612.46224v1#page=95) · [A2 set 1](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/blob/8b27e1ab286e83bd89ea206dea5f07690dc02260/franka/A2-franka2-press-1/meta/info.json) · [A2 set 2](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/blob/8b27e1ab286e83bd89ea206dea5f07690dc02260/franka/A2-franka2-press-2/meta/info.json)

The team post-trains each model using its own official procedure. A manager sends the instruction, images and robot state to the policy service. Adapters translate the returned actions for Franka Research 3, AgileX Aloha or Galbot G1. For each of 50 tasks the ten models face the same sequence of ten starting layouts. The suite repeats 23 training tasks, varies 24 cases and adds three tasks absent from post-training. [§6.2](https://arxiv.org/pdf/2612.46224v1#page=91) · [§6.3.2](https://arxiv.org/pdf/2612.46224v1#page=96)

Now give the robot two familiar indicator lights and ask it to press the white one. In variant W5, moving toward white earns first-stage credit. Choosing the other light costs the entire episode’s progress, even if the gripper could then execute a perfect press. REAL-MR adds the preset weights of consecutive successful stages from the start and stops awarding credit at the first failed stage. It averages these sums over episodes. The one-third weights from Chapter 9 cannot fill in the unpublished details of W5. [Eq. 28](https://arxiv.org/pdf/2612.46224v1#page=92) · [W5 scoring](https://arxiv.org/pdf/2612.46224v1#page=99)

## What the Benchmark Reveals

### Does changing the wording account for the loss?

Table 57 starts with three operations. A Franka puts a plush toy in a basket or presses a light. An AgileX Aloha folds a towel. Every row below averages three tasks, each with ten episodes per model and ten models. That is 300 runs per row, with partial credit inside each run. [Tables 51–52](https://arxiv.org/pdf/2612.46224v1#page=95) · [Table 57](https://arxiv.org/pdf/2612.46224v1#page=99)

| REAL-MR group | What changes for the robot | Mean PSR | Drop from original |
| --- | --- | ---: | ---: |
| A1, A2, A7 | Familiar instruction and task | 79.8% | — |
| W1–W3 | Same goal and layout, different words | 73.1% | 6.7 points |
| W4–W6 | Choose one of two familiar objects by size or color | 46.9% | 32.9 points |
| W7–W9 | Choose one of two familiar objects by relative position | 35.5% | 44.3 points |

Rewording cost 6.7 percentage points of progress on average, while selection by relative position cost 44.3 points. The paper reports the latter as a 55.5% relative decline, using 79.8 as the denominator. All ten models lost progress on both selection conditions. Individual models could reverse the ordering of the two conditions. Cosmos3-Nano scored 45.0% with visual attributes and 65.0% with spatial relations. [§6.5.2](https://arxiv.org/pdf/2612.46224v1#page=99)

How often did a model actually choose the right object? The 35.5% leaves that question open. A wrong selection wipes out the score. A correct one lets later manipulation errors affect it. Even the presence of a second candidate changes the scene compared with a paraphrase. To estimate selection accuracy we would need the first-stage decisions. A separate experiment shows the value of those counts.

### Where did 100 attempts to stack two blocks go?

Gen9 asks the robot to stack red on blue, a task absent from post-training. The ten models approached either block in 92 of 100 trials and the specified red block in 67. Only nine of those 67 approaches led to a grasp. Eight grasps led to a transfer. None ended in a correct stack. Mean PSR was 17.7%, while all ten models tied at zero SR. [Tables 59–60](https://arxiv.org/pdf/2612.46224v1#page=101)

{% assign gen9 = page.figures[2] %}{% include paper-figure.html figure=gen9 lang="en" %}

FastWAM repeatedly closed above the red block in episode 6. GalaxeaVLA G0.5 lifted the block in episode 7 but missed the alignment needed to stack it. Both chose the right color. For the second model, examining the approach alone would miss the decisive error. A complementary experiment in [PhaseDiag restores an expert’s pre-grasp state](/paper/p/2612.08042/) and tests whether a policy can finish from there. REAL follows the states the policy actually reaches. [Figs. 30–31](https://arxiv.org/pdf/2612.46224v1#page=102)

### What does an equal score buy?

On the separate Franka button test, GPT and DeepSeek both earned 66.67% progress. GPT completed one of five attempts and DeepSeek completed none. The distinction between averaging stages and counting completed runs also motivates [an analysis of how battery placements cluster within PhAIL episodes](/paper/p/2612.41997/). The fifteen possible stage credits here come from just five physical attempts per model. [Table 94](https://arxiv.org/pdf/2612.46224v1#page=155)

REAL-MR also produces ties through aggregation. It averages tasks under each indicator and then averages children at each higher level. The overall score gives equal weight to Foundational Intelligence, Adaptive Learning, and Safety and Reliability. The last domain measures response to a goal change in this round. Practical Applicability stays separate. Cosmos3-Nano and GalaxeaVLA G0.5 both score 65.53 overall, yet their practical scores are 19.14 and 76.58. [Fig. 27](https://arxiv.org/pdf/2612.46224v1#page=90) · [Eq. 33](https://arxiv.org/pdf/2612.46224v1#page=93) · [Tables 54–56](https://arxiv.org/pdf/2612.46224v1#page=98)

Their server inference times were 1,215.04 and 334.90 milliseconds per step, excluding the first two steps and network delay. Chapter 9 starts a different clock at observation receipt and stops it at command submission, including image inspection and retries. Across all four Franka tasks, twenty attempts per model, GPT took 16.06 seconds per decision on average. A low-level control step took about 0.11 seconds. The two clocks would give very different estimates of how long the gripper waits for a correction. [§6.2.2](https://arxiv.org/pdf/2612.46224v1#page=94) · [Timing](https://arxiv.org/pdf/2612.46224v1#page=142) · [Table 95](https://arxiv.org/pdf/2612.46224v1#page=156)

### Would the same press count in simulation?

Chapter 8 compares five models on five bimanual tasks. RoboTwin uses two ARX5 arms and physical AgileX Aloha uses two Piper arms. Both receive overhead and wrist RGB views and share a 14-dimensional joint and gripper interface. The authors match instructions, stages and initial placement rules. They train separate checkpoints per environment using 50 scripted demonstrations per task in simulation and 100 teleoperated ones on hardware. Evaluation uses 50 and 25 trials per task and model respectively. [§§8.4.1–8.4.5](https://arxiv.org/pdf/2612.46224v1#page=125)

{% assign ranks = page.figures[3] %}{% include paper-figure.html figure=ranks lang="en" %}

Averaging SR over tasks gives a Pearson correlation of 0.94 across five models, with hardware scores lower by 20.2 percentage points on average. Within individual tasks, six of nine model pairs less than five points apart in simulation switched order on hardware, excluding ties in either environment. [Raiden compares the same policies on physical YAM arms and calibrated twins](/paper/p/2612.36361/), holding a different part of the experiment fixed. [Table 79](https://arxiv.org/pdf/2612.46224v1#page=127) · [Fig. 43](https://arxiv.org/pdf/2612.46224v1#page=128)

On bell pressing, simulation checks contact in a zone above the bell without checking downward pressure. The real gripper has to press the center hard enough to ring it. Mean SR drops from 85.6% to 55.2%. Training data, dynamics and the definition of a press all changed, so the 30.4-point gap cannot tell us how much improving contact physics alone would recover. [Fig. 45 and §8.5.4](https://arxiv.org/pdf/2612.46224v1#page=130) · [§8.6](https://arxiv.org/pdf/2612.46224v1#page=131)

### Which records can a reader inspect?

Section 6.3.1 reports 4,600 demonstrations. I counted 4,100 episode Parquet paths in the linked REAL-MR revision and 8,782 in REAL-MS as of December 31, 2026. The RLBench subset alone has 400 episodes with two camera streams each. A video count can therefore exceed an episode count. The file lists establish what those snapshots expose, leaving the difference from the reported training inventory unresolved. [§6.3.1](https://arxiv.org/pdf/2612.46224v1#page=94) · [REAL-MR files](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/tree/8b27e1ab286e83bd89ea206dea5f07690dc02260) · [REAL-MS files](https://huggingface.co/datasets/RealPhysicalAI/REAL-MS/tree/a16003ee48c2a227fb720a6aa5a46c6c9ab6010c) · [RLBench metadata](https://huggingface.co/datasets/RealPhysicalAI/REAL-MS/blob/a16003ee48c2a227fb720a6aa5a46c6c9ab6010c/REAL-MS-RLBench/meta/info.json)

## Further Analysis

The most useful part of REAL for a button task is the instruction to name the observable event before choosing a score. Keeping selection, depression and withdrawal as separate judgments makes it possible to inspect a failed attempt at the right instant.

**Limitation (authors).** Task coverage and difficulty vary across capabilities, which matters when the hierarchy assigns domains equal weight. [§6.6](https://arxiv.org/pdf/2612.46224v1#page=107)

**Proposed check.** Rescore the same two-light recordings for first target, visible depression and withdrawal, then compare the fraction choosing correctly with the fraction completing the press among those correct choices.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 버튼 누르기에 실패했다는 기록만 보면 엉뚱한 버튼을 골랐는지, 접촉을 못 했는지, 잘 누르고도 손을 떼지 못했는지 알기 어렵다.
- **기여.** BAAI REAL은 추론과 영상 예측, simulation과 실물 조작에 걸쳐 각 능력을 어떤 과제로 확인할지 정한다.
- **Novelty.** 먼저 일어나야 하는 사건과 관측하면 점수를 줄 사건을 정하고, 그 판정이 어떤 능력의 점수로 들어가는지 연결한다.
- **검증.** REAL-MR 모델 10종이 익숙한 세 과제에서 얻은 평균 진척도는 79.8%였다. 지시를 바꿔 말하면 73.1%, 상대 위치로 목표를 골라야 하면 35.5%였다.
- **한계.** 이번 실물 평가에서 안전성과 신뢰성을 대표하는 지표는 도중에 목표가 바뀌었을 때의 대응 한 가지다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 버튼이 눌린 순간 멈춰도 될까?

위 그림의 둘째 줄에서 마지막 사진을 가려 보자. 닫힌 손가락이 버튼에 닿았고 버튼이 아래로 눌린 것도 보인다. 로봇이 여기서 멈추면 몇 점일까? 논문 9장의 Franka 실험이라면 여기까지 한 일에 3분의 2를 주고도 이 시도를 실패로 기록할 수 있다. 가렸던 사진을 열면 남은 동작이 보인다. 버튼과 gripper 사이에 틈이 생길 때까지 손을 들어야 한다. [Fig. 53](https://arxiv.org/pdf/2612.46224v1#page=147) · [Table 87](https://arxiv.org/pdf/2612.46224v1#page=148)

저자들은 이 제어 방식을 **Direct-as-Policy**라고 부른다. 다음 동작의 목표를 multimodal language model이 직접 정한다. 평가자는 매번 7축 Franka Research 3를 정해진 시작 자세로 돌려놓고 물체를 배치한다. 과제당 다섯 가지 배치를 쓰는데, 첫 모델을 시험할 때 쓴 배치를 나머지 두 모델에서도 재현한다. GPT-6 Astra, DeepSeek-V4.1-Flash-1017, Kimi K3.1 Pro에 주는 과제 설명과 단계별 목표, 완료 조건은 같다. [§9.2.2](https://arxiv.org/pdf/2612.46224v1#page=146)

모델은 정면과 측면, 손목에서 찍은 RGB 영상에 관절 측정값과 현재 end-effector pose를 함께 받는다. 로봇 베이스를 기준으로 어디에 어떤 자세로 손을 뻗을지 정하고 Robotiq 2F-85 gripper에 보낼 명령도 낸다. 실행기는 제안된 움직임이 제약을 지키는지 확인한다. 거부하면 모델은 그 피드백을 보고 명령을 고칠 수 있다. 통과하면 제어기가 최신 관절값을 읽고 damped least-squares 방식으로 inverse kinematics를 풀어 목표 자세에 맞는 관절 움직임을 구한다. 명령 한 번에 저수준 제어를 한 번에서 다섯 번까지 수행한다. [§9.2.1](https://arxiv.org/pdf/2612.46224v1#page=141) · [제어 단계](https://arxiv.org/pdf/2612.46224v1#page=142)

동작이 끝나면 모델은 새 영상과 측정 상태, 방금 내린 명령의 실행 결과를 보고 다음 목표를 정한다. 실제로 버튼이 움직였는지도 이때 다시 볼 수 있다. 평가자는 세 방향의 영상과 실행 기록을 함께 보며 닫힌 손가락을 버튼 위에 정렬했는지, 버튼이 눈에 띄게 눌렸는지, 누른 뒤 손을 뗐는지 확인한다. 항목마다 3분의 1점이다. 한도는 action 호출 500회 또는 3시간이다. 목표를 달성했거나 더 진행하기 어렵거나 중단할 사유가 있으면 평가자가 일찍 끝낼 수 있다. [Franka 평가 절차](https://arxiv.org/pdf/2612.46224v1#page=146)

Kimi는 다섯 번 중 두 번 정렬에 실패했고, 나머지 세 번은 버튼을 누른 뒤 손을 떼지 못했다. 세 번에 걸쳐 각각 두 단계를 통과하고 두 번은 한 단계도 통과하지 못한 셈이다. 다섯 번의 시도에서 받을 수 있는 15개 항목 중 6개를 얻었으므로 **progress success rate(PSR)**는 40%다. **Success rate(SR)**는 동작을 끝까지 마친 횟수를 세므로 0/5다. 어디를 고칠지 찾는다면 세 영상은 버튼에 닿은 다음부터 돌려 보는 편이 좋다. [Table 94와 사례 분석](https://arxiv.org/pdf/2612.46224v1#page=155)

### 실제로 확인하고 싶은 능력을 과제로 옮기는 법

REAL은 로봇을 쓸 곳에서 어떤 능력이 필요한지를 먼저 묻는다. 전체 체계에는 5개 영역, 14개 차원, 55개 능력 항목, 158개 지표가 있다. 예를 들어 기초 지능 영역에서 세계를 이해하는 능력을 평가하려면 물체를 이해하는지 확인할 필요가 있다. 그중 시각적 속성을 구분하는지 보려면 색으로 물체를 지목하고 팔이 어느 쪽으로 움직이는지 관찰할 수 있다. 과제 설계자는 초기 상태와 물체, 지시문, 성공 조건, 채점 방식을 정한다. 두 명이 독립적으로 검토한 뒤 소규모 pilot에서 기준이 제대로 작동하는지 확인한다. [Tables 2–3](https://arxiv.org/pdf/2612.46224v1#page=24) · [§2.5](https://arxiv.org/pdf/2612.46224v1#page=28)

저자들이 네 benchmark에서 평가한 모델은 중복을 빼면 59개다. REAL-ER에서는 32개 모델에 같은 문항 13,262개를 주고 답을 채점한다. REAL-WM에서는 첫 프레임과 모델마다 받을 수 있는 조건을 넣어 만든 영상을 평가한다. 여기 참가한 18개 모델은 모두 환경이나 조건이 바뀌었을 때 적응하는 능력인 Adaptive Learning에서 가장 낮은 점수를 받았다. 이 두 평가는 팔을 움직이지 않고도 다음에 어떤 일이 벌어질지 예상하는 능력을 살필 수 있다. [§3.3](https://arxiv.org/pdf/2612.46224v1#page=31) · [§4](https://arxiv.org/pdf/2612.46224v1#page=46) · [Table 22](https://arxiv.org/pdf/2612.46224v1#page=53)

조작을 다루는 두 benchmark에서는 방금 내린 명령이 다음 관측에 영향을 준다. REAL-MS는 안전 관련 시험 45개를 포함해 simulation 과제 98개에서 총 5만 episode를 실행했다. REAL-MR은 vision-language-action model(VLA) 6종과 world action model(WAM) 4종을 실물에서 시험했다. 앞에서 Franka를 움직였던 언어 모델 세 종류는 별도의 실험에 참가했다. 같은 이름의 과제가 등장할수록 양쪽 채점표를 먼저 펼쳐 볼 필요가 있다. [Table 25](https://arxiv.org/pdf/2612.46224v1#page=64) · [§5.4.2](https://arxiv.org/pdf/2612.46224v1#page=71) · [Table 53](https://arxiv.org/pdf/2612.46224v1#page=97)

{% assign mr_protocol = page.figures[1] %}{% include paper-figure.html figure=mr_protocol lang="ko" %}

### 표시등이 하나 더 생기면 첫 동작부터 달라진다

REAL-MR의 학습 과제 A2에서는 Franka가 버튼을 눌러 불을 켠다. 공개된 A2 시연 묶음 두 개에는 각각 시연 50개가 있다. 정면과 측면, 손목에서 초당 30프레임으로 찍은 영상과 함께 7개 관절과 gripper에 대응하는 값 8개를 state와 action에 각각 기록한다. 이 구성은 학습용 시연에서 확인할 수 있다. 저자들은 평가에 쓴 정확한 물체 배치와 같은 세부 조건은 공개하지 않았다. [Table 51](https://arxiv.org/pdf/2612.46224v1#page=95) · [A2 묶음 1](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/blob/8b27e1ab286e83bd89ea206dea5f07690dc02260/franka/A2-franka2-press-1/meta/info.json) · [A2 묶음 2](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/blob/8b27e1ab286e83bd89ea206dea5f07690dc02260/franka/A2-franka2-press-2/meta/info.json)

각 모델은 공식 학습 절차에 따라 post-training을 거친다. 평가할 때는 관리 프로그램이 지시문과 영상, 로봇 상태를 policy 서버로 보낸다. 모델에서 돌아온 action은 adapter를 거쳐 Franka Research 3, AgileX Aloha, Galbot G1에 맞는 명령으로 전달된다. 평가 과제 50개 각각에 대해 모델 10종이 같은 순서로 초기 배치 10개를 경험한다. 학습 과제 그대로 시험하는 23개, 조건을 바꾼 24개, post-training에 없던 새 과제 3개로 나뉜다. [§6.2](https://arxiv.org/pdf/2612.46224v1#page=91) · [§6.3.2](https://arxiv.org/pdf/2612.46224v1#page=96)

이제 학습 때 본 표시등 두 개를 놓고 흰색을 누르라고 해 보자. 변형 과제 W5에서는 흰색 쪽으로 팔을 움직이면 첫 단계 점수가 생긴다. 다른 표시등을 골랐다면 이후에 아무리 정확하게 누르더라도 이 시도의 진척도는 0이다. REAL-MR에서는 처음부터 연속으로 통과한 단계의 가중치를 더하고, 처음 실패한 단계부터는 점수를 주지 않는다. 이렇게 구한 값을 episode 전체에 걸쳐 평균한다. W5의 세부 가중치가 공개되지 않았으니 앞서 본 9장의 3분의 1을 그대로 넣어 계산할 수는 없다. [Eq. 28](https://arxiv.org/pdf/2612.46224v1#page=92) · [W5 채점 방법](https://arxiv.org/pdf/2612.46224v1#page=99)

## 벤치마크에서 드러난 차이

### 말을 바꾼 것만으로 얼마나 어려워질까?

Table 57에서 출발점으로 삼은 과제는 세 개다. Franka가 봉제 인형을 바구니에 넣거나 표시등을 누르고, AgileX Aloha가 수건을 갠다. 아래 한 행은 과제 세 개를 모델 10종이 각각 10번씩 실행한 결과다. 행마다 300번의 시도가 있고 각 시도 안에서 부분 점수를 매긴다. [Tables 51–52](https://arxiv.org/pdf/2612.46224v1#page=95) · [Table 57](https://arxiv.org/pdf/2612.46224v1#page=99)

| REAL-MR 과제 | 로봇 입장에서 달라지는 조건 | 평균 PSR | 원래 과제 대비 하락 폭 |
| --- | --- | ---: | ---: |
| A1, A2, A7 | 익숙한 지시와 과제 | 79.8% | — |
| W1–W3 | 목표와 배치를 유지하고 표현만 변경 | 73.1% | 6.7%p |
| W4–W6 | 익숙한 물체 둘 중 크기나 색으로 선택 | 46.9% | 32.9%p |
| W7–W9 | 익숙한 물체 둘 중 상대 위치로 선택 | 35.5% | 44.3%p |

표현만 바꾸면 평균 진척도가 6.7%p 낮아졌고 상대 위치로 목표를 고르게 하면 44.3%p 낮아졌다. 논문에 적힌 55.5%는 후자의 차이를 원래 값 79.8로 나눈 상대 감소율이다. 두 가지 선택 조건에서 모델 10종 모두 원래 과제보다 낮은 점수를 받았다. 다만 어느 단서가 더 어려운지는 모델에 따라 달랐다. Cosmos3-Nano는 시각적 속성을 줄 때 45.0%, 위치 관계를 줄 때 65.0%를 얻었다. [§6.5.2](https://arxiv.org/pdf/2612.46224v1#page=99)

그러면 목표를 제대로 고른 횟수는 몇 번이었을까? 35.5%만 가지고는 답하기 어렵다. 잘못 고르면 그 즉시 받을 수 있는 점수가 사라진다. 제대로 고른 경우에도 이후 조작에서 실수하면 점수가 깎인다. 지시만 바꿔 말할 때와 비교하면 후보 물체가 하나 더 생겨 눈에 들어오는 장면도 달라진다. 목표 선택 정확도를 알려면 첫 단계 판정을 따로 세야 한다. 논문에서 이 횟수를 실제로 공개한 다른 과제를 보면 그 이유를 알 수 있다.

### 블록 쌓기 100번 중 어디까지 갔을까?

Gen9는 빨간 블록을 파란 블록 위에 쌓는 과제로 post-training에는 없었다. 모델 10종이 시도한 100번 중 어느 쪽이든 블록에 접근한 경우가 92번, 지시한 빨간 블록에 접근한 경우가 67번이다. 그 67번 중 블록을 쥔 경우는 9번에 그쳤다. 그중 8번은 블록을 옮겼지만 제대로 쌓은 경우는 없었다. 평균 PSR은 17.7%였고 SR을 보면 모델 열 개가 모두 0%로 동점이다. [Tables 59–60](https://arxiv.org/pdf/2612.46224v1#page=101)

{% assign gen9 = page.figures[2] %}{% include paper-figure.html figure=gen9 lang="ko" %}

FastWAM은 6번 episode에서 빨간 블록 위 허공에서 gripper를 거듭 닫았다. GalaxeaVLA G0.5는 7번 episode에서 블록을 집어 올렸지만 내려놓을 때 위치가 빗나갔다. 두 모델 모두 색은 제대로 골랐다. 두 번째 모델의 접근 동작만 살피면 정작 실패를 결정한 장면을 놓친다. [PhaseDiag에서는 전문가가 파지하기 직전의 상태를 복원](/paper/p/2612.08042/)하고 거기서부터 policy가 끝까지 갈 수 있는지 본다. REAL에서는 policy가 스스로 도달한 상태를 따라간다. [Figs. 30–31](https://arxiv.org/pdf/2612.46224v1#page=102)

### 같은 점수로 무엇을 해냈을까?

앞서 따로 본 Franka 버튼 실험에서 GPT와 DeepSeek은 PSR이 66.67%로 같았다. 다섯 번 중 GPT는 한 번 끝까지 해냈고 DeepSeek은 한 번도 해내지 못했다. 한 번의 실행에 속한 여러 단계와 완주한 실행을 구별해야 하는 이유는 [PhAIL에서 여러 건전지를 옮긴 결과가 같은 episode 안에서 얼마나 비슷해지는지 살핀 분석](/paper/p/2612.41997/)과도 통한다. 버튼 실험에서 점수를 줄 항목은 열다섯 개여도 모델마다 실제로 해 본 시도는 다섯 번이다. [Table 94](https://arxiv.org/pdf/2612.46224v1#page=155)

REAL-MR에서는 점수를 종합하면서도 동점이 나온다. 같은 지표에 속한 과제들을 먼저 평균하고, 한 단계 올라갈 때마다 바로 밑에 있는 값끼리 평균한다. 최종 점수에서 기초 지능, 적응 학습, 안전성과 신뢰성은 똑같이 3분의 1씩 반영한다. 이번 실물 평가에서 마지막 영역은 목표 변경에 대한 대응만 측정했다. 실용성을 뜻하는 Practical Applicability는 별도로 발표한다. Cosmos3-Nano와 GalaxeaVLA G0.5의 종합 점수는 65.53으로 같은데 실용성은 각각 19.14와 76.58이다. [Fig. 27](https://arxiv.org/pdf/2612.46224v1#page=90) · [Eq. 33](https://arxiv.org/pdf/2612.46224v1#page=93) · [Tables 54–56](https://arxiv.org/pdf/2612.46224v1#page=98)

두 모델의 서버 inference 시간은 한 단계당 1,215.04ms와 334.90ms였다. 첫 두 단계와 네트워크 지연은 제외한 값이다. 9장의 실험에서는 관측을 받은 순간부터 명령을 제출할 때까지 재므로 이미지 확인과 요청 재시도도 시간에 들어간다. Franka의 네 과제를 합쳐 모델당 20번 시험했을 때 GPT가 다음 동작을 정하는 데 평균 16.06초가 들었다. 저수준 제어 한 단계는 약 0.11초 걸렸다. gripper가 위치를 고칠 명령을 얼마나 기다릴지 예상할 때는 어디서부터 시간을 쟀는지가 중요하다. [§6.2.2](https://arxiv.org/pdf/2612.46224v1#page=94) · [시간 측정법](https://arxiv.org/pdf/2612.46224v1#page=142) · [Table 95](https://arxiv.org/pdf/2612.46224v1#page=156)

### Simulation에서도 이 정도면 벨을 눌렀다고 볼까?

8장에서는 모델 다섯 개를 양팔 과제 다섯 개에서 비교한다. RoboTwin에서는 ARX5 두 대, 실물 AgileX Aloha에서는 Piper 두 대를 쓴다. 양쪽 모두 위에서 내려다보는 RGB 영상과 양쪽 손목 영상을 입력으로 받고, 관절과 gripper를 합친 14차원 제어 인터페이스를 쓴다. 지시와 단계, 초기 배치 규칙을 맞췄다. 대신 과제마다 simulation에서 스크립트로 만든 시연 50개와 실물에서 원격 조작으로 수집한 시연 100개를 써서 환경별로 checkpoint를 따로 학습했다. 평가 횟수도 모델과 과제 한 쌍당 각각 50회와 25회다. [§§8.4.1–8.4.5](https://arxiv.org/pdf/2612.46224v1#page=125)

{% assign ranks = page.figures[3] %}{% include paper-figure.html figure=ranks lang="ko" %}

모델별로 다섯 과제의 SR을 평균하면 두 환경에서 얻은 다섯 쌍의 값 사이에 Pearson 상관계수 0.94가 나온다. 실물 점수는 평균 20.2%p 낮았다. 한 과제 안에서 비교하면 simulation에서 차이가 5%p 미만이던 모델 쌍 아홉 개 중 여섯 개는 실물에서 순서가 뒤집혔다. 어느 쪽에서든 동점인 쌍은 뺀 결과다. [Raiden의 실물 YAM 양팔과 보정한 digital twin 비교](/paper/p/2612.36361/)에서는 두 환경에 같은 policy를 쓴다. 여기서 환경마다 따로 학습한 것과 대비된다. [Table 79](https://arxiv.org/pdf/2612.46224v1#page=127) · [Fig. 43](https://arxiv.org/pdf/2612.46224v1#page=128)

벨 누르기를 보자. Simulation에서는 벨 위에 정한 범위 안에서 접촉했는지를 확인하고 아래로 누르는 압력은 확인하지 않는다. 실물에서는 벨 중앙을 눌러 소리가 나야 한다. 평균 SR은 85.6%에서 55.2%로 떨어졌다. 학습 데이터와 물리 특성, 눌렀다는 판정 기준이 함께 바뀌었다. 이 30.4%p 가운데 접촉 물리 모델을 개선해서 되찾을 수 있는 몫은 따로 알기 어렵다. [Fig. 45와 §8.5.4](https://arxiv.org/pdf/2612.46224v1#page=130) · [§8.6](https://arxiv.org/pdf/2612.46224v1#page=131)

### 공개 파일로 어디까지 확인할 수 있을까?

논문 §6.3.1에서는 실물 시연 4,600개를 보고했다. 필자가 2026년 12월 31일에 아래 두 공개본에서 episode 단위 Parquet 파일 경로를 세니 REAL-MR은 4,100개, REAL-MS는 8,782개였다. RLBench 부분만 해도 episode 400개에 카메라 영상이 두 개씩 대응한다. 영상 수가 episode 수보다 많아질 수 있는 이유다. 각 공개본의 파일 목록은 확인할 수 있지만 논문에 적힌 학습용 시연 수와 차이가 나는 까닭은 이 목록만으로 밝히기 어렵다. [§6.3.1](https://arxiv.org/pdf/2612.46224v1#page=94) · [REAL-MR 파일](https://huggingface.co/datasets/RealPhysicalAI/REAL-MR/tree/8b27e1ab286e83bd89ea206dea5f07690dc02260) · [REAL-MS 파일](https://huggingface.co/datasets/RealPhysicalAI/REAL-MS/tree/a16003ee48c2a227fb720a6aa5a46c6c9ab6010c) · [RLBench 메타데이터](https://huggingface.co/datasets/RealPhysicalAI/REAL-MS/blob/a16003ee48c2a227fb720a6aa5a46c6c9ab6010c/REAL-MS-RLBench/meta/info.json)

## 추가 분석

버튼 실험에 가져올 만한 설계는 점수를 정하기에 앞서 영상에서 확인할 사건을 명시하는 것이다. 목표 선택과 버튼이 눌리는 순간, 손을 떼는 순간을 나눠 기록하면 실패한 시도에서 어느 장면을 다시 볼지 정할 수 있다.

**한계(저자).** 능력마다 과제 수와 난도가 고르지 않아 각 영역에 같은 가중치를 주는 종합 점수를 해석할 때 주의가 필요하다. [§6.6](https://arxiv.org/pdf/2612.46224v1#page=107)

**확인 제안.** 두 표시등이 나오는 같은 영상에서 처음 고른 대상과 실제 눌림, 손을 뗐는지를 다시 채점해 목표를 맞힌 비율과 그중 누르기를 끝까지 마친 비율을 비교해 보자.
