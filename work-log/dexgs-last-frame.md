---
layout: bilingual-post
title: "DexGS and the Last Frame of a Grasp"
title_ko: "DexGS에서 물체를 쥐는 마지막 한 프레임"
nav_exclude: true
section: work-log
date: 2026-12-14
tags:
  - Korean
  - English
  - Personal Research
language: en
summary: "I checked where joint limits were exceeded in DexGS and why bringing a fingertip closer to its target could make a phone slip."
summary_ko: "DexGS에서 관절 한계를 넘긴 순간을 추적하고, 손끝을 목표에 더 가깝게 옮겼을 때 휴대전화가 미끄러진 이유를 살펴봤다."
comments: true
comment_id: "work-log-dexgs-last-frame"
permalink: /work-log/dexgs-last-frame/
---

<aside class="series-preface" markdown="1">

- **Paper examined**　[DexGS: Learning Dynamic Dexterous Grasping via Large-Scale Reverse Trajectory Pre-Training](https://arxiv.org/abs/2612.18062v1) (Zhao et al., 2026, arXiv v1)
- **Paper brief**　[My write-up in Papers](/paper/p/2612.18062/) covers reverse trajectory synthesis and the experiments with DexGS pretraining and RealDex fine-tuning.
- **Released code**　I used the authors’ [wmtlab/DexGS](https://github.com/wmtlab/DexGS/tree/2549bec13f43956063550eb6a257aa259d9b92c1) and [released trajectories](https://huggingface.co/datasets/fffffq00/DexGS/tree/fe3e53b2297b1647d52021892ea99abdaf74f01c).
- **Period**　Started 2026-12-14. I update this personal research log as I test each finding. It has not been peer reviewed.
- **Scope**　I inspected public joint states, trained small linear predictors and ran my own MuJoCo contact tests. I did not retrain MotionNet or test a physical robot.
- **Compute**　One local Mac mini M4 32GB. I limited numerical libraries to one CPU thread and ran the simulations sequentially at low priority. I used no GPU or paid cloud compute.

</aside>

## **Key Takeaways**

<aside class="content-summary" markdown="1">

I brought the fingertips of a hand holding a model phone closer to their targets. The error fell from **3.44 mm to 0.01 mm**. The middle link of the thumb lost contact, and the phone drifted **121.10 mm** instead of **0.38 mm**.

I came across this example while checking the last frame of a DexGS grasp in forward time. Across 53 sampled objects, **0.067% of saved states** exceeded a published joint limit by more than 5°. Counting each grasp just once put that figure at **8.94%**.

I tested 515 affected grasps on 22 other objects. With the hand fixed, **67** passed my overlap and drift checks after clipping the joints, **42** after restoring fingertip positions, and **163** after adjusting contacts on individual fingers. The gain for contact adjustment over clipping shrank from **18.64 to 3.88 percentage points** when I let the joints yield under load. These counts do not measure robot grasp success.

I tried a smaller correction. **53 out of 440** passed both before and after. Seven grasps dropped out and seven others took their place. I went back to the force readings on the 46 that held both times.

In a [second test on 36 new objects](#force-budget-en), even choosing with the benefit of hindsight left me six grasps short. I needed 45 of the original passes to survive with at least a 20% drop in peak force. Only 39 had that option among the three commands I had tested.

[With the same number of choices](#equal-budget-en), the first rule to meet all three targets at the original friction used **0%, 50% and 75%** correction. It kept 79 of the 81 original passes out of 480 attempts. The median paired reduction in peak force on those 79 was **21.7%**. On the more slippery surface, retention fell below 95%.

</aside>

## **Why check the last pose separately?**

Start with a hand already holding an object. Open the fingers and move the hand away several times along different paths. Play those motions backward and the hand approaches from several directions, ending in the same grasp every time. That is the idea behind the Reverse Trajectory Strategy in DexGS. It gives the hand many ways to approach an object. It also reuses the same grasp.

One result in the [discussion of Table III on page 5](https://arxiv.org/pdf/2612.18062v1#page=5) caught my attention. For retained trajectories on unseen RealDex objects, the authors measured the fraction of joints within 5% of their limits in each frame, then averaged over frames. They called this the Extreme Joint Proximity Rate (EJPR). It was 67.9% for the forward policy and 23.3% for the reverse policy.

I wanted to know what happened at the instant the hand closed. Suppose a joint stayed in range for 130 frames and crossed its limit only in the last one. How visible would that be in a trajectory average? On [page 7](https://arxiv.org/pdf/2612.18062v1#page=7), the authors describe repeating the final pose to teach the model to stop. That gives this one frame a distinct role in training.

I checked whether **any of 24 joints was more than 5° outside its published range**. I chose five degrees as an absolute tolerance. The 5% in EJPR measures proximity relative to a joint’s range. My sample also comes from the released DexGS trajectories, while the paper uses RealDex evaluation objects for Table III. My test cannot establish which policy would win that comparison.

## **How many times should one grasp count?**

### Getting the order right

In the [released file format](https://huggingface.co/datasets/fffffq00/DexGS/blob/fe3e53b2297b1647d52021892ea99abdaf74f01c/README.md), the first row of `qpos` is the last grasp pose in forward time. The separate `final_qpos` is at the far end of the retreat. I counted both arrays. For each joint, I measured the angular distance outside its allowed interval, assigning zero inside the interval. I took the largest distance in each state and converted it to degrees.

My first three objects were a bottle, a bowl and a phone. Of 658 grasps, 88 crossed the 5° threshold. I left all three objects out of the next two sets.

- **53 objects for the joint audit.** I took one object from each of the 53 compressed archives. After excluding the demo meshes and two categories selected in advance, I chose the file with the smallest SHA-256 hash of its path in each archive. Objects in the full release did not have equal sampling probabilities.
- **30 objects for contact tests.** For these I could match the released trajectories to both collision meshes and seed grasps in the authors’ repository. I sorted them by path hash. I used the first eight to develop the method and recorded the comparisons and code hashes before evaluating the other 22.

![Across 53 objects all exceedances occurred at the grasp endpoint. The percentages change when counting states, paths and unique grasps.](/work-log/images/dexgs_endpoint.png)
*The plot shows the last seven steps. I checked every earlier state as well. On the right, the second line counts each approach once. The third counts each grasp once within its object.*
{: .figure-caption}

I checked 6,877,026 states from 51,792 paths on those 53 objects. **All 4,574 exceedances occurred at the grasp endpoint.** Collapsing paths with the same object and `grasp_idx` left 1,167 affected grasps out of 13,058. The count was 2,327 above 1° and 523 above 10°.

| Objects | Paths | Unique grasps | Grasps exceeding 5° | Earlier states exceeding 5° |
|---|---:|---:|---:|---:|
| 53 for the audit | 51,792 | 13,058 | 1,167 (8.94%) | 0 |
| 8 for development | 7,573 | 1,915 | 166 (8.67%) | 0 |
| 22 held out | 22,171 | 5,574 | 515 (9.24%) | 0 |

### The values were there before the reverse policy moved

I reordered the joints in the [released seed file](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/demo/dexgraspnet_shadow_demo.pt) using the authors’ [initialization code](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/tasks/reverse_grasp.py#L87-L102) and looked up the limits by name in the [URDF](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/assets/shadowhand/shadowhand.urdf). For **all 7,489 unique grasps** on those 30 objects, all 24 angles matched the first saved row exactly. This included all 681 grasps over the threshold. In 393 of them, the largest excess was below the lower limit of `rh_THJ1`, the thumb’s distal joint.

[Pages 3 and 4](https://arxiv.org/pdf/2612.18062v1#page=3) describe a penalty for exceeding joint limits and a force filter. The timing matters. The [recorder](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/rollout/env.py#L152-L168) saves joint angles **before** the action and contact forces **after** it in the same row. The first force entry alone cannot tell us the load in the initial pose.

This traces the values to the released seeds. I cannot separate a possible effect of the original [DexGraspNet](https://arxiv.org/abs/2210.02697) optimization from conversion between hand models. The authors also clip commands to the joint limits in their hardware controller, as shown in [Equation 4 on page 6](https://arxiv.org/pdf/2612.18062v1#page=6).

## **What happens when a model learns the last pose repeatedly?**

I expected repetition to amplify the effect of a single out-of-range target. To test that cheaply, I took the last 16 observations before each grasp on every path in the 53-object set. I trained a linear predictor of the change in the 22 finger joints eight steps ahead. Its inputs were the current angles and their change over the previous step. I clipped the observed angles to the joint limits in every condition. The model saw neither the object nor the wrist pose.

Suppose the hand will finish its grasp one step from now. What should the eighth prediction target be? I could keep repeating the last pose, or mask out that example for the eighth prediction because I had only one step of future observations. I tried each option with both raw and clipped targets, giving four models.

![Predictions exceeding joint limits and fingertip error after clipping, by time to grasp for 5,574 held-out grasps.](/work-log/images/dexgs_student.png)
*Left, the number of predictions more than 5° out of range before clipping the output, for the two models trained with repetition. Right, the median error after clipping the output, for the two models trained on clipped targets. I used the largest of the five fingertip distances to the clipped endpoint for each grasp.*
{: .figure-caption}

I had selected **eight steps to go** as the primary comparison. With repetition, clipping the training targets reduced the count of out-of-range predictions from 25 to 19 out of 5,574. Median fingertip error was almost unchanged at 16.51 and 16.50 mm. I expected a bigger effect.

With **one step to go**, the same change brought the count down from 739 to 347. Yet after clipping the outputs, the errors were 10.02 and 9.95 mm. The raw predictions could change substantially in how often they crossed the limit while the usable fingertip positions barely changed.

Removing the repeated targets had its own cost. With clipped supervision, masking improved the error eight steps out from 16.50 to 12.72 mm. One step out, it got worse, from 9.95 to 45.84 mm. The masked model never saw those late inputs during training and had fewer examples overall. This diagnostic cannot tell us what happens to MotionNet or the original stopping rule.

## **Does bringing the fingertips back restore the grasp?**

### Choosing what to restore

If a joint would have to move past its limit to reach the target, I can stop it at the limit and move the other joints to put the fingertips back. This inverse kinematics (IK) correction looked promising on the first three objects. I wanted a second measurement of what the hand could hold.

I scaled the [authors’ convex object parts](https://github.com/wmtlab/DexGS/tree/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/demo/meshdata) using the scale of each grasp. I built the hand from the published Shadow Hand collision shapes. In MuJoCo 4.1.0 I fixed the hand and let the object move freely. I started the object from rest six times, applying gravity along each positive and negative coordinate axis in turn. I counted a pass only when both conditions held.

1. The deepest initial overlap of any hand and object collision shapes was **at most 3 mm**.
2. In all six runs, the object frame origin was **within 10 mm** of its starting point **after 0.2 seconds**.

The first test penalizes grasps that drive the fingers deep into the object. The second catches apparent contact that slips under load. I chose both thresholds for this study. The [SAPIEN evaluation on pages 5 and 6](https://arxiv.org/pdf/2612.18062v1#page=5) uses different physics, hand control and penetration criteria.

### A surprise on 166 development grasps

Clipping alone gave a median fingertip error of 5.64 mm and 20 passes. Fingertip IK reduced the error to 1.13 mm and the pass count fell to 10. Adding tip orientation brought it back to 19. Letting the object settle for 24 milliseconds with gravity off, then moving the hand to match the resulting relative pose, gave 22.

I changed what the solver tried to match. For each finger I looked within 10 mm of the object for the closest point or the deepest overlap. A middle link could qualify just as well as the fingertip. I adjusted the joints and translated the hand to move each selected surface slightly into the object while relieving excessive overlap elsewhere.

In this soft contact model, a little overlap can generate a reaction force. With target overlaps of 0, 1 and 2 mm, the counts were 2, 41 and 40. I chose **1 mm** for the held-out comparison. This is a simulation parameter. It provides no calibrated distance or force target for a physical hand.

### How the thumb lost a phone

![The same cross-section through a thumb middle link and the phone. Clipping leaves 0.40 mm overlap, fingertip IK opens a 0.93 mm gap, and contact adjustment restores a 1.00 mm overlap.](/work-log/images/dexgs_thumb.png)
*I chose this example after seeing the results. The slices cut through the thumb’s middle collision shape and the phone edge in the same plane for grasp 37 of `core-cellphone-30ef…`. The numbers give the nearest surface gap or overlap measured in 3D.*
{: .figure-caption}

The distal thumb joint was bent to about −22.2°. Stopping it at the published lower bound of −15° left a fingertip error of 3.44 mm and about 0.40 mm of overlap between the middle link and the phone edge. Moving other thumb joints to put the fingertip within 0.01 mm of its target opened a 0.93 mm gap at that edge. Four fingers in contact became three. The worst final displacement across the six directions went from 0.38 to 121.10 mm.

Adjusting contacts gave the largest fingertip error of the three, 4.64 mm, but only 1.01 mm of drift. All three poses failed a separate check on reaching them within 50 milliseconds of the previous pose. The cross-section illustrates what happens at the target itself.

## **Results on 22 held-out objects**

I tested the same corrections on the 515 grasps over the threshold out of 5,574 unique grasps. When several paths reached one grasp, I used the lowest surviving rollout ID. Here the reference is the fingertip positions in the **raw grasp**, whereas the linear prediction experiment used the clipped grasp. Every pass count is out of 515.

| Target pose | Median tip error | Overlap pass | Drift pass | Both |
|---|---:|---:|---:|---:|
| Stop one frame early | 15.12 mm | 317 | 29 | 8 |
| Joint clipping | 5.82 mm | 283 | 116 | 67 |
| Fingertip IK | 1.18 mm | 309 | 83 | 42 |
| Tip position and orientation IK | 3.05 mm | 293 | 109 | 59 |
| Add 0.04 rad of flexion | 7.44 mm | 13 | 137 | 4 |
| Target 0 mm of overlap | 7.50 mm | 390 | 55 | 28 |
| Target 1 mm, hand base fixed | 8.34 mm | 348 | 175 | 136 |
| **Target 1 mm** | **7.94 mm** | **390** | **198** | **163** |
| Target 2 mm | 8.82 mm | 383 | 208 | 169 |

Fingertip IK reduced the fingertip error in **508 of 515** cases. Yet it lost thumb contact in 143 cases where clipping had kept it, and gained it in none. Of the 30 grasps that passed after clipping and failed after IK, 26 lost thumb contact. Other contacts could change too, so this does not isolate the thumb as the sole cause.

The 1 mm correction **gained 97 passes and lost one**. The pass rate rose from 13.01% to 31.65%, a gain of **18.64 percentage points**. I resampled the 22 objects with replacement 10,000 times, keeping methods paired on the same grasps. The 95% percentile interval for the gain was +14.35 to +23.14 points. Giving each object equal weight gave a mean gain of 17.46 points. Twenty objects improved and two tied. These intervals reflect variation among the selected objects.

The largest count in this table is 169 at 2 mm. Tightening the overlap limit to 2 mm reverses the order, with 151 passes for the 1 mm target and 84 for the 2 mm target. I kept the original 1 mm choice. It beat clipping under all nine combinations of overlap limits of 2, 3 and 5 mm and drift limits of 5, 10 and 20 mm.

## **Where does the result hold up?**

### The ranking changes when the fingers yield

A perfectly fixed hand can support an object with a small overlap. I built a second model in which 22 finger joints could yield under load. The hand base and the wrist joints stayed fixed. I reset the object pose and velocity at each step while ramping from the previous finger angles to the target over 50 milliseconds, then waited another 150 milliseconds. I released the object and applied its mass times gravitational acceleration in six directions, one run per direction. I measured overlap just before release and drift 0.2 seconds later.

| Method | Fixed hand | Joint servos | Servos with a per-link force limit |
|---|---:|---:|---:|
| Joint clipping | 67 | 24 | 19 |
| Fingertip IK | 42 | 14 | 11 |
| Curl by 0.04 rad | 4 | 55 | 22 |
| Curl by 0.08 rad | 2 | 51 | 6 |
| **Target 1 mm** | **163** | **44** | **38** |
| Target 2 mm | 169 | 80 | 53 |
| Velocity extrapolation | 0 | 40 | 0 |

The gain over clipping for the 1 mm adjustment fell from 18.64 to **3.88 percentage points**. The object-level 95% interval was +1.67 to +6.12 points. Simply curling the fingers by another 0.04 rad gave 55 passes, beating the 44 for the 1 mm adjustment. The ranking reversed when I also required the magnitude of the summed contact force on each link to stay at or below 10 N just before release. The counts were then 22 and 38. This checks a single instant. The authors screen forces across the trajectory.

![Pass counts for the same grasps with a fixed hand, joint servos and an additional force limit.](/work-log/images/dexgs_load.png)
*A grasp that holds with fixed links can loosen when the joints yield. Curling all the fingers further can help retention at the cost of greater contact forces.*
{: .figure-caption}

For extrapolation, I adapted [Equations 2–4 on page 6](https://arxiv.org/pdf/2612.18062v1#page=6). I took five increments preceding the endpoint, multiplied the mean absolute increment of each joint by its majority sign and by eight, added that to the clipped target, and clipped again. The released sequence runs at 20 Hz. The authors command their hardware at 5 Hz and use a detected plateau and the preceding model prediction chunk. Applying this formula directly to recorded states changes the inputs and the timing. In their [hardware experiment](https://arxiv.org/pdf/2612.18062v1#page=7), the authors report 2 successes in 15 attempts with extrapolation off and 11 in 15 with a horizon of eight.

### The improvement was larger on grasps already close to the allowed range

The most informative control was a second group of 515 grasps with an excess of 1° or less. I drew as many of these at random on each object as it had grasps over the 5° threshold. With the hand fixed, **226** passed after clipping and **352** after the 1 mm adjustment. The gain of 24.47 points exceeded the gain in the group over 5°.

That changed my interpretation. The correction also helped grasps that barely crossed a limit or stayed within range. **The presence of out-of-range seeds and the benefit of adjusting contacts need separate explanations.** I matched counts per object but did not match grasp direction or object scale. The difference in baseline pass rates cannot isolate the causal effect of crossing a joint limit either.

### Lower friction and time to reach the last pose

When I reduced friction from 0.8 to 0.4, the fixed-hand pass counts for the affected grasps fell to 30 for clipping, 21 for fingertip IK and 82 for contact adjustment. The gain over clipping was 10.10 points.

I also divided the required travel of each joint by its URDF speed limit and took the longest time. Requiring this lower bound to fit within 50 milliseconds, along with both contact checks, left 64 passes for clipping, 36 for IK and 139 for contact adjustment. This leaves out base motion and acceleration. The authors’ [simulator settings](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/robots/config.py#L68-L93) define different speed limits. This check is relevant when transferring targets to another controller.

## **Does it help on predicted poses?**

So far I had known the joint angles the hand was meant to reach. In use, a model predicts them. I added two experiments after the primary evaluation. Both are exploratory and were designed with the earlier results in view.

First I fed the linear predictions to the hand with joint servos. I chose the one-step-to-go setting, where the label effect had been largest. On each of the 22 objects I took ten grasps over by more than 5° and ten within 1° of the allowed interval. The former were a subset of the earlier cases. The latter were separate from the earlier contact control. I predicted only finger angles and supplied the true target base position and orientation. The object shape and scale were known. This leaves approach planning and perception outside the test.

| Source of finger angles | More than 5°, 220 | ≤1° group, 220 | Both groups, 440 | Also within 10 N |
|---|---:|---:|---:|---:|
| Keep previous angles | 2 | 0 | 2 | 2 |
| Raw training targets, clip output | 18 | 32 | 50 | 10 |
| Clipped training targets, clip output | 19 | 34 | **53** | **12** |
| Add 0.04 rad of flexion to that prediction | 18 | 28 | 46 | 6 |
| Add the 1 mm contact adjustment to that prediction | 25 | 27 | **52** | **38** |

Counting only overlap and drift gave **53 passes before adjustment and 52 after**. There were 34 gains and 35 losses, a change of −0.23 percentage points with an object-level 95% interval of −4.55 to +4.32. The improvement I saw on known targets did not carry over to the predictions on this measure.

Adding a 10 N limit per link gave **12 passes before and 38 after**. There were 34 gains and eight losses, a change of +5.91 points with a 95% interval of +3.18 to +9.09. The gap narrowed to 35 versus 46 at 20 N. At 50 N the counts were 53 and 49.

![Counts of predicted poses passing both tests and a range of per-link force limits, with and without contact adjustment.](/work-log/images/dexgs_predictions.png)
*I rescored the same predictions. I had chosen 10 N earlier with the authors’ filter in mind. These runs cannot establish a safe force limit for a particular object or a physical hand.*
{: .figure-caption}

This was the comparison that changed what I would measure next. The same adjustment looks different when the aim is to hold the object with limited force. On a physical hand I would record **how much force each finger carries throughout the lift** alongside whether the lift succeeds.

### Can the contacts balance the load without simulating motion?

For the second exploratory check I returned to the 515 known grasp targets. I used linear programming to ask whether the contacts could supply forces that balance the object’s weight in each of the six directions while producing zero net torque about its center of mass. I approximated each friction cone with eight rays at friction 0.8 and limited the sum of normal forces on each link to 10 N. That constraint differs from the net force check above.

Using only contacts at zero gap or overlap, **160** passed after clipping, **108** after fingertip IK and **237** after the 1 mm adjustment. Optimistically including points up to 1 mm away gave 259, 197 and 291. I applied no penetration cutoff in this calculation. The ordering survived a different force solver, but both tests share the same collision geometry. Finding a possible distribution of forces says little about whether the controller will produce it.

## **Details for interpreting the experiments**

- **Learning and sampling**　I fit only the eighth output using ridge regression on angles in radians, with a penalty of 0.0001 on the weights and an unpenalized intercept. On the 53 training objects, both conditions saw inputs 8 to 16 steps before the end. Only repetition included inputs 1 to 7 steps before the end. For the predicted-pose experiment I took the ten smallest hashes of object ID and grasp number in each group on each object.
- **Position and contact corrections**　Fingertip IK held the hand base fixed and made eight damped least-squares updates. For the contact adjustment I linearized distance changes along surface normals and solved six times. I added a term to relieve overlaps above 1.8 mm at other points. Each joint stayed within 0.15 rad of the clipped angle. Base translation was limited to 4 mm, with a median of 1.08 mm over the 515 grasps.
- **Simulation**　I used a 2 ms time step, an assumed density of 800 kg/m³ for each convex object part, a default friction coefficient of 0.8, an elliptic friction cone and MuJoCo `solref="0.008 1"`. The second hand used a position gain of 8 N·m/rad, damping of 0.16 N·m·s/rad and actuator torque limits of ±0.8 N·m. These parameters were not calibrated to hardware. I omitted hand self-collisions, tendon coupling, the arm, the table and tactile feedback. The pass criteria omit object rotation, peak excursion and peak force over the motion.
- **Uncertainty**　I used seed `261218062` for the object bootstrap and froze the primary comparisons and code at 16:02 Korea time on 2026-12-14. This was a local record without public preregistration. I chose the example after evaluation, and intervals from the additional experiments are descriptive. The 83 HDF5 files totaled about 1.10 GB. The largest peak resident set among the main evaluation processes was about 262 MiB.

## **What can I claim?**

[GraspADMM](https://arxiv.org/abs/2603.13832) addresses geometric constraints and force stability in grasp synthesis. [Unified Grasp Planning](https://arxiv.org/abs/2612.14616) refines grasps around an object for execution by a mounted manipulator. Contact adjustment alone is a weak basis for claiming a new grasp algorithm.

Two findings stood up to the checks here. I traced the need to **audit the endpoint once per grasp** in reversed data all the way back to the seed file. I also found a case for measuring **fingertip error, retention under load and the forces involved** separately. What surprised me most was that the adjusted predictions passed one fewer trial out of 440 yet passed 26 more trials with the 10 N criterion.

A broader claim needs another trajectory dataset and hand model, predictions from a full policy and measured forces. On new objects, I would want to match object drift and ask whether contact forces still fall throughout the lift. Further tuning on the same example meshes with the same contact model cannot answer that question.

## **Can the same grasps survive with less force?**

On December 14 I went back to the 440 predictions. With the full correction, the pass count had barely moved, from 53 to 52. Only **18 of the original 53 grasps** still passed. I wanted to know whether I could make those same fingers press less without letting the object go.

I kept the predictor and the controller fixed. I applied a quarter of the calculated change to each joint target and to the translation of the base of the hand. The quarter refers to a change in pose. I gave the controller no target force.

I also changed when I measured force. In the earlier table I took one reading just before removing the support. This time, every 2 ms from release through 200 ms, I summed the contact force vectors on each hand link. I took the largest magnitude across links, times and the six loading directions. A small value can simply mean the hand let go. I therefore compared peaks on matching grasp IDs that passed under both commands, and counted every loss separately.

| Sample | Passes before → after | Kept / lost / gained | Lower peak among kept | Median peak among kept |
| --- | ---: | ---: | ---: | ---: |
| Original 440 | 53 → 53 | 46 / 7 / 7 | 39 of 46 | 17.19 → 14.58 N |
| Additional 440 | 72 → 82 | 62 / 10 / 20 | 54 of 62 | 19.21 → 16.41 N |

The second sample used the same 22 objects. I excluded every grasp ID used in the earlier physics tests and took 20 per object in hash order, all within 1° of the joint limits. I kept the quarter correction unchanged. The change in pass rate was 0.00 percentage points in the first sample and +2.27 in the second. Resampling whole objects gave descriptive 95% intervals of −1.82 to +1.82 and +0.23 to +4.55 points. I had set no equivalence margin.

![Each point compares the same grasp under the baseline and the quarter correction. Green points below the diagonal had a lower peak.](/work-log/images/dexgs_paired_force.png)
*Subtracting within each retained grasp first, the median change was −1.95 N in the original sample and −2.05 N in the additional sample. The two panels have different sampling rules.*
{: .figure-caption}

A force ceiling tells another part of the story. Counting all 440 trials in each sample, the number that held the object and stayed within 10 N for the entire load test went from **4 to 10** and **13 to 17**. With just the reading at release the counts were 12 to 18 and 25 to 28. In the first sample the largest peak among passes rose from 44.98 to 54.33 N. A lower median left a reason to look at the worst cases.

### Did the thumb explain the losses?

The phone suggested an obvious explanation. I went through the 17 lost grasps. In 16 the object moved more than 10 mm. In one the hand started more than 3 mm inside the surface. I counted thumb contact if at least one thumb link carried a resultant above 0.05 N at release. Only **2 of the 17** lost that contact. So did **25 of the 108** that continued to pass. This check cannot say what happened to the thumb later in the motion.

In 11 of the 17 losses, the object moved **less** in the first 16 ms with the correction. That led me to ask whether the initial motion was settling or still growing. I used these 880 cases to develop the next comparison. The two paired runs and the replay of the original 18 shared passes took about six minutes on the same Mac mini. The largest of those processes used 245 MiB of resident memory.

## **Could a perfect choice have been enough?**
{: #force-budget-en }

I thought I needed a better way to decide when to ease the grip. The next test gave me a way to check that assumption. Before trying to improve the decision, I could count how often the hand had **any command worth choosing**.

### A fresh set of objects

I picked three objects from each of 12 everyday categories, including bowls, mugs, books and remotes. I excluded the object IDs in the earlier training, development and evaluation sets. I read the collision meshes for these objects from the [DexGraspNet](https://github.com/PKU-EPIC/DexGraspNet) archive distributed with [DexGrasp Anything](https://huggingface.co/datasets/GaussionZhong/DexGrasp-Anything/tree/b9277b4ea0051a9f969c6fc7fac6f44cf57185b2). For all 30 objects in the earlier example set, the mesh sizes and CRC checksums agreed across the two releases. All 66 meshes used across the two stages had distinct file hashes.

I took 20 grasps per new object in hash order, without looking at how far the reference exceeded a joint limit. This gave **720 grasps on 36 new objects**. The same linear model predicted the last finger command. As before, I supplied the object mesh, scale and target hand base pose. The test starts with the hand already around the object. It leaves approach, lifting and real hardware open.

I set three goals for this round before running the new panel. Keep the total number of passes at least as high, retain at least **95% of the original passes** and reduce peak force by a median of at least **20%** on those retained grasps. For each pair I divided the drop in peak force by its own baseline peak. A positive percentage in the table means less force. These are research targets I chose for this test.

### What could I tell in 40 ms?

For each grasp I gave the selector three commands. It could keep the original prediction, take a quarter of the correction or take all of it. For the cheapest comparison I picked the lowest force at support removal among poses within the 3 mm overlap limit.

For the other three rules I simulated all three commands under six load directions for 40 ms each. I kept the same overlap limit, then tried three ways of deciding whether motion would stay within 10 mm.

- **Position at 40 ms** used the largest displacement at that instant.
- **Linear projection** took the displacement vector at 40 ms and added eight times the change from 20 to 40 ms. Eight such intervals remained. I used the largest projected distance over the six directions.
- **Opposite loads** compared that last 20 ms of motion under opposite loads. If the object moved the same way in both runs, the difference canceled that part. I took half the largest difference in motion vectors over the three pairs, multiplied it by eight and added the largest 40 ms displacement.

Each rule picked the eligible command with the lowest peak force so far. If no command qualified, I kept the baseline. I saved every choice before running a separate 200 ms evaluation. The preview and the first 40 ms of this evaluation share the same simulator and parameters. A real hand would have to estimate those conditions.

| Rule | Passes / 720 | Kept / 93 | Lost / gained | Median reduction on kept | Also within 10 N |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline | 93 | 93 | 0 / 0 | — | 17 |
| Quarter correction | 99 | 85 | 8 / 14 | 14.0% | 24 |
| Full correction | 61 | 31 | 62 / 30 | 59.9% | 41 |
| Force at release | 70 | 45 | 48 / 25 | 27.3% | 42 |
| Position at 40 ms | 73 | 45 | 48 / 28 | 27.3% | 46 |
| Linear projection | **111** | **87** | 6 / 24 | 0.0% | 49 |
| Opposite loads | 107 | 80 | 13 / 27 | 13.2% | **54** |

The projection kept the original command on 644 of 720 trials. Among its 87 retained passes, force fell in 42, stayed the same in 44 and rose in one. That explains how **111 passes** could coexist with a **zero median reduction**. The opposite-load rule found the most passes under 10 N but gave up 13 of the original 93. The largest peak on a passing grasp was 106.85 N for the baseline and 57.46 N for both of these rules.

On this panel the difference in pass rate from baseline was +2.50 percentage points for linear projection and +1.94 for opposite loads. Their respective 95% intervals were +1.39 to +3.61 and +0.83 to +3.06 points. I resampled the three whole objects within each category 10,000 times, keeping all methods paired. These are small groups. With an additional limit of 15° on final rotation in every direction, the counts were 90 for the baseline, 108 for projection and 102 for opposite loads.

### What changes if the surface is more slippery?

I kept the choices I had saved at a friction coefficient of 0.8 and lowered the simulated coefficient to 0.55. The baseline now passed **60** of the 720 trials. The quarter correction also passed 60 but traded nine previous passes for nine new ones. Linear projection passed **64**, keeping 51. Opposite loads passed **56**, keeping 42. The difference from baseline for opposite loads went from +1.94 points to −0.56 points, with a 95% interval of −1.81 to +0.56 at the lower friction. The direction of the point estimate reversed, and the interval spans zero.

If the peak also had to stay within 10 N, the baseline passed 13, projection 32 and opposite loads **34**. Changing the scoring question changed the ranking. In particular, I could not use the 34 low-force passes as evidence that the original grasps had survived.

![Baseline passes retained, new passes gained and earlier passes lost at two friction coefficients on the same set of 720 grasps.](/work-log/images/dexgs_retention.png)
*The blue part counts original passes still held. Green counts new passes. Each panel uses the baseline measured at its own friction. The commands selected at 0.8 were unchanged at 0.55.*
{: .figure-caption}

### How far could the three commands possibly go?

After scoring, I let myself look at the answers. For every original pass, I discarded alternatives that failed and took the lowest peak force left. This gives an upper bound on what any selector could do with these three commands on these particular grasps.

To retain 95% of 93, I needed to keep at least **89**. For the median reduction on 89 grasps to reach 20%, at least **45** needed a passing option with that reduction. I counted **39**. Even if I could give up the four least promising grasps, the best possible median was **17.68%**. Choosing another threshold for the same three commands could not close that gap.

I then tried three more commands on the original passes only. Two used 50% and 75% of the same correction. For the third I left the base of the hand alone. I measured where the finger joints settled against the supported object in the original simulation and moved each joint target a quarter of the way back toward that angle.

The intermediate poses alone raised the number with a qualifying option from **39 to 55**. Adding the last command raised it to **62 of 93**. With at least 89 retained, the best attainable median rose from 17.68% to 33.12%. The lower-friction test had 60 baseline passes. Among those, the number with a qualifying option rose from 21 to 42.

I tried one stricter check. The baseline held **58 of the same grasps at both friction settings**. I required a single command for each grasp to keep it and reduce its peak by at least 20% at both settings. Of those 58, the number with such a command grew from **16 to 33 to 36**. For each command I took the smaller of its two reductions. Keeping at least 56 grasps, the best median of these reductions rose from 9.65% with three commands to 31.04% with six.

![Counts of grasps for which the tested commands could preserve the grasp and reduce peak force by 20 percent, at one friction or simultaneously at both.](/work-log/images/dexgs_options.png)
*I used the outcomes to choose a different command for each grasp. The additional candidates were evaluated only on the original passes at each friction. This test tells me which choices were available. It cannot tell me the pass rate of a six-command controller over all 720 grasps.*
{: .figure-caption}

None of the rules I fixed before scoring met all three goals on these 720 grasps.

## **If I could try only three commands**
{: #equal-budget-en }

Doubling the number of choices makes it easier to find a good command in hindsight. Would the spacing matter if I could try only three?

I picked two new objects in each of 12 household categories and 20 grasps per object, giving **480 grasps on 24 objects**. I called the full correction toward the 1 mm contact target 100%. Set A contained the original pose and corrections of 25% and 100%. Set B contained the original and corrections of 50% and 75%. A 50% correction put both the finger targets and the hand base halfway between the original and corrected poses.

### One command for both surfaces

The original passed at friction coefficients of 0.8 and 0.55 on **48 of the same grasps**. I checked whether a single command could keep each grasp and cut its peak force by at least 20% at each friction. This calculation uses the final outcomes.

Fourteen grasps had such a command in both sets, one only in A and eleven only in B. With the same number of choices, the count rose from **15 to 25**. The difference was 20.8 percentage points. A 95% interval ran from 10.8 to 31.3 points across 10,000 paired bootstrap samples. I drew two objects with replacement within each category and kept all grasps on each object together. Only 20 objects contributed to those 48 passes, so the size of the effect on new categories remains uncertain.

Keeping **all 48**, the best median of the smaller saving across surfaces was 10.81% in A and 22.18% in B. If I could freely omit the two least promising cases and retain at least 46, the upper bounds rose to 11.94% and 23.81%.

### Choosing before seeing the outcome

At friction 0.8 I projected the first 40 ms of motion in a straight line and picked the eligible command with the smallest peak force in that window. I saved all choices and hashed the files before starting the 200 ms tests. I kept the same commands at lower friction.

I added one more comparison while scoring A and B, before opening their results. Set C kept the pose fixed and offered position gains of 8, 6 or 4. A lower gain makes the actuator respond more softly to a given joint error. C offered a qualifying command for 17 grasps across both surfaces. All three sets used three previews each. C was an additional test on the same objects.

| Friction | Set | Pass / 480 | Retained | Lost / New | Median reduction | Pass at ≤10 N |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 0.80 | A | 89 | 77 / 81 | 4 / 12 | 0.0% | 36 |
| 0.80 | B | 90 | 79 / 81 | 2 / 11 | 21.7% | 39 |
| 0.80 | C | 80 | 80 / 81 | 1 / 0 | 0.0% | 19 |
| 0.55 | A | 55 | 41 / 48 | 7 / 14 | 9.7% | 33 |
| 0.55 | B | 61 | 44 / 48 | 4 / 17 | 27.2% | 43 |
| 0.55 | C | 49 | 45 / 48 | 3 / 4 | 0.0% | 20 |

Set B kept **79 of 81** original passes at the original friction and gained 11. The number passing with a peak at or below 10 N rose from 13 to 39. At lower friction the corresponding count rose from 16 to 43, but the rule lost four of the original 48 grasps. It could afford to lose only two to retain 95%.

The median saving exceeded 20% on each surface separately. What happens when I follow the same grasps across both? Among the 44 that still passed on both, the median of the smaller saving dropped to **14.54%**. The rule captured 21 of the 25 opportunities to save at least 20% on each surface.

![Of the 48 original passes on both surfaces, the projected rule reached the 20 percent target for 14 with A, 21 with B and 10 with C.](/work-log/images/dexgs_three_choices.png)
*Green marks grasps where the chosen command saved at least 20% on both surfaces. Orange marks an available option that the rule missed. Grey means no command qualified. The right column counts original passes retained on both surfaces, regardless of the saving.*
{: .figure-caption}

### How much confidence should I put in 21.7%?

I left out each object in turn. At the original friction the rule met all three goals in **16 of 24** recalculations. The median saving varied from 7.59% to 24.55%. Its 95% object bootstrap interval was **0 to 25.57%**. Crossing 20% on this sample gives me little confidence that the next set will do the same. The advantage in available commands was more consistent. Leaving out a whole category at a time, B still offered a qualifying command on both surfaces for 18.2 to 23.3 percentage points more of the original passes than A.

One failure produced a very large peak. With the original command unchanged on a jar at lower friction, the link resultant reached 669.55 N. The hand already overlapped the object by about 11.5 mm at release. Among the 61 passes with B at lower friction, the largest peak was 37.05 N. These simulated forces cannot establish a safe load or predict damage to a physical object.

### What if I assume the more slippery surface?

After seeing the results, I used the same records to change only the preview friction to 0.55. With B the projected rule retained all 48 original passes on both surfaces. The median saving on those 48 was zero. Staying closer to the original command preserved grasps but left more opportunities unused. My next test checks whether that trade-off repeats on new objects.

### What remains open

[Real-Time Force Regulation](https://arxiv.org/abs/2609.30082) repeatedly redistributes forces across the hand as contacts change. [CoorGrasp](https://arxiv.org/abs/2607.03557) coordinates contact forces during execution using tactile feedback. Here I chose a final command once, with an object model. The more useful question for this experiment was how to separate a poor choice from an inadequate set of choices.

I used one low-priority CPU process at a time on the same Mac mini M4 32GB. Previewing all 720 grasps took 2 min 35 s. Scoring all candidates took 4 min 26 s at the original friction and 4 min 17 s at the lower setting. The largest of the three processes used about 279 MiB of resident memory. The extra commands on the previously successful grasps took another 89 seconds. These are wall times for whole batches, including loading objects and taking short breaks. Forty milliseconds of simulated motion says nothing about whether this can run at a 40 ms control interval.

<!-- paper:ko -->

<aside class="series-preface" markdown="1">

- **대상 논문**　[DexGS: Learning Dynamic Dexterous Grasping via Large-Scale Reverse Trajectory Pre-Training](https://arxiv.org/abs/2612.18062v1) (Zhao et al., 2026, arXiv v1)
- **논문 요약**　역방향 궤적 생성과 DexGS 사전학습 후 RealDex로 미세 조정한 실험은 [Papers에 쓴 글](/paper/p/2612.18062/)에 정리했다.
- **공개 code**　저자들의 [wmtlab/DexGS](https://github.com/wmtlab/DexGS/tree/2549bec13f43956063550eb6a257aa259d9b92c1)와 [공개 궤적 데이터](https://huggingface.co/datasets/fffffq00/DexGS/tree/fe3e53b2297b1647d52021892ea99abdaf74f01c)를 사용했다.
- **기간**　2026-12-14에 시작해 후속 실험을 검증할 때마다 이 글에 기록을 더한다. 동료 평가를 거치기 전의 개인 연구 기록이다.
- **범위**　공개 관절각 분석, 소규모 선형 예측 실험, 별도로 구현한 MuJoCo 접촉 실험까지 진행했다. 원 논문의 MotionNet 재학습과 실물 로봇 검증은 진행하지 않았다.
- **사용 자원**　로컬 Mac mini M4 32GB 한 대에서 CPU로 계산했다. 수치 연산은 한 스레드로 제한하고 시뮬레이션은 낮은 우선순위로 한 건씩 돌렸다. GPU와 유료 클라우드는 사용하지 않았다.

</aside>

## **핵심 요약**

<aside class="content-summary" markdown="1">

휴대전화 모형을 쥔 손의 손끝 오차를 **3.44mm에서 0.01mm로** 줄였다. 그러자 엄지 중간 마디가 떨어졌고, 물체가 밀려난 거리는 **0.38mm에서 121.10mm로** 늘었다.

이 실험은 DexGS에서 시간을 뒤집었을 때 마지막에 오는 한 프레임을 살펴보다가 시작했다. 별도로 뽑은 물체 53개에서 공개 관절 한계를 5° 넘게 벗어난 자세는 저장 상태 전체의 **0.067%**였다. 같은 파지를 한 번씩만 세면 **8.94%**였다.

한계를 넘긴 파지 515개를 다른 물체 22개에서 따로 검증했다. 손을 고정한 채 관통 깊이와 물체 이동을 함께 검사하니, 관절각만 잘랐을 때 **67개**, 손끝 위치를 복원했을 때 **42개**, 손가락별 접촉을 보정했을 때 **163개**가 통과했다. 관절이 힘에 밀리도록 바꾸면 관절각 자르기 대비 접촉 보정의 이득은 **+18.64%p에서 +3.88%p로** 줄었다. 이 수치는 실물 파지 성공률로 해석할 수 없다.

보정량을 줄이자 보정 전후 모두 **440개 중 53개**가 통과했다. 원래 되던 파지 7개를 잃고 다른 7개가 새로 통과했다. 두 번 다 물체를 붙든 46개를 골라 힘이 어떻게 달라졌는지 확인했다.

[새 물체 36개로 다시 시험](#force-budget-ko)하니 세 가지 명령 중 결과를 미리 알고 골라도 여섯 개가 부족했다. 목표를 달성하려면 기존에 되던 파지 중 45개에서 물체를 붙든 채 최대 힘을 20% 이상 줄일 수 있어야 했다. 그런 명령이 있는 파지는 39개였다.

[같은 수의 후보로 다시 비교](#equal-budget-ko)하니 보정량을 **0%, 50%, 75%**로 잡았을 때 기준 마찰에서 처음으로 세 목표를 모두 넘었다. 480개 중 81개가 통과하던 검사에서 원래 되던 79개를 지켰고, 이 79개에서 최대 힘의 감소율 중앙값은 **21.7%**였다. 표면을 더 미끄럽게 바꾸자 원래 성공의 95%를 지키지 못했다.

</aside>

## **왜 마지막 자세를 따로 봤나**

물체를 성공적으로 잡은 손을 하나 준비한다. 손가락을 펴면서 물체에서 멀어지는 동작을 여러 번 만든다. 이 동작을 거꾸로 재생하면 서로 다른 방향에서 접근해 같은 자세로 물체를 쥐는 궤적이 생긴다. DexGS의 Reverse Trajectory Strategy가 이용하는 아이디어다. 이 방식으로 접근 동작을 다양하게 만들 수 있다. 출발점으로 쓴 파지 자세도 여러 번 재사용된다.

[논문 5쪽의 Table III 설명](https://arxiv.org/pdf/2612.18062v1#page=5)에서 눈에 들어온 수치가 있었다. 저자들은 보지 못한 RealDex 물체에서 필터를 통과한 궤적을 대상으로, 관절 가동 한계에서 5% 이내에 있는 관절의 비율을 프레임마다 구한 뒤 평균했다. 이 지표를 Extreme Joint Proximity Rate(EJPR)라고 부른다. 정방향 정책에서 67.9%, 역방향 정책에서 23.3%였다.

내가 궁금한 것은 한 동작에서 물체를 쥐는 순간이었다. 130프레임 내내 문제가 없다가 마지막 프레임에서만 관절 하나가 한계를 넘으면 전체 평균에는 얼마나 드러날까. [논문 7쪽](https://arxiv.org/pdf/2612.18062v1#page=7)을 보면 물체를 잡고 멈추는 동작을 가르치기 위해 마지막 자세를 반복해서 학습에 쓴다. 이 한 프레임의 쓰임새가 다른 프레임과 달랐다.

그래서 24개 관절 중 하나라도 공개 손 모델의 가동 범위를 **5°보다 많이 벗어났는지**를 쟀다. 여기서 5°는 내가 정한 각도다. EJPR의 5%는 각 관절의 가동 범위에 대한 비율이다. 표본도 원 논문은 RealDex 평가 물체, 이 글은 공개된 DexGS 데이터다. 이 둘을 같은 수치로 비교하거나 Table III의 우열을 뒤집는 근거로 삼을 수 없다.

## **한 번의 파지를 몇 번 세어야 할까**

### 순서를 먼저 확인했다

[데이터 형식](https://huggingface.co/datasets/fffffq00/DexGS/blob/fe3e53b2297b1647d52021892ea99abdaf74f01c/README.md)에 따르면 파일의 첫 행은 손이 이미 물체를 쥔 상태다. `qpos`의 첫 행이 정방향 파지의 마지막 자세이고, `final_qpos`는 손이 물체에서 멀어진 쪽 끝이다. 두 배열을 모두 포함해 상태 수를 셌다. 각 상태에서 관절의 하한보다 작은 양과 상한보다 큰 양 중 가장 큰 값을 도 단위로 바꿨다. 범위 안에 있으면 0이다.

처음에는 병, 그릇, 휴대전화 모형 하나씩을 봤다. 파지 658개 중 88개가 5°를 넘었다. 세 물체를 이후 실험에서 빼고 두 집합을 새로 만들었다.

- **각도 검사에 쓴 53개**는 압축파일 53개에서 하나씩 골랐다. 공개 예제 메시와 겹치거나 사전에 제외한 두 범주에 속하는 파일을 빼고 파일 경로의 SHA-256이 가장 작은 파일을 골랐다. 전체 데이터의 모든 물체가 같은 확률로 뽑힌 표본은 아니다.
- **접촉 검사에 쓴 30개**는 저자 저장소에 물체의 충돌 형상과 초기 파지 파일이 함께 있는 사례다. 파일 경로 해시 순서로 앞 8개는 방법을 고르는 데 썼다. 뒤 22개는 비교 조건과 코드 해시를 기록한 다음에 열었다.

![53개 물체에서 관절 한계를 5도 넘게 벗어난 상태가 모두 마지막에 몰렸고, 상태와 궤적과 파지의 분모가 달라진다.](/work-log/images/dexgs_endpoint.png)
*마지막 일곱 시점만 그렸다. 더 앞선 모든 시점도 검사했다. 오른쪽 두 번째 줄은 접근 경로를 각각 한 번, 세 번째 줄은 같은 물체의 같은 파지를 한 번만 세었다.*
{: .figure-caption}

물체 53개에서 51,792개 경로를 따라 저장된 상태 6,877,026개를 검사했다. 5°를 넘은 4,574개는 **전부 마지막 자세**였다. 접근 경로가 여럿이어도 같은 물체 안에서 `grasp_idx`가 같으면 한 번으로 셌다. 그러면 13,058개 중 1,167개다. 기준을 1°로 낮추면 2,327개, 10°로 올리면 523개였다.

| 표본 | 궤적 수 | 고유 파지 수 | 5° 초과 파지 | 마지막 이외의 5° 초과 상태 |
|---|---:|---:|---:|---:|
| 각도 검사 53개 | 51,792 | 13,058 | 1,167 (8.94%) | 0 |
| 개발 8개 | 7,573 | 1,915 | 166 (8.67%) | 0 |
| 검증 22개 | 22,171 | 5,574 | 515 (9.24%) | 0 |

### 역방향 정책이 손을 움직이기 전의 값이었다

[저자들의 초기화 코드](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/tasks/reverse_grasp.py#L87-L102)가 쓰는 순서대로 [공개 초기 파지 파일](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/demo/dexgraspnet_shadow_demo.pt)의 관절을 재배열했다. [URDF](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/assets/shadowhand/shadowhand.urdf)에서 관절 이름으로 한계를 찾아 연결했다. 30개 물체의 고유 파지 **7,489개 모두**에서 초기 파일의 관절각 24개가 첫 행과 정확히 일치했다. 5°를 넘은 681개도 마찬가지였다. 그중 393개에서 가장 많이 벗어난 관절은 엄지 끝마디 `rh_THJ1`의 하한이었다.

[논문 3~4쪽](https://arxiv.org/pdf/2612.18062v1#page=3)에는 관절 한계를 넘으면 주는 벌점과 힘에 기반한 필터가 있다. 여기서 중요한 것은 저장 시점이다. [기록 코드](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/rollout/env.py#L152-L168)는 행동하기 **전**의 관절각과 행동한 **후**의 접촉력을 같은 행에 쓴다. 첫 행의 힘만 읽어서는 최초 파지 자세의 힘을 알 수 없다.

이 대조로 이상이 공개 초기값에 이미 들어 있었다는 데까지는 확인했다. [DexGraspNet](https://arxiv.org/abs/2210.02697)에서 파지를 최적화할 때 생겼는지, 두 손 모델 사이에서 값을 옮길 때 생겼는지는 분리하지 못했다. 실물 배포 단계에서 저자들은 명령을 관절 한계 안으로 자르는 절차도 쓴다. [논문 6쪽 식 (4)](https://arxiv.org/pdf/2612.18062v1#page=6)에 그 과정이 있다.

## **마지막 자세를 반복해 가르치면 어떤 차이가 생길까**

목표가 한 번 잘못 저장되면 반복 학습으로 그 영향이 커질 것 같았다. 이 가설부터 작게 시험했다. 53개 물체의 모든 경로에서 파지 직전 16개 시점을 골라 현재 손가락 관절 22개의 각도와 직전 한 스텝 동안의 각도 변화량을 입력했다. 여덟 스텝 뒤까지 얼마나 움직여야 하는지 선형 회귀로 예측했다. 입력은 항상 관절 한계 안으로 잘랐다. 물체 정보나 손목 자세는 모델에 주지 않았다.

지금부터 한 스텝 뒤에 파지가 끝난다고 해 보자. 여덟 스텝 뒤의 정답을 만드는 방법은 두 가지다. 끝 자세를 계속 반복해 채울 수도 있고, 관측한 미래가 짧으니 이 입력은 여덟 번째 예측의 학습에서 뺄 수도 있다. 두 경우에 각각 원본 정답과 관절 한계 안으로 자른 정답을 써서 모델 네 개를 학습했다.

![검증 파지 5,574개에서 한계 초과 예측 수와 보정 후 손끝 오차를 남은 시간에 따라 비교했다.](/work-log/images/dexgs_student.png)
*왼쪽은 마지막 자세를 반복한 두 모델에서 출력값을 자르기 전에 센 초과 건수다. 오른쪽은 보정한 정답으로 학습한 두 모델에서 출력을 자른 뒤의 오차다. 기준은 한계 안으로 자른 마지막 자세이며 다섯 손끝 중 가장 멀리 빗나간 거리를 구해 중앙값을 냈다.*
{: .figure-caption}

미리 주 지표로 정한 **여덟 스텝 전**부터 보면, 마지막 자세를 반복한 모델에서 학습 정답을 보정해도 5,574개 중 한계 초과 예측은 25개에서 19개로만 줄었다. 손끝 오차는 16.51mm와 16.50mm로 거의 같았다. 기대한 만큼 큰 차이는 없었다.

**한 스텝 전**에는 같은 비교에서 한계 초과 예측이 739개에서 347개로 줄었다. 그래도 출력을 자르고 난 손끝 오차는 10.02mm와 9.95mm였다. 정답을 고치면 출력이 한계 밖으로 튀는 빈도는 바뀌어도 실제로 쓸 수 있는 위치는 거의 달라지지 않을 수 있다.

반복 구간을 무조건 빼는 것도 대가가 있었다. 정답을 보정한 조건에서, 여덟 스텝 전 손끝 오차는 16.50mm에서 12.72mm로 줄었지만 한 스텝 전에는 9.95mm에서 45.84mm로 커졌다. 반복 구간을 빼면 종점 직전의 입력 자체를 학습에서 보지 못한다. 두 조건은 유효 표본 수도 다르다. 이 작은 실험으로 원 논문의 MotionNet이나 정지 판정에 같은 효과가 난다고 결론 내릴 수 없다.

## **손끝을 원래 위치로 돌려놓으면 파지도 돌아올까**

### 먼저 정확히 무엇을 복원할지 정했다

관절 한계를 넘어야만 원래 자세를 만들 수 있다면, 관절을 한계에서 멈추고 나머지 관절을 조금 움직여 손끝을 원래 위치에 맞출 수 있다. 이 역기구학(Inverse Kinematics, IK) 보정은 첫 세 물체에서 꽤 좋아 보였다. 그래서 다음에는 손끝 오차와 별개로 물체를 얼마나 잘 붙드는지 보기로 했다.

[저자들이 제공한 물체별 볼록 분해 메시](https://github.com/wmtlab/DexGS/tree/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/demo/meshdata)에 각 파지의 크기 배율을 적용했다. 손은 공개 Shadow Hand의 충돌 형상으로 만들었다. MuJoCo 4.1.0에서 손을 고정하고 물체는 자유롭게 움직이도록 뒀다. 물체를 매번 원위치에 정지시킨 다음 위아래, 좌우, 앞뒤로 중력을 한 방향씩 걸었다. 다음 두 조건을 모두 만족해야 통과로 셌다.

1. 시작할 때 손과 물체의 충돌 형상이 가장 깊이 겹친 곳이 **3mm 이하**여야 한다.
2. 여섯 번 모두 **0.2초 뒤** 물체 좌표계 원점이 처음 위치에서 **10mm 이내**에 있어야 한다.

첫 조건은 손을 물체 속까지 밀어 넣어 얻은 결과를 걸러낸다. 두 번째는 닿아 있는 것처럼 보여도 하중을 받으면 미끄러지는 경우를 가려낸다. 두 수치는 이 실험에서 정했다. [논문 5~6쪽의 SAPIEN 평가](https://arxiv.org/pdf/2612.18062v1#page=5)와는 물리 엔진, 손 제어 및 관통 기준이 다르다.

### 개발용 166개에서 예상이 빗나갔다

한계에 걸린 관절만 자른 경우 손끝 오차 중앙값이 5.64mm였고 두 검사를 통과한 파지는 20개였다. 손끝 IK로 오차가 1.13mm까지 줄었지만 통과 수는 10개가 됐다. 손끝 방향까지 맞추자 19개로 돌아왔다. 중력 없이 24밀리초 동안 물체가 밀려난 만큼 손의 상대 위치와 방향을 바꾼 경우도 22개에 그쳤다.

그래서 위치를 맞추는 대상을 바꿨다. 각 손가락에서 물체까지 거리가 10mm 이내인 후보 중 가장 가깝거나 가장 깊게 겹치는 한 곳을 찾았다. 손끝 외에 손가락 중간 마디도 후보가 된다. 이 부위의 표면을 물체 쪽으로 조금 밀어 넣고, 다른 부위가 지나치게 파고들면 그 깊이를 줄이는 방향으로 관절과 손 전체의 위치를 함께 조정했다.

시뮬레이터의 부드러운 접촉 모델에서는 두 형상이 조금 겹칠 때 반력이 생긴다. 그 겹침의 목표를 0mm, 1mm, 2mm로 바꾸자 각각 2개, 41개, 40개가 통과했다. 검증에는 **1mm**를 선택했다. 이 값이 실물 손을 움직일 거리나 안전한 힘을 뜻하지는 않는다.

### 휴대전화 모형을 쥔 엄지에서 무슨 일이 일어났나

![휴대전화 모형과 엄지 중간 마디의 같은 단면이다. 관절을 자르면 0.40mm 겹치고 손끝을 맞추면 0.93mm 떨어지며 접촉을 보정하면 1.00mm 겹친다.](/work-log/images/dexgs_thumb.png)
*검증 결과를 본 뒤 고른 예시다. `core-cellphone-30ef…`의 37번 파지에서 엄지 중간 마디의 충돌 형상과 전화기 모서리를 같은 평면으로 잘랐다. 수치는 3차원에서 구한 두 표면 사이의 최단 거리 또는 겹침 깊이다.*
{: .figure-caption}

엄지 끝 관절이 약 −22.2°까지 꺾여 있었다. 공개 모델의 하한인 −15°에서 멈추면 손끝이 3.44mm 빗나가는 대신 엄지 중간 마디와 전화기 모서리가 약 0.40mm 겹쳤다. 다른 엄지 관절까지 움직여 손끝을 0.01mm 차이로 맞추자 중간 마디와 모서리 사이에 0.93mm 틈이 생겼다. 접촉하는 손가락 수가 네 개에서 세 개로 줄었다. 여섯 방향 중 물체가 가장 많이 이동한 거리는 0.38mm에서 121.10mm로 커졌다.

손가락별 접촉을 보정했을 때 손끝 오차는 4.64mm로 세 경우 중 가장 컸지만 물체가 움직인 거리는 1.01mm였다. 이 파지는 직전 자세에서 50밀리초 만에 갈 수 있는지 따지는 추가 검사에서는 세 방법 모두 탈락했다. 단면이 보여주는 것은 목표 자세에서의 접촉 차이다.

## **검증용으로 남긴 22개 물체의 결과**

물체 22개의 고유 파지 5,574개 중 5°를 넘긴 515개에 같은 방법들을 적용했다. 한 파지로 향하는 경로가 여러 개면 필터를 통과한 경로 중 번호가 가장 작은 하나를 택했다. 아래 손끝 오차는 학습 실험과 달리 **원본 파지의 손끝**에 대한 거리다. 각 검사 열은 515개 전체를 분모로 한다.

| 목표 자세를 만드는 방법 | 손끝 오차 중앙값 | 관통 통과 | 이동 통과 | 둘 다 통과 |
|---|---:|---:|---:|---:|
| 마지막 자세를 빼고 직전 자세 사용 | 15.12mm | 317 | 29 | 8 |
| 관절각만 자르기 | 5.82mm | 283 | 116 | 67 |
| 손끝 위치 IK | 1.18mm | 309 | 83 | 42 |
| 손끝 위치와 방향 IK | 3.05mm | 293 | 109 | 59 |
| 굽힘 관절에 0.04rad 더하기 | 7.44mm | 13 | 137 | 4 |
| 접촉 목표 0mm | 7.50mm | 390 | 55 | 28 |
| 접촉 목표 1mm, 손의 기준점 고정 | 8.34mm | 348 | 175 | 136 |
| **접촉 목표 1mm** | **7.94mm** | **390** | **198** | **163** |
| 접촉 목표 2mm | 8.82mm | 383 | 208 | 169 |

손끝 위치 IK는 515개 중 **508개**에서 손끝 오차를 줄였다. 그런데 관절각만 잘랐을 때 닿아 있던 엄지가 143개에서 떨어졌고, 새로 닿은 경우는 하나도 없었다. 원래 두 검사를 통과했다가 IK 보정 후 탈락한 30개 중 26개에서 엄지 접촉도 사라졌다. 다른 접촉도 함께 변할 수 있으므로 이 숫자만으로 엄지가 유일한 원인이라고 말할 수는 없다.

1mm 접촉 보정으로 **97개가 새로 통과하고 1개가 탈락**했다. 13.01%에서 31.65%로 **18.64%p** 올랐다. 물체 22개를 복원 추출해 같은 파지의 두 결과를 짝지은 채 10,000회 다시 계산한 95% 구간은 +14.35~+23.14%p였다. 물체별 변화량을 같은 비중으로 평균하면 +17.46%p였다. 20개 물체에서 올랐고 2개에서 같았다. 이 구간은 선택한 물체들 사이의 변동만 보여준다.

검증 표에서 가장 높은 수치는 2mm의 169개다. 하지만 관통 기준을 2mm로 좁히면 1mm가 151개, 2mm가 84개로 순서가 바뀐다. 처음 정한 1mm를 유지했다. 관통 기준 2·3·5mm와 이동 기준 5·10·20mm를 조합한 아홉 조건 모두에서 1mm 보정은 관절각만 잘랐을 때보다 통과 수가 많았다.

## **결과가 어디까지 유지됐나**

### 관절이 밀리면 통과 순위가 바뀐다

손을 완전히 고정하면 작은 겹침으로도 물체를 버틸 수 있다. 이 조건을 완화하려고 관절 22개가 접촉력에 밀릴 수 있는 두 번째 손 모델을 만들었다. 손의 기준점과 손목 관절은 고정했다. 물체의 자세와 속도를 매 스텝 원래대로 되돌리면서 직전 손가락 각도에서 목표 각도까지 50밀리초 동안 명령을 바꾸고, 150밀리초 더 기다렸다. 그다음 물체를 놓고 여섯 방향으로 물체 질량에 중력가속도를 곱한 힘을 걸었다. 관통은 놓기 직전, 이동은 놓고 0.2초 뒤에 쟀다.

| 방법 | 고정한 손 | 힘에 밀리는 손 | 힘에 밀리는 손에 링크별 힘 조건 추가 |
|---|---:|---:|---:|
| 관절각만 자르기 | 67 | 24 | 19 |
| 손끝 위치 IK | 42 | 14 | 11 |
| 일괄 굽힘 0.04rad | 4 | 55 | 22 |
| 일괄 굽힘 0.08rad | 2 | 51 | 6 |
| **접촉 목표 1mm** | **163** | **44** | **38** |
| 접촉 목표 2mm | 169 | 80 | 53 |
| 직전 속도로 외삽 | 0 | 40 | 0 |

관절각만 자르는 방법과 비교한 1mm 보정의 이득은 +18.64%p에서 **+3.88%p**로 줄었다. 물체 단위 95% 구간은 +1.67~+6.12%p였다. 손가락을 일괄적으로 0.04rad 더 굽히면 55개가 통과해 1mm 보정의 44개보다 많았다. 그런데 물체를 놓기 직전 각 링크에서 접촉력 벡터를 합한 크기가 10N 이하여야 한다는 조건까지 걸면 22개와 38개로 순서가 바뀌었다. 이 한 시점의 힘은 저자들이 경로 전체에 적용한 힘 검사와 다르다.

![같은 파지에서 손을 고정했을 때와 힘에 밀리도록 했을 때, 그리고 힘 조건까지 추가했을 때의 통과 수 비교.](/work-log/images/dexgs_load.png)
*고정한 손에서 잘 버티던 자세가 관절이 밀리면 풀릴 수 있다. 반대로 관절각을 일괄적으로 더 굽히면 물체를 붙드는 데 도움이 되더라도 큰 접촉력이 생길 수 있다.*
{: .figure-caption}

외삽은 [논문 6쪽 식 (2)~(4)](https://arxiv.org/pdf/2612.18062v1#page=6)를 참고해 정방향 종점에 도달하기 전 다섯 증분으로 각 관절의 평균 변화량과 다수 방향을 구하고, 여덟 배를 더한 뒤 각도를 잘랐다. 공개 궤적은 20Hz이고 논문의 실물 제어는 5Hz다. 저자들은 모델의 정지 판정과 직전 예측 묶음을 사용한다. 이 표의 외삽은 저장된 각도에 공식을 그대로 적용해 본 비교다. [원 논문의 실물 실험](https://arxiv.org/pdf/2612.18062v1#page=7)에서는 외삽을 끄면 15회 중 2회, 켜고 길이를 8로 두면 11회 성공했다.

### 한계 초과가 작은 파지에서도 좋아졌다

가장 중요한 대조군은 같은 물체에서 한계 초과가 1° 이하인 파지였다. 물체별로 5°를 넘은 파지와 같은 수를 무작위로 뽑아 515개를 만들었다. 손을 고정한 조건에서 관절각만 잘랐을 때 **226개**, 접촉을 1mm로 보정했을 때 **352개**가 통과했다. 차이가 +24.47%p로 5° 초과 집단보다 더 컸다.

이 결과 때문에 처음의 해석을 고쳤다. 접촉 보정은 한계 초과가 거의 없는 파지에도 유용했다. **초기 관절각이 한계를 벗어난 사실과 접촉 보정이 유용한 이유는 따로 설명해야 한다.** 물체별 표본 수는 맞췄지만 파지 방향이나 물체 배율까지 맞추지 않았으므로, 두 집단의 원래 통과율 차이를 관절 한계 초과의 인과 효과로 볼 수도 없다.

### 마찰과 마지막 한 스텝의 시간

마찰계수를 0.8에서 0.4로 낮추자 고정한 손에서 5° 초과 파지의 통과 수가 관절각 자르기 30개, 손끝 IK 21개, 접촉 보정 82개로 줄었다. 접촉 보정과 관절각 자르기의 차이는 +10.10%p였다.

직전 자세에서 50밀리초 이내에 목표 관절각까지 이동할 수 있는지도 따로 봤다. 각 관절이 움직일 각도를 URDF의 속도 상한으로 나눈 값 중 가장 큰 값을 썼다. 두 접촉 검사와 이 조건을 모두 통과한 파지는 관절각 자르기 64개, 손끝 IK 36개, 접촉 보정 139개였다. 손 전체의 이동과 가속도를 빼고 계산한 최소 시간이다. [저자들의 시뮬레이터 설정](https://github.com/wmtlab/DexGS/blob/2549bec13f43956063550eb6a257aa259d9b92c1/reverse-trajectory/src/robots/config.py#L68-L93)은 URDF와 다른 속도 한계를 정의한다. 이 검사는 다른 제어기에 옮길 때 무엇을 점검할지 보여준다.

## **예측한 자세에도 도움이 될까**

여기까지는 손이 도달해야 할 정답 각도를 알고 있었다. 실제로는 모델이 각도를 예측한다. 그래서 주 검증이 끝난 뒤 두 가지 실험을 추가했다. 여기부터는 결과를 보고 설계한 탐색 실험이다.

먼저 앞에서 학습한 선형 모델의 예측을 관절이 힘에 밀리는 손에 넣었다. 차이가 컸던 파지 한 스텝 전을 골랐다. 물체 22개에서 각각 5° 초과 10개와 1° 이하 10개를 뽑았다. 전자는 앞서 검사한 파지의 일부이고, 후자는 앞선 접촉 대조군에 쓰지 않은 파지다. 손가락 각도만 예측하고 손의 기준 위치와 방향은 정답을 줬다. 물체의 모양과 크기도 알고 있다. 이 구성에서 접근이나 시각 인식 성능을 평가할 수는 없다.

| 손가락 각도를 정한 방법 | 5° 초과 220개 | 1° 이하 220개 | 합계 440개 | 10N 조건까지 통과 |
|---|---:|---:|---:|---:|
| 직전 관절각 유지 | 2 | 0 | 2 | 2 |
| 원본 정답으로 학습하고 출력 자르기 | 18 | 32 | 50 | 10 |
| 자른 정답으로 학습하고 출력 자르기 | 19 | 34 | **53** | **12** |
| 위 출력에 일괄 굽힘 0.04rad 추가 | 18 | 28 | 46 | 6 |
| 위 출력에 1mm 접촉 보정 추가 | 25 | 27 | **52** | **38** |

힘을 따지지 않고 처음 두 조건만 적용하면 **53개에서 52개**가 됐다. 새로 34개가 통과하고 35개가 탈락했다. 변화량은 −0.23%p였고 물체 단위 95% 구간은 −4.55~+4.32%p였다. 정답 자세를 보정했을 때 보인 이득이 예측한 자세에서는 그대로 이어지지 않았다.

링크별 접촉력 조건을 10N으로 두면 **12개에서 38개**가 됐다. 새로 통과한 경우 34개, 탈락한 경우 8개로 +5.91%p였다. 같은 방식의 95% 구간은 +3.18~+9.09%p였다. 다만 20N으로 완화하면 35개와 46개로 차이가 줄고, 50N에서는 53개와 49개였다.

![예측한 자세에서 링크별 허용 힘을 바꿀 때 보정 전후 통과 수가 어떻게 달라지는지를 그렸다.](/work-log/images/dexgs_predictions.png)
*같은 예측을 다시 채점했다. 10N은 저자의 필터를 참고해 앞 단계에서 정한 값이다. 이 실험에서 특정 물체나 실제 손의 안전 한계를 찾아낸 것은 아니다.*
{: .figure-caption}

내게 가장 의미 있었던 결과는 힘 조건을 추가했을 때의 차이다. 단순히 붙들 수 있는 파지를 더 많이 만들려는 경우와, 큰 힘을 쓰지 않고 붙들 수 있는 파지를 찾는 경우에는 같은 보정 방법이 다르게 평가된다. 다음에 실물 손에서 보고 싶은 값도 한 번 들어 올렸는지와 함께 **들어 올리는 동안 어느 손가락에 힘이 얼마나 걸렸는지**다.

### 물체를 움직이지 않고도 하중을 버틸 수 있을까

두 번째 탐색 실험은 정답 자세를 알고 있는 515개로 돌아가서 했다. 여섯 방향의 중력 각각에 대해 접촉점에서 힘을 적절히 나눠 주면 물체 무게를 지탱하면서 질량중심에 대한 회전 모멘트도 0으로 만들 수 있는지 선형계획법으로 풀었다. 마찰계수 0.8의 마찰 원뿔을 여덟 방향으로 근사하고, 링크별로 법선 방향 힘의 합을 10N 이하로 제한했다. 앞에서 잰 합력과는 다른 제약이다.

표면이 맞닿거나 겹친 곳만 사용하면 관절각 자르기 **160개**, 손끝 IK **108개**, 1mm 접촉 보정 **237개**가 통과했다. 표면이 1mm까지 떨어져 있어도 힘을 전달할 수 있다고 낙관적으로 가정하면 259개, 197개, 291개였다. 이 계산에는 관통 깊이 필터를 넣지 않았다. 힘을 계산하는 방법을 바꿔도 순서는 유지됐지만, 충돌 형상은 같은 것을 썼다. 가능한 힘의 분포를 찾았다고 해서 제어기가 실제로 그 힘을 낸다는 보장은 없다.

## **실험을 다시 읽을 때 필요한 조건**

- **학습과 표본**　여덟 번째 출력만 릿지 회귀로 학습했다. 라디안 단위 입력에 상수항을 더하고 상수항을 제외한 가중치에 0.0001의 L2 규제를 적용했다. 53개 물체에서 파지 8~16스텝 전 입력은 두 학습 조건에 공통으로 들어갔다. 반복 조건만 1~7스텝 전 입력을 더 썼다. 예측한 자세로 실험할 때는 물체별로 두 집단 안에서 물체 ID와 파지 번호를 합친 문자열의 해시 순서로 열 개씩 골랐다.
- **위치와 접촉 보정**　손끝 IK는 손의 기준점을 고정하고 감쇠 최소제곱법으로 여덟 번 갱신했다. 접촉 보정은 표면의 법선 방향으로 거리가 얼마나 변할지 선형 근사해 여섯 번 풀었다. 선택하지 않은 곳의 겹침이 1.8mm를 넘으면 줄이는 항을 넣었다. 관절마다 처음 자른 값에서 0.15rad 이내, 손 전체의 이동은 4mm 이내로 제한했다. 515개에서 실제 이동 거리 중앙값은 1.08mm였다.
- **시뮬레이션**　시간 간격은 2밀리초, 물체의 각 볼록 부품에 가정한 밀도는 800kg/m³, 기본 마찰계수는 0.8이었다. 접촉에는 MuJoCo의 타원형 마찰 원뿔과 `solref="0.008 1"`을 썼다. 두 번째 손의 관절은 위치 이득 8N·m/rad, 감쇠 0.16N·m·s/rad, 구동 토크 제한 ±0.8N·m로 설정했다. 실물에 맞춰 보정한 값은 없다. 손 자체의 링크 간 충돌, 힘줄 연동, 팔, 탁자와 촉각 피드백은 생략했다. 물체 회전, 순간 최대 이동량과 전체 구간의 최대 힘도 통과 조건에 넣지 않았다.
- **불확실성**　물체를 복원 추출할 때 난수 시드는 `261218062`를 사용했다. 코드와 주 비교를 확정한 시점은 2026-12-14 16시 2분(한국 시각)이다. 이 기록은 공개 사전등록이 아니다. 검증 결과를 본 뒤 고른 사례와 추가 실험의 구간은 서술적인 참고치다. 계산에 쓴 83개 HDF5 파일의 합계는 약 1.10GB였다. 주요 검증 프로세스별 최대 상주 메모리는 가장 큰 것이 약 262MiB였다.

## **어디까지 주장할 수 있을까**

[GraspADMM](https://arxiv.org/abs/2603.13832)은 물체를 잡을 때의 기하학적 제약과 힘의 안정성을 함께 다룬다. [Unified Grasp Planning](https://arxiv.org/abs/2612.14616)은 물체 주변에서 만든 파지를 실제 팔로 실행할 수 있도록 다듬는다. 접촉을 조정하는 아이디어만으로 새로운 파지 알고리즘을 제안했다고 보기는 어렵다.

이번에 남은 것은 두 가지다. 역방향으로 만든 데이터를 볼 때 **마지막 자세를 고유 파지 단위로 검사할 이유**를 실제 초기값까지 거슬러 확인했다. 그리고 **손끝 오차, 하중을 버티는 정도, 그때 필요한 힘**을 따로 측정해야 하는 사례를 찾았다. 내 예상과 가장 달랐던 결과는 보정한 예측이 총 440개 중 한 개를 덜 붙들면서도, 10N 조건에서는 26개를 더 통과시켰다는 점이다.

독립된 연구 주장으로 발전시키려면 다른 궤적 데이터와 손 모델에서 같은 비교를 하고, 실제 정책의 예측과 실측 힘을 함께 봐야 한다. 특히 새로운 물체에서 물체 이동을 같은 수준으로 맞춘 뒤 들어 올리는 동안의 접촉력까지 줄어드는지 확인하고 싶다. 여기서 쓴 예제 메시와 같은 접촉 모델을 반복해서 조정하는 것으로는 이 질문에 답하기 어렵다.

## **같은 파지를 더 적은 힘으로 유지할 수 있을까**

12월 14일, 앞에서 쓴 예측 440개를 다시 열었다. 보정량을 전부 적용하면 통과 수는 53개에서 52개로 한 개만 줄었다. 그런데 **처음 통과했던 53개 중 다시 통과한 파지는 18개**였다. 내가 알고 싶은 건 같은 물체를 같은 자세로 쥐던 손이 힘을 조금 빼도 버틸 수 있느냐는 것이었다.

예측 모델과 제어기는 그대로 뒀다. 접촉 보정으로 계산한 손가락 관절각 변화와 손 기준점 이동량을 각각 4분의 1만 적용했다. 여기서 25%는 자세를 얼마나 바꿨는지를 뜻한다. 제어기에 목표 힘을 따로 주지는 않았다.

힘을 재는 시점도 바꿨다. 앞의 표에서는 물체의 지지를 풀기 직전에 한 번만 쟀다. 이번에는 지지를 푼 순간부터 200ms까지 2ms마다 손의 각 링크에 걸린 접촉력 벡터를 합했다. 여섯 하중 방향과 모든 시점, 모든 링크를 통틀어 이 합력의 크기가 가장 클 때를 찾았다. 물체를 놓쳐도 힘은 작아질 수 있다. 그래서 보정 전후 모두 통과한 같은 파지끼리 최대 힘을 비교하고, 탈락한 파지는 따로 셌다.

| 표본 | 보정 전 → 후 통과 | 유지 / 탈락 / 새로 통과 | 유지한 파지 중 최대 힘 감소 | 유지한 파지의 최대 힘 중앙값 |
| --- | ---: | ---: | ---: | ---: |
| 기존 440개 | 53 → 53 | 46 / 7 / 7 | 46개 중 39개 | 17.19 → 14.58 N |
| 추가 440개 | 72 → 82 | 62 / 10 / 20 | 62개 중 54개 | 19.21 → 16.41 N |

추가 표본에는 같은 물체 22개를 썼다. 앞선 물리 실험에 쓰인 파지 번호를 모두 제외하고, 관절 한계 초과가 1° 이내인 파지 중 물체마다 해시 순서로 20개씩 골랐다. 보정 비율은 25%로 유지했다. 통과율 변화는 기존 표본에서 0.00%p, 추가 표본에서 +2.27%p였다. 물체 단위로 복원 추출한 95% 구간은 각각 −1.82~+1.82%p, +0.23~+4.55%p였다. 동등하다고 볼 허용 폭을 미리 정하지 않았으므로 두 구간은 참고치로 남긴다.

![같은 파지의 보정 전후 최대 접촉력을 비교한 산점도. 대각선 아래 초록색 점은 최대 힘이 줄어든 파지다.](/work-log/images/dexgs_paired_force.png)
*유지한 파지마다 보정 후 최대 힘에서 보정 전 값을 먼저 빼고 중앙값을 구하면 기존 표본은 −1.95 N, 추가 표본은 −2.05 N이다. 두 표본은 파지를 고른 조건이 다르다.*
{: .figure-caption}

이번에는 각 표본 440개 전부를 분모에 넣었다. 물체를 붙들면서 하중 시험 내내 10N을 넘지 않은 파지는 각각 **4개에서 10개**, **13개에서 17개**로 늘었다. 지지를 풀기 직전 한 번만 쟀을 때는 12개에서 18개, 25개에서 28개였다. 기존 표본에서 통과한 파지 중 가장 큰 힘은 오히려 44.98N에서 54.33N으로 올랐다. 중앙값이 내려가도 가장 세게 누르는 사례를 따로 봐야 하는 이유다.

### 엄지 접촉을 잃어서 놓쳤을까

휴대전화가 미끄러졌던 장면이 떠올랐다. 보정 후 탈락한 파지 17개를 열어 보니 16개는 물체가 10mm 넘게 이동했고 한 개는 처음부터 관통 깊이가 3mm를 넘었다. 지지를 풀 때 엄지 링크 하나라도 합력이 0.05N을 넘으면 엄지가 닿아 있다고 봤다. 탈락한 17개 중 보정 후 이 접촉을 잃은 경우는 **2개**였다. 계속 통과한 108개 중에서도 **25개**가 같은 변화를 보였다. 이 판정으로는 이후 엄지가 언제 떨어졌는지까지 알 수 없다.

탈락한 17개 중 11개는 처음 16ms 동안 오히려 보정 후에 **덜 움직였다**. 처음에 조금 밀리다 멈추는 경우와 계속 미끄러지는 경우를 어떻게 나눌지 궁금해졌다. 이 880개는 다음 비교 방법을 개발하는 데 썼다. 두 표본의 보정 전후 실험과 앞서 공통으로 통과한 18쌍의 재측정에는 같은 맥미니에서 약 6분이 걸렸다. 이때 단일 프로세스의 최대 상주 메모리는 약 245MiB였다.

## **답을 다 알고 골라도 충분했을까**
{: #force-budget-ko }

처음에는 어느 파지에서 힘을 빼도 되는지 잘 고르면 된다고 생각했다. 다음 실험에서 그 전제부터 확인할 방법이 생겼다. 선택 방법을 고치기 전에 **애초에 고를 만한 명령이 몇 개나 있었는지** 세어 볼 수 있었다.

### 새 물체 36개를 골랐다

그릇, 머그컵, 책, 리모컨 등 생활용품 12종에서 세 개씩 골랐다. 앞서 학습과 개발, 평가에 쓴 물체 ID는 모두 제외했다. 충돌 판정용 형상은 [DexGrasp Anything 공개 자료](https://huggingface.co/datasets/GaussionZhong/DexGrasp-Anything/tree/b9277b4ea0051a9f969c6fc7fac6f44cf57185b2)에 들어 있는 [DexGraspNet](https://github.com/PKU-EPIC/DexGraspNet) 압축 파일에서 읽었다. 기존 예제 물체 30개를 두 배포본에서 대조하니 모두 파일 크기와 CRC 체크섬이 일치했다. 기존 물체와 새 물체를 합친 형상 파일 66개의 해시는 서로 달랐다.

이번에는 정답 자세가 관절 한계를 얼마나 넘었는지 따지지 않고 물체마다 해시 순서로 20개씩 골랐다. 이렇게 **새 물체 36개에서 파지 720개**를 뽑았다. 같은 선형 모델로 마지막 손가락 명령을 예측하고 물체 형상과 크기, 손 기준점의 목표 자세는 그대로 제공했다. 이미 물체를 손으로 감싼 상태에서 시작하므로 접근 과정과 들어 올리기, 실물 성능은 여전히 확인해야 한다.

실험 전에 이번 목표를 세 가지로 정했다. 전체 통과 수가 줄지 않고, **원래 통과하던 파지를 95% 이상 유지**하면서, 유지한 파지에서 **최대 힘 감소율의 중앙값이 20% 이상**이어야 했다. 각 파지에서 줄어든 힘을 그 파지의 원래 최대 힘으로 나눴다. 표에서 감소율이 양수면 힘이 줄었다는 뜻이다. 두 수치는 이번 연구에서 정한 목표다.

### 처음 40ms로 어디까지 판단할 수 있을까

각 파지에서 원래 예측을 그대로 쓰거나 보정량의 25% 또는 100%를 적용할 수 있게 했다. 가장 간단한 비교 방법은 처음 관통 깊이가 3mm 이하인 후보 중 지지를 풀 때 힘이 가장 작은 것을 고르는 것이었다.

나머지 세 방법은 후보 세 개에 각각 여섯 방향으로 하중을 가한 뒤 처음 40ms를 시뮬레이션했다. 같은 관통 깊이 조건을 적용하고 물체가 10mm 안에 머물지 세 가지 방식으로 가늠했다.

- **40ms 위치**는 그 순간까지 물체가 처음 위치에서 가장 멀어진 방향의 이동 거리를 썼다.
- **직선 예측**은 40ms의 변위 벡터에 20~40ms 사이에 더 움직인 벡터의 여덟 배를 더했다. 남은 160ms 동안 같은 움직임이 여덟 번 반복된다고 본 것이다. 여섯 방향에서 예측한 거리 중 가장 큰 값을 썼다.
- **반대 하중 비교**는 서로 반대 방향으로 힘을 가했을 때 마지막 20ms에 각각 얼마나 움직였는지 비교했다. 두 경우 모두 같은 방향으로 같은 만큼 밀린 부분은 벡터를 빼면 사라진다. 세 쌍 중 차이가 가장 큰 벡터의 길이를 절반으로 나누고 여덟 배 한 뒤, 40ms 시점의 최대 이동 거리에 더했다.

세 방법 모두 이 기준을 통과한 후보 중 처음 40ms 동안 최대 힘이 가장 작았던 것을 골랐다. 후보가 없으면 원래 명령을 썼다. 모든 선택을 먼저 저장한 뒤 별도 실행으로 200ms 결과를 채점했다. 이때 미리 본 40ms와 채점 구간의 첫 40ms는 같은 시뮬레이터와 물리 설정을 공유한다. 실제 손에서 쓰려면 이런 물리 조건을 추정해야 한다.

| 방법 | 720개 중 통과 | 기존 93개 중 유지 | 탈락 / 새로 통과 | 유지한 파지의 힘 감소율 중앙값 | 10N도 만족 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 원래 예측 | 93 | 93 | 0 / 0 | — | 17 |
| 25% 보정 | 99 | 85 | 8 / 14 | 14.0% | 24 |
| 100% 보정 | 61 | 31 | 62 / 30 | 59.9% | 41 |
| 지지를 풀 때의 힘 | 70 | 45 | 48 / 25 | 27.3% | 42 |
| 40ms 위치 | 73 | 45 | 48 / 28 | 27.3% | 46 |
| 직선 예측 | **111** | **87** | 6 / 24 | 0.0% | 49 |
| 반대 하중 비교 | 107 | 80 | 13 / 27 | 13.2% | **54** |

직선 예측은 720개 중 644개에서 원래 명령을 그대로 썼다. 기존 파지 중 유지한 87개를 보면 42개에서 힘이 줄고, 44개는 같았고, 한 개는 늘었다. **111개**가 통과했는데도 **힘 감소율의 중앙값이 0%**인 이유다. 반대 하중 비교는 10N 이하로 버틴 파지가 가장 많았지만 기존 93개 중 13개를 잃었다. 통과한 파지 중 가장 큰 힘은 원래 예측에서 106.85N, 직선 예측과 반대 하중 비교에서 각각 57.46N이었다.

원래 예측과 비교한 통과율 변화는 직선 예측이 +2.50%p, 반대 하중 비교가 +1.94%p였다. 95% 구간은 각각 +1.39~+3.61%p와 +0.83~+3.06%p였다. 종류별로 물체 세 개를 복원 추출하되 한 물체의 파지와 방법을 함께 묶어서 1만 번 반복했다. 종류마다 물체가 세 개뿐이라는 한계가 있다. 여섯 방향 모두 마지막 회전이 15° 이하여야 한다는 조건을 더하면 원래 예측 90개, 직선 예측 108개, 반대 하중 비교 102개가 통과했다.

### 표면이 더 미끄러워져도 같은 선택이 통할까

마찰계수 0.8에서 고른 명령을 그대로 두고 시뮬레이션의 마찰계수를 0.55로 낮췄다. 이제 원래 예측은 720개 중 **60개**가 통과했다. 25% 보정도 60개였지만 기존 성공 9개를 잃고 새로 9개를 얻었다. 직선 예측은 **64개**가 통과했고 그중 51개가 기존 파지였다. 반대 하중 비교는 **56개**가 통과했고 그중 42개가 기존 파지였다. 반대 하중 비교의 통과율 차이는 +1.94%p에서 −0.56%p로 방향이 바뀌었다. 낮은 마찰에서의 95% 구간은 −1.81~+0.56%p로 0을 포함했다.

최대 힘까지 10N 이하여야 한다고 정하면 원래 예측 13개, 직선 예측 32개, 반대 하중 비교 **34개**가 통과했다. 무엇을 성공으로 보느냐에 따라 순위가 달라졌다. 힘을 줄여서 버틴 34개만 보고 원래 되던 파지까지 지켰다고 결론 내릴 수는 없었다.

![같은 720개 파지에 두 마찰계수를 적용하고, 방식마다 원래 되던 파지를 지킨 수와 새로 통과한 수, 잃은 수를 나눠 그렸다.](/work-log/images/dexgs_retention.png)
*파란색은 유지한 파지, 초록색은 새로 통과한 파지다. 각 그래프에서 같은 마찰계수의 원래 예측과 비교했다. 마찰계수를 0.8에서 0.55로 낮추면서 명령을 다시 고르지 않았다.*
{: .figure-caption}

### 명령 세 개로 가능한 최선은 어디까지였을까

채점이 끝난 뒤에는 일부러 답을 보고 골라 봤다. 원래 통과한 파지마다 물체를 놓치거나 관통 조건을 어긴 후보를 빼고, 남은 것 중 최대 힘이 가장 작은 명령을 골랐다. 이렇게 하면 이 표본에서 세 가지 명령으로 도달할 수 있는 상한을 알 수 있다.

93개 중 95%를 유지하려면 최소 **89개**를 지켜야 한다. 89개의 감소율 중앙값이 20%에 닿으려면 적어도 **45개**에 물체를 붙든 채 힘을 그만큼 줄이는 후보가 있어야 한다. 세어 보니 **39개**였다. 줄일 여지가 가장 작은 파지 네 개를 마음대로 빼도 가능한 중앙값은 **17.68%**였다. 같은 세 가지 명령을 두고 선택 기준만 바꿔서는 그 차이를 메울 수 없었다.

그래서 원래 통과한 파지에만 세 가지 명령을 더 시험했다. 두 가지는 기존 보정량의 50%와 75%를 적용했다. 나머지 하나는 손 기준점을 그대로 뒀다. 원래 시뮬레이션에서 지지된 물체에 손가락이 닿아 멈춘 관절각을 재고, 각 관절의 목표를 그 각도 쪽으로 4분의 1만큼 되돌렸다.

중간 자세 두 개만 더해도 조건을 만족하는 명령이 있는 파지가 **39개에서 55개**로 늘었다. 마지막 명령까지 넣으니 **93개 중 62개**가 됐다. 최소 89개를 유지할 때 가능한 감소율 중앙값의 상한은 17.68%에서 33.12%로 올랐다. 마찰이 낮을 때 원래 통과한 60개에서도 조건을 만족하는 명령이 있는 파지가 21개에서 42개로 늘었다.

조건을 한 번 더 좁혔다. 원래 예측으로 **두 마찰 조건에서 모두 붙든 같은 파지는 58개**였다. 각 파지에서 명령 하나로 두 조건 모두 물체를 붙들고, 양쪽 모두 최대 힘을 20% 이상 줄여야 한다고 정했다. 그럴 수 있는 파지는 58개 중 **16개, 33개, 36개** 순으로 늘었다. 각 명령에 대해 두 감소율 중 작은 값을 택했다. 최소 56개를 유지할 때 이 값의 중앙값은 후보 세 개로 최대 9.65%, 여섯 개로 최대 31.04%까지 가능했다.

![기준 마찰에서, 또 두 마찰에서 동시에 파지를 유지하고 최대 힘을 20% 이상 낮출 수 있는 명령이 존재한 파지 수.](/work-log/images/dexgs_options.png)
*결과를 보고 파지별로 명령을 골랐다. 추가 후보는 각 마찰에서 원래 통과한 파지에만 시험했다. 어떤 선택지가 있었는지까지 확인했다. 후보 여섯 개를 쓰는 제어기가 720개 중 몇 개를 통과할지는 아직 알 수 없다.*
{: .figure-caption}

결과를 보기 전에 정한 방법 중 이 720개에서 세 가지 목표를 모두 달성한 것은 없었다.

## **명령을 세 개만 시험할 수 있다면**
{: #equal-budget-ko }

후보를 세 개에서 여섯 개로 늘리면 정답을 보고 고를 때 유리한 게 당연하다. 그렇다면 세 개를 고를 기회만 주고 보정량을 바꿔도 차이가 날까?

이전 실험에 쓰지 않은 생활용품 12종에서 두 물체씩 골랐다. 각 물체에서 20개씩, 모두 **24개 물체와 480개 파지**다. 1mm 접촉 보정을 끝까지 한 자세를 100%로 두었다. A는 원래 자세와 25%, 100% 보정, B는 원래 자세와 50%, 75% 보정을 시험했다. 50% 보정은 관절 목표와 손 기준 위치를 보정 전후의 중간에 놓는다는 뜻이다.

### 두 표면에서 같은 명령이 통하는 경우

원래 자세로 마찰계수 0.8과 0.55에서 모두 통과한 파지는 **48개**였다. 이 중 같은 명령 하나로 양쪽에서 모두 통과하고 두 곳에서 각각 최대 힘을 20% 이상 줄일 수 있는 파지를 셌다. 결과를 다 보고 세는 숫자다.

A와 B에서 모두 가능했던 파지가 14개, A에서만 가능했던 파지가 1개, B에서만 가능했던 파지가 11개였다. 후보 수가 같아도 **15개에서 25개**로 늘었다. 차이는 20.8%p였다. 종류별로 물체 두 개를 복원추출하고 같은 물체의 모든 파지를 묶어 1만 번 다시 계산한 95% 구간은 10.8~31.3%p였다. 48개가 나온 물체는 20개뿐이라 새 종류에서도 같은 크기의 차이가 날지는 모른다.

48개를 **하나도 빼지 않고** 결과를 보고 고르면 양쪽 감소율 중 작은 값의 중앙값은 A에서 10.81%, B에서 22.18%까지 올라갔다. 적어도 46개를 유지하되 가장 불리한 두 개는 마음대로 뺄 수 있다고 가정하면 상한이 11.94%, 23.81%다.

### 결과를 보기 전에 고르면

마찰계수 0.8에서 처음 40ms의 움직임을 직선으로 연장해 보고, 조건에 맞는 명령 중 그동안 최대 힘이 가장 작았던 것을 골랐다. 이 선택을 전부 저장하고 파일의 해시를 고정한 뒤 200ms 검사를 시작했다. 마찰을 낮춰도 다시 고르지 않았다.

비교를 하나 더 했다. A와 B를 채점하는 중에 결과를 열기 전, 자세를 고정한 채 손가락 위치 제어 이득만 기존 8에서 6이나 4로 낮추는 후보 C를 추가했다. 이득을 낮추면 관절이 목표에서 같은 만큼 밀려도 구동기가 더 약하게 반응한다. C에서 같은 명령으로 두 표면 모두에서 20% 이상 줄일 수 있는 파지는 17개였다. 세 방법 모두 세 후보를 살펴봤고, C는 같은 물체를 다시 쓴 추가 비교다.

| 마찰 | 후보 | 통과 / 480 | 기존 유지 | 탈락 / 신규 | 힘 감소율 중앙값 | 10N 이하 통과 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 0.80 | A | 89 | 77 / 81 | 4 / 12 | 0.0% | 36 |
| 0.80 | B | 90 | 79 / 81 | 2 / 11 | 21.7% | 39 |
| 0.80 | C | 80 | 80 / 81 | 1 / 0 | 0.0% | 19 |
| 0.55 | A | 55 | 41 / 48 | 7 / 14 | 9.7% | 33 |
| 0.55 | B | 61 | 44 / 48 | 4 / 17 | 27.2% | 43 |
| 0.55 | C | 49 | 45 / 48 | 3 / 4 | 0.0% | 20 |

B에서 기준 마찰의 기존 성공 **79/81개**를 지키고, 11개를 새로 얻었다. 최대 힘 10N 이하까지 요구하면 13개에서 39개로 늘었다. 마찰을 낮춰도 16개에서 43개로 늘었지만 기존 파지 48개 중 4개를 놓쳤다. 95%를 지키려면 두 개까지만 놓쳐야 한다.

마찰마다 따로 보면 감소율 중앙값이 20%를 넘었는데 같은 파지를 양쪽에 걸쳐 보면 어떻게 될까? 두 곳에서 함께 살아남은 44개에서 더 작은 감소율을 택하면 중앙값은 **14.54%**로 내려간다. 20%를 넘길 수 있었던 25개 중 실제로 그렇게 고른 것은 21개였다.

![두 표면에서 모두 통과한 원래 파지 48개를 세 후보 집합별로 나눴다. A, B, C 순으로 20% 절감에 성공한 파지는 14개, 21개, 10개였다.](/work-log/images/dexgs_three_choices.png)
*초록색은 실제로 골라서 두 표면에서 모두 20% 이상 줄인 파지다. 주황색은 그런 명령이 있었지만 고르지 못한 경우, 회색은 그런 후보가 없던 경우다. 오른쪽은 절감량에 관계없이 두 곳에서 원래 성공을 지킨 수다.*
{: .figure-caption}

### 21.7%라는 수치를 얼마나 믿을 수 있을까

물체를 하나씩 빼고 계산하니 기준 마찰에서 세 목표를 모두 넘긴 경우는 24번 중 **16번**이었다. 최대 힘 감소율 중앙값은 7.59%에서 24.55%까지 달라졌다. 물체 단위로 다시 뽑은 95% 구간도 **0~25.57%**였다. 이 표본에서 20%를 넘겼다는 것과 다음 물체에서도 그만큼 줄일 수 있다는 주장은 구분해야 한다. 반면 종류를 하나씩 통째로 빼도 B에서 두 표면에 공통으로 쓸 수 있는 명령이 있는 비율은 A보다 18.2~23.3%p 높았다.

힘이 큰 실패 사례도 있었다. 낮은 마찰에서 단지 모형 한 개에 원래 명령이 그대로 선택됐을 때 최대 합력이 669.55N까지 튀었다. 지지를 뗄 때 이미 약 11.5mm가 겹쳐 있던 실패 사례다. 낮은 마찰에서 B가 통과한 61개만 보면 가장 큰 값은 37.05N이었다. 이 값으로 실물의 안전이나 손상 여부를 판단할 수 없다.

### 더 미끄러운 표면을 가정하고 고르면

결과를 본 뒤 같은 기록에서 미리보기의 마찰계수만 0.55로 바꿔 계산했다. B의 직선 예측은 두 표면 모두에서 원래 성공 48개를 전부 지켰다. 반면 그 48개의 최대 힘 감소율 중앙값은 0%였다. 원래 명령을 유지하는 쪽으로 기울면 놓치는 파지도 줄고 힘을 덜 쓸 기회도 줄었다. 다음 검증에서는 새 물체에서 이 교환 관계가 다시 나타나는지 확인한다.

### 어떤 질문이 남았나

[Real-Time Force Regulation](https://arxiv.org/abs/2609.30082)은 접촉이 달라질 때마다 손 전체의 힘 배분을 다시 계산한다. [CoorGrasp](https://arxiv.org/abs/2607.03557)는 실행 중 촉각 피드백으로 접촉력을 조율한다. 여기서는 물체 형상을 주고 마지막 명령을 한 번 골랐다. 이 조건에서 가장 유용했던 질문은 고르는 방법이 틀린 경우와 후보 자체가 부족한 경우를 어떻게 구분할 수 있느냐였다.

같은 Mac mini M4 32GB에서 낮은 우선순위의 CPU 실험을 한 번에 하나씩 돌렸다. 720개 파지를 미리 보는 데 2분 35초, 모든 후보를 채점하는 데 원래 마찰에서 4분 26초, 낮은 마찰에서 4분 17초가 걸렸다. 세 프로세스 중 최대 상주 메모리는 약 279MiB였다. 기존 성공 파지에 명령을 추가로 시험하는 데 89초가 더 걸렸다. 물체를 불러오고 잠시 쉬는 시간까지 포함한 전체 실행 시간이다. 시뮬레이션 안에서 40ms를 미리 봤다는 사실만으로 실제 제어 주기 40ms 안에 계산할 수 있는지는 알 수 없다.
