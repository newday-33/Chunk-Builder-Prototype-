# 초청클 · Firebase 버전 설치 안내

학생이 구글 계정으로 로그인해 문장을 만들면, 학습 기록이 Firebase에 쌓이고 교사가 학급별로 확인할 수 있는 버전입니다.

- `docs/index.html` : 학생용 앱
- `docs/teacher.html` : 교사용 화면 (학급 만들기, 학생별 기록, CSV 내려받기)
- `docs/firebase-config.js` : 내 Firebase 프로젝트 정보를 넣는 파일
- `firestore.rules` : 누가 무엇을 읽고 쓸 수 있는지 정한 보안 규칙
- `firebase.json` : 배포 설정

## 1. Firebase 프로젝트 만들기

1. https://console.firebase.google.com 에서 **프로젝트 추가**를 누릅니다. Google 애널리틱스는 꺼도 됩니다.
2. 프로젝트 화면에서 **웹 앱 추가(</> 아이콘)** 를 누르고 앱 이름을 적습니다.
3. 화면에 나오는 `firebaseConfig` 값을 복사해 `docs/firebase-config.js`에 붙여 넣습니다.

## 2. 구글 로그인 켜기

**빌드 > Authentication > 시작하기 > 로그인 방법 > Google**을 사용 설정합니다. 지원 이메일에는 선생님 이메일을 고릅니다.

학교 Google Workspace 계정만 받으려면 `firebase-config.js`의 `ALLOWED_DOMAIN`에 학교 도메인을 적습니다.

## 3. 데이터베이스 만들기

**빌드 > Firestore Database > 데이터베이스 만들기**를 누르고, 위치는 `asia-northeast3 (서울)`을 고릅니다. 보안 규칙은 아래 4번에서 배포하므로 처음에는 아무 모드로 시작해도 됩니다.

## 4. 내 컴퓨터에서 배포하기

Node.js가 설치된 컴퓨터의 터미널에서 이 폴더로 이동한 뒤 아래를 차례로 실행합니다.

```
npm install -g firebase-tools
firebase login
firebase use --add        (방금 만든 프로젝트를 고릅니다)
firebase deploy
```

배포가 끝나면 주소가 나옵니다.
- 학생용: `https://프로젝트ID.web.app`
- 교사용: `https://프로젝트ID.web.app/teacher.html`

## 5. 교사 등록하기 (처음 한 번)

Firestore 콘솔에서 **컬렉션 시작**을 누르고 컬렉션 ID를 `teachers`로 적습니다. 문서 ID에 **교사의 구글 이메일**(예: `teacher@gmail.com`)을 적고, 필드는 `name`(문자열) 하나만 넣어 저장합니다. 이 명단에 있는 계정만 교사용 화면을 쓸 수 있습니다.

## 6. 수업에서 쓰기

1. 교사용 화면에서 **학급 만들기**를 누르면 6자리 학급 코드가 생깁니다.
2. 학생은 학생용 주소에서 구글 로그인 → 학급 코드, 번호, 별명 입력 → 바로 사용합니다. 처음 한 번만 입력합니다.
3. 교사용 화면에서 학급을 누르면 학생별 문장 수, 평균 chunk 수, 최고 단계, 직접 쓴 표현 수, 녹음 연습 횟수, 쓰기 성공 횟수를 볼 수 있습니다.
4. **CSV 내려받기**로 문장 단위 전체 기록을 엑셀에서 열 수 있습니다. 연구 자료 분석에 씁니다.

## 저장되는 데이터

| 컬렉션 | 내용 |
| --- | --- |
| `teachers/{이메일}` | 교사 명단 (콘솔에서만 추가) |
| `classes/{학급코드}` | 학급 이름, 녹음 도장 수, 담당 교사 |
| `users/{학생uid}` | 학급 코드, 번호, 별명 (실명·이메일은 저장하지 않음) |
| `sentences/{자동ID}` | 문장, 표현 종류, 단계, 고른 단어와 chunk, chunk 수, 직접 쓴 표현 수, 녹음 연습 횟수, 숨기기 최대 단계, 쓰기 성공 여부, 저장 시각 |

보안 규칙에 따라 학생은 자기 기록만 읽고 쓸 수 있으며, 교사는 자기가 만든 학급의 기록만 읽을 수 있습니다. 저장된 기록은 누구도 앱에서 고치거나 지울 수 없어 연구 자료가 보존됩니다. 녹음 파일은 어디에도 올라가지 않습니다.

## 쓰기 전에 꼭 확인할 것

- **만 14세 미만 개인정보:** 초등학생은 만 14세 미만이므로 개인정보를 수집할 때 법정대리인 동의가 필요할 수 있습니다. 이 앱은 번호·별명·학습 기록만 저장하도록 줄였지만, 구글 로그인 자체가 계정 정보를 처리합니다. 학교의 개인정보 담당자와 확인해 주세요.
- **구글 계정 연령:** 일반 구글 계정은 국가별 최소 연령 제한이 있습니다. 학교에서 발급한 Google Workspace for Education 계정을 쓰는 것이 일반적입니다.
- **학습지원 소프트웨어 절차:** 학교에서 쓰는 학습지원 소프트웨어는 교육청·학교의 선정 절차와 개인정보 보호 기준을 따라야 할 수 있습니다. 담당 부서에 확인해 주세요.
- **비용:** 한 학급 규모라면 Firebase 무료 요금제(Spark) 안에서 충분히 쓸 수 있습니다.

## 단원 바꾸기

`docs/index.html` 안의 `const EXPR = [...]` 목록에 주요표현, 단어, chunk를 넣으면 다른 단원으로 바꿀 수 있습니다. 교사가 화면에서 단원을 입력하는 기능은 다음 버전에서 추가할 예정입니다.

## 변화 그래프 (교사용 화면)

학급 화면과 학생별 "문장 보기" 화면에 **변화 그래프**가 있습니다. 세 지표를 시간 순서로 보여 줍니다.

