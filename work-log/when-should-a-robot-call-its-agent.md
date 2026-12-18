---
description: "When should a robot call a reasoning agent? Twenty papers reveal which failures need a new plan and which can be handled by fast local feedback."
layout: bilingual-post
title: "Robot-Use Agents: When Should a Robot Call Its Agent?"
title_ko: "로봇은 언제 에이전트를 다시 호출해야 할까?"
nav_exclude: true
section: work-log
date: 2026-12-07
tags:
  - Korean
  - English
  - Work
  - Personal Research
language: en
summary: "A connector can go in correctly and still take six minutes. Twenty papers helped me separate time spent thinking, feedback that a program can use immediately, and failures that really need a new plan."
summary_ko: "Contact Harness가 커넥터를 끝까지 꽂는 데는 평균 6분 넘게 걸렸다. 로봇이 센서 피드백으로 바로잡을 수 있는 동작은 무엇이고, 언제 에이전트를 다시 불러야 할까? 논문 20편의 실험에서 그 답을 찾아봤다."
comments: true
comment_id: "work-log-when-should-a-robot-call-its-agent"
permalink: /work-log/when-should-a-robot-call-its-agent/
---

I started with two questions. If a robot asks a large model what to do next after every move, how much time does it spend waiting? If the model writes a program ahead of time, what happens the first time somebody moves the object? Two physical experiments gave me different answers to those questions.

