---
layout: paper-brief
title: "ForceVLA: Enhancing VLA Models with a Force-aware MoE for Contact-rich Manipulation"
description: "ForceVLA routes 6D force and torque readings through a mixture of experts. It inserted a plug in 16 of 20 trials versus 12 for π₀ with force added to its state."
permalink: /paper/p/2505.22159/
nav_exclude: true
section: paper
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2025-05-28
language: en
comments: false
comment_id: paper-2505.22159
paper_id: arxiv:2505.22159
paper_version: v3
venue: NeurIPS 2025
authors: [Jiawen Yu, Hairuo Liu, Qiaojun Yu, Jieji Ren, Ce Hao, Haitong Ding, Guangyu Huang, Guofan Huang, Yan Song, Panpan Cai, Wenqiang Zhang, Cewu Lu]
affiliations: [Fudan University, Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai AI Lab, National University of Singapore, Shanghai University, Xi’an Jiaotong University, Noematrix Intelligence]
paper_url: https://arxiv.org/abs/2505.22159v3
resource_links:
  - {label: Proceedings, url: "https://papers.nips.cc/paper_files/paper/2025/hash/8633b46e12cc5f2ee1f05a6ca2c65b38-Abstract-Conference.html"}
  - {label: Code, url: "https://github.com/ft-robotic/ForceVLA"}
  - {label: Dataset, url: "https://huggingface.co/datasets/qiaojunyu/ForceVLA-real-data"}
  - {label: Project, url: "https://sites.google.com/view/forcevla2025"}
aliases: [ForceVLA, FVLMoE, ForceVLA-Data, π₀, pi0, Flexiv Rizon, Dahuan]
summary: "ForceVLA routes a 6D wrench through a mixture of experts after π₀’s vision-language encoder. In 20 real plug-insertion trials per policy, it succeeded 16 times, compared with 12 for π₀ with the wrench appended to its state and 9 for π₀ without force input."
summary_ko: "ForceVLA는 π₀의 vision-language encoder 뒤에서 6D wrench를 mixture of experts로 결합한다. 실제 plug insertion에서 각 policy를 20번씩 평가했을 때 ForceVLA는 16번, state에 wrench를 붙인 π₀는 12번, force input을 뺀 π₀는 9번 성공했다."
paper_format: method
paper_tags:
  - domain.physical-ai
  - domain.robotics
  - topic.robot-learning
  - topic.robot-manipulation
  - topic.contact-rich-manipulation
  - contribution.method
  - contribution.model
  - contribution.dataset
  - artifact.policy
  - goal.success-improvement
  - learning.imitation-learning
  - embodiment.fixed-base-arm
  - armcount.single-arm
  - eef.adaptive-gripper
  - modality.rgb
  - modality.proprioception
  - modality.language
  - cameraview.multi-view
  - cameraview.external-camera
  - cameraview.wrist-camera
  - release.open-code
  - release.training-code
  - release.open-data
  - release.demo-video
