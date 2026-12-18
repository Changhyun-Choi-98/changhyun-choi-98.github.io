---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Task-Level Compute Energy of Asynchronous VLA Execution: A Preregistered Real-Robot Study'
description: "Overlapping π₀.₅ inference with SO101 motion cut Jetson energy by 20% on paired first-pass successes. Across all trials, timeouts left the overall savings uncertain."
paper_id: arxiv:2612.12567
permalink: /paper/p/2612.12567/
comment_id: paper-2612.12567
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Ruiyang Zhang
- Tinghua Zhang
- Wu Yuan
affiliations:
- The Chinese University of Hong Kong
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12567v1
aliases:
- Asynchronous VLA Energy
resource_links:
- label: Preregistration
  url: https://osf.io/jcv8z/
paper_format: analysis
paper_tags:
- domain.robotics
- contribution.empirical-analysis
- family.vla
- metric.energy
- execution.asynchronous-inference
- artifact.evaluation-protocol
featured_tags:
- contribution.empirical-analysis
- family.vla
- metric.energy
- execution.asynchronous-inference
conditions:
- label: Jetson Thor and physical SO101, paired pick-and-place attempts
  source: Fig. 1, Tables I–III
  tags:
  - evalenv.real-robot
  - modelname.pi0-5
  - task.pick-and-place
  - metric.energy
  - metric.latency
  - execution.action-chunking
  - protocol.closed-loop-rollout
- label: Registered paired comparison with automated completion
  source: §III–IV, Table I
  tags:
  - evalenv.real-robot
  - protocol.automated-scoring
  - probe.matched-baseline
  - metric.success-rate
summary: On a physical SO101, overlapping π0.5 inference with motion cut mean Jetson energy by 20% in pairs where both runs succeeded on the first pass. Across all attempts the total-energy ratio was 0.923 (95% interval 0.815–1.039), as 120-second timeouts consumed about half the energy.
summary_ko: 실물 SO101에서 π0.5 inference와 팔 동작을 겹치자, 양쪽 모두 첫 파지로 성공한 쌍의 평균 Jetson 에너지가 20% 줄었다. 120초 timeout이 에너지의 절반가량을 차지해, 전체 시도의 총에너지 비율은 0.923(95% 구간 0.815–1.039)이었다.
figures:
- image: /paper/p/2612.12567/images/asynchronous-vla-energy-figure-1-power.png
  alt:
    en: Paired input-power traces for the blocking and asynchronous runs, with action sending and model calls aligned in time.
    ko: Blocking·비동기 실행의 입력 전력 파형 위에 명령 전송 구간과 모델 호출 시각을 맞춰 표시한 그래프.
  caption:
    en: Both runs deposited the cube on the first pass. In the upper strip, gaps coincide with calls. In the lower strip, motion continues through the calls after the first chunk.
    ko: 두 실행 모두 첫 파지로 큐브를 그릇에 넣었다. 위쪽 띠에서는 모델 호출 때마다 명령 전송이 끊기고, 아래쪽 띠에서는 첫 chunk 이후 호출 중에도 동작을 이어 간다.
  locator: Fig. 1 · PDF p. 2
  source: https://arxiv.org/pdf/2612.12567v1#page=2
- image: /paper/p/2612.12567/images/asynchronous-vla-energy-figure-2-workspace.webp
  alt:
    en: Top and side views of the SO101 workspace and lever-mounted bowl above a map of timeouts by starting hole.
    ko: SO101 작업대와 지렛대 위에 놓인 그릇의 상면·측면 사진, 시작 위치별 timeout 횟수 지도.
  caption:
    en: The bowl presses a load cell when the cube lands. In the bottom map each hole is split into blocking on the left and asynchronous on the right. Darker cells mark more timeouts.
    ko: 그릇에 큐브가 놓이면 지렛대가 load cell을 누른다. 아래 지도에서 각 구멍의 왼쪽은 blocking, 오른쪽은 비동기 실행이며 짙은 색일수록 timeout이 많다.
  locator: Fig. 2 · PDF p. 3
  source: https://arxiv.org/pdf/2612.12567v1#page=3
- image: /paper/p/2612.12567/images/asynchronous-vla-energy-figure-3-paired-differences.png
  alt:
    en: Distribution of energy differences split by which controller timed out, with a histogram of the central range.
    ko: 어느 실행 방식에 timeout이 발생했는지에 따른 쌍별 에너지 차이와 중앙 구간을 확대한 히스토그램.
  caption:
    en: The upper panel shows the full spread. A timeout in only one member of a pair produces the distant blue or orange points. The lower panel magnifies the central range of ±1 kJ.
    ko: 위 패널에서 한쪽만 timeout인 쌍은 중심에서 멀리 떨어진 파란 점과 주황 점이 된다. 아래 패널은 ±1 kJ 구간을 확대해 전형적인 차이의 위치를 표시한다.
  locator: Fig. 3 · PDF p. 5
  source: https://arxiv.org/pdf/2612.12567v1#page=5
