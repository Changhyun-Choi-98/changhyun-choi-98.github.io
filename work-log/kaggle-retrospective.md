---
description: "Three Kaggle competitions on an M4 Mac mini and RunPod made me ask how much my experiments added to public solutions and whether to keep chasing gold."
layout: bilingual-post
title: "Why I Stopped Chasing Kaggle Gold After Reaching 18th Place"
title_ko: "Kaggle 금메달권에 들어간 뒤, 도전을 멈췄다"
nav_exclude: true
section: work-log
date: 2026-12-07
tags:
  - Korean
  - English
language: en
summary: "Across three competitions, I used an M4 Mac mini and rented compute on RunPod. I wanted to know how much of my score came from public solutions and how much my agents and I had added."
summary_ko: "맥미니와 RunPod로 세 대회에 도전하며, 공개 풀이가 벌어 준 점수와 에이전트로 직접 더한 점수를 따져 봤다."
comments: true
comment_id: "work-log-kaggle-retrospective"
permalink: /work-log/kaggle-retrospective/
---

On December 3, I found my name in 18th place out of 4,104 teams on a Kaggle leaderboard. That afternoon, 18th was the cutoff for gold. Ten days earlier, on November 23, I’d set out on my own to earn the Kaggle Competitions Master title. I work in robotics, so seeing my name that high in a quantum circuit competition came as a surprise. The next day, looking back through my experiments, I had a question. **Once other teams picked up the same public solution, how much of a lead would I have left?**

## From waiting for a GPU to running on CPUs

