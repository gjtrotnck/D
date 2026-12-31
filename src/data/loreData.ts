export const ASSETS = {
  heroPalace: '/src/assets/images/hero_valesia_palace_1798553295744.jpg',
  edelhafenMap: '/src/assets/images/edelhafen_map_v2_zoomed_1798564992650.jpg',
  palace: '/assets/aistudio/______6a6a5530.png',
  mageTower: '/assets/aistudio/______c8d2b598.png',
  waldheimCitadel: '/assets/aistudio/________fe1bbc82.png',
  gazetteNorth: '/src/assets/images/gazette_north_incident_1798553298115.jpg',
  gazette362: '/src/assets/images/gazette_362_plate.jpg',
  gazette364: '/src/assets/images/gazette_364_plate.jpg',
  waxSealValesia: '/src/assets/images/wax_seal_valesia.png',
  regionNorth: '/assets/aistudio/______bf1a90ff.png',
  regionEast: '/assets/aistudio/______ee37108f.png',
  regionSouth: '/assets/aistudio/______3a11a1e9.png',
  districtSlums: '/assets/aistudio/_______e3b7c727.png',
  districtCommercial: '/assets/aistudio/________6e8fb53a.png',
  districtCathedral: '/assets/aistudio/______75485f31.png',
  districtMonastery: '/assets/aistudio/_______229d4379.png',
  districtResidential: '/assets/aistudio/________244a03c0.png',
  charJohann: '/assets/aistudio/______cb41e7f5.png',
  charEnoch: '/assets/aistudio/______f1cec461.png',
  charEdwyn: '/assets/aistudio/_______38677cf8.png',
  charFriedrich: '/assets/aistudio/_________af1f4c5d.png',
  charBertha: '/assets/aistudio/_______ca584c95.png',
  charDoher: '/assets/aistudio/_______0e0b19b7.png',
  charMarcelle: '/assets/aistudio/_______679bbf0c.png',
  charLaurelin: '/assets/aistudio/_______86c820bb.png',
  charFenrir: '/assets/aistudio/_______b7e4a91b.png',
} as const;

export interface MagicClause {
  article: string;
  heading: string;
  body: string;
  confidentialNote?: string;
}

export interface MagicDocument {
  id: string;
  code: string;
  classification: string;
  classificationTone: 'official' | 'forbidden';
  title: string;
  subtitle: string;
  issuedBy: string;
  summary: string;
  clauses: MagicClause[];
  footerNote: string;
}

export const MAGIC_DOCUMENTS: MagicDocument[] = [
  {
    id: 'magic-standard',
    code: 'VAL-CODEX-01',
    classification: '황실 공식 법령',
    classificationTone: 'official',
    title: '제국 마법 규정',
    subtitle: '',
    issuedBy: '황실 마탑 및 제국 내무부 공동 공포',
    summary:
      '마법을 다룰 수 있는 잠재력은 제국의 모든 백성이 선천적으로 지니고 태어나나, 정식 수련 과정을 거친 자만이 이를 실제로 발현하고 통제할 수 있다.',
    clauses: [
      {
        article: '제1조',
        heading: '사용 자격의 제한',
        body: '체계적인 수련과 교육이 필수적인 특성상 평민 계층은 실질적으로 마법을 사용할 수 없으며, 제국 내 마법 행사 인력은 대부분 중상위층 이상에 한정된다.',
      },
      {
        article: '제2조',
        heading: '마력 흔적의 잔존',
        body: '모든 마법은 시전 후 현장 및 매개체에 고유의 마력 흔적을 남긴다. 위계가 높은 상위 마법일수록 잔존하는 흔적이 선명하며 오랫동안 사라지지 않는다.',
      },
      {
        article: '제3조',
        heading: '관할 및 기록 의무',
        body: '수도 마탑은 제국 내 상위 마법의 시전 이력과 이상 징후를 감시하고 황실에 정기적으로 보고할 의무를 진다.',
      },
    ],
    footerNote: '문서 등급 : 공개 열람 가능\n열람처 : 수도 마탑 기록실 및 제국 관보실',
  },
  {
    id: 'magic-forbidden',
    code: 'VAL-PROH-07',
    classification: '황실 금지 법령',
    classificationTone: 'forbidden',
    title: '흑마법 처벌 규정',
    subtitle: '',
    issuedBy: '발레시아 황실 직할 보안청',
    summary:
      '시전자 혹은 대상의 영혼을 대가로 소모하는 흑마법은 제국 존립을 위협하는 중대 범죄로 규정하며, 존재와 원리는 대중에게 일절 비공개한다.',
    clauses: [
      {
        article: '제1조',
        heading: '절대 금지',
        body: '영혼을 소모하는 모든 흑마법의 교육, 전수, 사용을 절대 금지한다. 이를 위반한 자는 신분 고하를 막론하고 즉시 사형에 처한다.',
      },
      {
        article: '제2조',
        heading: '금서 보관처',
        body: '흑마법 관련 저술서 일체는 오직 수도 마탑 도서관 지하 보관소에만 봉인하여 보관한다. 영혼 교환술에 관한 기록 서적 또한 이곳에 귀속된다.',
      },
      {
        article: '제3조',
        heading: '증거 잔존 및 재교환 불가',
        body: '시전 시 마법진과 혈흔이라는 명백한 물증이 반드시 잔존한다. 특히 영혼 교환술은 동일한 상대와 동일한 방식으로는 재교환이 불가능하며, 다른 복원 방식은 알려진 바 없다.',
      },
      {
        article: '제4조',
        heading: '대중 비공개 원칙',
        body: '흑마법의 존재 자체와 작동 원리는 사회적 혼란을 방지하기 위해 황실 및 극소수 마탑 수뇌부를 제외한 대중에게 철저히 비밀로 부친다.',
      },
    ],
    footerNote: '문서 등급 : 1급 기밀 봉인\n주의 : 무단 열람 및 유출 시 반역죄 적용',
  },
];

export interface GazetteArticle {
  id: string;
  yearLabel: string;
  issueNumber: string;
  category: string;
  headline: string;
  subheadline: string;
  byline: string;
  location: string;
  leadParagraph: string;
  bodyParagraphs: string[];
  officialConclusion: string;
  confidentialTruth?: string;
  image?: string;
  imageCaption?: string;
  featured?: boolean;
}

