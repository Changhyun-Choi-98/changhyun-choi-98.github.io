---
layout: paper-brief
nav_exclude: true
section: paper
title: "PEAR-Go: Learning to Use Robots Efficiently"
description: "PEAR-Go starts robot RL mid-task and discounts excess reasoning. On LIBERO, success rose from 73.4% to 76.5% while generation fell from 58.8k to 13.0k tokens."
paper_id: arxiv:2612.29072
permalink: /paper/p/2612.29072/
comment_id: paper-2612.29072
date: 2026-12-19
published_on: 2026-12-17
language: en
comments: true
authors: ["Zigeng Chen", "Zhenxiong Tan", "Ruonan Yu", "Xinchao Wang"]
affiliations: ["National University of Singapore"]
venue: "arXiv preprint"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.29072v1"
aliases: ["PEAR-Go", "Atomic-Task Training", "Thinking Allowance Reward", "Action-aware Context Dropping", "RoboLab-120"]
resource_links:
  - label: "Project"
    url: "https://czg1225.github.io/PEAR-Go-Project-Page/"
  - label: "Code"
    url: "https://github.com/czg1225/PEAR-Go"
  - label: "Weights"
    url: "https://huggingface.co/Zigeng/PEAR-Go-27B-LIBERO"
  - label: "Reset states"
    url: "https://huggingface.co/datasets/Zigeng/LIBERO-Atomic"
