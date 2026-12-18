---
layout: paper-brief
nav_exclude: true
section: paper
title: "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation"
description: "SEEK turns robot attempts, including failed grasps, into reusable code. With the same model, strict success on unseen RoboDojo layouts rose from 19.7% to 48%."
paper_id: "arxiv:2611.33915"
permalink: /paper/p/2611.33915/
comment_id: paper-2611.33915
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-11-25'
language: en
comments: true
authors: ["Zeyang Guan", "Qihao Zhao", "Rui Gong", "Zhang Haitian", "Yalun Dai", "Yangyu Huang", "Lingao Xiao", "Haozhe Du", "Xuehui Yu", "Ye Lu", "Jianjun Gao", "Ruoyu Wang", "Haowen Bai", "Hao Li", "Scarlett Li", "Kim-Hui Yap"]
affiliations: ["Nanyang Technological University", "Microsoft Research", "National University of Singapore"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2611.33915v1
aliases: ["SEEK", "Self-Evolving Programmatic Policy", "Persistent Action-Effect Bank", "SEPP", "PAEB"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2611.33915v1
  - label: Project and videos
    url: https://zeyangguan.github.io/SEEK-Agentic-Robot-Manipulation/
  - label: Code and evaluation logs
    url: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/tree/c35062c707634e43010462d944c7a03c7cd37d37
summary: "SEEK starts with an empty operation library and turns its own attempts, including failed grasps, into code it can use again. With the same fixed model, carrying that code and its evidence raised strict success from 19.7% to 48.0% on unseen layouts across 42 RoboDojo tasks."
summary_ko: "SEEK는 저장된 조작 절차 없이 시작해, 실패한 파지를 포함한 실행 경험에서 다음 배치에 쓸 코드를 만든다. 같은 모델로 절차와 실행 기록을 함께 넘기자 RoboDojo 42개 과제의 새 배치에서 완전 성공률이 19.7%에서 48.0%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.policy, system.rua, system.code-as-policy, agent.code-generation, agent.skill-library, agent.episodic-memory, agent.self-verification, agent.failure-recovery, agent.tool-use, trainstage.training-free]
featured_tags: [system.code-as-policy, agent.skill-library, agent.episodic-memory, bench.robodojo, armmodel.franka-panda]
conditions:
  - label: "SEEK with fixed GPT-6 Astra · ten evolution attempts on each of 42 RoboDojo tasks"
    source: "§§3.1–3.5, 4.1–4.3, Table 2 and Fig. 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, sim.isaac-sim, envframework.isaac-lab, embodiment.fixed-base-arm, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, action.cartesian-delta, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "No-carryover SEEK · identical 42 tasks, model, harness and within-episode adaptation"
    source: "§§4.1–4.3, Table 2, no-carryover row"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-layout, probe.matched-baseline, metric.task-score, metric.success-rate]
  - label: "SEEK with fixed GPT-6.2 Astra · five evolution attempts on 34 tasks outside Open"
    source: "§4.2, final block of Table 2 and Fig. 3"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.task-score, goal.compute-efficiency]
  - label: "Direct GPT-6.2 Astra · RoboProbe reference harness on the same 340 episodes"
    source: "§4.2, Table 2 and Fig. 3"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, statistics.paired-trials, metric.task-score, metric.success-rate]
  - label: "Nine RoboDojo tasks · carry action evidence, procedures, both, or neither between attempts"
    source: "§4.4, Table 4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robodojo, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, metric.task-score]
  - label: "Deposit Coin · inspect, lift, re-grasp and insert in simulation"
    source: "§4.5, Fig. 4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, task.grasping, task.regrasping, task.insertion, agent.replanning, protocol.qualitative-demo, action.gripper-command]
  - label: "SEEK with fixed Claude Opus 5.5 · three RoboDojo tasks"
    source: "§4.6, Underlying Model"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, exposure.held-out, metric.task-score]
  - label: "Real Franka Panda · SEEK with fixed GPT-6 Astra · four author-defined tabletop tasks"
    source: "§4.6 and Fig. 5, ten held-out episodes per task"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.adaptive-gripper, eefmodel.robotiq-2f-140, morphology.two-finger, modality.language, modality.proprioception, cameraview.multi-view, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, exposure.held-out, unseen.unseen-layout, task.pick-and-place, task.assembly, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
  - label: "Real Franka Panda · GPT-6 Astra acting directly on the four tabletop tasks"
    source: "§4.6, Real Robot"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armmodel.franka-panda, eefmodel.robotiq-2f-140, protocol.closed-loop-rollout, protocol.manual-rating, metric.task-score]
  - label: "Public GPT-6.2 Astra extension · paired seed-2 logs including the Open category"
    source: "Author release dated 2026-11-29, evaluation/astra-direct-seed2 and evaluation/k5-frozen-seed2"
    tags: [evalenv.simulation, bench.robodojo, release.open-code, release.evaluation-code, repro.per-trial-results, repro.seeds, repro.environment-spec, statistics.paired-trials, exposure.held-out, unseen.unseen-layout, metric.task-score, metric.success-rate]
