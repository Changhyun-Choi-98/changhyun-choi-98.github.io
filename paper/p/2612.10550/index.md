---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Dex-DAgger: Correcting Dexterous Hand Policies with a Compliant Active Leader Glove'
description: "Dex-DAgger lets an operator correct a robot hand through a compliant glove. On six real Sharpa Wave tasks, mean completion reached 0.69 versus 0.48 with full takeover."
paper_id: arxiv:2612.10550
permalink: /paper/p/2612.10550/
comment_id: paper-2612.10550
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Alvin Zhu
- Mengda Xu
- Yifan Hou
- Shenli Yuan
- Ken Goldberg
- Pieter Abbeel
- Linxi "Jim" Fan
- Yuke Zhu
affiliations:
- NVIDIA
- University of California, Berkeley
- University of Texas at Austin
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10550v1
aliases:
- Dex-DAgger
resource_links: []
summary: An active glove lets an operator correct a running policy and gradually hand control back. Across six real Sharpa Wave tasks, GR00T 2 averaged 0.29 at baseline, 0.48 with takeover DAgger, and 0.69 with compliant correction.
summary_ko: 정책이 계속 움직이는 동안 능동 장갑으로 편차를 교정하고 제어권을 매끄럽게 돌려준다. 실물 Sharpa Wave 여섯 과제에서 GR00T 2 평균 성공은 기본 0.29, takeover 0.48, 순응 교정 0.69였다.
paper_format: system
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.robot-learning
- contribution.system
- contribution.hardware
- collectionmethod.teleoperation
featured_tags:
- eefmodel.sharpa-wave
- modelname.gr00t-2
- contribution.hardware
- topic.dexterous-manipulation
conditions:
- label: GR00T 2 post-training · real dexterous corrections on two Sharpa Wave hands
  source: §3–4, Figs. 6–8
  tags:
  - methodrole.proposed-method
  - lineage.foundation-vla
  - trainstage.post-training
  - learning.imitation-learning
  - eefmodel.sharpa-wave
  - armcount.bimanual
  - evalenv.real-robot
  - metric.success-rate
  base_model: modelname.gr00t-2
- label: Compliant leader glove · human correction of policy motion
  source: Fig. 2, §3
  tags:
  - embodiment.wearable
  - stage.data-collection
  - control.impedance-control
  - datasource.robot-demonstrations
- label: Takeover correction and extra demonstrations · 20 additional episodes per task
  source: Fig. 6
  tags:
  - methodrole.baseline
  - evalenv.real-robot
  - eefmodel.sharpa-wave
  - metric.success-rate
figures:
- image: /paper/p/2612.10550/images/comparison.webp
  alt:
    en: Dex-DAgger — Bars compare mean end-to-end completion in the six physical tasks. All four methods use the same reporting scale.
    ko: Dex-DAgger · 여섯 실물 과제의 평균 end-to-end 성공률이다. 네 교정 조건을 같은 세로축에서 비교한다.
  caption:
    en: Bars compare mean end-to-end completion in the six physical tasks. All four methods use the same reporting scale.
    ko: 여섯 실물 과제의 평균 end-to-end 성공률이다. 네 교정 조건을 같은 세로축에서 비교한다.
  locator: Fig. 6 (author data, redrawn)
  source: https://arxiv.org/pdf/2612.10550v1#page=10
---

## At a Glance

- **Problem.** A hard takeover hides both the policy's intended command and the contact the hand is maintaining.
- **Contribution.** An active glove lets an operator correct a running policy and gradually hand control back.
- **Novelty.** A 16-DoF compliant leader conveys intended motion and contact. Corrective episodes are added to the initial demonstrations for retraining.
- **Evidence.** Across six real Sharpa Wave tasks, GR00T 2 averaged 0.29 at baseline, 0.48 with takeover DAgger, and 0.69 with compliant correction.
- **Limitation.** These results depend on a synchronized active leader and do not isolate a software-only tactile update.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

During card separation the leader continues to render the running policy's intended motion. The operator adjusts the motion while feeling contact and moves back toward the policy before hand-back. The corrective episode is retained with the original demonstrations to post-train GR00T 2. [Fig. 2](https://arxiv.org/pdf/2612.10550v1#page=4)

