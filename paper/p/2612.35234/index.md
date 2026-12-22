---
layout: paper-brief
nav_exclude: true
section: paper
title: "Keep Moving, Robot"
description: "AsyncRUA cut mean LIBERO episode time from 11.47 to 7.92 seconds with a frozen SPAR model. Why did switching targets early help even when the arm never waited?"
paper_id: "arxiv:2612.35234"
permalink: /paper/p/2612.35234/
comment_id: "paper-2612.35234"
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Shihua Zhang", "Zhenxiong Tan", "Shizun Wang", "Qiuhong Shen", "Xinchao Wang"]
affiliations: ["National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.35234v1"
aliases: ["AsyncRUA", "SPAR-9B-RL-LIBERO-Fast", "Speculative Forecasting", "Command Correction", "Motion Blending", "LIBERO-Plus"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.35234v1"
  - label: "Project"
    url: "https://suhzhang.github.io/AsyncRUA/"
  - label: "Code"
    url: "https://github.com/SuhZhang/AsyncRUA"
summary: "AsyncRUA starts moving on a forecast and revises the target as fresh images arrive. In 2,000 LIBERO simulations, mean episode time fell from 11.47 to 7.92 seconds and success changed from 99.45% to 99.30%."
summary_ko: "AsyncRUA는 예측한 명령으로 먼저 움직이고 새 영상으로 목표를 수정한다. LIBERO 시뮬레이션 2,000회에서 평균 episode 시간은 11.47초에서 7.92초로 줄었고 success rate는 99.45%에서 99.30%로 바뀌었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-manipulation, topic.agentic-robotics, topic.embodied-ai, contribution.method, contribution.system, artifact.controller, system.rua, goal.control-responsiveness, goal.inference-acceleration]
featured_tags: [system.rua, execution.asynchronous-inference, acceleration.speculative-decoding, bench.libero, metric.latency]
conditions:
  - label: "AsyncRUA · frozen SPAR-9B-RL-LIBERO-Fast · LIBERO, LIBERO-Plus and LIBERO-PRO"
    source: "§§3–4, Tables 1–2, 6 and 9, Appendix A, PDF pp. 4–7, 13–16, 18, 20. Qwen family from SPAR, arXiv:2612.22941"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, role.controller, role.verifier, mechanism.autoregression, inference.deterministic, acceleration.speculative-decoding, acceleration.caching, trainstage.training-free, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, bench.libero-pro, armcount.single-arm, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate, metric.latency, metric.cycle-time, repro.environment-spec, repro.hyperparameters]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "Synchronous SPAR-9B-RL-LIBERO-Fast · same benchmarks and paired starting states"
    source: "§§3.1 and 4.1–4.2, Tables 1, 6 and 9, Appendix A, PDF pp. 4, 6–7, 13–16, 18, 20. Qwen family from SPAR, arXiv:2612.22941"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, mechanism.autoregression, inference.deterministic, adapt.frozen-backbone, acceleration.speculative-decoding, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, bench.libero-pro, armcount.single-arm, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "LIBERO-Goal · placing a wine bottle on a rack · task 9, trial 47, turn 2"
    source: "Fig. 7 and Appendix B, PDF p. 16"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, task.pick-and-place, action.cartesian-delta, execution.asynchronous-inference, execution.closed-loop, acceleration.speculative-decoding, protocol.closed-loop-rollout, metric.latency]
  - label: "LIBERO · early braking and Motion Blending · three asynchronous variants"
    source: "Tables 3, 7–8, Appendices C.3 and D.1, PDF pp. 8, 18–19"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, execution.closed-loop, execution.asynchronous-inference, probe.controlled-ablation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency, metric.cycle-time]
  - label: "Speculative Forecasting · offline translation error on 41,519 synchronous transitions"
    source: "Table 4a and Appendix A, PDF pp. 8, 13"
    tags: [methodrole.proposed-method, family.vlm, evalenv.offline-replay, bench.libero, datasource.simulation-data, dataunit.trajectory, protocol.offline-evaluation, action.cartesian-delta, metric.pose-error]
  - label: "Repeat the last translation · same synchronous trajectories"
    source: "§4.3 and Table 4a, PDF p. 8"
    tags: [methodrole.baseline, evalenv.offline-replay, bench.libero, datasource.simulation-data, dataunit.trajectory, protocol.offline-evaluation, action.cartesian-delta, metric.pose-error]
  - label: "Double forecast latency with observation times held fixed"
    source: "Appendix D.3, PDF p. 20"
    tags: [evalenv.offline-replay, bench.libero, datasource.simulation-data, protocol.offline-evaluation, probe.counterfactual-test, robust.latency-shift, metric.latency]
  - label: "AsyncRUA source code"
    source: "Project linked on PDF p. 1 and github.com/SuhZhang/AsyncRUA, 2026-12-22"
    tags: [release.open-code, access.public-download]
