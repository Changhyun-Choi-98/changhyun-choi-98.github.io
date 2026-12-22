---
layout: paper-brief
nav_exclude: true
section: paper
title: "EvoDex: Unlocking Complex Dexterous Manipulation with Self-Evolving Agents"
description: "EvoDex plans finger contacts and simulates candidate moves. On DexJoCo, how much of DeepSeek’s 38.2-point gain survives when either step is removed?"
paper_id: arxiv:2612.32395
permalink: /paper/p/2612.32395/
comment_id: paper-2612.32395
date: 2026-12-22
published_on: 2026-12-19
language: en
comments: true
authors: ["Jiadong Pan", "Juncheng Mu", "Boyi Li"]
affiliations: ["The Chinese University of Hong Kong", "Tsinghua University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.32395v1
aliases: ["EvoDex", "Contact-Grounded Dexterous Reasoning", "CGDR", "Physics-Guided Action Imagination", "PGAI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.32395v1
  - label: Project
    url: https://matrix0721.github.io/Evodex_page/
summary: "EvoDex plans where each finger should touch, simulates several possible outcomes and checks what moved after a short action. With DeepSeek on DexJoCo, success reached 65.5% with both modules, 50.9% with contact planning alone and 30.9% with physics preview alone."
summary_ko: "EvoDex는 손가락마다 접촉할 곳을 정하고 여러 물리 조건에서 결과를 예측한 뒤 짧게 실행해 실제로 무엇이 움직였는지 확인한다. DeepSeek를 쓴 DexJoCo 실험에서 두 모듈을 함께 쓰면 success rate가 65.5%, 접촉 계획만 쓰면 50.9%, 물리 예측만 쓰면 30.9%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.method, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.skill-library, agent.episodic-memory, agent.replanning, agent.failure-recovery, agent.self-verification, goal.success-improvement]
featured_tags: [topic.dexterous-manipulation, agent.skill-library, bench.dexjoco, bench.bench2dex, eefmodel.wuji-hand]
conditions:
  - label: "EvoDex · contact planning, dynamics rollouts and online residual learning"
    source: "§§III-A–C, Fig. 2 and Eqs. 1–12"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, mechanism.retrieval, mechanism.iterative-refinement, mechanism.regression, inference.reranking, action.policy-code, frame.object-frame, eef.dexterous-hand, modality.language, execution.receding-horizon, execution.closed-loop, scenario.multi-stage]
    sensors:
      - [modality.rgb-d, use.planner-input]
      - [modality.proprioception, use.planner-input]
  - label: "Capability updates · targeted practice and checks on new and existing skills"
    source: "§§III-D–E, Eqs. 13–16 and Fig. 2"
    tags: [methodrole.proposed-method, role.verifier, collectionmethod.autonomous-collection, dataunit.trajectory, exposure.held-out, metric.success-rate]
  - label: "EvoDex · GPT-6.1 Sol and DeepSeek-V4.1-Flash · 11 DexJoCo tasks with object and full randomization"
    source: "§§IV-A–B and IV-F, Table I, Figs. 3a and 7, ref. 28"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.dexjoco, sim.mujoco, armcount.bimanual, eef.dexterous-hand, action.policy-code, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo · PyRUA-Dex, direct agent, imitation and VLA comparisons"
    source: "Table I"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, sim.mujoco, modelname.act, modelname.diffusion-policy, modelname.pi0-5, modelname.gr00t-n1-5, family.vla, metric.success-rate]
  - label: "DexJoCo · Base Agent retaining repair and verification · both backbones"
    source: "§§IV-A, IV-E–F, Table V and Fig. 7"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, sim.mujoco, family.vlm, metric.success-rate]
  - label: "DexJoCo · remove contact reasoning or physics preview within each backbone"
    source: "§IV-E and Table V"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.dexjoco, sim.mujoco, family.vlm, metric.success-rate]
  - label: "EvoDex · Bench2Dex · 26 bimanual tasks and 12 hand embodiments"
    source: "§§IV-A–B, Fig. 3c and Table II"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Bench2Dex · WorldScape Policy 2.5-Preview and other baselines"
    source: "Table II"
    tags: [methodrole.baseline, evalenv.simulation, bench.bench2dex, armcount.bimanual, family.wam, family.vla, modelname.diffusion-policy, modelname.act, modelname.pi0-5, modelname.gr00t-n1-7, metric.success-rate]
  - label: "Bench2Dex · skill entries from 71 exploration histories"
    source: "§IV-F and Fig. 8"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.bench2dex, protocol.offline-evaluation, dataunit.trajectory, agent.skill-library, task.grasping]
  - label: "EvoDex · HandsOn Core-50 and Transfer-16"
    source: "§§IV-A–B, Table III and Fig. 3b"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.handson, eef.dexterous-hand, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, task.pick-and-place, metric.success-rate, metric.task-score]
  - label: "HandsOn · OpenWAM, other learned policies and direct GPT-6 Astra"
    source: "Table III"
    tags: [methodrole.baseline, evalenv.simulation, bench.handson, family.wam, family.vla, modelname.pi0-5, modelname.diffusion-policy, metric.success-rate, metric.task-score]
  - label: "HandsOn Core-50 · overlapping failure categories during exploration"
    source: "§IV-G and Fig. 9"
    tags: [evalenv.simulation, bench.handson, protocol.offline-evaluation, probe.error-analysis, task.grasping]
  - label: "Bimanual door and fan · retry after the panel swings shut or the pivot shifts"
    source: "Appendix, Fig. 10a–b"
    tags: [methodrole.proposed-method, armcount.bimanual, agent.failure-recovery, action.cartesian-pose, action.joint-position, execution.closed-loop, object.articulated-object, scenario.multi-stage, protocol.qualitative-demo]
    sensors:
      - [modality.rgb-d, use.planner-input]
      - [modality.proprioception, use.planner-input]
  - label: "In-hand pen spinning and drawing · human pose priors and drawing references"
    source: "§IV-C and Figs. 1 and 4"
    tags: [methodrole.proposed-method, scenario.in-hand, task.in-hand-rotation, task.tool-use, eef.dexterous-hand, datasource.human-demonstrations]
  - label: "Real Franka arm and Wuji hand · apple placement, cube stacking and bowl stacking"
    source: "§IV-D, Figs. 5–6 and Table IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, task.grasping, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input]
