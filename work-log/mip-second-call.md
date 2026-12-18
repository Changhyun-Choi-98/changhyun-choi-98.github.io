---
description: "What does a second call to the Minimal Iterative Policy change? I tested its effect on task success and explored where the gain came from."
layout: bilingual-post
title: "What Does MIP's Second Call Add?"
title_ko: "MIP의 second call은 무엇을 더하는가"
nav_exclude: true
section: work-log
date: 2026-12-06
last_modified_at: 2026-12-14
tags:
  - Korean
  - English
  - Personal Research
language: en
summary: "A record of measuring how much the second call of the Minimal Iterative Policy (MIP) raises success rate, and where that effect comes from"
summary_ko: "Minimal Iterative Policy(MIP)의 second call이 success rate를 얼마나 올리는지, 그 효과가 어디서 오는지 직접 측정해 본 기록"
math: true
comments: true
comment_id: "work-log-mip-second-call"
permalink: /work-log/mip-second-call/
---

<aside class="series-preface" markdown="1">

- **Paper examined:** [Much Ado About Noising: Dispelling the Myths of Generative Robotic Control](https://arxiv.org/abs/2512.01809){:target="_blank" rel="noopener noreferrer"} (Pan et al., ICLR 2026)
- **Paper brief:** [a summary of the paper's method and evidence](/paper/p/2512.01809/) in Papers
- **Released code:** [simchowitzlabpublic/much-ado-about-noising](https://github.com/simchowitzlabpublic/much-ado-about-noising){:target="_blank" rel="noopener noreferrer"}, the implementation released by the paper's authors
- **Period:** 2026-12-04 to 2026-12-05. The study has been stopped, and this record has not been peer reviewed
- **Scope:** every result is in simulation with state observations
- **Compute:** rented on RunPod, about 125 hours of single-GPU pods and about 35 hours of 32-vCPU CPU pods in total. About 85 of the GPU hours went to the 12 transformer retraining runs, on 9 NVIDIA H100 80GB pods and 3 B200 pods. The smaller experiments ran briefly on RTX 4090, RTX 5090 and H100 pods among others, and the CPU pods were used mainly for simulator rollouts

</aside>

## **Key Takeaways**

<aside class="content-summary" markdown="1">

On a transformer retrained for the same 300,000 updates as the original paper, MIP's second call raised success rate by only **3.8 percentage points** on average over three tasks, and most of what it changes in an action is a **gripper value** of which the simulator uses only the sign.

How the second call corrects the arm pose is decided by the input it is given during training (the **training channel**): a second call trained on its own drafts without noise behaves like a memory of the training demonstrations, raising success rate by about 10 points on Tool-Hang and lowering it by about 20 points on Transport.

</aside>

## **Background**

### Does an action chunk have to be built over many steps?

A robot policy trained by imitation learning takes an observation and predicts several future action steps at once. This sequence is called an action chunk. Generative policies such as [Diffusion Policy](https://arxiv.org/abs/2303.04137){:target="_blank" rel="noopener noreferrer"} and flow matching policies start from noise and refine the action chunk over many network calls. They perform well, but every action chunk costs several network evaluations.

Much Ado About Noising asks which part of this design actually produces the performance. Its conclusion is that the advantage of generative policies comes from iterative computation, not from the ability to represent multi-modality. Supervising the intermediate steps during training and adding a suitable amount of stochasticity is enough, and the minimal policy built to show this is the **Minimal Iterative Policy (MIP)**. MIP calls the network only twice and its inference is deterministic, yet the paper reports that it performs essentially the same as flow policies on state, image and point-cloud tasks.

### How MIP works

![mip_second_call_overview](/work-log/images/mip_second_call_overview.png)
*Inference and training of MIP. The same network is called twice with different inputs*
{: .figure-caption}

- **First call:** produces a draft of the action chunk from the observation alone.
- **Second call:** the same network takes the observation together with the draft and outputs the action chunk that the robot executes.
- **Training:** both calls are trained with a squared loss against the expert action $y$. The point to note is that the second call never sees a draft during training. It receives the expert action with Gaussian noise added and learns to recover the original expert action.

The loss in the [released implementation](https://github.com/simchowitzlabpublic/much-ado-about-noising){:target="_blank" rel="noopener noreferrer"} is as follows. The equation in the paper's main text interpolates between the expert action and noise, and this post follows the form in the released code.

{::nomarkdown}
\[
\mathcal{L} = \frac{1}{0.9^2}\,\lVert \pi_\theta(o,\,0,\,0) - y \rVert^2 \;+\; \frac{1}{0.1^2}\,\lVert \pi_\theta(o,\; y + \sigma\epsilon,\; t^\star) - y \rVert^2
\]
{:/nomarkdown}

$\epsilon$ is standard Gaussian noise and $t^\star = 0.9$. $\sigma$ is the **noise scale**, in units where actions are normalized to [−1, 1], and its default is 0.1. The second-call term carries 81 times the weight of the first-call term. Below, this setting is called **released weights**, and the setting where the two terms have the same weight is called **equal weights**.

### Starting point and how the question changed

MIP has one visible mismatch. During training the second call receives an expert action with noise added, while at execution it receives its own draft. The paper explains the role of the training noise as widening the coverage of the first call's output. The study began as an attempt to check this explanation directly, and the question changed in the following order.

1. **First idea:** measure the distribution of the errors that drafts actually make and shape the training noise to match it. Would that work better?
   → Not supported. The difference in success rate between noise built from measured draft errors and Gaussian noise had a confidence interval that included zero on all three tasks.
2. **Next hypothesis:** the second call passes through the directions in which demonstrations vary more than the noise scale, and pulls the directions in which they vary less toward the value set by the observation.
   → Half of it fell. Redistributing the noise across directions did not change success rate, and recovering the covariance of the demonstrations from the second call's Jacobian failed.
3. **What remained:** the correction the second call learns is decided by how a perturbation is attached to its target, not by which perturbations it is shown.
   → Experiment 4 below.
4. **Final question:** how much does the second call raise success rate in the first place?
   → Experiment 1 below.

The rest of this post follows the order of the final questions and not the timeline: how much the second call adds, which part of the action it changes, and what decides what it learns.

## **Experiments at a Glance**

The tasks are Tool-Hang, Transport, Can and Square from robomimic, and Push-T. In the robot-arm tasks an action chunk has 10 steps, and the policy plans again after executing 8 of them. Differences in success rate are in percentage points and come with 95% bootstrap confidence intervals that resample seeds and initial states together, written in square brackets below.

The experiments are of two kinds. A **sealed test** is an experiment whose decision criterion was written to a file, with a hash and a timestamp, before its results were opened. This does not mean it was registered in a public registry. A **post hoc analysis** is one chosen after the results were seen.

| # | Question | Result | Kind |
| --- | --- | --- | --- |
| 1 | How much does the second call add? | +3.8 points on average over three tasks | Sealed test |
| 2 | Which part of the action does it change? | 61–91% of the correction is gripper | Post hoc |
| 3 | What happens to a wrong draft? | The second call erases it | Sealed test |
| 4 | What decides what it learns? | The training channel | Sealed test |
| 5 | What does the noise scale change? | Fit to the training demonstrations | Post hoc |

## **1. What the second call adds to a fully trained transformer**

The policies in which the original paper reports the effect of the second call are transformers trained for 300,000 updates. The contribution of the second call was measured again with the same architecture and the same amount of training.

- **Model:** the paper's state transformer (Sudeep-DiT, 256-dim, 8 layers), trained from scratch for 300,000 updates
- **Data:** 75% of the public demonstrations for training, the rest held out
- **Checkpoint:** the final EMA weights, with no checkpoint selection
- **Evaluation:** 3 seeds × 512 new initial states per condition (1,536 episodes). Each policy is run twice, once executing the draft alone and once executing the output of the second call
- **Equal weights:** on Push-T, three more policies trained with equal weights, sharing initialization, minibatches and noise

![mip_second_call_gain](/work-log/images/mip_second_call_gain.png)
*Success rate when only the first call is executed and when both calls are executed. The line on each bar is the 95% confidence interval*
{: .figure-caption}

| Task (loss weights) | First call only | Two calls | Difference (points) | Error ratio |
| --- | ---: | ---: | --- | ---: |
| Push-T (released) | 64.7% | 71.2% | +6.5 [1.0, 11.9] | 0.56 |
| Tool-Hang (released) | 25.5% | 26.4% | +0.8 [−4.7, 6.5] | 0.60 |
| Transport (released) | 46.1% | 50.2% | +4.1 [−0.5, 8.7] | 0.55 |
| Push-T (equal) | 65.9% | 67.1% | +1.2 [−2.5, 4.9] | 0.98 |

The error ratio is the error of the two-call output divided by the error of the draft, both measured on training demonstrations. A value below 1 means the output of the second call is closer to the training demonstrations.

- **The gain is small.** With released weights it is +3.8 points [1.2, 6.5] on average over three tasks, and on Tool-Hang the two ways of running the policy are within one point of each other. With only three seeds, a seed-level test gives p = 0.25.
- **The second call changes outcomes in both directions.** On Tool-Hang, 259 episodes succeed because of the second call and 246 fail because of it. The counts are 304 and 204 on Push-T, and 339 and 276 on Transport. It changes many outcomes, but they cancel and the net gain is small.
- **With equal weights the gain was +1.2 points.** The difference in gain between the two weightings, however, is −5.3 points [−12.0, 1.7], and the interval includes zero. This does not show that equal loss weights remove the gain.
- **The output that the loss trains harder fits the training demonstrations better.** With released weights the two-call output is 40–45% closer to the training demonstrations than the draft, and with equal weights the draft comes down to the same level. On held-out demonstrations the draft is 1–3% better in all four conditions.
- **Held-out error did not work as a selection rule.** Choosing, for each policy, whichever of the draft and the two-call output has the lower held-out error picks the one with the lower success rate in 10 of 12 policies. Choosing by error on training demonstrations is right in 11 of 12.

## **2. Most of what the second call corrects is a gripper value**

A robot-arm action has 10 coordinates per arm and time step: 3 for position, 6 for rotation and 1 for the gripper. For 160 small MLP policies (4 tasks × 5 noise scales × 8 seeds), with 80 held-out states per policy, the squared error of the draft and the squared size of the second call's correction (two-call output − draft) were split by coordinate type.

![mip_second_call_gripper](/work-log/images/mip_second_call_gripper.png)
*How the error of the draft and the correction by the second call divide among position, rotation and gripper coordinates (noise scale 0.1)*
{: .figure-caption}

- **Most of the error is in the gripper.** The gripper is 10% of the coordinates and holds 81–94% of the draft error. Experts command the gripper only at −1 or +1, while a draft produced by regression gives in-between values near the moments of opening and closing.
- **Most of the correction is in the gripper too.** 61–91% of the second call's correction pushes these in-between gripper values toward the nearer end while keeping their sign.
- **But the simulator uses only the sign of the gripper command.** The default Panda gripper in robosuite 1.5.1 moves its fingers at a fixed speed in the direction given by the sign of the command. This was checked in the simulator source and against actual commands. Of 128,000 executed gripper commands, the second call changed the sign of only 307.
- **What reaches the robot is the arm-pose correction, and it is small.** On held-out demonstrations the second call lowers arm-pose error by 0–8%.

This gives one reason why MSE on demonstrations disagrees with success rate. Most of the MSE comes from the magnitude of a gripper value that does not affect execution.

## **3. The second call erases errors in the draft**

On demonstration states the draft is already close to the answer, so they do not show what the second call does with a wrong draft. To see it, errors were injected on purpose while running three Tool-Hang transformer checkpoints released by the paper's authors in closed loop.

- At every replanning step, find the translation axis along which the second call passes the least of a change in its input to its output, and the axis along which it passes the most (from the second call's Jacobian).
- Add a translation of the same size along that axis either **to the draft** (before the second call) or **to the command just before execution** (after the second call).
- All five conditions share the same 512 initial states (3 checkpoints × 512 = 1,536 episodes per condition).

The first run used about 20 mm. With the perturbation on the command, almost every episode failed on both axes (0 and 2 successes out of 1,536), so the difference between the axes could not be measured. After seeing this, the size was lowered to about 5 mm and the criterion was written down again before the results on new initial states were opened.

![mip_second_call_perturbation](/work-log/images/mip_second_call_perturbation.png)
*Tool-Hang success rate when a perturbation of about 5 mm is added before the second call (draft) and after it (command)*
{: .figure-caption}

- **An error added to the draft disappears.** Success rate barely moves, from 41.8% to 41.1% and 39.6%, because the second call passes only 1% and 17% of the displacement. At about 20 mm the perturbation on the draft still had no effect.
- **The same error added to the command costs a lot.** It costs 12.6 points on the most-transmitted axis and 24.4 points on the least-transmitted axis.
- **The direction the second call erases most strongly is the direction that does the most harm when executed.** The sealed criterion, the contrast between the two axes, was met at +13.3 points [8.9, 17.7].

## **4. The training channel decides what the second call learns**

Call the rule that produces the second call's training input from the expert action the **training channel**. MIP's default channel adds Gaussian noise to the expert action.

Under a squared loss, the optimal second call is the conditional mean of the expert action given the observation $o$ and the input $x$, $\mathbb{E}[y \mid o, x]$. Two extremes follow.

- **The input is informative:** when $x = y + \sigma\epsilon$, the input carries information about the expert action that the observation alone does not give. The network can lower its loss by using the input, and the way of using the input that it learns carries over to states it has not seen.
- **The input is uninformative:** when the input is the policy's own draft, the draft is a function of the observation and adds no information about the expert action. The only way left to lower the loss is to memorize the residuals of the training demonstrations. This is the same reason stacking trains a second-stage model on out-of-fold predictions.

The part about the conditional mean is a well-known result, and the step from there to a network that memorizes its training demonstrations is an interpretation. To test it, 16 small MLP policies per task had their first call frozen, and second calls were trained while changing only how the draft residual $e = d(o) - y$ is attached to expert actions.

| Training channel | Training input | Description |
| --- | --- | --- |
| Gaussian noise | $y + \sigma\epsilon$ | MIP's default |
| Shuffled residuals | $y\_i + e\_j$ | The draft residual of another example |
| Own residuals | $y\_i + e\_i$ | The example's own draft residual, so the input is the draft |

Shuffled and own see exactly the same set of perturbations at every update and differ only in which residual is attached to which expert action.

![mip_second_call_channel](/work-log/images/mip_second_call_channel.png)
*Left and middle: success rate of second calls trained with different training channels on the same first call. Right: how much larger the held-out arm-pose error of a second call trained on own residuals is than that of one trained on Gaussian noise, in five bins by distance to the nearest training state*
{: .figure-caption}

| Task | Training channel | Success rate | Error (train) | Error (held-out) |
| --- | --- | ---: | ---: | ---: |
| Tool-Hang | None (draft executed) | 7.4% | 1.44 | 2.14 |
| | Gaussian noise | 18.0% | 1.19 | 1.99 |
| | Shuffled residuals | 16.8% | 1.21 | 2.00 |
| | **Own residuals** | **27.1%** | **1.05** | **2.19** |
| Transport | None (draft executed) | 30.6% | 0.97 | 3.32 |
| | Gaussian noise | 45.5% | 0.59 | 3.25 |
| | Shuffled residuals | 45.2% | 0.61 | 3.25 |
| | **Own residuals** | **25.3%** | **0.47** | **3.95** |

Error is the arm-pose MSE of the executed output in units of 10⁻³. Each success rate is over 16 policies × 192 initial states, 3,072 episodes.

- **Changing the distribution of the perturbations has no effect.** Replacing Gaussian noise with shuffled residuals leaves success rate where it was (Tool-Hang −1.2 points [−5.2, 2.7], Transport −0.3 points [−3.7, 3.1]).
- **Changing how they are attached moves the two tasks in opposite directions.** Going from shuffled to own gives +10.3 points [5.1, 15.7] on Tool-Hang and −19.9 points [−23.6, −16.1] on Transport. The sealed criterion, the difference between the two task effects, was met at +30.2 points [23.8, 36.8], and rerunning the same policies from 512 initial states gave +33.5 points [28.6, 38.4].
- **A second call trained on own residuals behaves as if it had memorized the training demonstrations.** On training demonstrations it lowers arm-pose error relative to the draft the most (23–32% on Tool-Hang, 43–56% on Transport), while on held-out demonstrations it raises it (about 2% on Tool-Hang, about 19% on Transport). Its gap to the Gaussian channel grows as held-out states get farther from the training states (−1.3% → +19.8% on Tool-Hang, +14.6% → +24.7% on Transport).
- **An interpretation of why the tasks go opposite ways:** the demonstrations cover the state space at different densities. The median distance to the nearest training state, per observation coordinate, is 0.039 on Tool-Hang and 0.170 on Transport. The pattern fits if a memorized correction is useful only in tasks where the robot stays close to training states. This is a post hoc analysis, though. Closed-loop data that split the rollouts by whether the initial state was near or far from the training states showed the same direction without confirming it (near ahead by 5.3 points [−3.2, 13.7] on Tool-Hang).

The input of own residuals is the same as that of the Residual Regression baseline in the original paper. The paper reports 0.54 for Residual Regression and 0.80 for MIP on Tool-Hang when both calls are trained jointly from scratch. Here the first call of a policy trained with the Gaussian channel was frozen and only the second call was trained further, so the two are not directly comparable.

## **5. The noise scale changes how tightly a policy fits its training demonstrations**

MLP policies were trained from scratch at noise scales 0.025, 0.05, 0.1, 0.2 and 0.4, with 8 seeds each. Initialization and minibatches were shared across noise scales, and on Tool-Hang and Transport each policy was evaluated from 512 initial states.

The sealed criterion for this experiment was whether the covariance of the demonstrations can be recovered from the second call's Jacobian, and it was not met. What follows is analysis done on the same policies after seeing the results.

![mip_second_call_noise_scale](/work-log/images/mip_second_call_noise_scale.png)
*Left: success rate by noise scale. Right: arm-pose error on training demonstrations and success rate for 40 Tool-Hang policies*
{: .figure-caption}

| Task | Noise scale | Success rate | Error (train) | Error (held-out) |
| --- | ---: | ---: | ---: | ---: |
| Tool-Hang | 0.025 | 14.5% | 1.02 | 3.36 |
| | 0.05 | 30.9% | 0.86 | 3.20 |
| | 0.1 | 35.7% | 0.74 | 3.27 |
| | 0.2 | 48.5% | 0.22 | 3.45 |
| | 0.4 | 44.1% | 0.23 | 3.42 |
| Transport | 0.025 | 39.0% | 0.23 | 4.14 |
| | 0.05 | 48.5% | 0.11 | 4.26 |
| | 0.1 | 50.4% | 0.08 | 4.14 |
| | 0.2 | 56.1% | 0.06 | 4.11 |
| | 0.4 | 51.9% | 0.08 | 4.05 |

Error is the arm-pose MSE of the two-call output in units of 10⁻³.

- **A larger noise scale raises success rate.** Going from 0.025 to 0.2 takes Tool-Hang from 14.5% to 48.5% and Transport from 39.0% to 56.1%. On both tasks 0.2 was higher than MIP's default of 0.1.
- **What changes with it is the error on training demonstrations.** Over the same range the training error falls by a factor of 4.7 on Tool-Hang and 3.6 on Transport, while the held-out error stays almost flat.
- **On Tool-Hang the training error ranks individual policies by success rate.** The rank correlation over all 40 policies is −0.85, and with held-out error it is +0.44, the opposite direction. Among the 8 seeds of a single noise scale it is −0.88 to −0.95 at 0.1 and below, and −0.24 and −0.40 at 0.2 and above, with a mean of −0.68.
- **On Transport it separates only the noise scales.** It is −0.78 over all 40 policies and averages −0.09 within a noise scale.
- **Interpretation:** as the noise scale grows, the second call's input says less about the expert action, and the network leans more on the observation and fits the training demonstrations more tightly. This can be read as movement along the same axis as in experiment 4. Whether fit is the cause of success rate was not established.

## **Sealed Criteria and Their Outcomes**

Sixteen criteria were written down before results were opened. Five were met, two came out in the opposite direction, seven were not met, and for the remaining two only estimates were reported. Some belong to experiments not covered above, and all are listed.

| Prediction written in advance | Outcome | Value |
| --- | --- | --- |
| Own versus shuffled differs between tasks | **Met** | +30.2 points [23.8, 36.8] |
| The result above replicates from 512 initial states | **Met** | +33.5 points [28.6, 38.4] |
| Initial observations match across machines | Not met | They differed |
| On Tool-Hang, shuffled is below Gaussian | Not met | −1.2 points [−5.2, 2.7] |
| The policy with lower error succeeds more often | Reversed | 2 wins, 2 ties, 14 losses |
| Contrast between axes at about 5 mm | **Met** | +13.3 points [8.9, 17.7] |
| Contrast between axes at about 20 mm | Not met | +0.6 points [−2.9, 4.0] |
| The Jacobian recovers the covariance | Not met | Distance 1.40, 1.43 (limit 0.40) |
| The law above replicates on Can and Square | Not met | 7 of 8 groups |
| The second call amplifies its input more often at drafts | **Met** | All 10 conditions |
| Redistributing noise changes success rate | Not met | +0.8 points [−2.9, 4.4] |
| Matching time offsets lowers held-out error | Reversed | Higher on all three tasks |
| Average gain from the second call (transformer) | Estimate | +3.8 points [1.2, 6.5] |
| Difference in gain between loss weightings | Estimate | −5.3 points [−12.0, 1.7] |
| The Jacobian predicts the size of the draft error | Not met | MLP 1 of 3, transformer 0 of 3 |
| The MSE reduction from theory appears on held-out data | **Met** | All three tasks |

## **Caveats and Limitations**

### What these results do not say

- **They do not test the claim of the original paper.** The paper's claim is that MIP performs as well as flow policies, and this study made no comparison with flow policies.
- **"First call only" is not a separately trained regression policy.** It is the draft output of the same MIP network, and with released weights it is an output trained with 81 times less weight.
- **Absolute success rates cannot be compared directly with the paper.** The retrained transformer reaches 26% on Tool-Hang, where the paper reports 0.80. The differences are a split that uses only 75% of the demonstrations, final weights with no checkpoint selection, and new initial states.
- **They do not mean the second call is useless.** In the small MLPs of experiment 4 the second call added 11–15 points, and in an early exploration with released checkpoints it added 21.4 points [16.6, 26.3] on Push-T. The small gain is for the transformer retrained with the paper's amount of training, and with only three seeds.

### Limitations

- **The results are limited to simulation and state observations.** Nothing was checked with image observations or on a real robot.
- **Experiments 4 and 5 used small MLPs trained briefly.** The training-channel experiment was not repeated on the transformer.
- **The transformer experiment has three seeds.** Only the three-task average and Push-T have intervals that exclude zero.
- **The readings about the gripper, memorization and fit are all post hoc.** In particular, the reading that fit to the training demonstrations decides success rate can only be settled by an experiment that changes the fit while holding the noise scale fixed, and that experiment was not run.
- **Low training error does not make a good policy either.** Own residuals on Transport has the lowest training error and the lowest success rate. Why own residuals does best on Tool-Hang is also unexplained.
- **That only the sign of the gripper command is executed holds for the default gripper of this simulator.** Demonstration error also failed to select policies on Push-T, which has no gripper, so the gripper is one cause among several.
- **Many of the criteria were written within hours, after earlier results had been seen.** That several of the predictions written in advance were wrong is also recorded in the table above.

## **Summary**

MIP's second call ends up learning a conditional mean of the expert action, and depending on the input it was given in training it becomes either a correction that carries over to unseen states or a memory of the training demonstrations. On a transformer retrained with the paper's amount of training, the second call added a few points of success rate, and most of what it changed in an action was a gripper value whose sign the robot already had right.

Three things are worth checking before using a two-call policy.

1. Measure success rate with the first call alone as well.
2. Compare against equal loss weights for the two calls.
3. Split demonstration error into gripper and arm pose.

<!-- paper:ko -->

<aside class="series-preface" markdown="1">

- **대상 논문:** [Much Ado About Noising: Dispelling the Myths of Generative Robotic Control](https://arxiv.org/abs/2512.01809){:target="_blank" rel="noopener noreferrer"} (Pan et al., ICLR 2026)
- **논문 요약:** 논문의 방법과 실험 근거는 Papers의 [요약 글](/paper/p/2512.01809/)에 정리했다
- **공개 code:** [simchowitzlabpublic/much-ado-about-noising](https://github.com/simchowitzlabpublic/much-ado-about-noising){:target="_blank" rel="noopener noreferrer"}, 원 논문 저자들이 공개한 구현이다
- **기간:** 2026-12-04 ~ 2026-12-05. 지금은 중단한 연구이고, peer review를 거치지 않은 기록이다
- **범위:** 모든 결과는 simulation, state observation 기준이다
- **사용 자원:** RunPod에서 GPU 한 장짜리 pod를 합쳐서 약 125시간, 32 vCPU CPU pod를 약 35시간 빌려 썼다. GPU 시간 중 약 85시간은 transformer 재학습 12건에 썼고, NVIDIA H100 80GB pod 9대와 B200 pod 3대에서 돌렸다. 나머지 작은 실험들은 RTX 4090, RTX 5090, H100 등에서 짧게 돌렸고, CPU pod는 주로 simulator rollout에 썼다

</aside>

## **핵심 요약**

<aside class="content-summary" markdown="1">

원 논문과 같은 300,000 update로 다시 학습한 transformer에서 MIP의 second call이 올린 success rate는 세 task 평균 **+3.8%p**에 그쳤고, second call이 action에서 바꾸는 것의 대부분은 simulator가 부호만 쓰는 **gripper 값**이었다.

Arm pose를 어떻게 고칠지는 학습 때 second call에 어떤 입력을 주느냐(**training channel**)가 정하는데, noise 없이 자기 draft로 학습시킨 second call은 training demonstration을 외운 것처럼 행동해 Tool-Hang에서는 success rate를 약 10%p 올리고 Transport에서는 약 20%p 내렸다.

</aside>

## **배경**

### Action chunk를 꼭 여러 번에 걸쳐 만들어야 할까

Imitation learning으로 학습한 robot policy는 observation을 받아 앞으로 실행할 action 여러 step을 한 번에 예측한다. 이 묶음을 action chunk라고 부른다. [Diffusion Policy](https://arxiv.org/abs/2303.04137){:target="_blank" rel="noopener noreferrer"}나 flow matching 계열의 generative policy는 noise에서 출발해 network를 여러 번 호출하면서 action chunk를 조금씩 다듬는다. 성능은 좋지만 action chunk 하나를 만들 때마다 network를 여러 번 돌려야 한다.

Much Ado About Noising은 이 구조에서 실제로 성능을 만드는 요소가 무엇인지 따져 본 논문이다. 결론은 generative policy의 이점이 multi-modality를 표현하는 능력이 아니라 iterative computation에서 온다는 것이다. 중간 단계를 학습 때 supervise하고 적당한 stochasticity를 곁들이면 충분하다는 것인데, 이를 보여 주려고 만든 최소한의 policy가 **MIP(Minimal Iterative Policy)**다. MIP는 network를 두 번만 호출하고 inference가 deterministic한데도 state, image, point cloud 기반 task에서 flow policy와 사실상 같은 성능을 낸다고 보고했다.

### MIP의 구조

![mip_second_call_overview](/work-log/images/mip_second_call_overview.png)
*MIP의 inference와 training. 같은 network를 입력만 바꿔 두 번 호출한다*
{: .figure-caption}

- **First call:** observation만 보고 action chunk의 초안(draft)을 만든다.
- **Second call:** 같은 network가 observation과 draft를 함께 받아 robot이 실제로 실행할 action chunk를 낸다.
- **Training:** 두 call 모두 expert action $y$를 정답으로 하는 squared loss로 학습한다. 눈여겨볼 점은 second call이 학습 중에 draft를 한 번도 보지 않는다는 것이다. Draft 대신 expert action에 Gaussian noise를 더한 값을 입력으로 받고, 거기서 원래의 expert action을 복원하도록 학습한다.

[공개된 구현](https://github.com/simchowitzlabpublic/much-ado-about-noising){:target="_blank" rel="noopener noreferrer"}의 loss는 다음과 같다. 원 논문 본문의 식은 expert action과 noise를 interpolation하는 형태인데, 이 글에서는 공개 code의 형태를 기준으로 한다.

{::nomarkdown}
\[
\mathcal{L} = \frac{1}{0.9^2}\,\lVert \pi_\theta(o,\,0,\,0) - y \rVert^2 \;+\; \frac{1}{0.1^2}\,\lVert \pi_\theta(o,\; y + \sigma\epsilon,\; t^\star) - y \rVert^2
\]
{:/nomarkdown}

$\epsilon$은 표준 Gaussian noise이고 $t^\star = 0.9$다. $\sigma$는 action을 [−1, 1]로 normalize한 단위의 **noise scale**이며 기본값은 0.1이다. Second call 항의 weight가 first call 항의 81배인데, 아래에서는 이 설정을 **released weights**, 두 항의 weight를 똑같이 둔 설정을 **equal weights**라고 부른다.

### 출발점과 질문의 변화

MIP에는 눈에 띄는 불일치가 하나 있다. Second call은 학습할 때 expert action에 noise를 더한 값을 입력으로 받는데, 실행할 때는 자기 draft를 입력으로 받는다. 원 논문은 학습 때 넣는 noise의 역할을 first call 출력에 대한 coverage를 넓혀 주는 것으로 설명한다. 연구는 이 설명을 직접 확인해 보려는 데서 출발했고, 질문은 다음 순서로 바뀌었다.

1. **처음 아이디어:** draft가 실제로 내는 error의 분포를 재서 학습 noise를 그 모양으로 만들면 더 좋아지지 않을까.
   → 뒷받침되지 않았다. 실측한 draft error로 만든 noise와 Gaussian noise의 success rate 차이는 세 task 모두 신뢰구간이 0을 포함했다.
2. **다음 가설:** second call은 demonstration이 noise scale보다 크게 흔들리는 방향은 통과시키고, 작게 흔들리는 방향은 observation이 정한 값으로 당긴다.
   → 절반은 무너졌다. Noise를 방향별로 다르게 배분해도 success rate는 바뀌지 않았고, second call의 Jacobian에서 demonstration의 covariance를 복원하는 것도 실패했다.
3. **남은 것:** second call이 배우는 correction은 어떤 perturbation을 보여 주느냐가 아니라 그 perturbation을 정답에 어떻게 붙이느냐가 정한다.
   → 아래 4번 실험이다.
4. **마지막 질문:** 그런데 second call은 애초에 success rate를 얼마나 올리는가.
   → 아래 1번 실험이다.

아래에서는 시간 순서 대신 마지막에 도달한 질문 순서로 정리한다. Second call이 얼마나 올리는지, action의 어디를 바꾸는지, 무엇을 배울지는 무엇이 정하는지다.

## **실험 한눈에 보기**

Task는 robomimic의 Tool-Hang, Transport, Can, Square와 Push-T를 썼다. Robot arm task의 action chunk는 10 step이고, 8 step을 실행한 뒤 다시 계획한다. Success rate의 차이에는 seed와 초기 상태를 함께 resampling한 95% bootstrap 신뢰구간을 붙였고, 아래에서는 대괄호 안에 적는다.

실험은 두 종류로 구분한다. **사전 판정**은 결과를 열어 보기 전에 판정 기준을 파일로 적고 hash와 시각을 남겨 둔 실험이다. 공개 registry에 등록했다는 뜻은 아니다. **사후 분석**은 결과를 본 뒤에 고른 분석이다.

| # | 질문 | 결과 | 구분 |
| --- | --- | --- | --- |
| 1 | Second call의 몫은 얼마인가 | 세 task 평균 +3.8%p | 사전 판정 |
| 2 | Action의 어디를 바꾸나 | Correction의 61–91%가 gripper | 사후 분석 |
| 3 | 틀린 draft는 어떻게 되나 | Second call이 지운다 | 사전 판정 |
| 4 | 배우는 내용은 무엇이 정하나 | Training channel | 사전 판정 |
| 5 | Noise scale은 무엇을 바꾸나 | Training demonstration에 대한 fit | 사후 분석 |

## **1. 충분히 학습한 transformer에서 second call의 몫**

원 논문에서 second call의 효과가 보고된 policy는 300,000 update를 학습한 transformer다. 같은 구조와 학습량에서 second call의 몫을 다시 쟀다.

- **Model:** 원 논문의 state용 transformer(Sudeep-DiT, 256-dim, 8 layers)를 처음부터 300,000 update 학습
- **Data:** 공개 demonstration의 75%로 학습하고 나머지는 held-out으로 사용
- **Checkpoint:** 마지막 EMA weight를 checkpoint selection 없이 사용
- **평가:** 조건마다 seed 3개 × 새로운 초기 상태 512개(1,536 episode). 같은 policy를 draft만 실행하는 방식과 second call까지 거친 출력을 실행하는 방식으로 각각 평가
- **Equal weights:** Push-T에서는 initialization, minibatch, noise를 공유하는 equal weights policy 3개를 추가로 학습

![mip_second_call_gain](/work-log/images/mip_second_call_gain.png)
*First call만 실행했을 때와 두 call을 모두 실행했을 때의 success rate. 막대 위의 선은 95% 신뢰구간이다*
{: .figure-caption}

| Task (loss weights) | First call only | Two calls | 차이 (%p) | Error ratio |
| --- | ---: | ---: | --- | ---: |
| Push-T (released) | 64.7% | 71.2% | +6.5 [1.0, 11.9] | 0.56 |
| Tool-Hang (released) | 25.5% | 26.4% | +0.8 [−4.7, 6.5] | 0.60 |
| Transport (released) | 46.1% | 50.2% | +4.1 [−0.5, 8.7] | 0.55 |
| Push-T (equal) | 65.9% | 67.1% | +1.2 [−2.5, 4.9] | 0.98 |

Error ratio는 training demonstration에서 잰 two-call 출력의 error를 draft의 error로 나눈 값이다. 1보다 작으면 second call을 거친 출력이 training demonstration에 더 가깝다는 뜻이다.

- **이득은 작다.** Released weights에서 세 task 평균 +3.8%p [1.2, 6.5]이고, Tool-Hang에서는 두 방식이 1%p 안쪽으로 같다. Seed가 3개뿐이라 seed 단위 검정으로는 p = 0.25다.
- **Second call은 성패를 양쪽으로 바꾼다.** Tool-Hang에서 second call 덕분에 성공한 episode가 259개, second call 때문에 실패한 episode가 246개다. Push-T는 304 대 204, Transport는 339 대 276이다. 많이 바꾸지만 서로 상쇄되어 순이득이 작다.
- **Equal weights에서는 +1.2%p였다.** 다만 두 weighting 사이의 이득 차이는 −5.3%p [−12.0, 1.7]로 신뢰구간이 0을 포함한다. Loss weight를 같게 하면 이득이 사라진다고 말할 수는 없다.
- **Loss가 더 세게 학습시킨 쪽이 training demonstration을 더 잘 맞춘다.** Released weights에서는 two-call 출력이 draft보다 training demonstration을 40–45% 더 가깝게 맞추고, equal weights에서는 draft도 같은 수준까지 내려온다. Held-out demonstration에서는 네 조건 모두 draft 쪽이 1–3% 더 낫다.
- **Held-out error는 선택 기준이 되지 못했다.** Policy마다 draft와 two-call 출력 중 held-out error가 낮은 쪽을 고르면 12개 중 10개에서 success rate가 더 낮은 쪽을 고르게 된다. Training demonstration error로 고르면 12개 중 11개에서 맞는다.

## **2. Second call이 고치는 것은 대부분 gripper 값이다**

Robot arm의 action은 arm 하나, time step 하나마다 좌표 10개로 이루어진다. Position 3개, rotation 6개, gripper 1개다. 작은 MLP policy 160개(task 4개 × noise scale 5개 × seed 8개)에서 policy마다 held-out state 80개를 골라, draft의 squared error와 second call의 correction(two-call 출력 − draft)의 크기를 좌표 종류별로 나눠 보았다.

![mip_second_call_gripper](/work-log/images/mip_second_call_gripper.png)
*Draft의 error와 second call의 correction이 position, rotation, gripper 좌표에 나뉘는 비율(noise scale 0.1)*
{: .figure-caption}

- **Error의 대부분이 gripper에 있다.** Gripper는 좌표의 10%인데 draft error의 81–94%를 차지한다. Expert는 gripper를 −1 아니면 +1로만 명령하는데, regression으로 만든 draft는 여닫는 시점 근처에서 그 사이의 어중간한 값을 내기 때문이다.
- **Correction의 대부분도 gripper에 있다.** Second call correction의 61–91%는 이 어중간한 gripper 값을 부호는 그대로 둔 채 가까운 쪽 끝으로 밀어 주는 것이다.
- **그런데 simulator는 gripper 명령의 부호만 쓴다.** robosuite 1.5.1의 기본 Panda gripper는 명령의 부호 방향으로 일정한 속도로 손가락을 움직인다. Simulator source와 실제 명령으로 확인했다. 실행된 gripper 명령 128,000개 중 second call이 부호를 바꾼 것은 307개뿐이다.
- **Robot에 실제로 전달되는 것은 arm pose correction이고, 그 크기는 작다.** Held-out demonstration에서 second call이 줄이는 arm pose error는 0–8%다.

Demonstration에 대한 MSE가 success rate와 어긋나는 이유 하나가 여기서 나온다. MSE의 대부분이 실행에 영향을 주지 않는 gripper 값의 크기에서 나온다.

## **3. Second call은 draft의 오차를 지운다**

Demonstration state에서는 draft가 이미 정답에 가깝기 때문에, 틀린 draft를 받았을 때 second call이 무엇을 하는지는 보이지 않는다. 그래서 원 논문 저자들이 공개한 Tool-Hang transformer checkpoint 3개를 closed-loop로 실행하면서 일부러 오차를 넣었다.

- 다시 계획할 때마다 second call이 입력의 변화를 출력으로 가장 적게 전달하는 translation 축과 가장 많이 전달하는 축을 구한다(second call의 Jacobian 기준).
- 그 축 방향으로 같은 크기의 translation을 **draft에 더하거나**(second call 이전) **실행 직전의 command에 더한다**(second call 이후).
- 다섯 조건 모두 같은 초기 상태 512개를 쓴다(checkpoint 3개 × 512 = 조건당 1,536 episode).

처음에는 약 20 mm를 넣었는데, command에 넣은 조건이 두 축 모두 거의 전부 실패해서(1,536회 중 0회, 2회 성공) 축 사이의 차이를 잴 수 없었다. 이 결과를 본 뒤 크기를 약 5 mm로 낮추고, 새 초기 상태의 결과를 열기 전에 판정 기준을 다시 적었다.

![mip_second_call_perturbation](/work-log/images/mip_second_call_perturbation.png)
*약 5 mm의 perturbation을 second call 이전(draft)에 넣었을 때와 이후(command)에 넣었을 때의 Tool-Hang success rate*
{: .figure-caption}

- **Draft에 넣은 오차는 사라진다.** Success rate가 41.8%에서 41.1%, 39.6%로 거의 변하지 않는다. Second call이 이 변위의 1%와 17%만 통과시키기 때문이다. 약 20 mm를 넣었을 때도 draft 쪽은 영향이 없었다.
- **같은 오차를 command에 넣으면 크게 떨어진다.** 가장 많이 전달되는 축에서 −12.6%p, 가장 적게 전달되는 축에서 −24.4%p다.
- **Second call이 가장 강하게 지우는 방향이, 실행되면 가장 해로운 방향이었다.** 미리 적어 둔 판정 기준인 두 축 사이의 대비는 +13.3%p [8.9, 17.7]로 충족했다.

## **4. Second call이 배우는 내용은 training channel이 정한다**

학습 중 second call의 입력을 expert action으로부터 만들어 내는 규칙을 **training channel**이라고 부르기로 한다. MIP의 기본 channel은 expert action에 Gaussian noise를 더하는 것이다.

Squared loss에서 최적의 second call은 observation $o$와 입력 $x$가 주어졌을 때 expert action의 조건부 평균 $\mathbb{E}[y \mid o, x]$다. 여기서 두 가지 극단을 생각할 수 있다.

- **입력이 정보를 주는 경우:** $x = y + \sigma\epsilon$이면 입력에는 observation만으로는 알 수 없는 expert action의 정보가 들어 있다. Network는 입력을 활용해 loss를 줄일 수 있고, 그렇게 배운 입력 활용법은 처음 보는 state에서도 통한다.
- **입력이 정보를 주지 않는 경우:** 입력이 policy 자신의 draft라면, draft는 observation의 함수이므로 expert action에 대한 새 정보가 없다. 이때 loss를 줄일 방법은 training demonstration의 residual을 외우는 것뿐이다. Stacking에서 second-stage model을 out-of-fold prediction으로 학습시키는 것과 같은 이유다.

조건부 평균에 대한 이야기까지는 잘 알려진 결과이고, 그래서 network가 training demonstration을 외우게 된다는 부분은 해석이다. 이를 실험으로 보려고 first call을 고정한 작은 MLP policy를 task마다 16개 두고, draft residual $e = d(o) - y$를 expert action에 붙이는 방식만 바꿔 가며 second call을 학습했다.

| Training channel | 학습 입력 | 설명 |
| --- | --- | --- |
| Gaussian noise | $y + \sigma\epsilon$ | MIP의 기본 설정 |
| Shuffled residuals | $y\_i + e\_j$ | 다른 example의 draft residual을 붙인다 |
| Own residuals | $y\_i + e\_i$ | 자기 draft residual을 붙인다. 입력이 곧 draft다 |

Shuffled와 own은 매 update에서 완전히 같은 perturbation 집합을 보고, 어느 residual을 어느 expert action에 붙이느냐만 다르다.

![mip_second_call_channel](/work-log/images/mip_second_call_channel.png)
*왼쪽과 가운데: 같은 first call 위에서 training channel만 바꾼 second call의 success rate. 오른쪽: own residuals로 학습한 second call이 Gaussian noise로 학습한 second call보다 held-out arm pose error가 얼마나 더 큰지를, 가장 가까운 training state까지의 거리에 따라 다섯 구간으로 나눈 것*
{: .figure-caption}

| Task | Training channel | Success rate | Error (train) | Error (held-out) |
| --- | --- | ---: | ---: | ---: |
| Tool-Hang | 없음 (draft만 실행) | 7.4% | 1.44 | 2.14 |
| | Gaussian noise | 18.0% | 1.19 | 1.99 |
| | Shuffled residuals | 16.8% | 1.21 | 2.00 |
| | **Own residuals** | **27.1%** | **1.05** | **2.19** |
| Transport | 없음 (draft만 실행) | 30.6% | 0.97 | 3.32 |
| | Gaussian noise | 45.5% | 0.59 | 3.25 |
| | Shuffled residuals | 45.2% | 0.61 | 3.25 |
| | **Own residuals** | **25.3%** | **0.47** | **3.95** |

Error는 실행되는 출력의 arm pose MSE이고 단위는 10⁻³이다. Success rate는 행마다 policy 16개 × 초기 상태 192개, 3,072 episode에서 구했다.

- **Perturbation의 분포를 바꾸는 것은 영향이 없다.** Gaussian noise를 shuffled residuals로 바꿔도 success rate는 그대로다(Tool-Hang −1.2%p [−5.2, 2.7], Transport −0.3%p [−3.7, 3.1]).
- **붙이는 방식을 바꾸면 task마다 반대로 움직인다.** Shuffled를 own으로 바꾸면 Tool-Hang은 +10.3%p [5.1, 15.7], Transport는 −19.9%p [−23.6, −16.1]이다. 미리 적어 둔 판정 기준인 두 task 효과의 차이는 +30.2%p [23.8, 36.8]로 충족했고, 같은 policy를 초기 상태 512개로 다시 실행했을 때도 +33.5%p [28.6, 38.4]였다.
- **Own residuals로 학습한 second call은 training demonstration을 외운 것처럼 행동한다.** Training demonstration에서는 draft 대비 arm pose error를 가장 많이 줄이지만(Tool-Hang 23–32%, Transport 43–56%), held-out demonstration에서는 오히려 늘린다(Tool-Hang 약 2%, Transport 약 19%). Held-out state가 training state에서 멀어질수록 Gaussian channel과의 격차도 커진다(Tool-Hang −1.3% → +19.8%, Transport +14.6% → +24.7%).
- **Task마다 방향이 갈리는 이유에 대한 해석:** demonstration이 state 공간을 덮는 밀도가 다르다. 가장 가까운 training state까지의 거리는 observation 좌표당 median 기준 Tool-Hang 0.039, Transport 0.170이다. 외운 correction은 robot이 training state 가까이 머무는 task에서만 쓸모가 있다고 보면 맞아떨어진다. 다만 이것은 사후 분석이고, 초기 상태가 training state에 가까운 rollout과 먼 rollout을 나눠 본 closed-loop 자료에서는 방향만 같았을 뿐 확인되지 않았다(Tool-Hang에서 가까운 쪽이 +5.3%p [−3.2, 13.7]).

Own residuals의 입력은 원 논문의 Residual Regression baseline과 같다. 원 논문은 두 call을 처음부터 함께 학습했을 때 Tool-Hang에서 Residual Regression 0.54, MIP 0.80을 보고한다. 여기서는 Gaussian channel로 학습한 policy의 first call을 고정하고 second call만 이어서 학습했으므로 직접 비교할 수는 없다.

## **5. Noise scale은 training demonstration에 fit하는 정도를 바꾼다**

MLP policy를 noise scale 0.025, 0.05, 0.1, 0.2, 0.4에서 seed 8개씩 처음부터 학습했다. Initialization과 minibatch는 noise scale 사이에 공유했고, Tool-Hang과 Transport는 policy마다 초기 상태 512개로 평가했다.

이 실험에서 미리 적어 둔 판정은 second call의 Jacobian에서 demonstration의 covariance를 복원할 수 있느냐였고, 충족하지 못했다. 아래는 같은 policy들을 두고 결과를 본 뒤에 한 분석이다.

![mip_second_call_noise_scale](/work-log/images/mip_second_call_noise_scale.png)
*왼쪽: noise scale별 success rate. 오른쪽: Tool-Hang policy 40개의 training demonstration arm pose error와 success rate*
{: .figure-caption}

| Task | Noise scale | Success rate | Error (train) | Error (held-out) |
| --- | ---: | ---: | ---: | ---: |
| Tool-Hang | 0.025 | 14.5% | 1.02 | 3.36 |
| | 0.05 | 30.9% | 0.86 | 3.20 |
| | 0.1 | 35.7% | 0.74 | 3.27 |
| | 0.2 | 48.5% | 0.22 | 3.45 |
| | 0.4 | 44.1% | 0.23 | 3.42 |
| Transport | 0.025 | 39.0% | 0.23 | 4.14 |
| | 0.05 | 48.5% | 0.11 | 4.26 |
| | 0.1 | 50.4% | 0.08 | 4.14 |
| | 0.2 | 56.1% | 0.06 | 4.11 |
| | 0.4 | 51.9% | 0.08 | 4.05 |

Error는 two-call 출력의 arm pose MSE이고 단위는 10⁻³이다.

- **Noise scale을 키우면 success rate가 오른다.** 0.025에서 0.2로 키우면 Tool-Hang은 14.5% → 48.5%, Transport는 39.0% → 56.1%다. 두 task 모두 MIP 기본값인 0.1보다 0.2에서 더 높았다.
- **같이 변하는 것은 training demonstration에 대한 error다.** 같은 구간에서 training error는 Tool-Hang 4.7배, Transport 3.6배 줄어드는데 held-out error는 거의 그대로다.
- **Tool-Hang에서는 training error가 개별 policy의 success rate 순위를 가른다.** Policy 40개 전체의 rank correlation이 −0.85이고, held-out error와는 +0.44로 방향이 반대다. 같은 noise scale 안의 seed 8개끼리만 보면 0.1 이하에서는 −0.88 ~ −0.95, 0.2 이상에서는 −0.24와 −0.40이고 평균은 −0.68이다.
- **Transport에서는 noise scale 사이의 차이만 가른다.** 40개 전체로는 −0.78이지만 같은 noise scale 안에서는 평균 −0.09다.
- **해석:** noise scale이 커질수록 second call의 입력은 expert action에 대한 정보를 덜 주고, network는 observation에 더 의존하면서 training demonstration을 더 강하게 fit한다. 4번 실험과 같은 축 위의 움직임으로 읽을 수 있다. 다만 fit이 success rate의 원인인지는 확인하지 못했다.

## **미리 정해 둔 판정 기준과 결과**

결과를 열기 전에 판정 기준을 적어 둔 것은 16건이다. 충족 5건, 방향이 반대로 나온 것 2건, 미충족 7건이고, 나머지 2건은 추정치만 보고했다. 본문에서 다루지 않은 실험도 섞여 있지만 빠짐없이 적어 둔다.

| 미리 적어 둔 예측 | 판정 | 수치 |
| --- | --- | --- |
| Own과 shuffled의 차이가 task마다 다르다 | **충족** | +30.2%p [23.8, 36.8] |
| 위 결과가 초기 상태 512개에서 재현된다 | **충족** | +33.5%p [28.6, 38.4] |
| 재현할 때 장비 사이의 초기 observation이 일치한다 | 미충족 | 일치하지 않음 |
| Tool-Hang에서 shuffled가 Gaussian보다 낮다 | 미충족 | −1.2%p [−5.2, 2.7] |
| Error가 낮은 policy가 success rate도 높다 | 반대 | 18쌍 중 2승 2무 14패 |
| 약 5 mm perturbation의 축 사이 대비 | **충족** | +13.3%p [8.9, 17.7] |
| 약 20 mm perturbation의 축 사이 대비 | 미충족 | +0.6%p [−2.9, 4.0] |
| Jacobian에서 covariance를 복원한다 | 미충족 | 거리 1.40, 1.43 (기준 0.40) |
| 위 법칙이 Can과 Square에서 재현된다 | 미충족 | 8개 group 중 7개 |
| Second call이 입력을 키우는 지점은 draft 위에 더 많다 | **충족** | 10개 조건 모두 |
| Noise의 방향별 배분이 success rate를 바꾼다 | 미충족 | +0.8%p [−2.9, 4.4] |
| 입력과 정답의 시점을 맞추면 held-out error가 준다 | 반대 | 세 task 모두 증가 |
| Transformer에서 second call의 평균 이득 | 추정치 | +3.8%p [1.2, 6.5] |
| Loss weight에 따른 이득의 차이 | 추정치 | −5.3%p [−12.0, 1.7] |
| Jacobian으로 draft error의 크기를 예측한다 | 미충족 | MLP 1/3, transformer 0/3 |
| 이론이 말하는 MSE 감소가 held-out에서 나온다 | **충족** | 세 task 모두 |

## **읽을 때 주의할 점과 한계**

### 이 결과가 말하지 않는 것

- **원 논문의 주장을 시험한 것이 아니다.** 원 논문의 주장은 MIP가 flow policy와 같은 성능을 낸다는 것이고, 이 연구는 flow policy와 비교하지 않았다.
- **"First call only"는 따로 학습한 regression policy가 아니다.** 같은 MIP network의 draft 출력이고, released weights에서는 81배 낮은 weight로 학습된 출력이다.
- **절대 success rate는 원 논문과 직접 비교할 수 없다.** 다시 학습한 transformer의 Tool-Hang success rate는 26%이고 원 논문은 0.80을 보고한다. Demonstration의 75%만 쓴 split, checkpoint selection 없는 마지막 weight, 새로운 초기 상태라는 차이가 있다.
- **Second call이 쓸모없다는 뜻이 아니다.** 4번 실험의 작은 MLP에서는 second call이 11–15%p를 올렸고, 공개 checkpoint를 쓴 초기 탐색에서는 Push-T에서 +21.4%p [16.6, 26.3]였다. 작게 나온 것은 원 논문과 같은 학습량으로 다시 학습한 transformer, 그것도 seed 3개에서다.

### 한계

- **Simulation과 state observation에 한정된 결과다.** Image observation이나 실제 robot에서는 확인하지 않았다.
- **4번과 5번 실험은 짧게 학습한 작은 MLP에서 했다.** Transformer에서는 training channel 실험을 반복하지 못했다.
- **Transformer 실험은 seed가 3개다.** 신뢰구간이 0을 벗어난 것은 세 task 평균과 Push-T뿐이다.
- **Gripper, memorization, fit에 대한 해석은 모두 사후 분석이다.** 특히 training demonstration에 대한 fit이 success rate를 정한다는 해석은 noise scale은 그대로 두고 fit만 바꾸는 실험을 해야 가릴 수 있는데, 그 실험은 하지 못했다.
- **Training error가 낮다고 좋은 policy인 것도 아니다.** Transport의 own residuals는 training error가 가장 낮고 success rate도 가장 낮다. Tool-Hang에서 own residuals가 왜 가장 좋은지도 설명하지 못했다.
- **Gripper의 부호만 실행된다는 것은 이 simulator의 기본 gripper에 한정된 이야기다.** Gripper가 없는 Push-T에서도 demonstration error는 policy를 고르지 못했으므로, gripper는 여러 원인 중 하나다.
- **판정 기준 다수가 앞선 결과를 본 뒤 몇 시간 안에 만들어졌다.** 미리 적어 둔 예측 중 여럿이 틀렸다는 점도 위 표에 그대로 남아 있다.

## **정리**

MIP의 second call은 결국 expert action의 조건부 평균을 학습한 것이고, 학습 때 어떤 입력을 받았느냐에 따라 처음 보는 state에도 통하는 correction이 되기도 하고 training demonstration을 외운 것이 되기도 한다. 원 논문과 같은 학습량으로 다시 학습한 transformer에서 second call이 더한 success rate는 몇 %p였고, action에서 바꾸는 것의 대부분은 robot이 이미 부호를 맞게 갖고 있던 gripper 값이었다.

Two-call policy를 쓰기 전에 확인해 볼 만한 것은 세 가지다.

1. First call만으로 실행했을 때의 success rate를 같이 잰다.
2. 두 call의 loss weight를 같게 두고 비교한다.
3. Demonstration error는 gripper와 arm pose로 나눠서 본다.

{% comment %}{% include comments.html %}{% endcomment %}
