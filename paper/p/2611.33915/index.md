---
layout: paper-brief
nav_exclude: true
section: paper
title: "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation"
paper_id: "arxiv:2611.33915"
permalink: /paper/p/2611.33915/
comment_id: paper-2611.33915
date: '2026-12-09'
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
summary: "A failed grasp can teach a robot where to grasp next time and how to verify the lift. With the same fixed model, retaining procedures and their action records raised strict success from 19.7% to 48.0% on unseen layouts across 42 RoboDojo tasks."
summary_ko: "파지에 실패해도 어디를 다시 집고 어떻게 들어 올림을 확인할지 배울 수 있다. SEEK가 실행 절차와 그 근거를 보관하자, 같은 고정 모델로 RoboDojo 42개 과제의 새 배치에서 완전 성공률이 19.7%에서 48.0%로 올랐다."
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
      en: "Follow one step across the top from observation to the executed command and its measured effect. The bottom row shows which records and procedures survive a change of layout."
      ko: "위쪽은 한 step의 관측이 실제 명령과 측정 결과로 이어지는 순서다. 아래쪽은 배치가 바뀐 뒤에도 남는 행동 기록과 절차를 보여준다."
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
- **Novelty.** Each procedure reads the current scene. If it stalls or needs help, the model can trace the procedure back to the observations and commands that motivated it, including failed ones, and revise it during execution.
- **Evidence.** With GPT-6 Astra, ten attempts per RoboDojo task raised strict success from 19.7% to 48.0% on unseen layouts. Both versions of SEEK could adapt during each of the 50 evaluation episodes per task.
- **Limitation.** Each task has its own memory. The authors tested new layouts of those tasks and four tabletop tasks on one physical arm. Transfer of an acquired procedure to a different task remains open.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Suppose a robot closes its gripper on a coin. The command tells us what the robot tried. A subsequent image can tell us whether the coin came off the table. If the robot saves both observations with the command between them, it can later inspect the difference between a pinch that lifted the coin and one that left it behind. SEEK builds two kinds of memory from those encounters. Its **Self-Evolving Programmatic Policy (SEPP)** tells the robot what to do with the next observation. Its **Persistent Action-Effect Bank (PAEB)** lets it inspect the evidence behind that decision. [Method, §§3.1–3.4][method]

1. **Observe and locate.** The language instruction specifies the task. In RoboDojo, the robot reads a head view, two wrist views, camera calibration, and proprioception including end-effector pose and gripper aperture. The model names a role such as “coin” and gives an image bounding box. SAM3 segments it and propagates the mask to later frames from that camera. If tracking breaks, the system matches the saved crop, checks it with optical flow and tries to segment the object again. When a procedure needs a metric target, it can triangulate corresponding points across calibrated views or intersect a single camera ray with a supplied plane height. An unrecovered track or invalid estimate stays missing, so the procedure cannot satisfy a goal using a position it merely commanded. [§3.3][sepp]
2. **Decide and execute one step.** A main program tracks the task stage and calls named operations. Each reads the current measurements and returns an action, selects another operation or a still-valid model candidate, or asks for help. The executor checks the motion and dispatches one step. The released simulator interface takes three 640 × 480 RGB images. Its 14 action values specify a world-frame translation increment in metres, a rotation-vector increment in radians and one absolute gripper target for each arm. The shared configuration caps each step at 0.03 m and 0.15 rad. The maximum number of candidates in one model response ranges from 5 to 25 with the task’s step budget. A fresh observation precedes every dispatch and can interrupt the sequence. [§3.3][sepp] · [Released interface and defaults][code-method]
3. **Record and revise.** PAEB appends the observation before the move, the command actually sent, the next observation, the execution context, and IDs for the attempt, procedure version and execution receipt. Retrieval can follow those IDs or search terms within a specified attempt and record type. When a procedure requests help or a fixed monitor detects sustained lack of motion, oscillation or weak response, the model can interpret the scene, propose candidates, or edit a procedure using cited records. The runtime checks the referenced records, code and commands before installing a new version. Applicable operations run locally between such calls. [§§3.3–3.4][paeb]
4. **Finish and carry knowledge forward.** Success or the step limit ends the attempt. A review reads the terminal score and success indicator together with the trace. It can keep, replace or revert the main program and restore individual operations. Evidence accumulates even when the episode fails. The next attempt inherits the bank and procedures, then rebuilds object bindings, targets and stage from the new scene. No task demonstrations, parameter updates or training loss are involved. [§3.5][review]

**Deposit Coin shows why both memories matter.** In attempt 1, a center pinch left the coin flat, while a rim pinch raised it 89 mm. The attempt failed overall, but its review retained an operation that locates the rim in the current view and tests the grasp with a small lift. In attempt 3, the fingers settled against the coin. A check expecting them to close fully rejected the grasp. At step 107 the model revised the check using records from attempt 1. It now required a close command and settled fingers before the test lift. [§4.5][case]

