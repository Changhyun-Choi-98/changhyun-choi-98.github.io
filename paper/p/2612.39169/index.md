---
layout: paper-brief
nav_exclude: true
section: paper
title: "MARPLE: Large Language Models Are Scalable Robot Policy Learners"
description: "How does MARPLE reuse a robot command after the first wrong digit? On RoboTwin Clean, median generation time fell from 4,366 to 488 ms at 76.4% success."
paper_id: "arxiv:2612.39169"
permalink: /paper/p/2612.39169/
comment_id: "paper-2612.39169"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Shijie Lian", "Dongnan Gui", "Bin Yu", "Zhaolong Shen", "Xiaopeng Lin", "Zheng Chang", "Jiazhen He", "Changti Wu", "Yao Zhang", "Haishan Liu", "Kai Hu", "Yichao Du", "Mao Zhang", "Zhirui Zhang", "Laurence Tianruo Yang", "Jingdong Wang", "Kai Chen"]
affiliations: ["HUST", "ZGCA", "DeepCybo", "USTC", "HIT", "BUAA", "HKUST(GZ)", "THU", "ECNU", "WHU", "NJU", "ZZU", "ZGCI"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.39169v1"
aliases: ["MARPLE", "VLM as Policy", "Synchronous Euclidean Distance", "SED", "Previous-Action Drafting", "PAD", "Qwen3.5-9B", "Qwen3.8-27B", "RoboCasa-GR1", "LIBERO-Plus"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.39169v1"
summary: "MARPLE checks the last command against a fresh observation, so a change in the left arm can leave dozens of right-arm tokens reusable. On RoboTwin Clean, this cut median generation time from 4,366 to 488 ms at 76.4% success."
summary_ko: "MARPLE은 새 관측을 바탕으로 직전 명령을 검증한다. 왼팔 목표가 바뀌어도 오른팔의 token 수십 개를 다시 쓸 수 있어 RoboTwin Clean에서는 success rate를 76.4%로 유지하면서 명령 생성 시간의 중앙값을 4,366 ms에서 488 ms로 줄였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, goal.inference-acceleration, goal.compute-efficiency, goal.success-improvement]
featured_tags: [family.vlm, objective.next-token-prediction, traincoverage.multi-embodiment-training, acceleration.speculative-decoding, bench.robotwin-2-0]
conditions:
  - label: "MARPLE · joint Qwen3.5-9B and Qwen3.8-27B policies · three epochs of next-waypoint prediction"
    source: "§§3.1–3.2, Eqs. 1–3, Algorithm 1, §§4.1–4.2, PDF pp. 4–7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, modelscope.generalist-model, mechanism.autoregression, objective.next-token-prediction, learning.imitation-learning, learning.behavior-cloning, learning.supervised-learning, trainstage.fine-tuning, trainstage.co-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.simulation-data, dataunit.trajectory, annotation.language-instruction, annotation.action-label, modality.language, evalcoverage.multi-embodiment-evaluation]
  - label: "9B · extra training before joint fine-tuning · 2.5B robot tokens and 0.5B vision-language tokens"
    source: "§4.1, Table 1, PDF pp. 6–7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.pretraining, datasource.real-world-data, datasource.robot-demonstrations, datasetname.droid, dataunit.trajectory, resourcerole.training-source, dataquality.data-scaling, alignment.paired, action.joint-position, action.cartesian-pose, metric.sample-count]
  - label: "LIBERO · single arm, eight values · joint models and Previous-Action Drafting"
    source: "§§3.1–3.3, Table 1, Fig. 3a, Table 4, PDF pp. 4–7 and 9"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, bench.libero, evalenv.simulation, armcount.single-arm, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, modality.language, protocol.closed-loop-rollout, execution.closed-loop, acceleration.speculative-decoding, acceleration.caching, metric.success-rate, metric.latency, metric.throughput]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · zero-shot transfer from LIBERO"
    source: "§§4.1–4.2, Table 1, PDF pp. 6–8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, exposure.zero-shot, dataquality.transfer-evaluation, armcount.single-arm, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · bimanual 16-value targets · Clean and Randomized training and evaluation"
    source: "§§3.1–3.3, Table 1, Fig. 3b, §4.2, PDF pp. 4–8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, action.cartesian-pose, action.gripper-command, modality.language, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboTwin 2.0 Clean · joint 27B · previous command as draft, 10 or 32 tokens"
    source: "§3.3, Fig. 2, §4.4, Table 4, PDF pp. 6 and 8–9"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, acceleration.speculative-decoding, acceleration.caching, mechanism.autoregression, metric.success-rate, metric.latency, metric.throughput]
  - label: "RoboCasa-GR1 · 29 joint angles · joint models and Previous-Action Drafting"
    source: "§§3.1–3.3, Table 1, Fig. 3c, Table 4, PDF pp. 4–7 and 9"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, topic.dexterous-manipulation, evalenv.simulation, armcount.bimanual, embodiment.humanoid, eef.dexterous-hand, action.joint-position, modality.language, protocol.closed-loop-rollout, execution.closed-loop, acceleration.speculative-decoding, acceleration.caching, metric.success-rate, metric.latency, metric.throughput]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Three separately trained 9B specialists · one model per embodiment"
    source: "§4.1, Table 1, PDF pp. 6–7"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, modelscope.specialist-model, trainstage.fine-tuning, evalenv.simulation, metric.success-rate]
  - label: "RoboTwin 2.0 · 9B specialists · SPAR-style, AWE-style and SED placement at matched counts"
    source: "§4.3, Table 3, PDF p. 8"
    tags: [methodrole.ablation, modelname.qwen, modelscope.specialist-model, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, action.cartesian-pose, action.gripper-command, metric.success-rate]
  - label: "RoboTwin 2.0 Clean · 27B specialist · uniform sampling, eight actions per chunk"
    source: "§4.3, Table 2, PDF p. 8"
    tags: [methodrole.baseline, modelname.qwen, modelscope.specialist-model, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, execution.action-chunking, metric.sample-count, metric.training-time, metric.success-rate]
  - label: "RoboTwin 2.0 · 27B specialist · SED, one absolute target"
    source: "§§4.2–4.3, Table 2, PDF p. 8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, modelscope.specialist-model, bench.robotwin-2-0, evalenv.simulation, armcount.bimanual, action.cartesian-pose, action.gripper-command, metric.sample-count, metric.training-time, metric.success-rate]
  - label: "Standard autoregressive decoding · same joint 27B checkpoint on three simulated robots"
    source: "§4.4, Table 4, PDF pp. 8–9"
    tags: [methodrole.baseline, modelname.qwen, modelscope.generalist-model, mechanism.autoregression, evalenv.simulation, metric.latency, metric.throughput, metric.success-rate]
  - label: "RoboTwin 2.0 Clean · published Native-RUA and RoboHarness-RL scores with Clean-only training"
    source: "Fig. 3b, §4.2, PDF pp. 7–8"
    tags: [methodrole.baseline, bench.robotwin-2-0, evalenv.simulation, system.rua, armcount.bimanual, metric.success-rate]
  - label: "RoboCasa-GR1 · published specialist results for π0.5 and GR00T N1.7"
    source: "Fig. 3c, PDF p. 7"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.gr00t-n1-7, evalenv.simulation, embodiment.humanoid, metric.success-rate]
