---
layout: paper-brief
nav_exclude: true
section: paper
title: "ARMS: Alarm-triggered Routing with Matched Supervision for Frozen Vision-Language-Action Policies"
description: "After a GPT correction, which frozen VLA should resume? On RoboCasa365, ARMS reached 52.44% success versus 46.04% for switching after every recovery."
paper_id: "arxiv:2612.50263"
permalink: /paper/p/2612.50263/
comment_id: paper-2612.50263
date: '2027-01-01'
published_on: '2026-12-31'
language: en
comments: true
authors: ["Jianyu Chen", "Chenyang Jiang", "Junyu Long", "Guoying Sun", "Yandong Guo", "Yiren Zhao", "Ziyang Rao", "Yiling Wu", "Hongyang Yu", "Weiyu Guo", "Jingyong Su"]
affiliations: ["Harbin Institute of Technology, Shenzhen", "Peng Cheng Laboratory", "AI2 Robotics", "The Hong Kong University of Science and Technology (Guangzhou)", "The Hong Kong University of Science and Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50263v1
aliases: ["ARMS", "SAFER-accel", "SMAG", "Specific-Memory-Augmented-GPT", "RoboMeter Switch"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50263v1
summary: "ARMS learns who should resume control by trying two frozen policies from the same corrected state. On RoboCasa365, choosing between them raised success from 46.04% with automatic switching to 52.44% under the same GPT budget."
summary_ko: "ARMS는 로봇의 동작을 보정한 뒤 똑같은 상태에서 두 policy를 각각 실행해 어느 쪽에 제어를 맡길지 학습한다. RoboCasa365에서 GPT 사용 한도를 같게 두고 매번 policy를 교체하면 46.04%, ARMS가 고르면 52.44% 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, topic.agentic-robotics, contribution.method, family.vla, agent.failure-recovery, role.router, goal.success-improvement]
featured_tags: [role.router, agent.failure-recovery, bench.robocasa365, bench.libero-pro, embodiment.humanoid]
conditions:
  - label: "SAFER-accel · SAFE trained on accel errors and two separate cumulative alarm scores"
    source: "§3.2, Eqs. 2–3, pp. 2–3"
    tags: [methodrole.proposed-method, learning.supervised-learning, collectionmethod.policy-rollouts, annotation.success-label, execution.action-chunking, execution.event-triggered-control]
  - label: "SMAG · initial external views select up to three successful and three failed trajectories"
    source: "§3.4, Gates 1–2, p. 4"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, mechanism.retrieval, agent.episodic-memory, dataunit.trajectory, annotation.success-label]
    sensors:
      - [cameraview.external-camera]
  - label: "SMAG · GPT-6 Astra executes numerical corrections using matched three-view histories"
    source: "Fig. 2, §§3.4 and 3.6, pp. 3–5"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, role.controller, mechanism.retrieval, modality.language, cameraview.multi-view, alignment.time-synchronized, dataunit.trajectory, execution.action-chunking, execution.closed-loop]
  - label: "RoboMeter · development progress and preferences for LoRA adaptation before freezing"
    source: "Fig. 2, §§3.4–3.5, pp. 3–4"
    tags: [methodrole.proposed-method, role.reward-model, family.vlm, lineage.vlm, adapt.lora, trainstage.fine-tuning, learning.supervised-learning, annotation.preference-label, modality.language]
  - label: "Dual-head MLP · six matched simulator branches and horizon-specific progress gains"
    source: "§§3.3–3.5, Fig. 3, Eqs. 4–6, pp. 3–4"
    tags: [methodrole.proposed-method, backbone.mlp, mechanism.regression, learning.supervised-learning, objective.reward-prediction, fusion.concatenation, modality.proprioception, evalenv.simulation, bench.robocasa365, bench.libero-pro, datasource.simulation-data, dataunit.trajectory, collectionmethod.policy-rollouts, annotation.pseudo-label, alignment.paired, probe.counterfactual-test, adapt.module-addition]
  - label: "RoboCasa365 · GR00T N1.5 start with π₀.₅ as the other owner · 2,500 rollouts"
    source: "§§4.1–4.3, Tables 1–3, pp. 5–7"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, modelname.pi0-5, evalenv.simulation, bench.robocasa365, execution.action-chunking, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.latency]
  - label: "RoboCasa365 · blender lid leaves the wrist view · GR00T to GPT to π₀.₅"
    source: "Fig. 4, p. 7"
    tags: [methodrole.proposed-method, modelname.gr00t-n1-5, modelname.pi0-5, evalenv.simulation, bench.robocasa365, protocol.qualitative-demo, cameraview.multi-view, scenario.multi-stage]
    sensors:
      - [cameraview.external-camera, origin.simulated]
      - [cameraview.wrist-camera, site.wrist, origin.simulated]
  - label: "RoboCasa365 · alternative π₀.₅ start with GR00T N1.5 · 2,500 rollouts"
    source: "§4.4, Table 3, pp. 6–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, methodrole.ablation, lineage.foundation-vla, adapt.frozen-backbone, modelname.gr00t-n1-5, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
  - label: "RoboCasa365 · standalone GR00T N1.5, π₀.₅ and π₀ · 50 seeds per task"
    source: "Table 1, p. 6"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, modelname.pi0-5, modelname.pi0, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "RoboCasa365 · fixed owner, blind switch or RoboMeter Switch with SMAG"
    source: "§4.1, Eq. 8, Tables 2–3, pp. 5–7"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, modelname.pi0-5, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, probe.matched-baseline, statistics.multiple-seeds, metric.success-rate]
  - label: "RoboCasa365 · GR00T-start routing without GPT, with a base prompt or without rebalancing"
    source: "§§4.4 and 4.7, Tables 3 and 7, pp. 6–8"
    tags: [methodrole.ablation, modelname.gr00t-n1-5, modelname.pi0-5, evalenv.simulation, bench.robocasa365, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate]
  - label: "RoboCasa365 · GPT-only reference · five seeds per task"
    source: "§4.1, Table 3, pp. 5 and 7"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robocasa365, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Pro · π₀ start with π₀.₅ as the other owner · 2,000 rollouts"
    source: "§§4.1–4.3, Tables 1, 2 and 4, pp. 5–7"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, modelname.pi0-5, evalenv.simulation, bench.libero-pro, execution.action-chunking, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.latency]
  - label: "LIBERO-Pro · alternative π₀.₅ start with π₀ · 2,000 rollouts"
    source: "§4.4, Table 4, pp. 6–7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, methodrole.ablation, lineage.foundation-vla, adapt.frozen-backbone, modelname.pi0, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO-Pro · π₀ or π₀.₅ alone and with fixed-owner SMAG · 400 episodes per perturbation"
    source: "Tables 2 and 4, pp. 6–7"
    tags: [methodrole.baseline, modelname.pi0, modelname.pi0-5, adapt.frozen-backbone, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate]
  - label: "LIBERO-Pro · separate GR00T N1.5 reference · ten seeds per task and perturbation"
    source: "Table 1, p. 6"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "LIBERO-Pro · separate GPT-only reference · 600 episodes"
    source: "§4.2 and Table 4, pp. 5 and 7"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "SAFER-accel · 1,360 fixed RoboCasa365 trajectories and five repeats"
    source: "§4.5, Table 5, pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, protocol.offline-evaluation, dataunit.trajectory, statistics.standard-deviation]
  - label: "SAFER-accel · 2,000 saved-action replays per policy on LIBERO-Pro"
    source: "§4.5, Table 5, pp. 7–8"
    tags: [methodrole.proposed-method, modelname.pi0, modelname.pi0-5, evalenv.offline-replay, bench.libero-pro, protocol.offline-evaluation, datasource.simulation-data]
  - label: "Humanoid · three-task VLA fine-tuning before freezing each policy"
    source: "§4.6, p. 8"
    tags: [methodrole.proposed-method, modelname.pi0, modelname.pi0-5, lineage.foundation-vla, trainstage.fine-tuning, traincoverage.multi-task-training, embodiment.humanoid, armcount.bimanual]
  - label: "Physical SMAG and RoboMeter · 100 successes and 100 failures per task"
    source: "§4.6, p. 8"
    tags: [methodrole.proposed-method, datasource.real-world-data, dataunit.trajectory, annotation.success-label, mechanism.retrieval, role.reward-model, embodiment.humanoid, armcount.bimanual]
  - label: "Dual-arm humanoid · π₀ start, SMAG and RoboMeter Switch with π₀.₅ · 60 trials"
    source: "§4.6, Fig. 5, Table 6, pp. 7–8"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, modelname.pi0-5, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, cameraview.multi-view, modality.language, modality.proprioception, task.handover, task.pick-and-place, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Dual-arm humanoid · standalone π₀ and π₀.₅ · 20 trials per task per policy"
    source: "Table 6, §4.6, p. 8"
    tags: [methodrole.baseline, modelname.pi0, modelname.pi0-5, trainstage.fine-tuning, adapt.frozen-backbone, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, task.handover, task.pick-and-place, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.50263/images/arms-blender-lid.png
    alt:
      en: "A simulated arm moves beside a blender. The top row changes controllers twice while GR00T controls the lower row throughout."
      ko: "시뮬레이션에서 블렌더 옆으로 움직이는 로봇 팔. 윗줄에서는 제어 주체가 두 번 바뀌고 아랫줄에서는 GR00T가 계속 움직인다."
    caption:
      en: "Follow the labels above the arm. An alarm interrupts GR00T, GPT moves the end effector, then π₀.₅ continues. The global view still shows the lid when the wrist view loses it, as the authors explain in the caption."
      ko: "팔 위쪽 표기를 보면 GR00T 실행 중 경보가 울린 뒤 GPT가 말단을 옮기고 π₀.₅가 이어받는다. 저자들은 손목 카메라가 뚜껑을 놓친 순간에도 여기 보이는 외부 카메라에는 뚜껑이 남아 있었다고 설명한다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.50263v1#page=7
  - image: /paper/p/2612.50263/images/arms-recovery-routing.png
    alt:
      en: "SMAG retrieves examples for GPT, while RoboMeter features and action history feed two predicted progress gains."
      ko: "SMAG가 GPT에 예시를 제공하고 RoboMeter의 특징과 동작 이력이 두 진행량 예측으로 이어지는 구조."
    caption:
      en: "Read the lower left for the three retrieval steps and the upper right for the two outputs. The timeline below them shows that a later alarm can reopen the choice of policy."
      ko: "왼쪽 아래에 예시를 찾는 세 단계가, 오른쪽 위에 router가 예측하는 두 값이 있다. 오른쪽 아래 시간축에서는 다음 경보가 울렸을 때 policy를 다시 고른다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.50263v1#page=3
  - image: /paper/p/2612.50263/images/arms-matched-branches.png
    alt:
      en: "Action features group training samples. Three blue and three orange continuations supply two averaged targets."
      ko: "동작 특징으로 학습 표본을 묶은 뒤 파란색과 주황색 경로 세 개씩을 각각 평균 내 두 target을 만드는 과정."
    caption:
      en: "The upper panel adjusts how often each kind of operation appears. In the lower panel, §3.3 places the common start of all six branches at the end of one correction. Each color supplies a separate mean."
      ko: "위쪽에서는 동작 종류마다 표본을 수집하는 빈도를 바꾼다. §3.3에 따르면 아래쪽 여섯 갈래는 한 번의 보정이 끝난 지점에서 출발한다. 같은 색끼리 평균을 낸다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.50263v1#page=4
  - image: /paper/p/2612.50263/images/arms-physical-stack.png
    alt:
      en: "A dual-arm humanoid moves the bottom bowl back and stacks the bowls above. The π₀-only attempt below ends in failure."
      ko: "양팔 휴머노이드가 아래 그릇을 되밀고 쌓는 윗줄과 π₀가 혼자 시도하다 실패한 아랫줄."
    caption:
      en: "Notice the π₀ frame between SMAG recovery and the π₀.₅ takeover. That interval lets RoboMeter measure how much progress the original policy makes on the physical robot."
      ko: "윗줄에서 SMAG 보정과 π₀.₅ 인계 사이에 π₀가 한 번 더 등장한다. 실물에서는 그동안 원래 policy가 얼마나 진전했는지 RoboMeter로 측정한다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.50263v1#page=7
---

## At a Glance

- **Problem.** If a blender lid disappears from the wrist camera, a second vision-language-action policy (VLA) may inherit the same poor view.
- **Contribution.** ARMS gives GPT a limited number of moves to improve the situation, then chooses which of two frozen VLAs should continue.
- **Novelty.** In simulation, each correction produces a common starting point for six runs. Two heads learn the expected progress from keeping the previous policy or switching to its partner.
- **Evidence.** With the same recovery procedure and GPT limit, learned routing succeeded on 52.44% of 2,500 RoboCasa365 episodes. Always switching reached 46.04% and testing the original policy first reached 48.52%.
- **Limitation.** The physical humanoid tested the original policy after correction. Its 43 successes in 60 trials measure a system with a different routing rule.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Losing the lid in one camera

The second frame in the top row still shows the blender and the robot arm. Why intervene? The authors report that the lid has left the wrist camera's field of view even though the global camera can still see it. GR00T N1.5 is controlling the arm. Replacing it immediately with π₀.₅ would give the new policy that same wrist view. Instead, GPT moves the end effector until the lid comes back into view. Only then does π₀.₅ take over. The lower row follows GR00T alone. The figure documents the handoff, with no numerical score for the lid or final task verdict. [Fig. 4](https://arxiv.org/pdf/2612.50263v1#page=7)

ARMS calls the VLA that was in control the **owner**. During the GPT correction, GR00T keeps that designation. This gives the two outputs of the router a precise meaning. Retain would send the arm back to GR00T. Switch would send it to π₀.₅. If π₀.₅ takes over and encounters a later alarm, the same two outputs refer to the opposite policies. [§3.1](https://arxiv.org/pdf/2612.50263v1#page=2)

### What triggers a correction

A policy issues an action chunk, a sequence of commands the robot executes together. SAFER-accel checks two risk signals at the end of each complete VLA chunk. To make SAFE sensitive to mistakes made by the other detector, the authors train it on development failures that accel missed and successes that accel flagged. They standardize each stream separately using successful trajectories. For each stream, add its new standardized score minus 0.25 to the previous running total and clip the result at zero. A run of modest scores can thus undo earlier evidence of trouble. [§3.2](https://arxiv.org/pdf/2612.50263v1#page=2) · [Eqs. 2–3](https://arxiv.org/pdf/2612.50263v1#page=3)

Each stream gets its own threshold from a 90th-percentile calibration rule on 50 successes. Either total exceeding its threshold raises an alarm. The paper leaves open which signal fired in the lid example. Compare [ReSET's check of a newly proposed action chunk before it moves the arm](/paper/p/2612.24820/). The distinction matters when saving a state for replay. In ARMS the just-completed commands have already changed the scene.

### What GPT sees and how long it can act

Specific-Memory-Augmented-GPT (SMAG) supplies GPT-6 Astra with nearby examples of what happened on past attempts. The lookup answers three questions in order. [§3.4, Eq. 4](https://arxiv.org/pdf/2612.50263v1#page=4)

| Question | How SMAG narrows the search |
| --- | --- |
| Which runs are relevant? | Filter training rollouts by benchmark and task, check robot, camera and action compatibility, then separate successes from failures. Each stored rollout used one VLA throughout. |
| Which scenes started alike? | Compare frozen DINOv2 features of the initial external camera images. Pick up to three successes and three failures from distinct initial-state families within each group. |
| Where in each run is the arm doing something similar? | Encode the instruction and recent visual history with RoboMeter. In each candidate, find the timestamp with the highest cosine similarity to the current history. |

One window spans three chunks. A retrieved example extends one window before and one after its matching timestamp. It contains synchronized images from three views at key instants, all intervening actions, the observed effects and the outcome of that recorded run. The future half belongs to a past demonstration. The live robot supplies observations and executed history only up to the present. SMAG keeps the same examples throughout one intervention and updates the live feedback for each new chunk. GPT issues numerical end-effector commands. The main text leaves their exact coordinate convention and vector size unspecified. [§§3.3–3.4](https://arxiv.org/pdf/2612.50263v1#page=3)

{% assign system_diagram = page.figures[1] %}
{% include paper-figure.html figure=system_diagram lang="en" %}

On RoboCasa365 at 20 Hz, a chunk of 16 steps lasts 0.8 seconds. With enough time and budget, GPT runs for two windows, or six chunks. RoboMeter scores the endpoints after 2.4 and 4.8 seconds. If the first score is positive and the second strictly higher, GPT hands back control. Otherwise it takes a third window, reaching 7.2 seconds. These durations measure executed motion. The response time for generating each chunk is a separate cost. [§§3.6–4.1](https://arxiv.org/pdf/2612.50263v1#page=5)

The task budget counts executed GPT chunks across the whole episode. Take the mean chunk count of successful GPT-only runs, multiply it by one fifth for RoboCasa365 or one half for LIBERO-Pro, and round up. The simulator's own termination rule ends the episode. If the allowance runs out first, the current state goes straight to the router, as do subsequent alarms. This is why a handoff can happen before the usual two-window check.

### Making a fair training pair

Imagine comparing GR00T after GPT restores a clear wrist view with π₀.₅ after a different correction leaves the lid near the image boundary. The two outcomes would mix the quality of the correction with the choice of policy. The authors instead share each individual correction across both choices. They can repeat GPT recovery to generate a new set of conditions for the next comparison. [§3.3](https://arxiv.org/pdf/2612.50263v1#page=3)

In the original data collection, the simulator restores a checkpoint three windows before a recorded alarm. With a two-window correction, the branches start one window before the recorded alarm time. With three windows, they start at that time. Each of the six runs inherits the corrected state, execution history and time remaining at the actual endpoint. Three runs keep the owner and three use its partner. Each uses one policy for the entire continuation. Rewinding and branching happen during data collection. Online recovery begins when the alarm fires.

{% assign supervision = page.figures[2] %}
{% include paper-figure.html figure=supervision lang="en" %}

An early failure can keep the arm from ever reaching a later operation. To choose which alarms to revisit, the authors group similar operations using the action head's final denoising features. They mean-pool over the executed chunk, normalize to unit length, reduce dimensions with PCA and cluster with HDBSCAN per task. Clusters below the median count get additional samples a window apart with one window of correction. Dense clusters get wider spacing and keep the original three-window correction allowance. [§3.3, Fig. 3](https://arxiv.org/pdf/2612.50263v1#page=4)

RoboMeter learns from progress and preference labels via LoRA and is then frozen. For each duration, subtract the score at the shared start from the score at the end of each branch. Average these changes separately for the three retain and three switch runs. A three-window run also yields scores at the first two endpoints. For example, a single 7.2-second continuation on RoboCasa365 can contribute at 2.4, 4.8 and 7.2 seconds. LIBERO-Pro executes five steps per chunk, so its three horizons are 0.75, 1.5 and 2.25 seconds. [Eqs. 5–6](https://arxiv.org/pdf/2612.50263v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.50263v1#page=5)

A shared multilayer perceptron (MLP) receives the RoboMeter encoding of the instruction and visual history, past actions and robot states, the owner, the remaining time and the requested horizon. Each head predicts one scalar gain. Training minimizes the sum of two Huber losses against the two means, leaving the VLAs frozen. A branch can earn progress for part of a task even if it has yet to finish it.

At execution the router chooses the longest horizon both choices support within the remaining time. It switches only when predicted switch gain minus predicted retain gain exceeds the threshold fixed for that horizon on validation data. A tie at the threshold keeps the owner. In the blender example the selected π₀.₅ runs a full chunk before monitoring resumes. Changing owners also resets or rebuilds the detector state. [Eq. 7](https://arxiv.org/pdf/2612.50263v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.50263v1#page=7)

## Evidence

### How much does the choice after recovery buy?

RoboCasa365 supplies 18 Atomic Seen, 16 Composite Seen and 16 Composite Unseen tasks. Fifty seeds per task give 2,500 episodes per VLA configuration. The authors deliberately start with the weaker standalone VLA of the pair. These results pool all episodes, including those in which the monitor stays silent. [§4.1](https://arxiv.org/pdf/2612.50263v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.50263v1#page=7)

| RoboCasa365 simulation | Who moves after SMAG? | Task success |
| --- | --- | ---: |
| GR00T alone | No recovery | 40.04% |
| π₀.₅ alone | No recovery | 45.60% |
| Fixed GR00T | Always GR00T | 42.72% |
| Fixed π₀.₅ | Always π₀.₅ | 48.44% |
| Blind switch, GR00T start | Always the other VLA | 46.04% |
| RoboMeter Switch, GR00T start | Test the owner, switch on low progress | 48.52% |
| ARMS, GR00T start | Compare predicted gains | 52.44% |

Keeping GR00T after every correction adds 67 successes over GR00T alone. Allowing the learned router to choose the next policy adds another 243 successes over that fixed return rule. The 12.40 percentage points above the starting policy therefore include both changes. Against the stronger standalone π₀.₅, the advantage is 6.84 points. Giving that stronger policy access to SMAG narrows the gap to 4.00 points. [§4.4](https://arxiv.org/pdf/2612.50263v1#page=6)

The closest comparison of routing rules fixes the starting policy, the pair, SMAG and the GPT cap. Learned routing gains 6.40 points over switching blindly and 3.92 over RoboMeter Switch. The latter lets the owner act for a probe window and switches if its measured progress is at or below a calibrated threshold. The authors choose the probe duration of one, two or three windows together with the threshold to maximize episode success on separate development runs. That probe itself moves the arm. The mean number of GPT chunks per rollout also varies, from 7.17 for RoboMeter Switch to 7.48 for ARMS and 7.79 for blind switching. The comparison measures the consequences of each rule over a whole episode. [Eq. 8](https://arxiv.org/pdf/2612.50263v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.50263v1#page=6)

The paired evaluation shares the trajectory up to the first alarm and branches there. Against GR00T alone, ARMS converts 373 failures into successes and loses 63 previous successes. That gives 1,001 + 373 − 63 = 1,311 successes. These are episode counts. The six branches used for training start later in the decision process, after a common correction, and measure progress. [Table 2](https://arxiv.org/pdf/2612.50263v1#page=6)

With the GR00T start, removing GPT yields 41.76%, restoring GPT with a basic prompt yields 47.08%, and adding the retrieved context reaches 52.44%. Separately, omitting the sampling adjustment yields 50.68%. The 44 additional successes with rebalancing came with a change in both sample spacing and correction duration for scarce operations. [Table 3](https://arxiv.org/pdf/2612.50263v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.50263v1#page=8)

### When the starting policy matters

LIBERO-Pro has 400 episodes per perturbation across five perturbations. The same 2,000 episodes also form four task suites of 500 each. Starting with π₀, ARMS succeeds 1,174 times (58.70%), ahead of π₀ alone by 251 successes (12.55 points) and π₀.₅ alone by 99 (4.95 points). Fixed π₀.₅ with SMAG succeeds 1,153 times, leaving just 21 successes between the two systems. [Table 2](https://arxiv.org/pdf/2612.50263v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.50263v1#page=7)

On the swap perturbation, π₀ alone manages 4.75%. Starting with it brings ARMS to 22.50%, still below the 25.75% of π₀.₅ alone. Starting with π₀.₅ raises ARMS to 26.75% on swap and 61.85% overall. The stronger start also raises pooled RoboCasa365 success to 53.84%, though Composite Seen drops from 29.13% to 27.88%. The GPT-only LIBERO-Pro reference of 95.33% uses a separate 600 episodes. [Tables 3–4](https://arxiv.org/pdf/2612.50263v1#page=7)

False alarms spend the same allowance as useful interventions. Averaging the six RoboCasa365 policy and subset combinations equally, adding accel to SAFE raises the true positive rate from 62.08% to 81.95% and the false positive rate from 8.72% to 16.10%. The reported mean GPT response is 24.44 seconds per chunk on RoboCasa365 and 16.18 on LIBERO-Pro. The latter benchmark reports 6.37 chunks for π₀-start ARMS averaged over successes only. A missed alarm gives the system no opportunity to intervene. [§4.3](https://arxiv.org/pdf/2612.50263v1#page=6) · [§4.5](https://arxiv.org/pdf/2612.50263v1#page=7) · [§4.8](https://arxiv.org/pdf/2612.50263v1#page=8)

### Why π₀ appears twice on the physical robot

The dual-arm humanoid receives head and two wrist camera views, language and the last eight joint and gripper states. Each VLA was fine-tuned across three tasks for 30,000 steps before freezing. SMAG and RoboMeter draw on 100 successes and 100 failures per task, excluding evaluation seeds. The authors use a 160/40 split per task for RoboMeter. [§4.6](https://arxiv.org/pdf/2612.50263v1#page=8)

{% assign physical_example = page.figures[3] %}
{% include paper-figure.html figure=physical_example lang="en" %}

When π₀ displaces the bottom bowl, SMAG tries to push it back toward a familiar position. The robot then gives π₀ another turn so RoboMeter can measure its progress from the corrected position. RoboMeter Switch hands control to π₀.₅, which makes a smaller residual error and stacks the bowls. In the lower sequence π₀ alone drifts farther and fails. The authors report the switch but give no numeric probe score for this attempt. The procedure works without recreating a physical scene six times. [Fig. 5](https://arxiv.org/pdf/2612.50263v1#page=7) · [Eq. 8](https://arxiv.org/pdf/2612.50263v1#page=5)

| Physical task, 20 trials per method | π₀ | π₀.₅ | SMAG + RoboMeter Switch, π₀ start |
| --- | ---: | ---: | ---: |
| Barcode scanning | 10 | 12 | 12 |
| Handover and placement | 11 | 11 | 12 |
| Bowl stacking | 16 | 17 | 19 |
| Total successes | 37/60 | 40/60 | 43/60 |

The physical variant's 71.67% exceeds π₀ by 10 points and π₀.₅ by 5. Two of the three extra successes over π₀.₅ come from stacking. Scanning is tied. A physical comparison against the learned two-head router is absent from [Table 6](https://arxiv.org/pdf/2612.50263v1#page=8).

## Further Analysis

The most useful design choice here is when to save the state. Saving one corrected state per intervention lets a researcher vary the continuation policy while keeping the result of that particular correction intact.

**Limitation (my reading).** [Table 3](https://arxiv.org/pdf/2612.50263v1#page=7) compares complete routing rules and leaves open how much the learned router owes specifically to matching its training branches.

**Proposed check.** Train a second router on the same runs with the switch targets shuffled across correction attempts for the same alarm and horizon, then compare successes and newly lost successes on identical held-out starts.

### Related Papers

- [SAVER uses successful demonstrations to choose which part of the robot state to correct before returning to π₀.](/paper/p/2612.16278/) ARMS also retrieves failed attempts and can change the policy after recovery.
- [AirDive counts rescues and disruptions to select tasks for a scripted reach before a frozen policy starts.](/paper/p/2612.47757/) ARMS makes the choice of who continues during the episode.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손목 카메라에서 블렌더 뚜껑이 사라졌다면 다른 vision-language-action policy(VLA)에 제어를 넘겨도 똑같은 시야에서 시작한다.
- **기여.** ARMS는 정해진 횟수 안에서 GPT가 먼저 로봇을 움직여 상황을 개선한 뒤, 가중치를 고정한 두 VLA 중 다음 동작을 맡을 쪽을 고른다.
- **Novelty.** 시뮬레이션에서 보정 한 번이 끝날 때마다 똑같은 상태에서 여섯 번 실행한다. 두 head가 기존 policy를 유지할 때와 교체할 때의 예상 진행량을 각각 학습한다.
- **검증.** RoboCasa365 2,500회에서 보정 방법과 GPT 사용 한도를 같게 두면 매번 교체할 때 46.04%, 원래 policy를 잠시 시험해 보고 고를 때 48.52%, 학습한 router가 고를 때 52.44% 성공했다.
- **한계.** 실물 휴머노이드는 보정 후 원래 policy를 다시 시험했다. 60회 중 43회 성공은 이 별도 선택 규칙을 사용한 결과다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 한쪽 카메라에서만 사라진 뚜껑

윗줄 두 번째 사진에는 블렌더와 로봇 팔이 여전히 잘 보인다. 그런데 왜 경보가 울렸을까. 저자들에 따르면 외부 카메라에는 보이는 뚜껑이 손목 카메라의 시야에서 벗어났다. 이때 로봇 팔을 움직이던 GR00T N1.5를 곧바로 π₀.₅로 교체하면 새 policy도 같은 손목 영상을 받게 된다. GPT가 먼저 로봇 말단을 옮겨 뚜껑이 다시 손목 카메라에 들어오게 한다. 그 뒤 π₀.₅가 제어를 이어받는다. 아랫줄은 GR00T만 계속 실행한 경우다. 이 그림에서 확인할 수 있는 범위는 제어를 넘기는 과정까지다. 뚜껑 사례의 점수나 최종 과제 성공 판정은 따로 표시하지 않았다. [그림 4](https://arxiv.org/pdf/2612.50263v1#page=7)

ARMS는 지금까지 제어를 맡아 온 VLA를 **owner**라고 부른다. GPT가 잠깐 움직이는 동안에도 이 사례의 owner는 GR00T다. 그래야 다음 policy를 고르는 router의 두 출력이 무엇을 뜻하는지 정할 수 있다. 유지(retain)하면 GR00T가 돌아오고, 교체(switch)하면 π₀.₅가 맡는다. 일단 π₀.₅로 넘어간 뒤 경보가 또 울리면 같은 두 출력이 가리키는 policy가 서로 바뀐다. [§3.1](https://arxiv.org/pdf/2612.50263v1#page=2)

### 보정을 시작하는 기준

Policy가 여러 동작을 한꺼번에 내놓는 단위를 action chunk라고 한다. SAFER-accel은 VLA가 한 chunk를 끝까지 실행할 때마다 두 가지 위험 신호를 확인한다. 저자들은 먼저 개발용 데이터에서 accel이 놓친 실패와 잘못 경보를 낸 성공 사례를 골라 SAFE를 학습한다. 한 감지기가 잘못 판단한 상황을 다른 쪽이 익히게 하는 것이다. 각 신호를 성공 사례에서 구한 평균과 표준편차로 따로 표준화한다. 신호별로 새 표준화 점수에서 0.25를 빼고 직전 누적값에 더한다. 합이 음수면 0으로 돌려놓는다. 낮은 점수가 이어지면 앞서 쌓인 위험 신호의 영향이 줄어든다. [§3.2](https://arxiv.org/pdf/2612.50263v1#page=2) · [식 2–3](https://arxiv.org/pdf/2612.50263v1#page=3)

성공 사례 50개로 각 감지기의 경보 기준을 따로 정한다. 90백분위수를 쓰며 둘 중 한쪽이라도 누적값이 자기 기준을 넘으면 경보가 울린다. 뚜껑 사례에서 어느 신호가 먼저 기준을 넘었는지는 밝히지 않았다. [ReSET이 새 action chunk를 팔이 움직이기 전에 검사하는 방식](/paper/p/2612.24820/)과 비교해 보면, 경보 순간을 저장해 다시 실행할 때 차이가 생긴다. ARMS에서 경보가 울린 시점에는 방금 마친 동작이 이미 장면을 바꿔 놓았다.

### GPT에 보여 줄 기록과 움직일 수 있는 시간

Specific-Memory-Augmented-GPT(SMAG)는 비슷한 상황을 겪은 과거 기록을 찾아 GPT-6 Astra에 보여 준다. 검색 순서에 따라 세 가지 질문에 답한다. [§3.4, 식 4](https://arxiv.org/pdf/2612.50263v1#page=4)

| 질문 | 검색 범위를 좁히는 방법 |
| --- | --- |
| 어떤 실행 기록을 참고할 수 있나 | 학습용 기록 중 benchmark와 과제가 같고 로봇·카메라·동작이 호환되는 것만 남긴다. 각 기록은 VLA 하나가 끝까지 실행했다. 최종 성공과 실패를 나눠 둔다. |
| 처음 물체 배치가 비슷했나 | 가중치를 고정한 DINOv2로 첫 외부 카메라 영상의 특징을 비교한다. 성공과 실패에서 최대 세 건씩 고르되 각 집단 안에서 초기 상태가 서로 다른 그룹에 속하게 한다. |
| 각 기록의 어느 순간이 지금과 비슷한가 | 지시문과 최근 영상 이력을 RoboMeter로 인코딩한다. 각 후보 기록에서 지금의 표현과 cosine similarity가 가장 높은 시각을 찾는다. |

여기서 한 구간은 chunk 세 개다. 시각을 골랐다면 그 앞뒤로 한 구간씩 가져온다. 각 예시에는 주요 시점에 동기화한 세 시야의 영상, 그사이에 실행한 모든 동작, 관측된 변화와 최종 결과가 들어간다. 기준 시각 뒤의 장면을 볼 수 있는 이유는 과거 시연이기 때문이다. 지금 움직이는 로봇에서는 현재까지 얻은 관측과 실행 이력만 쓴다. 한 번 개입하는 동안에는 검색한 예시를 그대로 두고 chunk마다 새 관측과 동작 결과를 반영한다. GPT가 내놓는 말단 명령은 수치로 표현하며, 정확한 좌표계와 벡터 차원은 본문에 명시하지 않았다. [§§3.3–3.4](https://arxiv.org/pdf/2612.50263v1#page=3)

{% assign system_diagram = page.figures[1] %}
{% include paper-figure.html figure=system_diagram lang="ko" %}

RoboCasa365에서 20 Hz로 16 step을 실행하면 한 chunk에 0.8초가 걸린다. 시간과 사용 한도가 넉넉할 때 GPT는 우선 두 구간, 즉 여섯 chunk를 움직인다. 2.4초와 4.8초에 RoboMeter가 각각 진행도를 매긴다. 첫 점수가 양수이고 두 번째 점수가 첫 점수보다 높으면 여기서 제어를 넘긴다. 조건을 만족하지 못하면 세 번째 구간까지 총 7.2초 동안 움직인다. 이 시간은 명령을 실행한 길이다. GPT가 각 chunk를 생성하는 데 걸리는 응답 시간은 별도로 든다. [§§3.6–4.1](https://arxiv.org/pdf/2612.50263v1#page=5)

과제별 사용 한도는 한 episode에서 실행한 GPT chunk를 모두 합쳐 적용한다. GPT 단독으로 성공한 실행의 평균 chunk 수에 RoboCasa365는 5분의 1, LIBERO-Pro는 2분의 1을 곱하고 올림한다. 시뮬레이터의 종료 조건에 도달하면 그대로 끝난다. 과제가 남았는데 한도를 다 쓰면 그 즉시 현재 상태에서 router가 policy를 고른다. 그 뒤의 경보도 곧바로 router로 간다. 따라서 앞서 설명한 두 구간의 점수를 다 보기 전에 제어를 돌려줘야 할 수도 있다.

### 같은 상태에서 여섯 번 실행하는 이유

GPT가 한 번은 뚜껑을 손목 영상 한가운데로 가져오고 다른 한 번은 가장자리에 간신히 걸치게 했다고 가정해 보자. 첫 장면은 GR00T가, 두 번째 장면은 π₀.₅가 이어받았다면 보정을 잘한 덕인지 policy를 잘 고른 덕인지 구분하기 어렵다. 그래서 저자들은 한 번의 보정 결과를 두 선택지가 함께 쓰게 했다. GPT 보정을 새로 시도하면 그 결과에서 또 한 묶음의 비교를 시작할 수 있다. [§3.3](https://arxiv.org/pdf/2612.50263v1#page=3)

기본 학습 데이터 수집에서는 기록된 경보보다 세 구간 앞의 시뮬레이터 상태를 복원한다. 두 구간만 보정했다면 원래 경보 시각보다 한 구간 앞에서, 세 구간을 모두 썼다면 원래 경보 시각에서 갈라진다. 여섯 번 모두 실제 보정이 끝난 순간의 상태와 실행 이력, 남은 시간을 그대로 이어받는다. 세 번은 기존 owner를 유지하고 세 번은 상대 policy로 교체한다. 각 경로에서는 끝까지 한 policy만 실행한다. 이렇게 되감고 갈라지는 과정은 학습 데이터를 만들 때 쓴다. 실제 실행 중에는 경보가 울린 현재 상태에서 보정을 시작한다.

{% assign supervision = page.figures[2] %}
{% include paper-figure.html figure=supervision lang="ko" %}

초반 동작에서 계속 실패하면 후반 동작은 아예 시도해 보지 못할 수 있다. 저자들은 어떤 경보 주변에서 표본을 더 모을지 정하기 위해 action head의 마지막 denoising 단계에서 비슷한 동작을 찾는다. 실행한 chunk에 걸쳐 특징을 평균 내고 길이가 1이 되도록 정규화한 뒤 PCA로 차원을 줄이고 과제별로 HDBSCAN을 적용한다. 표본 수가 중앙값에 못 미치는 군집에서는 한 구간 간격으로 표본을 더 뽑고 GPT 보정도 한 구간만 한다. 표본이 많은 군집에서는 간격을 넓히되 기존의 세 구간 보정 한도를 둔다. [§3.3, 그림 3](https://arxiv.org/pdf/2612.50263v1#page=4)

진행도와 선호도 데이터로 RoboMeter를 LoRA 방식으로 학습한 뒤 가중치를 고정한다. 같은 길이만큼 움직인 각 경로의 끝 점수에서 공통 출발점의 점수를 뺀 값이 진행량이다. 유지한 세 번과 교체한 세 번을 따로 평균 내면 두 개의 학습 target이 나온다. 세 구간을 실행했다면 앞의 두 구간이 각각 끝났을 때의 점수도 이미 있다. 예를 들어 RoboCasa365에서 7.2초짜리 경로 하나로 2.4초, 4.8초, 7.2초의 세 시점을 채점할 수 있다. LIBERO-Pro는 한 chunk에 다섯 step을 실행해 세 예측 구간이 0.75초, 1.5초, 2.25초다. [식 5–6](https://arxiv.org/pdf/2612.50263v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.50263v1#page=5)

공통 MLP에는 RoboMeter가 인코딩한 지시문과 영상 이력, 과거 동작과 로봇 상태, owner, 남은 시간과 예측할 구간 길이가 들어간다. 두 head는 진행량을 한 값씩 출력한다. 각 예측과 해당 평균 사이의 Huber loss 두 개를 더해 최소화하고 VLA 가중치는 유지한다. 과제를 아직 마치지 못한 경로도 그동안 얼마나 진전했는지 학습에 기여할 수 있다.

실행할 때는 남은 시간 안에서 두 선택지 모두 지원하는 가장 긴 예측 구간을 고른다. 교체할 때의 예상 진행량에서 유지할 때의 예상 진행량을 뺀다. 이 차이가 검증 데이터로 미리 정한 해당 구간의 문턱값을 넘어야 교체한다. 문턱값과 같으면 기존 owner를 유지한다. 블렌더 사례에서는 선택된 π₀.₅가 한 chunk를 끝까지 실행한 다음 감시를 재개한다. Owner가 바뀌면 감지기의 상태도 초기화하거나 다시 구성한다. [식 7](https://arxiv.org/pdf/2612.50263v1#page=5) · [그림 4](https://arxiv.org/pdf/2612.50263v1#page=7)

## 검증 결과

### 보정 뒤에 누가 이어받느냐에 따라 성공이 얼마나 늘었나

RoboCasa365는 Atomic Seen 18개, Composite Seen 16개, Composite Unseen 16개 과제로 구성된다. VLA를 쓰는 조건마다 과제당 50개 seed로 2,500회 실행한다. 저자들은 두 VLA 중 단독 성적이 낮은 쪽에서 의도적으로 시작했다. 경보가 한 번도 울리지 않은 경우까지 합쳐 전체 성공률을 구한다. [§4.1](https://arxiv.org/pdf/2612.50263v1#page=5) · [표 3](https://arxiv.org/pdf/2612.50263v1#page=7)

| RoboCasa365 시뮬레이션 | SMAG 다음 동작을 맡는 쪽 | 성공률 |
| --- | --- | ---: |
| GR00T 단독 | 보정 없음 | 40.04% |
| π₀.₅ 단독 | 보정 없음 | 45.60% |
| GR00T 고정 | 매번 GR00T | 42.72% |
| π₀.₅ 고정 | 매번 π₀.₅ | 48.44% |
| Blind switch, GR00T 시작 | 매번 다른 VLA로 교체 | 46.04% |
| RoboMeter Switch, GR00T 시작 | 기존 owner를 시험해 진행량이 작으면 교체 | 48.52% |
| ARMS, GR00T 시작 | 양쪽의 예상 진행량을 비교해 선택 | 52.44% |

보정한 뒤 항상 GR00T에 돌려주는 것만으로 GR00T 단독보다 67건 더 성공했다. 보정 뒤 매번 GR00T로 돌아가던 규칙을 학습한 router의 선택으로 바꾸자 성공이 243건 더 늘었다. 따라서 출발점인 GR00T보다 12.40%p 높다는 수치에는 두 변화가 모두 포함된다. 단독 성적이 더 높은 π₀.₅와 비교하면 6.84%p 차이다. 이 π₀.₅에도 SMAG를 붙여 주면 격차는 4.00%p로 줄어든다. [§4.4](https://arxiv.org/pdf/2612.50263v1#page=6)

선택 규칙끼리 비교할 때는 시작 policy와 후보 두 개, SMAG, GPT 사용 한도를 맞췄다. 학습한 router의 성공률은 무조건 교체할 때보다 6.40%p, RoboMeter Switch보다 3.92%p 높았다. RoboMeter Switch는 기존 owner를 잠시 실행해 측정한 진행량이 미리 정한 값 이하면 교체한다. 저자들은 별도 개발용 실행에서 과제 성공률이 가장 높도록 시험 길이(한 구간에서 세 구간)와 문턱값을 함께 정했다. 이 시험 동작 자체가 팔의 위치를 바꾼다. 실제로 쓴 GPT chunk 수도 한 번 실행할 때 평균 RoboMeter Switch 7.17개, ARMS 7.48개, 무조건 교체 7.79개로 달랐다. 이 비교는 각 선택 규칙이 한 episode 전체에 미친 영향을 보여 준다. [식 8](https://arxiv.org/pdf/2612.50263v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.50263v1#page=6)

평가할 때는 첫 경보까지 같은 경로를 실행하고 그 지점에서 갈라져 성패를 짝지어 센다. GR00T 혼자서는 실패했는데 ARMS로 성공한 경우가 373건이고, GR00T가 혼자서는 성공했는데 ARMS로 실패한 경우가 63건이다. 그래서 전체 성공은 1,001 + 373 − 63 = 1,311건이다. 여기서 세는 단위는 episode다. 앞서 학습에 쓴 여섯 갈래는 의사결정 순서상 그다음인 공통 보정 직후에 갈라지며 구간별 진행량을 잰다. [표 2](https://arxiv.org/pdf/2612.50263v1#page=6)

GR00T에서 시작해 GPT를 빼면 41.76%, 기본 프롬프트로 GPT 보정을 넣으면 47.08%, 검색한 예시까지 주면 52.44%다. 별도 실험에서 표본 수 조정을 빼면 50.68%였다. 표본 수를 조정해 44건을 더 성공한 조건에서는 드문 동작의 표본 간격과 보정 길이가 함께 달라졌다. [표 3](https://arxiv.org/pdf/2612.50263v1#page=7) · [표 7](https://arxiv.org/pdf/2612.50263v1#page=8)

### 시작 policy가 결과를 바꾸는 조건

LIBERO-Pro에서는 다섯 교란 조건마다 400회를 실행한다. 같은 2,000회를 과제 기준으로 나누면 네 종류에 각각 500회다. π₀에서 시작한 ARMS는 1,174회 성공했다(58.70%). π₀ 단독보다 251건(12.55%p), π₀.₅ 단독보다 99건(4.95%p) 많다. π₀.₅로 고정하고 SMAG를 붙인 경우에는 1,153회 성공해 격차가 21건까지 줄어든다. [표 2](https://arxiv.org/pdf/2612.50263v1#page=6) · [표 4](https://arxiv.org/pdf/2612.50263v1#page=7)

swap 조건에서 π₀ 혼자서는 4.75%만 성공한다. 이 policy에서 시작한 ARMS는 22.50%까지 올라가도 π₀.₅ 단독의 25.75%에 못 미친다. 시작을 π₀.₅로 바꾸면 ARMS가 swap에서 26.75%, 전체에서 61.85%까지 오른다. RoboCasa365에서도 π₀.₅로 시작하면 전체가 53.84%까지 오르지만 Composite Seen에서는 29.13%에서 27.88%로 내려간다. LIBERO-Pro에서 GPT 단독으로 얻은 95.33%는 별도 600회 실험이다. [표 3–4](https://arxiv.org/pdf/2612.50263v1#page=7)

오경보로 개입해도 GPT 사용 한도가 줄어든다. RoboCasa365에서 두 policy와 세 과제군의 여섯 조합에 같은 비중을 주고 평균을 내면 SAFE에 accel을 더할 때 실패를 잡는 비율은 62.08%에서 81.95%로, 성공할 때도 경보가 울리는 비율은 8.72%에서 16.10%로 오른다. GPT의 평균 응답 시간은 chunk당 RoboCasa365에서 24.44초, LIBERO-Pro에서 16.18초다. LIBERO-Pro의 π₀ 시작 ARMS가 쓴 평균 6.37 chunk는 성공한 경우에만 집계했다. 감지기가 실패를 끝까지 놓치면 보정과 교체를 시도할 기회도 없다. [§4.3](https://arxiv.org/pdf/2612.50263v1#page=6) · [§4.5](https://arxiv.org/pdf/2612.50263v1#page=7) · [§4.8](https://arxiv.org/pdf/2612.50263v1#page=8)

### 실물에서 π₀가 두 번 등장하는 이유

양팔 휴머노이드에는 머리와 양쪽 손목의 카메라 영상, 언어 지시, 최근 여덟 시점의 관절과 그리퍼 상태가 들어간다. 각 VLA는 세 과제를 함께 30,000 step 동안 fine-tuning한 뒤 고정했다. SMAG와 RoboMeter에 쓴 기록은 과제당 성공과 실패 각각 100개다. 평가에 쓸 seed는 제외했고 RoboMeter는 과제마다 160개와 40개로 나눠 사용했다. [§4.6](https://arxiv.org/pdf/2612.50263v1#page=8)

{% assign physical_example = page.figures[3] %}
{% include paper-figure.html figure=physical_example lang="ko" %}

π₀가 아래 그릇을 밀어 버리자 SMAG가 그릇을 익숙한 위치로 되밀려고 한다. 로봇은 보정이 끝난 위치에서 π₀가 얼마나 진전하는지 RoboMeter로 측정하기 위해 π₀에 다시 한 번 제어를 맡긴다. 이때 RoboMeter Switch가 π₀.₅로 넘긴다. π₀.₅는 그 뒤에도 조금 빗나가지만 오차가 더 작아 그릇을 쌓는 데 성공한다. 아랫줄에서 π₀ 혼자 실행했을 때는 더 멀리 벗어나 실패한다. 이 시도에서 측정한 진행량의 수치는 따로 제시하지 않았다. 이 절차를 쓰면 실물 장면을 여섯 번 똑같이 복원할 필요가 없다. [그림 5](https://arxiv.org/pdf/2612.50263v1#page=7) · [식 8](https://arxiv.org/pdf/2612.50263v1#page=5)

| 실물 과제별 성공 수, 방식당 20회 | π₀ | π₀.₅ | SMAG + RoboMeter Switch, π₀ 시작 |
| --- | ---: | ---: | ---: |
| 바코드 스캔 | 10 | 12 | 12 |
| 물체를 건네고 내려놓기 | 11 | 11 | 12 |
| 그릇 쌓기 | 16 | 17 | 19 |
| 전체 성공 수 | 37/60 | 40/60 | 43/60 |

실물 방식의 성공률 71.67%는 π₀보다 10%p, π₀.₅보다 5%p 높다. π₀.₅보다 더 성공한 세 건 중 두 건이 그릇 쌓기에서 나왔다. 스캔 과제는 동률이다. 학습한 두 head를 쓰는 router와 실물에서 직접 비교한 결과는 [표 6](https://arxiv.org/pdf/2612.50263v1#page=8)에 없다.

## 추가 분석

이 실험에서 가져올 만한 설계는 상태를 저장하는 시점이다. 개입할 때마다 보정이 끝난 상태를 하나씩 저장해 두면 그 보정의 결과를 그대로 둔 채 다음 동작을 맡을 policy만 바꿀 수 있다.

**한계(필자의 판단).** [표 3](https://arxiv.org/pdf/2612.50263v1#page=7)은 선택 규칙 전체를 비교해서, 학습할 때 분기의 출발점을 일치시킨 것만으로 얼마나 좋아졌는지는 알기 어렵다.

**확인 제안.** 같은 경보와 예측 구간 안에서 서로 다른 보정 시도끼리 교체 쪽 target만 섞어 두 번째 router를 학습한 뒤, 평가용 시작점을 맞춰 성공 수와 새로 잃은 성공 수를 비교해 볼 수 있다.

### 관련 논문

- [SAVER는 성공 시연에서 어떤 상태를 고칠지 찾아 π₀에 제어를 돌려준다.](/paper/p/2612.16278/) ARMS는 실패 기록도 검색하고 보정 후에 policy를 바꿀 수 있다.
- [AirDive는 새로 얻고 잃는 성공 수를 세어 policy 시작 전에 팔을 뻗어 줄 과제를 고른다.](/paper/p/2612.47757/) ARMS는 실행 도중에 누가 계속할지 고른다.
