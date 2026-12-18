---
layout: paper-brief
nav_exclude: true
section: paper
title: "Auto-Insert: A Code-as-Policies Framework for Contact-Rich Manipulation"
description: "Auto-Insert bars robot code from aborting on unmeasured limits. Simulated brick stacking rose from 6/10 to 10/10, but six of ten ribbon cables still failed to seat."
paper_id: arxiv:2612.22108
permalink: /paper/p/2612.22108/
comment_id: paper-2612.22108
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Shouzhi Zhao", "Haoqiang Fan"]
affiliations: ["Dexmal"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.22108v1
aliases: ["Auto-Insert", "AutoInsert", "Token-to-Demo"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.22108v1
  - label: Code
    url: https://github.com/dexmal/Auto-Insert
summary: "Auto-Insert makes a coding agent measure its alignment references and force limits before it relies on them in an insertion controller. Compared with an agent starting in an empty folder, simulated brick stacking rose from 6/10 to 10/10 on unseen layouts and ribbon-cable insertion from 0/10 to 4/10."
summary_ko: "Auto-Insert에서는 coding agent가 정렬 기준과 힘 임계를 먼저 재야 삽입 코드에 쓸 수 있다. 빈 폴더에서 시작한 agent와 비교하면 시뮬레이션의 처음 보는 배치에서 블록 조립은 6/10에서 10/10으로, 리본 케이블 삽입은 0/10에서 4/10으로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.system, artifact.controller, artifact.toolkit, system.code-as-policy, agent.code-generation, agent.tool-use, trainstage.training-free, goal.success-improvement, goal.precision, release.open-code]
featured_tags: [system.code-as-policy, topic.contact-rich-manipulation, task.insertion, sim.mujoco, evalenv.real-robot]
conditions:
  - label: "MuJoCo brick assembly · Auto-Insert with SAM 3, stereo calibration and a force stop · 10/10"
    source: "§4.1, Tables 1–2 and Figs. 1, 4a, pp. 1, 8–10"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, sim.mujoco, task.grasping, task.assembly, object.rigid-object, action.policy-code, action.gripper-command, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-pose, probe.independent-judge, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.force-torque, reference.tcp, origin.estimated, use.controller-feedback]
  - label: "MuJoCo brick assembly · Scratch, the same agent starting in an empty directory · 6/10"
    source: "§4.1, Tables 1–2 and Figs. 4a, 5, pp. 8–11"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, task.grasping, task.assembly, object.rigid-object, action.policy-code, execution.open-loop, probe.matched-baseline, probe.error-analysis, auditoutcome.failure-mode, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-pose, statistics.paired-trials, metric.success-rate]
  - label: "MuJoCo ribbon-cable insertion · Auto-Insert with force touch-down in pick and vision in place · 4/10"
    source: "§3.2, p. 7, §4.1, Tables 1 and 3, Fig. 4b, pp. 8–12"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, sim.mujoco, task.grasping, task.insertion, object.deformable-object, object.occlusion, action.policy-code, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-pose, probe.independent-judge, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.force-torque, reference.tcp, origin.estimated, use.controller-feedback]
  - label: "Ribbon-cable perception · DINOv3 correspondence for the cap's offset in the gripper"
    source: "§4.1, p. 11 and Table 3"
    tags: [methodrole.frozen-tool, modelname.dinov3, family.vision-encoder, evalenv.simulation, object.deformable-object, role.state-estimator]
  - label: "MuJoCo ribbon-cable insertion · Scratch after 64 candidates and 252 rollouts · 0/10"
    source: "§4.1, Tables 1 and 3, pp. 8, 10–12"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, task.insertion, object.deformable-object, object.occlusion, action.policy-code, probe.matched-baseline, probe.error-analysis, auditoutcome.failure-mode, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-pose, statistics.paired-trials, metric.success-rate]
  - label: "Physical Dexmal Mint · USB drive into an unbolted 16-port hub · one completed controller"
    source: "§4.2, Table 4 and Fig. 6, pp. 12–14"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.grasping, task.insertion, object.rigid-object, object.occlusion, action.policy-code, action.gripper-command, execution.closed-loop, protocol.qualitative-demo, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.force-torque, signal.6d-wrench, reference.tcp, origin.estimated, use.controller-feedback]
  - label: "Physical Dexmal Mint · flower-ring stacking with a 14 mm carry check and 20 mm proof lift"
    source: "§4.2, Table 4 and Fig. 6, pp. 13–14"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.grasping, task.assembly, object.rigid-object, agent.self-verification, action.policy-code, action.gripper-command, execution.closed-loop, protocol.qualitative-demo, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
