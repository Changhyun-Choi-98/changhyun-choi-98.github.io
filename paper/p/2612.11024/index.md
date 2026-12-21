---
layout: paper-brief
nav_exclude: true
section: paper
title: "R²SI: Recursive Robot Self-Improvement for Generalizable Embodied Agents"
description: "In R²SI, removing four manipulation guides barely changed RoboDojo’s overall score. Why did the score on eight held-out tasks fall by 17.29 points?"
paper_id: arxiv:2612.11024
permalink: /paper/p/2612.11024/
comment_id: paper-2612.11024
date: 2026-12-21
published_on: 2026-12-07
language: en
comments: true
authors: ["Honglin Zhang", "Xvyuan Liu", "Zhaolu Wang", "Wentao Jiang", "Zhiheng Zheng", "Yuwei Du", "Chunjia Zhu", "Zinuo Zhang", "Changxi Wen", "Shengyuan Wang", "Xiaoqian Qi", "Xin Jin", "Zhaokun Yue", "Haisheng Su", "Wei Wu", "Fengli Xu", "Chen Gao", "Yong Li"]
affiliations: ["Tsinghua University", "Manifold AI", "Xi’an Jiaotong University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2612.11024v2
aliases: ["R2SI", "WorldScape-R2SI", "Recursive Robot Self-Improvement", "ICL-RAG"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.11024v2
  - label: Code
    url: https://github.com/manifoldai-research/R2SI
  - label: Flash and Memory checkpoints
    url: https://huggingface.co/manifoldai-research/WorldScape-R2SI
  - label: Earlier project demos (October 2026)
    url: https://r2si.worldscape.io/
summary: "R²SI revises the instructions and Python tools a robot uses across tasks while keeping its models frozen. Removing four manipulation guides left the main RoboDojo score almost unchanged but cost 17.29 points on eight tasks held out from development."
summary_ko: "R²SI는 모델 가중치를 고정하고 여러 과제에 공통으로 쓰는 지침과 Python 도구를 고친다. 조작 지침 네 개를 빼도 RoboDojo 종합 점수는 거의 같았지만 개발에서 제외한 여덟 과제에서는 17.29점이 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.embodied-ai, contribution.method, contribution.system, system.rua, system.code-as-policy, system.hierarchical-policy, agent.code-generation, agent.tool-use, agent.skill-library, agent.replanning, agent.failure-recovery, agent.self-verification, goal.generalization, goal.success-improvement]
featured_tags: [system.code-as-policy, agent.skill-library, bench.robodojo, transfer.cross-embodiment-transfer, bench.robocasa365]
conditions:
  - label: "RoboDojo · GPT-6 Astra composes Python cells with native tools and a frozen reactive policy · 46 variants"
    source: "§§3.1–3.4 and 4.1–4.3, Fig. 2, Table 2, §4.5 for the ARX X5 arms"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.planner, role.verifier, role.executor, mechanism.iterative-refinement, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.gripper-command, execution.closed-loop, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "ICL-RAG · one reference selected from 3,500 simulation and 1,800 physical demonstrations"
    source: "§3.2, Eqs. 1–2 and Fig. 3"
    tags: [methodrole.proposed-method, mechanism.retrieval, datasource.simulation-data, datasource.real-world-data, datasource.robot-demonstrations, dataunit.episode, annotation.language-instruction, taskgen.retrieval]
  - label: "RoboDojo · local motions delegated to a reactive policy trained without Open tasks"
    source: "§3.3, Eqs. 4–5 and §4.1"
    tags: [methodrole.proposed-method, system.reactive-policy, role.controller, evalenv.simulation, bench.robodojo, execution.action-chunking, execution.closed-loop, modality.language, modality.proprioception, split.task-split]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "RoboDojo · reported GPT-6 Astra agent"
    source: "§4.2, Table 2, Generalist Agents"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "RoboDojo · authors’ standalone policy model"
    source: "§§3.3, 4.1–4.2, Table 2, Policy Models"
    tags: [methodrole.baseline, system.reactive-policy, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "RoboDojo · initial harness before cross-episode revision"
    source: "§4.3, Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, metric.task-score]
  - label: "RoboDojo · eight Open tasks excluded from revision and selection · cross-instruction images only"
    source: "§§3.2, 3.4, 4.1 and 4.3, Fig. 4b"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, transfer.cross-task-transfer, exposure.held-out, exposure.zero-shot, unseen.unseen-task, unseen.unseen-instruction, split.task-split, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "RoboDojo · remove four manipulation guides or four planning and delegation guides"
    source: "§4.4, Table 3, groups A and B"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.task-score]
  - label: "RoboDojo · remove the retrieved demonstration and keep all guidance and tools"
    source: "§4.4, Table 3, without ICL reference"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, probe.controlled-ablation, probe.example-removal, statistics.paired-trials, protocol.closed-loop-rollout, metric.task-score]
  - label: "RoboCasa365 · initial library on a single Panda without retrieval or reactive control"
    source: "§4.5, Table 4, Initial"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.robocasa365, armcount.single-arm, armmodel.franka-panda, probe.matched-baseline, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboCasa365 · evolved library on a single Panda · ten kitchen tasks after identical interface adaptation"
    source: "§4.5, Table 4, Evolved"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.robocasa365, armcount.single-arm, armmodel.franka-panda, object.articulated-object, scenario.multi-stage, transfer.cross-embodiment-transfer, evalcoverage.multi-task-evaluation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "WorldScape-R2SI release · XPolicyLab adapter and post-trained Flash and Memory checkpoints"
    source: "Authors’ GitHub README and Hugging Face WorldScape-R2SI model card"
    tags: [release.open-code, release.evaluation-code, release.open-weights, repro.evaluation-script, family.wam, trainstage.post-training, action.joint-position, bench.robodojo]
figures:
  - image: /paper/p/2612.11024/images/fig2-harness.png
    alt:
      en: "A bottle pick runs in a Python cell. The Recursion Agent compares a proposed edit with the current library across tasks."
      ko: "Python cell에서 병을 집는 과정과 Recursion Agent가 여러 과제에서 수정안과 기존 library를 비교하는 구조."
    caption:
      en: "The blue loop can recover an empty grasp within one episode. Follow the orange arrow back to the shared skills to see where an accepted change reaches future episodes."
      ko: "파란색 경로에서는 한 episode 안에서 빈 grasp를 복구한다. 주황색 화살표를 따라가면 채택한 수정이 다음 episode의 공통 skill에 반영되는 지점이 보인다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.11024v2#page=5
  - image: /paper/p/2612.11024/images/fig3-retrieval.png
    alt:
      en: "A garment-folding reference is selected once. Each decision combines those keyframes with a fresh observation and earlier tool results."
      ko: "옷 접기 시연을 한 번 고른 뒤 매번 같은 keyframe에 새 관측과 이전 도구의 실행 결과를 결합하는 과정."
    caption:
      en: "The pink strip stays fixed while the live frames below change. In the lower right, a failed policy call leads to a new estimate of the sleeve location."
      ko: "분홍색 띠의 시연은 고정되고 그 아래 현재 영상은 바뀐다. 오른쪽 아래 코드에서는 policy 호출이 실패하면 소매 위치를 다시 구한다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.11024v2#page=6
  - image: /paper/p/2612.11024/images/fig4-checkpoints.png
    alt:
      en: "The four-category score rises early as the separate Open score drops to 40.31 and then recovers to 69.13."
      ko: "네 범주 종합 점수가 오르는 초반에 Open 점수는 40.31까지 내려갔다가 마지막에 69.13으로 회복한다."
    caption:
      en: "Compare the orange dots at the same number of completed development episodes. The left blue line is a rolling estimate. On the right the line joins individual Open evaluations. Both vertical axes have breaks."
      ko: "같은 수의 개발 episode를 마친 시점끼리 주황색 점을 비교한다. 왼쪽 파란 선은 이동 추정치이고 오른쪽은 Open 평가 시점들을 이은 선이다. 두 세로축 모두 중간 구간을 생략했다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.11024v2#page=11
---

## At a Glance

- **Problem.** A robot can correct a missed grasp and still repeat the mistake when it encounters a new task. Which part of a successful retry should carry over?
- **Contribution.** R²SI revises one set of instructions, Python tools and execution settings across tasks. The reasoning model and reactive policy keep their weights throughout revision.
- **Novelty.** The robot reads one demonstration for the current episode. A second agent examines many completed episodes and compares proposed changes to shared procedures under matched starts.
- **Evidence.** On eight RoboDojo tasks excluded from development, the initial system scored 55.00 and the final one scored 69.13, with 60.00% success. Removing four manipulation guides in a separate paired test cost 17.29 points on those tasks.
- **Limitation.** The improvement includes changes to the reasoning schedule. Both the two-arm evaluation and the transfer to a single Franka Panda took place in simulation.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Which part of a grasp can another task use?

The gripper closes and the arm rises. A cup that should be on its way to a shelf is still on the table. The authors suggest two lessons from this example. A better approach angle might solve this particular grasp. A short test lift to see whether the object moves with the gripper could also prevent an empty trip when packing a box. The second lesson comes with a way to tell when to act on it. [§1, p. 1](https://arxiv.org/pdf/2612.11024v2#page=1)

R²SI calls the collection of instructions, callable tools and execution settings a **harness**. The **Robot Agent** uses one fixed version for the entire episode. It can change a program and try again during that episode. Afterward the program and its workspace are cleared. The **Recursion Agent** reviews records from several episodes and can change the harness used by future programs. A new task can thus inherit a test for an empty gripper even if its objects, poses and goal differ from the ones that motivated the test. [§3.1, pp. 4–5](https://arxiv.org/pdf/2612.11024v2#page=4)

### A fixed example and a moving sleeve

In Figure 3 the instruction is to fold a garment. The Robot Agent, acting as the student, receives an initial head-camera image and searches a fixed library of 3,500 simulated and 1,800 real demonstrations. Each candidate gets **0.8 times the similarity between instructions plus 0.2 times the similarity between initial images**. Each similarity is a dot product of normalized embeddings. If two recordings have the same instruction, the image term favors the more similar starting scene. The highest-scoring complete episode is selected once, before the first decision. [§3.2, Eqs. 1–2, p. 5](https://arxiv.org/pdf/2612.11024v2#page=5)

The system prepares 16 reference images labeled by camera and frame. For a simulated example with the same instruction, it samples around gripper opening and closing and summarizes the recorded joints in words. This tells the agent which arm moved first, how high it went, how far it moved and how it tilted. An example with a different instruction supplies images alone. Every Open task falls in that second case. On every planning request the reference stays at the front while older live views drop out. The student never receives the raw sequence of joint states from the demonstration. [Fig. 3, p. 6](https://arxiv.org/pdf/2612.11024v2#page=6)

{% assign retrieval = page.figures[1] %}{% include paper-figure.html figure=retrieval lang="en" %}

Now the two simulated ARX X5 arms have to act on the garment in front of them. They supply head and two wrist RGB views plus joint and gripper state. The camera calibration and robot description supply geometry and kinematics. Gripper state comes from proprioception. The interface lists no separate tactile stream. The student combines the instruction and live observations with the fixed reference, earlier decisions and results, written guidance and an API description. Eight skills are always present and three more can be read on demand. The library exposes 35 public methods across 16 entries. [§3.3, Eq. 3](https://arxiv.org/pdf/2612.11024v2#page=6) · [§4.1, p. 9](https://arxiv.org/pdf/2612.11024v2#page=9) · [§4.5, p. 11](https://arxiv.org/pdf/2612.11024v2#page=11)

Each decision produces one Python cell through `python(checklist, code)`. A call inside the cell waits for its result, so an ordinary conditional can handle a failure before the language model sees the next image. In Figure 3 the first call delegates a short motion to `robo.policy` with the `flash` profile. **The sleeve may have moved even if the call failed.** When the call returns a false success flag, the same cell locates the sleeve again and passes its new position to the pick routine. The reference images stay fixed, but the policy call has invalidated earlier assumptions about the scene and what the gripper holds. The figure illustrates this branch and gives no final score for the pictured fold. [Fig. 3](https://arxiv.org/pdf/2612.11024v2#page=6) · [§3.3, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7)

### Who checks the result?

The authors trained the reactive policy on official RoboDojo data excluding Open. It takes current images, robot state and the original instruction verbatim. The plan, demonstration and skills stay with the agent. Equation 4 represents the output as a chunk of **m consecutive actions**. The policy uses native observations during its bounded call and can run without a model decision at every control step. The paper leaves the numeric chunk length and training loss unspecified. The [released model card](https://huggingface.co/manifoldai-research/WorldScape-R2SI) describes absolute joint control for the X5 and a history of up to 24 chunks for Memory. That limit tells us how far back the policy can look. The number of actions within each chunk is a separate parameter.

The student can select `flash` for a visible target with generous tolerance or `memory` for motions that depend on recent views. Compatible repeated calls retain policy history. A different instruction or an intervening motion resets it. For a precise insertion, a required contact pose or matching a moving target, the default route uses geometric tools. One cell can mix the routes. [§3.3, Eqs. 4–5, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7)

Take the pick routine after the sleeve is located. It checks reachability at grasp and set-down, corrects the aim from the wrist view, and can retry a blocked approach from above or with a narrower jaw opening. It can close again after a miss. Code checks whether the gripper width settles and how wide it is after a short lift. The cell returns a **receipt**, a record of individual call results, output, errors, native steps and fresh images after motion or on request. The agent can then judge whether to advance or replan. RoboDojo counts waits and recovery against the same task budget and closes the episode. A locally successful pick can still end with only partial task credit. [§3.3, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7) · [§4.1, pp. 8–9](https://arxiv.org/pdf/2612.11024v2#page=8)

### What survives the end of an episode?

The teacher compares code, images, receipts and outcomes across tasks. An episode record also identifies its starting state, harness version and action budget. The teacher can change how the system presents a demonstration, while the source library and ranking rule stay fixed. A repeated empty grasp can motivate a conditional retry. A long object that repeatedly collides in transit can motivate a path and speed check using its measured extent. Each proposal is tested against the current version on selected development tasks with matching starts, including tasks where the edit could undo earlier gains. The decision considers progress, completion, valid execution, action cost and failure modes. The teacher may retain, revise or reject a change. Even rejected proposals remain in its record. Equations 6 and 7 describe this comparison without giving a universal numerical threshold. [§3.4, p. 8](https://arxiv.org/pdf/2612.11024v2#page=8)

An earlier example makes the decision concrete. In the authors’ **October project demonstration**, the robot has to align three blocks with a ruler in 200 steps. One revision keeps the gripper open and pushes the ruler. If a short push fails to move it, the wrist view helps check finger height before another attempt. The team tested candidates on the same eight layouts, rejecting three revisions before version 4 became the first to finish all eight within budget. This example documents the earlier release. The December paper keeps both models fixed during revision and evaluates the shared harness separately. [Project case II, align_blocks](https://r2si.worldscape.io/) · [§3.1, p. 5](https://arxiv.org/pdf/2612.11024v2#page=5)

[SEEK’s coin-grasp repair](/paper/p/2611.33915/) carries a verified operation into another layout of the same task. R²SI starts with an existing library and tests whether shared revisions help even when the next instruction lies outside the development set.

## Evidence

### Three comparisons have three different starting points

The main RoboDojo evaluation uses held-out layouts for 46 simulated variants. Generalization has 12 standard and 12 randomized variants, and these halves carry equal weight. Precision and Long-Horizon have eight each, Memory six. **Overall** averages those four categories equally. **Score** measures progress on a 0–100 scale. **Success rate (SR)** counts completed tasks in percent. An unsuccessful episode keeps its progress credit. Open consists of eight further tasks scored separately. The paper reports the numbers of tasks and variants but omits the number of evaluation episodes per variant, so the rates cannot be converted into exact trial counts. [§4.1, pp. 8–9](https://arxiv.org/pdf/2612.11024v2#page=8)

| RoboDojo simulation · two ARX X5 arms | Score | SR | Comparison |
| --- | ---: | ---: | --- |
| Authors’ reactive policy alone | 32.54 | 26.01% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| Reported GPT-6 Astra agent | 27.63 | 20.36% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| Initial R²SI on the four main categories | 56.69 | Unreported | [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10) |
| Final R²SI on the four main categories | 70.85 | 63.13% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| Initial → final R²SI on eight Open tasks | 55.00 → 69.13 | Final 60.00% | [Fig. 4b](https://arxiv.org/pdf/2612.11024v2#page=11) |

First, the difference from the reported Astra agent is 43.22 Score points and 42.77 percentage points of success, calculated from Table 2. This compares complete systems with a common reasoning model. The [earlier Astra study](/paper/p/2609.24170/) averaged five groups including Open, so its published 22.48% answers a different question. Table 2 places R²SI first in its generalist group. SOLVE scored 79.50 in the separate group that allows task-specific design or privileged information. [§4.2 and Table 2](https://arxiv.org/pdf/2612.11024v2#page=9)

Second, the initial R²SI already had retrieval, tools and guidance. Its gain to the final version is **14.16 Score points**. The reasoning schedule changed alongside the harness. The final student sees three independently prepared checklists and uses extra-high reasoning effort on its first two decisions and up to five replanning decisions after a failed goal. The gain includes that allocation of computation. [§4.1](https://arxiv.org/pdf/2612.11024v2#page=9) · [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10)

{% assign progress = page.figures[2] %}{% include paper-figure.html figure=progress lang="en" %}

Each step in Figure 4 counts a completed development execution. A teacher revision can span many executions. The rolling curve keeps the last five scores per variant and carries earlier estimates forward for unobserved variants. Its final 71.21 differs from the independent frozen evaluation of 70.85. At step 407 the main checkpoint was already near 66.8 while Open had fallen to 40.31. Open reached 52.81, 65.00 and 69.13 at steps 801, 1,226 and 1,630. These probes never guided reflection, editing or version selection. A promising early gain on familiar tasks would have hidden a loss on new ones. [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10) · [Fig. 4](https://arxiv.org/pdf/2612.11024v2#page=11)

### Why four missing guides can disappear in the average

Third, Table 3 pairs each ablation with a fresh control on the same tasks and initial conditions. Use **68.09 Overall and 75.00 Open** as the starting scores here. Group A contains four guides covering grasps, placement, pushing or pressing objects into place, and turning or tilting them. Group B covers planning and step economy, timing, two-arm coordination and policy delegation. Each text removal keeps retrieval, executable tools and model settings fixed. The last row disables retrieval alone. All entries are Score points. [§4.4](https://arxiv.org/pdf/2612.11024v2#page=10) · [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

| Paired RoboDojo test | Overall | Generalization | Precision | Long-Horizon | Memory | Open |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Full system | 68.09 | 61.11 | 52.71 | 66.88 | 91.67 | 75.00 |
| Remove A | 68.11 | 49.24 | 69.79 | 67.29 | 86.11 | 57.71 |
| Remove B | 65.42 | 60.90 | 48.54 | 71.67 | 80.56 | 61.67 |
| Remove reference | 64.51 | 59.31 | 46.88 | 60.21 | 91.67 | 74.79 |

Removing manipulation guidance raised Precision by 17.08 points while Open fell by 17.29 points. **Open has zero weight in Overall.** The cancellation takes place among the four main categories. The gain on Precision and a small increase on Long-Horizon offset losses on Generalization and Memory. Within Generalization, randomized layouts fell from 61.25 to 43.75. The remaining code could still run the same grasp checks. The comparison measures the effect of providing instructions for tools that stay available. [§4.4, pp. 10–11](https://arxiv.org/pdf/2612.11024v2#page=10)

Removing group B cost Memory 11.11 points but improved Long-Horizon by 4.79. Removing the demonstration cost Long-Horizon 6.67 and Precision 5.83, with a loss of just 0.21 on Open. The latter is a test of images from a different instruction. It leaves open what a matching demonstration would have contributed on those tasks. [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

### Which procedures travel to a different arm?

In RoboCasa365, a MuJoCo kitchen simulation, both versions received the same camera, kinematics and control adaptation for one Franka Panda. The authors disabled retrieval and the reactive policy in both versions. Adaptation used no target-task execution feedback. The two versions ran from matching initial conditions, and a returned score of at least 100 counted as success. The ten tasks received equal weight. Trial counts per task are unspecified. [§4.5](https://arxiv.org/pdf/2612.11024v2#page=11) · [Table 4](https://arxiv.org/pdf/2612.11024v2#page=12)

| RoboCasa365 simulation · single Panda | Initial SR | Evolved SR | Change in percentage points |
| --- | ---: | ---: | ---: |
| Multi-stage tasks | 45.0% | 62.5% | +17.5 |
| Articulated objects | 46.7% | 56.7% | +10.0 |
| Basic transport or activation | 100.0% | 100.0% | 0.0 |
| All ten tasks | 62.0% | 72.0% | +10.0 |

Opening cabinets and raising a mixer head improved, while opening a drawer regressed. The ten-point increase measures the combined effect of the revised tools and guidance after interface adaptation. [ASPIRE’s physical YAM experiment](/paper/p/2607.00272/) allowed debugging on the target robot. That distinction matters when estimating how much practice a transfer will require. [Table 4 discussion](https://arxiv.org/pdf/2612.11024v2#page=12)

## Further Analysis

A useful way to reuse a repair is to record the observation that should trigger it, then test both the failed operation and tasks that previously worked. The cost of missing a regression is visible in the opposing changes in Precision and randomized layouts. [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

**Limitation (my reading).** With all executable tools available in every row, the table leaves the contribution of the grasp check itself unresolved.

**Proposed check.** Cross the presence of the written grasp rule with the availability of its executable check on identical layouts, holding the reasoning budget fixed, and record empty lifts, recoveries, extra actions and final success.

### Related Papers

- [How Kinex uses a wrist depth check to verify a grasp during transport and tests a shared library on kitchen tasks](/paper/p/2612.12448/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 한 번 헛잡은 뒤 다음 시도에서 물체를 집어도, 과제가 바뀌면 같은 실수를 되풀이할 수 있다. 성공한 재시도에서 어떤 부분을 남겨야 할까?
- **기여.** R²SI는 여러 과제에 공통으로 쓰는 지침, Python 도구, 실행 설정을 고친다. 수정하는 동안 reasoning model과 reactive policy의 가중치는 고정한다.
- **Novelty.** 로봇은 현재 episode에 참고할 시연을 하나 고른다. 별도의 agent는 여러 episode의 실행 기록을 검토하고 같은 초기 조건에서 공통 절차의 수정안을 기존 버전과 비교한다.
- **검증.** 개발에서 제외한 RoboDojo의 Open 여덟 과제에서 초기 55.00점이 최종 69.13점으로 올랐고 최종 success rate는 60.00%였다. 별도의 짝지은 실험에서 조작 지침 네 개를 빼자 같은 과제군에서 17.29점이 떨어졌다.
- **한계.** 초기 대비 개선 폭에는 추론에 연산을 배분하는 방식의 변화도 포함된다. 두 팔을 쓴 주 평가와 Franka Panda 한 팔로 옮긴 전이 평가는 모두 시뮬레이션에서 진행했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 컵을 헛잡고 나서 다른 과제에 가져갈 수 있는 것

Gripper를 닫고 팔을 들어 올렸다. 선반으로 옮겨야 할 컵은 여전히 탁자 위에 있다. 저자들은 이 예에서 두 가지 교훈을 구분한다. 접근 각도를 바꾸면 지금 놓인 컵을 집을 수 있다. 물체를 살짝 들어 올려 gripper와 함께 움직이는지 확인하는 절차를 남기면, 상자를 채울 때도 빈손으로 이동하는 일을 막을 수 있다. 두 번째 교훈에는 다음 과제에서 언제 개입할지 알려 주는 관측 조건이 들어 있다. [§1, p. 1](https://arxiv.org/pdf/2612.11024v2#page=1)

R²SI는 지침과 호출 가능한 도구, 실행 설정을 묶어 **harness**라고 부른다. 로봇이 과제를 한 번 시도하는 episode 동안 **Robot Agent**는 처음에 받은 버전을 유지한다. 도중에 프로그램을 고쳐 다시 시도할 수 있고, episode가 끝나면 프로그램과 작업 공간은 초기화된다. **Recursion Agent**는 여러 episode의 기록을 모아 다음 프로그램들이 공통으로 쓸 harness를 고친다. 덕분에 물체의 종류와 위치, 작업 목표가 모두 달라져도 다음 과제에 빈 grasp를 가려내는 절차를 넘길 수 있다. [§3.1, pp. 4–5](https://arxiv.org/pdf/2612.11024v2#page=4)

### 시연은 그대로인데 소매가 움직였다면

Figure 3의 지시는 옷을 접으라는 것이다. 학생 역할의 Robot Agent는 머리 카메라의 첫 영상과 지시문을 받아 시뮬레이션 시연 3,500개와 실물 시연 1,800개를 모은 고정 library를 검색한다. 각 후보에 대해 **지시문 유사도에 0.8을 곱한 값과 첫 영상 유사도에 0.2를 곱한 값**을 더한다. 각 유사도는 정규화한 embedding 두 개의 내적으로 구한다. 지시문이 같은 시연이 여럿이면 첫 장면이 더 비슷한 쪽이 앞선다. 첫 결정을 내리기 전에 점수가 가장 높은 완전한 episode 하나를 고르면 검색은 끝난다. [§3.2, Eqs. 1–2, p. 5](https://arxiv.org/pdf/2612.11024v2#page=5)

선택한 시연에서 카메라와 frame을 표시한 참조 영상 16장을 준비한다. 같은 지시를 수행한 시뮬레이션 시연이면 gripper가 열리고 닫힌 시점 주변에서 영상을 뽑고 관절 궤적을 글로 요약한다. 어느 팔이 먼저 움직였는지, 얼마나 높이 들고 멀리 움직였는지, 어떻게 기울였는지 알 수 있다. 지시가 다르면 영상만 제공한다. Open 과제 여덟 개는 모두 이 경우에 속한다. 계획을 요청할 때마다 같은 시연을 입력 앞에 붙이고 오래된 관측 영상은 덜어낸다. 시연에서 기록한 관절 상태의 원본 시퀀스는 모델 입력에서 제외한다. [Fig. 3, p. 6](https://arxiv.org/pdf/2612.11024v2#page=6)

{% assign retrieval = page.figures[1] %}{% include paper-figure.html figure=retrieval lang="ko" %}

이제 시뮬레이션의 ARX X5 두 팔이 눈앞의 옷을 접어야 한다. 머리 카메라 한 대와 양쪽 손목 카메라의 RGB 세 장, 관절과 gripper의 상태를 읽는다. 카메라 보정값과 로봇 모델에서 장면의 기하 관계와 팔의 운동학을 구한다. Gripper 상태는 로봇 자체에서 읽는 proprioception에 속하며 이 입력 구성에는 별도 촉각 신호가 없다. 학생은 지시문과 현재 관측에 고정된 시연, 직전까지의 판단과 실행 결과, 공통 지침 및 API 설명을 합친다. 항상 읽는 skill이 여덟 개이고 필요할 때 세 개를 더 읽을 수 있다. 실행 library는 16개 항목에 걸쳐 35개 public method를 제공한다. [§3.3, Eq. 3](https://arxiv.org/pdf/2612.11024v2#page=6) · [§4.1, p. 9](https://arxiv.org/pdf/2612.11024v2#page=9) · [§4.5, p. 11](https://arxiv.org/pdf/2612.11024v2#page=11)

학생은 한 번 판단할 때마다 `python(checklist, code)`로 Python cell 하나를 실행한다. Cell 속 호출은 결과가 돌아올 때까지 기다린다. 그 덕에 언어 모델이 다음 영상을 읽기 전에 코드 안의 조건문으로 실패를 처리할 수 있다. Figure 3의 첫 호출은 `robo.policy`의 `flash` 설정으로 짧은 동작을 맡긴다. **호출이 실패해도 소매는 이미 움직였을 수 있다.** 성공 여부를 나타내는 값이 거짓이면 같은 cell에서 소매를 다시 찾고 새로 측정한 위치를 집기 함수에 넘긴다. 시연 영상은 그대로 두지만 policy 호출 직전의 장면과 무엇을 쥐고 있는지에 대한 이전 판단은 무효로 처리한다. 이 그림은 실패 분기를 설명하는 예시다. 저자는 그림 속 옷 접기 시도의 최종 점수는 보고하지 않았다. [Fig. 3](https://arxiv.org/pdf/2612.11024v2#page=6) · [§3.3, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7)

### 동작을 마친 뒤 누가 결과를 확인하나

짧은 구간을 맡는 reactive policy는 Open을 제외한 RoboDojo 공식 데이터로 미리 학습했다. 현재 영상과 로봇 상태, 사용자 지시문 원문을 입력으로 받는다. 계획, 시연, skill은 agent 쪽에 남는다. 식 4에서 policy의 출력은 **연속된 동작 m개를 묶은 action chunk**다. 위임한 구간에서 policy는 환경이 매 step 돌려주는 관측을 쓰며, 제어 주기마다 언어 모델을 부를 필요가 없다. 논문은 실제 chunk 길이와 학습 loss를 명시하지 않는다. [공개 모델 카드](https://huggingface.co/manifoldai-research/WorldScape-R2SI)는 X5의 절대 관절 위치 제어와 Memory가 유지하는 최대 24개 chunk의 이력을 설명한다. 이 수는 과거 맥락을 얼마나 보존하는지 나타내며 chunk 하나의 동작 수는 따로 정해진다.

눈에 보이는 목표가 하나이고 허용 오차가 크면 `flash`를, 직전 장면을 기억해야 하는 동작에는 `memory`를 쓸 수 있다. 서로 이어지는 호환 가능한 호출은 policy 이력을 보존한다. 중간에 다른 동작을 실행하거나 지시가 바뀌면 이력을 초기화한다. 정밀 삽입, 정해진 자세로 접촉하기, 움직이는 표적과 동작을 맞추기에는 기하 계산을 쓰는 도구를 우선한다. 하나의 cell에서 두 경로를 섞을 수도 있다. [§3.3, Eqs. 4–5, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7)

소매를 다시 찾은 뒤 부르는 집기 함수를 보자. 물체를 집는 곳과 내려놓을 곳에 팔이 닿는지 검사하고 손목 영상으로 조준을 보정한다. 접근 경로가 막히면 위에서 다시 접근하거나 gripper를 덜 벌린 채로 재시도한다. 헛잡으면 다시 닫을 수 있다. 코드는 gripper 폭이 안정되는지, 살짝 들어 올린 뒤에도 폭이 얼마나 남는지 확인한다. Cell은 호출별 결과와 출력, 오류, 실제로 실행한 step 수, 이동 직후 또는 요청 시 받은 새 영상을 **receipt**라는 실행 기록으로 돌려준다. 이때 agent가 다음 단계로 넘어갈지 다시 계획할지 판단한다. RoboDojo는 대기와 복구 동작도 과제별 동작 한도에서 차감하고 episode를 종료한다. 소매를 잡는 데 성공해도 옷 접기를 끝내지 못하면 부분 점수만 남을 수 있다. [§3.3, p. 7](https://arxiv.org/pdf/2612.11024v2#page=7) · [§4.1, pp. 8–9](https://arxiv.org/pdf/2612.11024v2#page=8)

### 한 번의 시도가 끝나면 무엇이 남나

교사 역할의 Recursion Agent는 여러 과제에서 나온 코드, 영상, receipt와 최종 결과를 비교한다. 각 episode에는 초기 상태와 harness 버전, 동작 한도도 기록돼 있다. 시연을 골라 보여 주는 형식은 고칠 수 있고, 검색 대상과 순위를 매기는 규칙은 고정한다. 빈 grasp가 반복되면 잡힌 상태를 확인하고 조건에 따라 재시도하는 규칙을 제안할 수 있다. 긴 물체를 옮길 때마다 부딪힌다면 이번 장면에서 잰 길이를 기준으로 경로와 속도를 점검하는 규칙을 생각할 수 있다. 수정안은 개발 과제 중 일부를 골라 기존 버전과 같은 초기 조건에서 실행한다. 이전에 되던 동작이 망가질 만한 과제도 포함한다. 과제 진척도와 완료 여부, 실행 유효성, 동작 비용과 실패 유형을 보고 채택하거나 수정하거나 기각한다. 기각한 안도 다음 검토를 위해 남긴다. 식 6과 7은 이 절차를 나타내며 모든 수정에 통용되는 하나의 수치 기준을 제시하지 않는다. [§3.4, p. 8](https://arxiv.org/pdf/2612.11024v2#page=8)

저자들이 **10월에 먼저 공개한 프로젝트 시연**에는 채택 과정이 구체적으로 나온다. 200 step 안에 자를 이용해 블록 세 개를 정렬하는 과제다. 수정한 규칙은 gripper를 벌린 채 자를 밀도록 한다. 짧게 밀어도 자가 움직이지 않으면 다시 시도하기 전에 손목 영상으로 손가락 높이를 확인한다. 같은 배치 여덟 개에서 후보들을 시험해 수정안 세 개를 기각했다. 버전 4에서 처음으로 여덟 배치를 모두 한도 안에 끝냈다. 이 사례는 이전 공개판의 기록이다. 12월 논문은 수정 중 두 모델을 고정하고 여러 과제가 공통으로 쓰는 harness를 별도로 평가했다. [프로젝트 사례 II, align_blocks](https://r2si.worldscape.io/) · [§3.1, p. 5](https://arxiv.org/pdf/2612.11024v2#page=5)

[SEEK가 동전 grasp를 고친 과정](/paper/p/2611.33915/)에서는 검증한 절차를 같은 과제의 새 배치로 가져간다. R²SI는 기존 library에서 출발해, 개발에 쓰지 않은 지시가 들어왔을 때도 공통으로 고친 절차가 도움이 되는지 묻는다.

## 검증 결과

### 세 가지 비교의 출발점이 다르다

RoboDojo의 주 평가는 개발에서 쓰지 않은 배치로 시뮬레이션 과제 46개 변형을 시험한다. Generalization은 표준 배치 12개와 무작위 배치 12개를 절반씩 반영한다. Precision과 Long-Horizon이 각각 8개이고 Memory가 6개다. **Overall**은 이 네 범주를 같은 비중으로 평균한다. **Score**는 과제가 얼마나 진행됐는지 0~100점으로 나타낸다. **Success rate(SR)**는 과제를 완료한 비율이다. 끝까지 성공하지 못해도 진행한 만큼의 점수는 남는다. Open 여덟 과제는 별도로 채점한다. 논문에는 과제와 변형의 수가 나오지만 각 변형을 몇 episode씩 평가했는지는 나오지 않아 성공률에서 정확한 성공 횟수를 역산할 수 없다. [§4.1, pp. 8–9](https://arxiv.org/pdf/2612.11024v2#page=8)

| RoboDojo 시뮬레이션 · ARX X5 두 팔 | Score | SR | 근거 |
| --- | ---: | ---: | --- |
| 저자들의 reactive policy 단독 | 32.54 | 26.01% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| 공개 GPT-6 Astra agent | 27.63 | 20.36% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| 네 범주의 초기 R²SI | 56.69 | 미보고 | [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10) |
| 네 범주의 최종 R²SI | 70.85 | 63.13% | [Table 2](https://arxiv.org/pdf/2612.11024v2#page=9) |
| Open 여덟 과제의 초기 → 최종 R²SI | 55.00 → 69.13 | 최종 60.00% | [Fig. 4b](https://arxiv.org/pdf/2612.11024v2#page=11) |

첫째, Table 2를 기준으로 필자가 계산한 공개 Astra agent와의 차이는 Score 43.22점, success rate 42.77%p다. 같은 reasoning model을 사용하는 완성된 두 시스템의 차이다. [Astra를 처음 평가한 연구](/paper/p/2609.24170/)는 Open을 포함해 다섯 범주를 평균했기 때문에 그 연구의 성공률 22.48%는 집계 범위가 다르다. Table 2에서 R²SI가 가장 높은 점수를 얻은 범위는 generalist 그룹이다. 과제별 전용 설계나 특권 정보를 허용한 별도 그룹에서는 SOLVE가 79.50점을 받았다. [§4.2와 Table 2](https://arxiv.org/pdf/2612.11024v2#page=9)

둘째, 초기 R²SI에도 시연 검색과 도구, 지침이 이미 있었다. 여기서 최종 버전까지 **Score가 14.16점** 올랐다. 이 기간에는 harness와 함께 추론에 연산을 배분하는 일정도 달라졌다. 최종 버전은 독립적으로 만든 초기 checklist 세 개를 학생에게 보여준다. 처음 두 번의 판단과 목표 달성에 실패한 뒤 최대 다섯 번의 재계획에는 추론 강도를 extra-high로 높인다. 14.16점에는 이 설정을 바꾼 영향도 들어 있다. [§4.1](https://arxiv.org/pdf/2612.11024v2#page=9) · [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10)

{% assign progress = page.figures[2] %}{% include paper-figure.html figure=progress lang="ko" %}

Figure 4에서 가로축은 개발 과제의 실행을 몇 번 마쳤는지 나타낸다. 교사가 한 번 수정하는 동안 여러 번 실행할 수 있다. 왼쪽 이동 추정치는 변형마다 최근 점수 다섯 개를 사용하고 이번에 관측하지 않은 변형은 이전 추정치를 유지한다. 마지막 추정치 71.21점과 최종 버전을 고정해 독립 평가한 70.85점은 구분해야 한다. 407회 시점에 주 평가 점수는 벌써 약 66.8점이었지만 Open은 40.31점까지 내려갔다. 이후 801회, 1,226회, 1,630회에 Open은 각각 52.81점, 65.00점, 69.13점이 됐다. Open 결과는 원인 분석이나 수정, 버전 선택에 쓰지 않았다. 개발 과제의 초반 상승세만 보면 새 과제에서 한동안 성능이 떨어진 사실을 놓친다. [§4.3](https://arxiv.org/pdf/2612.11024v2#page=10) · [Fig. 4](https://arxiv.org/pdf/2612.11024v2#page=11)

### 조작 지침 네 개를 뺐는데 왜 평균은 거의 같을까

셋째, Table 3은 조건마다 과제와 초기 상태를 맞춘 대조군을 따로 둔다. 여기서 출발점은 **Overall 68.09점과 Open 75.00점**이다. 그룹 A는 집기, 놓기, 밀기·누르기·끼우기, 회전·기울이기를 다룬 조작 지침 네 개다. 그룹 B에는 계획과 동작 수 절약, 타이밍, 두 팔의 역할 분담, policy 위임에 관한 지침이 있다. 각 그룹의 지침을 뺄 때 시연 검색, 실행 도구, 모델 설정은 그대로 유지했다. 마지막 행은 시연 검색만 끈 조건이다. 표에 있는 수치는 모두 Score다. [§4.4](https://arxiv.org/pdf/2612.11024v2#page=10) · [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

| RoboDojo 짝지은 실험 | Overall | Generalization | Precision | Long-Horizon | Memory | Open |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 전체 구성 | 68.09 | 61.11 | 52.71 | 66.88 | 91.67 | 75.00 |
| A 제거 | 68.11 | 49.24 | 69.79 | 67.29 | 86.11 | 57.71 |
| B 제거 | 65.42 | 60.90 | 48.54 | 71.67 | 80.56 | 61.67 |
| 시연 제거 | 64.51 | 59.31 | 46.88 | 60.21 | 91.67 | 74.79 |

조작 지침을 빼자 Precision은 17.08점 올랐고 Open은 17.29점 떨어졌다. **Overall에서 Open의 가중치는 0이다.** 실제로 상쇄가 일어난 곳은 주 평가의 네 범주 안이다. Precision의 상승과 Long-Horizon의 소폭 상승이 Generalization과 Memory의 하락을 메웠다. Generalization 안에서도 무작위 배치 점수는 61.25에서 43.75까지 떨어졌다. 조작 지침을 빼도 기존에 구현된 grasp 확인 코드는 계속 부를 수 있었다. 따라서 여기서 측정한 값은 같은 도구를 쓸 수 있을 때 사용 지침을 제공한 효과다. [§4.4, pp. 10–11](https://arxiv.org/pdf/2612.11024v2#page=10)

그룹 B를 빼면 Memory가 11.11점 떨어지는 동안 Long-Horizon은 4.79점 올랐다. 시연을 빼면 Long-Horizon은 6.67점, Precision은 5.83점 떨어졌지만 Open의 하락 폭은 0.21점이었다. Open에서 제거한 시연은 다른 지시를 수행한 영상뿐이었다. 똑같은 지시의 시연이 있었다면 이 과제들에서 얼마나 도움이 됐을지는 알 수 없다. [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

### 한 팔로 바꾸면 어떤 절차가 남을까

MuJoCo 기반 주방 시뮬레이션인 RoboCasa365에서는 Franka Panda 한 팔에 맞춰 카메라와 운동학, 제어 인터페이스를 두 버전에 동일하게 적용했다. 두 조건 모두 시연 검색과 reactive policy를 껐다. 인터페이스를 맞추는 동안 대상 과제를 실행한 피드백도 쓰지 않았다. 같은 초기 상태에서 두 버전을 실행하고 반환 점수가 100 이상이면 성공으로 판정했다. 전체 성공률에는 열 과제를 같은 비중으로 반영했다. 과제별 반복 횟수는 명시하지 않았다. [§4.5](https://arxiv.org/pdf/2612.11024v2#page=11) · [Table 4](https://arxiv.org/pdf/2612.11024v2#page=12)

| RoboCasa365 시뮬레이션 · Panda 한 팔 | 초기 SR | 수정 후 SR | 차이(%p) |
| --- | ---: | ---: | ---: |
| 여러 단계로 구성된 과제 | 45.0% | 62.5% | +17.5 |
| 관절이 있는 물체 조작 | 46.7% | 56.7% | +10.0 |
| 기본 운반 또는 기기 작동 | 100.0% | 100.0% | 0.0 |
| 열 과제 전체 | 62.0% | 72.0% | +10.0 |

수납장 문을 열거나 믹서 헤드를 들어 올리는 성공률은 높아졌지만 서랍 열기는 오히려 떨어졌다. 전체 10%p 개선은 같은 인터페이스로 옮긴 뒤 수정된 도구와 지침을 함께 적용한 효과다. [ASPIRE의 실물 YAM 실험](/paper/p/2607.00272/)에서는 대상 로봇에서 직접 디버깅하는 과정도 허용했다. 새 로봇에 옮길 때 추가 연습이 얼마나 필요할지 따지려면 이 차이를 함께 봐야 한다. [Table 4 해설](https://arxiv.org/pdf/2612.11024v2#page=12)

## 추가 분석

다른 과제에 가져갈 수정이라면 어떤 관측에서 그 규칙을 적용할지 기록하고, 실패한 동작과 이전에 성공하던 과제를 함께 시험할 만하다. Precision과 무작위 배치의 점수가 반대 방향으로 움직인 결과는 회귀 검사를 건너뛸 때 무엇을 놓치는지 보여준다. [Table 3](https://arxiv.org/pdf/2612.11024v2#page=11)

**한계(필자의 판단).** 모든 조건에 실행 도구를 남겼으므로 이 표만으로는 grasp 확인 함수 자체의 기여를 분리하기 어렵다.

**확인 제안.** 같은 배치와 추론 예산에서 grasp 지침의 유무와 확인 함수의 사용 가능 여부를 교차한 네 조건을 만들고, 빈손으로 들어 올린 횟수와 복구 횟수, 추가 동작 수, 최종 성공률을 기록해 볼 수 있다.

### 관련 논문

- [Kinex가 손목 depth로 운반 중 grasp를 확인하고 주방 과제에서 공통 library를 검증한 방법](/paper/p/2612.12448/)
