---
layout: paper-brief
nav_exclude: true
section: paper
title: "HARP: Hindsight Reflection Autonomously Improves Robot Policies"
description: "HARP learns driving commands from past runs. On 16 Fail2Drive routes in simulation, scores fell with HARP alone but rose from 63.53 to 74.65 with FLUTE path checks."
paper_id: "arxiv:2612.13865"
permalink: /paper/p/2612.13865/
comment_id: paper-2612.13865
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors: ["Catherine Glossop", "Celine Tan", "Surya Krishnapillai", "Kyle Stachowicz", "Sergey Levine"]
affiliations: ["University of California, Berkeley"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13865v1
aliases: ["HARP", "FLUTE", "Hindsight-guided Adaptation for Robot Policies", "Foresight-guided Language-action Utility for Test-time Evaluation", "CARLA", "Bench2Drive", "Fail2Drive", "SteerVLA", "π0.5-AD"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.13865v1
  - label: Project and driving videos
    url: https://harp-flute.github.io/
  - label: SteerVLA weights
    url: https://huggingface.co/cltan/steervla
  - label: π0.5-AD weights
    url: https://huggingface.co/cltan/harp-flute-pi
  - label: Paper and figure license · CC BY 4.0
    url: https://creativecommons.org/licenses/by/4.0/
summary: "HARP uses a completed drive to teach the high-level policy which command to give earlier. On 16 selected Fail2Drive routes, a hybrid policy scored 63.53 before adaptation, 60.44 with HARP alone and 74.65 when FLUTE also checked the proposed paths."
summary_ko: "HARP는 주행을 돌려보며 사고에 앞서 어떤 지시를 내렸어야 했는지 상위 policy에 가르친다. Fail2Drive에서 고른 16개 경로에서 hybrid policy의 평균 driving score는 HARP 단독으로 63.53에서 60.44로 떨어졌고, 후보 경로까지 평가하는 FLUTE를 함께 쓰자 74.65로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.agentic-robotics, topic.embodied-ai, contribution.method, artifact.policy, artifact.training-recipe, system.hierarchical-policy, agent.subgoal-planning, agent.episodic-memory, inference.reranking]
featured_tags: [system.hierarchical-policy, inference.reranking, family.vla, adapt.lora, protocol.closed-loop-rollout]
conditions:
  - label: "CARLA · SimLingo driving demonstrations · shared pretraining for three hierarchical policies"
    source: "§4.1 and Appendix A.1, PDF pp. 7–8 and 18"
    tags: [family.vla, learning.behavior-cloning, trainstage.pretraining, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, annotation.language-instruction, release.open-weights]
  - label: "HARP · hindsight coaching and high-level route-specific updates from CARLA interaction"
    source: "§§3.1–3.2, Fig. 2, Appendix F and Table 18"
    tags: [methodrole.proposed-method, family.vlm, learning.supervised-learning, objective.next-token-prediction, trainstage.fine-tuning, adapt.lora, collectionmethod.autonomous-collection, dataunit.video-clip, annotation.pseudo-label, modality.language, evalenv.simulation, execution.action-chunking, agent.episodic-memory, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.verifier-input]
  - label: "FLUTE · four candidate paths from the same front image · Qwen3.8-27B critic"
    source: "§3.1, Appendix B, Fig. 6 and Tables 5, 19"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, inference.sampling, inference.reranking, inference.test-time-search, execution.receding-horizon, evalenv.simulation, metric.latency]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.critic-input, stage.inference-only]
  - label: "Hybrid SteerVLA planner and frozen π0.5-AD executor · Bench2Drive · 16 CARLA routes, three seeds"
    source: "§§4.1–4.2, Fig. 3a and Table 10"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, evalenv.simulation, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.task-score, statistics.multiple-seeds, statistics.confidence-interval, statistics.standard-deviation, probe.controlled-ablation]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "Hybrid SteerVLA planner and frozen π0.5-AD executor · Fail2Drive · 16 CARLA routes, three seeds"
    source: "§§4.1–4.2, Fig. 4b and Table 11"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, evalenv.simulation, modality.language, protocol.closed-loop-rollout, execution.closed-loop, exposure.out-of-distribution, metric.task-score, statistics.multiple-seeds, statistics.confidence-interval, statistics.standard-deviation, probe.controlled-ablation]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.policy-input]
  - label: "Original hybrid policy, unadapted and without FLUTE · same 16 CARLA routes per benchmark"
    source: "§4.2, Fig. 3 and Tables 10–11, Base columns"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, learning.behavior-cloning, protocol.closed-loop-rollout, metric.task-score, probe.matched-baseline, statistics.multiple-seeds]
  - label: "HARP alone with π0.5-AD · route-specific CARLA adaptation"
    source: "§4.4, Fig. 5 and Tables 8–9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, methodrole.ablation, family.vla, lineage.foundation-vla, modelname.paligemma, evalenv.simulation, trainstage.fine-tuning, probe.controlled-ablation, protocol.closed-loop-rollout, metric.task-score, statistics.multiple-seeds]
  - label: "HARP alone with SteerVLA · route-specific CARLA adaptation"
    source: "§4.4, Fig. 5 and Tables 8–9"
    tags: [methodrole.proposed-method, methodrole.ablation, family.vla, lineage.vlm, evalenv.simulation, trainstage.fine-tuning, probe.controlled-ablation, protocol.closed-loop-rollout, metric.task-score, statistics.multiple-seeds]
  - label: "VLM version of YAY Robot · foresight intervention before the hybrid executes a command"
    source: "§4.3, Appendix C.2 and Tables 14–15"
    tags: [methodrole.baseline, evalenv.simulation, family.vlm, trainstage.fine-tuning, learning.supervised-learning, protocol.closed-loop-rollout, metric.task-score, statistics.multiple-seeds]
  - label: "Residual SAC · online adjustment of the hybrid policy’s driving controls"
    source: "§4.3, Appendix C.1 and Tables 12–13"
    tags: [methodrole.baseline, evalenv.simulation, learning.online-rl, protocol.closed-loop-rollout, metric.task-score, statistics.multiple-seeds]
  - label: "Four training routes, fifth route held out · Bench2Drive and Fail2Drive CARLA groups"
    source: "Appendix D.2, Fig. 7 and Tables 16–17"
    tags: [evalenv.simulation, exposure.held-out, unseen.unseen-scene, goal.generalization, protocol.closed-loop-rollout, metric.task-score, statistics.standard-deviation]
