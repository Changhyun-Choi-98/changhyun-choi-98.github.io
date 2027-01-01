---
layout: paper-brief
nav_exclude: true
section: paper
title: "Where to Touch to Grasp a Partially Occluded Part: Touching Where the Grasp Success Probability Rises Most"
description: "In a simulated shelf grasp, a G1 finger could hit a box too wide to pinch. Planning the touch for grasp success beat hit uncertainty 92.5% to 76.7%."
paper_id: arxiv:2612.50477
permalink: /paper/p/2612.50477/
comment_id: paper-2612.50477
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Naoshi Nishihashi"]
affiliations: ["Independent Researcher, Japan"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50477v1
aliases: ["Where to Touch to Grasp a Partially Occluded Part"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50477v1
  - label: Code, predictor, trial logs and videos
    url: https://github.com/Nishina-N/Physics-Informed-Touch-Selection
summary: "A simulated G1 picked the spot to probe by asking where it would pinch after each possible answer. When a hidden box could catch the finger but was too wide to grasp, this rule lifted the part in 92.5% of layouts versus 76.7% for the most unpredictable touch."
summary_ko: "Simulation 속 G1은 손끝이 높게 멈출 때와 낮게 멈출 때 각각 어디를 집을지 미리 계산해 한 번 짚을 곳을 골랐다. 손가락이 닿아도 집을 수 없는 넓은 상자를 부품 뒤에 붙이자 이 방식의 grasp success rate는 92.5%, 접촉 결과를 가장 예측하기 어려운 곳을 짚는 방식은 76.7%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.tactile-sensing, contribution.method, contribution.empirical-analysis, task.grasping, object.rigid-object, object.occlusion, object.partial-observability, scenario.tabletop, goal.success-improvement, release.open-code, release.open-weights, release.open-data, release.training-code, release.evaluation-code, release.demo-video, repro.per-trial-results, repro.environment-spec, repro.seeds]
featured_tags: [task.grasping, object.occlusion, signal.contact-binary, armmodel.unitree-g1, metric.simulation-success-rate]
conditions:
  - label: "Predicting a successful hold from six geometric features · 8,000 random pinches"
    source: "§IV-B, Fig. 5d–e, Table I, Appendix A"
    tags: [methodrole.proposed-method, backbone.mlp, learning.supervised-learning, traincoverage.single-task-training, datasource.simulation-data, collectionmethod.scripted-collection, annotation.success-label, sim.mujoco, protocol.offline-evaluation, dataquality.calibration, metric.sample-count]
  - label: "G1 with a three-finger Dex3 under a shelf · lookahead on a flange and body · 240 layouts"
    source: "§§III–V, Figs. 4–7, Tables I–III and XI, Appendix A"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, armcount.single-arm, eef.dexterous-hand, morphology.three-finger, role.planner, role.state-estimator, backbone.mlp, inference.sampling, inference.test-time-search, frame.object-frame, action.joint-position, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, robust.sensor-noise, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.depth, cameraview.head-camera, annotation.segmentation-mask, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
      - [modality.touch, granularity.per-finger, origin.simulated, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Same lookahead with a hidden wide box behind the body · 240 layouts"
    source: "§§V and VI-B, Figs. 2 and 9, Tables V and XI, Appendix A"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, armcount.single-arm, eef.dexterous-hand, morphology.three-finger, role.planner, role.state-estimator, backbone.mlp, inference.sampling, inference.test-time-search, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, probe.error-analysis, metric.success-rate]
    sensors:
      - [modality.depth, cameraview.head-camera, annotation.segmentation-mask, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
  - label: "Cond1-Only, MaxUnc and Random · matched touch selection baselines on both part types"
    source: "§IV-D, §§VI-A–B, Tables III, V and XI"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.unitree-g1, eef.dexterous-hand, morphology.three-finger, role.planner, backbone.mlp, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.depth, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
  - label: "Basic part · fix the lengths or replace the network for touch and grasp separately"
    source: "§VI-A, Tables III–IV and XI"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
  - label: "Basic part · camera alone before the first touch on 120 layouts"
    source: "§VI-C, Table VI, condition A"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, ablation.without-touch, ablation.vision-only, metric.success-rate]
    sensors:
      - [modality.depth, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Basic part · stopping on front-edge spread or predicted success · three sets of 120 layouts"
    source: "§VI-C, Tables VI–VII, Fig. 10, Table XI"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, ablation.with-touch, statistics.standard-deviation, probe.controlled-ablation, dataquality.calibration, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
  - label: "Basic part · exact and noisy fingertip heights against direct simulator contact checks"
    source: "§VI-D, Tables VIII–IX, Appendices B–C"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, robust.sensor-noise, probe.controlled-ablation, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, signal.contact-binary, origin.derived, use.planner-input, stage.inference-only]
  - label: "Basic part · simulator contact labels distinguish two or four outcomes"
    source: "§VI-D, Table VIII, Appendices B–C"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, probe.controlled-ablation, annotation.contact-label, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.touch, origin.privileged, use.planner-input, stage.inference-only]
  - label: "Two parts per scene · SmolVLM chooses among six marked grasp points in 120 trials"
    source: "Appendix D, Table X"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, family.vlm, role.planner, trainstage.training-free, modality.language, ablation.without-touch, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
figures:
  - image: /paper/p/2612.50477/images/fig2-parts.png
    alt:
      en: "Six simulated parts have different orange bodies. Three carry a wide blue box. The head camera sees the same low lip on all six."
      ko: "주황색 몸체의 위치가 다른 부품 여섯 개와 그중 세 개에 달린 파란 상자. Head camera에는 여섯 부품의 낮은 앞턱이 똑같이 보인다."
    caption:
      en: "Follow the red line across the examples. At 10 mm visibility the shelf hides the orange section the hand can pinch as well as the box it cannot."
      ko: "빨간 선 뒤는 선반에 가린다. 앞쪽 10 mm만 보이면 집을 수 있는 주황색 몸체와 너무 넓어 집기 어려운 상자가 모두 시야에서 사라진다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.50477v1#page=4
  - image: /paper/p/2612.50477/images/fig5-update.png
    alt:
      en: "Layout 56 shape candidates, simulated training grasps and two curves for the predicted chance of lifting the part."
      ko: "Layout 56에서 접촉 전후의 형상 후보, 학습에 쓴 simulation grasp와 위치별 성공 확률 곡선 두 개."
    caption:
      en: "Track the pale rows in b after a NO-HIT. Few survive resampling in c. The peak of the average in f shifts 5 mm deeper into the shelf. The estimated front face is the origin."
      ko: "b에서 NO-HIT를 받고 옅어진 후보가 c의 resampling 뒤에 줄어든다. 추정한 앞면을 원점으로 삼은 f에서 평균 성공 확률의 최댓값은 선반 안쪽으로 5 mm 이동한다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.50477v1#page=6
  - image: /paper/p/2612.50477/images/fig7-layout56.png
    alt:
      en: "The G1 touches, pinches and pulls in layout 56. The top row ends with the part in hand and the bottom row with the part falling."
      ko: "Layout 56에서 G1이 부품을 짚고 집어 꺼내는 과정. 위쪽은 부품을 들고 있고 아래쪽은 부품을 놓쳤다."
    caption:
      en: "Red marks the probe and blue the pinch. In the top row the finger lands on the low flange. In the bottom row MaxUnc touches the body itself and the subsequent grasp fails."
      ko: "빨간색은 짚은 위치, 파란색은 집은 위치다. 위에서는 낮은 앞턱에 손가락이 닿는다. 아래에서 MaxUnc는 몸체를 직접 짚은 뒤 파지에 실패한다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.50477v1#page=8
  - image: /paper/p/2612.50477/images/fig9-positions.png
    alt:
      en: "Histograms of the first touch relative to the back edge of the body, by rule and part type, with failed grasps in black."
      ko: "몸체 뒤쪽 끝을 기준으로 규칙과 부품 유형별 첫 접촉 위치를 표시한 histogram. 검은색은 파지 실패다."
    caption:
      en: "Beyond the dotted line at +12 mm the pad can no longer reach the body. Compare the first two rows on the right, where the wide box gives Cond1-Only another edge to explore."
      ko: "점선인 +12 mm를 지나면 finger pad가 몸체에 닿지 않는다. 오른쪽 열 위 두 행에서 상자의 경계까지 탐색한 Cond1-Only의 분포를 비교할 수 있다."
    locator: "Fig. 9 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.50477v1#page=10
---

## At a Glance

- **Problem.** A shelf hides the section a hand can pinch. Even when its location is uncertain, a broad fingertip may hit it almost every time.
- **Contribution.** Nishihashi chooses where a simulated Unitree G1 should probe with its middle finger before trying to lift a part.
- **Novelty.** For each probe, the planner picks a grasp for each possible outcome. It scores the probe by averaging the success probabilities of those grasps.
- **Evidence.** Across 240 layouts per part type, choosing the most unpredictable touch nearly matched the planner on a plain part. Adding a box too wide to pinch opened a 15.8 percentage point gap after one touch.
- **Limitation.** The robot knows the order of the sections and the ranges of their lengths. The author has tested the finger geometry and contact model only in MuJoCo.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why would touching the low lip help?

In layout 56 the head camera sees just 10 mm of the front of the part. The robot lowers its middle finger 11 mm back from the front face. It lands on the low lip and then pinches much farther back. The part comes out of the shelf. Another rule sends the same finger straight onto the tall section that the hand needs to pinch. This time the part drops. The difference starts with what the robot can learn from each contact. [Fig. 1](https://arxiv.org/pdf/2612.50477v1#page=2) · [Fig. 7](https://arxiv.org/pdf/2612.50477v1#page=8)

The lip, called the flange, is 4 mm high and 10–30 mm long. The body behind it is 20 mm high, 20 mm wide and 12–20 mm long. The two form one rigid part. The hand needs room on both sides of the pinch point along the body. Finding a tall surface somewhere under the finger leaves open where those edges are. [§III](https://arxiv.org/pdf/2612.50477v1#page=3)

The middle finger starts 10 mm above the top of the body and descends in 1 mm steps until contact force exceeds 0.1 N. Force stops the motion. The tip's height above the table supplies the answer. At 5.5 mm or higher it reads HIT. Anything lower gives NO-HIT, including both the flange and the table. A pad resting against an edge can leave the tip hanging beside the body. That is why a HIT can occur even when the tip is well below the 20 mm top. The simulated height reading includes Gaussian noise with a standard deviation of 1 mm. [§IV-E](https://arxiv.org/pdf/2612.50477v1#page=5) · [Table IX](https://arxiv.org/pdf/2612.50477v1#page=14)

### From one camera view to 200 possible parts

A simulated 640 × 480 head camera supplies depth and a part mask. A line through depth samples along the front edge gives the initial yaw. The planner projects 3,000 candidates into the view, removes the regions the shelf or robot hides, and compares each remaining silhouette with the noisy mask. It samples 200 candidates, favoring smaller mismatches. Each carries the planar position of the front face, yaw and both lengths. The paper calls these alternatives particles. [§IV-A](https://arxiv.org/pdf/2612.50477v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

If depth reveals points over 10 mm above the table, their positions constrain where the body starts. In layout 56 the shelf hides the whole body. The planner draws flange lengths compatible with that occlusion and keeps the prior range of body lengths. Several particles can put the same front face in the camera image and disagree by almost 20 mm about where a pinch could work.

### Which of the two possible answers would move the grasp?

First the planner needs a way to score a pinch. The author generated 8,000 simulated grasps at random positions around bodies of known dimensions. Across trials the author varied friction from 0.3 to 1.0, mass by up to 30% and finger gains by up to 20%. A binary label records whether the part stayed high enough after the hold. Of these trials 48% succeeded. [Table I](https://arxiv.org/pdf/2612.50477v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

A multilayer perceptron with two hidden layers of 64 units takes six standardized features for a particle and a proposed grasp. They are the distances inside the front and back edges, lateral offset, yaw, body length and distance past the front of the shelf board. The model learns the probability of success across the unobserved physics. The paper specifies early stopping and regularization but leaves the training loss unnamed. An 80/20 split gave 94.3% accuracy on 1,600 grasps. The released model was then fit on all 8,000. During a new trial the weights of the particles change while the network stays fixed. [§IV-B](https://arxiv.org/pdf/2612.50477v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

For every grasp point spaced 1 mm apart along the mean part axis, evaluate the network on all 200 particles. Arrange the scores in a table with one column per grasp and one row per particle. Average down each column using the current particle weights, then find the column with the highest average. That is where the robot would pinch now. The basic part uses a search range from 0 to 55 mm behind the estimated front face. [Eqs. 3–4](https://arxiv.org/pdf/2612.50477v1#page=4)

Now try possible probes every 3 mm along the same axis. For a given particle, the pad can catch the body starting 11 mm before its front edge and ending about 12 mm past its back edge. Laterally it reaches 3 mm past either side. A sigmoid smooths each boundary over a 1 mm scale. Mixing in 2% uniform probability leaves at least a 1% chance of either outcome, so a single surprising reading cannot give a particle zero likelihood. [Eqs. 5–6](https://arxiv.org/pdf/2612.50477v1#page=4)

For each probe, multiply the particle weights by the HIT likelihoods and normalize. Find the best grasp under these temporary weights. Repeat for NO-HIT. Averaging the HIT likelihoods with the original weights gives the probability q of a HIT. If the two best average grasp scores are H and N, the probe scores `q × H + (1 − q) × N`. The planner can reuse the entire table of grasp scores. Only the weights change between branches. If the same grasp wins both branches, averaging brings its score right back to the current value. Even a perfectly balanced split would buy nothing in that case.

{% assign update = page.figures[1] %}
{% include paper-figure.html figure=update lang="en" %}

### Following the NO-HIT in layout 56

The planner executes the highest-scoring probe and uses the actual outcome to update the particle weights. In this layout the true body extends from 28 to 41 mm behind the front face. At 11 mm the pad could have reached a body beginning as far back as about 22 mm. Landing on the flange therefore shifts weight toward bodies that start farther back. The filter resamples and slightly perturbs the particles. The width of the middle 90% of front-edge estimates shrinks from 18.0 to 10.5 mm. Their standard deviation after the probe is 3.4 mm. [Fig. 5](https://arxiv.org/pdf/2612.50477v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.50477v1#page=8)

The best pinch moves from 28 to 33 mm behind the estimated front face. Figure 5 uses that estimate as zero. In Figure 7 the origin is the true face, so both distances read about 2 mm longer. Mixing the two origins would put the probe and the pinch at the wrong distance from one another.

The hand raises the finger, stays under the board and slides to the chosen grasp. The thumb and middle finger stop independently at contact, then close a little farther over 0.3 seconds. The hand raises the part 1 cm, pulls it clear and lifts toward a height 6 cm above the grasp. Success requires the part to remain at least 4 cm above its initial height at the end of a two-second hold. The grasp in layout 56 passes. [§III](https://arxiv.org/pdf/2612.50477v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

MaxUnc probes 38 mm behind the true front face. Its HIT was already 96% likely in this layout. The front-edge estimates retain a standard deviation of 5.7 mm. The model predicts 0.71 success for the chosen pinch, and the hand drops the part. [Figs. 6–7](https://arxiv.org/pdf/2612.50477v1#page=7)

{% assign trial = page.figures[2] %}
{% include paper-figure.html figure=trial lang="en" %}

## Evidence

### What changes when the finger can hit a second tall section?

The author's shelf task runs in MuJoCo 3.14 at 2 ms steps. The Unitree G1 has a fixed pelvis, a three-finger Dex3 hand and inverse kinematics for seven right-arm joints. The shelf is 20 cm above the table. For each part type the author tests 60 layouts at each of four visible lengths of flange, 10, 15, 20 and 25 mm. Rules share layout seeds, perception, the trained grasp predictor and scripted hand motion in the comparison below. The simulator tests each grasp on a copy of the state. A second probe continues from the original state, with any displacement from the first probe still present. A failed test grasp cannot disturb the next probe. [§V and Table I](https://arxiv.org/pdf/2612.50477v1#page=6) · [Recording grasps](https://arxiv.org/pdf/2612.50477v1#page=7)

MaxUnc seeks a point where about half the particles put a tall section directly underneath. Cond1-Only seeks a point where the finger has roughly even odds of reporting HIT or NO-HIT. On the basic part, MaxUnc hit the body on 99% of first touches and Cond1-Only on 50%. Finger width explains why disagreement about the exact shape can coexist with near certainty about the reading. The paper adapts the selection rule of Act-VH to this binary reading. The original Act-VH also gets contact position. [§IV-D](https://arxiv.org/pdf/2612.50477v1#page=5) · [§VI-A](https://arxiv.org/pdf/2612.50477v1#page=8)

| G1 shelf grasp · 240 layouts per row | Proposed | Cond1-Only | MaxUnc | Random |
| --- | ---: | ---: | ---: | ---: |
| Basic part · one probe | 91.7% | 90.8% | 75.8% | 81.3% |
| Basic part · two probes | 97.1% | 96.3% | 75.8% | 85.4% |
| With box · one probe | 92.5% | 76.7% | 72.9% | 62.9% |
| With box · two probes | 95.8% | 77.5% | 72.5% | 53.8% |

On the basic part, the uncertain readings cluster around the two edges of the body. After one probe the proposed rule alone succeeds on seven layouts and Cond1-Only alone on five. The difference of two lifts in 240 gives 0.8 percentage points when calculated before rounding the individual rates. The 95% paired bootstrap interval spans −2.1 to +3.8 points. [Tables III and V](https://arxiv.org/pdf/2612.50477v1#page=9) · [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

The second part adds a low plate and a 60 mm wide box as tall as the body. The camera never sees the box. Each particle now includes two more unknown lengths. The probe search extends to 137 mm, while the pinch search still ends at 55 mm. The network receives no box dimensions. The author reused it after the box changed the outcome of just two of 120 deliberately offset grasps. [§V](https://arxiv.org/pdf/2612.50477v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

With the box, the proposed rule alone succeeds on 43 layouts and Cond1-Only alone on five. Those 38 extra lifts give 15.8 percentage points, with a 95% interval from +10.8 to +21.3 and exact McNemar p below 0.001. The box supplies edges whose location can be surprising while telling the hand little about the body. [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

{% assign distribution = page.figures[3] %}
{% include paper-figure.html figure=distribution lang="en" %}

Cond1-Only sent the first probe over 12 mm beyond the body's back edge in 76% of layouts. The proposed rule did so in 4%. Of 56 failed grasps by Cond1-Only, 51 followed such a probe. Could the gap simply reflect pushing the part away? On the 170 layouts where both first probes moved the part at most 1 mm, the planner still achieved 91.8% success and Cond1-Only 71.2%. Motion matters more after two probes. Restricting that comparison to the 205 layouts with at most 2 mm of motion under both rules reduces the gap from 18.3 to 9.3 points. [§VI-B](https://arxiv.org/pdf/2612.50477v1#page=9) · [Appendix E](https://arxiv.org/pdf/2612.50477v1#page=14)

### Which part of the computation earned the gain?

On the basic part, fixing the flange and body at 20 and 16 mm reduces one-probe success to 78.8%. A longer flange could explain a late body edge while leaving the visible front face in place. With lengths fixed, the estimator has to move the entire part to explain that observation, at odds with the camera. [Table III](https://arxiv.org/pdf/2612.50477v1#page=9)

A hand-tuned rule accepts pinches at least 3.5 mm inside the front edge and 2.5 mm inside the back edge, within 5 mm laterally. Using it to choose both points yields 90.8% after one probe. After two probes, keeping this rule for the probes and switching only the final grasp to the network raises success from 92.9% to 97.5%. With the network choosing the final grasp, using it for probes too gives 97.1%. These 240 layouts support a role for the network in choosing the pinch. They give little evidence that it is essential to score the probes. [Table IV](https://arxiv.org/pdf/2612.50477v1#page=9) · [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

The reading also matters. With direct simulator contact checks on the same basic layouts, splitting HIT into tip center and other finger contact, and NO-HIT into flange and miss, raises one-probe success from 89.6% to 95.4% for the planner and from 75.0% to 88.8% for MaxUnc. A near-certain hit can still locate an edge if the sensor says which part of the finger landed. These four labels require simulator access. The main trial uses a height threshold for its two outcomes. [Table VIII](https://arxiv.org/pdf/2612.50477v1#page=10) · [Appendices B–C](https://arxiv.org/pdf/2612.50477v1#page=14)

### When should the hand probe again?

On the first 120 basic layouts, success was 71.7% before probing, 92.5% after one probe and 96.7% after two. With only 10 mm visible, the first probe gave a mean prediction of 0.87 and an observed success rate of 77%. A threshold of 0.85 can stop too soon precisely where more evidence helps. Across five checkpoints on these 120 layouts, the mean squared probability error was 0.063, compared with 0.044 on the held-out predictor examples. [Table VI](https://arxiv.org/pdf/2612.50477v1#page=9) · [Fig. 10](https://arxiv.org/pdf/2612.50477v1#page=11)

The author used the first 120 layouts to set a different rule. Probe at least once and continue while the standard deviation of the body front edge is at least 3 mm, up to the budget. On layouts 120–239 with a two-probe cap, it reached 97.5% with 1.49 probes on average. On 120 additional layouts with a four-probe cap it reached 97.5% with 1.68. Always probing twice gave 97.5% and 96.7% respectively. If every particle shares the same error, even a tight cluster can point to the wrong place. [Table VII and §VI-C](https://arxiv.org/pdf/2612.50477v1#page=10)

## Further Analysis

For an occluded grasp I would start by checking whether the likely sensor readings lead to different pinch points. The box experiment shows why that question matters even when both readings are equally plausible.

**Limitation (author).** Nishihashi deliberately chose the box to separate the rules, so the experiment leaves open how often this occurs in practice and how the finger margins change on hardware. [§VII](https://arxiv.org/pdf/2612.50477v1#page=12)

**Proposed check.** Keep the candidate lengths fixed and gradually extend the true flange beyond their range, recording how often the 3 mm stopping rule accepts a tightly clustered but unsuccessful pinch.

### Related Papers

- [THING uses active touches to reconstruct visual tokens for a frozen policy](/paper/p/2612.09138/). Compare what the hidden drawer task needs to identify a target with what the shelf task needs to choose a pinch.
- [Contact CO. fits a known mesh to hand contacts during occlusion](/paper/p/2612.31204/). Its pose tracking illustrates the assumption tested by fixing the lengths here.
- [Do We Still Need Grasp Detectors? swaps two proposal scores before a simulated lift](/paper/p/2612.44553/). That test holds the proposed poses fixed and changes the advice the selector sees.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 선반이 부품에서 집을 수 있는 구간을 가린다. 그 위치가 불확실해도 폭이 넓은 손가락은 거의 매번 그 구간에 닿을 수 있다.
- **기여.** Nishihashi는 simulation에서 Unitree G1이 부품을 집기 전 중지로 한 번 짚어 볼 위치를 고른다.
- **Novelty.** 각 위치에서 나올 수 있는 결과별로 최적의 grasp를 따로 구한다. 그 grasp의 성공 확률을 각 결과가 나올 확률로 가중 평균해 짚을 곳을 정한다.
- **검증.** 부품 유형마다 240개 배치를 비교했다. 접촉 결과가 가장 불확실한 곳을 짚어도 기본 부품에서는 성적이 비슷했지만, 집기에는 너무 넓은 상자를 뒤에 붙이자 한 번 짚은 뒤의 success rate가 제안법보다 15.8%p 낮았다.
- **한계.** 로봇은 부품의 각 구간이 어떤 순서로 이어지고 길이가 어느 범위에 있는지 안다. 손가락 형상과 접촉의 관계는 MuJoCo에서만 검증했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 낮은 앞턱을 짚고도 어떻게 몸체를 집었을까?

Layout 56에서 head camera에 보이는 부분은 부품 앞쪽 10 mm뿐이다. 로봇은 부품 앞면에서 안쪽으로 11 mm 들어간 곳에 중지를 내린다. 낮은 앞턱에 손가락이 닿자 그보다 훨씬 안쪽을 집어 부품을 꺼낸다. 다른 규칙을 쓰면 같은 손가락이 집어야 할 높은 몸체에 정확히 닿는다. 그런데 이번에는 꺼내다가 부품을 떨어뜨린다. 각 위치에서 손가락이 닿았을 때 새로 알게 되는 정보가 다르다. [Fig. 1](https://arxiv.org/pdf/2612.50477v1#page=2) · [Fig. 7](https://arxiv.org/pdf/2612.50477v1#page=8)

낮은 앞턱을 flange라고 부른다. 높이 4 mm에 길이 10–30 mm다. 뒤에 이어지는 몸체는 높이와 폭이 각각 20 mm이고 길이는 12–20 mm다. 앞턱과 몸체는 한 덩어리로 움직이는 강체다. 제대로 집으려면 엄지와 중지가 마주 닿는 지점에서 몸체의 앞뒤 끝까지 여유가 있어야 한다. 손가락 어딘가에 높은 면이 닿았다는 사실만으로는 이 여유를 알기 어렵다. [§III](https://arxiv.org/pdf/2612.50477v1#page=3)

중지는 몸체 윗면보다 10 mm 높은 곳에서 시작해 1 mm씩 내려간다. 접촉력이 0.1 N을 넘으면 멈춘다. 힘은 동작을 멈추는 데 쓰고, 접촉 결과는 손끝이 탁자에서 얼마나 높은 곳에 멈췄는지로 판정한다. 5.5 mm 이상이면 HIT, 그보다 낮으면 NO-HIT다. 앞턱에 닿아도 탁자에 닿아도 NO-HIT가 나온다. 손가락 안쪽의 넓은 면인 finger pad가 몸체 모서리에 걸리면 손끝은 옆으로 처진다. 그래서 손끝 높이가 몸체 윗면인 20 mm에 한참 못 미쳐도 HIT가 가능하다. Simulation에서는 손끝 높이에 표준편차 1 mm의 Gaussian noise를 더했다. [§IV-E](https://arxiv.org/pdf/2612.50477v1#page=5) · [Table IX](https://arxiv.org/pdf/2612.50477v1#page=14)

### 카메라 영상 한 장에서 형상 후보 200개를 남기는 과정

640 × 480 해상도의 head camera에서 depth와 부품의 segmentation mask를 얻는다. 부품 앞 모서리의 depth 표본에 직선을 맞춰 먼저 yaw를 추정한다. 다음으로 형상과 위치가 다른 후보 3,000개를 카메라 영상에 투영하고 선반이나 로봇에 가리는 부분을 지운다. 남은 윤곽이 오차가 섞인 관측 mask에 가까울수록 뽑힐 확률을 높여 후보 200개를 추출한다. 이렇게 형상과 자세를 하나씩 가정해 둔 표본이 particle이다. 각 particle에는 부품 앞면 중심의 평면 좌표 두 개와 yaw, 앞턱과 몸체의 길이가 담긴다. [§IV-A](https://arxiv.org/pdf/2612.50477v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

Depth에서 탁자보다 10 mm 넘게 높은 점이 보이면 그 점들로 몸체가 시작하는 위치를 좁힐 수 있다. Layout 56에서는 몸체 전체가 선반에 가려 있다. 이때는 몸체가 보이지 않는 조건을 만족하는 범위에서 앞턱 길이를 다시 뽑고 몸체 길이의 사전 분포는 유지한다. 카메라에서 부품 앞면이 같은 자리에 보이는 후보들 사이에서도 집을 수 있는 구간의 시작점은 거의 20 mm까지 다를 수 있다.

### 손끝이 높게 멈출 때와 낮게 멈출 때 집을 곳이 달라지는가?

먼저 각 위치에서 부품을 집어 들어 올릴 확률을 추정해야 한다. 저자는 치수를 아는 부품의 몸체 주변에서 위치를 무작위로 정해 8,000번의 grasp를 simulation으로 실행했다. 마찰계수는 0.3–1.0, 질량은 기준값의 ±30%, 손가락 제어 gain은 ±20% 범위에서 바꿨다. 정해진 시간 동안 들고 난 뒤 부품 높이가 기준을 넘는지에 따라 성공과 실패를 표시했다. 전체 학습용 grasp의 48%가 성공했다. [Table I](https://arxiv.org/pdf/2612.50477v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

각 particle과 grasp 후보 한 쌍에서 표준화한 feature 여섯 개를 만든다. 집을 지점에서 몸체의 앞쪽과 뒤쪽 끝까지 거리 두 개, 옆으로 벗어난 거리, yaw, 몸체 길이, 선반 앞 모서리에서 안쪽으로 들어간 거리다. 은닉층 두 개에 각각 64개 unit을 둔 MLP가 이 입력으로 성공 확률을 학습한다. 마찰계수나 질량은 입력에 없으므로 모델은 여러 물리 조건에 걸친 평균을 예측하게 된다. 논문은 early stopping과 regularization을 명시했으며 학습 loss의 명칭은 밝히지 않았다. 80 대 20으로 나눠 1,600개로 평가한 정확도는 94.3%다. 공개 모델은 8,000개 전체로 다시 학습했다. 새 배치에서 파지를 계획할 때는 네트워크를 고정하고 particle의 가중치를 바꾼다. [§IV-B](https://arxiv.org/pdf/2612.50477v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

추정한 부품의 평균 축을 따라 1 mm 간격으로 집을 지점을 두고, 각 지점에서 particle 200개에 대해 MLP를 계산한다. 표의 한 열에 한 지점의 성공 확률 200개가 쌓인다고 생각하면 된다. 각 열을 현재 particle의 가중치로 평균해 가장 높은 열을 고르면 지금 당장 집을 위치가 나온다. 기본 부품에서 탐색 범위는 추정한 앞면부터 안쪽 55 mm까지다. [식 3–4](https://arxiv.org/pdf/2612.50477v1#page=4)

이제 같은 축 위에 3 mm 간격으로 중지를 내려 볼 후보를 둔다. 어떤 particle의 몸체보다 11 mm 앞에서부터 몸체 뒤쪽 끝을 약 12 mm 지난 곳까지는 finger pad가 몸체에 걸릴 수 있다. 옆으로도 양쪽 경계에서 3 mm씩 더 닿는다. 이 범위의 경계에서는 1 mm 단위의 sigmoid로 HIT 확률을 부드럽게 바꾼다. 여기에 균등 분포를 2% 섞으면 어느 결과든 최소 1%의 가능성을 남긴다. 예상 밖의 관측이 한 번 나와도 해당 particle의 likelihood가 바로 0이 되는 일을 막는다. [식 5–6](https://arxiv.org/pdf/2612.50477v1#page=4)

한 위치에서 HIT가 나왔다고 가정해 각 particle의 가중치에 해당 HIT의 likelihood를 곱하고 합이 1이 되게 정규화한다. 이 임시 가중치로 평균 성공 확률이 가장 높은 grasp를 찾는다. NO-HIT에도 같은 계산을 한다. 처음 가중치로 각 particle의 HIT likelihood를 평균하면 HIT가 나올 확률 q를 구할 수 있다. 두 경우에 각각 얻은 최댓값이 H와 N이라면 이 위치를 짚는 점수는 `q × H + (1 − q) × N`이다. 두 경우에 가중치만 다르니 앞서 만든 표를 그대로 쓸 수 있다. 양쪽 모두에서 같은 grasp가 최적이면 두 값을 가중 평균했을 때 그 grasp의 현재 점수로 돌아온다. 이런 곳은 결과를 맞힐 확률이 반반이어도 미리 짚을 이득이 없다.

{% assign update = page.figures[1] %}
{% include paper-figure.html figure=update lang="ko" %}

### Layout 56에서 NO-HIT를 받은 뒤

로봇은 점수가 가장 높은 곳에 중지를 내리고 실제 관측 결과로 particle의 가중치를 갱신한다. 이 배치에서 실제 몸체는 부품 앞면으로부터 28–41 mm 구간에 있다. 중지를 11 mm 지점에 내리면 앞면에서 약 22 mm 떨어진 곳에서 몸체가 시작해도 pad가 걸릴 수 있다. 그런데 손가락이 낮은 앞턱까지 내려갔으니 몸체가 더 안쪽에서 시작하는 후보의 가중치가 커진다. 가중치에 맞춰 particle을 다시 뽑고 위치와 각도에 작은 변화를 준다. 몸체 시작점 추정치의 5백분위부터 95백분위까지의 폭이 18.0 mm에서 10.5 mm로 줄었다. 관측 후 추정치의 표준편차는 3.4 mm다. [Fig. 5](https://arxiv.org/pdf/2612.50477v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.50477v1#page=8)

추정한 앞면을 기준으로 최적의 파지 위치가 28 mm에서 33 mm로 이동한다. Fig. 5가 이 추정 위치를 원점으로 삼는다. Fig. 7은 실제 앞면을 기준으로 재므로 같은 위치를 나타내는 숫자가 약 2 mm 커진다. 두 그림의 원점을 섞으면 중지로 짚은 곳과 집은 곳의 간격이 달라진다.

손은 중지를 들어 올린 뒤 선반 아래에 머물며 정해진 위치까지 옮겨 간다. 엄지와 중지는 각자 접촉한 순간 멈췄다가 두 손가락이 모두 닿으면 0.3초간 조금 더 오므린다. 부품을 1 cm 들고 선반 밖으로 꺼낸 뒤 집은 높이보다 6 cm 높은 곳까지 손을 올린다. 2초간 잡고 난 시점에 부품이 처음보다 4 cm 이상 높으면 성공이다. Layout 56에서는 이 기준을 충족했다. [§III](https://arxiv.org/pdf/2612.50477v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

같은 배치에서 MaxUnc는 실제 앞면에서 38 mm 들어간 곳을 짚었다. 이 위치에서는 짚기 전부터 HIT 확률이 96%였다. 예상대로 HIT가 나와도 몸체 시작점의 표준편차가 5.7 mm나 남았다. 선택한 grasp의 예측 성공 확률은 0.71이었고 꺼내다가 부품을 떨어뜨렸다. [Figs. 6–7](https://arxiv.org/pdf/2612.50477v1#page=7)

{% assign trial = page.figures[2] %}
{% include paper-figure.html figure=trial lang="ko" %}

## 검증 결과

### 손가락이 닿을 만한 높은 곳이 하나 더 생기면

저자가 설계한 선반 과제는 MuJoCo 3.14에서 2 ms 간격으로 물리를 계산한다. 골반을 고정한 Unitree G1에 세 손가락 Dex3를 달고 오른팔 일곱 관절의 inverse kinematics를 푼다. 선반은 탁자에서 20 cm 위에 있다. 각 부품 유형에서 앞쪽이 10, 15, 20, 25 mm 보이는 조건마다 60개씩 배치를 준비했다. 아래 비교에서는 배치를 생성한 seed와 지각 과정, 학습한 grasp 예측기, 미리 정한 손동작을 고정했다. 각각의 grasp는 simulation 상태를 복사한 곳에서 시험한다. 두 번째 접촉은 원래 상태에서 이어 가므로 첫 접촉으로 부품이 밀린 영향은 남는다. 시험 삼아 집었다가 놓친 영향은 다음 접촉으로 넘어가지 않는다. [§V와 Table I](https://arxiv.org/pdf/2612.50477v1#page=6) · [Recording grasps](https://arxiv.org/pdf/2612.50477v1#page=7)

MaxUnc는 전체 particle 중 절반가량이 바로 아래에 높은 구간이 있다고 보는 지점을 찾는다. Cond1-Only는 손가락이 실제로 보고할 HIT와 NO-HIT의 확률이 반반에 가까운 지점을 찾는다. 기본 부품에서 첫 접촉으로 몸체에 닿은 비율은 MaxUnc가 99%, Cond1-Only가 50%였다. 손가락 폭 때문에 특정 좌표에 몸체가 있는지를 놓고 의견이 갈려도 손끝이 어떻게 멈출지는 거의 확실할 수 있다. MaxUnc는 Act-VH의 위치 선택 규칙을 이진 관측에 맞게 적용한 비교군이다. 원래 Act-VH에서는 접촉 위치까지 얻는다. [§IV-D](https://arxiv.org/pdf/2612.50477v1#page=5) · [§VI-A](https://arxiv.org/pdf/2612.50477v1#page=8)

| G1 선반 파지 · 행마다 240개 배치 | 제안법 | Cond1-Only | MaxUnc | Random |
| --- | ---: | ---: | ---: | ---: |
| 기본 부품 · 1회 | 91.7% | 90.8% | 75.8% | 81.3% |
| 기본 부품 · 2회 | 97.1% | 96.3% | 75.8% | 85.4% |
| 상자 부착 · 1회 | 92.5% | 76.7% | 72.9% | 62.9% |
| 상자 부착 · 2회 | 95.8% | 77.5% | 72.5% | 53.8% |

기본 부품에서 결과를 예측하기 어려운 곳은 몸체 앞뒤 경계 주변에 모인다. 한 번 짚은 뒤 제안법만 성공한 배치는 7개, Cond1-Only만 성공한 배치는 5개다. 240개 중 2건이므로 반올림 전 성공률을 기준으로 계산한 차이는 0.8%p다. 배치를 짝지어 bootstrap으로 구한 95% 신뢰구간은 −2.1에서 +3.8%p까지다. [Tables III, V](https://arxiv.org/pdf/2612.50477v1#page=9) · [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

두 번째 부품은 몸체 뒤에 낮은 판을 달고 그 위에 몸체와 높이가 같은 폭 60 mm 상자를 얹었다. 카메라에는 상자가 전혀 보이지 않는다. 각 particle이 추정할 길이는 판과 상자까지 두 개 더 늘어난다. 중지로 짚을 후보는 137 mm까지 펼치고 집을 후보는 원래의 55 mm까지로 유지한다. 네트워크 입력에는 상자의 치수가 없다. 저자는 일부러 집을 위치를 어긋나게 한 120번의 시도에서 상자를 붙였을 때 결과가 2번만 바뀐 것을 확인하고 같은 모델을 썼다. [§V](https://arxiv.org/pdf/2612.50477v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50477v1#page=13)

상자를 붙이면 제안법만 성공한 배치는 43개, Cond1-Only만 성공한 배치는 5개다. 한 번 짚고 집었을 때 순증한 38건은 15.8%p에 해당한다. 95% 신뢰구간은 +10.8에서 +21.3%p이며 exact McNemar 검정의 p값은 0.001 미만이다. 상자의 끝도 어디 있는지 맞히기 어려운 경계다. 그 위치를 알아내도 손가락이 집어야 할 몸체의 위치는 별로 좁혀지지 않는다. [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

{% assign distribution = page.figures[3] %}
{% include paper-figure.html figure=distribution lang="ko" %}

첫 번째로 짚은 곳이 몸체 뒤쪽 끝을 12 mm 넘게 지난 배치는 Cond1-Only에서 76%, 제안법에서 4%였다. Cond1-Only가 파지에 실패한 56개 중 51개가 이런 위치를 짚었다. 손가락이 부품을 밀어 버려서 생긴 차이일까? 두 규칙 모두 첫 접촉으로 부품이 1 mm 이하로 움직인 170개 배치에서도 성공률은 제안법 91.8%, Cond1-Only 71.2%였다. 두 번 짚은 뒤에는 부품 이동의 영향이 더 크다. 두 규칙 모두 이동량이 2 mm 이하인 205개 배치로 좁히면 두 번 짚은 뒤 성공률 차이가 18.3%p에서 9.3%p로 줄어든다. [§VI-B](https://arxiv.org/pdf/2612.50477v1#page=9) · [Appendix E](https://arxiv.org/pdf/2612.50477v1#page=14)

### 성능에 기여한 계산은 어느 단계인가?

기본 부품의 앞턱과 몸체 길이를 각각 20 mm와 16 mm로 고정하면 한 번 짚고 집은 성공률이 78.8%로 낮아진다. 실제 앞턱이 평균보다 길다면 영상에 보이는 앞면은 그대로여도 몸체가 더 안쪽에서 시작한다. 길이를 고정한 추정기는 이를 설명하려면 부품 전체를 안으로 옮겨야 하므로 앞면을 관측한 카메라와 충돌한다. [Table III](https://arxiv.org/pdf/2612.50477v1#page=9)

손으로 정한 거리 규칙은 몸체 앞쪽 끝에서 3.5 mm 이상, 뒤쪽 끝에서 2.5 mm 이상 안으로 들어오고 옆으로 5 mm 이내에 있는 grasp를 성공으로 간주한다. 이 규칙으로 짚을 곳과 집을 곳을 모두 고르면 한 번 짚은 뒤 90.8%가 성공한다. 두 번 짚는 조건에서 접촉 위치에는 거리 규칙을 유지하고 마지막 파지 위치만 네트워크로 고르면 92.9%에서 97.5%로 오른다. 마지막 파지를 네트워크가 고르는 상태에서 접촉 위치까지 네트워크로 고르면 97.1%다. 이 240개 배치는 네트워크가 집을 곳을 정하는 데 도움이 된다는 근거를 제공한다. 짚을 곳까지 네트워크로 평가해야 한다는 근거는 약하다. [Table IV](https://arxiv.org/pdf/2612.50477v1#page=9) · [Table XI](https://arxiv.org/pdf/2612.50477v1#page=15)

접촉에서 읽어 내는 정보도 중요하다. 같은 기본 부품 배치에서 simulator 내부의 접촉을 직접 조회한 뒤 HIT를 손끝 중심과 나머지 부위로, NO-HIT를 앞턱과 빗나감으로 나눴다. 같은 직접 조회 방식에서 결과를 두 가지에서 네 가지로 늘리면 한 번 짚은 뒤 제안법은 89.6%에서 95.4%로, MaxUnc는 75.0%에서 88.8%로 오른다. 거의 확실히 닿는 위치에서도 손가락의 어느 부분이 닿았는지 알면 모서리가 가까운지 짐작할 수 있다. 이 네 가지 구분에는 simulator 내부 정보가 필요하다. 주 실험에서는 손끝 높이로 두 가지만 구분했다. [Table VIII](https://arxiv.org/pdf/2612.50477v1#page=10) · [Appendices B–C](https://arxiv.org/pdf/2612.50477v1#page=14)

### 한 번 더 짚어야 할 때는 언제인가?

기본 부품의 처음 120개 배치에서는 바로 집으면 71.7%, 한 번 짚으면 92.5%, 두 번 짚으면 96.7%가 성공했다. 앞쪽 10 mm만 보이면 한 번 짚은 뒤 예측한 성공 확률은 평균 0.87인데 실제 성공률은 77%였다. 예측값이 0.85 이상이면 그만 짚는 규칙은 추가 관측이 필요한 순간에 탐색을 끝낼 수 있다. 이 120개 배치에서 첫 접촉 전부터 네 번째 접촉 후까지 다섯 시점의 확률 예측에 대한 평균제곱오차는 0.063이었다. 예측기 학습에서 따로 떼어 평가한 표본에서는 0.044였다. [Table VI](https://arxiv.org/pdf/2612.50477v1#page=9) · [Fig. 10](https://arxiv.org/pdf/2612.50477v1#page=11)

저자는 처음 120개 배치에서 다른 중단 기준을 정했다. 적어도 한 번은 짚고, 몸체 시작점의 표준편차가 3 mm 이상이면 허용 횟수 안에서 다시 짚는다. 최대 두 번을 허용한 배치 120–239에서는 평균 1.49번 짚어 97.5%가 성공했다. 최대 네 번을 허용한 추가 120개 배치에서는 평균 1.68번으로 97.5%가 성공했다. 항상 두 번 짚으면 각각 97.5%, 96.7%였다. 모든 particle이 같은 방향으로 틀렸다면 서로 가깝게 모이고도 잘못된 곳을 가리킬 수 있다. [Table VII와 §VI-C](https://arxiv.org/pdf/2612.50477v1#page=10)

## 추가 분석

가려진 부품을 집어야 한다면 필자는 센서가 돌려줄 만한 값에 따라 최적의 파지 위치가 달라지는지부터 확인하겠다. 상자를 붙인 실험은 두 결과가 나올 확률이 비슷한 위치에서도 이 질문이 왜 중요한지 보여 준다.

**한계(저자).** Nishihashi는 두 규칙이 갈릴 것으로 예상하고 상자를 골랐으므로 실제 환경에서 이런 상황이 얼마나 자주 생기는지, 실물 손가락으로 바꾸면 어디까지 닿는지는 더 검증해야 한다. [§VII](https://arxiv.org/pdf/2612.50477v1#page=12)

**확인 제안.** 후보 길이의 범위를 유지한 채 실제 앞턱 길이를 범위 밖으로 조금씩 늘려 가며, 추정치가 촘촘히 모여 3 mm 기준으로 탐색을 멈추고도 파지에 실패하는 빈도를 측정해 보자.

### 관련 논문

- [THING은 능동적으로 물체를 만져 고정된 policy에 넣을 visual token을 복원한다](/paper/p/2612.09138/). 서랍 안에서 목표물을 식별하는 데 필요한 정보와 선반에서 집을 자리를 고르는 데 필요한 정보를 비교할 수 있다.
- [Contact CO.는 가림 중에 손이 닿은 위치에 알려진 mesh를 맞춰 자세를 추적한다](/paper/p/2612.31204/). 여기서 형상 길이를 고정한 비교군이 어떤 전제에 기대는지 보여 준다.
- [Do We Still Need Grasp Detectors?는 simulation에서 물체를 들기 전 두 grasp 후보의 점수를 맞바꾼다](/paper/p/2612.44553/). 후보의 자세를 고정하고 선택자가 받는 조언을 바꾸는 실험이다.
