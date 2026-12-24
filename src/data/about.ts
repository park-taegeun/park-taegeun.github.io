// About 데이터. 원천 문서 05의 「사이트 문장」만 옮긴다.
// 정체성 축: AI 시스템을 끝까지 검증하고 운영하는 엔지니어.
import type { ProjectKey } from './projects'

export interface Profile {
  name: string
  romanized: string
  role: string
  /** Hero와 About이 같은 문장을 쓴다(정체성 문장 하나) */
  headline: string
  /** 헤드라인 안에서 밑줄로 강조할 구절 */
  headlineEmphasis: string
  intro: string[]
  portrait: string
  email: string
  github: string
  githubHandle: string
  /** 이력서 PDF. 비어 있으면 연락처에서 숨긴다(PDF 단계에서 채움). */
  resumePdf?: string
}

export const PROFILE: Profile = {
  name: '박태근',
  romanized: 'Park Taegeun',
  role: 'AI 엔지니어 · LLM 평가와 운영',
  headline: 'AI가 만든 결과를 끝까지 검증하고, 운영하면서 고칩니다.',
  headlineEmphasis: '끝까지 검증하고',
  intro: [
    '정부 R&D 과제에서 멀티모달 LLM의 음성 실험을 맡아, 발화 길이와 시드를 바꿔 결과를 다시 측정하고 틀린 결론은 철회했습니다.',
    '졸업작품과 개인 위키 프로젝트에서는 구현을 AI 코딩 에이전트에 맡기고, 저는 작업 범위를 정하고 결과를 실측과 테스트로 검증했습니다.',
    'AI가 실수해도 사고로 이어지지 않도록 차단 장치를 만들고, 판단 과정은 결정 기록과 개발 일지로 남깁니다.',
  ],
  portrait: '/images/portrait.webp',
  email: 'taegeun1234@naver.com',
  github: 'https://github.com/park-taegeun',
  githubHandle: 'park-taegeun',
}

/** 상세 페이지의 특정 블록으로 가는 근거 링크 */
export interface EvidenceLink {
  label: string
  project?: ProjectKey
  /** 상세 안 블록 id (예: check-0, decision-1, ai) */
  anchor?: string
  /** 음성 연구 탭 id */
  tab?: string
  /** 외부 링크 */
  href?: string
}

export interface Principle {
  en: string
  title: string
  body: string
  highlight: string
  evidence: EvidenceLink[]
}

export const PRINCIPLES: Principle[] = [
  {
    en: 'DOUBT',
    title: '잘 나온 결과를 먼저 의심한다',
    body: '좋아 보이는 지표일수록 조건을 바꿔 다시 측정한 뒤에 결론을 냅니다.',
    highlight: '조건을 바꿔 다시 측정한 뒤에',
    evidence: [
      { label: '음성 연구 · 시드 3개 재측정', project: 'voice', tab: 'tone', anchor: 'check-0' },
      { label: '띵동 · 평가셋 겹침 79건', project: 'ddingdong', anchor: 'check-0' },
      { label: '유해 표현 분류 · 뺀 중간 점수 다시 넣기', project: 'voice', anchor: 'coresearch' },
    ],
  },
  {
    en: 'ISOLATE',
    title: '원인을 한 번에 하나씩 분리한다',
    body: '변수를 한 번에 하나씩 바꿔 원인 후보를 배제하고, 실제 원인을 좁혀 갑니다.',
    highlight: '실제 원인을 좁혀 갑니다',
    evidence: [
      { label: '음성 연구 · 성능 저하 원인 분리', project: 'voice', tab: 'tone', anchor: 'check-1' },
      { label: '전통주로 · 배포 지연을 반증 실험으로 좁힘', project: 'jeontongjuro', anchor: 'check-3' },
    ],
  },
  {
    en: 'DELEGATE & VERIFY',
    title: 'AI에 맡기기 전에 검증 방법부터 정한다',
    body: '구현은 AI 코딩 에이전트에 맡기고, 결과는 실측과 대조 실험으로 판단합니다. 어기면 사고로 이어지는 규칙은 시스템이 막습니다.',
    highlight: '실측과 대조 실험으로 판단합니다',
    evidence: [
      { label: 'AI-Vault · 5겹 차단 장치', project: 'aivault', anchor: 'decision-0' },
      { label: '띵동 · AI 활용과 검증 방식', project: 'ddingdong', anchor: 'ai' },
    ],
  },
  {
    en: 'RECORD',
    title: '실패와 철회까지 남긴다',
    body: '틀렸던 판단과 직접 철회한 결론까지 날짜별로 기록합니다.',
    highlight: '직접 철회한 결론까지',
    evidence: [
      { label: '음성 연구 · 성공처럼 보인 결과를 철회', project: 'voice', tab: 'hallucination', anchor: 'check-0' },
      { label: '띵동 · 결정 기록 9,600여 줄', href: 'https://github.com/park-taegeun/ddingdong/blob/main/docs/decisions.md' },
    ],
  },
]

