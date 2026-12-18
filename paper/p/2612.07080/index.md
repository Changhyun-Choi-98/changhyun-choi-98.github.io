---
layout: paper-brief
nav_exclude: true
section: paper
title: "BennuFork: Scaling Agent Forks at Development Time for LLM-Free Robot Policies"
description: "BennuFork tests parallel code revisions before freezing robot controllers. It achieved 81% success in an unofficial RoboDojo self-test with no runtime language model."
paper_id: arxiv:2612.07080
permalink: /paper/p/2612.07080/
comment_id: paper-2612.07080
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Zheng Sun, Ge Wang, Mingkai Jia, Ziyue Zhu, Rui Zhang, Qiang He, Zhiqi Xiao, Yi Zhong, Quanxing Pan, Ye Tian, Lin Shao]
affiliations: [RoboScience]
venue: "arXiv preprint (RoboScience Technical Report)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07080v1
aliases: [BennuFork, Sprout-and-Graft, Sprout and Graft]
resource_links:
  - {label: Project, url: "https://embodion.github.io/BennuFork/"}
  - {label: Code, url: "https://github.com/Embodion/BennuFork"}
  - {label: Depth weights, url: "https://modelscope.cn/models/zzyroboscience/bennufork-rd-depth-ft7"}
summary: "Sprout-and-Graft forks fresh coding-agent sessions from a stalled task's frozen controller and merges a change only if it passes a paired, interleaved gate fixed before the round; 31 of 147 sprouts passed. The frozen code, BennuFork, makes no LLM or VLM call at inference and scored 86.4 (81.0% success) in an unofficial seed-2 self-test on all 54 RoboDojo variants, against 74.2 / 68.9% for the best official entry, Q0-Preview, on the hidden seed."
summary_ko: "Sprout-and-Graft는 진척이 멈춘 task의 frozen controller에서 새 coding-agent session을 fork하고, round 전에 고정한 paired·interleaved gate를 통과한 변경만 합친다(sprout 147개 중 31개 통과). 그 결과인 BennuFork는 inference 때 LLM·VLM을 호출하지 않으며, RoboDojo 54개 variant의 비공식 seed-2 self-test에서 score 86.4(success rate 81.0%)를 기록했고, 논문이 비교한 최고 공식 entry Q0-Preview는 hidden seed에서 74.2 / 68.9%다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.evaluation-protocol, system.code-as-policy, agent.code-generation, agent.skill-library, release.open-code, release.open-weights, release.demo-video]
featured_tags: [system.code-as-policy, agent.code-generation, statistics.paired-trials, metric.simulation-success-rate, bench.robodojo]
conditions:
  - label: "Sprout-and-Graft development · trunk and sprout coding-agent sessions on public seed-0/1 layouts · 147 sprouts over 12 rounds, 31 grafted"
    source: "Sections 3.1–3.4, Algorithm 1 and Fig. 12"
    tags: [methodrole.proposed-method, agent.code-generation, evalenv.simulation, datasource.simulation-data, armcount.bimanual, protocol.automated-scoring, statistics.paired-trials]
  - label: "Round-6 graft gate · 12 frozen sprouts vs start arm · reserved layouts × 3, interleaved · 5 grafted"
    source: "Eq. 1, Fig. 13 and Table 7"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate, heldfrom.evaluation-only-split, unseen.unseen-layout, task.insertion, task.pouring, task.folding, object.deformable-object]
  - label: "Run-to-run noise · identical code, layouts, order and GPU host · insertion batch means 10, 43, 100, 10"
    source: "Fig. 11 and Section 7.2"
    tags: [evalenv.simulation, probe.re-evaluation, issue.reproducibility, auditoutcome.sensitivity, metric.task-score, task.insertion]
  - label: "BennuFork inference · RoboDojo arx_x5, EE actions · rule-based router and frozen closed-loop programs · no LLM or VLM calls"
    source: "Section 4 and Fig. 6"
    tags: [methodrole.proposed-method, system.code-as-policy, role.router, role.state-estimator, agent.skill-library, agent.failure-recovery, execution.closed-loop, modality.rgb, modality.proprioception, modality.language, cameraview.head-camera, cameraview.wrist-camera, cameraview.multi-view, armcount.bimanual, evalenv.simulation, bench.robodojo]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input]
      - [modality.depth, origin.estimated, use.policy-input, stage.inference-only]
  - label: "ft7 depth model · Depth Anything 3 Nested-Giant multi-view branch fine-tuned on 120,713 simulated RGB-D items"
    source: "Section 5 and Table 2"
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.fine-tuning, learning.supervised-learning, datasource.simulation-data, modality.rgb, cameraview.multi-view, protocol.offline-evaluation]
    sensors:
      - [modality.depth, origin.simulated, use.training-target, stage.training-only]
  - label: "Depth limit · same program with ft7 vs simulator depth · key insertion 2/20 vs 12/20"
    source: "Section 5"
    tags: [methodrole.ablation, ablation.oracle-state, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, task.insertion, object.tight-tolerance]
  - label: "RoboDojo seed-2 self-test · 54 variants, 2,100 episodes, one per layout · score 86.4, success rate 81.0% (not an official evaluation)"
    source: "Section 7.1, Table 5 and Appendix D"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score, evalcoverage.multi-task-evaluation, armcount.bimanual, robust.visual-shift, object.clutter, object.deformable-object, scenario.long-horizon, task.insertion, task.folding, task.pouring, task.pick-and-place, task.button-pressing, bench.robodojo]
  - label: "Official RoboDojo leaderboard entries · hidden seed, 50 layouts per task, retrieved 2026-11-03 · best Q0-Preview 74.2 / 68.9%"
    source: "Table 5 and Section 7.1"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, bench.robodojo]
  - label: "Released evaluation setup · RoboDojo Isaac Sim client, action_type=ee, about 27 GB policy-side GPU memory"
    source: "Repository README"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, repro.evaluation-script, repro.environment-spec, metric.memory-footprint, bench.robodojo]
  - label: "Real2Sim2Real · ARX AC-one with two X5 arms, head D435i and two wrist D405 · three tasks run end to end, no trial counts"
    source: "Section 6, Section 7.4 and Fig. 10"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, transfer.real-to-sim, transfer.sim-to-real, protocol.qualitative-demo, collectionmethod.kinesthetic-teaching, task.pick-and-place, task.insertion]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.07080/images/bennufork-sprout-and-graft.png
    alt:
      en: "Four panels for the fold-the-clothes task: a trunk coding-agent session with its phases, a coordinator forking sprouts a and b, a graft gate comparing start and sprout successes on four reserved layouts, and the deployed BennuFork with three cameras, a router, one of 43 programs, local depth and SAM."
      ko: "Fold-the-clothes task를 예로 든 네 panel: 단계별로 일하는 trunk coding-agent session, coordinator가 fork한 sprout a와 b, reserved layout 4개에서 start와 sprout의 성공을 비교하는 graft gate, camera 3대·router·43개 program 중 하나·local depth와 SAM으로 이뤄진 배포용 BennuFork."
    caption:
      en: "Read left to right. Panel 3 is the referee: each row is a reserved layout run three times per arm, δ is the per-layout difference, and a candidate is grafted only if the δ sum is at least 3 and no layout loses 2 or more. The dots are illustrative; the real round-6 result for this task was 29/30 vs 24/30. The blue arrow returns a graft to the trunk, and the orange one discards rejected code but keeps its findings."
      ko: "왼쪽부터 읽는다. 3번 panel이 심판 역할이다. 각 행은 arm마다 3번씩 실행한 reserved layout이고, δ는 layout별 차이다. δ의 합이 3 이상이면서 2 이상 잃은 layout이 없을 때만 graft한다. 점은 설명용이고, 이 task의 실제 round-6 결과는 29/30 대 24/30이었다. 파란 화살표는 graft된 변경이 trunk로 돌아가는 경로이고, 주황 화살표는 reject된 code를 버리고 발견 내용만 남기는 경로다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.07080v1#page=3
  - image: /paper/p/2612.07080/images/bennufork-perception-no-llm.png
    alt:
      en: "Official head RGB image of a seed-2 scene, four digit pieces cropped in a metric top view, the ft7 metric depth map, and back-projected table points colored by height above the table."
      ko: "Seed-2 장면의 공식 head RGB image, metric top view에서 잘라 낸 숫자 조각 4개, ft7 metric depth map, 그리고 table 위 높이로 색을 칠한 back-projection point."
    caption:
      en: "One seed-2 episode of the released package. The only inputs are the official RGB images and EE poses. (c) is the depth model's output, and (d) back-projects the table region with the recomputed camera, coloured by height above the table. (b) segments the four digit pieces as thin objects 1–3.5 cm above the table in model depth and matches their silhouettes to rendered digit templates in a metric top view. No language model is called."
      ko: "공개 package로 실행한 seed-2 episode 하나다. 입력은 공식 RGB image와 EE pose뿐이다. (c)는 depth model의 출력이고, (d)는 다시 계산한 camera로 table 영역을 back-projection해 table 위 높이로 색을 칠한 것이다. (b)는 model depth에서 table보다 1–3.5 cm 높은 얇은 물체로 숫자 조각 4개를 segmentation하고, metric top view에서 그 실루엣을 렌더링한 숫자 template과 맞춘다. Language model은 호출하지 않는다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.07080v1#page=9
  - image: /paper/p/2612.07080/images/bennufork-round6-gate.png
    alt:
      en: "Lollipop chart of paired success differences, sprout minus start, for twelve round-6 sprouts, with a dashed graft bar at 3 and columns for sprout successes, start successes and worst layout."
      ko: "Round 6의 sprout 12개에 대해 sprout에서 start를 뺀 paired 성공 수 차이를 나타낸 lollipop chart. 3에 graft 기준 점선이 있고 sprout 성공 수, start 성공 수, worst layout 열이 붙어 있다."
    caption:
      en: "The x-axis is paired successes, sprout minus start, on each task's reserved layouts (× 3, interleaved); the dashed line is the Δ ≥ 3 bar, and blue dots were grafted. Read the worst-layout column as well: insert key (b) cleared the bar at +6, but one layout fell from 3/3 to 1/3 (−2), so it was rejected. Deposit coin (a), traced in the text, is the top row."
      ko: "x축은 task별 reserved layout(× 3, interleaved)에서 sprout 성공 수에서 start 성공 수를 뺀 값이고, 점선은 Δ ≥ 3 기준, 파란 점은 graft된 sprout다. Worst layout 열도 함께 읽어야 한다. Insert key (b)는 +6으로 기준을 넘었지만 layout 하나가 3/3에서 1/3으로 떨어져(−2) reject됐다. 본문에서 따라간 deposit coin (a)는 맨 위 행이다."
    locator: "Fig. 13"
    source: https://arxiv.org/pdf/2612.07080v1#page=15