| 지표 | 학생 한 명 | 학급 |
| --- | --- | --- |
| 문장당 평균 chunk 수 (0~2) | 그 기간에 저장한 문장의 평균 | 그 기간 전체 문장의 평균 |
| 직접 쓴 표현이 들어간 문장 비율 (%) | 직접 쓴 단어·chunk가 하나라도 있는 문장의 비율 | 같은 기준, 학급 전체 |
| 최고 단계 (1~3) | 그 기간에 저장한 문장 중 가장 높은 단계 | 학생별 최고 단계의 평균 |

- **수업일별 / 주별**(월요일 기준)로 묶을 수 있습니다.
- 학급 그래프에서는 학생 한 명씩의 선을 흐리게 함께 보여 줄 수 있습니다(끄기 가능).
- 학생 그래프는 그 학생(파란 선)과 학급 평균(회색 점선)을 비교합니다. 기록이 없는 날은 건너뛰고 잇습니다.
- y축 범위가 항상 같아서 학생끼리, 기간끼리 비교할 수 있습니다.
- **🖼️ 그림 저장 (PNG)**: 제목·범례·그래프 3칸·설명이 한 장으로 저장됩니다(고해상도). 한글 문서에 바로 넣을 수 있습니다. **SVG 저장**은 크기를 바꿔도 깨지지 않는 그림입니다.
- 그림에는 별명 없이 **번호만** 표시되어 보고서에 그대로 쓸 수 있습니다.
- **표로 보기**를 열면 그래프의 숫자(날짜별 문장 수와 세 지표)를 확인할 수 있습니다.

## 지난 문장 다시 키우기

학생은 **내 표현 사전**에서 지난 문장의 **🌱 다시 키우기**를 눌러 chunk를 하나 더 붙인 새 문장을 만들 수 있습니다.

- 지난 문장의 단어와 chunk는 그대로 두고(잠김), chunk **하나만** 더 붙입니다. 🌱 단어 바꾸기 → 🌿 chunk 1개 → 🌳 chunk 2개 순서로 키우고, chunk 2개가 되면 "🌳 다 컸어요"로 표시됩니다.
- 원래 문장은 지워지지 않고, 키운 문장이 **새 기록으로** 저장됩니다. 사전에는 처음 문장부터 키운 문장까지 날짜와 함께 이어서 보이고, 새로 붙인 chunk에 밑줄이 그어집니다.
- 지난 단원의 문장도 키울 수 있습니다. 그 단원이 지워졌으면 chunk를 **직접 쓰기**로 붙입니다.
- 저장 시 추가되는 필드: `parentId`(바로 앞 문장), `rootId`(처음 문장), `growStep`(몇 번째로 키웠는지). 보안 규칙은 바꿀 필요가 없습니다.

교사용 화면에서는
- 학급 통계에 **🌱 지난 문장을 다시 키운 문장** 수, 학생별 표에 **다시 키움** 열이 생깁니다.
- 학생의 **문장 보기** 화면에 **🌱 문장 성장 기록**이 나옵니다. 처음 문장 → 키운 문장을 날짜, 단계, 며칠 뒤인지와 함께 보여 줘서 사례 설명에 그대로 쓸 수 있습니다.
- CSV에 `문장ID`, `키운문장ID(원래)`, `처음문장ID`, `다시키운횟수` 열이 추가됩니다.

## 문장부호 바르게 쓰기

- **1단계(단어 바꾸기):** 글자 카드로 단어를 다 만들면 **문장 끝에 들어갈 문장부호 고르기**(. ? ! ,)가 나옵니다. 틀리면 그 부호를 언제 쓰는지 알려 주고, 마침표(.)를 고르면 완성됩니다.
- **2·3단계(직접 쓰기):** 덩어리 검사와 함께 **Aa 대문자**, **. 마침표** 검사가 붙습니다. 마침표 빠짐, 소문자로 시작, 나를 뜻하는 i 소문자, 마침표 앞 띄어쓰기, 마침표 두 개, ? ! , 로 끝냄, 문장 중간의 마침표를 찾아 고칠 점을 알려 줍니다.
- "쓰기 성공"(`writeAllOk`)은 이제 **문장부호까지** 바르게 써야 인정됩니다.
- 저장되는 필드: `punctOk`(문장부호를 바르게 썼는지), `punctTries`(1단계에서 부호를 고른 횟수). 교사용 학생 문장 표에 **문장부호** 열, CSV에 `문장부호바르게`, `문장부호고른횟수(1단계)` 열이 추가됩니다. 이 기능 전에 저장된 문장은 빈칸(–)으로 나옵니다.

## Brave? Try! 구호

아이가 망설이는 순간마다 구호가 나와서 "도전하는 행동"과 함께 기억에 남도록 했습니다. 구호를 누르면 영어 음성으로 "Brave? Try!"가 나옵니다.

| 위치 | 나오는 모습 |
| --- | --- |
| 로그인 첫 화면 | 큰 구호 블록 (수업 시작 때마다 보는 화면) |
| 단계 고르기 | 🌿·🌳 단계 카드에만 배지(제목 아래 구호는 없음). 고르면 구호가 팝업으로 뜨고 소리로 읽어 줌 |
| 말하기 연습 | 녹음하기 위와 "👻 하나 숨기기" 옆에 작은 구호. 처음 숨기기를 누르면 "안 보고 말하기에 도전!" |
| 녹음 도장 받을 때 | "You tried! 🎉" 칭찬 |
| 🌱 다시 키우기 | 배너에 "Brave? Try! chunk 하나 더!", 시작할 때 팝업 |

틀렸을 때나 저장이 막혔을 때는 구호가 나오지 않습니다(꾸중처럼 느껴지지 않게). 로고 옆처럼 늘 보이는 곳에도 두지 않았습니다.

## 예시 단원: 6. What Time Do You Get Up?

교사용 **📚 단원 관리 → 학년 → Lesson 6 → 예시 단원 고르기 → 예시 불러오기 → 저장**으로 바로 넣을 수 있습니다. 저장한 뒤 학급 화면의 **현재 단원**에서 고르면 학생 앱에 나옵니다.

