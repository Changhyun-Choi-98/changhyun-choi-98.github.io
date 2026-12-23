---
layout: paper-brief
nav_exclude: true
section: paper
title: "PIVOT: Reference-Calibrated Progress from Vision-Language-Action Representations"
description: "PIVOT scores a slipping grasp from one demonstration. Ranking 16 simulated previews raised LIBERO-PRO success from 49.3% to 64.8% over random choice."
paper_id: "arxiv:2612.36440"
permalink: /paper/p/2612.36440/
comment_id: paper-2612.36440
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Anda He", "Haojian Huang"]
affiliations: ["University of Wisconsin–Madison", "The University of Hong Kong", "The Hong Kong University of Science and Technology (GZ)"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36440v1
aliases: ["PIVOT", "Reference-calibrated progress", "Anchor CRPS", "Reward-weighted behavior cloning", "OXE", "TOPReward", "Robometer"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36440v1
  - label: Project and videos
    url: https://anda-he.github.io/PIVOT-Web/
  - label: Code
    url: https://github.com/Anda-he/PIVOT-CodeBase
summary: "PIVOT can lower a robot’s progress score when it drops a bottle even as its arm moves ahead. Matching two camera views to one demonstration helped a frozen policy finish 259 of 400 simulated LIBERO-PRO episodes, up from 197 with random selection."
summary_ko: "팔이 앞으로 움직여도 병을 놓치면 PIVOT의 진행 점수는 내려갈 수 있다. 두 카메라의 영상과 성공 시연 하나를 대조해 고정된 policy의 행동을 고르자 LIBERO-PRO 시뮬레이션 400회 중 성공이 무작위 선택 197회에서 259회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.training-recipe]
featured_tags: [role.reward-model, modelname.pi0-5, inference.reranking, bench.libero-pro, learning.behavior-cloning]
conditions:
  - label: "PIVOT temporal ordering on recorded Open X-Embodiment trajectories with frozen base π0.5"
    source: "§§3.1–3.4, 4.1, Tables 1–2, Appendices A.1–A.3 and C.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, role.state-estimator, taskgen.state-estimation, mechanism.regression, fusion.concatenation, evalenv.offline-replay, protocol.offline-evaluation, datasetname.open-x-embodiment, resourcerole.evaluation-source, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, alignment.time-synchronized, annotation.language-instruction, modality.language, cameraview.multi-view, evalcoverage.multi-domain-evaluation, evalcoverage.multi-task-evaluation]
    sensors:
      - [cameraview.external-camera, origin.measured, use.critic-input, stage.offline-assessment]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.critic-input, stage.offline-assessment]
  - label: "PIVOT with frozen base π0 across three depths on Open X-Embodiment"
    source: "Tables 1–2, Appendices A.1 and C.1"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, evalenv.offline-replay, datasetname.open-x-embodiment, datasource.real-world-data, protocol.offline-evaluation, cameraview.multi-view, modality.language, probe.controlled-ablation]
  - label: "PIVOT with two OpenVLA-7B passes on Open X-Embodiment"
    source: "Tables 1–2, Appendices A.1 and C.1"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, evalenv.offline-replay, datasetname.open-x-embodiment, datasource.real-world-data, protocol.offline-evaluation, cameraview.multi-view, modality.language, fusion.concatenation, probe.controlled-ablation]
  - label: "PROGRESSOR, Robometer and Qwen3-VL TOPReward on the OXE primary camera"
    source: "§4.1, Table 1 and Appendix C.6"
    tags: [methodrole.baseline, role.reward-model, modelname.qwen3-vl, datasetname.open-x-embodiment, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation]
  - label: "SigLIP and DINOv2 on the same OXE views without instructions"
    source: "Table 2 and Appendix A.1"
    tags: [methodrole.ablation, modelname.dinov2, family.vision-encoder, ablation.vision-only, adapt.frozen-backbone, cameraview.multi-view, datasetname.open-x-embodiment, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "Local state gains from 200 simulated LIBERO demonstrations with separate task references"
    source: "§4.2, Table 3, Fig. S1, Appendices A.1, B.4 and C.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, role.state-estimator, evalenv.simulation, bench.libero, protocol.offline-evaluation, datasource.simulation-data, datasource.robot-demonstrations, dataunit.image-pair, dataunit.contact-event, annotation.contact-label, task.grasping, task.pick-and-place, scenario.tabletop, cameraview.multi-view, modality.language, evalcoverage.multi-task-evaluation]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.critic-input, stage.offline-assessment]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.critic-input, stage.offline-assessment]
  - label: "Robometer and TOPReward on simulated LIBERO state gains"
    source: "Table 3 and Appendix C.6"
    tags: [methodrole.baseline, role.reward-model, modelname.qwen3-vl, bench.libero, evalenv.simulation, protocol.offline-evaluation, dataunit.image-pair]
  - label: "LIBERO vision-only features under the PIVOT readout"
    source: "Table 3 and Appendix A.1"
    tags: [methodrole.ablation, modelname.dinov2, family.vision-encoder, ablation.vision-only, probe.controlled-ablation, bench.libero, evalenv.simulation, protocol.offline-evaluation, dataunit.image-pair]
  - label: "LIBERO mismatched or endpoint-only references with frozen π0.5 features"
    source: "Table 3, Fig. S1 and Appendix B.4"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.frozen-backbone, probe.controlled-ablation, bench.libero, evalenv.simulation, protocol.offline-evaluation, dataunit.image-pair]
  - label: "Held and lost grasps from 200 common LIBERO states with phase and density ablations"
    source: "Appendix D.2–D.3, Table S2 and Fig. S2"
    tags: [methodrole.ablation, modelname.pi0-5, adapt.frozen-backbone, bench.libero, evalenv.simulation, protocol.offline-evaluation, probe.counterfactual-test, task.grasping, statistics.paired-trials, cameraview.multi-view, role.reward-model, collectionmethod.policy-rollouts]
  - label: "Frozen few-shot π0.5 actor with full-data PIVOT scorer on LIBERO"
    source: "§4.3, Table 4, Table S5, Appendices C.3 and E"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, mechanism.flow-matching, inference.sampling, inference.reranking, inference.test-time-search, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, execution.closed-loop, execution.action-chunking, execution.receding-horizon, task.pick-and-place, task.grasping, scenario.multi-stage, ablation.frozen-policy, statistics.paired-trials, statistics.confidence-interval, evalcoverage.multi-task-evaluation, metric.success-rate, goal.success-improvement, modality.language, cameraview.multi-view]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.critic-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.critic-input, stage.inference-only]
  - label: "LIBERO base and random actions without previews"
    source: "Table 4, Table S5, Appendix E.1"
    tags: [methodrole.baseline, modelname.pi0-5, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, execution.action-chunking, metric.success-rate]
  - label: "LIBERO preview ranking with TOPReward and Robometer on front-view histories"
    source: "Table 4, Appendix E.1, Fig. S3 and Table S5"
    tags: [methodrole.baseline, modelname.qwen3-vl, role.reward-model, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, inference.reranking, metric.success-rate]
  - label: "Frozen full-data π0.5 actor and PIVOT scorer under LIBERO-PRO SWAP-POSITION"
    source: "§4.3, Table 4, Table S4, Appendices C.4 and E"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.reward-model, mechanism.flow-matching, inference.sampling, inference.reranking, inference.test-time-search, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, execution.closed-loop, execution.action-chunking, execution.receding-horizon, task.pick-and-place, issue.distribution-shift, robust.object-perturbation, ablation.frozen-policy, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate, goal.success-improvement, modality.language, cameraview.multi-view]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.critic-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.critic-input, stage.inference-only]
  - label: "LIBERO-PRO base and random actions without previews"
    source: "Table 4, Table S4 and Appendix E.1"
    tags: [methodrole.baseline, modelname.pi0-5, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, execution.action-chunking, metric.success-rate]
  - label: "LIBERO-PRO preview ranking with TOPReward and Robometer on front-view histories"
    source: "Table 4, Table S4 and Appendix E.1"
    tags: [methodrole.baseline, modelname.qwen3-vl, role.reward-model, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, inference.reranking, metric.success-rate]
  - label: "Phase-only and mean-only calibration versus anchor calibration on LIBERO-PRO"
    source: "§4.5, Table 6 and Table S3"
    tags: [methodrole.ablation, modelname.pi0-5, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, inference.reranking, probe.controlled-ablation, statistics.paired-trials, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "Reward-weighted behavior cloning on six LIBERO Long tasks with direct student execution"
    source: "§4.3, Eq. 11, Table 5 and Appendix F, Tables S6–S7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, learning.behavior-cloning, adapt.lora, trainstage.fine-tuning, traincoverage.multi-task-training, mechanism.flow-matching, objective.velocity-prediction, bench.libero, evalenv.simulation, resourcerole.fine-tuning-source, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, protocol.closed-loop-rollout, execution.action-chunking, execution.receding-horizon, ablation.data-matched, scenario.long-horizon, object.articulated-object, task.pick-and-place, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "Uniform BC and TOPReward-weighted BC on identical student starts and rollouts"
    source: "Table 5, Tables S8–S9 and Appendix F"
    tags: [methodrole.baseline, learning.behavior-cloning, modelname.pi0-5, adapt.lora, trainstage.fine-tuning, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, ablation.data-matched, statistics.multiple-seeds, metric.success-rate]
  - label: "Two-can LIBERO task with reference viewpoint and order changes"
    source: "Appendix G and Table S10"
    tags: [methodrole.ablation, modelname.pi0-5, bench.libero, evalenv.simulation, protocol.offline-evaluation, robust.visual-shift, probe.controlled-ablation, scenario.multi-stage, task.pick-and-place, collectionmethod.scripted-collection]
  - label: "Released demo features, scoring, rollout selection and BC scripts"
    source: "Paper p. 1, project page and PIVOT-CodeBase README, configs and examples"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.demo-video, repro.evaluation-script, repro.hyperparameters, repro.seeds]
