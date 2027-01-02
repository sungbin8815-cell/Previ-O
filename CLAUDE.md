# 작업 지침

- 사용자에게 보내는 모든 글(답변, 작업 중 안내, 요약, 질문)은 **한국어로만** 쓴다. 자세한 규칙은 `.claude/skills/korean-only/SKILL.md`를 따른다.
- 파일 이름·코드·명령어처럼 바꾸면 틀리는 것만 원래 표기를 쓰고 `코드 표기`로 감싼다.
- 앱을 고친 뒤에는 저장소 루트에서 `npm test`로 시험한다(Playwright와 Chromium만 있으면 된다. 앱이 쓰는 라이브러리와 글꼴은 `vendor/`에 있다).
- 디자인 관련 요청(화면, 레이아웃, 색, 글꼴, 부품, 애니메이션, 화면 문구)은 `design-team` 스킬로 진행한다. 디자인 스킬을 받아 온 출처(플러그인, 저장소)마다 디자이너 한 명이 그 출처의 스킬을 모두 들고(`audit-suite`는 두 명이 일하고 대표 한 명만 회의에 나온다), 결정하고 피드백하는 팀장 한 명을 둔다. 라운드는 3번(제안, 반론, 수정)이다. 작은 수정은 그 스킬의 빠르게 방식으로 한다.

## PREVIO와 Astryx

- PREVIO는 React 없이 빌드 과정 없는 앱이다. `index.html`은 화면 뼈대(마크업)이고, 스타일은 `app/app.css`, 고정 데이터와 작은 도우미는 `app/data.js`, 늘린 소품의 표와 소품 전등, 소품의 색은 `app/props.js`, 세트(벽·문·가구를 놓고 그리는 일)는 `app/set.js`, 짓기 도구와 마감 고르기, 세트 도면은 `app/build.js`, 탑뷰(늘 도형으로 단순하게 그린 도면, 화각과 조명 방향 표시, 도면에서 바로 짓기)는 `app/plan.js`, 일마다 한 화면(세트·인물·촬영·무빙·전체, 휴대폰은 탭마다 맞는 보기)은 `app/desk.js`, 하늘(보이는 하늘 사진, 세트와 차 안에 드는 하늘빛, 바다)은 `app/sky.js`, 스토리보드를 MP4 영상으로 만드는 일은 `app/video.js`(맨 나중), 나머지 앱 코드는 `app/main.js`에 있다(아홉 스크립트는 전역을 같이 쓰고 이 순서로 불러온다. `main.js`와 `video.js`를 뺀 일곱에는 불러오는 순간 다른 함수를 부르는 코드를 넣지 않고, 같은 이름을 두 파일에서 선언하지 않는다. 새 스크립트는 `sw.js`의 목록에도 넣는다). 벽·바닥 마감 그림은 `surf/`, 가구와 소품 모형과 목록 그림은 `props/`, 하늘 사진과 배경은 `env/`에 있다. 값과 그림의 출처는 `docs/data-sources.md`에 적는다. Astryx 부품은 `ui/`의 연결 장치(`ui/src/main.jsx`)가 앱의 기존 버튼·입력칸 자리에 그려 넣는다. 자세한 구조는 `ui/README.md`를 본다.
- `dapsa/`는 본 앱과 따로 도는 전국 답사 지도다(지도에서 고른 자리를 드론으로 날고, 촬영으로 구도를 잡는다). `app.js`가 화면과 비행, `pack.js`가 지도 묶음을 받아 푸는 일꾼, `look.js`가 건물 생김새(쓰임, 층수, 외벽, 창), `ground.js`가 땅, `street.js`가 거리 물건(간판, 가로등, 전봇대, 차), `tree.js`가 나무와 철, `far.js`가 먼 산과 먼 건물, `sound.js`가 소리다. 지도 묶음(`dapsa/kr/`, 약 200MB)은 `dapsa/tools/korea_pack.py` 맨 위에 적힌 순서로, 외벽과 바닥 그림은 `dapsa/tools/make_walls.py`와 `make_look.py`로, 나무는 `dapsa/tools/trees/`로 만들고, 시험은 `tests/e2e/specs/dapsa.test.js`다.
- 앱 코드는 기존 요소(id·class·data 속성)를 그대로 쓴다. 기존 요소를 지우거나 이름을 바꾸지 말고, 바꿀 때는 기능이 그대로인지 테스트한다.
- `ui/`를 고친 뒤에는 `cd ui && npm run build`로 `ui/dist/`를 다시 만들어 함께 커밋한다.
- 아래 Astryx 안내의 React 전용 규칙(예: `<div>` 금지, 템플릿에서 시작)은 `ui/src/` 안의 React 코드에만 적용한다.

<!-- ASTRYX:START -->
Astryx v0.7.17 · 90+ components
CLI: run every command as `npx @astryxdesign/cli@0.7.17 <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- THEMES: palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app (`editor set <name> spacing tight`), never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page: `editor how "<ask>"` names the `set … --on <part>` line. No app yet: `astryx experimental theme preview app <dir>` makes a starter app that shows the theme. To make or change a theme (colors, fonts, corners, spacing, a look from a picture), prefer the experimental theme editor over hand-written theme files: `astryx experimental theme editor new <name> --like neutral`, then `editor set <name> <thing> <value>` or `editor how "<what you want>"`; wire it with `astryx theme add <name>`; after each change look at it with `astryx experimental theme editor show <name> --png` (takes pictures of real components) and open the PNGs it writes; a theme change is not done until you have looked at the pictures. In code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
