---
layout: bilingual-post
title: "What Did a Third Tactile Fault Test Catch?"
title_ko: "세 번째 촉각 오류 검사로 무엇을 더 찾았을까"
nav_exclude: true
section: work-log
date: 2026-12-16
tags:
  - Korean
  - English
  - Personal Research
language: en
summary: "I used seven RoboTouch tasks to pick three of 14 tactile faults to test on the eighth. When I hid an entire policy, I missed a 65-point gap on a bottle lift."
summary_ko: "RoboTouch의 일곱 과제에서 다음 과제에 쓸 촉각 오류 세 가지를 골랐다. 정책 하나를 통째로 가리자 병 들기에서 65%p를 놓쳤다."
comments: true
comment_id: "work-log-robotouch"
permalink: /work-log/robotouch/
---

<aside class="series-preface" markdown="1">

- **Paper examined** · [RoboTouch: Benchmarking the Robustness of Visuo-Tactile Manipulation under Tactile Observation Failures](https://arxiv.org/abs/2612.24575v1){:target="_blank" rel="noopener noreferrer"} (Lei Yang et al., arXiv v1)
- **Paper brief** · My [RoboTouch summary in Papers](/paper/p/2612.24575/) covers how the authors changed the tactile images and how four policies responded.
- **Released code** · I checked the reproduction example in [yanglei18/RoboTouch](https://github.com/yanglei18/RoboTouch/tree/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b){:target="_blank" rel="noopener noreferrer"} at commit `e0d406a`. I wrote my own code to select and score the tests.
- **Period** · 2026-12-16. I stopped pursuing a fixed set of three tests after this analysis. This record has not been peer reviewed.
- **Scope** · I reanalyzed 435 aggregate success rates from the simulation results in Table S4 of v1. I ran no new policy rollouts or hardware trials.
- **Compute** · I used one CPU thread on an M4 Mac mini with 32 GB of memory. Repeating the analysis from table extraction through verification took 1.41 seconds and peaked at 58.9 MiB of resident memory. That excludes rendering the PDF and checking the numbers by hand.

</aside>

## **Key Takeaways**

<aside class="content-summary" markdown="1">

With its tactile images missing, FTP-1 lifted a simulated bottle 90 times in 100 attempts. When the images saturated under pressure, it managed just 24. After reading that result, I knew I wanted to test saturation on a new policy. **Would I have picked it before seeing FTP-1's scores?**

When I held out one task at a time, I picked saturation every time. Missing touch and saturation together caught five of the eight cases I was looking for. Adding a third test caught **the same five**. Then I hid every result for FTP-1. Saturation dropped out of my selection. The lowest success rate I saw in the three tests was 89%. I missed the condition in which the policy could lift the bottle only 24 times.

</aside>

## **Background**

### Can a robot do worse with touch than without it?

In RoboTouch, a Franka Panda grasps objects with two fingers. UniVTAC renders the image from a simulated GelSight Mini on each fingertip in Isaac Sim. The policy gets a clean first observation. From the second observation on, the authors change the tactile images before the policy receives them. [§3.4 and Table 3](https://arxiv.org/pdf/2612.24575v1#page=8){:target="_blank" rel="noopener noreferrer"} · [Appendix A.4](https://arxiv.org/pdf/2612.24575v1#page=19){:target="_blank" rel="noopener noreferrer"}

**A1** fills both images with zeros. **F7** sends clean images while the hand approaches the object. When a fingertip presses hard enough, its image saturates and the contact pattern becomes hard to see. The two tests give the policy different information just as it tries to lift the bottle. [Figure 3](https://arxiv.org/pdf/2612.24575v1#page=6){:target="_blank" rel="noopener noreferrer"} · [Table S2](https://arxiv.org/pdf/2612.24575v1#page=16){:target="_blank" rel="noopener noreferrer"}

In [Table 6](https://arxiv.org/pdf/2612.24575v1#page=11){:target="_blank" rel="noopener noreferrer"}, the authors ask whether any other fault brings success **more than ten percentage points below A1**. Take FTP-1 lifting a can. It succeeds 62% of the time under A1. Delaying both images gives 52%, a drop of exactly ten points. That misses the cutoff. Delaying only the right image gives 48%, so I count this policy and task as one case.

I read the clean score and all 14 fault scores from [Table S4](https://arxiv.org/pdf/2612.24575v1#page=21){:target="_blank" rel="noopener noreferrer"}. ACT covers eight tasks, FTP-1 six, N0-TWAM eight and N0-VTLA seven. All 435 values I extracted from the PDF matched a separate transcription of the printed table. Applying the cutoff gave me the same **8 of 29** policy–task pairs as Table 6.

The authors' [example CSV](https://github.com/yanglei18/RoboTouch/blob/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b/examples/reproduction/results/measured-task-condition.csv){:target="_blank" rel="noopener noreferrer"} has 30 pairs. Even the clean bottle lift for FTP-1 differs, with 85 successes in 92 attempts compared with 97 in 100 in the paper. I used Table S4 throughout.

### How much can a test miss even when it catches a problem?

On Lift Can, N0-VTLA scores 87% under A1 and 65% under F7. A 22-point drop is enough to **catch** this case. Yet delaying the right image alone, T3, takes success down to 45%. With just the first two tests, I would have reported 65% as the worst score. I'll call those **20 percentage points** the **gap**.

For each policy and task I took the lowest success rate among my chosen faults and subtracted the lowest across all 14. I left the clean condition out of both calculations. A zero gap means I found the lowest score. With room for three tests, how many of the eight cases could I catch, and how close could I get to the full drop?

## **Experiments at a Glance**

| Question | What I ran |
| --- | --- |
| Which faults would I test on a new task? | Hold out a whole task and compare 78 pairs on the other seven |
| What did the third test add? | Choose afresh for each budget from one to five tests and compare the two-test and three-test scores row by row |
| Would the choice carry over to a new policy? | Hide all scores for one policy and select tests on the other three |
| How many tests would I need in hindsight? | After seeing the results, check all 8,192 common sets that include A1 |

## **1. How much did one bottle lift change the average?**

When it was time to evaluate Lift Bottle, I set aside every policy's score on that task. On the other seven tasks, I had to pick two faults to go with A1. There are 78 ways to choose two of the remaining 13.

For each candidate pair I found the policy and task with the largest gap. I picked the pair with the smallest such gap. To break ties, I averaged the gaps within each task, then gave the seven task means equal weight. Fault IDs settled any remaining ties. Every policy on Lift Bottle got the same two extra tests. I took each of the eight tasks in turn.

| Faults tested | Mean gap | Cases found |
| --- | ---: | ---: |
| A1 alone | 9.59 pp | 0/8 |
| A1 + two at random | 5.68 pp | 3.62/8 expected |
| A1 + two chosen on seven tasks | **2.97 pp** | **5/8** |

I averaged all 78 choices on each task for the random comparison. A1 alone can never score more than ten points below itself. The last two rows let me compare methods with the same number of tests.

![The chosen set had a smaller mean gap than random on six of eight tasks. On Lift Bottle the gap fell from 14.02 points to zero.](/work-log/images/robotouch_tasks.png)
*Each row averages the gaps across policies on one held-out task. Farther left means closer to the worst score across all 14 faults. Both sets include A1. The open circle adds two faults at random and the blue dot adds the pair chosen on the other seven tasks.*
{: .figure-caption}

The longest line is Lift Bottle. I picked F7 and T2, which briefly repeats an old tactile frame. F7 found FTP-1's low of 24%. ACT and N0-TWAM were already at zero under A1. I had a gap of zero for all three policies. This task accounted for **64.7% of the 2.71-point advantage** over random. I removed Lift Bottle entirely and repeated the selection and evaluation on the remaining seven tasks. My mean gap was now 3.39 points against 4.49 for random.

On Lift Can I lost ground. Pairing F7 with F1, a change in color response across the image, gave a worst gap of 11 points on the development tasks. Pairing F7 with T2 gave the same 11. The means were 1.714 and 1.786 points, so I took the first pair. It caught one of the two cases on Lift Can. Only after opening the held-out results could I see that the other pair would have caught both.

## **2. The three scores that changed with one more test**

With room for just one fault besides A1, I picked F7 all eight times. F7 stayed in every set when I allowed two extra faults. The last spot went to T2 on six tasks, F1 on Lift Can and T3 on Pull Out Key. What did I get for that last spot?

![F7 caught five of the eight cases. The two cases in which the third test crossed the threshold had both crossed it under F7.](/work-log/images/robotouch_overlap.png)
*Each number is a drop from A1 in percentage points. Negative values mean the policy did better. Blue cells mark drops greater than ten points. The three orange cells on the right are cases both extra tests missed.*
{: .figure-caption}

The third test crossed the threshold twice. F1 cost N0-VTLA 15 points on Lift Can. T2 cost FTP-1 21 points on Put Bottle in Shelf. F7 had already cost them 22 and 19 points on those same tasks. **The third test found zero new cases.**

Yet the mean gap fell from 3.31 to 2.97 points. I went back through all 29 pairs and found just three where the third test changed the lowest score.

| Policy and task | Low with A1 + F7 | Low after adding T2 |
| --- | ---: | ---: |
| N0-TWAM · Insert Hole | 97% | 90% |
| FTP-1 · Put Bottle in Shelf | 23% | 21% |
| N0-VTLA · Put Bottle in Shelf | 52% | 50% |

The first and third ended up only seven and eight points below A1. I'd already caught the second. Each of these tasks has four policies. With equal weight on each of eight tasks, the improvement was **(7 + 2 + 2) ÷ 4 ÷ 8 = 0.344 percentage points**. That accounts for the entire change in the mean.

### Could I have picked the last test at random?

After seeing this, I added a comparison. I kept A1 and F7 and drew just the third test uniformly from the other twelve. I evaluated all twelve choices on every task.

| Third test alongside A1 and F7 | Mean gap | Cases found |
| --- | ---: | ---: |
| My original choice | 2.97 pp | 5/8 |
| One at random | 2.78 pp | 5.42/8 expected |

My selection had looked good against two random draws. Once both sides had F7, that advantage disappeared. One table gives me little reason to expect a random draw to win in general. It also gives me little reason to trust my rule with the last spot.

## **3. Hiding FTP-1 took saturation off the list**

Even when I hid Lift Bottle, I could still see how FTP-1 pulled out a key and put a bottle on a shelf. F7 cost it 33 and 19 points relative to A1 on those tasks. If I had just received a new policy, I wouldn't have those scores either.

I removed all six of FTP-1's tasks and repeated the selection. The two faults that joined A1 were F3, a fixed surface defect, and T2, the frame hold.

![With FTP-1 held out, the three tests on Lift Bottle scored 90% for A1, 95% for F3 and 89% for T2. The omitted fault F7 scored 24%.](/work-log/images/robotouch_policy.png)
*The three blue bars suggest I could lose just one point beyond missing touch. The lowest of those scores, 89%, leaves a 65-point gap to the worst score of 24%.*
{: .figure-caption}

Across the four held-out policies, I caught **4 of 8** cases. Giving each policy equal weight, the mean gap was 6.20 points against 6.21 for random. When I took the largest gap on each policy and averaged those four numbers, I got 23.75 points against 21.28. The rule I had designed to keep the worst miss small on familiar policies made its biggest mistake on the new one.

## **Comparisons Set in Advance and Their Outcomes**

I had read the tables when I wrote down how to score the pairs and break ties, before computing the rankings. My main test held out a task and minimized the worst gap. I also planned the policy holdout and the comparisons below. I added the random third test and the search in the next section after seeing the results.

| How I picked two faults to add to A1 | Mean gap | Cases found |
| --- | ---: | ---: |
| Pair with the smallest worst gap | 2.97 pp | 5/8 |
| Two faults most often over the ten-point cutoff | 2.94 pp | 5/8 |
| Two faults with the largest mean drop from A1 | 2.91 pp | 5/8 |
| Pair with the smallest mean gap | 2.84 pp | 6/8 |
| Pair with the highest mean recall across tasks | 1.91 pp | 6/8 |

Each rule picked its faults on seven tasks. For the mean drop per fault I counted improvements over A1 as zero loss. All five rules had a worst gap of 21 points. In the main test, my lowest score for N0-VTLA pulling out a key was 80%. F1 took it to 59%.

Finding 5 of 8 cases gives 62.5% recall. Averaging recall within each of the six tasks that had a case gave 66.7%, against 45.6% for two random draws. Insert Tube and Grasp Classify had no cases even with all 14 tests, so I left them out of that average. At cutoffs of 5, 15 and 20 points the original selections caught 8 of 11, 5 of 6 and 4 of 6 cases respectively.

## **4. Even with the answers, three tests fell short**

Suppose I could see the entire table and pick one set of three tests to use on every task and policy. Could I find all eight cases? Three rows settle the question.

| Policy and task | All faults more than ten points below A1 |
| --- | --- |
| N0-VTLA · Insert Hole | T3 |
| FTP-1 · Pull Out Key | F2, F7 |
| N0-VTLA · Pull Out Key | F1, T2 |

The first row requires T3. The other two have no qualifying fault in common with each other or with the first. To take one from each row I need three slots **in addition to A1**.

![With one to five tests, holding tasks out gave 0, 5, 5, 6 and 7 cases. One common set chosen in hindsight gave 0, 5, 7, 8 and 8.](/work-log/images/robotouch_budget.png)
*For the dark bars I chose afresh at each budget on seven tasks and scored the eighth. The light bars give the most cases I could catch by looking at the whole table and choosing one common set for every task.*
{: .figure-caption}

I checked all 8,192 subsets that include A1. A1, F1, F7 and T3 together catch all eight cases. They still leave a gap of up to eight points. Matching every one of the 29 minima exactly took at least **nine tests** in a common set. When I picked four tests with a task held out, I caught 6 of 8.

### What if I only need to know whether a problem exists?

I tried stopping as soon as I found a qualifying fault. For seven pairs, A1 itself scored 10% or less. Even a zero under another fault couldn't cross the cutoff, so I stopped at A1. For the rest, I kept going until a fault crossed the cutoff or I ran out of tests.

I checked first the faults that caught the most remaining cases on the development tasks. That let me identify all eight cases after reading **237 of 406 fault scores**. With the same stopping rule and a random order, the expectation was **241.72 scores**. Picking the order saved about another 2%. I counted table entries here. I have no measurement of the time that would save on a robot.

## **Caveats and Limitations**

The authors reused the same 100 initial states across policies and conditions within a task. When FTP-1 went from 62 successful can lifts to 48, I couldn't point to 14 particular states where it started failing. Some attempts could have changed in the other direction. I kept the 435 entries as aggregate scores and made no assumptions about individual trials being independent.

There was one strength per fault. The table can't tell me how often a real sensor saturates or how FTP-1 would respond to milder saturation. [The authors' discussion in §5](https://arxiv.org/pdf/2612.24575v1#page=11){:target="_blank" rel="noopener noreferrer"}

[Harrold and colleagues](https://www.cs.virginia.edu/~soffa/Soffa_Pubs_all/Journals/Methodology.Harrold.1993.pdf){:target="_blank" rel="noopener noreferrer"} studied how to shrink a test suite while preserving coverage. In robotics, [Anwar and colleagues](https://proceedings.mlr.press/v305/anwar25a.html){:target="_blank" rel="noopener noreferrer"} choose evaluations by how much information they can gain for the cost. The hard part for me was deciding whether a test that mattered on previous policies would matter on the next one.

## **Summary**

My first thought after reading the table was to test saturation early on any policy that lifts bottles. The strongest evidence for that choice came from the very policy I wanted to evaluate. Once I hid FTP-1, my own rule left saturation out.

I stopped trying to pick three faults up front. If I revisit this, I'd record the tactile images as a new policy closes its fingers around a bottle under clean conditions. I'd use those images alone to decide whether to include saturation, then run all 14 faults on separate initial states. The question I'd want to answer is **how often I could prevent a miss as large as those 65 points on FTP-1**.

<!-- paper:ko -->

<aside class="series-preface" markdown="1">

- **대상 논문** · [RoboTouch: Benchmarking the Robustness of Visuo-Tactile Manipulation under Tactile Observation Failures](https://arxiv.org/abs/2612.24575v1){:target="_blank" rel="noopener noreferrer"} (Lei Yang 외, arXiv v1)
- **논문 요약** · 촉각 영상에 오류를 넣는 방법과 네 정책의 반응은 Papers의 [RoboTouch 요약 글](/paper/p/2612.24575/)에 정리했다.
- **공개 code** · [yanglei18/RoboTouch](https://github.com/yanglei18/RoboTouch/tree/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b){:target="_blank" rel="noopener noreferrer"}의 `e0d406a` 커밋에서 재현 예제를 확인했다. 검사 조합을 고르고 평가하는 코드는 따로 작성했다.
- **기간** · 2026-12-16. 세 가지 오류를 미리 고르는 실험은 여기서 멈췄다. 동료 심사를 거치지 않은 기록이다.
- **범위** · 논문 v1의 표 S4에 실린 시뮬레이션 성공률 435개를 재분석했다. 정책을 다시 실행하거나 실물 로봇을 구동하지 않았다.
- **사용 자원** · 메모리 32 GB인 M4 Mac mini에서 CPU 한 스레드를 썼다. 표 추출부터 검산까지 다시 실행하는 데 1.41초가 걸렸다. 최대 상주 메모리는 58.9 MiB였다. PDF를 이미지로 렌더링하고 눈으로 대조한 시간은 제외했다.

</aside>

## **핵심 요약**

<aside class="content-summary" markdown="1">

FTP-1은 손끝의 촉각 영상이 끊겨도 시뮬레이션에서 병을 100번 중 90번 들었다. 손끝에 힘이 실릴 때 영상이 포화되면 24번밖에 들지 못했다. 이 표를 보고 나니 새 정책을 평가할 때 포화는 꼭 검사하고 싶었다. 그런데 **FTP-1의 결과를 보기 전에도 포화를 골랐을까?**

과제를 하나씩 가리고 검사할 오류를 골랐을 때는 매번 포화가 들어갔다. 촉각 누락과 포화만으로 여덟 사례 중 다섯을 찾았다. 세 번째 검사를 더해도 **같은 다섯 사례**였다. 이번에는 FTP-1의 결과를 전부 가렸다. 그러자 포화가 빠졌고, 고른 세 조건에서 가장 낮은 성공률은 89%였다. 병을 24번밖에 들지 못하는 조건을 그대로 놓쳤다.

</aside>

## **배경**

### 촉각이 끊겼을 때보다 더 나빠질 수 있을까

RoboTouch에서 Franka Panda는 두 손가락으로 물체를 집는다. UniVTAC이 Isaac Sim에서 각 손끝의 GelSight Mini 영상을 만들어 준다. 첫 관측은 정상이다. 두 번째부터 저자들이 정책에 전달할 촉각 영상을 바꾼다. [§3.4와 표 3](https://arxiv.org/pdf/2612.24575v1#page=8){:target="_blank" rel="noopener noreferrer"} · [부록 A.4](https://arxiv.org/pdf/2612.24575v1#page=19){:target="_blank" rel="noopener noreferrer"}

**A1**은 양쪽 영상을 모두 0으로 채운다. **F7**은 손이 물체에 닿기 전까지는 정상 영상을 보낸다. 손끝이 물체를 세게 누르면 영상이 포화돼 접촉 무늬가 잘 보이지 않는다. 병을 들어 올리려는 순간에 두 조건에서 들어오는 정보가 달라진다. [그림 3](https://arxiv.org/pdf/2612.24575v1#page=6){:target="_blank" rel="noopener noreferrer"} · [표 S2](https://arxiv.org/pdf/2612.24575v1#page=16){:target="_blank" rel="noopener noreferrer"}

저자들은 [표 6](https://arxiv.org/pdf/2612.24575v1#page=11){:target="_blank" rel="noopener noreferrer"}에서 다른 오류가 A1보다 성공률을 **10%p 넘게** 떨어뜨리는지 물었다. FTP-1로 캔을 들 때 A1의 성공률은 62%다. 양쪽 영상을 늦게 보내면 52%라서 정확히 10%p 차이다. 이 경우는 세지 않는다. 오른쪽만 늦게 보내면 48%가 되므로 이 정책과 과제의 조합을 한 건으로 센다.

[표 S4](https://arxiv.org/pdf/2612.24575v1#page=21){:target="_blank" rel="noopener noreferrer"}에서 정상 한 조건과 오류 열네 조건의 성공률을 읽었다. ACT 8개, FTP-1 6개, N0-TWAM 8개, N0-VTLA 7개 과제로 모두 29개 조합이다. PDF에서 추출한 수치 435개가 원표를 보고 따로 옮겨 적은 값과 모두 일치했다. 위 기준으로 다시 세니 표 6과 같은 **8/29**가 나왔다.

저장소의 [예제 CSV](https://github.com/yanglei18/RoboTouch/blob/e0d406a3ae34f644e68a049fa75c36a3fd9caf7b/examples/reproduction/results/measured-task-condition.csv){:target="_blank" rel="noopener noreferrer"}에는 30개 조합이 있다. FTP-1의 정상 조건 병 들기부터 85/92회로 논문의 97/100회와 다르다. 이번 계산에는 표 S4만 썼다.

### 검사에서 무엇을 놓쳤다고 셀까

N0-VTLA로 캔을 들면 A1에서 87%, F7에서 65%다. 이미 22%p가 떨어져서 이 조합의 취약성을 **검출**했다. 그런데 오른쪽 영상만 늦추는 T3에서는 45%까지 떨어진다. 두 검사만 했다면 최악의 성공률을 65%로 적었을 것이다. 차이인 **20%p**를 이 글에서는 **누락 폭**이라고 부르겠다.

매번 고른 오류 중 최저 성공률에서 열네 오류 전체의 최저 성공률을 뺐다. 정상 조건은 양쪽 계산에서 뺐다. 누락 폭이 0이면 최저점을 찾은 셈이다. 내가 궁금했던 건 검사 세 개만으로 여덟 사례를 얼마나 찾아내고, 가장 심한 하락까지 얼마나 가깝게 짚을 수 있느냐였다.

## **실험 한눈에 보기**

| 질문 | 실험 |
| --- | --- |
| 새 과제에서 어떤 오류를 검사할까 | 과제 하나를 통째로 빼고 남은 일곱 과제에서 78쌍을 비교 |
| 세 번째 검사가 새로 찾은 게 있을까 | 1~5종을 각각 다시 고르고 두 검사와 세 검사의 결과를 조합별로 대조 |
| 처음 보는 정책이라면 어떨까 | 정책 하나의 결과를 전부 빼고 나머지 세 정책에서 선택 |
| 모든 답을 미리 안다면 몇 개가 필요할까 | 결과를 본 뒤 A1을 포함한 공통 검사 조합 8,192개를 전수 비교 |

## **1. 병 들기 하나가 평균을 얼마나 바꿨을까**

병 들기를 평가할 때는 어느 정책의 병 들기 결과도 검사 선택에 쓰지 않았다. 나머지 일곱 과제에서 A1에 더할 오류 두 개를 골랐다. 후보는 13개 중 두 개를 고르는 78쌍이다.

각 쌍에서 누락 폭이 가장 큰 정책·과제 조합을 찾고, 그 누락 폭이 가장 작은 쌍을 택했다. 이 값이 같으면 과제 안에서 먼저 평균을 내고 일곱 과제의 평균을 같은 비중으로 비교했다. 그것도 같으면 오류 ID 순으로 정했다. 이렇게 고른 한 쌍을 병 들기의 모든 정책에 적용했다. 여덟 과제를 한 번씩 돌아가며 같은 계산을 했다.

| 검사 조합 | 평균 누락 폭 | 검출 건수 |
| --- | ---: | ---: |
| A1만 | 9.59%p | 0/8 |
| A1 + 무작위 두 개 | 5.68%p | 기대 3.62/8 |
| A1 + 일곱 과제에서 고른 두 개 | **2.97%p** | **5/8** |

무작위 결과는 과제마다 78쌍을 모두 계산한 평균이다. A1 하나로는 자기 자신보다 10%p 넘게 떨어지는 경우를 찾을 수 없다. 같은 개수의 검사를 쓰는 아래 두 줄을 비교했다.

![여덟 과제 중 여섯 과제에서 선택한 세 검사의 평균 누락 폭이 무작위보다 작았다. 병 들기에서는 14.02%p에서 0%p로 줄었다.](/work-log/images/robotouch_tasks.png)
*가로축은 각 과제에서 정책별 누락 폭을 평균한 값이다. 왼쪽에 가까울수록 전수 검사의 최저 성공률을 잘 짚었다. 빈 원은 무작위 두 개, 파란 점은 다른 일곱 과제에서 고른 두 개를 A1에 더한 결과다.*
{: .figure-caption}

가장 긴 선이 병 들기다. 여기에선 F7과 이전 촉각 영상을 잠시 고정하는 T2를 골랐다. FTP-1에서는 F7이 최저점인 24%를 짚었고, ACT와 N0-TWAM은 A1에서 이미 0%였다. 세 정책 모두 누락 폭이 0이다. 전체 평균 차이 2.71%p의 **64.7%**가 이 한 과제에서 나왔다. 병 들기를 아예 빼고 남은 일곱 과제에서 처음부터 다시 고르니 3.39%p 대 무작위 4.49%p였다.

캔 들기에서는 오히려 손해를 봤다. 영상 전체의 색 응답을 바꾸는 F1과 F7을 고른 쌍도, F7과 T2를 고른 쌍도 개발 과제에서 가장 크게 놓친 폭은 11%p였다. 평균 누락 폭이 1.714%p와 1.786%p여서 앞의 쌍을 골랐다. 캔 들기에서 두 쌍은 각각 한 건과 두 건을 찾았다. 뒤의 결과는 답을 열어 본 뒤에야 알 수 있었다.

## **2. 세 번째 검사로 달라진 세 곳**

A1에 하나만 더할 수 있게 하자 여덟 번 모두 F7을 골랐다. 두 개를 더할 때도 F7은 매번 들어갔다. 나머지 한 자리는 여섯 과제에서 T2, 캔 들기에서 F1, 열쇠 뽑기에서 T3가 차지했다. 그러면 마지막 한 자리는 무슨 일을 했을까?

![여덟 사례 중 F7이 다섯을 검출했다. 세 번째 검사로 문턱을 넘은 두 사례는 F7에서도 이미 문턱을 넘었다.](/work-log/images/robotouch_overlap.png)
*각 칸은 A1을 기준으로 성공률이 몇 %p 떨어졌는지 보여 준다. 음수면 성공률이 올랐다. 파란 칸은 10%p를 넘은 검사다. 오른쪽 주황색 세 칸은 두 검사 모두 놓친 사례다.*
{: .figure-caption}

세 번째 검사가 10%p 문턱을 넘은 곳은 두 곳이다. N0-VTLA의 캔 들기에서 F1이 15%p, FTP-1의 병을 선반에 넣는 과제에서 T2가 21%p 떨어졌다. F7은 그 두 곳에서 이미 22%p와 19%p 떨어져 있었다. **새로 찾은 사례는 0건**이다.

그런데 평균 누락 폭은 3.31%p에서 2.97%p로 줄었다. 29개 조합을 다시 대조해 보니 세 번째 검사가 최저 성공률을 바꾼 곳이 딱 세 곳 있었다.

| 정책과 과제 | A1 + F7 최저 | T2 추가 후 최저 |
| --- | ---: | ---: |
| N0-TWAM · Insert Hole | 97% | 90% |
| FTP-1 · Put Bottle in Shelf | 23% | 21% |
| N0-VTLA · Put Bottle in Shelf | 52% | 50% |

첫째와 셋째는 T2까지 봐도 A1보다 각각 7%p와 8%p 낮았다. 둘째는 이미 찾은 사례다. 두 과제에 각각 정책이 네 개씩 있으니 여덟 과제 전체에서 줄어든 평균은 **(7 + 2 + 2) ÷ 4 ÷ 8 = 0.344%p**다. 세 곳의 변화만으로 평균 차이를 모두 설명할 수 있었다.

### 마지막 하나는 그냥 뽑아도 됐을까

여기까지 본 뒤 비교를 하나 추가했다. A1과 F7을 남겨 두고 세 번째만 나머지 열두 개에서 균등하게 뽑았다. 과제마다 열두 경우를 모두 계산했다.

| A1과 F7에 더한 검사 | 평균 누락 폭 | 검출 건수 |
| --- | ---: | ---: |
| 처음에 고른 세 번째 검사 | 2.97%p | 5/8 |
| 무작위 한 개 | 2.78%p | 기대 5.42/8 |

무작위 두 개를 뽑았을 때와 비교하면 처음 고른 조합이 꽤 좋아 보였다. 양쪽에 F7이 들어가자 그 차이가 사라졌다. 표 하나로 무작위가 늘 낫다고 할 수는 없다. 적어도 내가 만든 규칙이 마지막 한 자리를 잘 골랐다고 말할 근거는 없었다.

## **3. FTP-1을 통째로 가리자 포화가 빠졌다**

첫 실험에서 병 들기를 가려도 FTP-1이 열쇠를 뽑고 병을 선반에 넣는 결과는 볼 수 있었다. 그때 F7은 A1보다 각각 33%p와 19%p 낮았다. 새 정책을 처음 받아 든 상황이라면 이 정보도 없을 것이다.

그래서 FTP-1의 여섯 과제를 전부 빼고 똑같이 골랐다. A1에 더할 두 조건으로 표면의 고정된 손상을 흉내 내는 F3와 영상을 잠시 고정하는 T2가 뽑혔다.

![병 들기에서 FTP-1을 제외하고 고른 세 조건의 성공률은 A1 90%, F3 95%, T2 89%다. 선택에서 빠진 F7은 24%다.](/work-log/images/robotouch_policy.png)
*파란 막대 세 개만 보면 촉각이 끊겼을 때보다 겨우 1%p 더 떨어진다. 세 검사 중 최저인 89%와 전수 최저인 24%의 차이는 65%p다.*
{: .figure-caption}

네 정책을 하나씩 빼는 검증에서 찾은 사례는 **4/8**로 줄었다. 네 정책에 같은 가중치를 주자 평균 누락 폭은 6.20%p, 무작위는 6.21%p였다. 정책마다 가장 많이 놓친 폭을 먼저 구해 평균을 내면 각각 23.75%p와 21.28%p였다. 다른 정책에서 큰 실수를 줄이도록 고른 검사가 새 정책에서 가장 큰 실수를 했다.

## **계산 전에 정한 비교와 결과**

원표를 읽고 나서 조합별 점수를 계산하기 전에 선택 기준과 동점 처리 순서를 적어 뒀다. 주 분석은 과제 하나를 빼고 최대 누락 폭을 줄이는 실험이다. 정책을 빼는 실험과 아래 비교도 미리 정했다. 세 번째만 무작위로 고른 비교와 다음 절의 전수 탐색은 결과를 보고 추가했다.

| A1에 더할 두 오류를 고른 기준 | 평균 누락 폭 | 검출 건수 |
| --- | ---: | ---: |
| 최대 누락 폭이 가장 작은 쌍 | 2.97%p | 5/8 |
| 10%p를 넘은 빈도가 높은 두 오류 | 2.94%p | 5/8 |
| A1 대비 평균 하락 폭이 큰 두 오류 | 2.91%p | 5/8 |
| 평균 누락 폭이 가장 작은 쌍 | 2.84%p | 6/8 |
| 과제별 검출률 평균이 가장 높은 쌍 | 1.91%p | 6/8 |

모두 일곱 과제에서만 골랐다. 오류별 평균 하락 폭을 계산할 때 A1보다 잘한 경우는 하락 폭을 0으로 뒀다. 다섯 방법 모두 가장 크게 놓친 폭은 21%p로 같았다. 주 분석에서는 N0-VTLA로 열쇠를 뽑을 때 세 조건의 최저가 80%였는데 F1까지 보면 59%였다.

검출 건수 5/8은 62.5%다. 과제별로 먼저 계산하면 여섯 과제에서 평균 66.7%였다. 무작위 두 개를 더하면 45.6%다. Insert Tube와 Grasp Classify에는 전수로도 문턱을 넘는 사례가 없어 이 평균에서 제외했다. 문턱을 5%p, 15%p, 20%p로 바꿨을 때 처음 고른 세 검사는 각각 8/11, 5/6, 4/6을 찾았다.

## **4. 답을 알고 골라도 세 개로는 부족했다**

그렇다면 모든 정책과 과제에 똑같은 세 검사를 쓴다고 할 때, 제일 잘 골라도 여덟 건을 다 찾기 어려웠을까? 세 조합만 펼쳐 보면 답이 나온다.

| 정책과 과제 | A1보다 10%p 넘게 떨어진 오류 전부 |
| --- | --- |
| N0-VTLA · Insert Hole | T3 |
| FTP-1 · Pull Out Key | F2, F7 |
| N0-VTLA · Pull Out Key | F1, T2 |

첫째를 잡으려면 T3가 꼭 필요하다. 둘째와 셋째가 요구하는 오류도 서로 겹치지 않는다. 한 줄에서 하나씩 고르려면 A1 외에 세 자리가 필요하다.

![검사 수를 1~5개로 늘리면 과제를 가리고 찾은 사례는 0, 5, 5, 6, 7건이다. 답을 보고 고른 공통 조합은 0, 5, 7, 8, 8건을 찾았다.](/work-log/images/robotouch_budget.png)
*진한 막대는 검사 수마다 일곱 과제에서 조합을 새로 골라 남은 과제에 적용한 결과다. 옅은 막대는 표 전체를 보고 모든 과제에 공통으로 쓸 한 조합을 골랐을 때의 최대 검출 건수다.*
{: .figure-caption}

A1을 포함하는 조합 8,192개를 전부 확인했다. A1, F1, F7, T3를 쓰면 여덟 건을 다 찾는다. 그래도 최대 8%p를 놓친다. 29개 조합의 최저 성공률을 하나도 틀리지 않으려면 공통 검사 **아홉 개**가 필요했다. 과제를 가리고 네 개를 고른 실제 결과는 6/8이었다.

### 취약성이 있는지만 알고 싶다면

사례를 하나 찾자마자 그 조합의 검사를 끝내면 어떨까? A1 성공률이 10% 이하면 다른 오류에서 0%가 나와도 10%p 넘게 떨어질 수 없다. 이런 일곱 조합은 A1에서 멈췄다. 나머지는 처음으로 문턱을 넘을 때 끝내고, 끝까지 넘지 않으면 열네 조건을 다 봤다.

개발 과제에서 아직 찾지 못한 사례를 많이 잡는 오류부터 보니 406칸 중 **237칸**을 읽고 여덟 건을 찾았다. 같은 중단 규칙에 순서만 무작위로 바꾼 기댓값은 **241.72칸**이었다. 순서를 골라 추가로 아낀 몫은 약 2%였다. 이 계산에서 센 것은 표의 칸 수다. 실제 로봇에서 절약할 시간은 측정하지 않았다.

## **한계**

한 과제 안에서 저자들은 정책과 오류마다 같은 초기 상태 100개를 썼다. 예를 들어 캔 들기에서 FTP-1의 성공 횟수가 62회에서 48회로 줄어도 어떤 14개 초기 상태에서 실패로 바뀌었다고 짚을 수는 없다. 반대 방향으로 바뀐 경우도 있을 수 있다. 표의 435칸을 독립된 실험으로 세거나 시행별 결과를 복원하지 않았다.

오류마다 강도도 하나뿐이다. 실물에서 포화가 얼마나 자주 일어나는지, 약한 포화에서도 FTP-1이 같은 반응을 보일지는 알 수 없다. [저자들의 한계 논의](https://arxiv.org/pdf/2612.24575v1#page=11){:target="_blank" rel="noopener noreferrer"}

검사 수를 줄이려는 연구에는 [Harrold 등의 테스트 집합 축소 연구](https://www.cs.virginia.edu/~soffa/Soffa_Pubs_all/Journals/Methodology.Harrold.1993.pdf){:target="_blank" rel="noopener noreferrer"}가 있다. [Anwar 등](https://proceedings.mlr.press/v305/anwar25a.html){:target="_blank" rel="noopener noreferrer"}은 로봇 평가에서 비용에 비해 많은 정보를 줄 시행을 고른다. 이번에 가장 곤란했던 점은 기존 평가에서 꼭 필요했던 검사가 새 정책에서도 필요할지 판단하는 일이었다.

## **정리**

처음 표를 읽고 내린 결론은 병을 드는 정책이라면 포화부터 시험해 보자는 것이었다. 다시 계산하고 보니 그 생각의 근거 중 가장 강한 것이 바로 평가하려던 FTP-1의 결과였다. 그 결과를 가린 순간 내가 만든 규칙도 포화를 빼 버렸다.

세 검사를 미리 정해 두는 실험은 여기서 멈췄다. 다시 해 본다면 새 정책이 정상 상태에서 병을 집을 때 손끝이 눌리는 구간의 촉각 영상부터 기록하고 싶다. 그 영상만 보고 포화를 검사 목록에 넣을지 미리 정한 뒤, 별도의 초기 상태에서 열네 오류를 다 돌려 볼 것이다. 그때의 기준은 **FTP-1에서처럼 65%p를 놓치는 경우를 줄일 수 있느냐**다.
