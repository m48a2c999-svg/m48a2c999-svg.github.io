// Stage 2 · Middle (Day 11–20)
window.COURSE = window.COURSE || [];
window.COURSE.push(
{
 d:11,s:2,t:"Marco의 디자인 스튜디오 방문",
 scene:"Marco의 회사 스튜디오. 수석 디자이너 Sara를 소개받고, 서로의 경험을 이야기합니다.",
 goal:"\"~해 본 적 있다/없다\"를 현재완료로 자연스럽게 말하기.",
 rules:[
  ["have/has + 과거분사(p.p.) = 지금까지 살면서 ~해 본 적이 있다 (경험)","I've visited many studios in Paris."],
  ["질문은 Have you ever + p.p.? / 부정은 I've never + p.p.","Have you ever tried Korean food? / I've never been to Korea."],
  ["been to = 가 본 적 있다. (gone to는 \"가서 지금 여기 없다\")","I've been to Milan twice."],
  ["yesterday, in 2019처럼 구체적인 과거 시점이 붙으면 과거형","I went to Rome in 2019. (I've been to Rome in 2019 ✗)"]
 ],
 wrong:[
  ["Have you ever went to Korea?","Have you ever been to Korea?","have 뒤에는 p.p."],
  ["I have visit Paris twice.","I've visited Paris twice.","visit → visited"],
  ["I've been to Rome last year.","I went to Rome last year.","last year → 과거형"],
  ["She has ever worked in Asia.","She has worked in Asia.","ever는 주로 의문문에"],
  ["I never have tried it.","I've never tried it.","never는 have와 p.p. 사이"]
 ],
 pats:[
  ["Have you ever been to Korea?","한국에 가 본 적 있어요?"],
  ["I've been to Milan twice.","밀라노는 두 번 와 봤어요."],
  ["I've never tried this before.","이건 한 번도 먹어 본 적 없어요."],
  ["Have you ever worked with Asian clients?","아시아 고객과 일해 본 적 있으세요?"],
  ["How many times have you been here?","여기 몇 번이나 와 보셨어요?"],
  ["I've heard a lot about you.","말씀 많이 들었어요."]
 ],
 A:{h:"괄호 안 동사를 현재완료 또는 과거형으로",q:["Have you ever (be) to Seoul?","I (never / eat) real Korean food.","She (work) with Asian clients many times.","We (visit) the factory last Monday.","(you / ever / try) Korean BBQ?","I (meet) him three times so far.","He (go) to Seoul in 2019.","They (never / see) a building like this.","How many times (you / be) to Milan?","I (see) your project online yesterday."],a:["been","'ve never eaten","has worked","visited","Have you ever tried","'ve met","went","'ve never seen","have you been","saw"]},
 B:{h:"틀린 곳 고치기",q:["Have you ever went to Korea?","I have visit Paris twice.","I've been to Rome last year.","She has ever worked in Asia.","I never have tried it."],a:["Have you ever been to Korea?","I've visited Paris twice.","I went to Rome last year.","She has worked in Asia.","I've never tried it."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["한국에 가 본 적 있어요?","밀라노는 두 번 와 봤어요.","이건 한 번도 먹어 본 적 없어요.","아시아 고객과 일해 본 적 있으세요?","말씀 많이 들었어요.","이런 건물은 처음 봐요.","그 공장에는 지난달에 갔어요.","저는 유럽 회사들과 여러 번 일해 봤어요.","여기 몇 번이나 와 보셨어요?","그 사람은 두 번 만나 봤어요."],a:["Have you ever been to Korea?","I've been to Milan twice.","I've never tried this before.","Have you ever worked with Asian clients?","I've heard a lot about you.","I've never seen a building like this.","I went to the factory last month.","I've worked with European companies many times.","How many times have you been here?","I've met him twice."]},
 dlg:[["Marco","Elmo, this is Sara. She's our lead designer."],["Sara","Nice to meet you, Elmo. I've heard a lot about you."],["Elmo","Nice to meet you too. Your studio is beautiful."],["Sara","Thank you. Have you ever visited a design studio in Milan?"],["Elmo","No, this is my first time. But I've visited a few studios in Paris."],["Sara","Nice. Have you ever worked with Italian companies?"],["Elmo","Not yet. That's why I'm here."],["Sara","I've never been to Korea. Is it beautiful?"],["Elmo","Yes, you should come. Have you ever tried Korean food?"],["Sara","Only once, in London. I loved it."],["Elmo","Then I'll take you to a real Korean restaurant in Seoul."]],
 song:["Yesterday Once More — Carpenters","과거를 떠올리는 표현을 들으며, 같은 내용을 \"I've ~\"(경험)로 바꿔 3문장 말하기"],
 mission:"\"Day 11 롤플레이\" — Sara와 서로의 경험 5개를 묻고 답하기 (Have you ever…?)",
 output:"내 경험 5문장: 가 본 곳, 해 본 일, 해 보지 않은 일"
},
{
 d:12,s:2,t:"내 커리어 소개하기",
 scene:"스튜디오 대표 Paolo가 엘모의 경력을 묻습니다. 파트너가 될 수 있을지 판단하는 자리입니다.",
 goal:"언제 시작했는지(과거)와 지금까지 계속해 온 것(현재완료)을 섞어 경력 설명하기.",
 rules:[
  ["for + 기간 / since + 시작 시점: 과거부터 지금까지 계속","I've been in this industry for over 20 years. / I've run my company since 2011."],
  ["just(방금) · already(이미)는 긍정문에서 have와 p.p. 사이에","I've just finished the drawings. / We've already sent the samples."],
  ["yet은 부정문·의문문 끝에","I haven't decided yet. / Have you sent it yet?"],
  ["시작한 시점 자체는 과거형으로 말합니다.","I started my company in 2011. → I've run it since then."]
 ],
 wrong:[
  ["I run my company since 2011.","I've run my company since 2011.","since → 현재완료"],
  ["I've worked here since 15 years.","I've worked here for 15 years.","기간은 for"],
  ["I've already finished it yesterday.","I finished it yesterday.","yesterday → 과거형"],
  ["I haven't decided already.","I haven't decided yet.","부정문은 yet"],
  ["How long do you know Marco?","How long have you known Marco?","지금까지의 기간 → 현재완료"]
 ],
 pats:[
  ["I've run my company since 2011.","2011년부터 회사를 운영해 왔어요."],
  ["I've been in this industry for over 20 years.","이 업계에서 20년 넘게 일했어요."],
  ["I've just finished the drawings.","방금 도면을 끝냈어요."],
  ["Have you sent the samples yet?","샘플 보내셨어요?"],
  ["I haven't decided yet.","아직 결정 못 했어요."],
  ["We've already met two suppliers.","이미 공급업체 두 곳을 만났어요."]
 ],
 A:{h:"for · since · just · already · yet 넣기",q:["I've lived in Seoul ___ 2005.","We've worked together ___ ten years.","Have you sent the invoice ___?","I've ___ finished the drawings. You can check them now.","She has ___ booked the hotel, so we don't need to.","I haven't decided ___.","He has been our client ___ 2018.","I've known Marco ___ a few weeks.","The samples have ___ arrived. They're on your desk.","Has the factory started production ___?"],a:["since","for","yet","just","already","yet","since","for","just (또는 already)","yet"]},
 B:{h:"틀린 곳 고치기",q:["I run my company since 2011.","I've worked here since 15 years.","I've already finished it yesterday.","I haven't decided already.","How long do you know Marco?"],a:["I've run my company since 2011.","I've worked here for 15 years.","I finished it yesterday.","I haven't decided yet.","How long have you known Marco?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["2011년부터 회사를 운영해 왔어요.","이 업계에서 20년 넘게 일했어요.","방금 도면을 끝냈어요.","샘플 보내셨어요?","아직 결정 못 했어요.","저는 2005년에 이 일을 시작했어요.","우리는 이미 계약서에 서명했어요.","마르코를 안 지 3주 됐어요.","저는 몇 년째 대학에서 강의하고 있어요.","그분은 2018년부터 우리 고객이에요."],a:["I've run my company since 2011.","I've been in this industry for over 20 years.","I've just finished the drawings.","Have you sent the samples yet?","I haven't decided yet.","I started this work in 2005.","We've already signed the contract.","I've known Marco for three weeks.","I've taught at a university for several years.","He has been our client since 2018."]},
 dlg:[["Paolo","So, Elmo, tell me about your career."],["Elmo","Sure. I started in this industry in 2005. I've been in construction and interior design for over 20 years."],["Paolo","That's a long time. And your company?"],["Elmo","I started it in 2011, and I've run it since then. We've done many facade and interior projects in Seoul."],["Paolo","Impressive. Have you worked on any projects abroad?"],["Elmo","Not yet. But I've just started looking for partners in Europe."],["Paolo","I see. Have you met any suppliers yet?"],["Elmo","Yes, I've already met two. But I haven't decided yet."],["Paolo","Take your time. I've known Marco for years, and he speaks highly of you."],["Elmo","Thank you. That means a lot."]],
 song:["Yesterday Once More — Carpenters","\"예전에는 ~했다\"와 \"지금까지 ~해 왔다\"를 구분하며 듣고, 내 이야기로 2문장씩 만들기"],
 mission:"\"Day 12 롤플레이\" — 스튜디오 대표에게 내 경력을 1분 동안 설명하고 질문 3개에 답하기",
 output:"과거형(I started…)과 현재완료(I've run…)를 섞어 경력 소개문 6문장 쓰기"
},
{
 d:13,s:2,t:"쇼룸에서 제품 비교",
 scene:"가죽 제품 쇼룸. 매니저 Luca가 베스트셀러 두 모델을 보여 줍니다. 한국 시장에 맞는 쪽을 골라야 합니다.",
 goal:"두 제품을 비교하고, 하나를 골라 이유를 말하기.",
 rules:[
  ["짧은 형용사: -er than / the -est","light → lighter → the lightest / big → bigger → the biggest"],
  ["긴 형용사: more ~ than / the most ~","expensive → more expensive → the most expensive"],
  ["불규칙: good → better → the best / bad → worse → the worst","This is the best price I can offer."],
  ["같은 정도: as ~ as / not as ~ as. 차이를 강조할 때는 much·a lot + 비교급","It's not as durable as real leather. / It's much cheaper."]
 ],
 wrong:[
  ["This one is more cheaper.","This one is cheaper.","more와 -er을 같이 쓰지 않음"],
  ["It's the most cheap option.","It's the cheapest option.","짧은 형용사는 -est"],
  ["It's very better than before.","It's much better than before.","비교급 강조는 much"],
  ["It's not as durable than leather.","It's not as durable as leather.","as ~ as 짝 맞추기"],
  ["This is the better bag in the store.","This is the best bag in the store.","여러 개 중 하나는 최상급"]
 ],
 pats:[
  ["This one is lighter than that one.","이게 저것보다 가벼워요."],
  ["It's much more expensive.","훨씬 더 비싸요."],
  ["It's the most popular model this year.","올해 가장 인기 있는 모델이에요."],
  ["It's not as durable as real leather.","진짜 가죽만큼 튼튼하지는 않아요."],
  ["Which one sells better?","어느 쪽이 더 잘 팔려요?"],
  ["I like this one better.","저는 이쪽이 더 좋아요."]
 ],
 A:{h:"괄호 안 형용사를 알맞은 형태로",q:["This bag is (light) than that one.","It's the (popular) model this year.","Real leather is (durable) than synthetic leather.","This is the (good) price I can offer.","The weather today is (bad) than yesterday.","This model is not as (heavy) as the old one.","Milan is (big) than Florence.","This is the (expensive) item in the shop.","The new design is much (simple).","Which one is (easy) to clean?"],a:["lighter","most popular","more durable","best","worse","heavy","bigger","most expensive","simpler","easier"]},
 B:{h:"틀린 곳 고치기",q:["This one is more cheaper.","It's the most cheap option.","It's very better than before.","It's not as durable than leather.","This is the better bag in the store."],a:["This one is cheaper.","It's the cheapest option.","It's much better than before.","It's not as durable as leather.","This is the best bag in the store."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이게 저것보다 가벼워요.","훨씬 더 비싸요.","올해 가장 인기 있는 모델이에요.","진짜 가죽만큼 튼튼하지는 않아요.","어느 쪽이 더 잘 팔려요?","서울이 밀라노보다 커요.","이게 이 가게에서 제일 좋은 가방이에요.","새 디자인이 훨씬 단순해요.","가격은 거의 같아요.","저는 이쪽이 더 좋아요."],a:["This one is lighter than that one.","It's much more expensive.","It's the most popular model this year.","It's not as durable as real leather.","Which one sells better?","Seoul is bigger than Milan.","This is the best bag in this shop.","The new design is much simpler.","The prices are almost the same.","I like this one better."]},
 dlg:[["Luca","These are our two best sellers."],["Elmo","What's the difference?"],["Luca","This one is lighter, and the leather is softer."],["Elmo","And the other one?"],["Luca","It's heavier, but it's more durable. It's also a bit cheaper."],["Elmo","Which one sells better?"],["Luca","The lighter one. It's the most popular model this year."],["Elmo","Hmm. For Korean business customers, durability is more important."],["Luca","Then the heavier one is the better choice."],["Elmo","How much cheaper is it?"],["Luca","About fifteen percent cheaper."],["Elmo","Great. I think it's the better option for my market."]],
 song:["Yesterday Once More — Carpenters","예전과 지금을 비교하는 문장 3개 만들기 (예: Life is busier than before.)"],
 mission:"\"Day 13 롤플레이\" — 쇼룸 매니저와 제품 두 개를 비교한 뒤 하나를 골라 이유 말하기",
 output:"서울과 밀라노를 5가지 기준(크기·물가·음식·교통·디자인)으로 비교하기"
},
{
 d:14,s:2,t:"비 오는 날, 일정이 꼬였다",
 scene:"폭우로 택시가 잡히지 않습니다. Marco와의 미팅에 늦을 것 같아 전화합니다.",
 goal:"의무·조언·가능성을 조동사로 구분해 말하고 일정을 다시 잡기.",
 rules:[
  ["have to = ~해야 한다 (사정상 해야 할 일, 회화에서 가장 흔함)","I have to leave by six."],
  ["must = 꼭 ~해야 한다 (규칙·강한 의무, 안내문에 자주)","Visitors must wear a helmet on site."],
  ["should = ~하는 게 좋겠다 (조언) / might = ~할지도 모른다 (가능성)","You should book in advance. / We might be late."],
  ["don't have to = 안 해도 된다 ≠ mustn't = 하면 안 된다","You don't have to pay now. / You mustn't smoke here."]
 ],
 wrong:[
  ["I must to go now.","I must go now.","조동사 뒤에 to 없음"],
  ["He have to work tomorrow.","He has to work tomorrow.","3인칭은 has to"],
  ["You should to call her.","You should call her.","should 뒤에 to 없음"],
  ["(금지) You don't have to smoke here.","You mustn't smoke here.","don't have to는 '안 해도 된다'"],
  ["Do I must bring my passport?","Do I have to bring my passport?","질문은 보통 Do I have to"]
 ],
 pats:[
  ["I have to leave by six.","6시까지는 나가야 해요."],
  ["We might be a little late.","조금 늦을 수도 있어요."],
  ["You should book in advance.","미리 예약하는 게 좋아요."],
  ["You don't have to pay now.","지금 계산 안 하셔도 돼요."],
  ["Visitors must wear a helmet on site.","방문객은 현장에서 반드시 안전모를 써야 합니다."],
  ["Should I bring anything?","제가 뭐 가져가야 하나요?"]
 ],
 A:{h:"have to · has to · must · should · might · don't have to 넣기",q:["Visitors ___ wear a helmet on site. (규칙)","I ___ leave by six. I have a dinner meeting.","You look tired. You ___ get some rest.","Take an umbrella. It ___ rain later.","The meeting is online. You ___ come to the office.","She ___ finish the report today.","You ___ try the gelato here. It's amazing.","We ___ be a little late. The traffic is bad.","Employees ___ show their ID at the gate. (규칙)","It's free. You ___ pay."],a:["must","have to","should","might","don't have to","has to","should","might","must","don't have to"]},
 B:{h:"틀린 곳 고치기",q:["I must to go now.","He have to work tomorrow.","You should to call her.","(금지) You don't have to smoke here.","Do I must bring my passport?"],a:["I must go now.","He has to work tomorrow.","You should call her.","You mustn't smoke here.","Do I have to bring my passport?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["6시까지는 나가야 해요.","조금 늦을 수도 있어요.","미리 예약하는 게 좋아요.","지금 계산 안 하셔도 돼요.","현장에서는 반드시 안전모를 써야 합니다.","일정을 바꿔야 할 것 같아요.","제가 뭐 가져가야 하나요?","비가 올지도 몰라요.","그는 내일 일찍 출근해야 해요.","여기서 사진 찍으시면 안 돼요."],a:["I have to leave by six.","We might be a little late.","You should book in advance.","You don't have to pay now.","You must wear a helmet on site.","I think we have to change the schedule.","Should I bring anything?","It might rain.","He has to go to work early tomorrow.","You mustn't take pictures here."]},
 dlg:[["Elmo","Hi Marco. I'm sorry, but I might be late for our meeting."],["Marco","No problem. What happened?"],["Elmo","It's raining a lot, and there are no taxis. I have to take the metro."],["Marco","You should take line 2. It's faster."],["Elmo","OK, thanks. Do I have to change trains?"],["Marco","No, you don't have to. It's a direct line from your hotel."],["Elmo","Great. I'll be there in thirty minutes."],["Marco","Actually, should we move the meeting to four? Then you don't have to hurry."],["Elmo","That's perfect. But I have to leave by six for another dinner."],["Marco","Sure. Oh, and visitors must sign in at the front desk."],["Elmo","Got it. See you at four."]],
 song:["I Just Called to Say I Love You — Stevie Wonder","노래 속 부정 표현을 들은 뒤, \"I have to ~ / I don't have to ~\"로 이번 주 할 일과 안 해도 되는 일 각 3개 말하기"],
 mission:"\"Day 14 롤플레이\" — 늦을 것 같다고 전화하고, 바뀐 일정을 다시 잡기",
 output:"우리 현장의 규칙 5개를 must · have to · don't have to로 말하기"
},
{
 d:15,s:2,t:"취미와 하고 싶은 일",
 scene:"Sara와 저녁 식사. 일 이야기를 벗어나 취미와 내년 목표를 이야기합니다.",
 goal:"앞으로 하고 싶은 일(to부정사)과 즐겨 하는 일(-ing)을 구분해 말하기.",
 rules:[
  ["to + 동사원형을 쓰는 동사 (앞으로 할 일): want · plan · hope · decide · need · would like","I want to learn Italian. / I'm planning to open a showroom."],
  ["-ing를 쓰는 동사 (하고 있는·해 온 일): enjoy · finish · mind · avoid · keep · consider","I enjoy working with designers."],
  ["전치사 뒤에는 항상 -ing: good at · interested in · thinking about · look forward to","I'm good at solving problems. / I look forward to seeing you."],
  ["둘 다 쓰는 동사: like · love · start · begin","I like drawing. = I like to draw."]
 ],
 wrong:[
  ["I enjoy to travel.","I enjoy traveling.","enjoy 뒤에는 -ing"],
  ["I want going to Florence.","I want to go to Florence.","want 뒤에는 to + 동사원형"],
  ["I'm interested in learn Italian.","I'm interested in learning Italian.","전치사 뒤에는 -ing"],
  ["I look forward to see you.","I look forward to seeing you.","이 to는 전치사"],
  ["Would you mind to close the door?","Would you mind closing the door?","mind 뒤에는 -ing"]
 ],
 pats:[
  ["I want to learn Italian.","이탈리아어를 배우고 싶어요."],
  ["I'm planning to open a showroom.","쇼룸을 열 계획이에요."],
  ["I enjoy working with designers.","디자이너들과 일하는 게 즐거워요."],
  ["I'm good at solving problems on site.","저는 현장 문제 해결을 잘해요."],
  ["Would you mind sending me the file?","파일 좀 보내 주시겠어요?"],
  ["I'm looking forward to working with you.","함께 일하기를 기대하고 있어요."]
 ],
 A:{h:"괄호 안 동사를 to부정사 또는 -ing로",q:["I want (learn) Italian.","I enjoy (work) with designers.","We're planning (open) a showroom.","Would you mind (send) me the file?","I'm good at (solve) problems on site.","She decided (join) our team.","Have you finished (check) the drawings?","I'm thinking about (expand) my business.","We need (talk) about the price.","I'm looking forward to (work) with you."],a:["to learn","working","to open","sending","solving","to join","checking","expanding","to talk","working"]},
 B:{h:"틀린 곳 고치기",q:["I enjoy to travel.","I want going to Florence.","I'm interested in learn Italian.","I look forward to see you.","Would you mind to close the door?"],a:["I enjoy traveling.","I want to go to Florence.","I'm interested in learning Italian.","I look forward to seeing you.","Would you mind closing the door?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이탈리아어를 배우고 싶어요.","쇼룸을 열 계획이에요.","디자이너들과 일하는 게 즐거워요.","저는 현장 문제 해결을 잘해요.","파일 좀 보내 주시겠어요?","사업 확장을 고민하고 있어요.","주말에는 그림 그리는 걸 좋아해요.","일을 더 일찍 끝내기로 했어요.","함께 일하기를 기대하고 있어요.","가격 얘기를 좀 해야 해요."],a:["I want to learn Italian.","I'm planning to open a showroom.","I enjoy working with designers.","I'm good at solving problems on site.","Would you mind sending me the file?","I'm thinking about expanding my business.","I like drawing on weekends.","I decided to finish work earlier.","I'm looking forward to working with you.","We need to talk about the price."]},
 dlg:[["Sara","So, what do you enjoy doing in your free time?"],["Elmo","I enjoy drawing. I also like going to galleries."],["Sara","Do you want to visit some galleries here?"],["Elmo","Yes, I'd love to. I'm planning to go this weekend."],["Sara","What are your goals for next year?"],["Elmo","I want to start an import business. I'm thinking about opening a small showroom in Seoul."],["Sara","Wow. Are you good at selling?"],["Elmo","I'm good at talking to clients, but I need to learn more about fashion."],["Sara","I'm interested in visiting Seoul someday."],["Elmo","I'm looking forward to showing you around."]],
 song:["I Just Called to Say I Love You — Stevie Wonder","노래를 들은 뒤 \"I want to ~ / I enjoy -ing\"로 내 이야기 각 3문장 말하기"],
 mission:"\"Day 15 롤플레이\" — 저녁 자리에서 취미와 앞으로의 목표 이야기하기",
 output:"올해 하고 싶은 일 3개(to부정사) + 즐기는 일 3개(-ing)"
},
{
 d:16,s:2,t:"내 의견과 이유 말하기",
 scene:"디자인 박람회에서 Marco와 의자 하나를 두고 \"좋은 디자인이란 무엇인가\"를 이야기합니다.",
 goal:"짧은 문장을 접속사로 이어 의견과 이유를 한 번에 말하기.",
 rules:[
  ["because + 문장 = ~ 때문에 / because of + 명사","I chose it because the quality is consistent. / I was late because of the rain."],
  ["so = 그래서 (결과). because와 so를 한 문장에 같이 쓰지 않습니다.","It was expensive, so we changed the material."],
  ["but = 하지만 / although = ~이지만 (although와 but도 같이 쓰지 않음)","Although it's small, the studio is very efficient."],
  ["when = ~할 때 / while = ~하는 동안. 미래 일이라도 when 뒤에는 현재형","When I arrive in Seoul, I'll call you. / Someone called while I was in the meeting."]
 ],
 wrong:[
  ["Because it was expensive, so we changed it.","It was expensive, so we changed it.","because와 so 중 하나만"],
  ["Although it's small, but it's efficient.","Although it's small, it's efficient.","although와 but 중 하나만"],
  ["I was late because of the traffic was bad.","I was late because the traffic was bad.","문장 앞에는 because"],
  ["When I will arrive, I'll call you.","When I arrive, I'll call you.","when 뒤에는 현재형"],
  ["I love Milan. Because the design is amazing.","I love Milan because the design is amazing.","because절만 따로 쓰지 않음"]
 ],
 pats:[
  ["I chose this supplier because the quality is consistent.","품질이 일정해서 이 공급업체를 골랐어요."],
  ["It was expensive, so we changed the material.","비싸서 자재를 바꿨어요."],
  ["Although it's small, the studio is very efficient.","작지만 스튜디오가 아주 효율적이에요."],
  ["When I visit a site, I always check the details first.","현장에 가면 항상 디테일부터 확인해요."],
  ["I like the design, but the price is too high.","디자인은 좋은데 가격이 너무 높아요."]
 ],
 A:{h:"because · so · but · although · when · while 넣기",q:["I chose this supplier ___ the quality is consistent.","It was expensive, ___ we changed the material.","___ the studio is small, it's very efficient.","___ I visit a site, I always check the details first.","I like the design, ___ the price is too high.","Someone called ___ I was in the meeting.","The flight was delayed, ___ I missed the dinner.","___ I arrive in Seoul, I'll send you the files.","We used local stone ___ it's cheaper to transport.","___ it was raining, we went to the site."],a:["because","so","Although","When","but","while","so","When","because","Although"]},
 B:{h:"틀린 곳 고치기",q:["Because it was expensive, so we changed it.","Although it's small, but it's efficient.","I was late because of the traffic was bad.","When I will arrive, I'll call you.","I love Milan. Because the design is amazing."],a:["It was expensive, so we changed it. (또는 Because it was expensive, we changed it.)","Although it's small, it's efficient.","I was late because the traffic was bad.","When I arrive, I'll call you.","I love Milan because the design is amazing."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["품질이 일정해서 이 공급업체를 골랐어요.","비싸서 자재를 바꿨어요.","작지만 아주 효율적이에요.","현장에 가면 항상 디테일부터 확인해요.","디자인은 좋은데 가격이 너무 높아요.","회의하는 동안 전화가 왔어요.","서울에 도착하면 파일 보낼게요.","교통이 막혀서 늦었어요.","비가 왔지만 현장에 갔어요.","시간이 없어서 택시를 탔어요."],a:["I chose this supplier because the quality is consistent.","It was expensive, so we changed the material.","Although it's small, it's very efficient.","When I visit a site, I always check the details first.","I like the design, but the price is too high.","Someone called while I was in the meeting.","When I arrive in Seoul, I'll send you the files.","I was late because the traffic was bad.","Although it was raining, we went to the site.","I didn't have time, so I took a taxi."]},
 dlg:[["Marco","What do you think of this chair?"],["Elmo","I like the shape, but it looks uncomfortable."],["Marco","Really? I think it's beautiful because it's so simple."],["Elmo","Although it's beautiful, people won't buy it if they can't sit on it for long."],["Marco","Ha, that's true. So what's good design for you?"],["Elmo","When I design a space, I always think about the people first. Then I think about the look."],["Marco","So function comes first."],["Elmo","Yes. While I was working on a café project last year, the owner wanted pretty chairs. But customers left early, so we changed them."],["Marco","Interesting. I see your point."]],
 song:["Stand By Me — Ben E. King","조건과 이유를 말하는 줄을 찾아 따라 부른 뒤, because와 so로 내 이유 문장 3개 만들기"],
 mission:"\"Day 16 롤플레이\" — \"좋은 디자인이란?\"을 두고 Claude(Marco)와 의견 나누기. 모든 의견에 이유를 붙이세요.",
 output:"짧은 문장 6개를 접속사로 이어 긴 문장 3개 만들기"
},
{
 d:17,s:2,t:"사람과 물건 설명하기",
 scene:"디자인 행사장. Marco가 주변 사람들을 소개해 주다가, 큰 디자인 회사의 수출 담당 Giulia를 가리킵니다.",
 goal:"관계대명사로 \"어떤 사람·물건·장소인지\" 한 문장으로 설명하기.",
 rules:[
  ["who = 사람을 설명","He's the architect who designed this building."],
  ["which = 사물을 설명 / that = 사람·사물 모두 (회화에서 가장 흔함)","This is the bag that won the award."],
  ["that이 목적어 역할이면 생략할 수 있습니다.","This is the bag (that) I told you about."],
  ["where = 장소를 설명","Milan is a city where design is everything."]
 ],
 wrong:[
  ["He's the designer which made this chair.","He's the designer who made this chair.","사람은 who"],
  ["This is the bag who I bought.","This is the bag that I bought.","사물은 that/which"],
  ["The man who he called me is Paolo.","The man who called me is Paolo.","대명사를 또 쓰지 않음"],
  ["Seoul is the city which I was born.","Seoul is the city where I was born.","장소는 where"],
  ["I know someone speaks Italian.","I know someone who speaks Italian.","주어 역할의 who는 생략 불가"]
 ],
 pats:[
  ["He's the architect who designed this building.","이 건물을 설계한 건축가예요."],
  ["This is the bag that I told you about.","이게 제가 말했던 가방이에요."],
  ["Milan is a city where design is everything.","밀라노는 디자인이 전부인 도시예요."],
  ["I'm looking for someone who speaks Korean.","한국어 할 수 있는 사람을 찾고 있어요."],
  ["They're looking for partners who know the Asian market.","아시아 시장을 아는 파트너를 찾고 있어요."]
 ],
 A:{h:"who · which · where 중 알맞은 것 넣기",q:["He's the architect ___ designed this building.","This is the bag ___ won the design award.","That's the café ___ we first met.","I'm looking for someone ___ speaks Korean.","The samples ___ you sent were perfect.","Seoul is a city ___ things change fast.","She's the manager ___ handles our account.","Do you have a material ___ is waterproof?","This is the factory ___ they make the bags.","The client ___ called yesterday wants a meeting."],a:["who","which (또는 that)","where","who","which (또는 that, 생략 가능)","where","who","which (또는 that)","where","who"]},
 B:{h:"틀린 곳 고치기",q:["He's the designer which made this chair.","This is the bag who I bought.","The man who he called me is Paolo.","Seoul is the city which I was born.","I know someone speaks Italian."],a:["He's the designer who made this chair.","This is the bag that I bought.","The man who called me is Paolo.","Seoul is the city where I was born.","I know someone who speaks Italian."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이 건물을 설계한 건축가예요.","이게 제가 말했던 가방이에요.","밀라노는 디자인이 전부인 도시예요.","한국어 할 수 있는 사람을 찾고 있어요.","보내 주신 샘플이 완벽했어요.","여기가 우리가 처음 만난 카페예요.","방수되는 자재 있어요?","저희 계정을 담당하는 매니저예요.","어제 전화한 고객이 미팅을 원해요.","여기가 가방을 만드는 공장이에요."],a:["He's the architect who designed this building.","This is the bag that I told you about.","Milan is a city where design is everything.","I'm looking for someone who speaks Korean.","The samples that you sent were perfect.","This is the café where we first met.","Do you have a material that is waterproof?","She's the manager who handles our account.","The client who called yesterday wants a meeting.","This is the factory where they make the bags."]},
 dlg:[["Marco","See that man in the gray suit? He's the architect who designed this building."],["Elmo","Wow. I love the facade. Is he the one who won the award last year?"],["Marco","Yes. And the woman next to him is Giulia. She's the export manager at a big design company."],["Elmo","Is that the company that makes leather bags and furniture?"],["Marco","Exactly. They're looking for partners who know the Asian market."],["Elmo","That's me! I know a lot of people who work in Korean interiors."],["Marco","Then let me introduce you. Oh, and that's the restaurant where we're having dinner later."],["Elmo","Perfect. Let's go say hi."]],
 song:["Stand By Me — Ben E. King","노래를 들은 뒤, 내가 믿고 의지하는 사람을 who로 설명하는 문장 3개 만들기"],
 mission:"\"Day 17 롤플레이\" 스무고개 — 관계대명사로 사람이나 물건을 설명하면 Claude가 맞힙니다. 역할을 바꿔서도 해 보세요.",
 output:"우리 회사 팀원 3명을 who로 소개하기"
},
{
 d:18,s:2,t:"\"만약에\" 이야기",
 scene:"작은 가죽 공방. 주인에게 수량에 따른 가격을 물으며 조건을 바꿔 봅니다.",
 goal:"실제 가능한 조건(1형)과 상상·가정(2형)을 구분해 말하기.",
 rules:[
  ["1형 (실제 가능한 일): If + 현재, will + 동사원형","If you order 100 units, we'll give you a discount."],
  ["if절에는 미래 일이라도 will을 쓰지 않습니다.","If it rains, we'll meet inside. (If it will rain ✗)"],
  ["2형 (지금 사실과 다른 상상): If + 과거, would + 동사원형","If I had more time, I'd learn Italian."],
  ["조언 공식: If I were you, I'd ~ (be동사는 주어와 상관없이 were가 기본)","If I were you, I'd take the train."]
 ],
 wrong:[
  ["If it will rain, we'll stay inside.","If it rains, we'll stay inside.","if절에 will 없음"],
  ["If you will order 100 units, …","If you order 100 units, …","if절은 현재형"],
  ["(상상) If I have a lot of money, I would buy a villa.","If I had a lot of money, I would buy a villa.","2형은 if절이 과거"],
  ["What you would do if you lived here?","What would you do if you lived here?","의문문 어순"],
  ["If I am you, I'd take the train.","If I were you, I'd take the train.","조언 공식은 were"]
 ],
 pats:[
  ["If you order 100 units, we'll give you a discount.","100개 주문하시면 할인해 드릴게요."],
  ["If it rains, we'll meet inside.","비가 오면 실내에서 만나요."],
  ["If I had more time, I'd learn Italian.","시간이 더 있으면 이탈리아어를 배울 텐데."],
  ["If I were you, I'd take the train.","제가 당신이라면 기차를 타겠어요."],
  ["What would you do if you lived here?","여기 산다면 뭘 하시겠어요?"]
 ],
 A:{h:"괄호 안 동사를 알맞은 형태로",q:["If you (order) 100 units, we'll give you a discount.","If it (rain) tomorrow, we'll meet inside.","If I (have) more time, I'd learn Italian.","If I (be) you, I'd take the train.","If the samples arrive today, I (call) you.","What (you / do) if you won the lottery?","If we (not / hurry), we'll miss the train.","If I lived in Milan, I (visit) galleries every weekend.","If the price (be) lower, we would order more.","You'll get a better price if you (pay) in advance."],a:["order","rains","had","were","'ll call","would you do","don't hurry","would visit","were","pay"]},
 B:{h:"틀린 곳 고치기",q:["If it will rain, we'll stay inside.","If you will order 100 units, we'll give you a discount.","(상상) If I have a lot of money, I would buy a villa.","What you would do if you lived here?","If I am you, I'd take the train."],a:["If it rains, we'll stay inside.","If you order 100 units, we'll give you a discount.","If I had a lot of money, I would buy a villa.","What would you do if you lived here?","If I were you, I'd take the train."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["100개 주문하시면 할인해 드릴게요.","비가 오면 실내에서 만나요.","시간이 더 있으면 이탈리아어를 배울 텐데.","제가 당신이라면 기차를 타겠어요.","여기 산다면 뭘 하시겠어요?","샘플이 오늘 오면 전화할게요.","서두르지 않으면 기차를 놓칠 거예요.","가격이 더 낮다면 더 주문할 텐데요.","미리 결제하시면 더 좋은 가격을 드릴게요.","제가 밀라노에 산다면 주말마다 갤러리에 갈 거예요."],a:["If you order 100 units, we'll give you a discount.","If it rains, we'll meet inside.","If I had more time, I'd learn Italian.","If I were you, I'd take the train.","What would you do if you lived here?","If the samples arrive today, I'll call you.","If we don't hurry, we'll miss the train.","If the price were lower, we would order more.","If you pay in advance, we'll give you a better price.","If I lived in Milan, I'd go to galleries every weekend."]},
 dlg:[["Elmo","How much is this wallet?"],["Owner","It's 80 euros."],["Elmo","If I buy ten, will you give me a discount?"],["Owner","If you buy ten, I'll give you ten percent off."],["Elmo","What if I buy fifty?"],["Owner","If you order fifty, I'll make it twenty percent off."],["Elmo","Hmm. If the price were a little lower, I'd order a hundred."],["Owner","A hundred? If you order a hundred, I'll give you twenty-five percent off. But you'll have to pay half in advance."],["Elmo","If I pay half now, when will you deliver?"],["Owner","In four weeks."],["Elmo","OK. If my partner agrees, I'll email you tomorrow."]],
 song:["Stand By Me — Ben E. King","if로 시작하는 줄을 찾아 따라 부르고, 같은 형식으로 내 문장 2개 만들기"],
 mission:"\"Day 18 롤플레이\" — 가게 주인(Claude)과 수량에 따른 가격을 묻고 조건을 바꿔 보기",
 output:"\"만약 내가 밀라노에 산다면\" 5문장 (2형)"
},
{
 d:19,s:2,t:"우리 회사와 제품 설명하기",
 scene:"쇼룸 직원 Anna가 엘모의 회사에 관심을 보입니다. 회사와 프로젝트를 소개합니다.",
 goal:"무엇이 만들어지고·쓰이고·설치되는지 수동태로 설명하기.",
 rules:[
  ["be + p.p. = ~되다. 누가 했는지보다 대상이 중요할 때 씁니다.","These bags are made in Italy."],
  ["시제는 be동사로 바꿉니다: is made / was designed / will be sent / has been delivered","The samples will be sent next week."],
  ["행위자를 밝힐 때는 by","The building was renovated by our team."],
  ["자주 쓰는 표현: made of(재료) · made in(장소) · used for(용도) · founded in(설립)","It's made of recycled leather. / My company was founded in 2011."]
 ],
 wrong:[
  ["These bags made in Italy.","These bags are made in Italy.","be동사 빠짐"],
  ["The samples will send next week.","The samples will be sent next week.","샘플은 보내지는 대상"],
  ["It's made by recycled leather.","It's made of recycled leather.","재료는 of"],
  ["This panel is using for exterior walls.","This panel is used for exterior walls.","용도는 be used for"],
  ["My company was found in 2011.","My company was founded in 2011.","설립하다 = found-founded"]
 ],
 pats:[
  ["These bags are made in Italy.","이 가방들은 이탈리아에서 만들어져요."],
  ["The building was designed in the 1960s.","이 건물은 1960년대에 설계됐어요."],
  ["The samples will be sent next week.","샘플은 다음 주에 발송될 거예요."],
  ["It's made of recycled leather.","재활용 가죽으로 만들어졌어요."],
  ["This panel is used for exterior walls.","이 패널은 외벽에 쓰여요."],
  ["My company was founded in 2011.","저희 회사는 2011년에 설립됐어요."]
 ],
 A:{h:"괄호 안 동사를 수동태로",q:["These bags (make) in Italy.","The building (design) in the 1960s.","The samples (send) next week.","This panel (use) for exterior walls.","The contract (sign) yesterday.","English (speak) in our office.","The order (deliver) next month.","Our company (found) in 2011.","The walls (paint) last week.","All products (check) before shipping."],a:["are made","was designed","will be sent","is used","was signed","is spoken","will be delivered","was founded","were painted","are checked"]},
 B:{h:"틀린 곳 고치기",q:["These bags made in Italy.","The samples will send next week.","It's made by recycled leather.","This panel is using for exterior walls.","My company was found in 2011."],a:["These bags are made in Italy.","The samples will be sent next week.","It's made of recycled leather.","This panel is used for exterior walls.","My company was founded in 2011."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이 가방들은 이탈리아에서 만들어져요.","이 건물은 1960년대에 설계됐어요.","샘플은 다음 주에 발송될 거예요.","재활용 가죽으로 만들어졌어요.","이 패널은 외벽에 쓰여요.","저희 회사는 2011년에 설립됐어요.","모든 제품은 출고 전에 검수됩니다.","계약서는 어제 서명됐어요.","주문품은 다음 달에 배송될 거예요.","이 외벽은 3주 만에 시공됐어요."],a:["These bags are made in Italy.","The building was designed in the 1960s.","The samples will be sent next week.","It's made of recycled leather.","This panel is used for exterior walls.","My company was founded in 2011.","All products are checked before shipping.","The contract was signed yesterday.","The order will be delivered next month.","This facade was installed in three weeks."]},
 dlg:[["Anna","So, what does your company do?"],["Elmo","We're a design and construction company. My company was founded in 2011 in Seoul."],["Anna","What kind of projects do you do?"],["Elmo","Mostly interiors and building facades. In many projects, old facades are replaced with new panels."],["Anna","Interesting. Are the panels made in Korea?"],["Elmo","Some are made in Korea, and some are imported from Europe."],["Anna","How long does a project take?"],["Elmo","It depends. A small facade can be finished in about a month."],["Anna","Can I see some photos?"],["Elmo","Sure. These photos were taken last year. This building was built in the 1980s, and it was completely renovated by our team."],["Anna","Wow, it looks brand new."]],
 song:["(Sittin' On) The Dock of the Bay — Otis Redding","단어가 이어져 들리는 연음 부분을 3군데 찾아 똑같이 흉내 내기"],
 mission:"\"Day 19 롤플레이\" — 쇼룸 직원에게 우리 회사가 하는 일을 1분 동안 소개하고 질문에 답하기",
 output:"회사 소개문 6문장, 그중 수동태 3문장 이상"
},
{
 d:20,s:2,t:"Stage 2 졸업 테스트",test:true,
 scene:"밀라노 3주차. Marco 회사의 파티에서 여러 사람과 돌아가며 대화하게 됩니다.",
 goal:"경험·비교·이유·가정을 붙여 2~3문장 이상 이어 말하기.",
 steps:["3분 스토리텔링: \"밀라노에서 보낸 2주\" — 현재완료·비교급·접속사·관계대명사를 각각 2번 이상 사용","롤플레이 2개: 스튜디오 대표에게 경력 소개, 쇼룸에서 제품 비교 후 추천","즉석 질문 5개에 2문장 이상으로 답하기"],
 prompts:["How long have you been in this industry?","Have you ever worked with Italian companies?","What's the biggest difference between Seoul and Milan?","What should I see if I visit Seoul?","What would you do if you lived in Milan?","Why did you choose this supplier?","Tell me about someone who has helped your career.","What is your company known for?"],
 rubric:[["연결","접속사로 2~3문장을 자연스럽게 잇는다","가끔 잇지만 대부분 짧게 끊는다","한 문장씩 끊어 말한다"],["정확성","현재완료·비교급·조건문을 거의 틀리지 않는다","실수가 있지만 뜻은 통한다","시제와 형태가 자주 섞인다"],["내용","모든 답에 이유나 예시를 붙인다","절반 정도 붙인다","대답만 하고 끝낸다"],["유창성","3분 동안 끊기지 않는다","한두 번 길게 멈춘다","자주 멈춘다"]],
 pass:"3분 동안 이야기가 끊기지 않고 이어질 것, 답마다 이유나 예시를 하나 이상 붙일 것. 미통과하면 가장 약한 문법 Day를 하루 더 합니다.",
 review:["I've been to Milan twice.","I've run my company since 2011.","It's much more durable than the other one.","You don't have to pay now.","I'm thinking about expanding my business.","Although it's small, it's very efficient.","He's the architect who designed this building.","If I were you, I'd take the train.","My company was founded in 2011."],
 cmd:"Day 20 테스트"
}
);