| 주요표현 | 단어(빈칸) | 누구와?/어떻게? | 어디서?/어떻게? | 언제? |
| --- | --- | --- | --- | --- |
| ⏰ I get up at ___. | **7**, 6:30, 7:10, 8 | by myself, with my alarm | in my room, at home | every day, on school days |
| 🏫 I go to school at ___. | **7:30**, 8, 8:10, 8:20 | with my friends, with my sister | by bus, on foot | every day, on weekdays |
| 🍱 I have lunch at ___. | **12:10**, 12, 12:30, 1 | with my friends, with my classmates | at school, in the cafeteria | every day, on weekdays |
| 🏠 I get home at ___. | **5**, 3, 4:30, 6 | with my brother, with my mom | by bus, on foot | after school, every day |
| 📝 I do my homework at ___. | **7:20**, 6, 8, 9 | by myself, with my sister | in my room, at the library | after dinner, every night |
| 🛏️ I go to bed at ___. | **10:30**, 9, 9:30, 10 | with my teddy bear, with my little brother | in my room, at my grandma's house | every night, on school nights |

- 시각(7:30)도 글자 카드·직접 쓰기·쓰기 검사에서 숫자 그대로 쓰고 확인합니다(시각이 틀리면 쓰기 성공이 아님).

## 예시 단원: 12. I Will Join a Ski Camp

**📚 단원 관리 → 학년(5·6학년) → Lesson 12 → 예시 단원 "12. I Will Join a Ski Camp" → 예시 불러오기 → 저장** (Lesson 12는 5·6학년에만 있습니다.)

| 주요표현 | 단어(빈칸) | 누구와? | 두 번째 chunk | 언제? |
| --- | --- | --- | --- | --- |
| 🏮 I will learn ___. | **Chinese**, Japanese, taekwondo, the guitar | with my friend, with my sister | 어디서? at home, online | this winter, during the vacation |
| 🏛️ I will visit the ___. | **museum**, zoo, aquarium, science center | with my family, with my classmates | 어떻게? by subway, by bus | this weekend, next Saturday |
| 🏠 I will stay ___. | **home**, at my aunt's house, at a hotel, in Busan | with my dog, with my cousins | 무엇을 하며? and read books, and watch movies | all day, during the holidays |
| ⛷️ I will join a ___. | **ski camp**, science camp, soccer club, reading club | with my best friend, with my brother | 어디서? in Pyeongchang, near my house | this winter, in January |
| ✈️ I will go on a ___. | **trip**, picnic, hike, bike ride | with my parents, with my grandparents | 어디로? to Jeju Island, to the beach | this winter, next month |
| 💻 I will take a ___. | **coding class**, swimming class, cooking class, drawing class | with my friends, with my cousin | 어디서? at the community center, online | every Saturday, during the vacation |

## 예시 단원: 8. My Favorite Subject Is Science (5학년)

**📚 단원 관리 → 5학년 → Lesson 8 → 예시 단원 "8. My Favorite Subject Is Science" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 누구와? | 어디서? | 언제? |
| --- | --- | --- | --- | --- |
| 🗣️ I like speaking ___. | **English**, Chinese, Japanese, Spanish | with my teacher, with my friends | in class, at home | every day, after school |
| ⚽ I like playing ___. | **sports**, soccer, basketball, badminton | with my friends, with my dad | at the park, in the gym | after school, on weekends |
| 🤖 I like making ___. | **robots**, paper airplanes, cookies, videos | with my brother, with my friends | at home, in the science club | after school, in my free time |
| 🎤 I like ___. (음악) | **singing**, dancing, playing the piano, listening to music | with my family, with my classmates | at home, at school | every morning, after dinner |
| 🎨 I like ___. (미술) | **drawing**, painting, taking pictures, making cards | with my mom, with my friends | at home, in the park | on Sundays, in my free time |
| 📚 I like reading ___. | **science books**, comic books, storybooks, history books | by myself, with my dad | in the library, in my room | before bed, on weekends |

## 예시 단원: 11. I Want to Be a Cook (5학년)

**📚 단원 관리 → 5학년 → Lesson 11 → 예시 단원 "11. I Want to Be a Cook" → 예시 불러오기 → 저장**

장래 희망을 말하는 단원이라 "언제?" 대신 **누구를 위해?(for) → 어디서? → 누구와?** 순서로 chunk가 붙습니다.

| 주요표현 | 단어(빈칸) | 누구를 위해? | 어디서? | 누구와? |
| --- | --- | --- | --- | --- |
| 🏫 I want to teach ___. | **English**, math, science, music | for young children, for kids in other countries | at a school, in my hometown | with my friends, with other teachers |
| 🍳 I want to make ___. (요리) | **food**, cakes, bread, pizza | for my family, for hungry people | at a restaurant, in a big hotel | with my friends, with famous cooks |
| 🚗 I want to design ___. | **cars**, clothes, houses, bikes | for everyone, for the earth | at a big company, in Korea | with my team, with my friends |
| 🐶 I want to help ___. | **animals**, sick people, children, old people | (무엇을 위해?) for a better world, for the future | at an animal hospital, in my town | with my family, with volunteers |
| 🏆 I want to play in the ___. | **World Cup**, Olympics, Asian Games, big league | for Korea, for my fans | in a big stadium, in Europe | with great players, with my best friend |
| 🤖 I want to make ___. (과학) | **robots**, games, apps, rockets | for old people, for everyone | in a robot lab, at a big company | with scientists, with my friends |

- 학생이 chunk를 **직접 쓰기** 할 때 나오는 도움말(for ~, in ~, with ~)은 이제 그 칸의 보기 chunk가 시작하는 말로 자동으로 정해집니다.

## 예시 단원: 5. Let's Go Camping (5학년)

**📚 단원 관리 → 5학년 → Lesson 5 → 예시 단원 "5. Let's Go Camping" → 예시 불러오기 → 저장**

여섯 문장 모두 "Let's go ___."라서 빈칸 단어를 주제별로 묶었습니다.

