---
layout: paper-brief
nav_exclude: true
section: paper
title: "Raiden: Multi-Modal Data Collection and Digital-Twin Policy Evaluation for Bimanual YAMs"
description: "Raiden-Sim matched the overall ranking of five policies on nine bimanual YAM tasks. On sprinkler assembly, a 49-point lead reversed."
paper_id: "arxiv:2612.36361"
permalink: /paper/p/2612.36361/
comment_id: paper-2612.36361
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["TRI Raiden Team", "Anthony Liang", "Isabella Huang", "Shun Iwase", "Muhammad Zubair Irshad", "Arsh Tangri", "Chen Xu", "Ge Yan", "Basile Van Hoorick", "Swati Gupta", "Haruki Nishimura", "John Shepherd", "Jonathan Yao", "Patrick Tree Miller", "Aijia Yang", "Thomas Deng", "Cameron Omid Smith", "Derick Seale", "Rodolfo Bravo", "Emma Dixon", "Thomas Nong", "Nicolas Espinosa-Dice", "Edwardo Martinez", "Pavel Tokmakov", "Vitor Campagnolo Guizilini", "Masha Itkina", "Krishna Murthy Jatavallabhula", "Sergey Zakharov"]
affiliations: ["Toyota Research Institute"]
venue: "arXiv preprint (cs.RO, cs.CV, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36361v1
aliases: ["Raiden", "Raiden-Sim", "TRI Raiden", "Bimanual YAM"]
resource_links:
  - label: PDF and appendices
    url: https://arxiv.org/pdf/2612.36361v1
  - label: Project
    url: https://raiden.tri.global/
  - label: Raiden toolkit
    url: https://github.com/TRI-ML/raiden
  - label: Raiden-Sim
    url: https://github.com/TRI-ML/raiden-sim
  - label: Data and models
    url: https://huggingface.co/collections/TRI-ML/raiden
  - label: Real evaluation records
    url: https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/README.md
