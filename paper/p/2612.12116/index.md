---
layout: paper-brief
nav_exclude: true
section: paper
title: 'WrenchVLA: Learning Direct Wrench Control from Motion Demonstrations'
description: "WrenchVLA learns force and torque commands from motion demonstrations with a dynamics loss. In simulated pressing, π₀.₅ success rose from 34.2% to 96.7%."
paper_id: arxiv:2612.12116
permalink: /paper/p/2612.12116/
comment_id: paper-2612.12116
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Yannik Blei
- Reihaneh Mirjalili
- Seongjin Bien
- Michael Krawez
- Lukas Rosenberger Schmid
- Wolfram Burgard
affiliations:
- University of Technology Nuremberg
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12116v1
aliases:
- WrenchVLA
resource_links: []
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- action.wrench-command
- family.vla
- contribution.method
- objective.forward-dynamics
- mechanism.regression
featured_tags:
- topic.contact-rich-manipulation
- action.wrench-command
- family.vla
- contribution.method
conditions:
- label: Real Franka FR3 gear insertion, 20 trials per policy
  source: Table I, §V-A
  tags:
  - evalenv.real-robot
  - armmodel.franka-research-3
  - task.insertion
  - metric.success-rate
  - action.wrench-command
  - family.vla
  - modelname.pi0-5
- label: Simulated ForceBench Faucet Turn, LIBERO and Press Plate
  source: §V, Tables I–II
  tags:
  - evalenv.simulation
  - bench.forcebench
  - bench.libero
  - action.wrench-command
  - metric.success-rate
  - metric.latency
  - objective.forward-dynamics
- label: Native and adapter dynamics objectives
  source: §IV, Eqs. 8–12
  tags:
  - mechanism.regression
  - action.wrench-command
  - execution.action-chunking
  - objective.action-regression
- label: Native and adapter policies initialized from π0.5
  source: §V-A
  tags:
  - methodrole.proposed-method
  - modelname.pi0-5
  base_model: modelname.pi0-5
summary: A dynamics loss teaches a vision-language-action policy to command end-effector forces and torques from demonstrated motion. A pressing test separates
  force levels the robot can reach at the same surface, while a controlled LIBERO study measures how much the loss contributes.
summary_ko: WrenchVLA는 시연 운동을 재현하도록 dynamics loss를 걸어 말단의 힘과 토크를 출력하는 policy를 학습한다. 같은 판을 세 가지 강도로 누르는 과제에서는 힘 제어를, LIBERO의 통제 실험에서는 loss 자체의 기여를 평가했다.
figures:
- image: /paper/p/2612.12116/images/wrenchvla-figure-1-overview.png
  alt:
    en: Predicted wrench commands drive the robot at inference and a differentiable motion model during training.
    ko: 예측한 wrench가 실행 때 로봇으로, 학습 때 시연과 운동을 대조하는 미분 가능한 동역학 모델로 들어간다.
  caption:
    en: Follow a single predicted wrench chunk along the two paths. The upper path drives the arm. The lower path combines the commands with the demonstration’s
      interaction load and compares the predicted motion with the recorded trajectory.
    ko: 같은 wrench chunk에서 갈라지는 두 경로를 따라가면 된다. 위쪽은 로봇 팔을 구동한다. 아래쪽은 시연의 접촉 하중과 명령을 결합해 예측한 운동을 기록된 궤적과 대조한다.
  locator: Fig. 1 · PDF p. 1
  source: https://arxiv.org/pdf/2612.12116v1#page=1
- image: /paper/p/2612.12116/images/wrenchvla-figure-2-architectures.png
  alt:
    en: Adapter with a frozen pose planner beside a wrench-native policy with a frozen vision-language backbone and a trainable action expert.
    ko: 고정된 pose planner를 둔 adapter와 고정된 vision-language backbone에 학습 가능한 action expert를 연결한 native 구조의 비교.
  caption:
    en: Blue blocks are frozen during wrench training. On the left, the wrench head reads waypoints from the pose planner. On the right, a transformer expert
      attends to the backbone tokens and uses one query per future command. Both paths read force/torque, velocity and task-space inertia.
    ko: 파란색은 wrench 학습 단계에서 고정한 모듈이다. 왼쪽 head는 pose planner가 예측한 경유점을 읽고, 오른쪽 transformer expert는 backbone token에 attention을 걸어 미래 명령 한 개당 query 한 개를 사용한다.
      두 구조 모두 힘·토크, 속도, task-space 관성을 읽는다.
  locator: Fig. 2 · PDF p. 4
  source: https://arxiv.org/pdf/2612.12116v1#page=4