| 주요표현 | 단어(빈칸) | 누구와? | 어디로? | 언제? |
| --- | --- | --- | --- | --- |
| ⛺ Let's go ___. (자연) | **camping**, fishing, boating, rafting | with our family, with our friends | in the mountains, by the river | this weekend, next Saturday |
| 🥾 Let's go ___. (걷기) | **hiking**, jogging, walking, mountain climbing | with our classmates, with my dog | on the mountain, in the park | tomorrow morning, this Sunday |
| 🏊 Let's go ___. (물놀이) | **swimming**, surfing, snorkeling, sailing | with our cousins, with our friends | at the beach, in the pool | this summer, after school |
| ⛷️ Let's go ___. (눈놀이) | **skiing**, snowboarding, sledding, ice skating | with our family, with our teacher | in Pyeongchang, at the ski resort | this winter, in January |
| 🛍️ Let's go ___. (외출) | **shopping**, bowling, sightseeing, dancing | with Mom, with my sister | at the mall, at the market | this afternoon, on Saturday |
| 🛼 Let's go ___. (바퀴) | **in-line skating**, skateboarding, bike riding, roller skating | with our friends, with my brother | at the park, by the river | after school, this evening |

- 문장부호 안내 문구를 "묻는 문장이 아니면 마침표(.)로 끝나요"로 바꿔 제안하는 문장(Let's ~)에도 맞게 했습니다.

## 예시 단원: 3. Can I Sit Here? (5학년, 묻는 문장)

**📚 단원 관리 → 5학년 → Lesson 3 → 예시 단원 "3. Can I Sit Here?" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk | 세 번째 chunk |
| --- | --- | --- | --- | --- |
| 🪑 Can I sit ___? | **here**, there, next to you, by the window | 누구와? with my friend, with my sister | – | 얼마나? for a minute, for a while |
| 👆 Can I touch ___? | **this**, that, your puppy, the robot | 어떻게? gently, with one finger | – | 얼마나? for a second, just once |
| 📷 Can I take a ___? | **picture**, photo, video, quick picture | 무엇을? of this, of you | 어디서? here, in the museum | 누구와? with my friends, with you |
| 🧃 Can I drink some ___? | **juice**, water, milk, tea | – | 어디서? here, in the classroom | 언제? now, after lunch |
| 🖊️ Can I borrow your ___? | **pen**, pencil, ruler, scissors | 얼마나? for a minute, for today | 무엇을 하려고? to write my name, to do my homework | – |
| 🚻 Can I go to the ___? | **restroom**, nurse's office, library, playground | 누구와? with my friend, by myself | – | 언제? now, during break |

### 묻는 문장(?) 지원
- 단원 편집기의 주요표현마다 **문장 끝 부호**(자동 / . 마침표 / ? 물음표)를 고를 수 있습니다. "자동"이면 Can, Do, What… 같은 묻는 말로 시작할 때 물음표가 됩니다. 이전에 저장한 단원도 같은 규칙으로 자동 처리됩니다.
- 학생 앱의 문장 띠, 첫 화면, 1단계 문장부호 고르기, 2·3단계 쓰기 검사가 모두 그 부호를 따릅니다.
- chunk **칸 이름과 보기를 모두 비우면** 그 칸은 학생에게 보이지 않습니다(표현마다 어울리는 칸만 쓰기).

## 예시 단원: 1. I'm from Spain (5학년)

**📚 단원 관리 → 5학년 → Lesson 1 → 예시 단원 "1. I'm from Spain" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk |
| --- | --- | --- | --- |
| 🍞 I like ___. (음식) | **bread**, cake, cookies, sandwiches | 무엇과 함께? with milk, with juice | 언제? for breakfast, for a snack |
| 🎨 I can ___. (잘하는 것) | **draw pictures well**, sing songs well, play soccer well, cook well | 어디서? at school, at home | 언제? now, these days |

## 예시 단원: 2. Do You Want Some Soup? (5학년, and로 늘리기)

**📚 단원 관리 → 5학년 → Lesson 2 → 예시 단원 "2. Do You Want Some Soup?" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk | 세 번째 chunk |
| --- | --- | --- | --- | --- |
| 🎂 We can eat it on ___. | **our birthdays**, New Year's Day, Chuseok, Children's Day | 누구와? with our family, with our friends | 그리고 (and) and have a party, and play games | 어디서? at home, at a restaurant |
| 🍬 We can make it with ___. | **sugar**, rice, milk, flour | 그리고 (and) and eggs, and butter | 누구와? with my mom, with our friends | 어디서? at home, in the kitchen |

## 예시 단원: 4. Whose Bottle Is This? (5학년, 물건의 특징)

**📚 단원 관리 → 5학년 → Lesson 4 → 예시 단원 "4. Whose Bottle Is This?" → 예시 불러오기 → 저장**

크기·색은 영어에서 **단어 앞**에 오므로(It has **big blue** stars.) 그 칸을 "단어 앞에 붙어요"로 정했습니다.

| 주요표현 | 단어(빈칸) = 무늬·부분 | 크기? (단어 앞) | 무슨 색? (단어 앞) | 단어 뒤 |
| --- | --- | --- | --- | --- |
| ⭐ It has ___. | **stars**, hearts, stripes, dots | big, small | red, blue, pink, yellow | 어디에? on it, on the cap |
| 🧴 It has a ___. | **cap**, straw, handle, strap | big, small, long, short | red, blue, pink, yellow | 그리고 (and) and stars, and my name on it |

예: It has **small pink** hearts. / It has **blue** stars **on the cap**. / It has a **long yellow** straw **and stars**.

### 단어 앞에 붙는 chunk
- 단원 편집기의 chunk 칸마다 **붙는 자리**(단어 뒤 / 단어 앞)를 고를 수 있습니다. 여러 칸이 단어 앞이면 첫 번째 → 두 번째 순서로 붙습니다(크기 → 색).
- 쓰기 검사는 꾸밈말과 단어를 **순서까지** 한 덩어리로 확인합니다(pink small hearts ✗).

## 예시 단원: 9. What's in the Bedroom? (5학년)

**📚 단원 관리 → 5학년 → Lesson 9 → 예시 단원 "9. What's in the Bedroom?" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 단어 앞 ① | 단어 앞 ② | 어디에? (단어 뒤) |
| --- | --- | --- | --- | --- |
| 🎸 There is a ___. (단수) | **guitar**, lamp, clock, ball | 크기? big, small, new, little | 무슨 색? red, blue, brown, black | on the bed, on the desk, in the box, under the bed |
| 🤖 There are ___. (복수) | **robots**, books, teddy bears, pencils | 몇 개? two, three, many, some | 크기? big, small, new, old | on the desk, on the shelf, in the box, under the bed |

예: There is a **big brown** guitar. / There is a **small** lamp **under the bed**. / There are **two small** robots. / There are **three** teddy bears **on the shelf**.

## 예시 단원: 10. Where Is the Bookstore? (5학년)

**📚 단원 관리 → 5학년 → Lesson 10 → 예시 단원 "10. Where Is the Bookstore?" → 예시 불러오기 → 저장**

마을에서 흔히 보는 장소마다 "You can ___."(그곳에서 할 수 있는 일)을 만들었습니다.

| 장소 | 단어(빈칸) = 할 수 있는 일 | 어디서? | 누구와? | 그리고 (and) |
| --- | --- | --- | --- | --- |
| 📚 서점 | **buy books**, buy comic books, buy notebooks, read new books | at the bookstore, at the bookstore near the school | with your friends, with your family | and buy pens, and look around |
| 🏛️ 도서관 | **borrow books**, read books, study, use computers | at the library, at the school library | with your friends, with your classmates | and do your homework, and watch movies |
| 🌳 공원 | **ride a bike**, play soccer, walk your dog, fly a kite | at the park, at the big park | with your friends, with your family | and have a picnic, and play games |
| 🥐 빵집 | **buy bread**, buy a cake, eat donuts, buy cookies | at the bakery, at the bakery near your house | with your mom, with your friends | and drink milk, and drink juice |
| 🛒 마트 | **buy fruit**, buy snacks, buy milk, buy vegetables | at the supermarket, at the big supermarket | with your mom, with your dad | and buy ice cream, and buy some juice |
| 🏥 병원 | **see a doctor**, get a checkup, get a shot, see a nurse | at the hospital, at the hospital near your house | with your mom, with your dad | and feel better, and get some medicine |

## chunk의 한국어 뜻

- 학생의 문장 만들기 화면에서 chunk 버튼 옆에 한국어 뜻이 괄호로 나옵니다. 예: at home (집에서), last weekend (지난 주말에)
- 단원 편집기에서 chunk를 **"영어 = 한국어"**로 쓰면 그 뜻을 쓰고, 비어 있으면 `docs/chunk-ko.js`의 기본 뜻 목록에서 찾습니다. 뜻을 모르는 chunk는 괄호 없이 영어만 나옵니다.
- 처음 화면의 문장 카드는 보기 문장의 뜻으로 보여 줍니다(예: 해변에 갔어요, 책을 살 수 있어요 (서점)).

## 예시 단원: 6학년 1. What Grade Are You In?

**📚 단원 관리 → 6학년 → Lesson 1 → 예시 단원 "6학년 1. What Grade Are You In?" → 예시 불러오기 → 저장**

주요표현과 chunk는 5학년 8단원(My Favorite Subject Is Science)과 같습니다.

## 예시 단원: 6학년 2. I Have a Cold

**📚 단원 관리 → 6학년 → Lesson 2 → 예시 단원 "6학년 2. I Have a Cold" → 예시 불러오기 → 저장**

### ① 아파서 오늘 할 수 없는 것: I can't ___ today.

| 주요표현 | 단어(빈칸) | 왜? | 그리고 (and) |
| --- | --- | --- | --- |
| 🤒 I can't ___ today. (몸 쓰는 일) | **play soccer**, go swimming, play outside, ride my bike | because I have a cold / a headache / a fever / a runny nose | and I feel tired, and I feel sick |
| 🍦 I can't ___ today. (먹는 것) | **eat ice cream**, eat candy, eat spicy food, drink cold juice | because I have a toothache / a stomachache / a sore throat / a cold | and I feel sick, and I can't sleep |

### ② 친구의 조언 (명령문 + and)

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 그리고 (and) |
| --- | --- | --- | --- |
| 🍵 Drink ___. (감기·목감기) | **warm water**, hot tea, warm milk, honey tea | 언제? every day, tonight | and get some rest, and go to bed early, and take some medicine |
| 🦷 Go see a ___. (병원) | **dentist**, doctor, school nurse | 언제? today, right now | and take some medicine, and get some rest, and brush your teeth |
| 💊 Take some ___. (머리·열) | **medicine**, cold medicine, headache medicine, vitamins | 언제? after meals, before bed | and get some rest, and drink warm water, and go to bed early |
| 🚫 Don't eat ___. (배·이) | **ice cream**, candy, cold food, spicy food | 언제? today, for a few days | and brush your teeth, and drink warm water, and get some rest |
| 😷 Wear a ___. (콧물·감기) | **mask**, warm jacket, hat, scarf | 어디서? at school, outside | and wash your hands, and drink warm water, and get some rest |

예: I can't go swimming today **because I have a cold** **and I feel tired**. / Take some medicine **after meals** **and go to bed early**.

### 빈칸 뒤 고정 말
- 단원 편집기의 주요표현마다 **빈칸 뒤 고정 말**(예: today)을 넣을 수 있습니다. 문장은 "앞부분 + 단어 + 고정 말 + chunk" 순서로 만들어지고, 글자 카드(1단계)에는 고정 말이 들어가지 않습니다.

## 예시 단원: 6학년 3. When Is Your Birthday? (학교 행사·기념일)

**📚 단원 관리 → 6학년 → Lesson 3 → 예시 단원 "6학년 3. When Is Your Birthday?" → 예시 불러오기 → 저장**

5학년 10단원과 같은 "You can ___." 표현을 학교·학급 행사와 기념일 맥락으로 만들었습니다.

| 행사 | 단어(빈칸) = 할 수 있는 일 | 언제·어디서? | 누구와? | 그리고 (and) |
| --- | --- | --- | --- | --- |
| 🔬 과학의 날 | **do experiments**, make slime, launch water rockets, look through a microscope | on science day, in the science room | with your classmates, with your team | and win a prize, and take pictures |
| 🛍️ 학교 장터 | **sell old toys**, buy snacks, buy used books, open a shop | on school market day, in the schoolyard | with your friends, with your classmates | and save money, and make new friends |
| 🏃 운동회 | **run a race**, play tug-of-war, play dodgeball, cheer for your team | on sports day, on the playground | with your team, with your classmates | and win a medal, and have fun |
| 🚌 현장 체험 학습 | **visit a museum**, see animals, ride a bus, eat lunch outside | on the field trip, at the zoo | with your classmates, with your teacher | and take pictures, and have a picnic |
| 🍕 피자 파티 | **eat pizza**, drink soda, play games, watch a movie | at the pizza party, in our classroom | with your classmates, with your teacher | and sing songs, and have fun |
| 🎂 생일 | **eat cake**, get presents, sing a birthday song, blow out the candles | at the birthday party, at your friend's house | with your friends, with your family | and play games, and take pictures |
| 🎪 학교 축제 | **watch a magic show**, dance on the stage, sing on the stage, eat snacks | at the school festival, in the school gym | with your friends, with your classmates | and have fun, and take pictures |

## 예시 단원: 6학년 4. She Has Short Curly Hair

**📚 단원 관리 → 6학년 → Lesson 4 → 예시 단원 "6학년 4. She Has Short Curly Hair" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | chunk ① and + 명사 | chunk ② and ~, too |
| --- | --- | --- | --- |
| 👗 She is wearing a ___. (단수) | **skirt**, dress, cap, sweater | and a scarf, and a necklace, and a belt, and a watch | and she is wearing boots, too / glasses, too / earrings, too |
| 👓 He is wearing ___. (복수) | **glasses**, sneakers, jeans, shorts | and a cap, and a jacket, and gloves, and a watch | and he is wearing a hat, too / a scarf, too / a backpack, too |

예: She is wearing a dress **and a necklace**. / He is wearing jeans **and gloves** **and he is wearing a hat, too**.

## 예시 단원: 6학년 5. I'm Going to Meet My Friends

**📚 단원 관리 → 6학년 → Lesson 5 → 예시 단원 "6학년 5. I'm Going to Meet My Friends" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk | 세 번째 chunk |
| --- | --- | --- | --- | --- |
| 👫 I'm going to meet ___. | **my friends**, my cousins, my grandparents, my best friend | 어디서? at the park, at the library | 언제? this Saturday, after school | 그리고 (and) and play games, and have lunch |
| 💇 I'm going to get ___. | **a haircut**, new shoes, a present, new glasses | 누구와? with my mom, with my dad | 언제? this weekend, tomorrow | 그리고 (and) and go shopping, and have lunch |
| 📝 I'm going to study ___. | **for the test**, math, English, science | 누구와? with my friend, by myself | 어디서? at the library, at home | 언제? tonight, every day |
| 👜 I'm going to make ___. | **a reusable bag**, a birthday card, cookies, a poster | 누구를 위해? for my mom, for my friend | 어디서? at home, in art class | 언제? this weekend, tomorrow |
| ⚾ I'm going to watch ___. | **a baseball game**, a movie, a soccer game, a magic show | 누구와? with my dad, with my family | 어디서? on TV, at home | 언제? tonight, this Sunday |
| 🔬 I'm going to do ___. | **my science project**, my homework, my art project, the dishes | 누구와? with my friends, with my sister | 어디서? at home, at the library | 언제? tonight, this weekend |

- 편집기의 chunk 줄에 "영어 = 한국어"를 적어 두면 그 단원에서만 쓰는 뜻이 됩니다(예: `and play games = 그리고 게임도 할 거예요`).

## 예시 단원: 6학년 7. I Think It's Fun

**📚 단원 관리 → 6학년 → Lesson 7 → 예시 단원 "6학년 7. I Think It's Fun" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) = 작품 종류 | chunk ① 작품 이름 | chunk ② 언제? |
| --- | --- | --- | --- |
| 🎭 I saw ___. | **the musical**, the movie, the play, the show | The Lion King, Frozen, Aladdin, Matilda | yesterday, last week, last weekend, last Saturday |
| 📖 I read ___. | **the book**, the comic book, the storybook, the novel | Matilda, Harry Potter, Charlotte's Web, The Little Prince | last night, last week, last month, during the vacation |
| 📺 I watched ___. | **the movie**, the cartoon, the musical, the TV show | Frozen, Toy Story, Inside Out, The Lion King | yesterday, last night, last Sunday, last weekend |

