---
description: "Ambient Diffusion Policy는 품질이 낮은 시연에서도 전체 경로나 짧은 동작을 배울 수 있는 구간을 찾는다. 잡음 단계에 따라 학습 데이터를 다르게 쓰는 이유를 살펴본다."
layout: post
title: "Ambient Diffusion Policy: Imitation Learning from Suboptimal Data in Robotics"
nav_exclude: true
section: paper
subcategory: briefs
date: 2026-06-11
last_modified_at: 2026-12-18
tags:
  - Korean
  - success-rate
  - diffusion-policy
  - scratch-training
  - training-data
language: ko
summary: "suboptimal / OOD robot demonstrations를 Diffusion Policy 학습에 그냥 섞지 않고, diffusion timestep에 따라 “쓸 수 있는 구간”을 제한해 유용한 global plan 또는 local motion primitive만 뽑아 쓰는 imitation learning 방법"
math: true
comments: true
comment_id: "paper-ambient-diffusion-policy"
permalink: /paper/briefs/ambient-diffusion-policy/
---

<aside class="series-preface" markdown="1">

- **Authors:** Adam Wei¹\*, Nicholas Pfaff¹†, Thomas Cohn¹†, Arif Kerem Dayı¹, Constantinos Daskalakis¹, Giannis Daras¹, Russ Tedrake¹
- **Affiliations:** ¹MIT, \*Corresponding author, †Equal contribution
- **Links:** [arXiv](https://arxiv.org/abs/2606.12365){:target="_blank" rel="noopener noreferrer"}, [Project Page](https://ambient-diffusion-policy.github.io/){:target="_blank" rel="noopener noreferrer"}
- **arXiv Submitted:** 2026-06-10

</aside>

## **Overview Figure**

![ambient_overview](/paper/briefs/images/ambient_overview.png)

## **Summary**

1. 기존 robot imitation learning에서는 high-quality target data가 부족하므로 suboptimal data, simulation data, task-mismatched data, large-scale heterogeneous robot dataset을 함께 co-training하는데, 단순 mixture training은 **좋은 signal과 나쁜 bias를 분리하지 못한다**.
2. 이 논문은 **작은 high-quality dataset $\mathcal{D}\_{p}$**와 **큰 suboptimal dataset $\mathcal{D}\_{q}$**가 있을 때, **$\mathcal{D}\_{q}$를 버리지 않으면서도 target distribution $p(A∣O)$의 Diffusion Policy denoiser를 더 잘 추정**하는 문제를 다룬다.
3. 핵심 아이디어는 여러 robot action datasets에서 관찰되는 spectral power law 때문에 diffusion process 안에서 **high noise는 low-frequency / global planning을, low noise는 high-frequency / local refinement를 담당한다**는 점이다.
4. 그래서 **suboptimal data는 모든 diffusion time에 쓰지 않고, $t \in [0, t\_{\text{max}}) \cup (t\_{\text{min}}, T]$에서만** 쓰며, **$\mathcal{D}\_{p}$는 모든 timestep에서 사용**한다.
5. noisy trajectory, sim-to-real gap, task mismatch, OXE-scale data mixture에서 주로 co-training / filtering baseline보다 좋은 성능을 보였고, finetuning 비교에서도 Ambient base policy가 더 유리한 경향을 보였다.


{% comment %}{% include comments.html %}{% endcomment %}

### 관련 논문

- [VLAMotor가 실패 궤적을 학습 데이터로 바꾸는 과정](/paper/briefs/vla-motor/)
- [World Value Models가 진행도로 시연을 선별하는 원리](/paper/briefs/wvm/)
