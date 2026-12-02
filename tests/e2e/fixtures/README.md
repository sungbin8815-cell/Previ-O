# 시험 재료

- `pre-redesign.previo`: 디자인 개편 전 앱(커밋 `8e0fef0`, 2026-11-23)이 내보낸 프로젝트 파일이다.
- `pre-redesign-storage.json`: 같은 앱이 브라우저에 남긴 IndexedDB(`frameconti`/`kv`)와 localStorage 내용이다.

내용은 「옛 카페 씬」이다. 단편영화 템플릿의 6컷에 다음을 더했다.
- S02: 렌즈 85mm, 조리개 1.4, AF 대상 B, 액션·대사·메모
- S02: 조명 `Lx`
- 세트: 테이블 `Px`
- 해 18.2시, 화면비 2.39:1

`specs/phase7.test.js`의 1a·1b 시험이 이 재료로 「기존 프로젝트 불러오기」를 확인한다.

다시 만들려면 다음을 실행한다.

```bash
git show 8e0fef0:index.html > old-8e0fef0.html
node tests/e2e/fixtures/make-pre-redesign.js
rm old-8e0fef0.html
```