예: I saw the musical **The Lion King** **last week**. / I read the book **Charlotte's Web** **during the vacation**.

- 작품 이름은 책·뮤지컬·영화로 모두 나온 작품을 골라 어떤 종류를 골라도 맞게 했습니다.
- 작품 이름처럼 보기 chunk가 모두 대문자로 시작하는 칸은, 직접 쓰기에서 도움말 버튼(The ~ 등)을 보여 주지 않습니다.

## 예시 단원: 6학년 8. How Often Do You Exercise?

**📚 단원 관리 → 6학년 → Lesson 8 → 예시 단원 "6학년 8. How Often Do You Exercise?" → 예시 불러오기 → 저장**

횟수 chunk는 영어 어순에 맞게 **맨 뒤**에 붙습니다(I exercise with my dad **twice a week**.).

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk | 얼마나 자주? (맨 뒤) |
| --- | --- | --- | --- | --- |
| 🏃 I ___. (운동) | **exercise**, jog, swim, ride my bike | 누구와? with my dad, with my friends | 어디서? at the park, at the gym | once a week, twice a week, three times a week, every day |
| 🍳 I have ___. | **breakfast**, lunch, dinner, a snack | 누구와? with my family, with my sister | 어디서? at home, in the kitchen | every day, five times a week, once a week |
| 🥦 I eat ___. | **vegetables**, fruit, fish, eggs | 어디서? at school, at home | 언제? for lunch, for dinner | every day, twice a day, three times a week |
| 🪥 I brush ___. | **my teeth**, my hair, my dog's hair | 어디서? in the bathroom, in my room | 언제? after meals, before bed | once a day, twice a day, three times a day |
| 🧼 I wash ___. | **my hands**, my face, my feet, my hair | 어디서? in the bathroom, at school | 언제? before meals, after school | once a day, twice a day, five times a day |
| 🧹 I clean ___. | **my room**, my desk, my closet, the living room | 누구와? with my mom, by myself | 언제? after school, in the morning | once a week, twice a week, every day |
| 🌙 I ___. (잠) | **stay up late**, go to bed early, get up early, sleep in | 누구와? with my brother, with my sister | 언제? on weekends, on Fridays, during the vacation | once a week, twice a month, every day |

