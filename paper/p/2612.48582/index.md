---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboDB: Retrieval-Augmented Robot In-Context Learning from Internet Demonstrations"
description: "RoboDB raised success from 7/15 to 10/15 on a real SO-101 arm. A card demo changed how the robot approached a flat key tag, even though the demonstrated grip missed."
paper_id: arxiv:2612.48582
permalink: /paper/p/2612.48582/
comment_id: paper-2612.48582
date: 2026-12-31
published_on: 2026-12-30
language: en
comments: true
authors: ["Wenqi Jiang", "Qi Wen"]
affiliations: ["National University of Singapore"]
venue: "arXiv preprint (cs.RO, cs.IR)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.48582v1
aliases: ["RoboDB", "Robot RAG", "Robot In-Context Learning", "SO-101", "GPT-6.3 Astra", "Claude Opus 5.6"]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2612.48582v1"}
  - {label: Project, url: "https://wenqijiang.github.io/robot-rag"}
  - {label: RoboDB retrieval service, url: "https://robodb.app"}
summary: "With an example retrieved from RoboDB, a real SO-101 arm completed 10 of 15 trials across three tasks, up from 7 without one. A video of a card hanging over a box gave the agent a reason to slide a much smaller key tag to the edge of its pad."
summary_ko: "실물 SO-101이 세 과제에서 성공한 횟수는 시연 없이 15회 중 7회, RoboDB에서 찾은 시연을 주면 10회였다. 상자 밖으로 삐져나온 카드를 집는 영상에서 agent는 훨씬 작은 열쇠 태그를 패드 가장자리로 밀어야 할 이유를 찾아냈다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, contribution.method, contribution.system, contribution.tool, goal.success-improvement, goal.generalization]
featured_tags: [system.rua, mechanism.retrieval, datasource.internet-data, trainstage.training-free, metric.real-robot-success-rate]
conditions:
  - label: "RoboDB · public Hugging Face episodes, seven robot families"
    source: "§3.2, Eq. 2, pp. 3–4"
    tags: [resourcerole.introduced, mechanism.retrieval, datasource.internet-data, datasource.robot-demonstrations, dataunit.episode, dataunit.trajectory, dataunit.frame, annotation.language-instruction, dataquality.diversity, modality.language]
  - label: "Robot RAG · rank fusion and Claude Opus 5.6 selection, with task-specific exceptions"
    source: "§3.3, Eqs. 3–4, §4.1 and Appendix D, pp. 4–5, 16–17"
    tags: [methodrole.proposed-method, mechanism.retrieval, taskgen.retrieval, inference.reranking, datasource.internet-data, datasource.robot-demonstrations, family.vlm, modality.language, dataunit.episode, dataunit.frame, trainstage.training-free]
  - label: "Real SO-101 · one retrieved demonstration with scene notes, towel, cup and key tag"
    source: "§§3.3–4.3, Figs. 2–3, Appendices B, D and E, Table 4"
    tags: [methodrole.proposed-method, system.rua, family.vlm, lineage.vlm, modelscope.foundation-model, adapt.frozen-backbone, trainstage.training-free, role.planner, role.executor, agent.tool-use, agent.replanning, agent.failure-recovery, mechanism.retrieval, datasource.robot-demonstrations, datasource.internet-data, exposure.one-shot, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, morphology.two-finger, cameraview.multi-view, modality.language, action.cartesian-delta, action.gripper-command, execution.closed-loop, scenario.tabletop, task.folding, task.grasping, task.pick-and-place, task.pouring, object.deformable-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.task-score]
    sensors: &so101
      - [cameraview.external-camera, modality.rgb, modality.depth, origin.measured, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real SO-101 · no demonstration, same five layouts per task"
    source: "§4.1, Fig. 2 and Appendix B, Table 2"
    tags: [methodrole.baseline, system.rua, family.vlm, trainstage.training-free, exposure.zero-shot, probe.matched-baseline, evalenv.real-robot, armcount.single-arm, cameraview.multi-view, modality.language, action.cartesian-delta, action.gripper-command, execution.closed-loop, scenario.tabletop, task.folding, task.grasping, task.pick-and-place, task.pouring, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors: *so101
  - label: "Real SO-101 · unrelated public demonstration, same three tasks"
    source: "§§4.1–4.3, Fig. 2 and Appendices B and D, Tables 2 and 4"
    tags: [methodrole.baseline, probe.matched-baseline, system.rua, family.vlm, trainstage.training-free, evalenv.real-robot, armcount.single-arm, datasource.internet-data, datasource.robot-demonstrations, exposure.one-shot, execution.closed-loop, scenario.tabletop, task.folding, task.grasping, task.pick-and-place, task.pouring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors: *so101
  - label: "Real SO-101 · demonstration recorded on the test arm in the test scene"
    source: "§§4.1–4.3, Fig. 2 and Appendix B, Table 2"
    tags: [methodrole.baseline, probe.matched-baseline, system.rua, family.vlm, trainstage.training-free, evalenv.real-robot, armcount.single-arm, datasource.real-world-data, datasource.robot-demonstrations, exposure.one-shot, execution.closed-loop, scenario.tabletop, task.folding, task.grasping, task.pick-and-place, task.pouring, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors: *so101
  - label: "Real SO-101 · card on a pad, four contexts, outside the main aggregate"
    source: "§4.3, Fig. 3d, Appendix C.1, Table 3 and Fig. 9"
    tags: [system.rua, family.vlm, trainstage.training-free, evalenv.real-robot, armcount.single-arm, task.grasping, task.pick-and-place, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, repro.per-trial-results]
    sensors: *so101
  - label: "Real SO-101 · pen into bottle with depth tool and no demonstration"
    source: "Appendix C.2, Figs. 10–11"
    tags: [methodrole.baseline, system.rua, family.vlm, trainstage.training-free, exposure.zero-shot, agent.tool-use, evalenv.real-robot, armcount.single-arm, task.insertion, task.pick-and-place, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *so101
  - label: "Retrieval alone · SO-101 subset size and top K instruction matches"
    source: "§4.4, Fig. 4 and Appendix G, Table 6"
    tags: [methodrole.ablation, mechanism.retrieval, taskgen.retrieval, datasource.internet-data, datasource.robot-demonstrations, dataquality.coverage, dataquality.data-scaling, protocol.offline-evaluation, stage.offline-assessment, annotation.language-instruction]
  - label: "Notes alone · four instructions for using a demonstration"
    source: "§4.5, Table 1 and Appendix H, pp. 19–20"
    tags: [methodrole.ablation, issue.prompt-sensitivity, probe.controlled-ablation, probe.input-perturbation, protocol.offline-evaluation, protocol.automated-scoring, stage.offline-assessment, role.planner, family.vlm, modality.language, task.pick-and-place, task.folding, task.pouring]
  - label: "Cup notes alone · wording, camera images and arm position text without a demonstration"
    source: "Appendix F, Table 5, pp. 18–19"
    tags: [methodrole.ablation, issue.prompt-sensitivity, probe.input-perturbation, protocol.offline-evaluation, stage.offline-assessment, statistics.significance-test, role.planner, family.vlm, modality.language, task.pouring]
figures:
  - image: /paper/p/2612.48582/images/robodb-retrieval.png
    alt:
      en: "RoboDB indexes public episodes, retrieves towel candidates and supplies one example to a robot agent that writes notes and acts."
      ko: "공개 episode를 색인한 RoboDB가 수건 시연 후보를 돌려주고 agent가 한 편을 골라 메모를 쓴 뒤 로봇을 제어하는 과정."
    caption:
      en: "Follow the towel photo into retrieval. The last arrow loops through new observations while the chosen demonstration and the notes remain in context."
      ko: "수건 사진이 검색에 쓰이는 경로를 따라가 보자. 마지막 단계에서 agent는 선택한 시연과 메모를 유지한 채 관측을 갱신한다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.48582v1#page=2
  - image: /paper/p/2612.48582/images/robodb-grips.png
    alt:
      en: "Overhead views and demonstrations show where grippers close on a towel, a cup, a key tag and a larger card."
      ko: "수건, 컵, 열쇠 태그, 카드에서 gripper가 닫히는 위치를 실험 장면과 시연 영상에 표시했다."
    caption:
      en: "Compare the bottom two panels. The same card already overhangs the box in both demonstrations. Only the smaller tag changes where the agent plans to grasp. Orange rings mark unaided attempts and blue rings mark the example and the assisted run."
      ko: "아래 두 패널의 시연에서는 같은 카드가 이미 상자 밖으로 나와 있다. 작은 태그에서만 계획한 파지 위치가 바뀐다. 주황색 원은 시연 없는 실행, 파란색 원은 시연과 이를 본 뒤의 실행에서 gripper가 닫힌 자리다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.48582v1#page=6
  - image: /paper/p/2612.48582/images/robodb-outcomes.png
    alt:
      en: "Four context settings compared on completion, progress and the first plan written for three SO-101 tasks."
      ko: "SO-101 세 과제에서 네 가지 context 조건별 성공률, 진행 점수, 첫 계획을 비교한 막대그래프."
    caption:
      en: "Follow the gray and blue Cup bars from the right panel to the left. Pouring becomes the first plan in all five layouts, yet the same number of runs finish successfully."
      ko: "Cup의 회색과 파란색 막대를 오른쪽에서 왼쪽으로 읽으면, 다섯 배치 모두 붓기를 먼저 계획한 조건에서도 성공 횟수는 그대로임을 알 수 있다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.48582v1#page=5
---

## At a Glance

- **Problem.** A robot that needs a demonstration for each new setup has to wait for someone to record one or learn from its own failed attempts.
- **Contribution.** Robot RAG uses RoboDB to find public demonstrations when the robot encounters a new scene. The acting model stays frozen.
- **Novelty.** The agent reads what a second robot tried and what moved, then writes down which conditions it needs to recreate before trying the maneuver.
- **Evidence.** On three tabletop tasks, a real SO-101 succeeded in 7 of 15 runs without a demonstration, 10 with a retrieved example and 13 with a local recording.
- **Limitation.** All retrieved demonstrations came from the same model of arm. The authors chose the key-tag example themselves from the search results.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can a video of a card teach a robot about a key tag?

A thin key tag lies flat on a mouse pad. The pad rests on a box about 8 cm above the table. The robot must move the tag onto a plate without letting it fall onto the table. Look at the width of the tag, about 2 cm. The gripper could easily span it. Now look at the space underneath. Where could a finger go when the jaws close? [Fig. 7 and task rules](https://arxiv.org/pdf/2612.48582v1#page=14)

Without a demonstration, the agent plans to pinch across the narrow side from above in all five layouts. In one run it closes on empty space as many as seven times. The retrieved recording shows a much larger card and skips the hardest part of the task. **The card already sticks out over the edge of a box.** The other robot can put one finger under the card before it closes. To use that example, the agent has to work out how to create the same overhang with the tag. [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7)

### How the recording gets to the agent

An episode in RoboDB contains an uploader’s instruction, video, joint trajectory and robot type. The authors sample up to ten episodes per task per Hugging Face dataset. They describe a corpus of about 150,000 episodes from over 11,000 datasets spanning seven robot families. To enter the index, a recording must pass every automatic check, including checks on image quality, readable joint values and evidence of a grasp and release. Those last two events make it possible to locate a manipulation in time. They leave open whether it worked. [§3.2, Eq. 2](https://arxiv.org/pdf/2612.48582v1#page=3)

Before the arm moves, the instruction and a scene photo each produce a ranking. A pretrained text encoder compares instructions by cosine similarity. An image encoder does the same for the current photo and the first frame of each recording. The scales differ, so a candidate ranked rT in text and rI in images gets the score `w/(κ + rT) + (1 − w)/(κ + rI)`. The weight w sets the balance between the two lists. A larger κ reduces the advantage of finishing first over second. The paper gives the rule without numerical settings for these two constants. [§3.3, Eq. 3](https://arxiv.org/pdf/2612.48582v1#page=4)

The next decision is whether the candidate shows a useful way to do the job. The standard selector, Claude Opus 5.6, sees instructions and key frames for the top ten candidates with the ranks and scores hidden. One demonstration goes forward. The towel follows this procedure. For the cup, the authors make a separate query for each way to do the task. For the tag, they choose episode 3 of leafsmomo’s SO-101 card dataset from the results and use it in all five layouts. The tag runs therefore tell us what the agent can do once it has that example. They leave automatic selection for this case untested. [§4.1](https://arxiv.org/pdf/2612.48582v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.48582v1#page=16) · [Table 4](https://arxiv.org/pdf/2612.48582v1#page=17)

### From a recorded command to a new grasp

The converter cuts the gripper tip’s path at opening and closing events. It pairs pictures with relative commands and the measured changes they produced. Absolute positions on the original table drop out. The towel recording gives a worked example of this format. Its 12 steps come with 16 frames, each showing three synchronized views. Step 5 includes two commands to descend 4.2 cm each. The tip actually descends 8.3 cm. In step 6 the opening falls from 23 to 4 on that gripper’s scale. The agent can inspect where the cloth is when the fingers meet, even if the opening scale on its own arm differs. [Appendix E](https://arxiv.org/pdf/2612.48582v1#page=16) · [Command record](https://arxiv.org/pdf/2612.48582v1#page=17) · [Fig. 12](https://arxiv.org/pdf/2612.48582v1#page=18)

The acting model, GPT-6.3 Astra at high reasoning effort, reads the converted demonstration alongside photos of its own setup. It writes notes on the purpose of each step, how to achieve it locally and what to leave out. Both the demonstration and the notes stay in context. A description of the robot, the task, past observations and earlier actions complete the input for the next move. The model receives no weight updates. For the tag, an extra instruction called Adapt allows one direct attempt and asks the agent to recreate the demonstrated starting state if that attempt fails. [Eq. 1](https://arxiv.org/pdf/2612.48582v1#page=3) · [Eq. 5](https://arxiv.org/pdf/2612.48582v1#page=4) · [Adapt instruction](https://arxiv.org/pdf/2612.48582v1#page=20)

The notes in two layouts start by moving the tag to the edge. In the other three, the agent reserves that move for after one pinch from above. In either case, the stopping point for the slide is determined by the room needed for the lower finger. Pushing farther risks dropping the tag. [Table 2](https://arxiv.org/pdf/2612.48582v1#page=14)

Each call brings in a picture from above the base and one from the gripper. The agent can request the measured 3D position of a point in the top view using the overhead depth camera. It explains its next move and sends up to four commands to translate the tip, rotate the gripper or open and close it. The arm executes the batch and returns fresh views and a report of what moved. The loop stops when the agent declares completion, gives up or exhausts 40 calls. [§§3.3–4.1](https://arxiv.org/pdf/2612.48582v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.48582v1#page=13)

In Figure 3c the robot gets the tag to the edge and misses when it tries the demonstrated grip. A steeper approach at the edge tips the tag upright and lets the fingers hold it. The images establish a grasp. Lifting the tag off the pad earns 50 points. Carrying it clear earns 75 and releasing it on the plate earns 100. A fall onto the table freezes the score at the preceding milestone. The paper reports two full successes across the five layouts without identifying the final score of the illustrated run. [Fig. 3c](https://arxiv.org/pdf/2612.48582v1#page=6) · [Grasp sequence](https://arxiv.org/pdf/2612.48582v1#page=7) · [Scoring](https://arxiv.org/pdf/2612.48582v1#page=14)

{% assign grips = page.figures[1] %}
{% include paper-figure.html figure=grips lang="en" %}

## Evidence

### How often did a better first idea change the outcome?

The authors reset each of five layouts by hand for each of four contexts. Each task and context pair has one real run per layout with the same SO-101, two camera views, acting model and call budget. Even the agent without an example writes notes before acting. The last column counts notes that lead with the strategy that worked best in these runs. The authors call that strategy the optimal plan. They identify it separately for each task. The tag runs with a demonstration used Adapt. The towel and cup runs had no such guidance. [§§4.1–4.3 and Fig. 2](https://arxiv.org/pdf/2612.48582v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.48582v1#page=14)

| Demonstration | Towel | Cup | Tag | Total successes | Mean progress / 100 | Best plan first |
| --- | --- | --- | --- | --- | --- | --- |
| None | 2/5 | 4/5 | 1/5 | 7/15 | 70 | 1/15 |
| Unrelated public episode | 1/5 | 3/5 | 1/5 | 5/15 | 65 | 0/15 |
| RoboDB | 4/5 | 4/5 | 2/5 | 10/15 | 84 | 10/15 |
| Same arm and scene | 5/5 | 5/5 | 3/5 | 13/15 | 90 | 15/15 |

The gain of 20 percentage points over no demonstration comes from two additional good folds and one additional tag delivery. The two totals of 10/15 in the RoboDB row count different events. Every cup plan starts with pouring, yet one cup run fails. For the towel, only three plans start with the corner, yet four folds succeed. Including named fallback strategies raises the plan count to 14/15. [Fig. 2](https://arxiv.org/pdf/2612.48582v1#page=5) · [First versus Any](https://arxiv.org/pdf/2612.48582v1#page=14)

The cup explains why a different plan can leave success unchanged. The object sits deep in a paper cup. Across runs, the fingers catch it in only 11% of 18 deliberate closures inside the cup. Without a demonstration the agent still pours in three layouts and manages a direct pickup once. With a pouring example it can spend those attempts on securing the cup wall. In Figure 3b it takes three closures to grip the cup and two tips to empty it.

Both conditions finish at 4/5, with progress rising from 85 to 95. Holding the cup over the plate with the object inside already earns 75. Completion requires the released object on the plate and the cup never dropped or knocked over. [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7) · [Cup milestones](https://arxiv.org/pdf/2612.48582v1#page=13)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="en" %}

On the towel, the first grip moves from an average of 0.5 to 0.3 along the chosen end, where zero is the corner nearest the arm and one is the far corner. The middle can move while the corners trail. The operator awards full credit when the fold is good, with edges about 5 cm apart or less on average. Over all four contexts, the good-fold rate was 100% for nine grips near a corner and 27% for eleven nearer the middle. This groups trials by the grip the agent chose. The authors did not randomly assign grips. [Fig. 5 and measurement error](https://arxiv.org/pdf/2612.48582v1#page=13) · [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7)

### Would forcing the agent to follow the video help?

The authors kept the card recording and layout photos fixed and changed the instruction about how to use the recording. Each instruction yielded 15 new plans, three for each of five layouts. The edge came first in 0% of notes with no guidance, 53% with Adapt and 100% with Strict, which required the demonstrated method. Leaving the decision entirely to the agent also gave zero first choices. Both with no guidance and with that free choice, the edge still appeared as a backup in 53% of notes. [Table 1](https://arxiv.org/pdf/2612.48582v1#page=8)

These were fresh plans written through a different client with the robot stationary. In the actual RoboDB runs with Adapt, the edge came first in two of five plans and two of five deliveries succeeded. A language model read the shuffled plans without seeing the instruction variant. Five Adapt plans mixed conditional choices. Counting all five either way puts the first-choice share between 40% and 67%. Even with an unrelated demonstration, Adapt brought the edge into 67% of notes as a fallback. The wording itself supplies a clue. A perfect score for Strict tells us how to elicit a plan, while its effect on actual deliveries remains unknown. [Appendix H](https://arxiv.org/pdf/2612.48582v1#page=19) · [Reading rule](https://arxiv.org/pdf/2612.48582v1#page=20)

### What else sets the scope of the gain?

Two further tasks sit outside the headline average. With a larger card the agent already plans the slide and edge grip unaided. With or without a retrieved example it succeeds in 3/5 layouts, though the successful layouts differ. The unassisted agent also puts a pen into a bottle in 5/5 trials, leaving no room for improvement on that measure. [Appendix C, Table 3 and Fig. 9](https://arxiv.org/pdf/2612.48582v1#page=15)

The database experiment measures an earlier step. The authors search about 6,900 datasets for this arm, with 63,000 searchable episodes. On ten draws at each reduced size, a top-ten list contains a matching instruction 23% of the time on average across tasks at 1% of the datasets and 50% at 10%. At full size all three lists contain a match. Simply mentioning a card qualifies for the key tag. The test leaves open whether the video shows the needed overhang, whether the selector chooses it and whether the arm delivers the tag. [Appendix G, Table 6](https://arxiv.org/pdf/2612.48582v1#page=19)

## Further Analysis

The useful detail in the tag recording is an empty space under the object. I would ask the agent to identify what must already be true in the first frame and specify how it will recognize that condition after a move.

**Limitation (authors).** Each layout received one run per context, and the public examples all came from SO-101 arms, leaving transfer to different grippers open. [§5](https://arxiv.org/pdf/2612.48582v1#page=8)

**Proposed check.** Repeat the same layouts with the same card demonstration under Adapt and Strict, logging whether a finger can get underneath, whether the grasp holds and whether the tag reaches the plate.

### Related Papers

- [Dataset as Policy places a recorded twist on a new bottle cap and uses fingertip forces to check contact.](/paper/p/2612.14378/)
- [OpenSauce transfers a push and grasp as two skills, with a fresh pose measurement between them.](/paper/p/2612.17072/)
- [DIG learns which frames of a human video to consult again after each action chunk.](/paper/p/2612.39232/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 새로운 작업 환경마다 시연이 필요하다면 누군가 직접 동작을 기록해 주거나 로봇이 여러 번 실패하며 경험을 쌓아야 한다.
- **기여.** Robot RAG는 로봇이 새 장면을 마주할 때 RoboDB에서 공개 시연을 찾는다. 행동을 결정하는 모델의 가중치는 고정한다.
- **Novelty.** 다른 로봇이 내린 명령과 실제로 움직인 양을 함께 읽고, 그 동작을 시도하려면 먼저 어떤 조건을 만들어야 하는지 적는다.
- **검증.** 실물 SO-101으로 탁상 과제 세 가지를 15회씩 수행했다. 시연이 없으면 7회, 검색한 시연을 주면 10회, 같은 실험 환경에서 직접 찍은 시연을 주면 13회 성공했다.
- **한계.** 검색해 사용한 시연은 모두 같은 기종의 팔로 찍었다. 열쇠 태그에 쓸 시연은 검색 결과에서 저자들이 직접 골랐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 카드 집는 영상을 보고 열쇠 태그를 어떻게 옮길까?

탁자 위에 높이 약 8 cm인 상자가 있고 그 위의 마우스 패드에 얇은 열쇠 태그가 납작하게 놓여 있다. 로봇은 태그를 탁자에 떨어뜨리지 않고 접시로 옮겨야 한다. 태그 폭은 약 2 cm다. 양쪽으로 gripper를 벌려 폭을 맞추기는 쉬워 보인다. 그런데 손가락을 오므릴 때 한쪽 손가락이 태그 밑으로 들어갈 자리는 어디에 있을까? [Fig. 7과 과제 조건](https://arxiv.org/pdf/2612.48582v1#page=14)

시연이 없을 때 agent는 다섯 배치에서 모두 태그의 폭이 좁은 방향으로 위에서 내려가 두 옆면을 집겠다고 계획한다. 한 번의 실행에서 최대 일곱 번이나 허공을 집는다. 검색으로 찾은 영상에는 훨씬 큰 카드가 등장한다. 이 영상은 정작 로봇이 해결해야 할 가장 어려운 부분을 건너뛴다. **첫 장면부터 카드 한쪽이 상자 밖으로 나와 있다.** 시연 속 로봇은 손가락 하나를 카드 아래로 넣고 닫을 수 있다. 이 장면을 활용하려면 태그를 패드 바깥으로 살짝 내미는 방법부터 거꾸로 생각해야 한다. [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7)

### 시연 한 편이 agent에게 도착하기까지

RoboDB의 episode 하나에는 업로더가 적은 작업 지시문, 영상, 관절 궤적, 로봇 기종이 들어 있다. 저자들은 Hugging Face의 각 dataset에서 과제마다 최대 열 편을 뽑았다. 이렇게 모은 자료는 7개 로봇 계열, 1만 1천 개가 넘는 dataset의 약 15만 episode에 이른다. 그중 영상이 또렷하고 밝은지, 관절값을 해석할 수 있는지, 물체를 집고 놓는 동작이 있는지 등을 자동으로 검사해 모든 기준을 통과한 기록만 검색 대상에 넣는다. 집고 놓는 시점을 찾으면 물체를 다룬 구간을 좁힐 수 있다. 그 동작으로 과제를 완수했는지는 별개의 문제다. [§3.2, 식 2](https://arxiv.org/pdf/2612.48582v1#page=3)

팔을 움직이기 전에 작업 지시문과 현재 장면 사진으로 각각 순위를 매긴다. 사전 학습한 text encoder로 지시문끼리, image encoder로 현재 사진과 각 시연의 첫 프레임을 비교한다. 두 쪽 모두 cosine similarity를 쓰지만 점수 분포가 다르다. 그래서 문장 순위가 rT, 영상 순위가 rI인 후보에 `w/(κ + rT) + (1 − w)/(κ + rI)`점을 준다. w로 두 순위가 차지할 비중을 정하고 κ를 키우면 1등과 2등의 점수 차이가 줄어든다. 논문은 두 상수의 구체적인 설정값은 밝히지 않았다. [§3.3, 식 3](https://arxiv.org/pdf/2612.48582v1#page=4)

이제 후보 영상에서 실제로 쓸 만한 방법을 찾는다. 기본 절차에서는 순위와 점수를 가리고 상위 열 편의 지시문과 주요 프레임을 selector인 Claude Opus 5.6에 보여 준다. 이 중 한 편을 골라 실행에 쓴다. 수건 접기에는 이 절차를 그대로 적용했다. 컵은 과제를 푸는 방법별로 나눠 한 번씩 검색했다. 열쇠 태그는 저자들이 검색 결과에서 leafsmomo의 SO-101 카드 dataset 중 3번 episode를 골라 다섯 배치에 모두 썼다. 따라서 태그 실험에서 확인할 수 있는 것은 해당 영상을 얻은 뒤 agent가 해낸 일이다. 자동 선택에 맡겨도 그 영상을 고를지는 이 실험에서 확인하지 않았다. [§4.1](https://arxiv.org/pdf/2612.48582v1#page=5) · [부록 D](https://arxiv.org/pdf/2612.48582v1#page=16) · [Table 4](https://arxiv.org/pdf/2612.48582v1#page=17)

### 기록된 명령에서 새로운 파지 방법을 찾는 과정

변환기는 gripper가 열리고 닫히는 시점을 기준으로 끝점의 경로를 나눈다. 각 구간에서 사진과 상대 이동 명령, 실제로 측정한 변화량을 짝짓고 원래 탁자에서의 절대 위치는 뺀다. 부록에 실린 수건 시연을 보면 모델이 받는 정보가 구체적으로 드러난다. 동작을 12단계로 나누고 세 대의 카메라가 같은 순간을 찍은 화면을 16개 시점에 걸쳐 보여 준다. 5단계에서는 아래로 4.2 cm 이동하라는 명령이 두 번 나오고 실제 끝점은 8.3 cm 내려간다. 6단계에서 손가락 사이의 벌어진 정도는 그 장비의 눈금으로 23에서 4로 줄어든다. 내 로봇의 눈금이 달라도 사진을 보면 손가락이 닫힐 때 천의 어느 부분이 그 사이에 들어왔는지 알 수 있다. [부록 E](https://arxiv.org/pdf/2612.48582v1#page=16) · [명령과 측정값](https://arxiv.org/pdf/2612.48582v1#page=17) · [Fig. 12](https://arxiv.org/pdf/2612.48582v1#page=18)

실행을 맡은 GPT-6.3 Astra는 reasoning effort를 high로 두고 변환한 시연과 자기 작업대의 사진을 함께 읽는다. 각 동작을 왜 했는지, 현재 장면에서는 그 목적을 어떻게 달성할지, 어떤 부분은 따라 하면 안 되는지 메모한다. 시연과 메모를 모두 context에 남기고 로봇 설명, 과제, 지금까지의 관측과 행동을 함께 읽어 다음 동작을 정한다. 모델의 가중치는 갱신하지 않는다. 태그 과제에서는 Adapt라는 지시가 한 가지 더 붙는다. 더 직접적인 방법을 먼저 한 번 시도해도 되지만 실패하면 시연의 첫 장면과 같은 상태를 만들라는 지시다. [식 1](https://arxiv.org/pdf/2612.48582v1#page=3) · [식 5](https://arxiv.org/pdf/2612.48582v1#page=4) · [Adapt 지시문](https://arxiv.org/pdf/2612.48582v1#page=20)

두 배치에서는 처음부터 태그를 가장자리로 옮기겠다고 썼다. 나머지 세 배치에서는 위에서 한 번 집어 보고 실패하면 가장자리로 옮기겠다고 적었다. 두 경우 모두 어디까지 밀어야 할지는 아래쪽 손가락을 넣을 공간이 생겼는지로 판단할 수 있다. 그 이상 밀면 태그가 탁자로 떨어질 위험이 있다. [Table 2](https://arxiv.org/pdf/2612.48582v1#page=14)

호출할 때마다 모델은 팔의 베이스 위쪽에서 내려다본 사진과 gripper에 달린 손목 카메라 사진을 한 장씩 받는다. 위쪽 영상에서 점을 지정하면 상단 depth camera로 측정한 그 점의 3차원 위치도 요청할 수 있다. 모델은 다음 동작을 설명하고 끝점의 상대 이동, gripper 회전, 열기와 닫기 중 최대 네 개의 명령을 보낸다. 팔이 한 묶음을 실행하고 나면 새 사진과 실제로 어떻게 움직였는지를 돌려준다. 모델이 완료를 선언하거나 포기할 때, 또는 호출 40회를 모두 썼을 때 실행을 끝낸다. [§§3.3–4.1](https://arxiv.org/pdf/2612.48582v1#page=4) · [부록 B](https://arxiv.org/pdf/2612.48582v1#page=13)

Figure 3c에서 로봇은 태그를 가장자리까지 옮겼지만 시연대로 손가락을 닫았을 때는 놓쳤다. 같은 가장자리에서 더 가파른 각도로 접근하자 태그가 세워지면서 손가락 사이에 잡혔다. 사진에서 확인되는 것은 여기까지다. 패드 표면에서 태그를 들어 올리면 50점, 잡은 채 패드를 벗어나면 75점, 접시 위에 내려놓고 손을 떼면 100점이다. 도중에 탁자로 떨어뜨리면 직전 단계까지만 점수를 준다. 저자들은 다섯 배치 중 두 번 끝까지 성공했다고 보고했지만 그림에 나온 실행의 최종 점수는 따로 밝히지 않았다. [Fig. 3c](https://arxiv.org/pdf/2612.48582v1#page=6) · [실제 파지 과정](https://arxiv.org/pdf/2612.48582v1#page=7) · [채점 기준](https://arxiv.org/pdf/2612.48582v1#page=14)

{% assign grips = page.figures[1] %}
{% include paper-figure.html figure=grips lang="ko" %}

## 검증 결과

### 처음 떠올린 방법이 달라지면 얼마나 더 성공할까?

저자들은 과제마다 다섯 가지 배치를 만들고 네 가지 context 조건을 바꿀 때마다 사람이 물체를 원위치에 놓았다. 같은 실물 SO-101과 두 카메라, 실행 모델, 호출 한도를 유지한 채 각 배치에서 조건별로 한 번씩 실행했다. 시연이 없을 때도 행동하기 전에 메모를 썼다. 마지막 열은 저자들이 각 과제의 실행 기록에서 가장 잘 통했던 방법을 골라 그 방법이 메모의 첫 계획으로 등장한 횟수를 센 것이다. 논문에서 말하는 optimal plan은 이 기준으로 정했다. 태그 과제에서 시연이 있는 조건에는 Adapt 지시문을 썼고, 수건과 컵에는 이 지시를 넣지 않았다. [§§4.1–4.3과 Fig. 2](https://arxiv.org/pdf/2612.48582v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.48582v1#page=14)

| 시연 | 수건 | 컵 | 태그 | 전체 성공 | 평균 진척도 / 100 | 최선의 방법을 먼저 계획 |
| --- | --- | --- | --- | --- | --- | --- |
| 없음 | 2/5 | 4/5 | 1/5 | 7/15 | 70 | 1/15 |
| 무관한 공개 시연 | 1/5 | 3/5 | 1/5 | 5/15 | 65 | 0/15 |
| RoboDB | 4/5 | 4/5 | 2/5 | 10/15 | 84 | 10/15 |
| 같은 로봇과 장면에서 직접 기록 | 5/5 | 5/5 | 3/5 | 13/15 | 90 | 15/15 |

시연이 없을 때보다 수건을 두 번 더 잘 접고 태그를 한 번 더 옮겨서 전체 success rate가 20%p 올랐다. RoboDB 행에서 두 번 나오는 10/15는 서로 다른 사건을 센 결과다. 컵 과제에서는 다섯 번 모두 붓기를 먼저 계획하고도 한 번 실패했다. 수건은 모서리를 먼저 잡겠다고 쓴 메모가 세 건인데 잘 접힌 수건은 네 건이었다. 세 과제를 합쳐 첫 계획 외에 예비 계획까지 인정하면 최선의 방법을 언급한 메모는 15건 중 14건으로 늘어난다. [Fig. 2](https://arxiv.org/pdf/2612.48582v1#page=5) · [First와 Any의 차이](https://arxiv.org/pdf/2612.48582v1#page=14)

계획이 바뀌어도 성공 횟수가 같은 이유는 컵에서 잘 드러난다. 종이컵 안쪽 깊숙이 놓인 물체를 직접 집으려 한 동작을 전 실행에서 모아 보면, 손가락을 의도적으로 닫은 18번 중 물체가 잡힌 비율은 11%에 그쳤다. 그래도 시연 없는 조건에서 세 배치는 결국 컵을 기울여 물체를 쏟아냈고 한 배치에서는 직접 집는 데 성공했다. 붓기 시연을 본 뒤에는 그 노력을 컵 벽을 단단히 잡는 데 쓸 수 있었다. Figure 3b에서는 세 번 닫아 컵을 잡고 두 번 기울여 내용물을 비웠다.

두 조건 모두 다섯 번 중 네 번 성공했고 진척도는 85점에서 95점으로 올랐다. 물체가 아직 컵 안에 있어도 컵을 잡고 접시 위까지 가져가면 이미 75점이다. 만점을 받으려면 물체를 접시 위에 놓고 손을 뗀 상태여야 하며 그 과정에서 컵을 쓰러뜨리거나 떨어뜨린 적이 없어야 한다. [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7) · [컵 과제 채점 기준](https://arxiv.org/pdf/2612.48582v1#page=13)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

수건을 잡은 쪽의 짧은 변에서 팔과 가까운 모서리를 0, 먼 모서리를 1로 놓으면 첫 파지 위치의 평균이 0.5에서 0.3으로 옮겨 갔다. 가운데만 따라 올라오면 양쪽 모서리가 뒤처져 비스듬히 접히기 쉽다. 접힌 변 사이의 거리가 평균 약 5 cm 이내로 잘 맞으면 평가자가 만점을 줬다. 네 조건을 합쳐 모서리 가까이 잡은 9건은 모두 잘 접혔고 가운데에 더 가깝게 잡은 11건에서는 잘 접힌 비율이 27%였다. 이 수치는 agent가 실제로 선택한 파지 위치에 따라 사후에 묶은 결과다. 저자들이 파지 위치를 무작위로 배정한 실험은 하지 않았다. [Fig. 5와 측정 오차](https://arxiv.org/pdf/2612.48582v1#page=13) · [§4.3](https://arxiv.org/pdf/2612.48582v1#page=7)

### 시연대로 하라고 강하게 지시하면 더 잘 옮길까?

저자들은 카드 시연과 각 배치의 사진을 고정하고 시연을 어떻게 활용할지 알려 주는 문구만 바꿨다. 다섯 배치에서 각각 세 번씩 지시문당 메모 15건을 새로 받았다. 가장자리에서 집기를 첫 계획으로 쓴 비율은 별도 지시가 없으면 0%, Adapt에서는 53%, 시연의 방법을 반드시 따르라는 Strict에서는 100%였다. 시연이 적절한지 스스로 판단하라는 Free 조건에서도 첫 계획으로는 한 번도 등장하지 않았다. 그래도 별도 지시가 없는 조건과 Free 조건 모두 메모의 53%에 가장자리에서 집기가 예비 계획으로 남아 있었다. [Table 1](https://arxiv.org/pdf/2612.48582v1#page=8)

이때 로봇은 움직이지 않았다. 실제로 RoboDB와 Adapt를 함께 쓴 실물 실행에서는 다섯 배치 중 두 배치에서 가장자리를 먼저 계획했고, 전체 다섯 번 중 두 번 접시까지 옮겼다. 연구진은 실물 실행 때와 다른 클라이언트로 메모를 새로 받았고, 언어 모델은 어떤 지시를 썼는지 모르는 채 순서를 섞은 메모를 읽었다. Adapt 메모 중 다섯 건은 조건에 따라 두 선택지를 모두 제시했다. 이 다섯 건을 일괄적으로 어느 쪽에 넣느냐에 따라 가장자리를 먼저 선택한 비율은 40%에서 67%까지 달라진다. 시연 내용이 무관해도 Adapt를 쓰면 67%가 가장자리에서 집기를 예비 계획으로 언급했다. 지시문 자체가 힌트를 주는 셈이다. Strict의 100%는 특정 계획을 이끌어 내는 효과를 보여 준다. 이 지시로 접시까지 더 많이 옮기는지는 아직 알 수 없다. [부록 H](https://arxiv.org/pdf/2612.48582v1#page=19) · [판독 규칙](https://arxiv.org/pdf/2612.48582v1#page=20)

### 결과를 어디까지 적용할 수 있을까?

대표값에서 빠진 과제가 두 가지 더 있다. 큰 카드를 주면 시연을 보지 않아도 agent가 가장자리까지 밀어서 집겠다고 계획한다. 성공한 배치는 서로 달랐지만 시연이 없을 때와 RoboDB를 쓸 때 모두 다섯 번 중 세 번 성공했다. 펜을 병에 넣는 과제에서는 시연 없이도 다섯 번 모두 성공해 success rate가 더 오를 여지가 없었다. [부록 C, Table 3과 Fig. 9](https://arxiv.org/pdf/2612.48582v1#page=15)

데이터베이스 규모 실험은 실행보다 앞선 검색 단계에서 끝난다. 같은 기종으로 수집한 약 6,900개 dataset, 검색 가능한 6만 3천 episode가 대상이다. dataset을 1% 또는 10%씩 무작위로 열 번 뽑아 검색했을 때 상위 열 편에 조건에 맞는 지시문이 하나라도 들어간 비율은 세 과제 평균 각각 23%와 50%였다. 전체를 쓰면 과제별로 한 번씩 얻은 세 목록에 모두 해당 지시문이 있었다. 그런데 열쇠 태그에서는 지시문에 카드라는 말만 있어도 조건을 통과한다. 영상에 카드가 실제로 튀어나와 있는지, selector가 그 영상을 고르는지, 팔이 태그를 접시로 옮기는지는 이 수치로 판단할 수 없다. [부록 G, Table 6](https://arxiv.org/pdf/2612.48582v1#page=19)

## 추가 분석

태그를 옮기는 데 도움이 된 단서는 시연 속 물체 아래의 빈 공간이다. 필자라면 첫 프레임에서 이미 충족된 조건을 짚고 한 번 움직인 뒤 무엇을 보고 그 조건이 갖춰졌다고 판단할지 agent에게 함께 적게 하겠다.

**한계(저자).** 각 배치에서 조건별로 한 번씩만 실행했고 공개 시연도 모두 SO-101에서 가져왔으므로 다른 gripper로 얼마나 옮겨 갈지는 검증이 필요하다. [§5](https://arxiv.org/pdf/2612.48582v1#page=8)

**확인 제안.** 같은 배치와 카드 시연으로 Adapt와 Strict를 반복 실행하면서 손가락이 밑에 들어갔는지, 파지를 유지했는지, 태그가 접시까지 갔는지를 차례로 기록해 보자.

### 관련 논문

- [Dataset as Policy가 시연의 비틀기 동작을 새 병뚜껑에 맞추고 손끝 힘으로 접촉을 확인하는 방법](/paper/p/2612.14378/)
- [OpenSauce가 밀기와 집기 두 skill을 옮기고 그 사이에 물체 자세를 다시 측정하는 이유](/paper/p/2612.17072/)
- [DIG가 action chunk마다 사람 시연에서 다시 참조할 프레임을 고르는 법을 학습하는 과정](/paper/p/2612.39232/)