summary: "A robot that rarely grasps a can can still practice placing it. Restoring intermediate states and rewarding concise successes raised LIBERO success by 3.1 points with 78% fewer generated tokens."
summary_ko: "수프 통을 잘 집지 못하는 로봇도 이미 통을 쥔 상태에서 놓기를 연습할 수 있다. 중간 상태에서 RL을 시작하고 성공한 시도의 과도한 추론을 줄여 LIBERO 성공률을 3.1%p 높이면서 생성 token을 78% 줄였다."
paper_format: method
paper_tags: ["domain.robotics", "domain.physical-ai", "topic.agentic-robotics", "topic.robot-learning", "topic.robot-manipulation", "contribution.method", "artifact.training-recipe", "artifact.policy", "system.rua", "family.vlm", "modality.language", "goal.compute-efficiency", "goal.sample-efficiency", "goal.inference-acceleration", "release.open-code", "release.open-weights", "release.training-code", "release.evaluation-code", "release.open-data"]
featured_tags: ["system.rua", "learning.online-rl", "goal.compute-efficiency", "bench.libero"]
conditions:
  - label: "LIBERO demonstration states for atomic resets"
    source: "Appendix C.1, Tables 7–8"
    tags: ["evalenv.simulation", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "task.grasping", "task.pick-and-place", "datasource.human-demonstrations", "datasource.simulation-data", "dataunit.trajectory", "annotation.language-instruction", "annotation.success-label", "resourcerole.training-source"]
  - label: "Qwen3.8-27B · three-stage training"
    source: "Sections 3.1–3.2, Appendix A, Table 5"
    tags: ["methodrole.proposed-method", "lineage.vlm", "trainstage.post-training", "learning.online-rl", "adapt.full-fine-tuning", "evalenv.simulation", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "task.grasping", "task.pick-and-place", "traincoverage.multi-task-training", "collectionmethod.policy-rollouts", "metric.training-time", "scenario.short-horizon", "scenario.long-horizon"]
    base_model: modelname.qwen
    sensors:
      - ["modality.rgb", "cameraview.external-camera", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "TAR and truncation budget versus binary training"
    source: "Fig. 4, Table 4"
    tags: ["methodrole.ablation", "probe.controlled-ablation", "evalenv.simulation", "bench.libero", "metric.training-time", "metric.success-rate"]
  - label: "LIBERO · released PEAR and base controls"
    source: "Table 2, Appendix B"
    tags: ["evalenv.simulation", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "task.grasping", "task.pick-and-place", "metric.success-rate", "protocol.closed-loop-rollout", "evalcoverage.multi-task-evaluation", "methodrole.baseline", "modelname.qwen", "metric.latency"]
    sensors:
      - ["modality.rgb", "cameraview.external-camera", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "PEAR-Go · full history and ACD"
    source: "Tables 2–3, Fig. 8"
    tags: ["evalenv.simulation", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "task.grasping", "task.pick-and-place", "metric.success-rate", "protocol.closed-loop-rollout", "evalcoverage.multi-task-evaluation", "methodrole.proposed-method", "metric.latency", "scenario.multi-stage", "execution.closed-loop", "action.cartesian-delta", "action.gripper-command"]
    sensors:
      - ["modality.rgb", "cameraview.external-camera", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "LIBERO-PRO and LIBERO-Plus · task and visual shifts"
    source: "Table 2, Appendix D.2"
    tags: ["metric.success-rate", "protocol.closed-loop-rollout", "evalcoverage.multi-task-evaluation", "methodrole.proposed-method", "evalenv.simulation", "sim.mujoco", "bench.libero-pro", "probe.input-perturbation", "robust.visual-shift", "robust.object-perturbation"]
  - label: "PEAR recipe with the B200 budget"
    source: "Fig. 6, Sections 4.2 and A.4"
    tags: ["evalenv.simulation", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "task.grasping", "task.pick-and-place", "metric.success-rate", "protocol.closed-loop-rollout", "evalcoverage.multi-task-evaluation", "methodrole.baseline", "modelname.qwen", "ablation.compute-matched", "metric.training-time"]
  - label: "RoboLab-120 · transfer without training"
    source: "Fig. 7, Table 3, Appendix B.2"
    tags: ["metric.success-rate", "protocol.closed-loop-rollout", "evalcoverage.multi-task-evaluation", "methodrole.proposed-method", "evalenv.simulation", "sim.isaac-sim", "exposure.zero-shot", "unseen.unseen-object", "unseen.unseen-scene", "eef.parallel-gripper", "eefmodel.robotiq-2f-85", "metric.latency"]
    sensors:
      - ["modality.rgb", "cameraview.external-camera", "origin.simulated", "use.policy-input", "stage.inference-only"]
      - ["modality.rgb", "cameraview.wrist-camera", "site.wrist", "origin.simulated", "use.policy-input", "stage.inference-only"]
figures:
  - image: "/paper/p/2612.29072/images/atomic.png"
    alt:
      en: "Soup can and basket with two grasp starts and three placement starts"
      ko: "수프 통을 집는 두 시작점과 바구니에 놓는 세 시작점"
    caption:
      en: "Follow the can across the top and bottom rows. Starting with a can already in the fingers lets the policy practice carrying it even when its own grasp usually fails."
      ko: "위쪽은 집기, 아래쪽은 놓기다. 손가락 사이에 통이 있는 상태부터 시작하면 스스로 집기에 자주 실패하는 policy도 운반을 연습할 수 있다."
    locator: "Fig. 1 · PDF p. 1"
    source: "https://arxiv.org/pdf/2612.29072v1#page=1"
  - image: "/paper/p/2612.29072/images/allowance.png"
    alt:
      en: "Four illustrative turns with shaded excess reasoning and a reward curve"
      ko: "네 turn의 초과 추론량과 이에 따른 보상 곡선"
    caption:
      en: "Only the colored overrun counts. The authors use real frames and actions but illustrative token lengths and rewards."
      ko: "색칠한 초과분만 합산한다. 화면과 동작은 실제 예시이고 token 길이와 보상은 원리 설명용이다."
    locator: "Fig. 3 · PDF p. 3"
    source: "https://arxiv.org/pdf/2612.29072v1#page=3"
  - image: "/paper/p/2612.29072/images/context.png"
    alt:
      en: "Gripper events and retained history during two successive pick-and-place operations"
      ko: "두 물체를 차례로 옮길 때 gripper 동작과 남는 문맥"
    caption:
      en: "The first turn and the latest gripper event remain visible. In this episode, the last input falls from 27.9k to 12.8k tokens."
      ko: "첫 turn과 마지막 gripper 전환은 남는다. 이 사례의 마지막 입력은 27.9k에서 12.8k tokens로 줄었다."
    locator: "Fig. 5 · PDF p. 5"
    source: "https://arxiv.org/pdf/2612.29072v1#page=5"
---

## At a Glance

- **Problem.** In the first update of a replicated robot-use agent, 88% of rollout groups offered no reward contrast. A grasp that came within centimeters of the basket earned the same zero as an empty reach.
- **Contribution.** PEAR-Go uses intermediate simulator states to teach the difficult parts separately, then trains the agent to connect them under the original task instruction.
- **Novelty.** The agent earns a smaller positive reward for a success that exceeds a thinking allowance. At inference, changes in gripper width mark where old images and reasoning can be dropped.
- **Evidence.** With full history on 2,000 LIBERO episodes, success increased from 73.4% to 76.5% and generated tokens fell from 58.8k to 13.0k per episode relative to PEAR.
- **Limitation.** The simulator waits for the model. Even the estimated 6.3 seconds of generation per LIBERO action leaves a substantial delay for a moving scene.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="en" %}

## Mechanism

### How does a robot learn to place a can it rarely picks up?

Imagine training on the instruction to put a can of soup in a basket. One attempt closes on empty air. Another lifts the correct can, carries it over the rim and drops it outside. A terminal success check gives both attempts zero. When that happens to all eight attempts from the same start, a group-relative policy update has no preference to learn from. The agent can spend most of its budget practicing the reach and scarcely experience the release.

The authors quantified this bottleneck by rerunning the early training of [PEAR](/paper/p/2611.18562/). At the first step, 8,536 sampled rollouts supplied the 1,024 usable rollouts for one update. In the Object suite, 94% of the tokens came before the first lift. Even among discarded groups, 73% contained a mix of attempts that lifted something and attempts that did not. A useful distinction was present in the scene and absent from the reward. [Section 2, p. 3](https://arxiv.org/pdf/2612.29072v1#page=3)

For intuition, suppose eight independent attempts each succeed with probability p. The chance of seeing both outcomes is `1 − p⁸ − (1 − p)⁸`. Raising p from 0.02 to 0.10 increases that chance from about 15% to 57%. The same expression also explains why a trivial exercise is a poor source of comparisons. Once every attempt succeeds, the contrast disappears again.

### Turn a demonstration into several starting lines

The authors reconstruct 50 human demonstrations for each of 40 LIBERO tasks. For a pick-and-place trajectory, they locate the last sustained hold before the placement condition becomes true and stays true. This avoids treating every tentative squeeze as a successful pickup. A grasp exercise can begin before the reach or halfway through it. A placement exercise can begin just after closing, at the first 5 cm lift, or halfway through the carry that follows. The new instruction identifies what the gripper already holds. The agent gets the restored scene without the earlier conversation. [Appendix C.1](https://arxiv.org/pdf/2612.29072v1#page=16)

A saved state can drift after restoration. The authors let each candidate settle for ten control steps, check which subtask is next, then verify that the remaining move is possible by replay or a short script. The two checks remove 100 and 149 candidates respectively from 10,741. Adding the 2,000 original starts to the remaining 10,492 gives 12,492 starts. The human actions help validate those resets. The model receives its learning signal from actions it samples itself.

**The first close ends the grasp attempt.** In a separate simulator copy the checker replays the actions, waits ten steps and raises the hand 5 cm at fixed gripper width. The named object must rise at least 2 cm with the hand. Lifting a different can fails. For an intermediate release, the object must stay on its target when the hand rises, leaving the gripper free for the next pickup. A final placement uses LIBERO’s own success predicate. Undoing an earlier placement can also invalidate progress. The model never observes the test lift. [Table 9 and the check procedure](https://arxiv.org/pdf/2612.29072v1#page=17)

The short exercises allow up to ten turns. The second stage restores complete instructions and initial states for Spatial, Object and Goal. The third adds Long. Each stage inherits the preceding weights and starts a new optimizer. The first useful-rollout fraction rises from 12% under the full-task recipe to 40% on the atomic tasks. At the transition back to whole tasks, training success starts at 32.5% and reaches 63.9% within fifteen steps. These are training statistics across changing task distributions. [Figure 2](https://arxiv.org/pdf/2612.29072v1#page=2)

### What happens during one turn?

On LIBERO, the Qwen3.8-27B policy sees a fixed view and a wrist view at 512 × 512 each, the instruction and a text state. It returns a JSON action after reasoning. The seven changes describe three translations in centimeters, roll, pitch and yaw in radians, and gripper width. For the gripper, the sign selects fully open, fully closed or unchanged. In the authors’ basket example, the wrist camera places the opening near the image center. The agent asks for a 0.5 cm shift in y and a 10 cm descent while maintaining the grasp. [Appendix A.1](https://arxiv.org/pdf/2612.29072v1#page=13)

A feedback controller moves toward the target until rest, blockage or a cap of 100 control steps. The model sees the next observation once motion settles. That separation matters when reading the timing results. The simulator can run a 20 Hz controller while the reasoning model issues a new target only every few seconds. Invalid JSON ends the attempt, and a truncated attempt earns zero.

### Discount only the excess reasoning

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="en" %}

The Thinking Allowance Reward (TAR) gives the first turn 3,500 thinking tokens and subsequent turns 1,000 each, rounded from successful base-model medians. Add up only positive overruns to get E. A successful rollout earns `1 / (1 + E/s)`. The scale s is 8,000 for atomic tasks and 16,000 for full tasks. In the figure, the last three overruns sum to 6,700. At the atomic scale this gives about 0.54. An extra 400-token observation-and-correction turn adds zero excess, although it still consumes compute and episode budget. [Equation 2](https://arxiv.org/pdf/2612.29072v1#page=5)

Group Relative Policy Optimization (GRPO) first filters groups by binary outcomes. Eight successes with different lengths still get discarded. Within a mixed group, the discounted rewards are centered and divided by their standard deviation plus a small stabilizer. A successful attempt with a negative advantage has it reset to zero. With two or more successes, the shorter solution can receive stronger reinforcement while a slower valid solution avoids a negative update.

Each batch contains 128 retained groups. One AdamW step updates all model parameters, including the vision encoder, at a learning rate of 10⁻⁶. The token loss weights score-centered log probabilities by the rollout advantage and averages across generated tokens. The recipe omits a KL penalty, entropy bonus and probability-ratio clipping. These details matter when reproducing the authors’ use of GRPO. [Appendices A.2–A.4](https://arxiv.org/pdf/2612.29072v1#page=14)

### Keep the plan and the last change of grasp

{% assign artwork = page.figures[2] %}
{% include paper-figure.html figure=artwork lang="en" %}

Consider moving soup and sauce into the same basket. During the second carry, the initial plan still tells the agent there are two objects. The latest gripper close records how it acquired the sauce. Action-aware Context Dropping (ACD) retains the first turn, the latest turn that changed gripper width by at least 1 cm and every subsequent turn. Older intervening turns retain robot states and actions while losing camera frames and reasoning. The instruction stays visible. The 256k episode limit still counts the full history. This inference rule requires no auxiliary model. [Appendix C.4](https://arxiv.org/pdf/2612.29072v1#page=18)

## Evidence

### Separate the trained policy from the history rule

The headline generation saving was measured with both agents reading their full histories. Each number below includes failures. The generated-token column counts model outputs per episode, including actions. Context length measures the input to one turn, including images. The units differ even though both are expressed in tokens.

| Simulation and evaluation unit | Success, PEAR → PEAR-Go | Generated per episode | Context per turn |
| --- | --- | --- | --- |
| MuJoCo · LIBERO · 40 × 50 starts | 73.4 → 76.5% | 58.8k → 13.0k | 44.9k → 18.5k |
| MuJoCo · LIBERO-PRO · 8,000 episodes | 61.8 → 63.3% | 72.0k → 14.4k | 51.9k → 19.9k |
| MuJoCo · LIBERO-Plus · 10,030 variants | 60.7 → 64.8% | 77.6k → 14.2k | 53.0k → 19.7k |
| Isaac Sim · RoboLab-120 · 120 × 10 episodes | 20.4 → 26.8% | 195.8k → 38.6k | 106.0k → 72.1k |

[Table 2](https://arxiv.org/pdf/2612.29072v1#page=6) · [Figure 7](https://arxiv.org/pdf/2612.29072v1#page=7) · [Exact RoboLab counts in the authors’ results](https://github.com/czg1225/PEAR-Go#results)

LIBERO’s 3.1-point mean improvement hides a substantial tradeoff. Goal rises from 57.4% to 75.8%, while Spatial drops from 85.6% to 80.0% and Long from 53.4% to 52.0%. RoboLab tests transfer to a simulated Franka with a Robotiq 2F-85, shoulder and wrist cameras and unfamiliar scenes. Both agents learned on LIBERO. Roughly 75% of PEAR episodes hit the token limit on RoboLab, versus 2% for PEAR-Go. Most of the remaining PEAR-Go failures instead reach the benchmark time limit.

Hold the trained PEAR-Go checkpoint fixed and turn on ACD. LIBERO input shrinks from 18.5k to 10.8k per turn, with success moving from 76.5% to 76.2%. On RoboLab input falls from 72.1k to 22.3k, but generation rises from 38.6k to 50.7k and success falls to 24.9%. A shorter input can make the model generate more output. On LIBERO-PRO the same switch brings success down to 60.9%, below full-history PEAR. [Table 3](https://arxiv.org/pdf/2612.29072v1#page=8)

### How much compute did the comparison hold fixed?

The original PEAR run used about 33,000 H100 GPU-hours and PEAR-Go used about 3,000 B200 GPU-hours. Those totals mix accelerators. A separate rerun on sixteen B200s for roughly the same wall time gives 18.0% for the PEAR recipe and 76.5% for PEAR-Go on LIBERO. The rerun caps PEAR’s second stage at 160k instead of 256k to fit memory. Its curve is still rising. This measures progress within that budget. The released PEAR checkpoint remains the 73.4% comparator. [Section 4.2](https://arxiv.org/pdf/2612.29072v1#page=7)

Even the early reward ablation changes two settings. At step 32 the mean rollout drops from 43.2k to 14.7k tokens and smoothed success moves from 22% to 23%. The TAR run also reduces truncation from 160k to 32k. The comparison supports the combined recipe and leaves the isolated contribution of each change open. [Figure 4](https://arxiv.org/pdf/2612.29072v1#page=4)

Estimated generation time per action falls from 37.6 to 6.3 seconds on LIBERO and from 54.6 to 4.8 seconds on RoboLab. The authors multiply token counts by 11.3 ms per token, calibrated on 588 turns on one B200. Prompt processing and physical motion are outside that estimate. Simulation pauses during reasoning. [Figure 8](https://arxiv.org/pdf/2612.29072v1#page=8) · [Appendix B.3](https://arxiv.org/pdf/2612.29072v1#page=16)

## Further Analysis

The most transferable idea is the hidden lift test. A training system can ask a counterfactual question about a grasp without making the deployed robot perform a disruptive probe.

**Limitation (authors).** A base policy that never succeeds even on the shortened exercises still produces no useful groups. Real-time operation also remains open. [Section 6](https://arxiv.org/pdf/2612.29072v1#page=9)

**Proposed check.** Hold the reset pool and truncation length fixed, then compare binary reward and TAR on identical starts. Record correct releases, missed grasps and elapsed time separately to see where shorter reasoning actually helps.

### Related Papers

- [CaPtain](/paper/p/2610.40799/) assigns credit to an observation request even when the robot does not move. Compare this with changing the start state of an entire attempt.
- [Fast-RUA](/paper/p/2612.06021/) moves measurement into callable tools. Compare the work required before its next call with PEAR-Go’s seven-value response.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 기존 robot-use agent의 학습을 재현했을 때 첫 update에서 rollout 그룹의 88%는 시도 간 보상 차이가 없었다. 수프 통을 바구니 바로 옆에 떨어뜨려도, 허공을 집어도 보상은 0이었다.
- **기여.** PEAR-Go는 시뮬레이터에서 시범 도중의 상태를 복원해 어려운 동작을 따로 연습시킨 뒤, 원래 지시를 주고 처음부터 끝까지 이어서 수행하도록 학습한다.
- **Novelty.** 성공한 시도에는 추론량이 허용치를 넘은 만큼 양의 보상을 깎는다. Inference에서는 gripper 폭이 바뀐 시점을 기준으로 오래된 영상과 추론 기록을 덜어낸다.
- **검증.** 전체 이력을 입력한 LIBERO 2,000회에서 PEAR 대비 success rate가 73.4%에서 76.5%로 높아졌다. 한 episode에서 생성한 token은 58.8k에서 13.0k로 줄었다.
- **한계.** 시뮬레이터는 모델이 답할 때까지 기다려 준다. 개선 후에도 LIBERO에서 한 action을 생성하는 데만 추정 6.3초가 걸려 움직이는 환경에 그대로 적용하기 어렵다.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="ko" %}

## 작동 원리

### 통을 좀처럼 집지 못하는 로봇은 언제 놓기를 연습할까?

수프 통을 바구니에 넣으라는 지시를 받았다고 하자. 첫 번째 시도에서는 손가락을 오므렸는데 그 사이에 아무것도 없다. 두 번째에는 정확한 통을 들어 바구니 테두리 위까지 옮겼지만 손을 조금 일찍 벌려 바깥에 떨어뜨렸다. 마지막에 통이 안에 있는지만 검사하면 두 시도 모두 0점이다. 같은 상태에서 출발한 여덟 시도가 전부 이렇다면 그룹 안에서 상대적으로 좋은 행동을 찾아 강화할 근거가 없다. 심지어 손을 뻗는 데 학습 예산을 거의 다 쓰면 어디서 통을 놓아야 하는지 경험할 기회조차 드물다.

저자들은 [PEAR의 학습 초반](/paper/p/2611.18562/)을 재현해 이 문제가 어느 정도인지 측정했다. 첫 update에 쓸 수 있는 rollout 1,024개를 얻는 데 총 8,536개를 뽑았다. Object 과제군에서는 처음 무언가를 들어 올리기 전에 전체 token의 94%를 썼다. 버린 그룹의 73%에서는 물체를 든 시도와 들지 못한 시도가 섞여 있었다. 화면에는 학습에 쓸 만한 차이가 이미 나타났는데 과제 마지막에 주는 보상으로는 이 차이를 읽을 수 없었다. [§2, 3쪽](https://arxiv.org/pdf/2612.29072v1#page=3)

원리를 보려고 각 시도가 독립이고 성공 확률이 p라고 가정해 보자. 여덟 번 중 성공과 실패가 모두 나올 확률은 `1 − p⁸ − (1 − p)⁸`이다. p가 0.02에서 0.10으로만 올라가도 비교 가능한 그룹을 얻을 확률은 약 15%에서 57%로 뛴다. 반대로 연습을 너무 쉽게 만들어도 학습이 어려워진다. 여덟 번 다 성공하는 순간 비교할 실패가 다시 사라지기 때문이다.

### 시범 한 편에서 연습 시작점을 여러 개 찾는다

저자들은 LIBERO의 40개 과제에서 사람이 남긴 시범을 과제당 50개씩 복원했다. 물체를 집어 옮기는 궤적이라면 목표 위치에 놓였다는 조건이 참이 되고 이후에도 유지되는 시점을 찾는다. 그 직전에 물체를 안정적으로 쥐고 있던 마지막 구간을 거슬러 찾으면 도중에 잠깐 집었다 놓은 동작을 걸러낼 수 있다. 집기 연습은 손을 뻗기 전이나 접근 도중부터 시작한다. 놓기 연습은 손을 닫은 직후, 처음 5 cm 들어 올린 순간, 이후 운반 구간의 중간 지점에서 시작할 수 있다. 새 지시문에는 지금 무엇을 쥐고 있는지 알려 준다. 에이전트는 복원한 장면을 처음 보는 상태에서 이전 대화 없이 행동한다. [부록 C.1](https://arxiv.org/pdf/2612.29072v1#page=16)

저장한 상태를 다시 불러오면 손가락 사이에서 통이 미끄러질 수도 있다. 후보마다 먼저 제어 10 step을 기다려 장면을 안정시킨 다음 예상한 세부 과제가 다음 순서로 남아 있는지 확인한다. 이어서 원래 동작을 재생하거나 짧은 스크립트를 실행해 그 지점에서 나머지 동작을 실제로 마칠 수 있는지 검사한다. 후보 10,741개 중 두 검사에서 각각 100개와 149개가 탈락했다. 통과한 10,492개에 과제의 원래 시작점 2,000개를 더해 총 12,492개를 얻었다. 이때 사람의 동작은 시작점을 검증하는 데 쓰이고, policy는 직접 뽑아 실행한 행동의 결과로 학습한다.

**집기 시도는 처음 손을 닫을 때 끝난다.** 별도로 복제한 시뮬레이터에서 검사기가 동작을 재생하고 10 step을 기다린 뒤 gripper 폭을 유지한 채 손을 5 cm 들어 올린다. 지시한 물체가 손을 따라 적어도 2 cm 올라와야 한다. 다른 통을 들었다면 실패다. 여러 물체 중 하나를 내려놓는 중간 단계라면 손을 들어도 물체는 목표 지점에 남아 있어야 하고 다음 물체를 잡을 수 있게 손도 비어야 한다. 마지막 놓기는 LIBERO 자체의 성공 조건으로 판정한다. 앞에서 잘 놓았던 물체를 다시 흐트러뜨려도 진행을 인정받지 못할 수 있다. 모델이 보는 장면에는 검사기의 시험 동작이 들어가지 않는다. [표 9와 판정 절차](https://arxiv.org/pdf/2612.29072v1#page=17)

첫 단계에서는 짧게 나눈 과제 하나에 최대 10 turn을 준다. 두 번째 단계에서 Spatial, Object, Goal의 원래 시작점과 전체 지시문으로 돌아가고 세 번째에 Long을 추가한다. 단계가 바뀔 때마다 직전의 가중치를 이어받고 optimizer는 새로 시작한다. 첫 update에서 실제로 쓸 수 있던 rollout 비율은 전체 과제부터 학습할 때 12%, 나눈 과제부터 학습할 때 40%였다. 전체 과제로 돌아온 직후 학습 중 success rate는 32.5%에서 출발해 15 step 만에 63.9%에 도달했다. 두 수치는 단계마다 과제 분포가 달라지는 학습 과정의 통계다. [그림 2](https://arxiv.org/pdf/2612.29072v1#page=2)

### 한 번 답한 뒤 언제 장면을 다시 보는가?

LIBERO에서 Qwen3.8-27B policy는 고정 카메라와 손목 카메라 영상 각 512 × 512, 지시문, 텍스트로 표현한 로봇 상태를 받는다. 추론을 마치면 일곱 값을 담은 JSON action을 돌려준다. 위치 변화량 세 개는 cm, roll·pitch·yaw 변화량은 radian, 마지막은 gripper 폭 제어에 쓴다. 마지막 값의 부호에 따라 완전히 열거나 닫고, 0이면 그대로 유지한다. 논문의 바구니 사례에서 손목 영상 중앙 부근에 바구니 입구가 보인다. 모델은 통을 쥔 채 y 방향으로 0.5 cm 옮기고 아래로 10 cm 내려가라고 지시한다. [부록 A.1](https://arxiv.org/pdf/2612.29072v1#page=13)

Feedback controller는 주어진 목표를 향해 움직이다가 정지하거나, 막히거나, 제어 100 step에 이르면 멈춘다. 동작이 안정된 뒤에야 모델이 다음 관측을 받는다. 따라서 시뮬레이터의 controller가 20 Hz로 동작해도 추론 모델이 새 목표를 주는 간격은 수 초가 될 수 있다. JSON 형식이 잘못되면 시도가 끝나고 길이 한도에서 잘린 시도에도 보상 0을 준다.

### 추론에 쓴 token 중 초과분만 보상에 반영한다

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="ko" %}

Thinking Allowance Reward(TAR)는 첫 turn에 추론용 token 3,500개, 이후에는 turn마다 1,000개를 허용한다. 기본 모델이 성공했을 때의 중앙값을 반올림해 정한 값이다. 각 turn에서 한도를 넘은 양만 더한 값을 E라고 놓으면 성공한 rollout이 받는 보상은 `1 / (1 + E/s)`다. 짧게 나눈 과제에는 s를 8,000, 전체 과제에는 16,000으로 둔다. 그림에서 마지막 세 turn의 초과분을 더하면 6,700이다. 짧은 과제라면 약 0.54점을 받는다. 중간에 400 token을 써서 다시 보고 보정하는 turn을 한 번 넣어도 초과분은 늘지 않는다. 물론 연산량과 episode 예산은 그만큼 쓴다. [식 2](https://arxiv.org/pdf/2612.29072v1#page=5)

Group Relative Policy Optimization(GRPO)은 먼저 성공과 실패만으로 그룹을 거른다. 여덟 번 모두 성공했다면 답변 길이가 달라도 버린다. 성공과 실패가 섞인 그룹에서는 할인한 보상에서 그룹 평균을 빼고 표준편차에 작은 안정화 상수를 더한 값으로 나눠 advantage를 구한다. 성공했는데 advantage가 음수라면 0으로 올린다. 성공이 둘 이상이면 짧게 해결한 시도를 더 강하게 강화하되 오래 걸린 유효한 해법도 학습 과정에서 억누르지 않게 된다.

이렇게 고른 128개 그룹이 한 batch다. 생성한 각 token의 log probability에 score centering을 적용하고 해당 rollout의 advantage를 곱한 뒤 전체 생성 token에 걸쳐 평균한 값에 음수를 붙여 loss로 쓴다. AdamW로 vision encoder까지 모든 파라미터를 학습률 10⁻⁶에서 한 번 갱신한다. 이 논문의 GRPO 구현에는 KL penalty, entropy bonus, probability ratio clipping이 모두 빠져 있다. [부록 A.2–A.4](https://arxiv.org/pdf/2612.29072v1#page=14)

### 첫 계획과 가장 최근에 손을 여닫은 순간을 남긴다

{% assign artwork = page.figures[2] %}
{% include paper-figure.html figure=artwork lang="ko" %}

수프 통과 소스 통을 차례로 같은 바구니에 옮긴다고 하자. 두 번째 통을 운반할 때도 첫 계획에는 전체 대상이 두 개라는 정보가 있다. 가장 최근에 손을 닫은 장면에는 소스 통을 어떻게 잡았는지가 남아 있다. Action-aware Context Dropping(ACD)은 첫 turn, 실제 gripper 폭이 1 cm 이상 달라진 가장 최근 turn과 그 이후의 기록을 그대로 유지한다. 그 사이의 오래된 turn에서는 영상과 추론만 빼고 로봇 상태와 action은 남긴다. 원래 지시문도 계속 보인다. 입력에서 지운 내용까지 포함한 전체 이력을 기준으로 episode의 256k 한도를 계산한다. 이 규칙은 inference 때 별도의 모델 없이 쓸 수 있다. [부록 C.4](https://arxiv.org/pdf/2612.29072v1#page=18)

## 검증 결과

### 학습으로 얻은 변화와 이력을 줄인 효과를 나눠 본다

생성량이 78% 줄었다는 결과는 두 모델 모두 전체 이력을 읽었을 때 나왔다. 아래 평균에는 실패한 시도도 포함된다. 생성량은 action을 포함해 한 episode 동안 모델이 출력한 token의 총량이다. Context 길이는 영상을 포함해 한 turn에 입력하는 token의 수다. 두 열 모두 token 단위지만 집계하는 시간 범위와 정보의 방향이 다르다.

| 시뮬레이션 환경과 평가 단위 | Success rate, PEAR → PEAR-Go | Episode당 생성량 | Turn당 context |
| --- | --- | --- | --- |
| MuJoCo · LIBERO · 40과제 × 50개 시작점 | 73.4 → 76.5% | 58.8k → 13.0k | 44.9k → 18.5k |
| MuJoCo · LIBERO-PRO · 8,000회 | 61.8 → 63.3% | 72.0k → 14.4k | 51.9k → 19.9k |
| MuJoCo · LIBERO-Plus · 변형 10,030개 | 60.7 → 64.8% | 77.6k → 14.2k | 53.0k → 19.7k |
| Isaac Sim · RoboLab-120 · 120과제 × 10회 | 20.4 → 26.8% | 195.8k → 38.6k | 106.0k → 72.1k |

[표 2](https://arxiv.org/pdf/2612.29072v1#page=6) · [그림 7](https://arxiv.org/pdf/2612.29072v1#page=7) · [저자 저장소의 RoboLab 상세 집계](https://github.com/czg1225/PEAR-Go#results)

LIBERO 평균은 3.1%p 올랐지만 과제군별 방향은 갈린다. Goal은 57.4%에서 75.8%로 올랐고 Spatial은 85.6%에서 80.0%, Long은 53.4%에서 52.0%로 내려갔다. RoboLab에서는 LIBERO로 학습한 두 모델을 새로운 장면의 가상 Franka에 옮겨 Robotiq 2F-85 gripper와 어깨·손목 카메라를 사용했다. PEAR는 약 75%의 episode가 token 한도에 걸렸는데 PEAR-Go에서는 이 비율이 2%로 줄었다. PEAR-Go에 남은 실패의 대부분은 benchmark의 시간 제한에 걸린 경우다.

학습한 PEAR-Go checkpoint를 고정하고 ACD만 켜면 어떻게 될까? LIBERO에서 turn당 입력은 18.5k에서 10.8k로, success rate는 76.5%에서 76.2%로 변했다. RoboLab에서는 입력이 72.1k에서 22.3k로 줄었지만 생성량은 38.6k에서 50.7k로 늘고 success rate는 24.9%로 내려갔다. 입력을 줄이면 모델이 오히려 더 긴 답을 낼 수도 있다. LIBERO-PRO에서도 ACD를 켜면 60.9%로 내려가 이력을 전부 읽은 PEAR보다 낮다. [표 3](https://arxiv.org/pdf/2612.29072v1#page=8)

### 학습비 비교에서 어디까지 조건을 맞췄나?

기존 PEAR 학습은 약 33,000 H100 GPU-hours, PEAR-Go는 약 3,000 B200 GPU-hours를 썼다. GPU 세대가 다르므로 저자들은 B200 16장과 비슷한 경과 시간으로 예산을 맞춰 PEAR 학습법을 다시 돌렸다. 이때 LIBERO에서 각각 18.0%와 76.5%였다. 다시 돌린 PEAR는 메모리 제약으로 두 번째 단계의 길이 한도를 256k에서 160k로 낮췄고 종료 시점에도 성능이 오르고 있었다. 이 비교에서 읽을 수 있는 것은 주어진 시간 안에 얼마나 학습했는가다. 공개된 PEAR checkpoint를 쓴 비교의 기준값은 앞 표의 73.4%다. [§4.2](https://arxiv.org/pdf/2612.29072v1#page=7)

학습 초반에 보상을 바꾼 실험에서도 두 조건이 함께 바뀌었다. 32번째 step의 평균 rollout 길이는 43.2k에서 14.7k로 짧아지고 평활화한 success rate는 22%에서 23%로 움직였다. TAR를 쓴 쪽은 rollout을 자르는 한도도 160k에서 32k로 줄였다. 이 결과는 두 설정을 묶었을 때의 효과를 보여주며 각각의 기여분은 더 확인해야 한다. [그림 4](https://arxiv.org/pdf/2612.29072v1#page=4)

Action 하나를 생성하는 데 드는 추정 시간은 LIBERO에서 37.6초에서 6.3초로, RoboLab에서 54.6초에서 4.8초로 줄었다. 저자들은 B200 한 장에서 588 turn을 측정해 얻은 token당 11.3 ms를 생성량에 곱했다. Prompt 처리와 실제 로봇이 동작하는 시간은 계산에서 빠져 있다. 추론 중 시뮬레이션의 시간도 멈춘다. [그림 8](https://arxiv.org/pdf/2612.29072v1#page=8) · [부록 B.3](https://arxiv.org/pdf/2612.29072v1#page=16)

## 추가 분석

필자가 가장 가져오고 싶은 설계는 별도의 환경에서 손을 들어 보는 검사다. 집기 학습에 필요한 판정 근거를 얻으면서도 실제 실행 중인 로봇의 동작을 시험 삼아 바꿀 필요가 없다.

**한계(저자).** 짧게 나눈 과제에서도 기본 policy가 한 번도 성공하지 못하면 비교에 쓸 그룹이 생기지 않으며 실시간 동작도 아직 해결할 과제다. [§6](https://arxiv.org/pdf/2612.29072v1#page=9)

**확인 제안.** 시작 상태와 길이 한도를 고정하고 같은 조건에서 이진 보상과 TAR를 비교하되, 정확한 놓기 횟수와 집기 실패 횟수, 경과 시간을 따로 기록하면 추론을 줄인 이점이 어느 동작에서 생기는지 볼 수 있다.

### 관련 논문

- [CaPtain의 관측 요청](/paper/p/2610.40799/)은 로봇이 움직이지 않은 turn에도 학습 신호를 준다. PEAR-Go가 시도 전체의 시작점을 바꾸는 방식과 비교할 수 있다.
- [Fast-RUA의 측정 도구](/paper/p/2612.06021/)는 에이전트가 측정을 함수로 호출하게 한다. 다음 호출까지 모델이 처리할 일과 PEAR-Go가 일곱 값을 답하기까지 할 일을 비교해 볼 만하다.
