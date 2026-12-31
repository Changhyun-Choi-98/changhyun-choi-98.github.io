---
layout: paper-brief
nav_exclude: true
section: paper
title: "Reflex-RUA: Fast and Cost-Effective Robot Use Agents via Co-Evolved Wrappers and Mixture-of-Policies"
description: "When should a robot call its planner back? In RoboDojo, the Reflex-RUA judge cut mean time from 18.51 to 15.88 minutes, with simulation paused during API calls."
paper_id: arxiv:2612.47935
permalink: /paper/p/2612.47935/
comment_id: paper-2612.47935
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Weifeng Lin", "Xuecheng Wu", "Ruiqi Yan", "Chaojun Ni", "Haotian Hou", "Ganlong Zhao", "Yuning Zhang", "Yufei Liu", "Hao Li", "Huangxuan Lin", "Xuanyao Tian", "Yitao Huang", "Siyuan Huang", "Jianbo Liu", "Xiaogang Wang", "Hongsheng Li"]
affiliations: ["MMLab, CUHK", "Shanghai Jiao Tong University", "Peking University", "ACE Inc."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.47935v1
aliases: ["Reflex-RUA", "ReflexWAM", "Reflex-RUA-Turbo", "Reflex-RUA-Flash"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.47935v1
summary: "Reflex-RUA lets a small video model decide when a large planner should look again. In RoboDojo simulation, this raised Turbo’s success rate from 75.7% to 80.1% and cut mean episode time by 2.63 minutes compared with letting the planner set a deadline."
summary_ko: "Reflex-RUA는 상위 planner가 장면을 다시 볼 시점을 작은 영상 모델에 맡긴다. RoboDojo simulation에서 planner가 직접 재확인 시점을 정할 때보다 Turbo의 success rate가 75.7%에서 80.1%로 올랐고, episode당 평균 시간은 2.63분 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.failure-detection, contribution.method, contribution.system, contribution.model, artifact.policy, artifact.training-recipe, system.rua, goal.success-improvement, goal.compute-efficiency, goal.inference-acceleration]
featured_tags: [system.rua, family.wam, execution.event-triggered-control, agent.failure-recovery, bench.robodojo]
conditions:
  - label: "Reflex-RUA-Turbo · persistent GPT-6.3 Astra session and free choice of branch · RoboDojo RGB-only, 42 tasks"
    source: "§§3.1–3.3, Fig. 2, §5.1, Tables 1–3 and Fig. 5"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.wam, family.vlm, role.planner, role.router, role.verifier, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.episodic-memory, agent.failure-recovery, agent.self-verification, modality.language, cameraview.multi-view, armcount.bimanual, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, bench.robodojo, evalenv.simulation, evalcoverage.multi-task-evaluation, scenario.long-horizon, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input]
      - [modality.proprioception, origin.simulated, use.policy-input, use.planner-input]
  - label: "Reflex-RUA-Flash · cached prefix and fast branch first · RoboDojo RGB-only, 42 tasks"
    source: "§§3.1–3.3, Fig. 2, §5.1, Tables 1–2 and Fig. 5"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.wam, family.vlm, role.planner, role.verifier, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, acceleration.caching, modality.language, cameraview.multi-view, armcount.bimanual, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, bench.robodojo, evalenv.simulation, evalcoverage.multi-task-evaluation, scenario.long-horizon, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input]
      - [modality.proprioception, origin.simulated, use.policy-input, use.planner-input]
  - label: "ReflexWAM · Wan2.2-TI2V-5B video expert and ActionDiT · multi-robot pretraining and supervised adaptation"
    source: "§3.2.1, Fig. 4, §§4.3 and 5.1.1"
    tags: [methodrole.proposed-method, family.wam, family.action-model, role.executor, lineage.pretrained, adapt.module-addition, mechanism.flow-matching, backbone.dit, inference.multi-step, taskgen.video-prediction, action.cartesian-delta, action.gripper-command, execution.action-chunking, modality.language, modality.proprioception, modality.rgb, trainstage.pretraining, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-domain-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.real-world-data, datasource.simulation-data, resourcerole.training-source, bench.robodojo, bench.robocasa365, bench.robotwin-2-0, annotation.language-instruction, annotation.action-label, dataunit.episode, dataunit.video-clip, repro.hyperparameters]
  - label: "Slow branch · multi-view point queries, sparse poses and cuRobo planning"
    source: "§3.2.2, Fig. 2, §5.1.2"
    tags: [methodrole.proposed-method, topic.3d-perception, agent.tool-use, system.task-and-motion-planning, role.planner, armcount.bimanual, cameraview.multi-view, frame.world-frame, action.cartesian-pose, action.gripper-command, scenario.tabletop, bench.robodojo, evalenv.simulation]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Advisor · Qwen3.5-9B language backbone, rank-8 LoRA · suggestions from eight sources"
    source: "§3.3.1, Fig. 4c, §§4.3 and 5.1.1"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, agent.subgoal-planning, learning.supervised-learning, trainstage.fine-tuning, adapt.lora, dataunit.episode, annotation.language-instruction, modality.rgb, modality.language, datasource.real-world-data, datasource.simulation-data, repro.hyperparameters]
  - label: "Fast judge · Intern-Decision-4B trained on eight-frame clips from six sources, including synthetic stalls"
    source: "§3.3.2, Fig. 4c, §§4.3 and 5.1.1"
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, role.verifier, learning.supervised-learning, trainstage.fine-tuning, inference.single-step, taskgen.classification, dataunit.video-clip, annotation.success-label, modality.language, datasource.simulation-data, datasource.real-world-data, collectionmethod.synthetic-generation, execution.event-triggered-control]
    sensors:
      - [modality.rgb, use.verifier-input]
  - label: "Offline harness revision and wrapper retraining · separate internal simulations"
    source: "Fig. 2b, §3.4 and §6"
    tags: [methodrole.proposed-method, collectionmethod.policy-rollouts, datasource.simulation-data, annotation.pseudo-label, annotation.language-instruction, dataunit.trajectory, agent.self-verification, trainstage.fine-tuning, protocol.closed-loop-rollout, learning.supervised-learning]
  - label: "Subtask annotation · simulated pen holder demonstration"
    source: "Fig. 3a and §§4.1–4.3"
    tags: [methodrole.proposed-method, resourcerole.training-source, dataunit.video-clip, dataunit.episode, dataquality.label-quality, annotation.language-instruction, annotation.pseudo-label, datasource.robot-demonstrations, datasource.simulation-data, armcount.bimanual, task.grasping, task.pick-and-place, task.insertion, scenario.multi-stage]
  - label: "Subtask annotation · real seasoning demonstration"
    source: "Fig. 3a and §§4.1–4.3"
    tags: [methodrole.proposed-method, resourcerole.training-source, dataunit.video-clip, dataunit.episode, dataquality.label-quality, annotation.language-instruction, annotation.pseudo-label, datasource.robot-demonstrations, datasource.real-world-data, task.pick-and-place, task.pouring, scenario.multi-stage]
  - label: "Turbo (a) · no slow branch for 3D waypoint control"
    source: "Table 3 and §5.3"
    tags: [methodrole.ablation, probe.controlled-ablation, bench.robodojo, evalenv.simulation, family.wam, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
  - label: "Turbo (b) · no advisor for instruction phrasing"
    source: "Table 3 and §5.3"
    tags: [methodrole.ablation, probe.controlled-ablation, bench.robodojo, evalenv.simulation, family.wam, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
  - label: "Turbo (c) · GPT-6.3 Astra schedules each review within eight seconds"
    source: "Table 3 and §5.3"
    tags: [methodrole.ablation, probe.controlled-ablation, bench.robodojo, evalenv.simulation, family.wam, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
  - label: "RoboProbe and HexaShell · matched GPT-6.3 Astra for token and time comparisons"
    source: "Table 2 and §5.2"
    tags: [methodrole.baseline, probe.matched-baseline, bench.robodojo, evalenv.simulation, family.vlm, protocol.closed-loop-rollout, metric.cycle-time]
  - label: "HexaShell · GPT-6.2 Astra, four dimensions of RoboDojo"
    source: "Table 1, 4D Avg."
    tags: [methodrole.baseline, system.code-as-policy, family.vlm, bench.robodojo, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "RoboProbe · GPT-6 Astra, five dimensions of RoboDojo"
    source: "Table 1, All"
    tags: [methodrole.baseline, family.vlm, bench.robodojo, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Standalone VLAs · GR00T N1.7 and π0.5"
    source: "Table 1, All"
    tags: [methodrole.baseline, family.vla, modelname.gr00t-n1-7, modelname.pi0-5, bench.robodojo, evalenv.simulation, metric.success-rate, metric.task-score]
  - label: "Standalone WAMs · OpenWAM-α, VPP2 and Motubrain 2.0"
    source: "Table 1, All"
    tags: [methodrole.baseline, family.wam, bench.robodojo, evalenv.simulation, metric.success-rate, metric.task-score]
figures:
  - image: /paper/p/2612.47935/images/figure-2.png
    alt:
      en: "A local advisor and judge exchange observations with System 2 above two loops for revising the harness and retraining the models."
      ko: "위에는 advisor와 judge가 System 2에 정보를 보내는 경로, 아래에는 실행 기록으로 harness를 고치고 두 모델을 다시 학습하는 과정이 있다."
    caption:
      en: "Follow the arrows from the three cameras. The judge watches the fast policy, while System 2 checks the result of a waypoint move directly. The updates in panel b happen between rounds."
      ko: "카메라 세 대에서 출발하는 화살표를 따라가자. Fast policy는 judge가 살피고 waypoint 이동 결과는 System 2가 직접 확인한다. 아래 b의 갱신은 실행을 마친 뒤 다음 실험 전에 이뤄진다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.47935v1#page=4
  - image: /paper/p/2612.47935/images/figure-3.png
    alt:
      en: "A simulated robot puts markers in a holder and a real robot adds seasoning, each shown in four annotated subtasks."
      ko: "Simulation의 마커 정리와 실물 로봇의 양념 넣기 시연을 각각 네 subtask로 나눈 예시."
    caption:
      en: "Compare subtasks 2 and 3 in the simulated example. Only the marker changes. Both instructions keep the other hand on the holder."
      ko: "Simulation 예시의 두 번째와 세 번째 지시에서 마커 색만 바뀐다. 두 번 모두 다른 손으로 펜꽂이를 계속 잡고 있어야 한다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.47935v1#page=6
  - image: /paper/p/2612.47935/images/figure-5.png
    alt:
      en: "Stacked bars show the share of episode time spent on System 2 calls, each branch, the wrapper and other work."
      ko: "두 모드에서 System 2 호출과 두 실행 경로, wrapper 등이 차지한 시간 비중을 나눈 가로 막대."
    caption:
      en: "Each bar spans a different episode duration. The pink segment includes System 2 decisions for the slow branch and occupies 83% of Turbo time and 70% of Flash time."
      ko: "두 막대가 나타내는 전체 시간은 서로 다르다. 분홍색에는 slow branch에서 System 2가 결정한 시간도 들어간다. Turbo의 83%, Flash의 70%가 이 구간이다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.47935v1#page=10
---

## At a Glance

- **Problem.** A planner can ask a robot to insert a marker and forget to say which hand must keep holding the cup. Calling the planner back at every movement makes even a correct instruction expensive.
- **Contribution.** Reflex-RUA uses one local model to suggest a subtask and another to decide when the large planner should check the result.
- **Novelty.** The planner can let a world-action model handle both hands or specify a few poses in 3D. Its decisions about the wording and outcome later teach the two local models.
- **Evidence.** On 42 simulated RoboDojo tasks, switching from planner deadlines to the local judge raised Turbo’s average success rate from 75.7% to 80.1%. Mean time fell from 18.51 to 15.88 minutes per episode.
- **Limitation.** The clock keeps running while the planner answers, but the simulator stops. A marker slipping from a physical gripper could keep moving throughout that wait.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What should the left hand do during the second insertion?

The left hand lifts an orange pen holder off the table. The right hand puts a purple marker in it, then a light blue one. Only then does the left hand put the holder down. Try writing an instruction for the third step from the image at the end of the second. “Put in the blue marker” identifies the next object but leaves the support provided by the other hand implicit. The authors preserve that requirement in both insertion instructions. [Fig. 3a](https://arxiv.org/pdf/2612.47935v1#page=6) · [§3.3.1](https://arxiv.org/pdf/2612.47935v1#page=5)

{% assign example = page.figures[1] %}
{% include paper-figure.html figure=example lang="en" %}

The figure shows how the authors label a simulated demonstration. It supplies the sequence of actions. We can use the rules in Section 3 to work through a decision in that sequence, even though the paper gives no record of individual model calls for this scene.

Start just after the lift. The advisor, a local Qwen3.5-9B vision-language model, sees the overall goal, the initial image and the completed lift with its final image. It proposes wording like the second label, asking the robot to keep holding the container while the right hand inserts the purple marker. The authors trained the advisor to predict the next instruction in the vocabulary familiar to the action policy. The planner, GPT-6.3 Astra or System 2 (S2), sees this suggestion alongside current views, robot state and verified progress. S2 can revise the instruction or choose a different move. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [§3.3.1](https://arxiv.org/pdf/2612.47935v1#page=5)

### From the instruction to 40 control steps

On the fast branch, ReflexWAM predicts both a short video of what might happen next and a sequence of robot actions. The video helps the action model choose motions. The cameras will supply fresh evidence of what actually happened. Here is one prediction cycle. [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=4) · [§5.1.1](https://arxiv.org/pdf/2612.47935v1#page=8)

| Stage | What the policy carries forward |
| --- | --- |
| Observe | The head and both wrists supply RGB views at 384 × 320. The policy also gets the subtask text, normalized robot state and a learned vector identifying the robot. |
| Recall | Two compressed visual representations precede the video sequence. One preserves the initial scene and one covers the last 1.6 seconds. The model randomly drops each independently during training. |
| Predict video | A video expert initialized from Wan2.2-TI2V-5B takes six denoising steps from noise. The memory and current frame stay fixed. The video autoencoder and text encoder are frozen. |
| Predict actions | For four more steps, future video and action tokens attend to each other. The action expert is a 30-layer diffusion Transformer trained from a random initialization. |
| Execute | The policy converts the resulting 40 × 41 action array back to the robot’s units and available channels. At 25 Hz the prediction covers 1.6 seconds. |

Each arm gets 16 channels for changes in pose, gripper commands and hand motion. Nine cover base velocity, waist and head. A mask marks the channels absent on a given robot. The authors train with flow matching to recover future video and the corresponding actions from noise. They give the denoising schedule but leave the exact loss weights, frame for the pose changes and number of actions executed before each fresh prediction unspecified. In particular, a 40-step prediction need not occupy an entire subtask. [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=4)

### Why two completion signals can still leave the arm moving

While the robot works on the purple marker, a separate Intern-Decision-4B model reads the latest eight frames, overall goal and current instruction. One forward pass scores three alternatives at a single decision token. B means unfinished, so the policy continues. A suggests completion. C suggests failure or a stall. The judge normally checks every ten control steps, or 400 milliseconds. The first A or C shortens the next interval to 200 milliseconds. [Fig. 2a](https://arxiv.org/pdf/2612.47935v1#page=4) · [§3.3.2](https://arxiv.org/pdf/2612.47935v1#page=5)

Suppose the judge reports A twice while the purple marker is still descending. The second A asks S2 to inspect a recent clip without seeing the scores. If S2 sees the marker still moving into place and returns progress, ReflexWAM continues inserting the purple marker. The advisor has no completed insertion to add to its history yet. Two successive C predictions also call for review. The paper leaves the handling of a mixed A and C pair unclear. [§3.3.2, pp. 5–6](https://arxiv.org/pdf/2612.47935v1#page=5)

An inconclusive review also resumes the fast policy. A pass adds the completed subtask and its final view to the history, so the advisor can suggest the light blue marker next. A fail lets S2 replan or take control. The difference between a warning and a verdict matters in practice. In [the FMSA milk-carton example, a fresh view overturned an empty-gripper alarm](/paper/p/2612.26338/). Here even a pair of completion signals leaves the final decision with S2. [§§3.3–3.4](https://arxiv.org/pdf/2612.47935v1#page=6)

### How could the planner take over?

Suppose the marker catches on the rim. S2 can pick a pixel in a calibrated head or wrist view. The slow branch searches current and recently buffered views for the same point, then triangulates a location in world coordinates. If it cannot find a reliable match, it intersects the camera ray with the tabletop. Think back to the lifted holder. A point on its rim is above that plane, so the fallback alone cannot establish the height needed for insertion. [§3.2.2](https://arxiv.org/pdf/2612.47935v1#page=5)

S2 uses the estimated points, images and robot state to send a short list of target poses and gripper states for each arm. The motion planner cuRobo checks workspace limits, clearance above the table and collisions between robot parts. It can chain several motions, with a visual check before contact. S2 gets the status or a planning failure and reviews updated observations. Both branches share progress and robot state. After the last insertion the robot still has to set the holder down. The loop ends when the goal is met or time runs out. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [§3.2.2](https://arxiv.org/pdf/2612.47935v1#page=5)

### What becomes of the premature A?

A model learning to check an insertion needs to see when that insertion ends. The authors first ask Qwen3.7-Plus to suggest boundaries in demonstration videos. They measure the fraction of grayscale pixels changing above a threshold from one frame to the next and move candidate boundaries toward nearby pauses. They discard proposals they cannot align and merge duplicates. A caption for each clip uses the goal, starting frame, episode overview and previous end state. The final assembly keeps placement separate from arm withdrawal. A second model checks for omissions, order, invented events, instruction fit, plausible timing and visible evidence. All six checks must pass for automatic acceptance. [Eq. 1 and §4.1](https://arxiv.org/pdf/2612.47935v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.47935v1#page=8)

Across eight sources, 70,700 episodes with existing labels and 117,600 newly annotated episodes yield 1.56 million subtasks. Their median duration is 4.7 seconds against 60.8 seconds for whole episodes. ReflexWAM pretraining spans 10,700 hours from twelve sources, aligning 5 Hz video with 1.6-second action chunks. Where both instructions exist, sampling favors subtasks over whole goals two to one. Supervised fine-tuning uses benchmark demonstrations. The real-world share of 87.6% applies specifically to the 2,010 hours the annotation pipeline processed. [Fig. 4](https://arxiv.org/pdf/2612.47935v1#page=7) · [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.47935v1#page=8)

The advisor uses all eight sources and rank-8 LoRA on the language backbone, keeping the visual encoder and projector frozen. The judge uses 161,100 episodes from six sources. A failed episode can supply both an earlier B and a final C, making the background a poor clue to the answer. Repeating earlier frames at the end of a successful clip simulates a stall. Cross-entropy at the decision token trains the language backbone for one epoch with the visual encoder frozen. [§3.3](https://arxiv.org/pdf/2612.47935v1#page=5) · [§5.1.1](https://arxiv.org/pdf/2612.47935v1#page=8)

Between rounds, the premature A in our example would receive a B training label because S2 returned progress. Pass maps to A, fail to C and inconclusive contributes no label. S2 also supplies approved or corrected wording. Both models continue training on a balanced mix of original examples and rollout data. Separately, an external agent inspects failures and revises planning, review and recovery instructions, tracking which diagnoses helped. Changes must improve closed-loop performance without regressions on existing tasks in internal simulations isolated from RoboDojo evaluation. ReflexWAM stays frozen during this process. [§3.4](https://arxiv.org/pdf/2612.47935v1#page=6) · [§6](https://arxiv.org/pdf/2612.47935v1#page=10)

## Evidence

### Who sets the next review time?

Both modes use the RGB-only Agent Track rules in RoboDojo simulation. The robot has calibrated head and wrist views and proprioception. It gets neither simulator depth nor fingertip force. The paper specifies two arms and gripper commands but leaves the hardware model and trial counts per task unspecified. A one-hour wall-clock budget includes S2 latency. Runtime excludes resets. [§5.1](https://arxiv.org/pdf/2612.47935v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.47935v1#page=9)

The authors first average tasks within each dimension, then give each dimension equal weight. Generalization has 12 tasks, Precision 8, Long-Horizon 8, Memory 6 and Open-Vocabulary 8. Memory thus counts just as much as Generalization. Success rate tracks completion, while the separate progress score also reflects partial progress. Both columns below cover all 42 tasks. [Tables 1–2](https://arxiv.org/pdf/2612.47935v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.47935v1#page=10)

| RoboDojo simulation · GPT-6.3 Astra | Success | Progress | API cost per episode | Minutes per episode |
| --- | ---: | ---: | ---: | ---: |
| Turbo (a) without slow control | 29.8% | 34.4 | $0.84 | 9.74 |
| Turbo (b) without advisor | 72.3% | 76.0 | $3.40 | 16.27 |
| Turbo (c) with planner deadlines | 75.7% | 79.4 | $3.73 | 18.51 |
| Full Turbo | 80.1% | 83.5 | $3.42 | 15.88 |
| Flash | 71.5% | 77.6 | $1.52 | 11.91 |

In variant (c), S2 still checks the result. It chooses a review deadline of at most eight seconds for each ReflexWAM call. Full Turbo keeps the same planner, advisor and two execution branches, and lets the local judge trigger review. Success rises by 4.4 percentage points while the mean episode takes 2.63 fewer minutes and costs $0.31 less. This comparison tests who schedules the review. It leaves open how much of the gain comes from detecting completion early, recognizing stalls or filtering a single false alarm. [§5.3](https://arxiv.org/pdf/2612.47935v1#page=10)

Restoring the advisor adds 7.8 points at a cost of two cents more per episode. Losing the slow branch costs 50.3 points, even with both local models present. That branch can handle difficult geometry from the start as well as rescue failed attempts, so the gap covers both uses. The table gives no separate estimate for recovery alone or for the offline updates. [Table 3](https://arxiv.org/pdf/2612.47935v1#page=10)

### How can two agents spend 1.28 million tokens at different prices?

Turbo keeps an entire episode in a single session and can start with either branch. Flash reuses a cached prompt prefix, sends brief updates and tries ReflexWAM first. Only execution errors, confirmed failures or unresolved stalls open the slow branch. Flash saves 3.97 minutes per episode and loses 8.6 points overall. On Long-Horizon tasks success falls from 78.4% to 62.8%, while Memory moves from 94.6% to 95.2%. Routing and context both change, so the comparison cannot assign that pattern to either choice alone. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [Tables 1–2](https://arxiv.org/pdf/2612.47935v1#page=9)

Table 2 gives [HexaShell, which can move a wrist to measure a target again](/paper/p/2610.23479/), and Turbo the same GPT-6.3 Astra backbone. Each uses 1.28 million tokens per episode at the reported precision. Turbo has 0.98 million cached input tokens against 0.76 million for HexaShell. At the authors’ rates, a million cached input tokens cost $0.40, fresh input $8 and output $40. The mix matters. The reported estimates are $3.42 for Turbo and $5.02 for HexaShell. They cover API charges and leave the cost of local inference and training out. [Table 2](https://arxiv.org/pdf/2612.47935v1#page=9)

The success comparison has a different scope. Table 1 lists HexaShell with GPT-6.2 Astra and no Open-Vocabulary result. On the four shared dimensions covering 34 tasks, HexaShell scores 87.5% success against 81.8% for Turbo. Pairing that gap with the API savings would mix two experiments. [Table 1](https://arxiv.org/pdf/2612.47935v1#page=9)

{% assign time_chart = page.figures[2] %}
{% include paper-figure.html figure=time_chart lang="en" %}

S2 calls consume about 13.2 minutes of a Turbo episode and 8.3 minutes of a Flash episode, multiplying the reported means by the rounded shares. The simulator pauses during those calls. A fast local check every 400 milliseconds tells us when the system can notice a problem. It tells us little about when a physical arm could act on a correction. [Fig. 5 and §6](https://arxiv.org/pdf/2612.47935v1#page=10)

## Further Analysis

For a robot transferring several objects, I would record the first warning, the request for review and the final verdict separately so that premature completion claims remain useful training examples. [§3.4.2](https://arxiv.org/pdf/2612.47935v1#page=6)

**Limitation (authors).** Objects can move during a remote call, and calibration drift or occlusion can compromise the next 3D query. [§6](https://arxiv.org/pdf/2612.47935v1#page=10)

**Proposed check.** Replay the same initial scenes with physics running through matched response delays and compare planner deadlines with the two-signal rule. Measure completed insertions, unnecessary reviews and the distance the holder moves between the triggering image and the next command.

### Related Papers

- [How LazyRUA uses a new destination measurement to continue without calling the planner](/paper/p/2612.42814/)
- [How LiveRUA brakes a physical arm while keeping the gripper closed during an interruption](/paper/p/2612.34811/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Planner가 마커를 넣으라고 지시하면서 어느 손으로 펜꽂이를 계속 잡아야 하는지 빠뜨릴 수 있다. 지시가 정확해도 동작마다 planner를 다시 부르면 대기 시간과 비용이 커진다.
- **기여.** Reflex-RUA는 작은 모델 두 개에 역할을 나눠 준다. 하나는 다음 subtask의 지시문을 제안하고 다른 하나는 상위 planner가 결과를 확인할 시점을 고른다.
- **Novelty.** Planner는 양손 동작을 world-action model에 맡기거나 직접 3D 공간에서 목표 자세 몇 개를 정한다. 실행 중에 검토한 지시문과 판정 결과는 이후 두 모델을 다시 학습할 때 쓴다.
- **검증.** RoboDojo simulation 42개 과제에서 재확인 시점을 planner가 정할 때보다 작은 판정기에 맡겼을 때 Turbo의 평균 success rate가 75.7%에서 80.1%로 올랐다. Episode당 시간은 18.51분에서 15.88분으로 줄었다.
- **한계.** Planner의 응답을 기다리는 시간도 측정하지만 그동안 simulator는 멈춘다. 실물 gripper에서 미끄러지기 시작한 마커는 답이 올 때까지 계속 움직일 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 두 번째 마커를 넣는 동안 왼손은 무엇을 해야 할까?

왼손으로 주황색 펜꽂이를 탁자에서 들어 올린다. 오른손으로 보라색 마커를 넣고 이어서 하늘색 마커를 넣는다. 그제야 왼손으로 펜꽂이를 내려놓는다. 두 번째 장면의 마지막 사진을 보고 세 번째 동작을 지시해 보자. “하늘색 마커를 넣어”라고 하면 다음 물체는 분명해도 펜꽂이를 받치고 있던 왼손을 어떻게 해야 할지는 드러나지 않는다. 저자들은 마커를 넣는 두 지시에 펜꽂이를 계속 잡으라는 조건을 모두 남겼다. [Fig. 3a](https://arxiv.org/pdf/2612.47935v1#page=6) · [§3.3.1](https://arxiv.org/pdf/2612.47935v1#page=5)

{% assign example = page.figures[1] %}
{% include paper-figure.html figure=example lang="ko" %}

이 그림은 저자들이 simulation 시연을 어떻게 나누고 지시문을 붙였는지 보여준다. 동작 순서는 그림에서 확인할 수 있다. 이 장면에서 모델을 호출할 때마다 어떤 응답이 돌아왔는지는 공개하지 않았다. 다음은 그림 속 동작에 3절의 실행 규칙을 적용해 본 예다.

왼손이 펜꽂이를 막 들어 올린 시점으로 돌아가자. 로컬에서 실행하는 vision-language model인 Qwen3.5-9B가 advisor를 맡는다. 전체 목표와 처음 장면, 이미 끝낸 동작인 ‘펜꽂이 들어 올리기’와 그 마지막 장면을 받는다. 그림의 두 번째 지시처럼 펜꽂이를 잡은 채 오른손으로 보라색 마커를 넣으라는 문장을 제안할 수 있다. 저자들은 하위 action policy가 학습 때 접한 표현으로 다음 지시를 예측하도록 advisor를 훈련했다.

상위 planner인 GPT-6.3 Astra를 논문에서는 System 2(S2)라고 부른다. S2는 이 제안과 함께 지금 카메라에 보이는 장면, 로봇 상태, 어디까지 끝났는지 확인한 기록을 받는다. 표현을 다듬어 실행을 맡길 수도 있고 다음 동작부터 다시 정할 수도 있다. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [§3.3.1](https://arxiv.org/pdf/2612.47935v1#page=5)

### 한 문장이 40개 제어 명령으로 바뀌는 과정

빠른 실행 경로인 fast branch를 고르면 ReflexWAM이 짧은 미래 영상과 일련의 로봇 동작을 함께 예측한다. 미래 영상은 action model이 동작을 정할 때 참고한다. 실제로 마커가 들어갔는지 확인할 때는 카메라로 새로 관측한 영상을 쓴다. 한 번의 예측 과정을 정리하면 다음과 같다. [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=4) · [§5.1.1](https://arxiv.org/pdf/2612.47935v1#page=8)

| 단계 | 입력과 처리 과정 |
| --- | --- |
| 관측 | 머리와 양쪽 손목 카메라에서 384 × 320 RGB 영상을 받는다. 현재 subtask 지시문, 정규화한 로봇 상태, 기종을 나타내는 학습된 벡터도 함께 넣는다. |
| 기억 | 영상 시퀀스 앞에 처음 장면과 직전 1.6초 영상을 각각 압축한 표현 두 개를 붙인다. 학습할 때는 각각을 독립적으로 무작위로 빼기도 한다. |
| 영상 예측 | Wan2.2-TI2V-5B에서 출발한 video expert가 노이즈에서 시작해 여섯 번 denoising한다. 이때 기억과 현재 프레임은 고정한다. Video autoencoder와 text encoder의 가중치도 학습 중 고정한다. |
| 동작 예측 | 네 번 더 denoising하면서 미래 영상과 action token이 양방향으로 서로를 참조한다. Action expert는 무작위로 초기화해 학습한 30층 diffusion Transformer다. |
| 실행 | 40 × 41 크기의 action 배열을 해당 로봇의 제어 단위와 사용 가능한 채널에 맞게 되돌린다. 25 Hz로 40스텝이므로 1.6초에 해당한다. |

한쪽 팔에 배정한 16개 채널은 자세 변화량과 gripper 명령, 손 동작을 담는다. 나머지 9개 채널은 이동 베이스의 속도와 허리, 머리에 쓴다. 기종에 따라 없는 채널에는 mask를 씌운다. 저자들은 노이즈에서 미래 영상과 그에 대응하는 동작을 복원하도록 flow matching으로 학습했다. Denoising 횟수는 공개했지만 정확한 loss 가중치, 자세 변화량의 기준 좌표계, 몇 개의 명령을 실행한 뒤 새로 예측하는지는 밝히지 않았다. 한 번에 예측하는 40스텝과 한 subtask를 끝내는 데 걸리는 시간은 구분해야 한다. [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=4)

### 완료 신호가 두 번 나와도 같은 마커를 계속 넣는 이유

로봇이 보라색 마커를 옮기는 동안 별도 모델 Intern-Decision-4B가 최근 8프레임과 전체 목표, 현재 지시를 읽는다. 이 모델이 fast judge다. 한 번의 forward pass로 판정용 token 하나에서 세 가지 결과의 점수를 계산한다. B는 아직 끝나지 않았으니 동작을 계속하라는 뜻이다. A는 완료, C는 실패나 정체를 뜻한다. 평소에는 제어 10스텝마다, 즉 400 ms마다 확인하다가 A나 C가 처음 나오면 다음 확인까지 간격을 200 ms로 좁힌다. [Fig. 2a](https://arxiv.org/pdf/2612.47935v1#page=4) · [§3.3.2](https://arxiv.org/pdf/2612.47935v1#page=5)

보라색 마커가 내려가는 도중에 judge가 두 번 연속 A를 냈다고 하자. 두 번째 A가 나오면 S2가 judge의 점수를 보지 않고 최근 영상을 살핀다. 마커가 아직 안쪽으로 들어가는 중이라서 S2가 progress로 판정하면 ReflexWAM은 보라색 마커를 넣는 동작을 계속한다. Advisor의 완료 이력에도 마커를 넣었다는 기록은 아직 들어가지 않는다. C가 두 번 연속 나와도 S2가 확인한다. A와 C가 하나씩 섞여 나왔을 때의 처리는 원문만으로는 분명하지 않다. [§3.3.2, pp. 5–6](https://arxiv.org/pdf/2612.47935v1#page=5)

확실히 판단하기 어려워 S2가 inconclusive를 반환해도 fast branch를 재개한다. Pass가 나오면 그때 완료한 subtask와 마지막 영상을 이력에 추가한다. 이제 advisor가 다음 대상으로 하늘색 마커를 제안할 수 있다. Fail이라면 S2가 계획을 고치거나 직접 제어에 나선다. [FMSA의 우유팩 실험에서도 gripper가 비었다는 경보를 새 영상으로 확인하자 실제로는 우유팩을 잡고 있었다.](/paper/p/2612.26338/) Reflex-RUA에서는 완료 신호가 두 번 이어진 뒤에도 최종 판단을 S2에 맡긴다. [§§3.3–3.4](https://arxiv.org/pdf/2612.47935v1#page=6)

### 마커가 펜꽂이 모서리에 걸렸다면?

이 경우 S2는 머리나 손목의 보정된 카메라 영상에서 픽셀 하나를 지정할 수 있다. 느린 실행 경로인 slow branch가 다른 카메라의 현재 영상과 최근 저장한 영상에서 같은 지점을 찾는다. 대응점을 찾으면 삼각측량으로 world frame에서의 3D 좌표를 구한다. 일치 여부가 불확실하면 해당 픽셀을 지나는 카메라 광선과 탁자 평면이 만나는 점을 쓴다. 왼손이 펜꽂이를 들어 올렸다는 사실을 떠올려 보자. 모서리는 탁자보다 높다. 광선과 탁자의 교점만으로는 마커를 넣을 높이를 알아낼 수 없다. [§3.2.2](https://arxiv.org/pdf/2612.47935v1#page=5)

S2는 좌표 추정치와 영상, 로봇 상태를 바탕으로 양팔이 거쳐 갈 목표 자세와 gripper 상태를 몇 개씩 정한다. Motion planner인 cuRobo가 작업 범위를 벗어나거나 탁자에 너무 가까워지는지, 로봇 각 부분이 서로 부딪히는지 검사한다. 한 번의 호출로 동작 여러 개를 잇다가 접촉 직전에 멈춰 영상을 확인할 수도 있다. S2는 실행 상태나 경로 계획 실패를 전달받고 새 관측으로 결과를 검토한다.

두 경로를 오가도 로봇 상태와 확인한 진행 기록은 이어진다. 마지막 마커를 넣은 뒤에도 펜꽂이를 내려놓는 일이 남아 있다. 전체 목표를 달성하거나 허용 시간이 끝날 때까지 이 과정을 반복한다. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [§3.2.2](https://arxiv.org/pdf/2612.47935v1#page=5)

### 너무 일찍 나온 A는 다음 학습에서 어떻게 바뀔까?

마커 넣기가 끝났는지 판정하려면 학습 영상에서도 그 동작이 끝나는 지점을 찾아야 한다. 먼저 Qwen3.7-Plus가 시연을 나눌 만한 시점을 제안한다. 저자들은 흑백 영상에서 직전 프레임보다 밝기가 기준 이상 달라진 픽셀의 비율을 구한다. 이 값이 한동안 낮게 유지되면 움직임이 잠시 멎었다고 보고 근처 후보를 그 구간에 맞춘다. 맞출 수 없는 후보는 버리고 같은 구간으로 모인 후보는 합친다.

각 영상 조각을 설명할 때는 전체 목표와 첫 장면, 시연 전반에서 고른 프레임, 직전 조각의 마지막 상태를 함께 제공한다. 마지막에 지시문을 조립할 때 물체를 놓는 동작과 팔을 빼는 동작은 구분한다. 별도 모델이 누락, 순서 오류, 없던 사건의 추가, 지시와의 일치, 시간상 타당성, 눈으로 확인할 수 있는지를 점검한다. 여섯 항목을 모두 통과해야 자동으로 채택한다. [식 1과 §4.1](https://arxiv.org/pdf/2612.47935v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.47935v1#page=8)

8개 출처에서 기존에 라벨이 있던 episode 70,700개와 새로 주석을 단 117,600개를 합쳐 subtask 156만 개를 얻었다. 전체 episode 길이의 중앙값은 60.8초, subtask는 4.7초다. ReflexWAM 사전학습에는 12개 출처의 영상 10,700시간을 쓰고 5 Hz 영상에 1.6초짜리 action chunk를 맞췄다. 두 종류의 지시가 모두 있으면 subtask와 전체 목표를 2 대 1로 뽑는다. 이후 각 benchmark의 시연으로 supervised fine-tuning한다. 실물 촬영분이 87.6%라는 수치의 분모는 새로 주석을 단 영상 2,010시간이다. [Fig. 4](https://arxiv.org/pdf/2612.47935v1#page=7) · [§3.2.1](https://arxiv.org/pdf/2612.47935v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.47935v1#page=8)

Advisor에는 8개 출처의 자료를 모두 쓴다. Vision encoder와 projector를 고정하고 언어 backbone에 rank 8의 LoRA를 적용했다. Judge에는 6개 출처에서 모은 episode 161,100개를 썼다. 실패한 한 시연에서도 진행 중인 앞부분은 B, 실패가 드러난 마지막 구간은 C로 표시한다. 배경만 보고 정답을 맞히기 어려워진다. 성공한 영상 끝에 앞선 프레임을 반복해 동작이 멎은 경우도 만들었다. Vision encoder를 고정한 채 판정용 token에서 계산한 cross-entropy로 언어 backbone을 한 epoch 학습했다. [§3.3](https://arxiv.org/pdf/2612.47935v1#page=5) · [§5.1.1](https://arxiv.org/pdf/2612.47935v1#page=8)

앞에서 너무 일찍 나온 A를 다음 학습에 쓴다면 S2가 progress라고 판정했으므로 정답은 B가 된다. Pass는 A, fail은 C로 바꾸고 inconclusive는 제외한다. S2가 확인하거나 수정한 지시문도 모은다. 두 모델은 각각 원래 학습 자료와 새 실행 기록을 균형 있게 섞어 추가 학습한다.

별도의 외부 agent는 실패 사례를 검토해 계획과 확인, 복구 지침을 고친다. 어떤 진단에서 나온 수정이 효과가 있었는지 추적해 다음 실패를 분석하는 방식도 바꾼다. RoboDojo 평가와 분리한 내부 simulation에서 closed-loop로 다시 실행해 기존 과제의 성능을 떨어뜨리지 않으면서 개선된 수정만 받아들인다. 이 과정에서 ReflexWAM의 가중치는 고정한다. [§3.4](https://arxiv.org/pdf/2612.47935v1#page=6) · [§6](https://arxiv.org/pdf/2612.47935v1#page=10)

## 검증 결과

### 다음에 확인할 시점을 누가 정하나?

두 모드는 모두 RoboDojo simulation의 RGB-only Agent Track 규칙을 따른다. 머리와 손목에 단 보정된 카메라 영상과 로봇 자체 상태인 proprioception을 쓴다. Simulator가 제공하는 depth와 손끝 힘은 쓰지 않는다. 양팔의 동작과 gripper 명령은 설명하지만 구체적인 로봇 기종과 과제당 시행 횟수는 밝히지 않았다. Episode 제한 시간 한 시간에는 S2의 응답을 기다리는 시간도 들어간다. 실행 시간에서 환경을 초기화하는 시간은 뺀다. [§5.1](https://arxiv.org/pdf/2612.47935v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.47935v1#page=9)

먼저 각 영역 안에서 과제별 결과를 평균하고 영역별 평균에 같은 가중치를 준다. Generalization 12개, Precision 8개, Long-Horizon 8개, Memory 6개, Open-Vocabulary 8개다. 따라서 과제 수가 절반인 Memory도 Generalization과 같은 비중을 차지한다. Success rate는 완료 여부를, 별도 지표인 progress score는 일부만 진행한 결과까지 반영한다. 아래 표의 두 지표 모두 42개 과제를 포함한다. [Tables 1–2](https://arxiv.org/pdf/2612.47935v1#page=9) · [Table 3](https://arxiv.org/pdf/2612.47935v1#page=10)

| RoboDojo simulation · GPT-6.3 Astra | Success rate | Progress | Episode당 API 비용 | Episode당 시간 |
| --- | ---: | ---: | ---: | ---: |
| Turbo (a) · slow branch 제외 | 29.8% | 34.4 | $0.84 | 9.74분 |
| Turbo (b) · advisor 제외 | 72.3% | 76.0 | $3.40 | 16.27분 |
| Turbo (c) · planner가 재확인 시점 지정 | 75.7% | 79.4 | $3.73 | 18.51분 |
| Turbo 전체 | 80.1% | 83.5 | $3.42 | 15.88분 |
| Flash | 71.5% | 77.6 | $1.52 | 11.91분 |

조건 (c)에서도 S2가 결과를 확인한다. ReflexWAM을 호출할 때마다 S2가 최대 8초 안에서 재확인 시점을 직접 정한다. Turbo 전체 구성은 같은 planner와 advisor, 두 실행 경로를 유지하고 judge가 재확인을 요청한다. 이렇게 바꾸자 success rate는 4.4%p 올랐고 episode당 평균 시간은 2.63분, 비용은 0.31달러 줄었다. 두 조건으로 비교할 수 있는 것은 재확인 시점을 정하는 방식이다. 완료를 빨리 알아챈 효과와 정체를 발견한 효과, 한 번만 발생한 오경보를 걸러낸 효과를 따로 알 수는 없다. [§5.3](https://arxiv.org/pdf/2612.47935v1#page=10)

Advisor를 복원하면 비용은 episode당 0.02달러 늘고 success rate는 7.8%p 오른다. 작은 모델 두 개를 모두 남겨도 slow branch를 빼면 success rate가 50.3%p 떨어진다. Turbo는 처음부터 정밀한 위치 선정이 필요할 때도 이 경로를 고를 수 있고 이미 실패한 동작을 복구할 때도 쓴다. 따라서 이 차이에는 두 용도가 모두 들어간다. 실패 복구만의 효과나 실행 사이에 모델과 지침을 갱신한 효과는 표에서 따로 측정하지 않았다. [Table 3](https://arxiv.org/pdf/2612.47935v1#page=10)

### 같은 128만 token을 썼는데 비용이 왜 다를까?

Turbo는 한 세션에서 episode 전체 맥락을 유지하고 처음부터 두 경로 중 하나를 고른다. Flash는 prompt의 공통 앞부분을 캐시에서 불러와 짧은 변경 사항을 붙이고, 모든 subtask에 ReflexWAM을 먼저 시도한다. 실행 오류가 나거나 실패를 확인했을 때, 또는 정체를 풀지 못할 때만 slow branch를 쓴다. Flash는 episode당 3.97분을 줄인 대가로 전체 success rate가 8.6%p 낮다. Long-Horizon에서는 78.4%에서 62.8%로 떨어지지만 Memory에서는 94.6%에서 95.2%로 소폭 오른다. 경로 선택과 맥락 유지 방식이 함께 바뀌므로 이 차이를 한쪽의 효과로만 해석하기는 어렵다. [§3.1](https://arxiv.org/pdf/2612.47935v1#page=3) · [Tables 1–2](https://arxiv.org/pdf/2612.47935v1#page=9)

Table 2는 [손목을 옮겨 물체 위치를 다시 측정할 수 있는 HexaShell](/paper/p/2610.23479/)과 Turbo의 상위 모델을 모두 GPT-6.3 Astra로 맞췄다. 표에 표시된 전체 token 수는 둘 다 episode당 128만 개다. 이 중 캐시에서 읽은 입력은 Turbo가 98만 개, HexaShell이 76만 개다. 저자들이 적용한 100만 token당 단가는 캐시 입력 0.40달러, 새 입력 8달러, 출력 40달러다. 같은 개수를 써도 이 비중에 따라 비용이 달라진다. 저자들이 추정한 비용은 Turbo가 3.42달러, HexaShell이 5.02달러다. 이 값은 API 요금만 포함하며 로컬 모델의 추론과 학습에 든 비용은 빠져 있다. [Table 2](https://arxiv.org/pdf/2612.47935v1#page=9)

Success rate를 비교하려면 조건을 다시 살펴야 한다. Table 1의 HexaShell은 GPT-6.2 Astra를 썼고 Open-Vocabulary 결과가 비어 있다. 두 방법이 공통으로 보고한 네 영역 34개 과제에서 HexaShell은 87.5%, Turbo는 81.8%였다. 이 격차와 앞의 API 절감액을 한 실험에서 동시에 얻었다고 해석하면 서로 다른 상위 모델과 평가 범위가 뒤섞인다. [Table 1](https://arxiv.org/pdf/2612.47935v1#page=9)

{% assign time_chart = page.figures[2] %}
{% include paper-figure.html figure=time_chart lang="ko" %}

보고한 평균 시간에 그래프의 반올림된 비율을 곱해 보면 S2 호출에만 Turbo는 약 13.2분, Flash는 약 8.3분을 쓴다. 이 시간 동안 simulator는 멈춰 있다. 400 ms마다 영상을 본다는 설명으로 알 수 있는 것은 로컬 모델이 문제를 확인할 기회가 얼마나 자주 오는지다. 실물 로봇 팔이 수정한 명령을 받아 동작하기까지 걸리는 시간은 여기서 알 수 없다. [Fig. 5와 §6](https://arxiv.org/pdf/2612.47935v1#page=10)

## 추가 분석

여러 물체를 차례로 옮기는 로봇이라면 필자는 첫 경보와 재확인 요청, 최종 판정을 따로 기록해 너무 이르게 내린 완료 판정도 다음 학습에 활용하겠다. [§3.4.2](https://arxiv.org/pdf/2612.47935v1#page=6)

**한계(저자).** 원격 응답을 기다리는 사이 물체가 움직일 수 있고, 보정 오차가 커지거나 시야가 가리면 다음 3D 좌표 추정도 부정확해질 수 있다. [§6](https://arxiv.org/pdf/2612.47935v1#page=10)

**확인 제안.** 초기 장면과 응답 지연을 맞추고 대기 중에도 물리 시뮬레이션을 계속하면서 planner가 시점을 정하는 조건과 연속 신호 두 번을 기다리는 조건을 비교한다. 삽입 완료 횟수와 불필요한 재확인 횟수, 재확인을 요청한 영상 시점부터 다음 명령까지 펜꽂이가 움직인 거리를 잰다.

### 관련 논문

- [LazyRUA는 목적지를 다시 측정하고 어떻게 planner를 부르지 않은 채 다음 동작을 정할까?](/paper/p/2612.42814/)
- [LiveRUA는 실물 로봇이 동작을 중단할 때 어떻게 gripper를 닫은 채 팔을 감속할까?](/paper/p/2612.34811/)
