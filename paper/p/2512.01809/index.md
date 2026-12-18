---
layout: paper-brief
nav_exclude: true
section: paper
title: "Much Ado About Noising: Dispelling the Myths of Generative Robotic Control"
description: "The Minimal Iterative Policy learns from noisy actions. In seven hard simulations, two network calls gave similar average success to nine calls with flow matching."
paper_id: arxiv:2512.01809
permalink: /paper/p/2512.01809/
comment_id: paper-2512.01809
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2025-12-01
language: en
comments: true
authors: [Chaoyi Pan, Giri Anantharaman, Nai-Chieh Huang, Claire Jin, Daniel Pfrommer, Chenyang Yuan, Frank Permenter, Guannan Qu, Nicholas Boffi, Guanya Shi, Max Simchowitz]
affiliations: [Carnegie Mellon University, Massachusetts Institute of Technology, Toyota Research Institute]
venue: "ICLR 2026"
paper_version: v3
paper_url: https://arxiv.org/abs/2512.01809v3
aliases: [MIP, Minimal Iterative Policy, Much Ado About Noising]
resource_links:
  - {label: Project, url: "https://simchowitzlabpublic.github.io/much-ado-about-noising-project/"}
  - {label: Code, url: "https://github.com/simchowitzlabpublic/much-ado-about-noising"}
  - {label: Docs, url: "https://simchowitzlabpublic.github.io/much-ado-about-noising/"}
  - {label: Dataset, url: "https://huggingface.co/datasets/ChaoyiPan/mip-dataset"}
  - {label: Checkpoints, url: "https://huggingface.co/ChaoyiPan/mip-checkpoints"}
  - {label: ICLR proceedings, url: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/9299ca9ed58731945e934adb5b71728c-Abstract-Conference.html"}
summary: "With the network held fixed, regression policies match flow policies on most imitation benchmarks, and flow's remaining edge on high-precision tasks comes from supervised iterative computation with injected noise rather than from modeling multi-modal actions. The authors' two-call deterministic Minimal Iterative Policy (MIP) averages 1.02 times flow's success on the seven hardest settings with 2 network calls instead of 9."
summary_ko: "같은 network로 비교하면 regression policy는 대부분의 imitation benchmark에서 flow policy와 비슷했고, 정밀 조작에서 남는 flow의 우위는 multi-modal action 모델링이 아니라 noise를 주입한 supervised iterative computation에서 나왔다. 저자들이 만든 deterministic 2-call policy MIP는 가장 어려운 7개 setting에서 network 호출 9번 대신 2번으로 flow 대비 평균 1.02배의 success rate를 냈다."
paper_format: analysis
paper_tags: [domain.robotics, domain.machine-learning, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.empirical-analysis, contribution.method, contribution.theory, artifact.policy, artifact.theorem, learning.behavior-cloning, learning.imitation-learning, issue.baseline-fairness, protocol.theoretical-proof, release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.open-data]
featured_tags: [modelname.mip, contribution.empirical-analysis, mechanism.iterative-refinement, bench.robomimic]
conditions:
  - label: "MIP · one network called twice · noise only in the second training input · deterministic inference"
    source: "Section 4.1, Eqs. 4.4–4.5"
    tags: [methodrole.proposed-method, modelname.mip, mechanism.iterative-refinement, mechanism.regression, objective.action-regression, inference.deterministic, acceleration.step-reduction, execution.action-chunking, traincoverage.single-task-training]
  - label: "Released default mip_loss and mip_sampler · second input a + 0.1z, errors scaled by 1/0.9 and 1/0.1"
    source: "Code commit 9f28318, mip/losses.py and mip/samplers.py"
    tags: [methodrole.proposed-method, modelname.mip, repro.hyperparameters]
  - label: "Simulation · robomimic, Push-T and Kitchen, state and image · regression and flow on matched backbones"
    source: "Fig. 2, Section 3.1 and Tables 12–13"
    tags: [methodrole.baseline, mechanism.regression, mechanism.flow-matching, inference.multi-step, evalenv.simulation, bench.robomimic, envframework.robosuite, taskname.tool-hang, armmodel.franka-panda, eef.parallel-gripper, armcount.bimanual, modality.rgb, backbone.u-net, backbone.transformer, backbone.dit, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
  - label: "Simulation · Adroit and MetaWorld point clouds with DP3 · regression vs flow"
    source: "Fig. 2 and Table 14"
    tags: [methodrole.baseline, mechanism.regression, mechanism.flow-matching, evalenv.simulation, bench.meta-world, modality.point-cloud, eef.dexterous-hand, backbone.u-net, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
  - label: "LIBERO · π₀ fine-tuned on 130 tasks with the MIP objective · 82.2% on LIBERO-10"
    source: "Table 4 and Appendix B.3"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, modelname.mip, lineage.foundation-vla, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, modality.language, modality.rgb, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO · π₀ fine-tuned on 130 tasks with flow (10 steps) or regression · 81.6% and 78.0% on LIBERO-10"
    source: "Table 4 and Appendix B.3"
    tags: [methodrole.baseline, modelname.pi0, mechanism.flow-matching, mechanism.regression, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, probe.matched-baseline]
  - label: "Flow policy · zero noise, random noise or mean of 64 samples · Push-T, Kitchen, Tool-Hang"
    source: "Table 1 and Fig. 3"
    tags: [methodrole.baseline, mechanism.flow-matching, inference.deterministic, inference.stochastic, inference.sampling, probe.counterfactual-test, evalenv.simulation, taskname.tool-hang, metric.success-rate]
  - label: "Deterministic re-collected demonstrations · flow vs regression gap 20 to 8 points"
    source: "Table 2 and Appendix D.2"
    tags: [methodrole.baseline, mechanism.flow-matching, mechanism.regression, probe.controlled-ablation, datasource.simulation-data, collectionmethod.policy-rollouts, evalenv.simulation, metric.success-rate, statistics.multiple-seeds]
  - label: "State Tool-Hang · SF, RR and MIP variants on three backbones · MIP 0.80, RR 0.54"
    source: "Table 8, Fig. 1 and Fig. 8"
    tags: [methodrole.ablation, modelname.mip, mechanism.iterative-refinement, probe.controlled-ablation, evalenv.simulation, bench.robomimic, taskname.tool-hang, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
  - label: "State Tool-Hang and Transport · MIP vs two-step CTM distilled from flow"
    source: "Table 5"
    tags: [methodrole.baseline, mechanism.consistency-model, inference.distillation-based-sampling, acceleration.policy-distillation, evalenv.simulation, bench.robomimic, taskname.tool-hang, metric.success-rate]
  - label: "State Tool-Hang · validation and off-manifold error on perturbed states"
    source: "Table 6 and Appendix E.2"
    tags: [methodrole.proposed-method, modelname.mip, protocol.offline-evaluation, probe.input-perturbation, taskname.tool-hang]
  - label: "State Tool-Hang, Chi-UNet · MIP with one or two calls · 0.50 vs 0.74"
    source: "Table 16"
    tags: [methodrole.proposed-method, modelname.mip, backbone.u-net, inference.single-step, evalenv.simulation, taskname.tool-hang, metric.success-rate, statistics.multiple-seeds]
figures:
  - image: /paper/p/2512.01809/images/mip-overview.png
    alt:
      en: "Left, six hypotheses for why generative policies win, five crossed out and manifold learning checked. Middle, a Venn diagram of distribution learning, noise injection and supervised iterative computation. Right, success relative to flow for regression, SF, RR, MIP and flow."
      ko: "왼쪽은 generative policy가 우세한 이유로 제시된 가설 6개 중 5개가 기각되고 manifold learning만 남은 표, 가운데는 distribution learning·noise injection·supervised iterative computation의 Venn diagram, 오른쪽은 regression·SF·RR·MIP·flow의 flow 대비 success rate."
    caption:
      en: "Find MIP in the Venn diagram where the noise and iterative-computation circles overlap outside distribution learning. The bars on the right average success relative to flow over the seven hardest settings, and only the policy with both components reaches flow."
      ko: "Venn diagram에서 MIP는 distribution learning 밖에서 noise 원과 iterative computation 원이 겹치는 자리에 있다. 오른쪽 막대는 가장 어려운 7개 setting에서 flow 대비 success rate의 평균이며, 두 요소를 모두 가진 policy만 flow 수준에 이른다."
    locator: Fig. 1
    source: https://arxiv.org/html/2512.01809v3#S0.F1
  - image: /paper/p/2512.01809/images/mip-regression-vs-flow.png
    alt:
      en: "Bar chart of regression success relative to flow across LIBERO, state, image and point-cloud benchmarks, with a red dashed line before four tasks where regression drops."
      ko: "LIBERO·state·image·point-cloud benchmark에서 flow 대비 regression success rate를 그린 막대 그래프. 빨간 점선 오른쪽 4개 task에서 regression이 떨어진다."
    caption:
      en: "Each pair shares one architecture, with flow set to 1. Left of the red line, regression stays within 5% of flow; right of it are Tool-Hang and Transport, the high-precision settings where the gap remains."
      ko: "각 막대 쌍은 같은 architecture이고 flow를 1로 맞췄다. 빨간 점선 왼쪽에서는 regression이 flow와 5% 이내로 비슷하고, 오른쪽의 Tool-Hang과 Transport처럼 정밀도가 필요한 setting에서만 차이가 남는다."
    locator: Fig. 2
    source: https://arxiv.org/html/2512.01809v3#S3.F2
---

## At a Glance

- **Problem.** Flow and diffusion policies are often credited with modeling multi-modal demonstrations or expressing sharper observation-to-action maps. Earlier comparisons with regression, however, usually changed the network or the action chunking along with the objective.
- **Contribution.** The authors run regression on the same backbones as flow by zeroing the noise input and flow time, test the multi-modality and expressivity explanations directly, and split a generative policy into distribution learning (C1), training-time noise (C2) and supervised iterative computation (C3).
- **Novelty.** The Minimal Iterative Policy (MIP) keeps only C2 and C3. One network is called twice, first from a zero input and then from a noised expert action during training or its own first output at inference. Both outputs regress the expert action, and inference uses no noise.
- **Evidence.** With matched backbones, regression stays within 5% of flow except on four Tool-Hang and Transport settings. On the seven hardest settings, success relative to flow averages 0.74 for regression, 0.74 for noise alone, 0.73 for two noiseless supervised steps and 1.02 for MIP, which uses 2 network calls against flow's 9.
- **Limitation.** All experiments are in simulation. The authors link MIP's advantage to lower off-manifold error but leave the mechanism unexplained, and the released default loss differs from the paper's equations.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

The paper tests five common explanations for the success of generative control policies: pixel observations, multi-modal data, expressivity from iterative computation, representation learning from noise, and training stability. [Section 1](https://arxiv.org/html/2512.01809v3#S1)

- **Same network for both objectives.** Regression calls the flow network with a zero input and flow time zero, and minimizes the squared error to the expert action. The single-task backbones are Chi-UNet, Chi-Transformer and Sudeep-DiT at about 20M parameters, with RNN and MLP variants in the appendix. Flow integrates 9 Euler steps, or 10 on LIBERO. [Section 3.1](https://arxiv.org/html/2512.01809v3#S3.SS1) · [Appendix B.2](https://arxiv.org/html/2512.01809v3#A2.SS2)
- **Multi-modality probes.** At ambiguous states, such as the Push-T symmetry axis, the start of Kitchen and Tool-Hang before insertion, the authors sample many flow actions and score them with Monte-Carlo Q-values. They also execute the zero-noise action, a random sample and the mean of 64 samples, and they retrain on demonstrations re-collected from a deterministic flow policy. [Section 3.2](https://arxiv.org/html/2512.01809v3#S3.SS2)
- **Component ablation.** Every variant uses one network π(o, I, t) that outputs an action, with t* = 0.9 and Gaussian noise z of the action's shape.

| Policy | C1 / C2 / C3 | Training: input → target | Calls at inference |
| --- | --- | --- | ---: |
| Regression | – / – / – | (0, 0) → a | 1 |
| Straight Flow (SF) | – / ✓ / – | (z, 0) → a | 1 |
| Residual Regression (RR) | – / – / ✓ | (0, 0) → 0.9a, then (first output with stop-gradient, 0.9) → a | 2 |
| MIP | – / ✓ / ✓ | (0, 0) → a and (0.9a + 0.1z, 0.9) → a | 2 |
| Flow | ✓ / ✓ / ✓ | (ta + (1 − t)z, t) → velocity a − z | 9 |

**MIP in practice.** At inference, the first call gives â₀ = π(o, 0, 0) and the second gives â = π(o, 0.9â₀, 0.9) from the same observation. The robot executes â, with no new sensing between the two calls. The action is a normalized chunk; in the public state Tool-Hang configuration it is 10 steps of a 10-D command (3 for position, 6 for rotation, 1 for the gripper), trained for 300k steps at batch size 1024. The released default `mip_loss` feeds a + 0.1z rather than 0.9a + 0.1z, `mip_sampler` passes the first output unscaled, and the two errors are divided by 0.9 and 0.1 before squaring, so the second term weighs 81 times the first. The paper's form remains available as `mip_origin_loss` and `mip_origin_sampler`. For π₀ on LIBERO, t is drawn from {0, 0.9} with zero initial noise. [Eqs. 4.4–4.5](https://arxiv.org/html/2512.01809v3#S4.SS1) · [Released loss](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/mip/losses.py#L181-L262) · [Released sampler](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/mip/samplers.py#L120-L164) · [Tool-Hang configuration](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/examples/configs/task/tool_hang_ph_state.yaml)

## Findings

Single-task results average three seeds. Fig. 2 takes the best checkpoint and the best architecture for each method, while Tables 8 and 16 average five checkpoints. The paper does not state how many evaluation episodes lie behind each success rate. [Appendix B](https://arxiv.org/html/2512.01809v3#A2)

| Question and setting | Comparison | Result |
| --- | --- | --- |
| **Does flow beat regression on the same network?** State, image and point-cloud single-task suites, plus LIBERO with π₀. | Regression success relative to flow, set to 1. | Within 5% except Tool-Hang (state and image) and Transport (two state datasets). [Fig. 2](https://arxiv.org/html/2512.01809v3#S3.F2) |
| **Do flow samples form separate modes?** Push-T, Kitchen, Tool-Hang. | Execute zero noise, a random sample, or the mean of 64 samples. | 0.97 / 0.97 / 0.95, 0.99 / 0.99 / 0.97 and 0.78 / 0.80 / 0.76. [Table 1](https://arxiv.org/html/2512.01809v3#S3.T1) |
| **Does the gap survive deterministic data?** Three architectures × three seeds. | Original demonstrations vs demonstrations re-collected from flow with zero noise. | Flow vs regression 0.78 vs 0.58, then 0.72 vs 0.64. [Table 2](https://arxiv.org/html/2512.01809v3#S3.T2) |
| **Which component matters?** State Tool-Hang, three architectures × five checkpoints. | Two calls in each two-step variant. | MIP 0.80, two-step denoising 0.80, MIP trained on its own first output 0.64, RR 0.54, MIP without first-step supervision 0.42. SF 0.52–0.55 at 1, 3 or 9 calls. [Table 8](https://arxiv.org/html/2512.01809v3#A1.T8) |
| **Does it carry over to a VLA?** LIBERO, π₀ fine-tuned for 50k steps on all 130 tasks. | Flow (10 steps) / MIP / L2 regression, in %. | Object 97.4 / 95.8 / 92.6, Goal 95.0 / 95.2 / 94.6, Spatial 95.8 / 97.6 / 97.2, LIBERO-10 81.6 / 82.2 / 78.0. [Table 4](https://arxiv.org/html/2512.01809v3#S4.T4) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**What separates MIP and flow from regression.** On state Tool-Hang, error on held-out demonstrations is similar (L2 0.069 for MIP, 0.073 for regression, 0.074 for flow). On perturbed states off the demonstrations, the part of the predicted action outside the span of nearby expert actions is 0.043 for MIP and 0.032 for flow against 0.058 for regression, while SF (0.061) and RR (0.057) stay at regression's level. On Chi-UNet, MIP scores 0.50 with its first call alone and 0.74 with both, and flow reaches 0.66 at 9 calls. [Table 6](https://arxiv.org/html/2512.01809v3#S5.T6) · [Table 16](https://arxiv.org/html/2512.01809v3#A2.T16)

## Further Analysis

The paper asks which ingredient of a flow policy accounts for its success once the network is held fixed, and its answer gives a two-call deterministic head that can replace a 9-step sampler. It also leaves a protocol rule worth keeping: match the backbone and chunk length before crediting the objective.

**Limitation (authors).** They state that no known mechanism explains the lower off-manifold error, and that RL fine-tuning, large-scale pretraining and long-horizon planning remain untested. [Section 5.1](https://arxiv.org/html/2512.01809v3#S5.SS1) · [Section 7](https://arxiv.org/html/2512.01809v3#S7)

**Limitation (my reading).** The second call's contribution depends on the backbone and protocol. It is 24 points on Chi-UNet in Table 16, while a [Work Log study on this blog](/work-log/mip-second-call/) that retrained the Sudeep-DiT transformer for the paper's 300k updates measured +0.8 points on Tool-Hang and +3.8 on average over three tasks, in simulation with three seeds and without peer review.

**Proposed check.** For each backbone in Table 8, report first-call-only and two-call success from the same checkpoints with a paired confidence interval, under both the released 1 : 81 loss weights and equal weights. [Table 8](https://arxiv.org/html/2512.01809v3#A1.T8) · [Table 16](https://arxiv.org/html/2512.01809v3#A2.T16)

### Related Papers

- [How FAR generates an action chunk in one pass](/paper/p/2612.07966/)
- [What changing video noise does to a few-step LingBot-VA policy](/paper/p/2612.17052/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Flow·diffusion policy의 우위는 흔히 multi-modal 시연을 표현하거나 더 급격한 observation-to-action mapping을 표현할 수 있기 때문이라고 설명된다. 그러나 기존의 regression 비교는 objective와 함께 network나 action chunking까지 바꾸는 경우가 많았다.
- **기여.** 저자들은 noise input과 flow time을 0으로 두어 regression을 flow와 같은 backbone에서 학습하고, multi-modality와 expressivity 설명을 직접 검증한다. 또 generative policy를 distribution learning(C1), 학습 중 noise 주입(C2), supervised iterative computation(C3)으로 나눈다.
- **Novelty.** Minimal Iterative Policy(MIP)는 C2와 C3만 남긴다. 같은 network를 두 번 호출하는데, 첫 호출은 0 입력에서 시작하고 두 번째 호출은 학습 때는 noise를 더한 expert action을, inference 때는 첫 출력을 받는다. 두 출력 모두 expert action을 regression target으로 삼고 inference에는 noise가 없다.
- **검증.** Backbone을 맞추면 regression은 Tool-Hang과 Transport의 4개 setting을 빼고 flow와 5% 이내로 비슷했다. 가장 어려운 7개 setting에서 flow 대비 success rate 평균은 regression 0.74, noise만 쓴 SF 0.74, noise 없이 두 step을 감독한 RR 0.73, MIP 1.02였고, MIP는 network를 flow의 9번 대신 2번 호출한다.
- **한계.** 모든 실험이 simulation이다. 저자들은 MIP의 이점을 낮은 off-manifold error와 연결하지만 그 원인은 설명하지 못했다고 밝힌다. 공개 code의 기본 loss도 논문 수식과 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 비교 설계와 통제 조건

논문은 generative control policy의 성공을 설명하는 다섯 가지 통념을 검증한다. Pixel observation, multi-modal data, iterative computation에서 오는 expressivity, noise로 인한 representation learning, 학습 안정성이다. [Section 1](https://arxiv.org/html/2512.01809v3#S1)

- **두 objective에 같은 network를 쓴다.** Regression은 flow network에 0 입력과 flow time 0을 넣어 호출하고, expert action과의 squared error를 줄인다. Single-task backbone은 약 20M parameter의 Chi-UNet, Chi-Transformer, Sudeep-DiT이고, appendix에서 RNN과 MLP도 비교한다. Flow는 Euler 9 step(LIBERO는 10 step)으로 적분한다. [Section 3.1](https://arxiv.org/html/2512.01809v3#S3.SS1) · [Appendix B.2](https://arxiv.org/html/2512.01809v3#A2.SS2)
- **Multi-modality를 직접 확인한다.** Push-T의 대칭축, Kitchen의 시작 상태, 삽입 직전의 Tool-Hang처럼 모호한 state에서 flow action을 여러 개 sampling하고 Monte-Carlo Q-value로 평가한다. Zero-noise action, random sample, 64개 sample의 평균을 각각 실행해 비교하고, deterministic flow policy로 다시 수집한 시연으로도 재학습한다. [Section 3.2](https://arxiv.org/html/2512.01809v3#S3.SS2)
- **구성 요소를 하나씩 뺀다.** 모든 변형은 action을 출력하는 network π(o, I, t) 하나를 쓰고, t* = 0.9이며 z는 action과 같은 shape의 Gaussian noise다.

| Policy | C1 / C2 / C3 | 학습: input → target | Inference 호출 수 |
| --- | --- | --- | ---: |
| Regression | – / – / – | (0, 0) → a | 1 |
| Straight Flow (SF) | – / ✓ / – | (z, 0) → a | 1 |
| Residual Regression (RR) | – / – / ✓ | (0, 0) → 0.9a, 이어서 (stop-gradient한 첫 출력, 0.9) → a | 2 |
| MIP | – / ✓ / ✓ | (0, 0) → a와 (0.9a + 0.1z, 0.9) → a | 2 |
| Flow | ✓ / ✓ / ✓ | (ta + (1 − t)z, t) → velocity a − z | 9 |

**MIP 구현.** Inference에서는 첫 호출로 â₀ = π(o, 0, 0)을, 같은 observation으로 두 번째 호출 â = π(o, 0.9â₀, 0.9)를 계산하고 로봇은 â를 실행한다. 두 호출 사이에 새로 sensing하지 않는다. Action은 정규화한 chunk이며, 공개된 state Tool-Hang 설정에서는 10차원 명령(position 3, rotation 6, gripper 1)의 10 step이고 batch size 1024로 300k step 학습한다. 공개 기본값인 `mip_loss`는 0.9a + 0.1z 대신 a + 0.1z를 넣고, `mip_sampler`는 첫 출력을 scaling하지 않고 넘긴다. 두 오차는 제곱하기 전에 각각 0.9와 0.1로 나누므로 두 번째 항의 가중치가 첫 항의 81배다. 논문 수식대로의 구현은 `mip_origin_loss`와 `mip_origin_sampler`로 남아 있다. LIBERO의 π₀에서는 t를 {0, 0.9}에서 뽑고 초기 noise를 0으로 둔다. [Eqs. 4.4–4.5](https://arxiv.org/html/2512.01809v3#S4.SS1) · [공개 loss](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/mip/losses.py#L181-L262) · [공개 sampler](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/mip/samplers.py#L120-L164) · [Tool-Hang 설정](https://github.com/simchowitzlabpublic/much-ado-about-noising/blob/9f28318b6f913dda9a63aa65cdab2f1bf4c2a0e4/examples/configs/task/tool_hang_ph_state.yaml)

## Generative policy의 이점은 어디서 오는가

Single-task 결과는 seed 3개의 평균이다. Fig. 2는 method마다 가장 좋은 checkpoint와 architecture를 고른 값이고, Table 8과 16은 checkpoint 5개의 평균이다. 각 success rate가 몇 번의 평가 episode에서 나왔는지는 논문에 없다. [Appendix B](https://arxiv.org/html/2512.01809v3#A2)

| 질문과 실험 환경 | 비교 조건 | 결과 |
| --- | --- | --- |
| **같은 network에서도 flow가 regression보다 나은가?** State·image·point-cloud single-task suite와 π₀로 학습한 LIBERO. | Flow를 1로 둔 regression의 상대 success rate. | Tool-Hang(state, image)과 Transport(state dataset 2개)를 빼면 5% 이내였다. [Fig. 2](https://arxiv.org/html/2512.01809v3#S3.F2) |
| **Flow sample이 서로 다른 mode를 이루는가?** Push-T, Kitchen, Tool-Hang. | Zero noise, random sample, 64개 sample 평균을 각각 실행. | 0.97 / 0.97 / 0.95, 0.99 / 0.99 / 0.97, 0.78 / 0.80 / 0.76. [Table 1](https://arxiv.org/html/2512.01809v3#S3.T1) |
| **Deterministic data에서도 차이가 남는가?** Architecture 3개 × seed 3개. | 원래 시연과, zero-noise flow로 다시 수집한 시연. | Flow와 regression은 0.78과 0.58에서 0.72와 0.64가 됐다. [Table 2](https://arxiv.org/html/2512.01809v3#S3.T2) |
| **어떤 구성 요소가 중요한가?** State Tool-Hang, architecture 3개 × checkpoint 5개. | 두 step 변형은 모두 2번 호출. | MIP 0.80, two-step denoising 0.80, 자기 첫 출력으로 학습한 MIP 0.64, RR 0.54, 첫 step 감독을 뺀 MIP 0.42. SF는 1, 3, 9번 호출에서 0.52–0.55. [Table 8](https://arxiv.org/html/2512.01809v3#A1.T8) |
| **VLA에서도 성립하는가?** LIBERO 130개 task 전체로 π₀를 50k step fine-tuning. | Flow(10 step) / MIP / L2 regression, 단위 %. | Object 97.4 / 95.8 / 92.6, Goal 95.0 / 95.2 / 94.6, Spatial 95.8 / 97.6 / 97.2, LIBERO-10 81.6 / 82.2 / 78.0. [Table 4](https://arxiv.org/html/2512.01809v3#S4.T4) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**MIP와 flow가 regression과 다른 점.** State Tool-Hang에서 held-out 시연에 대한 오차는 비슷했다(L2 기준 MIP 0.069, regression 0.073, flow 0.074). 시연에서 벗어나도록 교란한 state에서는 예측 action 중 주변 expert action들이 span하는 공간 밖에 남는 성분이 MIP 0.043, flow 0.032, regression 0.058이었고, SF(0.061)와 RR(0.057)은 regression 수준이었다. Chi-UNet에서 MIP는 첫 호출만 쓰면 0.50, 두 호출을 모두 쓰면 0.74였고 flow는 9번 호출로 0.66이었다. [Table 6](https://arxiv.org/html/2512.01809v3#S5.T6) · [Table 16](https://arxiv.org/html/2512.01809v3#A2.T16)

## 추가 분석

이 논문은 network를 고정했을 때 flow policy의 성공이 어느 요소에서 오는지 묻고, 그 답으로 9-step sampler를 대신할 수 있는 deterministic 2-call head를 제시한다. Objective의 효과를 주장하기 전에 backbone과 chunk 길이부터 맞춰야 한다는 비교 원칙도 가져갈 만하다.

**한계(저자).** 저자들은 off-manifold error가 낮아지는 원인을 설명할 메커니즘이 아직 없고, RL fine-tuning, 대규모 pretraining, long-horizon planning에서는 검증하지 않았다고 밝힌다. [Section 5.1](https://arxiv.org/html/2512.01809v3#S5.SS1) · [Section 7](https://arxiv.org/html/2512.01809v3#S7)

**한계(필자의 판단).** Second call의 몫은 backbone과 평가 방식에 따라 달라진다. Table 16의 Chi-UNet에서는 24%p였지만, 논문과 같은 300k update로 Sudeep-DiT transformer를 다시 학습한 [이 블로그의 Work Log 연구](/work-log/mip-second-call/)에서는 Tool-Hang +0.8%p, 세 task 평균 +3.8%p였다. 이 연구는 simulation과 seed 3개에 한정되고 peer review를 거치지 않았다.

**확인 제안.** Table 8의 backbone마다 같은 checkpoint에서 첫 호출만 쓴 success rate와 두 호출을 쓴 success rate를 paired confidence interval과 함께 보고하고, 공개 기본값인 1 : 81 loss 가중치와 같은 가중치를 각각 비교할 수 있다. [Table 8](https://arxiv.org/html/2512.01809v3#A1.T8) · [Table 16](https://arxiv.org/html/2512.01809v3#A2.T16)

### 관련 논문

- [FAR가 한 번의 추론으로 연속 동작을 생성하는 방법](/paper/p/2612.07966/)
- [LingBot-VA의 추론 단계를 줄일 때 영상 잡음이 미치는 영향](/paper/p/2612.17052/)
