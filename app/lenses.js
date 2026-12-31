// Cameras and lenses: the catalogue the pickers list, each with its sensor or image circle, stops and close focus.
// Loaded right after the fixed tables and fills them: this is the one file before main.js that runs as it loads.

cam('일반 규격', '', '규격', [
  ['ff', '풀프레임 (36×24)', '스틸 사진 기준 36 × 24', 36, 24],
  ['apsc', 'APS-C (23.5×15.6)', 'Sony · Fujifilm · Nikon 계열', 23.5, 15.6],
  ['apscc', 'APS-C Canon (22.3×14.9)', 'Canon 계열', 22.3, 14.9],
  ['mft', '마이크로포서드 (17.3×13)', '포서드 계열', 17.3, 13.0],
  ['one', '1형 (13.2×8.8)', '1인치형 센서', 13.2, 8.8]]);
cam('Apple', 'Apple', '스마트폰', [
  ['iphone', 'iPhone 15 Pro · 16 Pro 메인 (근사)', '1/1.28형 · 실제 초점거리 6.765mm', 9.8, 7.35, { iso: 'phone', approx: 1 }]]);
cam('ARRI', 'ARRI', '시네마', [
  ['alexa265', 'ALEXA 265', '6.5K Open Gate', 54.12, 25.58, { iso: 'arri64', res: [6560, 3100] }],
  ['alexa265c', 'ALEXA 265', '5.1K 크롭', 42.24, 25.58, { iso: 'arri64' }],
  ['alexa65', 'ALEXA 65', '6.5K Open Gate', 54.12, 25.58, { iso: 'arri65' }],
  ['alexa35', 'ALEXA 35', '4.6K 3:2 Open Gate', 27.99, 19.22, { iso: 'arri64' }],
  ['alexa35uhd', 'ALEXA 35', '4K 16:9', 24.88, 14.00, { iso: 'arri64' }],
  ['alexa35x', 'ALEXA 35 Xtreme', '4.6K 3:2 Open Gate', 27.99, 19.22, { iso: 'arri64', res: [4608, 3164] }],
  ['alexalf', 'ALEXA Mini LF', '4.5K LF Open Gate', 36.70, 25.54, { iso: 'arri32' }],
  ['alexalfuhd', 'ALEXA Mini LF', 'UHD 16:9', 31.68, 17.82, { iso: 'arri32' }],
  ['alexalf0', 'ALEXA LF', '4.5K LF Open Gate', 36.70, 25.54, { iso: 'arri32', res: [4448, 3096] }],
  ['alexamini', 'ALEXA Mini', '3.4K Open Gate', 28.25, 18.17, { iso: 'arri32' }],
  ['alexamini32', 'ALEXA Mini', '3.2K 16:9', 26.40, 14.85, { iso: 'arri32', res: [3200, 1800] }],
  ['alexamini43', 'ALEXA Mini', '2.8K 4:3 (아나모픽)', 23.76, 17.82, { iso: 'arri32' }],
  ['alexasxt', 'ALEXA SXT', '3.4K Open Gate', 28.25, 18.17, { iso: 'arri32', res: [3424, 2202] }],
  ['alexaxt', 'ALEXA XT', '3.4K Open Gate', 28.25, 18.17, { iso: 'arri32', res: [3424, 2202] }],
  ['alexaxt169', 'ALEXA XT · ALEXA', '2.8K 16:9 (HD)', 23.76, 13.37, { iso: 'arri32' }],
  ['amira', 'AMIRA', '3.2K 16:9', 26.40, 14.85, { iso: 'arri32', res: [3200, 1800] }]]);
cam('Blackmagic Design', 'Blackmagic', '시네마', [
  ['ursacine17k', 'URSA Cine 17K 65', '17K 65mm Open Gate', 50.81, 23.32, { iso: 'bm800', res: [17520, 8040] }],
  ['ursacine', 'URSA Cine 12K LF', '12K 3:2 Open Gate', 35.64, 23.32, { iso: 'bm800' }],
  ['bmcc6k', 'Cinema Camera 6K', '6K 3:2 Open Gate', 36.0, 24.0, { iso: 'bmdual' }],
  ['pyxis6k', 'PYXIS 6K', '6K 3:2 Open Gate', 36.0, 24.0, { iso: 'bmdual', res: [6048, 4032] }],
  ['pyxis12k', 'PYXIS 12K', '12K 3:2 Open Gate', 35.64, 23.32, { iso: 'bm800', res: [12288, 8040] }],
  ['ursa12k', 'URSA Mini Pro 12K', '12K 17:9 S35', 27.03, 14.25, { iso: 'bm800' }],
  ['ursa46g2', 'URSA Mini Pro 4.6K G2', '4.6K 16:9 S35', 25.34, 14.25, { iso: 'bm800', res: [4608, 2592] }],
  ['ursa46', 'URSA Mini 4.6K', '4.6K 16:9 S35', 25.34, 14.25, { iso: 'bmold', res: [4608, 2592] }],
  ['ursa4k', 'URSA Mini 4K', '4K S35', 21.12, 11.88, { iso: 'bm4k400' }],
  ['ursabg2', 'URSA Broadcast G2', '6K 16:9', 23.10, 12.99, { iso: 'bmdual', res: [6144, 3456] }],
  ['bmpc4k', 'Production Camera 4K', '4K S35', 21.12, 11.88, { iso: 'bm4k400' }],
  ['bmcc25', 'Cinema Camera 2.5K (2012)', '2.5K', 15.81, 8.88, { iso: 'bmold' }]]);
cam('Blackmagic Design', 'Blackmagic', '포켓 · 소형', [
  ['bm6k', 'Pocket Cinema Camera 6K', '6K 16:9 S35', 23.10, 12.99, { iso: 'bmdual' }],
  ['bm6kpro', 'Pocket Cinema Camera 6K Pro · 6K G2', '6K 16:9 S35', 23.10, 12.99, { iso: 'bmdual', res: [6144, 3456] }],
  ['bm4k', 'Pocket Cinema Camera 4K', '4K MFT', 18.96, 10.00, { iso: 'bmdual' }],
  ['bmpcc', 'Pocket Cinema Camera (1세대)', 'HD S16', 12.48, 7.02, { iso: 'bmold', res: [1920, 1080] }],
  ['bmmicro', 'Micro Cinema Camera', 'HD S16', 12.48, 7.02, { iso: 'bmold', res: [1920, 1080] }]]);
cam('Canon', 'Canon EOS', '시네마 EOS', [
  ['c400', 'C400', '6K FF', 36.0, 19.0, { iso: 'ctriple', res: [6000, 3164] }],
  ['c80', 'C80', '6K FF', 36.0, 19.0, { iso: 'ctriple', res: [6000, 3164] }],
  ['c50', 'C50', '7K 3:2 Open Gate', 35.9, 23.9, { iso: 'c50', res: [6960, 4640] }],
  ['c500', 'C500 Mark II', '5.9K FF', 38.1, 20.1, { iso: 'c800' }],
  ['c700ff', 'C700 FF', '5.9K FF', 38.1, 20.1, { iso: 'c800', res: [5952, 3140] }],
  ['c70', 'C70', '4K DCI S35', 26.2, 13.8, { iso: 'c800' }],
  ['c300iii', 'C300 Mark III', '4K DCI S35', 26.2, 13.8, { iso: 'c800' }],
  ['c300ii', 'C300 Mark II', '4K DCI S35', 26.2, 13.8, { iso: 'c800' }],
  ['c200', 'C200', '4K DCI S35', 26.2, 13.8, { iso: 'c800' }],
  ['c100ii', 'C100 Mark II', 'HD S35', 24.6, 13.8, { iso: 'c850' }],
  ['c300', 'C300', 'HD S35', 24.6, 13.8, { iso: 'c850' }]]);
cam('Canon', 'Canon EOS', '미러리스 EOS R', [
  ['r5c', 'R5 C', '8K FF', 36.0, 19.0, { iso: 'dual32' }],
  ['canr1', 'R1', FFS, 36.0, 24.0, { iso: 'photo' }], ['canr3', 'R3', FFS, 36.0, 24.0, { iso: 'photo' }],
  ['canr5ii', 'R5 Mark II', FFS, 36.0, 24.0, { iso: 'photo' }], ['canr5', 'R5', FFS, 36.0, 24.0, { iso: 'photo' }],
  ['canr6iii', 'R6 Mark III', FFS, 36.0, 24.0, { iso: 'photo' }], ['canr6ii', 'R6 Mark II', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['canr6', 'R6', FFS, 35.9, 23.9, { iso: 'photo' }], ['canr8', 'R8', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['canr', 'R', FFS, 36.0, 24.0, { iso: 'photo' }], ['canrp', 'RP', FFS, 35.9, 24.0, { iso: 'photo' }],
  ['canr7', 'R7', '센서 전체 (APS-C 1.6x)', 22.3, 14.8, { iso: 'photo' }], ['canr10', 'R10', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'photo' }],
  ['canr50v', 'R50 V', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'photo' }], ['canr50', 'R50', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'photo' }],
  ['canr100', 'R100', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'photo' }]]);
cam('Canon', 'Canon EOS', 'DSLR', [
  ['can1dx3', '1D X Mark III', FFS, 36.0, 24.0, { iso: 'photo' }],
  ['can5d4', '5D Mark IV', '센서 전체 (4K 동영상은 1.74배 크롭)', 36.0, 24.0, { iso: 'photo' }],
  ['can6d2', '6D Mark II', FFS, 35.9, 24.0, { iso: 'photo' }],
  ['can90d', '90D', '센서 전체 (APS-C 1.6x)', 22.3, 14.8, { iso: 'photo' }]]);
cam('Digital Bolex', 'Digital Bolex', '시네마', [
  ['d16', 'D16', '2K 16:9 (2048×1152)', 11.26, 6.34, { iso: 'd16', res: [2048, 1152] }]]);
cam('DJI', 'DJI', '시네마 · 짐벌', [
  ['r4d8k', 'Ronin 4D 8K (Zenmuse X9-8K)', '8K FF', 36.0, 24.0, { iso: 'dual40', approx: 1 }],
  ['r4d', 'Ronin 4D 6K (Zenmuse X9-6K)', '6K FF', 35.9, 24.0, { iso: 'dual50' }]]);
cam('DJI', 'DJI', '드론 · 소형', [
  ['inspire3', 'Inspire 3 (Zenmuse X9-8K Air)', '8K FF', 36.0, 24.0, { iso: 'dual40', approx: 1 }],
  ['djix7', 'Inspire 2 (Zenmuse X7)', '6K S35', 23.5, 15.7, { iso: 'photo' }],
  ['mavic3', 'Mavic 3 Pro · Cine (Hasselblad 카메라)', '센서 전체 (포서드)', 17.3, 13.0, { iso: 'photo' }],
  ['pocket3', 'Osmo Pocket 3', '센서 전체 (1형)', 13.2, 8.8, { iso: 'phone' }]]);
cam('필름', '', '필름', [
  ['imax', 'IMAX 15/70 필름', '15-perf 70mm', 70.41, 52.63, { iso: 'film' }],
  ['film65', '65mm 필름 5퍼프', '5-perf 65mm', 52.48, 23.01, { iso: 'film' }],
  ['vista', 'VistaVision 8퍼프', '8-perf 35mm (가로 주행)', 37.72, 24.92, { iso: 'film' }],
  ['still35', '35mm 스틸 필름 (135)', '36 × 24', 36.0, 24.0, { iso: 'film' }],
  ['s35film', '35mm 필름 4퍼프 (Super 35)', 'S35 4-perf', 24.89, 18.66, { iso: 'film' }],
  ['film3p', '35mm 필름 3퍼프', 'S35 3-perf', 24.89, 13.87, { iso: 'film' }],
  ['film2p', '35mm 필름 2퍼프 (테크니스코프)', 'S35 2-perf', 24.89, 9.35, { iso: 'film' }],
  ['academy', '35mm 아카데미', 'Academy 4-perf', 21.95, 16.00, { iso: 'film' }],
  ['s16', '슈퍼 16mm 필름', 'S16', 12.52, 7.41, { iso: 'film' }],
  ['std16', '16mm 필름 (표준)', '16mm', 10.26, 7.49, { iso: 'film' }],
  ['s8', '슈퍼 8 필름', 'Super 8', 5.79, 4.01, { iso: 'film' }],
  ['film645', '120 필름 6×4.5', '6×4.5 (56 × 41.5)', 56.0, 41.5, { iso: 'film' }],
  ['film67', '120 필름 6×7', '6×7 (56 × 70, 공칭)', 56.0, 70.0, { iso: 'film' }]]);
cam('Freefly', 'Freefly', '고속 시네마', [
  ['embers5k', 'Ember S5K', '5K S35 (5120×4096)', 23.04, 18.43, { iso: 'ember', res: [5120, 4096] }]]);
cam('Fujifilm', 'Fujifilm', '시네마 · 중형', [
  ['eterna55', 'GFX ETERNA 55', 'GF 4:3 Open Gate', 43.8, 32.9, { iso: 'dual32' }],
  ['gfx', 'GFX100 II', 'GF 4:3', 43.8, 32.9, { iso: 'photo' }],
  ['gfx100s2', 'GFX100S II', GF, 43.8, 32.9, { iso: 'photo' }], ['gfx100s', 'GFX100S', GF, 43.8, 32.9, { iso: 'photo' }],
  ['gfx100', 'GFX100', GF, 43.8, 32.9, { iso: 'photo' }], ['gfx100rf', 'GFX100RF (렌즈 일체형)', GF, 43.8, 32.9, { iso: 'photo' }],
  ['gfx50s2', 'GFX50S II', GF, 43.8, 32.9, { iso: 'photo' }]]);
cam('Fujifilm', 'Fujifilm', 'X 시리즈 (APS-C)', [
  ['xh2s', 'X-H2S', APS, 23.5, 15.6, { iso: 'xh2s' }], ['xh2', 'X-H2', APS, 23.5, 15.6, { iso: 'photo' }],
  ['xt5', 'X-T5', APS, 23.5, 15.6, { iso: 'photo' }], ['xt50', 'X-T50', APS, 23.5, 15.6, { iso: 'photo' }],
  ['xt4', 'X-T4', APS, 23.5, 15.6, { iso: 'photo' }], ['xs20', 'X-S20', APS, 23.5, 15.6, { iso: 'photo' }],
  ['xm5', 'X-M5', APS, 23.5, 15.6, { iso: 'photo' }], ['xe5', 'X-E5', APS, 23.5, 15.6, { iso: 'photo' }],
  ['x100vi', 'X100VI (렌즈 일체형)', APS, 23.5, 15.6, { iso: 'photo' }]]);
cam('Hasselblad', 'Hasselblad', '중형', [
  ['x2d2', 'X2D II 100C', GF, 43.8, 32.9, { iso: 'photo' }], ['x2d', 'X2D 100C', GF, 43.8, 32.9, { iso: 'photo' }],
  ['x1d2', 'X1D II 50C', GF, 43.8, 32.9, { iso: 'photo' }], ['h907x', '907X & CFV 100C', GF, 43.8, 32.9, { iso: 'photo' }],
  ['h6d100', 'H6D-100c', MF54, 53.4, 40.0, { iso: 'photo' }], ['h6d50', 'H6D-50c', GF, 43.8, 32.9, { iso: 'photo' }]]);
cam('Kinefinity', 'Kinefinity', '시네마', [
  ['mavoedge8k', 'MAVO Edge 8K', '8K 3:2 FF', 36.0, 24.0, { iso: 'kine8', res: [8192, 5456] }],
  ['mavoedge6k', 'MAVO Edge 6K', '6K 3:2 FF', 36.0, 24.0, { iso: 'kinelf', res: [6016, 3984] }],
  ['mavolf2', 'MAVO mark2 LF', '6K 3:2 FF', 36.0, 24.0, { iso: 'kinelf', res: [6016, 3984] }],
  ['mavolf', 'MAVO LF', '6K 3:2 FF', 36.0, 24.0, { iso: 'kinelf', res: [6016, 3984] }],
  ['mavos35', 'MAVO mark2 S35', '6K 3:2 S35 Open Gate', 24.0, 16.0, { iso: 'bm800', res: [6144, 4016] }]]);