figures:
  - image: /paper/p/2612.13865/images/harp-hindsight-and-foresight.webp
    alt:
      en: "A left turn ends in a collision. The hindsight coach labels earlier decisions and mixes corrections into training. The test-time critic scores alternative commands and paths."
      ko: "좌회전 중 충돌한 주행에서 coach가 앞선 판단을 교정해 학습하는 과정과, 새 주행에서 critic이 후보 경로들을 평가하는 과정."
    caption:
      en: "In the left panel the collision is already in the log, so the coach can trace risk back through the turn. In the right panel the future is still open. The critic sees a separate path for each proposed maneuver. Figure by Glossop et al., CC BY 4.0."
      ko: "왼쪽은 이미 기록된 충돌을 보고 좌회전의 어느 판단부터 위험했는지 거슬러 올라간다. 오른쪽은 아직 움직이기 전이어서 critic이 각 지시에서 나온 예상 경로를 살핀다. Glossop 외, CC BY 4.0."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.13865v1#S2.F2
  - image: /paper/p/2612.13865/images/harp-blocked-emergency-vehicle.webp
    alt:
      en: "Six front-camera frames show a fire engine blocking the road. The base car approaches and collides in the top row. The adapted car slows and holds position in the bottom row."
      ko: "전방 카메라에 소방차가 나타난 두 번의 주행. 위의 기본 차량은 가속해 충돌하고 아래의 적응한 차량은 감속해 멈춘 상태를 유지한다."
    caption:
      en: "Read each row from left to right as a separate rollout. The last frame captures the consequence of two different sequences of commands. Cropped to panel b from the original figure by Glossop et al., CC BY 4.0."
      ko: "각 줄은 별도 rollout이다. 왼쪽에서 오른쪽으로 읽으면 두 지시 시퀀스가 마지막 프레임에서 서로 다른 결과로 이어진다. Glossop 외의 원본에서 b 패널을 발췌했다. CC BY 4.0."
    locator: "Fig. 4b · PDF p. 9"
    source: https://arxiv.org/html/2612.13865v1#S4.F4.sf2
  - image: /paper/p/2612.13865/images/harp-benchmark-comparison.webp
    alt:
      en: "Driving score bars for two selected CARLA route sets, behavioral cloning baselines, online methods, and the four conditions of the hybrid policy."
      ko: "선정된 CARLA 경로 두 집합에서 behavior cloning 기준선, 온라인 적응 방법, hybrid policy의 네 조건을 비교한 driving score 막대와 시드 표준편차."
    caption:
      en: "The final four bars in each panel use the same hybrid. Read them in the order base, FLUTE, HARP, both. The whiskers show standard deviation across seeds. Figure by Glossop et al., CC BY 4.0."
      ko: "각 패널의 마지막 막대 네 개가 같은 hybrid의 기본 상태, FLUTE 단독, HARP 단독, 두 방법 병용이다. 오차 막대는 시드 사이 표준편차다. Glossop 외, CC BY 4.0."
    locator: "Fig. 3 · PDF p. 9"
    source: https://arxiv.org/html/2612.13865v1#S4.F3
---

## At a Glance

- **Problem.** A car can follow an instruction to accelerate and discover a few moments later that it should have waited. A collision score gives little guidance about which earlier instruction needs to change.
- **Contribution.** HARP uses video and telemetry from a drive to teach a high-level policy better commands. Its language-conditioned driving policy continues to convert those commands into motion.
- **Novelty.** A hindsight coach pairs the original observation with a corrected command. At the next deployment, an optional critic called FLUTE evaluates both the proposed command and the path the vehicle would take under it.
- **Evidence.** The two stages together raised the hybrid policy’s mean driving score from 68.54 to 74.39 on 16 selected Bench2Drive routes and from 63.53 to 74.65 on 16 selected Fail2Drive routes in CARLA.
- **Limitation.** The main experiment tunes a separate policy per route. Both confidence intervals for the mean route gain include zero, and the four-candidate critic takes 7.66 seconds per query.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### The car that kept accelerating