figures:
  - image: /paper/p/2611.33915/images/seek-execution-loop.webp
    alt:
      en: "RGB and robot state enter SEPP, the executor changes the scene, and PAEB records what happened before the next decision."
      ko: "RGB와 robot state를 받은 SEPP가 동작을 결정하고 실행 후 PAEB에 남은 전이가 다음 판단으로 이어지는 구조."
    caption:
      en: "The upper loop follows one observation through a command to its measured effect. Read ‘Select operation’ as the path taken once a procedure exists. With an empty library the default routine calls the model. The lower row shows what carries over to the next layout."
      ko: "위쪽은 관측에서 명령을 거쳐 실제 결과를 확인하는 순서다. 그림의 ‘Select operation’은 저장된 절차가 생긴 뒤의 경로다. 목록이 빈 첫 시도에는 기본 코드가 모델을 부른다. 아래쪽은 다음 배치로 넘기는 기록과 절차다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/html/2611.33915v1#S3.F2
  - image: /paper/p/2611.33915/images/seek-deposit-coin.webp
    alt:
      en: "Three Deposit Coin attempts show a failed center pinch, a corrected grasp check, and a rim re-grasp followed by insertion."
      ko: "Deposit Coin에서 중앙 파지 실패, grasp check 수정, 가장자리 재파지 후 삽입으로 이어지는 세 시도."
    caption:
      en: "Read panels a–c in order. The 89 mm lift supplies evidence for where to grasp. The later empty test lift calls that procedure again. The bars compare attempts 1 and 5."
      ko: "a–c를 차례로 읽으면 89 mm 들어 올린 관측이 파지 위치의 근거가 되고, 다음 배치의 빈 test lift가 그 절차를 다시 부르는 과정을 볼 수 있다. 막대는 1회차와 5회차를 비교한다."
    locator: "Fig. 4 · PDF p. 13"
    source: https://arxiv.org/html/2611.33915v1#S4.F4
  - image: /paper/p/2611.33915/images/seek-franka-tasks.webp
    alt:
      en: "A single Franka arm with front and wrist cameras next to layouts for the tray, tower, sorting and square tasks."
      ko: "전방·손목 카메라를 단 Franka 단팔과 트레이 옮기기, 탑 쌓기, 분류, 사각형 만들기 과제의 배치."
    caption:
      en: "The wrist and fixed front cameras supply RGB for the physical arm. The four panels are the authors’ tabletop evaluation, with a separate progress rule for each task."
      ko: "손목과 고정 전방 카메라의 RGB가 실물 팔의 입력이다. 오른쪽 네 장은 과제마다 별도의 진척도 기준으로 채점한 저자들의 tabletop 평가다."
    locator: "Fig. 5 · PDF p. 14"
    source: https://arxiv.org/html/2611.33915v1#S4.F5
---

## At a Glance

- **Problem.** A robot may discover a workable grasp during one attempt and repeat the failed grasp on the next. Replaying the successful motion also breaks when the object moves.
- **Contribution.** SEEK keeps executable procedures and the measured effects of earlier actions. A fixed multimodal model can use either when the same task starts in a new layout.
- **Novelty.** The first attempt starts with an empty operation library. The model can write a procedure during an attempt or in the review afterward. Once saved, the procedure reads the new scene and can act without another model call.
- **Evidence.** With GPT-6 Astra, ten attempts per RoboDojo task raised strict success from 19.7% to 48.0% on unseen layouts. Both versions of SEEK could adapt during each of the 50 evaluation episodes per task.
- **Limitation.** Each task has its own memory. The authors tested new layouts of those tasks and four tabletop tasks on one physical arm. Transfer of an acquired procedure to a different task remains open.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Suppose the task is to put a coin in a piggy bank. The robot closes its fingers, lifts its gripper, and sees the coin still on the table. The command says it tried a grasp. The next image shows the grasp failed. SEEK keeps that before-and-after evidence in its **Persistent Action-Effect Bank (PAEB)**. Its **Self-Evolving Programmatic Policy (SEPP)** holds the code that acts on what the robot sees. At the start of a new task, neither contains anything learned on that task. [Method, §§3.1–3.4][method]

### The first move with an empty library