cam('Leica', 'Leica', '미러리스', [
  ['sl3', 'SL3', FFS, 36.0, 24.0, { iso: 'leicalow' }], ['sl3s', 'SL3-S', FFS, 36.0, 24.0, { iso: 'sl3s' }],
  ['sl2', 'SL2', FFS, 36.0, 24.0, { iso: 'sl2' }], ['sl2s', 'SL2-S', FFS, 36.0, 24.0, { iso: 'sl2' }],
  ['q3', 'Q3 (렌즈 일체형)', FFS, 36.0, 24.0, { iso: 'leicalow' }], ['leicas3', 'S3 (중형)', '센서 전체 (45 × 30)', 45.0, 30.0, { iso: 'photo' }]]);
cam('Mamiya', 'Mamiya', '중형', [
  ['credo80', '645DF+ · Leaf Credo 80', MF54, 53.7, 40.3, { iso: 'photo' }],
  ['mamiyazd', 'ZD', '센서 전체 (48 × 36)', 48.0, 36.0, { iso: 'photo' }],
  ['mamiya645', '645 (필름)', '6×4.5 (56 × 41.5)', 56.0, 41.5, { iso: 'film' }],
  ['mamiya67', 'RZ67 · RB67 · Mamiya 7 (필름)', '6×7 (56 × 70, 공칭)', 56.0, 70.0, { iso: 'film' }]]);
