---
layout: paper-brief
nav_exclude: true
section: paper
title: "Clarification Timing under a Fixed Search Budget"
description: "When should a search agent ask its clarifying question? On 792 AmbigNQ questions with four searches, Onset reports success of 0.446 asking first and 0.429 asking late."
paper_id: arxiv:2612.41080
permalink: /paper/p/2612.41080/
comment_id: paper-2612.41080
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Zhimei Chen", "Mu Chen"]
affiliations: ["Independent Researcher", "Mohamed bin Zayed University of Artificial Intelligence"]
venue: "arXiv preprint (cs.IR, cs.CL) · WSDM 2027 DeepSearch oral (PDF p. 1 footnote)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41080v1
aliases: ["Onset"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41080v1
summary: "Under a shared prior, searching shows which readings of an ambiguous request can be answered and not which one the user means. On 792 AmbigNQ questions with four searches, a yes/no question asked before the first search reached a success of 0.446, and the same question asked after three searches reached 0.429."
summary_ko: "Agent와 사용자가 같은 prior를 가지면 검색은 모호한 요청의 어느 reading에 답할 수 있는지만 보여 주고 사용자가 어느 것을 뜻했는지는 알려 주지 않는다. AmbigNQ test 질문 792개에서 검색 네 번을 쓸 때 yes/no 질문을 첫 검색 전에 하면 success가 0.446, 검색 세 번 뒤에 하면 0.429였다."
paper_format: analysis
paper_tags: [domain.nlp, contribution.empirical-analysis, artifact.evaluation-protocol, collection.cross-field]
featured_tags: [collection.cross-field, taskgen.retrieval, contribution.empirical-analysis, artifact.evaluation-protocol, probe.controlled-ablation]
conditions:
  - label: "VoI question at start, half or late · uniform shared prior, free question · 792 AmbigNQ test questions, budgets of 1 to 8 searches"
    source: "§§3.1–3.4, 4.1–4.3, Table 1, Fig. 3a"
    tags: [taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, protocol.automated-scoring, probe.controlled-ablation, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, datasource.internet-data, collectionmethod.human-annotation, resourcerole.evaluation-source, exposure.held-out, evalcoverage.single-task-evaluation]
  - label: "No question · same prior, search rule and budget"
    source: "§§3.3, 4.1, Table 1"
    tags: [methodrole.baseline, taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Foresight bound and intent oracle · references that no agent can deploy"
    source: "§§3.3, 4.3, Tables 1 and 3"
    tags: [ablation.oracle-state, taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, protocol.automated-scoring, metric.success-rate]
  - label: "Fixed, IG and VoI question selection · start and late questions at four searches"
    source: "§4.5, Table 1"
    tags: [methodrole.ablation, probe.controlled-ablation, auditoutcome.negative-result, taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Exploratory subgroups by number of readings · K = 2 (391 questions), K = 3 (215), K ≥ 4 (186)"
    source: "§4.4, Table 3, Fig. 3b"
    tags: [probe.controlled-ablation, auditoutcome.ranking-reversal, taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Sensitivity · question costs one search, Zipf prior, 10% answer noise"
    source: "§§3.4, 4.5, Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, auditoutcome.sensitivity, taskgen.retrieval, evalenv.software-benchmark, protocol.offline-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Oscars best-actor question · three readings, eight searches, question first or after seven searches"
    source: "§1, Fig. 1, §3.4, Fig. 2"
    tags: [protocol.qualitative-demo, taskgen.retrieval, evalenv.software-benchmark]
figures:
  - image: /paper/p/2612.41080/images/onset-question-timing.png
    alt:
      en: "Two timelines for one Oscars question with readings 2017, 2016 and 2015. The upper one asks before eight searches on 2017, and the lower one spreads seven searches over the readings before asking."
      ko: "Reading이 2017, 2016, 2015인 Oscars 질문 하나의 두 timeline. 위는 질문한 뒤 검색을 2017에만 쓰고, 아래는 검색 일곱 번을 세 reading에 나눠 쓴 뒤 질문한다."
    caption:
      en: "Rows are readings and each magnifier is one search. In the upper panel the sixth search on 2017 finds evidence. In the lower panel the arrow at search 4 marks a 2017 search that surfaces evidence for 2015, and the single search after the question misses."
      ko: "행은 reading, 돋보기 하나는 검색 한 번이다. 위 panel에서는 2017에 대한 여섯 번째 검색에서 evidence가 나온다. 아래 panel의 4번 검색에 붙은 화살표는 2017 검색에서 2015의 evidence가 나왔음을 뜻하고, 질문 뒤에 남은 검색 한 번은 evidence를 찾지 못한다."
    locator: "Fig. 1"
    source: "https://arxiv.org/html/2612.41080v1#S0.F1"
  - image: /paper/p/2612.41080/images/onset-protocol.png
    alt:
      en: "Three panels: readings with a prior of 1/3 and the result page on which each has evidence, a search timeline with start, half and late marks, and a table of outcomes for each hidden intent."
      ko: "세 panel. Prior가 1/3인 reading과 각 reading의 evidence가 나오는 결과 page, start·half·late가 표시된 검색 timeline, 숨은 intent별 결과표."
    caption:
      en: "Read from left to right. Dark squares mark the result page on which the query of each reading shows evidence, red lines mark the three moments of asking, and the table scores every possible intent, giving 2/3 for start and 1/3 for late."
      ko: "왼쪽부터 읽는다. 짙은 칸은 각 reading의 query가 evidence를 내놓는 결과 page, 빨간 선은 질문하는 세 시점이다. 오른쪽 표는 가능한 intent를 모두 채점해 start 2/3, late 1/3을 얻는다."
    locator: "Fig. 2"
    source: "https://arxiv.org/html/2612.41080v1#S1.F2"
  - image: /paper/p/2612.41080/images/onset-timing-results.png
    alt:
      en: "Left: success against search budget for no question, a late question, a start question and the intent oracle. Right: success of asking at half minus asking at the start for questions with two, three, and four or more readings."
      ko: "왼쪽은 질문 없음, late 질문, start 질문, intent oracle의 budget별 success. 오른쪽은 reading이 두 개, 세 개, 네 개 이상인 질문에서 half 질문과 start 질문의 success 차이."
    caption:
      en: "On the left, the start and late curves close in on each other as the budget grows, and both stay far above the curve without a question. On the right, only the line for four or more readings rises above zero, and its interval clears zero only at eight searches."
      ko: "왼쪽에서는 budget이 커질수록 start와 late 곡선이 가까워지고 둘 다 질문 없음 곡선보다 훨씬 위에 있다. 오른쪽에서는 reading이 네 개 이상인 선만 0 위로 올라가고, 구간이 0을 벗어나는 곳은 검색 여덟 번뿐이다."
    locator: "Fig. 3"
    source: "https://arxiv.org/html/2612.41080v1#S4.F3"
---

## At a Glance

- **Problem.** When a request has several readings, a deep search agent can ask its clarifying question before the first search or after a round of exploration. The second choice presumes that what it finds will make the question better informed, and end-to-end benchmarks cannot test this because the moment of asking changes together with the model, the wording and the number of searches.
- **Contribution.** Onset is a controlled protocol that moves one yes/no question along a fixed search budget. The prior, the search rule and the total budget stay the same, so a difference in success comes from when the agent asks or which question it picks.
- **Novelty.** The experiment contains no language model and no human. Rule-based policies run on real ambiguous questions and real web-search snippets, and every hidden intent and both answers are enumerated, so each score is an exact expectation per question.
- **Evidence.** On 792 AmbigNQ test questions with four searches, a question at the start raised success from 0.283 to 0.446. The same question after three searches reached 0.429, a paired loss of 0.016 with a 95% interval of 0.008 to 0.025.
- **Limitation.** The agent is handed the readings, their prior and their queries, and an oracle answers truthfully. With a free question and a uniform prior the loss was no longer detectable at eight searches, and at that budget an exploratory subgroup with four or more readings did better asking halfway.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Eight searches, three readings, one question

The running example is a real test question, “Who won the best actor award for the Oscars?” The paper calls each candidate interpretation a *reading* and the one the user holds the *intent*. This question has three readings, one each for the 2017, 2016 and 2015 ceremonies, and here the user means 2017. The agent starts with a prior of 1/3 on each reading, which it shares with the user. It may run eight searches and ask one yes/no question. A search names a reading and returns the next page of five results for the query of that reading, which an annotator wrote. A reading has *evidence* once any retrieved snippet contains one of its gold answers. The episode succeeds only if the agent commits to the intent and holds evidence for it. [§1](https://arxiv.org/html/2612.41080v1#S1) · [§3.1](https://arxiv.org/html/2612.41080v1#S3.SS1)

Follow the agent that asks first. Before any search it asks whether the user means 2017, and the answer is yes. All weight moves to 2017, so every search goes to that query. Pages one to five return no snippet with the answer. Page six does, the evidence flag is set, and searching stops because the only reading with positive weight now has evidence. Two searches stay unspent. The agent commits to 2017 with evidence and the episode succeeds. [Fig. 1a](https://arxiv.org/html/2612.41080v1#S0.F1) · [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

Now follow the agent that explores first and asks after seven searches. Without an answer its weights stay at 1/3 each. The shared rule sends the next search to the reading with the largest product of weight and hazard among the readings that still lack evidence. The hazard h(n), estimated on 329 validation questions, is the chance that a query first surfaces its own evidence on the page that follows n pages already read. It is 0.397 for a first page and 0.126 for a second, so with equal weights an unread first page always wins over a second page. Searches one to three therefore read the first page for 2017, 2016 and 2015, in the order the figure shows, and none of them finds evidence. The fourth search reads a second page for 2017 and returns a snippet that contains the 2015 answer. Onset lets a search for one reading surface evidence for another, so 2015 now has evidence and the rule stops searching it. Searches five to seven alternate between 2016 and 2017 and find nothing. [Fig. 1b](https://arxiv.org/html/2612.41080v1#S0.F1) · [§3.3, Eq. 2](https://arxiv.org/html/2612.41080v1#S3.E2) · [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2)

After seven searches the agent has read three pages each for 2017 and 2016 and one for 2015. It holds evidence only for 2015, the reading the user never meant. Now it asks, and it learns that the intent is 2017, exactly what the first agent learned before searching. One search is left. It reads the fourth page for 2017, the evidence sits on the sixth, and the search misses. The agent knows the intent and has no evidence for it, so the episode fails. [Fig. 1b](https://arxiv.org/html/2612.41080v1#S0.F1) · [§1](https://arxiv.org/html/2612.41080v1#S1)

Onset does not score only the branch in which the user means 2017. It takes every reading in turn as the hidden intent, weights it by the prior and averages. Figure 2 gives the three outcomes for this question. If the intent is 2016, both timings fail, because the 2016 query shows no evidence on any of its eight pages. If the intent is 2015, both succeed. The start agent hears no to its 2017 question, turns to the other two readings and reaches the 2015 evidence, which that query shows on its second page. The late agent already holds it. The paper reports only these outcomes, and the path for 2015 is my reconstruction from the stated rules. The start question therefore succeeds for two of three equally likely intents and the late question for one, an expected success of 2/3 against 1/3. [Fig. 2](https://arxiv.org/html/2612.41080v1#S1.F2) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4)

The seven exploratory searches did tell the agent something. They showed that 2015 can be answered from this corpus and that three pages were not enough for 2017 or 2016. None of that says which ceremony the user has in mind. When the agent and the user share one prior, retrieved evidence shows which readings are answerable and carries no signal about the user. Exploration can then improve a question only through answerability, and it pays with the budget that has to find the evidence. Gulati et al. had isolated timing for long-horizon task agents, where a late clarification wastes actions that were already executed. Search is a different case, since exploring is expected to improve the question itself. [§1](https://arxiv.org/html/2612.41080v1#S1)

### What stays fixed and what moves

{% assign protocol_figure = page.figures[1] %}{% include paper-figure.html figure=protocol_figure lang="en" %}

Onset turns this example into three stages: episode construction, budgeted policies and exact evaluation. The table separates what every policy shares from what the experiment varies. [§3](https://arxiv.org/html/2612.41080v1#S3) · [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2) · [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

| Element | Setting in Onset |
| --- | --- |
| Questions | AmbigNQ development questions whose first multi-answer annotation has two to six readings, 1,121 in total. A hash of the question identifier splits them into 329 validation and 792 test questions |
| Readings in the test set | 2,289 readings, 2.89 per question on average. 391 questions have two readings, 215 have three and 186 have four or more |
| Corpus and retriever | 156,956 distinct title and snippet pairs that the AmbigNQ annotators received from a web search engine, ranked by BM25 with untuned default parameters (k1 = 0.9, b = 0.4). Each reading has eight pages of five results |
| Evidence | A normalized gold answer string of the reading occurs in a retrieved snippet |
| Shared by every policy | The prior over readings, the search rule, the commit rule and the total budget B |
| Varied | When the question is asked (start, half or late) and which subset of readings it names (Fixed, IG or VoI) |
| References | No question, an intent oracle that knows the intent, and a foresight bound that knows which queries will surface evidence |

Evidence is scarce in this corpus. The query of a reading surfaces its own evidence on the first page for 36.6% of the 2,289 test readings and within eight pages for 54.6%. A reading without evidence in its top 40 results counts as a failure under every policy, which bounds all of them and makes the budget matter. The validation questions serve one purpose, estimating the hazard. [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2)

A question names a subset of the readings, and the oracle answers yes exactly when the intent is in it. Fixed asks about the single most probable reading. IG picks the subset whose answer is most uncertain, by maximizing the binary entropy of the total weight in the subset. VoI maximizes the expected value of the decision that follows. For each possible answer it takes the best remaining reading, scored by its posterior weight times the chance that its evidence turns up within the searches left, and averages over the two answers. That chance is 1 when the evidence is already in hand and is otherwise built from the hazard. VoI is the only rule that uses what earlier searches revealed. The foresight bound swaps the estimated chance for the truth about whether the query will surface evidence in the searches left, which no deployable agent knows. [§3.3, Eq. 3](https://arxiv.org/html/2612.41080v1#S3.E3)

Timing has three settings. Start asks before any search, half asks after half of the searches, rounded down, and late asks when one search is left. With four searches, half means after two and late after three. A policy asks earlier if no useful search remains. The question is free in the main setting, and in a sensitivity setting it costs one search. [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

Scoring is exact. For each question Onset enumerates all K intents and both answers and weights every trajectory by its probability, so sampling the user adds no noise. Success needs the right reading together with its evidence. The paper also reports its two parts: intent accuracy, whether the committed reading is the intent, and coverage, whether evidence for the intent was retrieved. The only randomness left is the choice of questions, so the 95% intervals come from 2,000 paired bootstrap resamples of questions, and an interval that contains zero is reported as inconclusive. Every policy is a deterministic rule, and the whole study runs on a CPU in a few minutes. [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4) · [§3.1, Eq. 1](https://arxiv.org/html/2612.41080v1#S3.E1)

## Findings

### One answer against more searching

The main comparison is an offline, exact computation on the 792 AmbigNQ test questions with a uniform prior and a free question. Each cell is a mean over those questions. The first four columns give success at each budget B, and the last three describe the run with four searches. [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

| Policy | Success, B = 1 | B = 2 | B = 4 | B = 8 | Intent accuracy (B = 4) | Coverage (B = 4) | Searches used (B = 4) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No question | 0.234 | 0.260 | 0.283 | 0.303 | 0.389 | 0.471 | 3.51 |
| VoI question at start | 0.336 | 0.393 | 0.446 | 0.477 | 0.779 | 0.502 | 2.93 |
| VoI question at half | 0.336 | 0.376 | 0.434 | 0.477 | 0.779 | 0.481 | 3.16 |
| VoI question late | 0.336 | 0.376 | 0.429 | 0.471 | 0.779 | 0.475 | 3.34 |
| Foresight bound (reference) | 0.341 | 0.402 | 0.455 | 0.485 | 0.779 | 0.503 | 2.92 |
| Intent oracle (reference) | 0.381 | 0.456 | 0.520 | 0.558 | 1.000 | 0.520 | 2.67 |

By the timing definitions, the three timings are the same policy when there is one search, and half and late coincide when there are two, which is why those cells repeat.

One yes/no answer is worth more than any amount of extra searching in the tested range. Without a question, going from one search to eight lifts success from 0.234 to 0.303. With a question at the start, a single search already reaches 0.336. At four searches the paired gain over no question is 0.162, with a 95% interval of 0.147 to 0.177. The asking agent also stops sooner and uses 2.93 of its four searches against 3.51. The intent oracle reaches 0.520 at the same budget, so one binary answer closes about two thirds of the gap between no question and full knowledge of the intent. The authors assign the remainder to questions with three or more readings. [§4.1](https://arxiv.org/html/2612.41080v1#S4.SS1)

### Where a late question loses

Delaying the question lowers mean success at every budget from two to six searches. At four searches VoI scores 0.446 at the start, 0.434 at half and 0.429 late, and the paired loss of the late question is 0.016, with an interval of 0.008 to 0.025. Set against the gain of 0.162, the late question still keeps about nine tenths of what asking buys (my calculation). [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2)

Table 1 shows where the loss comes from. Intent accuracy is 0.779 for every asking policy, whatever the rule or the moment, against 0.389 without a question. The reason is a short identity. Under a uniform prior over K readings, a truthful answer about a subset of s readings leaves a uniform posterior on the side that holds the intent. The intent lies in the subset with probability s/K and is then picked with probability 1/s. It lies outside with probability (K − s)/K and is then picked with probability 1/(K − s). Each product is 1/K, and the sum is 2/K for any subset and any moment of asking. The whole effect of timing therefore sits in coverage, which falls from 0.502 to 0.475 at four searches because exploratory searches go to readings that the answer later rules out. The Oscars trace showed the same thing in one question: both agents learned the intent, and only one of them had the evidence. [§4.3, Eq. 4](https://arxiv.org/html/2612.41080v1#S4.E4) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

In Table 1 the late agent ends with a coverage of 0.475, barely above the 0.471 of the agent that never asks. On my reading, a late question repairs the choice of reading and leaves the evidence almost where blind search had put it.

A late question also spends more of the budget. The shared rule stops once every reading that is still possible has evidence, and an early answer shrinks that set. At eight searches the start question uses 5.14 searches on average, the late question 6.29 and the agent without a question 6.46. [§4.3](https://arxiv.org/html/2612.41080v1#S4.SS3)

Could smarter exploration pay for itself? The foresight bound measures the most that knowledge of answerability could return. An agent that knows in advance which queries will surface evidence gains 0.009 over the start question at four searches, 0.455 against 0.446, and no more than 0.009 at any budget. That is less than the 0.016 a late question costs. For questions with two readings the bound is exactly zero, since both possible questions are equivalent. [§4.3](https://arxiv.org/html/2612.41080v1#S4.SS3) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

The mean also hides how few questions are involved. At four searches the two timings have identical expected success on 89.4% of the test questions. The start question is better on 6.9% and the late question on 3.7%, which is about 708, 55 and 29 of the 792 questions (my calculation). [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2)

Exact counting over hidden cases is also how [Wang measured an observation that arrives one command late in a two-command insertion task](/paper/p/2612.18240/). There an observation before the first command reached 61 of 64 cases, the same observation one command later reached 33, and acting blind reached 32, because 28 of the 32 layouts needed incompatible first moves in their two possible worlds. In Onset a blind search only uses up budget, and the late answer keeps most of the gain. The contrast between a wasted action and an irreversible one is my reading across two different tasks.

### When the order fades or flips

{% assign results_figure = page.figures[2] %}{% include paper-figure.html figure=results_figure lang="en" %}

The advantage of asking first shrinks as the budget grows. At eight searches the difference between start and late is 0.006 with an interval of −0.001 to 0.013. The interval contains zero, so the authors call the comparison inconclusive and do not claim that the two timings are equivalent. Table 2 repeats the comparison under three changes, one at a time: the question costs one search, the prior follows a Zipf law over annotation order, or the oracle flips its answer with probability 0.1 and the agent applies Bayes’ rule with the known flip rate. [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4) · [Table 2](https://arxiv.org/html/2612.41080v1#S4.T2)

| Setting | B | No question | Start | Late | Start − late (95% interval) |
| --- | --- | --- | --- | --- | --- |
| Uniform prior, free question | 4 | 0.283 | 0.446 | 0.429 | +0.016 (0.008 to 0.025) |
| Uniform prior, free question | 8 | 0.303 | 0.477 | 0.471 | +0.006 (−0.001 to 0.013) |
| Question costs one search | 4 | 0.283 | 0.423 | 0.409 | +0.014 (0.006 to 0.022) |
| Question costs one search | 8 | 0.303 | 0.473 | 0.463 | +0.009 (0.002 to 0.017) |
| Zipf prior over annotation order | 4 | 0.380 | 0.509 | 0.486 | +0.022 (0.014 to 0.032) |
| Zipf prior over annotation order | 8 | 0.412 | 0.547 | 0.536 | +0.010 (0.003 to 0.018) |
| 10% answer noise | 4 | 0.283 | 0.408 | 0.401 | +0.007 (0.002 to 0.013) |
| 10% answer noise | 8 | 0.303 | 0.441 | 0.439 | +0.003 (−0.002 to 0.008) |

When the question costs one search or the prior is Zipf, the loss of a late question stays detectable at eight searches, at 0.009 and 0.010, so the inconclusive result is specific to the main setting. With noisy answers the loss at four searches shrinks to 0.007, and at eight searches its interval contains zero. Paying for the question does not change the case for asking. From a budget of two, a question that costs one search still beats no question, 0.336 against 0.260, a paired gain of 0.076 with an interval of 0.063 to 0.089. With a budget of one the question leaves no search, and success is zero against 0.234. [§4.5](https://arxiv.org/html/2612.41080v1#S4.SS5)

The number of readings K changes the order itself. Table 3 splits the test questions by K under the main setting. [§4.4](https://arxiv.org/html/2612.41080v1#S4.SS4) · [Table 3](https://arxiv.org/html/2612.41080v1#S4.T3)

| Readings (questions) | B | No question | Start | Half | Late | Foresight bound | Intent oracle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K = 2 (391) | 4 | 0.368 | 0.552 | 0.536 | 0.531 | 0.552 | 0.552 |
| K = 2 (391) | 8 | 0.390 | 0.586 | 0.582 | 0.575 | 0.586 | 0.586 |
| K = 3 (215) | 4 | 0.236 | 0.397 | 0.391 | 0.381 | 0.411 | 0.507 |
| K = 3 (215) | 8 | 0.256 | 0.436 | 0.426 | 0.423 | 0.442 | 0.557 |
| K ≥ 4 (186) | 4 | 0.160 | 0.277 | 0.269 | 0.271 | 0.300 | 0.467 |
| K ≥ 4 (186) | 8 | 0.176 | 0.298 | 0.314 | 0.308 | 0.322 | 0.500 |

With two readings one answer settles the intent. The start question equals the intent oracle, 0.552 at four searches, and the late question loses 0.022, with an interval of 0.009 to 0.036, because every earlier search on the other reading was wasted. With four or more readings one binary answer leaves several candidates, and the agent has to hedge after the question anyway. At eight searches the question asked at half reaches 0.314 against 0.298 for the start question, a paired gain of 0.016 with an interval of 0.005 to 0.028, and the foresight gain in this group is larger, 0.024. At four searches the same group shows no such gain, 0.269 at half against 0.277 at the start, and the interval drawn in Fig. 3b includes zero. The authors ran this split after the main comparison and did not correct for multiple comparisons, so they report it as exploratory. [§4.4](https://arxiv.org/html/2612.41080v1#S4.SS4) · [Fig. 3b](https://arxiv.org/html/2612.41080v1#S4.F3)

### Does a cleverer question help?

Choosing the question by information gain does not help. At the start with four searches, IG and Fixed differ by 0.003 with an interval of −0.006 to 0.001, and under a uniform prior VoI at the start picks the same single-reading question as Fixed. Selection matters slightly after exploration. For late questions at four searches VoI exceeds IG by 0.005, with an interval of 0.002 to 0.009, because only VoI uses the answerability that the searches revealed. I read the first result through the 2/K identity: under a uniform prior a question that halves the candidates and a question about one reading leave the same chance of committing to the intent. [§4.5](https://arxiv.org/html/2612.41080v1#S4.SS5) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

The authors draw three design readings, each limited to the tested conditions. When a request has two or three plausible readings and the budget is a handful of searches, the question belongs before the first search, and its wording matters less than its position. Exploring before asking is justified only when it can change what is asked, which takes many readings, enough budget to hedge afterwards and a selection rule that uses answerability, as VoI does. A question that costs one search still beats no question at every tested budget of two or more. Whether language-model agents, which must also discover the readings and phrase the question, follow the same pattern is a question Onset does not answer. [§4.6](https://arxiv.org/html/2612.41080v1#S4.SS6)

## Further Analysis

The target is a decision that agent benchmarks usually bundle with everything else, when to spend a user turn. What I would reuse is the split of success into intent accuracy and coverage, since it shows which unknown an action resolved. Before I let an agent explore first, I would ask whether exploration can move the belief that the question is about. Under a shared prior it cannot, and on the full test set the foresight bound caps what it can add at 0.009.

Asking first is not a general rule for information actions. In [Bayesian-RUA’s comparison of a speculative first-turn wrist inspection with one that waits for a failure](/paper/p/2612.22791/), with the Fast-RUA-9B planner frozen, the early look scored 60.4% on 48 clean LIBERO-PRO pairs and the gated look 68.8%, which that paper attributes to the cost of arm motion. There the information action itself consumed the task budget, while in Onset the exploration does. Reading the two together is my interpretation: the order should follow what each action costs and which unknown it can resolve.

**Limitation (authors).** The answerer is a preset oracle, and the agent is given the readings, their prior and annotator-written queries. Evidence is detected by answer-string match in short snippets ranked by BM25, and the search rule is myopic. The corpus is a static pool that includes snippets retrieved for the test questions, so evidence is probably easier to find than on the live web. The shared prior is the assumption that makes search uninformative about the intent. The paper does not test the case in which a corpus reflects how popular each reading is among users and the agent starts from a different prior, where exploration could also update that prior. All numbers come from one dataset, one corpus and one retriever. [§5](https://arxiv.org/html/2612.41080v1#S5)

**Limitation (my reading).** The reversal for many readings rests on 186 questions in a split chosen after the main comparison, and the foresight bound was also added after a first evaluation run. The paper states that a bug in the commit rule was fixed after the results were frozen and that the rerun changed only intent accuracy. Version 1 promises code and per-question results without linking a repository, so the tables cannot yet be recomputed by others. The paper also discloses that Claude wrote and ran the experiment code, analyzed the frozen results and drafted the text, which makes that release the natural check on the pipeline. [§5](https://arxiv.org/html/2612.41080v1#S5) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4)

**Proposed check.** On the same 792 test questions, draw the intent from a Zipf prior while the agent starts from a uniform one, and let the agent update its weights from how often each reading appears in the retrieved snippets. Rerun start, half and late and report intent accuracy and coverage separately. If exploring first raises intent accuracy in that setting, the presumption holds exactly where the shared-prior assumption fails.

### Related Papers

- [How CODA prices one capped expert intervention against its best later use, with a lead over Lazy-MDP on MiniGrid UnlockPickup that flips between caps of 17 and 19](/paper/p/2612.28610/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 요청에 가능한 해석(reading)이 여러 개일 때 deep search agent는 첫 검색 전에 clarifying question을 던질 수도 있고 몇 번 검색해 본 뒤에 던질 수도 있다. 뒤쪽은 먼저 찾아본 결과가 질문을 더 낫게 만든다는 전제에 기대는데, end-to-end benchmark에서는 질문 시점이 모델, 질문 문구, 검색 횟수와 함께 바뀌어 이 전제를 따로 시험할 수 없다.
- **기여.** Onset은 고정된 search budget 위에서 yes/no 질문 한 번의 위치만 옮기는 통제 protocol이다. Prior, 검색 규칙, 전체 budget이 모든 policy에서 같으므로 success의 차이는 언제 묻는지 또는 어떤 질문을 고르는지에서 나온다.
- **Novelty.** 실험에 language model도 사람도 없다. 실제 ambiguous question과 실제 web search snippet 위에서 규칙 기반 policy를 돌리고, 숨은 intent와 두 가지 답을 모두 열거해 질문마다 정확한 기댓값을 계산한다.
- **검증.** AmbigNQ test 질문 792개에서 검색 네 번을 쓸 때 처음에 질문하면 success가 0.283에서 0.446으로 올랐다. 같은 질문을 검색 세 번 뒤에 하면 0.429였고 paired 손실은 0.016(95% 구간 0.008~0.025)이다.
- **한계.** Agent는 reading 목록과 prior, query를 미리 받고 oracle이 항상 참으로 답한다. 질문이 무료이고 prior가 uniform일 때 검색 여덟 번에서는 손실을 더 이상 가려낼 수 없었고, 같은 budget에서 reading이 네 개 이상인 exploratory subgroup은 중간에 묻는 쪽이 더 좋았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 검색 여덟 번, reading 세 개, 질문 한 번

본문에서 끝까지 따라갈 예시는 실제 test 질문인 “Who won the best actor award for the Oscars?”다. 논문은 질문의 가능한 해석 하나를 *reading*, 그중 사용자가 실제로 뜻한 것을 *intent*라고 부른다. 이 질문의 reading은 2017년, 2016년, 2015년 시상식 세 개이고 여기서 사용자의 intent는 2017이다. Agent는 세 reading에 1/3씩의 prior를 두고 시작하며 사용자도 같은 prior를 따른다. Agent는 검색을 여덟 번 할 수 있고 yes/no 질문을 한 번 할 수 있다. 검색은 reading 하나를 지정해 그 reading의 query로 결과 다섯 건짜리 다음 page를 받는 일이다. Query는 annotator가 미리 써 둔 것이다. 받은 snippet 중 하나에 그 reading의 gold answer가 들어 있으면 그 reading의 *evidence*를 확보한 것으로 친다. Agent가 intent와 같은 reading을 고르고 그 evidence까지 갖고 있을 때만 success다. [§1](https://arxiv.org/html/2612.41080v1#S1) · [§3.1](https://arxiv.org/html/2612.41080v1#S3.SS1)

먼저 질문부터 하는 agent를 따라가 보자. 검색하기 전에 사용자가 2017을 뜻하는지 묻고 yes를 받는다. Weight가 모두 2017로 옮겨 가므로 검색은 전부 2017의 query로 간다. 첫째부터 다섯째 page까지는 답이 든 snippet이 없다. 여섯째 page에서 답이 나오면 evidence가 기록되고, weight가 남은 reading이 하나뿐인데 그 evidence를 확보했으므로 검색이 멈춘다. 검색 두 번은 쓰지 않고 남는다. Agent는 evidence를 가진 채 2017을 고르고 이 episode는 success다. [Fig. 1a](https://arxiv.org/html/2612.41080v1#S0.F1) · [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

이번에는 먼저 탐색하고 검색 일곱 번 뒤에 질문하는 agent다. 답을 듣지 못했으니 weight는 1/3씩 그대로다. 모든 policy가 함께 쓰는 검색 규칙은 아직 evidence가 없는 reading 가운데 weight와 hazard의 곱이 가장 큰 쪽으로 다음 검색을 보낸다. Hazard h(n)은 이미 n개 page를 읽은 query가 바로 다음 page에서 자기 reading의 evidence를 처음 내놓을 확률로, validation 질문 329개에서 추정했다. 첫 page는 0.397, 둘째 page는 0.126이다. Weight가 같다면 아직 읽지 않은 첫 page가 언제나 둘째 page보다 먼저다. 그래서 1~3번 검색은 그림에 나온 순서대로 2017, 2016, 2015의 첫 page를 읽고, 어느 것에서도 evidence가 나오지 않는다. 4번 검색은 2017의 둘째 page를 읽는데 여기서 2015의 답이 든 snippet이 나온다. Onset에서는 한 reading을 위한 검색이 다른 reading의 evidence를 찾아낼 수 있으므로 2015는 evidence를 확보한 상태가 되어 검색 대상에서 빠진다. 5~7번 검색은 2016과 2017을 번갈아 읽지만 아무것도 찾지 못한다. [Fig. 1b](https://arxiv.org/html/2612.41080v1#S0.F1) · [§3.3, 식 2](https://arxiv.org/html/2612.41080v1#S3.E2) · [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2)

일곱 번을 검색한 시점에 agent는 2017과 2016의 page를 세 개씩, 2015의 page를 하나 읽었다. 손에 든 evidence는 사용자가 뜻하지 않은 2015의 것뿐이다. 이제 질문을 하고 intent가 2017이라는 사실을 알게 된다. 첫 agent가 검색 전에 알아낸 것과 같은 내용이다. 남은 검색은 한 번이다. 이 검색은 2017의 넷째 page를 읽지만 evidence는 여섯째 page에 있어서 찾지 못한다. Agent는 intent를 알지만 그 evidence가 없으므로 이 episode는 실패다. [Fig. 1b](https://arxiv.org/html/2612.41080v1#S0.F1) · [§1](https://arxiv.org/html/2612.41080v1#S1)

Onset은 사용자가 2017을 뜻한 경우 하나만 채점하지 않는다. 각 reading을 차례로 숨은 intent로 놓고 prior로 가중해 평균한다. 이 질문의 세 결과는 Figure 2에 있다. Intent가 2016이면 두 시점 모두 실패한다. 2016의 query는 여덟 page 어디에서도 evidence를 내놓지 않기 때문이다. Intent가 2015이면 둘 다 성공한다. 처음에 묻는 agent는 2017이냐는 질문에 no를 듣고 나머지 두 reading으로 검색을 돌려 2015의 evidence에 닿는다. 2015의 query는 둘째 page에서 evidence를 내놓는다. 늦게 묻는 agent는 이미 그 evidence를 갖고 있다. 논문은 이 결과만 제시하며, 2015의 경로는 필자가 논문에 적힌 규칙으로 재구성한 것이다. 따라서 확률이 같은 세 intent 중 처음에 묻는 쪽은 두 개에서, 늦게 묻는 쪽은 한 개에서 성공하고 기대 success는 2/3 대 1/3이다. [Fig. 2](https://arxiv.org/html/2612.41080v1#S1.F2) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4)

탐색에 쓴 검색 일곱 번이 아무것도 알려 주지 않은 것은 아니다. 이 corpus에서 2015는 답할 수 있고 2017과 2016은 세 page로는 부족하다는 사실이 드러났다. 그러나 사용자가 어느 시상식을 뜻했는지는 여기서 알 수 없다. Agent와 사용자가 같은 prior를 가지면 검색으로 얻은 evidence는 어느 reading에 답할 수 있는지만 보여 주고 사용자에 관한 신호는 담지 않는다. 그러면 탐색이 질문을 개선할 통로는 answerability뿐이고, 그 대가로 나중에 evidence를 찾아야 할 budget을 쓴다. 앞서 Gulati 등은 long-horizon task agent에서 clarification 시점을 분리해 보았는데, 그 경우 늦은 clarification은 이미 실행한 action을 낭비하게 만든다. 검색에서는 탐색이 질문 자체를 낫게 하리라는 기대가 있다는 점이 다르다. [§1](https://arxiv.org/html/2612.41080v1#S1)

### 무엇을 고정하고 무엇을 바꾸는가

{% assign protocol_figure = page.figures[1] %}{% include paper-figure.html figure=protocol_figure lang="ko" %}

Onset은 이 예시를 episode 구성, budget이 정해진 policy, exact evaluation의 세 단계로 일반화한다. 아래 표는 모든 policy가 공유하는 것과 실험에서 바꾸는 것을 나눈 것이다. [§3](https://arxiv.org/html/2612.41080v1#S3) · [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2) · [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

| 항목 | Onset의 설정 |
| --- | --- |
| 질문 | AmbigNQ development set에서 첫 multi-answer annotation의 reading이 2~6개인 질문 1,121개. 질문 ID의 hash로 validation 329개와 test 792개로 나눈다 |
| Test set의 reading | 총 2,289개, 질문당 평균 2.89개. Reading이 두 개인 질문 391개, 세 개인 질문 215개, 네 개 이상인 질문 186개 |
| Corpus와 retriever | AmbigNQ annotator가 web search engine에서 받은 서로 다른 title·snippet 쌍 156,956개. 조정하지 않은 기본 parameter(k1 = 0.9, b = 0.4)의 BM25로 순위를 매긴다. Reading마다 결과 다섯 건짜리 page 여덟 개가 있다 |
| Evidence | 정규화한 gold answer 문자열이 검색된 snippet에 나타난다 |
| 모든 policy가 공유 | Reading에 대한 prior, 검색 규칙, 최종 선택 규칙, 전체 budget B |
| 바꾸는 것 | 질문 시점(start, half, late)과 질문이 지목하는 reading의 부분집합(Fixed, IG, VoI) |
| 참조 조건 | 질문 없음, intent를 아는 intent oracle, 어느 query가 evidence를 내놓을지 아는 foresight bound |

이 corpus에서 evidence는 드물다. Test reading 2,289개 중 자기 query의 첫 page에서 evidence가 나오는 비율은 36.6%, 여덟 page 안에 나오는 비율은 54.6%다. 상위 40건 안에 evidence가 없는 reading은 어느 policy에서든 실패로 처리되므로 이 비율이 모든 policy의 상한을 정하고 budget을 의미 있게 만든다. Validation 질문은 hazard를 추정하는 데만 쓴다. [§3.2](https://arxiv.org/html/2612.41080v1#S3.SS2)

질문은 reading의 부분집합 하나를 지목하고, oracle은 intent가 그 안에 있을 때만 yes라고 답한다. Fixed는 확률이 가장 높은 reading 하나를 묻는다. IG는 부분집합에 든 weight 합의 binary entropy를 최대화해 답이 가장 불확실한 질문을 고른다. VoI는 답을 들은 뒤 내릴 결정의 기대 가치를 최대화한다. 가능한 답마다 posterior weight에 남은 검색 안에 evidence가 나올 확률을 곱한 값이 가장 큰 reading을 고르고, 두 답에 대해 평균한다. 이 확률은 evidence를 이미 확보했으면 1이고 아니면 hazard로 계산한다. 이전 검색에서 드러난 정보를 쓰는 규칙은 VoI뿐이다. Foresight bound는 추정한 확률 대신 남은 검색 안에 그 query가 실제로 evidence를 내놓는지를 넣은 것으로, 실제로 배포할 수 있는 agent는 알 수 없는 값이다. [§3.3, 식 3](https://arxiv.org/html/2612.41080v1#S3.E3)

질문 시점은 세 가지다. Start는 검색 전에, half는 검색의 절반(내림)을 쓴 뒤에, late는 검색이 한 번 남았을 때 묻는다. 검색이 네 번이면 half는 두 번 뒤, late는 세 번 뒤다. 쓸모 있는 검색이 남지 않으면 그보다 일찍 묻는다. 기본 설정에서 질문은 무료이고, sensitivity 설정에서는 질문이 검색 한 번의 비용을 차지한다. [§3.3](https://arxiv.org/html/2612.41080v1#S3.SS3)

채점은 정확한 기댓값이다. Onset은 질문마다 K개의 intent와 두 가지 답을 모두 열거하고 각 trajectory를 그 확률로 가중하므로 사용자를 sampling해서 생기는 noise가 없다. Success는 맞는 reading과 그 evidence를 함께 요구한다. 논문은 이를 두 성분으로도 보고한다. Intent accuracy는 고른 reading이 intent와 같은지, coverage는 intent의 evidence를 찾았는지를 뜻한다. 남는 무작위성은 어떤 질문이 뽑혔는지뿐이어서 95% 구간은 질문 단위의 paired bootstrap 2,000회로 구하고, 0을 포함하는 구간은 inconclusive로 보고한다. 모든 policy는 결정적 규칙이며 전체 실험은 CPU에서 몇 분이면 끝난다. [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4) · [§3.1, 식 1](https://arxiv.org/html/2612.41080v1#S3.E1)

## 실험 결과

### 답 한 번과 추가 검색의 가치

주 비교는 AmbigNQ test 질문 792개에 대한 offline exact 계산이고 uniform prior와 무료 질문을 쓴다. 각 칸은 이 792개의 평균이다. 앞의 네 열은 budget B별 success이고 뒤의 세 열은 검색 네 번일 때의 값이다. [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

| Policy | Success, B = 1 | B = 2 | B = 4 | B = 8 | Intent accuracy (B = 4) | Coverage (B = 4) | 사용한 검색 수 (B = 4) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 질문 없음 | 0.234 | 0.260 | 0.283 | 0.303 | 0.389 | 0.471 | 3.51 |
| VoI 질문, start | 0.336 | 0.393 | 0.446 | 0.477 | 0.779 | 0.502 | 2.93 |
| VoI 질문, half | 0.336 | 0.376 | 0.434 | 0.477 | 0.779 | 0.481 | 3.16 |
| VoI 질문, late | 0.336 | 0.376 | 0.429 | 0.471 | 0.779 | 0.475 | 3.34 |
| Foresight bound(참조) | 0.341 | 0.402 | 0.455 | 0.485 | 0.779 | 0.503 | 2.92 |
| Intent oracle(참조) | 0.381 | 0.456 | 0.520 | 0.558 | 1.000 | 0.520 | 2.67 |

시점의 정의에 따라 검색이 한 번이면 세 시점은 같은 policy이고 두 번이면 half와 late가 같다. 해당 칸의 값이 같은 이유다.

시험한 범위에서는 yes/no 답 한 번이 검색을 아무리 늘리는 것보다 가치가 크다. 질문이 없으면 검색을 한 번에서 여덟 번으로 늘려도 success는 0.234에서 0.303으로 오르는 데 그친다. 처음에 질문하면 검색 한 번으로 이미 0.336이다. 검색 네 번에서 질문 없음 대비 paired 이득은 0.162(95% 구간 0.147~0.177)다. 질문하는 agent는 더 일찍 멈추기도 해서 검색 네 번 중 평균 2.93번을 쓰고, 질문 없는 agent는 3.51번을 쓴다. 같은 budget에서 intent oracle은 0.520이므로 binary 답 한 번이 질문 없음과 intent를 완전히 아는 경우 사이 격차의 약 3분의 2를 메운다. 저자들은 나머지 격차가 reading이 세 개 이상인 질문에서 온다고 설명한다. [§4.1](https://arxiv.org/html/2612.41080v1#S4.SS1)

### 늦은 질문이 잃는 것

질문을 늦추면 budget 2부터 6까지 모든 지점에서 평균 success가 낮아진다. 검색 네 번에서 VoI는 start 0.446, half 0.434, late 0.429이고 late 질문의 paired 손실은 0.016(구간 0.008~0.025)이다. 이득 0.162에 견주면 늦은 질문도 질문으로 얻는 몫의 약 10분의 9는 지킨다(필자의 계산). [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2)

손실이 어디서 생기는지는 Table 1에 드러난다. Intent accuracy는 규칙과 시점에 관계없이 질문하는 모든 policy에서 0.779이고 질문이 없으면 0.389다. 이유는 짧은 항등식이다. Reading K개에 대한 uniform prior에서 reading s개짜리 부분집합에 대해 참인 답을 들으면 intent가 있는 쪽의 posterior는 다시 uniform이 된다. Intent가 부분집합 안에 있을 확률은 s/K이고 그때 맞게 고를 확률은 1/s이다. 밖에 있을 확률은 (K − s)/K이고 그때 맞게 고를 확률은 1/(K − s)이다. 두 곱은 각각 1/K이고 합은 2/K로, 어떤 부분집합을 언제 묻든 같다. 그러므로 시점의 효과는 전부 coverage에 있다. 검색 네 번에서 coverage는 0.502에서 0.475로 떨어지는데, 탐색에 쓴 검색이 나중에 답으로 배제될 reading에 갔기 때문이다. Oscars 예시에서도 두 agent는 똑같이 intent를 알아냈고 evidence는 한쪽만 갖고 있었다. [§4.3, 식 4](https://arxiv.org/html/2612.41080v1#S4.E4) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

Table 1에서 늦게 묻는 agent의 coverage 0.475는 한 번도 묻지 않는 agent의 0.471을 겨우 넘는다. 필자가 보기에 늦은 질문은 어느 reading을 고를지는 바로잡지만 evidence는 답 없이 검색했을 때와 거의 같은 자리에 남겨 둔다.

늦은 질문은 budget도 더 많이 쓴다. 공유 검색 규칙은 아직 가능한 reading이 모두 evidence를 확보하면 멈추는데, 답을 일찍 들으면 그 집합이 줄어든다. 검색 여덟 번에서 평균 사용 횟수는 start 질문 5.14번, late 질문 6.29번, 질문 없음 6.46번이다. [§4.3](https://arxiv.org/html/2612.41080v1#S4.SS3)

탐색을 더 잘하면 그 비용을 메울 수 있을까. Foresight bound는 answerability를 알아서 얻을 수 있는 최대치를 잰다. 어느 query가 evidence를 내놓을지 미리 아는 agent는 검색 네 번에서 start 질문보다 0.009 높은 0.455(start 질문 0.446)를 얻고, 어느 budget에서도 이득은 0.009를 넘지 않는다. 늦은 질문이 치르는 0.016보다 작다. Reading이 두 개인 질문에서는 가능한 두 질문이 동등하므로 이 bound가 정확히 0이다. [§4.3](https://arxiv.org/html/2612.41080v1#S4.SS3) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

평균만 보면 이 차이가 얼마나 적은 질문에서 나오는지 보이지 않는다. 검색 네 번에서 두 시점의 기대 success가 같은 질문이 test 질문의 89.4%다. Start 질문이 나은 경우는 6.9%, late 질문이 나은 경우는 3.7%로 792개 중 약 708개, 55개, 29개다(필자의 계산). [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2)

숨은 경우를 전부 세어 정보가 오는 시점의 값을 재는 방식은 [명령 두 번짜리 삽입 과제에서 관측이 명령 한 번만큼 늦을 때를 전수 조사한 Wang의 연구](/paper/p/2612.18240/)와 같다. 거기서는 첫 명령 전에 관측하면 64건 중 61건, 같은 관측이 명령 한 번 뒤에 오면 33건, 관측 없이 움직이면 32건에 성공했다. 배치 32개 중 28개에서 가능한 두 세계가 서로 양립할 수 없는 첫 동작을 요구했기 때문이다. Onset에서 답 없이 한 검색은 budget만 줄이므로 늦은 답도 이득의 대부분을 지킨다. 낭비되는 action과 되돌릴 수 없는 action의 차이로 본 것은 서로 다른 두 과제를 놓고 한 필자의 해석이다.

### 순서가 흐려지거나 뒤집히는 조건

{% assign results_figure = page.figures[2] %}{% include paper-figure.html figure=results_figure lang="ko" %}

먼저 묻는 쪽의 우위는 budget이 커질수록 줄어든다. 검색 여덟 번에서 start와 late의 차이는 0.006이고 구간은 −0.001~0.013이다. 구간이 0을 포함하므로 저자들은 이 비교를 inconclusive로 적고 두 시점이 동등하다고 주장하지 않는다. Table 2는 조건을 하나씩 바꿔 같은 비교를 되풀이한다. 질문이 검색 한 번의 비용을 차지하는 경우, prior가 annotation 순서에 대한 Zipf 분포인 경우, oracle이 0.1의 확률로 답을 뒤집고 agent가 그 비율을 알고 Bayes rule을 적용하는 경우다. [§4.2](https://arxiv.org/html/2612.41080v1#S4.SS2) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4) · [Table 2](https://arxiv.org/html/2612.41080v1#S4.T2)

| 설정 | B | 질문 없음 | Start | Late | Start − late (95% 구간) |
| --- | --- | --- | --- | --- | --- |
| Uniform prior, 무료 질문 | 4 | 0.283 | 0.446 | 0.429 | +0.016 (0.008~0.025) |
| Uniform prior, 무료 질문 | 8 | 0.303 | 0.477 | 0.471 | +0.006 (−0.001~0.013) |
| 질문이 검색 한 번을 차지 | 4 | 0.283 | 0.423 | 0.409 | +0.014 (0.006~0.022) |
| 질문이 검색 한 번을 차지 | 8 | 0.303 | 0.473 | 0.463 | +0.009 (0.002~0.017) |
| Annotation 순서에 대한 Zipf prior | 4 | 0.380 | 0.509 | 0.486 | +0.022 (0.014~0.032) |
| Annotation 순서에 대한 Zipf prior | 8 | 0.412 | 0.547 | 0.536 | +0.010 (0.003~0.018) |
| 답의 10%가 noise | 4 | 0.283 | 0.408 | 0.401 | +0.007 (0.002~0.013) |
| 답의 10%가 noise | 8 | 0.303 | 0.441 | 0.439 | +0.003 (−0.002~0.008) |

질문에 비용이 있거나 prior가 Zipf이면 검색 여덟 번에서도 late 질문의 손실이 0.009와 0.010으로 남고 두 구간 모두 0을 포함하지 않는다. Inconclusive라는 결과는 기본 설정에만 해당한다. 답에 noise가 있으면 검색 네 번의 손실이 0.007로 줄고 여덟 번에서는 구간이 0을 포함한다. 질문에 비용을 매겨도 질문할 이유는 그대로다. Budget이 2일 때부터 검색 한 번을 차지하는 질문이 질문 없음을 이긴다. Budget 2에서 0.336 대 0.260이고 paired 이득은 0.076(구간 0.063~0.089)이다. Budget이 1이면 질문을 하고 나서 검색이 남지 않아 success는 0이고 질문 없음은 0.234다. [§4.5](https://arxiv.org/html/2612.41080v1#S4.SS5)

Reading의 수 K는 순서 자체를 바꾼다. Table 3은 기본 설정에서 test 질문을 K별로 나눈 결과다. [§4.4](https://arxiv.org/html/2612.41080v1#S4.SS4) · [Table 3](https://arxiv.org/html/2612.41080v1#S4.T3)

| Reading 수 (질문 수) | B | 질문 없음 | Start | Half | Late | Foresight bound | Intent oracle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K = 2 (391) | 4 | 0.368 | 0.552 | 0.536 | 0.531 | 0.552 | 0.552 |
| K = 2 (391) | 8 | 0.390 | 0.586 | 0.582 | 0.575 | 0.586 | 0.586 |
| K = 3 (215) | 4 | 0.236 | 0.397 | 0.391 | 0.381 | 0.411 | 0.507 |
| K = 3 (215) | 8 | 0.256 | 0.436 | 0.426 | 0.423 | 0.442 | 0.557 |
| K ≥ 4 (186) | 4 | 0.160 | 0.277 | 0.269 | 0.271 | 0.300 | 0.467 |
| K ≥ 4 (186) | 8 | 0.176 | 0.298 | 0.314 | 0.308 | 0.322 | 0.500 |

Reading이 두 개면 답 한 번으로 intent가 정해진다. Start 질문은 intent oracle과 같은 값(검색 네 번에서 0.552)을 얻고 late 질문은 0.022(구간 0.009~0.036)를 잃는다. 답을 듣기 전에 다른 reading에 쓴 검색이 전부 낭비되기 때문이다. Reading이 네 개 이상이면 binary 답 한 번으로는 후보가 여럿 남아 질문 뒤에도 어차피 여러 reading에 검색을 나눠야 한다. 검색 여덟 번에서 half 질문은 0.314, start 질문은 0.298이고 paired 이득은 0.016(구간 0.005~0.028)이다. 이 group에서는 foresight 이득도 0.024로 더 크다. 같은 group도 검색 네 번에서는 이런 이득이 없어 half 질문 0.269, start 질문 0.277이고 Fig. 3b에 그려진 구간은 0을 포함한다. 저자들은 이 분석을 주 비교 뒤에 수행했고 multiple comparison 보정을 하지 않았으므로 exploratory로 보고한다. [§4.4](https://arxiv.org/html/2612.41080v1#S4.SS4) · [Fig. 3b](https://arxiv.org/html/2612.41080v1#S4.F3)

### 질문을 더 정교하게 고르면 나아질까

Information gain으로 질문을 골라도 나아지지 않는다. 검색 네 번의 start 질문에서 IG와 Fixed의 차이는 0.003(구간 −0.006~0.001)이고, uniform prior에서 start 시점의 VoI는 Fixed와 같은 reading 한 개짜리 질문을 고른다. 탐색 뒤에는 선택 규칙이 조금 영향을 준다. 검색 네 번의 late 질문에서 VoI는 IG보다 0.005(구간 0.002~0.009) 높은데, 검색으로 드러난 answerability를 쓰는 규칙이 VoI뿐이기 때문이다. 필자는 첫 결과를 2/K 항등식으로 읽는다. Uniform prior에서는 후보를 절반으로 가르는 질문과 reading 하나만 묻는 질문이 intent를 맞게 고를 확률을 똑같이 남긴다. [§4.5](https://arxiv.org/html/2612.41080v1#S4.SS5) · [Table 1](https://arxiv.org/html/2612.41080v1#S3.T1)

저자들은 시험한 조건 안에서 세 가지 설계 지침을 제시한다. 그럴듯한 reading이 두세 개이고 budget이 검색 몇 번 수준이면 질문은 첫 검색 전에 두어야 하고, 질문의 문구보다 위치가 더 중요하다. 질문 전에 탐색하는 것은 탐색이 무엇을 물을지를 바꿀 수 있을 때만 정당하고, 그러려면 reading이 많고 질문 뒤에 여러 reading에 나눠 쓸 budget이 충분하며 VoI처럼 answerability를 쓰는 선택 규칙이 있어야 한다. 검색 한 번을 차지하는 질문도 시험한 budget 2 이상 전부에서 질문 없음보다 낫다. Reading을 스스로 찾아내고 질문 문구까지 만들어야 하는 language model agent도 같은 양상을 보이는지는 Onset이 답하지 않는다. [§4.6](https://arxiv.org/html/2612.41080v1#S4.SS6)

## 추가 분석

이 논문이 겨냥한 것은 agent benchmark가 보통 다른 요소와 한데 묶어 버리는 결정, 곧 사용자에게 묻는 한 번을 언제 쓸지다. 필자가 가져가고 싶은 설계는 success를 intent accuracy와 coverage로 나누는 것이다. 어떤 action이 어느 미지수를 줄였는지가 드러나기 때문이다. Agent에게 먼저 탐색하게 하기 전에 필자는 탐색이 질문이 겨냥한 belief를 움직일 수 있는지부터 묻겠다. Shared prior에서는 움직일 수 없고, 전체 test set에서 foresight bound가 정한 탐색의 추가 이득 상한은 0.009다.

먼저 묻는 것이 정보를 얻는 action 전반의 규칙은 아니다. [첫 turn에 미리 손목 카메라로 확인하는 방식과 실패한 뒤에만 확인하는 방식을 비교한 Bayesian-RUA](/paper/p/2612.22791/)에서는 Fast-RUA-9B planner를 고정했을 때 LIBERO-PRO Clean 48쌍에서 미리 확인한 쪽이 60.4%, 실패를 기다린 쪽이 68.8%였고, 그 논문의 저자들은 팔을 움직이는 비용으로 차이를 설명한다. 거기서는 정보를 얻는 action 자체가 task의 budget을 썼고 Onset에서는 탐색이 budget을 쓴다. 두 결과를 함께 읽은 것은 필자의 해석이다. 순서는 각 action의 비용과 그 action이 줄일 수 있는 미지수에 따라 정해야 한다.

**한계(저자).** 답하는 쪽은 사람이 아니라 미리 정한 oracle이고, agent는 reading과 prior, annotator가 쓴 query를 받는다. Evidence는 BM25로 순위를 매긴 짧은 snippet에서 answer 문자열이 일치하는지로 판정하고 검색 규칙은 myopic하다. Corpus는 test 질문을 위해 검색된 snippet까지 포함한 고정 pool이라 실제 web보다 evidence를 찾기 쉬울 가능성이 크다. Shared prior는 검색이 intent에 관해 아무것도 알려 주지 않게 만드는 가정이다. Corpus가 사용자들 사이에서 각 reading이 얼마나 흔한지를 반영하고 agent가 다른 prior에서 출발해 탐색이 prior도 갱신할 수 있는 경우는 논문이 시험하지 않았다. 모든 수치는 dataset 하나, corpus 하나, retriever 하나에서 나왔다. [§5](https://arxiv.org/html/2612.41080v1#S5)

**한계(필자의 판단).** Reading이 많을 때의 역전은 주 비교 뒤에 고른 분할의 질문 186개에 기대고 있고, foresight bound도 첫 평가 실행 뒤에 추가됐다. 논문은 결과를 동결한 뒤 최종 선택 규칙의 bug를 고쳐 전체 평가를 다시 돌렸고 그 결과 intent accuracy만 바뀌었다고 밝힌다. v1은 code와 질문별 결과를 공개하겠다고 하지만 repository 링크가 없어 아직 다른 사람이 표를 다시 계산할 수 없다. 논문은 Claude가 실험 code를 작성·실행하고 동결된 결과를 분석했으며 본문 초안을 썼다고도 밝히므로, 공개될 code가 이 pipeline을 확인할 자연스러운 수단이다. [§5](https://arxiv.org/html/2612.41080v1#S5) · [§3.4](https://arxiv.org/html/2612.41080v1#S3.SS4)

**확인 제안.** 같은 test 질문 792개에서 intent는 Zipf prior에서 뽑고 agent는 uniform prior에서 출발하게 한 뒤, 검색된 snippet에 각 reading이 얼마나 자주 나오는지로 weight를 갱신하게 하자. Start, half, late를 다시 돌려 intent accuracy와 coverage를 따로 보고한다. 이 설정에서 먼저 탐색한 쪽의 intent accuracy가 오른다면 논문이 시험한 전제는 shared prior 가정이 깨지는 바로 그 경우에 성립하는 것이다.

### 관련 논문

- [개입 한도가 있을 때 expert 개입 한 번의 가치를 나중에 가장 잘 썼을 때와 견주는 CODA. MiniGrid UnlockPickup에서 Lazy-MDP와의 우열이 한도 17회와 19회 사이에서 뒤집힌다](/paper/p/2612.28610/)