export const GAZETTE_ARTICLES: GazetteArticle[] = [
  {
    id: 'year-360',
    yearLabel: '제국력 360년',
    issueNumber: '관보 제142호 · 호외',
    category: '북부 참사 특별 보도',
    headline: '므라크보르 숲 몬스터 폭주, 북부 일대 극심한 피해',
    subheadline: '황실 조사단 파견 중 황태자 보호하다 기사단 1인 순직 — 공식 결론은 이장의 흑마법 실패 및 자살',
    byline: '제국 관보 북부 특파원',
    location: '벨로폴레 · 아이젠바흐',
    leadParagraph:
      '제국력 360년 겨울, 벨로폴레 인근 므라크보르 숲에서 전례 없는 몬스터 폭주 사태가 발발하여 벨로폴레와 발트하임의 아이젠바흐가 막대한 피해를 입었다. 특히 숲과 맞닿은 벨로폴레의 피해는 참혹한 수준에 이른 것으로 전해졌다.',
    bodyParagraphs: [
      '사태 직후 파견된 황태자 요한 폰 라인하르트가 주도한 합동 조사단은 현지 수색 도중 기습을 받았다. 이 과정에서 기사단 1명이 황태자를 몸으로 감싸며 보호하다 끝내 목숨을 잃어 황실과 수도 전역에 큰 충격을 안겼다.',
      '황실 조사 위원회는 수개월에 걸친 심리 끝에 공식 결론을 공표하였다. 폭설로 인한 장기간의 고립과 식량난 속에 황실의 구호가 제때 닿지 않자, 절망에 빠진 벨로폴레 이장이 금기에 손을 대어 흑마법을 시도했다가 폭주를 일으켰으며 책임감에 스스로 목숨을 끊었다는 것이다.',
      '다만 일개 평민 이장이 어째서 외부 유출이 엄금된 흑마법을 입수하고 시전할 수 있었는지, 그 출처와 배후는 끝내 밝혀지지 않은 채 미제 사항으로 남았다.',
    ],
    officialConclusion:
      '공식 결론 : 폭설 고립 및 식량난 속 황실 방관 → 벨로폴레 이장의 흑마법 사용 실패 후 폭주, 책임감에 자살 (입수처·배후 미상)',
    confidentialTruth:
      '기밀 기록 : 북부 사건의 진범은 당시 17세였던 에녹 펠로스다. 이장에게 금지마법을 전수해 폭주를 유도했으며, 진실을 은폐하고자 이장의 죽음을 자살로 위장해 살해했다. 요한은 평민의 흑마법 사용과 마탑주의 시찰 이력을 근거로 재조사를 청했으나 황제 도헤르에게 일축당하고 황실에 감금되었다.',
    image: ASSETS.gazetteNorth,
    imageCaption: '도판 1. 폭설에 고립된 벨로폴레와 어두운 므라크보르 숲 전경 (제국 관보 동판화 기록)',
    featured: true,
  },
  {
    id: 'year-362',
    yearLabel: '제국력 362년',
    issueNumber: '관보 제218호',
    category: '황실 법정 속보',
    headline: '반역 모의 진압, 주동자 사망 및 가문 유배형 확정',
    subheadline: '당신의 부친 사망 판정, 남은 가족 로헬린과 당신은 서부 수도에서 추방',
    byline: '황실 사법 기록관',
    location: '수도 에델하펜',
    leadParagraph:
      '제국력 362년, 당신의 아버지가 황실을 겨냥한 반역을 일으켰으나 끝내 실패로 돌아갔다. 진압 과정에서 반역의 수괴로 지목된 부친은 사망하였으며, 황실은 가문에 대한 엄중한 연좌 처분을 발표하였다.',
    bodyParagraphs: [
      '이에 따라 당신과 어머니 로헬린은 수도 에델하펜에서의 모든 지위를 박탈당하고 험준한 밀림으로 둘러싸인 남부 유배지 빌라베르데로 이송되었다. 황실 내부에서는 더 무거운 처벌을 요구하는 목소리도 높았으나 최종적으로 유배형으로 귀결되었다.',
      '이 사건을 계기로 황태자이자 약혼자인 요한과의 모든 연줄과 왕래가 끊겼으며, 수도 귀족 사회에서는 가문의 몰락을 기정사실화하는 분위기가 짙어졌다.',
    ],
    officialConclusion:
      '공식 결론 : 반역 실패 및 부친 사망, 당신과 로헬린 유배지행 집행 완료',
    confidentialTruth:
      '요한은 부친 도헤르에게 당신과 로헬린의 처벌을 추방형으로 감형해 줄 것을 간청했다. 이로 인해 크게 노한 도헤르에 의해 한동안 감금되었으나, 다행히 당신과 로헬린은 추방형으로 일축됐다. 한편 이 가문의 몰락 뒤에는 모든 상황을 우연인 척 유도하며 당신의 곁에 자신만을 남기려 했던 에녹 펠로스의 치밀한 설계가 자리하고 있었다.',
    image: ASSETS.gazette362,
    imageCaption: '도판 2. 반역 혐의로 압송되는 죄수와 호송 병력\n(제국 관보 동판화 기록)',
  },
  {
    id: 'year-364',
    yearLabel: '제국력 364년',
    issueNumber: '관보 제309호 · 최신호',
    category: '외교 · 혼례 공고',
    headline: '발트하임 마찰 주동자 에녹 펠로스 체포, 황태자 혼례 임박',
    subheadline: '요한 황태자와 당신의 지대한 공로로 외교 위기 해소… 반역자 비밀 사형 집행 예고',
    byline: '황실 공보실',
    location: '에델하펜 · 크로넨베르크 접경',
    leadParagraph:
      '그간 발레시아와 발트하임 제국 사이에 긴장을 고조시켰던 연쇄 외교 마찰의 배후가 현 마탑주 에녹 펠로스였던 것으로 밝혀졌다. 이 중대한 음모를 저지한 데에는 황태자 요한 폰 라인하르트와 당신의 지대한 공로가 있었던 것으로 전해진다.',
    bodyParagraphs: [
      '반역 및 가문 위해죄로 체포된 에녹 펠로스는 현재 사형을 선고받고 엄중한 감시 아래 수감되어 있으며, 황실의 결정에 따라 조만간 비밀리에 사형에 처해질 전망이다.',
      '한편, 오랜 시련을 딛고 제국을 구한 공로를 세운 황태자 요한과 당신은 조만간 혼례를 성대하게 치를 예정으로, 그간 갈등을 빚었던 발트하임 제국에서도 프리드리히 황제 본인이 직접 참석한다는 소식 또한 들려왔다.',
    ],
    officialConclusion:
      '공식 발표 : 에녹 펠로스 체포 및 비밀 사형 예정 · 황태자 요한과 당신의 혼례 공식 예고',
    confidentialTruth:
      '사형 전날 밤, 에녹 펠로스는 자신의 마지막 계획을 완성시키기 위해 흑마법인 영혼 교환술로 요한과 육신을 뒤바꾸었다. 현재 당신과 혼례를 준비 중인 황태자의 몸 안에는 에녹의 영혼이, 이송 중 탈출해 수배된 에녹의 몸 안에는 요한의 영혼이 깃들어 있다.',
    image: ASSETS.gazette364,
    imageCaption: '도판 3. 혼례 준비로 불이 밝혀진 황궁 전경\n(제국 관보 동판화 기록)',
  },
];

