---
layout: paper-brief
nav_exclude: true
section: paper
title: "Agentic Robotic Ultrasound with an LLM Coding Agent"
description: "An LLM coding agent wrote a 125 Hz ultrasound probe controller. Why did one of five kidney scans on an abdominal phantom fail despite two 10-second holds?"
paper_id: arxiv:2612.37225
permalink: /paper/p/2612.37225/
comment_id: paper-2612.37225
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Joonho Seo", "Seongbo Shim", "Deokgi Jeong"]
affiliations: ["Department of Robot Applications, Korea Institute of Machinery and Materials"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37225v1
aliases: ["Agentic Robotic Ultrasound", "us-robot-scan"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37225v1
  - label: Skill plugin and scripts
    url: https://github.com/JSeo-KIMM/roboticUS/tree/main/plugins/us-robot-scan
  - label: Epigastric scan video
    url: https://youtu.be/r75HuETwBKY
  - label: Kidney views video
    url: https://youtu.be/emrsdh1-o-E
  - label: Liver search video
    url: https://youtu.be/2zzUXarfWIE
summary: "An LLM coding agent wrote a 125 Hz force controller and chose ultrasound views from recorded images. The robot held both kidney views for 10 seconds each in all five phantom trials, but only four matched the shape criteria derived from manual scans."
summary_ko: "LLM coding agent가 125 Hz로 접촉력을 조절하는 코드를 쓰고, 촬영한 초음파 영상을 보고 다음 단면을 골랐다. 복부 모형에서 신장의 두 단면을 10초씩 유지한 다섯 번 중 수동 촬영에서 정한 형태 기준까지 통과한 건 네 번이었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.system, contribution.method, artifact.controller, artifact.toolkit, system.rua, system.code-as-policy, family.llm, agent.tool-use, agent.code-generation, agent.skill-library, agent.replanning, agent.self-verification, goal.interpretability, goal.contact-safety, release.open-code, release.demo-video, repro.per-trial-results]
featured_tags: [system.code-as-policy, agent.skill-library, signal.measured-wrist-6d-wrench, control.admittance-control, metric.real-robot-success-rate]
conditions:
  - label: "UR3e · Claude Opus 5.5 · caudal sweep on the supine ABDFAN phantom · five runs"
    source: "§§II.A–D and III.A–C, Eqs. 1–2, Figs. 1, 4–7 and Tables IV–VI, XI–XII"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.controller, role.verifier, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, task.tool-use, object.sustained-contact, scenario.multi-stage, action.policy-code, action.cartesian-twist, control.velocity-control, control.admittance-control, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.peak-force, metric.cycle-time, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, signal.6d-wrench, site.wrist, granularity.end-effector, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.language, use.planner-input, stage.inference-only]
  - label: "UR3e · Claude Opus 5.5 · kidney search and two views on the prone ABDFAN phantom · five runs"
    source: "§§II.A–D, III.A–B and III.D, Eqs. 1–2, Figs. 1, 4, 8–9 and Tables IV, VII–VIII, XI–XII"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.controller, role.verifier, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, task.tool-use, object.sustained-contact, scenario.multi-stage, action.policy-code, action.cartesian-twist, control.velocity-control, control.admittance-control, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.peak-force, metric.cycle-time, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, signal.6d-wrench, site.wrist, granularity.end-effector, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.language, use.planner-input, stage.inference-only]
  - label: "Manual B-mode ultrasound reference for kidney shape · three images per view on the same phantom"
    source: "§III.D, pp. 10–11 and Table VIII, p. 13"
    tags: [protocol.offline-evaluation, datasource.real-world-data, dataunit.frame, resourcerole.evaluation-source]
    sensors:
      - [origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "UR3e · Claude Opus 5.5 · liver target search and revisit on the supine ABDFAN phantom · five runs"
    source: "§§II.A–E, III.A–B and III.E–F, Eqs. 1–2, Figs. 1, 4, 10–15 and Tables IV, IX–XII"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.controller, role.verifier, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, task.tool-use, object.sustained-contact, scenario.multi-stage, action.policy-code, action.cartesian-twist, control.velocity-control, control.admittance-control, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.peak-force, metric.cycle-time, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, signal.6d-wrench, site.wrist, granularity.end-effector, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.language, use.planner-input, stage.inference-only]
