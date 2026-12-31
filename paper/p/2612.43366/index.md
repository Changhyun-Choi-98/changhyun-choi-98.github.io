---
layout: paper-brief
nav_exclude: true
section: paper
title: "E5prit: Explore, Envision, Execute, Evaluate, and Evolve in 4D for Robot-Use Agents"
description: "E5prit checks whether a mug will stay on a rack before letting go. On RoboDojo, its practiced programs used an LLM in 1.8% of test episodes and reached 92.83% success."
paper_id: "arxiv:2612.43366"
permalink: /paper/p/2612.43366/
comment_id: "paper-2612.43366"
date: 2026-12-31
published_on: 2026-12-27
language: en
comments: true
authors: ["Lingwei Dang", "Yang Liu", "Hanzhang Tu", "Tianshun Han", "Zhenhao Zhang", "Ying Chai", "Zhanfeng Liao", "Jiajun Zhang", "Chenghong Li", "Rong Zhang", "Hongwen Zhang", "Yuxiang Zhang", "Wenbin Ning", "Kaida Shi", "Pang Xiao", "Yibing Zhou", "Wei Min", "Yebin Liu", "Qingyao Wu"]
affiliations: ["ShadowAI", "South China University of Technology", "Tsinghua University", "Beijing Normal University", "Tianjin University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2612.43366v2
aliases: ["E5prit", "E5prit-RUA", "E5prit-RSI", "4D WAM", "4D contract", "RoboDojo"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.43366v2
  - label: Project
    url: https://e5prit.github.io/
summary: "E5prit predicts whether a mug will stay on the rack, then checks the same condition after release. On RoboDojo, fresh programs reached 96.98% success, while practiced programs reached 92.83% and called an LLM in 1.8% of test episodes."
summary_ko: "E5prit는 머그컵을 놓기 전에 걸이에 걸려 있을지 예측하고, 놓은 뒤 같은 조건으로 결과를 확인한다. RoboDojo에서 매번 새로 짠 프로그램의 success rate는 96.98%였고, 미리 연습한 프로그램은 92.83%를 기록하면서 시험 episode의 1.8%에서만 LLM을 불렀다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.failure-detection, topic.3d-perception, topic.representation-learning, contribution.method, contribution.model, contribution.system, artifact.policy, artifact.encoder, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.failure-recovery, agent.self-verification, goal.generalization, goal.compute-efficiency]
featured_tags: [system.rua, family.wam, agent.self-verification, agent.failure-recovery, bench.robodojo]
conditions:
  - label: "4D geometry autoencoder · frozen π4 with content and motion compression"
    source: "§§3.2, 3.4, Eq. 3, Fig. 3, pp. 5–6 and 8"
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder, adapt.frozen-backbone, adapt.module-addition, role.state-estimator, objective.reconstruction, frame.world-frame, cameraview.multi-view, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.training-source, bench.robotwin-2-0, bench.vlabench, bench.robodojo, traincoverage.multi-embodiment-training]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "4D WAM · frozen VLM and 4D GAE, demonstrated actions and rigid-body displacements from simulation"
    source: "§§3.2 and 3.4, Eqs. 4–6, Fig. 3, pp. 5–6 and 8. Data also include LIBERO-Plus."
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, adapt.input-extension, adapt.module-addition, family.vlm, family.wam, family.world-model, family.action-model, mechanism.rectified-flow, mechanism.regression, backbone.transformer, backbone.mlp, fusion.cross-attention, objective.velocity-prediction, objective.forward-dynamics, learning.imitation-learning, learning.supervised-learning, annotation.action-label, annotation.object-pose, modality.language, frame.world-frame, execution.action-chunking, cameraview.multi-view, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.training-source, bench.robotwin-2-0, bench.vlabench, bench.robodojo, traincoverage.multi-embodiment-training]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "E5prit-RUA · GPT-6.3 Astra writes a fresh program for each simulated RoboDojo episode"
    source: "§§3.1–3.4, 4.1–4.3, Algorithm 1, Tables 2, 3 and A1, Appendix A.2, Boxes A1–A5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, family.wam, role.planner, role.executor, role.verifier, role.critic, agent.episodic-memory, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, action.joint-position, action.gripper-command, frame.world-frame, execution.closed-loop, execution.event-triggered-control, execution.action-chunking, task.grasping, task.regrasping, task.pick-and-place, task.insertion, task.folding, task.pouring, object.rigid-object, object.deformable-object, object.occlusion, scenario.multi-stage, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "E5prit-RSI · practice and validation of code revisions on RoboDojo before deployment"
    source: "§§3.3–3.4 and 4.3, Algorithm 2, Eq. 9, Figs. 4, 5 and A1, Table 1"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, mechanism.iterative-refinement, evalenv.simulation, bench.robodojo, armcount.bimanual, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, split.scene-split, transfer.cross-task-transfer, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "E5prit-RSI · frozen task programs with on-demand repairs on RoboDojo test layouts"
    source: "§§3.1–3.4 and 4.1–4.3, Algorithm 1, Tables 2, 3 and A1, Fig. 5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, family.wam, role.planner, role.executor, role.verifier, role.critic, agent.episodic-memory, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, action.joint-position, action.gripper-command, frame.world-frame, execution.closed-loop, execution.event-triggered-control, execution.action-chunking, task.grasping, task.regrasping, task.pick-and-place, task.insertion, task.folding, task.pouring, object.rigid-object, object.deformable-object, object.occlusion, scenario.multi-stage, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, split.scene-split, exposure.held-out, unseen.unseen-layout, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "Standalone 4D WAM · learned policy on RoboDojo"
    source: "§4.2, Tables 2 and A1"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.robodojo, armcount.bimanual, execution.action-chunking, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "HERON-WorldRUA and KnowinAgent-Uni Lite · standard agent track leaderboard"
    source: "Table 2, §4.2"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, bench.robodojo, armcount.bimanual, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "HexaShell · leaderboard comparison outside standard RoboDojo rules"
    source: "Table 2, §4.2"
    tags: [methodrole.baseline, system.rua, evalenv.simulation, bench.robodojo, armcount.bimanual, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "Six contact-rich tasks · cumulative program, library, 4D state and WAM comparison"
    source: "§4.4 and Table 4, pp. 10–11. Last row includes code revisions."
    tags: [methodrole.ablation, family.wam, evalenv.simulation, bench.robodojo, armcount.bimanual, task.insertion, task.folding, object.deformable-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.task-score]
figures:
  - image: "/paper/p/2612.43366/images/fig1-mug.png"
    alt:
      en: "A mug falls after release on the left. A predicted fall changes the action on the right."
      ko: "왼쪽은 손을 펴자 머그컵이 떨어지고, 오른쪽은 낙하를 예측해 동작을 바꾼다."
    caption:
      en: "The cross at Envision marks a predicted fall. The check at Evaluate belongs to the alternative action. The authors drew this sequence and the call timelines as illustrations."
      ko: "Envision의 ×는 예상한 낙하다. Evaluate의 ✓는 다른 동작을 실행한 결과다. 저자가 동작 순서와 LLM 호출 시점을 설명하려고 그린 예시다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.43366v2#page=2"
  - image: "/paper/p/2612.43366/images/fig3-4d-wam.png"
    alt:
      en: "Patch geometry, content and motion feed the action transformer and a point response head."
      ko: "Patch의 위치와 내용, 움직임이 action transformer와 point response head로 전달되는 구조"
    caption:
      en: "Follow the blue arrow from the action head to forward kinematics. The lower branch uses the proposed motion to predict where each point will go."
      ko: "Action head에서 forward kinematics로 내려가는 파란 화살표를 따라가 보자. 아래쪽 모듈은 제안한 동작을 입력받아 각 점이 어디로 갈지 계산한다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.43366v2#page=6"
  - image: "/paper/p/2612.43366/images/fig5-practice.png"
    alt:
      en: "RoboDojo success and progress across practice rounds, with test runtime by dimension"
      ko: "연습 라운드에 따른 RoboDojo success rate와 score, 평가 영역별 시험 실행 시간"
    caption:
      en: "Read the solid line in (a) for success and the dashed line for score. In (b), tasks with more than eight rounds are resampled. Panel (c) shows the distribution of task times at deployment."
      ko: "(a)에서 실선은 success rate, 점선은 score다. (b)에서는 여덟 라운드가 넘는 과제를 여덟 지점으로 다시 표시했다. (c)는 배포 시 과제별 실행 시간의 분포다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.43366v2#page=10"
---

## At a Glance

- **Problem.** The arm can reach a mug rack without a collision and still drop the mug the moment the fingers open.
- **Contribution.** E5prit tests whether the mug will stay on the rack before release and checks whether it actually stayed there afterward.
- **Novelty.** A world action model (WAM) predicts how points on the mug will move. A program applies the same physical conditions, called a 4D contract, to the predicted and observed motion.
- **Evidence.** Across 34 simulated RoboDojo tasks, writing code each episode achieved 96.98% success. Reusing programs refined in practice achieved 92.83% and cut mean test time from 800 to 120 seconds per episode.
- **Limitation.** Practice costs extra model calls before testing. The authors report no physical robot trials, and the practiced program struggled when many blocks moved together.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What happens if the robot lets go now?

Imagine pausing just before the gripper opens in the right half of Figure 1. The wrist has brought the handle to a peg. While the gripper still bears the weight, a mug that will stay up and one that will fall can look much the same. The decision depends on what happens **after the fingers let go**. The authors illustrate that decision with a schematic. They report measured results for hanging mugs separately in Table A1. [Fig. 1](https://arxiv.org/pdf/2612.43366v2#page=2) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

A language model in the Thinker role breaks the instruction into steps and specifies what must hold during each one. An Engineer writes the code. Each condition relates objects over a span of time, with a tolerance for measurement error. A transport step can require the gripper to hold the mug until release. The next step requires the rack to support it afterward. Conditions that still apply carry forward, so hanging another mug cannot undo an earlier placement. The paper gives the relation in this example but leaves the exact tolerances and duration unspecified. [§3.1](https://arxiv.org/pdf/2612.43366v2#page=4) · [§3.4](https://arxiv.org/pdf/2612.43366v2#page=8)

The program first has to find the same mug again in each view. It combines calibrated RGB images with the state of the two arms and records the center, size and orientation of an object under a persistent ID. A detector may return that mug first in one frame and third in the next. The code can bind both measurements to the same ID and sort them by time. The resulting history describes three spatial dimensions plus time in a fixed world frame. [Boxes A1–A2](https://arxiv.org/pdf/2612.43366v2#page=17)

When the fingers hide a grasped object, the program moves its estimate with the gripper. An obscured object sitting elsewhere keeps its last position with declining confidence. The program can move a wrist camera to get another look. The Critic returns **undecided** if the object cannot be located confidently. It reports a violation only after a relation fails for several consecutive states. A single ambiguous frame need not trigger a repair. [Eq. 2](https://arxiv.org/pdf/2612.43366v2#page=4) · [§3.3](https://arxiv.org/pdf/2612.43366v2#page=6)

### How does the model predict a fall?

A 4D geometry autoencoder compresses recent views using a frozen π4 backbone. For each image patch it stores a three-coordinate position averaged over the reconstructed points, 48 values for content and 16 for motion. The decoder reconstructs color and local shape from content and the displacement to the next frame from motion. Training encourages the content of a particular surface to stay constant as it moves. This lets the model carry the appearance of the handle along with its changing position. [Eq. 3](https://arxiv.org/pdf/2612.43366v2#page=5)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

First the action transformer proposes a short sequence of arm and gripper commands. Its cross-attention layers read the instruction and images encoded by a frozen vision-language model. Pooling gives extra weight to patches near either gripper. The transformer combines this information with proprioception and feeds it to the action tokens and output head. During training, rectified flow interpolates between a Gaussian noise sample a₀ and a demonstrated sequence a₁. At each sampled point the model minimizes squared error against the velocity a₁ − a₀. At inference it uses the learned field to turn noise into a proposed action sequence. [Eq. 4](https://arxiv.org/pdf/2612.43366v2#page=5)

Next the point response head asks where the mug would go **given those commands**. Forward kinematics tells it how a point would move if rigidly attached to either gripper. A small network assigns weights to those possibilities and to remaining still. It adds a learned correction scaled by one minus the stationary weight. For example, a stationary weight of 0.9 leaves just 10% of that correction. A point on the rack can stay put while a point on the mug takes a path that neither hand follows. Adding the displacement for each future instant to the current position gives a trajectory the Critic can test. [Fig. 3 and Eqs. 5–6](https://arxiv.org/pdf/2612.43366v2#page=6)

The displacement targets come from simulator poses. Each training point follows the rigid body it belongs to during a demonstration. The training sources include RoboTwin 2.0, VLABench, LIBERO-Plus and public RoboDojo demonstrations. Both the geometry encoder and the WAM are frozen for evaluation. Thus even the version that skips practice on RoboDojo has learned from demonstrations on that benchmark. [Training targets](https://arxiv.org/pdf/2612.43366v2#page=6) · [Preparation](https://arxiv.org/pdf/2612.43366v2#page=8)

### Which action reaches the robot?

In Figure 1 the model predicts a fall, so the program rejects that release while it still holds the mug. It switches to a motion primitive computed from the measured geometry and checks reachability and collisions before executing it. In the drawing the mug stays on the rack after this second choice. We never see the outcome of the rejected command. Its predicted fall and the observed success belong to **different actions**. [Fig. 1](https://arxiv.org/pdf/2612.43366v2#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.43366v2#page=5)

Even a favorable prediction has a second hurdle. For each source of motion the program looks up past success on every required relation and takes the lowest rate. The WAM must at least tie the primitive on that minimum. As an illustration, suppose the WAM has rates of 99% and 80% on two required relations, while the primitive has 88% on both. The WAM has the higher average, but the program compares 80% with 88% and chooses the primitive. These numbers illustrate the rule. [Eq. 7](https://arxiv.org/pdf/2612.43366v2#page=7)

The code excerpts show how a command can still be stopped. The dry run checks up to eight actions by default without advancing the simulator. This is a limit in the example code. The model section leaves the prediction horizon H symbolic. Each 14-dimensional command specifies joint targets and gripper openings. The code checks joint limits, the size of a jump from the measured angles and potential collisions along an interpolated path. If the third command would open the fingers during transport, the check can report two valid steps and a veto for the whole proposal. During execution the controller checks each command against fresh measurements. It can stop if the arm strays outside the allowed region, drops its load or stalls. A veto after two executed steps returns `partial_vetoed`. Those two steps have already changed the scene. [Box A3](https://arxiv.org/pdf/2612.43366v2#page=18) · [Boxes A4–A5](https://arxiv.org/pdf/2612.43366v2#page=19)

After the move the Critic tests the same contract on the observed history. A predicted pass followed by a fall for the executed WAM action flags both a failed placement and a prediction error. If the program can recover, for example by grasping again, it retries and repeats the check within budget. Only an unresolved verdict with no programmed recovery left calls the LLM Repairer. It receives the unmet relation, the 4D state and recent images. It can supply information or write a short repair under the same contract. The RUA instructions require five settling steps, visual verification and a check of the arm readings before declaring completion. [Algorithm 1 and Eq. 8](https://arxiv.org/pdf/2612.43366v2#page=7) · [Box A1](https://arxiv.org/pdf/2612.43366v2#page=17)

### What survives until the next attempt?

E5prit-RUA starts each episode with general skills, tools and a record of WAM reliability. Its new program and repairs expire when the episode ends. With recursive self-improvement (RSI), practice begins with programs written by RUA. The Thinker reads traces of actions, states and verdicts. If every contract passed yet the benchmark marked the task a failure, the program may have left a requirement out. Revising that requirement addresses a different problem from correcting an inaccurate prediction. [Fig. 4 and Algorithm 2](https://arxiv.org/pdf/2612.43366v2#page=7)

Engineers test competing revisions on practice layouts. To replace the current program on separate validation layouts, a candidate must gain more layouts than it loses and stay within a cap on those losses. A gain means that only the candidate succeeds on a layout. A loss means that only the old program succeeds. The benchmark judges success independently of the program’s own checks. Later tasks can inherit hardware properties along with the general tools. Each task keeps its own winning program. After development, repairs during a test episode leave the stored program unchanged. [Table 1 and Eq. 9](https://arxiv.org/pdf/2612.43366v2#page=8)

## Evidence

### How often did the agent need a language model?

The authors ran the official RoboDojo simulator and scoring code locally. The agent controlled two arms using calibrated multi-view RGB and proprioception. All LLM roles used GPT-6.3 Astra. The test covered at least ten layouts per task. The authors report 34 tasks across Generalization, Long-horizon, Precision and Memory. They averaged tasks within each group, then gave each group a quarter of the total. In Generalization they first averaged standard and randomized settings. Multiplying the overall success rate by a guessed number of episodes would give an unreliable count. [§4.1 and Tables 2–3](https://arxiv.org/pdf/2612.43366v2#page=9) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

| RoboDojo simulation | Success rate | Score with partial credit | Mean seconds per test episode | Episodes using an LLM |
| --- | ---: | ---: | ---: | ---: |
| Standalone 4D WAM | 29.48% | 36.42 | — | — |
| E5prit-RUA, fresh program | 96.98% | 97.77 | 800 | 100% |
| E5prit-RSI, practiced program | 92.83% | 94.78 | 120 | 1.8% |

RUA calls the LLM to write code even in an episode that goes perfectly. RSI can load the program and finish without a call. The difference between the two rows is 4.15 percentage points of success and 680 seconds per episode. The lower block of Table 3 asks a narrower question. On tasks where RSI still used a Repairer, counting only episodes with a call, the mean fell from 43.3 calls for RUA to 1.2 for RSI. Applying 1.2 to every RSI test episode would charge the system for calls it never made. The table also excludes the cost of practice. [§4.3](https://arxiv.org/pdf/2612.43366v2#page=10)

{% assign practice = page.figures[2] %}{% include paper-figure.html figure=practice lang="en" %}

RSI rose from 60.25% to 92.83% success across the plotted rounds. Its first program had to handle many layouts, while RUA could tailor one to the scene in front of it. The final averages still hide opposite results. For sweeping blocks RUA reached 100% and RSI 44%. For playing the xylophone the order reversed at 80% and 100%. [Fig. 5](https://arxiv.org/pdf/2612.43366v2#page=10) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

For the standard track, Table 2 lists HERON-WorldRUA at 85.87 points, 11.90 behind RUA. In a separate group that includes agents with benchmark practice, HexaShell scored 89.80, 4.98 behind RSI. These are public leaderboard entries alongside local E5prit runs. The authors give no matched episode counts for those pairs. The [path check for a pen in WorldRUA](/paper/p/2612.29099/) and [HexaShell’s preview of two arms near a button](/paper/p/2610.23479/) illustrate what geometry alone can rule out. A collision-free approach still leaves the fate of a released object open. [Table 2](https://arxiv.org/pdf/2612.43366v2#page=9)

### How much did prediction help the mug?

The authors also built up a program on six contact-rich tasks. Read down the middle column to follow the mug example, then compare the last column for all six. These are progress scores on a 100-point scale. [Table 4](https://arxiv.org/pdf/2612.43366v2#page=10) · [§4.4](https://arxiv.org/pdf/2612.43366v2#page=11)

| Cumulative changes in RoboDojo simulation | Hang mugs | Six-task mean |
| --- | ---: | ---: |
| Single GPT-6.3 Astra program | 11.7 | 12.2 |
| Add experience library | 76.1 | 54.2 |
| Add rule-based 4D state | 85.6 | 78.1 |
| Add 4D WAM and final program revisions | 91.6 | 92.8 |

The biggest jump for hanging mugs came from the library, which supplied tools and reusable motions. The last step added 6.0 points for mugs and 14.7 on average. The final row also includes program revisions, so the six-task comparison cannot isolate the benefit of checking a predicted outcome. The WAM also supplies actions. For folding clothes it replaced nearly the whole scripted routine. The score there rose from 73.2 to 93.6. Table 4 gives no per-row trial counts. [Table 4 and caption](https://arxiv.org/pdf/2612.43366v2#page=10) · [Folding example](https://arxiv.org/pdf/2612.43366v2#page=11)

For the practiced mug program, Table A1 pairs the 91.6 score with **86% success** and a mean time of 116 seconds. The fresh program reached 100% success in 1,013 seconds on average. The first pair shows why partial progress matters. Neither figure tells us how often the Critic correctly predicted a fall before release. [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

## Further Analysis

The useful record to keep for each release is the proposed action, the action actually sent and both verdicts. That distinction prevents a successful alternative from being counted as proof that the rejected action would have failed.

**Proposed check.** In simulation, save the state just before release, replay both choices from the same state and compare how often the mug stays up after a fixed settling interval. This would test the decisions behind [Figure 1](https://arxiv.org/pdf/2612.43366v2#page=2) directly.

### Related Papers

- [How KARD checks a shirt grasp by lifting the cuff and watching the fabric move](/paper/p/2612.01893/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 팔이 어디에도 부딪히지 않고 머그컵을 걸이까지 가져가도 손가락을 펴는 순간 컵이 떨어질 수 있다.
- **기여.** E5prit는 컵이 걸이에 남을지 놓기 전에 예측하고, 놓은 뒤에는 실제로 걸려 있는지 확인한다.
- **Novelty.** World action model(WAM)이 컵 표면의 점들이 움직일 경로를 예측한다. 프로그램은 예상 경로와 관측 경로에 4D contract라는 물리 조건을 똑같이 적용한다.
- **검증.** RoboDojo 시뮬레이션 34개 과제에서 매번 새로 코드를 짜면 success rate가 96.98%였다. 미리 연습한 프로그램을 쓰면 92.83%였고, 시험 episode당 평균 시간은 800초에서 120초로 줄었다.
- **한계.** 연습 단계에서 모델 호출 비용이 더 든다. 여러 블록이 함께 움직일 때는 연습한 프로그램도 어려움을 겪었다. 실물 로봇 실험은 보고되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 지금 손을 펴면 컵이 어디로 갈까?

그림 1 오른쪽에서 gripper가 열리기 직전에 장면을 멈춰 보자. 로봇은 컵 손잡이를 걸이의 막대까지 가져왔다. 아직 gripper가 무게를 받치고 있으니 막대에 잘 걸린 컵과 곧 떨어질 컵이 비슷하게 보일 수 있다. 손을 펴도 되는지 결정하려면 **컵의 무게가 걸이로 넘어가는 순간**을 내다봐야 한다. 저자들은 이 판단을 그림으로 설명했다. 실제로 머그컵을 거는 과제의 평가 결과는 Table A1에 따로 실었다. [Fig. 1](https://arxiv.org/pdf/2612.43366v2#page=2) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

먼저 Thinker 역할을 맡은 언어 모델이 지시를 여러 단계로 나누고, 각 단계에서 어떤 조건이 성립해야 하는지 정한다. Engineer가 이를 코드로 옮긴다. 각 조건은 물체 사이에 어떤 관계가 언제부터 언제까지 유지돼야 하는지, 측정 오차를 얼마나 허용할지 담는다. 예컨대 컵을 옮기는 동안에는 놓을 때까지 손에 들고 있어야 한다. 놓은 뒤에는 걸이가 컵을 받쳐야 한다. 다음 컵을 걸 때도 앞서 걸어 둔 컵을 떨어뜨리면 안 되므로 여전히 유효한 조건은 다음 단계에 남긴다. 이 예에서 저자들은 검사할 관계를 제시했지만 허용 오차와 유지 시간의 구체적인 값은 밝히지 않았다. [§3.1](https://arxiv.org/pdf/2612.43366v2#page=4) · [§3.4](https://arxiv.org/pdf/2612.43366v2#page=8)

조건을 검사하려면 시점이 달라져도 같은 컵을 찾을 수 있어야 한다. 프로그램은 보정된 여러 카메라의 RGB 영상과 두 팔의 상태를 읽는다. 물체의 중심과 크기, 방향은 고유 ID 아래에 기록한다. 한 프레임에서 첫 번째로 검출된 컵이 다음 프레임에서 세 번째로 검출되더라도 같은 ID에 두 관측을 연결할 수 있다. 시간순으로 정리하면 고정된 world frame 안에서 물체가 어디에 있었고 어떻게 움직였는지 알 수 있다. 공간 세 축에 시간을 더한 이 기록이 4D state다. [Boxes A1–A2](https://arxiv.org/pdf/2612.43366v2#page=17)

손가락에 가려진 컵은 잡고 있는 동안 gripper를 따라 움직인다고 본다. 다른 곳에 놓인 물체가 보이지 않으면 마지막으로 측정한 위치를 유지하되 시간이 지날수록 신뢰도를 낮춘다. 필요하면 손목 카메라를 옮겨 다시 본다. 조건을 판정하는 코드인 Critic은 물체의 위치가 불확실하면 **판정 보류**를 뜻하는 `undecided`를 반환한다. 관계가 여러 시점에 걸쳐 연속으로 깨져야 위반으로 판정한다. 한 프레임에서 컵이 잘 보이지 않았다고 곧바로 수정을 요청할 필요는 없다. [Eq. 2](https://arxiv.org/pdf/2612.43366v2#page=4) · [§3.3](https://arxiv.org/pdf/2612.43366v2#page=6)

### 모델은 컵이 떨어질지 어떻게 예측할까?

4D geometry autoencoder는 여러 카메라에서 얻은 최근 영상을 동결한 π4 backbone에 넣고, 작은 영상 조각인 patch마다 token 하나를 만든다. 복원한 점들의 3차원 좌표를 평균해 patch의 위치로 삼는다. 표면의 내용은 48개 값, 움직임은 16개 값으로 압축한다. Decoder는 전자에서 색과 주변 형상을, 후자에서 다음 시점까지의 변위를 복원한다. 같은 표면이 움직여도 그 내용을 나타내는 값은 유지되도록 학습한다. 덕분에 컵 손잡이의 위치가 바뀌어도 그 지점이 어떤 모양이었는지 다시 만들 필요가 없다. [Eq. 3](https://arxiv.org/pdf/2612.43366v2#page=5)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

먼저 action transformer가 두 팔과 gripper에 보낼 짧은 명령 묶음인 action chunk를 제안한다. Cross-attention 층은 동결한 vision-language model이 지시와 영상에서 뽑은 정보를 읽는다. 두 gripper 중 어느 한쪽에 가까운 patch일수록 큰 가중치를 주어 모은 뒤, 로봇이 스스로 읽은 관절 상태 등 proprioception과 결합한다. 이 정보는 transformer 안의 action token과 마지막 출력부 양쪽에 들어간다. [Eq. 4](https://arxiv.org/pdf/2612.43366v2#page=5)

명령을 학습하는 방식은 rectified flow다. Gaussian noise로 뽑은 명령열 a₀와 시연에서 가져온 명령열 a₁을 잇는 직선 위에서 중간값을 고른다. 모델이 그 지점에서 예측한 속도와 목표 속도 a₁ − a₀ 사이의 제곱 오차를 줄인다. Inference에서는 학습한 속도장을 따라 noise에서 출발해 실행 후보가 될 명령열을 얻는다.

이제 point response head가 **그 명령대로 움직이면** 컵이 어디로 갈지 예측한다. 먼저 forward kinematics로 각 gripper가 지나갈 위치와 방향을 구한다. 컵 표면의 한 점이 왼손이나 오른손에 단단히 붙어 움직인다면 각각 얼마나 이동할지 계산할 수 있다. 작은 신경망이 그 점이 제자리에 머물 가능성과 각 손을 따라갈 가능성에 가중치를 준다. 여기에 학습한 보정량을 더하는데, 정지 가중치가 클수록 보정량은 작아진다. 예를 들어 정지 가중치가 0.9라면 보정량의 10%만 더한다. 걸이의 점은 그대로 있고 컵의 점은 어느 손도 따라가지 않는 방향으로 움직이는 경우를 표현할 수 있다. 현재 위치에 미래 각 시점까지의 변위를 더하면 Critic이 검사할 경로가 나온다. [Fig. 3과 Eqs. 5–6](https://arxiv.org/pdf/2612.43366v2#page=6)

변위의 정답은 시뮬레이터가 시연 중에 기록한 강체의 위치와 방향에서 얻는다. 한 점이 어느 강체의 표면에 속하는지 정하고 그 강체를 따라 움직였을 때의 위치를 계산한다. 학습에는 RoboTwin 2.0, VLABench, LIBERO-Plus와 RoboDojo의 공개 시연을 썼다. 평가할 때는 geometry encoder와 WAM을 모두 동결했다. 따라서 RoboDojo에서 별도 연습을 하지 않는 버전도 이 benchmark의 공개 시연을 모델 학습에 사용했다. [변위의 학습 목표](https://arxiv.org/pdf/2612.43366v2#page=6) · [§3.4 준비 과정](https://arxiv.org/pdf/2612.43366v2#page=8)

### 어떤 동작을 실제로 실행할까?

그림 1에서는 컵이 떨어질 것으로 예측하자 프로그램이 손을 펴라는 명령을 기각한다. 이때 로봇은 아직 컵을 쥐고 있다. 대신 실측한 물체의 위치와 크기로 계산한 기본 동작인 motion primitive를 고른다. 팔이 목표에 닿을 수 있는지, 경로에 충돌이 없는지 확인한 뒤에 실행한다. 그림에서는 이렇게 바꾼 동작으로 컵이 걸이에 남는다. 처음에 기각한 명령을 그대로 보냈다면 어떻게 됐을지는 관측하지 못했다. 예상한 낙하와 관측한 성공은 **서로 다른 동작**에 해당한다. [Fig. 1](https://arxiv.org/pdf/2612.43366v2#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.43366v2#page=5)

예측을 통과한 동작에도 한 가지 기준이 더 있다. 프로그램은 WAM과 primitive가 이번에 필요한 관계들을 과거에 각각 얼마나 자주 만족했는지 살핀다. 각 방식에서 가장 낮은 성공률을 하나씩 뽑아 비교한다. 예를 들어 두 조건에서 WAM의 성공률이 99%와 80%이고 primitive는 둘 다 88%라고 해 보자. 평균은 WAM이 높지만 프로그램은 80%와 88%를 비교해 primitive를 고른다. 최솟값이 같으면 예측 검사를 통과한 WAM을 쓸 수 있다. 숫자는 비교 규칙을 설명하기 위한 예시다. [Eq. 7](https://arxiv.org/pdf/2612.43366v2#page=7)

부록의 코드에는 명령을 전송하기 직전에 멈추는 경우도 나온다. 실행 전 모의 검사인 dry run은 기본 설정에서 시뮬레이터의 시간을 진행시키지 않고 최대 여덟 동작을 검사한다. 여덟은 예제 코드의 검사 상한이다. 모델을 설명하는 절에서는 예측할 구간의 길이를 H로만 표기했다. 동작 하나는 두 팔의 목표 관절각과 gripper의 열림 정도를 담은 14차원 명령이다. 코드는 관절각 한계를 지키는지, 실측한 각도에서 너무 크게 뛰는지, 중간 위치를 보간해 따라갔을 때 충돌하지 않는지 검사한다. 예컨대 컵을 옮기는 도중에 세 번째 명령이 손을 펴라고 하면 앞의 두 동작이 유효하다고 보고하면서도 제안 전체를 기각할 수 있다. [Box A3](https://arxiv.org/pdf/2612.43366v2#page=18) · [Box A4](https://arxiv.org/pdf/2612.43366v2#page=19)

실행 중에도 매번 새 관측을 읽고 다음 명령을 다시 검사한다. 팔이 허용한 영역을 벗어나거나 잡은 물체를 놓치거나 팔이 걸려 더 움직이지 않으면 중단할 수 있다. 이때 앞의 두 동작을 실행하고 나서 세 번째 명령을 기각하면 `partial_vetoed`가 돌아온다. 이번에는 이미 두 동작만큼 장면이 달라졌다. 같은 세 번째 명령에서 멈췄더라도 복구를 시작할 위치가 달라지는 이유다. [Box A5](https://arxiv.org/pdf/2612.43366v2#page=19)

동작이 끝나면 Critic이 관측 이력에 같은 조건을 적용한다. 통과할 것으로 예측한 WAM 동작을 그대로 실행했는데 컵이 떨어졌다면 컵을 거는 데 실패한 동시에 예측도 빗나간 것이다. 다시 잡기처럼 프로그램에 마련된 복구 방법이 있으면 남은 실행 예산 안에서 재시도하고 결과를 다시 검사한다. 조건이 여전히 충족되지 않고 프로그램에 남은 복구 방법이 없을 때만 LLM Repairer를 부른다. Repairer는 충족하지 못한 관계와 4D state, 최근 영상을 받아 빠진 정보를 제공하거나 같은 조건을 만족하도록 짧은 코드를 짠다. RUA 지침은 완료를 선언하기 전에도 다섯 step 동안 물체가 안정되기를 기다리고, 영상과 팔 상태를 읽어 모든 조건을 확인하도록 한다. [Algorithm 1과 Eq. 8](https://arxiv.org/pdf/2612.43366v2#page=7) · [Box A1](https://arxiv.org/pdf/2612.43366v2#page=17)

### 다음 시도에 무엇을 남길까?

E5prit-RUA는 공통 기술과 도구, WAM의 신뢰도 기록을 가지고 매 episode를 시작한다. 이번에 만든 프로그램이나 수정 사항은 다음 episode로 넘기지 않는다. 반면 recursive self-improvement(RSI)를 쓰면 RUA가 연습용 배치에서 짠 프로그램이 개선의 출발점이다. Thinker는 연습할 때마다 남은 동작, 상태, 판정 기록을 읽는다. 가령 모든 조건을 통과했는데 benchmark에서 실패했다면 처음부터 필요한 조건을 하나 빠뜨렸을 수 있다. 이때는 예측 정확도를 높여도 빠진 조건을 검사할 수 없다. [Fig. 4와 Algorithm 2](https://arxiv.org/pdf/2612.43366v2#page=7)

여러 Engineer가 수정 후보를 만들어 연습용 배치에서 시험한다. 가장 좋은 후보도 별도 검증용 배치에서 기존 프로그램과 겨뤄야 한다. 기존에는 실패했다가 새로 성공한 배치 수가 반대로 성공을 잃은 배치 수보다 많아야 한다. 잃은 배치 수도 정해진 상한 이하여야 한다. 성공 여부는 프로그램의 자체 판정과 독립적으로 benchmark가 채점한다. 다음 과제에는 공통 도구와 함께 장비 특성도 넘겨줄 수 있다. 최종 프로그램은 과제마다 따로 보관한다. 개발이 끝나면 시험 중에 수정할 일이 생겨도 저장한 프로그램은 바뀌지 않는다. [Table 1과 Eq. 9](https://arxiv.org/pdf/2612.43366v2#page=8)

## 검증 결과

### 언어 모델은 얼마나 자주 필요했을까?

저자들은 RoboDojo의 공식 시뮬레이터와 채점 코드를 로컬에서 실행했다. 두 팔을 제어하는 데 보정된 여러 카메라의 RGB 영상과 proprioception을 썼다. 모든 LLM 역할은 GPT-6.3 Astra가 맡았다. 과제마다 최소 열 가지 배치에서 시험했다. 34개 과제는 일반화, 장기 실행, 정밀도, 기억의 네 영역으로 나뉜다. 먼저 영역 안에서 과제별 결과를 평균한 뒤 네 영역에 각각 4분의 1씩 가중치를 줬다. 일반화 과제에서는 기본 환경과 무작위로 바꾼 환경의 결과를 먼저 평균했다. 전체 success rate에 추정한 episode 수를 곱해 성공 횟수를 복원하기 어려운 이유다. [§4.1과 Tables 2–3](https://arxiv.org/pdf/2612.43366v2#page=9) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

| RoboDojo 시뮬레이션 | Success rate | 부분 점수를 포함한 score | 시험 episode당 평균 시간 | LLM을 부른 episode 비율 |
| --- | ---: | ---: | ---: | ---: |
| 4D WAM 단독 | 29.48% | 36.42 | — | — |
| E5prit-RUA, 매번 새로 작성 | 96.98% | 97.77 | 800초 | 100% |
| E5prit-RSI, 연습한 프로그램 재사용 | 92.83% | 94.78 | 120초 | 1.8% |

RUA는 한 번도 실패하지 않는 episode에서도 코드를 짜기 위해 LLM을 부른다. RSI는 프로그램을 불러와 한 번도 LLM을 부르지 않고 끝낼 수 있다. RSI의 success rate는 RUA보다 4.15%p 낮았고 episode당 평균 시간은 680초 짧았다. Table 3 아래쪽은 대상을 더 좁혔다. RSI가 여전히 Repairer를 부른 적이 있는 과제에서 실제로 LLM을 호출한 episode만 집계하면 평균 호출 횟수가 RUA 43.3회, RSI 1.2회였다. 전체 시험 episode에 1.2회씩을 적용하면 한 번도 호출하지 않은 경우까지 비용을 더하게 된다. 이 표에서 계산한 시간에는 사전에 연습한 시간도 들어가지 않는다. [§4.3](https://arxiv.org/pdf/2612.43366v2#page=10)

{% assign practice = page.figures[2] %}{% include paper-figure.html figure=practice lang="ko" %}

그림에 표시된 연습 라운드를 따라가면 RSI의 success rate가 60.25%에서 92.83%까지 오른다. 처음부터 여러 배치를 하나의 프로그램으로 해결해야 했던 RSI와 달리 RUA는 눈앞의 배치에 맞춰 코드를 짤 수 있었다. 연습이 끝난 뒤에도 과제에 따라 우열이 뒤집혔다. 블록 쓸기에서는 RUA가 100%, RSI가 44%였다. 실로폰 연주에서는 RUA가 80%, RSI가 100%였다. [Fig. 5](https://arxiv.org/pdf/2612.43366v2#page=10) · [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

Table 2의 표준 트랙에서 HERON-WorldRUA는 85.87점으로 RUA보다 11.90점 낮았다. Benchmark에서 미리 연습한 방법들이 속한 별도 그룹에서 HexaShell은 89.80점으로 RSI보다 4.98점 낮았다. 저자들은 공개 순위표에 오른 두 시스템의 점수와 E5prit의 로컬 실행 결과를 나란히 제시했다. 두 비교에서 같은 배치를 몇 번씩 실행했는지는 알 수 없다. [WorldRUA가 쥔 펜의 경로를 미리 검사하는 과정](/paper/p/2612.29099/)과 [HexaShell이 버튼 근처에서 양팔의 간섭을 확인하는 과정](/paper/p/2610.23479/)을 보면 기하 계산으로 어떤 위험을 걸러낼 수 있는지 알 수 있다. 충돌 없이 목표까지 접근해도 놓은 물체가 거기 남을지는 여전히 판단해야 한다. [Table 2](https://arxiv.org/pdf/2612.43366v2#page=9)

### 머그컵을 걸 때 예측은 얼마나 도움이 됐나?

저자들은 접촉이 중요한 여섯 과제에서 프로그램에 구성 요소를 하나씩 누적했다. 가운데 열을 따라가면 앞서 살펴본 머그컵 과제의 변화가 보인다. 마지막 열은 여섯 과제의 평균이다. 두 열 모두 진행 정도에 따라 부분 점수를 주는 100점 만점의 score다. [Table 4](https://arxiv.org/pdf/2612.43366v2#page=10) · [§4.4](https://arxiv.org/pdf/2612.43366v2#page=11)

| RoboDojo 시뮬레이션에서 누적한 구성 | 머그컵 걸기 | 여섯 과제 평균 |
| --- | ---: | ---: |
| GPT-6.3 Astra가 한 번에 만든 프로그램 | 11.7 | 12.2 |
| Experience library 추가 | 76.1 | 54.2 |
| 규칙으로 갱신하는 4D state 추가 | 85.6 | 78.1 |
| 4D WAM 추가와 최종 프로그램 수정 | 91.6 | 92.8 |

머그컵 과제에서 점수가 가장 많이 오른 단계는 도구와 재사용 가능한 동작을 모아 둔 experience library를 추가했을 때였다. 마지막 단계에서 머그컵은 6.0점, 여섯 과제 평균은 14.7점 올랐다. 마지막 행에는 프로그램 수정도 반영돼 있어 여섯 과제의 점수 차이에서 실행 전 예측 검사의 효과만 떼어낼 수 없다. WAM은 직접 동작도 제안한다. 특히 옷 접기에서는 기존에 코드로 짜 둔 동작을 거의 전부 WAM으로 대체했고 점수가 73.2점에서 93.6점으로 올랐다. Table 4는 각 행의 시행 횟수를 따로 밝히지 않았다. [Table 4와 표 설명](https://arxiv.org/pdf/2612.43366v2#page=10) · [옷 접기 사례](https://arxiv.org/pdf/2612.43366v2#page=11)

다시 머그컵으로 돌아가 보자. Table A1에서 연습한 프로그램의 91.6점 옆에는 **success rate 86%**가 적혀 있다. 평균 시간은 116초였다. 매번 새로 작성한 프로그램의 success rate는 100%, 평균 시간은 1,013초였다. 91.6점과 86%의 차이에서 부분 점수의 의미가 드러난다. 어느 값으로도 Critic이 컵을 놓기 전에 낙하를 얼마나 정확히 예측했는지는 알 수 없다. [Table A1](https://arxiv.org/pdf/2612.43366v2#page=20)

## 추가 분석

물체를 놓을 때마다 처음 제안한 동작과 실제로 보낸 동작, 실행 전후의 두 판정을 한데 기록해 둘 만하다. 그래야 대안이 성공한 사실을 근거로 처음 기각한 동작이 반드시 실패했을 것이라고 단정하는 오류를 피할 수 있다.

**확인 제안.** 시뮬레이터에서 컵을 놓기 직전의 상태를 저장한 뒤 같은 상태에서 두 동작을 각각 재생해 보자. 똑같은 시간 동안 기다린 뒤 컵이 걸이에 남은 비율을 비교하면 [그림 1](https://arxiv.org/pdf/2612.43366v2#page=2)의 선택을 직접 검증할 수 있다.

### 관련 논문

- [KARD가 셔츠 소매 끝을 들어 천이 따라오는지 보고 파지를 확인하는 방법](/paper/p/2612.01893/)