figures:
  - image: /paper/p/2612.22108/images/auto-insert-pipeline.webp
    alt:
      en: "Two rows of five stages for pick and place, with calibration boxes feeding Approach and Contact and force validation boxes feeding Contact and Press."
      ko: "집기와 놓기의 다섯 단계가 두 줄로 놓이고, calibration 상자는 Approach와 Contact로, 힘 검증 상자는 Contact와 Press로 연결된다."
    caption:
      en: "Blue arrows show where the offline camera calibration is used. The dashed orange arrows are options that depend on a noise check made with that phase's load. No arrow leads back to an earlier stage."
      ko: "파란 화살표는 미리 구한 camera calibration을 쓰는 단계다. 주황색 점선은 그 단계의 하중에서 잡음을 잰 뒤 쓸지 정한다. 앞 단계로 돌아가는 화살표는 없다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.22108v1#page=5
  - image: /paper/p/2612.22108/images/auto-insert-hardware.webp
    alt:
      en: "The Dexmal Mint gripper inserts a USB drive into a hub in the top row and stacks two pink flower rings in the bottom row."
      ko: "Dexmal Mint의 그리퍼가 위쪽 줄에서는 USB를 hub에 꽂고 아래쪽 줄에서는 분홍색 꽃 모양 링 두 개를 쌓는다."
    caption:
      en: "In the bottom row, compare Press with Release. The proof lift happens between these two frames, while the gripper still holds the upper ring."
      ko: "아래쪽 줄의 Press와 Release를 비교하자. 두 장면 사이에 그리퍼가 위쪽 링을 쥔 채 20 mm 들어 보는 확인 동작이 들어간다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.22108v1#page=13
  - image: /paper/p/2612.22108/images/auto-insert-token-cost.webp
    alt:
      en: "Success on ten unseen layouts against estimated token cost for brick assembly and ribbon-cable insertion, with Auto-Insert in blue and Scratch in gray."
      ko: "블록 조립과 리본 케이블 삽입에서 추정 토큰 비용에 따른 미사용 배치 10개의 성공률. 파란색이 Auto-Insert, 회색이 Scratch다."
    caption:
      en: "The horizontal scales differ. Open circles mark the submitted controllers. In the lower chart, the blue line begins at $76.4 because calibration came before the first full candidate, and it ends to the right of the gray line."
      ko: "두 그래프의 가로축 범위가 다르다. 빈 원은 최종 제출한 controller다. 아래 그래프의 파란 선은 calibration을 마친 $76.4에서 시작해 회색 선보다 더 오른쪽에서 끝난다."
    locator: "Fig. 1, right · PDF p. 1"
    source: https://arxiv.org/pdf/2612.22108v1#page=1
  - image: /paper/p/2612.22108/images/auto-insert-simulated-trials.webp
    alt:
      en: "Scratch and Auto-Insert on the same brick layout and the same ribbon-cable layout, from the initial scene to the final close-up."
      ko: "같은 블록 배치와 같은 케이블 배치에서 Scratch와 Auto-Insert가 시작부터 마지막 확대 장면까지 진행한 모습."
    caption:
      en: "In the top row, the blue brick is still in the gripper when Scratch stops. In the third row, the empty gripper is pressing beside exposed contacts. Both count as aborts."
      ko: "맨 윗줄에서 Scratch가 멈췄을 때 파란 블록은 여전히 그리퍼에 있다. 셋째 줄에서는 빈 그리퍼가 접점이 드러난 커넥터를 누르고 있다. 논문은 둘 다 중단으로 센다."
    locator: "Fig. 4 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.22108v1#page=9
---

## At a Glance

- **Problem.** A coding agent can write sophisticated robot code and still fill it with guessed limits. One such guess stopped a robot that was already holding the brick it had been sent to pick up.
- **Contribution.** Auto-Insert gives the agent a fixed order of pick and place stages, pretrained vision models and a routine for measuring the robot cell before the first full attempt.
- **Novelty.** A run may stop on a force limit measured for that stage and load. Abort conditions based on a guess are forbidden.
- **Evidence.** On ten unseen MuJoCo layouts per task, brick stacking went from 6/10 to 10/10 and ribbon-cable insertion from 0/10 to 4/10. The baseline was the same agent starting in an empty folder.
- **Limitation.** Each condition had one development session, and the starting code, vision tools and ban on guessed checks changed together. The two physical tasks come without a success rate.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What can the robot aim at once the socket disappears?

Consider the ribbon cable of a phone camera module, simulated in MuJoCo. The gripper pinches the soft ribbon behind a metal connector cap, carries it over the phone and presses the cap into a socket. On the way down, the cap blocks the wrist cameras' view of that socket. The ribbon also bends a little differently on each pickup, so sending the arm to the same pose can leave the cap somewhere else. [Cable task][p10]

Codex, running `gpt-6-astra`, writes the controller. A person supplies a short prompt with the repository, the device interfaces, the range of object positions and the success criterion. During development the agent can run trials, read logs and look through external cameras. The finished controller gets images from a pair of wrist cameras and the arm's state, which includes an estimate of the force at the tool. It makes no language-model calls while it runs. [Setup][p4] · [Evaluation protocol][p8]

Auto-Insert fixes the order of work before the agent starts coding. Pick consists of Begin, Approach, Contact, Close and Lift. Place consists of Begin, Approach, Contact, Press and Release. No stage sends the robot back to an earlier one. If the cap lands crooked, the agent has to correct the approach or the grasp that caused it. Opening the gripper and pushing again is ruled out as a repair. Within each stage the agent can tune heights, speeds, tolerances and force cutoffs. [Stage rules][p5]

### Teach one good alignment, then steer back to it

