---
layout: paper-brief
nav_exclude: true
section: paper
title: "WISP: Dexterous Manipulation Policies from Scratch via Weight Space Programming"
description: "WISP writes neural policies from robot trials. A hand threaded a nut in 30 of 30 tests without live vision. What happens when the bolt moves?"
paper_id: arxiv:2612.29333
permalink: /paper/p/2612.29333/
comment_id: paper-2612.29333
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
authors: ["Ziqian Wang", "Haoyang Wu", "Fan Yang", "Dmitry Berenson"]
affiliations: ["University of Michigan", "Samsung Research America"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29333v1
aliases: ["WISP", "Weight-space Iterative Synthesis of Policies", "Weight Space Programming"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29333v1
summary: "WISP lets a vision-language model write a hand controller between attempts, so the fingers can react to contact without waiting for a model query. After seven development trials on a real hand, the fixed policy aligned and threaded a nut in 30 of 30 tests in the reported setup."
summary_ko: "WISP는 vision-language model이 시행 사이에 제어용 신경망을 직접 작성해 손가락이 매번 모델 응답을 기다리지 않고 접촉 변화에 반응하도록 한다. 실물 손으로 일곱 번 시도해 완성한 policy는 별도 시험 30회 모두 너트를 정렬하고 체결했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.robot-learning, contribution.method, artifact.policy, artifact.controller, goal.control-responsiveness, goal.sample-efficiency]
featured_tags: [topic.agentic-robotics, eef.dexterous-hand, site.fingertip, goal.sample-efficiency, metric.real-robot-success-rate]
conditions:
  - label: "WISP · VLM reviews each real trial and writes a new controller in a numerical sandbox"
    source: "§III, Fig. 2, §IV-A, Eq. (2) and §V-B, pp. 2–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.rua, agent.tool-use, agent.self-verification, agent.episodic-memory, mechanism.iterative-refinement, trainstage.training-free, evalenv.real-robot, eef.dexterous-hand, morphology.four-finger, modality.language, datasource.real-world-data, collectionmethod.policy-rollouts, dataunit.trajectory, metric.sample-count]
    sensors:
      - [cameraview.external-camera, origin.measured, use.verifier-input]
      - [modality.touch, site.fingertip, origin.measured, use.verifier-input]
      - [modality.proprioception, origin.measured, use.verifier-input]
  - label: "WISP · six separate fixed policies on the real hand, 30 tests each"
    source: "Fig. 1, §IV-B, §V-B and Table II, pp. 1, 3–5"
    tags: [methodrole.proposed-method, role.controller, evalenv.real-robot, eef.dexterous-hand, morphology.four-finger, task.in-hand-rotation, task.tool-use, task.assembly, taskname.nut-assembly, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, inference.single-step, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, origin.measured, use.policy-input, use.controller-feedback]
      - [modality.proprioception, origin.measured, use.policy-input, use.controller-feedback]
  - label: "WISP · simulated ball, nut and screwdriver, ten development sessions per task"
    source: "§§III–IV, §V-A and Table I, first three blocks, pp. 2–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.rua, trainstage.training-free, evalenv.simulation, eef.dexterous-hand, task.in-hand-rotation, task.tool-use, task.assembly, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, metric.success-rate, metric.sample-count, metric.latency]
    sensors:
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
      - [cameraview.external-camera, origin.simulated, use.verifier-input]
  - label: "ASPIRE · code revisions using the same VLM and observations on three simulated tasks"
    source: "§V-A, Table I, first three ASPIRE rows, pp. 4–5"
    tags: [methodrole.baseline, family.vlm, system.code-as-policy, agent.code-generation, action.policy-code, evalenv.simulation, eef.dexterous-hand, task.in-hand-rotation, task.tool-use, task.assembly, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, probe.matched-baseline, metric.success-rate, metric.sample-count, metric.latency]
    sensors:
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "PPO · earliest saved checkpoint with comparable success on 16 starts per unperturbed task"
    source: "§V-A, evaluation protocol and Table I, PPO (oracle) rows, pp. 4–5"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, eef.dexterous-hand, task.in-hand-rotation, task.tool-use, task.assembly, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.sample-count, metric.success-rate]
  - label: "WISP · simulated lateral ball perturbations in both development and evaluation"
    source: "§IV-B, §V-A and Table I, final block, pp. 3–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, eef.dexterous-hand, task.in-hand-rotation, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, goal.robustness, robust.object-perturbation, probe.stress-test, metric.success-rate, metric.sample-count, metric.latency]
    sensors:
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
      - [cameraview.external-camera, origin.simulated, use.verifier-input]
  - label: "ASPIRE · simulated lateral ball perturbations in both development and evaluation"
    source: "§V-A and Table I, final block, pp. 4–5"
    tags: [methodrole.baseline, family.vlm, system.code-as-policy, agent.code-generation, action.policy-code, evalenv.simulation, eef.dexterous-hand, task.in-hand-rotation, scenario.in-hand, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, robust.object-perturbation, probe.stress-test, probe.matched-baseline, metric.success-rate, metric.sample-count, metric.latency]
    sensors:
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.29333/images/figure-2.png
    alt:
      en: "A VLM writes weights on the left. A neural policy turns a screwdriver using sensor readings on the right."
      ko: "왼쪽에서 VLM이 가중치를 쓰고 오른쪽에서 neural policy가 센서값을 읽어 드라이버를 돌린다."
    caption:
      en: "Follow the short arrow from sensors to policy during a turn. The longer arrows take traces and frames from that same attempt back to the VLM after it ends."
      ko: "드라이버가 도는 동안에는 센서에서 policy로 향하는 짧은 화살표를 따라간다. 시행이 끝나면 긴 화살표를 따라 그때의 센서 기록과 영상이 VLM으로 돌아간다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.29333v1#page=3
  - image: /paper/p/2612.29333/images/figure-1.jpg
    alt:
      en: "Six real hand tasks involving a screwdriver, nut, bottle cap, tennis ball and tube."
      ko: "실물 손으로 드라이버, 너트, 병뚜껑, 테니스공, 관을 조작하는 여섯 과제."
    caption:
      en: "Compare the two photos at left. Getting the tip into position and turning the screwdriver each required a separate policy and a separate set of 30 tests."
      ko: "왼쪽 위아래 사진을 비교해 보자. 드라이버 끝을 나사에 맞추는 일과 돌리는 일에는 서로 다른 policy를 썼고, 각각 30회씩 시험했다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.29333v1#page=1
---

## At a Glance

- **Problem.** When a finger loses support, waiting for a vision-language model (VLM) to choose the next action can cost the hand its grip.
- **Contribution.** WISP gives the VLM a different job. It designs a small neural controller that can respond to joint and fingertip readings on every step.
- **Novelty.** Between attempts the VLM inspects recordings, changes the architecture and writes the weights directly. It receives no demonstrations, rewards or success labels.
- **Evidence.** On a real hand, six tasks took 2–13 development trials each. The six fixed policies then ranged from 11/30 successes for screwdriver alignment to 30/30 for three tasks.
- **Limitation.** A correction learned from a camera view can become specific to one bolt location. The controller has no live view of a moved bolt.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How can the hand find a bolt it cannot see?

A nut held a little to the side of a bolt can turn beautifully without ever catching the thread. Watching a replay, a person can see the offset. The only live sensor inputs to the WISP controller are joint readings and contact forces at the fingertips. Where, then, does the information about the bolt go? The answer depends on when the system looks at the recording. [§§III–IV, pp. 2–4](https://arxiv.org/pdf/2612.29333v1#page=2)

WISP stands for Weight-space Iterative Synthesis of Policies. One *rollout* is an attempt with a particular controller. Before the first attempt the VLM gets a task description including the success condition, plus a kinematic model of the hand, such as a URDF file. Kinematics tells it how moving a joint moves a fingertip. It has no record of how this particular nut behaves on contact. The first network comes from these two inputs and the knowledge the VLM acquired during pretraining. “From scratch” describes the hand policy. [§IV-A, Eq. (2)](https://arxiv.org/pdf/2612.29333v1#page=3)

A VLM that sends instructions to a pretrained controller has to express a correction in the vocabulary that controller accepts. An agent writing controller code can specify a response to a particular contact pattern with conditions and thresholds. In WISP the agent can change how all the readings jointly affect the command by rewriting the network. The authors expect this to help with contact patterns between the cases a programmer anticipated. [§II, p. 2](https://arxiv.org/pdf/2612.29333v1#page=2)

The agent can use NumPy, SciPy and image tools in a Python sandbox. It can compute where a fingertip would land, solve for joints that reach a desired contact or plan the order in which fingers move. The sandbox contains no task simulator. The authors also instruct the agent to avoid fitting weights there. Otherwise it could write a conventional controller, collect its outputs and fit a neural copy. Here every actual test of a proposed policy consumes one attempt from the interaction budget. [§IV-A, p. 3](https://arxiv.org/pdf/2612.29333v1#page=3)

### What changes while the fingers move?

At step *t*, the network reads the current observation and a window of *H* preceding observations and actions. That gives it *H* + 1 sets of sensor readings and *H* previous commands. A single forward pass produces one action. The hand acts, the sensors report again and the window advances. The weights stay fixed throughout that attempt. A fixed policy can therefore make a different correction on each step. Even the length of history it consults is a design choice the agent can revisit between attempts. [§IV-B, pp. 3–4](https://arxiv.org/pdf/2612.29333v1#page=3)

Consider the timing error the authors use to explain diagnosis. One finger lifts before another has established enough contact to support the object. The final frame might show only a dropped object. The intervening frames and force traces let the agent ask which finger let go first and whether the next one was carrying load. Two instants with similar contact readings could follow quite different commands. The action history gives the network a way to distinguish them. This is an illustration of how the interface works. The paper does not identify that error as the cause of a particular failed nut trial. [§IV-A and Fig. 2](https://arxiv.org/pdf/2612.29333v1#page=3)

### What changes after the attempt?

The recorder keeps observations, actions and side-camera images. Once the rollout ends, the VLM can read this record alongside the task, the hand model and every earlier policy and record in the session. The desired outcome is specified in words. The agent has to infer whether it occurred. Equation (1) defines the objective as expected success across starting states. Equation (2) describes the actual update. The VLM uses the accumulated evidence to write the next architecture and weights, with no gradient or scalar reward to direct the change. [Objective, p. 2](https://arxiv.org/pdf/2612.29333v1#page=2) · [Update, p. 3](https://arxiv.org/pdf/2612.29333v1#page=3)

For the nut, the agent can see the offset in the recorded images and change the weights so the fingers move the nut toward that particular bolt on the next attempt. The controller still reads contact forces as the fingers turn. The correction for bolt position persists in the weights even if the bolt moves. This explains how a hand can react to changes in contact yet fail to follow a change in the scene. The authors give this geometric example without specifying a displacement, a weight matrix or the rollout on which they made that particular correction. [§IV-B, p. 4](https://arxiv.org/pdf/2612.29333v1#page=4) · [§VI, p. 5](https://arxiv.org/pdf/2612.29333v1#page=5)

The authors observed that the first policy already produced motion that looked much like the final motion. Establishing and maintaining contact took further revisions. The real hand first threaded the nut on the fifth development attempt. On the seventh attempt the agent found a faster way to turn the nut using all four fingers. The eight minutes of development and the subsequent 30 successful tests belong to that four-finger policy. In general, the agent returns the last policy when it considers the job finished or runs out of attempts. Stopping at the first successful motion would have missed the later improvement in this case. The paper gives no timed comparison of the two turning speeds. [§V-B and Table II](https://arxiv.org/pdf/2612.29333v1#page=5)

## Evidence

### How much real robot time went into each controller?

The authors developed a separate policy directly on the physical hand for each of their six tasks, without a simulator. The clock ran from the start of design through model reasoning, robot motion and resets until policy selection. Each row then adds 30 separate tests of the fixed controller using joint and fingertip feedback. The trial counts and minutes in the middle columns exclude those tests. [§V-B and Table II, p. 5](https://arxiv.org/pdf/2612.29333v1#page=5)

| Real hand · WISP | Development trials | Minutes | Fixed policy |
| --- | ---: | ---: | ---: |
| Align and thread nut | 7 | 8 | 30/30 |
| Align screwdriver | 13 | 20 | 11/30 |
| Turn screwdriver | 11 | 15 | 26/30 |
| Remove bottle cap | 2 | 11 | 30/30 |
| Rotate tennis ball | 4 | 3.3 | 30/30 |
| Spin tube | 9 | 15 | 17/30 |

{% assign tasks_figure = page.figures[1] %}
{% include paper-figure.html figure=tasks_figure lang="en" %}

The two screwdriver results differ by 50 percentage points. The authors tested each controller separately. Multiplying the rates would require knowing how often turning succeeds after the alignment policy leaves the tool in place. The paper reports no score for that sequence. Similarly, removing the cap took half as many development attempts as rotating the ball but more than three times as long. The interaction count alone cannot tell a lab how long to reserve the hand.

Table II establishes repeatability for these setups. It provides no hardware comparison against code synthesis or reinforcement learning. The paper leaves the hand model, force dimensions, command units and frame, final network sizes and history lengths, and physical control rate unspecified. The numerical timing and rotation thresholds below belong to the simulation. [§V, pp. 4–5](https://arxiv.org/pdf/2612.29333v1#page=4)

### What did a successful turn require in simulation?

Each evaluation lasted 20 seconds at 20 Hz, giving 400 steps. Viewed from above, clockwise rotation about the vertical axis adds to the score and reverse rotation subtracts. The ball starts on the fingertips of an upturned palm. It must stay there for the full horizon and accumulate at least 3.14 radians. A vertical distance below 125 mm between the middle finger base joint and the ball center at any point counts as a drop. [§V-A.1, p. 4](https://arxiv.org/pdf/2612.29333v1#page=4)

The simulated nut starts already threaded. It must tighten by 12.57 radians, about two turns. The screwdriver starts seated in the screw head. The screw itself must turn by 6.28 radians. A slipping handle can make a full revolution while contributing nothing to that score. Both tasks start beyond a point that the real hand had to reach in the alignment experiments.

The authors ran WISP and ASPIRE in ten independent sessions each for every condition. No policy or recording crossed sessions. Both used ChatGPT Astra 6.3, the same observations and a limit of 32 development rollouts per session. WISP revised a neural network and ASPIRE revised controller code. The [original ASPIRE study on reusing verified repairs](/paper/p/2607.00272/) asks whether a skill library helps on later tasks. The WISP comparison measures what each agent can produce within an isolated session. [§V-A, p. 4](https://arxiv.org/pdf/2612.29333v1#page=4)

Every final agent policy faced the same 16 held-out starts for its task. Across ten sessions this yielded 160 tests per agent and condition. The table shows the mean number of development attempts per session for the agents and cumulative training rollouts for proximal policy optimization (PPO). Mean rotation includes failed tests. [Table I, p. 5](https://arxiv.org/pdf/2612.29333v1#page=5)

| Simulation | Method | Development rollouts | Success | Mean rotation (rad) |
| --- | --- | ---: | ---: | ---: |
| Ball | WISP | 32.0 | 67.50% | 9.71 |
| Ball | ASPIRE | 29.1 | 38.75% | 5.87 |
| Ball | PPO | 154,941 | 68.75% | 17.59 |
| Nut | WISP | 27.8 | 97.50% | 22.33 |
| Nut | ASPIRE | 23.2 | 88.13% | 15.80 |
| Nut | PPO | 20,480 | 100.00% | 21.59 |
| Screwdriver | WISP | 30.8 | 88.13% | 19.00 |
| Screwdriver | ASPIRE | 18.6 | 60.00% | 7.91 |
| Screwdriver | PPO | 275,594 | 87.50% | 15.64 |
| Perturbed ball | WISP | 32.0 | 71.88% | 8.93 |
| Perturbed ball | ASPIRE | 28.5 | 30.00% | 3.75 |

WISP led ASPIRE by 28.75 percentage points on the ball and 28.13 on the screwdriver. ASPIRE tended to stop earlier. On the screwdriver the agents used an average of 30.8 and 18.6 rollouts respectively, so the gap includes the effects of deciding when to stop. Their median times to revise a screwdriver controller were 6.15 and 8.05 seconds. These delays occur between attempts, outside the 20 Hz control loop.

For each unperturbed task the authors selected the earliest saved PPO checkpoint with comparable success on the same 16 starts. The 2.5 percentage point maximum gap therefore reflects a selection criterion. On the ball, success differs by only 1.25 points, yet PPO produces 7.88 more radians on average, over a full extra revolution. Crossing the half-turn threshold hides that difference. The rollout counts measure task interactions up to the selected performance level. They leave out the VLM’s pretraining and cannot establish total compute savings. [Selection protocol](https://arxiv.org/pdf/2612.29333v1#page=4) · [Table I](https://arxiv.org/pdf/2612.29333v1#page=5)

### Did the original ball policy survive a surprise?

The authors developed new policies with two changes of 1 m/s in the lateral velocity of the ball during every rollout. Each change came at a random time between seconds 4 and 16. The researchers changed the velocity of the ball during both development and evaluation. The WISP policies that scored 71.88% came from sessions in which the agent could revise the controller after seeing the ball pushed sideways. [Perturbation protocol, p. 4](https://arxiv.org/pdf/2612.29333v1#page=4)

Compared with the undisturbed sessions, mean rotation fell from 9.71 to 8.93 radians for WISP and from 5.87 to 3.75 for ASPIRE, drops of about 8% and 36%. WISP retained more rotation under this protocol. The two WISP success rates come from separately developed sets of policies, so their difference cannot tell us whether a push helps a particular controller. [§V-A and Table I, last block](https://arxiv.org/pdf/2612.29333v1#page=5)

## Further Analysis

When a VLM writes a grasp controller, it helps to distinguish the cues the controller can read during contact from those available to the agent only in the replay.

**Limitation (authors).** Disturbances absent from development often break the resulting policies, and a moved bolt invalidates the visual correction stored in the weights. [§VI](https://arxiv.org/pdf/2612.29333v1#page=5)

**Proposed check.** To isolate the benefit of prior exposure, freeze the ball policies from both development conditions and test each with and without disturbances on matched starts. Match the size and timing of each perturbation across policies and report drops and net rotation separately.

### Related Papers

- [How a language model edits locomotion weights without gradients](/paper/p/2612.14417/)
- [How WorldEdit tests which policy weights to change](/paper/p/2612.21440/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체를 받치던 손가락이 미끄러질 때마다 vision-language model(VLM)에 다음 동작을 물으면 응답을 기다리는 동안 물체를 놓칠 수 있다.
- **기여.** WISP는 VLM에 손을 제어할 작은 신경망을 설계하는 일을 맡긴다. 신경망은 매 순간 관절 상태와 손끝 접촉력에 반응한다.
- **핵심 설계.** VLM이 한 번의 시도를 마칠 때마다 기록을 검토하고 신경망 구조를 바꾸거나 가중치를 직접 쓴다. 시연, 보상, 성공 여부를 알려 주는 label 없이 진행한다.
- **검증.** 실물 손으로 여섯 과제를 각각 2–13회 시도해 과제별 policy를 만들었다. 각 policy를 고정한 뒤 별도로 시험하자 드라이버 정렬은 11/30회, 너트 체결 등 세 과제는 각각 30/30회 성공했다.
- **한계.** 영상에서 읽은 정보를 가중치에 담으면 특정 볼트 위치에만 맞는 제어기가 될 수 있다. 실행 중인 제어기는 볼트가 옮겨져도 새 위치를 볼 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 볼트를 볼 수 없는 손은 어떻게 너트를 맞출까

너트 중심이 볼트에서 옆으로 조금만 벗어나도 손가락이 너트를 매끄럽게 돌리는 동안 나사산은 한 번도 맞물리지 않을 수 있다. 옆에서 찍은 영상을 돌려 보면 어디가 어긋났는지 눈에 들어온다. 그런데 WISP에서 손을 제어하는 신경망이 실시간으로 받는 센서값은 관절 상태와 손끝에서 측정한 접촉력뿐이다. 그렇다면 볼트 위치에 관한 정보는 어디에 들어갈까? 이 질문에 답하려면 먼저 누가 언제 영상을 보는지 알아야 한다. [§§III–IV, 2–4쪽](https://arxiv.org/pdf/2612.29333v1#page=2)

WISP는 Weight-space Iterative Synthesis of Policies의 약자다. 하나의 제어기로 과제를 한 번 시도하는 것을 rollout이라고 한다. 첫 rollout 전에 VLM이 받는 것은 성공 조건을 포함한 자연어 지시와 URDF 같은 손의 기구학 모델이다. 기구학 모델을 보면 관절을 움직일 때 손끝이 어디로 가는지 계산할 수 있다. 아직 이 너트가 손가락에 닿으면 어떻게 움직이는지 보여 주는 기록은 없다. VLM은 두 입력과 사전학습으로 얻은 지식을 활용해 첫 신경망을 만든다. 제목의 ‘from scratch’는 이렇게 새로 만드는 손 제어용 policy를 가리킨다. [§IV-A, 식 (2)](https://arxiv.org/pdf/2612.29333v1#page=3)

미리 학습한 제어기에 VLM이 지시를 내리는 방식에서는 제어기가 알아듣는 말로 보정 방법을 표현해야 한다. 제어 코드를 직접 쓰는 agent라면 조건문과 임곗값으로 특정 접촉 패턴에 대한 대응을 정할 수 있다. WISP에서는 agent가 신경망을 다시 쓰면서 여러 센서값이 함께 동작 명령에 미치는 영향을 바꿀 수 있다. 저자는 이렇게 하면 미리 예상한 접촉 패턴들 사이에 놓인 상황에도 더 잘 대응할 수 있으리라 보았다. [§II, 2쪽](https://arxiv.org/pdf/2612.29333v1#page=2)

Agent는 격리된 Python 환경에서 NumPy, SciPy와 이미지 처리 도구를 쓸 수 있다. 손끝이 닿을 곳을 계산하거나 거꾸로 원하는 접촉점에 도달할 관절 각도를 구하고, 손가락을 어떤 순서로 옮길지 계획할 수 있다. 이 환경에는 과제를 시험해 볼 시뮬레이터가 없다. 저자는 이 안에서 가중치를 학습하거나 데이터에 맞춰 추정하는 일도 금지했다. 이를 허용하면 agent가 먼저 제어 코드를 쓰고 그 코드의 출력값을 흉내 내도록 신경망을 학습시킬 수 있기 때문이다. 제안한 policy가 통하는지 실제로 확인할 때마다 주어진 rollout 횟수에서 한 번씩 차감한다. [§IV-A, 3쪽](https://arxiv.org/pdf/2612.29333v1#page=3)

### 손가락이 움직이는 동안 무엇이 바뀌나

시점 t에서 신경망은 현재 관측과 직전 H단계의 관측 및 동작을 함께 읽는다. 센서값은 현재까지 H + 1개 시점에서, 이미 보낸 명령은 직전 H개 시점에서 가져온다. 신경망이 한 번의 forward pass로 다음 동작 하나를 정하면 손이 움직인다. 이어서 센서값을 다시 읽고 관측 구간을 한 칸 앞으로 옮긴다. 한 번의 rollout 내내 가중치는 그대로 유지한다. 따라서 policy를 고정한 채로도 매 순간 접촉 상태에 따라 다른 보정 동작을 낼 수 있다. 과거를 얼마나 길게 볼지 정하는 H 역시 agent가 시행 사이에 바꿀 수 있는 설계 변수다. [§IV-B, 3–4쪽](https://arxiv.org/pdf/2612.29333v1#page=3)

저자는 실패 원인을 찾는 예로 물체를 받치는 손가락을 바꾸는 순간을 든다. 다음 손가락이 물체에 닿아 무게를 받기 전에 먼저 받치던 손가락을 떼 버리는 경우다. 마지막 화면에는 물체가 떨어진 모습만 남을 수 있다. 중간 영상과 접촉력 기록을 함께 보면 어느 손가락을 먼저 뗐는지, 그때 다음 손가락이 하중을 받고 있었는지 따져 볼 수 있다. 지금 측정한 접촉력이 비슷해도 직전에 어느 손가락을 움직였느냐에 따라 상황은 달라진다. 이전 명령까지 입력으로 주면 신경망이 두 상황을 구별할 단서를 얻는다. 이 예는 실패를 진단하는 원리를 설명한다. 저자가 특정 회차의 너트 체결 실패를 이 원인으로 진단했다고 밝힌 기록은 없다. [§IV-A와 Fig. 2](https://arxiv.org/pdf/2612.29333v1#page=3)

### 한 번의 시도가 끝나면 무엇을 고치나

실행 중에는 관측, 동작, 측면 카메라 영상을 기록한다. Rollout이 끝나면 VLM은 이 기록을 과제 설명, 손의 기구학 모델, 같은 세션에서 지금까지 만든 모든 policy와 실행 기록에 비추어 검토한다. 무엇을 성공으로 볼지는 지시에 들어 있다. 실제로 성공했는지는 agent가 기록을 보고 판단해야 한다. 원문의 식 (1)은 여러 초기 상태에서 기대 성공률을 높인다는 목표를 정의한다. 실제로 다음 policy를 정하는 과정은 식 (2)에 나온다. VLM이 지금까지 모은 근거를 토대로 다음 신경망의 구조와 가중치를 쓴다. 어느 방향으로 얼마나 바꿀지 알려 주는 gradient나 스칼라 보상은 없다. [목표, 2쪽](https://arxiv.org/pdf/2612.29333v1#page=2) · [갱신 과정, 3쪽](https://arxiv.org/pdf/2612.29333v1#page=3)

너트와 볼트가 어긋난 장면을 본 agent는 다음 시도에서 손가락이 그 볼트 쪽으로 너트를 옮기도록 가중치를 바꿀 수 있다. 손가락이 너트를 돌리는 동안 제어기는 여전히 접촉력을 실시간으로 읽는다. 반면 볼트 위치에 맞춰 둔 보정값은 볼트를 옮겨도 가중치에 그대로 남는다. 손끝 접촉 변화에는 바로 대응하면서 주변 물체의 위치 변화는 따라가지 못하는 이유다. 저자는 이 예로 영상의 정보가 제어기에 전달되는 경로를 설명했다. 몇 번째 시도에서 얼마만큼 어긋났고 어떤 가중치 행렬을 썼는지까지는 밝히지 않았다. [§IV-B, 4쪽](https://arxiv.org/pdf/2612.29333v1#page=4) · [§VI, 5쪽](https://arxiv.org/pdf/2612.29333v1#page=5)

저자에 따르면 첫 policy로도 겉보기에는 최종 동작과 비슷하게 손을 움직였다. 원하는 지점에 손가락을 대고 접촉을 유지하려면 추가로 policy를 고쳐야 했다. 실물 손으로 너트를 돌렸을 때 나사산이 처음 맞물린 것은 개발 다섯 번째 시도였다. 일곱 번째 시도에서 agent는 손가락 네 개를 모두 써서 너트를 더 빠르게 돌리는 방법을 찾았다. 개발에 걸린 8분과 이후 별도 시험 30회의 성공 기록은 모두 이 네 손가락 policy에 해당한다. WISP는 agent가 더 고칠 필요가 없다고 판단하거나 허용된 시행 횟수를 다 쓰면 마지막 policy를 반환한다. 이 사례에서 첫 성공 직후 중단했다면 뒤에 나온 속도 개선을 놓쳤을 것이다. 두 방식의 회전 속도를 수치로 비교한 결과는 논문에 없다. [§V-B와 Table II](https://arxiv.org/pdf/2612.29333v1#page=5)

## 검증 결과

### 실물 손으로 각 제어기를 만드는 데 얼마나 걸렸나

저자는 직접 구성한 여섯 과제마다 시뮬레이터를 거치지 않고 실물 손으로 별도의 policy를 개발했다. 첫 설계부터 최종 policy를 고를 때까지 모델이 추론하는 시간, 손을 움직이는 시간, 매번 초기 상태로 되돌리는 시간을 모두 쟀다. 이후에는 각 policy를 고정하고 관절과 손끝 센서의 피드백을 받으며 30회씩 시험했다. 아래 표의 개발 횟수와 시간에는 이 30회가 들어가지 않는다. [§V-B와 Table II, 5쪽](https://arxiv.org/pdf/2612.29333v1#page=5)

| 실물 손 · WISP | 개발 횟수 | 개발 시간(분) | 고정 후 성공 |
| --- | ---: | ---: | ---: |
| 너트 정렬 및 체결 | 7 | 8 | 30/30 |
| 드라이버 정렬 | 13 | 20 | 11/30 |
| 드라이버 돌리기 | 11 | 15 | 26/30 |
| 병뚜껑 열기 | 2 | 11 | 30/30 |
| 테니스공 돌리기 | 4 | 3.3 | 30/30 |
| 관 돌리기 | 9 | 15 | 17/30 |

{% assign tasks_figure = page.figures[1] %}
{% include paper-figure.html figure=tasks_figure lang="ko" %}

드라이버 두 과제의 성공률은 50%p 차이다. 연구진은 정렬용과 회전용 제어기를 따로 시험했다. 두 성공률을 곱해 전체 성공률을 구하려면 정렬용 policy가 동작을 마친 바로 그 상태에서 돌리기까지 성공할 확률을 알아야 한다. 논문에는 두 동작을 이어서 평가한 결과가 없다. 개발 횟수와 시간도 구분할 필요가 있다. 병뚜껑을 여는 데 쓴 개발 횟수는 테니스공 돌리기의 절반이지만 시간은 세 배 넘게 들었다. 실험실에서 손을 얼마나 오래 써야 할지 시행 횟수만으로 가늠하기는 어렵다.

Table II에서 확인할 수 있는 것은 이 조건에서 같은 동작에 반복해서 성공하는 정도다. 실물에서 제어 코드를 작성하는 방법이나 강화학습과 직접 비교한 결과는 없다. 손의 모델명, 접촉력의 차원, 동작 명령의 단위와 좌표계, 최종 신경망의 크기와 관측 이력 길이, 실물 제어 주기도 명시되지 않았다. 아래의 제어 주기와 회전량 기준은 시뮬레이션에 적용한 값이다. [§V, 4–5쪽](https://arxiv.org/pdf/2612.29333v1#page=4)

### 시뮬레이션에서 무엇이 얼마나 돌아가야 성공인가

한 번의 평가는 20초 동안 20 Hz로 진행해 총 400번 제어한다. 위에서 내려다볼 때 수직축을 중심으로 시계 방향으로 돌면 회전량을 더하고 반대로 돌면 뺀다. 손바닥을 위로 향하게 하고 손끝에 테니스공을 올린 채 시작한다. 20초 내내 공을 떨어뜨리지 않고 순회전량이 3.14 rad 이상이어야 한다. 중지가 손바닥과 만나는 관절을 기준으로 공 중심의 높이가 한 번이라도 125 mm 미만이 되면 공을 떨어뜨렸다고 판정한다. [§V-A.1, 4쪽](https://arxiv.org/pdf/2612.29333v1#page=4)

시뮬레이션의 너트는 이미 볼트에 끼워져 있다. 이 상태에서 12.57 rad, 약 두 바퀴를 조여야 한다. 드라이버 끝도 이미 나사 홈에 들어가 있다. 성공 조건은 나사 자체가 6.28 rad 돌아가는 것이다. 드라이버가 홈에서 빠져 손잡이만 한 바퀴 헛돌면 그만큼은 점수를 얻지 못한다. 두 과제 모두 실물 정렬 과제에서 따로 해결해야 했던 단계를 지난 상태에서 시작한다.

저자는 조건별로 WISP와 ASPIRE를 각각 열 번씩 독립적으로 실행했다. 다른 세션에서 만든 policy와 기록은 가져올 수 없다. 두 방법에 같은 모델인 ChatGPT Astra 6.3과 동일한 관측을 제공하고 세션당 개발용 rollout을 최대 32회 허용했다. WISP는 신경망을, ASPIRE는 제어 코드를 고쳤다. [ASPIRE가 검증된 코드 수정법을 재사용한 실험](/paper/p/2607.00272/)은 앞선 과제에서 모은 skill library가 다음 과제에 도움이 되는지 묻는다. 여기서 비교한 것은 독립된 한 세션 안에서 각 agent가 어디까지 해낼 수 있느냐다. [§V-A, 4쪽](https://arxiv.org/pdf/2612.29333v1#page=4)

저자는 과제별로 초기 상태 16개를 평가용으로 남겨 두고 각 세션의 최종 policy를 이 16개 상태에서 똑같이 시험했다. 따라서 두 agent 모두 조건별로 10세션 × 16회, 총 160회씩 평가받았다. 표의 개발 rollout 수는 두 agent의 경우 세션당 평균이고, 강화학습인 proximal policy optimization(PPO)은 선택한 checkpoint까지의 누적 학습 횟수다. 평균 회전량에는 실패한 시험도 포함한다. [Table I, 5쪽](https://arxiv.org/pdf/2612.29333v1#page=5)

| 시뮬레이션 | 방법 | 개발 rollout 수 | 성공률 | 평균 회전량(rad) |
| --- | --- | ---: | ---: | ---: |
| 공 | WISP | 32.0 | 67.50% | 9.71 |
| 공 | ASPIRE | 29.1 | 38.75% | 5.87 |
| 공 | PPO | 154,941 | 68.75% | 17.59 |
| 너트 | WISP | 27.8 | 97.50% | 22.33 |
| 너트 | ASPIRE | 23.2 | 88.13% | 15.80 |
| 너트 | PPO | 20,480 | 100.00% | 21.59 |
| 드라이버 | WISP | 30.8 | 88.13% | 19.00 |
| 드라이버 | ASPIRE | 18.6 | 60.00% | 7.91 |
| 드라이버 | PPO | 275,594 | 87.50% | 15.64 |
| 공에 교란 추가 | WISP | 32.0 | 71.88% | 8.93 |
| 공에 교란 추가 | ASPIRE | 28.5 | 30.00% | 3.75 |

WISP의 성공률은 ASPIRE보다 공에서 28.75%p, 드라이버에서 28.13%p 높았다. ASPIRE는 개발을 더 일찍 마치는 경향이 있었다. 드라이버에서 실제 사용한 횟수가 평균 30.8회와 18.6회로 달라 두 방법의 성적 차이에는 언제 수정을 끝낼지 판단한 영향도 들어 있다. 드라이버 제어기를 한 번 수정하는 데 걸린 시간의 중앙값은 각각 6.15초와 8.05초다. 이 시간은 20 Hz 제어를 마친 뒤 다음 시행을 준비하는 사이에 썼다.

교란이 없는 세 과제에서는 같은 초기 상태 16개에서 WISP와 비슷한 성공률을 낸 PPO checkpoint 중 가장 먼저 저장된 것을 골랐다. 두 방법의 성공률 차이가 최대 2.5%p였다는 결과에는 이 선택 기준이 반영돼 있다. 공을 보면 성공률은 1.25%p 차이지만 PPO가 평균 7.88 rad, 한 바퀴 넘게 더 돌렸다. 반 바퀴를 넘겼는지만 보면 이 차이가 사라진다. 개발 rollout 수는 선택한 성능에 이를 때까지 해당 과제와 상호작용한 횟수다. VLM 사전학습에 든 연산량은 빠져 있어 총 연산 비용을 얼마나 아꼈는지는 알 수 없다. [Checkpoint 선택, 4쪽](https://arxiv.org/pdf/2612.29333v1#page=4) · [Table I](https://arxiv.org/pdf/2612.29333v1#page=5)

### 평소대로 돌리던 공을 갑자기 밀어도 버텼을까

저자는 매 rollout에서 공의 수평 방향 속도를 1 m/s씩 두 번 바꾸는 조건으로 policy를 새로 개발했다. 두 번의 교란은 시작 후 4초에서 16초 사이에 무작위로 가했다. 개발 단계와 평가 단계 모두에서 같은 방식으로 공에 교란을 줬다. WISP가 별도 시험에서 71.88%의 성공률을 기록하기 전에 agent는 이미 공이 옆으로 밀리는 모습을 보고 제어기를 고칠 기회가 있었다. [교란 조건, 4쪽](https://arxiv.org/pdf/2612.29333v1#page=4)

교란이 없는 세션과 비교하면 WISP의 평균 회전량은 9.71 rad에서 8.93 rad로 약 8%, ASPIRE의 평균 회전량은 5.87 rad에서 3.75 rad로 약 36% 줄었다. 이 절차에서는 WISP가 회전량을 더 잘 유지했다. 다만 WISP의 두 성공률은 서로 다른 조건에서 따로 개발한 policy들을 평가한 값이다. 이 차이만으로 같은 제어기를 쓰던 중 공을 밀어 주면 성공률이 오르는지는 판단할 수 없다. [§V-A와 Table I 마지막 두 행](https://arxiv.org/pdf/2612.29333v1#page=5)

## 추가 분석

WISP처럼 VLM이 파지 제어기를 직접 설계한다면, 접촉하는 순간 제어기가 읽을 수 있는 단서와 나중에 영상을 본 agent만 확인할 수 있는 단서를 구분하는 게 유용하다.

**한계(저자).** 개발할 때 겪지 못한 교란이 생기면 policy가 자주 실패하고, 볼트를 옮기면 영상에서 읽어 가중치에 반영한 위치 보정값이 더 이상 맞지 않는다. [§VI](https://arxiv.org/pdf/2612.29333v1#page=5)

**확인 제안.** 개발 중 교란을 경험한 효과를 분리하려면 두 조건에서 만든 policy를 각각 고정하고 같은 초기 상태에서 교란을 주거나 생략해 보자. 교란 시점과 크기는 두 policy에 똑같이 맞추고 공을 떨어뜨린 횟수와 순회전량을 따로 비교한다.

### 관련 논문

- [언어 모델이 기울기 계산 없이 보행 정책의 가중치를 고치는 과정](/paper/p/2612.14417/)
- [WorldEdit이 수정할 정책 가중치를 검증하는 방법](/paper/p/2612.21440/)