A fire engine blocks the road ahead in the Fail2Drive example. The front camera shows the obstruction while there is still space between the vehicles. In the top row of Figure 4b the base policy keeps telling the simulated car to accelerate. The first two images show the gap closing. The third shows a collision. An overall driving score would tell the system how that episode ended. To do better on the next drive it needs to locate an earlier decision at which a different instruction could still change the outcome. [Figure 4b and the authors’ account][blocked]

The vehicle has two policies with different jobs. Given the current observation and an external routing instruction, the high-level policy writes a short driving subtask. A route instruction may stay in force while the right subtask changes from proceeding along the lane to slowing and waiting. The low-level policy receives the observation and subtask and predicts a chunk of waypoints. In the main experiments the authors pair the SteerVLA high-level model with the π0.5-AD low-level model. SteerVLA builds its two levels from InternVL2-1B. The driving version of π0.5 uses PaliGemma-3B and a language-conditioned flow-matching action expert. Both learned the same subtask vocabulary during driving pretraining, so a command from one can condition the other. [Policy definition, §3][method] · [Base policies, Appendix A.1][base]

HARP records the camera sequence together with timestamped routing instructions, proposed subtasks, actions, vehicle speed, steering, brake, throttle and collision events. After a window of interaction, the Gemini-3.7-Flash coach sees what happened next. It compares the motion in the video with the instruction active at the time, and the collision log anchors the moment of contact. A separate trace shows where route progress stalled. The coach can mark an action chunk as good, immediately bad, a precursor to a bad outcome, or one with too little evidence. This lets it assign some responsibility to the earlier acceleration while braking would still have helped. The coach sees examples of the language the low-level policy has learned, plus a memory summarizing strategies tried in earlier episodes and their driving scores. Those constraints help it choose commands consistent with one strategy over several chunks. [Hindsight reflection, §§3.1–3.2][coach] · [Coach inputs and prompts, Appendix F][prompts]

### What changes between two drives

For a corrected chunk the training input is the image and route instruction the driver had when making the decision. The target is the coach’s replacement subtask. A good chunk keeps its original command. The observed collision can thus influence the target while the input stays usable on a future approach, before any collision occurs. In the blocked-road example the authors describe the base proposals as accelerating and the updated high-level policy as also producing deceleration and stopping commands. These are counterfactual labels. The earlier recording establishes what happened when the car accelerated. A subsequent rollout tests whether the new command produces the intended motion. [§3.1][coach] · [§4.2][main]

Only the high-level policy undergoes these updates. Half the sampling weight in each training batch goes to the original pretraining data, 45% to corrected examples and 5% to retained good examples. Two thirds of the corrective share goes to precursor decisions and one third to bad decisions. The loss increases the likelihood of the target subtask, with a KL penalty of 0.05 from the updated distribution to the original policy. This gives an earlier risky decision its own training target and keeps ordinary driving examples in the mixture. The authors run ten LoRA gradient steps every 200 simulator steps, with batch size 64 and learning rate 0.00001. They freeze the low-level waypoint policy throughout. The paper gives two timings for refreshing the high-level instruction. Table 18 lists five environment steps and Appendix A.1 describes a six-step interval when reporting latency. [Base query timings][base] · [Training mixture and objective][coach] · [Table 18][training]

At deployment the high-level policy can now propose a stop, but its sentence alone gives the driver no evidence about the path that will be executed. FLUTE samples four subtasks and obtains the low-level waypoint sequence for each. It provides Qwen3.8-27B with a 704 × 352 front view to describe once for the four candidates. It then overlays each candidate’s vehicle footprints on the image and supplies the routing instruction, the candidate text and the numerical path. The ten future steps span 2.5 seconds. The footprint colors give their time order. Image overlap with the fire engine is a clue whose meaning depends on distance and timing. The four paths are predictions from the current observation. [Appendix B and Figure 6][critic] · [Candidate input, Listing 3][candidate]

The critic estimates progress from answer probabilities for distances between zero and ten metres. Five other questions cover route compatibility, suitability of the maneuver, collision, traffic-rule violation and leaving the road. Each binary answer uses the normalized logits for the two response tokens. The authors weight collision risk more heavily in Fail2Drive, raising its coefficient from 1 to 8. FLUTE chooses the highest utility among candidates whose three risk probabilities each fall below 0.8. If all four fail that filter, it chooses the lowest weighted risk. The controller executes a prefix of the selected path and queries the low level again after three simulation steps. On the blocked road, HARP made stopping available and FLUTE selected a path that slowed the car and kept it in front of the fire engine. In the lower row of the figure the vehicle slows, reaches a stop and then holds position. Table 11 gives this route a mean score of 49.38 for the base policy, 88.33 for HARP, 60.00 for FLUTE and 100.00 for both, over three evaluation seeds. [Reward and decision rule][reward] · [Table 19][ranking] · [Table 11][f2d]

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="en" %}