**Contact Harness** began each trial with a connector already in the gripper. It fully inserted 136 of 150 connectors, yet successful trials averaged **378 seconds** and **23.1 high-level decisions**. The authors attributed **90.4%** of the measured time to model inference and acquiring observations. **FORCA** developed its wiping program on a stationary vase. When a person moved the vase, the unchanged program read the wrist force at **100 Hz**. It removed **93% of the marks**, versus **21%** for the vision-only variant. A program written in advance can still react to something its author never saw. The designer has to give it a measurement that reveals the error and an action that can correct it. [Contact Harness, Table 1](https://arxiv.org/pdf/2611.29377v1#page=6) · [FORCA, Table II](https://arxiv.org/pdf/2610.31841v1#page=5)

## What counts as a call?

A Robot-Use Agent (RUA) observes the scene and uses tools to make the robot act. One tool call might specify a gripper pose, run a program until contact, or delegate an entire pick-and-place subtask to a learned policy. All three can appear as one decision in a log. For a moving object, I want the elapsed time from a physical change to the **first corrective motion**. For an insertion line, I also want the time until the finished connector is ready for the next operation.

| Design choice | What the authors measured | What I would watch in deployment |
| --- | --- | --- |
| Call only when the program needs help | Across five matched simulators before code refinement, fixed X-Harness code scored **37.8%** with zero calls, an error-triggered agent **41.7%** with 0.9 calls per episode, and an online tool agent **46.1%** with 6.7. [X-Harness, Appendix F](https://arxiv.org/pdf/2611.34778v1#page=19) | Can the monitor recognize a missed grasp while it is still recoverable? |
| Think while the robot is moving | Across 25 physical task–platform settings, ACAP reduced task-balanced time from **19.04 to 13.67 min**. Unfinished trials counted as at least 30 min. [ACAP, Table 1](https://arxiv.org/pdf/2611.31205v1#page=8) | An arm can prepare the next flower while the other inserts one. Two arms approaching the same vase still need coordination. |
| Keep the fast controller on fresh input | In ARP-Agent’s asynchronous simulator, increasing the median age of the observation behind a plan from **9.6 to 43.7 s** reduced success from **43.9% to 35.5%**. [ARP-Agent, Table 6](https://arxiv.org/pdf/2611.05155v2#page=8) | Does the plan arriving now still match what the gripper holds? |
| Train the model to issue shorter tool calls | Fast-RUA reported **under 1 s** from submitting an observation to receiving a complete tool call. On five new physical tasks, success with the same tools went from **9/50** for the base model to **35/50** after training. [Fast-RUA, Figs. 5–6 and Table 2](https://arxiv.org/pdf/2612.06021v1#page=8) | Tool execution and robot movement come afterward. Simply shortening the reasoning budget took the same PEAR model from **74.4% to 21.9%** on LIBERO. [PEAR, Fig. 9](https://arxiv.org/pdf/2611.18562v2#page=9) |

## What stays fixed when a program generalizes?

**The same task with a new layout.** PyRUA-Dex developed one program per task. Across eleven DexJoCo tasks (six single-arm and five bimanual), frozen programs achieved **81.0%** under full randomization, versus **78.2%** for an online agent at the same control-step budget. The frozen programs used zero runtime LLM tokens, while the online agent averaged 7.5 million per episode. Preparing the programs took exploration and refinement. Repeating an established task is where that investment can pay back. [PyRUA-Dex, §4.5](https://arxiv.org/pdf/2611.33144v1#page=10)

**The same program under new physics.** FORCA’s wrist signal revealed loss of surface contact in time for a local correction. Its other task tells a different story. When the object or surface changed in a striking task, the authors needed **two further program revisions on average**. Developing the door-handle program took 17 iterations, averaging ten minutes of inference and three minutes of robot time each. I would record both the first successful deployment and the hundredth repetition. [FORCA, Tables II and IV](https://arxiv.org/pdf/2610.31841v1#page=7)

**A new task that requires new code.** Code as Policies generates a program for each instruction. ASPIRE goes a step further and gives the programmer skills discovered on earlier tasks. With skills from 90 short tasks, held-out long-task success rose from **4.7% to 30.5%** with no debugging on the test tasks. Bowl-in-drawer and mug-in-microwave still scored zero on both variants. CaAP tests another deployment scenario where on-site adaptation is allowed. Its LIBERO-PRO cold-start score was **53.9%** if the goal was reached at any point and **49.6%** in the final state. Fifteen adaptation trials and about 19 validation trials per task brought ever-success to **73.1%**. [Code as Policies, Table III](https://arxiv.org/pdf/2209.07753v4#page=6) · [ASPIRE, Tables 8–9](https://arxiv.org/pdf/2607.00272v2#page=26) · [CaAP, Fig. 5](https://arxiv.org/pdf/2611.40563v1#page=7)

## What a success rate leaves out

- **Does the world keep moving?** OpenRUA’s Opus 5 reached **99.0% on CaP-Bench** (700 trials), **87.0% on LIBERO-PRO** (800) and **39.4% on RoboCasa365** (500). Physics paused during deliberation, up to 500 model turns and 240 active minutes were available, and reaching the goal once earned success. LIBERO-Dynamic gives a contrasting measurement on a VLA. Allowing 147 ms of inference to elapse in the simulated world gave the same π₀.₅ checkpoint **43.1%** with synchronous waiting and **48.4%** with a queue, at the best tested horizon for each. [OpenRUA, Appendix C](https://arxiv.org/pdf/2610.02459v1#page=21) · [LIBERO-Dynamic, Table 5](https://arxiv.org/pdf/2610.24579v1#page=18)
- **Who checks that the action worked?** In JustRUA, review of 21 low-scoring first attempts found strategy errors in eight tasks, collisions in six and unstable grasps in six, with overlap. The early Astra study stopped its formal hardware evaluation after damage. Reasoning on Call shows what a separate monitor can contribute. On three physical tasks, the policy completed **9/30**, history and monitoring **17/30**, and selective intervention **22/30**. InteractVLA gives the planner another kind of evidence by projecting the proposed motion back into the camera image. [JustRUA, Table 10](https://arxiv.org/pdf/2611.16009v1#page=15) · [Early Astra, hardware trials](https://arxiv.org/pdf/2609.24170v2#page=9) · [Reasoning on Call, Fig. 6](https://arxiv.org/pdf/2611.26341v1#page=8) · [InteractVLA, Fig. 3](https://arxiv.org/pdf/2611.22584v1#page=3)
- **What does another check cost?** On physical bulb tightening, TouchMem’s fixed representation-matched skills achieved **2/20** with vision and **16/20** with tactile features. With those features held fixed, the previous log already achieved **13/20**. On weight sorting the previous log achieved **14/20 in 18.3 s**, versus **13/20 in 56.0 s** for TouchMem. ManipISA also found that adding execution feedback to Fable 5.2 raised simulated success from **53.33% to 54.76%** while model-token cost per success more than doubled. [TouchMem, Table S2](https://arxiv.org/pdf/2612.01109v1#page=19) · [ManipISA, Table 2](https://arxiv.org/pdf/2612.05002v1#page=7)
- **Which budget produced the score?** In a separate web technical report, the OpenRUA team re-counted the same 210 public RoboDawn trajectories. **99** reached the goal over their full recorded length, **two** within the default step limit. Agentic Data Curation illustrates a legitimate place to spend extra compute upfront. An agent improved the training data and recipe until student policies averaged **98.0%** on eleven simulated single tasks, up from **31.4%**. At deployment only the student runs. I would report the development budget and the deployment budget for each approach. [OpenRUA team’s technical report](https://openrua.ai/revisiting-rua) · [Agentic Data Curation, Table 2](https://arxiv.org/pdf/2612.06252v1#page=6)

## The 20 papers, by question

| Question | Bilingual paper notes |
| --- | --- |
| How are agent results measured? | [Early Astra](/paper/p/2609.24170/), [OpenRUA](/paper/p/2610.02459/), [JustRUA](/paper/p/2611.16009/), [LIBERO-Dynamic](/paper/p/2610.24579/) |
| When should reasoning run? | [X-Harness](/paper/p/2611.34778/), [ACAP](/paper/p/2611.31205/), [Reasoning on Call](/paper/p/2611.26341/), [ARP-Agent](/paper/p/2611.05155/), [Fast-RUA](/paper/p/2612.06021/), [PEAR](/paper/p/2611.18562/) |
| What can a program reuse? | [Code as Policies](/paper/p/2209.07753/), [ASPIRE](/paper/p/2607.00272/), [PyRUA-Dex](/paper/p/2611.33144/), [CaAP](/paper/p/2611.40563/) |
| How does contact change an action? | [FORCA](/paper/p/2610.31841/), [Contact Harness](/paper/p/2611.29377/), [TouchMem](/paper/p/2612.01109/) |
| Where should verification and learning happen? | [InteractVLA](/paper/p/2611.22584/), [ManipISA](/paper/p/2612.05002/), [Agentic Data Curation](/paper/p/2612.06252/) |

<!-- paper:ko -->

로봇이 한 동작을 마칠 때마다 모델에 다음 행동을 묻는다면, 작업 시간 중 얼마를 답을 기다리는 데 쓸까? 모델이 동작을 미리 코드로 써 두면 또 다른 질문이 생긴다. 작업 도중 누군가 물체를 옮겨도 그 코드는 통할까?

**Contact Harness** 실험에서 로봇은 커넥터를 이미 쥔 채로 시작했다. 150번 시도해 **136번** 끝까지 꽂았다. 성공한 경우에도 평균 **378초**가 걸렸고, 그동안 에이전트는 다음 동작을 평균 **23.1번** 골랐다. 연구진이 잰 시간의 **90.4%**는 모델이 추론하고 다음 판단에 쓸 센서 정보를 받아오는 데 들었다. [Contact Harness, 표 1](https://arxiv.org/pdf/2611.29377v1#page=6)

**FORCA** 연구진은 탁자에 놓인 꽃병을 닦도록 프로그램을 짠 뒤, 사람이 꽃병을 손에 들고 움직이는 동안 같은 코드를 실행했다. 로봇은 손목에 걸리는 힘을 **초당 100번(100 Hz)** 읽으며 지우개가 꽃병에 닿도록 움직임을 조절했다. 꽃병에 펜으로 그어 둔 선의 **93%**가 지워졌다. 카메라 영상만 쓰는 코드로는 **21%**를 지웠다. 장면이 달라졌을 때 에이전트를 다시 불러야 하는지는 프로그램이 무엇을 감지하고 스스로 어떻게 대응할 수 있는지에 달려 있다. [FORCA, 표 II](https://arxiv.org/pdf/2610.31841v1#page=5)

## 호출 한 번에 로봇은 어디까지 움직일까?
{: id="한-번의-호출로-로봇은-무엇을-하나" }

Robot-Use Agent(RUA)는 장면을 관찰하고 로봇이 쓸 도구를 골라 호출한다. 같은 도구 호출 한 번이라도 어떤 도구를 골랐는지에 따라 로봇이 하는 일이 달라진다. 그리퍼를 옮길 위치와 방향만 지정할 수도 있고, 표면에 닿을 때까지 움직이는 프로그램을 실행할 수도 있다. 물체를 집어 다른 곳에 놓는 일 전체를 센서 입력을 보고 동작을 고르는 학습 모델(policy)에 맡기기도 한다. 그래서 움직이는 물체를 다루는 로봇이라면, 나는 물체가 움직인 순간부터 로봇이 **처음으로 동작을 바로잡을 때까지** 얼마나 걸렸는지 보고 싶다. 조립 라인이라면 커넥터를 끝까지 꽂아 다음 공정을 시작할 수 있는 시점도 중요하다.

| 에이전트는 언제 판단하나? | 논문에서 측정한 결과 | 실제 로봇에서 확인할 점 |
| --- | --- | --- |
| 프로그램이 실패를 감지할 때 | X-Harness는 코드를 반복해서 개선하기 전, 같은 벤치마크 5종에서 세 방식을 비교했다. 미리 짠 코드만 실행하면 성공률은 **37.8%**였다. 실패를 감지했을 때 모델을 부르면 **41.7%**(시행당 평균 0.9회 호출), 에이전트가 실행 중에 도구를 고르면 **46.1%**(평균 6.7회 호출)였다. [X-Harness, 부록 F](https://arxiv.org/pdf/2611.34778v1#page=19) | 그리퍼가 빈 채로 닫히면 프로그램이 제때 알아차리고 다시 잡을 수 있을까? |
| 로봇이 움직이는 동안 다음 동작을 정할 때 | ACAP은 실제 로봇에서 과제와 플랫폼을 조합한 25가지 조건을 비교했다. 조건마다 같은 가중치를 주어 평균을 냈을 때, 작업 시간은 에이전트 하나가 로봇 전체를 제어하면 **19.04분**, 부위별 에이전트가 협업하면 **13.67분**이었다. 과제를 마치지 못한 시행은 최소 30분으로 계산했다. [ACAP, 표 1](https://arxiv.org/pdf/2611.31205v1#page=8) | 한 팔이 꽃을 꽂는 동안 다른 팔은 다음 꽃을 준비할 수 있다. 두 팔이 같은 꽃병 입구에 접근할 때는 어느 팔이 먼저 들어갈지 정해야 한다. |
| 이전 계획을 실행하면서 새 계획을 받을 때 | ARP-Agent는 RoboLab-120 시뮬레이션에서 **장면을 관측한 순간부터 그 관측으로 만든 새 계획을 적용할 때까지** 걸린 시간(plan age)을 쟀다. 이 시간의 중앙값은 기본 설정에서 **9.6초**, 계획 계산을 네 배로 늦춘 설정에서 **43.7초**였다. 성공률은 각각 **43.9%**와 **35.5%**였다. [ARP-Agent, 표 6](https://arxiv.org/pdf/2611.05155v2#page=8) | 계획을 세우는 동안에도 로봇은 움직인다. 방금 받은 계획이 지금 그리퍼가 쥐고 있는 물체와 맞는가? |
| 모델이 짧게 추론하고 곧바로 도구를 호출할 때 | Fast-RUA는 관측을 입력받은 뒤 완성된 도구 호출 명령을 내놓기까지 **1초 미만**이 걸렸다. 학습에서 보지 못한 과제 5개를 실제 로봇으로 총 50번 시도했다. 같은 도구를 제공했을 때 기본 모델은 **9번**, 추가 학습을 거친 Fast-RUA는 **35번** 성공했다. [Fast-RUA, 그림 5–6 및 표 2](https://arxiv.org/pdf/2612.06021v1#page=8) | 명령이 나온 뒤에는 도구를 실행하고 로봇을 움직일 시간이 더 든다. 판단에 쓸 시간을 줄이면 정확도도 달라질 수 있다. PEAR에서는 같은 모델의 추론 설정을 `xhigh`에서 `low`로 낮추자 LIBERO 성공률이 **74.4%에서 21.9%**로 떨어졌다. [PEAR, 그림 9](https://arxiv.org/pdf/2611.18562v2#page=9) |

## 무엇이 바뀌어도 같은 코드를 쓸 수 있을까?
{: id="코드가-일반화할-때-무엇을-고정했나" }

**같은 과제에서 물체의 시작 위치가 달라진다면?** PyRUA-Dex 연구진은 DexJoCo의 조작 과제 11개(한 팔 6개, 두 팔 5개)에 각각 프로그램을 하나씩 만들었다. 평가할 때는 물체를 놓는 위치와 탁자 높이뿐 아니라 카메라의 위치와 방향, 조명, 상판의 무늬까지 무작위로 바꿨다. 프로그램을 그대로 실행했을 때의 성공률은 **81.0%**였다. 제어 스텝 수에 같은 상한을 두고 실행 중에 LLM에 다음 동작을 묻는 방식도 시험했다. 이때 성공률은 **78.2%**였고, 시행당 평균 750만 개의 토큰을 썼다. 완성된 프로그램은 실행 중에 LLM을 호출하지 않았다. 동작을 탐색하고 코드를 다듬는 비용은 개발할 때 든다. 같은 과제를 자주 반복할수록 미리 코드를 만들어 둘 이유가 커진다. [PyRUA-Dex, §4.5](https://arxiv.org/pdf/2611.33144v1#page=10) · [실험에서 바꾼 조건, 부록 A](https://arxiv.org/pdf/2611.33144v1#page=16)

**물체가 힘을 받았을 때 움직이는 방식이 달라진다면?** FORCA가 꽃병을 닦을 때는 손목에 걸리는 힘이 줄면 지우개를 표면 쪽으로 더 밀 수 있었다. 물체를 쳐서 목표 지점까지 미끄러뜨리는 과제는 달랐다. 물체나 바닥 표면이 바뀌면 같은 동작으로도 물체가 미끄러지는 거리가 달라져, 연구진은 첫 시도 뒤 코드를 **평균 두 번 더 수정**했다. 문손잡이를 여는 프로그램도 완성하기까지 17차례 시도했다. 한 차례에 모델이 추론하는 시간은 평균 10분, 로봇이 움직이는 시간은 평균 3분이었다. 이런 시스템이라면 첫 성공까지 들인 시간과 완성된 코드를 백 번째 실행할 때 걸리는 시간을 따로 보고 싶다. [FORCA, 표 II·IV](https://arxiv.org/pdf/2610.31841v1#page=7)

**과제 자체가 달라진다면?** Code as Policies는 새로운 지시를 받을 때마다 코드를 짠다. ASPIRE는 그때 이전 과제에서 검증한 해결법(skill)을 참고한다. 물체 위치를 잘못 짚었을 때 어떻게 다시 찾을지, 어떤 자세로 잡을지 같은 요령이다. 여러 단계가 필요한 새 과제에서 코드를 작성할 때, 짧은 과제 90개에서 얻은 해결법을 제공하자 평균 성공률이 **4.7%에서 30.5%**로 올랐다. 평가 중에는 코드를 디버깅할 기회가 없었다. 그릇을 서랍에 넣거나 머그잔을 전자레인지에 넣는 과제는 이전 해결법을 참고해도 한 번도 성공하지 못했다. [Code as Policies, 표 III](https://arxiv.org/pdf/2209.07753v4#page=6) · [ASPIRE, 표 8–9](https://arxiv.org/pdf/2607.00272v2#page=26)

CaAP는 새 과제를 현장에서 연습할 기회가 있을 때도 평가했다. LIBERO-PRO에서 연습 없이 시작했을 때, 도중에 한 번이라도 목표를 달성한 비율은 **53.9%**, 마지막 순간에도 목표 조건을 충족한 비율은 **49.6%**였다. 연구진은 과제마다 15번 시도하며 코드를 개선한 뒤 평균 약 19번 더 실행해 최종 프로그램을 골랐다. 이렇게 고른 코드는 새로운 초기 조건에서 평가했다. 한 번이라도 목표를 달성한 비율은 **73.1%**로 올랐다. [CaAP, 그림 5](https://arxiv.org/pdf/2611.40563v1#page=7)

## 성공률을 읽을 때 함께 볼 네 가지
{: id="성공률-옆에서-확인할-네-가지" }

- **모델이 생각하는 동안에도 물체는 움직였나?** OpenRUA에서 Opus 5의 성공률은 **CaP-Bench 99.0%**(700회), **LIBERO-PRO 87.0%**(800회), **RoboCasa365 39.4%**(500회)였다. 로봇에 제어 명령을 보내야 시뮬레이션 시간이 흘렀고, 모델이 답을 계산하는 동안에는 장면이 그대로였다. 한 시행에 최대 500턴, 추론과 도구 실행을 포함해 최대 240분까지 쓸 수 있었고, 도중에 한 번이라도 목표에 도달하면 성공으로 쳤다. LIBERO-Dynamic은 같은 π₀.₅ 모델이 다음 동작을 계산하는 **147밀리초** 동안에도 물체가 움직이도록 했다. 새 명령이 올 때까지 로봇이 기다리면 성공률은 **43.1%**, 미리 계산해 둔 동작을 이어 가면 **48.4%**였다. 두 방식 모두 다음 계획을 요청하는 간격을 바꿔 가며 시험했고, 여기서는 방식별 최고 성공률을 비교했다. [OpenRUA, 부록 C](https://arxiv.org/pdf/2610.02459v1#page=21) · [LIBERO-Dynamic, 표 5](https://arxiv.org/pdf/2610.24579v1#page=18)
- **로봇이 의도한 대로 움직였는지 누가 확인했나?** JustRUA 연구진이 첫 시도에서 점수가 낮았던 과제 21개를 살펴보니, 전략을 잘못 고른 과제가 8개, 충돌한 과제가 6개, 물체를 안정적으로 잡지 못한 과제가 6개였다. 한 과제에서 여러 문제가 나타나기도 했다. 초기 Astra 연구진은 장비가 손상된 뒤 실제 로봇 평가를 중단했다. Reasoning on Call은 세 과제를 실제 로봇으로 총 30번 시도했다. 학습된 policy만 실행하면 **9번**, 실행 기록을 남기고 진행 상황을 감시하면 **17번**, 필요할 때 에이전트가 개입해 동작이나 계획을 수정하면 **22번** 과제를 마쳤다. InteractVLA에서는 로봇이 따를 궤적을 카메라 영상 위에 겹쳐 보여 줘서, 에이전트가 움직이기 전에 경로를 검토할 수 있다. [JustRUA, 표 10](https://arxiv.org/pdf/2611.16009v1#page=15) · [초기 Astra 실물 실험](https://arxiv.org/pdf/2609.24170v2#page=9) · [Reasoning on Call, 그림 6](https://arxiv.org/pdf/2611.26341v1#page=8) · [InteractVLA, 그림 3](https://arxiv.org/pdf/2611.22584v1#page=3)
- **한 번 더 확인하는 데 시간과 비용이 얼마나 들었나?** TouchMem의 전구 조이기 실험에서는 입력 방식별로 준비한 동작 코드를 고정해 실제 로봇에서 20번씩 실행했다. 카메라 영상만 쓰면 **2번**, 촉각 센서에서 접촉 상태를 나타내는 특징값을 뽑아 쓰면 **16번** 성공했다. 같은 촉각 정보를 쓰되 직전 시행의 기록만 참고해도 **13번** 성공했다. 물체를 무게별로 나누는 과제에서는 직전 기록을 쓰는 쪽이 **20번 중 14번** 성공했고 평균 **18.3초**가 걸렸다. 접촉 상태를 추가로 확인하는 TouchMem은 **20번 중 13번** 성공했고 평균 **56.0초**가 걸렸다. ManipISA에서 Fable 5.2가 실행 결과를 받아 다음 행동을 정하도록 하자 시뮬레이션 성공률이 **53.33%에서 54.76%**로 올랐고, 성공 한 건당 모델 호출 비용은 두 배 넘게 늘었다. [TouchMem, 표 S2](https://arxiv.org/pdf/2612.01109v1#page=19) · [ManipISA, 표 2](https://arxiv.org/pdf/2612.05002v1#page=7)
- **성공할 때까지 몇 번의 동작을 허용했나?** OpenRUA 팀은 별도 기술 보고서에서 RoboDawn의 공개 실행 기록 210개에 두 가지 기준을 적용했다. 기록 끝까지 보면 **99개**에서 목표에 도달했지만, 벤치마크가 기본으로 허용한 스텝 수 안에 도달한 기록은 **2개**였다. 계산을 언제 했는지도 중요하다. Agentic Data Curation에서는 로봇을 투입하기 전에 에이전트가 시연 데이터와 학습 설정을 개선했다. 시뮬레이션 과제 11개에서 초기 시연 데이터로 학습한 policy의 평균 성공률은 **31.4%**였고, 에이전트가 개선한 뒤에는 **98.0%**였다. 실제로 과제를 수행할 때는 학습된 policy만 실행한다. 이런 수치를 비교할 때 나는 개발에 한 번 들인 비용과 로봇이 과제를 수행할 때마다 드는 비용을 따로 본다. [OpenRUA 팀 기술 보고서](https://openrua.ai/revisiting-rua) · [Agentic Data Curation, 표 2](https://arxiv.org/pdf/2612.06252v1#page=6)

## 질문별로 읽는 논문 20편

| 질문 | 한·영 논문 해설 |
| --- | --- |
| 에이전트가 과제를 마쳤다는 걸 어떻게 판정했나? | [초기 Astra](/paper/p/2609.24170/), [OpenRUA](/paper/p/2610.02459/), [JustRUA](/paper/p/2611.16009/), [LIBERO-Dynamic](/paper/p/2610.24579/) |
| 로봇은 언제 모델을 다시 불러야 하나? | [X-Harness](/paper/p/2611.34778/), [ACAP](/paper/p/2611.31205/), [Reasoning on Call](/paper/p/2611.26341/), [ARP-Agent](/paper/p/2611.05155/), [Fast-RUA](/paper/p/2612.06021/), [PEAR](/paper/p/2611.18562/) |
| 이전에 만든 코드 중 어떤 부분을 다시 쓸 수 있나? | [Code as Policies](/paper/p/2209.07753/), [ASPIRE](/paper/p/2607.00272/), [PyRUA-Dex](/paper/p/2611.33144/), [CaAP](/paper/p/2611.40563/) |
| 로봇은 접촉을 감지한 뒤 동작을 어떻게 바꾸나? | [FORCA](/paper/p/2610.31841/), [Contact Harness](/paper/p/2611.29377/), [TouchMem](/paper/p/2612.01109/) |
| 동작을 언제 검증하고, 그 결과를 어디에 활용하나? | [InteractVLA](/paper/p/2611.22584/), [ManipISA](/paper/p/2612.05002/), [Agentic Data Curation](/paper/p/2612.06252/) |