- image: /paper/p/2612.12567/images/asynchronous-vla-energy-figure-4-break-even.png
  alt:
    en: Energy ratios versus added asynchronous timeout rate and mean power outside model calls across sessions.
    ko: 비동기 timeout 비율이 증가할 때의 에너지 비율과 세션별 모델 호출 사이의 평균 입력 전력.
  caption:
    en: In panel (a), the curves reach an energy ratio of one at different timeout-rate increases for an attempt and for a completed task. Panel (b) shows the shift in board power from session 9 used in the energy model.
    ko: 패널 (a)에서 시도당 에너지와 자율 완료당 에너지는 서로 다른 timeout 비율에서 손익분기점인 1에 닿는다. 패널 (b)는 에너지 모형에 반영한 아홉 번째 세션부터의 기본 전력 변화를 보여준다.
  locator: Fig. 4 · PDF p. 5
  source: https://arxiv.org/pdf/2612.12567v1#page=5
---

## At a Glance

- **Problem.** A robot can finish sooner by moving while its policy computes. The same schedule can spend more energy on a failed grasp that the robot keeps trying until its deadline.
- **Contribution.** The authors measured energy entering a Jetson Thor throughout paired physical pick-and-place attempts. A load cell under the bowl gave both controllers the same completion rule.
- **Novelty.** They matched the starting position and policy noise across each pair, kept the 50 ms action period, and counted the board’s energy through the last outstanding inference, including on timeouts.
- **Evidence.** Across 246 pairs, the typical asynchronous-minus-blocking difference was −144.3 J. Where both runs succeeded on the first pass, asynchronous execution cut mean energy from 945.0 to 753.8 J.
- **Limitation.** The ratio of total compute energy was 0.923, with a 95% interval of 0.815–1.039. Timeouts used about half the measured energy. The arm servos drew from a separate supply.

{% assign trace = page.figures[0] %}{% include paper-figure.html figure=trace lang="en" %}

## Question and Controls

### What happens while the next grasp command is being computed?

