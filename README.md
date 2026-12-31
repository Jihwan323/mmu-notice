# 목포해양대 공지 모아보기

GitHub Pages용 정적 사이트입니다. 외부 서버 키나 패키지 설치가 필요하지 않습니다.

## GitHub에 배포

1. GitHub에서 빈 공개 저장소 mmu-notice를 만듭니다.
2. 저장소 Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택합니다.
3. 소스를 main 브랜치에 올립니다. 숨김 폴더 .github 안의 workflows/pages.yml도 포함합니다. dist와 cache는 자동으로 만들어집니다.
4. Actions에서 Publish MMU notices의 deploy 작업을 확인합니다. 첫 실행 시 Pages를 켜지 않았다면 켠 뒤 Run workflow로 다시 실행합니다.

## 데이터 갱신

매시 13분과 43분에 실행을 요청합니다. GitHub의 실행 상황에 따라 지연될 수 있습니다. 각 게시판의 첫 페이지와 해당 연도 전후 학사일정을 공개 학교 사이트에서 읽습니다. 이전 글은 학교 원문으로 연결됩니다. 실패한 게시판은 마지막 캐시 또는 2026년 12월 31일 저장본을 표시합니다. 저장한 공지는 브라우저와 도메인마다 따로 보관합니다.

## 로컬 확인

Node.js 24에서 아래 명령으로 빌드합니다.

```sh
node update.js
node build.js
node test.js
```

dist/index.html과 dist/notices.json을 같은 디렉터리에서 정적으로 제공합니다. 원본 자료는 https://www.mmu.ac.kr/main 에 있습니다. 아이콘 라이선스는 LICENSE-lucide에서 확인할 수 있습니다.