## Evidence

### Changing one or both stages on the same hybrid

The unit of evaluation is a closed-loop drive in CARLA. A new action can change the car’s position and therefore its next front-camera image. The authors selected 16 routes from each benchmark, prioritizing scenarios where behavior-cloning methods scored poorly. They kept one difficult variant per route type, excluded routes on which SteerVLA had already scored 100, and excluded situations that needed another camera, such as an emergency vehicle approaching from behind. The three base policies had learned from 3.1 million SimLingo samples recorded at 4 Hz with a CARLA driving expert. Fail2Drive scenarios were absent from that pretraining. For the main HARP comparisons, each adapted policy gained experience on the particular route later used for its evaluation. [Experimental setup][setup] · [Route selection and training data][routes]

The simulator runs at 20 Hz and records 1024 × 512 images. Each online method gets up to 10,000 environment steps per route, about eight minutes of simulated driving. Three consecutive training episodes with a perfect score end training early. The authors then evaluate over three seeds, giving 48 route–seed episodes per benchmark subset for each condition. Driving score (DS) combines progress, collision avoidance and compliance with traffic rules. The table reports mean DS and standard deviation across seeds. The last column gives the authors’ mean difference across routes and its 95% confidence interval. [§4.1][setup] · [§4.2][main] · [Tables 10–11][b2d]

| CARLA benchmark subset | Base | HARP only | FLUTE only | HARP + FLUTE | Combined gain in DS, 95% CI |
| --- | ---: | ---: | ---: | ---: | --- |
| Bench2Drive, 16 routes | 68.54 ± 9.46 | 71.01 ± 2.28 | 71.97 ± 1.60 | 74.39 ± 2.49 | +5.86 [−5.35, +17.06] |
| Fail2Drive, 16 routes | 63.53 ± 4.17 | 60.44 ± 3.83 | 66.40 ± 0.12 | 74.65 ± 3.21 | +11.12 [−1.08, +23.33] |

On Fail2Drive, changing the hybrid’s command generator alone reduced the mean score by 3.09 points, while adding the same four-candidate selector to that adapted policy brought its score to 74.65. Selecting among proposals from the original generator gave 66.40. Those three conditions answer different questions. HARP can introduce a maneuver absent from a particular set of proposals. FLUTE can check whether the resulting waypoint geometry warrants choosing it. The 8.5% and 17.5% gains in the abstract are relative to the base DS on these subsets. Route effects vary in both directions, and both confidence intervals include zero. The fire engine is an example of the mechanism working, while the intervals describe how far the average improvement can be generalized from this sample. [Figure 3][results] · [Per-route results][f2d]

{% assign result_plot = page.figures[2] %}{% include paper-figure.html figure=result_plot lang="en" %}

### Which policies and routes benefit

HARP alone changed the interpretation when the authors swapped the underlying policies. On Bench2Drive, π0.5-AD went from 62.64 to 67.03 DS, and SteerVLA from 62.89 to 72.11. Yet on one unsignalized left turn π0.5-AD fell from 86.67 to 45.00 and SteerVLA rose from 73.33 to 100.00. On Fail2Drive, Table 9 reports an increase from 28.47 to 46.50 for π0.5-AD and a decrease from 52.62 to 48.24 for SteerVLA. There is a reporting discrepancy for the former baseline. The 16 printed base scores in Table 9 average 30.08, whereas the 16 base scores in Table 2 average the reported 28.47. The authors suggest that a stronger planner can still struggle when its low-level policy has trouble following a corrected command outside the training distribution. They support this interpretation with policy comparisons and qualitative observations. [Table 8][otherb] · [Table 9][otherf] · [Table 2][baselines] · [§4.4][policy-effects]

Two other comparisons locate the boundary. YAY Robot in this study uses a VLM to correct a command before the vehicle executes it. It updates the high-level policy on the same schedule as HARP, but lacks the outcome of the proposed action when it intervenes. Its hybrid scored 62.93 and 48.11 on the two subsets. Residual RL instead adjusts the base driving controls from a scalar reward. It scored 74.67 on Bench2Drive, slightly above the combined method, and 59.69 on Fail2Drive. In a separate transfer test the authors pooled labels from four routes and held out a fifth. The Bench2Drive junction group rose from 57.6 to 68.3 DS, while the Fail2Drive blocked-road group fell from 72.3 to 55.8. Learning to stop for the fire engine on its own route and learning when to stop on a new route are separate experimental results. [Baseline designs][alternatives] · [Tables 12–15][rl] · [Held-out tests, Tables 16–17][transfer]

## Further Analysis

The reusable part of HARP is the training pair it constructs. A later event supplies a precise language target for an earlier observation, and the language interface makes it possible to test the correction with the existing controller. [§3.1][coach]