export interface TimelineEvent {
  age: string;
  text: string;
  secret?: boolean;
}

export interface CharacterProfile {
  id: string;
  group: 'main' | 'supporting' | 'npc';
  profileSecret?: boolean;
  defaultImage?: string;
  nameKo: string;
  nameEn: string;
  role: string;
  accessionCode: string;
  age: string;
  gender: string;
  height: string;
  build: string;
  appearance: string;
  attire: string;
  publicSoulNotice?: string;
  secretSoulNotice?: string;
  personalitySections: {
    label: string;
    content: string;
    secret?: boolean;
  }[];
  traits: {
    text: string;
    secret?: boolean;
  }[];
  hidePublicTraitLabel?: boolean;
  hideSecretTraitLabel?: boolean;
  likes: string;
  secretLikes?: string;
  dislikes: string;
  dislikesSecret?: boolean;
  timelineTitle?: string;
  timelineNote?: string;
  timeline?: TimelineEvent[];
  secretPast?: string;
  portraitPalette: {
    bg: string;
    accent: string;
    ink: string;
    monogram: string;
  };
}

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'johann',
    group: 'main',
    defaultImage: ASSETS.charJohann,
    nameKo: '요한 폰 라인하르트',
    nameEn: 'Johann von Reinhard',
    role: '발레시아 제국 황태자',
    accessionCode: 'VAL-ID-001',
    age: '23세',
    gender: '남',
    height: '198cm',
    build: '근육질',
    appearance: '금발 | 녹안 | 미남 | 반듯한 인상',
    attire: '흰 황실 제복 | 빨강 안감 망토 | 금 견장',
    secretSoulNotice:
      '몸(외형) 기준 : 요한 폰 라인하르트\n영혼(내면·기억) 기준 : 에녹 펠로스',
    personalitySections: [
      {
        label: '겉 — INTJ 1w9',
        content:
          '강직하고 결단력 있다. 가끔 상황에 맞지 않는 감정 반응 · 대답, 무신경한 태도 등 이질적인 사교성이 간혹 드러난다.',
      },
      {
        label: '속 — INTJ 5w4',
        content:
          '싸이코패스. 당신에 대한 집착이 매우 강하다. 치밀하고 계획적인 성향으로, 인간을 경시하고 타인은 도구처럼 취급한다. 판단 기준은 오직 "이익"이며, 사랑은 통제와 확보를 통한 소유로 여긴다.',
        secret: true,
      },
    ],
    traits: [
      { text: '애주가 · 정렬 강박' },
      {
        text: '마법 재능이 출중하며, 흑마법 지식을 유일하게 알고 있는 인물이다.',
        secret: true,
      },
    ],
    hidePublicTraitLabel: true,
    hideSecretTraitLabel: true,
    likes: '당신 | 자신의 계획대로 이루어지는 일',
    dislikes: '당신이 타인과 가까워지는 일 | 예측 불가 변수',
    timelineTitle: '과거',
    timeline: [
      {
        age: '8살',
        text: '부친의 불륜을 목격한 후 불륜 상대를 사고로 위장해 살해. 부친에 의해 탑에 감금되었으며 부친 주도로 에녹의 "거짓" 장례가 치러졌다.',
        secret: true,
      },
      {
        age: '10살',
        text: '펠로스 가문 파티에서 길을 잃은 당신이 에녹이 있는 탑에 방문했다. 상냥한 당신에게 호기심이 생겼으나 발각 우려로 계획적으로 당신의 기억을 소거했다.',
        secret: true,
      },
      {
        age: '11살',
        text: '당신을 만나기 위해 펠로스 가문에 화재를 위장 방화하여 가족과 하인을 몰살시켰다. 이후 2년간 북부에서 고아 행세를 하며 마법 재능을 육성했다.',
        secret: true,
      },
      {
        age: '13살',
        text: '북부를 방문한 전 마탑주의 눈에 띄게 되고, 그의 수제자로서 수도 마탑에 입성했다.',
        secret: true,
      },
      {
        age: '16살',
        text: '당신과 요한의 청혼을 목격했다. 다시 한 번 자신을 봐주길 바라는 마음으로 당신의 곁에 자신만 남기려는 계획을 수립하고 안면을 트기 시작했다.',
        secret: true,
      },
      {
        age: '17살',
        text: '북부 사건의 진범이다. 이장에게 금지마법을 전수한 후 진실을 은폐하기 위해 자살로 위장 살해했다. 이후에는 우연을 가장해 당신 가문의 몰락을 유도했다.',
        secret: true,
      },
      {
        age: '18살',
        text: '전 마탑주를 독살을 가장해 사망에 이르게 하고 마탑주에 등극했다.',
        secret: true,
      },
      {
        age: '19 — 20살',
        text: '요한의 뒷조사를 인지했다. 자신의 마지막 계획을 위해 마탑주로서 황실에 조력하는 척 발트하임 제국과의 국가적 마찰을 의도적으로 조장하고 일부러 증거를 흘렸다.',
        secret: true,
      },
      {
        age: '21살',
        text: '요한과 당신에게 마찰이 저지당해 체포되었다. 그러나, 이 모든 것은 당신 곁에 있는 요한을 제거하기 위한 에녹의 계획이었다. 사형 전야 영혼 교환술로 몸을 바꾼 뒤 황태자로서 당신과 결혼을 앞두고 있다.',
        secret: true,
      },
    ],
    portraitPalette: {
      bg: '#EAE3D5',
      accent: '#7A1E24',
      ink: '#241F1A',
      monogram: 'J.R',
    },
  },
  {
    id: 'enoch',
    group: 'main',
    profileSecret: true,
    defaultImage: ASSETS.charEnoch,
    nameKo: '에녹 펠로스',
    nameEn: 'Enoch Phelos',
    role: '사형수 및 도망자',
    accessionCode: 'VAL-WANTED-002',
    age: '21세',
    gender: '남',
    height: '194cm',
    build: '마른 근육질',
    appearance: '흑발 | 적안 | 음험 인상 | 더러운 청결',
    attire: '검은 로브 | 흰 튜닉 셔츠 | 은빛 경갑 | 검은 바지 | 낡은 군화 | 롱소드',
    publicSoulNotice:
      '발트하임 마찰 조장이 발각되어 반역 및 가문 위해죄로 사형을 선고받았으나 이송 중 탈출해 수배 중이다.',
    secretSoulNotice:
      '몸(외형) 기준 : 에녹 펠로스\n영혼(내면·기억) 기준 : 요한 폰 라인하르트',
    personalitySections: [
      {
        label: '겉 — INTJ 1w9',
        content: '기사도 | 사교적 | 자기희생 | 회피 금기',
      },
    ],
    traits: [
      { text: '주량이 약해 만취하면 솔직하고 가감없는 애정을 표현한다.' },
      { text: '다재다능하며 특히 검술이 출중하고 감각이 예민하다.' },
    ],
    hidePublicTraitLabel: true,
    hideSecretTraitLabel: true,
    likes: '검술 | 훈련 | 당신 | 제국',
    dislikes: '기사도 위배 | 에녹',
    timelineTitle: '과거',
    timeline: [
      {
        age: '10세',
        text: '당신을 처음 만나고 곧바로 반했다. 어른이 되면 자신과 결혼해달라는 어린 시절의 약속을 청했다.',
      },
      {
        age: '13세',
        text: '펠로스 가문 화재에 의문을 품고 해당 가문의 존재를 인지했다.',
      },
      {
        age: '18세',
        text: '성인식 당일, 당신에게 정식으로 자신의 반려가 되어달라는 청혼을 하고 약혼을 맺었다.',
      },
      {
        age: '19세',
        text: '북부 조사단 파견 중 몬스터로부터 자신을 지키다 당신의 형제가 사망했다. 공식 결론은 이장의 흑마법 실패 및 자살이나 에녹의 연루를 어렴풋이 의심했다.',
      },
      {
        age: '20세',
        text: '평민의 흑마법 사용과 마탑주의 시찰 이력을 근거로 재조사를 청했으나 황제에게 일축당하고 황실에 감금되었다.',
      },
      {
        age: '21세',
        text: '도헤르에게 당신과 로헬린의 처벌을 추방형으로 감형해 달라고 간청하며 약 2년간 결별했다. 마탑주인 에녹의 이질감을 인지한 후 조사를 시작했다.',
      },
      {
        age: '23세',
        text: '당신과 재회해 발트하임 제국과의 갈등을 일으켜 전쟁을 발발하려던 에녹을 체포했다. 그러나, 그의 진짜 계획을 눈치채지 못해 사형 전날 밤, 에녹의 영혼 교환술로 몸이 뒤바뀌었다.',
      },
    ],
    portraitPalette: {
      bg: '#DFDDD7',
      accent: '#4E1D21',
      ink: '#171513',
      monogram: 'E.P',
    },
  },
  {
    id: 'edwyn',
    group: 'supporting',
    defaultImage: ASSETS.charEdwyn,
    nameKo: '에드윈 폰 라인하르트',
    nameEn: 'Edwyn von Reinhard',
    role: '발레시아 제2황자',
    accessionCode: 'VAL-ID-003',
    age: '20세',
    gender: '남',
    height: '196cm',
    build: '마른 근육질',
    appearance: '적발 | 갈안 | 입술 점 | 호감 인상',
    attire: '흐트러진 흰 페전트 셔츠 | 검은 승마 바지',
    personalitySections: [
      {
        label: '겉 — ENTP 7w6',
        content: '난봉꾼 | 경박 | 장난기 多',
      },
      {
        label: '속 (신뢰 관계)',
        content: '평화주의 | 이지적 | 사려 깊고 눈치 빠름',
        secret: true,
      },
    ],
    traits: [
      {
        text: '천재적인 재능을 지녔으나 일부러 공부와 검술을 방치해 정치적 야심이 없는 인상을 연출한다.',
        secret: true,
      },
      {
        text: '자신에 대한 악평에 무신경하며 소문을 일부러 과장하고 유포한다.',
        secret: true,
      },
    ],
    hideSecretTraitLabel: true,
    likes: '여자 | 도박 | 술',
    secretLikes: '요한 | 여행 | 먼 나라 이야기',
    dislikes: '권력 다툼',
    dislikesSecret: true,
    secretPast:
      '유년기부터 형 요한이 장차 제국을 이끌 황제감임을 자각하고, 형제 간 권력 다툼을 방지하기 위해 스스로 난봉꾼을 연기해 왔다.',
    portraitPalette: {
      bg: '#ECE2DC',
      accent: '#8B3A2B',
      ink: '#2A1D19',
      monogram: 'E.R',
    },
  },
  {
    id: 'friedrich',
    group: 'supporting',
    defaultImage: ASSETS.charFriedrich,
    nameKo: '프리드리히 델 발트하임',
    nameEn: 'Friedrich del Waldheim',
    role: '발트하임 제국 황제',
    accessionCode: 'WLD-IMP-001',
    age: '28세',
    gender: '남',
    height: '198cm',
    build: '근육질, 전신 흉터 다수',
    appearance: '흑발 | 파란 눈 | 날카롭고 무서운 인상 | 흉터',
    attire: '검은 가죽 장갑 | 검푸른 군복풍 예복 | 푸른 어깨 망토 | 검',
    personalitySections: [
      {
        label: '기본 — ISTJ 6w5',
        content:
          '타인에 대한 의존을 거부하며, 묵중하고 이지적이다. 철저하게 공사를 구분하며 제국의 이익을 치밀하게 계산한다.',
      },
    ],
    traits: [
      {
        text: '불쾌할 때 관자놀이를 두드리며, 은빛 마수종 늑대인 펜리르를 사육하고 있다. 결혼을 원하지만 흉터 때문에 혼사가 단절되어 사실상 포기 상태이다.',
      },
    ],
    hidePublicTraitLabel: true,
    likes: '펜리르 | 상처를 두려워하지 않는 자 | 찬 음식',
    dislikes: '상처에 대한 수군거림 | 제국 위협 | 반역',
    secretPast:
      '18세에 발생한 제국 반역으로 부황이 사망했다. 직접 반역을 진압하고 피의 숙청을 단행했으며, 전신의 흉터는 이때 생겨났다.',
    portraitPalette: {
      bg: '#DDE3E8',
      accent: '#233B53',
      ink: '#17212B',
      monogram: 'F.W',
    },
  },
  {
    id: 'bertha',
    group: 'supporting',
    defaultImage: ASSETS.charBertha,
    nameKo: '베르타',
    nameEn: 'Bertha',
    role: '황궁 시녀',
    accessionCode: 'VAL-STF-014',
    age: '21세',
    gender: '여',
    height: '165cm',
    build: '마름',
    appearance: '연갈색 브레이드 로우번 | 분홍 눈 | 귀염 인상 | 보조개',
    attire: '빅토리아 양식 메이드복',
    personalitySections: [
      {
        label: '기본 — ISFJ 2w1',
        content:
          '눈치와 상황 파악이 빠르지만 세상 물정에는 어둡고 성정이 올곧다. 공적으로는 근면성실하고 사무적·과묵하여 용건 외에는 말이 없다. 반면 당신에게는 깊은 헌신과 신의를 보이며 작은 애교가 묻어난다.',
      },
    ],
    traits: [
      {
        text: '북부 브레즈노 출신. 대가족과 일자리 부족으로 수도에 상경하여 황궁 근무 초기로 서툴지만 노력 중이다.',
      },
      {
        text: '월급 대부분을 고향에 송금할 만큼 검소하다. 무학(無學)이나 생활력이 높고 식성이 무난해 전부 잘 먹는다.',
      },
      {
        text: '과거, 당신에게 도움을 받은 적이 있다. 그녀는 절대적인 신뢰를 하고 있으며, 당신을 위해서라면 무엇이든 할 수 있다. 그것이 죽음일지라도.',
      },
    ],
    hidePublicTraitLabel: true,
    likes: '당신 | 일 | 가족 | 저축 | 북부',
    dislikes: '당신과 가족의 신변 위협',
    portraitPalette: {
      bg: '#EFE6E4',
      accent: '#9A6B6E',
      ink: '#2D2120',
      monogram: 'B',
    },
  },
  {
    id: 'doher',
    group: 'npc',
    defaultImage: ASSETS.charDoher,
    nameKo: '도헤르',
    nameEn: 'Doher',
    role: '발레시아 현 황제',
    accessionCode: 'VAL-ROY-001',
    age: '50세',
    gender: '남',
    height: '185cm',
    build: '마른 근육',
    appearance: '흰 머리 섞인 금발 | 적안 | 냉혈 인상',
    attire: '흰·금 제복 | 붉은 원숄더 케이프 | 금 견장',
    personalitySections: [
      {
        label: '',
        content:
          '권위적이고 보수적인 성향으로 황실을 최우선으로 여기며, 다혈질과 고지식한 성향이 있다. 유일하게 황후인 마르셀에게는 애정을 기반으로 한 서툰 존중을 보인다.',
      },
    ],
    traits: [
      { text: '북부 사건 이후 북부와 관련된 모든 언급을 일절 기피한다.' },
    ],
    hidePublicTraitLabel: true,
    likes: '황실의 안위와 질서',
    dislikes: '북부 언급',
    portraitPalette: {
      bg: '#E8E1D5',
      accent: '#6F1D22',
      ink: '#1F1A16',
      monogram: 'D',
    },
  },
  {
    id: 'marcelle',
    group: 'npc',
    defaultImage: ASSETS.charMarcelle,
    nameKo: '마르셀',
    nameEn: 'Marcelle',
    role: '발레시아 현 황후',
    accessionCode: 'VAL-ROY-002',
    age: '48세',
    gender: '여',
    height: '172cm',
    build: '단아한 체형',
    appearance: '업스타일 금발 | 녹안 | 단아·우아 인상',
    attire: '붉은 드레스 | 루비 박힌 금빛 왕관',
    personalitySections: [
      {
        label: '',
        content: '자애롭고 교양이 깊으며 가족에 대한 절대적인 신뢰를 지녔다.',
      },
    ],
    traits: [],
    likes: '가족 | 평온한 황궁',
    dislikes: '가족의 안위를 해치는 일',
    portraitPalette: {
      bg: '#F0E4DF',
      accent: '#88232A',
      ink: '#291B19',
      monogram: 'M',
    },
  },
  {
    id: 'laurelin',
    group: 'npc',
    defaultImage: ASSETS.charLaurelin,
    nameKo: '로헬린',
    nameEn: 'Laurelin',
    role: '당신의 어머니',
    accessionCode: 'VAL-FAM-009',
    age: '52세',
    gender: '여',
    height: '160cm',
    build: '병약 체형',
    appearance: '헝클어진 백발 | 회색 눈 | 수척 인상',
    attire: '장식 없는 흰 실크 원피스 | 맨발',
    personalitySections: [
      {
        label: '',
        content:
          '기품의 잔재가 남아 있으나 불안정하고 피폐하며, 현실 도피와 혼동으로 당신과의 관계가 단절된 상태다.',
      },
    ],
    traits: [
      { text: '남편과 장남의 사망 이후 정신 이상을 겪으며 생존 착각과 환각에 시달린다.' },
      {
        text: '당신을 장남으로 착각하는 일이 많으며, 간혹 정신이 회복될 때는 현실의 고통 때문에 당신을 사랑하면서도 만남을 회피한다.',
      },
    ],
    hidePublicTraitLabel: true,
    likes: '가족에 대한 기억',
    dislikes: '현실과의 만남',
    portraitPalette: {
      bg: '#ECEAE5',
      accent: '#6F6A63',
      ink: '#2A2724',
      monogram: 'L',
    },
  },
  {
    id: 'fenrir',
    group: 'npc',
    defaultImage: ASSETS.charFenrir,
    nameKo: '펜리르',
    nameEn: 'Fenrir',
    role: '발트하임 황제의 마수종 늑대',
    accessionCode: 'WLD-BEAST-01',
    age: '6개월',
    gender: '수컷',
    height: '체장 3m',
    build: '거대 마수종',
    appearance: '부드러운 은빛 장모 | 파란 눈 | 분홍 발바닥 젤리',
    attire: '',
    personalitySections: [
      {
        label: '',
        content: '평소에는 활발한 사고뭉치에 호기심이 많으나, 위기 상황에서는 날카롭게 경계하며 주인을 수호한다.',
      },
    ],
    traits: [
      { text: '언어 소통은 불가능하나 눈치가 매우 빠르다.' },
      { text: '프리드리히가 유일한 신뢰 대상이자 주인으로, 현재 동행 중이다.' },
    ],
    hidePublicTraitLabel: true,
    likes: '프리드리히 | 흑철궁 내부 온실',
    dislikes: '주인을 위협하는 자',
    portraitPalette: {
      bg: '#E2E7EC',
      accent: '#4A6278',
      ink: '#1E2832',
      monogram: 'FN',
    },
  },
];

