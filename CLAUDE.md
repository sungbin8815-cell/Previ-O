# 작업 지침

- 사용자에게 보내는 모든 글(답변, 작업 중 안내, 요약, 질문)은 **한국어로만** 쓴다. 자세한 규칙은 `.claude/skills/korean-only/SKILL.md`를 따른다.
- 파일 이름·코드·명령어처럼 바꾸면 틀리는 것만 원래 표기를 쓰고 `코드 표기`로 감싼다.
- 앱을 고친 뒤에는 저장소 루트에서 `npm test`로 시험한다(Playwright와 Chromium만 있으면 된다. 앱이 쓰는 라이브러리와 글꼴은 `vendor/`에 있다).
- 디자인 관련 요청(화면, 레이아웃, 색, 글꼴, 부품, 애니메이션, 화면 문구)은 `design-team` 스킬로 진행한다. 디자인 스킬을 받아 온 출처(플러그인, 저장소)마다 디자이너 한 명이 그 출처의 스킬을 모두 들고(`audit-suite`는 두 명이 일하고 대표 한 명만 회의에 나온다), 결정하고 피드백하는 팀장 한 명을 둔다. 라운드는 3번(제안, 반론, 수정)이다. 작은 수정은 그 스킬의 빠르게 방식으로 한다.

## PREVIO와 Astryx

- PREVIO는 React 없이 빌드 과정 없는 앱이다. `index.html`은 화면 뼈대(마크업)이고, 스타일은 `app/app.css`, 고정 데이터와 작은 도우미는 `app/data.js`, 늘린 소품의 표와 소품 전등, 소품의 색은 `app/props.js`, 세트(벽·문·가구를 놓고 그리는 일)는 `app/set.js`, 짓기 도구와 마감 고르기, 세트 도면은 `app/build.js`, 탑뷰(늘 도형으로 단순하게 그린 도면, 화각과 조명 방향 표시, 도면에서 바로 짓기)는 `app/plan.js`, 일마다 한 화면(세트·인물·촬영·무빙·전체, 휴대폰은 탭마다 맞는 보기)은 `app/desk.js`, 하늘(늘 켜져 있는 하늘 HDRI, 세트와 차 안에 드는 하늘빛, 바다)은 `app/sky.js`에 있다. 나머지 기능은 아래 "기능별 파일" 표를 보고 찾는다. 버튼·입력칸·손짓을 함수에 잇는 코드와 처음 불러올 때 도는 코드는 `app/main.js`, 스토리보드를 MP4 영상으로 만드는 일은 `app/video.js`(맨 나중)에 있다. 스크립트는 모두 전역을 같이 쓰고 `index.html`에 적힌 순서로 불러온다. `lenses.js`, `main.js`, `video.js`를 뺀 파일에는 불러오는 순간 다른 함수를 부르는 코드를 넣지 않고(그런 코드는 `main.js`에, 순서를 지켜 넣는다), 같은 이름을 두 파일에서 선언하지 않는다. 새 스크립트는 `index.html`과 `sw.js`의 목록에 넣는다. 벽·바닥 마감 그림은 `surf/`, 가구와 소품 모형과 목록 그림은 `props/`, 하늘 사진과 배경은 `env/`에 있다. 값과 그림의 출처는 `docs/data-sources.md`에 적는다. Astryx 부품은 `ui/`의 연결 장치(`ui/src/main.jsx`)가 앱의 기존 버튼·입력칸 자리에 그려 넣는다. 자세한 구조는 `ui/README.md`를 본다.
- 앱 코드는 기존 요소(id·class·data 속성)를 그대로 쓴다. 기존 요소를 지우거나 이름을 바꾸지 말고, 바꿀 때는 기능이 그대로인지 테스트한다.
- `ui/`를 고친 뒤에는 `cd ui && npm run build`로 `ui/dist/`를 다시 만들어 함께 커밋한다.
- 아래 Astryx 안내의 React 전용 규칙(예: `<div>` 금지, 템플릿에서 시작)은 `ui/src/` 안의 React 코드에만 적용한다.

### 기능별 파일 (`app/`, 불러오는 순서)

파일을 통째로 읽지 말고, 표에서 파일을 고른 뒤 함수 이름으로 찾아 그 부분만 읽는다. 한 줄에 한 문장씩 쓴다(폭 120, 작은따옴표). `data.js`, `props.js`, `lenses.js`의 표는 한 줄에 한 항목으로 둔다.

| 파일 | 하는 일 |
|---|---|
| `lenses.js` | 카메라와 렌즈 목록 |
| `state.js` | 지금 프로젝트(`state`)와 저장 |
| `optics.js` | 화각, 심도, 초점, 촬영 계산(`ENG`) |
| `framing.js` | 샷 크기와 앵글, 투샷, 가상선 |
| `people.js` | 인물의 몸, 포즈, 얼굴, 색 |
| `rig.js` | 삼각대, 달리, 크레인 |
| `light.js` | 조명, 시간과 해, 자동 노출 |
| `moves.js` | 카메라와 인물의 움직임, 재생, 현장 수치 |
| `solids.js` | 가구, 스탠드, 조명, 장비의 도형 |
| `scene2d.js` | 3D 없이 그리는 그림, 안내선 |
| `render3d.js` | 3D 그림(three.js) |
| `view.js` | 3D 보기의 창 나눔과 그 위에 그리는 것 |
| `stage.js` | 무대 위 막대, 포즈 조절, 해 고리, 화면 맞춤 |
| `monitor.js` | 모니터, 안내선, 렌즈와 노출 조절 |
| `shelves.js` | 조명과 소품을 고르는 목록, 세트 레이어 |
| `panels.js` | 패널을 프로젝트에 맞추기, 배역 |
| `board.js` | 스토리보드와 샷 줄 |
| `export.js` | 프롬프트, 샷 목록, 세팅 도면 |
| `picker.js` | 그림으로 카메라 놓기, 카메라와 렌즈 고르기 |
| `shell.js` | 다시 그리기(`renderAll`), 패널, 알림, 인스펙터, 숫자 칸 |
| `palette.js` | 도구 모음과 명령 찾기 |
| `tutorial.js` | 튜토리얼 |
| `project.js` | 프로젝트 저장소, 두 탭, 되돌리기, 공유, 시작 화면 |
| `focusgame.js` | 포커스 연습 |
| `calc.js` | 촬영 계산기 |
| `photo.js` | 사진에서 구도 가져오기 |
| `callscript.js` | 콜시트, 대본을 샷으로 |
| `start.js` | 휴대폰 간편 모드, 처음 쓰는 사람의 할 일 목록 |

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