The agent needs a landmark that is rigidly attached to the phone and stays visible to both cameras. Here it is the pair of camera lenses. SAM 3 outlines the cap and the lenses in the images. The robot is then placed at the point where insertion should begin, with the cable in its gripper, and the system records the arm pose and what the cameras see. Since the lenses sit away from the socket, the recorded offset between cap and lenses is not zero. That number already contains the lens-to-socket distance, so the method needs neither a CAD model nor hand-eye calibration. [§3.2][p6]

| Quantity | What it contains | How it is obtained |
| --- | --- | --- |
| `f`, 6 values | Offset from the held part to the landmark as two pixel distances and an angle, for each of the two cameras | Read from each usable stereo pair |
| `q*` and `f*` | Arm pose and image offset at a known-good alignment | Recorded once for pick and once for place |
| `J`, 6 × 4 | How `f` changes when the arm moves in x, y, z or yaw | Small test moves in both directions on each axis, then least squares or ridge regression |
| `δq`, 4 values | Next correction in x, y, z and yaw, in the robot base frame | Scaled pseudoinverse of `J` applied to the gap between `f*` and `f` |

Before a full trial, the fitted map must have rank 4. Otherwise some arm motion leaves no distinct trace in the images. It must also predict the direction and size of test moves that were left out of the fit, which exposes a flipped sign within seconds. At runtime, Approach holds its height and corrects x, y and yaw until the error stays within tolerance for several consecutive frames. [Eqs. 2–5][p6] · [Approach][p5]

That still leaves the cap's position inside the gripper. After Lift, DINOv3 features match points along the bent cable and measure how far the cap has shifted in the hand. Place applies the shift first and then aligns on the lenses. [Table 3][p11]

### A force limit that works only with empty hands

To pick up the cable, the gripper descends until it feels 0.22 N. With nothing in hand the static noise was 0.005 N, so contact was easy to detect. The same limit might seem safe for placing. Before relying on it, the agent measured the signal while carrying the bent cable through free air. The estimate swung by as much as 0.38 N, or 0.15 N after filtering. A 0.22 N rule could report contact while the cap was still hovering. [Force check][p7]