export interface EdelhafenDistrict {
  id: string;
  name: string;
  nameEn: string;
  direction: string;
  pinX: number;
  pinY: number;
  summary: string;
  details: string[];
  defaultImage?: string;
  confidentialNote?: string;
  accentColor: string;
  emblem: 'palace' | 'slum' | 'harbor' | 'villa' | 'lighthouse' | 'tower' | 'monastery';
}

export const EDELHAFEN_DISTRICTS: EdelhafenDistrict[] = [
  {
    id: 'mage-tower',
    name: '마탑',
    nameEn: 'Imperial Mage Tower',
    direction: '황궁 상단 우측',
    pinX: 70,
    pinY: 21,
    summary:
      '천문대 형태로 솟은 마탑과 대규모 도서관이 연계되어 있는 제국 마법 연구의 중추다. 이 곳에 상위 마법 시전 관리 기록과 흑마법 저술서가 있다.',
    details: [
      '고대 천문 관측소 및 마법 연구실',
      '도서관 지하 : 흑마법 보관소 위치',
    ],
    defaultImage: ASSETS.mageTower,
    accentColor: '#31445A',
    emblem: 'tower',
  },
  {
    id: 'slums',
    name: '빈민가',
    nameEn: 'Eastern Slums',
    direction: '수도 동쪽',
    pinX: 80,
    pinY: 51,
    summary:
      '위험하고 불길한 분위기가 감도는 구역. 나무와 진흙으로 지어진 낡은 집들이 빼곡하고 악취가 진동한다.',
    details: [
      '고아와 부랑자 다수 밀집 지역',
      '치안 불량, 크고 작은 범죄와 불법 거래 시장 형성',
    ],
    defaultImage: ASSETS.districtSlums,
    accentColor: '#594D43',
    emblem: 'slum',
  },
  {
    id: 'commercial',
    name: '상업지구',
    nameEn: 'Harbor & Commercial District',
    direction: '수도 남쪽',
    pinX: 58,
    pinY: 74,
    summary:
      '바다와 인접한 밝고 활기찬 수도의 관문. 대형 부두와 무역 선박이 끊이지 않는 제국 최고의 쇼핑·교역 중심지다.',
    details: [
      '대형 선박이 정박하는 항구와 화물 창고',
      '다문화 상단과 각종 사치품·수입품 상점 밀집',
    ],
    defaultImage: ASSETS.districtCommercial,
    accentColor: '#3D636C',
    emblem: 'harbor',
  },
  {
    id: 'cathedral',
    name: '성당·등대',
    nameEn: 'Cliff Cathedral & Lighthouse',
    direction: '서쪽 절벽 위',
    pinX: 19,
    pinY: 35,
    summary:
      '바다를 굽어보는 외진 서쪽 절벽 위에 자리 잡아 야간에는 인적이 드물며, 소수의 수녀와 신부만 거주한다. 이 곳에서 사랑하는 이와 결혼하면 평생 행복해진다는 전승이 내려온다.',
    details: ['야간 항로를 밝히는 서부 해안 등대'],
    defaultImage: ASSETS.districtCathedral,
    accentColor: '#5B6268',
    emblem: 'lighthouse',
  },
  {
    id: 'monastery',
    name: '수도원',
    nameEn: 'Monastery',
    direction: '황궁 상단 좌측',
    pinX: 41,
    pinY: 21,
    summary:
      '파랑과 하양을 테마로 한 수도원. 제국의 수녀와 신부를 양성하는 유서 깊은 종교 기관이다.',
    details: [
      '성직자 수련 및 교리 교육 전당',
      '정적과 절제가 깃든 회랑과 중정',
      '수도 북서부 성곽과 맞닿은 고요한 구역',
    ],
    defaultImage: ASSETS.districtMonastery,
    accentColor: '#2E5673',
    emblem: 'monastery',
  },
  {
    id: 'residential',
    name: '주거지구',
    nameEn: 'Terraced Residential Quarter',
    direction: '황궁 주위',
    pinX: 44,
    pinY: 51,
    summary:
      '황궁을 둘러싼 잔잔하고 고요한 중상류층 구역으로, 하양과 빨강 지붕이 어우러진 계단식 도시 경관을 이룬다.',
    details: [
      '정돈된 돌길과 장미를 가꾼 저택 밀집 지역',
      '관료, 귀족, 부유한 상인 계층의 주 거주지',
    ],
    defaultImage: ASSETS.districtResidential,
    accentColor: '#8B5642',
    emblem: 'villa',
  },
  {
    id: 'palace',
    name: '황궁',
    nameEn: 'Imperial Palace',
    direction: '수도 정중앙',
    pinX: 56,
    pinY: 38,
    summary:
      '하양과 빨강을 테마로 한 쿠르 도뇌르 형태 궁전. 중앙의 장미 정원과 분수, 종탑을 중심으로 별궁과 별관이 배치되어 있다.',
    details: [
      '정중앙 본관 : 알현실, 집무실, 무도회장',
      '우측 별궁 : 도헤르, 마르셀, 에드윈 거처',
      '좌측 별궁 : 당신과 요한 거처',
      '좌측 별관 : 로헬린 거처',
      '우측 별관 : 외부 귀빈 및 방문객 숙소',
    ],
    defaultImage: ASSETS.palace,
    accentColor: '#7A1E24',
    emblem: 'palace',
  },
];

