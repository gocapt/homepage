# 한아림 포트폴리오 (Jekyll)

어린이 그림책 작가 한아림의 홈페이지입니다. 모든 인물·단체·연락처·수상 내역은 실습용 가상 데이터입니다.

## 구조

- `_data/profile.json`, `projects.json`, `skills.json`: 내용은 여기만 고치면 됩니다.
- `_layouts/default.html`: 공통 틀
- `_includes/sections/`: 소개, 작업 과정, 대표작, 프로젝트 등 섹션별 조각
- `assets/`: CSS, JS, 이력서 PDF
- `portfolio/`: 그림책 PDF와 삽화

## 로컬 미리보기

Ruby와 Bundler가 필요합니다.

```
bundle install
bundle exec jekyll serve
```

http://127.0.0.1:4000 에서 확인합니다.

## 배포

GitHub Pages로 배포합니다. 저장소 이름에 따라 `_config.yml`의 `baseurl`을 맞추세요.
