---
layout: paper-brief
nav_exclude: true
section: paper
title: "Old Ideas, New Authors: Agent-Tuned Grasp Programs Rival Learned Models"
description: "GraspProg beat GraspGen by 27 fetches in simulation. On a real UR5e, a shared filter adjusted 13 of 49 executed grasps."
paper_id: arxiv:2612.50692
permalink: /paper/p/2612.50692/
comment_id: paper-2612.50692
date: '2027-01-01'
published_on: '2026-12-31'
language: en
comments: true
authors: ["Srinivas Kantha Reddy", "Avinash Siravuru", "Karthik Desingh"]
affiliations: ["University of Minnesota Twin Cities", "Independent Researcher"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50692v1
aliases: ["GraspProg", "SuperQProg"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50692v1
  - label: Project
    url: https://rpm-lab-umn.github.io/graspprog/
  - label: Code
    url: https://github.com/sri299792458/GraspProg
summary: "GraspProg, a geometric grasp generator that coding agents tuned on labeled objects, fetched 341 of 588 targets in simulation against GraspGen’s 314. On a real UR5e, only three of 25 placements gave different outcomes for GraspProg and GraspGen-X."
summary_ko: "Coding agent가 파지 성공·실패 기록을 바탕으로 기하 규칙을 조정한 GraspProg는 FetchBench simulation 588개 과제 중 341개에 성공해 GraspGen보다 27개를 더 풀었다. 실제 UR5e에서는 25개 배치 중 세 배치에서만 GraspProg와 GraspGen-X의 성공 여부가 갈렸다."
paper_format: method
paper_tags: [domain.robotics, domain.computer-vision, domain.optimization, topic.robot-manipulation, topic.agentic-robotics, topic.3d-perception, contribution.method, contribution.empirical-analysis, goal.interpretability, goal.generalization, release.open-code]
featured_tags: [task.grasping, agent.code-generation, modality.point-cloud, metric.simulation-success-rate, metric.real-robot-success-rate]
conditions:
  - label: "GraspProg development · Claude Opus 5.5 edits evaluated on paired Objaverse training objects"
    source: "§III-A, Appendix A, Table II (pp. 3, 10)"
    tags: [methodrole.proposed-method, family.llm, agent.code-generation, agent.tool-use, task.grasping, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, resourcerole.training-source, annotation.success-label, split.object-split, protocol.offline-evaluation, metric.task-score, statistics.standard-error, statistics.paired-trials]
  - label: "GraspProg · complete surfaces and calibrated single views on GraspGen validation and ACRONYM objects"
    source: "Fig. 1, §§III-B–C and IV-A, Tables III–IV (pp. 1, 3–5, 10–11)"
    tags: [methodrole.proposed-method, task.grasping, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, inference.sampling, inference.reranking, action.cartesian-pose, frame.object-frame, protocol.offline-evaluation, resourcerole.evaluation-source, exposure.held-out, unseen.unseen-object, metric.task-score, statistics.paired-trials, statistics.standard-error, repro.hyperparameters]
    sensors:
      - [modality.point-cloud, origin.simulated, use.planner-input, stage.offline-assessment]
  - label: "Released GraspGen Franka model · complete clouds and rendered views with repeated points and no camera calibration"
    source: "§§II, IV-A, Fig. 2, Appendix D, Table IV (pp. 2, 4–5, 11)"
    tags: [methodrole.baseline, modelscope.specialist-model, task.grasping, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, mechanism.diffusion, inference.sampling, inference.reranking, action.cartesian-pose, frame.object-frame, protocol.offline-evaluation, probe.matched-baseline, exposure.held-out, unseen.unseen-object, metric.task-score, statistics.paired-trials, statistics.standard-error]
    sensors:
      - [modality.point-cloud, origin.simulated, use.planner-input, stage.offline-assessment]
  - label: "GraspGen rescoring under joint rotations and grasp reach on rods and enlarged objects"
    source: "§IV-B, Fig. 3, Appendix F, Tables VI–VIII (pp. 5–6, 12)"
    tags: [audittarget.model-audit, task.grasping, eef.parallel-gripper, modality.point-cloud, protocol.offline-evaluation, probe.input-perturbation, probe.stress-test, auditoutcome.sensitivity, auditoutcome.failure-mode, dataquality.coverage]
  - label: "GraspProg · 588 FetchBench tasks with a segmented target and up to 100 plans"
    source: "§IV-A, Fig. 2, Appendix E, Table V (pp. 4–5, 11)"
    tags: [methodrole.proposed-method, evalenv.simulation, task.grasping, armcount.single-arm, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, role.planner, action.cartesian-pose, object.clutter, exposure.out-of-distribution, unseen.unseen-object, statistics.paired-trials, statistics.standard-error, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.planner-input, stage.inference-only]
  - label: "GraspGen · same reachability and planning checks on the same FetchBench tasks"
    source: "§IV-A, Fig. 2, Appendix E, Table V (pp. 4–5, 11)"
    tags: [methodrole.baseline, evalenv.simulation, task.grasping, armcount.single-arm, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, mechanism.diffusion, inference.sampling, role.planner, action.cartesian-pose, object.clutter, probe.matched-baseline, exposure.out-of-distribution, unseen.unseen-object, statistics.paired-trials, statistics.standard-error, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.planner-input, stage.inference-only]
  - label: "FetchBench · randomly ordered labeled grasps through the same planner"
    source: "Appendix E, Table V (p. 11)"
    tags: [methodrole.baseline, evalenv.simulation, task.grasping, eef.parallel-gripper, role.planner, object.clutter, annotation.success-label, metric.success-rate]
  - label: "GraspProg · UR5e and extended Robotiq 2F-85 tips with width-dependent insertion depth"
    source: "§IV-C, Fig. 4, Appendix G, Table IX (pp. 6–7, 13)"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur5e, eefmodel.robotiq-2f-85, morphology.two-finger, transfer.cross-embodiment-transfer, task.grasping, scenario.tabletop, action.cartesian-pose, role.planner, protocol.manual-rating, statistics.paired-trials, statistics.standard-error, metric.success-rate, repro.per-trial-results]
    sensors:
      - [modality.depth, modality.point-cloud, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
  - label: "GraspGen-X · same 25 UR5e placements, gripper extensions and table filter"
    source: "§IV-C, Fig. 4, Appendix G, Table IX (pp. 6–7, 13)"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur5e, eefmodel.robotiq-2f-85, morphology.two-finger, task.grasping, scenario.tabletop, action.cartesian-pose, role.planner, protocol.manual-rating, probe.matched-baseline, statistics.paired-trials, statistics.standard-error, metric.success-rate, repro.per-trial-results]
    sensors:
      - [modality.depth, modality.point-cloud, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
  - label: "Separately tuned GraspProg · MultiGripperGrasp pose test with a Robotiq three-finger hand"
    source: "Appendices A and H, Table II (pp. 10, 13)"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, morphology.three-finger, task.grasping, modality.point-cloud, exposure.held-out, split.object-split, statistics.paired-trials, statistics.standard-error, metric.success-rate]
  - label: "GraspGen-X · MultiGripperGrasp simulation on 57 test objects with a Robotiq three-finger hand"
    source: "Appendix H (p. 13)"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, morphology.three-finger, task.grasping, modality.point-cloud, probe.matched-baseline, exposure.held-out, split.object-split, statistics.paired-trials, statistics.standard-error, metric.success-rate]
  - label: "SuperQProg · separate programs for ShapeNet surfaces and partially observed apartment furniture"
    source: "§IV-E, Table I, Appendices A and I, Tables X–XI (pp. 6–7, 10, 14)"
    tags: [methodrole.proposed-method, agent.code-generation, modality.point-cloud, protocol.offline-evaluation, object.partial-observability, mechanism.iterative-refinement, objective.reconstruction, metric.task-score, statistics.paired-trials]
  - label: "SuperFlex · released deformable model on ShapeNet and fine-tuned model on apartment furniture"
    source: "§IV-E, Table I, Appendix I, Table XI (pp. 6–7, 14)"
    tags: [methodrole.baseline, modality.point-cloud, protocol.offline-evaluation, object.partial-observability, objective.reconstruction, metric.task-score, statistics.paired-trials]
  - label: "GraspProg on training objects and GraspGen server requests during FetchBench"
    source: "§IV-D and Appendix J (pp. 6, 14)"
    tags: [task.grasping, acceleration.compilation, metric.latency]