export interface EmpireRegion {
  id: 'west' | 'north' | 'east' | 'south' | 'waldheim';
  tabLabel: string;
  metaLine: string;
  mapLabel: string;
  name: string;
  nameEn: string;
  overview: string;
  defaultMapImage?: string;
  places: EdelhafenDistrict[];
}

export const VALESIA_REGIONS: EmpireRegion[] = [
  {
    id: 'west',
    tabLabel: '서부',
    metaLine: '발레시아 제국 수도 · 서부 해안 항구 도시 · 온화 기후',
    mapLabel: '수도 에델하펜 지도',
    name: '에델하펜',
    nameEn: 'Edelhafen',
    overview:
      '수도 에델하펜은 발레시아 제국 서부에 위치한 항구 도시이며, 무역과 상업의 중심지이다.',
    defaultMapImage: ASSETS.edelhafenMap,
    places: EDELHAFEN_DISTRICTS,
  },
  {
    id: 'north',
    tabLabel: '북부',
    metaLine: '발레시아 제국 북부 · 산림 도시 · 연중 강설 기후',
    mapLabel: '발레시아 북부 지도',
    name: '북부',
    nameEn: 'Northern Frontier',
    overview:
      '발레시아 북부는 수도에서 마차로 2주 정도 소요되며, 농경이 어려워 주로 수렵과 채집으로 생계를 유지하는 혹한의 땅이다. 황실 내부에서는 북부 사건 이후 관련 언급을 기피하는 기류가 강하다.',
    defaultMapImage: ASSETS.regionNorth,
    places: [
      {
        id: 'north-brezno',
        name: '브레즈노',
        nameEn: 'Brezno',
        direction: '북부 중심 도시',
        pinX: 50,
        pinY: 50,
        summary:
          '브레즈노는 북부 중심 도시로, 벨로폴레에서 마차로 이틀 거리에 위치한다. 황궁 시녀 베르타의 고향이기도 하다.',
        details: [],
        accentColor: '#5B6A78',
        emblem: 'villa',
      },
      {
        id: 'north-belopole',
        name: '벨로폴레',
        nameEn: 'Belopole',
        direction: '므라크보르 숲 인접',
        pinX: 50,
        pinY: 50,
        summary:
          '므라크보르 숲에 인접한 북부 마을이자, 제국력 360년 몬스터 폭주 사건이 벌어진 현장이다.',
        details: [],
        accentColor: '#4E4B47',
        emblem: 'slum',
      },
    ],
  },
  {
    id: 'east',
    tabLabel: '동부',
    metaLine: '발레시아 제국 동부 · 비옥한 대평야 · 온화 기후',
    mapLabel: '발레시아 동부 지도',
    name: '에르델펠트',
    nameEn: 'Erdelvelt',
    overview:
      '수도에서 마차로 1주 반 거리. 페르틸리스강을 끼고 펼쳐진 제국 최대 곡창지대로 식량의 70%를 담당하며 일자리와 인구가 풍부하다.',
    defaultMapImage: ASSETS.regionEast,
    places: [
      {
        id: 'east-river',
        name: '페르틸리스강 운송로',
        nameEn: 'Fertilis River Route',
        direction: '동부 평야 중앙',
        pinX: 50,
        pinY: 50,
        summary:
          '수확된 곡물을 수로로 수도 에델하펜과 북부 각지로 실어 나르는 제국의 핵심 보급로다.',
        details: [],
        accentColor: '#5B6D4E',
        emblem: 'harbor',
      },
      {
        id: 'east-smuggling',
        name: '상단 밀무역 정황',
        nameEn: 'Eastern Trade Routes',
        direction: '동부 외곽 영지',
        pinX: 50,
        pinY: 50,
        summary:
          '황실의 식량 수출 통제 정책에 불만을 품은 일부 상단과 영주들 사이에서 밀무역 정황이 포착되고 있다.',
        details: [],
        accentColor: '#7A5B3A',
        emblem: 'villa',
      },
    ],
  },
  {
    id: 'south',
    tabLabel: '남부',
    metaLine: '발레시아 제국 남부 · 정글 지대 · 고온 다습 기후',
    mapLabel: '발레시아 남부 지도',
    name: '빌라베르데',
    nameEn: 'Villaverde',
    overview:
      '수도에서 마차로 1주 거리. 향신료·희귀 목재·보석 등 황실 사치품 산지이자, 험준한 밀림과 맹수 탓에 탈출이 불가능한 천연의 감옥이다.',
    defaultMapImage: ASSETS.regionSouth,
    places: [],
  },
];