cam('Nikon', 'Nikon', '시네마 · 미러리스', [
  ['nikzr', 'ZR', '6K 16:9 (R3D NE)', 35.9, 20.2, { iso: 'c50', res: [6048, 3402] }],
  ['z9', 'Z9', 'FX 8K', 35.9, 20.2, { iso: 'photo' }], ['z8', 'Z8', 'FX 8K', 35.9, 20.2, { iso: 'photo' }],
  ['z6iii', 'Z6III', FFS, 35.9, 23.9, { iso: 'photo' }], ['z6ii', 'Z6II', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['z7ii', 'Z7II', FFS, 35.9, 23.9, { iso: 'photo' }], ['zf', 'Zf', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['z5ii', 'Z5II', FFS, 35.9, 23.9, { iso: 'photo' }], ['z5', 'Z5', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['z50ii', 'Z50II', '센서 전체 (DX)', 23.5, 15.7, { iso: 'photo' }], ['zfc', 'Zfc', '센서 전체 (DX)', 23.5, 15.7, { iso: 'photo' }],
  ['z30', 'Z30', '센서 전체 (DX)', 23.5, 15.7, { iso: 'photo' }]]);
cam('Nikon', 'Nikon', 'DSLR', [
  ['d6', 'D6', FFS, 35.9, 23.9, { iso: 'photo' }], ['d850', 'D850', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['d780', 'D780', FFS, 35.9, 23.9, { iso: 'photo' }], ['d500', 'D500', '센서 전체 (DX)', 23.5, 15.7, { iso: 'photo' }]]);
cam('OM System · Olympus', '', '미러리스 (포서드)', [
  ['om1ii', 'OM System OM-1 Mark II', M43, 17.3, 13.0, { iso: 'photo' }], ['om1', 'OM System OM-1', M43, 17.3, 13.0, { iso: 'photo' }],
  ['om3', 'OM System OM-3', M43, 17.3, 13.0, { iso: 'photo' }], ['om5', 'OM System OM-5', M43, 17.3, 13.0, { iso: 'photo' }],
  ['em1x', 'Olympus OM-D E-M1X', M43, 17.3, 13.0, { iso: 'photo' }], ['em1iii', 'Olympus OM-D E-M1 Mark III', M43, 17.3, 13.0, { iso: 'photo' }],
  ['em5iii', 'Olympus OM-D E-M5 Mark III', M43, 17.3, 13.0, { iso: 'photo' }], ['em10iv', 'Olympus OM-D E-M10 Mark IV', M43, 17.3, 13.0, { iso: 'photo' }]]);
cam('Panasonic', 'Panasonic', '시네마', [
  ['eva1', 'AU-EVA1', '5.7K S35', 24.60, 12.97, { iso: 'dual25', res: [5720, 3016] }],
  ['varicamlt', 'VariCam LT', '4K S35', 24.6, 13.8, { iso: 'dual50', approx: 1 }],
  ['varicam35', 'VariCam 35', '4K S35', 24.6, 13.8, { iso: 'dual50', approx: 1 }],
  ['bs1h', 'LUMIX BS1H', '6K 3:2 FF', 35.6, 23.8, { iso: 'lumix', res: [5952, 3968] }],
  ['bgh1', 'LUMIX BGH1', M43, 17.3, 13.0, { iso: 'photo' }]]);
cam('Panasonic', 'Panasonic LUMIX', '미러리스 풀프레임', [
  ['s1h', 'S1H', '6K 3:2 FF', 35.6, 23.8, { iso: 'lumix' }],
  ['s1ii', 'S1II', FFS, 35.6, 23.8, { iso: 'photo' }], ['s1iie', 'S1IIE', FFS, 35.6, 23.8, { iso: 'photo' }],
  ['s1rii', 'S1RII', FFS, 35.8, 23.9, { iso: 'photo' }], ['s5ii', 'S5II · S5IIX', FFS, 35.6, 23.8, { iso: 'lumix' }],
  ['s9', 'S9', FFS, 35.6, 23.8, { iso: 'lumix' }], ['s5', 'S5', FFS, 35.6, 23.8, { iso: 'lumix' }],
  ['s1', 'S1', FFS, 35.6, 23.8, { iso: 'lumix' }], ['s1r', 'S1R', FFS, 36.0, 24.0, { iso: 'photo' }]]);
cam('Panasonic', 'Panasonic LUMIX', '미러리스 포서드', [
  ['gh7', 'GH7', M43, 17.3, 13.0, { iso: 'photo' }], ['gh6', 'GH6', M43, 17.3, 13.0, { iso: 'photo' }],
  ['gh5ii', 'GH5 II', M43, 17.3, 13.0, { iso: 'photo' }], ['gh5s', 'GH5S', M43, 17.3, 13.0, { iso: 'photo' }],
  ['gh5', 'GH5', M43, 17.3, 13.0, { iso: 'photo' }], ['g9ii', 'G9 II', M43, 17.3, 13.0, { iso: 'photo' }],
  ['g9', 'G9', M43, 17.3, 13.0, { iso: 'photo' }]]);
cam('Panavision', 'Panavision', '시네마', [
  ['dxl2', 'Millennium DXL2', '8K VV (RED MONSTRO)', 40.96, 21.60, { iso: 'red1600', res: [8192, 4320] }]]);
cam('Pentax', 'Pentax', 'DSLR · 중형', [
  ['p645z', '645Z', '센서 전체 (중형 44×33)', 43.8, 32.8, { iso: 'photo' }],
  ['k1ii', 'K-1 Mark II', FFS, 35.9, 24.0, { iso: 'photo' }],
  ['k3iii', 'K-3 Mark III', APS, 23.3, 15.5, { iso: 'photo' }],
  ['kp', 'KP', APS, 23.5, 15.6, { iso: 'photo' }], ['kf', 'KF', APS, 23.5, 15.6, { iso: 'photo' }]]);
cam('Phantom', 'Phantom', '고속 시네마', [
  ['flex4k', 'Flex4K', '4K 16:9', 27.6, 15.5, { iso: 'phantom', res: [4096, 2304] }],
  ['veo4k', 'VEO4K 990 · 590', '4K 16:9', 27.6, 15.5, { iso: 'phantom', res: [4096, 2304] }],
  ['tmx7510', 'TMX 7510', '1280 × 800', 23.7, 14.8, { iso: 'phantom', res: [1280, 800] }],
  ['v2640', 'v2640', '2048 × 1952', 27.65, 26.35, { iso: 'phantom', res: [2048, 1952] }]]);
cam('Phase One', 'Phase One', '중형', [
  ['iq4150', 'IQ4 150MP', MF54, 53.4, 40.0, { iso: 'photo' }],
  ['iq4100t', 'IQ4 100MP Trichromatic', MF54, 53.4, 40.0, { iso: 'photo' }],
  ['iq3100', 'IQ3 100MP', MF54, 53.7, 40.4, { iso: 'photo' }]]);
cam('RED', 'RED', 'DSMC3 (현행)', [
  ['vraptorx', 'V-RAPTOR [X] 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'red', res: [8192, 4320] }],
  ['vraptor', 'V-RAPTOR 8K VV', '8K 17:9', 40.96, 21.60, { iso: 'red' }],
  ['vraptorxl', 'V-RAPTOR XL 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'red', res: [8192, 4320] }],
  ['vraps35', 'V-RAPTOR [X] 8K S35', '8K 17:9 S35', 26.21, 13.82, { iso: 'red' }],
  ['komodox', 'KOMODO-X 6K', '6K 17:9 S35', 27.03, 14.26, { iso: 'red', res: [6144, 3240] }],
  ['komodo', 'KOMODO 6K', '6K 17:9 S35', 27.03, 14.26, { iso: 'red' }]]);
cam('RED', 'RED', 'DSMC2 · 이전', [
  ['monstro', 'DSMC2 MONSTRO 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'red', res: [8192, 4320] }],
  ['helium', 'DSMC2 HELIUM 8K S35', '8K 17:9 S35', 29.90, 15.77, { iso: 'red', res: [8192, 4320] }],
  ['gemini', 'DSMC2 GEMINI 5K S35', '5K 전체 (1.7:1) S35', 30.72, 18.00, { iso: 'gemini', res: [5120, 3000] }],
  ['dragonx', 'DSMC2 DRAGON-X 6K S35', '6K 17:9 S35', 30.72, 15.80, { iso: 'red', res: [6144, 3160] }],
  ['scarletw', 'SCARLET-W 5K', '5K 17:9', 25.60, 13.50, { iso: 'red', res: [5120, 2700] }],
  ['raven', 'RAVEN 4.5K', '4.5K 전체 (2.13:1)', 23.04, 10.80, { iso: 'red', res: [4608, 2160] }],
  ['epicmx', 'EPIC-M MYSTERIUM-X 5K', '5K 17:9', 27.7, 14.6, { iso: 'red', res: [5120, 2700] }],
  ['redonemx', 'ONE MYSTERIUM-X', '4.5K', 24.2, 12.5, { iso: 'red' }]]);
cam('Sigma', 'Sigma', '미러리스', [
  ['sigmafp', 'fp', FFS, 35.9, 23.9, { iso: 'sigmafp' }], ['sigmafpl', 'fp L', FFS, 35.7, 23.8, { iso: 'photo' }],
  ['sigmabf', 'BF', FFS, 35.9, 23.9, { iso: 'photo', approx: 1 }],
  ['sdqh', 'sd Quattro H', '센서 전체 (APS-H)', 26.7, 17.9, { iso: 'photo' }]]);
cam('Sony', 'Sony', '시네마 라인', [
  ['venice2', 'VENICE 2 8K', '8.6K 3:2 FF', 36.2, 24.1, { iso: 'dual32' }],
  ['venice26k', 'VENICE 2 6K', '6K 3:2 FF', 35.9, 24.0, { iso: 'venice', res: [6048, 4032] }],
  ['venice', 'VENICE', '6K 3:2 FF', 35.9, 24.0, { iso: 'venice', res: [6048, 4032] }],
  ['burano', 'BURANO', '8.6K 16:9 FF', 35.9, 20.2, { iso: 'dual32', res: [8632, 4856] }],
  ['fx9', 'FX9', '6K 17:9 FF', 35.7, 18.8, { iso: 'dual40' }],
  ['fx6', 'FX6', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['fx', 'FX3', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['fx2', 'FX2', FFS, 35.9, 23.9, { iso: 'dual40' }],
  ['fr7', 'FR7', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['fx30', 'FX30', 'S35 (APS-C)', 23.3, 15.5, { iso: 'dual25' }],
  ['f55', 'PMW-F55', '4K S35', 24.0, 12.7, { iso: 'f55', approx: 1 }],
  ['f5', 'PMW-F5', '4K S35', 24.0, 12.7, { iso: 'f5', approx: 1 }],
  ['fs7', 'PXW-FS7 · FS7 II', '4K S35', 24.0, 12.7, { iso: 'f5', approx: 1 }],
  ['fs5', 'PXW-FS5 · FS5 II', '4K S35', 24.0, 12.7, { iso: 'f5', approx: 1 }],
  ['fs700', 'NEX-FS700', '4K S35', 23.6, 13.3, { iso: 'photo', approx: 1 }]]);
cam('Sony', 'Sony', '알파 풀프레임', [
  ['sa1ii', 'α1 II', FFS, 35.9, 24.0, { iso: 'photo' }], ['sa1', 'α1', FFS, 35.9, 24.0, { iso: 'photo' }],
  ['sa9iii', 'α9 III', FFS, 35.6, 23.8, { iso: 'photo' }], ['sa7v', 'α7 V', FFS, 35.9, 23.9, { iso: 'photo' }],
  ['sa7iv', 'α7 IV', FFS, 35.9, 23.9, { iso: 'photo' }], ['sa7siii', 'α7S III', FFS, 35.6, 23.8, { iso: 'a7s' }],
  ['sa7sii', 'α7S II', FFS, 35.6, 23.8, { iso: 'photo' }], ['sa7rv', 'α7R V', FFS, 35.7, 23.8, { iso: 'photo' }],
  ['sa7riv', 'α7R IV', FFS, 35.7, 23.8, { iso: 'photo' }], ['sa7iii', 'α7 III', FFS, 35.6, 23.8, { iso: 'photo' }],
  ['sa7cii', 'α7C II', FFS, 35.9, 23.9, { iso: 'photo' }], ['sa7cr', 'α7CR', FFS, 35.7, 23.8, { iso: 'photo' }],
  ['zve1', 'ZV-E1', FFS, 35.6, 23.8, { iso: 'a7s' }]]);
cam('Sony', 'Sony', '알파 APS-C', [
  ['sa6700', 'α6700', APS, 23.3, 15.5, { iso: 'dual25' }], ['sa6400', 'α6400', APS, 23.5, 15.6, { iso: 'photo' }],
  ['zve10ii', 'ZV-E10 II', APS, 23.3, 15.5, { iso: 'photo' }], ['zve10', 'ZV-E10', APS, 23.5, 15.6, { iso: 'photo' }]]);
cam('Z CAM', 'Z CAM', '시네마', [
  ['e2f8ii', 'E2-F8 Mark II', '8K FF', 35.9, 24.0, { iso: 'photo' }],
  ['e2f8', 'E2-F8', '8K FF', 35.97, 23.98, { iso: 'e2dual12' }],
  ['e2f6ii', 'E2-F6 Mark II', '6K FF', 35.9, 24.0, { iso: 'photo' }],
  ['e2f6pro', 'E2-F6 Pro', '6K FF', 37.09, 24.75, { iso: 'photo' }],
  ['e2f6', 'E2-F6', '6K FF', 36.0, 24.0, { iso: 'e2dual25', approx: 1 }],
  ['e2s6ii', 'E2-S6 Mark II', '6K S35', 23.5, 15.7, { iso: 'photo' }],
  ['e2s6', 'E2-S6', '6K S35', 23.4, 15.67, { iso: 'e2dual12' }],
  ['e2m4', 'E2-M4', '4K 포서드', 17.3, 13.0, { iso: 'e2m4', approx: 1 }]]);
KITS.push(
  { id: 's7', name: 'Cooke S7/i', type: 'prime', cover: 'FF', circle: 46.3, f: [16, 18, 21, 25, 27, 32, 40, 50, 65, 75, 100, 135, 180, 300], T: { d: 2, 300: 3.3 } },
  { id: 'summilux', name: 'Leitz Summilux-C', type: 'prime', cover: 'S35', circle: 33.5, f: [16, 18, 21, 25, 29, 35, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 'primo70', name: 'Panavision Primo 70', type: 'prime', cover: 'VV', circle: 52, f: [14, 24, 27, 35, 40, 50, 65, 80, 100, 125, 150, 200, 250], T: { d: 2, 14: 3.1, 200: 2.8, 250: 2.8 } },
  { id: 'xeen', name: 'XEEN CF (저예산 풀프레임)', type: 'prime', cover: 'FF', circle: 46.3, f: [16, 24, 35, 50, 85], T: { d: 1.5, 16: 2.6 } },
  { id: 'vespid', name: 'DZOFilm Vespid', type: 'prime', cover: 'FF', circle: 46.3, f: [12, 16, 21, 25, 35, 40, 50, 75, 90, 100, 125], T: { d: 2.1, 12: 2.8, 16: 2.8, 90: 2.8 } },
  { id: 'gecko', name: 'Laowa 24mm Probe (매크로)', type: 'prime', cover: 'FF', circle: 46.3, f: [24], T: { d: 14 } },
  { id: 'ultra12', name: 'Angénieux Optimo Ultra 12x 36-435', type: 'zoom', cover: 'FF', circle: 46.3, range: [36, 435], T: { d: 4.2 } },
  { id: 'cn7', name: 'Canon CN7x17 KAS S 17-120', type: 'zoom', cover: 'S35', circle: 31.1, range: [17, 120], T: { d: 2.95 } },
  { id: 'zk', name: 'Fujinon ZK 19-90', type: 'zoom', cover: 'S35', circle: 31.1, range: [19, 90], T: { d: 2.9 } },
  { id: 'eanam', name: 'Angénieux EZ-1 30-90 (S35)', type: 'zoom', cover: 'S35', circle: 31.1, range: [30, 90], T: { d: 2 } });
// more cine sets
KITS.push(
  { id: 'panchro', name: 'Cooke Panchro/i Classic FF', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 21, 25, 27, 32, 40, 50, 65, 75, 100, 135, 152], T: { d: 2.2, 65: 2.4, 100: 2.6, 135: 2.8, 152: 3 } },
  { id: 'vista', name: 'Tokina Vista Prime', type: 'prime', cover: 'VV', circle: 46.7, f: [18, 21, 25, 29, 35, 40, 50, 65, 85, 105, 135], T: { d: 1.5 } },
  { id: 'pavo', name: 'DZOFilm Pavo 2x Anamorphic', type: 'prime', cover: 'S35', circle: 31.1, sq: 2, f: [28, 32, 40, 55, 75, 100], T: { d: 2.1 } },
  { id: 'prem1945', name: 'Fujinon Premista 19-45', type: 'zoom', cover: 'FF', circle: 46.3, range: [19, 45], T: { d: 2.9 } });
// photo (stills) lenses are marked in f-numbers, not T-stops: stop: 'f'
KITS.push(
  { id: 'gm', name: 'Sony G Master (FE)', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [14, 20, 24, 35, 50, 85, 135], T: { d: 1.4, 14: 1.8, 20: 1.8, 50: 1.2, 135: 1.8 } },
  { id: 'rfl', name: 'Canon RF L', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [24, 35, 50, 85, 100, 135], T: { d: 1.2, 24: 1.4, 35: 1.4, 100: 2.8, 135: 1.8 } },
  { id: 'art', name: 'Sigma Art DG DN', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [14, 20, 24, 35, 50, 85, 105, 135], T: { d: 1.4, 35: 1.2, 50: 1.2, 105: 2.8 } },
  { id: 'zs', name: 'Nikon NIKKOR Z S', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [20, 24, 35, 50, 85, 135], T: { d: 1.8, 35: 1.2, 50: 1.2, 85: 1.2 } },
  { id: 'batis', name: 'ZEISS Batis', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [18, 25, 40, 85, 135], T: { d: 2, 18: 2.8, 85: 1.8, 135: 2.8 } },
  { id: 'xf', name: 'Fujifilm XF (APS-C)', stop: 'f', type: 'prime', cover: 'APS-C', circle: 28.4, f: [16, 23, 33, 56, 90], T: { d: 1.4, 56: 1.2, 90: 2 } },
  { id: 'gm2470', name: 'Sony FE 24-70 GM II', stop: 'f', type: 'zoom', cover: 'FF', circle: 43.3, range: [24, 70], T: { d: 2.8 } },
  { id: 'gm1635', name: 'Sony FE 16-35 GM II', stop: 'f', type: 'zoom', cover: 'FF', circle: 43.3, range: [16, 35], T: { d: 2.8 } },
  { id: 'rf70200', name: 'Canon RF 70-200 F2.8 L', stop: 'f', type: 'zoom', cover: 'FF', circle: 43.3, range: [70, 200], T: { d: 2.8 } });
KITS.push({ id: 'fish', name: '피시아이 프라임 (등거리 투영)', type: 'prime', cover: 'FF', circle: 46.3, fish: true, f: [8, 10, 12, 15], T: { d: 2.8 } });
// more lenses: cine primes (current and vintage), budget cine, anamorphic, cine zooms and photo zooms
KITS.push(
  { id: 'masterp', name: 'ARRI/ZEISS Master Prime', type: 'prime', cover: 'S35', circle: 31.1, f: [12, 14, 16, 18, 21, 25, 27, 32, 35, 40, 50, 65, 75, 100, 135, 150], T: { d: 1.3 } },
  { id: 's8', name: 'Cooke S8/i FF', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 21, 25, 27, 32, 35, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 's5', name: 'Cooke S5/i', type: 'prime', cover: 'S35', circle: 31.1, f: [18, 25, 32, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 'summicron', name: 'Leitz Summicron-C', type: 'prime', cover: 'S35', circle: 33.5, f: [15, 18, 21, 25, 29, 35, 40, 50, 75, 100, 135], T: { d: 2 } },
  { id: 'primo', name: 'Panavision Primo', type: 'prime', cover: 'S35', circle: 31.1, f: [10, 14.5, 17.5, 21, 27, 35, 40, 50, 75, 100, 150], T: { d: 1.9 } },
  { id: 'nano', name: 'ZEISS Nano Prime', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 24, 35, 50, 75, 100], T: { d: 1.5 } },
  { id: 'k35', name: 'Canon K35 (빈티지)', type: 'prime', cover: 'S35', circle: 31.1, f: [18, 24, 35, 55, 85], T: { d: 1.5, 35: 1.4, 55: 1.3, 85: 1.3 } },
  { id: 'cne', name: 'Canon CN-E Prime', type: 'prime', cover: 'FF', circle: 46.3, f: [14, 20, 24, 35, 50, 85, 135], T: { d: 1.5, 14: 3.1, 50: 1.3, 85: 1.3, 135: 2.2 } },
  { id: 'samyang', name: 'Samyang VDSLR (저예산 풀프레임)', type: 'prime', cover: 'FF', circle: 43.3, f: [14, 24, 35, 50, 85, 135], T: { d: 1.5, 14: 3.1, 135: 2.2 } },
  { id: 'nightwalker', name: 'SIRUI Nightwalker (저예산 S35)', type: 'prime', cover: 'S35', circle: 28.4, f: [16, 24, 35, 55, 75], T: { d: 1.2 } },
  { id: 'nanomorph', name: 'Laowa Nanomorph 1.5x', type: 'prime', cover: 'S35', circle: 31.1, sq: 1.5, f: [27, 35, 50, 65, 80], T: { d: 2.4, 27: 2.8 } },
  { id: 'style', name: 'Angénieux Optimo Style 25-250', type: 'zoom', cover: 'S35', circle: 31.1, range: [25, 250], T: { d: 3.5 } },
  { id: 'uc2156', name: 'Angénieux Optimo Ultra Compact 21-56', type: 'zoom', cover: 'FF', circle: 46.3, range: [21, 56], T: { d: 2.9 } },
  { id: 'uc37102', name: 'Angénieux Optimo Ultra Compact 37-102', type: 'zoom', cover: 'FF', circle: 46.3, range: [37, 102], T: { d: 2.9 } },
  { id: 'prem80', name: 'Fujinon Premista 80-250', type: 'zoom', cover: 'FF', circle: 46.3, range: [80, 250], T: { d: 3.5 } },
  { id: 'cne30105', name: 'Canon CN-E 30-105', type: 'zoom', cover: 'S35', circle: 31.1, range: [30, 105], T: { d: 2.8 } },
  { id: 'cne1460', name: 'Canon CN-E 14.5-60', type: 'zoom', cover: 'S35', circle: 31.1, range: [14.5, 60], T: { d: 2.6 } },
  { id: 'sig1835', name: 'Sigma Cine 18-35 (S35)', type: 'zoom', cover: 'S35', circle: 28.4, range: [18, 35], T: { d: 2 } },
  { id: 'sig50100', name: 'Sigma Cine 50-100 (S35)', type: 'zoom', cover: 'S35', circle: 28.4, range: [50, 100], T: { d: 2 } },
  { id: 'sig2435', name: 'Sigma Cine 24-35 FF', type: 'zoom', cover: 'FF', circle: 43.3, range: [24, 35], T: { d: 2.2 } },
  { id: 'gm70200', name: 'Sony FE 70-200 GM II', stop: 'f', type: 'zoom', cover: 'FF', circle: 43.3, range: [70, 200], T: { d: 2.8 } },
  { id: 'rf2470', name: 'Canon RF 24-70 F2.8 L', stop: 'f', type: 'zoom', cover: 'FF', circle: 43.3, range: [24, 70], T: { d: 2.8 } },
  { id: 'art1835', name: 'Sigma 18-35 F1.8 Art (APS-C)', stop: 'f', type: 'zoom', cover: 'APS-C', circle: 28.4, range: [18, 35], T: { d: 1.8 } });
// lenses from rental-house and maker catalogues (current, discontinued and vintage, including rehoused stills glass): Keslow Camera's
// lens catalogue and Panavision's optics pages, read Dec 2026. Each row is the house's own table: focal length, T-stop, close focus.
// Coverage follows the shelf the house puts the set on (16mm, 35mm, full frame, 65mm); anamorphic squeeze from the set's name or
// description (2x where none is given). Sets the app already had keep their entry and only take the close focus below.
KITS.push(
  {id: "k_centuryprime16mm", name: "Century Prime (16mm)", type: "prime", cover: "S16", circle: 16, f: [3.5, 6], T: {d: 2.8, 6: 1.9}, src: "Keslow Camera"},
  {id: "k_cookesk416mm", name: "Cooke SK4 (16mm)", type: "prime", cover: "S16", circle: 16, f: [6, 9.5, 12], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_eliteprime16mm", name: "Elite Prime (16mm)", type: "prime", cover: "S16", circle: 16, f: [4.5, 7, 20, 35], T: {d: 1.3, 4.5: 2.2}, src: "Keslow Camera"},
  {id: "k_optexprime16mm", name: "Optex Prime (16mm)", type: "prime", cover: "S16", circle: 16, f: [4, 5.5], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_zeisssuperspeed16mm", name: "ZEISS Super Speed (16mm)", type: "prime", cover: "S16", circle: 16, f: [8, 9.5, 12, 16, 25, 50], T: {d: 1.3, 8: 2.1}, src: "Keslow Camera"},
  {id: "k_zeissultra16mm", name: "ZEISS Ultra (16mm)", type: "prime", cover: "S16", circle: 16, f: [6, 8, 9.5, 12, 14, 18, 25, 35, 50], T: {d: 1.3}, src: "Keslow Camera"},
  {id: "k_angnieux781", name: "Angénieux 7-81 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [7, 81], T: {d: 2.4}, src: "Keslow Camera"},
  {id: "k_angnieux9557", name: "Angénieux 9.5-57 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [9.5, 57], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_angnieux115138", name: "Angénieux 11.5-138 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [11.5, 138], T: {d: 2.3}, src: "Keslow Camera"},
  {id: "k_canon6666", name: "Canon 6.6-66 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [6.6, 66], T: {d: 2.7}, src: "Keslow Camera"},
  {id: "k_canon763", name: "Canon 7-63 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [7, 63], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_canon864", name: "Canon 8-64 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [8, 64], T: {d: 2.4}, src: "Keslow Camera"},
  {id: "k_canon106180", name: "Canon 10.6-180 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [10.6, 180], T: {d: 2.7}, src: "Keslow Camera"},
  {id: "k_canon11165", name: "Canon 11-165 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [11, 165], T: {d: 2.5}, src: "Keslow Camera"},
  {id: "k_cooke18100varota", name: "Cooke 18-100 Varotal (16mm)", type: "zoom", cover: "S16", circle: 16, range: [18, 100], T: {d: 3.0}, src: "Keslow Camera"},
  {id: "k_cooke20100varota", name: "Cooke 20-100 Varotal (16mm)", type: "zoom", cover: "S16", circle: 16, range: [20, 100], T: {d: 3.1}, src: "Keslow Camera"},
  {id: "k_cooke2060varopa", name: "Cooke 20-60 Varopanchro (16mm)", type: "zoom", cover: "S16", circle: 16, range: [20, 60], T: {d: 3.1}, src: "Keslow Camera"},
  {id: "k_cooke25250cineva", name: "Cooke 25-250 Cine Varotal (16mm)", type: "zoom", cover: "S16", circle: 16, range: [25, 250], T: {d: 3.9}, src: "Keslow Camera"},
  {id: "k_cooke25250cineta", name: "Cooke 25-250 Cinetal (16mm)", type: "zoom", cover: "S16", circle: 16, range: [25, 250], T: {d: 3.7}, src: "Keslow Camera"},
  {id: "k_zeiss11110", name: "ZEISS 11-110 (16mm)", type: "zoom", cover: "S16", circle: 16, range: [11, 110], T: {d: 2.2}, src: "Keslow Camera"},
  {id: "k_arrizeissmastermacro", name: "ARRI / ZEISS Master Macro", type: "prime", cover: "S35", circle: 31.1, f: [100], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_arrizeissmasteruncoate", name: "ARRI / ZEISS Master (Uncoated)", type: "prime", cover: "S35", circle: 31.1, f: [18, 21, 25, 27, 35, 40, 50, 75, 100], T: {d: 1.3}, src: "Keslow Camera"},
  {id: "k_arrimacro", name: "ARRI Macro", type: "prime", cover: "S35", circle: 31.1, f: [16, 24, 32, 40, 50, 100, 200], T: {d: 2.1, 50: 3.0, 100: 3.0, 200: 4.3}, src: "Keslow Camera"},
  {id: "k_blurtarprime", name: "Blurtar Prime", type: "prime", cover: "S35", circle: 31.1, f: [40, 75], T: {d: 2.3, 75: 3.8}, src: "Keslow Camera"},
  {id: "k_caldwellneosuperbaltar", name: "Caldwell NEO Super Baltar (TLS Housing)", type: "prime", cover: "FF", circle: 46.3, f: [20, 25, 35, 50, 75, 152], T: {d: 2.3, 152: 3.0}, src: "Keslow Camera"},
  {id: "k_cookeminis4iregularunc", name: "Cooke Mini S4/i - Regular & Uncoated", type: "prime", cover: "S35", circle: 31.1, f: [18, 21, 25, 32, 40, 50, 65, 75, 100, 135], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_cookespeedpanchrotlsco", name: "Cooke Speed Panchro (TLS Conversion)", type: "prime", cover: "S35", circle: 31.1, f: [18, 25, 32, 40, 50, 75, 100, 152], T: {d: 2.3, 18: 2.2, 25: 2.2, 100: 2.8, 152: 3.2}, src: "Keslow Camera"},
  {id: "k_ironglassmkiisovietreh", name: "IronGlass - MKII Soviet Rehoused", type: "prime", cover: "FF", circle: 46.3, f: [20, 28, 37, 58, 85, 135], T: {d: 3.6, 37: 2.9, 58: 2.1, 85: 2.1, 135: 2.9}, src: "Keslow Camera"},
  {id: "k_kinoptiktegea", name: "Kinoptik Tegea", type: "prime", cover: "S35", circle: 31.1, f: [9.8], T: {d: 2.3}, src: "Keslow Camera"},
  {id: "k_leitzhektor", name: "Leitz HEKTOR", type: "prime", cover: "FF", circle: 46.3, f: [18, 25, 35, 50, 73, 100], T: {d: 2.1}, src: "Keslow Camera"},
  {id: "k_lensworksx65largeforma", name: "Lensworks X65 Large Format", type: "prime", cover: "65", circle: 60, f: [25, 35, 40, 50, 68, 85, 100], T: {d: 1.8, 25: 2.6, 35: 2.6, 100: 2.1}, src: "Keslow Camera"},
  {id: "k_minihawkhybrid", name: "MiniHawk Hybrid (구면, 실제 초점거리)", type: "prime", cover: "S35", circle: 31.1, f: [17.5, 20, 25, 32.5, 37.5, 50, 67.5, 90], T: {d: 1.7}, src: "Keslow Camera"},
  {id: "k_nisiaureus", name: "NiSi Aureus", type: "prime", cover: "FF", circle: 46.3, f: [18, 24, 35, 50, 85], T: {d: 1.4}, src: "Keslow Camera"},
  {id: "k_optikaelite", name: "Optika Elite", type: "prime", cover: "S35", circle: 31.1, f: [12], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_petzvalprime", name: "Petzval Prime", type: "prime", cover: "S35", circle: 31.1, f: [58, 85], T: {d: 1.9, 85: 2.2}, src: "Keslow Camera"},
  {id: "k_vantageonet1", name: "Vantage ONE® T1", type: "prime", cover: "S35", circle: 31.1, f: [17.5, 21, 25, 32, 40, 50, 65, 90, 120], T: {d: 1.0}, src: "Keslow Camera"},
  {id: "k_zeissstandardspeed", name: "ZEISS Standard Speed", type: "prime", cover: "S35", circle: 31.1, f: [10, 12, 14, 16, 20, 24, 28, 32, 40, 50, 60, 85, 100, 135, 180], T: {d: 2.1, 14: 2.0, 60: 2.9, 180: 3.0}, src: "Keslow Camera"},
  {id: "k_zeissstandardspeedunco", name: "ZEISS Standard Speed - Uncoated", type: "prime", cover: "S35", circle: 31.1, f: [16, 85], T: {d: 2.1}, src: "Keslow Camera"},
  {id: "k_zeisssuperspeed", name: "ZEISS Super Speed", type: "prime", cover: "S35", circle: 31.1, f: [18, 25, 35, 50, 65, 85], T: {d: 1.3}, src: "Keslow Camera"},
  {id: "k_zeisssuperspeeduncoate", name: "ZEISS Super Speed - Uncoated", type: "prime", cover: "S35", circle: 31.1, f: [18, 25, 35, 50, 65, 85], T: {d: 1.3}, src: "Keslow Camera"},
  {id: "k_zeisssuperspeeduncoatex", name: "ZEISS Super Speed - Uncoated (TLS Conversion)", type: "prime", cover: "S35", circle: 31.1, f: [18, 25, 35, 50, 65, 85], T: {d: 1.3}, src: "Keslow Camera"},
  {id: "k_zeissultralds", name: "ZEISS Ultra (LDS)", type: "prime", cover: "S35", circle: 31.1, f: [14, 16, 20, 24, 28, 32, 40, 50, 65, 85, 100, 135], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_zeissultraldsuncoated", name: "ZEISS Ultra (LDS) - Uncoated", type: "prime", cover: "S35", circle: 31.1, f: [16, 20, 24, 28, 32, 40, 50, 65, 85, 100, 135], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_angnieuxuncoat2876", name: "Angénieux - Uncoated 28-76", type: "zoom", cover: "S35", circle: 31.1, range: [28, 76], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_angnieuxuncoat25250", name: "Angénieux - Uncoated 25-250", type: "zoom", cover: "S35", circle: 31.1, range: [25, 250], T: {d: 3.9}, src: "Keslow Camera"},
  {id: "k_cooketelepanchrotlscon", name: "Cooke TelePanchro (TLS Conversion)", type: "prime", cover: "S35", circle: 31.1, f: [152], T: {d: 3.2}, src: "Keslow Camera"},
  {id: "k_kowacineprominarspheri", name: "Kowa Cine Prominar Spherical (TLS Conversion)", type: "prime", cover: "S35", circle: 31.1, f: [15, 20, 25, 32, 40, 50, 75, 100], T: {d: 2.3, 15: 4.0, 20: 2.6, 100: 2.6}, src: "Keslow Camera"},
  {id: "k_lomostandardspeedspher", name: "LOMO Standard Speed Spherical", type: "prime", cover: "S35", circle: 31.1, f: [18, 22, 28, 35, 50, 75, 100, 150, 200, 300], T: {d: 2.3, 18: 3.0, 100: 3.0, 150: 3.2, 200: 2.9, 300: 3.5}, src: "Keslow Camera"},
  {id: "k_superbaltar", name: "Super Baltar", type: "prime", cover: "S35", circle: 31.1, f: [20, 25, 35, 50, 75, 100], T: {d: 2.3}, src: "Keslow Camera"},
  {id: "k_superbaltartlsconversi", name: "Super Baltar (TLS Conversion)", type: "prime", cover: "S35", circle: 31.1, f: [20, 25, 35, 50, 75, 100], T: {d: 2.3}, src: "Keslow Camera"},
  {id: "k_angnieux25250vintag", name: "Angénieux 25-250 Vintage 10x25", type: "zoom", cover: "S35", circle: 31.1, range: [25, 250], T: {d: 3.9}, src: "Keslow Camera"},
  {id: "k_canonfd50300", name: "Canon FD 50-300", type: "zoom", cover: "S35", circle: 31.1, range: [50, 300], T: {d: 4.9}, src: "Keslow Camera"},
  {id: "k_canonk35macro25120", name: "Canon K-35 Macro 25-120", type: "zoom", cover: "S35", circle: 31.1, range: [25, 120], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_angnieux6x33198", name: "Angénieux 6x 33-198", type: "zoom", cover: "S35", circle: 31.1, range: [33, 198], T: {d: 4.9}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo26320", name: "Angénieux Optimo Ultra 26-320", type: "zoom", cover: "S35", circle: 31.1, range: [26, 320], T: {d: 3.1}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo1540", name: "Angénieux Optimo 15-40", type: "zoom", cover: "S35", circle: 31.1, range: [15, 40], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo1642", name: "Angénieux Optimo 16-42", type: "zoom", cover: "S35", circle: 31.1, range: [16, 42], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo1780", name: "Angénieux Optimo 17-80", type: "zoom", cover: "S35", circle: 31.1, range: [17, 80], T: {d: 2.2}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo45120", name: "Angénieux Optimo 45-120", type: "zoom", cover: "S35", circle: 31.1, range: [45, 120], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo19594", name: "Angénieux Optimo 19.5-94", type: "zoom", cover: "S35", circle: 31.1, range: [19.5, 94], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo28340", name: "Angénieux Optimo 28-340", type: "zoom", cover: "S35", circle: 31.1, range: [28, 340], T: {d: 3.2}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo29351", name: "Angénieux Optimo 29-351", type: "zoom", cover: "S35", circle: 31.1, range: [29, 351], T: {d: 3.5}, src: "Keslow Camera"},
  {id: "k_angnieuxtypeez2260", name: "Angénieux Type EZ 22-60", type: "zoom", cover: "FF", circle: 46.3, range: [22, 60], T: {d: 3.0}, src: "Keslow Camera"},
  {id: "k_angnieuxtypeez45135", name: "Angénieux Type EZ 45-135", type: "zoom", cover: "FF", circle: 46.3, range: [45, 135], T: {d: 3.0}, src: "Keslow Camera"},
  {id: "k_arriultrawide9518", name: "ARRI Ultra Wide 9.5-18", type: "zoom", cover: "S35", circle: 31.1, range: [9.5, 18], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_arrifujinonalu15545", name: "ARRI/Fujinon Alura 15.5-45", type: "zoom", cover: "S35", circle: 31.1, range: [15.5, 45], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_arrifujinonalu1880", name: "ARRI/Fujinon Alura 18-80", type: "zoom", cover: "S35", circle: 31.1, range: [18, 80], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_arrifujinonalu3080", name: "ARRI/Fujinon Alura 30-80", type: "zoom", cover: "S35", circle: 31.1, range: [30, 80], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_arrifujinonalu45250", name: "ARRI/Fujinon Alura 45-250", type: "zoom", cover: "S35", circle: 31.1, range: [45, 250], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_canoncenturyco1735", name: "Canon Century Converted 17-35", type: "zoom", cover: "S35", circle: 31.1, range: [17, 35], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_canoncenturyco2870", name: "Canon Century Converted 28-70", type: "zoom", cover: "S35", circle: 31.1, range: [28, 70], T: {d: 3.0}, src: "Keslow Camera"},
  {id: "k_canoncenturyco150600", name: "Canon Century Converted 150-600", type: "zoom", cover: "S35", circle: 31.1, range: [150, 600], T: {d: 6.7}, src: "Keslow Camera"},
  {id: "k_canoncineservo501000", name: "Canon Cine-Servo 50-1000", type: "zoom", cover: "S35", circle: 31.1, range: [50, 1000], T: {d: 5.0}, src: "Keslow Camera"},
  {id: "k_canoncinema30300", name: "Canon Cinema 30-300", type: "zoom", cover: "S35", circle: 31.1, range: [30, 300], T: {d: 2.95}, src: "Keslow Camera"},
  {id: "k_canonfd3x35105", name: "Canon FD 3x 35-105", type: "zoom", cover: "S35", circle: 31.1, range: [35, 105], T: {d: 3.7}, src: "Keslow Camera"},
  {id: "k_duclostokina1116", name: "Duclos Tokina 11-16", type: "zoom", cover: "S35", circle: 31.1, range: [11, 16], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_fujinoncabrio20120", name: "Fujinon Cabrio 20-120", type: "zoom", cover: "S35", circle: 31.1, range: [20, 120], T: {d: 3.5}, src: "Keslow Camera"},
  {id: "k_fujinoncabrio85300", name: "Fujinon Cabrio 85-300", type: "zoom", cover: "S35", circle: 31.1, range: [85, 300], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_fujinoncabrio25300", name: "Fujinon Cabrio 25-300", type: "zoom", cover: "S35", circle: 31.1, range: [25, 300], T: {d: 3.5}, src: "Keslow Camera"},
  {id: "k_fujinonduvosup14100", name: "Fujinon Duvo (Super 35) 14-100", type: "zoom", cover: "S35", circle: 31.1, range: [14, 100], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_fujinonduvosup24300", name: "Fujinon Duvo (Super 35) 24-300", type: "zoom", cover: "S35", circle: 31.1, range: [24, 300], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_fujinonpremier14545", name: "Fujinon Premier 14.5-45", type: "zoom", cover: "S35", circle: 31.1, range: [14.5, 45], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_fujinonpremier1885", name: "Fujinon Premier 18-85", type: "zoom", cover: "S35", circle: 31.1, range: [18, 85], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_fujinonpremier24180", name: "Fujinon Premier 24-180", type: "zoom", cover: "S35", circle: 31.1, range: [24, 180], T: {d: 2.6}, src: "Keslow Camera"},
  {id: "k_fujinonpremier75400", name: "Fujinon Premier 75-400", type: "zoom", cover: "S35", circle: 31.1, range: [75, 400], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_laowaproteus2x4585", name: "Laowa Proteus 2x Silver Anamorphic 45-85", type: "zoom", cover: "S35", circle: 31.1, range: [45, 85], T: {d: 2.9}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_zeisscompact1530", name: "ZEISS Compact 15-30", type: "zoom", cover: "S35", circle: 31.1, range: [15, 30], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_zeisscompact2880", name: "ZEISS Compact 28-80", type: "zoom", cover: "S35", circle: 31.1, range: [28, 80], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_zeisscompact70200", name: "ZEISS Compact 70-200", type: "zoom", cover: "S35", circle: 31.1, range: [70, 200], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_atlasmercuryanamorphic", name: "Atlas Mercury Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [24, 27, 32, 36, 42, 54, 72, 95, 138], T: {d: 2.2}, sq: 1.5, src: "Keslow Camera"},
  {id: "k_atlasorionanamorphicsi", name: "Atlas Orion Anamorphic - Silver Edition", type: "prime", cover: "S35", circle: 31.1, f: [32, 40, 50, 65, 80, 100], T: {d: 2.0}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_caldwellchameleonscser", name: "Caldwell Chameleon SC Series Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [32, 40, 50, 60, 75, 100], T: {d: 2.0, 100: 2.6}, sq: 1.79, src: "Keslow Camera"},
  {id: "k_caldwellchameleonxcser", name: "Caldwell Chameleon XC Series Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [48, 60, 75, 90, 112, 150], T: {d: 3.0}, sq: 1.79, src: "Keslow Camera"},
  {id: "k_canonk35anamorphic", name: "Canon K-35 Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [35, 55, 85], T: {d: 1.3}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_clairmontanamorphics", name: "Clairmont Anamorphics", type: "prime", cover: "S35", circle: 31.1, f: [32, 40, 50, 75, 100], T: {d: 2.3, 75: 2.8, 100: 3.4}, sq: 2, src: "Keslow Camera"},
  {id: "k_cookeanamorphicisf", name: "Cooke Anamorphic/i SF", type: "prime", cover: "S35", circle: 31.1, f: [25, 32, 40, 50, 65, 75, 100, 135, 180, 300], T: {d: 2.3, 65: 2.6, 180: 2.8, 300: 3.5}, sq: 2, src: "Keslow Camera"},
  {id: "k_eliteanamorphic", name: "Elite Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [24.5, 32, 50, 75, 100, 135], T: {d: 2.2, 24.5: 2.1, 100: 2.1, 135: 2.5}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkcseriesanamorphic", name: "Hawk C-Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [30, 40, 50, 60, 75, 100, 135], T: {d: 2.2, 100: 3.0, 135: 3.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkvliteanamorphic", name: "Hawk V-Lite Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 45, 55, 65, 80, 110, 140], T: {d: 2.2, 110: 3.0, 140: 3.5}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkvlitevintage74anam", name: "Hawk V-Lite Vintage '74 Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 45, 55, 65, 80, 110, 140], T: {d: 2.3, 110: 3.1, 140: 3.7}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkvseriesanamorphic", name: "Hawk V-Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [25, 35, 50, 60, 100, 135, 180, 250], T: {d: 2.2, 135: 3.0, 180: 3.0, 250: 3.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_kowaanamorphic", name: "Kowa Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [40, 50, 75, 100], T: {d: 2.3, 75: 2.8, 100: 3.4}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_laowaproteussilverambe", name: "Laowa Proteus Silver, Amber, & Blue Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 45, 60, 85, 100], T: {d: 2.0}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_lomoanamorphic", name: "Lomo Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [35, 50, 75, 150, 300, 500], T: {d: 2.4, 35: 2.5, 150: 3.6, 300: 4.7, 500: 6.9}, sq: 2, src: "Keslow Camera"},
  {id: "k_lomoroundfrontanamorph", name: "Lomo Round Front Anamorphic (TLS Rehoused)", type: "prime", cover: "S35", circle: 31.1, f: [35, 50, 75], T: {d: 2.4}, sq: 2, src: "Keslow Camera"},
  {id: "k_neoaoanamorphic", name: "NEO-AO Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [32, 40, 50, 60, 75, 85, 100, 127], T: {d: 2.2, 50: 2.1, 60: 1.6, 75: 2.1, 85: 2.0, 100: 2.5, 127: 3.1}, sq: 2, src: "Keslow Camera"},
  {id: "k_nikkortelephotoanamorp", name: "Nikkor Telephoto Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [400], T: {d: 4.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_scorpiofullframe2xanam", name: "Scorpio Full Frame 2x Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [20, 25, 35, 40, 50, 60, 75, 100, 135, 150], T: {d: 2.2, 20: 2.8, 60: 2.8, 135: 2.8, 150: 2.8}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_secondreefcoral15xanam", name: "Second Reef Coral 1.5x Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [35, 50, 75, 90], T: {d: 2.8, 50: 2.6}, sq: 1.5, src: "Keslow Camera"},
  {id: "k_stateraanamorphic", name: "STATERA Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [35, 40, 50, 75, 95, 135], T: {d: 2.1, 35: 2.4, 40: 2.3}, sq: 1.5, src: "Keslow Camera"},
  {id: "k_toddaoanamorphic", name: "Todd-AO Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 38, 50, 55, 75, 100, 200], T: {d: 2.3, 28: 3.9, 35: 1.4, 55: 1.2, 75: 2.2, 100: 3.0, 200: 4.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_xelmusapolloanamorphic", name: "Xelmus Apollo Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [32, 40, 50, 60, 75, 100, 135], T: {d: 2.0, 50: 1.7, 60: 1.7, 100: 2.3, 135: 2.8}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_angnieuxanamor3072", name: "Angénieux Anamorphic 30-72", type: "zoom", cover: "S35", circle: 31.1, range: [30, 72], T: {d: 4.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_angnieuxanamor42420", name: "Angénieux Anamorphic 42-420", type: "zoom", cover: "S35", circle: 31.1, range: [42, 420], T: {d: 4.5}, sq: 2, src: "Keslow Camera"},
  {id: "k_angnieuxanamor44440", name: "Angénieux Anamorphic 44-440", type: "zoom", cover: "S35", circle: 31.1, range: [44, 440], T: {d: 4.5}, sq: 2, src: "Keslow Camera"},
  {id: "k_angnieuxanamor56152", name: "Angénieux Anamorphic 56-152", type: "zoom", cover: "S35", circle: 31.1, range: [56, 152], T: {d: 4.0}, sq: 2, src: "Keslow Camera"},
  {id: "k_angnieuxconver50500hr", name: "Angénieux Converted Anamorphic 50-500 HR", type: "zoom", cover: "S35", circle: 31.1, range: [50, 500], T: {d: 5.0}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_angnieuxconver48580optimo", name: "Angénieux Converted Anamorphic 48-580 Optimo", type: "zoom", cover: "S35", circle: 31.1, range: [48, 580], T: {d: 4.0}, sq: 2.0, src: "Keslow Camera"},
  {id: "k_arrianamorphic1936", name: "ARRI Anamorphic 19-36", type: "zoom", cover: "S35", circle: 31.1, range: [19, 36], T: {d: 4.2}, sq: 2, src: "Keslow Camera"},
  {id: "k_cookeanamorphi35140", name: "Cooke Anamorphic 35-140", type: "zoom", cover: "S35", circle: 31.1, range: [35, 140], T: {d: 3.1}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkvplusanamo4590", name: "Hawk V-Plus Anamorphic 45-90", type: "zoom", cover: "S35", circle: 31.1, range: [45, 90], T: {d: 2.8}, sq: 2, src: "Keslow Camera"},
  {id: "k_hawkvplusanamo80180", name: "Hawk V-Plus Anamorphic 80-180", type: "zoom", cover: "S35", circle: 31.1, range: [80, 180], T: {d: 2.8}, sq: 2, src: "Keslow Camera"},
  {id: "k_pstechniktechn3570", name: "P+S Technik Technovision FF Anamorphic 35-70", type: "zoom", cover: "FF", circle: 46.3, range: [35, 70], T: {d: 3.2}, sq: 1.5, src: "Keslow Camera"},
  {id: "k_scorpioanamorp138405", name: "Scorpio Anamorphic 138-405", type: "zoom", cover: "S35", circle: 31.1, range: [138, 405], T: {d: 4.3}, sq: 2, src: "Keslow Camera"},
  {id: "k_cookeanamorphic18xfull", name: "Cooke Anamorphic 1.8x Full Frame Plus", type: "prime", cover: "FF", circle: 46.3, f: [32, 40, 50, 75, 85, 100, 135, 180], T: {d: 2.3, 85: 2.8}, sq: 1.8, src: "Keslow Camera"},
  {id: "k_cookeanamorphic18xfullx", name: "Cooke Anamorphic 1.8x Full Frame SF", type: "prime", cover: "FF", circle: 46.3, f: [32, 40, 50, 75, 85, 100, 135, 180], T: {d: 2.3, 85: 2.8}, sq: 1.8, src: "Keslow Camera"},
  {id: "k_laowananomorphlfanamor", name: "LAOWA Nanomorph LF Anamorphic", type: "prime", cover: "FF", circle: 46.3, f: [32, 42, 55, 85], T: {d: 2.9}, sq: 1.5, src: "Keslow Camera"},
  {id: "k_fujiebc", name: "Fuji EBC", type: "prime", cover: "FF", circle: 46.3, f: [19, 24, 28, 35, 50, 70, 100, 135], T: {d: 2.9, 19: 3.8, 28: 2.1, 35: 2.1, 50: 1.4, 70: 2.2, 135: 2.7}, src: "Keslow Camera"},
  {id: "k_petzvaluxprimeanciento", name: "Petzvalux Prime - Ancient Optics", type: "prime", cover: "FF", circle: 46.3, f: [27, 38, 44, 55, 66, 80, 120], T: {d: 1.9, 38: 1.7, 44: 1.7, 55: 1.7}, src: "Keslow Camera"},
  {id: "k_phnixancientop2870", name: "Phénix - Ancient Optics 28-70", type: "zoom", cover: "S35", circle: 31.1, range: [28, 70], T: {d: 2.7}, src: "Keslow Camera"},
  {id: "k_series65", name: "Series 65", type: "prime", cover: "65", circle: 60, f: [25, 30, 35, 45, 55, 65, 85, 125, 175], T: {d: 3.6, 65: 2.9, 85: 2.9, 125: 2.9, 175: 2.9}, src: "Keslow Camera"},
  {id: "k_tamashiiprimeancientop", name: "TAMASHII Prime - Ancient Optics", type: "prime", cover: "FF", circle: 46.3, f: [18, 22, 26, 29, 36, 42, 52, 58, 72, 88, 110, 140], T: {d: 2.2, 36: 2.3, 42: 2.0, 52: 1.9, 58: 1.5, 88: 2.0, 110: 2.1, 140: 2.6}, src: "Keslow Camera"},
  {id: "k_voigtlanderzoo3682", name: "Voigtlander Zoomar 36-82", type: "zoom", cover: "S35", circle: 31.1, range: [36, 82], T: {d: 3.1}, src: "Keslow Camera"},
  {id: "k_angnieuxoptimo", name: "Angénieux Optimo", type: "prime", cover: "FF", circle: 46.3, f: [18, 21, 24, 28, 32, 40, 50, 60, 75, 100, 135, 200], T: {d: 1.8, 200: 2.2}, src: "Keslow Camera"},
  {id: "k_asctoddao65mm", name: "ASC Todd-AO 65mm", type: "prime", cover: "65", circle: 60, f: [18, 28, 40, 50, 55, 60, 80, 105, 135], T: {d: 2.8, 18: 5.3, 28: 3.7, 50: 2.2, 60: 2.1, 80: 2.9, 105: 3.3, 135: 4.1}, src: "Keslow Camera"},
  {id: "k_canonfdglopticsrehouse", name: "Canon FD (GL Optics Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [14, 20, 24, 28, 35, 55, 85, 100, 135], T: {d: 2.1, 14: 2.8, 20: 2.9, 24: 1.5, 55: 1.3, 85: 1.3}, src: "Keslow Camera"},
  {id: "k_canonfdtlsrehoused", name: "Canon FD (TLS Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [14, 20, 24, 28, 35, 55, 85, 100, 135, 200], T: {d: 2.9, 14: 2.8, 24: 1.5, 28: 2.0, 35: 2.1, 55: 1.3, 85: 1.3, 100: 2.0, 135: 2.1}, src: "Keslow Camera"},
  {id: "k_canonfdwhitepointoptic", name: "Canon FD (Whitepoint Optics Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [20, 24, 35, 55, 85, 100], T: {d: 2.1, 20: 2.9, 24: 1.5, 55: 1.3, 85: 1.3}, src: "Keslow Camera"},
  {id: "k_canonfdzerooptikrehous", name: "Canon FD (Zero Optik Rehoused) Mixed Set", type: "prime", cover: "FF", circle: 46.3, f: [20, 24, 28, 35, 55, 85, 100, 135], T: {d: 2.2, 20: 3.2, 24: 1.6, 55: 1.5, 85: 1.3, 135: 2.1}, src: "Keslow Camera"},
  {id: "k_canonfdssctlsrehoused", name: "Canon FD SSC (TLS Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [18, 20, 24, 28, 35, 55, 85, 100, 135], T: {d: 2.1, 18: 1.6, 20: 2.9, 24: 1.5, 55: 1.3, 85: 1.3}, src: "Keslow Camera"},
  {id: "k_canonrangefindertlsreh", name: "Canon Rangefinder (TLS Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [19, 25, 28, 35, 40, 50, 58, 85, 100, 135], T: {d: 2.1, 19: 4.0, 35: 1.6, 40: 1.8, 50: 1.1, 58: 1.4, 85: 1.6, 135: 2.8}, src: "Keslow Camera"},
  {id: "k_canontypesk", name: "Canon Type SK", type: "prime", cover: "FF", circle: 46.3, f: [20, 25, 28, 35, 40, 45, 50, 60, 85, 100, 135], T: {d: 1.6, 20: 1.9, 28: 1.9, 40: 1.9, 45: 1.7, 100: 2.1, 135: 2.1}, src: "Keslow Camera"},
  {id: "k_cookeffmacro", name: "Cooke FF Macro", type: "prime", cover: "FF", circle: 46.3, f: [60, 90, 150], T: {d: 2.5}, src: "Keslow Camera"},
  {id: "k_cookesp3", name: "Cooke SP3", type: "prime", cover: "FF", circle: 46.3, f: [25, 32, 50, 75, 100], T: {d: 2.4}, src: "Keslow Camera"},
  {id: "k_dalsa4kleicar", name: "Dalsa 4K Leica R", type: "prime", cover: "FF", circle: 46.3, f: [180, 200], T: {d: 2.0}, src: "Keslow Camera"},
  {id: "k_dzofilmarlesvistavisio", name: "DZOFilm Arles Vista Vision", type: "prime", cover: "FF", circle: 46.3, f: [25, 35, 50, 75, 100], T: {d: 1.4}, src: "Keslow Camera"},
  {id: "k_dzofilmgnosismacro", name: "DZOFilm Gnosis Macro", type: "prime", cover: "FF", circle: 46.3, f: [24, 32, 65, 90], T: {d: 2.8}, src: "Keslow Camera"},
  {id: "k_dzofilmvespidretro", name: "DZOFilm Vespid Retro", type: "prime", cover: "FF", circle: 46.3, f: [16, 25, 35, 50, 75, 100, 125], T: {d: 2.1, 16: 2.8}, src: "Keslow Camera"},
  {id: "k_geckocamgenesisg35vint", name: "Gecko-Cam Genesis G35 Vintage '66", type: "prime", cover: "FF", circle: 46.3, f: [14.5, 16, 20, 25, 35, 50, 85, 100, 135], T: {d: 1.4, 14.5: 3.0, 16: 2.4, 20: 1.8, 100: 2.9, 135: 2.0}, src: "Keslow Camera"},
  {id: "k_geckocamgenesisg65vint", name: "Gecko-Cam Genesis G65 Vintage ‘66", type: "prime", cover: "65", circle: 60, f: [24, 32, 40, 50, 60, 80, 110, 145], T: {d: 2.3, 24: 2.8}, src: "Keslow Camera"},
  {id: "k_iberaptormacros", name: "IB/E Raptor Macros", type: "prime", cover: "FF", circle: 46.3, f: [60, 100, 150, 180], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_ironglassblueflare", name: "IronGlass - Blue Flare", type: "prime", cover: "FF", circle: 46.3, f: [28, 37, 58, 85, 135], T: {d: 2.8, 28: 3.5, 58: 2.0, 85: 2.0}, stop: "f", src: "Keslow Camera"},
  {id: "k_ironglassgoldflare", name: "IronGlass - Gold Flare", type: "prime", cover: "FF", circle: 46.3, f: [28, 37, 58, 85, 135], T: {d: 2.8, 28: 3.5, 58: 2.0, 85: 2.0}, stop: "f", src: "Keslow Camera"},
  {id: "k_ironglassorangeflare", name: "IronGlass - Orange Flare", type: "prime", cover: "FF", circle: 46.3, f: [37, 58, 85, 135], T: {d: 2.0, 37: 2.8, 135: 3.5}, stop: "f", src: "Keslow Camera"},
  {id: "k_laowazerod", name: "Laowa Zero-D", type: "prime", cover: "FF", circle: 46.3, f: [12], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_leicamsummiluxnoctilux", name: "Leica M Summilux/Noctilux (Zero Optik Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [24, 50, 75], T: {d: 1.5}, src: "Keslow Camera"},
  {id: "k_leicargloptics", name: "Leica R - GL Optics", type: "prime", cover: "FF", circle: 46.3, f: [15, 19, 28, 35, 50, 80, 100, 135], T: {d: 2.8, 15: 3.5, 35: 1.4, 50: 1.4, 80: 1.4}, src: "Keslow Camera"},
  {id: "k_leicartlscinescope", name: "Leica R - TLS/Cinescope", type: "prime", cover: "FF", circle: 46.3, f: [19, 24, 28, 35, 50, 60, 80, 100, 135], T: {d: 2.9, 35: 1.5, 50: 1.5, 80: 1.5}, src: "Keslow Camera"},
  {id: "k_leitzhugo", name: "Leitz HUGO", type: "prime", cover: "FF", circle: 46.3, f: [18, 21, 24, 28, 35, 50, 66, 75, 90, 135], T: {d: 1.5, 66: 2.1, 135: 1.9}, src: "Keslow Camera"},
  {id: "k_leitzm08", name: "Leitz M 0.8", type: "prime", cover: "FF", circle: 46.3, f: [21, 24, 28, 35, 50, 75, 90], T: {d: 1.4, 50: 0.95, 75: 2.0, 90: 2.0}, stop: "f", src: "Keslow Camera"},
  {id: "k_leitzprime", name: "Leitz Prime", type: "prime", cover: "FF", circle: 46.3, f: [18, 21, 25, 29, 35, 40, 50, 65, 75, 100, 135, 180], T: {d: 1.8, 180: 2.0}, src: "Keslow Camera"},
  {id: "k_leitzthalias", name: "Leitz Thalias", type: "prime", cover: "FF", circle: 46.3, f: [24, 30, 35, 45, 55, 70, 90, 100, 120, 180], T: {d: 2.6, 24: 3.6, 30: 2.9, 45: 2.9, 55: 2.8, 90: 2.2, 100: 2.2, 180: 3.6}, src: "Keslow Camera"},
  {id: "k_masterbuiltanastigmat", name: "MasterBuilt Anastigmat", type: "prime", cover: "FF", circle: 46.3, f: [160], T: {d: 1.8}, src: "Keslow Camera"},
  {id: "k_masterbuiltclassic", name: "MasterBuilt Classic", type: "prime", cover: "FF", circle: 46.3, f: [18, 25, 35, 40, 50, 65, 85, 105, 135], T: {d: 1.4}, src: "Keslow Camera"},
  {id: "k_masterbuiltportrait", name: "MasterBuilt Portrait", type: "prime", cover: "FF", circle: 46.3, f: [32, 55, 100], T: {d: 1.4}, src: "Keslow Camera"},
  {id: "k_masterbuiltsoftflare", name: "MasterBuilt Soft Flare", type: "prime", cover: "FF", circle: 46.3, f: [18, 25, 28, 35, 40, 50, 65, 85, 105, 135], T: {d: 1.4}, src: "Keslow Camera"},
  {id: "k_masterbuiltsuperwidelf", name: "MasterBuilt SuperWide LF", type: "prime", cover: "65", circle: 60, f: [14.5], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_nikkortelephoto", name: "Nikkor Telephoto", type: "prime", cover: "FF", circle: 46.3, f: [200, 300, 400, 600, 800], T: {d: 2.0, 400: 2.8, 600: 4.0, 800: 5.6}, src: "Keslow Camera"},
  {id: "k_nikonzerooptik", name: "Nikon - Zero Optik", type: "prime", cover: "FF", circle: 46.3, f: [15, 20, 24, 28, 35, 50, 58, 85, 135], T: {d: 2.2, 15: 4.0, 20: 3.0, 35: 1.5, 50: 1.3, 58: 1.3, 85: 1.9, 135: 2.1}, src: "Keslow Camera"},
  {id: "k_nikonnikkoraiswhitepoi", name: "Nikon Nikkor AI-S (Whitepoint Optics Rehoused)", type: "prime", cover: "FF", circle: 46.3, f: [20, 24, 35, 58, 85, 105], T: {d: 1.5, 20: 2.9, 24: 2.1, 58: 1.3, 105: 1.9}, src: "Keslow Camera"},
  {id: "k_olympuszerooptik", name: "Olympus - Zero Optik", type: "prime", cover: "FF", circle: 46.3, f: [21, 24, 28, 35, 40, 50, 60, 85, 100, 135, 180], T: {d: 2.2, 50: 1.3, 60: 1.7, 100: 2.1, 135: 2.9, 180: 2.1}, src: "Keslow Camera"},
  {id: "k_tokinaatxmacro", name: "Tokina AT-X Macro", type: "prime", cover: "FF", circle: 46.3, f: [100], T: {d: 2.9}, src: "Keslow Camera"},
  {id: "k_tokinavistaone", name: "Tokina Vista ONE", type: "prime", cover: "FF", circle: 46.3, f: [18, 25, 35, 50, 85, 105, 135], T: {d: 1.5}, src: "Keslow Camera"},
  {id: "k_tribe7blackwing7", name: "Tribe7 Blackwing7", type: "prime", cover: "FF", circle: 46.3, f: [17, 20.7, 23.7, 27, 37, 47, 57, 77, 107, 137], T: {d: 1.9}, src: "Keslow Camera"},
  {id: "k_zeisscontax", name: "ZEISS Contax", type: "prime", cover: "FF", circle: 46.3, f: [21, 28, 35, 50, 85, 100, 135], T: {d: 2.1, 21: 2.9, 35: 1.5, 50: 1.5, 85: 1.5}, src: "Keslow Camera"},
  {id: "k_zeisssupremeradiance", name: "ZEISS Supreme Radiance", type: "prime", cover: "FF", circle: 46.3, f: [18, 21, 25, 29, 35, 40, 50, 65, 85, 100, 135], T: {d: 1.5}, src: "Keslow Camera"},
  {id: "k_6mmnikkorfisheyet28", name: "6mm Nikkor Fisheye T2.8", type: "prime", cover: "FF", circle: 46.3, f: [6], T: {d: 2.8}, fish: true, src: "Keslow Camera"},
  {id: "k_8mmnikkorfisheyet28", name: "8mm Nikkor Fisheye T2.8", type: "prime", cover: "FF", circle: 46.3, f: [8], T: {d: 2.8}, fish: true, src: "Keslow Camera"},
  {id: "k_8mmnikkorfisheyet32", name: "8mm Nikkor Fisheye T3.2", type: "prime", cover: "FF", circle: 46.3, f: [8], T: {d: 3.2}, fish: true, src: "Keslow Camera"},
  {id: "k_laowat29fffish815", name: "LAOWA T2.9 FF Fisheye Cine 8-15", type: "zoom", cover: "FF", circle: 46.3, range: [8, 15], T: {d: 2.9}, fish: true, src: "Keslow Camera"},
  {id: "k_dzofilmxtractp1828", name: "DZOFilm X-Tract Probe 18-28", type: "zoom", cover: "FF", circle: 46.3, range: [18, 28], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowapro2be", name: "Laowa Pro2be", type: "prime", cover: "FF", circle: 46.3, f: [24], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowaprobe1524", name: "Laowa Probe 15-24", type: "zoom", cover: "FF", circle: 46.3, range: [15, 24], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowaprobe1535", name: "Laowa Probe 15-35", type: "zoom", cover: "FF", circle: 46.3, range: [15, 35], T: {d: 12.0}, src: "Keslow Camera"},
  {id: "k_optexexcellenceprobet5", name: "Optex Excellence Probe T5.6", type: "prime", cover: "S35", circle: 31.1, f: [10, 14, 20, 28], T: {d: 5.6}, src: "Keslow Camera"},
  {id: "k_canontelephotos", name: "Canon Telephotos", type: "prime", cover: "FF", circle: 46.3, f: [200, 300, 400, 500, 800], T: {d: 2.8, 200: 1.8, 500: 4.5, 800: 5.6}, src: "Keslow Camera"},
  {id: "k_clairmont1000mmtelepho", name: "Clairmont 1000mm Telephoto", type: "prime", cover: "FF", circle: 46.3, f: [1000], T: {d: 4.5}, src: "Keslow Camera"},
  {id: "k_leitztelephoto", name: "Leitz Telephoto", type: "prime", cover: "FF", circle: 46.3, f: [280, 400, 560, 800], T: {d: 2.8, 560: 4.0, 800: 5.6}, stop: "f", src: "Keslow Camera"},
  {id: "pv_panavisionprimo65", name: "Panavision Primo 65", type: "prime", cover: "65", circle: 60, f: [21, 27, 30, 35, 45, 50, 65, 80, 100, 125, 170, 225], T: {d: 2.0, 225: 2.5}, src: "Panavision"},
  {id: "pv_panavisionanam3785", name: "Panavision Anamorphic 37-85", type: "zoom", cover: "S35", circle: 31.1, range: [37, 85], T: {d: 2.8}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionanam4080", name: "Panavision Anamorphic 40-80", type: "zoom", cover: "S35", circle: 31.1, range: [40, 80], T: {d: 2.8}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionanam42425", name: "Panavision Anamorphic 42-425", type: "zoom", cover: "S35", circle: 31.1, range: [42, 425], T: {d: 4.5}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionanam48550", name: "Panavision Anamorphic 48-550", type: "zoom", cover: "S35", circle: 31.1, range: [48, 550], T: {d: 4.5}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionanam70200", name: "Panavision Anamorphic 70-200", type: "zoom", cover: "S35", circle: 31.1, range: [70, 200], T: {d: 3.5}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionanam270840", name: "Panavision Anamorphic 270-840", type: "zoom", cover: "S35", circle: 31.1, range: [270, 840], T: {d: 4.5}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionbseriesanamo", name: "Panavision B Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [35, 40, 50, 75, 100], T: {d: 2.5, 35: 2.3, 50: 2.0, 100: 2.8}, sq: 2, src: "Panavision"},
  {id: "pv_panavisioncseriesanamo", name: "Panavision C Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [35, 40, 50, 60, 75, 100, 150, 180], T: {d: 2.8, 35: 3.0, 50: 2.3, 75: 2.5, 150: 3.5}, sq: 2, src: "Panavision"},
  {id: "pv_panavisioneseriesanamo", name: "Panavision E Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 40, 50, 75, 100, 135, 180], T: {d: 2.0, 28: 2.3, 100: 2.3, 135: 2.8, 180: 2.8}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionfrazierlenss", name: "Panavision Frazier Lens System", type: "prime", cover: "S35", circle: 31.1, f: [14, 15, 17, 20, 24, 28, 35, 45, 50, 85, 105, 135], T: {d: 7.1}, src: "Panavision"},
  {id: "pv_panavisiongseriesanamo", name: "Panavision G Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [25, 30, 35, 40, 50, 60, 75, 100], T: {d: 2.6, 100: 3.0}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionhseries", name: "Panavision H Series", type: "prime", cover: "VV", circle: 52, f: [12, 18, 20, 24, 28, 29, 32, 35, 40, 50, 55, 65, 75, 85, 100, 135, 150, 180, 300], T: {d: 2.8, 18: 2.5, 35: 2.0, 40: 2.0, 50: 2.0, 55: 1.1, 75: 2.0, 85: 1.4, 100: 2.0, 135: 2.0}, src: "Panavision"},
  {id: "pv_panavisionmacroanamorp", name: "Panavision Macro Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [55, 90, 150, 200, 250], T: {d: 3.2, 55: 2.5, 90: 4.3}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionarray", name: "Panavision Array", type: "prime", cover: "FF", circle: 46.3, f: [20, 24, 35], T: {d: 1.5, 20: 1.9}, src: "Panavision"},
  {id: "pv_panavisionpanaspeed", name: "Panavision Panaspeed", type: "prime", cover: "VV", circle: 52, f: [17, 21, 24, 29, 35, 40, 50, 65, 80, 100, 135, 180], T: {d: 1.4, 180: 1.9}, src: "Panavision"},
  {id: "pv_panavisionlarg1530", name: "Panavision Large Format 15-30", type: "zoom", cover: "VV", circle: 52, range: [15, 30], T: {d: 2.8}, src: "Panavision"},
  {id: "pv_panavisionlarg2036", name: "Panavision Large Format 20-36", type: "zoom", cover: "VV", circle: 52, range: [20, 36], T: {d: 4.0}, src: "Panavision"},
  {id: "pv_panavisionlarg2880", name: "Panavision Large Format 28-80", type: "zoom", cover: "VV", circle: 52, range: [28, 80], T: {d: 3.0}, src: "Panavision"},
  {id: "pv_panavisionlarg70185", name: "Panavision Large Format 70-185", type: "zoom", cover: "VV", circle: 52, range: [70, 185], T: {d: 3.5}, src: "Panavision"},
  {id: "pv_panavisionlarg150600", name: "Panavision Large Format 150-600", type: "zoom", cover: "VV", circle: 52, range: [150, 600], T: {d: 6.3}, src: "Panavision"},
  {id: "pv_panavisionlarg200400", name: "Panavision Large Format 200-400", type: "zoom", cover: "VV", circle: 52, range: [200, 400], T: {d: 4.5}, src: "Panavision"},
  {id: "pv_panavisionmacro", name: "Panavision Macro", type: "prime", cover: "S35", circle: 31.1, f: [40, 50, 60, 90, 100, 200], T: {d: 2.8, 50: 1.4, 100: 2.0, 200: 4.0}, src: "Panavision"},
  {id: "pv_panavisionflare", name: "Panavision Flare", type: "prime", cover: "S35", circle: 31.1, f: [14, 17, 20, 24, 28, 35, 40, 50, 75, 100, 125], T: {d: 1.9, 24: 1.4, 35: 1.4, 40: 1.4, 50: 1.4, 75: 1.5, 100: 1.5, 125: 1.6}, src: "Panavision"},
  {id: "pv_panavisiontseriesanamo", name: "Panavision T Series Anamorphic", type: "prime", cover: "S35", circle: 31.1, f: [28, 35, 40, 50, 60, 75, 100, 135, 150, 180], T: {d: 2.3, 150: 3.1, 180: 2.8}, sq: 2, src: "Panavision"},
  {id: "pv_panavisionultrapanatar", name: "Panavision Ultra Panatar II", type: "prime", cover: "VV", circle: 52, f: [35, 40, 50, 65, 85, 100, 135, 180], T: {d: 2.8}, sq: 1.3, src: "Panavision"},
  {id: "pv_panavision65vintage", name: "Panavision 65 Vintage", type: "prime", cover: "65", circle: 60, f: [24, 29, 35, 40, 50, 65, 80, 100, 135, 180, 300], T: {d: 1.4, 40: 2.0, 135: 1.8, 180: 2.0, 300: 2.8}, src: "Panavision"},
  {id: "pv_panavisionva", name: "Panavision VA", type: "prime", cover: "VV", circle: 52, f: [14, 21, 24, 28, 35, 40, 50, 65, 80, 100, 135], T: {d: 1.4, 14: 2.8, 65: 1.8, 100: 1.8, 135: 2.0}, src: "Panavision"});
{ const S = {"Keslow Camera": "Keslow Camera 대여 카탈로그 (필름면 기준)", "Panavision": "Panavision 렌즈 사양표"};
  const CF = {k_centuryprime16mm: {3.5: 0.305, 6: 0.305}, k_cookesk416mm: {6: 0.203, 9.5: 0.203, 12: 0.203}, k_eliteprime16mm: {4.5: 0.152, 7: 0.203, 20: 0.254, 35: 0.254}, k_optexprime16mm: {4: 0.61, 5.5: 0.203}, k_zeisssuperspeed16mm: {8: 0.203, 9.5: 0.254, 12: 0.203, 16: 0.203, 25: 0.254, 50: 0.711}, k_zeissultra16mm: {6: 0.203, 8: 0.305, 9.5: 0.305, 12: 0.305, 14: 0.305, 18: 0.305, 25: 0.305, 35: 0.356, 50: 0.406}, k_arrizeissmastermacro: {100: 0.349}, k_arrizeissmasteruncoate: {18: 0.356, 21: 0.356, 25: 0.356, 27: 0.356, 35: 0.356, 40: 0.406, 50: 0.508, 75: 0.838, 100: 1.067}, k_arrimacro: {16: 0.152, 24: 0.178, 32: 0.229, 40: 0.254, 50: 0.203, 100: 0.356, 200: 0.584}, k_blurtarprime: {40: 0.61, 75: 1.219}, k_caldwellneosuperbaltar: {20: 0.279, 25: 0.279, 35: 0.33, 50: 0.381, 75: 0.508, 152: 1.041}, k_cookeminis4iregularunc: {18: 0.254, 21: 0.254, 25: 0.254, 32: 0.305, 40: 0.406, 50: 0.508, 65: 0.686, 75: 0.762, 100: 0.914, 135: 0.991}, k_cookespeedpanchrotlsco: {18: 0.203, 25: 0.203, 32: 0.229, 40: 0.33, 50: 0.381, 75: 0.711, 100: 0.61, 152: 1.448}, k_ironglassmkiisovietreh: {20: 0.178, 28: 0.203, 37: 0.381, 58: 0.457, 85: 0.762, 135: 1.219}, k_kinoptiktegea: {9.8: 0.197}, k_leitzhektor: {18: 0.229, 25: 0.305, 35: 0.356, 50: 0.533, 73: 0.762, 100: 0.838}, k_lensworksx65largeforma: {25: 0.254, 35: 0.305, 40: 0.457, 50: 0.61, 68: 0.61, 85: 0.762, 100: 0.762}, k_minihawkhybrid: {17.5: 0.254, 20: 0.254, 25: 0.254, 32.5: 0.254, 37.5: 0.254, 50: 0.254, 67.5: 0.254, 90: 0.254}, k_nisiaureus: {18: 0.254, 24: 0.33, 35: 0.356, 50: 0.559, 85: 0.914}, k_optikaelite: {12: 0.254}, k_petzvalprime: {58: 0.61, 85: 0.991}, k_vantageonet1: {17.5: 0.305, 21: 0.305, 25: 0.305, 32: 0.305, 40: 0.381, 50: 0.305, 65: 0.457, 90: 0.61, 120: 0.838}, k_zeissstandardspeed: {10: 0.356, 12: 0.254, 14: 0.229, 16: 0.254, 20: 0.203, 24: 0.356, 28: 0.279, 32: 0.61, 40: 0.406, 50: 0.457, 60: 0.279, 85: 0.914, 100: 1.016, 135: 1.524, 180: 1.524}, k_zeissstandardspeedunco: {16: 0.254, 85: 0.914}, k_zeisssuperspeed: {18: 0.254, 25: 0.254, 35: 0.356, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeisssuperspeeduncoate: {18: 0.254, 25: 0.254, 35: 0.356, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeisssuperspeeduncoatex: {18: 0.254, 25: 0.254, 35: 0.381, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeissultralds: {14: 0.229, 16: 0.305, 20: 0.305, 24: 0.305, 28: 0.305, 32: 0.381, 40: 0.381, 50: 0.61, 65: 0.686, 85: 0.914, 100: 0.991, 135: 1.524}, k_zeissultraldsuncoated: {16: 0.305, 20: 0.305, 24: 0.3, 28: 0.305, 32: 0.381, 40: 0.381, 50: 0.61, 65: 0.686, 85: 0.914, 100: 0.991, 135: 1.524}, k_cooketelepanchrotlscon: {152: 1.448}, k_kowacineprominarspheri: {15: 0.178, 20: 0.254, 25: 0.279, 32: 0.254, 40: 0.33, 50: 0.483, 75: 0.711, 100: 0.991}, k_lomostandardspeedspher: {18: 0.508, 22: 0.508, 28: 0.508, 35: 0.508, 50: 0.61, 75: 0.991, 100: 1.245, 150: 2.007, 200: 2.007, 300: 2.997}, k_superbaltar: {20: 0.457, 25: 0.457, 35: 0.457, 50: 0.457, 75: 0.559, 100: 1.219}, k_superbaltartlsconversi: {20: 0.305, 25: 0.305, 35: 0.356, 50: 0.381, 75: 0.508, 100: 0.991}, k_atlasmercuryanamorphic: {24: 0.457, 27: 0.457, 32: 0.457, 36: 0.457, 42: 0.61, 54: 0.762, 72: 0.914, 95: 0.914, 138: 1.219}, k_atlasorionanamorphicsi: {32: 0.533, 40: 0.61, 50: 0.762, 65: 0.838, 80: 0.914, 100: 1.067}, k_caldwellchameleonscser: {32: 0.787, 40: 0.787, 50: 0.787, 60: 0.787, 75: 0.787, 100: 0.787}, k_caldwellchameleonxcser: {48: 0.787, 60: 0.787, 75: 0.787, 90: 0.787, 112: 0.787, 150: 0.787}, k_canonk35anamorphic: {35: 1.067, 55: 0.914, 85: 1.128}, k_clairmontanamorphics: {32: 0.686, 40: 0.914, 50: 0.914, 75: 0.914, 100: 1.524}, k_cookeanamorphicisf: {25: 0.914, 32: 0.838, 40: 0.838, 50: 0.838, 65: 0.457, 75: 0.991, 100: 1.143, 135: 1.524, 180: 1.6, 300: 2.54}, k_eliteanamorphic: {24.5: 1.016, 32: 1.016, 50: 1.016, 75: 1.016, 100: 1.016, 135: 1.524}, k_hawkcseriesanamorphic: {30: 1.067, 40: 1.067, 50: 1.067, 60: 1.067, 75: 1.067, 100: 1.067, 135: 1.067}, k_hawkvliteanamorphic: {28: 0.787, 35: 0.991, 45: 0.991, 55: 0.991, 65: 0.991, 80: 0.762, 110: 0.762, 140: 0.762}, k_hawkvlitevintage74anam: {28: 0.787, 35: 0.991, 45: 0.991, 55: 0.991, 65: 0.991, 80: 0.991, 110: 0.991, 140: 1.067}, k_hawkvseriesanamorphic: {25: 1.067, 35: 0.914, 50: 0.61, 60: 0.61, 100: 1.067, 135: 1.067, 180: 1.981, 250: 1.981}, k_kowaanamorphic: {40: 0.914, 50: 0.914, 75: 0.914, 100: 1.524}, k_laowaproteussilverambe: {28: 0.483, 35: 0.549, 45: 0.549, 60: 0.701, 85: 0.823, 100: 0.991}, k_lomoanamorphic: {35: 1.067, 50: 0.914, 75: 0.991, 150: 1.067, 300: 3.962, 500: 3.962}, k_neoaoanamorphic: {32: 0.914, 40: 0.762, 50: 0.61, 60: 0.61, 75: 0.61, 85: 0.61, 100: 0.838, 127: 0.914}, k_nikkortelephotoanamorp: {400: 2.743}, k_scorpiofullframe2xanam: {20: 0.381, 25: 0.457, 35: 0.457, 40: 0.508, 50: 0.559, 60: 0.305, 75: 0.762, 100: 0.991, 135: 1.295, 150: 1.524}, k_secondreefcoral15xanam: {35: 0.521, 50: 0.45, 75: 0.635, 90: 0.635}, k_stateraanamorphic: {35: 0.584, 40: 0.457, 50: 0.559, 75: 0.457, 95: 0.686, 135: 0.686}, k_toddaoanamorphic: {35: 0.762, 38: 0.914, 50: 0.914, 55: 0.914, 75: 0.914, 100: 0.914}, k_xelmusapolloanamorphic: {32: 0.381, 40: 0.381, 50: 0.406, 60: 0.419, 75: 0.533, 100: 0.445, 135: 0.749}, k_cookeanamorphic18xfull: {32: 0.889, 40: 0.889, 50: 0.838, 75: 0.991, 85: 0.559, 100: 1.168, 135: 1.473, 180: 1.981}, k_cookeanamorphic18xfullx: {32: 0.889, 40: 0.889, 50: 0.838, 75: 0.991, 85: 0.559, 100: 1.168, 135: 1.473, 180: 1.981}, k_laowananomorphlfanamor: {32: 0.483, 42: 0.508, 55: 0.559, 85: 0.991}, k_fujiebc: {19: 0.203, 24: 0.203, 28: 0.305, 35: 0.305, 50: 0.406, 70: 0.457, 100: 0.66, 135: 1.067}, k_petzvaluxprimeanciento: {27: 0.305, 38: 0.356, 44: 0.432, 55: 0.61, 66: 0.686, 80: 0.838, 120: 0.914}, k_series65: {25: 0.356, 30: 0.203, 35: 0.203, 45: 0.305, 55: 0.381, 65: 0.508, 85: 0.483, 125: 0.737, 175: 1.6}, k_tamashiiprimeancientop: {18: 0.254, 22: 0.203, 26: 0.305, 29: 0.305, 36: 0.254, 42: 0.381, 52: 0.406, 58: 0.483, 72: 0.457, 88: 0.559, 110: 0.762, 140: 0.686}, k_angnieuxoptimo: {18: 0.356, 21: 0.356, 24: 0.356, 28: 0.356, 32: 0.356, 40: 0.356, 50: 0.406, 60: 0.356, 75: 0.61, 100: 0.711, 135: 0.991, 200: 1.219}, k_asctoddao65mm: {18: 0.318, 28: 0.203, 40: 0.343, 50: 0.406, 55: 0.445, 60: 0.495, 80: 0.61, 105: 0.762, 135: 1.194}, k_canonfdglopticsrehouse: {14: 0.203, 20: 0.254, 24: 0.305, 28: 0.279, 35: 0.305, 55: 0.508, 85: 0.914, 100: 0.991, 135: 1.295}, k_canonfdtlsrehoused: {14: 0.203, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.559, 85: 0.914, 100: 0.66, 135: 1.118, 200: 2.286}, k_canonfdwhitepointoptic: {20: 0.203, 24: 0.33, 35: 0.305, 55: 0.559, 85: 0.864, 100: 0.914}, k_canonfdzerooptikrehous: {20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.356, 85: 0.889, 100: 0.711, 135: 1.219}, k_canonfdssctlsrehoused: {18: 0.279, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.61, 85: 0.914, 100: 0.66, 135: 1.118}, k_canonrangefindertlsreh: {19: 0.203, 25: 0.203, 28: 0.203, 35: 0.305, 40: 0.279, 50: 0.406, 58: 0.483, 85: 0.66, 100: 0.66, 135: 1.067}, k_canontypesk: {20: 0.203, 25: 0.229, 28: 0.254, 35: 0.305, 40: 0.356, 45: 0.254, 50: 0.305, 60: 0.356, 85: 0.508, 100: 0.686, 135: 1.092}, k_cookesp3: {25: 0.254, 32: 0.33, 50: 0.508, 75: 0.914, 100: 0.914}, k_dalsa4kleicar: {180: 1.372, 200: 2.438}, k_dzofilmarlesvistavisio: {25: 0.356, 35: 0.356, 50: 0.483, 75: 0.762, 100: 0.889}, k_dzofilmgnosismacro: {24: 0.155, 32: 0.168, 65: 0.238, 90: 0.259}, k_dzofilmvespidretro: {16: 0.254, 25: 0.305, 35: 0.305, 50: 0.457, 75: 0.61, 100: 0.711, 125: 0.787}, k_geckocamgenesisg35vint: {14.5: 0.279, 16: 0.279, 20: 0.203, 25: 0.254, 35: 0.305, 50: 0.432, 85: 1.118, 100: 0.305, 135: 0.762}, k_geckocamgenesisg65vint: {24: 0.432, 32: 0.432, 40: 0.432, 50: 0.787, 60: 0.686, 80: 0.838, 110: 1.168, 145: 1.88}, k_iberaptormacros: {60: 0.19, 100: 0.312, 150: 0.381, 180: 0.47}, k_ironglassblueflare: {28: 0.203, 37: 0.61, 58: 0.483, 85: 0.737, 135: 1.219}, k_ironglassgoldflare: {28: 0.203, 37: 0.61, 58: 0.483, 85: 0.813, 135: 1.219}, k_ironglassorangeflare: {37: 0.61, 58: 0.483, 85: 0.813, 135: 1.219}, k_laowazerod: {12: 0.178}, k_leicamsummiluxnoctilux: {24: 0.356, 50: 0.432, 75: 0.457}, k_leicargloptics: {15: 0.152, 19: 0.279, 28: 0.229, 35: 0.61, 50: 0.508, 80: 0.686, 100: 0.457, 135: 1.524}, k_leicartlscinescope: {19: 0.229, 24: 0.254, 28: 0.229, 35: 0.508, 50: 0.432, 60: 0.279, 80: 0.559, 100: 0.432, 135: 1.016}, k_leitzhugo: {18: 0.229, 21: 0.305, 24: 0.305, 28: 0.356, 35: 0.356, 50: 0.508, 66: 0.61, 75: 0.762, 90: 0.864, 135: 0.991}, k_leitzm08: {21: 0.762, 24: 0.762, 28: 0.762, 35: 0.762, 50: 1.016, 75: 0.711, 90: 1.016}, k_leitzprime: {18: 0.356, 21: 0.559, 25: 0.559, 29: 0.356, 35: 0.457, 40: 0.356, 50: 0.483, 65: 0.66, 75: 0.762, 100: 1.194, 135: 1.194, 180: 1.499}, k_leitzthalias: {24: 0.198, 30: 0.508, 35: 0.559, 45: 0.61, 55: 0.297, 70: 0.508, 90: 0.914, 100: 0.711, 120: 0.572, 180: 1.524}, k_masterbuiltanastigmat: {160: 1.397}, k_masterbuiltclassic: {18: 0.457, 25: 0.356, 35: 0.406, 40: 0.457, 50: 0.483, 65: 0.711, 85: 0.991, 105: 1.143, 135: 1.397}, k_masterbuiltportrait: {32: 0.406, 55: 0.483, 100: 1.143}, k_masterbuiltsoftflare: {18: 0.457, 25: 0.356, 28: 0.356, 35: 0.406, 40: 0.457, 50: 0.483, 65: 0.711, 85: 0.991, 105: 1.143, 135: 1.397}, k_masterbuiltsuperwidelf: {14.5: 0.254}, k_nikkortelephoto: {200: 2.743, 300: 3.962, 400: 4.572, 600: 7.62, 800: 7.62}, k_nikonzerooptik: {15: 0.305, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 50: 0.279, 58: 0.33, 85: 0.559, 135: 1.219}, k_nikonnikkoraiswhitepoi: {20: 0.229, 24: 0.33, 35: 0.305, 58: 0.432, 85: 0.686, 105: 0.914}, k_olympuszerooptik: {21: 0.203, 24: 0.254, 28: 0.305, 35: 0.229, 40: 0.279, 50: 0.279, 60: 0.356, 85: 0.889, 100: 0.711, 135: 0.889, 180: 1.473}, k_tokinaatxmacro: {100: 0.3}, k_tokinavistaone: {18: 0.45, 25: 0.351, 35: 0.406, 50: 0.483, 85: 0.953, 105: 1.143, 135: 1.397}, k_tribe7blackwing7: {17: 0.221, 20.7: 0.191, 23.7: 0.356, 27: 0.343, 37: 0.47, 47: 0.47, 57: 0.457, 77: 0.66, 107: 0.711, 137: 0.94}, k_zeisssupremeradiance: {18: 0.356, 21: 0.356, 25: 0.254, 29: 0.33, 35: 0.33, 40: 0.432, 50: 0.457, 65: 0.61, 85: 0.838, 100: 1.143, 135: 1.372}, k_6mmnikkorfisheyet28: {6: 0.279}, k_8mmnikkorfisheyet28: {8: 0.305}, k_8mmnikkorfisheyet32: {8: 0.305}, k_optexexcellenceprobet5: {10: 0.889, 14: 0.889, 20: 0.889, 28: 0.94}, k_canontelephotos: {200: 3.048, 300: 3.048, 400: 3.734, 500: 4.648, 800: 13.716}, k_clairmont1000mmtelepho: {1000: 18.288}, k_leitztelephoto: {280: 1.829, 400: 3.708, 560: 3.937, 800: 3.912}, pv_panavisionprimo65: {21: 0.457, 27: 0.381, 30: 0.381, 35: 0.381, 45: 0.438, 50: 0.457, 65: 0.483, 80: 0.711, 100: 0.991, 125: 1.168, 170: 1.219, 225: 1.499}, pv_panavisioncseriesanamo: {35: 1.219, 40: 0.762, 50: 0.762, 60: 0.5, 75: 1.372, 100: 1.372, 150: 1.524, 180: 2.134}, pv_panavisioneseriesanamo: {28: 1.219, 35: 1.067, 40: 1.219, 50: 1.219, 75: 1.524, 100: 1.524, 135: 1.143, 180: 1.372}, pv_panavisiongseriesanamo: {25: 0.762, 30: 0.762, 35: 0.914, 40: 0.914, 50: 0.914, 60: 0.914, 75: 0.914, 100: 0.914}, pv_panavisionhseries: {18: 0.61, 20: 0.94, 24: 0.61, 28: 0.61, 29: 0.61, 32: 0.61, 35: 0.61, 40: 0.61, 50: 0.61, 55: 0.762, 65: 0.61, 75: 0.838, 85: 0.762, 135: 1.067, 150: 1.524}, pv_panavisionmacroanamorp: {55: 0.254, 90: 0.432, 150: 0.432, 200: 0.457, 250: 0.737}, pv_panavisionarray: {20: 0.203, 24: 0.254, 35: 0.305}, pv_panavisionpanaspeed: {17: 0.432, 21: 0.356, 24: 0.356, 29: 0.381, 35: 0.406, 40: 0.406, 50: 0.483, 65: 0.61, 80: 0.94, 100: 1.067, 135: 1.219, 180: 1.067}, pv_panavisionmacro: {50: 0.229, 100: 0.457, 200: 0.686}, pv_panavisionflare: {14: 0.61, 20: 0.762, 24: 0.686, 28: 0.61, 35: 0.508, 40: 0.61, 50: 0.686, 75: 0.61, 100: 1.219, 125: 1.067}, pv_panavisiontseriesanamo: {28: 0.61, 35: 0.61, 40: 0.457, 50: 0.61, 60: 0.457, 75: 0.61, 100: 0.61, 135: 0.838, 150: 1.067, 180: 1.067}, pv_panavisionultrapanatar: {35: 0.61, 40: 0.61, 50: 0.61, 65: 0.61, 85: 0.914, 100: 0.762, 135: 1.067, 180: 0.991}, pv_panavisionva: {14: 0.203, 21: 0.305, 24: 0.305, 28: 0.305, 35: 0.305, 40: 0.406, 50: 0.457, 65: 0.61, 80: 0.914, 100: 0.914, 135: 0.991}};
  for (const [id, mod] of Object.entries(CF)) LENS_DATA[id] = { mod, src: S[KITS.find(k => k.id === id).src] };
  const ZCF = {k_angnieux781: 0.61, k_angnieux9557: 0.61, k_angnieux115138: 1.524, k_canon6666: 0.61, k_canon763: 0.61, k_canon864: 0.61, k_canon106180: 1.016, k_canon11165: 0.991, k_cooke18100varota: 0.711, k_cooke20100varota: 0.711, k_cooke2060varopa: 0.711, k_cooke25250cineva: 1.676, k_cooke25250cineta: 1.676, k_zeiss11110: 1.524, k_angnieuxuncoat2876: 0.61, k_angnieuxuncoat25250: 1.829, k_angnieux25250vintag: 1.829, k_canonfd50300: 1.829, k_canonk35macro25120: 1.219, k_angnieux6x33198: 0.94, k_angnieuxoptimo26320: 1.245, k_angnieuxoptimo1540: 0.61, k_angnieuxoptimo1642: 0.61, k_angnieuxoptimo1780: 0.61, k_angnieuxoptimo45120: 0.94, k_angnieuxoptimo19594: 0.622, k_angnieuxoptimo28340: 1.232, k_angnieuxoptimo29351: 1.245, k_angnieuxtypeez2260: 0.61, k_angnieuxtypeez45135: 0.61, k_arriultrawide9518: 0.533, k_arrifujinonalu15545: 0.61, k_arrifujinonalu1880: 0.711, k_arrifujinonalu3080: 0.61, k_arrifujinonalu45250: 1.219, k_canoncenturyco1735: 0.406, k_canoncenturyco2870: 0.914, k_canoncenturyco150600: 3.048, k_canoncineservo501000: 3.505, k_canoncinema30300: 1.524, k_canonfd3x35105: 0.838, k_duclostokina1116: 0.305, k_fujinoncabrio20120: 1.118, k_fujinoncabrio85300: 1.219, k_fujinoncabrio25300: 1.219, k_fujinonduvosup14100: 0.279, k_fujinonduvosup24300: 1.219, k_fujinonpremier14545: 0.711, k_fujinonpremier1885: 0.838, k_fujinonpremier24180: 1.245, k_fujinonpremier75400: 2.057, k_laowaproteus2x4585: 0.889, k_zeisscompact1530: 0.533, k_zeisscompact2880: 0.838, k_zeisscompact70200: 1.524, k_angnieuxanamor3072: 0.66, k_angnieuxanamor42420: 1.245, k_angnieuxanamor44440: 1.245, k_angnieuxanamor56152: 0.635, k_angnieuxconver50500hr: 1.702, k_angnieuxconver48580optimo: 1.219, k_arrianamorphic1936: 0.61, k_cookeanamorphi35140: 1.219, k_hawkvplusanamo4590: 0.762, k_hawkvplusanamo80180: 1.067, k_pstechniktechn3570: 1.829, k_scorpioanamorp138405: 1.524, k_phnixancientop2870: 0.533, k_voigtlanderzoo3682: 0.838, k_laowat29fffish815: 0.16, k_dzofilmxtractp1828: 0.483, k_laowaprobe1524: 0.039, k_laowaprobe1535: 0.05, pv_panavisionanam3785: 0.838, pv_panavisionanam4080: 0.991, pv_panavisionanam42425: 1.219, pv_panavisionanam48550: 1.245, pv_panavisionanam70200: 1.753, pv_panavisionanam270840: 2.616, pv_panavisionlarg1530: 0.533, pv_panavisionlarg2036: 0.279, pv_panavisionlarg2880: 0.838, pv_panavisionlarg70185: 1.524, pv_panavisionlarg150600: 3.048, pv_panavisionlarg200400: 1.981};
  for (const [id, m] of Object.entries(ZCF)) { KIT_MODZ[id] = m; KIT_MODZ_SRC[id] = S[KITS.find(k => k.id === id).src]; }
  // sets the app already had: the rental table fills in only where no maker table was read
  const OLD = {masterp: {12.0: 0.4, 14.0: 0.35, 16.0: 0.35, 18.0: 0.35, 21.0: 0.35, 25.0: 0.35, 27.0: 0.35, 32.0: 0.35, 35.0: 0.35, 40.0: 0.4, 50.0: 0.5, 65.0: 0.65, 75.0: 0.8, 100.0: 1.06, 135.0: 0.95, 150.0: 1.5}, s5: {18.0: 0.686, 25.0: 0.762, 32.0: 0.254, 40.0: 0.33, 50.0: 0.33, 75.0: 0.457, 100.0: 0.61}, s4: {40.0: 0.406, 300.0: 2.134, 180.0: 1.295, 150.0: 1.067, 135.0: 0.838, 100.0: 0.914, 75.0: 0.762, 65.0: 0.686, 50.0: 0.508, 12.0: 0.229, 35.0: 0.356, 32.0: 0.305, 27.0: 0.254, 25.0: 0.229, 21.0: 0.229, 18.0: 0.229, 16.0: 0.229, 14.0: 0.229}, summicron: {15.0: 0.305, 18.0: 0.305, 21.0: 0.305, 25.0: 0.305, 29.0: 0.305, 35.0: 0.356, 40.0: 0.457, 50.0: 0.61, 75.0: 0.914, 100.0: 1.016, 135.0: 1.524}, summilux: {16.0: 0.356, 18.0: 0.457, 21.0: 0.381, 25.0: 0.381, 29.0: 0.457, 35.0: 0.457, 40.0: 0.457, 50.0: 0.61, 65.0: 0.457, 75.0: 0.762, 100.0: 0.991, 135.0: 1.397}, ultra: {8.0: 0.381, 10.0: 0.381, 12.0: 0.305, 14.0: 0.229, 16.0: 0.305, 20.0: 0.305, 24.0: 0.305, 28.0: 0.305, 32.0: 0.381, 40.0: 0.381, 50.0: 0.61, 65.0: 0.686, 85.0: 0.914, 100.0: 0.991, 135.0: 1.524, 180.0: 2.591}, k35: {18.0: 0.305, 24.0: 0.305, 35.0: 0.305, 55.0: 0.559, 85.0: 0.838}, master: {28.0: 0.686, 35.0: 0.762, 40.0: 0.762, 50.0: 0.762, 60.0: 0.914, 75.0: 0.914, 100.0: 0.991, 135.0: 1.219, 180.0: 1.524}, orion: {21.0: 0.457, 25.0: 0.457, 28.0: 0.457, 32.0: 0.533, 40.0: 0.61, 50.0: 0.61, 65.0: 0.838, 80.0: 0.914, 100.0: 1.067}, cookeana: {25.0: 0.914, 32.0: 0.838, 40.0: 0.838, 50.0: 0.838, 65.0: 0.457, 75.0: 0.991, 100.0: 1.143, 135.0: 1.524, 180.0: 1.981, 300.0: 3.048}, pavo: {28.0: 0.406, 32.0: 0.406, 40.0: 0.457, 55.0: 0.61, 65.0: 0.356, 75.0: 0.838, 100.0: 0.94, 135.0: 0.991, 180.0: 1.041}, sig: {12.0: 0.356, 15.0: 0.356, 18.0: 0.356, 21.0: 0.356, 25.0: 0.356, 29.0: 0.356, 35.0: 0.356, 40.0: 0.356, 47.0: 0.457, 58.0: 0.457, 75.0: 0.66, 95.0: 0.838, 125.0: 1.016, 150.0: 1.524, 200.0: 1.829, 280.0: 2.515}, s7: {18.0: 0.406, 21.0: 0.356, 25.0: 0.356, 32.0: 0.356, 40.0: 0.457, 50.0: 0.508, 60.0: 0.056, 75.0: 0.483, 90.0: 0.114, 100.0: 0.762, 135.0: 0.991, 150.0: 0.173}, s8: {18.0: 0.61, 21.0: 0.61, 25.0: 0.559, 27.0: 0.61, 32.0: 0.686, 35.0: 0.686, 40.0: 0.686, 50.0: 0.686, 65.0: 0.762, 75.0: 0.838, 100.0: 0.838, 135.0: 1.219}, vespid: {12.0: 0.203, 16.0: 0.254, 21.0: 0.279, 25.0: 0.305, 35.0: 0.305, 40.0: 0.305, 50.0: 0.457, 75.0: 0.61, 100.0: 0.711, 125.0: 0.787}, sigma: {14.0: 0.279, 20.0: 0.279, 24.0: 0.254, 28.0: 0.305, 35.0: 0.305, 40.0: 0.406, 50.0: 0.406, 65.0: 0.66, 85.0: 0.864, 105.0: 1.016, 135.0: 0.889}, supreme: {15.0: 0.356, 18.0: 0.356, 21.0: 0.348, 25.0: 0.254, 29.0: 0.33, 35.0: 0.33, 40.0: 0.406, 50.0: 0.457, 65.0: 0.61, 85.0: 0.838, 100.0: 1.143, 135.0: 0.787, 150.0: 1.499, 200.0: 2.012}, primo: {10.0: 0.61, 14.5: 0.61, 17.5: 0.61, 21.0: 0.61, 27.0: 0.61, 35.0: 0.61, 40.0: 0.61, 50.0: 0.61, 65.0: 0.61, 75.0: 0.914, 85.0: 0.61, 100.0: 0.914, 125.0: 0.66, 150.0: 1.543}}, OLDSRC = {masterp: "Panavision", s5: "Panavision", s4: "Keslow Camera", summicron: "Keslow Camera", summilux: "Keslow Camera", ultra: "Keslow Camera", k35: "Keslow Camera", master: "Keslow Camera", orion: "Keslow Camera", cookeana: "Keslow Camera", pavo: "Keslow Camera", sig: "Keslow Camera", s7: "Keslow Camera", s8: "Keslow Camera", vespid: "Keslow Camera", sigma: "Keslow Camera", supreme: "Keslow Camera", primo: "Panavision"};
  for (const [id, all] of Object.entries(OLD)) { if (LENS_DATA[id]) continue; const F = KITS.find(k => k.id === id).f, mod = Object.fromEntries(Object.entries(all).filter(([f]) => F.includes(+f))); // the house's macro lenses are another set
    if (Object.keys(mod).length) LENS_DATA[id] = { mod, src: S[OLDSRC[id]] }; }
  // macro and probe lenses: the maker gives the distance from the lens front (front, m) and the largest magnification (mag). The focus ring
  // runs down to the object distance of that magnification, u = f(1 + 1/m), so the closest frame shows the size the maker states
  const nearAt = (f, m) => +(f * (1 + 1 / m) / 1000).toFixed(3), FRONT = { gecko: [2, { 24: 0.02 }, 'Laowa 24mm f/14 2X Macro Probe'], k_laowapro2be: [2, { 24: 0.004 }, 'Laowa Pro2be 24mm T8 2X'], k_cookeffmacro: [1, { 60: 0.046, 90: 0.092, 150: 0.162 }, 'Cooke Macro/i FF'] };
  for (const [id, [mag, front, src]] of Object.entries(FRONT)) LENS_DATA[id] = { mod: Object.fromEntries(Object.keys(front).map(f => [f, nearAt(+f, mag)])), front, mag, src: `${src} 사양 (렌즈 앞면 기준)` };
  LENS_DATA.k_laowaprobe1524 = { mod: {}, front: { z: 0.005 }, mag: 1.6 }; LENS_DATA.k_laowaprobe1535 = { mod: {}, front: { z: 0.005 }, mag: 2.3 }; }
{ const raw = k => (LENS_BRANDS_RE.find(([r]) => r.test(k.name)) || [0, k.name.split(/[ -]/)[0]])[1];
  const n = {}; KITS.forEach(k => n[raw(k)] = (n[raw(k)] || 0) + 1); KITS.forEach(k => { const b = raw(k); LENS_BRAND[k.id] = n[b] > 1 || b === '일반' ? b : '기타'; }); }
function lensInfo(k) { if (k.id === 'free') return { facts: ['초점거리 자유 선택'] };
  const n = k.name, fs = [];
  fs.push(`${LENS_COVER_TXT[k.cover] || k.cover} 커버 (이미지 서클 ${k.circle}mm)`);
  fs.push(k.type === 'zoom' ? `${k.range[0]}–${k.range[1]}mm 줌` : k.f.length > 1 ? `단렌즈 ${k.f.length}개 (${k.f[0]}–${k.f[k.f.length - 1]}mm)` : `${k.f[0]}mm 단렌즈`);
  fs.push(`최대 개방 ${stopTxt(k.T.d, k)}`);
  fs.push(k.sq ? `아나모픽 ${k.sq}x 스퀴즈` : '구면');
  const D = LENS_DATA[k.id], mod = k.type === 'zoom' ? KIT_MODZ[k.id] : D && Math.min(...Object.values(D.mod));
  if (D && D.front) fs.push(`렌즈 앞 ${Math.round(Math.min(...Object.values(D.front)) * 1000)}mm까지 초점 · 최대 배율 ${D.mag}:1`);
  else if (mod) fs.push(`최소 초점거리 ${fmtM(mod)}${k.type === 'zoom' ? '' : ' (세트 중 가장 가까운 렌즈)'}`);
  LENS_KIND.forEach(([r, t]) => { if (r.test(n)) fs.push(t); });
  if (k.stop === 'f') fs.push('사진 렌즈 (f값 표기)');
  return { facts: fs }; }
const LENS_BRANDS = [...new Set(KITS.map(lensBrandOf))].sort((a, b) => (a === '일반' ? -1 : b === '일반' ? 1 : a === '기타' ? 1 : b === '기타' ? -1 : a.localeCompare(b)));
function kitMOD(k, f) { if (k.id === 'free') return 0; const d = LENS_DATA[k.id]; if (d && d.mod[f]) return d.mod[f]; if (KIT_MODZ[k.id]) return KIT_MODZ[k.id]; const m = KIT_MAG[k.id] ?? 0.1; return Math.max(0.15, f * (2 + m + 1 / m) / 1000); }
// how the picture's size changes with the focus: 'unit', a plain lens moved as a whole, is what 자유 입력 stands for; a real lens does only what has been measured of it ('none': it was seen not to), and is left alone where nothing is known
const breathOf = k => (LENS_DATA[k.id] || {}).breath || (k.id === 'free' ? 'unit' : '');
// what an iris does to the blur in this shot (irisShape)
function irisU(s, o) { const k = KIT(), q = irisSet(), own = irisOf(k, s.f), n = BLADES.includes(q.n) ? q.n : own ? own.n : 0; return { ...irisShape(n, fNum(maxT(k, s.f)) / o.N, own && q.n === undefined && own.straight), edge: [0, 0.55, 1][q.e] || 0 }; }
// what the app knows about one lens, and how sure it is
function lensSpec(k, f) { const d = LENS_DATA[k.id], cat = !!(d && d.mod[f]);
  return { f, mod: kitMOD(k, f) || 0.3, front: d && d.front && (d.front[f] ?? d.front.z), throw: d && d.throw || DEF_THROW, throwKnown: !!(d && d.throw), modKnown: cat || !!KIT_MODZ[k.id], breath: breathOf(k) || 'none', src: cat ? d.src : KIT_MODZ[k.id] ? KIT_MODZ_SRC[k.id] || '제조사 공칭 최소 초점거리' : '추정치 (같은 계열의 전형적인 최대 배율로 계산)' }; }
// snap a focal length to what the kit can actually do
function kitF(f, k = KIT()) {
  if (k.type === 'prime') return k.f.reduce((b, x) => Math.abs(Math.log(x / f)) < Math.abs(Math.log(b / f)) ? x : b, k.f[0]);
  if (k.type === 'zoom') return clamp(f, k.range[0], k.range[1]);
  return f;
}
