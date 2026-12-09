---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Kinex: One Self-Improving Agent for Every Robot'
paper_id: arxiv:2612.12448
permalink: /paper/p/2612.12448/
comment_id: paper-2612.12448
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Chenxiao Gao
- Rushi Qiang
- Haitong Ma
- Yizhou Zhao
- Huijie Tang
- Yuyang Zhang
- Lening Li
- Na Li
- Bo Dai
affiliations:
- Georgia Institute of Technology
- Harvard University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12448v1
aliases:
- Kinex
resource_links:
- label: Project
  url: https://kinex-agent.org/
- label: Kinex runtime
  url: https://github.com/stacx-lab/kinex
- label: HandsOn adapter
  url: https://github.com/stacx-lab/kinex-sim/blob/cf8bf8a1b9e639500cce92b81e6f0fb35f083718/docs/handson.md
summary: Kinex refines executable robot programs in simulation and deploys the selected program on hardware. On physical bowl stacking, the interactive and frozen programs both solved all three layouts. Mean completion time was 217.0 and 69.3 seconds, respectively.
summary_ko: Kinex는 로봇을 관측하고 움직이는 프로그램을 시뮬레이션에서 고친 뒤 같은 프로그램을 실물에 넘긴다. 실물 양팔 그릇 포개기에서 대화형과 동결 프로그램이 각각 3/3 성공했고 평균 시간은 217.0초와 69.3초였다.
paper_format: system
paper_tags:
- domain.robotics
- topic.agentic-robotics
- system.code-as-policy
- contribution.system
- agent.skill-library
- agent.code-generation
- system.rua
- execution.asynchronous-inference
- release.open-code
featured_tags:
- topic.agentic-robotics
- system.code-as-policy
- contribution.system
- agent.skill-library
conditions:
- label: Physical bimanual bowl stacking and bottle standing
  source: Fig. 13, Table 2
  tags:
  - evalenv.real-robot
  - armcount.bimanual
  - eef.parallel-gripper
  - execution.closed-loop
  - metric.success-rate
  - metric.latency
  - agent.tool-use
- label: RoboDojo zero-shot and RoboCasa skill-library experiments
  source: Table 1, Fig. 8
  tags:
  - evalenv.simulation
  - bench.robodojo
  - bench.robocasa365
  - agent.skill-library
  - metric.success-rate
- label: HandsOn supported simulator adapter, separate from Table 2 trials
  source: Appendix A, Table 4 and Kinex-Sim HandsOn documentation
  tags:
  - bench.handson
  - eefmodel.wuji-hand
  - eef.dexterous-hand
  - morphology.five-finger
  - evalenv.simulation
figures:
- image: /paper/p/2612.12448/images/figure-5.webp
  alt:
    en: Follow one execution request through its next observation while placing a cube in a tray.
    ko: 큐브를 트레이에 옮기는 한 실행 요청이 다음 관측으로 이어지는 순서를 읽는다.
  caption:
    en: Follow one execution request through its next observation while placing a cube in a tray.
    ko: 큐브를 트레이에 옮기는 한 실행 요청이 다음 관측으로 이어지는 순서를 읽는다.
  locator: Figure 5
  source: https://arxiv.org/pdf/2612.12448v1#page=5
- image: /paper/p/2612.12448/images/figure-14.webp
  alt:
    en: Dots are candidate bowl-stacking programs. The labeled fractions refer to held-out seeds.
    ko: 점은 그릇 포개기 프로그램 후보이며 분수는 별도 평가 시드의 성공 수다.
  caption:
    en: Dots are candidate bowl-stacking programs. The labeled fractions refer to held-out seeds.
    ko: 점은 그릇 포개기 프로그램 후보이며 분수는 별도 평가 시드의 성공 수다.
  locator: Figure 14
  source: https://arxiv.org/pdf/2612.12448v1#page=15
---

## At a Glance

- **Problem.** Repeated calls to a model can leave the robot waiting between movements it already knows how to perform.
- **Contribution.** Kinex refines executable robot programs in simulation and deploys the selected program on hardware.
- **Novelty.** ROS 2 devices, an asynchronous runtime and callable skills share a time interface across simulation and hardware.
- **Evidence.** On physical bowl stacking, the interactive and frozen programs both solved all three layouts. Mean completion time was 217.0 and 69.3 seconds, respectively.
- **Limitation.** Hardware evidence covers three layouts per task. The authors provide a Wuji/HandsOn interface, while the reported timing experiment used YAM grippers.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

