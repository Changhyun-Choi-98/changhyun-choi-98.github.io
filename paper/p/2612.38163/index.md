---
layout: paper-brief
nav_exclude: true
section: paper
title: "Litchi: A Multiscale Agentic Simulator for Physical AI"
description: "How does Litchi check its contact physics? Humans reviewed every solver. A frozen policy then peeled cucumbers in 19 of 20 held-out robot trials."
paper_id: "arxiv:2612.38163"
permalink: /paper/p/2612.38163/
comment_id: "paper-2612.38163"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Wanqi Zhong", "Tianyu Xin", "Jiankun Zhong", "Haoran Liao", "Heyang Yu", "Haomin Li", "Mingkang Zhang", "Xiaobiao Du", "Jie Tan", "Yiming Wang", "Haotian Shen", "Bo Peng", "Zizhuo Wang", "Weitao Xiong", "Kexu Li", "Zhenyi Yang", "Zhenyu Yang", "Jiakang Jin", "Chi Wan", "Liyi Luo", "Yongliang Shi", "Haoxi Ran", "Xiaoyu Tian", "Haozhe Lou", "Yiming Li"]
affiliations: ["Litchi AI Team"]
venue: "White paper · arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.38163v1"
aliases: ["Litchi", "LitchiCore", "Litchi-Forge", "Litchi-Agora", "Litchi-Pangea"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38163v1
  - label: Project
    url: https://litchibot.com/world
  - label: LitchiCore repository
    url: https://github.com/Litchi-AI/LitchiCore
summary: "Litchi lets a coding agent turn a human observation about slip or tearing into a physics solver that other tasks can reuse. Of 75 tasks, 44 used existing solvers throughout. The authors also tested frozen policies on three physical tasks, including cucumber peeling."
summary_ko: "Litchi에서는 사람이 관찰한 미끄러짐이나 찢어짐을 coding agent가 다른 과제에도 쓸 수 있는 물리 계산 코드로 옮긴다. 75개 과제 중 44개는 기존 solver만으로 구현했고, 오이 껍질 벗기기 등 세 과제에서는 학습을 마친 policy를 고정해 실물로 시험했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.simulator, contribution.system, artifact.evaluation-protocol, agent.code-generation]
featured_tags: [contribution.simulator, topic.agentic-robotics, topic.dexterous-manipulation, transfer.real-to-sim, transfer.sim-to-real]
conditions:
  - label: "Litchi capture pipeline · human work in industry, agriculture, biopharma and public services"
    source: "§5 and Fig. 5, pp. 6–7"
    tags: [datasource.real-world-data, datasource.human-video, datasource.human-demonstrations, dataunit.scene, dataunit.video-clip, transfer.real-to-sim]
    sensors:
      - [modality.rgb, origin.measured, stage.data-collection]
      - [modality.depth, origin.measured, stage.data-collection]
      - [modality.point-cloud, origin.derived, stage.data-collection]
      - [modality.touch, origin.measured, stage.data-collection]
      - [modality.force-torque, origin.measured, stage.data-collection]
      - [modality.audio, origin.measured, stage.data-collection]
  - label: "LitchiSim · replay measured commands and check simulated behavior against the human demonstration"
    source: "§§3–3.1, Eq. 2, pp. 4–6 and §5.1, pp. 7–9"
    tags: [methodrole.proposed-method, transfer.real-to-sim, evalenv.offline-replay, protocol.manual-rating, datasource.human-demonstrations, dataquality.calibration]
  - label: "LitchiCore · nine simulated examples of fields acting on materials"
    source: "§5.1 and Fig. 6, pp. 7–8"
    tags: [evalenv.simulation, protocol.qualitative-demo, task.pouring, task.tool-use, object.rigid-object, object.deformable-object, object.granular-material]
  - label: "Forge · 24 simulated manipulation tasks in six contact families"
    source: "§5.2 and Fig. 7, p. 9"
    tags: [evalenv.simulation, protocol.qualitative-demo, protocol.manual-rating, datasource.human-demonstrations, eef.dexterous-hand, task.folding, task.button-pressing, task.grasping, task.tool-use, task.wiping, object.sustained-contact, object.deformable-object, object.articulated-object, scenario.tabletop]
    sensors:
      - [modality.touch, origin.simulated]
      - [modality.force-torque, origin.simulated]
  - label: "Agora · 15 mobile manipulation scenarios in five settings"
    source: "§5.3 and Fig. 8, p. 10"
    tags: [evalenv.simulation, protocol.qualitative-demo, embodiment.mobile-manipulator, task.mobile-manipulation, task.pouring, task.grasping, scenario.multi-stage]
  - label: "Pangea · virtual street route and shared Dubai scene"
    source: "§5.4 and Fig. 9, pp. 10–11"
    tags: [evalenv.simulation, protocol.qualitative-demo, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, scenario.long-horizon]
  - label: "LitchiCore development · solver reuse over 75 tasks in integration order"
    source: "§6 and Fig. 10a, pp. 11–12"
    tags: [methodrole.proposed-method, evalenv.simulation, datasource.internet-data, evalcoverage.multi-task-evaluation, goal.compute-efficiency]
  - label: "Agent development time with library access · seven related tasks"
    source: "§6, Physics becomes reusable, p. 11"
    tags: [methodrole.proposed-method, evalenv.simulation, goal.compute-efficiency]
  - label: "Agent development time without library access · seven related tasks"
    source: "§6, Physics becomes reusable, p. 11"
    tags: [methodrole.baseline, evalenv.simulation, goal.compute-efficiency]
  - label: "Physical robot · 30 seconds of in-hand lemon rotation · 30 held-out trials"
    source: "§6, Fig. 10 lower right and §8, pp. 11–13"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, protocol.closed-loop-rollout, exposure.held-out, exposure.zero-shot, task.in-hand-rotation, scenario.in-hand, metric.success-rate]
  - label: "Physical robot · cucumber peeling · 20 held-out trials"
    source: "§6, Fig. 10 lower right and §8, pp. 11–13"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, protocol.closed-loop-rollout, exposure.held-out, exposure.zero-shot, task.tool-use, metric.success-rate]
  - label: "Physical robot · medicine-box barcode scanning · 10 held-out trials"
    source: "§6, Fig. 10 lower right and §8, pp. 11–13"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, protocol.closed-loop-rollout, exposure.held-out, exposure.zero-shot, metric.success-rate]
