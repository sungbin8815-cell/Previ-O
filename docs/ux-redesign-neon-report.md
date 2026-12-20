# PREVIO 정보 구조(IA) 및 조작계 전면 개편 제안서

본 제안서는 `PREVIO`의 실제 코드([index.html](index.html), [app/main.js](app/main.js), [app/data.js](app/data.js), [app/app.css](app/app.css), [ui/src/main.jsx](ui/src/main.jsx), [ui/src/bridge.css](ui/src/bridge.css), [ui/themes/lens/lens.settings.json](ui/themes/lens/lens.settings.json))를 전수 검토한 결과를 바탕으로 작성했다.

**고정 전제(불변 조건)**
1. **휴대폰 방향**: 편집·스토리보드·홈·계산기·포커스 연습은 **세로(portrait) 전용**으로 고정하며([app/app.css](app/app.css) `.rothint`), **현장 카메라(`#scout`)만 가로(landscape)**를 유지한다([index.html:389-390](index.html#L389-L390)).
2. **접근성 하한선**: 모든 조작 요소 **44×44px 터치 타깃**, 모든 일반 텍스트 **명도 대비 4.5:1 이상**, **모든 기능의 키보드 도달성**, **일관되고 뚜렷한 `:focus-visible` 포커스 링**.
3. **기능 보존**: 기존 기능은 하나도 삭제하지 않는다. 기능을 숨기고 흩어 놓은 구조와 난립한 조절 방식을 정리하는 것이 목표다.

---

## 1. 기능 지도 (Feature Inventory & Discovery Audit)

현재 `PREVIO`에는 약 **90개 이상의 사용자 대면 기능**이 존재한다. 아래 표는 각 기능이 **데스크톱(프로/간편)**과 **세로 휴대폰(프로/간편)**에서 어디를 거쳐 도달하는지 전수 기록하고, "보물찾기" 수준을 3단계로 표시했다.

- **🔴 극심**: UI 경로가 단절되었거나(버그), 코드만 있고 UI 스위치가 없거나, 제스처/우클릭/단축키/키보드 불가 경로에만 존재.
- **🟠 높음**: 뷰포트·모드 조합에 따라 메뉴 위치가 완전히 바뀌거나(DOM 이주 포함), 무라벨 아이콘(`^`, `⋯`)·접힌 `<details>` 뒤에 숨어 있음.
- **🟡 중간**: 같은 기능이 2~3곳에 다른 이름·다른 형태로 중복 존재해 어디가 기준인지 헷갈림.
- **🟢 정상**: 예측 가능한 고정 진입점이 있음.

### 1.1 홈 · 프로젝트 · 백업 · 설정

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| 모드 선택 (`간편` / `프로`) | 첫 실행 모달 `#mcModeP`; 이후 홈 우상단 `⋯` (`#mcMenuBtn`) → `#mcModeBtn`; 편집 중 데스크톱/폰 프로는 상단 `☰` (`#appMenuBtn`) → `#uiModeBtn`, **폰 간편(`html.lite`)은 `☰`가 숨겨져** 하단 `더보기` (`#moreSheet`) → `프로 모드로 바꾸기` | [index.html:28](index.html#L28), [index.html:46](index.html#L46), [index.html:481](index.html#L481), [index.html:530](index.html#L530), [app/app.css:2161](app/app.css#L2161) | 🟠 높음 |
| 빈 프로젝트 / 템플릿(광고·MV·영화) 시작 | 홈 좌측 `새 프로젝트` (`#mcNew`) → `#mcNewP`, 또는 홈 본문 `새로 시작` 줄 (`#hmTpls`). 단, **광고·MV 템플릿은 `새로 시작` 줄에서 빠지고 `세트 프리셋` 하위(`#mcSetP`)와 `#mcNewP`에만 있음** | [index.html:451](index.html#L451), [index.html:487-497](index.html#L487-L497), [app/data.js:1153](app/data.js#L1153) | 🟠 높음 |
| 공간 프리셋 17종 | 홈 `새 프로젝트` → `세트 프리셋` (`#mcSetsBtn`), 또는 `새로 시작` → `세트 프리셋` 칩 | [index.html:490-497](index.html#L490-L497) | 🟢 정상 |
| 최근 프로젝트 열기·삭제·이어서 작업 | 홈 본문 `#mcRecent`(카드 우측 작은 `⋮` 28×28px `#mcRecent .hm-dots`), `#mcResume`, `#mcAll` → `#mcLoadP`(더블클릭으로도 열기) | [index.html:470-474](index.html#L470-L474), [app/app.css:1966](app/app.css#L1966), [app/main.js:6012](app/main.js#L6012) | 🟡 중간 |
| 프로젝트 파일 가져오기 (`.previo`/`.frameconti`) | 4곳에 분산: 홈 `#mcImport`, `#mcImport2`, 편집 `내보내기` → `#impFileBtn`(폰 간편에선 숨김), 폰 간편 `더보기` → `파일 가져오기` | [index.html:52](index.html#L52), [index.html:491](index.html#L491), [index.html:501](index.html#L501), [index.html:529](index.html#L529), [app/app.css:2170](app/app.css#L2170) | 🟠 높음 |
| 전체 백업 받기(모든 프로젝트+현장카메라 갤러리) | **오직 홈 → `불러오기` (`#mcLoad`) 패널 안의 `#mcBackup` 버튼에서만 가능.** 편집 화면이나 설정 메뉴엔 없음 | [index.html:501](index.html#L501) | 🟠 높음 |
| 문의하기 (`mailto`) | 홈 우상단 `⋯` (`#mcMenuBtn`) → `문의하기` (`#mcAsk`) 전용. 편집 화면에서 접근 불가 | [index.html:447](index.html#L447), [index.html:505-511](index.html#L505-L511) | 🟠 높음 |
| 최신 버전 확인 / 처음부터 새로 시작 | 데스크톱·폰 프로: `내보내기` 메뉴(`#xMenu`) 최하단(`#resetBtn`, `#updBtn`) — **내보내기와 무관한 파괴적 초기화/앱 관리가 내보내기 메뉴에 섞임**. 폰 간편: `#xMenu`에서 숨기고 `더보기`(`#moreSheet`)로 이동 | [index.html:53-54](index.html#L53-L54), [index.html:531-532](index.html#L531-L532), [app/app.css:2170](app/app.css#L2170) | 🟠 높음 |
| 공유받은 링크를 내 프로젝트로 저장 | `#d=` URL 진입 시 상단 배너 `#sharedBar` → `#saveSharedBtn` | [index.html:72](index.html#L72) | 🟢 정상 |

### 1.2 뷰포트 · 화면 전환 · 탐색

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| 3D / 모니터 / 탑 화면 전환 | 데스크톱 1-뷰 & 폰 프로: 좌상단 `#modeSeg` (`1/2/3`, `V`); **폰 간편(`html.lite`)**: `#modeSeg` 숨고 드롭다운 `#modeOpen` (`3D ▾`); **데스크톱 3-뷰(`vp3`)**: `#modeSeg` 숨고 3개 고정 창 동시 표시 | [index.html:92-95](index.html#L92-L95), [app/main.js:7186-7195](app/main.js#L7186-L7195) | 🟡 중간 |
| 1-뷰 / 3-뷰 배치 전환 & 분할선 조절 | 데스크톱(≥1000×560): 상단 바 `#vpLay`(`1`/`3`, `2` 버튼은 `hidden` 속성으로 죽어 있음), `.vpsplit` 드래그/화살표. **3-뷰 칸 시점 전환 버튼(`.vpviews`)은 `aria-pressed="false"`를 CSS로 숨겨 사실상 시점 변경 불가** | [index.html:41](index.html#L41), [index.html:74-75](index.html#L74-L75), [app/app.css:1430](app/app.css#L1430) | 🟠 높음 |
| 특정 뷰포트 칸 최대화 | 3-뷰 칸 우상단 `.vpmax` 버튼, **또는 `.vphead` 더블클릭 / 빈 3D 캔버스 더블클릭** | [index.html:74](index.html#L74), [app/main.js:5404-5407](app/main.js#L5404-L5407) | 🟡 중간 |
| 뷰포트 전체 화면 | 우상단 플로팅 `#fsBtn` 또는 `Shift+F` (`Esc` 종료) | [index.html:99](index.html#L99), [app/main.js:7057-7065](app/main.js#L7057-L7065) | 🟢 정상 |
| 3D 화면 그리드 켜기/끄기 | **데스크톱 3-뷰의 각 칸 `.vphead` 안의 작은 26px 격자 버튼에서만 존재.** 1-뷰나 휴대폰에서는 끌 수 있는 경로 자체가 없음 | [index.html:74](index.html#L74) | 🔴 극심 |
| 모니터 PiP 미리보기 클릭 → 모니터 전환 | 1-뷰 3D/탑 우하단 `#pip` 캔버스 탭/Enter (3-뷰에선 숨김) | [index.html:142](index.html#L142) | 🟢 정상 |
| 스토리보드 보기 ↔ 편집 전환 | 데스크톱: 하단 우측 `#editBtn`/`#boardBtn` (`B` in monitor); 폰 간편: `샷 메뉴(^)` → `스토리보드로 보기`; **폰 프로(`html:not(.simple)` + `@media max-width:719px`)**: `#rail #navBoard` 숨김([app/app.css:136](app/app.css#L136)), `#topBoard` 숨김([app/app.css:2198](app/app.css#L2198)), `#moreSheet`에도 없음 → **오직 하단 샷 스트립의 무라벨 `^` 아이콘(`#shotMore`) 안에서만 도달 가능!** | [index.html:37](index.html#L37), [index.html:64](index.html#L64), [index.html:302-307](index.html#L302-L307), [app/app.css:136](app/app.css#L136), [app/app.css:2198](app/app.css#L2198) | 🔴 극심 |
| 영역 간 점프 (`F6` / `Shift+F6`) | **키보드 단축키 전용**, `#keyHelp` 단축키 표에도 안내 없음 | [app/main.js:5386-5392](app/main.js#L5386-L5392) | 🔴 극심 |
| 두 손가락 세로 드래그 모드 (`dolly` vs `pan`) | `localStorage` 키 `framecontis.two`를 읽지만 **앱 어디에도 전환 UI가 없는 고아 상태** | [app/main.js:3503](app/main.js#L3503), [app/main.js:3577](app/main.js#L3577) | 🔴 극심 |
| 좌측 팔레트 즐겨찾기 고정/해제 | **데스크톱 `#palette .ptool` 우클릭 또는 500ms 길게 누르기 전용.** UI 힌트 전무, 키보드 도달 불가 | [app/main.js:5256-5276](app/main.js#L5256-L5276) | 🔴 극심 |
| 도구 검색 (Command Palette) | 데스크톱 상단 `#cmdBtn` (`Ctrl+K`/`⌘K`); **휴대폰에서는 진입 버튼이 완전히 숨겨져 사용 불가** | [index.html:40](index.html#L40), [index.html:571](index.html#L571), [app/main.js:5337-5357](app/main.js#L5337-L5357) | 🟠 높음 |
| 서랍 너비 / 타임라인 높이 조절 | 데스크톱 전용 투명 드래그 경계 `.dresize` / `#tlResize` (시각적 어포던스 미약) | [index.html:295](index.html#L295), [app/main.js:5380](app/main.js#L5380), [app/main.js:7068-7079](app/main.js#L7068-L7079) | 🟡 중간 |

### 1.3 카메라 조작 · 광학 · 프레이밍

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| 카메라 이동 방식 (`끌기` vs `축` 기즈모), `수평(O)`, `A/B 바라보기(U)`, `맞춤(0)` | 데스크톱: 좌측 `#palette` (`#camBar`는 `display:none!important`); **폰 프로**: 카메라를 탭해 선택해야만 하단 `#camBar`가 나타나거나, `카메라` 서랍 상단 `.ctools` 프록시; **폰 간편**: `#camBar` 완전 숨김 → `카메라` 서랍 `.ctools` 전용; 모니터 더블클릭 = 초점 대상 조준(안내 없음) | [index.html:104-112](index.html#L104-L112), [index.html:157](index.html#L157), [app/app.css:1496](app/app.css#L1496), [app/app.css:2099](app/app.css#L2099), [app/main.js:3905](app/main.js#L3905) | 🟠 높음 |
| 게임식 이동 (`WASD+QE`, 방향키, 게임패드) & 터치 D-pad (`#movePad`) | 데스크톱: 키보드/게임패드(`?` 도움말 참조); 터치 폰 모니터: 좌하단 `#movePad` 자동 표시 | [index.html:131-135](index.html#L131-L135), [index.html:540-563](index.html#L540-L563) | 🟡 중간 |
| 가상 카메라 (폰 자이로 연동 `#gVcam`) | 터치 기기 + 모니터 모드일 때만 `.vf-tools` 우하단에 노출 | [index.html:86](index.html#L86), [app/main.js:3938-3944](app/main.js#L3938-L3944) | 🟠 높음 |
| 샷 크기 · 앵글 원탭 배치 (`WS`~`ECU`, `EYE`/`LOW`/`HIGH`/더치) | **4곳에서 서로 다른 조건으로 노출**: ① 프로 서랍 `카메라 > 샷 크기·앵글`(`#shotPickP`), ② 간편 서랍 `카메라` 최상단(`#shotPickS`), ③ 데스크톱 모니터 하단 `#quickBar`(단, 프로에서 카메라 서랍을 열면 사라짐!), ④ `#stageInfo` 우상단 칩(폰 간편·모니터에선 숨김) | [index.html:88](index.html#L88), [index.html:156](index.html#L156), [index.html:193](index.html#L193), [app/main.js:801](app/main.js#L801) | 🟠 높음 |
| **사진으로 구도 맞추기 + 사진 겹치기(`#refOverlay`)** | **매우 강력한 AI 포즈 역산 기능인데, `카메라 > 샷 크기·앵글` 하위 `#shotPickP`/`#shotPickS` 맨 아래 버튼으로 파묻혀 있음.** `사진 겹치기` 버튼은 사진을 올린 뒤에만 나타남 | [index.html:84](index.html#L84), [index.html:566-570](index.html#L566-L570), [app/main.js:778](app/main.js#L778) | 🔴 극심 |
| 초점거리(`#fRange`), 렌즈 바꿀 때 `샷 크기 유지/제자리`, 렌즈별 거리 비교 | `카메라 > 렌즈`. 단, **`샷 크기 유지`는 접힌 `<details class="fold">세부 설정</details>` 안에 은닉**, **`렌즈별 거리` 비교 차트는 `샷 크기·앵글` 탭의 접힌 `<details class="cmpfold">` 안에 분리 은닉** | [index.html:160-168](index.html#L160-L168), [index.html:194-196](index.html#L194-L196) | 🟠 높음 |
| 카메라/센서 · 렌즈 키트 · 화면비 · FPS (`cam:fmt`) | **폰**: `카메라 > 카메라(화면비)` 탭. **데스크톱(`inspx`)**: `dockSecs(true)`가 DOM을 뜯어 **상단 바 `샷 정보` (`#infoBtn`) 팝업의 4번째 탭으로 강제 이주!** 사용자가 우측 `카메라` 패널을 열어도 카메라 기종과 렌즈 키트가 없음 | [index.html:39](index.html#L39), [index.html:198-213](index.html#L198-L213), [app/data.js:1049](app/data.js#L1049), [app/main.js:5109-5114](app/main.js#L5109-L5114) | 🔴 극심 |
| 초점(AF/MF, 대상, 포커스 링, 3D 초점면) & 렌즈 링 캘리브레이션 | 프로 전용 `카메라 > 초점`. **3D 초점면 시각화는 `초점` 섹션이 열려 있을 때만 그려짐.** 캘리브레이션은 접힌 `<details class="lcal">` 안 | [index.html:170-181](index.html#L170-L181) | 🟠 높음 |
| 노출(조리개 T/f, 셔터, ISO, ND, WB, 자동 노출) | 프로 전용 `카메라 > 노출`. 단, 노출 과다/부족 경고 칩은 `#stageInfo`에만 표시(폰 모니터·간편에선 숨김) | [index.html:182-191](index.html#L182-L191) | 🟢 정상 |
| 구도 가이드(8종 + 4방향 뒤집기 + 6색 + 3선굵기) & 폴스컬러(`F`) | **진입점이 4갈래**: ① 간편 모니터 `#gThirds`, ② 프로 1-뷰 모니터 `#gShow` + `#gFC`, ③ 프로 3-뷰 카메라 칸 26px 헤더 `[data-vshow]`(`#gShow`는 CSS로 숨김), ④ 단축키 `G` / `F` | [index.html:86](index.html#L86), [app/app.css:2223](app/app.css#L2223), [app/main.js:3907-3930](app/main.js#L3907-L3930) | 🟠 높음 |
| 숫자 직접 입력 (슬라이더 `<output>` 탭) | 모든 슬라이더 옆 `<output>`을 클릭/탭하면 `<input class="numedit">` 생성. **시각적 버튼/입력 표시 전무, `tabindex` 없어 키보드 도달 불가** | [app/main.js:6485-6502](app/main.js#L6485-L6502) | 🔴 극심 |
| 렌즈 왜곡 격자 (`showLensGrid`) / 포커스 브리딩 / 심도 블러 토글 | 엔진 코드가 구현되어 있으나 **UI 스위치가 완전히 없는 고아 상태** (`showLensGrid`는 `false` 고정, `state.breathing`/`state.blur`는 `true` 고정) | [app/main.js:558](app/main.js#L558), [app/main.js:583](app/main.js#L583), [app/main.js:3800](app/main.js#L3800), [app/main.js:3945](app/main.js#L3945) | 🔴 극심 |

### 1.4 장비 (Rig) · 조명 (Lighting) · 세트 (Set & Props) · 인물 (Cast & Pose)

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| 카메라 장비(20종 리그, 자동 추천, 공간 간섭 진단, 높이 자동 맞춤) | 프로 전용: 우측/하단 레일 `장비`(`R`), **또는 3-뷰 카메라 칸 헤더의 `[data-vrig]` 태그 클릭** | [index.html:59](index.html#L59), [index.html:216-219](index.html#L216-L219) | 🟡 중간 |
| 크레인 수동 조작 모드 (스윙·붐·암 길이) | 3D에서 크레인 암 클릭(안내 없음), 또는 `장비` 패널 안의 `#rigCrane` 버튼 → 하단 `#craneBar` + 3D 링 활성화 | [index.html:136-140](index.html#L136-L140), [app/main.js:3368](app/main.js#L3368), [app/main.js:4364](app/main.js#L4364) | 🟠 높음 |
| 조명 추가(프로 60+ 기종 2단계 폴더 / 간편 6역할) & 그립 프레임(실크·플래그·넷) | 레일 `조명`(`L`) → `조명 추가` 탭. 그립 프레임의 `조명과 인물 사이로` 자동 배치는 배치 후 `#lightEdit` 안. (`palTools`에 `lightAdd`가 정의돼 있지만 데스크톱 `#palette`엔 누락) | [index.html:221-225](index.html#L221-L225), [app/data.js:1065](app/data.js#L1065), [app/main.js:4311-4330](app/main.js#L4311-L4330) | 🟡 중간 |
| 개별 조명 편집(밝기·높이·모디파이어·CCT/HSI/젤·빔각·고보·팬/틸트·재조준) | `조명 > 배치된 조명` 목록 선택 또는 3D에서 조명 클릭 → `#lightEdit` 표시. 단, 데스크톱에서 `조명`을 열면 `배치된 조명`+`조명 추가`+`시간·날씨` 3섹션이 세로로 한꺼번에 펼쳐져 편집기가 스크롤 아래로 밀림 | [index.html:223](index.html#L223), [app/main.js:4319-4330](app/main.js#L4319-L4330), [app/data.js:1048](app/data.js#L1048) | 🟡 중간 |
| 햇빛 · 시간대 · 날씨 · 계절 | `조명 > 시간 · 날씨` 탭; **3D 캔버스에서 태양 원반을 직접 좌우 드래그하면 시각이 바뀜(UI 안내 없음)**; 햇빛 개별 편집(`월·시각·날씨·북쪽 방위`)은 `배치된 조명`에서 `햇빛` 항목 선택 시에만 노출 | [index.html:225-230](index.html#L225-L230), [app/main.js:4303-4310](app/main.js#L4303-L4310) | 🟠 높음 |
| 바닥 조도 히트맵 (`showHeat`) | 3D 바닥 lux 분포 + 범례(`drawHeatLegend`)까지 완성되어 있으나 **켜는 UI 버튼이 전무한 고아 기능** | [app/main.js:2593-2600](app/main.js#L2593-L2600), [app/main.js:2987](app/main.js#L2987), [app/main.js:3003](app/main.js#L3003) | 🔴 극심 |
| 공간 설정(방 크기·외부 배경·천장·벽 마감) | 레일 `세트`(`T`) → `공간` 탭 | [index.html:234-242](index.html#L234-L242) | 🟢 정상 |
| **직접 짓기 (벽·바닥·블록 그리기, `#buildBar`)** | **데스크톱 단절 버그!** `palTools()`가 `build`를 `group:'add'`로 정의했는데 `PAL_GROUPS`에서 `'add'` 그룹이 삭제되어 **좌측 `#palette`에 버튼이 아예 안 그려짐**. 동시에 `#camBar`는 데스크톱에서 `display:none!important`([app/app.css:1496](app/app.css#L1496)). 결국 데스크톱에서는 **`세트 > 공간` 맨 아래 `직접 짓기` 버튼(`#buildOpen`)**, 단축키 `B`, `Ctrl+K`로만 진입 가능. 폰에선 `카메라` 서랍 `.ctools`의 `짓기/벽 세우기` 또는 `세트 > 공간` | [index.html:110](index.html#L110), [index.html:157](index.html#L157), [index.html:241](index.html#L241), [app/data.js:1065](app/data.js#L1065), [app/main.js:5242-5259](app/main.js#L5242-L5259) | 🔴 극심 |
| 가구/소품 130+종 배치 & 개별 편집 | `세트 > 가구 추가`에서 클릭 배치(`#placeBar`) 또는 **데스크톱 카탈로그에서 3D 캔버스로 직접 드래그(시각 힌트 없음)**. 배치 후 `배치된 가구` 또는 3D 선택 → `#objBar` + `#propEdit` | [index.html:119-130](index.html#L119-L130), [index.html:243-244](index.html#L243-L244), [app/main.js:4246-4250](app/main.js#L4246-L4250) | 🟡 중간 |
| 줄자 (거리 측정 `#tapeBtn`) | 탑 뷰에서만 활성. 데스크톱 `#palette`에서는 **비활성 도구를 `display:none`으로 아예 숨겨**([app/app.css:2187](app/app.css#L2187)) 탑 뷰로 바꾸기 전에는 존재 자체를 알 수 없음. 폰은 `카메라 > .ctools` 또는 `#camBar` | [index.html:109](index.html#L109), [app/app.css:2187](app/app.css#L2187) | 🔴 극심 |
| 인물(A~H, 성별/강아지·나이·키·체형·출연 토글) | 레일 `인물`(`Y`) → `인물` 탭 (`#castList`) | [index.html:247-249](index.html#L247-L249), [app/main.js:4463](app/main.js#L4463) | 🟢 정상 |
| 포즈(8종) · 표정(5종) · 관절 미세조절(IK/FK 3D 점 + 바디맵) · 조이스틱 보행 | 포즈/표정은 **3D 인물 선택 시 `#objBar` 위 `#poseBar`**(폰 간편에선 `#oPose` 버튼 뒤에 접힘)와 **`인물 > 동작` 탭**에 중복. **3D 관절 드래그 점은 `인물 > 동작` 탭이 열려 있을 때만 활성화.** 조이스틱 `#joy`는 터치 기기 3D에서 인물 선택 시(폰 간편은 `#oWalk` 토글) 표시 | [index.html:123-132](index.html#L123-L132), [index.html:250](index.html#L250), [app/main.js:3414-3439](app/main.js#L3414-L3439) | 🟠 높음 |

### 1.5 샷 · 무빙 · 연속성 · 타임라인 · 스토리보드

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| **샷 무빙(15종) · 인물 동선만 · 시작/끝 키프레임(`M`) · 길이(`,`/`.`) · 속도** | 데스크톱: `카메라` 서랍 맨 아래 **그리고** `샷` 서랍에 **같은 `shot:move`가 중복 배치**(`INSP_PANE.shot`은 오직 `shot:move` 하나뿐!). 간편 데스크톱만 하단 `#tlHead`에도 중복 노출. 폰 프로: `#rail`에서 `샷` 숨김 → `더보기` 또는 샷 스트립 `^` (`#shotMenu`) → `샷 설정` | [index.html:100-103](index.html#L100-L103), [index.html:254-264](index.html#L254-L264), [index.html:296-299](index.html#L296-L299), [app/data.js:1048](app/data.js#L1048), [app/app.css:2215](app/app.css#L2215) | 🔴 극심 |
| **180° 가상선 (`shot:axis`)** | **폰**: `샷 > 가상선`. **데스크톱(`inspx`)**: `dockSecs`가 DOM을 뜯어 **좌측 팔레트 `측정·표시 > 가상선`을 눌러야 뜨는 `#axisPop` 팝업으로 강제 이주!** 우측 `샷` 패널엔 가상선이 사라짐 | [index.html:150](index.html#L150), [index.html:265-271](index.html#L265-L271), [app/data.js:1049](app/data.js#L1049), [app/main.js:5109](app/main.js#L5109) | 🔴 극심 |
| **메모 · 촬영 순서(셋업 그룹/배치도 PDF) · 테크비즈 시트** | **폰**: `샷 > 메모 / 촬영 순서 / 테크비즈`. **데스크톱**: `dockSecs`가 **상단 바 `샷 정보` (`#infoBtn`) 팝업**으로 강제 이주! 테크비즈 PDF는 `내보내기` 메뉴에도 중복 | [index.html:39](index.html#L39), [index.html:50](index.html#L50), [index.html:272-286](index.html#L272-L286), [app/data.js:1049](app/data.js#L1049) | 🔴 극심 |
| 샷 추가(`N`), 복제(`⌘D`), 삭제, 전체 재생(`P`), 샷 스트립 접기 | 하단 `.shots`. 단, **프로 모드(데스크톱·폰 공통)**에서는 `#dupBtn`, `#delBtn`을 CSS로 숨기고([app/app.css:2198](app/app.css#L2198)) 무라벨 `^` 아이콘(`#shotMore`) 안으로 감춤! 탑 뷰에서 다른 샷의 카메라 배지를 탭해 샷 전환하는 기능은 안내 없음 | [index.html:301-310](index.html#L301-L310), [app/app.css:2198](app/app.css#L2198), [app/main.js:3542](app/main.js#L3542) | 🟠 높음 |
| 스토리보드 편집(행 메모·드래그/화살표 정렬·현장사진 삭제·인라인 AI 프롬프트 복사) | `#boardView` 안에서만 노출. AI 프롬프트 복사 버튼이 `#aiModal`과 별도로 스토리보드 카드마다 존재 | [index.html:313-316](index.html#L313-L316) | 🟡 중간 |

### 1.6 전문 도구 · 프로덕션 문서 · 내보내기 · 온보딩

| 기능 | 현재 진입 경로 (데스크톱 / 세로 휴대폰) | 코드 근거 | 보물찾기 |
|---|---|---|---|
| **현장 카메라 (`#scout`, 가로 전용)** | **오직 홈 화면 좌측 `#msScout`(프로 전용)에서만 열림!** 편집 화면 안(`☰`, `더보기`, `카메라` 패널, `Ctrl+K`)에는 진입점이 아예 없어 작업 중 현장 사진을 찍으려면 홈으로 나가야 함! | [index.html:321-390](index.html#L321-L390), [index.html:453](index.html#L453), [app/main.js:7054](app/main.js#L7054) | 🔴 극심 |
| **촬영 계산기 (`#engModal` 4탭)** | 프로 전용: 상단 `☰` → `촬영 계산기`, 폰 `더보기` → `촬영 계산기`, 그리고 서랍 4곳(`cam:fmt`, `cam:lens`, `cam:focus`, `cam:expo`, `light:placed`)의 투명 링크(`.engopen`) | [index.html:46](index.html#L46), [index.html:431-435](index.html#L431-L435), [index.html:526](index.html#L526) | 🟡 중간 |
| **포커스 연습 (`#fp`)** | 홈 `#mcFocus`, 데스크톱/폰 프로 `☰` → `#fpMenuBtn`, 폰 프로 `더보기` → `포커스 연습`(**폰 간편에서는 `.litenot`으로 숨김**) | [index.html:46](index.html#L46), [index.html:392-403](index.html#L392-L403), [index.html:454](index.html#L454), [index.html:527](index.html#L527) | 🟡 중간 |
| **대본으로 컷 만들기 (`#scriptModal`)** | **입력(생성) 기능인데 데스크톱·폰 프로에서는 `내보내기` 메뉴(`#xMenu`)에 들어 있음!** 폰 간편에서는 `#xMenu`에서 숨기고 샷 스트립 `^` (`#shotMenu`)으로 옮김 | [index.html:50](index.html#L50), [index.html:308](index.html#L308), [index.html:419-424](index.html#L419-L424), [app/app.css:2170](app/app.css#L2170) | 🔴 극심 |
| 콜시트(`#callModal`) · AI 프롬프트(`#aiModal`) · 샷 리스트 복사 · CSV · 콘티 PDF · 링크/파일 공유 | 상단 우측 `내보내기` (`#exportBtn`) → `#xMenu` | [index.html:48-52](index.html#L48-L52), [index.html:407-430](index.html#L407-L430) | 🟢 정상 |
| 온보딩 3종 (`guideSteps` 5단계 투어 / `lessons` 9장 튜토리얼 / `startList` 처음 할 일 3개) | 조건부로 제각각 작동: ① 데스크톱·폰 프로 첫 방문 시 `guideSteps` 말풍선, ② 폰 간편 첫 방문 시 상단 `#startList` 칩, ③ `튜토리얼` 메뉴(`#tourBtn`/`#mcTut`/`#questBtn` — 데스크톱 `#rail`에서 `#questBtn`은 `display:none!important`!) | [index.html:66](index.html#L66), [index.html:97-98](index.html#L97-L98), [index.html:564](index.html#L564), [app/app.css:1499](app/app.css#L1499), [app/main.js:7090-7252](app/main.js#L7090-L7252) | 🟠 높음 |
| 단축키·게임패드·터치 도움말 (`#keyHelp`) | 홈 `#mcHelp`, `☰` → `#keysBtn`, 폰 `더보기` → `조작 가이드`, 키보드 `?`, 게임패드 `Select` | [index.html:537-563](index.html#L537-L563) | 🟢 정상 |

---

## 2. 조작 방식 목록 (Control & Adjuster Inventory)

현재 앱에는 값 하나를 바꾸는 **서로 다른 18가지 조작 패턴**이 공존한다. 특히 [ui/src/main.jsx](ui/src/main.jsx)의 브리지 규칙과 `app/main.js`의 커스텀 위젯이 서로 다른 레이어에서 개입하면서 조작 언어가 완전히 갈라졌다.

### 2.1 현재 사용 중인 18개 조작 패턴 전수 목록

| # | 조작 패턴 | 구현 위치 (`file:line`) | 사용처 | 주요 문제점 |
|---|---|---|---|---|
| 1 | **렌즈 링 슬라이더 (`RingSlider` / `.ax-ring`)** | [ui/src/main.jsx:132-171](ui/src/main.jsx#L132-L171), [ui/src/bridge.css:61-82](ui/src/bridge.css#L61-L82) | **오직 3곳**: `#fRange`(초점거리), `#fdRange`(포커스 링), `#nRange`(조리개) | 드래그 방향이 일반 슬라이더와 반대(`d.v0 - dx / ppu`), 높이 `40px`(<44px), 키보드 `Shift` 미세조절 없음(휠만 `Shift` 10배), 리셋 없음, `#ticks`/`#nRuler`는 CSS로 숨김([app/app.css:1626](app/app.css#L1626)) |
| 2 | **Astryx 표준 슬라이더 (`LegacySlider`)** | [ui/src/main.jsx:127-131](ui/src/main.jsx#L127-L131) | `#lightEdit`(높이·빔각·색온도·팬·틸트·색상 hue·햇빛 시각/방위), `#propEdit`(가로·깊이·높이·스케일·회전), `#poseBody`(관절 3축) | 드래그 방향 정방향, 값 표시 꺼짐(`valueDisplay="none"`), 리셋 없음, 코드 갱신을 `250ms` 폴링으로 동기화([ui/src/main.jsx:197](ui/src/main.jsx#L197)) |
| 3 | **원형 로터리 다이얼 (`.dial` / `dialize()`)** | [app/main.js:4046-4062](app/main.js#L4046-L4062), [ui/src/main.jsx:49](ui/src/main.jsx#L49) | `#lightEdit` 안에서 `<output>`이 `%`로 끝나는 **밝기(`dim`), 채도(`sat`)만** MutationObserver가 가로채 원형 노브로 치환 | 세로 드래그로 회전(슬라이더와 축이 다름), 노브는 `aria-hidden="true"`이고 1×1px 숨김 input에 포커스가 가 포커스 링이 `<output>`에 뜸([app/app.css:2251](app/app.css#L2251)), `#propEdit`의 `%` 스케일·`#scout`의 `%` 룩 세기는 적용 안 됨 |
| 4 | **네이티브 `<input type="range">`** | [index.html:352](index.html#L352), [index.html:358](index.html#L358) | `#scout` 내부 `#scLookMix`(룩 세기 %), `#scEq`(폰 35mm 환산 mm) | `[data-ax-skip]`으로 Astryx 제외 → 브라우저 기본 회색 슬라이더 노출 |
| 5 | **숨겨진 값-스텝퍼 (`ValueStep`: `‹ [Selector] ›`)** | [ui/src/main.jsx:97-98](ui/src/main.jsx#L97-L98), [ui/src/main.jsx:108-115](ui/src/main.jsx#L108-L115), [ui/src/bridge.css:44-52](ui/src/bridge.css#L44-L52) | 서랍/독 내 `.seg` 중 `items > 8`이거나 `총 글자 수 > 34`인 항목 (`#todSeg`, `#ndSeg`, `#fpsSeg`, `#axMaster`, 벽/바닥 재질 `BMATS` 등) | **드롭다운 화살표 아이콘을 CSS로 숨김**([ui/src/bridge.css:49](ui/src/bridge.css#L49)) → 값을 눌러 목록을 열 수 있는지 알 수 없음. `‹`/`›` 버튼 너비 `28px`로 터치 44px 미달([ui/src/bridge.css:51,89](ui/src/bridge.css#L51)) |
| 6 | **Astryx 칩 그리드 (`.ax-chips`)** | [ui/src/main.jsx:95-96](ui/src/main.jsx#L95-L96), [ui/src/bridge.css:29-33](ui/src/bridge.css#L29-L33) | 서랍/독 내 `.seg` 중 `items <= 8 && 총 글자 수 <= 34` (`#wxSeg`, `#seasonSeg`, `#wbSeg`, `#isoSeg`, `#shSeg`, `#aspectSeg`, `#ceilSeg`, `#finSeg`, `#roomSeg`, `#bgSeg`, `#focusSeg`, `#afSeg`, `#keepSeg`, `#easeSeg`, `.gtabs`) | 글자 수 `34자`라는 임의 기준 때문에 같은 노출 탭 안에서도 `ISO`/`WB`는 칩, `ND`는 `‹ ›`로 쪼개짐. 버튼 높이 `30px`([ui/src/bridge.css:30](ui/src/bridge.css#L30)) |
| 7 | **Astryx 세그먼트 (`SegmentedControl`)** | [ui/src/main.jsx:101-105](ui/src/main.jsx#L101-L105) | `#vpLay`, `#modeSeg`, `.tlview`(`편집`/`보드`), 아이콘 포함 `.seg` | 서랍 내 세그먼트는 높이 `26px`([ui/src/bridge.css:35](ui/src/bridge.css#L35)) |
| 8 | **비-Astryx 커스텀 칩 / 세그먼트** | [index.html:163](index.html#L163), [index.html:255](index.html#L255), [index.html:314](index.html#L314), [index.html:426](index.html#L426), [index.html:569](index.html#L569) | `#fPresets`(간편 화각), `#moves`(무빙 15종), `#shotPickS`/`#shotPickP`(`.sprow`), `#poseBar`, `#bKind`(보드 프롬프트), `#aiKind`/`#aiLang`/`#aiShots`, `#engTabs`, `#photoMark .pmparts`, `#scout .sc-modes`/`sc-list` | `SKIP` 목록 또는 클래스명(`.chips`, `.sprow`) 차이로 Astryx 미적용 → 테두리·반경·활성색·포커스 스타일이 각각 다름 |
| 9 | **Astryx 드롭다운 (`Selector`) vs 네이티브 `<select>`** | [ui/src/main.jsx:120-126](ui/src/main.jsx#L120-L126), [index.html:297](index.html#L297) | 서랍 안 모디파이어 `select[data-mod]`·고보 `select[data-gobo]` = Astryx `Selector`(하단 밑줄만 표시); 타임라인 `#tlMove` & `#engModal` 내부 `<select>` = 네이티브 `<select>` | 같은 "무빙 선택"이 서랍에선 칩(`#moves`), 타임라인에선 네이티브 `<select>`(`#tlMove`) |
| 10 | **2단계 아코디언 피커 (`picker()`) vs 2컬럼 탭 피커 (`#scRig`)** | [app/main.js:5021-5108](app/main.js#L5021-L5108), [app/main.js:6859-6887](app/main.js#L6859-L6887) | 서랍/샷정보의 `#camPick`/`#lensPick`(브랜드 클릭 → 하위 목록) vs `#scout`의 `#scRig`(좌 브랜드/우 모델 2단 컬럼 + 상단 3탭) vs `#engModal`의 네이티브 `<select>` | 동일한 카메라 150종·렌즈 140종 DB를 **3가지 완전히 다른 피커 UI**로 선택. `picker()` 목록 항목은 `min-height: 36px`([app/app.css:295](app/app.css#L295)) |
| 11 | **−/+ 버튼 스텝퍼 (4가지 변종)** | [index.html:137-139](index.html#L137-L139), [index.html:258](index.html#L258), [index.html:298](index.html#L298), [app/main.js:4463](app/main.js#L4463) | ① `#durM/P` (`.dur`, 34×30px), ② `#tlDurM/P` (`.tlb`, 28×28px), ③ 인물 키 `.hstep` (`−/+` 5cm), ④ 크레인 `#craneBar` (`◀▶`, `▲▼`, `−+`) | 4곳 모두 크기·아이콘·길게 누르기 반복 여부·키보드 지원이 제각각. 대부분 44px 미만 |
| 12 | **탭-투-타입 `<output>` (`.numedit`)** | [app/main.js:6485-6502](app/main.js#L6485-L6502) | 슬라이더 옆 `<output>` 전반 (`#fOut`, `#fdOut`, `#nOut`, `#lightEdit`, `#propEdit` 등) | 시각적 편집 힌트 없음, 키보드 탭 도달 불가(`tabindex` 없음), 스톱/거리 단위 파싱 규칙 미안내 |
| 13 | **직접 숫자 입력 (`<input type="number">`)** | [index.html:413](index.html#L413), [app/main.js:6311-6456](app/main.js#L6311-L6456) | `#callModal`(셋업 준비분/샷당 분), `#engModal`(센서·초점거리·거리·조리개·조도·높이) | 편집 서랍은 슬라이더+숨김 `numedit`인데 계산기 모달은 스핀박스 `<input type="number">` |
| 14 | **색상·젤·털색 스와치 (`.sw` / `.sw.gels`)** | [app/app.css:196](app/app.css#L196), [app/main.js:3920](app/main.js#L3920), [app/main.js:4325](app/main.js#L4325), [app/main.js:4463](app/main.js#L4463) | 조명 젤 12종(`.sw.gels`), 구도선 색 6종(`#guideMenu`), 강아지 털색(`FURS`) | **`.sw.gels button`은 `width:21px; height:21px; flex:none`**으로 터치 44px 기준의 절반 미만! |
| 15 | **수평 드래그 `<output>` + `‹ ›` (`#scF`)** | [index.html:366-368](index.html#L366-L368), [app/main.js:6901-6906](app/main.js#L6901-L6906) | `#scout` 초점거리 조절 (`#scFm`, `#scF`, `#scFp`) + 핀치 줌 + 화면 위 렌즈 비교 프레임 숫자 탭 | 좌우 드래그 지수 스케일(`2^(dx/90)`), `#scFm`/`#scFp`는 `40×40px`([app/app.css:1728](app/app.css#L1728)) |
| 16 | **세로 캔버스 타임라인 슬라이더 (`#scTrack`)** | [index.html:335-336](index.html#L335-L336), [app/main.js:6911-6915](app/main.js#L6911-L6915) | `#scout` 해·날씨 패널 시각(0~24시) | 세로 방향 드래그 + `ArrowUp/Down`/`PageUp/Down`/`Home/End` 지원 — 오히려 본편 슬라이더보다 키보드 규격이 잘 되어 있음 |
| 17 | **원형 캔버스 포커스 휠 (`#fpWheel`)** | [index.html:399](index.html#L399), [app/main.js:6070-6265](app/main.js#L6070-L6265) | `#fp` 팔로우 포커스 연습 | 원주 드래그/마우스 휠/화살표 지원 (실물 FIZ 마킹 디스크 시뮬레이션으로 도메인 적합) |
| 18 | **공간 직접 조작 (3D 기즈모 · 태양 드래그 · 바디맵 `.jdot` · 조이스틱 · D-pad · 캘리브레이션 `<textarea>`)** | [index.html:131-135](index.html#L131-L135), [index.html:179](index.html#L179), [app/main.js:3424](app/main.js#L3424) | 3D X/Y/Z·팬/틸트/롤 링, 크레인 링, 관절 3D 점, `.bodymap` 6부위 점, `#joy`, `#movePad`, `#lcalTxt` | `.jdot`은 `28×28px`(coarse에서만 `::after` 44px 확장, [app/app.css:123,2307](app/app.css#L123)); 3D 태양·관절 드래그는 키보드 대체 경로가 서랍에 있긴 하나 연결 관계가 불명확 |

### 2.2 동일 성격 값의 조작 충돌 매트릭스 (가장 큰 불일치 지점)

| 값의 종류 | 현재 앱 안에서 갈라진 조작 방식들 | 근거 (`file:line`) |
|---|---|---|
| **초점거리 (mm)** | ① 역방향 드래그 `RingSlider` (`#fRange`) + 숨김 `numedit` ② 간편 프리셋 칩 (`#fPresets`) ③ 모니터 하단 `#quickBar` 칩 ④ `#scout`의 `‹ [좌우드래그 output] ›` (`#scF`) + 핀치 ⑤ `#engModal`의 `<input type="number">` ⑥ `#scout` 폰 렌즈 환산의 네이티브 `<input type="range">` (`#scEq`) | [index.html:161-163](index.html#L161-L163), [index.html:358](index.html#L358), [index.html:366-368](index.html#L366-L368), [app/main.js:801](app/main.js#L801) |
| **퍼센트 (`0~100%` / 크기 `%`)** | ① `#lightEdit` 밝기·채도 = 세로 드래그 원형 `.dial` ② `#propEdit` 소품 스케일(%) = 가로 Astryx `Slider` ③ `#scout` LUT 세기(%) = 네이티브 `<input type="range">` (`#scLookMix`) | [app/main.js:4046](app/main.js#L4046), [app/main.js:4345](app/main.js#L4345), [index.html:352](index.html#L352) |
| **각도 (`°`: 팬·틸트·요·빔·방위·관절)** | ① 조명 팬/틸트·빔각·태양 북쪽·소품 요·관절 = Astryx `Slider` ② 소품 90° 회전 = `#objBar`/`#placeBar` 버튼(`oRotL/R`, `pRotL/R`) ③ 크레인 스윙/붐 = `#craneBar` `◀▶`/`▲▼` 스텝퍼 ④ 카메라 팬/틸트/롤 = 3D 기즈모 링 & 모니터 드래그 & 키보드 화살표(서랍에 숫자 조절기 없음!) | [index.html:120-126](index.html#L120-L126), [index.html:137-138](index.html#L137-L138), [app/main.js:3437](app/main.js#L3437), [app/main.js:4320-4355](app/main.js#L4320-L4355) |
| **유한 목록 선택 (Enum 4~15개)** | ① `.ax-chips` 칩 그리드 (`#isoSeg`, `#wbSeg`, `#wxSeg`) ② `ValueStep` `‹ [숨김 Selector] ›` (`#ndSeg`, `#todSeg`, `#fpsSeg`, `BMATS`) ③ Astryx `SegmentedControl` (`#modeSeg`, `#vpLay`) ④ 비-Astryx `.chips` (`#moves`) ⑤ 네이티브 `<select>` (`#tlMove`) ⑥ Astryx `Selector` (`select[data-mod]`) | [ui/src/main.jsx:88-126](ui/src/main.jsx#L88-L126), [index.html:255](index.html#L255), [index.html:297](index.html#L297) |
| **카메라 · 렌즈 대규모 목록 (140+종)** | ① 2단계 아코디언 `picker()` (`#camPick`, `#lensPick`) ② 2컬럼 탭 패널 (`#scRig`) ③ 네이티브 `<optgroup>` `<select>` (`#engModal`) | [app/main.js:5021](app/main.js#L5021), [app/main.js:6859](app/main.js#L6859), [app/main.js:6311](app/main.js#L6311) |
| **시간 / 길이 (초 · 시각 · 분)** | ① 샷 길이 = `.dur` `−/+` (`#durM/P`) ② 타임라인 길이 = `.tlb` `−/+` (`#tlDurM/P`) ③ 3D 태양 시각 = 가로 Astryx `Slider` ④ `#scout` 태양 시각 = 세로 캔버스 트랙 (`#scTrack`) ⑤ 콜시트 분 = `<input type="number">` (`#cPrep`, `#cPer`) | [index.html:258](index.html#L258), [index.html:298](index.html#L298), [index.html:335](index.html#L335), [index.html:413](index.html#L413) |
| **길이 / 거리 / 높이 (cm · m)** | ① 초점 거리 = `RingSlider` (`#fdRange`, 비선형 1/d) ② 조명 높이 / 소품 가로·깊이·높이 = 가로 Astryx `Slider` ③ 인물 키 = `.hstep` `−/+` 5cm 스텝퍼 ④ 크레인 암 길이 = `#craneBar` `−/+` 0.25m 버튼 ⑤ 계산기 거리 = `<input type="number">` | [index.html:139](index.html#L139), [index.html:173](index.html#L173), [app/main.js:4320-4355](app/main.js#L4320-L4355), [app/main.js:4463](app/main.js#L4463) |

---

## 3. 문제 진단 (Root Causes, Ranked)

소유자가 체감한 *"기능은 많은데 보물찾기 같다 + 조작이 깔끔하지 않고 통일되지 않았다"*는 개별 버튼 위치 실수가 아니라 아래 **7가지 구조적 근본 원인**에서 비롯된다.

### 1위. 기존 UI를 지우지 않고 패스를 누적해 만든 "4중 레이아웃·내비게이션 중첩"
[app/app.css](app/app.css) 하단(1300~2361행)과 [app/main.js](app/main.js) 하단(5100~7260행)은 **초기 모바일 서랍 UI 위에 데스크톱 인스펙터(`#app.inspx`), 3-뷰(`vpm`), 폰 프로 정리(`protidy`), 폰 간편(`html.lite`), Astryx 브리지 패스를 차례로 덧붙인 지층 구조**다.
- 결과적으로 같은 기능의 DOM이 2~4벌씩 남아 CSS `display:none!important`로 번갈아 숨겨진다(`#modeSeg` vs `#modeOpen` vs `.vpviews`, `#camBar` vs `.ctools` vs `#palette`, `#gThirds` vs `#gShow` vs `[data-vshow]`, `#dupBtn`/`#delBtn` vs `#shotMenu`, `#appMenuBtn` vs `#moreSheet`).
- 특히 `모드(간편/프로) × 화면(데스크톱 1뷰/3뷰 · 세로 폰)` 6가지 조합에서 **CSS 숨김 규칙끼리 충돌해 기능이 증발**하는 실제 단절이 발생했다:
  - **데스크톱 `짓기(build)` 누락**: `PAL_GROUPS`([app/data.js:1065](app/data.js#L1065))에서 `'add'` 그룹을 뺐는데 `palTools()`([app/main.js:5242-5245](app/main.js#L5242-L5245))는 `build`를 `group:'add'`로 유지했고, `#camBar`는 `display:none!important`([app/app.css:1496](app/app.css#L1496)).
  - **세로 폰 프로 `스토리보드`·`샷` 은닉**: `#rail`에서 `shot`/`#navBoard` 숨김([app/app.css:136](app/app.css#L136)) + 상단 `#topShot`/`#topBoard` 숨김([app/app.css:2198](app/app.css#L2198)) → 무라벨 `^` 아이콘(`#shotMore`) 안에만 남음.

### 2위. 데스크톱 `dockSecs()`의 DOM 강제 이주로 멘탈 모델 붕괴
[app/main.js:5109-5114](app/main.js#L5109-L5114)의 `dockSecs(true)`는 데스크톱이 되면 **원래 `카메라`와 `샷` 서랍에 있던 5개 핵심 섹션(`cam:fmt`, `shot:memo`, `shot:order`, `shot:tech`, `shot:axis`)을 물리적으로 뜯어내 상단 `샷 정보` 팝업(`#infoPop`)과 좌측 팔레트 `가상선` 팝업(`#axisPop`)으로 옮긴다.**
- 사용자는 카메라 기종·렌즈 키트를 바꾸려고 우측 `카메라` 아이콘을 눌렀는데 거기에 없고, 샷 메모·촬영 순서를 보려고 `샷` 아이콘을 눌렀는데 거기엔 `무빙`(이미 `카메라` 아래에도 중복된 것!) 딱 하나만 남는 기이한 경험을 하게 된다([app/data.js:1048-1049](app/data.js#L1048-L1049)).
- 게다가 우측 `#rail`은 데스크톱에서 **텍스트 라벨과 단축키를 `display:none!important`로 전부 숨겨**([app/app.css:1499](app/app.css#L1499)) 48px 아이콘만 덩그러니 남는다.

### 3위. Astryx 브리지의 "보이지 않는 휴리스틱 위젯 변형"과 불완전한 `SKIP` 경계
[ui/src/main.jsx](ui/src/main.jsx)는 같은 HTML `.seg`를 **옵션 개수와 한글 글자 수 합(`<= 34자`)**에 따라 칩(`.ax-chips`), `ValueStep`(`‹ [숨김 Selector] ›`), `SegmentedControl` 중 하나로 런타임에 임의 변형한다([ui/src/main.jsx:88-106](ui/src/main.jsx#L88-L106)).
- 설상가상으로 [ui/src/bridge.css:49](ui/src/bridge.css#L49)는 `ValueStep`의 드롭다운 화살표를 숨기고, [ui/src/bridge.css:55-58](ui/src/bridge.css#L55-L58)는 서랍 안 일반 액션 버튼의 테두리·배경을 제거해 `›`가 붙은 텍스트 줄로 만들어 **버튼과 라벨의 경계를 지워버렸다.**
- 동시에 슬라이더는 `RingSlider`(3개), `Astryx Slider`(나머지 서랍), `.dial`(MutationObserver로 `%` 2개만 탈취), 네이티브 `range`(`#scout`), `<input type="number">`(`#engModal`/`#callModal`)로 **5분할**되었다.

### 4위. 메뉴 의미론 불일치 ("여기에 왜 이게 있지?")
- **입력(생성) 기능**인 `대본으로 컷 만들기`와 **파괴적 초기화/앱 관리**(`처음부터 새로 시작`, `최신 버전 확인`)가 `내보내기` 메뉴(`#xMenu`)에 들어 있다([index.html:48-55](index.html#L48-L55)).
- **작업 중 현장 로케 헌팅 기능**인 `현장 카메라(#scout)`는 편집 화면에서 못 열고 **홈 화면에만** 있다([index.html:453](index.html#L453)).
- **사진으로 구도 맞추기**는 `카메라 > 샷 크기·앵글` 하위 버튼으로 파묻혔고, **전체 백업**은 `홈 > 불러오기` 안에만 숨어 있다.

### 5위. 비가시적 제스처·상태 의존 노출·고아 엔진 기능
- `numEdit`(<output> 탭 직접 입력, [app/main.js:6485](app/main.js#L6485)), `#palette` 우클릭/길게 눌러 즐겨찾기([app/main.js:5266](app/main.js#L5266)), 3D 태양 드래그, 카탈로그→3D 가구 드래그, 모니터 더블클릭 조준, `F6` 영역 점프 모두 **화면에 어포던스가 전혀 없고 다수가 키보드 불가**다.
- 비활성 도구를 회색 처리 대신 `display:none`으로 지워버려([app/app.css:2187](app/app.css#L2187)) `줄자`, `오브젝트 편집/복제/삭제`, `B 바라보기`가 존재 자체를 감춘다.
- 이미 구현된 `showHeat`(바닥 조도 히트맵), `showLensGrid`(렌즈 왜곡 격자), `twoMode`(두 손가락 돌리/팬)는 UI 진입점이 0개다.

### 6위. 접근성 하한선 위반 (44px 터치 타깃 · 4.5:1 대비 · 키보드 포커스)
- **44px 미달 다수**:
  - `.sw.gels button` **21×21px**([app/app.css:196](app/app.css#L196))
  - `.shots.folded .stog` 폰 접힘 상태 **높이 24px**([app/app.css:1233](app/app.css#L1233))
  - `.ax-step > button` **28×28px** (coarse 확장도 세로 38px·가로 28px로 미달, [ui/src/bridge.css:51,89](ui/src/bridge.css#L51))
  - `.drawer .ax-chips button` **30px**([ui/src/bridge.css:30](ui/src/bridge.css#L30)), `.drawer .astryx-segmented-control-item` **26px**([ui/src/bridge.css:35](ui/src/bridge.css#L35))
  - `.ax-ring` **높이 40px**([ui/src/bridge.css:62](ui/src/bridge.css#L62)), `.dur button` **34×30px**([app/app.css:346](app/app.css#L346)), `.tlb` **28×28px**([app/app.css:1494](app/app.css#L1494)), `.pickpanel button.pkb/.pki` **36px**([app/app.css:295](app/app.css#L295)), `.orow` **30px**([app/app.css:612](app/app.css#L612)), `.sc-round` **40×40px**([app/app.css:1728](app/app.css#L1728)), `#mcRecent .hm-dots` **28×28px**([app/app.css:1966](app/app.css#L1966))
- **4.5:1 명도 대비 위반**:
  - `lens.settings.json`은 보조 텍스트로 `--color-text-secondary: #a3a6ab`을 정의했는데([ui/themes/lens/lens.settings.json:45-48](ui/themes/lens/lens.settings.json#L45-L48)), [app/app.css:5](app/app.css#L5)는 비활성 색상인 `#8B8E94`를 `--muted`로 지정해 모든 라벨·메타·힌트에 사용했다. `#8B8E94`는 `--raise`(#1C1D20) 위에서 약 `5.0:1`로 아슬아슬하고, `--surface2`(#2E3035)나 호버/선택 배경 위에서는 **`~3.8:1`로 4.5:1 미달**이다.
  - `.ax-rail-b` 폴백 `#45484D`([ui/src/bridge.css:15](ui/src/bridge.css#L15)), `.mc-item small` 및 오버레이 `rgba(255,255,255,.55)`, `#scTrack` 눈금 `#8a909a`([app/main.js:6781](app/main.js#L6781)) 모두 배경에 따라 4.5:1 미달.
- **키보드/포커스 결함**: `.numedit` `<output>` 키보드 불가, `.dial` 포커스가 노브가 아닌 `<output>`에 표시됨, `#palette` 즐겨찾기 키보드 불가, 포커스 링 색상이 `--accent`(#C9DD4F)와 `--ink`(#ECEDEE)로 혼용([app/app.css:127,2259](app/app.css#L127)).

### 7위. 3가지 온보딩 시스템의 충돌
`guideSteps`(첫 방문 5단계), `startList`(폰 간편 3단계), `lessons`(9장 인터랙티브 미션)가 각기 다른 `localStorage` 키(`previo.guide1`, `previo.start3`, `framecontis.tour2`)와 트리거로 서로를 덮어쓴다([app/main.js:5595](app/main.js#L5595), [app/main.js:7108-7110](app/main.js#L7108-L7110), [app/main.js:7249-7253](app/main.js#L7249-L7253)). 또한 `syncLite()`는 `#coach`가 열리면 `html.lite`를 강제 해제해([app/main.js:7185](app/main.js#L7185)) 튜토리얼 도중 UI 전체가 갑자기 변신한다.

---

## 4. 새 구조 제안 (New Information Architecture)

### 4.1 5대 설계 원칙

1. **단일 기준 위치 (One Feature, One Home)**: 모든 기능은 **하나의 공식 소속(Domain)**을 가진다. 데스크톱과 세로 휴대폰은 화면 크기만 다를 뿐 **분류 체계와 탭 이름이 100% 동일**해야 한다. **`dockSecs()`의 DOM 강제 이주(`#infoPop`, `#axisPop`)는 완전히 폐기**한다.
2. **`간편` / `프로`는 "단계적 노출"만 제어한다**: 모드를 바꾼다고 기능의 주소가 다른 메뉴로 이사 가면 안 된다(예: `대본으로 컷 만들기`나 `파일 가져오기`가 `내보내기` ↔ `더보기` ↔ `샷 메뉴`로 이동하는 현상 전면 제거). 프로 전용 항목은 해당 탭 내부에 자연스럽게 추가되거나(`data-pro`), `프로 기능 더 보기` 1줄 안내로 전환 가능하게 한다.
3. **비활성 도구는 숨기지 않고 이유와 함께 비활성화**: `줄자`(탑 뷰 전용), `B 바라보기`(B 출연 시), `선택 객체 액션`은 `display:none`으로 증발시키지 않고 `disabled` + 툴팁/보조 문구("탑 뷰에서 사용")로 존재를 학습시킨다.
4. **행위 중심 메뉴 분리**:
   - **프로젝트/앱 메뉴 (`☰`)**: 홈, 모드 전환(`간편`/`프로`), 새 프로젝트/가져오기/전체 백업, 현장 카메라, 촬영 계산기, 포커스 연습, 튜토리얼, 조작 가이드, 초기화, 버전/문의.
   - **만들기 / 편집 작업공간**: `카메라` · `조명` · `세트` · `인물` · `샷` 5개 고정 도메인(프로의 `장비`는 `카메라` 도메인의 하위 탭 `장비`로 통합해 최상위 탭을 5개로 고정 — 세로 폰 하단 탭바에 딱 맞음!).
   - **내보내기 (`내보내기`)**: 순수하게 **결과물 출력·공유**만 담는다(AI 프롬프트, 샷 리스트 복사, CSV, 콘티 PDF, 테크비즈 PDF, 콜시트 PDF, 링크 공유, `.previo` 저장/공유). `대본으로 컷 만들기`는 샷을 **생성**하는 기능이므로 **샷 바의 `＋ 샷` 옆(또는 `샷` 도메인)**으로 옮긴다.
5. **검색(`Ctrl+K`)은 보조 고속도로**: 모든 기능은 시각적 메뉴로 2탭(데스크톱 2클릭) 안에 도달 가능해야 하며, 검색은 데스크톱과 세로 휴대폰 모두에서 열 수 있는 보조 빠른 실행기로 제공한다.

### 4.2 전체 기능의 단일 공식 위치표 (Canonical Home Map)

| 최상위 도메인 | 하위 탭 (공통) | 포함 기능 (프로 전용은 `[프로]`) |
|---|---|---|
| **1. 카메라 (`C`)** | **구도 · 렌즈** | 샷 크기/앵글 원탭, **사진으로 구도 맞추기 + 사진 겹치기**, 초점거리(mm), `렌즈 바꿀 때 샷 크기 유지/제자리`, `렌즈별 거리 비교` |
| | **초점 `[프로]`** | AF/MF, AF 대상, 포커스 링(m/∞), 3D 초점면 표시 토글(상시 토글화), DoF 바, 링 캘리브레이션, `심도·회절 계산기 ↗` |
| | **노출 `[프로]`** | 조리개(T/f), 셔터, ISO, ND, WB, 자동 노출, 노출 상태 미터, `조도·스톱 계산기 ↗` |
| | **바디 · 포맷** | 카메라/센서 `[프로]`, 렌즈 키트 `[프로]`, 화면비, 프레임레이트 `[프로]`, `렌즈 왜곡 격자` 토글 `[프로]`(기존 고아 기능 복구), `카메라·화각 계산기 ↗` |
| | **장비 `[프로]`** | 20종 카메라 리그(자동/수동), 공간 간섭 진단 + 높이 맞춤, **크레인 수동 조작 진입 버튼** |
| **2. 조명 (`L`)** | **배치 · 편집** | 배치된 조명 + 햇빛 + 그립 목록(선택 시 바로 아래 인라인 편집), `바닥 조도 히트맵` 토글 `[프로]`(기존 고아 기능 복구), `조도·합산 계산기 ↗` |
| | **추가** | 프로 60+ 기종 2단계 카탈로그 / 간편 6역할 + 그립 프레임 |
| | **환경 (시간·날씨)** | 시간대 프리셋, 날씨, 계절, 햇빛 켜기/끄기 + 월/시각/북쪽 방위 |
| **3. 세트 (`T`)** | **공간 · 짓기** | 방 크기, 외부 배경, 천장 높이, 벽 마감, **직접 짓기(벽·바닥·블록) 시작 버튼** |
| | **가구 추가** | 130+ 소품 카테고리 + 검색 필터(추가 권장) + 클릭/드래그 배치 |
| | **배치된 가구** | 배치 목록 + 선택 가구 인라인 편집(치수/스케일/회전/재질/벽 붙이기/복제/삭제) |
| **4. 인물 (`Y`)** | **배역** | 인물 A~H 선택/추가/삭제, 이름, 성별/강아지, 나이, 키, 체형/털색, 이 샷 출연 토글 |
| | **동작 · 표정** | 8종 포즈, 5종 표정, 바디맵 + 관절 미세조절, 3D 관절 점 편집 토글 |
| **5. 샷 (`H`)** | **무빙 · 길이** | 15종 무빙, `＋ 인물 동선만`, 시작/끝 키프레임 전환, 길이(초), 속도 곡선(부드럽게/일정하게) |
| | **가상선 (180°)** | 기준 인물, 기준 샷, 위반 경고, 의도적 넘김 체크, 가상선·시선 표시 토글 |
| | **메모** | 화면 설명/액션, 대사, 연출 메모 |
| | **촬영 순서 `[프로]`** | 드래그 순서 편집, 방향별 자동 셋업 정리, 셋업 배치도 PDF |
| | **테크비즈 `[프로]`** | 전체 광학/장비/거리 스펙표, 테크비즈 PDF 인쇄 |
| **뷰포트 표시 (Stage HUD)** | 뷰포트 상단 바 | **보기 전환 (`3D`/`모니터`/`탑`, 데스크톱 `1/3` 분할)**, **표시 옵션 팝오버** (구도선 8종+뒤집기+색+굵기, 3D 그리드 토글, 폴스컬러 `[프로]`, 가상캠[터치], 전체화면) |
| **샷 스트립 & 스토리보드** | 하단 고정 바 | 샷 카드 목록(접기/펴기 44px 핸들), `＋ 샷`, `대본→컷` 버튼, `전체 재생`, 현재 샷 빠른 액션(`복제`/`삭제`), **`편집 ↔ 스토리보드` 토글** |
| **전용 스튜디오 도구 (`☰` + 홈)** | 전체 화면 / 모달 | **현장 카메라 (`#scout`, 가로 전용 — 편집 중 `☰` 및 `카메라 > 바디·포맷`에서도 바로 열기!)**, **촬영 계산기 (`#engModal`)**, **포커스 연습 (`#fp`)**, **튜토리얼**, **조작 가이드(`?`)** |

> **핵심 효과**: 데스크톱에서 `카메라`를 누르면 카메라/렌즈/초점/노출/장비가 다 있고, `샷`을 누르면 무빙/가상선/메모/촬영순서/테크비즈가 다 있다. 휴대폰에서도 **글자 하나 다르지 않은 똑같은 5개 도메인**이 하단 탭바에 그대로 놓인다.

---

### 4.3 데스크톱 레이아웃 (≥1000×560)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [☰ 메뉴] [PREVIO]  씬 제목 [저장됨]     [↶][↷]  [🔍 검색 ⌘K] [1|3] [편집|보드] [내보내기 ▾] │
├─────┬────────────────────────────────────────────────────┬───────────────────┤
│도구 │  [3D | 모니터 | 탑]  [표시 ▾]  [맞춤] [전체화면]    │ [카메라][조명][세트]│
│     │                                                    │ [인물] [샷]  [✕]  │
│이동 │                 3D / 모니터 / 탑                    ├───────────────────┤
│끌기 │                  (1뷰 또는 3뷰)                     │ 하위 탭 (언더라인)  │
│축   │                                                    │ 구도·렌즈|초점|노출 │
│수평 │                                                    │ 바디·포맷|장비      │
│A보기│                                                    ├───────────────────┤
│B보기│   (객체/크레인/짓기 선택 시에만 하단 컨텍스트 바)     │                   │
│──── │   [객체명 | 회전 | 옮기기 | 복제 | 삭제 | 닫기]      │   선택 탭 컨트롤    │
│짓기 │                                                    │   (1개 탭만 표시,  │
│줄자 │                                                    │    스크롤 최소화)  │
│──── │                                                    │                   │
│초점 │                                                    │                   │
│표시 │                                                    │                   │
└─────┴────────────────────────────────────────────────────┴───────────────────┘
│ [▾ S01·MS·35mm] [S01][S02][S03]  [＋ 샷] [대본→컷] [복제] [삭제] [▶ 전체재생] │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **좌측 캔버스 도구 스트립 (`#palette` 슬림화, 64px 아이콘+짧은 라벨)**: 오직 **뷰포트 안에서 직접 손으로 조작하는 도구**만 둔다(`끌기/축`, `수평`, `A/B 보기`, `맞춤`, **`짓기` 복구!**, `줄자`(탑 뷰 아닐 땐 disabled+안내), 선택 시 `회전/복제/삭제`). 즐겨찾기 숨김 우클릭 기능은 없애거나 상단 고정 3칸으로 명시적 편집 버튼을 둔다.
- **우측 통합 인스펙터 (`#drawer` + 상단 5도메인 텍스트+아이콘 탭)**: 기존 48px 아이콘 전용 `#rail`을 폐지하고 인스펙터 상단에 **라벨이 보이는 5개 도메인 탭(`카메라 · 조명 · 세트 · 인물 · 샷`)**을 둔다(접었을 때는 우측 가장자리에 라벨 포함 세로 탭 5개 표시). **`#infoBtn`/`#infoPop`과 `#axisPop`을 제거**한다.
- **인스펙터 내부 아코디언 난장판 정리**: 현재 데스크톱은 5개 섹션을 한 번에 세로로 펼쳐(`INSP_PANE`) 끝없이 스크롤해야 하는데, **하위 탭 1개씩 표시(모바일과 동일 구조)**로 통일해 시선 이동과 DOM 높이를 60% 이상 줄인다.
- **상단 바 통합**: `편집 | 보드` 전환을 상단 바 우측(`내보내기` 왼쪽)으로 올려 샷 스트립을 접어도 스토리보드로 바로 이동할 수 있게 한다.

---

### 4.4 세로 휴대폰 레이아웃 (Portrait Only, `<1000px`)

```
┌─────────────────────────────────────────┐
│ [☰] 제목(탭해 수정)  [↶] [보드] [내보내기] │  ← 48px 상단 바 (모두 44px+ 타깃)
├─────────────────────────────────────────┤
│ [3D | 모니터 | 탑]    [표시▾] [⛶]        │  ← 뷰포트 상단 HUD (모드 무관 고정!)
│                                         │
│                                         │
│              3D / 모니터 / 탑            │  ← 뷰포트 (시트 닫힘 시 전체 화면)
│           (세로 화면비 최적 활용)         │
│                                         │
│   (객체/카메라/짓기/크레인 선택 시        │
│    컨텍스트 1줄 액션 바 표시)             │
├─────────────────────────────────────────┤
│ [▲ S01 · MS · 35mm] [＋샷] [▶] [⋯]       │  ← 44px 접힘/펼침 샷 바 (스토리보드/복제/삭제/대본→컷)
├─────────────────────────────────────────┤
│ [카메라]  [조명]  [세트]  [인물]  [샷]    │  ← 56px 고정 5탭 하단 내비게이션 (항상 보임!)
└─────────────────────────────────────────┘
```

- **세로 폰 핵심 개선 6가지**:
  1. **하단 5탭 고정(`카메라 · 조명 · 세트 · 인물 · 샷`)**: `더보기(#moreSheet)`라는 2차 블랙홀을 없앤다! 프로의 `장비`는 `카메라 > 장비` 탭으로, 앱 전역 도구(`현장 카메라`, `촬영 계산기`, `포커스 연습`, `튜토리얼`, `조작 가이드`, `모드 전환`, `홈`, `검색`)는 상단 좌측 **`☰` 메뉴** 1곳으로 통일한다(`html.lite`에서 `#appMenuBtn` 숨김 폐지).
  2. **상단 바에 `보드` 버튼 상시 노출**: 폰 프로에서 `스토리보드`가 증발하던 문제를 완전히 해결한다.
  3. **뷰포트 전환 바 통일**: `html.lite`의 `#modeOpen` 드롭다운 분기를 없애고, 프로·간편 모두 **동일한 `3D | 모니터 | 탑` 3칸 세그먼트(44px 높이)**로 고정한다.
  4. **샷 스트립 접힘 핸들 44px 보장**: 현재 `24px`인 `.shots.folded .stog`([app/app.css:1233](app/app.css#L1233))를 **44px 요약 바**(`▲ S01 · MS · 35mm` + `＋샷` + `▶`)로 바꾸어 접혀 있어도 현재 샷 파악·추가·재생이 1탭에 가능하다.
  5. **바텀 시트 3단 높이 (`40% 반열림` / `82% 전체` / `닫힘`)**: `카메라` 시트를 열어도 위쪽 50%+ 영역에서 모니터/3D 변화를 실시간으로 보며 조작한다.
  6. **현장 카메라(`#scout`) 가로 전용 유지**: `☰ → 현장 카메라` 또는 `카메라 > 바디·포맷 → 현장 카메라로 측정`에서 열면 기존처럼 가로 회전 안내(`.sc-turn`)와 `screen.orientation.lock('landscape')`가 작동하고, 닫으면 원래 편집하던 샷으로 세로 복귀한다.

---

### 4.5 발견성(Discovery) 체계 설계

| 발견 장치 | 현재 문제 | 새 구조 설계 |
|---|---|---|
| **항상 보이는 텍스트 라벨** | 데스크톱 `#rail` 라벨 숨김, `#shotMore` 무라벨 `^`, `#modeSeg` 좁은 화면 아이콘만 | 모든 1차 내비게이션(데스크톱 인스펙터 탭·좌측 도구·폰 하단 5탭)에 **아이콘+한글 라벨 상시 표시**. 무라벨 `^` 폐기 |
| **검색 (`Ctrl+K` / `☰ > 기능 검색`)** | 데스크톱 상단에만 존재, 폰 불가 | 데스크톱 상단 바 + 폰 `☰` 최상단에 **검색 입력창** 배치. 기능명·동의어("180도"→가상선, "사진"→사진으로 구도, "LUT"→현장 카메라, "히트맵"→조도 히트맵)로 즉시 해당 탭을 열고 포커스 이동 |
| **행동 유도 빈 상태 (Empty States)** | 배치된 조명/가구가 비어 있거나, 메모/사진이 없을 때 텅 빈 여백 | 예: `조명 > 배치·편집` 비어 있을 때 → `"아직 조명이 없어요"` + `[＋ 조명 추가하러 가기]` 버튼; `세트 > 배치된 가구` → `[＋ 가구 추가]` / `[직접 짓기]`; `샷 > 가상선` 인물 1명일 때 → `"인물 B를 추가하면 180° 가상선이 활성화돼요"` + `[인물 B 추가]` |
| **단일 온보딩 시스템** | `guideSteps` + `startList` + `lessons` 3중 충돌 | **하나의 점진적 체크리스트**로 통합: 첫 프로젝트 진입 시 1줄 닫기 가능한 배너(`처음 시작하기 0/4 ▾` — ① 인물 옮기기 ② 카메라/모니터 보기 ③ 샷 추가 ④ 스토리보드 보기) → 완료 시 자연스럽게 `9단계 튜토리얼`과 `조작 가이드(?)`로 연결. `guideSteps` 강제 팝업과 `syncLite()` 강제 해제 폐지 |
| **숨김 제스처의 명시적 UI 짝꿍** | 3D 태양 드래그·카탈로그 드래그·더블클릭 조준·`numedit` 존재를 모름 | 모든 제스처 기능에 **반드시 눈에 보이는 버튼/입력 UI를 1차 경로**로 두고, 해당 패널 힌트 1줄에 단축 제스처 표기(예: `"3D에서 태양을 직접 끌어도 움직여요"`) |

---

## 5. 조작 통일안 (Unified Control System)

### 5.1 핵심 목표: 18가지 패턴 → **6개 표준 컨트롤 + 2개 도메인 물리 컨트롤**

[ui/src/main.jsx](ui/src/main.jsx)의 `ValueStep` 글자수 휴리스틱(`<=34자`), `dialize()`의 `%` 가로채기, `bridge.css`의 버튼 테두리 박탈을 모두 제거하고 **값의 데이터 타입에 따라 1:1로 결정되는 단일 조작 문법**을 확립한다.

### 5.2 6+2 표준 컨트롤 카탈로그

| 표준 코드 | 컨트롤 이름 | 사용 기준 (어떤 값에 쓰나) | 시각 형태 & 구성 |
|---|---|---|---|
| **C1** | **`ValueSlider` (표준 수치 슬라이더 + 직접 입력 + 리셋)** | **연속/준연속 수치 전체**: 초점거리, 초점 거리, 조리개, 밝기(`%`), 채도(`%`), 색온도(`K`), 빔각(`°`), 팬/틸트/요(`°`), 높이/치수(`m`), 스케일(`%`), 관절 각도(`°`), LUT 세기(`%`), 폰 환산(`mm`), 태양 시각 | 상단 1줄: `[라벨]` — `[편집 가능한 값 버튼 (예: 35mm ✎)]` `[↺ 리셋(기본값 아닐 때)]` <br>하단 1줄: **44px 터치 영역의 정방향 슬라이더** (+ 중요 눈금 마크 클릭 점프). **초점거리·포커스·조리개**만 눈금 표시가 있는 광학 스킨(옵션 `scale="optical"`)을 쓰되 **드래그 방향(좌→우 증가), 키보드, 직접 입력, 리셋 계약은 100% 동일!** |
| **C2** | **`Stepper` (정수/이산 스텝퍼)** | **작은 범위의 이산 단계**: 샷 길이(`초`), 인물 키(`5cm`), 크레인 스윙/붐/암, 콜시트 준비/샷당 시간(`분`), 샷 이전/다음 | `[− (44×44)]` `[값 탭→직접입력 (44px)]` `[+ (44×44)]`. 길게 누르기 연속 증감 지원 |
| **C3** | **`Segmented` (2~4개 배타 선택)** | **옵션 2~4개**이면서 텍스트가 짧은 전환: `3D/모니터/탑`, `1뷰/3뷰`, `편집/보드`, `AF/MF`, `T값/f값`, `시작/끝`, `부드럽게/일정하게`, `CCT/HSI/젤`, `벽/바닥/블록`, `이미지/영상`, `EN/한국어`, `사진/동영상` | Astryx `SegmentedControl`, 높이 `44px`(데스크톱 `36px` 최소, 터치 `44px`), 모든 항목 라벨 상시 표시 |
| **C4** | **`ChipGroup` (5~10개 한눈에 보기 선택)** | **옵션 5~10개**로 자주 비교·클릭하는 열거형: 샷 크기(`EWS`~`ECU`), 앵글, `ISO`, `셔터`, `ND`, `WB`, `화면비`, `FPS`, `시간대`, `날씨`, `계절`, `방 크기`, `외부 배경`, `천장`, `벽 마감`, `포즈`, `표정`, `무빙(그룹별)` | 균일한 래핑 칩 그리드(버튼 높이 `44px` 터치 / `34px` 데스크톱). **글자 수가 길다고 `‹ ›`로 몰래 접히지 않는다!** |
| **C5** | **`Select` / `SearchPicker` (11개 이상 또는 계층형 목록)** | **옵션 11개 이상**: 모디파이어, 고보, 재질(9+종), **카메라 150+종, 렌즈 140+종, 조명 60+종, 가구 130+종** | 단일 11~25개 = Astryx `Selector`(드롭다운 화살표 항상 표시!). 계층형 30+개 = **단일 `SearchPicker`**(상단 검색바 + 좌/상단 브랜드 칩 + 모델 목록, `44px` 행 높이). `#camPick`, `#lensPick`, `#scRig`, `#engModal` 모두 이 1개 피커로 통일 |
| **C6** | **`Toggle` / `SwatchGroup` (켜기·끄기 & 색상 선택)** | 불리언 토글(가상선 표시, 폴스컬러, 3D 그리드, 조도 히트맵, 렌즈 왜곡 격자, 튜토리얼 안내) & 색상(젤 12종, 구도선 6색, 강아지 털색) | 불리언 = 라벨+스위치(`role="switch"`, `44px` 행). 색상 = **44×44px 터치 박스** 안의 24px 컬러 원 + 선택 체크 아이콘 + 컬러명 `aria-label` |
| **D1** | **`SpatialGizmo` (3D 캔버스 직접 조작 + 키보드/인스펙터 짝꿍)** | 3D 카메라/객체/크레인/태양/관절 드래그, 바디맵 `.jdot`(44×44px), 터치 D-pad/조이스틱 | 모든 3D 공간 조작은 인스펙터 수치(`C1`/`C2`)와 양방향 실시간 동기화되어 키보드·스크린리더 사용자도 동일 정밀도 조작 가능 |
| **D2** | **`PhysicalWheel` / `SunTrack` (전용 시뮬레이터 2종만 예외 유지)** | `#fpWheel`(팔로우 포커스 실물 휠 훈련), `#scTrack`(현장 카메라 24시간 일출·골든아워·구름 세로 차트) | 훈련/현장 차트 목적상 물리 형상을 유지하되, 아래 5.3 공통 키보드·접근성 규격을 동일하게 적용 |

### 5.3 모든 컨트롤 공통 상호작용 계약 (Unified Behavior Contract)

| 항목 | 통일 규격 |
|---|---|
| **드래그 방향** | **모든 슬라이더(`C1`)는 예외 없이 좌→우(최소→최대) 정방향.** 기존 `RingSlider`의 역방향 드래그(`d.v0 - dx / ppu`) 제거 — 광학 눈금 스킨을 유지하더라도 손가락/마우스가 오른쪽으로 가면 값이 커지게 통일한다. |
| **탭 / 클릭** | 트랙/눈금 마크 클릭 → 해당 값으로 즉시 이동. 칩(`C4`)/세그먼트(`C3`)는 1탭 즉시 반영. |
| **직접 숫자 입력** | 모든 `C1`·`C2`의 값 표시를 **명시적 `<button class="val-btn" aria-label="초점거리 직접 입력">` (점선 밑줄 또는 미세한 편집 배경 + 호버/포커스 강조)**으로 구현 → 클릭·`Enter`·`Space`로 인라인 `<input inputmode="decimal">` 활성화, `Enter` 확정, `Esc` 취소. **100% 키보드 도달 가능!** |
| **키보드 조작** | 모든 `C1`·`C2`·`D2`: `←/↓` (−1 step), `→/↑` (+1 step), **`Shift + 화살표`** (미세조절 0.1× 또는 1/3스톱), **`PageUp/PageDown`** (큰 단위 10× 또는 1스톱/표준 프라임 점프), **`Home/End`** (최소/최대). |
| **리셋 (기본값 복원)** | `C1`·`C2`에서 현재 값이 기본값과 다를 때 값 옆에 작은 `↺` 버튼 표시(또는 값 버튼 더블클릭 / 키보드 `Backspace`·`Delete` on slider) → 1회 실행으로 기본값 복원 + 토스트 `실행 취소` 제공. |
| **단위 표기** | 항상 값 뒤에 공백 없이 일관 표기(`35mm`, `T2.8`, `1.80m`, `∞`, `5600K`, `85%`, `−15°`, `3초`). 음수는 하이픈(`-`) 대신 유니코드 마이너스(`−`), 숫자는 `font-variant-numeric: tabular-nums` + `--f-num` 고정폭 적용. |
| **터치 타깃 & 대비** | `@media (pointer:coarse)`가 아니라 **기본값 자체를 44px(모바일)·36px+(데스크톱)로 설계**하되, 세로 휴대폰에서는 모든 버튼·칩·스와치·스텝퍼·행 높이가 **최소 44×44px** 충족. 보조 텍스트 토큰 `--muted`를 `#A3A6AB`(배경 `#1C1D20` 대비 **6.8:1**, `#2E3035` 대비 **5.1:1**)로 상향하고, `#8B8E94`는 오직 비활성(`disabled`) 전용으로 격리. |
| **단일 포커스 링** | 앱 전역에 단 하나의 규칙 적용: `:focus-visible { outline: 2px solid #ECEDEE; outline-offset: 2px; }` (Astryx `lens.settings.json`의 `--focus-outline-color: #ecedee`와 100% 일치). |
| **액션 버튼 위계** | [ui/src/bridge.css:55-58](ui/src/bridge.css#L55-L58)의 "서랍 안 모든 버튼을 투명 텍스트+`›`로 바꾸는 규칙" 폐기! <br>① **Primary**(화면당 최대 1개, 라임): `내보내기`, `놓기`, `완료`, `컷 만들기` <br>② **Secondary**(테두리 버튼): `자동 노출`, `사진으로 구도`, `직접 짓기`, `복제`, `방향별 자동 정리`, `PDF` <br>③ **Destructive**(빨간 텍스트/테두리): `삭제`, `초기화` <br>④ **Link**(아이콘+`↗`): `촬영 계산기` 이동 링크(`.engopen`)만 예외적으로 텍스트 링크 유지 |

### 5.4 기존 컨트롤 → 신규 표준 컨트롤 1:1 매핑 테이블

| 현재 요소 (`id` / 클래스) | 현재 패턴 | 신규 표준 | 구체적 변경 사항 |
|---|---|---|---|
| `#fRange` (초점거리) | `RingSlider` (역방향, 40px) + `#ticks` 숨김 + `#fPresets` | **`C1 ValueSlider` (`scale="optical"`)** + 간편일 때 상단 대표 화각 칩 5개(`C4`) | 정방향 드래그, 44px, 키보드 프라임/줌 단계 + `Shift` 미세 + 값 버튼 직접입력 + `↺` 리셋 |
| `#fdRange` (포커스 링) | `RingSlider` (역방향, 40px) | **`C1 ValueSlider` (`scale="optical"`)** | 정방향(최소초점→∞), 44px, `m`/`cm`/`∞` 직접 입력 지원 |
| `#nRange` (조리개) + `#nRuler` | `RingSlider` (역방향, 40px) + `#nRuler` 숨김 | **`C1 ValueSlider` (`scale="optical"`)** | 1/3스톱 스냅, 풀스톱 눈금 클릭 점프, `Shift` 1/3스톱 / `PageUp·Down` 1스톱 |
| `#stopSeg` (`T값/f값`), `#focusSeg`, `#keepSeg`, `#easeSeg`, `#bTool`, `#kfSeg`, `#modeSeg`, `#vpLay`, `.tlview`, `#bKind`, `#aiKind`, `#aiLang`, `#scout .sc-modes` | 혼재 (`.ax-chips`, `SegmentedControl`, raw `.seg`, `radiogroup`) | **`C3 Segmented`** | 전부 단일 Astryx `SegmentedControl` (터치 44px) |
| `#afSeg`, `#shSeg`, `#isoSeg`, `#ndSeg`, `#wbSeg`, `#aspectSeg`, `#fpsSeg`, `#todSeg`, `#wxSeg`, `#seasonSeg`, `#roomSeg`, `#bgSeg`, `#ceilSeg`, `#finSeg`, `#axPair`, `#axMaster`, `#shotPickS`/`#shotPickP` | `.ax-chips`와 `ValueStep ‹ ›`와 `.sprow`로 **임의 분열** | **`C4 ChipGroup`** (단, `#axMaster` 10컷 초과 시 `C5 Select`) | `ValueStep` 완전 폐지! 모든 옵션이 한눈에 보이고 1탭 선택. 44px 타깃 |
| `#lightEdit` 밝기(`dim`) · 채도(`sat`) | `.dial` 원형 노브 (`dialize()` 세로 드래그, 숨김 input 포커스) | **`C1 ValueSlider`** | `dialize()` 및 MutationObserver 완전 제거! 다른 조명 슬라이더(높이·빔각·K·팬·틸트)와 100% 동일 조작 |
| `#lightEdit` 높이·빔각·색온도·색상·팬·틸트 & 햇빛 월/시각/방위 & `#propEdit` 가로·깊이·높이·스케일·요 & `#poseBody` 관절 3축 | Astryx `Slider` + 숨김 `numedit` (리셋 없음) | **`C1 ValueSlider`** | 모든 항목에 클릭/키보드 가능한 값 버튼(`✎`) + `↺` 리셋 + `Shift` 미세조절 추가 |
| `#lightEdit` 젤 12종(`.sw.gels`), 구도선 색 6종, 강아지 털색 | 21×21px / 24×24px 소형 스와치 | **`C6 SwatchGroup`** | **44×44px 터치 영역** + 선택 체크 + 색명 라벨 |
| `#lightEdit` 모디파이어/고보, `#propEdit` 재질(`BMATS` 9종) | `Selector`(밑줄만) vs `ValueStep ‹ ›` | **`C5 Select`** (또는 재질 9종은 `C4 ChipGroup`) | 드롭다운 화살표 상시 노출, 44px |
| `#camPick`/`#lensPick`, `#scRig`, `#engModal` 카메라·렌즈 `<select>` | 3가지 서로 다른 피커 UI | **`C5 SearchPicker`** (공통 컴포넌트 1종) | 검색창 + 브랜드 필터 + 모델 리스트(44px 행)로 3곳 완전 통일 |
| `#durM/P` (`.dur`), `#tlDurM/P` (`.tlb`), 인물 키 `.hstep`, `#craneBar` (`◀▶▲▼−+`), `#callModal` `#cPrep`/`#cPer` | 4가지 크기/모양의 `−/+` + `<input type="number">` | **`C2 Stepper`** | 44×44px `−`/`+` + 가운데 값 탭 직접 입력 + 길게 누르기 반복 |
| `#moves` (무빙 15종) + `#tlMove` (`<select>`) | 서랍에선 raw `.chips`, 타임라인에선 `<select>` | **`C4 ChipGroup`** (정지/이동/회전/특수 4소그룹) | `#tlHead` 중복 제거로 무빙 편집은 `샷 > 무빙·길이` 1곳으로 통일 |
| `#poseBar` + `#poseBody` (포즈 8종 · 표정 5종 · 바디맵) | 상단 플로팅 칩 + 서랍 칩 + 28px `.jdot` | **`C4 ChipGroup` + `D1` 44px `.jdot`** | 바디맵 점 기본 44×44px 히트박스 보장, 3D 관절 편집 토글(`C6`) 명시 |
| `#axCross`, `#axShow`, `#tutSwitch`, `#scriptReplace`, `[data-on]`/`[data-g]` (`#scout`) | 네이티브 체크박스 + 커스텀 스위치 + `aria-pressed` 혼재 | **`C6 Toggle`** (`role="switch"`) | 모든 켜기/끄기를 44px 행 스위치로 통일 |
| `#scout` `#scF` (초점거리), `#scLookMix`, `#scEq` | `‹ [좌우드래그 output] ›` + 네이티브 `<input type="range">` | **`C1 ValueSlider`** (단, `#scF`는 가로 뷰파인더 하단에 컴팩트 `C2 Stepper` + `C1` 팝오버 또는 정방향 드래그 바) | `#scLookMix`·`#scEq` 네이티브 range 교체, `#scFm`/`#scFp` 44×44px 확대 |
| `#engModal` 수치 입력들 | `<input type="number">` + 네이티브 `<select>` | **`C2 Stepper` / `C1 ValueSlider` + `C5 SearchPicker`** | 본편과 동일한 값 편집 감각 유지(계산기 특성상 직접 입력 버튼이 즉시 포커스 가능) |
| `#fpWheel`, `#scTrack` | 전용 캔버스 위젯 | **`D2 PhysicalWheel` / `SunTrack` 유지** | 키보드(`←/→`, `Shift`, `PageUp/Down`, `Home/End`) 및 4.5:1 눈금 대비 보강 |

---

## 6. 단계별 실행 계획 (Phased Rollout Plan)

현재 리포지토리에는 **34개의 E2E 테스트 스펙**([tests/e2e/specs/](tests/e2e/specs))이 존재하며 `CLAUDE.md`에 따라 수정 후 `npm test`와 `ui/` 변경 시 `ui/dist/` 리빌드가 필수다. 한 번에 갈아엎지 않고 **작고 안전한 6단계**로 나누어 각 단계마다 테스트와 실기 검증을 통과시킨다.

### Phase 0 — 긴급 단절 복구 · 접근성 하한선 · CSS 레이어 정리 (가장 안전, 구조 불변)
- **목표**: 레이아웃을 바꾸기 전에 당장 "보물찾기 버그"와 44px·4.5:1 위반부터 즉시 해결.
- **수정 파일**:
  - [app/data.js](app/data.js): `PAL_GROUPS`([app/data.js:1065](app/data.js#L1065))에 `짓기(build)`를 `'measure'` 또는 전용 `'build'` 그룹으로 복구.
  - [app/app.css](app/app.css):
    - `--muted`를 `#A3A6AB`로 상향(4.5:1 충족), `--disabled-ink: #8B8E94` 분리.
    - 단일 `:focus-visible { outline: 2px solid #ECEDEE; outline-offset: 2px; }` 통일.
    - 44px 미만 타깃 전부 보정(`.sw.gels button`, `.shots.folded .stog`, `.dur button`, `.tlb`, `.pickpanel button`, `.orow`, `.jdot`, `.sc-round`, `#mcRecent .hm-dots`).
    - `#palette [data-group]:not([data-group="fav"]) .ptool:disabled { display:none }`([app/app.css:2187](app/app.css#L2187)) 제거 → 비활성 표시로 변경.
    - 중간에 끊긴 `@layer app`([app/app.css:2022,2152,2174,2361](app/app.css#L2152))를 단일 `@layer app` 블록으로 정리(우선순위 예측 가능화).
  - [app/main.js](app/main.js): `numEdit` `<output>`에 `role="button" tabindex="0"` + `Enter`/`Space` 트리거 추가(즉시 키보드 도달 확보).
- **위험도**: 낮음. (기존 DOM ID·이벤트 시그니처 불변)
- **검증 방법**:
  - `npm test` 중 `design.test.js`, `palette.test.js`, `build.test.js`, `phone.test.js`, `portrait.test.js`, `reviewfix.test.js`, `reviewfix2.test.js` 통과 확인.
  - 모바일 세로(390×844)에서 모든 인터랙티브 요소의 `getBoundingClientRect()` ≥ 44px 자동 점검, 대비율 4.5:1 검증, Tab 키로 `<output>` 숫자 입력 진입 확인.

### Phase 1 — 정보 구조 단일화 (`dockSecs` 폐지, 5도메인 통일, 메뉴 의미론 복원)
- **목표**: "기능이 데스크톱/폰, 간편/프로마다 딴 데로 이사 가는 문제" 완전 종결.
- **수정 파일**:
  - [index.html](index.html):
    - `#rail`을 5도메인(`카메라`, `조명`, `세트`, `인물`, `샷`)으로 통합(`rig`를 `카메라` 하위 5번째 탭 `장비`로 이동), 모든 버튼에 라벨 상시 노출.
    - `#infoBtn`/`#infoPop` 및 `#axisPop` 제거.
    - `#appMenu`(`☰`)에 `현장 카메라`, `검색`, `파일 가져오기`, `전체 백업`, `처음부터 새로 시작`, `최신 버전 확인`, `문의하기` 배치; `#xMenu`(`내보내기`)는 순수 출력/공유만 남김.
    - `대본으로 컷 만들기` 버튼을 하단 샷 스트립(`＋ 샷` 옆)과 `샷` 메뉴로 배치.
    - 세로 폰 상단 바에 `☰`(간편 포함 상시 노출) + `보드` 버튼 상시 노출; `#moreSheet` 및 `#modeOpen` 중복 분기 제거.
  - [app/data.js](app/data.js): `INSP_PANE`, `INFO_SECS`, `AXIS_SEC` 정리(데스크톱도 하위 탭 1개씩 표시).
  - [app/main.js](app/main.js): `dockSecs()` 제거, `syncLite()`에서 메뉴 이동 로직 제거, 고아 엔진 기능 2종(`바닥 조도 히트맵` → `조명 > 배치·편집`, `렌즈 왜곡 격자` → `카메라 > 바디·포맷`)과 `3D 그리드 토글`(뷰포트 `표시` 팝오버) UI 연결.
  - [app/app.css](app/app.css): `#rail .ax-rail-t { display:none!important }`, `html.lite #appMenuBtn { display:none!important }`, `html:not(.simple) #topBoard { display:none }` 등 모순 숨김 규칙 일괄 삭제.
- **위험도**: 중~높음. (E2E 테스트가 `#infoBtn`, `#axisPop`, `#moreSheet`, `#modeOpen`, `data-pane="rig"` 셀렉터를 직접 참조할 가능성 높음 → 테스트 스펙 동기 업데이트 필요)
- **검증 방법**:
  - `inspector.test.js`, `inspector2.test.js`, `protidy.test.js`, `lite.test.js`, `phone2.test.js`, `workspace.test.js`, `storyboard.test.js`, `callscript.test.js`, `commander.test.js` 실행 및 새 IA 경로 반영.
  - 데스크톱(1440×900)·세로 폰(390×844) × 간편/프로 4조합에서 섹션 1의 모든 기능 90+개가 2클릭/2탭 이내 도달되는지 체크리스트 검증.

### Phase 2 — Astryx 브리지 개편 & 6개 표준 컨트롤 도입 (`ValueSlider`, `Stepper`, `ChipGroup`)
- **목표**: 18가지 조절 패턴을 6+2 표준으로 통일.
- **수정 파일**:
  - [ui/src/main.jsx](ui/src/main.jsx):
    - `LegacySeg`의 `<=34자` 휴리스틱 및 `ValueStep` 컴포넌트 제거 → 명시적 속성(`data-ctrl="seg|chips|select"`) 기반으로만 렌더링.
    - `RingSlider`의 역방향 드래그를 정방향 `ValueSlider(scale="optical")`로 통합하고, 키보드 `Shift` 미세·`PageUp/Down`·직접 입력 버튼·리셋(`↺`)을 `ValueSlider` 1개 컴포넌트로 통합.
    - `250ms setInterval` 폴링 대신 `app/main.js`가 커스텀 이벤트(`previo:sync`)를 발행하도록 연결(성능·응답성 개선, 폴백은 느린 안전망으로만).
  - [ui/src/bridge.css](ui/src/bridge.css):
    - `.ax-step` 규칙 및 서랍 버튼 테두리 박탈 규칙([ui/src/bridge.css:44-58](ui/src/bridge.css#L44-L58)) 삭제.
    - `C1`~`C6`의 44px 터치 타깃 및 4버튼 위계(Primary/Secondary/Destructive/Link) 스타일 정의.
  - [app/main.js](app/main.js): `dialize()` 및 `.dial` MutationObserver 제거([app/main.js:4046-4062](app/main.js#L4046-L4062)); `.dur`/`.tlb`/`.hstep`/`#craneBar`를 공통 `C2 Stepper` 마크업으로 통일.
  - `ui/` 리빌드 (`npm --prefix ui run build` → `ui/dist/previo-ui.js`, `ui/dist/previo-ui.css` 갱신).
- **위험도**: 높음. (`dials.test.js`, `astryx.test.js`, `stops.test.js`가 `.dial`, `.ax-ring`, `.ax-step` 내부 DOM에 의존할 수 있음)
- **검증 방법**:
  - `astryx.test.js`, `dials.test.js`, `stops.test.js`, `edit.test.js`, `pose.test.js`, `cast.test.js`, `timeline.test.js` 실행 및 갱신.
  - 모든 슬라이더에서 좌→우 드래그 증가, 값 버튼 Enter 직접 입력, `Shift+←/→` 미세조절, `↺` 리셋, Undo 연동 수동 확인.

### Phase 3 — 대규모 피커(`SearchPicker`) 통일 및 카탈로그 검색 추가
- **목표**: 카메라 150+종·렌즈 140+종·조명 60+종·가구 130+종 탐색 경험 통일.
- **수정 파일**:
  - [app/main.js](app/main.js): `picker()`([app/main.js:5021](app/main.js#L5021))와 `#scRig`([app/main.js:6859](app/main.js#L6859)) 및 `#engModal` 카메라/렌즈 선택을 공통 `SearchPicker`(검색+브랜드+모델, 44px 행)로 통합. `#propAdd`와 `#fxAdd` 상단에 즉시 필터 검색창 추가.
  - [index.html](index.html), [app/app.css](app/app.css): 공통 피커 시트/팝오버 스타일(데스크톱 팝오버, 세로 폰 바텀 시트).
- **위험도**: 중간. (숨겨진 `#camBrand`/`#sensorSel`/`#lensBrand`/`#kitSel` `<select>` 계약은 유지하므로 광학 계산·저장 스키마 영향 없음)
- **검증 방법**:
  - `cameras.test.js`, `lenses.test.js`, `scout.test.js` 실행.
  - 한글/영문 부분 검색("알렉사", "master", "소파", "600d") 및 키보드 화살표 선택 동작 검증.

### Phase 4 — 온보딩 단일화 · 빈 상태 · 검색(`Ctrl+K`) 모바일 확장
- **목표**: 처음 쓰는 사용자의 "보물찾기" 체감 해소.
- **수정 파일**:
  - [app/main.js](app/main.js): `guideSteps`와 `startList`를 단일 점진적 체크리스트로 합치고 `syncLite()`에서 `#coach` 감지 해제 제거; 빈 조명/가구/가상선 상태에 원탭 이동 버튼 삽입; `cmdOk()`의 휴대폰 제한을 해제해 `☰ > 기능 검색`에서도 `#cmdk` 열리도록 확장(+ 동의어 키워드 매핑).
  - [index.html](index.html), [app/app.css](app/app.css): 통합 체크리스트 배너 및 모바일 전체폭 `#cmdk` 스타일.
- **위험도**: 낮음~중간.
- **검증 방법**:
  - `home.test.js`, `simple.test.js`, `commander.test.js`, `smoke.test.js` 실행.
  - `localStorage` 초기화 후 데스크톱/세로 폰 × 간편/프로 첫 방문 흐름 전수 확인.

### Phase 5 — 부가 스튜디오 도구(`#scout`, `#engModal`, `#fp`, `#callModal`) 조작계 마감
- **목표**: 편집 화면 밖 전체 화면/모달 도구까지 시각·조작 일관성 완성.
- **수정 파일**:
  - [index.html](index.html), [app/main.js](app/main.js), [app/app.css](app/app.css):
    - `#scout`: `#scLookMix`·`#scEq`를 `C1 ValueSlider`로, `#scFm`/`#scFp`를 44×44px로, `#scTrack` 눈금 색상을 `#A3A6AB`로 상향(가로 잠금 유지).
    - `#engModal`: 스핀박스 `<input type="number">`를 `C2 Stepper` 스타일로 정돈하고 결과 적용 버튼 위계 통일.
    - `#callModal`: `#cPrep`/`#cPer`를 `C2 Stepper`로 교체.
    - `#fp`: 상단/모달 버튼 44px 및 포커스 링 통일.
- **위험도**: 낮음. (독립 모듈 성격이 강함)
- **검증 방법**:
  - `scout.test.js`, `callscript.test.js`, `phase7.test.js`, `security.test.js`, 전체 `npm test` 통과 및 실기(iOS/Android 세로 편집 + 가로 현장 카메라) 최종 검증.

---

## 7. 하지 말 것 / 위험 (Anti-Patterns & Codebase-Specific Risks)

이 코드베이스의 특수성 때문에 **절대 저지르면 안 되는 10가지 함정**을 정리한다.

1. **`app/app.css` 맨 아래에 또 하나의 오버라이드 패스를 쌓지 말 것**
   - 현재 [app/app.css](app/app.css)는 2,361행에 걸쳐 `@layer app`과 비-레이어(unlayered) 규칙과 `!important`가 4번이나 뒤섞여 있다([app/app.css:2,2022,2152,2174,2361](app/app.css#L2152)). CSS Cascade 규칙상 비-레이어 규칙은 `@layer app`과 `@layer astryx-theme`을 **무조건 이겨버린다**. 새 스타일을 덧칠하지 말고, 폐기되는 구 규칙(`#camBar`, `#infoPop`, `.ax-step`, `html.lite` 숨김 등)을 **반드시 삭제**하면서 단일 `@layer app`을 유지해야 한다.
2. **Astryx 브리지의 `.ax-legacy` DOM 계약을 생각 없이 깨지 말 것**
   - [ui/src/main.jsx:35-44](ui/src/main.jsx#L35-L44)는 `app/main.js`와 34개 E2E 테스트가 기대하는 기존 ID(`#fRange`, `#nRange`, `#modeSeg`, `#rail`, `#camBrand` 등)와 이벤트 버블링을 숨겨진 `.ax-legacy` 노드로 중계한다. Phase 2에서 컴포넌트를 교체할 때도 **`el.id`와 `input`/`change`/`click` 이벤트 계약**을 보존하거나, 변경 시 `app/main.js`와 해당 `tests/e2e/specs/*.test.js`를 같은 커밋에서 함께 수정해야 한다.
3. **`innerHTML` 재빌드 + React Portal 몽키패치 함정을 방치/악화시키지 말 것**
   - [ui/src/main.jsx:206-210](ui/src/main.jsx#L206-L210)은 `app/main.js`가 `#lightEdit`, `#propEdit`, `#castList`, `#poseBody`를 매번 `innerHTML = ...`로 통째로 갈아엎을 때 React Portal이 죽지 않도록 `Node.prototype.removeChild`와 `insertBefore`를 전역 몽키패치해 버티고 있다. 새 `ValueSlider`나 `SearchPicker`가 열려 있는 동안 부모 컨테이너를 `innerHTML`로 덮어쓰면 **드래그 중단·포커스 유실**이 즉시 발생한다(현재도 `editLock`으로 겨우 막는 중, [app/main.js:4303,4345](app/main.js#L4303)). 편집기 업데이트 시 DOM 전체 교체 대신 값/속성만 갱신하거나 `editLock` 가드를 반드시 유지하라.
4. **`ui/src/`만 고치고 `ui/dist/` 리빌드를 잊지 말 것**
   - [index.html:582](index.html#L582)는 `ui/dist/previo-ui.js`와 `ui/dist/previo-ui.css`를 직접 로드하는 빌드리스 구조다. `ui/src/main.jsx`나 `ui/src/bridge.css`를 수정한 뒤 `ui/` 번들을 다시 빌드하지 않으면 앱과 테스트에 변경이 전혀 반영되지 않는다.
5. **UI 전환 중 `kfSwap()` / `canon()` 키프레임 상태를 오염시키지 말 것**
   - `PREVIO`는 무빙의 "끝" 키프레임을 편집할 때 현재 샷 객체의 좌표를 일시적으로 교체(`kfSwap`)하며 저장·썸네일 생성 시 `canon()`으로 정규화한다([app/main.js:5647](app/main.js#L5647), [app/main.js:7145](app/main.js#L7145)). 새로 추가하는 진입점(`현장 카메라`, `대본→컷`, `검색` 실행, `보드` 전환 등)을 열기 전에는 반드시 `if (play) stopPlay(); kfReset();`을 호출해 끝 키프레임 상태가 샷 시작값으로 덮어씌워지는 버그를 막아야 한다.
6. **세로 잠금(`.rothint`)과 현장 카메라(`#scout`) 가로 잠금의 상호작용을 망가뜨리지 말 것**
   - `html.scouting` 클래스([app/main.js:7029,7045](app/main.js#L7029))가 `.rothint`(세로 강제 안내)와 `.sc-turn`(가로 강제 안내)을 배타적으로 전환한다. 편집 화면에서 `#scout`를 직접 열 수 있게 경로를 추가할 때, 종료 시 `scClose()`가 **포커스를 원래 연 버튼으로 복원**하고 `html.scouting` 해제 + 세로 orientation 복귀가 누락되지 않도록 주의해야 한다.
7. **비활성 도구를 다시 `display:none`으로 숨기지 말 것**
   - 화면을 "깔끔하게" 보이려고 조건부로 버튼을 숨기면(`ptool:disabled{display:none}`, `redoBtn:disabled{display:none}` 등) 사용자는 앱에 그 기능이 있는지조차 영원히 모르게 되고, 버튼 위치가 수시로 밀려 근육 기억이 파괴된다. 레이아웃 자리를 고정하고 `disabled` + 짧은 이유 툴팁을 써라.
8. **우클릭 · 길게 누르기 · 호버 · 더블클릭을 유일한 진입 경로로 쓰지 말 것**
   - 세로 휴대폰에서는 호버·우클릭이 없고, 키보드 사용자는 더블클릭·길게 누르기를 쓸 수 없다. 즐겨찾기, 숫자 직접 입력, 3D 태양 시각, 카메라 조준 모두 **명시적 버튼이 1차 경로**여야 한다.
9. **"단순화"를 명분으로 프로 광학/제작 기능을 삭제하거나 축소하지 말 것**
   - 150+ 카메라 센서 모드, 140+ 렌즈 키트(브리딩·왜곡·이미지 서클·T/f 변환), 60+ 조명 기종과 그립, 20종 리그 간섭 진단, 180° 가상선, 셋업 자동 그룹, 테크비즈, 콜시트, 대본→컷, AI 프롬프트, 촬영 계산기, 포커스 연습, 현장 카메라(`.cube` LUT·태양 궤적·기상 API·정보 바 갤러리)는 `PREVIO`의 핵심 경쟁력이다. **단 하나의 기능도 빼지 말고**, 오직 주소와 조작 문법만 정돈해야 한다.
10. **데이터 마이그레이션 및 기존 `.previo` / `#d=` 공유 링크 호환성 파손 주의**
    - `state` 스키마(`SCHEMA`, `fixShape()`, `packProject()`)와 `localStorage` 키(`previo.*`, `framecontis.*`)는 기존 사용자의 저장 프로젝트와 공유 URL에 묶여 있다. UI 개편 과정에서 `state` 필드명이나 `localStorage` 프로젝트 저장 구조를 건드리지 말며, 온보딩 키만 통합 시 기존 완료 상태(`previo.guide1` 또는 `previo.start3`)를 읽어 기존 사용자에게 첫 방문 배너가 다시 뜨지 않게 승계해야 한다.