The authors call the starting point **K₀**. There is no task-specific main program, named operation or execution record yet. What the robot already has is a fixed multimodal model, perception tools, a motion executor and a short delegation routine called `DEFAULT_PROGRAM`. With no action waiting, that routine asks the model for help. The model receives the instruction, camera views and robot state and can propose a motion or a short sequence. The executor checks a candidate and sends one step. A proposal such as moving the gripper toward the visible coin is an **action candidate** for this scene. This is how the first move can happen before a reusable grasp exists. [Initial memory][empty-memory] · [Delegation routine][delegate]

In RoboDojo, the inputs are three 640 × 480 RGB images (head and both wrists), camera calibration, end-effector poses and gripper openings. The model can mark a box around the coin in one view. SAM3 segments it and tracks it in later frames. If tracking breaks, the system looks for the saved crop, checks the match with optical flow and segments it again. A procedure can request a 3D point from two or three calibrated views, or from one camera ray and a supplied plane height. An invalid estimate stays missing. [§3.3][sepp] · [Released interface][code-method]

Each command has 14 numbers. For each arm it specifies three world-frame translation increments in metres, three rotation-vector components in radians and one absolute gripper target. The shared simulator configuration limits a step to 0.03 m and 0.15 rad and allows 5 to 25 candidate actions per response, depending on the task’s step budget. The robot takes a fresh observation before dispatching each step and can interrupt a sequence. PAEB links the observation before the move, the command actually sent and the observation afterward to the attempt and the procedure that produced it. Even a coin that stayed put leaves evidence the model can retrieve by record ID or by searching past attempts. [§3.4][paeb] · [Released interface and defaults][code-method]

### Who writes an operation, and who calls it?

An **operation** is a named piece of executable code. For example, “move toward this point” can be used once as a numerical action candidate. “Find the rim in the current image, approach it and test the lift” is a procedure that can compute different motions when the coin has moved. In the released implementation, the model gives the operation a name, restricted Python source, a description and a list of supporting record IDs. Its `decide(ctx, state)` function reads the current measurements and the operation’s local state to choose the next step. [§3.3][sepp] · [Operation interface][operation-form]

**During an attempt**, the fixed model can supply a new operation or edit one whenever it is called, including on the first call. Later calls can come from a procedure asking for help or from a progress monitor detecting a stall, oscillation or weak response. In one reply, the model can propose the next actions and write code to use on later decisions. The runtime compiles the code, checks any cited records and checks motion candidates against the limits. Accepted code gets a version. If the main program changed, the runtime asks the new program to decide on the same observation. [§3.3][sepp] · [Online revision][online-update]

**Once an operation is installed**, the main program tracks the task stage and can call it by name with parameters from the current scene. An operation can send a motion, call another operation or return control to the main program. The model can also select a stored operation when asked for help. Between such calls the code can, for example, follow the rim and test the lift over several fresh observations. Each of those steps goes through the executor. [§3.3][sepp] · [Calling an operation][operation-form]

**After an attempt**, success or the step limit triggers a review during the experience-gathering phase. The same model reads the outcome, executed moves, errors and versions used. It can keep, replace or revert the main program and independently add, edit or restore individual operations. A failed attempt can therefore supply a new procedure for the next one. When the scene resets, SEEK carries over the code and the evidence. It clears the old object bindings, targets, candidate motions and local state, so the code must find the coin again. The model weights stay fixed throughout, with no task demonstrations or training loss. [§3.5][review] · [Review and reset in the implementation][post-review]

### Deposit Coin across three attempts

1. **Attempt 1 produced a procedure after the run.** A center pinch left the coin on the table. A rim pinch lifted it **89 mm**, although the episode ended in failure. During review, the model used the two outcomes to write `rim_pinch`. The operation finds the rim in the current view, approaches with an offset for the finger pad, waits for the fingers to settle and tests the grasp with a small lift. On the next layout it will compute a new approach from the visible rim. [§4.5][case] · [Fig. 4a][fig4]
2. **Attempt 3 changed the grasp check during execution.** The fingers settled to less than **0.001 mm** of joint movement, yet the check still expected full closure. The coin itself kept the fingers apart. At **step 107**, the model retrieved evidence from attempt 1 and revised the check. Once a close command had been sent and the fingers had settled, the robot could try lifting. Whether the coin rose would decide whether to transport it. The review kept this revision. [§4.5][case] · [Fig. 4b][fig4]
3. **Attempt 5 used both procedures in a new layout.** The first closure missed. The test lift showed the coin still on the table, so the program called `rim_pinch` again. This time the coin rose with the gripper. Only then did the robot carry it to the piggy bank and insert it. Between attempts 1 and 5, steps to acquire the grasp fell from **281 to 72** and model requests from **63 to 20**. Retained operations generated **72%** of the executed steps in attempt 5. [§4.5][case] · [Fig. 4c][fig4]

{% assign coin = page.figures[1] %}{% include paper-figure.html figure=coin lang="en" %}

## Evidence

