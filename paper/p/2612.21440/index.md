---
layout: paper-brief
nav_exclude: true
section: paper
title: "WorldEdit: Agents Edit the Weights, a Differentiable World Model Checks and Refines Them"
description: "Can an LLM repair a robot policy by editing its weights? WorldEdit kept a correct joint remap that cut return from 170 to 30, then reached 1,297 in simulation."
paper_id: arxiv:2612.21440
permalink: /paper/p/2612.21440/
comment_id: paper-2612.21440
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Jia Luo", "Jiaqi Bai"]
affiliations: ["University of California, Berkeley", "ShanghaiTech University"]
venue: "arXiv preprint (cs.AI, cs.LG, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.21440v1
aliases: ["WorldEdit", "Interface check", "SuperMimic"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.21440v1
  - label: Spec sheets, edit language and prompts
    url: https://arxiv.org/pdf/2612.21440v1#page=32
summary: "WorldEdit lets language-model agents edit a robot policy’s weights and uses a world model’s prediction error to decide whether a new joint order is right, even when the task score drops. In simulation it recovered 79% of the original return on average across seven changed versions of a Sharpa Wave hand, but no method could turn a square block."
summary_ko: "WorldEdit는 language model agent가 로봇 policy의 weight를 고치고, 관절 순서를 맞게 바꿨는지는 return이 떨어지더라도 world model의 예측 오차로 판정한다. 시뮬레이션에서 조건을 일곱 가지로 바꾼 Sharpa Wave 손은 평균적으로 원래 return의 79%를 회복했지만, 네모난 블록은 어떤 방법으로도 돌리지 못했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.agentic-robotics, topic.dexterous-manipulation, contribution.method, family.llm, family.world-model, learning.model-based-rl, transfer.cross-embodiment-transfer, goal.sample-efficiency, evalcoverage.multi-embodiment-evaluation]
featured_tags: [family.world-model, family.llm, transfer.cross-embodiment-transfer, eefmodel.sharpa-wave, embodiment.quadruped]
conditions:
  - label: "Source policies and world models · one scratch run each for Go2, G1 legs and Sharpa Wave"
    source: "§§3.1–3.2, Fig. 3, App. A–B, J and K.1, pp. 4, 6, 30–32, 40, 42–43"
    tags: [backbone.mlp, role.controller, learning.model-based-rl, objective.forward-dynamics, action.joint-position, control.position-control, traincoverage.single-task-training, evalenv.simulation, sim.mujoco]
  - label: "WorldEdit · Go2 walking policy moved to eight changed quadrupeds within 30,000 steps"
    source: "§§3–4.2, Tables 1–3, 5, 11–12 and 15–16, pp. 4–14, 17, 39, 49"
    tags: [methodrole.proposed-method, family.llm, family.world-model, lineage.llm, lineage.world-model, backbone.mlp, trainstage.fine-tuning, adapt.full-fine-tuning, transfer.cross-embodiment-transfer, transfer.few-shot-adaptation, agent.episodic-memory, inference.reranking, objective.forward-dynamics, embodiment.quadruped, task.locomotion, action.joint-position, control.position-control, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.task-score, metric.sample-count]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Quadruped baselines · agents without a model, SuperMimic-style loops, CMA-ES and random programs"
    source: "§4.1, Tables 1–3 and 11–12, pp. 12–14, 39"
    tags: [methodrole.baseline, learning.model-based-rl, trainstage.fine-tuning, embodiment.quadruped, task.locomotion, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score, metric.sample-count]
  - label: "Quadruped ablations · interface check, gradient loop, screening, hedge slot and edit replay removed"
    source: "§4.3, Table 4 and App. H, pp. 14–16, 37–38"
    tags: [methodrole.ablation, probe.controlled-ablation, embodiment.quadruped, task.locomotion, evalenv.simulation, sim.mujoco, statistics.multiple-seeds, metric.task-score]
  - label: "Miswired Go2 with half gains · screening tested again on five fresh seeds under a rule fixed beforehand"
    source: "§4.3, p. 16 and App. I, p. 39"
    tags: [methodrole.ablation, probe.re-evaluation, auditoutcome.negative-result, auditoutcome.failure-mode, embodiment.quadruped, task.locomotion, evalenv.simulation, sim.mujoco, statistics.multiple-seeds]
  - label: "WorldEdit · Unitree G1 walking with 12 leg joints, six targets, waist and arms locked"
    source: "§5, Table 6, Figs. 12–13 and App. J, pp. 19–23, 40–42"
    tags: [methodrole.proposed-method, family.llm, family.world-model, lineage.llm, lineage.world-model, trainstage.fine-tuning, embodiment.humanoid, task.locomotion, action.joint-position, control.position-control, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score, metric.sample-count]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "G1 without the interface check · joint remaps must win on return"
    source: "§5, reading 5 and Table 6, pp. 20–23"
    tags: [methodrole.ablation, probe.controlled-ablation, embodiment.humanoid, task.locomotion, evalenv.simulation, sim.mujoco, statistics.multiple-seeds, metric.task-score]
  - label: "WorldEdit · Sharpa Wave hand turns a cylinder on a pedestal, seven targets, no camera or touch"
    source: "§6, Tables 7 and 14, Figs. 14–15 and App. K.1, pp. 23–25, 42–43, 48"
    tags: [methodrole.proposed-method, family.llm, family.world-model, lineage.llm, lineage.world-model, trainstage.fine-tuning, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, object.rigid-object, object.intermittent-contact, robust.object-perturbation, action.joint-position, control.position-control, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score, metric.sample-count]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Sharpa Wave baselines · six other methods at 30,000 steps and two training loops at 150,000"
    source: "§6, Tables 7 and 14, pp. 24, 48"
    tags: [methodrole.baseline, learning.model-based-rl, eef.dexterous-hand, eefmodel.sharpa-wave, task.in-hand-rotation, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score, metric.sample-count]
  - label: "Side check · reactor, toy patient, gene circuit and epidemic models with unchanged code"
    source: "§7, Tables 8 and 13, Fig. 16 and App. K.2, pp. 25–26, 43–48"
    tags: [methodrole.proposed-method, family.llm, family.world-model, evalenv.simulation, evalcoverage.multi-domain-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score]
figures:
  - image: /paper/p/2612.21440/images/worldedit-round.webp
    alt:
      en: "Probe data and a spec sheet feed four agents, whose 12 edit programs pass an interface check and imagined ranking before a simulator test."
      ko: "탐색 데이터와 사양서를 받은 네 agent가 수정 프로그램 12개를 쓰고, interface check와 상상 속 순위 매기기를 거쳐 simulator에서 시험하는 흐름."
    caption:
      en: "Follow the orange arrows from box 4. At most three of the 12 programs reach the simulator in box 5. The gradient loop enters the same test from below. The 3.61 and 0.96 errors come from a humanoid run."
      ko: "4번 상자에서 나온 주황색 화살표를 따라가면 프로그램 12개 중 최대 세 개가 5번의 simulator 시험으로 간다. 아래쪽 gradient loop도 같은 시험을 거친다. 3.61과 0.96은 휴머노이드 실험에서 나온 오차다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.21440v1#page=5
  - image: /paper/p/2612.21440/images/worldedit-interface-check.webp
    alt:
      en: "Prediction errors for six wiring hypotheses on the miswired Go2, from 5.20 with an extra observation swap down to 1.34 for the true wiring."
      ko: "배선이 잘못된 Go2에서 여섯 가지 배선 가설의 예측 오차. 관측 순서까지 바꾼 가설이 5.20으로 가장 크고 실제 배선이 1.34로 가장 작다."
    caption:
      en: "Compare each bar with the gray one, which leaves the wiring as it is. Fixing only the swapped cables gives 2.60. Fixing the reversed motor as well gives 1.34. The top bar adds an unneeded change to the joint readings and is worse than doing nothing."
      ko: "배선을 그대로 둔 회색 막대와 비교해 보자. 뒤바뀐 케이블만 고치면 2.60, 거꾸로 달린 모터까지 고치면 1.34다. 맨 위 막대는 필요 없는 관절 측정값 순서까지 바꿔 아무것도 고치지 않을 때보다 오차가 크다."
    locator: "Fig. 5a · PDF p. 7"
    source: https://arxiv.org/pdf/2612.21440v1#page=7
  - image: /paper/p/2612.21440/images/worldedit-go1-run.webp
    alt:
      en: "The guard rule for the gradient loop beside the Go1 run, where return drops from 170 to 30, jumps to 1,182 and ends at 1,297."
      ko: "gradient loop의 되돌리기 규칙과 Go1 실행 기록. Return이 170에서 30으로 떨어졌다가 1,182로 뛰고 1,297로 끝난다."
    caption:
      en: "In panel b, the blue diamond marks the correct joint order going in as the return drops. The steep rise near 9,400 steps is the second gradient chunk. The red cross is the chunk that panel a’s rule sent back."
      ko: "b에서 파란 마름모는 return이 떨어지는데도 올바른 관절 순서를 채택한 시점이다. 9,400 step 부근의 급상승은 두 번째 gradient chunk의 결과이고, 빨간 X는 a의 규칙에 따라 되돌린 chunk다."
    locator: "Fig. 6 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.21440v1#page=9
  - image: /paper/p/2612.21440/images/worldedit-hand.webp
    alt:
      en: "Return on the Sharpa Wave hand over 30,000 steps for seven methods, and final return on each of seven targets."
      ko: "Sharpa Wave 손에서 일곱 방법의 30,000 step 동안의 return 변화와 일곱 target별 최종 return."
    caption:
      en: "Read panel b from left to right. Blue reaches 100% when only the joint order or wiring changes. On the last two targets, where soft gains are added, the orange bar for training from scratch is as high or higher."
      ko: "b를 왼쪽부터 보면 관절 순서나 배선만 바뀐 경우 파란 막대가 100%에 이른다. Gain까지 낮춘 오른쪽 두 target에서는 처음부터 학습한 주황색 막대가 비슷하거나 더 높다."
    locator: "Fig. 15 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.21440v1#page=24
---

## At a Glance

- **Problem.** A walking policy falls when a new robot lists its joints in another order or has weaker motors. When both happen, fixing the order alone can leave the robot falling just as fast, so the task score hides the fix.
- **Contribution.** WorldEdit repairs the policy within 30,000 simulator steps. Language-model agents write short programs that edit its weights, and gradients through a learned world model handle changes that have no simple edit.
- **Novelty.** A proposed joint order is also applied to the original robot’s world model. If that model then predicts logged motion on the new robot much better, the order is adopted whatever the return does.
- **Evidence.** After 10,000 MuJoCo steps, WorldEdit averaged 72% of the original return across eight changed quadrupeds, versus 51% for the next method. After 30,000 steps, training from scratch was ahead, 89% to 85%.
- **Limitation.** All results are simulated. On a 22-joint Sharpa Wave hand, no method turned a square block, and WorldEdit solved only two of six runs that combined a joint or wiring change with weaker gains.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### A correct edit that scores worse

Take a policy that walks a Unitree Go2 at 1 m/s and load it onto a Unitree Go1 whose position gains have been cut in half. The Go1 lists its right legs before its left ones. Commands meant for the left legs now drive the right legs, and the joint readings arrive swapped in the same way. Each motor also produces half the torque for the same position error. Before any change, the policy’s return is 170. On its own robot it earns 1,429, and a robot that just stands there earns about 500. [Reward and joint order][appA] · [The run, Table 5][t5]

Now correct the joint order and leave the gains alone. The return drops to 30. A rule that kept only edits with a higher return would throw this one away, yet every later gain in this run builds on it. What told WorldEdit to keep it?

The edit itself is simple and exact. The policy is a small network that takes 35 numbers: the trunk’s height, orientation and velocities plus the angle and velocity of 12 joints. Two hidden layers of 256 units turn them into 12 joint position targets, 50 times a second. Reordering the rows of the last weight matrix changes which motor each output drives. Reordering the joint columns of the first matrix, along with their normalization statistics, changes which reading each input receives. Negating an output row reverses a motor. [Fig. 4][f4] · [Edit operations, §3.3][edits]

### Checking the joint order against logged motion

Training the Go2 policy also produced a **world model**, a network with three hidden layers of 512 units that predicts the next state from the current state and action. Its training minimizes squared error over eight-step rollouts. WorldEdit first runs the unmodified policy with added noise on the new robot. It logs 1,024 transitions, about 20 seconds, and holds out another 512. Then it takes the *original* Go2 world model and reorders its inputs and outputs exactly as the proposed edit reorders the policy’s. Starting from held-out states and using the logged actions, the reordered model predicts eight steps ahead. [§§3.4–3.5][probe]

If the proposed order is right, only the difference in dynamics should remain in the error. For the Go1 with half gains, the error fell from 3.50 to 1.46. WorldEdit adopts a hypothesis when its error is below 0.8 times that of the current one. It then fine-tunes the reordered model on the logged data and applies the same order to the policy and to the critic that estimates future reward. The reordered policy becomes the current best even with its return of 30. [Table 5][t5] · [Adoption rule][iface]

The return responds to both faults at once. With half the torque, a correctly connected robot can fall as quickly as a wrongly connected one. Prediction error asks a narrower question: does this joint order explain how the body moved? The authors call joint order, wiring and motor direction the robot’s **interface**, and this test the **interface check**. Figure 5a shows how sharply it can answer on another target, a Go2 with two legs’ motor cables swapped and one hip motor reversed. [Return on mixed targets, §4.4][mixed]

{% assign check = page.figures[1] %}
{% include paper-figure.html figure=check lang="en" %}

### Who proposes an edit, and who accepts it

Each round makes four calls to Claude Sonnet 5.5. The **analysis** agent reads a description of the changed robot, rollout statistics and a table showing which command moves which joint. For one miswired Go2, all the description said about the wiring was that a fault was suspected. The table showed the front-right hip responding to channel 6 and the rear-right hip responding to its own channel with the opposite sign, which was enough to name both faults. The **research** agent writes up to five hypotheses. The **modify** agent writes 12 programs of at most 12 operations each, and the **test** agent records one lesson after the trials. [§3.6][agents] · [The diagnosis, Appendix L][diag]

Besides reordering channels, a program can scale or shift weights or request a `grad_step`. For that operation the agent chooses the layers and step size, and the world model supplies the direction by backpropagating the predicted return through 32 imagined steps. That return adds up rewards computed from the predicted states, discounts them by the chance that the robot has already fallen, and uses the critic for everything after step 32. [Eq. 1][eq1]

Three kinds of question then go to three different tests.

| Question | Test | Additional simulator steps |
| --- | --- | --- |
| Is this joint order or motor direction right? | Eight-step prediction error on the 512 held-out transitions | 0 |
| Which of the 12 programs are worth trying? | Imagined return over 100 steps from 1,024 real states | 0 |
| Should this policy replace the current one? | A 20-second episode, then a second if the first wins by at least 15 points | Up to 1,000 per episode |

At most three programs per round reach the simulator. [§§3.5–3.7][agents]

This order of events is a useful contrast with [EDIT, where a language model tries weight edits on a robot that is already walking](/paper/p/2612.14417/). In one HalfCheetah run, EDIT installed a wrong actuator edit, reversed it and corrected the sensor input 159 seconds into the run. WorldEdit can reject a wrong joint order using motion it has already logged.

### From 30 to 1,297

1. **First programs.** The world model imagined returns of 857, 1,041 and 1,030 for three programs. The simulator gave 30, 66 and 94. WorldEdit kept the last one, which scaled the four thigh outputs by 1.3 and took four small gradient steps on the output layer.
2. **First gradient chunk.** Between agent rounds, a gradient loop collects 2,048 fresh transitions and alternates between updating the world model and updating the policy through it. This chunk scored 107. That missed the 15-point margin, so the current best stayed at 94 while the loop carried on from its own weights.
3. **A wasted round.** Eleven of the next 12 programs were invalid because the agent had built on the loop’s policy, which had not been accepted. The remaining one scored 76. Imagined and real returns disagreed enough to trigger a refit of the world model.
4. **Second gradient chunk.** The loop reached 1,182 after 9,375 total steps. This was the jump from falling to walking.
5. **Small gains and one reset.** An agent edit and two more chunks raised the return to 1,201, 1,238 and 1,297. The loop is reset when it falls behind by more than a quarter of the remaining gap to the goal, which is 97% of the original return. With 1,238 in hand, that allowed a drop of about 37 points by my arithmetic. Chunk 5 was 29 behind and continued. Chunk 6 was 101 behind and went back to the saved weights.

The run stopped at 29,591 steps, short of the goal, after 12 language-model calls. On 16 start states it had never seen, the final policy scored 1,296. Across the quadruped targets, a run took 4 to 12 calls and three to six minutes on a laptop. [Table 5][t5] · [Guard rule, §3.9][guard] · [Invalid programs and cost, p. 18][p18]

{% assign run = page.figures[2] %}
{% include paper-figure.html figure=run lang="en" %}

## Evidence

### When is prediction error needed as a judge?

The authors removed the interface check and kept the agents, the simulator test and the gradient loop. Agents could still propose the right joint order, but it now had to win on return. All values below are MuJoCo returns, and the final ones average three seeds. The original policy earns 1,429 on the Go2 and 2,060 on the Unitree G1 humanoid. [Table 4][t4] · [Table 6][t6]

| Changed robot | Return before → after only the true mapping is applied | Final, with check | Final, without check |
| --- | --- | ---: | ---: |
| Go2, miswired | 20 → 1,430 | 1,430 | 1,422 |
| Go1, half gains | 91 → 31 | 1,290 | 332 |
| G1, reordered joints, gains × 0.7 | −6 → 107 | 1,234 | 1,255 |
| G1, miswired, gains × 0.7 | 25 → 107 | 1,859 | 1,825 |

The second row is the case above, measured over 16 evaluation episodes instead of the run’s own two test episodes. There the right mapping lowers the return, so a test based on return turns it down, and none of the three runs without the check recovered. On the humanoid the right mapping lets the robot stay up a little longer. The return rises, and the ordinary simulator test accepted the true mapping in eight of 12 runs without the check. Across the four G1 targets with a changed interface, removing the check lowered the final average from 87.5% to 79.3% of the original return. That 8.2-point loss fell short of the 20 points the authors had set in advance as the mark of a necessary component. [Reading 5, §5][g1check]

The check still saved time on the G1. After 10,000 steps the two versions stood at 77% and 43%, a comparison the authors had not planned. It also blocked one specific mistake. In two runs without it, the agents reordered the joint readings in the wrong direction, the return rose slightly, the edit was accepted, and the runs ended at 235 and 52. So prediction error is essential where the return points the wrong way. Elsewhere it mainly settles the joint order sooner. [pp. 21–23][g1check]

The check can only judge mappings that the agents write. The true one was adopted in the first round in all 30 quadruped runs with a changed interface, but in nine of 12 on the G1 and ten of 12 on the hand. In one G1 run the agents wrote the order backwards every time. The check refused it each time, but the right order never came and the run ended at 54. [Quadrupeds][f7] · [G1][t6] · [Hand][t7]

### What the transferred policy saves

Each cell gives the average percentage of the original return after 10,000 and then 30,000 simulator steps. “Agents + simulator” uses the same agents and edits with no world model. “Random programs” keeps the world model and replaces the agents with a random generator. Training from scratch uses the authors’ small reimplementation of SuperMimic, which optimizes a policy through a learned world model. WorldEdit’s gradient loop follows the same recipe.

| Simulated task | WorldEdit | Best alternative at 10,000 steps | From scratch | From scratch, longer |
| --- | --- | --- | --- | --- |
| Go2 walking policy, eight quadruped targets, six seeds | 72 → 85 | Random programs, 51 → 69 | 28 → 89 | — |
| G1 walking policy, six targets, three seeds | 61 → 87 | Agents + simulator, 33 → 35 | 3 → 21 | 77 at 100,000 |
| Sharpa Wave turning policy, seven targets, three seeds | 62 → 79 | Agents + simulator, 49 → 62 | 28 → 57 | 90 at 150,000 |

WorldEdit leads early on all three robots. The final column changes how to read that lead. A new walking policy for the quadruped task can be learned within the same budget, and on the hand training from scratch passes WorldEdit once it gets five times as many steps. What the old policy buys is time on the new robot. One caution applies to the G1 row: the authors eased its weaker-motor condition from half gains to gains × 0.7 after WorldEdit failed a development run, before any reported run. [Table 11][rep] · [Table 6][t6] · [Table 7][t7] · [G1 targets, p. 19][g1setup]

The agents also matter less when only the dynamics change. On the quadruped with a 20 kg load and on the one with a weak leg, random programs finished at 1,360 and 1,382, against 1,303 and 1,320 for WorldEdit. The logs suggest why. Of the 220 gradient steps the agents requested on dynamics targets, 213 touched only the output layer, while the random generator aimed most of its steps at hidden layers. With half gains WorldEdit did better in the first three seeds, 1,164 against 659, and the two tied on three fresh ones. [§4.3][t4] · [Table 12][rep]

### What carried over to a five-finger hand

The Sharpa Wave hand is mounted palm down over a pedestal and turns a 0.1 kg cylinder about the vertical axis. Its policy reads 59 numbers from the simulator, including joint angles and velocities and the object’s orientation, velocity and offset. It uses no camera and no touch. The original policy turns the cylinder 3.8 times in 20 seconds and earns 1,245. A hand that holds still earns about 500. [Setup, §6][hand] · [Appendix K.1][handapp]

{% assign hand = page.figures[3] %}
{% include paper-figure.html figure=hand lang="en" %}

With only the joint order or the wiring changed, all six runs returned to 1,245 within 9,600 steps. Counting the targets with weaker gains too, 12 runs had a changed interface. In two of them the agents first applied the stated order backwards. That gave a prediction error of 5.9 to 7.1, against 4.2 to 4.4 with no change, so the check refused it and adopted the corrected order a round later with an error of 1.0. A 1 kg object and gains scaled by 0.4 ended at 90% and 99%, though the gradient loop without agents did better on both. On the square block the best average of any method was 512, the level of a hand that holds still. [Readings 1–2][t7] · [Reading 5][p25] · [Table 14][t14]

Combining a changed interface with those weaker gains exposed the weak point. Every run found the right mapping, but four of six stayed at 571, exactly what that mapping scores with no further adaptation. In those runs the world model imagined returns of 700 to 1,250 for the new policies and the simulated hand scored them at 240 to 490. The simulator test kept these worse policies out without offering a way forward. [§6, reading 1][hand]

### Three seeds pointed to the wrong cause

The quadruped has a similar failure. On a miswired Go2 with half gains, WorldEdit found the wiring, then settled into standing. It ended at 378, against 1,123 from scratch. The ablation table seemed to explain why: without ranking by imagined return, all three runs walked. Before running more, the authors wrote down what would confirm that explanation and tried five fresh seeds. With the ranking, one of five walked. Without it, none did. Over all 11 seeds, WorldEdit walked once, and the cause remains unknown. [§4.3, p. 16][seeds] · [Appendix I][rep]

## Further Analysis

The idea to take away is to give each claim its own test. When moving a policy to a new hand or leg, joint order and motor direction can be checked against a few seconds of logged motion before anyone interprets the task score. [§8][judge]

**Limitation (authors).** For interface changes, the edit language covers reordered and reversed joints. A changed sensor scale or a missing joint would need new operations, and relabelling the world model would no longer be exact. [p. 29][lim]

**Limitation (my reading).** The hand policy receives the object’s pose and velocity directly from the simulator. These results leave open how the check behaves when those values come from a camera with delay and error. The paper also says that code, prompts and logs accompany it, but as of December 15, 2026, neither the PDF nor the arXiv page linked to them. [Appendix K.1][handapp] · [p. 3][code]

**Proposed check.** In the mixed cases the first world model learns from a policy connected to the wrong joints, which the authors mention as an untested and at most partial explanation. On the miswired Go2 with half gains, record a second 20-second probe right after the mapping is corrected, charge it to the same 30,000 steps, and count how many of at least ten new seeds walk with and without it. [Possible cause, p. 18][p18]

### Related Papers

- [How WISP writes neural policies from robot trials](/paper/p/2612.29333/)
- [How OPAL compares a coding agent with a learning-rate sweep](/paper/p/2612.22083/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 관절을 나열하는 순서가 다르거나 모터가 약한 로봇에 보행 policy를 옮기면 넘어진다. 두 문제가 겹치면 순서를 바로잡아도 여전히 금방 넘어지기 때문에 return만 봐서는 맞게 고쳤는지 알기 어렵다.
- **기여.** WorldEdit는 simulator 30,000 step 안에서 policy를 고친다. Language model agent가 weight를 수정하는 짧은 프로그램을 쓰고, 간단한 수정으로 해결되지 않는 변화는 world model로 구한 gradient를 따라 맞춘다.
- **Novelty.** Agent가 제안한 관절 순서를 원래 로봇의 world model에도 똑같이 적용한다. 이 모델이 새 로봇의 움직임을 훨씬 잘 예측하면 return이 떨어져도 그 순서를 채택한다.
- **검증.** MuJoCo에서 조건을 바꾼 사족보행 로봇 여덟 종을 시험했다. 10,000 step 시점의 평균 return은 원래의 72%로 다음 방법의 51%보다 높았다. 30,000 step을 모두 쓰면 처음부터 학습한 policy가 89%로 WorldEdit의 85%를 앞섰다.
- **한계.** 모든 결과는 시뮬레이션에서 얻었다. 관절이 22개인 Sharpa Wave 손에서 네모난 블록은 어떤 방법으로도 돌리지 못했다. 관절 순서나 배선이 바뀌고 gain까지 낮아진 조건에서는 여섯 번 중 두 번만 원래 수준을 회복했다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 맞게 고쳤는데 점수는 떨어졌다

1 m/s로 걷는 Unitree Go2의 policy를 position gain이 절반으로 낮아진 Unitree Go1에 옮긴다고 하자. Go1은 관절을 나열할 때 오른쪽 다리를 왼쪽보다 먼저 둔다. 그래서 왼쪽 다리에 보낸 명령이 오른쪽 다리를 움직이고, 관절 측정값도 좌우가 뒤바뀐 채 들어온다. 위치 오차가 같아도 모터가 내는 토크는 절반이다. 아무것도 고치지 않은 policy의 return은 170이다. 원래 로봇에서는 1,429를 얻고, 가만히 서 있기만 해도 500쯤 된다. [보상과 관절 순서][appA] · [실행 기록, Table 5][t5]

이제 gain은 그대로 두고 관절 순서만 바로잡는다. Return은 30으로 떨어진다. 점수가 오른 수정만 남기는 규칙이라면 여기서 버렸을 것이다. 하지만 이 실행에서 나중에 얻은 성능은 모두 이 수정 위에서 나왔다. WorldEdit는 무엇을 보고 이 수정을 남겼을까?

관절 순서를 바꾸는 방법 자체는 단순하고 근사도 필요 없다. Policy는 숫자 35개를 받는 작은 신경망이다. 몸통의 높이와 방향, 속도, 그리고 관절 12개의 각도와 속도가 들어간다. 256 unit짜리 hidden layer 두 개를 거쳐 관절별 목표 위치 12개를 초당 50번 내보낸다. 마지막 weight 행렬의 행 순서를 바꾸면 각 출력이 어느 모터로 가는지가 바뀐다. 첫 행렬에서 관절에 해당하는 열의 순서를 정규화 통계와 함께 바꾸면 각 입력이 어느 관절의 값을 읽는지가 바뀐다. 출력 행의 부호를 뒤집으면 모터 방향이 반대가 된다. [Fig. 4][f4] · [수정 연산, §3.3][edits]

### 이미 기록한 움직임으로 관절 순서를 검사한다

Go2 policy를 학습할 때 **world model**도 함께 만들어졌다. 현재 상태와 action을 받아 다음 상태를 예측하는 신경망으로, 512 unit짜리 hidden layer 세 개로 이루어지며 8 step을 이어서 예측했을 때의 제곱 오차를 줄이도록 학습한다. WorldEdit는 먼저 고치지 않은 policy에 noise를 더해 새 로봇에서 실행한다. 이렇게 약 20초 분량의 transition 1,024개를 모으고, 검증에 쓸 512개를 따로 떼어 둔다. 그다음 *원래* Go2의 world model을 가져와, 제안된 수정이 policy의 입출력 순서를 바꾸는 방식 그대로 모델의 입출력 순서를 바꾼다. 이 모델에 검증용 상태와 당시 실행한 action을 넣어 8 step 앞까지 예측하고 실제 기록과 비교한다. [§§3.4–3.5][probe]

제안한 순서가 맞다면 오차에는 두 로봇의 동역학 차이만 남아야 한다. Gain이 절반인 Go1에서는 오차가 3.50에서 1.46으로 줄었다. WorldEdit는 새 가설의 오차가 현재 가설의 0.8배보다 작으면 채택한다. 이어서 순서를 바꾼 모델을 새 로봇의 기록으로 fine-tuning하고, policy와 앞으로 얻을 보상을 추정하는 critic에도 같은 순서를 적용한다. 순서를 바꾼 policy는 return이 30이어도 다음 수정의 출발점이 된다. [Table 5][t5] · [채택 규칙][iface]

Return에는 두 문제의 영향이 한꺼번에 나타난다. 토크가 절반이면 관절을 제대로 연결한 로봇도 잘못 연결한 로봇만큼 빨리 넘어질 수 있다. 예측 오차로는 더 좁은 질문을 확인한다. 이 관절 순서로 로봇이 실제로 움직인 모습을 설명할 수 있는가? 저자들은 관절 순서와 배선, 모터 방향을 묶어 로봇의 **interface**라 부르고, 이 검사를 **interface check**라고 한다. Fig. 5a는 다른 조건에서 이 검사가 가설을 얼마나 뚜렷하게 가르는지 보여준다. 두 다리의 모터 케이블이 서로 바뀌고 엉덩이 모터 하나가 거꾸로 달린 Go2다. [두 문제가 겹친 경우의 return, §4.4][mixed]

{% assign check = page.figures[1] %}
{% include paper-figure.html figure=check lang="ko" %}

### 수정안은 누가 쓰고 무엇으로 받아들이나

한 라운드마다 Claude Sonnet 5.5를 네 번 호출한다. **Analysis** agent는 바뀐 로봇의 사양서와 실행 통계, 그리고 어느 명령이 어느 관절을 움직였는지 정리한 표를 읽는다. 배선이 잘못된 한 Go2 실험의 사양서에는 배선에 관해 문제가 의심된다고만 적혀 있다. 표를 보면 오른쪽 앞다리 엉덩이가 6번 채널에 반응하고, 오른쪽 뒷다리 엉덩이는 자기 채널에 반대 방향으로 반응한다. Agent는 이것을 근거로 두 고장을 모두 짚어 냈다. **Research** agent는 가설을 최대 다섯 개 세우고, **modify** agent는 연산 12개 이하로 된 프로그램을 12개 쓴다. 시험이 끝나면 **test** agent가 다음 라운드에 참고할 교훈을 한 문장으로 남긴다. [§3.6][agents] · [실제 진단문, 부록 L][diag]

프로그램에는 채널 순서를 바꾸는 연산 외에 weight의 크기나 bias를 조절하는 연산과 `grad_step`도 쓸 수 있다. `grad_step`에서는 agent가 적용할 층과 이동 크기를 정하고, 방향은 world model이 계산한다. 32 step 앞까지 상상한 return을 backpropagation해 얻은 gradient다. 이 return은 예측한 상태에서 계산한 보상을 더한 값으로, 로봇이 이미 넘어졌을 확률만큼 보상을 깎고 32 step 이후는 critic의 추정값으로 채운다. [식 1][eq1]

이렇게 나온 수정안은 질문의 종류에 따라 서로 다른 방법으로 검사한다.

| 확인할 질문 | 검사 방법 | 추가 simulator step |
| --- | --- | --- |
| 관절 순서나 모터 방향이 맞는가? | 따로 떼어 둔 transition 512개에서 8-step 예측 오차를 잰다 | 0 |
| 프로그램 12개 중 무엇을 시험할까? | 실제 상태 1,024개에서 출발해 100 step 동안의 return을 상상한다 | 0 |
| 현재 policy를 교체할까? | 20초 episode를 한 번 실행하고, 15점 이상 앞서면 한 번 더 실행한다 | Episode당 최대 1,000 |

Simulator에서 시험하는 프로그램은 라운드마다 최대 세 개다. [§§3.5–3.7][agents]

[걷고 있는 로봇에서 language model이 weight를 바꿔 보는 EDIT](/paper/p/2612.14417/)와 비교하면 검사 순서의 차이가 잘 드러난다. EDIT는 한 HalfCheetah 실험에서 actuator 쪽을 잘못 고친 weight를 먼저 적용했다가 되돌리고, 실험 시작 159초에 센서 입력을 바로잡았다. WorldEdit는 잘못된 관절 순서를 이미 모아 둔 움직임 기록만으로 걸러낼 수 있다.

### Return 30에서 1,297까지

1. **첫 프로그램.** World model은 세 프로그램의 return을 857, 1,041, 1,030으로 예상했지만 simulator에서는 30, 66, 94가 나왔다. WorldEdit는 94를 얻은 프로그램을 채택했다. 허벅지 관절 네 개의 출력을 1.3배로 키우고 출력층에 작은 gradient step을 네 번 적용한 수정이다.
2. **첫 번째 gradient chunk.** Agent 라운드 사이에는 gradient loop가 새 transition 2,048개를 모으면서 world model과 policy를 번갈아 갱신한다. 이 한 묶음을 chunk라고 부른다. 첫 chunk의 return은 107이었다. 현재 값 94보다 15점 이상 높아야 한다는 기준에 못 미쳐 교체하지는 않았지만, loop는 자기 weight에서 학습을 이어 갔다.
3. **허비한 라운드.** 다음 프로그램 12개 중 11개는 실행할 수 없었다. 아직 채택되지 않은 loop의 policy를 바탕으로 작성했기 때문이다. 남은 하나는 76에 그쳤다. 상상한 return과 실제 return의 순위가 잘 맞지 않자 world model을 다시 맞췄다.
4. **두 번째 gradient chunk.** 누적 9,375 step에서 return이 1,182로 뛰었다. 넘어지던 로봇이 이때부터 걷기 시작했다.
5. **조금씩 개선하고 한 번 되돌리기.** Agent의 수정 한 번과 chunk 두 번을 더 채택하면서 1,201, 1,238, 1,297로 올랐다. 목표는 원래 return의 97%다. Loop의 policy가 목표까지 남은 격차의 4분의 1보다 크게 뒤처지면 저장해 둔 weight로 되돌린다. 1,238일 때 허용되는 하락 폭은 약 37점이다(필자의 계산). 29점 뒤진 다섯 번째 chunk는 계속 학습했고, 101점 뒤진 여섯 번째는 되돌렸다.

실행은 목표에 조금 못 미친 채 29,591 step에서 끝났고 language model은 모두 12번 호출했다. 적응 과정에서 쓰지 않은 시작 상태 16개로 평가한 최종 return은 1,296이다. 사족보행 실험 전체로 보면 실행 한 번에 language model을 4–12번 호출했고 노트북에서 3–6분이 걸렸다. [Table 5][t5] · [되돌리기 규칙, §3.9][guard] · [실행할 수 없었던 프로그램과 비용, p. 18][p18]

{% assign run = page.figures[2] %}
{% include paper-figure.html figure=run lang="ko" %}

## 검증 결과

### 예측 오차로 판정해야 하는 때는 언제인가

저자들은 agent와 simulator 시험, gradient loop를 그대로 두고 관절 순서를 예측 오차로 검사하는 단계(interface check)만 뺐다. Agent가 올바른 순서를 제안할 수는 있지만 이제는 return이 올라야 채택된다. 아래 값은 모두 MuJoCo에서 얻은 return이고, 최종값은 seed 세 개의 평균이다. 원래 policy의 return은 Go2가 1,429, 휴머노이드 Unitree G1이 2,060이다. [Table 4][t4] · [Table 6][t6]

| 바뀐 로봇 | 정답 순서·배선만 적용하기 전 → 후 | 검사 있음, 최종 | 검사 없음, 최종 |
| --- | --- | ---: | ---: |
| Go2, 배선 오류 | 20 → 1,430 | 1,430 | 1,422 |
| Go1, gain 절반 | 91 → 31 | 1,290 | 332 |
| G1, 관절 순서 변경, gain 0.7배 | −6 → 107 | 1,234 | 1,255 |
| G1, 배선 오류, gain 0.7배 | 25 → 107 | 1,859 | 1,825 |

두 번째 행이 앞에서 따라간 사례다. 실행 중에는 두 episode로 시험했지만 여기서는 16개 episode로 평가해 숫자가 조금 다르다. 순서를 맞게 고치면 return이 오히려 떨어지므로, return으로 판정하면 올바른 수정이 탈락한다. 검사를 뺀 세 실행은 모두 끝까지 회복하지 못했다. 휴머노이드에서는 순서를 바로잡은 로봇이 조금 더 오래 버틴다. Return이 오르기 때문에 검사가 없어도 12번 중 8번은 simulator 시험에서 올바른 순서나 배선을 채택했다. 관절 순서나 배선이 바뀐 G1의 네 조건을 평균하면 검사를 뺐을 때 최종 return이 원래의 87.5%에서 79.3%로 낮아졌다. 저자들은 20%p 이상 떨어져야 꼭 필요한 요소로 보겠다고 미리 정해 두었는데, 실제 차이는 8.2%p였다. [판정 5, §5][g1check]

그래도 G1에서 검사는 시간을 아꼈다. 10,000 step 시점에는 검사가 있을 때 77%, 없을 때 43%였다. 다만 이 비교는 사전에 계획한 것이 아니다. 특정한 실수를 막는 효과도 있었다. 검사를 뺀 두 실행에서 agent는 관절 측정값의 순서를 반대 방향으로 바꿨다. 그런데도 return이 조금 올라 수정이 채택됐고, 두 실행은 235와 52로 끝났다. 정리하면 return이 잘못된 방향을 가리키는 조건에서는 예측 오차가 꼭 필요하고, 그 밖의 조건에서는 주로 관절 순서를 더 일찍 확정하는 역할을 한다. [pp. 21–23][g1check]

검사는 agent가 써 낸 가설만 판정할 수 있다. 관절 순서나 배선이 바뀐 사족보행 실험에서는 30번 모두 첫 라운드에 정답을 채택했지만, G1에서는 12번 중 9번, 손에서는 12번 중 10번이었다. G1의 한 실행에서는 agent가 매번 순서를 거꾸로 썼다. 검사는 그때마다 걸러냈지만 올바른 순서가 끝내 나오지 않아 return은 54로 끝났다. [사족보행][f7] · [G1][t6] · [손][t7]

### 기존 policy에서 출발하면 무엇을 아끼나

각 칸은 10,000 step과 30,000 step 시점에 원래 return의 몇 %를 얻었는지 차례로 적은 평균이다. “Agent + simulator”는 같은 agent와 수정 연산을 쓰되 world model이 없다. “무작위 프로그램”은 world model을 유지하고 agent 대신 무작위 생성기를 쓴다. 처음부터 학습할 때는 저자들이 작은 규모로 다시 구현한 SuperMimic을 썼다. 학습한 world model을 통해 policy를 최적화하는 방법으로, WorldEdit의 gradient loop도 같은 방식을 따른다.

| 시뮬레이션 과제 | WorldEdit | 10,000 step에서 가장 높은 다른 방법 | 처음부터 학습 | 더 오래 학습 |
| --- | --- | --- | --- | --- |
| Go2 보행 policy, 사족보행 8개 조건, seed 6개 | 72 → 85 | 무작위 프로그램, 51 → 69 | 28 → 89 | — |
| G1 보행 policy, 6개 조건, seed 3개 | 61 → 87 | Agent + simulator, 33 → 35 | 3 → 21 | 100,000 step에서 77 |
| Sharpa Wave 회전 policy, 7개 조건, seed 3개 | 62 → 79 | Agent + simulator, 49 → 62 | 28 → 57 | 150,000 step에서 90 |

세 로봇 모두 초반에는 WorldEdit가 앞선다. 하지만 오른쪽 두 열까지 보면 해석이 달라진다. 사족보행 과제는 같은 예산 안에서 처음부터 배울 수 있고, 손에서도 다섯 배 많은 step을 쓰면 처음부터 학습한 policy가 WorldEdit를 넘어선다. 기존 policy를 옮겨 쓰면 새 로봇에서 학습하는 시간을 줄일 수 있다는 것이 이 표에서 확인되는 이득이다. G1 결과를 볼 때는 한 가지를 감안해야 한다. 저자들은 개발 단계에서 gain을 절반으로 낮춘 조건에 실패하자 0.7배로 완화한 뒤 본 실험을 진행했다. [Table 11][rep] · [Table 6][t6] · [Table 7][t7] · [G1 조건 설정, p. 19][g1setup]

동역학만 바뀐 조건에서는 agent의 역할도 작아진다. 20 kg 짐을 실은 로봇과 한쪽 다리가 약한 로봇에서 무작위 프로그램은 1,360과 1,382로 끝나 WorldEdit의 1,303과 1,320보다 높았다. 로그에 단서가 있다. 동역학만 바뀐 조건에서 agent가 요청한 gradient step 220개 가운데 213개는 출력층만 건드렸다. 무작위 생성기는 대부분 hidden layer를 골랐다. Gain이 절반인 조건에서는 처음 seed 세 개에서 WorldEdit가 1,164 대 659로 앞섰지만, 새 seed 세 개에서는 차이가 거의 없었다. [§4.3][t4] · [Table 12][rep]

### 다섯 손가락 손에서도 통한 것과 막힌 것

Sharpa Wave 손은 손바닥을 아래로 향한 채 받침대 위의 0.1 kg 원기둥을 수직축 둘레로 돌린다. Policy는 simulator에서 숫자 59개를 읽는다. 관절 각도와 속도, 물체의 방향과 속도, 중심에서 벗어난 거리 등이 들어가며 카메라와 촉각은 쓰지 않는다. 원래 policy는 20초 동안 원기둥을 3.8바퀴 돌리고 1,245를 얻는다. 가만히 쥐고만 있으면 약 500이다. [실험 구성, §6][hand] · [부록 K.1][handapp]

{% assign hand = page.figures[3] %}
{% include paper-figure.html figure=hand lang="ko" %}

관절 순서나 배선만 바꾼 여섯 실행은 모두 9,600 step 안에 1,245로 돌아왔다. Gain까지 낮춘 조건을 합치면 관절 순서나 배선이 바뀐 실행은 모두 12번이다. 그중 두 번은 agent가 사양서에 적힌 순서를 처음에 거꾸로 적용했다. 이때 예측 오차는 5.9–7.1로, 아무것도 바꾸지 않았을 때의 4.2–4.4보다 커서 검사에서 탈락했다. 다음 라운드에 바로잡은 순서는 오차 1.0으로 채택됐다. 물체를 1 kg으로 바꾸면 90%, gain을 0.4배로 낮추면 99%까지 회복했다. 다만 두 조건 모두 agent 없이 gradient loop만 돌린 쪽이 더 높았다. 네모난 블록에서는 가장 좋은 방법의 평균도 512로, 가만히 쥐고 있는 손과 비슷했다. [판정 1–2][t7] · [판정 5][p25] · [Table 14][t14]

관절 순서나 배선이 바뀐 데다 gain까지 낮추면 약점이 드러난다. 모든 실행에서 올바른 순서나 배선을 찾았지만 여섯 번 중 네 번은 571에 머물렀다. 순서만 바로잡고 더 적응하지 않았을 때의 점수와 정확히 같다. 이 네 실행에서 world model은 새 policy의 return을 700–1,250으로 예상했지만 시뮬레이션 속 손에서는 240–490이 나왔다. Simulator 시험은 나빠진 policy를 걸러냈지만, 어느 쪽으로 고쳐야 나아지는지는 알려 주지 못했다. [§6, 판정 1][hand]

### Seed 세 개가 가리킨 원인은 틀렸다

사족보행에서도 비슷하게 막힌 조건이 있다. 배선이 잘못되고 gain도 절반인 Go2에서 WorldEdit는 배선을 바로잡은 뒤 그대로 서 있기만 했다. 최종 return은 378로, 처음부터 학습한 policy의 1,123에 크게 못 미쳤다. Ablation 표에는 그럴듯한 원인이 보였다. 상상한 return으로 순위를 매기는 단계를 빼자 세 번 모두 걸었다. 저자들은 실험을 더 하기 전에 어떤 결과가 나와야 이 설명을 인정할지 적어 두고 새 seed 다섯 개로 다시 시험했다. 순위를 매기면 다섯 번 중 한 번 걸었고, 매기지 않으면 한 번도 걷지 못했다. 모두 합쳐 seed 11개 중 WorldEdit가 걸은 것은 한 번이며 실패 원인은 아직 밝혀지지 않았다. [§4.3, p. 16][seeds] · [부록 I][rep]

## 추가 분석

확인하려는 주장마다 알맞은 검사를 따로 두는 설계를 참고할 만하다. Policy를 새 손이나 다리로 옮길 때 관절 순서와 모터 방향은 몇 초 동안 기록한 움직임으로 먼저 검사하고, 과제 점수는 그다음에 해석할 수 있다. [§8][judge]

**한계(저자).** 수정 언어로 다룰 수 있는 interface 변화는 관절 순서가 바뀌거나 모터 방향이 뒤집힌 경우다. 센서 값의 scale이 다르거나 관절 하나가 없으면 새 연산이 필요하고, world model의 입출력도 정확히 대응시킬 수 없다. [p. 29][lim]

**한계(필자의 판단).** 손의 policy는 물체의 자세와 속도를 simulator에서 직접 받는다. 지연과 오차가 있는 카메라 추정값을 써도 같은 검사가 통하는지는 이 결과로 알 수 없다. 논문은 코드와 prompt, 로그를 함께 제공한다고 쓰지만 2026년 12월 15일 현재 PDF와 arXiv 페이지에는 링크가 없다. [부록 K.1][handapp] · [p. 3][code]

**확인 제안.** 두 문제가 겹친 조건에서 첫 world model은 엉뚱한 관절에 연결된 policy의 기록으로 학습한다. 저자들도 이를 실패의 일부 원인일 수 있다고 보았지만 시험하지는 않았다. 배선이 잘못되고 gain이 절반인 Go2에서 배선을 바로잡은 직후 20초 기록을 한 번 더 모으되, 그 비용을 30,000 step 안에 포함한다. 새 seed를 열 개 이상 써서 추가 기록이 있을 때와 없을 때 걷는 횟수를 비교하면 이 기록이 실패에 얼마나 영향을 주는지 볼 수 있다. [가능한 원인, p. 18][p18]

[eq1]: https://arxiv.org/pdf/2612.21440v1#page=4
[f7]: https://arxiv.org/pdf/2612.21440v1#page=11
[appA]: https://arxiv.org/pdf/2612.21440v1#page=31
[t5]: https://arxiv.org/pdf/2612.21440v1#page=17
[mixed]: https://arxiv.org/pdf/2612.21440v1#page=17
[f4]: https://arxiv.org/pdf/2612.21440v1#page=6
[edits]: https://arxiv.org/pdf/2612.21440v1#page=5
[probe]: https://arxiv.org/pdf/2612.21440v1#page=6
[iface]: https://arxiv.org/pdf/2612.21440v1#page=7
[agents]: https://arxiv.org/pdf/2612.21440v1#page=8
[diag]: https://arxiv.org/pdf/2612.21440v1#page=46
[guard]: https://arxiv.org/pdf/2612.21440v1#page=9
[p18]: https://arxiv.org/pdf/2612.21440v1#page=18
[t4]: https://arxiv.org/pdf/2612.21440v1#page=15
[seeds]: https://arxiv.org/pdf/2612.21440v1#page=16
[t6]: https://arxiv.org/pdf/2612.21440v1#page=20
[g1setup]: https://arxiv.org/pdf/2612.21440v1#page=19
[g1check]: https://arxiv.org/pdf/2612.21440v1#page=21
[rep]: https://arxiv.org/pdf/2612.21440v1#page=39
[hand]: https://arxiv.org/pdf/2612.21440v1#page=23
[t7]: https://arxiv.org/pdf/2612.21440v1#page=24
[p25]: https://arxiv.org/pdf/2612.21440v1#page=25
[handapp]: https://arxiv.org/pdf/2612.21440v1#page=43
[t14]: https://arxiv.org/pdf/2612.21440v1#page=48
[judge]: https://arxiv.org/pdf/2612.21440v1#page=26
[lim]: https://arxiv.org/pdf/2612.21440v1#page=29
[code]: https://arxiv.org/pdf/2612.21440v1#page=3

### 관련 논문

- [WISP가 로봇 시행 결과를 바탕으로 신경망 정책을 작성하는 과정](/paper/p/2612.29333/)
- [OPAL이 코딩 에이전트와 학습률 탐색을 비교한 조건](/paper/p/2612.22083/)