The policy continues to compute its desired hand pose during intervention. The glove renders a restoring force related to the difference, so the operator can feel the discrepancy while correcting it and returning control. The final experiment tests policies post-trained on ordinary additional demonstrations, takeover episodes or compliant corrections. The evaluation metric is subsequent end-to-end success. [pp. 3–7 §3, Figs. 2–3](https://arxiv.org/pdf/2612.10550v1#page=4)

## Operating Conditions

On a Tianji Marvin M6 with two Sharpa Wave hands, one round added 20 corrective episodes per task. Each method was evaluated in 20 trials per task. Adding the same number of ordinary demonstrations reached 0.30. Takeover correction on the synchronized glove reached 0.48. The reported 0.69 is mean end-to-end completion across six tasks. [pp. 8–12 Figs. 5–8, Table 2](https://arxiv.org/pdf/2612.10550v1#page=10)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Six physical tasks | initial / extra demos / takeover / compliant | 0.29 / 0.30 / 0.48 / 0.69 | [Fig. 6](https://arxiv.org/pdf/2612.10550v1#page=10) |

## Further Analysis

Matching episode count makes the effect of correction mode visible. Linking command discontinuity at hand-back to the subsequent outcome would show where compliant correction pays off. [pp. 8–12 Figs. 5–8, Table 2](https://arxiv.org/pdf/2612.10550v1#page=10)

### Related Papers

- [How Live Imitation updates a policy during human coaching](/paper/p/2612.16126/)
- [How SHEAR adds force feedback to assembly demonstrations](/paper/p/2612.16675/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람이 제어권을 완전히 넘겨받으면 정책이 의도한 관절 움직임과 물체 접촉을 느끼기 어렵다.
- **기여.** 정책이 계속 움직이는 동안 능동 장갑으로 편차를 교정하고 제어권을 매끄럽게 돌려준다.
- **핵심 설계.** 16자유도 장갑이 정책 의도와 환경 접촉을 순응 제어로 전달하고 교정 궤적을 원래 시연과 합친다.
- **검증.** 실물 Sharpa Wave 여섯 과제에서 GR00T 2 평균 성공은 기본 0.29, takeover 0.48, 순응 교정 0.69였다.
- **한계.** 전용 장갑과 동기화가 필요하다. 촉각만 소프트웨어로 추가했을 때의 효과는 분리되지 않는다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 구성

카드를 분리하는 동안 정책의 다음 관절 명령을 장갑으로 계속 보내 사람이 어느 방향으로 움직이려는지 느낀다. 사람의 수정과 접촉 피드백을 합성하고 정책에 가까워진 후 조작을 넘긴다. 교정이 포함된 전체 에피소드를 수집하고 원래 시연과 합쳐 GR00T 2를 다시 학습한다. [Fig. 2](https://arxiv.org/pdf/2612.10550v1#page=4)

조작자가 개입한 동안에도 원 policy가 원하는 손 자세를 계속 계산한다. 장갑의 복원력이 두 자세의 차이를 전달하므로 조작자는 동작을 고친 다음 원 policy에 제어를 돌려줄 수 있다. 실험은 단순 시연 추가, 즉시 takeover, 연속 교정으로 만든 훈련 데이터가 이후 단독으로 실행되는 policy에 주는 효과를 비교한다. [pp. 3–7 §3, Figs. 2–3](https://arxiv.org/pdf/2612.10550v1#page=4)

## 실행 조건과 결과

Tianji Marvin M6 양팔과 Sharpa Wave 양손으로 과제당 교정 20개를 한 번 추가했다. 평가도 과제당 20회였다. 같은 수의 추가 시연은 0.30, 같은 장갑에서 강제로 제어권을 바꾼 조건은 0.48이었다. 6개 과제의 평균 완주율과 개별 단계 성공을 구분한다. [pp. 8–12 Figs. 5–8, Table 2](https://arxiv.org/pdf/2612.10550v1#page=10)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 6과제 | 초기 policy / 시연 추가 / takeover / 연속 교정 | 0.29 / 0.30 / 0.48 / 0.69 | [Fig. 6](https://arxiv.org/pdf/2612.10550v1#page=10) |

## 추가 분석

교정 궤적의 수를 맞춘 비교 덕분에 데이터 양 이상의 차이를 볼 수 있다. 어떤 접촉 사건에서 손을 돌려받을 때 이득이 큰지는 인계 직전·직후 오차와 완주를 같은 시행에서 연결해야 한다. [pp. 8–12 Figs. 5–8, Table 2](https://arxiv.org/pdf/2612.10550v1#page=10)

### 관련 논문

- [Live Imitation이 사람의 지도 중에 정책을 갱신하는 방식](/paper/p/2612.16126/)
- [SHEAR가 조립 시연에 힘 피드백을 추가하는 방식](/paper/p/2612.16675/)