---

## At a Glance

- **Problem.** Coding agents can already write competitive RoboDojo controllers, but one long-running agent tends to keep varying its first approach and to settle unexplained failures with verdicts such as "contact physics". Simulator noise also makes self-judged improvements unreliable: the same insertion program on the same three layouts scored batch means of 10, 43, 100 and 10.
- **Contribution.** Sprout-and-Graft spends compute at development time. A trunk coding-agent session owns each task; when it stalls, fresh sprout sessions are forked from its frozen code, and a change is merged only if it passes a gate fixed before the round. The frozen result, BennuFork, makes no LLM or VLM call at inference.
- **Novelty.** Sprout briefs tell the agent to treat the trunk's verdicts as hypotheses to re-test. The gate runs the start and candidate code interleaved, three times on each reserved layout the sprout never saw, and grafts only if the summed gain is at least 3 successes and no layout loses 2 or more.
- **Evidence.** Over 12 rounds, 31 of 147 sprouts were grafted. On the public seed-2 layouts of all 54 RoboDojo variants (2,100 episodes), the authors' self-test gave BennuFork a score of 86.4 and an 81.0% success rate. The best official entry in their table, Q0-Preview, has 74.2 / 68.9% on the hidden seed.
- **Limitation.** The headline compares an unofficial self-test with official hidden-seed results, and a few late adoptions used seed-2 layouts. No experiment separates the protocol from a trunk-only or best-score loop. The real dual-arm results are three tasks run end to end, without trial counts or success rates.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The system has two phases. During development, coding-agent sessions write and revise Python controllers in the RoboDojo simulator, and a fixed statistical gate decides which revisions stay. At inference, only the frozen code and three local perception models run. The walk-through below follows **deposit coin**, a precision task whose trunk had stalled, from development to evaluation. [Section 3](https://arxiv.org/pdf/2612.07080v1#page=6) · [Section 4](https://arxiv.org/pdf/2612.07080v1#page=8)

**Benchmark interface.** BennuFork follows the XPolicyLab policy standard with `env_cfg=arx_x5`, a dual-arm ARX X5 configuration, and end-effector (EE) actions. At every step the policy receives the language instruction, three RGB images (head and two wrist cameras) and the robot state: joint angles, EE poses and the echo of the gripper command. The configuration provides no depth image and no camera matrices, and `task_name`, `seed` and every other benchmark identifier are removed. The paper does not specify the EE action format, the control rate or the episode time limit. A layout is one seeded arrangement of a task scene, and layouts are split three ways: *development* layouts for building and debugging, *reserved* layouts used only by the graft gate and never seen by sprouts, and *held-out* layouts used only for final reports. Development used the public seed-0 and seed-1 layouts. [p. 6](https://arxiv.org/pdf/2612.07080v1#page=6) · [p. 13](https://arxiv.org/pdf/2612.07080v1#page=13)

| Component | Receives | Produces |
| --- | --- | --- |
| Trunk session, one per task | Benchmark code, simulator, development layouts | Frozen controller and hand-off |
| Sprout session, 1–2 per stall, 3–6 h | Copy of the frozen code and a brief | One frozen candidate with explicit switches |
| Graft gate, run by the coordinator | Start and candidate arms, reserved layouts × 3 | Graft or reject by Eq. 1 |
| Depth model ft7, the only trained part | 3 RGB views and camera poses | Metric depth in the simulator's format |
| BennuFork, frozen code | Official observation at each step | EE actions, no LLM or VLM call |

1. **The trunk builds a controller.** One coding-agent session owns the coin line and works through six phases. (1) It reads the success check and partial-score rules in the benchmark code and runs a do-nothing episode. (2) It writes a *reference controller* that reads simulator state to measure the task's ceiling; this controller is never submitted. (3) It replaces every state read with perception from the official observation, behind an asset gate that rejects any batch whose runtime touches undeclared files. (4) It replaces simulator depth with the shared depth model, the only submittable configuration. (5) It fixes failures one at a time, each behind a new default-off switch that must win a paired A/B against the current configuration. (6) It freezes the code with a checksum manifest and the depth-weight hash and writes a hand-off with results, known limits and rejected switches. People set goals, approved decisions the agents escalated and stopped lines; they did not write controller code. The paper does not name the coding-agent model. [Section 3.1](https://arxiv.org/pdf/2612.07080v1#page=6)
2. **The line stalls.** The same coin program scored between 60.0 and 88.6 over six rounds on the same seed-1 layouts. The trunk had classified 82 of 88 failures as "place / sub-millimeter contact physics", a limit it treated as unfixable. In round 5 a sprout fixed a genuine threshold bug, but the fixed version scored 74.3 against 84.3 over four paired rounds, and the rule written in advance (merge only if the change loses no points) kept it out. [p. 17](https://arxiv.org/pdf/2612.07080v1#page=17) · [Fig. 11](https://arxiv.org/pdf/2612.07080v1#page=14)
3. **The coordinator forks sprouts.** Before any sprout starts, the coordinator, itself an agent session, writes the task's reserved layouts, the number of repeats (k = 3) and the adoption rule to a file. It copies the frozen package into one or two fresh directories, records their hashes and starts a new agent session in each. Sprout *a* attacks the largest remaining failure class and sprout *b* tries a different strategy. They do not coordinate and explore for 3–6 hours on non-reserved layouts. The coordinator also patrols the cluster every 15 minutes, re-checks the statistics behind each line's claims and escalates to a person only decisions that change what is allowed. The brief says that words such as "closed", "limit", "physics" and "infeasible" are not facts. Every new behavior goes behind its own default-off switch so that the start configuration stays byte-identical, both arms' switches must be written out, and "nothing beats start" is an acceptable result. [Section 3.2](https://arxiv.org/pdf/2612.07080v1#page=7) · [Appendix C](https://arxiv.org/pdf/2612.07080v1#page=24)
4. **A sprout overturns the verdict.** In round 6, sprout *a* re-read the trunk's logs and 100 new episodes logged with simulator ground truth. The first pinch was often empty or knocked the coin flat because the pinch point sat 3–9 mm off-centre along the rim. Re-centring it raised the first-pinch hold rate from 27/40 to 29/31. The sprout froze one candidate with the exact switch string of both arms, paired per-layout results with hosts and end steps, failure classes before and after, and what it dropped and why. [p. 17](https://arxiv.org/pdf/2612.07080v1#page=17)
5. **The gate decides.** The coordinator runs the start arm c₀ and the candidate c on the reserved layouts, three repeats each, in the same time window and batch order, alternating which arm runs first, with at most three layouts per batch. A script scores the episode logs. With s_ℓ the successes on layout ℓ over the repeats, the candidate is grafted if Δ = Σ_ℓ [s_ℓ(c) − s_ℓ(c₀)] ≥ 3 **and** min_ℓ [s_ℓ(c) − s_ℓ(c₀)] > −2 (Eq. 1). Coin sprout *a* scored 22/24 against 15/24, so Δ = +7 with a worst layout of 0, and it was grafted. Sprout *b* (19/24 vs 15/24, +4, worst layout 0) also passed. The denominator of 24 implies eight reserved layouts. A grafted candidate is confirmed once more on held-out layouts with Δ ≥ 2; per-task confirmation results are not reported. Earlier rounds used other rules fixed in advance (Wilcoxon signed-rank tests over per-layout means, exact McNemar tests over paired episodes), and round 12 used a sign test. [Section 3.3](https://arxiv.org/pdf/2612.07080v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.07080v1#page=24)
6. **Graft, exception and freeze.** A grafted switch is fixed to the value that won its paired test. A rejected sprout's code is discarded, and its findings feed later briefs. In round 11 both coin sprouts added a re-look before the pinch and won 42/45 against 37/45, but layout L41 went from 3/3 to 0/3, which fails the per-layout clause. The change was merged as one of four recorded human exceptions. The paper does not describe how the two round-6 coin candidates were combined. [Table 3](https://arxiv.org/pdf/2612.07080v1#page=16)

{% assign perception = page.figures[1] %}
{% include paper-figure.html figure=perception lang="en" %}

**What the frozen code does at inference.** The deployed coin controller is ordinary Python that runs in its own process with a pinned interpreter. [Section 4](https://arxiv.org/pdf/2612.07080v1#page=8)

1. **Routing.** At the first observation, a 75-line rule-based router matches the normalized instruction against the instruction patterns of 43 registered capabilities and keeps the selected program until reset. Only push T adds a fixed image test on the head view, the fraction of plain-table pixels and edge density, to separate its clean and randomized scenes.
2. **Measuring the scene.** Camera intrinsics and extrinsics are recomputed from public constants of the robot description and the current EE poses, and they match the simulator's matrices to within 5 × 10⁻⁷. The depth model takes the three RGB images with these camera poses and returns metric depth in the simulator's depth format, in 170–190 ms per three-view frame in bf16 on one GPU. Metric scale comes from a Sim(3) fit of the predicted camera centres to the three known camera positions. SAM 2.1 and SAM 3, the latter with text prompts, segment objects on demand. 3-D positions come from depth back-projection, cross-checked by triangulation where two cameras see the object. Peak GPU memory on the policy side is about 27 GB.
3. **Acting.** The programs converged to one structure: an object-centric task state measured from the images (latched where it cannot change, such as the table plane, and re-measured where it can); approach, align, act and retreat stages whose targets come from that state; checks with bounded retries after each stage (did the grasp close on the object, did it move, is the arm in the view), with a fixed fallback when a check keeps failing; and named switches set during development. The paper does not list the coin program's stages, the control rate or when each stage re-reads the observation. The repository README estimates 3–17 minutes of wall-clock time per episode.
4. **No model calls.** A smoke test with API credentials deliberately set recorded zero API calls and zero outbound connections. Each step can still run neural perception: the fine-tuned depth network and the two SAM models.

**How the depth model was trained.** It is the only learned component. The multi-view branch of Depth Anything 3 Nested-Giant was fine-tuned on simulated RGB-D frames, supervised by simulator depth, over six versions (ft2–ft7). Besides exploration frames from all 54 variants, each task line added frames of its own failures, such as close-ups of coin slots, keyholes and sockets. ft7 trains on 120,713 items at 644 × 476 with region weights (concave interiors × 2, bottom rims × 1.5, edges × 2.5), using seed-0 layouts and seed-1 layouts 0–7 only. A new version replaces the old one on a task only if the paired object-error difference is not worse at 90% confidence. The paper does not give the loss function or training schedule. On 750 head frames, zero-shot DA3 Nested-Giant had a raw median error of 67.6 mm; the released ft7 reaches 1.42 mm on the head camera on unseen seed-1 layouts. [Section 5](https://arxiv.org/pdf/2612.07080v1#page=10)

**How the task is scored.** RoboDojo scores each task by a success check and a progress score, averages tasks within five capability groups (a randomized variant is merged with its base task) and then averages the groups. Official results use a hidden seed with 50 layouts per task. Because seeds 0 and 1 were used in development, the authors report a self-test on the public seed-2 layouts under the official protocol: the first 50 layouts of each standalone task and the first 25 standard plus 25 randomized layouts of each generalization task, one episode per layout, 2,100 episodes in all, aggregated by the official summary script. All runs used the released package through the official entry point with ft7 depth. Deposit coin, a standalone precision task, reached an 88.0% success rate and a score of 88.8 over its 50 episodes. [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.07080v1#page=25)

## Evidence

All quantitative policy results come from RoboDojo simulation, and the depth errors are offline measurements. The real-robot results are case demonstrations.

| Setting | Comparison | Result |
| --- | --- | --- |
| **Simulation · noise check.** Same code, layouts, order and GPU host | Repeated runs | Step-0 frames differ in 36–94% of pixels. Insertion program, 3 layouts × 4 repeats: batch means 10, 43, 100, 10. Coin program, 6 rounds: 60.0–88.6. [Fig. 11](https://arxiv.org/pdf/2612.07080v1#page=14) |
| **Simulation · all gates,** 12 rounds | Candidate vs start arm, interleaved | 147 sprouts: 31 grafted, 56 rejected, 35 no candidate, 13 no-loss checks, 8 not evaluated, 4 human exceptions. [Fig. 12](https://arxiv.org/pdf/2612.07080v1#page=15) |
| **Simulation · round-6 gate,** reserved layouts × 3 | 12 frozen candidates | 5 grafted. Insert key (b), 13/30 vs 7/30 (+6), rejected because one layout fell from 3/3 to 1/3. [Table 7](https://arxiv.org/pdf/2612.07080v1#page=24) |
| **Simulation · insert key,** rounds 11–12 | Development vs reserved layouts | +7 episodes on development layouts, then 20/45 vs 20/45 and 9/15 vs 10/15 on reserved layouts. Both rejected. [Table 3](https://arxiv.org/pdf/2612.07080v1#page=16) |
| **Simulation · RoboDojo,** 54 variants, public seed 2, 2,100 episodes | Official entries: hidden seed, 50 layouts per task, retrieved 2026-11-03 | BennuFork self-test **86.4 / 81.0%**. Best official entry, Q0-Preview, 74.2 / 68.9%. [Table 5](https://arxiv.org/pdf/2612.07080v1#page=20) |
| **Simulation · depth limit,** same program | ft7 on official images, ft7 on depth-renderer images, simulator depth | Key insertion 2/20, 5/20, 12/20. Conveyor picking by image 9/35 and 6/35 for the first two. [Section 5](https://arxiv.org/pdf/2612.07080v1#page=10) |
| **Real robot · ARX AC-one,** two X5 arms, head D435i, two wrist D405 | Frozen controllers from rebuilt simulators | Stack three bowls, insert one centrifuge tube, sort blocks and tubes into two trays. No trial count or success rate. [Section 7.4](https://arxiv.org/pdf/2612.07080v1#page=20) |

In the self-test the group scores were Generalization 75.9, Precision 91.2, Long-horizon 83.2, Memory 93.6 and Open 87.9, against 64.0, 65.3, 69.8, 93.7 and 78.2 for Q0-Preview. The table caption states that every other entry runs a large model at test time. Thirty-nine of the 54 variants score 80 or more, and sweep blocks is lowest at 20% (standard) and 8% (randomized). The authors note that seed 2 is not strictly held out and that per-task numbers carry about ±10 points of noise, so the group and overall averages are the meaningful quantities. [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.07080v1#page=24)

**Real robot.** For the physical rig, a task world is rebuilt from one hand-guided demonstration, or from the RoboDojo task and measured object sizes when no demonstration exists. Fitting calibration on the demonstration cut the head-camera residual from 15.1 to 1.8 mm, and the scorer is frozen before any practice run. The simulator enforces the real joint limits, a 0.35 rad/s speed limit, a fingertip safety box and the table floor, and a violation scores zero. A version is adopted only on held-out layouts perturbed by head pose 1°/8 mm, gripper opening ±5 mm, object size ±3% and table height ±4 mm. The frozen controller then starts in three stages: perception only, simulated arms driven by the live cameras, and the real arms with an operator at the power switch and a safety layer that stops commands outside the limits. Real failures changed the simulator rather than the robot-side code. A grasp offset of about 1 cm added depth-scale, per-object and arm-frame errors to the perturbations; colour thresholds that missed tube caps under real lighting were replaced by text-prompted segmentation; and 50–85 s planning pauses led to an inverse-kinematics solver about 12× faster that leaves every planning decision unchanged. The project page hosts real-robot clips, but the paper reports no trial counts or success rates. [Section 6](https://arxiv.org/pdf/2612.07080v1#page=11) · [p. 13](https://arxiv.org/pdf/2612.07080v1#page=13)

**Outside the paper: the official evaluation.** The [RoboDojo leaderboard site](https://robodojo-benchmark.com/LeaderBoard) (site data checked 2026-12-07) lists BennuFork\* from RoboScience, added to the agent track on 2026-12-01, at **80.09 / 73.38%** on the hidden seed, averaged over four groups without Open. The site marks with an asterisk entries "evaluated with documented differences from the latest Agent Track Rules". Its notes for this entry say that the instruction selects a task-specific program, which is passed to the worker as `task_name`, and that no provenance logs link development with privileged simulator state to the frozen release. On the same four-group basis, the authors' README reports the seed-2 self-test as 85.96 / 80.40%. The site lists deposit coin at 96.8 / 96%. None of these figures appear in paper v1.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

Sprout-and-Graft targets two ways that agent-written controllers stop improving: a session hardening a wrong diagnosis, and simulator noise that rewards a lucky run. The part that transfers to any code-editing loop is the acceptance rule: both arms interleaved in one time window, repeats on layouts the explorer never saw, a per-layout loss clause and a rule written before any result exists.

**Limitation (my reading).** The paper reports the gate's decisions but neither its false-graft rate nor its effect on the final score, since there is no A/A run of identical arms through Eq. 1 and no trunk-only or best-score line at matched compute, and the coding-agent model and its cost are not reported. "LLM-free" means no language-model call rather than no large network, because a step can run a fine-tuned DA3 Giant and two SAM models (about 27 GB of GPU memory), and on the site's hidden seed the four-group average was 5.87 points below the README self-test (80.09 vs 85.96). [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Section 8](https://arxiv.org/pdf/2612.07080v1#page=21)

**Proposed check.** Pass the start arm against an identical copy of itself through the round-6 reserved layouts and Eq. 1 to estimate how often the gate grafts a no-op, and set that rate beside the observed 31 grafts in 147 sprouts.

### Related Papers

- [How Robota-RSI revises instructions and tools using execution feedback](/paper/p/2612.13193/)
- [What changes when Thinker-RSI revises its own checks](/paper/p/2612.18668/)
- [Why XR-Harness rejected a correct plan revision](/paper/p/2612.26417/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Coding agent는 이미 RoboDojo에서 경쟁력 있는 controller를 작성하지만, 오래 실행되는 agent 하나는 처음 택한 접근을 조금씩 바꾸는 데 머물고 원인을 못 찾은 실패를 "contact physics" 같은 결론으로 덮어 버리기 쉽다. Simulator noise 때문에 agent가 스스로 판단한 개선도 믿기 어렵다. 같은 insertion program을 같은 layout 3개에서 반복하자 batch mean이 10, 43, 100, 10으로 나왔다.
- **기여.** Sprout-and-Graft는 compute를 개발 단계에 쓴다. Task마다 trunk coding-agent session이 controller를 맡고, 진척이 멈추면 그 frozen code에서 새 sprout session을 fork하며, round 전에 고정한 gate를 통과한 변경만 합친다. 이렇게 freeze한 결과물 BennuFork는 inference 때 LLM이나 VLM을 호출하지 않는다.
- **Novelty.** Sprout의 brief는 trunk의 결론을 다시 검증할 가설로 다루라고 지시한다. Gate는 start code와 candidate code를 interleave해 sprout가 본 적 없는 reserved layout마다 3번씩 실행하고, 성공 수 차이의 합이 3 이상이면서 2 이상 잃은 layout이 없을 때만 graft한다.
- **검증.** 12 round 동안 sprout 147개 중 31개가 graft됐다. RoboDojo 54개 variant의 공개 seed-2 layout(2,100 episode)에서 저자들의 self-test로 BennuFork는 score 86.4, success rate 81.0%를 기록했다. 논문 표에서 가장 높은 공식 entry인 Q0-Preview는 hidden seed에서 74.2 / 68.9%다.
- **한계.** 대표 수치는 비공식 self-test를 공식 hidden-seed 결과와 비교한 것이고, 막바지 채택 몇 건에는 seed-2 layout이 쓰였다. Protocol의 효과를 trunk만 계속 돌리거나 최고 점수로 고르는 방식과 분리한 실험은 없다. 양팔 real robot 결과는 task 3개를 끝까지 실행해 보인 사례이며 trial 수와 success rate가 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

이 시스템은 두 단계로 나뉜다. 개발 단계에서는 coding-agent session이 RoboDojo simulator에서 Python controller를 작성·수정하고, 미리 고정한 통계 gate가 어떤 수정을 남길지 정한다. Inference 단계에서는 frozen code와 local perception model 3개만 돈다. 아래에서는 trunk가 막혀 있던 precision task인 **deposit coin**을 개발부터 평가까지 따라간다. [Section 3](https://arxiv.org/pdf/2612.07080v1#page=6) · [Section 4](https://arxiv.org/pdf/2612.07080v1#page=8)

**Benchmark interface.** BennuFork는 XPolicyLab policy 표준을 따르며, 양팔 ARX X5 설정인 `env_cfg=arx_x5`와 end-effector(EE) action을 쓴다. Policy는 매 step language instruction, RGB image 3장(head camera와 wrist camera 2대), robot state(joint angle, EE pose, gripper command의 echo)를 받는다. 설정에는 depth image와 camera matrix가 없고, `task_name`, `seed`를 비롯한 benchmark 식별자는 모두 지운다. EE action의 형식, control rate, episode 시간 제한은 논문에 명시되지 않았다. Layout은 task 장면을 seed로 배치한 한 가지 경우이며 세 종류로 나눈다. *Development* layout은 개발과 디버깅에, *reserved* layout은 graft gate에만 쓰고 sprout에게 보여 주지 않으며, *held-out* layout은 최종 보고에만 쓴다. 개발에는 공개 seed 0과 seed 1의 layout을 썼다. [p. 6](https://arxiv.org/pdf/2612.07080v1#page=6) · [p. 13](https://arxiv.org/pdf/2612.07080v1#page=13)

| 구성요소 | 받는 것 | 내보내는 것 |
| --- | --- | --- |
| Trunk session, task당 하나 | Benchmark code, simulator, development layout | Frozen controller와 hand-off |
| Sprout session, 막힐 때 1–2개, 3–6시간 | Frozen code 사본과 brief | Switch를 모두 명시한 frozen candidate 하나 |
| Graft gate, coordinator가 실행 | Start arm과 candidate arm, reserved layout × 3 | Eq. 1에 따른 graft 또는 reject |
| Depth model ft7, 유일하게 학습하는 부분 | RGB 3 view와 camera pose | Simulator 형식의 metric depth |
| BennuFork, frozen code | 매 step의 공식 observation | EE action, LLM·VLM 호출 없음 |

1. **Trunk가 controller를 만든다.** Coding-agent session 하나가 coin task를 맡아 여섯 단계를 거친다. (1) Benchmark code의 success check와 부분 점수 규칙을 읽고, 아무것도 하지 않는 episode를 실행한다. (2) Simulator state를 읽어 task의 상한을 재는 *reference controller*를 작성한다. 이 controller는 제출하지 않는다. (3) State를 읽던 부분을 모두 공식 observation 기반 perception으로 바꾸고, runtime이 선언하지 않은 파일을 건드리는 batch를 막는 asset gate를 건다. (4) Simulator depth를 공유 depth model로 바꾼다. 제출할 수 있는 설정은 이것뿐이다. (5) 실패를 하나씩 고치되, 수정마다 새 default-off switch 뒤에 두고 현재 설정과의 paired A/B에서 이겨야 한다. (6) Checksum manifest와 depth weight hash로 code를 freeze하고, 결과·알려진 한계·reject된 switch를 담은 hand-off를 쓴다. 사람은 목표를 정하고, agent가 올린 결정을 승인하고, task line을 중단하는 일만 했으며 controller code는 쓰지 않았다. 사용한 coding-agent model은 논문에 명시되지 않았다. [Section 3.1](https://arxiv.org/pdf/2612.07080v1#page=6)
2. **진척이 멈춘다.** 같은 coin program이 같은 seed-1 layout에서 여섯 round 동안 60.0에서 88.6 사이를 오갔다. Trunk는 실패 88건 중 82건을 "place / sub-millimeter contact physics"로 분류해 고칠 수 없는 한계로 보고 있었다. Round 5에서는 한 sprout가 실제 threshold bug를 고쳤지만, 고친 버전이 paired round 4번에서 74.3 대 84.3을 받아, 미리 정한 규칙(점수를 잃지 않을 때만 병합)에 따라 병합되지 않았다. [p. 17](https://arxiv.org/pdf/2612.07080v1#page=17) · [Fig. 11](https://arxiv.org/pdf/2612.07080v1#page=14)
3. **Coordinator가 sprout를 fork한다.** 역시 agent session인 coordinator는 sprout가 시작하기 전에 task의 reserved layout, 반복 수(k = 3), 채택 규칙을 파일에 적는다. 그다음 frozen package를 새 디렉터리 1–2개에 복사하고 hash를 기록한 뒤, 디렉터리마다 새 agent session을 띄운다. Sprout *a*는 남은 실패 중 가장 큰 class를, sprout *b*는 다른 전략을 맡는다. 둘은 서로 조율하지 않고 reserved가 아닌 layout에서 3–6시간 탐색한다. Coordinator는 15분마다 cluster를 점검하면서 각 line이 주장한 통계를 다시 확인하고, 허용 범위를 바꾸는 결정만 사람에게 넘긴다. Brief는 "closed", "limit", "physics", "infeasible" 같은 말이 사실이 아니라고 적는다. 새 동작은 모두 각자의 default-off switch 뒤에 두어 start 설정이 byte 단위로 그대로 남게 하고, 두 arm의 switch를 모두 적어야 하며, "start를 이기는 것이 없다"도 결과로 인정한다. [Section 3.2](https://arxiv.org/pdf/2612.07080v1#page=7) · [Appendix C](https://arxiv.org/pdf/2612.07080v1#page=24)
4. **Sprout가 결론을 뒤집는다.** Round 6에서 sprout *a*는 trunk의 log와, simulator ground truth를 함께 기록한 새 episode 100개를 다시 읽었다. 첫 pinch가 빈손이거나 coin을 눕혀 버리는 일이 잦았는데, pinch 지점이 테두리를 따라 중심에서 3–9 mm 벗어나 있었기 때문이다. Pinch 지점을 중심으로 옮기자 첫 pinch에서 coin을 잡고 있는 비율이 27/40에서 29/31로 올랐다. Sprout는 candidate 하나를 freeze하면서 두 arm의 정확한 switch 문자열, host와 종료 step을 포함한 layout별 paired 결과, 수정 전후의 실패 class, 버린 시도와 그 이유를 함께 남겼다. [p. 17](https://arxiv.org/pdf/2612.07080v1#page=17)
5. **Gate가 판정한다.** Coordinator는 start arm c₀와 candidate c를 reserved layout에서 각각 3번 반복한다. 두 arm은 같은 시간대에 같은 batch 순서로 돌고, 어느 arm이 먼저 도는지 번갈아 바꾸며, batch당 layout은 최대 3개다. 채점은 script가 episode log에서 한다. Layout ℓ에서 반복 동안의 성공 수를 s_ℓ라 하면, Δ = Σ_ℓ [s_ℓ(c) − s_ℓ(c₀)] ≥ 3 **이고** min_ℓ [s_ℓ(c) − s_ℓ(c₀)] > −2일 때 graft한다(Eq. 1). Coin sprout *a*는 22/24 대 15/24로 Δ = +7, worst layout 0이어서 graft됐다. Sprout *b*(19/24 대 15/24, +4, worst layout 0)도 통과했다. 분모 24는 reserved layout이 8개였음을 뜻한다. Graft된 candidate는 held-out layout에서 Δ ≥ 2로 한 번 더 확인하지만, task별 확인 결과는 보고되지 않았다. 초기 round는 미리 정한 다른 규칙(layout별 평균의 Wilcoxon signed-rank test, paired episode의 exact McNemar test)을, round 12는 sign test를 썼다. [Section 3.3](https://arxiv.org/pdf/2612.07080v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.07080v1#page=24)
6. **Graft, 예외, freeze.** Graft된 switch는 자기 paired test에서 이긴 값으로 고정한다. Reject된 sprout의 code는 버리고, 발견 내용은 이후 brief에 반영한다. Round 11에서는 coin sprout 두 개가 pinch 직전에 다시 보는 단계를 넣어 42/45 대 37/45로 이겼지만, layout L41이 3/3에서 0/3으로 떨어져 layout별 조건을 통과하지 못했다. 이 변경은 기록된 사람의 예외 4건 중 하나로 병합됐다. Round 6의 coin candidate 두 개를 어떻게 합쳤는지는 논문에 나오지 않는다. [Table 3](https://arxiv.org/pdf/2612.07080v1#page=16)

{% assign perception = page.figures[1] %}
{% include paper-figure.html figure=perception lang="ko" %}

**Inference 때 frozen code가 하는 일.** 배포된 coin controller는 고정된 interpreter로 자기 process에서 도는 평범한 Python code다. [Section 4](https://arxiv.org/pdf/2612.07080v1#page=8)

1. **Routing.** 첫 observation에서 75줄짜리 rule-based router가 정규화한 instruction을 등록된 capability 43개의 instruction pattern과 대조하고, 고른 program을 reset까지 유지한다. Push T만 깨끗한 장면과 randomized 장면을 구분하려고 head view에 고정된 image test(plain table pixel의 비율과 edge density)를 더한다.
2. **장면 측정.** Camera intrinsic과 extrinsic은 robot description의 공개 상수와 현재 EE pose로 다시 계산하며, simulator의 matrix와 5 × 10⁻⁷ 이내로 일치한다. Depth model은 RGB image 3장과 이 camera pose를 받아 simulator depth 형식의 metric depth를 내놓고, GPU 하나에서 bf16으로 3-view frame당 170–190 ms가 걸린다. Metric scale은 예측한 camera 중심을 이미 아는 camera 위치 3개에 Sim(3)으로 맞춰 얻는다. 필요할 때 SAM 2.1과 text prompt를 받는 SAM 3이 물체를 segmentation한다. 3-D 위치는 depth back-projection으로 구하고, 두 camera가 함께 보는 물체는 triangulation으로 교차 확인한다. Policy 쪽 최대 GPU memory는 약 27 GB다.
3. **실행.** Program들은 하나의 구조로 수렴했다. Image에서 잰 물체 중심의 task state가 있고(table 평면처럼 변하지 않는 값은 고정, 변할 수 있는 값은 다시 측정), 그 state에서 target을 얻는 approach, align, act, retreat 단계가 있다. 단계마다 횟수를 제한한 retry와 함께 확인을 하고(grasp가 물체를 잡았는가, 물체가 움직였는가, 팔 자체가 화면에 들어왔는가), 확인이 계속 실패하면 정해진 fallback으로 간다. 개발 중 추가한 동작은 이름 붙은 switch로 남는다. Coin program의 구체적 단계, control rate, 단계마다 observation을 다시 읽는 시점은 논문에 명시되지 않았다. 저장소 README는 episode당 실제 실행 시간을 3–17분으로 적는다.
4. **Model 호출 없음.** API credential을 일부러 설정한 smoke test에서 API 호출과 외부 연결은 모두 0회였다. 그래도 step마다 fine-tuning한 depth network와 SAM model 2개 같은 neural perception은 돌 수 있다.

**Depth model 학습.** 학습하는 구성요소는 이것 하나다. Depth Anything 3 Nested-Giant의 multi-view branch를 simulator depth를 정답으로 삼아 simulated RGB-D frame으로 fine-tuning했고, 버전은 ft2부터 ft7까지 여섯 개다. 54개 variant 전체의 탐색 frame 외에도 task line마다 자기 실패 장면의 frame을 모아 넣었다. Coin slot, 열쇠 구멍, socket의 근접 장면 같은 것이다. ft7은 644 × 476 해상도의 item 120,713개를 region별 가중치(오목한 안쪽 × 2, 바닥 테두리 × 1.5, edge × 2.5)로 학습하며, seed-0 layout과 seed-1의 layout 0–7만 쓴다. 새 버전은 해당 task에서 paired object error 차이가 90% 신뢰도로 나빠지지 않을 때만 이전 버전을 대체한다. Loss 함수의 형태와 학습 schedule은 논문에 나오지 않는다. Head frame 750장에서 zero-shot DA3 Nested-Giant의 raw median error는 67.6 mm였고, 공개된 ft7은 처음 보는 seed-1 layout의 head camera에서 1.42 mm다. [Section 5](https://arxiv.org/pdf/2612.07080v1#page=10)

**채점 방법.** RoboDojo는 task마다 success check와 progress score로 점수를 매기고, capability group 5개 안에서 task를 평균한 뒤(randomized variant는 base task와 합친다) group을 다시 평균한다. 공식 결과는 task당 50개 layout을 쓰는 hidden seed로 낸다. Seed 0과 1은 개발에 썼기 때문에 저자들은 공식 protocol로 공개 seed-2 layout에서 self-test를 했다. Standalone task는 처음 50개 layout, generalization task는 standard와 randomized 각각 처음 25개 layout을 쓰고, layout마다 episode 1회씩 모두 2,100 episode를 공식 summary script로 집계했다. 모든 실행은 공개 package를 공식 entry point로 ft7 depth와 함께 돌렸다. Standalone precision task인 deposit coin은 50 episode에서 success rate 88.0%, score 88.8을 기록했다. [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.07080v1#page=25)

## 검증 결과

Policy의 정량 결과는 모두 RoboDojo simulation에서 나왔고, depth 오차는 offline 측정값이다. Real robot 결과는 사례 시연이다.

| 환경 | 비교 조건 | 결과 |
| --- | --- | --- |
| **Simulation · noise 측정.** Code, layout, 순서, GPU host가 모두 같음 | 반복 실행 | Step 0 frame의 pixel 36–94%가 다르다. Insertion program, layout 3개 × 4회: batch mean 10, 43, 100, 10. Coin program, 6 round: 60.0–88.6. [Fig. 11](https://arxiv.org/pdf/2612.07080v1#page=14) |
| **Simulation · 전체 gate,** 12 round | Candidate 대 start arm, interleaved | Sprout 147개: graft 31, reject 56, candidate 없음 35, no-loss check 13, 미평가 8, 사람의 예외 4. [Fig. 12](https://arxiv.org/pdf/2612.07080v1#page=15) |
| **Simulation · round-6 gate,** reserved layout × 3 | Frozen candidate 12개 | 5개 graft. Insert key (b)는 13/30 대 7/30(+6)이었지만 layout 하나가 3/3에서 1/3으로 떨어져 reject. [Table 7](https://arxiv.org/pdf/2612.07080v1#page=24) |
| **Simulation · insert key,** round 11–12 | Development 대 reserved layout | Development layout에서 +7 episode였지만 reserved layout에서는 20/45 대 20/45, 이어서 9/15 대 10/15. 둘 다 reject. [Table 3](https://arxiv.org/pdf/2612.07080v1#page=16) |
| **Simulation · RoboDojo,** 54개 variant, 공개 seed 2, 2,100 episode | 공식 entry: hidden seed, task당 50 layout, 2026-11-03 조회 | BennuFork self-test **86.4 / 81.0%**. 최고 공식 entry Q0-Preview 74.2 / 68.9%. [Table 5](https://arxiv.org/pdf/2612.07080v1#page=20) |
| **Simulation · depth 한계,** 같은 program | 공식 image의 ft7, depth renderer image의 ft7, simulator depth | Key insertion 2/20, 5/20, 12/20. Image로 conveyor에서 집기는 앞의 두 조건에서 9/35, 6/35. [Section 5](https://arxiv.org/pdf/2612.07080v1#page=10) |
| **Real robot · ARX AC-one,** X5 팔 2개, head D435i, wrist D405 2대 | 재구성한 simulator에서 만든 frozen controller | 그릇 3개 쌓기, centrifuge tube 1개 꽂기, block과 tube를 tray 2개로 분류하기를 끝까지 실행. Trial 수와 success rate 없음. [Section 7.4](https://arxiv.org/pdf/2612.07080v1#page=20) |

Self-test의 group score는 Generalization 75.9, Precision 91.2, Long-horizon 83.2, Memory 93.6, Open 87.9이고, Q0-Preview는 64.0, 65.3, 69.8, 93.7, 78.2다. 표 caption에 따르면 다른 entry는 모두 test 때 큰 model을 돌린다. 54개 variant 중 39개가 score 80 이상이고, 가장 낮은 sweep blocks는 standard 20%, randomized 8%다. 저자들은 seed 2가 엄밀한 held-out이 아니고 task별 수치에 약 ±10점의 noise가 있으므로, group 평균과 전체 평균을 봐야 한다고 적는다. [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Appendix D](https://arxiv.org/pdf/2612.07080v1#page=24)

**Real robot.** 실제 rig에서는 hand-guided demonstration 1개로 task world를 재구성하고, 시연이 없으면 RoboDojo task와 실제 물체의 잰 크기로 만든다. 시연에 맞춰 calibration을 하자 head camera residual이 15.1 mm에서 1.8 mm로 줄었고, scorer는 연습 실행 전에 고정한다. Simulator는 실제 joint limit, 0.35 rad/s 속도 제한, 손끝 safety box, table 바닥을 강제하며, 위반하면 0점이다. 버전 채택은 head pose 1°/8 mm, gripper 개방 폭 ±5 mm, 물체 크기 ±3%, table 높이 ±4 mm의 perturbation을 준 held-out layout에서만 한다. 이후 frozen controller는 세 단계로 켠다. Perception만 돌리고, 다음에 live camera로 simulated arm을 움직이고, 마지막으로 operator가 전원 스위치 옆에 있는 상태에서 real arm을 움직인다. 공통 safety layer가 한계를 벗어난 명령을 막는다. Real robot의 실패는 robot 쪽 code가 아니라 simulator를 바꿨다. 약 1 cm의 grasp offset 때문에 perturbation에 depth scale 오차, 물체별 오차, arm frame 오차가 추가됐고, 실제 조명에서 tube 뚜껑을 못 찾던 color threshold는 text-prompted segmentation으로 바뀌었으며, planning 중 50–85초씩 멈추던 문제는 planning 결정을 하나도 바꾸지 않으면서 약 12배 빠른 inverse kinematics solver로 해결했다. Project page에 real robot 영상이 있지만 논문은 trial 수와 success rate를 보고하지 않는다. [Section 6](https://arxiv.org/pdf/2612.07080v1#page=11) · [p. 13](https://arxiv.org/pdf/2612.07080v1#page=13)

**논문 밖의 공식 평가.** [RoboDojo leaderboard site](https://robodojo-benchmark.com/LeaderBoard)(site data 2026-12-07 확인)에는 RoboScience의 BennuFork\*가 2026-12-01 agent track에 추가돼 있고, hidden seed에서 Open을 뺀 group 4개 평균은 **80.09 / 73.38%**다. 별표는 "최신 Agent Track 규칙과 문서화된 차이가 있는 상태로 평가된" entry라는 뜻이다. 이 entry에 붙은 site의 설명은 instruction이 task 전용 program을 고르고 그 결과가 worker에 `task_name`으로 전달된다는 점, 그리고 privileged simulator state를 쓴 개발 과정과 frozen release를 잇는 provenance log가 없다는 점을 적는다. 같은 group 4개 기준으로 저자들의 README는 seed-2 self-test를 85.96 / 80.40%로 보고한다. Site는 deposit coin을 96.8 / 96%로 표시한다. 이 수치들은 논문 v1에는 없다.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

Sprout-and-Graft는 agent가 작성한 controller의 개선이 멈추는 두 경우, 즉 session 하나가 틀린 진단을 굳히는 경우와 simulator noise가 운 좋은 실행에 점수를 주는 경우를 겨냥한다. 어떤 code 수정 loop에도 가져갈 수 있는 부분은 두 arm을 같은 시간대에 interleave하고, 탐색한 agent가 본 적 없는 layout에서 반복하며, layout별 손실 조건과 결과 이전에 적은 규칙을 두는 채택 규칙이다.

**한계(필자의 판단).** 논문은 gate의 판정 내역만 보여 줄 뿐 잘못된 graft의 비율과 최종 점수에 대한 효과는 보여 주지 않는다. 같은 arm 두 개를 Eq. 1에 넣는 A/A 실행도, 같은 compute로 trunk만 돌리거나 최고 점수로 고른 line도 없고, coding-agent model과 비용도 보고되지 않았다. "LLM-free"는 language model을 호출하지 않는다는 뜻일 뿐 step마다 fine-tuning한 DA3 Giant와 SAM model 2개(GPU memory 약 27 GB)가 돌 수 있으며, site의 hidden seed에서 group 4개 평균은 README self-test보다 5.87점 낮았다(80.09 대 85.96). [Section 7.1](https://arxiv.org/pdf/2612.07080v1#page=13) · [Section 8](https://arxiv.org/pdf/2612.07080v1#page=21)

**확인 제안.** Start arm과 그 동일한 사본을 round 6의 reserved layout과 Eq. 1에 통과시키면, gate가 아무 변화 없는 candidate를 graft하는 비율을 추정할 수 있다. 이 비율을 실제 관측한 graft 비율(sprout 147개 중 31개)과 나란히 놓고 보면 된다.

### 관련 논문

- [Robota-RSI가 실행 결과를 바탕으로 지시와 도구를 수정하는 과정](/paper/p/2612.13193/)
- [Thinker-RSI가 스스로 검증 방식을 바꿀 때의 효과](/paper/p/2612.18668/)
- [XR-Harness가 올바른 계획 수정을 거부한 이유](/paper/p/2612.26417/)