export interface TimelineItem {
  title: string
  org?: string
  period: string
  note?: string
  ongoing?: boolean
  /** 진행 중 배지 문구(기본: 진행 중) */
  ongoingLabel?: string
  project?: ProjectKey
  /** 상세 페이지 안 특정 상자로 바로 이동(예: 음성 연구 상세의 공동 연구 상자) */
  anchor?: string
  /** 상세가 없는 항목(PICKL)은 랜딩 앵커로 */
  anchorId?: string
  /** 하위 줄(같은 과제 공동 연구, 또는 서브 과제의 파트). 기간은 부모와 같아 따로 적지 않는다 */
  children?: TimelineChild[]
  /** 하위 줄 묶음의 이름(화면 낭독기용). 기본: 같은 정부 R&D 묶음 */
  childrenLabel?: string
}

export interface TimelineChild {
  /** 위계 표시(예: 같은 과제 공동 연구, 서브 · 과제명) */
  tag: string
  title: string
  note: string
  project?: ProjectKey
  anchor?: string
  /** 상세 페이지가 없는 하위 줄(서브 과제)은 「자세히」를 펼쳐 이 문단을 그 자리에서 보인다 */
  detail?: string
}

export interface TimelineGroup {
  year: string
  items: TimelineItem[]
}

export const TIMELINE: TimelineGroup[] = [
  {
    year: '연구 · 프로젝트',
    items: [
      {
        title: 'AI-Vault · AI 에이전트로 운영하는 개인 지식 위키',
        org: '개인 프로젝트 · 주도',
        period: '2026.10 ~',
        ongoing: true,
        ongoingLabel: '운영 중',
        note: '5겹 차단 장치를 두고, 고정 질문으로 품질을 측정하며 운영',
        project: 'aivault',
      },
      {
        title: '멀티모달 LLM 음성 연구',
        org: '정부 R&D 메인 과제 · 학부연구생 참여 · 2026.12 종료',
        period: '2026.06 ~ 12',
        note: '짧은 발화 받아쓰기 환각 진단, 목소리 어조를 LLM에 전달하는 오디오 모듈 검증. 연구노트 34쪽으로 정리하고 마침',
        project: 'voice',
        children: [
          {
            tag: '같은 과제 공동 연구 · 학회 포스터 4인 중 3저자',
            title: 'KcELECTRA를 이용한 한국어 유해표현 분류',
            note: '2026 한국디지털콘텐츠학회 추계종합학술대회 포스터(2026.11.20 발표, 논문집 389쪽 B4-04). 발표 뒤 평가에서 뺀 중간 점수 문장의 판정을 이어서 분석(맡은 부분)',
            project: 'voice',
            anchor: 'coresearch',
          },
        ],
      },
      {
        title: '정부 R&D 서브 과제 2건',
        org: '음성 연구와 다른 과제 · 같은 연구실의 정부 R&D · 참여연구자',
        period: '2026.06 ~ 12',
        note: '과제 전체는 연구실 공동 수행이고, 과제마다 한 파트를 맡음. 두 파트 모두 결과를 보기 전에 판정 기준을 정했고, 진행 중인 과제라 수치와 코드는 공개하지 않음',
        children: [
          {
            tag: '웹툰 저작권 옵트아웃 과제 · RS-2026-25504479',
            title: '캐릭터 검색 파트',
            note: '연구실 모델을 재현한 뒤 처음 보는 캐릭터와 다른 작품까지 넓혀 범용 이미지 모델과 비교',
            detail:
              '생성형 AI 이미지 속 캐릭터 무단 사용을 찾는 캐릭터 검색 모델의 재현과 평가를 맡았습니다. 연구실 모델을 다른 환경에서 다시 학습해 원 실험 수준을 재현한 뒤, 범용 이미지 모델(DINOv2, CLIP)과 같은 조건으로 비교했습니다. 학습에 없던 캐릭터에서는 범용 모델보다 높았고, 그림체가 전혀 다른 작품에서는 미리 정한 기준으로 차이가 없었습니다. 그 작품에서는 앞 단계인 부위 분할에서 머리카락 영역이 크게 줄어, 다른 그림체에는 보완이 필요하다는 점도 함께 보고했습니다. 같은 과제의 부위 분할 프로그램은 2026년 12월 한국저작권위원회에 등록됐습니다. 과제 참여자들과 함께 작성 참여자로 올라 있고, 맡은 파트는 캐릭터 검색입니다.',
          },
          {
            tag: '한국형 돔 미디어 과제 · RS-2026-25525791',
            title: '좌석별 시각 자극 탐지 파트',
            note: '설계로만 있던 좌석별 화면 전환·해상도 차이 탐지를 도구로 만들고 합성 영상으로 검증',
            detail:
              '돔 상영관에서는 같은 영상도 좌석마다 다르게 보입니다. 분석서에 설계로만 남아 있던, 좌석별 급격한 화면 전환(컷·섬광·디졸브)과 원본·생성 영역의 해상도 차이를 찾는 도구를 만들었습니다. 정답을 아는 합성 영상으로 검증하되 규칙 조정에 쓰지 않은 확인용 시험을 따로 두었고, 거기서 나온 오탐도 원인과 함께 보고했습니다. 좌석 배치는 가정값이고, 실제 상영 영상으로는 아직 검증하지 않았습니다.',
          },
        ],
      },
      {
        title: '띵동 · 청각장애인 1인 가구를 위한 현관 소리 알림 시스템',
        org: '졸업작품 · 주도 · 2026.11 마감',
        period: '2026.03 ~ 11',
        note: '요구사항 정의, 설계 결정, 실측과 검증 담당. 구현은 AI 코딩 에이전트에 맡기고 PR 150여 건 직접 검토',
        project: 'ddingdong',
      },
      {
        title: 'decisions-rag · 결정 기록 검색기',
        org: '개발 도구 · 주도',
        period: '2026.10',
        note: '채택 규칙을 먼저 고정한 평가로, 효과가 확인되지 않은 개선안을 걸러 냄',
        project: 'decisions-rag',
      },
      {
        title: '전통주로 · 공공데이터 관광 서비스 백엔드',
        org: '2026 관광데이터 활용 공모전 · 5인 팀 백엔드 참여 · 출품',
        period: '2026.03 ~ 09',
        note: '4개 기관 데이터를 잇는 파이프라인과 조회 API 8개 담당. 원본은 보존하고 화면 값만 응답 단계에서 보정',
        project: 'jeontongjuro',
      },
      {
        title: 'EEG 감정 인식 연구',
        org: '학부연구생 · 학회 논문 4인 중 3저자',
        period: '2026.04 ~ 06',
        note: '라벨-추론 간극 지표 정의, 겹치지 않는 조건에서 재검증',
        project: 'eeg',
      },
      {
        title: 'PICKL',
        org: '멋쟁이사자처럼 13기 해커톤 · 프론트엔드',
        period: '2025',
        note: '거리 표시를 이동 시간으로 바꾸자고 제안해 반영',
        anchorId: 'side-pickl',
      },
    ],
  },
  {
    year: '학업 · 실적 · 자격',
    items: [
      {
        title: '학업',
        period: '2021.03 ~ 2027.02',
        note: '전자컴퓨터공학 전공, 2027년 2월 졸업 예정 · 전체 평점 4.17/4.5(백분율 96.7) · 전공 평점 4.21/4.5',
      },
      {
        title: '학기 성적',
        period: '3-2 · 4-1 학기',
        note: '3학년 2학기 4.50(학기 석차 1/106), 4학년 1학기 4.50',
      },
      {
        // 여러 프로젝트에 흩어진 대외 실적을 한곳에서 훑게 하는 줄. 프로그램 등록번호는 이력서에만 쓴다
        title: '논문 · 포스터 · 프로그램 등록',
        org: '모두 연구실 공동',
        period: '2026.06 ~ 12',
        childrenLabel: '연구 실적 3건',
        children: [
          {
            tag: '학회 논문 · 2026.06',
            title: '단일 14채널 EEG 감정 인식',
            note: '대한전자공학회 하계종합학술대회 · 4인 중 3저자',
            project: 'eeg',
          },
          {
            tag: '학회 포스터 · 2026.11',
            title: '한국어 유해표현 분류 (KcELECTRA)',
            note: '한국디지털콘텐츠학회 추계종합학술대회 · 4인 중 3저자',
            project: 'voice',
            anchor: 'coresearch',
          },
          {
            tag: '프로그램 등록 · 2026.12',
            title: '웹툰 이미지 인물·부위 마스크 생성·보정 프로그램',
            note: '한국저작권위원회 등록(2026.12.17) · 옵트아웃 과제 공동 작성 참여자',
          },
        ],
      },
      { title: '자격', period: '2025.12 ~ 2026.10', note: 'SQLD(2025.12) · 정보처리기사(2026.06) · AICE Associate(2026.10, KT·한국경제신문)' },
      { title: '어학', period: '2025.02', note: 'TOEIC 845' },
      { title: '병역', period: '2022.03 ~ 2023.09', note: '육군 병장 만기 전역' },
    ],
  },
]