RoboDojo is a simulated manipulation benchmark. Its 0–100 task score gives partial credit for progress. Strict success requires a full-score episode. For the benchmark-wide figures, the authors average within tasks, then give each capability category equal weight. K₀, K₅ and K₁₀ denote task knowledge after zero, five and ten experience-gathering attempts. Each evaluation episode starts from a fresh copy of the designated snapshot. It can revise procedures while running, then discards its changes. One test layout therefore cannot teach the next. In the 42-task GPT-6 Astra comparison, each Generalization task uses 25 standard and 25 randomized test episodes. [§4.1][setup] · [Table 2][table2]

| Setting and sample per condition | Comparison | Measured outcome |
| --- | --- | --- |
| RoboDojo simulation, 42 tasks × 50 unseen episodes | GPT-6 Astra, xhigh. Same SEEK harness starting empty or with 10 attempts of experience per task | Score **27.0 → 54.4**. Strict success **19.7% → 48.0%** (+28.3 percentage points). Score improved on 37 of 42 tasks. [Table 2][table2] |
| RoboDojo simulation, 34 tasks excluding Open × 10 unseen episodes | GPT-6.2 Astra, xhigh. Direct RoboProbe harness versus SEEK after 5 attempts per task | Score **49.6 → 80.1**. Strict success **40.7% → 75.0%** (+34.3 points). **63.2 → 14.1** requests per episode, a reported 77.6% reduction. [Table 2][table2] · [Fig. 3][fig3] |
| RoboDojo simulation, nine analysis tasks × 50 unseen episodes | GPT-6 Astra. Carry neither memory, procedures alone, evidence alone, or both. Each carryover variant evolves with its own settings for ten attempts. | Scores in that order were **30.3, 47.5, 57.3, 70.4**. Requests were 54.4, 47.1, 47.9 and 41.5 per episode. Retained operations generated 68.4% of steps with procedures alone and 82.3% with both. [Table 4][table4] |
| RoboDojo simulation, three analysis tasks | Replace GPT-6 Astra with Claude Opus 5.5. Compare empty memory with ten attempts of experience under the same evaluation protocol. | Score **24.0 → 62.4**. Requests **35.7 → 26.0** per episode. [§4.6][physical] |
| Physical Franka Emika Panda, four author-defined tasks × 10 unseen episodes | GPT-6 Astra, xhigh. Direct control versus SEEK after 5 attempts per task | Operator-scored progress **66.9 → 83.3 out of 100**. Requests **52.2 → 34.4** per episode. The authors give no aggregate strict success rate for this comparison. [§4.6][physical] |

The 42-task comparison holds the harness fixed and tests what prior experience contributes. The 34-task comparison changes both the harness and access to that experience. Its request count covers evaluation episodes. Total time and cost would also include the five evolution attempts and their reviews. [§§4.1–4.2][main-comparison]

The physical setup uses one arm, a Robotiq 2F-140 gripper and two Intel RealSense D435 cameras, one on the wrist and one facing the arm. The policy receives RGB, camera calibration and robot state. It receives neither depth images nor a tactile or force signal. In the square task, three cubes in an aligned L earn 60 points. Four cubes must touch and form two aligned rows and columns to earn 100. This scoring rule makes the distinction between moving a cube and closing the final gap visible in the results. [Fig. 1][fig1] · [§4.6 and Fig. 5][fig5]

{% assign rig = page.figures[2] %}{% include paper-figure.html figure=rig lang="en" %}

**The authors later released the eight Open tasks for GPT-6.2 Astra.** Their November 29 logs cover 420 matched seed-2 episodes per condition. Including Open gives a five-category average of 52.3 → 80.8 in score, 44.6% → 76.2% in strict success, and 58.9 → 13.9 requests per episode. Restricting these logs to the four categories in v1 reproduces its 34-task figures to the reported precision. [Direct-agent log][direct-log] · [SEEK log][seek-log]

## Further Analysis

The nine-task ablation helps explain why SEEK keeps both the code and the observations that led to it. In the coin example, carrying evidence alone would let the model look up which grasp lifted the coin, but it would have to write the procedure again on each attempt (nine-task average 57.3 points). With procedures alone, the robot can run the old check but revisits it without the original observations (47.5). Keeping both reached 70.4, compared with 30.3 from an empty start. [Table 4][table4]

**Limitation (authors).** The perception tools and executor stay fixed, and each task accumulates a separate body of knowledge. [§5][limitations]

**Proposed check.** To test whether a grasp procedure can transfer, hold out a new task that also requires a rim grasp, give both conditions the same perception tools and time budget, and compare cold starts with transfer of the source task’s procedure and supporting records.

### Related Papers

