import type { Translations } from './en';

export const ko: Translations = {
  meta: {
    title: '신과 함께하는 세상',
    description: '문화, 종교, 정치의 경계를 넘어서는 인류를 위한 비전 — 이형호 저.',
  },
  nav: {
    buy:    '책 구매',
    mission:'미션',
    song:   '주제곡',
    shop:   '굿즈',
    donate: '후원',
  },
  hero: {
    eyebrow:  '한 권의 책 · 하나의 미션 · 하나의 운동',
    lines:    ['하나의 세상,', '하나의 신,', '하나의 인류'],
    body:     '신과 함께하는 세상은 문화, 종교, 정치의 경계를 초월하여 신과 인간이 조화롭게 공존하는 삶을 위한 보편적 원칙을 제시합니다.',
    author:   '이형호 저',
    ctaBuy:   '책 구매하기',
    ctaDonate:'미션 후원하기',
    bookNote: '5가지 형식으로 구매 가능',
  },
  book: {
    heading:    '원하시는 형식을 선택하세요',
    subheading: '어디서든 구매 가능',
    cta:        '구매하기',
    formats: [
      { id: 'hardcover',  label: '양장본',         desc: '아름답게 제본된 하드커버.' },
      { id: 'paperback',  label: '페이퍼백',        desc: '휴대하기 편리한 보급판.' },
      { id: 'ebook',      label: '전자책 (Kindle)', desc: '모든 기기에서 즉시 접근.' },
      { id: 'audiobook',  label: '오디오북',        desc: '이동 중에도 청취 가능.' },
      { id: 'largePrint', label: '큰 글자판',       desc: '편안한 대형 활자.' },
    ],
  },
  mission: {
    eyebrow:   '미션',
    heading:   '모든 인류를 하나로 잇는 원칙',
    body:      '신과 함께하는 세상은 종교, 문화, 정치의 분열을 초월한 보편적 원칙에 기초한 비전을 제시합니다. 특정 종교를 전파하는 것이 아니라, 누구든 어디서든 받아들일 수 있는 의미와 목적, 평화의 틀을 제공하는 것이 목표입니다.',
    linkLabel: 'worldwithgod.org에서 더 알아보기',
    linkUrl:   'https://www.worldwithgod.org',
  },
  song: {
    eyebrow:    '주제곡',
    heading:    '미션의 소리',
    body:       '신과 함께하는 세상의 정신을 담은 주제곡을 들어보세요.',
    videoTitle: '신과 함께하는 세상 — 주제곡',
  },
  swag: {
    eyebrow: '메시지를 전파하세요',
    heading: '미션을 입으세요',
    body:    '신과 함께하는 세상의 원칙을 일상 속에서 이어가세요. 모든 구매는 미션을 지원합니다.',
    cta:     '지금 구매',
    items: [
      { id: 'tee',    label: '클래식 티셔츠' },
      { id: 'hoodie', label: '후드티'        },
      { id: 'mug',    label: '머그컵'        },
      { id: 'tote',   label: '토트백'        },
      { id: 'poster', label: '아트 포스터'   },
      { id: 'cap',    label: '캡 모자'       },
    ],
  },
  donate: {
    eyebrow: '미션 후원',
    heading: '이 원칙을 전 세계와 나누어 주세요',
    body:    '여러분의 후원은 메시지를 번역하고, 새로운 공동체에 전달하며, 신과 함께하는 세상의 원칙을 모든 이에게 알리는 데 도움이 됩니다.',
    cta:     '후원하기',
    note:    'PayPal을 통해 안전하게 처리됩니다',
  },
  footer: {
    tagline:      '하나의 세상. 하나의 신. 하나의 인류.',
    copyright:    '© 2024 신과 함께하는 세상. 모든 권리 보유.',
    missionLabel: 'worldwithgod.org',
    buyLabel:     '책 구매하기',
  },
};