figures:
  - image: "/paper/p/2612.39169/images/fig-1.png"
    alt:
      en: "Distance to the destination over time for a real DROID reach and the two hands in a RoboDojo simulation."
      ko: "DROID 실물 시연과 RoboDojo simulation에서 시간에 따라 달라지는 각 손의 남은 거리."
    caption:
      en: "At 0.67 s in panel a, the hand is nearly there. The dashed line still has about half the distance to go. In panel b, read both hands at 0.16 s."
      ko: "왼쪽에서 0.67초에 손은 거의 다 왔지만 점선에는 절반 정도가 남았다. 가운데에서는 0.16초의 두 손을 비교해 보자."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.39169v1#page=2"
  - image: "/paper/p/2612.39169/images/fig-2.png"
    alt:
      en: "Two consecutive commands for a pair of arms, with matching tokens in green and changed digits underlined."
      ko: "양팔에 내린 연속된 두 명령. 초록색은 같은 token이고 밑줄은 값이 달라진 자리다."
    caption:
      en: "Follow the first underlined 9 down to 8. The green run starting at the left gripper continues through every field of the right arm."
      ko: "첫 밑줄의 9가 아래 행에서 8로 바뀐다. 왼쪽 gripper부터 오른팔의 마지막 값까지는 초록색이 끊기지 않는다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.39169v1#page=6"
  - image: "/paper/p/2612.39169/images/fig-3.png"
    alt:
      en: "Closed-loop success of the two joint MARPLE policies and published baselines in LIBERO, RoboTwin Clean and RoboCasa-GR1."
      ko: "LIBERO, RoboTwin Clean, RoboCasa-GR1에서 두 MARPLE 공동 학습 모델과 기존 방법의 closed-loop success rate."
    caption:
      en: "Blue and gold show joint training at 9B and 27B. In panel b, SPAR covers ten tasks and the other bars cover fifty. The vertical scale changes in panel c."
      ko: "파란색은 9B, 금색은 27B 공동 학습 결과다. 가운데에서 SPAR는 10개 task, 나머지는 50개 task를 평가했다. 오른쪽은 세로축 범위가 다르다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.39169v1#page=7"
