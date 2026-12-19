# WOC 홈페이지 프로젝트 팀
감독: 박성은 목사

기획: 김장현, 권준우, 윤다연

레퍼런스: [Toast]("https://github.com/toast-ceo")

디자인: 진금비, 오성경

사용 기술: React-Vite, Typescript, Tailwind CSS, FSD, Github, Notion, AWS Elastic beanstalk, AWS EC2, NodeJS-Express, RestfulAPI

클라이언트-배포: https://woc-dev-team.github.io/twcommunity/

서버-배포: http://thewordchurch.or.kr/

## 네이버 지도 API 설정

네이버 클라우드 플랫폼 Maps API에서 새 클라이언트 키를 발급하고, 로컬 및 배포 사이트의 접속 주소를 허용 목록에 등록해야 합니다.

- 로컬 개발: `.env.local` 파일에 `VITE_NAVER_MAP_CLIENT_ID=발급받은_키` 설정
- GitHub Pages: 저장소의 Actions secrets에 `VITE_NAVER_MAP_CLIENT_ID` 추가

