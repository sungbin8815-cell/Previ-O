# 앱에 함께 넣은 라이브러리와 글꼴

앱은 바깥 서버에서 아무것도 받지 않는다. 처음 여는 순간부터 인터넷 없이도 같은 화면이 나오게 하려는 것이다.

| 폴더 | 무엇 | 판 | 라이선스 |
|---|---|---|---|
| `three/` | three.js(`three.module.min.js`)와 `GLTFLoader`, `BufferGeometryUtils`, `SkeletonUtils` | 0.160.0 | MIT |
| `sortable/` | Sortable | 1.15.0 | MIT |
| `lz-string/` | lz-string(공유 링크 압축) | 1.4.4 | MIT |
| `es-module-shims/` | 오래된 브라우저용 모듈 불러오기 | 1.10.0 | MIT |
| `mediapipe/` | 사진으로 구도(기기 안에서만 계산) | 1.2.3 | Apache-2.0 |
| `fonts/` | Pretendard 1.3.9(조각 글꼴), Archivo, Archivo Narrow(라틴) | | OFL 1.1 |

전문은 `licenses.txt`에 있고, 앱에서는 홈 메뉴의 「앱 정보」에서 열린다. 판을 올릴 때는 파일을 바꾸고 `sw.js`의 캐시 이름도 올린다.
