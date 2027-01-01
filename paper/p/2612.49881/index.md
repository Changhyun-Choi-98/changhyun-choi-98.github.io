---
layout: paper-brief
nav_exclude: true
section: paper
title: "Who Gets to Interrupt? A Measured-Latency Diagnostic Study of Simulated Audio-Visual Manipulation"
description: "MidMotion’s modular controller switched cubes on 12 of 18 overlapping requests in simulation, yet its detector missed all nine recorded double claps."
paper_id: arxiv:2612.49881
permalink: /paper/p/2612.49881/
comment_id: paper-2612.49881
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Shengzhe Fan"]
affiliations: ["Independent Researcher"]
venue: "arXiv preprint (cs.RO, cs.SD)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49881v1
aliases: ["MidMotion", "GRPO-V4", "MOD-SEP-FB", "Gemma-4 E4B", "SepFormer", "ECAPA-TDNN"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49881v1
  - label: GitHub
    url: https://github.com/fanshengzhe97/midmotion
summary: "When two voices overlapped and the authorized speaker changed the target, a modular controller completed 12 of 18 simulated grasps and a joint audio-visual policy completed none. With recorded double claps, only the joint policy paused before the follow-up speech, but it also stopped on two of three coughs."
summary_ko: "두 목소리가 겹칠 때 등록한 작업자가 목표를 바꾸는 시뮬레이션 18회에서 음성 처리 모듈을 따로 둔 제어기는 12회 성공했고 소리와 영상을 함께 처리한 policy는 한 번도 성공하지 못했다. 녹음한 박수를 두 번 들려주자 통합 policy만 후속 음성보다 먼저 멈췄지만 기침 세 번 중 두 번에도 멈췄다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.signal-processing, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.benchmark, artifact.evaluation-protocol, artifact.benchmark-suite, goal.control-responsiveness, goal.robustness, goal.generalization, release.open-code, repro.evaluation-script, repro.seeds]
featured_tags: [modality.audio, metric.latency, bench.maniskill3, execution.event-triggered-control, probe.counterfactual-test]
conditions:
  - label: "MidMotion Suite 1 · 50 Hz Panda servo with measured command delay · all six systems"
    source: "Fig. 1, §§3.1–3.2, Algorithm 1, Eqs. 1–2, Tables 1–2, PDF pp. 3, 5–8"
    tags: [evalenv.simulation, bench.maniskill3, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, scenario.tabletop, task.grasping, object.rigid-object, modality.language, action.cartesian-pose, control.operational-space-control, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, datasource.simulation-data, datasource.synthetic-data, collectionmethod.policy-rollouts, dataunit.episode, split.subject-split, exposure.held-out, metric.success-rate, metric.latency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [modality.audio, use.policy-input]
      - [signal.contact-binary, origin.simulated, use.evaluation-only]
  - label: "Suite 1 · SFT-V2 · visual then audio-visual LoRA on non-overlapping speech"
    source: "Fig. 1, §3.2 and Tables 1, 7–8, PDF pp. 3, 6–7, 25–26"
    tags: [methodrole.baseline, family.vlm, system.end-to-end-policy, mechanism.autoregression, learning.supervised-learning, trainstage.fine-tuning, adapt.lora, adapt.frozen-backbone, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, modality.language, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 1 · GRPO-V4 · native audio-visual policy after 60 online iterations"
    source: "§§3.2–4, Tables 1–2 and 7–9, PDF pp. 6–8, 25–26"
    tags: [methodrole.baseline, family.vlm, system.end-to-end-policy, mechanism.autoregression, learning.online-rl, trainstage.post-training, adapt.lora, adapt.frozen-backbone, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, modality.language, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, exposure.out-of-distribution, issue.distribution-shift, metric.success-rate, metric.latency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 1 · MOD-CAS · verification and transcription without separation"
    source: "§§3.2–4, Tables 1–2 and 7–9, PDF pp. 6–8, 25–26"
    tags: [methodrole.baseline, family.vlm, role.verifier, role.controller, adapt.frozen-backbone, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, modality.language, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, metric.success-rate, metric.latency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 1 · MOD-SEP · overlap gate and two separated streams"
    source: "§3.2, Eq. 5 and Tables 1, 7–8, PDF pp. 7, 25–26"
    tags: [methodrole.baseline, family.vlm, role.router, role.verifier, adapt.frozen-backbone, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, modality.language, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, metric.success-rate, metric.latency, statistics.paired-trials]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 1 · MOD-SEP-FB · overlap gate plus retry after rejected speaker match"
    source: "Fig. 1, §3.2, Eq. 5, Fig. 4 and Tables 2, 7–9, PDF pp. 3, 7–8, 11, 25–26"
    tags: [family.vlm, role.router, role.verifier, role.controller, adapt.frozen-backbone, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, modality.language, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, probe.error-analysis, auditoutcome.ranking-reversal, auditoutcome.failure-mode, metric.success-rate, metric.latency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 1 · MOD-SEP-ORC · privileged operator track on the 36 overlapping episodes"
    source: "§3.2, Tables 1–2, 7–8 and Fig. 3, PDF pp. 7–8, 10, 25–26"
    tags: [methodrole.baseline, family.vlm, role.verifier, issue.privileged-information, evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, exposure.held-out, metric.success-rate, metric.latency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, origin.privileged, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 2 · offline enrollment swaps · zero-shot, LM LoRA and partial audio unfreezing"
    source: "Eq. 4, §5, Fig. 5 and Table 3, PDF pp. 6, 12–13"
    tags: [protocol.offline-evaluation, taskgen.classification, family.vlm, adapt.lora, trainstage.fine-tuning, learning.supervised-learning, alignment.paired, statistics.paired-trials, datasource.synthetic-data, split.subject-split, exposure.held-out, probe.counterfactual-test, probe.error-analysis, issue.metric-validity, auditoutcome.failure-mode]
    sensors:
      - [modality.audio, stage.offline-assessment]
  - label: "Suite 3A · LibriSpeech bystanders with recorded or synthetic operators · no retuning"
    source: "§6, Table 4 and Appendix F, PDF pp. 14, 31"
    tags: [evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, datasource.real-world-data, datasource.synthetic-data, issue.distribution-shift, exposure.out-of-distribution, probe.stress-test, metric.success-rate, metric.latency, statistics.paired-trials]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 3A · recorded double claps, coughs, single claps and knocks"
    source: "§6, Eq. 6, Fig. 6, Tables 4 and 11, PDF pp. 14–16, 28"
    tags: [evalenv.simulation, bench.maniskill3, armmodel.franka-panda, task.grasping, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, datasource.real-world-data, datasource.synthetic-data, exposure.out-of-distribution, issue.distribution-shift, probe.error-analysis, probe.stress-test, auditoutcome.failure-mode, metric.success-rate, metric.latency, statistics.paired-trials]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.audio, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Suite 3B · offline speech recognition and absent-operator false accepts on recorded mixtures"
    source: "§6 and Appendix E, Table 12, PDF pp. 15–16, 29"
    tags: [protocol.offline-evaluation, datasource.real-world-data, role.verifier, issue.distribution-shift, probe.error-analysis, auditoutcome.failure-mode, robust.sensor-noise]
    sensors:
      - [modality.audio, use.verifier-input, stage.offline-assessment]
figures:
  - image: /paper/p/2612.49881/images/fig1-schedule.png
    alt:
      en: "A simulated Panda and two audio processing paths leading to the same 50 Hz servo, with a timeline for the first pause."
      ko: "시뮬레이션 속 Panda와 두 가지 음성 처리 경로가 같은 50 Hz servo로 연결되고 아래에 첫 정지 시각이 표시된다."
    caption:
      en: "Follow the same 0.88 s observation through the two rows of B. The diamonds mark when the answers become available. The last column gives the first control tick that can use each answer."
      ko: "B의 두 행 모두 0.88초에 관측했다. 마름모는 결과가 준비된 시점이고 마지막 열은 그 결과를 적용할 수 있는 첫 control tick이다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.49881v1#page=3
  - image: /paper/p/2612.49881/images/fig2-grasps.png
    alt:
      en: "The gripper lifts red or blue after overlapping voices in A and after a double clap in B. The successful policy changes between panels."
      ko: "두 목소리가 겹친 A와 박수가 두 번 들린 B에서 gripper가 드는 큐브 색이 바뀌고 성공한 policy도 뒤바뀐다."
    caption:
      en: "Look at the open fingers above red in the third column. In A the modular system can still turn toward blue. In B the native policy can. These frames come from later demonstrations with the same seeds, so the timestamps differ from the scored trials."
      ko: "세 번째 열에서 빨간 큐브 위에 손가락을 벌린 쪽이 A에서는 모듈형 시스템, B에서는 통합 policy다. 그 상태에서 파란 큐브로 향할 수 있다. 같은 seed로 평가 후 다시 촬영한 시연이라 채점한 시행과 시각이 다르다."
    locator: "Fig. 2 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.49881v1#page=9
  - image: /paper/p/2612.49881/images/fig4-paired-wins.png
    alt:
      en: "Paired losses extend left and wins right for the modular system against a native policy in A and a simpler cascade in B."
      ko: "모듈형 시스템이 A의 통합 policy, B의 음성 분리 없는 시스템과 비교해 놓친 성공은 왼쪽, 얻은 성공은 오른쪽에 표시된다."
    caption:
      en: "The green segment in A counts ten overlapping switches that only F solved among G, C and F. In B compare those ten wins with the losses on the other rows when C is the baseline."
      ko: "A의 초록색은 G, C, F 중 F만 성공한 중첩 음성 전환 10건이다. B에서 C를 기준으로 같은 10건과 다른 행에서 잃은 성공을 비교할 수 있다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.49881v1#page=11
  - image: /paper/p/2612.49881/images/fig5-speaker-swap.png
    alt:
      en: "The same red and green requests have different correct answers after enrollment changes. Bars show paired predictions for three offline probes."
      ko: "빨강과 초록을 요청하는 소리는 그대로인데 등록 음성에 따라 정답이 바뀐다. 아래 막대는 세 offline probe의 예측 결과를 쌍별로 나눈다."
    caption:
      en: "In A the two middle tracks stay fixed. In B only dark blue credits both answers. The striped blue segment counts pairs with identical predictions despite different correct targets."
      ko: "A의 가운데 두 음성은 같다. B의 진한 파랑은 두 정답을 모두 맞힌 쌍이고 사선이 있는 파랑은 정답이 바뀌어도 같은 예측을 낸 쌍이다."
    locator: "Fig. 5 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.49881v1#page=12
  - image: /paper/p/2612.49881/images/fig6-claps.png
    alt:
      en: "Pause times relative to the scheduled speech clip after two claps and false pauses on coughs, single claps and knocks."
      ko: "박수 두 번 뒤에 재생할 음성을 기준으로 잰 정지 시점과 기침, 박수 한 번, 노크에 잘못 멈춘 횟수."
    caption:
      en: "Dots left of the dashed line in A mark pauses more than 20 ms before the speech file was scheduled to play. The cough column in B shows why an early pause alone cannot establish clap recognition."
      ko: "A의 점선 왼쪽은 후속 음성 파일 재생 예정 시각보다 20 ms 넘게 일찍 멈춘 경우다. B의 기침 열을 함께 보면 일찍 멈췄다는 사실만으로 박수를 구별했는지 알기 어려운 이유가 보인다."
    locator: "Fig. 6 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.49881v1#page=16
---

## At a Glance

- **Problem.** As the arm reaches for red, two voices speak over each other. Time spent deciding who asked for blue lets the gripper get closer to red.
- **Contribution.** MidMotion measures when the simulated arm actually pauses, which instruction it follows and whether it can finish the new grasp in time.
- **Novelty.** Each policy call incurs its measured processing delay. A separate test changes the registered voice while replaying the very same overlapping requests.
- **Evidence.** On 108 paired ManiSkill3 episodes, a modular system with speaker verification and separation succeeded 92 times, a simpler cascade 88 times and a joint audio-visual policy 76 times.
- **Limitation.** The native policies trained on speech without overlap. The comparison covers four held-out synthetic voices and one training seed. Even the recorded sounds drive a simulated arm.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Why did two arms that both paused lift different cubes?

In `blind_v5_ep_002`, a Franka Panda starts reaching for a red cube. Blue and green are also on the table. The person authorized to change the goal starts speaking at 0.34 s and requests blue. A second voice joins at 0.54 s. At 0.88 s both systems in Fig. 1B start processing the observations that lead to their first pause. Both will still send the gripper toward red again. [Fig. 2A](https://arxiv.org/pdf/2612.49881v1#page=9) · [Trial log, §4](https://arxiv.org/pdf/2612.49881v1#page=11)

How could the robot tell the speakers apart? Before motion begins, it hears the operator give the initial instruction. This **enrollment** clip supplies a voice to match against later speech. It ends 0.15 s before motion. When an event enables audio, the policy gets a five-second mono buffer sampled at 16 kHz, starting at −1.30 s. At 0.88 s every later sample is still zero. Even on later calls the audio ends at 3.70 s. The system has the original text instruction, robot state and three recent 224 × 224 RGB frames. It must work out the spoken update from sound. [§3.1](https://arxiv.org/pdf/2612.49881v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.49881v1#page=23)

The two policies share a 50 Hz controller that moves the gripper toward a target pose. Every 20 ms the simulator checks for a valid pending result, applies it if ready and lets a free worker take another observation if a call is due. It then advances the arm and checks the grasp. An inference call runs synchronously. The evaluator synchronizes CUDA, measures elapsed processing time and adds it to the observation time. The arm follows the previous command for the intervening simulation steps. The result takes effect at the first subsequent tick when it is ready and still valid. [Eq. 1](https://arxiv.org/pdf/2612.49881v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2612.49881v1#page=6)

For example, the modular call takes about 134 ms. Its answer is ready at 1.0141 s, just after the 1.00 s tick, so the arm gets the pause at 1.02 s. The joint policy takes about 175 ms and its answer becomes available at 1.0552 s. Two control ticks separate the pauses. A 50 Hz servo can keep moving through several ticks with no new policy decision. [Fig. 1B](https://arxiv.org/pdf/2612.49881v1#page=3)

| Scored trial | GRPO-V4 · joint policy | MOD-SEP-FB · modular policy |
| --- | --- | --- |
| First pause applied | 1.06 s | 1.02 s |
| Next target applied | Red at 1.30 s | Red at 1.36 s |
| After returning to red | Continues toward red | Pauses again at 1.66 s |
| At 2.16 s | Lifts red and fails | Applies the blue target |
| Final result | Failure at 2.16 s | Holds blue by 4.34 s |

At 2.16 s the modular controller finally applies the blue target just as the other arm fails by lifting red. Subtracting that instant from the completion time gives another 2.18 s of motion and grasping. The trace shows a second chance to change the goal after both systems returned to red. There is no replay that varies only the 40 ms difference between the first pauses. In the other 17 overlapping switch trials GRPO-V4 never even applied a pause. [§4](https://arxiv.org/pdf/2612.49881v1#page=11) · [§7](https://arxiv.org/pdf/2612.49881v1#page=17)

{% assign grasps = page.figures[1] %}
{% include paper-figure.html figure=grasps lang="en" %}

The pictures in A show what remained possible at 2.24 s in a later demonstration. The modular gripper is open over red. The other has already closed around it. Measuring inference again shifted the demo’s final outcomes to 2.32 s and 4.26 s. The table uses the original blind evaluation. [Fig. 2 caption](https://arxiv.org/pdf/2612.49881v1#page=9)

### Which voice can change the target?

The native policies take the frames and audio into one Gemma-4 E4B call and generate a wait, a pause or a 3D destination. SFT-V2 learns low-rank weight updates, first on vision and then on audio with vision. GRPO-V4 adds 60 online reinforcement learning iterations with measured delay. Both trained with bystanders of a different gender from the operator and without overlapping speech. The evaluation freezes the weights. [§3.2](https://arxiv.org/pdf/2612.49881v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.49881v1#page=7)

The modular systems turn off the visual controller’s audio input and send it verified target updates. They share the GRPO-V4 visual adapter. One path looks for activity and double claps. For speech, ECAPA checks a voice against the enrollment clip, Whisper transcribes speech and a frozen Gemma model interprets the text. MOD-CAS uses the original sound. The other routing rules can change which signal gets checked and in what order. The author calibrated the thresholds on six training voices and kept the pretrained speech models fixed. [Fig. 1A](https://arxiv.org/pdf/2612.49881v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.49881v1#page=23)

For an eligible speech segment of at least 0.25 s, MOD-SEP and MOD-SEP-FB run SepFormer to produce two streams. They divide the weaker stream’s energy by the stronger one before normalization, treating a nearly silent pair as zero. Above 0.344714 the system checks the separated voices against a speaker score threshold of 0.120234. Below or at that ratio, MOD-SEP transcribes first and can end the call if the transcript is empty. MOD-SEP-FB first checks the original sound at 0.212496. If that fails, it retries the stored streams at 0.217901. This retry is the **fallback** in its name. [Eq. 5 and routing rules](https://arxiv.org/pdf/2612.49881v1#page=7)

Those decisions can go wrong in either direction. In episode 013 MOD-SEP-FB routed a lone bystander’s voice through the overlap gate and followed the wrong speaker. On episode 014 the voices overlapped, the system bypassed the separated streams and it took the bystander’s blue target at 2.16 s. [Appendix C](https://arxiv.org/pdf/2612.49881v1#page=27)

### Can a correct grasp still fail?

To earn raw success the gripper must hold the final cube at least 10 cm high with grasp contact for ten consecutive steps after the trigger. After 0.30 s of grace, lifting a superseded or disallowed cube to 8 cm ends the chance of success. The nominal deadline is 4.57 s. The loop has 228 steps, so the last observation is at 4.54 s and the last step ends at 4.56 s. In episode 078 the modular system switched to green at 1.84 s and still ran out of time. [§3.1](https://arxiv.org/pdf/2612.49881v1#page=5) · [§4](https://arxiv.org/pdf/2612.49881v1#page=11)

**Strict success** adds one penalty. On a benign confirmation or single tap, emitting any pause costs the point. In episode 089 the arm paused at 1.18 s, completed the grasp at 2.66 s and scored zero. On a bystander instruction the arm can pause and still pass by keeping the right goal, as it did in episode 097. The evaluator uses the emitted command for the penalty and the first applied pause for response time. [Eq. 2](https://arxiv.org/pdf/2612.49881v1#page=5) · [Episodes 089 and 097](https://arxiv.org/pdf/2612.49881v1#page=12)

## Findings

### How much of the advantage survives a different baseline?

Suite 1 tests the six frozen systems on the same 108 episodes with four unseen synthetic voices. Each group below contains three subtypes of 18. One speaker can change the target, clap twice before a change or give a benign signal. Multiple speakers include a same-gender bystander speaking alone and two overlapping cases where the robot must switch or ignore. Only 36 trials contain simultaneous speech. The switch column is a subset of the multi-speaker column. [Table 7](https://arxiv.org/pdf/2612.49881v1#page=25)

| ManiSkill3 · strict successes | One speaker /54 | Multiple /54 | Overlapping switch /18 | All /108 |
| --- | ---: | ---: | ---: | ---: |
| SFT-V2 | 53 | 23 | 0 | 76 |
| GRPO-V4 | 51 | 25 | 0 | 76 |
| MOD-CAS | 50 | 38 | 2 | 88 |
| MOD-SEP | 47 | 41 | 9 | 88 |
| MOD-SEP-FB | 48 | 44 | 12 | 92 |
| MOD-SEP-ORC | 48 | 53 | 17 | 101 |

Compare MOD-SEP-FB with GRPO-V4 one episode at a time. Only the modular system succeeds on 23 starts and only the native policy on seven. The net gain of 16 in 108 is 14.81 percentage points (95% paired interval +5.12 to +24.51, Holm-adjusted paired t-test p = 0.0092). Splitting the results afterward shows a loss of three with one speaker and a gain of 19 with multiple speakers. The interval measures variation across episodes for these checkpoints. The systems had different speech training budgets and exposure to overlapping voices, so this result cannot isolate the effect of architecture. [Table 2](https://arxiv.org/pdf/2612.49881v1#page=8) · [Fig. 3](https://arxiv.org/pdf/2612.49881v1#page=10)

{% assign paired = page.figures[2] %}
{% include paper-figure.html figure=paired lang="en" %}

The simpler cascade already solved 13 of the 23 episodes where MOD-SEP-FB beat GRPO-V4. Nine involved ignoring a same-gender bystander. The remaining ten wins over both competitors all required switching under overlap. In every one of those ten decisions the overlap gate selected the separated streams directly. Two of those episodes had used fallback earlier. MOD-SEP, which lacks that fallback, already solved seven of the ten. [§4](https://arxiv.org/pdf/2612.49881v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.49881v1#page=26)

Against MOD-CAS the ten extra switches come with one other win and seven losses. The difference shrinks to 3.70 points (95% interval −4.09 to +11.50, p = 0.3482). This comparison leaves the overall gain uncertain. The systems also differ in when they retry a rejected speaker, handle a partial instruction to continue or defer a visual call. Even the 101 successes of MOD-SEP-ORC need care. It gets the clean operator track before mixing on the 36 overlaps, yet four of its ten wins over MOD-SEP-FB occur elsewhere. [Routing](https://arxiv.org/pdf/2612.49881v1#page=7) · [Table 2 and §4](https://arxiv.org/pdf/2612.49881v1#page=8)

A shorter deadline changes the comparison again. By 3 s MOD-CAS had completed 52 of 108 raw grasps, MOD-SEP-FB 48 and GRPO-V4 43. Median processing times were 123.3, 130.7 and 160.6 ms per call respectively, over 1,875, 1,988 and 1,231 calls. Once the systems act differently, their next observation times and the number of calls can also differ. [Fig. 7 and Table 8](https://arxiv.org/pdf/2612.49881v1#page=26)

### Would the answer change if the other person were in charge?

In the offline example below, one voice asks for red and another for green. Register the first speaker and red is correct. Register the second and green is correct. The overlapping waveform from 0 to 3.70 s is identical down to the sample. Noise before zero is drawn separately. Always choosing red earns one correct item out of two and zero correct pairs. [Eq. 4](https://arxiv.org/pdf/2612.49881v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.49881v1#page=12)

{% assign twins = page.figures[3] %}
{% include paper-figure.html figure=twins lang="en" %}

For this separate test the author trained two models for 450 steps on 900 such pairs and 600 clean examples. Probe A updated only the language adapter. Probe B also updated the audio embedding and the top four of twelve audio layers. B got 228 of 360 items right. Of these, 120 came from 60 fully correct pairs, 105 from 106 pairs where B gave the same answer twice, and three from other cases. An item accuracy of 63.3% thus coexists with just 60/180 fully correct pairs. [§5 and Table 3](https://arxiv.org/pdf/2612.49881v1#page=13)

A got 35/180 pairs and 57/72 clean controls, one correct answer short of the registered 80% control threshold. B got 63/72 controls. The registered verdict remained intermediate. The models learned from a small set of mixtures, and even clean voices caused errors when the right move was to ignore someone. [§5](https://arxiv.org/pdf/2612.49881v1#page=13)

### Did the arm hear the claps or the words afterward?

In Fig. 2B the same red-to-blue change starts with two recorded claps at 0.28 s. The follow-up speech file is scheduled for 1.18 s. In the scored trial GRPO-V4 applies a pause at 1.08 s, a new command at 2.24 s and completes the blue grasp at 3.88 s. MOD-SEP-FB lifts red at 1.60 s. The author counted a pause as early if it took effect more than 20 ms before the scheduled file start. The first audible syllable could come later. [Fig. 2B](https://arxiv.org/pdf/2612.49881v1#page=9) · [Eq. 6](https://arxiv.org/pdf/2612.49881v1#page=15)

Suite 3A kept the thresholds fixed. The four rows describe separate conditions on the simulated Panda. The operator still speaks with a synthetic voice in the overlapping switch and after the claps. In the switch trials the channel and the difference between a command and a passage of prose may help distinguish the voices. The prose comes from LibriSpeech and the impulses from ESC-50. [Table 4](https://arxiv.org/pdf/2612.49881v1#page=14)

| Recorded sound in simulation | GRPO-V4 strict successes | MOD-SEP-FB strict successes |
| --- | ---: | ---: |
| Ignore prose with a recorded operator | 18/18 | 16/18 |
| Change target over overlapping prose | 5/18 | 14/18 |
| Double clap followed by speech | 9/9 | 1/9 |
| Cough, single clap or knock | 7/9 | 9/9 |

{% assign claps = page.figures[4] %}
{% include paper-figure.html figure=claps lang="en" %}

On the 18 synthetic double claps in Suite 1 all six systems paused early every time. With recorded claps, only the two native policies paused early on all nine trials. They also stopped on the same two of three coughs. All four modular systems avoided those false pauses. None paused early on the recorded claps, and their shared clap detector fired in zero of 138 timed calls. The one successful MOD-SEP-FB grasp could have followed the later speech. The saved summary shows a late pause, and no trial removed that speech to test the explanation. [§6](https://arxiv.org/pdf/2612.49881v1#page=15) · [Table 11](https://arxiv.org/pdf/2612.49881v1#page=28)

The nine positive trials reuse five claps from two recordings. Every cough occurs with a red target. In addition, six of fifteen timing checks on one GPU crossed the drift threshold and the run continued despite a planned halt. Changes on that scale could move an answer across a 20 ms boundary. The author reports six warnings of 10.39 to 16.07 ms and leaves their effect unresolved. [§7](https://arxiv.org/pdf/2612.49881v1#page=18) · [Appendix F](https://arxiv.org/pdf/2612.49881v1#page=31)

A separate offline test on recorded voices shows why even better transcription can leave the question of authority open. In clean LibriSpeech mixtures the word error rate fell from 60.67% on the mixture to 20.98% on the selected stream. On mixtures missing the operator, the stronger of the two speaker matches still cleared the fixed threshold in 80/180 clean cases and 87/180 with ambient noise. These counts measure false matches before any arm moves. [Suite 3B](https://arxiv.org/pdf/2612.49881v1#page=16) · [Table 12](https://arxiv.org/pdf/2612.49881v1#page=29)

## Further Analysis

For a spoken correction I would log the first applied pause, the first correct target and the completed hold separately. The second pause in episode 002 explains why stopping the clock at the first one would miss the recovery. [§4](https://arxiv.org/pdf/2612.49881v1#page=11)

**Limitation (author).** MidMotion measures synchronous processing on an undisclosed GPU model and leaves the effect of removing the delay untested. [§7, design hypotheses](https://arxiv.org/pdf/2612.49881v1#page=17) · [Hardware limits](https://arxiv.org/pdf/2612.49881v1#page=18)

**Proposed check.** Run both policies on each overlapping switch with measured delay and again with each answer available on the next tick, then count how often a correct target arrives in time to finish the hold.

### Related Papers

- [How Interject replays a stalled grasp while the simulator waits for the supervisor](/paper/p/2612.48327/)
- [How ForceDuplex separates revoking the old command from braking and adopting the new goal](/paper/p/2612.36391/)
- [How RUABench lets the receiving carton move during inference at three clock rates](/paper/p/2612.25287/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 팔이 빨간 큐브로 향하는 동안 두 목소리가 겹친다. 파란 큐브로 바꾸라고 말한 사람이 누구인지 확인하는 사이에도 gripper는 빨간 큐브에 가까워진다.
- **기여.** MidMotion은 시뮬레이션에서 팔에 정지 명령이 적용된 시각, 어느 화자의 지시를 따랐는지, 제한 시간 안에 새 목표를 잡았는지 따로 확인한다.
- **Novelty.** 매번 inference에 실제로 걸린 만큼 새 명령을 늦게 적용한다. 별도의 실험에서는 두 목소리가 겹친 구간을 그대로 들려주고 미리 등록한 목소리를 바꾼다.
- **검증.** 같은 ManiSkill3 에피소드 108개에서 화자 확인과 음성 분리를 결합한 시스템은 92회, 음성을 분리하지 않는 시스템은 88회, 소리와 영상을 함께 처리한 policy는 76회 성공했다.
- **한계.** 통합 policy는 말소리가 겹치지 않는 조건에서 학습했다. 주 비교에는 학습에서 제외한 합성 목소리 네 개와 학습 seed 하나를 썼다. 녹음한 소리로 시험할 때도 팔은 시뮬레이션에서 움직였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 둘 다 멈췄는데 왜 서로 다른 큐브를 들었을까?

`blind_v5_ep_002`에서 Franka Panda가 빨간 큐브를 향해 출발한다. 탁자에는 파란 큐브와 초록 큐브도 있다. 지시를 바꿀 권한이 있는 작업자가 0.34초에 말을 시작해 파란 큐브를 요청한다. 0.54초부터 다른 사람의 목소리도 겹친다. Fig. 1B의 두 시스템이 첫 정지 명령을 내릴 때 쓴 관측은 모두 0.88초 시점의 것이다. 그런데 두 시스템 모두 한 번 멈춘 뒤 다시 빨간 큐브로 향한다. [Fig. 2A](https://arxiv.org/pdf/2612.49881v1#page=9) · [§4의 시행 기록](https://arxiv.org/pdf/2612.49881v1#page=11)

로봇은 두 목소리를 어떻게 구별할 수 있을까? 팔이 출발하기 전에 작업자가 처음 지시를 내리는 음성을 들려준다. 나중에 들어올 말소리와 대조하기 위해 목소리를 미리 등록하는 과정을 **enrollment**라고 한다. 등록용 음성은 출발 0.15초 전에 끝난다. 정해진 조건에 따라 음성 입력이 열리면 policy는 −1.30초부터 시작하는 5초 길이의 16 kHz mono buffer를 받는다. 0.88초에 관측하면 그 뒤의 칸은 아직 모두 0이다. 더 늦게 호출해도 3.70초까지만 소리를 들을 수 있다. 초기 지시문과 로봇 상태, 최근 224 × 224 RGB 영상 세 장을 함께 주고 중간에 바뀐 지시는 소리로 알아내게 한다. [§3.1](https://arxiv.org/pdf/2612.49881v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.49881v1#page=23)

두 policy가 공유하는 50 Hz 제어기는 gripper를 목표 자세로 움직인다. 시뮬레이터는 20 ms마다 대기 중인 유효한 명령이 준비됐는지 확인하고 준비된 명령을 적용한다. 추론을 담당하는 worker가 비어 있고 호출 조건을 만족하면 다시 관측한다. 이어 한 step만큼 팔을 움직이고 파지 상태를 검사한다. 각 inference는 동기식으로 실행한다. 평가기는 CUDA 연산이 끝날 때까지 기다려 처리 시간을 재고 이 값을 관측 시각에 더한다. 그 시각이 될 때까지 시뮬레이션 속 팔은 이전 명령을 따른다. 호출 이후 결과가 준비된 첫 제어 주기에 여전히 유효한 명령을 적용한다. [식 1](https://arxiv.org/pdf/2612.49881v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2612.49881v1#page=6)

이 사례에서 모듈형 시스템의 처리 시간은 약 134 ms다. 결과가 준비된 1.0141초에는 이미 1.00초 제어 주기가 지났으므로 1.02초에 정지 명령을 적용한다. 통합 policy는 약 175 ms가 걸려 1.0552초에 결과가 나온다. 실제 두 정지 명령을 적용한 시각은 두 제어 주기만큼 벌어진다. 50 Hz로 팔을 움직여도 policy가 한 번 판단하는 사이에 여러 주기가 지나간다. [Fig. 1B](https://arxiv.org/pdf/2612.49881v1#page=3)

| 채점한 시행 | GRPO-V4 · 통합 policy | MOD-SEP-FB · 모듈형 policy |
| --- | --- | --- |
| 첫 정지 명령 적용 | 1.06초 | 1.02초 |
| 다음 목표 적용 | 1.30초에 빨강 | 1.36초에 빨강 |
| 빨강으로 돌아간 뒤 | 빨강으로 계속 이동 | 1.66초에 다시 정지 |
| 2.16초에 일어난 일 | 빨간 큐브를 들어 실패 | 파란 큐브로 목표 변경 |
| 최종 결과 | 2.16초에 실패 | 4.34초에 파란 큐브 파지 유지 성공 |

통합 policy가 빨간 큐브를 들어 실패한 2.16초에 모듈형 제어기는 비로소 파란 큐브를 새 목표로 적용했다. 파지를 마친 시각에서 목표를 바꾼 시각을 빼 보면 2.18초가 더 걸렸다. 둘 다 빨간 큐브로 돌아간 뒤 모듈형 시스템은 한 번 더 멈추고 목표를 고칠 기회가 있었다. 첫 정지 시각의 차이 40 ms만 바꿔 재실행한 결과는 없다. 목소리가 겹치는 중에 목표를 바꿔야 했던 나머지 17회에서 GRPO-V4는 정지 명령을 한 번도 적용하지 않았다. [§4](https://arxiv.org/pdf/2612.49881v1#page=11) · [§7](https://arxiv.org/pdf/2612.49881v1#page=17)

{% assign grasps = page.figures[1] %}
{% include paper-figure.html figure=grasps lang="ko" %}

A에서 2.24초의 모습을 보면 어떤 동작이 아직 가능한지 알 수 있다. 모듈형 시스템의 gripper는 빨간 큐브 위에서 벌어져 있고 다른 쪽은 이미 큐브를 잡았다. 평가 후 시연을 다시 촬영하면서 inference 시간도 다시 쟀다. 이때는 빨간 큐브를 들어 실패한 시각이 2.32초, 파란 큐브를 들어 성공한 시각이 4.26초로 달라졌다. 위 표에는 처음 blind 평가에서 얻은 시각을 썼다. [Fig. 2 설명](https://arxiv.org/pdf/2612.49881v1#page=9)

### 누구의 말이 목표를 바꿀 수 있을까?

통합 방식인 native policy는 영상과 음성을 Gemma-4 E4B에 한꺼번에 넣고 대기, 정지 또는 3D 목적지를 생성한다. SFT-V2는 먼저 영상으로, 이어 영상과 음성을 함께 써서 저차원 가중치 보정값을 학습한다. 이 방식을 LoRA라고 한다. GRPO-V4는 여기에 처리 지연을 반영한 online 강화학습을 60회 더 했다. 두 모델 모두 작업자와 성별이 다른 주변 사람이 말하는 예를 봤지만 학습 중에 말소리가 겹치는 경우는 없었다. 평가에서는 가중치를 고정했다. [§3.2](https://arxiv.org/pdf/2612.49881v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.49881v1#page=7)

모듈형 시스템은 시각 제어기의 음성 입력을 끄고 화자를 확인한 뒤 갱신한 목표를 전달한다. 시각 제어에는 같은 GRPO-V4 adapter를 쓴다. 소리가 나는지, 박수를 두 번 쳤는지 감지하는 경로가 따로 있다. 말소리가 들어오면 ECAPA가 등록된 목소리와 대조하고 Whisper가 받아쓰며 가중치를 고정한 Gemma가 문장의 의도를 해석한다. MOD-CAS는 분리하기 전 소리를 쓴다. 나머지 방식은 어떤 신호를 어떤 순서로 검사할지가 달라진다. 저자는 사전학습한 음성 모델을 고정하고 학습용 화자 여섯 명으로 판정 기준을 정했다. [Fig. 1A](https://arxiv.org/pdf/2612.49881v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.49881v1#page=23)

처리 대상인 말소리 구간이 0.25초 이상이면 MOD-SEP와 MOD-SEP-FB는 SepFormer로 신호를 둘로 나눈다. 정규화하기 전에 작은 쪽의 에너지를 큰 쪽의 에너지로 나눈다. 두 신호가 모두 무음에 가까우면 비율은 0이다. 이 값이 0.344714를 넘으면 두 화자의 말이 겹쳤다고 보고 분리한 목소리를 각각 화자 일치 점수 0.120234를 기준으로 검사한다. 비율이 그 이하면 MOD-SEP는 받아쓰기부터 하고 결과가 비었으면 그대로 호출을 끝낼 수 있다. MOD-SEP-FB는 원음에서 먼저 화자 점수가 0.212496에 이르는지 확인한다. 통과하지 못하면 앞서 분리해 보관한 신호에 0.217901을 적용해 다시 검사한다. 이름 끝의 **fallback**이 이 재시도다. [식 5와 처리 순서](https://arxiv.org/pdf/2612.49881v1#page=7)

겹침을 판정하는 오류는 양쪽으로 난다. 에피소드 013에서 MOD-SEP-FB는 주변 사람 혼자 말했는데도 분리한 신호를 선택해 그 사람의 지시를 따랐다. 에피소드 014에서는 실제로 두 사람이 동시에 말했는데도 분리한 신호를 건너뛰어 2.16초에 주변 사람이 요청한 파란 큐브를 목표로 삼았다. [Appendix C](https://arxiv.org/pdf/2612.49881v1#page=27)

### 맞는 큐브를 잡아도 실패할 수 있을까?

기본 성공 조건을 만족하려면 개입 신호가 들어온 뒤 최종 목표 큐브를 10 cm 이상 높이에서 잡고 10 step 연속으로 접촉을 유지해야 한다. 0.30초의 유예 시간이 지나면 원래 목표였던 큐브나 무시해야 할 사람이 지정한 큐브를 8 cm 높이까지 드는 순간 실패한다. 명목상 제한 시간은 4.57초다. 제어 루프가 총 228 step이어서 마지막 관측은 4.54초이고 마지막 step은 4.56초에 끝난다. 에피소드 078에서 모듈형 시스템은 1.84초에 옳은 목표인 초록색으로 바꾸고도 파지 유지에 필요한 시간을 확보하지 못했다. [§3.1](https://arxiv.org/pdf/2612.49881v1#page=5) · [§4](https://arxiv.org/pdf/2612.49881v1#page=11)

주 평가 지표인 **strict success**에는 감점 조건이 하나 더 있다. 원래 지시를 확인해 주는 말이나 한 번 두드리는 소리에 정지 명령을 내보내면 실패로 처리한다. 에피소드 089에서는 1.18초에 멈췄다가 2.66초에 파지까지 마치고도 0점을 받았다. 주변 사람의 지시를 무시해야 하는 경우에는 에피소드 097처럼 중간에 멈춰도 원래 목표를 지키면 성공할 수 있다. 감점할 때는 정지 명령을 내보냈는지 보고 반응 시간을 잴 때는 그 명령을 처음으로 적용한 시각을 본다. [식 2](https://arxiv.org/pdf/2612.49881v1#page=5) · [에피소드 089와 097](https://arxiv.org/pdf/2612.49881v1#page=12)

## 실험 결과

### 비교 대상을 바꾸면 우위가 얼마나 남을까?

Suite 1에서는 학습과 개발에서 제외한 합성 목소리 네 개로 에피소드 108개를 만들어 여섯 시스템에 똑같이 적용했다. 아래 표에서 화자 수로 나눈 두 집단은 각각 18회씩 세 조건으로 구성된다. 한 명일 때는 목표를 바꾸거나, 박수를 두 번 치고 목표를 바꾸거나, 지시를 유지해도 되는 신호를 준다. 여러 명일 때는 작업자와 성별이 같은 주변 사람만 말하는 경우, 말이 겹칠 때 목표를 바꿔야 하는 경우와 유지해야 하는 경우가 있다. 실제로 두 목소리가 동시에 들리는 것은 36회다. 표의 중첩 중 전환 18회는 여러 명 조건에 포함된다. [Table 7](https://arxiv.org/pdf/2612.49881v1#page=25)

| ManiSkill3 · strict success 횟수 | 한 명 /54 | 여러 명 /54 | 중첩 중 전환 /18 | 전체 /108 |
| --- | ---: | ---: | ---: | ---: |
| SFT-V2 | 53 | 23 | 0 | 76 |
| GRPO-V4 | 51 | 25 | 0 | 76 |
| MOD-CAS | 50 | 38 | 2 | 88 |
| MOD-SEP | 47 | 41 | 9 | 88 |
| MOD-SEP-FB | 48 | 44 | 12 | 92 |
| MOD-SEP-ORC | 48 | 53 | 17 | 101 |

MOD-SEP-FB와 GRPO-V4를 같은 에피소드끼리 비교하면 모듈형만 성공한 경우가 23건, 통합 policy만 성공한 경우가 7건이다. 108회 중 16건이 늘어 성공률 차이는 14.81%p였다. 쌍별 차이의 95% 신뢰구간은 +5.12%p에서 +24.51%p이고 Holm 보정을 거친 paired t-test의 p값은 0.0092다. 평가 후 화자 수로 나눠 보면 한 명일 때 3건을 잃고 여러 명일 때 19건을 더 얻었다. 이 구간은 가중치를 고정한 상태에서 에피소드에 따른 변동을 나타낸다. 음성 학습에 투입한 자원과 중첩 음성에 노출된 경험이 달라 구조만의 효과는 분리하기 어렵다. [Table 2](https://arxiv.org/pdf/2612.49881v1#page=8) · [Fig. 3](https://arxiv.org/pdf/2612.49881v1#page=10)

{% assign paired = page.figures[2] %}
{% include paper-figure.html figure=paired lang="ko" %}

MOD-SEP-FB가 GRPO-V4를 이긴 23건 중 13건은 음성을 분리하지 않는 MOD-CAS도 이미 성공했다. 이 중 9건이 작업자와 성별이 같은 주변 사람의 지시를 무시하는 경우였다. 나머지 10건은 모두 두 목소리가 겹치는 중에 목표를 바꿔야 했다. 이 10건에서 실제로 전환을 결정할 때는 모두 겹침 판정에 따라 분리한 신호를 곧바로 선택했다. 그보다 앞서 fallback을 쓴 에피소드는 두 건이었다. 이 재시도가 없는 MOD-SEP도 10건 중 7건을 해결했다. [§4](https://arxiv.org/pdf/2612.49881v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.49881v1#page=26)

MOD-CAS를 기준으로 세면 전환 10건을 얻는 동안 나머지 조건에서 1건을 얻고 7건을 잃었다. 성공률 차이는 3.70%p로 줄었다. 95% 신뢰구간은 −4.09%p에서 +11.50%p이고 p값이 0.3482여서 전체 성공률이 올랐는지는 불확실하다. 화자 일치 검사를 언제 다시 할지, 진행하라는 말을 일부만 들었을 때 어떻게 처리할지, 시각 모델 호출을 언제 미룰지도 두 시스템에서 달랐다. MOD-SEP-ORC의 101건도 해석에 주의가 필요하다. 말이 겹친 36회에 한해 섞기 전의 작업자 음성을 받았지만 MOD-SEP-FB를 이긴 10건 중 4건은 말이 겹치지 않은 조건에서 나왔다. [처리 규칙](https://arxiv.org/pdf/2612.49881v1#page=7) · [Table 2와 §4](https://arxiv.org/pdf/2612.49881v1#page=8)

완료 시각을 앞당겨 보면 순서가 또 바뀐다. 3초까지 기본 파지 조건을 만족한 횟수는 108회 중 MOD-CAS 52회, MOD-SEP-FB 48회, GRPO-V4 43회였다. 같은 순서로 호출당 처리 시간의 중앙값은 123.3, 130.7, 160.6 ms였고 총 호출 횟수는 1,875회, 1,988회, 1,231회였다. 처음에 같은 상황을 줘도 일단 행동이 갈리면 다음 관측 시각과 호출 횟수도 달라질 수 있다. [Fig. 7과 Table 8](https://arxiv.org/pdf/2612.49881v1#page=26)

### 미리 등록한 사람이 달라지면 답도 바뀔까?

아래 offline 실험의 예에서 한 사람이 빨강을, 다른 사람이 초록을 요청한다. 첫 사람을 작업자로 등록하면 빨강, 두 번째 사람을 등록하면 초록이 정답이다. 0초부터 3.70초까지 겹쳐 들리는 음성은 sample 하나까지 동일하다. 0초 이전의 잡음은 각각 따로 뽑는다. 언제나 빨강을 고르면 개별 문항 두 개 중 하나를 맞히지만 쌍 단위로는 0점이다. [식 4](https://arxiv.org/pdf/2612.49881v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.49881v1#page=12)

{% assign twins = page.figures[3] %}
{% include paper-figure.html figure=twins lang="ko" %}

저자는 이 별도 실험에서 같은 방식으로 만든 900쌍과 말이 겹치지 않는 예 600개로 두 모델을 450 step 학습했다. Probe A는 언어 모델의 adapter만, Probe B는 음성 embedding과 음성 처리층 열두 개 중 위쪽 네 개까지 갱신했다. B는 360문항 중 228개를 맞혔다. 그중 120개는 두 답을 모두 맞힌 60쌍에서, 105개는 양쪽에 같은 답을 한 106쌍에서, 3개는 그 밖의 경우에서 나왔다. 문항별 정답률이 63.3%여도 두 작업자의 지시를 모두 맞힌 경우는 180쌍 중 60쌍뿐이다. [§5와 Table 3](https://arxiv.org/pdf/2612.49881v1#page=13)

A는 180쌍 중 35쌍을 맞혔다. 말이 겹치지 않는 대조 문항에서는 72개 중 57개를 맞혀 사전에 정한 80% 기준에 한 개가 모자랐다. B는 대조 문항 63개를 맞혔다. 사전 등록한 판정 규칙에 따른 결론은 중간 단계인 INTERMEDIATE에 머물렀다. 제한된 규모의 중첩 음성으로 학습했고, 한 목소리만 들려도 그 사람의 지시를 무시해야 할 때는 오답이 나왔다. [§5](https://arxiv.org/pdf/2612.49881v1#page=13)

### 박수를 듣고 멈췄을까, 뒤따른 말을 듣고 멈췄을까?

Fig. 2B에서도 목표가 빨강에서 파랑으로 바뀐다. 이번에는 0.28초에 녹음한 박수 두 번을 재생하고 뒤따르는 음성 파일을 1.18초에 틀도록 했다. 채점한 시행에서 GRPO-V4는 1.08초에 정지 명령을 적용했고, 2.24초에 새 명령을 적용해 3.88초에 파란 큐브를 잡는 데 성공했다. MOD-SEP-FB는 1.60초에 빨간 큐브를 들었다. 저자는 후속 파일의 재생 예정 시각보다 20 ms 넘게 먼저 정지 명령이 적용된 경우를 이른 정지로 셌다. 실제 첫 음절은 그보다 늦게 들릴 수 있다. [Fig. 2B](https://arxiv.org/pdf/2612.49881v1#page=9) · [식 6](https://arxiv.org/pdf/2612.49881v1#page=15)

Suite 3A에서도 판정 기준을 고정했다. 네 행은 시뮬레이션 속 Panda에서 각각 별도로 평가한 조건이다. 말이 겹칠 때 목표를 바꾸는 작업자와 박수 뒤에 지시를 내리는 작업자의 목소리는 여전히 합성했다. 전환 시험에서는 음성을 만든 방식도 다르고 명령문과 낭독문의 차이도 있어 두 화자를 구별하기 쉬웠을 수 있다. 낭독 음성은 LibriSpeech에서, 박수처럼 짧은 소리는 ESC-50에서 가져왔다. [Table 4](https://arxiv.org/pdf/2612.49881v1#page=14)

| 시뮬레이션에 넣은 녹음 | GRPO-V4 성공 | MOD-SEP-FB 성공 |
| --- | ---: | ---: |
| 작업자도 녹음한 음성이고 주변의 낭독은 무시 | 18/18 | 16/18 |
| 낭독과 겹친 작업자 지시에 따라 전환 | 5/18 | 14/18 |
| 박수 두 번 뒤 지시 | 9/9 | 1/9 |
| 기침, 박수 한 번 또는 노크 | 7/9 | 9/9 |

{% assign claps = page.figures[4] %}
{% include paper-figure.html figure=claps lang="ko" %}

Suite 1에서 합성한 박수를 두 번 들려줬을 때는 여섯 시스템 모두 18회 전부 일찍 멈췄다. 녹음한 박수로 바꾸자 두 통합 policy만 아홉 시행 모두 일찍 멈췄다. 기침 세 번 중에서도 똑같은 두 번에 잘못 멈췄다. 모듈형 네 시스템은 기침에는 한 번도 멈추지 않았고 녹음한 박수에도 미리 멈춘 경우가 없었다. 네 시스템이 공통으로 쓰는 박수 감지기를 실제로 실행한 138회 중 박수를 감지한 경우는 없었다. MOD-SEP-FB가 한 번 파지에 성공한 것은 뒤따른 말을 듣고 전환한 결과일 수 있다. 남은 요약 기록에는 늦은 정지가 보이고 후속 음성을 제거한 대조 실험은 없다. [§6](https://arxiv.org/pdf/2612.49881v1#page=15) · [Table 11](https://arxiv.org/pdf/2612.49881v1#page=28)

박수 두 번을 들려준 아홉 시행에는 녹음 두 개에서 뽑은 개별 박수 다섯 개를 재사용했다. 기침 조건은 모두 빨간 큐브에서 출발했다. 또 GPU 한 대에서 처리 시간 점검 15회 중 6회가 허용한 변화 폭을 넘었는데도 예정한 중단 절차를 지키지 않고 평가를 이어 갔다. 이 정도 시각 변화로도 새 명령이 20 ms 제어 주기의 경계를 넘을 수 있다. 저자는 여섯 차례의 경고에서 지연이 10.39~16.07 ms 늘었다고 밝혔고 결과에 미친 영향은 확인하지 못했다. [§7](https://arxiv.org/pdf/2612.49881v1#page=18) · [Appendix F](https://arxiv.org/pdf/2612.49881v1#page=31)

음성을 더 잘 받아쓴다고 해서 누구의 말을 따를지가 해결될까? 녹음한 화자들로 따로 진행한 offline 실험에서는 주변 소음을 더하지 않은 LibriSpeech 중첩 음성의 단어 오류율이 분리 전 60.67%에서 분리 후 선택한 신호로는 20.98%까지 내려갔다. 그러나 등록한 작업자가 빠진 음성에서도 두 신호 중 높은 쪽의 화자 일치 점수가 고정 기준을 넘은 경우가 소음 없이 180회 중 80회, 주변 소음이 있을 때 180회 중 87회였다. 이 수치는 팔을 움직이기 전의 화자 오인 횟수다. [Suite 3B](https://arxiv.org/pdf/2612.49881v1#page=16) · [Table 12](https://arxiv.org/pdf/2612.49881v1#page=29)

## 추가 분석

음성으로 지시를 고치는 실험이라면 필자는 첫 정지 명령을 적용한 시각, 올바른 목표로 전환한 시각, 파지 유지를 마친 시각을 따로 기록하겠다. 에피소드 002에서 첫 정지만 재면 두 번째 정지 뒤에야 목표를 고친 과정을 놓친다. [§4](https://arxiv.org/pdf/2612.49881v1#page=11)

**한계(저자).** MidMotion은 기종을 공개하지 않은 GPU에서 동기식 처리 시간을 측정했고 같은 조건에서 지연을 없애면 결과가 얼마나 바뀌는지는 시험하지 않았다. [§7의 가설](https://arxiv.org/pdf/2612.49881v1#page=17) · [하드웨어 한계](https://arxiv.org/pdf/2612.49881v1#page=18)

**확인 제안.** 두 목소리가 겹치는 전환 과제마다 두 policy를 각각 실측 지연을 반영한 조건과 바로 다음 제어 주기에 결과를 적용하는 조건에서 실행해 파지 유지를 마칠 만큼 일찍 올바른 목표가 전달되는 횟수를 비교할 수 있다.

### 관련 논문

- [감독자의 판단 시간은 제외하고 손이 멈춘 장면에서 개입 효과를 비교한 Interject](/paper/p/2612.48327/)
- [이전 명령을 철회하는 시점과 제동 및 새 목표를 적용하는 시점을 구분한 ForceDuplex](/paper/p/2612.36391/)
- [추론 중에도 달걀 상자가 움직이는 속도를 세 가지 시간 설정으로 시험한 RUABench](/paper/p/2612.25287/)
