---
layout: paper-brief
nav_exclude: true
section: paper
title: "It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers"
description: "How does RoboITT learn from a missed grasp? On 50 RoboTwin tasks, imitating the replayed approach cut first-round Clean success from 80.16% to 62.64%."
paper_id: arxiv:2612.51119
permalink: /paper/p/2612.51119/
comment_id: paper-2612.51119
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Zengyi Wo", "Yukang Cao", "Shiyu Zhang", "Zeyu Lou", "Chengjing Yuan", "Wende Tan", "ZY Cui", "Jingkang Yang", "Shiqi Yang", "Liang Wang", "Chenyang Si"]
affiliations: ["Nanjing University", "Action Intelligence", "Imperial College London", "Institute of Automation, Chinese Academy of Sciences"]
venue: "arXiv preprint (2026)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.51119v1
aliases: ["RoboITT", "It Takes Two"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.51119v1
  - label: Project
    url: https://wozengyi.github.io/RoboITT/
summary: "RoboITT replays a failed grasp to teach both how to avoid the miss and how to recover. On RoboTwin Clean, leaving replayed actions out of the imitation loss lifted first-round success from 62.64% to 80.16%."
summary_ko: "RoboITT는 실패한 grasp를 재생해 헛손질을 피하는 방법과 이미 빗나간 뒤 다시 잡는 방법을 함께 가르친다. RoboTwin Clean에서 재생한 동작을 imitation loss에서 빼면 첫 라운드 success rate가 62.64%에서 80.16%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, topic.contact-rich-manipulation, contribution.method, artifact.policy, artifact.training-recipe, goal.success-improvement, goal.robustness]
featured_tags: [modelname.pi0-5, trainstage.post-training, agent.failure-recovery, bench.robotwin-2-0, armcount.bimanual]
conditions:
  - label: "RoboITT · conditional flow matching on valid segments and historical corrections"
    source: "§§3–4.5, Eqs. 1–5, Fig. 2 and Algorithm 1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, learning.imitation-learning, learning.behavior-cloning, trainstage.post-training, trainstage.fine-tuning, mechanism.flow-matching, objective.velocity-prediction, inference.stochastic, inference.sampling, armcount.bimanual, modality.language, cameraview.multi-view, execution.action-chunking, execution.closed-loop, execution.receding-horizon, dataunit.trajectory, dataquality.label-quality, annotation.action-label, annotation.language-instruction, repro.hyperparameters]
    sensors:
      - [modality.rgb, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
  - label: "Offline review · error localization, fallback timing, repair and segment selection"
    source: "§§4.1–4.4, §5.1, Fig. 3, Tables 8–9 and Algorithm 1"
    tags: [methodrole.proposed-method, family.llm, role.verifier, agent.failure-recovery, agent.episodic-memory, agent.code-generation, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, probe.error-analysis, dataquality.label-quality, stage.offline-assessment]
  - label: "Simulation · RoboTwin 2.0 · Base behavior cloning and successful rollouts only (RFT)"
    source: "§5.1 and Tables 1, 3 and 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, learning.behavior-cloning, mechanism.flow-matching, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.autonomous-collection, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Simulation · verified replay with a state-aware program and frozen policy resampling"
    source: "§§4.1–4.3, Figs. 9–12, Tables 6, 8 and 9"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, role.executor, role.planner, system.code-as-policy, agent.failure-recovery, task.grasping, task.pick-and-place, armcount.bimanual, action.joint-position, action.joint-velocity, action.gripper-command, collectionmethod.scripted-collection, collectionmethod.policy-rollouts, datasource.simulation-data, scenario.multi-stage, stage.data-collection]
    sensors:
      - [modality.proprioception, origin.simulated, use.planner-input]
      - [signal.contact-binary, origin.simulated, use.verifier-input]
  - label: "Simulation · Hyb-R1 and Hyb-R2 · Clean and Random across 50 ALOHA–AgileX tasks"
    source: "§§5.1–5.2, Tables 1, 6 and 7, Fig. 4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, armcount.bimanual, evalenv.simulation, bench.robotwin-2-0, mechanism.flow-matching, modality.language, cameraview.multi-view, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalcoverage.multi-task-evaluation, robust.visual-shift, unseen.unseen-instruction, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulation · timing, executor, prefix supervision, local quality control and replay weights"
    source: "§§5.2–5.5, Tables 1–4 and 7"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.simulation, bench.robotwin-2-0, trainstage.post-training, evalcoverage.multi-task-evaluation, probe.controlled-ablation, dataquality.downstream-utility, protocol.closed-loop-rollout, metric.success-rate, statistics.significance-test, statistics.confidence-interval]
  - label: "Simulation · six takeover offsets on 880 paired sweeps across 45 tasks"
    source: "§5.4 and Fig. 5a"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, agent.failure-recovery, robust.recovery-trial, statistics.paired-trials, statistics.confidence-interval, probe.controlled-ablation, metric.success-rate, stage.data-collection]
  - label: "Offline diagnostic · velocity error on 105 held-out windows from 39 tasks"
    source: "§5.4 and Fig. 5c"
    tags: [methodrole.ablation, modelname.pi0-5, bench.robotwin-2-0, objective.velocity-prediction, protocol.open-loop-prediction, exposure.held-out, statistics.confidence-interval, stage.offline-assessment]
  - label: "Hardware · scene restoration, human and model takeovers, drawer grasp quality control"
    source: "§§4.3–4.4 and 5.6, Figs. 6–8 and 13–16"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, cameraview.multi-view, agent.failure-recovery, task.regrasping, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.teleoperation, collectionmethod.policy-rollouts, alignment.time-synchronized, dataunit.frame, action.gripper-command, stage.data-collection, probe.error-analysis]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input]
      - [modality.proprioception, origin.measured, use.verifier-input]
  - label: "Hardware · behavior cloning on 120 demonstrations per task, with and without quality control"
    source: "§5.6 and Table 5"
    tags: [methodrole.baseline, modelname.pi0-5, learning.behavior-cloning, armcount.bimanual, traincoverage.single-task-training, evalenv.real-robot, datasource.robot-demonstrations, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Hardware · reactive HG-DAgger adaptation, proactive human corrections and both timings"
    source: "§5.6.1 and Table 5"
    tags: [methodrole.ablation, modelname.pi0-5, learning.imitation-learning, trainstage.post-training, armcount.bimanual, evalenv.real-robot, collectionmethod.teleoperation, datasource.human-demonstrations, probe.controlled-ablation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Hardware · autonomous evaluation of the two combined rounds on five dual-arm tasks"
    source: "§3, §§5.6–5.6.3, Table 5, Figs. 6 and 16, Appendix D.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, mechanism.flow-matching, trainstage.post-training, armcount.bimanual, action.gripper-command, modality.language, cameraview.multi-view, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, scenario.tabletop, scenario.multi-stage, task.grasping, task.insertion, task.assembly, task.button-pressing, object.articulated-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.51119/images/fig2-takeovers.png
    alt:
      en: "Flow from a failed bowl stacking trial to two independent takeovers, a success check and a policy update"
      ko: "그릇 쌓기에 실패한 rollout에서 두 takeover를 시도하고 성공 여부를 확인한 뒤 policy를 갱신하는 과정"
    caption:
      en: "Follow the two paths in panel b. They share the first visible error at step 262. Only the upper path moves back in time. Both paths lead through a task check and an action review before training in panel c."
      ko: "가운데 두 경로 모두 오류가 처음 보인 step 262를 기준으로 삼는다. 위쪽만 시간을 거슬러 올라간다. 두 경로 모두 과제 성공 여부와 개별 action의 품질을 확인한 뒤 오른쪽 위 학습 단계로 이어진다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.51119v1#page=5
  - image: /paper/p/2612.51119/images/fig7-drawer.png
    alt:
      en: "Jaw opening, arm rise, and wrist and head views of two attempts to grasp a rack in a drawer"
      ko: "서랍 안의 랙을 두 번 잡는 동안의 gripper 간격, 팔의 상승 거리, 손목과 머리 카메라 영상"
    caption:
      en: "Compare the jaw gaps 15 frames after each zero command. The wrist image shows what filled the gap on the second attempt. The head view confirms which lift moved the rack."
      ko: "두 번 모두 닫힘 명령이 0이 된 뒤 15 frame이 지난 시점의 간격을 비교한다. 두 번째에 무엇이 손가락 사이에 걸렸는지는 손목 영상에서, 어느 시도에 랙이 따라 올라왔는지는 머리 영상에서 보인다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.51119v1#page=11
  - image: /paper/p/2612.51119/images/fig8-masking.png
    alt:
      en: "Two retained segments of 429 and 379 frames on either side of a 37-frame missed closure"
      ko: "37 frame에 걸친 잘못된 닫힘 동작 양옆에 남긴 429 frame과 379 frame의 두 segment"
    caption:
      en: "Start with the 845 active right-arm frames in panel a. The red interval in panel c removes the miss. Reopening at frame 646 begins a separate training segment."
      ko: "위쪽의 오른팔 조작 구간 845 frame에서 아래쪽 빨간 구간을 뺀다. 손가락을 다시 벌리는 frame 646부터 별도의 학습 segment가 시작된다."
    locator: "Fig. 8"
    source: https://arxiv.org/pdf/2612.51119v1#page=11
  - image: /paper/p/2612.51119/images/fig5-timing.png
    alt:
      en: "Branch success by lead time, policy gains by difficulty and velocity error by flow time"
      ko: "개입 시점별 branch 성공률, 난이도별 policy 개선 폭, flow time에 따른 velocity 오차"
    caption:
      en: "The left curve counts completed corrections. The middle bars measure subsequent autonomous gains on Random. The right panel measures prediction error on recorded windows."
      ko: "왼쪽은 교정을 끝까지 성공한 비율이다. 가운데는 학습한 policy가 Random에서 자율 실행할 때의 개선 폭이고, 오른쪽은 기록한 구간에서의 예측 오차다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.51119v1#page=9
  - image: /paper/p/2612.51119/images/fig6-hardware.png
    alt:
      en: "Dual-arm robot and sequences for peg insertion, headphones, blocks, drawer retrieval and a cassette player"
      ko: "양팔 로봇과 peg 삽입, 헤드폰 걸기, 블록 조립, 서랍에서 랙 꺼내기, 카세트 플레이어 조작 장면"
    caption:
      en: "Read each task from top to bottom. The last two tasks require a final action after handling the object. The robot must close the drawer or start playback."
      ko: "각 과제를 위에서 아래로 읽는다. 오른쪽 두 과제는 물체를 옮기고 나서도 서랍을 닫거나 재생 버튼을 눌러야 성공이다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.51119v1#page=10
---

## At a Glance

- **Problem.** By the time a person sees a gripper close beside a peg, the chance to show a better approach has passed.
- **Contribution.** RoboITT revisits the same failure at two points so a robot can learn to approach the peg differently and to pick it up after a miss.
- **Novelty.** A successful retry earns a closer look. A mask keeps the replayed approach and any new mistakes out of the flow matching loss.
- **Evidence.** Across five physical tasks, human corrections at either time alone yielded 41 successes in 100 autonomous trials. Combining the two timings yielded 54.
- **Limitation.** The comparison fixes the number of training updates. Combining the two timings can also supply more examples.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The arm rose twice. When did the rack move?

In Drawer retrieval, a robot has to lift a rack out of a drawer and close the drawer. The training recording in Figure 7 contains two commands to close the right gripper. Both reach zero. Both are followed by an upward motion of the arm. The recording ends in success. Which part of that movement would you want a robot to repeat?

The authors line up the head and wrist cameras with the arm signals at 30 Hz. The first command reaches zero at frame 628. Fifteen frames later, the measured gap is just 0.8 mm. The wrist camera shows the fingers missing the corner. By frame 681 the arm has risen 70 mm, yet the head view still shows the rack inside the drawer. On the retry, the command reaches zero at frame 845. The gap 15 frames later is 10.1 mm. This time the fingers straddle the rack, and the rack follows the arm up as it rises 107 mm. [Figs. 7–8](https://arxiv.org/pdf/2612.51119v1#page=11) · [§5.6.3](https://arxiv.org/pdf/2612.51119v1#page=12)

{% assign drawer = page.figures[1] %}{% include paper-figure.html figure=drawer lang="en" %}

The missed grasp happened **during human control**. It illustrates a second decision that comes after finding a good place to intervene. Once an operator has helped finish the task, which of the operator’s actions should count as examples? To see why the two decisions can have different answers, start with the policy that collects failures. [Fig. 13](https://arxiv.org/pdf/2612.51119v1#page=17)

### How to revisit an opportunity that has passed

At each decision, the π₀.₅ vision-language-action policy reads the instruction, current RGB views and the state of both arms. It samples a chunk of 50 continuous actions, executes the first ten and reads fresh observations. The log saves the observations and the commands that actually ran. The paper shows joint and gripper traces but leaves the complete action vector, units per channel and reference frame unspecified. The environment reports task success at the end. [§3](https://arxiv.org/pdf/2612.51119v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.51119v1#page=16)

A failed trial goes to the first of four offline agents powered by GPT-6 Sol. The Failure Attribution Agent scans a few frames, then inspects a shorter interval densely. A falling object in the head view may send it back to the wrist view to look for an earlier slip. It can consult object poses, gripper opening and available contact records. It sets ambiguous trials aside. The first observable sign of the error, denoted by ℓ, gives a time to revisit. The action that caused the error may have happened earlier. [§4.1](https://arxiv.org/pdf/2612.51119v1#page=4) · [§5.1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.51119v1#page=17)

Consider the physical peg insertion in Figure 14. The operator puts the peg and socket back where the stereo head cameras saw them in frame zero. The robot replays the old commands to frame 193, with the original miss visible at frame 241. The team checks arm configuration against the log and object positions against the recorded views. A match in joint angles alone could hide a peg that stayed on the table. A mismatch disqualifies the attempt. After verification the robot discards pending commands and hands over control. [Appendix D.1](https://arxiv.org/pdf/2612.51119v1#page=18)

The **takeover** is the moment a new source starts supplying actions. RoboITT searches for two kinds of takeover independently, with a fresh reset and replay for each candidate. In simulation, resetting means restoring the original scene seed. [§4.2](https://arxiv.org/pdf/2612.51119v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.51119v1#page=20)

| Track | Where control changes hands | When the search ends |
| --- | --- | --- |
| Proactive | Try 5, 10, 15, 20 and 25 control steps before ℓ, nearest first. Clip at zero and skip repeated indices. | Keep the first task success. If all fail, the Takeover Selection Agent may propose up to two other earlier steps. Grasp assumptions are checked before testing. |
| Reactive | Start at ℓ and restore that state before every attempt. This track also applies when ℓ is zero. | Stop on the first success or after three attempts, even if the proactive track already succeeded. |

Each executor can therefore supply up to two successful continuations per failure. An early correction can guide the gripper into position before contact. A late one can teach it to reopen, find the displaced peg and insert it. The authors illustrate these motions with separate physical trials. In [Twin-DAgger, the operator’s handoff marks where to vary a path in a digital twin](/paper/p/2612.33920/). Here the recorded failure lets the team choose an earlier handoff after seeing the outcome. [Appendix D.2](https://arxiv.org/pdf/2612.51119v1#page=19)

### Who tries the next action?

The Repair Agent coordinates the attempts. On either platform, the frozen policy can draw fresh noise and sample a new chunk from the verified observation. Its weights stay fixed throughout collection. On hardware a human can teleoperate the arms. In simulation a program can inspect contacts and object poses, preserve a sound grasp and replan the remaining motions. If one of two cans is already in the box, it can leave that can alone and reach for the second at its current position. Between batches the agent can edit the program. It accepts a revision only if it solves more cases on the same fixed 20% validation split. [§4.3](https://arxiv.org/pdf/2612.51119v1#page=5) · [Fig. 11](https://arxiv.org/pdf/2612.51119v1#page=15)

In [FAR, the policy learns between attempts while the displaced can stays where it landed](/paper/p/2607.01111/). In RoboITT, the new actions must first pass the full task check. A convincing reach followed by a timeout yields no demonstration. The next policy update comes after reviewing the successful attempts. [Fig. 3](https://arxiv.org/pdf/2612.51119v1#page=6)

### Why frame 646 can be useful and still get zero weight

Return to the drawer. Of 1,735 recorded frames, the human controls 891. Trimming 24 frames from the front and 22 from the end leaves 845 frames of active right-arm control. The Data QC Agent traces the miss back to the start of closing at frame 609. It removes 37 frames through 645. The first retained interval runs from 180 through 608, preserving 429 frames of adjustment. The second begins when the gripper reopens at frame 646 and runs through 1024. Those 379 frames bring the total to 808. The recording shows the drawer closed at frame 1734, well beyond the portion selected to teach the right arm. [Fig. 8](https://arxiv.org/pdf/2612.51119v1#page=11)

{% assign masking = page.figures[2] %}{% include paper-figure.html figure=masking lang="en" %}

A chunk beginning at frame 600 gets supervision only for frames 600 through 608. Of its remaining 41 positions, 37 fall in the defective closure and four reach the valid retry. All 41 get zero weight. A new chunk starting at 646 can learn the retry from the scene the camera sees at 646. Joining the two intervals would ask the model to predict a reopening from a view taken before the failed closure. [Eq. 3](https://arxiv.org/pdf/2612.51119v1#page=6) · [§5.6.3](https://arxiv.org/pdf/2612.51119v1#page=12)

This rule also excludes the entire replayed prefix before takeover. For a retained chunk A, training draws a uniform flow time ω between zero and one and Gaussian noise ε of the same shape as A. Given the observation, time and noisy chunk (1 − ω)A + ωε, the model predicts the velocity ε − A. It minimizes the squared error summed over valid action positions and divided by their count. The chunk at 600 therefore has a denominator of nine. [Eq. 1](https://arxiv.org/pdf/2612.51119v1#page=3) · [Eq. 5](https://arxiv.org/pdf/2612.51119v1#page=7)

The team removes duplicates and mixes the retained segments with original demonstrations and corrections from earlier rounds. In simulation the replay pool omits a few outlier demonstrations. Round 2 starts from Round 1 weights. A robot that now grasps more reliably gets far enough to reveal errors during placement. These supply the next corrections while the earlier grasp examples stay available. At evaluation one VLA runs the 50-action prediction and ten-action execution cycle on its own. To earn a drawer success, it still has to close the drawer after extracting the rack. [§4.5](https://arxiv.org/pdf/2612.51119v1#page=6) · [Appendix D.2](https://arxiv.org/pdf/2612.51119v1#page=19)

## Evidence

### Should every takeover move back 15 steps?

Across 45 RoboTwin 2.0 tasks, the authors ran 880 paired sweeps with six timings each. Starting at the visible error yielded a successful continuation 41.93% of the time. The best earlier offset, 15 steps, reached 50.34%. In 12 of the 880 sweeps only the attempt at the visible error succeeded. This experiment measures how often collection produces a successful branch. The policy trained on those examples faces a different test. [Fig. 5a](https://arxiv.org/pdf/2612.51119v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.51119v1#page=10)

{% assign timing = page.figures[3] %}{% include paper-figure.html figure=timing lang="en" %}

In simulation the authors evaluate the bimanual ALOHA–AgileX policy on 50 tasks with 100 autonomous trials per task and condition. The policy sees the instruction, RGB views and arm state. Clean uses familiar instructions in canonical scenes. Random changes the instructions, textures, distractors, lighting and table height. Training uses separate seeds and stops collection at 50 failures or 200 rollouts per task, whichever comes first. Each simulation update round uses a fresh optimizer, a fixed learning rate of 0.0000025 and batches of 256 chunks. The table gives equal weight to each task, then to each condition. [§5.1 and Table 1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.51119v1#page=16)

| RoboTwin 2.0 training data | Clean | Random | Mean |
| --- | ---: | ---: | ---: |
| Base, 60,000 behavior cloning steps | 70.68% | 43.74% | 57.21% |
| Round 1, proactive program | 75.08% | 52.12% | 63.60% |
| Round 1, reactive program | 78.16% | 50.92% | 64.54% |
| Round 1, both timings with program | 78.24% | 54.28% | 66.26% |
| Round 1, both timings with model | 73.20% | 43.88% | 58.54% |
| Hyb-R1, both timings and both sources | 80.16% | 53.08% | 66.62% |
| Hyb-R2, both sources again with history | 83.28% | 57.14% | 70.21% |

The three program rows share the Base checkpoint, task program and 20,000 updates. Reactive leads proactive by 3.08 percentage points on Clean. On Random, proactive leads by 1.20 points. Combining them adds 1.72 points over the better single track on average. The combined run can cover more states and collect more examples at once. It leaves the separate contributions of coverage and quantity open. [Table 2](https://arxiv.org/pdf/2612.51119v1#page=8)

Changing the executor also matters. Model retries alone add just 0.14 points over Base on Random. The program adds 10.54 points and beats the first hybrid by 1.20. The authors suggest that a program with object poses can demonstrate a recovery the policy rarely samples under visual shifts. Across both rounds the hybrid gains 12.60 points on Clean and 13.40 on Random over Base. The mean hides losses on individual tasks, including a 41-point drop on `put_object_cabinet` in the first Clean round. [Table 1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.51119v1#page=8)

### Which part of the mask matters most?

With the same Base initialization, demonstration replay and 20,000 updates, adding the replayed prefix to the targets drops Hyb-R1 from 80.16% to 62.64% on Clean and from 53.08% to 46.44% on Random. Teaching the old approach can give similar observations conflicting targets and leave fewer updates for the correction. Figure 5c shows higher velocity error at high noise on 105 held-out windows from 39 tasks. That offline measurement pools contact and free motion, so it cannot identify which errors caused a rollout to fail. [Table 3](https://arxiv.org/pdf/2612.51119v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.51119v1#page=10)

Keeping the prefix masked and dropping only the local quality check gives 76.92% on Clean and 51.16% on Random. The gain from reviewing the continuation is 3.24 points on Clean and 1.92 on Random. The task-paired Wilcoxon test gives p = 0.0153 and p = 0.104 respectively. Only Clean clears the 0.05 threshold. Review also changes segment lengths. A different use of failed actions appears in [CALM, which labels whole attempts by outcome and contrasts the predictions during sampling](/paper/p/2612.30370/). The RoboITT ablation tests imitation of the replayed actions without that contrast. [§5.3](https://arxiv.org/pdf/2612.51119v1#page=9) · [Table 7](https://arxiv.org/pdf/2612.51119v1#page=16)

### How much of the hardware gain comes from human timing?

The authors used 120 demonstrations per task for a dual-arm robot with a stereo head pair and one camera on each wrist. They trained the baseline for 20,000 steps at batch size 64 and repeated the schedule with filtered demonstrations. The first takeover runs start from that filtered checkpoint. Each round adds 10,000 updates at a learning rate of 0.0000025 with demonstration replay. The five tasks each get 20 autonomous trials per policy. [Table 5](https://arxiv.org/pdf/2612.51119v1#page=10) · [§5.6](https://arxiv.org/pdf/2612.51119v1#page=11)

{% assign hardware = page.figures[4] %}{% include paper-figure.html figure=hardware lang="en" %}

| Physical robot | Peg insertion | Drawer retrieval | Cassette player | All five tasks |
| --- | ---: | ---: | ---: | ---: |
| π₀.₅ behavior cloning | 1/20 | 2/20 | 2/20 | 14/100 |
| Filtered demonstrations | 2/20 | 3/20 | 4/20 | 22/100 |
| Reactive human takeover | 5/20 | 6/20 | 9/20 | 41/100 |
| Proactive human takeover | 8/20 | 7/20 | 5/20 | 41/100 |
| Both human timings | 9/20 | 10/20 | 12/20 | 54/100 |
| Round 1 including model takeovers | 11/20 | 13/20 | 14/20 | 67/100 |
| Round 2 from Round 1 | 17/20 | 16/20 | 17/20 | 84/100 |

The equal 41/100 totals hide opposite preferences on the peg and cassette. For the other two tasks, either timing alone gave 13/20 on Headphones and 8/20 on Building blocks. Using both brought those counts to 13 and 10. The reactive baseline adapts HG-DAgger to intervention after replay. Combining the human timings adds 13 points, adding model corrections contributes another 13, and the second round adds 17. The full 70-point gain over behavior cloning includes all of these steps and the initial demonstration filtering. [Table 5](https://arxiv.org/pdf/2612.51119v1#page=10) · [§§5.6.1–5.6.2](https://arxiv.org/pdf/2612.51119v1#page=12)

## Further Analysis

The drawer example suggests saving three separate timestamps for a recovery dataset. The first visible miss tells us where to search, control transfer tells us whose action we recorded, and the start of each retained interval tells us where a training chunk can begin.

**Limitation (authors).** The timing experiment leaves the number of retained corrections free to change with the range of states visited. [§5.2.2](https://arxiv.org/pdf/2612.51119v1#page=8)

**Proposed check.** With the same source failures, executor, valid action count and update budget, compare each timing alone against an even mixture and record both first-grasp success and completion after a standardized miss.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 peg 옆에서 헛닫히는 걸 보고 사람이 개입할 때는 접근 방향을 고쳐 보여 줄 기회가 이미 지났다.
- **기여.** RoboITT는 같은 실패를 두 시점에서 다시 시작해 처음부터 peg를 제대로 잡는 방법과 한 번 놓친 뒤 다시 잡는 방법을 함께 가르친다.
- **Novelty.** 재시도에 성공하면 그 안의 동작을 다시 살핀다. 재생한 접근 동작과 교정 도중 새로 생긴 실수를 mask로 표시해 flow matching loss에서 뺀다.
- **검증.** 실물 다섯 과제에서 사람이 한 시점에만 개입한 자료로 학습하면 어느 시점을 택해도 자율 실행 100회 중 41회 성공했다. 두 시점의 자료를 합치면 54회 성공했다.
- **한계.** 학습 update 횟수는 같아도 두 시점의 자료를 합치면 학습에 쓸 수 있는 사례 수가 늘어날 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 팔은 두 번 올라갔다. 랙은 언제 움직였나?

Drawer retrieval에서 로봇은 서랍 안의 랙을 꺼낸 뒤 서랍을 닫아야 한다. Figure 7의 학습 기록에는 오른쪽 gripper를 닫으라는 명령이 두 번 나온다. 두 번 모두 목표 간격이 0이 되고 곧이어 팔이 위로 올라간다. 이 기록은 성공으로 끝난다. 여기서 로봇이 그대로 따라 하길 바라는 동작은 어디까지일까?

저자들은 머리와 손목 카메라 영상을 팔의 신호와 30 Hz로 맞춰 봤다. 첫 번째 닫힘 명령이 0에 이른 시점은 frame 628이다. 15 frame 뒤에 측정한 손가락 간격은 0.8 mm에 불과하다. 손목 영상을 보면 두 손가락이 랙의 모서리를 비껴갔다. Frame 681까지 팔이 70 mm 올라갔는데도 머리 영상에서 랙은 서랍 안에 그대로 남아 있다. 다시 시도할 때는 frame 845에서 명령이 0이 됐다. 15 frame 뒤 간격은 10.1 mm였다. 이번에는 두 손가락 사이에 랙이 걸려 있고, 팔이 107 mm 올라갈 때 랙도 따라 올라간다. [Figs. 7–8](https://arxiv.org/pdf/2612.51119v1#page=11) · [§5.6.3](https://arxiv.org/pdf/2612.51119v1#page=12)

{% assign drawer = page.figures[1] %}{% include paper-figure.html figure=drawer lang="ko" %}

첫 번째 헛손질은 **사람이 조작하는 도중에** 나왔다. 이 점 때문에 개입 시점을 잘 골라도 판단할 일이 하나 더 남는다. 사람이 과제를 끝내 줬다면 그중 어느 동작을 모방할 것인가? 제어권을 넘겨받은 시점과 모방을 시작할 시점이 어떻게 달라지는지 보려면 먼저 실패를 수집하는 policy부터 살펴봐야 한다. [Fig. 13](https://arxiv.org/pdf/2612.51119v1#page=17)

### 이미 지나간 기회로 어떻게 돌아갈까?

π₀.₅ vision-language-action policy는 매번 지시문, 여러 방향에서 찍은 현재 RGB 영상, 양팔의 proprioceptive state를 읽는다. 앞으로 실행할 연속값 action 50개를 한 묶음인 action chunk로 뽑고 앞의 10개를 실행한 뒤 관측을 새로 받는다. 관측과 실제로 실행한 명령을 기록한다. 논문에 관절과 gripper 신호의 예시는 있지만 action vector 전체의 차원, 채널별 단위, 기준 좌표계는 명시하지 않았다. 한 번의 시도가 끝나면 환경이 과제 성공 여부를 알려 준다. [§3](https://arxiv.org/pdf/2612.51119v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.51119v1#page=16)

실패한 기록은 GPT-6 Sol을 쓰는 네 offline agent 중 첫 번째인 Failure Attribution Agent가 맡는다. 우선 듬성듬성 뽑은 영상으로 의심 구간을 좁히고 그 안을 촘촘히 다시 읽는다. 머리 영상에서 물체가 떨어졌다면 손목 영상으로 돌아가 그보다 먼저 물체가 미끄러지기 시작했는지 확인한다. 필요하면 물체의 pose, 손가락 간격, 이용할 수 있는 접촉 기록도 본다. 증거가 모호한 시도는 보류한다. 오류의 징후를 처음 관측한 시점을 ℓ로 두고 여기서부터 다시 시도할 위치를 찾는다. 실제로 오류를 일으킨 동작은 이보다 앞섰을 수 있다. [§4.1](https://arxiv.org/pdf/2612.51119v1#page=4) · [§5.1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.51119v1#page=17)

Figure 14의 실물 peg 삽입을 보자. 작업자는 머리의 stereo 카메라 두 대가 첫 장면에서 본 위치로 peg와 소켓을 되돌려 놓는다. 원래 영상의 frame 241에서 헛손질이 보인다. 로봇은 과거 명령을 재생하다가 그보다 이른 frame 193에서 멈춘다. 팔의 자세는 로그와 대조하고 물체의 위치는 당시 영상과 대조한다. 관절 각도가 똑같아도 원래 잡혀 있어야 할 peg가 탁자 위에 남아 있을 수 있기 때문이다. 맞지 않는 시도는 버린다. 확인이 끝나면 대기 중인 명령을 비우고 제어권을 넘긴다. [Appendix D.1](https://arxiv.org/pdf/2612.51119v1#page=18)

이렇게 제어권을 넘겨받아 새 동작을 내기 시작하는 것을 **takeover**라고 한다. RoboITT는 두 가지 takeover를 독립적으로 탐색한다. 후보를 시험할 때마다 장면을 처음부터 복원하고 명령을 다시 실행한다. Simulation에서는 원래 장면의 seed를 복원하면 된다. [§4.2](https://arxiv.org/pdf/2612.51119v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.51119v1#page=20)

| 구분 | 제어권을 넘기는 시점 | 탐색을 끝내는 조건 |
| --- | --- | --- |
| Proactive | ℓ보다 5, 10, 15, 20, 25 control step 앞선 지점을 가까운 순서로 쓴다. 처음보다 앞서면 0으로 맞추고 중복은 건너뛴다. | 과제에 처음 성공하면 종료한다. 모두 실패하면 Takeover Selection Agent가 앞선 후보를 최대 두 개 더 제안한다. 시험 전에 물체를 쥐고 있는지 등의 전제를 점검한다. |
| Reactive | 매번 ℓ의 상태를 복원해 시작한다. ℓ가 0일 때도 가능하다. | Proactive에서 이미 성공했어도 시도한다. 첫 성공을 얻거나 세 번 시도하면 종료한다. |

따라서 같은 실패 하나에서 제어를 맡은 주체별로 최대 두 개의 성공 사례를 얻는다. 일찍 개입하면 접촉 전에 gripper를 제자리에 맞추는 법을 보여 줄 수 있다. 늦게 개입하면 손가락을 다시 벌려 밀려난 peg를 찾아 집고 소켓에 끼우는 법을 보여 줄 수 있다. 저자들은 실물에서 이 두 동작을 별도 시도로 보여 줬다. [Twin-DAgger는 사람이 제어권을 넘겨받은 지점에 맞춰 digital twin에서 경로를 변형한다](/paper/p/2612.33920/). RoboITT에서는 실패 기록을 남겨 뒀기 때문에 결과를 본 뒤에 더 이른 개입 시점을 고를 수 있다. [Appendix D.2](https://arxiv.org/pdf/2612.51119v1#page=19)

### 다음 동작은 누가 시도할까?

Repair Agent가 교정 시도를 조율한다. 두 환경 모두 현재 policy의 가중치를 고정하고 검증한 관측에서 새로운 noise로 action chunk를 다시 뽑을 수 있다. 수집하는 동안 가중치는 그대로 둔다. 실물에서는 사람이 원격으로 팔을 조작할 수도 있다. Simulation에서는 프로그램이 접촉 상태와 물체 pose를 읽어 이미 안정적으로 잡은 물체는 그대로 쥐고 남은 동작을 계획한다. 예를 들어 캔 두 개 중 하나가 벌써 상자 안에 있다면 그대로 두고 두 번째 캔의 현재 위치로 손을 뻗는다. 수집 batch 사이에는 agent가 프로그램을 고칠 수 있다. 같은 20% validation split에서 더 많은 사례를 해결한 버전만 채택한다. [§4.3](https://arxiv.org/pdf/2612.51119v1#page=5) · [Fig. 11](https://arxiv.org/pdf/2612.51119v1#page=15)

[FAR는 캔이 밀려간 자리를 유지한 채 다음 시도 전에 policy를 갱신한다](/paper/p/2607.01111/). RoboITT에서는 먼저 새 동작으로 과제를 끝내야 한다. 손을 뻗는 모습이 그럴듯해도 시간이 다 되면 demonstration을 얻지 못한다. 성공한 시도 안에서 학습할 동작을 검토한 뒤에야 policy를 갱신한다. [Fig. 3](https://arxiv.org/pdf/2612.51119v1#page=6)

### 유효한 frame 646의 가중치가 0이 되는 이유

다시 서랍으로 돌아가 보자. 전체 1,735 frame 중 사람이 제어한 구간은 891 frame이다. 여기서 앞의 24개와 뒤의 22개를 덜어 내면 실제로 오른팔을 조작한 845 frame이 남는다. Data QC Agent는 손가락이 빗나간 동작을 거슬러 올라가 닫기 시작한 frame 609를 찾고 645까지 37개를 제외한다. 앞에서는 frame 180부터 608까지 자세를 맞춘 429개를 남긴다. 두 번째 구간은 손가락을 다시 벌리기 시작한 frame 646에서 출발해 1024까지 이어진다. 이 379개를 더하면 학습에 쓸 동작은 총 808개다. 서랍이 닫힌 frame 1734는 오른팔을 가르치려고 고른 구간보다 한참 뒤다. [Fig. 8](https://arxiv.org/pdf/2612.51119v1#page=11)

{% assign masking = page.figures[2] %}{% include paper-figure.html figure=masking lang="ko" %}

Frame 600에서 시작한 chunk는 600부터 608까지 아홉 동작만 학습한다. 나머지 41개 중 37개는 잘못 닫은 구간에, 네 개는 유효한 재시도 구간에 걸친다. 이 41개 모두에 가중치 0을 준다. Frame 646에서 새 chunk를 시작하면 그때 카메라로 본 장면을 토대로 재시도를 배울 수 있다. 두 구간을 이어 붙이면 손가락을 헛닫기 전의 장면을 보고 이미 헛닫은 손가락을 다시 벌리는 동작까지 예측하라고 가르치게 된다. [Eq. 3](https://arxiv.org/pdf/2612.51119v1#page=6) · [§5.6.3](https://arxiv.org/pdf/2612.51119v1#page=12)

Takeover 전에 상태를 재현하려고 실행한 부분인 prefix도 전부 학습에서 뺀다. 남긴 chunk A에 대해 0과 1 사이에서 flow time ω를 균등하게 뽑고 A와 모양이 같은 Gaussian noise ε를 만든다. 모델에는 관측과 시간, 두 값을 섞은 chunk (1 − ω)A + ωε를 주고 velocity ε − A를 예측하게 한다. 학습할 때는 유효한 위치에서만 예측과 목표의 제곱 오차를 합산하고 그 위치의 개수로 나눈 값을 최소화한다. 따라서 frame 600에서 시작한 chunk의 분모는 9다. [Eq. 1](https://arxiv.org/pdf/2612.51119v1#page=3) · [Eq. 5](https://arxiv.org/pdf/2612.51119v1#page=7)

중복을 제거한 교정 구간은 원래 demonstration, 앞선 라운드의 교정 자료와 섞는다. Simulation에서 기존 demonstration을 재사용할 때는 일부 이상치를 뺐다. 두 번째 라운드는 첫 라운드에서 배운 가중치로 시작한다. 이제 물체를 더 잘 잡는 로봇은 물체를 놓는 단계까지 자주 가므로 그때 생기는 오류도 드러난다. 앞에서 배운 grasp 사례를 남겨 두고 새 오류를 다음 교정 대상으로 삼는다. 평가할 때는 VLA 하나가 action 50개를 예측하고 10개를 실행하는 과정을 혼자 반복한다. 서랍 과제에서 성공하려면 랙을 꺼낸 뒤 서랍까지 닫아야 한다. [§4.5](https://arxiv.org/pdf/2612.51119v1#page=6) · [Appendix D.2](https://arxiv.org/pdf/2612.51119v1#page=19)

## 검증 결과

### 언제나 15 step 앞에서 개입하면 될까?

저자들은 RoboTwin 2.0의 45개 과제에서 개입 시점 여섯 가지를 한 묶음으로 비교하는 실험을 880회 했다. 오류가 보인 순간부터 이어서 과제를 끝낸 비율은 41.93%였다. 이보다 15 step 앞에서 시작했을 때 50.34%로 가장 높았다. 880회 중 12회는 오류가 보인 순간에 개입했을 때만 성공했다. 여기서 잰 것은 교정 자료를 수집할 때 해당 시점에서 시작해 성공 사례를 얻는 비율이다. 그 자료를 배운 policy가 혼자서 과제를 끝낼 수 있는지는 별도로 평가했다. [Fig. 5a](https://arxiv.org/pdf/2612.51119v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.51119v1#page=10)

{% assign timing = page.figures[3] %}{% include paper-figure.html figure=timing lang="ko" %}

Simulation에서는 양팔 ALOHA–AgileX를 쓰는 50개 과제에서 조건별로 각 과제를 100회씩 자율 실행했다. Policy가 받는 정보는 지시문, 여러 방향의 RGB 영상, 양팔 상태다. Clean에서는 표준 장면에 익숙한 지시문을 쓴다. Random에서는 보지 못한 지시문을 쓰고 배경의 질감, 방해 물체, 조명, 탁자 높이도 바꾼다. 학습용 수집은 평가와 다른 seed에서 진행하며 과제마다 실패 50건과 rollout 200회 중 한쪽에 먼저 도달하면 멈춘다. Simulation에서는 매 라운드 optimizer를 새로 시작하고 learning rate를 0.0000025로 고정해 batch당 256개 chunk를 쓴다. 아래 수치는 과제별로 같은 가중치를 주고 마지막 열에서 두 조건을 똑같이 반영한 success rate다. [§5.1과 Table 1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Table 6](https://arxiv.org/pdf/2612.51119v1#page=16)

| RoboTwin 2.0 학습 조건 | Clean | Random | 평균 |
| --- | ---: | ---: | ---: |
| Base, behavior cloning 60,000 step | 70.68% | 43.74% | 57.21% |
| 1라운드, 프로그램의 proactive 교정 | 75.08% | 52.12% | 63.60% |
| 1라운드, 프로그램의 reactive 교정 | 78.16% | 50.92% | 64.54% |
| 1라운드, 프로그램으로 두 시점 모두 교정 | 78.24% | 54.28% | 66.26% |
| 1라운드, 모델로 두 시점 모두 교정 | 73.20% | 43.88% | 58.54% |
| Hyb-R1, 두 시점에 모델과 프로그램 모두 사용 | 80.16% | 53.08% | 66.62% |
| Hyb-R2, 이전 자료를 유지하며 두 방식으로 다시 교정 | 83.28% | 57.14% | 70.21% |

프로그램을 쓴 세 행은 같은 Base checkpoint에서 시작해 과제마다 동일한 프로그램을 쓰고 모두 20,000회 갱신했다. Clean에서는 reactive가 proactive보다 3.08%p 높았다. Random에서는 proactive가 1.20%p 높았다. 두 시점을 합치면 단일 시점 중 평균이 높은 쪽보다 1.72%p 올라갔다. 두 시점에서 모으면 더 다양한 상태를 다루는 동시에 사례 수도 늘어날 수 있다. 두 요인이 각각 얼마나 기여했는지는 이 비교만으로 분리하기 어렵다. [Table 2](https://arxiv.org/pdf/2612.51119v1#page=8)

교정 동작을 누가 내는지도 중요하다. 모델의 재시도만으로는 Random에서 Base보다 0.14%p 오르는 데 그쳤다. 프로그램만 쓰면 10.54%p 올랐고 첫 라운드에서 두 방식을 혼합했을 때보다도 1.20%p 높았다. 저자들은 화면이 달라졌을 때 policy가 좀처럼 뽑지 못하는 복구 동작을 물체 pose를 아는 프로그램이 보여 줄 수 있다고 해석한다. 혼합 방식으로 두 라운드를 마치면 Base 대비 Clean은 12.60%p, Random은 13.40%p 오른다. 개별 과제를 보면 첫 라운드 Clean의 `put_object_cabinet`처럼 41%p 하락한 사례도 있다. [Table 1](https://arxiv.org/pdf/2612.51119v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.51119v1#page=8)

### Mask의 어느 부분이 가장 큰 차이를 냈을까?

Base 초기값과 원래 demonstration의 재사용 조건, 20,000회 갱신을 맞춘 채 재생한 prefix까지 학습 목표에 넣어 봤다. Hyb-R1의 success rate는 Clean에서 80.16%에서 62.64%로, Random에서 53.08%에서 46.44%로 내려갔다. 실패로 이어진 접근까지 가르치면 비슷한 장면에서 목표가 충돌하고 교정 동작을 학습할 기회도 줄어들 수 있다. Figure 5c의 39개 과제에서 따로 빼 둔 105개 구간에서는 noise가 클 때 velocity 예측 오차가 더 컸다. 이 offline 측정에는 접촉 중인 동작과 빈 공간에서 움직인 동작이 섞여 있어 어느 오차가 실제 실행 실패를 일으켰는지 가려낼 수 없다. [Table 3](https://arxiv.org/pdf/2612.51119v1#page=9) · [§5.4](https://arxiv.org/pdf/2612.51119v1#page=10)

Prefix는 계속 가리고 교정 도중의 결함을 검사하는 단계만 빼면 Clean 76.92%, Random 51.16%다. 이 검사로 얻은 개선 폭은 Clean 3.24%p, Random 1.92%p다. 과제별로 짝지은 Wilcoxon 검정에서 p값은 각각 0.0153과 0.104로 Clean에서만 0.05보다 작다. 결함을 골라내는 과정에서 segment 길이도 바뀐다. 실패한 동작을 학습에 쓰는 또 다른 방법으로 [CALM은 시도 전체에 성공과 실패를 표시한 뒤 sampling 과정에서 두 예측을 대조한다](/paper/p/2612.30370/). RoboITT의 실험은 이런 대조 없이 재생한 동작을 직접 모방했을 때의 효과를 본다. [§5.3](https://arxiv.org/pdf/2612.51119v1#page=9) · [Table 7](https://arxiv.org/pdf/2612.51119v1#page=16)

### 실물에서는 사람이 개입한 시점으로 얼마나 설명할 수 있을까?

실물 양팔 로봇에는 머리에 stereo 카메라 한 쌍과 양쪽 손목에 카메라가 하나씩 있다. 저자들은 과제당 demonstration 120개로 batch size 64에서 20,000 step 동안 baseline을 학습했다. 품질 검사를 거친 demonstration으로도 같은 일정을 적용했다. 첫 라운드의 takeover 비교는 모두 이 검사를 거친 checkpoint에서 시작한다. 매 라운드에 원래 demonstration을 다시 섞어 learning rate 0.0000025로 10,000회씩 갱신한다. Policy마다 다섯 과제를 각각 20회씩 자율 실행했다. [Table 5](https://arxiv.org/pdf/2612.51119v1#page=10) · [§5.6](https://arxiv.org/pdf/2612.51119v1#page=11)

{% assign hardware = page.figures[4] %}{% include paper-figure.html figure=hardware lang="ko" %}

| 실물 로봇 | Peg 삽입 | 랙 꺼내기 | 카세트 재생 | 다섯 과제 전체 |
| --- | ---: | ---: | ---: | ---: |
| π₀.₅ behavior cloning | 1/20 | 2/20 | 2/20 | 14/100 |
| 품질 검사를 거친 demonstration | 2/20 | 3/20 | 4/20 | 22/100 |
| 사람이 reactive로 개입 | 5/20 | 6/20 | 9/20 | 41/100 |
| 사람이 proactive로 개입 | 8/20 | 7/20 | 5/20 | 41/100 |
| 사람이 두 시점에 개입 | 9/20 | 10/20 | 12/20 | 54/100 |
| 모델의 교정까지 더한 1라운드 | 11/20 | 13/20 | 14/20 | 67/100 |
| 1라운드에서 이어 학습한 2라운드 | 17/20 | 16/20 | 17/20 | 84/100 |

한 시점씩 택하면 총 41회 성공한 점은 같지만 peg와 카세트에서 유리한 시점이 서로 반대다. 표에서 따로 열을 두지 않은 헤드폰 걸기와 블록 조립은 어느 시점을 골라도 각각 13/20과 8/20이었다. 두 시점을 합치면 13회와 10회가 된다. Reactive 비교군은 재생한 뒤 오류가 나타난 시점에 사람이 개입하도록 HG-DAgger를 조정했다. 사람의 두 개입 시점을 합친 효과가 13%p, 거기에 모델의 교정을 더한 효과가 다시 13%p, 두 번째 라운드의 개선 폭이 17%p다. Behavior cloning에서 최종 결과까지의 70%p에는 이 과정 전부와 최초 demonstration의 품질 검사까지 포함된다. [Table 5](https://arxiv.org/pdf/2612.51119v1#page=10) · [§§5.6.1–5.6.2](https://arxiv.org/pdf/2612.51119v1#page=12)

## 추가 분석

서랍 사례를 보면 복구 데이터를 모을 때 세 시점을 따로 기록할 이유가 있다. 오류가 처음 보인 시점은 다시 시도할 위치를 찾는 기준이고, 제어권을 넘긴 시점은 누구의 동작인지 가르는 기준이며, 남겨 둔 각 구간의 시작점은 학습할 chunk를 어디서부터 뽑아도 되는지 알려 준다.

**한계(저자).** 개입 시점을 비교하는 실험에서 방문하는 상태의 범위와 학습에 남는 교정 사례 수가 함께 달라질 수 있다. [§5.2.2](https://arxiv.org/pdf/2612.51119v1#page=8)

**확인 제안.** 출발점이 된 실패 기록, 교정 주체, 유효한 action 수, 학습 횟수를 맞춰 각 시점만 쓴 경우와 반씩 섞은 경우를 비교하고 첫 grasp 성공률과 같은 조건으로 헛손질을 유도한 뒤 과제를 끝낸 비율을 따로 기록해 보자.