figures:
  - image: /paper/p/2612.50692/images/fig1-headphones.png
    alt:
      en: "Eight panels trace a depth view of headphones through fitted parts to the top grasp on the headband."
      ko: "헤드폰의 depth 영상에서 곡면 조각을 맞추고 헤드밴드를 잡는 1순위 grasp까지 찾는 여덟 단계."
    caption:
      en: "Compare the rings in panel 2 with the columns in panel 3. The program removes 96 table points and adds 4,000 points to estimate the hidden side. Only the measured points can supply the camera evidence in panel 7."
      ko: "2번의 동그라미와 3번에서 늘어난 점의 열을 비교해 보자. 테이블 위 점 96개를 지우고 가려진 쪽을 추정할 점 4,000개를 더한다. 7번에서 카메라가 실제로 본 영역을 판단할 때는 측정한 점만 쓴다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.50692v1#page=1
  - image: /paper/p/2612.50692/images/fig2-coverage.png
    alt:
      en: "Four scatterplots of grasp scores and one comparison of simulated FetchBench success rates."
      ko: "두 방법의 grasp score를 비교한 산점도 네 개와 FetchBench simulation의 success rate."
    caption:
      en: "Above the diagonal GraspProg scores higher. Compare the first two panels before reading the last one, where the unit changes from a score for one object to the fraction of tasks completed."
      ko: "대각선 위에서는 GraspProg의 점수가 높다. 앞 두 칸에서 입력에 따라 차이가 어떻게 달라지는지 보자. 마지막 칸에서는 측정 단위가 물체별 점수에서 과제를 끝낸 비율로 바뀐다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.50692v1#page=5
  - image: /paper/p/2612.50692/images/fig3-geometry.png
    alt:
      en: "Grasp centers around a bottle and along a ladder scaled to one meter."
      ko: "병 둘레와 길이 1 m로 확대한 사다리에 놓인 grasp 중심점."
    caption:
      en: "Panels 2 and 3 also resample the bottle. The fixed-candidate rotation test appears in Table VI. Panel 4 uses an earlier GraspProg. At the ladder ends, look for blue centers beyond the dashed circle."
      ko: "2·3번에서 병의 표면을 다시 샘플링했다. 후보를 고정한 회전 실험은 Table VI에 있다. 4번은 초기 GraspProg다. 오른쪽 사다리 양 끝에서 점선 원을 벗어난 파란 점을 찾아보자."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.50692v1#page=6
  - image: /paper/p/2612.50692/images/fig4-placements.png
    alt:
      en: "The real gripper lifts a marker. Paired rows show a hold, drop, miss or missing plan for each of 25 placements."
      ko: "실제 gripper가 마커를 든 모습과 25개 배치에서 두 방법별로 표시한 유지, 낙하, 헛잡기, 계획 실패."
    caption:
      en: "Read the two columns for the marker, 12 mm and 102 mm high. Both methods held it both ways. Only the lower placement has rings indicating that the filter moved both poses before execution."
      ko: "높이가 12 mm와 102 mm인 마커의 두 열을 보자. 두 방법 모두 두 배치에서 성공했다. 자세를 수정했다는 바깥 고리는 마커를 눕힌 열에서만 두 점에 모두 붙어 있다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.50692v1#page=7
---

## At a Glance

- **Problem.** A robot can find hundreds of good places to pinch an object and still have no way to reach any of them. How much does a learned grasp generator buy over carefully tuned geometry?
- **Contribution.** Coding agents wrote GraspProg, a program that turns a point cloud into up to 2,000 ranked poses of an open gripper.
- **Novelty.** Labeled grasps decide which edits survive. At execution, fitted shapes suggest where the fingers could close and the camera measurements help rank those choices.
- **Evidence.** GraspProg scored higher on complete objects in GraspGen’s validation set. The gap narrowed to within two standard errors on single views. On simulated basket tasks it fetched 56.1% of targets against 37.8%.
- **Limitation.** Only one attempt per method was allowed on each real placement. A shared planner and table filter could change which pose the robot executed.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Would the fingers close on the headband or on empty space?