figures:
  - image: "/paper/p/2612.35234/images/five-turns.png"
    alt:
      en: "Five illustrative turns line up model decoding, forecast motion, braking and handoff to a revised target."
      ko: "다섯 턴의 예시에서 모델의 decoding과 예측 명령 실행, 제동, 수정 명령으로 넘어가는 시점을 나란히 표시했다."
    caption:
      en: "Follow the robot row. Turn 4 begins with a wait for the draft. Turn 5 starts moving immediately but waits after braking. The diamonds mark when the updated commands take over."
      ko: "맨 아래 Robot 행에서 4턴은 초안을 기다린 뒤 출발한다. 5턴은 바로 움직이지만 제동 뒤에 기다린다. 마름모는 수정한 명령을 실행하기 시작한 시점이다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.35234v1#page=4"
  - image: "/paper/p/2612.35234/images/bottle-handoff.png"
    alt:
      en: "A wine bottle trial with the first token mismatch at 49.75 ms, the brake signal at 76.03 ms and handoff at 150 ms."
      ko: "와인병 실험에서 첫 토큰 불일치가 49.75 ms에, 제동 신호가 76.03 ms에, handoff가 150 ms에 나타난다."
    caption:
      en: "The orange triangle in panel b marks the end of the z field. Trace it up to the brake signal, then to the next dashed line at 100 ms. Every token to the right of the orange line in b came from the draft."
      ko: "아래 주황색 삼각형은 z 값이 완성된 시점이다. 위쪽 제동 신호에서 다음 점선까지 따라가면 100 ms에 제동이 시작된다. 아래 주황색 세로선 오른쪽의 토큰은 모두 초안에서 가져왔다."
    locator: "Fig. 7 · PDF p. 16"
    source: "https://arxiv.org/pdf/2612.35234v1#page=16"
  - image: "/paper/p/2612.35234/images/joint-successes.png"
    alt:
      en: "Cumulative LIBERO success over time and completion times for 1,977 pairs that both schedules solved."
      ko: "LIBERO 누적 success rate와 두 방식이 모두 성공한 1,977쌍의 완료 시간."
    caption:
      en: "The dashed line on the left gives a 17-second deadline. On the right, each point below the diagonal represents one starting state where AsyncRUA finished sooner."
      ko: "왼쪽 점선은 17초의 제한 시간이다. 오른쪽 대각선 아래의 점 하나는 같은 초기 상태에서 AsyncRUA가 더 일찍 끝낸 한 쌍을 뜻한다."
    locator: "Fig. 5 · PDF p. 7"
    source: "https://arxiv.org/pdf/2612.35234v1#page=7"
---

## At a Glance

- **Problem.** A robot that gets one target per model call slows down to reach it, then waits while the model reads the next images.
- **Contribution.** AsyncRUA lets a frozen vision-language model anticipate the next motion and correct it while the arm moves.
- **Novelty.** One forecast supplies a provisional target, draft tokens for the next reply and a direction for leaving the current target early.
- **Evidence.** Across 2,000 LIBERO trials, mean episode time fell from 11.47 to 7.92 seconds. The robot finished sooner in 1,961 of 1,977 pairs that both schedules solved.
- **Limitation.** The tests use a simulator. An arm moving on a mistaken forecast can make contact before the correction takes effect.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why keep moving after the first wrong token?