figures:
  - image: /paper/p/2612.37225/images/figure-1.webp
    alt:
      en: "The UR3e, force sensor, two cameras and ultrasound scanner connect to three loops on the host computer."
      ko: "UR3e, force sensor, 카메라 두 대와 초음파 장비에서 host computer의 세 loop로 신호가 들어가는 구조."
    caption:
      en: "Follow the blue arrows from the F/T sensor to the force loop and back to the robot controller. The dashed orange arrows carry scripts and records between the agent and the host."
      ko: "파란 화살표를 따라가면 F/T sensor에서 force control loop를 거쳐 robot controller로 명령이 돌아간다. 주황색 점선은 agent와 host가 스크립트와 기록을 주고받는 경로다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.37225v1#page=3
  - image: /paper/p/2612.37225/images/figure-9.webp
    alt:
      en: "Five kidney search lines on the back of the repositioned phantom and a side view of the UR3e in run 2."
      ko: "위치를 바꾼 모형의 등에 그린 다섯 번의 신장 탐색 경로와 2회차의 UR3e 측면 모습."
    caption:
      en: "Compare the green lines in runs 2 and 4. Each follows the spine in the new placement. The magenta arrow indicates the local surface normal."
      ko: "2회차와 4회차의 녹색 선은 모형을 돌려 놓은 만큼 방향이 달라져도 각각 척추와 평행하다. 자홍색 화살표는 해당 위치의 surface normal이다."
    locator: "Fig. 9 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.37225v1#page=12
  - image: /paper/p/2612.37225/images/figure-8.webp
    alt:
      en: "Pairs of short- and long-axis kidney images and the corresponding pressing and resultant force traces for all five runs."
      ko: "다섯 번 촬영한 신장 단축·장축 영상 쌍과 각 시행의 pressing force와 resultant force 기록."
    caption:
      en: "In (b), the blank gap separates two scripts. The plunge to zero after the short-axis hold marks the lift for centering. During rotation the orange resultant rises above the blue axial load."
      ko: "(b)에서 그래프가 비는 구간은 두 스크립트의 경계다. 단축 영상을 얻은 뒤 힘이 0까지 떨어지는 구간은 중심을 맞추려고 probe를 든 순간이다. 회전할 때는 주황색 합력이 파란색 축 방향 힘보다 커진다."
    locator: "Fig. 8 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.37225v1#page=12
  - image: /paper/p/2612.37225/images/figure-11.webp
    alt:
      en: "Five liver revisit images with detector marks and force traces for three search lines and the final hold in each run."
      ko: "간 병변 후보를 재방문한 다섯 장의 영상에 표시한 detector 결과와 각 시행의 세 탐색 구간 및 마지막 hold의 힘 기록."
    caption:
      en: "The red points mark resultant force above 3 N during search. Run 3 has no red point, yet its marked target failed the image check. The four other revisits passed."
      ko: "빨간 점은 탐색 중 합력이 3 N을 넘은 시점이다. 빨간 점이 없는 3회차에서 표시한 대상만 영상 기준을 통과하지 못했다."
    locator: "Fig. 11 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.37225v1#page=15
  - image: /paper/p/2612.37225/images/figure-15.webp
    alt:
      en: "Mean time in seconds from the request through the final report for each of the three tasks."
      ko: "세 과제에서 지시부터 마지막 보고까지 걸린 시간을 단계별로 나눈 평균값. 단위는 초다."
    caption:
      en: "Orange spans show image acquisition. In the kidney row the short blue spans for choosing a shift and an angle sit between physical motions. Blue includes waiting for command approval."
      ko: "주황색은 영상 획득 시간이다. 신장 과제에서는 물리적 동작 사이에 중심 이동량과 각도를 정하는 짧은 파란 구간이 있다. 파란색에는 명령 승인 대기도 포함된다."
    locator: "Fig. 15 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.37225v1#page=17
---

## At a Glance

- **Problem.** A probe can follow the requested path and still miss the desired slice through an organ. A new imaging goal can require new demonstrations or a new scan routine.
- **Contribution.** A general-purpose coding agent wrote the calibration, contact control and search routines for three ultrasound tasks on an abdominal training phantom.
- **Novelty.** The agent selects the next motion from saved images while its own Python code regulates contact at 125 Hz. A person reviews which procedures and scripts to keep for later tasks.
- **Evidence.** The arm completed the motions and returned home in all 15 runs. Twelve met every task requirement. Each of the other three missed an image criterion.
- **Limitation.** The researchers moved the same phantom between runs. Its internal targets stayed still during each scan, and the agent wrote its own force checks.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## System Design

### How does the robot find the nearer kidney?