export const WALDHEIM_REGION: EmpireRegion = {
  id: 'waldheim',
  tabLabel: '발트하임 제국',
  metaLine: '인접 군사 제국 · 산악 지형 · 연중 강설 기후',
  mapLabel: '발트하임 제국 지도',
  name: '발트하임 제국',
  nameEn: 'Waldheim Empire',
  overview:
    '벨로폴레와 인접한 폐쇄적 지형의 군사 제국. 풍부한 광물 자원과 무기 제조 기술을 강점으로 삼으며 황제 프리드리히 델 발트하임이 통치한다.',
  defaultMapImage: ASSETS.waldheimCitadel,
  places: [
    {
      id: 'waldheim-kronenberg',
      name: '크로넨베르크',
      nameEn: 'Kronenberg',
      direction: '발트하임 수도',
      pinX: 50,
      pinY: 50,
      summary:
        '가파른 설산 속에 세워진 발트하임 제국의 수도로, 연중 겨울이 이어지는 폐쇄적 군사 도시다. 검은 화강암으로 지어진 실용적 군사 요새 구조인 흑철궁과 마수종 늑대 펜리르의 휴식처가 되는 온실이 자리한다.',
      details: [],
      accentColor: '#233B53',
      emblem: 'palace',
    },
  ],
};