**Limitation (authors).** The frozen low level limits which corrections can become useful motion. The measured FLUTE query took 5.50 seconds for the scene description and 2.16 seconds to score four paths, bringing wall-clock latency to 7.66 seconds against a 0.15-second simulated interval between low-level queries. [Conclusion][conclusion] · [Table 5][latency]

**Proposed check.** To distinguish useful proposal coverage from accurate selection on a held-out route, save all four candidate paths from identical starting states, replay each in simulation and compare the best realized outcome with the outcome chosen by FLUTE. [Appendix B][critic] · [Appendix D.2][transfer]

### Related Papers

- [How Robota-RSI revises instructions and tools using execution feedback](/paper/p/2612.13193/)
- [How LoopROS turns failures into rules and motion tools](/paper/p/2612.16642/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 가속하라는 지시를 잘 따른 차도 잠시 뒤 충돌할 수 있다. 최종 주행 점수 하나로는 앞선 어느 지시를 바꿔야 사고를 피할지 알기 어렵다.
- **기여.** HARP는 주행 영상과 계측값을 돌려보며 상위 policy에 더 적절한 지시를 가르친다. 지시를 차량의 운동으로 바꾸는 일은 기존 하위 policy가 맡는다.
- **Novelty.** Hindsight coach가 과거 관측에 교정한 지시를 붙여 학습시킨다. 새 주행에서는 선택적으로 FLUTE를 불러 그 지시와 실제로 예측된 경로를 함께 평가할 수 있다.
- **검증.** CARLA에서 선정한 Bench2Drive 16개 경로의 hybrid policy는 두 방법을 함께 썼을 때 평균 driving score가 68.54에서 74.39로 올랐다. Fail2Drive 16개 경로에서는 63.53에서 74.65로 올랐다.
- **한계.** 주 실험은 경로마다 policy를 따로 적응시켰다. 두 집합 모두 경로 평균 개선의 신뢰구간에 0이 들어가며, 후보 네 개를 평가하는 critic 호출에는 7.66초가 걸렸다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 소방차를 보고도 계속 가속했던 이유

Fail2Drive의 한 경로에서는 소방차가 도로를 가로막는다. Fig. 4b의 위쪽 첫 프레임을 보면 두 차 사이에 아직 거리가 있고 전방 카메라로 소방차를 볼 수 있다. 기본 policy가 내린 지시는 차로를 따라 가속하라는 것이었다. 두 번째 프레임에서도 지시는 가속이고, 마지막 프레임에는 소방차가 화면을 채우며 충돌이 기록된다. 낮은 점수는 이 주행이 어떻게 끝났는지 알려 준다. 다음 주행을 고치려면 이미 소방차에 닿은 순간에서 더 거슬러 올라가, 다른 지시를 내렸다면 속도를 줄일 여지가 있었던 판단을 찾아야 한다. [Fig. 4b와 저자의 해석][blocked]

이 차에는 서로 다른 일을 맡은 두 policy가 있다. 상위 policy는 현재 관측과 외부에서 받은 routing instruction을 보고 당장 할 기동을 짧은 언어 지시인 subtask로 쓴다. 계속 같은 길로 가라는 경로 명령이 유효해도 앞에 장애물이 나타나면 다음 subtask는 감속하거나 기다리는 것으로 바뀔 수 있다. 하위 policy는 같은 관측과 subtask를 받아 앞으로 지날 위치인 waypoint를 여러 개 묶은 action chunk를 낸다. 주 실험의 hybrid는 SteerVLA의 상위 모델에 π0.5-AD의 하위 모델을 연결했다. SteerVLA는 상·하위 모델을 각각 InternVL2-1B에서 학습했다. 주행용 π0.5는 PaliGemma-3B와 언어를 조건으로 waypoint를 만드는 flow-matching action expert를 쓴다. 두 모델을 주행 데이터로 학습할 때 같은 방식으로 정제한 subtask를 사용했기 때문에 한쪽이 쓰는 표현으로 다른 쪽에 지시할 수 있다. [§3의 policy 정의][method] · [Appendix A.1][base]

HARP가 회고하는 자료에는 전방 영상, 시각별 경로 명령과 당시 생성한 subtask, 실행 동작이 들어간다. 속도, 조향, 브레이크, 스로틀과 충돌 발생 시점도 함께 기록한다. 일정 구간을 달리고 나면 Gemini-3.7-Flash가 coach 역할을 한다. 그때 유효했던 명령을 영상에서 보이는 움직임과 대조하고, 충돌 로그로 접촉 순간을 확인한 다음, 경로 진척도가 멈춘 부분도 살핀다. 그 결과 각 action chunk를 적절했던 판단, 이미 나쁜 결과를 낸 판단, 뒤의 실패로 이어질 수 있었던 앞선 판단, 근거가 약한 구간으로 분류할 수 있다. 이 구분 덕분에 감속할 거리가 남아 있을 때 내린 가속 지시에도 학습 신호가 생긴다. Coach는 하위 policy가 학습한 지시의 예문과, 앞선 episode에서 어떤 전략을 시도해 얼마의 점수를 얻었는지 요약한 기록도 읽는다. 연속된 여러 구간에 교정안을 쓸 때 각 지시가 같은 주행 전략을 따르도록 돕는 정보다. [§§3.1–3.2][coach] · [Appendix F의 coach 입력과 prompt][prompts]

### 과거의 충돌을 다음 접근에 쓰는 법

교정이 필요한 구간에서는 결정을 내리던 당시의 영상과 경로 명령을 학습 입력으로 삼고, coach가 제안한 대체 subtask를 target으로 둔다. 잘 달린 구간에는 원래 지시를 남긴다. 뒤늦게 확인된 충돌은 target을 정할 때 쓸 수 있고, 새로 소방차에 접근할 때는 그 시점의 영상만 있어도 상위 policy가 지시를 예측할 수 있다. 저자에 따르면 그림의 기본 policy가 내놓은 지시는 가속에 몰려 있었고 HARP를 적용한 뒤에는 감속과 정지도 생성할 수 있게 됐다. 다만 과거 영상에 실제로 찍힌 일은 가속했을 때의 충돌이다. 새 지시가 실제로 차를 멈추게 하는지는 다음 rollout에서 확인하게 된다. [§3.1][coach] · [§4.2][main]

학습 중 바뀌는 부분은 상위 policy다. Batch에서 원래 pretraining 데이터의 sampling weight는 50%, 교정한 표본은 45%, 잘한 판단에서 원래 지시를 유지한 표본은 5%다. 교정 표본 몫의 3분의 2는 사고에 앞선 precursor, 나머지 3분의 1은 직접 나쁜 결과를 낸 구간에 배정한다. Loss는 target subtask의 로그 가능도를 높이며, 업데이트 중인 분포에서 원래 policy 분포로 계산한 KL divergence에 0.05를 곱해 지나친 변화를 억제한다. 따라서 마지막 충돌 직전의 한 장면에만 수정량이 몰리지 않고, 평소의 주행 지시도 계속 학습 batch에 남는다. 환경 200 step마다 batch size 64, learning rate 0.00001로 LoRA gradient update를 10번 수행한다. 이 과정에서 waypoint를 내는 하위 policy의 파라미터는 고정된다. 상위 지시의 갱신 간격은 원문에서 두 값이 나온다. Table 18은 환경 5 step, Appendix A.1의 inference 시간 계산은 6 step을 명시한다. [기본 policy 호출 간격][base] · [학습 혼합비와 목적함수][coach] · [Table 18][training]

새 주행에서 상위 policy가 정지라는 말을 쓸 수 있게 돼도 그 말에 연결되는 실제 궤적은 하위 policy가 결정한다. FLUTE는 상위 policy에서 subtask 네 개를 뽑고 각 subtask에 대응하는 waypoint를 하위 policy에서 얻는다. Critic인 Qwen3.8-27B에는 먼저 704 × 352 전방 이미지를 주어 네 후보가 공유할 장면 설명을 한 번 생성하게 한다. 이어 각 후보가 차지할 차체의 위치와 폭을 같은 이미지에 투영하고 경로 명령, subtask와 수치형 경로 좌표를 함께 준다. 미래 10 step이 덮는 시간은 2.5초다. 이미지에 겹쳐 그린 차체의 색깔은 시간 순서를 나타낸다. 소방차와 예상 차체가 화면에서 겹쳐 보여도 실제 접촉을 예측하려면 상대 거리와 그 위치에 도착할 시점을 함께 살펴야 한다. 이때 각 후보가 받는 정보는 현재 장면과 앞으로 취할 수 있는 동작이다. [Appendix B와 Fig. 6][critic] · [Listing 3][candidate]

Critic은 0m부터 10m까지의 응답 확률로 경로 진척의 기댓값을 구한다. 별도의 다섯 질문은 경로 명령과의 양립 가능성, 지금 기동의 적절성, 충돌, 교통법규 위반, 도로 이탈을 다룬다. 이진 판정의 확률은 참과 거짓 응답 토큰의 logit을 정규화해서 얻는다. 장애물이 더 생소한 Fail2Drive에서는 충돌 위험에 곱하는 계수를 Bench2Drive의 1에서 8로 높였다. FLUTE는 세 위험 확률이 각각 0.8 미만인 후보 중 종합 점수가 가장 높은 궤적을 선택하고, 네 후보가 전부 탈락하면 가중 위험이 가장 낮은 궤적을 고른다. Controller는 선택한 궤적의 앞부분을 실행하며, 하위 policy는 환경 3 step 뒤 새 관측에서 다시 경로를 낸다. 소방차가 길을 막은 장면에서 HARP는 정지 지시를 후보로 만들었고 FLUTE는 실제로 감속해 소방차 앞에서 멈추는 경로를 골랐다. 그림 아래쪽의 세 프레임은 감속, 정지에 이르는 과정, 정지 상태 유지를 차례로 보여 준다. Table 11에서 이 경로의 평가 시드 세 개 평균은 기본 49.38, HARP 단독 88.33, FLUTE 단독 60.00, 병용 100.00 DS다. [후보 점수와 선택 규칙][reward] · [Table 19][ranking] · [Table 11][f2d]

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="ko" %}