Figure 1 follows two actual attempts in session 4, block 7 of Study 3. In each, the SO101 arm picked up the cube and left it in the bowl on the first pass. Follow the colored strip above each power trace. A white gap means the controller has stopped sending new actions. The blue strip has a gap at every model call. The orange strip has one at the beginning, then stays filled until the task ends. Both traces still have power peaks. The orange controller moved the arm through those peaks and reached the bowl sooner. [Fig. 1 and §II-B](https://arxiv.org/pdf/2612.12567v1#page=2)

The arm had five position-controlled joints and one gripper servo. An operator put a 25 mm, 6 g cube at a hole on a perforated board in a fixed orientation. Its destination was a bowl 125 mm across. The two attempts in a block started at the same hole and used the same sequence of initial noise draws for the policy. Both ran one π0.5 checkpoint, fine-tuned for 2,000 updates on 45 teleoperated demonstrations. Eleven demonstrations included a new grasp after a miss or drop. A recovery was therefore a behavior the policy had seen and could attempt again within the same trial. [§II-A](https://arxiv.org/pdf/2612.12567v1#page=2) · [§III-A](https://arxiv.org/pdf/2612.12567v1#page=3)

Each request supplied the front and wrist camera views, measured joint positions and a language instruction. The two cameras delivered 640 × 480 images at 30 frames per second. The inputs were resized and padded to 224 × 224. Starting with Gaussian noise, the flow-matching policy took six integration steps to produce 50 rows of future commands. One row contained six absolute joint targets. The controller used 30 rows per chunk, sending a row every 50 ms while it was issuing actions. Both schedules applied the same joint limits and gripper guard. The blocking controller sent rows 0 through 29, captured its next observation and waited for the returned chunk. In that interval the arm held its last targets and the gripper could keep closing toward its last command. [§II-A–B](https://arxiv.org/pdf/2612.12567v1#page=2)

The asynchronous controller also had to wait for its first chunk. At step 20 it captured an observation and requested the second chunk while the arm continued to execute the first. When the controller switched at step 30, ten control periods had elapsed since the observation, so it began at row 10 of the new chunk and used rows 10 through 39. It repeated this handoff every 30 steps. The half-second lead gave a request enough time to finish. Across Study 3, median request latency was 0.38 s, and every later result arrived at least 79 ms before its scheduled handoff. A late result would have aborted the attempt. The new chunk had been generated without conditioning on the actions the arm was committed to send during that half second. The two schedules consequently differed in observation age and which part of the prediction drove the arm. [§II-B](https://arxiv.org/pdf/2612.12567v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.12567v1#page=4)

### How does a deposit become an energy measurement?

The bowl rested on a hinged lever over a load cell. The cube produced a reading of about 11 gram-equivalents in this setup. A separate process sampled the cell about 100 times per second, subtracted the two-second pre-start mean and smoothed over 0.2 s. To end the attempt, the reading had to stay between 4.5 and 15 gram-equivalents for half a second with a range of at most 1.5. That stability test lets the cube settle. It was fixed after 100 pilot attempts. The load cell supplied the completion score. The policy continued to receive images, joint positions and the instruction. A miss left it free to try another grasp until the 120 s limit. [§II-A](https://arxiv.org/pdf/2612.12567v1#page=2) · [§III-A–B, Fig. 2](https://arxiv.org/pdf/2612.12567v1#page=3)

Before comparing the schedules, one author checked phone video for every timeout in the two primary analyses. In all 108, the review found no cube resting in the bowl that the detector had missed. The author also audited 51 of the 408 detector stops in Study 3 and 23 of the 149 in Study 4, selecting stops with prespecified signal features and sampling others. Every checked stop showed a cube in the bowl. The video check therefore covered all timeouts and a subset of the declared completions. [§III-B](https://arxiv.org/pdf/2612.12567v1#page=3)

{% assign rig = page.figures[1] %}{% include paper-figure.html figure=rig lang="en" %}

Completion stopped the controller before it stopped the energy accounting. Any inference already running was allowed to finish and queued records were written. From policy start through that drain, a separate process polled the carrier board’s input power every 20 ms and integrated the readings by the trapezoid rule. This included the Jetson module, carrier, USB cameras and load-cell interface, with their baseline consumption. The motors used their own power supply. About 27 W continued to flow into the kit between model calls. Ending a run a few seconds earlier can therefore save energy even if the board’s average power during the shorter run increases. [§II-B–C](https://arxiv.org/pdf/2612.12567v1#page=2) · [Measurement boundary](https://arxiv.org/pdf/2612.12567v1#page=3)

## Findings

### A typical pair and a budget for all attempts

The preregistered study scheduled six rounds over 44 starting holes. Records from the first execution of 18 of the planned 264 pairs were lost. The authors ran the session again, then applied the retention rule and counted the 246 pairs whose first execution was on record. That left 492 attempts. For the primary statistic they took the energy difference within each pair, asynchronous minus blocking, then the median of the averages of every two differences, allowing each difference to be paired with itself. This Hodges–Lehmann estimate describes the typical shift. The 95% interval came from 10,000 resamples of starting holes, keeping each selected hole’s attempts together. [§III-C](https://arxiv.org/pdf/2612.12567v1#page=3) · [§III-D and §IV](https://arxiv.org/pdf/2612.12567v1#page=4)

| Study 3 on the physical SO101 | Blocking | Asynchronous |
| --- | ---: | ---: |
| Autonomous completions out of 246 attempts | 204 (193 first-pass, 11 after recovery) | 204 (191 first-pass, 13 after recovery) |
| Timeouts / other stops | 41 / 1 safety stop | 42 / 0 |
| Share of the contract’s total energy spent on timeouts | 43% | 51% |
| Mean energy per attempt, all 246 attempts | 1,518.3 J | 1,401.4 J |
| Total energy of all 246 attempts per autonomous completion | 1,830.9 J | 1,689.9 J |

In 193 of the 246 pairs the asynchronous attempt used less energy. The typical shift was −144.3 J, with a 95% interval of −174.4 to −112.5 J. The 49 pairs in which only one controller timed out had differences near plus or minus 3 kJ, roughly twenty times the typical shift. In 24 pairs only blocking timed out, putting the difference far below zero. In 25 only asynchronous timed out, putting it far above zero. Moving a small number of those pairs from one side to the other would change the mean appreciably. The mean paired difference was −116.9 J with a 95% interval from −292.1 to +58.5 J. The total-energy ratio of 0.923 likewise admitted both a saving and an increase, with a 95% interval of 0.815–1.039. Equal completion counts gave energy per completion the same point ratio, 0.923, and resampling gave it a wider interval of 0.765–1.116. [Table I and Fig. 3](https://arxiv.org/pdf/2612.12567v1#page=5)

{% assign pairs = page.figures[2] %}{% include paper-figure.html figure=pairs lang="en" %}

### Why removing waits helps a first-pass run and makes a timeout expensive

For 163 matched positions and noise sequences, **both** attempts succeeded on the first pass. In this subset, putting inference in parallel with motion shortened average duration from 28.8 to 21.8 s. Of those 7.00 s saved, 6.25 s came from the controller’s recorded wait state. Request counts were close at 15.58 versus 14.91. Mean energy fell 191.2 J, about 20%, even as time-weighted power rose from 32.81 to 34.58 W. These averages describe pairs selected by both outcomes. A deployment that has to budget for every cube also pays for retries, safety stops and timeouts. [Table III(a) and §V-A](https://arxiv.org/pdf/2612.12567v1#page=6)

The authors fitted a descriptive model to those 326 first-pass attempts. It assigns energy to elapsed seconds and adds an increment per inference request. They allowed the per-second coefficient to change after the board’s power outside calls rose by about 1.5 W from session 9. A request added an estimated 12.29 J above the duration term. Using the observed durations and counts, the fit attributed 163.6 J of the 191.2 J saving to the removed wait. In a timeout, both schedules ran to the same 120 s limit. Asynchronous execution issued 80.7 requests on average against 63.6 under blocking. Those extra calls accounted for about 210 J of the 219 J excess per asynchronous timeout in the model. The fit describes energy once the duration and request count are known. A robot facing a new starting position still has to find out whether the grasp will succeed. [§V-B and Table III](https://arxiv.org/pdf/2612.12567v1#page=6) · [§V-D](https://arxiv.org/pdf/2612.12567v1#page=7)

At the measured costs, a non-timeout averaged 1,034.8 J under blocking and 834.5 J under asynchronous execution. A timeout cost 3,935.9 and 4,154.8 J respectively. Holding those costs and the blocking timeout rate fixed, the advantage in average energy would disappear if the asynchronous timeout rate exceeded the blocking rate by 3.9 percentage points. Dividing total energy by autonomous completions moved the threshold to 2.7 points in a post hoc calculation, because an additional timeout also reduces the denominator. The observed difference was just +0.4 points, with a 95% interval of −5.3 to +6.4 points. Both thresholds lie inside that interval. In a post hoc position split, eight neighboring holes near the base accounted for 42 of the 83 timeouts. The arm repeatedly tried to grasp there until time ran out. A different distribution of starting positions could change the energy budget. [§IV-A](https://arxiv.org/pdf/2612.12567v1#page=4) · [Table I, §IV-D and Fig. 4](https://arxiv.org/pdf/2612.12567v1#page=5)

{% assign thresholds = page.figures[3] %}{% include paper-figure.html figure=thresholds lang="en" %}

The deadline itself sets the cost of a failure. In a registered sensitivity analysis the authors counted only the first 60 s of energy in runs that had timed out at 120 s, keeping the observed outcomes. The total-energy ratio fell to 0.878 with a 95% interval of 0.816–0.938. Charging through 90 s gave 0.903 (0.817–0.991). These rows show how much the result depends on paying for the closing stretch of retries. A controller that actually stops earlier would also forgo any later recoveries. [Table II and §IV-E](https://arxiv.org/pdf/2612.12567v1#page=6)

Study 4 changed the cost of a request by running the flow model at three or six integration steps. Each of 44 starting holes supplied four physical attempts, one per schedule and step count. The asynchronous-minus-blocking typical difference was −95.3 J at three steps and −113.8 J at six. Both intervals included zero, as did the interval for the interaction. This separately registered estimation study leaves open how changing inference cost affects the difference between schedules. [§VI and Table IV](https://arxiv.org/pdf/2612.12567v1#page=7)

## Further Analysis

For a deployment with repeated jobs, the accounting clock changes the question. The authors estimate that if a powered board waits for the next job at a fixed arrival rate, the shorter attempt mostly turns into extra standby time, and the additional requests would cost about 33 J per attempt under this model. [§VII](https://arxiv.org/pdf/2612.12567v1#page=7)

**Proposed check.** Repeat matched cube placements at fixed arrival times, meter the compute and servo supplies separately through the next job, and divide the combined energy of all attempts by the number of autonomous deposits. That would test whether the saving visible during active first-pass attempts survives in a continuously powered workcell. [Energy boundary and scope](https://arxiv.org/pdf/2612.12567v1#page=8)

### Related Papers

- [How Sys0.5 reacts when commands reach a robot hand late](/paper/p/2612.19876/)
- [How FlashRUA queues motions and monitors them locally](/paper/p/2612.13580/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 다음 동작을 계산하면서 움직이면 일찍 끝낼 수 있다. 반대로 파지에 실패해 제한 시간까지 재시도하면 같은 스케줄에서 inference를 더 많이 호출할 수 있다.
- **기여.** 저자들은 실물 SO101로 큐브를 집어 그릇에 넣는 동안 Jetson Thor에 들어오는 에너지를 측정했다. 그릇 아래 load cell이 두 실행 방식에 같은 완료 기준을 적용했다.
- **핵심 설계.** 큐브 시작 위치와 policy의 초기 noise 순서를 쌍마다 맞추고 action 주기를 50 ms로 고정했다. 성공·timeout 모두 종료 시점에 진행 중이던 마지막 inference까지 에너지에 포함했다.
- **검증.** 246쌍에서 비동기 실행과 blocking 실행 간 전형적인 에너지 차이는 −144.3 J였다. 양쪽 모두 재파지 없이 성공한 쌍에서는 평균 에너지가 945.0 J에서 753.8 J로 줄었다.
- **한계.** 전체 compute energy의 비동기/blocking 비율은 0.923이었고 95% 구간은 0.815–1.039였다. timeout이 전체 에너지의 절반가량을 썼다. 팔의 서보에는 별도 전원을 사용했다.

{% assign trace = page.figures[0] %}{% include paper-figure.html figure=trace lang="ko" %}

## 연구 질문과 통제 조건

### 다음 파지 명령을 계산하는 동안 팔은 무엇을 하나

Figure 1은 Study 3의 네 번째 세션, 일곱 번째 블록에서 실제로 수행한 두 번의 pick-and-place를 보여준다. 두 번 모두 SO101이 재파지 없이 큐브를 들어 그릇에 놓았다. 전력 파형 위의 가는 띠를 보면 어느 순간에 시간을 아꼈는지 알 수 있다. 빈 구간은 controller가 새 명령을 보내지 않고 기다린 시간이다. 파란 띠에는 모델을 호출할 때마다 빈 구간이 있다. 주황 띠에서는 처음 계산이 끝난 뒤 그릇에 큐브를 놓을 때까지 동작이 이어진다. 그동안에도 주황색 파형에는 전력 피크가 계속 나타난다. 모델이 계산하는 중에도 이미 확보한 명령을 보내 팔을 움직인 덕분에 시도가 짧아졌다. [Fig. 1, §II-B](https://arxiv.org/pdf/2612.12567v1#page=2)

SO101은 팔의 다섯 관절과 그리퍼 하나를 위치 제어한다. 작업자는 타공판의 지정된 구멍에 한 변 25 mm, 질량 6 g인 큐브를 같은 방향으로 놓는다. 목표물은 지름 125 mm인 그릇이다. 한 블록의 두 시도는 같은 구멍에서 출발하고 flow model에 넣는 초기 noise도 같은 순서로 뽑는다. 두 방식 모두 45개 원격조작 시연으로 2,000회 업데이트한 π0.5 checkpoint를 썼다. 시연 중 11개에는 첫 파지를 놓치거나 운반 도중 떨어뜨린 뒤 다시 잡는 행동이 들어 있었다. 실행 중 첫 파지를 놓쳐도 같은 policy가 다시 잡아 완료할 수 있었고, 저자들은 재파지 뒤 완료한 시도를 따로 표시했다. [§II-A](https://arxiv.org/pdf/2612.12567v1#page=2) · [§III-A](https://arxiv.org/pdf/2612.12567v1#page=3)

Policy가 한 번에 받는 입력은 전방·손목 카메라 영상, 측정한 관절 위치, 언어 지시다. 두 카메라는 640 × 480 영상을 초당 30장씩 보내고, policy에 넣을 때 여백을 채워 224 × 224로 맞춘다. Flow-matching model이 Gaussian noise에서 여섯 번 적분해 앞으로 보낼 명령 50행을 생성한다. 이 묶음이 action chunk다. 한 행에는 팔 다섯 관절과 그리퍼의 절대 목표 위치 여섯 개가 들어 있다. Controller는 chunk마다 30행을 쓰고, 명령을 보내는 동안에는 50 ms에 한 행씩 전송한다. 관절 가동 범위와 그리퍼 닫힘을 제한하는 규칙도 두 방식이 같다. Blocking 실행은 0번부터 29번 행을 보낸 뒤 다음 관측을 얻고 새 chunk를 요청한다. 답을 기다리는 동안 팔은 마지막 목표 위치를 유지하고, 그리퍼는 마지막 명령이 지정한 위치까지 계속 닫힐 수 있다. [§II-A–B](https://arxiv.org/pdf/2612.12567v1#page=2)

비동기 실행도 첫 chunk를 받을 때까지는 기다린다. 20번째 step에서 controller는 새 관측으로 두 번째 chunk를 요청하고, 그동안 팔은 첫 chunk의 남은 명령을 계속 실행한다. 30번째 step에서 교체할 때는 관측으로부터 열 주기가 지났으므로 새 chunk의 10번 행부터 시작해 39번 행까지 쓴다. 이후에도 30 step마다 교체한다. 열 주기에 해당하는 0.5초는 다음 chunk를 미리 요청하는 시간이다. Study 3에서 요청부터 응답까지 걸린 시간의 중앙값은 0.38초였고, 첫 chunk 이후에는 가장 늦은 응답도 교체 시각보다 79 ms 이상 일찍 도착했다. 늦으면 시도를 중단하도록 설계했지만 분석에 포함된 시도에서는 발생하지 않았다. 새 chunk를 계산할 때 그사이 팔에 보내기로 한 명령은 조건으로 주지 않았다. 두 실행 방식은 관측 시점과 실제로 사용하는 예측 구간도 서로 다르다. [§II-B](https://arxiv.org/pdf/2612.12567v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.12567v1#page=4)

### 큐브가 그릇에 들어간 시각과 전력 적분의 끝

그릇을 받친 지렛대가 load cell을 누르면 큐브 6 g이 이 장치에서 약 11 g 상당의 판독값으로 나타난다. 별도 프로세스가 초당 약 100회 하중을 읽고, 시도 시작 전 2초 평균을 뺀 다음 0.2초 창으로 평활화한다. 값이 0.5초 동안 4.5–15 g 상당 범위에 머물고 그 구간의 최댓값과 최솟값 차이가 1.5 g 상당 이하여야 완료 처리한다. 잠깐 튄 신호로 조기에 종료하는 일을 줄이도록 큐브가 가라앉을 시간을 준 것이다. 이 기준은 예비 시도 100회에서 정해 사전 등록했다. Load cell은 종료 판정에 쓰인다. Policy가 받는 관측은 영상·관절 위치·지시이며, 처음 파지를 놓쳐도 120초 제한 안에서 다시 잡을 수 있다. [§II-A](https://arxiv.org/pdf/2612.12567v1#page=2) · [§III-A–B, Fig. 2](https://arxiv.org/pdf/2612.12567v1#page=3)

두 실행 방식의 결과를 비교하기 전에 저자 한 명이 휴대전화 영상과 대조했다. 두 연구의 주분석에서 timeout으로 분류된 108회를 모두 확인했을 때, 큐브가 그릇에 놓였는데도 검출기가 놓친 경우는 없었다. 완료 신호가 뜬 경우에는 사전에 정한 신호 특성에 해당하는 시도와 나머지 중 표본을 골랐다. Study 3에서는 완료 신호 408회 중 51회, Study 4에서는 149회 중 23회를 확인했고 모두 그릇에 큐브가 있었다. 따라서 영상으로 검증한 범위는 timeout 전체와 자동 완료 일부다. [§III-B](https://arxiv.org/pdf/2612.12567v1#page=3)

{% assign rig = page.figures[1] %}{% include paper-figure.html figure=rig lang="ko" %}

완료 신호가 뜨면 controller가 명령 전송을 끝낸다. 에너지 측정은 한 단계 더 이어진다. 그 시점에 돌고 있던 inference가 끝나고 대기 중인 기록을 쓸 때까지가 한 시도에 든 비용이다. 별도 프로세스가 policy 시작부터 이 정리 구간 끝까지 carrier board 입력 전력을 20 ms마다 읽어 사다리꼴 공식으로 적분했다. Jetson 모듈과 carrier, USB로 전원을 받는 두 카메라와 load cell 인터페이스의 기본 소비전력도 포함한다. 서보는 별도 전원을 쓴다. 모델을 호출하지 않는 사이에도 키트에 약 27 W가 들어간다. 그래서 짧은 시도에서 측정한 평균 전력이 더 높아도 수 초 먼저 끝나면 총에너지는 줄어들 수 있다. [§II-B–C](https://arxiv.org/pdf/2612.12567v1#page=2) · [측정 경계](https://arxiv.org/pdf/2612.12567v1#page=3)

## 분석 결과

### 전형적인 한 쌍의 차이와 모든 시도를 감당할 예산

사전 등록한 Study 3은 44개 위치를 여섯 차례 돌며 264쌍을 수집하는 설계였다. 마지막 세션을 처음 진행할 때 18쌍의 기록이 유실됐다. 저자들은 세션을 다시 진행했지만 자료 보존 규칙에 따라 첫 실행 기록이 남아 있는 246쌍, 총 492회 시도를 주분석에 넣었다. 먼저 각 쌍에서 비동기 실행의 에너지에서 blocking 실행의 에너지를 뺀다. 이 차이값 중 두 개를 고르는 모든 조합에 대해 평균을 구한다. 같은 값을 두 번 고르는 조합도 포함한다. 이 평균들의 중앙값이 쌍별 변화의 전형적인 크기를 나타내는 Hodges–Lehmann 추정치다. 95% 구간은 큐브 위치를 단위로 10,000회 재표집해 구했다. 같은 구멍에서 반복한 시도들은 재표집할 때도 함께 들어간다. [§III-C](https://arxiv.org/pdf/2612.12567v1#page=3) · [§III-D, §IV](https://arxiv.org/pdf/2612.12567v1#page=4)

| 실물 SO101, Study 3 | Blocking | 비동기 |
| --- | ---: | ---: |
| 246회 중 자율 완료 | 204회 (첫 파지로 193회, 재파지 후 11회) | 204회 (첫 파지로 191회, 재파지 후 13회) |
| Timeout / 기타 중단 | 41회 / 안전 정지 1회 | 42회 / 0회 |
| 각 방식의 총에너지에서 timeout이 차지한 비중 | 43% | 51% |
| 전체 246회의 시도당 평균 에너지 | 1,518.3 J | 1,401.4 J |
| 전체 246회의 총에너지를 자율 완료 횟수로 나눈 값 | 1,830.9 J | 1,689.9 J |

246쌍 중 193쌍에서 비동기 실행이 더 적은 에너지를 썼다. 전형적인 차이는 −144.3 J이고 95% 구간은 −174.4~−112.5 J였다. 한쪽만 timeout에 걸린 49쌍에서는 차이가 약 ±3 kJ에 이르러 전형적인 차이의 약 스무 배였다. Blocking만 timeout인 24쌍은 차이를 음의 방향으로 크게 당기고, 비동기만 timeout인 25쌍은 양의 방향으로 크게 당긴다. 이처럼 큰 차이를 내는 쌍은 어느 쪽에 몇 개 더 생기느냐에 따라 전체 평균을 바꾼다. 실제 평균 차이는 −116.9 J였고 95% 구간은 −292.1~+58.5 J였다. 총에너지 비율은 0.923이었고 95% 구간은 0.815–1.039로 절감과 증가 양쪽을 포함했다. 두 방식의 완료 횟수가 똑같아 완료 한 건당 에너지 비율의 추정값도 총에너지 비율과 같은 0.923이었다. 완료 횟수까지 재표집에 따라 달라져 완료당 비율의 95% 구간은 0.765–1.116으로 더 넓었다. [Table I, Fig. 3](https://arxiv.org/pdf/2612.12567v1#page=5)

{% assign pairs = page.figures[2] %}{% include paper-figure.html figure=pairs lang="ko" %}

### 첫 파지로 성공하면 아낀 대기 시간이, timeout에서는 늘어난 호출 수가 두드러진다

양쪽 **모두** 첫 파지로 완료한 163쌍만 보면, 비동기 실행에서 평균 소요 시간이 28.8초에서 21.8초로 줄었다. 줄어든 7.00초 가운데 controller의 대기 상태가 줄어든 시간이 6.25초였다. 반면 평균 inference 요청 수는 15.58회와 14.91회로 비슷했다. 시간 가중 평균 전력은 32.81 W에서 34.58 W로 올랐어도 평균 에너지는 191.2 J, 약 20% 감소했다. 이 비교는 같은 위치·noise 순서에서 두 실행이 모두 첫 파지로 성공한 경우를 골라 얻었다. 모든 큐브를 처리할 에너지를 산정하려면 재파지나 안전 정지, timeout으로 끝난 시도도 비용에 들어간다. [Table III(a), §V-A](https://arxiv.org/pdf/2612.12567v1#page=6)

저자들은 이 326회 시도로 경과 시간에 비례하는 에너지와 inference 요청 한 번당 더해지는 에너지를 적합했다. 아홉 번째 세션부터 inference 사이의 전력이 약 1.5 W 올라간 점을 반영해 시간 계수는 전후 구간에 따로 두었다. 추정된 요청당 추가 비용은 12.29 J였다. 실측한 시간과 요청 수를 식에 넣으면 절감분 191.2 J 가운데 163.6 J가 대기 시간 단축에 해당한다. 반대로 timeout에서는 어느 쪽도 120초 전에 끝내지 못한다. 그동안 비동기 실행은 평균 80.7번, blocking은 63.6번 추론을 요청했다. 모형은 비동기 timeout이 더 쓴 219 J 중 약 210 J를 추가 요청에 배정했다. 이 모형의 입력인 소요 시간과 요청 수는 각 시도가 끝난 뒤에 안다. 새로운 큐브 위치에서 파지가 성공할지는 여전히 실행해 확인해야 한다. [§V-B, Table III](https://arxiv.org/pdf/2612.12567v1#page=6) · [§V-D](https://arxiv.org/pdf/2612.12567v1#page=7)

Timeout에 걸리지 않은 시도는 blocking에서 평균 1,034.8 J, 비동기에서 834.5 J를 썼다. Timeout 한 번에는 각각 3,935.9 J와 4,154.8 J가 들었다. 이 네 비용과 blocking의 timeout 비율을 고정한 채 비동기의 timeout 비율만 높여 보면, blocking보다 3.9%p 높을 때 시도당 평균 에너지가 같아진다. 자율 완료 한 건을 분모로 쓰는 사후 계산에서는 2.7%p에서 손익이 바뀐다. Timeout이 하나 늘면 더 많은 에너지를 쓰는 동시에 완료 건수도 하나 줄기 때문이다. 관측된 timeout 비율 차이는 +0.4%p였고 95% 구간은 −5.3~+6.4%p로 두 손익분기점을 모두 포함했다. 위치별 사후 분석에서는 베이스 근처의 이웃한 여덟 구멍에서 전체 timeout 83회 중 42회가 나왔다. 팔은 그곳에서 제한 시간까지 파지를 거듭 시도했다. 따라서 큐브를 어디에서 얼마나 자주 출발시키느냐도 총에너지의 해석에 영향을 준다. [§IV-A](https://arxiv.org/pdf/2612.12567v1#page=4) · [Table I, §IV-D, Fig. 4](https://arxiv.org/pdf/2612.12567v1#page=5)

{% assign thresholds = page.figures[3] %}{% include paper-figure.html figure=thresholds lang="ko" %}

실패 비용은 제한 시간을 어떻게 정했는지에도 달려 있다. 사전 등록한 민감도 분석에서 저자들은 120초째 timeout으로 끝난 시도의 결과 분류는 유지하고 첫 60초의 에너지만 반영했다. 이때 총에너지 비율은 0.878, 95% 구간은 0.816–0.938이었다. 90초까지 계산하면 0.903(0.817–0.991)이었다. 두 행은 끝까지 재시도한 시간에 비용을 얼마나 매기느냐에 따라 추정치가 움직이는 정도를 알려준다. 실제 controller가 더 일찍 종료하도록 바꾸면 그 이후에 재파지에 성공할 기회도 함께 사라진다. [Table II, §IV-E](https://arxiv.org/pdf/2612.12567v1#page=6)

Study 4는 한 번의 inference 비용을 바꾸기 위해 flow model의 적분 횟수를 3회와 6회로 나눴다. 44개 위치에서 두 실행 방식과 두 적분 횟수의 네 조합을 각 한 번씩 실물로 시험했다. 비동기−blocking 전형차는 3회 적분에서 −95.3 J, 6회에서 −113.8 J였다. 두 구간 모두 0을 포함했고, 적분 횟수에 따라 두 실행 방식의 차이가 얼마나 달라지는지를 나타내는 상호작용의 구간도 0을 포함했다. 별도로 사전 등록한 이 추정 실험만으로는 inference 비용을 낮추면 어느 스케줄이 얼마나 더 유리해질지 정하기 어렵다. [§VI, Table IV](https://arxiv.org/pdf/2612.12567v1#page=7)

## 추가 분석

작업이 계속 들어오는 현장에서는 언제까지 전력을 적분할지에 따라 질문이 달라진다. 저자들의 계산에 따르면 다음 작업이 정해진 시각에 도착하고 보드를 계속 켜 두는 조건에서는 일찍 끝낸 시간이 대부분 대기 시간으로 바뀌고, 추가 요청 비용만 남아 비동기 실행이 시도당 약 33 J를 더 쓸 수 있다. [§VII](https://arxiv.org/pdf/2612.12567v1#page=7)

**확인 제안.** 작업 도착 시각을 고정하고 같은 큐브 위치에서 두 방식을 반복해, 컴퓨팅 보드와 서보의 소비 에너지를 다음 작업이 시작될 때까지 각각 계측한 뒤 합산해 자율 완료 건수로 나눌 수 있다. 이 비교로 첫 파지에 성공한 시도에서 확인한 절감이 상시 전원을 쓰는 작업대에서도 유지되는지 검증할 수 있다. [측정 범위와 적용 한계](https://arxiv.org/pdf/2612.12567v1#page=8)

### 관련 논문

- [Sys0.5가 로봇 손의 명령 지연에 대응하는 방법](/paper/p/2612.19876/)
- [FlashRUA가 동작을 미리 쌓고 로봇에서 실행을 감시하는 방식](/paper/p/2612.13580/)
