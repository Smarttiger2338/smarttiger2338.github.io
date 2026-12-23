# CHIWON · 김도현

[포트폴리오 보기](https://smarttiger2338.github.io/)

개발 프로젝트, 실험과 연구, 정보보안 대회 기록을 한국어와 영어로 소개합니다.

## 내용 수정

- 프로젝트와 수상 기록은 `lib/portfolio.ts`의 `starterProjects`와 `achievements`에서 관리합니다. `href`는 저장소 주소이고 `demo`는 체험 링크입니다.
- 소개와 타임라인은 `app/portfolio.tsx`에서 수정합니다.
- 이 저장소의 파일은 모두 공개됩니다. 초안이나 비공개 프로젝트 정보는 커밋하지 마세요.

## 실행 및 배포

Node.js 24 이상에서 다음 명령을 실행합니다.

```sh
npm ci
npm test
npm run build
python3 -m http.server --bind 127.0.0.1 --directory dist 8080
```

`main`에 변경 사항을 푸시하면 GitHub Actions가 테스트와 빌드를 거쳐 정적 사이트를 GitHub Pages에 배포합니다. 프로젝트 목록은 직접 편집하며 GitHub 활동 그래프만 브라우저에서 공개 기여도 API를 통해 불러옵니다.