summary: "Raiden-Sim ranked five policies in the same order as the real YAM arms by average progress across nine tasks. On familiar sprinkler layouts, it put π0.5 one point ahead of Flex-π even though Flex-π led by 49 points on hardware."
summary_ko: "Raiden-Sim과 실물 YAM 양팔 로봇에서 아홉 task의 평균 progress로 매긴 다섯 policy의 순위가 일치했다. 시연 분포 안의 스프링클러 조립만 보면 실물에서는 Flex-π가 π0.5에 49%p 앞섰지만 simulation에서는 오히려 π0.5가 1%p 앞섰다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, topic.agentic-robotics, contribution.benchmark, contribution.dataset, contribution.system, contribution.simulator, contribution.tool, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.dataset-release, artifact.toolkit, artifact.training-recipe, release.open-code, release.open-data, release.evaluation-code, release.simulator-assets, repro.hyperparameters, repro.per-trial-results]
featured_tags: [contribution.benchmark, armcount.bimanual, transfer.real-to-sim, statistics.paired-trials, transfer.distillation]
conditions:
  - label: "Raiden demonstrations · three physical YAM stations, 1,587 leader and 213 SpaceMouse successes"
    source: "§§3 and 5, §§A.3–A.8, §§C.1–C.4, Table 2, real evaluation dataset card"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.tool-use, task.wiping, object.rigid-object, object.articulated-object, object.deformable-object, object.granular-material, object.tight-tolerance, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, resourcerole.introduced, resourcerole.fine-tuning-source, dataunit.episode, dataunit.image-pair, annotation.action-label, annotation.language-instruction, annotation.success-label, alignment.time-synchronized, dataquality.calibration, frame.robot-base-frame, cameraview.multi-view, modality.language, action.joint-position, action.gripper-command, metric.sample-count]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.measured, stage.data-collection]
      - [cameraview.egocentric, modality.rgb, origin.measured, stage.data-collection]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
  - label: "Raiden-Sim · replay and contact tuning before closed-loop evaluation"
    source: "§4, §B.1, §§D.1–D.3, Fig. 6, Table 3"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, transfer.real-to-sim, execution.open-loop, control.position-control, dataquality.calibration, probe.controlled-ablation, task.grasping, auditoutcome.failure-mode]
    sensors:
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated]
      - [modality.proprioception, origin.simulated]
  - label: "Physical YAM · five policies on nine tasks, 35 ID and 35 OOD starts per task"
    source: "§§4–7.1, §A.9, Fig. 3, Table 11, Fig. 8"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.tool-use, task.wiping, object.rigid-object, object.articulated-object, object.deformable-object, object.granular-material, object.tight-tolerance, statistics.confidence-interval, annotation.success-label, metric.sample-count, auditoutcome.ranking-reversal, dataquality.transfer-evaluation]
  - label: "Physical YAM · π0.5 on all nine tasks"
    source: "§§E.1–E.3, Tables 4–6, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.vla, modelname.pi0-5, modelname.paligemma, mechanism.flow-matching, adapt.full-fine-tuning, action.joint-position]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical YAM · Foundry-Qwen3VLA on all nine tasks"
    source: "§E.1, Tables 4, 7–8, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.vla, modelname.qwen3-vl, mechanism.flow-matching, adapt.full-fine-tuning, backbone.transformer, action.joint-position, execution.receding-horizon]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical YAM · Cosmos3-Edge-Policy on all nine tasks"
    source: "§E.1, Tables 4 and 9, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.wam, family.world-model, modelname.cosmos, mechanism.diffusion, action.joint-position, execution.receding-horizon]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical YAM · Flex-π on all nine tasks"
    source: "§E.1, Tables 4 and 10, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.wam, modelname.dinov3, action.cartesian-delta]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
      - [cameraview.egocentric, modality.depth, origin.derived, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.depth, origin.derived, use.policy-input]
  - label: "Physical YAM · ASPIRE System 2 with GPT-6.2 Astra and MMstereo"
    source: "§6, §E.1, Tables 4 and 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, family.vlm, system.rua, agent.tool-use, agent.code-generation, agent.self-verification, role.planner, action.cartesian-pose, trainstage.training-free, exposure.zero-shot]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.egocentric, modality.depth, origin.estimated, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical YAM · SortUtensils on 40 OOD starts, π0.5 real-only control"
    source: "§7.2, Fig. 4, §E.1, Table 6"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, family.vla, mechanism.flow-matching, execution.action-chunking, action.joint-position, trainstage.fine-tuning, traincoverage.single-task-training, learning.imitation-learning, evalcoverage.single-task-evaluation, exposure.out-of-distribution, task.pick-and-place, statistics.significance-test, goal.success-improvement, datasource.robot-demonstrations, modelname.pi0-5, methodrole.baseline, probe.matched-baseline]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical YAM · SortUtensils on 40 OOD starts, π0.5 plus ASPIRE successes"
    source: "§7.2, Fig. 4, §E.1, Table 6"
    base_model: modelname.pi0-5
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.real-robot, protocol.manual-rating, collectionmethod.human-annotation, datasource.real-world-data, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, family.vla, mechanism.flow-matching, execution.action-chunking, action.joint-position, trainstage.fine-tuning, traincoverage.single-task-training, learning.imitation-learning, evalcoverage.single-task-evaluation, exposure.out-of-distribution, task.pick-and-place, statistics.significance-test, goal.success-improvement, datasource.robot-demonstrations, methodrole.proposed-method, lineage.foundation-vla, transfer.distillation, transfer.sim-to-real, acceleration.policy-distillation, datasource.simulation-data, trainstage.co-training, dataquality.downstream-utility, metric.cycle-time]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Raiden-Sim · five policies on nine tasks, 35 ID and 35 OOD starts per task"
    source: "§§4–7.1, §A.9, Fig. 3, Table 11, Fig. 8"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.tool-use, task.wiping, object.rigid-object, object.articulated-object, object.deformable-object, object.granular-material, object.tight-tolerance, statistics.confidence-interval, annotation.success-label, metric.sample-count, auditoutcome.ranking-reversal, dataquality.transfer-evaluation]
  - label: "Raiden-Sim · π0.5 on all nine tasks"
    source: "§§E.1–E.3, Tables 4–6, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.vla, modelname.pi0-5, modelname.paligemma, mechanism.flow-matching, adapt.full-fine-tuning, action.joint-position]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Raiden-Sim · Foundry-Qwen3VLA on all nine tasks"
    source: "§E.1, Tables 4, 7–8, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.vla, modelname.qwen3-vl, mechanism.flow-matching, adapt.full-fine-tuning, backbone.transformer, action.joint-position, execution.receding-horizon]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Raiden-Sim · Cosmos3-Edge-Policy on all nine tasks"
    source: "§E.1, Tables 4 and 9, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.wam, family.world-model, modelname.cosmos, mechanism.diffusion, action.joint-position, execution.receding-horizon]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Raiden-Sim · Flex-π on all nine tasks"
    source: "§E.1, Tables 4 and 10, §§6–7.1, Table 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, traincoverage.multi-task-training, trainstage.pretraining, trainstage.fine-tuning, execution.action-chunking, learning.imitation-learning, inference.multi-step, family.wam, modelname.dinov3, action.cartesian-delta]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [cameraview.egocentric, modality.depth, origin.derived, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.depth, origin.derived, use.policy-input]
  - label: "Raiden-Sim · ASPIRE System 2 with GPT-6.2 Astra and MMstereo"
    source: "§6, §E.1, Tables 4 and 11"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, methodrole.baseline, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, collectionmethod.policy-rollouts, dataunit.episode, family.vlm, system.rua, agent.tool-use, agent.code-generation, agent.self-verification, role.planner, action.cartesian-pose, trainstage.training-free, exposure.zero-shot]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.egocentric, modality.depth, origin.estimated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Raiden-Sim · SortUtensils on 40 OOD starts, π0.5 real-only control"
    source: "§7.2, Fig. 4, §E.1, Table 6"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, family.vla, mechanism.flow-matching, execution.action-chunking, action.joint-position, trainstage.fine-tuning, traincoverage.single-task-training, learning.imitation-learning, evalcoverage.single-task-evaluation, exposure.out-of-distribution, task.pick-and-place, statistics.significance-test, goal.success-improvement, datasource.robot-demonstrations, modelname.pi0-5, methodrole.baseline, probe.matched-baseline]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Raiden-Sim · SortUtensils on 40 OOD starts, π0.5 plus ASPIRE successes"
    source: "§7.2, Fig. 4, §E.1, Table 6"
    base_model: modelname.pi0-5
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, evalenv.simulation, sim.mujoco, protocol.automated-scoring, transfer.real-to-sim, datasource.simulation-data, control.position-control, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, alignment.paired, metric.success-rate, metric.task-score, modality.language, cameraview.multi-view, action.gripper-command, family.vla, mechanism.flow-matching, execution.action-chunking, action.joint-position, trainstage.fine-tuning, traincoverage.single-task-training, learning.imitation-learning, evalcoverage.single-task-evaluation, exposure.out-of-distribution, task.pick-and-place, statistics.significance-test, goal.success-improvement, datasource.robot-demonstrations, methodrole.proposed-method, lineage.foundation-vla, transfer.distillation, transfer.sim-to-real, acceleration.policy-distillation, trainstage.co-training, dataquality.downstream-utility]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Renderer comparison · four trained policies on four ID tasks, three with real references"
    source: "§G.2, Figs. 9–10"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, methodrole.ablation, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, exposure.in-distribution, probe.controlled-ablation, statistics.paired-trials, statistics.standard-error, metric.task-score, robust.visual-shift, evalcoverage.multi-task-evaluation, family.vla, family.wam, modelname.pi0-5, modelname.qwen3-vl, modelname.cosmos]
  - label: "Published physical episode indexes · 2,327 LeRobot rows and 592 ASPIRE records"
    source: "TRI-ML real evaluation card d1956db0, episodes and aspire_episodes"
    tags: [embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, datasource.real-world-data, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.success-label, dataunit.episode, dataquality.coverage, dataquality.missingness, protocol.offline-evaluation, metric.sample-count]