## 검증 결과

### 같은 hybrid에서 생성과 선택을 각각 바꾼 비교

검증 단위는 CARLA에서 한 경로를 달리는 closed-loop rollout이다. 방금 실행한 행동이 차량 위치를 바꾸므로 다음 전방 영상도 달라진다. 저자들은 behavior cloning 방법들이 낮은 점수를 얻은 사례를 중심으로 각 benchmark에서 16개 경로를 골랐다. 유사한 경로의 여러 변형 가운데 어려운 한 개를 남겼고, SteerVLA가 이미 100점을 받은 경로는 제외했다. 뒤쪽에서 긴급차가 접근하는 상황처럼 전방 카메라 하나로 핵심 사건을 관측할 수 없는 경우도 뺐다. 기본 policy 세 종류는 CARLA에서 주행 expert가 4 Hz로 수집한 SimLingo 표본 310만 개로 학습했다. Fail2Drive 상황은 이 pretraining 데이터에 들어가지 않았다. 주 실험에서 HARP를 쓰는 policy는 평가받을 경로를 미리 여러 차례 달리며 해당 경로의 경험으로 따로 적응한다. [§4.1][setup] · [Appendix A의 경로 선정과 데이터][routes]

시뮬레이터는 20 Hz로 실행하고 1024 × 512 이미지를 수집했다. 온라인 방법마다 한 경로에서 쓸 수 있는 예산은 환경 10,000 step, 시뮬레이션 시간으로 약 8분이다. 학습 중 세 episode 연속 100점이면 일찍 마친 뒤 세 시드로 평가한다. 한 조건에서 각 benchmark당 16개 경로 × 3개 시드, 즉 48개 경로·시드 조합을 평가한 셈이다. Driving score(DS)는 경로 진행, 충돌 회피, 교통법규 준수를 함께 반영한다. 표의 ±는 시드 사이 표준편차이고 마지막 열은 저자들이 보고한 경로별 개선의 평균과 95% 신뢰구간이다. [§4.1][setup] · [§4.2][main] · [Tables 10–11][b2d]