Look at the gap between the ear cups in Figure 1. One smooth shape could enclose both cups and the air between them. A planner might then avoid a perfectly good approach through the gap. The opposite error matters too. A model that leaves out part of the band invites a finger to pass through solid material. GraspProg treats these two errors differently. [§III-B](https://arxiv.org/pdf/2612.50692v1#page=3)

The camera above the headphones sees 2,337 points. Some along the outline belong to the table. The program samples triples near that boundary, fits a plane through each triple and checks how many other points agree. Removing 96 table points leaves 2,241 observations. The program extends these points away from the camera to estimate the thickness of the band and cups. It puts the back plane beyond the deepest point by 15% of the observed depth range and shortens the columns near the outline. The 4,000 new points in panel 3 are estimates. They can help fit a surface, but they cannot confirm that the camera saw a contact there. [Fig. 1](https://arxiv.org/pdf/2612.50692v1#page=1) · [Table III](https://arxiv.org/pdf/2612.50692v1#page=10)

The program puts the cloud on a voxel grid, closes small gaps and floods the grid from outside. Unreachable cells define the estimated solid. Each connected region starts with one **superquadric**, a shape described by three half-lengths, two exponents, a center and a rotation. Both exponents equal to one give an ellipsoid. Lowering them flattens the faces. One piece of the band in the drawing has half-lengths of 53, 19 and 12 mm and two exponents of 0.65.

For each observed point, draw a ray from the center of that part through the point. The distance along the ray between the point and the fitted surface gives the residual. Levenberg–Marquardt fitting minimizes squared residuals, weighting points outside the part more heavily because the hand could hit material the fit missed. A second penalty counts both empty cells inside the part and solid cells left uncovered. A piece bridging the ear cups encloses empty cells even if its surface passes close to the outermost observations. The program tries splitting a region with k-means, refits the pieces and keeps the split if the reduction in error justifies the extra parts. It stops when no split qualifies or it reaches 16 parts, as it does here. [Eqs. 1–2](https://arxiv.org/pdf/2612.50692v1#page=3)

### How can 4,137 points give 9,000 candidates?

The program samples the outer surface of the union of those 16 parts. At each point it follows the inward normal through the material to find the first surface facing the other way. The two fingers could press against one another across that span. This is the **antipodal** test. For the Franka gripper with an 80 mm opening, the span must be under 78 mm. Several approach directions can share a closing axis, so the same section of the headband yields several grasps. [§III-C](https://arxiv.org/pdf/2612.50692v1#page=4)

The fingers straddle the material at a nominal insertion depth of 82 mm derived from labeled grasps. The open hand needs clearance and at least three surface samples must lie between the pads. In this run, 4,137 surface samples yield 9,000 candidates for scoring. The score is a weighted sum. Opposing normals, clearance and relative width have weights of +3, +1.5 and −1.5. Wide contact patches add points, while a grasp far from the object center loses some. The features have different scales, so a larger weight need not contribute more to the score. [Table III](https://arxiv.org/pdf/2612.50692v1#page=10)

Now the measured points matter again. In panel 7, the 56 measured points between the fingers raise the score of the proposed grasp. Points near the hand can also signal a collision, and a finger that enters unseen space incurs a penalty. This step can demote a grasp across an uncertain back surface even if the fitted part looks ideal.

GraspProg suppresses near duplicates within 2 mm and 2°, takes the first 700 by score and favors spatial separation when filling the list to 2,000. If the arm cannot reach the best pose, a different approach farther down the list may help. Panel 8 draws the winning grasp closed on the band. The actual output is a ranked list of six-degree-of-freedom poses of the **open** gripper relative to the object. The paper reports no physical lift of these headphones. [Fig. 1](https://arxiv.org/pdf/2612.50692v1#page=1) · [§III](https://arxiv.org/pdf/2612.50692v1#page=3)

### Which decisions came from the data?

The authors specified the two stages and a way to grade the grasps. Six Claude Opus 5.5 agents started with an empty program, a gripper mesh and an interface. The original input consisted of 3,500 surface points in meters with no normals or preferred up direction. Initially, only the 11 parameters per fitted part could pass to grasp generation. For single views the authors added camera calibration and allowed the second stage to consult measured points when ranking. No reference decomposition told the agents how to cut the headband into pieces.

The agents could use 5,274 Objaverse training objects with grasp labels, revisiting 400 for development. In the final search, each proposed performance edit faced the existing program on a fresh sample of 1,000 training views and the complete clouds of 500 of those objects. The full-list score or top-ten precision had to improve by more than two paired standard errors. The other measure could lose at most 0.001 in score or 0.010 in precision. Complete-cloud score could fall by at most 0.01, with no increase in program errors. The resulting program has 1,075 lines of code and about 140 tuned parameters. It generates poses without calling the coding agent or running a neural network. [§III-A](https://arxiv.org/pdf/2612.50692v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10)

Compiling the inner loops brought GraspProg to 0.98 seconds per object on one CPU thread. Its GPU version took 0.48 seconds on training objects. GraspGen’s median of 0.49 seconds came from 11,258 server requests during FetchBench. The workloads differ, and the authors lack the cost of training and serving the coding model. The small final program alone tells us little about total development cost. [§IV-D](https://arxiv.org/pdf/2612.50692v1#page=6) · [Appendix J](https://arxiv.org/pdf/2612.50692v1#page=14)

## Evidence

### Can a better ranking rescue the same list?

GraspGen uses diffusion to generate poses and a discriminator to rank them. Both methods receive the same 3,500 surface points for a complete object. For a rendered view, GraspGen gets 3,500 points including repeats. GraspProg gets the distinct points from that view, the camera position and the angle subtended by a pixel. The two methods therefore have different information about the camera. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4)

At rank *k*, **precision** measures the share of good grasps so far. A valid pose must clear the object, avoid duplicating a higher pose and match a successful label. The evaluator considers successful and failed labels within 2 cm and 30°, then picks the closest gripper base by position. **Coverage** asks what fraction of all successful labels have a valid collision-free proposal within 2 cm of their base position. Here orientation drops out. Two poses can be close enough for coverage and too different in angle for a precision match. [Appendix C](https://arxiv.org/pdf/2612.50692v1#page=11)

Each new rank contributes its precision times the increase in coverage. Revisiting the same patch adds nothing if it covers no new labels. Since precision never exceeds one, the final coverage caps the score under every reordering of this list. GraspGen scored higher on 200 complete validation objects. On 21 of those, even this ceiling for GraspProg fell below GraspGen’s actual score. In the other direction, reordering alone could not close the gap for GraspGen on 186 of 585 objects. The remaining cases are unresolved. A missing pose could have disappeared during fitting, sampling or selection of the final list. [§V](https://arxiv.org/pdf/2612.50692v1#page=7)

{% assign coverage = page.figures[1] %}
{% include paper-figure.html figure=coverage lang="en" %}

| Offline grasp score · Franka | Objects or views | GraspProg | GraspGen | Paired gap ± one standard error |
| --- | ---: | ---: | ---: | ---: |
| Validation · complete | 786 | 0.743 | 0.688 | +0.055 ± 0.005 |
| Validation · single view | 658 | 0.601 | 0.594 | +0.008 ± 0.007 |
| ACRONYM · complete | 4,804 | 0.734 | 0.662 | +0.072 ± 0.002 |
| ACRONYM · single view | 4,802 | 0.598 | 0.562 | +0.035 ± 0.002 |

The authors calculate differences before rounding and call a gap within two paired standard errors level. One of the 787 validation objects lacked a stored view, leaving 786 for the initial comparison. They exclude 128 validation views where the rendered object floats above or penetrates the table by over 1 cm. Including them increases the single-view gap to 0.051. On ACRONYM the gain comes from 3,758 views of isolated objects. Both score 0.511 on the 1,044 table views, and top-ten precision across all views is close at 0.715 and 0.710. How deeply the planner searches matters. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.50692v1#page=11)

The team discarded an exploratory program that had used ACRONYM. New agents started the evaluated program from scratch on Objaverse and kept it fixed on both ACRONYM and FetchBench. Those two transfer tests draw on the same object collection. [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

### Does rotating the coordinates change which grasp comes first?

Across 787 validation objects the authors kept GraspGen’s 2,000 candidates per object fixed and rescored them. Repeating the same input retained 95.8% of the best 100. Rotating the points and every pose together preserved relative geometry but retained only 34.8%. On 58 roughly symmetric objects, the authors averaged unit vectors pointing toward the grasps around the symmetry axis. Their mean vector grows longer when grasps cluster on one side. On matched final inputs its length averaged 0.321 for GraspProg and 0.415 for GraspGen in the top 100, against 0.085 for successful labels. Both rankings concentrate grasps. [Tables VI–VII](https://arxiv.org/pdf/2612.50692v1#page=12)

{% assign probes = page.figures[2] %}
{% include paper-figure.html figure=probes lang="en" %}

GraspGen also clips each base coordinate to about 0.306 m from the cloud center. The midpoint between pads lies another 89 mm along the approach direction, so the observed reach depends on orientation. On 40 objects enlarged to one meter, the authors examined surface points beyond 0.35 m from the center. A feasible grasp had to clear the mesh with the hand open and enclose at least eight surface samples between the pads. Such a grasp had its center within 5 cm of 34% of those outer points for GraspProg and 1.3% for GraspGen. Near the center the figures were 16% and 19%. A physical lift would also depend on mass, contact forces and arm motion. [§IV-B](https://arxiv.org/pdf/2612.50692v1#page=5) · [Appendix F](https://arxiv.org/pdf/2612.50692v1#page=12)

### Which extra grasps reach a target in clutter?

On FetchBench the simulated Franka gets a segmented target cloud. Inverse kinematics checks for collision-free configurations before and at the grasp. The same planner tries up to 100 survivors in each method’s order and the arm executes the first complete plan. Each method ran once per task in the 98 scenes that loaded for both. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4) · [Table V](https://arxiv.org/pdf/2612.50692v1#page=11)

| FetchBench simulation | Tasks | GraspProg | GraspGen | Difference in percentage points |
| --- | ---: | ---: | ---: | ---: |
| Shelf | 273 | 55.3% | 50.9% | +4.4 |
| Table | 146 | 61.6% | 59.6% | +2.1 |
| Basket | 82 | 56.1% | 37.8% | +18.3 |
| Drawer | 87 | 62.1% | 65.5% | −3.4 |
| All | 588 | 341 fetched | 314 fetched | +4.6 ± 2.2 |

Baskets account for 15 of the 27 extra successes. Across all tasks, 58.0% versus 53.4% clears the authors’ two-standard-error threshold narrowly. The uncertainty calculation treats tasks sharing a scene as independent. Feeding randomly ordered labeled grasps through the same checks reached 69.7%. That result includes the planner’s own failures and leaves room for both generators to improve. [Appendix E](https://arxiv.org/pdf/2612.50692v1#page=11) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

### Why did both methods lift the flat marker?

A person clicked the marker in an overhead depth image. Segmentation left up to 2,000 depth points for both methods. Each returned 2,000 poses for a UR5e with a Robotiq 2F-85. The long fingertips advance as they close, so GraspProg now sets insertion depth from the gap between the fingers. GraspGen-X received a gripper description with the extensions. [§IV-C](https://arxiv.org/pdf/2612.50692v1#page=6)

A common filter checked the measured table and object points. cuRoboV2-Fast processed candidates in batches of 40, seeking a complete approach, insertion and lift. Only after every unmodified option failed could the filter revisit table obstructions and back the hand up in 2 mm steps to a limit of 40 mm. For the flat marker, the filter moved the GraspProg pose back 28 mm and the GraspGen-X pose back 18 mm. Both held through the lift. Upright, both worked without an edit. On the knife, the planner found no path for GraspProg and the arm stayed still. GraspGen-X moved back 16 mm and closed without catching it. Both knife attempts counted as failures. [Table IX](https://arxiv.org/pdf/2612.50692v1#page=13)

{% assign placements = page.figures[3] %}
{% include paper-figure.html figure=placements lang="en" %}

Across 25 placements of 16 objects, the operator alternated which method went first and reset each object to its mark between attempts. Each got one attempt. Both succeeded on 17 placements and failed on five. GraspProg alone succeeded once and GraspGen-X alone twice, yielding 18/25 against 19/25, a difference of −4 ± 7 percentage points. The operator knew which method ran. The data leave either direction plausible. [§IV-C](https://arxiv.org/pdf/2612.50692v1#page=6) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

The shared filter moved four GraspProg poses and nine GraspGen-X poses across the 49 executed motions. Counting only successful lifts with the original poses gives 14 versus 13. The filter intervened precisely when planning had failed, so removing the edited trials selects different placements for each method. Those counts cannot predict how the two generators would fare in a new experiment without pose adjustment. [Fig. 4](https://arxiv.org/pdf/2612.50692v1#page=7) · [Appendix G](https://arxiv.org/pdf/2612.50692v1#page=13)

### How far does the program transfer?

For the Robotiq three-finger hand, the agents wrote a new contact search and tuned it separately on MultiGripperGrasp. In Isaac Sim 2023.1.1 the authors tested the first 50 poses on a complete cloud and a single view for each of 57 objects, giving 5,700 poses per method. GraspProg held 75.7% and GraspGen-X 75.8%. The reported paired gap was −0.2 ± 1.5 percentage points before rounding the rates. Replaying recorded grasps reproduced only 79–83% of outcomes after a joint speed adjustment. [Appendix H](https://arxiv.org/pdf/2612.50692v1#page=13)

The separate **SuperQProg** experiment asks whether the fitted pieces fill the object, including regions a gripper might never touch. It fits boxes, allows the resulting parts to bend and taper, and penalizes overlap. Both methods get 4,096 points. Against SuperFlex, volume intersection over union reaches 0.843 versus 0.718 on 8,751 complete ShapeNet objects and 0.609 versus 0.560 on 740 partially observed furniture objects scored against their full shapes. The team monitored 875 of the ShapeNet test objects during development. These scores measure a different program from the one that produced the headphone grasp. [Table I](https://arxiv.org/pdf/2612.50692v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10)

## Further Analysis

I would use the coverage ceiling to decide where to spend the next round of code edits. When the ceiling is too low, tracing a missing contact from the surface fit to the final list can identify a place to intervene.

**Limitation (authors).** A single hardware session with repeated objects and a shared pose correction leaves substantial uncertainty about the value of the original proposals. [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

**Proposed check.** Replay both lists at depths of 10, 100 and 2,000 with the same collision checks, logging the first feasible rank before and after correction, then repeat the feasible lifts with a judge blind to the generator.

### Related Papers

- [How a grasp detector study measures coverage by replaying each candidate](/paper/p/2612.44553/) shows what a list can achieve when success requires an actual simulated lift.
- [How AgenDexGrasp adjusts the opening of a new hand and responds to drift](/paper/p/2612.37328/) extends the role of agent-written code into the closing motion.
- [How PRIME adds GraspGen alongside segmentation and collision avoidance](/paper/p/2612.33800/) shows why a change in task success can be hard to attribute to the grasp generator alone.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손가락을 맞대어 물체를 잡을 만한 곳을 수백 군데 찾아도 팔이 어느 곳에도 닿지 않을 수 있다. 기하 규칙을 충분히 조정해도 학습한 grasp generator가 더 유리할까?
- **기여.** Coding agent가 작성한 GraspProg는 point cloud를 받아 열린 gripper의 pose를 최대 2,000개까지 순서대로 제안한다.
- **Novelty.** 코드 수정안을 채택할 때는 기존 파지의 성공·실패 label을 쓴다. 실행할 때는 물체에 맞춘 곡면에서 후보를 찾고 카메라로 실제 측정한 점을 순위에 반영한다.
- **검증.** GraspGen 검증 물체의 표면 전체가 주어지면 GraspProg의 점수가 높았다. 한 시점만 주면 차이가 표준오차의 두 배 안으로 줄었다. 바구니에서 목표물을 꺼내는 simulation에서는 56.1% 대 37.8%였다.
- **한계.** 실제 로봇은 배치마다 각 방법으로 한 번씩만 시도했다. 두 방법이 함께 쓰는 planner와 테이블 충돌 필터에 따라 실제 실행하는 pose가 달라질 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손가락이 헤드밴드를 잡을까, 허공에서 닫힐까?

Figure 1에서 양쪽 이어컵 사이의 틈을 보자. 매끈한 곡면 하나로 이어컵 두 개를 감싸면 그 사이의 빈 공간까지 물체 안에 들어간다. 팔이 그 틈을 지나 접근할 수 있는데도 planner가 그 경로를 피할 수 있다. 반대로 헤드밴드 일부가 형상에서 빠지면 손가락이 실제로는 막힌 곳을 통과하려 든다. GraspProg는 두 오차에 서로 다른 비용을 매긴다. [§III-B](https://arxiv.org/pdf/2612.50692v1#page=3)

헤드폰 위의 카메라가 얻은 점은 2,337개다. 외곽선 부근에는 테이블 위의 점도 섞여 있다. 프로그램은 이 부근에서 점을 세 개씩 뽑아 평면을 만들고 주변의 다른 점들이 얼마나 잘 들어맞는지 확인한다. 테이블에 속하는 96개를 빼고 나면 관측점 2,241개가 남는다. 이 점들을 카메라에서 멀어지는 방향으로 늘려 밴드와 이어컵의 두께를 추정한다. 가장 깊은 점에서 관측한 깊이 범위의 15%만큼 더 들어간 곳에 뒷면을 두되, 가장자리에서는 점을 늘리는 길이를 줄인다. 3번 그림에서 추가한 점 4,000개는 추정값이다. 표면을 맞추는 데 쓸 수 있지만 카메라가 그 접촉점을 봤다는 근거로 쓸 수는 없다. [Fig. 1](https://arxiv.org/pdf/2612.50692v1#page=1) · [Table III](https://arxiv.org/pdf/2612.50692v1#page=10)

다음으로 작은 공간 단위인 voxel로 나눈 격자에 점들을 놓고 작은 구멍을 메운 뒤 바깥에서부터 빈칸을 채운다. 밖에서 채울 수 없는 칸을 물체 내부로 간주한다. 서로 연결된 영역마다 **superquadric**을 하나씩 맞춘다. 이 곡면은 세 축을 따라 잰 길이의 절반, 지수 두 개, 중심과 회전으로 정해진다. 두 지수가 모두 1이면 타원체가 되고 지수를 낮추면 면이 평평해진다. 그림에서 밴드 조각 하나의 세 반축 길이는 53, 19, 12 mm이고 두 지수는 모두 0.65다.

각 조각의 중심에서 관측점을 지나는 반직선을 그어 보자. 이 선을 따라 관측점과 곡면 사이에서 잰 거리가 residual이다. Levenberg–Marquardt 방법으로 그 제곱의 합을 줄인다. 관측점이 곡면 밖에 있으면 실제 물체가 모델보다 튀어나와 손가락이 부딪힐 수 있으므로 가중치를 더 준다. 곡면이 빈칸을 감싼 경우와 물체 안의 칸을 놓친 경우에는 별도의 penalty가 붙는다. 이어컵 사이를 메운 조각은 가장 바깥쪽 관측점에 곡면이 잘 들어맞더라도 안에 빈칸을 품게 된다. 프로그램은 오차가 큰 영역을 k-means로 나누고 곡면을 다시 맞춰 본다. 조각 수를 늘릴 만큼 오차가 줄 때만 분할을 채택한다. 더 나눌 곳이 없거나 이번 헤드폰처럼 조각이 16개가 되면 멈춘다. [Eqs. 1–2](https://arxiv.org/pdf/2612.50692v1#page=3)

### 점 4,137개에서 어떻게 후보 9,000개가 나올까?

16개 조각을 합친 형상의 바깥 표면에서 점을 뽑는다. 한 점에서 표면에 수직인 방향으로 안쪽을 따라가며 반대편을 향하는 첫 표면을 찾는다. 두 손가락이 이 구간을 사이에 두고 서로를 향해 누를 수 있는지 보는 **antipodal** 검사다. 최대 80 mm까지 벌어지는 Franka gripper에서는 이 구간의 폭이 78 mm 미만이어야 한다. 손가락을 닫는 축이 같아도 축 둘레에서 여러 방향으로 접근할 수 있다. 밴드의 같은 단면에서도 여러 grasp가 나오는 이유다. [§III-C](https://arxiv.org/pdf/2612.50692v1#page=4)

두 손가락 사이에 물체가 오도록 중심을 맞춘다. 삽입 깊이의 기준은 label이 있는 grasp에서 구한 82 mm다. 열린 손이 표면과 부딪히지 않고 두 패드 사이에 표면 샘플이 세 개 이상 있어야 한다. 이번 실행에서는 표면에서 뽑은 점 4,137개로 후보 9,000개를 만들어 점수를 매겼다. 점수는 각 항의 가중합이다. 두 법선이 마주 보는 정도, 손가락 주변의 여유, 잡을 부위의 상대적인 폭에 각각 +3, +1.5, −1.5의 가중치를 준다. 접촉 면적이 넓으면 가점하고 물체 중심에서 멀면 감점한다. 각 항의 값이 분포하는 범위가 달라서 가중치 크기만으로 영향력을 알기는 어렵다. [Table III](https://arxiv.org/pdf/2612.50692v1#page=10)

여기서 카메라로 측정한 점이 다시 등장한다. 7번 그림에서 손가락 사이에 있는 관측점 56개가 이 후보의 점수를 높인다. 반면 손에 너무 가까운 점은 충돌 위험을 알리고 손가락이 카메라에 가린 공간으로 들어가면 감점한다. 추정한 뒷면의 모양이 손가락에 잘 맞아 보여도 그곳이 실제로 어떻게 생겼는지 알기 어려우면 후보의 순위가 내려갈 수 있다.

GraspProg는 위치 차이가 2 mm 이내이고 각도 차이가 2° 이내인 중복 후보를 걸러 낸다. 처음 700개는 점수순으로 고르고 이후에는 서로 떨어진 위치를 우선해 2,000개까지 채운다. 팔이 1순위 pose에 닿지 않을 때 목록 뒤쪽의 다른 접근 방향이 도움이 될 수 있다. 8번 그림은 1순위 후보에서 손가락을 닫아 밴드를 잡은 모습을 그렸다. 프로그램이 반환하는 값은 물체를 기준으로 표현한 **열린 gripper**의 6자유도 pose 목록이다. 논문에는 이 헤드폰을 실물로 들어 올린 결과가 없다. [Fig. 1](https://arxiv.org/pdf/2612.50692v1#page=1) · [§III](https://arxiv.org/pdf/2612.50692v1#page=3)

### 데이터가 결정한 부분은 어디일까?

저자들은 두 단계의 역할과 grasp 채점 방식을 정했다. Claude Opus 5.5 agent 여섯 개가 빈 프로그램, gripper mesh, 두 함수의 입출력 규격에서 출발했다. 처음 입력은 m 단위의 표면점 3,500개로 법선이나 위쪽 방향 정보가 없었다. 형상을 맞추는 함수에서 후보를 만드는 함수로는 조각당 11개의 parameter만 넘길 수 있었다. 단일 시점으로 확장하면서 카메라 보정값을 추가하고 두 번째 단계가 순위를 정할 때 측정한 점을 참조할 수 있게 했다. 헤드밴드를 어느 위치에서 나누라고 알려 주는 정답은 주지 않았다.

Agent들은 grasp label이 있는 Objaverse 학습 물체 5,274개를 쓸 수 있었고, 이 중 400개를 개발에 반복해서 썼다. 마지막 탐색에서는 성능을 바꾸는 수정안이 나올 때마다 학습용 단일 시점 1,000개를 새로 뽑고 그중 물체 500개의 전체 point cloud도 준비했다. 같은 입력에 기존 코드와 수정안을 실행해 전체 목록의 점수나 상위 10개 precision 중 하나가 대응 차이의 표준오차 두 배를 넘어 개선돼야 했다. 다른 지표에 허용한 하락 폭은 점수라면 0.001, precision이라면 0.010이었다. 전체 표면을 준 조건의 점수 하락은 0.01 이내여야 하고 프로그램 오류도 늘어선 안 됐다. 완성된 프로그램은 1,075줄의 코드와 조정한 parameter 약 140개로 동작한다. 파지 후보를 만들 때 coding agent를 호출하거나 신경망을 실행할 필요가 없다. [§III-A](https://arxiv.org/pdf/2612.50692v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10)

안쪽 반복문을 컴파일한 GraspProg는 CPU 스레드 하나에서 물체당 0.98초가 걸렸다. GPU 버전으로 학습 물체를 처리하면 0.48초였다. GraspGen의 중앙값 0.49초는 FetchBench 실행 중 서버에 보낸 요청 11,258건에서 나왔다. 측정한 작업이 서로 다르고 저자들은 coding model의 학습·서비스 비용을 알 수 없었다. 결과물인 프로그램이 작다는 사실만으로 전체 개발 비용을 비교하기는 어렵다. [§IV-D](https://arxiv.org/pdf/2612.50692v1#page=6) · [Appendix J](https://arxiv.org/pdf/2612.50692v1#page=14)

## 검증 결과

### 같은 후보의 순위만 바꿔도 점수를 따라잡을 수 있을까?

GraspGen은 diffusion으로 pose를 만들고 discriminator로 순위를 매긴다. 물체 전체를 볼 때는 두 방법에 같은 표면점 3,500개를 준다. 한 시점에서 렌더링한 영상의 경우 GraspGen은 중복을 포함해 3,500개를 받는다. GraspProg는 같은 영상에서 중복을 뺀 점들과 함께 카메라 위치와 한 픽셀이 차지하는 각도를 받는다. 두 방법이 이용할 수 있는 카메라 정보에 차이가 있다. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4)

*k*번째까지의 **precision**은 그중 좋은 grasp의 비율이다. 유효한 pose가 물체와 충돌하지 않고 상위 후보와 중복되지 않으며 성공 label과 일치해야 한다. 평가기는 위치 차이 2 cm와 회전 차이 30° 이내의 성공·실패 label을 모두 모은 뒤 gripper base 위치가 가장 가까운 label을 고른다. **Coverage**의 분모는 성공 label 전체다. 각 성공 label의 base 위치에서 2 cm 이내에 유효하고 충돌 없는 후보가 하나라도 있는지 센다. 여기서는 방향을 따지지 않는다. 위치가 가까워 coverage에는 기여해도 방향 차이가 커서 precision에서는 성공으로 인정받지 못할 수 있다. [Appendix C](https://arxiv.org/pdf/2612.50692v1#page=11)

새 순위에서 늘어난 coverage에 그때까지의 precision을 곱해 점수에 더한다. 같은 부위에 다시 접근해 새로 포함한 label이 없으면 더할 값이 없다. Precision은 최대 1이므로 후보 순서를 어떻게 바꿔도 전체 목록의 coverage가 점수 상한이다. 검증 물체의 표면 전체를 줬을 때 GraspGen이 이긴 물체가 200개였다. 이 중 21개에서는 GraspProg의 점수 상한이 이미 GraspGen의 실제 점수보다 낮았다. 반대로 GraspProg가 이긴 585개 중 186개에서는 GraspGen이 순서만 바꿔서는 따라잡을 수 없었다. 나머지는 이 검사만으로 판단할 수 없다. 필요한 pose가 사라진 시점도 곡면을 맞출 때인지, 후보를 뽑을 때인지, 마지막 목록을 추릴 때인지 더 추적해야 한다. [§V](https://arxiv.org/pdf/2612.50692v1#page=7)

{% assign coverage = page.figures[1] %}
{% include paper-figure.html figure=coverage lang="ko" %}

| Offline grasp score · Franka | 물체 또는 시점 수 | GraspProg | GraspGen | 대응 차이 ± 표준오차 |
| --- | ---: | ---: | ---: | ---: |
| 검증 물체 · 전체 표면 | 786 | 0.743 | 0.688 | +0.055 ± 0.005 |
| 검증 물체 · 단일 시점 | 658 | 0.601 | 0.594 | +0.008 ± 0.007 |
| ACRONYM · 전체 표면 | 4,804 | 0.734 | 0.662 | +0.072 ± 0.002 |
| ACRONYM · 단일 시점 | 4,802 | 0.598 | 0.562 | +0.035 ± 0.002 |

저자들은 반올림 전 값으로 대응 차이를 구하고 그 크기가 표준오차의 두 배 이내면 우열을 가리기 어렵다고 봤다. 검증 물체 787개 중 한 개는 저장된 영상이 없어 786개로 비교를 시작했다. 물체가 테이블 위로 1 cm 넘게 뜨거나 그 안으로 1 cm 넘게 파고든 검증 영상 128개를 제외했다. 이 영상까지 포함하면 단일 시점의 격차는 0.051로 커진다. ACRONYM에서 단일 시점의 이득은 물체만 렌더링한 3,758개에서 나온다. 테이블이 보이는 1,044개에서는 둘 다 0.511이다. 모든 단일 시점에서 상위 10개 precision은 0.715와 0.710으로 비슷했다. 실제로 planner가 목록의 몇 번째까지 살펴보는지가 중요해진다. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.50692v1#page=11)

연구진은 앞서 ACRONYM을 써 본 탐색용 프로그램을 폐기했다. 새 agent들이 Objaverse로 처음부터 다시 작성한 프로그램을 고정해 ACRONYM과 FetchBench에 적용했다. 두 전이 실험은 같은 물체 모음에서 표본을 가져온다. [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

### 좌표계를 돌리면 먼저 시도할 grasp도 바뀔까?

저자들은 검증 물체 787개 각각에 대해 GraspGen이 제안한 후보 2,000개를 고정하고 점수를 다시 계산했다. 같은 입력을 반복하면 상위 100개 중 95.8%가 남았다. 점들과 모든 후보를 함께 회전해 물체와 손의 상대적인 위치와 방향을 유지했는데도 34.8%만 남았다. 회전 대칭에 가까운 물체 58개에서는 대칭축 둘레에서 각 grasp 쪽을 향하는 단위벡터를 평균했다. 한쪽으로 몰릴수록 평균 벡터가 길어진다. 최종 검증의 동일한 입력에서 상위 100개를 보면 이 길이가 GraspProg는 평균 0.321, GraspGen은 0.415였다. 성공 label 전체의 0.085에 비해 두 방법 모두 한쪽에 몰린다. [Tables VI–VII](https://arxiv.org/pdf/2612.50692v1#page=12)

{% assign probes = page.figures[2] %}
{% include paper-figure.html figure=probes lang="ko" %}

GraspGen은 point cloud 중심을 기준으로 gripper base의 각 좌표를 약 ±0.306 m로 제한한다. 두 패드의 중점은 base에서 접근 방향으로 89 mm 더 나간 곳에 있어 실제로 제안할 수 있는 위치는 방향에 따라 달라진다. 물체 40개의 가장 긴 변을 1 m로 확대한 뒤 중심에서 0.35 m보다 먼 표면점을 살폈다. 열린 손이 mesh와 충돌하지 않고 두 패드 사이에 표면 샘플이 여덟 개 이상 있는 grasp를 골랐다. 이런 grasp의 중심이 5 cm 이내에 있는 바깥쪽 점의 비율은 GraspProg가 34%, GraspGen이 1.3%였다. 중심 부근에서는 각각 16%, 19%였다. 커진 물체의 무게까지 감당하며 들어 올릴 수 있는지는 별도로 시험해야 한다. [§IV-B](https://arxiv.org/pdf/2612.50692v1#page=5) · [Appendix F](https://arxiv.org/pdf/2612.50692v1#page=12)

### 주변에 다른 물체가 있을 때 어디서 더 꺼냈을까?

FetchBench에서는 시뮬레이션 속 Franka가 목표물 영역을 분리한 point cloud를 받는다. 역기구학으로 파지 직전과 파지 시점에 충돌 없는 팔 자세가 있는지 검사한다. 같은 planner가 검사를 통과한 후보를 각 방법이 제안한 순서대로 최대 100개까지 검토하고, 팔은 처음으로 경로 전체가 나온 계획을 실행한다. 두 방법이 모두 불러올 수 있었던 98개 장면에서 과제마다 각 방법을 한 번씩 실행했다. [§IV-A](https://arxiv.org/pdf/2612.50692v1#page=4) · [Table V](https://arxiv.org/pdf/2612.50692v1#page=11)

| FetchBench simulation | 과제 수 | GraspProg | GraspGen | 차이(%p) |
| --- | ---: | ---: | ---: | ---: |
| 선반 | 273 | 55.3% | 50.9% | +4.4 |
| 테이블 | 146 | 61.6% | 59.6% | +2.1 |
| 바구니 | 82 | 56.1% | 37.8% | +18.3 |
| 서랍 | 87 | 62.1% | 65.5% | −3.4 |
| 전체 | 588 | 341건 성공 | 314건 성공 | +4.6 ± 2.2 |

성공 횟수가 늘어난 27건 중 15건이 바구니에서 나왔다. 전체 success rate는 58.0% 대 53.4%로 저자들이 기준으로 삼은 표준오차 두 배를 근소하게 넘는다. 이때 표준오차는 같은 장면을 공유하는 과제들도 서로 독립이라고 보고 계산했다. 데이터셋에 label이 있는 grasp를 무작위 순서로 같은 검사에 통과시키면 69.7%까지 올랐다. 이 값에도 planner가 실패한 경우가 포함된다. 두 generator 모두 더 개선할 여지가 있다. [Appendix E](https://arxiv.org/pdf/2612.50692v1#page=11) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

### 누워 있는 마커를 두 방법 모두 어떻게 잡았을까?

사람이 위에서 내려다보는 depth 영상에서 마커를 클릭했다. Segmentation으로 물체를 분리하고 depth에서 얻은 점 최대 2,000개를 두 방법에 똑같이 줬다. 두 방법 모두 UR5e에 달린 Robotiq 2F-85용 pose를 2,000개씩 반환했다. 길게 연장한 손끝은 손가락을 닫을수록 앞으로 나간다. 이를 반영해 GraspProg에서는 손가락 사이의 간격에 따라 삽입 깊이를 정하도록 바꿨다. GraspGen-X에는 연장한 손끝을 반영한 gripper 정보를 줬다. [§IV-C](https://arxiv.org/pdf/2612.50692v1#page=6)

공통 필터는 측정한 테이블과 물체 점들을 기준으로 충돌을 검사했다. cuRoboV2-Fast는 후보를 40개씩 처리하며 접근부터 삽입과 들어 올리기까지 모두 가능한 경로를 찾았다. 원래 자세로 경로를 하나도 찾지 못한 경우에만 테이블에 막힌 후보를 다시 살펴봤다. 접근해 온 방향을 거슬러 2 mm씩 최대 40 mm까지 물러나게 하는 방식이다. 누운 마커에서 필터는 GraspProg의 자세를 28 mm, GraspGen-X의 자세를 18 mm 뒤로 옮겼다. 두 방법 모두 들어 올릴 때까지 마커를 놓치지 않았다. 마커를 세워 두면 두 방법 모두 자세를 고치지 않고 성공했다. 칼을 집을 때는 GraspProg로 경로를 찾지 못해 팔이 움직이지 않았다. GraspGen-X에서는 16 mm 물러났지만 손가락이 허공에서 닫혔다. 둘 다 실패로 기록했다. [Table IX](https://arxiv.org/pdf/2612.50692v1#page=13)

{% assign placements = page.figures[3] %}
{% include paper-figure.html figure=placements lang="ko" %}

물체 16개로 만든 배치 25개에서 사람이 매번 물체를 표시한 위치에 되돌려 놓고 두 방법의 실행 순서를 번갈아 바꿨다. 방법별 시도는 한 번씩이다. 두 방법 모두 성공한 배치가 17개, 모두 실패한 배치가 5개였다. GraspProg만 성공한 배치가 한 개, GraspGen-X만 성공한 배치가 두 개여서 총 18/25 대 19/25였다. 차이는 −4 ± 7%p다. 채점자는 어느 방법을 실행했는지 알고 있었다. 이 자료로는 어느 쪽이 앞설 가능성도 배제하기 어렵다. [§IV-C](https://arxiv.org/pdf/2612.50692v1#page=6) · [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

실제로 팔이 움직인 49번 중 공통 필터가 자세를 수정한 횟수는 GraspProg 4번, GraspGen-X 9번이다. 원래 자세로 들어 올리는 데 성공한 횟수만 세면 14번 대 13번이다. 경로를 찾지 못했을 때만 필터가 개입했으므로 수정한 시도를 빼면 방법마다 남는 배치가 달라진다. 이 횟수로는 자세 수정을 허용하지 않는 새 실험에서 어느 방법이 유리할지 알 수 없다. [Fig. 4](https://arxiv.org/pdf/2612.50692v1#page=7) · [Appendix G](https://arxiv.org/pdf/2612.50692v1#page=13)

### 완성한 프로그램은 어디까지 옮겨 쓸 수 있을까?

Robotiq 세 손가락 핸드에는 접촉점을 찾는 규칙을 새로 만들고 MultiGripperGrasp로 별도 프로그램을 조정했다. Isaac Sim 2023.1.1에서 물체 57개마다 전체 표면과 단일 시점 두 입력을 쓰고 입력마다 상위 50개 pose를 시험했다. 방법당 5,700개 pose에서 파지를 유지한 비율은 GraspProg 75.7%, GraspGen-X 75.8%다. 반올림 전 값으로 계산해 보고한 대응 차이는 −0.2 ± 1.5%p다. 관절 속도 제한을 조정한 뒤에도 기존 grasp를 재실행했을 때 기록과 일치하는 비율은 79–83%에 그쳤다. [Appendix H](https://arxiv.org/pdf/2612.50692v1#page=13)

별도 프로그램인 **SuperQProg**는 손가락이 전혀 닿지 않을 수 있는 영역까지 조각들이 잘 채우는지 다룬다. 상자를 먼저 맞춘 뒤 조각을 구부리거나 한쪽을 가늘게 만들 수 있고 겹치는 부피에는 penalty를 준다. 비교하는 두 방법에 같은 점 4,096개를 준다. 예측한 입체와 정답이 공유하는 부피를 둘의 합집합 부피로 나눈 IoU는 ShapeNet 전체 표면 8,751개에서 SuperQProg 0.843, SuperFlex 0.718이었다. 일부만 보이는 가구 740개를 전체 형상과 대조했을 때는 0.609와 0.560이었다. 저자들은 개발 중에 ShapeNet 시험 물체 875개로 진행 상황을 확인했다. 이 점수는 헤드폰의 grasp를 만든 프로그램과 별개로 해석해야 한다. [Table I](https://arxiv.org/pdf/2612.50692v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50692v1#page=10)

## 추가 분석

필자라면 전체 후보의 coverage로 점수 상한을 계산해 다음에 코드를 어디부터 고칠지 정하겠다. 상한이 낮은 물체에서는 필요한 접촉점 하나를 골라 곡면을 맞출 때부터 최종 후보를 고를 때까지 어느 단계에서 놓쳤는지 추적할 수 있다.

**한계(저자).** 한 차례의 실물 실험에서 일부 물체를 반복해 쓰고 공통 필터가 자세를 수정한 만큼 처음 제안한 후보 자체가 얼마나 유용했는지에는 불확실성이 남는다. [§V](https://arxiv.org/pdf/2612.50692v1#page=8)

**확인 제안.** 같은 충돌 검사로 두 목록을 10개, 100개, 2,000개까지 다시 검토하면서 자세 수정 전후에 경로가 처음 나온 순위를 기록하고, 경로가 확보된 파지를 반복 실행해 어떤 방법을 썼는지 모르는 사람이 채점하면 어떨까?

### 관련 논문

- [후보를 하나씩 재실행해 coverage를 재는 grasp detector 연구](/paper/p/2612.44553/)는 simulation에서 실제로 물체를 들어 올려야 성공할 때 목록만으로 어디까지 가능한지 보여 준다.
- [AgenDexGrasp가 새 손의 벌림 폭을 정하고 물체의 움직임에 대응하는 방식](/paper/p/2612.37328/)을 보면 agent가 작성한 코드의 역할이 손가락을 닫는 동작까지 이어진다.
- [PRIME이 segmentation, 충돌 회피와 함께 GraspGen을 추가한 실험](/paper/p/2612.33800/)은 전체 성공률 변화에서 grasp generator만의 기여를 가려내기 어려운 경우다.