- [How ENPIRE scores parallel trials and resets a real robot](/paper/briefs/enpire/)
- [How Code as Policies turns instructions into executable Python](/paper/p/2209.07753/)
- [How Code as DAgger simulates mistakes to collect recovery data](/paper/p/2612.10332/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇은 한 번의 시도 안에서 동전을 집는 방법을 찾아도, 다음 시도에서 같은 실패를 반복할 수 있다. 성공했던 동작을 그대로 재생하면 동전 위치가 바뀌는 순간 빗나간다.
- **기여.** SEEK는 실행할 수 있는 절차와 행동 전후의 측정값을 함께 보관한다. 같은 과제가 새 배치에서 시작되면 고정된 multimodal model과 절차가 이 지식을 다시 쓴다.
- **Novelty.** 첫 시도에는 저장된 operation이 없다. 모델이 시도 도중이나 종료 후 검토에서 절차를 코드로 작성한다. 저장된 절차는 새 장면을 읽고 모델을 다시 부르지 않고도 동작을 정할 수 있다.
- **검증.** GPT-6 Astra를 고정하고 RoboDojo 42개 과제에서 각각 10회 얻은 지식을 넘기자, 새 배치의 완전 성공률이 19.7%에서 48.0%로 올랐다. 두 조건 모두 과제당 50회 평가했고 각 시도 안에서 적응할 수 있었다.
- **한계.** 기억은 과제별로 축적했다. 저자들은 같은 과제의 새 배치와 실제 단팔의 tabletop 4과제를 시험했다. 습득한 절차가 다른 과제에서도 통하는지는 열린 문제다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

로봇에게 “동전을 저금통에 넣어라”라고 지시했다고 하자. 로봇이 손가락을 닫고 그리퍼를 올렸는데 다음 영상에도 동전이 탁자 위에 있다. 닫기 명령을 보면 무엇을 시도했는지 알 수 있고, 앞뒤 영상을 보면 파지가 빗나갔음을 알 수 있다. SEEK는 이렇게 **행동과 그 결과를 짝지은 기록**을 **Persistent Action-Effect Bank(PAEB)**에 보관한다. 현재 관측을 보고 다음 행동을 정하는 코드는 **Self-Evolving Programmatic Policy(SEPP)**에 담는다. 새 과제를 처음 시작할 때는 두 곳 모두 그 과제에서 얻은 지식이 비어 있다. [방법 §§3.1–3.4][method]

### 저장된 operation이 없을 때 첫 동작은 누가 정하나

저자들은 첫 시도의 출발점을 **K₀**라고 부른다. 아직 과제 전용 주 프로그램도, 이름이 붙은 operation도, 실행 기록도 없다. 처음부터 주어지는 것은 고정된 멀티모달 모델, 장면을 보는 도구, 동작을 보내는 실행기, 그리고 모델에 결정을 맡기는 기본 코드 `DEFAULT_PROGRAM`이다. 대기 중인 동작이 없으면 이 코드가 모델을 부른다. 모델은 언어 지시·영상·로봇 상태를 보고 동작 하나나 짧은 동작열을 제안하고, 실행기가 동작 제약을 확인해 한 번에 한 step을 보낸다. 예를 들어 ‘지금 보이는 동전 쪽으로 그리퍼를 조금 옮기기’는 이번 장면에 바로 쓸 **동작 후보(action candidate)**다. 이 후보만으로도 첫 시도를 시작할 수 있다. [초기 기억의 구성][empty-memory] · [모델을 호출하는 기본 코드][delegate]

RoboDojo에서 모델이 받는 입력은 머리와 양쪽 손목에서 찍은 640 × 480 RGB 영상 세 장, 카메라 보정값, 양팔 끝의 자세와 그리퍼의 벌어짐다. 모델이 한 영상에서 동전에 상자를 그어 지정하면 SAM3가 동전 영역을 분리하고 다음 프레임까지 추적한다. 추적이 끊기면 저장한 영상 조각을 다시 찾아 optical flow로 대응을 확인한 뒤 영역을 복구한다. 3차원 위치가 필요하면 보정된 두세 시점의 대응점을 삼각측량하거나 한 카메라의 시선과 주어진 높이의 평면이 만나는 점을 구한다. 유효한 위치를 얻지 못하면 결측으로 남긴다. [§3.3][sepp] · [공개 구현의 입력][code-method]

양팔 명령은 총 14개 수로 표현한다. 팔마다 world frame의 이동 증분 3개(m), 회전벡터 성분 3개(rad), 절대 그리퍼 목표 1개다. 공개 구현의 시뮬레이터 공통 설정에서 한 step의 상한은 0.03 m와 0.15 rad다. 한 번에 제안할 수 있는 후보는 과제의 step 예산에 따라 최대 5–25개지만, 로봇은 매 동작 전에 관측을 새로 읽고 남은 동작을 중단할 수 있다. PAEB는 동작 직전의 관측, 실제 보낸 명령, 직후 관측을 해당 시도와 절차에 연결한다. 동전이 제자리에 남은 경우도 기록 ID나 이전 시도 검색으로 다시 찾을 수 있다. [§3.4][paeb] · [공개 구현의 출력과 기본값][code-method]

### Operation은 언제 만들고 누가 선택하나

**Operation은 이름을 붙여 다시 호출할 수 있는 실행 코드다.** ‘지금 이 좌표로 움직여라’는 이번에 쓸 동작 후보다. ‘지금 영상에서 가장자리를 찾아 접근하고, 집은 다음 조금 들어 확인하라’는 동전 위치가 바뀌어도 새 동작을 계산할 수 있는 절차다. 공개 구현에서 모델은 operation의 이름, 제한된 Python으로 쓴 소스 코드, 설명, 근거로 삼은 기록 ID 목록을 제출한다. 그 안의 `decide(ctx, state)` 함수는 현재 측정값과 이 호출에서 기억한 상태를 읽고 다음 step을 정한다. [§3.3][sepp] · [Operation의 코드 형식][operation-form]

**시도 도중에는** 모델이 호출될 때 새 operation을 쓰거나 기존 코드를 고칠 수 있다. 첫 모델 호출부터 가능하다. 이후에는 실행 중인 절차가 도움을 요청하거나, 진행 감시기가 정체·진동·명령에 대한 약한 반응을 감지하면 모델이 다시 개입한다. 한 응답에 당장 보낼 동작 후보와 이후에 쓸 절차 코드를 함께 담을 수도 있다. 런타임은 코드를 컴파일하고, 인용한 기록이 실제로 있는지, 후보 동작이 허용 범위 안인지 검사한다. 통과한 코드에는 버전이 붙는다. 주 프로그램을 새로 썼다면 바로 같은 관측으로 다시 판단한다. [§3.3][sepp] · [실행 중 코드 갱신][online-update]

**저장된 operation을 고르는 일은** 과제 단계를 관리하는 주 프로그램이 맡을 수 있다. 이름으로 호출하면서 현재 장면에서 구한 값을 인자로 넘긴다. 호출된 operation은 직접 동작을 내거나 다른 operation을 부르거나 주 프로그램으로 돌아갈 수 있다. 도움 요청을 받은 모델도 저장된 operation을 지정할 수 있다. 일단 절차에 제어권을 넘기면, 가장자리에 접근하고 시험 삼아 들어 보는 여러 step을 새 관측에 맞춰 실행하는 동안 매번 모델을 부를 필요가 없다. 각 동작은 같은 실행기를 거친다. [§3.3][sepp] · [Operation 호출 규칙][operation-form]

**경험을 쌓는 시도가 끝난 뒤에도** operation을 만들 수 있다. 과제에 성공하거나 step 한도에 도달하면 같은 모델이 최종 결과, 실제 동작, 오류와 사용한 코드 버전을 검토한다. 주 프로그램을 유지·교체하거나 이전 버전으로 되돌릴 수 있고, 이 결정과 별개로 개별 operation을 추가·수정·복원할 수 있다. 과제 전체를 실패한 시도에서도 다음에 쓸 절차가 나오는 이유다. 다음 배치로 넘기는 것은 코드와 그 근거다. 물체를 찾은 위치, 목표, 남은 동작 후보와 지역 상태는 비우므로 절차가 새 영상에서 동전을 다시 찾아야 한다. 이 과정에서 모델 가중치는 고정되며 과제 시연이나 별도 학습 loss는 쓰지 않는다. [§3.5][review] · [종료 후 검토와 초기화][post-review]

### 동전 넣기에서 절차가 생기고 쓰인 세 시도

1. **1회차가 끝난 뒤, 어디를 집을지 코드로 남겼다.** 동전 중앙을 집었을 때는 동전이 탁자에 남았고, 가장자리를 집었을 때는 **89 mm** 들렸다. 저금통에 넣는 과제 자체는 실패했다. 종료 후 모델은 두 결과를 대조해 `rim_pinch`를 작성했다. 이 코드는 현재 영상에서 가장자리를 찾고, 손가락 패드가 걸리도록 접근 위치를 조금 옮겨 집은 뒤, 손가락이 안정되면 조금 들어 파지를 확인한다. 다음에 동전이 다른 곳에 놓여도 그때 보이는 가장자리에서 접근 위치를 다시 계산한다. [§4.5][case] · [그림 4a][fig4]
2. **3회차 도중, 제대로 집었는지 판단하는 조건을 고쳤다.** 손가락 관절의 움직임은 **0.001 mm 미만**으로 줄었는데 코드가 계속 ‘완전히 닫힘’을 기다렸다. 손가락 사이에 낀 동전 때문에 충족할 수 없는 조건이었다. **107번째 step**에서 모델은 1회차 기록을 찾아 판정을 바꿨다. 이제 닫기 명령을 보냈고 손가락이 안정됐으면 시험 삼아 들어 본다. 운반해도 되는지는 실제로 동전이 따라 올라오는지 보고 결정한다. 이 수정은 시도가 끝난 뒤에도 보관됐다. [§4.5][case] · [그림 4b][fig4]
3. **5회차에는 새 배치에서 두 절차를 함께 썼다.** 첫 파지는 빗나갔다. 그리퍼를 조금 올려도 동전이 탁자에 남자 프로그램은 `rim_pinch`를 다시 불렀다. 이번에는 동전도 함께 올라왔다. 이를 확인한 뒤에야 동전을 운반해 저금통에 넣었다. 1회차와 5회차를 비교하면 파지까지 **281 → 72 step**, 모델 호출은 **63 → 20회**였고, 5회차 실행 step의 **72%**는 보관된 operation이 생성했다. [§4.5][case] · [그림 4c][fig4]

{% assign coin = page.figures[1] %}{% include paper-figure.html figure=coin lang="ko" %}

## 검증 결과

RoboDojo는 로봇 조작을 시뮬레이션에서 평가하는 벤치마크다. Task score는 부분 진행을 인정하는 0–100점이고, strict success는 만점에 도달한 episode만 센다. 전체 수치는 먼저 과제별로 집계한 뒤 각 평가 범주에 같은 가중치를 주어 평균한다. K₀·K₅·K₁₀은 각각 경험을 0·5·10회 쌓은 시점의 과제 지식이다. 평가할 때는 배치마다 지정된 시점의 사본으로 시작한다. 평가 도중 고친 절차는 그 배치에서 쓸 수 있지만 종료 시 폐기하므로 다음 평가 배치로 넘어가지 않는다. GPT-6 Astra로 비교한 42개 과제 중 Generalization 범주는 과제당 standard 25회와 randomized 25회를 사용했다. [§4.1][setup] · [Table 2][table2]

| 환경과 조건당 평가 규모 | 비교 조건 | 측정 결과 |
| --- | --- | --- |
| RoboDojo simulation, 42과제 × 미지 배치 50회 | GPT-6 Astra, xhigh. 같은 SEEK를 빈 기억에서 시작하거나 과제별 10회의 경험을 주고 시작 | Score **27.0 → 54.4**. Strict success **19.7% → 48.0%**(+28.3%p). 42개 중 37개 과제에서 점수가 올랐다. [Table 2][table2] |
| RoboDojo simulation, Open 제외 34과제 × 미지 배치 10회 | GPT-6.2 Astra, xhigh. RoboProbe harness의 직접 제어와 과제별 5회를 경험한 SEEK | Score **49.6 → 80.1**. Strict success **40.7% → 75.0%**(+34.3%p). Episode당 호출 **63.2 → 14.1회**, 저자 보고 77.6% 감소. [Table 2][table2] · [Fig. 3][fig3] |
| RoboDojo simulation, 분석용 9과제 × 미지 배치 50회 | GPT-6 Astra. 다음 시도에 둘 다 넘기지 않음, 절차만, 근거만, 둘 다 넘김. 기억을 넘기는 각 조건은 자체 설정으로 10회 경험을 쌓았다. | 순서대로 **30.3, 47.5, 57.3, 70.4점**. Episode당 호출 54.4, 47.1, 47.9, 41.5회. 보관된 operation이 생성한 step은 절차만 넘기면 68.4%, 둘 다 넘기면 82.3%였다. [Table 4][table4] |
| RoboDojo simulation, 분석용 3과제 | GPT-6 Astra를 Claude Opus 5.5로 교체. 같은 평가 절차에서 빈 기억과 10회 누적을 비교 | Score **24.0 → 62.4**. Episode당 호출 **35.7 → 26.0회**. [§4.6][physical] |
| 실물 Franka Emika Panda, 저자 자체 4과제 × 미지 배치 10회 | GPT-6 Astra, xhigh. 직접 제어와 과제별 5회 경험을 쌓은 SEEK | 운영자가 채점한 평균 진척도 **66.9 → 83.3점**(100점 만점). Episode당 호출 **52.2 → 34.4회**. 실물 전체의 strict success rate 수치는 보고되지 않았다. [§4.6][physical] |

42과제 비교에서는 같은 harness를 사용해 과거 경험을 넘기는 효과를 측정했다. 34과제 비교에서는 harness와 사전 경험이 함께 바뀐다. 이때 호출 횟수는 평가 episode에서 센 값이다. 전체 시간과 비용을 계산하려면 먼저 수행한 5회의 시도와 review도 포함해야 한다. [§§4.1–4.2][main-comparison]

실물은 Franka 단팔과 Robotiq 2F-140 그리퍼를 사용한다. 손목과 로봇을 마주 보는 위치에 Intel RealSense D435를 한 대씩 두고, policy에는 RGB와 보정값·로봇 상태를 전달한다. Depth 영상과 tactile·force 신호는 policy 입력에 쓰지 않았다. 네모 만들기에서는 세 큐브가 정렬된 L자를 이루면 60점이다. 네 큐브가 서로 닿아 두 줄·두 열로 가지런히 놓여야 100점이다. 큐브를 옮기는 동작과 마지막 틈까지 메우는 동작이 이 기준에서 서로 다른 점수를 받는다. [Fig. 1][fig1] · [§4.6과 Fig. 5][fig5]

{% assign rig = page.figures[2] %}{% include paper-figure.html figure=rig lang="ko" %}

**저자들은 이후 GPT-6.2 Astra의 Open 8과제 로그도 공개했다.** 11월 29일 자료에는 같은 seed-2 배치에서 실행한 조건별 420개 episode가 있다. Open을 포함한 5개 범주 평균은 score 52.3 → 80.8, strict success 44.6% → 76.2%, episode당 호출 58.9 → 13.9회다. 이 로그에서 v1의 네 범주만 골라 다시 집계하면 원문에 표시된 자릿수에서 34과제 결과가 일치한다. [직접 제어 로그][direct-log] · [SEEK 로그][seek-log]

## 추가 분석

9개 과제에서 기억을 하나씩 빼 본 실험은 왜 코드와 관측을 함께 보관하는지 보여준다. 동전 사례로 보면, 근거만 넘겼을 때는 어느 파지에서 동전이 들렸는지 찾을 수 있어도 시도마다 절차를 다시 써야 한다(9과제 평균 57.3점). 절차만 넘기면 기존 판정은 곧바로 실행할 수 있지만 조건을 고칠 때 당시 관측을 다시 볼 수 없다(47.5점). 둘 다 넘기면 70.4점, 빈 기억에서 시작하면 30.3점이었다. [Table 4][table4]

**한계(저자).** 지각 도구와 실행기는 고정되어 있고 과제마다 별개의 기억을 축적한다. [§5][limitations]

**확인 제안.** 가장자리를 집어야 하는 다른 과제 하나를 따로 남겨두고, 같은 지각 도구와 시간 예산에서 빈 기억으로 시작한 조건과 원래 과제의 파지 절차·근거를 넘긴 조건을 비교하면 절차의 과제 간 전이를 확인할 수 있다.

[method]: https://arxiv.org/html/2611.33915v1#S3
[sepp]: https://arxiv.org/html/2611.33915v1#S3.SS3
[paeb]: https://arxiv.org/html/2611.33915v1#S3.SS4
[review]: https://arxiv.org/html/2611.33915v1#S3.SS5
[case]: https://arxiv.org/html/2611.33915v1#S4.SS5
[setup]: https://arxiv.org/html/2611.33915v1#S4.SS1
[main-comparison]: https://arxiv.org/html/2611.33915v1#S4.SS2
[table2]: https://arxiv.org/html/2611.33915v1#S3.T2
[table4]: https://arxiv.org/html/2611.33915v1#S4.T4
[fig1]: https://arxiv.org/html/2611.33915v1#S0.F1
[fig3]: https://arxiv.org/html/2611.33915v1#S4.F3
[fig4]: https://arxiv.org/html/2611.33915v1#S4.F4
[fig5]: https://arxiv.org/html/2611.33915v1#S4.F5
[physical]: https://arxiv.org/html/2611.33915v1#S4.SS6
[limitations]: https://arxiv.org/html/2611.33915v1#S5
[empty-memory]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/docs/METHOD.md#L28-L31
[delegate]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/runtime/seek/policy/execution_policy.py#L242-L254
[operation-form]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/runtime/seek/policy/operation_knowledge.py#L12-L35
[online-update]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/docs/METHOD.md#L131-L140
[post-review]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/docs/METHOD.md#L142-L171
[code-method]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/docs/METHOD.md#one-control-step
[direct-log]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/evaluation/astra-direct-seed2/results.json
[seek-log]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/evaluation/k5-frozen-seed2/results.json

### 관련 논문

- [ENPIRE가 실물 실험을 병렬로 채점하고 초기화하는 방법](/paper/briefs/enpire/)
- [Code as Policies가 지시를 실행 가능한 Python 코드로 옮기는 과정](/paper/p/2209.07753/)
- [Code as DAgger가 실수를 모사해 복구 시연을 수집하는 과정](/paper/p/2612.10332/)