featured_tags: [goal.success-improvement, lineage.pi0-based, signal.estimated-tcp-6d-wrench, backbone.mixture-of-experts]
conditions:
  - label: "Real robot · plug insertion · ForceVLA · 16/20"
    source: "Sections 4–5, Fig. 5 and Table 4"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, task.insertion, protocol.closed-loop-rollout, traincoverage.single-task-training,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: &wrench
      - [modality.force-torque, signal.6d-wrench, origin.estimated, reference.tcp, granularity.end-effector, frame.world-frame, use.policy-input, stage.training-and-inference, ablation.with-force-torque]
  - label: "Real robot · USB insertion · ForceVLA · 5/20"
    source: "Sections 4–5, Fig. 5 and Table 4"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, task.insertion, protocol.closed-loop-rollout, traincoverage.single-task-training,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Real robot · bottle pumping · ForceVLA · 67%"
    source: "Section 5.1 and Fig. 5"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, scenario.tabletop, protocol.closed-loop-rollout, traincoverage.single-task-training,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Real robot · board wiping · ForceVLA · 64% motion / 27% full erasure"
    source: "Section 5.1 and Fig. 5"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, task.wiping, task.tool-use, protocol.closed-loop-rollout, traincoverage.single-task-training,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Real robot · cucumber peeling · ForceVLA · 100%"
    source: "Section 5.1 and Fig. 5"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, task.tool-use, protocol.closed-loop-rollout, traincoverage.single-task-training,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Real robot · plug insertion · π₀-base with wrench in state · 12/20"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, trainstage.fine-tuning, evalenv.real-robot, metric.success-rate, task.insertion, modelname.pi0, fusion.concatenation, adapt.input-extension, mechanism.flow-matching, protocol.closed-loop-rollout]
    sensors: *wrench
  - label: "Real robot · USB insertion · π₀-base with wrench in state · 1/20"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, trainstage.fine-tuning, evalenv.real-robot, metric.success-rate, task.insertion, modelname.pi0, fusion.concatenation, adapt.input-extension, mechanism.flow-matching, protocol.closed-loop-rollout]
    sensors: *wrench
  - label: "Real robot · plug insertion · π₀-base without force · 9/20"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, trainstage.fine-tuning, evalenv.real-robot, metric.success-rate, task.insertion, modelname.pi0, mechanism.flow-matching, ablation.without-force-torque, protocol.closed-loop-rollout]
  - label: "Real robot · USB insertion · π₀-base without force · 1/20"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, trainstage.fine-tuning, evalenv.real-robot, metric.success-rate, task.insertion, modelname.pi0, mechanism.flow-matching, ablation.without-force-torque, protocol.closed-loop-rollout]
  - label: "Real robot · π₀-FAST baseline with wrench in state"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, modelname.pi0-fast, evalenv.real-robot, metric.success-rate, fusion.concatenation, adapt.input-extension, protocol.closed-loop-rollout]
    sensors: *wrench
  - label: "Real robot · π₀-FAST baseline without force"
    source: "Section 5.1 and Fig. 5"
    tags: [methodrole.baseline, family.vla, modelscope.foundation-model, modelname.pi0-fast, evalenv.real-robot, metric.success-rate, ablation.without-force-torque, protocol.closed-loop-rollout]
  - label: "Partially occluded plug insertion · ForceVLA"
    source: "Section 5.3, Fig. 6 and Table 2"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, task.insertion, object.occlusion, robust.visual-shift, protocol.closed-loop-rollout,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Bottle, plug, USB and board wiping · one multi-task ForceVLA policy"
    source: "Proceedings Appendix D, Table 5"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, evalenv.real-robot, metric.success-rate, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, task.insertion, task.wiping, protocol.closed-loop-rollout,
           backbone.mixture-of-experts, backbone.transformer, fusion.late-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction,
           inference.multi-step, inference.sampling, execution.action-chunking, action.cartesian-pose, action.gripper-command]
    sensors: *wrench
  - label: "Released training configuration · π₀-base checkpoint · LoRA on the VLM and action expert"
    source: "Official ForceVLA code at 79de88f, training/config.py, lines 811–823"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.lora]
  - label: "π₀ vision-language component · PaliGemma encodes RGB and instruction before FVLMoE"
    source: "Sections 3–4, Fig. 3 and released forcevla_lora configuration"
    base_model: modelname.paligemma
    tags: [methodrole.proposed-method, family.vlm, modelscope.foundation-model, lineage.vlm, trainstage.fine-tuning, adapt.lora, adapt.module-addition, modality.rgb, modality.language, fusion.late-fusion]
  - label: "ForceVLA-Data · synchronized robot demonstrations"
    source: "Section 4.3 and Appendix A"
    tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, alignment.time-synchronized, resourcerole.introduced, resourcerole.fine-tuning-source]