figures:
  - image: /paper/p/2612.32395/images/fig2-framework.png
    alt:
      en: "EvoDex turns observations into contact stages and candidate motions. Execution feeds a physics update and a separate skill check."
      ko: "EvoDex가 관측에서 접촉 단계와 동작 후보를 만들고 실행 결과를 물리 모델 갱신과 skill 검증에 쓰는 구조."
    caption:
      en: "Follow the blue loop from fingertip targets to a short execution. The green loop asks a separate question. Does the proposed change also work on held-out examples without losing earlier skills?"
      ko: "파란 화살표를 따라가면 손끝 목표에서 짧은 실행까지 이어진다. 초록색 경로에서는 새 절차가 따로 남겨 둔 사례에서도 효과가 있는지, 이전 skill을 유지하는지 확인한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.32395v1#page=3
  - image: /paper/p/2612.32395/images/fig10-door-and-fan.png
    alt:
      en: "Two hands switch roles at a latched door and adjust both wrists to spread a folding fan."
      ko: "걸쇠 달린 문에서는 양손 역할을 바꾸고 부채를 펼칠 때는 두 손목을 조정한 사례."
    caption:
      en: "Read Failure recovery before Closed-loop feedback. The door first swings shut at 6°. The fan pivots out of place when only one hand pulls."
      ko: "Failure recovery 행부터 읽으면 Closed-loop feedback을 적용한 이유가 보인다. 문은 6° 열렸다 닫혔고 부채는 한 손으로만 당기자 회전축이 밀렸다."
    locator: "Fig. 10 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.32395v1#page=11
  - image: /paper/p/2612.32395/images/fig6-robot-trials.jpg
    alt:
      en: "A Franka arm with a Wuji hand places an apple, stacks two cubes and nests two bowls."
      ko: "Wuji hand를 장착한 Franka 팔이 사과를 놓고 큐브 두 개와 그릇 두 개를 각각 쌓는 모습."
    caption:
      en: "Each row traces one successful trial. Red circles mark apparent contacts in the image. The authors sampled object centers by hand to draw the orange paths."
      ko: "행마다 성공한 한 번의 trial을 보여 준다. 빨간 원은 영상에서 손끝이 닿아 보이는 곳이다. 주황색 화살표는 저자들이 영상에서 물체 중심을 직접 짚어 그렸다."
    locator: "Fig. 6 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.32395v1#page=7
---

## At a Glance

- **Problem.** A hand can touch the lever for five frames and still leave a door latched. A manipulation program needs a way to tell when it can safely change contacts.
- **Contribution.** EvoDex writes a program for the current scene, previews its movements and uses failed transitions to choose what to practice next.
- **Novelty.** Each finger gets a contact mode and a geometric target. The agent simulates several physical hypotheses, executes part of a plan and uses the resulting object motion to correct later predictions.
- **Evidence.** After 16 exploration rounds on DexJoCo, success with DeepSeek rose from 27.3% for the Base Agent to 65.5% for EvoDex. A physical Franka arm with a Wuji hand succeeded in 47 of 60 tabletop trials.
- **Limitation.** With GPT-6.1 Sol, HandsOn success averaged 48.0% on Core-50 and just 3.1% on Transfer-16. The real robot attempted three tasks.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### When can the hand let go of the lever?