In LIBERO-Goal task 9, trial 47, a simulated arm must put a wine bottle on a rack. It starts its second motion while the model processes the new scene. At 49.75 ms the model disagrees with its forecast. Why does the arm keep going for another 50 ms? [Fig. 7](https://arxiv.org/pdf/2612.35234v1#page=16)

The first turn has no forecast. The model receives fixed external and wrist views, the end effector’s base-frame position, roll, pitch, yaw and gripper opening. The prompt maps image directions to the base axes and states the task. The vision-language model (VLM) writes one JSON object with three translations in centimeters, three rotations in radians and a gripper command. Each decimal can span several tokens. Both schedules use [SPAR’s direct JSON interface](/paper/p/2612.22941/) in Fast mode with greedy decoding and no written reasoning. The authors keep SPAR-9B-RL-LIBERO-Fast frozen throughout. [§4.1](https://arxiv.org/pdf/2612.35234v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.35234v1#page=13)

As soon as that reply is complete, the controller has a target for the first motion. **Speculative Forecasting** uses this target as an estimate of where the second motion will start. For a gripper change it assumes full opening or closure, otherwise it keeps the measured width. The same model takes the estimated state, the first images and the conversation so far and drafts command two while the arm executes command one. It reuses the image features. The temporary question and reply stay out of the history, so the model will see the actual observation in that slot. [Eqs. 1–2](https://arxiv.org/pdf/2612.35234v1#page=4) · [History and pose estimate](https://arxiv.org/pdf/2612.35234v1#page=13)

In the bottle trial the draft is ready when the robot takes its second observation. The arm tracks the provisional pose while the controller withholds gripper changes. In parallel, **Command Correction** runs the same VLM with the new views and measured state. With speculative decoding, the model checks a block of tokens in parallel, keeps the longest prefix matching its greedy choices and writes its own token at the first mismatch. A change in the number of digits can shift every later field. The decoder compares up to six recent tokens against possible positions in the draft, realigns and verifies the proposed continuation again. [Fig. 3](https://arxiv.org/pdf/2612.35234v1#page=5) · [Fig. 6](https://arxiv.org/pdf/2612.35234v1#page=13)

{% assign correction = page.figures[1] %}{% include paper-figure.html figure=correction lang="en" %}

The controller waits for a comma or closing brace before comparing a number. Token four differs, but the completed x displacement changes by just 0.1 cm. At 76.03 ms, tokens 21–29 complete a change in z from −2.2 to −3.9 cm, exceeding the 1 cm tolerance and triggering a brake signal. Rotation has a separate tolerance of 0.05 rad per component. The controller also checks for a change in the sign of the gripper command. [Eq. 3](https://arxiv.org/pdf/2612.35234v1#page=5) · [Thresholds](https://arxiv.org/pdf/2612.35234v1#page=14)

At the next 50 ms control boundary, 100 ms into the turn, the update is still incomplete. The controller brakes by holding the current pose. If the update had already arrived, it could have redirected the arm immediately. All 13 remaining tokens come from the draft. The model finishes at 102.31 ms and can start forecasting turn three. At 150 ms the arm is still moving when the controller takes the revised command and enables gripper changes. This switch is the **handoff**. It adds the revised displacement to the pose measured at observation time. Adding it to the pose at 150 ms would repeat the distance already covered. Both schedules reach the second target. The trace leaves the final placement outcome unspecified. [Appendix B](https://arxiv.org/pdf/2612.35234v1#page=16) · [Appendix C.2](https://arxiv.org/pdf/2612.35234v1#page=17)

A late forecast makes the robot wait after taking the observation. An invalid draft leaves it waiting for the entire update. If the robot brakes to rest first, it waits only until the update arrives. A malformed final command ends the run. These decisions give the forecast more authority than in [SpecRUA’s bottle lift](/paper/p/2612.14929/), where the agent can prepare a visual query during the lift and still reserve the next motion for the target model. [Algorithm 1](https://arxiv.org/pdf/2612.35234v1#page=14)

### Can the arm leave a target before it gets there?

Imagine two nearly straight moves from A to B and then C. **Motion Blending** lets the controller aim at C while it still tracks the orientation requested at B. Both segments must span at least 2 cm, the 3D turn must be at most 60°, neither command can change the gripper and each rotation component must stay within 0.10 rad. The controller also checks pose, approach speed and room to brake. [Fig. 4](https://arxiv.org/pdf/2612.35234v1#page=5) · [§3.4](https://arxiv.org/pdf/2612.35234v1#page=6)

The next observation can follow the switch, nominally 1 cm before B. If the observation test still fails at an eligible check six or more steps later, the controller restores B. On an early observation at position P, the forecast displacement becomes C − P so it still points to C. The brake test continues to compare each updated field with the original draft. [Appendix A.1](https://arxiv.org/pdf/2612.35234v1#page=15)

## Evidence

### Which clock gets faster?

The authors pair initial states in MuJoCo with robosuite. Both schedules use the same two cameras, pose and gripper feedback, with one H100 per vLLM engine. They timestamp model outputs first and then apply events in simulation at 20 Hz. Episode time includes initial waiting, subsequent waits, motion and braking. It excludes rendering and communication. For requests over two seconds they count the wait but suspend simulation. An update that long also disables forecast execution and blending for that turn. Success ends a trial, as does reaching 100 turns or the suite limit of 330, 420, 450 or 780 steps for Spatial, Object, Goal or Long. [§4.1](https://arxiv.org/pdf/2612.35234v1#page=6) · [Appendices A–A.2](https://arxiv.org/pdf/2612.35234v1#page=14)

Each arrow runs from synchronous SPAR to AsyncRUA. Means include failures. The last column restricts both schedules to the same successful starts. [Table 1](https://arxiv.org/pdf/2612.35234v1#page=7) · [Table 6a](https://arxiv.org/pdf/2612.35234v1#page=18)

| Simulation | Trials per schedule | Success rate | Change (pp) | Mean time | Joint successes and mean time |
| --- | ---: | ---: | ---: | ---: | ---: |
| LIBERO | 2,000 | 99.45% → 99.30% | −0.15 | 11.47 → 7.92 s | 1,977 · 11.30 → 7.75 s |
| LIBERO-Plus | 10,030 | 90.15% → 90.50% | +0.35 | 12.91 → 9.51 s | 8,819 · 11.44 → 7.87 s |
| LIBERO-PRO | 8,000 | 77.85% → 79.40% | +1.55 | 14.86 → 11.59 s | 5,930 · 11.30 → 7.78 s |

{% assign completion = page.figures[2] %}{% include paper-figure.html figure=completion lang="en" %}

At 17 seconds, LIBERO success rises from 84.30% to 98.45%. Of the 283 extra completions by that deadline, 279 come from trials both schedules eventually solve. With the full budget, only the synchronous run succeeds in 12 pairs and only AsyncRUA succeeds in nine. The paired 95% bootstrap interval spans −0.60 to +0.30 percentage points for the success difference and 1.43× to 1.46× for speedup. The timing advantage is clear. The interval allows a small loss in final success. [Fig. 5](https://arxiv.org/pdf/2612.35234v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.35234v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.35234v1#page=19)

On LIBERO, waiting falls from 3.824 to 0.456 seconds per episode and execution from 7.650 to 7.464. On PRO, execution actually takes longer, rising from 9.918 to 10.951 seconds. Cutting the wait from 4.943 to 0.641 seconds still brings the total down. Plus follows the same pattern as PRO. [Table 9](https://arxiv.org/pdf/2612.35234v1#page=20)

### What does blending change when neither schedule incurs a wait?

Three asynchronous variants share forecasting, correction and starting states. With early braking off, the arm ends up over 3 mm farther from the revised target in 2.29% of handoffs. Adding early braking alone lowers this to 1.67%. Mean time barely changes, from 8.97 to 9.01 seconds. With early braking enabled, adding Motion Blending cuts mean execution from 171.11 to 149.29 steps while idle time edges up from 0.453 to 0.456 seconds. Both variants succeed in 1,986 of 2,000 trials. Saving 21.82 steps at 50 ms each accounts for roughly 1.09 seconds, enough to explain the drop to 7.92 seconds. [Table 8](https://arxiv.org/pdf/2612.35234v1#page=19)

The first transition gives a tighter control. In 1,695 eligible trials the asynchronous pair shares the first command and second forecast. Without blending every arm slows below 0.03 m/s by observation two. With blending 1,535 retain at least 0.20 m/s. The authors then keep 1,496 pairs with zero waiting on turn two and equally long forecast execution. They compare speed at observation with speed just before forecast execution ends. Ordinary arrivals give only a bound on initial speed. Even so, the upper bound on absolute speed change with blending falls below the lower bound without it in 1,457 pairs. This measures net speed change over a short interval. It leaves jerk along the trajectory unmeasured. [Table 3](https://arxiv.org/pdf/2612.35234v1#page=8) · [Appendix C.3](https://arxiv.org/pdf/2612.35234v1#page=18)

### How often is a wrong draft useful?

On 41,519 synchronous transitions evaluated offline, repeating the previous translation gives 2.78 cm mean error against the next VLM command. Forecasting gives 0.99 cm. During asynchronous rollouts, only 5.80% of 42,811 executed drafts match every token. Of 12,356 brake signals, 7,936 lead to redirection before rest, as in the bottle trial, and 406 to a stop followed by waiting. [Table 4](https://arxiv.org/pdf/2612.35234v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.35234v1#page=16)

Across all 42,814 asynchronous transitions, 31,414 bring the arm over 3 mm closer to the revised target without waiting. In 4,942 of those, finishing the draft would leave the arm over 3 mm farther from the target than it already was at handoff. The first part of a motion can be worth taking even when the endpoint needs correction. [Appendix B.1](https://arxiv.org/pdf/2612.35234v1#page=17)

## Further Analysis

I would log both the field that triggered braking and the pose at handoff to measure how far the arm moves between detecting a bad coordinate and acting on its replacement. [Fig. 7](https://arxiv.org/pdf/2612.35234v1#page=16)

**Limitation (authors).** A fast approach can cause unintended contact before the controller can intervene. Holding observation times fixed and doubling forecast latency would also make the draft late for 96.4% of recorded early transitions. [Appendix D.3](https://arxiv.org/pdf/2612.35234v1#page=20) · [§5](https://arxiv.org/pdf/2612.35234v1#page=8)

**Proposed check.** On identical simulated rack approaches, compare immediate forecast execution with waiting for the update near the rack, varying inference delay and measuring unintended contacts alongside time saved.

### Related Papers

- [How StreamRUA uses a fresh object track to adjust a reach already in progress](/paper/p/2612.26902/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 모델이 한 번에 목표를 하나씩 주면 팔은 그 지점에 서려고 감속하고, 모델이 새 영상을 읽는 동안 다시 기다린다.
- **기여.** AsyncRUA는 가중치를 고정한 vision-language model로 다음 동작을 예상하고 팔이 움직이는 중에 명령을 수정한다.
- **Novelty.** 하나의 예측으로 임시 목표를 정하고, 다음 응답을 검증할 초안을 만들고, 현재 목표를 일찍 바꿔도 될 방향인지 판단한다.
- **검증.** LIBERO 2,000회에서 평균 episode 시간은 11.47초에서 7.92초로 줄었다. 두 방식이 모두 성공한 1,977쌍 중 1,961쌍에서 AsyncRUA가 먼저 끝냈다.
- **한계.** 검증은 시뮬레이션에서 이뤄졌다. 잘못 예측한 방향으로 팔이 움직이면 수정한 명령을 적용하기 전에 물체와 접촉할 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 네 번째 토큰이 어긋났는데도 팔이 계속 움직인 이유

LIBERO-Goal의 task 9, trial 47에서 로봇은 와인병을 선반에 올려놓아야 한다. 팔은 모델이 새 장면을 읽는 동안 두 번째 동작을 시작한다. 49.75 ms에 모델의 응답이 예측과 처음 달라진다. 왜 팔은 약 50 ms를 더 움직였을까? [Fig. 7](https://arxiv.org/pdf/2612.35234v1#page=16)

첫 턴에는 예측 명령이 없다. 모델은 외부 고정 카메라와 손목 카메라의 영상, 로봇 베이스 좌표계에서 본 말단 장치(end effector)의 위치와 roll·pitch·yaw, gripper의 폭을 받는다. Prompt는 과제와 영상 방향에 대응하는 베이스 축을 알려 준다. Vision-language model(VLM)은 이동량 세 개를 cm로, 회전량 세 개를 rad로 쓰고 gripper 명령까지 JSON 하나에 담는다. 소수 하나를 완성하는 데도 토큰 여러 개가 필요할 수 있다. 두 방식 모두 [SPAR가 동작을 JSON으로 바로 출력하는 방식](/paper/p/2612.22941/)을 따른다. SPAR-9B-RL-LIBERO-Fast의 가중치를 고정하고 추론 과정을 출력하지 않는 greedy decoding을 쓴다. [§4.1](https://arxiv.org/pdf/2612.35234v1#page=6) · [부록 A](https://arxiv.org/pdf/2612.35234v1#page=13)

**Speculative Forecasting**은 첫 응답으로 정해진 목표를 두 번째 동작의 예상 출발점으로 쓴다. Gripper를 열거나 닫으라는 명령이 있으면 끝까지 열리거나 닫혔다고 가정하고, 변화가 없으면 측정한 폭을 유지한다. 팔이 첫 명령을 수행하는 동안 같은 모델이 이 예상 상태와 첫 영상 두 장, 지금까지의 대화로 두 번째 명령의 초안을 만든다. 영상에서 뽑은 feature는 재사용한다. 예측에 쓴 임시 문답은 기록에서 빼고 그 자리에 실제 관측을 넣는다. [식 1–2](https://arxiv.org/pdf/2612.35234v1#page=4) · [대화 기록과 예상 pose](https://arxiv.org/pdf/2612.35234v1#page=13)

와인병 사례에서는 두 번째 관측을 얻을 때 이미 초안이 준비돼 있다. 팔은 예측한 pose를 따라 움직이고 controller는 gripper 변경을 보류한다. 동시에 **Command Correction**이 새 영상과 실제 측정값으로 같은 VLM을 다시 실행한다. Speculative decoding으로 초안의 토큰 여러 개를 한꺼번에 검증한다. 앞에서부터 greedy decoding 결과와 일치하는 부분까지 쓰고 처음 어긋난 자리에 모델이 고른 토큰을 넣는다. 숫자의 자릿수가 달라지면 뒤따르는 항목도 한 칸씩 밀릴 수 있다. 이때 최근 토큰을 최대 여섯 개까지 초안의 여러 위치와 대조한다. 다시 맞는 위치를 찾으면 그 뒤의 후보를 새 문맥에서 재검증한다. [Fig. 3](https://arxiv.org/pdf/2612.35234v1#page=5) · [Fig. 6](https://arxiv.org/pdf/2612.35234v1#page=13)

{% assign correction = page.figures[1] %}{% include paper-figure.html figure=correction lang="ko" %}

Controller는 쉼표나 닫는 중괄호가 나와 숫자가 완성된 뒤에야 값을 비교한다. 네 번째 토큰은 달랐지만 x축 이동량을 완성해 보니 차이는 0.1 cm에 그쳤다. 76.03 ms에 토큰 21–29가 한꺼번에 들어와 z축 이동량이 −2.2 cm에서 −3.9 cm로 바뀌자 허용 오차 1 cm를 넘어 제동 신호가 발생했다. 회전은 성분마다 0.05 rad까지 차이를 허용하고 gripper는 명령의 부호가 바뀌었는지 확인한다. [식 3](https://arxiv.org/pdf/2612.35234v1#page=5) · [제동 기준](https://arxiv.org/pdf/2612.35234v1#page=14)

50 ms 주기의 다음 제어 시점인 100 ms에도 수정 명령이 완성되지 않았다. Controller는 현재 pose를 유지하도록 목표를 바꿔 제동한다. 이때 수정 명령이 준비됐다면 바로 방향을 바꿀 수 있었다. 남은 토큰 13개는 모두 초안에서 가져왔다. 모델은 102.31 ms에 응답을 마치고 곧바로 세 번째 명령을 예상할 수 있다. 150 ms에 팔이 아직 움직이는 상태에서 controller가 수정 명령을 적용하고 gripper도 조작할 수 있게 된다. 이 전환을 **handoff**라고 한다. 수정한 이동량은 두 번째 관측 때 측정한 pose에 더한다. 150 ms 시점의 pose에 더하면 이미 이동한 만큼을 한 번 더 움직이게 된다. 두 방식 모두 이 두 번째 목표에는 도달했다. 와인병을 선반에 놓기까지 성공했는지는 이 기록에 나오지 않는다. [부록 B](https://arxiv.org/pdf/2612.35234v1#page=16) · [부록 C.2](https://arxiv.org/pdf/2612.35234v1#page=17)

초안이 늦으면 로봇은 새 관측을 저장한 채 남은 토큰을 기다린다. 초안을 명령으로 해석할 수 없으면 수정 응답을 만드는 시간 전체가 대기 시간이다. 제동하다 먼저 멈췄을 때는 응답이 완성될 때까지만 기다린다. 최종 응답도 명령으로 해석하지 못하면 실행을 끝낸다. [SpecRUA가 병을 들어 올리는 동안 다음 영상에서 찾을 대상을 고르는 사례](/paper/p/2612.14929/)에서는 다음 동작을 결정할 권한이 원래 모델에 남아 있다. AsyncRUA에서는 초안만으로도 팔이 움직이므로 언제 제동하는지가 중요하다. [Algorithm 1](https://arxiv.org/pdf/2612.35234v1#page=14)

### 중간 목표에 닿기 전에 다음 목표로 넘어가도 될까?

A에서 B로, 다시 B에서 C로 거의 같은 방향으로 움직인다고 하자. **Motion Blending**을 쓰면 B에서 요구한 자세 방향은 유지하면서 위치 목표를 C로 먼저 바꿀 수 있다. 두 구간의 길이가 각각 2 cm 이상이고 3차원에서 진행 방향이 바뀌는 각도가 60° 이하여야 한다. 두 명령 모두 gripper를 바꾸지 않고 각 회전 성분이 0.10 rad 이내여야 한다. Controller는 현재 pose와 접근 속도, C까지 남은 제동 거리도 확인한다. [Fig. 4](https://arxiv.org/pdf/2612.35234v1#page=5) · [§3.4](https://arxiv.org/pdf/2612.35234v1#page=6)

목표를 바꾼 뒤에 다음 관측을 얻어도 된다. 관측 기준면은 기본적으로 B에 닿기 1 cm 앞에 둔다. 전환 후 여섯 주기 이상 지나서도 검사 시점에 관측 조건을 만족하지 못하면 목표를 B로 되돌린다. B보다 앞선 위치 P에서 관측했다면 예측 이동량을 C − P로 바꿔 도착점을 C로 유지한다. 제동 여부를 판단할 때는 여전히 수정한 각 값과 원래 초안의 값을 대조한다. [부록 A.1](https://arxiv.org/pdf/2612.35234v1#page=15)

## 검증 결과

### 대기 시간과 동작 시간 중 어느 쪽이 줄었나?

저자들은 MuJoCo와 robosuite에서 같은 초기 상태를 두 방식에 한 번씩 배정했다. 카메라 두 대와 pose·gripper 피드백은 같고 vLLM 엔진마다 H100 한 대를 쓴다. 모델을 먼저 실행해 각 출력이 나온 시각을 기록한 뒤 시뮬레이터에서 20 Hz로 제어하며 해당 시점에 맞춰 반영한다. Episode 시간에는 첫 명령을 기다린 시간부터 이후의 대기, 이동, 제동 시간이 모두 들어간다. 렌더링과 통신 지연은 제외한다. 요청이 2초를 넘으면 대기 시간은 합산하되 시뮬레이터는 멈춘다. 수정 응답이 2초를 넘긴 턴에는 예측 명령 실행과 blending도 끈다. 과제가 성공하거나 100턴 한도 또는 suite별 step 한도에 도달하면 종료한다. Spatial·Object·Goal·Long의 한도는 각각 330·420·450·780 step이다. [§4.1](https://arxiv.org/pdf/2612.35234v1#page=6) · [부록 A–A.2](https://arxiv.org/pdf/2612.35234v1#page=14)

표의 화살표는 동기식 SPAR에서 AsyncRUA로 바꾼 결과다. 전체 평균에는 실패도 포함한다. 마지막 열은 같은 초기 상태에서 두 방식이 모두 성공한 쌍만 남긴 결과다. [Table 1](https://arxiv.org/pdf/2612.35234v1#page=7) · [Table 6a](https://arxiv.org/pdf/2612.35234v1#page=18)

| 시뮬레이션 | 방식별 시행 수 | Success rate | 변화(%p) | 전체 평균 시간 | 공동 성공 수와 평균 시간 |
| --- | ---: | ---: | ---: | ---: | ---: |
| LIBERO | 2,000 | 99.45% → 99.30% | −0.15 | 11.47 → 7.92초 | 1,977 · 11.30 → 7.75초 |
| LIBERO-Plus | 10,030 | 90.15% → 90.50% | +0.35 | 12.91 → 9.51초 | 8,819 · 11.44 → 7.87초 |
| LIBERO-PRO | 8,000 | 77.85% → 79.40% | +1.55 | 14.86 → 11.59초 | 5,930 · 11.30 → 7.78초 |

{% assign completion = page.figures[2] %}{% include paper-figure.html figure=completion lang="ko" %}

LIBERO에서 17초 안에 성공한 비율은 84.30%에서 98.45%로 높아졌다. 이때 늘어난 283건 중 279건은 시간을 더 주면 두 방식이 모두 성공하는 경우다. 마지막까지 보면 동기식만 성공한 경우가 12쌍, AsyncRUA만 성공한 경우가 9쌍이다. 같은 초기 상태의 두 결과를 묶어 bootstrap으로 구한 95% 구간은 success rate 차이가 −0.60%p에서 +0.30%p, 속도 향상 배율이 1.43배에서 1.46배다. 완료 시간이 짧아진 결과는 뚜렷하고, 최종 성공률은 소폭 낮아질 가능성도 남는다. [Fig. 5](https://arxiv.org/pdf/2612.35234v1#page=7) · [부록 C.1](https://arxiv.org/pdf/2612.35234v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.35234v1#page=19)

LIBERO에서 episode당 대기는 3.824초에서 0.456초로, 동작 시간은 7.650초에서 7.464초로 줄었다. PRO에서는 오히려 동작 시간이 9.918초에서 10.951초로 늘었다. 대기가 4.943초에서 0.641초로 더 크게 줄어 전체 시간이 짧아졌다. Plus도 PRO와 같은 양상을 보였다. [Table 9](https://arxiv.org/pdf/2612.35234v1#page=20)

### 두 방식 모두 대기 시간이 없다면 Motion Blending의 효과는?

저자들은 LIBERO 초기 상태마다 예측과 수정을 유지한 비동기 방식 세 가지를 비교했다. 조기 제동만 추가하자 관측 시점보다 수정 목표에서 3 mm 넘게 멀어진 handoff의 비율이 2.29%에서 1.67%로 떨어졌다. 평균 시간은 8.97초에서 9.01초로 거의 그대로였다. 조기 제동을 유지한 채 Motion Blending을 추가하면 평균 실행 단계가 171.11회에서 149.29회로 줄고 대기 시간은 0.453초에서 0.456초로 소폭 늘어난다. 두 조건 모두 2,000회 중 1,986회 성공했다. 줄어든 21.82회에 한 주기인 50 ms를 곱하면 약 1.09초다. 평균 시간이 7.92초로 줄어든 폭과 맞아떨어진다. [Table 8](https://arxiv.org/pdf/2612.35234v1#page=19)

첫 동작에서 두 번째 동작으로 넘어가는 순간만 보면 조건을 더 엄밀히 맞출 수 있다. 명령 조건을 통과한 1,695쌍에서 두 비동기 방식의 첫 명령과 두 번째 예측은 같았다. Blending을 끄면 두 번째 관측 때 말단 속도가 모두 0.03 m/s 미만이었다. 켜면 1,535건이 0.20 m/s 이상을 유지했다. 이어서 두 방식 모두 두 번째 턴에 대기 시간이 없고 예측 명령을 실행한 시간도 같은 1,496쌍만 남겼다. 두 번째 관측 때와 예측 명령 실행이 끝날 때의 속력 차이를 비교한다. 원래 목표에 정지한 경우에는 처음 속력을 범위로만 알 수 있다. 그래도 1,457쌍에서 blending을 켰을 때 속력 변화량의 상한이 껐을 때의 하한보다 작았다. 이 지표는 짧은 구간 양 끝의 속력 차이를 측정한다. 경로 전체에서 가속도가 얼마나 급격히 변하는지 나타내는 jerk는 측정하지 않았다. [Table 3](https://arxiv.org/pdf/2612.35234v1#page=8) · [부록 C.3](https://arxiv.org/pdf/2612.35234v1#page=18)

### 틀린 예측도 어디까지 쓸 수 있나?

동기식 궤적의 전환 41,519건을 오프라인에서 평가했다. 다음 관측으로 VLM이 출력한 이동량을 기준으로 삼으면 직전 이동량을 반복할 때 평균 오차는 2.78 cm, 예측할 때는 0.99 cm다. 비동기 실행에서 실제로 사용한 초안 42,811건 중 모든 토큰이 일치한 비율은 5.80%다. 제동 신호 12,356건 중 7,936건은 와인병 사례처럼 정지하기 전에 방향을 바꿨고, 406건은 멈춘 뒤 응답을 기다렸다. [Table 4](https://arxiv.org/pdf/2612.35234v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.35234v1#page=16)

비동기 실행의 전체 전환 42,814건 중 31,414건에서는 기다리지 않고 수정 목표에 3 mm 넘게 가까워졌다. 이 중 4,942건에서는 초안의 종점까지 갔다면 handoff 때보다 오히려 수정 목표에서 3 mm 넘게 멀어졌을 것이다. 마지막에 목표를 고쳐야 할 동작도 처음 일부를 먼저 실행할 가치는 있었다. [부록 B.1](https://arxiv.org/pdf/2612.35234v1#page=17)

## 추가 분석

필자라면 제동을 유발한 항목과 handoff 시점의 pose를 함께 기록해, 잘못된 좌표를 알아챈 뒤 수정 목표를 따라가기까지 팔이 얼마나 더 움직이는지 측정하겠다. [Fig. 7](https://arxiv.org/pdf/2612.35234v1#page=16)

**한계(저자).** 접근 속도가 빠르면 controller가 개입하기 전에 의도하지 않은 접촉이 일어날 수 있다. 관측 시각을 기록대로 고정하고 예측 시간만 두 배로 늘려 계산하면 조기 전환의 96.4%에서 초안이 다음 관측보다 늦게 도착한다. [부록 D.3](https://arxiv.org/pdf/2612.35234v1#page=20) · [§5](https://arxiv.org/pdf/2612.35234v1#page=8)

**확인 제안.** 같은 선반 접근 시뮬레이션에서 예측 즉시 움직이는 조건과 선반 근처에서는 수정 명령을 기다리는 조건을 두고, inference 지연을 바꾸며 의도하지 않은 접촉 횟수와 절약한 시간을 함께 비교해 보자.

### 관련 논문

- [StreamRUA가 새 물체 위치를 추적해 이미 뻗고 있는 팔의 목표를 바꾸는 방법](/paper/p/2612.26902/)
