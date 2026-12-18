---
layout: paper-brief
nav_exclude: true
section: paper
title: 'One Touch, Two Futures: Counterfactual Evaluation and Calibration for Contact World Models'
description: "SWAP repeats a simulated push with altered friction to test what one touch reveals. Calibrating the model’s update improved predictions of whether the block would slide."
paper_id: arxiv:2612.11970
permalink: /paper/p/2612.11970/
comment_id: paper-2612.11970
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Biswa Sengupta
- Jinhua Wang
affiliations:
- JPMorgan Chase & Co., Forward Deployed Experts
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11970v1
aliases:
- SWAP
resource_links: []
summary: SWAP replays a push on the original and a redrawn friction field to measure what one drag reveals about local contact. On 15,360 standard-block starting states, calibrating the size of the state-based update moved its score from −0.69 to +0.36 in units of 10⁻³.
summary_ko: SWAP은 한 번 당겨 본 블록의 마찰장을 유지하거나 새로 뽑아 같은 밀기를 재생하고, 방금 접촉한 곳의 정보가 다음 밀기의 성공 확률을 얼마나 바꿔야 하는지 측정한다. 표준 블록의 시작 상태 15,360개에서 상태 관측을 반영하는 크기를 보정하자 점수가 −0.69에서 +0.36으로 올랐다(단위 10⁻³).
paper_format: audit
paper_tags:
- domain.robotics
- contribution.audit
- family.world-model
- probe.counterfactual-test
- topic.contact-rich-manipulation
- artifact.evaluation-protocol
featured_tags:
- contribution.audit
- family.world-model
- probe.counterfactual-test
- topic.contact-rich-manipulation
conditions:
- label: ManiSkill 3 simulated drag and push with independent friction redraws
  source: §3, Appendix A Table 1
  tags:
  - evalenv.simulation
  - bench.maniskill3
  - sim.sapien
  - sim.physx
  - probe.counterfactual-test
  - object.rigid-object
  - objective.forward-dynamics
- label: Standard and fresh root groups, post-probe decision reward
  source: Tables 1, 5–7
  tags:
  - evalenv.simulation
  - probe.controlled-ablation
  - exposure.held-out
  - metric.task-score
figures:
- image: /paper/p/2612.11970/images/figure-1.webp
  alt:
    en: One observed drag feeds two success forecasts, one with a shared local field and one with a fresh field at the same bulk mechanics.
    ko: 한 번 당겨 얻은 관측이 두 예측으로 들어간다. 한쪽은 기존 마찰장을 쓰고 다른 쪽은 같은 전체 물성에서 새로 뽑은 마찰장을 쓴다.
  caption:
    en: Follow the drag reading X through both paths. Each uses the inferred bulk mechanics W. Only the shared path also carries forward the inferred local field U. The right panel compares the gap between the forecasts with the two observed push outcomes.
    ko: 당기기 관측 X에서 출발한 두 경로 모두 블록 전체 물성 W에 대한 새 추정을 사용한다. 위쪽 경로만 방금 알아낸 국소 마찰장 U도 밀기의 예측에 사용한다. 오른쪽은 두 예측의 차이와 두 밀기의 결과를 연결하는 항이다.
  locator: Figure 1
  source: https://arxiv.org/pdf/2612.11970v1#page=2
- image: /paper/p/2612.11970/images/figure-2.webp
  alt:
    en: Diagram of slide, tip and stall, four sample friction fields with contact footprints, and a branch between restored-state recovery and live-state decisions.
    ko: 미끄러짐·넘어짐·멈춤의 판정, 마찰장과 접촉 영역 예시, 시작 상태를 복원하는 평가와 현재 상태를 이어 쓰는 결정 실험의 분기.
  caption:
    en: In panel b, the solid outline marks the target footprint and the dashed and dotted outlines mark near and far probes. At 2 mm each pad spans many friction fluctuations. Panel c follows the saved start for update recovery and the actual end of the drag for decisions.
    ko: 가운데 실선은 목표 밀기에서 패드가 닿는 영역이고 파선과 점선은 가까운 곳과 먼 곳을 당길 때의 접촉 영역이다. 2 mm에서는 패드 하나 안에서도 마찰이 자주 바뀐다. 오른쪽에서 국소 효과 평가는 시작 상태를 복원하고 의사결정 실험은 당긴 뒤의 상태를 이어 쓴다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.11970v1#page=4
- image: /paper/p/2612.11970/images/figure-3.webp
  alt:
    en: Signed agreement plotted against squared update size, fresh standard-block scores, and intervals for the paired-loss, likelihood and geometry comparisons.
    ko: 예측과 결과의 방향 일치도를 갱신량의 제곱에 대해 나타낸 그림. 새 표준 블록의 점수와 학습 항·형상에 따른 쌍체 비교도 있다.
  caption:
    en: In panel a, a point above the diagonal earns a positive matched score. The raw twin heads lie below it despite positive agreement. The hollow point illustrates shrinking their output. Panel c distinguishes a fresh comparison from the retrospective gate result on earlier short-wide groups.
    ko: 왼쪽 대각선 위에서는 방향이 맞아 얻은 점수가 갱신 크기에 대한 벌점보다 크다. 원래의 두 예측 head는 방향이 맞아도 선 아래에 있다. 빈 점은 갱신량을 줄였을 때의 예시다. 오른쪽은 새 집합의 비교와 이전 집합에서 사후에 확인한 gate 결과를 구분한다.
  locator: Figure 3
  source: https://arxiv.org/pdf/2612.11970v1#page=4