figures:
  - image: /paper/p/2612.38163/images/architecture.webp
    alt:
      en: "Pangea, Agora and Forge share LitchiCore. A six-step loop connects a coding agent to sensors and a robot."
      ko: "Pangea, Agora, Forge 아래에 공통 LitchiCore가 있고 오른쪽에는 coding agent와 실물 로봇을 연결하는 여섯 단계가 있다."
    caption:
      en: "Follow the two arrows above the robot. Measurements guide calibration, while a frozen policy goes back to the robot for testing."
      ko: "실물 로봇 위의 두 화살표를 따라가 보자. 측정값은 calibration에 쓰이고 학습을 마친 policy는 고정한 채 로봇으로 보내 시험한다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.38163v1#page=5
  - image: /paper/p/2612.38163/images/forge.webp
    alt:
      en: "Twenty-four simulated Forge tasks arranged by contact type, with a peeler sliding along a cucumber in panel w."
      ko: "접촉 유형에 따라 여섯 줄로 배열한 Forge의 시뮬레이션 과제 24개와 패널 w의 오이 껍질 벗기기."
    caption:
      en: "Read across the sliding row. The eraser in (u) and peeler in (w) both have to stay pressed against a surface as they move."
      ko: "맨 아래 sliding 행을 가로로 읽으면 (u)의 지우개와 (w)의 필러가 모두 표면을 누른 채 이동해야 한다는 공통점이 보인다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.38163v1#page=9
  - image: /paper/p/2612.38163/images/reuse.webp
    alt:
      en: "Cumulative counts of tasks requiring a new solver at upper left and trial-by-trial outcomes for three physical tasks at lower right."
      ko: "왼쪽 위에는 새 solver가 필요했던 과제의 누적 수, 오른쪽 아래에는 세 가지 실물 과제의 시도별 성패가 표시돼 있다."
    caption:
      en: "Each red rise in (a) marks a task that required new physics. Each filled cell at lower right marks one successful hardware trial."
      ko: "(a)의 빨간 선이 올라갈 때마다 새 solver가 필요했던 과제가 하나씩 늘어난다. 오른쪽 아래에서 색이 찬 한 칸은 실물 시도 한 번의 성공이다."
    locator: "Fig. 10"
    source: https://arxiv.org/pdf/2612.38163v1#page=12
---

## At a Glance

- **Problem.** A simulated peeler can follow the right path even when the skin tears in the wrong direction. Tuning the motion alone leaves that error in the simulator.
- **Contribution.** Litchi gives coding agents access to the equations that govern contact and materials. Three simulators share the resulting library, from city streets to fingertips.
- **Novelty.** People identify a missing physical effect. The agent writes a model for it, fits its parameters to measurements and submits a replay for human review.
- **Evidence.** The share of tasks requiring a new solver fell from 68% in the first group of 25 to 24% in the last. On a real robot, a frozen policy peeled cucumbers in 19 of 20 trials.
- **Limitation.** The paper reports physical trials for three tasks. A continuous trip from a city street to a market and back home to peel fruit remains a goal.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Why put a peeler next to a whiteboard eraser?

