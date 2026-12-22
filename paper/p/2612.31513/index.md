---
layout: paper-brief
nav_exclude: true
section: paper
title: "Neural Deformable Optimizer"
description: "NeDO simulated a jacket over a dress at 64.98 effective FPS with no intersections. Why did the same five iterations fail during a breakdancing sequence?"
paper_id: "arxiv:2612.31513"
permalink: /paper/p/2612.31513/
comment_id: "paper-2612.31513"
date: 2026-12-22
published_on: 2026-11-18
language: en
comments: true
authors: ["Jingyu Zhou", "Chenyang Zhou", "Junjie Cao", "Miles Macklin", "Anka He Chen"]
affiliations: ["Dalian University of Technology", "NVIDIA"]
venue: "arXiv preprint · cs.GR, cross-listed in cs.RO on 2026-12-22"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.31513v1
aliases: ["NeDO"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.31513v1
  - label: Project
    url: https://zhoujingyu.com/nedo/
  - label: Code and checkpoints
    url: https://github.com/zhojyu/nedo
summary: "NeDO learns one step of a cloth solver so it can revise a move after a collision filter shortens it. Five iterations kept a jacket and dress free of intersections at 64.98 effective FPS but failed during breakdancing."
summary_ko: "NeDO는 천의 각 정점을 한 번에 얼마나 옮길지 학습하고, 충돌을 막기 위해 이동을 줄이면 그 위치에서 다시 계산한다. 재킷과 원피스는 5회 반복으로 교차 없이 유효 64.98 FPS를 냈지만 브레이크댄스에서는 더 많은 반복이 필요했다."
paper_format: method
paper_tags: [domain.optimization, domain.machine-learning, domain.physical-ai, topic.scientific-ml, contribution.method, contribution.model, contribution.simulator, object.deformable-object, goal.compute-efficiency, goal.robustness, goal.generalization]
featured_tags: [contribution.simulator, object.deformable-object, backbone.gnn, mechanism.iterative-refinement, evalenv.simulation]
conditions:
  - label: "NeDO · incremental potential after one update on 15 single-layer garments and 56 motions"
    source: "§3.3, Eq. 12, §4, Appendices A–B, Fig. 17"
    tags: [methodrole.proposed-method, backbone.gnn, backbone.mlp, learning.unsupervised-learning, metric.training-time, repro.hyperparameters]
  - label: "NeDO · PyTorch and Warp cloth simulation with DAT on Two layers and Breakdancing"
    source: "§§3.1–3.2, 4.3, Table 1, Figs. 4 and 13, Appendices B–C"
    tags: [methodrole.proposed-method, evalenv.simulation, mechanism.iterative-refinement, inference.multi-step, acceleration.compilation, backbone.gnn, metric.throughput, metric.latency, probe.stress-test]
  - label: "ContourCraft, SENC and ClothTransformer · one-shot garment predictions"
    source: "§4.3, Table 1, Fig. 13 and Appendix D, Fig. 21"
    tags: [methodrole.baseline, evalenv.simulation, inference.single-step, metric.throughput]
  - label: "VBD and GIPC · iterative garment solvers"
    source: "§4.3, Table 1, Fig. 13"
    tags: [methodrole.baseline, evalenv.simulation, mechanism.iterative-refinement, metric.throughput]
  - label: "NeDO · time to reduce the relative residual with DAT"
    source: "§4.4, Fig. 14"
    tags: [methodrole.proposed-method, evalenv.simulation, ablation.compute-matched, metric.latency]
  - label: "Block-Jacobi, L-BFGS, Newton-CG and VBD · relative residual against wall time"
    source: "§4.4, Fig. 14"
    tags: [methodrole.baseline, evalenv.simulation, ablation.compute-matched, metric.latency]
  - label: "Input history, scale and graph aggregation · four validation sequences"
    source: "§4.6, Tables 2 and 4, Appendix E"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, metric.energy]
  - label: "Fixed NeDO weights · friction coefficients and iteration counts on a two-layer outfit"
    source: "Appendix D, Figs. 19 and 25"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, metric.throughput]
  - label: "NeDO · simulated Franka arm folding a shirt"
    source: "§4.2, Fig. 8, Table 3"
    tags: [methodrole.proposed-method, evalenv.simulation, topic.robot-manipulation, task.folding, armcount.single-arm, embodiment.fixed-base-arm, scenario.tabletop, protocol.qualitative-demo, metric.throughput, metric.latency, unseen.unseen-task]
  - label: "NeDO · unseen material parameters and volumetric deformation without retraining"
    source: "§§4.2 and 4.5, Figs. 10–12, 15–16 and 27"
    tags: [methodrole.proposed-method, evalenv.simulation, exposure.zero-shot, unseen.unseen-material, probe.stress-test, metric.rmse]
  - label: "Standalone release · training, pretrained weights, configuration files and example scenes"
    source: "Author repository zhojyu/nedo at 7fdfb8c, README, checkpoints, examples/configs, train.py and environment.yml"
    tags: [release.open-code, release.open-weights, release.training-code, release.simulator-assets, release.demo-video, repro.environment-spec, repro.hyperparameters]
