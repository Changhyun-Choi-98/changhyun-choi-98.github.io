---
layout: paper-brief
nav_exclude: true
section: paper
title: "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations"
description: "How does WoRV-0 decide when to check a grasp? Its 9B policy solved 745 of 800 RoboMME trials, yet two tasks accounted for 38 of the 55 failures."
paper_id: arxiv:2612.47164
permalink: /paper/p/2612.47164/
comment_id: paper-2612.47164
date: '2027-01-01'
published_on: '2026-12-29'
language: en
comments: true
authors: ["Suhwan Choi", "Jaeyoon Jung", "Seonghu Jeon", "Woojin Cheong", "MinSeo Kim", "Tongmin Kim", "Jin Hyeon Kim", "Junsu Kim", "Kyochul Jang", "Junhyeok Choi", "Hyunkoo Lee", "Seungryong Kim", "Youngjae Yu", "Sunghwan Hong", "Yunsung Lee"]
affiliations: ["MAUM.AI", "Seoul National University", "KAIST", "ETH Zurich"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.47164v1
aliases: ["WoRV-0", "WoRV-0-9B", "WoRV-0-Base", "Adaptive Keypose", "RoboMME", "Mind2Act World"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.47164v1
  - label: Project
    url: https://worv-ai.github.io/worv-0/
  - label: Code
    url: https://github.com/worv-ai/WoRV-0
  - label: Model weights
    url: https://huggingface.co/worv-ai/WoRV-0-9B
  - label: LIBERO demonstrations
    url: https://huggingface.co/datasets/worv-ai/WoRV-0-LIBERO
  - label: RoboMME demonstrations
    url: https://huggingface.co/datasets/worv-ai/WoRV-0-RoboMME
summary: "WoRV-0 can plan a grasp and a lift together, then check the finger gap as soon as the fingers stop. Trained on simulated demonstrations, the 9B model solved 745 of 800 RoboMME trials, including 49 of 50 on VideoUnmaskSwap but only 29 on ButtonUnmaskSwap."
summary_ko: "WoRV-0는 물체를 잡고 들어 올리는 동작을 한 번에 계획한 뒤, 손가락이 멈추면 바로 간격을 확인해 동작을 이어 갈지 정한다. 이 9B 모델은 RoboMME 시뮬레이션 800회 중 745회에 성공했지만, 50회씩 시도한 VideoUnmaskSwap과 ButtonUnmaskSwap의 성공 횟수는 각각 49회와 29회로 차이가 컸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.embodied-ai, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, artifact.dataset-release, goal.compute-efficiency, goal.generalization, release.open-code, release.open-weights, release.open-data]
featured_tags: [family.vlm, agent.episodic-memory, execution.event-triggered-control, bench.libero-pro, learning.supervised-learning]
conditions:
  - label: "WoRV-0-Base · Qwen3.5-9B trained on 1.1B tokens of embodied reasoning data"
    source: "§4.3, Fig. 5, Tables 2, 8–9 and App. D"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, trainstage.fine-tuning, learning.supervised-learning, modality.language, cameraview.multi-view, dataunit.video-clip, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, repro.hyperparameters]
  - label: "Reactive experts · 26,394 retained demonstrations across 84 tasks in three simulation domains"
    source: "§§4.1–4.2, Figs. 1, 3, 5, Table 1 and Apps. A.1, B, E.3"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, collectionmethod.synthetic-generation, dataunit.episode, dataunit.trajectory, annotation.action-label, annotation.language-instruction, stage.data-collection, origin.privileged, agent.replanning, agent.failure-recovery, task.grasping, task.pick-and-place, task.regrasping, action.cartesian-pose, action.gripper-command, frame.robot-base-frame]
  - label: "WoRV-0 · joint supervised training on LIBERO, RoboMME and Mind2Act World with embodied reasoning examples"
    source: "§§3–4, Table 1, Figs. 4–6, Table 8 and App. C"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, trainstage.fine-tuning, adapt.full-fine-tuning, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-domain-training, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, modality.language, metric.training-time, repro.hyperparameters]
  - label: "WoRV-0 · RoboMME, one Franka Panda tracking a hidden cube and checking a grasp"
    source: "§§3.1–3.3, Fig. 3, Table 7 and Apps. A, E.2"
    tags: [methodrole.proposed-method, family.vlm, role.controller, agent.episodic-memory, agent.subgoal-planning, agent.self-verification, agent.replanning, agent.failure-recovery, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, morphology.two-finger, scenario.tabletop, scenario.multi-stage, task.grasping, object.occlusion, object.partial-observability, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, execution.event-triggered-control, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "WoRV-0 · RoboMME test, 16 tasks with 50 episodes each"
    source: "§5.3, Tables 3, 12 and App. E.2"
    tags: [methodrole.proposed-method, family.vlm, agent.episodic-memory, evalenv.simulation, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, evalcoverage.multi-task-evaluation, object.partial-observability, task.button-pressing, task.insertion, task.grasping, task.pick-and-place, metric.success-rate, probe.error-analysis]
  - label: "RoboMME · zero-shot PEAR, PEAR-Go and SPAR on 800 episodes with no subgoal annotations"
    source: "§5.2, Table 3 and App. E.2"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, protocol.closed-loop-rollout, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · published zero-shot GPT-6 Astra scores"
    source: "§5.2 and Table 3"
    tags: [methodrole.baseline, family.vlm, exposure.zero-shot, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · LTM-π trained at approximately ten times the original demonstration count"
    source: "§5.3, Table 3 and App. E.2"
    tags: [methodrole.baseline, evalenv.simulation, agent.episodic-memory, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "WoRV-0 · Mind2Act World Clean validation, 900 layouts across 30 tasks"
    source: "Fig. 2, §§5.1, 5.3, Table 4 and App. E.3"
    tags: [methodrole.proposed-method, family.vlm, agent.episodic-memory, agent.subgoal-planning, task.button-pressing, task.pick-and-place, scenario.multi-stage, evalenv.simulation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, metric.task-score, metric.success-rate]
  - label: "WAX · Mind2Act World Clean validation, same 900 layouts"
    source: "Table 4 and App. E.3"
    tags: [methodrole.baseline, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "WoRV-0 · standard LIBERO, 2,000 trials"
    source: "§5.4, Tables 5, 10 and App. E.1"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, bench.libero, execution.closed-loop, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "WoRV-0 · LIBERO-PRO, 8,000 trials with object, position, language or goal changes"
    source: "§5.4, Tables 5, 10 and Apps. B, E.1"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, bench.libero-pro, execution.closed-loop, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, probe.input-perturbation, robust.object-perturbation, metric.success-rate]
  - label: "PEAR-Go · published standard LIBERO success"
    source: "Tables 5, 10 and App. E.1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "PEAR-Go · published LIBERO-PRO success by perturbation"
    source: "Tables 5, 10 and App. E.1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, probe.input-perturbation, robust.object-perturbation, metric.success-rate]
  - label: "WoRV-0 · 60 timed LIBERO-PRO trials on one H100, including failures"
    source: "§§3.1, 5.5, Table 6 and App. C.3"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, bench.libero-pro, acceleration.caching, acceleration.speculative-decoding, goal.inference-acceleration, metric.latency, evalcoverage.multi-task-evaluation]
  - label: "PEAR-Go · full history, xhigh reasoning, two H100s on the same 60 trials"
    source: "§5.5, Table 6 and App. C.3"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero-pro, acceleration.caching, metric.latency, evalcoverage.multi-task-evaluation]
figures:
  - image: /paper/p/2612.47164/images/cover-and-cube.png
    alt:
      en: "Three panels track the cover above a green cube, map the selected cover to a grasp and show the finger gap during the lift."
      ko: "초록색 큐브를 가린 덮개의 위치를 추적하고, 정면 영상으로 잡을 위치를 계산한 뒤 손가락 간격을 확인하는 세 장면."
    caption:
      en: "Follow the green circle through the swaps. The memory at 8 seconds identifies a cover. The front image at 9 seconds locates the grasp, and the finger gap at 10.9 seconds supports continuing the lift. This is an expert demonstration."
      ko: "초록색 원이 표시한 덮개를 따라가 보자. 8초까지 쌓인 기록으로 덮개를 고르고 9초의 정면 영상으로 접근할 위치를 정한다. 10.9초에는 손가락 간격을 보고 들어 올리기를 이어 간다. 학습에 쓰인 expert의 시연이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.47164v1#page=4
  - image: /paper/p/2612.47164/images/adaptive-keypose.png
    alt:
      en: "A path over an obstacle, two arrival schedules and three timelines with red diamonds for the next model call."
      ko: "장애물을 넘는 경로, 도착 시각을 지정하는 두 방식, 다음 모델 호출을 빨간 마름모로 표시한 세 시간축."
    caption:
      en: "Read panel c from top to bottom. Changing the deadline moves the call from step 8 to step 20. In the last row the fingers stop early, so the red diamond moves to step 18 even though the deadline stays at 20."
      ko: "오른쪽 그림에서 기한을 바꾸면 호출 시점이 8 step에서 20 step으로 늦춰진다. 마지막 줄은 기한을 20 step으로 유지해도 손가락이 일찍 멈추면 18 step에서 모델을 다시 호출하는 경우다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.47164v1#page=5
  - image: /paper/p/2612.47164/images/robomme-by-task.png
    alt:
      en: "RoboMME success percentages for sixteen tasks, grouped into Counting, Permanence, Reference and Imitation."
      ko: "RoboMME의 16개 과제를 Counting, Permanence, Reference, Imitation으로 나눈 과제별 success rate."
    caption:
      en: "Each task has 50 episodes. Compare the two Swap rows under Permanence, then find InsertPeg under Imitation. Each two percentage points in a task row represent one episode."
      ko: "각 과제는 50회씩 평가했다. Permanence에서 이름이 Swap으로 끝나는 두 행과 Imitation의 InsertPeg를 살펴보자. 과제별 success rate에서 2%p는 한 번의 성공에 해당한다."
    locator: "Table 12 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.47164v1#page=21
---

## At a Glance

- **Problem.** After identical covers trade places, a camera can show exactly where each one is. Only the earlier views tell the robot which one hides the green cube.
- **Contribution.** WoRV-0 trains a 9B vision-language model to write what it learned, choose a subtask and send executable gripper poses through the same text decoder.
- **Novelty.** Adaptive Keypose lets the model specify several movements and a deadline for fresh observations. The executor can call it back sooner when the fingers stop.
- **Evidence.** A single checkpoint completed 745 of 800 simulated RoboMME trials. At a similar demonstration count it led LTM-π by 20.5 percentage points on Reference and trailed by 5.0 on Imitation.
- **Limitation.** All three simulation domains contributed training examples. Mind2Act World pauses while the model answers, leaving the timing of a grasp in a moving physical scene untested.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which cover should the robot lift?

One second into the demonstration, the green cube is visible between a blue cube and a red one. By nine seconds a robot looking at the table sees three identical white covers. It needs a record of the swaps to choose a cover and a precise measurement of its current location to pick it up. In the RoboMME training demonstration above, the authors show how an expert obtains those two answers at different times. [Fig. 3](https://arxiv.org/pdf/2612.47164v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.47164v1#page=16)

The expert records the target near (550, 400) on a front image whose coordinates run from 0 to 1,000. It follows the cover to roughly (600, 350) at four seconds and (700, 400) at six. After another swap the cover is back near (550, 400) at eight seconds. In this example, a robot that kept only the initial coordinate could get lucky. The intermediate entries show what the expert teaches the model to update when the original cue disappears.

At nine seconds the expert uses the last entry to select the cover. It picks a more precise point in the current image at (547, 379) and estimates its height at 5.34 cm. The camera calibration tells it where the camera is and which ray goes through that pixel. Rotating the ray into the robot base frame and intersecting it with the horizontal plane at that height gives (62.24, 4.14, 5.34) cm. The motion command specifies a sequence of gripper targets around this location. The hand approaches at a height of 20.0 cm, closes at 6.3 cm and lifts back to 20.0 cm, keeping x and y at 62.3 and 4.2 cm. [Fig. 3b](https://arxiv.org/pdf/2612.47164v1#page=4) · [Grounding equation and command](https://arxiv.org/pdf/2612.47164v1#page=16)

### What makes the arm continue?

The expert sends the simulated Franka Panda all three poses in one response, with a deadline of 20 control steps for the next observation. At ten seconds the next wrist image arrives with a reported target error of only 0.3 cm. The fingers are still 8.0 cm apart. The hand has reached the approach point with its gripper open, so the expert issues the close and lift again. At 10.9 seconds the remaining gap of 3.6 cm gives the expert evidence that the gripper is holding the cover. It sends `continue` to finish the lift on the existing schedule. At 11.2 seconds the green cube comes into view. The gap supports the decision to keep lifting. The newly visible cube confirms the choice of cover. [Fig. 3c](https://arxiv.org/pdf/2612.47164v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.47164v1#page=5)

At inference, the trained Qwen3.5-9B decoder makes these decisions by reading a conversation. The instruction and fixed camera calibration open the episode. Each turn adds images, updated wrist calibration, arm state and the outcome of the previous command. The same decoder can write down an observation in `memory`, explain its choice in `think`, set a goal spanning several turns in `plan` and issue a command in `act`. It can omit unnecessary fields. An executor translates the text into joint motion without a separate learned action head. The interface reports finger separation and resistance to closure. The paper describes no tactile image or fingertip force input. [§3.1](https://arxiv.org/pdf/2612.47164v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.47164v1#page=16)

| Part of a turn | How the executor and model use it |
| --- | --- |
| Gripper state | Three tip coordinates in centimeters relative to the robot base, six numbers for the first two rotation columns and an opening from 0 to 1, per arm. Feedback adds the finger gap and target error. |
| Path | Each key gives an absolute pose. A `pass` waypoint flows into the next stop. A `touch` key slows the approach to contact. Neither a waypoint nor a stop alone requires another model call. |
| Arrival | `@auto` uses the shortest feasible time. `@10` requests arrival ten control steps after this decision. Two arms can synchronize their arrivals. |
| Observation | `g0.00 wait grip` closes the hand and delays the lift until the fingers settle. A `next` value shared across arms sets the latest step for another look. |

{% assign timing = page.figures[1] %}
{% include paper-figure.html figure=timing lang="en" %}

Figure 4 isolates the timing rule with a separate example. At 20 Hz in RoboMME and LIBERO, `next 8` asks for a view 0.4 seconds into the reach. Switching to `next 20` gives the same path up to one second before review. If the fingers settle at step 18, the executor can start lifting and request a decision two steps early. Mind2Act World runs at 30 Hz, so the same step count has a different duration. The system prompt also bounds the interval, normally to 0.1–1.0 seconds and to 0.1–0.5 seconds for reactive tasks. [§3.3](https://arxiv.org/pdf/2612.47164v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.47164v1#page=16)

An empty plan or an unreachable target also prompts a call. If a new wrist image and gap suggest a miss, the model can replace the remaining lift with another approach. It can also hold, extend the current path, finish with `done` or give up with `abort`. Compare [Astra delegating several action chunks to a frozen VLA in RoboMME](/paper/p/2612.26742/). That VLA takes in new images between supervisory calls. Here one decoder chooses the motion and when to review it. [§§3.2–3.3](https://arxiv.org/pdf/2612.47164v1#page=5)

### How does a demonstration teach the right time to retry?

A film of the completed lift tells an annotator which attempt worked. A policy midway through the reach needs to know when the first sign of failure became available. The authors run a behavior tree that checks the goal anew after each observation. If the goal still requires holding a cover, the tree checks that condition before proceeding. Its shared record keeps the target location even if the robot must grasp again. The tree can query simulator poses, joints and contacts. The authors design its response labels around what images, calibration and robot feedback would let the policy infer. [§4.1](https://arxiv.org/pdf/2612.47164v1#page=6)

They regenerate a decision label after removing subsequent observations. A changed label would expose a dependence on future evidence. Separately, they replay the commands with the same executor used at deployment to check the outcome. The model learns the expert’s responses, including when to write a short continuation. The tree and its internal skill calls stay inside the data generator. [§4.1, continued](https://arxiv.org/pdf/2612.47164v1#page=7)

The authors first train Qwen3.5-9B on 1.1 billion tokens of spatial and visual reasoning data to produce WoRV-0-Base. They then fine-tune all parameters on 26,394 demonstrations spanning 84 tasks. They make four passes over 8,963 LIBERO demonstrations, three over 15,939 from RoboMME and ten over 1,492 from Mind2Act World. They mix in visual reasoning examples and compute loss only on response tokens. AdamW updates the entire model over 5,698 steps. This joint stage takes 401 H200 GPU-hours, excluding the earlier reasoning stage, data generation, evaluation and exploratory runs. [Table 1 and §4.3](https://arxiv.org/pdf/2612.47164v1#page=7) · [Table 8 and Appendix C](https://arxiv.org/pdf/2612.47164v1#page=18)

Long episodes can teach very short answers. In one sequence, 31 continuations supply just 403 supervised tokens out of 113,354. Averaging the loss within each update gives a token less weight when it shares the update with more labels. With a fixed number of sequences per update in an offline replay, Mind2Act supplied 44.8% of labels but received 17.3% of loss weight. Targeting 46,000 supervised tokens per update restored its share to 44.8%. At the 278,192-token context limit, training and inference both carry forward memory entries, the active plan and the ten latest turns. [§4.4 and Fig. 6](https://arxiv.org/pdf/2612.47164v1#page=8) · [Appendix C.2](https://arxiv.org/pdf/2612.47164v1#page=18)

## Evidence

### What did the model remember well?

RoboMME gives each of 16 tasks 50 test episodes, or 200 per suite. The robot needs different information from the cameras and gripper in each suite. Counting requires the robot to check whether an attempt worked before incrementing a count. Permanence includes tracking a hidden object. Reference uses an earlier cue to select a target or order. Imitation asks the robot to reproduce a demonstrated movement. [§§5.2–5.3 and Table 3](https://arxiv.org/pdf/2612.47164v1#page=9) · [Appendix E.2](https://arxiv.org/pdf/2612.47164v1#page=21)

| RoboMME simulation · success rate | Demonstration scale | Counting | Permanence | Reference | Imitation | Overall |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| PEAR | Zero-shot | 5.0% | 16.0% | 46.0% | 7.0% | 18.5% |
| GPT-6 Astra | Zero-shot | 87.5% | 97.0% | 99.0% | 85.0% | 92.1% |
| LTM-π | 10× | 95.0% | 84.0% | 76.0% | 95.0% | 87.5% |
| WoRV-0 | 10× | 97.0% | 89.0% | 96.5% | 90.0% | 93.1% |

The authors ran PEAR on the same 800 test episodes without RoboMME training or supplied subgoals. Of its 148 successes, 92 came from Reference. The Astra row comes from an earlier zero-shot evaluation. WoRV-0 saw nearly 16,000 demonstrations from this domain before solving 745 episodes. The one-point lead over Astra therefore compares two ways of obtaining a capable policy under different training conditions. [Table 3](https://arxiv.org/pdf/2612.47164v1#page=9)

LTM-π gives a closer comparison on data volume. Both 10× rows use roughly ten times the original 1,600 demonstrations. At this scale WoRV-0 led LTM-π by 20.5 percentage points on Reference and fell behind by 5.0 points on Imitation. The overall gap of 5.6 points hides this reversal. Retaining which object a cue identified and reproducing how an object moved place different demands on a policy. The comparison leaves the training examples, architecture and action interface free to vary, so it cannot isolate the effect of writing a memory entry. [§5.3](https://arxiv.org/pdf/2612.47164v1#page=9)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="en" %}

Even within Permanence, WoRV-0 solved 49 of 50 VideoUnmaskSwap trials and 29 of 50 ButtonUnmaskSwap trials. ButtonUnmaskSwap alone accounts for 21 failures. InsertPeg adds 17 more, bringing the pair to 38 of the 55 failures. The cover demonstration suggests three places to look in a failed trial. Did the policy lose the target during a swap, reach the wrong point on the right cover, or lift with an empty gripper? Table 12 counts outcomes and leaves that diagnosis open. [Appendix E.2](https://arxiv.org/pdf/2612.47164v1#page=21)

### Can the robot use a rule it discovers for itself?

In Mind2Act World the model presses an unlabeled button and observes that button three moves a slider right. The slider resets. A new target appears, and the model can reuse that mapping to move right. To go up, it tries the only unmapped button, number four, and records the result. This example shows the trained model using an earlier experiment after the physical evidence disappears. [Fig. 2b](https://arxiv.org/pdf/2612.47164v1#page=3) · [§5.3](https://arxiv.org/pdf/2612.47164v1#page=9)

The authors collected usable demonstrations for 28 of the 30 tasks and evaluated all 30. On the same 900 Clean validation layouts, WoRV-0 scored 33.8 out of 100 against 16.8 for WAX. The largest difference was on Mind, where physical execution is simple, at 56.7 versus 15.0. Act scored 43.0 versus 35.6. The combined Mind2Act suite scored just 17.7 versus 8.3 and contributes half the total, with each other suite contributing a quarter. This score awards partial credit. WoRV-0’s separate binary success rate was 37.6%. Two cancelled runs counted as zero. The published Astra score of 31.8 uses a different split, the Clean test. [Table 4](https://arxiv.org/pdf/2612.47164v1#page=9) · [Appendix E.3](https://arxiv.org/pdf/2612.47164v1#page=22)

### Did WoRV-0 save time by making fewer calls?

| Simulation · same WoRV-0 checkpoint | WoRV-0 | PEAR-Go | Difference |
| --- | ---: | ---: | ---: |
| LIBERO · 2,000 trials | 1,795 successes, 89.8% | 76.5% | +13.3 pp |
| LIBERO-PRO · 8,000 trials | 5,723 successes, 71.5% | 63.3% | +8.2 pp |
| PRO · new wording, same goal | 87.0% | 73.7% | +13.3 pp |
| PRO · new goal, same scene | 61.9% | 63.0% | −1.1 pp |

Changing the wording and changing the goal reverse the ordering again. The last two rows are subsets of the 8,000 trials. WoRV-0 reads the updated instruction from the task definition because filenames can still contain the old goal. The paper draws PEAR-Go’s success rates from the published evaluation. [Table 5](https://arxiv.org/pdf/2612.47164v1#page=10) · [Appendix E.1](https://arxiv.org/pdf/2612.47164v1#page=20)

For timing, the authors ran both models on the first trial of ten tasks in each of Spatial, Object and Goal under position and task changes. All 60 trials count, including failures. With prefix caching on both sides, WoRV-0 on one H100 averaged 14.3 calls, 1,858 generated tokens and 6.78 seconds of model time per episode. PEAR-Go on two H100s averaged 19.5 calls, 12,466 tokens and 143.5 seconds. The difference comes mostly from 0.48 versus 7.35 seconds per call. [Table 6](https://arxiv.org/pdf/2612.47164v1#page=10)

WoRV-0 reused cached computations for 93.8% of input tokens and could verify up to three draft tokens at once. The authors timed [PEAR-Go with its full history](/paper/p/2612.29072/) and xhigh reasoning effort. Both timers cover input processing through decoding. Only WoRV-0’s timer includes prompt tokenization. Simulation time was excluded. These measurements compare two complete inference setups. They leave open how many calls the same model would save by choosing its own observation deadlines. [Appendix C.3](https://arxiv.org/pdf/2612.47164v1#page=18)

## Further Analysis

When an object can slip during a lift, I would mark both the instant the fingers stop and the first observation that justifies continuing the lift.

**Limitation (authors).** Mind2Act World pauses during inference, while a physical target could keep moving as the robot waits for its next command. [§6](https://arxiv.org/pdf/2612.47164v1#page=11)

**Proposed check.** On paired starts with the same checkpoint and executor, compare a fixed review interval with the learned deadline while keeping early triggers identical. Log calls, empty lifts and successful recoveries with physics running through the measured decoding delays.

### Related Papers

- [How Reflex-RUA uses a local video judge to call the planner back when an insertion appears complete or stalled](/paper/p/2612.47935/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 똑같이 생긴 덮개들이 자리를 바꾸고 나면 카메라로 각 덮개의 위치는 정확히 볼 수 있다. 그중 어느 덮개 아래에 초록색 큐브가 있는지는 앞서 본 장면을 기억해야 안다.
- **기여.** WoRV-0는 9B vision-language model의 같은 text decoder가 새로 알게 된 사실을 기록하고, 다음 목표를 정하고, 그리퍼가 움직일 자세까지 출력하도록 학습한다.
- **Novelty.** Adaptive Keypose는 여러 동작과 다음 관측을 받을 기한을 함께 명시한다. 손가락이 먼저 멈추면 명령을 실행하는 executor가 모델을 일찍 호출할 수 있다.
- **검증.** 하나의 checkpoint로 RoboMME 시뮬레이션 800회 중 745회에 성공했다. 시연 수가 비슷한 LTM-π와 비교하면 Reference에서는 20.5%p 앞섰고 Imitation에서는 5.0%p 뒤졌다.
- **한계.** 평가한 세 환경이 모두 학습에 포함됐다. Mind2Act World에서는 모델이 답하는 동안 시간이 멈춘다. 실제로 움직이는 물체를 제때 잡을 수 있을지는 미확인이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 어느 덮개를 들어 올릴까

1초에는 파란색과 빨간색 큐브 사이로 초록색 큐브가 보인다. 9초가 되면 탁자 위에는 똑같이 생긴 흰색 덮개 세 개가 놓여 있다. 어느 덮개를 집을지 정하려면 그동안 덮개들이 어떻게 자리를 바꿨는지 알아야 한다. 선택한 덮개를 실제로 잡으려면 지금 그 덮개가 있는 위치를 정밀하게 알아야 한다. 위 그림은 RoboMME 학습용 시연에서 정답 행동을 만드는 expert가 두 정보를 언제 어떻게 얻는지 보여 준다. [그림 3](https://arxiv.org/pdf/2612.47164v1#page=4) · [부록 A.1](https://arxiv.org/pdf/2612.47164v1#page=16)

정면 영상의 가로·세로 좌표를 각각 0부터 1,000까지로 맞추면 처음 목표는 (550, 400) 부근에 있다. Expert는 이 큐브를 가린 덮개를 따라가며 4초에 (600, 350), 6초에 (700, 400) 근처라고 기록한다. 한 번 더 위치가 바뀐 8초에는 공교롭게도 처음과 같은 (550, 400) 부근으로 돌아온다. 이 사례만 보면 첫 좌표를 외워도 맞힐 수 있다. 그 사이에 남긴 기록을 보면 큐브가 사라진 뒤에도 덮개가 움직일 때마다 모델이 무엇을 갱신하도록 가르치는지 알 수 있다.

9초에는 마지막 기록으로 덮개를 고른다. 이제 현재 영상에서 잡을 지점을 (547, 379)로 더 정확히 짚고 높이를 5.34 cm로 추정한다. 카메라의 위치와 방향, 내부 파라미터를 알면 이 픽셀을 지나는 광선을 구할 수 있다. 광선 방향을 로봇 베이스 좌표계로 바꾸고 높이 5.34 cm인 수평면과 만나는 점을 구하면 (62.24, 4.14, 5.34) cm다. 실제 명령에는 이 점 주변에서 그리퍼가 차례로 취할 자세가 들어간다. x와 y를 62.3 cm와 4.2 cm로 유지하면서 높이 20.0 cm까지 접근하고, 6.3 cm까지 내려가 손가락을 닫은 다음 다시 20.0 cm까지 들어 올린다. [그림 3b](https://arxiv.org/pdf/2612.47164v1#page=4) · [좌표 변환식과 실행 명령](https://arxiv.org/pdf/2612.47164v1#page=16)

### 손을 계속 들어 올려도 된다는 근거는 언제 생길까

Expert는 시뮬레이션의 Franka Panda 한 팔에 보낼 세 자세를 한 번에 쓰고, 20 control step 안에 다시 관측하도록 지정한다. 10초에 새 손목 영상과 함께 들어온 목표 위치 오차는 0.3 cm에 불과하다. 그런데 손가락 간격은 아직 8.0 cm다. 그리퍼를 벌린 채 접근 지점에 도착한 상태여서 expert는 닫고 들어 올리는 동작을 다시 지시한다. 10.9초에는 손가락 사이에 3.6 cm 간격이 남아 덮개를 잡았다고 판단할 근거가 생긴다. Expert가 `continue`를 보내면 남은 동작은 원래 일정대로 이어진다. 11.2초에 초록색 큐브가 보인다. 손가락 간격을 보고 계속 들어 올리기로 결정했고, 덮개 밑에서 큐브가 드러난 뒤에야 덮개를 제대로 골랐는지 확인할 수 있었다. [그림 3c](https://arxiv.org/pdf/2612.47164v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.47164v1#page=5)

학습을 마친 Qwen3.5-9B의 decoder는 실행 중에 대화 이력을 읽고 이런 결정을 내린다. 첫 입력에는 과제 지시문과 고정 카메라의 calibration 정보가 들어간다. 이후 매 turn마다 영상, 팔이 움직이면서 달라진 손목 카메라의 calibration, 팔의 상태와 직전 명령의 결과가 추가된다. 하나의 decoder가 `memory`에는 기억할 사실을, `think`에는 판단 근거를, `plan`에는 여러 turn에 걸친 목표를 적고 `act`에는 행동 명령을 쓴다. 필요 없는 항목은 생략한다. 별도 action head 없이 executor가 텍스트 명령을 관절 움직임으로 변환한다. 손가락 간격과 닫는 도중 저항이 있었는지 확인할 수 있다. 논문에 나온 입력에는 촉각 영상이나 손끝 힘이 없다. [§3.1](https://arxiv.org/pdf/2612.47164v1#page=5) · [부록 A](https://arxiv.org/pdf/2612.47164v1#page=16)

| 한 turn에서 주고받는 정보 | 모델과 executor가 해석하는 방법 |
| --- | --- |
| 그리퍼 상태 | 팔마다 베이스 기준 그리퍼 끝의 세 좌표를 cm로 주고, 회전행렬 첫 두 열의 값 6개와 0에서 1 사이의 열림 정도를 준다. 실행 결과에는 손가락 간격과 목표 위치 오차가 들어간다. |
| 경로 | 각 key에 절대 자세를 쓴다. `pass` 지점은 지나쳐 다음 정지 지점까지 움직임을 잇는다. `touch`는 접촉 직전에 속도를 줄인다. 경유하거나 멈출 때마다 모델을 호출할 필요는 없다. |
| 도착 시점 | `@auto`면 로봇이 허용하는 가장 짧은 시간에 도착한다. `@10`이면 이번 결정에서 10 control step 뒤에 도착하도록 요청한다. 양팔의 도착 시점도 맞출 수 있다. |
| 재관측 | `g0.00 wait grip`은 손가락을 닫고 움직임이 멈출 때까지 들어 올리기를 보류한다. `next`로 다음 관측을 받을 기한을 정한다. 양팔을 쓸 때에도 이 값은 하나다. |

{% assign timing = page.figures[1] %}
{% include paper-figure.html figure=timing lang="ko" %}

그림 4는 같은 경로에서 호출 시점만 바꾸는 별도 예시다. RoboMME와 LIBERO에서는 제어 주파수가 20 Hz이므로 `next 8`이면 접근 도중인 0.4초에 상황을 다시 본다. `next 20`으로 바꾸면 최대 1초까지 기다린다. 18번째 step에 손가락이 멈추면 executor가 들어 올리기를 시작하면서 기한보다 두 step 일찍 판단을 요청할 수 있다. Mind2Act World는 30 Hz라 같은 step 수라도 실제로 나타내는 시간이 다르다. System prompt에서 허용하는 판단 간격도 정해져 있다. 기본은 0.1–1.0초이고 빠른 반응이 필요한 과제는 0.1–0.5초다. [§3.3](https://arxiv.org/pdf/2612.47164v1#page=6) · [표 7](https://arxiv.org/pdf/2612.47164v1#page=16)

계획한 동작이 다 끝났거나 목표가 팔의 가동 범위를 벗어나도 모델을 호출한다. 이때 손목 영상과 손가락 간격으로 헛손질한 사실을 알 수 있다면 남은 동작을 취소하고 새로 접근할 수 있다. 현재 자세를 유지하거나 경로를 연장할 수도 있고, `done`으로 마치거나 `abort`로 포기할 수도 있다. 같은 RoboMME에서 [Astra가 가중치를 고정한 VLA에 여러 action chunk를 맡기는 방식](/paper/p/2612.26742/)과 비교해 보자. 그 VLA는 상위 모델이 검토하는 사이에도 새 영상을 받는다. WoRV-0에서는 한 decoder가 동작과 다음 검토 시점을 함께 정한다. [§§3.2–3.3](https://arxiv.org/pdf/2612.47164v1#page=5)

### 언제 다시 시도할지도 시연으로 가르칠 수 있을까

완성된 영상을 보면 어느 시도에서 들어 올리기에 성공했는지 쉽게 표시할 수 있다. 막 손을 뻗은 policy에 필요한 정보는 실패를 처음 알아차릴 수 있었던 시점이다. 저자들은 새 관측이 들어올 때마다 최종 목표부터 다시 확인하는 behavior tree를 실행한다. 덮개를 들고 있어야 다음 단계로 갈 수 있다면 지금 그 조건이 충족되는지 검사한다. 다시 잡아야 해도 덮개 위치는 공동 기록에 남는다. Expert는 시뮬레이터에서 물체 자세와 관절 상태, 접촉 정보를 조회할 수 있다. 저자들은 policy가 영상과 calibration, 로봇의 피드백으로 추론할 수 있는 내용을 응답의 정답으로 삼는다. [§4.1](https://arxiv.org/pdf/2612.47164v1#page=6)

특정 결정 이후의 관측을 지우고 그때의 정답을 다시 만들었을 때 내용이 달라지면 미래 정보에 의존했다는 뜻이다. 저자들은 이 검사와 별도로 배포할 때와 같은 executor로 명령을 재생해 의도한 결과가 나오는지도 확인한다. 모델이 학습하는 대상은 짧게 동작을 이어 가라고 답하는 경우까지 포함한 expert의 응답이다. Behavior tree의 내부 분기와 skill 호출은 시연을 생성할 때만 쓴다. [§4.1 후반부](https://arxiv.org/pdf/2612.47164v1#page=7)

먼저 공간과 영상에 관한 추론 데이터 11억 token으로 Qwen3.5-9B를 학습해 WoRV-0-Base를 만든다. 이후 84개 과제의 시연 26,394개로 전체 파라미터를 fine-tuning한다. LIBERO 시연 8,963개를 4번, RoboMME 15,939개를 3번, Mind2Act World 1,492개를 10번씩 사용한다. 이때도 시각 추론 예시를 섞어 주되 응답에 해당하는 token에만 loss를 적용한다. AdamW로 전체 모델을 5,698번 업데이트하는 이 공동 학습 단계에 401 H200 GPU-hours가 들었다. 앞선 추론 학습 단계와 데이터 생성, 평가, 탐색 실험에 든 비용은 여기서 빠진다. [표 1과 §4.3](https://arxiv.org/pdf/2612.47164v1#page=7) · [표 8과 부록 C](https://arxiv.org/pdf/2612.47164v1#page=18)

긴 episode 안에서도 정답은 아주 짧을 수 있다. 한 예에서는 총 113,354 token 가운데 동작을 계속하라는 응답 31개가 차지하는 403 token에만 loss가 걸린다. 매 업데이트마다 정답 token의 loss를 평균하면 한 번에 정답이 많이 몰릴수록 개별 token의 비중이 작아진다. 시퀀스 개수를 고정해 학습 일정을 오프라인으로 재현해 보니 Mind2Act의 정답 token 비율은 44.8%였지만 전체 loss에 반영된 비중은 17.3%였다. 업데이트마다 정답 token 약 46,000개를 모으도록 바꾸면 그 비중이 44.8%로 돌아온다. 한편 학습과 inference 모두 문맥 길이가 278,192 token 한계에 닿으면 기억 항목, 진행 중인 계획과 최근 10개 turn을 다음 문맥에 넘긴다. [§4.4와 그림 6](https://arxiv.org/pdf/2612.47164v1#page=8) · [부록 C.2](https://arxiv.org/pdf/2612.47164v1#page=18)

## 검증 결과

### 어떤 정보를 잘 기억했을까

RoboMME는 16개 과제를 각각 50회씩, 영역별로는 200회씩 평가한다. 카메라 영상과 그리퍼의 피드백으로 알아내야 할 내용은 영역마다 다르다. Counting에서는 시도한 동작이 성공했는지 확인해야 횟수를 올릴 수 있다. Permanence에서는 가려진 물체를 추적한다. Reference에서는 앞서 본 단서를 근거로 대상이나 작업 순서를 정한다. Imitation에서는 다른 주체가 보여 준 움직임을 재현해야 한다. [§§5.2–5.3과 표 3](https://arxiv.org/pdf/2612.47164v1#page=9) · [부록 E.2](https://arxiv.org/pdf/2612.47164v1#page=21)

| RoboMME 시뮬레이션 · success rate | 학습 시연 규모 | Counting | Permanence | Reference | Imitation | 전체 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| PEAR | Zero-shot | 5.0% | 16.0% | 46.0% | 7.0% | 18.5% |
| GPT-6 Astra | Zero-shot | 87.5% | 97.0% | 99.0% | 85.0% | 92.1% |
| LTM-π | 10× | 95.0% | 84.0% | 76.0% | 95.0% | 87.5% |
| WoRV-0 | 10× | 97.0% | 89.0% | 96.5% | 90.0% | 93.1% |

저자들은 RoboMME로 학습한 적 없는 PEAR에 별도의 하위 목표를 주지 않고 같은 800개 episode를 실행했다. 성공한 148회 중 92회가 Reference에서 나왔다. Astra 행은 앞선 연구에서 보고한 zero-shot 결과다. WoRV-0는 이 환경에서 얻은 시연을 약 16,000개 학습하고 745회에 성공했다. Astra보다 1.0%p 높다는 결과를 읽을 때는 두 모델이 이 과제에 필요한 능력을 얻은 과정이 다르다는 점을 감안해야 한다. [표 3](https://arxiv.org/pdf/2612.47164v1#page=9)

학습량이 더 가까운 비교 대상은 LTM-π다. 표에서 10×로 표시한 두 모델 모두 원래 시연 1,600개의 약 열 배를 사용했다. 이 규모에서 WoRV-0는 LTM-π보다 Reference에서 20.5%p 앞섰고 Imitation에서는 5.0%p 뒤졌다. 전체 평균 차이 5.6%p만 보면 이 역전이 드러나지 않는다. 앞서 어떤 물체가 지목됐는지 기억하는 일과 그 물체를 어떻게 움직였는지 재현하는 일에는 서로 다른 능력이 필요하다. 시연 구성, 모델 구조, 행동을 표현하는 방식이 함께 달라서 기억을 직접 써 두는 설계의 효과만 따로 알 수는 없다. [§5.3](https://arxiv.org/pdf/2612.47164v1#page=9)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="ko" %}

같은 Permanence 안에서도 WoRV-0는 VideoUnmaskSwap에서 50회 중 49회, ButtonUnmaskSwap에서는 50회 중 29회에 성공했다. ButtonUnmaskSwap에서만 21회 실패했다. InsertPeg의 실패 17회를 더하면 두 과제가 전체 실패 55회 중 38회를 차지한다. 앞의 덮개 시연을 떠올리면 실패한 영상을 볼 때 확인할 지점이 세 군데 생긴다. 덮개가 움직이는 도중 목표를 놓쳤는지, 덮개를 제대로 고르고도 엉뚱한 곳으로 손을 뻗었는지, 빈 그리퍼를 들어 올렸는지다. 표 12의 success rate만으로는 셋 중 무엇이 원인인지 알 수 없다. [부록 E.2](https://arxiv.org/pdf/2612.47164v1#page=21)

### 직접 알아낸 규칙을 나중에 활용할 수 있을까

Mind2Act World에서 모델은 아무 표시가 없는 버튼을 눌러 보다가 세 번째 버튼을 누르면 슬라이더가 오른쪽으로 움직인다는 사실을 발견한다. 슬라이더가 초기 위치로 돌아가고 새 목표가 나타나면 앞서 알아낸 대응 관계를 이용해 오른쪽으로 움직인다. 위로 이동할 차례에는 기능을 아직 모르는 유일한 버튼인 네 번째 버튼을 눌러 보고 결과를 기록한다. 탐색의 흔적이 화면에서 사라진 뒤에도 학습된 모델은 앞서 알아낸 사실을 행동에 활용했다. [그림 2b](https://arxiv.org/pdf/2612.47164v1#page=3) · [§5.3](https://arxiv.org/pdf/2612.47164v1#page=9)

학습에 쓸 수 있는 시연은 전체 30개 과제 중 28개에서 얻었고, 평가에는 30개 모두를 포함했다. Clean validation의 동일한 900개 환경에서 WoRV-0는 100점 만점에 33.8점, WAX는 16.8점을 받았다. 차이가 가장 큰 곳은 물리적인 조작이 간단한 Mind로 각각 56.7점과 15.0점이다. 지시한 동작을 실행하는 Act는 43.0점과 35.6점이었다. 추론과 실행을 함께 요구하는 Mind2Act 영역에서는 각각 17.7점과 8.3점에 그쳤다. 이 영역이 총점의 절반, 나머지 두 영역이 4분의 1씩을 차지하며 진행 정도에 따라 부분 점수를 준다. 별도로 계산한 WoRV-0의 이진 success rate는 37.6%다. 중간에 취소한 두 시행은 0점으로 집계했다. 표에 함께 나오는 Astra의 31.8점은 별도의 Clean test에서 얻었다. [표 4](https://arxiv.org/pdf/2612.47164v1#page=9) · [부록 E.3](https://arxiv.org/pdf/2612.47164v1#page=22)

### 모델을 덜 호출해서 시간이 줄었을까

| 시뮬레이션 · WoRV-0는 동일한 checkpoint 사용 | WoRV-0 | PEAR-Go | 차이 |
| --- | ---: | ---: | ---: |
| LIBERO · 2,000회 | 1,795회 성공, 89.8% | 76.5% | +13.3%p |
| LIBERO-PRO · 8,000회 | 5,723회 성공, 71.5% | 63.3% | +8.2%p |
| PRO · 목표 유지, 표현 변경 | 87.0% | 73.7% | +13.3%p |
| PRO · 장면 유지, 목표 변경 | 61.9% | 63.0% | −1.1%p |

지시문의 표현을 바꿀 때와 목표 자체를 바꿀 때도 두 모델의 순위가 바뀐다. 표의 마지막 두 행은 8,000회에 포함된 조건이다. 파일명에는 원래 지시문이 남아 있을 수 있어 WoRV-0는 과제 정의에서 바뀐 지시문을 읽는다. PEAR-Go의 success rate는 기존 연구에서 보고한 값이다. [표 5](https://arxiv.org/pdf/2612.47164v1#page=10) · [부록 E.1](https://arxiv.org/pdf/2612.47164v1#page=20)

추론 시간을 잴 때는 두 모델로 같은 과제를 직접 실행했다. Spatial, Object, Goal에서 각각 10개 과제를 골라 위치를 바꾸거나 목표를 바꾼 조건의 첫 시행을 썼다. 실패한 시행까지 총 60회다. 양쪽 모두 prefix caching을 켰다. H100 한 장을 쓴 WoRV-0는 episode당 평균 14.3회 호출로 1,858 token을 생성했고 모델 연산에 6.78초가 들었다. H100 두 장을 쓴 PEAR-Go는 각각 19.5회, 12,466 token, 143.5초였다. 전체 시간 차이의 대부분은 호출 한 번에 각각 0.48초와 7.35초가 걸린 데서 온다. [표 6](https://arxiv.org/pdf/2612.47164v1#page=10)

WoRV-0는 입력 token의 93.8%에서 계산 결과를 재사용했고 다음 token 후보를 한 번에 최대 3개까지 검증할 수 있었다. [PEAR-Go는 전체 이력을 유지하는 설정](/paper/p/2612.29072/)에 reasoning effort를 xhigh로 두었다. 양쪽 모두 입력 처리부터 decoding까지 쟀고, prompt를 token으로 나누는 시간은 WoRV-0에서만 포함했다. 시뮬레이션 시간은 제외했다. 두 방식의 inference 설정 전체를 비교했으므로 같은 모델이 다음 관측 시점을 스스로 정할 때 호출을 얼마나 줄일 수 있는지는 따로 확인해야 한다. [부록 C.3](https://arxiv.org/pdf/2612.47164v1#page=18)

## 추가 분석

필자라면 물체를 들어 올리다 놓칠 수 있는 과제에서 손가락이 멈춘 시점과 파지가 유지된다는 근거가 처음 보인 시점을 시연에 따로 표시하겠다.

**한계(저자).** Mind2Act World에서는 inference 동안 시간이 멈추지만, 실제 환경에서는 다음 명령을 기다리는 사이에 목표물이 계속 움직인다. [§6](https://arxiv.org/pdf/2612.47164v1#page=11)

**확인 제안.** 같은 checkpoint와 executor를 쓰고 일찍 호출하는 조건도 유지한 채 동일한 초기 상태마다 고정 간격으로 확인할 때와 모델이 기한을 정할 때를 비교해 보자. 측정한 decoding 시간만큼 물리 시뮬레이션을 계속 진행하면서 호출 횟수, 빈손으로 들어 올린 횟수와 재시도에 성공한 횟수를 기록하면 된다.

### 관련 논문

- [Reflex-RUA가 삽입을 끝냈거나 도중에 막힌 듯한 순간을 영상으로 판정해 상위 planner를 다시 부르는 방식](/paper/p/2612.47935/)
