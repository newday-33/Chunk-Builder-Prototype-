// chunk의 한국어 뜻 (말하기 연습 화면에서 문장의 한국어 뜻을 만들 때 씀)
// 단원 편집기에서 "영어 = 한국어"로 적은 뜻이 있으면 그것이 먼저 쓰이고, 없으면 이 목록을 씀.
// "그리고"로 시작하는 뜻은 문장 뒤에 이어 붙고, 나머지는 문장 앞에 붙음.
export const CHUNK_KO = {
  // 누구와
  "with my family": "가족과 함께", "with my friends": "친구들과 함께", "with my friend": "친구와 함께",
  "with my brother": "형(남동생)과 함께", "with my sister": "언니(여동생)와 함께", "with my little brother": "남동생과 함께",
  "with my grandma": "할머니와 함께", "with my grandparents": "조부모님과 함께", "with my mom": "엄마와 함께", "with mom": "엄마와 함께",
  "with my dad": "아빠와 함께", "with my parents": "부모님과 함께", "with my classmates": "반 친구들과 함께",
  "with my cousin": "사촌과 함께", "with my cousins": "사촌들과 함께", "with my best friend": "가장 친한 친구와 함께",
  "with my teacher": "선생님과 함께", "with my team": "우리 팀과 함께", "with my dog": "강아지와 함께",
  "with my teddy bear": "곰 인형과 함께", "with my alarm": "알람 소리에", "by myself": "혼자서",
  "with our family": "우리 가족과 함께", "with our friends": "우리 친구들과 함께", "with our classmates": "우리 반 친구들과 함께",
  "with our cousins": "사촌들과 함께", "with our teacher": "선생님과 함께",
  "with your friends": "친구들과 함께", "with your family": "가족과 함께", "with your classmates": "반 친구들과 함께",
  "with your mom": "엄마와 함께", "with your dad": "아빠와 함께", "with you": "너와 함께",
  "with other teachers": "다른 선생님들과 함께", "with famous cooks": "유명한 요리사들과 함께", "with volunteers": "자원봉사자들과 함께",
  "with great players": "훌륭한 선수들과 함께", "with scientists": "과학자들과 함께",
  // 어떻게
  "by bus": "버스를 타고", "by car": "차를 타고", "by subway": "지하철을 타고", "on foot": "걸어서",
  "gently": "살살", "with one finger": "손가락 하나로",
  "with milk": "우유와 함께", "with juice": "주스와 함께",
  // 어디서
  "at the park": "공원에서", "in the park": "공원에서", "at the big park": "큰 공원에서", "at school": "학교에서", "at a school": "학교에서",
  "at a restaurant": "식당에서", "at home": "집에서", "at the mall": "쇼핑몰에서", "in busan": "부산에서",
  "in the countryside": "시골에서", "in my room": "내 방에서", "in the cafeteria": "급식실에서", "at the library": "도서관에서",
  "in the library": "도서관에서", "at the school library": "학교 도서관에서", "at my grandma's house": "할머니 댁에서",
  "online": "온라인으로", "in pyeongchang": "평창에서", "near my house": "우리 집 근처에서", "to jeju island": "제주도로",
  "to the beach": "바닷가로", "at the community center": "주민 센터에서", "in class": "수업 시간에", "in the gym": "체육관에서",
  "in the science club": "과학 동아리에서", "in my hometown": "우리 고향에서", "in a big hotel": "큰 호텔에서",
  "at a big company": "큰 회사에서", "in korea": "한국에서", "at an animal hospital": "동물 병원에서", "in my town": "우리 동네에서",
  "in a big stadium": "큰 경기장에서", "in europe": "유럽에서", "in a robot lab": "로봇 연구소에서",
  "in the mountains": "산에서", "on the mountain": "산에서", "by the river": "강가에서", "at the beach": "바닷가에서",
  "in the pool": "수영장에서", "at the ski resort": "스키장에서", "at the market": "시장에서", "here": "여기서",
  "in the museum": "박물관에서", "in the classroom": "교실에서", "in the kitchen": "부엌에서",
  "at the bookstore": "서점에서", "at the bookstore near the school": "학교 근처 서점에서", "at the bakery": "빵집에서",
  "at the bakery near your house": "너희 집 근처 빵집에서", "at the supermarket": "마트에서", "at the big supermarket": "큰 마트에서",
  "at the hospital": "병원에서", "at the hospital near your house": "너희 집 근처 병원에서",
  // 위치 (어디에)
  "on it": "그 위에", "on the cap": "뚜껑에", "on the bed": "침대 위에", "on the desk": "책상 위에", "in the box": "상자 안에",
  "under the bed": "침대 밑에", "on the shelf": "선반 위에",
  // 언제
  "last weekend": "지난 주말에", "on saturday": "토요일에", "after school": "방과 후에", "yesterday": "어제", "last night": "어젯밤에",
  "for lunch": "점심으로", "on sunday": "일요일에", "on sundays": "일요일마다", "on chuseok": "추석에", "every day": "매일",
  "on school days": "학교 가는 날에", "on weekdays": "평일에", "after dinner": "저녁 먹고 나서", "every night": "매일 밤",
  "on school nights": "학교 가기 전날 밤에", "this winter": "이번 겨울에", "during the vacation": "방학 동안", "this weekend": "이번 주말에",
  "next saturday": "다음 주 토요일에", "all day": "하루 종일", "during the holidays": "휴일 동안", "in january": "1월에",
  "next month": "다음 달에", "every saturday": "토요일마다", "on weekends": "주말마다", "in my free time": "쉬는 시간에",
  "every morning": "매일 아침", "before bed": "자기 전에", "tomorrow morning": "내일 아침에", "this sunday": "이번 일요일에",
  "this summer": "이번 여름에", "this afternoon": "오늘 오후에", "this evening": "오늘 저녁에", "now": "지금",
  "after lunch": "점심 먹고 나서", "during break": "쉬는 시간에", "these days": "요즘", "for breakfast": "아침으로", "for a snack": "간식으로",
  // 얼마나
  "for a minute": "잠깐", "for a while": "한동안", "for a second": "잠깐만", "just once": "딱 한 번만", "for today": "오늘 하루",
  // 누구를 위해 / 무엇을 위해 / 왜
  "for young children": "어린아이들을 위해", "for kids in other countries": "다른 나라 아이들을 위해", "for my family": "우리 가족을 위해",
  "for hungry people": "배고픈 사람들을 위해", "for everyone": "모두를 위해", "for the earth": "지구를 위해",
  "for a better world": "더 좋은 세상을 위해", "for the future": "미래를 위해", "for korea": "우리나라를 위해", "for my fans": "팬들을 위해",
  "for old people": "어르신들을 위해", "to write my name": "내 이름을 쓰려고", "to do my homework": "숙제를 하려고",
  // 무엇을
  "of this": "이것의", "of you": "너의",
  // 단어 앞 꾸밈말 (크기·색·수)
  "big": "큰", "small": "작은", "little": "작은", "long": "긴", "short": "짧은", "new": "새", "old": "오래된",
  "red": "빨간", "blue": "파란", "pink": "분홍색", "yellow": "노란", "brown": "갈색", "black": "검은",
  "two": "두 개의", "three": "세 개의", "many": "많은", "some": "몇몇",
  // 아플 때 (6학년 2단원)
  "because i have a cold": "감기에 걸려서", "because i have a headache": "머리가 아파서", "because i have a fever": "열이 나서",
  "because i have a runny nose": "콧물이 나서", "because i have a toothache": "이가 아파서", "because i have a stomachache": "배가 아파서",
  "because i have a sore throat": "목이 아파서", "and i feel tired": "그리고 피곤해요", "and i feel sick": "그리고 몸이 안 좋아요",
  "and i can't sleep": "그리고 잠을 잘 수 없어요", "and get some rest": "그리고 푹 쉬어", "and go to bed early": "그리고 일찍 자",
  "and take some medicine": "그리고 약을 먹어", "and brush your teeth": "그리고 이를 닦아", "and drink warm water": "그리고 따뜻한 물을 마셔",
  "and wash your hands": "그리고 손을 씻어", "tonight": "오늘 밤에", "today": "오늘", "right now": "지금 당장", "after meals": "밥 먹은 후에",
  "for a few days": "며칠 동안", "outside": "밖에서",
  // 학교 행사·기념일 (5학년 10단원)
  "on science day": "과학의 날에", "in the science room": "과학실에서", "with your team": "팀과 함께", "with your teacher": "선생님과 함께",
  "and win a prize": "그리고 상도 받을 수 있어요", "and take pictures": "그리고 사진도 찍을 수 있어요",
  "on school market day": "학교 장터 날에", "in the schoolyard": "운동장에서", "and save money": "그리고 돈도 아낄 수 있어요",
  "and make new friends": "그리고 새 친구도 사귈 수 있어요", "on sports day": "운동회 날에", "on the playground": "운동장에서",
  "and win a medal": "그리고 메달도 딸 수 있어요", "and have fun": "그리고 즐거운 시간을 보낼 수 있어요",
  "on the field trip": "현장 체험 학습에서", "at the zoo": "동물원에서", "at the pizza party": "피자 파티에서",
  "in our classroom": "우리 교실에서", "and sing songs": "그리고 노래도 부를 수 있어요", "at the birthday party": "생일 파티에서",
  "at your friend's house": "친구 집에서", "at the school festival": "학교 축제에서", "in the school gym": "학교 체육관에서",
  // 옷차림 (6학년 4단원)
  "and a scarf": "그리고 목도리", "and a necklace": "그리고 목걸이", "and a belt": "그리고 벨트", "and a watch": "그리고 시계",
  "and a cap": "그리고 모자", "and a jacket": "그리고 재킷", "and gloves": "그리고 장갑",
  "and she is wearing boots, too": "그리고 부츠도 신고 있어요", "and she is wearing glasses, too": "그리고 안경도 쓰고 있어요",
  "and she is wearing earrings, too": "그리고 귀걸이도 하고 있어요", "and he is wearing a hat, too": "그리고 모자도 쓰고 있어요",
  "and he is wearing a scarf, too": "그리고 목도리도 하고 있어요", "and he is wearing a backpack, too": "그리고 가방도 메고 있어요",
  // 계획 (6학년 5단원)
  "this saturday": "이번 토요일에", "tomorrow": "내일", "and have lunch": "그리고 점심도 먹을 거예요", "and go shopping": "그리고 쇼핑도 할 거예요",
  "for my mom": "엄마를 위해", "for my friend": "친구를 위해", "in art class": "미술 시간에", "on tv": "TV로",
  // 작품 이름·지난 때 (6학년 7단원)
  "the lion king": "라이온 킹", "frozen": "겨울왕국", "aladdin": "알라딘", "matilda": "마틸다", "harry potter": "해리 포터",
  "charlotte's web": "샬롯의 거미줄", "the little prince": "어린 왕자", "toy story": "토이 스토리", "inside out": "인사이드 아웃",
  "last week": "지난주에", "last month": "지난달에", "last saturday": "지난 토요일에", "last sunday": "지난 일요일에",
  // 얼마나 자주 (6학년 8단원)
  "once a week": "일주일에 한 번", "twice a week": "일주일에 두 번", "three times a week": "일주일에 세 번", "five times a week": "일주일에 다섯 번",
  "once a day": "하루에 한 번", "twice a day": "하루에 두 번", "three times a day": "하루에 세 번", "five times a day": "하루에 다섯 번",
  "twice a month": "한 달에 두 번", "at the gym": "체육관에서", "for dinner": "저녁으로", "in the bathroom": "화장실에서",
  "before meals": "밥 먹기 전에", "in the morning": "아침에", "on fridays": "금요일마다",
  // 방문 계획 (6학년 9단원)
  "this fall": "이번 가을에", "next sunday": "다음 주 일요일에",
  // 위인의 업적 (6학년 10단원)
  "a long time ago": "오래전에", "hundreds of years ago": "수백 년 전에", "during the war": "전쟁 중에", "for many years": "오랫동안",
  "and why": "그리고 왜", "and how": "그리고 어떻게",
  // 감정의 원인 (6학년 11단원)
  "from my parents": "부모님께", "from my grandma": "할머니께", "on my birthday": "내 생일에", "and i feel bad": "그리고 기분이 안 좋아요",
  "and i'm sad": "그리고 슬퍼요", "on the bus": "버스에서", "this morning": "오늘 아침에", "and i was late": "그리고 늦었어요",
  // 환경 보호 (6학년 12단원)
  "to save energy": "에너지를 아끼려고", "after class": "수업 끝나고", "at night": "밤에", "to make toys": "장난감을 만들려고",
  "to make art": "작품을 만들려고", "to keep the earth clean": "지구를 깨끗하게 지키려고", "to protect animals": "동물을 보호하려고",
  // 3학년 2단원 (단계형)
  "it's": "그것은 ~이에요", "this is": "이것은 ~이에요", "that is": "저것은 ~이에요", "a": "하나의", "my": "나의",
  // 3학년 3·4단원
  ", please": "부탁해요", "on the chair": "의자에", "in line": "줄을 서서", "with me": "나와 함께",
  "i have": "나는 ~이 있어요", "we have": "우리는 ~이 있어요", "four": "네 개의", "five": "다섯 개의", "six": "여섯 개의",
  "seven": "일곱 개의", "eight": "여덟 개의", "nine": "아홉 개의", "ten": "열 개의",
  // 3학년 5단원 (음식 앞 꾸밈말)
  "cheese": "치즈", "potato": "감자", "bulgogi": "불고기", "strawberry": "딸기", "chocolate": "초콜릿", "fruit": "과일",
  "chicken": "치킨", "fried": "튀긴", "grilled": "구운", "spicy": "매운", "beef": "소고기",
  // 3학년 6단원 (색깔)
  "it is": "그것은", "the ball is": "그 공은", "my bag is": "내 가방은", "the car is": "그 자동차는", "my pencil is": "내 연필은",
  "and red": "그리고 빨간색", "and orange": "그리고 주황색", "and yellow": "그리고 노란색", "and green": "그리고 초록색", "and blue": "그리고 파란색", "and white": "그리고 하얀색", "and black": "그리고 검은색",
  // 3학년 4·7단원
  "these are": "이것들은 ~이에요", "those are": "저것들은 ~이에요", "they are": "그것들은 ~이에요", "it's not": "그것은 ~이 아니에요",
  "i don't have": "나는 ~이 없어요",
  // and로 늘리기 (그리고 … → 문장 뒤에)
  "and read books": "그리고 책을 읽을 거예요", "and watch movies": "그리고 영화를 볼 거예요",
  "and have a party": "그리고 파티도 할 수 있어요", "and play games": "그리고 게임도 할 수 있어요",
  "and eggs": "달걀도 넣어서", "and butter": "버터도 넣어서",
  "and stars": "그리고 별 무늬도 있어요", "and my name on it": "그리고 내 이름도 쓰여 있어요",
  "and buy pens": "그리고 펜도 살 수 있어요", "and look around": "그리고 둘러볼 수도 있어요",
  "and do your homework": "그리고 숙제도 할 수 있어요", "and have a picnic": "그리고 소풍도 할 수 있어요",
  "and drink milk": "그리고 우유도 마실 수 있어요", "and drink juice": "그리고 주스도 마실 수 있어요",
  "and buy ice cream": "그리고 아이스크림도 살 수 있어요", "and buy some juice": "그리고 주스도 살 수 있어요",
  "and feel better": "그리고 몸이 나아질 수 있어요", "and get some medicine": "그리고 약도 받을 수 있어요"
};