| CARLA 평가 집합 | 기본 | HARP 단독 | FLUTE 단독 | HARP + FLUTE | 병용 시 DS 변화와 95% 신뢰구간 |
| --- | ---: | ---: | ---: | ---: | --- |
| Bench2Drive 16개 경로 | 68.54 ± 9.46 | 71.01 ± 2.28 | 71.97 ± 1.60 | 74.39 ± 2.49 | +5.86 [−5.35, +17.06] |
| Fail2Drive 16개 경로 | 63.53 ± 4.17 | 60.44 ± 3.83 | 66.40 ± 0.12 | 74.65 ± 3.21 | +11.12 [−1.08, +23.33] |

Fail2Drive에서는 hybrid의 지시 생성기만 고치자 평균 점수가 3.09점 떨어졌고, 그 policy에 후보 네 개를 평가하는 FLUTE를 더하자 74.65점이 됐다. 원래 생성기가 낸 후보에 FLUTE만 쓰면 66.40점이었다. 세 조건을 나란히 보면 무엇을 새로 제안할 수 있는지와 그중 어느 경로가 실제 지시를 잘 따를지를 따로 볼 수 있다. HARP는 그 장면에서 원래 잘 나오지 않던 기동을 제안하게 하고, FLUTE는 그 지시에서 생성된 waypoint의 모양까지 보고 실행할 후보를 고른다. 초록의 8.5%와 17.5%는 각 집합에서 기본 DS 대비 병용 시 얻은 상대 증가율이다. 개별 경로에는 상승과 하락이 모두 있었고 두 신뢰구간 모두 0을 포함한다. 소방차 한 장면에서는 두 단계가 어떻게 작동했는지 볼 수 있고, 전체 경로에 어느 정도의 평균 개선을 기대할 수 있는지는 별도의 불확실성을 갖는다. [Fig. 3][results] · [경로별 결과][f2d]

{% assign result_plot = page.figures[2] %}{% include paper-figure.html figure=result_plot lang="ko" %}

### 어떤 policy와 경로에서 개선됐는가

HARP 단독의 효과는 기반 policy를 바꾸면 방향까지 달라졌다. Bench2Drive에서 π0.5-AD 평균은 62.64에서 67.03, SteerVLA는 62.89에서 72.11로 올랐다. 그러나 같은 비신호 교차로 좌회전 경로에서 π0.5-AD는 86.67에서 45.00으로 떨어지고 SteerVLA는 73.33에서 100.00으로 올랐다. Fail2Drive에서 Table 9가 보고한 평균은 π0.5-AD가 28.47에서 46.50, SteerVLA가 52.62에서 48.24다. 첫 수치에는 원문 표 사이 차이가 있다. 필자가 Table 9의 π0.5-AD 기본 점수 16개를 평균하면 30.08이고 Table 2에 인쇄된 기본 점수 16개를 평균하면 저자가 보고한 28.47이다. 저자들은 상위 policy의 판단 능력이 좋아도 하위 policy가 분포 밖 장면에서 교정한 지시를 운동으로 옮기기 어려우면 개선이 제한될 수 있다고 해석한다. 이 설명의 근거는 policy 조합별 점수와 저자들의 정성 관찰이다. [Table 8][otherb] · [Table 9][otherf] · [Table 2][baselines] · [§4.4][policy-effects]