On bowl stacking, a program reads cameras and arm state, issues asynchronous motion requests, and chooses when to inspect the scene again. The device clock follows simulated physics even if simulation runs slowly. One request can therefore contain several movements with feedback between them. [§4.1, Fig. 7](https://arxiv.org/pdf/2612.12448v1#page=8)

Five program candidates were tested per round. Development layouts guided six rounds of revision. On separate simulation seeds, the selected program improved from 3/5 at round three to 5/5 at round six. The frozen program then ran on hardware with no model calls. In the separate Code-as-Skill experiment, a running model could call a learned library. [§5.4, Figs. 13–14](https://arxiv.org/pdf/2612.12448v1#page=14)

## Operating Conditions

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Physical bowl stacking | Physical I2RT YAM bowl stacking had the same 3/3 success under OpenRUA, interactive Kinex and frozen Kinex. Mean wall time was 319.1, 217.0 and 69.3 seconds. Frozen execution also recorded 69.3 seconds of motion and no runtime model charge. | [Table 2](https://arxiv.org/pdf/2612.12448v1#page=15) |
| Physical bottle standing; simulator library | All three solved bottle standing in 3/3 layouts. Mean wall times were 574.5, 396.0 and 122.6 seconds. The 41% to 82% RoboCasa improvement belongs to the separately learned skill-library condition. | [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15) · [Fig. 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Model waiting accounted for a large share of elapsed time on these layouts. Execution timing excludes the search that produced the program. Reporting development cost alongside deployment latency would make the tradeoff measurable. [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15) · [Fig. 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11)

The public Kinex-Sim tree contains the HandsOn Wuji robot profiles and native-worker documentation. That documents access to the interface. Table 2 supplies hardware timing on the YAM platform. [Release](https://github.com/stacx-lab/kinex)

**Proposed check.** Evaluate frozen and interactive programs on the same unseen initial states with the same sensing access. Record paired success, episode time and the 95th percentile of observation-to-command latency.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 접촉할 때마다 모델 응답을 기다리면 로봇이 이미 할 수 있는 다음 동작도 늦어진다.
- **기여.** Kinex는 로봇을 관측하고 움직이는 프로그램을 시뮬레이션에서 고친 뒤 같은 프로그램을 실물에 넘긴다.
- **핵심 설계.** ROS 2 장치, 비동기 실행기, 호출 가능한 skill을 나누고 시뮬레이션 시간과 실물 시간을 같은 인터페이스로 읽는다.
- **검증.** 실물 양팔 그릇 포개기에서 대화형과 동결 프로그램이 각각 3/3 성공했고 평균 시간은 217.0초와 69.3초였다.
- **한계.** 실물에서 시험한 배치는 과제당 세 개다. Wuji Hand용 연결은 제공되지만 같은 시간 단축이 보고된 실험은 YAM 그리퍼였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

예를 들어 그릇을 포개는 프로그램은 장치에서 카메라와 팔 상태를 읽고, 동작을 비동기로 요청한 뒤 다음 관측 시점을 직접 정한다. 시뮬레이션이 느려져도 대기 시간이 물리 진행과 맞도록 장치가 공통 world clock을 노출한다. 여러 동작을 한 번의 요청 안에서 실행할 수 있다. [§4.1, Fig. 7](https://arxiv.org/pdf/2612.12448v1#page=8)

저자들은 한 라운드에 후보 프로그램 다섯 개를 시뮬레이션에서 평가했다. 여섯 라운드 동안 개발 배치에 맞춰 수정했고, 별도 시드에서는 3라운드 3/5에서 6라운드 5/5가 됐다. 선택한 코드를 동결해 실물에서 추가 모델 호출 없이 실행했다. Code-as-Skill 실험에서는 별도 라이브러리를 배워 모델이 실행 중 호출한다. [§5.4, Figs. 13–14](https://arxiv.org/pdf/2612.12448v1#page=14)

## 실행 조건과 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 실물 그릇 포개기 | 실물 I2RT YAM 두 팔의 그릇 포개기에서 OpenRUA·Kinex Basic·동결 프로그램이 모두 3/3 성공했다. 평균 완료 시간은 319.1·217.0·69.3초였다. 마지막 조건의 motion time도 69.3초였고 실행 중 모델 요금은 없었다. | [Table 2](https://arxiv.org/pdf/2612.12448v1#page=15) |
| 실물 병 세우기와 시뮬레이터 라이브러리 | 병 세우기도 세 조건 모두 3/3이었다. 평균 시간은 574.5·396.0·122.6초다. RoboCasa의 41%→82%는 다른 실험의 Code-as-Skill 라이브러리 결과다. | [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15) · [Fig. 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

세 배치에서는 모델의 대기 시간이 큰 비용이었고, 실행 시간만으로는 프로그램을 찾는 데 든 비용을 알 수 없다. 이 비교에서 얻을 수 있는 설계는 프로그램 작성 비용과 배포 중 관측·동작 시간을 각각 재는 것이다. [Table 2, p. 15](https://arxiv.org/pdf/2612.12448v1#page=15) · [Fig. 8, p. 11](https://arxiv.org/pdf/2612.12448v1#page=11)

공개 Kinex-Sim 트리에는 HandsOn Wuji 프로필과 native worker 문서가 있다. 이는 연결 가능한 환경의 근거다. 실물 시간 측정은 표 2의 YAM 조건이다. [공개 자료](https://github.com/stacx-lab/kinex)

**확인 제안.** 동일한 미지 초기 상태에서 같은 감각 입력을 제공한 동결 코드와 대화형 정책을 짝지어 성공률, 에피소드 시간, 관측 후 명령까지의 P95를 측정한다.