figures:
  - image: /paper/p/2612.31513/images/dat-dance.png
    alt:
      en: "A dancer in yellow and blue at one-second intervals, simulated by ContourCraft, VBD and NeDO with the same collision filter."
      ko: "동일한 충돌 필터를 쓴 ContourCraft, VBD, NeDO가 1초 간격으로 보여 주는 무용수의 노란 옷과 파란 옷."
    caption:
      en: "Follow the blue fabric across the last three columns. In the top row it stretches away from the body. The other two solvers keep updating the cloth after the filter limits a move."
      ko: "마지막 세 열에서 파란 천을 따라가 보자. 맨 위에서는 몸에서 멀어지며 늘어나고, 아래 두 행에서는 필터가 이동을 제한한 뒤에도 solver가 위치를 계속 고쳐 몸을 따라간다."
    locator: "Fig. 21 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.31513v1#page=14
  - image: /paper/p/2612.31513/images/optimizer.png
    alt:
      en: "A blue branch computes vertex directions and an orange branch updates a shared scale. The filtered move feeds the next gradient."
      ko: "파란 경로는 정점별 방향을, 주황 경로는 공통 scale을 계산한다. 이동을 제한하고 나면 바뀐 위치로 gradient를 다시 구한다."
    caption:
      en: "Trace the bottom arrow from Update to Gradient. The solver can make another proposal for the same instant after Divide and Truncate has changed the first one."
      ko: "Update에서 Gradient로 돌아가는 맨 아래 화살표를 보자. Divide and Truncate가 첫 이동을 줄여도 같은 시점에서 다음 이동을 다시 제안할 수 있다."
    locator: "Fig. 4 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.31513v1#page=4
  - image: /paper/p/2612.31513/images/garment-comparison.png
    alt:
      en: "Ten solver settings for Two layers and Breakdancing, with times printed under the failed simulations."
      ko: "Two layers와 Breakdancing을 열 가지 조건으로 계산한 결과와 각 실패 시점."
    caption:
      en: "Compare the two rightmost columns. In the lower row the five-iteration run ends at 11.63 s. The twenty-iteration run shows the inverted pose at 26.33 s."
      ko: "오른쪽 끝 두 열을 비교해 보자. 아래 행에서 5회 반복은 11.63초에 멈췄고, 20회 반복은 26.33초에 몸을 거꾸로 세운 장면까지 보여 준다."
    locator: "Fig. 13 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.31513v1#page=8
---

## At a Glance

- **Problem.** A collision filter can stop a sleeve from passing through an arm. If the simulator predicts the whole frame in one pass, the sleeve can get stuck where the filter stopped it.
- **Contribution.** Neural Deformable Optimizer (NeDO) learns a single update so the solver can try another move within the same physical time step.
- **Novelty.** A graph neural network reads two energy gradients and the last displacement. The energy after the proposed move supplies the training loss.
- **Evidence.** On a jacket over a dress, five iterations per step gave zero intersecting triangle pairs at 64.98 effective FPS. Vertex Block Descent averaged 294.18 cloth–body intersections per frame at 12.12 FPS.
- **Limitation.** Five iterations failed on a breakdancer. Twenty finished the sequence at 21.55 effective FPS.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What happens after the filter stops a move?