figures:
  - image: /paper/p/2612.36440/images/mug-entry.png
    alt:
      en: "Three reference frames show a mug outside the microwave, inside with the door open, and behind the closed door. Two more frames show entry during a different attempt."
      ko: "시연의 세 frame에는 전자레인지 밖의 머그, 열린 문 안쪽에 놓인 머그, 닫힌 문이 보인다. 오른쪽은 다른 시도의 진입 전후다."
    caption:
      en: "The rightmost frame most closely matches the middle reference on the left. Keep that frame and the score rises on entry. Restrict the matches to the two endpoints and the sign flips."
      ko: "맨 오른쪽 장면과 가장 가까운 시연 장면은 왼쪽 세 장 중 가운데다. 이 중간 장면을 포함하면 머그가 들어갈 때 점수가 오르고 처음과 끝만 쓰면 변화의 부호가 바뀐다."
    locator: "Fig. S1 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.36440v1#page=16
  - image: /paper/p/2612.36440/images/matching.png
    alt:
      en: "A frozen VLA encodes the reference and the new observation. Two arrows lead from the Gaussian matches to phase and matching strength."
      ko: "고정된 VLA가 시연과 새 관측을 인코딩한다. Gaussian match에서 나온 화살표가 phase와 matching strength로 갈라진다."
    caption:
      en: "The upper path normalizes the matches before averaging the reference phases. The lower path saves their original mean. Dashed arrows carry parameters fitted once on the demonstration."
      ko: "위쪽은 일치도를 정규화한 뒤 시연의 phase를 가중평균한다. 아래쪽은 정규화 전의 일치도를 평균한다. 점선은 시연에서 한 번만 맞추는 두 파라미터가 어디에 쓰이는지 보여 준다."
    locator: "Fig. 4 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.36440v1#page=4
  - image: /paper/p/2612.36440/images/microwave.png
    alt:
      en: "Six LIBERO Long tasks, a rollout with a zoomed plot of imitation weights at microwave closure, and the final observations of three policies."
      ko: "LIBERO Long 여섯 과제와 전자레인지 문이 닫히기 전후의 모방 가중치, 세 policy의 마지막 관측."
    caption:
      en: "The green steps in (b) give training weights. The policy pushes at step 235 and the door closes at 248. Panel (c) starts a separate evaluation in which only the rightmost policy closes the door."
      ko: "(b)의 초록색 계단은 학습 가중치다. 235번째 제어 시점에 문을 밀고 248번째에 닫힌다. (c)는 별도 평가로 오른쪽 policy만 문을 닫았다."
    locator: "Fig. S4 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.36440v1#page=24
  - image: /paper/p/2612.36440/images/wine-bottle.png
    alt:
      en: "From one grasp, the two continuations have positive phase changes and opposite total score changes."
      ko: "같은 파지에서 출발한 두 경로의 phase는 모두 올랐지만 합산한 점수는 서로 반대 방향으로 변했다."
    caption:
      en: "Read down each column. The right column gains more phase. Its larger loss of agreement with the demonstration reverses that ranking in the bottom row."
      ko: "각 열의 숫자를 위에서 아래로 읽는다. 오른쪽이 phase는 더 많이 올랐지만 시연과의 일치도가 더 크게 떨어져 마지막 행의 순위가 뒤집힌다."
    locator: "Fig. S2 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.36440v1#page=19
  - image: /paper/p/2612.36440/images/bowl.png
    alt:
      en: "Two rankings of eight bowl transport branches above two separate executions in which the robot retains or drops the bowl."
      ko: "그릇을 옮기는 여덟 경로의 순위 두 쌍과 별도 실행에서 파지를 유지하거나 놓친 장면."
    caption:
      en: "Read (a) from left to right for the rankings of recorded alternatives. Follow each row of (b) through the next five controls and then to the end. Both episodes eventually succeed."
      ko: "(a)에서는 기록한 후보의 순위를 왼쪽부터 읽는다. (b)는 각 행에서 다섯 번 제어한 직후와 최종 장면을 비교한다. 두 실행 모두 결국 성공했다."
    locator: "Fig. S3 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.36440v1#page=21