Instead of raising the limit, the agent turned off force-based touch-down for place and let the calibrated cameras guide the final alignment. The controller then pressed 2.5 mm with a forward pitch of 0.04 rad, opened the gripper at that angle, retreated and held still for 3 s. [FORCA's 100 Hz wrist-force loop](/paper/p/2610.31841/) relies on force throughout a wiping motion, with a wrist sensor measuring the load. The tasks here rely on a force estimate from the arm, and its noise under the real load decides which stages may use it. [Table 3][p11]

A blurred or missing frame does not end a run. Perception returns nothing, the count of aligned frames goes back to zero, and the arm waits for a new stereo pair. In a force-guided descent it keeps going along the last aligned path. Hardware faults still stop the robot. The agent may not add an abort because a contour looks too small or the arm stopped slightly short of its target. [Handling missed frames][p7]

After the gripper retreats, a separate evaluator checks external close-ups for a closed seam, open jaws and 3 s of stability. Whether the program ran to the end is recorded separately. On ten unseen layouts, the cable program finished all ten runs and seated four connectors. In the other six, the ribbon sprang back out of plane. [Held-out cable runs][p12]

The baseline agent had come close to the same idea. Its version 0.38 also tracked a visible landmark on the phone, but it estimated the distance to the socket during the run, using SIFT matches skewed by the viewing angle. That version seated one of ten unseen cables. The agent dropped it after a batch of four development trials produced no success. The taught entry pose supplies the distance that version 0.38 was guessing. [Version 0.38][p12] · [Why it was abandoned][p15]

### When a jam feels just like a click

On the physical arm, the agent stacked two 16 mm flower-shaped rings. They lock only when their inner crossbars meet at 90°. At other angles the studs jam on the lower crossbar, and the motor current rises during pressing just as it does for a proper snap. A better current threshold would not tell them apart. [Flower rings][p14]

The agent added two movements that do. After picking up a ring, it shifts it 14 mm sideways and checks that the ring follows the fingers. After pressing, it keeps its grip and lifts 20 mm. If the lower ring comes up as well, the two have locked. Comparing images taken before successful and failed presses showed that the centers were already aligned to within a third of a millimeter. The jams came from a crossbar rotated by several degrees. The agent began checking the angle before and after turning the wrist, cut the error below 1° and passed the proof lift reliably 3.6 hours into development. [Diagnosis][p14]

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Evidence

### Two starting points for the same agent

**Scratch** is the same Codex model working from an empty directory. Auto-Insert starts from the framework. Both received the same prompt, low-level interfaces, time budget and 40 s limit per trial. Each submitted one frozen controller, tested on the same ten unseen layouts. [Protocol][p8]

| Setting | Comparison | Result |
| --- | --- | --- |
| MuJoCo simulation · stack one 2 × 4 brick on another · 4 h budget | Scratch → Auto-Insert, 10 layouts each | Success **6/10 → 10/10**. Development time 4 h 07 min → 1 h 44 min. Tokens 79.24M → 41.99M. [Table 1][p8] |
| MuJoCo simulation · ribbon-cable insertion · 8 h budget | Scratch → Auto-Insert, 10 layouts each | Success **0/10 → 4/10**. Program finished 0/10 → 10/10. Development trials 252 → 62. Tokens 113.06M → 173.73M. Both used 7 h 59 min. [Table 1][p8] · [Trials][p12] |
| Physical Dexmal Mint, six-axis arm with parallel gripper, wrist stereo and force estimated from motor current · USB drive into a loose hub | No baseline | Built in 7 h 31 min with 20 full trials. The controller touches down at 5 N, stops pressing past 15 N and takes 53 s. No success rate. [§4.2][p13] |
| Same physical arm · flower rings | No baseline | Built in 4.9 h over 44 iterations. Cycle time fell from 159.7 s to 42.6 s. No success rate. [§4.2][p14] |

On each simulated task, the gap between the two sessions is four layouts. The cost curves behave differently. On bricks, Auto-Insert finished at an estimated $16.8. Scratch had reached 7/10 by then, never went higher, and ran on to $84.4 before submitting an earlier version that scored 6/10. By my calculation, the 80% drop in estimated cost is much larger than the drop in total tokens (47%) or uncached tokens (16%). The paper gives no price breakdown to explain the difference. [Brick sessions][p9] · [Rollback][p10]

On the cable, Auto-Insert spent $76.4 on vision setup and calibration before its first complete candidate. The curve shows it at 3/10 around $181, close to where Scratch submitted a version that scored zero. Auto-Insert ended near $231, above Scratch's total of $183.7. It needed a quarter as many trial runs and still spent more on tokens. The $181 and $231 values are read from the chart. [Fig. 1][p1] · [Cable sessions][p12]

{% assign cost = page.figures[2] %}
{% include paper-figure.html figure=cost lang="en" %}

### Did all fourteen aborts cost an insertion?

All 14 Scratch failures ended at a check the agent had written for itself, four on bricks and ten on the cable. The authors see guessed limits cutting off viable runs. Grouping the failures by when they happened gives a more mixed picture. The grouping below is mine, based on Tables 2–3 and the accompanying text. [Bricks][p10] · [Cable][p12]

| When the program stopped | Bricks | Cable | State of the task |
| --- | --- | --- | --- |
| Before placing | 3 | 2 | A shadow spoiled the first size check twice, after 2.2 s. One brick was already in the gripper. Two cables failed a lift check. |
| While searching for the seat | 1 | 0 | The arm had tried all 18 offsets and was still just above the height cutoff. |
| After opening the gripper | 0 | 8 | The cap was lying loose on the socket rim and the robot was pressing it with empty jaws. |

The brick that never left the gripper is the clearest case of a bad check. The code compared the blue area before and after lifting and required at least 70% to remain. Moving shadows shrank the detected area, and the program declared an empty grasp with the brick in midair. Without that check, the run could have moved on to placing. [SEEK's coin task](/paper/p/2611.33915/) met a similar fault when a check waited for the fingers to close completely around a coin that kept them apart. There the model rewrote the check in the middle of the run. An Auto-Insert controller runs without a language model, so the bad check has to be removed during development. [Line 109, Fig. 5][p11]

The eight late cable aborts tell us less about checks. The cap was already unseated when the gripper let go, and empty jaws could no longer steer it sideways. Without the final check, those programs might have finished with the cable still loose. Auto-Insert shows that outcome directly, with ten finished programs and four seated connectors. Its controller also used a taught alignment, measured the cap's shift in the hand and kept the same forward pitch until release. [Cable failures][p12]

{% assign trials = page.figures[3] %}
{% include paper-figure.html figure=trials lang="en" %}

The comparison therefore supports the framework as a package. No session keeps the stage order, vision models and calibration while allowing the agent to write its own aborts. With one session per condition, it is also unknown how much the result would vary if the agent started over. The [public code][readme] runs the ten stages on synthetic camera observations. Its README says the MuJoCo benchmarks and physical demos use separate adapters and vision weights, so the release alone cannot reproduce Table 1.

## Further Analysis

Two practices here are useful beyond insertion. Measure a signal in the stage and under the load where its limit will apply. When success and failure produce the same signal, add a movement that separates them, as the 20 mm proof lift does. [Force check][p7] · [Proof lift][p14]

**Limitation (authors).** Each condition is one continuous session tested on ten unseen seeds. The hardware studies have no from-scratch baseline or repeated success rate. Calibrating four axes around a rigid landmark leaves bending in the hand unmodeled, and a person still had to pull mated parts apart between physical runs. [§5][p15]

**Limitation (my reading).** Zero aborts and more seated parts are separate results. On the cable, the first went from ten aborts to none while six connectors remained unseated. The ban on guessed checks may account for the first without explaining the gain in the second. [Table 1][p8]

**Proposed check.** Start several sessions from the same Auto-Insert repository with the same vision models and calibration tools, and allow self-written aborts in half of them. Comparing seated parts, along with runs stopped while the part was still in the gripper, would show what the ban adds.

### Related Papers

- [How Contact Harness pairs a frozen model with compliant motion](/paper/p/2611.29377/)
- [How iKUN checks whether the next move stays reachable](/paper/p/2612.18240/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Coding agent는 복잡한 로봇 코드도 잘 쓰지만, 재 보지 않은 값을 중단 조건으로 넣곤 한다. 집으러 간 블록을 이미 들고 있는데도 이런 조건에 걸려 멈춘 시행이 있었다.
- **기여.** Auto-Insert는 집기와 놓기의 단계 순서를 정해 두고 사전학습된 vision model을 쓰게 한다. 과제 전체를 처음 시도하기 전에 카메라와 힘 신호부터 재는 절차도 제공한다.
- **Novelty.** 힘 때문에 멈추려면 그 단계에서 실제 하중을 걸고 잰 임계가 있어야 한다. 짐작으로 정한 중단 조건은 넣을 수 없다.
- **검증.** MuJoCo에서 과제마다 처음 보는 배치 10개를 시험했다. 같은 agent가 빈 폴더에서 시작했을 때와 비교해 블록 조립은 6/10에서 10/10, 리본 케이블 삽입은 0/10에서 4/10이 됐다.
- **한계.** 조건마다 개발 session이 하나뿐이고 시작 코드, vision 도구, 중단 조건 금지가 한꺼번에 달라졌다. 실물로 시험한 과제 두 개에는 success rate가 없다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 소켓이 안 보이면 무엇을 보고 맞출까?

스마트폰 카메라 모듈의 리본 케이블을 꽂는 MuJoCo 시뮬레이션 과제를 따라가 보자. 그리퍼는 금속 커넥터 캡 뒤쪽의 부드러운 리본을 집어 휴대폰 위로 옮기고, 캡을 소켓에 눌러 끼운다. 내려가는 동안에는 캡이 손목 카메라를 가려 소켓이 보이지 않는다. 리본이 휘는 모양도 집을 때마다 조금씩 달라서 팔을 같은 pose로 보내도 캡은 다른 곳에 가 있을 수 있다. [케이블 과제][p10]

코드는 `gpt-6-astra`를 쓰는 Codex가 작성한다. 사람은 저장소와 장치 interface, 물체가 놓이는 범위, 성공 기준을 짧은 프롬프트로 알려 준다. 개발하는 동안 agent는 로봇을 움직여 보고 로그와 외부 카메라 영상을 확인할 수 있다. 완성된 controller가 받는 입력은 손목에 달린 카메라 두 대의 영상과 팔 상태다. 팔 상태에는 로봇 끝에 걸리는 힘의 추정값도 들어간다. 실행 중에는 언어 모델을 호출하지 않는다. [구성][p4] · [평가 절차][p8]

Auto-Insert는 agent가 코드를 쓰기 전에 작업 순서부터 고정한다. 집기는 Begin, Approach, Contact, Close, Lift 순서로, 놓기는 Begin, Approach, Contact, Press, Release 순서로 진행한다. 앞 단계로 되돌아가는 경로는 없다. 캡이 비뚤게 놓였다면 원인이 된 접근이나 파지를 고쳐야 하고, 그리퍼를 열었다가 다시 누르는 동작을 덧붙이는 식으로 해결할 수 없다. 단계별 높이와 속도, 허용 오차, 힘 임계는 agent가 과제에 맞게 조정한다. [단계별 규칙][p5]

### 잘 맞은 상태를 한 번 기록하고 그 상태로 되돌린다

먼저 휴대폰에 고정돼 있으면서 두 카메라에 계속 보이는 기준점을 고른다. 이 과제에서는 나란히 놓인 카메라 렌즈 두 개다. SAM 3가 영상에서 캡과 렌즈의 영역을 찾는다. 그다음 케이블을 쥔 로봇을 삽입 직전 위치에 두고 팔의 pose와 카메라에 보이는 모습을 기록한다. 렌즈는 소켓에서 떨어져 있으므로 이때 캡과 렌즈의 간격은 0이 아니다. 렌즈에서 소켓까지의 거리가 이 간격에 이미 반영돼 있어 CAD model이나 hand-eye calibration이 따로 필요 없다. [§3.2][p6]

| 값 | 담긴 정보 | 구하는 방법 |
| --- | --- | --- |
| `f`, 6개 값 | 들고 있는 부품에서 기준점까지의 가로·세로 픽셀 거리와 각도. 카메라마다 3개씩 | Stereo 영상을 읽을 때마다 계산 |
| `q*`와 `f*` | 잘 맞은 상태의 팔 pose와 그때의 `f` | 집기와 놓기에서 한 번씩 기록 |
| `J`, 6 × 4 | 팔을 x, y, z, yaw로 움직일 때 `f`가 변하는 정도 | 축마다 양방향으로 조금씩 움직여 본 뒤 least squares나 ridge regression으로 추정 |
| `δq`, 4개 값 | Robot base frame에서 다음에 움직일 x, y, z, yaw | `f*`와 `f`의 차이에 단위를 맞춘 `J`의 pseudoinverse를 적용 |

과제 전체를 시도하기 전에 이 관계부터 검사한다. Rank가 4보다 작으면 네 방향의 움직임 가운데 영상만으로 구분할 수 없는 것이 있다는 뜻이다. 추정에 쓰지 않고 남겨 둔 움직임의 방향과 크기도 맞혀야 한다. 부호가 뒤집힌 오류는 여기서 몇 초 만에 드러난다. 실제로 실행할 때 Approach는 높이를 유지한 채 x, y, yaw를 고치고, 여러 프레임 연속으로 오차가 허용 범위에 들면 다음 단계로 넘어간다. [식 2–5][p6] · [Approach][p5]

이제 캡이 그리퍼 안에서 얼마나 틀어졌는지만 남는다. Lift가 끝나면 DINOv3 feature로 휘어진 케이블의 대응점을 찾아 캡이 밀린 정도를 잰다. 놓기 단계는 이 값을 먼저 반영한 뒤 렌즈를 보고 위치를 맞춘다. [Table 3][p11]

### 빈 그리퍼에서만 통한 0.22 N

케이블을 집을 때 그리퍼는 0.22 N이 느껴질 때까지 내려간다. 아무것도 들지 않았을 때 정지 상태의 잡음이 0.005 N이어서 무언가에 닿는 순간을 쉽게 알아낼 수 있었다. 놓을 때도 같은 값을 쓰면 될 것 같지만, agent는 휘어진 케이블을 들고 허공에서 움직이며 힘 신호부터 쟀다. 추정값은 최대 0.38 N까지 흔들렸고 필터를 거치면 0.15 N이었다. 0.22 N을 그대로 쓰면 캡이 떠 있는데도 닿았다고 판단할 수 있다. [힘 신호 점검][p7]

임계를 올리는 대신 agent는 놓기에서 힘으로 접촉을 판정하는 기능을 끄고, 미리 calibration한 카메라로 마지막 위치를 맞췄다. 그 뒤 앞으로 0.04 rad 기울인 채 2.5 mm를 누르고, 같은 각도에서 그리퍼를 열어 물러난 다음 3초 동안 기다린다. [FORCA가 손목 힘을 100 Hz로 읽는 제어 루프](/paper/p/2610.31841/)는 꽃병을 닦는 내내 힘을 쓴다. 손목 센서가 하중을 직접 재기 때문에 가능한 선택이다. 이 논문의 과제에서는 팔에서 추정한 힘을 쓰므로, 실제로 물건을 들었을 때 잡음이 얼마나 큰지 보고 어느 단계에서 힘을 쓸지 정한다. [Table 3][p11]

영상이 흐리거나 한 프레임이 빠졌다고 실행을 끝내지는 않는다. 인식 결과를 비워 두고, 연속으로 맞은 프레임 수를 0으로 되돌린 뒤 팔을 멈추고 새 stereo 영상을 기다린다. 힘을 보며 내려가는 중이었다면 마지막으로 맞춘 경로를 따라 계속 내려간다. 장비에 실제 고장이 나면 멈춘다. 윤곽이 작아 보인다거나 팔이 목표에 조금 못 미쳤다는 이유로 시행을 중단하는 코드는 추가할 수 없다. [놓친 프레임 처리][p7]

그리퍼가 물러나면 별도의 평가자가 외부 카메라의 확대 영상으로 이음매가 닫혔는지, 그리퍼가 열려 있는지, 3초 동안 그대로 있는지 확인한다. 프로그램이 끝까지 실행됐는지는 따로 기록한다. 처음 보는 배치 10개에서 케이블 프로그램은 열 번 모두 끝까지 실행됐고, 커넥터가 제대로 끼워진 것은 네 번이었다. 나머지 여섯 번은 리본이 평면 밖으로 되튀어 커넥터가 제대로 끼워지지 않았다. [케이블 평가][p12]

빈 폴더에서 시작한 agent도 비슷한 생각까지는 갔다. 이 agent의 0.38 버전도 휴대폰에서 잘 보이는 기준점을 추적했다. 다만 기준점에서 소켓까지의 거리를 실행 중에 SIFT로 추정했고, 이 값은 보는 각도에 따라 치우쳤다. 처음 보는 배치 10개 중 하나에 성공한 버전이었지만, agent는 개발용 시행 네 번이 모두 실패하자 이 방법을 버렸다. Auto-Insert는 삽입 직전의 자세를 기록해 두므로 이 거리를 짐작할 필요가 없다. [0.38 버전][p12] · [버린 이유][p15]

### 걸렸을 때와 끼워졌을 때의 힘이 같다면

실물 로봇은 16 mm 크기의 꽃 모양 링 두 개를 쌓았다. 링 안쪽의 가로대가 서로 90°로 만나야 맞물린다. 각도가 어긋나면 돌기가 아래쪽 가로대 위에 걸리는데, 누를 때 motor current가 오르는 모습은 제대로 끼워졌을 때와 똑같다. 전류 임계를 아무리 잘 골라도 둘을 구분할 수 없다. [꽃 모양 링][p14]

그래서 agent는 직접 움직여 확인하는 동작을 두 개 넣었다. 링을 집은 뒤 옆으로 14 mm 옮기며 손가락을 따라오는지 본다. 누른 뒤에는 그리퍼를 열지 않고 20 mm 들어 올린다. 아래쪽 링까지 함께 올라오면 맞물린 것이다. 성공한 시행과 걸린 시행에서 누르기 직전의 영상을 비교해 보니 중심은 이미 1/3 mm 이내로 맞아 있었다. 문제는 몇 도씩 돌아간 가로대였다. Agent는 손목을 돌리기 전후에 각도를 다시 재도록 고쳐 오차를 1° 아래로 줄였고, 개발 3.6시간째부터 들어 보는 검사를 안정적으로 통과했다. [원인 진단][p14]

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 검증 결과

### 같은 agent, 다른 출발점

비교군인 **Scratch**는 같은 Codex 모델이 빈 폴더에서 시작한 조건이다. Auto-Insert는 프레임워크가 들어 있는 저장소에서 시작한다. 프롬프트와 저수준 interface, 시간 예산, 시행당 40초 제한은 같다. 각자 controller 하나를 확정해 제출하고 처음 보는 같은 배치 10개에서 평가했다. [평가 절차][p8]

| 환경과 과제 | 비교 | 결과 |
| --- | --- | --- |
| MuJoCo simulation · 2 × 4 블록 쌓기 · 예산 4시간 | Scratch → Auto-Insert, 배치 10개씩 | 성공 **6/10 → 10/10**. 개발 시간 4시간 7분 → 1시간 44분. 토큰 79.24M → 41.99M. [Table 1][p8] |
| MuJoCo simulation · 리본 케이블 삽입 · 예산 8시간 | Scratch → Auto-Insert, 배치 10개씩 | 성공 **0/10 → 4/10**. 프로그램 정상 종료 0/10 → 10/10. 개발용 시행 252회 → 62회. 토큰 113.06M → 173.73M. 개발 시간은 둘 다 7시간 59분. [Table 1][p8] · [시행 횟수][p12] |
| 실물 Dexmal Mint 6축 팔, parallel gripper, 손목 stereo, motor current로 추정한 힘 · 고정하지 않은 hub에 USB 꽂기 | 비교군 없음 | 7시간 31분 동안 전체 시행 20회를 거쳐 완성. 5 N에서 접촉을 판정하고 15 N을 넘으면 누르기를 멈춘다. 한 번 실행하는 데 53초. Success rate 미보고. [§4.2][p13] |
| 같은 실물 팔 · 꽃 모양 링 쌓기 | 비교군 없음 | 4.9시간 동안 44회 수정. 작업 시간 159.7초 → 42.6초. Success rate 미보고. [§4.2][p14] |

두 시뮬레이션 과제에서 성공 횟수 차이는 똑같이 배치 네 개다. 비용이 늘어난 양상은 서로 다르다. 블록 조립에서 Auto-Insert는 추정 비용 $16.8에서 개발을 마쳤다. Scratch도 그 무렵 7/10까지 갔지만 더 오르지 못했고, $84.4를 쓴 뒤 6/10을 기록한 예전 버전을 제출했다. 추정 비용은 80% 줄었는데 전체 토큰은 47%, cache되지 않은 토큰은 16% 줄었다(필자의 계산). 비용이 훨씬 크게 줄어든 이유를 알 수 있는 단가 내역은 논문에 없다. [블록 개발 과정][p9] · [예전 버전 제출][p10]

케이블에서는 Auto-Insert가 첫 완성본을 시험하기 전에 vision 설정과 calibration에만 $76.4를 썼다. 그래프를 보면 $181 근처에서 3/10에 도달했고, Scratch는 비슷한 비용에서 성공이 하나도 없는 버전을 제출했다. Auto-Insert의 최종 비용은 $231 정도로 Scratch가 쓴 $183.7보다 많다. 시뮬레이션에서 로봇을 움직여 본 횟수는 4분의 1로 줄었지만 토큰 비용은 더 들었다. $181과 $231은 그래프에서 읽은 값이다. [Fig. 1][p1] · [케이블 개발 과정][p12]

{% assign cost = page.figures[2] %}
{% include paper-figure.html figure=cost lang="ko" %}

### 중단된 14번은 모두 성공할 수 있었을까?

Scratch가 실패한 14번은 모두 agent가 스스로 써넣은 검사에서 멈췄다. 블록이 네 번, 케이블이 열 번이다. 저자들은 짐작으로 정한 조건이 성공할 수 있던 시행을 끊었다고 본다. 멈춘 시점별로 나눠 보면 사정이 조금씩 다르다. 아래 분류는 Table 2–3과 본문 설명을 바탕으로 필자가 정리했다. [블록][p10] · [케이블][p12]

| 멈춘 시점 | 블록 | 케이블 | 당시 상황 |
| --- | --- | --- | --- |
| 놓기 전 | 3 | 2 | 블록 두 번은 그림자 때문에 2.2초 만에 첫 크기 검사에서 탈락했다. 한 번은 블록을 이미 들고 있었다. 케이블 두 번은 들어 올린 뒤의 검사에서 멈췄다. |
| 끼울 위치를 찾는 중 | 1 | 0 | 위치를 18번 바꿔 눌러 봤지만 높이 기준보다 조금 위에서 끝났다. |
| 그리퍼를 연 뒤 | 0 | 8 | 캡이 소켓 가장자리에 느슨하게 얹힌 상태에서 빈 그리퍼로 다시 누르고 있었다. |

검사가 잘못됐다는 사실이 가장 분명한 것은 블록을 든 채 멈춘 시행이다. 코드는 들어 올리기 전후의 파란색 면적을 비교해 70% 이상 남아 있어야 파지에 성공했다고 봤다. 그림자가 움직이면서 파란색으로 잡힌 면적이 줄자, 블록이 공중에 들려 있는데도 빈손이라고 판정했다. 이 검사만 없었다면 놓기 단계로 넘어갈 수 있던 시행이다. [SEEK의 동전 넣기](/paper/p/2611.33915/)에서도 손가락 사이에 동전이 끼어 있는데 완전히 닫히기를 기다리는 검사가 문제였다. 그때는 실행 도중 모델이 검사 코드를 고쳤다. Auto-Insert의 controller는 언어 모델 없이 돌아가므로 이런 검사를 개발 단계에서 걸러야 한다. [109번째 줄, Fig. 5][p11]

그리퍼를 연 뒤 멈춘 케이블 여덟 번은 이야기가 다르다. 그리퍼를 열 때 이미 캡이 덜 끼워져 있었고, 빈 그리퍼로는 캡을 옆으로 밀어 맞출 수 없었다. 마지막 검사를 없앴다면 케이블이 덜 끼워진 채 프로그램만 끝났을 가능성이 크다. Auto-Insert가 바로 그런 결과를 보여준다. 프로그램은 열 번 모두 끝까지 실행됐지만 커넥터는 네 번만 제대로 끼워졌다. 이 controller는 중단 조건만 뺀 것이 아니라 미리 기록한 정렬 기준을 쓰고, 그리퍼 안에서 캡이 밀린 정도를 재고, 그리퍼를 열 때까지 같은 각도를 유지했다. [케이블 실패 원인][p12]

{% assign trials = page.figures[3] %}
{% include paper-figure.html figure=trials lang="ko" %}

따라서 이 비교로 말할 수 있는 것은 프레임워크 전체의 효과다. 단계 순서와 vision model, calibration은 그대로 두고 agent가 중단 조건을 자유롭게 쓰게 한 실험은 없다. 조건마다 session이 하나라서 처음부터 다시 개발했을 때 결과가 얼마나 달라질지도 알 수 없다. [공개 코드][readme]를 받으면 열 단계를 가상의 카메라 관측으로 돌려 볼 수 있다. README에 따르면 MuJoCo benchmark와 실물 시연에는 별도의 adapter와 vision weight를 썼으므로 공개된 파일만으로 Table 1을 재현할 수는 없다.

## 추가 분석

삽입이 아닌 작업에도 쓸 만한 방법이 두 가지 있다. 임계는 실제로 쓸 단계에서, 실제 하중을 건 채 잰다. 성공과 실패의 신호가 같으면 20 mm 들어 보기처럼 결과가 갈리는 동작을 하나 넣는다. [힘 신호 점검][p7] · [들어 보기][p14]

**한계(저자).** 조건마다 끊김 없는 개발 session 하나를 처음 보는 seed 10개로 평가했다. 실물에는 빈 폴더에서 시작한 비교군도, 반복 시행의 success rate도 없다. 단단한 기준점에 맞춰 네 축만 calibration하므로 손안에서 휘는 변형은 다루지 못한다. 실물에서는 끼워진 부품을 사람이 매번 분리해야 했다. [§5][p15]

**한계(필자의 판단).** 중단이 사라진 것과 부품이 더 잘 끼워진 것은 별개의 결과다. 케이블에서 중단은 열 번에서 0번이 됐지만 여섯 번은 여전히 제대로 끼워지지 않았다. 짐작으로 쓴 검사를 금지한 효과는 앞의 변화까지만 설명할 수도 있다. [Table 1][p8]

**확인 제안.** 같은 Auto-Insert 저장소와 vision model, calibration 도구로 여러 session을 시작하고 절반에만 자체 중단 조건을 허용해 보자. 제대로 끼워진 횟수와 부품을 쥔 채 멈춘 횟수를 비교하면 금지 규칙이 얼마나 기여했는지 알 수 있다.

[p1]: https://arxiv.org/pdf/2612.22108v1#page=1
[p4]: https://arxiv.org/pdf/2612.22108v1#page=4
[p5]: https://arxiv.org/pdf/2612.22108v1#page=5
[p6]: https://arxiv.org/pdf/2612.22108v1#page=6
[p7]: https://arxiv.org/pdf/2612.22108v1#page=7
[p8]: https://arxiv.org/pdf/2612.22108v1#page=8
[p9]: https://arxiv.org/pdf/2612.22108v1#page=9
[p10]: https://arxiv.org/pdf/2612.22108v1#page=10
[p11]: https://arxiv.org/pdf/2612.22108v1#page=11
[p12]: https://arxiv.org/pdf/2612.22108v1#page=12
[p13]: https://arxiv.org/pdf/2612.22108v1#page=13
[p14]: https://arxiv.org/pdf/2612.22108v1#page=14
[p15]: https://arxiv.org/pdf/2612.22108v1#page=15
[readme]: https://github.com/dexmal/Auto-Insert/blob/98cbc5886619ea0052dc04cebc8df0b4688dba95/README.md

### 관련 논문

- [Contact Harness가 고정된 모델에 유연한 접촉 제어를 결합하는 과정](/paper/p/2611.29377/)
- [iKUN이 다음 동작을 실행할 여지가 남는지 확인하는 방법](/paper/p/2612.18240/)
