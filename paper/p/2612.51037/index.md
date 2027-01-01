---
layout: paper-brief
nav_exclude: true
section: paper
title: "Where Do World Action Models Read Language? Instructions Reach the Action Through Video Tokens"
description: "On RoboLab-120, Cosmos 3 Nano followed a different instruction when researchers swapped video states after layer 13. Why did the same swap after layer 6 fail?"
paper_id: "arxiv:2612.51037"
permalink: /paper/p/2612.51037/
comment_id: "paper-2612.51037"
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Jun Liu", "Yixun Hu", "Weihao Zeng", "Zhenjiang Fan", "Dajie Sun", "Zhenglun Kong", "Peiyan Dong", "Wenbin Zhang", "Geng Yuan", "Hao Tang", "Xue Lin", "Yanzhi Wang", "Dong Huang"]
affiliations: ["Carnegie Mellon University", "Princeton University", "Google DeepMind", "Stanford University", "University of California, Berkeley", "Harvard University", "MIT", "Florida International University", "University of Georgia", "Northeastern University", "EmbodyX Inc."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.51037v1
aliases: ["Cosmos3-Nano-Policy-DROID", "Cosmos 3 Nano", "Cosmos 3 Edge", "FLUX 3 Action", "Praxis-1", "RoboLab-120", "Instruction masking", "Video state interchange"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.51037v1
summary: "Cosmos 3 Nano uses video tokens to carry a language instruction into its actions. With the original prompt in place, swapping in video states from a second instruction after layer 13 raised success on that second task from 6.9% to 60.6% across 80 pairs."
summary_ko: "Cosmos 3 Nano에서는 video token을 거쳐 지시가 행동에 전달된다. RoboLab의 과제 80쌍에서 원래 지시를 그대로 주고 13층을 지난 영상 표현만 다른 지시로 계산한 값으로 바꾸자, 다른 과제의 success rate가 6.9%에서 60.6%로 올랐다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, artifact.evaluation-protocol, family.wam, taskgen.video-prediction, goal.interpretability, audittarget.model-audit]
featured_tags: [family.wam, modelname.cosmos, modality.language, probe.counterfactual-test, goal.interpretability]
conditions:
  - label: "Cosmos 3 Nano · DROID checkpoint · RoboLab-120 with the default instruction and three camera views"
    source: "§3, Table 2, Appendices A–B and F, pp. 3–4, 6, 11, 14 and 16"
    tags: [methodrole.baseline, modelname.cosmos, datasetname.droid, trainstage.post-training, backbone.transformer, inference.multi-step, inference.stochastic, inference.sampling, evalenv.simulation, transfer.real-to-sim, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, action.joint-position, action.gripper-command, modality.language, modality.proprioception, cameraview.multi-view, task.grasping, task.pick-and-place, scenario.tabletop, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [cameraview.external-camera, origin.simulated, use.policy-input]
      - [cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "Nano · RoboLab-120 · length controls, layer masks and query groups"
    source: "§§4.1–4.2.4, Figs. 2 and 8, Tables 1–2, 4 and 6, pp. 4–7, 12–13 and 17"
    tags: [methodrole.ablation, modelname.cosmos, trainstage.training-free, evalenv.simulation, evalcoverage.multi-task-evaluation, modality.language, protocol.closed-loop-rollout, issue.prompt-sensitivity, probe.input-perturbation, probe.controlled-ablation, ablation.frozen-policy, auditoutcome.sensitivity, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Nano · switch the instruction after 64 steps or replace internal states during denoising · 80 ordered RoboLab pairs"
    source: "§§4.2.5–4.2.6 and Appendices I–J, Tables 9–12, pp. 7 and 19–21"
    tags: [methodrole.ablation, modelname.cosmos, trainstage.training-free, evalenv.simulation, modality.language, protocol.closed-loop-rollout, execution.action-chunking, probe.counterfactual-test, probe.controlled-ablation, probe.input-perturbation, annotation.object-pose, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Nano · RoboLab-120 · rescale instruction attention and vary classifier-free guidance"
    source: "§4.2.7, Eq. 6 and Fig. 11, pp. 7, 20 and 22"
    tags: [methodrole.ablation, modelname.cosmos, trainstage.training-free, evalenv.simulation, protocol.closed-loop-rollout, modality.language, probe.controlled-ablation, auditoutcome.negative-result, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "FLUX 3 Action · DROID checkpoint · RoboLab joint-block masks and state interchange"
    source: "§4.3, Fig. 4, Tables 3, 8 and 12, pp. 7–8, 17–18 and 21"
    tags: [methodrole.ablation, datasetname.droid, backbone.transformer, inference.multi-step, modality.language, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.counterfactual-test, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Praxis-1 · DROID checkpoint · RoboLab encoder, action expert and state interchange"
    source: "§4.3, Figs. 4 and 10, Tables 3 and 12, pp. 7–8, 17–19 and 21"
    tags: [methodrole.ablation, datasetname.droid, fusion.cross-attention, modality.language, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.counterfactual-test, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Nano, Edge, FLUX 3 Action and Praxis-1 · RoboLab wording changes and failure classification"
    source: "§4.3, Fig. 9 and Appendices G–H, pp. 8, 14 and 16–18"
    tags: [methodrole.baseline, modelname.cosmos, datasetname.droid, evalenv.simulation, evalcoverage.multi-task-evaluation, modality.language, protocol.closed-loop-rollout, issue.prompt-sensitivity, probe.input-perturbation, probe.error-analysis, auditoutcome.failure-mode, annotation.object-pose, annotation.language-instruction, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Nano · offline predictions for 200 real DROID recordings · seven-joint error and hold-position control"
    source: "Appendix K, p. 22"
    tags: [modelname.cosmos, datasetname.droid, resourcerole.evaluation-source, datasource.real-world-data, datasource.robot-demonstrations, dataunit.episode, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, action.joint-position, modality.language, modality.proprioception, cameraview.multi-view, stage.offline-assessment, probe.controlled-ablation, probe.input-perturbation, statistics.paired-trials, statistics.significance-test]
figures:
  - image: /paper/p/2612.51037/images/instruction-paths.png
    alt:
      en: "A mustard bottle between two bins, two possible paths from text to action, and the results of blocking each path in three policies."
      ko: "통 두 개 사이에 놓인 겨자병, 지시가 action에 이르는 두 경로, 세 policy에서 각각의 경로를 차단한 결과."
    caption:
      en: "The robot’s left bin appears on the right in this simulator view. The pictures show one task. The percentages at right cover all 120 tasks when the two groups of queries lose access to the instruction separately in layers or blocks 7–13."
      ko: "이 simulator 화면 오른쪽이 로봇이 보는 왼쪽 통이다. 사진은 한 과제를 보여 준다. 오른쪽 수치는 7–13층 또는 해당 block에서 두 query 집단의 지시 접근을 각각 막았을 때 120개 과제 전체의 success rate다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.51037v1#page=1
  - image: /paper/p/2612.51037/images/onion-on-plate.png
    alt:
      en: "Three simulated attempts to put the red onion on the plate. The onion remains on the table in the bottom row."
      ko: "적양파를 접시에 올리는 세 번의 simulation. 맨 아래 행에서는 양파가 끝까지 탁자에 남아 있다."
    caption:
      en: "Follow the onion in front of the plate. The three end frames fall at steps 251, 352 and 900. Each intermediate column marks a fraction of its own episode, so the gripper positions in a column come from different control steps."
      ko: "접시 앞 양파를 따라가 보자. 맨 오른쪽 세 장을 찍은 시점은 각각 251, 352, 900 step이다. 중간 열도 각 episode의 진행 비율에 맞춰 뽑았으므로 같은 열에서 gripper 위치를 비교할 때는 경과 시간이 서로 다르다."
    locator: "Fig. 8, upper panel · PDF p. 17"
    source: https://arxiv.org/pdf/2612.51037v1#page=17
  - image: /paper/p/2612.51037/images/attention-and-masks.png
    alt:
      en: "Attention to instructions by layer on a log scale and success rates when different subsets of text are masked."
      ko: "층별로 지시에 준 attention을 로그 축에 표시한 곡선과 읽지 못하게 한 텍스트 범위에 따른 success rate."
    caption:
      en: "The curves fall sharply between layers 6 and 7. Compare the orange bars for hiding just the instruction in the two windows. The green bar instead hides the text that follows it in the first window."
      ko: "왼쪽 곡선이 6층과 7층 사이에서 급격히 떨어진다. 오른쪽 주황색 두 막대는 지시만 가린 결과다. 초록색은 첫 구간에서 지시 뒤에 오는 텍스트를 가린 경우다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.51037v1#page=5
  - image: /paper/p/2612.51037/images/three-architectures.png
    alt:
      en: "Nano reads a separate text tower, FLUX 3 updates text in shared blocks and Praxis-1 connects its encoder to an action expert."
      ko: "별도 tower에서 텍스트를 읽는 Nano, 공동 block에서 텍스트를 갱신하는 FLUX 3, encoder와 action expert를 연결한 Praxis-1."
    caption:
      en: "Read upward from the orange arrows. Block 13 ends the text-bearing encoder in Praxis-1. In FLUX 3 another fourteen blocks still update text alongside video and actions."
      ko: "주황색 화살표에서 위로 따라가면 Praxis-1은 block 13에서 텍스트를 처리하는 encoder가 끝난다. FLUX 3는 이후에도 14개 block에서 영상과 action을 처리하면서 텍스트를 갱신한다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.51037v1#page=8
---

## At a Glance

- **Problem.** When a robot reads a command and predicts its next actions together with future video, an attention map can point to the wrong layers for explaining its choice.
- **Contribution.** The authors locate where three released world action models use instructions by changing what each group of tokens can read while the robot acts.
- **Novelty.** They run two instructions on the same noisy input and move video states between the two computations to see which goal the arm pursues.
- **Evidence.** Across 240 RoboLab episodes per condition, hiding the instruction in layers 7–13 from Nano’s video queries cut success from 35.4% to 11.2%. Hiding it from the action queries gave 39.6%.
- **Limitation.** The closed-loop tests use simulation. The physical robot data measure how closely Nano predicts recorded commands.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Which object should the gripper reach for?

A red onion sits on the table in front of a plate of fruit. A wooden bowl stands beside it. In the RoboLab task **FruitsOnionToPlate**, the instruction tells the robot to put the onion on the plate. By a quarter of the way through one attempt, the gripper is already around the onion. At the same fraction of another attempt, the gripper is among the fruit on the plate. Both runs started from the same arrangement and received the same words. The researchers changed which layers could read them. [Fig. 8](https://arxiv.org/pdf/2612.51037v1#page=17)

{% assign onion = page.figures[1] %}{% include paper-figure.html figure=onion lang="en" %}

The camera above the table is for the reader. Cosmos3-Nano-Policy-DROID, a 16-billion-parameter **world action model** (WAM), receives a wrist view, two over-the-shoulder views and the current robot state. It predicts the next camera views and a chunk of commands for seven joints and the gripper together. The question is how the word *onion* influences those commands when both the video and the action parts of the network have access to the sentence. [§3](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendices B](https://arxiv.org/pdf/2612.51037v1#page=11) [and F](https://arxiv.org/pdf/2612.51037v1#page=14)

### One request to Nano

Nano inherits [the two towers of Cosmos 3](/paper/briefs/cosmos3/). The understanding tower reads the prompt in order. After the request about the onion comes a fixed description of the cameras, clip duration and resolution, followed by markers for generation. Each text position can incorporate earlier words. Even a camera description that stays identical across tasks can therefore have a different internal representation after a request about an onion.

The generation tower holds video and action tokens. Its first video frame and first action row supply the visual observation and robot state. It also holds noisy variables for eight future frames and 32 actions. In each of 36 layers, a **query** from a token scores the keys it can read. A softmax turns those scores into weights that sum to one. The token collects a weighted combination of values from the text and from other generation tokens. This gives an action two ways to learn the target. It can read text directly or draw on a video token that has already read the text. [§3, Eq. 1](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.51037v1#page=11)

At each of four denoising steps Nano makes a prediction with the prompt and another with an empty caption. Classifier-free guidance takes the latter prediction and adds three times the difference between the two, in the direction of the prompted prediction. The simulator executes 32 control steps before Nano receives a fresh observation for another chunk. RoboLab checks the task’s completion condition and ends an unsuccessful attempt at the time limit. [§3, Eq. 2](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.51037v1#page=11)

### Two ways to change what the model reads

In the top row the authors add a sentence indicating the request is complete. That takes the onion instruction from six tokens to twelve, matching the benchmark’s more specific wording without giving another clue about the target. The gripper closes around the onion, carries it over the plate and completes the task in 251 steps. The unmodified example in Figure 7 takes 294 steps. Each is one sampled trajectory. [Table 4](https://arxiv.org/pdf/2612.51037v1#page=12) · [Figs. 7](https://arxiv.org/pdf/2612.51037v1#page=16) [and 8](https://arxiv.org/pdf/2612.51037v1#page=17)

The next two rows start with the default instruction. In selected generation layers the authors remove the instruction keys from the softmax and redistribute their weight across the remaining keys. The instruction is still in the prompt. The understanding tower can process it, the later text positions remain visible and the empty-caption prediction stays unchanged. The mask applies at every denoising step of every request. [§4.2.3, Eq. 4](https://arxiv.org/pdf/2612.51037v1#page=5) · [Mask implementation](https://arxiv.org/pdf/2612.51037v1#page=11)

With the instruction hidden in layers 0–6, the robot gets the onion onto the plate in 352 steps. Moving the same mask to layers 7–13 leaves the onion on the table at the 900-step limit. The gripper has moved a green piece of fruit toward the bowl. The second trial of each condition has the same success or failure outcome. The examples motivate a comparison across tasks because noise in the sampled actions can also change the trajectory. [Appendix F](https://arxiv.org/pdf/2612.51037v1#page=14) · [Fig. 8](https://arxiv.org/pdf/2612.51037v1#page=17)

## Findings

### Does the effect come from more words?

RoboLab-120 supplies a default, a vague and a specific instruction for each simulated manipulation task. The authors run two episodes per task and condition, giving 240 outcomes. Each task starts in a fixed state, so different prompts see the same first observation. The two repeats vary the sampling noise. Later images reflect the actions each run has already taken. The authors bootstrap across tasks for confidence intervals and use a two-sided sign test to count which condition wins more often on the per-task score of zero, one or two successes. [§3](https://arxiv.org/pdf/2612.51037v1#page=3)

In Nano, deleting the instruction while keeping the template gives 0.4% success. A neutral sentence asking the robot to complete the task gives 0.8%. A vague command still gives 24.6%, compared with 35.4% for the default and 43.3% for the specific one. After padding, the default and specific versions have exactly the same token count on 113 tasks. Across all 120, the averages are 18.86 and 18.94 tokens. The padded version achieves 34.6% success and beats the default on 19 tasks while losing on 19. The specific version beats the padded one on 27 and loses on 11. Information about the object or action explains the advantage better than length alone. [Table 2](https://arxiv.org/pdf/2612.51037v1#page=6) · [§4.2.2](https://arxiv.org/pdf/2612.51037v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.51037v1#page=12)

A vague instruction can change which object the gripper handles even when the final score stays at zero. The authors use object poses and gripper events to distinguish a failed attempt that raised a target by at least 3 cm from one that handled only other objects. In Nano the latter count rises from 14 to 34 with vague wording. Most failures across all four policies, including Cosmos 3 Edge, still involve lifting a target. [BAAI REAL’s separate counts for approaching, grasping and stacking a red block](/paper/p/2612.46224/) illustrate why a task score alone says little about which object a policy selected. [Appendix G](https://arxiv.org/pdf/2612.51037v1#page=14) · [Fig. 9](https://arxiv.org/pdf/2612.51037v1#page=18)

### Where the attention goes

For each query, add up the weights assigned to the instruction and average over heads and queries. With the default instruction the resulting **attention mass** for video queries averages 0.071 in layers 0–6 and 0.0028 in layers 7–13. The early window wins on every task. For recording, the authors sample 256 queries from the predicted frames. For the intervention they change all 3,060 video queries or all 33 action-side queries, including the state row. [Table 6](https://arxiv.org/pdf/2612.51037v1#page=13) · [§4.2.4](https://arxiv.org/pdf/2612.51037v1#page=6)

{% assign masks = page.figures[2] %}{% include paper-figure.html figure=masks lang="en" %}

The early window has a surprise. Hiding just the instruction from all generation queries leaves 34.6% success. Hiding only the template and appended tokens drops it to 6.3%. Moving the template ahead of the request changes the picture. With this new order, success is 30.0% with no mask and 27.9% with the template hidden. Hiding the eight positions that now follow the request drops it to 16.2%. Their position after the command matters even when those positions contain just punctuation and chat markers. [Table 2 and §4.2.3](https://arxiv.org/pdf/2612.51037v1#page=6) · [Appendix J](https://arxiv.org/pdf/2612.51037v1#page=22)

In layers 7–13, hiding the instruction alone leaves 12.5% success. Hiding everything after the chat header lowers it further to 2.9%. The authors call this the full text mask, with the first three text positions always visible. Applying it only in layers 14–35 gives 34.2%. Once the first fourteen layers have run, Nano can finish the computation with little measurable dependence on further access to those text keys. [§4.2.3](https://arxiv.org/pdf/2612.51037v1#page=5)

### Which queries need the words?

The following RoboLab-120 comparison hides only the instruction in layers or blocks 7–13. Each percentage covers 240 simulated episodes with a released DROID checkpoint. [Table 3](https://arxiv.org/pdf/2612.51037v1#page=7)

| Policy | Default | Hidden from video | Hidden from action | Hidden from both |
| --- | --- | --- | --- | --- |
| Cosmos 3 Nano | 35.4% | 11.2% | 39.6% | 12.5% |
| FLUX 3 Action | 40.0% | 25.8% | 40.8% | 25.4% |
| Praxis-1 | 45.0% | 9.6% | 43.8% | 7.5% |

For Nano, the video mask costs 24.2 percentage points. The apparent gain with the action mask has a nominal p = 0.047 across tasks. The authors ran multiple intervention tests without adjusting these p-values, so I would treat that gain cautiously. Even extending the action-side instruction mask to all 36 layers leaves 38.8%. Extending the full text mask on the action side to all 36 layers brings it down to 5.8%. The action queries still rely on other text positions. Removing every text connection would therefore change the experiment. [§4.2.4](https://arxiv.org/pdf/2612.51037v1#page=6) · [Protocol](https://arxiv.org/pdf/2612.51037v1#page=12)

{% assign architecture = page.figures[3] %}{% include paper-figure.html figure=architecture lang="en" %}

FLUX 3 updates text alongside video and action in 28 joint blocks. A full text mask in blocks 14–20 still reduces success to 27.9%. Praxis-1 has an action expert that reads encoder outputs by cross-attention. In the second window it reads blocks 7, 9, 11 and 13. It also depends on earlier processing. Hiding the instruction from all non-text queries in blocks 0–6 leaves just 0.4% success. The three policies agree on the role of video in the second window and differ on how far that dependence extends. [Fig. 4 and §4.3](https://arxiv.org/pdf/2612.51037v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.51037v1#page=17)

### Can another instruction steer the arm through video alone?

A mask can damage a computation for many reasons. To test whether the video states carry a *particular goal*, the authors choose tasks A and B with the same scene and initial state but disjoint target objects. They keep B tasks solved at least once in a separate screening run. That yields 80 ordered pairs, 37 distinct B tasks and two episodes per pair. Every episode runs in B’s environment and earns credit only for B. Because selection depends on previous success, this subset needs its own baseline. [§§4.2.5–4.2.6](https://arxiv.org/pdf/2612.51037v1#page=7)

Nano receives A throughout. At each denoising step the authors first run B on the same noisy video and action inputs, aligning the generation positions with A’s. They copy B’s output at the 3,060 video positions into A’s computation immediately after a chosen layer. The action states at that boundary still come from A. The remaining layers can use the substituted video features to update them. A separate control gives action and state queries B’s text keys and values in every layer while the video queries keep A’s text. [Appendix J](https://arxiv.org/pdf/2612.51037v1#page=20)

Moving the video states after layer 13 produced 97 successes on B in 160 attempts, compared with nine after layer 6 and eight when only the action side read the text of B. Giving just the video queries B’s text in layers 7–13 also works, with 95 successes. The two interventions agree on where a change in task identity can redirect the arm. [Table 11](https://arxiv.org/pdf/2612.51037v1#page=21)

| RoboLab pairs, scored on B | A throughout | Video from B after layer or block 6 | Video from B after 13 | B throughout |
| --- | --- | --- | --- | --- |
| Nano | 6.9% | 5.6% | 60.6% | 55.6% |
| FLUX 3 Action | 9.4% | 10.6% | 45.0% | 58.1% |
| Praxis-1 | 11.3% | 13.8% | 60.0% | 62.5% |

Several pairs share the same B task. For FLUX 3, the gap between the swap after block 13 and B throughout yields p = 0.003 across 80 pairs and p = 0.45 after grouping by the 37 B tasks. The swap moves behavior toward B in all three policies. The data leave room for a shortfall in FLUX 3, and the five-point lead over B throughout in Nano has little support across B tasks either (p = 0.82). [Table 12](https://arxiv.org/pdf/2612.51037v1#page=21)

[WAMology varies whether the action head can see predicted features while training with a video loss](/paper/p/2612.29375/). Here the trained policy stays fixed. Changing the instruction used to compute those features tests what information they can pass on during execution. The intervention replaces every video position together, leaving open which frames or locations carry the goal.

### What survives a change of goal?

In a separate run, Nano receives A for two chunks, then B from step 64. Success on B reaches 56.9%, close to 55.6% with B from the outset. Yet 54 of 160 switched episodes lift an A target compared with 14 under B alone. None of those lifts occurred before the switch. Among episodes that lift a B target, the median first lift comes at episode step 330 in the switch condition and step 162 with B throughout. Masking the instruction in layers 7–13 from the switch onward cuts B success to 11.2%. A final success can conceal a long detour. [Tables 9–10](https://arxiv.org/pdf/2612.51037v1#page=19) · [Appendix I](https://arxiv.org/pdf/2612.51037v1#page=20)

Would extra attention help? The authors multiply the unnormalized instruction weights in layers 7–13 and renormalize over all keys. This test uses four trials per task. Doubling the weights gives 193 successes in 480 episodes against 175 without steering (p = 0.12). A factor of 16 gives 150. The evidence for needing access to the instruction is much stronger than the evidence for increasing its weight. [§4.2.7](https://arxiv.org/pdf/2612.51037v1#page=7) · [Fig. 11](https://arxiv.org/pdf/2612.51037v1#page=20)

### What changes on recorded robot data?

For the offline check, Nano sees three camera frames, joint and gripper state and the recorded instruction every 32 steps in 200 successful DROID episodes. For each of 1,577 requests the authors average the seven-joint Euclidean distance to recorded commands over 32 steps, then average requests within each episode. Error rises from 0.509 rad to 0.540 with the video mask and to 0.512 with the action mask in layers 7–13. Simply holding the current angles gives 0.447 rad overall. In the half of requests with more motion, Nano fares better at 0.530 against 0.614 for holding. The comparison shows how much a command-error metric can reward staying still. [Appendix K](https://arxiv.org/pdf/2612.51037v1#page=22)

## Further Analysis

To locate where an instruction changes a choice, I would pair each mask with a swap that predicts a specific alternative choice. A drop in success becomes more informative when a second experiment can make the robot complete a different task.

**Limitation (authors).** The physical data cover Nano’s predictions on recordings, leaving the effects of a changed command on the next real observation untested. [§5](https://arxiv.org/pdf/2612.51037v1#page=8)

**Proposed check.** On the same 80 pairs, swap the observed frame positions and the future frame positions separately after layer 13, then score both the first object lifted and completion of B.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 지시를 읽고 다음 행동과 미래 영상을 함께 예측할 때, attention이 큰 층만 보면 로봇이 목표를 고르는 데 중요한 층을 놓칠 수 있다.
- **기여.** 공개된 world action model 세 종에서 로봇이 과제를 수행하는 동안 각 token이 지시를 읽을 수 있는 범위를 바꿔 지시가 행동에 영향을 미치는 경로를 찾았다.
- **Novelty.** 같은 노이즈 입력에 두 지시를 각각 적용하고, 한쪽에서 계산한 video state를 다른 쪽에 옮겨 로봇이 어느 목표를 따르는지 본다.
- **검증.** 조건당 240회인 RoboLab 실험에서 Nano의 7–13층 video query가 지시를 읽지 못하게 하자 success rate가 35.4%에서 11.2%로 떨어졌다. action query만 막으면 39.6%였다.
- **한계.** Closed-loop 실험은 simulation에서 수행했다. 실물 로봇 자료에서는 Nano가 기록된 명령에 얼마나 가까운 값을 예측하는지 측정했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### Gripper가 어느 물체로 향할까?

과일이 담긴 접시 앞에 적양파가 하나 놓여 있다. 접시 옆에는 나무 그릇도 있다. RoboLab의 **FruitsOnionToPlate** 과제에서 로봇이 받은 지시는 양파를 접시에 올리라는 것이다. 한 번은 전체 시간의 4분의 1이 지났을 때 이미 gripper가 양파를 감싸고 있다. 다른 한 번은 같은 비율만큼 시간이 지났을 때 gripper가 접시 위 과일 사이에 있다. 두 번 모두 탁자 위 배치가 같고 로봇에 보낸 문장도 같다. 저자들이 바꾼 것은 그 문장을 읽을 수 있는 층이다. [Fig. 8](https://arxiv.org/pdf/2612.51037v1#page=17)

{% assign onion = page.figures[1] %}{% include paper-figure.html figure=onion lang="ko" %}

위에서 탁자를 내려다보는 카메라는 독자에게 보여 주기 위한 것이다. 실험에 쓴 Cosmos3-Nano-Policy-DROID는 parameter가 160억 개인 **world action model**(WAM)이다. 손목 카메라 영상 하나, 어깨 너머에서 본 영상 둘과 현재 로봇 상태를 입력으로 받는다. Nano는 앞으로 카메라에 보일 장면과 관절 일곱 개 및 gripper에 보낼 명령 묶음인 action chunk를 함께 예측한다. 영상과 행동을 담당하는 부분 모두 문장을 읽을 수 있다면, 양파라는 단어는 어느 쪽을 거쳐 관절 명령을 바꿀까? [§3](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.51037v1#page=11) · [Appendix F](https://arxiv.org/pdf/2612.51037v1#page=14)

### Nano에 한 번 요청하면 일어나는 일

[Cosmos 3의 두 tower](/paper/briefs/cosmos3/) 중 understanding tower가 먼저 prompt를 순서대로 읽는다. 양파를 옮기라는 지시 뒤에는 카메라 시점, 영상 길이, 해상도를 설명하는 정해진 문구가 붙고 그 뒤로 생성을 시작한다는 표시가 온다. 각 위치에서는 앞서 읽은 단어를 반영할 수 있다. 어느 과제에나 똑같이 붙이는 카메라 설명도 양파를 옮기라는 문장 다음에 나오면 내부 표현에는 그 지시의 내용이 담길 수 있다.

Generation tower에는 video token과 action token이 들어간다. 첫 video frame은 현재 시각 관측을, 첫 action 행은 현재 로봇 상태를 맡는다. 앞으로 예측할 frame 여덟 장과 action 32개에 해당하는 자리에는 노이즈가 들어 있다. 36개 층 각각에서 token은 **query**를 만들어 자신이 읽을 수 있는 각 key에 점수를 매긴다. Softmax가 이 점수를 합이 1인 가중치로 바꾼다. 이어 각 가중치에 해당하는 value를 텍스트와 다른 generation token에서 가져와 가중합을 구한다. 이 구조에서 action token이 목표를 알아내는 길은 두 가지다. 텍스트에서 직접 읽을 수도 있고 이미 텍스트를 읽은 video token에서 가져올 수도 있다. [§3, Eq. 1](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.51037v1#page=11)

노이즈를 걷어 내는 네 번의 denoising step마다 Nano는 prompt를 넣은 예측과 빈 caption을 넣은 예측을 각각 구한다. Classifier-free guidance는 빈 caption 쪽의 예측값을 출발점으로 삼는다. 여기에 prompt를 넣었을 때의 예측값에서 빈 caption 쪽의 예측값을 뺀 차이의 세 배를 더한다. 이렇게 얻은 명령을 simulator가 32 control step 동안 실행하면 Nano는 새 관측으로 다음 chunk를 계산한다. RoboLab이 과제의 완료 조건을 검사하고 제한 시간까지 조건을 만족하지 못한 시도는 실패로 끝난다. [§3, Eq. 2](https://arxiv.org/pdf/2612.51037v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.51037v1#page=11)

### 문장을 늘린 경우와 읽을 수 있는 층을 바꾼 경우

그림 맨 위 행에서 저자들은 요청이 이게 전부라는 뜻의 문장을 덧붙였다. 양파를 옮기라는 지시가 6 token에서 12 token으로 늘어난다. Benchmark가 제공하는 구체적인 지시와 길이가 같아졌고, 목표 물체를 알려 주는 단서는 그대로다. Gripper가 양파를 쥐고 접시 위까지 옮겨 251 step에 과제를 끝냈다. 기본 문장을 그대로 준 Figure 7의 예시는 294 step이 걸렸다. 각각 한 번씩 뽑은 trajectory이므로 이 숫자만으로 어느 문장이 더 빠른지 판단하기 어렵다. [Table 4](https://arxiv.org/pdf/2612.51037v1#page=12) · [Fig. 7](https://arxiv.org/pdf/2612.51037v1#page=16) · [Fig. 8](https://arxiv.org/pdf/2612.51037v1#page=17)

가운데와 아래 행은 기본 지시로 시작한다. 저자들은 선택한 generation layer에서 지시문의 key를 softmax 계산에서 빼고 남은 key에 가중치를 다시 배분한다. Prompt 안에는 여전히 지시가 있다. Understanding tower도 그 문장을 처리하고 generation tower도 지시 뒤의 텍스트를 계속 읽을 수 있다. 빈 caption을 사용한 예측은 그대로 둔다. 이 mask를 매 요청의 모든 denoising step에 적용한다. [§4.2.3, Eq. 4](https://arxiv.org/pdf/2612.51037v1#page=5) · [Mask 구현](https://arxiv.org/pdf/2612.51037v1#page=11)

0–6층에서 지시를 가리자 로봇은 352 step에 양파를 접시에 옮겼다. 같은 mask를 7–13층으로 옮기면 900 step의 제한 시간이 끝날 때까지 양파가 탁자에 남아 있다. 그동안 gripper는 초록색 과일을 나무 그릇 쪽으로 옮겼다. 조건별로 한 번 더 실행했을 때도 성공과 실패의 구분은 같았다. 다만 action을 뽑을 때의 노이즈만으로도 궤적이 달라질 수 있다. 같은 차이가 다른 과제에서도 나타나는지 확인할 필요가 있다. [Appendix F](https://arxiv.org/pdf/2612.51037v1#page=14) · [Fig. 8](https://arxiv.org/pdf/2612.51037v1#page=17)

## 실험 결과

### 단어가 많아서 잘하는 걸까?

RoboLab-120은 simulation에서 수행하는 조작 과제마다 기본 지시, 일부 단서를 뺀 모호한 지시, 더 구체적인 지시를 제공한다. 저자들은 과제 120개를 조건별로 두 번씩 돌려 240개 결과를 얻는다. 과제별 초기 상태를 고정하므로 어떤 지시를 주든 첫 관측은 같다. 두 번의 반복에서는 sampling noise만 달라진다. 이후 영상에는 각 시도에서 이미 실행한 행동의 결과가 반영된다. 저자들은 과제 단위로 bootstrap을 적용해 신뢰구간을 구한다. 조건 간 비교에는 과제별 성공 횟수 0, 1, 2회를 놓고 어느 쪽이 더 자주 앞서는지 보는 양측 sign test를 쓴다. [§3](https://arxiv.org/pdf/2612.51037v1#page=3)

Nano에서 고정 문구인 template을 남겨 두고 지시만 지우면 success rate는 0.4%다. 과제를 완료하라는 중립적인 문장을 넣어도 0.8%에 그친다. 반면 모호한 지시도 24.6%를 얻는다. 기본 지시는 35.4%, 구체적인 지시는 43.3%다. 기본 지시에 중립적인 문장을 덧붙여 구체적인 지시와 token 수를 맞추면 113개 과제에서 길이가 정확히 일치한다. 120개 전체의 평균 길이는 각각 18.86개와 18.94개다. 문장을 늘린 조건은 34.6%로 기본 지시보다 앞선 과제가 19개, 뒤진 과제도 19개였다. 구체적인 지시는 길이만 늘린 지시보다 27개에서 앞서고 11개에서 뒤졌다. 문장이 길어진 효과만으로는 차이를 설명하기 어렵다. 구체적인 지시에는 물체의 속성이나 해야 할 동작에 관한 정보가 더 있다. [Table 2](https://arxiv.org/pdf/2612.51037v1#page=6) · [§4.2.2](https://arxiv.org/pdf/2612.51037v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.51037v1#page=12)

두 시도 모두 실패했더라도 지시가 모호해지면서 로봇이 다룬 물체가 달라졌을 수 있다. 저자들은 물체의 pose와 gripper의 접촉 기록을 읽어 목표 물체를 3 cm 이상 들어 올리고 실패한 경우와 다른 물체만 다루다 실패한 경우를 구분했다. Nano에 모호한 지시를 주면 후자가 14회에서 34회로 늘었다. 그래도 Cosmos 3 Edge까지 포함한 네 policy 모두 실패 중 가장 많은 경우는 목표 물체를 들어 올리고도 과제를 끝내지 못한 시도였다. [BAAI REAL에서 빨간 블록에 접근하고 쥐고 쌓은 횟수를 따로 센 실험](/paper/p/2612.46224/)에서도 최종 점수만 보고 어느 물체를 골랐는지 알기 어려운 이유가 드러난다. [Appendix G](https://arxiv.org/pdf/2612.51037v1#page=14) · [Fig. 9](https://arxiv.org/pdf/2612.51037v1#page=18)

### 어디에 attention을 많이 주는가?

각 query에서 지시문에 해당하는 token에 준 가중치를 모두 더하고 head와 query에 걸쳐 평균을 내면 **attention mass**를 얻는다. 기본 지시에서 video query가 지시에 준 값은 0–6층에서 평균 0.071, 7–13층에서 0.0028이다. 120개 과제 모두 앞 구간의 값이 더 컸다. 측정할 때는 예측할 frame에서 query 256개를 뽑았다. 실제로 지시를 가릴 때는 video query 3,060개 전부 또는 상태를 담는 첫 행을 포함해 action 쪽 query 33개 전부에 개입했다. [Table 6](https://arxiv.org/pdf/2612.51037v1#page=13) · [§4.2.4](https://arxiv.org/pdf/2612.51037v1#page=6)

{% assign masks = page.figures[2] %}{% include paper-figure.html figure=masks lang="ko" %}

그런데 앞 구간에서 모든 generation query에 대해 지시만 가리면 success rate가 34.6%로 유지된다. Template과 그 뒤에 붙인 token만 가리면 6.3%로 떨어진다. Template에 무슨 말이 적혀 있는지가 중요할까? Template을 지시 앞으로 옮겨 보니 아무것도 가리지 않을 때 30.0%, template을 가리면 27.9%였다. 이번에는 새로 지시 뒤에 남은 여덟 자리를 가리자 16.2%로 낮아졌다. 구두점과 대화의 경계를 표시하는 token만 들어 있어도 지시 뒤에 있다는 점이 중요했다. [Table 2와 §4.2.3](https://arxiv.org/pdf/2612.51037v1#page=6) · [Appendix J](https://arxiv.org/pdf/2612.51037v1#page=22)

7–13층에서는 지시만 가리면 12.5%, chat header 뒤를 전부 가리면 2.9%다. 논문에서 텍스트 전체를 가린다고 부르는 조건도 맨 앞 세 자리는 항상 보인다. 이 조건을 14–35층에만 적용하면 34.2%다. Nano가 처음 열네 층의 계산을 마친 뒤에는 텍스트 key를 더 읽지 못해도 과제를 마치는 비율에 뚜렷한 변화가 없었다. [§4.2.3](https://arxiv.org/pdf/2612.51037v1#page=5)

### 어떤 query가 지시를 읽어야 하는가?

아래 표는 7–13층 또는 같은 번호의 block에서 지시문만 가린 결과다. 수치 하나마다 공개된 DROID checkpoint로 RoboLab-120에서 simulation을 240회 실행했다. [Table 3](https://arxiv.org/pdf/2612.51037v1#page=7)

| Policy | 기본 지시 | Video 쪽만 차단 | Action 쪽만 차단 | 양쪽 모두 차단 |
| --- | --- | --- | --- | --- |
| Cosmos 3 Nano | 35.4% | 11.2% | 39.6% | 12.5% |
| FLUX 3 Action | 40.0% | 25.8% | 40.8% | 25.4% |
| Praxis-1 | 45.0% | 9.6% | 43.8% | 7.5% |

Nano에서 video query만 막으면 success rate가 24.2%p 떨어진다. Action 쪽만 막았을 때 수치가 오르기는 했다. 이 차이에 대한 과제별 검정의 p값은 0.047이다. 저자들은 여러 개입 조건을 시험하면서 다중 비교 보정을 하지 않았으므로 필자는 이를 성능 향상의 근거로 해석하는 데 신중할 필요가 있다고 본다. Action 쪽에서는 36개 층 전부에서 지시를 가려도 38.8%다. 여기서 같은 36개 층의 action 쪽에 텍스트 전체를 가리면 5.8%로 떨어진다. Action query는 지시문 이외의 텍스트 위치를 여전히 활용한다. 지시를 직접 읽는 연결 없이도 잘 작동한다는 결과를 텍스트와의 연결을 전부 없애도 된다는 뜻으로 확대하기 어려운 이유다. [§4.2.4](https://arxiv.org/pdf/2612.51037v1#page=6) · [실험 절차](https://arxiv.org/pdf/2612.51037v1#page=12)

{% assign architecture = page.figures[3] %}{% include paper-figure.html figure=architecture lang="ko" %}

FLUX 3는 28개 joint block에서 텍스트와 영상, action을 함께 갱신한다. Block 14–20에서도 텍스트 전체를 가리면 success rate가 27.9%로 내려간다. Praxis-1에는 encoder 출력을 cross-attention으로 읽는 별도의 action expert가 있다. 두 번째 구간에서 이 expert가 읽는 출력은 block 7, 9, 11, 13의 것이다. 앞 구간의 처리에도 크게 의존한다. Block 0–6에서 텍스트 이외의 모든 query가 지시를 읽지 못하게 하면 0.4%만 성공한다. 세 policy가 공통으로 두 번째 구간의 영상 표현을 활용해도 지시가 필요한 층의 범위까지 같지는 않다. [Fig. 4와 §4.3](https://arxiv.org/pdf/2612.51037v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.51037v1#page=17)

### 영상 표현만 바꿔도 다른 지시를 따를까?

어떤 계산을 막았을 때 로봇이 실패하는 이유는 여러 가지다. 영상 표현이 *특정한 목표*를 전달하는지 알아보려면 계산의 일부를 다른 목표에 맞게 바꿔 볼 수 있다. 저자들은 장면과 초기 상태가 같으면서 옮겨야 할 물체가 겹치지 않는 과제 A와 B를 짝지었다. 별도 사전 평가에서 한 번이라도 성공한 과제를 B에 놓았다. A와 B의 순서를 구분해 80쌍을 얻었고, 서로 다른 B는 37개다. 한 쌍마다 두 번씩 B의 환경에서 실행하고 오직 B의 성공 조건으로 채점한다. 사전에 성공한 적이 있는 과제만 뽑았으므로 기준선도 이 집합에서 따로 구한다. [§§4.2.5–4.2.6](https://arxiv.org/pdf/2612.51037v1#page=7)

Nano에 주는 지시는 끝까지 A로 유지한다. 매 denoising step에서 먼저 지시 B로 한 번 계산한다. 이때 노이즈가 섞인 영상과 action 입력은 A를 계산할 때와 같고, 생성할 token의 위치도 A에 맞춘다. 선택한 층에서 나온 B의 출력 중 video token 3,060개에 해당하는 값을 A 쪽의 같은 자리에 복사한다. 이 경계에서 action의 상태는 여전히 A로 계산한 값이다. 남은 층에서 옮겨 온 영상 표현을 읽으며 action을 갱신할 수 있다. 대조 조건에서는 모든 층의 action 및 상태 query에 B의 텍스트 key와 value를 주고 video query는 계속 A의 텍스트를 읽게 했다. [Appendix J](https://arxiv.org/pdf/2612.51037v1#page=20)

13층을 지난 영상 표현을 옮겼을 때는 160회 중 97회 B에 성공했고, 6층 직후에 옮기면 9회, action 쪽만 B의 텍스트를 읽으면 8회 성공했다. 7–13층의 video query만 B의 텍스트를 읽게 해도 95회 성공했다. 영상 표현 전체를 옮긴 실험과 그 표현을 계산하는 동안 읽을 텍스트만 바꾼 실험이 같은 구간을 가리킨다. 이 구간에서 로봇이 따르는 목표를 바꿀 수 있었다. [Table 11](https://arxiv.org/pdf/2612.51037v1#page=21)

| RoboLab 과제 쌍, B로 채점 | 처음부터 A | 6층 또는 block 6 뒤에 B 영상 표현 이식 | 13층 또는 block 13 뒤에 이식 | 처음부터 B |
| --- | --- | --- | --- | --- |
| Nano | 6.9% | 5.6% | 60.6% | 55.6% |
| FLUX 3 Action | 9.4% | 10.6% | 45.0% | 58.1% |
| Praxis-1 | 11.3% | 13.8% | 60.0% | 62.5% |

여러 쌍에 같은 B가 등장한다. FLUX 3에서 block 13 직후에 이식한 경우와 처음부터 B를 준 경우의 차이는 80쌍을 각각 세면 p = 0.003이다. 같은 B를 가진 쌍끼리 먼저 평균을 내고 B 37개로 비교하면 p = 0.45다. 세 policy 모두 이식하면 B를 더 자주 수행하지만 FLUX 3에서는 처음부터 B를 준 성능에 못 미칠 여지가 있다. Nano에서 이식한 쪽이 처음부터 B를 준 경우보다 5%p 앞선 차이 역시 B 단위로 보면 우세를 뒷받침할 근거가 약하다(p = 0.82). [Table 12](https://arxiv.org/pdf/2612.51037v1#page=21)

[WAMology는 video loss로 학습하면서 action head가 예측 중인 미래의 특징을 읽을 수 있는지 바꾼다](/paper/p/2612.29375/). 여기서는 이미 학습한 policy를 고정하고 영상 표현을 계산할 때 쓰는 지시를 바꾼다. 덕분에 실행 중 그 표현이 어떤 정보를 전달하는지 시험할 수 있다. 다만 영상에 해당하는 모든 자리를 한꺼번에 바꿨으므로 어느 frame의 어느 위치가 목표를 전달하는지는 열려 있다.

### 목표를 바꾼 뒤에도 남는 행동

별도 실험에서는 처음 두 chunk 동안 Nano에 A를 주고 64 step 시점부터 B를 준다. B의 success rate는 56.9%로 처음부터 B를 준 55.6%와 가깝다. 그런데 A의 목표 물체를 들어 올린 경우는 160회 중 각각 54회와 14회였다. 지시를 바꾼 조건에서 이 54회는 전부 변경 이후에 일어났다. B의 목표 물체를 한 번이라도 들어 올린 시도만 보면 처음 들어 올린 시점의 중앙값은 episode 시작부터 세어 지시를 바꾼 경우 330 step, 처음부터 B를 주면 162 step이다. 지시를 바꾼 시점부터 7–13층에서 지시를 가리면 B의 success rate가 11.2%로 떨어진다. 최종 성공만 세면 새 목표를 달성하기까지 얼마나 돌아갔는지 놓치기 쉽다. [Tables 9–10](https://arxiv.org/pdf/2612.51037v1#page=19) · [Appendix I](https://arxiv.org/pdf/2612.51037v1#page=20)

그러면 지시에 더 큰 가중치를 주면 어떨까? 저자들은 7–13층에서 정규화하기 전의 지시 가중치에 일정한 배수를 곱하고 전체 key에 걸쳐 다시 정규화했다. 이 실험은 과제당 네 번씩 실행했다. 가중치를 두 배로 키웠을 때 480회 중 193회, 원래대로 두면 175회 성공했다(p = 0.12). 16배로 키우면 150회다. 지시를 읽을 수 있어야 한다는 근거에 비해 그 가중치를 높이면 더 잘한다는 근거는 약하다. [§4.2.7](https://arxiv.org/pdf/2612.51037v1#page=7) · [Fig. 11](https://arxiv.org/pdf/2612.51037v1#page=20)

### 실물 로봇 기록에서 달라지는 것

Offline 검증에서는 DROID의 성공 episode 200개를 사용했다. 32 step마다 카메라 세 대의 영상과 관절 및 gripper 상태, 기록된 지시가 Nano에 들어간다. 저자들은 요청 1,577건 각각에서 예측한 일곱 관절의 목표값과 기록된 명령 사이의 Euclidean distance를 32 step에 걸쳐 평균 낸 뒤 episode 안에서 요청별 오차를 다시 평균 냈다. 기본 오차는 0.509 rad다. 7–13층에서 video 쪽에 지시를 가리면 0.540 rad, action 쪽에 가리면 0.512 rad가 된다. 그런데 단순히 현재 관절 각도를 유지해도 전체 오차는 0.447 rad로 더 작다. 움직임이 큰 상위 절반의 요청에서는 Nano가 0.530 rad로 각도 유지의 0.614 rad보다 오차가 작았다. 움직임이 적은 구간이 많으면 명령 오차라는 지표가 가만히 있는 예측에 얼마나 유리할 수 있는지 보여 준다. [Appendix K](https://arxiv.org/pdf/2612.51037v1#page=22)

## 추가 분석

지시가 로봇의 선택을 바꾸는 위치를 찾을 때 필자는 각 mask 실험에 어떤 물체를 대신 선택할지 예측할 수 있는 이식 실험을 짝지어 쓰고 싶다. 지시를 가렸을 때 실패하던 로봇이 다른 지시로 계산한 표현을 받자 그 새 목표를 달성한다면, 가린 경로의 역할을 더 구체적으로 해석할 수 있다.

**한계(저자).** 실물 자료에서는 Nano에 기록을 주고 예측만 받았다. 명령을 바꿔 실행하면 다음 실물 관측이 어떻게 달라지는지는 확인하지 않았다. [§5](https://arxiv.org/pdf/2612.51037v1#page=8)

**확인 제안.** 같은 80쌍에서 13층 직후 현재 관측 frame에 해당하는 자리와 미래 frame에 해당하는 자리를 각각 따로 바꿔 보고, 처음 들어 올린 물체와 B의 최종 성공 여부를 함께 채점해 볼 수 있다.