---

## At a Glance

- **Problem.** A robot can reach a plate under a position command and still press too hard. Motion demonstrations usually record where the end effector went, leaving the wrench the operator would have commanded unknown.
- **Contribution.** WrenchVLA learns to command three forces and three torques at the end effector from those demonstrations. One version translates a pose plan into wrench commands, and a second predicts them directly.
- **Mechanism.** A differentiable robot model combines the predicted commands with the interaction load along the demonstration. Errors in the resulting poses and velocities train the policy over a whole sequence.
- **Evidence.** Across 120 simulated Press Plate rollouts, native wrench control raised success from 34.2% to 96.7% with π₀.₅ and from 62.5% to 99.2% with SmolVLA. Success required the settled force to fall within 20% of the requested value. [Table I and §V](https://arxiv.org/pdf/2612.12116v1#page=4)
- **Limitation.** The rollout uses the contact conditions encountered in the demonstration. On hardware, the native policies completed 18 or 20 of 20 gear insertions depending on the backbone, and the authors found no statistically significant advantage over the position policies. [§III](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What a motion demonstration can teach about pressing

Imagine receiving the instruction to press a horizontal plate softly. In the authors' Press Plate environment, “soft” specifies 15 N, “hard” specifies 30 N, and “gently” specifies 5 N. The approach can bring the tool to the same surface under any of these instructions. A position policy asks the controller to track a pose. Once the plate opposes that movement, the tracking error and the controller determine how much force the tool applies. WrenchVLA gives the policy a separate decision to make at every arm control step. Its action is a six-dimensional *wrench*, three forces in newtons and three torques in newton-metres expressed in a common task-space frame. The gripper has its own command. [§IV, Eq. 9](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=4)

A pressing demonstration supplies joint positions and velocities, end-effector poses and velocities, two camera views, the task instruction and the demonstrated actions. The training pipeline estimates joint acceleration by finite differences, uses the robot's inverse dynamics to find the load equivalent to that motion, and accounts for damping. A stationary tool can be bearing a load. To recover a command consistent with the motion, the calculation also needs the wrench the environment exerts on the robot. A wrist force/torque measurement or a joint-torque-based estimate can supply it. With a known demonstration controller, the authors can reconstruct it by subtracting the controller's contribution from the net wrench required by the motion. Their sign convention gives a command label equal to motion-equivalent wrench **minus** external wrench. At rest against the plate, this allows a downward command to balance the upward reaction even when the tool barely moves. [§III and Eqs. 9–14](https://arxiv.org/pdf/2612.12116v1#page=3)

The central training signal asks what would happen if the model issued its entire predicted command sequence under the recorded loads. The rollout starts with the demonstrated velocity and zero displacement relative to the start of the chunk. At each control period it combines the predicted wrench, the external wrench and velocity damping, using the task-space inertia for that period to advance the velocity. This inertia describes how the arm's current configuration responds to a force or torque. The method advances translation using the velocity at the start of the period and accumulates angular velocity into a rotation vector. If the first downward command is too large, the velocity error can affect several later displacements. Every such displacement and velocity enters a squared-error loss, with separate normalization scales for translation, rotation and their rates. Gradients from all these steps reach the earlier command. An optional second loss can draw individual predictions toward the reconstructed command labels. [Eqs. 2–8](https://arxiv.org/pdf/2612.12116v1#page=2) · [§IV-A, Eqs. 15–16](https://arxiv.org/pdf/2612.12116v1#page=3)

### From the instruction to the load on the plate

In the wrench-native policy, the frozen vision-language backbone encodes the camera observations and instruction. The trainable action expert receives a robot token carrying end-effector velocity, force/torque history and task-space inertia. It also receives 24 learned queries, one for each future step. Its transformer attends to the vision-language tokens and returns 24 wrench commands and a gripper command for each step in one forward pass. By default the arm uses the dynamics loss alone, and the gripper learns its binary command with cross-entropy. A recorded operator wrench command is therefore unnecessary as the arm's training target. Interaction-load history still enters the policy at execution. [Fig. 2 and §IV-B](https://arxiv.org/pdf/2612.12116v1#page=4)

The adapter gives the language instruction two routes to influence the press. A position VLA predicts 50 relative world-frame pose transformations and gripper commands every four control steps. A separate network compresses the instruction embedding to 12 numbers for the wrench head. That head sees planned poses one, two, three, five and ten steps ahead, velocity and force/torque histories at offsets of zero, one, two, three and five steps, and the current task-space inertia. Its eight-step wrench prediction can therefore depend on “soft” even if the approach waypoints resemble those for “hard.” The authors first fine-tune the pose planner and then freeze it to train one head per benchmark. During head training they perturb the reference and contact timing and randomly rescale the force/torque history. The native expert instead receives 50,000 training steps on LIBERO, followed by 10,000–25,000 on the other tasks. [§IV-B](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=5)

{% assign variants = page.figures[1] %}{% include paper-figure.html figure=variants lang="en" %}

At execution, the controller holds each wrench command for one control period. It subtracts velocity damping, maps the result to joint torques with the transposed end-effector Jacobian, compensates gravity and Coriolis effects, and adds a null-space term for arm posture. The translational and rotational damping gains are 60 N·s/m and 3 N·m·s/rad. There is no Cartesian position setpoint at this stage. The paper gives the adapter's planner refresh interval but leaves the native policy's observation refresh interval unspecified. The evaluator scores the contact force that develops after the controller and the plate respond to the command. For the soft instruction, a settled force from 12 to 18 N earns a success. A settled 19 N would fail even after the tool reached the plate. These values apply the published tolerance to the 15 N target. The authors report under- and over-pressing by the position baselines and chiefly overshooting in failed adapter trials. [§IV, Eq. 9](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

## Evidence

### What counted as success across the four settings?

Table I tests the position policy associated with each backbone, its adapter (A), and its wrench-native version (N). The position baselines generate actions with their usual flow-matching experts. All A and N results in this table use direct wrench regression. The authors report three-seed averages for the adapter heads. The demonstrations include third-person and wrist camera views plus proprioception. Section IV describes several routes for obtaining the interaction signal and Section V does not identify a dedicated force transducer for every benchmark. [Table I and §V-A](https://arxiv.org/pdf/2612.12116v1#page=4)

| Setting and scoring condition | Evaluation size | π₀.₅ success, position / A / N | SmolVLA success, position / A / N |
| --- | --- | --- | --- |
| Simulation, LIBERO manipulation tasks emphasizing positional accuracy | 2,000 rollouts across 40 tasks, 500 per suite | 97.0 / 90.8 / 90.5% | 64.1 / 60.9 / 64.1% |
| Simulation, Press Plate, settled force within 20% of target | 120 rollouts | 34.2 / 56.9 / 96.7% | 62.5 / 87.8 / 99.2% |
| Simulation, ForceBench Faucet Turn, grasp and turn past the resistance peak | 200 rollouts | 9.5 / 23.3 / 22.0% | 37.0 / 46.3 / 62.5% |
| Hardware, Franka FR3, ManiFeel Gear Insertion with 3D-printed gears | 20 trials per policy | 85 / 65 / 90% | 90 / 90 / 100% |

The plate gains of 62.5 and 36.7 percentage points compare native and position policies within π₀.₅ and SmolVLA, respectively. They describe success aggregated over the three requested loads. The table gives no per-load success rates. Faucet Turn adds a prior requirement. The gripper has to acquire a handle before encountering a peak in resistance at a randomized location. Training used 200 scripted demonstrations. The authors observed that both wrench variants usually managed to turn the faucet once they had grasped it, and most failures occurred at grasping. Thus a 22.0% overall score for the native π₀.₅ policy counts failures that occurred before the robot could test its response to resistance. On LIBERO, millimetre-scale neck grasps and lifting objects far from their centres of gravity exposed the cost of accumulated motion error and rapidly changing interaction loads. The 64.1% SmolVLA position score was measured from the public checkpoint extended in this study. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

For gear insertion, the real FR3 used 200 expert demonstrations with small variations in initial end-effector and grasp positions. The native SmolVLA result amounts to 20/20 insertions against 18/20 for its position baseline. For π₀.₅, it is 18/20 against 17/20. The authors describe a difference in *strategy*. The native policies pressed down while sliding the gear over the peg. The position baselines appeared to align it visually first. The π₀.₅ adapter often stopped partway through the insertion. Twenty trials per policy leave the small native-versus-position gaps statistically inconclusive in this experiment. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

### How much does the dynamics loss add?

The plate comparison changes the action representation and prediction procedure together. Table II isolates the training objective on simulated LIBERO using the π₀.₅ wrench-native head. The authors held the head architecture, inputs, labels, training budget and wrench action space fixed. They switched the dynamics loss on and off under each of two ways of generating the same type of chunk. The regression version emits it in a single pass. The flow-matching version can apply the dynamics loss during training to a one-step estimate of the clean chunk, with less weight at high noise. [§IV-A, Eq. 17](https://arxiv.org/pdf/2612.12116v1#page=4) · [Table II and §V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

| π₀.₅ wrench-native predictor on LIBERO | Dynamics loss off | Dynamics loss on | Inference time reported on one NVIDIA H100 |
| --- | --- | --- | --- |
| Direct regression | 83.2% | 90.5% | 52 ms |
| Flow matching | 88.0% | 92.1% | 215 ms |

Adding the dynamics loss raised success by 7.3 percentage points under regression and 4.1 under flow matching. Regression with the loss scored 90.5%, above flow matching without it at 88.0%. Enabling the loss for both gave flow matching the higher score at 92.1%. The 52 and 215 ms measurements concern model inference on the H100. They establish a speed and accuracy choice for these predictors while leaving end-to-end robot reaction time unmeasured. The authors also report adapter-head seed sensitivity on scripted trajectories. SmolVLA Faucet Turn varied from 1.0% to 83.5% across heads. Adding 5 mm of variation to the demonstrated approach paths removed that sensitivity in this combination, while it persisted for π₀.₅ or on Press Plate. [Table II and §V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

## Further Analysis

The useful design choice is to score what an early command does to later motion. The simulation comparison with a fixed native head gives direct evidence that this training signal helps, and the plate task shows a setting where the commanded load itself matters to success. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [Table II](https://arxiv.org/pdf/2612.12116v1#page=5)

**Limitation (authors).** The rollout reuses the recorded external wrench and robot model terms. If the tool contacts the plate earlier than the demonstrator did, the training calculation still uses the reaction recorded at that step. [§III, Scope](https://arxiv.org/pdf/2612.12116v1#page=3)

**Proposed check.** Vary the plate height after training, keep the requested loads and approach distribution matched across policies, and measure the first-contact peak as well as settled-force success to test the consequence of that timing mismatch.

### Related Papers

- [How ForceVLA routes wrist force and torque to experts](/paper/p/2505.22159/)
- [When wrist force history helps in ForceLab](/paper/p/2612.28978/)
- [How CoFD pairs wrist force with measured displacement](/paper/p/2612.21396/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 위치 명령으로 팔을 판에 정확히 가져다 놓아도 너무 세게 누를 수 있다. 기존 시연에는 말단이 어디로 움직였는지는 기록되지만, 그때 작업자가 내렸을 힘·토크 명령은 보통 남아 있지 않다.
- **기여.** WrenchVLA는 시연의 운동으로부터 말단의 힘 세 성분과 토크 세 성분을 직접 명령하는 policy를 학습한다. 위치 계획을 wrench로 바꾸는 adapter와 wrench를 곧바로 출력하는 native 모델을 구현했다.
- **핵심 원리.** 미분 가능한 로봇 동역학에 예측 명령과 시연 중의 접촉 하중을 함께 넣는다. 이 명령열이 만들어 내는 자세와 속도를 시연과 비교해, 뒤쪽 움직임에서 발생한 오차로 앞쪽 명령까지 학습한다.
- **검증.** Press Plate 시뮬레이션 120회에서 native의 success rate는 π₀.₅에서 위치 baseline의 34.2%에서 96.7%로, SmolVLA에서는 62.5%에서 99.2%로 높아졌다. 누르는 힘이 안정됐을 때 지시값의 ±20% 안에 들어야 성공이다. [Table I 및 §V](https://arxiv.org/pdf/2612.12116v1#page=4)
- **한계.** 학습용 rollout은 시연에서 관측한 접촉 조건을 사용한다. 실물 기어 삽입에서 native는 backbone에 따라 20회 중 18회 또는 20회 성공했고, 저자들은 위치 baseline과의 차이가 통계적으로 유의하지 않았다고 보고했다. [§III](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 시연에서 거의 움직이지 않은 순간에도 무엇을 학습할 수 있나

로봇이 수평판을 수직으로 누르는 Press Plate 과제를 보자. 저자들은 지시어 “soft”에 15 N, “hard”에 30 N, “gently”에 5 N을 대응시켰다. 어느 지시를 받든 도구가 접근하는 표면은 같다. 위치 policy가 자세 목표를 내보내는 동안 판에 막혀 추종 오차가 생기면, 말단이 얼마나 세게 밀지는 그 오차와 저수준 제어기가 결정한다. WrenchVLA에서는 policy가 팔의 제어 주기마다 힘 자체를 선택할 수 있다. 한 번의 행동은 공통 작업 좌표계로 표현한 힘 세 성분(N)과 토크 세 성분(N·m)을 한데 묶은 6D wrench다. 물체를 잡거나 놓는 그리퍼 명령은 별도로 처리한다. [§IV, Eq. 9](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=4)

이 방법이 시연에서 먼저 구하는 것은 관측한 동작에 해당하는 wrench다. 관절의 위치와 속도, 말단의 위치·방향과 속도를 읽고, 연속 시점의 속도 차이로 관절 가속도를 추정한다. 이어서 접촉이 없는 조건의 inverse dynamics로 운동에 필요한 토크를 계산하고 감쇠 효과를 반영한다. 여기에 해결할 문제가 하나 남는다. 도구가 판을 누른 채 정지해 있으면, 속도가 거의 0이어도 판은 도구를 위로 밀고 있다. 저자들은 환경이 로봇에 가한 이 외력까지 고려한다. 손목 force/torque 센서로 측정하거나 관절 토크로부터 추정한 값이 있으면 같은 좌표계로 맞춰 사용할 수 있다. 시연에 사용한 제어 법칙을 알면 관측 운동에 필요한 순 wrench에서 시연 제어기가 가한 몫을 빼서 계산할 수도 있다. 식 (12)의 명령 라벨은 운동에 해당하는 wrench에서 환경이 가한 wrench를 뺀 값이다. 이 부호 덕분에 정지에 가까운 구간에서도 위쪽 반력과 균형을 이루는 아래쪽 명령이 나올 수 있다. [§III 및 §IV, Eqs. 9–14](https://arxiv.org/pdf/2612.12116v1#page=3)

학습의 중심에는 이렇게 구한 개별 명령에 붙이는 점수와 다른 질문이 있다. 시연과 같은 하중 아래에서 모델이 예측한 명령열을 적용하면 팔이 어디까지, 어느 속도로 움직이는가? Dynamics rollout은 시연의 시작 속도를 읽고 그 시점에 대한 상대 변위를 0으로 놓는다. 한 제어 주기 안에서 예측 wrench와 외력을 더하고 속도에 따른 감쇠를 뺀다. 같은 힘을 주더라도 팔의 현재 자세에 따라 가속도가 달라지므로, 각 주기에 해당하는 task-space 관성을 써서 다음 속도를 구한다. 병진 변위는 주기 시작 시점의 속도로 전진시키고, 각속도는 회전 벡터에 누적한다. 첫 명령이 지나치게 세면 현재 속도가 어긋나고 뒤의 여러 위치에도 오차가 남을 수 있다. 각 시점에서 시연 대비 병진·회전 변위 오차와 선속도·각속도 오차를 각자 정규화해 제곱하고, 여섯 차원과 전체 구간에 대해 평균을 낸다. 이 loss를 역전파하면 나중 위치의 오차도 초반 명령을 수정한다. 필요하면 각 예측을 앞서 재구성한 명령 라벨로 당기는 별도 loss도 더할 수 있다. [§III, Eqs. 2–8](https://arxiv.org/pdf/2612.12116v1#page=2) · [§IV-A, Eqs. 15–16](https://arxiv.org/pdf/2612.12116v1#page=3)

### “soft”라는 지시가 실제 말단에 전달되기까지

Native 모델의 vision-language backbone은 카메라 관측과 지시문을 인코딩하며 wrench 학습 동안 고정한다. 학습하는 action expert에는 말단 속도, 힘·토크 이력과 현재 task-space 관성을 담은 robot token이 들어간다. 미래 시점마다 하나씩 배정한 학습 가능한 query 24개도 함께 넣는다. Expert의 transformer는 시각·언어 token에 attention을 걸고, query마다 6D wrench와 그리퍼 명령을 한 쌍씩 출력한다. 한 번의 forward pass로 24시점의 행동을 얻는다. 기본 설정에서 팔 출력은 dynamics loss로만 학습하고, 그리퍼의 이진 출력에는 cross-entropy를 쓴다. 작업자가 시연 중에 내린 wrench 명령을 라벨로 기록해야 하는 부담이 사라진다. 실행 중 접촉에 관한 정보는 힘·토크 이력으로 policy에 계속 들어온다. [Fig. 2 및 §IV-B](https://arxiv.org/pdf/2612.12116v1#page=4)

Adapter에서는 지시가 힘의 크기에 영향을 주는 경로를 두 가닥으로 살펴볼 수 있다. 첫 경로의 위치 VLA는 4개 제어 스텝마다 world frame 기준 상대 자세 50개와 그리퍼 명령을 계획한다. 둘째 경로의 작은 신경망은 지시문 embedding을 12차원 벡터로 줄여 wrench head에 전달한다. Head에는 계획 중 1·2·3·5·10스텝 뒤의 자세, 현재 및 1·2·3·5스텝 전의 속도와 힘·토크 이력, 현재 관성도 들어간다. Head가 이 정보로 8스텝짜리 wrench를 예측하므로, 판에 접근하는 경유점이 비슷해도 “soft”와 “hard”에 서로 다른 힘을 출력할 수 있다. 저자들은 먼저 위치 VLA를 fine-tuning하고 고정한 뒤 benchmark마다 head 하나를 학습했다. 이때 참조 궤적 위치와 접촉 시점을 조금씩 흔들고, 힘·토크 이력에는 무작위 배율을 적용했다. 한편 native 모델은 LIBERO에서 50,000스텝 학습한 뒤 나머지 과제에서 10,000–25,000스텝 더 학습했다. [§IV-B](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=5)

{% assign variants = page.figures[1] %}{% include paper-figure.html figure=variants lang="ko" %}

실행할 때 저수준 제어기는 매 제어 주기 동안 해당 wrench 명령을 유지한다. 명령에서 속도 감쇠항을 뺀 뒤 말단 Jacobian의 전치로 관절 토크에 옮기고, 중력·코리올리 보상과 팔 자세를 위한 null-space 항을 더한다. 병진 감쇠는 60 N·s/m, 회전 감쇠는 3 N·m·s/rad다. 이 단계에는 추종할 Cartesian 위치 목표가 없다. 원문은 adapter의 위치 계획을 네 스텝마다 갱신한다고 명시했고, native의 관측 갱신 간격은 별도로 밝히지 않았다. 평가기는 policy의 명령이 제어기와 판을 거쳐 만들어 낸 접촉력을 채점한다. “soft” 지시에서는 힘이 안정된 뒤 12–18 N 범위에 들어야 성공한다. 예를 들어 19 N에 안정됐다면 도구가 판에 도달했어도 실패다. 이는 한 시행의 계측 기록을 인용한 값이 아니라, 논문의 15 N 목표에 채점 허용차를 적용한 예다. 실제 실험에서 위치 baseline은 약하게 누르는 실패와 과하게 누르는 실패가 모두 있었고, adapter의 실패는 주로 목표를 초과한 경우였다. [§IV, Eq. 9](https://arxiv.org/pdf/2612.12116v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

## 검증 결과

### 무엇을 끝내야 한 번의 성공으로 셌나

Table I은 backbone별로 원래의 위치 policy, adapter(A), native(N)를 비교한다. 위치 baseline은 원래 쓰던 flow-matching expert로 행동을 생성한다. 표의 A와 N은 모두 wrench를 직접 회귀하며, A에 대해서는 head를 세 개의 seed로 학습한 평균을 보고했다. 저자들이 수집하거나 사용한 시연에는 외부 카메라와 손목 카메라 영상, 로봇의 proprioception, 행동이 포함된다. §IV에는 접촉 정보를 계측·재구성할 수 있는 경로가 나와 있지만, §V에서 모든 benchmark에 대해 개별 force transducer의 유무와 기종을 특정할 수는 없다. [Table I 및 §V-A](https://arxiv.org/pdf/2612.12116v1#page=4)

| 실험 환경과 성공 조건 | 평가 시행 수 | π₀.₅ 성공률, 위치 / A / N | SmolVLA 성공률, 위치 / A / N |
| --- | --- | --- | --- |
| 시뮬레이션, 위치 정확도 비중이 큰 LIBERO 조작 과제 | 40개 과제 2,000회, suite당 500회 | 97.0 / 90.8 / 90.5% | 64.1 / 60.9 / 64.1% |
| 시뮬레이션, Press Plate, 안정된 힘이 지시한 값의 ±20% 이내 | 120회 | 34.2 / 56.9 / 96.7% | 62.5 / 87.8 / 99.2% |
| 시뮬레이션, ForceBench Faucet Turn, 손잡이를 잡고 저항이 최대인 지점을 지나도록 돌리기 | 200회 | 9.5 / 23.3 / 22.0% | 37.0 / 46.3 / 62.5% |
| 실물 Franka FR3, ManiFeel Gear Insertion, 3D 프린팅한 기어 삽입 | policy당 20회 | 85 / 65 / 90% | 90 / 90 / 100% |

Press Plate에서 위치 policy를 native로 바꿨을 때 격차는 π₀.₅에서 62.5%p, SmolVLA에서 36.7%p다. 두 값 모두 세 강도를 합쳐 계산한 성공률 차이다. 개별 강도별 성공률은 보고되지 않았다. 수도꼭지를 돌리는 Faucet Turn에서는 힘을 조절하기 전부터 실패할 수 있다. 매번 다른 위치에서 회전 저항이 정점에 이르고, 그 지점까지 가려면 먼저 그리퍼로 손잡이를 잡아야 한다. 저자들은 스크립트로 만든 시연 200개를 사용했다. 관찰상 두 wrench 구조 모두 파지가 성립하면 대체로 손잡이를 끝까지 돌렸고, 실패는 주로 파지에서 발생했다. 따라서 π₀.₅ native의 전체 성공률 22.0%에는 저항에 대응할 기회를 얻기 전에 끝난 시행도 들어간다. LIBERO에서는 정밀 파지가 성패를 갈랐다. 병의 좁은 목을 밀리미터 단위로 맞춰 집을 때는 작은 wrench 오차가 누적됐고, 무게중심에서 멀리 잡은 물체를 들어 올릴 때는 급변하는 외력이 예측 오차를 키웠다. SmolVLA의 원래 위치 policy가 기록한 64.1%는 저자들이 확장에 사용한 공개 checkpoint로 직접 평가한 값이다. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

실물 기어 삽입에서는 시작할 때의 말단 위치와 기어를 잡은 위치를 조금씩 바꿔 전문가 시연 200개를 수집했다. SmolVLA의 native는 20/20회, 위치 baseline은 18/20회 성공했다. π₀.₅에서는 각각 18/20회와 17/20회였다. 저자들이 관찰한 행동에는 차이가 있었다. Native는 아래로 누르면서 기어를 peg 위에서 미끄러뜨려 끼웠다. 위치 baseline은 먼저 영상으로 정렬하는 모습을 보였다. π₀.₅ adapter는 삽입 도중 멈추는 경우가 잦았다. 평가 횟수가 policy당 20회인 이 실험에서 native와 위치 baseline의 작은 성공 횟수 차이는 통계적으로 유의하지 않았다. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

### Dynamics loss 자체의 효과는 얼마인가

Press Plate의 위치 policy와 native를 비교할 때는 행동의 표현과 예측 방식이 함께 바뀐다. Table II는 LIBERO 시뮬레이션의 π₀.₅ native head에서 학습 목표의 효과를 따로 확인했다. 저자들은 head 구조, 입력, 라벨, 학습 예산과 wrench action space를 고정했다. 같은 종류의 chunk를 생성하는 두 방식에서 각각 dynamics loss만 켜고 끈다. 회귀 방식은 한 번의 forward pass로 명령열을 출력한다. Flow matching에도 학습 도중 깨끗한 chunk를 한 스텝으로 추정한 값에 dynamics loss를 적용할 수 있으며, 저자들은 노이즈가 클 때 이 항의 가중치를 낮췄다. [§IV-A, Eq. 17](https://arxiv.org/pdf/2612.12116v1#page=4) · [Table II 및 §V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

| LIBERO의 π₀.₅ native 예측 방식 | Dynamics loss 제외 | Dynamics loss 포함 | NVIDIA H100 한 대에서 보고한 inference 시간 |
| --- | --- | --- | --- |
| 직접 회귀 | 83.2% | 90.5% | 52 ms |
| Flow matching | 88.0% | 92.1% | 215 ms |

Dynamics loss를 추가하면 회귀의 성공률은 7.3%p, flow matching의 성공률은 4.1%p 높아졌다. Loss를 사용한 회귀는 90.5%로, 이를 뺀 flow matching의 88.0%를 넘었다. 양쪽 모두에 loss를 넣으면 flow matching이 92.1%로 더 높았다. 52 ms와 215 ms는 H100에서 모델 inference에 걸린 시간이다. 예측 방식에 따른 계산 시간과 성공률을 함께 볼 수 있으며, 로봇이 센서 관측을 받은 뒤 실제 힘을 바꾸기까지의 총 지연은 이 실험의 측정 범위에 들어 있지 않다. 별도로 adapter는 스크립트 시연을 쓴 과제에서 seed에 민감했다. SmolVLA Faucet Turn의 개별 head 성공률은 1.0%에서 83.5%까지 벌어졌다. 시연의 접근 경로에 5 mm 변화를 주자 이 조합에서는 seed 민감도가 사라졌지만 π₀.₅나 Press Plate에서는 그 효과가 재현되지 않았다. [Table II 및 §V-B](https://arxiv.org/pdf/2612.12116v1#page=5)

## 추가 분석

이 논문에서 가져갈 수 있는 설계는 초반의 힘 명령을 이후 운동에 미친 영향으로 평가하는 방식이다. 같은 native head를 고정한 시뮬레이션 비교는 그 학습 신호의 기여를 보여 주고, 판 누르기는 목표 하중 자체를 성공 조건으로 삼는 과제에서 얻는 이득을 보여 준다. [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) · [Table II](https://arxiv.org/pdf/2612.12116v1#page=5)

**한계(저자).** 학습용 rollout은 시연에서 기록한 외력과 로봇 모델 항을 그대로 사용한다. 도구가 시연보다 일찍 판에 닿더라도 학습 계산에는 여전히 원래 시연의 같은 시점에 기록된 반력이 들어간다. [§III, Scope](https://arxiv.org/pdf/2612.12116v1#page=3)

**확인 제안.** 학습 후 판 높이를 바꾸고 policy 사이의 지시 하중과 접근 경로 분포를 맞춘 뒤, 첫 접촉의 최대 힘과 안정된 힘 기준의 성공률을 함께 재면 접촉 시점 차이가 미친 영향을 확인할 수 있다.

### 관련 논문

- [ForceVLA가 손목 힘과 토크를 전문가 모듈에 전달하는 방식](/paper/p/2505.22159/)
- [ForceLab에서 손목 힘의 이력이 도움이 되는 조건](/paper/p/2612.28978/)
- [CoFD가 손목 힘과 실제 변위를 짝짓는 방법](/paper/p/2612.21396/)