figures:
  - image: /paper/p/2612.36361/images/station-and-twin.webp
    alt:
      en: "Leader arm, SpaceMouse, scanned YAM station and pairs of physical and rendered camera views on four tasks."
      ko: "Leader arm과 SpaceMouse, 스캔한 YAM 작업대, 네 task에서 실물과 렌더링한 카메라 화면을 짝지은 그림."
    caption:
      en: "The red frames show Flex-π on hardware. The blue frames replay its recorded commands in the twin. During the benchmark the policy can respond to fresh observations in each environment."
      ko: "빨간 테두리는 Flex-π의 실물 실행, 파란 테두리는 그때 기록한 명령을 twin에서 재생한 모습이다. 본 평가에서는 policy가 각 환경의 새 관측을 받아 움직인다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.36361v1#page=2
  - image: /paper/p/2612.36361/images/starting-positions.webp
    alt:
      en: "Position densities and example training, ID and OOD layouts for toast and tea."
      ko: "토스트와 차 준비 task에서 물체의 위치 밀도와 학습용, ID, OOD 배치 예시."
    caption:
      en: "Follow the green outlines for the bread and tea bag. The dashed pink objects in the right column have moved outside the region containing 95% of their demonstrated positions."
      ko: "빵과 티백의 위치를 나타내는 초록색 경계를 따라가 보자. 오른쪽 분홍색 점선 속 물체는 시연 위치의 95%를 담은 영역을 벗어났다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.36361v1#page=6
  - image: /paper/p/2612.36361/images/finger-rendering.webp
    alt:
      en: "Wrist views of a bicycle tool between real Fin Ray fingers and two renderings of the same grasp."
      ko: "자전거 정비 도구를 쥔 실제 Fin Ray 손가락과 같은 grasp를 두 방식으로 그린 손목 시점 영상."
    caption:
      en: "Compare the strip of light beside the handle in the middle and right panels. Drawing the fingers bent narrows the gap in the image. The simulated contact stays the same."
      ko: "가운데와 오른쪽에서 손잡이 옆으로 빛이 들어오는 틈을 비교해 보자. 손가락을 휘게 그리면 영상 속 틈은 줄어든다. 두 장면의 접촉 계산은 같다."
    locator: "Fig. 6 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.36361v1#page=24
  - image: /paper/p/2612.36361/images/progress-rankings.webp
    alt:
      en: "Real and simulated success, progress and mean policy scores for ID and OOD layouts."
      ko: "ID와 OOD 배치에서 실물과 simulation의 success rate, progress, policy별 평균 점수."
    caption:
      en: "Each violin pairs hardware on the red left half with simulation on the blue right half. In the right column, a point below the diagonal means simulated progress fell short of physical progress."
      ko: "각 violin plot의 왼쪽 빨간색은 실물, 오른쪽 파란색은 simulation이다. 오른쪽 열에서 대각선 아래에 있는 점은 simulation의 progress가 실물보다 낮다는 뜻이다."
    locator: "Fig. 3 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.36361v1#page=8
  - image: /paper/p/2612.36361/images/renderers.webp
    alt:
      en: "Changes in mean simulated progress and correlation across five rendering configurations, with a separate line for each learned policy."
      ko: "렌더링 설정 다섯 개에서 평균 simulation progress와 상관계수가 바뀌는 폭, 학습한 policy별 점수 곡선."
    caption:
      en: "The blue bars on the left show relative changes from Cycles with the scanned room. The arrows on the right span each policy’s range in percentage points. The orange Qwen line changes most."
      ko: "왼쪽 파란 막대는 방을 스캔한 배경과 Cycles를 쓸 때에 대한 상대 변화율이다. 오른쪽 화살표는 각 policy의 최고점과 최저점 차이(%p)다. 주황색 Qwen 곡선의 변화가 가장 크다."
    locator: "Fig. 9 · PDF p. 33"
    source: https://arxiv.org/pdf/2612.36361v1#page=33
  - image: /paper/p/2612.36361/images/sort-utensils.webp
    alt:
      en: "Success and progress for two π0.5 variants on 40 OOD SortUtensils layouts."
      ko: "SortUtensils의 OOD 배치 40개에서 π0.5 두 버전의 success rate와 progress."
    caption:
      en: "Within each panel, compare the two red halves to see what adding simulated ASPIRE demonstrations changed on hardware. The labels 43% and 68% on the right give average progress."
      ko: "각 패널의 빨간색 두 부분을 비교하면 ASPIRE가 simulation에서 만든 시연을 더했을 때 실물 성능이 얼마나 달라졌는지 보인다. 오른쪽 43%와 68%는 평균 progress다."
    locator: "Fig. 4 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.36361v1#page=9
---

## At a Glance

- **Problem.** Resetting a robot by hand takes time. Using a simulator to choose which policies deserve that time requires knowing when it preserves their order.
- **Contribution.** Raiden links 1,800 demonstrations to nine bimanual YAM tasks and runs each policy from matching starting layouts on hardware and in a digital twin.
- **Novelty.** The team tunes how the gripper touches an object, which gripper opening the motor reports and what the wrist camera sees. Each can change the next action.
- **Evidence.** The two environments ranked all five policies alike by average task progress. Mean within-task correlation was 0.82 on familiar layouts and 0.86 on displaced ones.
- **Limitation.** On familiar sprinkler layouts the twin put the wrong policy first. The physical leader completed 57% of attempts and the same policy completed none in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### One utensil short of a perfect score