On a new layout in attempt 5, the first closure missed. The test lift showed an empty grasp, so the program called the rim operation again. A verified lift allowed transport and insertion into the piggy bank. From attempt 1 to attempt 5, steps to acquire the grasp fell from 281 to 72, model requests from 63 to 20, and retained operations generated 72% of the steps in attempt 5. These are measurements from the illustrated attempts. [Fig. 4][fig4]

{% assign coin = page.figures[1] %}{% include paper-figure.html figure=coin lang="en" %}

## Evidence

RoboDojo gives partial credit on a 0–100 task score. Strict success requires a full-score episode. For the benchmark-wide figures, the authors average within tasks, then give each capability category equal weight. Each evaluation episode starts from a fresh copy of its designated knowledge snapshot, can revise it while running, and discards the changes at the end. In the 42-task GPT-6 Astra comparison, each Generalization task uses 25 standard and 25 randomized test episodes. [§4.1][setup] · [Table 2][table2]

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

Keeping a grasp rule alongside the lift that justified it gives a later revision something concrete to check. On the nine analysis tasks, retaining evidence alone already raised the score to 57.3, and keeping executable procedures as well raised it to 70.4. [Table 4][table4]

**Limitation (authors).** The perception tools and executor stay fixed, and each task accumulates a separate body of knowledge. [§5][limitations]

**Proposed check.** To test whether a grasp procedure can transfer, hold out a new task that also requires a rim grasp, give both conditions the same perception tools and time budget, and compare cold starts with transfer of the source task’s procedure and supporting records.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇은 한 번의 시도 안에서 동전을 집는 방법을 찾아도, 다음 시도에서 같은 실패를 반복할 수 있다. 성공했던 동작을 그대로 재생하면 동전 위치가 바뀌는 순간 빗나간다.
- **기여.** SEEK는 실행할 수 있는 절차와 행동 전후의 측정값을 함께 보관한다. 같은 과제가 새 배치에서 시작되면 고정된 multimodal model과 절차가 이 지식을 다시 쓴다.
- **Novelty.** 절차는 현재 장면을 읽어 동작을 결정한다. 실행이 멈추거나 도움이 필요하면 모델이 그 절차의 근거가 된 관측과 명령을 찾아, 실패 사례까지 참고해 실행 중에 고친다.
- **검증.** GPT-6 Astra를 고정하고 RoboDojo 42개 과제에서 각각 10회 얻은 지식을 넘기자, 새 배치의 완전 성공률이 19.7%에서 48.0%로 올랐다. 두 조건 모두 과제당 50회 평가했고 각 시도 안에서 적응할 수 있었다.
- **한계.** 기억은 과제별로 축적했다. 저자들은 같은 과제의 새 배치와 실제 단팔의 tabletop 4과제를 시험했다. 습득한 절차가 다른 과제에서도 통하는지는 열린 문제다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

로봇이 동전을 향해 그리퍼를 닫았다고 하자. 명령에서 알 수 있는 것은 로봇이 무엇을 시도했는지다. 실제로 동전이 탁자에서 떨어졌는지는 다음 영상에서 확인할 수 있다. 명령과 앞뒤 관측을 함께 저장해 두면, 나중에 동전이 들린 파지와 탁자에 남은 파지를 비교할 수 있다. SEEK의 **Self-Evolving Programmatic Policy(SEPP)**는 다음 관측에서 실행할 절차를 담고, **Persistent Action-Effect Bank(PAEB)**는 그 판단을 다시 검토할 근거를 담는다. [방법 §§3.1–3.4][method]