## 예시 단원: 6학년 9. How Can I Get to the Market?

**📚 단원 관리 → 6학년 → Lesson 9 → 예시 단원 "6학년 9. How Can I Get to the Market?" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) = 너·장소 | chunk ① 언제? | chunk ② 누구와? |
| --- | --- | --- | --- |
| 🏪 I'm going to visit ___. (가까운 곳) | **you**, the market, the museum, the library | this fall, this weekend, next Sunday, tomorrow | with my sister, with my friends, with my parents, with my classmates |
| 🧳 I'm going to visit ___. (여행) | **Busan**, Jeju Island, Seoul, Gyeongju | this fall, this winter, next month, during the vacation | with my family, with my grandparents, with my parents, with my best friend |

예: I'm going to visit the market **this fall**. / I'm going to visit you **next Sunday** **with my sister**.

## 예시 단원: 6학년 11. Why Are You So Happy? (감정의 원인)

**📚 단원 관리 → 6학년 → Lesson 11 → 예시 단원 "6학년 11. Why Are You So Happy?" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk |
| --- | --- | --- | --- |
| 🏆 Because I won ___. | **the game**, the race, the soccer match, the contest | 누구와? with my team, with my friends | 언제? today, yesterday |
| 🎁 Because I got ___. (좋은 일) | **a present**, a new bike, a puppy, a new game | 누구에게서? from my parents, from my grandma | 언제? on my birthday, yesterday |
| 🤒 Because I got ___. (안 좋은 일) | **a cold**, a bad grade, a stomachache, a headache | 언제? today, yesterday | 그리고 (and) and I feel bad, and I'm sad |
| 😢 Because I lost ___. | **my wallet**, my phone, my umbrella, my favorite cap | 어디서? at school, on the bus, in the park | 언제? today, yesterday |
| 💔 Because I broke ___. | **my arm**, my glasses, the window, my mom's vase | 어디서? at school, at home | 언제? yesterday, last week |
| 🚌 Because I missed ___. | **the bus**, the train, the school bus, my flight | 언제? this morning, yesterday | 그리고 (and) and I was late, and I'm sad |