figures:
  - image: /paper/p/2505.22159/images/forcevla-architecture.png
    locator: Fig. 3
    source: "https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=5"
    alt:
      en: "Two camera views and an instruction pass through the VLM. A separate force token joins its output in the green FVLMoE block before the action expert."
      ko: "두 camera의 RGB와 instruction은 VLM을 거친다. 별도 경로로 들어온 force token은 초록색 FVLMoE에서 VLM output과 합쳐진다."
    caption:
      en: "Follow the lower red path from the force reading into FVLMoE. On the right, its output guides the same action expert that receives state and noise."
      ko: "아래쪽에서 빨간 force token이 FVLMoE로 들어가는 경로를 보자. 오른쪽 action expert는 state와 noise에 더해 이 fusion 결과도 사용한다."
  - image: /paper/p/2505.22159/images/forcevla-task-success.png
    locator: Fig. 5
    source: "https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=7"
    alt:
      en: "Task success rates for five policies. On Insert Plug, π₀-base without force, π₀-base with force, and ForceVLA score 45%, 60% and 80%."
      ko: "다섯 policy의 task별 success rate. Insert Plug에서 force를 뺀 π₀-base는 45%, state에 force를 붙이면 60%, ForceVLA는 80%다."
    caption:
      en: "Read each bar group separately. The two Wipe Board groups score performing the motion and fully erasing the marks. The average is across displayed measures."
      ko: "Wipe Board는 닦는 동작을 수행했는지와 자국을 완전히 지웠는지를 따로 채점한다. 오른쪽 Average는 그래프에 나온 여섯 지표의 평균이다."
---

## At a Glance

- **Problem.** A camera can show a plug at the socket while hiding which edge is resisting insertion.
- **Contribution.** ForceVLA adds an estimate of the external wrench at the tool center point (TCP) to π₀’s action prediction.
- **Novelty.** A token for that wrench joins the vision-language sequence after the encoder. A router sends each token to one of four experts.
- **Evidence.** On real plug insertion, success rose from 60% with force appended to the state to 80% with ForceVLA, or four additional successes in 20 trials per policy.
- **Limit.** The same model succeeded on only 25% of USB insertions. Performance depends on the contact task.

## Mechanism

When the plug catches, the next command should depend on both what the camera sees and the direction of the load. Follow one policy call through the model.

| Step | What to implement |
| --- | --- |
| Input | Encode external and wrist RGB plus the instruction with PaliGemma. Read the current 7D state (TCP xyz, roll/pitch/yaw, gripper width) and one world-frame 6D wrench (three forces, three moments). |
| Fusion | Project the wrench from 6 to 2,048 dimensions and append one token to the VLM output. Apply 8-head self-attention and an FFN, then a top-1 router over four MLP experts with a residual connection. Project to 1,024 dimensions. |
| Action head | Give the π₀ action expert the state, noisy action chunk and flow time. Add the last H fused tokens to its H action hidden states before the velocity projection. The release uses H = 50 and pads actions to 32 channels. The robot uses seven. |

{% include paper-figure.html figure=page.figures.first lang="en" %}