On a physical YAM station, Cosmos3 picked up three utensils and put each in the correct compartment. The operator credited all three for alignment. Yet episode 100 in the released evaluation index is a failure. What remained to be done? The distinction matters at two levels in Raiden. It determines the score assigned to one robot attempt and which policy a lab might take to hardware after testing in simulation. [SortUtensils, Table 2](https://arxiv.org/pdf/2612.36361v1#page=22) · [Physical episode index](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet)

The task asks for forks, knives and spoons in separate compartments. On station C, operators recorded 200 successful demonstrations, averaging 91 seconds each. They used a SpaceMouse for 64 and leader arms for the rest. Each six-axis YAM follower has a parallel gripper with flexible Fin Ray fingers. A scene camera, an ego camera and a camera on each wrist record at 30 frames per second. Conversion interpolates the measured joints from roughly 98 Hz onto those timestamps and holds each command until the next one arrives. That difference keeps the positions the arms reached distinct from the targets they received. [§§A.3–A.4](https://arxiv.org/pdf/2612.36361v1#page=18) · [§§A.7–A.8](https://arxiv.org/pdf/2612.36361v1#page=19) · [§C.2](https://arxiv.org/pdf/2612.36361v1#page=22)

### Which positions count as familiar?

For each object, the authors estimate a density over its demonstrated positions. An in-distribution (ID) start puts every object within its densest 95% region. For each demonstration they also measure the distance to the closest other demonstration of that object. The 95th percentile of these distances gives a scale τ. An out-of-distribution (OOD) start moves key objects outside the region and at least kτ from every demonstrated position. Across tasks τ ranges from 1.8 to 3.1 cm and k from 1 to 2. The robot still handles familiar things, sometimes just a few centimeters beyond where it learned to reach. [§5](https://arxiv.org/pdf/2612.36361v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.36361v1#page=6)

{% assign starts = page.figures[1] %}{% include paper-figure.html figure=starts lang="en" %}

Each task has 50 candidate layouts per distribution. The team samples 35 per bank and runs each policy once per selected layout. Markers fixed to the arm bases establish camera poses. Raiden projects the desired object poses into the live view so the operator can reset the table. Software sets the corresponding poses in the twin. From the same starting layout, the same policy can still take different paths as its observations change. [Calibration, §3](https://arxiv.org/pdf/2612.36361v1#page=4) · [Evaluation, §5](https://arxiv.org/pdf/2612.36361v1#page=6)

### What can go wrong when the fingers close?

Raiden-Sim runs MuJoCo 4.0 position actuators with the physical controller gains. It advances physics in step with the policy for evaluation. A Gaussian splat of the scanned room supplies the background, and Blender Cycles renders the station and objects. The team first replays recorded commands and tests individual contacts. Then it runs trained policies on ten development layouts per task. When several physically plausible settings survive, agreement with the robot on these layouts breaks the tie. [§4](https://arxiv.org/pdf/2612.36361v1#page=5) · [§B.1](https://arxiv.org/pdf/2612.36361v1#page=20)

A rigid finger closing quickly imparted enough impulse in one simulation step to launch a thin utensil. The team softened the first touch and let stiffness rise to its full value over 0.5 mm. With the grasps and squeeze held fixed, ejections fell from 45% to 3%. This ablation counts ejections during contact. The paper gives no trial count for that test. [§D.1](https://arxiv.org/pdf/2612.36361v1#page=23) · [Table 3](https://arxiv.org/pdf/2612.36361v1#page=25)

Even when the utensil stays put, the image can suggest a missed grasp. Real fingers bend, allowing the motor to close farther. The twin subtracts an estimated spring deflection from its gripper reading. The renderer draws the fingers at this tighter opening, then uses rays to find the object surface and wrap the visible fingertips around it. This last adjustment changes pixels alone. The contact solver still uses rigid fingers. The benchmark policies have no tactile input, and the twins do not simulate the optional OpenTac skins. [§D.2](https://arxiv.org/pdf/2612.36361v1#page=24) · [§A.12](https://arxiv.org/pdf/2612.36361v1#page=20)

{% assign fingers = page.figures[2] %}{% include paper-figure.html figure=fingers lang="en" %}

### What Cosmos3 sees after the lift

Two vision-language-action models, π0.5 and Foundry-Qwen3VLA, and two world-action models, Cosmos3-Edge-Policy and Flex-π, first train on public YAM data from ABC-130K and MolmoAct2. Each then learns all nine tasks together for about ten epochs on the real demonstrations. For the ranking experiment, none of the four gets any training on the twins. Flex-π also uses DINOv3 features and pointmaps that give a 3D position for each pixel. ASPIRE, the fifth policy, calls perception and motion tools without training on these tasks. It was the only policy kept out of twin tuning. [§6](https://arxiv.org/pdf/2612.36361v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.36361v1#page=26)

For Cosmos3, one frame from the ego camera and one from each wrist form a mosaic. The model receives the instruction and 14 measured positions covering six joints and one gripper per arm. It predicts 32 absolute targets per joint and gripper at 30 Hz. The robot executes the first 16, about 0.53 seconds of motion, before the next prediction uses fresh observations. A utensil that escapes during that interval changes the next image. The model takes two denoising steps and skips decoding its future video at inference. [Table 9](https://arxiv.org/pdf/2612.36361v1#page=28)

At the end a human scores the physical run. In simulation an automatic scorer answers the same yes-or-no questions from simulator state. **Progress** is the fraction passed. **Success** under the paper’s rule requires all of them. In episode 100 the operator credited the third utensil for reaching the right compartment and for alignment, but withheld credit for fitting entirely inside. The index lists six checks for each of the first two utensils and five for the third. That gives 17 of 18 checks, or 94.44% progress, and zero successes. The labels leave the cause of that miss open. [Rubric, §5](https://arxiv.org/pdf/2612.36361v1#page=6) · [Episode 100, eval/subtasks](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet)

## What the Benchmark Reveals

### Five failures can give five different scores

I matched the released physical records by task, distribution and initial condition. On the same SortUtensils start ending in `kde-id-21`, all five failed. Progress was 94.44% for Cosmos3, 66.67% for π0.5, 61.11% for Flex-π, 22.22% for Foundry and 0% for ASPIRE. A binary score gives a five-way tie here. [Episodes 100, 979, 1423 and 539](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet) · [ASPIRE index](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/aspire/episodes/index.parquet)

The paper reports 3,150 physical runs (five policies × nine tasks × two distributions × 35 starts), each paired with a simulated run. The public snapshot covers 2,327 physical trials for the four trained policies and 592 for ASPIRE, totaling 2,919. The data card instructs readers to use `eval/success` for human verdicts. My count for Cosmos3 on the 35 ID SortUtensils starts gives seven human successes (20%) and six perfect progress scores (17.1%). Episode 2281 has a positive verdict at 83.33% progress. The second rate rounds to the 17% in Table 11. That numerical match could be coincidental and does not establish how the authors computed the table. [Release coverage and scoring](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/README.md) · [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

### When does the twin pick the wrong winner?

For each task and distribution, the authors average progress over 35 starts for each policy in each environment. They compute Pearson’s r across the five pairs of means and then average the nine correlations. That gives 0.82 ID and 0.86 OOD, with 90% bootstrap intervals of 0.72–0.85 and 0.78–0.88. Section 4 reports 0.83 on the ID subset reserved from tuning. The introduction separately quotes 0.78 for held-out conditions without explaining the difference. I use the split results documented in §7.1 and Table 11. [Introduction](https://arxiv.org/pdf/2612.36361v1#page=3) · [§4](https://arxiv.org/pdf/2612.36361v1#page=5) · [§7.1](https://arxiv.org/pdf/2612.36361v1#page=7)

The following values are the paper’s **success rate / mean progress**, both in percent. Each row covers 35 starts per policy for one task or 315 for a nine-task mean. [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

| ID evaluation | Flex-π | π0.5 | Cosmos3 | ASPIRE | Foundry |
| --- | ---: | ---: | ---: | ---: | ---: |
| YAM · nine tasks | 43 / 75 | 27 / 63 | 14 / 58 | 20 / 39 | 5 / 38 |
| Twin · nine tasks | 14 / 60 | 13 / 54 | 1 / 39 | 8 / 32 | 2 / 29 |
| YAM · SortUtensils | 37 / 86 | 31 / 82 | 17 / 76 | 49 / 63 | 0 / 18 |
| Twin · SortUtensils | 14 / 75 | 23 / 67 | 6 / 45 | 49 / 62 | 0 / 14 |
| YAM · BuildSprinkler | 57 / 77 | 0 / 28 | 6 / 33 | 0 / 11 | 3 / 21 |
| Twin · BuildSprinkler | 0 / 37 | 3 / 38 | 3 / 30 | 0 / 17 | 0 / 17 |

Read the second number across the first two rows. Both put Flex-π first and Foundry last, with the same three policies in between. OOD gives the same order. Now read the first number for utensil sorting. ASPIRE finishes most often in both environments, while Flex-π completes more stages on average. A lab that needs a finished tray has a reason to choose ASPIRE here. [Fig. 3](https://arxiv.org/pdf/2612.36361v1#page=8) · [Per-task results](https://arxiv.org/pdf/2612.36361v1#page=30)

{% assign scores = page.figures[3] %}{% include paper-figure.html figure=scores lang="en" %}

BuildSprinkler requires seating a spring, screwing on a cap and setting down the assembly. On hardware Flex-π led π0.5 by 49 percentage points in mean progress. In the twin π0.5 led by one point. Mean maximum rank violation (MMRV) charges each policy the largest real gap among pairs the twin misorders, then averages those penalties. The one-point reversal therefore carries the cost of a 49-point physical gap. MMRV reaches 0.251 here against 0.078 across ID tasks. The team replaced jamming threads with a geometric constraint, but the scores cannot isolate which stage caused the reversal. [Metric, §5](https://arxiv.org/pdf/2612.36361v1#page=6) · [§D.3](https://arxiv.org/pdf/2612.36361v1#page=24) · [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

### How far can rendering move a score?

The authors hold physics, policies and 140 ID layouts fixed across five rendering setups. With the same room background, the four trained policies average 61.3% progress under Cycles, 55.9% under Filament and 47.6% under MuJoCo OpenGL across four tasks. Switching from Cycles to OpenGL costs 13.7 percentage points. Across the **three tasks with physical comparisons**, r stays between 0.88 and 0.91. The only reversal in this comparison involves Flex-π and π0.5 under the default renderer, with a real margin of 0.3 points on this subset. [§G.2](https://arxiv.org/pdf/2612.36361v1#page=32) · [Fig. 9 and continuation](https://arxiv.org/pdf/2612.36361v1#page=33)

{% assign renderers = page.figures[4] %}{% include paper-figure.html figure=renderers lang="en" %}

### Can a slower policy teach a faster one?

For a separate SortUtensils experiment, ASPIRE uses a text query to segment an object with SAM3. Ego stereo depth and calibration lift the mask into 3D. The agent commands an approach, adjusts the gripper, lifts and carries the utensil, and checks subsequent observations until it declares completion or reaches 360 seconds of model and motion time. Only fully successful simulations from OOD positions outside the evaluation bank enter the student’s demonstrations. [§E.1](https://arxiv.org/pdf/2612.36361v1#page=25) · [§§6–7](https://arxiv.org/pdf/2612.36361v1#page=7)

Two copies of the same multitask π0.5 checkpoint receive equal fine-tuning steps. One uses real demonstrations alone. The other also sees those ASPIRE successes. On 40 fresh OOD layouts per variant, real success rises from 5/40 to 12/40, a gain of 17.5 percentage points, and progress from 43% to 68%. In the twin success rises from 8% to 30% and progress from 27% to 62%. Successful physical runs take a median 32 seconds for the student and 288 for ASPIRE. That ninefold difference concerns successful episode duration. The paper leaves the number of added demonstrations unspecified. [§7.2 and Fig. 4](https://arxiv.org/pdf/2612.36361v1#page=9)

{% assign teacher = page.figures[5] %}{% include paper-figure.html figure=teacher lang="en" %}

## Further Analysis

Pairing starts makes it possible to measure the physical cost of a mistaken choice on the task that matters to a lab.

**Limitation (authors).** Each task uses one physical station, and the distillation experiment covers one task and one student. [§8.1](https://arxiv.org/pdf/2612.36361v1#page=9)

**Proposed check.** Freeze both sprinkler policies and the twin, repeat the same layouts on a second station, and compare how often each pair first disagrees at the spring, cap or final placement.

### Related Papers

- [How Demo2Eval lets the belt move during inference on another bimanual YAM benchmark](/paper/p/2612.33436/)
- [How TwinTrial counts missed physical successes even when a video model ranks policies correctly](/paper/p/2612.26425/)
- [How ASPIRE uses execution traces to repair a program and reuse the repair](/paper/p/2607.00272/)
- [How Twin-DAgger selects simulated training examples from human corrections on the robot](/paper/p/2612.33920/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 실물 로봇을 한 번 시험할 때마다 사람이 물체를 제자리에 놓아야 한다. Simulation으로 먼저 후보를 추리려면 실물에서의 순위가 언제 유지되는지 알아야 한다.
- **기여.** Raiden은 양팔 YAM의 아홉 task에서 시연 1,800개를 수집하고 실물과 digital twin의 시작 배치를 맞춰 같은 policy를 평가한다.
- **Novelty.** Gripper가 물체에 처음 닿을 때의 강성, 모터가 보고하는 손가락 간격, 손목 카메라에 보이는 손가락 모양을 따로 조정했다. 셋 모두 다음 action에 영향을 줄 수 있다.
- **검증.** 아홉 task의 평균 progress로 매긴 다섯 policy의 순위가 일치했다. Task별 상관계수의 평균은 시연 분포 안에서 0.82, 바깥에서 0.86이었다.
- **한계.** 시연 분포 안의 스프링클러 조립에서는 1위가 바뀌었다. 실물 1위 policy의 success rate는 실물에서 57%, simulation에서 0%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 식기 세 개가 모두 제 칸에 있는데 왜 실패했을까?

실물 YAM이 식기 세 개를 집어 각각 올바른 칸에 놓았다. 채점자는 세 식기 모두 방향까지 맞았다고 표시했다. 그런데 공개 평가 기록에서 Cosmos3가 실행한 episode 100의 판정은 실패다. 무엇이 더 필요했을까? 이 질문에 어떻게 답하느냐에 따라 한 번의 실행에 주는 점수도, simulation을 거쳐 실물에서 시험할 policy도 달라진다. [SortUtensils, Table 2](https://arxiv.org/pdf/2612.36361v1#page=22) · [실물 episode 색인](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet)

SortUtensils의 목표는 포크, 나이프, 숟가락을 종류별로 다른 칸에 담는 것이다. 연구진은 작업대 C에서 평균 91초 길이의 성공 시연 200개를 모았다. 64개에는 SpaceMouse를, 나머지에는 사람이 직접 움직이는 leader arm을 썼다. 이를 따라가는 YAM 두 팔은 각각 6축이고 끝에는 유연한 Fin Ray 손가락을 단 평행 gripper가 있다. 작업대 전체를 보는 카메라, 로봇 앞을 보는 ego 카메라, 양쪽 손목 카메라가 초당 30장씩 기록한다. 약 98 Hz로 측정한 관절 위치는 영상 시각에 맞춰 보간하고 명령은 다음 명령이 올 때까지 같은 값을 유지한다. 이렇게 하면 같은 프레임에서 팔이 실제로 도달한 위치와 지시받은 목표 위치를 구분할 수 있다. [§§A.3–A.4](https://arxiv.org/pdf/2612.36361v1#page=18) · [§§A.7–A.8](https://arxiv.org/pdf/2612.36361v1#page=19) · [§C.2](https://arxiv.org/pdf/2612.36361v1#page=22)

### 어디까지를 익숙한 위치로 볼까?

연구진은 물체마다 시연에서 등장한 위치의 확률밀도를 추정한다. 모든 물체가 각자 시연 위치의 95%를 담는 가장 조밀한 영역 안에 있으면 in-distribution(ID) 배치다. 이어 각 시연에서 그 물체가 놓인 곳과 다른 시연 중 가장 가까운 위치 사이의 거리를 구한다. 이렇게 모은 거리의 95백분위수를 τ로 둔다. Out-of-distribution(OOD) 배치에서는 핵심 물체를 앞서 구한 영역 밖으로 옮기고 모든 시연 위치에서 최소 kτ만큼 떨어뜨린다. Task에 따라 τ는 1.8~3.1 cm, k는 1~2다. 손을 뻗는 위치가 시연 범위에서 몇 cm만 벗어나도 익숙한 물체를 다루는 능력을 새로 시험할 수 있다. [§5](https://arxiv.org/pdf/2612.36361v1#page=5) · [Fig. 2](https://arxiv.org/pdf/2612.36361v1#page=6)

{% assign starts = page.figures[1] %}{% include paper-figure.html figure=starts lang="ko" %}

Task마다 ID와 OOD 배치를 각각 50개씩 만들고 35개씩 뽑는다. 각 policy는 선택한 배치마다 한 번씩 실행한다. 팔 밑면에 고정한 마커로 카메라의 위치와 방향을 구하면 Raiden이 실시간 영상에 물체의 목표 자세를 겹쳐 보여 준다. 작업자는 이를 보고 실물 배치를 복원한다. Twin에서는 소프트웨어가 물체를 해당 위치에 둔다. 처음 배치를 맞춰도 같은 policy가 이후에 각 환경에서 받는 관측은 달라질 수 있다. 그때부터 양쪽의 동작도 달라진다. [Calibration, §3](https://arxiv.org/pdf/2612.36361v1#page=4) · [평가 절차, §5](https://arxiv.org/pdf/2612.36361v1#page=6)

### 손가락이 닫힐 때 생기는 세 가지 차이

Raiden-Sim은 MuJoCo 4.0의 위치 구동기에 실물 제어기의 PD gain을 적용한다. 평가 중에는 물리 계산을 policy 실행과 보조를 맞춰 진행한다. 방을 스캔해 얻은 Gaussian splat을 배경으로 쓰고 작업대와 물체는 Blender Cycles로 그린다. 먼저 기록한 명령을 재생하고 개별 접촉을 따로 시험한다. 이어 task당 개발용 배치 10개에서 학습한 policy를 실행한다. 물리적으로 그럴듯한 설정이 여럿 남으면 이 배치들에서 실물 결과와 더 잘 맞는 쪽을 고른다. [§4](https://arxiv.org/pdf/2612.36361v1#page=5) · [§B.1](https://arxiv.org/pdf/2612.36361v1#page=20)

첫째는 접촉이다. 단단한 손가락이 빠르게 닫히면 물리 계산 한 스텝 동안 큰 충격량이 전달돼 얇은 식기가 튀어나갔다. 첫 접촉은 부드럽게 하고 0.5 mm 눌릴 때까지 강성을 차츰 높였다. 잡는 방식과 쥐는 힘을 유지한 채 식기가 튀어나가는 비율을 45%에서 3%로 낮췄다. 이 ablation의 측정 대상은 접촉할 때 식기가 튀어나간 비율이다. 이 시험의 시행 횟수는 논문에 없다. [§D.1](https://arxiv.org/pdf/2612.36361v1#page=23) · [Table 3](https://arxiv.org/pdf/2612.36361v1#page=25)

둘째는 gripper가 보고하는 값이다. 실물 손가락은 물체에 닿은 후에도 휘기 때문에 모터가 더 닫힌다. Twin은 손가락을 스프링으로 보고 예상되는 휨만큼 벌어진 폭을 빼서 보고한다. 셋째는 영상이다. 물체를 잡고 있어도 손가락 사이로 밝은 틈이 보이면 policy가 놓쳤다고 판단할 수 있다. 렌더러는 보정한 폭에 맞춰 손가락을 더 닫아 그리고 광선을 쏴서 찾은 물체 표면에 손끝을 밀착시킨다. 이 마지막 보정은 픽셀에만 적용한다. 접촉 계산에서 손가락은 여전히 강체다. 이번 평가의 policy들은 tactile 입력을 쓰지 않았고 twin에는 선택 장비인 OpenTac skin의 모사가 구현되지 않았다. [§D.2](https://arxiv.org/pdf/2612.36361v1#page=24) · [§A.12](https://arxiv.org/pdf/2612.36361v1#page=20)

{% assign fingers = page.figures[2] %}{% include paper-figure.html figure=fingers lang="ko" %}

### Cosmos3는 식기를 들어 올린 뒤 무엇을 볼까?

Vision-language-action model 두 개인 π0.5와 Foundry-Qwen3VLA, world-action model 두 개인 Cosmos3-Edge-Policy와 Flex-π는 먼저 ABC-130K와 MolmoAct2의 공개 YAM 데이터로 학습한다. 이후 각각 실물 시연으로 아홉 task를 한꺼번에 약 10 epoch 동안 학습한다. 순위를 비교하는 실험에서는 네 모델 모두 twin에서 얻은 데이터를 학습에 쓰지 않았다. Flex-π는 DINOv3 특징과 픽셀별 3차원 위치를 담은 pointmap도 받는다. 다섯 번째 policy인 ASPIRE는 이 task들로 학습하지 않고 인식과 동작 도구를 호출한다. 연구진이 twin을 조정할 때 한 번도 쓰지 않은 policy는 ASPIRE 하나다. [§6](https://arxiv.org/pdf/2612.36361v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.36361v1#page=26)

Episode 100의 Cosmos3는 ego와 양쪽 손목에서 한 프레임씩 받아 한 화면으로 합친다. 지시문과 함께 팔마다 관절 여섯 개와 gripper 하나에 해당하는 실측 위치 총 14개를 받는다. 각 관절과 gripper에 대해 30 Hz 간격의 절대 위치 목표 32개를 예측한다. 앞 16개만 실행하므로 약 0.53초 움직인 뒤 새 관측을 반영해 다음 동작을 예측한다. 그사이에 식기가 빠져나갔다면 다음 영상에 그 차이가 나타난다. Inference에서는 denoising을 두 번 하고 미래 영상은 복원하지 않는다. [Table 9](https://arxiv.org/pdf/2612.36361v1#page=28)

실행을 마치면 실물에서는 사람이, simulation에서는 시뮬레이터의 내부 상태를 읽는 자동 채점기가 같은 문항에 예 또는 아니요로 답한다. 통과한 문항의 비율이 **progress**다. 논문은 모든 문항을 통과해야 **success**로 정의한다. Episode 100에서 세 번째 식기는 올바른 칸에 들어갔고 방향도 맞았지만 칸 안에 완전히 들어갔다는 항목이 빠졌다. 앞의 두 식기에서 각각 여섯 항목을, 세 번째 식기에서 다섯 항목을 통과했다. 총 18개 중 17개로 progress는 94.44%이고, 이 실행은 실패로 집계된다. 마지막 한 항목을 놓친 원인은 이 기록만으로 알 수 없다. [채점 규칙, §5](https://arxiv.org/pdf/2612.36361v1#page=6) · [Episode 100의 eval/subtasks](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet)

## 벤치마크에서 드러난 차이

### 다섯 번의 실패를 구분하는 점수

필자가 공개 실물 기록에서 task, 분포, 초기 배치 ID를 맞춰 보니 SortUtensils의 `kde-id-21`로 끝나는 같은 배치에서 다섯 policy 모두 실패했다. Progress는 Cosmos3가 94.44%, π0.5가 66.67%, Flex-π가 61.11%, Foundry가 22.22%, ASPIRE가 0%였다. 성공 여부로만 보면 다섯 policy는 동점이다. [Episode 100, 979, 1423, 539](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/meta/episodes/chunk-000/file-000.parquet) · [ASPIRE 색인](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/aspire/episodes/index.parquet)

논문은 다섯 policy에 아홉 task, 두 분포, 배치 35개를 곱한 실물 실행 3,150회에 simulation을 하나씩 짝지었다고 보고한다. 공개본에는 학습한 네 policy의 실물 기록 2,327건과 ASPIRE 592건을 합쳐 2,919건이 있다. 데이터 카드는 사람의 최종 판정을 셀 때 `eval/success`를 쓰라고 안내한다. 필자가 SortUtensils의 ID 배치 35개에서 Cosmos3를 집계하니 사람의 성공 판정은 7건(20%), progress 만점은 6건(17.1%)이었다. Episode 2281은 progress가 83.33%이면서 성공으로 기록됐다. 두 번째 비율을 반올림하면 Table 11의 17%와 같아진다. 이 일치는 우연일 수 있으며, 저자들이 progress 만점으로 표의 성공 건수를 계산했다는 근거가 되지는 않는다. [공개 범위와 채점 안내](https://huggingface.co/datasets/TRI-ML/raiden-multitask-eval-rollouts/blob/d1956db048b4a47777594766251b799007a3bb5f/README.md) · [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

### 언제 twin이 1위를 잘못 고를까?

저자들은 task와 분포를 하나씩 고정하고 각 policy가 35개 배치에서 얻은 progress를 실물과 twin에서 따로 평균 낸다. 이렇게 얻은 다섯 쌍의 값으로 Pearson 상관계수 r을 구하고 아홉 task의 r을 평균한다. ID는 0.82, OOD는 0.86이고 90% bootstrap 구간은 각각 0.72~0.85와 0.78~0.88이다. §4에서 개발용 배치를 제외한 ID 값은 0.83이다. 서론은 held-out 조건에서 0.78을 별도로 언급하고 그 차이를 설명하지 않는다. 여기서는 §7.1과 Table 11의 분포별 집계를 따른다. [서론](https://arxiv.org/pdf/2612.36361v1#page=3) · [§4](https://arxiv.org/pdf/2612.36361v1#page=5) · [§7.1](https://arxiv.org/pdf/2612.36361v1#page=7)

아래는 논문이 보고한 **success rate / 평균 progress**다. 둘 다 % 단위다. 개별 task는 policy마다 배치 35개를, 아홉 task 평균은 315개를 포함한다. [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

| ID 평가 | Flex-π | π0.5 | Cosmos3 | ASPIRE | Foundry |
| --- | ---: | ---: | ---: | ---: | ---: |
| 실물 YAM · 아홉 task | 43 / 75 | 27 / 63 | 14 / 58 | 20 / 39 | 5 / 38 |
| Twin · 아홉 task | 14 / 60 | 13 / 54 | 1 / 39 | 8 / 32 | 2 / 29 |
| 실물 YAM · SortUtensils | 37 / 86 | 31 / 82 | 17 / 76 | 49 / 63 | 0 / 18 |
| Twin · SortUtensils | 14 / 75 | 23 / 67 | 6 / 45 | 49 / 62 | 0 / 14 |
| 실물 YAM · BuildSprinkler | 57 / 77 | 0 / 28 | 6 / 33 | 0 / 11 | 3 / 21 |
| Twin · BuildSprinkler | 0 / 37 | 3 / 38 | 3 / 30 | 0 / 17 | 0 / 17 |

첫 두 행에서 빗금 뒤의 숫자를 가로로 읽으면 두 환경 모두 Flex-π에서 Foundry까지 순서대로 점수가 내려간다. OOD에서도 이 순위가 유지된다. 이번에는 식기 정리 두 행에서 빗금 앞의 숫자를 보자. 두 환경 모두 끝까지 성공한 비율은 ASPIRE가 가장 높고, 평균적으로 더 많은 단계를 마친 쪽은 Flex-π다. 식기가 모두 제자리에 들어간 트레이가 필요하다면 여기서는 ASPIRE를 고를 이유가 생긴다. [Fig. 3](https://arxiv.org/pdf/2612.36361v1#page=8) · [Task별 결과](https://arxiv.org/pdf/2612.36361v1#page=30)

{% assign scores = page.figures[3] %}{% include paper-figure.html figure=scores lang="ko" %}

BuildSprinkler에서는 몸체에 스프링을 끼우고 뚜껑을 돌려 조인 뒤 조립품을 내려놓는다. 실물에서 평균 progress는 Flex-π가 π0.5보다 49%p 높았다. Twin에서는 π0.5가 1%p 앞섰다. Mean maximum rank violation(MMRV)은 각 policy가 관련된 순위 역전 중 실물 점수 차가 가장 큰 값을 찾고 이를 policy 전체에서 평균한다. 따라서 twin이 1%p 차이로 순서를 뒤집은 이 쌍에 부과되는 손실은 실물에서의 49%p다. 이 task의 MMRV는 0.251로 전체 ID 평균 0.078보다 높다. 연구진은 뚜껑이 걸리던 나사산을 기하학적 제약으로 바꿨다. 어느 단계에서 순위 역전이 생겼는지는 표만으로 특정할 수 없다. [지표, §5](https://arxiv.org/pdf/2612.36361v1#page=6) · [§D.3](https://arxiv.org/pdf/2612.36361v1#page=24) · [Table 11](https://arxiv.org/pdf/2612.36361v1#page=30)

### 렌더링을 바꾸면 점수가 얼마나 움직일까?

물리 설정, policy, ID 배치 140개를 고정하고 렌더링 설정 다섯 개를 비교했다. 방 배경이 같을 때 학습한 네 policy가 네 task에서 얻은 평균 progress는 Cycles에서 61.3%, Filament에서 55.9%, MuJoCo OpenGL에서 47.6%였다. Cycles에서 OpenGL로 바꾸면 13.7%p 내려간다. **실물과 비교할 수 있었던 세 task**에서 r은 0.88~0.91을 유지했다. 이 부분집합에서 순서가 뒤집힌 유일한 쌍은 기본 렌더러를 쓴 Flex-π와 π0.5로, 실물 점수 차가 0.3%p였다. [§G.2](https://arxiv.org/pdf/2612.36361v1#page=32) · [Fig. 9와 이어지는 설명](https://arxiv.org/pdf/2612.36361v1#page=33)

{% assign renderers = page.figures[4] %}{% include paper-figure.html figure=renderers lang="ko" %}

### 느린 policy가 빠른 policy를 가르칠 수 있을까?

별도 SortUtensils 실험에서 ASPIRE는 물체 이름을 입력해 SAM3로 영역을 찾는다. Ego 카메라의 stereo depth와 보정값으로 이 영역을 3차원 위치로 옮긴다. Agent는 물체에 접근하고 gripper를 조절해 식기를 들어 옮기며 이후 관측으로 결과를 확인한다. 스스로 완료를 선언하거나 모델 연산과 동작 시간이 합계 360초에 이르면 종료한다. 평가용 배치와 겹치지 않는 OOD 위치에서 simulation을 실행해 모든 항목을 통과한 경우만 학생의 시연 데이터에 넣는다. [§E.1](https://arxiv.org/pdf/2612.36361v1#page=25) · [§§6–7](https://arxiv.org/pdf/2612.36361v1#page=7)

동일한 multitask π0.5 checkpoint에서 시작해 두 버전을 같은 step 수만큼 fine-tuning한다. 한쪽은 실물 시연만 쓰고 다른 쪽은 ASPIRE의 성공 시연을 더한다. 버전마다 새로운 OOD 배치 40개에서 평가했다. 실물에서는 성공이 5/40에서 12/40으로 17.5%p 늘고 progress는 43%에서 68%로 올랐다. Twin에서는 success rate가 8%에서 30%로, progress가 27%에서 62%로 올랐다. 실물에서 성공한 실행의 소요 시간 중앙값은 학생이 32초, ASPIRE가 288초다. 9배 차이는 성공한 episode 전체의 실행 시간을 비교한 값이다. 추가한 시연 수는 논문에 명시되지 않았다. [§7.2와 Fig. 4](https://arxiv.org/pdf/2612.36361v1#page=9)

{% assign teacher = page.figures[5] %}{% include paper-figure.html figure=teacher lang="ko" %}

## 추가 분석

시작 배치를 짝지으면 실제로 쓸 task에서 twin의 추천을 따를 때 실물 점수를 얼마나 잃을 수 있는지 측정할 수 있다.

**한계(저자).** 각 task를 실물 작업대 한 곳에서만 시험했고 distillation 실험은 한 task와 학생 한 종류에 한정됐다. [§8.1](https://arxiv.org/pdf/2612.36361v1#page=9)

**확인 제안.** 스프링클러를 조립하는 두 policy와 twin을 고정한 채 두 번째 작업대에서 같은 배치를 반복해 보자. 스프링 삽입, 뚜껑 조임, 내려놓기 중 어느 단계에서 실물과 twin의 판정이 처음 갈리는지 빈도를 비교할 수 있다.

### 관련 논문

- [Demo2Eval이 다른 양팔 YAM 평가에서 inference 중에도 컨베이어를 움직이는 이유](/paper/p/2612.33436/)
- [TwinTrial이 영상 모델의 policy 순위가 맞아도 놓친 실물 성공을 따로 세는 방법](/paper/p/2612.26425/)
- [ASPIRE가 실행 기록에서 프로그램의 오류를 찾아 고친 뒤 그 경험을 재사용하는 방법](/paper/p/2607.00272/)
- [Twin-DAgger가 실물 로봇에서 사람이 교정한 동작을 바탕으로 simulation 학습 예시를 고르는 방법](/paper/p/2612.33920/)
