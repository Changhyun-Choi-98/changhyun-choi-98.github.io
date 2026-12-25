---
layout: paper-brief
nav_exclude: true
section: paper
title: "Memory as Program: Should Agents Run Their Experience Instead of Rereading It?"
description: "MemAP runs a web agent’s past records as an action gate and scorer. On WebArena-Lite, GPT-4o solved 57.9% this way and 29.1% when it applied the same records in its prompt."
paper_id: arxiv:2612.38570
permalink: /paper/p/2612.38570/
comment_id: paper-2612.38570
date: '2026-12-25'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Tianyi Tang", "Yuyang Li", "Jie-Jing Shao", "Haiyan Yin"]
affiliations: ["CFAR, IAIC, A*STAR", "National University of Singapore"]
venue: "ICLR 2027 (as stated in the paper header)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38570v1
aliases: ["MemAP", "Memory as Program", "WebArena", "WebArena-Lite", "Online-Mind2Web"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38570v1
  - label: Project
    url: https://haorentang.github.io/MemAP/
  - label: Code (interface skeleton)
    url: https://github.com/MemoryAsProgram/MemAP-code/tree/c30da5aa2668f9790bd46799d3d1e87df8f710ef
summary: "MemAP stores each step an LLM web agent takes and runs fixed programs over those records to drop candidate actions that already failed in the same context and to rank the rest by past returns. On 165 WebArena-Lite tasks with GPT-4o, executing these rules solved 57.9%, while instructing the model to apply the same records in its prompt solved 29.1%."
summary_ko: "MemAP는 LLM web agent가 실행한 step을 record로 남기고, 고정된 프로그램이 이 record로 같은 context에서 실패한 candidate action을 제외한 뒤 나머지를 과거 return으로 순위 매긴다. GPT-4o로 WebArena-Lite 165개 task를 풀 때 이 규칙을 프로그램으로 실행하면 57.9%, 같은 record를 prompt에 주고 모델이 직접 적용하게 하면 29.1%를 풀었다."
paper_format: method
paper_tags: [domain.machine-learning, domain.nlp, collection.cross-field, contribution.method, family.llm, agent.episodic-memory, mechanism.retrieval, inference.reranking, trainstage.training-free, goal.success-improvement, goal.generalization]
featured_tags: [agent.episodic-memory, family.llm, trainstage.training-free, evalenv.software-benchmark, collection.cross-field]
conditions:
  - label: "MemAP · GPT-4o and GPT-5 · WebArena, 812 tasks across six domains, three runs each"
    source: "§§4.1–4.2, Table 1, Appendix A.4, Table 6"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, trainstage.training-free, agent.episodic-memory, mechanism.retrieval, inference.reranking, evalenv.software-benchmark, modality.language, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-domain-evaluation, evalcoverage.multi-task-evaluation, statistics.standard-deviation, metric.success-rate]
  - label: "Memory baselines on WebArena · A-MEM and ASI rerun with GPT-4o; AWM, CER, SkillWeaver and NesyProAct as reported in cited work"
    source: "§4.1, Table 1 and its footnote"
    tags: [methodrole.baseline, family.llm, agent.episodic-memory, agent.skill-library, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-domain-evaluation, metric.success-rate]
  - label: "WebArena-Lite, 165 tasks · GPT-4o · the LLM applies the same structured records in context versus programs executing them"
    source: "Appendix A.9, Table 13"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "WebArena-Lite · GPT-4o · retrieval, scoring, constraint and evolution removed, page-level gate, weaker parser and reflection models"
    source: "§4.4, Table 3, Appendix A.7–A.8, Tables 11–12"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Repeated-error probe · 62 GitLab decision points with the same candidate pool and oracle records · No memory, A-MEM, NesyProAct, MemAP"
    source: "§4.2, Appendix A.3, Table 5"
    tags: [methodrole.proposed-method, probe.matched-baseline, probe.stress-test, evalenv.offline-replay, protocol.offline-evaluation, statistics.confidence-interval]
  - label: "Retrieval under memory growth · 44 annotated queries, 59 to 2,325 experiences from 184 WebArena shopping tasks · Hit@5"
    source: "Appendix A.2, Fig. 3"
    tags: [methodrole.proposed-method, mechanism.retrieval, taskgen.retrieval, probe.matched-baseline, evalenv.offline-replay, protocol.offline-evaluation, statistics.confidence-interval]
  - label: "Fixed WebArena-Lite Shopping memory on live Amazon (39 tasks) and Target (36 tasks) · GPT-4o"
    source: "§4.3, Table 2, Appendix G"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, exposure.held-out, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Online-Mind2Web · 300 tasks on 136 live websites · GPT-4o, WebJudge, empty starting memory"
    source: "Appendix A.11, Table 17"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-domain-evaluation, metric.success-rate]
  - label: "Cold start versus memory reuse · five WebArena sites, 15 trials of five source and five held-out tasks"
    source: "Appendix A.1, Table 4"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, exposure.held-out, unseen.unseen-task, transfer.cross-task-transfer, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Poisoned memory · 60 solved shopping tasks, 86 critical decisions, three rounds with and without reflection"
    source: "Appendix A.10, Table 14"
    tags: [methodrole.ablation, probe.stress-test, probe.controlled-ablation, goal.robustness, evalenv.software-benchmark, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Naturally occurring memory errors · 100 WebArena shopping tasks, two annotators and an adjudicator"
    source: "Appendix A.10, Tables 15–16"
    tags: [probe.error-analysis, protocol.manual-rating, evalenv.software-benchmark]
  - label: "Cost and latency per task · WebArena-Lite, GPT-4o, same step budget · ReAct, ASI, A-MEM, NesyProAct, MemAP"
    source: "Appendix A.6, Tables 8–10"
    tags: [methodrole.proposed-method, probe.matched-baseline, goal.compute-efficiency, evalenv.software-benchmark, metric.latency, metric.success-rate]
figures:
  - image: /paper/p/2612.38570/images/memap-fig1-context-vs-program.png
    alt:
      en: "Two block diagrams, memory reread as context and memory compiled into programs, beside a retrieval curve and bars for repeated errors and success."
      ko: "Memory를 context로 다시 읽는 구조와 프로그램으로 실행하는 구조의 도식, memory 크기에 따른 retrieval 곡선, 반복 오류와 success를 비교한 막대."
    caption:
      en: "Compare panels a and b first. In b the agent calls a program built from memory and gets a decision back. Panels c and d preview two tests against A-MEM: Hit@5 as memory grows, and repeated errors (0.03×) beside task success (2.2×)."
      ko: "먼저 a와 b를 비교한다. b에서는 agent가 memory로 구성한 프로그램을 호출하고 판단 결과를 돌려받는다. c와 d는 A-MEM과 비교한 두 시험이다. c는 memory가 늘 때의 Hit@5, d는 반복 오류(0.03배)와 task success(2.2배)다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.38570v1#page=2
  - image: /paper/p/2612.38570/images/memap-fig2-snack-decision.png
    alt:
      en: "A snack-shopping task with four candidate actions passes through parsing, the retrieval, constraint and value programs, and an exploit-or-explore rule."
      ko: "간식 구매 task의 candidate action 네 개가 parsing, retrieval·constraint·value program, exploit·explore 규칙을 차례로 거치는 과정."
    caption:
      en: "Follow a3 and a2. The exact failure at bottom left shares the current context, so the filter at top right rejects a3. The similar T-shirt failure only lowers the value of a2 to 0.22 in the score table. The diamond then compares the best value with the exploitation threshold."
      ko: "a3와 a2를 따라가 보자. 왼쪽 아래의 exact failure는 현재와 context가 같아서 오른쪽 위 filter가 a3를 제외한다. T-shirt task의 similar failure는 점수표에서 a2의 value를 0.22로 낮출 뿐이다. 그 아래 마름모에서 가장 높은 value를 exploitation threshold와 비교한다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.38570v1#page=4
  - image: /paper/p/2612.38570/images/memap-fig3-retrieval-growth.png
    alt:
      en: "Hit@5 as memory grows from 59 to 2,325 experiences for MemAP, dense retrieval, A-MEM and NesyProAct."
      ko: "Memory가 experience 59개에서 2,325개로 늘 때 MemAP, dense retrieval, A-MEM, NesyProAct의 Hit@5 곡선."
    caption:
      en: "The x-axis is logarithmic. The gold record stays in the library at every size and only distractors are added, so a falling curve means crowding. At the right end MemAP is at 0.84, dense retrieval at 0.51 and A-MEM at 0.42. Bands are 95% bootstrap intervals over 44 queries."
      ko: "가로축은 log scale이다. 정답 record는 모든 크기에서 library에 남고 distractor만 늘어나므로, 곡선이 내려가면 정답이 다른 record에 밀렸다는 뜻이다. 오른쪽 끝에서 MemAP는 0.84, dense retrieval은 0.51, A-MEM은 0.42다. 띠는 query 44개에 대한 95% bootstrap 구간이다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.38570v1#page=15
---

## At a Glance

- **Problem.** A web agent usually gets its past experience back as retrieved text. Whether a recorded failure changes the next click depends on how the model reads that text.
- **Contribution.** MemAP keeps every executed step as a record. Fixed programs use the records to remove some of the model’s candidate actions and to rank the rest.
- **Novelty.** An action is banned only when a record from an identical parsed context marks it inadmissible. Records from similar contexts only move a score. A reflection step can revise both later.
- **Evidence.** On 165 WebArena-Lite tasks with GPT-4o, running the ban and the scores as programs solved 57.9%. Handing the model the same structured records with instructions to apply them solved 29.1%.
- **Limitation.** Every test is a web task. A wrong record blocks a valid action until reflection revises it. With deliberately flipped labels, success started at 23.3% and reached 88.3% by the third round, against 100% with clean memory.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Two actions failed before. Why is only one banned?

The paper’s worked example is a shopping task: “I want to buy a snack that costs $20 or less.” The agent is on the snack category page. Three snacks are visible at $18, $12 and $25, and no price filter is set. A base agent, GPT-4o or GPT-5 with WebArena’s standard browser actions, proposes what to do next. The figure shows four candidates: set the price filter (a1), click content (a2), select the $25 snack (a3) and inspect a new category (a4). In the experiments one proposer call returns five candidates. [Fig. 2](https://arxiv.org/pdf/2612.38570v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7) · [Appendix A.6](https://arxiv.org/pdf/2612.38570v1#page=18)

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="en" %}

Memory holds one *record* per executed step: the page state, the task, the action, a return and an admissibility label that is 0 or 1. A parser built on the same LLM turns each state and task into typed entities, relations and predicates, so this task carries a snack with price ≤ $20. Three records matter here. In an earlier task about a T-shirt for $50 or less, setting the price filter succeeded and clicking content failed. In this exact snack context, selecting the $25 snack failed. [§3.2](https://arxiv.org/pdf/2612.38570v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.38570v1#page=24)

The gate runs first. For each candidate, the constraint program collects the records that used the same action in an identical parsed context and multiplies their labels. One zero removes the candidate, so selecting the $25 snack is out. Clicking content failed too, but in the T-shirt context. The gate never reads that record, and a2 stays. A candidate with no matching record passes. If nothing passes, MemAP asks the model for new proposals and applies the gate again. Here a1, a2 and a4 remain. [§3.3](https://arxiv.org/pdf/2612.38570v1#page=5) · [Eq. 5](https://arxiv.org/pdf/2612.38570v1#page=6)

The T-shirt records enter through a looser channel. A *transferability graph* stores a weight between 0 and 1 for how well experience transfers between parsed contexts, for example from a clothing entity to a food entity under the same “price ≤” predicate. The retrieval program keeps every record whose weight to the current context reaches a threshold, τ<sub>sim</sub>. For each remaining candidate, the value program averages weight × return over the retrieved records that used that action, and the novelty program returns the negative of their mean weight. An action that no retrieved record covers scores zero on both. The figure gives a1 0.85 and −0.95, a2 0.22 and −0.84, a4 0.32 and −0.40. [§3.2](https://arxiv.org/pdf/2612.38570v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.38570v1#page=6)

A second threshold, τ<sub>R</sub>, decides which score is used. If the best value reaches τ<sub>R</sub>, the agent executes that action. In the figure a1 wins and the browser sets the maximum price to $20. Otherwise the agent executes the candidate with the highest novelty, the one that retrieved experience covers least. With these scores that would be a4 at −0.40 (my reading of the formula; the figure marks this branch only as “favor less-covered actions”). The old failure of clicking content never became a ban. It left a2 with a value of 0.22.

| Program | Records it reads | Output | Role in the decision |
| --- | --- | --- | --- |
| Constraint, F<sub>C</sub> | Same action, identical parsed context | Product of labels, 1 if none match | Removes a candidate at 0 |
| Retrieval, F<sub>R</sub> | Whole memory | Records with transfer weight ≥ τ<sub>sim</sub> | Supplies the evidence for both scores |
| Value, F<sub>V</sub> | Retrieved records with the same action | Mean of weight × return, 0 if none | Picks the action when the best value ≥ τ<sub>R</sub> |
| Novelty, F<sub>N</sub> | Retrieved records with the same action | Negative mean weight, 0 if none | Picks the action otherwise |

The scores in the figure are an illustration. In a decision logged on the shop’s admin site, five candidates received values between 0.379 and 0.571, and the highest exceeded the current τ<sub>R</sub> and was executed. The paper does not print the value of either threshold or the initial graph weights. [Appendix F](https://arxiv.org/pdf/2612.38570v1#page=29) · [Table 20](https://arxiv.org/pdf/2612.38570v1#page=30)

### Who writes the labels?

No model is trained in this loop. After each trajectory a reflection LLM receives the trace, the retrieved records and the outcomes. It writes new records, assigns or revises returns and admissibility labels, updates graph weights and adjusts both thresholds. The definitions of the programs stay fixed. The authors call the returns and labels “agent-assigned assessments” based on observed action outcomes, recorded observations, tool responses and a task-level result. The paper does not say whether that task-level result is the verdict of the benchmark evaluator or a judgment by the agent. [§3.4](https://arxiv.org/pdf/2612.38570v1#page=6)

Records have to match across pages, so an action’s target is described by its accessible name and local page structure rather than its numeric element ID. The parser, the proposer and the reflection agent use the same backbone. On WebArena-Lite with GPT-4o, a task takes 6.9 proposer calls, 2.8 parsing calls and 2.5 reflection calls on average. [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7) · [Appendix A.6](https://arxiv.org/pdf/2612.38570v1#page=18) · [Appendix A.7](https://arxiv.org/pdf/2612.38570v1#page=19)

The paper prints the parser prompt but not the reflection or proposer prompts. The public repository at commit c30da5a (checked 2026-12-25) describes itself as the framework only, with function bodies that raise `NotImplementedError`. Its file list also names a planner, page-state predicates used as verifiers and an LLM judge for step outcomes, none of which Section 3 describes. [Appendix E](https://arxiv.org/pdf/2612.38570v1#page=28) · [Repository README](https://github.com/MemoryAsProgram/MemAP-code/tree/c30da5aa2668f9790bd46799d3d1e87df8f710ef)

### What happens when a ban is wrong?

A gate that removes candidates can remove the right one. The authors test this on 60 WebArena shopping tasks that MemAP had already solved, with a 322-record memory. One task asks, “What is the price range of teeth grinding mouth guard in the One Stop Market?” The decisive step is clicking Search after typing the query. The authors flip the stored label of that click from admissible to inadmissible. In round 1 the gate rejects the correct click and the task fails. [Appendix A.10](https://arxiv.org/pdf/2612.38570v1#page=20)

At the end of a task, reflection receives each rejected candidate with the record that rejected it. The stored observation in that record shows the same click loading the search results, and the current observation shows the query already typed. Reflection restores the label. In round 2 the click passes the gate and the task succeeds. Every exclusion points to one record, so a wrong ban can be located and reversed. It still costs the task in which it first applies. [Appendix A.10](https://arxiv.org/pdf/2612.38570v1#page=22)

## Evidence

All experiments run in web browsers. WebArena has 812 tasks on sandboxed shopping, shop-admin, Reddit, GitLab and map sites plus cross-site tasks. Its evaluator checks the final state, such as database records, URL parameters and page elements, and returns success or failure. WebArena-Lite is the 165-task set used for ablations and cost. Results use GPT-4o unless stated. [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7)

### The same records, read or run

Removing a component also removes information from the model, so the authors add a control that keeps the information. On the same 165 tasks, starting from an empty memory and sharing every other component, the LLM receives the structured information a program would use and an instruction to perform the same operation. For the gate, the applicable constraints go into the proposer prompt as hard rules. For the scores, the LLM gets each candidate’s retrieved records with outcome and transfer weight, plus the exact scoring and exploit-or-explore rule, and returns a ranking. [Appendix A.9](https://arxiv.org/pdf/2612.38570v1#page=20)

| WebArena-Lite · GPT-4o | Gate applied by | Scores applied by | Success | Excluded actions executed |
| --- | --- | --- | ---: | ---: |
| No memory | — | — | 11.5% | — |
| Memory as Context: experiences and candidates in the prompt | — | — | 22.7% | not reported |
| Structured records and rules in context | LLM | LLM | 29.1% | 6.3% |
| Gate in context | LLM | Program | 33.9% | 5.7% |
| Scores in context | Program | LLM | 50.3% | 0 |
| Full MemAP | Program | Program | 57.9% | 0 |

The last column counts executed excluded actions among decisions where a constraint applied, which was 54.8% of the states in which the agent acted. When the LLM did the scoring, its first choice matched the program’s in 95.9% of decisions, but it made the same exploit-or-explore call in only 85.8%. [Table 13](https://arxiv.org/pdf/2612.38570v1#page=20) · [Table 3](https://arxiv.org/pdf/2612.38570v1#page=9)

With tasks, model, records and rules held fixed, moving both operations from the prompt into programs roughly doubled success, from 29.1% to 57.9%. Executing only the gate gave 50.3% and executing only the scores gave 33.9%, so most of the gain comes from the gate. The Memory as Context row also changes the format of what the model reads, so this control is the one that supports the claim in the title. SEEK asked a neighbouring question in simulated robot manipulation, what to carry between attempts: [evidence alone scored 57.3 points, procedures alone 47.5 and both 70.4](/paper/p/2611.33915/). Here the carried information is fixed and only who applies it changes.

Three things limit how far the result goes (my reading). First, the in-context gate reached 33.9%, about the 34.5% that MemAP gets with no gate at all, although the instructed model broke a rule in only 5.7% of the decisions where one applied, roughly 3% of all decisions (0.548 × 0.057, my calculation). The authors attribute the loss to repeating recorded failures but report no per-task link between violations and failed tasks, and the rules in the proposer prompt can change the candidates themselves. Second, 57.9% is not a whole number of the 165 tasks, since 95 would be 57.6% and 96 would be 58.2% (my calculation), and the ablation tables give no run count or spread. Third, the control uses GPT-4o only. [Table 12](https://arxiv.org/pdf/2612.38570v1#page=19)

### How narrow does a ban have to be?

| WebArena-Lite · GPT-4o | Success |
| --- | ---: |
| Gate and scores, full MemAP | 57.9% |
| Gate only | 40.9% |
| Scores only | 34.5% |
| Neither | 27.3% |
| Neither, plus a page-level ban on any action that failed before | 18.2% |

The page-level ban blocks any action that failed before on the same page, matched by action type and target element, whatever the task. It scored below the variant with neither program, because an action that failed in one task stays banned in later tasks that need it. The snack example went the other way: the gate ignored a failure recorded in another context. Over the variant with neither, the gate alone adds 13.6 points and the scores alone 7.2. Together they add 30.6. Disabling evolution gave 33.5%, though the paper describes that variant once with records still accumulating and once with records frozen. [§4.4](https://arxiv.org/pdf/2612.38570v1#page=9) · [Table 12](https://arxiv.org/pdf/2612.38570v1#page=19)

### Do recorded failures stop repeats?

The probe replays single decisions. From MemAP’s GitLab library the authors take contexts where a click or hover failed in every record: 62 decision points with 95 recorded failures. At each point the agent chooses from the proposer’s candidates plus the recorded failures. Every method receives all records of that context, uses GPT-4o and answers five times. The repeated-error rate is the share of selections that land on a recorded failure. At the 17 prior-conflict points, the agent without memory picks the recorded failure at least three times in five. [Appendix A.3](https://arxiv.org/pdf/2612.38570v1#page=16)

| Same context, candidate pool and records | How records reach the choice | All 62 points | 17 prior-conflict points |
| --- | --- | ---: | ---: |
| No memory | Not used | 0.268 [0.165, 0.381] | 0.965 [0.906, 1.000] |
| A-MEM | Text in the prompt, the LLM selects | 0.106 [0.042, 0.184] | 0.306 [0.118, 0.506] |
| NesyProAct | Recorded failure passed to an LLM repair step | 0.042 [0.017, 0.067] | 0.153 [0.059, 0.247] |
| MemAP | Compiled into the gate and the value program | 0.003 [0.000, 0.010] | 0.012 [0.000, 0.035] |

Brackets are 95% bootstrap intervals over decision points. Five answers at 62 points make 310 selections, 85 of them at conflict points. The MemAP rates correspond to a single repeat, the NesyProAct rates to 13 in both columns and the A-MEM rates to 33 and 26 (my calculation). Page state, candidate pool and records are identical across methods, so the difference lies in how records reach the choice. The probe does not measure task success, and its decision points and failure labels come from the memory that MemAP built. The paper calls the gate deterministic and does not explain the one repeat. [Table 5](https://arxiv.org/pdf/2612.38570v1#page=16)

### The full benchmark, and where each number comes from

| WebArena · 812 tasks | Backbone | Reuses experience as | Average success | Number comes from |
| --- | --- | --- | ---: | --- |
| A-MEM | GPT-4o | Linked text notes in context | 27.7% | Rerun by the authors |
| ASI | GPT-4o | Induced skills | 29.4% | Rerun by the authors |
| AWM | GPT-4o | Reusable workflows | 35.5% | Cited paper |
| NesyProAct | GPT-4o | Skills with predicate checks | 58.2% | Cited paper |
| MemAP | GPT-4o | Executed step records | 61.9%, three runs 61.7 ± 0.1 | This paper |
| MemAP | GPT-5 | Executed step records | 68.7%, three runs 68.4 ± 0.8 | This paper |

Only A-MEM and ASI were rerun under the authors’ GPT-4o configuration. The other baseline numbers come from the cited papers under their original settings. The margin over NesyProAct, 61.9% against 58.2%, is therefore a comparison across papers. NesyProAct is an earlier system that shares three authors with this paper. MemAP leads it in five of six domains and trails on Reddit, 77.4% to 85.8%, an exception the authors report without explaining. Where the authors measure both systems themselves, on WebArena-Lite, MemAP scores 57.9% with 12.2 LLM calls and 33.44 s per task, and NesyProAct 44.2% with 20.3 calls and 61.19 s. [Table 1](https://arxiv.org/pdf/2612.38570v1#page=8) · [Table 6](https://arxiv.org/pdf/2612.38570v1#page=17) · [Table 8](https://arxiv.org/pdf/2612.38570v1#page=18)

### What memory is worth outside the run that built it

In the benchmark runs MemAP builds its memory while it solves the scored tasks, and the paper does not state the task order or the starting memory. Three tests separate stored experience from the run that uses it.

| Test with GPT-4o | What is held fixed | Result |
| --- | --- | --- |
| Five WebArena sites, 15 trials each: five source tasks, then five held-out tasks | The five target tasks, run with and without the source memory. Both conditions keep building memory | Success rose on all five sites, by 2.7 to 5.4 points (my calculation). The mean relative gain was 10.7%. [Table 4](https://arxiv.org/pdf/2612.38570v1#page=14) |
| Live Amazon, 39 tasks, and Target, 36 tasks, no login | Source memory from WebArena-Lite Shopping | Amazon: no memory 5.1%, A-MEM 15.4%, NesyProAct 12.8%, MemAP 25.6%. Target: 13.9%, 11.1%, 13.9%, 19.4%. [Table 2](https://arxiv.org/pdf/2612.38570v1#page=9) |
| Online-Mind2Web, 300 tasks on 136 live sites, scored by WebJudge | Empty memory at the start | ASI 16.0%, NesyProAct 27.0%, MemAP 32.3%, baselines as cited. [Table 17](https://arxiv.org/pdf/2612.38570v1#page=23) |

In the first test each site contributes 75 evaluations per condition, so the gains are two to four tasks per site and 14 of 375 overall, from 149 to 163 (my calculation). On Amazon the four rates are 2, 6, 5 and 10 of 39 tasks, and on Target 5, 4, 5 and 7 of 36 (my calculation). The paper lists all 75 tasks but does not describe how success on them was judged. RUA-Arena builds this separation into a benchmark: [it freezes the code and memory of each agent before held-out tests, where practice added six successes out of 36](/paper/p/2612.37516/). [Appendix A.1](https://arxiv.org/pdf/2612.38570v1#page=14) · [§4.3](https://arxiv.org/pdf/2612.38570v1#page=9) · [Appendix G](https://arxiv.org/pdf/2612.38570v1#page=32)

### Finding the right record among thousands

{% assign growth = page.figures[2] %}{% include paper-figure.html figure=growth lang="en" %}

Retrieval is tested apart from action selection. For 44 query steps sampled from 184 WebArena shopping tasks, two annotators who did not know which retriever produced a candidate marked the most *borrowable* earlier experience, the one whose procedure transfers even if its entities differ or its trajectory failed. For “find the nearest McDonald’s to the airport” the gold is “find the nearest Starbucks to the school”, not “find the farthest McDonald’s to the airport”. From 59 to 2,325 experiences, Hit@5 fell from 0.98 to 0.84 for MemAP, from 0.80 to 0.51 for a dense retriever and from 0.77 to 0.42 for A-MEM. Inside the full agent, replacing structural retrieval with embedding retrieval lowered WebArena-Lite success from 57.9% to 31.8%. The gold standard rewards matching procedure over entities, which the typed representation is built to do, and the queries come from one site. TreeHarness reports the same sensitivity in simulated kitchens: [records matched by task and step type raised ten-minute success from 47% to 65%, while random records cut it to 23%](/paper/p/2612.34417/). [Appendix A.2](https://arxiv.org/pdf/2612.38570v1#page=15) · [Table 3](https://arxiv.org/pdf/2612.38570v1#page=9)

### What a wrong record costs

The mouth-guard task is one of 86 critical decisions in a poisoning study. Each condition corrupts one quantity at those decisions, and both agents then run the same 60 tasks for three rounds with memory kept between rounds. [Appendix A.10](https://arxiv.org/pdf/2612.38570v1#page=20)

| Corrupted quantity | Without reflection, round 1 → 3 | Full MemAP, round 1 → 3 |
| --- | ---: | ---: |
| Nothing, clean memory | 91.7% → 90.0% | 98.3% → 100.0% |
| Admissibility label flipped | 6.7% → 6.7% | 23.3% → 88.3% |
| Return flipped | 13.3% → 30.0% | 48.3% → 90.0% |
| One predicate removed from each entity of the parsed context | 80.0% → 81.7% | 86.7% → 96.7% |
| Entity types randomized | 75.0% → 66.7% | 83.3% → 95.0% |
| Transfer weights inverted | 51.7% → 53.3% | 61.7% → 90.0% |

Wrong labels hurt most. With flipped labels MemAP solved 14 of the 60 tasks in round 1 and 53 in round 3, against 60 with clean memory (my calculation), after reflection had revised 89.5% of the corrupted labels. The repair signal comes from running the same tasks again. In ordinary operation over 100 shopping tasks, annotators found 0.30 errors per task, 0.11 of them wrong admissibility labels, against 1.43 injected per task here. [Table 14](https://arxiv.org/pdf/2612.38570v1#page=21) · [Table 16](https://arxiv.org/pdf/2612.38570v1#page=22)

## Further Analysis

The paper targets the step between remembering and acting, where a model that has read about a failure can still choose it. The design to take away is the split inside one record store. A failure in an identical context removes the action and keeps a pointer to the record responsible. Everything else only moves a score. ReSkill orders failure-driven changes the other way: [a revised skill is adopted only after it beats the current program on the whole task in a paired comparison](/paper/p/2611.10510/). A MemAP record binds at once and is repaired later.

**Limitation (authors).** The evaluation stays within web tasks, and extending the symbolic interface to other environments is open. An incorrect record can exclude a valid action until reflection revises it, and recovery from poisoned memory remains incomplete relative to clean memory. [§5](https://arxiv.org/pdf/2612.38570v1#page=10) · [Appendix A.10](https://arxiv.org/pdf/2612.38570v1#page=22)

**Limitation (my reading).** The threshold values, the initial graph weights, the reflection prompt and the task order of the benchmark runs are unreported, and the released code has no implementations. The 812-task result cannot yet be reproduced independently. The source of the task-level result used by reflection is also unstated. If it were the evaluator’s verdict, later tasks would learn from graded feedback on earlier ones.

**Proposed check.** In the run with the gate in context, log for each of the 165 tasks whether an excluded action was executed, and compare success between tasks with and without one. If tasks without violations succeed at the full MemAP rate, the gap between 33.9% and 57.9% is disobedience. If they do not, the changed proposer prompt is costing success by itself.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Web agent는 과거 경험을 대개 검색된 텍스트로 다시 받는다. 기록된 실패가 다음 클릭을 바꿀지는 모델이 그 글을 어떻게 읽느냐에 달려 있다.
- **기여.** MemAP는 실행한 step을 모두 record로 남긴다. 고정된 프로그램이 이 record로 모델이 제안한 candidate action 일부를 제외하고 나머지의 순위를 정한다.
- **Novelty.** Parsing한 context가 똑같은 record에서 inadmissible로 표시된 action만 금지한다. 비슷한 context의 record는 점수만 바꾼다. 둘 다 나중에 reflection이 고칠 수 있다.
- **검증.** GPT-4o로 WebArena-Lite 165개 task를 풀 때 금지와 점수 계산을 프로그램으로 실행하면 57.9%를 풀었다. 같은 구조화 record를 주고 모델이 직접 적용하도록 지시하면 29.1%였다.
- **한계.** 모든 실험이 web task다. 틀린 record는 reflection이 고칠 때까지 맞는 action을 막는다. Label을 일부러 뒤집자 success rate는 23.3%에서 시작해 세 번째 round에 88.3%가 됐고, 깨끗한 memory에서는 100%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 전에 실패한 action이 둘인데 왜 하나만 금지될까

논문이 예로 드는 것은 쇼핑 task다. 지시는 “I want to buy a snack that costs $20 or less”, 곧 20달러 이하의 간식을 사는 것이다. Agent는 간식 카테고리 페이지에 있다. $18, $12, $25짜리 간식 세 개가 보이고 가격 filter는 설정되지 않았다. WebArena의 기본 browser action을 쓰는 GPT-4o 또는 GPT-5 base agent가 다음에 할 일을 제안한다. 그림의 candidate는 네 개다. 가격 filter 설정(a1), 콘텐츠 클릭(a2), $25 간식 선택(a3), 다른 카테고리 살펴보기(a4)다. 실험에서는 proposer를 한 번 호출해 candidate 다섯 개를 받는다. [Fig. 2](https://arxiv.org/pdf/2612.38570v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7) · [부록 A.6](https://arxiv.org/pdf/2612.38570v1#page=18)

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="ko" %}

Memory에는 실행한 step마다 *record* 하나가 남는다. Record는 page state, task, action, return, 0 또는 1인 admissibility label로 이루어진다. 같은 LLM으로 만든 parser가 state와 task를 type이 붙은 entity, relation, predicate로 바꾸므로 이 task는 가격이 $20 이하인 간식이 된다. 여기서 중요한 record는 세 개다. 예전에 $50 이하의 T-shirt를 찾던 task에서 가격 filter 설정은 성공했고 콘텐츠 클릭은 실패했다. 지금과 똑같은 간식 context에서는 $25 간식 선택이 실패했다. [§3.2](https://arxiv.org/pdf/2612.38570v1#page=5) · [부록 D](https://arxiv.org/pdf/2612.38570v1#page=24)

Gate가 먼저 실행된다. Constraint program은 candidate마다 action이 같고 parsing한 context가 똑같은 record를 모아 label을 곱한다. 0이 하나라도 있으면 그 candidate는 빠지므로 $25 간식 선택이 제외된다. 콘텐츠 클릭도 실패한 적이 있지만 T-shirt context에서였다. Gate는 그 record를 읽지 않으므로 a2는 남는다. 대응하는 record가 없는 candidate는 통과한다. 통과한 candidate가 하나도 없으면 MemAP는 모델에게 새 제안을 받아 gate를 다시 적용한다. 여기서는 a1, a2, a4가 남는다. [§3.3](https://arxiv.org/pdf/2612.38570v1#page=5) · [Eq. 5](https://arxiv.org/pdf/2612.38570v1#page=6)

T-shirt record는 더 느슨한 경로로 판단에 들어온다. *Transferability graph*는 parsing한 context 사이에서 경험이 얼마나 잘 옮겨지는지를 0에서 1 사이의 weight로 저장한다. 같은 “price ≤” predicate 아래에서 clothing entity의 경험을 food entity로 옮기는 경우가 그 예다. Retrieval program은 현재 context와의 weight가 threshold τ<sub>sim</sub> 이상인 record를 모두 가져온다. 남은 candidate마다 value program은 그 action을 쓴 retrieved record의 weight × return을 평균하고, novelty program은 그 record들의 weight 평균에 음수 부호를 붙인다. Retrieved record가 하나도 없는 action은 두 점수가 모두 0이다. 그림의 값은 a1이 0.85와 −0.95, a2가 0.22와 −0.84, a4가 0.32와 −0.40이다. [§3.2](https://arxiv.org/pdf/2612.38570v1#page=5) · [§3.3](https://arxiv.org/pdf/2612.38570v1#page=6)

둘째 threshold τ<sub>R</sub>이 어느 점수를 쓸지 정한다. 가장 높은 value가 τ<sub>R</sub> 이상이면 agent는 그 action을 실행한다. 그림에서는 a1이 뽑혀 browser가 최대 가격을 $20로 설정한다. 그렇지 않으면 novelty가 가장 높은 candidate, 곧 가져온 경험이 가장 적게 다룬 action을 실행한다. 이 점수라면 −0.40인 a4가 된다(수식에 따른 필자의 해석이며, 그림은 이 분기를 “favor less-covered actions”라고만 표시한다). 콘텐츠 클릭의 예전 실패는 금지로 이어지지 않았다. a2의 value를 0.22로 남겼을 뿐이다.

| Program | 읽는 record | 출력 | 판단에서의 역할 |
| --- | --- | --- | --- |
| Constraint, F<sub>C</sub> | Action이 같고 parsing한 context가 똑같은 record | Label의 곱, 대응하는 record가 없으면 1 | 0이면 candidate를 제외 |
| Retrieval, F<sub>R</sub> | Memory 전체 | Transfer weight가 τ<sub>sim</sub> 이상인 record | 두 점수의 근거를 공급 |
| Value, F<sub>V</sub> | Action이 같은 retrieved record | Weight × return의 평균, 없으면 0 | 가장 높은 value가 τ<sub>R</sub> 이상일 때 action을 선택 |
| Novelty, F<sub>N</sub> | Action이 같은 retrieved record | Weight 평균의 음수, 없으면 0 | 그렇지 않을 때 action을 선택 |

그림의 점수는 설명을 위한 예시다. 쇼핑몰 관리자 사이트에서 기록된 실제 판단에서는 candidate 다섯 개가 0.379에서 0.571 사이의 value를 받았고, 가장 높은 value가 당시의 τ<sub>R</sub>을 넘어 그 action이 실행됐다. 논문은 두 threshold의 값과 graph의 초기 weight를 적지 않았다. [부록 F](https://arxiv.org/pdf/2612.38570v1#page=29) · [Table 20](https://arxiv.org/pdf/2612.38570v1#page=30)

### Label은 누가 쓰는가

이 과정에서 학습되는 모델은 없다. Trajectory가 끝날 때마다 reflection LLM이 trace, retrieved record, 결과를 받는다. 새 record를 쓰고, return과 admissibility label을 부여하거나 고치고, graph weight를 갱신하고, 두 threshold를 조정한다. 프로그램의 정의는 바뀌지 않는다. 저자들은 return과 label을 “agent-assigned assessments”라고 부르며, 관측된 action 결과, 기록된 observation, tool 응답, task 단위 결과를 근거로 삼는다고 설명한다. 그 task 단위 결과가 benchmark evaluator의 판정인지 agent의 판단인지는 논문에 나오지 않는다. [§3.4](https://arxiv.org/pdf/2612.38570v1#page=6)

Record는 페이지가 달라도 대조할 수 있어야 하므로 action의 대상은 숫자로 된 element ID가 아니라 accessible name과 주변 페이지 구조로 표현한다. Parser, proposer, reflection agent는 같은 backbone을 쓴다. GPT-4o로 WebArena-Lite를 풀 때 task 하나에 평균적으로 proposer 호출 6.9회, parsing 호출 2.8회, reflection 호출 2.5회가 든다. [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7) · [부록 A.6](https://arxiv.org/pdf/2612.38570v1#page=18) · [부록 A.7](https://arxiv.org/pdf/2612.38570v1#page=19)

논문에는 parser prompt만 실려 있고 reflection과 proposer의 prompt는 없다. 공개 repository의 commit c30da5a(2026-12-25 확인)는 framework만 담았다고 밝히며, 함수 본문은 `NotImplementedError`를 낸다. 파일 목록에는 planner, verifier로 쓰는 page-state predicate, step 결과를 판정하는 LLM judge도 있는데 3절은 이 부분들을 설명하지 않는다. [부록 E](https://arxiv.org/pdf/2612.38570v1#page=28) · [Repository README](https://github.com/MemoryAsProgram/MemAP-code/tree/c30da5aa2668f9790bd46799d3d1e87df8f710ef)

### 금지가 틀렸다면 어떻게 되는가

Candidate를 빼는 gate는 정답도 뺄 수 있다. 저자들은 MemAP가 이미 풀었던 WebArena shopping task 60개와 record 322개짜리 memory로 이를 시험한다. 그중 한 task는 “What is the price range of teeth grinding mouth guard in the One Stop Market?”다. 결정적인 step은 검색어를 입력한 뒤 Search를 클릭하는 것이다. 저자들은 이 클릭에 저장된 label을 admissible에서 inadmissible로 뒤집는다. Round 1에서 gate는 맞는 클릭을 거부하고 task는 실패한다. [부록 A.10](https://arxiv.org/pdf/2612.38570v1#page=20)

Task가 끝나면 reflection은 거부된 candidate와 그것을 거부한 record를 함께 받는다. 그 record에 저장된 observation에는 같은 클릭으로 검색 결과가 열린 장면이 있고, 현재 observation에는 검색어가 이미 입력돼 있다. Reflection은 label을 되돌린다. Round 2에서 클릭은 gate를 통과하고 task는 성공한다. 모든 제외에는 원인이 된 record 하나가 연결돼 있어 틀린 금지를 찾아 되돌릴 수 있다. 다만 그 금지가 처음 적용된 task는 잃는다. [부록 A.10](https://arxiv.org/pdf/2612.38570v1#page=22)

## 검증 결과

실험은 모두 web browser에서 이루어진다. WebArena는 sandbox로 띄운 shopping, 쇼핑몰 관리자, Reddit, GitLab, map 사이트의 task와 여러 사이트를 오가는 task를 합쳐 812개다. Evaluator는 database record, URL parameter, 페이지 element 같은 최종 상태를 확인해 성공 또는 실패를 돌려준다. WebArena-Lite는 ablation과 비용 측정에 쓴 165개 task다. 따로 적지 않으면 GPT-4o 결과다. [§4.1](https://arxiv.org/pdf/2612.38570v1#page=7)

### 같은 record를 읽게 할 때와 실행할 때

구성요소를 빼면 모델이 받는 정보도 함께 줄어들므로 저자들은 정보를 그대로 두는 대조 실험을 추가했다. 같은 165개 task에서 빈 memory로 시작하고 나머지 구성요소를 모두 공유한 채, 프로그램이 쓰는 구조화 정보를 LLM에게 주고 같은 연산을 수행하라고 지시한다. Gate의 경우 적용되는 constraint를 proposer prompt에 hard rule로 넣는다. 점수의 경우 LLM이 candidate별 retrieved record의 outcome과 transfer weight, 정확한 scoring 규칙과 exploit·explore 규칙을 받아 순위를 돌려준다. [부록 A.9](https://arxiv.org/pdf/2612.38570v1#page=20)

| WebArena-Lite · GPT-4o | Gate를 적용하는 쪽 | 점수를 적용하는 쪽 | Success rate | 제외 대상 action을 실행한 비율 |
| --- | --- | --- | ---: | ---: |
| Memory 없음 | — | — | 11.5% | — |
| Memory as Context: experience와 candidate를 prompt에 제공 | — | — | 22.7% | 보고되지 않음 |
| 구조화 record와 규칙을 context에 제공 | LLM | LLM | 29.1% | 6.3% |
| Gate만 context에서 적용 | LLM | Program | 33.9% | 5.7% |
| 점수만 context에서 적용 | Program | LLM | 50.3% | 0 |
| 전체 MemAP | Program | Program | 57.9% | 0 |

마지막 열은 constraint가 적용된 판단 가운데 제외 대상 action을 실행한 비율이다. Constraint가 적용된 것은 agent가 행동한 state의 54.8%였다. LLM이 점수를 매길 때 1순위는 95.9%의 판단에서 프로그램과 같았지만, exploit과 explore 중 어느 쪽을 택할지는 85.8%에서만 같았다. [Table 13](https://arxiv.org/pdf/2612.38570v1#page=20) · [Table 3](https://arxiv.org/pdf/2612.38570v1#page=9)

Task, 모델, record, 규칙을 고정하고 두 연산을 prompt에서 프로그램으로 옮기자 success rate가 29.1%에서 57.9%로 약 두 배가 됐다. Gate만 프로그램으로 실행하면 50.3%, 점수만 실행하면 33.9%이므로 이득의 대부분은 gate에서 나온다. Memory as Context 행은 모델이 읽는 정보의 형식까지 바뀌므로, 제목의 주장을 뒷받침하는 것은 이 대조 실험이다. SEEK는 simulation의 로봇 조작에서 시도 사이에 무엇을 넘길지라는 이웃한 질문을 다뤘다. [Evidence만 넘기면 57.3점, procedure만 넘기면 47.5점, 둘 다 넘기면 70.4점이었다](/paper/p/2611.33915/). 여기서는 넘기는 정보를 고정하고 그것을 누가 적용하는지만 바꾼다.

이 결과의 범위를 정하는 점이 세 가지 있다(필자의 판단). 첫째, gate를 context에서 적용한 33.9%는 gate를 아예 뺀 MemAP의 34.5%와 비슷하다. 그런데 지시를 받은 모델이 규칙을 어긴 것은 constraint가 적용된 판단의 5.7%, 전체 판단의 약 3%뿐이다(0.548 × 0.057, 필자의 계산). 저자들은 기록된 실패를 반복한 탓이라고 설명하지만 위반과 실패한 task를 task 단위로 연결한 결과는 보고하지 않았고, proposer prompt에 들어간 규칙은 candidate 목록 자체를 바꿀 수 있다. 둘째, 57.9%는 165개 task의 정수 개수에 대응하지 않는다. 95개면 57.6%, 96개면 58.2%다(필자의 계산). Ablation 표에는 실행 횟수와 편차도 없다. 셋째, 이 대조 실험은 GPT-4o로만 했다. [Table 12](https://arxiv.org/pdf/2612.38570v1#page=19)

### 금지의 범위는 얼마나 좁아야 하는가

| WebArena-Lite · GPT-4o | Success rate |
| --- | ---: |
| Gate와 점수 모두 사용, 전체 MemAP | 57.9% |
| Gate만 사용 | 40.9% |
| 점수만 사용 | 34.5% |
| 둘 다 없음 | 27.3% |
| 둘 다 없이, 전에 실패한 action을 page 단위로 모두 금지 | 18.2% |

Page 단위 금지는 task와 상관없이 같은 페이지에서 실패한 적이 있는 action을 action type과 target element로 대조해 막는다. 이 방식은 두 프로그램을 모두 뺀 변형보다도 낮았다. 한 task에서 실패한 action이 그 action이 필요한 이후 task에서도 계속 막히기 때문이다. 간식 예에서는 반대로 gate가 다른 context에 기록된 실패를 무시했다. 둘 다 없는 변형에 비해 gate는 혼자서 13.6%p, 점수는 혼자서 7.2%p를 더하고 둘을 함께 쓰면 30.6%p를 더한다. Evolution을 끄면 33.5%인데, 논문은 이 변형을 한 번은 record가 계속 쌓이는 것으로, 한 번은 record도 고정한 것으로 설명한다. [§4.4](https://arxiv.org/pdf/2612.38570v1#page=9) · [Table 12](https://arxiv.org/pdf/2612.38570v1#page=19)

### 기록된 실패가 반복을 막는가

이 probe는 판단을 하나씩 다시 실행한다. 저자들은 MemAP의 GitLab library에서 click이나 hover가 모든 record에서 실패한 context를 모았다. Decision point는 62개이고 기록된 실패는 95건이다. 각 지점에서 agent는 proposer의 candidate에 기록된 실패를 더한 목록에서 고른다. 모든 방법이 그 context의 record 전부를 받고, GPT-4o를 쓰고, 다섯 번씩 답한다. Repeated-error rate는 선택이 기록된 실패에 해당한 비율이다. Prior-conflict 17개 지점은 memory 없는 agent가 다섯 번 중 세 번 이상 기록된 실패를 고르는 곳이다. [부록 A.3](https://arxiv.org/pdf/2612.38570v1#page=16)

| 같은 context, candidate 목록, record | Record가 선택에 반영되는 경로 | 전체 62개 지점 | Prior-conflict 17개 지점 |
| --- | --- | ---: | ---: |
| Memory 없음 | 사용하지 않음 | 0.268 [0.165, 0.381] | 0.965 [0.906, 1.000] |
| A-MEM | Prompt 안의 텍스트, LLM이 선택 | 0.106 [0.042, 0.184] | 0.306 [0.118, 0.506] |
| NesyProAct | 기록된 실패를 LLM repair step에 전달 | 0.042 [0.017, 0.067] | 0.153 [0.059, 0.247] |
| MemAP | Gate와 value program으로 compile | 0.003 [0.000, 0.010] | 0.012 [0.000, 0.035] |

대괄호는 decision point에 대한 95% bootstrap 구간이다. 62개 지점에서 다섯 번씩이면 선택은 310회이고 그중 85회가 conflict 지점이다. MemAP의 비율은 반복 1회, NesyProAct의 비율은 두 열 모두 13회, A-MEM의 비율은 33회와 26회에 해당한다(필자의 계산). Page state, candidate 목록, record가 모든 방법에서 같으므로 차이는 record가 선택에 반영되는 경로에서 나온다. 이 probe는 task success를 재지 않으며, decision point와 실패 label은 MemAP가 쌓은 memory에서 나왔다. 논문은 gate가 deterministic하다고 하면서 이 1회의 반복이 왜 생겼는지는 설명하지 않는다. [Table 5](https://arxiv.org/pdf/2612.38570v1#page=16)

### 전체 benchmark와 각 수치의 출처

| WebArena · 812개 task | Backbone | 경험을 재사용하는 형태 | 평균 success rate | 수치의 출처 |
| --- | --- | --- | ---: | --- |
| A-MEM | GPT-4o | 서로 연결된 텍스트 note를 context에 제공 | 27.7% | 저자들이 다시 실행 |
| ASI | GPT-4o | Trajectory에서 유도한 skill | 29.4% | 저자들이 다시 실행 |
| AWM | GPT-4o | 재사용 가능한 workflow | 35.5% | 인용한 논문 |
| NesyProAct | GPT-4o | Predicate를 검사하는 skill | 58.2% | 인용한 논문 |
| MemAP | GPT-4o | 실행되는 step record | 61.9%, 세 번 실행 61.7 ± 0.1 | 이 논문 |
| MemAP | GPT-5 | 실행되는 step record | 68.7%, 세 번 실행 68.4 ± 0.8 | 이 논문 |

저자들이 자신의 GPT-4o 설정으로 다시 실행한 것은 A-MEM과 ASI뿐이다. 나머지 baseline 수치는 인용한 논문이 원래 설정에서 보고한 값이다. 따라서 61.9% 대 58.2%인 NesyProAct와의 차이는 서로 다른 논문 사이의 비교다. NesyProAct는 이 논문과 저자 세 명이 겹치는 이전 시스템이다. MemAP는 여섯 domain 중 다섯에서 앞서고 Reddit에서는 77.4% 대 85.8%로 뒤진다. 저자들은 이 예외를 보고하되 원인을 설명하지는 않는다. 두 시스템을 저자들이 직접 측정한 WebArena-Lite에서는 MemAP가 task당 LLM 호출 12.2회와 33.44초로 57.9%, NesyProAct가 20.3회와 61.19초로 44.2%다. [Table 1](https://arxiv.org/pdf/2612.38570v1#page=8) · [Table 6](https://arxiv.org/pdf/2612.38570v1#page=17) · [Table 8](https://arxiv.org/pdf/2612.38570v1#page=18)

### Memory를 만든 실행 밖에서의 가치

Benchmark 실행에서 MemAP는 채점되는 task를 풀면서 memory를 쌓고, task 순서와 시작 시점의 memory는 논문에 나오지 않는다. 저장된 경험과 그것을 쓰는 실행을 분리한 시험은 세 가지다.

| GPT-4o로 한 시험 | 고정한 것 | 결과 |
| --- | --- | --- |
| WebArena 사이트 다섯 곳, 사이트당 15회: source task 다섯 개를 푼 뒤 held-out task 다섯 개 | Target task 다섯 개를 source memory가 있을 때와 없을 때 실행. 두 조건 모두 memory를 계속 쌓음 | Success rate가 다섯 사이트 모두에서 2.7–5.4%p 올랐다(필자의 계산). 상대 향상의 평균은 10.7%다. [Table 4](https://arxiv.org/pdf/2612.38570v1#page=14) |
| 실제 Amazon 39개 task와 Target 36개 task, 로그인 없음 | WebArena-Lite Shopping에서 쌓은 source memory | Amazon: memory 없음 5.1%, A-MEM 15.4%, NesyProAct 12.8%, MemAP 25.6%. Target: 13.9%, 11.1%, 13.9%, 19.4%. [Table 2](https://arxiv.org/pdf/2612.38570v1#page=9) |
| Online-Mind2Web, 실제 사이트 136곳의 300개 task, WebJudge로 채점 | 빈 memory로 시작 | ASI 16.0%, NesyProAct 27.0%, MemAP 32.3%, baseline은 인용한 값. [Table 17](https://arxiv.org/pdf/2612.38570v1#page=23) |

첫째 시험에서 사이트마다 조건별 평가가 75회이므로 향상은 사이트당 task 2–4개이고, 전체로는 375회 중 149회에서 163회로 14회다(필자의 계산). Amazon의 네 비율은 39개 중 2, 6, 5, 10개이고 Target은 36개 중 5, 4, 5, 7개다(필자의 계산). 논문은 75개 task를 모두 싣지만 성공을 어떻게 판정했는지는 설명하지 않는다. RUA-Arena는 이 분리를 benchmark의 규칙으로 삼는다. [Held-out 시험 전에 agent의 코드와 memory를 동결했고, 연습으로 늘어난 성공은 36개 중 6개였다](/paper/p/2612.37516/). [부록 A.1](https://arxiv.org/pdf/2612.38570v1#page=14) · [§4.3](https://arxiv.org/pdf/2612.38570v1#page=9) · [부록 G](https://arxiv.org/pdf/2612.38570v1#page=32)

### 수천 개 중에서 맞는 record 찾기

{% assign growth = page.figures[2] %}{% include paper-figure.html figure=growth lang="ko" %}

Retrieval은 action 선택과 분리해 시험한다. WebArena shopping task 184개에서 뽑은 query step 44개마다 annotator 두 명이, 후보를 어느 retriever가 냈는지 모르는 채로 가장 *borrowable*한 이전 경험을 표시했다. Entity가 다르거나 trajectory가 실패했더라도 절차가 그대로 통하는 경험이 기준이다. “find the nearest McDonald’s to the airport”의 정답은 “find the nearest Starbucks to the school”이고, “find the farthest McDonald’s to the airport”는 정답이 아니다. Experience가 59개에서 2,325개로 늘 때 Hit@5는 MemAP가 0.98에서 0.84로, dense retriever가 0.80에서 0.51로, A-MEM이 0.77에서 0.42로 내려갔다. 전체 agent에서 structural retrieval을 embedding retrieval로 바꾸면 WebArena-Lite success rate가 57.9%에서 31.8%로 떨어진다. 정답 기준이 entity보다 절차의 일치를 요구하고 typed 표현은 바로 그 일치를 찾도록 설계됐다는 점, query가 한 사이트에서 나왔다는 점은 감안해야 한다. TreeHarness는 모의 주방에서 같은 민감도를 보고한다. [Task와 step type이 맞는 record는 10분 내 success rate를 47%에서 65%로 올렸고 무작위 record는 23%로 낮췄다](/paper/p/2612.34417/). [부록 A.2](https://arxiv.org/pdf/2612.38570v1#page=15) · [Table 3](https://arxiv.org/pdf/2612.38570v1#page=9)

### 틀린 record의 비용

Mouth guard task는 poisoning 실험의 critical decision 86개 가운데 하나다. 조건마다 그 판단들에서 한 가지 값을 오염시키고, 두 agent가 같은 60개 task를 round 사이에 memory를 유지한 채 세 round 실행한다. [부록 A.10](https://arxiv.org/pdf/2612.38570v1#page=20)

| 오염시킨 값 | Reflection 없음, round 1 → 3 | 전체 MemAP, round 1 → 3 |
| --- | ---: | ---: |
| 없음, 깨끗한 memory | 91.7% → 90.0% | 98.3% → 100.0% |
| Admissibility label을 뒤집음 | 6.7% → 6.7% | 23.3% → 88.3% |
| Return을 뒤집음 | 13.3% → 30.0% | 48.3% → 90.0% |
| Parsing한 context의 entity마다 predicate 하나를 삭제 | 80.0% → 81.7% | 86.7% → 96.7% |
| Entity type을 무작위로 교체 | 75.0% → 66.7% | 83.3% → 95.0% |
| Transfer weight를 반전 | 51.7% → 53.3% | 61.7% → 90.0% |

틀린 label의 피해가 가장 크다. Label을 뒤집으면 MemAP는 round 1에 60개 중 14개, round 3에 53개를 풀었고 깨끗한 memory에서는 60개를 풀었다(필자의 계산). 그동안 reflection은 오염된 label의 89.5%를 고쳤다. 수정의 단서는 같은 task를 다시 실행하는 데서 나온다. 평소 실행에서는 shopping task 100개에서 annotator들이 task당 0.30건의 오류를 찾았고 그중 0.11건이 틀린 admissibility label이었다. 이 실험에서 주입한 오류는 task당 1.43건이다. [Table 14](https://arxiv.org/pdf/2612.38570v1#page=21) · [Table 16](https://arxiv.org/pdf/2612.38570v1#page=22)

## 추가 분석

이 논문이 겨냥하는 곳은 기억과 행동 사이의 한 단계다. 실패 기록을 읽은 모델도 그 action을 다시 고를 수 있다. 가져갈 설계는 record 저장소 하나를 두 용도로 나눈 점이다. 똑같은 context에서의 실패는 action을 제외하고 원인이 된 record를 가리킨다. 그 밖의 경험은 점수만 움직인다. ReSkill은 실패에서 나온 수정을 반대 순서로 다룬다. [수정한 skill은 전체 task의 paired comparison에서 현재 프로그램을 이겨야 채택된다](/paper/p/2611.10510/). MemAP의 record는 즉시 적용되고 나중에 고쳐진다.

**한계(저자).** 평가는 web task에 머물고, symbolic interface를 다른 환경으로 넓히는 일은 남아 있다. 틀린 record는 reflection이 고칠 때까지 맞는 action을 제외할 수 있고, 오염된 memory에서의 회복은 깨끗한 memory 수준에 못 미친다. [§5](https://arxiv.org/pdf/2612.38570v1#page=10) · [부록 A.10](https://arxiv.org/pdf/2612.38570v1#page=22)

**한계(필자의 판단).** Threshold 값, graph의 초기 weight, reflection prompt, benchmark 실행의 task 순서가 보고되지 않았고 공개 코드에는 구현이 없다. 812개 task 결과를 아직 독립적으로 재현할 수 없다. Reflection이 쓰는 task 단위 결과의 출처도 적혀 있지 않다. 그것이 evaluator의 판정이라면 뒤의 task는 앞 task의 채점 결과에서 배우는 셈이다.

**확인 제안.** Gate를 context에서 적용한 실행에서 165개 task마다 제외 대상 action이 실행됐는지 기록하고, 위반이 있던 task와 없던 task의 success rate를 비교한다. 위반이 없는 task가 전체 MemAP 수준으로 성공한다면 33.9%와 57.9%의 차이는 규칙 위반에서 나온 것이다. 그렇지 않다면 바뀐 proposer prompt 자체가 success rate를 낮추고 있다.