---

## At a Glance

- **Problem.** A hand can finish a straight reach halfway through a demonstration. Keeping only the endpoints hides when it stopped. Writing every sample as text makes a two-arm command expensive to generate.
- **Contribution.** MARPLE uses a vision-language model (VLM) to write one absolute target for a single arm, two arms or a humanoid with dexterous hands.
- **Novelty.** The authors select training targets by reconstructing the motion at its recorded times. During inference the model checks blocks of tokens from its last command against a fresh observation.
- **Evidence.** With the same number of waypoints per demonstration, changing where they fell raised mean RoboTwin success from 47.98% with a separate geometric projection for each hand to 52.05% with elapsed time.
- **Limitation.** All policy evaluations use simulation. The fastest reported speedup, 8.95×, measures command generation alone.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where should a straight reach be split?

Halfway through the 1.33-second DROID demonstration above, the hand has almost arrived. Join the endpoints with a straight line on the graph. At 0.67 seconds the line overestimates the remaining distance by **57.9 mm**. Even a straight reach can have this timing error. [Fig. 1a](https://arxiv.org/pdf/2612.39169v1#page=2)

At 0.16 seconds in the RoboDojo simulation the right hand has arrived and the left still has 25 mm to travel. Constant speed would leave each about 12.5 mm away. Scoring each hand against the nearest point on its path can miss the order of arrival entirely. [Fig. 1b–c](https://arxiv.org/pdf/2612.39169v1#page=2)

MARPLE uses **synchronous Euclidean distance (SED)** to decide which recorded targets to keep as waypoints. Consider replacing the samples from i through j with one move.

1. **Reconstruct each intermediate sample.** Compute the elapsed fraction `(t − t_i)/(t_j − t_i)`. For each arm in LIBERO and RoboTwin, interpolate position and gripper opening linearly. Interpolate orientation along the shortest arc between unit quaternions using spherical linear interpolation (SLERP).
2. **Test the worst instant.** Add squared position, orientation and opening errors across arms, then take the square root. Use the closer of the two quaternion signs because both represent the same rotation. For RoboCasa-GR1, interpolate all 29 joint angles directly and take the Euclidean error. Reject the segment as soon as any sample exceeds 0.05. The coordinates have equal weights without rescaling, so a single physical distance cannot describe this tolerance.
3. **Find the fewest moves.** Each feasible interval costs one prediction. Starting with zero cost at the first sample, give each endpoint j the lowest cost of reaching a feasible predecessor i plus one. Follow the saved predecessors back from the last sample. Each of the resulting K segments supplies one example per representation. [Eqs. 1–3 and Algorithm 1](https://arxiv.org/pdf/2612.39169v1#page=5)

### What does the model learn to write?

At the start of each segment the model receives camera images, an instruction, the current robot state and a description of the arms, coordinate frames and gripper convention. Its answer is the **absolute target at the next waypoint**. Reaching 6 cm from 14 cm or 10 cm takes different displacements, yet both labels specify `0.0600` metres. [§3.1](https://arxiv.org/pdf/2612.39169v1#page=4)

| Simulation | Fields in one command | Values |
| --- | --- | ---: |
| LIBERO | Position in metres, unit quaternion, gripper opening from 0 closed to 1 open | 3 + 4 + 1 = 8 |
| RoboTwin 2.0 | The same fields for each arm | 16 |
| RoboCasa-GR1 | Joint angles for two arms, two hands and the waist | 14 + 12 + 3 = 29 |

For end-effector poses the axes point forward, left and up from the arm base or shared torso. The model writes fields in a fixed order to four decimal places. Qwen handles all three lengths with its original tokenizer and language output layer, without extra action tokens or heads. Fine-tuning minimizes the sum of negative log probabilities of the target tokens, each conditioned on the observation and preceding target tokens. The same loss can train answers to visual questions. The paper leaves the choice of frozen layers unspecified. [§3.1](https://arxiv.org/pdf/2612.39169v1#page=4) · [Action spaces](https://arxiv.org/pdf/2612.39169v1#page=7)

### Can the old command help after the first wrong digit?

{% assign tokens = page.figures[1] %}{% include paper-figure.html figure=tokens lang="en" %}

In Fig. 2 the left arm’s first target coordinate changes by 12.5 mm, from −0.2952 to −0.2827 m. The left gripper command stays at fully open. Every right-arm target stays the same. Of 113 tokens, 91 match.

**Previous-Action Drafting (PAD)** generates the first command one token at a time and saves it. At the next decision the same VLM uses the new images and state to check up to 32 saved tokens in parallel. Here the first four tokens agree. At token five the model replaces 9 with 8 and discards the rest of that draft block. It starts the next draft at position six of the previous command. That gives the model a chance to reuse all 87 later matches. The final 64 tokens cover the left gripper and the entire right arm. Two passes verify all 64. PAD needs no extra training or separate draft model. [§3.3 and Fig. 2](https://arxiv.org/pdf/2612.39169v1#page=6)

Once the old tokens run out, ordinary autoregressive decoding finishes the reply. With identical logits, every retained token agrees with greedy decoding. [SPAR searches the episode history for repeated sequences](/paper/p/2612.22941/). MARPLE needs only the corresponding positions in the last command.

The controller sets the duration, interpolates from the current configuration and actuates the grippers. Fresh images and the state actually reached inform the next decision. In [RoLT’s eight-step bowl example](/paper/p/2612.30082/) the model writes arrival intervals for two poses. MARPLE uses time to choose training examples and leaves execution timing to the controller. The authors give no task outcome or stopping rule for this command pair. [§3.2](https://arxiv.org/pdf/2612.39169v1#page=5)

## Evidence

### How much does waypoint placement explain?

In [Table 3](https://arxiv.org/pdf/2612.39169v1#page=8), three Qwen3.5-9B policies learn from RoboTwin alone for three epochs over about one million pairs each. SED sets the segment count for each demonstration. All three methods keep that count and limit each gap to eight frames. They minimize the worst reconstruction error, breaking ties by the sum of squared errors. Only the rule for interpolating position changes. Gripper opening and orientation always use elapsed time.

| Position rule in RoboTwin simulation | Clean | Randomized | Mean (50/50) |
| --- | ---: | ---: | ---: |
| SPAR-style, project each hand separately | 48.60% | 47.36% | 47.98% |
| AWE-style, project both hands together in six dimensions | 43.60% | 49.80% | 46.70% |
| SED, use elapsed time for both hands | 53.30% | 50.80% | 52.05% |

SED gains 4.07 and 5.35 percentage points respectively. The shared projection already makes the two hands agree on progress. Its best geometric fit can still put them at the wrong place for the timestamp. On Randomized the remaining gap to SED is just one point. The paper gives no trial counts or uncertainty intervals for these scores.

The **18.4-point gain** in [Table 2](https://arxiv.org/pdf/2612.39169v1#page=8) comes from a different comparison. Two RoboTwin specialists use Qwen3.8-27B, identical hardware and sequences of up to 32K tokens. Uniformly sampling a demonstration and then a time step gives an eight-action target. SED gives one next waypoint. The number of examples, updates and epochs all change.

| RoboTwin specialist | Examples seen | Updates | Training time | Clean success |
| --- | ---: | ---: | ---: | ---: |
| Uniform, one epoch | ≈5M | 3,858 | 29 h 18 min | 60.4% |
| SED, three epochs | ≈3M | 1,083 | 9 h 19 min | 78.8% |

The 3.14× speedup applies to the whole training procedure. Table 3 isolates waypoint placement more closely.

### Does sharing a policy help every robot?

At 9B the authors compare three specialists with one joint policy, keeping waypoint selection and three epochs fixed. A third run adds 3B tokens before joint fine-tuning. Each row below reports closed-loop success with camera images and robot state in simulation. The paper gives neither camera placements nor rollout counts for MARPLE. LIBERO-Plus tests transfer on a familiar robot. Transfer to unseen robots remains open. [Table 1](https://arxiv.org/pdf/2612.39169v1#page=7)

| Evaluation | Specialist | Joint | Extra data then joint |
| --- | ---: | ---: | ---: |
| LIBERO | 90.2% | 91.0% | 92.5% |
| LIBERO-Plus, zero-shot | 75.6% | 79.4% | 80.3% |
| RoboTwin Clean | 53.3% | 54.0% | 56.8% |
| RoboTwin Randomized | 50.8% | 53.9% | 54.9% |
| RoboCasa-GR1 | 37.3% | 39.2% | 44.2% |
| Mean of five | 61.44% | 63.50% | 65.74% |

The extra data combine 0.5B vision-language tokens with 2.5B tokens from real demonstrations including DROID. For 26,896 trajectories, the authors select waypoints in joint space and use forward kinematics to compute end-effector poses. This yields 1,071,383 pairs with identical images, instruction and segment boundaries. Each pair describes the state and target once in each coordinate system. GR1 gains five points over joint training alone, but this comparison leaves the separate effects of pairing and extra data open. [§4.1](https://arxiv.org/pdf/2612.39169v1#page=7)

{% assign success = page.figures[2] %}{% include paper-figure.html figure=success lang="en" %}

The gold bars come from one 27B checkpoint trained directly on the three robot datasets and general visual data. It scores 93.5% on LIBERO, 76.4% on RoboTwin Clean and 55.8% on GR1. On RoboTwin Randomized it reaches 71.6%. Averaging the two RoboTwin scores gives 74.0%. The 27B specialist scores 78.8% and 72.0%, averaging **75.4%**. The specialist now leads by 1.4 points. [Fig. 3](https://arxiv.org/pdf/2612.39169v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.39169v1#page=8)

On the same 50 tasks, [Native-RUA scored 70.8% after Clean-only training on RoboTwin](/paper/p/2612.28879/). MARPLE used both Clean and Randomized demonstrations. The bars cannot isolate the effect of writing code versus coordinates.

### Why can sixteen values take less time than eight?

With one joint 27B checkpoint and identical hardware, [Table 4](https://arxiv.org/pdf/2612.39169v1#page=9) compares standard autoregressive generation (AR) with PAD at a draft length of 32. Times are medians per command. Passes are means.

| Simulation | AR → PAD | PAD passes | Success, AR → PAD | Speedup |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 2,300 → 757 ms | 13.23 | 93.3 → 93.5% | 3.04× |
| RoboTwin Clean | 4,366 → 488 ms | 10.60 | 76.4 → 76.4% | 8.95× |
| RoboCasa-GR1 | 7,962 → 1,388 ms | 27.77 | 55.3 → 55.8% | 5.74× |

A stationary arm can supply a long run of exact matches like the one in Fig. 2. That helps explain why RoboTwin needs fewer passes than LIBERO. On GR1 a draft of 48 saves another 50 ms, with success at 55.5%. The authors mention simulator randomness and floating-point variation as possible sources of the small score changes. The reported 2.05 Hz for RoboTwin is the reciprocal of 0.488 seconds. Sensing and motion take additional time. [§4.4](https://arxiv.org/pdf/2612.39169v1#page=8)

## Further Analysis

For a two-arm policy, I would first measure the length of uninterrupted token matches in each arm’s command. [Fig. 2](https://arxiv.org/pdf/2612.39169v1#page=6) shows how one early mismatch can hide a long sequence of usable tokens.

**Limitation (authors).** The physical delay from observation to motion and tracking errors during contact remain unmeasured. [§6](https://arxiv.org/pdf/2612.39169v1#page=9)

**Proposed check.** Replay the same observations through both decoders, group commands by whether one or both arm targets change, and compare matching runs, verification passes and latency at equal token counts.

<!-- paper:ko -->
## 한눈에 보기

- **기존 문제.** 손이 직선으로 움직이다가 시연 중간에 멈추면 시작점과 끝점만으로는 언제 도착했는지 알 수 없다. 반대로 매 시점의 양팔 명령을 텍스트로 쓰면 생성 비용이 커진다.
- **기여.** MARPLE은 하나의 vision-language model(VLM)로 한 팔, 양팔, 다지 핸드가 달린 휴머노이드의 다음 목표를 절대 좌표로 예측한다.
- **Novelty.** 시연을 기록한 각 시점의 동작을 얼마나 정확히 복원할 수 있는지에 따라 학습할 목표를 고른다. 실행할 때는 새 관측을 바탕으로 직전 명령의 token 여러 개를 동시에 검증한다.
- **검증.** 시연마다 waypoint 수를 맞춘 RoboTwin 실험에서 각 손을 경로에 따로 투영하면 평균 success rate가 47.98%, 두 손 모두 경과 시간에 맞춰 보간하면 52.05%였다.
- **한계.** Policy 평가는 모두 simulation에서 진행했다. 가장 큰 가속 폭인 8.95배는 명령 생성에 걸린 시간만 비교한 값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 직선으로 뻗는 동작을 어디서 나눌까?

1.33초짜리 DROID 시연의 절반이 지났을 때 손은 이미 목적지에 거의 다 왔다. 그래프의 양 끝을 직선으로 이으면 0.67초에 남은 거리를 실제보다 **57.9 mm** 길게 추정한다. 직선으로 뻗는 동작도 속도가 변하면 이런 오차가 생긴다. [Fig. 1a](https://arxiv.org/pdf/2612.39169v1#page=2)

RoboDojo simulation의 0.16초 시점에 오른손은 도착했고 왼손은 아직 25 mm가 남았다. 등속 운동이라면 둘 다 약 12.5 mm가 남아야 한다. 각 손을 경로에서 가장 가까운 점과 따로 비교하면 어느 쪽이 먼저 도착했는지 놓칠 수 있다. [Fig. 1b–c](https://arxiv.org/pdf/2612.39169v1#page=2)

MARPLE은 **synchronous Euclidean distance(SED)**로 시연에서 어떤 목표를 waypoint로 남길지 정한다. i부터 j까지 한 번에 이동해도 될지 판단하는 과정은 이렇다.

1. **각 시점의 동작을 복원한다.** 구간 내 경과 시간 비율 `(t − t_i)/(t_j − t_i)`를 구한다. LIBERO와 RoboTwin에서는 팔마다 이 비율로 위치와 gripper가 열린 정도를 선형 보간한다. 방향은 두 단위 quaternion 사이의 짧은 호를 따라 구면 선형 보간하는 SLERP를 쓴다.
2. **오차가 가장 큰 순간을 찾는다.** 각 팔의 위치, 방향, gripper 열림 오차를 제곱해 모두 더한 뒤 제곱근을 취한다. Quaternion은 부호를 바꿔도 같은 회전이므로 오차가 작은 쪽을 쓴다. RoboCasa-GR1은 관절 각도 29개를 직접 선형 보간해 유클리드 거리를 구한다. 한 번이라도 오차가 0.05를 넘으면 해당 구간을 제외한다. 서로 다른 단위의 성분에 같은 가중치를 적용하므로 0.05를 몇 cm로 환산할 수는 없다.
3. **이동 횟수를 최소화한다.** 구간 하나당 예측 한 번이 든다. 시작점의 비용은 0이다. 각 j에 연결할 수 있는 점 i까지의 최소 비용에 1을 더해 그중 최솟값과 i를 저장한다. 마지막 점부터 i를 역추적하면 waypoint가 정해진다. 구간이 K개라면 좌표 표현 하나당 학습 예제는 K개다. [식 1–3과 Algorithm 1](https://arxiv.org/pdf/2612.39169v1#page=5)

### 모델이 쓰는 숫자는 무엇을 뜻할까?

각 구간의 출발점에서 모델은 카메라 영상, 지시문, 현재 로봇 상태와 함께 팔 구성, 좌표계, gripper 값의 의미를 설명하는 문장을 받는다. 정답은 **다음 waypoint에서의 절대 목표**다. 14 cm와 10 cm에서 높이 6 cm까지 내려가면 이동 거리는 달라도 목표는 똑같이 `0.0600` m다. [§3.1](https://arxiv.org/pdf/2612.39169v1#page=4)

| Simulation | 한 명령에 들어가는 값 | 개수 |
| --- | --- | ---: |
| LIBERO | 위치(m), 단위 quaternion, gripper 열림 정도(0은 완전히 닫힘, 1은 완전히 열림) | 3 + 4 + 1 = 8 |
| RoboTwin 2.0 | 양팔에 각각 같은 항목 적용 | 16 |
| RoboCasa-GR1 | 양팔, 양손, 허리의 관절 각도 | 14 + 12 + 3 = 29 |

End effector의 pose는 팔의 base나 몸통을 기준으로 앞, 왼쪽, 위를 향하는 좌표계로 표현한다. 각 수를 정해진 순서로 소수점 아래 네 자리까지 쓴다. 별도의 action token이나 head 없이 Qwen의 기존 tokenizer와 언어 출력층으로 세 형식을 모두 처리한다. Fine-tuning에서는 관측과 앞선 정답 token을 바탕으로 다음 정답 token에 부여한 확률의 음의 로그를 합해 최소화한다. 시각 질문에 대한 답변도 같은 loss로 학습한다. 어느 층을 freeze했는지는 원문에 명시되지 않았다. [§3.1](https://arxiv.org/pdf/2612.39169v1#page=4) · [Action space](https://arxiv.org/pdf/2612.39169v1#page=7)

### 틀린 숫자 뒤의 token도 재사용할 수 있을까?

{% assign tokens = page.figures[1] %}{% include paper-figure.html figure=tokens lang="ko" %}

Fig. 2에서 왼팔의 첫 목표 좌표가 −0.2952 m에서 −0.2827 m로 12.5 mm 바뀌었다. 왼쪽 gripper를 완전히 열라는 명령과 오른팔 목표는 그대로다. 113개 token 중 91개가 일치한다.

**Previous-Action Drafting(PAD)**에서는 첫 명령을 한 token씩 생성해 저장한다. 다음에는 같은 VLM이 새 영상과 상태를 보고 저장한 token을 최대 32개씩 병렬로 검증한다. 여기서는 처음 네 개가 일치한다. 다섯 번째 자리에서 모델은 9를 8로 고치고 이번에 검증한 묶음의 나머지를 버린다. 다음 검증은 직전 명령의 여섯 번째 자리부터 다시 시작한다. 덕분에 이후에 일치하는 87개도 활용할 수 있다. 왼쪽 gripper와 오른팔 전체를 담은 마지막 64개는 연속으로 일치해 두 번의 forward pass로 검증할 수 있다. 추가 학습이나 별도의 draft model은 필요 없다. [§3.3과 Fig. 2](https://arxiv.org/pdf/2612.39169v1#page=6)

저장한 token을 모두 쓰고도 답이 끝나지 않으면 다시 한 개씩 생성한다. Logits가 같다면 채택한 token은 모두 greedy decoding 결과와 일치한다. [SPAR는 같은 episode의 기록에서 반복되는 token 열을 찾는다](/paper/p/2612.22941/). MARPLE은 직전 명령의 같은 자리만 보면 된다.

Controller가 이동 시간을 정하고 현재 자세부터 목표까지 보간하면서 gripper를 구동한다. 다음 예측에는 새 영상과 로봇이 실제로 도달한 상태가 들어간다. [RoLT가 그릇을 옮기는 여덟 step의 예시](/paper/p/2612.30082/)에서는 모델이 두 pose에 도착하기까지의 시간 간격도 쓴다. MARPLE은 학습 예제를 고를 때 시간을 쓰고 실행 시간은 controller에 맡긴다. Fig. 2는 두 명령까지 보여 주며 해당 사례의 task 성패나 종료 규칙은 제시하지 않는다. [§3.2](https://arxiv.org/pdf/2612.39169v1#page=5)

## 검증 결과

### Waypoint를 어디에 두느냐에 따라 성능이 얼마나 달라질까?

[Table 3](https://arxiv.org/pdf/2612.39169v1#page=8)의 Qwen3.5-9B 모델 세 개는 각각 RoboTwin에서만 약 100만 쌍의 예제로 3 epoch 학습했다. 시연마다 SED로 구간 수를 먼저 정한 뒤 세 방법 모두 같은 개수를 쓰고 waypoint 간격은 최대 8 frame으로 제한했다. 먼저 시점별 복원 오차 중 최댓값을 최소화하고, 동률이면 전체 시점의 오차 제곱합이 작은 쪽을 골랐다. 세 방법에서 달라지는 부분은 위치를 보간할 때 쓰는 비율뿐이다. 방향과 gripper 열림 정도는 모두 경과 시간으로 보간했다.

| RoboTwin simulation의 위치 보간 기준 | Clean | Randomized | 두 조건 평균 |
| --- | ---: | ---: | ---: |
| SPAR 방식, 각 손을 따로 경로에 투영 | 48.60% | 47.36% | 47.98% |
| AWE 방식, 양손을 6차원 공간에서 함께 투영 | 43.60% | 49.80% | 46.70% |
| SED, 양손에 동일한 경과 시간 비율 적용 | 53.30% | 50.80% | 52.05% |

SED의 평균 success rate는 각각 4.07%p, 5.35%p 높았다. AWE 방식도 두 손에 같은 진행률을 적용한다. 다만 위치 오차가 가장 작은 진행률을 골라도 그 시각에 있어야 할 위치와 어긋날 수 있다. Randomized만 보면 AWE와 SED의 차이는 1%p로 좁혀진다. 원문에는 이 점수들의 시행 횟수와 불확실성 구간이 없다.

[Table 2](https://arxiv.org/pdf/2612.39169v1#page=8)의 **18.4%p 차이**는 다른 실험에서 나왔다. RoboTwin 전용 Qwen3.8-27B 두 모델에 같은 하드웨어와 최대 32K token 길이의 sequence를 썼다. 균일 표본 추출은 시연 하나와 그 안의 한 시점을 차례로 균일하게 뽑아 연속된 action 여덟 개를 예측한다. SED는 다음 waypoint 하나를 예측한다. 학습 예제 수와 업데이트 횟수, epoch 수도 달라졌다.

| RoboTwin 전용 모델 | 학습 예제 | 업데이트 | 학습 시간 | Clean success rate |
| --- | ---: | ---: | ---: | ---: |
| 균일 표본 추출, 1 epoch | 약 500만 | 3,858회 | 29시간 18분 | 60.4% |
| SED, 3 epoch | 약 300만 | 1,083회 | 9시간 19분 | 78.8% |

학습 속도가 3.14배 빨라진 데에는 이 변화가 모두 포함된다. Waypoint 위치에 따른 효과는 Table 3에서 더 직접적으로 확인할 수 있다.

### 로봇마다 따로 학습할 때보다 하나로 합칠 때 유리할까?

9B에서는 waypoint 선택법과 3 epoch 학습을 고정하고 로봇별 전용 모델 세 개를 공동 학습 모델 하나와 비교했다. 세 번째 조건에서는 공동 학습 전에 30억 token을 더 학습했다. 아래는 카메라 영상과 로봇 상태를 입력으로 쓰는 simulation의 closed-loop success rate다. MARPLE의 카메라 위치와 rollout 횟수는 논문에 명시되지 않았다. LIBERO-Plus는 이미 학습한 로봇으로 평가했다. 처음 보는 로봇으로의 전이는 미확인이다. [Table 1](https://arxiv.org/pdf/2612.39169v1#page=7)

| 평가 | 전용 | 공동 | 추가 학습 후 공동 |
| --- | ---: | ---: | ---: |
| LIBERO | 90.2% | 91.0% | 92.5% |
| LIBERO-Plus, zero-shot | 75.6% | 79.4% | 80.3% |
| RoboTwin Clean | 53.3% | 54.0% | 56.8% |
| RoboTwin Randomized | 50.8% | 53.9% | 54.9% |
| RoboCasa-GR1 | 37.3% | 39.2% | 44.2% |
| 다섯 평가 평균 | 61.44% | 63.50% | 65.74% |

추가 데이터는 시각·언어 자료 5억 token과 DROID 등 실물 시연 25억 token이다. 저자들은 궤적 26,896개에서 관절 공간의 waypoint를 고른 뒤 forward kinematics로 end effector의 pose를 구했다. 영상, 지시문, 구간 경계가 일치하는 예제 1,071,383쌍이 나왔다. 각 쌍은 같은 상태와 목표를 두 좌표계로 표현한다. GR1에서 공동 학습만 할 때보다 5%p 올랐지만, 두 표현을 짝지은 효과와 데이터가 늘어난 효과를 이 비교로 분리하기는 어렵다. [§4.1](https://arxiv.org/pdf/2612.39169v1#page=7)

{% assign success = page.figures[2] %}{% include paper-figure.html figure=success lang="ko" %}

금색 막대는 세 로봇 데이터와 일반 시각 자료를 곧바로 공동 학습한 27B checkpoint 하나의 결과다. LIBERO 93.5%, RoboTwin Clean 76.4%, GR1 55.8%다. RoboTwin Randomized에서는 71.6%로 Clean과 평균하면 74.0%다. 27B 전용 모델은 두 조건에서 78.8%, 72.0%로 평균 **75.4%**다. 여기서는 전용 모델이 1.4%p 앞선다. [Fig. 3](https://arxiv.org/pdf/2612.39169v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.39169v1#page=8)

같은 50개 task에서 [Native-RUA는 RoboTwin의 Clean 시연만 학습해 70.8%를 기록했다](/paper/p/2612.28879/). MARPLE은 모든 RoboTwin 실험에서 Clean과 Randomized 시연을 함께 썼다. 막대 높이의 차이만으로 코드를 생성하는 방식과 좌표를 출력하는 방식의 효과를 분리할 수 없다.

### 숫자 16개를 쓰는 데 8개보다 시간이 덜 걸린 이유는 뭘까?

[Table 4](https://arxiv.org/pdf/2612.39169v1#page=9)는 같은 27B 공동 학습 checkpoint와 같은 하드웨어에서 일반 autoregressive decoding(AR)과 한 번에 32개까지 검증하는 PAD를 비교한다. 시간은 명령당 중앙값, forward pass 횟수는 평균이다.

| Simulation | AR → PAD | PAD pass | Success rate, AR → PAD | 가속 |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 2,300 → 757 ms | 13.23회 | 93.3 → 93.5% | 3.04배 |
| RoboTwin Clean | 4,366 → 488 ms | 10.60회 | 76.4 → 76.4% | 8.95배 |
| RoboCasa-GR1 | 7,962 → 1,388 ms | 27.77회 | 55.3 → 55.8% | 5.74배 |

한 팔이 멈춰 있으면 Fig. 2처럼 긴 구간의 token이 일치할 수 있다. RoboTwin이 LIBERO보다 적은 횟수로 검증을 마친 이유를 설명하는 단서다. GR1에서는 한 번에 48개씩 검증하면 50 ms 더 줄고 success rate는 55.5%였다. 저자들은 작은 성공률 차이가 simulator의 무작위성이나 부동소수점 연산 차이에서 비롯됐을 가능성을 든다. RoboTwin의 2.05 Hz는 0.488초의 역수다. 관측과 이동에는 별도의 시간이 든다. [§4.4](https://arxiv.org/pdf/2612.39169v1#page=8)

## 추가 분석

필자라면 양팔 명령에서 각 팔의 token이 몇 개씩 연속으로 일치하는지부터 재겠다. [Fig. 2](https://arxiv.org/pdf/2612.39169v1#page=6)를 보면 앞에서 한 번 틀린 뒤에도 다시 쓸 수 있는 token이 길게 이어진다.

**한계(저자).** 실물 로봇에서 관측부터 움직이기까지 걸리는 시간과 접촉 중 추종 오차는 아직 측정하지 않았다. [§6](https://arxiv.org/pdf/2612.39169v1#page=9)

**확인 제안.** 두 decoder에 같은 관측을 재생하고 한 팔의 목표만 바뀌는 경우와 양팔 모두 바뀌는 경우를 나눠, 전체 token 수가 같을 때 연속 일치 길이와 검증 횟수, 생성 시간을 비교해 볼 수 있다.
