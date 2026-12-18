---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Recursive Self-Improvement in Embodied Agents: What the Robot Experiments Show'
description: "Can robots improve how they learn? A survey of 48 studies finds little direct evidence that robots can improve the process that designs their next learning experiment."
paper_id: arxiv:2612.06775
permalink: /paper/p/2612.06775/
comment_id: paper-2612.06775
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Zhaoqing He
  - Hang Li
  - Xian Pu
  - Li Wang
affiliations:
  - China Academy of Information and Communications Technology
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06775v1
aliases: [RSI, Embodied RSI survey]
resource_links: []
summary: This survey of 48 works separates a robot getting better at a task from an improvement in the procedure that runs its next learning
  experiment, and it reports no experiments of its own. The one direct procedure-level test it cites is a simulated study in which three
  of three revised runs and one of three original runs produced an improved harness, a gap that three runs per arm could not resolve.
summary_ko: 연구 48편을 검토해 robot이 task를 더 잘하게 되는 것과 다음 학습 실험을 수행하는 절차가 나아지는 것을 구분한 survey이며, 저자들이 직접 수행한 실험은 없다. 절차를 직접 비교한 인용 사례는 simulation 연구 하나로,
  수정한 절차는 run 3회 중 3회, 원래 절차는 3회 중 1회에서 개선된 harness를 냈지만 조건당 3회로는 차이가 확정되지 않았다.
paper_format: synthesis
paper_tags: [domain.robotics, topic.robot-learning, topic.embodied-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.survey,
  artifact.evaluation-protocol]
featured_tags: [contribution.survey, topic.embodied-ai, agent.skill-library, artifact.evaluation-protocol]
conditions:
  - label: "Narrative review · 48 works from 2006–2026 · mechanisms compared in Table I · no experiments by the survey authors"
    source: "§II-A–B, Table I"
    tags: [agent.skill-library, agent.code-generation, agent.episodic-memory]
  - label: "Proposed paired design · two procedures from matched starts under the same budget · not run"
    source: "§VII-B, Eq. 4, Fig. 1"
    tags: [artifact.evaluation-protocol]
figures:
  - image: /paper/p/2612.06775/images/rsi-embodied-survey-procedure-comparison.png
    alt:
      en: Diagram of a retained learning procedure, its revision after a learning trial, and a comparison of the two versions
      ko: 유지한 학습 절차, learning trial 뒤에 수정한 절차, 두 버전의 비교를 나타낸 도식
    caption:
      en: Follow the solid arrows from the retained procedure through one learning trial and its rollout evidence to the revised procedure.
        The dashed arrow carries the original procedure into the bottom box as the control, where both versions teach a fresh learner from
        matched starts under the same budget.
      ko: 실선 화살표는 유지한 절차에서 learning trial과 rollout evidence를 거쳐 수정한 절차로 이어진다. 점선 화살표는 원래 절차를 control로 아래 상자에 보내며, 거기서 두 버전이 같은 출발점과 같은 budget으로
        새 learner를 가르친 결과를 비교한다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.06775v1#page=2
---

## At a Glance

- **Problem.** After a failed grasp a robot can change its next attempt, store a reusable skill, or change how it diagnoses failures. All three raise task success, so a success curve cannot show whether the procedure that teaches the robot got better.
- **Contribution.** A narrative review of 48 works from 2006–2026 traces each reported gain to the artifact that changed, the environment that supplied feedback and the comparison used to evaluate it. The authors ran no experiments of their own.
- **Novelty.** The review separates what an agent carries (policy, skills, memory, hardware) from the procedure that picks trials, reads feedback and decides what to keep. A claim that the procedure improved needs a comparison of what two versions teach a fresh learner from the same start and budget.
- **Evidence.** All numbers come from the cited papers. In the one direct test, a simulated-arm study by Yang and Xu, an improved harness emerged in three of three runs under the revised procedure and in one of three under the original. Three runs per arm could not resolve the difference.
- **Limitation.** The authors describe the synthesis as selective and weighted toward manipulation and English-language preprints. Their paired design is a proposal that has not been run.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Organizing Argument