다른 방식으로 같은 hybrid를 적응시킨 결과도 있다. 이 논문의 YAY Robot은 VLM이 차가 움직이기 직전에 제안된 지시를 교정한다. 상위 policy의 갱신 주기는 HARP와 같되 개입할 때 그 동작이 실제로 어떻게 끝날지는 아직 볼 수 없다. 이 방식의 두 집합 점수는 각각 62.93과 48.11이었다. Scalar reward로 기본 주행 제어값을 조금씩 수정하는 residual RL은 Bench2Drive에서 74.67로 병용보다 소폭 높았고 Fail2Drive에서는 59.69였다. 별도의 전이 실험에서는 네 경로의 교정 라벨을 모아 학습하고 다섯 번째 경로를 남겨 평가했다. Bench2Drive의 교차로 그룹은 기본 57.6에서 68.3으로 올랐고 Fail2Drive의 도로 차단 그룹은 72.3에서 55.8로 떨어졌다. 같은 소방차 경로를 다시 달릴 때 멈출 수 있게 된 결과와, 처음 보는 길에서도 언제 멈춰야 할지 학습한 결과를 각각 측정한 셈이다. [Appendix C의 기준선][alternatives] · [Tables 12–15][rl] · [Appendix D.2와 Tables 16–17][transfer]

## 추가 분석

다른 계층형 policy에 가져갈 수 있는 설계는 **뒤에 벌어진 사건으로 앞선 관측의 언어 target을 만드는 법**이다. 교정안을 기존 controller가 받는 언어로 쓰면 다음 시도에서 움직임까지 바뀌었는지 확인할 수 있다. [§3.1][coach]

**한계(저자).** 하위 policy가 실행할 수 있는 동작의 범위가 교정의 효과를 제한한다. FLUTE는 장면 설명에 5.50초, 후보 네 개의 평가에 2.16초를 써 실제 경과 시간이 7.66초였다. 시뮬레이션에서 하위 policy를 다시 부르는 간격은 0.15초다. [결론][conclusion] · [Table 5][latency]

**확인 제안.** 새 경로에서 후보 생성과 선택 중 어느 쪽이 성능을 제한하는지 보려면 동일 초기 상태에서 얻은 후보 네 개를 각각 시뮬레이션으로 재생하고, 실제 결과가 가장 좋았던 후보와 FLUTE가 골랐던 후보의 결과를 대조할 수 있다. [Appendix B][critic] · [Appendix D.2][transfer]

[method]: https://arxiv.org/html/2612.13865v1#S3
[base]: https://arxiv.org/html/2612.13865v1#A1.SS1
[coach]: https://arxiv.org/html/2612.13865v1#S3.SS1
[prompts]: https://arxiv.org/html/2612.13865v1#A6
[blocked]: https://arxiv.org/html/2612.13865v1#S4.F4.sf2
[main]: https://arxiv.org/html/2612.13865v1#S4.SS2
[training]: https://arxiv.org/html/2612.13865v1#A5.T18
[ranking]: https://arxiv.org/html/2612.13865v1#A5.T19
[critic]: https://arxiv.org/html/2612.13865v1#A2
[candidate]: https://arxiv.org/html/2612.13865v1#LST3
[reward]: https://arxiv.org/html/2612.13865v1#A2.SS1
[setup]: https://arxiv.org/html/2612.13865v1#S4.SS1
[routes]: https://arxiv.org/html/2612.13865v1#A1
[results]: https://arxiv.org/html/2612.13865v1#S4.F3
[b2d]: https://arxiv.org/html/2612.13865v1#A4.T10
[f2d]: https://arxiv.org/html/2612.13865v1#A4.T11
[otherb]: https://arxiv.org/html/2612.13865v1#A4.T8
[otherf]: https://arxiv.org/html/2612.13865v1#A4.T9
[baselines]: https://arxiv.org/html/2612.13865v1#A1.T2
[policy-effects]: https://arxiv.org/html/2612.13865v1#S4.SS4
[alternatives]: https://arxiv.org/html/2612.13865v1#A3
[rl]: https://arxiv.org/html/2612.13865v1#A4.T12
[transfer]: https://arxiv.org/html/2612.13865v1#A4.SS2
[conclusion]: https://arxiv.org/html/2612.13865v1#S5
[latency]: https://arxiv.org/html/2612.13865v1#A2.T5

### 관련 논문

- [Robota-RSI가 실행 결과를 바탕으로 지시와 도구를 수정하는 과정](/paper/p/2612.13193/)
- [LoopROS가 실패 기록을 규칙과 동작 도구로 바꾸는 과정](/paper/p/2612.16642/)