A robot can trace the length of a cucumber with the blade just above the skin. The wrist path looks fine. The cucumber is intact. To simulate the difference between this motion and a useful stroke, the model has to track whether the edge stays in contact while the tool travels. In Forge, peeling belongs to the same family as wiping a board and scrubbing a bowl. All three require the tool to keep pressing into a surface as it slides along it. [§5.2, Fig. 7](https://arxiv.org/pdf/2612.38163v1#page=9)

That grouping suggests what one task can borrow from another. A **solver** is code that computes how matter responds over a step of simulated time. LitchiSim organizes its solvers by the physical field acting on a material. A force can stretch a soft solid or split a thin shell. A lychee skin and a mailing envelope both have to tear under load. The tasks can share a mechanism even though the tool geometry, material parameters and motion differ. [§5.1](https://arxiv.org/pdf/2612.38163v1#page=7) · [Fig. 6](https://arxiv.org/pdf/2612.38163v1#page=8)

{% assign forge = page.figures[1] %}
{% include paper-figure.html figure=forge lang="en" %}

### From a demonstration to a physical trial

Figure 7w shows a simulated peeling stroke. Figure 10 gives a row of outcomes from the physical robot. The following steps connect the two using the development procedure the authors describe across tasks. They leave the individual edits to the cucumber model unspecified.

1. **Record the interaction.** The agent starts from a video of someone doing the task. It identifies the objects, the materials that interact and the mechanisms required. The broader capture system records RGB, depth, touch, force and sound. The task contract specifies which observations a policy can read, the commands it can send, initial conditions, reward and when an episode ends. [§3](https://arxiv.org/pdf/2612.38163v1#page=4) · [Fig. 5](https://arxiv.org/pdf/2612.38163v1#page=7)
2. **Find the missing behavior.** In Forge the agent initializes friction and stiffness from published measurements. Suppose a replay shows a strip of peel breaking equally easily in every direction. A person who has handled the fruit can point out that it tears more easily along its fibers. The agent can add a law that lets the resistance to separation depend on direction. The authors give this as an example of a human critique. They do not attribute the cucumber result to that particular edit. [§1](https://arxiv.org/pdf/2612.38163v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.38163v1#page=5)
3. **Fit and replay.** Keeping the recorded commands fixed, the agent varies the model parameters. The objective in Equation 2 is half the squared, weighted norm of the difference between simulated and measured readings. The agent uses gradients where the calculation is differentiable and searches a bounded range elsewhere. Parameters the recordings cannot identify keep their documented priors. For a model that treats every direction alike, even the best value of a single tear threshold would still apply in every direction. [Eq. 2](https://arxiv.org/pdf/2612.38163v1#page=5)
4. **Check the outcome against the demonstration.** A reviewer compares the revised rollout with the demonstration and their own physical experience. Which contacts form? Where does the material give way? If the response still looks wrong, the critique feeds another round of modeling and replay. A new solver must pass this review before policy training begins. The authors call this decision-level verification because it checks whether the simulator preserves the distinctions that matter when choosing a strategy. [§3.1](https://arxiv.org/pdf/2612.38163v1#page=5) · [§5.1](https://arxiv.org/pdf/2612.38163v1#page=8)
5. **Run a frozen policy.** LitchiMimic trains policies in parallel environments with the robot's observation and command conventions. The team then froze the policy and ran it on the physical robot. For cucumber peeling, the policy succeeded in 19 of 20 trials held out from calibration and policy selection. The paper gives neither a minimum peeled area nor a diagnosis of the one failure. [§6](https://arxiv.org/pdf/2612.38163v1#page=11) · [Fig. 10](https://arxiv.org/pdf/2612.38163v1#page=12)

### What changes between two commands?

At time t, a function Φ combines observations through the current instant with commands through the preceding instant. The policy uses that history to choose an action. A second function G turns the action and the previous command into the next robot command. Its physical consequences can affect the next observation. LitchiMimic supports both model-free and model-based reinforcement learning. A policy trained this way and a hand-coded controller can use the same interface. The paper leaves the action representation and training algorithm for each hardware task open. [Eq. 1](https://arxiv.org/pdf/2612.38163v1#page=4) · [LitchiMimic](https://arxiv.org/pdf/2612.38163v1#page=8)

The coding agent works on a longer timescale. It can train a policy in a fixed simulator, revise the simulator in a second loop and change the reward or training algorithm in an outer loop. LitchiHarness records the inputs, results and feedback behind each edit. The agent cannot rewrite the measurements, human feedback or held-out trials. [Fig. 3](https://arxiv.org/pdf/2612.38163v1#page=4) · [§3.1](https://arxiv.org/pdf/2612.38163v1#page=6)

### How much of a city needs contact physics?

LitchiCore uses Warp and is compatible with Newton. Each simulator spends its computation where an error could change the next decision. The frequencies below describe approximate control requirements. Physics can take several smaller steps between commands. [§4, Table 1](https://arxiv.org/pdf/2612.38163v1#page=6)

| Simulator | Control scale | What the simulated task needs |
| --- | --- | --- |
| Pangea | A few decisions per second | An AgiBot A3 follows a 169.5 m Manhattan route. The world connects indoor and outdoor spaces with collisions, doors and elevators. [Fig. 9](https://arxiv.org/pdf/2612.38163v1#page=11) |
| Agora | Around 100 Hz | In a mall the skyline needs appearance and geometry, a reachable stand needs collision geometry, and the sign in the robot's grasp needs individually tuned mass distribution and friction. [Fig. 8](https://arxiv.org/pdf/2612.38163v1#page=10) |
| Forge | Around 1 kHz | At a workbench, even with the same wrist turn, finger placement and grip force can determine whether a bottle cap turns or the fingers slip. [Fig. 7q](https://arxiv.org/pdf/2612.38163v1#page=9) |

Agora preserves an object's physical state as the base moves. A cup that stayed upright during pickup can still slip when the robot turns. These examples illustrate the three environments separately. The authors describe combining navigation, shopping, carrying and peeling in one continuous episode as a future test. [§5.3](https://arxiv.org/pdf/2612.38163v1#page=10) · [§7](https://arxiv.org/pdf/2612.38163v1#page=11)

## Operating Conditions

### How to read the staircase

The authors tracked 75 tasks in the order they integrated them into LitchiCore. Researchers proposed about half. A coding agent built the rest around manipulation videos it found online. Each task adds one step to the curve if it needs at least one new solver. A task needing several new solvers still adds only one step. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

| Integration order | Tasks adding a solver | Existing solvers only | Cumulative tasks adding a solver |
| --- | ---: | ---: | ---: |
| 1–25 | 17/25 (68%) | 8 | 17 |
| 26–50 | 8/25 (32%) | 17 | 25 |
| 51–75 | 6/25 (24%) | 19 | 31 |

{% assign reuse = page.figures[2] %}
{% include paper-figure.html figure=reuse lang="en" %}

At task 50 the curve reaches 25. Subtracting the 17 tasks in the first block leaves eight in the second, or 32% of that block. The vertical gap to the diagonal ends at 75 − 31 = 44 tasks built entirely from existing solvers. Eight tasks used cohesive damage to model the breakdown of material bonds. Six used Hagen–Poiseuille flow to model fluid moving through a tube. [Fig. 10a](https://arxiv.org/pdf/2612.38163v1#page=12)

The share requiring an extension fell by 44 percentage points. Each block has the same size, but the tasks change and their difficulty may change too. The more direct comparison varies access to the library on seven related tasks. The authors report that agents completed the work 5.2% faster with access. They give no timings by task or accounting of human review time. The staircase tells us how often existing code sufficed. The smaller comparison gives the first estimate of time saved. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

### What passed on hardware?

Every solver passed human review. The stricter test asks whether forces, slip thresholds and timing are accurate enough for a policy to maintain control on hardware. The authors tested frozen policies trained in simulation on three tasks of their own under matched conditions. They report no hardware baseline for a policy trained without the solver library. [§6](https://arxiv.org/pdf/2612.38163v1#page=11) · [Fig. 10](https://arxiv.org/pdf/2612.38163v1#page=12)

| Physical task | Successful trials | Success rate |
| --- | ---: | ---: |
| Rotate a lemon in hand for 30 seconds | 30/30 | 100% |
| Peel a cucumber | 19/20 | 95% |
| Scan a medicine box barcode | 8/10 | 80% |

The lemon test involves rotation. The knife in Fig. 7x belongs to a separate simulated slicing task. Likewise, Fig. 10 lists Wuji and Sharpa hands and a Tianji dual-arm system without assigning a device to each score. The authors attribute transfer in part to vision, touch and proprioception, and in part to randomizing friction, mass, stiffness and sensor noise during training. They give no task-specific sensor placement or comparison that switches touch off. A transfer success rate therefore tells us little about the contribution of a particular sensor. [§8](https://arxiv.org/pdf/2612.38163v1#page=13)

## Further Analysis

For a contact task, I would save the demonstration, the discrepancy that prompted a change and the revised replay together so another team can see why the solver exists.

**Limitation (my reading).** The cucumber trials show what the complete system could do, while the effect of changing the contact model remains unknown. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

**Proposed check.** Train policies with the original and revised solvers using identical demonstrations, training budgets and randomization ranges. Compare the frequency of lost contact during replay and peeling success on a fresh set of cucumbers under the same scoring rule.

### Related Papers

- [ExecWorld traces a failed insertion to the orientation of simulated socket openings.](/paper/p/2612.31059/)
- [CoSiT tests what a real robot can reuse from a record of simulated pushes.](/paper/p/2612.34071/)
- [Cléo uses privileged simulator state to teach a camera-based pickup policy.](/paper/p/2612.07934/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이션에서 필러가 정확한 경로를 따라가도 껍질은 엉뚱한 방향으로 찢어질 수 있다. 로봇 동작만 조정하면 이런 물리 모델의 오류가 남는다.
- **기여.** Litchi에서는 coding agent가 접촉과 재료의 거동을 결정하는 식을 수정할 수 있다. 도시의 거리부터 손끝까지 서로 다른 범위를 다루는 시뮬레이터 세 개가 이렇게 만든 코드를 공유한다.
- **Novelty.** 사람이 빠진 물리 현상을 짚으면 agent가 그 현상을 모델링하고 실측값에 맞춰 파라미터를 조정한다. 같은 동작을 다시 실행한 결과는 사람이 검토한다.
- **검증.** 새 solver가 필요했던 과제의 비율은 처음 25개에서 68%, 마지막 25개에서 24%였다. 학습을 마친 policy를 고정해 실물 오이 껍질 벗기기에 투입했을 때는 20회 중 19회 성공했다.
- **한계.** 실물 시험 결과가 나온 과제는 세 가지다. 도시를 가로질러 시장에 다녀온 뒤 집에서 과일 껍질까지 벗기는 연속 과제는 앞으로 검증할 목표다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 오이 껍질 벗기기와 칠판 지우기를 왜 한 줄에 놓았을까

로봇이 필러 날을 오이 표면에서 살짝 띄운 채 한쪽 끝에서 반대쪽 끝까지 움직였다고 해 보자. 손목 경로는 그럴듯해도 오이에는 껍질이 그대로 남는다. 이 동작과 껍질이 벗겨지는 동작을 시뮬레이션에서 구별하려면 날이 이동하는 동안 표면과 접촉을 유지하는지 추적해야 한다. Forge는 오이 껍질 벗기기, 칠판 지우기, 그릇 문지르기를 같은 유형으로 묶는다. 셋 다 도구를 표면에 수직인 방향으로 계속 누르면서 표면을 따라 미끄러뜨려야 한다. [§5.2, Fig. 7](https://arxiv.org/pdf/2612.38163v1#page=9)

비슷한 접촉을 묶어 보면 다른 과제에서 어떤 계산을 가져올 수 있는지가 보인다. **Solver**는 시뮬레이션 시간을 한 단계 진행할 때 물질이 어떻게 반응하는지 계산하는 코드다. LitchiSim은 어떤 물질에 어떤 물리장이 작용하는지를 기준으로 solver를 정리한다. 같은 힘도 부드러운 고체를 늘이거나 얇은 껍질을 갈라 놓을 수 있다. 과일 리치의 껍질을 벗길 때와 택배 봉투를 뜯을 때는 둘 다 얇은 막이 힘을 받아 찢어진다. 도구의 형상이나 물성값, 움직이는 경로가 달라도 막이 찢어지는 원리를 계산하는 코드는 공유할 수 있다. [§5.1](https://arxiv.org/pdf/2612.38163v1#page=7) · [Fig. 6](https://arxiv.org/pdf/2612.38163v1#page=8)

{% assign forge = page.figures[1] %}
{% include paper-figure.html figure=forge lang="ko" %}

### 사람의 시연에서 실물 시험까지

Fig. 7w는 시뮬레이션에서 필러를 당기는 장면을, Fig. 10은 실물에서 시도할 때마다 기록한 성패를 보여 준다. 저자가 여러 과제에 공통으로 적용한 개발 절차를 따라가면 두 장면이 어떻게 이어지는지 알 수 있다. 오이 모델을 실제로 어느 순서로 고쳤는지까지는 공개하지 않았다.

1. **상호작용을 기록한다.** Agent가 처음 받는 자료는 사람이 작업하는 영상이다. 여기에서 물체와 서로 접촉하는 재료를 식별하고 어떤 현상을 계산해야 하는지 고른다. 전체 수집 시스템은 RGB, depth, 촉각, 힘, 소리를 기록한다. 각 과제는 이 중 policy가 읽을 수 있는 관측과 내보낼 수 있는 명령, 초기 조건, reward, episode 종료 조건을 task contract라는 규약에 명시한다. [§3](https://arxiv.org/pdf/2612.38163v1#page=4) · [Fig. 5](https://arxiv.org/pdf/2612.38163v1#page=7)
2. **빠진 현상을 찾는다.** Forge에서는 문헌에 보고된 측정값으로 마찰과 강성의 초깃값을 정한다. 동작을 재생했더니 껍질이 어느 방향으로든 똑같이 쉽게 찢어진다고 해 보자. 과일을 직접 다뤄 본 사람은 섬유를 가로지를 때보다 결을 따라 찢을 때 힘이 덜 든다고 지적할 수 있다. 그러면 agent는 재료가 갈라질 때의 저항이 방향에 따라 달라지도록 식을 추가할 수 있다. 저자들이 사람의 피드백을 설명할 때 든 사례다. 어떤 수정이 오이 과제의 결과에 기여했는지는 따로 밝히지 않았다. [§1](https://arxiv.org/pdf/2612.38163v1#page=2) · [§3.1](https://arxiv.org/pdf/2612.38163v1#page=5)
3. **같은 명령을 다시 실행해 실측값에 맞춘다.** 기록한 명령을 고정한 상태에서 agent가 물리 모델의 파라미터를 바꾼다. 식 2의 목적함수는 시뮬레이션이 예측한 센서값과 실제 측정값의 차이에 가중치를 적용한 제곱 노름의 절반이다. 이를 최소화할 때 미분 가능한 경로에서는 gradient를 쓰고 나머지에서는 정해 둔 범위를 탐색한다. 기록만으로 값을 결정하기 어려운 파라미터에는 문서에 남겨 둔 사전 가정을 유지한다. 모든 방향에 같은 파단 임계값을 쓰는 식이라면 그 값을 아무리 잘 맞춰도 방향에 따른 차이는 생기지 않는다. [식 2](https://arxiv.org/pdf/2612.38163v1#page=5)
4. **시연과 같은 결과가 나오는지 확인한다.** 검토자는 수정한 모델의 실행 결과를 시연 영상과 나란히 놓고 자신이 직접 느꼈던 반응과 대조한다. 어디에 접촉이 생기고 재료의 어느 부분이 힘을 견디지 못하는지 본다. 여전히 반응이 어색하면 그 지적을 반영해 모델을 고치고 다시 실행한다. 새 solver는 이 검토를 통과해야 policy 학습에 쓰인다. 저자들은 시뮬레이션이 전략 선택에 중요한 결과의 차이를 보존하는지 살피는 이 절차를 decision-level verification이라고 부른다. [§3.1](https://arxiv.org/pdf/2612.38163v1#page=5) · [§5.1](https://arxiv.org/pdf/2612.38163v1#page=8)
5. **Policy를 고정해 실물에서 시험한다.** LitchiMimic은 실물 로봇과 같은 형식으로 관측을 받고 명령을 보내는 환경을 여러 개 병렬로 돌려 policy를 학습시킨다. 저자들은 학습을 마친 policy를 고정해 실물 로봇에서 실행했다. 오이 껍질 벗기기에서는 calibration과 policy 선택에서 제외한 실물 시험 20회 중 19회 성공했다. 껍질을 최소한 얼마나 벗겨야 성공인지, 한 번의 실패는 왜 일어났는지 논문에는 나오지 않는다. [§6](https://arxiv.org/pdf/2612.38163v1#page=11) · [Fig. 10](https://arxiv.org/pdf/2612.38163v1#page=12)

### 두 명령 사이에 무엇이 바뀌나

시점 t에서 함수 Φ는 현재까지의 관측과 직전 시점까지의 명령을 합쳐 policy가 사용할 이력을 만든다. Policy가 이 이력을 보고 action을 고르면 함수 G가 그 action과 직전 명령을 받아 이번에 로봇에 보낼 명령을 만든다. 로봇이 실제로 움직인 결과는 다음 관측에 반영될 수 있다. LitchiMimic은 model-free와 model-based 강화학습을 모두 지원한다. 이렇게 얻은 policy와 코드로 직접 작성한 controller가 같은 인터페이스를 쓸 수 있다. 각 실물 과제에 어떤 action 표현과 학습 알고리즘을 썼는지는 명시하지 않았다. [식 1](https://arxiv.org/pdf/2612.38163v1#page=4) · [LitchiMimic](https://arxiv.org/pdf/2612.38163v1#page=8)

Coding agent는 더 긴 시간에 걸쳐 개발을 진행한다. 안쪽 반복에서는 시뮬레이터를 고정하고 policy를 학습한다. 그 바깥에서는 시뮬레이터를 고치고, 가장 바깥에서는 reward나 학습 알고리즘을 바꿀 수 있다. LitchiHarness는 각각의 수정에 사용한 입력과 결과, 수정의 계기가 된 피드백을 버전별로 남긴다. 측정값과 사람의 피드백, 최종 평가를 위해 남겨 둔 실물 시험은 agent가 고칠 수 없다. [Fig. 3](https://arxiv.org/pdf/2612.38163v1#page=4) · [§3.1](https://arxiv.org/pdf/2612.38163v1#page=6)

### 도시에서 손끝 수준의 물리 계산이 필요한 곳은 어디일까

LitchiCore는 Warp로 구현했고 Newton과 호환된다. 세 시뮬레이터는 각각 다음 판단에 영향을 줄 만한 곳에 계산량을 집중한다. 아래 주파수는 제어에 필요한 대략적인 값이다. 명령을 한 번 보낸 뒤 다음 명령을 보내기까지 물리 계산은 시간을 더 잘게 나눠 여러 번 진행할 수 있다. [§4, Table 1](https://arxiv.org/pdf/2612.38163v1#page=6)

| 시뮬레이터 | 제어 빈도 | 시뮬레이션에서 과제에 필요한 정보 |
| --- | --- | --- |
| Pangea | 초당 수회 | AgiBot A3가 맨해튼의 169.5 m 경로를 따라간다. 실내외 공간을 연속으로 잇고 충돌과 문, 엘리베이터를 구현한다. [Fig. 9](https://arxiv.org/pdf/2612.38163v1#page=11) |
| Agora | 약 100 Hz | 쇼핑몰 밖의 먼 건물은 외관과 형상으로 충분하다. 손에 닿는 거치대에는 충돌 형상이 필요하고 직접 쥐는 안내판은 질량 분포와 마찰까지 개별 조정한다. [Fig. 8](https://arxiv.org/pdf/2612.38163v1#page=10) |
| Forge | 약 1 kHz | 작업대에서 손목을 똑같이 돌려도 손가락을 놓은 위치와 쥐는 힘에 따라 병뚜껑이 돌아갈 수도, 손끝이 미끄러질 수도 있다. [Fig. 7q](https://arxiv.org/pdf/2612.38163v1#page=9) |

Agora는 이동부가 움직일 때도 쥔 물체의 물리 상태를 계속 유지한다. 카운터에서 들어 올릴 때 멀쩡했던 컵도 로봇이 방향을 바꾸면 미끄러질 수 있다. 여기까지는 세 환경을 개별적으로 보여 준 사례다. 길을 찾아 시장에 가고 물건을 사서 집까지 옮긴 뒤 껍질을 벗기는 전 과정을 하나의 episode로 잇는 실험은 향후 목표로 제시했다. [§5.3](https://arxiv.org/pdf/2612.38163v1#page=10) · [§7](https://arxiv.org/pdf/2612.38163v1#page=11)

## 실행 조건과 결과

### 계단 모양 그래프를 읽는 법

저자들은 LitchiCore에 과제를 추가한 순서대로 75개를 추적했다. 절반가량은 연구자들이 제안했다. 나머지는 coding agent가 온라인에서 찾은 조작 영상을 바탕으로 구성했다. 과제 하나를 구현하는 데 새 solver가 하나라도 필요하면 그래프가 한 칸 올라간다. 한 과제에 solver 여러 개를 추가해도 한 칸만 올라간다. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

| 추가 순서 | 새 solver가 필요했던 과제 | 기존 solver만 쓴 과제 | 새 solver가 필요했던 과제 누계 |
| --- | ---: | ---: | ---: |
| 1–25 | 17/25 (68%) | 8 | 17 |
| 26–50 | 8/25 (32%) | 17 | 25 |
| 51–75 | 6/25 (24%) | 19 | 31 |

{% assign reuse = page.figures[2] %}
{% include paper-figure.html figure=reuse lang="ko" %}

50번째 과제에서 그래프의 높이는 25다. 첫 구간의 17개를 빼면 둘째 구간에서 새 solver가 필요했던 과제는 8개로, 이 구간 25개의 32%다. 끝점에서는 대각선과 그래프의 높이 차가 75 − 31 = 44가 된다. 이 44개는 기존 solver만으로 구현한 과제 수다. 재료의 결합이 손상되는 과정을 계산하는 cohesive damage 모델은 8개 과제에 쓰였다. 관을 따라 흐르는 유체를 다루는 Hagen–Poiseuille 모델은 6개 과제에 쓰였다. [Fig. 10a](https://arxiv.org/pdf/2612.38163v1#page=12)

첫 구간에서 마지막 구간으로 가면 새 solver가 필요한 비율이 44%포인트 낮아졌다. 구간마다 과제 수는 같지만 과제의 종류가 바뀌고 난도도 달라질 수 있다. 재사용의 효과를 더 직접적으로 본 비교에서는 서로 연관된 과제 7개를 대상으로 라이브러리 사용 여부를 바꿨다. 저자들은 라이브러리를 쓸 수 있을 때 agent가 작업을 5.2% 더 빨리 마쳤다고 보고했다. 과제별 소요 시간과 사람이 검토에 들인 시간의 내역은 공개하지 않았다. 계단 그래프는 기존 코드로 충분했던 빈도를 보여 준다. 절약한 시간의 규모를 가늠할 근거는 7개 과제를 사용한 별도 비교에서 나온다. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

### 실물에서는 무엇을 통과했나

모든 solver는 사람의 검토를 통과했다. 더 엄격한 control-level 시험에서는 policy가 실물에서 제어를 유지할 수 있을 만큼 힘의 크기와 미끄러지기 시작하는 임계값, 반응 시점이 맞는지 본다. 저자들은 자체 과제 세 가지에 대해 시뮬레이션에서 학습한 policy를 고정하고 조건을 맞춰 실물에서 시험했다. 라이브러리 없이 학습한 policy의 실물 성적은 보고하지 않았다. [§6](https://arxiv.org/pdf/2612.38163v1#page=11) · [Fig. 10](https://arxiv.org/pdf/2612.38163v1#page=12)

| 실물 과제 | 성공 횟수 / 시도 횟수 | Success rate |
| --- | ---: | ---: |
| 손안에서 30초 동안 레몬 회전 | 30/30 | 100% |
| 오이 껍질 벗기기 | 19/20 | 95% |
| 약 상자 바코드 읽기 | 8/10 | 80% |

실물에서 확인한 레몬 과제는 손안에서 돌리기다. Fig. 7x에서 칼로 레몬을 써는 장면은 시뮬레이션의 별도 과제다. Fig. 10에 Wuji와 Sharpa의 손, Tianji 양팔 시스템이 나오지만 각 점수가 어느 장비에서 나왔는지 연결해 주지는 않는다. 저자들은 vision, touch, proprioception의 활용과 마찰, 질량, 강성, 센서 잡음에 대한 domain randomization이 전이에 기여했다고 해석한다. 과제별 센서 장착 위치나 촉각 입력을 끈 비교는 제시하지 않았다. 따라서 이 success rate만으로 특정 센서의 기여도를 분리하기 어렵다. [§8](https://arxiv.org/pdf/2612.38163v1#page=13)

## 추가 분석

필자라면 다른 팀이 solver의 필요성을 판단할 수 있도록 시연 원본과 모델 수정 전후의 재생 결과를 보관하고, 어떤 차이를 보고 모델을 고쳤는지도 함께 기록하겠다.

**한계(필자의 판단).** 오이 실물 시험에서는 전체 시스템을 평가했기 때문에 접촉 모델 수정이 기여한 정도를 따로 알 수 없다. [§6](https://arxiv.org/pdf/2612.38163v1#page=11)

**확인 제안.** 수정 전후의 solver에서 같은 시연과 학습 예산, 같은 범위의 domain randomization을 사용해 각각 policy를 학습한다. 동작을 재생할 때 접촉이 끊기는 빈도와 새 오이에서 같은 채점 규칙으로 측정한 껍질 벗기기 성공률을 함께 비교한다.

### 관련 논문

- [ExecWorld는 충전기 삽입 실패를 시뮬레이션 속 콘센트 구멍의 방향까지 추적한다.](/paper/p/2612.31059/)
- [CoSiT는 시뮬레이션에서 상자를 밀어 본 기록이 실제 로봇에 얼마나 도움이 되는지 시험한다.](/paper/p/2612.34071/)
- [Cléo는 시뮬레이터에서만 읽을 수 있는 상태로 카메라를 쓰는 집기 policy를 가르친다.](/paper/p/2612.07934/)
