// Stage 1 · Beginner (Day 1–10)
window.COURSE = window.COURSE || [];
window.COURSE.push(
{
 d:1,s:1,t:"인천공항 라운지에서 나를 소개하기",
 scene:"출국 전 라운지. 옆자리 이탈리아 사업가 Marco가 말을 겁니다. 그는 밀라노 사람이고, 앞으로 30일 스토리에 계속 등장합니다.",
 goal:"이름·하는 일·사는 곳·출장 목적을 영어로 막힘없이 말하기. 문법은 be동사와 일반동사 현재형 하나만 확실히 잡습니다.",
 rules:[
  ["be동사(am·is·are) = ~이다, ~에 있다, ~한 상태다. 뒤에 명사·형용사·장소가 옵니다.","I'm a CEO. / I'm from Seoul. / I'm busy these days."],
  ["일반동사 = 행동·습관·사실. be동사 없이 바로 씁니다.","I work in construction. / I teach at a university. / I live in Seoul."],
  ["주어가 he·she·it·회사 이름이면 동사에 -s.","My company designs interiors. / Marco works in Milan."],
  ["부정문: be동사는 not만 붙이고, 일반동사는 don't·doesn't + 동사원형.","I'm not a designer. / I don't live in Busan. / He doesn't speak Korean."]
 ],
 wrong:[
  ["I am work in Seoul.","I work in Seoul.","일반동사 앞에 am을 붙이지 않음"],
  ["I am agree.","I agree.","agree 자체가 동사"],
  ["He work at a bank.","He works at a bank.","3인칭 단수는 -s"],
  ["My company is make furniture.","My company makes furniture.","be동사 + 동사원형은 불가"],
  ["She don't like coffee.","She doesn't like coffee.","3인칭 부정은 doesn't"],
  ["I'm interesting in art.","I'm interested in art.","내가 관심을 느끼는 상태 = -ed"]
 ],
 pats:[
  ["I'm ___.","I'm Elmo. I'm the CEO of a design company."],
  ["I'm from ___.","I'm from Seoul, Korea."],
  ["I work in ___. (업계)","I work in construction and interior design."],
  ["I run a ___ company.","I run a small interior design company."],
  ["I'm in charge of ___.","I'm in charge of design and sales."],
  ["I also ___.","I also teach at a university."],
  ["I live in ___.","I live in Seoul."],
  ["I'm going to ___ on business.","I'm going to Milan on business."],
  ["I'm interested in ___.","I'm interested in Italian design."],
  ["What do you do? / Nice to meet you.","상대에게 되묻고 마무리하기"]
 ],
 A:{h:"am·is·are 또는 do·does 넣기",q:["I ___ a designer.","___ you from Korea?","Where ___ you live?","My company ___ in Seoul.","___ he work in Milan?","We ___ not busy today.","What ___ your company do?","I ___ not like long meetings.","Marco ___ an engineer.","___ they speak English?"],a:["am","Are","do","is","Does","are","does","do","is","Do"]},
 B:{h:"틀린 곳 고치기",q:["I am live in Seoul.","She work for a fashion brand.","I'm interesting in architecture.","He don't drink coffee.","Are you work here?"],a:["I live in Seoul.","She works for a fashion brand.","I'm interested in architecture.","He doesn't drink coffee.","Do you work here?"]},
 C:{h:"한국어를 보고 입으로 먼저 말한 뒤 쓰기",q:["저는 서울에서 왔어요.","저는 인테리어 회사를 운영합니다.","저는 대학교에서 강의도 합니다.","저희 회사는 건물 외벽을 리모델링합니다.","저는 디자인과 영업을 담당합니다.","저는 출장으로 밀라노에 가요.","저는 이탈리아 디자인에 관심이 있어요.","무슨 일 하세요?","어디 사세요?","만나서 반가워요."],a:["I'm from Seoul.","I run an interior design company.","I also teach at a university.","My company remodels building facades.","I'm in charge of design and sales.","I'm going to Milan on business.","I'm interested in Italian design.","What do you do?","Where do you live?","Nice to meet you."]},
 dlg:[["Marco","Excuse me, is this seat taken?"],["Elmo","No, go ahead."],["Marco","Thanks. Are you going to Milan too?"],["Elmo","Yes, I am. I'm going there on business."],["Marco","Oh, really? What do you do?"],["Elmo","I run an interior design company in Seoul. I also teach at a university."],["Marco","That's interesting. I'm Marco, by the way. I'm from Milan."],["Elmo","I'm Elmo. Nice to meet you, Marco."],["Marco","Nice to meet you too. What kind of projects do you work on?"],["Elmo","Mostly building facades and interiors. I'm very interested in Italian design."],["Marco","Then you're going to the right city!"]],
 song:["Top of the World — Carpenters","실시간 가사에서 현재형 동사(be동사 포함)를 찾아 노트에 적고, 후렴을 한 줄씩 멈추며 3번 따라 부르기"],
 mission:"Claude에게 \"Day 1 롤플레이\"라고 보내면 Claude가 Marco가 되어 질문합니다. 대본 없이 답하세요.",
 output:"1분 자기소개를 6~8문장으로 완성 → 3번 소리 내어 읽기 → 녹음 → Claude에게 보내 첨삭",
 tpl:"Hi, I'm ___. I'm from ___.\nI run / I work at ___.\nI'm in charge of ___.\nI also ___.\nI'm interested in ___.\nNice to meet you."
},
{
 d:2,s:1,t:"밀라노 입국심사",
 scene:"밀라노 말펜사 공항 입국심사대. 심사관이 짧고 빠르게 질문합니다.",
 goal:"Yes/No 질문을 듣고 바로 답한 뒤, 정보 하나를 덧붙여 말하기.",
 rules:[
  ["be동사 의문문: be동사를 주어 앞으로. 답은 Yes, I am. / No, I'm not.","You are here on business. → Are you here on business?"],
  ["일반동사 의문문: Do/Does + 주어 + 동사원형. 답은 Yes, I do. / No, I don't.","You have a return ticket. → Do you have a return ticket?"],
  ["3인칭 단수는 Does. 뒤의 동사에는 -s를 붙이지 않습니다.","Does your company have an office in Italy?"],
  ["실전에서는 Yes/No 뒤에 정보 하나를 붙여야 대화가 이어집니다.","Yes, I am. I'm visiting some suppliers."]
 ],
 wrong:[
  ["Do you are a tourist?","Are you a tourist?","be동사 문장에는 do가 필요 없음"],
  ["Are you have a reservation?","Do you have a reservation?","have는 일반동사"],
  ["Does he works here?","Does he work here?","does 뒤에는 동사원형"],
  ["(Do you have…?) Yes, I have.","Yes, I do.","질문에 쓴 조동사(do)로 답함"],
  ["(Are you…?) No, I don't.","No, I'm not.","be동사 질문은 be동사로 답함"]
 ],
 pats:[
  ["Is this your first visit to Italy?","이탈리아는 처음이세요?"],
  ["Are you here on business?","출장으로 오셨어요?"],
  ["Do you have a return ticket?","왕복 항공권 있으세요?"],
  ["Yes, I do. Here it is.","네, 있어요. 여기 있습니다."],
  ["I'm not sure. Let me check.","잘 모르겠어요. 확인해 볼게요."],
  ["Could you say that again, please?","다시 한 번 말씀해 주시겠어요?"]
 ],
 A:{h:"Are · Is · Do · Does 중 알맞은 것 넣기",q:["___ you here on vacation?","___ you have anything to declare?","___ this your passport?","___ your company sell furniture?","___ you traveling alone?","___ Marco live in Milan?","___ they need a visa?","___ the hotel near the station?","___ you speak Italian?","___ she work with you?"],a:["Are","Do","Is","Does","Are","Does","Do","Is","Do","Does"]},
 B:{h:"틀린 곳 고치기",q:["Do you are busy?","Does she likes coffee?","Are you know Marco?","A: Are you a student? B: No, I don't.","A: Do you have a pen? B: Yes, I have."],a:["Are you busy?","Does she like coffee?","Do you know Marco?","No, I'm not.","Yes, I do."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이번이 첫 방문이세요?","출장으로 왔어요.","혼자 여행하세요?","네, 혼자예요.","왕복 항공권 있으세요?","네, 있어요. 여기 있습니다.","저는 이탈리아어를 못 해요.","신고할 물건은 없어요.","잘 모르겠어요. 확인해 볼게요.","다시 한 번 말씀해 주시겠어요?"],a:["Is this your first visit?","I'm here on business.","Are you traveling alone?","Yes, I am.","Do you have a return ticket?","Yes, I do. Here it is.","I don't speak Italian.","I don't have anything to declare.","I'm not sure. Let me check.","Could you say that again, please?"]},
 dlg:[["Officer","Good afternoon. Passport, please."],["Elmo","Here you are."],["Officer","Is this your first visit to Italy?"],["Elmo","No, it isn't. It's my second visit."],["Officer","Are you here on business or on vacation?"],["Elmo","I'm here on business. I'm visiting some design companies in Milan."],["Officer","Do you have a hotel reservation?"],["Elmo","Yes, I do. I'm staying near the central station."],["Officer","Do you have a return ticket?"],["Elmo","Yes, I do. Here it is."],["Officer","Are you traveling alone?"],["Elmo","Yes, I am."],["Officer","All right. Enjoy your stay."],["Elmo","Thank you."]],
 song:["Top of the World — Carpenters","가사 속 현재형 문장 3개를 골라 Are…? / Do…? 의문문으로 바꿔 소리 내어 말하기"],
 mission:"Claude에게 \"Day 2 롤플레이\"를 보내면 입국심사관이 질문 8개를 합니다. 모든 대답에 정보 하나를 덧붙이세요.",
 output:"나에 대한 Yes/No 질문 5개를 만들고 직접 답하기 (예: Do you work on weekends? — Yes, I do. I often visit sites on Saturdays.)"
},
{
 d:3,s:1,t:"호텔 체크인",
 scene:"밀라노 중앙역 근처 호텔 프런트. 체크인하고, 방에 올라가 보니 Wi-Fi가 안 됩니다.",
 goal:"필요한 정보를 Wh-질문으로 묻고, 문제를 프런트에 설명해 해결하기.",
 rules:[
  ["의문사 + be동사 + 주어","Where is the elevator? / What time is breakfast?"],
  ["의문사 + do/does + 주어 + 동사원형","What time does the restaurant open? / Where do I park?"],
  ["How + 형용사: How long(기간) · How much(가격) · How far(거리) · How often(빈도)","How long are you staying? / How much is the city tax?"],
  ["대답은 핵심 정보만 짧게 해도 됩니다.","For five nights. / At seven. / Three euros."]
 ],
 wrong:[
  ["Where the elevator is?","Where is the elevator?","의문문은 be동사가 주어 앞으로"],
  ["What time breakfast starts?","What time does breakfast start?","일반동사 의문문은 does 필요"],
  ["How much it costs?","How much does it cost?","does + 동사원형"],
  ["How long you are staying?","How long are you staying?","be동사가 주어 앞으로"],
  ["Where I can park?","Where can I park?","조동사도 주어 앞으로"]
 ],
 pats:[
  ["I have a reservation under the name Cho.","조 이름으로 예약했어요."],
  ["How long are you staying? — For five nights.","얼마나 묵으세요? — 5박이요."],
  ["What time is breakfast?","아침은 몇 시예요?"],
  ["Where is the elevator?","엘리베이터는 어디 있어요?"],
  ["How much is the city tax?","도시세는 얼마예요?"],
  ["The Wi-Fi in my room isn't working.","제 방 와이파이가 안 돼요."]
 ],
 A:{h:"알맞은 의문사 넣기 (What · Where · When · How long · How much)",q:["___ is the gym? — On the second floor.","___ is the room? — 150 euros a night.","___ are you staying? — For five nights.","___ time is checkout? — At eleven.","___ does the restaurant open? — At seven.","___ is your name? — Cho Seungwan.","___ do I take the metro? — Across the street.","___ does a taxi to the airport cost? — About 100 euros.","___ is the flight to Seoul? — About twelve hours.","___ is your room number? — 508."],a:["Where","How much","How long","What","When","What","Where","How much","How long","What"]},
 B:{h:"틀린 곳 고치기",q:["Where the station is?","What time breakfast starts?","How much it costs?","How long you are staying?","Where I can get a taxi?"],a:["Where is the station?","What time does breakfast start?","How much does it cost?","How long are you staying?","Where can I get a taxi?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["조 이름으로 예약했어요.","체크아웃은 몇 시예요?","아침은 어디서 먹어요?","와이파이 비밀번호가 뭐예요?","5박 묵을 거예요.","도시세는 얼마예요?","역까지 가는 데 얼마나 걸려요?","제 방 와이파이가 안 돼요.","여기에 짐을 맡겨도 되나요?","엘리베이터는 어디 있어요?"],a:["I have a reservation under the name Cho.","What time is checkout?","Where is breakfast served?","What's the Wi-Fi password?","I'm staying for five nights.","How much is the city tax?","How long does it take to get to the station?","The Wi-Fi in my room isn't working.","Can I leave my luggage here?","Where is the elevator?"]},
 dlg:[["Receptionist","Good evening. How can I help you?"],["Elmo","Hi. I have a reservation under the name Cho."],["Receptionist","Let me check… Yes, Mr. Cho. How long are you staying?"],["Elmo","For five nights."],["Receptionist","Can I see your passport, please?"],["Elmo","Sure. Here you are. What time is breakfast?"],["Receptionist","From seven to ten thirty, on the first floor."],["Elmo","And what's the Wi-Fi password?"],["Receptionist","It's on this card. Your room is 508."],["Elmo","(전화로) Hi, this is Mr. Cho in room 508. The Wi-Fi in my room isn't working."],["Receptionist","I'm sorry about that. We'll send someone up right away."],["Elmo","Thank you. How long will it take?"],["Receptionist","About ten minutes."]],
 song:["Top of the World — Carpenters","가사 3줄을 골라 What…? / Where…? / How…? 질문으로 바꿔 말하기"],
 mission:"\"Day 3 롤플레이\" — 체크인 → 아침·와이파이·체크아웃 질문 → 방 문제를 전화로 해결하기",
 output:"호텔에서 쓸 Wh-질문 5개와 예상 대답 쓰기"
},
{
 d:4,s:1,t:"아침 카페 주문",
 scene:"호텔 앞 작은 카페. 바리스타가 빠르게 주문을 받습니다. 이탈리아에서는 크루아상을 cornetto라고 부릅니다.",
 goal:"주문 → 메뉴 변경 → 추가 요청 → 계산까지 한 번에 하기.",
 rules:[
  ["Can I get/have ~? — 가장 흔한 주문 표현. 카페에서는 이것으로 충분히 공손합니다.","Can I get a cappuccino, please?"],
  ["Could I/you ~? — 한 단계 더 공손. 부탁할 때 씁니다.","Could I have the Wi-Fi password?"],
  ["I'd like ~ (= I would like) — 원하는 것을 정중하게. I want는 직설적으로 들립니다.","I'd like a croissant, please."],
  ["I'll have ~ — 메뉴를 보고 그 자리에서 정할 때.","I'll have the same."]
 ],
 wrong:[
  ["(점원에게) I want a coffee.","I'd like a coffee, please.","want는 직설적으로 들림"],
  ["Can I getting the bill?","Can I get the bill?","조동사 뒤에는 동사원형"],
  ["I would like to a croissant.","I'd like a croissant.","like 뒤에 명사가 오면 to 없음"],
  ["Could you give me a water?","Could I have a glass of water?","water는 셀 수 없음 → a glass of"],
  ["I'll to have a cappuccino.","I'll have a cappuccino.","will 뒤에 to 없음"]
 ],
 pats:[
  ["Can I get a cappuccino, please?","카푸치노 한 잔 주세요."],
  ["I'd like a croissant, please.","크루아상 하나 주세요."],
  ["Could I have the Wi-Fi password?","와이파이 비밀번호 좀 알려 주시겠어요?"],
  ["I'll have the same.","저도 같은 걸로 할게요."],
  ["For here, please. / To go, please.","여기서 먹을게요. / 가져갈게요."],
  ["Can I pay by card?","카드로 계산해도 되나요?"]
 ],
 A:{h:"빈칸 채우기 (Can · Could · Would · like · to · 'll)",q:["___ I get a latte, please?","I'd ___ a sandwich, please.","___ you tell me the Wi-Fi password?","I___ have the same.","___ you like anything else?","I'd like ___ order now.","___ I pay by card?","___ you like it hot or iced?","I___ take this one.","Could I ___ a receipt?"],a:["Can","like","Could","'ll","Would","to","Can","Would","'ll","have"]},
 B:{h:"틀린 곳 고치기",q:["(공손하게) I want a coffee.","Can I getting the bill?","I would like to a croissant.","Could you give me a water?","I'll to have a cappuccino."],a:["I'd like a coffee, please.","Can I get the bill?","I'd like a croissant.","Could I have a glass of water?","I'll have a cappuccino."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["카푸치노 한 잔 주세요.","크루아상 하나 주세요.","와이파이 비밀번호 좀 알려 주시겠어요?","저도 같은 걸로 할게요.","여기서 먹을게요.","카드로 계산해도 되나요?","우유는 빼 주시겠어요?","주문을 바꿔도 될까요?","영수증 주시겠어요?","다른 거 더 필요하세요?"],a:["Can I get a cappuccino, please?","I'd like a croissant, please.","Could you tell me the Wi-Fi password?","I'll have the same.","For here, please.","Can I pay by card?","Could I have it without milk?","Can I change my order?","Could I have a receipt?","Would you like anything else?"]},
 dlg:[["Barista","Buongiorno! What can I get you?"],["Elmo","Can I get a cappuccino, please?"],["Barista","Sure. Anything to eat?"],["Elmo","I'd like a croissant, please. Actually, could I change that to a cornetto with cream?"],["Barista","Of course. For here or to go?"],["Elmo","For here, please. Could I have the Wi-Fi password too?"],["Barista","It's on the receipt. That's four euros fifty."],["Elmo","Can I pay by card?"],["Barista","Yes, no problem."],["Elmo","Thanks. Oh, and could I have a glass of water?"],["Barista","Sure, here you go."]],
 song:["Tom's Diner — Suzanne Vega","카페 장면을 묘사하는 노래. 들으면서 이 장면에서 내가 할 주문 문장 3개를 만들어 말하기"],
 mission:"\"Day 4 롤플레이\" — 주문 → 메뉴 변경 → 추가 요청 → 계산까지 한 번에",
 output:"같은 부탁을 3단계로 말하기: Can you open the window? → Could you open the window? → Would you mind opening the window?"
},
{
 d:5,s:1,t:"가죽 매장 시장조사",
 scene:"밀라노 시내의 가죽 가방 매장. 한국 수입을 염두에 두고 제품과 브랜드를 살펴봅니다.",
 goal:"지금 하고 있는 일(현재진행)과 평소의 사실(현재)을 구분해 말하기.",
 rules:[
  ["현재진행 am/is/are + -ing: 지금 이 순간 진행 중인 일","I'm looking for a leather bag."],
  ["요즘 일시적으로 하고 있는 일에도 현재진행을 씁니다.","I'm working on a new project these days."],
  ["현재형: 습관·사실·늘 그런 일","This shop sells handmade bags. / We open at ten."],
  ["상태 동사(know, like, want, need, 소유의 have)는 보통 진행형으로 쓰지 않습니다.","I know this brand. (I'm knowing ✗)"]
 ],
 wrong:[
  ["(지금) I look for a bag.","I'm looking for a bag.","지금 하는 중 → 현재진행"],
  ["I'm knowing this brand.","I know this brand.","know는 상태 동사"],
  ["They are make bags in Florence.","They make bags in Florence.","be동사 + 동사원형 불가"],
  ["Are you have this in black?","Do you have this in black?","have는 일반동사"],
  ["I'm wanting a smaller one.","I want a smaller one.","want는 상태 동사"]
 ],
 pats:[
  ["I'm looking for a leather bag.","가죽 가방을 찾고 있어요."],
  ["I'm just looking, thanks.","그냥 둘러보는 중이에요."],
  ["Do you have this in black?","이거 검은색 있어요?"],
  ["Where do you make these?","이건 어디서 만들어요?"],
  ["What's your best-selling model?","가장 잘 팔리는 모델이 뭐예요?"],
  ["This brand is growing fast.","이 브랜드는 빠르게 성장하고 있어요."]
 ],
 A:{h:"괄호 안 동사를 알맞은 형태로 (현재 또는 현재진행)",q:["I (look) for a gift right now.","This shop (sell) only Italian brands.","Look! The staff (wrap) my bag.","We usually (visit) Milan every year.","I (need) a bigger size.","Our business (grow) fast this year.","They (make) all their bags by hand.","Sorry, I (talk) to the manager now.","She (know) a lot about leather.","Prices (go) up these days."],a:["'m looking","sells","is wrapping","visit","need","is growing","make","'m talking","knows","are going"]},
 B:{h:"틀린 곳 고치기",q:["I look for a wallet now.","I'm knowing this brand.","They are make bags in Florence.","Are you have this in brown?","I'm wanting a smaller one."],a:["I'm looking for a wallet.","I know this brand.","They make bags in Florence.","Do you have this in brown?","I want a smaller one."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["가죽 가방을 찾고 있어요.","그냥 둘러보는 중이에요.","이거 검은색 있어요?","이건 어디서 만들어요?","가장 잘 팔리는 모델이 뭐예요?","이건 무슨 가죽이에요?","요즘 이 브랜드가 빠르게 성장하고 있어요.","저는 요즘 한국에서 수입 사업을 준비하고 있어요.","이 가게는 10시에 문을 열어요.","사진 좀 찍어도 될까요?"],a:["I'm looking for a leather bag.","I'm just looking, thanks.","Do you have this in black?","Where do you make these?","What's your best-selling model?","What kind of leather is this?","This brand is growing fast these days.","I'm preparing to start an import business in Korea these days.","This shop opens at ten.","Can I take some pictures?"]},
 dlg:[["Staff","Hi, can I help you?"],["Elmo","Yes, I'm looking for a leather bag. Something for business."],["Staff","These are very popular. We make them in our workshop near Florence."],["Elmo","Nice. Do you have this one in black?"],["Staff","Yes, we do. Let me get it."],["Elmo","What's your best-selling model?"],["Staff","This one. Young professionals are buying it a lot these days."],["Elmo","I see. Actually, I'm doing some market research. I'm preparing to sell Italian bags in Korea."],["Staff","Oh, interesting! Here's our card. You can email our sales team."],["Elmo","Thank you. Can I take some pictures?"],["Staff","Sure, go ahead."]],
 song:["Tom's Diner — Suzanne Vega","노래가 장면을 묘사할 때 현재형과 진행형 중 무엇을 쓰는지 들으며 표시하기"],
 mission:"\"Day 5 롤플레이\" — 점원에게 소재·생산지·가격·인기 제품을 묻고, 내가 지금 하는 일을 설명하기",
 output:"\"요즘 나는 ~하는 중이다\" 3문장 + \"나는 평소 ~한다\" 3문장"
},
{
 d:6,s:1,t:"첫 주말 회고",
 scene:"밀라노에서 보낸 첫 주말. 일요일 저녁, Marco가 전화로 안부를 묻습니다.",
 goal:"지난 일을 과거형으로 순서대로 이야기하기.",
 rules:[
  ["규칙 동사: 동사 + -ed","visit → visited / walk → walked / stay → stayed"],
  ["불규칙 동사는 통째로 외웁니다 (아래 20개).","go-went · see-saw · take-took · have-had · make-made · buy-bought · meet-met · eat-ate · get-got · leave-left · come-came · say-said · tell-told · think-thought · find-found · give-gave · know-knew · send-sent · spend-spent · write-wrote"],
  ["부정: didn't + 동사원형 / 의문: Did + 주어 + 동사원형","I didn't sleep well. / Did you have a good weekend?"],
  ["be동사 과거: was (I, he, she, it) / were (you, we, they)","It was amazing. / The streets were crowded."]
 ],
 wrong:[
  ["I go to the Duomo yesterday.","I went to the Duomo yesterday.","yesterday → 과거형"],
  ["I didn't went shopping.","I didn't go shopping.","didn't 뒤에는 동사원형"],
  ["Did you saw Marco?","Did you see Marco?","did 뒤에는 동사원형"],
  ["We was tired.","We were tired.","we는 were"],
  ["It is amazing last night.","It was amazing last night.","last night → 과거형"]
 ],
 pats:[
  ["I arrived on Monday.","월요일에 도착했어요."],
  ["I went to the Duomo.","두오모 성당에 갔어요."],
  ["I didn't sleep well.","잠을 잘 못 잤어요."],
  ["Did you have a good weekend?","주말 잘 보냈어요?"],
  ["It was amazing.","정말 멋졌어요."],
  ["What did you do on the weekend?","주말에 뭐 했어요?"]
 ],
 A:{h:"괄호 안 동사를 과거형으로",q:["I (arrive) in Milan on Monday.","We (go) to a museum.","I (buy) a new wallet.","She (not / come) to dinner.","(you / sleep) well last night?","The restaurant (be) full.","I (meet) Marco's colleague.","We (eat) pizza near the canals.","They (be) very kind.","I (send) the photos to my team."],a:["arrived","went","bought","didn't come","Did you sleep","was","met","ate","were","sent"]},
 B:{h:"틀린 곳 고치기",q:["I go to the Duomo yesterday.","I didn't went shopping.","Did you saw the show?","We was very tired.","It is amazing last night."],a:["I went to the Duomo yesterday.","I didn't go shopping.","Did you see the show?","We were very tired.","It was amazing last night."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["월요일에 도착했어요.","두오모 성당에 갔어요.","어젯밤에 잠을 잘 못 잤어요.","주말 잘 보냈어요?","정말 멋졌어요.","운하 근처에서 저녁을 먹었어요.","사진을 많이 찍었어요.","거리가 정말 붐볐어요.","팀에 이메일을 보냈어요.","주말에 뭐 했어요?"],a:["I arrived on Monday.","I went to the Duomo.","I didn't sleep well last night.","Did you have a good weekend?","It was amazing.","I had dinner near the canals.","I took a lot of pictures.","The streets were really crowded.","I sent an email to my team.","What did you do on the weekend?"]},
 dlg:[["Marco","Hey Elmo! How was your first weekend in Milan?"],["Elmo","It was great. I walked a lot."],["Marco","Where did you go?"],["Elmo","On Saturday, I went to the Duomo and took a lot of pictures."],["Marco","Did you go up to the rooftop?"],["Elmo","Yes, I did. The view was amazing."],["Marco","What did you do on Sunday?"],["Elmo","I had dinner near the Navigli canals. It was really crowded."],["Marco","Yes, weekends are always busy there. Did you sleep well?"],["Elmo","Not really. I didn't sleep well on the first night. Jet lag."],["Marco","That's normal. Let's have dinner this week."],["Elmo","Sounds good."]],
 song:["Yesterday — The Beatles","가사에서 과거형 동사를 찾아 원형과 짝지어 적고, 그 줄을 따라 부르기"],
 mission:"\"Day 6 롤플레이\" — Marco에게 전화로 첫 주 이야기 (간 곳 · 한 일 · 느낌)",
 output:"어제 하루를 영어 일기 5문장으로 쓰기"
},
{
 d:7,s:1,t:"다음 주 일정 세우기",
 scene:"Marco와 커피를 마시며 다음 주 일정을 이야기합니다. Marco가 갑자기 디자인 행사에 초대합니다.",
 goal:"정해 둔 계획(be going to)과 즉석 결정·약속(will)을 구분해 말하기.",
 rules:[
  ["be going to + 동사원형: 이미 정해 둔 계획","I'm going to visit a showroom on Tuesday."],
  ["will + 동사원형: 말하는 순간의 결정, 약속, 제안","I'll call you later. / I'll take this one."],
  ["눈앞의 근거가 있는 예측은 be going to","Look at those clouds. It's going to rain."],
  ["약속이 확정된 일정은 현재진행으로도 말합니다.","I'm meeting Marco on Thursday."]
 ],
 wrong:[
  ["I will going to visit the factory.","I'm going to visit the factory.","will과 going to를 같이 쓰지 않음"],
  ["I going to call you.","I'm going to call you.","be동사 빠짐"],
  ["(전화가 울릴 때) I'm going to get it.","I'll get it.","즉석 결정은 will"],
  ["I'll to send it tomorrow.","I'll send it tomorrow.","will 뒤에 to 없음"],
  ["She will meets us at six.","She will meet us at six.","will 뒤에는 동사원형"]
 ],
 pats:[
  ["I'm going to visit a showroom tomorrow.","내일 쇼룸을 방문할 거예요."],
  ["I'll call you later.","나중에 전화할게요."],
  ["I'll take this one.","이걸로 할게요."],
  ["What are you going to do this weekend?","이번 주말에 뭐 할 거예요?"],
  ["It's going to rain.","비가 올 것 같아요."],
  ["I'm meeting Marco on Thursday.","목요일에 마르코를 만나요."]
 ],
 A:{h:"be going to 또는 will 넣기",q:["I booked a train ticket yesterday. I ___ visit Florence on Saturday.","A: The phone is ringing. B: I ___ get it.","We ___ have a meeting at three. It's on the calendar.","A: I don't have a pen. B: I ___ lend you mine.","Look at the sky. It ___ rain.","I promise I ___ send the files tonight.","She ___ open a new shop next year. She's saving money for it.","A: Which one do you want? B: I ___ take the black one.","What ___ you ___ do this weekend?","Don't worry. I ___ help you."],a:["'m going to","'ll","'re going to","'ll","'s going to","'ll","'s going to","'ll","are / going to","'ll"]},
 B:{h:"틀린 곳 고치기",q:["I will going to visit the factory.","I going to call you.","I'll to send it tomorrow.","Are you go to the fair next week?","She will meets us at six."],a:["I'm going to visit the factory.","I'm going to call you.","I'll send it tomorrow.","Are you going to go to the fair next week?","She will meet us at six."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["내일 쇼룸을 방문할 거예요.","나중에 전화할게요.","이걸로 할게요.","이번 주말에 뭐 할 거예요?","비가 올 것 같아요.","목요일에 마르코를 만나요.","다음 달에 서울로 돌아갈 거예요.","제가 도와 드릴게요.","월요일 아침에 공장을 방문할 거예요.","오늘 밤에 파일 보내 드릴게요."],a:["I'm going to visit a showroom tomorrow.","I'll call you later.","I'll take this one.","What are you going to do this weekend?","It's going to rain.","I'm meeting Marco on Thursday.","I'm going to go back to Seoul next month.","I'll help you.","I'm going to visit a factory on Monday morning.","I'll send you the files tonight."]},
 dlg:[["Marco","So, what are you going to do next week?"],["Elmo","I'm going to visit two showrooms on Monday."],["Marco","Nice. And Tuesday?"],["Elmo","I'm meeting a supplier in the afternoon. Then I'm going to visit a factory on Wednesday."],["Marco","Are you going to go to Florence too?"],["Elmo","Maybe. I'm not sure yet."],["Marco","You should. It's only about two hours by train."],["Elmo","OK, I'll think about it."],["Marco","By the way, there's a design event on Friday. Do you want to come?"],["Elmo","Sure, I'll come. What time?"],["Marco","Seven o'clock. I'll send you the address."],["Elmo","Great. I'll see you there."]],
 song:["Let It Be — The Beatles","will로 미래를 말하는 줄을 찾아 멈추고 3번 따라 말하기"],
 mission:"\"Day 7 롤플레이\" — 다음 주 월~금 일정을 설명하고, Marco의 즉석 초대에 will로 답하기",
 output:"이번 달 실제 계획 5개를 be going to로 말하기"
},
{
 d:8,s:1,t:"길 찾기",
 scene:"쇼룸에 가는 길에 길을 잃었습니다. 지나가는 사람에게 지하철역을 묻습니다.",
 goal:"장소를 묻고, 길 안내를 알아듣고, 반대로 길을 안내하기.",
 rules:[
  ["There is + 단수 / There are + 복수: ~이 있다","There's a pharmacy on the corner. / There are two exits."],
  ["의문문: Is there a ~? / Are there any ~?","Is there a metro station near here?"],
  ["장소 전치사: next to(옆) · across from(맞은편) · between A and B(사이) · behind(뒤) · in front of(앞) · on the corner(모퉁이)","It's across from the bank."],
  ["길 안내는 동사원형으로 시작하는 명령문","Go straight. Turn left at the second light. Take metro line 3."]
 ],
 wrong:[
  ["There is two stations.","There are two stations.","복수는 There are"],
  ["Is there any shops near here?","Are there any shops near here?","복수 의문은 Are there"],
  ["It's across the bank.","It's across from the bank.","맞은편은 across from"],
  ["Turning right at the light.","Turn right at the light.","길 안내는 동사원형"],
  ["How can I go to the Duomo?","How do I get to the Duomo?","가는 방법을 물을 때는 get to가 자연스러움"]
 ],
 pats:[
  ["Is there a pharmacy near here?","이 근처에 약국 있어요?"],
  ["How do I get to the station?","역에 어떻게 가요?"],
  ["Go straight and turn left at the corner.","쭉 가다가 모퉁이에서 왼쪽으로 도세요."],
  ["It's across from the bank.","은행 맞은편에 있어요."],
  ["Is it within walking distance?","걸어갈 수 있는 거리예요?"],
  ["Could you show me on the map?","지도에서 보여 주시겠어요?"]
 ],
 A:{h:"There is · There are · Is there · Are there 넣기",q:["___ a supermarket near here?","___ three hotels on this street.","___ any good restaurants around here?","___ a bus stop in front of the museum.","___ a lot of people in the square.","___ an ATM in the station?","___ two exits on this side.","___ a problem with my ticket.","___ any taxis outside?","___ a pharmacy next to the bank."],a:["Is there","There are","Are there","There is","There are","Is there","There are","There is","Are there","There is"]},
 B:{h:"틀린 곳 고치기",q:["There is two exits.","Is there any shops near here?","The café is across the bank.","Turning right at the light.","How can I go to the Duomo?"],a:["There are two exits.","Are there any shops near here?","The café is across from the bank.","Turn right at the light.","How do I get to the Duomo?"]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["이 근처에 약국 있어요?","역에 어떻게 가요?","쭉 가다가 모퉁이에서 왼쪽으로 도세요.","은행 맞은편에 있어요.","걸어갈 수 있는 거리예요?","두 번째 신호등에서 오른쪽으로 도세요.","지하철 3호선을 타세요.","박물관과 호텔 사이에 있어요.","길을 잃었어요.","지도에서 보여 주시겠어요?"],a:["Is there a pharmacy near here?","How do I get to the station?","Go straight and turn left at the corner.","It's across from the bank.","Is it within walking distance?","Turn right at the second traffic light.","Take metro line 3.","It's between the museum and the hotel.","I'm lost.","Could you show me on the map?"]},
 dlg:[["Elmo","Excuse me. Is there a metro station near here?"],["Local","Yes, there is. It's about five minutes from here."],["Elmo","How do I get there?"],["Local","Go straight down this street and turn left at the second traffic light."],["Elmo","At the second light, turn left. OK."],["Local","Then you'll see a big bank. The station is across from the bank."],["Elmo","Is it within walking distance?"],["Local","Yes, it's really close."],["Elmo","Great. And are there any good cafés around there?"],["Local","There's a nice one next to the station entrance."],["Elmo","Thank you so much."],["Local","You're welcome."]],
 song:["What a Wonderful World — Louis Armstrong","\"I see + 명사\"로 이어지는 줄을 따라 하며, 지금 내 주변에 보이는 것 5개를 There is/are로 말하기"],
 mission:"\"Day 8 롤플레이\" — Claude에게 길을 묻고, 반대로 Claude에게 길을 안내하기",
 output:"가까운 지하철역에서 우리 회사까지 가는 길을 영어로 안내하기"
},
{
 d:9,s:1,t:"Marco와 저녁 식사",
 scene:"Marco가 단골 식당에 초대했습니다. 메뉴를 고르며 서로의 생활 습관을 이야기합니다.",
 goal:"얼마나 자주 하는지 말하고, 함께 하자고 제안하기.",
 rules:[
  ["빈도부사: always(항상) > usually(보통) > often(자주) > sometimes(가끔) > rarely(거의 안) > never(절대 안)","I usually eat dinner late."],
  ["위치: 일반동사 앞, be동사 뒤","I often work on Saturdays. / I'm always busy on Mondays."],
  ["Let's + 동사원형 = 같이 ~하자","Let's get a table outside."],
  ["How about + 명사 / -ing? = ~는 어때?","How about the risotto? / How about sitting inside?"]
 ],
 wrong:[
  ["I eat usually late.","I usually eat late.","빈도부사는 일반동사 앞"],
  ["I always am busy.","I'm always busy.","be동사 뒤"],
  ["Let's to go.","Let's go.","Let's 뒤에는 동사원형"],
  ["How about try this?","How about trying this?","How about 뒤에는 명사나 -ing"],
  ["I don't never drink.","I never drink.","never 자체가 부정"]
 ],
 pats:[
  ["Let's get a table outside.","밖에 자리 잡읍시다."],
  ["What do you recommend?","뭐 추천해 주시겠어요?"],
  ["How about the risotto?","리소토는 어때요?"],
  ["I usually eat dinner late.","저는 보통 저녁을 늦게 먹어요."],
  ["I never drink on weekdays.","평일에는 술을 절대 안 마셔요."],
  ["How often do you eat out?","외식은 얼마나 자주 해요?"]
 ],
 A:{h:"1~6: 괄호 안 단어를 알맞은 자리에 넣어 다시 쓰기 / 7~10: 빈칸 채우기",q:["I eat breakfast. (always)","She is late. (never)","We go to the gym. (sometimes)","Marco works on Saturdays. (often)","I am tired after long flights. (usually)","They drink wine at lunch. (rarely)","___ order a bottle of water. (같이 ~하자)","___ the seafood pasta? (~는 어때?)","___ often do you eat out?","___ sit outside. It's a nice evening."],a:["I always eat breakfast.","She is never late.","We sometimes go to the gym.","Marco often works on Saturdays.","I'm usually tired after long flights.","They rarely drink wine at lunch.","Let's","How about","How","Let's"]},
 B:{h:"틀린 곳 고치기",q:["I eat usually late.","I always am busy on Mondays.","Let's to share a pizza.","How about try the risotto?","I don't never drink coffee at night."],a:["I usually eat late.","I'm always busy on Mondays.","Let's share a pizza.","How about trying the risotto?","I never drink coffee at night."]},
 C:{h:"한국어를 보고 말한 뒤 쓰기",q:["밖에 자리 잡읍시다.","뭐 추천해 주시겠어요?","리소토는 어때요?","저는 보통 저녁을 늦게 먹어요.","평일에는 술을 절대 안 마셔요.","외식은 얼마나 자주 해요?","저는 가끔 주말에 요리해요.","그는 항상 일찍 와요.","나눠 먹읍시다.","계산서 주시겠어요?"],a:["Let's get a table outside.","What do you recommend?","How about the risotto?","I usually eat dinner late.","I never drink on weekdays.","How often do you eat out?","I sometimes cook on weekends.","He always comes early.","Let's share.","Could we have the bill, please?"]},
 dlg:[["Marco","This is my favorite place. Let's get a table outside."],["Elmo","Good idea. What do you recommend?"],["Marco","The risotto is famous here. I always order it."],["Elmo","How about the cotoletta?"],["Marco","That's good too. I sometimes get it for lunch."],["Waiter","Are you ready to order?"],["Elmo","Yes. I'll have the risotto, please."],["Marco","Same for me. And let's share a salad."],["Marco","So, Elmo, how often do you eat out in Seoul?"],["Elmo","Very often. I usually have dinner with clients. But I never drink on weekdays."],["Marco","Really? I usually have a glass of wine with dinner."],["Elmo","Well, it's Friday. Let's have one."]],
 song:["Every Breath You Take — The Police","\"every + 명사\"가 반복되는 부분을 들으며, every day / every week로 내 습관 3문장 만들기"],
 mission:"\"Day 9 롤플레이\" — 메뉴 추천 받기 → 주문 → 서로의 습관 묻고 답하기",
 output:"내 하루 일과를 빈도부사 5개를 넣어 설명하기"
},
{
 d:10,s:1,t:"Stage 1 졸업 테스트",test:true,
 scene:"밀라노 2주차. Marco가 소개해 준 디자인 스튜디오 대표를 처음 만나, 자기소개와 근황을 이야기해야 합니다.",
 goal:"Day 1~9에서 배운 현재·과거·미래와 질문 표현을 섞어 끊기지 않고 말하기.",
 steps:["1분 자기소개 (Day 1)","밀라노 첫 주 이야기 1분 (과거) + 다음 주 계획 30초 (미래)","롤플레이 3개: 입국심사, 호텔 방 문제 해결, 식당 주문 — Claude가 상대역"],
 prompts:["Tell me a little about yourself.","What does your company do?","Is this your first time in Italy?","How was your first week in Milan?","What did you do last weekend?","What are you going to do next week?","What do you usually do after work?","How do you get to your hotel from here?"],
 rubric:[["유창성","3초 이상 멈춤이 거의 없다","몇 번 멈추지만 다시 이어 간다","자주 멈추고 한국어로 생각한다"],["정확성","be동사·do·시제 실수가 거의 없다","실수가 있지만 뜻은 통한다","시제가 자주 섞인다"],["내용","모든 대답에 정보를 하나 이상 덧붙인다","절반 정도 덧붙인다","Yes/No로만 끝난다"],["반응","못 알아들었을 때 다시 물어본다","가끔 다시 묻는다","모르면 침묵한다"]],
 pass:"3초 이상 멈추는 곳이 테스트당 3번 이하, be동사·do 혼동과 시제 실수 합계 3개 이하. 미통과하면 가장 많이 막힌 Day를 하루 더 한 뒤 다시 봅니다.",
 review:["I run a small interior design company.","Are you here on business? — Yes, I am.","How long are you staying?","Could I have the Wi-Fi password?","I'm looking for a leather bag.","I went to the Duomo. It was amazing.","I'm going to visit a showroom tomorrow.","How do I get to the station?","I usually eat dinner late."],
 cmd:"Day 10 테스트"
}
);
