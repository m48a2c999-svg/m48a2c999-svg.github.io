// Stage 3 · High and Business (Day 21–30)
window.COURSE = window.COURSE || [];
const S3SONG = ["좋아하는 곡 2곡 중 1곡 (Day 21–30 공통)","Sing으로 보컬을 끄고 처음부터 끝까지 부르기 — 발음과 리듬을 유지하는 연습"];
window.COURSE.push(
{
 d:21,s:3,t:"거래처 첫 미팅",
 scene:"Giulia의 회사 회의실. 가죽 제품을 한국에 수입하는 협력을 처음 논의하는 자리입니다.",
 goal:"공손한 표현과 간접의문문으로 미팅을 열고 필요한 정보를 묻기.",
 rules:[
  ["간접의문문: Could you tell me + 의문사 + 주어 + 동사 (의문문 어순이 아니라 평서문 어순!)","Where is the room? → Could you tell me where the room is?"],
  ["Yes/No 질문은 if를 붙입니다.","Do you ship to Korea? → Could you tell me if you ship to Korea?"],
  ["공손 단계: Can you…? < Could you…? < Would it be possible to…? < I was wondering if you could…","I was wondering if you could send us a catalog."],
  ["미팅 오프닝 순서: 감사 → 짧은 스몰토크 → 미팅 목적","Thank you for taking the time to meet me. … The purpose of today's meeting is to …"]
 ],
 wrong:[
  ["Could you tell me when will the samples be ready?","Could you tell me when the samples will be ready?","간접의문문은 평서문 어순"],
  ["Do you know where is the showroom?","Do you know where the showroom is?","평서문 어순"],
  ["I was wondering if you can send a catalog.","I was wondering if you could send a catalog.","공손형은 could"],
  ["Would it be possible visit the factory?","Would it be possible to visit the factory?","possible 뒤에 to"],
  ["Could you tell me do you have a price list?","Could you tell me if you have a price list?","Yes/No는 if"]
 ],
 pats:[
  ["Thank you for taking the time to meet me.","시간 내 주셔서 감사합니다."],
  ["Could you tell me when the samples will be ready?","샘플이 언제 준비되는지 알려 주시겠어요?"],
  ["Would it be possible to visit the factory?","공장을 방문할 수 있을까요?"],
  ["I was wondering if you could send us a catalog.","카탈로그를 보내 주실 수 있을지 여쭤봐도 될까요?"],
  ["The purpose of today's meeting is to discuss a possible partnership.","오늘 미팅의 목적은 협력 가능성을 논의하는 것입니다."],
  ["Shall we get started?","시작할까요?"]
 ],
 A:{h:"Could you tell me ~? 로 바꿔 말하기",q:["When will the samples be ready?","Where is the meeting room?","How much does shipping cost?","Do you ship to Korea?","What is the minimum order?","Who is in charge of exports?","Is the price negotiable?","How long does production take?","Did you receive my email?","Why was the order delayed?"],a:["Could you tell me when the samples will be ready?","Could you tell me where the meeting room is?","Could you tell me how much shipping costs?","Could you tell me if you ship to Korea?","Could you tell me what the minimum order is?","Could you tell me who is in charge of exports? (who가 주어라 어순 그대로)","Could you tell me if the price is negotiable?","Could you tell me how long production takes?","Could you tell me if you received my email?","Could you tell me why the order was delayed?"]},
 B:{h:"틀린 곳 고치기",q:["Could you tell me when will the samples be ready?","Do you know where is the showroom?","I was wondering if you can send a catalog.","Would it be possible visit the factory?","Could you tell me do you have a price list?"],a:["Could you tell me when the samples will be ready?","Do you know where the showroom is?","I was wondering if you could send a catalog.","Would it be possible to visit the factory?","Could you tell me if you have a price list?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["시간 내 주셔서 감사합니다.","샘플이 언제 준비되는지 알려 주시겠어요?","공장을 방문할 수 있을까요?","카탈로그를 보내 주실 수 있을지 여쭤봐도 될까요?","시작할까요?","최소 주문 수량이 얼마인지 아세요?","한국으로 배송되는지 알려 주시겠어요?","오늘 미팅의 목적은 협력 가능성을 논의하는 것입니다.","수출 담당자가 누구인지 알려 주시겠어요?","마르코 덕분에 이렇게 뵙게 됐네요."],a:["Thank you for taking the time to meet me.","Could you tell me when the samples will be ready?","Would it be possible to visit the factory?","I was wondering if you could send us a catalog.","Shall we get started?","Do you know what the minimum order is?","Could you tell me if you ship to Korea?","The purpose of today's meeting is to discuss a possible partnership.","Could you tell me who is in charge of exports?","Thanks to Marco, we finally get to meet."]},
 dlg:[["Giulia","Welcome, Elmo. Please have a seat."],["Elmo","Thank you for taking the time to meet me, Giulia."],["Giulia","My pleasure. Did you find the office easily?"],["Elmo","Yes, Marco's directions were perfect. Your office has a great view."],["Giulia","Thank you. So, shall we get started?"],["Elmo","Sure. The purpose of today's meeting is to discuss a possible partnership. We'd like to import your leather products to Korea."],["Giulia","That sounds interesting. What would you like to know?"],["Elmo","Could you tell me what your minimum order is?"],["Giulia","It's 200 units per model."],["Elmo","I see. And I was wondering if you could send us some samples."],["Giulia","Of course. Would next week be OK?"],["Elmo","That would be great. Also, would it be possible to visit your factory?"],["Giulia","Sure. Let me check when the production manager is available."]],
 song:S3SONG,
 mission:"\"Day 21 롤플레이\" — 미팅 오프닝 2분 (감사 → 스몰토크 → 목적) 후 간접의문문으로 질문 3개",
 output:"직설적인 질문 5개를 Could you tell me ~ / I was wondering if ~ 로 바꾸기"
},
{
 d:22,s:3,t:"회사 소개 프레젠테이션",
 scene:"Giulia 회사의 임원들 앞에서 엘모의 회사를 3분 동안 소개하고 질문을 받습니다.",
 goal:"발표 시그널로 흐름을 이끌고, 강조 구문으로 핵심을 또렷하게 말하기.",
 rules:[
  ["What + 주어 + 동사 + is ~ : 핵심을 강조","What makes us different is our on-site experience."],
  ["The key point is that + 문장 / The main reason is that + 문장","The key point is that we always meet deadlines."],
  ["발표 시그널: 시작 Let me start with ~ / 전환 Moving on to ~ / 화면 As you can see on this slide ~ / 정리 To sum up ~","Moving on to our recent projects, …"],
  ["질문 받기: That's a great question. / Let me get back to you on that.","Are there any questions?"]
 ],
 wrong:[
  ["What makes us different are our experience.","What makes us different is our experience.","What절 주어는 단수 취급"],
  ["What we need it is more time.","What we need is more time.","it 불필요"],
  ["Let me start with to introduce our company.","Let me start by introducing our company.","start by -ing / start with + 명사"],
  ["As you can see in this slide, …","As you can see on this slide, …","슬라이드는 on"],
  ["To summary, we are fast and reliable.","To sum up, we are fast and reliable.","To sum up / In summary"]
 ],
 pats:[
  ["Let me start with a quick overview.","간단한 개요로 시작하겠습니다."],
  ["What makes us different is our on-site experience.","저희의 차별점은 현장 경험입니다."],
  ["Moving on to our recent projects, …","최근 프로젝트로 넘어가겠습니다."],
  ["As you can see on this slide, …","이 슬라이드에서 보시듯이 …"],
  ["To sum up, we offer quality and speed.","정리하면, 저희는 품질과 속도를 제공합니다."],
  ["That's a great question.","좋은 질문입니다."]
 ],
 A:{h:"빈칸 채우기 (start · What · that · Moving · see · sum)",q:["Let me ___ with a quick overview.","___ makes us different is our on-site experience.","The key point is ___ we always meet deadlines.","___ on to our recent projects.","As you can ___ on this slide, our team has grown.","To ___ up, we offer quality and speed.","___ our clients like most is our design.","The main reason is ___ we control every step.","Let me ___ by introducing our team.","It's our team ___ makes the difference."],a:["start","What","that","Moving","see","sum","What","that","start","that"]},
 B:{h:"틀린 곳 고치기",q:["What makes us different are our experience.","What we need it is more time.","Let me start with to introduce our company.","As you can see in this slide, sales went up.","To summary, we are fast and reliable."],a:["What makes us different is our experience.","What we need is more time.","Let me start by introducing our company.","As you can see on this slide, sales went up.","To sum up, we are fast and reliable."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["간단한 개요로 시작하겠습니다.","저희의 차별점은 현장 경험입니다.","핵심은 저희가 항상 납기를 지킨다는 것입니다.","최근 프로젝트로 넘어가겠습니다.","이 슬라이드에서 보시듯이, …","정리하면, 저희는 품질과 속도를 제공합니다.","고객들이 가장 좋아하는 건 저희 디자인입니다.","질문 있으시면 언제든 말씀해 주세요.","저희 팀 소개로 시작하겠습니다.","좋은 질문입니다."],a:["Let me start with a quick overview.","What makes us different is our on-site experience.","The key point is that we always meet deadlines.","Moving on to our recent projects.","As you can see on this slide, …","To sum up, we offer quality and speed.","What our clients like most is our design.","Please feel free to ask questions at any time.","Let me start by introducing our team.","That's a great question."]},
 dlg:[["Elmo","Good morning, everyone. Let me start with a quick overview of my company."],["Elmo","We were founded in 2011 in Seoul. We design and build interiors and building facades."],["Elmo","What makes us different is our on-site experience. We manage every project from design to construction."],["Elmo","Moving on to our recent projects. As you can see on this slide, most of our work is commercial interiors and facade renovation."],["Elmo","To sum up, we know Korean clients, and we know quality. Thank you. Are there any questions?"],["Giulia","Thank you, Elmo. Why do you want to import our products?"],["Elmo","That's a great question. The main reason is that Korean customers love Italian design, but it's hard to find good brands at fair prices."],["Giulia","And how will you sell them?"],["Elmo","What we're planning is a small showroom in Seoul and online sales."]],
 song:S3SONG,
 mission:"\"Day 22 롤플레이\" — 회사 소개 3분 발표 후 Giulia(Claude)의 질문 2개에 답하기",
 output:"발표 스크립트 초안 쓰기: 오프닝 → 본론 3개 → 마무리 (각 2~3문장)"
},
{
 d:23,s:3,t:"회의 내용 전달하기",
 scene:"미팅에 참석하지 못한 싱가포르 파트너 David에게 전화로 Giulia와의 회의 결과를 보고합니다.",
 goal:"다른 사람이 한 말·질문·요청을 정확하게 전달하기.",
 rules:[
  ["said (that) + 시제 한 칸 뒤로 (현재 → 과거, will → would, can → could)","\"The price includes shipping.\" → She said (that) the price included shipping."],
  ["Yes/No 질문 전달: asked if + 평서문 어순","\"Can you deliver by March?\" → She asked if we could deliver by March."],
  ["Wh-질문 전달: asked + 의문사 + 평서문 어순","\"When will you decide?\" → She asked when we would decide."],
  ["요청 전달: told/asked + 사람 + (not) to + 동사원형","\"Send the drawings.\" → She told me to send the drawings."],
  ["지금도 사실인 내용은 현재형으로 둬도 됩니다.","She said the factory is near Florence."]
 ],
 wrong:[
  ["She said me that the price was fixed.","She told me that the price was fixed.","say 뒤에 바로 사람 X → told me"],
  ["She asked if could we deliver by March.","She asked if we could deliver by March.","평서문 어순"],
  ["He told to send the drawings.","He told me to send the drawings.","told 뒤에 사람 필요"],
  ["She asked when will we decide.","She asked when we would decide.","평서문 어순 + 시제 뒤로"],
  ["He said that he will call me.","He said that he would call me.","will → would"]
 ],
 pats:[
  ["Giulia said that the price included shipping.","줄리아가 가격에 배송비가 포함돼 있다고 했어요."],
  ["She asked if we could deliver by March.","3월까지 납품 가능한지 물어봤어요."],
  ["She told me to send the final drawings.","최종 도면을 보내 달라고 했어요."],
  ["According to Marco, the factory is near Florence.","마르코 말로는 공장이 피렌체 근처래요."],
  ["Let me recap what we discussed.","논의한 내용을 정리해 보겠습니다."]
 ],
 A:{h:"전달 화법으로 바꾸기",q:["Giulia: \"The price includes shipping.\"","Giulia: \"Can you deliver by March?\"","Giulia: \"Send me the final drawings.\"","Marco: \"I will call you tomorrow.\"","Giulia: \"When will you decide?\"","Paolo: \"I'm busy this week.\"","Giulia: \"Do you need samples?\"","Marco: \"Don't be late.\"","Giulia: \"We have a new collection.\"","Giulia: \"Where is your showroom?\""],a:["Giulia said (that) the price included shipping.","She asked if we could deliver by March.","She told me to send her the final drawings.","Marco said (that) he would call me the next day.","She asked when we would decide.","Paolo said (that) he was busy that week.","She asked if we needed samples.","Marco told me not to be late.","She said (that) they had a new collection.","She asked where our showroom was."]},
 B:{h:"틀린 곳 고치기",q:["She said me that the price was fixed.","She asked if could we deliver by March.","He told to send the drawings.","She asked when will we decide.","He said that he will call me."],a:["She told me that the price was fixed.","She asked if we could deliver by March.","He told me to send the drawings.","She asked when we would decide.","He said that he would call me."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["줄리아가 가격에 배송비가 포함돼 있다고 했어요.","3월까지 납품 가능한지 물어봤어요.","최종 도면을 보내 달라고 했어요.","마르코 말로는 공장이 피렌체 근처래요.","논의한 내용을 정리해 보겠습니다.","언제 결정할 건지 물어봤어요.","샘플이 필요한지 물었어요.","그는 다음 날 전화하겠다고 했어요.","늦지 말라고 했어요.","우리 쇼룸이 어디 있는지 물어봤어요."],a:["Giulia said that the price included shipping.","She asked if we could deliver by March.","She told me to send the final drawings.","According to Marco, the factory is near Florence.","Let me recap what we discussed.","She asked when we would decide.","She asked if we needed samples.","He said he would call the next day.","He told me not to be late.","She asked where our showroom was."]},
 dlg:[["David","Hi Elmo. How did the meeting with Giulia go?"],["Elmo","It went well. Let me recap what we discussed."],["David","Great."],["Elmo","First, Giulia said that the price included shipping to Korea."],["David","That's good news. What about the minimum order?"],["Elmo","She said it was 200 units per model, but they could be flexible for the first order."],["David","Did she ask about the timeline?"],["Elmo","Yes. She asked if we could decide by the end of the month. She also asked when we were planning to open the showroom."],["David","And what did you say?"],["Elmo","I told her that we were planning to open in the spring. She asked me to send our floor plan."],["David","OK. According to Marco, they're very reliable."],["Elmo","I think so too."]],
 song:S3SONG,
 mission:"\"Day 23 롤플레이\" — 미팅에 없었던 David(Claude)에게 회의 결과를 1분 동안 보고하고 질문에 답하기",
 output:"오늘 들은 말 5개를 전달 화법으로 바꿔 쓰기"
},
{
 d:24,s:3,t:"회의에서 동의하고 반대하기",
 scene:"한국용 제품 색상을 두고 Giulia와 의견이 갈립니다. 관계를 지키면서 내 의견을 관철해야 합니다.",
 goal:"바로 No 하지 않고, 인정 + 완화 표현 + 대안으로 반대 의견 말하기.",
 rules:[
  ["먼저 인정하고 but으로 잇기","I see your point, but … / I understand, but …"],
  ["완화어로 부드럽게: a bit · slightly · might · seem · I'm afraid","That might be a bit difficult for us."],
  ["부분 동의","I agree to some extent. / You're right about the color, but …"],
  ["대안은 질문으로 제안: Could we …? / What if we …? / How about …?","What if we started with black?"],
  ["강한 동의","Exactly. / I couldn't agree more."]
 ],
 wrong:[
  ["No, it's impossible.","I'm afraid that might be difficult.","단정적 거절 대신 완화"],
  ["I am agree with you.","I agree with you.","agree는 동사"],
  ["Why don't we to change the color?","Why don't we change the color?","to 없음"],
  ["You are right in some extent.","You're right to some extent.","to some extent"],
  ["Your idea is wrong.","I see your point, but I have a different view.","상대 의견을 먼저 인정"]
 ],
 pats:[
  ["I see your point, but …","무슨 말씀인지 알겠지만…"],
  ["I agree to some extent.","어느 정도는 동의해요."],
  ["That might be a bit difficult for us.","저희에겐 좀 어려울 수도 있어요."],
  ["Could we look at it from a different angle?","다른 각도에서 볼 수 있을까요?"],
  ["Let's put that aside for now.","그건 잠시 미뤄 둡시다."],
  ["I couldn't agree more.","전적으로 동의합니다."]
 ],
 A:{h:"괄호 안 표현을 써서 부드럽게 바꾸기",q:["That's difficult. (might)","The price is high. (a bit)","We can't do that. (I'm afraid)","You're wrong. (I see your point, but)","Change the color. (Could we)","The deadline is too short. (seem)","I agree. (to some extent)","Use a different material. (What if)","Let's not discuss that now. (put aside)","I totally agree. (couldn't)"],a:["That might be difficult.","The price is a bit high.","I'm afraid we can't do that.","I see your point, but I see it differently.","Could we change the color?","The deadline seems a bit short.","I agree to some extent.","What if we used a different material?","Let's put that aside for now.","I couldn't agree more."]},
 B:{h:"틀린 곳 고치기",q:["No, it's impossible.","I am agree with you.","Why don't we to change the color?","You are right in some extent.","Your idea is wrong."],a:["I'm afraid that might be difficult.","I agree with you.","Why don't we change the color?","You're right to some extent.","I see your point, but I have a different view."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["무슨 말씀인지 알겠지만…","어느 정도는 동의해요.","저희에겐 좀 어려울 수도 있어요.","다른 각도에서 볼 수 있을까요?","그건 잠시 미뤄 둡시다.","전적으로 동의합니다.","색상은 맞는 말씀인데, 크기는 다르게 생각해요.","다른 소재를 쓰면 어떨까요?","죄송하지만 그 일정은 맞추기 어렵습니다.","다른 방법을 제안해도 될까요?"],a:["I see your point, but …","I agree to some extent.","That might be a bit difficult for us.","Could we look at it from a different angle?","Let's put that aside for now.","I couldn't agree more.","You're right about the color, but I see the size differently.","What if we used a different material?","I'm afraid we can't meet that schedule.","Can I suggest another option?"]},
 dlg:[["Giulia","For the Korean market, we'd like to use our classic brown."],["Elmo","I see your point, but I think Korean customers might prefer black or gray."],["Giulia","Really? Brown is our best seller in Europe."],["Elmo","I agree to some extent. Brown is beautiful. But in Korea, business bags are usually darker."],["Giulia","Hmm. What if we offered both?"],["Elmo","That's a great idea. Could we start with black and add brown later?"],["Giulia","That might be difficult. The minimum order is per color."],["Elmo","I understand. Could we look at it from a different angle? What if we ordered fewer units of each color?"],["Giulia","Let me check with our production team. Let's put that aside for now."],["Elmo","Sounds good. Let's move on."]],
 song:S3SONG,
 mission:"\"Day 24 롤플레이\" — 디자인 수정안을 두고 관계를 해치지 않으면서 반대 의견을 말하고 대안 제시하기",
 output:"같은 반대 의견을 날것 → 정중 → 아주 정중 3단계로 말하기"
},
{
 d:25,s:3,t:"가격 협상",
 scene:"단가와 수량, 납기를 정하는 협상 테이블. 예산은 정해져 있고 Giulia도 쉽게 물러서지 않습니다.",
 goal:"조건을 걸어 제안하고, 양보를 주고받아 합의점 찾기.",
 rules:[
  ["조건부 제안 (2형 응용, 더 공손): If you could + 동사, we would + 동사","If you could lower the price by 5%, we would increase the order."],
  ["확정 조건 (1형): If + 현재, will","If you order 700 units, we'll give you a better price."],
  ["provided that / as long as + 현재형 = ~라는 조건이라면","We can agree to that, provided that delivery is by April."],
  ["숫자 전치사: by 5% (5%만큼) / to 44 euros (44유로까지) / for 500 units (500개 기준)","Could you lower the price by 5%?"]
 ],
 wrong:[
  ["If you could lower the price, we will order more.","If you could lower the price, we would order more.","could–would 짝 맞추기"],
  ["Can you discount 5%?","Could you give us a 5% discount?","discount는 명사로 쓰는 게 자연스러움"],
  ["(5% 인하) Please lower the price to 5%.","Please lower the price by 5%.","만큼은 by"],
  ["What is your best price of 500 units?","What is your best price for 500 units?","수량 기준은 for"],
  ["We agree, provided that you will deliver by April.","We agree, provided that you deliver by April.","조건절은 현재형"]
 ],
 pats:[
  ["What's your best price for 500 units?","500개 기준 최선의 가격이 얼마예요?"],
  ["That's above our budget.","저희 예산을 넘어요."],
  ["If you could lower the price by 5%, we would increase the order.","5% 낮춰 주시면 주문량을 늘리겠습니다."],
  ["Is there any flexibility on the lead time?","납기에 유연성이 있나요?"],
  ["Let's meet halfway.","중간에서 맞추죠."],
  ["With those terms, we have a deal.","그 조건이면 거래하겠습니다."]
 ],
 A:{h:"빈칸 채우기",q:["If you ___ lower the price by 5%, we would increase the order.","If you order 700 units, we___ give you a better price.","We can agree to that, ___ that delivery is by April.","What's your best price ___ 500 units?","I'm afraid that's ___ our budget.","Is there any ___ on the lead time?","Let's meet ___.","Could you lower the price ___ 10%?","If you paid in advance, we ___ offer a better price.","We'd like to bring the price down ___ 40 euros per unit."],a:["could","'ll","provided","for","above","flexibility","halfway","by","could (또는 would)","to"]},
 B:{h:"틀린 곳 고치기",q:["If you could lower the price, we will order more.","Can you discount 5%?","(5% 인하) Please lower the price to 5%.","What is your best price of 500 units?","We agree, provided that you will deliver by April."],a:["If you could lower the price, we would order more.","Could you give us a 5% discount?","Please lower the price by 5%.","What is your best price for 500 units?","We agree, provided that you deliver by April."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["500개 기준 최선의 가격이 얼마예요?","저희 예산을 넘어요.","5% 낮춰 주시면 주문량을 늘리겠습니다.","납기에 유연성이 있나요?","중간에서 맞추죠.","4월까지 납품한다는 조건이라면 동의할 수 있어요.","선금을 내면 가격을 더 맞춰 주실 수 있나요?","그 부분은 내부적으로 확인해 봐야 합니다.","죄송하지만 그건 받아들이기 어렵습니다.","그 조건이면 거래하겠습니다."],a:["What's your best price for 500 units?","That's above our budget.","If you could lower the price by 5%, we would increase the order.","Is there any flexibility on the lead time?","Let's meet halfway.","We can agree to that, provided that delivery is by April.","If we paid a deposit, could you give us a better price?","I need to check that internally.","I'm afraid we can't accept that.","With those terms, we have a deal."]},
 dlg:[["Elmo","So, what's your best price for 500 units?"],["Giulia","For 500 units, it's 48 euros per unit."],["Elmo","I'm afraid that's above our budget. We were thinking of around 40 euros."],["Giulia","40 is too low for us. Our leather costs have gone up this year."],["Elmo","I understand. If you could lower the price to 44 euros, we would increase the order to 700 units."],["Giulia","700 units… If you order 700, I can do 45 euros."],["Elmo","Let's meet halfway. 44.50?"],["Giulia","OK, 44.50, provided that you pay a 30% deposit."],["Elmo","We can agree to that. Is there any flexibility on the lead time? We need delivery by April 15."],["Giulia","If you confirm by next Friday, we'll deliver by April 15."],["Elmo","Great. With those terms, we have a deal."]],
 song:S3SONG,
 mission:"\"Day 25 롤플레이\" — Giulia(Claude)와 단가·수량·납기를 두고 10분 협상. 목표가와 양보 한계를 미리 정하고 시작하세요.",
 output:"협상에서 쓸 나만의 양보 카드 3개를 If 문장으로 준비하기"
},
{
 d:26,s:3,t:"비즈니스 이메일",
 scene:"협상 다음 날. 합의한 조건을 정리해 Giulia에게 후속 이메일을 보냅니다.",
 goal:"목적이 첫 줄에 보이고, 요청과 기한이 분명한 이메일 쓰기.",
 rules:[
  ["구조: 인사 → 목적(첫 줄) → 요점 2~3개 → 요청(기한 포함) → 마무리 → 서명","Dear Giulia, / I'm writing to follow up on our meeting."],
  ["목적 첫 줄: I'm writing to ~ / Following up on ~ / Thank you for ~","Following up on our call, here are the details."],
  ["첨부: Please find attached ~ / I've attached ~","Please find attached the revised quotation."],
  ["요청은 공손하게 + 기한: Could you ~ by Friday? / I'd appreciate it if you could ~","Could you confirm the terms by Friday?"],
  ["마무리: Please let me know if you have any questions. / I look forward to hearing from you. / Best regards,","I look forward to hearing from you."]
 ],
 wrong:[
  ["Please find attach the quotation.","Please find attached the quotation.","attached"],
  ["I look forward to hear from you.","I look forward to hearing from you.","to는 전치사 → -ing"],
  ["I'm writing for follow up on our meeting.","I'm writing to follow up on our meeting.","목적은 to + 동사원형"],
  ["Please confirm until Friday.","Please confirm by Friday.","기한은 by"],
  ["Best regard,","Best regards,","regards"]
 ],
 pats:[
  ["I'm writing to follow up on our meeting.","미팅 후속으로 연락드립니다."],
  ["Please find attached the revised quotation.","수정 견적서를 첨부합니다."],
  ["Could you confirm by Friday?","금요일까지 확인해 주시겠어요?"],
  ["I'd appreciate it if you could send the samples soon.","샘플을 빨리 보내 주시면 감사하겠습니다."],
  ["Please let me know if you have any questions.","질문 있으시면 알려 주세요."],
  ["I look forward to hearing from you.","답장 기다리겠습니다."]
 ],
 A:{h:"빈칸 채우기 (writing · attached · confirm · appreciate · hearing · regards · Following · let · discussed · by)",q:["I'm ___ to follow up on our meeting.","Please find ___ the revised quotation.","Could you ___ the order by Friday?","I'd ___ it if you could send the samples soon.","I look forward to ___ from you.","Best ___,","___ up on our call, here are the details.","Please ___ me know if you have any questions.","As we ___ in the meeting, the unit price is 44.50 euros.","Please reply ___ the end of this week."],a:["writing","attached","confirm","appreciate","hearing","regards","Following","let","discussed","by"]},
 B:{h:"틀린 곳 고치기",q:["Please find attach the quotation.","I look forward to hear from you.","I'm writing for follow up on our meeting.","Please confirm until Friday.","Best regard,"],a:["Please find attached the quotation.","I look forward to hearing from you.","I'm writing to follow up on our meeting.","Please confirm by Friday.","Best regards,"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["미팅 후속으로 연락드립니다.","수정 견적서를 첨부합니다.","금요일까지 확인해 주시겠어요?","질문 있으시면 알려 주세요.","답장 기다리겠습니다.","미팅에서 논의한 대로 단가는 44.50유로입니다.","시간 내 주셔서 다시 한번 감사드립니다.","샘플을 빨리 보내 주시면 감사하겠습니다.","아래 내용을 확인 부탁드립니다.","좋은 하루 보내세요."],a:["I'm writing to follow up on our meeting.","Please find attached the revised quotation.","Could you confirm by Friday?","Please let me know if you have any questions.","I look forward to hearing from you.","As we discussed in the meeting, the unit price is 44.50 euros.","Thank you again for your time.","I'd appreciate it if you could send the samples soon.","Please check the details below.","Have a great day."]},
 email:"Subject: Follow-up: Leather bag order for Korea\n\nDear Giulia,\n\nThank you again for meeting me yesterday. I'm writing to follow up on our discussion.\n\nAs we discussed, the terms are as follows:\n- Unit price: 44.50 euros (700 units)\n- Deposit: 30% on order confirmation\n- Delivery: by April 15\n\nPlease find attached our order draft and the floor plan of our showroom.\n\nCould you confirm these terms by Friday? If anything needs to change, please let me know.\n\nI look forward to hearing from you.\n\nBest regards,\nElmo Cho",
 song:S3SONG,
 mission:"\"Day 26 롤플레이\" — 내가 쓴 이메일을 보내면 Claude가 Giulia로서 답장합니다. 그 답장에 다시 회신하세요.",
 output:"샘플 이메일을 보지 않고, 협상 내용을 정리한 후속 이메일 1통 쓰기 → Claude 첨삭 → 고친 표현 외우기"
},
{
 d:27,s:3,t:"샘플 불량, 문제 대응",
 scene:"서울에 도착한 샘플의 스티치 색이 주문과 다릅니다. Giulia에게 전화해 문제를 풀어야 합니다.",
 goal:"사실 → 원인 → 사과 → 해결책 → 재발 방지 순서로 문제를 다루기.",
 rules:[
  ["should have + p.p. = ~했어야 했는데 (지난 일에 대한 후회·반성)","We should have checked the specs earlier."],
  ["If + had p.p., would have p.p. = (과거에) ~했더라면 ~했을 텐데","If we had known, we would have changed the schedule."],
  ["나쁜 소식 꺼내기: I'm afraid ~ / Unfortunately, ~","I'm afraid there's a problem with the samples."],
  ["사과와 해결: I apologize for ~ / Here's what we'll do to fix it. / It won't happen again.","I apologize for the inconvenience."]
 ],
 wrong:[
  ["We should checked the size.","We should have checked the size.","should have + p.p."],
  ["If we knew, we would have changed the schedule.","If we had known, we would have changed the schedule.","과거 가정은 had p.p."],
  ["If we had known, we would change the plan.","If we had known, we would have changed the plan.","결과도 would have p.p."],
  ["I'm sorry for the inconvenient.","I'm sorry for the inconvenience.","명사 inconvenience"],
  ["They should have send the black ones.","They should have sent the black ones.","send-sent-sent"]
 ],
 pats:[
  ["I'm afraid there's a problem with the samples.","죄송하지만 샘플에 문제가 있습니다."],
  ["We should have checked the specs earlier.","사양을 더 일찍 확인했어야 했어요."],
  ["If we had known, we would have changed the schedule.","알았더라면 일정을 바꿨을 거예요."],
  ["I apologize for the inconvenience.","불편을 드려 죄송합니다."],
  ["Here's what we'll do to fix it.","이렇게 해결하겠습니다."],
  ["It won't happen again.","다시는 이런 일이 없도록 하겠습니다."]
 ],
 A:{h:"빈칸 채우기 또는 괄호 안 동사 바꾸기",q:["We should have (check) the specs earlier.","If we had (know), we would have changed the schedule.","If you had told us, we (fix) it right away.","I'm ___ there's a problem with the samples.","I apologize for the ___.","___, the shipment was delayed.","They should have (send) the right color.","If the factory had checked the leather, this (not / happen).","Here's what we'll do to ___ it.","It won't happen ___."],a:["checked","known","would have fixed","afraid","inconvenience","Unfortunately","sent","wouldn't have happened","fix","again"]},
 B:{h:"틀린 곳 고치기",q:["We should checked the size.","If we knew, we would have changed the schedule.","If we had known, we would change the plan.","I'm sorry for the inconvenient.","They should have send the black ones."],a:["We should have checked the size.","If we had known, we would have changed the schedule.","If we had known, we would have changed the plan.","I'm sorry for the inconvenience.","They should have sent the black ones."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["죄송하지만 샘플에 문제가 있습니다.","사양을 더 일찍 확인했어야 했어요.","알았더라면 일정을 바꿨을 거예요.","불편을 드려 죄송합니다.","이렇게 해결하겠습니다.","안타깝게도 배송이 지연됐습니다.","사진을 보내 주시겠어요?","다시는 이런 일이 없도록 하겠습니다.","말씀해 주셨다면 바로 고쳤을 거예요.","오늘 안에 새 샘플을 보내 드리겠습니다."],a:["I'm afraid there's a problem with the samples.","We should have checked the specs earlier.","If we had known, we would have changed the schedule.","I apologize for the inconvenience.","Here's what we'll do to fix it.","Unfortunately, the shipment was delayed.","Could you send us some photos?","It won't happen again.","If you had told us, we would have fixed it right away.","We'll send new samples today."]},
 dlg:[["Elmo","Hi Giulia, it's Elmo. I'm afraid there's a problem with the samples."],["Giulia","Oh no. What's wrong?"],["Elmo","The stitching is the wrong color. We asked for black, but it's brown."],["Giulia","I'm so sorry. Could you send me some photos?"],["Elmo","Sure, I'll send them right after this call."],["Giulia","I see what happened. Our team used the old spec sheet. We should have checked it before shipping."],["Elmo","I understand. I should have confirmed the final spec in writing, too."],["Giulia","If we had double-checked, this wouldn't have happened. I apologize for the inconvenience."],["Elmo","Thank you. What can we do now?"],["Giulia","Here's what we'll do to fix it. We'll make new samples this week and send them by express."],["Elmo","That works. Will it affect the April delivery?"],["Giulia","No, it won't. And it won't happen again."]],
 song:S3SONG,
 mission:"\"Day 27 롤플레이\" — 불량 건으로 전화: 사실 확인 → 사과 받기 → 해결책 합의 → 일정 영향 확인",
 output:"실제로 겪었던 현장 문제 1개를 영어로 설명하고, should have로 교훈 말하기"
},
{
 d:28,s:3,t:"계약 조건 확인",
 scene:"계약서 초안을 받았습니다. 서명하기 전에 Giulia와 핵심 조건을 하나씩 확인합니다.",
 goal:"숫자·날짜·기한을 정확히 읽고, 애매한 부분은 확인 질문으로 짚기.",
 rules:[
  ["by + 시점 = 늦어도 그때까지 (기한)","We need delivery by April 15."],
  ["until + 시점 = 그때까지 계속","The price is valid until the end of March."],
  ["within + 기간 = ~이내에 (in + 기간은 '~후에')","Payment is due within 30 days."],
  ["숫자 읽기: 44.50 euros = forty-four (euros) fifty / 30% = thirty percent / 31,150 = thirty-one thousand one hundred fifty / April 15 = April fifteenth","Let me read back the numbers."],
  ["확인 표현","Just to clarify, does that include VAT? / Could you explain this clause?"]
 ],
 wrong:[
  ["We need delivery until April 15.","We need delivery by April 15.","기한은 by"],
  ["This offer is valid by March 31.","This offer is valid until March 31.","계속 유효 → until"],
  ["(이내) Payment is due in 30 days.","Payment is due within 30 days.","in 30 days는 '30일 후'"],
  ["Does that including VAT?","Does that include VAT?","does 뒤에는 동사원형"],
  ["The deposit must be paid until Friday.","The deposit must be paid by Friday.","기한은 by"]
 ],
 vocab:"quotation(견적서) · invoice(청구서) · deposit(선금) · balance(잔금) · lead time(납기) · MOQ(최소 주문수량) · VAT(부가세) · clause(조항) · terms and conditions(거래 조건)",
 pats:[
  ["Payment is due within 30 days.","결제는 30일 이내입니다."],
  ["The price is valid until the end of March.","이 가격은 3월 말까지 유효합니다."],
  ["We need delivery by April 15.","4월 15일까지 납품이 필요합니다."],
  ["Let me read back the numbers.","숫자를 다시 읽어 드리겠습니다."],
  ["Just to clarify, does that include VAT?","확인차 여쭙는데, 부가세 포함인가요?"],
  ["Could you explain this clause?","이 조항을 설명해 주시겠어요?"]
 ],
 A:{h:"빈칸 채우기 (by · until · within 및 계약 용어)",q:["We need delivery ___ April 15.","The price is valid ___ the end of March.","Payment is due ___ 30 days of the invoice date.","Please send the deposit ___ Friday.","The showroom will be closed ___ January 6.","We'll ship the goods ___ two weeks of your order.","Just to ___, does that include VAT?","Let me read ___ the numbers.","The ___ (잔금) is due on delivery.","What's the ___ (납기) for 700 units?"],a:["by","until","within","by","until","within","clarify","back","balance","lead time"]},
 B:{h:"틀린 곳 고치기",q:["We need delivery until April 15.","This offer is valid by March 31.","(이내) Payment is due in 30 days.","Does that including VAT?","The deposit must be paid until Friday."],a:["We need delivery by April 15.","This offer is valid until March 31.","Payment is due within 30 days.","Does that include VAT?","The deposit must be paid by Friday."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["결제는 30일 이내입니다.","이 가격은 3월 말까지 유효합니다.","4월 15일까지 납품이 필요합니다.","숫자를 다시 읽어 드리겠습니다.","확인차 여쭙는데, 부가세 포함인가요?","선금은 30%이고 잔금은 납품 시 지급합니다.","최소 주문 수량이 얼마예요?","견적서와 청구서를 보내 주세요.","이 조항을 설명해 주시겠어요?","계약서 최종본은 언제 받을 수 있나요?"],a:["Payment is due within 30 days.","The price is valid until the end of March.","We need delivery by April 15.","Let me read back the numbers.","Just to clarify, does that include VAT?","The deposit is 30%, and the balance is due on delivery.","What's the MOQ?","Please send us the quotation and the invoice.","Could you explain this clause?","When can we get the final contract?"]},
 dlg:[["Giulia","Here's the draft contract. Let's go through the key terms."],["Elmo","Sure. First, the unit price is 44.50 euros for 700 units. Is that right?"],["Giulia","Yes. That's 31,150 euros in total."],["Elmo","Just to clarify, does that include VAT?"],["Giulia","No, VAT is not included."],["Elmo","OK. And the deposit is 30%, due within seven days of signing?"],["Giulia","Correct. The balance is due within 30 days of delivery."],["Elmo","And you'll deliver by April 15."],["Giulia","Yes. And this price is valid until the end of March for any extra orders."],["Elmo","Let me read back the numbers. 700 units, 44.50 per unit, 30% deposit, balance within 30 days, delivery by April 15."],["Giulia","Perfect."],["Elmo","Could you explain this clause about late delivery?"],["Giulia","If we deliver late, we'll give you a 2% discount for each week."],["Elmo","That sounds fair. When can we get the final contract?"],["Giulia","I'll send it by tomorrow."]],
 song:S3SONG,
 mission:"\"Day 28 롤플레이\" — 계약서 핵심 조건 5개를 Claude와 하나씩 읽고 확인 질문하기",
 output:"금액·날짜·수량이 들어간 문장 10개를 빠르게 소리 내어 읽기 (숫자 실수 0개 목표)"
},
{
 d:29,s:3,t:"계약 축하 디너",
 scene:"계약을 마친 날 저녁. Giulia, Marco와 함께하는 축하 디너입니다. 일 이야기와 사적인 이야기가 섞입니다.",
 goal:"비즈니스 구동사와 스몰토크로 관계를 다지고 다음 만남을 약속하기.",
 rules:[
  ["follow up (on) = 후속 조치하다 / get back to + 사람 = 나중에 다시 연락하다","I'll follow up with an email tomorrow. / I'll get back to you on that."],
  ["set up = 만들다, 잡다 (회의·회사) / figure out = 알아내다, 해결하다","Let's set up a video call. / We need to figure out the shipping cost."],
  ["look into = 검토하다 / come up with = (아이디어를) 생각해 내다","I'll look into it. / She came up with a great idea."],
  ["get into = (분야에) 들어오다 / keep in touch = 연락하고 지내다","How did you get into this business? / Let's keep in touch."],
  ["목적어가 대명사면 가운데: set it up (set up it ✗). look into는 분리하지 않음: look into it","Could you set it up for Monday?"]
 ],
 wrong:[
  ["I'll get back you tomorrow.","I'll get back to you tomorrow.","get back to + 사람"],
  ["Let's set up it next week.","Let's set it up next week.","대명사는 가운데"],
  ["I'll look it into.","I'll look into it.","look into는 분리 안 됨"],
  ["We came up a good idea.","We came up with a good idea.","come up with"],
  ["Let's keep in touching.","Let's keep in touch.","keep in touch"]
 ],
 pats:[
  ["How did you get into this business?","이 일은 어떻게 시작하게 되셨어요?"],
  ["I'll get back to you on that.","그건 다시 연락드릴게요."],
  ["Let's set up a video call next week.","다음 주에 화상 회의를 잡읍시다."],
  ["Let's keep in touch.","계속 연락하고 지내요."],
  ["I'm looking forward to working with you.","함께 일하는 게 기대됩니다."],
  ["It's been a real pleasure.","정말 즐거웠습니다."]
 ],
 A:{h:"빈칸에 알맞은 단어 넣기",q:["I'll get back ___ you on that.","Let's set ___ a video call next week.","We need to figure ___ the shipping cost.","I'll look ___ the problem.","She came up ___ a great idea.","How did you get ___ this business?","Let's keep ___ touch.","I'll follow ___ with an email tomorrow.","Could you set it ___ for Monday?","We finally figured it ___."],a:["to","up","out","into","with","into","in","up","up","out"]},
 B:{h:"틀린 곳 고치기",q:["I'll get back you tomorrow.","Let's set up it next week.","I'll look it into.","We came up a good idea.","Let's keep in touching."],a:["I'll get back to you tomorrow.","Let's set it up next week.","I'll look into it.","We came up with a good idea.","Let's keep in touch."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이 일은 어떻게 시작하게 되셨어요?","그건 다시 연락드릴게요.","계속 연락하고 지내요.","함께 일하는 게 기대됩니다.","정말 즐거웠습니다.","다음 주에 화상 회의를 잡읍시다.","배송비 문제를 해결해야 해요.","그 문제를 검토해 볼게요.","좋은 아이디어가 떠올랐어요.","내일 이메일로 후속 연락 드릴게요."],a:["How did you get into this business?","I'll get back to you on that.","Let's keep in touch.","I'm looking forward to working with you.","It's been a real pleasure.","Let's set up a video call next week.","We need to figure out the shipping cost.","I'll look into the problem.","I came up with a good idea.","I'll follow up with an email tomorrow."]},
 dlg:[["Marco","Cheers to a great partnership!"],["Giulia","Cheers! Elmo, how did you get into this business?"],["Elmo","I started in construction and interior design in 2005, and I set up my own company in 2011."],["Giulia","And how did you come up with the idea of importing bags?"],["Elmo","My clients always asked me where to buy good Italian products. So I decided to look into it."],["Marco","And now here we are!"],["Giulia","By the way, we still need to figure out the shipping details."],["Elmo","Right. I'll follow up with an email tomorrow. Let's set up a video call next week."],["Giulia","Perfect. Marco, have you ever been to Seoul?"],["Marco","Not yet. But I'm planning to visit in the spring."],["Elmo","Great. When you come, I'll show you around."],["Giulia","It's been a real pleasure, Elmo. Let's keep in touch."],["Elmo","Definitely. I'm looking forward to working with you."]],
 song:S3SONG,
 mission:"\"Day 29 롤플레이\" — Giulia·Marco와 20분 디너 대화. 일 → 여행 → 음식 → 다음 만남 순서로 화제를 바꿔 보세요.",
 output:"구동사 6개(follow up · set up · figure out · look into · come up with · get back to)로 내 업무 이야기 6문장"
},
{
 d:30,s:3,t:"최종 테스트 · 10분 비즈니스 롤플레이",test:true,
 scene:"서울로 돌아온 몇 달 뒤. 새로운 해외 거래처와 첫 화상 미팅을 합니다. 상대는 Claude가 맡습니다.",
 goal:"회사 소개, 협상, 보고, 이메일까지 영어로 혼자 끝까지 해내기.",
 steps:["회사 소개 2분","가격·수량·납기 협상 5분","회의 결과를 팀에게 보고 1분 (전달 화법)","후속 이메일 1통 작성 (15분)"],
 prompts:["Could you briefly introduce your company?","What makes you different from other importers?","What's your target price per unit?","Can you commit to 1,000 units?","We can't deliver until May. Is that OK?","What happens if the first shipment is late?","Could you summarize what we agreed today?","Why should we work with you?"],
 rubric:[["반응","질문에 바로 반응하고 필요하면 다시 묻는다","가끔 길게 멈춘다","자주 멈추고 대답을 놓친다"],["정확성","숫자·날짜·기한(by/until/within)이 정확하다","한두 개 틀리지만 바로 고친다","숫자 실수가 계속된다"],["정중함","반대할 때도 완화 표현을 쓴다","가끔 직설적이다","No·impossible로 끝낸다"],["구조","목적 → 요점 → 정리 순서가 분명하다","순서가 가끔 흐트러진다","말이 흩어진다"],["이메일","목적·요청·기한이 다 들어 있고 형식이 맞다","하나가 빠진다","형식이 맞지 않는다"]],
 pass:"상대 질문에 바로 반응할 것, 숫자·날짜를 정확히 말할 것, 반대할 때도 정중한 표현을 유지할 것. 통과하면 이후에는 주 1회 롤플레이로 실력을 유지하세요.",
 review:["Thank you for taking the time to meet me.","What makes us different is our on-site experience.","She asked if we could deliver by March.","I see your point, but that might be a bit difficult for us.","If you could lower the price by 5%, we would increase the order.","Please find attached the revised quotation.","We should have checked the specs earlier.","Just to clarify, does that include VAT?","I'll get back to you on that."],
 cmd:"Day 30 최종 테스트"
}
);