---

## At a Glance

- **Problem.** A gripper can drop a bottle and still follow the path of a successful carry. A score that follows the arm can reward the drop.
- **Contribution.** PIVOT compares the current camera views with one successful demonstration using features from a frozen vision-language-action model (VLA).
- **Novelty.** It estimates where the robot is in the demonstration and how strongly the observation matches it. Hiding frames of the demonstration in turn tells PIVOT how to combine the two.
- **Evidence.** On eight simulated LIBERO-PRO tasks with rearranged objects, PIVOT selected actions that completed 259 of 400 episodes. Random selection completed 197.
- **Limitation.** Each choice costs 16 simulator previews. Even a successful demonstration can mislead the scorer when a task has two valid orders.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The mug is inside. Why did the score fall?

The robot must put a mug in a microwave and close the door. Just after entry the gripper still holds the mug and the door is wide open. PIVOT finds its strongest match in the middle of a successful demonstration, when both conditions hold. [Fig. S1](https://arxiv.org/pdf/2612.36440v1#page=16)

The LIBERO simulator labels entry, which the authors verify by checking that the mug stays inside after release. Two observations before entry and four after it give eight pairs sharing frames, all within 1.5 seconds at 20 Hz. PIVOT sees the images and instruction. The simulator labels are for grading. The authors revised the entry criterion after earlier scorer comparisons and kept eight pilot events separate. [Appendix C.2](https://arxiv.org/pdf/2612.36440v1#page=17)

With all the sampled frames available, PIVOT ranks the later observation higher in all eight pairs. Restricting the search to the first and last frames reverses all eight rankings. The authors keep the calibration fitted on the complete demonstration in both cases. In the illustrated pair the score change goes from +0.040 to −0.050. The middle frames supply evidence of partial success. [Appendix B.4](https://arxiv.org/pdf/2612.36440v1#page=16)

### What one demonstration supplies

{% assign matching = page.figures[1] %}{% include paper-figure.html figure=matching lang="en" %}

PIVOT samples a successful LIBERO run every five controls and adds the endpoint if needed. Original control indices give each sample a **phase** from zero to one, preserving a short final interval. The query needs no timestamp. [Eq. 1](https://arxiv.org/pdf/2612.36440v1#page=4)

The frozen π₀.₅ checkpoint trained on the full LIBERO data reads synchronized front and wrist views together with the instruction. From block 15, before final normalization, PIVOT averages each view’s spatial tokens into a 4 × 4 grid and flattens it to 32,768 numbers. It normalizes the two grids and the last valid instruction token separately, joins them with equal weight, and normalizes again. The result is a 67,584-dimensional unit vector. Both reference and query go through this encoder. The scoring input contains no discrete robot-state tokens or tactile measurements. [Appendix A.1](https://arxiv.org/pdf/2612.36440v1#page=14)

For each reference vector PIVOT computes a Gaussian match **k = exp((cosine similarity − 1) / τ)**. It normalizes the matches to sum to one and uses them to average the phases, giving **P**. If every match halves, the ratios and P stay unchanged. Keeping the mean raw match **D** gives **G = P + s log D**. Halving all matches now subtracts s log 2. G can fall below zero. [Eqs. 2–4](https://arxiv.org/pdf/2612.36440v1#page=4) · [Eq. S3](https://arxiv.org/pdf/2612.36440v1#page=15)

How much should a weaker match cost? PIVOT hides each reference frame, its duplicates and their immediate neighbors in turn. The remaining **anchors** predict the hidden phase. PIVOT picks the bandwidth τ minimizing mean absolute phase error. Without any usable pairs, calibration fails. [Algorithm S1](https://arxiv.org/pdf/2612.36440v1#page=14)

Early and late errors can cancel in the average. Instead, each anchor predicts a logistic distribution centered on its phase plus s log D and a common offset. The same nonnegative s controls its spread. The continuous ranked probability score (CRPS) evaluates location and spread against the hidden phase. PIVOT fits s and the offset by minimizing CRPS, weighting anchors by normalized matches and valid hidden frames equally. The offset cancels in differences. At s = 0 only phase remains. VLA weights stay fixed. [Eqs. 5–9](https://arxiv.org/pdf/2612.36440v1#page=5) · [Appendix A.4](https://arxiv.org/pdf/2612.36440v1#page=15)

### Giving credit to the push before the door closes

Behavior cloning (BC) teaches a policy to imitate recorded actions. PIVOT samples G every five controls, scaling the reference endpoints to zero and one. Over 30 controls it divides squared positive gain by total variation and corrects for duration. Backtracking costs credit. Within-task ranks for this value and sustained rollout progress set the local imitation weight. [Eqs. S6–S7](https://arxiv.org/pdf/2612.36440v1#page=22)

To reward preparation, PIVOT checks four reference stages 10, 20 and 25 controls ahead. It compares three frames at each stage with up to six preceding frames using the log ratio of their mean matches. If the smoothed contrast reaches 0.5 and gains at least 0.02, earlier actions can earn credit. PIVOT averages the local and redistributed weights, preserving the rollout mean. Without qualifying advances it uses local weights alone. [Eq. S5](https://arxiv.org/pdf/2612.36440v1#page=20) · [Eq. S8](https://arxiv.org/pdf/2612.36440v1#page=22) · [Table S6](https://arxiv.org/pdf/2612.36440v1#page=23)

{% assign microwave = page.figures[2] %}{% include paper-figure.html figure=microwave lang="en" %}

In the training example the arm reaches at step 225, pushes at 235 and closes the door at 248. Future credit raises the mean weight in the highlighted window from 0.29 to 1.61. Each ten-control chunk’s weight multiplies its flow-matching loss. The target is Gaussian noise minus the normalized action chunk. Training updates rank-16 LoRA adapters in the text backbone and action expert. [§4.3](https://arxiv.org/pdf/2612.36440v1#page=8) · [Appendix F.2–F.3](https://arxiv.org/pdf/2612.36440v1#page=23)

At evaluation the trained policy executes five controls before observing again, without online scoring. From one held-out start, the base policy still holds the mug at the 520-step limit. Uniform BC releases it but leaves the door open. The PIVOT-weighted policy releases the mug and closes the door by step 296. [Fig. S4](https://arxiv.org/pdf/2612.36440v1#page=24)

## Evidence

### Can the score recognize a setback?

The two tests use different data and checkpoints. TOPReward uses the log probability that Qwen3-VL answers yes to task completion. Robometer uses a learned progress head. Both see primary-camera history, while PIVOT sees the two current views and a reference. [Appendix C.6](https://arxiv.org/pdf/2612.36440v1#page=17)

| Setting | What counts | Results |
| --- | --- | --- |
| Recorded real robots · Open X-Embodiment (OXE) · 45 groups from six sources, each with one reference and eight queries | VOC₀ is Spearman correlation with time over 24 samples per query, zero for a constant score. Each group counts equally. | Base π₀.₅ block 13 scores **0.892** versus 0.654 at block 18. Robometer scores 0.840 and TOPReward 0.798. The 360 queries lack episode success labels. [Tables 1–2](https://arxiv.org/pdf/2612.36440v1#page=6) · [Appendix C.1](https://arxiv.org/pdf/2612.36440v1#page=16) |
| Simulated LIBERO demonstrations · 14 tasks, 200 events | Eight pairs per event, half credit for ties. There are 80 lifts and 40 each for surface placement, container entry and stacking. | Block 15 of LIBERO-tuned π₀.₅ gives **87.4%** accuracy, ranging from 99.4% on lifts to 69.1% on stacking. Robometer gets 65.6%, mismatched references 54.5% and endpoint-only matching 26.6%. [Table 3](https://arxiv.org/pdf/2612.36440v1#page=7) · [Appendix B.4](https://arxiv.org/pdf/2612.36440v1#page=16) |

{% assign bottle = page.figures[3] %}{% include paper-figure.html figure=bottle lang="en" %}

After 15 controls, phase advances more when the gripper drops the wine bottle. Adding the changes in calibrated agreement gives **0.082 − 0.043 = +0.039** for holding and **0.116 − 0.271 = −0.155** for dropping. In another run the correction fails. A mug leaves the microwave, matches the demonstration more closely and earns a higher score. [Appendix D.3](https://arxiv.org/pdf/2612.36440v1#page=19)

Across 200 decision points in 30 simulated tasks, the authors keep four branches that hold throughout and four that lose the object by step five and stay empty through step 15. They exclude successful placements. At step 15, agreement alone ranks the held branch higher in 95.8% of the 16 pairs per start, compared with 93.3% for full PIVOT and 87.7% for phase alone. But agreement alone also falls below the starting score on **55.9% of retained grasps**, versus 6.4% for PIVOT. Choosing between branches and sounding an alarm on one branch are different decisions. [Table S2](https://arxiv.org/pdf/2612.36440v1#page=19)

### What the simulator has to do for each choice

The frozen π₀.₅ actor turns each 10 × 32 Gaussian noise sample into a ten-control chunk in ten flow steps. For each of 16 chunks the simulator restores the same snapshot and runs five controls. PIVOT scores the resulting front and wrist images. TOPReward and Robometer append the front image to the executed history. Each scorer gets 80 simulated controls per decision. Ranking by endpoint G is equivalent to ranking by gain because every candidate starts together. The simulator restores the snapshot and executes the winning five controls. The actor samples again from the new observation until success or the suite limit. Random draws an index without previewing outcomes. [Appendix E.1](https://arxiv.org/pdf/2612.36440v1#page=20)

{% assign bowl = page.figures[4] %}{% include paper-figure.html figure=bowl lang="en" %}

For the bowl on the stove, panel (a) ranks eight recorded 15-control branches at each of two decisions. Panel (b) shows separate closed-loop runs from one initialization. At step 95 PIVOT picks candidate 1 and keeps the bowl through step 100. TOPReward picks candidate 5 and drops it. PIVOT succeeds at 145. TOPReward grasps the bowl again and succeeds at 201. Both count as one success. [Fig. S3](https://arxiv.org/pdf/2612.36440v1#page=21)

| Simulation and actor | Random | Robometer | PIVOT |
| --- | ---: | ---: | ---: |
| LIBERO · 40 tasks × 30 starts · few-shot π₀.₅, unit noise [Table S5](https://arxiv.org/pdf/2612.36440v1#page=22) | 856/1,200 (71.3%) | 868/1,200 (72.3%) | 892/1,200 (74.3%) |
| LIBERO-PRO SWAP-POSITION · 8 tasks × 50 starts · full-data π₀.₅, mixed noise [Table S4](https://arxiv.org/pdf/2612.36440v1#page=21) | 197/400 (49.3%) | 189/400 (47.3%) | 259/400 (64.8%) |

The gains over Random are 3.0 and 15.5 percentage points. On LIBERO the paired 95% task-bootstrap interval for the gain over Robometer spans −0.3 to +4.4 points. PRO changes the actor and the sampling noise as well as object positions. The eight tasks had historical base success between 10% and 86%. Excluding the eight starts used for the references still leaves 255 successes against Random’s 193 in 392 episodes. On bowl-to-plate, PIVOT completes 19 of 50 episodes against Random’s 31. [Table 4](https://arxiv.org/pdf/2612.36440v1#page=8) · [Appendix C.4](https://arxiv.org/pdf/2612.36440v1#page=17) · [Appendix E.2](https://arxiv.org/pdf/2612.36440v1#page=20)

The clearest test of calibration keeps the PRO actor, references and preview budget fixed. With two sampling seeds and 400 paired episodes per seed, phase alone reaches 47.3% success, fitting a single distribution to the mean phase reaches 61.8%, and fitting each anchor reaches 66.4%. The last mean includes the 64.8% run above. Mean-only calibration actually scores 0.893 on OXE against 0.892 for full PIVOT. Choosing a calibration by temporal order alone would miss a 4.6-point advantage in simulated control. Once actions diverge, the policies observe different states and generate new candidates. [Table 6](https://arxiv.org/pdf/2612.36440v1#page=9) · [Table S3](https://arxiv.org/pdf/2612.36440v1#page=20)

### How much did the training rule contribute?

For the direct student experiment, each of six LIBERO Long tasks supplied 15 runs that succeeded at least once and 15 that never did, from different collectors. All students shared the 9,000 chunks, starting checkpoint and 1,200 updates. Across three seeds and 50 evaluation starts per task per seed, mean success was **43.1 ± 7.6%** with PIVOT, 24.6 ± 3.7% with uniform weights and 23.9 ± 1.9% with TOPReward. The spreads are sample standard deviations. The gain over uniform BC was 18.5 points overall, but two-mug placement fell from 34.7% to 31.3%. [Table 5](https://arxiv.org/pdf/2612.36440v1#page=8) · [Tables S6–S7](https://arxiv.org/pdf/2612.36440v1#page=23)

The main comparison changes both the score and the weighting rule. At seed 2026, giving TOPReward local weights and future credit from its own scores raises success from 26.0% to 37.3%. PIVOT reaches 49.3% on the same 300 starts. The remaining 12-point gap includes how each method defines a future gain. [Table S9](https://arxiv.org/pdf/2612.36440v1#page=25)

## Further Analysis

I would keep the two components visible when diagnosing a drop. A rising phase beside falling agreement tells us which part of the score rewarded the motion. [Fig. S2](https://arxiv.org/pdf/2612.36440v1#page=19)

**Limitation (authors).** On eight runs where the robot put soup in the basket first, using a successful demonstration with the other can first cut first-placement accuracy from 95.3% to 12.5%. [Appendix G](https://arxiv.org/pdf/2612.36440v1#page=25)

**Proposed check.** Compare two references showing opposite orders with two showing the same order, and measure first-placement ranking and final success separately for each order.

### Related Papers

- [How APE checks a grasp in the wrist view and weights actions for a physical Panda](/paper/p/2612.13848/)
- [How a LIBERO near-miss test distinguishes butter on the basket rim from butter inside](/paper/p/2612.30279/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그리퍼가 병을 놓쳐도 팔은 성공한 시연과 비슷한 경로로 이동할 수 있다. 팔의 움직임을 따라가는 점수라면 병을 놓치고도 점수가 오를 수 있다.
- **기여.** PIVOT은 고정된 vision-language-action model(VLA)의 중간층에서 두 카메라의 현재 영상과 성공 시연 하나를 대조한다.
- **Novelty.** 시연의 어느 시점과 비슷한지, 시연과 얼마나 잘 맞는지를 따로 구한다. 시연의 각 장면을 차례로 가려 두 값을 합칠 비율을 정한다.
- **검증.** 물체 배치를 바꾼 LIBERO-PRO 시뮬레이션 8개 과제에서 PIVOT으로 행동을 고르면 400회 중 259회, 무작위로 고르면 197회 성공했다.
- **한계.** 행동을 한 번 고를 때마다 시뮬레이터에서 후보 16개를 미리 실행한다. 과제를 완수하는 순서가 여럿이면 성공한 시연도 잘못된 판단을 유도할 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 머그가 안에 들어갔는데 왜 점수가 내려갔을까?

로봇이 머그를 전자레인지에 넣고 문을 닫아야 한다. 머그가 막 들어간 순간에는 그리퍼가 여전히 머그를 잡고 있고 문도 활짝 열려 있다. PIVOT이 찾은 가장 비슷한 장면은 두 조건을 모두 만족하는 성공 시연의 중간 장면이다. [Fig. S1](https://arxiv.org/pdf/2612.36440v1#page=16)

로봇 조작 시뮬레이터 LIBERO가 머그의 진입을 판정하면 저자들은 손을 뗀 뒤에도 머그가 안에 남는지 확인한다. 20 Hz로 제어하며 1.5초 내에 관측한 진입 전 두 장과 진입 후 네 장을 짝지어 일부 frame을 공유하는 여덟 쌍을 만든다. PIVOT은 영상과 지시문을 받고 시뮬레이터 판정은 채점에 쓴다. 저자들은 앞선 모델 비교 후 진입 기준을 수정했고 예비 평가 여덟 건은 별도로 뒀다. [Appendix C.2](https://arxiv.org/pdf/2612.36440v1#page=17)

시연에서 뽑은 장면을 모두 쓰면 여덟 쌍 모두 진입 후의 점수가 더 높다. 처음과 마지막 장면만 비교 대상으로 남기면 여덟 쌍 모두 순위가 뒤집힌다. 두 경우 모두 시연 전체로 맞춘 보정값을 그대로 썼다. 그림 속 한 쌍의 점수 변화는 +0.040에서 −0.050으로 바뀐다. 중간 장면이 부분 성공을 판단할 근거가 된 셈이다. [Appendix B.4](https://arxiv.org/pdf/2612.36440v1#page=16)

### 시연 하나로 두 가지를 추정하는 법

{% assign matching = page.figures[1] %}{% include paper-figure.html figure=matching lang="ko" %}

LIBERO 시연에서 제어 다섯 번마다 한 장면을 뽑고 마지막 성공 장면도 넣는다. **Phase**는 원래의 제어 시점을 시연 시작 0과 끝 1 사이의 값으로 환산한 위치다. 짧은 마지막 구간도 실제 길이를 반영한다. 새 관측의 시각은 필요 없다. [Eq. 1](https://arxiv.org/pdf/2612.36440v1#page=4)

LIBERO 전체 데이터로 학습한 π₀.₅를 고정하고 동기화한 정면 영상과 손목 영상, 지시문을 한 번에 넣는다. 최종 정규화 전 15번째 block에서 각 카메라의 공간 token을 4 × 4 격자로 평균 내고 펼치면 카메라당 32,768개 값이 나온다. 이 두 벡터와 지시문의 마지막 유효 token을 각각 단위 길이로 맞춘다. 셋에 같은 가중치를 주어 이어 붙이고 한 번 더 정규화하면 67,584차원 단위 벡터가 된다. 시연과 새 관측에 같은 encoder를 쓰며, 점수 계산에는 로봇 상태를 이산화한 token이나 촉각 측정값이 들어가지 않는다. [Appendix A.1](https://arxiv.org/pdf/2612.36440v1#page=14)

새 벡터와 시연의 각 벡터 사이의 일치도는 **k = exp((코사인 유사도 − 1) / τ)** 이다. 각 k를 전체 합으로 나눠 가중치로 쓰고 시연의 phase를 가중평균한 값이 **P**다. 모든 k가 절반으로 줄었다고 가정해 보자. 비율이 같아서 P는 이 변화를 놓친다. PIVOT은 정규화 전 k의 평균 **D**도 보관하고 **G = P + s log D**를 반환한다. 모든 k가 절반으로 줄면 G는 s log 2만큼 낮아진다. Phase는 0과 1 사이지만 G는 음수가 될 수도 있다. [Eqs. 2–4](https://arxiv.org/pdf/2612.36440v1#page=4) · [Eq. S3](https://arxiv.org/pdf/2612.36440v1#page=15)

얼마나 감점해야 할까? 시연의 각 장면을 차례로 가리고 중복 장면과 각각의 바로 앞뒤도 뺀다. 남은 장면인 **anchor**를 기준으로 가린 장면의 phase를 추정해 평균 절대 오차가 가장 작은 bandwidth τ를 고른다. 쓸 수 있는 쌍이 없으면 보정할 수 없다. [Algorithm S1](https://arxiv.org/pdf/2612.36440v1#page=14)

너무 이른 예측과 늦은 예측은 평균을 내면 오차가 상쇄될 수 있다. 그래서 각 anchor의 phase에 s log D와 공통 offset을 더한 값을 중심으로 logistic distribution을 만든다. 음이 아닌 s가 분포의 폭도 정한다. Continuous ranked probability score(CRPS)는 가린 장면의 실제 phase를 기준으로 예측의 위치와 퍼짐을 평가하는 loss다. Anchor별 loss를 정규화한 일치도로 가중평균한 뒤 장면별로 같은 비중을 주어 loss를 최소화하는 s와 offset을 찾는다. 점수 차이에서 사라지는 offset은 inference에서 뺀다. s가 0이면 phase만 남는다. VLA는 계속 고정한다. [Eqs. 5–9](https://arxiv.org/pdf/2612.36440v1#page=5) · [Appendix A.4](https://arxiv.org/pdf/2612.36440v1#page=15)

### 문이 닫히기 전에 밀어 준 동작을 학습하는 법

Behavior cloning(BC)은 기록된 행동을 따라 하도록 policy를 학습한다. 제어 다섯 번마다 G를 구하고 시연의 시작과 끝이 0과 1이 되도록 척도를 바꾼다. 제어 30회 구간에서 양의 순증가량을 제곱해 변화량 절댓값의 합으로 나누고 구간 길이를 반영한다. 오르내림이 많으면 점수가 깎인다. 이 값과 실행 전체에서 유지한 진전의 과제 내 순위로 구간별 모방 가중치를 정한다. [Eqs. S6–S7](https://arxiv.org/pdf/2612.36440v1#page=22)

준비 동작에도 가중치를 주기 위해 제어 10, 20, 25회 뒤에 시연의 네 단계 중 어디에 가까워졌는지 본다. 각 단계의 세 장면과 이전 최대 여섯 장면에 대해 평균 일치도를 구하고 두 값의 비율에 로그를 취한다. 이 대비를 평활화한 값이 0.02 이상 올라 0.5 이상이면 앞선 행동에도 기여도를 배분한다. 구간 가중치와 재분배한 가중치를 절반씩 섞어 실행별 평균을 보존한다. 조건에 맞는 진전이 없으면 구간 가중치만 쓴다. [Eq. S5](https://arxiv.org/pdf/2612.36440v1#page=20) · [Eq. S8](https://arxiv.org/pdf/2612.36440v1#page=22) · [Table S6](https://arxiv.org/pdf/2612.36440v1#page=23)

{% assign microwave = page.figures[2] %}{% include paper-figure.html figure=microwave lang="ko" %}

학습 예시에서 로봇은 225번째 제어 시점에 문에 손을 뻗고 235번째에 민다. 문은 248번째에 닫힌다. 미래의 진전을 반영하자 그림에 표시한 구간의 평균 가중치가 0.29에서 1.61로 올랐다. 제어 명령 열 개를 묶은 action chunk마다 이 가중치를 flow matching loss에 곱한다. 학습 목표는 Gaussian noise에서 정규화한 action chunk를 뺀 값이다. Text backbone과 action expert의 rank 16 LoRA adapter를 업데이트한다. [§4.3](https://arxiv.org/pdf/2612.36440v1#page=8) · [Appendix F.2–F.3](https://arxiv.org/pdf/2612.36440v1#page=23)

평가에서는 추가 채점 없이 policy가 명령 다섯 개를 실행한 뒤 다시 관측한다. 학습에 쓰지 않은 같은 초기 상태에서 기본 policy는 제한인 520번째까지 머그를 쥐고 있었다. 균일 가중치 BC는 머그를 놓았지만 문을 열어 두었다. PIVOT으로 가중치를 정한 policy는 머그를 놓고 296번째에 문까지 닫았다. [Fig. S4](https://arxiv.org/pdf/2612.36440v1#page=24)

## 검증 결과

### 물체를 놓친 순간도 구별할까?

두 평가는 데이터와 checkpoint가 다르다. TOPReward는 과제 완료 여부에 대해 Qwen3-VL이 긍정 답변을 낼 로그 확률을, Robometer는 학습한 progress head의 출력을 쓴다. 두 모델은 주 카메라의 영상 이력을 보고 PIVOT은 두 카메라의 현재 영상과 시연을 본다. [Appendix C.6](https://arxiv.org/pdf/2612.36440v1#page=17)

| 평가 환경 | 채점 방식 | 결과 |
| --- | --- | --- |
| 실물 로봇 기록 · Open X-Embodiment(OXE) · 6개 출처의 45개 그룹, 그룹별 시연 1개와 평가 영상 8개 | 영상당 24개 시점에서 점수와 시간의 Spearman 상관계수인 VOC₀를 구한다. 점수가 일정하면 0점이다. 그룹별 비중은 같다. | 기본 π₀.₅의 13번째 block은 **0.892**, 18번째는 0.654다. Robometer는 0.840, TOPReward는 0.798이다. 평가 영상 360개에는 개별 성공 여부가 표시돼 있지 않다. [Tables 1–2](https://arxiv.org/pdf/2612.36440v1#page=6) · [Appendix C.1](https://arxiv.org/pdf/2612.36440v1#page=16) |
| LIBERO 시뮬레이션 시연 · 14개 과제, 200개 사건 | 들어 올리기 80건, 표면에 놓기·용기에 넣기·쌓기 각 40건이다. 사건별 여덟 쌍을 비교하며 동점은 0.5점이다. | LIBERO로 학습한 π₀.₅의 15번째 block은 정확도 **87.4%**다. 들어 올리기 99.4%, 쌓기 69.1%다. 전체 정확도는 Robometer 65.6%, 다른 과제 시연을 쓴 PIVOT 54.5%, 첫 장면과 끝 장면만 대조한 PIVOT 26.6%다. [Table 3](https://arxiv.org/pdf/2612.36440v1#page=7) · [Appendix B.4](https://arxiv.org/pdf/2612.36440v1#page=16) |

{% assign bottle = page.figures[3] %}{% include paper-figure.html figure=bottle lang="ko" %}

와인병 예시에서는 제어 15회 뒤에 병을 계속 쥔 경우 phase가 0.082, 병을 놓친 경우 오히려 0.116 올랐다. 보정한 일치도 항의 변화량까지 더하면 파지를 유지한 경우는 **0.082 − 0.043 = +0.039**, 놓친 경우는 **0.116 − 0.271 = −0.155**다. 이 보정이 실패할 때도 있다. 다른 실행에서는 머그가 전자레인지 밖으로 빠져나오자 시연과 더 비슷해져 총점이 올랐다. [Appendix D.3](https://arxiv.org/pdf/2612.36440v1#page=19)

저자들은 시뮬레이션 30개 과제의 200개 결정 시점에서 파지를 유지한 경로 네 개와 제어 다섯 번 안에 놓쳐 15번째까지 다시 잡지 못한 경로 네 개를 골랐다. 목표 지점에 놓은 경우는 제외했다. 출발점마다 16쌍을 만들어 15번째에 파지를 유지한 쪽에 더 높은 점수를 준 비율은 일치도만 쓰면 95.8%, PIVOT은 93.3%, phase만 쓰면 87.7%다. 그런데 일치도만 쓰면 **계속 쥐고 있던 경로의 55.9%**에서도 점수가 출발점보다 떨어진다. PIVOT은 이 비율이 6.4%다. 경로 선택과 점수 하락에 따른 경보에는 다른 기준이 필요하다. [Table S2](https://arxiv.org/pdf/2612.36440v1#page=19)

### 행동을 한 번 고르려면 시뮬레이터가 얼마나 일해야 할까?

고정한 π₀.₅ actor는 10 × 32 크기의 Gaussian noise에서 10회의 flow step으로 명령 열 개짜리 action chunk를 만든다. 시뮬레이터가 후보 16개마다 같은 상태를 복원해 앞의 명령 다섯 개씩 실행한다. PIVOT은 마지막 정면과 손목 영상을 채점하고 TOPReward와 Robometer는 기존 정면 영상 기록에 마지막 장면을 붙인다. 한 번 결정할 때 각각 제어 80회를 미리 실행한다. 출발점이 같아 마지막 G의 순위와 G 증가량의 순위가 같다. 저장 상태로 돌아가 1위 후보의 명령 다섯 개를 실행한 뒤 새 관측에서 다시 후보를 뽑는다. 성공하거나 과제군별 제어 한도에 닿으면 멈춘다. Random은 미리 실행하지 않고 후보 번호를 뽑는다. [Appendix E.1](https://arxiv.org/pdf/2612.36440v1#page=20)

{% assign bowl = page.figures[4] %}{% include paper-figure.html figure=bowl lang="ko" %}

그릇을 레인지 위에 놓는 과제에서 (a)는 두 시점에 각각 기록한 제어 15회짜리 경로 여덟 개의 순위다. (b)는 같은 초기 상태에서 따로 실행한 closed-loop 결과다. 95번째 시점에 PIVOT은 후보 1을 골라 100번째까지 그릇을 쥐고 있었다. TOPReward는 후보 5를 골라 놓쳤다. PIVOT은 145번째에 성공했고 TOPReward도 그릇을 다시 잡아 201번째에 성공했다. 성공 횟수로 집계하면 양쪽 모두 한 번이다. [Fig. S3](https://arxiv.org/pdf/2612.36440v1#page=21)

| 시뮬레이션과 actor | Random | Robometer | PIVOT |
| --- | ---: | ---: | ---: |
| LIBERO · 40개 과제 × 30개 시작 상태 · few-shot π₀.₅, noise 크기 1 [Table S5](https://arxiv.org/pdf/2612.36440v1#page=22) | 856/1,200 (71.3%) | 868/1,200 (72.3%) | 892/1,200 (74.3%) |
| LIBERO-PRO SWAP-POSITION · 8개 과제 × 50개 시작 상태 · 전체 데이터로 학습한 π₀.₅, 여러 크기의 noise [Table S4](https://arxiv.org/pdf/2612.36440v1#page=21) | 197/400 (49.3%) | 189/400 (47.3%) | 259/400 (64.8%) |

Random 대비 성공률 차이는 각각 3.0%p와 15.5%p다. LIBERO에서 Robometer와 짝지어 과제 단위로 bootstrap한 차이의 95% 신뢰구간은 −0.3%p에서 +4.4%p로 0을 포함한다. PRO에서는 물체 배치와 함께 actor와 후보 생성 시의 noise도 바뀐다. 선정한 여덟 과제는 이전 평가에서 기본 policy의 성공률이 10–86%였다. 시연을 얻은 시작 상태 여덟 개를 빼도 392회 중 PIVOT은 255회, Random은 193회 성공했다. 한편 그릇을 접시에 놓는 과제에서는 50회 중 PIVOT이 19회, Random이 31회 성공했다. [Table 4](https://arxiv.org/pdf/2612.36440v1#page=8) · [Appendix C.4](https://arxiv.org/pdf/2612.36440v1#page=17) · [Appendix E.2](https://arxiv.org/pdf/2612.36440v1#page=20)

보정 방식의 효과는 PRO에서 actor와 시연, 미리 실행하는 제어 횟수를 고정한 비교에서 가장 잘 드러난다. 두 sampling seed에서 각각 400회씩 짝지어 평가한 평균 성공률은 phase만 쓰면 47.3%, 평균 phase에 분포 하나를 맞추면 61.8%, 각 anchor에 분포를 맞추면 66.4%다. 마지막 평균에는 앞 표의 64.8%가 포함된다. OXE에서는 평균 phase로 보정한 쪽이 0.893으로 PIVOT의 0.892보다 오히려 높다. 시간 순서만 보고 보정 방식을 고르면 시뮬레이션 제어에서 나타난 4.6%p의 이득을 놓친다. 첫 선택이 달라지면 이후 관측과 그때 새로 뽑는 후보도 달라질 수 있다. [Table 6](https://arxiv.org/pdf/2612.36440v1#page=9) · [Table S3](https://arxiv.org/pdf/2612.36440v1#page=20)

### 학습 가중치를 정하는 규칙 자체의 기여는 얼마일까?

BC 실험에서는 LIBERO Long 여섯 과제마다 한 번 이상 성공한 기록 15개와 한 번도 성공하지 못한 기록 15개를 서로 다른 policy에서 수집했다. 모든 조건에 같은 9,000개 chunk와 초기 checkpoint를 쓰고 1,200회씩 업데이트했다. 학습 seed 세 개에 각각 과제당 50개 시작 상태를 평가했다. 평균 성공률과 표본 표준편차는 PIVOT **43.1 ± 7.6%**, 균일 가중치 24.6 ± 3.7%, TOPReward 23.9 ± 1.9%다. 균일 가중치보다 평균 18.5%p 올랐지만 머그 두 개를 놓는 과제에서는 34.7%에서 31.3%로 낮아졌다. [Table 5](https://arxiv.org/pdf/2612.36440v1#page=8) · [Tables S6–S7](https://arxiv.org/pdf/2612.36440v1#page=23)

주 비교에서는 점수와 가중치 규칙이 함께 달라진다. 학습 seed 2026에서 TOPReward에도 구간 가중치와 자체 점수로 계산한 미래 기여도를 적용하자 성공률이 26.0%에서 37.3%로 올랐다. 같은 시작 상태 300개에서 PIVOT은 49.3%다. 남은 12.0%p 차이에도 미래의 진전을 정의하는 방식의 차이가 포함된다. [Table S9](https://arxiv.org/pdf/2612.36440v1#page=25)

## 추가 분석

필자라면 물체를 놓친 원인을 분석할 때 두 항을 따로 기록하겠다. Phase가 오르고 일치도가 떨어진다면 어떤 항이 그 움직임에 점수를 줬는지 알 수 있다. [Fig. S2](https://arxiv.org/pdf/2612.36440v1#page=19)

**한계(저자).** 두 통조림 중 어느 것을 먼저 담아도 되지만 수프를 먼저 담은 실행 여덟 개를 채점할 때 시연의 순서를 반대로 바꾸면 첫 번째 배치의 판별 정확도가 95.3%에서 12.5%로 떨어졌다. [Appendix G](https://arxiv.org/pdf/2612.36440v1#page=25)

**확인 제안.** 서로 반대 순서의 시연 두 개와 같은 순서의 시연 두 개를 비교하고, 실행 순서별로 첫 번째 배치의 순위 정확도와 최종 성공률을 따로 측정해 볼 수 있다.

### 관련 논문

- [APE가 손목 영상으로 파지를 확인하고 실물 Panda의 행동에 학습 가중치를 주는 법](/paper/p/2612.13848/)
- [LIBERO near-miss 평가에서 바구니 테두리에 걸린 버터와 안에 들어간 버터를 구분하는 법](/paper/p/2612.30279/)