- image: /paper/p/2612.11970/images/figure-4.webp
  alt:
    en: Stage 1 raw and scaled state and video scores on separate axes, then Stage 2 differences between aligned and shuffled video readings.
    ko: Stage 1에서는 상태·영상 관측의 보정 전후 점수를 각기 다른 가로축에 표시했다. Stage 2는 영상 관측의 짝을 유지하거나 섞어 학습한 뒤 점수 차이를 비교한다.
  caption:
    en: The raw and validation-scaled charts in panel a use different horizontal scales. Panel b changes the question and plots aligned minus shuffled training on fresh objects for each joint video readout. Whiskers are pointwise group-bootstrap intervals.
    ko: 왼쪽의 보정 전후 두 그래프는 가로축 눈금이 다르다. 오른쪽은 새 물체 집합에서 영상과 결과를 원래의 짝으로 학습했을 때와 뒤섞어 학습했을 때의 차이다. 가로 오차 막대는 그룹 단위 bootstrap으로 구한 비교별 구간이다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.11970v1#page=6
---

## At a Glance

- **Problem.** A block that slips during a drag may be easy to move everywhere, or the drag may have crossed a slippery patch. A forecast for the next push has to distinguish these explanations.
- **Contribution.** SWAP (Shared World, Alternate Patch) replays the same push twice after one observed drag. The replays share the block's bulk properties and differ in whether they keep the original friction field.
- **Novelty.** Both forecasts can use what the drag reveals about the whole block. The difference between the two push outcomes provides a target for the extra probability change attributable to the local field.
- **Evidence.** On 15,360 simulated standard-block trials, the raw state-based update scored −0.69 × 10⁻³. A multiplier chosen on validation raised its held-out score to +0.36 × 10⁻³.
- **Limitation.** With a friction correlation length of 2 mm, even the geometry-gated model had a negative score on fresh groups. A single-contact forecast also left open whether the model could retain useful information across contacts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### Follow one drag into two pushes