The instruction in the second experiment leaves out a side. It asks for the kidney closer to the probe, a mark on the image when the kidney appears, and two views held for ten seconds each. One plane cuts across the kidney like a cross section through a bean. The other runs along its length. To get from one to the other, the robot has to decide both **where to turn and how far to turn**. Turning around a point beside the kidney can sweep it out of the image. [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [Table VII](https://arxiv.org/pdf/2612.37225v1#page=11)

The user gives Claude Code running Claude Opus 5.5 a system photograph, equipment notes, operating rules and a goal. Existing teleoperation code supplies the robot address, the force sensor interface and the region of the scanner display that contains the ultrasound image. The agent can use the shell, read and write files and inspect images. It can set arguments for a script it already has or write a new one. If execution fails, it can inspect the logs and revise the code. It gets no expert scanning demonstrations or task-specific weight updates. [§§II.A–C](https://arxiv.org/pdf/2612.37225v1#page=3) · [Table II](https://arxiv.org/pdf/2612.37225v1#page=5)

Two RealSense D405 cameras answer different questions. The overview uses color alone to show the workspace. The camera moving with the probe supplies color and depth. In the setup described in the paper the phantom lies face down, with the head toward the robot's negative Y direction. The side near the probe, positive X, is therefore the phantom's left. The agent uses the slope of the ribs to help infer which way the head points. [Table I](https://arxiv.org/pdf/2612.37225v1#page=5) · [Setup](https://arxiv.org/pdf/2612.37225v1#page=7) · [Laterality](https://arxiv.org/pdf/2612.37225v1#page=10)

The camera's mounting transform is initially unknown. A calibration script estimates it from depth images taken as the flange rotates in small increments. That lets the script map points into robot coordinates and fit a plane near a candidate contact point. Its height tells the arm where to expect contact. Its normal tells the arm which way to orient the probe. The agent finds the spinal groove in the depth profile and plans an approximately 11 cm line parallel to it, 7.5–8 cm to the left. A tilted probe can bring the arm to a joint limit between two reachable endpoints. The agent checks intermediate poses and looks for hands in the workspace before motion. [§II.D](https://arxiv.org/pdf/2612.37225v1#page=4) · [Table VII, steps 1–4](https://arxiv.org/pdf/2612.37225v1#page=11)

{% assign search = page.figures[1] %}
{% include paper-figure.html figure=search lang="en" %}

### What keeps the probe in contact while the model thinks?

The six-axis UR3e carries an SP1-5 sector probe with an AFT200 force/torque sensor between probe and flange. Every 8 ms the host script reads robot pose and sensor data and sends a velocity command through RTDE. The E-CUBE 12 scanner provides its screen over HDMI at 30 frames per second. The script crops the grayscale ultrasound region, called B-mode, and logs the corresponding probe positions and forces. The host has no control channel back to the scanner. [Fig. 1](https://arxiv.org/pdf/2612.37225v1#page=3) · [§III.A](https://arxiv.org/pdf/2612.37225v1#page=6)

The script uses **admittance control**, turning a force error into motion. It flips the sign of the sensor's z reading and smooths it with a first-order filter of coefficient 0.3. For every newton the measured pressing force falls short of the target, it commands 4 mm/s toward the surface. An excess reverses the correction. The speed saturates at 10 mm/s in either direction. Sliding along the surface requires both enough axial load to maintain contact and a resultant force of at most 3 N. The resultant includes lateral forces from friction. [Eqs. 1–2](https://arxiv.org/pdf/2612.37225v1#page=5)

Above 3 N the code overrides the normal correction with a 20 mm/s retreat. A resultant over 5 N or torque over 1 N·m aborts the run and sends the arm home. The script also aborts if the probe travels the prescribed distance without finding contact. These thresholds belong to this apparatus. A single model decision can take seconds to tens of seconds. Like [FORCA's 100 Hz feedback loop for wiping a moving vase](/paper/p/2610.31841/), this loop can respond to a change in load while the model is busy. Here the model also makes decisions during a stationary hold. [§II.D](https://arxiv.org/pdf/2612.37225v1#page=6) · [Work loop](https://arxiv.org/pdf/2612.37225v1#page=4)

### The dip to zero between the two views

The search script sweeps parallel to the spine with the image plane perpendicular to the search line. The 0.6 N target helps preserve gel for the return visit. As the kidney enters and leaves the plane, its cross section grows and shrinks. After the sweep the agent inspects a contact sheet, a grid of frames sampled by position. It looks for a dark ring of kidney tissue completely enclosing the bright central region called the renal sinus. A detector can mark the kidney, but the agent inspects the frames itself. The position logged with the chosen frame gives the second script a place to return to. [Table I](https://arxiv.org/pdf/2612.37225v1#page=5) · [Image processing](https://arxiv.org/pdf/2612.37225v1#page=6) · [Table VII, steps 5–7](https://arxiv.org/pdf/2612.37225v1#page=11)

The second script reestablishes contact at 1.2 N and holds the short-axis view for ten seconds. The agent estimates the offset of the kidney from the image center and passes the shift to the running script. The probe lifts, moves sideways to center the kidney and makes contact again before rotating. This accounts for the dip to zero in the force trace. The earlier blank interval separates the two scripts. [Fig. 8](https://arxiv.org/pdf/2612.37225v1#page=12)

The script turns the probe about its own axis at 6°/s while maintaining contact and saves an image every 5°. The agent selects the angle at which the kidney appears longest and sends it back. The script returns to that angle, holds for ten seconds, lifts and returns to the start. The paper gives the image cues and sequence of decisions but no formula for turning the offset in a frame into the centering displacement. [Table VII, steps 8–10](https://arxiv.org/pdf/2612.37225v1#page=11)

{% assign kidney = page.figures[2] %}
{% include paper-figure.html figure=kidney lang="en" %}

### What did the next task inherit?

A person suggested changes during preparation, including rotation in contact and reduced force during the search. The agent documents successful procedures, failures and unresolved issues in the versioned `us-robot-scan` plugin. The user reviews and approves additions. The liver task reused the surface height, alignment and force control modules unchanged. The repeated kidney trials also used a scan script written for the liver task. The scenario numbers alone can therefore give a misleading impression of what code was available. [Table III](https://arxiv.org/pdf/2612.37225v1#page=6) · [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [Discussion](https://arxiv.org/pdf/2612.37225v1#page=17)

## Operating Conditions

The authors tested three tasks on one ABDFAN upper-abdominal training phantom. Before each of five runs per task, a person moved the phantom and applied gel. During the measured runs the person supplied no guidance or physical help. The agent could still wait for permission to execute a command. The authors report no competing controller evaluated under this protocol. [Procedure](https://arxiv.org/pdf/2612.37225v1#page=7) · [Table IV](https://arxiv.org/pdf/2612.37225v1#page=8)

| Physical UR3e with flange F/T and B-mode images | What counted as success | Result and mean requirement score |
| --- | --- | --- |
| Supine phantom, sweep from the upper abdomen toward the feet | Start within 3 cm below the rib arch apex, follow the midline, travel 5 cm and return, obtain images in at least 80% of frames | **4/5 · 0.95**. Run 5 had images in 75.5% of frames. [Table VI](https://arxiv.org/pdf/2612.37225v1#page=10) |
| Prone phantom, nearer kidney | Hold each view for 10 s and meet the shape tolerance for both views | **4/5 · 0.80**. Run 2 missed both tolerances. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13) |
| Supine phantom, liver search | Search transversely, revisit one candidate for 10 s, show a bright round target at least 8 mm across within liver tissue, mark it and report its size and position | **4/5 · 0.96**. Run 3 reported 7 mm at 5.7 cm depth. [Table X](https://arxiv.org/pdf/2612.37225v1#page=14) |

### Why did kidney run 2 fail?

For the first task a frame counted if its mean brightness in the ultrasound region reached 8 on a 0–255 scale. The kidney task asked whether the image showed the organ in the intended plane. [Image threshold](https://arxiv.org/pdf/2612.37225v1#page=8)

Both views lasted ten seconds on every run, with an image in every hold frame. The search line changed direction across a 26° range as the phantom moved. The selected long-axis angles all fell within 5° of the trend expected if the kidney turned with the phantom. This checks whether the angle followed the placement. A slice parallel to the desired plane can still cut through a narrower part of the organ. The paper leaves the precise cause of the miss open. [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [Fig. 13b](https://arxiv.org/pdf/2612.37225v1#page=16)

An operator acquired three images of each view on the same phantom. The authors fitted ellipses the same way on manual and robot images. They divided the longest span of the kidney outline by the width perpendicular to it. The manual ratios differed by up to 9.0% from their respective means, so the authors allowed ±10% around each mean. The manual scans set the tolerance for the robot. They supply no human success rate or time comparison. [Measurement procedure](https://arxiv.org/pdf/2612.37225v1#page=11)

In run 2 the short-axis ratio was 1.05 against a manual mean of 1.23, and the long-axis ratio was 1.73 against 2.08. The paper reports these as 85.0% and 83.1% of the corresponding means, both below the 90% lower bound. The other four long-axis ratios were 1.95–2.03, within the manual range of 1.89–2.20. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13)

### How can the liver task score 0.96 with one failure?

After three transverse sweeps the agent reviewed the detector's marks for possible vessel or gallbladder cross sections. It selected one candidate and started the revisit 1.0–1.5 cm before it, sliding in along the original path at the original orientation. This carried gel toward the target and preserved the viewing angle. In run 3 the selected structure appeared next to a vessel and the hold image lacked a distinct round nodule within the liver. The search, revisit, report and marking still earned credit for four of the five requirements. [Table IX and §III.E](https://arxiv.org/pdf/2612.37225v1#page=13)

Four full scores plus one score of 0.8 average to 0.96. Binary success requires every requirement in a run. Across all three tasks that gives **12/15, or 80%**, alongside the reported mean requirement score of **0.90**. These trials measure repeatability with the accumulated procedures. They leave the contribution of reuse unmeasured. [SEEK's nine-task study of procedure and evidence reuse](/paper/p/2611.33915/) tests those inputs separately in simulation. [Table XI](https://arxiv.org/pdf/2612.37225v1#page=14)

The three liver runs with force excursions all passed the image check. Six search lines in runs 1, 2 and 4 crossed 3 N near the end of travel, peaking at 3.46 N. Retreats triggered, and no run reached 5 N. In run 3, force stayed below the retreat threshold. Meeting the imaging goal and staying inside the specified force range were distinct outcomes. [Force records](https://arxiv.org/pdf/2612.37225v1#page=12) · [Fig. 14](https://arxiv.org/pdf/2612.37225v1#page=16)

{% assign liver = page.figures[3] %}
{% include paper-figure.html figure=liver lang="en" %}

### How much of the wait was scanning?

The kidney task averaged 5.8 minutes through the return home and 378 seconds through the final report. Only 109 seconds of that longer interval went to acquiring images, including rotation and holds. The agent accounted for 42% of the 378 seconds, including approval waits. The rest covered setup, approach and return. The 35 minutes of kidney preparation in Table XII were separate and excluded preliminary refinements. [Table XII](https://arxiv.org/pdf/2612.37225v1#page=16) · [Fig. 15](https://arxiv.org/pdf/2612.37225v1#page=17)

{% assign timing = page.figures[4] %}
{% include paper-figure.html figure=timing lang="en" %}

## Further Analysis

Recording the probe position with each frame lets the agent review a scan at its own pace, then send the controller back to a useful view. The kidney trial shows why the returned image deserves a check of its own. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13)

**Limitation (authors).** A target that moves with breathing can leave the saved plane during interpretation, and an omission in the generated code can also remove a safety check. [§IV](https://arxiv.org/pdf/2612.37225v1#page=18)

**Proposed check.** On matched phantom placements, keep the search and force controller fixed, then compare rotation with and without image-based centering using both view ratios and peak resultant force.

### Related Papers

- [How Contact Harness hides wrist force from the planner while keeping it available to the controller in simulation](/paper/p/2611.29377/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 초음파 probe가 지시한 경로를 잘 따라가도 원하는 장기 단면을 놓칠 수 있다. 촬영 목표가 바뀌면 시연을 다시 모으거나 탐색 절차를 새로 짜야 하는 경우도 있다.
- **기여.** 범용 coding agent가 복부 훈련 모형에서 수행할 세 과제의 보정, 접촉 제어, 탐색 코드를 작성했다.
- **Novelty.** Agent가 저장된 영상에서 다음 동작을 고르는 동안 직접 작성한 Python 코드가 125 Hz로 접촉력을 조절한다. 다음 과제에 넘길 절차와 코드는 사람이 검토하고 승인한다.
- **검증.** 15회 모두 복귀까지 마쳤다. 모든 요건을 충족한 시행은 12회였고 나머지 세 번은 각각 영상 기준에서 탈락했다.
- **한계.** 같은 모형을 매번 옮겼지만 촬영 중 내부 표적은 움직이지 않았다. 힘의 한계를 검사하는 코드도 agent가 직접 썼다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 시스템 설계

### 가까운 쪽 신장은 어떻게 찾을까

두 번째 실험의 지시에는 왼쪽인지 오른쪽인지가 빠져 있다. Probe에서 가까운 쪽 신장을 찾아 화면에 위치를 표시하고, 단축과 장축 영상을 각각 10초씩 보여 달라는 요청이다. 콩 모양 신장을 가로로 자른 모습이 단축이고 길게 가른 모습이 장축이다. 두 단면을 차례로 얻으려면 **어디를 중심으로 얼마나 돌릴지** 정해야 한다. 신장이 화면 한쪽에 치우친 채로 probe를 돌리면 영상면이 신장을 비켜 갈 수 있다. [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [Table VII](https://arxiv.org/pdf/2612.37225v1#page=11)

사용자는 Claude Opus 5.5를 쓰는 Claude Code에 장비 사진과 설명, 운용 규칙, 목표를 준다. 기존 원격조작 코드에서 가져오는 정보는 로봇 주소, 힘 센서와 통신하는 방법, 초음파 장비 화면에서 영상이 차지하는 영역이다. Agent는 셸 명령을 실행하고 파일을 읽고 쓰며 이미지를 열 수 있다. 맞는 스크립트가 있으면 인자만 바꾸고, 없으면 직접 짜거나 수정한다. 실행이 실패하면 로그에서 원인을 찾아 코드를 고칠 수 있다. 전문가의 초음파 촬영 시연을 제공하거나 이 과제에 맞춰 모델 가중치를 학습하는 과정은 없다. [§§II.A–C](https://arxiv.org/pdf/2612.37225v1#page=3) · [Table II](https://arxiv.org/pdf/2612.37225v1#page=5)

두 대의 RealSense D405는 역할이 다르다. 작업대 전체를 보는 카메라는 RGB만 쓰고 probe와 함께 움직이는 카메라는 RGB와 깊이를 모두 쓴다. 논문에서 설명한 배치에서 모형은 엎드려 있고 머리는 로봇 좌표계의 −Y 방향에 있다. Agent는 척추에서 옆으로 갈수록 갈비뼈가 어느 쪽으로 기우는지도 보고 머리 방향을 판단한다. 이 자세에서 probe와 가까운 +X 쪽은 모형의 왼쪽이다. [Table I](https://arxiv.org/pdf/2612.37225v1#page=5) · [실험 장비](https://arxiv.org/pdf/2612.37225v1#page=7) · [좌우 판별](https://arxiv.org/pdf/2612.37225v1#page=10)

처음에는 로봇 플랜지에 대해 카메라가 어느 위치와 각도에 달렸는지 모른다. Agent가 작성한 calibration 스크립트는 플랜지를 조금씩 돌리며 찍은 깊이 영상에서 카메라의 움직임을 계산해 두 좌표계 사이의 변환을 구한다. 이제 깊이 영상의 점들을 로봇 좌표로 옮겨 접촉 후보점 주변에 평면을 맞출 수 있다. 평면의 높이는 어디쯤에서 표면에 닿을지 알려 주고, 평면에 수직인 방향인 surface normal은 probe를 어느 쪽으로 기울일지 정해 준다. [§II.D](https://arxiv.org/pdf/2612.37225v1#page=4)

Agent는 등 표면의 높이가 낮아지는 척추의 홈을 찾아 그 왼쪽으로 7.5–8 cm 떨어진 곳에 척추와 평행한 약 11 cm 길이의 탐색선을 긋는다. 기울어진 probe를 멀리 이동할 때는 출발점과 끝점에 닿을 수 있어도 중간 자세에서 팔의 가동 범위를 벗어날 수 있다. 그래서 경로 중간의 자세까지 역기구학으로 확인하고, 움직이기 전에 작업대 전체를 비추는 카메라로 사람 손이 없는지도 확인한다. [Table VII 1–4단계](https://arxiv.org/pdf/2612.37225v1#page=11)

{% assign search = page.figures[1] %}
{% include paper-figure.html figure=search lang="ko" %}

### 모델이 영상을 읽는 동안 누가 접촉을 유지할까

6축 로봇 팔 UR3e에 SP1-5 sector probe를 달고 플랜지와 probe 사이에 AFT200 6축 힘·토크 센서를 넣었다. Host의 스크립트는 8 ms마다 로봇 자세와 센서값을 읽고 RTDE로 속도 명령을 보낸다. E-CUBE 12 초음파 장비에서는 HDMI로 초당 30장의 화면을 받는다. 스크립트는 여기서 회색조 초음파 영상인 B-mode 영역을 잘라 내고 각 프레임에 해당하는 probe 위치와 힘을 남긴다. Host에서 초음파 장비로 제어 명령을 보내는 경로는 없다. [Fig. 1](https://arxiv.org/pdf/2612.37225v1#page=3) · [§III.A](https://arxiv.org/pdf/2612.37225v1#page=6)

스크립트는 힘 오차를 속도로 바꾸는 **admittance control**을 쓴다. 센서 z축 측정값의 부호를 뒤집고 계수가 0.3인 1차 저역통과 필터를 적용해 probe 축을 따라 누르는 힘인 pressing force를 구한다. 이 값이 목표보다 1 N 부족할 때마다 표면 쪽으로 4 mm/s의 속도를 내고, 목표보다 크면 반대 방향으로 보정한다. 두 방향 모두 속도 상한은 10 mm/s다. 표면을 따라 전진하는 조건은 두 가지다. 축 방향 힘이 접촉 유지에 충분해야 하고, 마찰에 의한 옆 방향 힘까지 포함한 세 축의 합력인 resultant force가 3 N 이하여야 한다. [식 1–2](https://arxiv.org/pdf/2612.37225v1#page=5)

이 장비에서 합력이 3 N을 넘으면 스크립트는 기존 보정 명령을 무시하고 20 mm/s로 후퇴한다. 합력이 5 N을 넘거나 토크가 1 N·m를 넘으면 시행을 중단하고 원위치로 복귀한다. 정해진 거리까지 움직여도 접촉을 찾지 못하면 역시 중단한다. 모델이 한 번 판단하는 데는 수 초에서 수십 초가 걸린다. [FORCA가 움직이는 꽃병을 닦을 때 쓰는 100 Hz 힘 제어](/paper/p/2610.31841/)처럼 여기서도 모델의 답을 기다리는 사이 힘의 변화에 대응할 수 있다. 초음파 과제에서는 probe를 한곳에 댄 채로 모델에 다음 판단도 맡긴다. [§II.D](https://arxiv.org/pdf/2612.37225v1#page=6) · [판단과 실행 순서](https://arxiv.org/pdf/2612.37225v1#page=4)

### 두 단면 사이에서 힘이 0이 되는 이유

첫 스크립트는 척추와 평행하게 움직이면서 초음파 영상면이 탐색선에 수직이 되도록 한다. 다시 같은 곳을 촬영할 때 쓸 젤이 덜 닦이도록 목표 힘을 0.6 N으로 낮췄다. 신장이 영상면에 걸리기 시작했다가 빠져나가면서 단면이 커졌다 작아진다. 탐색이 끝나면 agent는 위치별로 뽑은 프레임을 한 장에 배열한 contact sheet를 본다. 가운데 밝은 부분인 renal sinus를 어두운 신장 조직이 고리처럼 완전히 감싼 프레임을 찾는다. Detector도 신장 위치를 표시할 수 있지만 최종적으로는 agent가 직접 프레임을 읽는다. 고른 프레임과 함께 기록한 probe 위치가 두 번째 스크립트가 돌아갈 목표점이다. [Table I](https://arxiv.org/pdf/2612.37225v1#page=5) · [영상 처리](https://arxiv.org/pdf/2612.37225v1#page=6) · [Table VII 5–7단계](https://arxiv.org/pdf/2612.37225v1#page=11)

두 번째 스크립트는 목표점에서 1.2 N으로 다시 접촉하고 단축 영상을 10초간 유지한다. Agent는 화면 중심에서 신장이 얼마나 벗어났는지 읽고 실행 중인 스크립트에 이동량을 넘긴다. Probe는 한 번 들렸다가 신장이 화면 중앙에 오도록 옆으로 이동하고 다시 접촉한 뒤 회전한다. 힘 그래프에서 0까지 떨어지는 부분이 이때다. 앞서 탐색과 단축 촬영 사이에 선이 아예 끊긴 부분은 두 스크립트의 경계다. [Fig. 8](https://arxiv.org/pdf/2612.37225v1#page=12)

스크립트는 접촉을 유지한 채 probe 자체의 축을 중심으로 초당 6°씩 돌며 5°마다 영상을 저장한다. Agent가 신장이 가장 길게 보이는 각도를 골라 전달하면 스크립트가 그 각도로 돌아가 10초 동안 장축 영상을 유지한다. 이어 probe를 들고 출발점으로 복귀한다. 논문은 화면에서 어떤 단서를 보고 순서대로 판단했는지 설명하지만, 화면 중심에서 벗어난 거리를 실제 이동량으로 환산하는 식은 제시하지 않는다. [Table VII 8–10단계](https://arxiv.org/pdf/2612.37225v1#page=11)

{% assign kidney = page.figures[2] %}
{% include paper-figure.html figure=kidney lang="ko" %}

### 다음 과제에 무엇을 넘겼을까

접촉한 채 돌리는 방법과 탐색 중 힘을 낮추는 방법은 준비 과정에서 사람의 피드백을 받아 다듬었다. Agent는 잘된 절차와 실패 사례, 남은 문제를 버전별로 관리하는 `us-robot-scan` 플러그인에 담고, 사용자가 검토하고 승인한 내용만 반영한다. 간 과제는 신장 과제에서 만든 표면 높이 계산, 법선 정렬, 힘 제어 코드를 그대로 썼다. 신장 과제의 반복 실험에도 간 과제에서 작성한 탐색 스크립트가 쓰였다. 시나리오 번호만 보면 어떤 코드가 준비돼 있었는지 오해할 수 있다. [Table III](https://arxiv.org/pdf/2612.37225v1#page=6) · [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [논의](https://arxiv.org/pdf/2612.37225v1#page=17)

## 실행 조건과 결과

저자들이 직접 구성한 세 과제에 상복부 훈련 모형 ABDFAN 하나를 썼다. 과제별 다섯 번의 시행에 앞서 매번 사람이 모형을 옮기고 젤을 발랐다. 측정 중에는 사람이 다음 동작을 알려 주거나 물리적으로 개입하지 않았다. 명령 실행 승인을 기다리는 시간은 남아 있다. 같은 절차로 평가한 다른 controller의 성적은 보고하지 않았다. [실험 절차](https://arxiv.org/pdf/2612.37225v1#page=7) · [Table IV](https://arxiv.org/pdf/2612.37225v1#page=8)

| 실물 UR3e, 플랜지 F/T와 B-mode 영상 | 성공 조건 | 성공 횟수와 요건별 평균 점수 |
| --- | --- | --- |
| 바로 누운 모형, 명치에서 발 방향으로 이동 | 양쪽 갈비뼈가 만나는 꼭짓점 아래 3 cm 이내에서 시작해 중앙선을 따라 5 cm 이동 후 복귀하고 프레임의 80% 이상에서 영상 확보 | **4/5 · 0.95**. 5회차의 영상 확보 비율은 75.5%였다. [Table VI](https://arxiv.org/pdf/2612.37225v1#page=10) |
| 엎드린 모형, 가까운 쪽 신장 | 단축과 장축을 각각 10초간 유지하고 두 단면 모두 형태 허용 범위 충족 | **4/5 · 0.80**. 2회차에서 두 단면 모두 범위를 벗어났다. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13) |
| 바로 누운 모형, 간 병변 탐색 | 좌우로 탐색한 뒤 한 후보로 돌아가 10초간 유지하고, 간 조직 안에 지름 8 mm 이상의 밝고 둥근 구조가 보여야 하며 화면 표시와 크기·위치 보고까지 완료 | **4/5 · 0.96**. 3회차는 깊이 5.7 cm에 지름 7 mm로 보고했다. [Table X](https://arxiv.org/pdf/2612.37225v1#page=14) |

### 신장 2회차는 왜 실패했을까

첫 과제에서는 초음파 영역의 평균 밝기가 0–255 중 8 이상이면 해당 프레임에 영상이 있다고 봤다. 신장 과제에서는 영상에 나타난 단면이 요청한 형태인지까지 본다. [밝기 기준](https://arxiv.org/pdf/2612.37225v1#page=8)

다섯 번 모두 두 단면을 10초씩 유지했고 그 구간의 모든 프레임에 영상이 나왔다. 모형 배치를 바꾸면서 탐색선의 방향은 총 26° 범위에서 달라졌다. 선택한 장축 각도도 매번 모형을 돌린 만큼 신장도 돌아간다고 가정한 추세선에서 5° 이내에 있었다. 이는 각도가 모형 방향을 따라갔는지 알려 준다. 원하는 평면과 평행해도 장기에서 더 좁은 부분을 지날 수는 있다. 실제로 2회차가 어긋난 원인은 논문에서 특정하지 않았다. [§III.D](https://arxiv.org/pdf/2612.37225v1#page=10) · [Fig. 13b](https://arxiv.org/pdf/2612.37225v1#page=16)

한 명의 조작자가 같은 모형에서 단축과 장축 영상을 각각 세 장씩 직접 찍었다. 저자들은 사람과 로봇이 얻은 영상에 같은 방식으로 타원을 맞췄다. 신장 윤곽에서 가장 멀리 떨어진 두 점 사이의 길이를 그에 수직인 방향의 폭으로 나눈 값이 판정 기준이다. 수동 촬영의 이 비율이 단면별 평균에서 최대 9.0% 벗어났기에 허용 범위를 각 평균의 ±10%로 정했다. 수동 촬영은 로봇의 영상 기준을 정하는 데 썼다. 사람의 성공률이나 촬영 시간과 비교한 결과는 없다. [측정 절차](https://arxiv.org/pdf/2612.37225v1#page=11)

2회차의 단축 비율은 수동 평균 1.23에 대해 1.05였고 장축 비율은 수동 평균 2.08에 대해 1.73이었다. 논문에 보고된 값은 각 평균의 85.0%와 83.1%로 둘 다 하한인 90%를 밑돌았다. 나머지 네 번의 장축 비율은 1.95–2.03으로 수동 촬영에서 관찰한 1.89–2.20 안에 들었다. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13)

### 간 과제는 한 번 실패하고도 어떻게 0.96점을 받았을까

세 줄에 걸쳐 좌우로 탐색한 뒤 agent는 detector가 표시한 후보 중 혈관 단면이나 담낭처럼 보이는 것이 있는지 확인했다. 한 후보를 고르고 처음 본 지점보다 1.0–1.5 cm 앞에서 접촉해 처음과 같은 자세와 방향으로 밀고 들어갔다. 이렇게 하면 젤을 목표점까지 밀어 가면서 처음의 촬영 각도를 유지할 수 있다. 3회차에 고른 구조는 혈관 옆에 있었고, 마지막 영상에 간 조직 안의 둥근 결절이 뚜렷하게 보이지 않았다. 그래도 탐색, 재방문, 보고, 표시의 네 요건은 충족했다. [Table IX와 §III.E](https://arxiv.org/pdf/2612.37225v1#page=13)

네 번은 1점, 한 번은 5개 중 4개를 충족해 0.8점이므로 평균은 0.96점이다. 이진 성공 판정에서는 한 시행의 모든 요건을 충족해야 한다. 세 과제를 합친 성공률이 **15회 중 12회로 80%**이고 논문의 요건별 평균 점수가 **0.90**인 이유다. 이 결과로는 축적한 절차를 사용했을 때의 반복 성능을 알 수 있다. 재사용 자체의 효과는 분리해 측정하지 않았다. [SEEK가 시뮬레이션 아홉 과제에서 절차와 실행 근거를 따로 넘겨 본 실험](/paper/p/2611.33915/)과 비교할 지점이다. [Table XI](https://arxiv.org/pdf/2612.37225v1#page=14)

간 과제에서 힘이 한계를 넘은 세 번은 모두 영상 기준을 통과했다. 1·2·4회차의 탐색선 여섯 곳에서 이동이 끝날 무렵 합력이 3 N을 넘었고 최댓값은 3.46 N이었다. 후퇴 동작이 발동했고 5 N까지 간 시행은 없었다. 영상 기준에서 탈락한 3회차의 합력은 후퇴 기준 이내였다. 원하는 단면을 얻었는지와 힘을 지정 범위에 유지했는지는 따로 봐야 한다. [힘 기록](https://arxiv.org/pdf/2612.37225v1#page=12) · [Fig. 14](https://arxiv.org/pdf/2612.37225v1#page=16)

{% assign liver = page.figures[3] %}
{% include paper-figure.html figure=liver lang="ko" %}

### 기다린 시간 중 실제 촬영은 얼마나 될까

신장 과제는 지시에서 원위치 복귀까지 평균 5.8분, 최종 보고까지는 평균 378초가 걸렸다. 이 중 회전과 자세 유지를 포함한 영상 획득 시간은 109초였다. 명령 승인 대기를 포함해 agent가 쓴 시간이 378초의 42%이고 나머지는 장비 준비와 접근, 복귀에 들었다. Table XII의 신장 과제 준비 시간 35분은 별도로 집계했고 예비 시행에서 절차를 다듬은 시간은 여기서도 제외했다. [Table XII](https://arxiv.org/pdf/2612.37225v1#page=16) · [Fig. 15](https://arxiv.org/pdf/2612.37225v1#page=17)

{% assign timing = page.figures[4] %}
{% include paper-figure.html figure=timing lang="ko" %}

## 추가 분석

프레임마다 probe 위치를 기록해 두면 agent가 촬영을 마친 뒤 영상을 검토하고 유용한 단면을 얻은 위치로 probe를 돌려보낼 수 있다. 신장 실험은 그곳에서 다시 얻은 영상까지 따로 평가할 이유를 보여 준다. [Table VIII](https://arxiv.org/pdf/2612.37225v1#page=13)

**한계(저자).** 호흡으로 표적이 움직이면 영상을 해석하는 사이에 저장한 단면을 벗어날 수 있고, agent가 코드를 빠뜨리면 안전 검사도 함께 빠질 수 있다. [§IV](https://arxiv.org/pdf/2612.37225v1#page=18)

**확인 제안.** 모형 배치를 짝지어 탐색 경로와 힘 제어기를 고정하고 영상 중심을 맞춘 뒤 회전하는 조건과 바로 회전하는 조건에서 두 단면의 비율과 최대 합력을 비교해 볼 수 있다.

### 관련 논문

- [Contact Harness가 시뮬레이션에서 controller에는 손목 힘 신호를 계속 주고 planner에서만 감춘 실험](/paper/p/2611.29377/)
