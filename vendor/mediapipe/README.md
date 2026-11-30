# MediaPipe (사진으로 자동 구도)

- `vision_bundle.mjs`, `wasm/vision_wasm_internal.{js,wasm}`: npm `@mediapipe/tasks-vision` 1.2.3 (2026-11-11 공개), Apache-2.0
- `pose_landmarker_lite.task`: Google MediaPipe Pose Landmarker lite (float16), https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task

앱은 "사진으로 구도"를 처음 누를 때만 이 파일들을 불러옵니다(CPU). 사진은 기기 밖으로 나가지 않습니다.
