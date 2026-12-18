---
layout: paper-brief
nav_exclude: true
section: paper
title: "Live Imitation: Robot Learning in Minutes"
description: "Live Imitation trains a robot during human coaching. It poured wine in 16 of 16 trials after 22 minutes versus 12 of 16 after 44 minutes with alternating updates."
paper_id: "arxiv:2612.16126"
permalink: /paper/p/2612.16126/
comment_id: paper-2612.16126
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Aneesh Muppidi", "Lars Ankile", "John Hua Yao", "Ajay Sridhar", "Ji Woong (Brian) Kim", "Chelsea Finn"]
affiliations: ["Stanford University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16126v1
aliases: ["Live Imitation", "Online HG-DAgger", "kinesthetic teaching", "human-gated imitation learning"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.16126v1
  - label: Project and videos
    url: https://aneeshers.github.io/live-imitation/
  - label: Code and robot tutorial
    url: https://github.com/Aneeshers/live-imitation/tree/a4fb1b9462e155877c2e9bed87b61655db8b7eff
  - label: Figure license (CC BY 4.0)
    url: https://creativecommons.org/licenses/by/4.0/
summary: "While a person teaches two robot arms, a diffusion policy trains on earlier corrections and serves its latest weights during the next attempt. On pouring wine, continuous updates produced 16 successful pours in 16 trials after 22 minutes, against 12 of 16 after 44 minutes of alternating collection and retraining with the same total action count."
summary_ko: "사람이 두 로봇 팔을 손으로 가르치는 동안 diffusion policy는 앞선 교정을 학습하고, 진행 중인 시도에도 새 가중치를 사용한다. 와인 따르기에서 총 동작 수를 맞추자 수집과 학습을 번갈아 한 조건은 44분 후 16회 중 12회, 둘을 겹친 조건은 22분 후 16회 모두 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.policy, artifact.training-recipe, learning.imitation-learning, goal.sample-efficiency, goal.success-improvement, release.open-code, release.training-code, release.demo-video, repro.hyperparameters]
featured_tags: [learning.imitation-learning, collectionmethod.kinesthetic-teaching, modelname.diffusion-policy, armcount.bimanual, metric.real-robot-success-rate]
conditions:
  - label: "Live imitation on the real bimanual rig · RGB and joint positions · operator-guided demonstrations and corrections"
    source: "§3 Eq. 1, Algorithm 1, §§4.1–4.3, App. A.1–A.2, Table 3"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, family.action-model, mechanism.diffusion, backbone.cnn, backbone.mlp, fusion.concatenation, objective.noise-prediction, inference.multi-step, inference.sampling, learning.behavior-cloning, learning.supervised-learning, traincoverage.single-task-training, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, modality.proprioception, action.joint-position, action.gripper-command, control.position-control, execution.action-chunking, execution.receding-horizon, execution.asynchronous-inference, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.kinesthetic-teaching, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, annotation.action-label, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.training-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "IDQL selection on taking a photo · rank sampled chunks during online imitation"
    source: "§3, Fig. 6, App. A.3 Eq. 4, Table 4"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, learning.imitation-learning, learning.online-rl, inference.reranking, role.critic, execution.action-chunking, evalenv.real-robot, armcount.bimanual, task.grasping, scenario.long-horizon, scenario.multi-stage, annotation.success-label, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "Residual RL · freeze the imitation policy and add per-step corrections"
    source: "§3 Eq. 2, §4.5, Fig. 8, App. A.4 Eq. 5"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, learning.online-rl, role.critic, action.joint-position, evalenv.real-robot, armcount.bimanual, annotation.success-label, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Online HG-DAgger · offline demonstrations and policy training, then concurrent online imitation"
    source: "§4.2 and Table 1, Fig. 6, Tables 2 and 4"
    tags: [methodrole.baseline, learning.imitation-learning, learning.behavior-cloning, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.training-time, metric.sample-count]
  - label: "EXPO-FT and HIL-SERL · prior intervention-based RL systems with offline preparation"
    source: "§4.2, Table 1, Fig. 6 and Table 4"
    tags: [methodrole.baseline, learning.online-rl, role.reward-model, evalenv.real-robot, armcount.bimanual, annotation.success-label, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "Pouring wine · offline demonstrations, fixed-policy retraining rounds and fully online corrections"
    source: "§2.2 and Fig. 4b, §4.2 evaluation protocol"
    tags: [methodrole.ablation, learning.imitation-learning, evalenv.real-robot, armcount.bimanual, task.pouring, probe.controlled-ablation, ablation.data-matched, protocol.closed-loop-rollout, metric.sample-count, metric.success-rate, metric.training-time]
  - label: "Offline imitation trained on 1, 1.5 or 2 times the total steps collected during 40 minutes of live imitation"
    source: "§4.4, Fig. 7"
    tags: [methodrole.baseline, learning.imitation-learning, dataquality.data-scaling, evalenv.real-robot, protocol.closed-loop-rollout, metric.sample-count, metric.success-rate]
  - label: "Simultaneous training and inference on two NVIDIA A40 GPUs"
    source: "App. B.1–B.3, particularly the end-to-end profiling in B.3"
    tags: [acceleration.compilation, execution.asynchronous-inference, goal.inference-acceleration, goal.compute-efficiency, metric.latency, metric.throughput]
figures:
  - image: /paper/p/2612.16126/images/live-imitation-pouring-and-photo.webp
    alt:
      en: "The robot pours wine, holds a compact camera and pours water through a coffee dripper in three task photographs."
      ko: "로봇이 잔에 와인을 따르고, 작은 카메라를 들고, 오른쪽에서는 드리퍼에 커피 물을 붓는 원본 과제 사진."
    caption:
      en: "From left, the arms pour wine without spilling, take a photo and return the camera, or pour water into a coffee dripper and set down the kettle. Three panels cropped and arranged from the authors’ nine examples."
      ko: "왼쪽부터 잔 밖으로 흘리지 않고 와인 따르기, 촬영한 뒤 카메라를 제자리에 놓기, 드리퍼에 물을 붓고 주전자를 내려놓기다. 저자가 제시한 아홉 과제 중 세 패널을 발췌해 나란히 배열했다."
    locator: "Muppidi et al., Fig. 5 · PDF p. 8"
    source: https://arxiv.org/html/2612.16126v1#S4.F5
  - image: /paper/p/2612.16126/images/live-imitation-training-and-deployment.png
    alt:
      en: "A timeline aligns robot and GPU activity, and a second diagram marks weight deployments over the course of human data collection."
      ko: "로봇과 GPU가 수집·학습하는 시간을 나란히 표시하고, 사람 동작을 모으는 동안 policy 가중치가 바뀌는 시점을 그린 도식."
    caption:
      en: "Read down the three schedules on the left. Overlapping collection with training removes idle periods, and training from the first session also removes the separate offline stage. On the right, successive arrows show when a new policy starts receiving corrections."
      ko: "왼쪽의 세 시간표를 위에서 아래로 읽으면 수집과 학습을 겹칠 때 줄어드는 대기 시간, 첫 현장 세션에서 시작할 때 줄어드는 사전 준비 시간이 보인다. 오른쪽 화살표는 새 policy가 다음 교정을 받기 시작하는 시점이다."
    locator: "Muppidi et al., Fig. 2 · PDF p. 3"
    source: https://arxiv.org/html/2612.16126v1#S2.F2
  - image: /paper/p/2612.16126/images/live-imitation-pouring-comparison.png
    alt:
      en: "Four pouring-wine success bars read 13, 19, 75 and 100 percent, with 44 minutes inside the batch-online bar and 22 minutes inside the fully online bar."
      ko: "와인 따르기의 네 success rate가 13, 19, 75, 100%이고 뒤의 두 막대에 각각 44분과 22분이 적힌 그림."
    caption:
      en: "Cropped panel b. The bars show offline demonstrations matched in human actions, offline demonstrations matched in total actions, batch-online learning, and fully online learning, from left to right. Height is success over 16 trials. The times printed in the last two bars are learning minutes."
      ko: "원본의 b 패널. 왼쪽부터 사람 동작 수를 맞춘 offline, 전체 동작 수를 맞춘 offline, 교대로 재학습하는 batch-online, 계속 갱신하는 fully online이다. 높이는 평가 16회의 success rate이고 마지막 두 막대 안 숫자는 학습 시간(분)이다."
    locator: "Muppidi et al., Fig. 4b · PDF p. 5"
    source: https://arxiv.org/html/2612.16126v1#S2.F4
---

## At a Glance

- **Problem.** A strong policy at the start of online learning can conceal the time a person spent collecting demonstrations and the robot spent waiting for training.
- **Contribution.** A person can teach a new manipulation skill and correct it in one session, starting with random weights and an empty record of experience.
- **Novelty.** Human-guided segments from successful, finished episodes train a diffusion policy while the robot works. The next request for a chunk of motion reads the latest available weights, even halfway through an attempt.
- **Evidence.** On nine physical bimanual tasks, the best tested live variant reached 88–100% on seven in 17–40 minutes from power-on. It reached 63–69% on the other two within an hour, with 16 evaluation trials per reported rate. [§4][experiments]
- **Limitation.** The operator can take physical control, finish a difficult maneuver and label the outcome. Each success in a 16-trial evaluation moves the rate by 6.25 percentage points. [§§4.1–4.2][baselines]

{% assign scenes = page.figures[0] %}{% include paper-figure.html figure=scenes lang="en" %}

## Mechanism

### What happens between picking up the camera and putting it back?

Taking a photo is the longest sequence in the paper. The arms turn on a compact camera, lift it, take a picture and put it back. A demonstration shows one way through that sequence. An intervention teaches something different. If the robot has already turned the camera on but approaches it poorly, the operator can begin from the very pose the robot reached. This is an illustration of the learning rule. The published task defines the four stages and the authors report whole-task outcomes. Identifying which buttons caused individual failures would require stage-level labels. [§4.1][tasks] · [Algorithm 1][algorithm]

The rig has two arms with six arm joints and one parallel gripper each. The authors’ hardware tutorial identifies them as Trossen WidowX AI arms. One external camera and one camera at each wrist provide three 128 × 128 RGB images per observation. The policy also reads 14 measured arm and gripper positions. On the released rig the arm joints are measured in radians and the jaw openings in metres. At each 50 ms control step the robot sends 14 absolute position targets. During teaching, the operator uses a foot switch to take control, the arms support their own weight and the person guides them by hand. A gripper that was closed keeps its grip. Because the hand moved the arm directly, the position measured one control step later supplies the action label for that step. [Appendix A.1][robot] · [Hardware tutorial][tutorial]

Suppose that guidance gets the camera into the right position for the shutter. The operator can hand control back, guide the return motion, or end this attempt as a failure. The recorder keeps the observation, executed action and a flag for who controlled every step. It also takes an explicit success or failure label at the end. During the photo attempt the robot can use weights learned from earlier episodes, and the correction made while holding this camera enters the learner only after the episode is committed. If the operator marks success, the human-controlled portions contribute imitation targets. A failed attempt stays in the replay buffer and can supply transitions to the optional reinforcement learner. Even on a success, learning to imitate the entire mixed trajectory would also teach the approach that prompted the takeover. Equation 1 selects the operator’s portion. [§3 and Eq. 1][rule] · [Appendix A.2][imitation]

A supervised example starts at one of those human-controlled steps. Its target contains the next five 14-dimensional position vectors, stopping at the end of that human segment. A mask marks the valid entries, so a two-step correction can supply a target without borrowing three later commands from the policy. The learner adds Gaussian noise to the target at one of ten noise levels. A ResNet-34 trained from scratch reads the three camera views stacked along their channels and produces 512 visual features. A residual multilayer perceptron receives the features, normalized joints, noise level and noisy motion. Its loss measures squared error in the noise it predicts at the valid entries. Recovering actions from progressively less noisy versions then gives a way to generate a motion conditioned on a fresh view of the camera. [Appendix A.2][imitation]

Three different clocks matter during this sequence. The motor controller needs a target at 20 Hz. The imitation policy is queried every four steps, or 200 ms. One step before its current motion runs out, the robot supplies a new observation. Of the five target vectors returned, the first overlaps a command already committed, so the robot executes the remaining four. In plain imitation, the learner generates eight candidate chunks and the robot takes the first that passes its acceleration check. A polynomial blend joins neighboring chunks. Meanwhile, two NVIDIA A40 GPUs update the learner on earlier committed episodes. The implementation ingests episodes between blocks of five gradient steps and makes the finished block’s weights available to the next query. A request took 11.8 ms at the median. The separate 115 ms figure measures the median age of deployed weights at takeover. Both timings describe software behavior. Measuring how long the operator held the arms would require timestamps for each takeover. [Appendices A.1–A.2][robot] · [Table 3][hyperparameters] · [Appendix B.3][runtime]

{% assign schedule = page.figures[1] %}{% include paper-figure.html figure=schedule lang="en" %}

Starting from random weights still takes human examples. In the released tutorial the operator first provides successful demonstrations in the same session. The software normally uses ten to set per-joint normalization. The authors describe using seven or eight for a shorter session when the demonstrations cover the necessary joint motion. The tutorial also allows a successful hand-guided trajectory to be replayed without hands in view and accepted as an additional demonstration. This addresses a visible change from teaching to autonomous execution. These are operating details of the release. The experiments count time from power-on, and the photo evaluation scores completion of the whole sequence. [Tutorial, §§4–5][tutorial] · [§4.3][efficiency]

## Evidence

### Where do the extra successful pours come from?

For the wine task the robot must pick up both glass and bottle and pour without spilling. Figure 4b starts the imitation learners from random weights and holds the number of collected actions fixed for its main online comparison. The batch-online operator works with one fixed policy during a four-minute collection period. The robot then waits while that policy retrains for four minutes. Under the fully online schedule, the person can encounter newly learned behavior during collection. At the same total action count, batch-online learning completed 12 of 16 pours after 44 minutes and fully online learning completed 16 of 16 after 22 minutes. The 25-point difference is measured after both have gathered the same number of human and autonomous steps combined. Overlapping training saves waiting time, and the different policies met by the operator during collection can also change which mistakes receive labels. The matched count leaves the timing and content of individual takeovers free to differ. [§2.2][timing] · [Fig. 4b][fig4]

{% assign pouring = page.figures[2] %}{% include paper-figure.html figure=pouring lang="en" %}

The first two bars ask what happens if those interactions are spent on complete demonstrations instead. With as many human actions as fully online learning, offline imitation achieves 13% on pouring. Allowing as many demonstration actions as the live system’s human **and** autonomous actions raises that to 19%. The training set for each offline condition is fixed before training. A person can produce many successful pours this way without ever observing the pose of the bottle after this particular learner has positioned it. Across four additional tasks the authors varied the quantity further. At 40 minutes their live policies reached 88–100%, while offline policies trained to a plateau on twice the total number of steps reached 56–81%. Those ranges come from four tasks, and the direct comparisons with prior online systems use a different four-task group. [Fig. 4b][fig4] · [§4.4 and Fig. 7][moredata]

| Physical task and condition | Final success over 16 evaluations | Minutes from power-on |
| --- | --- | --- |
| Pour wine · live imitation / Online HG-DAgger | 16/16 (100%) / 12/16 (75%) | 22 / 92 |
| Take a photo · live imitation / live imitation with IDQL selection | 10/16 (63%) / 11/16 (69%) | 50 / 50 |
| Take a photo · Online HG-DAgger / EXPO-FT / HIL-SERL | 8/16 (50%) / 4/16 (25%) / 0/16 (0%) | 143 / 163 / 118 |

These are hardware evaluations on the authors’ task suite. All four online systems use the same robot, two GPUs and online learning budget for a given task. Online HG-DAgger also trains concurrently once its online phase starts, making it a useful comparison for the cost of preparation. It first collects 30 demonstrations and spends 45 minutes training an initial policy. EXPO-FT adds a learned reward classifier, and HIL-SERL collects demonstrations and trains a reward classifier. Their total times therefore differ even with the same 50 online minutes for the photo task. Table 4 reports rounded percentages. The counts above are reconstructed from its percentages and the stated denominator. Adding IDQL on the camera amounts to one extra successful photograph in this evaluation. [§4.2][baselines] · [Fig. 6][curves] · [Appendix C, Table 4][finals]

IDQL keeps training the imitation policy and adds critics that rank 16 motion chunks on the four actions that would actually execute. Success at the end of an episode provides the sparse reward. Both earlier autonomous steps and human corrections can inform the critics. Another optional variant freezes the imitation policy and trains a residual actor to add a bounded correction to each base action. That changes what the robot can execute in a way ranking alone cannot. Figure 6 uses the best tested variant for each task, whereas the two photo rows in Table 4 show how plain imitation and ranking each performed. The paper’s 12–25 percentage-point advantage over the strongest online baseline is the four-task, matched-online-time result for those selected variants. [§3][rule] · [Appendix A.3][selection] · [Fig. 6][curves]

Counting actions reveals a qualification even on pouring. Table 2 records the first *evaluation* at or above each threshold. Online HG-DAgger had reached 50% by 7,300 online steps. Live imitation’s first measured crossing was at 8,000 steps, when it also reached 75% and 100%. Online HG-DAgger reached 75% by 9,500 and finished at that rate. The count includes operator-controlled steps and excludes the baseline’s 30 earlier demonstrations. It bounds the time of crossing from above. Similarly, 22 minutes from power-on describes a learning session with a person available to guide and reset the robot. The authors even describe using a funnel to put the wine back in the bottle between attempts. A claim about minutes of hands-on teaching would require a separate measurement of the takeover intervals. [Table 2][samples] · [Authors’ notes on resets][tips]

## Further Analysis

The most informative comparison for a lab with one robot is the wine experiment, because it measures both successful pours and elapsed time with the amount of interaction held fixed. A reproducible design choice is to log who acted at each step, which episode supplied its label and which weight version the robot actually queried. The 16-trial denominator, and the one-trial difference between the two photo policies, set the precision of that comparison. [Fig. 4b][fig4] · [Table 4][finals]

**Proposed check.** Repeat the wine comparison with paired initial bottle and glass positions and record hands-on guidance, reset time and wall-clock learning time separately. This would show how much operator effort each schedule takes to reach the same independently evaluated success threshold.

### Related Papers

- [How Dex-DAgger lets a human correct finger motions through a glove](/paper/p/2612.10550/)
- [How SHEAR adds force feedback to assembly demonstrations](/paper/p/2612.16675/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Online 학습을 시작할 때의 success rate만 보면, 작업자가 시연을 모으고 로봇이 학습을 기다린 시간을 놓친다.
- **기여.** 무작위 가중치와 빈 replay buffer에서 시작해, 작업자가 같은 세션에서 양팔로 과제를 시연하고 policy가 어려워하는 부분을 고칠 수 있다.
- **핵심 방법.** 끝난 성공 episode에서 사람이 유도한 구간을 골라 diffusion policy를 학습한다. 로봇은 시도 도중에도 다음 동작 묶음인 action chunk를 요청할 때 최신 가중치를 사용한다.
- **실험.** 저자들의 실물 양팔 9개 과제 중 7개에서 과제별 최고 live variant가 전원 투입 후 17–40분에 88–100%, 나머지 2개에서는 한 시간 안에 63–69%에 도달했다. 각 success rate의 평가 횟수는 16회다. [§4][experiments]
- **한계.** 작업자가 직접 팔을 움직여 어려운 동작을 마무리하고 성공 여부를 표시할 수 있는 환경이다. 16회 평가에서는 한 번의 성공이 6.25%p에 해당한다. [§§4.1–4.2][baselines]

{% assign scenes = page.figures[0] %}{% include paper-figure.html figure=scenes lang="ko" %}

## 작동 원리

### 카메라를 집어 들어 다시 내려놓는 동안 무엇을 배우는가?

사진 찍기는 논문에서 순서가 가장 긴 과제다. 두 팔이 소형 카메라의 전원을 켜고, 카메라를 집어 들고, 사진을 한 장 찍은 뒤 제자리에 놓아야 한다. 처음부터 온전한 시연을 보여주면 이 순서대로 동작을 수행하는 한 가지 방법을 얻는다. 반면 카메라를 켜는 데 성공한 policy가 곧이어 잡을 위치를 잘못 잡았다고 가정해 보자. 이때 작업자가 개입하면 손과 카메라가 이미 어떤 자세에 놓였는지부터 다른 학습 예시가 생긴다. 이 장면은 교정 원리를 설명하기 위한 예다. 저자가 공개한 측정값은 네 단계 전체를 수행한 결과여서 어떤 버튼에서 실패했는지 판단하려면 단계별 기록이 따로 필요하다. [§4.1][tasks] · [Algorithm 1][algorithm]

실물 장치에는 팔마다 관절 6개와 평행 gripper 1개가 달려 있다. 저자들이 공개한 장비 설명에서 팔 모델은 Trossen WidowX AI다. 양쪽 손목의 카메라와 작업대를 바깥에서 보는 카메라가 각각 128 × 128 RGB 영상 한 장을 보낸다. 여기에 팔 관절 위치와 gripper 개방 폭을 합친 14차원 측정값이 policy의 입력이다. 공개 장치의 각도 단위는 radian, 개방 폭 단위는 metre다. 로봇이 50 ms마다 보내는 명령 역시 14차원 절대 위치 목표다. 작업자는 발판을 눌러 제어권을 가져온다. 양팔이 중력 보상 모드로 바뀌면 사람 손으로 움직일 수 있고, 이미 닫힌 gripper는 물체를 계속 쥔다. 사람이 직접 팔을 옮긴 순간에는 로봇이 내린 위치 명령이 없으므로, 바로 다음 제어 시점의 실제 관절 위치를 읽어 그 동작의 정답으로 저장한다. [부록 A.1][robot] · [저자 장비 설명][tutorial]

작업자가 카메라를 셔터를 누를 수 있는 위치까지 옮겼다고 하자. 여기서 제어권을 돌려주거나, 카메라를 되돌려놓는 동작까지 직접 유도하거나, 이번 시도를 실패로 끝낼 수 있다. 기록에는 각 시점의 관측과 실제 수행한 동작, 그 동작을 누가 했는지 나타내는 표시가 함께 남는다. 성공·실패는 시도가 끝날 때 발판으로 지정한다. 사진을 찍는 도중 로봇은 앞선 episode에서 학습한 가중치를 쓸 수 있고, 지금 카메라를 쥔 채 가르친 동작은 이번 episode가 확정된 뒤에야 learner에 전달된다. 성공으로 끝나면 사람이 움직인 구간이 imitation target이 된다. 실패로 끝난 시도도 replay buffer에 남아 선택 사항인 강화학습의 재료가 된다. 성공 궤적 전체를 그대로 모방하면 작업자가 제어권을 가져오게 만든 잘못된 접근까지 정답에 넣게 된다. Eq. 1에서 사람이 제어한 구간을 고르는 이유다. [§3, Eq. 1][rule] · [부록 A.2][imitation]

학습 예시 하나는 작업자가 제어한 한 시점에서 출발한다. 정답 action chunk에는 이후의 14차원 위치 목표를 최대 다섯 개 담는다. 작업자가 두 번만 움직이고 제어권을 넘긴 경우에는 그 두 칸만 유효하다고 mask에 표시한다. 뒤에 이어진 자율 동작을 정답에 섞지 않고도 짧은 교정을 쓸 수 있다. Learner는 열 개의 noise level 중 하나를 골라 목표에 Gaussian noise를 더한다. 무작위로 초기화한 ResNet-34는 카메라 세 장을 채널 방향으로 포개 읽고 512차원 시각 특징을 만든다. Residual MLP에는 이 특징과 정규화한 관절 위치, noise level, 흐트러뜨린 action chunk가 들어간다. 네트워크가 맞혀야 하는 값은 주입된 noise이고, 유효한 칸에서 실제 noise와 예측값의 제곱오차를 줄인다. 이 과정을 배우면 새로 관측한 카메라 위치에 맞춰 거친 noise를 점차 동작 후보로 바꿀 수 있다. [부록 A.2와 denoising loss][imitation]

이 예에서 구별해야 할 시간 간격은 세 가지다. 제어기는 20 Hz로 관절 목표를 보내지만 policy가 새 action chunk를 요청받는 간격은 네 동작에 한 번, 즉 200 ms다. 로봇은 실행 중인 묶음이 끝나기 한 시점 전에 새 관측을 보낸다. 새로 받은 다섯 동작 중 첫째는 이미 보내기로 한 명령과 겹치므로, 뒤의 네 동작을 실행한다. 기본 imitation policy는 후보 여덟 개를 생성하고, 로봇은 가속도 검사를 통과하는 첫 묶음을 사용한다. 이전 묶음과 경계에서 움직임이 튀는 현상은 다항식 보간으로 줄인다. 이 와중에도 NVIDIA A40 두 장에서는 앞서 끝난 episode로 학습이 진행된다. 구현에서는 gradient step 다섯 번이 한 블록이고 블록 사이에 새 episode를 읽는다. 블록이 끝난 뒤 요청이 오면 갱신된 가중치로 답한다. 요청을 보내고 결과를 받는 데 걸린 시간의 중앙값은 11.8 ms다. 작업자가 제어권을 가져올 때 사용 중이던 가중치가 얼마나 오래됐는지를 나타내는 policy lag의 중앙값은 115 ms다. 사람이 팔을 잡고 있던 시간은 별도로 측정해야 한다. [부록 A.1–A.2][robot] · [Table 3][hyperparameters] · [부록 B.3][runtime]

{% assign schedule = page.figures[1] %}{% include paper-figure.html figure=schedule lang="ko" %}

무작위 가중치에서 시작하는 방식에도 초반의 사람 시연이 필요하다. 저자의 공개 튜토리얼에서는 작업자가 첫 세션에서 성공 시연을 모으고, 소프트웨어는 기본값으로 10개 시연에서 각 관절을 정규화할 범위를 정한다. 해당 과제에 필요한 관절 움직임이 잘 포함되어 있으면 실험 시간을 줄이기 위해 7–8개를 썼다고 저자는 설명한다. 손으로 가르칠 때 손이 영상에 들어오고 자율 실행 때는 사라지는 차이도 생긴다. 공개 구현은 성공 시연을 같은 장면에서 사람 손 없이 한 번 재생해 보고, 성공한 재생을 추가 시연으로 채택할 수 있게 한다. 이런 세션 초기 운용까지 고려해야 ‘사전학습 없이’라는 표현의 의미가 분명해진다. 논문은 전원을 켠 때부터 경과 시간을 세고 사진 과제의 마지막 동작까지 수행했는지 평가한다. [저자 튜토리얼 §§4–5][tutorial] · [§4.3][efficiency]

## 검증 결과

### 같은 횟수만큼 움직였는데 왜 더 많은 잔을 채웠는가?

와인 따르기에서는 로봇이 잔과 병을 집고 와인을 흘리지 않아야 한 번의 성공이다. Fig. 4b의 비교는 무작위 가중치에서 시작하고 두 online 조건에서 수집한 전체 동작 수를 맞춘다. Batch-online에서는 한 policy를 고정한 채 4분 동안 작업자가 개입한다. 이어 로봇을 세워 두고 4분간 재학습한다. Fully online에서는 작업자가 계속 가르치는 사이에도 갱신한 policy가 다음 동작을 맡는다. 전체 동작 수를 맞췄을 때 batch-online은 44분 뒤 16회 중 12회, fully online은 22분 뒤 16회 모두 와인 따르기에 성공했다. 이 25%p 차이는 두 조건에서 사람이 제어한 동작과 자율 동작의 합을 맞추고도 남은 차이다. 로봇의 대기 시간이 줄었고, 다음 교정을 받을 때 policy의 수준이 달라져 같은 작업자가 보게 되는 실수도 달라질 수 있다. 동작 수가 같아도 두 조건에서 개별 takeover의 위치와 지속 시간은 달라질 수 있다. [§2.2][timing] · [Fig. 4b][fig4]

{% assign pouring = page.figures[2] %}{% include paper-figure.html figure=pouring lang="ko" %}

앞의 두 막대는 동작 수를 기준으로 이번에는 완전한 시연을 미리 모았을 때의 결과다. Fully online에서 사람이 직접 제어한 동작 수만큼 offline 시연을 준비하면 success rate는 13%였다. 자율 동작까지 합한 전체 동작 수만큼 모두 사람이 시연해 주면 19%였다. Offline 조건에서는 학습할 자료가 시작 전에 정해진다. 능숙한 작업자가 병을 정확히 기울인 예시는 여러 번 들어가도, 아직 서툰 policy가 병을 어긋나게 옮긴 직후의 자세는 빠질 수 있다. 연구진은 추가 네 과제에서 시연 분량을 더 크게 바꾸었다. 40분간 현장 학습을 한 policy들은 88–100%였고, 그 시간에 모은 전체 동작의 두 배를 offline 시연으로 주고 성능이 더 오르지 않을 때까지 학습한 결과는 56–81%였다. 이 범위는 추가 네 과제의 값이다. 기존 online 방법과 시간을 맞춰 비교한 네 과제는 별도 집합이다. [Fig. 4b][fig4] · [§4.4와 Fig. 7][moredata]

| 실물 과제와 학습 조건 | 최종 평가 16회의 성공 횟수 | 전원 투입 후 시간 |
| --- | --- | --- |
| 와인 따르기 · live imitation / Online HG-DAgger | 16/16 (100%) / 12/16 (75%) | 22분 / 92분 |
| 사진 찍기 · live imitation / live imitation에 IDQL 추가 | 10/16 (63%) / 11/16 (69%) | 50분 / 50분 |
| 사진 찍기 · Online HG-DAgger / EXPO-FT / HIL-SERL | 8/16 (50%) / 4/16 (25%) / 0/16 (0%) | 143분 / 163분 / 118분 |

표는 저자들이 만든 과제를 실제 로봇으로 평가한 결과다. 비교 대상 online 방법들은 모두 같은 로봇과 GPU 두 장을 사용했고, 과제별 online 학습 시간도 맞췄다. 특히 Online HG-DAgger 역시 online 구간에 들어서면 수집과 학습을 겹친다. 차이는 그 전에 시연 30회를 모아 초기 policy를 45분 동안 학습한다는 점이다. EXPO-FT는 초기 policy에 더해 reward classifier를 준비하고, HIL-SERL도 시연을 모은 다음 reward classifier를 학습한다. 그래서 사진 과제의 online 예산은 모두 50분인데 전원 투입 후 최종 평가까지의 시간은 달라진다. 원문 Table 4에는 반올림한 백분율이 있어 위 표에서는 논문이 명시한 평가 분모로 성공 횟수를 복원했다. 사진 과제에서 IDQL을 더한 조건과 기본 imitation의 차이는 이번 평가에서 사진 촬영과 카메라 반환을 한 번 더 끝냈다는 뜻이다. [§4.2][baselines] · [Fig. 6][curves] · [부록 C, Table 4][finals]

IDQL은 imitation 학습을 계속하면서 policy가 낸 후보 16개의 순위를 critic으로 매긴다. 각 후보에서 실제로 실행할 네 동작에 대해 예상 가치를 평가하고, 가속도 조건을 만족하는 높은 점수의 후보를 고른다. Episode가 끝날 때의 성공 표시를 sparse reward로 사용하므로 critic은 앞서 실행했던 자율 동작과 사람의 교정을 모두 볼 수 있다. 선택 가능한 또 다른 방법인 residual RL에서는 imitation policy를 고정한 뒤 residual actor가 매 제어 시점에 원래 목표에 작은 보정량을 더하게 학습한다. 후보의 순위를 매기는 것과 새로운 보정 동작을 만드는 것은 실행 가능한 움직임의 범위가 다르다. Fig. 6에서 쓴 곡선은 과제별로 실험한 live variant 중 성능이 가장 높았던 방법이다. 같은 online 예산에서 최강 기준선보다 12–25%p 높다는 결과 역시 네 비교 과제의 해당 variant 기준이다. [§3][rule] · [부록 A.3][selection] · [Fig. 6][curves]

동작 수로 다시 보면 와인 따르기에도 예외가 있다. Table 2는 기준 success rate에 도달했음을 **평가에서 처음 관찰한 시점**의 누적 동작 수를 적는다. Online HG-DAgger는 7,300번의 online 동작을 썼을 때 이미 50%를 넘거나 같았다. Live imitation이 50%를 넘거나 같다고 처음 확인한 지점은 8,000번이었고, 그 평가에서 곧바로 75%와 100% 기준도 충족했다. Online HG-DAgger는 9,500번에 75%에 도달했고 최종 성적도 75%였다. 이때의 횟수에는 작업자 동작이 포함되고, 기준선이 미리 모은 시연 30회는 빠진다. 평가와 평가 사이 어느 시점에 처음 도달했을지 모르므로 표의 숫자는 상한이다. 마찬가지로 전원 투입 후 22분에는 다음 시도를 준비할 수 있는 작업자가 현장에 있었다. 저자들은 앞선 시도에서 잔에 따른 와인을 깔때기로 병에 돌려넣어 초기화했다고 설명한다. 사람이 실제로 팔을 잡은 시간을 알고 싶다면 각 takeover의 시작과 종료를 따로 집계해야 한다. [Table 2][samples] · [저자의 과제 초기화 기록][tips]

## 추가 분석

로봇 한 대의 사용 시간을 배분할 때 와인 실험은 같은 양의 상호작용으로 몇 번 성공했고 얼마나 걸렸는지를 함께 제시한다. 다른 장치에 가져올 만한 설계는 각 동작의 제어 주체, 정답을 공급한 episode, 그때 로봇이 실제 호출한 가중치 버전을 함께 기록하는 것이다. 사진 과제에서 기본 imitation과 IDQL의 차이가 평가 16회 중 한 번이었다는 점은 두 방법의 차이를 해석할 때 확보한 분해능을 알려 준다. [Fig. 4b][fig4] · [Table 4][finals]

**확인 제안.** 같은 초기 잔·병 배치를 짝지어 와인 실험을 반복하고, 손으로 가르친 시간과 장면 초기화 시간, 전원 투입 후 경과 시간을 각각 기록할 수 있다. 그러면 독립 평가에서 같은 success rate에 도달할 때 운영 방식별로 어느 정도의 사람 개입이 필요했는지 비교할 수 있다.

[experiments]: https://arxiv.org/html/2612.16126v1#S4
[tasks]: https://arxiv.org/html/2612.16126v1#S4.SS1
[algorithm]: https://arxiv.org/html/2612.16126v1#S3.fig1
[rule]: https://arxiv.org/html/2612.16126v1#S3
[robot]: https://arxiv.org/html/2612.16126v1#A1.SS1
[imitation]: https://arxiv.org/html/2612.16126v1#A1.SS2
[selection]: https://arxiv.org/html/2612.16126v1#A1.SS3
[hyperparameters]: https://arxiv.org/html/2612.16126v1#A1.T3
[runtime]: https://arxiv.org/html/2612.16126v1#A2.SS3
[baselines]: https://arxiv.org/html/2612.16126v1#S4.SS2
[efficiency]: https://arxiv.org/html/2612.16126v1#S4.SS3
[timing]: https://arxiv.org/html/2612.16126v1#S2.SS2
[fig4]: https://arxiv.org/html/2612.16126v1#S2.F4
[curves]: https://arxiv.org/html/2612.16126v1#S4.F6
[samples]: https://arxiv.org/html/2612.16126v1#S4.T2
[moredata]: https://arxiv.org/html/2612.16126v1#S4.F7
[finals]: https://arxiv.org/html/2612.16126v1#A3.T4
[tutorial]: https://github.com/Aneeshers/live-imitation/blob/a4fb1b9462e155877c2e9bed87b61655db8b7eff/docs/TUTORIAL.md
[tips]: https://github.com/Aneeshers/live-imitation/blob/a4fb1b9462e155877c2e9bed87b61655db8b7eff/TIPS.md

### 관련 논문

- [Dex-DAgger에서 사람이 장갑으로 손가락 동작을 교정하는 방법](/paper/p/2612.10550/)
- [SHEAR가 조립 시연에 힘 피드백을 추가하는 방식](/paper/p/2612.16675/)