Watch the dancer kick at three seconds. The yellow dress has to rise with one thigh while the blue fabric follows the turning shoulders. All three rows in [Figure 21](https://arxiv.org/pdf/2612.31513v1#page=14) use Divide and Truncate (DAT), a geometric filter that shortens displacements to keep surfaces from crossing. By seven seconds the clothes have come off in the top row. Why does the same filter work in the other two?

ContourCraft predicts the next frame in one pass. Suppose a patch of cloth needs to slide around the leg, but the proposed path cuts through it. Truncation stops that motion early. The frame ends there. As the dancer turns, nearby patches keep moving and the fabric stretches. Vertex Block Descent (VBD) and NeDO can both use the remaining iterations to look for another way around the leg. Both garments stay on throughout this dance. [Contact handling, §2](https://arxiv.org/pdf/2612.31513v1#page=3) · [Dance sequence, Appendix D](https://arxiv.org/pdf/2612.31513v1#page=13)

### What the network sees at one vertex

The simulator stores positions and velocities for N vertices in two 3 × N arrays. Under gravity g alone, a step of duration h would take the cloth to Y = Xₜ + hVₜ + h²g. Implicit Euler finds the next positions by minimizing an **incremental potential** G. It charges a mass-weighted squared distance from Y divided by 2h², plus the energy of stretching, bending, contact and friction. To start the search, VBD’s initialization adjusts the gravity contribution at each vertex using its previous acceleration along gravity. [Equation 1](https://arxiv.org/pdf/2612.31513v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.31513v1#page=4)

As a dress vertex approaches a triangle on the leg, the gap d can fall below the activation distance r. The contact penalty then grows as k(r − d)³. The absolute derivative with respect to d gives the normal load for a smoothed Coulomb model that penalizes sliding. Edge pairs use the same contact rule. The friction coefficient thus affects the gradient without entering the network directly. [Equation 10](https://arxiv.org/pdf/2612.31513v1#page=4) · [Equation 13](https://arxiv.org/pdf/2612.31513v1#page=12)

{% assign update_diagram = page.figures[1] %}
{% include paper-figure.html figure=update_diagram lang="en" %}

1. **Read the history.** Each vertex contributes three 3D vectors. Divide the current and previous gradients by the same root mean square of the current gradient over the mesh. Divide the previous displacement by the scale carried into this iteration. Initially both history vectors are zero and the scale is 0.0001.
2. **Choose a direction.** A shared multilayer perceptron maps the nine inputs to 96 features. Average the features of immediate mesh neighbors, transform that average and add it to the vertex features. A direction head reads the result after layer normalization.
3. **Set the distance.** A second head predicts a scalar ℓ from the mean feature across the mesh. Multiplying the old scale by exp(ℓ) gives a shared positive scale. Its product with each direction gives one candidate 3D displacement per vertex.
4. **Apply the filter.** Starting with surfaces that do not intersect, DAT limits the candidate motion. NeDO recomputes the gradient at the filtered positions before it proposes another move for the same time step. After K iterations the solver commits the positions, advances time and carries the history forward. [Figure 4 and Equations 3–11](https://arxiv.org/pdf/2612.31513v1#page=4)

Moving the animated leg introduces another way for the surfaces to cross. The authors can model the body as a deformable surface with springs pulling it toward the prescribed pose. The same network then updates cloth and body together, and DAT filters their joint motion. A blocked update can leave the body short of its target pose for that step. [Animated body, §3.2](https://arxiv.org/pdf/2612.31513v1#page=5) · [Limitations, §5](https://arxiv.org/pdf/2612.31513v1#page=9)

### Learning from an unfinished simulation

Training pairs 15 single-layer garments with motions drawn from 56 sequences. Each of 12 simulation instances gets material parameters, a friction coefficient and a fixed budget of 10, 20 or 30 iterations per step. Each training update samples eight instances, advances each by one iteration and averages G at the proposed positions. Backpropagation covers only that iteration. The authors normalize backward gradients separately for each instance before averaging parameter gradients. Each simulation returns to the pool where it left off. [Equation 12](https://arxiv.org/pdf/2612.31513v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.31513v1#page=11)

Draping a garment onto an initial pose can leave intersections. DAT needs a clean starting state, so training omits it. The cubic penalty stays differentiable even then, although the authors caution that it gives incorrect forces for cloth pairs that already cross. The 113,574 parameters learn from this energy without reference trajectories. The [paper](https://arxiv.org/pdf/2612.31513v1#page=5) reports 98 minutes of training on one RTX 4090. The [authors’ release](https://github.com/zhojyu/nedo/blob/7fdfb8c074c44d8257089f992e37cb431ed58933/README.md#pretrained-checkpoint) revises that figure to 48 minutes 47 seconds for the December 5 checkpoint after 500,000 updates.

## Evidence

### Which motions fit into a five-iteration budget?

In the authors’ Two layers scene, a character walks up and down stairs wearing a jacket over a dress. Breakdancing adds tumbling and an inverted pose in a hoodie, top and shorts. These scenes use the same trained network. Each row below uses a 1/300 s step. Five such steps advance one 1/60 s frame, so five iterations per step mean 25 network calls per frame. Effective FPS counts how many such frames the GPU simulates per wall-clock second. [Two layers](https://arxiv.org/pdf/2612.31513v1#page=18) · [Breakdancing](https://arxiv.org/pdf/2612.31513v1#page=16) · [Timing, §4](https://arxiv.org/pdf/2612.31513v1#page=5)

[Table 1](https://arxiv.org/pdf/2612.31513v1#page=7) reports mean intersecting triangle pairs per frame within a garment, between layers and against the body. A failed run has no comparable average. GIPC is a numerical solver that uses a barrier energy to resist contact penetration.

| Simulation | Solver and iterations | Self | Layers | Body | Effective FPS |
| --- | --- | --- | --- | --- | --- |
| Two layers | VBD, 5 | 0 | 0 | 294.18 | 12.12 |
| Two layers | VBD, 20 | 0 | 0 | 2.28 | 4.67 |
| Two layers | GIPC | 0 | 0 | 0 | 0.282 |
| Two layers | NeDO, 5 | 0 | 0 | 0 | 64.98 |
| Two layers | NeDO, 20 | 0 | 0 | 0 | 28.40 |
| Breakdancing | VBD, 5 and 20 | Failed | — | — | — |
| Breakdancing | GIPC | 0 | 0 | 0 | 0.134 |
| Breakdancing | NeDO, 5 | Failed | — | — | — |
| Breakdancing | NeDO, 20 | 0 | 0 | 0 | 21.55 |

On the stairs, moving from five to twenty iterations more than halved NeDO’s throughput without changing any of the three counts. For the dancer, the cloth locked during rapid inverted motion and the five-iteration run produced a numerical failure at 11.63 seconds. With twenty iterations NeDO completed Breakdancing with zero intersections at 21.55 effective FPS. GIPC also finished cleanly at 0.134 FPS. Completing the sequence and keeping up with a 60 Hz display are separate tests. [§4.3](https://arxiv.org/pdf/2612.31513v1#page=7) · [Failure times](https://arxiv.org/pdf/2612.31513v1#page=8)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="en" %}

How did shorter steps affect one-shot models? On Two layers, ContourCraft averaged 0.78 self-intersections per frame at its original 1/30 s. Retraining at 1/300 s raised that count to 1,343.35 and the clothes slid off at 1.13 seconds. Retrained SENC lost them at 8.90 seconds. This comparison changes training along with the time step. [Training conditions, §4.3](https://arxiv.org/pdf/2612.31513v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.31513v1#page=7)

### Does the solver get closer to the physical solution?

Across four validation sequences the authors divide the final gradient norm by its initial value. Smaller values mean less imbalance remains under the specified energy. The mean ratio rose from 0.046 to 0.091 without the previous gradient, 0.198 without the last displacement and 0.634 for a single prediction. Removing neighbor aggregation gave 0.056. Here the displacement history mattered more than one round of communication between vertices. [Table 2](https://arxiv.org/pdf/2612.31513v1#page=9)

With DAT on every solver, NeDO and Newton-CG reduce the residual at similar rates per iteration. At equal wall time the authors report a roughly hundredfold smaller residual than VBD and a ten-thousandfold smaller one than Newton-CG. An iteration takes 0.37 ms for NeDO and 2.43 ms for VBD. Both pay for collision detection. On Two layers that alone takes 53.5% of NeDO’s time, versus 15.8% for the network. [Figure 14](https://arxiv.org/pdf/2612.31513v1#page=8) · [Timing, §4.4](https://arxiv.org/pdf/2612.31513v1#page=7) · [Figure 18](https://arxiv.org/pdf/2612.31513v1#page=12)

The solution also depends on the friction coefficients. The authors vary cloth–cloth and cloth–body friction together, always using the same coefficient for both. At 0.1 the jacket slides to the waist, at 0.5 to the upper arms and at 1.0 it stays on the shoulders. This shows sensitivity to friction with fixed weights. It leaves each interface’s contribution unresolved. [Figure 19](https://arxiv.org/pdf/2612.31513v1#page=13)

### What does the robot example establish?

A simulated Franka arm folds a shirt with 6,400 vertices and 12,700 triangles. A physical step with five iterations takes 1.60 ms on average, yielding 124.81 effective FPS. Four snapshots show the same solver handling robot contact after training on human motion. The authors report neither physical trials nor a folding success rate. [Figure 8](https://arxiv.org/pdf/2612.31513v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.31513v1#page=13)

## Further Analysis

For a folding simulator I would keep NeDO’s ability to revisit a filtered move and record how far the moving surface departs from its prescribed path. The [authors’ caveat about joint truncation](https://arxiv.org/pdf/2612.31513v1#page=9) matters because a collision count of zero can coexist with a change in the motion driving the cloth.

**Proposed check.** Replay the same measured fold with five and twenty iterations, holding friction and the target arm path fixed, and compare cloth displacement against camera tracks while also measuring any deviation from the prescribed path.

### Related Papers

- [How AOE rejected a cloth model that fit one fold better but missed the full recording](/paper/p/2612.28265/)
- [How SkillGEM tests whether a real pull exposes a sleeve hidden under another layer](/paper/p/2612.25417/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 충돌 필터로 소매가 팔을 뚫는 것을 막을 수 있다. 그런데 한 번의 예측으로 다음 프레임을 완성하면 소매가 필터로 멈춘 자리에 그대로 걸릴 수 있다.
- **기여.** Neural Deformable Optimizer(NeDO)는 solver의 한 번의 업데이트를 학습한다. 충돌로 이동이 제한돼도 같은 시점에서 다른 움직임을 다시 계산할 수 있다.
- **Novelty.** Graph neural network가 현재와 직전의 energy gradient, 직전 이동량을 읽는다. 제안한 이동을 적용한 뒤의 에너지가 학습 loss다.
- **검증.** 재킷을 원피스 위에 입힌 장면에서 5회씩 반복한 NeDO는 교차 없이 유효 64.98 FPS를 냈다. 같은 횟수의 Vertex Block Descent는 프레임당 옷과 몸의 삼각형 294.18쌍이 교차했고 속도는 12.12 FPS였다.
- **한계.** 브레이크댄스에서 5회 반복은 실패했다. 20회 반복은 유효 21.55 FPS로 끝까지 계산했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 충돌을 막으려고 한 번 멈춘 옷은 어떻게 다시 움직일까?

3초에 무용수가 다리를 차올린다. 노란 원피스는 허벅지와 함께 들리고 파란 천은 돌아가는 어깨를 따라가야 한다. [Fig. 21](https://arxiv.org/pdf/2612.31513v1#page=14)의 세 행은 모두 Divide and Truncate(DAT)를 쓴다. 두 표면이 서로 뚫고 지나가지 않도록 정점의 이동량을 기하학적으로 제한하는 필터다. 그런데 7초가 되면 맨 위 행에서만 옷이 몸에서 벗겨진다. 같은 필터를 쓰고도 왜 이런 차이가 생길까?

ContourCraft는 다음 프레임을 한 번에 예측한다. 허벅지를 감싸야 할 천이 예측 경로대로라면 다리를 가로지른다고 해 보자. DAT가 다리에 닿기 전에 이동을 줄이면 그 자리에서 이번 프레임의 계산이 끝난다. 무용수가 몸을 돌릴 때 주변의 천은 움직이는데 이 부분은 뒤에 남아 옷이 늘어난다. Vertex Block Descent(VBD)와 NeDO는 같은 시점에서 계산을 반복하므로 멈춘 자리에서 다리를 돌아갈 길을 다시 찾을 수 있다. 저자에 따르면 이 춤에서는 두 방법 모두 마지막까지 두 벌의 옷이 몸을 따라갔다. [§2 접촉 처리](https://arxiv.org/pdf/2612.31513v1#page=3) · [부록 D의 춤 동작 비교](https://arxiv.org/pdf/2612.31513v1#page=13)

### 정점 하나에서 network가 읽는 정보

삼각형 mesh의 정점 N개에 대해 위치와 속도를 각각 3 × N 배열에 담는다. 우선 시간 간격 h 동안 관성과 중력만 작용할 때 천이 갈 위치 Y = Xₜ + hVₜ + h²g를 계산한다. g는 중력가속도다. Implicit Euler는 이번 시간 간격에 해당하는 에너지인 **incremental potential** G가 작아지는 위치를 찾는다. 후보 위치가 Y에서 멀수록 질량을 가중치로 둔 거리 제곱을 2h²로 나눈 만큼 비용이 커진다. 여기에 천을 늘리거나 굽힐 때의 에너지와 접촉·마찰 에너지를 더한다. 탐색을 시작할 때는 VBD의 초기화 방식을 쓴다. 직전 시간 간격에 각 정점이 중력 방향으로 얼마나 가속했는지에 따라 초기 위치에 반영할 중력의 크기를 조절한다. [식 1](https://arxiv.org/pdf/2612.31513v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.31513v1#page=4)

원피스의 정점과 다리 표면의 삼각형 사이 거리 d가 기준 거리 r보다 작아지면 접촉 에너지가 k(r − d)³으로 커진다. 이를 d로 미분해 절댓값을 취하면 수직 하중이다. 이 하중과 접선 방향의 미끄러짐으로 마찰 에너지를 구한다. 미끄러짐이 0에 가까울 때는 Coulomb 마찰식을 매끄럽게 근사한다. 두 모서리가 가까워질 때도 같은 접촉 규칙을 적용한다. 그래서 network에 마찰계수를 직접 입력하지 않아도 계수를 바꾸면 해당 정점의 gradient가 달라진다. [식 10](https://arxiv.org/pdf/2612.31513v1#page=4) · [식 13](https://arxiv.org/pdf/2612.31513v1#page=12)

{% assign update_diagram = page.figures[1] %}
{% include paper-figure.html figure=update_diagram lang="ko" %}

1. **직전 이동을 함께 읽는다.** 정점마다 3차원 벡터 세 개를 준비한다. 현재 gradient와 직전 gradient를 모두 현재 mesh 전체의 gradient에서 구한 하나의 RMS 값으로 나눈다. 직전 이동량은 이전 반복에서 넘겨받은 scale로 나눈다. 처음에는 직전 gradient와 이동량을 0으로, scale을 0.0001로 둔다.
2. **정점마다 이동 방향을 정한다.** 공유 multilayer perceptron이 정점의 입력값 아홉 개를 96차원 feature로 바꾼다. 모서리 하나로 연결된 이웃들의 평균 feature를 변환해 현재 정점의 feature에 더한다. Layer normalization을 거친 결과를 direction head가 읽어 이동 방향을 정한다.
3. **이동량을 조절한다.** Scale head는 전체 정점의 feature를 평균 낸 값에서 숫자 하나 ℓ을 예측한다. 직전 scale에 exp(ℓ)을 곱한 양수 값을 모든 정점이 공유한다. 여기에 각 정점의 방향 벡터를 곱하면 3차원 이동량이 나온다.
4. **필터가 허용한 만큼만 이동한다.** DAT는 처음에 교차하지 않던 표면이 서로 뚫고 지나가지 않도록 이동을 제한한다. NeDO는 필터를 거쳐 도달한 위치에서 gradient를 다시 구한 뒤 같은 시간 간격 안에서 다음 이동을 제안한다. K회 반복을 마쳐야 정점 위치를 확정하고 물리 시간을 한 칸 진행한다. 직전 계산에 사용한 이력은 다음 시점에도 이어서 쓴다. [Fig. 4와 식 3–11](https://arxiv.org/pdf/2612.31513v1#page=4)

다리가 천을 뚫고 들어올 때는 몸도 변형되도록 모델링할 수 있다. 스프링으로 인체 표면의 정점을 목표 자세로 당긴다. 같은 network가 옷과 몸의 움직임을 함께 계산하고 DAT가 양쪽 이동을 동시에 제한한다. 그 결과 한 시점에서 몸이 원래 자세까지 다 움직이지 못할 수 있다. [§3.2 움직이는 인체](https://arxiv.org/pdf/2612.31513v1#page=5) · [§5 한계](https://arxiv.org/pdf/2612.31513v1#page=9)

### 아직 계산이 끝나지 않은 장면으로 학습하는 법

홑옷 15벌과 사람의 동작 시퀀스 56개에서 한 벌과 동작 하나씩 뽑아 시뮬레이션 12개를 준비한다. 장면마다 재질과 마찰계수, 시점당 반복 횟수(10·20·30회)를 정한다. 학습할 때마다 그중 8개를 뽑아 각각 한 번씩만 계산한다. 이동을 적용한 위치에서 G를 구해 평균한 값이 loss다. 이번 한 번의 계산에 대해서만 역전파하고, 각 시뮬레이션의 역전파 gradient를 따로 정규화한 뒤 파라미터별 gradient를 평균 낸다. 각 장면을 갱신해 두면 다음에 다시 뽑았을 때 직전 예측으로 움직인 위치에서 학습을 이어간다. [식 12](https://arxiv.org/pdf/2612.31513v1#page=5) · [부록 A](https://arxiv.org/pdf/2612.31513v1#page=11)

초기 자세에 옷을 입히면 이미 서로 뚫고 지나간 부분이 있을 수 있다. DAT는 시작할 때 관통이 없어야 하므로 훈련에서는 제외한다. 앞의 3차식은 이때도 미분할 수 있지만, 이미 교차한 천 사이에 올바른 접촉력을 주지는 못한다고 저자들은 밝힌다. 정답 궤적 없이 이 에너지로 학습하는 파라미터는 113,574개다. RTX 4090 한 장에서 걸린 학습 시간은 [논문](https://arxiv.org/pdf/2612.31513v1#page=5)에 98분으로 적혀 있다. [저자 공개 저장소](https://github.com/zhojyu/nedo/blob/7fdfb8c074c44d8257089f992e37cb431ed58933/README.md#pretrained-checkpoint)는 50만 번 학습한 12월 5일자 체크포인트의 시간을 48분 47초로 정정했다.

## 검증 결과

### 어느 동작까지 5회 반복으로 충분할까?

저자들의 Two layers 장면에서는 원피스 위에 재킷을 입고 계단을 오르내린다. Breakdancing에서는 상의와 반바지 위에 후드티를 입고 구르거나 몸을 거꾸로 세운다. NeDO의 가중치는 두 장면에서 같다. 아래 표에서 시간 간격은 모두 1/300초이므로 1/60초짜리 프레임 하나를 계산하려면 물리 시간을 다섯 번 진행해야 한다. 매번 5회 반복하면 프레임당 network 호출은 25회다. 유효 FPS는 실제 1초 동안 GPU가 이런 프레임을 몇 장 계산하는지 나타낸다. [Two layers](https://arxiv.org/pdf/2612.31513v1#page=18) · [Breakdancing](https://arxiv.org/pdf/2612.31513v1#page=16) · [§4 시간 측정](https://arxiv.org/pdf/2612.31513v1#page=5)

[Table 1](https://arxiv.org/pdf/2612.31513v1#page=7)은 프레임당 교차하는 삼각형의 평균 쌍 수를 한 벌 안, 옷과 옷 사이, 옷과 몸 사이로 나눠 보여 준다. 실패한 경우에는 평균값이 없다. 비교군 GIPC는 관통을 막기 위해 barrier energy를 쓰는 수치 solver다.

| 시뮬레이션 | Solver와 반복 수 | 한 벌 안 | 옷과 옷 | 옷과 몸 | 유효 FPS |
| --- | --- | --- | --- | --- | --- |
| Two layers | VBD 5회 | 0 | 0 | 294.18 | 12.12 |
| Two layers | VBD 20회 | 0 | 0 | 2.28 | 4.67 |
| Two layers | GIPC | 0 | 0 | 0 | 0.282 |
| Two layers | NeDO 5회 | 0 | 0 | 0 | 64.98 |
| Two layers | NeDO 20회 | 0 | 0 | 0 | 28.40 |
| Breakdancing | VBD 5회와 20회 | 실패 | — | — | — |
| Breakdancing | GIPC | 0 | 0 | 0 | 0.134 |
| Breakdancing | NeDO 5회 | 실패 | — | — | — |
| Breakdancing | NeDO 20회 | 0 | 0 | 0 | 21.55 |

계단에서는 NeDO의 반복 횟수를 5회에서 20회로 늘리자 세 종류의 교차 수는 그대로인데 처리량은 절반 아래로 떨어졌다. 브레이크댄스에서는 몸을 빠르게 뒤집는 동작을 천이 따라가지 못하고 걸리면서 5회 반복의 계산이 11.63초에 발산했다. NeDO는 20회 반복으로 Breakdancing을 교차 없이 끝까지 계산했고 유효 속도는 21.55 FPS였다. GIPC도 교차 없이 완주했지만 0.134 FPS였다. 끝까지 계산할 수 있어도 60 Hz 화면의 재생 속도를 따라갈 수 있는지는 별도로 봐야 한다. [§4.3](https://arxiv.org/pdf/2612.31513v1#page=7) · [실패 시점](https://arxiv.org/pdf/2612.31513v1#page=8)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="ko" %}

한 번에 다음 프레임을 예측하는 모델에서도 시간 간격을 줄여 봤다. Two layers에서 ContourCraft는 원래 설정인 1/30초에서 한 벌 안의 교차가 프레임당 평균 0.78쌍이었다. 1/300초에 맞춰 다시 학습하자 이 수가 1,343.35쌍으로 늘고 1.13초에 옷이 벗겨졌다. 다시 학습한 SENC도 8.90초에 옷이 벗겨졌다. 시간 간격과 가중치가 함께 바뀌어 두 변화의 영향을 분리하기 어렵다. [§4.3 재학습 조건](https://arxiv.org/pdf/2612.31513v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.31513v1#page=7)

### 물리식의 해에 더 가까워졌을까?

저자들은 검증 시퀀스 네 개에서 마지막 gradient의 크기를 처음 크기로 나눈 비율을 평균했다. 이 값이 작을수록 설정한 에너지에서 힘의 불균형이 적게 남았다고 볼 수 있다. 기본 모델은 0.046이었고 직전 gradient를 빼면 0.091, 직전 이동량을 빼면 0.198, 한 번의 예측으로 끝내면 0.634였다. 이웃 정점의 정보를 모으는 단계만 빼면 0.056이었다. 여기서는 이웃 정보보다 직전 이동량을 뺐을 때 잔차가 더 커졌다. [Table 2](https://arxiv.org/pdf/2612.31513v1#page=9)

모든 solver에 DAT를 적용하고 반복 횟수를 가로축에 놓으면 NeDO와 Newton-CG가 잔차를 줄이는 속도는 비슷하다. 실제 계산 시간을 같게 두면 저자들이 보고한 NeDO의 잔차는 VBD의 약 100분의 1, Newton-CG의 약 1만 분의 1이다. 한 번 반복할 때 NeDO는 0.37 ms, VBD는 2.43 ms가 걸린다. 두 방법 모두 충돌을 찾는 데에도 시간이 든다. Two layers에서 NeDO가 쓰는 시간의 53.5%는 충돌 검출에, 15.8%는 network 계산에 들어간다. [Fig. 14](https://arxiv.org/pdf/2612.31513v1#page=8) · [§4.4 시간 비교](https://arxiv.org/pdf/2612.31513v1#page=7) · [Fig. 18](https://arxiv.org/pdf/2612.31513v1#page=12)

어떤 해를 얻는지는 마찰을 어떻게 설정했는지에도 달렸다. 별도 실험에서 저자들은 옷과 옷 사이, 옷과 몸 사이에 같은 마찰계수를 주고 둘을 함께 바꿨다. 계수가 0.1이면 재킷이 허리까지 흘러내리고 0.5이면 위팔에 걸리며 1.0이면 어깨에 남는다. 가중치를 고정해도 마찰계수에 따라 결과가 달라진다. 두 접촉면의 영향이 각각 얼마나 컸는지는 알 수 없다. [Fig. 19](https://arxiv.org/pdf/2612.31513v1#page=13)

### 로봇 장면에서 확인한 범위

시뮬레이션 속 Franka 팔이 정점 6,400개, 삼각형 12,700개의 셔츠를 접는다. 시점당 5회 반복에 평균 1.60 ms가 걸려 유효 124.81 FPS가 나온다. 네 장의 그림은 사람 동작으로 학습한 solver를 로봇과 천의 접촉에 적용한 예다. 실물 로봇의 시도 횟수나 옷 접기 success rate는 보고하지 않았다. [Fig. 8](https://arxiv.org/pdf/2612.31513v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.31513v1#page=13)

## 추가 분석

필자라면 옷 접기에도 필터가 막은 움직임을 다시 계산하는 방식을 쓰면서, 천을 미는 표면이 지정 경로를 벗어난 거리도 기록하겠다. [저자들이 짚은 동시 이동 제한의 한계](https://arxiv.org/pdf/2612.31513v1#page=9)처럼 교차가 한 쌍도 없는 동안에도 천을 미는 쪽의 운동 자체가 달라질 수 있다.

**확인 제안.** 실측한 옷 접기 동작 하나를 마찰계수와 팔의 목표 경로를 고정한 채 5회와 20회 반복으로 재생하고, 천의 변위를 카메라 추적 결과와 비교하고 팔의 경로 오차도 함께 재 보자.

### 관련 논문

- [AOE에서 한 번의 접기는 더 잘 맞혔지만 전체 기록과 어긋난 천 모델을 제외한 이유](/paper/p/2612.28265/)
- [SkillGEM에서 로봇이 실제 옷을 당겨 아래에 숨은 소매가 드러나는지 확인하는 방법](/paper/p/2612.25417/)