**The distinction.** The survey opens with a failed grasp. The next attempt might succeed if the wrist approaches from a different angle. A reusable skill might record how to choose that angle from a camera view. Or the learning system might change its diagnosis so that, after the next failed grasp, it tests for visual occlusion before requesting another demonstration. Only the third changes how a later learning problem is investigated, and the new procedure could still cost more trials than it saves. [Introduction](https://arxiv.org/pdf/2612.06775v1#page=1)

The authors write x<sub>g</sub> for what a deployed agent carries at generation g: its policy, callable skills, memory and, where relevant, its physical configuration. u<sub>g</sub> is the procedure that chooses trials, interprets feedback and decides what to retain. Recursive self-improvement (RSI) is their term for changes that feed back into a subsequent improvement process. With an interaction budget B, one generation has three steps. [Eqs. 1–3](https://arxiv.org/pdf/2612.06775v1#page=2)

| Step | Input | Output |
| --- | --- | --- |
| Collect | Agent x<sub>g</sub>, procedure u<sub>g</sub>, environment E<sub>g</sub>, budget B | Experience D<sub>g</sub> |
| Learn | x<sub>g</sub> and D<sub>g</sub>, under procedure u<sub>g</sub> | Next agent x<sub>g+1</sub> |
| Revise | u<sub>g</sub>, D<sub>g</sub> and x<sub>g+1</sub> | Candidate procedure u<sub>g+1</sub> |

The Revise step describes only a candidate change. Three observations give it empirical content. A trace links the revision to experience, the revised procedure is used in a later learning run, and a comparison estimates what that run gains from inheriting it. Repeating Learn many times can teach a difficult skill, and producing a new trainer shows that revision was possible. Neither measures whether the revised trainer is better at teaching. Fig. 1 shows where that comparison enters: u<sub>g</sub> and u<sub>g+1</sub> each teach a fresh learner from matched starts, on fresh tasks, under the same budget.

The distinction is functional. A written reminder to approach a handle from above is a policy instruction when it is read during execution. If only the program that designs practice tasks reads it, it changes which experience the next policy receives. The authors recommend running the same file separately in each role instead of classifying it by its extension or by whether it contains natural language. Weights can likewise store a skill, an improved optimizer, or both. [§II-B](https://arxiv.org/pdf/2612.06775v1#page=2)

**How the review was built.** The paper is a literature review, so its input is published work and its output is a classification. [§II-A](https://arxiv.org/pdf/2612.06775v1#page=1) · [§II-B](https://arxiv.org/pdf/2612.06775v1#page=2)

| Stage | What the survey did |
| --- | --- |
| Input | English-language work available by December 4, 2026. Three OpenAlex queries run through ResearchClaw, a tool the paper does not describe (*recursive self-improvement embodied agents*, *agentic robot policy self-improvement*, *autonomous robot learning real world*). The first 18 returned records per query, plus searches of arXiv, project pages and proceedings by system name and topic term. |
| Selection | Empirical work in which an action changed an environment and its outcome informed a retained artifact or a subsequent experiment. 48 works spanning 2006–2026. Screening counts and exclusion reasons are not specified in the paper. |
| Processing | For each reported gain, identify the artifact that changed, the environment that supplied feedback and the comparison used to evaluate it. For central cases the authors checked the original experiment descriptions. |
| Output | Table I with nine representative systems, Table II with six within-study contrasts, and a proposed paired design (Eq. 4). |
| Evaluation | None of its own. The paper contains no experiment, re-analysis or meta-analysis. |

Table I spans weights and self-generated data (RoboCat), reward code and randomization settings (DrEureka), validated repairs in a skill library (ASPIRE), edits to a policy, its training code and infrastructure (ENPIRE), manipulator or sensor design (HardwareRSI), and text that guides the next round of controller revisions (Yang and Xu). [Table I](https://arxiv.org/pdf/2612.06775v1#page=4)

**The frame applied to two cited studies.** The table reads one study on each side of the distinction. Every entry is what the survey relays about that study. For both, the robot model, sensors, simulator, control rate and action interface are not specified in the survey. [EmbodiRSI](https://arxiv.org/pdf/2612.06775v1#page=3) · [Yang and Xu](https://arxiv.org/pdf/2612.06775v1#page=6)

| Frame question | EmbodiRSI: the agent changes | Yang and Xu: the procedure changes |
| --- | --- | --- |
| Input | Errors of a policy, observed in a simulation reconstructed from the target setting | Feedback from a simulated arm. The arm and its base model are held fixed. |
| What is retained | Failure-directed data and an adapted policy | A textual harness, and the text that instructs the proposer rewriting it |
| What sets the next experiment | Corrective or targeted demonstrations directed at the observed errors | The proposer. Its instruction text was itself revised, and one revised method was promoted after the authors added a constraint keeping that text independent of robot-specific details. |
| Feedback environment | Target-specific simulation and physical refinement | Simulated arm, reserved task families, fresh learning runs |
| Comparison and metric | Simulation: scene-balanced success before and after two updates, 14 subtasks in three tabletop settings. Real robot: 400 adaptive simulated plus 10 real refinement trajectories per subtask, against 200 real demonstrations per subtask. | Harness level: additional held-out episodes solved, out of 99. Procedure level: whether a fresh learning run yields an improved harness, three runs per arm. |
| Result | 50.4% → 83.5% in simulation. 83.1% against 75.0% on the real robot. Evaluation trials per subtask are not specified in the survey. | Accepted harnesses solved 18–42 additional episodes out of 99. An improved harness emerged in 3 of 3 revised runs and 1 of 3 original runs. |
| What it establishes, per the survey | Data efficiency in a real-to-sim-to-real pipeline, conditional on constructing the simulator. It does not measure whether the data-selection rule improved with each generation. | A direct comparison of two improvement procedures. Run-level uncertainty limits the claim. |

## Evidence and Open Questions

The survey reports no measurements of its own. Each number below was reported by the cited study and is relayed through the survey, and the last column is the survey authors' reading. The survey names benchmark suites such as RoboCasa365 and RoboTwin without the simulator engine or robot model, and it does not list sensors or per-condition trial protocols. Simulated and real-robot results are in separate tables.

**Simulation and benchmark contrasts.** [Table II](https://arxiv.org/pdf/2612.06775v1#page=7)

| Cited study and setting | Comparison or unit | Reported result | What limits the inference |
| --- | --- | --- | --- |
| EmbodiRSI · three simulated tabletop settings | Two policy updates across 14 subtasks | Scene-balanced success 50.4% → 83.5% | Target-specific simulation enables repeated diagnosis. Hardware transfer is a separate comparison. |
| AdaRSI · RoboCasa365 Composite-Unseen | Selective against all-substep adaptation | 34% of the GPU time and 36% of the demonstrations, with higher success | It measures the allocation of adaptation effort under one suite and comparator. |
| Bai et al., frozen skills · held-out RoboTwin layouts | Inherited candidate against fresh rewrite | Inheritance won 8 of 8 controlled campaigns. 5 of 7 delivered skills qualified on the first draft. | A comparison with inheritance alone attributed less of the gain to development feedback. |
| J. Wang, household skill discovery · simulation | Accumulation over 123 rounds | 57 library changes were accepted. The refrigerator task succeeded in 0 of 486 completed rollouts. | Local test passes and end-to-end success measured different properties. |
| HardwareRSI · 36 simulated manipulation tasks | Original against redesigned hardware, up to 30 attempts per task | 3 tasks solved with the original hardware and 30 after redesign | The separate physical box-lift case is one intervention. |
| Yang and Xu · simulated arm | Fresh learning runs under original and revised proposer text | Improved harness in 1 of 3 original runs and 3 of 3 revised runs | Episode-level gains coexist with run-level uncertainty and a failed safety criterion. |

**Real-robot results cited in the text.** [p. 3](https://arxiv.org/pdf/2612.06775v1#page=3) · [p. 5](https://arxiv.org/pdf/2612.06775v1#page=5)

| Cited study and setting | Comparison or unit | Reported result | Survey authors' reading |
| --- | --- | --- | --- |
| EmbodiRSI · real robot, reconstructed tabletop settings | 400 adaptive simulated plus 10 real refinement trajectories per subtask, against 200 real demonstrations per subtask | 83.1% against 75.0% | A comparison of data-acquisition regimes with different costs. Evidence of transfer to the reconstructed settings. |
| EndoRSI · physical insertion experiments, a human authorizes every execution | Generation one against generation four | 2 of 21 → 17 of 21 successful attempts | Laboratory evidence about policy development. It does not isolate a gain in the agent's own method for designing experiments. |
| RoboBuilder · physical course | Initial designs that passed simulation under public part parameters | 0 of 15 crossed the course. The team built 135 physical robots across the broader study. | Videos of real failures let agents revise designs and sometimes correct the simulator. Future experiments inherit a simulator correction. |
| ENPIRE · real-robot station, dexterous tabletop tasks | Loop: the station restores the scene, dispatches a rollout and returns the outcome to a coding agent, which edits the policy or the program that trains it | No success number is relayed. The authors measure utilization of robots and of model tokens. | People still specify the task, make reset possible and decide which physical signal counts as completion. |

**The one direct test, step by step.** The study by Yang and Xu is the only case in the survey that compares two versions of an improvement procedure. A harness here is the code or instructions that determine which tools an agent can call, which records it sees, how progress is checked and what is preserved for later sessions. [§VII-A](https://arxiv.org/pdf/2612.06775v1#page=6)

1. **Fixed parts.** A simulated arm and its base model stay the same throughout.
2. **Inner loop.** A proposer rewrites the textual harness. Accepted harnesses solved 18–42 additional episodes out of 99 on held-out evaluations. The acceptance rule is not specified in the survey.
3. **Source of the gain.** Much of the advantage came from grouping tool calls within a fixed model-request budget. Changing the executor, which the survey does not define further, reversed the gain in one comparison. The survey reads this as the harness having learned how one model should spend a scarce resource on this robot.
4. **Outer change.** The text instructing the proposer was changed. After the authors added a constraint to keep that text independent of robot-specific details, one revised method was promoted.
5. **Test of the procedure.** In a fresh comparison each version of the proposer text was given three runs. All three runs of the revised method and one of three runs of the original method yielded an improved harness. Pooling held-out episodes produced a positive difference, whose size the survey does not report. Two unsafe held-out episodes under the revised method failed the authors' prespecified safety criterion.
6. **Reading.** Three search runs per arm could not resolve the run-level advantage. Scoring another hundred episodes from one retained controller tightens that controller's success estimate. It does not give the search procedure another independent opportunity to discover that controller.

**The proposed paired design.** Let A(u, x<sub>0</sub>; T, B) be the learner produced by running procedure u from start x<sub>0</sub> on development task T under budget B, and let Y<sub>H</sub>(u) be its score on test conditions H that were concealed during revision. The estimand is Δ(B) = E[Y<sub>H</sub>(u<sub>1</sub>) − Y<sub>H</sub>(u<sub>0</sub>)], with the expectation taken over task draws, starts and independent learning runs. The authors propose reporting Δ(B) at several budgets alongside the cost of discovering u<sub>1</sub>. [§VII-B, Eq. 4](https://arxiv.org/pdf/2612.06775v1#page=6)

| Element | Proposal |
| --- | --- |
| Illustrative case | Develop two procedures on drawer-opening tasks and freeze both. Give each the same starting policy and the same number of fresh trials to learn a new family of closures. Test the resulting policy on untouched scenes and score full opening, object disturbance and interventions separately. Counterbalance trial order across stations to separate an algorithm effect from wear or calibration drift, and record rejected hypotheses. |
| Control 1 | Fresh retries at the same total budget, to measure the benefit of accumulating state. |
| Control 2 | The same inherited policy or library with the revision mechanism frozen, to test how much was reusable before the latest feedback. |
| Control 3 | Identical logged trajectories for both procedures, so that any difference concerns interpretation or training. A second, interactive comparison restores trial choice and tests acquisition. |
| Budget | A vector when resources cannot be exchanged honestly: robot-hours, simulator steps, model calls, GPU-hours, human interventions and fabrication time. |
| Measures | Retained task success after a context reset, learning progress on a fresh task, and backward transfer on earlier tasks. The distribution over independent learning runs and task families. Rare failures with their exposure denominator. |
| Status | The authors call the design "an illustration, not an empirical result." The number of runs, statistical power and robot time are not specified in the paper. |

**Open questions.** [§VIII](https://arxiv.org/pdf/2612.06775v1#page=6) · [§VIII-B, C and §IX](https://arxiv.org/pdf/2612.06775v1#page=7)

- **Which part of a repair transfers?** Skill libraries mix perceptual facts, action routines and advice about diagnosis. A new camera viewpoint tests the perceptual assumption, a different gripper tests the action routine, and a fresh task with the same base policy tests the diagnostic procedure.
- **Can a robot improve its evaluator without moving the target?** A fixed verifier keeps progress interpretable and can hide failures its sensors cannot see. The authors suggest keeping a fixed, independently labeled audit set and rescoring it under successive verifiers.
- **What would count as sustained physical RSI?** Several successive procedure versions, each tested on fresh learning problems with failed versions recorded, on independently reset physical stations, with human edits to the apparatus distinguished from changes proposed by the agent.

The authors conclude that, in the literature they reviewed, transfer of skills and improved use of data are better established than sustained improvement of the physical learning procedure across generations.

## Further Analysis

A rising success curve does not say whether a robot's artifacts or its learning procedure improved, and the design a reader can reuse is to count independent learning runs as the unit of comparison and to add a same-budget fresh-retry arm and a frozen-revision arm to any study of accumulated memory or skills. The authors state that the synthesis is selective, that it estimates neither the prevalence of RSI nor an average effect, and that the paired design is an illustration. [§II-A](https://arxiv.org/pdf/2612.06775v1#page=2) · [§VII-B](https://arxiv.org/pdf/2612.06775v1#page=6) Our reading adds that the query-based search examined the first 18 records of three queries, and that the paper gives no size for the supplementary searches, no screening counts and no rule for choosing the rows of Tables I and II. By our count 29 of the 48 references are dated 2026, 25 of them arXiv preprints, so each relayed number should be checked in its original paper before reuse. [References](https://arxiv.org/pdf/2612.06775v1#page=7)

**Proposed check.** The paper does not say how many independent learning runs a procedure-level claim needs. For the cited split of 3 of 3 against 1 of 3, a one-sided Fisher exact test gives p = 0.2 (our calculation, not the paper's). A run-level power calculation for Δ(B), or a rerun of that comparison with more runs per arm, would set the scale of the paired design.

### Related Papers

- [How RoboRSIBench tests whether practice transfers to a new task](/paper/p/2612.25122/)
- [What carries over between workdays in Robot Daily Exam](/paper/p/2612.15352/)
- [What changes when Thinker-RSI revises its own checks](/paper/p/2612.18668/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Grasp가 실패한 뒤 robot은 다음 시도를 바꿀 수도, 재사용할 skill을 저장할 수도, 실패를 진단하는 절차를 바꿀 수도 있다. 셋 다 task success를 올리므로 success curve만으로는 robot을 가르치는 절차가 나아졌는지 알 수 없다.
- **기여.** 2006–2026년의 연구 48편을 narrative review로 검토해, 보고된 개선마다 바뀐 artifact, feedback을 준 환경, 평가에 쓴 비교를 추적했다. 저자들이 직접 수행한 실험은 없다.
- **핵심 설계.** Agent가 지닌 것(policy, skill, memory, hardware)과 trial을 고르고 feedback을 해석하고 무엇을 남길지 정하는 절차를 나눈다. 절차가 나아졌다고 주장하려면 두 버전이 같은 출발점과 같은 budget에서 새 learner에게 무엇을 가르치는지 비교해야 한다.
- **검증.** 수치는 모두 인용한 논문의 것이다. 절차를 직접 비교한 사례는 Yang and Xu의 simulated arm 연구 하나다. 수정한 절차는 run 3회 중 3회, 원래 절차는 3회 중 1회에서 개선된 harness를 냈고, 조건당 run 3회로는 이 차이를 확정하지 못했다.
- **한계.** 저자들은 이 review가 선택적이며 manipulation과 영어 preprint에 치우쳐 있다고 밝힌다. 제안한 paired design은 실행되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 핵심 구분

**무엇을 구분하는가.** Survey는 실패한 grasp 하나에서 출발한다. Wrist의 접근 각도를 바꾸면 다음 시도는 성공할 수 있다. 재사용할 skill에 camera view에서 그 각도를 고르는 방법을 기록할 수도 있다. 또는 learning system이 진단 절차를 바꿔, 다음에 grasp가 실패하면 demonstration을 더 요청하기 전에 visual occlusion부터 검사하게 할 수도 있다. 이후의 학습 문제를 조사하는 방식을 바꾸는 것은 세 번째뿐이며, 새 절차가 아끼는 trial보다 더 많은 trial을 쓸 수도 있다. [Introduction](https://arxiv.org/pdf/2612.06775v1#page=1)

저자들은 세대 g에서 배포된 agent가 지닌 것을 x<sub>g</sub>로 쓴다. Policy, 호출할 수 있는 skill, memory, 그리고 해당하는 경우 physical configuration이 여기에 들어간다. u<sub>g</sub>는 trial을 고르고 feedback을 해석하고 무엇을 남길지 정하는 절차다. Recursive self-improvement(RSI)는 변화가 다음 개선 과정으로 되돌아가 반영되는 경우를 가리킨다. Interaction budget이 B일 때 한 세대는 세 단계로 이루어진다. [Eqs. 1–3](https://arxiv.org/pdf/2612.06775v1#page=2)

| 단계 | Input | Output |
| --- | --- | --- |
| Collect | Agent x<sub>g</sub>, 절차 u<sub>g</sub>, 환경 E<sub>g</sub>, budget B | Experience D<sub>g</sub> |
| Learn | x<sub>g</sub>와 D<sub>g</sub>, 절차 u<sub>g</sub>에 따라 | 다음 agent x<sub>g+1</sub> |
| Revise | u<sub>g</sub>, D<sub>g</sub>, x<sub>g+1</sub> | 후보 절차 u<sub>g+1</sub> |

Revise 단계가 기술하는 것은 아직 후보일 뿐인 변경이다. 이 변경이 실증적 의미를 가지려면 세 가지가 관측돼야 한다. 수정을 experience와 연결하는 trace가 있고, 수정한 절차가 이후의 learning run에 쓰이며, 그 run이 절차를 물려받아 얻은 이득을 추정하는 비교가 있어야 한다. Learn을 여러 번 반복하면 어려운 skill을 가르칠 수 있고, 새 trainer를 만들었다면 수정이 가능했다는 사실은 확인된다. 그러나 둘 다 수정한 trainer가 더 잘 가르치는지를 측정하지는 않는다. Fig. 1은 그 비교가 들어가는 자리를 보여 준다. u<sub>g</sub>와 u<sub>g+1</sub>이 각각 같은 출발점의 새 learner를 새 task에서 같은 budget으로 가르친다.

이 구분은 기능에 따른 것이다. "Handle은 위에서 접근하라"는 메모를 실행 중에 읽으면 policy instruction이다. 연습 task를 설계하는 program만 그 메모를 읽으면 다음 policy가 받을 experience가 달라진다. 저자들은 파일 확장자나 자연어 여부로 분류하지 말고 같은 파일을 역할별로 따로 실행해 보라고 권한다. Weight도 skill을 담을 수 있고, 개선된 optimizer를 담을 수 있고, 둘 다 담을 수도 있다. [§II-B](https://arxiv.org/pdf/2612.06775v1#page=2)

**Review를 만든 과정.** 이 논문은 literature review이므로 input은 발표된 연구이고 output은 분류다. [§II-A](https://arxiv.org/pdf/2612.06775v1#page=1) · [§II-B](https://arxiv.org/pdf/2612.06775v1#page=2)

| 단계 | Survey가 한 일 |
| --- | --- |
| Input | 2026년 12월 4일까지 나온 영어 문헌. 논문이 설명하지 않는 도구 ResearchClaw로 OpenAlex에 query 세 개를 보냈다(*recursive self-improvement embodied agents*, *agentic robot policy self-improvement*, *autonomous robot learning real world*). Query마다 처음 18개 record를 봤고, system 이름과 주제어로 arXiv, project page, proceedings를 추가로 검색했다. |
| Selection | Action이 환경을 바꾸고, 그 결과가 retained artifact나 다음 실험에 반영된 실증 연구. 2006–2026년의 48편이다. Screening 건수와 제외 사유는 논문에 명시되지 않았다. |
| Processing | 보고된 개선마다 바뀐 artifact, feedback을 준 환경, 평가에 쓴 비교를 확인한다. 중심 사례는 원 논문의 실험 설명을 확인했다고 적는다. |
| Output | 대표 system 9개를 정리한 Table I, 연구 내 비교 6건을 정리한 Table II, 제안한 paired design(Eq. 4). |
| Evaluation | 자체 평가는 없다. 실험, 재분석, meta-analysis가 모두 없다. |

Table I은 weight와 self-generated training data(RoboCat), reward code와 randomization 설정(DrEureka), skill library에 넣은 검증된 repair(ASPIRE), policy·training code·infrastructure 수정(ENPIRE), manipulator 또는 sensor 설계(HardwareRSI), 다음 차례의 controller 수정을 이끄는 text(Yang and Xu)까지 다룬다. [Table I](https://arxiv.org/pdf/2612.06775v1#page=4)

**인용 연구 두 편에 적용하기.** 아래 표는 구분의 양쪽에서 연구를 하나씩 골라 이 틀로 읽는다. 모든 칸은 survey가 그 연구에 대해 전한 내용이다. 두 연구 모두 robot model, sensor, simulator, control rate, action interface는 survey에 명시되지 않았다. [EmbodiRSI](https://arxiv.org/pdf/2612.06775v1#page=3) · [Yang and Xu](https://arxiv.org/pdf/2612.06775v1#page=6)

| 질문 | EmbodiRSI: agent가 바뀐다 | Yang and Xu: 절차가 바뀐다 |
| --- | --- | --- |
| Input | Target setting을 재구성한 simulation에서 관측한 policy의 error | Simulated arm에서 얻은 feedback. Arm과 base model은 고정한다. |
| 무엇이 남는가 | Failure-directed data와 adapted policy | Textual harness, 그리고 그것을 다시 쓰는 proposer에게 주는 지시 text |
| 다음 실험을 정하는 것 | 관측한 error를 겨냥한 corrective 또는 targeted demonstration | Proposer. Proposer의 지시 text 자체도 수정했다. 저자들이 그 text가 robot-specific detail에 의존하지 않게 하는 constraint를 추가한 뒤 수정한 방법 하나가 채택됐다. |
| Feedback 환경 | Target-specific simulation과 physical refinement | Simulated arm, reserved task family, 새 learning run |
| 비교와 metric | Simulation: tabletop setting 3곳의 subtask 14개에서 update 두 번 전후의 scene-balanced success. Real robot: subtask당 adaptive simulated trajectory 400개와 real refinement trajectory 10개를 쓴 경우와 real demonstration 200개를 쓴 경우의 비교. | Harness 수준: held-out episode 99개 중 추가로 푼 수. 절차 수준: 새 learning run이 개선된 harness를 내는지, 조건당 run 3회. |
| 결과 | Simulation 50.4% → 83.5%. Real robot 83.1% 대 75.0%. Subtask당 평가 trial 수는 survey에 명시되지 않았다. | 채택된 harness는 99개 중 18–42개 episode를 더 풀었다. 개선된 harness는 수정한 절차에서 3회 중 3회, 원래 절차에서 3회 중 1회 나왔다. |
| Survey가 본 입증 범위 | Simulator를 구축한다는 전제에서 real-to-sim-to-real pipeline의 data efficiency. Data-selection rule이 세대마다 나아졌는지는 측정하지 않는다. | 두 개선 절차의 직접 비교. Run 수준의 불확실성이 주장의 범위를 제한한다. |

## 근거와 남은 질문

Survey가 직접 측정한 값은 없다. 아래 수치는 모두 인용된 연구가 보고한 것을 survey가 전한 것이고, 마지막 열은 survey 저자들의 해석이다. Survey는 RoboCasa365, RoboTwin 같은 benchmark suite의 이름만 적고 simulator engine이나 robot model은 적지 않으며, sensor와 조건별 trial protocol도 싣지 않았다. Simulation 결과와 real robot 결과는 표를 나눴다.

**Simulation과 benchmark에서의 비교.** [Table II](https://arxiv.org/pdf/2612.06775v1#page=7)

| 인용 연구와 환경 | 비교 또는 단위 | 보고된 결과 | 결론의 범위를 제한하는 점 |
| --- | --- | --- | --- |
| EmbodiRSI · simulated tabletop setting 3곳 | Subtask 14개에서 policy update 두 번 | Scene-balanced success 50.4% → 83.5% | Target-specific simulation 덕분에 진단을 반복할 수 있다. Hardware transfer는 별개의 비교다. |
| AdaRSI · RoboCasa365 Composite-Unseen | Selective adaptation 대 모든 substep adaptation | GPU time의 34%, demonstration의 36%를 쓰고 success는 더 높았다 | Suite 하나와 comparator 하나에서 adaptation effort의 배분을 측정한 것이다. |
| Bai et al., frozen skills · held-out RoboTwin layout | 물려받은 candidate 대 처음부터 다시 쓰기 | 물려받은 쪽이 controlled campaign 8건 중 8건에서 이겼다. Delivered skill 7개 중 5개는 first draft에서 통과했다. | 물려받기만 한 경우와 비교하면 development feedback이 기여한 몫은 더 작게 나왔다. |
| J. Wang, household skill discovery · simulation | 123 round에 걸친 누적 | Library 변경 57건이 채택됐다. Refrigerator task는 완료된 rollout 486회 중 0회 성공했다. | Local test 통과와 end-to-end success는 서로 다른 성질을 측정했다. |
| HardwareRSI · simulated manipulation task 36개 | 원래 hardware 대 재설계한 hardware, task당 최대 30회 시도 | 원래 hardware로 3개, 재설계 후 30개 task를 풀었다 | 별도의 physical box-lift 사례는 intervention 한 건이다. |
| Yang and Xu · simulated arm | 원래 proposer text와 수정한 proposer text로 돌린 새 learning run | 개선된 harness가 원래 절차에서 3회 중 1회, 수정한 절차에서 3회 중 3회 나왔다 | Episode 수준의 이득이 있지만 run 수준의 불확실성이 남고 safety 기준 하나를 충족하지 못했다. |

**본문에 인용된 real robot 결과.** [p. 3](https://arxiv.org/pdf/2612.06775v1#page=3) · [p. 5](https://arxiv.org/pdf/2612.06775v1#page=5)

| 인용 연구와 환경 | 비교 또는 단위 | 보고된 결과 | Survey 저자들의 해석 |
| --- | --- | --- | --- |
| EmbodiRSI · real robot, 재구성한 tabletop setting | Subtask당 adaptive simulated trajectory 400개와 real refinement trajectory 10개 대 real demonstration 200개 | 83.1% 대 75.0% | 비용이 서로 다른 data-acquisition 방식의 비교다. 재구성한 setting으로의 transfer를 보여 준다. |
| EndoRSI · physical insertion 실험, 모든 실행을 사람이 승인 | 1세대 대 4세대 | 성공 21회 중 2회 → 21회 중 17회 | Policy development에 관한 실험실 수준의 근거다. Agent가 실험을 설계하는 방법 자체의 향상은 분리하지 않는다. |
| RoboBuilder · physical course | 공개된 part parameter로 simulation을 통과한 초기 design | 15개 중 0개가 course를 통과했다. 연구 전체에서 physical robot 135대를 만들었다. | Real failure의 video를 보고 agent가 design을 고치고 때로는 simulator를 바로잡았다. Simulator 수정은 이후 실험이 물려받는다. |
| ENPIRE · real robot station, dexterous tabletop task | Loop: station이 scene을 복원하고 rollout을 실행해 결과를 coding agent에게 돌려주면, agent가 policy나 그것을 학습시키는 program을 고친다 | Survey가 전한 success 수치는 없다. 저자들은 robot과 model token의 utilization을 측정한다. | Task를 지정하고, reset이 가능하게 만들고, 어떤 physical signal을 완료로 볼지 정하는 일은 여전히 사람이 한다. |

**절차를 직접 비교한 사례를 단계별로 보기.** Survey에서 개선 절차의 두 버전을 비교한 사례는 Yang and Xu의 연구뿐이다. 여기서 harness는 agent가 어떤 tool을 호출할 수 있는지, 어떤 record를 보는지, 진행을 어떻게 확인하는지, 다음 session에 무엇을 남기는지를 정하는 code나 instruction이다. [§VII-A](https://arxiv.org/pdf/2612.06775v1#page=6)

1. **고정한 부분.** Simulated arm과 base model은 끝까지 그대로 둔다.
2. **Inner loop.** Proposer가 textual harness를 다시 쓴다. 채택된 harness는 held-out evaluation에서 99개 중 18–42개 episode를 더 풀었다. 채택 기준은 survey에 명시되지 않았다.
3. **이득의 출처.** 이득의 상당 부분은 고정된 model-request budget 안에서 tool call을 묶은 데서 나왔다. Executor를 바꾸자 한 비교에서 이득이 뒤집혔다(survey는 executor를 더 설명하지 않는다). Survey는 이를 harness가 이 robot에서 한 model이 부족한 자원을 어떻게 써야 하는지 배운 것으로 해석한다.
4. **Outer change.** Proposer에게 주는 지시 text를 바꿨다. 저자들이 그 text가 robot-specific detail에 의존하지 않게 하는 constraint를 추가한 뒤 수정한 방법 하나가 채택됐다.
5. **절차의 test.** 새 비교에서 proposer text의 두 버전에 각각 run 3회를 줬다. 수정한 방법은 3회 모두, 원래 방법은 3회 중 1회 개선된 harness를 냈다. Held-out episode를 합치면 양의 차이가 나왔지만 그 크기는 survey에 없다. 수정한 방법에서 나온 unsafe held-out episode 2건은 저자들이 미리 정한 safety 기준을 충족하지 못했다.
6. **해석.** 조건당 search run 3회로는 run 수준의 우위를 가리지 못했다. 남긴 controller 하나에서 episode를 100개 더 채점하면 그 controller의 success 추정은 좁혀진다. 하지만 search 절차가 그 controller를 발견할 독립적인 기회가 하나 더 생기지는 않는다.

**제안한 paired design.** 절차 u를 출발점 x<sub>0</sub>에서 development task T에 budget B로 돌려 얻은 learner를 A(u, x<sub>0</sub>; T, B)라 하고, 수정하는 동안 보여 주지 않은 test condition H에서 그 learner가 받은 score를 Y<sub>H</sub>(u)라 한다. Estimand는 Δ(B) = E[Y<sub>H</sub>(u<sub>1</sub>) − Y<sub>H</sub>(u<sub>0</sub>)]이고, 기댓값은 task draw, 출발점, independent learning run에 대해 취한다. 저자들은 여러 budget에서 Δ(B)를 보고하고 u<sub>1</sub>을 찾는 데 든 비용을 함께 적자고 제안한다. [§VII-B, Eq. 4](https://arxiv.org/pdf/2612.06775v1#page=6)

| 항목 | 제안 내용 |
| --- | --- |
| 예시 | Drawer-opening task에서 두 절차를 개발한 뒤 둘 다 freeze한다. 각 절차에 같은 starting policy와 같은 수의 새 trial을 주고 새로운 종류의 closure를 배우게 한다. 얻은 policy를 손대지 않은 scene에서 test하고 full opening, object disturbance, intervention을 따로 채점한다. Algorithm의 효과를 마모나 calibration drift와 분리하도록 trial 순서를 station 간에 counterbalance하고, 기각한 hypothesis도 기록한다. |
| Control 1 | 같은 total budget의 fresh retry. State를 누적한 이득을 측정한다. |
| Control 2 | 같은 inherited policy나 library를 주되 revision mechanism을 freeze한다. 최신 feedback 이전에 이미 재사용할 수 있었던 몫을 본다. |
| Control 3 | 두 절차에 동일한 logged trajectory를 준다. 이때 차이는 해석이나 training에서 온다. 이어서 trial 선택을 되살린 interactive 비교로 acquisition까지 test한다. |
| Budget | 자원을 서로 정직하게 환산할 수 없으면 vector로 둔다. Robot-hours, simulator steps, model calls, GPU-hours, human interventions, fabrication time이 항목이다. |
| 측정 | Context reset 뒤에 유지된 task success, 새 task에서의 learning progress, 이전 task에 대한 backward transfer. Independent learning run과 task family에 걸친 분포. 드문 failure는 exposure denominator와 함께 보고한다. |
| 상태 | 저자들은 이 design이 "an illustration, not an empirical result"라고 밝힌다. 필요한 run 수, statistical power, robot time은 논문에 명시되지 않았다. |

**남은 질문.** [§VIII](https://arxiv.org/pdf/2612.06775v1#page=6) · [§VIII-B, C와 §IX](https://arxiv.org/pdf/2612.06775v1#page=7)

- **Repair의 어느 부분이 transfer되는가?** Skill library에는 perception에 관한 사실, action routine, 진단 조언이 섞여 있다. 새 camera viewpoint는 perception 가정을, 다른 gripper는 action routine을, 같은 base policy로 푸는 새 task는 진단 절차를 test한다.
- **목표를 옮기지 않고 evaluator를 개선할 수 있는가?** Verifier를 고정하면 progress를 해석하기 쉽지만 그 sensor가 보지 못하는 failure는 계속 가려진다. 저자들은 독립적으로 label한 고정 audit set을 두고 verifier 버전이 바뀔 때마다 다시 채점하자고 제안한다.
- **무엇을 지속적인 physical RSI로 볼 것인가?** 연속된 여러 절차 버전을 각각 새 학습 문제에서 test하고 실패한 버전도 기록해야 한다. 독립적으로 reset하는 physical station에서 수행하고, 사람이 실험 장치를 고친 것과 agent가 제안한 변경을 구분해야 한다.

저자들의 결론은 다음과 같다. 검토한 문헌에서는 skill의 transfer와 data 활용의 개선이, physical learning procedure가 세대를 거듭해 꾸준히 나아진다는 주장보다 더 잘 확립돼 있다.

## 추가 분석

Success curve가 올라가도 robot의 artifact가 나아졌는지 학습 절차가 나아졌는지는 알 수 없으며, 이 survey에서 가져다 쓸 수 있는 설계는 independent learning run을 비교 단위로 세고 memory나 skill을 누적하는 연구에 같은 budget의 fresh-retry 조건과 revision을 freeze한 조건을 추가하는 것이다. 저자들은 이 review가 선택적이고 RSI의 빈도나 평균 효과를 추정하지 않으며 paired design은 예시라고 밝힌다. [§II-A](https://arxiv.org/pdf/2612.06775v1#page=2) · [§VII-B](https://arxiv.org/pdf/2612.06775v1#page=6) 필자가 읽어낸 한계를 더하면, query 기반 검색은 query 세 개의 처음 18개 record를 본 것이고 추가 검색의 규모, screening 건수, Table I·II의 행을 고른 규칙은 논문에 없다. 직접 세어 보면 reference 48편 중 29편이 2026년 문헌이고 그중 25편이 arXiv preprint이므로, survey가 전한 수치는 원 논문에서 확인한 뒤 써야 한다. [References](https://arxiv.org/pdf/2612.06775v1#page=7)

**확인 제안.** 절차 수준의 주장에 independent learning run이 몇 번 필요한지는 논문에 없다. 인용된 3회 중 3회 대 3회 중 1회에 one-sided Fisher exact test를 적용하면 p = 0.2다(논문이 아니라 필자의 계산). Run 수준에서 Δ(B)의 power를 계산하거나 조건당 run 수를 늘려 그 비교를 다시 하면 paired design에 필요한 규모가 정해진다.

### 관련 논문

- [RoboRSIBench가 연습의 효과를 다른 과제에서 검증하는 방법](/paper/p/2612.25122/)
- [Robot Daily Exam에서 다음 작업일까지 남는 기록과 기술](/paper/p/2612.15352/)
- [Thinker-RSI가 스스로 검증 방식을 바꿀 때의 효과](/paper/p/2612.18668/)
