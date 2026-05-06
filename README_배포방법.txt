Vercel 배포 방법

1) 이 폴더 전체를 GitHub 저장소에 업로드합니다.
   - index.html
   - api/naver-shop.js
   - package.json
   - vercel.json

2) Vercel 접속 후 Add New Project를 누릅니다.
3) GitHub 저장소를 Import 합니다.
4) 기본 설정 그대로 Deploy 합니다.
5) 배포된 https://프로젝트명.vercel.app 주소로 접속합니다.

주요 변경사항

- SEO 태그 생성 작업 중단 버튼 추가
- 카테고리 작업 중단 버튼 추가
- SEO 태그 생성 병렬 worker 구조 적용
- Gemini key 중 일부를 reserve key로 남김
- Gemini 3.1 Flash Lite 무료 제한 기준 적용
  - RPM 15 기준 key별 약 4.25초 간격 호출
  - TPM 250K 고려: batch size 20 유지
  - RPD 500은 key별 일일 호출량이므로 과도한 장시간 작업 시 로그를 확인하세요.
- 403: 해당 Gemini key 비활성화 후 다른 key로 같은 batch 재시도
- 429: 해당 Gemini key 쿨다운 후 같은 batch를 다른 key로 재시도
- 503: Gemini 서버 과부하로 판단해 해당 batch를 지수 백오프로 재시도
- C열이 이미 채워진 SEO 행은 건너뜀
- 카테고리 B/C열이 이미 채워진 행은 건너뜀
- 저장 폴더 IndexedDB 저장 및 복원 유지

주의사항

- 저장 폴더 기능은 Chrome/Edge 계열 브라우저에서 가장 안정적입니다.
- 배포 주소는 HTTPS이므로 showDirectoryPicker 권한 유지가 localhost보다 안정적입니다.
- GitHub Pages 단독 배포는 네이버 API 프록시가 없어 카테고리 작업이 실패합니다.
- Vercel API 함수는 네이버 API CORS 문제를 해결하기 위한 프록시입니다.