A force-limited pusher drags a block across a table. A slip during that motion can suggest low friction across the object. It can also reveal a local condition that matters only where the next push encounters a related patch. The distinction matters even for a model that predicts the average success rate of each action accurately. Under either explanation, the next push might succeed often. What differs is how much more likely it becomes **given this particular drag**. [§§1–3, Fig. 1](https://arxiv.org/pdf/2612.11970v1#page=2)

The authors built the fixture in ManiSkill 3.0.1 with SAPIEN 3.0.3 and PhysX 5.3.1. A virtual spring–damper pusher applies a capped wrench at a location fixed on the block, in a direction fixed in the world. The predictor sees the geometry and command. The simulator also knows the hidden mass, center of mass and bulk friction, grouped as **W**, and a spatial field of log friction, **U**. Each support pad experiences an average over its moving footprint. The probe reading **X** can be a single bit recording slip. Other experiments expose state scalars or encode video of the probe. [§4](https://arxiv.org/pdf/2612.11970v1#page=5) · [Appendix A.1](https://arxiv.org/pdf/2612.11970v1#page=10)

Save the initial state, run the drag once with field **Uₐ** and keep its reading. Run the target push from the saved state with Uₐ to obtain **Bₐ**. Restore that state again, draw **Uᵦ** independently under the same W, and repeat the identical push to obtain **Bᵦ**. A slide before tipping scores 1. Tipping first or stalling at the force cap scores 0. The evaluator rebuilds a fresh scene for each restoration because an in-place reset could carry the physics engine's contact cache into the next branch. In the placement control, a shift before the drag changes the distance between probe and target footprints. The target still starts from the original state. [Fig. 2](https://arxiv.org/pdf/2612.11970v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.11970v1#page=10)

{% assign fixture_figure = page.figures[1] %}
{% include paper-figure.html figure=fixture_figure lang="en" %}

### What the model predicts and what the evaluator can see

The two forecasts receive the same visible context and the same X. In the factorized reference model, the likelihood of that reading assigns posterior weights to combinations of W and U. The shared forecast averages the target decoder's success probability over those weighted combinations. The redraw forecast keeps the newly inferred weights on W. For each candidate W it averages the same decoder over a fresh local field drawn under that W. A drag that is informative about mass can therefore move both forecasts together. Their difference, **h**, isolates the model's estimate of how much keeping the probed field changes the chance of success. The held-out predictor has access to neither replay outcome when it produces h. [§3, Eqs. 1–4](https://arxiv.org/pdf/2612.11970v1#page=3)

The evaluator can see both labels. A shared-branch slide paired with a redraw-branch stall gives **D = Bₐ − Bᵦ = 1**. If both pushes slide, D is zero. Either is one realization. Averaging D conditional on the context and reading gives the true local probability update **δ**. SWAP assigns the prediction a matched score of **2hD − h²**. A model claiming no local effect scores zero on every pair. For a frozen prediction the conditional expected score is **δ² − (h − δ)²**. Averaged over pairs, a prediction aligned with δ earns credit in the first term. Doubling the predicted change quadruples the size penalty. This also explains the population guarantee proved in the paper and checked in Lean. The oracle's advantage over any fitted predictor is its mean squared update error. [§3.2, Proposition 3.2](https://arxiv.org/pdf/2612.11970v1#page=3)

### Which state should the robot actually push?

Both recovery pushes start from the saved pre-drag state. When a policy must decide whether to push, the target starts from the position and contact history the drag actually produced. It can commit or abstain. A successful push earns +1, a failed push costs 1, and abstaining earns zero before subtracting the probe cost. The adaptive policy commits when its predicted success probability exceeds one half. A fixed-drag control commits or abstains before seeing X, executes the same drag and pays the same cost. Comparing their rewards isolates the value of getting the reading in time to decide, including any information about bulk mechanics. [§6.1](https://arxiv.org/pdf/2612.11970v1#page=6) · [Appendix D.1](https://arxiv.org/pdf/2612.11970v1#page=23)

The authors give a numerical example of why a useful observation can earn zero extra decision reward. In their analytical example the push succeeds with probability 0.8 before the probe. Two equally probable readings change that forecast to 0.7 or 0.9. All three probabilities warrant committing, so expected gross reward is 0.6 with or without the reading. A probe costing 0.01 lowers expected net reward by 0.01 even as the forecast improves. On the simulated standard blocks, some readings did cross the decision threshold. Using X changed the commit-or-abstain choice on 11.6% of trials and earned an extra 0.0394 per trial, or about 0.340 per changed decision. The paired 95% interval for gain per trial was [0.0220, 0.0572]. [Appendix D.2, worked example](https://arxiv.org/pdf/2612.11970v1#page=25) · [Tables 5–6](https://arxiv.org/pdf/2612.11970v1#page=12)

## Findings

### A better slip forecast can give one patch too much weight

The first standard-block holdout comprised 120 object/material groups. Each contained two visible contexts, four bulk draws per context and sixteen local draws per bulk draw, giving 15,360 saved starting states. Training, calibration and validation used separate groups. The authors averaged the three training seeds within each group and resampled whole matched groups 5,000 times for the pointwise 95% intervals. The shared-minus-redrawn marginal success rate was −0.0014 [−0.0076, +0.0049]. The replay manipulation preserved the overall chance of sliding closely enough to pass the preregistered marginal audit. [Appendix A.1, Tables 3–4](https://arxiv.org/pdf/2612.11970v1#page=11)

On the slip-bit input, using the shared-field forecast reduced mean squared probability error on shared outcomes by 0.00307, yet its matched score was −0.00318. The Brier comparison measures which forecast fits the shared outcomes better. It charges no separate penalty for changing a probability by more than the *difference* between shared and redrawn outcomes warrants. For the richer near-probe state scalars, the signed agreement term was +1.73 × 10⁻³ and the squared update size was 2.42 × 10⁻³. Subtracting the latter gives the raw score of −0.69 × 10⁻³. Further checks favored the near placement over the far one, and training on aligned readings over a shuffle within each bulk mechanism. Shrinking the same near-scalar update by a validation-selected multiplier gave a score of +0.36 (95% interval [+0.13, +0.61]) on the original holdout. A ridge model trained directly on the paired label difference reached +0.42. Both scores are in units of 10⁻³. [Table 1](https://arxiv.org/pdf/2612.11970v1#page=10) · [Table 4](https://arxiv.org/pdf/2612.11970v1#page=11)

{% assign score_figure = page.figures[2] %}
{% include paper-figure.html figure=score_figure lang="en" %}

### Would explicitly training the update fix its size?

Stage 2 held the architecture, training seeds and fresh evaluation groups fixed. The factorized model used 16 possible bulk slots, four local slots and a width of 128. Both versions minimized a Brier loss for each of the two event probabilities. The experimental version also fitted h to the paired outcome difference, with weight λ = 1 selected on validation. The forecast losses and this extra term agree on the correct probabilities in the realizable population limit. On 120 fresh standard groups, the extra term changed the score by −0.05 × 10⁻³, with a paired interval from −0.28 to +0.18 in the same units. For both fits, positive signed agreement was smaller than the penalty for update size, leaving the score below zero. [§3.2, Eqs. 8–10](https://arxiv.org/pdf/2612.11970v1#page=4) · [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16)

Two secondary comparisons changed how the model learned to use a reading. One added a loss for the likelihood it assigned to the observed X. The other multiplied h by a learned geometry-dependent factor between zero and one, held fixed across readings for that geometry. Its control already received the geometry features. The table gives matched scores and paired score differences, all in units of 10⁻³. [§§3.2–5](https://arxiv.org/pdf/2612.11970v1#page=5) · [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16)

| Fresh simulated cohort | Add observation likelihood | Add gate to geometry features | Gated score against zero update |
| --- | ---: | ---: | ---: |
| Standard blocks, 35 mm field | +0.79 | +0.32 | +0.06 |
| Shorter, wider blocks | +0.41 | +0.09 | +0.21 |
| Matched roots, 2 mm field | +1.71 | +0.98 | −0.32 |

The gate improved its own control on all three splits. Its absolute score on shorter, wider blocks was positive with a 95% interval of [+0.07, +0.37] × 10⁻³. On the 2 mm field, every fitted arm had a negative point estimate. The paired scale test held visible roots, bulk mechanics and commands fixed. Shortening the friction correlation length also made the contact pads average over more local variation. The effective standard deviation of log friction fell from 0.248 to 0.099. This transfer changed both spatial correlation and the strength of the signal reaching the block. [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16) · [Table 18](https://arxiv.org/pdf/2612.11970v1#page=18)

### What video retains, and what survives the next contact

For each visual trial the authors recorded one pre-probe frame and 24 probe frames ending before the target push. The virtual camera saw the table and block. Frozen V-JEPA 2.1 features fed prediction heads alongside the visible context. On the original standard holdout, the validation-scaled video update reached +0.10 × 10⁻³, compared with +0.36 × 10⁻³ for state scalars. Figure 4 also shows a fresh Stage 2 test with a different readout. The joint model took the average over video tokens and assigned it to a discrete bin. Training on aligned readings changed the score by −0.13 (95% interval [−0.31, +0.04], in units of 10⁻³) relative to shuffling those readings within group, visible context and bulk mechanism. A frozen feature can contain motion information while a particular readout still fails to turn that information into a better local update. [Appendix A.2](https://arxiv.org/pdf/2612.11970v1#page=13) · [Table 12](https://arxiv.org/pdf/2612.11970v1#page=15) · [Table 16](https://arxiv.org/pdf/2612.11970v1#page=17)

{% assign video_figure = page.figures[3] %}
{% include paper-figure.html figure=video_figure lang="en" %}

Finally the authors formed four-contact episodes with persistent bulk mechanics and fresh patches. A policy could carry its posterior over W into the next contact or reset to the prior. It received the selected probe reading and, if it committed, the target outcome. In Stage 1, carrying a belief with simulator-supervised mechanics improved net reward by 0.1496 per episode. On the fresh Stage 2 cohort, carrying the learned bulk slots changed decisions on only 0.9% of contacts and changed reward by −0.0007 per episode [−0.0082, +0.0071]. Mean entropy before contacts one and four moved from 2.692 to 2.670 nats. These are two carry-versus-reset experiments, each within its own model and cohort. The small change in the learned posterior explains why the two policies often took the same action there. [Fig. 5](https://arxiv.org/pdf/2612.11970v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.11970v1#page=13) · [Table 17](https://arxiv.org/pdf/2612.11970v1#page=17)

## Further Analysis

A contact model can be tested at three distinct points in this fixture. Does the probe change the right probability by the right amount, does that change reverse a decision, and does feedback from one site improve behavior at the next? Each question has an observable control in SWAP. [§§5–6](https://arxiv.org/pdf/2612.11970v1#page=6)

**Limitation (authors).** The recovery experiment uses simulated blocks and one fixed target action. Ranking two possible pushes after contact requires observing how both respond to the same change of field. [§7](https://arxiv.org/pdf/2612.11970v1#page=8)

**Proposed check.** Cross two target pushes with shared and redrawn fields at matched probe cost, then repeat at near and far footprints. Report when the predicted ranking changes, whether both paired outcomes support that change across roots, and what the chosen push earns on the live continuation.

### Related Papers

- [How AP-SysID infers friction and center of mass from motion](/paper/p/2612.07122/)
- [How a 6D wrench couples a humanoid model to its payload](/paper/p/2612.07233/)
- [How Metamorphysics checks simulated grasps on real hardware](/paper/p/2612.29337/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 당길 때 블록이 미끄러졌다면 블록 전체가 쉽게 움직이는 것일 수도, 방금 지난 곳만 미끄러운 것일 수도 있다. 다음 번 밀기의 성공 확률을 예측하려면 두 설명을 구별해야 한다.
- **기여.** SWAP(Shared World, Alternate Patch)은 블록을 한 번 당겨 본 뒤 같은 밀기 동작을 두 갈래로 재생한다. 질량 등 블록 전체의 물성은 같고, 방금 접촉한 표면의 마찰장을 유지할지만 다르다.
- **핵심 설계.** 두 예측 모두 방금 블록 전체에 대해 배운 정보를 사용한다. 두 번의 밀기 결과 차이를 이용하면 그 정보를 공유한 상태에서 국소 마찰 때문에 성공 확률이 얼마나 달라지는지 채점할 수 있다.
- **검증.** 표준 블록의 시뮬레이션 시작 상태 15,360개에서 상태 관측으로 구한 원래 확률 갱신량의 점수는 −0.69 × 10⁻³이었다. 검증 집합에서 정한 배율을 적용하자 같은 평가 집합에서 +0.36 × 10⁻³이 됐다.
- **한계.** 마찰의 공간 상관 길이를 2 mm로 줄인 새 평가 집합에서는 블록의 형상에 따라 갱신량을 조절해도 점수가 음수였다. 한 번의 접촉에서 예측을 잘하는지와 배운 물성을 다음 접촉까지 활용하는지도 따로 확인해야 한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 한 번 당겨 본 블록을 두 가지 조건에서 밀기

정해진 힘까지만 낼 수 있는 푸셔로 탁자 위의 블록을 당긴다. 미끄러짐을 감지했다면 블록은 다음에 어디를 밀어도 쉽게 움직일까? 아니면 다음 밀기가 방금 지나간 곳과 비슷한 마찰을 만날 때만 그럴까? 두 설명은 당기기와 밀기 각각의 평균 결과를 똑같이 예측할 수 있다. 둘 사이의 차이는 특정한 당기기 결과를 본 **뒤에** 다음 밀기의 성공 확률을 얼마나 바꿔야 하는지에서 드러난다. [§§1–3, Fig. 1](https://arxiv.org/pdf/2612.11970v1#page=2)

저자들은 ManiSkill 3.0.1·SAPIEN 3.0.3·PhysX 5.3.1에 실험 장치를 구현했다. 가상의 spring–damper 푸셔가 블록에 고정된 지점에 힘과 토크를 가하며, 힘을 가하는 방향은 세계 좌표계에서 고정된다. 모델에 보이는 것은 형상과 동작 명령이다. 시뮬레이터는 블록의 질량·질량중심·전체 마찰 특성을 나타내는 **W**와, 재료 좌표계의 위치마다 다른 로그 마찰을 나타내는 **U**를 별도로 관리한다. 블록이 움직이면 각 지지 패드가 표면의 새로운 부분에 닿고, 패드에 작용하는 마찰은 그 접촉 면적에 걸친 평균이다. 처음 당겨 얻는 관측 **X**는 미끄러짐을 가리키는 한 비트가 될 수 있다. 실험에 따라 여러 상태 수치나 당기는 동안의 영상도 X로 쓴다. [§4](https://arxiv.org/pdf/2612.11970v1#page=5) · [Appendix A.1](https://arxiv.org/pdf/2612.11970v1#page=10)

시작 상태를 저장해 두고 마찰장 **Uₐ**에서 블록을 한 번 당겨 X를 얻는다. 첫 번째 밀기는 저장한 상태에서 Uₐ를 유지한 채 실행해 **Bₐ**를 기록한다. 두 번째는 같은 상태로 복원하되 같은 W에 맞는 또 다른 마찰장 **Uᵦ**를 독립적으로 뽑는다. 밀기 명령을 그대로 실행해 **Bᵦ**를 기록한다. 두 경우 모두 넘어지기 전에 미끄러지면 1, 먼저 넘어지거나 힘의 상한에 걸려 움직이지 않으면 0이다. 장면 안에서 물체의 상태만 되돌리면 물리 엔진에 이전 접촉의 계산 결과가 남을 수 있다. 저자들은 복원할 때마다 시뮬레이션 장면을 새로 만들었다. 가까이서 당기기와 멀리서 당기기를 비교할 때는 당기기 직전에 위치를 옮겨 두 동작의 접촉 영역 사이 거리를 바꾸고, 밀기는 원래 시작 상태에서 실행했다. [Fig. 2](https://arxiv.org/pdf/2612.11970v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.11970v1#page=10)

{% assign fixture_figure = page.figures[1] %}
{% include paper-figure.html figure=fixture_figure lang="ko" %}

### 예측할 때 보이는 정보와 채점할 때 필요한 정보

두 예측은 똑같은 형상·명령과 같은 X를 받는다. 기준 모델은 W와 U의 후보 조합마다 이번 관측이 나올 가능도(likelihood)를 계산해, 어떤 조합이 그럴듯한지 나타내는 사후확률을 얻는다. 첫 번째 예측은 각 조합에서 밀기가 성공할 확률을 같은 target decoder로 구한 뒤 사후확률로 가중평균한다. 두 번째 예측도 X를 본 뒤의 W별 사후확률을 유지한다. 다만 W 후보마다 국소 마찰장을 새로 표집했을 때의 성공 확률을 평균한다. 당겨 본 덕분에 질량을 짐작하기 쉬워졌다면 두 예측 모두 바뀔 수 있다. 첫 번째 확률에서 두 번째 확률을 뺀 **h**에는 방금 당긴 곳의 마찰장을 계속 사용하기 때문에 생기는 차이가 담긴다. 평가 중 모델이 h를 출력할 때는 두 밀기의 결과가 모두 가려져 있다. [§3, 식 1–4](https://arxiv.org/pdf/2612.11970v1#page=3)

채점자는 두 결과를 모두 안다. 예를 들어 원래 마찰장에서 밀면 미끄러지고 새 마찰장에서 밀면 멈춘 경우 **D = Bₐ − Bᵦ = 1**이다. 둘 다 미끄러졌다면 D는 0이다. 이 값 하나는 한 쌍의 표본이다. 같은 맥락과 관측을 조건으로 D를 평균하면 국소 마찰이 만든 실제 성공 확률 차이 **δ**가 된다. 논문의 matched score는 각 쌍에서 **2hD − h²**를 계산한다. 국소 효과가 없다고 예측해 h를 0으로 두면 매번 0점이다. 평가 전에 고정한 예측의 조건부 기대 점수는 **δ² − (h − δ)²**다. 여러 쌍을 평균하면 h가 δ와 같은 방향일 때 첫 항 2hD에서 점수를 얻는다. 반면 갱신량을 두 배로 키우면 크기에 대한 벌점 h²은 네 배가 된다. 이 식을 여러 관측에 걸쳐 평균하면, 실제 δ를 아는 최적 예측과 학습한 모델의 점수 차이가 갱신량의 평균제곱오차와 같아진다. 저자들은 이 모집단 성질을 증명하고 Lean으로도 검증했다. [§3.2, Proposition 3.2](https://arxiv.org/pdf/2612.11970v1#page=3)

### 실제로 밀지 결정할 때는 어느 상태에서 시작할까?

국소 효과를 채점하는 두 밀기는 모두 당기기 전의 저장 상태에서 시작한다. 반면 로봇이 밀지 말지를 결정하는 실험에서는 당기기가 끝난 위치와 그때까지의 접촉 이력을 그대로 이어받아 민다. 밀어서 성공하면 보상 +1, 실패하면 −1, 밀기를 포기하면 0이며 어떤 선택을 하든 이미 지불한 탐색 비용을 뺀다. 관측 후 결정하는 policy는 밀기의 예상 성공 확률이 절반을 넘을 때만 실행한다. 비교 policy는 같은 동작으로 블록을 당기고 같은 비용을 지불하지만, 밀기 여부를 X가 나오기 전에 미리 정한다. 두 보상의 차이에는 블록 전체의 물성을 더 잘 알게 된 효과까지 포함된다. [§6.1](https://arxiv.org/pdf/2612.11970v1#page=6) · [Appendix D.1](https://arxiv.org/pdf/2612.11970v1#page=23)

부록의 수치 예시는 관측으로 확률을 더 정확하게 예측해도 보상이 그대로인 경우를 보여 준다. 탐색 전 밀기 성공 확률은 0.8이고, 같은 빈도로 나오는 두 관측 중 어느 것을 보느냐에 따라 0.7 또는 0.9가 된다. 세 확률 모두 밀기를 선택할 범위에 있다. 따라서 관측을 보기 전의 기대 보상과 두 관측에서 선택한 결과를 평균한 기대 보상은 모두 0.6이다. 탐색 비용이 0.01이라면 오히려 순보상이 0.01 줄어든다. 실제 표준 블록의 시뮬레이션에서는 일부 관측이 이 결정의 경계를 넘어섰다. X를 보고 나서 전체 시행의 11.6%에서 선택이 바뀌었고, 순보상은 한 시행당 0.0394 증가했다(쌍체 95% 구간 [0.0220, 0.0572]). 선택이 바뀐 시행당 평균 이득으로 환산하면 약 0.340이다. [Appendix D.2의 수치 예시](https://arxiv.org/pdf/2612.11970v1#page=25) · [Tables 5–6](https://arxiv.org/pdf/2612.11970v1#page=12)

## 평가 결과

### 미끄러짐을 더 잘 맞혀도 한 번의 접촉을 과신할 수 있다

첫 표준 블록 평가에서는 물체와 재료를 묶은 그룹 120개를 사용했다. 한 그룹에 관측 가능한 맥락이 두 개이고, 각 맥락에 블록 전체 물성이 네 가지, 각 물성에 국소 마찰 표본이 열여섯 개다. 이렇게 얻은 시작 상태가 총 15,360개다. 학습·보정·검증에 쓴 그룹은 따로 떼었다. 불확실성을 추정할 때는 같은 그룹 안에서 세 학습 seed의 결과를 먼저 평균하고 대응되는 그룹 전체를 5,000번 재표집해 비교별 95% 구간을 구했다. 마찰장을 유지했을 때와 다시 뽑았을 때의 전체 성공률 차이는 −0.0014 [−0.0076, +0.0049]로, 논문이 사전에 정한 허용 범위에 들어왔다. [Appendix A.1, Tables 3–4](https://arxiv.org/pdf/2612.11970v1#page=11)

당길 때 미끄러졌는지만 입력한 모델은 원래 마찰장에서의 밀기 결과를 예측할 때 확률의 평균제곱오차를 0.00307 줄였다. 그런데 바로 그 모델의 matched score는 −0.00318이었다. Brier score로 첫 번째 결과만 평가하면 두 예측 중 어느 쪽이 원래 마찰장에서의 성공 여부를 더 잘 설명하는지 알 수 있다. 같은 관측을 본 두 예측의 차이가 실제로 마찰장을 바꿨을 때의 결과 차이만큼이어야 한다는 조건은 따로 검사해야 한다. 가까운 곳에서 얻은 여러 상태 수치를 입력하면 왜 음수가 나오는지 수치로 보인다. 예측 방향이 결과와 일치해서 얻는 항은 +1.73 × 10⁻³이었고 갱신량 제곱은 2.42 × 10⁻³이었다. 후자를 빼면 원래 점수 −0.69 × 10⁻³이 된다. 가까운 위치의 점수는 먼 위치보다 좋았고, 같은 물성을 가진 표본끼리만 관측을 뒤섞어 학습한 대조군보다 원래의 짝을 보존한 쪽이 좋았다. 이 갱신량에 검증 집합에서 정한 배율을 곱하자 기존 평가 집합의 점수는 +0.36(95% 구간 [+0.13, +0.61])이 됐다. 두 결과의 차이 D를 직접 학습한 ridge regression은 +0.42였다. 두 점수의 단위는 10⁻³이다. [Table 1](https://arxiv.org/pdf/2612.11970v1#page=10) · [Table 4](https://arxiv.org/pdf/2612.11970v1#page=11)

{% assign score_figure = page.figures[2] %}
{% include paper-figure.html figure=score_figure lang="ko" %}

### 두 예측의 차이를 학습 목표에 넣으면 크기를 바로잡을까?

Stage 2에서는 네트워크 구조와 학습 seed를 맞추고 새로 생성한 같은 그룹에서 비교했다. 기준 모델에는 블록 전체의 물성을 나타내는 잠재 후보(slot) 16개와 국소 마찰을 나타내는 후보 4개가 있으며, 네트워크 너비는 128이다. 두 모델 모두 두 사건의 성공 확률에 각각 Brier loss를 적용했다. 한 모델에만 확률 차이 h를 실제 두 결과의 차이에 맞추는 항을 더했다. 검증에서 고른 이 항의 가중치는 λ = 1이었다. 실제 확률 분포를 모델이 표현할 수 있는 모집단에서는 이 항을 추가해도 최적의 예측 확률이 같다. 새 표준 그룹 120개에서 이 항을 추가한 효과는 −0.05 × 10⁻³였고 쌍체 구간은 같은 단위로 [−0.28, +0.18]이었다. 두 모델 모두 갱신 방향은 관측된 국소 효과와 맞았지만 크기에 대한 벌점이 더 커서 최종 점수가 0 아래로 떨어졌다. [§3.2, 식 8–10](https://arxiv.org/pdf/2612.11970v1#page=4) · [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16)

두 가지 보조 비교에서는 같은 관측을 모델이 받아들이는 방식을 바꿨다. 첫 번째는 실제 관측 X에 모델이 부여한 가능도가 높아지도록 loss를 추가한다. 두 번째는 블록 형상에 따라 0과 1 사이의 배율을 정하는 gate를 두고 h에 곱한다. 같은 형상이면 어떤 관측이 나오든 이 배율은 일정하다. 대조군에도 똑같은 형상 정보를 주었으므로 gate로 갱신량을 직접 줄이는 효과를 볼 수 있다. 표의 앞 두 수치 열은 각각 해당 대조군과의 점수 차이이고, 마지막 열은 h = 0을 기준으로 삼은 gated model 자체의 점수다. 모두 10⁻³ 단위다. [§§3.2–5](https://arxiv.org/pdf/2612.11970v1#page=5) · [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16)

| 새 시뮬레이션 평가 조건 | 관측 가능도 loss 추가 효과 | 형상 입력에 gate 추가 효과 | gated model 자체 점수 |
| --- | ---: | ---: | ---: |
| 표준 블록, 35 mm 마찰장 | +0.79 | +0.32 | +0.06 |
| 더 짧고 넓은 블록 | +0.41 | +0.09 | +0.21 |
| 같은 시작 상태, 2 mm 마찰장 | +1.71 | +0.98 | −0.32 |

Gate는 세 조건 모두에서 대조군보다 나았다. 짧고 넓은 블록에서는 자체 점수의 95% 구간도 [+0.07, +0.37] × 10⁻³로 0보다 높았다. 그러나 2 mm 마찰장의 경우 모든 모델에서 자체 점수의 점 추정치가 음수였다. 이 비교에서 관측 가능한 시작 상태, 블록 전체 물성, 동작 명령은 같았다. 마찰의 공간 상관 길이를 줄이면 패드 하나가 닿는 면적 안에서도 마찰이 여러 차례 달라져 패드에 전달되는 차이는 작아진다. 패드 면적으로 평균한 로그 마찰의 표준편차가 0.248에서 0.099로 줄었다. 따라서 이 실험의 성능 하락에는 상관 길이뿐 아니라 유효한 국소 신호의 크기 변화도 함께 작용할 수 있다. [Table 15](https://arxiv.org/pdf/2612.11970v1#page=16) · [Table 18](https://arxiv.org/pdf/2612.11970v1#page=18)

### 영상에 남은 증거와 다음 접촉까지 남는 정보

영상 실험의 각 clip에는 탐색 직전 한 프레임과 당기는 동안의 24프레임이 담겼다. 카메라에는 블록과 탁자가 보이고, 밀기가 시작되기 전에 clip이 끝난다. 학습을 동결한 V-JEPA 2.1에서 특징을 뽑고, 예측 head에 관측 가능한 맥락과 함께 입력했다. 첫 표준 평가 집합에서 검증 배율을 적용한 영상의 점수는 +0.10 × 10⁻³, 상태 수치의 점수는 +0.36 × 10⁻³이었다. Fig. 4 오른쪽은 다른 방식으로 영상 특징을 읽는 새 Stage 2 실험이다. 전체 영상 token을 평균한 뒤 구간으로 나누어 사용한 모델에서, 올바른 관측과 결과의 짝으로 학습한 쪽과 같은 그룹·맥락·전체 물성 안에서 관측을 뒤섞어 학습한 쪽의 차이는 −0.13(95% 구간 [−0.31, +0.04], 단위 10⁻³)이었다. 영상 특징에 움직임 정보가 남는다는 결과만으로는 임의의 readout이 그 정보를 활용해 국소 효과를 더 잘 추정할 것이라고 말하기 어렵다. [Appendix A.2](https://arxiv.org/pdf/2612.11970v1#page=13) · [Table 12](https://arxiv.org/pdf/2612.11970v1#page=15) · [Table 16](https://arxiv.org/pdf/2612.11970v1#page=17)

{% assign video_figure = page.figures[3] %}
{% include paper-figure.html figure=video_figure lang="ko" %}

마지막 실험은 블록 전체 물성은 그대로 두고 매번 새로운 곳에서 네 차례 접촉하는 에피소드다. 각 policy는 선택한 탐색의 관측을 받고, 실제로 밀었다면 그 결과도 본다. 한 policy는 W의 사후확률을 다음 접촉으로 가져가고, 다른 policy는 매번 최초의 사전확률로 되돌린다. 시뮬레이터가 제공하는 물성 정답을 학습에 활용한 Stage 1 모델에서는 사후확률을 유지하면 에피소드당 순보상이 0.1496 올랐다. 자체적으로 학습한 잠재 물성 후보를 쓰는 Stage 2의 새 집합에서는 사후확률을 유지해도 접촉의 0.9%에서만 결정이 달라졌다. 에피소드당 보상 차이는 −0.0007 [−0.0082, +0.0071]이었고, 첫 번째와 네 번째 접촉 직전 사후확률의 평균 엔트로피도 2.692에서 2.670 nats로 조금 움직였다. 두 실험의 모델과 평가 집합이 다르므로 각 모델 안에서 유지와 초기화를 비교해야 한다. 학습한 물성 후보가 피드백에 거의 반응하지 않았다는 관찰은 그 모델에서 같은 행동을 되풀이한 이유를 설명한다. [Fig. 5](https://arxiv.org/pdf/2612.11970v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.11970v1#page=13) · [Table 17](https://arxiv.org/pdf/2612.11970v1#page=17)

## 추가 분석

접촉 관측을 쓰는 모델을 이 장치에서 평가할 때는 물어볼 것이 세 가지다. 성공 확률을 알맞게 바꿨는지, 그 변화가 실제 선택을 뒤집었는지, 한 곳의 피드백을 다음 접촉에서 활용했는지를 각각 대응하는 실험으로 점검할 수 있다. [§§5–6](https://arxiv.org/pdf/2612.11970v1#page=6)

**한계(저자).** 국소 효과를 채점하는 실험은 시뮬레이션 블록에 정해진 한 가지 밀기만 적용했다. 한 번 당겨 본 뒤 두 밀기 중 어느 쪽이 더 나을지 순위를 매기는 능력까지 확인하려면 두 행동 모두에서 마찰장을 바꾼 효과를 관측해야 한다. [§7](https://arxiv.org/pdf/2612.11970v1#page=8)

**확인 제안.** 탐색 비용을 고정하고 두 가지 밀기 명령에 마찰장 유지·재표집을 각각 적용한 뒤, 가까운 곳을 당긴 조건과 먼 곳을 당긴 조건에서 반복한다. 예측 순위가 뒤바뀐 조건, 여러 시작 상태에서 두 밀기의 쌍체 결과가 그 변화를 지지하는지, 실제 탐색 직후 선택한 밀기의 순보상을 함께 기록한다.

### 관련 논문

- [AP-SysID가 물체의 움직임에서 마찰과 질량중심을 추정하는 방법](/paper/p/2612.07122/)
- [6D 힘과 토크로 휴머노이드와 운반 물체의 운동을 연결하는 방법](/paper/p/2612.07233/)
- [Metamorphysics에서 예측한 파지를 실물로 검증한 결과](/paper/p/2612.29337/)
