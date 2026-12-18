---
layout: paper-brief
nav_exclude: true
section: paper
title: "Large Language Models Can Edit Robot Policies in Weight Space"
description: "A language model edits robot policy weights during locomotion without backpropagation. In MuJoCo, Opus 5.5 restored sustained performance in 30 of 32 fault cases."
paper_id: arxiv:2612.14417
permalink: /paper/p/2612.14417/
comment_id: paper-2612.14417
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: [Sungmin Cho, Jangwon Kim, Soohee Han]
affiliations: [Pohang University of Science and Technology (POSTECH), Seoul National University of Science and Technology]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.14417v1
aliases: [EDIT, Editing Deployed Policies at Inference Time]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.14417v1
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.agentic-robotics, contribution.method, family.llm, trainstage.test-time-adaptation]
featured_tags: [trainstage.test-time-adaptation, agent.failure-recovery, family.llm, task.locomotion, evalenv.simulation]
conditions:
  - label: "System 1 · forward-only SAC and PPO actors on four simulated robots"
    source: "Eq. 1, Sec. 4.1, App. A.1"
    tags: [backbone.mlp, role.controller, learning.online-rl, traincoverage.single-task-training, inference.deterministic, task.locomotion, evalenv.simulation, sim.mujoco, envframework.gymnasium]
  - label: "Online Edit · four faults per deployed policy"
    source: "Secs. 3.3 and 4.3.1, Table 1, App. A"
    tags: [methodrole.proposed-method, lineage.llm, agent.failure-recovery, execution.closed-loop, execution.asynchronous-inference, trainstage.training-free, evalenv.simulation, sim.mujoco, robust.sensor-failure, robust.recovery-trial, metric.recovery-rate, metric.latency, protocol.closed-loop-rollout]
  - label: "Online Edit · backward and half-speed instructions per policy"
    source: "Sec. 4.3.2, Tables 1 and 4, App. C"
    tags: [methodrole.proposed-method, modality.language, execution.closed-loop, task.locomotion, evalenv.simulation, sim.mujoco, unseen.unseen-task, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Output-layer search and same-algorithm fine-tuning during operation"
    source: "Sec. 4.2, Table 1, App. B.1–B.2"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.locomotion, metric.recovery-rate, metric.success-rate]
  - label: "Paired online ablation of state, action and reward trajectories"
    source: "Sec. 4.3.3, Table 3, App. F"
    tags: [methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, evalenv.simulation, collectionmethod.policy-rollouts, dataunit.trajectory, metric.recovery-rate]
  - label: "Offline Edit · fixed interaction budget and held-out simulation episodes"
    source: "App. A.4, D.1 and E, Tables 5 and 7"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, task.locomotion, protocol.closed-loop-rollout, split.episode-split, statistics.multiple-seeds, metric.success-rate]
summary: "A language model repairs simulated locomotion by changing the weights of the policy that is still driving the robot. A failed actuator diagnosis on HalfCheetah and a paired comparison with the interaction logs removed show what the editor can infer before it tries an update."
summary_ko: "EDIT는 로봇이 걷는 동안 language model이 보행 policy의 weight를 직접 수정하는 방법이다. HalfCheetah에서 actuator를 잘못 고쳤다가 sensor 입력을 바로잡은 사례와, 궤적 기록을 가렸을 때 실제로 몇 번의 수정이 더 필요했는지를 살펴본다."
figures:
  - image: /paper/p/2612.14417/images/edit-fig1-weight-editing.png
    alt:
      en: "The language model on the left sends new weight matrices to a state-to-action controller on the right and receives its interaction records."
      ko: "왼쪽 language model이 오른쪽 보행 제어기에 바뀐 weight 행렬을 보내고, 그 제어기로 움직였을 때의 interaction 기록을 돌려받는 구조."
    caption:
      en: "Follow one trip around the loop. A candidate weight update goes to the controller. The next edit can use observations of the gait that this particular candidate produced."
      ko: "위쪽 화살표를 따라 수정한 weight가 제어기에 들어간다. 아래쪽으로 돌아오는 기록에는 바로 그 weight로 움직인 결과가 담기며, 다음 수정을 판단할 때 쓴다."
    locator: "Fig. 1 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.14417v1#page=3"
  - image: /paper/p/2612.14417/images/edit-fig5-compound-reversal.jpg
    alt:
      en: "Four MuJoCo robots before a compound fault, with both signs reversed, and after weight editing. The Walker2d row gives 2.21, −0.03 and 2.22 metres per second."
      ko: "MuJoCo 로봇 네 종의 정상 상태, actuator와 sensor 부호가 함께 뒤집힌 상태, weight 수정 후 상태. Walker2d 행의 속도는 차례로 2.21, −0.03, 2.22 m/s다."
    caption:
      en: "Each row uses a seed-0 SAC policy. The three columns are separate re-renders from initial states. Four poses cover 0.6 s in each frame, while the numbers below summarize 30 s. In the middle Walker2d panel the robot fell 12 times."
      ko: "각 행은 seed 0의 SAC policy다. 세 열은 각 조건의 초기 상태에서 다시 실행한 모습이다. 한 칸에 0.6초 동안의 자세 네 개를 겹쳤고 아래 수치는 30초 관측값이다. 가운데 Walker2d는 12번 넘어졌다."
    locator: "Fig. 5 · PDF p. 15"
    source: "https://arxiv.org/pdf/2612.14417v1#page=15"