## 예시 단원: 6학년 12. We Should Save the Earth (묻는 문장)

**📚 단원 관리 → 6학년 → Lesson 12 → 예시 단원 "6학년 12. We Should Save the Earth" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 첫 번째 chunk | 두 번째 chunk | 무엇을 위해? |
| --- | --- | --- | --- | --- |
| 🥤 How about using ___? | **a tumbler**, a reusable bag, both sides of the paper, the stairs | 어디서? at school, at home | 누구와? with your friends, with your family | for the earth, to save energy |
| 💡 How about turning off ___? | **the lights**, the computer, the TV, the water | 어디서? in the classroom, at home | 언제? after class, at night | to save energy, for the earth |
| ♻️ How about reusing ___? | **plastic bottles**, old paper, boxes, shopping bags | 어디서? at school, at home | 누구와? with your classmates, with your family | to make toys, to make art |
| 🗑️ How about recycling ___? | **cans**, plastic, paper, glass bottles | 어디서? at school, at home | 누구와? with your family, with your classmates | for the earth, to keep the earth clean |
| 🌍 How about reducing ___? | **food waste**, plastic bags, trash, paper cups | 어디서? at school, at home | 누구와? with your family, with your friends | for the earth, to protect animals |

## 예시 단원: 3학년 2. What's This? (단계형)

**📚 단원 관리 → 3학년 → Lesson 2 → 예시 단원 "3학년 2. What's This?" → 예시 불러오기 → 저장**

| 단계 | 모양 | 예 |
| --- | --- | --- |
| 🌱 1단계 | 단어 | bag |
| 🌿 2단계 | a / my + 단어 | a bag, my bag |
| 🌳 3단계 | It's / This is / That is + a / my + 단어 + . | It's a bag. / This is my pen. / That is a robot. |

- 단어(학용품): **bag**, pen, book, pencil, ruler, desk / 단어(장난감·물건): **robot**, cup, hat, ball, doll, kite, box, clock
- "an"이 필요한 단어(apple, eraser 등)는 넣지 않았습니다.