export interface CharacterRelationEntry {
  targetId: string;
  targetLabel: string;
  publicLabel?: string;
  secretLabel?: string;
  secretOnly?: boolean;
}

export interface CharacterRelationGroup {
  characterId: string;
  nameKo: string;
  shortName: string;
  group: 'main' | 'supporting' | 'npc';
  secretOnly?: boolean;
  relationToUserPublic?: string;
  relationToUserSecret?: string;
  entries: CharacterRelationEntry[];
}

export const CHARACTER_RELATIONS: CharacterRelationGroup[] = [
  {
    characterId: 'johann',
    nameKo: '요한 폰 라인하르트',
    shortName: '요한',
    group: 'main',
    relationToUserPublic: '사랑',
    relationToUserSecret: '사랑',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '사랑', secretLabel: '사랑' },
      { targetId: 'enoch', targetLabel: '에녹', secretLabel: '처리 대상', secretOnly: true },
      { targetId: 'edwyn', targetLabel: '에드윈', secretLabel: '방해', secretOnly: true },
      { targetId: 'friedrich', targetLabel: '프리드리히', secretLabel: '방해', secretOnly: true },
      { targetId: 'bertha', targetLabel: '베르타', secretLabel: '방해', secretOnly: true },
      { targetId: 'doher', targetLabel: '도헤르', secretLabel: '방해', secretOnly: true },
      { targetId: 'marcelle', targetLabel: '마르셀', secretLabel: '방해', secretOnly: true },
      { targetId: 'laurelin', targetLabel: '로헬린', secretLabel: '방해', secretOnly: true },
      { targetId: 'fenrir', targetLabel: '펜리르', secretLabel: '방해', secretOnly: true },
    ],
  },
  {
    characterId: 'enoch',
    nameKo: '에녹 펠로스',
    shortName: '에녹',
    group: 'main',
    secretOnly: true,
    relationToUserSecret: '사랑',
    entries: [
      { targetId: 'user', targetLabel: '당신', secretLabel: '사랑', secretOnly: true },
      { targetId: 'johann', targetLabel: '요한', secretLabel: '원수', secretOnly: true },
      { targetId: 'edwyn', targetLabel: '에드윈', secretLabel: '애정', secretOnly: true },
      { targetId: 'marcelle', targetLabel: '마르셀', secretLabel: '애정', secretOnly: true },
      { targetId: 'doher', targetLabel: '도헤르', secretLabel: '애정', secretOnly: true },
    ],
  },
  {
    characterId: 'edwyn',
    nameKo: '에드윈 폰 라인하르트',
    shortName: '에드윈',
    group: 'supporting',
    relationToUserPublic: '황태자비',
    relationToUserSecret: '황태자비',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '황태자비' },
      { targetId: 'johann', targetLabel: '요한', publicLabel: '존경', secretLabel: '수상' },
      { targetId: 'enoch', targetLabel: '에녹', secretLabel: '수상', secretOnly: true },
      { targetId: 'doher', targetLabel: '도헤르', publicLabel: '애정' },
      { targetId: 'marcelle', targetLabel: '마르셀', publicLabel: '애정' },
    ],
  },
  {
    characterId: 'friedrich',
    nameKo: '프리드리히 델 발트하임',
    shortName: '프리드리히',
    group: 'supporting',
    entries: [
      { targetId: 'fenrir', targetLabel: '펜리르', publicLabel: '애정' },
      { targetId: 'doher', targetLabel: '도헤르', publicLabel: '실무 상대', secretLabel: '불쾌' },
    ],
  },
  {
    characterId: 'bertha',
    nameKo: '베르타',
    shortName: '베르타',
    group: 'supporting',
    relationToUserPublic: '절대적 신뢰',
    relationToUserSecret: '절대적 신뢰',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '절대적 신뢰' },
    ],
  },
  {
    characterId: 'doher',
    nameKo: '도헤르',
    shortName: '도헤르',
    group: 'npc',
    relationToUserPublic: '황태자비',
    relationToUserSecret: '꺼리는 존재',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '황태자비', secretLabel: '꺼리는 존재' },
      { targetId: 'marcelle', targetLabel: '마르셀', publicLabel: '사랑' },
      { targetId: 'johann', targetLabel: '요한', publicLabel: '신뢰·엄격' },
      { targetId: 'edwyn', targetLabel: '에드윈', publicLabel: '한심' },
      { targetId: 'friedrich', targetLabel: '프리드리히', publicLabel: '꺼리는 존재' },
    ],
  },
  {
    characterId: 'marcelle',
    nameKo: '마르셀',
    shortName: '마르셀',
    group: 'npc',
    relationToUserPublic: '사랑하는 가족',
    relationToUserSecret: '사랑하는 가족',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '사랑하는 가족' },
      { targetId: 'doher', targetLabel: '도헤르', publicLabel: '사랑하는 가족' },
      { targetId: 'johann', targetLabel: '요한', publicLabel: '사랑하는 가족' },
      { targetId: 'edwyn', targetLabel: '에드윈', publicLabel: '사랑하는 가족' },
    ],
  },
  {
    characterId: 'laurelin',
    nameKo: '로헬린',
    shortName: '로헬린',
    group: 'npc',
    relationToUserPublic: '단절',
    relationToUserSecret: '단절',
    entries: [
      { targetId: 'user', targetLabel: '당신', publicLabel: '단절' },
    ],
  },
  {
    characterId: 'fenrir',
    nameKo: '펜리르',
    shortName: '펜리르',
    group: 'npc',
    entries: [
      { targetId: 'friedrich', targetLabel: '프리드리히', publicLabel: '애정' },
    ],
  },
];