The robot has to open a latched door to 45°. It locates the black lever in an RGB-D image, fits a plane to the panel and estimates the opening angle from the plane’s normal. These measurements serve different purposes. One tells the hands where to go. The other tells the agent whether pressing and pushing together actually opened the door. The program starts from the measured palm pose. Its default move takes 15 steps followed by a five-step hold. [Appendix, Fig. 10a](https://arxiv.org/pdf/2612.32395v1#page=11)

The left hand presses the lever while the right pushes the panel. The door opens just 6° and swings shut. **Five frames of contact leave the state of the latch unresolved.** The robot switches roles, pressing the lever with the right hand and pushing closer to the hinge with the left. At 41° the robot keeps the lever down and pushes again. The next reading is about 61°, so it holds the measured palm pose to avoid pushing farther. The lesson the authors extract is to keep depressing the lever until the panel clears the latch. The final reading overshoots the target by roughly 16°. This trace documents the stopping decision, leaving the acceptable angular error unspecified. [Door sequence](https://arxiv.org/pdf/2612.32395v1#page=11)

A second example shows why the program needs control over individual parts of each hand. The robot must open a folding fan to 60° while keeping it flat. It locates the pivot and fits an axis to each outer rib, using depth to distinguish their heights. Pulling on one side displaces the pivot. The agent now adjusts both wrists independently while holding the 20 finger joint targets on each hand fixed. Rib angles of +26.7° and −26.5° give a spread of 53.2°, leaving 6.8°. After each small outward motion it measures the spread again. The last correction moves the right palm 8 mm outward and 2 mm back. A 32-step hold lets the fan settle. The authors give no final angle. [Appendix, Fig. 10b](https://arxiv.org/pdf/2612.32395v1#page=11)

{% assign examples = page.figures[1] %}{% include paper-figure.html figure=examples lang="en" %}

### From a contact to an arm and hand motion

To generate candidate motions, EvoDex builds a local scene from RGB-D, proprioception about the robot’s own configuration and prior physical knowledge. A multimodal language model receives the instruction, observations, history, scene and retrieved resources. It can reuse earlier programs, hand postures, physical models and records of what went wrong. It writes a program with access to perception, planning, simulation and execution tools. [§III-A, Eqs. 1–2](https://arxiv.org/pdf/2612.32395v1#page=3)

**Contact-Grounded Dexterous Reasoning (CGDR)** breaks the program into stages. Each specifies the contacts to make or maintain, the physical effect to produce and the condition for moving on. Each finger–object pair has a contact point c, an outward normal n, a desired relative motion direction and one of four modes. The finger can establish contact, stick, slide or release. On the door, keeping pressure on the lever while moving the other hand illustrates why the two hands need different transition conditions. [§III-B, Eqs. 3–5](https://arxiv.org/pdf/2612.32395v1#page=3)

Both c and n live in the object frame. Offset c by the effective fingertip radius r along n. With object rotation R and translation x, the fingertip target becomes **x + R(c + rn)**. Inverse kinematics searches feasible arm and hand configurations. It penalizes position error, misalignment between opposing surface normals and departure from a reference posture derived from dexterous priors. The latter two weights are 0.09 and 0.000625. Releasing a finger removes that pair from the contact objective, so its old target no longer pulls it back. [Eq. 6](https://arxiv.org/pdf/2612.32395v1#page=4)

### Which motion survives the preview?

**Physics-Guided Action Imagination (PGAI)** rolls out each action sequence under several physical hypotheses. Each rollout incurs costs for contact consistency, goal progress and stability. EvoDex minimizes the weighted mean cost plus half the weighted standard deviation. With identical averages, a motion that works consistently across hypotheses wins. In [RoboVerify’s five-candidate grasp check](/paper/p/2611.40769/) the model inspects a table of gripper geometry. Here the selector also uses predictions of how the objects will move. [§III-C, Eqs. 7–9](https://arxiv.org/pdf/2612.32395v1#page=4)

The robot executes a short prefix and observes the objects again. For each hypothesis, the agent scales each object’s position error by its uncertainty and sums the squared errors. It multiplies the current weight by the exponential of minus half that sum. The agent normalizes those weights for the next decision. If all hypotheses repeatedly miss in the same direction, changing their weights can leave a bias. EvoDex rotates the observed minus predicted position into the object’s initial frame and learns that residual by online Bayesian ridge regression. Inputs include object states, relative poses, actions and predicted displacements. It rotates the correction back and adds it to the next physics prediction. The paper leaves the hypothesis count and general prefix length unspecified. [Eqs. 10–12](https://arxiv.org/pdf/2612.32395v1#page=4)

### What persists after practice?

A repeated failure identifies a contact pattern to practice, the effect it should produce and the conditions under which it should work. The agent records programs, observations, predictions, commands and errors during practice. It can revise a transition, save a parameterized skill with conditions for use, or update its physical model. On held-out development instances, the proposed state must improve target success by more than ε while losing at most δ on existing skills. Otherwise the agent retains the previous state. The paper gives this rule without numeric thresholds or a record of whether the door procedure passed it. [§§III-D–E](https://arxiv.org/pdf/2612.32395v1#page=4) · [Eq. 16](https://arxiv.org/pdf/2612.32395v1#page=5)

## Evidence

### What accounts for the 38.2-point gain?

The authors use 16 exploration rounds and the benchmarks’ action-step limits. They add no time or token cap. GPT-6.1 Sol runs through Codex at high reasoning effort and DeepSeek-V4.1-Flash through Claude Code at max. The Base Agent retains program repair and verification. Each row below holds the backbone fixed and changes which modules refine actions within a task. [§IV-A](https://arxiv.org/pdf/2612.32395v1#page=5) · [DexJoCo simulation, Table V and Fig. 7](https://arxiv.org/pdf/2612.32395v1#page=7)

| DexJoCo success | Base Agent | PGAI alone | CGDR alone | Both |
| --- | --- | --- | --- | --- |
| DeepSeek-V4.1-Flash | 27.3% | 30.9% | 50.9% | 65.5% |
| GPT-6.1 Sol | 74.5% | 75.5% | 77.5% | 81.8% |

With DeepSeek, adding physics preview to contact planning raises success from 50.9% to 65.5%, a gain of 14.6 percentage points. Adding the same preview to the Base Agent gives only 3.6 points. Contact planning alone gains 23.6 points over the base. Adding the two separate gains gives 27.2 points, leaving 11.0 of the 38.2 points unexplained by simple addition. GPT shows the same ordering with a smaller total gain of 7.3 points. The table gives no trial counts or uncertainty estimates for these differences. [§IV-E](https://arxiv.org/pdf/2612.32395v1#page=6)

### How often does EvoDex finish the task?

| Simulation and metric | EvoDex with GPT / DeepSeek | Reference result |
| --- | --- | --- |
| DexJoCo, 11 tasks, Rand-Obj success | 89.1% / 68.2% | PyRUA-Dex with GPT-6 Astra 88.5% [Table I](https://arxiv.org/pdf/2612.32395v1#page=5) |
| DexJoCo, Rand-Full success | 81.8% / 65.5% | PyRUA-Dex with GPT-6 Astra 81.0%, exploration only 64.1% [Table I](https://arxiv.org/pdf/2612.32395v1#page=5) |
| Bench2Dex, 26 bimanual tasks across 12 hand embodiments, average stable success | 57.7% / 23.1% | WorldScape Policy 2.5-Preview 51.8% [Table II](https://arxiv.org/pdf/2612.32395v1#page=6) |
| HandsOn Core-50, task-macro success | 48.0% / 20.7% | OpenWAM 29.1% [Table III](https://arxiv.org/pdf/2612.32395v1#page=6) |
| HandsOn Transfer-16, task-macro success | 3.1% / 0.6% | OpenWAM 0.4%, GPT-6 Astra with move_eef 1.9% [Table III](https://arxiv.org/pdf/2612.32395v1#page=6) |

[PyRUA-Dex freezes a program per task before evaluation](/paper/p/2611.33144/). The Rand-Full comparison changes the underlying model as well as the method. Table V better isolates the design choice than the 0.8-point gap in Table I. On Transfer-16, GPT’s ordered progress score of 26.0 gives credit for intermediate stages. Full success still averages only 3.1% when each task receives equal weight. [Table III](https://arxiv.org/pdf/2612.32395v1#page=6)

In the Core-50 exploration analysis, 90.5% of analyzed tasks exhibited a failed lift and 33.3% a drop after lifting. One task can exhibit both failures. These percentages describe tasks, with no per-lift failure probability reported. [Fig. 9](https://arxiv.org/pdf/2612.32395v1#page=8)

The authors counted 80 distinct skill entries in 71 Bench2Dex exploration histories covering 1,481 local action trials. Each such probe can span multiple simulation steps. Grasping and holding account for 25 entries and contact manipulation for 20. The in-hand experiments use human hand poses as priors and target images for drawing. EvoDex completed all 178 sunflower curves by round six. Confirmed pen rotations rose to three in round three, fell to zero in round four and reached seven in round eight. [§IV-C](https://arxiv.org/pdf/2612.32395v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.32395v1#page=6) · [Fig. 8](https://arxiv.org/pdf/2612.32395v1#page=8)

### Three physical tabletop tasks

One Franka arm carries a five-finger Wuji hand. An external Intel RealSense RGB-D camera observes the workspace. The paper identifies RGB-D and proprioception as inputs and reports no fingertip tactile channel. Across 20 trials per task, the robot placed the apple **18/20**, stacked cubes **16/20** and stacked bowls **13/20**. That totals **47/60 (78.3%)**. The hardware table contains no Base Agent condition. [§IV-D and Fig. 5](https://arxiv.org/pdf/2612.32395v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.32395v1#page=7)

{% assign robot = page.figures[2] %}{% include paper-figure.html figure=robot lang="en" %}

## Further Analysis

For a reusable door skill, the useful detail is which observation permits release. Retaining that condition lets the next program test whether the panel has cleared the latch. [Fig. 10](https://arxiv.org/pdf/2612.32395v1#page=11)

**Limitation (my reading).** Counting skills leaves open how often an earlier skill helps a new task when both agents can still revise their actions during execution. [Fig. 8](https://arxiv.org/pdf/2612.32395v1#page=8)

**Proposed check.** Adapt [SEEK’s comparison with and without saved experience](/paper/p/2611.33915/) to unseen latch designs, keep CGDR, PGAI and the action budget fixed, and measure first-attempt success and premature releases with the saved skill available or withheld.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손이 레버에 다섯 프레임 동안 닿아 있어도 문에 걸쇠가 걸려 있을 수 있다. 조작 프로그램은 어느 순간에 접촉을 풀어도 되는지 판단해야 한다.
- **기여.** EvoDex는 지금 보이는 환경에 맞춰 프로그램을 쓰고 동작을 미리 시험한다. 다음 단계로 넘어가지 못하면 그 실패를 바탕으로 연습할 동작을 정한다.
- **Novelty.** 손가락마다 접촉 방식과 기하학적 목표를 정한다. 여러 물리 가정에서 결과를 예측하고 동작의 앞부분만 실행한 뒤 관측한 물체의 움직임으로 다음 예측을 보정한다.
- **검증.** DexJoCo에서 DeepSeek로 16라운드 탐색한 뒤 Base Agent의 success rate는 27.3%, EvoDex는 65.5%였다. Wuji hand를 장착한 실물 Franka 팔은 tabletop task 60회 중 47회 성공했다.
- **한계.** GPT-6.1 Sol을 쓴 HandsOn 실험에서 Core-50의 평균 success rate는 48.0%, Transfer-16은 3.1%였다. 실물에서는 세 가지 task를 평가했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 레버를 누르던 손은 언제 떼도 될까?

로봇의 목표는 걸쇠가 달린 문을 45° 여는 것이다. RGB-D 영상에서 검은 레버를 찾고 문짝에 평면을 맞춘다. 이 평면의 법선 방향으로 문이 얼마나 열렸는지 추정한다. 레버 위치는 손을 어디로 보내야 하는지 알려 준다. 문짝의 각도는 한 손이 레버를 누르는 동안 다른 손으로 문을 민 결과를 알려 준다. 프로그램은 손바닥의 현재 자세를 측정해 동작의 출발점으로 삼는다. 기본 동작은 15 step 동안 움직인 뒤 5 step 동안 자세를 유지하는 방식이다. [부록 Fig. 10a](https://arxiv.org/pdf/2612.32395v1#page=11)

처음에는 왼손으로 레버를 누르면서 오른손으로 문짝을 밀었다. 문은 6°만 열렸다가 다시 닫혔다. **접촉이 다섯 프레임 이어졌다는 사실만으로 걸쇠가 풀렸다고 판단하기 어렵다.** 로봇은 양손 역할을 바꿔 오른손으로 레버를 누르고 왼손으로 경첩에 더 가까운 지점을 밀었다. 문이 41° 열렸을 때는 레버를 계속 누른 채 문짝을 한 번 더 밀었다. 다음에 측정한 각도는 약 61°였다. 더 밀리지 않도록 그때 측정한 손바닥 자세를 유지했다. 저자들이 이 사례에서 뽑은 규칙은 문짝이 걸쇠를 벗어날 때까지 레버를 누르라는 것이다. 마지막 각도는 목표를 약 16° 넘었다. 부록은 로봇이 밀기를 멈춘 이유를 설명하지만 허용 각도 오차까지 제시하지는 않는다. [문 열기 실행 기록](https://arxiv.org/pdf/2612.32395v1#page=11)

부채를 펼치는 예에서는 손목과 손가락을 따로 제어해야 하는 이유가 드러난다. 목표는 부채를 탁자에 평평하게 둔 채 60°까지 벌리는 것이다. 로봇은 회전축을 찾고, 깊이로 높이가 다른 양쪽 바깥 살을 구별해 각각의 방향을 추정한다. 한쪽만 당기자 회전축까지 밀렸다. 이번에는 손마다 손가락 관절 목표값 20개를 고정하고 두 손목을 독립적으로 조정했다. 양쪽 살이 +26.7°와 −26.5°이므로 벌어진 각도는 53.2°, 목표까지는 6.8°가 남았다. 손목을 바깥쪽으로 조금 옮길 때마다 다시 각도를 쟀다. 마지막에는 오른 손바닥을 바깥쪽으로 8 mm, 뒤로 2 mm 옮기고 부채가 안정되도록 32 step 동안 자세를 유지했다. 마지막에 측정한 각도는 보고하지 않았다. [부록 Fig. 10b](https://arxiv.org/pdf/2612.32395v1#page=11)

{% assign examples = page.figures[1] %}{% include paper-figure.html figure=examples lang="ko" %}

### 접촉할 곳을 정하면 팔과 손은 어떻게 움직일까?

EvoDex는 동작 후보를 만들기 위해 RGB-D, 로봇 자신의 자세를 감지하는 proprioception, 축적한 물리 지식으로 주변 장면을 구성한다. Multimodal language model은 언어 지시, 관측, 실행 이력, 장면과 함께 이번 작업에 맞춰 검색한 자료를 받는다. 이전에 쓴 조작 프로그램, 손 자세, 물리 모델, 어떤 동작이 왜 실패했는지에 관한 기록도 여기에 들어간다. 모델은 인식, 접촉 계획, simulation, 로봇 실행 도구를 호출할 수 있는 프로그램을 작성한다. [§III-A, 식 1–2](https://arxiv.org/pdf/2612.32395v1#page=3)

**Contact-Grounded Dexterous Reasoning (CGDR)** 모듈은 프로그램을 단계별로 나눈다. 각 단계에는 어떤 접촉을 만들거나 유지할지, 물체에 어떤 변화를 일으킬지, 언제 다음 단계로 넘어갈지가 담긴다. 손가락과 물체를 한 쌍으로 묶고 접촉점 c, 표면 바깥쪽을 향하는 법선 n, 의도한 상대 운동 방향과 접촉 방식을 지정한다. 새로 닿기, 접촉점에서 미끄러지지 않게 유지하기, 미끄러뜨리기, 떼기의 네 가지 방식이 있다. 한 손은 레버를 누른 채 있고 다른 손은 문을 미는 예를 떠올리면 양손이 접촉을 바꿀 조건을 따로 정할 이유를 알 수 있다. [§III-B, 식 3–5](https://arxiv.org/pdf/2612.32395v1#page=3)

접촉점 c와 법선 n은 모두 물체 좌표계에 있다. 손끝의 유효 반지름을 r이라 두고 c에서 n 방향으로 r만큼 이동한 점을 구한다. 물체의 회전이 R, 위치가 x라면 손끝 목표 위치는 x + R(c + rn)으로 계산한다. Inverse kinematics는 팔과 손이 취할 수 있는 자세 중 세 가지 오차의 가중합이 작은 해를 찾는다. 손끝이 목표에서 얼마나 떨어져 있는지, 손끝과 물체의 표면 법선이 서로 마주 보는 방향에서 얼마나 어긋났는지, 손동작에 대한 사전 지식으로 정한 기준 자세에서 얼마나 벗어났는지를 잰다. 두 번째와 세 번째 항의 가중치는 각각 0.09와 0.000625다. 손가락을 떼기로 한 쌍은 접촉 오차 계산에서 빼므로 예전 목표점이 다시 그 손가락을 잡아당기지 않는다. [식 6](https://arxiv.org/pdf/2612.32395v1#page=4)

### 실행할 동작을 어떻게 고를까?

**Physics-Guided Action Imagination (PGAI)** 모듈은 물리 조건에 관한 가정을 여러 개 두고 각 동작 후보를 조건마다 미리 실행해 본다. 매 rollout에서 계획한 접촉이 유지되는지, 목표에 얼마나 가까워지는지, 물리적으로 안정적인지를 비용으로 환산해 더한다. 후보를 고를 때는 비용의 가중평균에 가중 표준편차의 절반을 더해 가장 작은 값을 택한다. 평균 비용이 같다면 조건을 바꿔도 결과가 덜 흔들리는 동작이 유리하다. [RoboVerify가 다섯 후보의 그리퍼 위치와 간격을 표로 대조하는 과정](/paper/p/2611.40769/)과 비교해 보면 EvoDex는 후보를 고를 때 물체가 앞으로 어떻게 움직일지까지 예측한다. [§III-C, 식 7–9](https://arxiv.org/pdf/2612.32395v1#page=4)

로봇은 고른 동작의 앞부분만 짧게 실행한 뒤 물체를 다시 관측한다. 각 가정이 예측한 위치와 관측 위치의 차이를 물체별 불확실성 크기로 나누고 제곱해 합한다. 그 합을 S라고 쓰면 해당 가정의 기존 가중치에 exp(−S/2)를 곱한다. 오차가 큰 가정일수록 가중치가 더 많이 줄어든다. 가중치 합이 다시 1이 되도록 정규화한 뒤 다음 후보 평가에 쓴다. 그런데 모든 가정이 같은 쪽으로 계속 빗나가면 가중치를 바꿔도 편향이 남는다. [식 10](https://arxiv.org/pdf/2612.32395v1#page=4)

이때는 관측 위치에서 물리 모델의 예측 위치를 뺀 오차를 물체의 초기 좌표계로 돌려 **residual** 학습의 정답으로 쓴다. 물체 상태, 상대 자세, 실행한 동작, 예측 변위 등을 입력받아 이 오차를 예측하도록 Bayesian ridge regression의 계수를 온라인으로 갱신한다. 다음에는 예측한 보정량을 원래 좌표계로 돌려 물리 모델이 낸 위치에 더한다. 저자들은 물리 가정을 몇 개 두는지, 전체 task에 공통으로 몇 step을 실행하고 재관측하는지 명시하지 않았다. [식 11–12](https://arxiv.org/pdf/2612.32395v1#page=4)

### 연습한 결과 중 무엇을 다음에 쓸 수 있을까?

같은 실패가 반복되면 필요한 손가락 협응이나 접촉 패턴, 만들어야 할 물리적 변화, 그 동작이 필요한 조건을 짚어 연습할 문제를 정한다. 연습 중 프로그램, 관측, 예측, 명령, 실행 오차를 남긴다. 다음 단계로 넘어가는 조건을 고치거나 성공한 동작을 매개변수와 적용 조건이 있는 skill로 정리하고 물리 모델도 갱신할 수 있다. [§III-D–E](https://arxiv.org/pdf/2612.32395v1#page=4)

수정안은 연습에 쓰지 않고 따로 둔 개발용 사례에서 평가한다. 목표로 삼은 능력의 success rate가 ε보다 많이 올라야 하고, 기존 능력의 success rate 하락 폭은 δ 이하여야 한다. 한 조건이라도 어기면 이전 상태를 그대로 유지한다. 논문에는 이 규칙이 나오지만 두 임계값의 수치와 앞서 본 문 열기 절차가 실제로 이 검증을 통과했는지는 나오지 않는다. [식 16](https://arxiv.org/pdf/2612.32395v1#page=5)

## 검증 결과

### 38.2%p 차이 중 각 모듈이 기여한 몫은 얼마일까?

저자들은 탐색을 16라운드 진행하고 각 benchmark에서 지정한 action step 한도를 따랐다. 시간이나 token 수에는 별도 제한을 두지 않았다. GPT-6.1 Sol은 Codex에서 reasoning effort를 high로, DeepSeek-V4.1-Flash는 Claude Code에서 max로 설정했다. Base Agent에도 프로그램 수정과 검증 기능은 남아 있다. 표의 각 행에서는 backbone을 고정하고 한 task 안에서 동작을 다듬는 모듈의 조합만 바꾼다. [§IV-A](https://arxiv.org/pdf/2612.32395v1#page=5) · [DexJoCo simulation, Table V와 Fig. 7](https://arxiv.org/pdf/2612.32395v1#page=7)

| DexJoCo success rate | Base Agent | PGAI만 | CGDR만 | 둘 다 |
| --- | --- | --- | --- | --- |
| DeepSeek-V4.1-Flash | 27.3% | 30.9% | 50.9% | 65.5% |
| GPT-6.1 Sol | 74.5% | 75.5% | 77.5% | 81.8% |

DeepSeek에서 접촉 계획에 물리 예측을 더하면 success rate가 50.9%에서 65.5%로 14.6%p 오른다. 같은 물리 예측을 Base Agent에 바로 붙이면 3.6%p 오른다. 접촉 계획만 추가했을 때는 Base Agent보다 23.6%p 높다. 둘을 따로 썼을 때의 개선 폭을 합하면 27.2%p다. 함께 썼을 때의 38.2%p 중 11.0%p는 이 단순 합으로 설명되지 않는다. GPT에서도 네 조건의 순서는 같고 두 모듈을 함께 쓴 효과는 7.3%p다. 이 표에는 조건별 trial 수와 차이의 불확실성 추정치가 없다. [§IV-E](https://arxiv.org/pdf/2612.32395v1#page=6)

### 다른 task에서도 얼마나 성공했을까?

| Simulation 환경과 지표 | EvoDex의 GPT / DeepSeek | 비교 결과 |
| --- | --- | --- |
| DexJoCo 11개 task, 물체를 무작위화한 Rand-Obj success rate | 89.1% / 68.2% | PyRUA-Dex와 GPT-6 Astra 88.5% [Table I](https://arxiv.org/pdf/2612.32395v1#page=5) |
| DexJoCo 전체 무작위화, Rand-Full success rate | 81.8% / 65.5% | PyRUA-Dex와 GPT-6 Astra 81.0%, 탐색만 한 경우 64.1% [Table I](https://arxiv.org/pdf/2612.32395v1#page=5) |
| Bench2Dex 양손 task 26개와 손 구성 12종, average stable success rate | 57.7% / 23.1% | WorldScape Policy 2.5-Preview 51.8% [Table II](https://arxiv.org/pdf/2612.32395v1#page=6) |
| HandsOn Core-50, task별 success rate의 평균 | 48.0% / 20.7% | OpenWAM 29.1% [Table III](https://arxiv.org/pdf/2612.32395v1#page=6) |
| HandsOn Transfer-16, task별 success rate의 평균 | 3.1% / 0.6% | OpenWAM 0.4%, move_eef를 쓴 GPT-6 Astra 1.9% [Table III](https://arxiv.org/pdf/2612.32395v1#page=6) |

[PyRUA-Dex는 평가 전에 task마다 실행할 프로그램을 고정한다](/paper/p/2611.33144/). Rand-Full의 0.8%p 차이에는 기반 모델 차이도 들어 있다. EvoDex의 설계가 어떤 효과를 냈는지 보려면 같은 모델 안에서 모듈을 뺀 Table V가 더 적합하다. Transfer-16에서 GPT가 받은 progress 26.0은 중간 단계를 순서대로 얼마나 진행했는지 반영한다. 끝까지 성공한 비율을 task마다 구해 같은 비중으로 평균하면 3.1%에 그친다. [Table III](https://arxiv.org/pdf/2612.32395v1#page=6)

HandsOn Core-50 탐색에서 저자들이 분석한 task의 90.5%에서 물체를 들어 올리지 못한 경우가 있었고 33.3%에서는 든 뒤 떨어뜨린 경우가 있었다. 한 task에서 두 실패가 모두 나올 수 있다. 분모가 분석 대상 task 수이므로 이 비율로 한 번 집어 올릴 때의 실패 확률을 알 수는 없다. [Fig. 9](https://arxiv.org/pdf/2612.32395v1#page=8)

Bench2Dex 탐색 이력 71건에는 국소 동작을 시험한 **probe** 1,481회와 서로 다른 skill 항목 80개가 있었다. probe 한 번은 여러 simulation step에 걸칠 수 있다. 그중 잡고 유지하는 skill이 25개, 접촉을 이용해 조작하는 skill이 20개였다. 손안에서 펜을 다루는 실험에서는 사람 손의 자세를 참고했고 그림을 그릴 때는 목표 이미지도 주었다. 해바라기는 6라운드까지 곡선 178개를 모두 그렸다. 확인된 펜 회전 수는 3라운드 3회에서 4라운드 0회로 떨어졌다가 8라운드에 7회에 도달했다. [§IV-C](https://arxiv.org/pdf/2612.32395v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.32395v1#page=6) · [Fig. 8](https://arxiv.org/pdf/2612.32395v1#page=8)

### 실물 로봇으로 시험한 세 가지 tabletop task

Franka 팔 하나에 다섯 손가락을 가진 Wuji hand를 달고 외부 Intel RealSense RGB-D 카메라로 작업대를 관측했다. 논문이 밝힌 입력은 RGB-D와 proprioception이며 손끝 tactile 신호를 사용했다는 보고는 없다. 각 task를 20회씩 실행해 사과 놓기 **18/20**, 큐브 쌓기 **16/20**, 그릇 쌓기 **13/20**에 성공했다. 총 60회 중 **47회(78.3%)** 성공했다. 실물 결과표에는 Base Agent를 같은 조건에서 평가한 행이 없다. [§IV-D와 Fig. 5](https://arxiv.org/pdf/2612.32395v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.32395v1#page=7)

{% assign robot = page.figures[2] %}{% include paper-figure.html figure=robot lang="ko" %}

## 추가 분석

문 열기 skill을 다시 쓰려면 무엇을 관측했을 때 레버에서 손을 떼도 되는지가 중요하다. 그 조건을 저장하면 다음 프로그램도 문짝이 걸쇠를 벗어났는지 검사할 수 있다. [Fig. 10](https://arxiv.org/pdf/2612.32395v1#page=11)

**한계(필자의 판단).** 두 조건 모두 실행 중 동작을 고칠 수 있을 때, 이전에 쌓은 skill이 새로운 task에서 얼마나 자주 도움이 되는지는 저장된 항목 수만으로 알기 어렵다. [Fig. 8](https://arxiv.org/pdf/2612.32395v1#page=8)

**확인 제안.** [SEEK에서 저장한 경험의 효과를 분리한 실험](/paper/p/2611.33915/)처럼 처음 보는 걸쇠에서 CGDR, PGAI와 action step 한도를 고정하고 저장한 skill을 쓸 수 있을 때와 없을 때의 첫 시도 success rate와 레버를 너무 일찍 놓는 비율을 비교해 볼 수 있다.