1. **관측에서 목표를 찾는다.** 언어 지시가 과제를 지정한다. RoboDojo에서는 head camera 1대와 양쪽 wrist camera 2대의 RGB, 카메라 보정값, end-effector pose와 그리퍼 벌어짐을 포함한 proprioception을 읽는다. 모델이 ‘동전’처럼 추적할 대상을 지정하고 영상에 bounding box를 주면 SAM3가 해당 카메라의 후속 프레임까지 mask를 추적한다. 추적이 끊기면 보관한 영상 조각과 일치하는 영역을 찾아 optical flow로 확인하고 segmentation을 다시 시도한다. 실제 거리 좌표가 필요할 때는 보정된 여러 시점의 대응점을 삼각측량하거나 한 시점의 시선과 주어진 높이의 평면을 교차시킨다. 추적을 복구하지 못하거나 추정이 유효하지 않으면 측정값을 결측으로 남긴다. 목표 위치를 명령했다는 이유로 도달했다고 처리할 수 없다. [§3.3][sepp]
2. **한 step을 정하고 실행한다.** 주 프로그램이 과제 단계를 관리하고 이름 붙은 operation을 호출한다. Operation은 현재 측정값에서 동작을 계산하거나 다른 operation 또는 모델이 제시한 유효한 후보를 고른다. 판단하기 어려우면 도움을 요청한다. 실행기는 동작 제약을 검사한 뒤 한 step을 보낸다. 공개된 simulator interface의 입력은 640 × 480 RGB 3장이다. 양팔 명령은 총 14개 수로, 팔마다 world frame의 이동 증분 3개(m), 회전벡터 증분 3개(rad), 절대 그리퍼 목표 1개를 쓴다. 공유 설정의 step당 상한은 0.03 m와 0.15 rad다. 한 응답에 담을 수 있는 동작 후보의 상한은 과제의 step budget에 따라 5–25개다. 매 동작 전 관측을 새로 읽으므로 남은 후보의 실행을 중단할 수 있다. [§3.3][sepp] · [공개 구현의 인터페이스와 기본값][code-method]
3. **결과를 기록하고 조건을 고친다.** PAEB에는 동작 전 관측, 실제 보낸 명령, 다음 관측, 실행 맥락, 시도·절차 버전·실행 기록의 ID가 남는다. 조회할 때는 해당 ID를 따라가거나 시도와 기록 유형을 정한 뒤 단어로 검색한다. 절차가 도움을 요청하거나 고정된 progress monitor가 정체·진동·명령에 대한 약한 응답을 감지하면, 모델이 장면을 해석하고 후보를 제안하거나 근거를 인용해 절차를 수정한다. 런타임은 참조한 기록과 코드·명령을 검사한 뒤 새 버전을 설치한다. 적용 가능한 operation은 다음 모델 호출 전까지 로컬에서 실행한다. [§§3.3–3.4][paeb]
4. **시도를 끝내고 다음 장면을 준비한다.** 성공하거나 step limit에 도달하면 한 시도가 끝난다. 종료 후 review에서는 최종 점수·성공 여부와 실행 이력을 함께 읽는다. 주 프로그램을 유지·교체·복원하거나 개별 operation을 복원할 수 있다. 실패한 시도의 측정값도 누적된다. 다음 시도는 근거와 절차를 물려받고 물체 대응·목표·진행 단계는 새 장면에서 다시 정한다. 이 과정에서 과제 시연, 파라미터 업데이트, 별도의 학습 loss는 사용하지 않는다. [§3.5][review]

**Deposit Coin에서 두 기억의 역할이 갈린다.** 1회차에는 동전 중앙을 집으면 동전이 탁자에 남았고 가장자리를 집으면 89 mm 들렸다. 과제 전체는 실패했지만 review는 현재 영상에서 가장자리를 찾아 집고 조금 들어 확인하는 operation을 남겼다. 3회차에는 동전을 문 상태에서 손가락이 멈췄다. 기존 grasp check는 손가락이 완전히 닫혀야 통과했기 때문에 성공한 파지를 거부했다. 107번째 step에서 모델은 1회차 기록을 찾아, 닫기 명령이 나갔고 손가락이 안정되면 test lift를 하도록 판정 조건을 고쳤다. [§4.5][case]

새 배치에서 시작한 5회차에는 첫 파지가 빗나갔다. Test lift에서 빈 파지를 감지한 프로그램은 동전 가장자리를 다시 잡았다. 동전이 함께 들린 것을 확인한 뒤에야 운반해서 저금통에 넣었다. 이 사례에서 1회차와 5회차를 비교하면 파지까지 281 → 72 steps, 모델 호출은 63 → 20회였고, 5회차에는 실행 step의 72%를 보관된 operation이 생성했다. [Fig. 4][fig4]

{% assign coin = page.figures[1] %}{% include paper-figure.html figure=coin lang="ko" %}

## 검증 결과

RoboDojo의 task score는 부분 진행을 인정하는 0–100점이고, strict success는 만점에 도달한 episode만 센다. 전체 수치는 먼저 과제별로 집계한 뒤 각 평가 범주에 같은 가중치를 주어 평균한다. 평가 episode마다 지정된 기억의 새 사본에서 시작해 실행 중 수정할 수 있고, 수정분은 그 episode가 끝나면 폐기한다. GPT-6 Astra로 비교한 42개 과제 중 Generalization 범주는 과제당 standard 25회와 randomized 25회를 사용했다. [§4.1][setup] · [Table 2][table2]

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

파지 규칙의 근거가 된 test lift를 함께 남기면, 다음 배치에서 규칙을 고칠 때 무엇을 다시 검사할지 알 수 있다. 9개 분석 과제에서는 근거만 물려줘도 57.3점이었고 실행할 절차까지 함께 물려주면 70.4점이었다. [Table 4][table4]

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
[code-method]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/docs/METHOD.md#one-control-step
[direct-log]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/evaluation/astra-direct-seed2/results.json
[seek-log]: https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation/blob/c35062c707634e43010462d944c7a03c7cd37d37/evaluation/k5-frozen-seed2/results.json