My first competition, Name That LLM, gave me short passages and asked which of 18 language models had written each one. I reproduced a public notebook and scored 0.719 on my own account. I wanted to take pairs of models the notebook often confused, change how it chose between them, and see what happened to the score. Getting that feedback took a while. One notebook ran its example in 8 minutes and 16 seconds, but 7 hours and 42 minutes passed between queuing it and getting the example validated. On another day, two candidates had been waiting 9 hours and 22 minutes just for a GPU. I could have the next candidate ready on my Mac and still be waiting for Kaggle to run the last one. [Name That LLM](https://www.kaggle.com/competitions/name-that-llm) · [Public notebook I reproduced, version 3](https://www.kaggle.com/code/areebbb/0-719-preserve-glm-to-fable-corrections?scriptVersionId=372551661)

I picked two competitions where I could improve my score on a CPU. In Santa 2026, the challenge was to solve 1,000 calculator puzzles in as few instructions as possible. Shave one instruction off one puzzle and the overall score drops by exactly one. In Quantum Circuit Compilation (QCC), the goal was to build cheaper quantum circuits that still performed the required computations. For both, I could start generating and checking candidates on my **M4 Mac mini with 32 GB of memory**. [Santa 2026](https://www.kaggle.com/competitions/santa-2026) · [Quantum Circuit Compilation](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation)

One candidate at a time was fine. Once I started running several searches side by side and launching the next job as soon as one finished, I was pushing the Mac mini too hard. It got excessively hot, and I couldn’t get any other work done on it. I couldn’t keep running the competition that way. I moved the long searches and batch verification to rented machines on RunPod. The Mac dispatched jobs, collected results, and tracked submissions. I could now start more experiments whenever I liked, and I paid for each one. [RunPod](https://www.runpod.io/)

## What I automated

I used Orca to schedule rounds of experiments. To find ideas worth testing, I asked the agents to look through textbooks, research papers, public code from high-scoring entries, technical reports, and the competition documentation. For Santa, that produced a list of 100 ideas. Before I spent CPU time on one, I wanted the agent to be specific about which part of the current solution it would change, why that might improve the score, and what result would make us drop it.

**Name That LLM.** Each morning, Codex started from the strongest public notebook it could reproduce and the errors from previous runs. I asked it to test five candidates, changing one thing at a time, and to count both the passages a change fixed and the ones it newly got wrong. One candidate tried to distinguish two Gemini versions by learning from their answers to the same questions. In local validation it fixed 5 predictions but spoiled 13 that had been correct, so we dropped it. A tracker on the Mac watched for Kaggle runs to finish, checked their outputs, and kept count of the remaining submissions.

**Santa 2026.** Every 15 minutes a job looked for shorter public solutions to the 1,000 puzzles, ran them, and combined the verified improvements. I also asked the agents to study *how* a public program had saved instructions and try a change of their own. For example, if two target numbers used the same intermediate value, could we reuse part of that calculation for a third target? I had them run the original and modified solvers from the same starting program, with the same random seed and CPU time. Then they replayed the resulting instructions to check that the program still produced every target. That reuse idea saved no instructions in the comparison.

**QCC.** A 15-minute job checked for new public circuits and kept the cheapest verified combination across the tasks. In seven separate research rounds per day, I asked the agents to look for an expensive operation, propose a replacement, and test it on RunPod. In one experiment they reduced a lookup inside the inverse-square-root circuit from 32 to 27 Toffoli gates per direction. That sounded promising until they put it back into the full circuit and ran the official verifier. The resulting circuit still cost more than our best one, so it didn’t earn a submission.

After each round I had the agents keep a separate record of what they tried, what they compared it with, and why they kept or dropped it. That kept later rounds from repeating failed experiments. When I had to decide whether to continue, I could go back and count exactly where the gains had come from.

## How much did I add to the public solutions?

My Santa logs accounted for 2,176 instructions saved. Of those, **2,025 (93%)** came from picking the shortest published answer for each puzzle and combining them. I found another **142** by running public search algorithms longer on my own compute. **About 9** came from methods I devised myself. The extra CPU time that found those 142 instructions helped my ranking. The nine were the ones I’d spent the most effort on, coming up with hypotheses and splitting the search into experiments. On December 2, when I stopped Santa to concentrate on QCC, my score of 125,176 put me in 94th place. Two days later, the same score was in 135th. [One public set of Santa solutions I used](https://www.kaggle.com/datasets/b05204047elias/elf-calculator-verified-best-programs/versions/9)

The big jump in QCC also began with someone else’s work. The submission that reached 18th used the A007 circuit released by team Entangled. Its bit indices exceeded what Kaggle’s scorer would accept. Working with the agents, I adapted the circuit to reuse an index once its previous value was no longer needed. We checked that the modified circuit gave the same results, and I submitted it. That let me use the public algorithm early. The next day I compared two versions under the same assumption of zero circuit failures. The public components, including the adaptation needed to submit A007, scored 33.75121741 in that calculation. My additional optimizations brought it to 33.75146713. **Under those conditions, my remaining edge was about 0.00025 points.** That afternoon I was 34th out of 4,188 teams on the public leaderboard. [Jack, who shared A007](https://www.kaggle.com/jackvd) · [QCC public leaderboard](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation/leaderboard)

## Why I stopped chasing gold

I wanted to finish the competition with a gold medal. Other teams had access to the solution behind my biggest jump. If more contenders showed up near the deadline with stronger entries, I would need to find another advantage. I didn’t have the time or budget to keep pace with people who could run far more agents and buy far more compute. Reaching 18th once made it tempting to pay for a few more weeks. If I missed gold at the end, though, I knew I’d regret both the money and the research time I’d given up. On December 4, I decided to stop.

## What I took away

Ten days earlier, I could have opened a quantum circuit competition page and had no idea where to begin. This time I worked with an agent to reproduce a public circuit, figure out why the scorer rejected it, and check that our fix gave the same answer. **That experience made me realize how much advances in AI agents have lowered the barrier to entering an unfamiliar field.** Having a working example I could test gave me somewhere to start and helped me see what I still needed to learn.

That changed how I think about my own field, too. In robotics, it’s easy for me to reach for a familiar method simply because I know it well. I want to keep learning as the field and its tools change, even when I already have a way of doing the work. When something outside robotics interests me, I want to start learning it before I feel qualified. Next time I’ll pick one working example, reproduce it, and measure what happens when I change one thing.

<!-- paper:ko -->

12월 3일, Kaggle 순위표에서 내 이름이 4,104팀 중 18위에 있었다. 그날 금메달권은 딱 18위까지였다. 11월 23일에 혼자 Kaggle Competitions Master에 도전해 보겠다고 시작했으니 열흘 만이었다. 평소 로봇을 연구하는 내가 양자 회로 대회에서 여기까지 왔다는 게 신기했다. 그런데 다음 날 실험 기록을 다시 펴 보면서 궁금해졌다. **다른 참가자도 같은 공개 풀이를 가져다 쓰면, 그때 내게 남는 점수는 얼마나 될까?**

## GPU를 기다리다 CPU로 옮겼다

첫 대회인 Name That LLM에서는 짧은 글을 읽고 18개 언어 모델 중 어느 모델이 썼는지 맞혔다. 공개 노트북을 재현해 내 계정에서도 0.719점을 받았다. 그다음부터는 두 모델 중 어느 쪽이 썼는지 자주 틀리는 글을 골라 보정 방법을 바꾸고, 점수가 어떻게 달라지는지 보고 싶었다. 문제는 실험 한 바퀴가 돌아오는 시간이었다. 한 노트북은 예시를 실제로 실행하는 데 8분 16초가 걸렸는데, 등록부터 예시 검증이 끝날 때까지는 7시간 42분이 걸렸다. 다른 날에는 후보 두 개가 9시간 22분째 GPU 배정을 기다리고 있었다. 로컬에서 다음 후보를 다 만들어 둬도 Kaggle이 제출 노트북을 실행해 줘야 다음 판단을 할 수 있었다. [Name That LLM 대회](https://www.kaggle.com/competitions/name-that-llm) · [재현한 공개 노트북 V3](https://www.kaggle.com/code/areebbb/0-719-preserve-glm-to-fable-corrections?scriptVersionId=372551661)

그래서 CPU로 점수를 올릴 수 있는 대회를 골랐다. Santa 2026은 계산기 퍼즐 1,000개를 가능한 한 적은 명령으로 푸는 문제다. 한 퍼즐에서 같은 답을 한 줄 짧게 만들면 전체 점수도 정확히 1 내려간다. Quantum Circuit Compilation(QCC)에서는 정해진 계산을 수행하면서 실행 비용이 더 낮은 양자 회로를 찾아야 했다. 두 대회 모두 후보를 만들고 검증하는 일을 내 **맥미니 M4 32GB**에서 바로 시작할 수 있었다. [Santa 2026 대회](https://www.kaggle.com/competitions/santa-2026) · [QCC 대회](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation)

후보 하나를 시험할 때는 괜찮았다. 여러 탐색을 동시에 돌리고 하나가 끝날 때마다 바로 다음 작업을 올리면서 맥미니를 너무 혹사시켰다. 기기가 과하게 뜨거워졌고, 그동안에는 다른 작업을 할 수가 없었다. 이런 방식으로는 대회를 계속할 수 없었다. 결국 긴 탐색과 대량 검증은 RunPod에서 자원을 빌려 돌리고, 맥미니에는 작업을 보내고 결과와 제출 상태를 확인하는 일을 남겼다. GPU가 비기를 기다리던 때와 달리 내가 원할 때 실험을 늘릴 수 있었다. 그때부터는 실험을 한 번 더 돌릴 때마다 비용도 내가 부담했다. [RunPod](https://www.runpod.io/)

## 자동화는 어떻게 돌렸나

Orca에 실험을 예약해 두고, 에이전트에게 전공 교재와 논문 원문, 상위권 참가자의 공개 코드, 기술 보고서, 대회 공식 자료에서 점수를 올릴 만한 아이디어를 찾아보게 했다. Santa에서는 이렇게 모은 아이디어가 100개였다. 실제로 CPU 시간을 쓰기 전에는 현재 풀이의 어느 부분을 바꿀지, 왜 점수가 좋아질 거라고 보는지, 어떤 결과가 나오면 그 아이디어를 접을지까지 적게 했다.

**Name That LLM.** 아침마다 Codex가 재현할 수 있는 공개 노트북 중 가장 점수가 높은 버전과 이전 실험의 오답을 살펴보게 했다. 후보 다섯 개를 시험하되 한 번에 한 가지를 바꾸고, 같은 문단에서 새로 맞힌 수와 원래 맞혔다가 틀린 수를 함께 세게 했다. 예를 들어 같은 질문에 대한 두 Gemini 버전의 답변을 짝지어 학습하면 둘을 더 잘 구분할 수 있을지 시험했다. 로컬 검증에서 오답 5개를 고쳤지만 원래 맞혔던 13개를 새로 틀려서 이 후보는 접었다. 맥미니의 추적기는 Kaggle 실행이 끝나는지 지켜보다가 출력과 남은 제출 횟수를 확인했다.

**Santa 2026.** 15분마다 공개 풀이를 확인해 1,000개 퍼즐 각각에서 더 짧은 프로그램이 나오면 직접 실행해 보고 합쳤다. 에이전트에게는 공개 풀이가 *어떤 계산을 줄였는지* 살펴보고 직접 변형도 만들어 보게 했다. 예를 들어 목표 숫자 두 개를 만드는 식이 같은 중간값을 쓴다면, 그 중간값을 만드는 과정도 세 번째 목표에 재사용할 수 있을까? 원본과 수정본에 같은 시작 프로그램과 난수 시드를 주고 똑같은 CPU 시간 동안 탐색하게 했다. 마지막에는 나온 명령을 처음부터 실행해 모든 목표 숫자가 만들어지는지 확인했다. 이 재사용 아이디어로는 비교 실험에서 한 줄도 줄이지 못했다.

**QCC.** 15분마다 새 공개 회로를 검증하고, 과제별로 비용이 가장 낮은 회로를 조합했다. 별도로 하루 일곱 번 연구 회차를 돌려 에이전트에게 비용이 큰 연산을 찾고, 대체할 방법을 제안하고, RunPod에서 시험하게 했다. 한 번은 역제곱근 회로에서 값을 조회하는 데 쓰는 토폴리 게이트를 한 방향당 32개에서 27개로 줄였다. 그 부분을 전체 회로에 다시 넣고 공식 검증기로 측정해 보니 여전히 기존 최선 회로보다 비용이 높았다. 이 후보도 제출하지 않았다.

매 회차에 무엇을 시도했고, 무엇과 비교했으며, 어떤 이유로 채택하거나 접었는지 따로 기록했다. 덕분에 다음 회차에서 실패한 실험을 반복하지 않을 수 있었다. 도전을 계속할지 결정할 때도 기록을 다시 열어 실제 점수가 어디서 나왔는지 셀 수 있었다.

## 공개 풀이 위에 내가 더한 점수

Santa에서 실험 기록을 출처별로 합산해 보니, 줄인 명령 2,176개 중 **2,025개(93%)**는 다른 참가자들이 공개한 답을 퍼즐별로 골라 합친 결과였다. **142개**는 공개 탐색 알고리즘을 내 계산 자원으로 더 돌려서 찾았고, **약 9개**가 직접 고안한 방법에서 나왔다. 내 CPU 시간을 써서 얻은 142개도 순위를 올리는 데 도움이 됐다. 다만 여러 가설을 세우고 작업을 나눠 가장 공들여 찾았던 몫은 마지막 9개였다. 12월 2일 Santa를 멈추고 QCC에 자원을 모았을 때는 125,176점으로 94위였다. 이틀 뒤 같은 점수로 다시 보니 135위였다. [Santa에서 사용한 공개 풀이 묶음](https://www.kaggle.com/datasets/b05204047elias/elf-calculator-verified-best-programs/versions/9)

QCC에서도 순위가 크게 뛴 계기는 공개 풀이였다. 18위에 올랐을 때는 Entangled 팀이 공개한 A007 회로를 썼다. 이 회로를 그대로 제출하면 Kaggle 채점기가 허용하는 비트 번호 한도를 넘었다. 에이전트와 함께 이미 쓰임이 끝난 비트 번호를 재사용하도록 회로를 바꾸고, 같은 계산 결과가 나오는지 확인한 뒤 제출했다. 덕분에 남들이 공개한 알고리즘을 일찍 활용할 수 있었다. 다음 날 그 작업까지 마친 공개 부품 조합과 거기에 내 쪽 최적화를 더한 조합을 비교했다. 회로 실행 실패가 0회라고 놓고 계산한 점수는 33.75121741에서 33.75146713으로 올랐다. **그 조건에서 내가 더 확보한 우위는 약 0.00025점**이었다. 그날 오후 공개 순위는 4,188팀 중 34위였다. [A007을 공유한 참가자 Jack](https://www.kaggle.com/jackvd) · [QCC 공개 순위표](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation/leaderboard)

## 금메달 도전을 멈춘 이유

내 목표는 마감 후에 금메달을 받는 것이었다. 그런데 내가 가장 크게 올라간 방법은 다른 참가자도 쓸 수 있었다. 대회 후반에 더 많은 사람이 좋은 풀이를 들고 상위권으로 들어오면, 나는 그때부터 다시 앞설 방법을 찾아야 했다. 에이전트를 더 많이 돌리고 계산 자원도 훨씬 많이 투입할 수 있는 참가자들과 마감까지 경쟁하기에는 내 시간과 예산이 부족했다. 18위를 한 번 찍었다는 이유로 몇 주 더 비용을 치렀다가 금메달을 놓친다면, 그동안 들인 돈도 내 연구에 쓸 수 있었던 시간도 너무 아까울 것 같았다. 그래서 12월 4일, 이번 도전은 여기서 접기로 했다.

## 이번 도전에서 느낀 점

열흘 전의 나라면 양자 회로 대회 페이지를 열어 보고 어디서부터 손을 대야 할지 몰랐을 것이다. 이번에는 에이전트와 함께 공개 회로 하나를 재현하고, 채점기가 왜 거부하는지 찾아내고, 고친 회로가 같은 답을 내는지 확인하는 데까지 갔다. **에이전트가 이만큼 발전하면서 낯선 분야에 들어가는 장벽이 정말 많이 낮아졌다는 걸 체감했다.** 직접 돌려 볼 예제가 하나 있으니 어디서 시작할지 알 수 있었고, 내가 무엇을 더 공부해야 하는지도 보였다.

내가 오래 해 온 로봇 연구도 돌아보게 됐다. 잘 아는 방법이 있으면 자연히 그쪽으로 손이 간다. 경험이 쌓였다는 이유로 새 도구나 방법을 배우는 일을 미루지 말고, 분야가 달라지는 만큼 내 방식도 계속 바꿔 가야겠다. 낯선 분야도 관심이 생기면 아는 게 적다고 겁부터 먹지 말고 적극적으로 배워 보고 싶다. 다음에도 작동하는 예제 하나를 골라 직접 재현하고, 내 손으로 한 가지를 바꿨을 때 무엇이 달라지는지 확인하는 데서 시작하려 한다.