**Training.** From a demonstration chunk A, encode the six pose coordinates relative to the current state and keep gripper width absolute. Sample Gaussian noise ε and flow time t. Form `x = (1−t)A + tε` and minimize the mean squared error between the predicted velocity and `ε−A`. The released LoRA config initializes from π₀-base and adapts the VLM and action expert alongside the new fusion path. [Architecture and dimensions](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=22) · [Action transform and LoRA config](https://github.com/ft-robotic/ForceVLA/blob/79de88fdd0651d957a2b5212cae8995159c5ad65/src/openpi/training/config.py)

**Inference.** Start with noise at t = 1. Update `x ← x − v/N` for N Euler steps to t = 0 (default N = 10), then restore absolute TCP targets and send pose and gripper commands. Read a fresh observation for the next policy call. Keep the cached VLM output for guidance throughout the loop. In the linked revision, the per-step prefix is explicitly `None` where the sampler tries to concatenate it with the force token. [Training loss and sampler](https://github.com/ft-robotic/ForceVLA/blob/79de88fdd0651d957a2b5212cae8995159c5ad65/src/openpi/models/pi0_force.py#L263-L349)

## Evidence

**Real-world evaluation.** The authors collected ForceVLA-Data on a Flexiv Rizon with a Dahuan adaptive gripper. Five operators recorded 244 demonstrations. The five tasks come from the authors’ setup. Their reported policy comparisons use physical robot rollouts. [Setup and scoring](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=6)

| Task | π₀-base, no force | π₀-base, force in state | ForceVLA |
| --- | ---: | ---: | ---: |
| Plug insertion, 20 trials per policy | 9/20 | 12/20 | **16/20** |
| USB insertion, 20 trials per policy | 1/20 | 1/20 | **5/20** |
| Average across the six measures in Fig. 5 | 37.3% | 40.2% | **60.5%** |

The other tasks were bottle pumping, board wiping and cucumber peeling. Wiping contributes two measures to the average. On pumping, force in state reached 83% against ForceVLA’s 67%. [Task results, Fig. 5](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=7)

{% assign results_figure = page.figures[1] %}
{% include paper-figure.html figure=results_figure lang="en" %}

## Further Analysis

ForceVLA adds contact feedback through late fusion. Masking force at inference reduced plug insertion success from 80% to 20%, while complete board wiping changed from 27% to 26.7%.

**Limitation.** The policy receives one net wrench at the TCP, so the experiment leaves open whether knowing which finger made contact would help. [Table 6](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=25)

**Proposed check.** On the same dexterous hand and insertion task, compare a single resultant wrench about the TCP with one token per finger, using the same fingertip readings, demonstrations, late-fusion block and parameter budget in both policies.

### Related Papers

- [When wrist force history helps in ForceLab](/paper/p/2612.28978/)
- [How CoFD pairs wrist force with measured displacement](/paper/p/2612.21396/)
- [How WrenchVLA derives force commands from motion demonstrations](/paper/p/2612.12116/)

<!-- paper:ko -->


## 한눈에 보기

- **문제.** 카메라로 plug와 socket이 맞닿은 건 보여도, 어느 모서리에 걸려서 더 들어가지 않는지는 알기 어렵다.
- **기여.** ForceVLA는 로봇이 tool center point(TCP)에서 추정한 external wrench를 π₀의 action prediction에 사용한다.
- **Novelty.** Vision-language encoder 뒤에서 wrench를 token 하나로 추가한다. Router는 각 token을 네 expert 중 하나로 보낸다.
- **실험.** 실제 plug insertion에서 state에 force를 붙인 π₀의 success rate는 60%, ForceVLA는 80%였다. 각 policy를 20번 실행했을 때 네 번 더 성공한 셈이다.
- **한계.** 같은 모델도 USB insertion의 success rate는 25%였다. Contact task에 따라 차이가 크다.

## Wrench가 action에 반영되는 과정

Plug가 모서리에 걸리면 카메라에 보이는 위치와 어느 방향으로 힘이 걸리는지를 함께 알아야 다음 동작을 정할 수 있다. 한 번의 policy 호출을 따라가면 다음과 같다.

| 단계 | 구현에 필요한 내용 |
| --- | --- |
| Input | 외부 camera와 wrist camera의 RGB, instruction을 PaliGemma에 넣는다. 같은 시점의 7D state(TCP의 xyz, roll/pitch/yaw, gripper width)와 world frame 기준 6D wrench(force 3축, moment 3축)를 읽는다. |
| Fusion | 6D wrench를 2,048차원 token으로 projection해 VLM output 끝에 붙인다. 8-head self-attention과 FFN을 거친 뒤 top-1 router가 MLP expert 4개 중 하나를 선택한다. Expert output을 residual로 더하고 1,024차원으로 projection한다. |
| Action head | π₀ action expert는 state, noisy action chunk, flow time을 받는다. Velocity를 예측하기 직전에 마지막 H개 fusion token을 H개 action hidden state에 더한다. 공개 code의 H는 50이다. Action은 32차원으로 padding하고 로봇에서는 7개 channel을 쓴다. |

{% include paper-figure.html figure=page.figures.first lang="ko" %}

**Training.** Demonstration의 action chunk A에서 pose 6개 좌표는 현재 state 기준의 변화량으로 바꾸고, gripper width는 절대값으로 둔다. Gaussian noise ε와 flow time t를 뽑아 `x = (1−t)A + tε`를 만든다. Loss는 모델이 예측한 velocity와 target `ε−A` 사이의 mean squared error다. 공개 LoRA config는 π₀-base에서 시작해 VLM과 action expert에 LoRA를 적용하고 새 fusion module도 함께 학습한다. [Architecture와 차원](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=22) · [Action transform과 LoRA config](https://github.com/ft-robotic/ForceVLA/blob/79de88fdd0651d957a2b5212cae8995159c5ad65/src/openpi/training/config.py)

**Inference.** t = 1에서 noise로 시작해 t = 0까지 Euler step마다 `x ← x − v/N`으로 갱신한다. 공개 code의 기본값은 N = 10이다. 결과를 절대 TCP pose로 복원해 gripper 명령과 함께 보내고, 다음 policy 호출에서 observation을 다시 읽는다. Solver loop 안에서는 처음에 cache한 VLM output을 계속 써야 한다. 링크한 버전은 해당 step의 prefix가 `None`인데도 이를 force token과 concatenate하므로, 구현할 때 cache한 prefix를 연결해야 한다. [Training loss와 sampler](https://github.com/ft-robotic/ForceVLA/blob/79de88fdd0651d957a2b5212cae8995159c5ad65/src/openpi/models/pi0_force.py#L263-L349)

## 어떤 task에서 success rate가 올랐나

**Real-world evaluation.** 저자들은 Flexiv Rizon arm과 Dahuan adaptive gripper로 ForceVLA-Data를 수집했다. Operator 5명이 demonstration 244개를 기록했다. 저자들이 직접 구성한 다섯 task에서 실제 로봇으로 policy를 비교했다. [실험 setup과 평가 기준](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=6)

| Task | π₀-base, force 없음 | π₀-base, state에 force 추가 | ForceVLA |
| --- | ---: | ---: | ---: |
| Plug insertion, policy당 20회 | 9/20 | 12/20 | **16/20** |
| USB insertion, policy당 20회 | 1/20 | 1/20 | **5/20** |
| Fig. 5의 여섯 지표 평균 | 37.3% | 40.2% | **60.5%** |

나머지 task는 bottle pumping, board wiping, cucumber peeling이다. Board wiping은 닦는 동작 수행과 자국 제거를 따로 채점해 평균에 두 번 들어간다. Bottle pumping에서는 state에 force를 추가한 π₀가 83%, ForceVLA가 67%였다. [Task별 결과, Fig. 5](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=7)

{% assign results_figure = page.figures[1] %}
{% include paper-figure.html figure=results_figure lang="ko" %}

## 추가 분석

ForceVLA는 late fusion으로 기존 VLA에 contact feedback을 연결한다. Inference에서 force input을 가리자 plug insertion의 success rate는 80%에서 20%로 떨어졌고, 보드의 자국을 완전히 지우는 task에서는 27%에서 26.7%로 거의 같았다.

**한계.** Policy가 받는 신호는 TCP의 net wrench 하나여서 어느 손가락이 접촉했는지 아는 것이 도움이 되는지는 이 실험으로 판단하기 어렵다. [Table 6](https://papers.nips.cc/paper_files/paper/2025/file/8633b46e12cc5f2ee1f05a6ca2c65b38-Paper-Conference.pdf#page=25)

**확인 제안.** 같은 dexterous hand로 insertion을 할 때 demonstration, late-fusion block, parameter 수를 고정하고, 같은 fingertip 측정값을 TCP 기준으로 합친 wrench 하나로 넣을 때와 손가락별 token으로 넣을 때의 success rate를 비교해볼 수 있다.

### 관련 논문

- [ForceLab에서 손목 힘의 이력이 도움이 되는 조건](/paper/p/2612.28978/)
- [CoFD가 손목 힘과 실제 변위를 짝짓는 방법](/paper/p/2612.21396/)
- [WrenchVLA가 움직임 시연에서 힘 명령을 얻는 방법](/paper/p/2612.12116/)