---

## At a Glance

- **Problem.** A forward-walking controller can keep issuing the wrong commands after one sensor starts reporting a joint's velocity with the opposite sign. Its usual high-level command interface offers no way to correct that mapping.
- **Contribution.** EDIT lets a language model read the running controller's parameters and recent interactions, then replace weights while the simulated robot continues operating.
- **Novelty.** The editor can infer a correction at the input or output of the policy, try the modified network on the robot, inspect the resulting gait and roll back a bad candidate. The editing loop needs no backpropagation.
- **Evidence.** In Gymnasium MuJoCo, Opus 5.5 restored sustained performance in 30 of 32 fault cases with a median of 36 s from the alarm. The same model reached the target in 10 of 16 runs requesting a new behavior.
- **Limitation.** The main actors were compact locomotion networks. Their joint mappings, observations and rewards were available in simulation, and several fault types had an exact inverse in the network.

{% assign design = page.figures[0] %}{% include paper-figure.html figure=design lang="en" %}

## Mechanism

### How a sensor fault reaches the next action

Consider the moment a leg swings forward while its velocity sensor reports that it is swinging back. The deployed policy receives a vector of numbers in a fixed order. It multiplies the suspect entry by the same input weights it learned during normal operation. Even with correct readings at every other joint, the sign error can change the next command. That command changes the next state, which becomes the input to another decision. In EDIT, the fast part of this loop, System 1, still reads a fresh state and acts at every control step. System 2 has a different job. Its output is an edited set of parameters that System 1 can reuse over many steps. [Sections 3.1–3.3 and Eq. 1](https://arxiv.org/pdf/2612.14417v1#page=4)

The eight primary controllers are deterministic actors trained separately to travel forward. Each has two hidden layers of 64 units with tanh activations. With *d* state channels and *m* commands, the three weight matrices have shapes 64 × *d*, 64 × 64 and *m* × 64. The output is a vector of actuator commands bounded between −1 and 1, using tanh for Soft Actor-Critic (SAC) and clipping for Proximal Policy Optimization (PPO). This architecture gives a sensor hypothesis a precise consequence. Call the true velocity in channel *i* the value *v*. Its contribution to the first layer is the *i*th column of the input matrix multiplied by *v*. If the sensor delivers −*v*, negating just that column restores the original product for every value of the velocity. A reversed actuator occupies the other end of the network. Negating its output row and its bias reverses the issued command, so the faulty actuator flips it back. A single edit applied at the wrong end corrects a different physical relation. [Eq. 1 and Section 3.3](https://arxiv.org/pdf/2612.14417v1#page=4) · [Appendix G and Table 9](https://arxiv.org/pdf/2612.14417v1#page=20)

### The edit that HalfCheetah had to undo

The editor gets enough context to propose and test these hypotheses. It has the actor arrays, the ordering of state and action channels, joint limits, gear ratios, control rate, reward function and success criterion. It also has records pairing a state with the command sent there and the reward that followed. At 30 s the experimenter changes the simulated system. At 32 s an alarm opens the editing session, with 30 s of pre-event records, a rolling window of up to 120 s of live records and scalar summaries of performance. The experimenter withholds the identity of the fault. The editor can analyze the available arrays in Python with NumPy and SciPy. The simulator's internal state is inaccessible through this interface. [Appendix A.2–A.4](https://arxiv.org/pdf/2612.14417v1#page=12)

One preliminary run on HalfCheetah shows what happens when the editor initially chooses the wrong explanation. The authors trained a larger SAC actor with two 256-unit ReLU layers and 71,942 parameters. They flipped the sign of a joint-velocity sensor and let Opus 5.5 edit the running actor. It first treated the problem as an actuator fault. The editor reverted its actuator edit and corrected the velocity sensor at 159 seconds on the run clock. The final repair had the structure of the analytical compensation. This run achieved sustained recovery, yet its cumulative normalized score was only 0.68. Performance lost while the robot operated with the damaged mapping or an unsuccessful edit still counts toward that score. The four single-run faults on this wider actor are a separate preliminary experiment from the eight original controllers. [Appendix I, final paragraph](https://arxiv.org/pdf/2612.14417v1#page=21) · [Scoring in Appendix A.5](https://arxiv.org/pdf/2612.14417v1#page=13)

There is no learning loss to minimize in this repair. The language model chooses the parameter update and deploys it. The low-level actor applies its currently installed parameters on every step, including the time the editor spends analyzing a candidate. After deployment, System 2 can request 1 to 60 s of observation and inspect reward rate, velocity and falls. The resulting data can justify retaining a patch, reversing it, or trying a different one. When the session ends, the last deployed actor runs until 600 s. A fall resets the simulated episode and costs two seconds of zero reward. Observing an initially plausible repair therefore has a price, and restoring an earlier checkpoint cannot reclaim those seconds. [Section 3.3](https://arxiv.org/pdf/2612.14417v1#page=4) · [Appendix A.4](https://arxiv.org/pdf/2612.14417v1#page=13)

A new instruction changes what the editor is looking for. To slow a forward gait, observed edits included reducing the output-layer scale or introducing a positive bias on the forward-velocity input. Running backward on HalfCheetah required coordinating the two ends of the mapping. The authors describe swapping and sign-flipping first-layer columns and output-layer rows associated with the front and hind legs. Their post hoc test helps explain the difference. Keeping just the leading singular component of each matrix update retained a score of 0.98 for reversed actuators, but reduced the backward-gait score from 0.41 to 0.03. These scores come from rerunning modified updates over held-out episodes across 24 policies. They measure what survives a simplification of the learned edit. [Appendix C](https://arxiv.org/pdf/2612.14417v1#page=14) · [Appendix G, Table 9](https://arxiv.org/pdf/2612.14417v1#page=20)

## Evidence

### What the 32 faults and 16 instructions count

Every primary case combines one policy with one task in Gymnasium MuJoCo v5. HalfCheetah and Ant receive commands at 20 Hz, Hopper and Walker2d at 125 Hz. Each simulated robot contributes a seed-0 SAC policy and a seed-0 PPO policy. The authors inject four faults per policy. They reverse an actuator, flip a joint-velocity reading, combine the two reversals, or add an offset of ±0.5 rad to an angle reading. They target channels whose corruption most reduces that policy's return. This gives 32 policy–fault combinations. The same eight forward-only policies each receive two separate instructions, to run backward or to travel at half their original forward speed. Those 16 combinations ask whether an editor can elicit a gait the original training objective did not require. [Section 4.1](https://arxiv.org/pdf/2612.14417v1#page=5) · [Appendix A.1–A.2 and Table 4](https://arxiv.org/pdf/2612.14417v1#page=12)

The two counts use different thresholds. A repaired policy must regain at least 90% of the reward lost to its fault in a ten-second moving window, then maintain a mean normalized score of at least 0.90 through the end of the run. A new behavior counts as reached when a ten-second window meets the speed criterion, with at least 90% upright time. Backward speed must reach half the original forward speed in the opposite direction. The half-speed target allows an error of 10% of the **target**. For example, with a hypothetical forward reference of 6 m/s, the acceptable half-speed band is 2.7–3.3 m/s. Reaching one qualifying window and sustaining recovered reward until 600 s answer different questions. [Table 4](https://arxiv.org/pdf/2612.14417v1#page=12) · [Appendix A.5](https://arxiv.org/pdf/2612.14417v1#page=13)

| Online condition on the eight primary policies | Sustained fault recovery | Median from alarm | New target reached |
| --- | ---: | ---: | ---: |
| Original weights throughout | 0/32 | — | 1/16 |
| Exact inverse supplied at alarm | 32/32 | 0 s | — |
| Output-layer search, ARS | 0/32 | — | 4/16 |
| Output-layer search, CR-FM-NES | 1/32 | — | 4/16 |
| SAC or PPO fine-tuning, idealized no-pause updates | 2/32 | — | 5/16 |
| EDIT, Opus 5.5 | 30/32 | 36 s | 10/16 |
| EDIT, Fable 5.2, paired-ablation run | 32/32 | 26 s | 10/16 |

The time column starts at the alarm and includes language-model inference and analysis. The authors report a median only when more than half of the fault runs recover. The oracle knows the fault and has an analytical inverse. The two search methods try output-layer changes for four seconds each on the operating robot, which restricts their access to input-side repairs. Fine-tuning resumes the actor's own algorithm with its pretrained critic. EDIT and search accumulate scores over the entire 568 s after the alarm. The reported fine-tuning scores use the final 120 s after experience collection and updates. Even the no-pause schedule, which lets updates run without interrupting the robot, yielded the two sustained recoveries shown above. These choices matter when reading the difference between search, diagnosis and learning from a short stream of new experience. [Table 1 and Section 4.2](https://arxiv.org/pdf/2612.14417v1#page=6) · [Appendices B–C](https://arxiv.org/pdf/2612.14417v1#page=14)

Figure 5 gives those fault scores a physical scale. Its seed-0 Walker2d SAC actor moved forward at 2.21 m/s before the researchers reversed both an actuator and a velocity reading. Under the compound fault its velocity fell to −0.03 m/s, with twelve falls in 30 s. The final edited actor moved at 2.22 m/s under that same fault. The authors re-rendered all three conditions from initial states, so the poses compare what each set of weights does. The elapsed time to diagnose the fault is measured by the continuous online protocol. [Figure 5](https://arxiv.org/pdf/2612.14417v1#page=15)

{% assign rollouts = page.figures[1] %}{% include paper-figure.html figure=rollouts lang="en" %}

### Why an earlier first edit led to a later recovery

Table 3 reruns each seed-0 case once per condition. The model, robot description, original and current weights, and scalar summaries of reward, speed and falls are available in both. Only one condition supplies the state, action and reward trajectories that show what happened at successive control steps. Without those trajectories, Opus issued its first candidate after a median of 13 s, tested a median of 23 deployments, and achieved sustained recovery in 18/32 cases at a median of 250 s. With the trajectories, the first deployment came later at 34 s, yet the median number of deployments fell to 1.5 and median recovery time fell to 46 s. The paired full-data run recovered 29 of 32 cases. The 30 recoveries and 36 s above come from the main run, so subtracting the weights-only result from that row would mix two experiments. [Section 4.3.3](https://arxiv.org/pdf/2612.14417v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.14417v1#page=8)

The improvement was concentrated in faults where knowing how a state changed after a command could distinguish competing explanations. Both variants recovered all eight single actuator reversals. On compound reversals, recovery rose from 2/8 with summaries to 7/8 with trajectories, and on angle offsets it rose from 3/8 to 6/8. Opus reached 9/16 new behaviors with summaries and 11/16 with trajectories in this same paired comparison. The other models showed no consistent gain on new instructions. Their prior records contain the habitual forward gait, whereas a fault leaves a pre-event and a post-event response to compare. The independent seed-1 and seed-2 online runs add evidence for the fault result. With full records, Opus recovered 59/64 faults in a median of 50 s and reached 22/32 new targets. [Appendices E–F and Table 7](https://arxiv.org/pdf/2612.14417v1#page=18) · [Table 3](https://arxiv.org/pdf/2612.14417v1#page=8)

A separate Offline Edit experiment fixes the interaction budget at 64 test episodes and evaluates the submitted actor on 100 new episodes. Fault success there requires mean return of at least 90% of the pre-fault value. Opus solved 31/32 faults under this protocol. The held-out test measures the final mapping under fresh initial conditions, while the online scores above also charge for time spent diagnosing and trying updates. [Appendix A.4–A.5](https://arxiv.org/pdf/2612.14417v1#page=13) · [Table 5](https://arxiv.org/pdf/2612.14417v1#page=16)

## Further Analysis

The transferable design choice is to keep the pre-event and post-event trajectories with the exact policy that produced them. Their timing lets the editor test a specific explanation of a fault before spending another live trial on it. [Section 4.3.3 and Table 3](https://arxiv.org/pdf/2612.14417v1#page=8)

**Limitation (authors).** The experiments use simulated locomotion, and several state or reward components would require estimation or external tracking on hardware. When sensor information disappears or the dynamics change substantially, the authors find cases where fine-tuning matches or exceeds direct editing. [Section 5](https://arxiv.org/pdf/2612.14417v1#page=9) · [Appendix D.3](https://arxiv.org/pdf/2612.14417v1#page=17)

### Related Papers

- [Why cycling tests separate direct control from generated Python](/paper/p/2612.06920/)
- [How BodyHarness previews and revises humanoid motions](/paper/p/2612.16041/)
- [How WorldEdit tests which policy weights to change](/paper/p/2612.21440/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 관절 하나가 속도의 부호를 거꾸로 보고하면 정상적으로 걷던 policy도 잘못된 명령을 반복할 수 있다. 기존 상위 명령 인터페이스로는 센서와 동작 사이의 대응을 바로잡기 어렵다.
- **기여.** EDIT는 시뮬레이션 로봇이 걷는 동안 language model이 현재 제어기의 parameter와 interaction 기록을 읽고 weight를 교체하게 한다.
- **Novelty.** 편집기는 입력 또는 출력에서 의심되는 연결을 수정한 뒤 그 network로 실제 simulation을 돌린다. 보행 결과를 보고 수정안을 유지하거나 되돌리며 이 과정에서 backpropagation을 쓰지 않는다.
- **검증.** Gymnasium MuJoCo에서 Opus 5.5는 고장 32건 중 30건을 지속적으로 복구했다. 경보부터 회복까지 중앙값은 36초였다. 새 행동을 지시한 별도 16건에서는 10건이 목표에 도달했다.
- **한계.** 주 실험은 작은 보행 network와 simulation의 관절 정보·reward를 사용한다. 시험한 고장 중에는 입력이나 출력의 부호를 바꾸면 정확히 보상되는 경우가 있다.

{% assign design = page.figures[0] %}{% include paper-figure.html figure=design lang="ko" %}

## 작동 원리

### 센서 하나의 부호가 다음 보폭을 바꾸는 과정

다리가 앞으로 흔들리는데 관절 속도 센서 하나가 뒤로 흔들린다고 보고하는 순간을 생각해 보자. 배포된 policy는 정해진 순서로 상태 벡터를 받는다. 정상 보행으로 학습할 때 그 관절에 쓰던 입력 weight에 이번에도 해당 위치의 값을 곱한다. 다른 관절값이 모두 정확해도 한 항의 부호가 바뀌면 다음 actuator 명령이 달라질 수 있다. 그 명령으로 자세가 바뀌면 바뀐 자세가 바로 다음 판단의 입력이 된다. EDIT에서 이 빠른 고리를 담당하는 System 1은 제어 주기마다 새 상태를 읽어 동작을 낸다. System 2가 보내는 것은 System 1이 앞으로 여러 제어 주기에 걸쳐 사용할 parameter다. 따라서 편집기가 판단을 내리기까지 걸리는 시간 동안에도 어느 weight가 다리를 움직이는지 알 수 있다. [§3.1–3.3과 식 1](https://arxiv.org/pdf/2612.14417v1#page=4)

주 실험의 제어기 여덟 개는 각각 전진하도록 학습한 deterministic actor다. 각 network에는 64개 unit의 tanh hidden layer가 두 개 있다. 입력 채널이 *d*개, 출력 명령이 *m*개라면 세 weight 행렬의 크기는 차례로 64 × *d*, 64 × 64, *m* × 64다. 마지막 층은 actuator별 명령을 한 벡터로 낸다. Soft Actor-Critic(SAC)으로 학습한 actor는 tanh를, Proximal Policy Optimization(PPO)으로 학습한 actor는 clipping을 적용해 방향과 크기를 −1에서 1 사이로 제한한다. 이 구조를 알면 어느 배열을 고쳐야 센서에 대한 가설을 시험할 수 있는지 계산할 수 있다. *i*번째 관절의 본래 속도를 *v*라고 하자. 첫 층에서 이 관절이 기여하는 값은 입력 행렬의 *i*번째 열에 *v*를 곱한 벡터다. 센서가 −*v*를 내보낼 때 그 열의 부호를 뒤집으면 어떤 속도에서도 두 음수가 상쇄되어 원래와 같은 항이 된다. 반대로 actuator가 명령의 부호를 뒤집는다면 출력 행렬의 해당 행과 bias의 부호를 바꿔 상쇄할 수 있다. 센서가 잘못된 상황에서 출력만 손보면 다른 물리적 관계를 건드린 셈이다. [식 1과 §3.3](https://arxiv.org/pdf/2612.14417v1#page=4) · [부록 G와 표 9](https://arxiv.org/pdf/2612.14417v1#page=20)

### HalfCheetah에서 첫 수정을 되돌린 이유

편집기에는 이 가설들을 세울 수 있는 정보가 주어진다. Actor의 weight 배열, 각 상태와 동작 채널의 순서, 관절 한계, 기어비, control rate, reward 함수, 성공 기준을 볼 수 있다. 또 어떤 상태에서 무슨 명령을 보냈고 어느 reward가 돌아왔는지가 시간순으로 묶여 있다. 실험자는 시작 30초에 고장을 주입하고 32초에 경보를 낸다. 이때 편집 session이 열리며 사건 이전 30초의 기록, 최근 최대 120초의 실시간 기록, 성능의 요약값을 볼 수 있다. 어느 부품에 무슨 고장을 넣었는지는 숨긴다. 편집기는 Python에서 NumPy와 SciPy로 배열을 분석할 수 있지만 이 인터페이스로 simulator 내부 상태를 직접 조회할 수는 없다. 예를 들어 속도가 떨어졌다는 요약은 입력 부호 오류와 출력 부호 오류 모두에 어울린다. 어느 명령에 어느 채널이 어떻게 반응했는지까지 볼 수 있어야 두 설명을 가려 볼 수 있다. [부록 A.2–A.4](https://arxiv.org/pdf/2612.14417v1#page=12)

부록의 HalfCheetah 예비 실험에서는 실제로 이 두 설명을 혼동했다. 저자들은 SAC actor를 256개 unit의 ReLU hidden layer 두 개, parameter 71,942개로 키우고 관절 속도 센서의 부호를 뒤집었다. Opus 5.5는 처음에는 actuator가 고장났다고 보고 출력 쪽을 고쳤다. 편집기는 actuator 수정을 되돌리고 실험 시작 159초에 속도 센서의 입력을 바로잡았다. 최종 수정은 그 고장을 해석적으로 보상하는 방법과 같은 구조였고 지속 회복 기준을 충족했다. 그래도 이 사례의 누적 normalized score는 0.68이다. 잘못된 대응으로 걷던 시간과 실패한 수정을 적용한 시간의 손실이 누적 점수에 들어가기 때문이다. 같은 큰 actor에서 시험한 고장 네 종류는 각 한 번씩 모두 지속 회복했다. 이 네 번은 주 결과의 32건과 별도로 진행한 예비 실험이다. [부록 I 마지막 단락](https://arxiv.org/pdf/2612.14417v1#page=21) · [부록 A.5 채점법](https://arxiv.org/pdf/2612.14417v1#page=13)

수정 중에는 새로 최소화할 학습 loss를 두지 않는다. Language model이 원인으로 의심한 연결에 맞춰 weight 변경을 결정하고 후보를 배포한다. System 1은 편집기가 계산하는 동안에도 당시 설치된 parameter를 사용해 매 제어 주기 행동한다. 후보를 설치한 뒤에는 편집기가 1–60초의 관측을 요청해 단위 시간당 reward, 속도, 넘어진 횟수를 볼 수 있다. 새 기록을 근거로 그 후보를 유지하거나 이전 actor로 돌아가거나 다른 연결을 수정한다. Session이 끝나면 마지막으로 배포한 actor가 실험 시작 600초까지 계속 걷는다. 넘어지면 simulation이 episode를 reset하고 2초간 reward를 0으로 기록한다. Weight를 되돌리기는 쉽지만 후보를 검증하면서 보낸 시간과 낙상은 그 실험의 성적에 남는다. [§3.3](https://arxiv.org/pdf/2612.14417v1#page=4) · [부록 A.4](https://arxiv.org/pdf/2612.14417v1#page=13)

새 행동을 지시하면 편집기가 풀어야 할 문제도 달라진다. 저자들이 관찰한 감속 방법에는 출력층의 크기를 줄이는 방법, 전진 속도 입력에 양의 bias를 주는 방법이 있었다. HalfCheetah를 뒤로 달리게 할 때는 앞다리와 뒷다리에 해당하는 첫 층의 입력 열과 마지막 층의 출력 행을 교환하고 부호를 뒤집었다. 두 방식의 차이는 사후 실험에서도 드러난다. 각 weight 행렬의 변화량을 가장 큰 singular component 하나만 남겨 단순화했다. Actuator 부호를 바로잡는 경우에는 점수가 0.98로 유지됐지만 뒤로 달리기 점수는 0.41에서 0.03으로 떨어졌다. 이 실험은 seed 세 종류에서 얻은 policy 24개의 수정안을 바꾼 뒤 각 변형을 held-out episode 20개에서 다시 평가한 것이다. 앞뒤 다리의 역할을 함께 바꿔야 하는 문제에는 한 방향 성분만으로 보존할 수 없는 변경이 있었다. [부록 C](https://arxiv.org/pdf/2612.14417v1#page=14) · [부록 G, 표 9](https://arxiv.org/pdf/2612.14417v1#page=20)

## 검증 결과

### 고장 32건과 새 지시 16건의 분모

주 실험에서 한 건은 Gymnasium MuJoCo v5의 policy 하나와 task 하나를 짝지은 것이다. HalfCheetah와 Ant는 20 Hz, Hopper와 Walker2d는 125 Hz로 명령을 받는다. 각 simulation 로봇마다 seed 0으로 학습한 SAC와 PPO policy가 하나씩 있어 총 여덟 개다. 각 policy에 대해 actuator 하나의 부호 반전, 관절 속도 센서 하나의 부호 반전, 이 두 고장의 동시 발생, 관절 각도 센서에 ±0.5 rad offset 추가를 각각 시험한다. 저자들은 해당 policy의 return이 가장 크게 떨어지는 채널을 골라 고장을 주입했다. 즉 고장 32건의 분모는 policy 8개 × 고장 종류 4개다. 별도로 여덟 policy 각각에 뒤로 달리기와 원래 절반 속도로 이동하기를 지시한다. 새 행동 16건은 policy 8개 × 지시 2개다. 여기에 센서가 고장 났다는 가정은 없으며, 원래 전진을 위해 구성된 policy가 다른 보행을 낼 수 있는지 본다. [§4.1](https://arxiv.org/pdf/2612.14417v1#page=5) · [부록 A.1–A.2와 표 4](https://arxiv.org/pdf/2612.14417v1#page=12)

두 분모에는 성공을 판정하는 시간 범위도 다르게 적용된다. 고장은 10초 moving window에서 고장으로 잃은 reward의 90% 이상을 복구하고, 그 시점부터 600초 종료까지 normalized score 평균이 0.90 이상이어야 지속 회복이다. 새 행동은 10초 구간 하나에서 속도 조건에 도달하는지를 본다. 해당 구간에 90% 이상 서 있어야 한다는 조건도 둔다. 뒤로 달리기는 원래 전진 속도 절댓값의 절반 이상으로 반대 방향으로 가야 한다. 절반 속도는 **목표 속도**를 기준으로 오차 10%를 허용한다. 예를 들어 원래 전진 속도가 6 m/s라고 가정하면 목표는 3 m/s이고 허용 구간은 2.7–3.3 m/s다. 10초간 목표 속도를 낸 횟수를 고장 이후 끝까지 복구 상태를 유지한 횟수와 합치면 무엇에 성공했는지가 사라진다. [표 4](https://arxiv.org/pdf/2612.14417v1#page=12) · [부록 A.5](https://arxiv.org/pdf/2612.14417v1#page=13)

| 주 실험 policy 8개의 Online Edit 조건 | 고장 지속 회복 | 경보부터 중앙값 | 새 행동 도달 |
| --- | ---: | ---: | ---: |
| 기존 weight 유지 | 0/32 | — | 1/16 |
| 경보 시 해석적 역변환 적용 | 32/32 | 0초 | — |
| 출력층 탐색 ARS | 0/32 | — | 4/16 |
| 출력층 탐색 CR-FM-NES | 1/32 | — | 4/16 |
| 중단 없이 SAC/PPO fine-tuning을 하는 이상적 조건 | 2/32 | — | 5/16 |
| EDIT, Opus 5.5 | 30/32 | 36초 | 10/16 |
| EDIT, Fable 5.2, paired ablation에서 가져온 실행 | 32/32 | 26초 | 10/16 |

시간 열에서 시계는 경보 시점에 시작하며 language model inference와 분석에 걸린 시간을 포함한다. 고장 실행의 절반을 초과해 회복해야 중앙값을 표기한다. 해석적 역변환을 쓰는 oracle은 실험자가 넣은 고장 위치와 종류를 알고 있다. ARS와 CR-FM-NES는 출력층의 후보 하나를 가동 중인 로봇에 4초씩 적용해 점수를 얻는다. 입력층을 바꿔야 하는 수리는 이 탐색 범위에 들어오지 않는다. Fine-tuning은 원래 policy가 쓰던 SAC 또는 PPO와 pretrained critic으로 학습을 재개한다. EDIT와 탐색법의 누적 점수에는 경보부터 끝까지 568초가 들어간다. 반면 표 1의 fine-tuning 점수는 새 경험 수집과 업데이트를 마친 끝 120초만 사용한다. 업데이트 동안 로봇을 멈출 필요가 없다고 가정해 준 조건에서도 지속 회복은 2건이었다. 같은 600초가 주어져도 그 시간에 후보를 실제로 시험해야 하는지, 진단에 기존 기록을 쓸 수 있는지, 새 학습 데이터를 모아야 하는지가 서로 다르다. [표 1과 §4.2](https://arxiv.org/pdf/2612.14417v1#page=6) · [부록 B–C](https://arxiv.org/pdf/2612.14417v1#page=14)

그림 5의 Walker2d 행에서는 이 차이를 m/s로 읽을 수 있다. Seed 0의 SAC actor는 정상 상태에서 2.21 m/s로 전진했다. Actuator와 속도 센서의 부호를 함께 반전시키자 −0.03 m/s로 사실상 제자리에 머물렀고, 30초에 열두 번 넘어졌다. 동일한 고장을 유지한 채 최종 편집 actor를 실행한 속도는 2.22 m/s였다. 그림의 세 칸은 각 조건에서 초기 상태부터 다시 실행한 결과다. 한 칸 안의 자세 네 개는 0.6초 움직임을 보여주고 아래의 속도·낙상 수는 30초 구간을 나타낸다. 고장 경보에서 회복까지 걸린 시간은 앞의 연속 Online Edit 실행에서 따로 측정한다. [그림 5](https://arxiv.org/pdf/2612.14417v1#page=15)

{% assign rollouts = page.figures[1] %}{% include paper-figure.html figure=rollouts lang="ko" %}

### 첫 수정을 일찍 내놓고도 회복은 늦어진 이유

표 3은 seed 0의 같은 조합을 조건당 한 번씩 다시 실행한 paired 비교다. 양쪽 모두 같은 모델, 로봇 설명, 원래와 현재 weight, reward·평균 속도·낙상 횟수의 요약값을 볼 수 있다. 차이는 제어 주기마다 어떤 상태에서 어느 동작을 냈고 어떤 reward가 돌아왔는지 기록한 궤적을 볼 수 있느냐이다. 이 궤적을 가리자 Opus는 첫 후보를 중앙값 13초에 내놓았지만 중앙값 23개 후보를 배포했고, 18/32건에서만 지속 회복했다. 회복 시간 중앙값은 250초였다. 궤적을 주면 첫 배포는 34초로 늦어지지만 배포 횟수 중앙값은 1.5회, 회복 시간 중앙값은 46초로 줄었다. 이 paired 실험에서 궤적을 제공한 경우의 회복은 29/32건이다. 주 실험의 30/32건·36초는 별도 실행의 결과이므로 궤적 제공의 효과는 표 3 안의 두 행끼리 읽어야 한다. [§4.3.3](https://arxiv.org/pdf/2612.14417v1#page=7) · [표 3](https://arxiv.org/pdf/2612.14417v1#page=8)

고장 종류별 수치를 보면 어떤 정보가 판단에 기여했는지 더 좁힐 수 있다. Actuator 하나의 부호만 반전한 여덟 건은 두 조건이 모두 회복했다. 두 부호를 동시에 뒤집은 경우에는 요약값만 준 조건의 2/8건에서 궤적을 준 조건의 7/8건으로 늘었다. 각도 offset은 3/8건에서 6/8건으로 늘었다. 반면 새 행동에 도달한 횟수는 같은 paired 비교에서 Opus가 9/16건과 11/16건이었고, 다른 모델까지 보면 궤적을 주었을 때 일관된 개선은 없었다. 고장 전후에는 같은 명령에 대한 반응이 어떻게 달라졌는지 비교할 자료가 있다. 새 행동에서는 이전 기록이 보여 주는 동작 자체가 원래의 전진 보행이다. 추가로 seed 1과 2에서 독립 학습한 policy 16개에 같은 online protocol을 적용한 결과도 있다. 궤적을 받은 Opus는 고장 64건 중 59건을 중앙값 50초에 회복했고 새 행동 32건 중 22건에서 목표에 도달했다. [부록 E–F와 표 7](https://arxiv.org/pdf/2612.14417v1#page=18) · [표 3](https://arxiv.org/pdf/2612.14417v1#page=8)

Offline Edit에서는 편집 중 쓸 수 있는 test episode를 64개로 고정하고, 제출된 최종 actor를 새로운 episode 100개에서 평가했다. 이때 고장 회복의 기준은 평균 return이 고장 전 값의 90% 이상인지다. Opus는 이 조건에서 고장 32건 중 31건을 해결했다. 이 held-out 평가는 초기 상태가 달라져도 최종 mapping이 잘 작동하는지를 묻는다. 앞서 본 online 점수에는 진단하고 후보를 시험한 동안에 잃은 성능까지 들어간다. [부록 A.4–A.5](https://arxiv.org/pdf/2612.14417v1#page=13) · [표 5](https://arxiv.org/pdf/2612.14417v1#page=16)

## 추가 분석

다른 제어기로 가져갈 만한 설계는 사건 전후의 궤적을 그때 구동 중이던 policy와 함께 보존하는 것이다. 그래야 어느 명령에서 반응이 달라졌는지 대조하고 실제로 다음 후보를 적용하기 전에 고장 설명 하나를 시험해 볼 수 있다. [§4.3.3과 표 3](https://arxiv.org/pdf/2612.14417v1#page=8)

**한계(저자).** 실험은 simulation 보행에 한정됐고 일부 상태와 reward를 실물에서 얻으려면 추정기나 외부 tracking 장치가 필요하다. 센서 정보 자체가 사라지거나 몸체의 dynamics가 크게 바뀌는 조건에서는 fine-tuning이 직접 편집에 버금가거나 앞서는 사례도 관찰됐다. [§5](https://arxiv.org/pdf/2612.14417v1#page=9) · [부록 D.3](https://arxiv.org/pdf/2612.14417v1#page=17)

### 관련 논문

- [자전거 제어에서 언어 모델의 직접 명령과 생성한 코드가 달랐던 이유](/paper/p/2612.06920/)
- [BodyHarness가 휴머노이드의 움직임을 미리 보고 수정하는 과정](/paper/p/2612.16041/)
- [WorldEdit이 수정할 정책 가중치를 검증하는 방법](/paper/p/2612.21440/)
