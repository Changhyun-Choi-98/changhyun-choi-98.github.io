---
description: "Q-VGM은 π0.5가 수집한 궤적에서 행동 가치를 학습한다. Q 함수의 기울기를 잡음 제거 단계별 속도 보정 신호로 바꿔 VLA를 미세조정하는 원리를 설명한다."
layout: post
title: "Q-VGM: Q-Guided Value-Gradient Matching for Flow-Matching VLA Policies"
nav_exclude: true
section: paper
subcategory: briefs
date: 2026-06-09
last_modified_at: 2026-12-18
tags:
  - Korean
  - VLA
  - success-rate
  - fine-tuning
  - auxiliary-module-training
language: ko
summary: "few-shot SFT된 π0.5 flow-matching VLA를 고정된 self-rollout buffer와 learned Q-critic의 action-gradient로 offline RL fine-tuning하되, Q-gradient를 terminal action label이 아니라 denoising-time residual velocity supervision으로 바꾸어 학습"
math: true
comments: true
comment_id: "paper-q-vgm"
permalink: /paper/briefs/q-vgm/
---

<aside class="series-preface" markdown="1">

- **Authors:** Ziqian Wang¹², Jiayu Sun³, Xingjian Mao¹, Minqian Wang¹², Yao Mu¹†
- **Affiliations:** ¹Shanghai Jiao Tong University, ²University of Michigan, Ann Arbor, ³University of Electronic Science and Technology of China, †Corresponding author
- **Links:** [arXiv](https://arxiv.org/abs/2606.08015){:target="_blank" rel="noopener noreferrer"}
- **arXiv Submitted:** 2026-06-06

</aside>

## **Overview Figure**

![qvgm_overview](/paper/briefs/images/qvgm_overview.png)


![qvgm_overview_2](/paper/briefs/images/qvgm_overview_2.png)

## **Summary**

1. 기존 flow-matching VLA policy는 continuous action chunk를 잘 생성하지만, **policy-gradient RL에는 tractable action likelihood가 없고**, **direct Q-maximization**은 multi-step denoising chain 전체로 critic gradient를 backpropagate해야 해서 **VLA scale에서 불안정**하다는 문제가 있다.
2. 이 논문은 pretrained / few-shot-SFT $\pi\_{0.5}$ VLA를 추가 expert demonstration 없이 **self-generated rollout data만으로** task success가 높아지도록 **offline value-guided fine-tuning**하는 문제를 다룬다.
3. 핵심 아이디어는 **learned Q-function의 action-space gradient $\nabla\_{A}Q(s, A)$를 clean action에서만 쓰는 것이 아니라, denoising 중간 상태마다 value-improved clean-action estimate를 만들고 이를 residual velocity target으로 변환해 flow action expert를 학습**시키는 것이다.
4. 구체적으로는 frozen VLM/RLT feature 기반의 **action-sensitive [Cal-QL](https://arxiv.org/abs/2303.05479){:target="_blank" rel="noopener noreferrer"} critic을 먼저 학습**하고, 이후 **각 denoising state에서 frozen base velocity로 clean-action estimate를 만든 뒤 Q-gradient ascent, keep-best selection, gated residual velocity matching**을 수행한다.
5. LIBERO 평균 성공률은 75.0% → 92.5%, RoboTwin 2.0은 76.4% → 87.2%, real robot tabletop tasks는 40.0% → 67.5%로 개선되며, 같은 backbone / 같은 critic을 쓰는 test-time Q-selection, Q-guidance, Q-distillation, Diffusion-QL보다 높은 성능을 보인다.



{% comment %}{% include comments.html %}{% endcomment %}

### 관련 논문

- [FlowDPG가 전체 ODE 역전파 없이 정책을 갱신하는 방법](/paper/briefs/flowdpg/)
- [물체 자세로 기본 VLA 명령을 보정하는 잔차 강화학습](/paper/briefs/object-centric/)
