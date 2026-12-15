---
layout: bilingual-post
title: "How Much Can a Better First Move Recover?"
title_ko: "첫 동작을 바꾸면 얼마나 만회할 수 있을까"
nav_exclude: true
section: work-log
date: 2026-12-15
last_modified_at: 2026-12-16
tags:
  - Korean
  - English
  - Personal Research
language: en
summary: "In a two-move puck task, I changed the physics and measured how many lost opportunities a better choice of first move could recover."
summary_ko: "퍽을 두 번 밀 수 있는 과제에서 물리 조건을 바꿔 보고, 사라진 기회 중 첫 동작을 다시 골라 되찾을 수 있는 몫을 따져 봤다."
comments: true
comment_id: "work-log-one-more-look"
permalink: /work-log/one-more-look/
---

<aside class="series-preface" markdown="1">

- **Paper examined** · [One More Look and It'll Explode: LLM-Controlled Robots Lose Reachable Goals Before They Look Again](https://arxiv.org/abs/2612.18240v2){:target="_blank" rel="noopener noreferrer"} (Ruotong Wang, arXiv v2)
- **Paper brief** · My [summary in Papers](/paper/p/2612.18240/) covers the method and experiments in v1. This follow-up starts with the four-lane task added in v2.
- **Released code** · [mikamikasuki/One-More-Look-and-It-ll-Explode](https://github.com/mikamikasuki/One-More-Look-and-It-ll-Explode/tree/108aed30df08fefbc199a97bd9abf807b4ddcaa4){:target="_blank" rel="noopener noreferrer"}. I used the author's simulator and audit code at commit `108aed3`.
- **Period** · 2026-12-15. I stopped testing the sample mean rule after this pilot. This record has not been peer reviewed.
- **Scope** · I used simulated state observations in two MuJoCo tasks, four-lane pushing and planar pushing. I made no new LLM calls and ran no hardware trials.
- **Compute** · I used the CPU of an M4 Mac mini with 32 GB of memory, running up to three processes at a time. Reproducing the two original layouts in one process took 3 minutes 27 seconds and peaked at 107 MiB of resident memory.

</aside>

## **Key Takeaways**

<aside class="content-summary" markdown="1">

I gave a robot two moves to push a puck into a goal. With the original pucks, spending the first move waiting ruled out success in all four possible worlds of one layout. When I made the pucks 50% heavier, **waiting kept a path to success open in all four worlds**. The robot could finish in a single push once it knew which lane to use.

That sounded like a reason to build a better way to pick the first move. Then I measured how much room there was to improve. On eight new layouts, a simple rule left a solution in **189 of 256** cases. Even after seeing the entire test set, the best I could do with one fixed first move per layout was **190**.

</aside>

## **Background**

### What counts as a lost opportunity?

Imagine four pucks, each on its own straight track. A Panda arm can push one puck at a time. Some tracks have a stop just short of the goal. The arm gets two commands, and the position of the stops is hidden when it picks the first one.

Suppose I push the puck in lane 1. After the push, I learn that lane 1 is blocked. I can see a perfectly good route down lane 3. If getting there takes two pushes, the information came one move too late.

Wang's [four-lane experiment in v2](https://arxiv.org/pdf/2612.18240v2#page=6){:target="_blank" rel="noopener noreferrer"} lets me ask exactly when this happens. Each layout has four possible arrangements of stops, called **worlds**. I give them equal probability. In mechanism B, each world blocks a different lane. In C, the first two worlds leave all lanes open. The last two block opposite pairs of lanes.

I make a table with one row per first command and one column per world. A cell gets a **1** if the first command already succeeds or at least one second command can finish the job. I give the second decision as much information as it needs. A 1 tells me a solution exists. An LLM could still miss it.

- **P** is the fraction of worlds with a 1 anywhere in their column. This is how often I could succeed if I knew the world from the start.
- **W** is the fraction of 1s in the best row. This is how often I could succeed if I had to act once before learning the world.

### What does the guarantee cover?

Give each row a nonnegative weight. For every solvable column, add the weights of the rows that have a 1 in that column. Require each sum to reach at least 1. The smallest possible total weight of all rows is the **fractional cover number**, τ\*. For a fixed table with P above zero, [Theorem 1](https://arxiv.org/pdf/2612.18240v2#page=5){:target="_blank" rel="noopener noreferrer"} gives **W ≥ P / τ\***.

In B, a forward push in each lane keeps three worlds open. Put weight 1/3 on one such push per lane. Each world gets exactly 1, at a total cost of 4/3. No row covers more than three worlds, so I can't do better. In C, the last two worlds need different lanes, which brings the cost up to 2. The bound is 75% in B and 50% in C. The actual best row covers **75% in both**.

My question was how much I could trust a table built yesterday if the pucks, the stops or the feedback changed today.

## **Experiments at a Glance**

| Question | What I ran |
| --- | --- |
| Can I reproduce the table? | Two original layouts, 20 first commands and 20 continuations per world |
| Which physical changes affect the table? | Nine single-factor changes per original layout |
| Can I pick a better first move? | Two development layouts and eight held-out layouts with smaller margins and four commands |
| What if the second observation is poor? | A separate two-axis task with four layouts and 135 goals per layout |

## **1. A heavier puck made waiting viable**

I started with B-F1 and C-F1 from [Appendix J.1](https://arxiv.org/pdf/2612.18240v2#page=30){:target="_blank" rel="noopener noreferrer"}. The 20 commands include forward pushes of 35, 42 and 49 mm, a 32 mm retraction in each lane, three off-center pushes and a wait at home. Each command lasts 2.51 simulated seconds. At the end of either command, a puck must be at least 62 mm deep and moving at no more than 1 mm/s. Once it succeeds, it keeps the win.

I reran **3,200 command pairs**. There were 171 winning pairs in each layout. All 160 table cells matched the published predictions, and the eight files of simulated outcomes matched the released files byte for byte. The replay took 207 seconds in one process, with peak resident memory of 107 MiB, using MuJoCo 3.17.0 and the Panda assets from robosuite 1.5.2.

The [author’s perturbation check](https://arxiv.org/pdf/2612.18240v2#page=30) combined a 2 mm stop shift with 10% more guide friction on B-F3 and C-F3. I varied one factor at a time. For each cell I stopped as soon as I found a solution, trying all 20 continuations before recording a failure. The puck extends 10 mm ahead of its center, and the stop extends 5 mm toward it. For the puck's center to reach 62 mm, I expected the stop's center to need **62 + 10 + 5 = 77 mm** of clearance.

| Change from the original | Cells changed in B-F1 / 80 | Cells changed in C-F1 / 80 |
| --- | ---: | ---: |
| Stops moved back 8 or 10 mm, separately | 0 | 0 |
| 11 mm | 8 | 4 |
| 12 mm | 15 | 12 |
| 13 mm | 15 | 15 |
| Guide friction ×0.7 or ×1.5, separately | 0 | 0 |
| Puck mass ×0.7 | 0 | 0 |
| Puck mass ×1.5 | 24 | 33 |

Every change was a gain. In the original and five stop-only conditions, a simple test got **960 of 960 cells** right. Was it a forward push, and was that lane's stop at least 77 mm away? On C-F1 at +11 mm, only the four forward commands in lane 3 worked in every world. The lowest-numbered command among the 15 commands tied for first place on the original layout still covered just three worlds.

I hadn't expected mass to matter nearly as much. With 1.5 times the mass on C-F1, I could wait, learn the world and use the long push in lane 3 in worlds 1, 2 and 4, or lane 4 in world 3. Waiting itself revealed nothing. This calculation grants me the world identity after the first move.

![Settled depth rises from 55.35 to 64.38 mm as mass increases. The two integration steps disagree at 1.4 times the mass.](/work-log/images/one_more_look_mass.png)
*One 49 mm push in lane 4, B-F1, world 1. I repeated the push at two different integration step sizes, keeping the control period fixed.*
{: .figure-caption}

I had to fix my own check here. I had assumed a single push could never succeed. I reran both heavy-puck layouts counting a win at either command boundary. Then I halved the integration step. At 1.5 times the mass the puck still cleared the goal, reaching 64.10 mm. At 1.4 times it went from **62.054 to 61.774 mm**. Even the yes-or-no answer depended on the integration step near the boundary. I would hesitate to predict where a real puck would stop from this sweep.

## **2. Why did a smaller cover come with a lower success rate?**

I wanted to see what happened closer to the 77 mm boundary. I moved the near stops to 72–77 mm and the far ones to 77–82 mm. To try every pair of moves on many layouts, I kept one forward command per lane. On half the evaluation layouts every stroke was 35 mm. On the other half I randomly assigned 28, 29, 30 and 31 mm to the lanes. Each half included two B and two C layouts.

I used two separate layouts to try one error at a time. For each of the eight evaluation layouts, I drew six sets of errors for choosing a command and eight fresh sets for testing it.

- Each lane's stop shifted independently by up to 3 mm.
- Guide friction and mass each ranged from 0.7 to 1.5 times their nominal values.
- The tool could be off by 8 mm sideways. I added up to 2 mm of bias to the rounded depth the controller saw. I scored success using the true state.

These were independent uniform draws, held fixed across worlds and both commands within a trial. I chose the ranges to stress the system. I had no measurements of real sensor noise.

For each cell I took the deepest settled position I could reach across all continuations and both command boundaries, then subtracted 62 mm. A margin of −0.5 mm means even the best attempt fell half a millimeter short. A margin of +0.5 mm means it just made it.

![The fraction of cells that changed fell from 42.9% within 1 mm to zero at 3 mm or more.](/work-log/images/one_more_look_margin.png)
*I grouped cells by the absolute value of their original margin. Orange shows a lost solution and blue a newly available one. Both use all cells in that group as the denominator.*
{: .figure-caption}

Of 1,024 cell comparisons, **107 lost a solution and 51 gained one**. Within 1 mm of the threshold, 103 of 240 cells changed. At least 3 mm away, none of 384 changed.

The fractional cover number fell in 29 of the 64 test tables, rose in 10 and stayed the same in 25. Does a smaller cover number mean the robot is better off? One layout shows why I need to check P as well.

![On layout 7, three of four worlds lose every solution. The remaining world can be covered by pushing lane 1 or 3.](/work-log/images/one_more_look_tables.png)
*Evaluation layout 7. The same four strokes, 31, 29, 30 and 28 mm, before and after one draw of errors. Each row is a first move and each column a world.*
{: .figure-caption}

On the left, all four worlds are solvable. Covering them costs 3/2, and the best row covers three. On the right, the cost falls to 1 because **only world 4 remains solvable**. The best row now covers one world out of four.

In a follow-up check, two test tables fell below the original layout's 66.7% lower bound, at 25% and 50%. Both came from this layout. I reran the original and those two draws at 1 ms. All 48 cells stayed the same. Recomputing P and τ\* for each test table satisfied the theorem in **all 64**. The mistake would have been to carry over a bound after changing its inputs.

## **3. How much could a better first move recover?**

Before looking at the test draws, I chose **one first command per layout**. The second move could still depend on both the world and the realized errors. Each first move therefore had 32 chances to keep a solution open, eight draws times four worlds.

My candidate rule was to pick the lane that worked most often across the six selection draws and four worlds. I compared it with a rule that broke ties in the original table by the largest minimum margin among the worlds each tied move could solve. I also tried protecting the worst world. For each lane, I counted how many of the six draws it survived in each world, took the lowest of those four counts, then chose the lane with the highest minimum.

On the first layout, lane 4 scored **6, 6, 6, 0** across the four worlds. Lane 3 scored **4, 3, 4, 6**. The sample mean favored lane 4 by a single win, 18 to 17. Protecting the worst world favored lane 3 because it never scored below 3. On the fresh draws, lane 3 won **27 to 20**.

![Eight layouts with 32 cases each. The worst-world rule matches the hindsight best on seven layouts and misses by one on the eighth.](/work-log/images/one_more_look_choices.png)
*Each row is one layout. B and C identify the stop mechanism. Blue marks a match with the best fixed first move chosen after seeing all 32 cases in that row.*
{: .figure-caption}

For comparison, I let a planner see the actual errors **before** it picked a lane, while keeping the world hidden. That planner scored 208/256, or 81.25%. The last column below measures the gap to that planner. I broke remaining ties by the lowest lane number, using the higher total first for ties between worst-case scores.

| How I chose the first move | Solution kept open | Gap in percentage points |
| --- | ---: | ---: |
| Best nominal row, ties by lane number | 69.14% | 12.11 |
| Best nominal row, uniform random tie break | 64.65% | 16.60 |
| Best nominal row, ties by margin | 67.97% | 13.28 |
| Highest sample mean | 71.48% | 9.77 |
| Best score in the worst world | **73.83%** | **7.42** |
| Best score under the worst error draw | 71.09% | 10.16 |
| Randomized mix optimized for the worst world | 68.95% | 12.30 |
| Best fixed move in hindsight | 74.22% | 7.03 |

### Where did the other 67 cases go?

Starting from the 189 cases the worst-world rule kept open, I counted what would be needed to recover the rest.

- **1** more case was available by picking a better fixed move on the same layouts. That takes the total to 190.
- **18** more were available if the first move could depend on the actual errors. That gets to 208.
- **37** more were available if the robot also knew the world before acting. That gets to 245.
- **11** were unsolvable with any pair in the menu.

I computed these differences by comparing the rule with the best fixed score, then giving the planner more information one step at a time. They put a ceiling on the score on these exact draws. In particular, a smarter way to rank the same four lanes once per layout had **one case** left to gain over the simple rule.

## **Criteria Set in Advance and Their Outcomes**

Before running the new layouts, I wrote down what would persuade me to keep working on the sample mean rule.

| Criterion | Result |
| --- | --- |
| Beat the margin rule by at least 3 percentage points | Passed, +3.52 points |
| Beat it outright on at least five of eight layouts | Fell short, three wins and five ties |
| At least match the robust alternatives | Fell short, 2.34 points behind the worst-world rule |

The sample mean lost seven cases on the first layout, gained one on the eighth and tied the worst-world rule everywhere else. Dropping one layout at a time moved the average difference from −3.13 to +0.45 percentage points. **Eight layouts** are the independent units here. I used these criteria to decide where to spend my time. I don't have the evidence to rank the rules in general.

## **4. What if the next observation tells me very little?**

Every winning pair on the new test layouts pushed the same lane twice. That made the second decision unusually easy. I tried a second task using the [two-axis scene in the same repository](https://github.com/mikamikasuki/One-More-Look-and-It-ll-Explode/blob/108aed30df08fefbc199a97bd9abf807b4ddcaa4/frame_physics/fixture.py){:target="_blank" rel="noopener noreferrer"}. Here the arm pushed a cylinder across a plane. Each axis had low or high guide friction, 0.45 or 1.70 times nominal, making four equally likely worlds.

My four opening commands were (12, 0), (12, 12), (36, 0) and (36, 36) mm, in that order for breaking ties. I tried all 16 continuations after each on four layouts, giving 1,024 command pairs across the worlds. I scored the same trajectories against 45 goal centers and square half-widths of 4, 8 and 12 mm. The puck had to settle in the square at a speed of at most 1 mm/s at either command boundary. I kept all 540 settings in the average, including 86 where no world was solvable. The low-level controller always had 1 mm feedback. I changed only what the planner could see when choosing its second command. Worlds with the same reading had to share a command.

### A case where changing the first push helps

Take a target centered at (60, 12) mm, with 12 mm of tolerance on each axis. A first command of (36, 0) puts the puck near x = 62 mm in two worlds and x = 39 mm in the other two. If I can tell which pair I'm in, I can finish with (0, 12) in the first pair and (12, 12) in the other. I win in all four.

If I get no new reading, no single continuation works in more than two worlds after that opening. I can do better by starting diagonally.

![With no new reading, starting along x reaches two worlds while a shorter diagonal opening reaches three.](/work-log/images/one_more_look_planar.png)
*Final puck centers for two command pairs in millimeters. Blue circles lie in the goal square. Orange crosses miss. On the right, two successes sit within 0.3 mm of an edge.*
{: .figure-caption}

### How often does it help?

I compared two planners. The first picked its opening assuming it would learn the world after one move. The second picked its opening knowing how much feedback it would actually get. Both then chose the best continuation allowed by the real feedback.

| Feedback after the first move | Original opening | Adapted opening |
| --- | ---: | ---: |
| World identity | 50.23% | 50.23% |
| Position on a 1 mm grid | 50.23% | 50.23% |
| Position on a 10 mm grid | 50.05% | 50.09% |
| No new reading | 39.17% | 39.81% |

On the 1 mm grid, changing the opening gained nothing. On the 10 mm grid, it gained 0.05 percentage points, computed before rounding. Even with the best opening for each condition, taking away the reading cost **10.42 percentage points**. Adapting the first move to the missing reading recovered **0.65 points** compared with keeping the original opening. That helped in 11 of 540 settings. If I resolved ties among the full-feedback openings in favor of the best one without feedback, just three settings still benefited, for an average of 0.14 points.

## **Caveats and Limitations**

The four-lane experiment gives the second move perfect information. The two-axis experiment groups worlds by what the planner can observe, but still assumes I know all four models exactly. Both use the same simulator and Panda controller. Reusing the same trajectories for 135 targets per layout gives me many questions to ask of four layouts.

The risk of planning as though uncertainty will disappear after one action is familiar from QMDP. [Koval and colleagues](https://www.ri.cmu.edu/pub_files/2015/8/koval_ijrr2015b.pdf){:target="_blank" rel="noopener noreferrer"} studied this assumption in planar contact manipulation and evaluated policies that use tactile feedback. The useful part of this exercise for me was measuring the size of the loss I could address by changing one decision.

## **Summary**

I stopped pursuing the sample mean rule here. I had measured a large change in which commands could still work, and very little room for a new rule that picks one lane per layout.

If I revisit this, I'd let the robot interrupt a push to read the state. I'd charge it for the time it spends looking and compare it with a robot that uses the same time to keep moving. The question I'd want to answer is **how early the reading has to arrive for the robot to still have a choice**.

<!-- paper:ko -->

<aside class="series-preface" markdown="1">

- **대상 논문** · [One More Look and It'll Explode: LLM-Controlled Robots Lose Reachable Goals Before They Look Again](https://arxiv.org/abs/2612.18240v2){:target="_blank" rel="noopener noreferrer"} (Ruotong Wang, arXiv v2)
- **논문 요약** · v1의 방법과 실험 근거는 Papers의 [요약 글](/paper/p/2612.18240/)에 정리했다. 이번 후속 실험은 v2에 추가된 네 레인 과제에서 시작했다.
- **공개 code** · [mikamikasuki/One-More-Look-and-It-ll-Explode](https://github.com/mikamikasuki/One-More-Look-and-It-ll-Explode/tree/108aed30df08fefbc199a97bd9abf807b4ddcaa4){:target="_blank" rel="noopener noreferrer"}. 원 논문 저자가 공개한 시뮬레이터와 검증 코드의 `108aed3` 커밋을 사용했다.
- **기간** · 2026-12-15. 표본 평균으로 첫 명령을 고르는 실험은 이번 파일럿에서 멈췄다. 동료 심사를 거치지 않은 기록이다.
- **범위** · MuJoCo에서 네 레인 밀기와 평면 밀기 두 과제를 시뮬레이션하고 퍽의 상태를 관측값으로 썼다. LLM을 새로 호출하거나 실물 로봇을 구동하지 않았다.
- **사용 자원** · 메모리 32 GB인 M4 Mac mini의 CPU에서 최대 세 프로세스를 동시에 돌렸다. 원 논문의 두 배치를 한 프로세스로 재현하는 데 3분 27초가 걸렸고, 최대 상주 메모리는 107 MiB였다.

</aside>

## **핵심 요약**

<aside class="content-summary" markdown="1">

로봇에게 퍽을 목표 지점까지 밀 기회를 두 번 줬다. 한 배치에서는 첫 번째 기회를 그냥 기다리며 보내면 가능한 네 세계 모두에서 실패가 확정됐다. 그런데 퍽을 1.5배 무겁게 하자 **처음에 기다려도 네 세계 모두에서 성공할 길이 남았다.** 어느 레인을 밀어야 하는지만 알면 한 번에 목표까지 갈 수 있게 됐다.

이 정도로 결과가 바뀐다면 첫 동작을 잘 고르는 방법을 연구해 볼 만하다고 생각했다. 그래서 얼마나 더 좋아질 수 있는지부터 재 봤다. 새로 만든 여덟 배치에서 간단한 규칙 하나가 **256가지 경우 중 189가지**에서 성공할 길을 남겼다. 시험 결과를 전부 보고 배치마다 가장 유리한 첫 동작 하나를 골라도 **190가지**였다.

</aside>

## **배경**

### 언제 기회를 잃었다고 할 수 있을까

나란한 레인 네 개에 퍽이 하나씩 놓여 있다. Panda 로봇 팔이 한 번에 퍽 하나를 밀 수 있다. 일부 레인에는 목표에 조금 못 미치는 곳에서 퍽을 가로막는 정지점이 있다. 명령은 두 번 내릴 수 있고, 첫 명령을 고를 때는 어디가 막혔는지 모른다.

1번 레인에 있는 퍽을 밀었다고 하자. 밀고 나서 보니 1번 레인이 막혀 있다. 3번 레인은 끝까지 뚫려 있는 게 잘 보인다. 그런데 3번 레인의 퍽을 목표까지 보내는 데 두 번 밀어야 한다면, 한 동작 늦게 알아챈 셈이다.

Wang이 [v2에 추가한 네 레인 실험](https://arxiv.org/pdf/2612.18240v2#page=6){:target="_blank" rel="noopener noreferrer"}에서는 이 시점을 정확히 따져 볼 수 있다. 한 배치에서 정지점을 놓는 방법이 네 가지다. 각각을 **세계**라고 부르고, 이번 실험에서는 네 세계가 똑같은 확률로 나온다고 가정했다. 기구 B에서는 세계마다 서로 다른 레인 하나가 막힌다. C에서는 앞의 두 세계는 모든 레인이 열려 있고, 뒤의 두 세계는 서로 겹치지 않게 두 레인씩 막힌다.

행에는 첫 명령을, 열에는 세계를 놓고 표를 만든다. 첫 명령으로 이미 성공했거나 남은 한 번으로 성공하는 방법이 하나라도 있으면 그 칸에 **1**을 적는다. 두 번째 명령을 고를 때는 필요한 정보를 모두 안다고 가정했다. 표에 1이 있어도 실제 LLM은 그 명령을 못 찾을 수 있다.

- **P**는 열에 1이 하나라도 있는 세계의 비율이다. 처음부터 어느 세계인지 알고 움직일 때의 최대 성공률이다.
- **W**는 1이 가장 많은 행에서 1이 차지하는 비율이다. 한 번 움직이고 나서야 어느 세계인지 알 때의 최대 성공률이다.

### 논문이 보장하는 범위

각 행에 0 이상의 가중치를 준다. 성공할 방법이 있는 열마다 1이 적힌 행들의 가중치를 더해 1 이상이 되게 한다. 이 조건을 만족하는 가장 작은 전체 가중치 합을 **분수 덮개 수**(fractional cover number)라고 하고 τ\*로 쓴다. 표가 고정돼 있고 P가 0보다 크면 논문의 [정리 1](https://arxiv.org/pdf/2612.18240v2#page=5){:target="_blank" rel="noopener noreferrer"}에 따라 **W ≥ P / τ\***가 성립한다.

B에서 레인마다 전진 명령을 하나씩 골라 각각 1/3만큼 가중치를 줘 보자. 어느 세계든 세 레인이 열려 있으니 열마다 합이 정확히 1이다. 전체 합은 4/3이다. 한 행으로 덮을 수 있는 세계가 최대 세 개라 이보다 줄일 수 없다. C에서는 뒤의 두 세계를 덮으려면 서로 다른 레인을 밀어야 해서 합이 2까지 올라간다. 따라서 논문이 보장하는 하한은 B에서 75%, C에서 50%다. 실제로 가장 좋은 행의 성공률은 **둘 다 75%**다.

내가 궁금했던 건 어제 만든 표를 오늘도 얼마나 믿을 수 있느냐였다. 퍽이 조금 다르거나 정지점이 밀려 있거나, 로봇이 읽는 위치에 오차가 있어도 괜찮을까?

## **실험 한눈에 보기**

| 질문 | 실험 |
| --- | --- |
| 공개된 표가 그대로 나올까 | 원래 배치 2개에서 세계마다 첫 명령 20개와 후속 명령 20개를 전수 실행 |
| 물리 조건이 얼마나 바뀌면 표가 달라질까 | 원래 두 배치에서 한 번에 한 요인씩 바꾼 9개 조건 |
| 첫 동작을 더 잘 고를 수 있을까 | 목표까지 여유를 줄이고 명령을 4개로 좁힌 개발용 2배치와 평가용 8배치 |
| 다음 관측이 부실하면 어떨까 | 별도 평면 밀기 과제 4배치에서 배치마다 목표 조건 135개를 평가 |

## **1. 퍽이 무거워지자 기다려도 됐다**

[부록 J.1](https://arxiv.org/pdf/2612.18240v2#page=30){:target="_blank" rel="noopener noreferrer"}의 B-F1과 C-F1부터 돌렸다. 레인마다 35, 42, 49 mm 전진과 32 mm 후퇴까지 네 가지 명령이 있다. 여기에 중심에서 옆으로 비켜 미는 명령 세 개와 제자리에서 기다리기를 더하면 모두 20개다. 한 명령은 시뮬레이션 시간으로 2.51초 걸린다. 첫 명령이나 두 번째 명령이 끝나는 순간, 퍽 하나가 깊이 62 mm 이상에 도달하고 속력이 1 mm/s 이하면 성공이다. 한 번 성공하면 다음 동작에서 벗어나도 성공으로 센다.

두 배치에서 **명령쌍 3,200개**를 새로 실행했다. 성공한 쌍은 배치마다 171개였다. 표 160칸이 저자의 예측과 모두 일치했고, 여덟 세계의 실행 결과 파일도 공개본과 바이트 단위까지 같았다. MuJoCo 3.17.0과 robosuite 1.5.2의 Panda 모델을 썼다. 재현에 한 프로세스로 207초가 걸렸고 최대 상주 메모리는 107 MiB였다.

[논문의 교란 실험](https://arxiv.org/pdf/2612.18240v2#page=30)에서는 B-F3과 C-F3에서 정지점을 2 mm 물리고 가이드 마찰을 10% 높였다. 나는 한 번에 한 요인씩 바꿨다. 각 칸에서 해법을 하나 찾으면 탐색을 멈췄고, 실패로 판정할 때는 후속 명령 20개를 모두 확인했다. 퍽 앞면은 중심에서 10 mm 앞에 있고 정지점 앞면은 중심에서 퍽 쪽으로 5 mm 나와 있다. 퍽 중심이 62 mm에 닿으려면 정지점 중심은 적어도 **62 + 10 + 5 = 77 mm**에 있어야 한다고 봤다.

| 원래 배치에서 바꾼 조건 | B-F1 변화 / 80칸 | C-F1 변화 / 80칸 |
| --- | ---: | ---: |
| 정지점을 8 mm, 10 mm씩 따로 물림 | 0 | 0 |
| 11 mm | 8 | 4 |
| 12 mm | 15 | 12 |
| 13 mm | 15 | 15 |
| 가이드 마찰 0.7배, 1.5배 각각 | 0 | 0 |
| 퍽 질량 0.7배 | 0 | 0 |
| 퍽 질량 1.5배 | 24 | 33 |

바뀐 칸은 모두 0에서 1로 바뀌었다. 원래 조건과 정지점만 옮긴 다섯 조건에서는 전진 명령인지, 해당 레인의 정지점 중심이 77 mm 이상인지 두 가지만 보면 **960칸을 전부** 맞힐 수 있었다. C-F1에서 11 mm를 물렸을 때 네 세계 모두에서 통하는 첫 명령은 3번 레인을 미는 네 개였다. 원래 공동 1위 15개 중 번호가 가장 작은 명령을 그대로 썼다면 세 세계에서만 성공할 수 있었다.

예상을 벗어난 건 질량이었다. C-F1에서 퍽을 1.5배 무겁게 하면 첫 명령으로 기다린 뒤 1·2·4번 세계에서는 3번 레인을, 3번 세계에서는 4번 레인을 49 mm 미는 명령으로 끝낼 수 있었다. 여기서 기다리는 동안 로봇이 알아낸 정보는 없다. 첫 명령 뒤 어느 세계인지 알려 준다는 가정이 있어야 가능한 선택이다.

![퍽 질량을 늘리자 한 번 밀고 멈춘 깊이가 55.35 mm에서 64.38 mm로 늘었다. 질량 1.4배에서 적분 간격에 따라 판정이 달라졌다.](/work-log/images/one_more_look_mass.png)
*B-F1의 첫 번째 세계에서 4번 레인을 49 mm 미는 명령을 한 번 실행했다. 제어 주기를 고정하고 물리 시뮬레이션의 적분 간격을 바꿔 비교했다.*
{: .figure-caption}

이 결과 때문에 내가 짠 검사 코드도 고쳤다. 한 번에 성공하는 경우는 없으리라고 가정했기 때문이다. 첫 동작에서 얻은 성공도 유지하도록 고쳐 무거운 퍽 조건 두 배치를 다시 돌렸다. 이어서 적분 간격을 절반으로 줄여 봤다. 질량 1.5배에서는 64.10 mm까지 가서 여전히 성공했다. 1.4배에서는 **62.054 mm가 61.774 mm로** 바뀌며 성공과 실패가 갈렸다. 경계에서는 계산 간격만으로도 판정이 달라졌다. 이 수치로 실제 퍽이 어디서 멈출지 예측하기는 어렵다.

## **2. 덮개 수가 작아졌는데 성공률은 왜 떨어졌을까**

정지점 중심이 77 mm에 가까울 때 어떤 일이 생기는지 보고 싶었다. 가까운 정지점 중심은 72~77 mm, 먼 정지점 중심은 77~82 mm에 다시 놓았다. 여러 배치에서 명령쌍을 빠짐없이 실행하려고 레인마다 전진 명령 하나씩만 남겼다. 평가 배치 절반에서는 네 레인을 각각 35 mm 밀고, 나머지 절반에서는 28, 29, 30, 31 mm를 레인에 하나씩 무작위로 배정했다. 두 묶음 모두 B와 C가 두 배치씩이다.

개발용 두 배치에서 오차를 하나씩 따로 줘 봤다. 별도로 만든 평가용 여덟 배치에서는 배치마다 첫 명령을 고르는 데 쓸 오차 조합 여섯 개와 검사에 쓸 새 조합 여덟 개를 뽑았다.

- 정지점은 레인마다 독립적으로 앞뒤 최대 3 mm 옮겼다.
- 가이드 마찰과 질량은 각각 원래의 0.7~1.5배로 바꿨다.
- 도구는 좌우로 최대 8 mm 어긋나게 했다. 제어기가 읽는 깊이에는 반올림 후 −2~+2 mm의 편향을 줬다. 성공 판정에는 실제 위치를 썼다.

각 값은 균등분포에서 독립적으로 뽑았다. 한 번 뽑은 오차는 네 세계와 두 명령에 공통으로 적용했다. 실물 센서의 오차 분포는 측정하지 않았다. 이 범위는 어떤 조건에서 실패하는지 알아보려고 정했다.

표의 각 칸에서 후속 명령을 전부 시도하고 각 명령이 끝나는 순간을 확인했다. 그중 속력 조건을 만족한 가장 깊은 위치에서 62 mm를 뺀 값을 **여유**로 삼았다. −0.5 mm면 아무리 잘해도 0.5 mm 모자랐고, +0.5 mm면 간신히 목표에 들어갔다는 뜻이다.

![원래 여유의 절댓값이 1 mm 미만이면 42.9%의 칸이 바뀌었고 3 mm 이상에서는 바뀐 칸이 없었다.](/work-log/images/one_more_look_margin.png)
*오차를 주기 전 여유의 절댓값으로 구간을 나눴다. 주황색은 성공할 길이 사라진 칸, 파란색은 새로 생긴 칸이다. 두 비율의 분모는 모두 해당 구간의 전체 칸 수다.*
{: .figure-caption}

1,024칸을 비교하니 **107칸에서 성공할 길이 사라졌고 51칸에서 새로 생겼다.** 경계까지 1 mm도 안 남은 구간에서는 240칸 중 103칸이 바뀌었다. 3 mm 이상 떨어진 구간에서는 384칸 중 하나도 바뀌지 않았다.

검사용 표 64개 중 분수 덮개 수가 작아진 건 29개, 커진 건 10개, 그대로인 건 25개였다. 덮개 수가 작아졌다면 로봇에게 좋은 소식일까? P를 같이 확인해야 하는 이유가 한 배치에 잘 드러났다.

![평가 배치 7의 네 세계 중 세 세계에서 모든 해법이 사라졌다. 남은 세계에서는 1번이나 3번 레인을 밀면 된다.](/work-log/images/one_more_look_tables.png)
*평가 배치 7에서 한 조합의 오차를 적용하기 전과 후다. 행은 차례로 31, 29, 30, 28 mm를 미는 첫 명령이고 열은 네 세계다.*
{: .figure-caption}

왼쪽에서는 네 세계에 모두 해법이 있다. 분수 덮개 수는 3/2이고, 가장 좋은 행으로 세 세계를 덮는다. 오른쪽에서는 덮개 수가 1로 줄었다. **처음부터 성공할 수 있는 세계가 4번 하나만 남았기 때문이다.** 가장 좋은 행을 골라도 네 세계 중 하나에서만 성공한다.

사후에 확인해 보니 원래 표에서 계산한 하한 66.7%에 미치지 못한 표가 두 개였다. 둘 다 이 배치에서 나왔고, 각각 25%와 50%였다. 원래 표와 두 조건을 1 ms 간격으로 다시 계산해도 48칸이 모두 같았다. 각 표에서 P와 τ\*를 새로 계산하면 **64개 모두** 논문의 정리를 만족했다. 오차가 생긴 뒤에도 원래 표의 하한을 그대로 가져다 쓰는 데 문제가 있었다.

## **3. 첫 동작을 바꾸면 얼마나 만회할 수 있을까**

검사용 오차를 보기 전에 **배치마다 첫 명령 하나**를 골랐다. 두 번째 명령은 어느 세계인지, 오차가 실제로 얼마인지에 따라 달리 고를 수 있다. 그러면 첫 명령 하나가 배치마다 몇 가지 경우에 성공할 길을 남기는지 셀 수 있다. 오차 조합 여덟 개에 세계 네 개를 곱해 만점은 32점이다.

내가 시험하고 싶었던 방법은 선택용 오차 여섯 조합과 네 세계를 통틀어 가장 자주 성공할 수 있었던 레인을 고르는 것이었다. 이 **표본 평균** 방식과 비교할 대상으로 두 가지를 특히 눈여겨봤다.

- **여유로 동점 깨기**는 오차를 주기 전 표에서 공동 1위인 명령들만 본다. 각 명령으로 성공 가능한 세계 중 여유가 가장 작은 값을 구한다. 이 값이 가장 큰 명령을 택한다.
- **최악의 세계 우선하기**는 각 레인이 세계마다 오차 여섯 조합 중 몇 개를 견뎠는지 센다. 네 점수 중 가장 낮은 점수를 그 레인의 점수로 삼고, 이 점수가 가장 높은 레인을 택한다.

첫 배치에서 4번 레인의 세계별 점수는 **6, 6, 6, 0**이었다. 3번 레인은 **4, 3, 4, 6**이었다. 합계는 18 대 17이라 표본 평균으로 고르면 4번 레인이다. 최악의 세계를 우선하면 아무리 낮아도 3점을 받은 3번 레인을 고른다. 새로 뽑은 오차로 검사했더니 **3번 레인이 27 대 20으로 앞섰다.**

![배치별 32가지 경우 중 성공할 길을 남긴 횟수다. 최악의 세계를 우선한 규칙은 일곱 배치에서 사후 최선과 같았고 여덟 번째 배치에서 한 건 차이가 났다.](/work-log/images/one_more_look_choices.png)
*한 행이 한 배치다. B와 C는 정지점을 놓는 방식을 나타낸다. 각 배치의 32가지 결과를 모두 보고 고른 최선의 고정 명령과 점수가 같으면 파란색으로 표시했다.*
{: .figure-caption}

비교를 위해 세계는 모르는 채 **실제 오차만 미리 알고** 그때마다 첫 레인을 고를 수 있게 해 봤다. 그러면 256가지 중 208가지, 81.25%에서 성공할 수 있었다. 아래 표의 마지막 열은 이 기준과의 차이다. 최악의 경우를 따지는 두 규칙은 동점일 때 총점이 높은 쪽을 택했다. 그래도 남는 동점은 다른 규칙과 마찬가지로 레인 번호가 작은 쪽으로 정했다.

| 첫 명령을 고르는 방법 | 성공할 길이 남은 비율 | 오차를 미리 알 때와의 차이 |
| --- | ---: | ---: |
| 원래 표의 최선, 동점이면 낮은 번호 | 69.14% | 12.11%p |
| 원래 표의 최선, 동점이면 균등 무작위 선택 | 64.65% | 16.60%p |
| 원래 표의 최선, 동점이면 여유로 결정 | 67.97% | 13.28%p |
| 표본 평균이 가장 높은 레인 | 71.48% | 9.77%p |
| 최악의 세계에서 점수가 가장 높은 레인 | **73.83%** | **7.42%p** |
| 최악의 오차 조합에서 점수가 가장 높은 레인 | 71.09% | 10.16%p |
| 최악의 세계에서 기대 점수가 최대가 되도록 레인을 확률적으로 선택 | 68.95% | 12.30%p |
| 검사 결과를 모두 보고 고른 배치별 고정 명령 | 74.22% | 7.03%p |

### 나머지 67건은 어디로 갔을까

최악의 세계를 우선한 규칙이 남긴 189건에서 출발해, 나머지를 더 얻으려면 무엇이 필요한지 세어 봤다.

- **1건**은 배치마다 고정해 둘 명령을 더 잘 고르면 얻을 수 있었다. 여기까지 190건이다.
- **18건**은 실제 오차에 따라 첫 명령을 달리 고를 수 있어야 더 얻을 수 있었다. 여기까지 208건이다.
- **37건**은 첫 동작 전에 어느 세계인지까지 알면 더 얻을 수 있었다. 여기까지 245건이다.
- **11건**은 주어진 명령을 어떻게 조합해도 성공할 수 없었다.

쓸 수 있는 정보를 한 단계씩 늘리며 얻은 최고 점수끼리 뺀 값이다. 이번에 뽑은 검사 조건에서 배치마다 같은 네 레인의 순위만 다시 매긴다면, 간단한 규칙에서 더 올릴 수 있는 점수는 **한 건**이었다.

## **미리 정해 둔 판정 기준과 결과**

새 배치를 돌리기 전, 표본 평균으로 첫 동작을 고르는 방법을 계속 연구할 조건을 적어 뒀다.

| 기준 | 결과 |
| --- | --- |
| 여유 기준보다 평균 3%p 이상 앞선다 | 통과. 3.52%p 앞섰다 |
| 8배치 중 적어도 5배치에서 여유 기준을 이긴다 | 미달. 3승 5무였다 |
| 강건성을 고려한 다른 규칙에도 밀리지 않는다 | 미달. 최악의 세계를 우선한 규칙보다 2.34%p 낮았다 |

표본 평균은 최악의 세계를 우선한 규칙보다 첫 배치에서 일곱 건 뒤졌고, 여덟 번째 배치에서 한 건 앞섰다. 나머지 여섯 배치에서는 비겼다. 배치를 하나씩 빼고 다시 계산하면 평균 차이가 −3.13%p에서 +0.45%p까지 움직였다. 여기서 독립 표본은 **배치 여덟 개**다. 다음에 어디에 시간을 쓸지 판단하는 데 이 기준을 썼다. 어느 규칙이 일반적으로 우세한지 결론 내리기에는 표본이 작다.

## **4. 다시 봐도 알 수 있는 게 별로 없다면**

네 레인 평가 배치에서 검사한 명령쌍 중 성공한 쌍은 모두 같은 레인을 두 번 밀었다. 두 번째에 무엇을 할지 정하기가 지나치게 쉬웠다. 그래서 [같은 저장소의 2축 환경](https://github.com/mikamikasuki/One-More-Look-and-It-ll-Explode/blob/108aed30df08fefbc199a97bd9abf807b4ddcaa4/frame_physics/fixture.py){:target="_blank" rel="noopener noreferrer"}에서 원통형 퍽을 평면 위로 미는 실험을 따로 했다. 이번에는 가이드 마찰을 숨겼다. x축과 y축에 각각 원래의 0.45배 또는 1.70배를 적용해 확률이 같은 네 세계를 만들었다.

첫 명령은 (12, 0), (12, 12), (36, 0), (36, 36) mm 네 개다. 동점이면 앞에 적은 순서대로 골랐다. 네 배치에서 첫 명령마다 후속 명령 16개를 모두 실행했다. 네 세계를 합치면 총 1,024쌍이다. 같은 궤적에 목표 중심 45개와 정사각형의 반폭 4, 8, 12 mm를 조합해 점수를 다시 매겼다. 두 명령 중 하나가 끝났을 때 퍽 중심이 정사각형 안에 있고 속력이 1 mm/s 이하면 성공이다. 어떤 세계에서도 성공할 수 없었던 86개를 포함해 540개 조건을 모두 평균에 넣었다. 저수준 제어기는 항상 1 mm 단위의 피드백을 받았다. 두 번째 명령을 고르는 상위 계획기가 볼 수 있는 정보만 바꿨다. 같은 관측값이 나온 세계들에서는 반드시 같은 후속 명령을 써야 한다.

### 첫 동작을 바꾸는 게 도움이 되는 예

목표 중심이 (60, 12) mm이고 각 축으로 12 mm까지 벗어나도 되는 경우를 보자. 먼저 (36, 0)만큼 밀라는 명령을 내리면 두 세계에서는 퍽이 x = 62 mm 근처에, 나머지 두 세계에서는 x = 39 mm 근처에 멈춘다. 둘 중 어디에 있는지 알면 앞의 두 세계에서는 (0, 12), 뒤의 두 세계에서는 (12, 12)만큼 밀어 네 세계 모두에서 성공한다.

새 관측이 없으면 이 첫 동작 뒤에 어떤 후속 명령 하나를 골라도 두 세계까지만 성공한다. 이때는 처음부터 대각선으로 짧게 미는 편이 낫다.

![새 관측이 없을 때 x축을 따라 먼저 밀면 두 세계, 대각선으로 먼저 밀면 세 세계에서 성공했다.](/work-log/images/one_more_look_planar.png)
*두 명령을 마친 뒤의 퍽 중심이다. 위에 적은 두 명령의 단위는 mm다. 파란 점은 목표 안에 들어왔고 주황색 가위표는 벗어났다. 오른쪽에서 성공한 세 점 중 두 점은 경계에서 0.3 mm도 떨어져 있지 않다.*
{: .figure-caption}

### 이런 경우가 얼마나 자주 있었을까

첫 번째 계획기는 한 번 밀고 나면 어느 세계인지 알게 될 것으로 기대하고 첫 동작을 정했다. 두 번째 계획기는 다음에 실제로 얼마나 볼 수 있을지 알고 첫 동작을 정했다. 두 계획기 모두 두 번째 명령은 그때 실제로 받은 정보 안에서 가장 유리한 것으로 골랐다.

| 첫 동작 뒤에 주는 정보 | 원래 첫 동작 유지 | 관측에 맞춰 다시 선택 |
| --- | ---: | ---: |
| 어느 세계인지 알려 줌 | 50.23% | 50.23% |
| 1 mm 단위 위치 | 50.23% | 50.23% |
| 10 mm 단위 위치 | 50.05% | 50.09% |
| 새 관측 없음 | 39.17% | 39.81% |

1 mm 단위로 위치를 읽을 때는 첫 동작을 다시 골라도 이익이 없었다. 10 mm 단위에서는 반올림 전 수치로 계산할 때 0.05%p를 얻었다. 각 조건에 맞게 첫 동작을 최선으로 골라도 다음 관측을 없애면 **10.42%p**를 잃었다. 관측이 없다는 사실을 미리 알고 첫 동작을 바꿔 얻은 이익은 원래 첫 동작을 유지했을 때에 비해 **0.65%p**였다. 540개 중 11개 조건에서 도움이 됐다. 완전한 관측을 기대하고 고른 공동 1위 중 관측이 없을 때 가장 유리한 명령을 쓸 수 있게 하면, 첫 동작을 바꿔야 이득인 조건은 세 개만 남았다. 평균 차이는 0.14%p였다.

## **한계**

네 레인 실험에서는 두 번째 명령을 고를 때 모든 정보를 준다. 평면 실험에서는 관측으로 구분할 수 있는 세계끼리 묶었지만, 가능한 네 세계의 물리 모델을 정확히 안다고 가정했다. 두 환경은 시뮬레이터와 Panda 제어기를 공유한다. 목표를 135개씩 돌려 가며 채점해도 실제로 새로 만든 평면 배치는 네 개다.

한 번 움직이고 나면 불확실성이 사라진다고 가정하는 데 따르는 위험은 QMDP에서도 알려진 문제다. [Koval 등](https://www.ri.cmu.edu/pub_files/2015/8/koval_ijrr2015b.pdf){:target="_blank" rel="noopener noreferrer"}은 평면 접촉 조작에서 이 가정을 다루고 촉각 피드백을 쓰는 정책도 검증했다. 이번에 내게 유용했던 건 관측이 부족해 잃은 점수 중 특정 시점의 결정 하나를 바꿔 되찾을 수 있는 몫을 따로 재 본 일이었다.

## **정리**

표본 평균으로 첫 명령을 고르는 실험은 여기서 멈췄다. 물리 조건을 바꾸니 성공할 길이 남는 명령은 꽤 달라졌다. 그래도 배치마다 레인 하나를 골라 두는 규칙을 더 다듬어 얻을 수 있는 이익은 작았다.

다시 해 본다면 퍽을 미는 도중에 멈춰서 상태를 읽을 수 있게 해 보고 싶다. 관측하는 데 쓴 시간도 동작 예산에서 빼고, 같은 시간 동안 계속 밀 수 있는 로봇과 비교해 볼 생각이다. 그때 알고 싶은 건 **얼마나 일찍 봐야 아직 다른 선택을 할 수 있느냐**다.