### 단계형 표현
- 단원 편집기의 주요표현마다 **문장 종류**를 "단계형"으로 고르면, 단어 **앞에 붙는** chunk 칸이 단어에 가까운 칸부터 하나씩 열립니다(2단계: a/my, 3단계: It's/This is/That is까지).
- 1·2단계(단어·구)는 대문자·마침표를 검사하지 않고, 1단계 문장부호 고르기도 나오지 않습니다. 모든 칸을 채운 3단계 문장만 대문자와 마침표를 검사합니다.
- 단계형은 문장 앞부분을 비워 둘 수 있습니다.

## 예시 단원: 3학년 3. Sit Down, Please (chunk 1개까지)

**📚 단원 관리 → 3학년 → Lesson 3 → 예시 단원 "3학년 3. Sit Down, Please" → 예시 불러오기 → 저장**

chunk 칸이 하나씩만 있어서 3단계(chunk 2개)는 고를 수 없습니다.

| 주요표현 | 단어(빈칸) | 더 붙이기 (chunk 1개) |
| --- | --- | --- |
| 🪑 Sit ___. | **down** | , please / on the chair / here |
| 🧍 Stand ___. | **up** | , please / in line / here |
| 🚪 Open ___. | **the door**, the window, your book, the box | , please / now |
| 🚪 Close ___. | **the door**, the window, your book, the box | , please / now |
| 👋 Come ___. | **here**, in, back | , please / now / with me |

예: Sit down**, please**. / Open the window **now**. / Come here **with me**.
- 쉼표로 시작하는 chunk(, please)는 앞말에 붙어서 "Sit down, please."가 됩니다.

## 예시 단원: 3학년 4. How Many Melons? (단계형)

**📚 단원 관리 → 3학년 → Lesson 4 → 예시 단원 "3학년 4. How Many Melons?" → 예시 불러오기 → 저장**

| 단계 | 모양 | 예 |
| --- | --- | --- |
| 🌱 1단계 | 단어 | apples |
| 🌿 2단계 | two~ten + 단어 | two apples, ten melons |
| 🌳 3단계 | I have / We have + 수 + 단어 + . | I have two apples. / We have ten melons. |

- 단어: **apples**, lemons, oranges, melons, carrots, tomatoes
- chunk 칸의 보기는 이제 최대 10개까지 넣을 수 있습니다(two~ten 9개).

## 예시 단원: 3학년 5. I Like Pizza (음식 앞 꾸밈말)

**📚 단원 관리 → 3학년 → Lesson 5 → 예시 단원 "3학년 5. I Like Pizza" → 예시 불러오기 → 저장**

| 주요표현 | 단어(빈칸) | 음식 앞 chunk 1개 (그 음식에만 나옴) |
| --- | --- | --- |
| 😋 I like ___. / 🙅 I don't like ___. | **pizza**, cake, salad, fish, steak, chicken | pizza: cheese, potato, bulgogi / cake: cheese, strawberry, chocolate / salad: potato, fruit, chicken / fish: fried, grilled, spicy / steak: grilled, beef / chicken: fried, grilled, spicy |

예: I like **strawberry** cake. / I don't like **spicy** fish. / I like **fried** chicken.

### 단어에 맞춘 chunk
- 편집기의 chunk 줄 끝에 **"@ 단어"**를 붙이면 그 단어를 골랐을 때만 나옵니다. 예: `strawberry = 딸기 @ cake`, `cheese = 치즈 @ pizza, cake`
- 학생이 단어를 바꾸면 그 단어와 안 맞는 chunk는 자동으로 빠집니다. 단어를 고르기 전에는 "먼저 단어를 고르면 어울리는 말이 나와요"가 보입니다.
- chunk 칸의 보기는 최대 12개까지 넣을 수 있습니다.

## 3학년 6. What Color Is It? (예시 단원)

선생님 화면 → 단원 관리 → 3학년 6단원 → 예시 단원 **"3학년 6. What Color Is It?"** → 불러오기 → 저장.

| 단계 | 학생이 만드는 말 | 예 |
|---|---|---|
| 1단계 | 색깔 단어 | red |
| 2단계 | 주어 is + 색깔 (문장: 대문자·마침표 검사) | It is red. / The ball is blue. |
| 3단계 | + and 색깔 | It is red and blue. |

- 색깔 단어: red, orange, yellow, green, blue, white, black
- 주어 is: It is, The ball is, My bag is, The car is, My pencil is
- and 색깔은 고른 색과 같은 색은 나오지 않아요 (red를 고르면 and red는 숨김).
- 단계형 문장은 이제 **단어 앞 칸이 모두 채워지면** 완성된 문장으로 보고 대문자·마침표를 검사해요. 단어 뒤에 붙는 칸(and 색깔)은 더 붙이는 말이에요.

## 3학년 7. Is It a Dog? (예시 단원) · 3학년 4단원 수정

**3학년 7단원** — 예시 단원 "3학년 7. Is It a Dog?"

| 단계 | 예 |
|---|---|
| 1단계 | dog |
| 2단계 | a dog |
| 3단계 | It's a dog. / It's not a dog. |

- 동물 단어: dog, cat, bird, fox, bear, zebra

**3학년 4단원 (How Many Melons?)** — 3단계 문장 칸을 I have, These are, Those are, They are로 바꿨어요. (apples → two apples → I have two apples. / These are two apples.)

## 3학년 8. Do You Have a Pencil? (예시 단원)

| 단계 | 예 |
|---|---|
| 1단계 | pencil / pencils |
| 2단계 | one pencil / five pencils (one~ten) |
| 3단계 | I have one pencil. / I don't have three rulers. |

- 학용품 단어(단수·복수 12개): pencil(s), ruler(s), notebook(s), eraser(s), glue stick(s), crayon(s)
- 개수는 단어에 맞춰 나와요: 단수 → one, 복수 → two~ten.

## 3학년 9. Can You Swim? (예시 단원)

| 단계 | 예 |
|---|---|
| 1단계 | swim |
| 2단계 | I can swim. / I can't swim. |
| 3단계 | I can swim and dance. |

- 움직임 단어: run, jump, sing, dance, swim, skate
- and 움직임은 고른 단어와 같은 말은 나오지 않아요 (swim → and swim 숨김).

## 3학년 10. She's My Mom (예시 단원)

| 단계 | 예 |
|---|---|
| 1단계 | mom |
| 2단계 | my mom |
| 3단계 | She is my mom. / He's my dad. |

- 가족 단어: mom, dad, sister, brother, grandma, grandpa
- She is / She's 는 mom, sister, grandma에만, He is / He's 는 dad, brother, grandpa에만 나와요.

## 3학년 11. It's Snowing (예시 단원)

| 단계 | 예 |
|---|---|
| 1단계 | snowing |
| 2단계 | It's snowing. |
| 3단계 | It's snowing in Seoul. |

- 날씨 단어: sunny, cloudy, windy, raining, snowing, hot, cold
- 장소(12개): Seoul, Busan, Jeju, Korea, Tokyo, Beijing, New York, London, Paris, Sydney, Canada, Egypt
