---
layout: paper-brief
nav_exclude: true
section: paper
title: "Coding Agents as Task Compilers: From Specifications to State-Centric Visual Control Specialists"
description: "SCTC has a coding agent build a frozen visual controller. In Craftax the best build matched direct play in episodes about 70× shorter, but two sibling builds scored lower."
paper_id: arxiv:2612.40577
permalink: /paper/p/2612.40577/
comment_id: paper-2612.40577
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Zijing Wu", "Honghua Dong", "Guo An", "Yuhao Yan", "Xiang Wang", "Qi Tian"]
affiliations: ["University of Science and Technology of China", "Huawei Technologies Ltd.", "Zhejiang University", "Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)"]
venue: "arXiv preprint (cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40577v1
aliases: ["SCTC", "State-Centric Task Compilation", "Task Compilation", "ZEP"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40577v1
summary: "SCTC has a coding agent write and freeze a visual controller from a task specification, divided into an encoder, a state module and a policy, so that no model is called during play. In Craftax the best Astra-built program matched Astra playing directly in episodes about 70× shorter, and in PushT rewriting only the encoder restored success from 11.21% to 99.88% under image perturbations."
summary_ko: "SCTC에서는 coding agent가 과제 명세를 받아 encoder, state module, policy로 나뉜 visual controller를 작성하고 고정하므로 실행 중에는 모델을 호출하지 않는다. Craftax에서 Astra가 만든 가장 좋은 프로그램은 Astra의 직접 플레이와 비슷한 return을 약 70배 짧은 episode 시간에 얻었고, PushT에서는 encoder만 다시 써서 영상 교란 아래의 success rate를 11.21%에서 99.88%로 되돌렸다."
paper_format: method
paper_tags: [domain.robotics, domain.machine-learning, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, contribution.method, artifact.controller, artifact.policy, modelscope.specialist-model, system.code-as-policy, agent.code-generation, goal.compute-efficiency, goal.control-responsiveness, goal.generalization]
featured_tags: [system.code-as-policy, agent.code-generation, modelscope.specialist-model, robust.visual-shift, goal.compute-efficiency]
conditions:
  - label: "Craftax Classic · nine SCTC builds by GPT-5.6-Luna, GPT-5.6-Sol and GPT-6-Astra at xhigh effort · 100 test worlds"
    source: "§4.1, Table 1(a), Appendix B.1"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, action.policy-code, role.state-estimator, role.controller, execution.closed-loop, evalenv.simulation, scenario.long-horizon, exposure.held-out, unseen.unseen-scene, heldfrom.evaluation-only-split, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, metric.training-time, statistics.multiple-seeds, statistics.standard-deviation, repro.seeds, repro.environment-spec]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Astra-2 build history · ten submissions (v0–v9) on 20 validation worlds, frozen v8 on 100 test worlds"
    source: "§3.1, Fig. 3, Appendix B.2, Table 6"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, action.policy-code, role.state-estimator, role.controller, execution.closed-loop, evalenv.simulation, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.task-score, repro.seeds]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Craftax Classic · PPO from scratch with a CNN and with CNN + GRU · same reward and seed splits"
    source: "§4.1, Table 1(b), Appendix B.3, Appendix E.3, Tables 7 and 19"
    tags: [methodrole.baseline, learning.online-rl, backbone.cnn, backbone.rnn, evalenv.simulation, probe.matched-baseline, protocol.closed-loop-rollout, metric.task-score, metric.training-time, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Craftax Classic · PPO on Qwen3-VL-8B with rank-16 LoRA · single frame, GRU, four frames and text memory"
    source: "Table 1(b), Appendix B.3, Appendix E.3, Table 19"
    tags: [methodrole.baseline, modelname.qwen3-vl, family.vlm, adapt.lora, adapt.frozen-backbone, learning.online-rl, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, metric.training-time, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Craftax Classic · Luna, Sol and Astra choosing one native action per image · five shared test worlds, one-hour limit"
    source: "§4.1, Fig. 4, Appendix B.4, Table 9"
    tags: [methodrole.baseline, family.vlm, modelscope.foundation-model, trainstage.training-free, execution.closed-loop, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Craftax Classic · nine frozen specialists on the same five worlds · no API calls during play"
    source: "§4.1, Fig. 4, Appendix B.4, Table 9"
    tags: [methodrole.proposed-method, system.code-as-policy, action.policy-code, execution.closed-loop, evalenv.simulation, probe.matched-baseline, protocol.closed-loop-rollout, metric.task-score, metric.latency, goal.compute-efficiency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "PushT · one Astra-built specialist run frozen, with only the encoder revised (E-only) or any part revised (Full) · 11 visual conditions × 300 seeds"
    source: "§4.2, Table 2(a), Fig. 5, Appendix C.1–C.2, Tables 10–11"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, action.policy-code, role.state-estimator, execution.closed-loop, evalenv.simulation, envframework.gymnasium, probe.controlled-ablation, probe.input-perturbation, robust.visual-shift, robust.sensor-noise, issue.distribution-shift, transfer.domain-adaptation, annotation.pseudo-label, objective.forward-dynamics, datasource.simulation-data, collectionmethod.autonomous-collection, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, exposure.held-out, repro.seeds, repro.environment-spec]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "PushT · repair scope and cost with GPT-6.1-Sol · noise σ = 30 (E-only vs Full) and object mass ×20 (P-only vs Full) · three repairs × 100 held-out seeds"
    source: "§4.2, Appendix E.2, Table 18"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, robust.sensor-noise, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds, goal.compute-efficiency]
  - label: "PushObj · T-only or T/L/Z/+ development, with or without a one-sentence generalization requirement · held-out S, V, C and A × 300 seeds"
    source: "§4.2, Table 2(b), Appendix C.3, Tables 12–13"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, action.policy-code, evalenv.simulation, envframework.gymnasium, probe.controlled-ablation, issue.prompt-sensitivity, exposure.held-out, exposure.zero-shot, unseen.unseen-object, goal.generalization, dataquality.diversity, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Minecraft Java Edition 26.3 · stone pickaxe within 300 s · frozen specialists with and without the F3 overlay · 30 held-out worlds"
    source: "§4.3, Table 3, Appendix D, Table 14"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, action.policy-code, role.state-estimator, role.controller, agent.self-verification, agent.replanning, execution.closed-loop, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, exposure.held-out, unseen.unseen-scene, heldfrom.evaluation-only-split, protocol.closed-loop-rollout, metric.success-rate, metric.latency, goal.control-responsiveness, repro.seeds, repro.environment-spec]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Minecraft · encoder of both specialists · frozen DINOv3 ViT-S/16 features with linear region classifiers, OCR and templates"
    source: "§3.1, Appendix D.2"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, adapt.head-only-tuning, role.state-estimator, evalenv.simulation]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Minecraft · GPT-6-Astra playing directly at xhigh and medium effort · same screenshots and keyboard/mouse interface, F3 disabled"
    source: "§4.3, Table 3, Appendix D.2–D.3"
    tags: [methodrole.baseline, family.vlm, modelscope.foundation-model, trainstage.training-free, agent.tool-use, execution.closed-loop, evalenv.simulation, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
  - label: "ZEP requirement ablation · Craftax (GPT-6.1-Sol, three one-hour builds per prompt) and Minecraft diamond (Astra, two 10-hour builds per prompt, 20 worlds × 30 min)"
    source: "§4.4, Table 4, Appendix E.1, Tables 16–17"
    tags: [methodrole.ablation, probe.controlled-ablation, issue.prompt-sensitivity, ablation.compute-matched, scenario.long-horizon, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score, statistics.multiple-seeds]
  - label: "Craftax · encoder-only repairs under palette and render-scale changes · six repairs"
    source: "§4.2, Appendix E.2"
    tags: [methodrole.proposed-method, robust.visual-shift, issue.distribution-shift, probe.controlled-ablation, evalenv.simulation, metric.task-score]
figures:
  - image: /paper/p/2612.40577/images/sctc-compile-and-run.png
    alt:
      en: "A task graph for a stone pickaxe, a development loop from specification through the coding agent to a specialist and trial runs, and a run-time loop from the Minecraft screen through perception, state and policy to keyboard and mouse."
      ko: "stone pickaxe까지의 task graph, 명세에서 coding agent와 specialist를 거쳐 시험 실행으로 이어지는 개발 과정, Minecraft 화면에서 perception, state, policy를 거쳐 키보드와 마우스로 이어지는 실행 과정."
    caption:
      en: "In panel (a) the dashed arrow returns trial results to the coding agent. Panel (b) has no such arrow. The screen passes through E, Z and P to keyboard and mouse with no LLM or VLM call."
      ko: "(a)의 점선 화살표는 시험 실행 결과를 coding agent에게 돌려보낸다. (b)에는 그런 화살표가 없다. 화면이 E, Z, P를 차례로 거쳐 키보드와 마우스 입력이 되며 LLM이나 VLM은 호출하지 않는다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40577v1#page=2
  - image: /paper/p/2612.40577/images/sctc-astra2-revisions.png
    alt:
      en: "Validation return and achievement Score for Astra-2 versions v0 to v9, with the changes to state, encoder and policy listed for each version."
      ko: "Astra-2의 v0부터 v9까지 validation return과 achievement Score, 그리고 버전마다 state, encoder, policy에서 바뀐 내용."
    caption:
      en: "The solid line is mean return on 20 validation worlds and the dashed line is Score. The hollow markers at v3, v4 and v9 were rejected. The labels above the plot show that v8 and v9 changed neither Z nor E."
      ko: "실선은 validation world 20개의 평균 return, 점선은 Score다. 속이 빈 표식인 v3, v4, v9는 채택되지 않았다. 그래프 위의 표기를 보면 v8과 v9에서는 Z와 E가 모두 바뀌지 않았다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40577v1#page=4
  - image: /paper/p/2612.40577/images/sctc-craftax-runtime-return.png
    alt:
      en: "Episode return against episode runtime on a log scale for compiled specialists and direct agents from the Astra, Sol and Luna families."
      ko: "Astra, Sol, Luna 계열의 compiled specialist와 direct agent에 대해 log scale의 episode 실행 시간과 episode return을 나타낸 산점도."
    caption:
      en: "Filled points are frozen specialists and hollow points are agents playing directly, one point per episode. The vertical dashed line marks the one-hour cutoff, where three of the direct Astra episodes sit."
      ko: "채워진 점은 고정된 specialist, 빈 점은 agent의 직접 플레이이며 점 하나가 episode 하나다. 세로 점선은 1시간 제한이고, Astra가 직접 플레이한 episode 가운데 세 개가 이 선 위에 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.40577v1#page=5
  - image: /paper/p/2612.40577/images/sctc-pusht-perturbations.png
    alt:
      en: "PushT current observations and goal images under clean rendering, two noise levels, two blur levels, dimming and a recolored block."
      ko: "PushT의 현재 관측과 goal image를 원본, noise 두 단계, blur 두 단계, 밝기 감소, 물체 색 변경 조건으로 나란히 놓은 그림."
    caption:
      en: "Each perturbation is applied to the current observation (top) and the goal image (bottom). The goal image shows the block at its target pose without the pusher."
      ko: "모든 교란은 위의 현재 관측과 아래의 goal image에 함께 적용된다. goal image에는 pusher 없이 목표 자세의 물체만 보인다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40577v1#page=18
---

## At a Glance

- **Problem.** A coding agent that picks every action itself needs a model call at each step. Playing Craftax this way, GPT-6-Astra averaged 2,732 seconds and an estimated $16.16 per episode.
- **Contribution.** In State-Centric Task Compilation (SCTC), the agent reads a task specification, writes a controller, tests it and freezes it. The frozen program then plays from images with no model calls.
- **Novelty.** The program is divided by information flow. An encoder reads the image, a state module holds everything kept between steps, and the policy reads only that state. This boundary decides which part can be rewritten alone.
- **Evidence.** On five shared Craftax worlds, the best Astra-built program returned 20.16 in 38 seconds per episode, against 19.48 in 2,732 seconds for Astra playing directly. In PushT, rewriting only the encoder raised success under image perturbations from 11.21% to 99.88%.
- **Limitation.** Every test is a game or a 2D pushing simulator. Astra’s other two builds scored below its direct play on those five worlds, and each repair was developed on data from a shift already known.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The input is a task specification. It states the objective, the images the controller will receive, the actions it may send and the time limit. The agent also gets the permitted resources, development and validation tasks and a selection rule. The authors compare the coding agent to a compiler, with one difference. A conventional compiler translates a procedure that someone has already written. Here the agent must also choose the procedure, by writing a program, running it on development tasks and revising it. The result is called a *specialist*. Once a version is selected, its code, weights, assets and the rules for updating and resetting its memory are frozen. During play only its inputs and its memory change. [§2.1](https://arxiv.org/pdf/2612.40577v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.40577v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.40577v1#page=12)

| Environment | What the specialist receives | What it sends | Limit |
| --- | --- | --- | --- |
| Craftax Classic 1.6.1, a 2D survival game with 22 achievements | 144 × 144 RGB frame that includes the status display | One of 17 native actions. The game waits for each action | Death or 10,000 steps |
| PushT and PushObj in gym-pusht 0.1.6 with Pymunk physics | 224 × 224 RGB frame of the scene and a goal image of the object at its target pose | Absolute target position for the pusher at 10 Hz | 300 control steps |
| Minecraft Java Edition 26.3 on a Mac mini M4 | 854 × 508 screenshot of the game window | Keyboard and mouse events. The game keeps running | 300 seconds to craft a stone pickaxe |

In all three, the specialist also keeps its own past actions and whatever memory it has built during the current episode. Rewards, random seeds and the internal state of the game or simulator stay with the evaluator. [Appendix B.1](https://arxiv.org/pdf/2612.40577v1#page=12) · [Appendix C.1](https://arxiv.org/pdf/2612.40577v1#page=17) · [Appendix D](https://arxiv.org/pdf/2612.40577v1#page=20)

### What the frozen program computes at each step

| Part | Reads | Produces | Example given for Minecraft |
| --- | --- | --- | --- |
| Encoder E | Current image and the goal, if there is one | Visual evidence | Locations of trees, contents of visible inventory slots |
| State module Z | Previous state, new evidence, previous action | Task state | Which tree the player chose earlier, whether the inventory estimate is still valid, the stage of the task |
| Policy P | Task state and the goal | Next action | Gather more wood or start crafting |

On the first frame the encoder produces its evidence, an initializer turns that into the first state and the policy acts. At every later step the program computes `e[t] = E(I[t]; g)`, then `z[t] = U_Z(z[t-1], e[t], a[t-1]; g)`, then `a[t] = P(z[t]; g)`. Here `I[t]` is the newest image, `g` is the goal and `U_Z` is the rule that updates the state. A new image is read before every action. Memory is cleared at the start of each episode. [§3.1](https://arxiv.org/pdf/2612.40577v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.40577v1#page=12)

Z is defined by what it does. Any information about the current episode that survives a step and can reach control belongs to Z, wherever the code keeps it. The appendix adds that some of the original prompts grouped the state update with planning and control under P. The three letters therefore name roles in the flow of information and need not match the layout of the source files. The encoder can be built from image processing, template matching, OCR, pretrained DINOv3 features or a small predictor trained for the task. The policy can follow a procedure, search over actions or plan with a learned dynamics model.

The boundary matters when something changes after freezing. Suppose a Minecraft resource pack changes the textures. The part that reads the inventory has to be rewritten. The new reader is compatible only if the values it passes to the state update mean what they meant before, including units, coordinates and the way a missing value is marked. The authors give this example. A reader that reports a slot it cannot read as empty would lead the unchanged update to erase an item the player still holds. In a controller organized by task step, where `find_tree` and `chop_tree` each carry their own detector, the same change can require editing every skill. [§3.2](https://arxiv.org/pdf/2612.40577v1#page=4) · [Appendix E.4](https://arxiv.org/pdf/2612.40577v1#page=24)

### One build, from first version to frozen program

The paper documents one build in full, labelled Astra-2. GPT-6-Astra ran at xhigh reasoning effort through codex-cli. It started from an empty workspace, the installed game and the game’s public rules and artwork. The specification asks for maximum game return from RGB frames and native actions. Return adds 1 for each new achievement and 0.1 times any change in health, which caps it at 22. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5) · [Appendix B.1–B.2](https://arxiv.org/pdf/2612.40577v1#page=12)

Worlds are divided by seed before the build begins. There are 100 for development, fixed in advance as ten batches of five, 20 for validation and 100 for the final test. Only on development worlds may the agent inspect frames, actions and the specialist’s memory. From validation it gets back just the mean return and whether the candidate was accepted. A candidate goes to validation the first time it strictly beats its parent on the current development batch. It replaces the parent only if mean validation return rises. Otherwise the agent restores the parent. Ten submissions are allowed. The appendix prints the construction request as a template with slots for task-specific values. The paper includes neither the full prompts nor the code of the specialists. [Appendix A.1](https://arxiv.org/pdf/2612.40577v1#page=12) · [Appendix B.1](https://arxiv.org/pdf/2612.40577v1#page=13)

1. **v0, a runnable start (validation return 15.05).** The encoder matches sampled tile pixels to the public textures, compensates for lighting and reads the digits on the status display. The state holds position relative to the start, terrain, visited cells and interaction flags. The policy follows shortest paths and a fixed order of crafting priorities.
2. **v1 and v2, what one frame cannot show (17.05, then 18.45).** The player was drinking repeatedly. v1 combines the previous action with visible water to infer whether a drink succeeded, even when the thirst indicator is already full. v2 remembers water and minerals that have scrolled off screen and places the furnace beside a usable crafting table.
3. **v3 and v4, rejected.** Both passed the development comparison. v4 passed on a gain of 1.49 × 10⁻⁹ that rounds to a tie at 17.50. On validation v3 returned 18.25 and v4 returned 17.80, both below the 18.45 of v2, so each time the agent restored v2. Their achievement Scores were 78.83 and 78.24, higher than the 73.35 of v2. Score is a shifted geometric mean of the success rates of all 22 achievements, a different quantity from the return that the rule selects on.
4. **v5 and v6, perception and memory fixed together (19.05, then 19.35).** v5 restarts from v2. Its encoder detects arrow sprites and masks them so that they are no longer read as terrain. The state keeps a grid of projectiles, and the policy predicts the next cell an arrow will occupy and dodges. v6 repairs a memory fault. At night the image alignment shifted the remembered map, so a crafting table appeared as water and a crop record became invalid after 85 steps. The agent dropped whole-window registration and inferred displacement from neighboring cells, collision evidence and the action taken.
5. **v7 and v8, new behavior on existing memory (19.70, then 19.85).** After deaths during sleep, v7 adds shelter coordinates, a phase, timestamps and timeouts to the state. The policy digs a dead end, seals the entrance, rests and reopens it. Combat or an incoming arrow can interrupt the routine. v8 changes the policy alone. With stone and a wooden pickaxe in the inventory, the planner admits water crossings at a cost of four and the controller runs a place, mine and cross sequence. The map, inventory and encoder are reused unchanged.
6. **v9, rejected, and the freeze.** v9 returned 19.70, below v8, and was discarded. v8 was frozen and run once on the 100 test worlds, where it averaged 19.45 ± 1.92 with a Score of 91.03. The build took 1.58 hours and $31.06 in API charges. [Table 6](https://arxiv.org/pdf/2612.40577v1#page=13) · [Appendix B.2](https://arxiv.org/pdf/2612.40577v1#page=13) · [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5)

{% assign revisions = page.figures[1] %}{% include paper-figure.html figure=revisions lang="en" %}

Each row of this history is a complete revision. Several versions changed two or three parts at once. The record therefore shows which bundle of changes helped and cannot isolate the effect of one part. [Appendix B.2](https://arxiv.org/pdf/2612.40577v1#page=14)

The rule accepts on a single mean over 20 worlds. The last accepted step, from v7 to v8, is a gain of 0.15. That is three points of return summed over the 20 worlds (my calculation), while the standard deviation across those worlds is about 1.3. For comparison, [BennuFork’s graft gate](/paper/p/2612.07080/) runs parent and candidate three times on each reserved layout and rejects a change if any layout loses two successes. By that standard the order of v7, v8 and v9 is not settled (my reading). The 100 test worlds were run for v8 only. [Table 6](https://arxiv.org/pdf/2612.40577v1#page=13)

## Evidence

Every result below comes from a game or a simulator. No physical robot is involved.

### Craftax: one procedure, three agents

GPT-5.6-Luna, GPT-5.6-Sol and GPT-6-Astra each built three specialists from scratch with the same prompt and schedule. Each build selected a version on the 20 validation worlds and was scored once on 100 test worlds. The reinforcement-learning baselines used the same reward and seed splits. Each is a single PPO training run on H800 GPUs. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5)

| Craftax, 100 test worlds | Mean return (max 22) | Score (0–100) | Cost to obtain |
| --- | ---: | ---: | --- |
| Luna, three builds | 6.05–9.49 | 7.02–15.75 | 1.14–1.66 h, $0.74–1.24 |
| Sol, three builds | 9.65–11.53 | 18.25–24.78 | 1.17–1.91 h, $6.43–14.20 |
| Astra, three builds | 17.03–19.45 | 68.42–91.03 | 0.87–1.58 h, $18.93–31.06 |
| PPO, CNN on one frame | 16.08 | 55.21 | about 48 GPU-hours |
| PPO, CNN + GRU | 16.86 | 63.60 | about 80 GPU-hours |
| PPO on Qwen3-VL-8B with LoRA, one frame | 10.08 | 17.30 | about 144 GPU-hours |

All three Astra builds beat every PPO run, including the ones given memory. Adding a GRU lifted the CNN only from 16.08 to 16.86, short of the weakest Astra build at 17.03. All six Luna and Sol builds fell below the single-frame CNN. The procedure, prompt and seed splits were the same for the nine builds, so what the table mainly exposes is the agent that did the building. The authors draw the same conclusion: the choice of coding agent matters for the quality of the specialist. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5)

### Five worlds with and without the agent in the loop

All nine specialists were run once on test worlds 3000–3004. Each agent also played those five worlds directly at xhigh effort, choosing one native action per image. For the headline comparison the authors take, for each agent, the build with the highest validation return. Timing runs from the first frame to termination or a one-hour cutoff and includes model calls and environment steps. Craftax advances only when an action arrives, so a slow decision costs no game time. Specialist start-up, 6 to 13 seconds, is timed separately. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=6) · [Appendix B.4](https://arxiv.org/pdf/2612.40577v1#page=16)

| Five shared Craftax worlds, one run each | Mean return | Mean episode time | API cost of five episodes |
| --- | ---: | ---: | ---: |
| Astra playing directly | 19.48 | 2,732 s | $80.80 |
| Astra-2, frozen | 20.16 | 38 s | $0 |
| Astra-1 and Astra-3, frozen | 17.30, 16.90 | 28 s, 35 s | $0 |
| Sol playing directly | 15.14 | 1,915 s | $33.91 |
| Sol-2, frozen | 12.10 | 33 s | $0 |
| Luna playing directly | 8.50 | 1,218 s | $0.98 |
| Luna-1, frozen | 8.30 | 33 s | $0 |

{% assign runtime = page.figures[2] %}{% include paper-figure.html figure=runtime lang="en" %}

Astra-2 matched the agent that built it in episodes about 70 times shorter. This comparison takes the best of three builds by validation. Astra’s other two builds returned 17.30 and 16.90 on these five worlds, below direct play, and Sol lost about three points even with its best build (12.10 against 15.14). Three of the five direct Astra episodes were cut off at the hour, and two Astra-2 episodes ended early with all 22 achievements. Both figures are therefore shaped by stopping rules. With five worlds run once each, the standard deviations (0.90 for direct play, 1.61 for Astra-2) are larger than the gap of 0.68 between the two means (my calculation). [Table 9](https://arxiv.org/pdf/2612.40577v1#page=16) · [Fig. 4](https://arxiv.org/pdf/2612.40577v1#page=5)

Direct play by Astra cost an estimated $16.16 per episode. Building Astra-2 cost $31.06, and all three Astra builds cost $73.85. Two directly played episodes therefore pay for Astra-2, and five pay for all three builds. This break-even counts API charges only. In [a study that changed only the simulation clock](/paper/p/2612.06920/), a model steered a simulated humanoid on a bicycle. It finished five of nine first attempts with time frozen and none of nine in real time. Craftax corresponds to the frozen clock. The running clock is tested in Minecraft below. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=6)

### PushT: what an encoder-only repair shows

{% assign perturb = page.figures[3] %}{% include paper-figure.html figure=perturb lang="en" %}

In PushT the specialist pushes and rotates a T-shaped block until it covers at least 95% of the target area within 300 control steps. Astra built the starting specialist on clean images, without expert demonstrations or pretrained vision models. Its encoder finds the object with segmentation, connected components and contour fitting. Its controller predicts the effect of an action with a dynamics model that the agent fitted to frames and actions collected during development. The program succeeded on 299 of 300 clean test seeds. [§4.2](https://arxiv.org/pdf/2612.40577v1#page=6) · [Appendix C.1–C.2](https://arxiv.org/pdf/2612.40577v1#page=17)

The authors applied the same perturbation to the current image and the goal image and compared three arms. Frozen runs the starting program unchanged. In E-only the agent may rewrite the encoder and its assets, while the state module, controller, dynamics weights and configuration stay frozen. In Full it may edit anything. Within a perturbation family the two repair arms start from the same program and receive the same development tasks, synchronized image and action data, feedback and validation opportunities. The original encoder may supply pseudo-labels for calibration.

| PushT, successes out of 300 test seeds | Frozen | E-only | Full |
| --- | ---: | ---: | ---: |
| Noise σ = 20 | 1 | 300 | 300 |
| Noise σ = 30 | 0 | 300 | 300 |
| Blur σ = 1.5 | 262 | 300 | 300 |
| Blur σ = 3 | 6 | 299 | 300 |
| Brightness × 0.25 | 0 | 299 | 299 |
| Object recolored | 0 | 300 | 300 |
| Mean of these four families | 11.21% | 99.88% | 99.92% |
| Mean of all eleven conditions, five families | 52.51% | 99.87% | 99.84% |

What is held fixed here is the starting program, the data and the feedback. What varies is how much of the program the agent may touch. The result shows that for appearance-only shifts the original state update, policy and learned dynamics can be kept, because a rewritten encoder alone recovers nearly every episode. It does not show that unrestricted editing is harmful. Full did just as well, and the appendix lists what Full actually changed. For blur and object color it edited only the encoder, for brightness the encoder and fixed visual parameters, and for noise the encoder and control settings. Even without a restriction, the agent mostly stayed near the encoder. [Table 2(a)](https://arxiv.org/pdf/2612.40577v1#page=6) · [Tables 10–11](https://arxiv.org/pdf/2612.40577v1#page=18)

Two limits come from the protocol. Each repair was developed on data from the perturbation it had to fix. It is a fix made after the change is known, and the paper describes no check by which the frozen program would notice a change on its own. The tables also give no clean-image result for either repaired program, so they cannot say whether a repaired encoder still works on unperturbed images.

The measured advantage of the narrower scope is cost. In a separate study with GPT-6.1-Sol, each scope was repeated three times and each repair was tested on 100 held-out seeds. Under noise σ = 30 both scopes reached 100%. E-only took 412 seconds and $0.24 on average, and Full took 660 seconds and $0.38. When the block was made 20 times heavier, a change in dynamics with rendering untouched, rewriting only the policy raised success from 46% to 88.7%, against 90.3% for Full. In Craftax, all six encoder-only repairs for a palette change and a render-scale change reached the recovery target. Across PushT and Craftax a repair cost between $0.10 and $0.85, and none took more than 30 minutes. [SCALPEL](/paper/p/2612.23648/) also narrows a repair, but by action. It confines the edit to one step of a robot program and tests the state handed to the next step. SCTC draws its line along the flow of information, so one edit to the encoder reaches every step that reads the state. The paper does not cite SCALPEL, and this comparison is mine. [Appendix E.2](https://arxiv.org/pdf/2612.40577v1#page=23) · [Table 18](https://arxiv.org/pdf/2612.40577v1#page=23)

### PushObj: one sentence in the specification

PushObj tests reuse with no rewriting at all. The shape of the object changes, the target pose stays the same, and the frozen program is given nothing new except the images. Astra built specialists on the T alone or on four shapes (T, L, Z and +), with or without one added sentence in the specification: “At deployment, the specialist should handle object geometries unseen during development.” The values below are mean success on four shapes never seen in development, S, V, C and A, at 300 seeds per shape. [§4.2](https://arxiv.org/pdf/2612.40577v1#page=6) · [Appendix C.3](https://arxiv.org/pdf/2612.40577v1#page=19)

| PushObj, mean success on S, V, C and A | Build chosen by validation | Mean ± SD of three builds |
| --- | ---: | ---: |
| T only, standard specification | 0.00% | 0.08 ± 0.08% |
| T only, sentence added | 68.67% | 57.33 ± 11.09% |
| Four shapes, standard specification | 80.50% | 79.11 ± 10.07% |
| Four shapes, sentence added | 78.58% | 73.94 ± 14.52% |

With one development shape, the sentence raised held-out success from 0.00% to 68.67% for the selected build and from 0.08% to 57.33% on average over three builds. With four shapes it added nothing on average. Variation between builds is large. Among the three four-shape builds with the sentence, success on the letter C was 5.33%, 57.33% and 95.00%. The same specification can produce quite different programs. [Table 2(b)](https://arxiv.org/pdf/2612.40577v1#page=6) · [Tables 12–13](https://arxiv.org/pdf/2612.40577v1#page=19)

### Minecraft: five minutes while the game keeps running

Minecraft does not wait for the player. Each player has 300 seconds per world to craft a stone pickaxe, and the 30 test worlds are disjoint from the 25 development seeds. Both specialists read screenshots with frozen DINOv3 ViT-S/16 features and linear classifiers, combined with OCR, digit templates and pixel rules. To craft, the program opens the inventory, finds the occupied slots, hovers over each to read its tooltip with Tesseract OCR, reads the counts, allocates the ingredients, clicks and scans again. A higher item count confirms the craft. After up to three failed checks it replans. [§4.3](https://arxiv.org/pdf/2612.40577v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.40577v1#page=20)

| Minecraft, 30 held-out worlds, 300 s | Crafting table | Wooden pickaxe | Stone pickaxe | Seconds per gesture |
| --- | ---: | ---: | ---: | ---: |
| SCTC specialist, plain screenshots | 66.7% | 66.7% | 30.0% | 0.382 |
| Astra playing directly, xhigh | 66.7% | 36.7% | 13.3% | 4.368 |
| Astra playing directly, medium | 96.7% | 70.0% | 30.0% | 3.655 |
| SCTC specialist reading the F3 debug overlay | 83.3% | 70.0% | 60.0% | 0.374 |

On plain screenshots the specialist tied Astra at medium effort on the final goal, 30.0% each, and beat Astra at xhigh (13.3%), which took 4.4 seconds per gesture. At the first milestone, the crafting table, Astra at medium was ahead, 96.7% against 66.7%. The 60.0% result comes from reading the F3 overlay, which prints the player’s pose and the targeted block on screen. Astra played with F3 disabled, so that row is not a like-for-like comparison. Each direct-play session also kept its interaction history, with 24 and 6 episodes per session at xhigh and 30 at medium. Nine of the 30 episodes of the plain-screenshot specialist ended in a program exception. Its slot coordinates, templates and OCR are tied to one GUI scale, resource pack and language. [Table 3](https://arxiv.org/pdf/2612.40577v1#page=7) · [Appendix D.2–D.3](https://arxiv.org/pdf/2612.40577v1#page=20)

### Does requiring the three-part layout help the first build?

Finally the authors ask whether requiring the three-part layout affects the first build, apart from later repairs. One prompt requires the E, Z and P layout with documented interfaces. The other leaves the design to the agent. Model, effort, budget and evaluation are the same within each task. In Craftax, GPT-6.1-Sol had one hour per build and made three builds per prompt. Mean return was 20.03 with the requirement and 19.75 without it. In a Minecraft task of obtaining a diamond within 30 minutes, Astra built two specialists per prompt with ten hours each, and all four played the same 20 worlds. Mean reward was 337.25 and 440.10 with the requirement, against 250.70 and 255.30 without it. A diamond was obtained in 4 of 40 episodes against 1 of 40. So the requirement cost nothing in Craftax and came with higher reward in the longer Minecraft task, on two builds per prompt. The two builds that shared the requirement also differed from each other. One made a wooden pickaxe in 19 of 20 worlds and never obtained a diamond. The other made it in 11 of 20 and obtained a diamond in four. [§4.4](https://arxiv.org/pdf/2612.40577v1#page=7) · [Tables 16–17](https://arxiv.org/pdf/2612.40577v1#page=22)

## Further Analysis

SCTC targets the cost of keeping a general agent inside a control loop. The design worth taking from it is to decide where memory lives before any code is written. Once every variable that outlasts a step sits in one state module, a change in appearance becomes a single edit to the encoder, which cost less than a dollar in these tests. The control code keeps its tested behavior.

**Limitation (authors).** A new objective may need information that the state does not hold, and then the state and the policy must change together. The experiments cover games and simulated manipulation, and comparisons within one agent rest on two or three builds per condition. A frozen specialist can also repeat the same error in every deployment. [§6](https://arxiv.org/pdf/2612.40577v1#page=8) · [Impact Statement](https://arxiv.org/pdf/2612.40577v1#page=9)

**Limitation (my reading).** How well the procedure works depends heavily on the model that runs it. Under one procedure, the six Luna and Sol builds fell below a single-frame CNN. In the ablation a different model, GPT-6.1-Sol, reached 18.61–20.62 in one hour with or without the three-part requirement. The evidence for the state interface itself is the repair study, and there the unrestricted agent mostly edited only the encoder as well. [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5) · [Table 16](https://arxiv.org/pdf/2612.40577v1#page=22) · [Table 11](https://arxiv.org/pdf/2612.40577v1#page=18)

**Proposed check.** Run each repaired PushT program on the clean seeds and on the perturbation families it was not repaired for, next to the frozen original. If an encoder repaired for noise loses clean or blurred episodes, each deployment condition needs its own program and a way to choose among them at run time, which the paper does not describe.

### Related Papers

- [How PyRUA-Dex compares frozen task programs with an online agent under the same control-step budget](/paper/p/2611.33144/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** coding agent가 action을 매번 직접 고르면 step마다 모델을 호출해야 한다. GPT-6-Astra가 이 방식으로 Craftax를 플레이하자 episode 하나에 평균 2,732초, 추정 16.16달러가 들었다.
- **기여.** State-Centric Task Compilation(SCTC)에서 agent는 과제 명세를 읽고 controller를 작성해 시험한 뒤 고정한다. 고정된 프로그램은 모델을 호출하지 않고 영상만 보고 플레이한다.
- **Novelty.** 프로그램을 정보의 흐름에 따라 나눈다. encoder는 영상을 읽고, state module은 step 사이에 유지하는 정보를 모두 맡고, policy는 그 state만 읽는다. 이 경계가 어느 부분만 따로 다시 쓸 수 있는지를 정한다.
- **검증.** 같은 Craftax world 다섯 개에서 Astra가 만든 가장 좋은 프로그램은 episode당 38초에 return 20.16을 얻었고, Astra가 직접 플레이하면 2,732초에 19.48이었다. PushT에서는 encoder만 다시 써서 영상 교란 아래의 success rate를 11.21%에서 99.88%로 올렸다.
- **한계.** 실험은 모두 게임이나 2D pushing 시뮬레이터에서 했다. Astra의 나머지 두 build는 그 다섯 world에서 직접 플레이보다 낮았고, repair는 매번 이미 알려진 변화의 자료로 개발했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

입력은 과제 명세(task specification)다. 명세에는 목표, controller가 받을 영상, 보낼 수 있는 action, 시간 제한이 적혀 있다. agent는 쓸 수 있는 자원, development와 validation 과제, 버전을 고르는 규칙도 함께 받는다. 저자들은 coding agent를 compiler에 비유하면서 한 가지 차이를 짚는다. 보통의 compiler는 누군가 이미 작성한 절차를 번역한다. 여기서는 agent가 프로그램을 작성하고 development 과제에서 실행해 보며 고치는 과정에서 절차 자체도 골라야 한다. 그렇게 나온 결과물을 *specialist*라고 부른다. 한 버전을 선택하면 코드, weight, asset, 그리고 memory를 갱신하고 초기화하는 규칙까지 고정한다. 실행 중에 바뀌는 것은 입력과 memory뿐이다. [§2.1](https://arxiv.org/pdf/2612.40577v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.40577v1#page=3) · [부록 A](https://arxiv.org/pdf/2612.40577v1#page=12)

| 환경 | specialist가 받는 입력 | 보내는 출력 | 제한 |
| --- | --- | --- | --- |
| Craftax Classic 1.6.1, achievement 22개가 있는 2D 생존 게임 | 상태 표시줄을 포함한 144 × 144 RGB frame | native action 17개 중 하나. 게임은 action이 올 때까지 기다린다 | 사망 또는 10,000 step |
| gym-pusht 0.1.6(Pymunk 물리 엔진)의 PushT와 PushObj | 장면을 담은 224 × 224 RGB frame과 목표 자세의 물체를 그린 goal image | pusher의 절대 목표 위치, 10 Hz | control step 300회 |
| Mac mini M4에서 실행한 Minecraft Java Edition 26.3 | 게임 창을 찍은 854 × 508 스크린샷 | 키보드와 마우스 입력. 게임은 멈추지 않는다 | stone pickaxe를 만들 때까지 300초 |

세 환경 모두에서 specialist는 자신이 보낸 이전 action과 현재 episode 동안 쌓은 memory도 함께 쓴다. reward, random seed, 게임이나 시뮬레이터의 내부 state는 evaluator만 본다. [부록 B.1](https://arxiv.org/pdf/2612.40577v1#page=12) · [부록 C.1](https://arxiv.org/pdf/2612.40577v1#page=17) · [부록 D](https://arxiv.org/pdf/2612.40577v1#page=20)

### 고정된 프로그램이 매 step 계산하는 것

| 구성 요소 | 읽는 것 | 내놓는 것 | Minecraft에서의 예 |
| --- | --- | --- | --- |
| Encoder E | 현재 영상과, 있다면 goal | visual evidence | 나무의 위치, 화면에 보이는 inventory 칸의 내용 |
| State module Z | 이전 state, 새 evidence, 이전 action | task state | 앞서 고른 나무가 어느 것인지, inventory 추정값이 아직 유효한지, 과제가 어느 단계인지 |
| Policy P | task state와 goal | 다음 action | 나무를 더 모을지, 제작을 시작할지 |

첫 frame에서 encoder가 evidence를 만들면 initializer가 이를 첫 state로 바꾸고 policy가 action을 낸다. 그다음부터는 매 step `e[t] = E(I[t]; g)`, `z[t] = U_Z(z[t-1], e[t], a[t-1]; g)`, `a[t] = P(z[t]; g)`를 순서대로 계산한다. `I[t]`는 가장 최근 영상, `g`는 goal, `U_Z`는 state를 갱신하는 규칙이다. action을 낼 때마다 새 영상을 먼저 읽는다. memory는 episode를 시작할 때마다 비운다. [§3.1](https://arxiv.org/pdf/2612.40577v1#page=3) · [부록 A](https://arxiv.org/pdf/2612.40577v1#page=12)

Z는 맡은 기능으로 정의된다. 현재 episode에 관한 정보 가운데 step을 넘어 유지되고 제어에 쓰일 수 있는 것은 코드의 어디에 있든 모두 Z에 속한다. 부록에 따르면 원래 prompt 가운데 일부는 state update를 계획·제어와 함께 P로 묶었다. 따라서 세 글자는 정보 흐름에서 맡는 역할을 가리키며, 소스 파일의 구성과 일치할 필요는 없다. encoder는 영상 처리, template matching, OCR, 사전 학습된 DINOv3 feature, 과제에 맞춰 학습한 작은 predictor로 만들 수 있다. policy는 정해진 절차를 따르거나, action을 탐색하거나, 학습한 dynamics model로 계획할 수 있다.

이 경계는 프로그램을 고정한 뒤에 무언가 바뀔 때 의미가 생긴다. Minecraft의 resource pack이 바뀌어 texture가 달라졌다고 하자. inventory를 읽는 부분은 다시 써야 한다. 새 reader가 state update에 넘기는 값의 의미가 이전과 같아야 호환된다. 단위와 좌표, 값을 읽지 못했을 때의 표기 방식까지 같아야 한다. 저자들이 든 예는 이렇다. 읽지 못한 칸을 빈 칸으로 보고하는 reader를 쓰면, 그대로 둔 update가 플레이어가 아직 들고 있는 item을 지워 버릴 수 있다. `find_tree`, `chop_tree`처럼 과제 단계별로 나누고 단계마다 detector를 따로 둔 controller에서는 같은 변화에 skill을 하나씩 모두 고쳐야 할 수 있다. [§3.2](https://arxiv.org/pdf/2612.40577v1#page=4) · [부록 E.4](https://arxiv.org/pdf/2612.40577v1#page=24)

### build 하나를 첫 버전부터 고정까지 따라가기

논문은 Astra-2라는 build 하나의 이력을 전부 기록했다. GPT-6-Astra를 reasoning effort xhigh로 두고 codex-cli에서 실행했다. 시작할 때 가진 것은 빈 workspace와 설치된 게임, 공개된 게임 규칙과 artwork다. 명세는 RGB frame과 native action으로 게임 return을 최대화하라고 요구한다. return은 새 achievement마다 1을 더하고 health 변화량에 0.1을 곱해 더한 값이어서 최댓값이 22다. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5) · [부록 B.1–B.2](https://arxiv.org/pdf/2612.40577v1#page=12)

world는 build를 시작하기 전에 seed로 나눈다. development 100개는 다섯 개씩 열 묶음으로 미리 정해 두고, validation 20개와 최종 test 100개를 따로 둔다. agent가 frame, action, specialist의 memory를 들여다볼 수 있는 곳은 development world뿐이다. validation에서는 평균 return과 채택 여부만 돌려받는다. 후보가 현재 development 묶음에서 parent보다 조금이라도 높게 나오면 그때 validation에 한 번 제출한다. validation 평균 return이 올라야 parent를 대체한다. 그렇지 않으면 agent는 parent로 되돌아간다. 제출은 열 번까지 할 수 있다. 부록에는 build를 요청한 prompt가 과제별 값을 넣을 자리를 비워 둔 template 형태로 실려 있다. 실제 prompt 전문과 specialist의 코드는 논문에 포함되지 않았다. [부록 A.1](https://arxiv.org/pdf/2612.40577v1#page=12) · [부록 B.1](https://arxiv.org/pdf/2612.40577v1#page=13)

1. **v0, 일단 돌아가는 첫 버전(validation return 15.05).** encoder는 tile에서 뽑은 pixel을 공개 texture와 맞춰 보고, 조명 변화를 보정하고, 상태 표시줄의 숫자를 읽는다. state에는 출발점 기준의 상대 위치, 지형, 방문한 칸, 상호작용 여부를 둔다. policy는 최단 경로를 따라가고 정해 둔 우선순위대로 제작한다.
2. **v1과 v2, frame 한 장에는 없는 정보(17.05, 이어서 18.45).** 플레이어가 물을 반복해서 마셨다. v1은 이전 action과 화면에 보이는 물을 함께 써서, 갈증 표시가 이미 가득 차 있을 때에도 마시기에 성공했는지 추론한다. v2는 화면 밖으로 나간 물과 광물의 위치를 기억하고, furnace를 쓸 수 있는 crafting table 옆에 놓는다.
3. **v3와 v4, 채택되지 않음.** 둘 다 development 비교는 통과했다. v4는 반올림하면 17.50으로 같아지는 1.49 × 10⁻⁹의 차이로 통과했다. validation에서 v3는 18.25, v4는 17.80으로 v2의 18.45보다 낮았고, agent는 두 번 모두 v2로 되돌아갔다. 두 버전의 achievement Score는 78.83과 78.24로 v2의 73.35보다 높았다. Score는 achievement 22개 각각의 성공률에 대한 shifted geometric mean으로, 채택 규칙이 보는 return과는 다른 양이다.
4. **v5와 v6, perception과 memory를 함께 고침(19.05, 이어서 19.35).** v5는 v2에서 다시 출발한다. encoder가 화살 sprite를 찾아 가려서 더는 지형으로 읽지 않게 한다. state에는 projectile의 위치를 담은 grid를 두고, policy는 화살이 다음에 놓일 칸을 예측해 피한다. v6는 memory의 오류를 고친다. 밤에는 영상 정렬이 어긋나 기억해 둔 지도가 밀렸고, 그 결과 crafting table이 물로 보이고 작물 기록이 85 step 뒤에 무효가 됐다. agent는 화면 전체를 정합하는 방식을 버리고 인접한 칸, 충돌 여부, 실행한 action으로부터 이동량을 추정하게 했다.
5. **v7과 v8, 기존 memory 위에 더한 새 행동(19.70, 이어서 19.85).** 잠자는 동안 죽는 일이 생기자 v7은 state에 shelter의 좌표, 진행 단계, 시각 기록, timeout을 더했다. policy는 막다른 굴을 파고, 입구를 막고, 쉬고, 다시 연다. 전투나 날아오는 화살이 있으면 이 절차를 중단할 수 있다. v8은 policy만 바꾼다. inventory에 stone과 wooden pickaxe가 있으면 planner가 물을 건너는 경로를 비용 4로 허용하고, controller는 놓기, 캐기, 건너기를 차례로 실행한다. 지도와 inventory, encoder는 바꾸지 않고 다시 쓴다.
6. **v9 기각, 그리고 고정.** v9는 19.70으로 v8보다 낮아 버려졌다. v8을 고정해 test world 100개에서 한 번 실행한 결과는 평균 return 19.45 ± 1.92, Score 91.03이다. 이 build에는 1.58시간과 API 비용 31.06달러가 들었다. [Table 6](https://arxiv.org/pdf/2612.40577v1#page=13) · [부록 B.2](https://arxiv.org/pdf/2612.40577v1#page=13) · [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5)

{% assign revisions = page.figures[1] %}{% include paper-figure.html figure=revisions lang="ko" %}

이 이력의 한 줄은 수정 한 묶음 전체다. 여러 버전이 두세 구성 요소를 한꺼번에 바꿨다. 그래서 어떤 묶음이 도움이 됐는지는 알 수 있어도 구성 요소 하나의 효과를 따로 떼어 낼 수는 없다. [부록 B.2](https://arxiv.org/pdf/2612.40577v1#page=14)

채택 규칙은 world 20개의 평균 하나만 본다. 마지막으로 채택된 변화인 v7에서 v8로의 증가는 0.15다. world 20개를 합치면 return 3점에 해당하고(필자의 계산), world 사이의 표준편차는 약 1.3이다. 비교해 보면 [BennuFork의 graft gate](/paper/p/2612.07080/)는 따로 떼어 둔 reserved layout마다 parent와 후보를 세 번씩 실행하고, 성공이 두 번 줄어든 layout이 하나라도 있으면 변경을 기각한다. 그 기준으로 보면 v7, v8, v9의 순서는 확정됐다고 하기 어렵다(필자의 판단). test world 100개는 v8로만 실행했다. [Table 6](https://arxiv.org/pdf/2612.40577v1#page=13)

## 검증 결과

아래 결과는 모두 게임이나 시뮬레이터에서 얻었다. 실물 로봇은 쓰지 않았다.

### Craftax: 같은 절차, 세 가지 agent

GPT-5.6-Luna, GPT-5.6-Sol, GPT-6-Astra가 각각 같은 prompt와 일정으로 specialist를 처음부터 세 번씩 만들었다. build마다 validation world 20개로 버전을 고르고 test world 100개에서 한 번 평가했다. 강화학습 baseline은 같은 reward와 seed 분할을 썼다. 각각 H800 GPU에서 PPO를 한 번 학습한 결과다. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5)

| Craftax, test world 100개 | 평균 return(최대 22) | Score(0–100) | 만드는 데 든 자원 |
| --- | ---: | ---: | --- |
| Luna, build 3개 | 6.05–9.49 | 7.02–15.75 | 1.14–1.66시간, 0.74–1.24달러 |
| Sol, build 3개 | 9.65–11.53 | 18.25–24.78 | 1.17–1.91시간, 6.43–14.20달러 |
| Astra, build 3개 | 17.03–19.45 | 68.42–91.03 | 0.87–1.58시간, 18.93–31.06달러 |
| PPO, frame 한 장을 보는 CNN | 16.08 | 55.21 | 약 48 GPU-hour |
| PPO, CNN + GRU | 16.86 | 63.60 | 약 80 GPU-hour |
| PPO, LoRA를 붙인 Qwen3-VL-8B, frame 한 장 | 10.08 | 17.30 | 약 144 GPU-hour |

Astra의 build 세 개는 memory를 더한 것까지 포함해 모든 PPO 결과보다 높았다. GRU를 더해도 CNN은 16.08에서 16.86으로 오르는 데 그쳐, Astra의 가장 낮은 build인 17.03에 못 미쳤다. Luna와 Sol의 build 여섯 개는 모두 frame 한 장만 보는 CNN보다 낮았다. 아홉 build의 절차와 prompt, seed 분할이 같았으므로 이 표가 주로 드러내는 것은 build를 수행한 agent의 차이다. 저자들의 결론도 같다. 어떤 coding agent를 쓰느냐가 specialist의 품질에 중요하다는 것이다. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=5)

### 같은 world 다섯 개: agent가 직접 할 때와 고정 프로그램이 할 때

specialist 아홉 개를 모두 test world 3000–3004에서 한 번씩 실행했다. 세 agent도 xhigh로 같은 다섯 world를 직접 플레이했고, 이때 영상 하나에 native action 하나를 골랐다. 핵심 비교에서 저자들은 agent마다 validation return이 가장 높은 build를 쓴다. 시간은 첫 frame부터 종료 또는 1시간 제한까지 재며, 모델 호출과 환경 step에 걸린 시간을 포함한다. Craftax는 action이 도착해야 다음으로 진행하므로 결정이 느려도 게임 안의 시간은 잃지 않는다. specialist를 처음 띄우는 데 걸리는 6–13초는 따로 쟀다. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=6) · [부록 B.4](https://arxiv.org/pdf/2612.40577v1#page=16)

| 같은 Craftax world 5개, 각 1회 | 평균 return | episode당 평균 시간 | episode 5개의 API 비용 |
| --- | ---: | ---: | ---: |
| Astra 직접 플레이 | 19.48 | 2,732초 | 80.80달러 |
| Astra-2, 고정 | 20.16 | 38초 | 0달러 |
| Astra-1과 Astra-3, 고정 | 17.30, 16.90 | 28초, 35초 | 0달러 |
| Sol 직접 플레이 | 15.14 | 1,915초 | 33.91달러 |
| Sol-2, 고정 | 12.10 | 33초 | 0달러 |
| Luna 직접 플레이 | 8.50 | 1,218초 | 0.98달러 |
| Luna-1, 고정 | 8.30 | 33초 | 0달러 |

{% assign runtime = page.figures[2] %}{% include paper-figure.html figure=runtime lang="ko" %}

Astra-2는 자신을 만든 agent와 비슷한 return을 약 70배 짧은 episode 시간에 얻었다. 이 비교는 세 build 가운데 validation이 가장 좋았던 하나를 고른 것이다. Astra의 나머지 두 build는 이 다섯 world에서 17.30과 16.90으로 직접 플레이보다 낮았고, Sol은 가장 좋은 build로도 약 3점을 잃었다(12.10 대 15.14). Astra가 직접 플레이한 episode 다섯 개 중 세 개는 1시간 제한에 걸려 끊겼고, Astra-2의 episode 두 개는 achievement 22개를 모두 달성해 일찍 끝났다. 그래서 양쪽 수치 모두 종료 규칙의 영향을 받았다. world 다섯 개를 한 번씩만 실행했기 때문에 표준편차(직접 플레이 0.90, Astra-2 1.61)가 두 평균의 차이인 0.68(필자의 계산)보다 크다. [Table 9](https://arxiv.org/pdf/2612.40577v1#page=16) · [Fig. 4](https://arxiv.org/pdf/2612.40577v1#page=5)

Astra의 직접 플레이 비용은 episode당 16.16달러로 추정된다. Astra-2를 만드는 데는 31.06달러, Astra의 build 세 개 전체에는 73.85달러가 들었다. 따라서 직접 플레이 두 번의 비용이면 Astra-2를, 다섯 번의 비용이면 세 build 전부를 만들 수 있다. 이 손익 계산은 API 요금만 센 것이다. [simulation clock만 바꿔 본 연구](/paper/p/2612.06920/)에서는 모델이 자전거를 탄 시뮬레이션 humanoid를 직접 조종했다. 시간을 멈춰 준 조건에서는 첫 시도 9회 중 5회를 완주했고 real time에서는 9회 모두 완주하지 못했다. Craftax는 시간이 멈춰 있는 쪽에 해당한다. 시간이 흐르는 경우는 아래 Minecraft 실험에서 다룬다. [§4.1](https://arxiv.org/pdf/2612.40577v1#page=6)

### PushT: encoder만 고친 repair가 보여 주는 것

{% assign perturb = page.figures[3] %}{% include paper-figure.html figure=perturb lang="ko" %}

PushT에서 specialist는 T자 block을 밀고 돌려 control step 300회 안에 target 영역의 95% 이상을 덮어야 한다. 출발점이 되는 specialist는 Astra가 교란이 없는 원본(clean) 영상에서 만들었고, expert demonstration이나 사전 학습된 vision model은 쓰지 않았다. encoder는 segmentation, connected component, contour fitting으로 물체를 찾는다. controller는 agent가 development 중에 모은 frame과 action에 맞춘 dynamics model로 action의 결과를 예측한다. 이 프로그램은 원본 영상의 test seed 300개 중 299개에서 성공했다. [§4.2](https://arxiv.org/pdf/2612.40577v1#page=6) · [부록 C.1–C.2](https://arxiv.org/pdf/2612.40577v1#page=17)

저자들은 현재 영상과 goal image에 같은 교란(perturbation)을 가하고 세 조건을 비교했다. Frozen은 출발 프로그램을 그대로 실행한다. E-only에서는 agent가 encoder와 그 asset만 다시 쓸 수 있고 state module, controller, dynamics weight, 설정은 고정된다. Full에서는 무엇이든 고칠 수 있다. 같은 교란 계열 안에서 두 repair 조건은 같은 프로그램에서 출발하고 development 과제, 동기화된 영상·action 자료, feedback, validation 기회를 똑같이 받는다. 보정에는 원래 encoder가 만든 pseudo-label을 쓸 수 있다.

| PushT, test seed 300개 중 성공 수 | Frozen | E-only | Full |
| --- | ---: | ---: | ---: |
| Noise σ = 20 | 1 | 300 | 300 |
| Noise σ = 30 | 0 | 300 | 300 |
| Blur σ = 1.5 | 262 | 300 | 300 |
| Blur σ = 3 | 6 | 299 | 300 |
| 밝기 × 0.25 | 0 | 299 | 299 |
| 물체 색 변경 | 0 | 300 | 300 |
| 위 네 계열의 평균 | 11.21% | 99.88% | 99.92% |
| 열한 조건 전체, 다섯 계열의 평균 | 52.51% | 99.87% | 99.84% |

여기서 고정한 것은 출발 프로그램과 자료, feedback이다. 바꾼 것은 agent가 프로그램의 어디까지 손댈 수 있는가이다. 이 결과는 외형만 바뀌는 변화라면 원래의 state update, policy, 학습한 dynamics를 그대로 둘 수 있음을 보여 준다. encoder만 다시 써도 거의 모든 episode가 회복되기 때문이다. 범위를 제한하지 않은 수정이 해롭다는 것까지 보여 주지는 않는다. Full도 같은 수준이었고, 부록에는 Full이 실제로 무엇을 바꿨는지 적혀 있다. blur와 물체 색 변경에서는 encoder만, 밝기에서는 encoder와 고정된 시각 parameter를, noise에서는 encoder와 제어 설정을 고쳤다. 제한이 없어도 agent는 대체로 encoder 주변에 머물렀다. [Table 2(a)](https://arxiv.org/pdf/2612.40577v1#page=6) · [Tables 10–11](https://arxiv.org/pdf/2612.40577v1#page=18)

실험 절차에서 비롯한 한계가 두 가지 있다. 각 repair는 고쳐야 할 교란에서 얻은 자료로 개발했다. 변화를 알고 난 뒤에 한 수정이며, 고정된 프로그램이 스스로 변화를 알아차리는 검사는 논문에 나오지 않는다. 또 표에는 수정된 두 프로그램의 원본 영상 결과가 없어서, 고친 encoder가 교란 없는 영상에서도 여전히 동작하는지는 알 수 없다.

범위를 좁혔을 때 측정된 이점은 비용이다. GPT-6.1-Sol로 한 별도 실험에서는 범위마다 repair를 세 번 반복하고 각각 held-out seed 100개로 평가했다. noise σ = 30에서 두 범위 모두 100%에 도달했다. E-only는 평균 412초와 0.24달러, Full은 660초와 0.38달러가 들었다. rendering은 그대로 두고 block의 질량을 20배로 키운 dynamics 변화에서는 policy만 다시 써서 success rate를 46%에서 88.7%로 올렸고, Full은 90.3%였다. Craftax에서도 palette와 render scale을 바꾼 두 가지 외형 변화에 대해 encoder만 고친 repair 여섯 개가 모두 회복 기준에 도달했다. PushT와 Craftax를 통틀어 repair 하나의 비용은 0.10–0.85달러였고 30분을 넘긴 것은 없었다. [SCALPEL](/paper/p/2612.23648/)도 수정 범위를 좁히지만 기준이 action이다. 로봇 프로그램의 한 동작 안으로 수정을 한정하고 다음 동작에 넘겨주는 상태를 시험한다. SCTC는 정보의 흐름을 따라 선을 긋기 때문에 encoder를 한 번 고치면 state를 읽는 모든 단계에 반영된다. 논문은 SCALPEL을 인용하지 않으며 이 비교는 필자의 것이다. [부록 E.2](https://arxiv.org/pdf/2612.40577v1#page=23) · [Table 18](https://arxiv.org/pdf/2612.40577v1#page=23)

### PushObj: 명세에 더한 한 문장

PushObj는 아무것도 다시 쓰지 않는 재사용을 시험한다. 물체의 모양이 바뀌고 목표 자세는 그대로이며, 고정된 프로그램이 새로 받는 것은 영상뿐이다. Astra는 T 하나 또는 네 모양(T, L, Z, +)으로 specialist를 만들었다. 그리고 명세에 “At deployment, the specialist should handle object geometries unseen during development.”라는 한 문장을 넣은 경우와 넣지 않은 경우를 비교했다. 아래 값은 development에서 본 적 없는 네 모양 S, V, C, A에서 모양마다 seed 300개로 잰 success rate의 평균이다. [§4.2](https://arxiv.org/pdf/2612.40577v1#page=6) · [부록 C.3](https://arxiv.org/pdf/2612.40577v1#page=19)

| PushObj, S·V·C·A에서의 평균 success rate | validation으로 고른 build | build 3개의 평균 ± 표준편차 |
| --- | ---: | ---: |
| T만 사용, 기본 명세 | 0.00% | 0.08 ± 0.08% |
| T만 사용, 문장 추가 | 68.67% | 57.33 ± 11.09% |
| 네 모양, 기본 명세 | 80.50% | 79.11 ± 10.07% |
| 네 모양, 문장 추가 | 78.58% | 73.94 ± 14.52% |

development 모양이 하나일 때 이 문장은 held-out success rate를 선택된 build 기준 0.00%에서 68.67%로, build 세 개의 평균으로는 0.08%에서 57.33%로 올렸다. 모양이 넷일 때는 평균적으로 더해진 것이 없다. build 사이의 편차는 크다. 네 모양에 문장을 더한 build 세 개에서 C 모양의 success rate는 5.33%, 57.33%, 95.00%였다. 같은 명세에서도 꽤 다른 프로그램이 나올 수 있다. [Table 2(b)](https://arxiv.org/pdf/2612.40577v1#page=6) · [Tables 12–13](https://arxiv.org/pdf/2612.40577v1#page=19)

### Minecraft: 게임이 멈추지 않는 5분

Minecraft는 플레이어를 기다려 주지 않는다. 각 플레이어는 world마다 300초 안에 stone pickaxe를 만들어야 하고, test world 30개는 development에 쓴 seed 25개와 겹치지 않는다. 두 specialist 모두 고정된 DINOv3 ViT-S/16 feature와 linear classifier에 OCR, 숫자 template, pixel 규칙을 더해 스크린샷을 읽는다. 제작할 때는 inventory를 열어 차 있는 칸을 찾고, 칸마다 마우스를 올려 뜨는 tooltip을 Tesseract OCR로 읽고, 개수를 읽고, 재료를 배정하고, 클릭한 뒤 다시 훑어본다. item 수가 늘었으면 제작에 성공한 것으로 본다. 확인에 세 번까지 실패하면 계획을 다시 세운다. [§4.3](https://arxiv.org/pdf/2612.40577v1#page=7) · [부록 D](https://arxiv.org/pdf/2612.40577v1#page=20)

| Minecraft, held-out world 30개, 300초 | Crafting table | Wooden pickaxe | Stone pickaxe | gesture당 시간(초) |
| --- | ---: | ---: | ---: | ---: |
| SCTC specialist, 일반 스크린샷 | 66.7% | 66.7% | 30.0% | 0.382 |
| Astra 직접 플레이, xhigh | 66.7% | 36.7% | 13.3% | 4.368 |
| Astra 직접 플레이, medium | 96.7% | 70.0% | 30.0% | 3.655 |
| SCTC specialist, F3 debug overlay 사용 | 83.3% | 70.0% | 60.0% | 0.374 |

일반 스크린샷만 쓴 specialist는 최종 목표에서 medium의 Astra와 30.0%로 같았고, gesture당 4.4초가 걸린 xhigh의 Astra(13.3%)보다 높았다. 첫 단계인 crafting table에서는 medium의 Astra가 96.7% 대 66.7%로 앞섰다. 60.0%는 F3 overlay를 읽어서 얻은 결과다. F3 overlay는 플레이어의 자세와 조준한 block을 화면에 표시한다. Astra는 F3를 끈 채로 플레이했으므로 이 행은 같은 조건의 비교가 아니다. 직접 플레이는 session마다 상호작용 기록도 유지했다. xhigh는 episode 24개와 6개짜리 session 둘, medium은 30개짜리 session 하나였다. 일반 스크린샷 specialist의 episode 30개 중 9개는 프로그램 예외로 끝났다. 이 specialist의 칸 좌표와 template, OCR은 특정 GUI 배율, resource pack, 언어에 맞춰져 있다. [Table 3](https://arxiv.org/pdf/2612.40577v1#page=7) · [부록 D.2–D.3](https://arxiv.org/pdf/2612.40577v1#page=20)

### 세 부분으로 나누라는 요구는 첫 build에 도움이 되는가

마지막으로 저자들은 이후의 repair와 별개로, 세 부분 구조를 요구하는 것이 첫 build에도 영향을 주는지 물었다. 한 prompt는 E, Z, P 구조와 interface 문서화를 요구한다. 다른 prompt는 설계를 agent에게 맡긴다. 과제 안에서 모델, effort, 예산, 평가는 같다. Craftax에서는 GPT-6.1-Sol이 build마다 한 시간을 쓰고 prompt당 build 세 개를 만들었다. 평균 return은 요구가 있을 때 20.03, 없을 때 19.75였다. 30분 안에 diamond를 얻는 Minecraft 과제에서는 Astra가 prompt당 specialist 두 개를 각각 10시간에 걸쳐 만들었고, 네 개 모두 같은 world 20개를 플레이했다. 평균 reward는 요구가 있을 때 337.25와 440.10, 없을 때 250.70과 255.30이었다. diamond를 얻은 episode는 40개 중 4개 대 1개다. 정리하면 이 요구는 Craftax에서는 손해가 없었고, 더 긴 Minecraft 과제에서는 높은 reward와 함께 나타났다. 근거는 prompt당 build 두 개다. 같은 요구를 받은 두 build끼리도 달랐다. 하나는 world 20개 중 19개에서 wooden pickaxe를 만들고 diamond는 한 번도 얻지 못했다. 다른 하나는 11개에서 만들고 4개에서 diamond를 얻었다. [§4.4](https://arxiv.org/pdf/2612.40577v1#page=7) · [Tables 16–17](https://arxiv.org/pdf/2612.40577v1#page=22)

## 추가 분석

SCTC가 겨냥하는 문제는 범용 agent를 제어 루프 안에 계속 두는 데 드는 비용이다. 여기서 가져갈 만한 설계는 코드를 쓰기 전에 memory가 있을 자리부터 정해 두는 것이다. step을 넘어 유지되는 변수를 모두 state module 하나에 두면 외형 변화는 encoder를 한 번 고치는 일이 되고, 이 실험들에서 그 비용은 1달러에 못 미쳤다. 제어 코드는 시험을 거친 동작을 그대로 유지한다.

**한계(저자).** 새로운 목표에는 state에 없는 정보가 필요할 수 있고, 그때는 state와 policy를 함께 바꿔야 한다. 실험은 게임과 시뮬레이션 manipulation에 한정되며, 한 agent 안에서의 비교는 조건당 build 두세 개에 근거한다. 고정된 specialist는 같은 오류를 배포할 때마다 되풀이할 수도 있다. [§6](https://arxiv.org/pdf/2612.40577v1#page=8) · [Impact Statement](https://arxiv.org/pdf/2612.40577v1#page=9)

**한계(필자의 판단).** 이 절차가 얼마나 잘 작동하는지는 그것을 수행하는 모델에 크게 좌우된다. 같은 절차에서 Luna와 Sol의 build 여섯 개는 frame 한 장을 보는 CNN보다 낮았다. ablation에서는 다른 모델인 GPT-6.1-Sol이 세 부분 구조 요구가 있든 없든 한 시간 만에 18.61–20.62에 도달했다. state interface 자체를 뒷받침하는 근거는 repair 실험인데, 거기서도 제한을 받지 않은 agent는 대체로 encoder만 고쳤다. [Table 1](https://arxiv.org/pdf/2612.40577v1#page=5) · [Table 16](https://arxiv.org/pdf/2612.40577v1#page=22) · [Table 11](https://arxiv.org/pdf/2612.40577v1#page=18)

**확인 제안.** 수정된 PushT 프로그램 각각을 원본 영상의 seed와 수정 대상이 아니었던 교란 계열에서 고정된 원본과 나란히 실행해 볼 수 있다. noise에 맞춰 고친 encoder가 원본이나 blur 영상에서 성공을 잃는다면 배포 조건마다 프로그램을 따로 두고 실행 중에 그중 하나를 고르는 장치가 필요한데, 논문에는 그런 장치가 나오지 않는다.

### 관련 논문

- [PyRUA-Dex가 고정된 과제별 프로그램과 online agent를 같은 control step 예산으로 비교한 결과](/paper/p/2611.33144/)
