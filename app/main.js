// PREVIO app code (classic script; shares globals with app/data.js). Moved out of index.html unchanged.
cam('일반 규격', '', '규격', [
  ['ff', '풀프레임 (36×24)', '스틸 사진 기준 36 × 24', 36, 24],
  ['apsc', 'APS-C (23.5×15.6)', 'Sony · Fujifilm · Nikon 계열', 23.5, 15.6],
  ['apscc', 'APS-C Canon (22.3×14.9)', 'Canon 계열', 22.3, 14.9],
  ['mft', '마이크로포서드 (17.3×13)', '포서드 계열', 17.3, 13.0],
  ['one', '1형 (13.2×8.8)', '1인치형 센서', 13.2, 8.8]]);
cam('Apple', 'Apple', '스마트폰', [
  ['iphone', 'iPhone 15 Pro · 16 Pro 메인 (근사)', '1/1.28형 · 실제 초점거리 6.86mm', 9.8, 7.35, { approx: 1 }]]);
cam('ARRI', 'ARRI', '시네마', [
  ['alexa265', 'ALEXA 265', '6.5K Open Gate', 54.12, 25.58, { iso: 'alexa65', res: [6560, 3100] }],
  ['alexa265c', 'ALEXA 265', '5.1K 크롭', 42.24, 25.58, { iso: 'alexa65' }],
  ['alexa65', 'ALEXA 65', '6.5K Open Gate', 54.12, 25.58],
  ['alexa35', 'ALEXA 35', '4.6K 3:2 Open Gate', 27.99, 19.22],
  ['alexa35uhd', 'ALEXA 35', '4K 16:9', 24.88, 14.00],
  ['alexa35x', 'ALEXA 35 Xtreme', '4.6K 3:2 Open Gate', 27.99, 19.22, { iso: 'alexa35', res: [4608, 3164] }],
  ['alexalf', 'ALEXA Mini LF', '4.5K LF Open Gate', 36.70, 25.54],
  ['alexalfuhd', 'ALEXA Mini LF', 'UHD 16:9', 31.68, 17.82],
  ['alexalf0', 'ALEXA LF', '4.5K LF Open Gate', 36.70, 25.54, { iso: 'alexalf', res: [4448, 3096] }],
  ['alexamini', 'ALEXA Mini', '3.4K Open Gate', 28.25, 18.17],
  ['alexamini32', 'ALEXA Mini', '3.2K 16:9', 26.40, 14.85, { iso: 'alexamini', res: [3200, 1800] }],
  ['alexamini43', 'ALEXA Mini', '2.8K 4:3 (아나모픽)', 23.76, 17.82],
  ['alexasxt', 'ALEXA SXT', '3.4K Open Gate', 28.25, 18.17, { iso: 'alexamini', res: [3424, 2202] }],
  ['alexaxt', 'ALEXA XT', '3.4K Open Gate', 28.25, 18.17, { iso: 'alexamini', res: [3424, 2202] }],
  ['alexaxt169', 'ALEXA XT · ALEXA', '2.8K 16:9 (HD)', 23.76, 13.37, { iso: 'alexamini' }],
  ['amira', 'AMIRA', '3.2K 16:9', 26.40, 14.85, { iso: 'alexamini', res: [3200, 1800] }]]);
cam('Blackmagic Design', 'Blackmagic', '시네마', [
  ['ursacine17k', 'URSA Cine 17K 65', '17K 65mm Open Gate', 50.81, 23.32, { iso: 'ursacine', res: [17520, 8040] }],
  ['ursacine', 'URSA Cine 12K LF', '12K 3:2 Open Gate', 35.64, 23.32],
  ['bmcc6k', 'Cinema Camera 6K', '6K 3:2 Open Gate', 36.0, 24.0],
  ['pyxis6k', 'PYXIS 6K', '6K 3:2 Open Gate', 36.0, 24.0, { iso: 'bmcc6k', res: [6048, 4032] }],
  ['ursa12k', 'URSA Mini Pro 12K', '12K 17:9 S35', 27.03, 14.25],
  ['ursa46g2', 'URSA Mini Pro 4.6K G2', '4.6K 16:9 S35', 25.34, 14.25, { iso: 'ursa12k', res: [4608, 2592] }],
  ['ursa46', 'URSA Mini 4.6K', '4.6K 16:9 S35', 25.34, 14.25, { iso: 'ursa12k', res: [4608, 2592] }],
  ['ursa4k', 'URSA Mini 4K', '4K S35', 21.12, 11.88, { iso: 'ursa12k' }],
  ['ursabg2', 'URSA Broadcast G2', '6K 16:9', 23.10, 12.99, { iso: 'bm6k', res: [6144, 3456] }],
  ['bmpc4k', 'Production Camera 4K', '4K S35', 21.12, 11.88, { iso: 'ursa12k' }],
  ['bmcc25', 'Cinema Camera 2.5K (2012)', '2.5K', 15.81, 8.88, { iso: 'bm4k' }]]);
cam('Blackmagic Design', 'Blackmagic', '포켓 · 소형', [
  ['bm6k', 'Pocket Cinema Camera 6K', '6K 16:9 S35', 23.10, 12.99],
  ['bm6kpro', 'Pocket Cinema Camera 6K Pro · 6K G2', '6K 16:9 S35', 23.10, 12.99, { iso: 'bm6k', res: [6144, 3456] }],
  ['bm4k', 'Pocket Cinema Camera 4K', '4K MFT', 18.96, 10.00],
  ['bmpcc', 'Pocket Cinema Camera (1세대)', 'HD S16', 12.48, 7.02, { iso: 'bm4k', res: [1920, 1080] }],
  ['bmmicro', 'Micro Cinema Camera', 'HD S16', 12.48, 7.02, { iso: 'bm4k', res: [1920, 1080] }]]);
cam('Canon', 'Canon EOS', '시네마 EOS', [
  ['c400', 'C400', '6K FF', 36.0, 19.0, { res: [6000, 3164] }],
  ['c80', 'C80', '6K FF', 36.0, 19.0, { iso: 'c400', res: [6000, 3164] }],
  ['c50', 'C50', '7K 3:2 Open Gate', 36.0, 24.0, { iso: 'c400', approx: 1 }],
  ['c500', 'C500 Mark II', '5.9K FF', 38.1, 20.1],
  ['c700ff', 'C700 FF', '5.9K FF', 38.1, 20.1, { iso: 'c500', res: [5952, 3140] }],
  ['c70', 'C70', '4K DCI S35', 26.2, 13.8],
  ['c300iii', 'C300 Mark III', '4K DCI S35', 26.2, 13.8, { iso: 'c70' }],
  ['c300ii', 'C300 Mark II', '4K DCI S35', 26.2, 13.8, { iso: 'c70' }],
  ['c200', 'C200', '4K DCI S35', 26.2, 13.8, { iso: 'c70' }],
  ['c100ii', 'C100 Mark II', 'HD S35', 24.6, 13.8, { iso: 'c70' }],
  ['c300', 'C300', 'HD S35', 24.6, 13.8, { iso: 'c70' }]]);
cam('Canon', 'Canon EOS', '미러리스 EOS R', [
  ['r5c', 'R5 C', '8K FF', 36.0, 19.0],
  ['canr1', 'R1', FFS, 36.0, 24.0, { iso: 'r5c' }], ['canr3', 'R3', FFS, 36.0, 24.0, { iso: 'r5c' }],
  ['canr5ii', 'R5 Mark II', FFS, 36.0, 24.0, { iso: 'r5c' }], ['canr5', 'R5', FFS, 36.0, 24.0, { iso: 'r5c' }],
  ['canr6iii', 'R6 Mark III', FFS, 36.0, 24.0, { iso: 'r5c' }], ['canr6ii', 'R6 Mark II', FFS, 35.9, 23.9, { iso: 'r5c' }],
  ['canr6', 'R6', FFS, 35.9, 23.9, { iso: 'r5c' }], ['canr8', 'R8', FFS, 35.9, 23.9, { iso: 'r5c' }],
  ['canr', 'R', FFS, 36.0, 24.0, { iso: 'r5c' }], ['canrp', 'RP', FFS, 35.9, 24.0, { iso: 'r5c' }],
  ['canr7', 'R7', '센서 전체 (APS-C 1.6x)', 22.3, 14.8, { iso: 'r5c' }], ['canr10', 'R10', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'r5c' }],
  ['canr50v', 'R50 V', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'r5c' }], ['canr50', 'R50', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'r5c' }],
  ['canr100', 'R100', '센서 전체 (APS-C 1.6x)', 22.3, 14.9, { iso: 'r5c' }]]);
cam('Canon', 'Canon EOS', 'DSLR', [
  ['can1dx3', '1D X Mark III', FFS, 36.0, 24.0, { iso: 'r5c' }],
  ['can5d4', '5D Mark IV', '센서 전체 (4K 동영상은 1.74배 크롭)', 36.0, 24.0, { iso: 'r5c' }],
  ['can6d2', '6D Mark II', FFS, 35.9, 24.0, { iso: 'r5c' }],
  ['can90d', '90D', '센서 전체 (APS-C 1.6x)', 22.3, 14.8, { iso: 'r5c' }]]);
cam('Digital Bolex', 'Digital Bolex', '시네마', [
  ['d16', 'D16', '2K 16:9 (2048×1152)', 11.26, 6.34, { iso: 's16', res: [2048, 1152] }]]);
cam('DJI', 'DJI', '시네마 · 짐벌', [
  ['r4d8k', 'Ronin 4D 8K (Zenmuse X9-8K)', '8K FF', 36.0, 24.0, { iso: 'r4d', approx: 1 }],
  ['r4d', 'Ronin 4D 6K (Zenmuse X9-6K)', '6K FF', 35.9, 24.0]]);
cam('DJI', 'DJI', '드론 · 소형', [
  ['inspire3', 'Inspire 3 (Zenmuse X9-8K Air)', '8K FF', 36.0, 24.0, { iso: 'r4d', approx: 1 }],
  ['djix7', 'Inspire 2 (Zenmuse X7)', '6K S35', 23.5, 15.7, { iso: 'r4d' }],
  ['mavic3', 'Mavic 3 Pro · Cine (Hasselblad 카메라)', '센서 전체 (포서드)', 17.3, 13.0, { iso: 'r4d' }],
  ['pocket3', 'Osmo Pocket 3', '센서 전체 (1형)', 13.2, 8.8, { iso: 'iphone' }]]);
cam('필름', '', '필름', [
  ['imax', 'IMAX 15/70 필름', '15-perf 70mm', 70.41, 52.63, { iso: 's35film' }],
  ['film65', '65mm 필름 5퍼프', '5-perf 65mm', 52.48, 23.01, { iso: 's35film' }],
  ['vista', 'VistaVision 8퍼프', '8-perf 35mm (가로 주행)', 37.72, 24.92, { iso: 's35film' }],
  ['still35', '35mm 스틸 필름 (135)', '36 × 24', 36.0, 24.0, { iso: 's35film' }],
  ['s35film', '35mm 필름 4퍼프 (Super 35)', 'S35 4-perf', 24.89, 18.66],
  ['film3p', '35mm 필름 3퍼프', 'S35 3-perf', 24.89, 13.87],
  ['film2p', '35mm 필름 2퍼프 (테크니스코프)', 'S35 2-perf', 24.89, 9.35, { iso: 's35film' }],
  ['academy', '35mm 아카데미', 'Academy 4-perf', 21.95, 16.00, { iso: 's35film' }],
  ['s16', '슈퍼 16mm 필름', 'S16', 12.52, 7.41],
  ['std16', '16mm 필름 (표준)', '16mm', 10.26, 7.49, { iso: 's16' }],
  ['s8', '슈퍼 8 필름', 'Super 8', 5.79, 4.01, { iso: 's16' }],
  ['film645', '120 필름 6×4.5', '6×4.5 (56 × 41.5)', 56.0, 41.5, { iso: 's35film' }],
  ['film67', '120 필름 6×7', '6×7 (56 × 70, 공칭)', 56.0, 70.0, { iso: 's35film' }]]);
cam('Freefly', 'Freefly', '고속 시네마', [
  ['embers5k', 'Ember S5K', '5K S35 (5120×4096)', 23.04, 18.43, { res: [5120, 4096] }]]);
cam('Fujifilm', 'Fujifilm', '시네마 · 중형', [
  ['eterna55', 'GFX ETERNA 55', 'GF 4:3 Open Gate', 43.8, 32.9, { iso: 'gfx' }],
  ['gfx', 'GFX100 II', 'GF 4:3', 43.8, 32.9],
  ['gfx100s2', 'GFX100S II', GF, 43.8, 32.9, { iso: 'gfx' }], ['gfx100s', 'GFX100S', GF, 43.8, 32.9, { iso: 'gfx' }],
  ['gfx100', 'GFX100', GF, 43.8, 32.9, { iso: 'gfx' }], ['gfx100rf', 'GFX100RF (렌즈 일체형)', GF, 43.8, 32.9, { iso: 'gfx' }],
  ['gfx50s2', 'GFX50S II', GF, 43.8, 32.9, { iso: 'gfx' }]]);
cam('Fujifilm', 'Fujifilm', 'X 시리즈 (APS-C)', [
  ['xh2s', 'X-H2S', APS, 23.5, 15.6, { iso: 'fx30' }], ['xh2', 'X-H2', APS, 23.5, 15.6, { iso: 'fx30' }],
  ['xt5', 'X-T5', APS, 23.5, 15.6, { iso: 'fx30' }], ['xt50', 'X-T50', APS, 23.5, 15.6, { iso: 'fx30' }],
  ['xt4', 'X-T4', APS, 23.5, 15.6, { iso: 'fx30' }], ['xs20', 'X-S20', APS, 23.5, 15.6, { iso: 'fx30' }],
  ['xm5', 'X-M5', APS, 23.5, 15.6, { iso: 'fx30' }], ['xe5', 'X-E5', APS, 23.5, 15.6, { iso: 'fx30' }],
  ['x100vi', 'X100VI (렌즈 일체형)', APS, 23.5, 15.6, { iso: 'fx30' }]]);
cam('Hasselblad', 'Hasselblad', '중형', [
  ['x2d2', 'X2D II 100C', GF, 43.8, 32.9, { iso: 'gfx' }], ['x2d', 'X2D 100C', GF, 43.8, 32.9, { iso: 'gfx' }],
  ['x1d2', 'X1D II 50C', GF, 43.8, 32.9, { iso: 'gfx' }], ['h907x', '907X & CFV 100C', GF, 43.8, 32.9, { iso: 'gfx' }],
  ['h6d100', 'H6D-100c', MF54, 53.4, 40.0, { iso: 'gfx' }], ['h6d50', 'H6D-50c', GF, 43.8, 32.9, { iso: 'gfx' }]]);
cam('Kinefinity', 'Kinefinity', '시네마', [
  ['mavoedge8k', 'MAVO Edge 8K', '8K 3:2 FF', 36.0, 24.0, { iso: 'bmcc6k', res: [8192, 5456] }],
  ['mavoedge6k', 'MAVO Edge 6K', '6K 3:2 FF', 36.0, 24.0, { iso: 'bmcc6k', res: [6016, 3984] }],
  ['mavolf2', 'MAVO mark2 LF', '6K 3:2 FF', 36.0, 24.0, { iso: 'bmcc6k', res: [6016, 3984] }],
  ['mavolf', 'MAVO LF', '6K 3:2 FF', 36.0, 24.0, { iso: 'bmcc6k', res: [6016, 3984] }],
  ['mavos35', 'MAVO mark2 S35', '6K 3:2 S35 Open Gate', 24.0, 16.0, { iso: 'bmcc6k', res: [6144, 4016] }]]);
cam('Leica', 'Leica', '미러리스', [
  ['sl3', 'SL3', FFS, 36.0, 24.0, { iso: 's1h' }], ['sl3s', 'SL3-S', FFS, 36.0, 24.0, { iso: 's1h' }],
  ['sl2', 'SL2', FFS, 36.0, 24.0, { iso: 's1h' }], ['sl2s', 'SL2-S', FFS, 36.0, 24.0, { iso: 's1h' }],
  ['q3', 'Q3 (렌즈 일체형)', FFS, 36.0, 24.0, { iso: 's1h' }], ['leicas3', 'S3 (중형)', '센서 전체 (45 × 30)', 45.0, 30.0, { iso: 'gfx' }]]);
cam('Mamiya', 'Mamiya', '중형', [
  ['credo80', '645DF+ · Leaf Credo 80', MF54, 53.7, 40.3, { iso: 'gfx' }],
  ['mamiyazd', 'ZD', '센서 전체 (48 × 36)', 48.0, 36.0, { iso: 'gfx' }],
  ['mamiya645', '645 (필름)', '6×4.5 (56 × 41.5)', 56.0, 41.5, { iso: 's35film' }],
  ['mamiya67', 'RZ67 · RB67 · Mamiya 7 (필름)', '6×7 (56 × 70, 공칭)', 56.0, 70.0, { iso: 's35film' }]]);
cam('Nikon', 'Nikon', '시네마 · 미러리스', [
  ['nikzr', 'ZR', '6K 16:9 (R3D NE)', 35.9, 20.2, { iso: 'z9', res: [6048, 3402] }],
  ['z9', 'Z9', 'FX 8K', 35.9, 20.2], ['z8', 'Z8', 'FX 8K', 35.9, 20.2, { iso: 'z9' }],
  ['z6iii', 'Z6III', FFS, 35.9, 23.9, { iso: 'z9' }], ['z6ii', 'Z6II', FFS, 35.9, 23.9, { iso: 'z9' }],
  ['z7ii', 'Z7II', FFS, 35.9, 23.9, { iso: 'z9' }], ['zf', 'Zf', FFS, 35.9, 23.9, { iso: 'z9' }],
  ['z5ii', 'Z5II', FFS, 35.9, 23.9, { iso: 'z9' }], ['z5', 'Z5', FFS, 35.9, 23.9, { iso: 'z9' }],
  ['z50ii', 'Z50II', '센서 전체 (DX)', 23.5, 15.7, { iso: 'z9' }], ['zfc', 'Zfc', '센서 전체 (DX)', 23.5, 15.7, { iso: 'z9' }],
  ['z30', 'Z30', '센서 전체 (DX)', 23.5, 15.7, { iso: 'z9' }]]);
cam('Nikon', 'Nikon', 'DSLR', [
  ['d6', 'D6', FFS, 35.9, 23.9, { iso: 'z9' }], ['d850', 'D850', FFS, 35.9, 23.9, { iso: 'z9' }],
  ['d780', 'D780', FFS, 35.9, 23.9, { iso: 'z9' }], ['d500', 'D500', '센서 전체 (DX)', 23.5, 15.7, { iso: 'z9' }]]);
cam('OM System · Olympus', '', '미러리스 (포서드)', [
  ['om1ii', 'OM System OM-1 Mark II', M43, 17.3, 13.0, { iso: 'mft' }], ['om1', 'OM System OM-1', M43, 17.3, 13.0, { iso: 'mft' }],
  ['om3', 'OM System OM-3', M43, 17.3, 13.0, { iso: 'mft' }], ['om5', 'OM System OM-5', M43, 17.3, 13.0, { iso: 'mft' }],
  ['em1x', 'Olympus OM-D E-M1X', M43, 17.3, 13.0, { iso: 'mft' }], ['em1iii', 'Olympus OM-D E-M1 Mark III', M43, 17.3, 13.0, { iso: 'mft' }],
  ['em5iii', 'Olympus OM-D E-M5 Mark III', M43, 17.3, 13.0, { iso: 'mft' }], ['em10iv', 'Olympus OM-D E-M10 Mark IV', M43, 17.3, 13.0, { iso: 'mft' }]]);
cam('Panasonic', 'Panasonic', '시네마', [
  ['eva1', 'AU-EVA1', '5.7K S35', 24.60, 12.97, { iso: 's1h', res: [5720, 3016] }],
  ['varicamlt', 'VariCam LT', '4K S35', 24.6, 13.8, { iso: 's1h', approx: 1 }],
  ['varicam35', 'VariCam 35', '4K S35', 24.6, 13.8, { iso: 's1h', approx: 1 }],
  ['bs1h', 'LUMIX BS1H', '6K 3:2 FF', 35.6, 23.8, { iso: 's1h', res: [5952, 3968] }],
  ['bgh1', 'LUMIX BGH1', M43, 17.3, 13.0, { iso: 'mft' }]]);
cam('Panasonic', 'Panasonic LUMIX', '미러리스 풀프레임', [
  ['s1h', 'S1H', '6K 3:2 FF', 35.6, 23.8],
  ['s1ii', 'S1II', FFS, 35.6, 23.8, { iso: 's1h' }], ['s1iie', 'S1IIE', FFS, 35.6, 23.8, { iso: 's1h' }],
  ['s1rii', 'S1RII', FFS, 35.8, 23.9, { iso: 's1h' }], ['s5ii', 'S5II · S5IIX', FFS, 35.6, 23.8, { iso: 's1h' }],
  ['s9', 'S9', FFS, 35.6, 23.8, { iso: 's1h' }], ['s5', 'S5', FFS, 35.6, 23.8, { iso: 's1h' }],
  ['s1', 'S1', FFS, 35.6, 23.8, { iso: 's1h' }], ['s1r', 'S1R', FFS, 36.0, 24.0, { iso: 's1h' }]]);
cam('Panasonic', 'Panasonic LUMIX', '미러리스 포서드', [
  ['gh7', 'GH7', M43, 17.3, 13.0, { iso: 'mft' }], ['gh6', 'GH6', M43, 17.3, 13.0, { iso: 'mft' }],
  ['gh5ii', 'GH5 II', M43, 17.3, 13.0, { iso: 'mft' }], ['gh5s', 'GH5S', M43, 17.3, 13.0, { iso: 'mft' }],
  ['gh5', 'GH5', M43, 17.3, 13.0, { iso: 'mft' }], ['g9ii', 'G9 II', M43, 17.3, 13.0, { iso: 'mft' }],
  ['g9', 'G9', M43, 17.3, 13.0, { iso: 'mft' }]]);
cam('Panavision', 'Panavision', '시네마', [
  ['dxl2', 'Millennium DXL2', '8K VV (RED MONSTRO)', 40.96, 21.60, { iso: 'vraptor', res: [8192, 4320] }]]);
cam('Pentax', 'Pentax', 'DSLR · 중형', [
  ['p645z', '645Z', '센서 전체 (중형 44×33)', 43.8, 32.8, { iso: 'gfx' }],
  ['k1ii', 'K-1 Mark II', FFS, 35.9, 24.0, { iso: 'z9' }],
  ['k3iii', 'K-3 Mark III', APS, 23.3, 15.5, { iso: 'z9' }],
  ['kp', 'KP', APS, 23.5, 15.6, { iso: 'z9' }], ['kf', 'KF', APS, 23.5, 15.6, { iso: 'z9' }]]);
cam('Phantom', 'Phantom', '고속 시네마', [
  ['flex4k', 'Flex4K', '4K 16:9', 27.6, 15.5, { iso: 'komodo', res: [4096, 2304] }],
  ['veo4k', 'VEO4K 990 · 590', '4K 16:9', 27.6, 15.5, { iso: 'komodo', res: [4096, 2304] }],
  ['tmx7510', 'TMX 7510', '1280 × 800', 23.7, 14.8, { iso: 'komodo', res: [1280, 800] }],
  ['v2640', 'v2640', '2048 × 1952', 27.65, 26.35, { iso: 'komodo', res: [2048, 1952] }]]);
cam('Phase One', 'Phase One', '중형', [
  ['iq4150', 'IQ4 150MP', MF54, 53.4, 40.0, { iso: 'gfx' }],
  ['iq4100t', 'IQ4 100MP Trichromatic', MF54, 53.4, 40.0, { iso: 'gfx' }],
  ['iq3100', 'IQ3 100MP', MF54, 53.7, 40.4, { iso: 'gfx' }]]);
cam('RED', 'RED', 'DSMC3 (현행)', [
  ['vraptorx', 'V-RAPTOR [X] 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'vraptor', res: [8192, 4320] }],
  ['vraptor', 'V-RAPTOR 8K VV', '8K 17:9', 40.96, 21.60],
  ['vraptorxl', 'V-RAPTOR XL 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'vraptor', res: [8192, 4320] }],
  ['vraps35', 'V-RAPTOR [X] 8K S35', '8K 17:9 S35', 26.21, 13.82],
  ['komodox', 'KOMODO-X 6K', '6K 17:9 S35', 27.03, 14.26, { iso: 'komodo', res: [6144, 3240] }],
  ['komodo', 'KOMODO 6K', '6K 17:9 S35', 27.03, 14.26]]);
cam('RED', 'RED', 'DSMC2 · 이전', [
  ['monstro', 'DSMC2 MONSTRO 8K VV', '8K 17:9 VV', 40.96, 21.60, { iso: 'vraptor', res: [8192, 4320] }],
  ['helium', 'DSMC2 HELIUM 8K S35', '8K 17:9 S35', 29.90, 15.77, { iso: 'vraptor', res: [8192, 4320] }],
  ['gemini', 'DSMC2 GEMINI 5K S35', '5K 3:2 S35', 30.72, 18.00, { iso: 'vraptor', res: [5120, 3000] }],
  ['dragonx', 'DSMC2 DRAGON-X 6K S35', '6K 17:9 S35', 30.72, 15.80, { iso: 'vraptor', res: [6144, 3160] }],
  ['scarletw', 'SCARLET-W 5K', '5K 17:9', 25.60, 13.50, { iso: 'vraptor', res: [5120, 2700] }],
  ['raven', 'RAVEN 4.5K', '4.5K 17:9', 23.04, 10.80, { iso: 'vraptor', res: [4608, 2160] }],
  ['epicmx', 'EPIC-M MYSTERIUM-X 5K', '5K 17:9', 27.7, 14.6, { iso: 'vraptor', res: [5120, 2700] }],
  ['redonemx', 'RED ONE MYSTERIUM-X', '4.5K', 24.2, 12.5, { iso: 'vraptor' }]]);
cam('Sigma', 'Sigma', '미러리스', [
  ['sigmafp', 'fp', FFS, 35.9, 23.9, { iso: 'fx' }], ['sigmafpl', 'fp L', FFS, 35.7, 23.8, { iso: 'fx' }],
  ['sigmabf', 'BF', FFS, 35.9, 23.9, { iso: 'fx', approx: 1 }],
  ['sdqh', 'sd Quattro H', '센서 전체 (APS-H)', 26.7, 17.9, { iso: 'fx' }]]);
cam('Sony', 'Sony', '시네마 라인', [
  ['venice2', 'VENICE 2 8K', '8.6K 3:2 FF', 36.2, 24.1],
  ['venice26k', 'VENICE 2 6K', '6K 3:2 FF', 35.9, 24.0, { iso: 'venice2', res: [6048, 4032] }],
  ['venice', 'VENICE', '6K 3:2 FF', 35.9, 24.0, { iso: 'venice2', res: [6048, 4032] }],
  ['burano', 'BURANO', '8.6K 3:2 FF', 35.9, 24.0],
  ['fx9', 'FX9', '6K FF 16:9', 35.7, 18.8],
  ['fx6', 'FX6', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['fx', 'FX3', FFS, 35.6, 23.8],
  ['fx2', 'FX2', FFS, 35.9, 23.9, { iso: 'fx' }],
  ['fr7', 'FR7', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['fx30', 'FX30', 'S35 (APS-C)', 23.3, 15.5],
  ['f55', 'PMW-F55', '4K S35', 24.0, 12.7, { iso: 'fx9', approx: 1 }],
  ['f5', 'PMW-F5', '4K S35', 24.0, 12.7, { iso: 'fx9', approx: 1 }],
  ['fs7', 'PXW-FS7 · FS7 II', '4K S35', 24.0, 12.7, { iso: 'fx9', approx: 1 }],
  ['fs5', 'PXW-FS5 · FS5 II', '4K S35', 24.0, 12.7, { iso: 'fx9', approx: 1 }],
  ['fs700', 'NEX-FS700', '4K S35', 23.6, 13.3, { iso: 'fx9', approx: 1 }]]);
cam('Sony', 'Sony', '알파 풀프레임', [
  ['sa1ii', 'α1 II', FFS, 35.9, 24.0, { iso: 'fx' }], ['sa1', 'α1', FFS, 35.9, 24.0, { iso: 'fx' }],
  ['sa9iii', 'α9 III', FFS, 35.6, 23.8, { iso: 'fx' }], ['sa7v', 'α7 V', FFS, 35.9, 23.9, { iso: 'fx' }],
  ['sa7iv', 'α7 IV', FFS, 35.9, 23.9, { iso: 'fx' }], ['sa7siii', 'α7S III', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['sa7sii', 'α7S II', FFS, 35.6, 23.8, { iso: 'fx' }], ['sa7rv', 'α7R V', FFS, 35.7, 23.8, { iso: 'fx' }],
  ['sa7riv', 'α7R IV', FFS, 35.7, 23.8, { iso: 'fx' }], ['sa7iii', 'α7 III', FFS, 35.6, 23.8, { iso: 'fx' }],
  ['sa7cii', 'α7C II', FFS, 35.9, 23.9, { iso: 'fx' }], ['sa7cr', 'α7CR', FFS, 35.7, 23.8, { iso: 'fx' }],
  ['zve1', 'ZV-E1', FFS, 35.6, 23.8, { iso: 'fx' }]]);
cam('Sony', 'Sony', '알파 APS-C', [
  ['sa6700', 'α6700', APS, 23.3, 15.5, { iso: 'fx30' }], ['sa6400', 'α6400', APS, 23.5, 15.6, { iso: 'fx30' }],
  ['zve10ii', 'ZV-E10 II', APS, 23.3, 15.5, { iso: 'fx30' }], ['zve10', 'ZV-E10', APS, 23.5, 15.6, { iso: 'fx30' }]]);
cam('Z CAM', 'Z CAM', '시네마', [
  ['e2f8ii', 'E2-F8 Mark II', '8K FF', 35.9, 24.0, { iso: 'bmcc6k' }],
  ['e2f8', 'E2-F8', '8K FF', 35.97, 23.98, { iso: 'bmcc6k' }],
  ['e2f6ii', 'E2-F6 Mark II', '6K FF', 35.9, 24.0, { iso: 'bmcc6k' }],
  ['e2f6pro', 'E2-F6 Pro', '6K FF', 37.09, 24.75, { iso: 'bmcc6k' }],
  ['e2f6', 'E2-F6', '6K FF', 36.0, 24.0, { iso: 'bmcc6k', approx: 1 }],
  ['e2s6ii', 'E2-S6 Mark II', '6K S35', 23.5, 15.7, { iso: 'bmcc6k' }],
  ['e2s6', 'E2-S6', '6K S35', 23.4, 15.67, { iso: 'bmcc6k' }],
  ['e2m4', 'E2-M4', '4K 포서드', 17.3, 13.0, { iso: 'mft', approx: 1 }]]);
KITS.push(
  { id: 's7', name: 'Cooke S7/i', type: 'prime', cover: 'FF', circle: 46.3, f: [16, 18, 21, 25, 27, 32, 40, 50, 65, 75, 100, 135, 180, 300], T: { d: 2, 300: 3 } },
  { id: 'summilux', name: 'Leitz Summilux-C', type: 'prime', cover: 'S35', circle: 33.5, f: [16, 18, 21, 25, 29, 35, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 'primo70', name: 'Panavision Primo 70', type: 'prime', cover: 'VV', circle: 52, f: [24, 27, 35, 40, 50, 65, 80, 100, 125, 150, 200, 250], T: { d: 2 } },
  { id: 'xeen', name: 'XEEN CF (저예산 풀프레임)', type: 'prime', cover: 'FF', circle: 46.3, f: [16, 24, 35, 50, 85], T: { d: 1.5, 16: 2.6 } },
  { id: 'vespid', name: 'DZOFilm Vespid', type: 'prime', cover: 'FF', circle: 46.3, f: [12, 16, 21, 25, 35, 40, 50, 75, 90, 100, 125], T: { d: 2.1, 12: 2.9, 16: 2.8, 90: 2.8 } },
  { id: 'gecko', name: 'Laowa 24mm Probe (매크로)', type: 'prime', cover: 'FF', circle: 46.3, f: [24], T: { d: 14 } },
  { id: 'ultra12', name: 'Angénieux Optimo Ultra 12x 36-435', type: 'zoom', cover: 'FF', circle: 46.3, range: [36, 435], T: { d: 4.2 } },
  { id: 'cn7', name: 'Canon CN7x17 KAS S 17-120', type: 'zoom', cover: 'S35', circle: 31.1, range: [17, 120], T: { d: 2.95 } },
  { id: 'zk', name: 'Fujinon ZK 19-90', type: 'zoom', cover: 'S35', circle: 31.1, range: [19, 90], T: { d: 2.9 } },
  { id: 'eanam', name: 'Angénieux EZ-1 30-90 (S35)', type: 'zoom', cover: 'S35', circle: 31.1, range: [30, 90], T: { d: 2 } });
// more cine sets
KITS.push(
  { id: 'panchro', name: 'Cooke Panchro/i Classic FF', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 21, 25, 32, 40, 50, 65, 75, 100, 135, 152], T: { d: 2.2, 152: 3 } },
  { id: 'vista', name: 'Tokina Vista Prime', type: 'prime', cover: 'VV', circle: 46.7, f: [18, 25, 35, 50, 85, 105, 135], T: { d: 1.5 } },
  { id: 'pavo', name: 'DZOFilm Pavo 2x Anamorphic', type: 'prime', cover: 'S35', circle: 31.1, sq: 2, f: [28, 32, 40, 55, 75, 100], T: { d: 2.1 } },
  { id: 'prem1945', name: 'Fujinon Premista 19-45', type: 'zoom', cover: 'FF', circle: 46.3, range: [19, 45], T: { d: 2.9 } });
// photo (stills) lenses are marked in f-numbers, not T-stops: stop: 'f'
KITS.push(
  { id: 'gm', name: 'Sony G Master (FE)', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [14, 20, 24, 35, 50, 85, 135], T: { d: 1.4, 14: 1.8, 20: 1.8, 50: 1.2, 135: 1.8 } },
  { id: 'rfl', name: 'Canon RF L', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [24, 35, 50, 85, 100, 135], T: { d: 1.2, 24: 1.4, 35: 1.4, 100: 2.8, 135: 1.8 } },
  { id: 'art', name: 'Sigma Art DG DN', stop: 'f', type: 'prime', cover: 'FF', circle: 43.3, f: [14, 20, 24, 35, 50, 85, 105, 135], T: { d: 1.4, 35: 1.2 } },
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
  { id: 's8', name: 'Cooke S8/i FF', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 21, 25, 27, 32, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 's5', name: 'Cooke S5/i', type: 'prime', cover: 'S35', circle: 31.1, f: [12, 14, 16, 18, 21, 25, 27, 32, 35, 40, 50, 65, 75, 100, 135], T: { d: 1.4 } },
  { id: 'summicron', name: 'Leitz Summicron-C', type: 'prime', cover: 'S35', circle: 33.5, f: [15, 18, 21, 25, 29, 35, 40, 50, 75, 100, 135], T: { d: 2 } },
  { id: 'primo', name: 'Panavision Primo', type: 'prime', cover: 'S35', circle: 31.1, f: [10, 14.5, 17.5, 21, 27, 35, 40, 50, 75, 100, 150], T: { d: 1.9 } },
  { id: 'nano', name: 'ZEISS Nano Prime', type: 'prime', cover: 'FF', circle: 46.3, f: [18, 24, 35, 50, 85, 100], T: { d: 1.5 } },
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
  {id: "k_6mmnikkorfisheyet28", name: "6mm Nikkor Fisheye T2.8", type: "prime", cover: "FF", circle: 46.3, f: [6], T: {d: 2.8}, fish: true, fish: true, src: "Keslow Camera"},
  {id: "k_8mmnikkorfisheyet28", name: "8mm Nikkor Fisheye T2.8", type: "prime", cover: "FF", circle: 46.3, f: [8], T: {d: 2.8}, fish: true, fish: true, src: "Keslow Camera"},
  {id: "k_8mmnikkorfisheyet32", name: "8mm Nikkor Fisheye T3.2", type: "prime", cover: "FF", circle: 46.3, f: [8], T: {d: 3.2}, fish: true, fish: true, src: "Keslow Camera"},
  {id: "k_laowat29fffish815", name: "LAOWA T2.9 FF Fisheye Cine 8-15", type: "zoom", cover: "FF", circle: 46.3, range: [8, 15], T: {d: 2.9}, fish: true, fish: true, src: "Keslow Camera"},
  {id: "k_dzofilmxtractp1828", name: "DZOFilm X-Tract Probe 18-28", type: "zoom", cover: "FF", circle: 46.3, range: [18, 28], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowapro2be", name: "Laowa Pro2be", type: "prime", cover: "FF", circle: 46.3, f: [24], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowaprobe", name: "Laowa Probe", type: "prime", cover: "FF", circle: 46.3, f: [24], T: {d: 14.0}, src: "Keslow Camera"},
  {id: "k_laowaprobe1524", name: "Laowa Probe 15-24", type: "zoom", cover: "FF", circle: 46.3, range: [15, 24], T: {d: 8.0}, src: "Keslow Camera"},
  {id: "k_laowaprobe1535", name: "Laowa Probe 15-35", type: "zoom", cover: "FF", circle: 46.3, range: [15, 35], T: {d: 12.0}, src: "Keslow Camera"},
  {id: "k_optexexcellenceprobet5", name: "Optex Excellence Probe T5.6", type: "prime", cover: "S35", circle: 31.1, f: [10, 14, 20, 28], T: {d: 5.6}, src: "Keslow Camera"},
  {id: "k_canontelephotos", name: "Canon Telephotos", type: "prime", cover: "FF", circle: 46.3, f: [200, 300, 400, 500, 800], T: {d: 2.8, 200: 1.8, 500: 4.5, 800: 5.6}, src: "Keslow Camera"},
  {id: "k_clairmont1000mmtelepho", name: "Clairmont 1000mm Telephoto", type: "prime", cover: "FF", circle: 46.3, f: [1000], T: {d: 4.5}, src: "Keslow Camera"},
  {id: "k_leitztelephoto", name: "Leitz Telephoto", type: "prime", cover: "FF", circle: 46.3, f: [280, 400, 560, 800], T: {d: 2.8, 560: 4.0, 800: 5.6}, stop: "f", src: "Keslow Camera"},
  {id: "k_nikkortelephotos", name: "Nikkor Telephotos", type: "prime", cover: "FF", circle: 46.3, f: [200, 300, 400, 600, 800], T: {d: 2.0, 400: 2.8, 600: 4.0, 800: 5.6}, src: "Keslow Camera"},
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
  const CF = {k_centuryprime16mm: {3.5: 0.305, 6: 0.305}, k_cookesk416mm: {6: 0.203, 9.5: 0.203, 12: 0.203}, k_eliteprime16mm: {4.5: 0.152, 7: 0.203, 20: 0.254, 35: 0.254}, k_optexprime16mm: {4: 0.61, 5.5: 0.203}, k_zeisssuperspeed16mm: {8: 0.203, 9.5: 0.254, 12: 0.203, 16: 0.203, 25: 0.254, 50: 0.711}, k_zeissultra16mm: {6: 0.203, 8: 0.305, 9.5: 0.305, 12: 0.305, 14: 0.305, 18: 0.305, 25: 0.305, 35: 0.356, 50: 0.406}, k_arrizeissmastermacro: {100: 0.349}, k_arrizeissmasteruncoate: {18: 0.356, 21: 0.356, 25: 0.356, 27: 0.356, 35: 0.356, 40: 0.406, 50: 0.508, 75: 0.838, 100: 1.067}, k_arrimacro: {16: 0.152, 24: 0.178, 32: 0.229, 40: 0.254, 50: 0.203, 100: 0.356, 200: 0.584}, k_blurtarprime: {40: 0.61, 75: 1.219}, k_caldwellneosuperbaltar: {20: 0.279, 25: 0.279, 35: 0.33, 50: 0.381, 75: 0.508, 152: 1.041}, k_cookeminis4iregularunc: {18: 0.254, 21: 0.254, 25: 0.254, 32: 0.305, 40: 0.406, 50: 0.508, 65: 0.686, 75: 0.762, 100: 0.914, 135: 0.991}, k_cookespeedpanchrotlsco: {18: 0.203, 25: 0.203, 32: 0.229, 40: 0.33, 50: 0.381, 75: 0.711, 100: 0.61, 152: 1.448}, k_ironglassmkiisovietreh: {20: 0.178, 28: 0.203, 37: 0.381, 58: 0.457, 85: 0.762, 135: 1.219}, k_kinoptiktegea: {9.8: 0.197}, k_leitzhektor: {18: 0.229, 25: 0.305, 35: 0.356, 50: 0.533, 73: 0.762, 100: 0.838}, k_lensworksx65largeforma: {25: 0.254, 35: 0.305, 40: 0.457, 50: 0.61, 68: 0.61, 85: 0.762, 100: 0.762}, k_minihawkhybrid: {17.5: 0.254, 20: 0.254, 25: 0.254, 32.5: 0.254, 37.5: 0.254, 50: 0.254, 67.5: 0.254, 90: 0.254}, k_nisiaureus: {18: 0.254, 24: 0.33, 35: 0.356, 50: 0.559, 85: 0.914}, k_optikaelite: {12: 0.254}, k_petzvalprime: {58: 0.61, 85: 0.991}, k_vantageonet1: {17.5: 0.305, 21: 0.305, 25: 0.305, 32: 0.305, 40: 0.381, 50: 0.305, 65: 0.457, 90: 0.61, 120: 0.838}, k_zeissstandardspeed: {10: 0.356, 12: 0.254, 14: 0.229, 16: 0.254, 20: 0.203, 24: 0.356, 28: 0.279, 32: 0.61, 40: 0.406, 50: 0.457, 60: 0.279, 85: 0.914, 100: 1.016, 135: 1.524, 180: 1.524}, k_zeissstandardspeedunco: {16: 0.254, 85: 0.914}, k_zeisssuperspeed: {18: 0.254, 25: 0.254, 35: 0.356, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeisssuperspeeduncoate: {18: 0.254, 25: 0.254, 35: 0.356, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeisssuperspeeduncoatex: {18: 0.254, 25: 0.254, 35: 0.381, 50: 0.762, 65: 0.762, 85: 0.914}, k_zeissultralds: {14: 0.229, 16: 0.305, 20: 0.305, 24: 0.305, 28: 0.305, 32: 0.381, 40: 0.381, 50: 0.61, 65: 0.686, 85: 0.914, 100: 0.991, 135: 1.524}, k_zeissultraldsuncoated: {16: 0.305, 20: 0.305, 24: 0.3, 28: 0.305, 32: 0.381, 40: 0.381, 50: 0.61, 65: 0.686, 85: 0.914, 100: 0.991, 135: 1.524}, k_cooketelepanchrotlscon: {152: 1.448}, k_kowacineprominarspheri: {15: 0.178, 20: 0.254, 25: 0.279, 32: 0.254, 40: 0.33, 50: 0.483, 75: 0.711, 100: 0.991}, k_lomostandardspeedspher: {18: 0.508, 22: 0.508, 28: 0.508, 35: 0.508, 50: 0.61, 75: 0.991, 100: 1.245, 150: 2.007, 200: 2.007, 300: 2.997}, k_superbaltar: {20: 0.457, 25: 0.457, 35: 0.457, 50: 0.457, 75: 0.559, 100: 1.219}, k_superbaltartlsconversi: {20: 0.305, 25: 0.305, 35: 0.356, 50: 0.381, 75: 0.508, 100: 0.991}, k_atlasmercuryanamorphic: {24: 0.457, 27: 0.457, 32: 0.457, 36: 0.457, 42: 0.61, 54: 0.762, 72: 0.914, 95: 0.914, 138: 1.219}, k_atlasorionanamorphicsi: {32: 0.044, 40: 0.61, 50: 0.064, 65: 0.07, 80: 0.914, 100: 0.089}, k_caldwellchameleonscser: {32: 0.787, 40: 0.787, 50: 0.787, 60: 0.787, 75: 0.787, 100: 0.787}, k_caldwellchameleonxcser: {48: 0.787, 60: 0.787, 75: 0.787, 90: 0.787, 112: 0.787, 150: 0.787}, k_canonk35anamorphic: {35: 0.089, 55: 0.914, 85: 1.128}, k_clairmontanamorphics: {32: 0.686, 40: 0.914, 50: 0.914, 75: 0.914, 100: 1.524}, k_cookeanamorphicisf: {25: 0.914, 32: 0.838, 40: 0.838, 50: 0.838, 65: 0.457, 75: 0.991, 100: 1.143, 135: 1.524, 180: 1.6, 300: 2.54}, k_eliteanamorphic: {24.5: 1.016, 32: 1.016, 50: 1.016, 75: 1.016, 100: 1.016, 135: 1.524}, k_hawkcseriesanamorphic: {30: 1.067, 40: 1.067, 50: 1.067, 60: 1.067, 75: 1.067, 100: 1.067, 135: 1.067}, k_hawkvliteanamorphic: {28: 0.787, 35: 0.991, 45: 0.991, 55: 0.991, 65: 0.991, 80: 0.762, 110: 0.762, 140: 0.762}, k_hawkvlitevintage74anam: {28: 0.787, 35: 0.991, 45: 0.991, 55: 0.991, 65: 0.991, 80: 0.991, 110: 0.991, 140: 1.067}, k_hawkvseriesanamorphic: {25: 1.067, 35: 0.914, 50: 0.61, 60: 0.61, 100: 1.067, 135: 1.067, 180: 1.981, 250: 1.981}, k_kowaanamorphic: {40: 0.914, 50: 0.914, 75: 0.914, 100: 1.524}, k_laowaproteussilverambe: {28: 0.483, 35: 0.549, 45: 0.549, 60: 0.701, 85: 0.823, 100: 0.991}, k_lomoanamorphic: {35: 1.067, 50: 0.914, 75: 0.991, 150: 1.067, 300: 3.962, 500: 3.962}, k_neoaoanamorphic: {32: 0.914, 40: 0.762, 50: 0.61, 60: 0.61, 75: 0.61, 85: 0.61, 100: 0.838, 127: 0.914}, k_nikkortelephotoanamorp: {400: 2.743}, k_scorpiofullframe2xanam: {20: 0.381, 25: 0.457, 35: 0.457, 40: 0.508, 50: 0.559, 60: 0.305, 75: 0.762, 100: 0.991, 135: 1.295, 150: 1.524}, k_secondreefcoral15xanam: {35: 0.521, 50: 0.45, 75: 0.635, 90: 0.635}, k_stateraanamorphic: {35: 0.584, 40: 0.457, 50: 0.559, 75: 0.457, 95: 0.686, 135: 0.686}, k_toddaoanamorphic: {28: 4.572, 35: 0.762, 38: 0.914, 50: 0.914, 55: 0.914, 75: 0.914, 100: 0.914, 200: 0.45}, k_xelmusapolloanamorphic: {32: 0.381, 40: 0.381, 50: 0.406, 60: 0.419, 75: 0.533, 100: 0.445, 135: 0.749}, k_cookeanamorphic18xfull: {32: 0.889, 40: 0.889, 50: 0.838, 75: 0.991, 85: 0.559, 100: 1.168, 135: 1.473, 180: 1.981}, k_cookeanamorphic18xfullx: {32: 0.889, 40: 0.889, 50: 0.838, 75: 0.991, 85: 0.559, 100: 1.168, 135: 1.473, 180: 1.981}, k_laowananomorphlfanamor: {32: 0.483, 42: 0.508, 55: 0.559, 85: 0.991}, k_fujiebc: {19: 0.203, 24: 0.203, 28: 0.305, 35: 0.305, 50: 0.406, 70: 0.457, 100: 0.66, 135: 1.067}, k_petzvaluxprimeanciento: {27: 0.305, 38: 0.356, 44: 0.432, 55: 0.61, 66: 0.686, 80: 0.838, 120: 0.914}, k_series65: {25: 0.356, 30: 0.203, 35: 0.203, 45: 0.305, 55: 0.381, 65: 0.508, 85: 0.483, 125: 0.737, 175: 1.6}, k_tamashiiprimeancientop: {18: 0.254, 22: 0.203, 26: 0.305, 29: 0.305, 36: 0.254, 42: 0.381, 52: 0.406, 58: 0.483, 72: 0.457, 88: 0.559, 110: 0.762, 140: 0.686}, k_angnieuxoptimo: {18: 0.356, 21: 0.356, 24: 0.356, 28: 0.356, 32: 0.356, 40: 0.356, 50: 0.406, 60: 0.356, 75: 0.61, 100: 0.711, 135: 0.991, 200: 1.219}, k_asctoddao65mm: {18: 0.318, 28: 0.203, 40: 0.343, 50: 0.406, 55: 0.445, 60: 0.495, 80: 0.61, 105: 0.762, 135: 1.194}, k_canonfdglopticsrehouse: {14: 0.203, 20: 0.254, 24: 0.305, 28: 0.279, 35: 0.305, 55: 0.508, 85: 0.914, 100: 0.991, 135: 1.295}, k_canonfdtlsrehoused: {14: 0.203, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.559, 85: 0.914, 100: 0.66, 135: 1.118, 200: 2.286}, k_canonfdwhitepointoptic: {20: 0.203, 24: 0.33, 35: 0.305, 55: 0.559, 85: 0.864, 100: 0.914}, k_canonfdzerooptikrehous: {20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.356, 85: 0.889, 100: 0.711, 135: 1.219}, k_canonfdssctlsrehoused: {18: 0.279, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 55: 0.61, 85: 0.914, 100: 0.66, 135: 1.118}, k_canonrangefindertlsreh: {19: 0.203, 25: 0.203, 28: 0.203, 35: 0.305, 40: 0.279, 50: 0.406, 58: 0.483, 85: 0.66, 100: 0.66, 135: 1.067}, k_canontypesk: {20: 0.203, 25: 0.229, 28: 0.254, 35: 0.305, 40: 0.356, 45: 0.254, 50: 0.305, 60: 0.356, 85: 0.508, 100: 0.686, 135: 1.092}, k_cookeffmacro: {60: 0.056, 90: 0.114, 150: 0.173}, k_cookesp3: {25: 0.254, 32: 0.33, 50: 0.508, 75: 0.914, 100: 0.914}, k_dalsa4kleicar: {180: 1.372, 200: 2.438}, k_dzofilmarlesvistavisio: {25: 0.356, 35: 0.356, 50: 0.483, 75: 0.762, 100: 0.889}, k_dzofilmgnosismacro: {24: 0.155, 32: 0.168, 65: 0.238, 90: 0.259}, k_dzofilmvespidretro: {16: 0.254, 25: 0.305, 35: 0.305, 50: 0.457, 75: 0.61, 100: 0.711, 125: 0.787}, k_geckocamgenesisg35vint: {14.5: 0.279, 16: 0.279, 20: 0.203, 25: 0.254, 35: 0.305, 50: 0.432, 85: 1.118, 100: 0.305, 135: 0.762}, k_geckocamgenesisg65vint: {24: 0.432, 32: 0.432, 40: 0.432, 50: 0.787, 60: 0.686, 80: 0.838, 110: 1.168, 145: 1.88}, k_iberaptormacros: {60: 0.19, 100: 0.312, 150: 0.381, 180: 0.47}, k_ironglassblueflare: {28: 0.203, 37: 0.61, 58: 0.483, 85: 0.737, 135: 1.219}, k_ironglassgoldflare: {28: 0.203, 37: 0.61, 58: 0.483, 85: 0.813, 135: 1.219}, k_ironglassorangeflare: {37: 0.61, 58: 0.483, 85: 0.813, 135: 1.219}, k_laowazerod: {12: 0.178}, k_leicamsummiluxnoctilux: {24: 0.356, 50: 0.432, 75: 0.457}, k_leicargloptics: {15: 0.152, 19: 0.279, 28: 0.229, 35: 0.61, 50: 0.508, 80: 0.686, 100: 0.457, 135: 1.524}, k_leicartlscinescope: {19: 0.229, 24: 0.254, 28: 0.229, 35: 0.508, 50: 0.432, 60: 0.279, 80: 0.559, 100: 0.432, 135: 1.016}, k_leitzhugo: {18: 0.229, 21: 0.305, 24: 0.305, 28: 0.356, 35: 0.356, 50: 0.508, 66: 0.61, 75: 0.762, 90: 0.864, 135: 0.991}, k_leitzm08: {21: 0.762, 24: 0.762, 28: 0.762, 35: 0.762, 50: 1.016, 75: 0.711, 90: 1.016}, k_leitzprime: {18: 0.356, 21: 0.559, 25: 0.559, 29: 0.356, 35: 0.457, 40: 0.356, 50: 0.483, 65: 0.66, 75: 0.762, 100: 1.194, 135: 1.194, 180: 1.499}, k_leitzthalias: {24: 0.198, 30: 0.508, 35: 0.559, 45: 0.61, 55: 0.297, 70: 0.508, 90: 0.914, 100: 0.711, 120: 0.572, 180: 1.524}, k_masterbuiltanastigmat: {160: 1.397}, k_masterbuiltclassic: {18: 0.457, 25: 0.356, 35: 0.406, 40: 0.457, 50: 0.483, 65: 0.711, 85: 0.991, 105: 1.143, 135: 1.397}, k_masterbuiltportrait: {32: 0.406, 55: 0.483, 100: 1.143}, k_masterbuiltsoftflare: {18: 0.457, 25: 0.356, 28: 0.356, 35: 0.406, 40: 0.457, 50: 0.483, 65: 0.711, 85: 0.991, 105: 1.143, 135: 1.397}, k_masterbuiltsuperwidelf: {14.5: 0.254}, k_nikkortelephoto: {200: 2.743, 300: 3.962, 400: 4.572, 600: 7.62, 800: 7.62}, k_nikonzerooptik: {15: 0.305, 20: 0.254, 24: 0.305, 28: 0.305, 35: 0.305, 50: 0.279, 58: 0.33, 85: 0.559, 135: 1.219}, k_nikonnikkoraiswhitepoi: {20: 0.229, 24: 0.33, 35: 0.305, 58: 0.432, 85: 0.686, 105: 0.914}, k_olympuszerooptik: {21: 0.203, 24: 0.254, 28: 0.305, 35: 0.229, 40: 0.279, 50: 0.279, 60: 0.356, 85: 0.889, 100: 0.711, 135: 0.889, 180: 1.473}, k_tokinaatxmacro: {100: 0.3}, k_tokinavistaone: {18: 0.45, 25: 0.351, 35: 0.406, 50: 0.483, 85: 0.953, 105: 1.143, 135: 1.397}, k_tribe7blackwing7: {17: 0.221, 20.7: 0.191, 23.7: 0.356, 27: 0.343, 37: 0.47, 47: 0.47, 57: 0.457, 77: 0.66, 107: 0.711, 137: 0.94}, k_zeisssupremeradiance: {18: 0.356, 21: 0.356, 25: 0.254, 29: 0.33, 35: 0.33, 40: 0.432, 50: 0.457, 65: 0.61, 85: 0.838, 100: 1.143, 135: 1.372}, k_6mmnikkorfisheyet28: {6: 0.279}, k_8mmnikkorfisheyet28: {8: 0.305}, k_8mmnikkorfisheyet32: {8: 0.305}, k_laowapro2be: {24: 0.004}, k_laowaprobe: {24: 0.02}, k_optexexcellenceprobet5: {10: 0.889, 14: 0.889, 20: 0.889, 28: 0.94}, k_canontelephotos: {200: 3.048, 300: 3.048, 400: 3.734, 500: 4.648, 800: 13.716}, k_clairmont1000mmtelepho: {1000: 18.288}, k_leitztelephoto: {280: 1.829, 400: 3.708, 560: 3.937, 800: 3.912}, k_nikkortelephotos: {200: 2.743, 300: 3.962, 400: 4.572, 600: 7.62, 800: 7.62}, pv_panavisionprimo65: {21: 0.457, 27: 0.381, 30: 0.381, 35: 0.381, 45: 0.438, 50: 0.457, 65: 0.483, 80: 0.711, 100: 0.991, 125: 1.168, 170: 1.219, 225: 1.499}, pv_panavisioncseriesanamo: {35: 1.219, 40: 0.762, 50: 0.762, 60: 0.5, 75: 1.372, 100: 1.372, 150: 1.524, 180: 2.134}, pv_panavisioneseriesanamo: {28: 1.219, 35: 1.067, 40: 1.219, 50: 1.219, 75: 1.524, 100: 1.524, 135: 1.143, 180: 1.372}, pv_panavisiongseriesanamo: {25: 0.762, 30: 0.762, 35: 0.914, 40: 0.914, 50: 0.914, 60: 0.914, 75: 0.914, 100: 0.914}, pv_panavisionhseries: {18: 0.61, 20: 0.94, 24: 0.61, 28: 0.61, 29: 0.61, 32: 0.61, 35: 0.61, 40: 0.61, 50: 0.61, 55: 0.762, 65: 0.61, 75: 0.838, 85: 0.762, 135: 1.067, 150: 1.524}, pv_panavisionmacroanamorp: {55: 0.254, 90: 0.432, 150: 0.432, 200: 0.457, 250: 0.737}, pv_panavisionarray: {20: 0.203, 24: 0.254, 35: 0.305}, pv_panavisionpanaspeed: {17: 0.432, 21: 0.356, 24: 0.356, 29: 0.381, 35: 0.406, 40: 0.406, 50: 0.483, 65: 0.61, 80: 0.94, 100: 1.067, 135: 1.219, 180: 1.067}, pv_panavisionmacro: {50: 0.229, 100: 0.457, 200: 0.686}, pv_panavisionflare: {14: 0.61, 20: 0.762, 24: 0.686, 28: 0.61, 35: 0.508, 40: 0.61, 50: 0.686, 75: 0.61, 100: 1.219, 125: 1.067}, pv_panavisiontseriesanamo: {28: 0.61, 35: 0.61, 40: 0.457, 50: 0.61, 60: 0.457, 75: 0.61, 100: 0.61, 135: 0.838, 150: 1.067, 180: 1.067}, pv_panavisionultrapanatar: {35: 0.61, 40: 0.61, 50: 0.61, 65: 0.61, 85: 0.914, 100: 0.762, 135: 1.067, 180: 0.991}, pv_panavisionva: {14: 0.203, 21: 0.305, 24: 0.305, 28: 0.305, 35: 0.305, 40: 0.406, 50: 0.457, 65: 0.61, 80: 0.914, 100: 0.914, 135: 0.991}};
  for (const [id, mod] of Object.entries(CF)) LENS_DATA[id] = { mod, src: S[KITS.find(k => k.id === id).src] };
  const ZCF = {k_angnieux781: 0.61, k_angnieux9557: 0.61, k_angnieux115138: 1.524, k_canon6666: 0.61, k_canon763: 0.61, k_canon864: 0.61, k_canon106180: 1.016, k_canon11165: 0.991, k_cooke18100varota: 0.711, k_cooke20100varota: 0.711, k_cooke2060varopa: 0.711, k_cooke25250cineva: 1.676, k_cooke25250cineta: 1.676, k_zeiss11110: 1.524, k_angnieuxuncoat2876: 0.61, k_angnieuxuncoat25250: 1.829, k_angnieux25250vintag: 1.829, k_canonfd50300: 1.829, k_canonk35macro25120: 1.219, k_angnieux6x33198: 0.94, k_angnieuxoptimo26320: 1.245, k_angnieuxoptimo1540: 0.61, k_angnieuxoptimo1642: 0.61, k_angnieuxoptimo1780: 0.61, k_angnieuxoptimo45120: 0.94, k_angnieuxoptimo19594: 0.622, k_angnieuxoptimo28340: 1.232, k_angnieuxoptimo29351: 1.245, k_angnieuxtypeez2260: 0.61, k_angnieuxtypeez45135: 0.61, k_arriultrawide9518: 0.533, k_arrifujinonalu15545: 0.61, k_arrifujinonalu1880: 0.711, k_arrifujinonalu3080: 0.61, k_arrifujinonalu45250: 1.219, k_canoncenturyco1735: 0.406, k_canoncenturyco2870: 0.914, k_canoncenturyco150600: 3.048, k_canoncineservo501000: 3.505, k_canoncinema30300: 1.524, k_canonfd3x35105: 0.838, k_duclostokina1116: 0.305, k_fujinoncabrio20120: 1.118, k_fujinoncabrio85300: 1.219, k_fujinoncabrio25300: 1.219, k_fujinonduvosup14100: 0.279, k_fujinonduvosup24300: 1.219, k_fujinonpremier14545: 0.711, k_fujinonpremier1885: 0.838, k_fujinonpremier24180: 1.245, k_fujinonpremier75400: 2.057, k_laowaproteus2x4585: 0.889, k_zeisscompact1530: 0.533, k_zeisscompact2880: 0.838, k_zeisscompact70200: 1.524, k_angnieuxanamor3072: 0.66, k_angnieuxanamor42420: 1.245, k_angnieuxanamor44440: 1.245, k_angnieuxanamor56152: 0.635, k_angnieuxconver50500hr: 1.702, k_angnieuxconver48580optimo: 1.219, k_arrianamorphic1936: 0.61, k_cookeanamorphi35140: 1.219, k_hawkvplusanamo4590: 0.762, k_hawkvplusanamo80180: 1.067, k_pstechniktechn3570: 1.829, k_scorpioanamorp138405: 1.524, k_phnixancientop2870: 0.533, k_voigtlanderzoo3682: 0.838, k_laowat29fffish815: 0.16, k_dzofilmxtractp1828: 0.483, k_laowaprobe1524: 0.005, k_laowaprobe1535: 0.005, pv_panavisionanam3785: 0.838, pv_panavisionanam4080: 0.991, pv_panavisionanam42425: 1.219, pv_panavisionanam48550: 1.245, pv_panavisionanam70200: 1.753, pv_panavisionanam270840: 2.616, pv_panavisionlarg1530: 0.533, pv_panavisionlarg2036: 0.279, pv_panavisionlarg2880: 0.838, pv_panavisionlarg70185: 1.524, pv_panavisionlarg150600: 3.048, pv_panavisionlarg200400: 1.981};
  for (const [id, m] of Object.entries(ZCF)) { KIT_MODZ[id] = m; KIT_MODZ_SRC[id] = S[KITS.find(k => k.id === id).src]; }
  // sets the app already had: the rental table fills in only where no maker table was read
  const OLD = {masterp: {12.0: 0.4, 14.0: 0.35, 16.0: 0.35, 18.0: 0.35, 21.0: 0.35, 25.0: 0.35, 27.0: 0.35, 32.0: 0.35, 35.0: 0.35, 40.0: 0.4, 50.0: 0.5, 65.0: 0.65, 75.0: 0.8, 100.0: 1.06, 135.0: 0.95, 150.0: 1.5}, s5: {18.0: 0.686, 25.0: 0.762, 32.0: 0.254, 40.0: 0.33, 50.0: 0.33, 75.0: 0.457, 100.0: 0.61}, s4: {40.0: 0.406, 300.0: 2.134, 180.0: 1.295, 150.0: 1.067, 135.0: 0.838, 100.0: 0.914, 75.0: 0.762, 65.0: 0.686, 50.0: 0.508, 12.0: 0.229, 35.0: 0.356, 32.0: 0.305, 27.0: 0.254, 25.0: 0.229, 21.0: 0.229, 18.0: 0.229, 16.0: 0.229, 14.0: 0.229}, summicron: {15.0: 0.305, 18.0: 0.305, 21.0: 0.305, 25.0: 0.305, 29.0: 0.305, 35.0: 0.356, 40.0: 0.457, 50.0: 0.61, 75.0: 0.914, 100.0: 1.016, 135.0: 1.524}, summilux: {16.0: 0.356, 18.0: 0.457, 21.0: 0.381, 25.0: 0.381, 29.0: 0.457, 35.0: 0.457, 40.0: 0.457, 50.0: 0.61, 65.0: 0.457, 75.0: 0.762, 100.0: 0.991, 135.0: 1.397}, ultra: {8.0: 0.381, 10.0: 0.381, 12.0: 0.305, 14.0: 0.229, 16.0: 0.305, 20.0: 0.305, 24.0: 0.305, 28.0: 0.305, 32.0: 0.381, 40.0: 0.381, 50.0: 0.61, 65.0: 0.686, 85.0: 0.914, 100.0: 0.991, 135.0: 1.524, 180.0: 2.591}, k35: {18.0: 0.305, 24.0: 0.305, 35.0: 0.305, 55.0: 0.559, 85.0: 0.838}, master: {28.0: 0.686, 35.0: 0.762, 40.0: 0.762, 50.0: 0.762, 60.0: 0.914, 75.0: 0.914, 100.0: 0.991, 135.0: 1.219, 180.0: 1.524}, orion: {21.0: 0.457, 25.0: 0.457, 28.0: 0.457, 32.0: 0.533, 40.0: 0.61, 50.0: 0.61, 65.0: 0.838, 80.0: 0.914, 100.0: 1.067}, cookeana: {25.0: 0.914, 32.0: 0.838, 40.0: 0.838, 50.0: 0.838, 65.0: 0.457, 75.0: 0.991, 100.0: 1.143, 135.0: 1.524, 180.0: 1.981, 300.0: 3.048}, pavo: {28.0: 0.406, 32.0: 0.406, 40.0: 0.457, 55.0: 0.61, 65.0: 0.356, 75.0: 0.838, 100.0: 0.94, 135.0: 0.991, 180.0: 1.041}, sig: {12.0: 0.356, 15.0: 0.356, 18.0: 0.356, 21.0: 0.356, 25.0: 0.356, 29.0: 0.356, 35.0: 0.356, 40.0: 0.356, 47.0: 0.457, 58.0: 0.457, 75.0: 0.66, 95.0: 0.838, 125.0: 1.016, 150.0: 1.524, 200.0: 1.829, 280.0: 2.515}, s7: {18.0: 0.406, 21.0: 0.356, 25.0: 0.356, 32.0: 0.356, 40.0: 0.457, 50.0: 0.508, 60.0: 0.056, 75.0: 0.483, 90.0: 0.114, 100.0: 0.762, 135.0: 0.991, 150.0: 0.173}, s8: {18.0: 0.61, 21.0: 0.61, 25.0: 0.559, 27.0: 0.61, 32.0: 0.686, 35.0: 0.686, 40.0: 0.686, 50.0: 0.686, 65.0: 0.762, 75.0: 0.838, 100.0: 0.838, 135.0: 1.219}, vespid: {12.0: 0.203, 16.0: 0.254, 21.0: 0.279, 25.0: 0.305, 35.0: 0.305, 40.0: 0.305, 50.0: 0.457, 75.0: 0.61, 100.0: 0.711, 125.0: 0.787}, sigma: {14.0: 0.279, 20.0: 0.279, 24.0: 0.254, 28.0: 0.305, 35.0: 0.305, 40.0: 0.406, 50.0: 0.406, 65.0: 0.66, 85.0: 0.864, 105.0: 1.016, 135.0: 0.889}, supreme: {15.0: 0.356, 18.0: 0.356, 21.0: 0.348, 25.0: 0.254, 29.0: 0.33, 35.0: 0.33, 40.0: 0.406, 50.0: 0.457, 65.0: 0.61, 85.0: 0.838, 100.0: 1.143, 135.0: 0.787, 150.0: 1.499, 200.0: 2.012}, primo: {10.0: 0.61, 14.5: 0.61, 17.5: 0.61, 21.0: 0.61, 27.0: 0.61, 35.0: 0.61, 40.0: 0.61, 50.0: 0.61, 65.0: 0.61, 75.0: 0.914, 85.0: 0.61, 100.0: 0.914, 125.0: 0.66, 150.0: 1.543}}, OLDSRC = {masterp: "Panavision", s5: "Panavision", s4: "Keslow Camera", summicron: "Keslow Camera", summilux: "Keslow Camera", ultra: "Keslow Camera", k35: "Keslow Camera", master: "Keslow Camera", orion: "Keslow Camera", cookeana: "Keslow Camera", pavo: "Keslow Camera", sig: "Keslow Camera", s7: "Keslow Camera", s8: "Keslow Camera", vespid: "Keslow Camera", sigma: "Keslow Camera", supreme: "Keslow Camera", primo: "Panavision"};
  for (const [id, mod] of Object.entries(OLD)) if (!LENS_DATA[id] && Object.keys(mod).length) LENS_DATA[id] = { mod, src: S[OLDSRC[id]] }; }
 { const raw = k => (LENS_BRANDS_RE.find(([r]) => r.test(k.name)) || [0, k.name.split(/[ -]/)[0]])[1];
  const n = {}; KITS.forEach(k => n[raw(k)] = (n[raw(k)] || 0) + 1); KITS.forEach(k => { const b = raw(k); LENS_BRAND[k.id] = n[b] > 1 || b === '일반' ? b : '기타'; }); }
function lensInfo(k) { if (k.id === 'free') return { facts: ['렌즈 세트 없이 초점거리를 자유롭게 고릅니다'] };
  const n = k.name, fs = [];
  fs.push(`${LENS_COVER_TXT[k.cover] || k.cover} 커버 (이미지 서클 ${k.circle}mm)`);
  fs.push(k.type === 'zoom' ? `${k.range[0]}–${k.range[1]}mm 줌` : k.f.length > 1 ? `단렌즈 ${k.f.length}개 (${k.f[0]}–${k.f[k.f.length - 1]}mm)` : `${k.f[0]}mm 단렌즈`);
  fs.push(`최대 개방 ${stopTxt(k.T.d, k)}`);
  fs.push(k.sq ? `아나모픽 ${k.sq}x 스퀴즈` : '구면');
  const mod = k.type === 'zoom' ? KIT_MODZ[k.id] : LENS_DATA[k.id] && Math.min(...Object.values(LENS_DATA[k.id].mod));
  if (mod) fs.push(`최소 초점거리 ${fmtM(mod)}${k.type === 'zoom' ? '' : ' (세트 중 가장 가까운 렌즈)'}`);
  LENS_KIND.forEach(([r, t]) => { if (r.test(n)) fs.push(t); });
  if (k.stop === 'f') fs.push('사진 렌즈 (f값 표기)');
  return { facts: fs }; }
const LENS_BRANDS = [...new Set(KITS.map(lensBrandOf))].sort((a, b) => (a === '일반' ? -1 : b === '일반' ? 1 : a === '기타' ? 1 : b === '기타' ? -1 : a.localeCompare(b)));
function kitMOD(k, f) { if (k.id === 'free') return 0; const d = LENS_DATA[k.id]; if (d && d.mod[f]) return d.mod[f]; if (KIT_MODZ[k.id]) return KIT_MODZ[k.id]; const m = KIT_MAG[k.id] ?? 0.1; return Math.max(0.15, f * (2 + m + 1 / m) / 1000); }
// what the app knows about one lens, and how sure it is
function lensSpec(k, f) { const d = LENS_DATA[k.id], cat = !!(d && d.mod[f]);
  return { f, mod: kitMOD(k, f) || 0.3, throw: d && d.throw || DEF_THROW, throwKnown: !!(d && d.throw), modKnown: cat || !!KIT_MODZ[k.id], breath: d && d.breath || 'unit', src: cat ? d.src : KIT_MODZ[k.id] ? KIT_MODZ_SRC[k.id] || '제조사 공칭 최소 초점거리' : '추정치 (같은 계열의 전형적인 최대 배율로 계산)' }; }
// snap a focal length to what the kit can actually do
function kitF(f, k = KIT()) {
  if (k.type === 'prime') return k.f.reduce((b, x) => Math.abs(Math.log(x / f)) < Math.abs(Math.log(b / f)) ? x : b, k.f[0]);
  if (k.type === 'zoom') return clamp(f, k.range[0], k.range[1]);
  return f;
}
// two ways to use the app, chosen per device: 'simple' (angles, positions and the set; no lens kits, exposure or fixture catalogue)
// and 'pro' (everything). null until chosen on the start screen. Elements marked data-pro only show in pro, data-simple only in 간편 모드.
let uiMode = null; try { uiMode = localStorage.getItem('framecontis.uimode'); } catch (e) {}
document.documentElement.classList.toggle('simple', uiMode === 'simple');
// the published figure for one focal length of a kit: { kg, mm } (either may be null), or null when the maker lists nothing for it
function lensPhys(k, f) { const d = LENS_PHYS[k && k.id]; if (!d) return null; const v = d.f.z || d.f.all || d.f[f]; return v ? { kg: v[0], mm: v[1] } : null; }
/* ---------- state ---------- */
let uid = 1;
function newShot(o = {}) {
  return Object.assign({
    id: mkId(), cam: { x: 0, y: 1.6, z: -3, pan: 0, tilt: 0, roll: 0 }, f: 35, N: 2.8, focus: 'AF', afT: 'auto', fd: 3, iso: 800, shutter: 180, nd: 0, wb: 5600, rig: 'auto',
    move: 'static', dur: 3, action: '', dialogue: '', note: '', takes: 1, audio: 'sync', lensType: 'auto',
    A: { x: 0, z: 0, face: 180 }, B: { on: false, x: 1.1, z: 0, face: 270 }, C: { on: false, x: -0.8, z: 0.4, face: 180 },
  }, o);
}
let state = { title: '새 씬', aspect: '16:9', sensor: null, squeeze: 1, breathing: true, blur: true, sel: 0, shots: [] };
// the set (room, furniture, lights) is shared by every shot of the scene: an open-air set at golden hour, nothing placed yet
function blankSet() { return { env: 'magic', room: null, sun: { on: true, month: 10, hour: 17.5, north: 0, wx: 'clear' }, lights: [], props: [] }; }
if (!state.set) state.set = blankSet();
if (!state.set.sun) state.set.sun = { on: false, month: 10, hour: 17.6, north: 0, wx: 'clear' };
state.set.lights = state.set.lights || []; state.set.props = state.set.props || [];
if (state.lit === undefined) state.lit = true;
let aspOverride = 0; // set only while the monitor's surround view renders
let view = 'edit', showThirds = 'thirds', guideFlip = 0, mode = '3d'; // showThirds: the composition guide shown in the monitor (GUIDES), or 'none'
try { const g = localStorage.getItem('framecontis.guide'); if (g) showThirds = g; guideFlip = +localStorage.getItem('framecontis.guideflip') || 0; } catch (e) {}
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(() => canon(saveProject), 250); } // canon: the stored layout, even mid-edit of an end keyframe

/* ---------- optics ---------- */
// image area used for the delivery aspect (desqueezed mm), cut from the sensor
function imageArea(sensor = SENSOR(), sq = state.squeeze || 1, asp = aspectV()) {
  let w = sensor.w, h = sensor.h;
  if (asp < 1) [w, h] = [h, w]; // vertical delivery = camera turned on its side
  const ew = w * sq, eh = h;
  return asp >= ew / eh ? { iw: ew, ih: ew / asp, w, h } : { iw: eh * asp, ih: eh, w, h };
}
function optics(s) {
  const S = SENSOR(), area = imageArea(), f = s.f, N = fNum(s.N);
  // the lens can't focus nearer than its minimum focus distance (measured from the sensor plane)
  const mod = kitMOD(KIT(), f), fdm = focusDist(s), smm = Math.max(fdm * 1000, mod * 1000, f * 1.05), tooClose = fdm < mod - 0.005;
  const v = state.breathing && (LENS_DATA[KIT().id] || {}).breath !== 'none' ? f * smm / (smm - f) : f; // thin lens: 1/f = 1/s + 1/v (Master Primes don't breathe)
  const tanH = area.iw / 2 / v, tanV = area.ih / 2 / v;
  const diag = Math.hypot(S.w, S.h), coc = diag / 1500, crop = FF_DIAG / diag;
  const Hy = f * f / (N * coc) + f;
  const near = smm * (Hy - f) / (Hy + smm - 2 * f);
  const far = smm < Hy ? smm * (Hy - f) / (Hy - smm) : Infinity;
  // distortion: rectilinear r = v·tanθ·(1 + k·ρ²), ρ = tanθ / tan(half-diagonal); fisheye is equidistant r = v·θ
  const kt = KIT(), fish = !!kt.fish, dm = fish ? 'fisheye' : 'kit';
  const k = fish ? 0 : clamp(autoK(f * crop) * (KIT_DIST[kt.id] ?? 1) - (kt.sq > 1 ? 0.01 : 0), -0.25, 0.1);
  const tD = Math.hypot(area.iw, area.ih) / 2 / v;
  const { rc, slope, gN } = lensCurve(k);
  const R = th => fish ? v * th : th >= Math.PI / 2 - 1e-4 ? 1e9 : v * tD * gN(Math.tan(th) / tD);
  const inv = r => { if (fish) return r / v; const t = r / v / tD; let p = t;
    for (let i = 0; i < 8; i++) { p -= (gN(p) - t) / slope(p); if (p < 0) p = 0; } return Math.atan(p * tD); };
  // a 180° fisheye: nothing beyond 90° off-axis reaches the sensor (outside the image circle)
  const thMax = fish ? 90 * DEG : Math.PI / 2, cov = r => Math.min(inv(r), thMax);
  const dirAt = (nx, ny) => { const X = nx * area.iw / 2, Y = ny * area.ih / 2, th = cov(Math.hypot(X, Y)), ph = Math.atan2(Y, X);
    return { x: Math.sin(th) * Math.cos(ph), y: Math.sin(th) * Math.sin(ph), z: Math.cos(th) }; };
  return { ...area, f, N, v, tanH, tanV, hf: 2 * cov(area.iw / 2), vf: 2 * cov(area.ih / 2), df: 2 * cov(Math.hypot(area.iw, area.ih) / 2),
    crop, eq: f * crop, coc, fd: smm / 1000, want: fdm, mod, tooClose, smm, near: near / 1000, far: far / 1000, hyper: Hy / 1000, dm, fish, k, R, inv, dirAt, thMax, circle: fish ? v * thMax : Infinity };
}
// the distortion curve in units of the half-diagonal: g(ρ) = ρ(1 + kρ²), straightened past where it would fold back
function lensCurve(k) { const rc = k < 0 ? Math.min(3, Math.sqrt(-1 / (3 * k)) * 0.97) : 3;
  const slope = p => p <= rc ? 1 + 3 * k * p * p : Math.max(0.05, 1 + 3 * k * rc * rc);
  const gN = p => p <= rc ? p * (1 + k * p * p) : rc * (1 + k * rc * rc) + (p - rc) * slope(rc);
  return { rc, slope, gN }; }
function autoK(eq) {
  const T = DIST_TABLE; if (eq <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (eq <= T[i][0]) { const t = Math.log(eq / T[i - 1][0]) / Math.log(T[i][0] / T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * t; }
  return T[T.length - 1][1];
}
// diameter of the blur disc on the sensor (mm) for something at depth d (m)
function blurMM(o, dm) { const d = dm * 1000; if (d <= 0) return 0; return (o.f * o.f / (o.N * (o.smm - o.f))) * Math.abs(d - o.smm) / d; }

// how blurred the background reads in the picture, from the computed depth of field (optics itself is untouched):
// the background inside the depth of field, or blurred by no more than two circles of confusion → deep;
// otherwise by its blur disc as a share of the image height (over 1.2 % shallow, over 3 % very shallow)
function dofClass(o, bgDepth) {
  if (!isFinite(o.far) ? bgDepth >= o.near : bgDepth <= o.far) return 'deep';
  const b = blurMM(o, bgDepth), r = b / o.ih; return b <= 2 * o.coc ? 'deep' : r > 0.03 ? 'very shallow' : r > 0.012 ? 'shallow' : 'moderate';
}
/* ---------- focus optics: pure functions, every length in millimetres unless the name says otherwise ----------
   Sources, kept apart from our own modelling choices:
   · Thin-lens / paraxial geometry (textbook): 1/f = 1/u + 1/v, m = −v/u, A = f/N, H = f²/(Nc) + f, Airy d = 2.44·λ·N, FOV = 2·atan(S/2f).
   · Blur-circle diameter, Herrmann et al., "Learning to Autofocus" (CVPR 2020) eq. 4: c = L·f/(1 − f/g) · |1/g − 1/Z|
     (L aperture diameter, g focus distance, Z object distance). Blur is linear in inverse distance (dioptres), and its
     absolute value is why blur alone cannot tell front-focus from back-focus (their §7.4) — dual-pixel disparity is signed.
   · Breathing, Goodsell, Blahnik & Rolland, Optics Express 30(11) 2022, eq. 1: B = (θ_finite − θ∞)/θ∞. Their "Simple" curve is a
     lens focused by moving the whole lens; ARRI/ZEISS Master Primes (two moving groups) "showed no breathing".
   · Seeing blur, Petrella, Labute, Langer & Kry, i-Perception 2017: viewers judge defocus as an angle on the screen (arcmin);
     sustained blur near 1 arcmin is noticeable (the dipper they cite sits near 1 arcmin in the fovea) and momentary blur needs
     more to be seen the shorter it lasts (their Fig. 4). Our duration curve below follows that trend; its constants are ours.
   Not modelled: real multi-group lens prescriptions, aberrations / spatially varying PSF, cat-eye vignetting, measured focus-scale cams. */
/* ---------- focus: optical sensitivity (dioptres) kept apart from the ring's mechanical sensitivity ----------
   Optical: D = 1/u (u in metres, ∞ → 0 D) and dD/du = −1/u². The same 0.1 m step changes D far more up close (0.5 m: 0.33 D,
   10 m: 0.001 D) — this is what the picture's sharpness responds to (blur is linear in |1/g − 1/Z|, Herrmann et al. eq. 4).
   Mechanical: how far the focus ring turns per distance. That is a property of each lens's focus mechanism and has to be measured
   or engraved (Lerner, Beal & Sisson, "Automatic Follow Focus", UCSD: objects at known distances, motor steps counted per lens;
   their curve needed two separate fits). So the ring is described per lens by calibration points [distance, ring angle]. */
// monotone cubic Hermite through (xs, ys) (Fritsch–Carlson): passes through every point, never overshoots between them
function pchip(xs, ys) { const n = xs.length, h = [], d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) { h[i] = xs[i + 1] - xs[i]; d[i] = (ys[i + 1] - ys[i]) / h[i]; }
  if (n === 2) { m[0] = m[1] = d[0]; }
  else { m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) { if (d[i - 1] * d[i] <= 0) { m[i] = 0; continue; } const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
    for (const e of [0, n - 1]) { const j = e ? n - 2 : 0; if (m[e] * d[j] <= 0) m[e] = 0; else if (Math.abs(m[e]) > 3 * Math.abs(d[j])) m[e] = 3 * d[j]; } }
  return x => { if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1]; let i = 0; while (i < n - 2 && x > xs[i + 1]) i++;
    const t = (x - xs[i]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1]; }; }
/* a focus curve from calibration points [distance m (Infinity allowed), ring angle deg], in the lens's own angle convention.
   Inside, the ring position t runs from 0 at the far stop (∞ if calibrated, else the farthest point) to `throw` at the close stop,
   and the curve is interpolated in dioptres, where ∞ is just 0 and focus mechanisms are smooth. */
function focusCurve(points) {
  const P = points.map(([u, a]) => [DIOPT.of(u), a]).sort((x, y) => x[0] - y[0]), far = P[0][1], near = P[P.length - 1][1], sgn = near >= far ? 1 : -1;
  const xs = P.map(p => p[0]), ys = P.map(p => (p[1] - far) * sgn);
  for (let i = 1; i < ys.length; i++) if (!(ys[i] > ys[i - 1]) || !(xs[i] > xs[i - 1])) throw new Error('calibration must be monotonic: a nearer distance needs more ring turn');
  const tOf = pchip(xs, ys), Dmin = xs[0], Dmax = xs[xs.length - 1], thr = ys[ys.length - 1];
  // ring position → dioptres: the curve is monotonic, so bisection finds the one D for any t
  const DOf = t => { t = clamp(t, 0, thr); let lo = Dmin, hi = Dmax; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (tOf(mid) < t) lo = mid; else hi = mid; } return (lo + hi) / 2; };
  return { tOf, DOf, Dmin, Dmax, throw: thr, far, sgn, points };
}
/* the model used when a lens has no calibration of its own: a helicoid moves the optics linearly with ring angle, and to focus at u
   they must move by the thin-lens extension f²/(u − f); so the angle ∝ that extension, 0° at ∞ and the full throw at close focus.
   Real cine lenses use cams that spread the marks more evenly; those curves are not published. Sampled at even dioptre steps. */
function helicoidPoints(fMm, modM, throwDeg) { const pts = [[Infinity, 0]], eMax = RING.ext(fMm, modM * 1000), n = 24;
  for (let i = 1; i <= n; i++) { const u = i === n ? modM : 1 / (i / n / modM); pts.push([u, throwDeg * RING.ext(fMm, u * 1000) / eMax]); } return pts; }
// calibrations entered by the user (measured on their own lens), kept on this device: key "kit:focal" → points
let LENS_CAL = {}; try { LENS_CAL = JSON.parse(localStorage.getItem('previo.lenscal') || '{}'); } catch (e) {}
function lensFocus(k, f) {
  const key = `${k.id}:${f}`, cal = calPoints(key), spec = lensSpec(k, f), mod = k.id === 'free' ? Math.max(0.15, f * 12.1 / 1000) : spec.mod;
  const ck = key + JSON.stringify(cal || '') + mod; if (_profCache.has(ck)) return _profCache.get(ck);
  const fbw = k.stop === 'f'; // photo lenses for mirrorless bodies focus by wire (an encoder ring) — most of them; the rest are mechanical
  let curve, cSrc; try { curve = cal && cal.length >= 2 ? focusCurve(cal) : null; } catch (e) { curve = null; }
  if (curve) cSrc = '직접 입력한 측정값'; else { curve = focusCurve(helicoidPoints(f, mod, spec.throw)); cSrc = '헬리코이드 모델 (실제 눈금 곡선 미공개)'; }
  const near = curve.Dmax > 0 ? 1 / curve.Dmax : mod;
  const prof = { name: `${k.name} ${f}mm`, f, mod: near, inf: curve.Dmin === 0, throw: curve.throw, throwKnown: !!cal || spec.throwKnown, curve, cSrc, modSrc: spec.src,
    input: fbw ? 'fbw' : 'mech', fbw: fbw ? { ...FBW_MODEL, linear: false } : null, speed: fbw, breath: spec.breath, throwSrc: cal ? '측정값' : spec.throwKnown ? '제조사 · 판매처 표기' : '공개 수치 없음 · 기본값' };
  _profCache.set(ck, prof); return prof; }
/* ---------- cinematography engine: pure maths shared by the calculators, the 3D view and the focus game ----------
   Every length carries its unit in the name (Mm = millimetres, M = metres). Physical results (lux, stops, DoF) are computed
   here and never read back from rendered pixels: the 3D view's brightness is a picture of these numbers, not a measurement.
   Lighting assumes an ideal point source (inverse square + Lambert cosine). Real fixtures differ near the source, with the
   beam pattern, size of the emitter, diffusion and reflections — measured values always win over this model. */
SENSORS.forEach(x => { if (x.res && !SENSOR_RES[x.id]) SENSOR_RES[x.id] = x.res; });
function basis(P, yawD, pitchD, rollD = 0) {
  const y = yawD * DEG, p = pitchD * DEG, cp = Math.cos(p);
  const f = { x: cp * Math.sin(y), y: Math.sin(p), z: cp * Math.cos(y) };
  let r = { x: Math.cos(y), y: 0, z: -Math.sin(y) }, u = cross(f, r);
  if (rollD) { const a = rollD * DEG, ca = Math.cos(a), sa = Math.sin(a);
    const r2 = add({ x: r.x * ca, y: r.y * ca, z: r.z * ca }, u, sa); u = add({ x: u.x * ca, y: u.y * ca, z: u.z * ca }, r, -sa); r = r2; }
  return { P, f, r, u, yaw: yawD, pitch: pitchD, fh: { x: Math.sin(y), y: 0, z: Math.cos(y) }, rh: { x: Math.cos(y), y: 0, z: -Math.sin(y) } };
}
function lookAngles(from, to) { const d = sub3(to, from); return { pan: Math.atan2(d.x, d.z) / DEG, tilt: Math.atan2(d.y, Math.hypot(d.x, d.z)) / DEG }; }
// AF follows its target (A, B, C, or "auto" = the subject nearest the frame centre); MF holds a set distance
function afKey(s) { const t = s.afT || 'auto'; if (t !== 'auto' && (t === 'A' || (s[t] && s[t].on))) return t;
  const B = shotBasis(s); let best = 'A', bd = 1e9;
  for (const k of subjKeys(s)) { const sb = s[k], d = sub3({ x: sb.x, y: headY(s, sb), z: sb.z }, B.P), z = dot(d, B.f); if (z <= 0.1) continue;
    const off = Math.hypot(dot(d, B.r), dot(d, B.u)) / z; if (off < bd) { bd = off; best = k; } }
  return best; }
function focusDist(s) {
  if (s.focus === 'M') return s.fd;
  return depthTo(s, s[afKey(s)]);
}
function depthTo(s, sub) { const B = shotBasis(s); const d = dot(sub3({ x: sub.x, y: headY(s, sub), z: sub.z }, B.P), B.f); return d > 0.05 ? d : s.fd; }
function monitorView(s, W, H) {
  const o = optics(s), B = shotBasis(s), sc = W / o.iw, curved = o.fish || Math.abs(o.k) > 1e-4;
  const proj = q => { const hx = Math.hypot(q.x, q.y); if (hx < 1e-9) return { x: W / 2, y: H / 2 };
    const m = o.R(Math.atan2(hx, q.z)) / hx * sc; return { x: W / 2 + q.x * m, y: H / 2 - q.y * m }; };
  // world-space height of the ray through a pixel; < 0 means it hits the ground
  const rayY = (px, py) => { const X = (px - W / 2) / sc, Y = -(py - H / 2) / sc, th = o.inv(Math.hypot(X, Y)), ph = Math.atan2(Y, X);
    return B.r.y * Math.sin(th) * Math.cos(ph) + B.u.y * Math.sin(th) * Math.sin(ph) + B.f.y * Math.cos(th); };
  return Object.assign(B, { tanH: o.tanH, fp: W / 2 / o.tanH, o, proj: curved ? proj : null, rayY, curved });
}

/* ---------- automatic labels ---------- */
// shot size from where the frame really cuts the person (the focus subject): the body is sampled from the soles to the crown and
// each point tested against the frame. Feet and crown both in → FS, or WS / EWS when the body is small in frame; otherwise the
// lowest visible point names the size. The thresholds live in SIZE_RULES (00-base) and nowhere else.
function bodyInFrame(s, k, o = optics(s)) {
  const sb = s[k], sk = skeleton(k, sb), J = sk.J, f = sb.face * DEG, B = shotBasis(s), R = { x: Math.cos(f), z: -Math.sin(f) }, F = { x: Math.sin(f), z: Math.cos(f) };
  const W = p => ({ x: sb.x + R.x * p[0] + F.x * p[2], y: p[1], z: sb.z + R.z * p[0] + F.z * p[2] });
  const foot = sk.dog ? [0, 0, 0] : [(J.anL[0] + J.anR[0]) / 2, 0, (J.anL[2] + J.anR[2]) / 2], top = [J.hd[0], sk.top, J.hd[2]];
  const lo = sb.pose === 'lie' && J.anL ? [(J.anL[0] + J.anR[0]) / 2, (J.anL[1] + J.anR[1]) / 2, (J.anL[2] + J.anR[2]) / 2] : foot;
  let t0 = null, t1 = null, y0 = null, y1 = null; const N = 48;
  for (let i = 0; i <= N; i++) { const t = i / N, p = W(lo.map((v, a) => v + (top[a] - v) * t)), d = sub3(p, B.P), z = dot(d, B.f); if (z < 0.05) continue;
    const nx = dot(d, B.r) / z / o.tanH, ny = dot(d, B.u) / z / o.tanV; if (Math.abs(nx) > 1 || Math.abs(ny) > 1) continue;
    if (t0 === null) { t0 = t; y0 = ny; } t1 = t; y1 = ny; }
  return t0 === null ? null : { t0, t1, span: Math.abs(y1 - y0) / 2, feetY: y0, topY: y1 };
}
function autoSize(s, o, k = afKey(s)) {
  const v = bodyInFrame(s, k, o); if (!v) return null; const R = SIZE_RULES;
  if (v.t1 - v.t0 < R.ecuSpan) return 'ECU';
  if (v.t0 <= R.feet && v.t1 >= R.crown) { if (s.cam.tilt <= -60) return 2 * depthTo(s, s[k]) * o.tanH < R.birdWS ? 'WS' : 'EWS';
    return v.span < R.ews ? 'EWS' : v.span < R.ws ? 'WS' : 'FS'; }
  return (R.cut.find(([, c]) => v.t0 <= c) || ['ECU'])[0];
}
// high / low are judged against the eye height of the person in focus (a tall actor's eye level is higher)
function autoAngle(s, k = afKey(s)) {
  const sb = s[k], t = s.cam.tilt, eye = headY(s, sb), h = s.cam.y - (eye - 1.6);
  // up close the height difference is small but the angle to the eyes is steep: 25 cm under the eyes from 40 cm away is a low angle
  const el = Math.atan2(s.cam.y - eye, Math.max(0.01, Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z))) / DEG;
  let a = t <= -60 ? { k: 'BIRD', ko: '버즈아이' } : (t >= 35 && (h < 0.8 || el <= -40)) ? { k: 'WORM', ko: '웜즈아이' } :
    ((h > 2.0 || el >= 15) && t < -4) ? { k: 'HIGH', ko: '하이 (부감)' } : ((h < 1.25 || el <= -15) && t > 3) ? { k: 'LOW', ko: '로우 (앙각)' } : { k: 'EYE', ko: '아이 레벨' };
  return { ...a, dutch: Math.abs(s.cam.roll) >= 4 };
}

/* ---------- shot size / angle by a press: the camera is placed for the person in focus so that the automatic reading gives exactly the
   size and angle pressed. The camera stays on its side of the person; the distance is found by scanning, and the middle of the range
   that reads right is used (the most robust spot). The lens never changes. ---------- */
function shotPlace(want = {}) { const s = cur(), k = afKey(s), sb = s[k], o = optics(s), eye = headY(s, sb), commit = () => { if (want.commit !== false) changed(true); };
  if (want.dutch !== undefined) { s.cam.roll = want.dutch ? 10 : 0; commit(); return true; }
  const size = want.size || autoSize(s, o, k) || 'MS', ang = want.angle || autoAngle(s, k).k, roll = s.cam.roll;
  let dx = s.cam.x - sb.x, dz = s.cam.z - sb.z, L = Math.hypot(dx, dz); if (L < 0.05) { const f = sb.face * DEG; dx = Math.sin(f); dz = Math.cos(f); L = 1; } dx /= L; dz /= L;
  const T = { x: sb.x, y: Math.max(0.1, eye * SIZE_AIM[size]), z: sb.z }, keep = { ...s.cam }, aim0 = SIZE_AIM[size];
  const place = (d, a, phiDeg) => { const phi = phiDeg * DEG, y = a === 'EYE' ? Math.max(0.12, eye - 0.05) : Math.max(0.12, T.y + d * Math.sin(phi)), h = a === 'EYE' ? d : Math.max(0.05, d * Math.cos(phi));
    s.cam.x = +(T.x + dx * h).toFixed(3); s.cam.z = +(T.z + dz * h).toFixed(3); s.cam.y = +y.toFixed(3); const la = lookAngles(s.cam, T); s.cam.pan = +la.pan.toFixed(2); s.cam.tilt = +la.tilt.toFixed(2); s.cam.roll = roll; };
  const ds = []; for (let d = 0.25; d < 150; d *= 1.035) ds.push(d);
  // a size only counts with the head whole in the picture and the eyes in its upper half (ECU: the eyes in the picture), and inside the room
  const room = roomInfo(), E = { x: sb.x, y: eye, z: sb.z };
  const framed = () => { if (room && (s.cam.x < room.x0 + 0.2 || s.cam.x > room.x1 - 0.2 || s.cam.z < room.z0 + 0.2 || s.cam.z > room.z1 - 0.2)) return false;
    if (subjKeys(s).some(j => j !== k && Math.hypot(s.cam.x - s[j].x, s.cam.z - s[j].z) < 0.42 && s.cam.y < headY(s, s[j]) + 0.25)) return false; // never inside another person
    const B = shotBasis(s), q = sub3(E, B.P), z = dot(q, B.f); if (z <= 0.05) return false; const ey = 0.5 - dot(q, B.u) / z / o.tanV / 2, ex = 0.5 + dot(q, B.r) / z / o.tanH / 2;
    if (ex < 0.05 || ex > 0.95) return false; if (size === 'ECU') return ey > 0.1 && ey < 0.9; const v = bodyInFrame(s, k, o); return !!v && v.t1 >= SIZE_RULES.crown && ey > 0.06 && ey < 0.52; };
  // the run of distances that read right: a quarter of the way in from the near end keeps wide shots close to the set
  const pick = (a, phiDeg, test) => { let best = null, run = []; const flush = () => { if (run.length && (!best || run.length > best.length)) best = run.slice(); run = []; };
    ds.forEach(d => { place(d, a, phiDeg); if (test() && framed()) run.push(d); else flush(); }); flush(); return best && best[Math.floor((best.length - 1) * 0.25)]; };
  // the pressed angle at its usual steepness, then steeper / flatter; if no distance reads both, the size wins at eye level
  // looking down shows more below the aim point (and up, more above): the aim height is tried a little higher and lower too
  for (const ph of ANG_PHI[ang]) for (const da of [0, 0.08, -0.08, 0.16, -0.16]) { T.y = Math.max(0.1, eye * Math.min(1.02, aim0 + da)); const d = pick(ang, ph, () => autoSize(s, o, k) === size && autoAngle(s, k).k === ang); if (d != null) { place(d, ang, ph); if (autoSize(s, o, k) === size && autoAngle(s, k).k === ang) { commit(); return true; } } }
  T.y = Math.max(0.1, eye * aim0); const d = pick('EYE', 0, () => autoSize(s, o, k) === size);
  if (d == null) { Object.assign(s.cam, keep); toast(room ? '방 안에서는 이 렌즈로 그 크기를 만들 수 없어요 · 렌즈를 바꿔 보세요' : sb.pose === 'lie' ? '누운 자세로는 그 크기를 만들 수 없어요' : '이 렌즈로는 그 크기를 만들 수 없어요'); return false; }
  place(d, 'EYE', 0); if (want.angle || ang !== 'EYE') toast(`${SIZES[size].ko}에서는 ${SHOT_ANGLES.find(x => x[0] === ang)[1]} 앵글을 만들 수 없어 크기만 맞췄어요`);
  commit(); return false; }
var spMore = false; // 프로: the rare angles (버즈아이 · 웜즈아이 · 더치) wait behind ⋯
function shotPickHtml(pro) { const sizes = SIZE_ORDER; // every size in both modes (user: 간편 모드에도 익스트림 와이드)
  const photo = `<button type="button" data-sphoto><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>사진으로 구도</button><button type="button" data-sref aria-pressed="false" hidden>사진 겹치기</button>`;
  if (pro) { // 프로: short names in two rows; the full name is the tooltip and the spoken name
    const rare = ['BIRD', 'WORM'], ang = ([k, n]) => k === 'EYE' ? `<button type="button" data-sangle="${k}" aria-pressed="false" title="${n}" aria-label="${n}">아이</button>` : `<button type="button" data-sangle="${k}" aria-pressed="false">${n}</button>`;
    return `<div class="shotpick compact" role="group" aria-label="샷 크기와 앵글"><div class="sprow spsize" data-radio="[data-ssize]" aria-label="샷 크기">${sizes.map(k => `<button type="button" data-ssize="${k}" aria-pressed="false" title="${SIZES[k].ko}" aria-label="${k} ${SIZES[k].ko}"><b>${k}</b></button>`).join('')}</div>
    <div class="sprow" role="group" aria-label="앵글">${SHOT_ANGLES.filter(([k]) => !rare.includes(k)).map(ang).join('')}<button type="button" class="spmore" data-smore aria-expanded="false" title="다른 앵글" aria-label="다른 앵글: 버즈아이 · 웜즈아이 · 더치">⋯</button>${photo}</div>
    <div class="sprow sprare" role="group" aria-label="다른 앵글" hidden>${SHOT_ANGLES.filter(([k]) => rare.includes(k)).map(ang).join('')}<button type="button" data-sdutch aria-pressed="false">더치</button></div></div>`; }
  return `<div class="shotpick" role="group" aria-label="샷 크기와 앵글"><div class="sprow" data-radio="[data-ssize]" aria-label="샷 크기">${sizes.map(k => `<button type="button" data-ssize="${k}" aria-pressed="false" title="${SIZES[k].ko}"><b>${k}</b>${SIZES[k].ko}</button>`).join('')}</div>
    <div class="sprow" data-radio="[data-sangle]" aria-label="앵글">${SHOT_ANGLES.map(([k, n]) => `<button type="button" data-sangle="${k}" aria-pressed="false">${n}</button>`).join('')}<button type="button" data-sdutch aria-pressed="false">더치</button></div>
    <div class="sprow">${photo}</div></div>`; }
function syncShotPick() { const s = cur(); if (!s) return; let sz = null, an = null; try { sz = autoSize(s, optics(s)); an = autoAngle(s); } catch (e) {}
  syncQuick(s, sz, an);
  document.querySelectorAll('[data-ssize]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ssize === sz));
  document.querySelectorAll('[data-sangle]').forEach(b => b.setAttribute('aria-pressed', !!an && b.dataset.sangle === an.k));
  document.querySelectorAll('[data-sdutch]').forEach(b => b.setAttribute('aria-pressed', !!an && an.dutch));
  document.querySelectorAll('.shotpick .sprare').forEach(r => { const act = !!r.querySelector('[aria-pressed="true"]'), m = r.closest('.shotpick').querySelector('[data-smore]'); r.hidden = !(spMore || act); // the shot's own angle always shows
    if (m) { m.setAttribute('aria-expanded', String(!r.hidden)); m.classList.toggle('on', act); } }); }

/* the shot in one row under the camera picture: who (aims and focuses), how big, which lens, what angle. The right panel holds the
   same choices with more; this row is for making shot after shot without crossing the screen. Computers only. */
const QB_F = [24, 35, 50, 85], QB_ANG = ['EYE', 'HIGH', 'LOW'], QB_SIZE = ['WS', 'FS', 'MLS', 'MS', 'MCU', 'CU']; // the usual few; the panel has every lens and angle
function quickLenses() { const out = []; for (const f of QB_F) { const g = roundF(kitF(f)); if (!out.some(x => Math.abs(Math.log(x / g)) < 0.08)) out.push(g); } return out; }
// the camera pane's title bar names the rig the shot is on; pressing it opens 장비 beside it (no trip to the far rail)
function syncRigTag() { const b = document.querySelector('.vpopt [data-vrig]'); if (!b) return; let n = ''; try { const s = cur(), ev = shotRig(s); n = ev.r.name + (!s.rig || s.rig === 'auto' ? ' · 자동' : ''); } catch (e) {} const t = '장비 · ' + n; if (b.textContent !== t) b.textContent = t; b.setAttribute('aria-pressed', pane === 'rig'); }
function syncQuick(s, sz, an) { syncRigTag(); const el = $('#quickBar'); if (!el) return; const show = !small() && !$('#vf').hidden && view === 'edit' && !(isPro() && pane === 'cam') /* 프로: the camera panel has the full picker, one at a time */; if (el.hidden === show) { el.hidden = !show; vsz = null; requestAnimationFrame(() => renderAll()); } if (!show) return;
  const who = subjKeys(s), lens = quickLenses(), sig = who.join() + '|' + lens.join();
  if (el.dataset.sig !== sig) { el.dataset.sig = sig; vsz = null; const g = (n, h) => `<span class="qg" data-radio="button" aria-label="${n}">${h}</span>`;
    el.innerHTML = g('인물', who.map(k => `<button type="button" data-qaim="${k}" aria-pressed="false" title="${esc(castOf(k).name || k)} 바라보고 초점 맞추기">${k}</button>`).join(''))
      + g('샷 크기', QB_SIZE.map(k => `<button type="button" data-qsize="${k}" aria-pressed="false" title="${SIZES[k].ko}">${k}</button>`).join(''))
      + g('렌즈', lens.map(f => `<button type="button" data-qf="${f}" aria-pressed="false" title="${fmt(f, f < 10 ? 1 : 0)}mm">${fmt(f, f < 10 ? 1 : 0)}</button>`).join(''))
      + g('앵글', SHOT_ANGLES.filter(([k]) => QB_ANG.includes(k)).map(([k, n]) => `<button type="button" data-qangle="${k}" aria-pressed="false" title="${n}">${n.replace('아이 레벨', '아이')}</button>`).join('')); }
  const ak = afKey(s); el.querySelectorAll('button').forEach(b => { const d = b.dataset;
    b.setAttribute('aria-pressed', d.qaim ? d.qaim === ak : d.qsize ? d.qsize === sz : d.qf ? Math.abs(+d.qf - s.f) < 0.05 : !!an && d.qangle === an.k); }); }
function labOf(r, g, b) { const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }, R = lin(r), G = lin(g), Bb = lin(b);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * Bb) / 0.95047, Y = 0.2126 * R + 0.7152 * G + 0.0722 * Bb, Z = (0.0193 * R + 0.1192 * G + 0.9505 * Bb) / 1.08883, f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))]; }
const LAB_NAMES = COLOR_NAMES.map(([h, en, ko]) => { const n = parseInt(h.slice(1), 16); return { lab: labOf(n >> 16, n >> 8 & 255, n & 255), en, ko }; });
function colorName(albedo, lang = 'en') { const L = labOf(...albedo.map(v => srgb8(v * 1.25)));
  let best = LAB_NAMES[0], bd = 1e9; for (const c of LAB_NAMES) { const d = (L[0] - c.lab[0]) ** 2 + (L[1] - c.lab[1]) ** 2 + (L[2] - c.lab[2]) ** 2; if (d < bd) { bd = d; best = c; } } return best[lang]; }
// skin tone in words by lightness, so it never contradicts the swatch

/* ---------- 180° rule: the line through two people, and which side of it each shot's camera stands on ---------- */
// +1 / −1 for the two sides of the line A→B (on the floor), 0 within `dead` metres of it (on the line: neither side)
function lineSide(A, B, P, dead = 0.25) { const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz); if (L < 0.05) return 0;
  const c = (dx * (P.z - A.z) - dz * (P.x - A.x)) / L; return Math.abs(c) < dead ? 0 : Math.sign(c); }
// the reference (master) shot sets the allowed side; every shot is judged with the people where they stand in that shot
function axisCheck(s) {
  const ax = axisOf(), ms = state.shots.find(x => x.id === ax.master) || state.shots[0], on = (sh, k) => k === 'A' || (sh[k] && sh[k].on);
  if (!ms || !on(s, ax.a) || !on(s, ax.b) || !on(ms, ax.a) || !on(ms, ax.b)) return { state: 'none' };
  const st = sh => (typeof kf !== 'undefined' && kf === 'end' && sh.id === kfId && sh.end) ? { a: sh.end.actors[ax.a] || sh[ax.a], b: sh.end.actors[ax.b] || sh[ax.b], cam: sh.end.cam } : { a: sh[ax.a], b: sh[ax.b], cam: sh.cam };
  const M = st(ms), S = st(s), want = lineSide(M.a, M.b, M.cam), side = lineSide(S.a, S.b, S.cam);
  if (!want) return { state: 'none', want, side }; if (!side) return { state: 'online', want, side };
  return { state: side === want ? 'ok' : s.cross ? 'intent' : 'cross', want, side, master: ms === s };
}

function setupGroups(shots = state.shots) {
  const groups = [], of = {};
  shots.forEach(s => { let g = groups.find(g => Math.abs(wrap180(s.cam.pan - g.pan)) <= SETUP_DEG); if (!g) { g = { pan: s.cam.pan, ids: [], n: groups.length }; groups.push(g); } g.ids.push(s.id); of[s.id] = g.n; });
  return { groups, of };
}
// where a phone's back camera points, from its orientation angles (alpha, beta, gamma in degrees): heading (clockwise from the start) and pitch
function phoneLook(e) { const a = (e.alpha || 0) * DEG, b = (e.beta || 0) * DEG, g = (e.gamma || 0) * DEG;
  const fx = -Math.sin(g) * Math.cos(a) - Math.cos(g) * Math.sin(b) * Math.sin(a), fy = -Math.sin(g) * Math.sin(a) + Math.cos(g) * Math.sin(b) * Math.cos(a), fz = -Math.cos(g) * Math.cos(b);
  return { yaw: Math.atan2(fx, fy) / DEG, pitch: Math.asin(clamp(fz, -1, 1)) / DEG }; }
/* ---------- colors ---------- */
let C = {};
function readColors() {
  const cs = getComputedStyle(document.getElementById('stage') || document.documentElement); // canvas colours come from the stage (the dark wells)
  ['ink', 'muted', 'accent', 'pencil', 'figA', 'figB', 'col', 'cam', 'sky', 'ground', 'grid', 'shadow', 'vf', 'sheet', 'paper', 'wall', 'prop', 'warn'].forEach(k => C[k] = cs.getPropertyValue('--' + k).trim());
}

function poseLimbs(J, P) {
  const v = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), dir = d => [Math.sin(d * DEG), -Math.cos(d * DEG)]; // (z, y) of a limb d° forward of straight down
  const pv = J.pv, lean = (P.lean || 0) * DEG, up = ['n0', 'n1', 'hd', 'shL', 'shR', 'ch', 'elL', 'elR', 'haL', 'haR'];
  const arm = {}; for (const sd of ['L', 'R']) arm[sd] = [v(J['sh' + sd], J['el' + sd]), v(J['el' + sd], J['ha' + sd])];
  for (const n of up) { const y = J[n][1] - pv[1], z = J[n][2] - pv[2]; J[n] = [J[n][0], pv[1] + y * Math.cos(lean) - z * Math.sin(lean), pv[2] + y * Math.sin(lean) + z * Math.cos(lean)]; }
  for (const sd of ['L', 'R']) { const hi = J['hi' + sd], th = v(hi, J['kn' + sd]), sh = v(J['kn' + sd], J['an' + sd]), toe = J['to' + sd].map((x, i) => x - J['an' + sd][i]), [a, b] = P.legs[sd];
    const d1 = dir(a), d2 = dir(a - b); J['kn' + sd] = [hi[0], hi[1] + d1[1] * th, hi[2] + d1[0] * th]; const kn = J['kn' + sd];
    J['an' + sd] = [hi[0], kn[1] + d2[1] * sh, kn[2] + d2[0] * sh]; J['to' + sd] = J['an' + sd].map((x, i) => x + toe[i]);
    const s0 = J['sh' + sd], [ua, eb, out] = P.arms[sd], sx = sd === 'L' ? -1 : 1, e1 = dir(ua + lean / DEG), e2 = dir(ua + eb + lean / DEG), [l1, l2] = arm[sd], o = Math.sin(out * DEG);
    J['el' + sd] = [s0[0] + sx * o * l1, s0[1] + e1[1] * l1 * Math.cos(out * DEG), s0[2] + e1[0] * l1]; const el = J['el' + sd];
    J['ha' + sd] = [el[0] + sx * o * l2 * 0.5, el[1] + e2[1] * l2, el[2] + e2[0] * l2]; }
  // stand on the ground: the lowest ankle sits at ankle height
  const dy = Math.min(J.anL[1], J.anR[1]) - 0.09; for (const n in J) J[n] = [J[n][0], J[n][1] - dy, J[n][2]];
}
function rigLimbs(J, rig, pose) {
  const v = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), lean = (POSES[pose] && POSES[pose].lean) || 0;
  // legs first (the figure is stood back on its lower foot), then arms, then the upper body carries the arms with it
  let legs = false;
  for (const sd of ['L', 'R']) { const l = rig['l' + sd]; if (!l) continue; legs = true;
    const hi = J['hi' + sd], th = v(hi, J['kn' + sd]), sh = v(J['kn' + sd], J['an' + sd]), toe = J['to' + sd].map((x, i) => x - J['an' + sd][i]), sx = sd === 'L' ? -1 : 1;
    const d1 = limbDir(l[0], l[2], sx), d2 = limbDir(l[0] - l[1], l[2], sx);
    J['kn' + sd] = hi.map((x, i) => x + d1[i] * th); J['an' + sd] = J['kn' + sd].map((x, i) => x + d2[i] * sh); J['to' + sd] = J['an' + sd].map((x, i) => x + toe[i]); }
  if (legs && pose !== 'sit' && pose !== 'lie') { const dy = Math.min(J.anL[1], J.anR[1]) - 0.09; for (const n in J) J[n] = [J[n][0], J[n][1] - dy, J[n][2]]; }
  for (const sd of ['L', 'R']) { const a = rig['a' + sd]; if (!a) continue;
    const s0 = J['sh' + sd], l1 = v(s0, J['el' + sd]), l2 = v(J['el' + sd], J['ha' + sd]), sx = sd === 'L' ? -1 : 1, co = Math.cos(a[2] * DEG), so = Math.sin(a[2] * DEG);
    const d = t => { const r = (t + lean) * DEG; return [sx * Math.cos(r) * so, -Math.cos(r) * co, Math.sin(r)]; }, e1 = d(a[0]), e2 = d(a[0] + a[1]);
    J['el' + sd] = s0.map((x, i) => x + e1[i] * l1); J['ha' + sd] = J['el' + sd].map((x, i) => x + e2[i] * l2); }
  rigTorso(J, rig);
}
// the upper body about the pelvis: turn, then bend forward, then lean sideways (positive: towards the figure's own left)
function rigTorso(J, rig, inv = false) { const pv = J.pv, ops = [];
  if (rig.tw) ops.push(['y', rig.tw]); if (rig.lb) ops.push(['x', rig.lb]); if (rig.sb) ops.push(['z', rig.sb]); if (inv) ops.reverse();
  for (const [ax, deg] of ops) { const a = (inv ? -deg : deg) * DEG, c = Math.cos(a), s = Math.sin(a);
    for (const n of RIG_UP) J[n] = rotAbout(J[n], pv, ax, c, s); } }
// the angles that put a hand or an ankle at a point (table coordinates): a two-segment chain in the plane turned `out` from the body
function rigReach(J, pose, rig, limb, sd, T) { const arm = limb === 'a', root = (arm ? 'sh' : 'hi') + sd, mid = (arm ? 'el' : 'kn') + sd, end = (arm ? 'ha' : 'an') + sd, sx = sd === 'L' ? -1 : 1;
  // undo the upper-body turn for an arm, so the chain is solved where its angles live
  let t = T.slice(); if (arm) { const q = {}; for (const n in J) q[n] = J[n].slice(); q.x = t; RIG_UP.push('x'); try { rigTorso(q, rig, true); } finally { RIG_UP.pop(); } J = q; t = q.x; }
  const S = J[root], l1 = Math.hypot(...J[mid].map((x, i) => x - S[i])), l2 = Math.hypot(...J[end].map((x, i) => x - J[mid][i]));
  const x = (t[0] - S[0]) * sx, y = t[1] - S[1], z = t[2] - S[2];
  let out = Math.atan2(x, -y) / DEG, a = Math.hypot(x, y); if (out > 90) { out -= 180; a = -a; } else if (out < -90) { out += 180; a = -a; }
  const D = clamp(Math.hypot(a, z), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.999), bend = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - D * D) / (2 * l1 * l2), -1, 1));
  const phi = Math.atan2(z, a), k = Math.atan2(l2 * Math.sin(bend), l1 + l2 * Math.cos(bend)), lean = arm && POSES[pose] && POSES[pose].lean || 0;
  // an arm bends its elbow forward; a knee bends backward
  return arm ? [Math.round((phi - k) / DEG - lean), Math.round(bend / DEG), Math.round(out)] : [Math.round((phi + k) / DEG), Math.round(bend / DEG), Math.round(out)]; }
// a new pose starts from its own arms: the arm adjustments go, the head and upper-body turn stay
function setPose(o, p) { o.pose = p; if (o.rig) { const { aL, aR, lL, lR, ...r } = o.rig; if (Object.keys(r).length) o.rig = r; else delete o.rig; } }
// where a member steps in: B faces A at 1.1m; the rest fan out beside A, 0.7m further round each time
function castSlot(s, k) { const a = s.A, th = a.face * DEG;
  if (k === 'B') return { on: false, x: +(a.x + Math.sin(th) * 1.1).toFixed(2), z: +(a.z + Math.cos(th) * 1.1).toFixed(2), face: (a.face + 180) % 360 };
  const n = CAST_KEYS.indexOf(k) - 1, side = n % 2 ? -1 : 1, r = th + side * Math.PI / 2, d = 0.7 * Math.ceil(n / 2);
  return { on: false, x: +(a.x + Math.sin(r) * d).toFixed(2), z: +(a.z + Math.cos(r) * d).toFixed(2), face: a.face }; }
function skeleton(k, sb) {
  const c = castOf(k), rig = c.who !== 'dog' && rigOf(sb), key = JSON.stringify([c.who, c.age, c.size, c.height, sb.pose || 'stand', rig || 0]); let sk = skelCache.get(key); if (sk) return sk;
  if (skelCache.size > 600) skelCache.clear();
  const sit = sb.pose === 'sit';
  if (c.who === 'dog') { const sc = DOG_SC[c.size || 'm'], J0 = sit ? { ...DOG_J, ...DOG_SIT } : DOG_J, J = {};
    for (const n in J0) J[n] = J0[n].map(v => v * sc);
    sk = { dog: true, sc, J, segs: DOG_SEGS.map(([a, b, w]) => [a, b, w * sc]), headR: 0.1 * sc, top: J.hd[1] + 0.13 * sc, eye: J.hd[1] + 0.02 * sc, half: [0.15 * sc, 0.42 * sc] }; }
  else { const f = c.who === 'f', age = c.age || 'adult', H = castHeight(k) / 100, ky = H / 1.75, child = age === 'child';
    const wsh = (f ? 0.87 : 1) * (child ? 0.78 : age === 'teen' ? 0.93 : 1), whp = (f ? 1.06 : 1) * (child ? 0.8 : age === 'teen' ? 0.94 : 1);
    const headR = HEAD_R * (child ? 0.9 : age === 'teen' ? 0.97 : 1) * (f ? 0.96 : 1), J = {};
    for (const n in J0H) { const [x, y, z] = J0H[n], wx = /^(sh|el|ha)/.test(n) ? wsh : /^(hi|kn|an|to)/.test(n) ? whp : 1; J[n] = [x * wx, y * ky, z * ky]; }
    J.hd = [0, J.n1[1] + headR * 0.95, J.n1[2] + 0.005];
    if (age === 'senior') { J.hd[2] += 0.05; J.hd[1] -= 0.02; J.n1[2] += 0.03; J.n0[2] += 0.015; J.shL[2] += 0.02; J.shR[2] += 0.02; }
    if (sit) { const seat = Math.min(0.46, 0.27 * H + 0.03), dy = J.hiL[1] - seat, thigh = J.hiL[1] - J.knL[1], shin = J.knL[1] - J.anL[1];
      for (const n of ['n0', 'n1', 'hd', 'shL', 'shR', 'ch', 'pv', 'elL', 'elR', 'haL', 'haR', 'hiL', 'hiR']) J[n] = [J[n][0], J[n][1] - dy, J[n][2] - 0.04];
      for (const sd of ['L', 'R']) { const h = J['hi' + sd]; J['kn' + sd] = [h[0], h[1] + 0.03, h[2] + thigh]; J['an' + sd] = [h[0], h[1] + 0.03 - shin, h[2] + thigh + 0.03];
        J['to' + sd] = [h[0], J['an' + sd][1] - 0.05, J['an' + sd][2] + 0.17 * ky]; J['ha' + sd] = [h[0] * 1.5, h[1] + 0.1, h[2] + thigh * 0.62];
        J['el' + sd] = [J['sh' + sd][0] * 1.08, (J['sh' + sd][1] + J['ha' + sd][1]) / 2 - 0.02, J['ha' + sd][2] * 0.3]; } }
    if (POSES[sb.pose] && POSES[sb.pose].legs) poseLimbs(J, POSES[sb.pose]);
    if (rig) rigLimbs(J, rig, sb.pose || 'stand');
    if (sb.pose === 'lie') for (const n in J) J[n] = [J[n][0], J[n][2] + 0.12, LIE_Z - J[n][1]];
    const half = sb.pose === 'lie' ? [0.24 * wsh, 0.95 * ky] : [0.21 * wsh, 0.14 * ky + (sit ? 0.2 : sb.pose === 'run' || sb.pose === 'walk' || sb.pose === 'squat' ? 0.15 : 0)];
    sk = { dog: false, f, age, child, J, wsh, whp, segs: SEGS.map(([a, b, w]) => [a, b, w * (child ? 0.82 : 1) * (f ? 0.93 : 1)]), headR, top: Math.max(...Object.values(J).map(v => v[1])) + headR * 1.15, eye: J.hd[1] + 0.02, half }; }
  skelCache.set(key, sk); return sk;
}

// characters are drawn like game characters: toon shading in three bands and a dark outline around every part
function toonGrad() { if (!gl.toonGrad) { const t = new THREE.DataTexture(new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]), 3, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; t.userData.shared = true; gl.toonGrad = t; } return gl.toonGrad; }
function toonOutline(g) {
  const om = gl.outlineMat || (gl.outlineMat = Object.assign(new THREE.MeshBasicMaterial({ color: 0x0a0c10, side: THREE.BackSide }), { userData: { shared: true } }));
  const walk = grp => [...grp.children].forEach(o => { if (o.isGroup) return walk(o); if (!o.isMesh || o.userData.noOutline) return;
    const cyl = o.geometry.type === 'CylinderGeometry', sc = o.scale, size = Math.min(sc.x, sc.z, cyl ? 1 : sc.y); if (size < 0.012) return;
    const e = new THREE.Mesh(o.geometry, om); e.position.copy(o.position); e.quaternion.copy(o.quaternion);
    const f = 1 + 0.008 / size; e.scale.set(sc.x * f, cyl ? sc.y : sc.y * f, sc.z * f); grp.add(e); });
  walk(g); return g;
}
// a 3D character: tapered capsule limbs, shaped torso, a large head with big eyes, cheeks and a smile; hair with bangs by gender and age; jacket collar, belt, soled shoes; dogs with snout, ears, tail and collar
// one smooth torso from hips to the base of the neck: elliptical rings through hip, waist, chest and shoulder sections
function torsoGeo(f, child) { const key = (f ? 'f' : 'm') + (child ? 'c' : ''); gl.torso = gl.torso || {}; if (gl.torso[key]) return gl.torso[key];
  const S = child ? [[0, 0.15, 0.1, 0], [0.35, 0.14, 0.1, 0], [0.7, 0.15, 0.1, 0], [0.9, 0.15, 0.085, 0], [1, 0.07, 0.055, 0]]
    : f ? [[0, 0.158, 0.102, 0], [0.32, 0.116, 0.084, 0], [0.66, 0.148, 0.1, 0.02], [0.9, 0.15, 0.08, 0], [1, 0.07, 0.052, 0]]
    : [[0, 0.15, 0.1, 0], [0.32, 0.136, 0.094, 0], [0.7, 0.176, 0.112, 0.006], [0.9, 0.178, 0.088, 0], [1, 0.075, 0.056, 0]];
  const R = 20, N = 28, pos = [], idx = [];
  const sec = t => { let i = 0; while (i < S.length - 2 && t > S[i + 1][0]) i++; const a = S[i], b = S[i + 1], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1), w = u * u * (3 - 2 * u); return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * w); };
  for (let r = 0; r <= R; r++) { const t = r / R, q = sec(t); for (let n = 0; n <= N; n++) { const a = Math.PI + n / N * Math.PI * 2; pos.push(Math.sin(a) * q[0], t - 0.5, Math.cos(a) * q[1] + q[2]); } }
  for (let r = 0; r < R; r++) for (let n = 0; n < N; n++) { const a = r * (N + 1) + n, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.userData.shared = true; return gl.torso[key] = g; }
// a rounded block: superellipse rings [height 0–1, half width, half depth, forward offset] closed at both ends, height −0.5 to 0.5
function blockGeo(name, rings) { gl.blocks = gl.blocks || {}; if (gl.blocks[name]) return gl.blocks[name];
  const N = 36, p = 2.8, pos = [], idx = [], e = 2 / p, sg = v => Math.sign(v) * Math.pow(Math.abs(v), e);
  // Catmull-Rom between the given rings, so the sides curve evenly with no terraces
  const K = i => rings[Math.max(0, Math.min(rings.length - 1, i))], cr = (p0, p1, p2, p3, u) => 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
  const fine = []; for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 6; j++) { const u = j / 6; fine.push([0, 1, 2, 3].map(q => q ? Math.max(0, cr(K(i - 1)[q], K(i)[q], K(i + 1)[q], K(i + 2)[q], u)) : K(i)[0] + (K(i + 1)[0] - K(i)[0]) * u)); }
  fine.push(rings[rings.length - 1]); const last = fine[fine.length - 1];
  const all = [[fine[0][0], 0, 0, fine[0][3]], ...fine, [last[0], 0, 0, last[3]]];
  for (const [y, w, d, z] of all) for (let n = 0; n <= N; n++) { const a = n / N * Math.PI * 2; pos.push(sg(Math.sin(a)) * w, y - 0.5, sg(Math.cos(a)) * d + z); }
  for (let r = 0; r < all.length - 1; r++) for (let n = 0; n < N; n++) { const a = r * (N + 1) + n, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.userData.shared = true; return gl.blocks[name] = g; }
function headEggGeo() { if (gl.egg) return gl.egg; const pts = [];
  for (let i = 0; i <= 32; i++) { const t = -Math.cos(i / 32 * Math.PI); pts.push(new THREE.Vector2(Math.max(1e-4, eggR(t)), t)); }
  const g = new THREE.LatheGeometry(pts, 40); g.userData.shared = true; return gl.egg = g; }
function faceShape(expr) { const E = FACE_EYE, arc = (w, y0, bend, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n * 2 - 1; return [y0 - bend * (1 - u * u), u * w]; });
  const both = l => [l, l.map(([a, b]) => [a, -b])];
  switch (EXPRS[expr] ? expr : 'smile') {
    case 'calm': return { eye: 0.012, lines: [arc(0.26, -0.36, 0)] };
    case 'sad': return { eye: 0.012, lines: [arc(0.3, -0.46, -0.1), ...both([[E + 0.2, 0.5], [E + 0.27, 0.18]])] };
    case 'wow': return { eye: 0.016, lines: [Array.from({ length: 17 }, (_, i) => { const a = i / 16 * Math.PI * 2; return [-0.4 + Math.sin(a) * 0.1, Math.cos(a) * 0.085]; })] };
    case 'angry': return { eye: 0.012, lines: [arc(0.26, -0.42, -0.05), ...both([[E + 0.24, 0.52], [E + 0.15, 0.16]])] };
    default: return { eye: 0.012, lines: [arc(0.44, -0.2, 0.2, 16)] };
  } }
// the face as meshes on an egg of radii rx, ry, rz: small flattened eyes and thin tubes, lifted off the surface
function faceGeo(expr, rx, ry, rz) { const key = [expr || 'smile', rx, ry, rz].map(v => typeof v === 'number' ? v.toFixed(4) : v).join('/'); gl.faces = gl.faces || {}; if (gl.faces[key]) return gl.faces[key];
  const sh = faceShape(expr), on = ([la, lo], lift = 0.0022) => { const t = Math.sin(la), r = eggR(t), p = v3(rx * r * Math.sin(lo), ry * t, rz * r * Math.cos(lo));
    const n = v3(p.x / (rx * rx), p.y / (ry * ry), p.z / (rz * rz)).normalize(); return { p: p.addScaledVector(n, lift), n }; };
  const out = [], sc = rx / 0.08;
  for (const sd of [-1, 1]) { const { p, n } = on([FACE_EYE, sd * 0.36]), e = new THREE.SphereGeometry(1, 16, 12); e.scale(sh.eye * sc * 0.78, sh.eye * sc, 0.0035 * sc);
    e.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), n)); e.translate(p.x, p.y, p.z); e.userData.shared = true; out.push(e); }
  for (const l of sh.lines) { const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l.map(q => on(q).p)), 32, 0.0032 * sc, 6, false); tg.userData.shared = true; out.push(tg);
    for (const q of [l[0], l[l.length - 1]]) { const c = on(q).p, s = new THREE.SphereGeometry(0.0032 * sc, 8, 6); s.translate(c.x, c.y, c.z); s.userData.shared = true; out.push(s); } }
  return gl.faces[key] = out; }
function glCharacter(s, k) {
  if (s[k].pose === 'lie' && castOf(k).who !== 'dog') { // built standing, then laid on its back: (x, y, z) → (x, z + 0.12, LIE_Z − y), as in skeleton()
    const sb = s[k], o = new THREE.Group(), inner = glCharacter({ ...s, [k]: { ...sb, pose: 'stand', x: 0, z: 0, face: 0 } }, k);
    inner.rotation.x = -Math.PI / 2; inner.position.set(0, 0.12, LIE_Z); o.add(inner); o.position.set(sb.x, 0, sb.z); o.rotation.y = sb.face * DEG; return o; }
  const sb = s[k], c = castOf(k), sk = skeleton(k, sb), g = new THREE.Group(), Gs = gl.geo.sph, Y = v3(0, 1, 0);
  g.position.set(sb.x, 0, sb.z); g.rotation.y = sb.face * DEG;
  let mat = (rgb, rough = 0.8) => { const key = rgb.map(v => v.toFixed(3)).join(',') + '/' + rough; let m = gl.charMats[key];
    if (!m) { m = new THREE.MeshToonMaterial({ gradientMap: toonGrad() }); m.color.setRGB(...rgb); m.userData.shared = true; gl.charMats[key] = m; } return m; };
  const softMat = (rgb, rough = 0.8, extra) => { const key = 's' + rgb.map(v => v.toFixed(3)).join(',') + '/' + rough + (extra ? '/' + extra : ''); let m = gl.charMats[key];
    if (!m) { m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0 }); m.color.setRGB(...rgb); m.userData.shared = true; gl.charMats[key] = m; } return m; };
  const P = n => typeof n === 'string' ? v3(...sk.J[n]) : n.clone();
  let into = g; const put = o => { o.castShadow = o.receiveShadow = true; into.add(o); return o; };
  const sph = (p, sc, m, q) => { const o = new THREE.Mesh(Gs, m); o.position.copy(P(p)); typeof sc === 'number' ? o.scale.setScalar(sc) : o.scale.set(...sc); if (q) o.quaternion.copy(q); return put(o); };
  const taperGeo = ratio => { const key = ratio.toFixed(2); let gg = gl.taper[key]; if (!gg) { gg = new THREE.CylinderGeometry(+key, 1, 1, 20, 1, true); gg.userData.shared = true; gl.taper[key] = gg; } return gg; };
  const limb = (a, b, r0, r1, m, caps = 3) => { const A = P(a), B = P(b), d = B.clone().sub(A), l = d.length(); if (l < 1e-4) return;
    const o = new THREE.Mesh(taperGeo(r1 / r0), m); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(Y, d.normalize()); o.scale.set(r0, l, r0); put(o);
    if (caps & 1) sph(A, r0, m); if (caps & 2) sph(B, r1, m); };
  const along = (a, b, rx, rz, m, stretch = 1.05) => { const A = P(a), B = P(b), d = B.clone().sub(A), q = new THREE.Quaternion().setFromUnitVectors(Y, d.clone().normalize());
    return sph(A.clone().add(B).multiplyScalar(0.5), [rx, d.length() / 2 * stretch, rz], m, q); };
  const off = (n, x, y, z) => P(n).add(v3(x, y, z));
  if (sk.dog) { const fur = FURS[c.outfit % FURS.length], m = mat(fur, 0.95), light = mat(fur.map(v => Math.min(0.95, v * 1.35 + 0.08)), 0.95), dark = mat(fur.map(v => v * 0.55), 0.95), S = sk.sc;
    along('ch', 'hp', 0.15 * S, 0.14 * S, m, 1.25); sph('ch', [0.14 * S, 0.15 * S, 0.14 * S], m); sph(off('ch', 0, -0.05 * S, 0.02 * S), [0.1 * S, 0.1 * S, 0.12 * S], light);
    limb('ch', 'nk', 0.075 * S, 0.06 * S, m, 0); sph('hd', [0.1 * S, 0.095 * S, 0.105 * S], m); limb('hd', 'sn', 0.06 * S, 0.042 * S, light, 2);
    sph(off('sn', 0, 0.012 * S, 0.035 * S), 0.022 * S, mat([0.02, 0.02, 0.02], 0.3));
    for (const sx of [-1, 1]) { sph(off('hd', sx * 0.045 * S, 0.03 * S, 0.085 * S), 0.016 * S, mat([0.02, 0.015, 0.01], 0.2));
      const ear = sph(off('hd', sx * 0.08 * S, 0.0, -0.005 * S), [0.028 * S, 0.075 * S, 0.05 * S], dark); ear.rotation.z = sx * 0.35; }
    for (const sd of ['L', 'R']) { limb('fl' + sd, 'fp' + sd, 0.045 * S, 0.034 * S, m, 0); sph(off('fp' + sd, 0, 0.0, 0.015 * S), [0.04 * S, 0.03 * S, 0.05 * S], light);
      limb('bl' + sd, 'bk' + sd, 0.062 * S, 0.045 * S, m, 1); limb('bk' + sd, 'bp' + sd, 0.045 * S, 0.034 * S, m, 0); sph(off('bp' + sd, 0, 0, 0.015 * S), [0.04 * S, 0.03 * S, 0.05 * S], light); }
    limb('t0', 't1', 0.032 * S, 0.014 * S, m, 2);
    const col = new THREE.Mesh(gl.geo.torus, mat([0.75, 0.12, 0.1], 0.5)), nd = P('hd').sub(P('ch')).normalize(); col.position.copy(P('nk').lerp(P('ch'), 0.2)); col.quaternion.setFromUnitVectors(v3(0, 0, 1), nd); col.scale.setScalar(0.075 * S); put(col);
    return toonOutline(g); }
  const toon = mat; mat = softMat;
  // a wooden artist's mannequin in true human proportions: a chest block the shoulder balls sink into, a short waist, a pelvis
  // block, barrel limbs between ball joints, paddle hands and a short neck under an egg head with a drawn face (two dots and a
  // mouth), which shows where the figure looks and how it feels. Every part takes the cast member's colour; body type from sex,
  // age, height and build.
  const child = sk.child, f = sk.f, build = BUILDS[c.build] ? c.build : 'normal', bw = { slim: 0.88, normal: 1, fit: 1.04, muscle: 1.12, big: 1.2 }[build];
  const ws = sk.wsh * bw, wh = sk.whp * bw, dz = 0.5 + bw / 2, tint = castRGB(k), col = tint.map(v => 0.2 + v * 0.62);
  const satin = (rgb, rough, key = '') => { const id = 'mq' + key + rgb.map(v => v.toFixed(3)).join(',') + rough; let m = gl.charMats[id];
    if (!m) { m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0 }); m.color.setRGB(...rgb); m.userData.shared = true; gl.charMats[id] = m; } return m; };
  const shell = satin(col, 0.55), joint = satin(col.map(v => v * 0.86), 0.5), ink = satin([0.018, 0.018, 0.02], 0.35, 'i');
  const L0 = P('n0').distanceTo(P('pv')), uc = P('n0').sub(P('pv')).normalize(), up = P('ch').sub(P('pv')).normalize();
  // a block along an axis, its right side towards the line from a to b; ring widths are metres for an average man
  const block = (name, rings, from, to, ax, a, b, sx) => { const A = P('pv').addScaledVector(ax, from * L0), B = P('pv').addScaledVector(ax, to * L0);
    const r = P(b).sub(P(a)); r.addScaledVector(ax, -r.dot(ax)); if (r.lengthSq() < 1e-6) r.set(1, 0, 0); r.normalize();
    const fw = new THREE.Vector3().crossVectors(r, ax), o = new THREE.Mesh(blockGeo(name, rings), shell);
    o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, ax, fw)); o.scale.set(sx, A.distanceTo(B), dz); put(o); o.receiveShadow = false; return o; }; // no self-shadow stripes on the broad blocks
  // chest: widest across the shoulders, narrowing to the ribs; the shoulder balls sit half inside its top corners
  block('chest', [[0, 0.075, 0.05, 0], [0.04, 0.118, 0.078, 0], [0.1, 0.13, 0.088, 0], [0.3, 0.145, 0.097, 0.004], [0.62, 0.172, 0.104, 0.01], [0.8, 0.186, 0.1, 0.006], [0.9, 0.176, 0.088, 0], [0.97, 0.13, 0.07, 0], [1, 0.07, 0.05, 0]],
    0.5, 1.17, uc, 'shL', 'shR', ws);
  if (build === 'big') sph(P('pv').addScaledVector(uc, 0.42 * L0).add(v3(0, 0, 0.04)), [0.13 * ws, 0.1, 0.1], shell);
  block('waist', [[0, 0.088, 0.062, 0], [0.5, 0.084, 0.06, 0], [1, 0.088, 0.062, 0]], 0.12, 0.6, uc, 'hiL', 'hiR', (ws + wh) / 2);
  // pelvis: shaped like shorts, the legs leaving from under its sides
  block('pelvis', [[0, 0.07, 0.05, 0], [0.07, 0.12, 0.08, 0], [0.22, 0.155, 0.095, 0], [0.5, 0.165, 0.1, 0], [0.8, 0.15, 0.094, 0], [0.93, 0.13, 0.085, 0], [1, 0.07, 0.05, 0]],
    -0.43, 0.2, up, 'hiL', 'hiR', wh);
  // neck: short, from inside the chest top to under the jaw
  { const top = P('pv').addScaledVector(uc, 1.1 * L0); limb(top, P('hd').add(v3(0, -0.08, 0.004)), 0.045 * ws, 0.04 * ws, shell, 0); }
  for (const sd of ['L', 'R']) {
    // arms: barrel segments between ball joints, a paddle hand
    sph('sh' + sd, 0.052 * ws, joint); limb('sh' + sd, 'el' + sd, 0.042 * ws, 0.036 * ws, shell, 0); sph('el' + sd, 0.038 * ws, joint);
    limb('el' + sd, 'ha' + sd, 0.034 * ws, 0.026 * ws, shell, 0); sph('ha' + sd, 0.028 * ws, joint);
    { const H = P('ha' + sd), dir = H.clone().sub(P('el' + sd)).normalize(); sph(H.clone().addScaledVector(dir, 0.06), [0.034 * ws, 0.064, 0.016], shell, new THREE.Quaternion().setFromUnitVectors(Y, dir)); }
    // legs: thigh, knee, shin, ankle and a shoe-shaped foot
    sph('hi' + sd, 0.074 * wh, joint); limb('hi' + sd, 'kn' + sd, 0.072 * wh, 0.05 * wh, shell, 0); sph('kn' + sd, 0.052 * wh, joint);
    limb('kn' + sd, 'an' + sd, 0.048 * wh, 0.032 * wh, shell, 0); sph('an' + sd, 0.034 * wh, joint);
    along(P('an' + sd).add(v3(0, -0.04, -0.012)), P('to' + sd).add(v3(0, -0.014, 0)), 0.042 * wh, 0.028, shell, 1.22); }
  // the head: an egg a little wider at the crown, turned with the head rig, with the face on its front
  const hd = P('hd'), hg = new THREE.Group(); hg.position.copy(hd); g.add(hg); into = hg;
  { const r = rigOf(sb); if (r) { hg.rotation.order = 'YXZ'; hg.rotation.set((-(r.hp || 0) + (r.lb || 0)) * DEG, ((r.hy || 0) + (r.tw || 0)) * DEG, ((r.hr || 0) - (r.sb || 0)) * DEG); } }
  const hs = (child ? 0.97 : 1) * (f ? 0.95 : 1), RX = 0.08 * hs, RY = 0.116 * hs, RZ = 0.094 * hs, hc = ((sk.eye - hd.y) || 0.02) - RY * Math.sin(FACE_EYE);
  { const o = new THREE.Mesh(headEggGeo(), shell); o.scale.set(RX, RY, RZ); o.position.set(0, hc, 0); put(o); }
  { const fg = faceGeo(sb.expr, RX, RY, RZ); for (const m of fg) { const o = new THREE.Mesh(m, ink); o.position.set(0, hc, 0); put(o); } }
  return g;
}


function rigRange(r) {
  if (r.kind === 'jib' || r.kind === 'tele') { const L = r.kind === 'jib' ? r.arm * 0.75 : r.armMax, sn = Math.sin(ARM_MAX[r.kind]);
    return { min: Math.max(0.1, r.pivot - L * sn - HEAD_DROP), max: r.pivot + L * sn - HEAD_DROP, reach: L }; }
  return { min: r.min, max: r.max, reach: 0 };
}
// does a footprint / arm fit the room and miss the furniture? returns '' or the reason
function fitCheck(base, rad, pts, topY) {
  const rm = roomInfo();
  if (rm) {
    if (base.x - rad < rm.x0 || base.x + rad > rm.x1 || base.z - rad < rm.z0 || base.z + rad > rm.z1) return '베이스가 벽에 걸려요';
    if (pts.some(p => p.x < rm.x0 + 0.05 || p.x > rm.x1 - 0.05 || p.z < rm.z0 + 0.05 || p.z > rm.z1 - 0.05)) return '암이나 카운터웨이트가 벽에 걸려요';
    if (topY > rm.h) return `천장 높이 부족 (필요 ${fmt(topY, 2)}m, 천장 ${fmt(rm.h, 1)}m)`;
  }
  for (const b of setBoxes().filter(b => b.kind === 'prop' || b.kind === 'flat')) {
    const p = toBox(b, { x: base.x, y: 0.5, z: base.z });
    if (Math.abs(p.x) < b.hx + rad && Math.abs(p.z) < b.hz + rad) return `베이스가 ${josa(b.name, '과', '와')} 겹쳐요`;
    if (pts.some(q => { const l = toBox(b, q); return Math.abs(l.x) < b.hx && Math.abs(l.z) < b.hz && Math.abs(l.y) < b.hy; })) return `암이 ${b.name}에 닿아요`;
  }
  return '';
}
function craneGeo(r, cr) {
  const a = cr.swing * DEG, ph = cr.boom * DEG, d = { x: Math.sin(a), z: Math.cos(a) }, L = cr.len, back = r.kind === 'jib' ? r.arm * 0.25 + 0.4 : 1.6;
  const pivot = { x: cr.bx, y: r.pivot, z: cr.bz }, at = (k, y) => ({ x: cr.bx + d.x * k * Math.cos(ph), y: r.pivot + y * Math.sin(ph), z: cr.bz + d.z * k * Math.cos(ph) });
  return { base: { x: cr.bx, z: cr.bz }, pivot, tip: at(L, L), tail: at(-back, -back), L, phi: ph, off: 0, hand: true };
}
// the hand-set crane counts only while it still holds the camera: moving the camera any other way hands placement back to the automatic search
function craneLive(s, r) {
  const cr = s.crane; if (!cr || cr.rig !== r.id) return null;
  const g = craneGeo(r, cr); return Math.hypot(g.tip.x - s.cam.x, g.tip.y - HEAD_DROP - s.cam.y, g.tip.z - s.cam.z) < 0.02 ? g : null;
}
function rigEval(r, s) {
  const rg = rigRange(r), c = s.cam, why = [], rm = roomInfo();
  if (c.y < rg.min - 0.005) why.push(`렌즈 높이 ${fmt(c.y, 2)}m가 최저 ${fmt(rg.min, 2)}m보다 낮아요`);
  if (c.y > rg.max + 0.005) why.push(`렌즈 높이 ${fmt(c.y, 2)}m가 최고 ${fmt(rg.max, 2)}m보다 높아요`);
  let geo = null;
  const live = (r.kind === 'jib' || r.kind === 'tele') && craneLive(s, r);
  if (live) { const f = fitCheck(live.base, r.foot / 2, [live.tail, live.tip, { x: (live.tip.x + live.pivot.x) / 2, y: (live.tip.y + live.pivot.y) / 2, z: (live.tip.z + live.pivot.z) / 2 }], Math.max(live.tip.y, live.tail.y, r.pivot) + 0.15);
    if (f) why.push(f); geo = live; }
  else if (r.kind === 'jib' || r.kind === 'tele') {
    const need = c.y + HEAD_DROP - r.pivot, smax = Math.sin(ARM_MAX[r.kind]);
    const L = r.kind === 'jib' ? r.arm * 0.75 : clamp(Math.abs(need) / smax + 0.05, r.armMin, r.armMax);
    const back = r.kind === 'jib' ? r.arm * 0.25 + 0.4 : 1.6, phi = Math.asin(clamp(need / L, -smax, smax)), rh = L * Math.cos(phi);
    const head = Math.atan2(shotBasis(s).fh.x, shotBasis(s).fh.z); let fail = '', first = null;
    // the arm normally reaches toward the action with the base behind the camera; try other swings if that spot is blocked
    for (const off of [0, 30, -30, 60, -60, 90, -90, 135, -135, 180]) {
      const a = head + off * DEG, d = { x: Math.sin(a), z: Math.cos(a) };
      const base = { x: c.x - d.x * rh, z: c.z - d.z * rh }, pivot = { x: base.x, y: r.pivot, z: base.z };
      const tail = { x: base.x - d.x * back * Math.cos(phi), y: r.pivot - back * Math.sin(phi), z: base.z - d.z * back * Math.cos(phi) };
      const tip = { x: c.x, y: c.y + HEAD_DROP, z: c.z };
      const f = fitCheck(base, r.foot / 2, [tail, tip, { x: (tip.x + pivot.x) / 2, y: (tip.y + pivot.y) / 2, z: (tip.z + pivot.z) / 2 }], Math.max(tip.y, tail.y, r.pivot) + 0.15);
      if (!f) { geo = { base, pivot, tail, tip, L, off, phi }; break; }
      fail = fail || f; if (!off) first = { base, pivot, tail, tip, L, off, phi };
    }
    if (!geo) { why.push(fail); geo = first; } // still drawn where it would stand, in red
  } else if ((r.kind === 'arm' || r.kind === 'cable') && rm) why.push(r.kind === 'arm' ? '실내에서는 카메라카를 쓸 수 없어요' : '케이블캠은 야외에서만 설치할 수 있어요');
  else if (r.kind === 'tripod' || r.kind === 'dolly' || r.kind === 'slider' || r.kind === 'steadi') {
    const f = fitCheck({ x: c.x, z: c.z }, r.foot / 2, [], c.y + 0.3); if (f) why.push(f);
    geo = { base: { x: c.x, z: c.z } };
  } else if (r.kind === 'drone' && rm) why.push('실내라 일반 드론은 어렵고 소형 FPV만 가능해요');
  else if (rm && c.y + 0.2 > rm.h) why.push('천장에 닿아요');
  return { r, rg, ok: why.length === 0, why, geo };
}
function autoRig(s) { for (const id of AUTO_RIGS) { const e = rigEval(RIG(id), s); if (e.ok) return e; } return rigEval(RIG('tc50'), s); }
// take the crane in hand where it stands now; the shot is pinned to this crane so the automatic choice can't swap it mid-move
function craneTake(s) {
  const ev = shotRig(s), r = ev.r; if (!isCrane(r)) return null; s.rig = r.id;
  if (craneLive(s, r)) return s.crane;
  const g = ev.geo; if (!g || !g.pivot) return null;
  s.crane = { rig: r.id, bx: +g.base.x.toFixed(3), bz: +g.base.z.toFixed(3), swing: Math.atan2(g.tip.x - g.pivot.x, g.tip.z - g.pivot.z) / DEG, boom: g.phi / DEG, len: g.L };
  return s.crane;
}
// move the crane: swing and boom in degrees, len in metres; the camera rides on the tip and turns with the arm
function craneMove(s, ch) {
  const r = RIG(s.rig), cr = s.crane; if (!isCrane(r) || !cr) return;
  const [l0, l1] = craneLen(r), mx = ARM_MAX[r.kind] / DEG, sw0 = cr.swing;
  if (ch.swing !== undefined) cr.swing = wrap180(ch.swing);
  if (ch.boom !== undefined) cr.boom = clamp(ch.boom, -mx, mx);
  if (ch.len !== undefined) cr.len = clamp(ch.len, l0, l1);
  const g = craneGeo(r, cr); s.cam.x = +g.tip.x.toFixed(4); s.cam.y = +(g.tip.y - HEAD_DROP).toFixed(4); s.cam.z = +g.tip.z.toFixed(4);
  s.cam.pan = +wrap180(s.cam.pan + wrap180(cr.swing - sw0)).toFixed(2);
}

function roomInfo() {
  const r = state.set && state.set.room; if (!r) return null;
  const side = Math.sqrt(r.py * PY); return { ...r, side, area: side * side, x0: -side / 2, x1: side / 2, z0: -side / 2, z1: side / 2 };
}
let bdCache = null;
function backdropItems(kind = 'street') {
  if (kind !== 'street') return bdCaches[kind] || (bdCaches[kind] = backdropExtra(kind));
  if (bdCache) return bdCache; const r = hashRnd('backdrop'), out = [];
  for (let i = 0; i < 18; i++) { const a = (i * 20 + r() * 8) * DEG, rad = BD_BLDG + r() * 7, w = 7 + r() * 5, d = 6 + r() * 4, h = 6 + Math.pow(r(), 1.6) * 16;
    out.push({ k: 'bldg', x: Math.sin(a) * (rad + d / 2), z: Math.cos(a) * (rad + d / 2), w, d, h, yaw: a, tint: i % 4 }); }
  for (let i = 0; i < 22; i++) { const a = (i * 360 / 22 + r() * 9) * DEG, rad = BD_TREE + r() * 5;
    out.push({ k: 'tree', x: Math.sin(a) * rad, z: Math.cos(a) * rad, h: 4 + r() * 3, cr: 1.3 + r() * 0.8, tint: i % 3 }); }
  return bdCache = out;
}
// the other backdrops: virtual scenery only (seeded, the same every time)
function backdropExtra(kind) {
  const r = hashRnd('backdrop-' + kind), out = [], ring = (n, r0, r1, f) => { for (let i = 0; i < n; i++) { const a = (i * 360 / n + r() * 300 / n) * DEG, rad = r0 + r() * (r1 - r0); f(Math.sin(a) * rad, Math.cos(a) * rad, a, i); } };
  const tree = (x, z, i) => out.push({ k: 'tree', x, z, h: 4 + r() * 3, cr: 1.3 + r() * 0.8, tint: i % 3 }), pine = (x, z, i) => out.push({ k: 'pine', x, z, h: 6 + r() * 6, tint: i % 3 });
  if (kind === 'city') { ring(16, 24, 30, (x, z, a, i) => { const w = 8 + r() * 6, d = 7 + r() * 4; out.push({ k: 'bldg', x: x + Math.sin(a) * d / 2, z: z + Math.cos(a) * d / 2, w, d, h: 12 + r() * 22, yaw: a, tint: i % 4 }); });
    ring(14, 44, 62, (x, z, a, i) => out.push({ k: 'bldg', x, z, w: 10 + r() * 8, d: 10 + r() * 6, h: 35 + Math.pow(r(), 1.4) * 55, yaw: a, tint: (i + 2) % 4 })); ring(10, 11, 15, (x, z, a, i) => tree(x, z, i)); }
  else if (kind === 'forest') { ring(26, 10, 16, (x, z, a, i) => (i % 3 ? pine : tree)(x, z, i)); ring(34, 17, 28, (x, z, a, i) => (i % 2 ? pine : tree)(x, z, i)); ring(30, 30, 46, (x, z, a, i) => pine(x, z, i)); out.push({ k: 'land', rgb: [0.13, 0.2, 0.09] }); }
  else if (kind === 'mountain') { ring(11, 95, 130, (x, z, a, i) => out.push({ k: 'peak', x, z, h: 28 + r() * 34, rad: 38 + r() * 22, snow: r() > 0.35, tint: i % 3 })); ring(8, 60, 80, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 7 + r() * 8, rad: 22 + r() * 14, tint: i % 3 }));
    ring(26, 14, 44, (x, z, a, i) => pine(x, z, i)); out.push({ k: 'land', rgb: [0.2, 0.26, 0.13] }); }
  else if (kind === 'sea') { out.push({ k: 'sea', r0: 17 }, { k: 'land', rgb: [0.62, 0.56, 0.42] }); ring(3, 150, 210, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 8 + r() * 10, rad: 26 + r() * 20, tint: i % 3 })); }
  else if (kind === 'field') { out.push({ k: 'land', rgb: [0.27, 0.36, 0.14] }); ring(12, 70, 110, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 4 + r() * 7, rad: 30 + r() * 22, tint: i % 3 })); ring(9, 16, 55, (x, z, a, i) => tree(x, z, i)); }
  return out;
}
// distance from the subject to the building line along the camera heading (the background the long lens squeezes)
function backdropDistance(s, sb) {
  if (!backdropOn()) return Infinity;
  const h = shotBasis(s).fh, b = sb.x * h.x + sb.z * h.z, R = BD_FAR[bgOf()], c = sb.x * sb.x + sb.z * sb.z - R * R; if (!isFinite(R)) return Infinity;
  return -b + Math.sqrt(Math.max(0, b * b - c));
}
function propDims(o) { const d = PROPS[o.type];
  if (d.free) return { w: o.sx ?? d.w, d: o.sd ?? d.d, h: o.sh ?? d.h };
  if (o.type === 'flatwin') { const ww = o.ww ?? 1.0, wh = o.wh ?? 1.05, sill = o.sill ?? 0.9; return { w: Math.max(d.w, ww + 0.22), d: d.d, h: Math.max(d.h, sill + wh + 0.2), ww, wh, sill }; }
  if (o.type === 'flatdoor') { const dw = o.dw ?? 0.9, dh = o.dh ?? 2.05; return { w: Math.max(d.w, dw + 0.32), d: d.d, h: Math.max(d.h, dh + 0.25), dw, dh }; }
  return { w: d.w * (o.sx ?? 1), d: d.d * (o.sd ?? 1), h: d.h * (o.sh ?? 1) }; }
// a drawn wall runs along its local x; it is drawn t/2 longer at each end so corners close
function wallAxis(o) { const c = Math.cos((o.yaw || 0) * DEG), sn = Math.sin((o.yaw || 0) * DEG); return { x: c, z: -sn }; }
function wallEnds(o) { const dm = propDims(o), a = wallAxis(o), h = Math.max(0, dm.w - dm.d) / 2; return [{ x: o.x - a.x * h, z: o.z - a.z * h }, { x: o.x + a.x * h, z: o.z + a.z * h }]; }
// a door or window flat lined up inside a drawn wall: parallel, on its centre line, and within its length → { u: offset along the wall }
function inWall(p, w) { const dw = propDims(w), dp = propDims(p), a = wallAxis(w), dx = p.x - w.x, dz = p.z - w.z, u = dx * a.x + dz * a.z, v = -dx * a.z + dz * a.x;
  const dy = Math.abs((((p.yaw || 0) - (w.yaw || 0)) % 180 + 180) % 180); if (Math.min(dy, 180 - dy) > 3 || Math.abs(v) > dw.d / 2 + 0.06) return null;
  return Math.abs(u) + dp.w / 2 <= dw.w / 2 + 0.02 ? { u, half: dp.w / 2, top: dp.h } : null; }
// the solid parts of a drawn wall as [x0, x1, y0, y1] in its own frame: the full wall, minus each door / window flat standing in it (the flat fills its own gap)
function wallPieces(o) { const dm = propDims(o), W = dm.w / 2, H = dm.h, out = [];
  const holes = state.set.props.filter(p => WALLED[p.type]).map(p => inWall(p, o)).filter(Boolean).sort((a, b) => a.u - b.u);
  let u = -W; for (const h of holes) { const a = Math.max(u, h.u - h.half), b = Math.min(W, h.u + h.half); if (b <= a) continue;
    if (a - u > 0.01) out.push([u, a, 0, H]); if (H - h.top > 0.01) out.push([a, b, h.top, H]); u = b; }
  if (W - u > 0.01) out.push([u, W, 0, H]); return out; }
function roomWindows(rm) { const t = 0.12, out = [], half = rm.side / 2;
  const walls = [[rm.z1 + t / 2, true], [rm.z0 - t / 2, true], [rm.x1 + t / 2, false], [rm.x0 - t / 2, false]];
  state.set.props.filter(p => p.type === 'flatwin').forEach(p => walls.forEach(([w, ax], i) => { const d = Math.abs((ax ? p.z : p.x) - w), u = ax ? p.x : p.z, dm = propDims(p), hw = dm.ww / 2;
    if (d < 0.45 && u - hw > -half && u + hw < half && dm.sill + dm.wh < rm.h) out.push({ i, u, id: p.id, half: hw, y0: dm.sill, y1: dm.sill + dm.wh }); }));
  return out; }
function setBoxes() {
  const out = [], set = state.set, rm = roomInfo();
  if (rm) { const t = 0.12, h = rm.h, rgb = FINISH[rm.fin].rgb, wins = roomWindows(rm);
    [[0, rm.z1 + t / 2, rm.side / 2 + t, t / 2], [0, rm.z0 - t / 2, rm.side / 2 + t, t / 2], [rm.x1 + t / 2, 0, t / 2, rm.side / 2], [rm.x0 - t / 2, 0, t / 2, rm.side / 2]]
      .forEach(([x, z, hx, hz], i) => { const ax = i < 2, lo = ax ? x - hx : z - hz, hi = ax ? x + hx : z + hz;
        const piece = (u0, u1, y0, y1, k) => { if (u1 - u0 < 0.01 || y1 - y0 < 0.01) return; const cu = (u0 + u1) / 2, hu = (u1 - u0) / 2;
          out.push({ id: 'wall' + i + (k ? '_' + k : ''), wi: i, kind: 'wall', name: '벽', cx: ax ? cu : x, cz: ax ? z : cu, cy: (y0 + y1) / 2, hx: ax ? hu : hx, hy: (y1 - y0) / 2, hz: ax ? hz : hu, yaw: 0, rgb }); };
        let u = lo, k = 0;
        for (const w of wins.filter(w => w.i === i).sort((a, b) => a.u - b.u)) { const c = w.u; if (c - w.half < u) continue;
          piece(u, c - w.half, 0, h, k++); piece(c - w.half, c + w.half, 0, w.y0, k++); piece(c - w.half, c + w.half, w.y1, h, k++); u = c + w.half; }
        piece(u, hi, 0, h, k++); }); }
  set.props.forEach(p => { if (placing && p.id === placing.src) return; const d = PROPS[p.type], dm = propDims(p);
    const main = { id: p.id, kind: d.wall ? 'flat' : 'prop', name: d.name, cx: p.x, cz: p.z, cy: dm.h / 2, hx: dm.w / 2, hy: dm.h / 2, hz: dm.d / 2, yaw: p.yaw || 0, rgb: d.wall ? FINISH[p.fin || 'white'].rgb : d.rgb, obj: p };
    // a window flat is four solid pieces around an open 1.0 × 1.05 m opening, so light and sun pass through the glass
    if (p.type === 'flatwin') { const W = dm.w / 2, a = dm.ww / 2, y0 = dm.sill, y1 = dm.sill + dm.wh;
      [[-W, W, 0, y0], [-W, W, y1, dm.h], [-W, -a, y0, y1], [a, W, y0, y1]].forEach(([x0, x1, y0, y1], i) => { const c = fromBox(main, { x: (x0 + x1) / 2, y: 0, z: 0 });
        out.push({ ...main, cx: c.x, cz: c.z, cy: (y0 + y1) / 2, hx: (x1 - x0) / 2, hy: (y1 - y0) / 2, part: i }); }); }
    else if (p.type === 'wall') wallPieces(p).forEach(([x0, x1, y0, y1], i) => { const c = fromBox(main, { x: (x0 + x1) / 2, y: 0, z: 0 });
      out.push({ ...main, cx: c.x, cz: c.z, cy: (y0 + y1) / 2, hx: (x1 - x0) / 2, hy: (y1 - y0) / 2, part: i }); });
    else out.push(main); });
  return out;
}
function toBox(b, p) { const dx = p.x - b.cx, dz = p.z - b.cz, c = Math.cos(b.yaw * DEG), sn = Math.sin(b.yaw * DEG); return { x: dx * c - dz * sn, y: p.y - b.cy, z: dx * sn + dz * c }; }
function fromBox(b, l) { const c = Math.cos(b.yaw * DEG), sn = Math.sin(b.yaw * DEG); return { x: b.cx + l.x * c + l.z * sn, y: b.cy + l.y, z: b.cz - l.x * sn + l.z * c }; }
// entry parameter t of segment a→e into box b (slab test), or null
function segBox(b, a, e) {
  const p = toBox(b, a), q = toBox(b, e); let t0 = 0, t1 = 1;
  for (const [k, h] of [['x', b.hx], ['y', b.hy], ['z', b.hz]]) { const d = q[k] - p[k];
    if (Math.abs(d) < 1e-9) { if (Math.abs(p[k]) > h) return null; }
    else { let u = (-h - p[k]) / d, v = (h - p[k]) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return null; } }
  return t0;
}
// faces of a box (no bottom), each with its world normal and corners
function boxFaces(b) {
  const P = (x, y, z) => fromBox(b, { x, y, z }), R = (x, z) => { const c = Math.cos(b.yaw * DEG), sn = Math.sin(b.yaw * DEG); return { x: x * c + z * sn, y: 0, z: -x * sn + z * c }; };
  const { hx, hy, hz } = b;
  return [
    { n: R(0, 1), c: [P(-hx, -hy, hz), P(hx, -hy, hz), P(hx, hy, hz), P(-hx, hy, hz)], w: 2 * hx, h: 2 * hy },
    { n: R(0, -1), c: [P(hx, -hy, -hz), P(-hx, -hy, -hz), P(-hx, hy, -hz), P(hx, hy, -hz)], w: 2 * hx, h: 2 * hy },
    { n: R(1, 0), c: [P(hx, -hy, hz), P(hx, -hy, -hz), P(hx, hy, -hz), P(hx, hy, hz)], w: 2 * hz, h: 2 * hy },
    { n: R(-1, 0), c: [P(-hx, -hy, -hz), P(-hx, -hy, hz), P(-hx, hy, hz), P(-hx, hy, -hz)], w: 2 * hz, h: 2 * hy },
    { n: UP, c: [P(-hx, hy, hz), P(hx, hy, hz), P(hx, hy, -hz), P(-hx, hy, -hz)], w: 2 * hx, h: 2 * hz },
  ];
}


function rgbMode(wb, hue, sat) {
  const t = hueLin(hue).map(v => 1 - sat + sat * v), c = wb.map((v, i) => v * t[i]), Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return c.map(v => v / Math.max(Y, 0.3)); // luminance back to the white level, but never more than about 3× gain
}
// an RGB fixture's gel mode mixes the gel's colour itself, so like HSI it loses far less light than a real gel
function ledGel(wb, t) { const c = wb.map((v, i) => v * t[i]), Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; return c.map(v => v / Math.max(Y, 0.3)); }
// a grip frame as an oriented thin box (its face looks along pan/tilt), for shadow and silk tests
function gripBox(g) { const G = GRIPS[g.fx], t = (g.tilt || 0) * DEG, hy = G.h / 2 * Math.abs(Math.cos(t)) + 0.01, hz = 0.02 + G.h / 2 * Math.abs(Math.sin(t));
  return { id: g.id, kind: 'grip', cx: g.x, cy: g.y, cz: g.z, hx: G.w / 2, hy, hz, yaw: g.pan || 0 }; }
// the modifier on a light; older projects stored diff: none / diff / box
function modOf(l, fx = FIX(l.fx)) { const set = modsFor(fx); if (!set.length) return null; if (set.includes(l.mod)) return { id: l.mod, ...MODS[l.mod] };
  const old = { fresnel: { diff: 'fdiff', box: 'chimera' }, cob: { diff: 'dome', box: 'dome' }, panel: { box: 'pbox' } }[fixKind(fx.id)] || {}, id = old[l.diff] || set[0]; return { id, ...MODS[id] }; }
// beam (full angle) and whether it can be adjusted, for this light with its modifier
function beamOf(l, fx = FIX(l.fx)) { const md = modOf(l, fx);
  if (fx.beam[0] >= 360 || (md && md.omni)) return { beam: 360 };
  const r = md && md.range ? md.range : (!md || md.spot) && fx.beam[0] < fx.beam[1] ? fx.beam : null;
  if (r) return { beam: clamp(l.beam ?? r[1], r[0], r[1]) + (md && md.beamAdd || 0), range: r, v: clamp(l.beam ?? r[1], r[0], r[1]) };
  return { beam: md && md.beam ? md.beam : fx.beam[1] }; }
function kelvinRGB(K) { // linear RGB of a black body, luminance-normalized (Tanner Helland fit)
  const t = K / 100;
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  const lin = v => { v = clamp(v, 0, 255) / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const c = [lin(r), lin(g), lin(b)], Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; return c.map(v => v / Y);
}
function wbf(K, WB) { const a = kelvinRGB(K), b = kelvinRGB(WB), f = a.map((v, i) => v / b[i]), Y = 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; return f.map(v => v / Y); }
// exposure from the reflected-light meter equation N²/t = L·S/K (K = 12.5): luminance Lmg renders as 18% grey
function expo(s) { const t = (s.shutter ?? 180) / 360 / fpsNow(), S = s.iso ?? 800, nd = Math.pow(2, -(s.nd ?? 0));
  const T = tNum(s.N); return { t, S, nd, Lmg: 12.5 * T * T / (t * S), Eneed: Math.PI * 12.5 / 0.18 * T * T / (t * S) / nd }; }
function falseColor(y) { // ARRI-style bands, approximate
  const st = Math.log2(Math.max(1e-7, y) / 0.18);
  if (st < -6) return '#6b2c91'; if (st < -4.5) return '#2f5fd0'; if (st > 5.3) return '#e53935'; if (st > 4.5) return '#f2d33a';
  if (st > 0.7 && st < 1.5) return '#ec79b8'; if (Math.abs(st) < 0.35) return '#3fae5a'; const g = enc(tone(y)); return `rgb(${g},${g},${g})`;
}
function sunPos(month, hour) {
  const n = dayOf(month), dec = 23.44 * Math.sin(2 * Math.PI * (284 + n) / 365) * DEG, B = 2 * Math.PI * (n - 81) / 364;
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), solar = hour + (4 * (LON - 135) + eot) / 60;
  const H = (solar - 12) * 15 * DEG, phi = LAT * DEG, el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) + Math.PI; // from north, clockwise
  const c0 = (Math.sin(-0.833 * DEG) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)), H0 = Math.acos(clamp(c0, -1, 1)) / DEG / 15, noon = 12 - (4 * (LON - 135) + eot) / 60;
  return { el: el / DEG, az: (az / DEG + 360) % 360, rise: noon - H0, set: noon + H0, noon };
}
// clear sky: direct beam from air-mass extinction (Kasten–Young air mass), sky on a horizontal plane growing with the sun's height; twilight fades about tenfold every 2.4°
function sunEnv(sn) {
  const p = sunPos(sn.month, sn.hour), e = p.el; let dn = 0, sky;
  if (e > 0) { const am = 1 / (Math.sin(e * DEG) + 0.50572 * Math.pow(e + 6.07995, -1.6364)); dn = 127500 * Math.exp(-0.21 * am); sky = 800 + 15000 * Math.pow(Math.sin(e * DEG), 0.8); }
  else sky = e > -12 ? 800 * Math.pow(10, e / 2.4) : 0.3;
  if (sn.wx === 'partly') { dn *= 0.5; sky *= 1.3; }
  if (sn.wx === 'overcast') { sky = e > 0 ? 0.28 * (dn * Math.sin(e * DEG) + sky) : sky * 0.5; dn = 0; }
  const sunK = lerpK([[0, 2200], [3, 2800], [8, 3600], [15, 4300], [25, 5000], [40, 5600]], e);
  const skyK = sn.wx === 'overcast' ? 6800 : e < 0 ? lerpK([[-8, 12000], [0, 9000]], e) : lerpK([[0, 6500], [10, 7500], [30, 8000]], e);
  return { name: `햇빛 ${sn.month}월 ${hhmm(sn.hour)} · ${WEATHER[sn.wx || 'clear']}`, sky, sun: dn, K: skyK, sunK, az: (sn.north || 0) + p.az, el: e, pos: p };
}
/* ---------- time of day: ONE field per project that sets the sun (height, direction, colour), the sky and the ambient light,
   and is the only thing the AI prompt's time line is written from ---------- */
// hour of each preset for a month, from that day's sunrise and sunset in Seoul
function todHour(tod, month) { const p = sunPos(month, 12);
  return { dawn: p.rise - 0.3, morning: p.rise + 2.5, noon: p.noon, afternoon: p.set - 3, golden: p.set - 0.6, blue: p.set + 0.45 }[tod]; }
// the preset a set is at: night / studio when there is no sun, otherwise the preset nearest its hour
function todOf(set = state.set) { const sn = set.sun;
  if (!sn || !sn.on) return set.env === 'night' || set.env === 'blue' ? 'night' : set.env === 'magic' ? 'golden' : set.env === 'shade' || set.env === 'overcast' ? 'afternoon' : 'studio';
  let best = 'noon', bd = 1e9; for (const k of ['dawn', 'morning', 'noon', 'afternoon', 'golden', 'blue']) { const d = Math.abs(todHour(k, sn.month) - sn.hour); if (d < bd) { bd = d; best = k; } } return best; }
function skyOnly(set, tod) { const sn = set.sun || (set.sun = { on: false, month: 10, hour: 12, north: 0, wx: 'clear' }); if (tod) setTod(set, tod);
  if (sn.on) { sn.on = false; set.env = tod === 'golden' || tod === 'dawn' || (!tod && sn.hour > 16.5) ? 'magic' : tod === 'blue' ? 'blue' : 'shade'; } return set; }
function setTod(set, tod) { const sn = set.sun || (set.sun = { on: true, month: 10, hour: 12, north: 0, wx: 'clear' });
  if (tod === 'night' || tod === 'studio') { sn.on = false; set.env = tod === 'night' ? 'night' : 'studio'; }
  else { sn.on = true; sn.hour = +clamp(todHour(tod, sn.month), 4, 21).toFixed(3); } }
function lightCtx(s) {
  const set = state.set, rm = roomInfo(), WB = s.wb || 5600, env0 = envNow();
  const grips = shotLights(s).filter(isGrip), cuts = grips.filter(g => GRIPS[g.fx].kind !== 'flag').map(g => ({ b: gripBox(g), G: GRIPS[g.fx] })), solid = grips.filter(g => GRIPS[g.fx].kind === 'flag').map(gripBox);
  const lights = shotLights(s).filter(l => !isGrip(l)).map(l => {
    const fx = FIX(l.fx), md = modOf(l, fx), df = { trans: md ? md.trans : 1, size: md ? md.size : 0 }, bm = beamOf(l, fx), omni = bm.beam >= 360, P = { x: l.x, y: l.y, z: l.z };
    const beam = omni ? 360 : clamp(bm.beam, 5, 170);
    const D = l.track ? norm(sub3({ x: subjOf(s, l.track).x, y: headY(s, subjOf(s, l.track)) - 0.1, z: subjOf(s, l.track).z }, P)) : dirFrom(l.pan || 0, l.tilt || 0);
    // silks and nets between the light and the subject it lights: a silk cuts about a stop and the source grows to the silk's size;
    // a net only cuts (single ½ stop, double 1 stop)
    const tgt = subjOf(s, l.track || 'A'), hit = cuts.filter(c => { const t = segBox(c.b, P, { x: tgt.x, y: headY(s, tgt), z: tgt.z }); return t !== null && t > 0 && t < 1; });
    const sk = hit.find(c => c.G.kind === 'silk'), cut = hit.reduce((m, c) => m * (c.G.kind === 'silk' ? 0.5 : c.G.t), 1);
    const flux = fx.lm * (l.dim ?? 1) * df.trans * cut, a = beam / 2 * DEG, fld = Math.min(a * 1.35, Math.PI * 0.95);
    // luminous intensity (cd) on the beam axis: flux spread over the cone's solid angle
    const I0 = ENG.cdOfCone(flux, omni ? 360 : beam);
    const size = Math.max(fx.size, df.size, sk ? sk.b.hx * 2 : 0), K = Array.isArray(fx.K) ? (l.K ?? 5600) : fx.K, samples = [];
    if (size > 0.25) { const ax = norm(cross(D, Math.abs(D.y) > 0.95 ? { x: 1, y: 0, z: 0 } : UP)), ay = cross(ax, D);
      for (let i = 0; i < 4; i++) { const t = i / 4 * Math.PI * 2 + 0.4; samples.push(add(add(P, ax, Math.cos(t) * size * 0.35), ay, Math.sin(t) * size * 0.35)); } }
    else samples.push(P);
    const wb = wbf(K, WB), gel = GELS[l.gel] && GELS[l.gel].t, cm = fx.rgb ? l.cmode || 'cct' : 'cct';
    const col = cm === 'rgb' ? rgbMode(wb, l.hue ?? 0, (l.sat ?? 100) / 100) : cm === 'gel' && gel ? ledGel(wb, gel) : !fx.rgb && gel ? wb.map((v, i) => v * gel[i]) : wb;
    return { l, P, D, I0, a, fld, omni, flux, K, col, samples, size, cuts: hit.map(c => c.b.id), cut, inRoom: inRoom(P, rm) };
  });
  // interreflection inside a closed room (integrating-sphere estimate): E = Φ·ρ̄ / (A·(1 − ρ̄))
  let Eind = 0, indCol = [1, 1, 1], rho = 0, Atot = 0;
  if (rm) { const Aw = 4 * rm.side * rm.h, Af = rm.area; Atot = Aw + 2 * Af; rho = (Aw * FINISH[rm.fin].rho + Af * 0.3 + Af * 0.8) / Atot;
    const inn = lights.filter(x => x.inRoom), Phi = inn.reduce((m, x) => m + x.flux, 0); Eind = Phi * rho / (Atot * (1 - rho));
    if (Phi > 0) indCol = [0, 1, 2].map(i => inn.reduce((m, x) => m + x.flux * x.col[i], 0) / Phi); }
  // daylight in a room comes only through its windows. Sky: average daylight factor DF = T·Aw·θ / (A·(1 − ρ̄²)) (θ = 65°, T = 0.8) spread over the room;
  // sun: a ray test where walls, window frames and the ceiling block it, so a sunlit patch falls through each opening.
  const nWin = rm ? roomWindows(rm).length : 0, envCol = wbf(env0.K, WB);
  const env = rm && !nWin ? { ...env0, sky: 0, sun: 0 } : env0;
  let DF = 0, Eday = 0;
  if (rm && nWin) { DF = 0.8 * roomWindows(rm).reduce((m, w) => m + 2 * w.half * (w.y1 - w.y0), 0) * 65 / (Atot * (1 - rho * rho)); Eday = env0.sky * DF / 100;
    if (Eday > 0) { indCol = [0, 1, 2].map(i => (indCol[i] * Eind + envCol[i] * Eday) / (Eind + Eday)); Eind += Eday; } }
  const ceil = rm ? [{ id: 'ceil', kind: 'ceil', cx: 0, cz: 0, cy: rm.h + 0.06, hx: rm.side / 2 + 0.12, hy: 0.06, hz: rm.side / 2 + 0.12, yaw: 0 }] : [];
  return { lights, grips, boxes: setBoxes().concat(figBoxes(s), ceil, solid), rm, env, envCol, sunCol: wbf(env0.sunK || env0.K, WB), sunDir: env.sun ? dirFrom(env0.az, env0.el) : null, Eind, indCol, rho, Atot, nWin, DF, Eday, X: expo(s), fc: false };
}
function blocked(boxes, a, b, ex) { for (const bx of boxes) { if (bx.id === ex) continue; const t = segBox(bx, a, b); if (t !== null && t > 0.0005 && t < 0.999) return true; } return false; }
// irradiance (lux per colour channel, white-balanced) at P with surface normal n: inverse-square + Lambert cosine + shadows
function irr(L, P, n, ex, skipL) {
  const out = [0, 0, 0], Po = add(P, n, 0.03);
  for (const li of L.lights) {
    if (skipL && li.l.id === skipL) continue;
    const dv = sub3(li.P, P), d2 = Math.max(0.09, dot(dv, dv)), d = Math.sqrt(d2), l = { x: dv.x / d, y: dv.y / d, z: dv.z / d }, cosI = dot(n, l);
    if (cosI <= 0) continue;
    let fall = 1;
    if (!li.omni) { const th = Math.acos(clamp(-dot(l, li.D), -1, 1)); if (th >= li.fld) continue; if (th > li.a) { const t = (th - li.a) / (li.fld - li.a); fall = 1 - t * t * (3 - 2 * t); } }
    let vis = 0; for (const sp of li.samples) if (!blocked(L.boxes, Po, sp, ex)) vis++; if (!vis) continue;
    const E = li.I0 * fall * cosI / d2 * vis / li.samples.length; for (let i = 0; i < 3; i++) out[i] += E * li.col[i];
  }
  const ev = L.env;
  if (ev.sun && L.sunDir) { const c = dot(n, L.sunDir); if (c > 0 && !blocked(L.boxes, Po, add(P, L.sunDir, 80), ex)) for (let i = 0; i < 3; i++) out[i] += ev.sun * c * L.sunCol[i]; }
  if (ev.sky && !(L.rm && inRoom(P, L.rm))) { const E = ev.sky * (0.5 + 0.5 * n.y) + ev.sky * 0.2 * (0.5 - 0.5 * n.y); for (let i = 0; i < 3; i++) out[i] += E * L.envCol[i]; }
  if (L.Eind && inRoom(P, L.rm)) for (let i = 0; i < 3; i++) out[i] += L.Eind * L.indCol[i];
  return out;
}
// irradiance → pixel: luminance L = E·ρ/π, scaled so the metered luminance lands on 18 % grey
function shadeCol(L, E, alb) {
  const X = L.X, lin = [0, 1, 2].map(i => 0.18 * (E[i] * alb[i] / Math.PI) * X.nd / X.Lmg);
  if (L.fc) return falseColor(0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]);
  return `rgb(${enc(tone(lin[0]))},${enc(tone(lin[1]))},${enc(tone(lin[2]))})`;
}
// floor illuminance map (cached while nothing that affects light changes)
let cellCache = { key: '', cells: null };
function floorCells(L, s) {
  const key = JSON.stringify([state.set, shotLights(s), subjKeys(s).map(k => s[k]), s.wb, L.rm ? 1 : [Math.round(s.A.x), Math.round(s.A.z)]]);
  if (cellCache.key === key) return cellCache.cells;
  const rm = L.rm; let x0, x1, z0, z1, cs;
  if (rm) { x0 = rm.x0; x1 = rm.x1; z0 = rm.z0; z1 = rm.z1; cs = clamp(rm.side / 14, 0.3, 0.6); }
  else { const R = 9, cx = Math.round(s.A.x), cz = Math.round(s.A.z); x0 = cx - R; x1 = cx + R; z0 = cz - R; z1 = cz + R; cs = 0.75; }
  const nx = Math.ceil((x1 - x0) / cs), nz = Math.ceil((z1 - z0) / cs), cells = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz;
    cells.push({ a, b, c, d, E: irr(L, { x: (a + b) / 2, y: 0, z: (c + d) / 2 }, UP, null) });
  }
  cellCache = { key, cells }; return cells;
}
// a light is aimed at a person once, when it is set down (head height, a little below); after that it keeps that direction (no tracking)
function aimLight(l, s, k) { const sb = subjOf(s, k || afKey(s)); if (!sb) return; const D = norm(sub3({ x: sb.x, y: headY(s, sb) - 0.1, z: sb.z }, { x: l.x, y: l.y, z: l.z }));
  l.pan = +(Math.atan2(D.x, D.z) / DEG).toFixed(1); l.tilt = +(Math.asin(clamp(D.y, -1, 1)) / DEG).toFixed(1); l.track = null; }
/* ---------- camera moves and blocking: a shot can hold a start (its own fields) and an end (s.end) ---------- */
// s.end = { cam: {x, y, z, pan, tilt, roll}, f, afT, actors: { A: {x, z, face}, … } }; no end = nothing moves.
// While the end is being edited its values sit in the shot's own fields (so every editor, handle and renderer works as is) and the
// start waits in s.end; canon(fn) puts the stored layout back for saving, undo and exports. A preview swaps in an in-between copy.
let kf = 'start', kfId = null, play = null;
function kfSwap(s) { const e = s.end; if (!e) return;
  [s.cam, e.cam] = [e.cam, s.cam]; [s.f, e.f] = [e.f, s.f]; [s.afT, e.afT] = [e.afT, s.afT];
  // the end also holds each person's pose (walk in, then sit); an end saved before that starts with the start's pose
  for (const k of Object.keys(e.actors || {})) { const a = e.actors[k]; if (!s[k]) continue; if (a.pose === undefined) a.pose = s[k].pose || 'stand'; for (const p of ['x', 'z', 'face', 'pose']) [s[k][p], a[p]] = [a[p], s[k][p]]; } }
function canon(fn) { const s = kfShot(), p = play; if (s) kfSwap(s); if (p) state.shots[p.i] = p.orig;
  try { return fn(); } finally { if (p) state.shots[p.i] = p.view; if (s) kfSwap(s); } }
function kfReset() { const s = kfShot(); if (s) kfSwap(s); kf = 'start'; kfId = null; }
function setKf(which) { if (play) stopPlay(); const s = cur(); if (which === kf && (kf === 'start' || kfId === s.id)) return;
  kfReset(); if (which === 'end') { if (!s.end) s.end = endFrom(s); kfSwap(s); kf = 'end'; kfId = s.id; } }
// an end that matches the start: the starting point for blocking a static shot, and what old shots migrate to
function endFrom(s) { const actors = {}; for (const k of castKeys()) if (s[k]) actors[k] = { x: s[k].x, z: s[k].z, face: s[k].face, pose: s[k].pose || 'stand' };
  return { cam: { ...s.cam }, f: s.f, afT: s.afT, actors }; }
// the default end of each move (the work order's table): dolly ±1 m (never closer than 30 % of the way to the subject), arc 30° round
// the subject, boom ±1.5 m re-aimed at the subject, zoom ×2 / ×0.5, rack focus to the other person, whip pan 90°, steadicam 2 m with the subject
function autoEnd(s, move) {
  if (!MOVING[move]) return null;
  const e = endFrom(s), c = e.cam, B = shotBasis(s), k = afKey(s), sb = s[k], T = { x: sb.x, y: headY(s, sb), z: sb.z }, d = Math.hypot(c.x - sb.x, c.z - sb.z);
  const aim = () => { const la = lookAngles(c, T); c.pan = la.pan; c.tilt = la.tilt; }, dolly = Math.min(1, d * 0.3);
  if (move === 'dollyin') { c.x += B.fh.x * dolly; c.z += B.fh.z * dolly; }
  if (move === 'dollyout') { c.x -= B.fh.x; c.z -= B.fh.z; }
  if (move === 'track') { c.x += B.rh.x * 2; c.z += B.rh.z * 2; }
  if (move === 'arc') { const a = 30 * DEG, dx = c.x - sb.x, dz = c.z - sb.z; c.x = sb.x + dx * Math.cos(a) + dz * Math.sin(a); c.z = sb.z - dx * Math.sin(a) + dz * Math.cos(a); aim(); }
  if (move === 'crane') { c.y += 1.5; aim(); }
  if (move === 'craned') { c.y = Math.max(0.3, c.y - 1.5); aim(); }
  if (move === 'zoom') e.f = roundF(kitF(s.f * 2)); if (move === 'zoomout') e.f = roundF(kitF(s.f * 0.5));
  if (move === 'rack') { const other = subjKeys(s).find(x => x !== k); if (s.afT === 'auto') s.afT = k; e.afT = other || k; }
  if (move === 'pan') c.pan += 30; if (move === 'tilt') c.tilt = clamp(c.tilt + 15, -90, 90); if (move === 'whip') c.pan += 90;
  if (move === 'steadi') { const f = sb.face * DEG, dx = Math.sin(f) * 2, dz = Math.cos(f) * 2; c.x += dx; c.z += dz; e.actors[k] = { ...e.actors[k], x: sb.x + dx, z: sb.z + dz }; }
  for (const p of ['x', 'y', 'z', 'pan', 'tilt']) c[p] = +c[p].toFixed(3); c.pan = wrap180(c.pan);
  for (const a of Object.values(e.actors)) { a.x = +a.x.toFixed(3); a.z = +a.z.toFixed(3); }
  return e;
}
// the shot at time t (0 → 1 already eased): camera along a line (round the subject for an arc), angles the short way round, focal length
// geometric, focus target switching halfway, people walking (or running, when fast) between their marks
function shotAt(s, t) {
  const e = s.end; if (!e) return s; const v = { ...s, cam: { ...s.cam } }, L = (a, b) => a + (b - a) * t, LA = (a, b) => a + wrap180(b - a) * t;
  if (s.move === 'arc') { const k = afKey(s), P = s[k], a0 = Math.atan2(s.cam.x - P.x, s.cam.z - P.z), a1 = Math.atan2(e.cam.x - P.x, e.cam.z - P.z), r = L(Math.hypot(s.cam.x - P.x, s.cam.z - P.z), Math.hypot(e.cam.x - P.x, e.cam.z - P.z)), a = a0 + wrap180((a1 - a0) / DEG) * DEG * t;
    v.cam.x = P.x + Math.sin(a) * r; v.cam.z = P.z + Math.cos(a) * r; }
  else { v.cam.x = L(s.cam.x, e.cam.x); v.cam.z = L(s.cam.z, e.cam.z); }
  v.cam.y = L(s.cam.y, e.cam.y); v.cam.pan = LA(s.cam.pan, e.cam.pan); v.cam.tilt = L(s.cam.tilt, e.cam.tilt); v.cam.roll = L(s.cam.roll || 0, e.cam.roll || 0);
  v.f = s.f * Math.pow((e.f || s.f) / s.f, t); v.afT = t < 0.5 ? s.afT : e.afT;
  for (const k of Object.keys(e.actors || {})) { const a = e.actors[k]; if (!s[k]) continue; const dist = Math.hypot(a.x - s[k].x, a.z - s[k].z);
    v[k] = { ...s[k], x: L(s[k].x, a.x), z: L(s[k].z, a.z), face: LA(s[k].face, a.face) };
    if (dist > 0.3 && t > 0.02 && t < 0.98 && (s[k].pose || 'stand') === 'stand') v[k].pose = dist / (s.dur || 3) > 2.5 ? 'run' : 'walk';
    if (t >= 0.98 && a.pose) v[k].pose = a.pose; }
  return v;
}
// which way a move really goes, read from its start and end (pan + = right, as everywhere): also while the end is being edited,
// when the two sit swapped. null for a shot without an end.
// (while playing, read from the real start, not the moving copy)
function moveDir(s) { if (play && s === play.view) s = play.orig; const e = s.end; if (!e) return null; const sw = kf === 'end' && kfId === s.id;
  const a = sw ? { cam: e.cam, f: e.f || s.f } : { cam: s.cam, f: s.f }, b = sw ? { cam: s.cam, f: s.f } : { cam: e.cam, f: e.f || s.f };
  const B = shotBasis({ ...s, cam: a.cam }), dx = b.cam.x - a.cam.x, dz = b.cam.z - a.cam.z;
  return { pan: wrap180(b.cam.pan - a.cam.pan), tilt: b.cam.tilt - a.cam.tilt, fw: dx * B.fh.x + dz * B.fh.z, rt: dx * B.rh.x + dz * B.rh.z, up: b.cam.y - a.cam.y, zoom: Math.log(b.f / a.f) }; }
// the move's name with its real direction: 좌팬 / 우팬, 틸트 업 / 다운, … (en for the frame label)
function moveName(s, lang = 'ko') { const m = MOVES.find(x => x.k === s.move) || MOVES[0], d = moveDir(s), ko = lang === 'ko'; if (!d) return ko ? m.ko : m.en;
  const lr = (v, t = 0.5) => Math.abs(v) < t ? null : v > 0, side = (v, t) => { const r = lr(v, t); return r == null ? '' : ko ? (r ? '우' : '좌') : (r ? ' RIGHT' : ' LEFT'); };
  const ud = (v, t) => Math.abs(v) < t ? '' : ko ? (v > 0 ? ' 업' : ' 다운') : (v > 0 ? ' UP' : ' DOWN');
  if (s.move === 'pan') return ko ? (side(d.pan) ? side(d.pan) + '팬' : m.ko) : m.en + side(d.pan);
  if (s.move === 'whip') return ko ? m.ko + (side(d.pan) ? ' ' + side(d.pan) : '') : m.en + side(d.pan);
  if (s.move === 'tilt') return (ko ? m.ko : m.en) + ud(d.tilt, 0.5);
  if (s.move === 'track' || s.move === 'arc') return ko ? (side(d.rt, 0.05) ? side(d.rt, 0.05) + ' ' : '') + m.ko : m.en + side(d.rt, 0.05);
  return ko ? m.ko : m.en; }
// does the shot really move? a moving preset, an end that differs from the start (blocking), or the end being edited right now.
// Shots migrated from before keyframes carry an end equal to their start: they count as static.
function endDiffers(s) { const e = s.end; if (!e) return false; const c = s.cam, d = e.cam;
  if (Math.hypot(d.x - c.x, d.y - c.y, d.z - c.z) > 0.01 || Math.abs(wrap180(d.pan - c.pan)) > 0.2 || Math.abs(d.tilt - c.tilt) > 0.2 || Math.abs((e.f || s.f) - s.f) > 0.1 || e.afT !== s.afT) return true;
  return Object.keys(e.actors || {}).some(k => s[k] && (Math.hypot(e.actors[k].x - s[k].x, e.actors[k].z - s[k].z) > 0.01 || Math.abs(wrap180(e.actors[k].face - s[k].face)) > 1 || (e.actors[k].pose && e.actors[k].pose !== (s[k].pose || 'stand')))); }
/* ---------- techvis: the numbers the crew sets the shot up from (heights, distances, track, speeds, focus pulls), read from the shot ---------- */
// rows of [label, value, note]; note flags what needs a decision (a fast dolly, a jib, a big focus pull)
function techRows(s) {
  const o = optics(s), k = afKey(s), sb = s[k], d = Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z), rows = [];
  rows.push(['카메라 높이', `${fmt(s.cam.y, 2)}m (렌즈 중심)`, ''], ['피사체까지', `${fmt(d, 2)}m (${castName(k)}, 수평 거리)`, ''],
    ['방향', `팬 ${fmt(s.cam.pan, 0)}° · 틸트 ${fmt(s.cam.tilt, 0)}°${Math.abs(s.cam.roll || 0) >= 1 ? ` · 롤 ${fmt(s.cam.roll, 0)}°` : ''}`, ''],
    ['렌즈', `${fmt(s.f, s.f < 20 ? 1 : 0)}mm (35mm 환산 ${Math.round(o.eq)}mm) · ${stopTxt(s.N)}`, ''], ['초점 · 심도', `${fmtM(o.fd)} · ${fmtM(o.near)}–${fmtM(o.far)}`, '']);
  const e = s.end, len = Math.max(1, s.dur || 3);
  if (!e) { rows.push(['장비', s.move === 'hand' ? '핸드헬드' : '삼각대 (고정)', '']); return rows; }
  const v1 = shotAt(s, 1), track = Math.hypot(e.cam.x - s.cam.x, e.cam.z - s.cam.z), rise = e.cam.y - s.cam.y, dir = moveDir(s), sp = track / len;
  const kit = s.move === 'steadi' ? '스테디캠 · 짐벌' : Math.abs(rise) > 0.4 ? `지브 · 크레인 (높이 ${rise > 0 ? '+' : ''}${fmt(rise, 2)}m)` : track > 0.05 ? (s.move === 'arc' ? '돌리 + 커브 트랙' : '돌리 + 직선 트랙') : '삼각대 (헤드만)';
  rows.push(['장비', kit, '']);
  if (track > 0.05) rows.push(['이동 거리 · 트랙', `${fmt(track, 2)}m 이동 · 트랙 ${fmt(Math.ceil((track + 0.6) * 2) / 2, 1)}m 이상`, '양끝 여유 30cm씩'],
    ['이동 속도', `${fmt(sp, 2)}m/s (${len}초)`, sp > 1.5 ? '아주 빠름 — 그립과 안전 확인' : sp > 0.8 ? '빠른 편' : sp < 0.08 ? '아주 느림 — 슬라이더 · 모터 돌리 추천' : '']);
  if (Math.abs(rise) > 0.05) rows.push(['높이 변화', `${fmt(s.cam.y, 2)} → ${fmt(e.cam.y, 2)}m`, '']);
  if (dir && Math.abs(dir.pan) > 1) rows.push(['팬', `${dir.pan > 0 ? '오른쪽' : '왼쪽'} ${Math.abs(Math.round(dir.pan))}° (${fmt(Math.abs(dir.pan) / len, 0)}°/초)`, Math.abs(dir.pan) / len > 60 ? '휘 팬 속도' : '']);
  if (Math.abs((e.f || s.f) - s.f) > 0.5) rows.push(['줌', `${Math.round(s.f)} → ${Math.round(e.f)}mm`, '']);
  const o1 = optics(v1), pull = Math.abs(o1.fd - o.fd);
  if (pull > 0.05 || e.afT !== s.afT) rows.push(['포커스 풀', `${fmtM(o.fd)} → ${fmtM(o1.fd)}${e.afT !== s.afT ? ` (${castName(s.afT === 'auto' ? k : s.afT)} → ${castName(e.afT)})` : ''}`, pull > 1 && o.near > 0 && o.far - o.near < 0.6 ? '심도가 얕아 큰 풀 — 포커스 풀러 리허설' : '']);
  for (const a of Object.keys(e.actors || {})) { const p = s[a], q = e.actors[a]; if (!p || (a !== 'A' && !p.on)) continue; const w = Math.hypot(q.x - p.x, q.z - p.z); if (w < 0.05) continue;
    const ws = w / len; rows.push([`${castName(a)} 동선`, `${fmt(w, 1)}m · ${fmt(ws, 1)}m/s (${ws > 2.5 ? '뛰기' : ws > 1.6 ? '빠른 걸음' : '걷기'})`, '시작 · 끝 마크에 테이프']); }
  return rows; }
// when people enter or leave the frame during the shot, sampled through its length (any part of the body in frame counts as in)
function frameEvents(s) { const out = [], keys = subjKeys(s); let prev = null;
  for (let i = 0; i <= 60; i++) { const t = i / 60, v = shotAt(s, ease(s, t)), o = optics(v), now = Object.fromEntries(keys.map(k => [k, !!bodyInFrame(v, k, o)]));
    if (prev) keys.forEach(k => { if (prev[k] !== now[k]) out.push({ k, t: t * (s.dur || 3), out: !now[k] }); }); prev = now; }
  return out; }
// play the shot through its length: camera and people on one timeline; the HUD shows the size change and who leaves the frame
function playShot() {
  if (play) return stopPlay(); kfReset(); const i = state.sel, orig = cur(); if (!orig.end) return toast('이 샷은 시작과 끝이 같아요 — 무빙을 고르거나 [끝]을 편집하세요');
  const dur = Math.max(1, orig.dur || 3) * 1000, sz0 = autoSize(shotAt(orig, 0), optics(shotAt(orig, 0))), sz1 = autoSize(shotAt(orig, 1), optics(shotAt(orig, 1)));
  play = { i, orig, view: orig, t0: performance.now(), dur, ev: frameEvents(orig), sizes: sz0 && sz1 && sz0 !== sz1 ? `${sz0} → ${sz1}` : sz0 || '' };
  const step = now => { if (!play) return; const t = clamp((now - play.t0) / dur, 0, 1);
    play.view = shotAt(orig, ease(orig, t)); state.shots[i] = play.view; play.t = t;
    if (mode === 'mon') drawMonitor(); else renderWorld(); pipSoon(); syncKfBar(); { const tot = state.shots.reduce((a, x, j) => a + Math.max(1, (j === i ? orig : x).dur || 3), 0), before = state.shots.slice(0, i).reduce((a, x) => a + Math.max(1, x.dur || 3), 0); tlHead((before + t * dur / 1000) / tot); }
    if (t < 1) play.raf = requestAnimationFrame(step); else play.raf = setTimeout(stopPlay, 700); };
  play.raf = requestAnimationFrame(step); syncKfBar();
}
// the animatic: every shot in story order for its own length, moves and blocking playing, cut to cut — the walk-through of the sequence.
// It reuses `play` one shot at a time (seq marks it), so anything that stops a play (an edit, a tap on the picture) stops the animatic.
let seq = null;
function playSeq(from = 0) { if (seq) return stopSeq(); if (play) stopPlay(); kfReset(); openPane(null); if (mode !== 'mon' && !multi()) setMode('mon');
  const len = s => Math.max(1, s.dur || 3); seq = { i: from, total: state.shots.reduce((a, s) => a + len(s), 0), done: state.shots.slice(0, from).reduce((a, s) => a + len(s), 0) };
  $('#app').classList.add('anim'); $('#animHud').hidden = false; $('#seqBtn').setAttribute('aria-pressed', 'true'); seqShot(from); }
function seqShot(i) { if (!seq) return; if (i >= state.shots.length) return stopSeq(true);
  select(i); const orig = cur(), dur = Math.max(1, orig.dur || 3) * 1000; seq.i = i;
  play = { i, orig, view: orig, t0: performance.now(), dur, ev: [], sizes: '', seq: true };
  const step = now => { if (!play || !seq) return; const t = clamp((now - play.t0) / dur, 0, 1);
    if (orig.end) { play.view = shotAt(orig, ease(orig, t)); state.shots[i] = play.view; }
    drawMonitor(); tlHead((seq.done + t * dur / 1000) / seq.total); $('#animT').textContent = `S${String(i + 1).padStart(2, '0')} · ${fmt(t * dur / 1000, 1)} / ${dur / 1000}초 · 전체 ${mmss(seq.done + t * dur / 1000)} / ${mmss(seq.total)}`;
    if (t < 1) play.raf = requestAnimationFrame(step); else { state.shots[i] = orig; play = null; seq.done += dur / 1000; seqShot(i + 1); } };
  play.raf = requestAnimationFrame(step); }
function stopSeq(end) { if (!seq) return; seq = null; if (play) { cancelAnimationFrame(play.raf); state.shots[play.i] = play.orig; play = null; }
  $('#app').classList.remove('anim'); $('#animHud').hidden = true; $('#seqBtn').setAttribute('aria-pressed', 'false'); renderAll(); if (end) { toast('전체 재생을 마쳤어요'); questMark('play'); } }
function stopPlay() { if (play && play.seq) return stopSeq();
  if (!play) return; cancelAnimationFrame(play.raf); clearTimeout(play.raf); state.shots[play.i] = play.orig; play = null; renderAll(); }
// m.front / m.back override the material of the +f / −f face (a glowing panel front, a monitor screen)
function mBox(out, F, x0, y0, z0, x1, y1, z1, m) {
  const c = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]].map(p => fp3(F, p[0], p[1], p[2]));
  for (const [a, b, cc, d, nx, ny, nz] of BOXF) out.push({ p: [c[a], c[b], c[cc], c[d]], n: fv3(F, nx, ny, nz), m: (nz > 0 && m.front) || (nz < 0 && m.back) || m });
}
// cylinder or cone frustum from base centre c along local axis ax, radius r0 → r1 over length h; caps: 1 = start, 2 = end
function mCyl(out, F, ax, c, r0, r1, h, n, m, caps = 3) {
  const A = ax === 'x' ? [1, 0, 0] : ax === 'y' ? [0, 1, 0] : [0, 0, 1], U = ax === 'x' ? [0, 1, 0] : [1, 0, 0], W = ax === 'z' ? [0, 1, 0] : [0, 0, 1];
  const at = (t, rr, a) => { const cs = Math.cos(a) * rr, sn = Math.sin(a) * rr; return fp3(F, c[0] + A[0] * t + U[0] * cs + W[0] * sn, c[1] + A[1] * t + U[1] * cs + W[1] * sn, c[2] + A[2] * t + U[2] * cs + W[2] * sn); };
  const s0 = [], s1 = [], sl = (r0 - r1) / h;
  for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2; s0.push(at(0, r0, a)); s1.push(at(h, r1, a)); }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = (i + 1) / n * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a);
    out.push({ p: [s0[i], s0[j], s1[j], s1[i]], n: norm(fv3(F, U[0] * cs + W[0] * sn + A[0] * sl, U[1] * cs + W[1] * sn + A[1] * sl, U[2] * cs + W[2] * sn + A[2] * sl)), m }); }
  if (caps & 1 && r0 > 0) out.push({ p: s0, n: fv3(F, -A[0], -A[1], -A[2]), m: m.cap0 || m });
  if (caps & 2 && r1 > 0) out.push({ p: s1, n: fv3(F, A[0], A[1], A[2]), m: m.cap1 || m });
}
function mRod(out, a, b, w, m) { const d = sub3(b, a), L = Math.hypot(d.x, d.y, d.z); if (L < 1e-4) return; mBox(out, dirFrame(a, d), -w / 2, -w / 2, 0, w / 2, w / 2, L, m); }
function mSphere(out, P, R, m, n = 7) { const F = yawFrame(P, 0);
  for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * Math.PI, a1 = a0 + Math.PI / n; mCyl(out, F, 'y', [0, Math.sin(a0) * R, 0], Math.cos(a0) * R, Math.cos(a1) * R, (Math.sin(a1) - Math.sin(a0)) * R, 16, m, 0); } }
function mQuad(out, pts, m) { out.push({ p: pts, n: norm(cross(sub3(pts[1], pts[0]), sub3(pts[3], pts[0]))), m: { ...m, two: true } }); }

// furniture and flats; the lighting still treats each piece as its bounding box
function propFaces(o) {
  const d0 = PROPS[o.type], dm = propDims(o), par = !!PARAM[o.type] || !!d0.free, k = par ? [1, 1, 1] : [o.sx ?? 1, o.sd ?? 1, o.sh ?? 1], F0 = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0);
  const scaled = k.some(v => Math.abs(v - 1) > 1e-3), F = frm(F0.P, mul3(F0.r, k[0]), mul3(F0.u, k[2]), mul3(F0.f, k[1])), out = [];
  const d = par ? { ...d0, w: dm.w, d: dm.d, h: dm.h } : d0, W = d.w / 2, D = d.d / 2;
  const base = { rgb: d.wall ? (FINISH[o.fin] || FINISH.white).rgb : d.free ? bmatOf(o).rgb : d.rgb }, lite = { rgb: base.rgb.map(v => Math.min(0.9, v * 1.4)) }, dark = { rgb: base.rgb.map(v => v * 0.55) };
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m);
  const legs = (ix, iz, w, h, m) => { for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B(sx * (W - ix) - w / 2, 0, sz * (D - iz) - w / 2, sx * (W - ix) + w / 2, h, sz * (D - iz) + w / 2, m); };
  switch (o.type) {
    case 'sofa': { legs(0.1, 0.08, 0.05, 0.1, MAT.wood); B(-W, 0.1, -D, W, 0.4, D, base); B(-W, 0.4, -D, W, d.h, -D + 0.2, base);
      B(-W, 0.4, -D + 0.2, -W + 0.17, 0.63, D, base); B(W - 0.17, 0.4, -D + 0.2, W, 0.63, D, base);
      const cw = (2 * W - 0.34) / 2;
      for (let i = 0; i < 2; i++) { const x0 = -W + 0.17 + i * cw; B(x0 + 0.01, 0.4, -D + 0.2, x0 + cw - 0.01, 0.52, D - 0.01, lite); B(x0 + 0.02, 0.52, -D + 0.2, x0 + cw - 0.02, 0.8, -D + 0.34, lite); }
      break; }
    case 'table': B(-W, 0.71, -D, W, 0.75, D, base); legs(0.07, 0.07, 0.06, 0.71, dark);
      B(-W + 0.08, 0.62, -D + 0.08, W - 0.08, 0.71, -D + 0.1, dark); B(-W + 0.08, 0.62, D - 0.1, W - 0.08, 0.71, D - 0.08, dark); break;
    case 'cafe': mCyl(out, F, 'y', [0, 0.71, 0], W, W, 0.03, 20, base); mCyl(out, F, 'y', [0, 0.03, 0], 0.03, 0.03, 0.68, 8, MAT.black, 0);
      mCyl(out, F, 'y', [0, 0, 0], 0.24, 0.2, 0.03, 16, MAT.black); break;
    case 'chair': legs(0.03, 0.03, 0.035, 0.44, dark); B(-W, 0.44, -D, W, 0.48, D, base);
      B(-W + 0.01, 0.48, -D, -W + 0.045, d.h, -D + 0.035, dark); B(W - 0.045, 0.48, -D, W - 0.01, d.h, -D + 0.035, dark); B(-W, 0.64, -D, W, d.h, -D + 0.03, base); break;
    case 'desk': B(-W, 0.72, -D, W, 0.75, D, base); B(-W + 0.02, 0, -D + 0.02, -W + 0.44, 0.72, D - 0.02, lite);
      for (let i = 0; i < 3; i++) B(-W + 0.05, 0.05 + i * 0.22, D - 0.02, -W + 0.41, 0.23 + i * 0.22, D - 0.008, dark);
      B(W - 0.07, 0, -D + 0.03, W - 0.03, 0.72, -D + 0.07, dark); B(W - 0.07, 0, D - 0.07, W - 0.03, 0.72, D - 0.03, dark); B(-W + 0.44, 0.38, -D + 0.04, W - 0.07, 0.72, -D + 0.06, lite); break;
    case 'bed': { const wd = MAT.wood, linen = { rgb: [0.9, 0.9, 0.88] };
      legs(0.06, 0.06, 0.07, 0.12, wd); B(-W, 0, -D, W, 1.0, -D + 0.07, wd); B(-W, 0.12, -D + 0.07, W, 0.32, D, wd);
      B(-W + 0.03, 0.32, -D + 0.08, W - 0.03, 0.52, D - 0.02, base); B(-W + 0.01, 0.42, -D + 0.75, W - 0.01, 0.56, D - 0.005, { rgb: [0.3, 0.38, 0.52] });
      B(-W + 0.1, 0.52, -D + 0.12, -0.04, 0.64, -D + 0.5, linen); B(0.04, 0.52, -D + 0.12, W - 0.1, 0.64, -D + 0.5, linen); break; }
    case 'shelf': { const t = 0.02, rnd = hashRnd(o.id), pal = [[0.55, 0.12, 0.1], [0.12, 0.25, 0.45], [0.75, 0.68, 0.5], [0.2, 0.35, 0.22], [0.1, 0.1, 0.1], [0.65, 0.5, 0.2]];
      B(-W, 0, -D, -W + t, d.h, D, base); B(W - t, 0, -D, W, d.h, D, base); B(-W + t, 0, -D, W - t, d.h, -D + 0.01, dark);
      const lv = [0.04, 0.42, 0.8, 1.18, 1.56, 1.98]; lv.forEach(y => B(-W + t, y - t, -D + 0.01, W - t, y, D, base));
      lv.slice(0, 5).forEach(y => { let x = -W + t + 0.01;
        while (x < W - 0.12) { const bw = 0.05 + rnd() * 0.12, bh = Math.min(0.34, 0.2 + rnd() * 0.15); if (rnd() < 0.18) { x += bw * 0.6; continue; }
          B(x, y, -D + 0.03, Math.min(W - t - 0.01, x + bw), y + bh, D - 0.03 - rnd() * 0.05, { rgb: pal[Math.floor(rnd() * pal.length)] }); x += bw + 0.004; } });
      break; }
    case 'wall': for (const [x0, x1, y0, y1] of wallPieces(o)) B(x0, y0, -D, x1, y1, D, base); break;
    case 'floor': case 'block': B(-W, 0, -D, W, d.h, D, base); break;
    case 'flatdoor': case 'flatwin': case 'flat': {
      if (o.type === 'flat') B(-W, 0, -D, W, d.h, D, base);
      else if (o.type === 'flatdoor') { const a = dm.dw / 2, t = dm.dh; B(-W, 0, -D, -a - 0.01, d.h, D, base); B(a + 0.01, 0, -D, W, d.h, D, base); B(-a - 0.01, t + 0.01, -D, a + 0.01, d.h, D, base);
        B(-a, 0, -D + 0.015, a, t, D - 0.015, MAT.wood); B(a - 0.13, t * 0.48, D - 0.015, a - 0.07, t * 0.5, D + 0.03, MAT.metal); }
      else { const a = dm.ww / 2, y0 = dm.sill, y1 = dm.sill + dm.wh, ym = (y0 + y1) / 2, wf = { rgb: [0.9, 0.9, 0.88] };
        B(-W, 0, -D, W, y0, D, base); B(-W, y1, -D, W, d.h, D, base); B(-W, y0, -D, -a, y1, D, base); B(a, y0, -D, W, y1, D, base);
        mQuad(out, [fp3(F, -a, y0, 0), fp3(F, a, y0, 0), fp3(F, a, y1, 0), fp3(F, -a, y1, 0)], { rgb: [0.55, 0.7, 0.85], alpha: 0.22 });
        for (let i = 1; i < Math.max(2, Math.round(dm.ww / 0.6)); i++) { const x = -a + 2 * a * i / Math.max(2, Math.round(dm.ww / 0.6)); B(x - 0.02, y0, -0.02, x + 0.02, y1, 0.02, wf); }
        B(-a, ym - 0.02, -0.02, a, ym + 0.02, 0.02, wf); B(-a - 0.05, y0 - 0.04, -D, a + 0.05, y0, D + 0.06, wf); }
      if (o.id && !String(o.id).startsWith('thumb_') && freeWallOf(o)) break; // set into a drawn wall: no timber frame or braces behind it
      for (const [x0, x1, y0, y1] of [[-W, W, 0, 0.06], [-W, W, d.h - 0.06, d.h], [-W, -W + 0.06, 0, d.h], [W - 0.06, W, 0, d.h], [-W, W, d.h / 2 - 0.03, d.h / 2 + 0.03]]) B(x0, y0, -D - 0.02, x1, y1, -D, MAT.wood);
      for (const sx of [-0.35, 0.35]) { mRod(out, fp3(F, sx, 1.8, -D - 0.02), fp3(F, sx, 0.05, -D - 1.05), 0.035, MAT.wood); B(sx - 0.14, 0, -D - 1.25, sx + 0.14, 0.13, -D - 0.95, { rgb: [0.32, 0.29, 0.2] }); }
      break; }
    case 'armchair': legs(0.08, 0.08, 0.05, 0.12, MAT.wood); B(-W, 0.12, -D, W, 0.42, D, base); B(-W, 0.42, -D, W, d.h, -D + 0.18, base);
      B(-W, 0.42, -D + 0.18, -W + 0.15, 0.62, D, base); B(W - 0.15, 0.42, -D + 0.18, W, 0.62, D, base); B(-W + 0.16, 0.42, -D + 0.19, W - 0.16, 0.53, D - 0.02, lite); break;
    case 'counter': { const stone = { rgb: [0.72, 0.71, 0.68] }; B(-W + 0.04, 0, -D + 0.04, W - 0.04, 1.0, D - 0.08, base);
      for (let x = -W + 0.15; x < W - 0.1; x += 0.3) B(x, 0.08, D - 0.08, x + 0.02, 0.95, D - 0.06, dark);
      B(-W, 1.0, -D, W, 1.05, D + 0.05, stone); mCyl(out, F, 'x', [-W + 0.1, 0.22, D + 0.06], 0.018, 0.018, 2 * W - 0.2, 8, MAT.metal); break; }
    case 'stool': mCyl(out, F, 'y', [0, 0.71, 0], 0.19, 0.19, 0.04, 18, base); mCyl(out, F, 'y', [0, 0.03, 0], 0.025, 0.025, 0.68, 8, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 0.28, 0], 0.16, 0.16, 0.018, 18, MAT.metal); mCyl(out, F, 'y', [0, 0, 0], 0.2, 0.18, 0.03, 16, MAT.black); break;
    case 'kitchen': { const stone = { rgb: [0.2, 0.2, 0.21] }; B(-W, 0.1, -D, W, 0.86, D - 0.02, base); B(-W + 0.02, 0, -D, W - 0.02, 0.1, D - 0.07, MAT.black);
      for (let x = -W; x < W - 0.05; x += 0.6) B(x + 0.01, 0.14, D - 0.02, x + 0.59, 0.82, D - 0.01, lite);
      B(-W, 0.86, -D, W, 0.9, D + 0.02, stone); B(0.1, 0.84, -D + 0.12, 0.7, 0.905, D - 0.12, MAT.metal); mRod(out, fp3(F, 0.4, 0.9, -D + 0.07), fp3(F, 0.4, 1.15, -D + 0.07), 0.025, MAT.metal); mRod(out, fp3(F, 0.4, 1.15, -D + 0.07), fp3(F, 0.4, 1.12, -D + 0.25), 0.02, MAT.metal);
      B(-W, 1.45, -D, W, 2.15, -D + 0.35, base); for (let x = -W; x < W - 0.05; x += 0.6) B(x + 0.01, 1.47, -D + 0.35, x + 0.59, 2.13, -D + 0.36, lite); break; }
    case 'fridge': B(-W, 0.02, -D, W, d.h, D - 0.04, base); B(-W + 0.005, 0.02, D - 0.04, W - 0.005, 1.12, D, lite); B(-W + 0.005, 1.14, D - 0.04, W - 0.005, d.h - 0.01, D, lite);
      mRod(out, fp3(F, W - 0.07, 0.6, D + 0.04), fp3(F, W - 0.07, 1.05, D + 0.04), 0.022, MAT.metal); mRod(out, fp3(F, W - 0.07, 1.22, D + 0.04), fp3(F, W - 0.07, 1.6, D + 0.04), 0.022, MAT.metal); break;
    case 'tv': B(-W, 0.05, -D, W, 0.45, D, base); legs(0.06, 0.06, 0.04, 0.05, MAT.black); B(-0.12, 0.45, -0.1, 0.12, 0.47, 0.1, MAT.black); mRod(out, fp3(F, 0, 0.47, 0), fp3(F, 0, 0.56, 0), 0.04, MAT.black);
      B(-0.72, 0.56, -0.03, 0.72, 1.18, 0.02, { ...MAT.black, front: { rgb: [0.012, 0.014, 0.018] } }); break;
    case 'plant': { const rnd = hashRnd(o.id), leaf = [{ rgb: [0.14, 0.3, 0.1] }, { rgb: [0.2, 0.38, 0.14] }, { rgb: [0.1, 0.24, 0.08] }];
      mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.22, 0.4, 16, { rgb: [0.48, 0.24, 0.13] }); mCyl(out, F, 'y', [0, 0.38, 0], 0.2, 0.2, 0.01, 16, { rgb: [0.12, 0.08, 0.05] });
      for (let i = 0; i < 16; i++) { const a = rnd() * Math.PI * 2, up = 0.55 + rnd() * 0.5, base0 = fp3(F, Math.cos(a) * 0.04, 0.4, Math.sin(a) * 0.04), tip = fp3(F, Math.cos(a) * (0.12 + rnd() * 0.18), 0.4 + up * 0.75, Math.sin(a) * (0.12 + rnd() * 0.18));
        mRod(out, base0, tip, 0.012, leaf[2]); const lf = dirFrame(tip, sub3(fp3(F, Math.cos(a) * 0.5, 0.4 + up * 1.05, Math.sin(a) * 0.5), tip)); mBox(out, lf, -0.07, -0.004, 0, 0.07, 0.004, 0.32, leaf[i % 2]); } break; }
    case 'rug': B(-W, 0, -D, W, 0.006, D, base); B(-W + 0.1, 0.006, -D + 0.1, W - 0.1, 0.012, D - 0.1, { rgb: [0.62, 0.5, 0.36] }); B(-W + 0.25, 0.012, -D + 0.25, W - 0.25, 0.014, D - 0.25, base); break;
    case 'car': { const glass = { rgb: [0.015, 0.02, 0.025] }, trim = { rgb: [0.03, 0.03, 0.035] };
      B(-W, 0.3, -D, W, 0.82, D, base); B(-W + 0.02, 0.15, -D - 0.04, W - 0.02, 0.42, -D + 0.1, trim); B(-W + 0.02, 0.15, D - 0.1, W - 0.02, 0.42, D + 0.04, trim);
      B(-W + 0.1, 0.82, -D + 1.15, W - 0.1, 1.38, D - 1.25, glass); B(-W + 0.14, 1.38, -D + 1.3, W - 0.14, 1.45, D - 1.45, base);
      B(-W + 0.12, 0.6, D - 0.005, -W + 0.42, 0.72, D + 0.01, { rgb: [0.85, 0.85, 0.8] }); B(W - 0.42, 0.6, D - 0.005, W - 0.12, 0.72, D + 0.01, { rgb: [0.85, 0.85, 0.8] });
      B(-W + 0.1, 0.62, -D - 0.01, -W + 0.4, 0.72, -D + 0.005, { css: '#E5483A' }); B(W - 0.4, 0.62, -D - 0.01, W - 0.1, 0.72, -D + 0.005, { css: '#E5483A' });
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mCyl(out, F, 'x', [sx > 0 ? W - 0.2 : -W - 0.02, 0.33, sz * (D - 0.8)], 0.33, 0.33, 0.22, 16, { ...MAT.black, cap0: MAT.grey, cap1: MAT.grey }); break; }
    // outdoor
    case 'tree': { const rnd = hashRnd(o.id), bark = { rgb: [0.24, 0.17, 0.11] }, leaf = [base, { rgb: [0.2, 0.36, 0.13] }, { rgb: [0.12, 0.24, 0.08] }];
      mCyl(out, F, 'y', [0, 0, 0], 0.2, 0.13, 2.6, 10, bark, 0);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + rnd(), r = i ? 0.55 + rnd() * 0.3 : 0; mSphere(out, fp3(F, Math.cos(a) * r, 3.4 + rnd() * 0.9 + (i ? 0 : 0.5), Math.sin(a) * r), 0.8 + rnd() * 0.35, leaf[i % 3], 7); }
      break; }
    case 'bush': { const rnd = hashRnd(o.id); for (let i = 0; i < 4; i++) mSphere(out, fp3(F, (i - 1.5) * 0.3, 0.38 + rnd() * 0.1, (rnd() - 0.5) * 0.25), 0.36 + rnd() * 0.12, i % 2 ? base : { rgb: [0.2, 0.36, 0.13] }, 6); break; }
    case 'rock': mSphere(out, fp3(F, -0.12, 0.12, 0), 0.42, base, 5); mSphere(out, fp3(F, 0.25, 0.05, 0.1), 0.3, dark, 5); break;
    case 'fence': for (const x of [-W + 0.05, 0, W - 0.05]) B(x - 0.05, 0, -D, x + 0.05, d.h, D, dark);
      for (const y of [0.25, 0.65, 0.95]) B(-W, y, -0.03, W, y + 0.1, 0.03, base); break;
    case 'parasol': mCyl(out, F, 'y', [0, 0, 0], 0.025, 0.025, 2.2, 8, MAT.metal, 0); mCyl(out, F, 'y', [0, 0, 0], 0.28, 0.28, 0.06, 14, MAT.black);
      mCyl(out, F, 'y', [0, 2.0, 0], 1.2, 0.04, 0.42, 16, { ...base, two: true }, 0); break;
    case 'picnic': { const wd = base; B(-W, 0.72, -0.4, W, 0.76, 0.4, wd); for (const sz of [-1, 1]) B(-W, 0.42, sz * 0.62 - 0.14, W, 0.46, sz * 0.62 + 0.14, wd);
      for (const sx of [-1, 1]) { const x = sx * (W - 0.25); B(x - 0.04, 0, -0.1, x + 0.04, 0.72, 0.1, dark); B(x - 0.04, 0.38, -D, x + 0.04, 0.42, D, dark);
        for (const sz of [-1, 1]) mRod(out, fp3(F, x, 0, sz * 0.7), fp3(F, x, 0.72, sz * 0.1), 0.06, dark); } break; }
    case 'bench': { const iron = { rgb: [0.08, 0.08, 0.09] }; for (const sx of [-1, 1]) { B(sx * (W - 0.12) - 0.03, 0, -D, sx * (W - 0.12) + 0.03, 0.45, D - 0.1, iron); B(sx * (W - 0.12) - 0.03, 0.45, -D, sx * (W - 0.12) + 0.03, d.h, -D + 0.06, iron); }
      for (let i = 0; i < 4; i++) B(-W, 0.42, -D + 0.08 + i * 0.12, W, 0.46, -D + 0.17 + i * 0.12, base);
      for (let i = 0; i < 3; i++) B(-W, 0.55 + i * 0.1, -D, W, 0.62 + i * 0.1, -D + 0.04, base); break; }
    case 'lamp': mCyl(out, F, 'y', [0, 0, 0], 0.12, 0.09, 0.4, 12, base); mCyl(out, F, 'y', [0, 0.4, 0], 0.06, 0.045, 3.75, 10, base, 0);
      mRod(out, fp3(F, 0, 4.1, 0), fp3(F, 0, 4.12, 0.55), 0.05, base); B(-0.14, 3.98, 0.45, 0.14, 4.1, 0.75, base); B(-0.12, 3.96, 0.48, 0.12, 3.98, 0.72, { rgb: [0.9, 0.88, 0.78] }); break;
    case 'bike': { const tyre = { ...MAT.black, cap0: MAT.black, cap1: MAT.black };
      for (const sz of [-1, 1]) mCyl(out, F, 'x', [-0.02, 0.34, sz * 0.52], 0.34, 0.34, 0.04, 18, tyre);
      const P = (y, z) => fp3(F, 0, y, z), bb = P(0.3, 0), seat = P(0.85, -0.18), head = P(0.85, 0.38), rear = P(0.34, -0.52), front = P(0.34, 0.52);
      for (const [a, b] of [[bb, seat], [bb, head], [seat, head], [bb, rear], [seat, rear], [head, front]]) mRod(out, a, b, 0.035, base);
      B(-0.06, 0.88, -0.28, 0.06, 0.93, -0.08, MAT.black); mRod(out, P(0.98, 0.34), P(0.85, 0.38), 0.03, MAT.metal); B(-0.27, 0.97, 0.3, 0.27, 1.0, 0.36, MAT.black); break; }
    case 'cone': B(-W, 0, -D, W, 0.03, D, base); mCyl(out, F, 'y', [0, 0.03, 0], 0.14, 0.025, 0.69, 14, base, 2);
      mCyl(out, F, 'y', [0, 0.32, 0], 0.085, 0.07, 0.1, 14, { rgb: [0.9, 0.9, 0.88] }, 0); break;
    case 'bin': mCyl(out, F, 'y', [0, 0, 0], 0.22, 0.25, 0.88, 16, base); mCyl(out, F, 'y', [0, 0.88, 0], 0.26, 0.24, 0.07, 16, dark); break;
    case 'hydrant': mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.17, 0.05, 12, base); mCyl(out, F, 'y', [0, 0.05, 0], 0.11, 0.11, 0.6, 12, base);
      mCyl(out, F, 'y', [0, 0.65, 0], 0.13, 0.05, 0.15, 12, base); for (const sx of [-1, 1]) mCyl(out, F, 'x', [sx > 0 ? 0.1 : -0.2, 0.45, 0], 0.045, 0.045, 0.1, 10, dark); break;
    case 'apple': B(-W, 0, -D, W, d.h, D, base); for (const sx of [-1, 1]) B(sx * W - 0.004, 0.12, -0.08, sx * W + 0.004, 0.16, 0.08, MAT.black); break;
    // ---- living · bedroom
    case 'coffee': B(-W, 0.38, -D, W, 0.42, D, base); legs(0.05, 0.05, 0.05, 0.38, dark); B(-W + 0.06, 0.1, -D + 0.06, W - 0.06, 0.13, D - 0.06, dark); break;
    case 'nightstand': B(-W, 0.06, -D, W, d.h, D, base); legs(0.03, 0.03, 0.04, 0.06, dark); B(-W + 0.03, 0.32, D, W - 0.03, 0.5, D + 0.01, lite); B(-0.05, 0.4, D + 0.01, 0.05, 0.42, D + 0.03, MAT.metal); break;
    case 'wardrobe': B(-W, 0.05, -D, W, d.h, D - 0.02, base); B(-W, 0, -D, W, 0.05, D - 0.05, dark);
      for (const sx of [-1, 1]) { B(sx < 0 ? -W + 0.01 : 0.005, 0.07, D - 0.02, sx < 0 ? -0.005 : W - 0.01, d.h - 0.02, D, lite); mRod(out, fp3(F, sx * 0.06, 0.9, D + 0.03), fp3(F, sx * 0.06, 1.25, D + 0.03), 0.02, MAT.metal); } break;
    case 'dresser': B(-W, 0.08, -D, W, d.h, D - 0.02, base); legs(0.04, 0.04, 0.05, 0.08, dark);
      for (let i = 0; i < 4; i++) { const y = 0.1 + i * 0.185; B(-W + 0.03, y, D - 0.02, W - 0.03, y + 0.17, D, lite); B(-0.08, y + 0.075, D, 0.08, y + 0.095, D + 0.02, MAT.metal); } break;
    case 'floorlamp': mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.17, 0.03, 16, base); mCyl(out, F, 'y', [0, 0.03, 0], 0.015, 0.015, 1.32, 8, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 1.33, 0], 0.2, 0.13, 0.3, 16, { rgb: [0.92, 0.88, 0.76], two: true }, 0); break;
    case 'mirror': B(-W, 0.05, -0.02, W, d.h, 0.02, base); mQuad(out, [fp3(F, -W + 0.04, 0.09, 0.025), fp3(F, W - 0.04, 0.09, 0.025), fp3(F, W - 0.04, d.h - 0.04, 0.025), fp3(F, -W + 0.04, d.h - 0.04, 0.025)], { rgb: [0.62, 0.68, 0.72] });
      for (const sx of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.06), 1.1, -0.02), fp3(F, sx * (W - 0.06), 0, -D), 0.025, base); break;
    case 'piano': { const ivory = { rgb: [0.92, 0.91, 0.88] }; B(-W, 0, -D, W, d.h, -D + 0.34, base); B(-W, 0.68, -D + 0.34, W, 0.74, D - 0.06, base); B(-W + 0.06, 0.74, -D + 0.36, W - 0.06, 0.765, -D + 0.52, ivory);
      for (let x = -W + 0.1; x < W - 0.1; x += 0.035) B(x, 0.765, -D + 0.36, x + 0.014, 0.78, -D + 0.45, MAT.black);
      for (const sx of [-1, 1]) B(sx * (W - 0.05) - 0.04, 0, D - 0.1, sx * (W - 0.05) + 0.04, 0.68, D - 0.04, base); break; }
    case 'curtain': mCyl(out, F, 'x', [-W - 0.05, d.h - 0.05, 0], 0.015, 0.015, 2 * W + 0.1, 8, MAT.metal);
      for (let i = 0, n = 14; i < n; i++) { const x0 = -W + i * 2 * W / n, z = i % 2 ? 0.03 : -0.03; B(x0, 0.02, z - 0.025, x0 + 2 * W / n + 0.01, d.h - 0.08, z + 0.025, i % 2 ? base : dark); } break;
    // ---- office · school
    case 'officechair': { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mRod(out, fp3(F, 0, 0.08, 0), fp3(F, Math.sin(a) * 0.3, 0.06, Math.cos(a) * 0.3), 0.04, MAT.black); mSphere(out, fp3(F, Math.sin(a) * 0.3, 0.03, Math.cos(a) * 0.3), 0.03, MAT.black, 5); }
      mCyl(out, F, 'y', [0, 0.08, 0], 0.03, 0.03, 0.36, 8, MAT.metal, 0); B(-0.25, 0.44, -0.24, 0.25, 0.52, 0.25, base); B(-0.23, 0.6, -0.3, 0.23, d.h, -0.24, base); mRod(out, fp3(F, 0, 0.5, -0.24), fp3(F, 0, 0.62, -0.28), 0.04, MAT.black);
      for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * 0.26, 0.5, 0), fp3(F, sx * 0.26, 0.68, 0), 0.03, MAT.black); B(sx * 0.26 - 0.03, 0.68, -0.12, sx * 0.26 + 0.03, 0.7, 0.14, MAT.black); } break; }
    case 'schooldesk': { const steel = { rgb: [0.25, 0.3, 0.32] }; B(-W, 0.72, -D, W, 0.76, D, base); legs(0.04, 0.04, 0.03, 0.72, steel); B(-W + 0.05, 0.58, -D + 0.05, W - 0.05, 0.6, D - 0.05, steel); break; }
    case 'whiteboard': { const steel = { rgb: [0.6, 0.62, 0.64] }; B(-W, 0.8, -0.015, W, d.h, 0.015, base); for (const [x0, x1, y0, y1] of [[-W, W, 0.78, 0.82], [-W, W, d.h - 0.03, d.h], [-W, -W + 0.03, 0.8, d.h], [W - 0.03, W, 0.8, d.h]]) B(x0, y0, -0.02, x1, y1, 0.02, steel);
      for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * (W - 0.1), 0.05, 0), fp3(F, sx * (W - 0.1), 1.4, 0), 0.04, steel); B(sx * (W - 0.1) - 0.03, 0, -D, sx * (W - 0.1) + 0.03, 0.05, D, steel); } break; }
    case 'locker': B(-W, 0, -D, W, d.h, D - 0.015, base); for (let i = 0; i < 3; i++) { const x0 = -W + i * 2 * W / 3 + 0.01, x1 = x0 + 2 * W / 3 - 0.02;
        B(x0, 0.05, D - 0.015, x1, d.h - 0.03, D, lite); for (let k = 0; k < 4; k++) B(x0 + 0.06, d.h - 0.2 - k * 0.04, D, x1 - 0.06, d.h - 0.19 - k * 0.04, D + 0.005, dark); B(x1 - 0.06, 0.9, D, x1 - 0.03, 1.0, D + 0.02, MAT.metal); } break;
    case 'filing': B(-W, 0, -D, W, d.h, D - 0.015, base); for (let i = 0; i < 4; i++) { const y = 0.04 + i * 0.315; B(-W + 0.02, y, D - 0.015, W - 0.02, y + 0.3, D, lite); B(-0.08, y + 0.2, D, 0.08, y + 0.22, D + 0.03, MAT.metal); } break;
    case 'podium': mCyl(out, F, 'y', [0, 0, 0], 0.36, 0.3, 0.06, 4, dark); B(-W + 0.06, 0.06, -D + 0.06, W - 0.06, 1.0, D - 0.06, base); B(-W, 1.0, -D, W, d.h, D, lite); mRod(out, fp3(F, 0.15, d.h, D - 0.08), fp3(F, 0.1, d.h + 0.3, D + 0.05), 0.012, MAT.black); break;
    // ---- shop · restaurant
    case 'booth': { const seat = base, tbl = { rgb: [0.25, 0.2, 0.16] };
      for (const sz of [-1, 1]) { B(-W, 0, sz * (D - 0.3) - 0.25, W, 0.45, sz * (D - 0.3) + 0.25, seat); B(-W, 0.45, sz > 0 ? D - 0.12 : -D, W, d.h, sz > 0 ? D : -D + 0.12, seat); }
      B(-W + 0.1, 0.72, -0.28, W - 0.1, 0.76, 0.28, tbl); mCyl(out, F, 'y', [0, 0, 0], 0.05, 0.05, 0.72, 8, MAT.metal, 0); mCyl(out, F, 'y', [0, 0, 0], 0.25, 0.25, 0.02, 12, MAT.metal); break; }
    case 'vending': B(-W, 0, -D, W, d.h, D - 0.03, base); mQuad(out, [fp3(F, -W + 0.08, 0.75, D - 0.02), fp3(F, 0.2, 0.75, D - 0.02), fp3(F, 0.2, d.h - 0.12, D - 0.02), fp3(F, -W + 0.08, d.h - 0.12, D - 0.02)], { rgb: [0.85, 0.9, 0.95] });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) B(-W + 0.12 + c * 0.15, 0.82 + r * 0.24, D - 0.2, -W + 0.22 + c * 0.15, 0.97 + r * 0.24, D - 0.06, { rgb: [[0.9, 0.2, 0.2], [0.2, 0.5, 0.9], [0.95, 0.75, 0.2], [0.2, 0.7, 0.35]][(r + c) % 4] });
      B(0.26, 0.9, D - 0.03, W - 0.08, 1.35, D, MAT.grey); B(-W + 0.1, 0.25, D - 0.03, W - 0.1, 0.45, D, MAT.black); break;
    case 'storeshelf': { const rnd = hashRnd(o.id), pal = [[0.85, 0.2, 0.15], [0.15, 0.45, 0.8], [0.95, 0.8, 0.2], [0.2, 0.65, 0.3], [0.9, 0.9, 0.88], [0.55, 0.3, 0.6]];
      B(-W, 0, -0.03, W, d.h, 0.03, base); for (const sx of [-1, 1]) B(sx * W - 0.03, 0, -D, sx * W + 0.03, d.h, D, base);
      for (const y of [0.1, 0.5, 0.9, 1.3]) { B(-W, y - 0.02, -D, W, y, D, base);
        for (const sz of [-1, 1]) { let x = -W + 0.04; while (x < W - 0.12) { const bw = 0.08 + rnd() * 0.1, bh = 0.12 + rnd() * 0.2; B(x, y, sz > 0 ? 0.05 : -D + 0.04, x + bw, y + bh, sz > 0 ? D - 0.04 : -0.05, { rgb: pal[Math.floor(rnd() * pal.length)] }); x += bw + 0.01; } } } break; }
    case 'register': B(-W, 0, -D, W, 0.92, D, base); B(-W, 0.92, -D, W, d.h, D, lite); B(0.2, 1.0, -0.1, 0.5, 1.02, 0.15, MAT.black); mRod(out, fp3(F, 0.35, 1.02, -0.05), fp3(F, 0.35, 1.25, -0.08), 0.03, MAT.black);
      B(0.18, 1.2, -0.12, 0.52, 1.42, -0.09, { ...MAT.black, front: { rgb: [0.2, 0.35, 0.5] } }); break;
    // ---- bathroom
    case 'bathtub': { const shade = { rgb: base.rgb.map(v => v * 0.8) }; B(-W, 0, -D, W, d.h, -D + 0.07, base); B(-W, 0, D - 0.07, W, d.h, D, base); B(-W, 0, -D, -W + 0.07, d.h, D, base); B(W - 0.07, 0, -D, W, d.h, D, base); B(-W + 0.07, 0, -D + 0.07, W - 0.07, 0.12, D - 0.07, shade);
      mRod(out, fp3(F, -W + 0.12, d.h, 0), fp3(F, -W + 0.12, d.h + 0.2, 0), 0.025, MAT.metal); mRod(out, fp3(F, -W + 0.12, d.h + 0.2, 0), fp3(F, -W + 0.25, d.h + 0.18, 0), 0.022, MAT.metal); break; }
    case 'toilet': mCyl(out, F, 'y', [0, 0, 0.08], 0.13, 0.17, 0.38, 14, base); mCyl(out, F, 'y', [0, 0.38, 0.08], 0.19, 0.19, 0.04, 16, base); B(-W, 0.38, -D, W, d.h, -D + 0.2, base); B(-W - 0.01, d.h, -D - 0.01, W + 0.01, d.h + 0.03, -D + 0.21, base); break;
    case 'sink': mCyl(out, F, 'y', [0, 0, 0], 0.09, 0.12, 0.72, 12, base); B(-W, 0.72, -D, W, d.h, D, base); B(-W + 0.06, d.h - 0.02, -D + 0.12, W - 0.06, d.h + 0.001, D - 0.06, { rgb: base.rgb.map(v => v * 0.78) });
      mRod(out, fp3(F, 0, d.h, -D + 0.06), fp3(F, 0, d.h + 0.15, -D + 0.06), 0.025, MAT.metal); mRod(out, fp3(F, 0, d.h + 0.15, -D + 0.06), fp3(F, 0, d.h + 0.13, -D + 0.18), 0.02, MAT.metal); break;
    // ---- set pieces · film set
    case 'stairs': { const n = 9, run = 2 * D / n, rise = d.h / n; for (let i = 0; i < n; i++) B(-W, 0, -D + i * run, W, (n - i) * rise, -D + (i + 1) * run, i % 2 ? base : lite); break; }
    case 'riser': B(-W, 0.02, -D, W, d.h, D, base); B(-W + 0.03, 0, -D + 0.03, W - 0.03, 0.02, D - 0.03, MAT.black); B(-W, d.h - 0.02, -D, W, d.h, D, { rgb: [0.25, 0.25, 0.26] }); break;
    case 'pillar': B(-W, 0, -D, W, d.h, D, base); B(-W - 0.03, 0, -D - 0.03, W + 0.03, 0.12, D + 0.03, lite); B(-W - 0.03, d.h - 0.1, -D - 0.03, W + 0.03, d.h, D + 0.03, lite); break;
    case 'backdrop': { const steel = MAT.black; for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.1), fp3(F, sx * (W - 0.05), d.h, -D + 0.1), 0.035, steel);
        for (const a of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.05), 0.6, -D + 0.1), fp3(F, sx * (W - 0.05) + a * 0.3, 0, -D + 0.1 + (a > 0 ? 0.3 : -0.05)), 0.025, steel); }
      mCyl(out, F, 'x', [-W, d.h - 0.06, -D + 0.12], 0.05, 0.05, 2 * W, 12, steel); B(-W + 0.1, 0.35, -D + 0.16, W - 0.1, d.h - 0.1, -D + 0.18, base);
      for (let i = 0; i < 6; i++) { const a0 = i / 6 * Math.PI / 2, a1 = (i + 1) / 6 * Math.PI / 2, R = 0.35, z0 = -D + 0.17 + Math.sin(a0) * R, z1 = -D + 0.17 + Math.sin(a1) * R, y0 = 0.35 - Math.sin(Math.PI / 2 - a0) * R + 0.0001, y1 = 0.35 - Math.cos(a1) * R;
        mQuad(out, [fp3(F, -W + 0.1, 0.35 - Math.cos(a0) * R, z0), fp3(F, W - 0.1, 0.35 - Math.cos(a0) * R, z0), fp3(F, W - 0.1, y1, z1), fp3(F, -W + 0.1, y1, z1)], base); }
      B(-W + 0.1, 0, -D + 0.52, W - 0.1, 0.005, D, base); break; }
    case 'director': { const wd = { rgb: [0.35, 0.25, 0.16] }; for (const sz of [-1, 1]) { mRod(out, fp3(F, -W + 0.03, 0, sz * (D - 0.03)), fp3(F, W - 0.03, 0.48, -sz * (D - 0.03)), 0.03, wd); mRod(out, fp3(F, W - 0.03, 0, sz * (D - 0.03)), fp3(F, -W + 0.03, 0.48, -sz * (D - 0.03)), 0.03, wd); }
      B(-W + 0.03, 0.46, -D + 0.03, W - 0.03, 0.5, D - 0.03, base); for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * (W - 0.03), 0.48, -D + 0.04), fp3(F, sx * (W - 0.03), d.h, -D + 0.04), 0.03, wd); B(sx * (W - 0.03) - 0.03, 0.68, -D + 0.04, sx * (W - 0.03) + 0.03, 0.71, D - 0.04, wd); }
      B(-W + 0.03, 0.85, -D + 0.03, W - 0.03, d.h - 0.02, -D + 0.05, base); break; }
    case 'monitorcart': { const steel = MAT.grey; B(-W, 0.15, -D, W, 0.18, D, steel); B(-W, 0.8, -D, W, 0.83, D, steel); for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { mRod(out, fp3(F, sx * (W - 0.03), 0.08, sz * (D - 0.03)), fp3(F, sx * (W - 0.03), 0.95, sz * (D - 0.03)), 0.03, steel); mSphere(out, fp3(F, sx * (W - 0.03), 0.05, sz * (D - 0.03)), 0.05, MAT.black, 5); }
      mRod(out, fp3(F, 0, 0.83, 0), fp3(F, 0, 1.02, 0), 0.04, MAT.black); B(-0.33, 1.02, -0.06, 0.33, d.h, 0.0, { ...MAT.black, front: { rgb: [0.18, 0.28, 0.4] } }); B(-0.2, 0.83, 0.05, 0.2, 0.95, 0.25, MAT.black); break; }
    case 'cstand': { const steel = base; for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; mRod(out, fp3(F, 0, 0.35, 0), fp3(F, Math.sin(a) * 0.33, 0, Math.cos(a) * 0.33), 0.022, steel); }
      mCyl(out, F, 'y', [0, 0, 0], 0.018, 0.018, 2.0, 8, steel, 0); mRod(out, fp3(F, 0, 1.95, 0), fp3(F, 0, 1.95, 0.9), 0.02, steel); B(-0.04, 1.9, -0.04, 0.04, 2.0, 0.04, MAT.black); break; }
    // ---- outdoor · nature
    case 'pine': { const bark = { rgb: [0.27, 0.18, 0.11] }; mCyl(out, F, 'y', [0, 0, 0], 0.16, 0.1, 2.2, 10, bark, 0);
      [[1.6, 1.1, 1.8], [2.9, 0.85, 1.6], [4.1, 0.6, 1.5], [5.1, 0.35, 1.0]].forEach(([y, r, h], i) => mCyl(out, F, 'y', [0, y - 0.6, 0], r * 1.0, 0.02, h, 9, i % 2 ? base : dark)); break; }
    case 'hedge': { const rnd = hashRnd(o.id); B(-W, 0, -D, W, d.h - 0.15, D, base); for (let x = -W + 0.2; x < W; x += 0.35) mSphere(out, fp3(F, x, d.h - 0.2, (rnd() - 0.5) * 0.1), 0.28, x % 0.7 < 0.35 ? base : dark, 5); break; }
    case 'flowerbed': { const rnd = hashRnd(o.id), soil = { rgb: [0.18, 0.12, 0.08] }, pal = [[0.85, 0.15, 0.25], [0.95, 0.85, 0.2], [0.9, 0.5, 0.7], [0.9, 0.9, 0.9], [0.55, 0.3, 0.75]];
      B(-W, 0, -D, W, 0.3, -D + 0.08, base); B(-W, 0, D - 0.08, W, 0.3, D, base); B(-W, 0, -D, -W + 0.08, 0.3, D, base); B(W - 0.08, 0, -D, W, 0.3, D, base); B(-W + 0.08, 0, -D + 0.08, W - 0.08, 0.26, D - 0.08, soil);
      for (let i = 0; i < 18; i++) { const x = -W + 0.15 + rnd() * (2 * W - 0.3), z = -D + 0.15 + rnd() * (2 * D - 0.3); mSphere(out, fp3(F, x, 0.33, z), 0.07, { rgb: [0.15, 0.35, 0.12] }, 4); mSphere(out, fp3(F, x, 0.4, z), 0.045, { rgb: pal[i % pal.length] }, 4); } break; }
    case 'log': mCyl(out, F, 'x', [-W, 0.22, 0], 0.22, 0.2, 2 * W, 12, { ...base, cap0: { rgb: [0.7, 0.55, 0.35] }, cap1: { rgb: [0.7, 0.55, 0.35] } }); break;
    case 'tent': mCyl(out, F, 'y', [0, 0, 0], W * 1.38, 0.03, d.h, 4, { ...base, two: true }, 0); B(-0.35, 0, D * 0.62, 0.35, 0.8, D * 0.66, dark); break;
    case 'campfire': { const rnd = hashRnd(o.id); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; mSphere(out, fp3(F, Math.sin(a) * 0.32, 0.06, Math.cos(a) * 0.32), 0.08 + rnd() * 0.03, i % 2 ? base : dark, 4); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; mRod(out, fp3(F, Math.sin(a) * 0.25, 0.03, Math.cos(a) * 0.25), fp3(F, 0, 0.3, 0), 0.06, { rgb: [0.3, 0.2, 0.12] }); }
      mCyl(out, F, 'y', [0, 0.05, 0], 0.16, 0.02, 0.38, 8, { css: '#FF8A2A', glow: true }, 0); break; }
    // ---- outdoor · street
    case 'busstop': { const glass = { rgb: [0.55, 0.68, 0.78], alpha: 0.25 }; for (const sx of [-1, 1]) for (const sz of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)), fp3(F, sx * (W - 0.05), d.h - 0.1, sz * (D - 0.05)), 0.07, base);
      B(-W, d.h - 0.12, -D, W, d.h, D, base); mQuad(out, [fp3(F, -W + 0.05, 0.15, -D + 0.05), fp3(F, W - 0.05, 0.15, -D + 0.05), fp3(F, W - 0.05, d.h - 0.15, -D + 0.05), fp3(F, -W + 0.05, d.h - 0.15, -D + 0.05)], glass);
      B(-W + 0.3, 0.42, -D + 0.08, W - 0.3, 0.46, -D + 0.45, MAT.metal); B(W - 0.05, 0.5, -D + 0.05, W + 0.01, 2.0, -D + 0.8, { css: '#2E6BD6' }); break; }
    case 'trafficlight': mCyl(out, F, 'y', [0, 0, 0], 0.07, 0.06, 3.0, 10, base, 0); B(-0.16, 2.9, -0.13, 0.16, 3.6, 0.13, MAT.black);
      ['#E5483A', '#F2B22E', '#2FBF71'].forEach((c, i) => mCyl(out, F, 'z', [0, 3.47 - i * 0.22, 0.13], 0.08, 0.08, 0.02, 12, { css: c, glow: i === 0 })); break;
    case 'streetsign': mCyl(out, F, 'y', [0, 0, 0], 0.035, 0.035, 2.4, 8, MAT.metal, 0); B(-W, 1.7, 0.035, W, d.h, 0.06, base); B(-W + 0.04, 1.74, 0.06, W - 0.04, d.h - 0.04, 0.065, { rgb: [0.92, 0.92, 0.9] }); break;
    case 'bollard': mCyl(out, F, 'y', [0, 0, 0], W, W * 0.9, d.h, 12, base); mCyl(out, F, 'y', [0, d.h * 0.7, 0], W * 0.93, W * 0.93, 0.08, 12, MAT.black, 0); break;
    case 'guardrail': for (let x = -W + 0.1; x <= W; x += 1.4) B(x - 0.05, 0, -0.05, x + 0.05, d.h, 0.05, dark); B(-W, d.h - 0.35, 0.05, W, d.h - 0.05, D, base); break;
    case 'crosswalk': for (let i = 0, n = 8; i < n; i++) { const x0 = -W + i * 2 * W / n; B(x0, 0, -D, x0 + W / n, d.h, D, base); } break;
    case 'motorbike': { const tyre = { ...MAT.black, cap0: MAT.grey, cap1: MAT.grey }; for (const sz of [-1, 1]) mCyl(out, F, 'x', [-0.07, 0.32, sz * 0.68], 0.32, 0.32, 0.14, 16, tyre);
      B(-0.18, 0.35, -0.55, 0.18, 0.75, 0.45, base); B(-0.15, 0.75, -0.6, 0.15, 0.86, 0.05, MAT.black); B(-0.2, 0.7, 0.1, 0.2, 0.95, 0.45, base);
      mRod(out, fp3(F, 0, 0.95, 0.45), fp3(F, 0, 0.32, 0.7), 0.05, MAT.metal); B(-0.36, 1.08, 0.42, 0.36, 1.12, 0.48, MAT.black); mRod(out, fp3(F, 0, 0.95, 0.45), fp3(F, 0, 1.1, 0.45), 0.04, MAT.black); break; }
    case 'van': { const glass = { rgb: [0.015, 0.02, 0.025] }, trim = { rgb: [0.03, 0.03, 0.035] };
      B(-W, 0.35, -D, W, d.h - 0.05, D - 0.9, base); B(-W, 0.35, D - 0.9, W, 1.15, D, base); B(-W + 0.05, 1.15, D - 0.9, W - 0.05, d.h - 0.15, D - 0.75, glass);
      B(-W - 0.005, 1.2, -D + 0.6, W + 0.005, 1.65, D - 1.0, glass); B(-W + 0.02, 0.18, -D - 0.04, W - 0.02, 0.45, -D + 0.1, trim); B(-W + 0.02, 0.18, D - 0.1, W - 0.02, 0.45, D + 0.04, trim);
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mCyl(out, F, 'x', [sx > 0 ? W - 0.2 : -W - 0.02, 0.35, sz * (D - 0.9)], 0.35, 0.35, 0.22, 16, { ...MAT.black, cap0: MAT.grey, cap1: MAT.grey }); break; }
    case 'stall': { const tarp = base, wd = { rgb: [0.45, 0.32, 0.2] }; for (const sx of [-1, 1]) for (const sz of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)), fp3(F, sx * (W - 0.05), d.h - 0.2, sz * (D - 0.05)), 0.05, MAT.metal);
      B(-W - 0.1, d.h - 0.22, -D - 0.1, W + 0.1, d.h, D + 0.1, { ...tarp, two: true }); B(-W, 0.9, -D, -W + 0.02, d.h - 0.22, D, { ...tarp, two: true }); B(W - 0.02, 0.9, -D, W, d.h - 0.22, D, { ...tarp, two: true });
      B(-W + 0.1, 0, D - 0.6, W - 0.1, 0.85, D - 0.1, wd); B(-W + 0.1, 0.85, D - 0.62, W - 0.1, 0.9, D - 0.05, { rgb: [0.75, 0.74, 0.72] }); break; }
    // ---- warehouse · construction
    case 'crate': B(-W, 0, -D, W, d.h, D, base); for (const y of [0.04, d.h / 2, d.h - 0.06]) for (const sz of [-1, 1]) B(-W - 0.005, y, sz * D - 0.005, W + 0.005, y + 0.05, sz * D + 0.005, dark); break;
    case 'barrel': mCyl(out, F, 'y', [0, 0, 0], W, W, d.h, 16, { ...base, cap1: { rgb: base.rgb.map(v => v * 0.8) } }); for (const y of [0.28, 0.6]) mCyl(out, F, 'y', [0, y, 0], W + 0.01, W + 0.01, 0.03, 16, dark, 0); break;
    case 'pallet': for (const y of [0, d.h - 0.025]) for (let i = 0, n = y ? 7 : 3; i < n; i++) { const z0 = -D + i * (2 * D - 0.1) / (n - 1); B(-W, y, z0, W, y + 0.025, z0 + 0.1, base); }
      for (const sx of [-1, 0, 1]) B(sx * (W - 0.05) - 0.05, 0.025, -D, sx * (W - 0.05) + 0.05, d.h - 0.025, D, dark); break;
    case 'ladder': { for (const sz of [-1, 1]) { for (const sx of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.03), 0, sz * D), fp3(F, sx * (W - 0.06), d.h, sz * 0.05), 0.04, base);
        if (sz > 0) for (let i = 1; i < 6; i++) { const t = i / 6, z = D * (1 - t) + 0.05 * t; B(-W + 0.04 + t * 0.03, t * d.h - 0.015, z - 0.04, W - 0.04 - t * 0.03, t * d.h + 0.015, z + 0.04, base); } }
      B(-W, d.h - 0.04, -0.12, W, d.h, 0.12, { css: '#E8A317' }); break; }
    // ---- music · performance
    case 'drums': { const shell = base, head = { rgb: [0.92, 0.91, 0.88] }, brass = { rgb: [0.75, 0.6, 0.25] };
      mCyl(out, F, 'z', [0, 0.28, 0.1], 0.28, 0.28, 0.4, 18, { ...shell, cap0: head, cap1: head });
      for (const [x, y, z, r] of [[-0.18, 0.72, 0.2, 0.15], [0.18, 0.72, 0.2, 0.15]]) mCyl(out, F, 'y', [x, y - 0.18, z], r, r, 0.18, 14, { ...shell, cap1: head });
      mCyl(out, F, 'y', [0.55, 0.35, 0.05], 0.22, 0.22, 0.25, 16, { ...shell, cap1: head }); mCyl(out, F, 'y', [-0.45, 0.55, -0.15], 0.17, 0.17, 0.12, 14, { rgb: [0.7, 0.7, 0.72], cap1: head });
      for (const [x, z, h] of [[-0.7, 0.15, 1.05], [0.75, 0.35, 1.15], [-0.6, -0.3, 0.85]]) { mRod(out, fp3(F, x, 0, z), fp3(F, x, h, z), 0.025, MAT.metal); mCyl(out, F, 'y', [x, h, z], 0.22, 0.22, 0.01, 16, brass); }
      mCyl(out, F, 'y', [0, 0, -0.45], 0.17, 0.17, 0.5, 12, MAT.black); break; }
    case 'micstand': for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; mRod(out, fp3(F, 0, 0.12, 0), fp3(F, Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22), 0.02, base); }
      mCyl(out, F, 'y', [0, 0.1, 0], 0.012, 0.012, 1.45, 8, base, 0); mRod(out, fp3(F, 0, d.h - 0.05, 0), fp3(F, 0, d.h - 0.02, 0.16), 0.03, MAT.black); mSphere(out, fp3(F, 0, d.h - 0.02, 0.18), 0.03, MAT.metal, 5); break;
    case 'amp': B(-W, 0, -D, W, d.h, D, base); B(-W + 0.03, 0.04, D, W - 0.03, d.h - 0.12, D + 0.005, { rgb: [0.15, 0.14, 0.12] }); B(-W + 0.03, d.h - 0.11, D, W - 0.03, d.h - 0.03, D + 0.005, { rgb: [0.75, 0.65, 0.4] }); break;
    case 'speaker': B(-W, 0, -D, W, d.h, D, base); mCyl(out, F, 'z', [0, 0.32, D - 0.01], 0.18, 0.18, 0.02, 16, { rgb: [0.12, 0.12, 0.12] }); mCyl(out, F, 'z', [0, 0.75, D - 0.01], 0.09, 0.09, 0.02, 12, { rgb: [0.12, 0.12, 0.12] }); break;
    case 'synth': { for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * 0.35, 0, -0.2), fp3(F, -sx * 0.35, 0.82, 0.05), 0.035, MAT.metal); mRod(out, fp3(F, sx * 0.35, 0, 0.2), fp3(F, -sx * 0.35, 0.82, -0.05), 0.035, MAT.metal); }
      B(-W, 0.82, -D + 0.1, W, 0.9, D - 0.1, base); B(-W + 0.05, 0.9, -D + 0.2, W - 0.05, 0.92, D - 0.12, { rgb: [0.92, 0.91, 0.88] }); for (let x = -W + 0.06; x < W - 0.06; x += 0.032) B(x, 0.92, -D + 0.2, x + 0.013, 0.935, -D + 0.32, MAT.black); break; }
    case 'cooler': { const glass = { rgb: [0.6, 0.75, 0.85], alpha: 0.3 }, pal = [[0.85, 0.15, 0.15], [0.15, 0.45, 0.85], [0.95, 0.75, 0.2], [0.2, 0.65, 0.3]];
      B(-W, 0, -D, W, d.h, D - 0.04, base); B(-W, d.h - 0.22, D - 0.04, W, d.h, D, { css: '#E5483A' });
      for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) B(-W + 0.08 + c * 0.13, 0.12 + r * 0.33, D - 0.3, -W + 0.17 + c * 0.13, 0.36 + r * 0.33, D - 0.08, { rgb: pal[(r + c) % 4] });
      for (const x of [-W + 0.04, 0.005]) mQuad(out, [fp3(F, x, 0.08, D - 0.03), fp3(F, x + W - 0.045, 0.08, D - 0.03), fp3(F, x + W - 0.045, d.h - 0.24, D - 0.03), fp3(F, x, d.h - 0.24, D - 0.03)], glass); break; }
    case 'schoolchair': { const steel = { rgb: [0.25, 0.3, 0.32] }; legs(0.03, 0.03, 0.025, 0.44, steel); B(-W, 0.44, -D, W, 0.47, D, base); B(-W + 0.02, 0.58, -D, W - 0.02, d.h, -D + 0.025, base);
      for (const sx of [-1, 1]) B(sx * (W - 0.03) - 0.012, 0.47, -D, sx * (W - 0.03) + 0.012, 0.6, -D + 0.025, steel); break; }
    case 'cubicle': B(-W, 0.02, -D, W, d.h, D, base); B(-W, 0, -D - 0.01, W, 0.04, D + 0.01, MAT.grey); B(-W - 0.02, 0, -D - 0.01, -W, d.h, D + 0.01, MAT.grey); B(W, 0, -D - 0.01, W + 0.02, d.h, D + 0.01, MAT.grey); break;
    case 'watercooler': B(-W, 0, -D, W, 0.95, D, base); B(-W + 0.06, 0.55, D, W - 0.06, 0.75, D + 0.01, MAT.grey); mCyl(out, F, 'y', [0, 0.95, 0], 0.15, 0.15, 0.3, 14, { rgb: [0.45, 0.65, 0.9], alpha: 0.5 }); break;
    case 'printer': B(-W, 0, -D, W, 0.85, D, base); B(-W, 0.85, -D, W, 1.0, D - 0.15, lite); B(-W + 0.05, 1.0, -D + 0.05, W - 0.05, d.h, D - 0.2, MAT.grey); B(0.05, 0.88, D - 0.15, W - 0.04, 0.95, D, MAT.black);
      for (let i = 0; i < 3; i++) B(-W + 0.04, 0.1 + i * 0.24, D, W - 0.04, 0.3 + i * 0.24, D + 0.01, lite); break;
    case 'showerbooth': { const glass = { rgb: [0.75, 0.85, 0.9], alpha: 0.22 }; B(-W, 0, -D, W, 0.1, D, base);
      for (const [a, b] of [[[-W, -D], [W, -D]], [[W, -D], [W, D]], [[-W, D], [W, D]], [[-W, -D], [-W, D]]]) mQuad(out, [fp3(F, a[0], 0.1, a[1]), fp3(F, b[0], 0.1, b[1]), fp3(F, b[0], d.h, b[1]), fp3(F, a[0], d.h, a[1])], glass);
      for (const [x, z] of [[-W, -D], [W, -D], [W, D], [-W, D]]) B(x - 0.02, 0.1, z - 0.02, x + 0.02, d.h, z + 0.02, MAT.metal); mRod(out, fp3(F, 0, 1.9, -D + 0.05), fp3(F, 0, 1.9, -D + 0.25), 0.03, MAT.metal); break; }
    case 'hospitalbed': { const steel = MAT.metal, linen = { rgb: [0.85, 0.9, 0.95] }; legs(0.08, 0.1, 0.04, 0.45, steel);
      B(-W, 0.45, -D, W, 0.6, D, steel); B(-W + 0.03, 0.6, -D + 0.05, W - 0.03, 0.75, D - 0.05, linen); B(-W + 0.03, 0.75, -D + 0.05, W - 0.03, 0.85, -D + 0.55, linen);
      B(-W, 0.45, -D, W, d.h, -D + 0.05, steel); B(-W, 0.45, D - 0.05, W, 0.85, D, steel); for (const sx of [-1, 1]) B(sx * W - 0.02, 0.62, -D + 0.5, sx * W + 0.02, 0.85, D - 0.5, steel); break; }
    case 'ivstand': for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mRod(out, fp3(F, 0, 0.08, 0), fp3(F, Math.sin(a) * 0.24, 0.02, Math.cos(a) * 0.24), 0.025, base); }
      mCyl(out, F, 'y', [0, 0.05, 0], 0.012, 0.012, 1.8, 8, base, 0); mRod(out, fp3(F, -0.12, 1.82, 0), fp3(F, 0.12, 1.82, 0), 0.02, base); B(0.06, 1.5, -0.04, 0.14, 1.78, 0.04, { rgb: [0.85, 0.92, 0.95], alpha: 0.6 }); break;
    case 'fountain': { const water = { rgb: [0.4, 0.62, 0.8], alpha: 0.65 }; mCyl(out, F, 'y', [0, 0, 0], W, W, 0.45, 20, base); mCyl(out, F, 'y', [0, 0.38, 0], W - 0.12, W - 0.12, 0.05, 20, water);
      mCyl(out, F, 'y', [0, 0.45, 0], 0.15, 0.12, 0.55, 12, base); mCyl(out, F, 'y', [0, 0.95, 0], 0.55, 0.45, 0.12, 16, base); mCyl(out, F, 'y', [0, 1.07, 0], 0.08, 0.02, 0.25, 8, water); break; }
    case 'campchair': { const fr = MAT.black; for (const sz of [-1, 1]) { mRod(out, fp3(F, -W + 0.03, 0, sz * (D - 0.03)), fp3(F, W - 0.03, 0.42, -sz * (D - 0.03)), 0.02, fr); mRod(out, fp3(F, W - 0.03, 0, sz * (D - 0.03)), fp3(F, -W + 0.03, 0.42, -sz * (D - 0.03)), 0.02, fr); }
      B(-W + 0.03, 0.36, -D + 0.05, W - 0.03, 0.42, D - 0.05, { ...base, two: true }); B(-W + 0.03, 0.42, -D + 0.03, W - 0.03, d.h, -D + 0.07, { ...base, two: true }); break; }
    case 'watertank': mCyl(out, F, 'y', [0, 0.3, 0], W - 0.05, W - 0.05, d.h - 0.4, 18, base); mCyl(out, F, 'y', [0, d.h - 0.1, 0], W - 0.05, 0.25, 0.1, 18, base);
      B(-W, 0, -W, W, 0.3, W, MAT.grey); break;
    case 'acunit': B(-W, 0.05, -D, W, d.h, D, base); mCyl(out, F, 'z', [-0.12, 0.33, D - 0.01], 0.22, 0.22, 0.02, 18, MAT.grey); for (let i = 0; i < 6; i++) B(-0.32 + i * 0.01, 0.12 + i * 0.07, D + 0.005, 0.1, 0.13 + i * 0.07, D + 0.012, MAT.grey);
      B(-W + 0.05, 0, -D + 0.05, -W + 0.12, 0.05, D - 0.05, MAT.black); B(W - 0.12, 0, -D + 0.05, W - 0.05, 0.05, D - 0.05, MAT.black); break;
    case 'slide': { const steel = { rgb: [0.2, 0.45, 0.75] }; for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.05), fp3(F, sx * (W - 0.05), 1.55, -D + 0.05), 0.06, steel); mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.75), fp3(F, sx * (W - 0.05), 1.55, -D + 0.75), 0.06, steel); }
      B(-W, 1.45, -D, W, 1.55, -D + 0.8, steel); for (let i = 1; i < 6; i++) B(-W + 0.1, i * 0.27 - 0.02, -D - 0.02, W - 0.1, i * 0.27 + 0.02, -D + 0.04, steel);
      const sl = 12; for (let i = 0; i < sl; i++) { const t0 = i / sl, t1 = (i + 1) / sl, z0 = -D + 0.8 + t0 * (2 * D - 0.8), z1 = -D + 0.8 + t1 * (2 * D - 0.8), y0 = 1.5 * (1 - t0) + 0.15, y1 = 1.5 * (1 - t1) + 0.15;
        mQuad(out, [fp3(F, -W + 0.12, y0, z0), fp3(F, W - 0.12, y0, z0), fp3(F, W - 0.12, y1, z1), fp3(F, -W + 0.12, y1, z1)], base); for (const sx of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.12), y0 + 0.12, z0), fp3(F, sx * (W - 0.12), y1 + 0.12, z1), 0.03, base); } break; }
    case 'swing': { const steel = { rgb: [0.2, 0.45, 0.75] }; for (const sx of [-1, 1]) for (const sz of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)), fp3(F, sx * (W - 0.05), d.h, 0), 0.06, steel);
      mCyl(out, F, 'x', [-W, d.h, 0], 0.05, 0.05, 2 * W, 10, steel); for (const x of [-0.6, 0.6]) { for (const dx of [-0.2, 0.2]) mRod(out, fp3(F, x + dx, d.h, 0), fp3(F, x + dx, 0.45, 0), 0.015, MAT.metal); B(x - 0.23, 0.42, -0.1, x + 0.23, 0.46, 0.1, base); } break; }
    case 'dining': B(-W, 0.71, -D, W, 0.75, D, base); legs(0.08, 0.08, 0.07, 0.71, dark); B(-W + 0.1, 0.63, -D + 0.1, W - 0.1, 0.71, -D + 0.12, dark); B(-W + 0.1, 0.63, D - 0.12, W - 0.1, 0.71, D - 0.1, dark); break;
    case 'meeting': B(-W, 0.71, -D, W, 0.75, D, base); for (const sx of [-1, 1]) { const x = sx * (W - 0.55); B(x - 0.04, 0.04, -D + 0.3, x + 0.04, 0.71, D - 0.3, dark); B(x - 0.25, 0, -D + 0.2, x + 0.25, 0.04, D - 0.2, dark); } break;
    case 'bunkbed': { const linen = { rgb: [0.9, 0.9, 0.88] }; legs(0.035, 0.035, 0.07, d.h, base);
      for (const y of [0.3, 1.2]) { B(-W, y, -D, W, y + 0.1, D, base); B(-W + 0.04, y + 0.1, -D + 0.05, W - 0.04, y + 0.24, D - 0.05, linen); B(-W + 0.12, y + 0.24, -D + 0.1, W - 0.12, y + 0.32, -D + 0.5, lite); }
      B(-W, 1.3, -D, -W + 0.03, 1.62, D, base); B(W - 0.03, 1.3, -D, W, 1.62, D - 0.55, base); for (let i = 0; i < 4; i++) B(W - 0.02, 0.25 + i * 0.3, D - 0.5, W + 0.015, 0.29 + i * 0.3, D - 0.08, dark); break; }
    case 'crib': { legs(0.025, 0.025, 0.05, d.h, base); B(-W, 0.35, -D, W, 0.42, D, base); B(-W + 0.03, 0.42, -D + 0.03, W - 0.03, 0.5, D - 0.03, { rgb: [0.92, 0.92, 0.9] });
      for (const sx of [-1, 1]) { B(sx * W - 0.02, d.h - 0.04, -D, sx * W + 0.02, d.h, D, base); for (let z = -D + 0.1; z < D - 0.05; z += 0.11) B(sx * W - 0.012, 0.42, z - 0.012, sx * W + 0.012, d.h - 0.04, z + 0.012, lite); }
      for (const sz of [-1, 1]) B(-W, 0.42, sz * D - 0.015, W, d.h, sz * D + 0.015, base); break; }
    case 'vanity': B(-W, 0.72, -D, W, 0.76, D, base); legs(0.04, 0.04, 0.04, 0.72, dark); B(-W + 0.05, 0.6, -D + 0.03, W - 0.05, 0.72, D - 0.01, lite); B(-0.32, 0.76, -D, 0.32, d.h, -D + 0.03, base);
      mQuad(out, [fp3(F, -0.28, 0.8, -D + 0.035), fp3(F, 0.28, 0.8, -D + 0.035), fp3(F, 0.28, d.h - 0.04, -D + 0.035), fp3(F, -0.28, d.h - 0.04, -D + 0.035)], { rgb: [0.62, 0.68, 0.72] });
      B(-W + 0.12, 0.76, -0.05, -W + 0.2, 0.9, 0.03, { rgb: [0.8, 0.4, 0.5] }); B(W - 0.25, 0.76, -0.08, W - 0.1, 0.82, 0.06, { rgb: [0.85, 0.8, 0.7] }); break;
    case 'fireplace': B(-W, 0, -D, -W + 0.3, 1.0, D, base); B(W - 0.3, 0, -D, W, 1.0, D, base); B(-W + 0.3, 0.7, -D, W - 0.3, 1.0, D, base); B(-W + 0.3, 0, -D, W - 0.3, 0.7, -D + 0.08, MAT.black);
      B(-W - 0.05, 1.0, -D, W + 0.05, 1.08, D + 0.06, MAT.wood); B(-W + 0.15, 1.08, -D, W - 0.15, d.h, D - 0.12, base); B(-W + 0.3, 0, -D + 0.08, W - 0.3, 0.03, D, MAT.grey);
      mCyl(out, F, 'x', [-0.26, 0.09, 0], 0.055, 0.055, 0.52, 8, MAT.wood); mCyl(out, F, 'x', [-0.2, 0.17, -0.05], 0.05, 0.05, 0.42, 8, MAT.wood);
      mCyl(out, F, 'y', [-0.08, 0.2, -0.02], 0.09, 0, 0.3, 8, { rgb: [0.95, 0.5, 0.1] }, 0); mCyl(out, F, 'y', [0.1, 0.2, -0.04], 0.07, 0, 0.22, 8, { rgb: [0.98, 0.72, 0.15] }, 0); break;
    case 'beanbag': mCyl(out, F, 'y', [0, 0, 0], W * 0.88, W, 0.2, 16, base, 1); mCyl(out, F, 'y', [0, 0.2, 0], W, W * 0.74, 0.25, 16, base, 0); mCyl(out, F, 'y', [0, 0.45, -0.08], W * 0.74, 0.2, d.h - 0.45, 16, lite, 2); break;
    case 'fan': mCyl(out, F, 'y', [0, 0, 0], 0.19, 0.16, 0.04, 16, base); mCyl(out, F, 'y', [0, 0.04, 0], 0.016, 0.016, 0.9, 8, MAT.metal, 0); B(-0.05, 0.9, -0.14, 0.05, 1.04, -0.02, base);
      mCyl(out, F, 'z', [0, 0.98, -0.03], 0.2, 0.2, 0.1, 18, { rgb: [0.7, 0.72, 0.74], alpha: 0.35, two: true }); mCyl(out, F, 'z', [0, 0.98, 0], 0.04, 0.04, 0.05, 10, MAT.grey);
      for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.4; mRod(out, fp3(F, 0, 0.98, 0.025), fp3(F, Math.cos(a) * 0.17, 0.98 + Math.sin(a) * 0.17, 0.025), 0.05, { rgb: [0.3, 0.5, 0.75] }); } break;
    case 'aquarium': { const rnd = hashRnd(o.id); B(-W, 0, -D, W, 0.7, D, base); B(-W + 0.01, 0.7, -D + 0.01, W - 0.01, 0.76, D - 0.01, { rgb: [0.75, 0.7, 0.55] });
      for (let i = 0; i < 4; i++) { const x = -W + 0.15 + rnd() * (2 * W - 0.3); B(x - 0.012, 0.76, -0.02, x + 0.012, 0.9 + rnd() * 0.22, 0.02, { rgb: [0.15, 0.5, 0.2] }); }
      for (let i = 0; i < 4; i++) { const x = -W + 0.15 + rnd() * (2 * W - 0.3), y = 0.85 + rnd() * 0.25; B(x - 0.04, y, -0.012, x + 0.04, y + 0.035, 0.012, { rgb: [[0.95, 0.5, 0.1], [0.9, 0.2, 0.2], [0.95, 0.85, 0.2]][i % 3] }); }
      B(-W + 0.005, 0.7, -D + 0.005, W - 0.005, 1.22, D - 0.005, { rgb: [0.3, 0.6, 0.78], alpha: 0.4 }); B(-W, 1.22, -D, W, d.h, D, MAT.black); break; }
    case 'easel': for (const sx of [-1, 1]) mRod(out, fp3(F, sx * 0.28, 0, 0.2), fp3(F, sx * 0.04, d.h, 0), 0.035, base); mRod(out, fp3(F, 0, 0, -0.28), fp3(F, 0, d.h - 0.1, 0), 0.035, base);
      B(-0.3, 0.75, 0.06, 0.3, 0.78, 0.17, base); B(-0.27, 0.78, 0.1, 0.27, 1.45, 0.12, { rgb: [0.93, 0.92, 0.88] }); B(-0.16, 0.95, 0.12, 0.1, 1.25, 0.124, { rgb: [0.3, 0.5, 0.7] }); break;
    case 'coffeebar': B(-W, 0, -D, W, 0.9, D, base); B(-W - 0.02, 0.9, -D - 0.02, W + 0.02, 0.94, D + 0.02, dark); B(-0.5, 0.94, -0.2, 0.05, 1.36, 0.18, MAT.metal); B(-0.42, 1.1, 0.18, -0.03, 1.2, 0.25, MAT.black);
      B(-0.48, 0.94, 0.18, 0.03, 0.97, 0.27, MAT.grey); mCyl(out, F, 'y', [0.35, 0.94, 0], 0.08, 0.08, 0.25, 12, MAT.black); mCyl(out, F, 'y', [0.35, 1.19, 0], 0.06, 0.1, d.h - 1.19, 12, { rgb: [0.5, 0.35, 0.2], alpha: 0.6 });
      for (let i = 0; i < 3; i++) mCyl(out, F, 'y', [-0.4 + i * 0.12, 1.36, 0], 0.04, 0.045, 0.06, 10, { rgb: [0.93, 0.93, 0.9] }); break;
    case 'showcase': { const glass = { rgb: [0.7, 0.82, 0.9], alpha: 0.25 }, pal = [[0.95, 0.85, 0.7], [0.55, 0.3, 0.2], [0.95, 0.6, 0.7], [0.98, 0.9, 0.5]]; B(-W, 0, -D, W, 0.5, D, base); B(-W + 0.02, 0.86, -D + 0.02, W - 0.02, 0.88, D - 0.02, lite);
      for (let i = 0; i < 4; i++) { mCyl(out, F, 'y', [-W + 0.2 + i * (2 * W - 0.4) / 3, 0.5, 0.05], 0.1, 0.1, 0.09, 12, { rgb: pal[i] }); mCyl(out, F, 'y', [-W + 0.2 + i * (2 * W - 0.4) / 3, 0.88, 0], 0.08, 0.08, 0.07, 12, { rgb: pal[(i + 2) % 4] }); }
      B(-W, 0.5, -D, W, d.h, D, glass); B(-W, d.h - 0.03, -D, W, d.h, D, dark); break; }
    case 'stove': B(-W, 0, -D, W, 0.86, D, base); B(-W, 0.86, -D, W, 0.9, D, MAT.black); B(-W, 0.9, -D, W, d.h, -D + 0.04, base); B(-W + 0.08, 0.22, D, W - 0.08, 0.62, D + 0.008, MAT.black);
      mRod(out, fp3(F, -W + 0.1, 0.7, D + 0.03), fp3(F, W - 0.1, 0.7, D + 0.03), 0.02, MAT.metal);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) mCyl(out, F, 'y', [sx * 0.14, 0.9, sz * 0.14], 0.09, 0.09, 0.015, 12, MAT.grey); break;
    case 'menuboard': { const board = { rgb: [0.09, 0.1, 0.1] }; for (const sz of [-1, 1]) { mQuad(out, [fp3(F, -W + 0.03, 0.08, sz * (D - 0.02)), fp3(F, W - 0.03, 0.08, sz * (D - 0.02)), fp3(F, W - 0.03, d.h - 0.03, sz * 0.03), fp3(F, -W + 0.03, d.h - 0.03, sz * 0.03)], board);
        for (const sx of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.02), 0, sz * D), fp3(F, sx * (W - 0.02), d.h, sz * 0.02), 0.035, base);
        for (let i = 0; i < 3; i++) { const t = 0.3 + i * 0.2, z = sz * (D - 0.02 - (D - 0.05) * t) + sz * 0.006; mRod(out, fp3(F, -W + 0.12, 0.08 + (d.h - 0.11) * t, z), fp3(F, W - 0.12 - i * 0.08, 0.08 + (d.h - 0.11) * t, z), 0.012, { rgb: [0.9, 0.9, 0.86] }); } }
      break; }
    case 'projscreen': mCyl(out, F, 'y', [0, 0, -0.1], 0.02, 0.02, d.h, 8, MAT.black, 0); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 1.57; mRod(out, fp3(F, 0, 0.45, -0.1), fp3(F, Math.cos(a) * 0.24, 0, -0.1 + Math.sin(a) * 0.14), 0.025, MAT.black); }
      B(-W, 0.85, -0.08, W, d.h - 0.06, -0.065, { rgb: [0.93, 0.93, 0.92] }); B(-W - 0.03, d.h - 0.08, -0.11, W + 0.03, d.h, -0.03, MAT.black); B(-W, 0.83, -0.085, W, 0.86, -0.06, MAT.black); break;
    case 'serverrack': B(-W, 0, -D, W, d.h, D, base); B(-W + 0.04, 0.06, D, W - 0.04, d.h - 0.06, D + 0.006, MAT.black);
      for (let i = 0; i < 10; i++) { B(-W + 0.07, 0.14 + i * 0.18, D + 0.006, W - 0.07, 0.27 + i * 0.18, D + 0.01, MAT.grey); B(-W + 0.09, 0.19 + i * 0.18, D + 0.01, -W + 0.13, 0.21 + i * 0.18, D + 0.013, { rgb: i % 3 ? [0.2, 0.9, 0.4] : [0.95, 0.6, 0.1] }); } break;
    case 'cart': { const wire = { rgb: [0.6, 0.62, 0.64], alpha: 0.4 }, y0 = 0.52, y1 = 0.95; B(-W + 0.04, y0, -D + 0.12, W - 0.04, y0 + 0.02, D - 0.02, MAT.metal);
      for (const [a, b] of [[[-W + 0.04, -D + 0.12], [W - 0.04, -D + 0.12]], [[W - 0.04, -D + 0.12], [W - 0.04, D - 0.02]], [[-W + 0.04, D - 0.02], [W - 0.04, D - 0.02]], [[-W + 0.04, -D + 0.12], [-W + 0.04, D - 0.02]]]) {
        mQuad(out, [fp3(F, a[0], y0, a[1]), fp3(F, b[0], y0, b[1]), fp3(F, b[0], y1, b[1]), fp3(F, a[0], y1, a[1])], wire); mRod(out, fp3(F, a[0], y1, a[1]), fp3(F, b[0], y1, b[1]), 0.015, MAT.metal); }
      mRod(out, fp3(F, -W + 0.04, 1.0, -D + 0.03), fp3(F, W - 0.04, 1.0, -D + 0.03), 0.03, base);
      for (const sx of [-1, 1]) { mRod(out, fp3(F, sx * (W - 0.05), 0.1, D - 0.1), fp3(F, sx * (W - 0.05), 1.0, -D + 0.03), 0.02, MAT.metal); mRod(out, fp3(F, sx * (W - 0.05), 0.12, -D + 0.15), fp3(F, sx * (W - 0.05), 0.12, D - 0.08), 0.02, MAT.metal);
        for (const z of [-D + 0.15, D - 0.12]) mCyl(out, F, 'x', [sx * (W - 0.05) - 0.015, 0.05, z], 0.05, 0.05, 0.03, 10, MAT.black); } break; }
    case 'mannequin': mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.17, 0.02, 16, MAT.metal); for (const sx of [-1, 1]) { mCyl(out, F, 'y', [sx * 0.075, 0.02, 0], 0.045, 0.07, 0.82, 10, base, 0); mRod(out, fp3(F, sx * 0.19, 1.4, 0), fp3(F, sx * 0.21, 0.86, 0.03), 0.06, base); }
      mCyl(out, F, 'y', [0, 0.84, 0], 0.13, 0.11, 0.22, 12, base, 0); mCyl(out, F, 'y', [0, 1.06, 0], 0.11, 0.16, 0.3, 12, base, 0); mCyl(out, F, 'y', [0, 1.36, 0], 0.16, 0.05, 0.1, 12, base, 0); mCyl(out, F, 'y', [0, 1.46, 0], 0.04, 0.04, 0.1, 8, base, 0);
      mSphere(out, fp3(F, 0, 1.66, 0), 0.105, base); break;
    case 'hanger': { const rnd = hashRnd(o.id), pal = [[0.85, 0.85, 0.82], [0.12, 0.14, 0.2], [0.6, 0.15, 0.15], [0.2, 0.35, 0.55], [0.75, 0.65, 0.45], [0.15, 0.3, 0.2]];
      for (const sx of [-1, 1]) { const x = sx * (W - 0.03); B(x - 0.015, 0.03, -0.015, x + 0.015, d.h, 0.015, MAT.metal); B(x - 0.02, 0, -D, x + 0.02, 0.03, D, MAT.metal); }
      mRod(out, fp3(F, -W + 0.03, d.h - 0.02, 0), fp3(F, W - 0.03, d.h - 0.02, 0), 0.025, MAT.metal);
      for (let x = -W + 0.14, i = 0; x < W - 0.1; x += 0.13, i++) B(x - 0.015, d.h - 0.75 - rnd() * 0.35, -0.2, x + 0.015, d.h - 0.06, 0.2, { rgb: pal[i % pal.length] }); break; }
    case 'atm': B(-W, 0, -D, W, d.h, D, base); B(-W + 0.1, 1.05, D, W - 0.1, 1.4, D + 0.008, { rgb: [0.1, 0.25, 0.5] }); B(-W + 0.08, 0.85, D, W - 0.08, 0.9, D + 0.18, MAT.grey); B(-W + 0.14, 0.9, D + 0.03, W - 0.14, 0.92, D + 0.15, MAT.black);
      B(-W, d.h - 0.2, D, W, d.h - 0.02, D + 0.02, { rgb: [0.15, 0.4, 0.8] }); B(-W + 0.14, 0.62, D, W - 0.14, 0.66, D + 0.008, MAT.black); break;
    case 'wheelchair': B(-0.22, 0.48, -0.2, 0.22, 0.52, 0.22, base); B(-0.22, 0.52, -0.24, 0.22, 0.92, -0.2, base);
      for (const sx of [-1, 1]) { mCyl(out, F, 'x', [sx > 0 ? W - 0.05 : -W, 0.3, -0.14], 0.3, 0.3, 0.05, 18, MAT.grey); mCyl(out, F, 'x', [sx * 0.22 - 0.015, 0.07, 0.36], 0.07, 0.07, 0.03, 10, MAT.black);
        mRod(out, fp3(F, sx * 0.22, 0.92, -0.22), fp3(F, sx * 0.22, 0.95, -0.42), 0.025, MAT.black); mRod(out, fp3(F, sx * 0.22, 0.3, -0.14), fp3(F, sx * 0.22, 0.92, -0.22), 0.025, MAT.metal); mRod(out, fp3(F, sx * 0.22, 0.5, 0.2), fp3(F, sx * 0.22, 0.12, 0.38), 0.025, MAT.metal);
        B(sx * 0.22 - 0.02, 0.66, -0.2, sx * 0.22 + 0.02, 0.69, 0.14, MAT.black); B(sx * 0.13 - 0.07, 0.1, 0.36, sx * 0.13 + 0.07, 0.12, D, MAT.black); } break;
    case 'examtable': legs(0.06, 0.12, 0.05, 0.5, MAT.metal); B(-W, 0.5, -D, W, 0.6, D, base); B(-W + 0.02, 0.6, -D + 0.02, W - 0.02, d.h, -D + 0.5, lite); B(-W + 0.04, 0.6, -D + 0.5, W - 0.04, 0.604, D - 0.05, { rgb: [0.93, 0.93, 0.92] }); break;
    case 'palm': { const rnd = hashRnd(o.id), bark = { rgb: [0.36, 0.27, 0.18] }, N = 6, top = d.h - 0.5; let px = 0;
      for (let i = 0; i < N; i++) { const nx = 0.25 * Math.pow((i + 1) / N, 2); mRod(out, fp3(F, px, i * top / N, 0), fp3(F, nx, (i + 1) * top / N, 0), 0.24 - i * 0.02, bark); px = nx; }
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + rnd() * 0.3, c = Math.cos(a), sn = Math.sin(a), wx = -sn * 0.2, wz = c * 0.2, L = Math.min(W, 1.2) * (0.85 + rnd() * 0.25), up = 0.25 + rnd() * 0.25, m = i % 2 ? base : { rgb: [0.2, 0.38, 0.14] };
        mQuad(out, [fp3(F, px - wx * 0.4, top, -wz * 0.4), fp3(F, px + wx * 0.4, top, wz * 0.4), fp3(F, px + c * L * 0.55 + wx, top + up, sn * L * 0.55 + wz), fp3(F, px + c * L * 0.55 - wx, top + up, sn * L * 0.55 - wz)], m);
        mQuad(out, [fp3(F, px + c * L * 0.55 - wx, top + up, sn * L * 0.55 - wz), fp3(F, px + c * L * 0.55 + wx, top + up, sn * L * 0.55 + wz), fp3(F, px + c * L + wx * 0.2, top - 0.35, sn * L + wz * 0.2), fp3(F, px + c * L - wx * 0.2, top - 0.35, sn * L - wz * 0.2)], m); }
      for (let i = 0; i < 3; i++) mSphere(out, fp3(F, px + Math.cos(i * 2.1) * 0.12, top - 0.1, Math.sin(i * 2.1) * 0.12), 0.09, { rgb: [0.3, 0.2, 0.1] }, 4); break; }
    case 'snowman': mSphere(out, fp3(F, 0, 0.32, 0), 0.34 * k[0], base); mSphere(out, fp3(F, 0, 0.8, 0), 0.25 * k[0], base); mSphere(out, fp3(F, 0, 1.13, 0), 0.17 * k[0], base);
      mCyl(out, F, 'z', [0, 1.13, 0.15], 0.03, 0, 0.14, 8, { rgb: [0.95, 0.5, 0.1] }, 0); for (const sx of [-1, 1]) { B(sx * 0.06 - 0.012, 1.17, 0.15, sx * 0.06 + 0.012, 1.195, 0.165, MAT.black); mRod(out, fp3(F, sx * 0.22, 0.85, 0), fp3(F, sx * 0.4, 1.05, 0.05), 0.025, MAT.wood); }
      mCyl(out, F, 'y', [0, 1.27, 0], 0.17, 0.17, 0.015, 14, MAT.black); mCyl(out, F, 'y', [0, 1.285, 0], 0.105, 0.105, 0.14, 14, MAT.black); mCyl(out, F, 'y', [0, 0.97, 0], 0.15, 0.15, 0.05, 14, { rgb: [0.75, 0.15, 0.15] }, 0); break;
    case 'boat': { const z0 = -D + 0.3, z1 = D - 0.9; B(-W + 0.08, 0, z0, W - 0.08, 0.1, z1, dark); B(-W, 0.08, z0, -W + 0.06, d.h, z1, base); B(W - 0.06, 0.08, z0, W, d.h, z1, base); B(-W, 0.08, z0 - 0.06, W, d.h, z0, base);
      for (const sx of [-1, 1]) mQuad(out, [fp3(F, sx * W, 0.08, z1), fp3(F, 0, 0.12, D), fp3(F, 0, d.h + 0.1, D), fp3(F, sx * W, d.h, z1)], base);
      mQuad(out, [fp3(F, -W + 0.08, 0.02, z1), fp3(F, W - 0.08, 0.02, z1), fp3(F, 0.01, 0.12, D), fp3(F, -0.01, 0.12, D)], dark);
      for (const z of [z0 + 0.5, z0 + 1.5]) B(-W + 0.06, 0.36, z, W - 0.06, 0.4, z + 0.25, lite); break; }
    case 'seesaw': { B(-0.12, 0, -0.15, 0.12, 0.45, 0.15, MAT.metal); const a = fp3(F, 0, 0.18, -D), b = fp3(F, 0, 0.72, D), dv = sub3(b, a), L = Math.hypot(dv.x, dv.y, dv.z), Fp = dirFrame(a, dv);
      mBox(out, Fp, -0.13 * k[0], -0.025, 0, 0.13 * k[0], 0.025, L, base); for (const t of [0.14, 0.86]) mBox(out, Fp, -0.13 * k[0], 0.025, L * t - 0.015, 0.13 * k[0], 0.2, L * t + 0.015, MAT.metal); break; }
    case 'gazebo': { const roof = { rgb: [0.25, 0.27, 0.3] }; B(-W, 0, -D, W, 0.2, D, base); for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B(sx * (W - 0.15) - 0.07, 0.2, sz * (D - 0.15) - 0.07, sx * (W - 0.15) + 0.07, 2.25, sz * (D - 0.15) + 0.07, dark);
      B(-W - 0.1, 2.25, -D - 0.1, W + 0.1, 2.33, D + 0.1, dark); mCyl(out, F, 'y', [0, 2.33, 0], (W + 0.25) * 1.414, 0, d.h - 2.33, 4, roof, 0);
      B(-W + 0.2, 0.7, -D + 0.12, W - 0.2, 0.76, -D + 0.18, dark); for (const sx of [-1, 1]) B(sx * (W - 0.15) - 0.03, 0.7, -D + 0.2, sx * (W - 0.15) + 0.03, 0.76, D - 0.2, dark);
      B(-W + 0.25, 0.2, -D + 0.25, W - 0.25, 0.62, -D + 0.6, lite); break; }
    case 'bus': { const glass = { rgb: [0.015, 0.02, 0.025] }, trim = { rgb: [0.03, 0.03, 0.035] }; B(-W, 0.35, -D, W, d.h, D, base); B(-W - 0.004, 0.95, -D, W + 0.004, 1.2, D, lite);
      B(-W - 0.006, 1.45, -D + 0.4, W + 0.006, 2.35, D - 0.7, glass); B(-W + 0.08, 1.25, D - 0.02, W - 0.08, 2.5, D + 0.006, glass); B(-W + 0.3, 2.6, D, W - 0.3, 2.9, D + 0.008, { rgb: [0.95, 0.6, 0.1] });
      B(-W + 0.2, 1.5, -D - 0.006, W - 0.2, 2.3, -D + 0.02, glass); B(-W, 0.3, D - 0.05, W, 0.6, D + 0.05, trim); B(-W, 0.3, -D - 0.05, W, 0.6, -D + 0.05, trim); B(W, 0.5, D - 1.6, W + 0.008, 2.45, D - 0.75, trim);
      for (const sx of [-1, 1]) for (const z of [D - 2.3, -D + 2.6]) mCyl(out, F, 'x', [sx > 0 ? W - 0.3 : -W - 0.01, 0.5, z], 0.5, 0.5, 0.31, 16, trim);
      for (const sx of [-1, 1]) B(sx * (W - 0.35) - 0.15, 0.7, D, sx * (W - 0.35) + 0.15, 0.85, D + 0.01, { rgb: [0.95, 0.93, 0.8] }); break; }
    case 'truck': { const glass = { rgb: [0.015, 0.02, 0.025] }, trim = { rgb: [0.03, 0.03, 0.035] }, cz = D - 1.5; B(-W, 0.45, cz, W, d.h, D, base); B(-W + 0.08, 1.2, D - 0.02, W - 0.08, 1.8, D + 0.006, glass);
      B(-W - 0.005, 1.25, cz + 0.45, W + 0.005, 1.75, D - 0.25, glass); B(-W + 0.3, 0.4, -D, W - 0.3, 0.75, cz, trim); B(-W, 0.75, -D, W, 0.85, cz - 0.05, MAT.grey);
      B(-W, 0.85, -D, -W + 0.04, 1.22, cz - 0.05, lite); B(W - 0.04, 0.85, -D, W, 1.22, cz - 0.05, lite); B(-W, 0.85, -D, W, 1.22, -D + 0.04, lite); B(-W, 0.85, cz - 0.09, W, 1.5, cz - 0.05, lite);
      B(-W, 0.35, D - 0.04, W, 0.6, D + 0.05, trim); for (const sx of [-1, 1]) { B(sx * (W - 0.25) - 0.12, 0.7, D, sx * (W - 0.25) + 0.12, 0.82, D + 0.01, { rgb: [0.95, 0.93, 0.8] });
        for (const z of [D - 0.9, -D + 1.1]) mCyl(out, F, 'x', [sx > 0 ? W - 0.22 : -W - 0.01, 0.33, z], 0.33, 0.33, 0.23, 14, trim); } break; }
    case 'phonebooth': { const glass = { rgb: [0.6, 0.75, 0.85], alpha: 0.25 }; B(-W, 0, -D, W, 0.05, D, MAT.grey); legs(0.03, 0.03, 0.06, d.h - 0.2, base); B(-W, d.h - 0.2, -D, W, d.h, D, base);
      for (const [a, b] of [[[-W + 0.03, -D + 0.03], [W - 0.03, -D + 0.03]], [[W - 0.03, -D + 0.03], [W - 0.03, D - 0.03]], [[-W + 0.03, -D + 0.03], [-W + 0.03, D - 0.03]]]) mQuad(out, [fp3(F, a[0], 0.05, a[1]), fp3(F, b[0], 0.05, b[1]), fp3(F, b[0], d.h - 0.2, b[1]), fp3(F, a[0], d.h - 0.2, a[1])], glass);
      B(-0.16, 1.05, -D + 0.05, 0.16, 1.5, -D + 0.2, MAT.grey); B(-0.2, 0.95, -D + 0.05, 0.2, 0.98, -D + 0.3, MAT.metal); B(-0.13, 1.15, -D + 0.2, -0.07, 1.42, -D + 0.25, MAT.black); break; }
    case 'mailbox': B(-0.06, 0, -0.06, 0.06, 0.55, 0.06, dark); B(-W, 0.55, -D, W, 1.08, D, base); mCyl(out, F, 'x', [-W, 1.08, 0], D, D, 2 * W, 14, base); B(-W + 0.08, 0.95, D, W - 0.08, 0.98, D + 0.006, MAT.black);
      B(-W + 0.1, 0.65, D, W - 0.1, 0.85, D + 0.004, { rgb: [0.93, 0.93, 0.9] }); break;
    case 'barricade': { const wht = { rgb: [0.93, 0.93, 0.9] }; for (const sx of [-1, 1]) for (const sz of [-1, 1]) mRod(out, fp3(F, sx * (W - 0.1), 0, sz * D), fp3(F, sx * (W - 0.1), d.h, 0), 0.05, MAT.metal);
      for (const [y0, y1] of [[0.72, 0.94], [0.3, 0.46]]) for (let i = 0; i < 8; i++) B(-W + i * W / 4, y0, -0.02, -W + (i + 1) * W / 4, y1, 0.02, i % 2 ? wht : base); break; }
    case 'billboard': for (const sx of [-1, 1]) B(sx * (W - 0.6) - 0.1, 0, -0.1, sx * (W - 0.6) + 0.1, 1.6, 0.1, MAT.metal); B(-W, 1.6, -D + 0.1, W, d.h, D - 0.1, dark);
      B(-W + 0.08, 1.68, D - 0.1, W - 0.08, d.h - 0.08, D - 0.09, { rgb: [0.93, 0.93, 0.9] }); B(-W + 0.2, 2.3, D - 0.09, -0.1, d.h - 0.25, D - 0.084, base); B(0.1, 3.1, D - 0.09, W - 0.25, 3.3, D - 0.084, MAT.grey); B(0.1, 2.7, D - 0.09, W - 0.6, 2.85, D - 0.084, MAT.grey); break;
    case 'shelfrack': { const rnd = hashRnd(o.id), beam = { rgb: [0.9, 0.45, 0.1] }, box = { rgb: [0.62, 0.48, 0.3] }; legs(0.04, 0.04, 0.07, d.h, base);
      for (const y of [0.12, 0.95, 1.78]) { B(-W, y, -D, W, y + 0.08, -D + 0.05, beam); B(-W, y, D - 0.05, W, y + 0.08, D, beam); B(-W + 0.04, y + 0.08, -D + 0.02, W - 0.04, y + 0.1, D - 0.02, MAT.wood);
        let x = -W + 0.1; while (x < W - 0.5) { const bw = 0.4 + rnd() * 0.35, bh = 0.3 + rnd() * 0.35; if (rnd() > 0.2) B(x, y + 0.1, -D + 0.1, Math.min(W - 0.08, x + bw), y + 0.1 + bh, D - 0.1 - rnd() * 0.15, box); x += bw + 0.06; } } break; }
    case 'handtruck': for (const sx of [-1, 1]) { mCyl(out, F, 'x', [sx * 0.21 - 0.02, 0.12, -0.12], 0.12, 0.12, 0.04, 12, MAT.black); mRod(out, fp3(F, sx * 0.17, 0.04, -0.05), fp3(F, sx * 0.17, d.h, -0.2), 0.03, base); }
      B(-0.22, 0.02, -0.06, 0.22, 0.035, D, MAT.metal); for (const t of [0.3, 0.6, 1]) mRod(out, fp3(F, -0.17, 0.04 + (d.h - 0.04) * t, -0.05 - 0.15 * t), fp3(F, 0.17, 0.04 + (d.h - 0.04) * t, -0.05 - 0.15 * t), 0.03, base); break;
    case 'antenna': { B(-0.25, 0, -0.25, 0.25, 0.05, 0.25, MAT.grey); mCyl(out, F, 'y', [0, 0.05, 0], 0.03, 0.03, 0.85, 8, MAT.metal, 0); const c = fp3(F, 0, 0.9, 0), dv = fv3(F, 0, 0.5, 0.85), Fd = dirFrame(c, dv), r = 0.42 * k[0];
      mCyl(out, Fd, 'z', [0, 0, 0], 0.04, r, 0.2, 18, { rgb: lite.rgb, two: true }, 1); mBox(out, Fd, -0.01, -r, 0.19, 0.01, -r + 0.02, 0.5, MAT.metal); mBox(out, Fd, -0.03, -0.03 - r * 0.2, 0.46, 0.03, 0.03 - r * 0.2, 0.54, MAT.grey); break; }
    case 'clothesline': { const rnd = hashRnd(o.id), pal = [[0.93, 0.93, 0.9], [0.3, 0.5, 0.75], [0.85, 0.35, 0.3], [0.95, 0.85, 0.4], [0.9, 0.9, 0.92], [0.4, 0.65, 0.5]];
      for (const sx of [-1, 1]) { mCyl(out, F, 'y', [sx * (W - 0.05), 0, 0], 0.025, 0.025, d.h, 8, base, 2); mRod(out, fp3(F, sx * (W - 0.05), d.h - 0.03, -D), fp3(F, sx * (W - 0.05), d.h - 0.03, D), 0.03, base); }
      for (const z of [-0.15, 0.15]) { mRod(out, fp3(F, -W + 0.05, d.h - 0.03, z), fp3(F, W - 0.05, d.h - 0.03, z), 0.008, MAT.grey);
        let x = -W + 0.2, i = z > 0 ? 3 : 0; while (x < W - 0.5) { const w = 0.3 + rnd() * 0.3, len = 0.4 + rnd() * 0.45; mQuad(out, [fp3(F, x, d.h - 0.035, z), fp3(F, x + w, d.h - 0.035, z), fp3(F, x + w, d.h - 0.035 - len, z), fp3(F, x, d.h - 0.035 - len, z)], { rgb: pal[i++ % pal.length] }); x += w + 0.08 + rnd() * 0.2; } } break; }
    case 'guitar': for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.57; mRod(out, fp3(F, 0, 0.3, -0.08), fp3(F, Math.cos(a) * 0.17, 0, -0.06 + Math.sin(a) * 0.1), 0.02, MAT.black); }
      mRod(out, fp3(F, 0, 0.3, -0.08), fp3(F, 0, 0.85, -0.08), 0.02, MAT.black); mCyl(out, F, 'z', [0, 0.3, -0.04], 0.17, 0.17, 0.09, 16, base); mCyl(out, F, 'z', [0, 0.52, -0.04], 0.125, 0.125, 0.09, 16, base);
      mCyl(out, F, 'z', [0, 0.42, 0.05], 0.045, 0.045, 0.003, 12, MAT.black); B(-0.025, 0.6, -0.005, 0.025, 0.98, 0.025, dark); B(-0.035, 0.98, -0.005, 0.035, d.h, 0.02, dark); B(-0.05, 0.24, 0.05, 0.05, 0.26, 0.06, dark); break;
    case 'djbooth': B(-W, 0, -D, W, 0.95, D, base); B(-W - 0.02, 0.95, -D - 0.02, W + 0.02, 0.98, D + 0.02, MAT.grey); B(-W + 0.05, 0.4, D, W - 0.05, 0.46, D + 0.006, { rgb: [0.3, 0.5, 0.95] }); B(-W + 0.05, 0.6, D, W - 0.05, 0.63, D + 0.006, { rgb: [0.9, 0.3, 0.7] });
      for (const sx of [-1, 1]) { B(sx * 0.5 - 0.2, 0.98, -0.2, sx * 0.5 + 0.2, 1.0, 0.2, MAT.black); mCyl(out, F, 'y', [sx * 0.5, 1.0, 0], 0.16, 0.16, 0.012, 16, MAT.grey); mCyl(out, F, 'y', [sx * 0.5, 1.012, 0], 0.05, 0.05, 0.004, 10, { rgb: [0.85, 0.3, 0.2] }); }
      B(-0.16, 0.98, -0.2, 0.16, 1.0, 0.2, MAT.metal); for (let i = 0; i < 4; i++) B(-0.11 + i * 0.07, 1.0, -0.12, -0.09 + i * 0.07, 1.012, 0.02 + (i % 2) * 0.08, MAT.black); break;
    default: B(-W, 0, -D, W, d.h, D, base); // a plain box until a piece has its own shape
  }
  if (scaled) out.forEach(f => { f.n = norm(f.n); if (f.vn) f.vn = f.vn.map(norm); });
  return out;
}

function surfaceBelow(x, z, y) { let top = 0;
  for (const p of state.set.props) { const d = propDims(p), b = { cx: p.x, cz: p.z, cy: d.h / 2, hx: d.w / 2, hy: d.h / 2, hz: d.d / 2, yaw: p.yaw || 0 }, l = toBox(b, { x, y: 0, z });
    if (Math.abs(l.x) < b.hx && Math.abs(l.z) < b.hz && d.h < y) top = Math.max(top, d.h); }
  return top; }
function standFaces(out, x, z, top) {
  if (top < 0.25) return; const j = Math.min(0.5, top * 0.45), mid = Math.min(top, j + 0.95);
  if (typeof gearSink === 'function' && gearSink('stand', null, { x, z, top, j, mid })) return; // the Blender-made stand (3-D view)
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.4; mRod(out, { x, y: j, z }, { x: x + Math.sin(a) * 0.5, y: 0.01, z: z + Math.cos(a) * 0.5 }, 0.022, MAT.metal); }
  mRod(out, { x, y: j - 0.06, z }, { x, y: mid, z }, 0.034, MAT.metal); mRod(out, { x, y: mid, z }, { x, y: top, z }, 0.024, MAT.metal);
  mBox(out, yawFrame({ x, y: 0, z }, 0), -0.025, mid - 0.04, -0.025, 0.025, mid, 0.025, MAT.black);
}
// a grip frame on a C-stand: the cloth (silk: white translucent; flag and black: solid black), a metal frame, an arm down to the stand
function gripFaces(g) {
  const G = GRIPS[g.fx], out = [], F = dirFrame({ x: g.x, y: g.y, z: g.z }, dirFrom(g.pan || 0, g.tilt || 0)), w = G.w / 2, h = G.h / 2, Q = (x, y) => fp3(F, x, y, 0);
  const cloth = G.kind === 'silk' ? { rgb: [0.92, 0.92, 0.9], alpha: true, two: true } : G.kind === 'net' ? { rgb: [0.06, 0.06, 0.07], alpha: true, two: true } : { rgb: [0.02, 0.02, 0.025], two: true };
  mQuad(out, [Q(-w, -h), Q(w, -h), Q(w, h), Q(-w, h)], cloth);
  for (const [a, b] of [[[-w, -h], [w, -h]], [[w, -h], [w, h]], [[w, h], [-w, h]], [[-w, h], [-w, -h]]]) mRod(out, Q(a[0], a[1]), Q(b[0], b[1]), G.w > 1.5 ? 0.025 : 0.012, MAT.metal);
  const bot = Q(0, -h); if (bot.y > 0.3) { mRod(out, bot, { x: bot.x, y: Math.max(0.3, bot.y - 0.15), z: bot.z }, 0.012, MAT.metal); standFaces(out, bot.x, bot.z, Math.max(0.3, bot.y - 0.15)); }
  return out;
}
function fixtureFaces(li) {
  const l = li.l, fx = FIX(l.fx), kind = fixKind(fx.id), P = li.P, out = [], em = { emit: li.K, col: li.col }, md = modOf(l, fx), mid = md ? md.id : '', rm = roomInfo();
  // how the front looks: barn doors / reflector bare, a diffusion frame, or a box; a lantern is a glowing ball
  const df = /^(chimera|dome|domegrid|pbox)$/.test(mid) ? 'box' : mid === 'fdiff' ? 'diff' : mid === 'lantern' ? 'lantern' : 'none';
  if (kind === 'bulb') { // a practical lamp: bulb under a shade, stem down to the table or floor it stands on
    const F0 = yawFrame({ x: P.x, y: 0, z: P.z }, 0), surf = surfaceBelow(P.x, P.z, P.y - 0.1);
    mCyl(out, F0, 'y', [0, P.y - 0.035, 0], 0.035, 0.035, 0.07, 10, em);
    mCyl(out, F0, 'y', [0, P.y - 0.1, 0], 0.15, 0.085, 0.2, 18, { emit: li.K, col: li.col, dim: 0.35, two: true }, 0);
    if (P.y - 0.1 - surf > 0.05) { mCyl(out, F0, 'y', [0, surf, 0], 0.085, 0.07, 0.025, 14, MAT.black); mCyl(out, F0, 'y', [0, surf + 0.025, 0], 0.009, 0.009, P.y - 0.135 - surf, 6, MAT.metal, 0); }
    return out; }
  if (kind === 'china' || kind === 'balloon') { const Rr = kind === 'china' ? 0.3 : 0.8, hang = rm && inRoom(P, rm);
    mSphere(out, P, Rr, { emit: li.K, col: li.col, dim: kind === 'china' ? 0.55 : 0.4 }, kind === 'china' ? 8 : 10);
    if (kind === 'china') { const top = { x: P.x, y: P.y + Rr + 0.35, z: P.z }; mRod(out, { x: P.x, y: P.y + Rr, z: P.z }, top, 0.008, MAT.black);
      if (hang && rm.h - top.y < 0.5) mRod(out, top, { x: P.x, y: rm.h, z: P.z }, 0.008, MAT.black);
      else { const sx = P.x + 1.6, mt = { x: sx, y: top.y, z: P.z }; mRod(out, top, mt, 0.025, MAT.metal); standFaces(out, sx, P.z, top.y); } }
    else { mRod(out, { x: P.x, y: 0.5, z: P.z }, { x: P.x, y: P.y - Rr, z: P.z }, 0.06, MAT.metal); standFaces(out, P.x, P.z, 0.55); }
    return out; }
  if (kind === 'tube') { const F0 = yawFrame({ x: P.x, y: 0, z: P.z }, l.pan || 0), h = fx.size / 2;
    mCyl(out, F0, 'y', [0, P.y - h, 0], 0.02, 0.02, fx.size, 8, em, 0);
    mCyl(out, F0, 'y', [0, P.y - h - 0.03, 0], 0.024, 0.024, 0.03, 8, MAT.black); mCyl(out, F0, 'y', [0, P.y + h, 0], 0.024, 0.024, 0.03, 8, MAT.black);
    standFaces(out, P.x, P.z, P.y - h - 0.03); return out; }
  const F = dirFrame(P, li.D), yf = yawFrame(P, Math.atan2(li.D.x, li.D.z) / DEG);
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m), G = (k, F2, o) => typeof gearSink === 'function' && gearSink(k, F2, o);
  let R = 0.12, front = 0.12;
  if (kind === 'fresnel') { R = { tung100: 0.05, tung200: 0.06, tung300: 0.07, dedo100: 0.045, dedo: 0.05, tung650: 0.09, tung1k: 0.12, tung5k: 0.21, tung10k: 0.27, hmi200: 0.08, hmi575: 0.1, hmi800: 0.11, hmi12: 0.13, hmi25: 0.17, hmi4k: 0.2, hmi6k: 0.25, hmi12k: 0.3, hmi18k: 0.33, red800: 0.11, blonde2k: 0.15 }[fx.id] || 0.15; const body = { rgb: /^hmi/.test(fx.id) ? [0.3, 0.31, 0.32] : [0.08, 0.15, 0.3] };
    const gm = G(/^hmi/.test(fx.id) ? 'f_frh' : 'f_frt', F, { s: [R / 0.15, R / 0.15, 1] });
    if (!gm) mCyl(out, F, 'z', [0, 0, -0.17], R, R, 0.29, 18, { ...body, cap1: MAT.black });
    mCyl(out, F, 'z', [0, 0, 0.12], R * 0.82, R * 0.82, 0.006, 18, { ...MAT.black, cap1: em }, 2); // fresnel lens
    if (!gm) { B(-R * 0.55, R - 0.01, -0.15, R * 0.55, R + 0.05, 0.06, MAT.black); B(-R * 0.25, -R - 0.03, -0.1, R * 0.25, -R + 0.01, 0, MAT.black); } // vent hood, spot / flood knob
    const kb = R / 0.15; if (df === 'none' && !G('f_barn', F, { t: [0, 0, 0.13 * (1 - kb)], s: [kb, kb, kb] })) { // barn doors opened about 35°
      const z0 = front + 0.01, c = Math.cos(35 * DEG), sn = Math.sin(35 * DEG);
      for (const [sx, sy, Ll] of [[0, 1, R * 1.25], [0, -1, R * 1.25], [1, 0, R * 0.9], [-1, 0, R * 0.9]]) { const tx = -sy, ty = sx;
        const e1 = [sx * R + tx * R, sy * R + ty * R], e2 = [sx * R - tx * R, sy * R - ty * R], o = [sx * Ll * sn, sy * Ll * sn, Ll * c];
        mQuad(out, [fp3(F, e1[0], e1[1], z0), fp3(F, e2[0], e2[1], z0), fp3(F, e2[0] + o[0], e2[1] + o[1], z0 + o[2]), fp3(F, e1[0] + o[0], e1[1] + o[1], z0 + o[2])], MAT.black); } } }
  else if (kind === 'leko' && G('f_leko', F)) { R = 0.1; front = 0.18; mCyl(out, F, 'z', [0, 0, 0.174], 0.07, 0.07, 0.004, 14, { ...MAT.black, cap1: em }, 2); }
  else if (kind === 'leko') { R = 0.1; // ellipsoidal: reflector housing, a gate with shutter handles, a long lens barrel
    mCyl(out, F, 'z', [0, 0, -0.26], 0.1, 0.12, 0.2, 16, { rgb: [0.07, 0.07, 0.08], cap1: MAT.black });
    for (const [sx, sy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) B(sx * 0.12 - 0.012, sy * 0.12 - 0.012, -0.08, sx * 0.12 + 0.012 + sx * 0.04, sy * 0.12 + 0.012 + sy * 0.04, -0.05, MAT.metal);
    mCyl(out, F, 'z', [0, 0, -0.06], 0.075, 0.075, 0.24, 14, { rgb: [0.07, 0.07, 0.08], cap1: em }, 2); front = 0.18; }
  else if (kind === 'cob') { R = 0.12; const big = { cob1200: 1.4, cob120: 0.75, cob60: 0.6, cob200: 0.85, led30: 0.5, led5: 0.3, led10: 0.38 }[fx.id] || 1; R *= big;
    if (!G('f_cob', F, { s: [big, big, 1] })) { B(-0.11 * big, -0.12 * big, -0.2, 0.11 * big, 0.12 * big, 0.03, MAT.grey);
      for (let i = 0; i < 4; i++) B(-0.1, -0.11 + i * 0.065, -0.24, 0.1, -0.09 + i * 0.065, -0.2, MAT.black); } // cooling fins
    mCyl(out, F, 'z', [0, 0, 0.03], 0.045, 0.045, 0.004, 14, { ...MAT.black, cap1: em }, 2); // COB chip
    front = 0.03;
    if (df === 'none') { if (!G('f_refl', F)) mCyl(out, F, 'z', [0, 0, 0.03], 0.06, 0.17, 0.15, 16, { rgb: [0.62, 0.63, 0.65], two: true }, 0); front = 0.18; } }
  else { const [pw, ph] = { skypanel: [0.36, 0.19], s30: [0.3, 0.16], s120: [0.62, 0.19], s360: [0.9, 0.4], kino: [0.63, 0.25], kino2: [0.32, 0.13], panel1x1: [0.16, 0.16], panel2x1: [0.32, 0.16], led5: [0.06, 0.04], led10: [0.08, 0.05], panel: [0.62, 0.16] }[fx.id] || [0.32, 0.32]; R = Math.max(pw, ph) + 0.01;
    if (G('f_panel', F, { s: [pw, ph, 1] })) { if (!/^kino/.test(fx.id)) mQuad(out, [fp3(F, -pw + 0.012, -ph + 0.012, 0.001), fp3(F, pw - 0.012, -ph + 0.012, 0.001), fp3(F, pw - 0.012, ph - 0.012, 0.001), fp3(F, -pw + 0.012, ph - 0.012, 0.001)], em); }
    else B(-pw, -ph, -0.05, pw, ph, 0, /^kino/.test(fx.id) ? MAT.black : { ...MAT.black, front: em });
    if (!G('f_pback', F)) B(-0.1, -0.1, -0.08, 0.1, 0.1, -0.05, MAT.grey); front = 0;
    if (fx.id === 'kino' || fx.id === 'kino2') for (let i = 0, n = fx.id === 'kino' ? 4 : 2; i < n; i++) mCyl(out, F, 'x', [-pw + 0.04, -ph + (i + 0.5) * 2 * ph / n, 0.025], 0.016, 0.016, 2 * pw - 0.08, 8, em, 0);
    if (/^(skypanel|s30|s120|s360)$/.test(fx.id)) B(-pw, ph, -0.05, pw, ph + 0.03, -0.01, MAT.grey); }
  // light modifiers
  if (df === 'lantern') mSphere(out, fp3(F, 0, 0, front + 0.45), 0.45, { emit: li.K, col: li.col, dim: 0.5 }, 9);
  else if (df === 'box') mCyl(out, F, 'z', [0, 0, front], kind === 'panel' ? 0.42 : 0.1, kind === 'panel' ? 0.5 : 0.45, kind === 'panel' ? 0.22 : 0.5, 8, { ...MAT.black, two: true, cap1: { ...em, dim: 0.6 } }, 2);
  else if (df === 'diff') { const z = front + 0.3, h = 0.32, Q = (x, y) => fp3(F, x, y, z);
    mQuad(out, [Q(-h, -h), Q(h, -h), Q(h, h), Q(-h, h)], { emit: li.K, col: li.col, dim: 0.5, alpha: 0.85 });
    for (const [a, b] of [[[-h, -h], [h, -h]], [[h, -h], [h, h]], [[h, h], [-h, h]], [[-h, h], [-h, -h]]]) mRod(out, Q(a[0], a[1]), Q(b[0], b[1]), 0.02, MAT.black); }
  // yoke, then a stand from the floor or a pipe from the ceiling
  const hang = rm && inRoom(P, rm) && rm.h - P.y < 0.7, sg = hang ? 1 : -1, arm = R + 0.08, side = R + 0.03;
  for (const sx of [-side, side]) mRod(out, fp3(yf, sx, 0, 0), fp3(yf, sx, sg * arm, 0), 0.025, MAT.black);
  mRod(out, fp3(yf, -side, sg * arm, 0), fp3(yf, side, sg * arm, 0), 0.03, MAT.black);
  const yy = P.y + sg * arm;
  if (hang) { mRod(out, { x: P.x, y: yy, z: P.z }, { x: P.x, y: rm.h, z: P.z }, 0.03, MAT.metal); mBox(out, yawFrame({ x: P.x, y: 0, z: P.z }, 0), -0.04, rm.h - 0.06, -0.04, 0.04, rm.h, 0.04, MAT.black); }
  else standFaces(out, P.x, P.z, yy);
  if ((/^hmi/.test(fx.id) && fx.w >= 1200 || fx.id === 'cob1200') && !hang && !G('f_ballast', yawFrame({ x: P.x + 0.55, y: 0, z: P.z + 0.2 }, 20))) mBox(out, yawFrame({ x: P.x + 0.55, y: 0, z: P.z + 0.2 }, 20), -0.17, 0, -0.12, 0.17, 0.22, 0.12, MAT.grey); // ballast
  return out;
}

// the shot camera: cinema body, lens sized by focal length and kit, matte box, rods, follow focus, top handle, monitor and EVF
function camFaces(s) {
  const SB = shotBasis(s), F = frm(SB.P, SB.r, SB.u, SB.f), out = [], kt = KIT();
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m);
  const zoom = kt.type === 'zoom', lr = zoom ? 0.06 : kt.sq ? 0.055 : 0.047;
  const ll = zoom ? 0.27 : clamp(0.085 + Math.log(Math.max(8, s.f) / 18) * 0.045, 0.08, 0.26) * (kt.sq ? 1.3 : 1), ring = { rgb: [0.2, 0.2, 0.21] };
  if (typeof gearSink === 'function' && gearSink('cam', F, { lr, ll, mz: ll + 0.015 })) return out; // the Blender-made camera (3-D view)
  B(-0.07, -0.085, -0.25, 0.07, 0.075, -0.035, MAT.body);
  B(0.07, -0.05, -0.21, 0.077, 0.045, -0.08, { rgb: [0.06, 0.065, 0.07] }); // side control panel
  B(-0.062, -0.075, -0.32, 0.062, 0.065, -0.25, { rgb: [0.07, 0.07, 0.075] }); // battery
  B(-0.065, -0.11, -0.27, 0.065, -0.085, -0.02, MAT.grey); // baseplate
  B(0.045, 0.05, -0.036, 0.06, 0.062, -0.03, { css: '#E5483A' }); // tally
  mCyl(out, F, 'z', [0, 0, -0.035], 0.058, 0.058, 0.035, 16, MAT.grey); // lens mount
  mCyl(out, F, 'z', [0, 0, 0], lr, lr, ll, 18, MAT.black, 0);
  mCyl(out, F, 'z', [0, 0, ll * 0.22], lr * 1.09, lr * 1.09, ll * 0.2, 18, ring); // focus gear
  mCyl(out, F, 'z', [0, 0, ll * 0.62], lr * 1.06, lr * 1.06, ll * 0.12, 18, ring); // iris gear
  mCyl(out, F, 'z', [0, 0, ll], lr * 1.12, lr * 1.12, 0.012, 18, { ...MAT.black, cap1: { css: C.accent } }); // front element
  const mz = ll + 0.015, md = 0.11, hw = 0.085, hh = 0.065, Q = (x, y, z) => fp3(F, x, y, z);
  mQuad(out, [Q(-hw, hh, mz), Q(hw, hh, mz), Q(hw, hh, mz + md), Q(-hw, hh, mz + md)], MAT.black); // matte box
  mQuad(out, [Q(-hw, -hh, mz), Q(hw, -hh, mz), Q(hw, -hh, mz + md), Q(-hw, -hh, mz + md)], MAT.black);
  mQuad(out, [Q(-hw, -hh, mz), Q(-hw, hh, mz), Q(-hw, hh, mz + md), Q(-hw, -hh, mz + md)], MAT.black);
  mQuad(out, [Q(hw, -hh, mz), Q(hw, hh, mz), Q(hw, hh, mz + md), Q(hw, -hh, mz + md)], MAT.black);
  mQuad(out, [Q(-hw, hh, mz + md), Q(hw, hh, mz + md), Q(hw, hh + 0.05, mz + md + 0.06), Q(-hw, hh + 0.05, mz + md + 0.06)], MAT.black); // top flag
  for (const sx of [-0.03, 0.03]) mCyl(out, F, 'z', [sx, -0.098, -0.22], 0.0075, 0.0075, 0.22 + mz, 8, MAT.metal, 0); // 15mm rods
  B(0.035, -0.105, ll * 0.32 - 0.03, 0.08, -0.03, ll * 0.32 + 0.02, MAT.grey); // follow focus
  B(-0.012, 0.075, -0.2, 0.012, 0.12, -0.18, MAT.black); B(-0.012, 0.075, -0.075, 0.012, 0.12, -0.055, MAT.black); B(-0.016, 0.12, -0.23, 0.016, 0.142, -0.02, MAT.black); // top handle
  B(-0.01, 0.142, -0.16, 0.01, 0.15, -0.14, MAT.black); B(-0.07, 0.15, -0.165, 0.05, 0.235, -0.15, { ...MAT.black, back: { css: '#2B5278' } }); // on-board monitor
  B(-0.115, 0.03, -0.12, -0.07, 0.05, -0.1, MAT.black); mCyl(out, F, 'z', [-0.13, 0.04, -0.34], 0.024, 0.026, 0.2, 12, { ...MAT.black, cap0: MAT.grey }); // EVF
  return out;
}

// camera support for the shot: tripod legs, dolly with track, jib / crane arm with counterweight, drone
function rigFaces(s) {
  const ev = shotRig(s), r = ev.r, c = s.cam, g = ev.geo, SB = shotBasis(s), out = [], bad = !ev.ok;
  const mt = bad ? { rgb: [0.62, 0.16, 0.1] } : MAT.metal, bk = bad ? { rgb: [0.4, 0.08, 0.05] } : MAT.black, chassis = { rgb: bad ? [0.4, 0.1, 0.06] : [0.17, 0.18, 0.19] };
  const hf = yawFrame({ x: c.x, y: 0, z: c.z }, SB.yaw), top = c.y - 0.11, G = (k, F, o) => !bad && typeof gearSink === 'function' && gearSink(k, F, o);
  const at = y => yawFrame({ x: c.x, y, z: c.z }, SB.yaw), rhead = () => G('rhead', at(c.y));
  const head = () => { if (G('head', at(top))) return; mBox(out, hf, -0.065, top - 0.1, -0.09, 0.065, top, 0.07, bk); mCyl(out, hf, 'y', [0, top - 0.17, 0], 0.075, 0.07, 0.07, 14, bk);
    mRod(out, fp3(hf, 0.06, top - 0.05, -0.08), fp3(hf, 0.2, top - 0.22, -0.55), 0.022, bk); };
  const wheels = (F, hx, hz, rr, w) => { for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mCyl(out, F, 'x', [sx > 0 ? hx : -hx - w, rr, sz * hz], rr, rr, w, 12, MAT.black); };
  if (r.kind === 'tripod') { head(); const y = Math.max(0.06, top - 0.17), rad = r.foot / 2;
    if (!G('apex', at(y))) mBox(out, hf, -0.07, y - 0.03, -0.07, 0.07, y, 0.07, bk);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + SB.yaw * DEG + Math.PI / 3, f = { x: c.x + Math.sin(a) * rad, y: 0.01, z: c.z + Math.cos(a) * rad };
      const a0 = { x: c.x + Math.sin(a) * 0.05, y: y - 0.03, z: c.z + Math.cos(a) * 0.05 }, d = sub3(f, a0);
      if (!G('leg', dirFrame(a0, d), { sz: Math.hypot(d.x, d.y, d.z) })) mRod(out, a0, f, 0.035, mt); mRod(out, f, { x: c.x, y: 0.02, z: c.z }, 0.015, bk); } }
  else if (r.kind === 'dolly') {
    if (!G('dolly', hf)) { mBox(out, hf, -0.33, 0.1, -0.55, 0.33, 0.3, 0.55, chassis); wheels(hf, 0.33, 0.45, 0.08, 0.06);
      mRod(out, fp3(hf, 0, 0.3, -0.55), fp3(hf, 0, 1.0, -0.8), 0.03, mt); mRod(out, fp3(hf, -0.2, 1.0, -0.8), fp3(hf, 0.2, 1.0, -0.8), 0.03, mt); }
    if (!G('col', at(0.3), { sy: Math.max(0.05, top - 0.17 - 0.3) })) mCyl(out, hf, 'y', [0, 0.3, 0], 0.085, 0.085, Math.max(0.05, top - 0.17 - 0.3), 14, mt, 2); head();
    const along = s.move === 'track' ? SB.rh : (s.move === 'dollyin' || s.move === 'dollyout') ? SB.fh : null;
    if (along) { const sd = { x: along.z, y: 0, z: -along.x }, at = (k, t, y) => ({ x: c.x + sd.x * k + along.x * t, y, z: c.z + sd.z * k + along.z * t });
      for (const k of [-0.31, 0.31]) mRod(out, at(k, -2.4, 0.03), at(k, 2.4, 0.03), 0.04, MAT.metal);
      for (let i = -4; i <= 4; i++) mRod(out, at(-0.42, i * 0.6, 0.008), at(0.42, i * 0.6, 0.008), 0.05, MAT.wood); } }
  else if ((r.kind === 'jib' || r.kind === 'tele') && g && g.pivot) {
    const bf = yawFrame({ x: g.base.x, y: 0, z: g.base.z }, Math.atan2(g.tip.x - g.pivot.x, g.tip.z - g.pivot.z) / DEG);
    if (r.kind === 'jib') { const ty = Math.min(g.pivot.y - 0.25, 1.1);
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5; mRod(out, { x: g.base.x, y: ty, z: g.base.z }, { x: g.base.x + Math.sin(a) * r.foot / 2, y: 0.01, z: g.base.z + Math.cos(a) * r.foot / 2 }, 0.045, mt); }
      mRod(out, { x: g.base.x, y: Math.min(ty, 0.6), z: g.base.z }, { x: g.base.x, y: g.pivot.y - 0.08, z: g.base.z }, 0.07, mt); }
    else { if (!G('cbase', bf)) { mBox(out, bf, -0.7, 0.12, -0.9, 0.7, 0.55, 0.9, chassis); wheels(bf, 0.7, 0.7, 0.14, 0.12); }
      mRod(out, { x: g.base.x, y: 0.55, z: g.base.z }, { x: g.base.x, y: g.pivot.y - 0.1, z: g.base.z }, 0.2, mt); }
    mBox(out, bf, -0.12, g.pivot.y - 0.12, -0.12, 0.12, g.pivot.y + 0.08, 0.12, bk);
    mRod(out, g.pivot, g.tip, r.kind === 'tele' ? 0.13 : 0.07, mt);
    if (r.kind === 'jib') { const up = { x: 0, y: 0.14, z: 0 }, n = clamp(Math.round(g.L / 0.6), 2, 20), lo = t => add(g.pivot, sub3(g.tip, g.pivot), t), hi = t => add(lo(t), up, 1 - t * 0.7);
      mRod(out, hi(0), hi(1), 0.03, mt); for (let i = 0; i < n; i++) mRod(out, lo(i / n), hi((i + 0.5) / n), 0.018, mt); }
    mRod(out, g.pivot, g.tail, 0.08, mt);
    mBox(out, dirFrame(g.tail, sub3(g.tail, g.pivot)), -0.16, -0.16, -0.25, 0.16, 0.16, 0.05, bk); // counterweight
    mRod(out, g.tip, { x: c.x, y: c.y + 0.17, z: c.z }, 0.05, bk); // remote head drop
    if (!rhead()) { mBox(out, hf, -0.13, c.y + 0.13, -0.12, 0.13, c.y + 0.19, 0.08, bk); mBox(out, hf, 0.11, c.y - 0.1, -0.12, 0.13, c.y + 0.13, 0.08, bk); } }
  else if (r.kind === 'slider') { const y = Math.max(0.2, top - 0.17), rh = SB.rh, end = k => ({ x: c.x + rh.x * k, y, z: c.z + rh.z * k });
    head(); mRod(out, end(-0.65), end(0.65), 0.06, mt); mBox(out, hf, -0.08, y + 0.03, -0.07, 0.08, top - 0.17, 0.07, bk);
    for (const k of [-0.62, 0.62]) { const e = end(k); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.3; mRod(out, e, { x: e.x + Math.sin(a) * 0.45, y: 0.01, z: e.z + Math.cos(a) * 0.45 }, 0.025, mt); } } }
  else if (r.kind === 'steadi') { const gy = top - 0.12, low = gy - 0.7, side = add(add({ x: c.x, y: 0, z: c.z }, SB.rh, -0.32), SB.fh, -0.3);
    mRod(out, { x: c.x, y: top, z: c.z }, { x: c.x, y: low, z: c.z }, 0.03, mt); mCyl(out, hf, 'y', [0, gy - 0.04, 0], 0.035, 0.035, 0.08, 12, bk);
    mBox(out, hf, -0.08, low - 0.02, -0.16, 0.08, low + 0.1, -0.12, { ...MAT.black, back: { css: '#2B5278' } }); mBox(out, hf, -0.06, low - 0.08, -0.05, 0.06, low + 0.02, 0.07, bk);
    const elbow = { x: (c.x + side.x) / 2 + SB.rh.x * -0.1, y: gy - 0.2, z: (c.z + side.z) / 2 + SB.rh.z * -0.1 };
    mRod(out, { x: c.x, y: gy, z: c.z }, elbow, 0.04, mt); mRod(out, elbow, { x: side.x, y: gy - 0.1, z: side.z }, 0.04, mt);
    mBox(out, yawFrame({ x: side.x, y: 0, z: side.z }, SB.yaw), -0.16, gy - 0.35, -0.1, 0.16, gy + 0.15, 0.1, bk); }
  else if (r.kind === 'arm') { const base = add({ x: c.x, y: 0, z: c.z }, SB.fh, -2.8);
    if (!G('car', yawFrame({ x: base.x, y: 0, z: base.z }, SB.yaw))) propFaces({ id: 'rigcar', type: 'car', x: base.x, z: base.z, yaw: SB.yaw }).forEach(f => out.push(f));
    const col = { x: base.x, y: 1.95, z: base.z }; mRod(out, { x: base.x, y: 1.45, z: base.z }, col, 0.16, mt); mBox(out, hf, -0.15, 1.92, -0.15, 0.15, 2.05, 0.15, bk);
    const tip = { x: c.x, y: c.y + 0.2, z: c.z }; mRod(out, col, tip, 0.11, mt); mRod(out, tip, { x: c.x, y: c.y + 0.13, z: c.z }, 0.05, bk);
    if (!rhead()) { mBox(out, hf, -0.13, c.y + 0.13, -0.12, 0.13, c.y + 0.19, 0.08, bk); mBox(out, hf, 0.11, c.y - 0.1, -0.12, 0.13, c.y + 0.13, 0.08, bk); } }
  else if (r.kind === 'cable') { const ty = c.y + 4, car = { x: c.x, y: c.y + 0.25, z: c.z };
    for (const k of [-15, 15]) { const tw = add({ x: c.x, y: 0, z: c.z }, SB.rh, k), tt = { x: tw.x, y: ty, z: tw.z };
      mRod(out, { x: tw.x, y: 0, z: tw.z }, tt, 0.3, mt); for (const k2 of [-1, 1]) mRod(out, tt, add({ x: tw.x, y: 0.01, z: tw.z }, SB.fh, k2 * 4), 0.02, MAT.black);
      mRod(out, tt, car, 0.015, MAT.black); }
    mBox(out, hf, -0.18, c.y + 0.15, -0.18, 0.18, c.y + 0.35, 0.18, bk); mRod(out, { x: c.x, y: c.y + 0.15, z: c.z }, { x: c.x, y: c.y + 0.08, z: c.z }, 0.04, bk); }
  else if (r.kind === 'drone') { const F = yawFrame({ x: c.x, y: c.y + 0.17, z: c.z }, SB.yaw);
    if (G('drone', F)) { mRod(out, fp3(F, 0, -0.04, 0), { x: c.x, y: c.y + 0.08, z: c.z }, 0.03, MAT.black); return out; }
    mBox(out, F, -0.1, -0.04, -0.15, 0.1, 0.05, 0.15, MAT.grey);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const e = fp3(F, sx * 0.32, 0.02, sz * 0.32);
      mRod(out, fp3(F, sx * 0.06, 0.02, sz * 0.08), e, 0.03, MAT.black); mCyl(out, yawFrame(e, 0), 'y', [0, 0, 0], 0.03, 0.03, 0.04, 10, MAT.black);
      mCyl(out, yawFrame(e, 0), 'y', [0, 0.045, 0], 0.17, 0.17, 0.006, 16, { rgb: [0.6, 0.6, 0.62], alpha: 0.35, two: true }); }
    mRod(out, fp3(F, 0, -0.04, 0), { x: c.x, y: c.y + 0.08, z: c.z }, 0.03, MAT.black); }
  return out;
}

function renderScene(ctx, W, H, V, s, opt = {}) {
  const fp = V.fp, ow = Math.max(0.8, W / 460);
  const toC = p => { const dx = p.x - V.P.x, dy = p.y - V.P.y, dz = p.z - V.P.z;
    return { x: dx * V.r.x + dy * V.r.y + dz * V.r.z, y: dx * V.u.x + dy * V.u.y + dz * V.u.z, z: dx * V.f.x + dy * V.f.y + dz * V.f.z }; };
  const scr = V.proj || (q => ({ x: W / 2 + q.x / q.z * fp, y: H / 2 - q.y / q.z * fp }));
  const lerp3 = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t });
  const poly = (pts, fill, stroke, lw) => {
    const path = V.curved ? pts.flatMap((a, i) => { const b = pts[(i + 1) % pts.length]; return Array.from({ length: 10 }, (_, j) => lerp3(a, b, j / 10)); }) : pts;
    const sp = path.map(scr); ctx.beginPath(); sp.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const L = opt.L, rmV = L && L.rm && inRoom(V.P, L.rm);
  let skyCol = C.sky, groundCol = C.ground;
  if (L) {
    const ev = L.env, eSky = ev.sky + (ev.sun && L.sunDir ? ev.sun * Math.max(0, L.sunDir.y) : 0);
    skyCol = rmV ? shadeCol(L, irr(L, { x: (L.rm.x0 + L.rm.x1) / 2, y: L.rm.h - 0.02, z: 0 }, { x: 0, y: -1, z: 0 }, null), [0.8, 0.8, 0.8]) // ceiling
      : shadeCol(L, L.envCol.map(c => ev.sky * c), [1, 1, 1]);
    groundCol = shadeCol(L, L.envCol.map(c => eSky * c), FLOOR_ALB.out);
  }
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  ctx.fillStyle = skyCol; ctx.fillRect(0, 0, W, H);
  // ground below horizon
  const BIG = 1e5;
  let h1, dx, dy;
  if (V.curved) {
    // distorted lens: scan columns for where rays cross the ground plane
    ctx.fillStyle = groundCol; const stp = Math.max(2, W / 180), n = 18;
    for (let x = 0; x < W; x += stp) { const cx = x + stp / 2; let py = 0, pg = V.rayY(cx, 0) < 0, y0 = pg ? 0 : null;
      for (let i = 1; i <= n; i++) { const y = H * i / n, g = V.rayY(cx, y) < 0;
        if (g !== pg) { let a = py, b = y; for (let j = 0; j < 7; j++) { const m = (a + b) / 2; if ((V.rayY(cx, m) < 0) === pg) a = m; else b = m; }
          const yc = (a + b) / 2; if (g) y0 = yc; else { ctx.fillRect(x, y0, stp + 0.6, yc - y0); y0 = null; } }
        py = y; pg = g; }
      if (y0 !== null) ctx.fillRect(x, y0, stp + 0.6, H - y0); }
  } else {
    const dirScr = v => { const z = dot(v, V.f); return { x: W / 2 + dot(v, V.r) / z * fp, y: H / 2 - dot(v, V.u) / z * fp }; };
    h1 = dirScr(add(V.fh, V.rh, -1)); const h2 = dirScr(add(V.fh, V.rh, 1));
    dx = h2.x - h1.x; dy = h2.y - h1.y; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
    let nx = -dy, ny = dx; const down = { x: -V.r.y, y: V.u.y };
    if (nx * down.x + ny * down.y < 0) { nx = -nx; ny = -ny; }
    ctx.fillStyle = groundCol; ctx.beginPath();
    ctx.moveTo(h1.x - dx * BIG, h1.y - dy * BIG); ctx.lineTo(h1.x + dx * BIG, h1.y + dy * BIG);
    ctx.lineTo(h1.x + dx * BIG + nx * BIG, h1.y + dy * BIG + ny * BIG); ctx.lineTo(h1.x - dx * BIG + nx * BIG, h1.y - dy * BIG + ny * BIG); ctx.fill();
  }
  // lit floor (monitor) or illuminance heat map (3D set)
  const cellL = L || opt.heat;
  if (cellL) {
    const alb = cellL.rm ? FLOOR_ALB.room : FLOOR_ALB.out;
    for (const c of floorCells(cellL, s)) {
      const q = [{ x: c.a, y: 0, z: c.c }, { x: c.b, y: 0, z: c.c }, { x: c.b, y: 0, z: c.d }, { x: c.a, y: 0, z: c.d }].map(toC);
      if (q.some(p => p.z < 0.06)) continue;
      const col = L ? shadeCol(L, c.E, alb) : heatCol(lux(c.E)); poly(q, col, col, 0.6);
    }
  } else if (opt.world && roomInfo()) { const rm = roomInfo(), n = clamp(Math.ceil(rm.side), 2, 12), col = flatCol(FLOOR_ALB.room.map(v => v * 1.5), UP);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = rm.x0 + rm.side * i / n, b = rm.x0 + rm.side * (i + 1) / n, c = rm.z0 + rm.side * j / n, d = rm.z0 + rm.side * (j + 1) / n;
      const q = [{ x: a, y: 0, z: c }, { x: b, y: 0, z: c }, { x: b, y: 0, z: d }, { x: a, y: 0, z: d }].map(toC); if (q.some(p => p.z < 0.06)) continue; poly(q, col, col, 0.6); } }
  // floor grid
  const gc = opt.gridC || { x: s.A.x, z: s.A.z };
  const R = opt.gridR || 14, step = R > 40 ? 5 : R > 20 ? 2 : 1;
  const gx = Math.round(gc.x / step) * step, gz = Math.round(gc.z / step) * step;
  const seg3 = (a, b) => { let q1 = toC(a), q2 = toC(b); const n = 0.1; if (q1.z < n && q2.z < n) return;
    if (q1.z < n) { const t = (n - q1.z) / (q2.z - q1.z); q1 = { x: q1.x + (q2.x - q1.x) * t, y: q1.y + (q2.y - q1.y) * t, z: n }; }
    if (q2.z < n) { const t = (n - q2.z) / (q1.z - q2.z); q2 = { x: q2.x + (q1.x - q2.x) * t, y: q2.y + (q1.y - q2.y) * t, z: n }; }
    if (V.curved) { const nn = 24; for (let i = 0; i <= nn; i++) { const p = scr(lerp3(q1, q2, i / nn)); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } return; }
    const p1 = scr(q1), p2 = scr(q2); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); };
  ctx.strokeStyle = C.grid; ctx.lineWidth = Math.max(0.7, W / 900); ctx.globalAlpha = L ? 0.25 : 1; ctx.beginPath();
  for (let i = -R; i <= R; i += step) { seg3({ x: gx + i, y: 0, z: gz - R }, { x: gx + i, y: 0, z: gz + R }); seg3({ x: gx - R, y: 0, z: gz + i }, { x: gx + R, y: 0, z: gz + i }); }
  ctx.stroke(); ctx.globalAlpha = 1;
  ctx.strokeStyle = C.pencil; ctx.globalAlpha = .5; ctx.lineWidth = Math.max(1, W / 700); ctx.beginPath();
  if (V.curved) { let pen = false;
    for (let i = 0; i <= 360; i += 1.5) { const a = i * DEG, v = { x: Math.sin(a), y: 0, z: Math.cos(a) }, q = { x: dot(v, V.r), y: dot(v, V.u), z: dot(v, V.f) };
      if (q.z < 0.02) { pen = false; continue; } const p = scr(q); pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true; } }
  else { ctx.moveTo(h1.x - dx * BIG, h1.y - dy * BIG); ctx.lineTo(h1.x + dx * BIG, h1.y + dy * BIG); }
  ctx.stroke(); ctx.globalAlpha = 1;

  const parts = [], labels = [];
  // model faces: back faces culled; the lit monitor shades each face with the light model, the 3D set with a fixed key light
  const pushFaces = (faces, ex, skipL) => { for (const fc of faces) {
    const m = fc.m, pts = fc.p, k = pts.length; let cx = 0, cy = 0, cz = 0; for (const p of pts) { cx += p.x; cy += p.y; cz += p.z; }
    const ctr = { x: cx / k, y: cy / k, z: cz / k }; let n = fc.n;
    if (dot(n, sub3(V.P, ctr)) <= 0) { if (!m.two) continue; n = { x: -n.x, y: -n.y, z: -n.z }; }
    const q = pts.map(toC); if (q.some(p => p.z < 0.05)) continue;
    const z = q.reduce((a, p) => a + p.z, 0) / k;
    const col = m.emit ? emitCol(m, L) : m.css ? m.css : L ? shadeCol(L, irr(L, ctr, n, ex, skipL), m.rgb) : flatCol(m.rgb, n);
    parts.push({ z, draw() { if (m.alpha) ctx.globalAlpha = m.alpha; poly(q, col, col, 0.6); ctx.globalAlpha = 1; } });
  } };
  // room walls as tiled boxes (tiles let light fall off across a wall and keep depth sorting sane); furniture as models
  const outline = L ? 'rgba(0,0,0,.28)' : C.ink, rmS = roomInfo();
  setBoxes().forEach(b => {
    if (b.kind === 'prop' || b.kind === 'flat') { if (!b.part) pushFaces(propFaces(b.obj), b.id); return; }
    let bb = b;
    if (opt.world && b.kind === 'wall' && rmS) { // cutaway: a wall standing between the viewer and the room drops to a skirting
      const i = b.wi; if ([V.P.z > rmS.z1, V.P.z < rmS.z0, V.P.x > rmS.x1, V.P.x < rmS.x0][i]) bb = { ...b, cy: 0.06, hy: 0.06 }; }
    boxFaces(bb).forEach(fc => {
      const ctr = fc.c.reduce((m, p) => ({ x: m.x + p.x / 4, y: m.y + p.y / 4, z: m.z + p.z / 4 }), { x: 0, y: 0, z: 0 });
      if (dot(fc.n, sub3(V.P, ctr)) <= 0) return;
      const step = L ? 0.55 : 1.2, nu = clamp(Math.ceil(fc.w / step), 1, 14), nv = clamp(Math.ceil(fc.h / step), 1, 10), flat = L ? null : flatCol(bb.rgb, fc.n);
      const [p0, p1, p2, p3] = fc.c, at = (u, v) => lerp3(lerp3(p0, p1, u), lerp3(p3, p2, u), v);
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const q = [at(i / nu, j / nv), at((i + 1) / nu, j / nv), at((i + 1) / nu, (j + 1) / nv), at(i / nu, (j + 1) / nv)].map(toC);
        if (q.some(p => p.z < 0.05)) continue;
        const z = q.reduce((m, p) => m + p.z, 0) / 4, col = L ? shadeCol(L, irr(L, at((i + 0.5) / nu, (j + 0.5) / nv), fc.n, b.id), bb.rgb) : flat;
        parts.push({ z, draw: () => poly(q, col, col, 0.6) });
      }
      if (!L) { const q = fc.c.map(toC); if (q.every(p => p.z > 0.05)) parts.push({ z: q.reduce((m, p) => m + p.z, 0) / 4 - 0.002, draw() { ctx.globalAlpha = 0.35; poly(q, null, C.pencil, ow); ctx.globalAlpha = 1; } }); }
    });
  });
  // light fixtures and their stands (in frame on the monitor too, so a stand in shot shows up)
  if (opt.fixtures !== false) (opt.LC || L || lightCtx(s)).lights.forEach(li => pushFaces(fixtureFaces(li), null, li.l.id));
  const figure = (sb, fill, label, alb, fid) => {
    const sk = skeleton(keyOf(s, sb), sb), JJ = sk.J, HR = sk.headR;
    const th = sb.face * DEG, fw = { x: Math.sin(th), z: Math.cos(th) }, rg = { x: Math.cos(th), z: -Math.sin(th) };
    const W3 = ([lx, ly, lz]) => ({ x: sb.x + rg.x * lx + fw.x * lz, y: ly, z: sb.z + rg.z * lx + fw.z * lz });
    const q = {}; for (const k in JJ) q[k] = toC(W3(JJ[k]));
    // lit colour of a limb: normal perpendicular to the limb, on the side facing the camera
    const limbCol = (a, b) => { if (!L && !opt.world) return fill; const wa = W3(JJ[a]), wb = W3(JJ[b]), mid = lerp3(wa, wb, 0.5), ax = norm(sub3(wb, wa)), v = sub3(V.P, mid);
      const nn = norm(add(v, ax, -dot(v, ax))); return L ? shadeCol(L, irr(L, mid, nn, fid), alb) : flatCol(alb, nn); };
    const sh = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; sh.push(toC({ x: sb.x + Math.cos(a) * .34, y: 0.003, z: sb.z + Math.sin(a) * .34 })); }
    if (!L && sh.every(p => p.z > 0.05)) parts.push({ z: (q.pv || q.hp).z + 0.4, draw: () => poly(sh, C.shadow) });
    sk.segs.forEach(([a, b, w]) => { const q1 = q[a], q2 = q[b]; if (q1.z < 0.08 || q2.z < 0.08) return;
      const col = limbCol(a, b);
      parts.push({ z: (q1.z + q2.z) / 2, draw() { const p1 = scr(q1), p2 = scr(q2), lw = w * fp / ((q1.z + q2.z) / 2);
        ctx.lineCap = 'round'; ctx.strokeStyle = outline; ctx.lineWidth = lw + ow * 2; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); } }); });
    if (!sk.dog && q.shL.z > 0.08 && q.shR.z > 0.08 && q.ch.z > 0.08) parts.push({ z: (q.shL.z + q.shR.z + q.ch.z) / 3 - 0.001, draw() {
      const pts = [q.shL, q.shR, q.ch].map(scr), lw = 0.1 * fp / q.ch.z, fill = limbCol('shL', 'shR');
      ctx.lineJoin = 'round'; ctx.strokeStyle = outline; ctx.lineWidth = lw + ow * 2; ctx.fillStyle = fill;
      ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = fill; ctx.lineWidth = lw; ctx.stroke(); ctx.fill(); } });
    const hq = q.hd, hw = W3(JJ.hd);
    if (hq.z > HR + 0.02) parts.push({ z: hq.z, draw() {
      const c = scr(hq), rr = HR * fp / hq.z;
      ctx.fillStyle = fill; ctx.strokeStyle = outline; ctx.lineWidth = ow * 1.6;
      if (L) { // sample the head's lit side: normals fanned around the silhouette, brightest one sets the gradient
        const nc = norm(sub3(V.P, hw)), ring = [];
        for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, n = norm(add(add({ x: nc.x * 0.6, y: nc.y * 0.6, z: nc.z * 0.6 }, V.r, Math.cos(a)), V.u, Math.sin(a)));
          const E = irr(L, add(hw, n, HR), n, fid); ring.push({ a, E, y: lux(E) }); }
        const br = ring.reduce((m, r) => r.y > m.y ? r : m, ring[0]), dk = ring[(ring.indexOf(br) + 4) % 8];
        const Ec = irr(L, add(hw, nc, HR), nc, fid), dx = Math.cos(br.a) * rr, dy = -Math.sin(br.a) * rr;
        const g = ctx.createLinearGradient(c.x + dx, c.y + dy, c.x - dx, c.y - dy);
        g.addColorStop(0, shadeCol(L, br.E, alb)); g.addColorStop(0.5, shadeCol(L, Ec, alb)); g.addColorStop(1, shadeCol(L, dk.E, alb));
        ctx.fillStyle = g;
      } else if (opt.world) { const kx = dot(KEYL, V.r), ky = -dot(KEYL, V.u), kl = Math.hypot(kx, ky) || 1, dx = kx / kl * rr, dy = ky / kl * rr;
        const g = ctx.createLinearGradient(c.x + dx, c.y + dy, c.x - dx, c.y - dy); g.addColorStop(0, flatCol(alb, KEYL)); g.addColorStop(1, flatCol(alb, { x: -KEYL.x, y: -KEYL.y, z: -KEYL.z })); ctx.fillStyle = g; }
      ctx.beginPath(); ctx.ellipse(c.x, c.y, rr * 0.7, rr * 0.98, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); // a real-size head (about 1/7.5 of the height)
      const sphere = d => ({ x: hw.x + d.x * HR * 0.72, y: hw.y + d.y * HR * 0.98, z: hw.z + d.z * HR * 0.86 });
      const vis = (d, pt) => (d.x * (V.P.x - pt.x) + d.y * (V.P.y - pt.y) + d.z * (V.P.z - pt.z)) > 0;
      // the face: two dots and a mouth (and brows) on the front of the head, from the same shapes as the 3D figure
      const dirOf = ([la, lo]) => { const cl = Math.cos(la); return { x: (rg.x * Math.sin(lo) + fw.x * Math.cos(lo)) * cl, y: Math.sin(la), z: (rg.z * Math.sin(lo) + fw.z * Math.cos(lo)) * cl }; };
      const at = q => { const d = dirOf(q), pt = sphere(d); if (!vis(d, pt)) return null; const qq = toC(pt); return qq.z < 0.05 ? null : scr(qq); };
      const fs = faceShape(sb.expr), px = fp / hq.z;
      ctx.strokeStyle = ctx.fillStyle = '#141416'; ctx.globalAlpha = 1; ctx.lineWidth = Math.max(1, 0.008 * px); ctx.lineCap = 'round';
      for (const sd of [-1, 1]) { const p = at([FACE_EYE, sd * 0.36]); if (p) { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, fs.eye * px), 0, Math.PI * 2); ctx.fill(); } }
      for (const l of fs.lines) { ctx.beginPath(); let pen = false; for (const q of l) { const p = at(q); if (!p) { pen = false; continue; } pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true; } ctx.stroke(); }
    } });
    if (opt.labels !== false) { const top = toC({ x: sb.x, y: sk.top + 0.2, z: sb.z }); if (top.z > 0.2) labels.push({ p: scr(top), t: label }); }
  };
  subjKeys(s).forEach(k => { const alb = subjCol(k, s); figure(s[k], flatCol(alb, KEYL), k, alb, 'fig' + k); });
  if (opt.extra) opt.extra(pushFaces);
  parts.sort((a, b) => b.z - a.z).forEach(p => {
    const b = opt.blur ? opt.blur(p.z) : 0;
    if (b > 0.6) ctx.filter = `blur(${b.toFixed(1)}px)`;
    p.draw(); if (b > 0.6) ctx.filter = 'none';
  });
  const fs = Math.max(9, Math.min(13, W / 48));
  ctx.font = `600 ${fs}px "Pretendard Variable", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  labels.forEach(l => { if (l.p.y < fs || l.p.y > H || l.p.x < 0 || l.p.x > W) return;
    ctx.fillStyle = C.sheet; ctx.globalAlpha = .85; ctx.fillRect(l.p.x - fs * .6, l.p.y - fs * 1.15, fs * 1.2, fs * 1.15); ctx.globalAlpha = 1;
    ctx.fillStyle = C.ink; ctx.fillText(l.t, l.p.x, l.p.y - 1); });
  if (opt.after) opt.after(ctx, toC, scr);
  if (opt.thirds) drawGuide(ctx, W, H, opt.thirds, opt.guideFlip);
  if (opt.move) drawMove(ctx, W, H, s.move, s);
  ctx.restore();
}
function renderMonitor(ctx, W, H, s, opt = {}) {
  const V = monitorView(s, W, H), o = V.o;
  const blur = opt.blur ? (z => Math.min(W / 18, blurMM(o, z) * H / o.ih * 0.42)) : null;
  const gR = clamp(Math.hypot(s.cam.x - s.A.x, s.cam.z - s.A.z) * 1.3 + 8, 10, 70);
  // lens chart: a straight grid in front of the lens, drawn through the lens' distortion
  const after = c => {
    if (o.fish && o.circle * W / o.iw < Math.hypot(W, H) / 2) { // black outside the fisheye's image circle
      c.fillStyle = '#000'; c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, o.circle * W / o.iw, 0, Math.PI * 2); c.fill('evenodd'); }
    const kt = KIT(), sq = state.squeeze || 1;
    if (kt.circle && !o.fish && Math.hypot(o.iw / sq, o.ih) > kt.circle) { // sensor larger than the lens covers: dark corners
      const ry = kt.circle / 2 * W / o.iw, rx = ry * sq; c.save(); c.translate(W / 2, H / 2); c.scale(rx / ry, 1);
      const g = c.createRadialGradient(0, 0, ry * 0.9, 0, 0, ry * 1.06); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      c.fillStyle = g; c.fillRect(-W * 2, -H * 2, W * 4, H * 4); c.restore(); }
    if (!opt.lensGrid) return;
    const tH = o.tanH * 1.1, tV = o.tanV * 1.1, pr = q => V.proj ? V.proj(q) : { x: W / 2 + q.x * V.fp, y: H / 2 - q.y * V.fp };
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.beginPath();
    const line = fn => { for (let i = 0; i <= 32; i++) { const [a, b] = fn(i / 16 - 1), p = pr({ x: a, y: b, z: 1 }); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } };
    for (let i = -6; i <= 6; i++) { line(t => [i / 6 * tH, t * tV]); line(t => [t * tH, i / 6 * tV]); }
    c.stroke(); };
  const L = opt.lit ? lightCtx(s) : null; if (L) L.fc = !!opt.fc;
  V.L = L;
  renderScene(ctx, W, H, V, s, { ...opt, L, blur, after, gridC: { x: (s.cam.x + s.A.x) / 2, z: (s.cam.z + s.A.z) / 2 }, gridR: gR, move: opt.move !== false });
  return V;
}

function arrow(ctx, x1, y1, x2, y2, hw) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hw * Math.cos(a - .45), y2 - hw * Math.sin(a - .45));
  ctx.lineTo(x2 - hw * Math.cos(a + .45), y2 - hw * Math.sin(a + .45)); ctx.closePath(); ctx.fill();
}
let guideCol = '#FFFFFF', guideStr = 1; try { guideCol = localStorage.getItem('framecontis.guidecol') || guideCol; guideStr = +(localStorage.getItem('framecontis.guidestr') ?? 1); } catch (e) {}
function drawGuide(ctx, W, H, g, flip = 0) {
  if (g === true) g = 'thirds'; if (!g || g === 'none') return;
  const [al, lw] = GUIDE_STR[guideStr] || GUIDE_STR[1], dark = guideCol === '#111111';
  ctx.save(); ctx.strokeStyle = guideCol; ctx.globalAlpha = al; ctx.lineWidth = lw; ctx.shadowColor = dark ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.6)'; ctx.shadowBlur = 2.5; // a halo in the opposite tone keeps the line readable on any picture
  const L = (x0, y0, x1, y1) => { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }, fx = flip & 1, fy = flip & 2;
  const X = x => fx ? W - x : x, Y = y => fy ? H - y : y; // mirrored corners for the turned versions
  ctx.beginPath();
  if (g === 'thirds' || g === 'phi') { const a = g === 'phi' ? 1 / (PHI * PHI) : 1 / 3; ctx.setLineDash([4, 4]);
    for (const t of [a, 1 - a]) { L(W * t, 0, W * t, H); L(0, H * t, W, H * t); } }
  if (g === 'diag') { const r = H * H / W; L(0, 0, W, H); L(W, 0, 0, H); ctx.stroke(); ctx.beginPath(); ctx.setLineDash([5, 4]);
    L(W, 0, W - r, H); L(0, H, r, 0); L(0, 0, r, H); L(W, H, W - r, 0); }
  if (g === 'tri') { const A = { x: X(0), y: Y(H) }, B = { x: X(W), y: Y(0) }, foot = P => { const dx = B.x - A.x, dy = B.y - A.y, t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / (dx * dx + dy * dy); return { x: A.x + dx * t, y: A.y + dy * t }; };
    L(A.x, A.y, B.x, B.y); for (const P of [{ x: X(0), y: Y(0) }, { x: X(W), y: Y(H) }]) { const q = foot(P); L(P.x, P.y, q.x, q.y); } }
  if (g === 'spiral') { // quarter arcs through ever smaller squares of a golden rectangle, stretched to the frame
    ctx.save(); ctx.translate(fx ? W : 0, fy ? H : 0); ctx.scale((fx ? -1 : 1) * W / PHI, (fy ? -1 : 1) * H);
    let x = 0, y = 0, w = PHI, h = 1; const sq = [];
    for (let i = 0; i < 9; i++) { const d = i % 4;
      if (d === 0) { sq.push([x, y, h, h]); ctx.moveTo(x, y + h); ctx.arc(x + h, y + h, h, Math.PI, 1.5 * Math.PI); x += h; w -= h; }
      else if (d === 1) { sq.push([x, y, w, w]); ctx.arc(x, y + w, w, 1.5 * Math.PI, 2 * Math.PI); y += w; h -= w; }
      else if (d === 2) { sq.push([x + w - h, y, h, h]); ctx.arc(x + w - h, y, h, 0, 0.5 * Math.PI); w -= h; }
      else { sq.push([x, y + h - w, w, w]); ctx.arc(x + w, y + h - w, w, 0.5 * Math.PI, Math.PI); h -= w; } }
    ctx.restore(); ctx.lineWidth = lw * 1.3; ctx.stroke(); ctx.beginPath(); ctx.lineWidth = lw * 0.8; ctx.globalAlpha = al * 0.4;
    ctx.save(); ctx.translate(fx ? W : 0, fy ? H : 0); ctx.scale((fx ? -1 : 1) * W / PHI, (fy ? -1 : 1) * H); sq.slice(0, 6).forEach(([a, b, c, e]) => ctx.rect(a, b, c, e)); ctx.restore(); }
  if (g === 'center') { L(W / 2, 0, W / 2, H); L(0, H / 2, W, H / 2); ctx.stroke(); ctx.beginPath(); ctx.setLineDash([3, 5]); L(W / 4, 0, W / 4, H); L(W * 3 / 4, 0, W * 3 / 4, H);
    ctx.moveTo(W / 2 + Math.min(W, H) * 0.06, H / 2); ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.06, 0, Math.PI * 2); }
  if (g === 'safe') { for (const [k, d] of [[0.93, []], [0.9, [4, 4]]]) { ctx.stroke(); ctx.beginPath(); ctx.setLineDash(d); ctx.rect(W * (1 - k) / 2, H * (1 - k) / 2, W * k, H * k); }
    ctx.stroke(); ctx.beginPath(); ctx.setLineDash([]); const c = Math.min(W, H) * 0.03; L(W / 2 - c, H / 2, W / 2 + c, H / 2); L(W / 2, H / 2 - c, W / 2, H / 2 + c); }
  ctx.stroke(); ctx.restore(); }
function drawMove(ctx, W, H, k, s) {
  if (k === 'static') return;
  const lw = Math.max(1.6, W / 200), hw = lw * 4.5, m = Math.min(W, H), d = s && moveDir(s);
  const R = !d || Math.abs(d.pan) < 0.5 || d.pan > 0, U = !d || Math.abs(d.tilt) < 0.5 || d.tilt > 0, TR = !d || Math.abs(d.rt) < 0.05 || d.rt > 0, BU = d ? d.up >= 0 : k !== 'craned';
  const IN = d ? (Math.abs(d.fw) < 0.05 ? k !== 'dollyout' : d.fw > 0) : k !== 'dollyout', ZI = d ? (Math.abs(d.zoom) < 0.01 ? k !== 'zoomout' : d.zoom > 0) : k !== 'zoomout';
  const hx = (x1, x2, y, right) => right ? arrow(ctx, W * x1, y, W * x2, y, hw) : arrow(ctx, W * x2, y, W * x1, y, hw);
  ctx.save(); ctx.strokeStyle = C.accent; ctx.fillStyle = C.accent; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = lw * 2;
  if (k === 'pan') hx(.3, .7, H * .9, R);
  if (k === 'whip') { hx(.22, .78, H * .88, R); hx(.3, .7, H * .88 + lw * 4, R); }
  if (k === 'tilt') U ? arrow(ctx, W * .93, H * .7, W * .93, H * .3, hw) : arrow(ctx, W * .93, H * .3, W * .93, H * .7, hw);
  if (k === 'track') { hx(.25, .75, H * .9, TR); ctx.beginPath(); ctx.moveTo(W * .25, H * .9 + lw * 2.5); ctx.lineTo(W * .75, H * .9 + lw * 2.5); ctx.stroke(); }
  if (k === 'arc') { ctx.beginPath(); ctx.ellipse(W * .5, H * .78, W * .22, H * .1, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    const a = TR ? 0.15 * Math.PI : 0.85 * Math.PI, ex = W * .5 + W * .22 * Math.cos(a), ey = H * .78 + H * .1 * Math.sin(a); arrow(ctx, ex + (TR ? -W * .02 : W * .02), ey + H * .02, ex, ey, hw); }
  if (k === 'crane' || k === 'craned') BU ? arrow(ctx, W * .07, H * .85, W * .07, H * .45, hw) : arrow(ctx, W * .07, H * .45, W * .07, H * .85, hw);
  if (k === 'dollyin' || k === 'dollyout') { const o = m * .07, i = m * .22;
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sy]) => { const ox = sx < 0 ? W - o : o, oy = sy < 0 ? H - o : o, ix = sx < 0 ? W - i * 1.4 : i * 1.4, iy = sy < 0 ? H - i : i;
      IN ? arrow(ctx, ox, oy, ix, iy, hw) : arrow(ctx, ix, iy, ox, oy, hw); }); }
  if (k === 'zoom' || k === 'zoomout') { ctx.setLineDash([lw * 3, lw * 2]); ctx.strokeRect(W * .25, H * .25, W * .5, H * .5); ctx.setLineDash([]);
    if (ZI) { arrow(ctx, W * .08, H * .08, W * .23, H * .23, hw); arrow(ctx, W * .92, H * .92, W * .77, H * .77, hw); }
    else { arrow(ctx, W * .23, H * .23, W * .08, H * .08, hw); arrow(ctx, W * .77, H * .77, W * .92, H * .92, hw); } }
  if (k === 'hand') { ctx.beginPath(); for (let x = W * .3; x <= W * .7; x += 2) { const y = H * .1 + Math.sin((x - W * .3) / (W * .4) * Math.PI * 5) * H * .025; x === W * .3 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  const label = s ? moveName(s, 'en') : (MOVES.find(x => x.k === k) || {}).en; ctx.shadowBlur = 0;
  const fs = Math.max(9, W / 45); ctx.font = `600 ${fs}px "Pretendard Variable", sans-serif`;
  const tw = ctx.measureText(label).width; ctx.fillStyle = C.accent; ctx.fillRect(W - tw - fs * 1.4, H - fs * 2.1, tw + fs * .8, fs * 1.5);
  ctx.fillStyle = C.sheet; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, W - tw - fs, H - fs * 1.35);
  ctx.restore();
}

/* ---------- WebGL renderer (three.js): the 3D set and the monitor drawn with real depth, physically scaled lights and shadow maps ---------- */
// Units match the canvas renderer: spot / point intensity in candela, ambient and sky in lux, inverse-square falloff,
// HDR render then the same exposure (N²/t = L·S/K) and tone curve in a post pass, which also applies the lens distortion and depth of field.
let gl = null;
function initGL() {
  if (!window.THREE) return null;
  const rev = +THREE.REVISION; // r152+ manages colour spaces itself: keep r128's behaviour (values are already linear)
  if (THREE.ColorManagement && 'enabled' in THREE.ColorManagement) THREE.ColorManagement.enabled = false;
  try {
    const canvas = document.createElement('canvas'), R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    // HDR render target: half float where the GPU can draw into it, otherwise plain 8-bit (some older Android and iOS GPUs) rather than a black frame
    const hdr = R.capabilities.isWebGL2 ? (R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float')) : !!R.extensions.get('EXT_color_buffer_half_float');
    rtType = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    if (rev < 155) R.physicallyCorrectLights = true; // physical light units are the default from r155
    if ('outputColorSpace' in R) R.outputColorSpace = THREE.LinearSRGBColorSpace; else R.outputEncoding = THREE.LinearEncoding; R.toneMapping = THREE.NoToneMapping; R.setPixelRatio(1);
    R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene(), root = new THREE.Group(); root.scale.x = -1; scene.add(root); // the app's axes are left-handed; mirroring x lets three's camera see them unflipped
    const parts = {}; ['stat', 'fix', 'figs', 'cam', 'heat', 'env', 'ghost', 'grid'].forEach(k => { parts[k] = new THREE.Group(); root.add(parts[k]); });
    const cam = new THREE.Camera(); cam.matrixAutoUpdate = false;
    const shared = o => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0, ...o }); m.userData.shared = true; return m; };
    const basic = o => { const m = new THREE.MeshBasicMaterial({ vertexColors: true, ...o }); m.userData.shared = true; return m; };
    const solid = (rgb, o = {}) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, ...o }); m.color.setRGB(...rgb); m.userData.shared = true; return m; };
    const mats = {
      std: shared(), std2: shared({ side: THREE.DoubleSide }), metal: shared({ roughness: 0.32, metalness: 0.5 }), metal2: shared({ roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide }),
      alpha2: shared({ side: THREE.DoubleSide, transparent: true, opacity: 0.35, depthWrite: false }),
      emit: basic(), emit2: basic({ side: THREE.DoubleSide }), emitA: basic({ side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }),
      heat: basic({ transparent: true, opacity: 0.82, depthWrite: false }),
      grid: Object.assign(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), { userData: { shared: true } }),
      ghostOk: basic({ vertexColors: false, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }), ghostBad: basic({ vertexColors: false, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
      shirtA: solid(ALB.A, { roughness: 0.85 }), shirtB: solid([0.36, 0.12, 0.09], { roughness: 0.85 }), pants: solid([0.07, 0.075, 0.09], { roughness: 0.9 }), skin: solid(ALB.skin, { roughness: 0.6 }),
      shoe: solid([0.03, 0.03, 0.03], { roughness: 0.5 }), hair: solid([0.03, 0.022, 0.018], { roughness: 0.55 }), eye: solid([0.01, 0.01, 0.012], { roughness: 0.2 }),
    };
    const geo = { torus: new THREE.TorusGeometry(1, 0.15, 8, 28), sph: new THREE.SphereGeometry(1, 28, 18), cyl: new THREE.CylinderGeometry(1, 1, 1, 18, 1, true), box: new THREE.BoxGeometry(1, 1, 1) };
    Object.values(geo).forEach(g => g.userData.shared = true);
    const tex = o => { const c = document.createElement('canvas'); c.width = c.height = o.n; o.draw(c.getContext('2d'), o.n); const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; if ('colorSpace' in t) t.colorSpace = o.lin ? THREE.NoColorSpace : THREE.SRGBColorSpace; else t.encoding = o.lin ? THREE.LinearEncoding : THREE.sRGBEncoding; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return t; };
    // 1 m concrete tile with a faint grid line, a 1.2 m patch of oak boards, and a soft glow for light sources
    const ground = tex({ n: 256, draw(x, n) { x.fillStyle = 'rgb(122,122,118)'; x.fillRect(0, 0, n, n); const r = hashRnd('ground');
      for (let i = 0; i < 2600; i++) { const g = 100 + r() * 50; x.fillStyle = `rgba(${g},${g},${g - 4},.35)`; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } } });
    const wood = tex({ n: 512, draw(x, n) { const r = hashRnd('oak'), pw = n / 6;
      for (let i = 0; i < 6; i++) { const t = 0.85 + r() * 0.3; x.fillStyle = `rgb(${Math.round(156 * t)},${Math.round(118 * t)},${Math.round(84 * t)})`; x.fillRect(i * pw, 0, pw, n);
        for (let k = 0; k < 26; k++) { x.strokeStyle = `rgba(70,45,25,${0.05 + r() * 0.08})`; x.lineWidth = 1 + r() * 1.5; x.beginPath(); const xx = i * pw + r() * pw; x.moveTo(xx, 0); x.bezierCurveTo(xx + r() * 6 - 3, n / 3, xx + r() * 6 - 3, n * 2 / 3, xx + r() * 4 - 2, n); x.stroke(); }
        const cut = r() * n; x.fillStyle = 'rgba(40,25,15,.55)'; x.fillRect(i * pw, cut, pw, 2); x.fillRect(i * pw, 0, 2, n); } } });
    const glow = tex({ n: 128, lin: true, draw(x, n) { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } });
    // environment lights live for the whole session so the light count (and the compiled shaders) stay stable
    const hemi = new THREE.HemisphereLight(0, 0, 1), work = new THREE.HemisphereLight(0xffffff, 0x888888, 0), amb = new THREE.AmbientLight(0, 1), sun = new THREE.DirectionalLight(0, 0);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 90 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    parts.env.add(hemi, work, amb, sun, sun.target);
    // sky dome: brighter at the horizon, deeper overhead; scaled to the environment's sky luminance at render time
    const sg = new THREE.SphereGeometry(250, 32, 16), sp = sg.attributes.position, scol = [];
    for (let i = 0; i < sp.count; i++) { const h = sp.getY(i) / 250, t = Math.max(0, h), z = [0.2, 0.38, 1.05], hz = [1.12, 1.0, 0.86], gr = [0.35, 0.34, 0.32];
      const c = h < 0 ? gr : hz.map((v, j) => v + (z[j] - v) * Math.pow(t, 0.6)); scol.push(...c); }
    sg.setAttribute('color', new THREE.Float32BufferAttribute(scol, 3));
    const skyM = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false }); skyM.userData.shared = true;
    const sky = new THREE.Mesh(sg, skyM); sky.frustumCulled = false; sky.renderOrder = -1; parts.env.add(sky);
    const sunSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sunSpr.frustumCulled = false; parts.env.add(sunSpr);
    const post = new THREE.ShaderMaterial({ vertexShader: POST_VS, fragmentShader: POST_FS, depthTest: false, depthWrite: false,
      uniforms: Object.fromEntries(['tCol', 'tDep', 'renTan', 'area', 'v', 'tD', 'k', 'rc', 'distort', 'expo', 'fc', 'nearZ', 'farZ', 'blur', 'fmm', 'Nst', 'smm', 'pxmm', 'maxR', 'vig', 'circR', 'sq', 'circOn'].map(k => [k, { value: k === 'renTan' || k === 'area' ? new THREE.Vector2() : 0 }])) });
    const postScene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false; postScene.add(quad);
    return { R, canvas, scene, root, parts, cam, mats, geo, charMats: {}, taper: {}, ground, wood, glow, hemi, work, amb, sun, sky, sunSpr, post, postScene, postCam: new THREE.Camera(), keys: {}, rts: {}, walls: [], ceiling: null, lights: [], glows: [], cw: 0, ch: 0 };
  } catch (e) { console.warn('WebGL unavailable, using the canvas renderer', e); return null; }
}
function clearGroup(g) { while (g.children.length) { const c = g.children.pop();
  c.traverse(o => { if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.userData.shared) return; if (m.map && !m.map._keep) m.map.dispose(); m.dispose(); }); if (o.isLight && typeof o.dispose === 'function') o.dispose(); }); } }
// the face lists from the model builders → a few merged meshes, one per material kind, wound to match each face's normal
function glMeshes(faces, cast) {
  const B = {};
  for (const fc of faces) { const m = fc.m; let key, col;
    if (m.emit) { const c = m.col || kelvinRGB(m.emit), mx = Math.max(...c), d = m.dim || 1; col = c.map(x => x / mx * d); key = m.alpha ? 'emitA' : m.two ? 'emit2' : 'emit'; }
    else if (m.css) { if (m.css === C.accent) { col = [0.02, 0.05, 0.16]; key = 'std'; } else { col = hexLin(m.css).map(x => x * (m.css === '#E5483A' ? 0.3 : 0.06)); key = 'emit'; } }
    else if (m.alpha) { col = m.rgb; key = 'alpha2'; }
    else { col = m.rgb; key = (m.rgb === MAT.metal.rgb ? 'metal' : 'std') + (m.two ? '2' : ''); }
    const b = B[key] || (B[key] = { p: [], n: [], c: [] }), P = fc.p;
    let nx = 0, ny = 0, nz = 0; for (let i = 0; i < P.length; i++) { const a = P[i], c = P[(i + 1) % P.length]; nx += (a.y - c.y) * (a.z + c.z); ny += (a.z - c.z) * (a.x + c.x); nz += (a.x - c.x) * (a.y + c.y); }
    const idx = P.map((_, i) => i); if (nx * fc.n.x + ny * fc.n.y + nz * fc.n.z < 0) idx.reverse();
    for (let t = 1; t < idx.length - 1; t++) for (const i of [idx[0], idx[t], idx[t + 1]]) { const p = P[i], n = fc.vn ? fc.vn[i] : fc.n; b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.c.push(col[0], col[1], col[2]); }
  }
  return Object.entries(B).map(([key, b]) => { const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    const mesh = new THREE.Mesh(g, gl.mats[key]); mesh.castShadow = cast && (key.startsWith('std') || key.startsWith('metal')); mesh.receiveShadow = !key.startsWith('emit'); return mesh; });
}
// room, floor, walls and furniture (shared by every shot)
function glBuildStatic() {
  const g = gl.parts.stat, rm = roomInfo(); clearGroup(g); gl.walls = []; gl.freeWalls = []; gl.ceiling = null;
  const gm = new THREE.MeshStandardMaterial({ map: gl.ground, roughness: 0.95 }); gm.map.repeat.set(160, 160); gm.map._keep = true;
  const gp = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), gm); gp.rotation.x = -Math.PI / 2; gp.position.y = -0.002; gp.receiveShadow = true; g.add(gp); gl.gp = gp;
  const box = (b, rgb, o = {}) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.85, ...o }); m.color.setRGB(...rgb); const mesh = new THREE.Mesh(gl.geo.box, m);
    mesh.scale.set(b.hx * 2, b.hy * 2, b.hz * 2); mesh.position.set(b.cx, b.cy, b.cz); mesh.rotation.y = (b.yaw || 0) * DEG; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); return mesh; };
  if (rm) { const wm = new THREE.MeshStandardMaterial({ map: gl.wood, roughness: 0.55 }); wm.map.repeat.set(rm.side / 1.2, rm.side / 1.2); wm.map._keep = true;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(rm.side, rm.side), wm); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.001; fl.receiveShadow = true; g.add(fl);
    gl.ceiling = box({ cx: 0, cy: rm.h + 0.05, cz: 0, hx: rm.side / 2 + 0.12, hy: 0.05, hz: rm.side / 2 + 0.12 }, [0.8, 0.8, 0.78]); }
  if (backdropOn()) glBackdrop(g);
  setBoxes().forEach(b => {
    if (b.kind === 'wall') { const mesh = box(b, b.rgb); gl.walls.push({ mesh, b }); (() => { // skirting board along the inside face
      if (b.cy - b.hy > 0.01) return; const i = b.wi, inward = [[0, -1], [0, 1], [-1, 0], [1, 0]][i], sk = { ...b, cy: 0.05, hy: 0.05, cx: b.cx + inward[0] * (b.hx + 0.008), cz: b.cz + inward[1] * (b.hz + 0.008), hx: inward[0] ? 0.008 : b.hx, hz: inward[1] ? 0.008 : b.hz };
      box(sk, [0.6, 0.58, 0.55]); })(); }
    else if (!b.part && !(typeof propGL === 'function' && propGL(b.obj, g))) glMeshes(propFaces(b.obj), true).forEach(m => g.add(m));
  });
}
// gobo slides drawn once each: white passes light, black blocks it; the round gate edge comes from the spot's cone
function goboTex(id) {
  gl.gobos = gl.gobos || {}; if (gl.gobos[id]) return gl.gobos[id];
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), r = hashRnd('gobo' + id);
  x.fillStyle = id === 'none' ? '#fff' : '#000'; x.fillRect(0, 0, n, n); x.fillStyle = '#fff';
  if (id === 'win') { const m = 22, w = (n - 3 * m) / 2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(m + i * (w + m), m + j * (w + m), w, w); }
  if (id === 'blind') for (let y = 8; y < n; y += 24) x.fillRect(0, y, n, 13);
  if (id === 'leaf') { x.fillRect(0, 0, n, n); x.fillStyle = '#000';
    for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse(r() * n, r() * n, 8 + r() * 22, 4 + r() * 9, r() * Math.PI, 0, Math.PI * 2); x.fill(); } }
  if (id === 'break') { x.fillRect(0, 0, n, n); x.fillStyle = '#000';
    for (let i = 0; i < 26; i++) { x.beginPath(); const cx = r() * n, cy = r() * n, k = 5 + Math.floor(r() * 4); for (let j = 0; j < k; j++) { const a = j / k * Math.PI * 2, rr = 12 + r() * 26; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.fill(); } }
  const t = new THREE.CanvasTexture(c); if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace; t._keep = true; return gl.gobos[id] = t;
}
// street backdrop: facades tiled 3 m per window bay, low-poly trees; they take light and shadow but cast none into the set
function glBackdrop(g) {
  if (!gl.facade) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    x.fillStyle = '#d8d4cc'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#5d6670'; x.fillRect(14, 14, 36, 30); x.fillStyle = '#b9b4ab'; x.fillRect(12, 44, 40, 3);
    gl.facade = new THREE.CanvasTexture(c); gl.facade.wrapS = gl.facade.wrapT = THREE.RepeatWrapping; gl.facade._keep = true; if ('colorSpace' in gl.facade) gl.facade.colorSpace = THREE.SRGBColorSpace; else gl.facade.encoding = THREE.sRGBEncoding; }
  const tints = [[1, 0.97, 0.92], [0.78, 0.74, 0.7], [0.93, 0.86, 0.78], [0.62, 0.64, 0.66]].map(t => { const m = new THREE.MeshStandardMaterial({ map: gl.facade, roughness: 0.9 }); m.color.setRGB(...t); return m; });
  const leaf = [[0.1, 0.2, 0.07], [0.14, 0.24, 0.08], [0.09, 0.17, 0.08]].map(t => { const m = new THREE.MeshStandardMaterial({ roughness: 0.95, flatShading: true }); m.color.setRGB(...t); return m; });
  const bark = new THREE.MeshStandardMaterial({ roughness: 1 }); bark.color.setRGB(0.12, 0.09, 0.07);
  const std = (rgb, o = {}) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.95, ...o }); m.color.setRGB(...rgb); return m; };
  const pineM = [[0.07, 0.15, 0.08], [0.09, 0.18, 0.09], [0.06, 0.13, 0.09]].map(t => std(t, { flatShading: true })), hillM = [[0.2, 0.29, 0.13], [0.17, 0.25, 0.12], [0.24, 0.31, 0.15]].map(t => std(t));
  const rockM = [[0.3, 0.33, 0.36], [0.26, 0.3, 0.3], [0.34, 0.35, 0.37]].map(t => std(t, { flatShading: true })), snowM = std([0.9, 0.92, 0.95], { flatShading: true });
  for (const it of backdropItems(bgOf())) {
    if (it.k === 'pine') { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, it.h * 0.3, 6), bark); tr.position.set(it.x, it.h * 0.15, it.z); g.add(tr);
      for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(it.h * (0.2 - i * 0.045), it.h * 0.4, 7), pineM[it.tint]); c.position.set(it.x, it.h * (0.4 + i * 0.2), it.z); c.receiveShadow = true; g.add(c); } continue; }
    if (it.k === 'peak') { const c = new THREE.Mesh(new THREE.ConeGeometry(it.rad, it.h, 7, 1), rockM[it.tint]); c.position.set(it.x, it.h / 2 - 0.5, it.z); c.rotation.y = it.x; g.add(c);
      if (it.snow) { const s = new THREE.Mesh(new THREE.ConeGeometry(it.rad * 0.34, it.h * 0.34, 7, 1), snowM); s.position.set(it.x, it.h * 0.83 - 0.3, it.z); s.rotation.y = it.x; s.scale.set(1.04, 1, 1.04); g.add(s); } continue; }
    if (it.k === 'hill') { const h = new THREE.Mesh(gl.geo.sph, hillM[it.tint]); h.scale.set(it.rad, it.h, it.rad); h.position.set(it.x, -0.3, it.z); g.add(h); continue; }
    if (it.k === 'land') { const d = new THREE.Mesh(new THREE.CircleGeometry(it.rad || 290, 48), std(it.rgb)); d.rotation.x = -Math.PI / 2; d.position.y = -0.002; d.receiveShadow = true; g.add(d); if (gl.gp) gl.gp.visible = false; continue; }
    if (it.k === 'sea') { const d = new THREE.Mesh(new THREE.RingGeometry(it.r0, 290, 64), std([0.1, 0.3, 0.42], { roughness: 0.25, metalness: 0.1 })); d.rotation.x = -Math.PI / 2; d.position.y = 0.02; g.add(d); continue; }
    if (it.k === 'bldg') { const geo = new THREE.BoxGeometry(it.w, it.h, it.d), uv = geo.attributes.uv;
      // faces: ±x (depth wide), ±y (roof: one flat colour), ±z (width wide); 4 vertices each
      for (let f = 0; f < 6; f++) { const wide = f < 2 ? it.d : it.w; for (let v = 0; v < 4; v++) { const i = f * 4 + v;
        if (f === 2 || f === 3) uv.setXY(i, 0.05, 0.05); else uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(wide / 3)), uv.getY(i) * Math.max(1, Math.round(it.h / 3))); } }
      const m = new THREE.Mesh(geo, tints[it.tint]); m.position.set(it.x, it.h / 2, it.z); m.rotation.y = it.yaw; m.receiveShadow = true; g.add(m); }
    else { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, it.h * 0.5, 7), bark); tr.position.set(it.x, it.h * 0.25, it.z); g.add(tr);
      const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(it.cr, 1), leaf[it.tint]); cr.scale.y = 1.25; cr.position.set(it.x, it.h * 0.5 + it.cr * 0.9, it.z); cr.receiveShadow = true; g.add(cr); }
  }
}
// fixtures with their real light: SpotLight / PointLight in candela, soft shadow radius from the source size
function glBuildFixtures(L) {
  const g = gl.parts.fix; clearGroup(g); gl.lights = []; gl.glows = [];
  // a gobo needs the light's shadow map to project through, so gobo spots always cast
  const goboOn = li => FIX(li.l.fx).gobo && (li.l.gobo || 'win') !== 'none';
  const casters = new Set(L.lights.filter(li => !li.omni).sort((a, b) => goboOn(b) - goboOn(a) || b.I0 - a.I0).slice(0, small() ? 3 : 4).map(li => li.l.id));
  L.lights.forEach(li => {
    if (typeof gearWith === 'function') gearWith(() => fixtureFaces(li), g, false); else glMeshes(fixtureFaces(li), false).forEach(m => g.add(m));
    const P = li.P, size = li.size; let lt;
    if (li.omni) lt = new THREE.PointLight(0xffffff, li.I0, 0, 2);
    else { lt = new THREE.SpotLight(0xffffff, li.I0, 0, Math.min(li.fld, 1.55), clamp(1 - li.a / li.fld, 0, 1), 2); lt.target.position.set(P.x + li.D.x, P.y + li.D.y, P.z + li.D.z); g.add(lt.target);
      if (casters.has(li.l.id)) { lt.castShadow = true; const ms = small() ? 512 : 1024; lt.shadow.mapSize.set(ms, ms); lt.shadow.bias = -0.0004; lt.shadow.normalBias = 0.02; lt.shadow.radius = 1 + size * 7; lt.shadow.camera.near = 0.15; lt.shadow.camera.far = 45;
        if (goboOn(li)) { lt.map = goboTex(li.l.gobo || 'win'); lt.shadow.radius = 1.5; } } }
    lt.position.set(P.x, P.y, P.z); g.add(lt); gl.lights.push(lt);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gl.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    const off = li.omni ? 0 : 0.14, sz = clamp(size * 1.6, 0.3, 1.6); sp.position.set(P.x + li.D.x * off, P.y + li.D.y * off, P.z + li.D.z * off); sp.scale.set(sz, sz, 1);
    sp.userData.k = 0.25 + 0.75 * (li.l.dim ?? 1); g.add(sp); gl.glows.push(sp);
  });
  // grip frames: a flag is solid and casts a shadow; silks and nets are see-through cloth that act on the light instead
  L.grips.forEach(gp => typeof gearWith === 'function' ? gearWith(() => gripFaces(gp), g, GRIPS[gp.fx].kind === 'flag') : glMeshes(gripFaces(gp), GRIPS[gp.fx].kind === 'flag').forEach(m => g.add(m)));
}
// keep the scene in step with the shot; parts rebuild only when what they depend on changes
function glSync(s, world) {
  const L = lightCtx(s), set = state.set;
  const k1 = JSON.stringify([set.room, set.props, placing && placing.src, set.bg]); if (gl.keys.stat !== k1) { gl.keys.stat = k1; glBuildStatic(); }
  const k2 = JSON.stringify([shotLights(s), set.room, set.props.map(p => [p.x, p.z]), L.lights.map(li => [li.D.x.toFixed(3), li.D.y.toFixed(3), li.D.z.toFixed(3)]), phone.matches]);
  if (gl.keys.fix !== k2) { gl.keys.fix = k2; glBuildFixtures(L); }
  // figures are rebuilt only when who they are or how they stand changes; where they stand and face is set on the group each time
  const k3 = JSON.stringify([castKeys().map(k => { const v = s[k]; if (!v) return null; const { x, z, face, ...rest } = v; return rest; }), state.cast]);
  if (gl.keys.figs !== k3) { gl.keys.figs = k3; clearGroup(gl.parts.figs); subjKeys(s).forEach(k => { const g = glCharacter(s, k); g.userData.k = k; gl.parts.figs.add(g); }); }
  gl.parts.figs.children.forEach(g => { const sb = s[g.userData.k]; if (sb) { g.position.set(sb.x, 0, sb.z); g.rotation.y = sb.face * DEG; } });
  if (world) { const ev = shotRig(s), k4 = JSON.stringify([s.cam, s.f, state.kit, s.rig, s.move, ev.r.id, ev.ok, ev.geo, C.accent]);
    if (gl.keys.cam !== k4) { gl.keys.cam = k4; clearGroup(gl.parts.cam); if (typeof gearBuild === 'function') gearBuild(s, gl.parts.cam); else glMeshes(rigFaces(s).concat(camFaces(s)), true).forEach(m => gl.parts.cam.add(m)); } }
  gl.parts.cam.visible = world;
  // white balance of this shot on every source
  L.lights.forEach((li, i) => { if (gl.lights[i]) gl.lights[i].color.setRGB(...li.col); if (gl.glows[i]) gl.glows[i].material.color.setRGB(...li.col.map(c => c * gl.glows[i].userData.k)); });
  const ev = L.env, sk = L.rm ? 0 : ev.sky; gl.hemi.color.setRGB(...L.envCol.map(c => c * sk)); gl.hemi.groundColor.setRGB(...L.envCol.map(c => c * sk * 0.2));
  gl.amb.color.setRGB(...L.indCol.map(c => c * L.Eind));
  if (L.sunDir) { const t = v3(s.A.x, 0, s.A.z); gl.sun.target.position.copy(t); gl.sun.position.set(t.x + L.sunDir.x * 40, L.sunDir.y * 40, t.z + L.sunDir.z * 40); gl.sun.color.setRGB(...L.sunCol); gl.sun.intensity = ev.sun; }
  else gl.sun.intensity = 0;
  return L;
}
function ceilingShown(on) { if (!gl.ceiling) return; const m = gl.ceiling.material; m.colorWrite = on; m.depthWrite = on; }
function glCamera(B, tx, ty, near, far) {
  const m = gl.cam.matrix; m.makeBasis(v3(-B.r.x, B.r.y, B.r.z), v3(-B.u.x, B.u.y, B.u.z), v3(B.f.x, -B.f.y, -B.f.z)).setPosition(-B.P.x, B.P.y, B.P.z);
  gl.cam.updateMatrixWorld(true);
  gl.cam.projectionMatrix.makePerspective(-tx * near, tx * near, ty * near, -ty * near, near, far); gl.cam.projectionMatrixInverse.copy(gl.cam.projectionMatrix).invert();
}
let rtType = 0;
function glRT(kind, w, h) { let rt = gl.rts[kind];
  if (!rt || rt.width !== w || rt.height !== h) { if (rt) { if (rt.depthTexture) rt.depthTexture.dispose(); rt.dispose(); }
    rt = gl.rts[kind] = new THREE.WebGLRenderTarget(w, h, { type: rtType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthTexture: new THREE.DepthTexture(w, h) }); }
  return rt; }
// render into an HDR target, then expose / tone / distort into the shared canvas; the caller copies the bottom-left ow×oh region
function glDraw(kind, rw, rh, ow, oh, u) {
  const R = gl.R, rt = glRT(kind, rw, rh);
  R.setRenderTarget(rt); R.render(gl.scene, gl.cam);
  if (gl.cw < ow || gl.ch < oh) { gl.cw = Math.max(gl.cw, ow); gl.ch = Math.max(gl.ch, oh); R.setSize(gl.cw, gl.ch, false); }
  R.setRenderTarget(null); R.setViewport(0, 0, ow, oh);
  const U = gl.post.uniforms; U.tCol.value = rt.texture; U.tDep.value = rt.depthTexture; for (const k in u) { if (U[k].value && U[k].value.set) U[k].value.set(...u[k]); else U[k].value = u[k]; }
  R.render(gl.postScene, gl.postCam);
}
function sunDisc(L, P, ex) { const on = !!(L.sunDir && L.env.sun > 0); gl.sunSpr.visible = on; if (!on) return;
  gl.sunSpr.position.set(P.x + L.sunDir.x * 230, P.y + L.sunDir.y * 230, P.z + L.sunDir.z * 230); gl.sunSpr.scale.set(26, 26, 1);
  gl.sunSpr.material.color.setRGB(...L.sunCol.map(c => c * 6 / ex)); }
// a shot through the lens (monitor, corner monitor, cards, board)
function glShot(ctx, W, H, s, opt) {
  const o = optics(s), V = monitorView(s, W, H), L = glSync(s, false), X = L.X, ex = 0.18 * X.nd / X.Lmg, dpr = ctx.getTransform().a || 1;
  const ow = Math.round(W * dpr), oh = Math.round(H * dpr), hw = o.iw / 2, hh = o.ih / 2;
  let tx = o.tanH, ty = o.tanV;
  if (Math.abs(o.k) > 1e-4) { const cov = (x, y) => { const r = Math.hypot(x, y), t = Math.tan(o.inv(r)); return [x / r * t, y / r * t]; }, c1 = cov(hw, hh); tx = Math.max(c1[0], cov(hw, 1e-6)[0]) * 1.01; ty = Math.max(c1[1], cov(1e-6, hh)[1]) * 1.01; }
  const rm = roomInfo(), inside = rm && inRoom(s.cam, rm);
  gl.walls.forEach(w => { w.mesh.scale.y = w.b.hy * 2; w.mesh.position.y = w.b.cy; }); ceilingShown(!!inside); freeCut(null);
  gl.parts.heat.visible = false; gl.parts.ghost.visible = false; gl.parts.grid.visible = false; gl.work.intensity = 0; emitScale(8, ex);
  sunDisc(L, s.cam, ex); gl.sky.position.set(s.cam.x, 0, s.cam.z); gl.sky.material.color.setRGB(...L.envCol.map(c => c * L.env.sky / Math.PI));
  const sc = Math.min(1.6, Math.max(1, 1.5 / dpr)), near = 0.05, far = 300;
  glCamera(V, tx, ty, near, far);
  const kt = KIT(), sq = state.squeeze || 1, rc = o.k < 0 ? Math.min(3, Math.sqrt(-1 / (3 * o.k)) * 0.97) : 3;
  glDraw('shot' + (opt.slot || ''), Math.round(ow * sc * tx / o.tanH), Math.round(oh * sc * ty / o.tanV), ow, oh, {
    renTan: [tx, ty], area: [o.iw, o.ih], v: o.v, tD: Math.hypot(o.iw, o.ih) / 2 / o.v, k: o.k, rc, distort: Math.abs(o.k) > 1e-4 ? 1 : 0, expo: ex, fc: opt.fc ? 1 : 0,
    nearZ: near, farZ: far, blur: opt.blur ? 1 : 0, fmm: o.f, Nst: o.N, smm: o.smm, pxmm: oh / o.ih, maxR: oh / 22, vig: 0, circR: (kt.circle || 1e4) / 2, sq,
    circOn: kt.circle && Math.hypot(o.iw / sq, o.ih) > kt.circle ? 1 : 0 });
  ctx.drawImage(gl.canvas, 0, gl.ch - oh, ow, oh, 0, 0, W, H);
  return V;
}
// the 3D set view: same lights and exposure as the shot, plus a dim work light so unlit corners stay readable
function glWorld(ctx, W, H, s, V) {
  const L = glSync(s, true), X = L.X, ex = 0.18 * X.nd / X.Lmg, dpr = ctx.getTransform().a || 1, ow = Math.round(W * dpr), oh = Math.round(H * dpr), rm = roomInfo();
  gl.walls.forEach(w => { const cut = rm && [V.P.z > rm.z1, V.P.z < rm.z0, V.P.x > rm.x1, V.P.x < rm.x0][w.b.wi]; w.mesh.scale.y = cut ? 0.12 : w.b.hy * 2; w.mesh.position.y = cut ? 0.06 : w.b.cy; });
  ceilingShown(false); freeCut(V);
  gl.work.intensity = 0.05 * Math.PI / (0.4 * ex); emitScale(8, ex);
  const skyL = Math.max(L.env.sky / Math.PI, 0.03 / ex); sunDisc(L, V.P, ex); gl.sky.position.set(V.P.x, 0, V.P.z); gl.sky.material.color.setRGB(...(L.env.sky ? L.envCol : [0.5, 0.6, 0.8]).map(c => c * skyL));
  // floor illuminance heat map
  if (showHeat) { const cells = floorCells(L, s), key = cellCache.key;
    if (gl.keys.heat !== key) { gl.keys.heat = key; clearGroup(gl.parts.heat); const p = [], c = [], col = new THREE.Color();
      cells.forEach(q => { col.setStyle(heatCol(lux(q.E))).convertSRGBToLinear(); const y = 0.012, pts = [[q.a, q.c], [q.b, q.c], [q.b, q.d], [q.a, q.c], [q.b, q.d], [q.a, q.d]];
        pts.forEach(([x, z]) => { p.push(x, y, z); c.push(col.r, col.g, col.b); }); });
      const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); gg.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      const mesh = new THREE.Mesh(gg, gl.mats.heat); mesh.material.side = THREE.DoubleSide; gl.parts.heat.add(mesh); }
    gl.mats.heat.color.setScalar(1.3 / ex); }
  gl.parts.heat.visible = showHeat;
  const gk = placing ? JSON.stringify([placing.o, !!placing.why]) : '';
  if (gl.keys.ghost !== gk) { gl.keys.ghost = gk; clearGroup(gl.parts.ghost); if (placing) glMeshes(propFaces(placing.o), false).forEach(m => { m.material = placing.why ? gl.mats.ghostBad : gl.mats.ghostOk; m.castShadow = m.receiveShadow = false; gl.parts.ghost.add(m); }); }
  gridInfo = glGrid(V, ex);
  gl.parts.ghost.visible = !!placing; gl.mats.ghostOk.color.setRGB(0.15 / ex, 0.75 / ex, 0.45 / ex); gl.mats.ghostBad.color.setRGB(0.9 / ex, 0.2 / ex, 0.15 / ex);
  const near = 0.05, far = 400, tx = W / 2 / V.fp, ty = H / 2 / V.fp, sc = Math.min(1.5, Math.max(1, 1.5 / dpr));
  glCamera(V, tx, ty, near, far);
  glDraw('world', Math.round(ow * sc), Math.round(oh * sc), ow, oh, { renTan: [tx, ty], area: [2 * tx, 2 * ty], v: 1, tD: 1, k: 0, rc: 3, distort: 0, expo: ex, fc: 0, nearZ: near, farZ: far, blur: 0, fmm: 50, Nst: 2, smm: 1000, pxmm: 1, maxR: 0, vig: 0.28, circR: 1e4, sq: 1, circOn: 0 });
  ctx.drawImage(gl.canvas, 0, gl.ch - oh, ow, oh, 0, 0, W, H);
}
// guides drawn over a GL shot: subject tags, lens chart, thirds, camera move
function shotOverlay(ctx, W, H, s, V, opt) {
  const o = V.o, toC = p => { const d = sub3(p, V.P); return { x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) }; }, scr = V.proj || (q => ({ x: W / 2 + q.x / q.z * V.fp, y: H / 2 - q.y / q.z * V.fp }));
  if (opt.labels !== false) { const fs = Math.max(9, Math.min(13, W / 48)); ctx.font = `600 ${fs}px "Pretendard Variable", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    subjKeys(s).forEach(k => { const sb = s[k]; const q = toC({ x: sb.x, y: skeleton(k, sb).top + 0.2, z: sb.z }); if (q.z < 0.2) return; const p = scr(q); if (p.y < fs || p.y > H || p.x < 0 || p.x > W) return;
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(p.x - fs * .6, p.y - fs * 1.15, fs * 1.2, fs * 1.15); ctx.fillStyle = '#16202B'; ctx.fillText(k, p.x, p.y - 1); }); }
  // AF frame: corner brackets around the target's face (red when the lens can't focus that close)
  if (opt.af && s.focus !== 'M') { const k = afKey(s), sb = s[k], sk = skeleton(k, sb), q = toC({ x: sb.x, y: sk.eye, z: sb.z });
    if (q.z > 0.15) { const c = scr(q), r = clamp(sk.headR * 1.6 * V.fp / q.z, 10, H * 0.35), L = r * 0.45;
      ctx.save(); ctx.strokeStyle = o.tooClose ? '#F05A4A' : '#4BE08A'; ctx.lineWidth = 2; ctx.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = c.x + sx * r, y = c.y + sy * r; ctx.moveTo(x, y - sy * L); ctx.lineTo(x, y); ctx.lineTo(x - sx * L, y); }
      ctx.stroke(); ctx.font = '600 10px "Pretendard Variable", sans-serif'; ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = 'left'; const below = c.y + r + 16 < H - 26; ctx.textBaseline = below ? 'top' : 'bottom'; ctx.fillText(`AF ${k}`, c.x - r, below ? c.y + r + 3 : Math.max(28, c.y - r - 3)); ctx.restore(); } } // under the box, clear of the top readout; above it only near the bottom
  if (opt.lensGrid) { const tH = o.tanH * 1.1, tV = o.tanV * 1.1, pr = q => V.proj ? V.proj(q) : { x: W / 2 + q.x * V.fp, y: H / 2 - q.y * V.fp };
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath();
    const line = fn => { for (let i = 0; i <= 32; i++) { const [a, b] = fn(i / 16 - 1), p = pr({ x: a, y: b, z: 1 }); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } };
    for (let i = -6; i <= 6; i++) { line(t => [i / 6 * tH, t * tV]); line(t => [t * tH, i / 6 * tV]); } ctx.stroke(); }
  if (opt.thirds) drawGuide(ctx, W, H, opt.thirds, opt.guideFlip);
  if (opt.move !== false) drawMove(ctx, W, H, s.move, s);
}
// one entry point for every view through the lens: WebGL when it can, the canvas renderer for the sketch mode, fisheye lenses and old devices
function renderShot(ctx, W, H, s, opt = {}) {
  if (!gl || opt.lit === false || optics(s).fish) return renderMonitor(ctx, W, H, s, opt);
  const V = glShot(ctx, W, H, s, opt); shotOverlay(ctx, W, H, s, V, opt); return V;
}

// glTF loading for the scenery and the furniture (fetched the first time it is needed)
let gltfLib = null;
/* ---------- scenery made in Blender (assets/blender/build_sky.py, build_ground.py, build_scenery.py, build_facade.py): sky domes,
   ground and floor textures, trees / pines / peaks / hills, building facades. Loaded once, after the app is up; until they arrive —
   or if they cannot load, or with ?env=0 — the original procedural set is drawn exactly as before. ---------- */
const ENV_ON = !/[?&]env=0\b/.test(location.search), ENV_V = '?v=3';
let envA = null; // { sky: {name: {tex, scale, sunU}}, ground: {name: {map, nrm, m}}, scen: {name: [{geo, mat}]}, facade: [{map, rm}] }
function envLoad() {
  if (!ENV_ON || envA || envLoad.busy || !gl) return; envLoad.busy = true;
  const TL = new THREE.TextureLoader(), tex = (f, srgb, rep = true) => new Promise((res, rej) => TL.load('env/' + f + ENV_V, t => {
    if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; if ('colorSpace' in t) t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; else t.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
    t.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy()); t._keep = true; res(t); }, undefined, rej));
  const J = f => fetch('env/' + f + ENV_V).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  Promise.all([J('sky.json'), J('ground.json'), gltfLoadLib()]).then(async ([skyM, gM, L]) => {
    const sky = {}; await Promise.all(Object.entries(skyM).map(async ([k, v]) => { const t = await tex(`sky_${k}.jpg`, true); t.wrapT = THREE.ClampToEdgeWrapping; sky[k] = { tex: t, scale: v.scale, sunU: v.sunU }; }));
    const ground = {}; await Promise.all(Object.entries(gM).map(async ([k, v]) => { ground[k] = { map: await tex(k + '.jpg', true), nrm: await tex(k + '_n.jpg', false), m: v.metres }; }));
    const facade = await Promise.all(['brick', 'plaster', 'office', 'glass'].map(async k => ({ map: await tex(`facade_${k}.jpg`, true), rm: await tex(`facade_${k}_r.jpg`, false) })));
    const glb = await new L.GLTFLoader().loadAsync('env/scenery.glb' + ENV_V), scen = {};
    glb.scene.traverse(o => { if (!o.isMesh) return; let top = o; while (top.parent && top.parent !== glb.scene) top = top.parent;
      const key = (top.name.match(/^(tree|pine|peak|hill)_\d/) || [])[0]; if (!key) return; o.updateWorldMatrix(true, false);
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); g.userData.shared = true; const m = o.material; m.userData.shared = true;
      if (m.map) { m.alphaTest = 0.28; m.transparent = false; m.side = THREE.DoubleSide; m.map._keep = true; } // low cut-off: far trees keep their leaves as the mipmaps thin the alpha
      // scenery right in front of a viewpoint (the 3-D view orbiting through a tree line) is skipped instead of filling the screen
      m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'void main() {\n  if (length(vViewPosition) < 2.5) discard;'); };
      if (g.attributes.color) m.vertexColors = true; m.roughness = 0.9; m.metalness = 0;
      (scen[key] = scen[key] || []).push({ geo: g, mat: m }); });
    envA = { sky, ground, facade, scen }; gl.keys.stat = null; renderAll();
  }).catch(e => { console.warn('scenery assets', e); envA = null; }).finally(() => { envLoad.busy = false; });
}
// sky: the picture for this sun height (or the overcast / twilight / night one), turned so its sun sits where the app's sun is
function envSky(L) {
  if (!envA || !gl.sky) return; let k;
  if (L.sunDir && L.env.sun > 0) { const el = Math.asin(clamp(L.sunDir.y, -1, 1)) / DEG; k = Object.keys(ENV_SKY).reduce((a, b) => Math.abs(ENV_SKY[b] - el) < Math.abs(ENV_SKY[a] - el) ? b : a); }
  else k = L.env.sky >= 1000 ? 'overcast' : L.env.sky > 20 ? 'e-4' : 'night';
  const S = envA.sky[k]; if (!S) return; const m = gl.sky.material;
  if (m.map !== S.tex) { m.map = S.tex; m.vertexColors = false; m.needsUpdate = true; }
  const d = L.sunDir || { x: 0, z: 1 }, phi = Math.atan2(d.z, -d.x); S.tex.offset.x = S.sunU - phi / (2 * Math.PI);
  m.userData.k = S.scale; }
// the dome's colour is set by the renderer each frame from the sky luminance; the picture's own scale rides along
function envSkyHook() { const m = gl.sky.material, c = m.color; if (c._envHook) return; c._envHook = true;
  c.setRGB = function (r, g, b) { const k = (envA && m.map && m.userData.k) || 1; return THREE.Color.prototype.setRGB.call(this, r * k, g * k, b * k); }; }
{ const sd0 = sunDisc; sunDisc = function (L, P, ex) { if (gl && envA) { envSkyHook(); envSky(L); } return sd0.apply(this, arguments); }; }
// ground and floor: Blender-baked textures; the ground picks its surface from the backdrop
{ const bs0 = glBuildStatic; glBuildStatic = function () { const r = bs0.apply(this, arguments); if (!envA) { envLoad(); return r; }
    const G = envA.ground[ENV_GROUND[bgOf()] || 'ground_paving'];
    if (gl.gp && G) { const m = gl.gp.material; m.map = G.map; m.normalMap = G.nrm; m.normalScale = new THREE.Vector2(0.6, 0.6); const n = 160 / G.m; G.map.repeat.set(n, n); G.nrm.repeat.set(n, n); m.roughness = bgOf() === 'city' ? 0.85 : 0.95; m.needsUpdate = true; }
    const F = envA.ground.floor_oak, rm = roomInfo();
    if (F && rm) gl.parts.stat.children.forEach(o => { if (o.material && o.material.map === gl.wood) { o.material.map = F.map; o.material.normalMap = F.nrm; o.material.normalScale = new THREE.Vector2(0.35, 0.35); const n = rm.side / F.m; F.map.repeat.set(n, n); F.nrm.repeat.set(n, n); o.material.needsUpdate = true; } });
    return r; }; }
// the backdrop itself: Blender trees, pines, peaks and hills (instanced, one draw per piece of each kind) and facade-textured buildings
{ const bd0 = glBackdrop; glBackdrop = function (g) { if (!envA) return bd0.apply(this, arguments);
    const items = backdropItems(bgOf()), byKind = {}, rnd = hashRnd('env-' + bgOf());
    const roofM = new THREE.MeshStandardMaterial({ roughness: 0.9 }); roofM.color.setRGB(0.18, 0.18, 0.19);
    const facM = envA.facade.map(F => new THREE.MeshStandardMaterial({ map: F.map, roughnessMap: F.rm, metalnessMap: F.rm, roughness: 1, metalness: 1 }));
    const tintK = [[1, 1, 1], [1, 0.96, 0.9], [1, 1, 1], [0.95, 0.98, 1]];
    for (const it of items) {
      if (it.k === 'bldg') { const geo = new THREE.BoxGeometry(it.w, it.h, it.d), uv = geo.attributes.uv;
        for (let f = 0; f < 6; f++) { const wide = f < 2 ? it.d : it.w; for (let v = 0; v < 4; v++) { const i = f * 4 + v;
          if (f === 2 || f === 3) uv.setXY(i, 0.5, 0.5); else uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(wide / 3)), uv.getY(i) * Math.max(1, Math.round(it.h / 3))); } }
        geo.clearGroups(); [0, 1, 2, 3, 4, 5].forEach(f => geo.addGroup(f * 6, 6, f === 2 || f === 3 ? 1 : 0));
        const fm = facM[it.tint % facM.length]; const m = new THREE.Mesh(geo, [fm, roofM]); m.position.set(it.x, it.h / 2, it.z); m.rotation.y = it.yaw; m.receiveShadow = true; g.add(m); continue; }
      if (it.k === 'land') { const G = envA.ground[bgOf() === 'sea' ? 'ground_sand' : 'ground_grass'], mat = new THREE.MeshStandardMaterial({ map: G.map, normalMap: G.nrm, roughness: 0.95 });
        const d = new THREE.Mesh(new THREE.CircleGeometry(it.rad || 290, 64), mat); d.rotation.x = -Math.PI / 2; d.position.y = -0.002; d.receiveShadow = true; g.add(d); if (gl.gp) gl.gp.visible = false;
        // the disc's UVs span 0..1 over its whole width: repeat so one tile covers its own metres
        const n = 2 * (it.rad || 290) / G.m; G.map.repeat.set(n, n); G.nrm.repeat.set(n, n); continue; }
      if (it.k === 'sea') { const d = new THREE.Mesh(new THREE.RingGeometry(it.r0, 290, 96), new THREE.MeshStandardMaterial({ roughness: 0.12, metalness: 0.0, color: new THREE.Color(0.04, 0.16, 0.24) })); d.rotation.x = -Math.PI / 2; d.position.y = 0.02; g.add(d); continue; }
      const kind = it.k === 'tree' ? 'tree' : it.k === 'pine' ? 'pine' : it.k === 'peak' ? 'peak' : it.k === 'hill' ? 'hill' : null; if (!kind) continue;
      const key = `${kind}_${(it.tint ?? 0) % 3}`; if (!envA.scen[key]) continue;
      let sx, sy, y = 0;
      if (kind === 'tree') { sy = it.h * 0.5 + it.cr * 2.1; sx = Math.max(sy * 0.75, it.cr * 2.3); }
      else if (kind === 'pine') { sy = it.h * 1.05; sx = sy * 0.95; }
      else if (kind === 'peak') { sy = it.h; sx = it.rad; y = -0.5; }
      else { sy = it.h; sx = it.rad; y = -0.3; }
      const M = new THREE.Matrix4().compose(new THREE.Vector3(it.x, y, it.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2), new THREE.Vector3(sx, sy, sx));
      (byKind[key] = byKind[key] || []).push(M); }
    for (const [key, Ms] of Object.entries(byKind)) for (const part of envA.scen[key]) {
      const im = new THREE.InstancedMesh(part.geo, part.mat, Ms.length); Ms.forEach((M, i) => im.setMatrixAt(i, M)); im.instanceMatrix.needsUpdate = true;
      const near = key.startsWith('tree') && Ms.length <= 24; im.castShadow = near; /* street trees throw shadows; whole forests would double the work, so they don't */ im.receiveShadow = true; im.frustumCulled = false; g.add(im); }
  }; }
/* ---------- set pieces modelled in Blender (assets/blender/build_props.py): the everyday furniture, street furniture and the car,
   with bevelled edges, stuffed cushions and contact shading baked into the vertex colours. Each piece's file is fetched the first time a
   scene uses it; until it arrives — or if it cannot load, or with ?props=0 — the piece is drawn from its face list exactly as before.
   The catalogue thumbnails, the 2-D views and the lighting maths keep using the face lists and bounding boxes. ---------- */
const PROPS_ON = !/[?&]props=0\b/.test(location.search), PROP_V = '?v=3';
 let propTexP = null, propDirtyRaf = 0; // shared detail textures; the models' UVs are in metres, so each texture repeats once per its own tile size
function propTexLoad() {
  if (propTexP) return propTexP; const TL = new THREE.TextureLoader();
  const t = (f, srgb, tile) => new Promise((res, rej) => TL.load('props/' + f + '.jpg' + PROP_V, x => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(1 / tile, 1 / tile);
    if ('colorSpace' in x) x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; else x.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
    x.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy()); x._keep = true; res(x); }, undefined, rej));
  return propTexP = Promise.all([t('tex_wood', true, 0.5), t('tex_wood_n', false, 0.5), t('tex_fabric', true, 0.1), t('tex_fabric_n', false, 0.1), t('tex_brush_n', false, 0.5)])
    .then(([w, wn, f, fn, bn]) => ({ w, wn, f, fn, bn })); }
// materials by role (the Blender material name's prefix): wood and fabric get their grain / weave, metals a brushed finish and the sky's reflection
function propMat(m, T) {
  if (m.userData.prop) return m; m.userData.prop = m.userData.shared = true; const role = m.map ? '' : (m.name || '').split('_')[0];
  if (role === 'wood') { m.map = T.w; m.normalMap = T.wn; m.normalScale = new THREE.Vector2(0.5, 0.5); m.color.multiplyScalar(1.22); }
  else if (role === 'fab') { m.map = T.f; m.normalMap = T.fn; m.normalScale = new THREE.Vector2(0.9, 0.9); m.color.multiplyScalar(1.12); }
  else if (role === 'metal') { m.normalMap = T.bn; m.normalScale = new THREE.Vector2(0.25, 0.25); }
  if (m.metalness >= 0.6) propMetal.add(m);
  if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0) m.toneMapped = true;
  m.needsUpdate = true; return m; }
function propDirty() { if (propDirtyRaf) return; propDirtyRaf = requestAnimationFrame(() => { propDirtyRaf = 0; if (gl) gl.keys.stat = null; renderAll(); }); }
function propLoad(type) {
  const S0 = propSrc[type]; if (S0 && !(S0.state === 'error' && S0.n < 3 && Date.now() - S0.t > 8000)) return; propSrc[type] = { state: 'loading', n: S0 ? S0.n : 0 };
  Promise.all([gltfLoadLib(), propTexLoad()]).then(async ([L, T]) => {
    const glb = await new L.GLTFLoader().loadAsync('props/' + type + '.glb' + PROP_V), parts = [];
    glb.scene.updateMatrixWorld(true);
    glb.scene.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); g.userData.shared = true;
      [].concat(o.material).forEach(m => propMat(m, T)); parts.push({ geo: g, mat: o.material, emit: /^emit|^glass_(head|lamp)/.test(o.material.name || '') }); });
    if (!parts.length) throw new Error('empty'); propSrc[type] = { state: 'ready', parts }; propDirty();
  }).catch(e => { console.warn('set piece', type, e); const n = (propSrc[type].n || 0) + 1; propSrc[type] = { state: 'error', n, t: Date.now() }; });
}
// a placed piece → the model at its spot, turn and size; false = not available (yet), draw the face list instead
function freeGL(o, g) {
  const d = PROPS[o.type], dm = propDims(o), F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0), bm = d.free && !d.wall && bmatOf(o), key = d.wall ? 'w_' + (o.fin || 'white') : 'm_' + (o.mat || '');
  gl.freeM = gl.freeM || {}; let mat = gl.freeM[key];
  if (!mat) { mat = new THREE.MeshStandardMaterial({ roughness: d.wall ? 0.92 : o.mat === 'tile' ? 0.35 : 0.85 }); mat.userData.shared = true;
    const T = bm && bm.tex && envA && envA.ground[bm.tex];
    if (T) { const cl = t => { const c = t.clone(); c.repeat.set(1, 1); c.needsUpdate = true; c._keep = true; return c; }; mat.map = cl(T.map); mat.normalMap = cl(T.nrm); mat.normalScale = new THREE.Vector2(0.5, 0.5); mat.userData.tile = T.m; mat.color.setRGB(1, 1, 1); }
    else mat.color.setRGB(...(d.wall ? (FINISH[o.fin] || FINISH.white).rgb : bm.rgb));
    if (!bm || !bm.tex || T) gl.freeM[key] = mat; } // without its texture yet, built fresh next time (envA may still be loading)
  const tile = mat.userData.tile || 1, pieces = o.type === 'wall' ? wallPieces(o) : [[-dm.w / 2, dm.w / 2, 0, dm.h]];
  for (const [x0, x1, y0, y1] of pieces) { const w = x1 - x0, h = y1 - y0, geo = new THREE.BoxGeometry(w, h, dm.d), uv = geo.attributes.uv;
    const sz = [[dm.d, h], [dm.d, h], [w, dm.d], [w, dm.d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * sz[f][0] / tile, uv.getY(i) * sz[f][1] / tile); }
    geo.translate(0, h / 2, 0); const m = new THREE.Mesh(geo, mat), c = fp3(F, (x0 + x1) / 2, y0, 0); m.position.set(c.x, c.y, c.z); m.rotation.y = (o.yaw || 0) * DEG; m.castShadow = o.type !== 'floor'; m.receiveShadow = true; g.add(m);
    if (o.type === 'wall') gl.freeWalls.push({ mesh: m, id: o.id, y0, h }); }
  return true; }
// a door or window set into a drawn wall is cut away with it
function freeFlatGL(o, g, w) { glMeshes(propFaces(o), true).forEach(m => { g.add(m); gl.freeWalls.push({ mesh: m, id: w.id, y0: 0, h: propDims(o).h }); }); return true; }
// 3D set view: a drawn wall standing between the eye and the point the view turns around drops to a skirting (like a building game's cutaway)
function freeCut(V) { if (!gl.freeWalls || !gl.freeWalls.length) return; const cut = {};
  if (V) { const E = V.P, T = { x: viewer.tx, z: viewer.tz }, ex = T.x - E.x, ez = T.z - E.z;
    if (Math.hypot(ex, ez) > 0.3) for (const w of state.set.props) { if (w.type !== 'wall') continue; const [a0, a1] = wallEnds(w), ax = wallAxis(w), k = 0.5;
      const p = { x: a0.x - ax.x * k, z: a0.z - ax.z * k }, q = { x: a1.x + ax.x * k, z: a1.z + ax.z * k }, dx = q.x - p.x, dz = q.z - p.z, den = ex * dz - ez * dx; if (Math.abs(den) < 1e-9) continue;
      const t = ((p.x - E.x) * dz - (p.z - E.z) * dx) / den, u = ((p.x - E.x) * ez - (p.z - E.z) * ex) / den; if (t > 0 && t < 1.05 && u >= 0 && u <= 1) cut[w.id] = 1; } }
  for (const f of gl.freeWalls) { const c = cut[f.id]; f.mesh.visible = !c || f.y0 < 0.01; f.mesh.scale.y = c ? Math.min(1, 0.12 / Math.max(0.01, f.h)) : 1; } }
function propGL(o, g) {
  if (gl && PROPS[o.type] && PROPS[o.type].free) return freeGL(o, g);
  if (gl && WALLED[o.type]) { const w = freeWallOf(o); if (w) return freeFlatGL(o, g, w); }
  if (!PROPS_ON || !gl || !PROP_GLB.has(o.type)) return false; const S = propSrc[o.type];
  if (!S || S.state === 'error') { propLoad(o.type); return false; } if (S.state !== 'ready') return false;
  const F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0), sx = o.sx ?? 1, sd = o.sd ?? 1, sh = o.sh ?? 1, M = new THREE.Matrix4();
  M.set(F.r.x * sx, F.u.x * sh, F.f.x * sd, F.P.x, F.r.y * sx, F.u.y * sh, F.f.y * sd, F.P.y, F.r.z * sx, F.u.z * sh, F.f.z * sd, F.P.z, 0, 0, 0, 1);
  S.parts.forEach(p => { const mesh = new THREE.Mesh(p.geo, p.mat); mesh.matrixAutoUpdate = false; mesh.matrix.copy(M); mesh.castShadow = !p.emit; mesh.receiveShadow = true; g.add(mesh); });
  return true; }
function propEnvSet(L) {
  if (!propMetal.size) return; const sk = envA && gl.sky && gl.sky.material.map;
  let pm = null; if (sk) { pm = propEnv[sk.uuid]; if (!pm) { try { const G = new THREE.PMREMGenerator(gl.R); pm = propEnv[sk.uuid] = G.fromEquirectangular(sk).texture; G.dispose(); } catch (e) { pm = null; } } }
  const avg = c => (c[0] + c[1] + c[2]) / 3, I = L.rm ? avg(L.indCol) * L.Eind / Math.PI : avg(L.envCol) * L.env.sky / Math.PI * ((gl.sky.material.userData.k) || 1);
  propMetal.forEach(m => { if (m.envMap !== pm) { m.envMap = pm; m.needsUpdate = true; } m.envMapIntensity = pm ? I : 0;
    if (m.userData.met0 === undefined) m.userData.met0 = m.metalness; m.metalness = pm ? m.userData.met0 : Math.min(0.5, m.userData.met0); }); }
{ const sd0 = sunDisc; sunDisc = function (L) { const r = sd0.apply(this, arguments); if (gl && PROPS_ON) try { propEnvSet(L); } catch (e) { } return r; }; }
/* ---------- camera gear and light housings / stands modelled in Blender (assets/blender/build_gear.py, build_fixtures.py): camera body, lens, matte box, rods, follow focus, fluid
   head, tripod spider and legs, dolly and its column, remote head, telescopic crane base, drone. The rigs change shape with every shot,
   so rigFaces / camFaces stay the authority on where each part goes: while the 3-D view builds the rig, they hand each part's frame to
   gearSink instead of drawing it, and the parts are placed (and stretched: legs, column, rods, lens) here. Until the file arrives, when a
   rig is flagged red as out of range, or with ?props=0, the face-list rig is drawn as before. ---------- */
var gearSink = null; // set only while the 3-D view builds the rig (see gearBuild); the 2-D views never see it
let gearA = null, gearBusy = false;
function gearLoad() {
  if (gearA || gearBusy || !gl || !PROPS_ON) return; gearBusy = true;
  Promise.all([gltfLoadLib(), propTexLoad()]).then(async ([L, T]) => {
    const parts = {};
    for (const f of ['gear', 'fixtures']) { const glb = await new L.GLTFLoader().loadAsync('props/' + f + '.glb' + PROP_V); glb.scene.updateMatrixWorld(true);
      glb.scene.traverse(o => { if (!o.isMesh) return; let top = o; while (top.parent && top.parent !== glb.scene) top = top.parent;
        const m = top.name.match(/^([gf])_(\w+)/); if (!m) return; const k = m[1] === 'g' ? m[2] : 'f_' + m[2]; const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); g.userData.shared = true;
        propMat(o.material, T); (parts[k] = parts[k] || []).push({ geo: g, mat: o.material, emit: /^emit|^glass_lens/.test(o.material.name || '') }); }); }
    gearA = parts; if (gl) { gl.keys.cam = null; gl.keys.fix = null; } renderAll();
  }).catch(e => console.warn('camera gear', e)).finally(() => { gearBusy = false; });
}
// a frame (P, r, u, f) with an offset in its own axes and a per-axis stretch → matrix
function gearM(F, t = [0, 0, 0], k = [1, 1, 1]) { const P = fp3(F, t[0], t[1], t[2]), M = new THREE.Matrix4();
  M.set(F.r.x * k[0], F.u.x * k[1], F.f.x * k[2], P.x, F.r.y * k[0], F.u.y * k[1], F.f.y * k[2], P.y, F.r.z * k[0], F.u.z * k[1], F.f.z * k[2], P.z, 0, 0, 0, 1); return M; }
// run a face builder with the sink open: parts it hands over are placed as models, the rest of its faces are drawn as before
function gearWith(fn, g, cast) {
  const put = []; gearLoad();
  const add = (k, M) => { if (!gearA || !gearA[k]) return false; put.push([gearA[k], M]); return true; };
  const prev = gearSink; gearSink = (k, F, o = {}) => {
    if (!gearA) return false;
    if (k === 'cam') return add('cam', gearM(F)) && add('lens', gearM(F, [0, 0, 0], [o.lr, o.lr, o.ll])) && add('matte', gearM(F, [0, 0, o.mz]))
      && add('rods', gearM(F, [0, 0, -0.22], [1, 1, 0.22 + o.mz])) && add('ff', gearM(F, [0, 0, o.ll * 0.32]));
    if (k === 'stand') { if (!gearA.f_sbase) return false; const at = y => yawFrame({ x: o.x, y, z: o.z }, 0);
      add('f_sbase', gearM(at(0), [0, 0, 0], [1, o.j / 0.5, 1])); add('f_slow', gearM(at(o.j - 0.06), [0, 0, 0], [1, Math.max(0.01, o.mid - o.j + 0.06), 1]));
      if (o.top - o.mid > 0.005) add('f_sup', gearM(at(o.mid), [0, 0, 0], [1, o.top - o.mid, 1])); return true; }
    if (k === 'car') { const S = propSrc.car; if (!S || S.state !== 'ready') { propLoad('car'); return false; } put.push([S.parts, gearM(F)]); return true; }
    return add(k, gearM(F, o.t || [0, 0, 0], o.s || [o.sx ?? 1, o.sy ?? 1, o.sz ?? 1]));
  };
  let faces; try { faces = fn(); } finally { gearSink = prev; }
  glMeshes(faces, cast).forEach(m => g.add(m));
  put.forEach(([parts, M]) => parts.forEach(p => { const m = new THREE.Mesh(p.geo, p.mat); m.matrixAutoUpdate = false; m.matrix.copy(M); m.castShadow = cast && !p.emit; m.receiveShadow = true; g.add(m); }));
}
function gearBuild(s, g) { gearWith(() => rigFaces(s).concat(camFaces(s)), g, true); }
let wsz = null, worldHandles = [], wDrag = null, worldV = null, view3d = null;
const ptrs = new Map(), coarse = matchMedia('(pointer: coarse)'), pad = () => coarse.matches ? 1.8 : 1;
// phone = the phone layout (phones are used upright only; held sideways, a wall asks to turn back); small = the same, for lighter rendering
const phone = matchMedia('(max-width: 719px) and (orientation: portrait), (max-width: 519px)');
/* viewport layouts, as in a 3D package (C4D): on a computer the stage shows one view ('1', the old stage with its 3D · 모니터 · 탑 switch)
   or three panes ('3'): 3D on the left (largest), top view upper right, camera lower right. Each pane picks its own view and keeps its own
   viewpoint; the active 3D/top pane owns the interactive canvas (#world) and the global viewer, the others are drawn from their own
   saved viewpoints a moment later (drawPassive). Phones always show one view. A stored '2' (two panes, retired) opens as three. */
let vpLay = (() => { try { const v = localStorage.getItem('previo.vp'); if (v === '3' || v === '1') return v; } catch (e) {} return innerWidth >= 1280 ? '3' : '1'; })(), worldCv = null, w2sz = null, w2T = 0;
const multi = () => vpLay === '3' && vpRoom(), vp3 = multi;
function vpLoad() { try { const o = JSON.parse(localStorage.getItem('previo.vpstate') || 'null'); if (!o) return;
    if (Array.isArray(o.panes) && o.panes.length === 3) o.panes.forEach((q, i) => { VP.panes[i].grid = q.grid !== false; }); // the views themselves are fixed: 3D, top, camera
    if (o.split) { VP.split.x = vpClamp(o.split.x, 0.3, 0.8, 0.45); VP.split.y = vpClamp(o.split.y, 0.2, 0.8, 0.5); } } catch (e) {}
  VP.act = VP.hot = Math.max(0, VP.panes.findIndex(q => q.view !== 'cam')); }
function vpSave() { try { localStorage.setItem('previo.vpstate', JSON.stringify({ panes: VP.panes.map(q => ({ view: q.view, grid: q.grid })), split: VP.split })); } catch (e) {} }
vpLoad();
// pane rectangles inside the stage, in px: left column full height, right column split top / bottom; a maximized pane takes it all
function vpRects() { const st = $('#stage'), W = st.clientWidth, H = st.clientHeight;
  if (VP.max !== null) return VP.panes.map((q, i) => i === VP.max ? { l: 0, t: 0, w: W, h: H } : null);
  const xw = Math.round((W - VP_GAP) * VP.split.x), rw = W - VP_GAP - xw, th = Math.round((H - VP_GAP) * VP.split.y);
  return [{ l: 0, t: 0, w: xw, h: H }, { l: xw + VP_GAP, t: 0, w: rw, h: th }, { l: xw + VP_GAP, t: th + VP_GAP, w: rw, h: H - VP_GAP - th }]; }
function vpPlace(el, r) { Object.assign(el.style, { left: r.l + 'px', top: r.t + 'px', width: r.w + 'px', height: r.h + 'px', right: 'auto', bottom: 'auto' }); }
function vpUnplace(el) { ['left', 'top', 'width', 'height', 'right', 'bottom'].forEach(k => el.style[k] = ''); }
// which element shows each pane: the camera pane the monitor, the active world pane the interactive canvas, others the passive canvases
function vpLayout() { const app = $('#app'), st = $('#stage'), fr = [...document.querySelectorAll('.vpframe')], ww = $('#worldwrap'), vf = $('#vf'), pw = [$('#world2wrap'), $('#world3wrap')];
  if (!st || !fr.length) return;
  const sp = [...document.querySelectorAll('.vpsplit')];
  if (!multi()) { fr.forEach(f => f.hidden = true); sp.forEach(e => e.hidden = true); [ww, vf, ...pw].forEach(vpUnplace); pw.forEach(e => e.hidden = true); app.classList.remove('vpcam'); VP.panes.forEach(q => q.el = null); showGrid = true; ww.hidden = mode === 'mon'; vf.hidden = mode !== 'mon'; return; }
  const R = vpRects(); let k = 0; pw.forEach(e => e.hidden = true);
  sp.forEach(e => e.hidden = VP.max !== null);
  if (VP.max === null) { const [a0, a1] = [R[0], R[1]]; vpPlace(sp[0], { l: a0.w - 2, t: 0, w: 8, h: a0.h }); vpPlace(sp[1], { l: a1.l, t: a1.h - 2, w: a1.w, h: 8 });
    sp[0].setAttribute('aria-valuenow', Math.round(VP.split.x * 100)); sp[1].setAttribute('aria-valuenow', Math.round(VP.split.y * 100)); }
  VP.panes.forEach((q, i) => { const f = fr[i], r = R[i]; f.hidden = !r; f.classList.toggle('act', i === VP.hot); f.dataset.view = q.view;
    f.querySelectorAll('[data-vview]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vview === q.view));
    const o = f.querySelector('.vpopt'); if (o.dataset.view !== q.view) { o.dataset.view = q.view; o.innerHTML = q.view === 'cam' ? '<button data-vshow data-pro aria-haspopup="menu" aria-expanded="false" aria-pressed="false" title="표시: 구도 가이드 · 폴스컬러">표시</button><button data-vrig title="카메라 장비 바꾸기 (장비 패널)"></button>' : '<button data-vgrid aria-pressed="true" title="바닥 그리드 보이기">그리드</button>'; syncRigTag(); syncShowBtns(); }
    const g = o.querySelector('[data-vgrid]'); if (g) g.setAttribute('aria-pressed', q.grid);
    const el = q.view === 'cam' ? vf : i === VP.act ? ww : pw[k++]; q.el = el;
    if (r) vpPlace(f, r);
    if (!r) { if (el === ww || el === vf) el.hidden = true; return; }
    el.hidden = false; vpPlace(el, { l: r.l + 1, t: r.t + VP_HEAD, w: r.w - 2, h: r.h - VP_HEAD - 1 }); });
  if (vpCamPane() < 0) vf.hidden = true;
  const ra = R[VP.act]; if (!ra) ww.hidden = true;
  const a = ra || { l: 0, t: 0, w: st.clientWidth, h: st.clientHeight };
  st.style.setProperty('--aw-l', a.l + 'px'); st.style.setProperty('--aw-t', (a.t + VP_HEAD) + 'px'); st.style.setProperty('--aw-w', a.w + 'px'); st.style.setProperty('--aw-h', (a.h - VP_HEAD) + 'px');
  // the picked thing's toolbar (and the pose bar on it): on the floor plan, a short pane, it would cover what is being dragged, so it
  // sits on the biggest world picture (the full-height 3D view) instead; its close button stays inside the stage
  const big = ra ? R.map((r, i) => ({ r, i })).filter(o => o.r && VP.panes[o.i].view !== 'cam').sort((x, y) => y.r.w * y.r.h - x.r.w * x.r.h)[0] : null, b = big ? big.r : a;
  st.style.setProperty('--ob-l', b.l + 'px'); st.style.setProperty('--ob-t', (b.t + VP_HEAD) + 'px'); st.style.setProperty('--ob-w', b.w + 'px'); st.style.setProperty('--ob-h', (b.h - VP_HEAD) + 'px');
  app.classList.toggle('vpcam', vpCamPane() >= 0 && !!R[vpCamPane()]);
  if (vpPending && !ww.hidden) { vpPending = false; requestAnimationFrame(vpLoadActive); }
  $('#pip').hidden = mode === 'mon' || app.classList.contains('vpcam'); }
function applyVp() { const app = $('#app'); if (!app) return; const m3 = vp3(), changed = app.classList.contains('vpm') !== m3 || app.classList.contains('vp3') !== m3 || app.classList.contains('vp2');
  if (changed) { app.classList.remove('vp2'); app.classList.toggle('vp3', m3); app.classList.toggle('vpm', m3); VP.max = null;
    document.querySelectorAll('#vpLay button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vp === vpLay));
    if (m3) { const want = VP.panes[VP.act].view; showGrid = VP.panes[VP.act].grid; if (mode !== want) { if (mode === '3d') view3d = { ...viewer }; vpModeBits(want); if (want === 'top') requestAnimationFrame(() => { wsz = null; topViewer(); }); } $('#worldwrap').hidden = false; }
    $('#vf').hidden = mode !== 'mon' && !m3; $('#pip').hidden = mode === 'mon' || m3; }
  vpLayout();
  if (changed || m3) { wsz = null; vsz = null; requestAnimationFrame(() => { wsz = null; vsz = null; renderAll(); }); } }
// the global view mode of the interactive canvas, without the one-view switch's tweens (the pane brings its own viewpoint)
function vpModeBits(m) { mode = m; $('#stage').dataset.mode = m; document.querySelectorAll('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('#tapeBtn').hidden = m !== 'top'; if (m !== 'top' && tape.on) $('#tapeBtn').click(); $('#buildBtn').hidden = false; $('#moveModeBtn').hidden = false; $('#fitBtn').hidden = false; $('#worldwrap').hidden = false; }
// keep the active pane's viewpoint before another pane takes the globals
function vpStash() { const q = VP.panes[VP.act]; if (!q || vpPending || q.view === 'cam' || (mode !== '3d' && mode !== 'top')) return; q.v[mode] = { ...viewer }; if (mode === '3d') view3d = { ...viewer }; }
// the active pane's viewpoint into the globals, drawn at once so hit-testing (worldV, handles) matches what is on screen
let vpPending = false; // the active pane is hidden (another pane maximized): its viewpoint is worked out once it is on screen again
function vpLoadActive() { const q = VP.panes[VP.act]; cancelAnimationFrame(tw); vpModeBits(q.view); vpLayout(); showGrid = q.grid;
  if ($('#worldwrap').hidden) { vpPending = true; if (q.v[q.view]) Object.assign(viewer, q.v[q.view]); syncBars(); drawPassive(true); return; }
  vpPending = false; wsz = null; wsz = sizeWorld();
  if (!q.v[q.view]) q.v[q.view] = vpDefaultView(q.view, wsz); Object.assign(viewer, q.v[q.view]); syncBars(); flushWorld(); drawPassive(true); }
// a press in a passive pane makes it the active one, then the same press goes on to the interactive canvas now under the pointer
function vpActivate(i, ev) { if (!multi() || !VP.panes[i] || VP.panes[i].view === 'cam') return; VP.hot = i;
  if (i !== VP.act) { vpStash(); VP.act = i; vpLoadActive(); } else vpLayout();
  if (ev) { const o = { bubbles: true, cancelable: true, clientX: ev.clientX, clientY: ev.clientY, screenX: ev.screenX, screenY: ev.screenY, button: ev.button, buttons: ev.buttons, shiftKey: ev.shiftKey, altKey: ev.altKey, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey };
    if (ev.type === 'wheel') wcv.dispatchEvent(new WheelEvent('wheel', { ...o, deltaX: ev.deltaX, deltaY: ev.deltaY, deltaMode: ev.deltaMode }));
    else wcv.dispatchEvent(new PointerEvent('pointerdown', { ...o, pointerId: ev.pointerId, pointerType: ev.pointerType, isPrimary: ev.isPrimary, width: ev.width, height: ev.height, pressure: ev.pressure })); } }
// the view menu of a pane: picking 카메라 swaps with the pane that has it (picture and viewpoints move together); 3D / 탑 change that pane
function vpSetView(i, view) { if (!multi()) return; const q = VP.panes[i]; if (!q || q.view === view) return; vpStash();
  if (view === 'cam') { const c = vpCamPane(); if (c >= 0) { VP.panes[i] = VP.panes[c]; VP.panes[c] = q; if (VP.act === i) VP.act = c; else if (VP.act === c) VP.act = i; if (VP.hot === i) VP.hot = c; else if (VP.hot === c) VP.hot = i; } else { q.view = 'cam'; if (VP.act === i) VP.act = Math.max(0, VP.panes.findIndex(x => x.view !== 'cam')); } }
  else q.view = view;
  if (VP.panes[VP.act].view === 'cam') VP.act = Math.max(0, VP.panes.findIndex(x => x.view !== 'cam'));
  vpSave(); vpLoadActive(); vsz = null; renderAll(); }
// maximize a pane or put it back; a 3D/top pane becomes the active one so it can be worked in while it fills the stage
function vpMax(i) { if (!multi() || !VP.panes[i]) return; const back = VP.max === i; VP.max = back ? null : i; VP.hot = i;
  if (!back && VP.panes[i].view !== 'cam' && i !== VP.act) { vpStash(); VP.act = i; vpLoadActive(); } else vpLayout();
  wsz = null; vsz = null; requestAnimationFrame(() => { wsz = null; vsz = null; renderAll(); }); }
function setVp(l) { vpLay = l; try { localStorage.setItem('previo.vp', l); } catch (e) {} if (!vpRoom() && l !== '1') toast('화면 여러 개는 넓은 화면(컴퓨터)에서만 돼요'); VP.max = null; applyVp();
  document.querySelectorAll('#vpLay button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vp === vpLay)); }
const wide = matchMedia('(min-width: 1024px) and (min-height: 640px)'); // tablets and computers: docked inspector, timeline
// the app is exactly as tall as what is visible: follows the on-screen keyboard and browser bars, and never lets the page itself scroll
function fitApp() { const vv = window.visualViewport, h = Math.round(vv ? vv.height : innerHeight); document.documentElement.style.setProperty('--app-h', h + 'px');
  // a phone keyboard is up (it takes more than 120 px of the window) while a search box has the focus: the picker folds its head
  const app = $('#app'); if (app) app.classList.toggle('kb', app.classList.contains('picking') && innerHeight - h > 120 && !!document.activeElement && document.activeElement.matches('.pkq')); if (scrollX || scrollY) scrollTo(0, 0); }
fitApp(); addEventListener('resize', fitApp); addEventListener('orientationchange', () => setTimeout(fitApp, 250));
if (window.visualViewport) { visualViewport.addEventListener('resize', fitApp); visualViewport.addEventListener('scroll', () => { if (scrollY) scrollTo(0, 0); }); }
// iOS pinch on the page and double-tap zoom would shift the whole app; the 3D view handles its own pinch
['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
// two fingers anywhere (a key held + a drag on the picture) must never turn into a page zoom: that would cancel the drag
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
function viewerBasis(W, H) {
  const el = viewer.el * DEG, az = viewer.az * DEG, T = { x: viewer.tx, y: viewer.ty, z: viewer.tz };
  const P = { x: T.x + viewer.dist * Math.cos(el) * Math.sin(az), y: T.y + viewer.dist * Math.sin(el), z: T.z + viewer.dist * Math.cos(el) * Math.cos(az) };
  const la = lookAngles(P, T), B = basis(P, la.pan, la.tilt, 0), tanH = Math.tan((viewer.fov || 30) * DEG);
  return Object.assign(B, { tanH, fp: Math.max(W, H * 0.8) / 2 / tanH, W, H });
}
function sizeWorld() {
  const cv = worldCv || $('#world'), st = cv.parentElement, dpr = devicePixelRatio || 1, W = Math.max(50, st.clientWidth), H = Math.max(50, st.clientHeight);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; return { W, H, dpr };
}
// drawn on demand: a burst of pointer events or edits in one frame draws the set once, on the next frame.
// The very first draw is immediate so hit-testing has a view to work with.
let worldRaf = 0;
function renderWorld() { if (!worldV) return drawWorld(); if (!worldRaf) worldRaf = requestAnimationFrame(() => { worldRaf = 0; drawWorld(); w2Soon(); }); }
function w2Soon() { if (!vp3() || w2T) return; w2T = setTimeout(() => { w2T = 0; drawPassive(); }, 100); }
// a pane's own viewpoint for a view it has not been given one for yet: 3D from the last 3D view, top framed on the shot like topViewer
function vpDefaultView(view, sz) { if (view === '3d') return { ...(view3d || { tx: 0, ty: 1, tz: -1.5, az: 235, el: 28, dist: 9, fov: 30 }) };
  const s = cur(), { c, r } = framePts(s, true), fov = 18, k = Math.min(sz.W, sz.H) / Math.max(sz.W, sz.H * 0.8) * Math.tan(fov * DEG); return { tx: c.x, ty: 0, tz: c.z, el: 89.9, az: 180, fov, dist: (r + 1.4) / k }; }
// the panes that are not active, each from its own saved viewpoint, by borrowing the globals drawWorld uses for one draw
function vpSceneKey() { try { return JSON.stringify([state.sel, cur(), state.set, kf, play || seq ? performance.now() : 0]); } catch (e) { return String(Math.random()); } }
function drawPassive(force) { if (!vp3()) return; const sk = vpSceneKey();
  VP.panes.forEach((q, i) => { if (i === VP.act || q.view === 'cam' || !q.el || q.el.hidden) return; const cv = q.el.querySelector('canvas'); if (!cv || !cv.parentElement.clientWidth) return;
    const pw = cv.parentElement.clientWidth, ph = cv.parentElement.clientHeight; if (!q.v[q.view]) q.v[q.view] = vpDefaultView(q.view, { W: pw, H: ph });
    const key = [sk, q.view, JSON.stringify(q.v[q.view]), pw, ph, q.grid, devicePixelRatio].join('|'); if (!force && q.key === key) return; q.key = key;
    const save = { v: { ...viewer }, wsz, worldV, worldHandles, gizmoSpot, gridInfo, mode, camSel, selObj, grid: showGrid, hits: setupHits }; window.__vpDraws = (window.__vpDraws || 0) + 1;
    try { worldCv = cv; w2sz = sizeWorld(); wsz = w2sz;
      mode = q.view; camSel = false; selObj = null; showGrid = q.grid; Object.assign(viewer, q.v[q.view]); drawWorld(); }
    catch (e) { console.warn(e); }
    finally { worldCv = null; Object.assign(viewer, save.v); wsz = save.wsz; worldV = save.worldV; worldHandles = save.worldHandles; gizmoSpot = save.gizmoSpot; gridInfo = save.gridInfo; mode = save.mode; camSel = save.camSel; selObj = save.selObj; showGrid = save.grid; setupHits = save.hits; } }); }
function flushWorld() { if (worldRaf) { cancelAnimationFrame(worldRaf); worldRaf = 0; } drawWorld(); }
function drawWorld() {
  if (mode === 'mon') return;
  if (!worldCv && multi() && $('#worldwrap').hidden) return; // three views with another pane maximized: nothing on screen to draw
  if (!wsz) wsz = sizeWorld();
  const { W, H, dpr } = wsz, ctx = (worldCv || $('#world')).getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const s = cur(), o = optics(s), V = viewerBasis(W, H), SB = shotBasis(s), LC = lightCtx(s); worldV = V;
  const opts = {
    gridC: { x: viewer.tx, z: viewer.tz }, gridR: clamp(viewer.dist * 2, 10, 60), world: true, LC, heat: showHeat ? LC : null,
    extra: push => { push(rigFaces(s)); push(camFaces(s)); },
    after: (ctx, toC, scr) => {
      const P = SB.P;
      const seg = (a, b) => { const q1 = toC(a), q2 = toC(b); if (q1.z < 0.05 || q2.z < 0.05) return; const p1 = scr(q1), p2 = scr(q2); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); };
      // lens height marker, only while the camera is picked
      if (camSel) { ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); seg(P, { x: P.x, y: 0, z: P.z }); ctx.stroke(); ctx.setLineDash([]);
      const g = toC({ x: P.x, y: 0, z: P.z });
      if (g.z > 0.1) { const gp = scr(g); ctx.fillStyle = C.ink; ctx.font = '500 10.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(` ${fmt(P.y, 2)}m`, gp.x + 4, gp.y); } }
      // frustum through the real (distorted) image edges, out to the focus plane
      const L = clamp(o.fd, 0.4, 60), Lx = L * 1.25;
      const corner = (sx, sy, d) => { const q = o.dirAt(sx, sy), w = add(add({ x: SB.r.x * q.x, y: SB.r.y * q.x, z: SB.r.z * q.x }, SB.u, q.y), SB.f, q.z);
        return add(P, w, q.z > 0.15 ? d / q.z : d); };
      const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const border = []; cs.forEach(([a, b], i) => { const [c2, d2] = cs[(i + 1) % 4]; for (let j = 0; j < 12; j++) { const t = j / 12; border.push(corner(a + (c2 - a) * t, b + (d2 - b) * t, L)); } });
      ctx.strokeStyle = C.accent; ctx.lineWidth = 1; ctx.globalAlpha = camSel ? .6 : .32; ctx.beginPath();
      cs.forEach(([a, b]) => seg(P, corner(a, b, Lx)));
      border.forEach((p, i) => seg(p, border[(i + 1) % border.length]));
      ctx.stroke();
      const fq = border.map(toC);
      if (camSel && fq.every(q => q.z > 0.05)) { ctx.globalAlpha = .05; ctx.fillStyle = C.accent; ctx.beginPath(); fq.map(scr).forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.fill();
        const up = scr(toC(corner(-1, 1, L))); ctx.globalAlpha = 1; ctx.fillStyle = C.accent; ctx.font = '500 10.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(`초점면 ${fmtM(o.fd)}`, up.x + 2, up.y - 2); }
      ctx.globalAlpha = 1;
      drawLights(ctx, toC, scr, s, LC);
      if (placing) drawPlaceGrid(ctx, toC, scr, placing.o, !!placing.why);
      else if (wDrag && wDrag.t === 'objmove' && wDrag.ghost) drawPlaceGrid(ctx, toC, scr, wDrag.ghost, !!wDrag.why);
      if (showHeat) drawHeatLegend(ctx);
      if (axisOf().show) drawAxis(ctx, toC, scr, s);
      drawPaths(ctx, toC, scr); drawSetups(ctx, toC, scr); drawMarks(ctx, toC, scr); drawTape(ctx, toC, scr); drawBuild(ctx, toC, scr);
      drawHandles(ctx, toC, scr, s, SB);
    },
  };
  if (!gl) return renderScene(ctx, W, H, V, s, opts);
  glWorld(ctx, W, H, s, V);
  const toC = p => { const d = sub3(p, V.P); return { x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) }; }, scr = q => ({ x: W / 2 + q.x / q.z * V.fp, y: H / 2 - q.y / q.z * V.fp });
  ctx.font = '600 11px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  subjKeys(s).forEach(k => { const sb = s[k]; const q = toC({ x: sb.x, y: skeleton(k, sb).top + 0.25, z: sb.z }); if (q.z < 0.2) return; const p = scr(q);
    const t = castName(k) === k ? k : `${k} ${castName(k)}`, w = Math.max(18, ctx.measureText(t).width + 10);
    ctx.fillStyle = CAST_COL[k]; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(p.x - w / 2, p.y - 17, w, 16, 5) : ctx.rect(p.x - w / 2, p.y - 17, w, 16); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(t, p.x, p.y - 3); });
  if (showGrid && wDrag && wDrag.moved && !['orbit', 'pan', 'two'].includes(wDrag.t)) drawGridLabels(ctx, toC, scr, W, H);
  opts.after(ctx, toC, scr);
}
let showHeat = false, showLensGrid = false, selObj = null, craneOn = false, camSel = false;
let showGrid = true; let gridInfo = null, gizmoSpot = null;
// how the camera is moved in the 3D and top views: 'free' = grab it and drag it over the floor (height kept), 'axis' = along the arrows
let camMove = (() => { try { return localStorage.getItem('previo.cammove') || 'free'; } catch (e) { return 'free'; } })();
function syncCamMove() { const b = $('#moveModeBtn'); if (!b) return; b.setAttribute('aria-pressed', camMove === 'free'); $('#moveModeT').textContent = camMove === 'free' ? '끌기' : '축'; }
function setCamMove(m) { camMove = m; try { localStorage.setItem('previo.cammove', m); } catch (e) {} syncCamMove(); renderWorld();
  toast(m === 'free' ? '카메라를 잡고 끌어서 옮겨요 · 높이는 그대로예요' : '화살표 축을 따라 옮겨요 · 붐(높이)도 여기서'); }
function glGrid(V, ex) {
  const g = gl.parts.grid; g.visible = showGrid; if (!showGrid) return null;
  const ppm = V.fp / Math.max(0.5, viewer.dist), [mi, ma] = GRID_STEPS.find(([m]) => m * ppm >= 18) || GRID_STEPS[GRID_STEPS.length - 1];
  const R = Math.min(clamp(viewer.dist * 1.8, 6, 160), mi * 180), cx = Math.round(viewer.tx / ma) * ma, cz = Math.round(viewer.tz / ma) * ma, y = 0.004;
  const key = [mi, ma, Math.round(R), cx, cz].join();
  if (gl.keys.grid !== key) { gl.keys.grid = key; clearGroup(g); const P = [], Cc = [], Mn = [], K = 10;
    const line = (along, u) => { const w = Math.sqrt(Math.max(0, R * R - (u - (along ? cx : cz)) ** 2)); if (w <= 0) return;
      const onMajor = Math.abs(u / ma - Math.round(u / ma)) < 1e-6, minor = onMajor || Math.abs(u) < 1e-6 ? 0 : 1, axis = Math.abs(u) < 1e-6, base = axis ? (along ? [0.25, 0.45, 1] : [1, 0.3, 0.28]) : onMajor ? [0.7, 0.72, 0.76] : [0.32, 0.33, 0.36];
      for (let k = 0; k < K; k++) for (const t of [k / K, (k + 1) / K]) { const v = -w + 2 * w * t, px = along ? u : cx + v, pz = along ? cz + v : u, d = Math.hypot(px - cx, pz - cz) / R, f = Math.max(0, 1 - d * d);
        P.push(px, y, pz); Cc.push(base[0] * f, base[1] * f, base[2] * f); Mn.push(minor); } };
    for (let u = cx - R; u <= cx + R + 1e-6; u += mi) line(true, +u.toFixed(4)); // lines of constant x (run along z)
    for (let u = cz - R; u <= cz + R + 1e-6; u += mi) line(false, +u.toFixed(4));
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3)); geo.setAttribute('aMinor', new THREE.Float32BufferAttribute(Mn, 1));
    const ls = new THREE.LineSegments(geo, gl.mats.grid); ls.frustumCulled = false; ls.renderOrder = 2; g.add(ls); }
  gl.mats.grid.color.setScalar(Math.max(1.6 / ex, 0.06));
  // moiré: lines fade with view depth, and the fine lines go before they get closer than a few pixels apart
  const m = gl.mats.grid; if (!m.userData.fade) { const u = m.userData.fade = { uNear: { value: 5 }, uFar: { value: 10 }, uMiFp: { value: 100 } };
    m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u);
      sh.vertexShader = 'attribute float aMinor;\nvarying float vMinor;\nvarying float vDepth;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vDepth = -mvPosition.z; vMinor = aMinor;');
      sh.fragmentShader = 'uniform float uNear;\nuniform float uFar;\nuniform float uMiFp;\nvarying float vMinor;\nvarying float vDepth;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>',
        'float fadeD = 1.0 - smoothstep(uNear, uFar, vDepth);\n  float fadeM = mix(1.0, smoothstep(5.0, 11.0, uMiFp / max(vDepth, 0.01)), vMinor);\n  gl_FragColor.rgb *= fadeD * fadeM;\n#include <tonemapping_fragment>'); };
    m.needsUpdate = true; }
  m.userData.fade.uNear.value = viewer.dist * 0.9; m.userData.fade.uFar.value = viewer.dist * 2.2; m.userData.fade.uMiFp.value = mi * V.fp;
  return { mi, ma, R, cx, cz, ppm };
}
// metre labels along the world axes (or the grid's centre lines when the axes are out of reach), plus the current spacing
// the distance tags only make sense next to what you are placing: the selected object, else the focus subject
function gridTarget() { const o = selObj && findObj(selObj.id); if (o && typeof o.x === 'number' && typeof o.z === 'number') return o;
  const s = cur(), k = s && afKey(s), sb = k && s[k]; return sb && typeof sb.x === 'number' ? sb : null; }
function drawGridLabels(ctx, toC, scr, W, H) {
  const gi = gridInfo; if (!gi) return; const step = gi.ma * gi.ppm < 46 ? gi.ma * 2 : gi.ma;
  const tg = gridTarget(); if (!tg) return;
  const zRow = Math.round(tg.z / step) * step, xCol = Math.round(tg.x / step) * step, span = step * 2;
  ctx.save(); ctx.font = '500 10.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let last = null; const tag = (w, t, col) => { const q = toC(w); if (q.z < 0.3) return; const p = scr(q); if (p.x < 8 || p.x > W - 8 || p.y < 8 || p.y > H - 8) return;
    if (last && Math.hypot(p.x - last.x, p.y - last.y) < 40) return; last = p;
    const tw = ctx.measureText(t).width; ctx.fillStyle = 'rgba(7,9,12,.55)'; ctx.fillRect(p.x - tw / 2 - 4, p.y - 8, tw + 8, 16); ctx.fillStyle = col; ctx.fillText(t, p.x, p.y); };
  for (let u = xCol - span; u <= xCol + span + 1e-6; u += step) tag({ x: u, y: 0.01, z: zRow }, fmtGrid(u), Math.abs(u) < 1e-6 ? '#fff' : '#FF9B8F');
  last = null;
  for (let u = zRow - span; u <= zRow + span + 1e-6; u += step) if (Math.abs(u - zRow) > 1e-6) tag({ x: xCol, y: 0.01, z: u }, fmtGrid(u), '#9DB8FF');
  const t = `격자 ${fmtGrid(gi.mi)} · 굵은 선 ${fmtGrid(gi.ma)}`; ctx.font = '600 11px "Pretendard Variable", sans-serif'; const tw = ctx.measureText(t).width;
  ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(7,9,12,.6)'; ctx.fillRect(12, 112, tw + 14, 20); ctx.fillStyle = '#fff'; ctx.fillText(t, 19, 122); ctx.restore();
}
// beam edges and a name tag for each fixture; the model itself is drawn with the scene
function drawLights(ctx, toC, scr, s, L) {
  L.lights.forEach(li => { const q = toC(li.P); if (q.z < 0.1) return; const p = scr(q), sel = selObj && selObj.id === li.l.id;
    ctx.save();
    if (!li.omni) { const ax = norm(cross(li.D, Math.abs(li.D.y) > 0.95 ? { x: 1, y: 0, z: 0 } : UP)), ay = cross(ax, li.D), Lb = 1.6;
      ctx.strokeStyle = kelvinCss(li.K); ctx.globalAlpha = 0.7; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2, d = add(add(li.D, ax, Math.tan(li.a) * Math.cos(a)), ay, Math.tan(li.a) * Math.sin(a)), e = toC(add(li.P, norm(d), Lb));
        if (e.z > 0.05) { const ep = scr(e); ctx.moveTo(p.x, p.y); ctx.lineTo(ep.x, ep.y); } }
      ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    const rr = Math.max(12, 0.36 * worldV.fp / q.z);
    if (sel) { ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
    if (!sel && rr < 20) { ctx.restore(); return; }
    const t = lightLabel(li.l); ctx.font = '600 10.5px "Pretendard Variable", sans-serif'; const tw = ctx.measureText(t).width, lx = p.x + rr * 0.7 + 4, ly = p.y - rr * 0.7;
    ctx.fillStyle = C.sheet; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 3, ly - 8, tw + 6, 16); ctx.globalAlpha = 1;
    ctx.fillStyle = sel ? C.accent : C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(t, lx, ly); ctx.restore();
  });
}
function drawHeatLegend(ctx) {
  const x = 20, y = 70; ctx.save(); ctx.fillStyle = C.sheet; ctx.globalAlpha = 0.88; ctx.fillRect(x - 8, y - 16, 164, 40); ctx.globalAlpha = 1;
  for (let i = 0; i < 140; i++) { ctx.fillStyle = heatCol(Math.pow(10, i / 140 * 4)); ctx.fillRect(x + i, y, 1.2, 8); }
  ctx.fillStyle = C.ink; ctx.font = '500 10px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('바닥 조도 (lux)', x, y - 4);
  ctx.textBaseline = 'top'; [[0, '1'], [35, '10'], [70, '100'], [105, '1k'], [136, '10k']].forEach(([o, t]) => ctx.fillText(t, x + o, y + 10)); ctx.restore();
}
function distSeg(p, a, b) { const vx = b.x - a.x, vy = b.y - a.y, l2 = vx * vx + vy * vy || 1; const t = clamp(((p.x - a.x) * vx + (p.y - a.y) * vy) / l2, 0, 1); return Math.hypot(p.x - a.x - vx * t, p.y - a.y - vy * t); }
// the 180° line on the floor, run out past both people, with the allowed half shaded (red when this shot's camera is on the wrong side),
// and each person's eyeline as an arrow from the head
function drawAxis(ctx, toC, scr, s) {
  const ax = axisOf(), on = k => k === 'A' || (s[k] && s[k].on), chk = axisCheck(s);
  const P = (p, y = 0.01) => { const q = toC({ x: p.x, y, z: p.z }); return q.z > 0.05 ? scr(q) : null; };
  if (on(ax.a) && on(ax.b)) { const A = s[ax.a], B = s[ax.b], dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz);
    if (L > 0.05) { const u = { x: dx / L, z: dz / L }, n = { x: -u.z, z: u.x }, M = { x: (A.x + B.x) / 2, z: (A.z + B.z) / 2 }, R = Math.max(4.5, L * 2.5), bad = chk.state === 'cross';
      if (chk.want) { const pts = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * Math.PI; pts.push(P({ x: M.x + u.x * R * Math.cos(t) + n.x * chk.want * R * Math.sin(t), z: M.z + u.z * R * Math.cos(t) + n.z * chk.want * R * Math.sin(t) })); }
        if (pts.every(Boolean)) { ctx.fillStyle = bad ? C.warn : C.ok || '#2FA36B'; ctx.globalAlpha = bad ? 0.16 : 0.15; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; } }
      ctx.strokeStyle = bad ? C.warn : '#E8A317'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath();
      for (let t = -R; t < L + R; t += 0.25) { const p1 = P({ x: A.x + u.x * t, z: A.z + u.z * t }), p2 = P({ x: A.x + u.x * (t + 0.25), z: A.z + u.z * (t + 0.25) }); if (p1 && p2) { ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); } }
      ctx.stroke(); ctx.setLineDash([]);
      const lp = P({ x: B.x + u.x * Math.min(R * 0.6, 2.2), z: B.z + u.z * Math.min(R * 0.6, 2.2) });
      if (lp) { ctx.font = '600 10.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillStyle = bad ? C.warn : '#E8A317';
        ctx.fillText(`180° ${ax.a}–${ax.b}${bad ? ' · 넘었어요' : ''}`, lp.x, lp.y - 4); } } }
  // eyelines: where each person looks, from eye height, 1.2 m out
  subjKeys(s).forEach(k => { const sb = s[k], y = headY(s, sb), f = sb.face * DEG, h = P({ x: sb.x + Math.sin(f) * 0.22, z: sb.z + Math.cos(f) * 0.22 }, y), e = P({ x: sb.x + Math.sin(f) * 1.3, z: sb.z + Math.cos(f) * 1.3 }, y);
    if (!h || !e) return; ctx.strokeStyle = CAST_COL[k]; ctx.fillStyle = CAST_COL[k]; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.85; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(e.x, e.y); ctx.stroke(); ctx.setLineDash([]);
    const a = Math.atan2(e.y - h.y, e.x - h.x); ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x - 7 * Math.cos(a - 0.45), e.y - 7 * Math.sin(a - 0.45)); ctx.lineTo(e.x - 7 * Math.cos(a + 0.45), e.y - 7 * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; });
}
// start → end paths: the camera along its move at lens height (blue, S → E), each person's walk on the floor (their colour, dashed)
function drawPaths(ctx, toC, scr) {
  const d = canon(() => { const s = cur(); if (!s.end) return null; const cams = [], acts = {};
    for (let i = 0; i <= 24; i++) { const v = shotAt(s, i / 24); cams.push({ ...v.cam }); for (const k of subjKeys(s)) (acts[k] = acts[k] || []).push({ x: v[k].x, y: 0.02, z: v[k].z }); } return { cams, acts }; });
  if (!d) return;
  const line = (pts, col, dash, w) => { const ps = pts.map(p => { const q = toC(p); return q.z > 0.05 ? scr(q) : null; }); if (ps.filter(Boolean).length < 2) return null;
    const len = pts.reduce((m, p, i) => i ? m + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y, p.z - pts[i - 1].z) : 0, 0); if (len < 0.05) return null;
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.beginPath(); let on = false;
    ps.forEach(p => { if (!p) { on = false; return; } on ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); on = true; }); ctx.stroke(); ctx.setLineDash([]);
    const a = ps[ps.length - 1], b = ps[ps.length - 2]; if (a && b) { const t = Math.atan2(a.y - b.y, a.x - b.x); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(a.x - 9 * Math.cos(t - 0.45), a.y - 9 * Math.sin(t - 0.45)); ctx.lineTo(a.x - 9 * Math.cos(t + 0.45), a.y - 9 * Math.sin(t + 0.45)); ctx.closePath(); ctx.fill(); }
    return ps; };
  const tag = (p, txt, col) => { if (!p) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '700 9.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p.x, p.y + 0.5); };
  const cp = line(d.cams, C.accent, [], 2.2); if (cp) { tag(cp[0], 'S', C.accent); tag(cp[cp.length - 1], 'E', '#E8A317'); }
  for (const k of Object.keys(d.acts)) { const ap = line(d.acts[k], CAST_COL[k], [5, 4], 2); if (ap) { tag(ap[0], 'S', CAST_COL[k]); tag(ap[ap.length - 1], 'E', CAST_COL[k]); } }
}
// actor marks: a tape T on the floor where each person starts (and ends, when they walk) — toes on the bar, as the crew lays them. Top view.
function drawMarks(ctx, toC, scr) { if (mode !== 'top') return;
  const marks = canon(() => { const s = cur(), out = []; for (const k of subjKeys(s)) { out.push({ k, p: s[k], n: 1 }); const e = s.end && s.end.actors && s.end.actors[k];
    if (e && Math.hypot(e.x - s[k].x, e.z - s[k].z) > 0.05) out.push({ k, p: e, n: 2 }); } return out; });
  const P = (x, z) => { const q = toC({ x, y: 0.015, z }); return q.z > 0.05 ? scr(q) : null; };
  ctx.save(); ctx.lineCap = 'round';
  for (const m of marks) { const f = m.p.face * DEG, fx = Math.sin(f), fz = Math.cos(f), rx = Math.cos(f), rz = -Math.sin(f), cx = m.p.x + fx * 0.2, cz = m.p.z + fz * 0.2;
    const a = P(cx - rx * 0.18, cz - rz * 0.18), b = P(cx + rx * 0.18, cz + rz * 0.18), c = P(cx, cz), d = P(cx - fx * 0.2, cz - fz * 0.2); if (!a || !b || !c || !d) continue;
    ctx.strokeStyle = CAST_COL[m.k]; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
    ctx.fillStyle = CAST_COL[m.k]; ctx.font = '700 10px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(`${m.k}${m.n}`, b.x + 4, b.y); }
  ctx.restore(); }
function drawTape(ctx, toC, scr) { if (mode !== 'top' || !tape.on || !tape.a || !tape.b) return;
  const pa = toC({ ...tape.a, y: 0.02 }), pb = toC({ ...tape.b, y: 0.02 }); if (pa.z < 0.05 || pb.z < 0.05) return; const a = scr(pa), b = scr(pb), L = Math.hypot(tape.b.x - tape.a.x, tape.b.z - tape.a.z);
  ctx.save(); ctx.strokeStyle = '#F2B22E'; ctx.fillStyle = '#F2B22E'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  for (const p of [a, b]) { ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill(); }
  const t = `${fmt(L, 2)}m`, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; ctx.font = '700 12.5px "Pretendard Variable", sans-serif'; const w = ctx.measureText(t).width;
  ctx.fillStyle = 'rgba(10,12,16,.85)'; ctx.fillRect(mx - w / 2 - 6, my - 20, w + 12, 18); ctx.fillStyle = '#F2B22E'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, mx, my - 11); ctx.restore(); }
$('#tapeBtn').onclick = () => { tape.on = !tape.on; tape.a = tape.b = null; $('#tapeBtn').setAttribute('aria-pressed', tape.on); renderWorld(); if (tape.on) toast('바닥에서 두 점 사이를 끌어 거리를 재요'); };
/* ---------- 짓기 (build mode): walls, floors and blocks drawn straight onto the floor, like a building game ----------
   Walls: tap a start point, then each next corner; the line goes on from the last corner until 완료, Esc, a tap on the same point again,
   or a tap back on the first corner (which closes the room). Floors and blocks: tap two opposite corners.
   Points snap to the ends of walls already drawn (35 cm), then along 15° steps from the last corner, then to a 10 cm grid.
   A drag still turns (3D) or pans (top view) the view, so you can look around between taps. Each piece is an ordinary set piece:
   select it later to move, turn, resize or delete it; doors and windows from the catalogue snap into a drawn wall and cut their opening. */
function buildEnds() { const out = []; for (const w of state.set.props) if (w.type === 'wall') out.push(...wallEnds(w)); if (build.tool === 'wall' && build.pts.length > 2) out.push(build.pts[0]); return out; }
function buildSnap(g) { if (!g) return null; const last = build.tool === 'wall' && build.pts[build.pts.length - 1];
  let best = null, bd = 0.35; for (const q of buildEnds()) { const d = Math.hypot(q.x - g.x, q.z - g.z); if (d < bd) { bd = d; best = q; } }
  if (best) return { x: best.x, z: best.z, snap: 'end' };
  if (last) { const dx = g.x - last.x, dz = g.z - last.z, L = Math.hypot(dx, dz), a = Math.atan2(dz, dx) / DEG, n = Math.round(a / 15) * 15;
    if (L > 0.05 && Math.abs(a - n) < 6) { const Ls = Math.round(L / 0.05) * 0.05; return { x: +(last.x + Math.cos(n * DEG) * Ls).toFixed(3), z: +(last.z + Math.sin(n * DEG) * Ls).toFixed(3), snap: n % 90 === 0 ? 'right' : 'angle' }; } }
  return { x: Math.round(g.x / 0.1) * 0.1, z: Math.round(g.z / 0.1) * 0.1, snap: null }; }
function buildAdd(o, what) { const why = placeCheck(o, null); if (why) { toast(`${why} · 다른 곳에 그려 주세요`); if (navigator.vibrate) navigator.vibrate(30); return false; }
  state.set.props.push(o); build.made.push(o.id); if (navigator.vibrate) navigator.vibrate(10); changed(true, true); return true; }
function buildTap(g) { const p = buildSnap(g); if (!p) return; const pts = build.pts;
  if (!pts.length) { pts.push(p); syncBuild(); return; }
  const a = pts[pts.length - 1], dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz);
  if (build.tool === 'wall') {
    if (L < 0.1) { build.pts = []; syncBuild(); return; } // the same point again: this line is finished
    const o = { id: buildId(), type: 'wall', x: +((a.x + p.x) / 2).toFixed(3), z: +((a.z + p.z) / 2).toFixed(3), yaw: +(((Math.atan2(-dz, dx) / DEG) % 360 + 360) % 360).toFixed(2), sx: +(L + BUILD_T).toFixed(3), sd: BUILD_T, sh: build.h.wall, fin: 'white' };
    const same = (u, v) => Math.hypot(u.x - v.x, u.z - v.z) < 0.05;
    if (state.set.props.some(w => { if (w.type !== 'wall') return false; const [e0, e1] = wallEnds(w); return (same(e0, a) && same(e1, p)) || (same(e0, p) && same(e1, a)); })) { toast('여기엔 이미 벽이 있어요'); return; }
    if (!buildAdd(o)) { syncBuild(); return; }
    const closed = pts.length > 2 && Math.hypot(p.x - pts[0].x, p.z - pts[0].z) < 0.01; if (closed) { build.pts = []; toast('벽을 이어 공간을 닫았어요'); } else pts.push(p); syncBuild(); return; }
  const w = Math.abs(dx), d = Math.abs(dz); build.pts = [];
  if (w < 0.2 || d < 0.2) { toast('두 모서리를 20cm 넘게 떨어뜨려 눌러 주세요'); syncBuild(); return; }
  const o = { id: buildId(), type: build.tool, x: +((a.x + p.x) / 2).toFixed(3), z: +((a.z + p.z) / 2).toFixed(3), yaw: 0, sx: +w.toFixed(3), sd: +d.toFixed(3), mat: build.tool === 'floor' ? 'oak' : 'white' };
  if (build.tool === 'block') o.sh = build.h.block; buildAdd(o); syncBuild(); }
function buildToggle(on = !build.on) { if (on && mode === 'mon') setMode('3d'); if (on && placing) cancelPlace(); build.on = on; build.pts = []; build.hover = null;
  if (on) { selObj = null; camSel = false; craneOn = false; build.made = []; if (small()) openPane(null); toast(coarse.matches ? '바닥을 눌러 점을 찍어요 · 끌면 화면이 돌아가요' : '바닥을 클릭해 점을 찍어요 · 끌면 화면이 돌아가요 · Esc 끝'); }
  $('#buildBtn').setAttribute('aria-pressed', on); syncBuild(); syncBars(); renderWorld(); }
function syncBuild() { const bar = $('#buildBar'); bar.hidden = !build.on; if (!build.on) return;
  document.querySelectorAll('#bTool button').forEach(b => b.setAttribute('aria-pressed', b.dataset.bt === build.tool));
  const H = BUILD_H[build.tool]; $('#bSize').hidden = !H; if (H) $('#bSize').innerHTML = H.map(([v, n]) => `<button data-bh="${v}" aria-pressed="${build.h[build.tool] === v}">${n}</button>`).join('');
  const n = build.pts.length, hv = build.hover, last = build.pts[n - 1], L = hv && last ? Math.hypot(hv.x - last.x, hv.z - last.z) : 0;
  $('#buildStat').textContent = build.tool === 'wall' ? (n ? (L ? `${fmt(L, 2)}m${hv.snap === 'end' ? ' · 끝점에 붙음' : hv.snap === 'right' ? ' · 직각' : hv.snap === 'angle' ? ' · 15° 단위' : ''}` : '다음 모서리를 누르세요') : '시작점을 누르세요')
    : n ? (hv && last ? `${fmt(Math.abs(hv.x - last.x), 2)} × ${fmt(Math.abs(hv.z - last.z), 2)}m` : '반대쪽 모서리를 누르세요') : '첫 모서리를 누르세요';
  $('#bUndo').disabled = !build.made.length; }
$('#buildBtn').onclick = () => buildToggle(); $('#buildOpen').onclick = () => { openPane(null); buildToggle(true); }; $('#bDone').onclick = () => buildToggle(false);
$('#bTool').addEventListener('click', e => { const b = e.target.closest('[data-bt]'); if (!b) return; build.tool = b.dataset.bt; build.pts = []; syncBuild(); renderWorld(); });
$('#bSize').addEventListener('click', e => { const b = e.target.closest('[data-bh]'); if (!b) return; build.h[build.tool] = +b.dataset.bh; syncBuild(); });
$('#bUndo').onclick = () => { const id = build.made.pop(), i = state.set.props.findIndex(o => o.id === id); if (i < 0) return syncBuild();
  const o = state.set.props[i]; state.set.props.splice(i, 1);
  if (o.type === 'wall' && build.pts.length) { build.pts.pop(); if (build.pts.length === 1) build.pts = []; } changed(true, true); syncBuild(); };
function drawBuild(ctx, toC, scr) { if (!build.on) return; const C1 = '#F2B22E', at = (q, y = 0.02) => { const c = toC({ x: q.x, y, z: q.z }); return c.z > 0.05 ? scr(c) : null; };
  ctx.save(); ctx.lineWidth = 1.5;
  for (const q of buildEnds()) { const s = at(q); if (s) { ctx.strokeStyle = 'rgba(242,178,46,.7)'; ctx.beginPath(); ctx.arc(s.x, s.y, 4, 0, Math.PI * 2); ctx.stroke(); } }
  const pts = build.pts, hv = build.hover, last = pts[pts.length - 1];
  const quad = (cs, fill, stroke) => { const ss = cs.map(q => at(q, q.y)); if (ss.some(v => !v)) return; ctx.beginPath(); ss.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.stroke(); };
  const label = (a, b, t) => { const sa = at(a), sb = at(b); if (!sa || !sb) return; const mx = (sa.x + sb.x) / 2, my = (sa.y + sb.y) / 2; ctx.font = '700 12px "Pretendard Variable", sans-serif'; const w = ctx.measureText(t).width;
    ctx.fillStyle = 'rgba(10,12,16,.85)'; ctx.fillRect(mx - w / 2 - 6, my - 22, w + 12, 18); ctx.fillStyle = C1; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, mx, my - 13); };
  if (build.tool === 'wall') { const H = build.h.wall;
    for (let i = 1; i < pts.length; i++) { const a = at(pts[i - 1]), b = at(pts[i]); if (a && b) { ctx.strokeStyle = C1; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    if (last && hv) { quad([{ ...last, y: 0 }, { ...hv, y: 0 }, { ...hv, y: H }, { ...last, y: H }], 'rgba(242,178,46,.18)', C1); const L = Math.hypot(hv.x - last.x, hv.z - last.z); if (L > 0.05) label(last, hv, `${fmt(L, 2)}m`); } }
  else if (last && hv) { const y = build.tool === 'block' ? build.h.block : 0.03, c = [[last.x, last.z], [hv.x, last.z], [hv.x, hv.z], [last.x, hv.z]].map(([x, z]) => ({ x, z, y }));
    quad(c, 'rgba(242,178,46,.22)', C1); if (build.tool === 'block') c.forEach(q => { const a = at(q, 0), b = at(q, y); if (a && b) { ctx.strokeStyle = C1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } });
    label({ x: last.x, z: last.z }, { x: hv.x, z: last.z }, `${fmt(Math.abs(hv.x - last.x), 2)}m`); label({ x: hv.x, z: last.z }, { x: hv.x, z: hv.z }, `${fmt(Math.abs(hv.z - last.z), 2)}m`); }
  ctx.fillStyle = C1; for (const q of pts) { const s = at(q); if (s) { ctx.beginPath(); ctx.arc(s.x, s.y, 5.5, 0, Math.PI * 2); ctx.fill(); } }
  if (hv) { const s = at(hv); if (s) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s.x, s.y, hv.snap === 'end' ? 9 : 6, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = C1; ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore(); }
function drawCrane(ctx, toC, scr, s, r, g, k) {
  const cr = s.crane, P = g.pivot, a0 = cr.swing * DEG, rh = g.L * Math.cos(g.phi), mx = ARM_MAX[r.kind];
  const curves = [
    { id: 'swing', col: AX.pan, lab: '스윙', pt: th => ({ x: P.x + Math.sin(th) * rh, y: g.tip.y, z: P.z + Math.cos(th) * rh }), from: a0 - Math.PI, to: a0 + Math.PI, lt: a0 + 0.45 },
    { id: 'boom', col: AX.y, lab: '붐', pt: th => ({ x: P.x + Math.sin(a0) * g.L * Math.cos(th), y: P.y + g.L * Math.sin(th), z: P.z + Math.cos(a0) * g.L * Math.cos(th) }), from: -mx, to: mx, lt: mx },
  ];
  const active = id => wDrag && (wDrag.t === 'cring' || wDrag.t === 'clen') && wDrag.id === id;
  ctx.font = '600 11px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const tag = (q, t, col) => { if (q.z < 0.1) return; const p = scr(q), tw = ctx.measureText(t).width; ctx.fillStyle = C.sheet; ctx.globalAlpha = .85; ctx.fillRect(p.x - tw / 2 - 4, p.y - 8, tw + 8, 16); ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.fillText(t, p.x, p.y); };
  curves.forEach(c => {
    const pts = []; for (let i = 0; i <= 72; i++) { const th = c.from + (c.to - c.from) * i / 72, q = toC(c.pt(th)); pts.push(q.z > 0.05 ? { ...scr(q), th } : null); }
    ctx.beginPath(); pts.forEach((p, i) => { if (!p) return; i && pts[i - 1] ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = C.sheet; ctx.lineWidth = active(c.id) ? 6 : 4.5; ctx.stroke(); ctx.strokeStyle = c.col; ctx.lineWidth = active(c.id) ? 3.5 : 2.2; ctx.stroke();
    tag(toC(c.pt(c.lt)), c.lab, c.col);
    worldHandles.push({ t: 'cring', id: c.id, pt: c.pt, pts, hit: p => { let m = 99; for (let i = 1; i < pts.length; i++) if (pts[i] && pts[i - 1]) m = Math.min(m, distSeg(p, pts[i - 1], pts[i])); return m < 9 * k ? m + 1 : 99; } });
  });
  if (r.kind === 'tele') { const dir = { x: Math.sin(a0) * Math.cos(g.phi), y: Math.sin(g.phi), z: Math.cos(a0) * Math.cos(g.phi) }, q0 = toC(g.tip), q1 = toC(add(g.tip, dir, 0.9));
    if (q0.z > 0.05 && q1.z > 0.05) { const o0 = scr(q0), tp = scr(q1);
      ctx.lineCap = 'round'; ctx.strokeStyle = C.sheet; ctx.fillStyle = C.sheet; ctx.lineWidth = 6; arrow(ctx, o0.x, o0.y, tp.x, tp.y, 15);
      ctx.strokeStyle = AX.z; ctx.fillStyle = AX.z; ctx.lineWidth = active('len') ? 4 : 3; arrow(ctx, o0.x, o0.y, tp.x, tp.y, 12); tag(toC(add(g.tip, dir, 1.25)), '암 길이', AX.z);
      worldHandles.push({ t: 'clen', id: 'len', o0, tp, Lm: 0.9, hit: p => { const d = distSeg(p, o0, tp); return d < 9 * k && Math.hypot(p.x - o0.x, p.y - o0.y) > 10 ? d : 99; } }); } }
  // the base stays put: mark it on the floor
  const bq = toC({ x: g.base.x, y: 0.01, z: g.base.z }); if (bq.z > 0.1) { const bp = scr(bq); ctx.strokeStyle = AX.pan; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bp.x, bp.y, 9, 0, Math.PI * 2); ctx.stroke(); }
}
function drawJointDots(ctx, toC, scr, s, k) { const { k: key, o, c } = poseWho(); if (c.who === 'dog' || !s[key]) return; const sk = skeleton(key, o), lie = o.pose === 'lie';
  for (const [j, part] of JOINT_DOTS) { if (lie && part !== 'head' && part !== 'torso') continue; const w = jointWorld(o, sk.J[j]), q = toC(w); if (q.z < 0.15) continue;
    const p = scr(q), on = posePart === part, r = on ? 8 : 6;
    ctx.lineWidth = 2; ctx.strokeStyle = '#0b0c0e'; ctx.fillStyle = on ? C.accent : '#f4f4f2'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (on) { ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2); ctx.stroke(); }
    worldHandles.push({ t: 'joint', k: key, part, j, w, p, hit: m => Math.hypot(m.x - p.x, m.y - p.y) < 14 * k ? 0.1 : 99 }); } }
function drawHandles(ctx, toC, scr, s, SB) {
  worldHandles = []; const k = pad();
  // lights: grab the head to move it on the floor plan (height in the light panel)
  shotLights(s).forEach(l => { const q = toC(l); if (q.z < 0.1) return; const p = scr(q), rr = Math.max(13, 0.3 * worldV.fp / q.z) * k;
    worldHandles.push({ t: 'light', id: l.id, hit: m => Math.hypot(m.x - p.x, m.y - p.y) < rr ? 1 : 99, near: m => Math.hypot(m.x - p.x, m.y - p.y) / rr }); });
  // furniture and flats: grab the top, the dot in front rotates the selected one
  state.set.props.forEach(o => { const d = propDims(o), q = toC({ x: o.x, y: d.h, z: o.z }); if (q.z < 0.1) return; const p = scr(q), sel = selObj && selObj.id === o.id;
    ctx.fillStyle = sel ? C.accent : C.sheet; ctx.strokeStyle = sel ? C.accent : C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, sel ? 6 : 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    worldHandles.push({ t: 'obj', id: o.id, hit: m => Math.hypot(m.x - p.x, m.y - p.y) < 14 * k ? 2 : 99, near: m => Math.hypot(m.x - p.x, m.y - p.y) / (14 * k) });
    if (sel) { const th = (o.yaw || 0) * DEG, rq = toC({ x: o.x + Math.sin(th) * (d.d / 2 + 0.6), y: 0.02, z: o.z + Math.cos(th) * (d.d / 2 + 0.6) }), cq = toC({ x: o.x, y: 0.02, z: o.z });
      if (rq.z > 0.1 && cq.z > 0.1) { const rp = scr(rq), cp = scr(cq); ctx.strokeStyle = C.accent; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(cp.x, cp.y); ctx.lineTo(rp.x, rp.y); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = C.sheet; ctx.beginPath(); ctx.arc(rp.x, rp.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        worldHandles.push({ t: 'objrot', id: o.id, hit: m => Math.hypot(m.x - rp.x, m.y - rp.y) < 12 * k ? 0 : 99, near: m => Math.hypot(m.x - rp.x, m.y - rp.y) / (12 * k) }); } }
  });
  // subjects: body + facing dot
  subjKeys(s).forEach(key => { const sb = s[key], skh = skeleton(key, sb);
    const bq = toC({ x: sb.x, y: skh.top * 0.55, z: sb.z }); if (bq.z < 0.2) return;
    const bp = scr(bq), rr = Math.max(14, (skh.dog ? 0.3 : 0.32 * skh.top / 1.7) * worldV.fp / bq.z);
    worldHandles.push({ t: 'subj', k: key, hit: p => Math.hypot(p.x - bp.x, (p.y - bp.y) * 0.5) < rr ? 50 : 99, near: p => Math.hypot(p.x - bp.x, (p.y - bp.y) * 0.5) / rr });
    const th = sb.face * DEG, fq = toC({ x: sb.x + Math.sin(th) * 0.8, y: 0.01, z: sb.z + Math.cos(th) * 0.8 }), gq = toC({ x: sb.x + Math.sin(th) * 0.28, y: 0.01, z: sb.z + Math.cos(th) * 0.28 }); // from the edge of the body, not through it
    if (fq.z > 0.1 && gq.z > 0.1) { const a = scr(gq), b = scr(fq);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.sheet; ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      worldHandles.push({ t: 'face', k: key, hit: p => Math.hypot(p.x - b.x, p.y - b.y) < 13 * k ? 0 : 99, near: p => Math.hypot(p.x - b.x, p.y - b.y) / (13 * k) }); }
  });
  // the joints only while 동작 is open: otherwise a press on a person moves the person
  if (pane === 'person' && view === 'edit' && (inspX ? inspSecShown('person', 'pose') : paneTabSel.person === 'pose')) drawJointDots(ctx, toC, scr, s, k);
  drawSunAndCompass(ctx, toC, scr);
  // crane: a tap on the arm takes it in hand; then the ring at the tip swings it, the arc booms it, the arrow runs a telescopic arm in and out
  const rev = shotRig(s), cg = isCrane(rev.r) && rev.geo && rev.geo.pivot ? rev.geo : null;
  if (cg) { const a = toC(cg.pivot), b = toC(cg.tip); if (a.z > 0.1 && b.z > 0.1) { const pa = scr(a), pb = scr(b); worldHandles.push({ t: 'arm', hit: p => distSeg(p, pa, pb) < 10 * k ? 40 : 99 }); } }
  const crane = craneOn && cg && cg.hand ? cg : null;
  if (craneOn && !crane) { craneOn = false; setTimeout(syncBars); }
  if (crane) drawCrane(ctx, toC, scr, s, rev.r, crane, k);
  // while focus is being set: the focus plane (solid) and the near / far limits of the depth of field (dashed) on the floor, across the picture's width
  if (inspX ? inspSecShown('cam', 'focus') : (pane === 'cam' && paneTabSel.cam === 'focus')) drawFocusPlanes(ctx, toC, scr, s, SB);
  // camera gizmo: arrows truck / boom / dolly along the camera's floor heading, rings pan / tilt / roll
  const P = SB.P, q0 = toC(P); if (q0.z < 0.2) return;
  const o0 = scr(q0), ppm = worldV.fp / q0.z, Lm = 78 / ppm, cw = ctx.canvas.clientWidth || 1e4, ch = ctx.canvas.clientHeight || 1e4;
  gizmoSpot = { x: o0.x, y: o0.y, r: 96 };
  // the camera itself is a tap target: tapping it shows the move arrows and turn rings, tapping empty floor hides them again
  const free = camMove === 'free' && !crane, top = mode === 'top';
  // its mark (or grab handle) is `core`; round it the drawn body can be pressed as well, as large as it looks (up to 60 px)
  const core = (free && camSel ? 24 : 16) * k, bodyR = Math.max(core, Math.min(60, 0.22 * ppm)), cd = p => Math.hypot(p.x - o0.x, p.y - o0.y);
  worldHandles.push({ t: 'cam', free, core, dist: cd, hit: p => cd(p) < core ? 2 : cd(p) < bodyR ? 45 : 99, near: p => cd(p) / bodyR });
  if (!camSel) { ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(o0.x, o0.y, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(o0.x, o0.y, 3.5, 0, Math.PI * 2); ctx.fill(); return; }
  const axes = free ? [] : [{ id: 'x', v: SB.rh, lab: 'X 트럭' }, { id: 'y', v: UP, lab: 'Y 붐' }, { id: 'z', v: SB.fh, lab: 'Z 달리' }].filter(a => !top || a.id !== 'y');
  const rings = [
    { id: 'pan', R: Lm * 0.95, a: { x: 0, y: 0, z: 1 }, b: { x: 1, y: 0, z: 0 }, th0: SB.yaw * DEG, lab: '팬' },
    { id: 'tilt', R: Lm * 0.72, a: SB.fh, b: UP, th0: SB.pitch * DEG, lab: '틸트' },
    { id: 'roll', R: Lm * 0.5, a: SB.r, b: SB.u, th0: Math.PI / 2, lab: '롤' },
  ];
  rings.filter(rg => !top || rg.id === 'pan').forEach(rg => {
    const pt = th => add(add(P, rg.a, rg.R * Math.cos(th)), rg.b, rg.R * Math.sin(th));
    const pts = []; for (let i = 0; i <= 64; i++) { const th = i / 64 * Math.PI * 2, q = toC(pt(th)); pts.push(q.z > 0.05 ? { ...scr(q), th } : null); }
    const active = wDrag && wDrag.t === 'ring' && wDrag.id === rg.id;
    ctx.beginPath(); pts.forEach((p, i) => { if (!p) return; i && pts[i - 1] ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = C.sheet; ctx.lineWidth = active ? 6 : 4.5; ctx.stroke();
    ctx.strokeStyle = AX[rg.id]; ctx.lineWidth = active ? 3.5 : 2.2; ctx.stroke();
    const kq = toC(pt(rg.th0)); if (kq.z > 0.05) { const kp = scr(kq); ctx.fillStyle = AX[rg.id]; ctx.beginPath(); ctx.arc(kp.x, kp.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 10.5px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(rg.lab, clamp(kp.x, 14, cw - 14), clamp(kp.y - 7, 18, ch - 4)); }
    worldHandles.push({ t: 'ring', id: rg.id, pt, pts, hit: p => { let m = 99; for (let i = 1; i < pts.length; i++) if (pts[i] && pts[i - 1]) m = Math.min(m, distSeg(p, pts[i - 1], pts[i])); return m < 8 * k ? m + 1 : 99; } });
  });
  if (!crane) axes.forEach(ax => {
    const tq = toC(add(P, ax.v, Lm)); if (tq.z < 0.05) return; const tp = scr(tq);
    const active = wDrag && wDrag.t === 'axis' && wDrag.id === ax.id;
    ctx.lineCap = 'round'; ctx.strokeStyle = C.sheet; ctx.fillStyle = C.sheet; ctx.lineWidth = active ? 7 : 6; arrow(ctx, o0.x, o0.y, tp.x, tp.y, 15);
    ctx.strokeStyle = AX[ax.id]; ctx.fillStyle = AX[ax.id]; ctx.lineWidth = active ? 4 : 3; arrow(ctx, o0.x, o0.y, tp.x, tp.y, 12);
    const dx = tp.x - o0.x, dy = tp.y - o0.y, l = Math.hypot(dx, dy) || 1;
    ctx.font = '600 11px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const tw = ctx.measureText(ax.lab).width, lx = clamp(tp.x + dx / l * 18, tw / 2 + 6, cw - tw / 2 - 6), ly = clamp(tp.y + dy / l * 14, 12, ch - 12);
    ctx.fillStyle = C.sheet; ctx.globalAlpha = .85; ctx.fillRect(lx - tw / 2 - 3, ly - 8, tw + 6, 16); ctx.globalAlpha = 1; ctx.fillStyle = AX[ax.id]; ctx.fillText(ax.lab, lx, ly);
    worldHandles.push({ t: 'axis', id: ax.id, v: ax.v, o0, tp, Lm, hit: p => { const d = distSeg(p, o0, tp); return d < 9 * k && Math.hypot(p.x - o0.x, p.y - o0.y) > 8 ? d : 99; } });
  });
  if (free) { // a grab handle on the camera: four arrows on the floor plane's directions, the camera height stays where it is
    const on = wDrag && wDrag.t === 'camfree' && wDrag.moved; ctx.globalAlpha = on ? 1 : .92; ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(o0.x, o0.y, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = C.sheet; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const tx = o0.x + a * 10, ty = o0.y + b * 10; ctx.moveTo(o0.x + a * 3, o0.y + b * 3); ctx.lineTo(tx, ty);
      ctx.moveTo(tx - a * 3.5 + b * 3.5, ty - b * 3.5 + a * 3.5); ctx.lineTo(tx, ty); ctx.lineTo(tx - a * 3.5 - b * 3.5, ty - b * 3.5 - a * 3.5); }); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.font = '600 11px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; const lab = '끌어서 이동', tw = ctx.measureText(lab).width, lx = clamp(o0.x, tw / 2 + 6, cw - tw / 2 - 6), ly = clamp(o0.y + 20, 4, ch - 18);
    ctx.fillStyle = C.sheet; ctx.globalAlpha = .85; ctx.fillRect(lx - tw / 2 - 4, ly - 2, tw + 8, 16); ctx.globalAlpha = 1; ctx.fillStyle = C.accent; ctx.fillText(lab, lx, ly); return; }
  ctx.fillStyle = C.sheet; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(o0.x, o0.y, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
function drawFocusPlanes(ctx, toC, scr, s, SB) { const o = optics(s), g = { x: SB.P.x, y: 0.02, z: SB.P.z }, cosT = Math.max(0.2, Math.cos(s.cam.tilt * DEG));
  const seg = (d, col, w, dash, lab) => { if (!(d > 0) || d > 60) return; const h = d / cosT, half = h * o.tanH, c = add(g, SB.fh, h), a = toC(add(c, SB.rh, -half)), b = toC(add(c, SB.rh, half));
    if (a.z < 0.1 || b.z < 0.1) return; const A = scr(a), B = scr(b); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = '600 11px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(lab, B.x + 4, B.y - 2); ctx.restore(); };
  const fd = o.fd >= 999 ? Infinity : o.fd;
  // the band between near and far, faint, so the plane and the depth of field read as different things
  if (isFinite(o.near) && o.near < 60) { const far = Math.min(isFinite(o.far) ? o.far : 60, 60), pts = [[o.near, -1], [o.near, 1], [far, 1], [far, -1]].map(([d, sg]) => { const h = d / cosT; return toC(add(add(g, SB.fh, h), SB.rh, sg * h * o.tanH)); });
    if (pts.every(q => q.z > 0.1)) { const Q = pts.map(scr); ctx.save(); ctx.fillStyle = 'rgba(139,156,255,.10)'; ctx.beginPath(); Q.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  seg(o.near, 'rgba(139,156,255,.8)', 1.5, [5, 4], `심도 앞 ${fmtM(o.near)}`); if (isFinite(o.far)) seg(o.far, 'rgba(139,156,255,.8)', 1.5, [5, 4], `심도 뒤 ${fmtM(o.far)}`);
  if (isFinite(fd)) seg(fd, '#8B9CFF', 2.5, [], `초점면 ${fmtM(fd)}`); }
function wLocal(e) { const r = $('#world').getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function groundHit(p, V) {
  const d = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.H / 2) / V.fp);
  if (d.y > -1e-4) return null; const t = -V.P.y / d.y; return t > 0 && t < 400 ? add(V.P, d, t) : null;
}
function planeHit(p, V, y) { const d = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.H / 2) / V.fp);
  if (Math.abs(d.y) < 1e-4) return null; const t = (y - V.P.y) / d.y; return t > 0 && t < 400 ? add(V.P, d, t) : null; }
function projW(V, w) { const d = sub3(w, V.P), z = dot(d, V.f); return { x: V.W / 2 + dot(d, V.r) / z * V.fp, y: V.H / 2 - dot(d, V.u) / z * V.fp }; }
let placing = null;
function footprint(o) { const dm = propDims(o), c = Math.cos((o.yaw || 0) * DEG), sn = Math.sin((o.yaw || 0) * DEG), hw = dm.w / 2, hd = dm.d / 2;
  return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([x, z]) => ({ x: o.x + x * c + z * sn, z: o.z - x * sn + z * c })); }
// separating-axis test on two footprints; touching edges are allowed
function overlap(A, B) {
  for (const P of [A, B]) for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], nx = a.z - b.z, nz = b.x - a.x, L = Math.hypot(nx, nz) || 1;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const q of A) { const v = (q.x * nx + q.z * nz) / L; a0 = Math.min(a0, v); a1 = Math.max(a1, v); }
    for (const q of B) { const v = (q.x * nx + q.z * nz) / L; b0 = Math.min(b0, v); b1 = Math.max(b1, v); }
    if (a1 - 0.01 <= b0 || b1 - 0.01 <= a0) return false; }
  return true; }
function placeCheck(o, except) {
  const rm = roomInfo(), fp = footprint(o);
  if (rm && fp.some(q => q.x < rm.x0 - 0.01 || q.x > rm.x1 + 0.01 || q.z < rm.z0 - 0.01 || q.z > rm.z1 + 0.01)) return '방 밖으로 나가요';
  const lies = t => t === 'rug' || PROPS[t].flat; // rugs and road markings lie flat: things stand on them
  if (lies(o.type)) return '';
  for (const q of state.set.props) { if (q.id === except || q.id === o.id || lies(q.type) || (PROPS[o.type].wall && PROPS[q.type].wall)) continue; if (overlap(fp, footprint(q))) return `${josa(PROPS[q.type].name, '과', '와')} 겹쳐요`; }
  return ''; }
// snap to the grid; windows and doors ride along the nearest wall, facing into the room
function snapPlace(o, g) { const rm = roomInfo();
  if (WALLED[o.type]) { let best = null, bd = 0.8; const dp = propDims(o);
    for (const w of state.set.props) { if (w.type !== 'wall') continue; const dw = propDims(w), a = wallAxis(w), dx = g.x - w.x, dz = g.z - w.z, v = -dx * a.z + dz * a.x, lim = dw.w / 2 - dp.w / 2;
      if (lim < 0 || Math.abs(v) >= bd) continue; bd = Math.abs(v); const u = clamp(Math.round((dx * a.x + dz * a.z) / 0.05) * 0.05, -lim, lim); best = { w, u, side: v }; }
    if (best) { const { w, u } = best, a = wallAxis(w); Object.assign(o, { x: +(w.x + a.x * u).toFixed(3), z: +(w.z + a.z * u).toFixed(3), yaw: best.side < 0 ? w.yaw || 0 : ((w.yaw || 0) + 180) % 360 }); return; } }
  if (WALLED[o.type] && rm) { const dm = propDims(o), h = rm.side / 2, lim = v => clamp(Math.round(v / GRID) * GRID, -h + dm.w / 2, h - dm.w / 2), inset = dm.d / 2;
    const dist = { 'z+': rm.z1 - g.z, 'z-': g.z - rm.z0, 'x+': rm.x1 - g.x, 'x-': g.x - rm.x0 }, side = Object.keys(dist).sort((a, b) => Math.abs(dist[a]) - Math.abs(dist[b]))[0];
    if (side === 'z+') Object.assign(o, { z: +(rm.z1 - inset).toFixed(3), x: lim(g.x), yaw: 180 }); else if (side === 'z-') Object.assign(o, { z: +(rm.z0 + inset).toFixed(3), x: lim(g.x), yaw: 0 });
    else if (side === 'x+') Object.assign(o, { x: +(rm.x1 - inset).toFixed(3), z: lim(g.z), yaw: 270 }); else Object.assign(o, { x: +(rm.x0 + inset).toFixed(3), z: lim(g.z), yaw: 90 });
    return; }
  o.x = Math.round(g.x / GRID) * GRID; o.z = Math.round(g.z / GRID) * GRID; }
function startPlace(type, src, copy) {
  if (mode === 'mon') setMode('3d'); if (small()) openPane(null);
  const s = cur(), a = s.A.face * DEG, o = src ? { ...src } : copy ? { ...copy, id: 'P' + Date.now().toString(36), x: copy.x + 0.5, z: copy.z + 0.5 }
    : { id: 'P' + Date.now().toString(36), type, x: s.A.x + Math.sin(a) * 1.6, z: s.A.z + Math.cos(a) * 1.6, yaw: Math.round(((s.A.face + 180) % 360) / 90) * 90 % 360, fin: 'white' };
  placing = { o, src: src ? src.id : null }; snapPlace(o, o); placing.why = placeCheck(o, placing.src); selObj = null;
  if (!src && placing.why) for (let r = 0.5; r < 6 && placing.why; r += 0.5) for (let k = 0; k < 8 && placing.why; k++) { snapPlace(o, { x: s.A.x + Math.sin(k * Math.PI / 4) * r, z: s.A.z + Math.cos(k * Math.PI / 4) * r }); placing.why = placeCheck(o, null); }
  gl && (gl.keys.stat = null); syncSet(); syncBars(); renderWorld();
  toast(coarse.matches ? '바닥을 눌러 위치를 고르고 "놓기"를 누르세요' : '마우스로 위치를 고르고 클릭해서 놓으세요 · R 회전 · Esc 취소'); }
function movePlace(g) { if (!placing || !g) return; snapPlace(placing.o, g); placing.why = placeCheck(placing.o, placing.src); syncBars(); renderWorld(); }
function rotPlace(d) { if (!placing || (WALLED[placing.o.type] && roomInfo())) return; placing.o.yaw = ((placing.o.yaw || 0) + d + 360) % 360; placing.why = placeCheck(placing.o, placing.src); syncBars(); renderWorld(); }
function confirmPlace() { if (!placing) return; if (placing.why) { toast(`${placing.why} · 다른 곳을 골라 주세요`); if (navigator.vibrate) navigator.vibrate(30); return; }
  const o = placing.o, src = placing.src && findObj(placing.src);
  if (src) Object.assign(src, { x: o.x, z: o.z, yaw: o.yaw }); else state.set.props.push(o);
  selObj = { id: src ? src.id : o.id, kind: 'prop' }; placing = null; if (navigator.vibrate) navigator.vibrate(12);
  changed(true, true); syncBars(); toast(`${josa(PROPS[o.type].name, '을', '를')} 놓았어요`); }
function cancelPlaceDrag() { if (wDrag && wDrag.t === 'place') wDrag = null; }
function cancelPlace() { placing = null; gl && (gl.keys.stat = null); syncBars(); changed(false, true); }
function craneToggle(on = !craneOn) {
  const s = cur(); if (on && !craneTake(s)) { toast('지미집이나 크레인을 쓰는 샷에서만 움직일 수 있어요'); return; }
  craneOn = on; if (on) selObj = null; changed(true); syncBars();
}
function syncCrane() {
  const s = cur(), r = s.crane && RIG(s.rig), bar = $('#craneBar'); bar.hidden = !craneOn || !!placing || !isCrane(r); if (bar.hidden) return;
  const [l0, l1] = craneLen(r);
  $('#craneName').textContent = `암 ${fmt(s.crane.len, 1)}m · 붐 ${s.crane.boom > 0 ? '+' : ''}${fmt(s.crane.boom, 0)}°`;
  $('#crLen').hidden = l0 === l1;
  $('#crIn').disabled = s.crane.len <= l0 + 1e-3; $('#crOut').disabled = s.crane.len >= l1 - 1e-3;
  placeCraneBar();
}
// the crane controls sit bottom-centre; where the little monitor in the corner would cover them, they move left of it, or above it when there is no room
// phones: the panel sheet sits over the bottom of the 3D view; how much of the view it covers lifts the small monitor above it
function syncSheetCover() { const app = $('#app'), d = $('#drawer'), st = $('#stage'); if (!app || !d || !st) return;
  const cov = d.hidden || !app.classList.contains('docked') ? 0 : Math.max(0, st.getBoundingClientRect().bottom - d.getBoundingClientRect().top);
  app.style.setProperty('--sheetcov', Math.round(cov) + 'px'); }
if (window.ResizeObserver) { const ro = new ResizeObserver(syncSheetCover); ['#drawer', '#stage'].forEach(q => $(q) && ro.observe($(q))); }
new MutationObserver(syncSheetCover).observe($('#drawer'), { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
new MutationObserver(syncSheetCover).observe($('#app'), { attributes: true, attributeFilter: ['class'] });
addEventListener('resize', syncSheetCover);
function placeCraneBar() { const bar = $('#craneBar'), pip = $('#pip'); if (bar.hidden) return; bar.style.transform = ''; bar.style.bottom = '';
  if (!pip || pip.hidden || !pip.offsetParent) return; const b = bar.getBoundingClientRect(), p = pip.getBoundingClientRect(), st = $('#stage').getBoundingClientRect();
  if (b.right <= p.left - 8 || b.bottom <= p.top) return;
  const shift = b.right - (p.left - 8); if (b.left - shift >= st.left + 8) bar.style.transform = `translateX(calc(-50% - ${Math.ceil(shift)}px))`;
  else bar.style.bottom = Math.ceil(st.bottom - p.top + 8) + 'px'; }
if (window.ResizeObserver) { const ro = new ResizeObserver(() => placeCraneBar()); ['#craneBar', '#pip', '#stage'].forEach(q => $(q) && ro.observe($(q))); }
new MutationObserver(() => placeCraneBar()).observe($('#pip'), { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
$('#craneBar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const s = cur();
  if (b.id === 'crClose') return craneToggle(false);
  if (!craneTake(s)) return; const k = b.dataset.cr; craneMove(s, { [k]: s.crane[k] + +b.dataset.d }); changed(true); });
// floating bars: one while placing, one for the selected object (rotate, move, size, copy, delete)
// wide screens: the drawer is an inspector — picking something opens its settings beside the stage (camera, light, furniture or a person);
// with nothing picked it stays on what was open. Only a change of selection switches it, so a panel you opened yourself stays put.
let inspKey = null;
function autoInspect() { if (!(wide.matches || inspOn()) || view !== 'edit' || placing) return; const key = selObj ? selObj.id : camSel ? 'cam' : ''; if (key === inspKey) return; inspKey = key;
  const want = selObj ? (selObj.kind === 'light' ? 'light' : selObj.kind === 'subj' ? 'person' : 'set') : camSel ? 'cam' : null; if (want && pane !== want) openPane(want); else if (!pane) openPane('cam'); inspSelect(); }
let poseK = 'A', posePart = 'aR', poseSig = '';
function poseVals(o, part) { const r = o.rig || {}, pose = o.pose || 'stand';
  if (!limbPart(part)) return POSE_PARTS[part].rows.map(([k]) => r[k] || 0);
  return (r[part] || (part[0] === 'a' ? rigArm0(pose, part[1]) : rigLeg0(pose, part[1]))).slice(); }
function poseSet(o, part, i, v) { const r = { ...(o.rig || {}) };
  if (limbPart(part)) { const a = poseVals(o, part); a[i] = v; r[part] = a; } else { const k = POSE_PARTS[part].rows[i][0]; if (v) r[k] = v; else delete r[k]; }
  if (Object.keys(r).length) o.rig = r; else delete o.rig; }
function poseClear(o, part) { if (!o.rig) return; const r = { ...o.rig }; if (limbPart(part)) delete r[part]; else POSE_PARTS[part].rows.forEach(([k]) => delete r[k]);
  if (Object.keys(r).length) o.rig = r; else delete o.rig; }
function syncPose() { const box = $('#poseBody'); if (!box || pane !== 'person') return;
  const { s, k, o, c } = poseWho(), dog = c.who === 'dog', pose = o.pose || 'stand', keys = subjKeys(s); if (!POSE_PARTS[posePart]) posePart = 'aR';
  const sig = [s.id, keys.join(''), k, pose, o.expr || '', dog, posePart, RIG_KEYS.map(x => posePartDone(o, x[0] === 'h' || x === 'tw' || x === 'lb' || x === 'sb' ? (x[0] === 'h' ? 'head' : 'torso') : x) ? 1 : 0).join('')].join('|');
  const vals = dog ? [] : poseVals(o, posePart);
  if (sig === poseSig) { box.querySelectorAll('input[data-jk]').forEach(el => { const v = vals[+el.dataset.jk]; if (document.activeElement !== el && +el.value !== v) el.value = v; const out = el.nextElementSibling; if (out) out.textContent = `${Math.round(+el.value)}°`; }); return; }
  poseSig = sig;
  const who = `<div class="lh"><span class="mini">인물</span><div class="seg kr posewho" role="group" aria-label="움직일 인물">${keys.map(x => `<button data-pk="${x}" aria-pressed="${x === k}">${esc(castLabel(x))}</button>`).join('')}</div></div>`;
  const poses = `<div class="lh"><span class="mini">자세</span><div class="seg kr" role="group" aria-label="자세">${Object.entries(POSES).filter(([p]) => !dog || p === 'stand' || p === 'sit').map(([p, v]) => `<button data-ppose="${p}" aria-pressed="${pose === p}">${v.name}</button>`).join('')}</div></div>`;
  if (dog) { box.innerHTML = who + poses + '<p class="sum">강아지는 자세만 고를 수 있어요.</p>'; return; }
  const face = `<div class="lh"><span class="mini">표정</span><div class="seg kr" role="group" aria-label="표정">${Object.entries(EXPRS).map(([x, n]) => `<button data-pexpr="${x}" aria-pressed="${(o.expr || 'smile') === x}">${n}</button>`).join('')}</div></div>`;
  const P = POSE_PARTS[posePart], map = `<div class="bodymap" role="group" aria-label="움직일 부위">
      <svg viewBox="0 0 100 160" aria-hidden="true"><ellipse cx="50" cy="15" rx="9" ry="11"/><path d="M50 27v6M33 36h34l-4 28H37zM39 66h22l3 16H36zM34 38l-9 24-3 22M66 38l9 24 3 22M43 82l-3 34-1 34M57 82l3 34 1 34"/></svg>
      ${Object.keys(POSE_PARTS).map(p => `<button type="button" class="jdot${posePartDone(o, p) ? ' set' : ''}" data-part="${p}" aria-pressed="${posePart === p}" aria-label="${POSE_PARTS[p].name}" style="left:${POSE_MAP[p][0]}%;top:${POSE_MAP[p][1]}%"></button>`).join('')}</div>`;
  const rows = P.rows.map(([, lab, min, max], i) => `<div class="lh"><span class="mini">${lab}</span><input type="range" data-jk="${i}" min="${min}" max="${max}" step="1" value="${vals[i]}" aria-label="${P.name} ${lab}" data-plain><output>${Math.round(vals[i])}°</output></div>`).join('');
  box.innerHTML = who + `<div class="jgrid">${map}<div class="jside"><div class="jhead"><b>${P.name}</b><button class="btn sm ghost" data-pclear ${posePartDone(o, posePart) ? '' : 'disabled'}>되돌리기</button></div>${rows}</div></div>` + poses + face
    + `<div class="jfoot"><button class="btn sm ghost" data-pclearall ${rigOf(o) ? '' : 'disabled'}>모든 관절 되돌리기</button></div>`; }
$('#poseBody').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const { o } = poseWho();
  if (b.dataset.pk) { poseK = b.dataset.pk; selObj = { id: 'SUBJ_' + poseK, kind: 'subj', k: poseK }; syncBars(); renderAll(); return; }
  if (b.dataset.part) { posePart = b.dataset.part; poseSig = ''; syncPose(); renderWorld(); return; }
  if (b.dataset.ppose) { setPose(o, b.dataset.ppose); changed(true, true); return; }
  if (b.dataset.pexpr) { if (b.dataset.pexpr === 'smile') delete o.expr; else o.expr = b.dataset.pexpr; changed(true, true); return; }
  if ('pclear' in b.dataset) { poseClear(o, posePart); changed(true, true); return; }
  if ('pclearall' in b.dataset) { delete o.rig; changed(true, true); } });
$('#poseBody').addEventListener('input', e => { const el = e.target.closest('input[data-jk]'); if (!el) return; const { o } = poseWho();
  poseSet(o, posePart, +el.dataset.jk, Math.round(+el.value)); el.nextElementSibling.textContent = `${Math.round(+el.value)}°`; changed(false); });
$('#poseBody').addEventListener('change', e => { if (e.target.closest('input[data-jk]')) changed(true); });
function syncBars() { autoInspect(); syncCrane(); syncPalette(); syncInspTarget(); syncCtools();
  const pb = $('#placeBar'), ob = $('#objBar'), cb = $('#camBar'), mk = mvSubj(); pb.hidden = !placing; if (build.on) { selObj = null; } cb.hidden = !!placing || build.on || craneOn || mode === 'mon' || !!mk || (small() && isPro() && !camSel);
  // 간편 on a phone: a chosen person shows one bar; the poses and the joystick open from it (자세 / 움직이기), one at a time
  const lite = document.documentElement.classList.contains('lite') || (small() && isPro()), sid = selObj && selObj.id; if (sid !== liteSel) { liteSel = sid; litePose = liteWalk = liteExpr = false; }
  const lite1 = document.documentElement.classList.contains('lite'); // 간편 phone: 자세 and 표정 are two buttons, each with its own row
  $('#movePad').hidden = !(mode === 'mon' || (mk && (!lite || liteWalk))) || view !== 'edit'; $('#movePad').classList.toggle('subj', !!mk);
  if (placing) { $('#placeName').textContent = PROPS[placing.o.type].name; const st = $('#placeStat'); st.textContent = placing.why || '놓을 수 있어요'; st.className = 'pstat ' + (placing.why ? 'bad' : 'ok');
    $('#pOk').disabled = !!placing.why; $('#pRotL').disabled = $('#pRotR').disabled = !!(WALLED[placing.o.type] && roomInfo()); }
  const o = !placing && selObj && findObj(selObj.id), sun = selObj && selObj.id === 'SUN'; ob.hidden = !o || mode === 'mon' || (sun && !state.set.sun.on); 
  ob.toggleAttribute('data-sun', !!sun);
  if (!ob.hidden) { const isP = selObj.kind === 'prop', isS = selObj.kind === 'subj';
    $('#objName').textContent = sun ? '햇빛' : isS ? castLabel(selObj.k) : isP ? PROPS[o.type].name : lightLabel(o);
    document.querySelectorAll('#objBar [data-p]').forEach(b => b.hidden = !isP && !(isS && (b.id === 'oRotL' || b.id === 'oRotR')));
    document.querySelectorAll('#objBar [data-sj]').forEach(b => b.hidden = !isS || (b.classList.contains('objlite') && !lite)); $('#oPose').setAttribute('aria-pressed', String(litePose)); $('#oExpr').hidden = !isS || !lite1 || castOf(selObj.k).who === 'dog'; $('#oExpr').setAttribute('aria-pressed', String(liteExpr)); if (lite1) $('#oWalk').hidden = true; $('#oEdit').hidden = lite1 && isS; $('#oRotT').textContent = isS ? '방향' : '돌리기'; $('#oWalk').setAttribute('aria-pressed', String(liteWalk)); if (isS) { const dog = castOf(selObj.k).who === 'dog';
      $('#poseBar').hidden = pane === 'person' || (lite && !litePose && !liteExpr);
      $('#poseBar').innerHTML = (liteExpr ? '' : Object.entries(POSES).filter(([p]) => !dog || p === 'stand' || p === 'sit').map(([p, v]) => `<button data-pose="${p}" aria-pressed="${(o.pose || 'stand') === p}">${v.name}</button>`).join('') + (rigCan(o) ? `<button data-rig>관절${rigOf(o) ? ' •' : ''}</button>` : ''))
        + (dog || (lite1 && !liteExpr) ? '' : (liteExpr ? '' : '<i class="psep" aria-hidden="true"></i>') + Object.entries(EXPRS).map(([x, n]) => `<button data-expr="${x}" aria-pressed="${(o.expr || 'smile') === x}" title="표정">${n}</button>`).join('')); }
    $('#oEdit .lab').textContent = isP ? '크기' : '설정'; $('#oDel .lab').textContent = sun ? '끄기' : isS ? '빼기' : '삭제'; $('#oDel').hidden = isS && selObj.k === 'A';
    $('#oRotL').disabled = $('#oRotR').disabled = !!(isP && WALLED[o.type] && roomInfo()); ob.style.bottom = $('#app').classList.contains('vpm') ? '' : (cb.offsetHeight + 22) + 'px'; } // three views place it by the pane (app.css)
  // on a phone the person's joystick sits just above the object bar (and its pose row), never on top of them
  const mp = $('#movePad'); mp.style.bottom = small() && mk && !mp.hidden && !ob.hidden && !$('#app').classList.contains('vpm') ? (ob.offsetHeight + (parseFloat(ob.style.bottom) || 12) + 8) + 'px' : '';
  $('#pip').classList.toggle('dim', !pb.hidden || build.on || (small() && !ob.hidden)); }
$('#pRotL').onclick = () => rotPlace(-90); $('#pRotR').onclick = () => rotPlace(90); $('#pOk').onclick = confirmPlace; $('#pCancel').onclick = cancelPlace;
$('#oRotL').onclick = () => rotObj(-90); $('#oRotR').onclick = () => rotObj(90);
$('#oMove').onclick = () => { const o = selObj && findObj(selObj.id); if (o) startPlace(o.type, o); };
$('#oDup').onclick = () => { const o = selObj && findObj(selObj.id); if (o) startPlace(o.type, null, o); };
$('#oEdit').onclick = () => selObj && openPane(selObj.kind === 'prop' ? 'set' : selObj.kind === 'subj' ? 'shot' : 'light');
$('#poseBar').addEventListener('click', e => { const o = selObj && findObj(selObj.id); if (!o) return; if (e.target.closest('[data-rig]')) { poseK = selObj.k; openPane('person'); paneTab('person', 'pose'); return; }
  const x = e.target.closest('[data-expr]'); if (x) { if (x.dataset.expr === 'smile') delete o.expr; else o.expr = x.dataset.expr; changed(true, true); return; }
  const b = e.target.closest('[data-pose]'); if (!b) return; setPose(o, b.dataset.pose); changed(true, true); });
$('#oDel').onclick = () => { if (!selObj) return; if (selObj.kind === 'subj') { const k = selObj.k; selObj = null; toggleSub(k); syncBars(); return; } if (selObj.id === 'SUN') state.set.sun.on = false; else { const arr = selObj.kind === 'light' ? shotLights() : state.set.props, o = findObj(selObj.id), i = o ? arr.indexOf(o) : -1; if (i >= 0) arr.splice(i, 1); }
  selObj = null; changed(true, true); syncBars(); };
let liteSel = null, litePose = false, liteWalk = false, liteExpr = false;
$('#oPose').onclick = () => { litePose = !litePose; if (litePose) liteWalk = liteExpr = false; syncBars(); };
$('#oExpr').onclick = () => { liteExpr = !liteExpr; if (liteExpr) litePose = liteWalk = false; syncBars(); };
$('#oWalk').onclick = () => { liteWalk = !liteWalk; if (liteWalk) litePose = false; syncBars(); };
$('#oClose').onclick = () => { selObj = null; syncSet(); syncBars(); renderWorld(); };
// AC-style floor tiles and the footprint while placing or dragging a piece
function drawPlaceGrid(ctx, toC, scr, o, bad) {
  const seg = (a, b) => { const q1 = toC(a), q2 = toC(b); if (q1.z < 0.05 || q2.z < 0.05) return; const p1 = scr(q1), p2 = scr(q2); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); };
  const cx = Math.round(o.x / 0.5) * 0.5, cz = Math.round(o.z / 0.5) * 0.5, R = 3;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = -R; i <= R + 1e-6; i += 0.5) { const w = Math.sqrt(Math.max(0, R * R - i * i)); seg({ x: cx + i, y: 0.004, z: cz - w }, { x: cx + i, y: 0.004, z: cz + w }); seg({ x: cx - w, y: 0.004, z: cz + i }, { x: cx + w, y: 0.004, z: cz + i }); }
  ctx.stroke();
  const fp = footprint(o).map(q => toC({ x: q.x, y: 0.01, z: q.z }));
  if (fp.every(q => q.z > 0.05)) { const pts = fp.map(scr); ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath();
    ctx.fillStyle = bad ? 'rgba(229,72,58,.32)' : 'rgba(39,201,128,.28)'; ctx.fill(); ctx.strokeStyle = bad ? '#E5483A' : '#27C980'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore(); }
// the sun as a handle in the sky (drag sideways to change the time) and a compass
function drawSunAndCompass(ctx, toC, scr) {
  const sn = state.set.sun, W = worldV.W, nDir = dirFrom(sn.north || 0, 0), T = { x: viewer.tx, y: 0, z: viewer.tz };
  const q0 = toC(T), q1 = toC(add(T, nDir, 1)), quiet = document.documentElement.classList.contains('lite') && !sn.on; // 간편 on a phone: north matters only for the sun
  if (!quiet && q0.z > 0.05 && q1.z > 0.05) { const a = scr(q0), b = scr(q1), ang = Math.atan2(b.y - a.y, b.x - a.x), cx = 34, cy = mode === 'top' ? 82 : 82;
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = 'rgba(17,21,27,.55)'; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill(); ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = '#E5483A'; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.fill();
    ctx.rotate(-(ang + Math.PI / 2)); ctx.fillStyle = '#fff'; ctx.font = '700 9px "Pretendard Variable", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', Math.cos(ang) * 27 , Math.sin(ang) * 27); ctx.restore(); }
  if (!sn.on) return;
  const se = sunEnv(sn), up = se.el > 0, d = dirFrom(se.az, Math.max(se.el, -4)), Rr = clamp(viewer.dist * 0.42, 2.5, 22), Ps = add(T, d, Rr), qs = toC(Ps);
  if (qs.z < 0.2) return; const ps = scr(qs), r = 13 * pad(), sel = selObj && selObj.id === 'SUN';
  ctx.save(); ctx.strokeStyle = up ? 'rgba(255,200,90,.7)' : 'rgba(160,170,190,.6)'; ctx.setLineDash([4, 5]); ctx.lineWidth = 1.5; ctx.beginPath(); const qt = toC(T); if (qt.z > 0.05) { const pt = scr(qt); ctx.moveTo(pt.x, pt.y); ctx.lineTo(ps.x, ps.y); } ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = up ? '#FFC24A' : '#9AA5B8'; ctx.lineWidth = 2.2; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.moveTo(ps.x + Math.cos(a) * (r + 3), ps.y + Math.sin(a) * (r + 3)); ctx.lineTo(ps.x + Math.cos(a) * (r + 8), ps.y + Math.sin(a) * (r + 8)); } ctx.stroke();
  ctx.fillStyle = up ? '#FFC24A' : '#9AA5B8'; ctx.beginPath(); ctx.arc(ps.x, ps.y, r, 0, Math.PI * 2); ctx.fill(); if (sel) { ctx.strokeStyle = C.accent; ctx.lineWidth = 3; ctx.stroke(); }
  if (sel) { const t = `${hhmm(sn.hour)} · ${up ? '고도 ' + fmt(se.el, 0) + '°' : '해 짐'}`; ctx.font = '600 11px "Pretendard Variable", sans-serif'; const tw = ctx.measureText(t).width;
  ctx.fillStyle = 'rgba(17,21,27,.7)'; ctx.fillRect(ps.x - tw / 2 - 6, ps.y + r + 10, tw + 12, 18); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, ps.x, ps.y + r + 19); } ctx.restore();
  worldHandles.push({ t: 'sun', hit: m => Math.hypot(m.x - ps.x, m.y - ps.y) < r + 10 ? 0.5 : 99 }); }
let twoMode = (() => { try { return localStorage.getItem('framecontis.two') || 'dolly'; } catch (e) { return 'dolly'; } })();
// judged from each finger's own movement: same direction = drag, opposite with the gap changing = pinch, opposite with the gap kept = twist (ignored)
function twoLock(g, a, b, allowPan) {
  const t = twoState(a, b), dd = t.d - g.d0, dc = { x: t.c.x - g.c0.x, y: t.c.y - g.c0.y };
  if (!g.lock) { g.a0 = g.a0 || a; g.b0 = g.b0 || b;
    const da = { x: a.x - g.a0.x, y: a.y - g.a0.y }, db = { x: b.x - g.b0.x, y: b.y - g.b0.y }, la = Math.hypot(da.x, da.y), lb = Math.hypot(db.x, db.y);
    if (la > GEST_LOCK / 2 && lb > GEST_LOCK / 2) { const cos = (da.x * db.x + da.y * db.y) / (la * lb);
      if (cos > 0.5) g.lock = allowPan ? 'pan' : Math.abs(dc.y) >= Math.abs(dc.x) ? 'dolly' : 'none';
      else if (cos < -0.3) g.lock = Math.abs(dd) > (la + lb) * 0.35 ? 'pinch' : 'none'; }
    else if (Math.max(la, lb) > GEST_LOCK * 2 && Math.min(la, lb) < 4) g.lock = Math.abs(dd) > Math.max(la, lb) * 0.5 ? 'pinch' : 'none'; // one finger held still
    if (g.lock === 'dolly' || g.lock === 'pan') { g.c0 = { x: g.c0.x, y: g.c0.y }; } }
  return { ...t, dd, dc, lock: g.lock };
}
// move the camera along its floor heading: up = forward. Finer near the subject; stops 0.3 m short of anyone in the way
function dollyFrom(s, cam0, px) {
  const p0 = cam0.pan * DEG, fh = { x: Math.sin(p0), z: Math.cos(p0) }, tg = s[afKey(s)], d0 = Math.hypot(tg.x - cam0.x, tg.z - cam0.z);
  const want = px * clamp(d0 * 0.004, 0.0015, 0.05), at = m => ({ x: cam0.x + fh.x * m, z: cam0.z + fh.z * m });
  // the first point along the path that comes within 0.3 m of a person (anyone already that close is ignored)
  let m = want; const sg = Math.sign(want) || 1;
  for (const k of subjKeys(s)) { const rx = s[k].x - cam0.x, rz = s[k].z - cam0.z, r2 = rx * rx + rz * rz, t = (rx * fh.x + rz * fh.z) * sg, p2 = r2 - t * t;
    if (r2 < 0.09 || t <= 0 || p2 >= 0.09) continue; const enter = t - Math.sqrt(0.09 - p2); if (enter < Math.abs(m)) m = sg * Math.max(0, enter); }
  const q = at(m); s.cam.x = +q.x.toFixed(3); s.cam.z = +q.z.toFixed(3); return Math.abs(m - want) > 1e-3;
}
wcv.addEventListener('contextmenu', e => e.preventDefault());
wcv.addEventListener('pointerdown', e => {
  capture(wcv, e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()], t = twoState(a, b); if (placing) cancelPlaceDrag(); wDrag = { t: 'two', d0: t.d, c0: t.c, a0: a, b0: b, v0: { ...viewer }, V: worldV, cam0: { ...cur().cam }, lock: null }; return; }
  if (ptrs.size > 2) return;
  if (tape.on && mode === 'top') { const g = groundHit(wLocal(e), worldV); if (g) { tape.a = g; tape.b = g; wDrag = { t: 'tape' }; renderWorld(); return; } }
  if (build.on && e.button === 0 && !e.shiftKey) { const p = wLocal(e); build.hover = buildSnap(groundHit(p, worldV)); wDrag = { t: 'build', p, base: { x: e.clientX, y: e.clientY }, down: { x: e.clientX, y: e.clientY }, v0: { ...viewer }, V: worldV }; renderWorld(); return; }
  if (placing && e.button !== 2 && !e.shiftKey) { movePlace(groundHit(wLocal(e), worldV)); wDrag = { t: 'place', down: { x: e.clientX, y: e.clientY }, V: worldV }; return; }
  const p = wLocal(e), s = cur();
  let best = null, bd = 98; worldHandles.forEach(h => { const d = h.hit(p); if (d < bd) { bd = d; best = h; } });
  // bodies, the camera, props, lights and the facing knobs: the one nearest the press wins (the old ranking only breaks a dead heat),
  // so a knob lying over someone else's body no longer steals a press aimed at that body or at the camera
  if (best && best.near) { let bn = 9; worldHandles.forEach(h => { if (!h.near || h.hit(p) >= 98) return; const n = h.near(p) + h.hit(p) * 0.002; if (n < bn) { bn = n; best = h; bd = h.hit(p); } }); }
  // the camera's own mark, and its arrows and rings while it is picked, are drawn over everything: a person, a light or a knob behind them never takes the press
  { const c = worldHandles.find(h => h.t === 'cam'), giz = camSel && worldHandles.filter(h => h.t === 'axis' || h.t === 'ring').map(h => ({ h, d: h.hit(p) })).filter(q => q.d < 98).sort((a, b) => a.d - b.d)[0];
    if (best && (best.near || best.t === 'sun')) { if (c && c.dist(p) < c.core) { best = c; bd = 2; } else if (giz) { best = giz.h; bd = giz.d; } } }
  // top view: tapping another shot's numbered camera jumps to that shot (unless a handle of this shot is right there)
  if (mode === 'top' && (!best || bd > 12)) { const h = setupHits.find(q => Math.hypot(q.x - p.x, q.y - p.y) < 14 * pad()); if (h) { select(state.shots.findIndex(x => x.id === h.id)); return; } }
  const V = worldV, base = { x: e.clientX, y: e.clientY };
  if (best && best.t === 'axis') { const sa = { x: best.tp.x - best.o0.x, y: best.tp.y - best.o0.y }, len = Math.hypot(sa.x, sa.y);
    if (len < 6) return; wDrag = { t: 'axis', id: best.id, v: best.v, base, unit: { x: sa.x / len, y: sa.y / len }, ppm: len / best.Lm, cam0: { ...s.cam } }; }
  else if (best && best.t === 'ring') { let bi = 0, bdd = 1e9; best.pts.forEach((q, i) => { if (q) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bdd) { bdd = d; bi = i; } } });
    const th = best.pts[bi].th, a = projW(V, best.pt(th)), b = projW(V, best.pt(th + 0.02)), tg = { x: (b.x - a.x) / 0.02, y: (b.y - a.y) / 0.02 };
    wDrag = { t: 'ring', id: best.id, base, tg, tl2: Math.max(400, tg.x * tg.x + tg.y * tg.y), cam0: { ...s.cam } }; }
  else if (best && best.t === 'cring') { let bi = 0, bdd = 1e9; best.pts.forEach((q, i) => { if (q) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bdd) { bdd = d; bi = i; } } });
    const th = best.pts[bi].th, a = projW(V, best.pt(th)), b = projW(V, best.pt(th + 0.02)), tg = { x: (b.x - a.x) / 0.02, y: (b.y - a.y) / 0.02 };
    wDrag = { t: 'cring', id: best.id, base, tg, tl2: Math.max(400, tg.x * tg.x + tg.y * tg.y), cr0: { ...s.crane } }; }
  else if (best && best.t === 'clen') { const sa = { x: best.tp.x - best.o0.x, y: best.tp.y - best.o0.y }, len = Math.hypot(sa.x, sa.y);
    if (len < 6) return; wDrag = { t: 'clen', id: 'len', base, unit: { x: sa.x / len, y: sa.y / len }, ppm: len / best.Lm, cr0: { ...s.crane } }; }
  else if (best && best.t === 'arm') wDrag = { t: 'arm', base, v0: { ...viewer }, V };
  else if (best && best.t === 'cam' && best.free) { const h = planeHit(p, V, s.cam.y);
    // a camera that was looking at the person in focus keeps looking at them while it is carried (no second trip to 바라보기)
    const ak = afKey(s), at = aimPoint(s, ak), la = at && lookAngles(s.cam, at), keepAim = la && Math.abs(wrap180(la.pan - s.cam.pan)) < 6 && Math.abs(la.tilt - s.cam.tilt) < 6 ? ak : null;
    wDrag = { t: 'camfree', base, V, y: s.cam.y, keepAim, off: h ? { x: s.cam.x - h.x, z: s.cam.z - h.z } : { x: 0, z: 0 } }; }
  else if (best && best.t === 'cam') wDrag = { t: 'camtap', base, v0: { ...viewer }, V };
  else if (best && best.t === 'subj') { const g = groundHit(p, V), sb = s[best.k]; wDrag = { t: 'subj', k: best.k, V, off: g ? { x: sb.x - g.x, z: sb.z - g.z } : { x: 0, z: 0 } }; }
  else if (best && best.t === 'face') wDrag = { t: 'face', k: best.k, V };
  else if (best && best.t === 'joint') { const sb = s[best.k], th = sb.face * DEG, a = projW(V, best.w), b = projW(V, { x: best.w.x + Math.cos(th) * 0.1, y: best.w.y, z: best.w.z - Math.sin(th) * 0.1 });
    posePart = best.part; poseSig = ''; wDrag = { t: 'joint', k: best.k, part: best.part, j: best.j, w0: best.w, base, V, side: Math.sign(b.x - a.x) || 1, v0: poseVals(sb, best.part) }; syncPose(); }
  else if (best && (best.t === 'light' || best.t === 'obj')) { const o = findObj(best.id), g = groundHit(p, V);
    selObj = { id: best.id, kind: best.t === 'light' ? 'light' : 'prop' }; syncSet();
    wDrag = { t: 'objmove', id: best.id, V, off: g ? { x: o.x - g.x, z: o.z - g.z } : { x: 0, z: 0 } }; }
  else if (best && best.t === 'objrot') wDrag = { t: 'objrot', id: best.id, V };
  else if (best && best.t === 'sun') { selObj = { id: 'SUN', kind: 'light' }; syncSet(); wDrag = { t: 'sun', base, h0: state.set.sun.hour }; }
  else wDrag = { t: (e.button === 2 || e.shiftKey || mode === 'top') ? 'pan' : 'orbit', base, v0: { ...viewer }, V };
  wDrag.down = base;
  wcv.classList.add('grabbing'); renderWorld();
});
wcv.addEventListener('pointermove', e => {
  if (!wDrag) { if (build.on && e.pointerType === 'mouse') { build.hover = buildSnap(groundHit(wLocal(e), worldV)); syncBuild(); renderWorld(); return; }
    if (placing && e.pointerType === 'mouse') { movePlace(groundHit(wLocal(e), worldV)); return; } if (e.pointerType === 'mouse') { const p = wLocal(e); wcv.style.cursor = worldHandles.some(h => h.hit(p) < 98) ? 'pointer' : mode === 'top' ? 'move' : 'grab'; } return; }
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (wDrag.t === 'tape') { const g = groundHit(wLocal(e), worldV); if (g) { tape.b = g; renderWorld(); } return; }
  const s = cur(), p = wLocal(e);
  if (wDrag.t === 'two') { if (ptrs.size < 2) return; const [a, b] = [...ptrs.values()], V = wDrag.V, g = twoLock(wDrag, a, b, twoMode === 'pan');
    if (g.lock === 'pinch') { viewer.dist = clamp(wDrag.v0.dist * wDrag.d0 / Math.max(10, g.d), 1.2, 160); renderWorld(); }
    else if (g.lock === 'pan') { const k = viewer.dist / V.fp; viewer.tx = wDrag.v0.tx - V.rh.x * g.dc.x * k + V.fh.x * g.dc.y * k; viewer.tz = wDrag.v0.tz - V.rh.z * g.dc.x * k + V.fh.z * g.dc.y * k; renderWorld(); }
    else if (g.lock === 'dolly') { const s = cur(); if (dollyFrom(s, wDrag.cam0, -g.dc.y) && !wDrag.stopped) { wDrag.stopped = true; toast('피사체 앞 30cm에서 멈췄어요'); } wDrag.moved = true; changed(false); }
    return; }
  if (wDrag.down && Math.hypot(e.clientX - wDrag.down.x, e.clientY - wDrag.down.y) > 5) wDrag.moved = true;
  if (wDrag.t === 'place') { if (wDrag.moved) movePlace(groundHit(p, wDrag.V)); return; }
  if (!wDrag.moved) return;
  if (wDrag.t === 'sun') { state.set.sun.hour = +clamp(wDrag.h0 + (e.clientX - wDrag.base.x) * 0.012, 4, 21).toFixed(3); changed(false); return; }
  const dx = wDrag.base ? e.clientX - wDrag.base.x : 0, dy = wDrag.base ? e.clientY - wDrag.base.y : 0;
  if (wDrag.t === 'build') { wDrag.t = mode === 'top' ? 'pan' : 'orbit'; build.hover = null; }
  if (wDrag.t === 'arm' || wDrag.t === 'camtap') wDrag.t = 'orbit'; // dragging the arm turns the view; a tap takes the crane in hand
  if (wDrag.t === 'cring') { const dth = (dx * wDrag.tg.x + dy * wDrag.tg.y) / wDrag.tl2 / DEG; craneMove(s, { [wDrag.id]: wDrag.cr0[wDrag.id] + dth }); changed(false); return; }
  if (wDrag.t === 'clen') { craneMove(s, { len: wDrag.cr0.len + (dx * wDrag.unit.x + dy * wDrag.unit.y) / wDrag.ppm }); changed(false); return; }
  if (wDrag.t === 'orbit') { viewer.az = wDrag.v0.az - dx * 0.4; viewer.el = clamp(wDrag.v0.el + dy * 0.3, -8, 89); renderWorld(); return; }
  if (wDrag.t === 'pan') { const V = wDrag.V, k = viewer.dist / V.fp; viewer.tx = wDrag.v0.tx - V.rh.x * dx * k + V.fh.x * dy * k; viewer.tz = wDrag.v0.tz - V.rh.z * dx * k + V.fh.z * dy * k; renderWorld(); return; }
  if (wDrag.t === 'camfree') { const h = planeHit(p, wDrag.V, wDrag.y); if (h) { if (!camSel) { camSel = true; selObj = null; } s.cam.x = +(h.x + wDrag.off.x).toFixed(3); s.cam.z = +(h.z + wDrag.off.z).toFixed(3);
    if (wDrag.keepAim) { const at = aimPoint(s, wDrag.keepAim), la = at && lookAngles(s.cam, at); if (la && Math.hypot(at.x - s.cam.x, at.z - s.cam.z) > 0.3) { s.cam.pan = +la.pan.toFixed(2); s.cam.tilt = +la.tilt.toFixed(2); } } } }
  if (wDrag.t === 'axis') { const m = (dx * wDrag.unit.x + dy * wDrag.unit.y) / wDrag.ppm, c0 = wDrag.cam0;
    s.cam.x = +(c0.x + wDrag.v.x * m).toFixed(3); s.cam.y = +clamp(c0.y + wDrag.v.y * m, 0.05, 40).toFixed(3); s.cam.z = +(c0.z + wDrag.v.z * m).toFixed(3); }
  if (wDrag.t === 'ring') { const dth = (dx * wDrag.tg.x + dy * wDrag.tg.y) / wDrag.tl2 / DEG;
    if (wDrag.id === 'pan') { let v = wrap180(wDrag.cam0.pan + dth); const n = Math.round(v / 45) * 45; if (Math.abs(v - n) < 2.5) v = n; s.cam.pan = +v.toFixed(2); }
    else if (wDrag.id === 'tilt') { let v = clamp(wDrag.cam0.tilt + dth, -90, 90); if (Math.abs(v) < 1.5) v = 0; s.cam.tilt = +v.toFixed(2); }
    else { let v = clamp(wDrag.cam0.roll + dth, -45, 45); if (Math.abs(v) < 1.5) v = 0; s.cam.roll = +v.toFixed(1); } }
  if (wDrag.t === 'objmove') { const g = groundHit(p, wDrag.V), o = findObj(wDrag.id); if (g && o) { const tgt = { x: g.x + wDrag.off.x, z: g.z + wDrag.off.z };
    if (selObj && selObj.kind === 'prop') { const c = { ...o }; snapPlace(c, tgt); wDrag.ghost = c; wDrag.why = placeCheck(c, o.id); if (!wDrag.why) Object.assign(o, { x: c.x, z: c.z, yaw: c.yaw }); }
    else { o.x = +tgt.x.toFixed(2); o.z = +tgt.z.toFixed(2); } } }
  if (wDrag.t === 'objrot') { const g = groundHit(p, wDrag.V), o = findObj(wDrag.id); if (g && o && !(WALLED[o.type] && roomInfo())) { const y0 = o.yaw; const a = Math.atan2(g.x - o.x, g.z - o.z) / DEG; o.yaw = Math.round(((Math.round(a / 15) * 15) + 360) % 360); if (placeCheck(o, o.id)) o.yaw = y0; } }
  if (wDrag.t === 'subj') { const g = groundHit(p, wDrag.V); if (g) { s[wDrag.k].x = +(g.x + wDrag.off.x).toFixed(2); s[wDrag.k].z = +(g.z + wDrag.off.z).toFixed(2); } }
  if (wDrag.t === 'joint') { jointDrag(s, wDrag, p, e); changed(false); return; }
  if (wDrag.t === 'face') { const g = groundHit(p, wDrag.V), sb = s[wDrag.k]; if (g) { let a = (Math.atan2(g.x - sb.x, g.z - sb.z) / DEG + 360) % 360; const n = Math.round(a / 45) * 45; if (Math.abs(a - n) < 5) a = n % 360; sb.face = Math.round(a); } }
  changed(false);
});
function jointDrag(s, d, p, e) { const sb = s[d.k]; if (!sb) return; const part = d.part, dx = e.clientX - d.base.x, dy = e.clientY - d.base.y, rows = POSE_PARTS[part].rows;
  const put = (i, v) => poseSet(sb, part, i, Math.round(clamp(v, rows[i][2], rows[i][3])));
  if (!limbPart(part)) { put(0, d.v0[0] + dx * 0.4 * d.side); put(1, d.v0[1] + (part === 'head' ? -dy : dy) * 0.4); return; }
  // a hand or a foot follows the pointer on the plane through where it was, facing the view
  const V = d.V, ray = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.H / 2) / V.fp), den = dot(ray, V.f); if (Math.abs(den) < 1e-6) return;
  const t = dot(sub3(d.w0, V.P), V.f) / den; if (!(t > 0)) return; const w = add(V.P, ray, t), th = sb.face * DEG, fw = { x: Math.sin(th), z: Math.cos(th) }, rg = { x: Math.cos(th), z: -Math.sin(th) };
  const ex = w.x - sb.x, ez = w.z - sb.z, T = [ex * rg.x + ez * rg.z, w.y, ex * fw.x + ez * fw.z], sk = skeleton(d.k, sb);
  const v = rigReach(sk.J, sb.pose || 'stand', sb.rig || {}, part[0], part[1], T); v.forEach((x, i) => put(i, x)); }
// a tap on a person, a light or a piece of furniture turns an open panel to it (the closed panel stays closed; a drag only moves)
function followPane(p) { if (!pane || pane === p || small()) return; const t = { person: 'cast', light: 'placed', set: 'props' }[p]; openPane(p); if (t) paneTab(p, t); }
wcv.addEventListener('pointerup', endW); wcv.addEventListener('pointercancel', endW);
wcv.addEventListener('wheel', e => { e.preventDefault(); viewer.dist = clamp(viewer.dist * Math.exp(e.deltaY * 0.0012), 1.2, 160); renderWorld(); }, { passive: false });
function framePts(s, withLights) {
  const pts = [{ x: s.cam.x, y: s.cam.y, z: s.cam.z }]; subjKeys(s).forEach(k => pts.push({ x: s[k].x, y: 1, z: s[k].z }));
  if (withLights) shotLights(s).forEach(l => { if (Math.hypot(l.x - s.A.x, l.z - s.A.z) < 12) pts.push({ x: l.x, y: l.y, z: l.z }); });
  const c = pts.reduce((m, p) => ({ x: m.x + p.x / pts.length, y: m.y + p.y / pts.length, z: m.z + p.z / pts.length }), { x: 0, y: 0, z: 0 });
  return { c, r: Math.max(...pts.map(p => Math.hypot(p.x - c.x, p.z - c.z))), r3: Math.max(...pts.map(p => Math.hypot(p.x - c.x, p.y - c.y, p.z - c.z))) };
}
// fly the viewer to a new framing instead of cutting to it
let tw = 0;
function tweenViewer(to, ms = 460) {
  cancelAnimationFrame(tw); if (matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 0;
  const from = { ...viewer }, da = ((to.az - from.az) % 360 + 540) % 360 - 180, t0 = performance.now();
  const step = now => { const t = ms ? Math.min(1, (now - t0) / ms) : 1, e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    for (const k of ['tx', 'ty', 'tz', 'el', 'dist', 'fov']) viewer[k] = from[k] + (to[k] - from[k]) * e; viewer.az = from.az + da * e;
    renderWorld(); if (t < 1) tw = requestAnimationFrame(step); };
  tw = requestAnimationFrame(step);
}
function fitViewer(instant) {
  const s = cur(), { c, r3 } = framePts(s, false), st = wsz || sizeWorld(), k = Math.min(st.W, st.H) / Math.max(st.W, st.H * 0.8) * Math.tan(30 * DEG);
  const to = { tx: c.x, ty: Math.max(0.9, c.y), tz: c.z, el: 8, az: s.cam.pan + 180 + 35, dist: (r3 * 0.8 + 0.4) / k, fov: 30 };
  if (instant) { Object.assign(viewer, to); renderWorld(); } else tweenViewer(to);
}
// top view: straight down with a long lens so the floor plan reads nearly to scale
function topViewer() {
  const s = cur(), { c, r } = framePts(s, true), st = wsz || sizeWorld(), fov = 18, k = Math.min(st.W, st.H) / Math.max(st.W, st.H * 0.8) * Math.tan(fov * DEG);
  tweenViewer({ tx: c.x, ty: 0, tz: c.z, el: 89.9, az: 180, fov, dist: (r + 1.4) / k }, 560);
}
// something new put down outside the top view (a light 2.5 m out, a chair): the top view widens to take it in, without moving otherwise
function topShow(o) { if (!o || !Number.isFinite(o.x)) return; let v, i = -1, sz;
  if (multi()) { i = VP.panes.findIndex(q => q.view === 'top'); if (i < 0) return; const r = vpRects()[i]; if (!r) return; const on = i === VP.act && mode === 'top'; sz = on ? wsz || sizeWorld() : { W: r.w, H: r.h }; v = on ? viewer : VP.panes[i].v.top; }
  else if (mode === 'top') { v = viewer; sz = wsz || sizeWorld(); } else return;
  if (!v || !sz.W) return; const k = Math.min(sz.W, sz.H) / Math.max(sz.W, sz.H * 0.8) * Math.tan((v.fov || 18) * DEG);
  if (Math.max(Math.abs(o.x - v.tx), Math.abs(o.z - v.tz)) < v.dist * k - 0.5) return;
  // the box round what is shown now and the new thing, with a metre to spare
  const h0 = v.dist * k, x0 = Math.min(v.tx - h0, o.x), x1 = Math.max(v.tx + h0, o.x), z0 = Math.min(v.tz - h0, o.z), z1 = Math.max(v.tz + h0, o.z), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const to = { ...v, tx: cx, tz: cz, dist: (Math.max(x1 - x0, z1 - z0) / 2 + 0.6) / k };
  if (v === viewer) tweenViewer(to, 400); else { VP.panes[i].v.top = to; drawPassive(true); } }
// a new shot or project: passive panes drop their saved viewpoints and frame it again on their next draw
function vpForget() { VP.panes.forEach((q, i) => { if (i !== VP.act) q.v = {}; }); }
function setMode(m) {
  if (multi()) { const i = VP.panes.findIndex(q => q.view === (m === 'mon' ? 'cam' : m)); if (i < 0) return; if (m === 'mon') { VP.hot = i; vpLayout(); } else vpActivate(i); return; } // three views are fixed: the key picks the pane
  if (m === mode) return; if (mode === '3d') view3d = { ...viewer }; mode = m;
  document.querySelectorAll('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('#stage').dataset.mode = m; $('#tapeBtn').hidden = m !== 'top'; $('#buildBtn').hidden = m === 'mon'; if (m === 'mon' && build.on) buildToggle(false); $('#moveModeBtn').hidden = m === 'mon'; if (m !== 'top' && tape.on) $('#tapeBtn').click(); syncBars(); $('#worldwrap').hidden = m === 'mon'; $('#vf').hidden = m !== 'mon' && !multi(); $('#pip').hidden = m === 'mon' || multi(); $('#fitBtn').hidden = m === 'mon';
  wsz = null; vsz = null;
  renderAll();
  if (m === 'top') topViewer(); else if (m === '3d') { if (view3d) tweenViewer(view3d, 560); else fitViewer(); }
}
 let mvRaf = 0, mvT = 0, mvT0 = 0, mvWarned = false;
// the monitor has the keys: the one-view monitor, or in three views the camera pane when it was pressed last
function monFocus() { return mode === 'mon' || (multi() && vpCamPane() >= 0 && VP.hot === vpCamPane()); }
function mvSubj() { return !monFocus() && mode === '3d' && selObj && selObj.kind === 'subj' && !placing ? selObj.k : null; }
function mvStep(t) {
  if (![...mvKeys].some(k => k !== 'fast' && k !== 'slow') && !joy.on) { mvRaf = 0; changed(true, true); return; }
  const dt = mvT ? Math.min(0.05, (t - mvT) / 1000) : 0.016; mvT = t; const s = cur(), k = mvSubj();
  const key = c => mvKeys.has(c) ? 1 : 0, ramp = Math.min(1, 0.35 + (t - mvT0) / 900);
  const diag = key('f') + key('b') && key('l') + key('r') ? Math.SQRT1_2 : 1; // forward + sideways together: no faster than one key
  const boost = mvKeys.has('fast') ? 2.5 : mvKeys.has('slow') ? 0.35 : 1; // Shift runs, Alt creeps (as in games)
  let fw = (key('f') - key('b')) * ramp * diag * boost, rt = (key('r') - key('l')) * ramp * diag * boost, up = (key('u') - key('d')) * ramp * boost;
  const pad = mvKeys.has('pad') ? gp.axes : null, look = { p: key('lr') - key('ll') + (pad ? pad.lp : 0), t: key('lu') - key('ld') + (pad ? pad.lt : 0) };
  if (pad) { fw += pad.fw; rt += pad.rt; up += pad.up; } // analogue sticks add to the keys
  if (k) { const sb = s[k], vb = viewerBasis(1, 1), y = Math.atan2(vb.f.x, vb.f.z), fh = { x: Math.sin(y), z: Math.cos(y) }, rh = { x: Math.cos(y), z: -Math.sin(y) };
    const jf = joy.on ? -joy.y : fw, jr = joy.on ? joy.x : rt, mx = fh.x * jf + rh.x * jr, mz = fh.z * jf + rh.z * jr, m = Math.hypot(mx, mz);
    if (m > 0.05) { const v = 1.4 * dt; sb.x = +(sb.x + mx * v).toFixed(3); sb.z = +(sb.z + mz * v).toFixed(3); sb.face = Math.round((Math.atan2(mx, mz) / DEG + 360) % 360); }
    renderWorld(); syncBars(); mvRaf = requestAnimationFrame(mvStep); return; }
  const SB = shotBasis(s), sb = s[afKey(s)], d = Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z), v = clamp(d * 0.45, 0.25, 2.5) * dt;
  const f = fw > 0 && d < 0.35 ? 0 : fw; if (f !== fw && !mvWarned) { mvWarned = true; toast('피사체 바로 앞이라 더 다가갈 수 없어요'); }
  s.cam.x = +(s.cam.x + (SB.fh.x * f + SB.rh.x * rt) * v).toFixed(4); s.cam.z = +(s.cam.z + (SB.fh.z * f + SB.rh.z * rt) * v).toFixed(4);
  s.cam.y = +clamp(s.cam.y + up * v * 0.6, 0.05, 40).toFixed(4);
  if (look.p || look.t) { const o = optics(s), r = 0.55 * dt * boost; s.cam.pan = +wrap180(s.cam.pan + look.p * o.hf / DEG * r).toFixed(2); s.cam.tilt = +clamp(s.cam.tilt + look.t * o.vf / DEG * r, -90, 90).toFixed(2); }
  changed(false); mvRaf = requestAnimationFrame(mvStep);
}
$('#movePad').addEventListener('pointerdown', e => { const b = e.target.closest('[data-mv]'); if (!b) return; e.preventDefault(); capture(b, e.pointerId);
  mvKeys.add(b.dataset.mv); b.classList.add('on'); mvGo(); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => $('#movePad').addEventListener(ev, mvEnd));
$('#joy').addEventListener('pointerdown', e => { e.preventDefault(); capture($('#joy'), e.pointerId); joy.on = true; $('#joy').classList.add('on'); joySet(e); mvGo(); });
$('#joy').addEventListener('pointermove', e => { if (joy.on) joySet(e); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => $('#joy').addEventListener(ev, () => { joy.on = false; joy.x = joy.y = 0; $('#joy').classList.remove('on'); $('#joyThumb').style.transform = ''; }));
function keyHelp(open) { $('#keyHelp').hidden = !open; if (open) $('#keyHelpClose').focus(); }
// the lens one step wider (−1) or longer (+1): the kit's focal lengths in 프로, the named views in 간편 모드
function lensStep(dir) { const s = cur(), list = isPro() ? kitFocals() : F_PRESETS.map(([f]) => roundF(kitF(f * imageArea().iw / imageArea({ w: 36, h: 24 }).iw)));
  const next = dir > 0 ? list.find(f => f > s.f + 0.05) : [...list].reverse().find(f => f < s.f - 0.05); if (next == null) return;
  setF(next); keepDone(); changed(true); toast(`${fmt(next, next < 20 ? 1 : 0)}mm (35mm 환산 ${Math.round(optics(cur()).eq)}mm)`); }
document.addEventListener('keydown', e => {
  if (e.key === 'Shift') mvKeys.add('fast'); if (e.key === 'Alt') mvKeys.add('slow');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && $('#startScreen').hidden) { e.preventDefault(); $('#dupBtn').click(); return; }
  if (keysOff(e)) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!$('#keyHelp').hidden) { if (k === 'Escape' || k === '?') { keyHelp(false); e.preventDefault(); } return; }
  if (seq) { if (k === 'Escape' || k === ' ' || k === 'p') { e.preventDefault(); stopSeq(); } return; }
  if (k === '?' || (k === '/' && e.shiftKey)) { keyHelp(true); e.preventDefault(); return; }
  if (placing || !$('#coach').hidden) return;
  if (view !== 'edit') { if (k === 'b') $('#editBtn').click(); return; }
  const canMove = monFocus() || !!mvSubj(), look = k.startsWith('Arrow');
  if (MV_KEY[k] && (look ? !mvSubj() && (mode !== 'top' || monFocus()) : canMove)) { e.preventDefault(); if (!e.repeat) { moveKey(k, true); mvGo(); } return; }
  if (e.repeat) return;
  if (k === '1' || k === '2' || k === '3') { setMode(['3d', 'mon', 'top'][+k - 1]); return; }
  if (k === 'v') { setMode(multi() ? (mode === '3d' ? 'top' : '3d') : { '3d': 'mon', mon: 'top', top: '3d' }[mode]); return; }
  if (k === 'b' && !monFocus()) { buildToggle(); return; }
  if (PANE_KEY[k] && (isPro() || k !== 'r')) { const on = k === 'r' ? pane === 'cam' && paneTabSel.cam === 'rig' : pane === PANE_KEY[k]; openPane(on ? null : PANE_KEY[k]); return; }
  if (k === 'z' || k === 'x') { lensStep(k === 'x' ? 1 : -1); return; }
  if (k === 'g' && monFocus()) { guideMenu($('#guideMenu').hidden); return; }
  if (k === 'f' && monFocus() && isPro()) { $('#gFC').click(); return; }
  if (k === 'j' && mode !== 'mon') { setCamMove(camMove === 'free' ? 'axis' : 'free'); return; }
  if (k === 'u') { $('#aimA').click(); return; } if (k === 'o') { $('#levelBtn').click(); return; } if (k === '0') { frameViewer(); return; }
  if (k === 'm' && cur().end) { setKf(kf === 'end' ? 'start' : 'end'); renderAll(); renderWorld(); return; }
  if (k === ' ' && cur().end) { e.preventDefault(); playShot(); return; }
  if (k === 'p') { playSeq(); return; } if (k === 'n') { addShot(); return; } if (k === 'b') { $('#boardBtn').click(); return; }
  if (k === '[' || k === ']' || (mode === 'top' && (k === 'ArrowLeft' || k === 'ArrowRight'))) { select(state.sel + (k === ']' || k === 'ArrowRight' ? 1 : -1)); e.preventDefault(); return; }
  if (k === ',' || k === '.') { $(k === '.' ? '#durP' : '#durM').click(); return; }
  if ((k === 'Delete' || k === 'Backspace') && selObj && selObj.kind !== 'subj' && !$('#objBar').hidden) { e.preventDefault(); $('#oDel').click(); return; } });
document.addEventListener('keyup', e => { if (e.key === 'Shift') mvKeys.delete('fast'); if (e.key === 'Alt') mvKeys.delete('slow'); moveKey(e.key.length === 1 ? e.key.toLowerCase() : e.key, false); });
addEventListener('blur', () => { mvKeys.clear(); document.querySelectorAll('#movePad .on').forEach(b => b.classList.remove('on')); });
$('#keyHelpClose').onclick = () => keyHelp(false); $('#keyHelp').addEventListener('click', e => { if (e.target.id === 'keyHelp') keyHelp(false); });
$('#keysBtn').onclick = () => { xMenu(false); keyHelp(true); };
$('#keyHelpPrint').onclick = () => { document.body.classList.add('print-keys'); const done = () => { document.body.classList.remove('print-keys'); removeEventListener('afterprint', done); };
  addEventListener('afterprint', done); setTimeout(() => { window.print(); addEventListener('pointerdown', done, { once: true }); }, 100); };
function gpPoll() { const pad = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); if (!pad) { gp.raf = 0; return; } gp.raf = requestAnimationFrame(gpPoll);
  const B = i => pad.buttons[i] && (pad.buttons[i].pressed || pad.buttons[i].value > 0.5), hit = i => B(i) && !gp.prev[i];
  const idle = view !== 'edit' || !$('#startScreen').hidden || placing || !$('#keyHelp').hidden;
  if (!idle) { const a = gp.axes; a.rt = dz(pad.axes[0] || 0); a.fw = -dz(pad.axes[1] || 0); a.lp = dz(pad.axes[2] || 0); a.lt = -dz(pad.axes[3] || 0); a.up = (pad.buttons[7] ? pad.buttons[7].value : 0) - (pad.buttons[6] ? pad.buttons[6].value : 0);
    const moving = a.rt || a.fw || a.lp || a.lt || Math.abs(a.up) > 0.1; if (moving && (mode === 'mon' || mvSubj() || mode === '3d')) { mvKeys.add('pad'); mvGo(); } else mvKeys.delete('pad');
    if (seq) { if (hit(1) || hit(9)) stopSeq(); }
    else { if (hit(0) && cur().end) playShot(); if (hit(1)) { if (pane) openPane(null); else if (selObj) { selObj = null; syncSet(); syncBars(); renderWorld(); } } if (hit(2) && mode === 'mon') guideMenu($('#guideMenu').hidden);
      if (hit(3)) addShot(); if (hit(4)) select(state.sel - 1); if (hit(5)) select(state.sel + 1); if (hit(9)) playSeq(); if (hit(12)) lensStep(1); if (hit(13)) lensStep(-1);
      if (hit(14) || hit(15)) { const order = ['3d', 'mon', 'top'], i = order.indexOf(mode); setMode(order[(i + (hit(15) ? 1 : 2)) % 3]); } } }
  if (hit(8)) keyHelp($('#keyHelp').hidden);
  gp.prev = pad.buttons.map(b => b.pressed || b.value > 0.5); }
addEventListener('gamepadconnected', () => { if (!gp.raf) gp.raf = requestAnimationFrame(gpPoll); toast('게임패드 연결됨 · 왼쪽 스틱 이동, 오른쪽 스틱 둘러보기, Select 조작 가이드'); });
addEventListener('gamepaddisconnected', () => { mvKeys.delete('pad'); toast('게임패드 연결이 끊겼어요'); });
$('#modeSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.mode); });
$('#fitBtn').onclick = frameViewer;
$('#moveModeBtn').onclick = () => setCamMove(camMove === 'free' ? 'axis' : 'free'); syncCamMove();



/* ---------- start / end keyframes: the bar over the stage ---------- */
// [시작] [끝] picks which keyframe every control edits; ▶ plays the shot through its length; a shot without an end offers to make one
function syncKfBar() {
  const bar = $('#kfBar'); if (!bar) return; const s = canon(() => cur()), has = !!s.end;
  const show = has && kfShown(s); bar.hidden = view !== 'edit' || !show; // only a shot that moves (camera or people) has a start and an end to switch between
  $('#kfAdd').hidden = show; $('#kfSeg').hidden = $('#playBtn').hidden = false;
  document.querySelectorAll('#kfSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.kf === kf));
  $('#playBtn').innerHTML = play ? '<svg class="i" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>' : '<svg class="i" viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>';
  const hud = $('#kfHud');
  if (play) hud.textContent = `${fmt(play.t * play.dur / 1000, 1)}s / ${fmt(play.dur / 1000, 0)}s${play.sizes ? ' · ' + play.sizes : ''}${play.ev.filter(x => x.t <= play.t * play.dur / 1000 + 0.01).length ? ' · ' + eventTxt(play.ev.filter(x => x.t <= play.t * play.dur / 1000 + 0.01)) : ''}`;
  else hud.textContent = ''; // the amber [끝] already says the end is being edited
  hud.hidden = !hud.textContent; if (mode !== 'mon') bar.style.top = '';
}
$('#kfSeg').addEventListener('click', e => { const b = e.target.closest('[data-kf]'); if (!b) return; setKf(b.dataset.kf); selObj = selObj && selObj.kind === 'subj' ? selObj : null; renderAll(); if (mode !== 'mon') renderWorld();
  if (b.dataset.kf === 'end') toast('끝 위치를 편집해요 — 카메라·인물을 옮기면 끝 키프레임에 기록돼요'); });
$('#playBtn').onclick = () => playShot();
$('#kfAdd').onclick = () => { const s = cur(); if (!s.end) s.end = autoEnd(s, s.move) || endFrom(s); setKf('end'); changed(true, true); toast('끝 위치를 만들었어요 — [끝]에서 인물을 옮기고 ▶로 확인하세요'); };
/* ---------- monitor ---------- */
function sizeView() {
  const st = $('#vf'), cv = $('#view'), asp = aspectV(), dpr = devicePixelRatio || 1;
  // phone: full width, with room for the move pad underneath.
  // with a panel open on a phone, the monitor moves into the space the panel leaves, so lens and exposure changes show at once
  const dr = $('#drawer'), dock = phone.matches && !dr.hidden, dh = dock ? Math.max(0, st.getBoundingClientRect().bottom - dr.getBoundingClientRect().top) : 0; // what the sheet covers
  $('#app').classList.toggle('mondock', dock); // not 'dock': that is the floating window's class (.dock is position:fixed)
  // the frame is as large as the stage allows at the shot's aspect ratio; the controls float over the edges
  // the readouts (shot, lens, focus, depth of field…) run in a strip above and one below the picture, never on it: keep room for both
  const hudH = 25 + 19; // status line above + readout line below
  // the quick shot row sits under the picture, never on it: the picture gives up the room it takes
  const qb = $('#quickBar'), qbH = qb && !qb.hidden ? qb.offsetHeight + 10 : 0; st.style.paddingBottom = qbH ? qbH + 'px' : '';
  const maxW = st.clientWidth - (phone.matches ? 0 : 16), maxH = (dock ? st.clientHeight - dh - 12 : st.clientHeight - (phone.matches ? 150 : 16)) - hudH - qbH;
  // with false colour on, keep a gutter on each side wide enough for its key, so the key never sits on the picture
  const fcPad = showFC && !phone.matches && !dock ? 2 * 84 : 0;
  let W = Math.min(maxW, st.clientWidth - fcPad), H = W / asp; if (H > maxH) { H = maxH; W = H * asp; }
  const lift = (19 - 25) / 2; // a taller line above than below: shift so the picture stays centred between them
    W = Math.floor(Math.max(80, W)); H = Math.floor(Math.max(50, H));
  cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; $('#vfbox').style.width = W + 'px';
  // the picture stays where it is unless the sheet would cover its foot: then it goes up just that much
  const box = $('#vfbox'); let tf = `translateY(${-lift}px)`; box.style.transform = tf;
  if (dh) { const over = Math.ceil(cv.getBoundingClientRect().bottom - dr.getBoundingClientRect().top); if (over > 0) box.style.transform = tf = `translateY(${-lift - over}px)`; }
  box.dataset.t = tf;
  return { W, H, dpr };
}
let vsz = null, hudForms = null;
function drawMonitor() {
  if (mode !== 'mon' && !multi()) return;
  if (!vsz) vsz = sizeView();
  const ctx = $('#view').getContext('2d'); ctx.setTransform(vsz.dpr, 0, 0, vsz.dpr, 0, 0);
  const s = cur(), V = renderShot(ctx, vsz.W, vsz.H, s, { af: true, thirds: showThirds, guideFlip, blur: state.blur, lensGrid: showLensGrid, lit: state.lit !== false, fc: showFC, slot: 'mon' }), o = V.o;
  const sz = autoSize(s, o), an = autoAngle(s), n = String(state.sel + 1).padStart(2, '0');
  // status line above the picture, as on a camera monitor
  const mf = (k, v) => `<span class="mf"><i>${k}</i><b>${v}</b></span>`, sg = (v, w) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1).padStart(w, '0');
  // 간편 모드: what the shot is (size, lens by name, angle, height, length) instead of exposure numbers
  const fName = (F_PRESETS.find(([f]) => Math.abs(f - o.eq) < 1.5) || [0, ''])[1];
  $('#hudTop').innerHTML = isPro() ? mf('FPS', fpsNow().toFixed(3)) + mf('SHUTTER', fmt(s.shutter ?? 180, 1)) + mf('IRIS', stopTxt(s.N)) + mf(isoInfo().ei ? 'EI' : 'ISO', s.iso ?? 800)
    + mf('ND', ((s.nd || 0) * 0.3).toFixed(1)) + mf('WB', `${s.wb || 5600} K`) + `<span class="mcam">S${n}</span>`
    : mf('샷', sz ? SIZES[sz].ko : '—') + mf('렌즈', `${Math.round(o.eq)}mm${fName ? ' ' + fName : ''}`) + mf('앵글', an.ko) + mf('높이', fmt(s.cam.y, 2) + 'm') + mf('길이', s.dur + '초') + `<span class="mcam">S${n}</span>`;
  // under the picture: framing, focus, camera angles
  // each readout in a long and shorter forms; placeHud uses the longest that fits the width
  const lens = `${sz || '—'} · ${fmt(s.f, s.f < 20 ? 1 : 0)}mm`, dutch = an.dutch ? ' · DUTCH' : '', cross = axisOf().show && axisCheck(s).state === 'cross';
  hudForms = { L: [`${lens} · H ${fmt(o.hf / DEG)}°${dutch}`, lens + dutch, lens + dutch], cross,
    B: [`PAN ${sg(s.cam.pan, 5)}°  TILT ${sg(s.cam.tilt, 4)}°  ROLL ${sg(s.cam.roll || 0, 4)}°`, `P ${sg(s.cam.pan, 5)}° T ${sg(s.cam.tilt, 4)}° R ${sg(s.cam.roll || 0, 4)}°`, `T ${sg(s.cam.tilt, 4)}°`] };
  if (axisOf().show) drawEyelines(ctx, vsz.W, vsz.H, s, o);
  { const af = `${s.focus === 'M' ? 'MF' : 'AF ' + afKey(s)} ${fmtM(o.fd)}`, dof = `${fmtM(o.near)}–${fmtM(o.far)}`, bad = `초점 불가 · 최소 ${fmtM(o.mod)}`;
    hudForms.I = o.tooClose ? [`초점 불가 · ${fmtM(o.want)} < 최소 ${fmtM(o.mod)}`, bad, bad] : [`${af} · 심도 ${dof}`, `${af} · ${dof}`, `심도 ${dof}`]; }
  // phone 간편: the line under the picture keeps the shot and lens; focus range and angles are 프로 numbers
  if (document.documentElement.classList.contains('lite')) { if (!o.tooClose) hudForms.I = ['', '', '']; hudForms.B = ['', '', '']; }
  $('#monInfo').classList.toggle('warn', o.tooClose);
  drawSurround(s, o); placeVfTools(); placeKfBar(); placeLegend(); placeHud();
}
// like a camera monitor, the lines run across the whole monitor, not just the picture: each stretches from the stage edge (or whatever
// floats at its height — the view switch, the keys, the guide buttons) on one side to the same on the other. A status line still too
// long for the room stacks each label over its value.
function placeHud() { const v = $('#view').getBoundingClientRect(), st = $('#vf').getBoundingClientRect(), pad = $('#movePad'), cx = (v.left + v.right) / 2;
  const floats = ['#modeSeg', '.ov-tl', '.ov-fs', '#movePad', '.vfbox .vf-tools', '#kfBar .toolbar', '#stageInfo'].map(q => $(q)).filter(e => e && e.offsetParent && !e.closest('[hidden]'));
  const span = h => { h.style.left = h.style.right = ''; if (phone.matches) return; const r = h.getBoundingClientRect(); let L = st.left + 8, R = st.right - 8;
    floats.forEach(e => { const b = e.getBoundingClientRect(); if (!b.width || b.bottom <= r.top || b.top >= r.bottom) return;
      if (b.left + b.right < 2 * cx) L = Math.max(L, b.right + 8); else R = Math.min(R, b.left - 8); });
    h.style.left = Math.round(L - v.left) + 'px'; h.style.right = Math.round(v.right - R) + 'px'; };
  const top = $('.vfbox .hud.t'); span(top); span($('.vfbox .hud.b'));
  top.classList.remove('tight'); if (top.scrollWidth > top.clientWidth + 1) top.classList.add('tight');
  if (hudForms) { const bot = $('.vfbox .hud.b'), cut = () => [...bot.children].some(c => c.scrollWidth > c.clientWidth + 1);
    for (let i = 0; i < 3; i++) { $('#hudL').textContent = hudForms.L[i]; $('#monInfo').textContent = hudForms.I[i]; $('#hudB').textContent = hudForms.B[i];
      if (hudForms.cross) $('#hudL').insertAdjacentHTML('beforeend', '<span class="hudwarn">가상선을 넘었어요</span>'); if (!cut()) break; } }
  // upright phones: the keys sit under the picture; when the readouts would reach them, move the picture up (not under the top chips)
  if (phone.matches && !pad.hidden) { const box = $('#vfbox'), base = box.dataset.t || ''; box.style.transform = base;
    const hb = $('.vfbox .hud.b').getBoundingClientRect(), p = pad.getBoundingClientRect(), st = $('#vf').getBoundingClientRect(), top = box.getBoundingClientRect().top;
    const over = hb.bottom + 6 - p.top, room = top - 25 - (st.top + 84); /* 25: the status line above the picture */ if (over > 0 && room > 0) box.style.transform = `${base} translateY(${-Math.min(over, room)}px)`; } }
// upright phones: the start/end bar takes the free left end of the guide-button row under the picture
function placeKfBar() { const bar = $('#kfBar'); if (!phone.matches || mode !== 'mon') { bar.style.top = ''; return; }
  const vt = $('.vfbox .vf-tools').getBoundingClientRect(), st = $('#vf').getBoundingClientRect(); bar.style.top = Math.round(vt.top - st.top + (vt.height - bar.offsetHeight) / 2) + 'px'; }
// surround view, as on a cine monitor: the stage around the frame shows, dimmed, what lies just outside it, so the monitor fills the screen.
// Rendered at half resolution through a sensor stretched to the stage, with the same focal length, so the frame sits exactly in its middle.
function drawSurround(s, o) {
  const bg = $('#viewBg'); if (!gl || o.fish) { bg.hidden = true; return; }
  const st = $('#vf').getBoundingClientRect(), fr = $('#view').getBoundingClientRect(), cx = fr.left + fr.width / 2 - st.left, cy = fr.top + fr.height / 2 - st.top;
  const hw = Math.ceil(Math.max(cx, st.width - cx)), hh = Math.ceil(Math.max(cy, st.height - cy)); if (hw * 2 <= fr.width + 2 && hh * 2 <= fr.height + 2) { bg.hidden = true; return; }
  const k = 0.5 * (devicePixelRatio || 1), W = hw * 2, H = hh * 2;
  if (bg.width !== Math.round(W * k) || bg.height !== Math.round(H * k)) { bg.width = Math.round(W * k); bg.height = Math.round(H * k); }
  Object.assign(bg.style, { width: W + 'px', height: H + 'px', left: (cx - hw) + 'px', top: (cy - hh) + 'px' }); bg.hidden = false;
  const sens = state.sensor, sq = state.squeeze || 1;
  const sw = W * o.iw / fr.width / sq, sh = H * o.ih / fr.height; // an upright stage swaps them back the way imageArea() turns the camera on its side
  try { state.sensor = W >= H ? { ...SENSOR(), w: sw, h: sh } : { ...SENSOR(), w: sh, h: sw }; aspOverride = W / H;
    const ctx = bg.getContext('2d'); ctx.setTransform(k, 0, 0, k, 0, 0); renderShot(ctx, W, H, s, { labels: false, move: false, lit: true, blur: false, slot: 'sur' }); }
  finally { state.sensor = sens; aspOverride = 0; }
}
// small live monitor in the corner of the 3D and top views
function drawPip() {
  const cv = $('#pip'); if (mode === 'mon') { $('#camBar').style.maxWidth = ''; return; }
  if (cv.hidden) return; // not on screen (a camera pane shows the picture)
  const st = multi() || !$('#vf').clientWidth ? $('#worldwrap') : $('#vf'), asp = aspectV(), dpr = devicePixelRatio || 1; // three views: sized on the pane it sits in
  let W = clamp(st.clientWidth * (document.documentElement.classList.contains('lite') ? 0.38 : 0.3), 110, 300), H = W / asp; const mh = st.clientHeight * 0.34; if (H > mh) { H = mh; W = H * asp; }
  W = Math.round(W); H = Math.round(H);
  if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
  $('#camBar').style.maxWidth = Math.max(120, st.clientWidth - W - 34) + 'px';
  const ctx = cv.getContext('2d'), s = cur(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderShot(ctx, W, H, s, { labels: false, move: false, lit: state.lit !== false, blur: state.blur, slot: 'pip' });
  if (document.documentElement.classList.contains('lite')) { ctx.fillStyle = 'rgba(13,14,15,.82)'; ctx.fillRect(0, H - 20, W, 20); ctx.fillStyle = '#ECEDEE'; ctx.font = '500 12px "Pretendard Variable", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('찍히는 화면', 8, H - 9.5); }
  cv.classList.toggle('bad', optics(s).tooClose);
}
$('#pip').onclick = () => setMode('mon');
$('#fpsSeg').innerHTML = FPS_LIST.map(v => `<button data-fps="${v}">${v}</button>`).join('');
$('#fpsSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.fps = +b.dataset.fps; changed(true, true); } });
// a frame rate from an old file or a shared link that is not in the list shows as one more chip at the end (the saved value is left as it is)
function syncProduction() { const v = fpsNow(), seg = $('#fpsSeg'), x = seg.querySelector('[data-fpsx]'); if (FPS_LIST.includes(v)) { if (x) x.remove(); }
  else if (!x || +x.dataset.fps !== v) { if (x) x.remove(); seg.insertAdjacentHTML('beforeend', `<button data-fps="${v}" data-fpsx aria-describedby="fpsNote">${v}</button>`); }
  { let n = $('#fpsNote'); const off = !FPS_LIST.includes(v); if (off && !n) { seg.closest('.lh').insertAdjacentHTML('afterend', '<p class="mini fpsnote" id="fpsNote"></p>'); n = $('#fpsNote'); } if (n) { n.hidden = !off; n.textContent = off ? `${v} fps는 목록에 없는 값이에요. 불러온 그대로 둡니다.` : ''; } }
  seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.fps === v)); }
$('#stageInfo').addEventListener('click', e => { if (e.target.closest('[data-autoexp]')) { openPane('cam'); paneTab('cam', 'expo'); } });
$('#pip').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMode('mon'); } });
// shot size, angle and lens over the stage in every mode
function syncHud() {
  const s = cur(), o = optics(s), sz = autoSize(s, o), an = autoAngle(s), tg = s[afKey(s)];
  const pop = syncHud.last !== undefined && syncHud.last !== sz; syncHud.last = sz;
  $('#stageInfo').innerHTML = `<span class="chipi glass${pop ? ' pop' : ''}"><b>${sz || '—'}</b><span class="k">${sz ? SIZES[sz].ko : '인물이 카메라 뒤'}</span></span><span class="chipi glass"><b>${an.k}</b><span class="k">${an.ko}</span></span>` +
    (an.dutch ? `<span class="chipi glass"><b>DUTCH</b>${fmt(s.cam.roll, 0)}°</span>` : '') +
    `<span class="chipi glass mono">${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)} · ↕${fmt(s.cam.y, 2)}m · ↔${fmtM(Math.hypot(s.cam.x - tg.x, s.cam.z - tg.z))}</span>` +
    (o.tooClose ? `<span class="chipi glass bad">초점 불가 · 최소 ${fmtM(o.mod)}</span>` : '') +
    ((ev => Math.abs(ev) > 2.5 ? `<button class="chipi glass bad act" data-autoexp="1">노출 ${ev > 0 ? '+' : ''}${fmt(ev, 1)}스톱</button>` : '')(faceLight(s).ev));
  $('#aimB').disabled = !s.B.on;
}
let vDrag = null;
vcv.addEventListener('pointerdown', e => { const s = cur(); capture(vcv, e.pointerId); vptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (vptrs.size === 2) { const [a, b] = [...vptrs.values()], t = twoState(a, b); vDrag = { t: 'two', d0: t.d, c0: t.c, a0: a, b0: b, cam0: { ...s.cam }, f0: s.f, lock: null }; return; }
  vDrag = { t: 'look', x: e.clientX, y: e.clientY, pan: s.cam.pan, tilt: s.cam.tilt }; });
vcv.addEventListener('pointermove', e => { if (!vDrag) return; if (vptrs.has(e.pointerId)) vptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); const s = cur(), o = optics(s);
  if (vDrag.t === 'two') { if (vptrs.size < 2) return; const [a, b] = [...vptrs.values()], g = twoLock(vDrag, a, b, false);
    if (g.lock === 'dolly') { dollyFrom(s, vDrag.cam0, -g.dc.y); vDrag.moved = true; changed(false); }
    // pinch = zoom the lens, as a game's photo mode zooms its field of view (snaps to the kit's lenses; 간편 모드 and zooms run free)
    if (g.lock === 'pinch') { const want = clamp(vDrag.f0 * g.d / Math.max(10, vDrag.d0), 6, 600), nf = roundF(kitF(want)); if (Math.abs(nf - s.f) > 0.01) { setF(nf); vDrag.moved = vDrag.zoom = true; changed(false); } }
    return; }
  if (!vsz) return;
  s.cam.pan = +wrap180(vDrag.pan + (e.clientX - vDrag.x) / vsz.W * o.hf / DEG).toFixed(2);
  s.cam.tilt = +clamp(vDrag.tilt - (e.clientY - vDrag.y) / vsz.H * o.vf / DEG, -90, 90).toFixed(2); changed(false); });
vcv.addEventListener('pointerup', endV); vcv.addEventListener('pointercancel', endV);
let wheelT;
vcv.addEventListener('wheel', e => { e.preventDefault(); const s = cur(), B = shotBasis(s), step = -e.deltaY * 0.002 * clamp(depthTo(s, s.A) * 0.4, 0.3, 5);
  s.cam.x = +(s.cam.x + B.fh.x * step).toFixed(3); s.cam.z = +(s.cam.z + B.fh.z * step).toFixed(3); changed(false); clearTimeout(wheelT); wheelT = setTimeout(() => changed(true), 300); }, { passive: false });
vcv.addEventListener('dblclick', () => aimAt(afKey(cur())));
// 구도: picks the composition guide; the spiral and the triangles can be turned four ways
function syncGuide() { if (!GUIDES.some(g => g[0] === showThirds)) showThirds = 'thirds'; const b = $('#gThirds'), on = showThirds !== 'none'; b.setAttribute('aria-pressed', on); b.querySelector('.gl').textContent = on ? GUIDES.find(g => g[0] === showThirds)[1].replace(' · 대칭', '').replace('황금 ', '') : '구도'; syncShowBtns();
  const fc = $('#gFC').getAttribute('aria-pressed') === 'true';
  $('#guideMenu').innerHTML = GUIDES.map(([k, n]) => `<button role="menuitemradio" data-guide="${k}" aria-checked="${k === showThirds}">${n}</button>`).join('')
    + `<button data-gflip="1" ${showThirds === 'spiral' || showThirds === 'tri' ? '' : 'disabled'}>↻ 방향 돌리기</button>`
    + (isPro() ? `<button role="menuitemcheckbox" data-gfc aria-checked="${fc}">폴스컬러 노출 표시</button><button role="menuitemcheckbox" data-glens aria-checked="${showLensGrid}">렌즈 왜곡 격자</button>` : '')
    + `<div class="gm-row" role="group" aria-label="가이드 색">${GUIDE_COLS.map(([c, n]) => `<button data-gcol="${c}" aria-label="${n}" aria-pressed="${c === guideCol}" style="--c:${c}"></button>`).join('')}</div>`
    + `<div class="gm-row str" role="group" aria-label="선명도">${GUIDE_STR.map(([, , n], i) => `<button data-gstr="${i}" aria-pressed="${i === guideStr}">${n}</button>`).join('')}</div>`;
  try { localStorage.setItem('framecontis.guide', showThirds); localStorage.setItem('framecontis.guideflip', guideFlip); localStorage.setItem('framecontis.guidecol', guideCol); localStorage.setItem('framecontis.guidestr', guideStr); } catch (e) {} }
// 프로: 「표시」 (on the picture, or in the camera view's title bar) opens the same menu; 3분할 / 폴스 step off the picture
function syncShowBtns() { const on = showThirds !== 'none' || $('#gFC').getAttribute('aria-pressed') === 'true'; document.querySelectorAll('#gShow,.vpopt [data-vshow]').forEach(x => x.setAttribute('aria-pressed', String(on))); }
const guideTrig = () => [$('#gThirds'), $('#gShow'), ...document.querySelectorAll('.vpframe:not([hidden]) [data-vshow]')].find(b => b && b.offsetParent) || $('#gThirds');
function guideMenu(open, from) { const m = $('#guideMenu'); m.hidden = !open; document.querySelectorAll('#gThirds,#gShow,[data-vshow]').forEach(x => x.setAttribute('aria-expanded', 'false')); if (!open) return;
  const t = from || guideTrig(); t.setAttribute('aria-expanded', 'true'); syncGuide();
  // placed by the picture (#vf) but written in the menu's own frame (with several views that is the whole stage, not the picture)
  const b = t.getBoundingClientRect(), st = $('#vf').getBoundingClientRect(), head = b.bottom <= st.top + 2; m.classList.toggle('wide', head); // a short camera view: four across
  const op = (m.offsetParent || $('#vf')).getBoundingClientRect(), mh = m.offsetHeight;
  const top = head ? st.top + 6 : Math.max(st.top + 6, Math.min(b.top, st.bottom - mh - 6)); m.style.top = Math.round(Math.max(op.top + 6, Math.min(top, op.bottom - mh - 6)) - op.top) + 'px';
  if (head || b.left - st.left > st.width / 2) { m.style.left = ''; m.style.right = Math.max(6, Math.round(op.right - (head ? b.right : b.left - 8))) + 'px'; } // from the title bar: just under it
  else { m.style.right = ''; m.style.left = Math.round(b.right + 8 - op.left) + 'px'; } }
$('#gThirds').onclick = e => { e.stopPropagation(); guideMenu($('#guideMenu').hidden, e.currentTarget); };
$('#gShow').onclick = e => { e.stopPropagation(); guideMenu($('#guideMenu').hidden, e.currentTarget); };
$('#guideMenu').addEventListener('click', e => { e.stopPropagation(); const g = e.target.closest('[data-guide]'), f = e.target.closest('[data-gflip]');
  const c = e.target.closest('[data-gcol]'), w = e.target.closest('[data-gstr]'); if (c) guideCol = c.dataset.gcol; if (w) guideStr = +w.dataset.gstr;
  if (g) { showThirds = g.dataset.guide; guideMenu(false); } if (f) guideFlip = (guideFlip + 1) % 4; if (e.target.closest('[data-gfc]')) { $('#gFC').click(); guideMenu(false); } if (e.target.closest('[data-glens]')) { showLensGrid = !showLensGrid; vsz = null; guideMenu(false); } syncGuide(); drawMonitor(); });
document.addEventListener('click', () => { if (!$('#guideMenu').hidden) guideMenu(false); });
syncGuide();
function onPhoneTurn(e) { if (!vcam.on || e.alpha == null) return; const L = phoneLook(e), s = cur();
  if (!vcam.base) { vcam.base = { yaw: L.yaw, pitch: L.pitch, pan: s.cam.pan, tilt: s.cam.tilt }; vcam.f = { yaw: L.yaw, pitch: L.pitch }; }
  vcam.f.yaw += wrap180(L.yaw - vcam.f.yaw) * 0.35; vcam.f.pitch += (L.pitch - vcam.f.pitch) * 0.35; // a little smoothing against sensor jitter
  s.cam.pan = +wrap180(vcam.base.pan + wrap180(vcam.f.yaw - vcam.base.yaw)).toFixed(2); s.cam.tilt = +clamp(vcam.base.tilt + vcam.f.pitch - vcam.base.pitch, -90, 90).toFixed(2);
  const now = performance.now(); if (now - vcam.t > 30) { vcam.t = now; changed(false); } }
async function vcamToggle() { if (vcam.on) { vcam.on = false; removeEventListener('deviceorientation', onPhoneTurn); $('#gVcam').setAttribute('aria-pressed', 'false'); changed(true); return; }
  try { if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') { toast('동작 센서를 허용해야 가상 카메라를 쓸 수 있어요'); return; } }
  catch (e) { toast('이 브라우저에서는 동작 센서를 쓸 수 없어요'); return; }
  vcam.on = true; vcam.base = null; addEventListener('deviceorientation', onPhoneTurn); $('#gVcam').setAttribute('aria-pressed', 'true');
  toast('폰을 돌려 구도를 잡아 보세요. 다시 누르면 고정돼요');
  setTimeout(() => { if (vcam.on && !vcam.base) { vcamToggle(); toast('동작 센서 신호가 없어요 — 폰에서 다시 해 보세요'); } }, 1500); }
$('#gVcam').onclick = vcamToggle;
// 바닥 조도 히트맵 (프로): how much light reaches the floor, in the 3D and top views; switched in 조명 › 배치된 조명
function syncHeatBtn() { const b = $('#heatBtn'); if (b) b.setAttribute('aria-pressed', showHeat); }
$('#heatBtn').onclick = () => { showHeat = !showHeat; syncHeatBtn(); renderWorld(); renderAll(); };
let aimT = 0;
function aimPoint(s, k) { if (!s[k] || (k !== 'A' && !s[k].on)) return null; const sb = subjOf(s, k); return { x: sb.x, y: headY(s, sb) - (castOf(k).who === 'dog' ? 0 : 0.12), z: sb.z }; }
function aimAt(k) { const s = cur(); if (k === 'B' && !s.B.on) return; if (s.afT !== k) s.afT = k; // the person aimed at is the one in focus and the one 샷 크기 frames
  const sb = subjOf(s, k), la = lookAngles(s.cam, { x: sb.x, y: headY(s, sb) - (castOf(k).who === 'dog' ? 0 : 0.12), z: sb.z });
  const p0 = s.cam.pan, t0 = s.cam.tilt, dp = wrap180(la.pan - p0), dt = la.tilt - t0, st = performance.now(), ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380;
  cancelAnimationFrame(aimT);
  const step = now => { const t = ms ? Math.min(1, (now - st) / ms) : 1, e = 1 - Math.pow(1 - t, 3);
    s.cam.pan = +wrap180(p0 + dp * e).toFixed(2); s.cam.tilt = +(t0 + dt * e).toFixed(2);
    if (t < 1) { changed(false); aimT = requestAnimationFrame(step); } else changed(true); };
  aimT = requestAnimationFrame(step); }
$('#aimA').onclick = () => aimAt('A'); $('#aimB').onclick = () => aimAt('B');
$('#levelBtn').onclick = () => { cur().cam.roll = 0; changed(true); };


// eyelines on the monitor: a small arrow over each visible person's head pointing the way they look on screen,
// so an over-the-shoulder and its reverse can be checked for opposite looks
function drawEyelines(ctx, W, H, s, o) {
  const B = shotBasis(s), pr = p => { const d = sub3(p, B.P), z = dot(d, B.f); return z > 0.1 ? { x: W / 2 + dot(d, B.r) / z / o.tanH * W / 2, y: H / 2 - dot(d, B.u) / z / o.tanV * H / 2 } : null; };
  ctx.save(); ctx.font = '700 11px "Pretendard Variable", sans-serif'; ctx.textBaseline = 'middle';
  subjKeys(s).forEach(k => { const sb = s[k], top = skeleton(k, sb).top + 0.08, f = sb.face * DEG, h = pr({ x: sb.x, y: top, z: sb.z }), e = pr({ x: sb.x + Math.sin(f) * 0.6, y: top, z: sb.z + Math.cos(f) * 0.6 });
    if (!h || !e || h.x < 8 || h.x > W - 8 || h.y < 14 || h.y > H - 8) return;
    const dx = e.x - h.x, toward = Math.abs(dx) < 6, lab = toward ? `${k} ●` : dx > 0 ? `${k} ▶` : `◀ ${k}`;
    ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,.55)'; const w = ctx.measureText(lab).width + 8; ctx.fillRect(h.x - w / 2, h.y - 8, w, 16);
    ctx.fillStyle = CAST_COL[k]; ctx.fillText(lab, h.x, h.y); });
  ctx.restore();
}// the false-colour key stands outside the picture: in the left pillarbox (stops only when the gutter is narrow), or above the picture
// on an upright phone, where the band over the frame is free
function placeLegend() { const lg = $('#fcLegend'); if (lg.hidden) return;
  const st = $('#vf').getBoundingClientRect(), fr = $('#view').getBoundingClientRect(), gut = fr.left - st.left, band = fr.top - st.top;
  // a row over the picture (upright phones, or a wide screen whose side gutters are thin but has room above); otherwise the left gutter:
  // the full key when it is wide, a 2 × 3 grid of coloured chips when it is narrow, just under the view switch
  const row = phone.matches || (gut < 70 && band >= 28); lg.classList.toggle('row', row); lg.classList.toggle('compact', !row && gut < 170);
  if (row) { lg.style.left = '8px'; lg.style.right = '8px'; lg.style.top = Math.max(4, band - lg.offsetHeight - 4) + 'px'; return; }
  lg.style.right = ''; lg.style.top = ($('#modeSeg').getBoundingClientRect().bottom - st.top + 4) + 'px'; lg.style.left = Math.max(6, (gut - lg.offsetWidth) / 2) + 'px'; }
// 3×3 / false-colour buttons: in the right pillarbox when it is wide enough, so they never cover the composition; otherwise small and
// see-through on the frame's edge. Upright phones keep them in the row under the picture.
function placeVfTools() { const vt = $('.vfbox .vf-tools'); if (phone.matches) { vt.style.right = ''; vt.classList.remove('edge'); return; }
  const st = $('#vf').getBoundingClientRect(), fr = $('#view').getBoundingClientRect(), gut = st.right - fr.right, w = 46;
  if (gut >= w + 10) { vt.classList.remove('edge'); vt.style.right = -Math.round((gut + w) / 2) + 'px';
    const si = $('#stageInfo').getBoundingClientRect(); vt.style.top = Math.max(6, si.height && si.right > fr.right ? si.bottom - fr.top + 6 : 6) + 'px'; } // below the shot chips when they share the corner
  else { vt.classList.add('edge'); vt.style.right = '4px'; vt.style.top = '24px'; } }
// change focal length within what the kit offers; the stop can't be faster than that lens opens
function setF(nf) { const s = cur(), f0 = s.f; s.f = roundF(kitF(nf)); s.N = Math.max(s.N, maxT(KIT(), s.f)); keepShot(s, f0); }
// keep the shot size: the subject's image size goes with f / distance, so the camera stands at d·f/f₀ on the line to its aim point,
// at the same lens height. Measured from where the change began, so a slider drag never drifts.
let keepRef = null;
function keepShot(s, f0) {
  if (state.keepSize !== true || s.f === f0) return;
  if (!keepRef || keepRef.s !== s) { const B = shotBasis(s), d = depthTo(s, s[afKey(s)]);
    keepRef = { s, f: f0, y: s.cam.y, fd: s.fd, d, T: { x: B.P.x + B.f.x * d, y: B.P.y + B.f.y * d, z: B.P.z + B.f.z * d }, h: { x: s.cam.x, z: s.cam.z } }; }
  const R = keepRef, T = R.T, dy = R.y - T.y, want = R.d * s.f / R.f, h0 = Math.hypot(R.h.x - T.x, R.h.z - T.z);
  const h = Math.sqrt(Math.max(0.3 * 0.3, want * want - dy * dy)), ux = h0 > 1e-6 ? (R.h.x - T.x) / h0 : 0, uz = h0 > 1e-6 ? (R.h.z - T.z) / h0 : 1;
  s.cam.x = +(T.x + ux * h).toFixed(3); s.cam.z = +(T.z + uz * h).toFixed(3); s.cam.y = R.y;
  const la = lookAngles({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, T); s.cam.pan = +la.pan.toFixed(2); s.cam.tilt = +la.tilt.toFixed(2);
  if (s.focus === 'M') s.fd = +(R.fd * Math.hypot(h, dy) / Math.hypot(h0, dy)).toFixed(2);
}
// what the pull-back did is noted under the lens buttons, never over the picture
let keepMsg = null;
$('#fRange').addEventListener('input', e => { lensView(); setF(roundF(r2f(+e.target.value))); changed(false); });
$('#fRange').addEventListener('change', () => { keepDone(); changed(true); });
$('#ticks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lensView(); setF(+b.dataset.f); keepDone(); changed(true); } });
// 간편 모드: no lens kits, just a handful of views by name (full-frame focal lengths)
$('#fPresets').innerHTML = F_PRESETS.map(([f, n]) => `<button data-f="${f}" aria-label="${n} ${f}mm"><b>${f}</b><small>${n}</small></button>`).join('');
$('#fPresets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lensView(); setF(roundF(kitF(+b.dataset.f * imageArea().iw / imageArea({ w: 36, h: 24 }).iw))); keepDone(); changed(true); } });
$('#keepSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.keepSize = b.dataset.keep === '1'; keepMsg = null; changed(true); });
// distance from the subject to the wall behind it along the camera's heading (the background it is shot against); outdoors it is far away
function bgDistance(s, sb) {
  const rm = roomInfo(); if (!rm) return backdropDistance(s, sb);
  const h = shotBasis(s).fh, tx = h.x > 1e-6 ? (rm.x1 - sb.x) / h.x : h.x < -1e-6 ? (rm.x0 - sb.x) / h.x : Infinity, tz = h.z > 1e-6 ? (rm.z1 - sb.z) / h.z : h.z < -1e-6 ? (rm.z0 - sb.z) / h.z : Infinity;
  const t = Math.min(tx, tz); return t > 0.3 ? t : Infinity;
}
// background compression: same-size objects shrink with distance, so the background's scale next to the subject is d / (d + B).
// at(f) = the same subject size shot on focal length f: the camera stands at d·f/f₀
function compression(s, o) {
  const sb = s[afKey(s)], d = depthTo(s, sb), Braw = bgDistance(s, sb), B = isFinite(Braw) ? Braw : 60;
  const at = f => { const df = d * f / s.f; return { f, d: df, ratio: df / (df + B), bgH: 3 / (2 * (df + B) * (o.ih / 2 / f)) }; };
  return { ...at(s.f), d, B, far: !isFinite(Braw), at };
}
let lensBrowse = null, lensKid = null;
function escL(t) { return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); } // esc is defined further down
$('#lensBrand').innerHTML = LENS_BRANDS.map(b => `<option value="${escL(b)}">${escL(b)} (${KITS.filter(k => lensBrandOf(k) === b).length})</option>`).join('');
function fillKitSel(b) { const kt = KIT(), sel = $('#kitSel'), ks = KITS.filter(k => lensBrandOf(k) === b), gs = KIT_GRPS.filter(g => ks.some(k => KIT_GRP(k) === g));
  const opt = k => `<option value="${k.id}">${escL(k.name)}${k.sq ? ` · ${k.sq}x` : ''}${k.cover ? ` · ${k.cover}` : ''}${k.T ? ` · ${stopTxt(k.T.d, k)}` : ''}</option>`;
  sel.innerHTML = (lensBrandOf(kt) === b ? '' : `<option value="" disabled>${escL(b)} 렌즈 고르기</option>`)
    + (gs.length > 1 ? gs.map(g => `<optgroup label="${g}">${ks.filter(k => KIT_GRP(k) === g).map(opt).join('')}</optgroup>`).join('') : ks.map(opt).join(''));
  sel.dataset.b = b + '|' + kt.id; }
function syncKitSel() { const kt = KIT(), sel = $('#kitSel'), bs = $('#lensBrand'); if (lensKid !== kt.id) { lensKid = kt.id; lensBrowse = null; } const b = lensBrowse || lensBrandOf(kt);
  if (document.activeElement !== bs && bs.value !== b) bs.value = b;
  if (sel.dataset.b !== b + '|' + kt.id) fillKitSel(b);
  if (document.activeElement !== sel) sel.value = sel.querySelector(`option[value="${CSS.escape(kt.id)}"]`) ? kt.id : ''; }
$('#lensBrand').addEventListener('change', e => { lensBrowse = e.target.value; syncKitSel(); });
syncKitSel();
$('#kitSel').addEventListener('change', e => { if (!KITS.some(k => k.id === e.target.value)) return; const prev = KIT(); lensBrowse = null; state.kit = e.target.value; const k = KIT();
  if (k.sq) state.squeeze = k.sq; else if (prev.sq) state.squeeze = 1;
  state.shots.forEach(s => { s.f = roundF(kitF(s.f, k)); s.N = Math.max(s.N, maxT(k, s.f)); });
  buildTicks(); vsz = null; changed(true, true);
  toast(k.id === 'free' ? '키트 없이 초점거리를 자유롭게 고릅니다' : `${k.name} — 모든 샷을 가장 가까운 초점거리로 맞췄어요${k.sq ? ` · 아나모픽 ${k.sq}x 스퀴즈 적용` : ''}`); });
document.addEventListener('input', e => { if (e.target.type === 'range') rangeFill(e.target); }, true);
$('#nRuler').addEventListener('click', e => { const b = e.target.closest('[data-ni]'); if (!b) return; const s = cur(); s.N = stopsFor(s)[+b.dataset.ni]; changed(true); });
$('#stopSeg').addEventListener('click', e => { const b = e.target.closest('[data-stop]'); if (!b) return; state.freeStop = b.dataset.stop; changed(true, true); });
$('#nRange').addEventListener('input', e => { const s = cur(); s.N = nAtThird(stopsFor(s), +e.target.value); changed(false); });
$('#nRange').addEventListener('change', () => changed(true));
$('#focusSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const s = cur();
  if (b.dataset.fo === 'M') s.fd = +optics(s).fd.toFixed(2); s.focus = b.dataset.fo; changed(true); });
$('#afSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const s = cur(); s.focus = 'AF'; s.afT = b.dataset.af; changed(true); });
$('#fdRange').addEventListener('input', e => { const s = cur(), P = curProf(); ringSet(s, P, (1 - +e.target.value / 1000) * P.throw); changed(false); });
// a scroll over the slider turns the ring like a hand would: mechanical lenses by the angle, focus-by-wire by angle and speed
$('#fdRange').addEventListener('wheel', e => { e.preventDefault(); const s = cur(), P = curProf(), now = performance.now(), dt = Math.min(0.25, (now - (ringWheelT || 0)) / 1000); ringWheelT = now;
  ringSet(s, P, FOCUS_IN.move(P, RING.angle(P, optics(s).fd), (e.deltaY > 0 ? 1 : -1) * Math.min(10, Math.abs(e.deltaY) * 0.06) * (e.shiftKey ? 0.25 : 1), dt)); changed(false); clearTimeout(ringWheelC); ringWheelC = setTimeout(() => changed(true), 300); }, { passive: false });
let ringWheelT = 0, ringWheelC = 0;
// a user's own measurements of this lens: "distance angle" per line
$('#lcalSave').onclick = () => { const s = cur(), k = KIT(), key = `${k.id}:${s.f}`, msg = $('#lcalMsg');
  const pts = $('#lcalTxt').value.split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => { const [a, b] = l.split(/[\s,]+/); return [/^(inf|∞)$/i.test(a) ? Infinity : parseFloat(a), parseFloat(b)]; });
  if (pts.length < 2 || pts.some(([u, a]) => !(u > 0) || !isFinite(a))) { msg.textContent = '두 줄 이상, 각 줄에 거리와 각도를 숫자로 적어요'; msg.classList.add('warn-t'); return; }
  try { focusCurve(pts); } catch (e) { msg.textContent = '가까운 거리일수록 링 각도가 한쪽으로 커져야 해요 (순서가 뒤섞였어요)'; msg.classList.add('warn-t'); return; }
  LENS_CAL[key] = pts; saveLensCal(); _profCache.clear(); msg.classList.remove('warn-t'); msg.textContent = `${k.name} ${s.f}mm에 적용했어요`; changed(true); };
$('#lcalClear').onclick = () => { const s = cur(), key = `${KIT().id}:${s.f}`; delete LENS_CAL[key]; saveLensCal(); _profCache.clear(); $('#lcalMsg').textContent = '모델 곡선으로 되돌렸어요'; changed(true); };
$('#fdRange').addEventListener('change', () => changed(true));
function kitFocals() {
  const k = KIT(), S = SENSOR(), crop = FF_DIAG / Math.hypot(S.w, S.h);
  if (k.type === 'prime') return k.f.slice();
  if (k.type === 'zoom') return [k.range[0], ...PRIMES.filter(f => f > k.range[0] && f < k.range[1]), k.range[1]];
  const list = PRIMES.filter(f => f * crop >= 11 && f * crop <= 450); if (S.id === 'iphone') list.unshift(6.86); return list;
}
function buildTicks() {
  const S = SENSOR(), crop = FF_DIAG / Math.hypot(S.w, S.h);
  $('#ticks').innerHTML = kitFocals().map(f => `<button data-f="${f}" title="35mm 환산 ${Math.round(f * crop)}mm · 최대 ${stopTxt(maxT(KIT(), f))}">${f}</button>`).join('');
}

segFill('#shSeg', SHUTTERS, v => v + '°', 'sh');
segFill('#ndSeg', NDS, v => v ? (v * 0.3).toFixed(1) : '없음', 'nd'); segFill('#wbSeg', WBS, v => v + 'K', 'wb');
[['#isoSeg', 'iso', 'iso'], ['#shSeg', 'sh', 'shutter'], ['#ndSeg', 'nd', 'nd'], ['#wbSeg', 'wb', 'wb']].forEach(([id, a, k]) =>
  $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur()[k] = +b.dataset[a]; changed(true); } }));
// what the subject's face receives toward the camera, and how that compares with the incident light the settings need
function faceLight(s) {
  const L = lightCtx(s), k = afKey(s), sb = s[k], P = { x: sb.x, y: headY(s, sb), z: sb.z };
  const n = norm(sub3({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, P)), E = lux(irr(L, add(P, n, HEAD_R), n, 'fig' + k));
  return { L, E, ev: Math.log2(Math.max(1e-4, E) / L.X.Eneed) };
}
function syncExposure() {
  const s = cur(), fl = faceLight(s), X = fl.L.X;
  const mark = (id, a, v) => document.querySelectorAll(id + ' button').forEach(b => b.setAttribute('aria-pressed', +b.dataset[a] === v));
  $('#shLab').textContent = `셔터 1/${shutterSpeed(s.shutter ?? 180)}`; document.querySelectorAll('#shSeg button').forEach(b => b.textContent = `${b.dataset.sh}°`);
  // the ISO buttons follow the camera: its own values, native ones marked
  { const info = isoInfo(), key = info.list.join() + '/' + info.native.join(); if ($('#isoSeg').dataset.k !== key) { $('#isoSeg').dataset.k = key;
      $('#isoSeg').innerHTML = info.list.map(v => `<button data-iso="${v}" class="${info.native.includes(v) ? 'nat' : ''}" title="${info.native.includes(v) ? '네이티브 감도' : ''}">${v}</button>`).join(''); }
    $('#isoLab').textContent = info.ei ? 'EI' : 'ISO'; }
  mark('#isoSeg', 'iso', s.iso ?? 800); mark('#shSeg', 'sh', s.shutter ?? 180); mark('#ndSeg', 'nd', s.nd ?? 0); mark('#wbSeg', 'wb', s.wb || 5600);
  const ev = fl.ev, tFit = s.N * Math.pow(2, ev / 2), kmax = maxT(KIT(), s.f), m = $('#expMeter');
  m.textContent = Math.abs(ev) < 0.3 ? '노출 적정' : `노출 ${ev > 0 ? '+' : ''}${fmt(ev, 1)}스톱 · 적정 ${stopTxt(fmt(Math.max(tFit, kmax), 1))}${tFit < kmax ? ' (렌즈 한계)' : ''}`;
  m.className = Math.abs(ev) > 2 ? 'warn-t' : Math.abs(ev) < 0.3 ? 'ok-t' : '';
}

/* ---------- equipment · lights · set panel ---------- */
// time of day, weather and season: the one place the scene's daylight is set
$('#todSeg').innerHTML = Object.entries(TODS).map(([k, v]) => `<button data-tod="${k}">${v}</button>`).join('');
$('#wxSeg').innerHTML = Object.entries(WEATHER).map(([k, v]) => `<button data-wx="${k}">${v}</button>`).join('');
$('#seasonSeg').innerHTML = SEASONS.map(([, n, m]) => `<button data-m="${m}">${n}</button>`).join('');
$('#todSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setTod(state.set, b.dataset.tod); todDone(); });
$('#wxSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.set.sun.wx = b.dataset.wx; todDone(); });
$('#seasonSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const t = todOf(); state.set.sun.month = +b.dataset.m; if (t !== 'night' && t !== 'studio') setTod(state.set, t); todDone(); });
// long catalogues (rigs, fixtures, furniture) show one group at a time behind a row of group buttons, so they fit without scrolling.
// The chosen group is kept on the container, so a re-render keeps it.
function groupTabs(box, prefer) {
  const cats = [...box.querySelectorAll(':scope > .cat')]; if (cats.length < 2) return;
  const names = cats.map(c => c.textContent);
  if (!names.includes(box.dataset.g)) box.dataset.g = names.includes(prefer) ? prefer : names[0];
  const bar = document.createElement('div'); bar.className = 'seg kr gtabs'; bar.setAttribute('aria-label', '분류'); bar.innerHTML = names.map(n => `<button data-g="${n}">${n}</button>`).join('');
  box.prepend(bar);
  const show = () => { bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === box.dataset.g));
    cats.forEach(c => { c.hidden = true; if (c.nextElementSibling) c.nextElementSibling.hidden = c.textContent !== box.dataset.g; }); };
  bar.onclick = e => { const b = e.target.closest('button'); if (b) { box.dataset.g = b.dataset.g; show(); } };
  show();
}
// light and rig pictures, drawn once each (see lightPic, rigPic)
const picCache = new Map();
const picIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; picIO.unobserve(e.target);
  requestAnimationFrame(() => paintPic(e.target)); }), { rootMargin: '120px' }) : null;
// ---- C5 찾기 목록: one search box, its filter chips and results, the same for cameras, lenses, lights and furniture ----
// The box keeps the focus while the arrows move a pointer through the results (combobox + listbox); only the results are redrawn.
let pkUid = 0;
const pkFine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
// the nearest scrolling box (the drawer body, or the picker's own result box)
const pkScroller = el => { for (let p = el && el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p; } return null; };
// bring el into view inside its scroller, below a sticky head; the page itself never moves (no scrollIntoView)
function pkScrollTo(el, head) { const sc = pkScroller(el); if (!sc) return; const r = el.getBoundingClientRect(), s = sc.getBoundingClientRect();
  const top = s.top + (head && sc.contains(head) && getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0) + 4;
  if (r.top < top) sc.scrollTop -= top - r.top; else if (r.bottom > s.bottom - 4) sc.scrollTop += r.bottom - s.bottom + 4; }
// phones: while picking, the sheet stands almost to the top so the box, the keyboard and five results fit (data-sheet is kept)
// single-choice chips read as one radio group: a box marked data-radio="<chip selector>" is a radiogroup, each chip a radio that is
// checked while the app marks it pressed; the group is one Tab stop and the arrow keys (and Home / End) move to a chip and pick it
const radioItems = g => [...g.querySelectorAll(g.dataset.radio)].filter(b => !b.hidden && !b.disabled && b.getClientRects().length);
function radioSync() { document.querySelectorAll('[data-radio]').forEach(g => { if (g.getAttribute('role') !== 'radiogroup') g.setAttribute('role', 'radiogroup');
  const all = [...g.querySelectorAll(g.dataset.radio)], it = radioItems(g), on = it.find(b => b.getAttribute('aria-pressed') === 'true') || it[0];
  all.forEach(b => { const c = String(b.getAttribute('aria-pressed') === 'true'); if (b.getAttribute('role') !== 'radio') b.setAttribute('role', 'radio');
    if (b.getAttribute('aria-checked') !== c) b.setAttribute('aria-checked', c); const t = b === on ? 0 : -1; if (b.tabIndex !== t) b.tabIndex = t; }); }); }
new MutationObserver(radioSync).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'hidden'] });
addEventListener('keydown', e => { const b = e.target instanceof Element && e.target.closest('[role=radio]'), g = b && b.closest('[data-radio]'); if (!g || e.altKey || e.metaKey || e.ctrlKey) return;
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key]; if (!d) return;
  const it = radioItems(g), i = it.indexOf(b); if (!it.length) return; e.preventDefault(); e.stopPropagation();
  const n = d === 'first' ? it[0] : d === 'last' ? it[it.length - 1] : it[(Math.max(i, 0) + d + it.length) % it.length]; n.focus(); if (n.getAttribute('aria-checked') !== 'true') n.click();
  // a group that draws its chips anew puts the keys back on the chip that is now checked
  requestAnimationFrame(() => { if (!g.isConnected || g.contains(document.activeElement)) return; const c = radioItems(g).find(x => x.getAttribute('aria-pressed') === 'true'); if (c) c.focus({ preventScroll: true }); }); }, true);
function pickSheet(on) { const app = $('#app'); if (!app) return; app.classList.toggle('picking', !!on && phone.matches); if (!on) app.classList.remove('kb'); }
function pkHead(o) { const h = document.createElement('div'); h.className = 'pkhead';
  h.innerHTML = `<div class="pkfind"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg><input type="search" class="pkq" role="combobox" aria-expanded="true" aria-controls="${o.id}" aria-autocomplete="list" aria-activedescendant="" aria-label="${o.noun} 찾기" placeholder="${o.hint}" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="button" class="pkclear" aria-label="찾기 지우기" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><span class="pkc-short" aria-hidden="true"></span><button type="button" class="pkclose">닫기</button></div><p class="pkcount" role="status"></p>`;
  return h; }
// the count line is read 300 ms after typing stops; the short form sits in the box while a phone keyboard is up
function pkCount(head, text, short) { clearTimeout(head._ct); head._ct = setTimeout(() => { head.querySelector('.pkcount').textContent = text; head.querySelector('.pkc-short').textContent = short; }, 300); }
const pkMoreHtml = (shown, total) => total > shown ? `<button type="button" class="pkmorebtn" data-more>${total - shown > 80 ? `80개 더 보기 · 남은 ${total - shown}개` : `남은 ${total - shown}개 보기`}</button>` : '';
const pkEmptyHtml = msg => `<p class="pkempty">${msg}</p><button type="button" class="pkmorebtn" data-clearq>찾기 지우기</button>`;
const PK_EMPTY = { 카메라: q => `'${esc(q)}'에 맞는 카메라가 없어요. 모델 이름 일부(ALEXA, FX)나 브랜드로 찾아 보세요.`, 렌즈: q => `'${esc(q)}'에 맞는 렌즈가 없어요. 라인 이름(Master, S4)이나 브랜드(쿡)로 찾아 보세요.`,
  조명: q => `'${esc(q)}'에 맞는 조명이 없어요. 와트 수(600)나 종류(프레넬)로 찾아 보세요.`, 가구: q => `'${esc(q)}'에 맞는 가구가 없어요. 짧은 이름(의자)이나 영어 이름(chair)으로 찾아 보세요.` };
const pkSearchCount = (q, noun, n, shown) => n ? `'${q}' ${noun} ${n > shown ? `${n}개 중 ${shown}개` : n + '개'}` : `맞는 ${noun} 없음`;
// keys and pointer for one list: ↑↓ (a grid of pictures: ↑↓ by position, ←→ one by one), Home/End, Enter picks, the mouse points too
function pkNav(input, o) { let act = null;
  const list = () => [...o.box.querySelectorAll('[role="option"]')].filter(b => b.offsetParent !== null);
  const show = (el, scroll) => { if (act && act !== el) act.classList.remove('is-active'); act = el || null;
    if (act) { if (!act.id) act.id = 'pko' + (++pkUid); act.classList.add('is-active'); input.setAttribute('aria-activedescendant', act.id); if (scroll) pkScrollTo(act, o.head); }
    else input.setAttribute('aria-activedescendant', '');
    if (o.onActive) o.onActive(act); };
  const step = key => { let l = list(); if (!l.length) return; const i = l.indexOf(act);
    if (i < 0 || key === 'Home') return show(l[0], true); if (key === 'End') return show(l[l.length - 1], true);
    const grid = o.grid && o.grid(), d = key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1;
    if (!grid || key === 'ArrowLeft' || key === 'ArrowRight') { if (i + d >= l.length && d > 0 && o.more && o.more()) { l = list(); return show(l[i + 1] || l[i], true); }
      return show(l[Math.max(0, Math.min(l.length - 1, i + d))], true); }
    const r = act.getBoundingClientRect(), cx = r.left + r.width / 2;
    const cand = l.map(b => ({ b, r: b.getBoundingClientRect() })).filter(x => d > 0 ? x.r.top > r.top + 2 : x.r.top < r.top - 2);
    if (!cand.length) { if (d > 0 && o.more && o.more()) return step(key); return; }
    const ty = d > 0 ? Math.min(...cand.map(x => x.r.top)) : Math.max(...cand.map(x => x.r.top));
    const row = cand.filter(x => Math.abs(x.r.top - ty) < 3).sort((a, b) => Math.abs(a.r.left + a.r.width / 2 - cx) - Math.abs(b.r.left + b.r.width / 2 - cx) || a.r.left - b.r.left);
    show(row[0].b, true); };
  input.addEventListener('keydown', e => { if (e.isComposing || e.keyCode === 229) return; const grid = o.grid && o.grid();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || (grid && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) || ((e.key === 'Home' || e.key === 'End') && act)) { e.preventDefault(); step(e.key); }
    else if (e.key === 'Enter' && act && act.isConnected) { e.preventDefault(); act.click(); } });
  o.box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('[role="option"]'); if (b && b !== act && o.box.contains(b)) show(b, false); });
  return { reset: el => { const l = list(); show(el && l.includes(el) ? el : l[0] || null, true); }, get act() { return act; } }; }
// the box itself: typing (80 ms), ✕ and Esc clear, 닫기 and a drag of the results put a phone keyboard away
function pkWire(head, o) { const input = head.querySelector('.pkq'), clr = head.querySelector('.pkclear'); let t = 0, drag = false;
  const set = v => { input.value = v; clr.hidden = !v; o.query(v); };
  input.addEventListener('input', () => { clr.hidden = !input.value; clearTimeout(t); t = setTimeout(() => o.query(input.value), 80); });
  clr.addEventListener('click', () => { set(''); if (pkFine()) input.focus(); });
  head.querySelector('.pkclose').addEventListener('click', () => { input.blur(); if (o.close) o.close(); });
  input.addEventListener('keydown', e => { if (e.key !== 'Escape' || e.isComposing) return; e.stopPropagation(); if (input.value) { e.preventDefault(); set(''); } else if (o.close) { e.preventDefault(); o.close(); } }, true);
  input.addEventListener('focus', () => { if (o.focus) o.focus(); });
  input.addEventListener('blur', () => { if (o.blur) o.blur(); });
  o.box.addEventListener('touchstart', () => { drag = true; }, { passive: true }); o.box.addEventListener('touchend', () => { drag = false; }, { passive: true });
  (o.scroller || o.box).addEventListener('scroll', () => { if (drag && document.activeElement === input) input.blur(); }, { passive: true });
  o.box.addEventListener('click', e => { if (e.target.closest('[data-clearq]')) { set(''); if (pkFine()) input.focus(); } });
  // a click on a chip or a result keeps the typing where it is (the pointer still goes through, for the furniture drag)
  [o.box, ...(o.keep || [])].forEach(el => el.addEventListener('mousedown', e => { if (document.activeElement === input && !e.target.closest('input')) e.preventDefault(); }));
  return { input, set }; }
// adding a light works like folders: a category row, the families in it, then the sizes of the family you open. Typing in the box
// above skips the folders: every size of every family that fits, at once.
const FX_CATS = ['햇빛', ...new Set(FAMILIES.map(f => f[0]))];
let fxCat = '텅스텐', fxFam = null, fxQ = '', fxShow = 80;
const fxItems = () => fxItems.c || (fxItems.c = [{ id: 'SUN', f: ['햇빛 (태양)', 'sun', '햇빛'], cho: '햇빛 태양', b: '햇빛' }]
  .concat(FAMILIES.flatMap(([cat, fam, ids]) => ids.map(id => ({ id, fam, b: cat, f: [fixName(id), fam, cat, fixTag(id)], cho: fixName(id) + ' ' + fam })))));
const fxSub = id => { const g = GRIPS[id], x = !g && FIX(id); return g ? `${fmt(g.w, 1)}×${fmt(g.h, 1)}m` : `${lmTxt(x.lm)}${x.rgb ? ' · RGB' : ''}`; };
const fxHead = pkHead({ id: 'fxRes', noun: '조명', hint: '조명 찾기 · 600d, 프레넬' }), fxBody = document.createElement('div'); fxBody.className = 'fxbody';
$('#fxAdd').replaceChildren(fxHead, fxBody);
const fxNav = pkNav(fxHead.querySelector('.pkq'), { box: fxBody, head: fxHead, grid: () => true, more: () => { if (!fxQ.trim()) return false; const n = fxShow; fxShow += 80; renderFxAdd(true); return fxShow > n; } });
function renderFxAdd(keep) {
  const q = fxQ.trim(), opt = `role="option" tabindex="-1" aria-selected="false"`; let body, count, short;
  if (q) { const r = pkSearch(q, fxItems(), PK_ALIAS.fx), sh = r.slice(0, fxShow);
    body = r.length ? `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="조명">${sh.map(({ it, via, txt }) => it.id === 'SUN'
      ? `<button data-fx="SUN" class="sunbtn" ${opt}><i class="pthumb sunpic" aria-hidden="true">☀</i><span><b><span class="nm">${pkMark('햇빛 (태양)', txt)}</span></b><small>${via ? '다른 이름 <mark>' + esc(via) + '</mark> · ' : ''}계절 · 시간 · 날씨</small></span></button>`
      : `<button data-fx="${it.id}" ${opt}><i class="pthumb" data-lpic="${it.id}" aria-hidden="true"></i><span><b><span class="nm">${pkMark(fixName(it.id), txt)}</span></b><small>${via ? '다른 이름 <mark>' + esc(via) + '</mark> · ' : ''}${esc(fxSub(it.id))}</small></span></button>`).join('')}</div>${pkMoreHtml(sh.length, r.length)}`
      : pkEmptyHtml(PK_EMPTY.조명(q));
    count = pkSearchCount(q, '조명', r.length, sh.length); short = r.length + '개'; }
  else { const bar = `<div class="seg kr gtabs" aria-label="종류">${FX_CATS.map(c => `<button data-cat="${c}" aria-pressed="${c === fxCat}">${c}</button>`).join('')}</div>`;
    if (fxCat === '햇빛') { body = `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="햇빛"><button data-fx="SUN" class="sunbtn" ${opt}><i class="pthumb sunpic" aria-hidden="true">☀</i><span><b><span class="nm">햇빛 (태양)</span></b><small>계절 · 시간 · 날씨 · 방위</small></span></button></div>`; count = '햇빛 1개'; }
    else if (fxFam) { const f = FAMILIES.find(x => x[1] === fxFam && x[0] === fxCat);
      body = `<div class="fxpath"><button type="button" class="pkmorebtn" data-up="1">‹ 종류</button><b>${f[1]}</b></div><div class="addgrid sizes thumbs" role="listbox" id="fxRes" aria-label="${f[1]}">${f[2].map(id => `<button data-fx="${id}" ${opt}><i class="pthumb" data-lpic="${id}" aria-hidden="true"></i><span><b><span class="nm">${fixTag(id)}</span></b><small>${esc(fxSub(id))}</small></span></button>`).join('')}</div>`;
      count = `${f[1]} ${f[2].length}개`; }
    else { const fs = FAMILIES.filter(f => f[0] === fxCat);
      body = `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="${fxCat}">${fs.map(f => { const ids = f[2];
        return `<button data-fam="${f[1]}" ${opt}><i class="pthumb" data-lpic="${ids[ids.length >> 1]}" aria-hidden="true"></i><span><b><span class="nm">${f[1]}</span><i class="go" aria-hidden="true">›</i></b><small>${ids.length > 1 ? fixTag(ids[0]) + ' – ' + fixTag(ids[ids.length - 1]) : fixTag(ids[0])} · ${ids.length}종</small></span></button>`; }).join('')}</div>`;
      count = `${fxCat} 계열 ${fs.length}개`; }
    body = bar + body; short = ''; }
  const act = keep && fxNav.act && fxNav.act.dataset.fx; fxBody.innerHTML = body; paintPics(fxBody); pkCount(fxHead, count, short);
  fxNav.reset(act ? fxBody.querySelector(`[data-fx="${act}"]`) : null);
}
renderFxAdd();
const fxBox = pkWire(fxHead, { box: fxBody, query: v => { fxQ = v; fxShow = 80; renderFxAdd(); }, focus: () => { pickSheet(true); fxNav.reset(fxNav.act); },
  close: () => { fxBox.input.blur(); pickSheet(false); } });
fxBody.addEventListener('click', e => { if (e.target.closest('[data-more]')) { fxShow += 80; renderFxAdd(true); } });
$('#fxAdd').addEventListener('click', e => {
  const c = e.target.closest('[data-cat]'); if (c) { fxCat = c.dataset.cat; fxFam = null; renderFxAdd(); return; }
  const fm = e.target.closest('[data-fam]'); if (fm) { fxFam = fm.dataset.fam; renderFxAdd(); return; }
  if (e.target.closest('[data-up]')) { fxFam = null; renderFxAdd(); return; }
  const b = e.target.closest('button[data-fx]'); if (!b) return;
  fxBox.input.blur(); pickSheet(false);
  if (b.dataset.fx === 'SUN') { state.set.sun.on = true; selObj = { id: 'SUN', kind: 'light' }; changed(true, true); toast('햇빛을 켰어요. 계절과 시각을 바꾸거나 3D에서 해를 끌어 보세요'); return; }
  if (GRIPS[b.dataset.fx]) return addGrip(b.dataset.fx);
  const s = cur(), k = afKey(s), sb = s[k];
  // start as a 45° key from the camera's left, 2.5 m off the subject
  const a = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z) - 45 * DEG, fx = FIX(b.dataset.fx);
  const l = { id: 'L' + Date.now().toString(36), fx: fx.id, mod: modsFor(fx)[0], x: +(sb.x + Math.sin(a) * 2.5).toFixed(2), y: fixKind(fx.id) === 'bulb' ? 1.0 : 2.2, z: +(sb.z + Math.cos(a) * 2.5).toFixed(2), track: null, dim: 0.5, pan: 0, tilt: -20 }; if (fixKind(fx.id) !== 'bulb') aimLight(l, s, k);
  lightSpot(l, s, sb, k, fixKind(fx.id) !== 'bulb'); shotLights().push(l); selObj = { id: l.id, kind: 'light' }; changed(true, true); topShow(l); toast(`${josa(fx.name, '을', '를')} 놓았어요. 3D 세트에서 끌어 옮기세요`); });
$('#fxSimple').innerHTML = `<div class="addgrid simple thumbs">${SIMPLE_LIGHTS.map(x => `<button data-lrole="${x.k}">${x.fx ? `<i class="pthumb" data-lpic="${x.fx}" data-lmod="${x.mod || ''}" aria-hidden="true"></i>` : '<i class="pthumb sunpic" aria-hidden="true">☀</i>'}<span><b>${x.name}</b><small>${x.desc}</small></span></button>`).join('')}</div>`;
paintPics($('#fxSimple'));
$('#fxSimple').addEventListener('click', e => { const b = e.target.closest('[data-lrole]'); if (!b) return; const x = SIMPLE_LIGHTS.find(v => v.k === b.dataset.lrole);
  if (x.k === 'SUN') { state.set.sun.on = true; selObj = { id: 'SUN', kind: 'light' }; changed(true, true); toast('햇빛을 켰어요. 시간 · 날씨 탭에서 바꿔 보세요'); return; }
  const s = cur(), k = afKey(s), sb = s[k], a = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z) + x.ang * DEG, fx = FIX(x.fx);
  const l = { id: 'L' + Date.now().toString(36), fx: fx.id, role: x.k, mod: x.mod || modsFor(fx)[0], x: +(sb.x + Math.sin(a) * x.dist).toFixed(2), y: x.y, z: +(sb.z + Math.cos(a) * x.dist).toFixed(2), track: null, dim: x.dim, pan: 0, tilt: -20 }; if (!x.free) aimLight(l, s, k);
  if (x.free) { const la = lookAngles(l, { x: sb.x, y: 1.2, z: sb.z }); l.pan = +la.pan.toFixed(1); l.tilt = +la.tilt.toFixed(1); if (x.k === 'bg') { l.pan = +wrap180(l.pan + 180).toFixed(1); l.tilt = 0; } }
  lightSpot(l, s, sb, k, x.k === 'bg' ? null : !x.free); shotLights().push(l); selObj = { id: l.id, kind: 'light' }; changed(true, true); topShow(l); toast(`${josa(x.name, '을', '를')} 놓았어요. 3D에서 끌어 옮기세요`); });
// a new light never lands on one already there: it swings round the subject in 30° steps until it stands clear
function lightSpot(l, s, sb, k, aim) { const taken = () => shotLights(s).some(o => Math.hypot(o.x - l.x, o.z - l.z) < 0.6); if (!taken()) return;
  const r = Math.hypot(l.x - sb.x, l.z - sb.z) || 2.5, a0 = Math.atan2(l.x - sb.x, l.z - sb.z);
  for (const d of [30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]) { l.x = +(sb.x + Math.sin(a0 + d * DEG) * r).toFixed(2); l.z = +(sb.z + Math.cos(a0 + d * DEG) * r).toFixed(2); if (!taken()) break; }
  if (aim) aimLight(l, s, k); else if (aim === false) { const la = lookAngles(l, { x: sb.x, y: 1.2, z: sb.z }); l.pan = +la.pan.toFixed(1); l.tilt = +la.tilt.toFixed(1); } }
// a grip goes between a light and the subject it lights: the selected light, otherwise the brightest one; it faces that light
function gripPlace(g, s = cur()) {
  const L = lightCtx(s), sel = selObj && L.lights.find(li => li.l.id === selObj.id), li = sel || L.lights.slice().sort((a, b) => b.I0 - a.I0)[0], G = GRIPS[g.fx];
  const sb = li && li.l.track ? subjOf(s, li.l.track) : s[afKey(s)], T = { x: sb.x, y: headY(s, sb), z: sb.z };
  const P = li ? li.P : { x: T.x + 2, y: 2.2, z: T.z + 2 }, f = G.kind === 'flag' ? 0.6 : 0.45; // silks and nets sit nearer the light, a flag nearer the subject
  g.x = +(P.x + (T.x - P.x) * f).toFixed(2); g.y = +(P.y + (T.y - P.y) * f).toFixed(2); g.z = +(P.z + (T.z - P.z) * f).toFixed(2);
  const la = lookAngles({ x: g.x, y: g.y, z: g.z }, P); g.pan = +la.pan.toFixed(1); g.tilt = +la.tilt.toFixed(1);
  if (G.kind === 'flag') g.y = +(g.y + G.h * 0.3).toFixed(2); // set a little high, so it cuts the top of the beam (the usual first cut) rather than the face
}
function addGrip(id) { const g = { id: 'G' + Date.now().toString(36), fx: id }; gripPlace(g); shotLights().push(g); selObj = { id: g.id, kind: 'light' }; changed(true, true); topShow(g);
  toast(`${josa(GRIPS[id].name, '을', '를')} 세웠어요. 3D에서 끌어 옮기세요`); }
// empty lists offer the way to add something
document.addEventListener('click', e => { const g = e.target.closest('[data-goadd]'); if (g) paneTab(g.dataset.goadd, 'add'); });
$('#lightList').addEventListener('click', e => { const b = e.target.closest('button:not([data-goadd])'); if (b) { selObj = { id: b.dataset.id, kind: 'light' }; syncSet(); syncBars(); renderWorld(); } });
$('#propList').addEventListener('click', e => { const b = e.target.closest('button:not([data-goadd])'); if (b) { selObj = { id: b.dataset.id, kind: 'prop' }; syncSet(); syncBars(); renderWorld(); } });
$('#roomSeg').innerHTML = [0, 3, 5, 10, 15, 20, 30].map(v => `<button data-py="${v}">${v ? v + '평' : '없음 (야외)'}</button>`).join('');
$('#ceilSeg').innerHTML = [2.4, 2.7, 3.0, 3.6, 4.5].map(v => `<button data-h="${v}">${v}m</button>`).join('');
$('#finSeg').innerHTML = Object.entries(FINISH).map(([k, v]) => `<button data-fin="${k}">${v.name}</button>`).join('');
$('#roomSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const py = +b.dataset.py, r = state.set.room;
  state.set.room = py ? { py, h: r ? r.h : 2.7, fin: r ? r.fin : 'white' } : null; changed(true, true); frameViewer(); });
$('#bgSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.set.bg = b.dataset.bg; changed(true, true); } });
$('#ceilSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b && state.set.room) { state.set.room.h = +b.dataset.h; changed(true, true); } });
$('#finSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b && state.set.room) { state.set.room.fin = b.dataset.fin; changed(true, true); } });
// the catalogue shows each piece as a little 3D picture, like a building game's catalogue: drawn once, from its own model, when first seen
function propThumb(type) { let faces = []; try { faces = propFaces({ id: 'thumb_' + type, type, x: 0, z: 0, yaw: 0, fin: 'white' }); } catch (e) { return ''; } return facesPic(faces); }
// a small picture of a list of faces seen from above at an angle, lit from the upper left; glowing faces are drawn warm white
function facesPic(faces, az = 35, el = 28) { const cv = document.createElement('canvas'), W = 120, H = 84, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); az *= DEG; el *= DEG; const d = { x: Math.sin(az) * Math.cos(el), y: Math.sin(el), z: Math.cos(az) * Math.cos(el) }, r = { x: Math.cos(az), y: 0, z: -Math.sin(az) };
  const u = { x: d.y * r.z - d.z * r.y, y: d.z * r.x - d.x * r.z, z: d.x * r.y - d.y * r.x }, Lt = norm({ x: d.x + 0.4, y: d.y + 0.8, z: d.z - 0.2 }), D = p => p.x * d.x + p.y * d.y + p.z * d.z;
  const pr = p => ({ x: p.x * r.x + p.z * r.z, y: -(p.x * u.x + p.y * u.y + p.z * u.z) }), vis = faces.filter(f => f.m.two || (f.n.x * d.x + f.n.y * d.y + f.n.z * d.z) > 0);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; vis.forEach(f => f.p.forEach(p => { const q = pr(p); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }));
  if (!isFinite(x0)) return ''; const k = Math.min((W - 14) / (x1 - x0 || 1), (H - 12) / (y1 - y0 || 1)), ox = W / 2 - (x0 + x1) / 2 * k, oy = H / 2 - (y0 + y1) / 2 * k;
  vis.map(f => ({ f, z: f.p.reduce((a, p) => a + D(p), 0) / f.p.length })).sort((a, b) => a.z - b.z).forEach(({ f }) => {
    const sh = 0.42 + 0.58 * Math.max(0, f.n.x * Lt.x + f.n.y * Lt.y + f.n.z * Lt.z), c = f.m.emit !== undefined ? `rgba(255,236,196,${f.m.dim ? 0.55 + f.m.dim * 0.4 : 1})` : f.m.rgb ? `rgb(${f.m.rgb.map(v => enc(Math.min(1, v * 1.25 * sh))).join(',')})` : f.m.css || '#888';
    ctx.beginPath(); f.p.forEach((p, i) => { const q = pr(p); i ? ctx.lineTo(ox + q.x * k, oy + q.y * k) : ctx.moveTo(ox + q.x * k, oy + q.y * k); }); ctx.closePath();
    ctx.globalAlpha = f.m.alpha ? Math.max(0.35, f.m.alpha) : 1; ctx.fillStyle = c; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = c; ctx.lineWidth = 0.6; ctx.stroke(); });
  return cv.toDataURL('image/png'); }
// lights and grips: the fixture on its stand, turned three-quarters toward the viewer
function lightPic(id, mod = '') { const key = 'l:' + id + ':' + mod; if (picCache.has(key)) return picCache.get(key); let src = '';
  try { let faces; if (GRIPS[id]) faces = gripFaces({ fx: id, x: 0, y: GRIPS[id].h / 2 + 0.45, z: 0, pan: 0, tilt: 0 });
    else { const fx = FIX(id), y = fixKind(id) === 'bulb' ? 0.6 : 0.75, D = norm({ x: Math.sin(5 * DEG), y: -0.2, z: Math.cos(5 * DEG) });
      faces = fixtureFaces({ l: { id: 'thumb', fx: id, x: 0, y, z: 0, pan: 0, tilt: 0, ...(mod ? { mod } : {}) }, P: { x: 0, y, z: 0 }, D, K: Array.isArray(fx.K) ? 5600 : fx.K, col: [1, 1, 1] });
      if (!/^(bulb|tube|china|balloon)$/.test(fixKind(id))) faces = faces.filter(f => f.p.every(q => q.y > y - 0.3)); } // the head and yoke, not the stand
    src = facesPic(faces, 40, 18); } catch (e) { src = ''; }
  picCache.set(key, src); return src; }
// camera rigs: the rig with the camera on it, at a lens height it can reach
function rigPic(id) { const key = 'r:' + id; if (picCache.has(key)) return picCache.get(key); let src = '';
  try { const r = RIG(id), rg = rigRange(r), y = clamp(1.4, rg.min, Math.min(rg.max, 4)), s = newShot({ rig: id, cam: { x: 0, y, z: -3, pan: 0, tilt: 0, roll: 0 } });
    src = facesPic(rigFaces(s).concat(camFaces(s)), 55, 18); } catch (e) { src = ''; }
  picCache.set(key, src); return src; }
// pictures are drawn as their buttons come into view (a few per frame), so a list opens at once
function paintPic(el) { const src = el.dataset.lpic ? lightPic(el.dataset.lpic, el.dataset.lmod || '') : rigPic(el.dataset.rpic); if (src) el.style.backgroundImage = `url(${src})`; else el.classList.add('nopic'); }
function paintPics(root) { root.querySelectorAll('[data-lpic],[data-rpic]').forEach(el => { if (el.style.backgroundImage) return; const k = el.dataset.lpic ? 'l:' + el.dataset.lpic + ':' + (el.dataset.lmod || '') : 'r:' + el.dataset.rpic;
  if (picCache.has(k) || !picIO) paintPic(el); else picIO.observe(el); }); }
const propSize = v => `${+v.w.toFixed(2)}×${+v.d.toFixed(2)}×${+v.h.toFixed(2)}m`;
$('#propAdd').innerHTML = PROP_GROUPS.map(([t, ids]) => `<div class="cat">${t}</div><div class="addgrid thumbs" role="listbox" aria-label="${t}">${ids.map(k => { const v = PROPS[k];
  return `<button data-prop="${k}" role="option" tabindex="-1" aria-selected="false"><i class="pthumb" data-thumb="${k}" aria-hidden="true"></i><span><b><span class="nm">${v.name}</span></b><small>${propSize(v)}</small></span></button>`; }).join('')}</div>`).join('')
  + '<div class="addgrid thumbs pkresgrid" role="listbox" id="propRes" aria-label="찾은 가구" hidden></div><div class="pkresfoot"></div>';
// thumbnails are drawn as their buttons come into view (a few per frame), so opening the catalogue stays instant
const thumbIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; thumbIO.unobserve(e.target);
  requestAnimationFrame(() => { const src = thumbSrc(e.target.dataset.thumb); if (src) e.target.style.backgroundImage = `url(${src})`; }); }), { rootMargin: '120px' }) : null;
const paintThumbs = root => root.querySelectorAll('[data-thumb]').forEach(el => el.style.backgroundImage || (thumbIO ? thumbIO.observe(el) : (el.style.backgroundImage = `url(${thumbSrc(el.dataset.thumb)})`)));
paintThumbs($('#propAdd'));
groupTabs($('#propAdd'));
// the search box over the catalogue: typing lists every group's pieces that fit (Korean, initial sounds, the English names)
const propItems = PROP_GROUPS.flatMap(([g, ids]) => ids.map(k => ({ id: k, b: g, f: [PROPS[k].name, (EN_PROP[k] || '').replace(/^(an?|the) /, ''), g, k], cho: PROPS[k].name })));
const propHead = pkHead({ id: 'propRes', noun: '가구', hint: '가구 찾기 · 소파, desk' }); propHead.id = 'propFind'; $('#propAdd').before(propHead);
let propQ = '', propShow = 80;
const propNav = pkNav(propHead.querySelector('.pkq'), { box: $('#propAdd'), head: propHead, grid: () => true, more: () => { if (!propQ.trim()) return false; const n = propShow; propShow += 80; propFind(true); return propShow > n; } });
function propFind(keep) { const box = $('#propAdd'), res = $('#propRes'), foot = box.querySelector('.pkresfoot'), q = propQ.trim(); box.classList.toggle('searching', !!q); res.hidden = !q;
  if (!q) { foot.innerHTML = ''; res.innerHTML = ''; const g = box.dataset.g, n = (PROP_GROUPS.find(x => x[0] === g) || [0, []])[1].length; pkCount(propHead, `${g} 가구 ${n}개`, ''); propNav.reset(); return; }
  const r = pkSearch(q, propItems, PK_ALIAS.prop), sh = r.slice(0, propShow), act = keep && propNav.act && propNav.act.dataset.prop;
  res.innerHTML = sh.map(({ it, txt }) => `<button data-prop="${it.id}" role="option" tabindex="-1" aria-selected="false"><i class="pthumb" data-thumb="${it.id}" aria-hidden="true"></i><span><b><span class="nm">${pkMark(PROPS[it.id].name, txt)}</span></b><small>${propSize(PROPS[it.id])}</small></span></button>`).join('');
  foot.innerHTML = r.length ? pkMoreHtml(sh.length, r.length) : pkEmptyHtml(PK_EMPTY.가구(q)); paintThumbs(res);
  pkCount(propHead, pkSearchCount(q, '가구', r.length, sh.length), r.length + '개'); propNav.reset(act ? res.querySelector(`[data-prop="${act}"]`) : null); }
const propBox = pkWire(propHead, { box: $('#propAdd'), query: v => { propQ = v; propShow = 80; propFind(); }, focus: () => { pickSheet(true); propNav.reset(propNav.act); },
  close: () => { propBox.input.blur(); pickSheet(false); } });
$('#propAdd').addEventListener('click', e => { if (e.target.closest('[data-more]')) { propShow += 80; propFind(true); } else if (e.target.closest('.gtabs [data-g], .ax-host')) setTimeout(() => propFind(), 0); });
propFind();
$('#propAdd').addEventListener('click', e => { const b = e.target.closest('button[data-prop]'); if (!b) return; propBox.input.blur(); pickSheet(false); startPlace(b.dataset.prop); });
// building-game drag (mouse · pen): press a picture in the catalogue and drag it onto the 3D stage — the piece follows the pointer over the
// floor and lands where you let go (released anywhere else, it is put back). A plain click still starts placing as before.
let dragProp = null;
$('#propAdd').addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button !== 0) return; const b = e.target.closest('button[data-prop]'); if (b) dragProp = { type: b.dataset.prop, x: e.clientX, y: e.clientY, on: false }; });
addEventListener('pointermove', e => { if (!dragProp) return;
  if (!dragProp.on) { if (Math.hypot(e.clientX - dragProp.x, e.clientY - dragProp.y) < 10) return; dragProp.on = true; if (mode === 'mon') setMode('3d'); startPlace(dragProp.type); document.body.classList.add('dragging-prop'); }
  const w = $('#world').getBoundingClientRect(), over = e.clientX > w.left && e.clientX < w.right && e.clientY > w.top && e.clientY < w.bottom; dragProp.over = over;
  if (over && placing) movePlace(groundHit({ x: e.clientX - w.left, y: e.clientY - w.top }, worldV)); });
addEventListener('pointerup', () => { const d = dragProp; dragProp = null; if (!d || !d.on) return; document.body.classList.remove('dragging-prop');
  if (d.over && placing && !placing.why) confirmPlace(); else if (placing) { cancelPlace(); toast(d.over ? '여기엔 놓을 수 없어요' : '3D 화면 위에 놓아 주세요'); }
  const sw = ev => ev.stopPropagation(); addEventListener('click', sw, true); setTimeout(() => removeEventListener('click', sw, true), 60); }); // the release must not also count as a click
let editLock = null; // the edit pane whose slider is being dragged is not rebuilt mid-drag
['#lightEdit', '#propEdit'].forEach(id => {
  $(id).addEventListener('input', e => { const el = e.target.closest('[data-k]'); if (!el || !selObj) return; const o = findObj(selObj.id); if (!o) return;
    const k = el.dataset.k, v = +el.value, pct = ['dim', 'sx', 'sd', 'sh'].includes(k), MK = { mx: 'sx', md: 'sd', mh: 'sh' }[k]; editLock = id;
    if (MK) { o[MK] = v; el.nextElementSibling.textContent = fmt(v, 2) + 'm'; changed(false); return; } o[k] = pct ? v / 100 : v;
    el.nextElementSibling.textContent = k === 'hour' ? hhmm(v) : k === 'month' ? v + '월' : v + ({ dim: '%', sx: '%', sd: '%', sh: '%', y: 'm', K: 'K', ww: 'm', wh: 'm', sat: '%', sill: 'm', dw: 'm', dh: 'm' }[k] || '°'); changed(false); });
  $(id).addEventListener('change', e => { if (e.target.closest('[data-k]')) { editLock = null; changed(true); } });
  $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !selObj) return;
    if (b.hasAttribute('data-back')) { selObj = null; syncSet(); syncBars(); renderWorld(); return; } const o = findObj(selObj.id); if (!o) return; const d = b.dataset;
    if (d.del && selObj.id === 'SUN') { state.set.sun.on = false; selObj = null; changed(true, true); return; }
    if (d.season) o.month = +d.season; if (d.wx) o.wx = d.wx;
    if (d.tod) setTod(state.set, { rise: 'dawn' }[d.tod] || d.tod);
    if (d.size) { o.sx = o.sd = o.sh = +d.size; }
    if (d.del) { const lt = selObj.kind === 'light', arr = lt ? shotLights() : state.set.props; arr.splice(arr.indexOf(o), 1); selObj = null; changed(true, true);
      if (lt) toast(isGrip(o) ? '그립을 삭제했어요' : '조명을 삭제했어요', { action: undo, label: '실행 취소' }); return; }
    if (d.diff) o.diff = d.diff; if (d.gobo) o.gobo = d.gobo; if (d.gel) o.gel = d.gel; if (d.gripfit) gripPlace(o); if (d.cmode) o.cmode = d.cmode; if (d.aim) aimLight(o, cur()); if (d.track !== undefined) { o.track = d.track || null; if (!o.track) { const L = lightCtx(cur()), li = L.lights.find(x => x.l === o); if (li) { o.pan = +(Math.atan2(li.D.x, li.D.z) / DEG).toFixed(1); o.tilt = +(Math.asin(li.D.y) / DEG).toFixed(1); } } }
    if (d.fin) o.fin = d.fin; if (d.mat) o.mat = d.mat; if (d.rot) o.yaw = ((o.yaw || 0) + 90) % 360;
    if (d.snap) snapPlace(o, { x: o.x, z: o.z });
    changed(true, true); });
});
let lastSel = null;
function syncSet() {
  const s = cur(), set = state.set;
  // picking something in 3D brings up its tab
  const sid = selObj && selObj.id; if (sid !== lastSel) { lastSel = sid;
    if (selObj && selObj.kind === 'light') paneTab('light', 'placed'); else if (selObj && selObj.kind === 'prop') paneTab('set', 'props'); else if (selObj && selObj.kind === 'subj') { poseK = castK = selObj.k; syncPose(); syncCast(); } }
  // equipment
  const ev = shotRig(s), auto = !s.rig || s.rig === 'auto', g = ev.geo;
  $('#rigStat').className = 'rigstat' + (ev.ok ? '' : ' bad');
  $('#rigStat').innerHTML = `<div class="rs-t"><b>${ev.r.name}${auto ? ' · 자동' : ''}</b><span>렌즈 높이 ${fmt(s.cam.y, 2)}m · 가능 ${fmt(ev.rg.min, 2)}–${fmt(ev.rg.max, 2)}m</span>` +
    (ev.ok ? '' : `<span class="warn-t">${ev.why.join(' · ')}</span>`) + `</div><div class="row">` +
    (isCrane(ev.r) ? `<button class="btn sm primary" id="rigCrane" aria-pressed="${craneOn}">${craneOn ? '크레인 조작 끝' : '크레인 움직이기'}</button>` : '') +
    (ev.ok ? '' : `<button class="btn sm" id="rigFit">높이 맞추기</button>`) + (auto ? '' : `<button class="btn sm" id="rigAuto">자동</button>`) + `</div>`;
  const rigBtn = r => { const e = rigEval(r, s); return `<button data-rig="${r.id}" class="${e.ok ? 'ok' : 'no'}" aria-pressed="${!auto && s.rig === r.id}" title="${esc(r.name)}${e.ok ? '' : ' — ' + esc(e.why.join(' · '))}"><i class="pthumb" data-rpic="${r.id}" aria-hidden="true"></i><b>${r.name.replace('텔레스코픽 크레인 ', '텔레크레인 ').replace(/ \(.*\)$/, '')}</b><small>${fmt(e.rg.min, 2)}–${fmt(e.rg.max, r.kind === 'drone' || r.kind === 'cable' ? 0 : 2)}m</small></button>`; };
  $('#rigList').innerHTML = RIG_GROUPS.map(([t, ids]) => `<div class="cat">${t}</div><div class="riglist thumbs">${ids.map(id => rigBtn(RIG(id))).join('')}</div>`).join('');
  paintPics($('#rigList')); groupTabs($('#rigList'), (RIG_GROUPS.find(([, ids]) => ids.includes(ev.r.id)) || [])[0]);
  // lights
  { const t = todOf(set), sn = set.sun; document.querySelectorAll('#todSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tod === t));
    document.querySelectorAll('#wxSeg button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.wx === (sn.wx || 'clear')); b.disabled = !sn.on; });
    document.querySelectorAll('#seasonSeg button').forEach(b => b.setAttribute('aria-pressed', SEASONS.find(x => x[2] === +b.dataset.m)[2] === SEASONS.reduce((m, x) => Math.abs(x[2] - sn.month) < Math.abs(m - sn.month) ? x[2] : m, 99)));
    $('#todSum').textContent = sn.on ? `해 ${hhmm(sn.hour)} · 고도 ${fmt(sunPos(sn.month, sn.hour).el, 0)}°` : t === 'night' ? '밤' : '자연광 없음'; }
  const L = lightCtx(s);
  const sn = set.sun, se = sn.on ? sunEnv(sn) : null;
  $('#lightList').innerHTML = (sn.on ? `<button data-id="SUN" aria-pressed="${!!selObj && selObj.id === 'SUN'}"><span style="color:var(--ink);font-family:var(--f-body);font-size:12.5px"><i class="sw" style="background:${kelvinCss(se.sunK)}"></i>햇빛</span><span>${sn.month}월 ${hhmm(sn.hour)} · 고도 ${fmt(se.el, 0)}° · ${se.el > 0 ? se.sunK + 'K' : '해 짐'}</span></button>` : '') + L.grips.map(g => `<button data-id="${g.id}" aria-pressed="${!!selObj && selObj.id === g.id}"><span style="color:var(--ink);font-family:var(--f-body);font-size:12.5px"><i class="sw" style="background:${{ silk: '#e8e8e4', net: '#555', flag: '#111' }[GRIPS[g.fx].kind]}"></i>${GRIPS[g.fx].name}</span><span>그립 · 높이 ${fmt(g.y, 1)}m</span></button>`).join('') + L.lights.map(li => `<button data-id="${li.l.id}" aria-pressed="${!!selObj && selObj.id === li.l.id}"><span style="color:var(--ink);font-family:var(--f-body);font-size:12.5px"><i class="sw" style="background:${FIX(li.l.fx).rgb && li.l.cmode === 'rgb' || GELS[li.l.gel] && GELS[li.l.gel].t ? lightCss(li.col) : kelvinCss(li.K)}"></i>${lightLabel(li.l)}</span><span>${Math.round((li.l.dim ?? 1) * 100)}% · ${FIX(li.l.fx).rgb && li.l.cmode === 'rgb' ? 'RGB ' + Math.round(li.l.hue ?? 0) + '°' : GELS[li.l.gel] && GELS[li.l.gel].t ? GELS[li.l.gel].name : li.K + 'K'} · ${(modOf(li.l) || { name: fixKind(li.l.fx) === 'leko' ? '패턴 ' + GOBOS[li.l.gobo || 'win'] : '맨 전구' }).name}</span></button>`).join('') || (sn.on ? '' : '<div class="empty"><b>아직 조명이 없어요</b><button class="btn sm" data-goadd="light">조명 추가</button></div>');

  const sl = selObj && selObj.kind === 'light' && shotLights(s).find(l => l.id === selObj.id);
  if (editLock === '#lightEdit') {} else if (selObj && selObj.id === 'SUN' && sn.on) { const p = se.pos, L0 = lux(irr(L, { x: s.A.x, y: 0, z: s.A.z }, UP, null));
    $('#lightEdit').innerHTML = `<div class="edit sunedit"><h4>${'<button class="btn sm ghost" data-back>← 목록</button>'}햇빛</h4>
      ${rangeRow('month', '월', 1, 12, 1, sn.month, sn.month + '월')}
      ${rangeRow('hour', '시각', 4, 21, 1 / 12, sn.hour, hhmm(sn.hour))}
      <div class="lh"><span>날씨</span><div class="seg kr">${Object.entries(WEATHER).map(([k, n]) => `<button data-wx="${k}" aria-pressed="${(sn.wx || 'clear') === k}">${n}</button>`).join('')}</div></div>
      ${rangeRow('north', '북쪽', 0, 345, 15, sn.north || 0, (sn.north || 0) + '°', 0)}
      <div class="row"><button class="btn sm warn" data-del="1">햇빛 끄기</button></div></div>`; }
  else if (sl && isGrip(sl)) { const G = GRIPS[sl.fx], li = L.lights.find(x => x.cuts.includes(sl.id));
    $('#lightEdit').innerHTML = `<div class="edit"><h4><button class="btn sm ghost" data-back>← 목록</button>${G.name}</h4>
      ${rangeRow('y', '높이', 0.3, 6, 0.05, sl.y, fmt(sl.y, 2) + 'm')}
      <div class="xrow"><label>팬</label><input type="range" data-k="pan" min="-180" max="180" step="1" value="${sl.pan || 0}" aria-label="팬"><output>${Math.round(sl.pan || 0)}°</output></div><div class="xrow"><label>틸트</label><input type="range" data-k="tilt" min="-90" max="90" step="1" value="${sl.tilt || 0}" aria-label="틸트"><output>${Math.round(sl.tilt || 0)}°</output></div>
      <div class="row"><button class="btn sm" data-gripfit="1">조명과 인물 사이로</button></div>
      <p class="sum">${G.kind === 'flag' ? '빛 가림' : !li ? '지나가는 조명 없음'
        : `${fixName(li.l.fx).replace(/ \(.*\)/, '')} 빛을 ${G.kind === 'silk' ? '−1스톱 · 확산' : G.t < 0.6 ? '−1스톱' : '−½스톱'}`}</p>
      <div class="row ldel"><button class="btn sm warn" data-del="1">삭제</button></div></div>`; }
  else if (sl) { const fx = FIX(sl.fx), li = L.lights.find(x => x.l === sl), sb = s[afKey(s)], md = modOf(sl, fx), bm = beamOf(sl, fx);
    const dS = Math.hypot(sl.x - sb.x, sl.y - headY(s, sb), sl.z - sb.z), Eon = li.I0 / (dS * dS);
    $('#lightEdit').innerHTML = `<div class="edit"><h4><button class="btn sm ghost" data-back>← 목록</button>${isPro() ? fx.name : lightLabel(sl)}</h4>
      <div class="xrow"><label>밝기</label><input type="range" data-k="dim" min="5" max="100" step="1" value="${Math.round((sl.dim ?? 1) * 100)}" data-def="100" aria-label="밝기"><output>${Math.round((sl.dim ?? 1) * 100)}%</output></div><div class="xrow"><label>높이</label><input type="range" data-k="y" min="0.2" max="8" step="0.05" value="${sl.y}" aria-label="높이"><output>${fmt(sl.y, 1)}m</output></div>
      ${md || fx.rgb ? `<div class="lh modrow" data-pro><span>${md && fx.rgb ? '앞 · 모드' : md ? '앞에 다는 것' : '모드'}</span>${md ? `<select class="modsel" data-mod="1" aria-label="모디파이어">${modsFor(fx).map(id => `<option value="${id}"${md.id === id ? ' selected' : ''}>${MODS[id].name}</option>`).join('')}</select>` : ''}${fx.rgb ? `<div class="seg kr">${[['cct', 'CCT'], ['rgb', 'HSI'], ['gel', '젤']].map(([k, n]) => `<button data-cmode="${k}" aria-pressed="${(sl.cmode || 'cct') === k}">${n}</button>`).join('')}</div>` : ''}</div>` : ''}
      ${bm.range ? '<div data-pro>' + rangeRow('beam', md && md.id === 'fresatt' ? '빔 각 (어태치)' : '스팟 ↔ 플러드', bm.range[0], bm.range[1], 1, bm.v, bm.v + '°') + '</div>' : ''}
      ${fx.rgb && sl.cmode === 'rgb' ? `<div class="xrow"><label>색상</label><input type="range" class="hue" data-k="hue" min="0" max="359" step="1" value="${sl.hue ?? 0}" data-def="0" aria-label="색상"><output>${Math.round(sl.hue ?? 0)}°</output></div><div class="xrow"><label>채도</label><input type="range" data-k="sat" min="0" max="100" step="1" value="${sl.sat ?? 100}" data-def="100" aria-label="채도"><output>${Math.round(sl.sat ?? 100)}%</output></div>`
        : Array.isArray(fx.K) && !(fx.rgb && sl.cmode === 'gel') ? '<div data-pro>' + rangeRow('K', '색온도', fx.K[0], fx.K[1], 100, sl.K ?? 5600, (sl.K ?? 5600) + 'K', fx.K[0] <= 5600 && 5600 <= fx.K[1] ? 5600 : undefined) + '</div>' : ''}
      ${fx.rgb && sl.cmode !== 'gel' ? '' : `<div class="lh"><span>${isPro() ? '젤' : '색'} · ${(GELS[sl.gel || 'none'] || GELS.none || { name: '' }).name}</span><div class="sw gels">${Object.entries(GELS).map(([k, v]) => `<button data-gel="${k}"${!v.t ? ' class="none dk"' : (0.2126 * v.t[0] + 0.7152 * v.t[1] + 0.0722 * v.t[2]) / Math.max(...v.t) < 0.3 ? ' class="dk"' : ''} aria-pressed="${(sl.gel || 'none') === k}" title="${v.name}" aria-label="컬러 ${v.name}" style="--c:${v.t ? linCss(v.t) : kelvinCss(Array.isArray(fx.K) ? sl.K ?? 5600 : fx.K)}"></button>`).join('')}</div></div>`}
      ${fx.gobo ? `<div class="lh" data-pro><span>패턴</span><div class="seg kr">${Object.entries(GOBOS).map(([k, v]) => `<button data-gobo="${k}" aria-pressed="${(sl.gobo || 'win') === k}">${v}</button>`).join('')}</div></div>` : ''}
      ${bm.beam < 360 ? `
      <div class="xrow"><label>팬</label><input type="range" data-k="pan" min="-180" max="180" step="1" value="${sl.pan || 0}" aria-label="팬"><output>${Math.round(sl.pan || 0)}°</output></div><div class="xrow"><label>틸트</label><input type="range" data-k="tilt" min="-90" max="30" step="1" value="${sl.tilt || 0}" aria-label="틸트"><output>${Math.round(sl.tilt || 0)}°</output></div>
      <div class="row"><button class="btn sm" data-aim="1" aria-label="조명을 ${esc(castName(afKey(s)))} 쪽으로 돌리기">${esc(castName(afKey(s)))} 쪽으로 돌리기</button></div>` : ''}
      <div class="row ldel"><button class="btn sm warn" data-del="1">조명 삭제</button></div>
</div>`; }
  else $('#lightEdit').innerHTML = '';
  // room
  const rm = roomInfo();
  document.querySelectorAll('#roomSeg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.py === (rm ? rm.py : 0)));
  document.querySelectorAll('#ceilSeg button').forEach(b => { b.setAttribute('aria-pressed', !!rm && +b.dataset.h === rm.h); b.disabled = !rm; });
  document.querySelectorAll('#finSeg button').forEach(b => { b.setAttribute('aria-pressed', !!rm && b.dataset.fin === rm.fin); b.disabled = !rm; });
  $('#ceilSeg').parentElement.hidden = $('#finSeg').parentElement.hidden = !rm; $('#bgSeg').parentElement.hidden = !!rm;
  document.querySelectorAll('#bgSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.bg === bgOf()));
  if (rm) { const camIn = inRoom(s.cam, rm), outL = L.lights.filter(x => !x.inRoom).length;
    $('#roomInfo').innerHTML = `${rm.py}평 · ${fmt(rm.side, 2)} × ${fmt(rm.side, 2)}m · 천장 ${rm.h}m · 창 ${L.nWin || 0}개` +
      (camIn ? '' : '<br><span class="warn-t">카메라가 방 밖에 있어요</span>') + (outL ? `<br><span class="warn-t">방 밖 조명 ${outL}개는 벽에 막혀요</span>` : ''); }
  else $('#roomInfo').innerHTML = '야외';
  $('#propList').innerHTML = set.props.map(o => `<button data-id="${o.id}" aria-pressed="${!!selObj && selObj.id === o.id}"><span style="color:var(--ink);font-family:var(--f-body);font-size:12.5px">${PROPS[o.type].name}</span><span>${fmt(o.x, 1)}, ${fmt(o.z, 1)} · ${o.yaw || 0}°</span></button>`).join('') || '<div class="empty"><b>아직 가구가 없어요</b><button class="btn sm" data-goadd="set">가구 추가</button></div>';
  const sp = selObj && selObj.kind === 'prop' && set.props.find(o => o.id === selObj.id);
  if (editLock === '#propEdit') {} else if (sp) { const d = PROPS[sp.type], dm = propDims(sp), M = v => fmt(v, 2) + 'm', P = k => Math.round((sp[k] ?? 1) * 100);
    const MR = (k, lab, min, max, v) => rangeRow(k, lab, min, max, 0.05, v, M(v));
    const size = d.free ? (sp.type === 'wall' ? MR('mx', '길이', 0.2, 30, dm.w) + MR('mh', '높이', 0.3, 6, dm.h) + MR('md', '두께', 0.05, 0.6, dm.d)
        : MR('mx', '폭', 0.2, 30, dm.w) + MR('md', '깊이', 0.2, 30, dm.d) + (sp.type === 'block' ? MR('mh', '높이', 0.05, 6, dm.h) : ''))
        + (sp.type === 'wall' ? '' : `<div class="lh"><span>재질</span><div class="seg kr wrap">${Object.entries(BMATS).map(([k, v]) => `<button data-mat="${k}" aria-pressed="${bmatOf(sp) === v}">${v.name}</button>`).join('')}</div></div>`)
      : sp.type === 'flatwin' ? rangeRow('ww', '창 너비', 0.5, 2.4, 0.05, dm.ww, M(dm.ww)) + rangeRow('wh', '창 높이', 0.4, 1.8, 0.05, dm.wh, M(dm.wh)) + rangeRow('sill', '창턱 높이', 0.1, 1.4, 0.05, dm.sill, M(dm.sill))
      : sp.type === 'flatdoor' ? rangeRow('dw', '문 너비', 0.7, 1.8, 0.05, dm.dw, M(dm.dw)) + rangeRow('dh', '문 높이', 1.9, 2.6, 0.05, dm.dh, M(dm.dh))
      : rangeRow('sx', '폭', 50, 200, 5, P('sx'), P('sx') + '%', 100) + rangeRow('sd', '깊이', 50, 200, 5, P('sd'), P('sd') + '%', 100) + rangeRow('sh', '높이', 50, 200, 5, P('sh'), P('sh') + '%', 100) +
        '';
    $('#propEdit').innerHTML = `<div class="edit"><h4><button class="btn sm ghost" data-back>← 목록</button>${d.name} <span class="hint">${fmt(dm.w, 2)}×${fmt(dm.d, 2)}×${fmt(dm.h, 2)}m</span></h4>
      ${size}
      ${rangeRow('yaw', '방향', 0, 345, 15, sp.yaw || 0, (sp.yaw || 0) + '°')}
      ${d.wall ? `<div class="lh"><span>마감</span><div class="seg kr">${Object.entries(FINISH).map(([k, v]) => `<button data-fin="${k}" aria-pressed="${(sp.fin || 'white') === k}">${v.name}</button>`).join('')}</div></div>` : ''}
      <div class="row">${d.wall && rm ? '<button class="btn sm" data-snap="1">가까운 벽에 붙이기</button>' : ''}<button class="btn sm warn" data-del="1">삭제</button></div></div>`; }
  else $('#propEdit').innerHTML = '';
  document.querySelectorAll('.ptab').forEach(t => t.classList.toggle('editing', !!t.querySelector('.edit'))); // for browsers without :has()
}
$('#rigList').addEventListener('click', e => { const b = e.target.closest('button[data-rig]'); if (b) { cur().rig = b.dataset.rig; changed(true); } });
$('#rigStat').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const s = cur();
  if (b.id === 'rigCrane') return craneToggle();
  if (b.id === 'rigAuto') { s.rig = 'auto'; craneOn = false; changed(true); syncBars(); }
  if (b.id === 'rigFit') { const rg = rigRange(RIG(s.rig)); s.cam.y = +clamp(s.cam.y, rg.min, rg.max).toFixed(2); changed(true); } });
let showFC = false;
$('#gFC').onclick = () => { showFC = !showFC; $('#gFC').setAttribute('aria-pressed', showFC); $('#fcLegend').hidden = !showFC; vsz = null; drawMonitor(); syncShowBtns(); };

/* ---------- sync panels ---------- */
function syncPanels() { try { syncShotPick(); } catch (e) {} try { syncPose(); } catch (e) { console.error(e); } 
  const s = cur(), o = optics(s), S = SENSOR(), act = document.activeElement;
  $('#fOut').textContent = `${fmt(s.f, s.f < 10 ? 2 : s.f < 100 ? 1 : 0).replace(/\.0+$/, '')}mm`;
  { const fl = [...document.querySelectorAll('#ticks button')].map(b => +b.dataset.f).filter(x => x > 0), kt = KIT();
    $('#fRange').min = kt.id === 'free' || !fl.length ? 0 : f2r(fl[0]); $('#fRange').max = kt.id === 'free' || !fl.length ? 1000 : f2r(fl[fl.length - 1]);
    $('#fRange').dataset.marks = JSON.stringify(fl.map(x => [f2r(x), String(x)])); $('#fRange').dataset.span = kt.id === 'free' ? 3.4 : Math.max(1.2, fl.length / 4.5); }
  $('#fRange').value = f2r(s.f);
  $('#eqOut').textContent = `35mm 환산 ${Math.round(o.eq)}mm · 수평 ${fmt(o.hf / DEG)}°${state.squeeze > 1 ? ` · 스퀴즈 ${state.squeeze}x` : ''}`;
  document.querySelectorAll('#ticks button').forEach(b => b.setAttribute('aria-pressed', Math.abs(+b.dataset.f - s.f) < 0.01));
  document.querySelectorAll('#fPresets button').forEach(b => b.setAttribute('aria-pressed', Math.abs(+b.dataset.f - o.eq) < 1.5));
  document.querySelectorAll('#keepSeg button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.keep === '1') === (state.keepSize === true)));
  const st = stopsFor(s), nv = thirdOfN(st, s.N); $('#nRange').max = (st.length - 1) * 3; $('#nRange').value = nv; $('#nOut').textContent = stopTxt(s.N);
  $('#nRange').dataset.marks = JSON.stringify(st.map((x, i) => [i * 3, String(x)])); $('#nRange').dataset.span = Math.max(1.2, st.length / 4);
  $('#nRuler').innerHTML = st.map((x, i) => `<button data-ni="${i}" aria-pressed="${nv === i * 3}" aria-label="${stopTxt(x)}"><b>${x}</b></button>`).join('');
  { const kf = KIT().id === 'free'; $('#stopSeg').hidden = !kf; document.querySelectorAll('#stopSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.stop === stopKind()));
    $('#nAlt').innerHTML = `조리개 표기<small>${stopKind() === 'f' ? `사진 렌즈 · 노출은 ${stopAlt(s.N)} 상당` : `시네 렌즈 · 심도는 ${stopAlt(s.N)} 상당`}</small>`; }
  // only what needs saying: a lens kit that doesn't cover the sensor
  const kt = KIT(), recD = Math.hypot(o.iw / (state.squeeze || 1), o.ih), ls = $('#lensSum'), vig = kt.id !== 'free' && recD > kt.circle;
  if (act !== $('#kitSel')) syncKitSel();
  const km = keepMsg && keepMsg.s === s ? keepMsg : null;
  ls.textContent = vig ? `비네팅 (이미지 서클 ${kt.circle}mm)` : km ? km.t : state.keepSize === true ? '' : ''; ls.classList.toggle('warn-t', vig || !!(km && km.warn));
  document.querySelectorAll('#focusSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.fo === (s.focus === 'M' ? 'M' : 'AF')));
  $('#afRow').hidden = s.focus === 'M';
  const afKeys = ['auto', ...subjKeys(s)]; if ($('#afSeg').dataset.keys !== afKeys.join()) { $('#afSeg').dataset.keys = afKeys.join(); $('#afSeg').innerHTML = afKeys.map(k => `<button data-af="${k}">${k === 'auto' ? '가운데' : k}</button>`).join(''); }
  document.querySelectorAll('#afSeg button').forEach(b => { const k = b.dataset.af; b.setAttribute('aria-pressed', (s.afT || 'auto') === k); b.disabled = k !== 'auto' && k !== 'A' && !(s[k] && s[k].on); });
  { const P = curProf(), t = RING.angle(P, o.fd), sn = ringSens(P, o.fd), inf = o.fd >= 999;
    $('#fdOut').textContent = inf ? '∞' : `${fmtM(o.fd)} · ${DIOPT.of(o.fd).toFixed(2)} D`; $('#fdRange').value = Math.round((1 - t / P.throw) * 1000);
    if ($('#fdRange').dataset.prof !== P.throw + ':' + KIT().id + ':' + s.f) { $('#fdRange').dataset.prof = P.throw + ':' + KIT().id + ':' + s.f;
      const pos = d => Math.round((1 - RING.angle(P, d) / P.throw) * 1000), ds = [0.3, 0.5, 0.7, 1, 1.5, 2, 3, 5, 10];
      const mk = ds.map(d => [pos(d), d < 1 ? String(d).replace(/^0/, '') : String(d)]).filter(([v], i, a) => v > 0 && v < 1000 && (!i || Math.abs(v - a[i - 1][0]) > 25)); mk.push([pos(1e6), '∞']);
      $('#fdRange').dataset.marks = JSON.stringify(mk); $('#fdRange').dataset.span = 2.6; }
    $('#ringSum').textContent = `링 ${Math.round(t)}° / ${Math.round(P.throw)}° · 지금 1°에 ${!isFinite(sn.mPerDeg) ? '∞' : sn.mPerDeg < 0.01 ? (sn.mPerDeg * 1000).toFixed(1) + 'mm' : fmtM(sn.mPerDeg)} (${sn.dPerDeg.toFixed(3)} D) · ${P.input === 'fbw' ? '전자식 링 (속도 반응 · 가상 모델)' : '기계식 링'} · 곡선: ${P.cSrc}`;
    const ta = $('#lcalTxt'), key = `${KIT().id}:${s.f}`; if (document.activeElement !== ta && ta.dataset.key !== key) { ta.dataset.key = key; const c = calPoints(key); ta.value = c ? c.map(([u, a]) => `${isFinite(u) ? u : 'inf'} ${a}`).join('\n') : ''; ta.placeholder = '0.5 270\n1 140\n2 70\ninf 0'; } }
  const fs = $('#focusSum');
  fs.textContent = o.tooClose ? `초점 불가 · 최소 초점거리 ${fmtM(o.mod)}` : `심도 ${fmtM(o.near)} – ${fmtM(o.far)}${isFinite(o.far) ? ` (${fmtM(o.far - o.near)})` : ''}`;
  fs.classList.toggle('warn-t', o.tooClose);
  // DOF bar on a log distance scale 0.3m – 100m
  const lx = d => clamp(Math.log(d / 0.3) / Math.log(100 / 0.3), 0, 1) * 100;
  $('#dofbar').innerHTML = `<div class="zone" style="left:${lx(o.near)}%;right:${100 - lx(isFinite(o.far) ? o.far : 1e4)}%"></div><div class="fp" style="left:calc(${lx(o.fd)}% - 1px)"></div>` +
    [0.5, 1, 2, 5, 10, 30].map(d => `<span class="lab" style="left:calc(${lx(d)}% + 2px)">${d}m</span>`).join('');
  // the camera distance per focal length at the same subject size
  const cp = compression(s, o);
  $('#cmpOut').textContent = `${autoSize(s, o) || '현재'} 기준`;
  let fl = kitFocals(); if (!fl.some(f => Math.abs(f - s.f) < 0.01)) fl.push(s.f); fl.sort((a, b) => a - b);
  if (fl.length > 8) { const keep = new Set(fl.filter(f => Math.abs(f - s.f) < 0.01)); for (let i = 0; i < 7; i++) keep.add(fl[Math.round(i * (fl.length - 1) / 6)]); fl = fl.filter(f => keep.has(f)); }
  const rows = fl.map(cp.at), mx = Math.max(...rows.map(r => r.d), 0.01);
  $('#cmpViz').innerHTML = rows.map(r => `<div class="br${Math.abs(r.f - s.f) < 0.01 ? ' on' : ''}"><span>${fmt(r.f, r.f < 20 ? 1 : 0)}mm</span><i style="width:${clamp(r.d / mx * 100, 1, 100)}%"></i><span>${fmtM(r.d)}</span></div>`).join('');
  syncCast(); syncProduction();
  document.querySelectorAll('[data-move]').forEach(b => b.setAttribute('aria-pressed', b.dataset.move === s.move));
  document.querySelectorAll('[data-aspect]').forEach(b => b.setAttribute('aria-pressed', b.dataset.aspect === state.aspect));
  for (const [id, k] of [['#fAction', 'action'], ['#fDialogue', 'dialogue'], ['#fNote', 'note']]) if (act !== $(id)) $(id).value = s[k];
  $('#durOut').textContent = s.dur + '초'; $('#durOut').classList.toggle('chg', s.dur !== 3); $('#durRs').hidden = s.dur === 3;
  for (const [id, end, w] of [['#durM', s.dur <= 1, '최소'], ['#durP', s.dur >= 120, '최대']]) { const b = $(id); b.setAttribute('aria-disabled', end); b.setAttribute('aria-label', `샷 길이 1초 ${id === '#durM' ? '줄이기' : '늘리기'}${end ? ', ' + w : ''}`); }
  { const c = canon(() => cur()); document.querySelectorAll('#easeSeg button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.ease === (c.ease || 'ease')); b.disabled = !c.end; });
    const mv = kfShown(c); $('#easeRow').hidden = $('#kfSum').hidden = !mv; $('#kfSum').textContent = mv ? canon(() => kfSummary(cur())) : ''; } // speed and the start→end summary only for a shot that moves
  syncAxis(s); syncOrder(); syncTech();
  if (act !== $('#title')) $('#title').value = state.title;
  syncSensorSel();
  syncExposure(); syncCamVals(); syncSet();
}

/* ---------- moves / fields ---------- */
// the 15 moves in five groups by what moves: the chips and their wiring stay as they were, only drawn under a heading each
const MOVE_GRPS = [['고정·회전', ['static', 'pan', 'tilt', 'whip']], ['이동', ['dollyin', 'dollyout', 'track', 'arc']], ['높이', ['crane', 'craned']], ['렌즈', ['zoom', 'zoomout', 'rack']], ['손', ['steadi', 'hand']]];
$('#moves').dataset.radio = '[data-move]'; $('#moves').setAttribute('aria-label', '무빙');
$('#moves').innerHTML = MOVE_GRPS.map(([t, ks], i) => `<div class="mvgrp" role="group" aria-labelledby="mvg${i}"><span class="mvhd" id="mvg${i}">${t}</span>${ks.map(k => MOVES.find(m => m.k === k)).map(m => `<button class="chip" data-move="${m.k}"><b>${m.en}</b><small>${m.ko}</small></button>`).join('')}</div>`).join('');
// picking a move gives the shot that move's default end (people keep their blocking); static / handheld keep only the blocking
$('#moves').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; kfReset(); const s = cur(), m = b.dataset.move, keep = s.end && s.end.actors;
  s.move = m; const auto = autoEnd(s, m);
  if (auto) { if (keep) for (const k of Object.keys(keep)) if (!(m === 'steadi' && k === afKey(s))) auto.actors[k] = keep[k]; s.end = auto; }
  else if (s.end) { const moved = Object.keys(keep || {}).some(k => s[k] && Math.hypot(keep[k].x - s[k].x, keep[k].z - s[k].z) > 0.05); s.end = moved ? { ...endFrom(s), actors: keep } : null; }
  changed(true, true); if (auto) toast(`${MOVES.find(x => x.k === m).ko}: 끝 위치를 만들었어요 — [끝]에서 다듬고 ▶로 확인하세요`); });
$('#aspectSeg').innerHTML = ASPECTS.map(a => `<button data-aspect="${a.k}">${a.k}</button>`).join('');
$('#aspectSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.aspect = b.dataset.aspect; vsz = null; changed(true, true); });
/* ---------- casting ---------- */
// B joins facing A; the others stand in a half ring beside A, each a step further round, looking the same way
function toggleSub(k) { const s = cur(), sb = s[k] || (s[k] = castSlot(s, k)); sb.on = !sb.on;
  if (sb.on) Object.assign(sb, castSlot(s, k), { on: true });
  else if (s.afT === k) s.afT = 'auto';
  changed(true, true); }
function addCast() {
  const k = CAST_KEYS.find(x => !castKeys().includes(x)); if (!k) { toast('인물은 8명까지 넣을 수 있어요'); return; }
  const n = CAST_KEYS.indexOf(k); state.cast[k] = { who: n % 2 ? 'f' : 'm', age: 'adult', outfit: 0 };
  state.shots.forEach(sh => { if (!sh[k]) sh[k] = castSlot(sh, k); }); castK = k; toggleSub(k);
}
function removeCast(k) {
  if (CAST0[k]) return; delete state.cast[k];
  state.shots.forEach(sh => { delete sh[k]; if (sh.afT === k) sh.afT = 'auto'; }); state.shots.forEach(sh => shotLights(sh).forEach(l => { if (l.track === k) l.track = 'A'; }));
  castK = 'A'; selObj = null; changed(true, true); syncBars(); toast(`${k}를 캐스트에서 뺐어요`, { label: '되돌리기', action: undo });
}
$('#lightEdit').addEventListener('change', e => { const m = e.target.closest('select[data-mod]'), o = m && selObj && findObj(selObj.id); if (!o) return; o.mod = m.value; delete o.diff; delete o.beam; changed(true, true); });
let castK = 'A';
function syncCast() { const s = cur(); const ae = document.activeElement; if (ae && ae.classList && ae.classList.contains('cname')) return; // don't rebuild under the cursor
  // one person at a time behind A / B / C buttons, so the tab fits
  if (!castKeys().includes(castK)) castK = 'A';
  const pick = `<div class="seg kr wide castpick">${castKeys().map(k => `<button data-ck="${k}" aria-pressed="${k === castK}" class="${k === 'A' || (s[k] && s[k].on) ? '' : 'out'}"><i style="background:${CAST_COL[k]}"></i>${k}</button>`).join('')}${castKeys().length < CAST_KEYS.length ? '<button data-addcast="1" aria-label="인물 추가">＋</button>' : ''}</div>`;
  $('#castList').innerHTML = pick + [castK].map(k => { const c = castOf(k), sb = s[k], on = k === 'A' || !!(sb && sb.on), dog = c.who === 'dog', pal = FURS;
    return `<div class="castcard${on ? '' : ' off'}" data-k="${k}">
      <div class="ch"><span class="badge" style="background:${CAST_COL[k]}">${k}</span>${on ? `<input class="cname" maxlength="12" placeholder="${c.who === 'dog' ? '이름 (예: 콩이)' : '배역 이름 (예: 지수)'}" value="${esc(c.name || '')}" aria-label="${k} 이름">` : `<b>${castType(k)}</b>`}${k === 'A' ? '' : `<button class="btn sm" data-on="1">${on ? '이 샷에서 빼기' : '이 샷에 넣기'}</button>`}${CAST0[k] ? '' : `<button class="btn sm warn" data-rmcast="1" aria-label="${k} 삭제">삭제</button>`}</div>
      ${on ? `
      <div class="seg kr" aria-label="종류">${Object.entries(WHO).map(([w, n]) => `<button data-who="${w}" aria-pressed="${c.who === w}">${n}</button>`).join('')}</div>
      ${dog ? `<div class="seg kr" aria-label="크기">${Object.entries(DOG_SIZES).map(([z, n]) => `<button data-dsize="${z}" aria-pressed="${(c.size || 'm') === z}">${n}</button>`).join('')}</div>`
        : `<div class="seg kr" aria-label="나이">${Object.entries(AGES).map(([a, n]) => `<button data-age="${a}" aria-pressed="${(c.age || 'adult') === a}">${n}</button>`).join('')}</div><div class="lh"><span class="mini">키</span>${heightCtl(k)}</div>
      <div class="lh"><span class="mini">체형</span><div class="seg kr" aria-label="체형">${Object.entries(BUILDS).map(([v, n]) => `<button data-build="${v}" aria-pressed="${(BUILDS[c.build] ? c.build : 'normal') === v}">${n}</button>`).join('')}</div></div>`}
      ${dog ? `<div class="lh"><span class="mini">털색</span><div class="sw">${pal.map((rgb, i) => `<button data-outfit="${i}" aria-pressed="${c.outfit % pal.length === i}" style="background:${linCss(rgb)}" aria-label="${FUR_NAMES[i]}"></button>`).join('')}</div></div>` : ''}` : ''}
    </div>`; }).join(''); }
$('#castList').addEventListener('input', e => { const t = e.target; if (!t.classList.contains('cname')) return; const k = t.closest('.castcard').dataset.k;
  (state.cast[k] = state.cast[k] || { ...CAST0[k] }).name = t.value; save(); syncHud(); syncBars(); renderWorld(); updateSum(); });
$('#castList').addEventListener('change', e => { if (e.target.classList.contains('cname')) { e.target.blur(); changed(true, true); } });
$('#castList').addEventListener('click', e => { const b = e.target.closest('button'), card = e.target.closest('.castcard'); if (b && b.dataset.ck) { castK = b.dataset.ck; syncCast(); return; } if (b && b.dataset.addcast) return addCast(); if (b && b.dataset.rmcast) return removeCast(card.dataset.k); if (!b || !card) return;
  const k = card.dataset.k, s = cur(), d = b.dataset, c = state.cast[k] = state.cast[k] || { ...CAST0[k] };
  if (d.on) { toggleSub(k); return; }
  if (d.who) { if (c.who !== d.who) { c.outfit = 0; delete c.height; } c.who = d.who; } if (d.age) { c.age = d.age; delete c.height; } if (d.dsize) c.size = d.dsize;
  if (d.hd) { if (b.getAttribute('aria-disabled') === 'true') return; c.height = clamp(castHeight(k) + +d.hd, 90, 220); } if (d.build) c.build = d.build;
  if (d.hrs) { delete c.height; changed(true, true); toast(`키를 기본값 ${castHeight(k)}cm로 되돌렸어요`, { action: undo, label: '실행 취소', name: '키 되돌리기 취소' }); return; }
  if (d.outfit) c.outfit = +d.outfit; if (d.pose) setPose(s[k], d.pose);
  changed(true, true); });
[['#fAction', 'action'], ['#fDialogue', 'dialogue'], ['#fNote', 'note']].forEach(([id, k]) => $(id).addEventListener('input', e => { cur()[k] = e.target.value; save(); updateBoardIfOpen(); }));
$('#title').addEventListener('input', e => { state.title = e.target.value; save(); });
$('#durM').onclick = () => { const s = cur(); if (s.dur <= 1) return; s.dur = Math.max(1, s.dur - 1); changed(true); };
$('#durP').onclick = () => { const s = cur(); if (s.dur >= 120) return; s.dur = Math.min(120, s.dur + 1); changed(true); };
$('#durRs').onclick = () => { const s = cur(); s.dur = 3; changed(true); toast('샷 길이를 기본값 3초로 되돌렸어요', { action: undo, label: '실행 취소', name: '샷 길이 되돌리기 취소' }); $('#durP').focus(); };
// −/+ keys repeat while held: after 400 ms every 100 ms, after 1.5 s every 50 ms; a slide of more than 10 px (a scroll) or letting go stops it.
// The click that ends a held press is swallowed, so a hold never adds one step more than it showed.
var holdHist = 0;
{ let rep = null; const stop = () => { if (!rep) return; clearTimeout(rep.t); rep = null; if (holdHist === 2) { holdHist = 0; histCommit(); updateCurrentCard(); } holdHist = 0; };
  // the panel may rebuild its row on each step (the actor card does): find the same button again by what it is
  const selOf = b => b.id ? '#' + b.id : b.dataset.hd && b.closest('.castcard') ? `.castcard[data-k="${b.closest('.castcard').dataset.k}"] [data-hd="${b.dataset.hd}"]` : null;
  document.addEventListener('pointerdown', e => { const b = e.target.closest('.dur button, .hstep button, #tlDurM, #tlDurP, #crIn, #crOut, #scFm, #scFp'); if (!b || e.button > 0 || b.classList.contains('c2rs')) return; stop();
    const r = rep = { b, sel: selOf(b), x: e.clientX, y: e.clientY, t0: performance.now(), n: 0 };
    const tick = () => { if (rep !== r) return; if (!r.b.isConnected) r.b = r.sel && document.querySelector(r.sel); if (!r.b || r.b.disabled || r.b.getAttribute('aria-disabled') === 'true') return stop();
      holdHist = holdHist || 1; r.n++; r.b.click(); r.t = setTimeout(tick, performance.now() - r.t0 > 1500 ? 50 : 100); };
    r.t = setTimeout(tick, 400); }, true);
  document.addEventListener('pointermove', e => { if (rep && Math.hypot(e.clientX - rep.x, e.clientY - rep.y) > 10) stop(); }, true);
  for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, e => { if (ev === 'blur' && e.target !== window) return; if (rep && rep.n) { const n = rep; setTimeout(() => { if (n === held) held = null; }, 0); held = n; } stop(); }, true);
  let held = null; document.addEventListener('click', e => { const t = e.target.closest('button'); if (held && e.isTrusted && t && (t === held.b || (held.sel && t.matches(held.sel)))) { e.stopImmediatePropagation(); e.preventDefault(); held = null; } }, true); }


/* ---------- 180° line panel ---------- */
function syncAxis(s = cur()) {
  const ax = axisOf(), keys = castKeys().filter(k => k === 'A' || state.shots.some(x => x[k] && x[k].on)), pairs = [];
  keys.forEach((a, i) => keys.slice(i + 1).forEach(b => pairs.push([a, b])));
  $('#axPair').innerHTML = pairs.slice(0, 6).map(([a, b]) => `<button data-a="${a}" data-b="${b}" aria-pressed="${ax.a === a && ax.b === b}">${a}–${b}</button>`).join('') || '<span class="mini">인물이 둘 이상 필요해요</span>';
  const solo = !pairs.length; $('#axEmpty').hidden = !solo; $('#axPair').closest('.ptab').classList.toggle('solo', solo);
  $('#axMaster').innerHTML = state.shots.slice(0, 12).map((x, i) => `<button data-id="${x.id}" aria-pressed="${(ax.master || state.shots[0].id) === x.id}">S${String(i + 1).padStart(2, '0')}</button>`).join('');
  const c = axisCheck(s), msg = { ok: '✓ 같은 쪽', cross: '⚠ 가상선을 넘었어요', intent: '의도적으로 넘김', online: '선 위', none: '판단 안 함' }[c.state];
  $('#axStat').textContent = c.master && c.state === 'ok' ? '이 샷이 기준 샷이에요 — 이 카메라 쪽이 허용 쪽이 돼요' : msg; $('#axStat').className = 'axstat ' + c.state;
  $('#axCross').checked = !!s.cross; $('#axCross').disabled = c.state !== 'cross' && c.state !== 'intent'; $('#axShow').checked = ax.show;
}
$('#axAdd').addEventListener('click', () => { const s = cur(); if (castKeys().includes('B') && !(s.B && s.B.on)) toggleSub('B'); else addCast(); });
$('#axPair').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.axis = { ...axisOf(), a: b.dataset.a, b: b.dataset.b }; changed(true, true); buildStrip(); } });
$('#axMaster').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { state.axis = { ...axisOf(), master: b.dataset.id }; changed(true, true); buildStrip(); } });
$('#axCross').addEventListener('change', e => { cur().cross = e.target.checked; changed(true, true); });
$('#axShow').addEventListener('change', e => { state.axis = { ...axisOf(), show: e.target.checked }; changed(true, true); buildStrip(); });
$('#easeSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; canon(() => { cur().ease = b.dataset.ease; }); changed(true); });
// one line about what changes from start to end: camera travel, lens, height, focus target, who walks how far
function kfSummary(s) { const e = s.end; if (!e) return ''; const d = Math.hypot(e.cam.x - s.cam.x, e.cam.z - s.cam.z), parts = [];
  if (d > 0.05) parts.push(`카메라 ${fmt(d, 1)}m 이동`); if (Math.abs(e.cam.y - s.cam.y) > 0.05) parts.push(`높이 ${fmt(s.cam.y, 2)}→${fmt(e.cam.y, 2)}m`);
  if (Math.abs(wrap180(e.cam.pan - s.cam.pan)) > 1) parts.push(`팬 ${Math.round(wrap180(e.cam.pan - s.cam.pan))}°`);
  if (Math.abs(e.f - s.f) > 0.5) parts.push(`${fmt(s.f, 0)}→${fmt(e.f, 0)}mm`); if (e.afT !== s.afT) parts.push(`초점 ${s.afT}→${e.afT}`);
  for (const k of Object.keys(e.actors || {})) { const a = e.actors[k]; if (s[k] && (k === 'A' || s[k].on)) { const m = Math.hypot(a.x - s[k].x, a.z - s[k].z); if (m > 0.05) parts.push(`${castName(k)} ${fmt(m, 1)}m`); } }
  const ev = frameEvents(s); return (parts.join(' · ') || '시작과 끝이 같아요') + (ev.length ? ' · ' + eventTxt(ev) : ''); }
/* ---------- strip ---------- */
function thumbSize() { const asp = aspectV(), H = phone.matches ? 40 : 54; return { W: Math.round(H * asp), H }; }
function drawThumb(cv, s) { if (phone.matches) return; const { W, H } = thumbSize(), dpr = devicePixelRatio || 1; // upright phones show compact cards without a picture
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); renderShot(ctx, W, H, s, { labels: false, lit: state.lit !== false, slot: 'thumb' }); }
function buildStrip() {
  const st = $('#strip');
  st.innerHTML = state.shots.map((s, i) => `<div class="card" data-id="${s.id}" aria-current="${i === state.sel}" tabindex="0">
    <canvas></canvas><span class="no">S${String(i + 1).padStart(2, '0')}</span><span class="grip" title="끌어서 순서 변경">⋮⋮</span>
    <div class="m">${cardMeta(s)}</div></div>`).join('') + `<button class="card add" id="addCard">+ 샷 추가</button>`;
  st.querySelectorAll('.card[data-id]').forEach((el, i) => drawThumb(el.querySelector('canvas'), state.shots[i]));
  $('#addCard').onclick = addShot; updateSum();
}
function updateCurrentCard() { const el = $(`.card[data-id="${cur().id}"]`); if (!el) return buildStrip();
  drawThumb(el.querySelector('canvas'), cur()); el.querySelector('.m').innerHTML = cardMeta(cur());
  // the 180° verdict of every shot can change with this one (the reference shot, or the people), so refresh all the badges
  state.shots.forEach(s => { const c = $(`.card[data-id="${s.id}"] .m`); if (c && s !== cur()) c.innerHTML = cardMeta(s); }); updateSum(); syncStripCur(); }
// wide screens: a timeline over the shot list — each shot as long as it lasts, a ruler in seconds, and a playhead (moves while playing)
function syncTimeline() { const tl = $('#tl'); if (!tl || !wide.matches) return; const total = state.shots.reduce((a, s) => a + Math.max(1, s.dur || 3), 0) || 1;
  const step = total > 120 ? 30 : total > 40 ? 10 : 5, ticks = []; for (let t = step; t < total; t += step) ticks.push(`<i class="tl-tick" style="left:${t / total * 100}%"><span>${mmss(t)}</span></i>`);
  tl.innerHTML = state.shots.map((s, i) => `<button class="tl-seg" data-i="${i}" style="flex-grow:${Math.max(1, s.dur || 3)}" aria-current="${i === state.sel}" title="S${String(i + 1).padStart(2, '0')} · ${s.dur}초 · ${moveName(s)}">
    <b>S${String(i + 1).padStart(2, '0')}</b><span>${s.dur}s${s.move !== 'static' ? ' · ' + moveName(s) : ''}</span></button>`).join('') + ticks.join('') + '<i class="tl-ph" aria-hidden="true"></i>';
  tlHead(state.shots.slice(0, state.sel).reduce((a, s) => a + Math.max(1, s.dur || 3), 0) / total); }
$('#tl').addEventListener('click', e => { const b = e.target.closest('.tl-seg'); if (b) select(+b.dataset.i); });
wide.addEventListener('change', () => syncTimeline());
function updateSum() { syncStripCur(); syncTimeline(); const t = state.shots.reduce((a, s) => a + s.dur, 0), tt = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  $('#sum').textContent = `${state.shots.length}컷 · ${tt}`;
  const sm = $('#sceneMeta'), full = [`${state.shots.length}컷 · 총 ${tt}`, todLabel(), `${fpsNow()}fps`, SENSOR().name.split(' (')[0], state.aspect, KIT().id === 'free' ? '자유 렌즈' : KIT().name].filter(Boolean).join(' · ');
  sm.dataset.full = full; sm.title = full; sm.textContent = isPro() && !small() ? `${state.shots.length}컷 · 총 ${tt}` : full; } // 프로 PC: the long line lives in the tooltip
$('#strip').addEventListener('click', e => { const c = e.target.closest('.card[data-id]'); if (c) select(state.shots.findIndex(s => s.id === c.dataset.id)); });
$('#strip').addEventListener('keydown', e => { const c = e.target.closest('.card[data-id]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); } });
if (window.Sortable) Sortable.create($('#strip'), { animation: 150, handle: '.grip', filter: '.add', draggable: '.card[data-id]', ghostClass: 'sortable-ghost',
  onEnd() { const id = cur().id, order = [...$('#strip').querySelectorAll('.card[data-id]')].map(el => el.dataset.id);
    state.shots.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); state.sel = state.shots.findIndex(s => s.id === id); save(); histCommit(); buildStrip(); renderAll(); } });
function select(i) { if (play) stopPlay(); kfReset(); state.sel = clamp(i, 0, state.shots.length - 1); save(); syncStripCur();
  document.querySelectorAll('.card[data-id]').forEach((el, j) => el.setAttribute('aria-current', j === state.sel)); renderAll(); if (view === 'edit') frameViewer();
  const el = document.querySelector('.card[aria-current="true"]'), st = $('#strip'); if (el) st.scrollLeft = el.offsetLeft - st.offsetLeft - st.clientWidth / 2 + el.clientWidth / 2; }
// the new shot picks up where this one is shown: its end, when the end is being edited (the next shot continues the move)
// a new shot picks up where the last one ended: a shot that moves hands on its end (camera, lens, focus, where everyone stands and how)
function addShot() { kfReset(); const s = JSON.parse(JSON.stringify(cur())), e = s.end;
  if (e && endDiffers(s)) { if (e.cam) Object.assign(s.cam, e.cam); if (e.f) s.f = e.f; if (e.afT) s.afT = e.afT;
    for (const k of Object.keys(e.actors || {})) if (s[k]) { const a = e.actors[k]; Object.assign(s[k], { x: a.x, z: a.z, face: a.face }); if (a.pose) s[k].pose = a.pose; } }
  Object.assign(s, { id: mkId(), action: '', dialogue: '', note: '', move: 'static', takes: 1, order: nextOrder(), end: null, cross: false });
  state.shots.splice(state.sel + 1, 0, s); state.sel++; save(); buildStrip(); renderAll(); updateBoardIfOpen(); toast(`S${String(state.sel + 1).padStart(2, '0')} 추가됨 — 앞 샷의 카메라와 배치를 이어받았어요`); }
$('#dupBtn').onclick = () => { kfReset(); const s = JSON.parse(JSON.stringify(cur())); s.id = mkId(); s.order = nextOrder(); state.shots.splice(state.sel + 1, 0, s); state.sel++; save(); buildStrip(); renderAll(); updateBoardIfOpen(); toast('복제됨'); };
$('#delBtn').onclick = () => { kfReset(); if (state.shots.length === 1) state.shots[0] = newShot({ f: cur().f }); else { state.shots.splice(state.sel, 1); state.sel = Math.min(state.sel, state.shots.length - 1); }
  save(); histCommit(); buildStrip(); renderAll(); updateBoardIfOpen(); toast('샷 삭제됨', { label: '되돌리기', action: undo, ms: 5000 }); };

// the end keyframe in the shot list: end lens and height, focus target start→end, camera travel, who walks how far
function endCols(s) { const e = s.end; if (!e) return ['', '', s.afT === 'auto' ? '자동' : s.afT, '', ''];
  const walks = Object.keys(e.actors || {}).filter(k => s[k] && (k === 'A' || s[k].on)).map(k => [k, Math.hypot(e.actors[k].x - s[k].x, e.actors[k].z - s[k].z)]).filter(([, m]) => m > 0.05);
  return [`${fmt(e.f, e.f < 20 ? 1 : 0)}mm`, `${fmt(e.cam.y, 2)}m`, e.afT !== s.afT ? `${s.afT}→${e.afT}` : s.afT === 'auto' ? '자동' : s.afT, fmt(Math.hypot(e.cam.x - s.cam.x, e.cam.y - s.cam.y, e.cam.z - s.cam.z), 1),
    walks.map(([k, m]) => `${castName(k)} ${fmt(m, 1)}m`).join(', ')]; }
function specList(s) { const o = optics(s), sz = autoSize(s, o), an = autoAngle(s), mv = { ...(MOVES.find(m => m.k === s.move) || MOVES[0]), ko: moveName(s) };
  const dist = o.fish ? '피시아이' : `왜곡 ${o.k > 0 ? '+' : ''}${fmt(o.k * 100, 1)}%`, cp = compression(s, o);
  const text = [sz ? `${sz} ${SIZES[sz].ko}` : '—', an.ko + (an.dutch ? ' · 더치' : ''), `${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)}`, `H ${fmt(o.hf / DEG)}°`, `높이 ${fmt(s.cam.y, 2)}m`];
  if (o.fish || Math.abs(o.k) >= 0.005) text.push(dist);
  const rg = shotRig(s); text.push(rg.r.name + (rg.ok ? '' : ' ✕'));
  const cast = subjKeys(s).map(k => castName(k)).join('·');
  return { o, mv, dist, cp, text, cast }; }
let boardGen = 0, boardW = 0; // boardGen: bumped by every full redraw elsewhere, so cached pictures never outlive a change
function boardPrintHtml(s, sp) { return `<div class="specs"><span class="mv">${esc(sp.cast)}</span>${sp.text.map(t => `<span>${esc(t)}</span>`).join('')}<span>${s.dur}초</span>${s.move !== 'static' ? `<span class="mv">${esc(sp.mv.ko)}</span>` : ''}${s.end ? `<span class="mv">${esc(kfSummary(s))}</span>` : ''}</div>
        ${s.action ? `<p>${esc(s.action)}</p>` : ''}${s.dialogue ? `<p class="dl">${esc(s.dialogue)}</p>` : ''}${s.note ? `<p class="hint">${esc(s.note)}</p>` : ''}`; }
function boardRow(s, i) { const sp = specList(s), n = `S${String(i + 1).padStart(2, '0')}`, last = i === state.shots.length - 1;
  const ta = (k, lab, ph) => `<label class="bfield"><span>${lab}</span><textarea data-bf="${k}" rows="1" placeholder="${ph}">${esc(s[k] || '')}</textarea></label>`;
  return `<article class="bcard brow" data-i="${i}" data-id="${esc(s.id)}">
    <div class="bside"><span class="bgrip" title="끌어서 순서 바꾸기" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg></span>
      <button class="bno" type="button" title="${n}을 3D로 열기">${n}</button>
      <button class="bmv" type="button" data-mv="-1" aria-label="${n} 위로"${i ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button><button class="bmv" type="button" data-mv="1" aria-label="${n} 아래로"${last ? ' disabled' : ''}><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></div>
    <div class="bpics"><button class="bpic" type="button" aria-label="${n} 3D로 열기"><canvas data-i="${i}"></canvas></button>${s.ref ? `<figure class="bref"><img src="${s.ref.img}" alt="${n} 현장 사진"><figcaption>${esc(s.ref.lens)}${s.ref.dir != null ? ` · ${s.ref.dir}°` : ''}</figcaption><button class="bxref" type="button" aria-label="${n} 현장 사진 지우기">✕</button></figure>` : ''}</div>
    <div class="bmain">
      <div class="binfo"><b>${esc(sp.text[0])} · ${esc(sp.text[1])} · ${Math.round(s.f)}mm</b><span>${esc(sp.mv.ko)} · ${s.dur}초${sp.cast ? ' · ' + esc(sp.cast) : ''}</span></div>
      <div class="bedit">${ta('action', '액션', '인물이 하는 일')}${ta('dialogue', '대사', '대사')}${ta('note', '메모', '연출 메모')}</div>
      <div class="bprompt"><div class="bph"><span>프롬프트 · ${aiKind === 'vid' ? '영상' : '이미지'}</span><button class="btn sm bcopy" type="button" aria-label="${n} 프롬프트 복사">복사</button></div><pre class="bptext">${esc(boardPrompt(i))}</pre></div>
      <div class="bprint">${boardPrintHtml(s, sp)}</div>
    </div></article>`; }
function buildBoard() {
  const a = document.activeElement, keep = a && a.closest && a.closest('#board textarea[data-bf]') ? { id: a.closest('.brow').dataset.id, f: a.dataset.bf, s: a.selectionStart, e: a.selectionEnd } : null;
  const ids = new Set(state.shots.map(x => x.id)); [...boardPics.keys()].forEach(k => { if (!ids.has(k)) boardPics.delete(k); });
  const asp = aspectV(); boardW = $('#board').clientWidth; $('#boardTitle').textContent = state.title || '제목 없는 씬'; $('#boardMeta').textContent = $('#sceneMeta').dataset.full;
  document.querySelectorAll('#bKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === (aiKind === 'vid' ? 'vid' : 'img')));
  $('#board').innerHTML = state.shots.map((s, i) => boardRow(s, i)).join('') + '<button class="btn bnew" id="bAdd" type="button">＋ 샷 추가</button>';
  $('#board').querySelectorAll('textarea[data-bf]').forEach(boardFit);
  // pictures are drawn as their rows come into view (a long board opens at once) and reused while the shot and set are unchanged
  if (boardIO) boardIO.disconnect();
  const cvs = [...$('#board').querySelectorAll('canvas')]; cvs.forEach(cv => { cv.style.aspectRatio = String(asp); cv.style.height = 'auto'; });
  if (keep) { const t = $(`#board .brow[data-id="${CSS.escape(keep.id)}"] textarea[data-bf="${keep.f}"]`); if (t) { t.focus(); try { t.setSelectionRange(keep.s, keep.e); } catch (er) {} } }
  if (window.IntersectionObserver) { boardIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { boardIO.unobserve(e.target); boardDraw(e.target); } }), { root: $('#boardView'), rootMargin: '400px 0px' }); cvs.forEach(cv => boardIO.observe(cv)); }
  else cvs.forEach(boardDraw);
}
 let boardIO = null;
function boardDraw(cv) { if (!cv.isConnected || cv.dataset.drawn) return; const s = state.shots[+cv.dataset.i]; if (!s) return;
  const asp = aspectV(), W = Math.max(1, cv.clientWidth), H = Math.round(W / asp), dpr = devicePixelRatio || 1;
  const key = JSON.stringify([s, state.set, state.cast, state.sensor, state.kit, state.squeeze, state.blur, state.lit, asp, W, dpr, !!gl, boardGen]); cv.width = W * dpr; cv.height = H * dpr; cv.dataset.drawn = '1';
  const ctx = cv.getContext('2d'), hit = boardPics.get(s.id);
  if (hit && hit.key === key) { ctx.drawImage(hit.cv, 0, 0); return; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); renderShot(ctx, W, H, s, { blur: state.blur, lit: state.lit !== false, slot: 'board' }); if (s.end) boardEndInset(ctx, W, H, s);
  const keep = document.createElement('canvas'); keep.width = cv.width; keep.height = cv.height; keep.getContext('2d').drawImage(cv, 0, 0); boardPics.set(s.id, { key, cv: keep }); }
addEventListener('beforeprint', () => { if (view === 'board') boardDrawAll(); });
// a moving or blocked shot's card: the end frame as an inset in the corner, with an arrow from start to end
function boardEndInset(ctx, W, H, s) { const w = Math.round(W * 0.36), h = Math.round(H * 0.36), dpr = devicePixelRatio || 1, cv = document.createElement('canvas');
  cv.width = w * dpr; cv.height = h * dpr; const c2 = cv.getContext('2d'); c2.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderShot(c2, w, h, shotAt(s, 1), { labels: false, move: false, lit: state.lit !== false, slot: 'boardEnd' });
  const x = W - w - 6, y = H - h - 6; ctx.save(); ctx.fillStyle = '#E8A317'; ctx.fillRect(x - 2, y - 2, w + 4, h + 4); ctx.drawImage(cv, x, y, w, h);
  ctx.font = '700 10px "Pretendard Variable", sans-serif'; ctx.textBaseline = 'top'; ctx.fillStyle = '#1a1300'; ctx.fillRect(x, y, 30, 14); ctx.fillStyle = '#fff'; ctx.fillText('END', x + 3, y + 2);
  ctx.strokeStyle = '#E8A317'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 30, y + h / 2); ctx.lineTo(x - 8, y + h / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 6, y + h / 2); ctx.lineTo(x - 13, y + h / 2 - 5); ctx.lineTo(x - 13, y + h / 2 + 5); ctx.fillStyle = '#E8A317'; ctx.fill(); ctx.restore(); }
function updateBoardIfOpen() { if (view === 'board') buildBoard(); }
function setView(v) { if (play) stopPlay(); if (v === 'board') kfReset(); view = v; $('.app').classList.toggle('boarding', v === 'board'); if (v === 'board') { openPane(null); craneOn = false; } $('#boardBtn').setAttribute('aria-pressed', v === 'board'); $('#editBtn').setAttribute('aria-pressed', v === 'edit'); $('#boardView').hidden = v !== 'board';
  if (v === 'board') buildBoard(); else { vsz = null; wsz = null; renderAll(); } }
$('#boardBtn').onclick = () => setView('board'); $('#editBtn').onclick = () => setView('edit');
// open a shot from the storyboard in the 3D edit view (in three views the 3D pane becomes the active one)
function boardOpen(i) { select(i); setView('edit'); setMode('3d'); }
function boardMove(from, to) { if (to < 0 || to >= state.shots.length || from === to) return; const id = cur().id, [sh] = state.shots.splice(from, 1); state.shots.splice(to, 0, sh);
  state.sel = state.shots.findIndex(x => x.id === id); save(); histCommit(); buildStrip(); buildBoard(); const r = $(`#board .brow[data-i="${to}"] .bmv[data-mv="${to > from ? 1 : -1}"]`), r2 = $(`#board .brow[data-i="${to}"] .bno`); (r && !r.disabled ? r : r2) && (r && !r.disabled ? r : r2).focus(); }
$('#board').addEventListener('click', e => { const row = e.target.closest('.brow'), i = boardIdx(row);
  if (e.target.closest('#bAdd')) { select(state.shots.length - 1); $('#addBtn').click(); if (view === 'board') { buildBoard(); const t = $(`#board .brow[data-i="${state.shots.length - 1}"] textarea[data-bf="action"]`); if (t) t.focus(); } return; } // the button sits under the last row: the new shot goes at the end
  if (i < 0) return;
  if (e.target.closest('.bxref')) { delete state.shots[i].ref; changed(true); buildBoard(); return; }
  if (e.target.closest('.bpic, .bno')) return boardOpen(i);
  const mv = e.target.closest('.bmv'); if (mv) return boardMove(i, i + +mv.dataset.mv);
  if (e.target.closest('.bcopy')) { const t = row.querySelector('.bptext').textContent, n = `S${String(i + 1).padStart(2, '0')}`;
    const fail = () => { const pre = row.querySelector('.bptext'), r = document.createRange(); r.selectNodeContents(pre); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); toast('복사가 막혔어요. 선택된 글을 복사해 주세요'); };
    try { navigator.clipboard.writeText(t).then(() => toast(`${n} 프롬프트를 복사했어요`), fail); } catch (er) { fail(); } } });
$('#board').addEventListener('input', e => { const t = e.target.closest('textarea[data-bf]'); if (!t) return; const row = t.closest('.brow'), i = boardIdx(row), s = state.shots[i]; if (!s) return;
  s[t.dataset.bf] = t.value; save(); boardFit(t); row.querySelector('.bptext').textContent = boardPrompt(i); row.querySelector('.bprint').innerHTML = boardPrintHtml(s, specList(s)); });
$('#bKind').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; aiKind = b.dataset.k === 'vid' ? 'vid' : 'img'; buildBoard(); });
if (window.Sortable) Sortable.create($('#board'), { animation: 150, handle: '.bgrip', draggable: '.brow', ghostClass: 'sortable-ghost',
  onEnd(ev) { if (ev.oldIndex === ev.newIndex) return; const order = [...$('#board').querySelectorAll('.brow')].map(el => el.dataset.id), id = cur().id;
    state.shots.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); state.sel = state.shots.findIndex(x => x.id === id); save(); histCommit(); buildStrip(); buildBoard(); } });
// one menu for everything that leaves the app: copy, CSV, print, link, files, plus help and reset
function xMenu(open = $('#xMenu').hidden) { if (open) { if (typeof appMenu === 'function' && !$('#appMenu').hidden) appMenu(false); if (play) stopPlay(); kfReset(); syncKfBar(); } $('#xMenu').hidden = !open; $('#exportBtn').setAttribute('aria-expanded', open); if (!open) $('#copyFallback').hidden = true; }
$('#exportBtn').onclick = e => { e.stopPropagation(); xMenu(); };
$('#xMenu').addEventListener('click', e => { if (e.target.closest('button') && !['resetBtn'].includes(e.target.closest('button').id)) setTimeout(() => { if ($('#copyFallback').hidden) xMenu(false); }, 0); });
document.addEventListener('pointerdown', e => { if (!$('#xMenu').hidden && !e.target.closest('#xMenu,#exportBtn')) xMenu(false); });
// app menu: mode, tutorial, focus practice, calculators and key help (moved out of the export menu, which keeps only export)
function appMenu(open = $('#appMenu').hidden) { $('#appMenu').hidden = !open; $('#appMenuBtn').setAttribute('aria-expanded', open); if (open) { xMenu(false); const r = $('#appMenuBtn').getBoundingClientRect(); Object.assign($('#appMenu').style, { left: Math.round(r.left) + 'px', right: 'auto' }); } }
$('#appMenuBtn').onclick = () => appMenu();
$('#appMenu').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.id !== 'resetBtn') setTimeout(() => appMenu(false), 0); });
$('#appHome').onclick = () => $('#homeBtn').click(); $('#appScout').onclick = () => { appMenu(false); $('#scoutOpen').click(); };
document.addEventListener('pointerdown', e => { if (!$('#appMenu').hidden && !e.target.closest('#appMenu,#appMenuBtn')) appMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#appMenu').hidden) { e.stopPropagation(); appMenu(false); $('#appMenuBtn').focus(); } }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#xMenu').hidden) { e.stopPropagation(); xMenu(false); $('#exportBtn').focus(); } }, true); // Esc closes the export menu before the panel
$('#csvBtn').onclick = () => saveCsv();
$('#printBtn').onclick = () => { if (view !== 'board') setView('board'); openPane(null); boardDrawAll(); setTimeout(() => window.print(), 350); };

/* ---------- copy / reset ---------- */
// the shot list as rows: shared by the clipboard copy (tab separated) and the CSV file
function shotTable() {
  const S = SENSOR();
  const head = ['샷', '인물', '사이즈', '앵글', '초점거리', '조리개', '셔터', '수평 화각', '왜곡', '배경 확대비', '카메라 높이', '팬/틸트/롤', '초점 거리', '무빙', '끝 렌즈', '끝 높이', '초점 대상', '카메라 이동(m)', '인물 동선', '길이(초)', '액션', '대사', '메모'];
  const rows = state.shots.map((s, i) => { const sp = specList(s);
    return [`S${String(i + 1).padStart(2, '0')}`, sp.cast, sp.text[0], sp.text[1], fmt(s.f, s.f < 20 ? 1 : 0) + 'mm', stopTxt(s.N), `${s.shutter ?? 180}° (1/${shutterSpeed(s.shutter ?? 180)})`, fmt(sp.o.hf / DEG) + '°', sp.dist, `${fmt(sp.cp.ratio, 2)}× (배경 +${fmtM(sp.cp.B)})`, fmt(s.cam.y, 2) + 'm',
      `${fmt(s.cam.pan, 0)}° / ${fmt(s.cam.tilt, 0)}° / ${fmt(s.cam.roll, 0)}°`, fmtM(sp.o.fd), sp.mv.ko, ...endCols(s), s.dur, s.action, s.dialogue, s.note].map(v => String(v ?? '').replace(/\s+/g, ' ')); });
  const cast = castKeys().filter(k => k === 'A' || state.shots.some(x => x[k] && x[k].on)).map(k => `${k}${castName(k) !== k ? ' ' + castName(k) : ''} (${castType(k)})`).join(', ');
  const meta = [state.title, `시간대: ${todLabel()}`, `${fpsNow()}fps`, `배역: ${cast}`, `카메라: ${S.name} (${S.mode}) ${fmt(S.w, 2)}×${fmt(S.h, 2)}mm · ${state.aspect}${state.squeeze > 1 ? ` · 아나모픽 ${state.squeeze}x` : ''} · 렌즈: ${KIT().name}`];
  return { meta, head, rows };
}
// no clipboard (iframe, http, old Safari): show the text in settings, focused and selected, so a long-press copy is one step
function copyFallback(text) {
  xMenu(true);
  const box = $('#copyFallback'); box.hidden = false; box.innerHTML = '<p class="mini" style="margin:4px 0">길게 눌러 복사하세요.</p><textarea class="copybox" readonly></textarea>';
  const ta = box.querySelector('textarea'); ta.value = text;
  requestAnimationFrame(() => { ta.scrollIntoView({ block: 'center' }); ta.focus({ preventScroll: true }); ta.select(); try { ta.setSelectionRange(0, text.length); } catch (e) {} });
  toast('자동 복사가 막혀 있어 설정에 글을 띄웠어요'); }
function copyShotList() {
  const { meta, head, rows } = shotTable(), text = `${meta.join('\n')}\n${head.join('\t')}\n${rows.map(r => r.join('\t')).join('\n')}` + rentalText();
  const fb = () => copyFallback(text);
  try { navigator.clipboard.writeText(text).then(() => toast('샷 리스트를 복사했어요 — 스프레드시트에 붙여넣으세요'), fb); } catch (e) { fb(); }
}
$('#copyBtn').onclick = copyShotList;
// CSV with a BOM so Excel opens the Korean text as UTF-8
async function saveCsv() {
  const { meta, head, rows } = shotTable(), q = v => /[",\r\n]/.test(v = String(v)) ? `"${v.replace(/"/g, '""')}"` : v;
  const csv = '\uFEFF' + [...meta.map(m => q(m)), '', head.map(q).join(','), ...rows.map(r => r.map(q).join(','))].join('\r\n') + '\r\n';
  const name = fileName().replace(/\.previo$/, '') + ' 샷리스트.csv';
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) { try { await dl.save({ filename: name, data: csv }); toast(`${name} 저장했어요`); } catch (e) { toast('저장을 취소했어요'); } return; }
  downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name); toast(`${name} 저장했어요`); }

function rentalText() {
  const groups = {}; state.shots.forEach((sh, i) => { const e = shotRig(sh); (groups[e.r.id] = groups[e.r.id] || { r: e.r, shots: [] }).shots.push(`S${String(i + 1).padStart(2, '0')}`); });
  const rm = roomInfo(), env = envNow();
  return `\n\n카메라 장비\n` + Object.values(groups).map(g => `${g.r.name}\t${g.shots.join(', ')}`).join('\n') +
    `\n\n조명 (${rm ? `${rm.py}평 실내, 천장 ${rm.h}m, ${FINISH[rm.fin].name}` : `야외 · ${env.name}`})\n` +
    [...new Map(state.shots.flatMap(sh => shotLights(sh).filter(l => !isGrip(l))).map(l => [l.id, l])).values()].map(l => `${FIX(l.fx).name}\t${Math.round((l.dim ?? 1) * 100)}%\t${(modOf(l) || { name: '—' }).name}\t높이 ${fmt(l.y, 2)}m`).join('\n') +
    (state.set.props.length ? `\n\n세트 가구\n` + state.set.props.map(o => PROPS[o.type].name).join(', ') : '');
}
// the shot strip folds down to one slim row so the stage gets the height back; remembered per device
function stripFold(fold) {
  $('.shots').classList.toggle('folded', fold); $('#stripToggle').setAttribute('aria-expanded', !fold);
  try { localStorage.setItem('framecontis.strip', fold ? '0' : '1'); } catch (e) {}
  syncStripCur(); wsz = null; vsz = null; requestAnimationFrame(() => { fitApp(); renderAll(); });
}
function syncStripCur() { requestAnimationFrame(() => { const c = document.querySelector('#strip .card[aria-current="true"]'); if (c && phone.matches) try { c.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } catch (e) {} }); const s = cur(); if (s) $('#stripCur').textContent = `S${String(state.sel + 1).padStart(2, '0')} · ${(z => z ? document.documentElement.classList.contains('lite') ? SIZES[z].ko : z : '—')(autoSize(s, optics(s)))} · ${fmt(s.f, s.f < 20 ? 1 : 0)}mm`;
  document.querySelectorAll('#tl .tl-seg').forEach(b => b.setAttribute('aria-current', +b.dataset.i === state.sel)); } // the timeline marks the picked shot too
$('#snav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(state.sel + +b.dataset.nav); });
$('#stripToggle').onclick = () => stripFold(!$('.shots').classList.contains('folded'));
try { if (localStorage.getItem('framecontis.strip') === '0') { $('.shots').classList.add('folded'); $('#stripToggle').setAttribute('aria-expanded', 'false'); } } catch (e) {}
let resetArm = null;
$('#resetBtn').onclick = () => { const b = $('#resetBtn');
  if (!resetArm) { b.textContent = '모두 지울까요? 한 번 더'; b.classList.add('warn'); resetArm = setTimeout(() => { resetArm = null; b.textContent = '처음부터 새로 시작'; b.classList.remove('warn'); }, 3500); return; }
  clearTimeout(resetArm); resetArm = null; b.textContent = '처음부터 새로 시작'; b.classList.remove('warn'); xMenu(false); appMenu(false);
  state.shots = [newShot({ f: roundF(35 * imageArea().iw / 36) })]; state.sel = 0; state.title = '새 씬';
  save(); buildStrip(); renderAll(); updateBoardIfOpen(); fitViewer('fit'); toast('빈 콘티로 시작합니다'); };

function enFixture(fx) { const k = fixKind(fx.id);
  if (/^hmi/.test(fx.id)) return 'HMI'; if (k === 'fresnel') return /^dedo/.test(fx.id) ? 'small tungsten spotlight' : /^(red|blonde)/.test(fx.id) ? 'open-face tungsten light' : 'tungsten fresnel';
  return { cob: 'LED spotlight', panel: 'LED panel', tube: 'LED tube light', bulb: 'practical lamp in frame', china: 'paper lantern (china ball)', balloon: 'balloon light', leko: 'ellipsoidal spotlight' }[k] || 'light'; }
function hueWord(c) { const m = Math.max(...c), n = Math.min(...c); if (m - n < 0.12 * m) return null; const [r, g, b] = c.map(v => v / m);
  let h = r === 1 ? ((g - b) / (1 - Math.min(g, b) || 1)) * 60 : g === 1 ? 120 + ((b - r) / (1 - Math.min(r, b) || 1)) * 60 : 240 + ((r - g) / (1 - Math.min(r, g) || 1)) * 60; h = (h + 360) % 360;
  return h < 15 || h >= 340 ? 'red' : h < 40 ? 'orange' : h < 65 ? 'yellow' : h < 160 ? 'green' : h < 200 ? 'cyan' : h < 255 ? 'blue' : h < 290 ? 'purple' : 'magenta'; }
// where something is, seen from the subject: in front, from the side, from behind; on screen left or right; how high
function dirWords(s, from, T, ko) {
  const B = shotBasis(s), toL = norm({ x: from.x - T.x, y: 0, z: from.z - T.z }), toC = norm({ x: s.cam.x - T.x, y: 0, z: s.cam.z - T.z });
  const a = Math.acos(clamp(dot(toL, toC), -1, 1)) / DEG, right = dot(toL, B.r) > 0, el = Math.atan2(from.y - T.y, Math.hypot(from.x - T.x, from.z - T.z)) / DEG;
  const hi = el > 55 ? 0 : el > 25 ? 1 : el < -8 ? 3 : 2, side = ko ? (right ? '화면 오른쪽' : '화면 왼쪽') : (right ? 'screen right' : 'screen left');
  const h = (ko ? ['바로 위에서', '높은 곳에서', '머리 높이에서', '아래에서'] : ['from directly above', 'from high', 'at head height', 'from below'])[hi];
  const text = ko ? (a < 25 ? `카메라 쪽 정면에서, ${h}` : a < 70 ? `${side} 45° 앞에서, ${h}` : a < 115 ? `${side} 옆에서, ${h}` : `뒤쪽 ${side}에서, ${h}`)
    : (a < 25 ? `from near the camera, ${h}` : a < 70 ? `from ${side}, about 45° to the front, ${h}` : a < 115 ? `from ${side} at the side, ${h}` : `from behind on ${side}, ${h}`);
  return { a, text };
}
function lookWords(k, ko) { const c = castOf(k);
  if (c.who === 'dog') { const fur = FURS[c.outfit % FURS.length]; return ko ? `${{ s: '소형', m: '중형', l: '대형' }[c.size || 'm']} ${colorName(fur, 'ko')} 강아지` : `a ${{ s: 'small', m: 'medium-sized', l: 'large' }[c.size || 'm']} ${colorName(fur)} dog`; }
  const f = c.who === 'f', age = c.age || 'adult', b = BUILDS[c.build] ? c.build : 'normal';
  if (ko) return [BUILD_KO[b], KO_AGE[age] || AGES[age], f ? '여성' : '남성'].filter(Boolean).join(' ');
  const who = f ? (age === 'child' ? 'girl' : 'woman') : (age === 'child' ? 'boy' : 'man');
  return [age === 'senior' ? 'an elderly' : age === 'teen' ? 'a teenage' : age === 'child' ? 'a young' : 'an adult', BUILD_EN[b], who].filter(Boolean).join(' ');
}
function promptParts(s, lang = 'en') {
  const ko = lang === 'ko', o = optics(s), B = shotBasis(s), L = lightCtx(s), sz = autoSize(s, o), an = autoAngle(s), keys = subjKeys(s), WB = s.wb || 5600;
  const scr = p => { const d = sub3(p, B.P), z = dot(d, B.f); return z > 0.1 ? { x: dot(d, B.r) / z / o.tanH, y: dot(d, B.u) / z / o.tanV, z } : null; };
  const third = x => ko ? (x < -0.45 ? '화면 왼쪽 1/3' : x < -0.1 ? '중앙에서 약간 왼쪽' : x > 0.45 ? '화면 오른쪽 1/3' : x > 0.1 ? '중앙에서 약간 오른쪽' : '화면 중앙')
    : (x < -0.45 ? 'on the left third of the frame' : x < -0.1 ? 'just left of centre' : x > 0.45 ? 'on the right third of the frame' : x > 0.1 ? 'just right of centre' : 'in the centre of the frame');
  // people: who they are (sex, age, build), how they stand, where in frame and which way they face
  const people = keys.map(k => { const c = castOf(k), sb = s[k], nm = (c.name || '').trim(), q = scr({ x: sb.x, y: headY(s, sb), z: sb.z });
    const fa = sb.face * DEG, toC = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z), da = Math.abs(((fa - toC) / DEG + 540) % 360 - 180), fi = da < 30 ? 0 : da < 75 ? 1 : da < 115 ? 2 : 3;
    const facing = (ko ? ['카메라를 정면으로 봄', '3/4 측면', '옆모습', '뒷모습'] : ['facing the camera', 'in three-quarter view', 'in profile', 'with their back to the camera'])[fi];
    const out = !q || Math.abs(q.x) > 1.05, pose = ko ? KO_POSE[sb.pose || 'stand'] : EN_POSE[sb.pose || 'stand'];
    return { k, out, look: lookWords(k, ko), line: `${k}${nm ? ` (${nm})` : ''}: ${lookWords(k, ko)}, ${pose}${c.who !== 'dog' && EXPRS[sb.expr] ? ', ' + (ko ? EXPR_KO : EXPR_EN)[sb.expr] : ''}, ${facing}, ${out ? (ko ? '화면 밖' : 'outside the frame') : third(q.x)}` }; });
  // the place, and the time of day — only from the time-of-day field and the weather
  const rm = roomInfo(), t = todOf(), wx = state.set.sun.wx || 'clear', daylight = t !== 'night' && t !== 'studio';
  const place = ko ? (rm ? `실내: 약 ${Math.round(rm.area)}㎡ 방, ${FINISH[rm.fin].name} 벽, 천장 ${rm.h}m${L.nWin ? `, 창 ${L.nWin}개` : ''}` : `야외${backdropOn() ? ': ' + BG_KO[bgOf()] : ''}`)
    : (rm ? `Interior: a room of about ${Math.round(rm.area)} m² with ${EN_FIN[rm.fin] || 'plain'} walls and a ${rm.h} m ceiling${L.nWin ? `, ${L.nWin} window${L.nWin > 1 ? 's' : ''}` : ''}` : `Exterior${backdropOn() ? ': ' + BG_EN[bgOf()] : ': an open outdoor location'}`);
  const time = ko ? `${TODS[t]}${daylight ? `, ${WEATHER[wx]}` : ''}` : `${TOD_EN[t]}${daylight ? { clear: ', clear sky', partly: ', scattered clouds', overcast: ', overcast sky' }[wx] : ''}`;
  const props = [...new Set(state.set.props.filter(p => { const d = propDims(p), q = scr({ x: p.x, y: d.h / 2, z: p.z }); return q && Math.abs(q.x) < 1.1 && Math.abs(q.y) < 1.2 && q.z < 25; }).map(p => ko ? PROPS[p.type].name : EN_PROP[p.type]).filter(Boolean))];
  // lights, from the placed fixtures and the sun the time of day sets: role, fixture, direction, quality, colour
  const fk = afKey(s), T = { x: s[fk].x, y: headY(s, s[fk]), z: s[fk].z };
  const lit = L.lights.map(li => { const d = sub3(li.P, T), E = li.I0 / Math.max(0.2, dot(d, d)); return { li, E, dw: dirWords(s, li.P, T, ko) }; }).sort((a, b) => b.E - a.E);
  const ambient = (L.env.sky || 0) * 0.5 + (L.Eind || 0), key = lit[0];
  const lights = lit.map((x, i) => { const l = x.li.l, fx = FIX(l.fx), md = modOf(l, fx), si = x.li.size >= 0.5 ? 0 : x.li.size >= 0.2 ? 1 : 2;
    const coloured = fx.rgb ? (l.cmode === 'rgb' || l.cmode === 'gel') : GELS[l.gel] && GELS[l.gel].t, hw = coloured && hueWord(x.li.col);
    const practical = fixKind(l.fx) === 'bulb' || fixKind(l.fx) === 'china', ri = practical ? 4 : x.dw.a > 115 ? 3 : i === 0 ? 0 : x.E > key.E * 0.4 ? 1 : 2;
    const role = (ko ? ['키 라이트', '보조 키', '필 라이트', '역광·림 라이트', '실용등'] : ['key light', 'second key', 'fill light', 'backlight / rim light', 'practical'])[ri];
    const col = hw ? (ko ? `${HUE_KO[hw]}색` : `${hw}-coloured`) : x.li.K < WB - 700 ? (ko ? `따뜻한 빛(${x.li.K}K)` : `warm (${x.li.K}K)`) : x.li.K > WB + 1200 ? (ko ? `푸른 빛(${x.li.K}K)` : `cool blue-ish (${x.li.K}K)`) : (ko ? `중성 흰빛(${x.li.K}K)` : `neutral white (${x.li.K}K)`);
    if (practical) { const q = scr(x.li.P), vis = q && Math.abs(q.x) < 1 && Math.abs(q.y) < 1;
      return ko ? `실용등: ${col} ${fixKind(l.fx) === 'china' ? '종이 등' : '테이블 램프'}, ${vis ? '화면 안 ' + third(q.x) : '화면 밖'}` : `practical: ${hw ? hw + ' ' : x.li.K < 3500 ? 'warm ' : ''}${fixKind(l.fx) === 'china' ? 'paper lantern' : 'table lamp'} ${vis ? 'visible in frame, ' + third(q.x) : 'off-screen'}, glowing`; }
    const q = (ko ? ['부드러운', '조금 부드러운', '딱딱한(하드)'] : ['soft', 'semi-soft', 'hard'])[si], cut = x.li.cut < 0.99 ? (ko ? ', 네트·실크로 줄임' : `, cut down by ${x.li.cut <= 0.55 ? 'a net / silk (about one stop)' : 'a single net'}`) : '';
    if (ko) return `${role}: ${q} ${col} ${fixName(l.fx).replace(/ \(.*\)/, '')}${md && EN_MOD[md.id] ? ` (${md.name})` : ''}${fx.gobo ? ` · ${GOBOS[l.gobo || 'win']} 패턴` : ''}, ${x.dw.text}${cut}`;
    return `${role}: ${q} ${col} ${enFixture(fx)}${md && EN_MOD[md.id] ? ' ' + EN_MOD[md.id] : ''}${fx.gobo ? ` projecting ${EN_GOBO[l.gobo || 'win'] || 'a pattern'}` : ''}, ${x.dw.text}${cut}`; });
  if (daylight && L.sunDir && L.env.sun) { const sp = { x: T.x + L.sunDir.x * 50, y: T.y + L.sunDir.y * 50, z: T.z + L.sunDir.z * 50 }; lights.unshift(`${ko ? '햇빛' : 'sunlight'} ${dirWords(s, sp, T, ko).text}`); }
  const ratio = key ? key.E / Math.max(1, ambient + lit.slice(1).filter(x => x.dw.a < 115).reduce((m, x) => m + x.E, 0)) : 0, ci = !key ? 3 : ratio > 8 ? 0 : ratio > 3 ? 1 : 2;
  const contrast = (ko ? ['강한 대비, 깊은 그림자의 로우키', '적당한 대비, 자연스러운 그림자', '부드럽고 대비가 낮은 톤', '환경광만으로 밝힘'] : ['high-contrast, low-key look with deep shadows', 'moderate contrast, natural shadows', 'soft, low-contrast look', 'lit only by ambient light'])[ci];
  // lens: full-frame equivalent; depth of field from the computed limits and how far the background is
  const sbF = s[fk], depth = depthTo(s, sbF), bg = bgDistance(s, sbF), dofK = dofClass(o, depth + (isFinite(bg) ? bg : 60));
  const kit = KIT(), ana = kit.sq > 1, asp = state.aspect === '2.39:1' ? (ko ? '2.39:1 아나모픽 와이드' : '2.39:1 anamorphic widescreen') : state.aspect === '9:16' ? (ko ? '9:16 세로' : '9:16 vertical') : state.aspect;
  const tilt = Math.abs(s.cam.tilt) < 4 ? (ko ? '수평' : 'level') : s.cam.tilt < 0 ? (ko ? `${Math.round(-s.cam.tilt)}° 아래로` : `tilted down ${Math.round(-s.cam.tilt)}°`) : (ko ? `${Math.round(s.cam.tilt)}° 위로` : `tilted up ${Math.round(s.cam.tilt)}°`);
  const mv = { ...(MOVES.find(m => m.k === s.move) || MOVES[0]), ko: moveName(s) };
  return { ko, o, sz, an, eq: Math.round(o.eq), dofK, dof: DOF_TXT[lang][dofK], asp, ana, tilt, people, place, time, t, props, lights, contrast, WB, mv, move: EN_MOVE[s.move] || EN_MOVE.static, focusK: fk };
}
// notes written in Korean go on their own line, so the English prompt stays English
// the move and the blocking in words, measured against the start camera: forward/back, sideways, up/down, pan, lens, focus;
// each person's walk by screen direction, with the moment they leave or enter the frame
function pathWords(s, ko) { const e = s.end; if (!e) return ''; const B = shotBasis(s), dx = e.cam.x - s.cam.x, dz = e.cam.z - s.cam.z, fw = dx * B.fh.x + dz * B.fh.z, rt = dx * B.rh.x + dz * B.rh.z, up = e.cam.y - s.cam.y, pan = wrap180(e.cam.pan - s.cam.pan), c = [];
  if (Math.abs(fw) > 0.05) c.push(ko ? `${fmt(Math.abs(fw), 1)}m ${fw > 0 ? '앞으로' : '뒤로'}` : `${fmt(Math.abs(fw), 1)} m ${fw > 0 ? 'forward' : 'back'}`);
  if (Math.abs(rt) > 0.05) c.push(ko ? `${fmt(Math.abs(rt), 1)}m ${rt > 0 ? '오른쪽' : '왼쪽'}으로` : `${fmt(Math.abs(rt), 1)} m to the ${rt > 0 ? 'right' : 'left'}`);
  if (Math.abs(up) > 0.05) c.push(ko ? `${fmt(Math.abs(up), 1)}m ${up > 0 ? '위로' : '아래로'}` : `${fmt(Math.abs(up), 1)} m ${up > 0 ? 'up' : 'down'}`);
  if (Math.abs(pan) > 1) c.push(ko ? `팬 ${Math.abs(Math.round(pan))}° ${pan > 0 ? '오른쪽' : '왼쪽'}` : `panning ${Math.abs(Math.round(pan))}° ${pan > 0 ? 'right' : 'left'}`);
  if (Math.abs(e.f - s.f) > 0.5) c.push(ko ? `${Math.round(s.f)}→${Math.round(e.f)}mm 줌` : `zooming ${Math.round(s.f)}→${Math.round(e.f)}mm`);
  if (e.afT !== s.afT) c.push(ko ? `초점 ${s.afT}→${e.afT}` : `racking focus from ${s.afT} to ${e.afT}`);
  const ev = frameEvents(s), walks = Object.keys(e.actors || {}).filter(k => s[k] && (k === 'A' || s[k].on)).map(k => { const a = e.actors[k], wx = a.x - s[k].x, wz = a.z - s[k].z, m = Math.hypot(wx, wz); if (m < 0.05) return '';
    const r = wx * B.rh.x + wz * B.rh.z, f = wx * B.fh.x + wz * B.fh.z, dir = Math.abs(r) > Math.abs(f) ? (r > 0 ? (ko ? '화면 오른쪽으로' : 'toward screen right') : (ko ? '화면 왼쪽으로' : 'toward screen left')) : f > 0 ? (ko ? '카메라에서 멀어지며' : 'away from camera') : (ko ? '카메라 쪽으로' : 'toward camera');
    const x = ev.find(v => v.k === k); return ko ? `${castName(k)}: ${dir} ${fmt(m, 1)}m 걸어감${x ? `, ${fmt(x.t, 1)}초에 프레임 ${x.out ? '아웃' : '인'}` : ''}` : `${castName(k)} walks ${fmt(m, 1)} m ${dir}${x ? `, ${x.out ? 'leaving' : 'entering'} frame at ${fmt(x.t, 1)}s` : ''}`; }).filter(Boolean);
  return [c.length ? (ko ? `카메라 경로: ${c.join(', ')} (${s.dur || 3}초 동안${s.ease === 'linear' ? ', 일정한 속도' : ', 부드럽게 가속·감속'})` : `Camera path over ${s.dur || 3}s: ${c.join(', ')}${s.ease === 'linear' ? ', constant speed' : ', easing in and out'}.`) : '',
    walks.length ? (ko ? `동선: ${walks.join('; ')}` : `Blocking: ${walks.join('; ')}.`) : ''].filter(Boolean).join('\n'); }
function promptImage(s, i, lang = aiLang) {
  const p = promptParts(s, lang), n = String(i + 1).padStart(2, '0'), inF = p.people.filter(x => !x.out), outF = p.people.filter(x => x.out);
  const out = p.ko ? [`[S${n}] 시네마틱 스틸 컷, 풀프레임 시네마 카메라 기준. 화면비 ${p.asp}.`,
    `콘티 프레임을 첨부했다면: 구도, 카메라 앵글, 프레이밍, 인물 위치, 빛 방향을 그대로 따르고, 단순한 3D 인형과 세트를 완성된 인물과 장소로 그려 주세요.`,
    `장소: ${p.place}. 시간대: ${p.time}.`,
    `카메라: ${SIZES[p.sz] ? SIZES[p.sz].ko : '샷'}, ${p.an.ko}${p.an.dutch ? ', 더치 앵글' : ''}, ${p.eq}mm 렌즈${p.ana ? ' (아나모픽, 타원 보케, 가로 플레어)' : ''} ${stopTxt(s.N)}, 카메라 높이 ${fmt(s.cam.y, 2)}m, ${p.tilt}, 초점 ${p.focusK}, ${p.dof}.`,
    `인물: ${inF.map(x => x.line).join('; ') || '화면에 사람 없음'}.${outF.length ? ` 화면 밖(안 보임): ${outF.map(x => x.k).join(', ')}.` : ''}`,
    p.props.length ? `화면 속 소품: ${p.props.join(', ')}.` : '',
    `조명: ${p.lights.join('; ') || '환경광만'}. 전체적으로 ${p.contrast}, 화이트밸런스 ${p.WB}K.`, ...noteLines(s, true),
    `글자·워터마크·콘티 표시 없음.`]
  : [`[S${n}] Cinematic still frame, framed as on a full-frame cinema camera. Aspect ratio ${p.asp}.`,
    `If a storyboard frame is attached: keep its exact composition, camera angle, framing, character positions and light directions, and draw the simple 3D figures and set as finished characters and a finished location.`,
    `Location: ${p.place}. Time: ${p.time}.`,
    `Camera: ${EN_SIZE[p.sz] || 'shot'}, ${EN_ANGLE[p.an.k]}${p.an.dutch ? ', dutch tilt' : ''}, ${p.eq}mm lens${p.ana ? ' (anamorphic, oval bokeh, horizontal flares)' : ''} at ${stopTxt(s.N)}, camera ${fmt(s.cam.y, 2)} m high, ${p.tilt}, focus on ${p.focusK}, ${p.dof}.`,
    `People: ${inF.map(x => x.line).join('; ') || 'nobody in frame'}.${outF.length ? ` Off-screen (not visible): ${outF.map(x => x.k).join(', ')}.` : ''}`,
    p.props.length ? `In frame: ${p.props.join(', ')}.` : '',
    `Lighting: ${p.lights.join('; ') || 'ambient only'}. Overall ${p.contrast}, white balance ${p.WB}K.`, ...noteLines(s, false),
    `No text, no watermark, no storyboard marks.`];
  const text = out.filter(Boolean).join('\n'); promptCheck(s, i, p, text); return text;
}
function promptVideo(s, i, lang = aiLang) {
  const p = promptParts(s, lang), n = String(i + 1).padStart(2, '0'), who = p.people.filter(x => !x.out).map(x => x.line.replace(/^\w+( \([^)]*\))?: /, '')).join('; ');
  const out = p.ko ? [`[S${n}] 카메라 무브 프리셋: ${p.move[1]} (${p.mv.ko}) · 길이 ${s.dur || 3}초 · ${p.asp}`,
    `${p.mv.ko}. ${SIZES[p.sz] ? SIZES[p.sz].ko : '샷'}, ${p.an.ko}, ${p.eq}mm 렌즈, ${p.dof}.`, `${who || '빈 장면'}.`,
    pathWords(s, true), `${p.place}, ${p.time}.${p.props.length ? ' 화면 속: ' + p.props.join(', ') + '.' : ''}`, `조명: ${p.lights.slice(0, 3).join('; ') || '환경광'}; ${p.contrast}.`, ...noteLines(s, true),
    `시네마틱, 자연스러운 움직임, 24fps, 얼굴과 옷이 샷마다 같게. 글자 없음.`]
  : [`[S${n}] Camera motion preset: ${p.move[1]} · duration ${s.dur || 3}s · ${p.asp}`,
    `${p.move[0][0].toUpperCase() + p.move[0].slice(1)}. ${((EN_SIZE[p.sz] || 'shot').replace(/ \(.*\)/, '')).replace(/^./, c => c.toUpperCase())} at ${EN_ANGLE[p.an.k]}, ${p.eq}mm lens, ${p.dof}.`,
    `${who || 'The empty scene'}.`, pathWords(s, false), `${p.place}, ${p.time}.${p.props.length ? ' ' + p.props.join(', ') + ' in frame.' : ''}`,
    `Lighting: ${p.lights.slice(0, 3).join('; ') || 'ambient'}; ${p.contrast}.`, ...noteLines(s, false),
    `Cinematic, natural motion, 24fps, consistent faces and clothing. No text.`];
  const text = out.filter(Boolean).join('\n'); promptCheck(s, i, p, text); return text;
}
// self-check: what the prompt says must match the shot as the monitor shows it; a mismatch is logged, never silently shipped
function promptCheck(s, i, p, text) {
  const o = optics(s), want = { size: autoSize(s, o), lens: Math.round(o.eq) + 'mm', time: p.ko ? TODS[todOf()] : TOD_EN[todOf()], dof: DOF_TXT[p.ko ? 'ko' : 'en'][p.dofK] };
  const bad = [];
  if (want.size && !text.toLowerCase().includes(p.ko ? SIZES[want.size].ko : EN_SIZE[want.size].replace(/ \(.*\)/, ''))) bad.push('size ' + want.size); // the video prompt drops the bracket
  if (!text.includes(want.lens)) bad.push('lens ' + want.lens); if (!text.includes(want.time)) bad.push('time ' + todOf()); if (!text.includes(want.dof)) bad.push('depth of field');
  if (bad.length) console.warn(`[프롬프트 점검] S${String(i + 1).padStart(2, '0')}: 데이터와 다름 → ${bad.join(', ')}`);
  return bad;
}

/* ---------- the prompt sheet ---------- */
let aiKind = 'img', aiSel = 0, aiLang = 'en';
function openAi() { if (play) stopPlay(); kfReset(); syncKfBar(); aiSel = state.sel; $('#aiModal').hidden = false; syncAi(); }
function syncAi() {
  if ($('#aiModal').hidden) return; if (view === 'board') document.querySelectorAll('#board .brow').forEach(r => { const i = boardIdx(r); if (i >= 0) r.querySelector('.bptext').textContent = boardPrompt(i); r.querySelector('.bph span').textContent = '프롬프트 · ' + (aiKind === 'vid' ? '영상' : '이미지'); }), document.querySelectorAll('#bKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === (aiKind === 'vid' ? 'vid' : 'img'))); aiSel = Math.min(aiSel, state.shots.length - 1);
  document.querySelectorAll('#aiKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === aiKind));
  document.querySelectorAll('#aiLang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === aiLang));
  $('#aiShots').innerHTML = state.shots.map((s, i) => `<button data-i="${i}" aria-pressed="${i === aiSel}">S${String(i + 1).padStart(2, '0')}</button>`).join('');
  $('#aiText').value = (aiKind === 'img' ? promptImage : promptVideo)(state.shots[aiSel], aiSel);
  $('#aiTip').textContent = aiKind === 'img' ? '참고 프레임과 함께 쓰세요' : '참고 프레임을 시작 이미지로';
}
// the planned frame as a PNG: the composition reference to attach next to the prompt
async function aiFrame() {
  const s = state.shots[aiSel], asp = aspectV(), W = asp >= 1 ? 1600 : Math.round(1600 * asp), H = Math.round(W / asp), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); renderShot(ctx, W, H, s, { labels: false, move: false, lit: true, blur: state.blur, slot: 'ref' });
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')), name = `${(state.title || 'PREVIO').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 40)}_S${String(aiSel + 1).padStart(2, '0')}.png`;
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) { try { await dl.save({ filename: name, data: blob }); toast(`${name} 저장`); } catch (e) { toast('저장을 취소했어요'); } return; }
  const file = new File([blob], name, { type: 'image/png' });
  if (coarse.matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  downloadBlob(blob, name); toast(`${name} 저장`);
}
$('#aiBtn').onclick = openAi;
$('#aiClose').onclick = () => { $('#aiModal').hidden = true; };
$('#aiModal').addEventListener('click', e => { if (e.target.id === 'aiModal') $('#aiModal').hidden = true; });
$('#aiKind').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { aiKind = b.dataset.k; syncAi(); } });
$('#aiLang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { aiLang = b.dataset.l; syncAi(); } });
$('#aiShots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { aiSel = +b.dataset.i; syncAi(); } });
$('#aiCopy').onclick = () => aiCopy($('#aiText').value);
$('#aiAll').onclick = () => aiCopy(state.shots.map((s, i) => (aiKind === 'img' ? promptImage : promptVideo)(s, i)).join('\n\n---\n\n'));
$('#aiImg').onclick = aiFrame;
// the suggested order: one setup after another (in story order of their first shot), story order inside each
function suggestOrder() { const { groups } = canon(() => setupGroups()); let n = 1; groups.forEach(g => g.ids.forEach(id => { state.shots.find(s => s.id === id).order = n++; })); }

// the top view is also the camera plan: every other shot's camera as its shooting number and a faint wedge of its view, coloured by setup
// (the current shot's camera is the live one the top view already draws). Tapping a number opens that shot.
let setupHits = []; // where the other shots' cameras were drawn, for tapping
function drawSetups(ctx, toC, scr) {
  setupHits = []; if (mode !== 'top') return;
  const data = canon(() => { const { of } = setupGroups(), rank = shootRank(), cid = cur().id;
    return state.shots.map(s => { const o = optics(s), sb = s[afKey(s)], L = clamp(Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z) * 1.15, 1.2, 8), p = s.cam.pan * DEG, h = o.hf / 2;
      return { cam: { x: s.cam.x, y: 0.02, z: s.cam.z }, a: { x: s.cam.x + Math.sin(p - h) * L, y: 0.02, z: s.cam.z + Math.cos(p - h) * L }, b: { x: s.cam.x + Math.sin(p + h) * L, y: 0.02, z: s.cam.z + Math.cos(p + h) * L }, n: rank(s.id), g: of[s.id], on: s.id === cid, id: s.id }; }); });
  const P = p => { const q = toC(p); return q.z > 0.05 ? scr(q) : null; };
  data.filter(d => !d.on).forEach(d => { const c = P(d.cam), a = P(d.a), b = P(d.b); if (!c || !a || !b) return; const col = SETUP_COL[d.g % SETUP_COL.length]; setupHits.push({ x: c.x, y: c.y, id: d.id });
    ctx.globalAlpha = d.on ? 0.3 : 0.12; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = d.on ? 1 : 0.55; ctx.strokeStyle = col; ctx.lineWidth = d.on ? 2 : 1.2; ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = d.on ? col : 'rgba(17,21,27,.85)'; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c.x, c.y, d.on ? 11 : 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `700 ${d.on ? 11.5 : 10}px "Pretendard Variable", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(d.n, c.x, c.y + 0.5); });
  ctx.globalAlpha = 1;
}

/* ---------- the shooting-order tab ---------- */
let orderSortable = null;
function syncOrder() {
  const box = $('#orderList'); if (!box) return;
  const { groups, of } = canon(() => setupGroups()), rows = state.shots.map((s, i) => ({ s, i })).sort((a, b) => (a.s.order || 0) - (b.s.order || 0));
  box.innerHTML = rows.map(({ s, i }, r) => { const col = SETUP_COL[of[s.id] % SETUP_COL.length], o = optics(s);
    return `<div class="orow${s.id === cur().id ? ' on' : ''}" data-id="${s.id}"><span class="ogrip" aria-hidden="true">⋮⋮</span><b class="onum">${r + 1}</b><span>S${String(i + 1).padStart(2, '0')}</span><span class="omuted">${autoSize(s, o) || '—'} · ${fmt(s.f, s.f < 20 ? 1 : 0)}mm</span><i class="otag" style="--c:${col}">${setupName(of[s.id])}</i></div>`; }).join('');
  $('#orderSum').textContent = `${groups.length}개 셋업`;
  if (window.Sortable && !orderSortable) orderSortable = Sortable.create(box, { animation: 150, handle: '.ogrip', onEnd() {
    [...box.querySelectorAll('.orow')].forEach((el, n) => { state.shots.find(s => s.id === el.dataset.id).order = n + 1; }); changed(true, true); } });
}
$('#orderList').addEventListener('click', e => { const r = e.target.closest('.orow'); if (r && !e.target.closest('.ogrip')) select(state.shots.findIndex(s => s.id === r.dataset.id)); });
$('#orderAuto').onclick = () => { suggestOrder(); changed(true, true); toast('방향이 같은 샷끼리 묶어 촬영 순서를 정했어요'); };
$('#orderMap').onclick = () => exportSetupMap();

/* ---------- the setup map on paper: one A4 page, plan + shooting order ---------- */
// a clean plan drawn for print: room walls, furniture footprints, every light with its aim, people with their facing, the 180° line,
// each camera numbered in shooting order with its view wedge, a 1 m / 5 m scale bar and north
// everything the plan shows, with 1.5 m of margin
function mapBounds(lights) { const sh = state.shots, rm = roomInfo(), pts = [];
  sh.forEach(s => { pts.push(s.cam); subjKeys(s).forEach(k => pts.push(s[k])); if (s.end) Object.values(s.end.actors || {}).forEach(a => pts.push(a)); });
  (lights || []).forEach(l => pts.push(l)); state.set.props.forEach(p => pts.push(p)); if (rm) pts.push({ x: rm.x0, z: rm.z0 }, { x: rm.x1, z: rm.z1 });
  return { x0: Math.min(...pts.map(p => p.x)) - 1.5, x1: Math.max(...pts.map(p => p.x)) + 1.5, z0: Math.min(...pts.map(p => p.z)) - 1.5, z1: Math.max(...pts.map(p => p.z)) + 1.5 }; }
function drawSetupMap(ctx, W, H) {
  const sh = state.shots, { of } = setupGroups(), rank = shootRank(), rm = roomInfo(), ax = axisOf();
  const lights = [...new Map(sh.flatMap(s => shotLights(s)).map(l => [l.id, l])).values()];
  const { x0, x1, z0, z1 } = mapBounds(lights);
  const k = Math.min((W - 40) / (x1 - x0), (H - 70) / (z1 - z0)), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, X = x => W / 2 + (x - cx) * k, Y = z => (H - 30) / 2 + 10 - (z - cz) * k;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
  // 1 m grid
  ctx.strokeStyle = '#eceef1'; ctx.lineWidth = 1; for (let x = Math.ceil(x0); x <= x1; x++) { ctx.beginPath(); ctx.moveTo(X(x), Y(z0)); ctx.lineTo(X(x), Y(z1)); ctx.stroke(); }
  for (let z = Math.ceil(z0); z <= z1; z++) { ctx.beginPath(); ctx.moveTo(X(x0), Y(z)); ctx.lineTo(X(x1), Y(z)); ctx.stroke(); }
  if (rm) { ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.strokeRect(X(rm.x0), Y(rm.z1), (rm.x1 - rm.x0) * k, (rm.z1 - rm.z0) * k); }
  // furniture
  state.set.props.forEach(p => { const d = propDims(p), a = (p.yaw || 0) * DEG, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const lx = u * d.w / 2, lz = v * d.d / 2; return [X(p.x + lx * Math.cos(a) + lz * Math.sin(a)), Y(p.z - lx * Math.sin(a) + lz * Math.cos(a))]; });
    ctx.fillStyle = '#e4e1da'; ctx.strokeStyle = '#8a857b'; ctx.lineWidth = 1; ctx.beginPath(); c.forEach(([u, v], i) => i ? ctx.lineTo(u, v) : ctx.moveTo(u, v)); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  // 180° line
  const s0 = sh.find(s => s.id === ax.master) || sh[0];
  if (s0 && s0[ax.a] && s0[ax.b] && (ax.b === 'A' || s0[ax.b].on)) { const A = s0[ax.a], B = s0[ax.b], L = Math.hypot(B.x - A.x, B.z - A.z) || 1, u = { x: (B.x - A.x) / L, z: (B.z - A.z) / L };
    ctx.strokeStyle = '#E8A317'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(X(A.x - u.x * 6), Y(A.z - u.z * 6)); ctx.lineTo(X(B.x + u.x * 6), Y(B.z + u.z * 6)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#b07a00'; ctx.font = '600 10px sans-serif'; ctx.fillText(`180° ${ax.a}–${ax.b}`, X(B.x + u.x * 2.2) + 4, Y(B.z + u.z * 2.2) - 4); }
  // camera wedges and numbers
  const tri = (s, col) => { const o = optics(s), sb = s[afKey(s)], L = clamp(Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z) * 1.1, 1, 7), p = s.cam.pan * DEG, h = o.hf / 2;
    ctx.fillStyle = col + '22'; ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(s.cam.x), Y(s.cam.z)); ctx.lineTo(X(s.cam.x + Math.sin(p - h) * L), Y(s.cam.z + Math.cos(p - h) * L)); ctx.lineTo(X(s.cam.x + Math.sin(p + h) * L), Y(s.cam.z + Math.cos(p + h) * L)); ctx.closePath(); ctx.fill(); ctx.stroke(); };
  sh.forEach(s => tri(s, SETUP_COL[of[s.id] % SETUP_COL.length]));
  // lights
  lights.forEach(l => { ctx.fillStyle = GRIPS[l.fx] ? '#666' : '#f2b705'; ctx.strokeStyle = '#7a5b00'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(X(l.x), Y(l.z), 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a4300'; ctx.font = '9px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(fixName(l.fx).replace(/ \(.*\)/, ''), X(l.x) + 7, Y(l.z) + 3); });
  // people (where they start in the first shot that has them)
  castKeys().forEach(k => { const s = sh.find(x => k === 'A' || (x[k] && x[k].on)); if (!s) return; const p = s[k], f = p.face * DEG;
    ctx.fillStyle = CAST_COL[k]; ctx.beginPath(); ctx.arc(X(p.x), Y(p.z), 7, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = CAST_COL[k]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(p.x), Y(p.z)); ctx.lineTo(X(p.x + Math.sin(f) * 0.7), Y(p.z + Math.cos(f) * 0.7)); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '700 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(k, X(p.x), Y(p.z) + 0.5); ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#222'; ctx.textAlign = 'left'; ctx.fillText(castName(k) !== k ? castName(k) : '', X(p.x) + 9, Y(p.z) - 8); });
  sh.forEach(s => { const col = SETUP_COL[of[s.id] % SETUP_COL.length]; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(s.cam.x), Y(s.cam.z), 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '700 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(rank(s.id), X(s.cam.x), Y(s.cam.z) + 0.5); ctx.textBaseline = 'alphabetic'; });
  // scale bar (1 m and 5 m) and north
  const by = H - 16, bx = 20; ctx.fillStyle = '#222'; ctx.fillRect(bx, by, k, 4); ctx.fillRect(bx, by - 8, 1.5, 12); ctx.fillRect(bx + k, by - 8, 1.5, 12); ctx.fillRect(bx + 5 * k, by - 8, 1.5, 12);
  ctx.strokeStyle = '#222'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, 5 * k, 4); ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('0', bx, by - 10); ctx.fillText('1 m', bx + k, by - 10); ctx.fillText('5 m', bx + 5 * k, by - 10);
  const n = (state.set.sun.north || 0) * DEG, nx = W - 30, ny = 34; ctx.save(); ctx.translate(nx, ny); ctx.rotate(-n); ctx.fillStyle = '#C2412D'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(7, 8); ctx.lineTo(0, 3); ctx.lineTo(-7, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#222'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('N', 0, -20); ctx.restore();
}
function exportSetupMap() {
  kfReset(); if (play) stopPlay();
  // drawn at 750 × 450 and doubled, so labels and markers are a readable size on the page
  const b = mapBounds([...new Map(state.shots.flatMap(s => shotLights(s)).map(l => [l.id, l])).values()]), mh = Math.round(clamp(750 * (b.z1 - b.z0) / (b.x1 - b.x0), 320, 760));
  const cv = document.createElement('canvas'); cv.width = 1500; cv.height = mh * 2; const mc = cv.getContext('2d'); mc.scale(2, 2); drawSetupMap(mc, 750, mh);
  const { of } = setupGroups(), rows = state.shots.map((s, i) => ({ s, i })).sort((a, b) => (a.s.order || 0) - (b.s.order || 0));
  const box = $('#mapPrint');
  box.innerHTML = `<h1>${esc(state.title || 'PREVIO')} — 카메라 배치도</h1><p class="mp-meta">${esc($('#sceneMeta').dataset.full || $('#sceneMeta').textContent)}</p><img alt="카메라 배치도" src="${cv.toDataURL('image/png')}">
    <table><thead><tr><th>촬영 순서</th><th>샷</th><th>셋업</th><th>사이즈</th><th>렌즈</th><th>무빙</th><th>액션</th></tr></thead><tbody>${rows.map(({ s, i }, r) => `<tr><td>${r + 1}</td><td>S${String(i + 1).padStart(2, '0')}</td><td>${setupName(of[s.id])}</td><td>${autoSize(s, optics(s)) || '—'}</td><td>${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)}</td><td>${(MOVES.find(m => m.k === s.move) || MOVES[0]).ko}</td><td>${esc(s.action || '')}</td></tr>`).join('')}</tbody></table>`;
  document.body.classList.add('print-map'); const done = () => { document.body.classList.remove('print-map'); removeEventListener('afterprint', done); };
  // back to the app after the print dialog; if a browser never reports it, the next touch brings the app back
  addEventListener('afterprint', done); setTimeout(() => { window.print(); addEventListener('pointerdown', done, { once: true }); }, 200);
}

function syncTech() { const t = $('#techTbl'); if (t) t.innerHTML = canon(() => techTable(cur())); }
function exportTech() { kfReset(); if (play) stopPlay();
  $('#techPrint').innerHTML = `<h1>${esc(state.title || 'PREVIO')} — 테크비즈 시트</h1><p class="mp-meta">${esc($('#sceneMeta').dataset.full || $('#sceneMeta').textContent)} · 거리와 높이는 미터, 높이는 바닥에서 렌즈 중심까지</p>`
    + state.shots.map((s, i) => { const o = optics(s); return `<section><h2>S${String(i + 1).padStart(2, '0')} · ${autoSize(s, o) || '—'} · ${moveName(s)}${s.action ? ` — ${esc(s.action)}` : ''}</h2><table>${techTable(s)}</table></section>`; }).join('');
  document.body.classList.add('print-tech'); const done = () => { document.body.classList.remove('print-tech'); removeEventListener('afterprint', done); };
  addEventListener('afterprint', done); setTimeout(() => { window.print(); addEventListener('pointerdown', done, { once: true }); }, 200); }
$('#techPrintBtn').onclick = exportTech; $('#techMenuBtn').onclick = () => { xMenu(false); exportTech(); };
/* ---------- shot placement ---------- */
// placed the way a DP would describe it (size, height angle, bearing, full-frame focal length), then converted to this sensor so the framing matches
function placeShot(o) {
  const S = SIZES[o.size], asp = aspectV(), ff = imageArea({ w: 36, h: 24 }, 1, asp);
  const tanV = ff.ih / 2 / o.ff; let h = S.h;
  const tgt = o.aim === 'AB' ? { x: (o.A.x + o.B.x) / 2, z: (o.A.z + o.B.z) / 2 } : o.aim === 'B' ? o.B : o.A;
  if (o.aim === 'AB') h = Math.max(h, (Math.hypot(o.A.x - o.B.x, o.A.z - o.B.z) + 0.9) / asp);
  // SIZES[].c is the frame centre on a 175 cm body: scale it to the actor(s) aimed at, so a 162 cm actress's ECU is on her eyes
  const tall = (o.aim === 'AB' ? (castHeight('A') + castHeight('B')) / 2 : castHeight(o.aim === 'B' ? 'B' : 'A')) / 175;
  const dist = h / 2 / tanV, T = { x: tgt.x, y: S.c * tall, z: tgt.z }, el = o.elev * DEG, az = o.az * DEG;
  const P = { x: T.x + dist * Math.cos(el) * Math.sin(az), y: Math.max(0.12, T.y + dist * Math.sin(el)), z: T.z + dist * Math.cos(el) * Math.cos(az) };
  if (o.eye) { const ey = k => skeleton(k, { ...o[k], pose: 'stand' }).eye; P.y = +(o.aim === 'AB' ? (ey('A') + ey('B')) / 2 : ey(o.aim === 'B' ? 'B' : 'A')).toFixed(2); } // eye level: the lens at the actors' own eye height
  const la = lookAngles(P, T);
  const shot = newShot({ cam: { x: +P.x.toFixed(2), y: +P.y.toFixed(2), z: +P.z.toFixed(2), pan: +la.pan.toFixed(1), tilt: +la.tilt.toFixed(1), roll: o.roll || 0 },
    f: roundF(o.ff * imageArea().iw / ff.iw), N: o.N, focus: 'AF', afT: o.focus || 'auto', fd: 3, iso: 800, wb: 5600, move: o.move || 'static', dur: o.dur,
    action: o.action || '', dialogue: o.dialogue || '', note: o.note || '', A: { ...o.A }, B: { ...o.B } });
  if (['EWS', 'WS', 'FS'].includes(o.size)) fullFrame(shot);
  shot.end = autoEnd(shot, shot.move); shot.ease = 'ease';
  if (o.blocking) { shot.end = shot.end || endFrom(shot); for (const [k, v] of Object.entries(o.blocking)) shot.end.actors[k] = { ...shot.end.actors[k], ...v }; }
  return shot;
}
// a full shot must show everyone head to toe with a little air: dolly back (same height, same tilt) until feet and crowns are in
function fullFrame(s) {
  for (let i = 0; i < 80; i++) { const o = optics(s), cut = subjKeys(s).some(k => { const v = bodyInFrame(s, k, o); return !v || v.t0 > 0 || v.t1 < 1 || v.feetY < -0.9 || v.topY > 0.92; });
    if (!cut) return; const B = shotBasis(s); s.cam.x = +(s.cam.x - B.fh.x * 0.06).toFixed(3); s.cam.z = +(s.cam.z - B.fh.z * 0.06).toFixed(3); }
}
// every camera stays on the −z side of the A–B line, the side S01 sets (180° rule); S03 and S04 are a matched OTS / reverse

let camBrowse = null, camSid = null; // the brand being looked through, until a model is picked (or another project brings its own camera)
$('#camBrand').innerHTML = CAM_BRANDS.map(b => `<option value="${esc(b)}">${esc(b)} (${SENSORS.filter(x => x.b === b).length})</option>`).join('');
function fillCamSel(b) { const S = SENSOR(), sel = $('#sensorSel'), mine = SENSORS.some(x => x.id === S.id && x.b === b);
  const ln = camLines(b), opt = x => `<option value="${x.id}">${esc(camShort(x))} · ${esc(x.mode)} · ${fmt(x.w, 2)}×${fmt(x.h, 2)}mm${x.approx ? ' (근사)' : ''}</option>`;
  sel.innerHTML = (mine ? '' : `<option value="" disabled>${esc(b)} 카메라 고르기</option>`)
    + (!SENSORS.some(x => x.id === S.id) && b === camBrandOf(S) ? `<option value="${esc(S.id)}">${esc(S.name)}</option>` : '') // an older project's own size
    + (ln.length > 1 ? ln.map(l => `<optgroup label="${esc(l)}">${SENSORS.filter(x => x.b === b && x.l === l).map(opt).join('')}</optgroup>`).join('') : SENSORS.filter(x => x.b === b).map(opt).join(''));
  sel.dataset.b = b + '|' + S.id; }
$('#camBrand').addEventListener('change', e => { camBrowse = e.target.value; syncSensorSel(); });
// changing the camera keeps each shot's focal length (the view gets wider or tighter); the toast offers to convert for the same view instead
$('#sensorSel').addEventListener('change', e => { const nx = SENSORS.find(x => x.id === e.target.value); if (!nx) return;
  camBrowse = null; const oldIw = imageArea().iw, before = state.shots.map(sh => sh.f); state.sensor = { ...nx };
  state.shots.forEach(sh => { sh.iso = isoNear(sh.iso || 800); });
  state.shots.forEach(sh => { sh.f = roundF(kitF(sh.f)); sh.N = Math.max(sh.N, maxT(KIT(), sh.f)); }); buildTicks(); vsz = null; changed(true, true);
  toast(`카메라: ${nx.name} · ${nx.mode}`, { label: '같은 화각으로 환산', ms: 6000, action: () => { const k = imageArea().iw / oldIw;
    state.shots.forEach((sh, i) => { sh.f = roundF(kitF(before[i] * k)); sh.N = Math.max(sh.N, maxT(KIT(), sh.f)); }); buildTicks(); changed(true, true); } }); });
function syncSensorSel() { const S = SENSOR(), sel = $('#sensorSel'), bs = $('#camBrand'); if (camSid !== S.id) { camSid = S.id; camBrowse = null; } const b = camBrowse || camBrandOf(S);
  if (document.activeElement !== bs && bs.value !== b) bs.value = b;
  if (sel.dataset.b !== b + '|' + S.id) fillCamSel(b);
  if (document.activeElement !== sel) sel.value = sel.querySelector(`option[value="${CSS.escape(S.id)}"]`) ? S.id : '';
  syncPicks(); $('#sensorSum').textContent = `센서 ${fmt(S.w, 2)}×${fmt(S.h, 2)}mm · 크롭 ${fmt(FF_DIAG / Math.hypot(S.w, S.h), 2)}x · ${S.mode}${S.approx ? ' · 이 모드의 실제 영역이 공개되지 않아 형식 크기로 근사' : ''}`; }
// the camera and lens picker (C5): a search box, brand chips (전체 · this one · the three biggest · +N) and the models of the brand.
// Picking one sets the hidden selects and fires their change, as the old lists did.
const PK_OTHER = /^(기타|일반|일반 규격)$/;
function picker(btn, panel, o) { let brand = null, q = '', show = 80;
  const id = panel.id + 'Res', head = pkHead({ id, noun: o.title, hint: o.hint }), chips = document.createElement('div'), res = document.createElement('div'), tip = $('#pkTip');
  chips.className = 'pkchips'; chips.dataset.radio = '.pkb'; chips.setAttribute('aria-label', o.title + ' 브랜드'); chips.id = panel.id + 'Chips';
  // the brands run in one straight row that slides sideways; the 특징 switch stays at its end, outside the row
  const row = document.createElement('div'), tog = o.desc ? document.createElement('button') : null; row.className = 'pkrow'; row.append(chips);
  if (tog) { tog.type = 'button'; tog.className = 'pktog'; tog.dataset.tog = ''; row.append(tog); } head.append(row);
  res.className = 'pkres'; res.innerHTML = `<div class="pklist" role="listbox" id="${id}" aria-label="${o.title}"></div><div class="pkfoot"></div>`;
  panel.replaceChildren(head, res); const list = res.firstChild, foot = res.lastChild, input = head.querySelector('.pkq');
  const all = () => all.c || (all.c = o.brands().flatMap(b => o.items(b).map(x => ({ ...x, b, f: [x.t, b, x.g, ...(x.f || [])] }))));
  const setTip = a => { if (!o.desc) return; const d = a && o.desc && !descOn() ? o.desc(a.dataset.id) : ''; tip.innerHTML = d ? `<span>${d}</span>` : ''; tip.hidden = !d; d ? input.setAttribute('aria-describedby', 'pkTip') : input.removeAttribute('aria-describedby'); };
  const nav = pkNav(input, { box: list, head: null, onActive: setTip, more: () => { const n = show; show += 80; draw(true); return list.querySelectorAll('[role=option]').length > n; } });
  const typing = () => panel.classList.toggle('pk-typing', !!q || (matchMedia('(any-pointer:coarse)').matches && document.activeElement === input));
  const drawChips = () => { const cb = o.brandOf(o.cur()), ranked = o.brands().filter(b => !PK_OTHER.test(b)).sort((a, b) => o.count(b) - o.count(a));
    const lead = cb ? [cb] : [], /* the row's order holds still: 전체, the current brand, then the biggest; a pressed chip slides into sight */ rest = ranked.filter(b => !lead.includes(b)).concat(o.brands().filter(b => PK_OTHER.test(b) && !lead.includes(b)));
    const chip = b => `<button type="button" class="pkb" data-b="${esc(b)}" aria-pressed="${b === brand}">${esc(b)}<small>${o.count(b)}</small></button>`;
    const dOn = o.desc && descOn();
    chips.innerHTML = `<button type="button" class="pkb" data-back aria-pressed="${!brand}">전체<small>${all().length}</small></button>` + lead.map(chip).join('') + rest.map(chip).join('');
    if (tog) { tog.setAttribute('aria-pressed', dOn); tog.textContent = `특징 ${dOn ? '숨기기' : '보기'}`; }
    // the pressed chip slides into sight without moving the page
    const on = chips.querySelector('[aria-pressed="true"]'); if (on) { const l = on.offsetLeft - chips.offsetLeft, r = l + on.offsetWidth; if (l < chips.scrollLeft) chips.scrollLeft = l - 8; else if (r > chips.scrollLeft + chips.clientWidth) chips.scrollLeft = r - chips.clientWidth + 8; } edge(); };
  // the row fades out on the right only while there is more to slide to
  const edge = () => chips.classList.toggle('pkend', chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 2);
  const draw = keep => { const cur = o.cur(), dOn = o.desc && descOn(), act = keep && nav.act && nav.act.dataset.id; let rows, n, count, short = '';
    const none = o.none && !q ? `<button type="button" role="option" tabindex="-1" class="pki" data-id="" aria-selected="${!cur}"><span class="pkt">${o.none}</span><small></small><svg class="pkok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>` : '';
    const opt = (x, i) => `<button type="button" role="option" tabindex="-1" class="pki${dOn ? ' withd' : ''}" data-id="${esc(x.id)}" aria-selected="${x.id === cur}" aria-setsize="${n}" aria-posinset="${i + 1}"><span class="pkt">${q ? pkMark(x.t, x.txt) : esc(x.t)}</span><small>${esc(q ? [x.b, x.s].filter(Boolean).join(' · ') : x.s || '')}${x.via ? ` · 다른 이름 <mark>${esc(x.via)}</mark>` : ''}</small><svg class="pkok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>${dOn && x.d ? `<span class="pkd">${esc(x.d)}</span>` : ''}</button>`;
    if (q) { const r = pkSearch(q, all(), o.alias, o.brandOf(cur)); rows = r.map(x => ({ ...x.it, via: x.via, txt: x.txt })); n = rows.length;
      const sh = rows.slice(0, show); list.innerHTML = sh.map(opt).join(''); list.classList.add('searching');
      count = pkSearchCount(q, o.title, n, sh.length); short = n + '개'; foot.innerHTML = n ? pkMoreHtml(sh.length, n) : pkEmptyHtml(PK_EMPTY[o.title](q)); }
    else { rows = brand ? all().filter(x => x.b === brand) : all(); n = rows.length; const sh = rows.slice(0, show), key = x => brand ? x.g : x.b, gs = [...new Set(sh.map(key))];
      list.classList.remove('searching'); let k = 0;
      list.innerHTML = none + gs.map((g, gi) => { const its = sh.filter(x => key(x) === g), lab = gs.length > 1 && g ? `<div class="pkgrp" id="${id}g${gi}">${esc(g)}</div>` : '';
        return lab ? `<div role="group" aria-labelledby="${id}g${gi}">${lab}${its.map(x => opt(x, k++)).join('')}</div>` : its.map(x => opt(x, k++)).join(''); }).join('');
      count = brand ? `${brand} ${o.title} ${n}개` : `${o.title} ${n}개`; foot.innerHTML = pkMoreHtml(sh.length, n); }
    pkCount(head, count, short); typing();
    nav.reset(list.querySelector(act ? `[data-id="${CSS.escape(act)}"]` : '[aria-selected="true"]')); };
  const close = () => { if (panel.hidden || o.embed) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (o.own) return; tip.hidden = true; pickSheet(false); };
  const clearQ = () => { input.value = ''; q = ''; head.querySelector('.pkclear').hidden = true; draw(); };
  // the drawer scrolls so that the button and the opened panel show; the page never moves
  const reveal = () => { const sc = pkScroller(btn); if (!sc) return; const s = sc.getBoundingClientRect(), b = btn.getBoundingClientRect(), p = panel.getBoundingClientRect();
    if (p.bottom > s.bottom) sc.scrollTop += Math.min(p.bottom - s.bottom + 8, b.top - s.top - 8); else if (b.top < s.top) sc.scrollTop -= s.top - b.top + 8; };
  const open = () => { const cur = o.cur();
    brand = o.brandOf(cur) || null; q = ''; show = 80; input.value = ''; head.querySelector('.pkclear').hidden = true;
    panel.hidden = false; if (!o.own) { panel.append(tip); pickSheet(true); } if (btn) btn.setAttribute('aria-expanded', 'true'); draw(); if (!o.embed) reveal(); drawChips();
    if (pkFine() && !o.embed) input.focus({ preventScroll: true }); };
  if (btn) btn.addEventListener('click', () => { if (!panel.hidden) return close(); open(); });
  pkWire(head, { box: res, scroller: res, keep: [row], query: v => { q = v.trim(); show = 80; draw(); },
    focus: typing, blur: () => setTimeout(typing, 0), close: o.embed ? null : () => { close(); btn.focus(); } });
  chips.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return;
    brand = t.dataset.back != null ? null : t.dataset.b; show = 80; drawChips(); draw(); res.scrollTop = 0;
    chips.querySelector(brand ? `[data-b="${CSS.escape(brand)}"]` : '[data-back]')?.focus({ preventScroll: true }); });
  if (tog) tog.addEventListener('click', () => { descSet(!descOn()); drawChips(); draw(true); });
  // a mouse wheel slides the row sideways (a touch screen and a trackpad already do)
  chips.addEventListener('wheel', e => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || chips.scrollWidth <= chips.clientWidth) return; e.preventDefault(); chips.scrollLeft += e.deltaY; }, { passive: false });
  chips.addEventListener('scroll', edge, { passive: true });
  res.addEventListener('click', e => { if (e.target.closest('[data-more]')) { show += 80; draw(true); return; }
    const t = e.target.closest('[data-id]'); if (!t) return; const x = all().find(y => y.id === t.dataset.id); o.pick(x ? x.b : brand, t.dataset.id); if (o.embed) return; close(); btn.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { if (!panel.isConnected || (o.embed && (!q || panel.closest('[hidden]')))) return; e.stopImmediatePropagation(); if (q) clearQ(); else { close(); btn.focus(); } } }, true); // Esc empties, then closes, before the drawer
  return { close, open, redraw: () => { if (!panel.hidden) { drawChips(); draw(true); } } }; }
// what a camera is, facts only: from its entry (sensor area of the mode, line), the maker's resolution and ISO tables where entered
function camInfo(x) { const fs = [], res = SENSOR_RES[x.id], iso = CAMERA_ISO[x.id] || CAMERA_ISO[x.iso];
  fs.push(`센서 영역 ${fmt(x.w, 2)}×${fmt(x.h, 2)}mm${x.approx ? ' (이 모드의 실제 영역이 공개되지 않아 형식 크기로 근사)' : ''}`);
  fs.push(`풀프레임 대비 크롭 ${fmt(FF_DIAG / Math.hypot(x.w, x.h), 2)}x · 센서 비율 ${fmt(x.w / x.h, 2)}:1`);
  fs.push(`모드: ${x.mode}`);
  if (res) fs.push(`기록 해상도 ${res[0]}×${res[1]} · 픽셀 피치 ${fmt(x.w / res[0] * 1000, 2)}µm`);
  if (iso) fs.push(`${iso.ei ? 'EI' : 'ISO'} ${iso.list[0]}–${iso.list[iso.list.length - 1]}${iso.native && iso.native.length ? ` · 기준 ${iso.native.join(' / ')}` : ''}`);
  if (x.l) fs.push(`${x.b} · ${x.l}`);
  return fs; }
const PK_CAM = { title: '카메라', hint: '카메라 찾기 · 알렉사, FX3', alias: PK_ALIAS.cam, brandOf: id => id ? camBrandOf({ id }) : null, brands: () => CAM_BRANDS, count: b => SENSORS.filter(x => x.b === b).length,
  items: b => SENSORS.filter(x => x.b === b).map(x => ({ id: x.id, g: x.l || '', t: `${camShort(x)} · ${x.mode}`, s: `${fmt(x.w, 2)}×${fmt(x.h, 2)}${x.approx ? ' 근사' : ''}`, d: camInfo(x).join(' · '), f: [x.name, x.mode] })) };
picker($('#camPick'), $('#camPanel'), { ...PK_CAM, cur: () => SENSOR().id,
  desc: id => { const x = SENSORS.find(c => c.id === id); return x ? `<b>${esc(x.name)}</b> ${camInfo(x).map(esc).join(' · ')}` : ''; },
  pick: (b, id) => { setSel($('#camBrand'), b); setSel($('#sensorSel'), id); } });
const PK_LENS = { title: '렌즈', hint: '렌즈 찾기 · 쿡, Master', alias: PK_ALIAS.lens, brandOf: id => lensBrandOf({ id }), brands: () => LENS_BRANDS, count: b => KITS.filter(k => lensBrandOf(k) === b).length,
  items: b => KIT_GRPS.flatMap(g => KITS.filter(k => lensBrandOf(k) === b && KIT_GRP(k) === g).map(k => ({ id: k.id, g, t: k.name,
    s: [k.type === 'zoom' ? `${k.range[0]}-${k.range[1]}mm` : k.f && k.f.length > 1 ? `${k.f.length}개` : '', k.sq ? `${k.sq}x` : '', k.cover, k.T ? stopTxt(k.T.d, k) : ''].filter(Boolean).join(' · '), d: lensInfoTxt(k) }))) };
picker($('#lensPick'), $('#lensPanel'), { ...PK_LENS, cur: () => KIT().id,
  desc: id => { const k = KITS.find(x => x.id === id); if (!k) return ''; const i = lensInfo(k); return `<b>${esc(k.name)}</b> ${i.facts.map(esc).join(' · ')}`; },
  pick: (b, id) => { setSel($('#lensBrand'), b); setSel($('#kitSel'), id); } });
// the same list in the calculator and the focus practice, opened in place under its own button. Those screens write their forms
// anew, so a list is made once and put back into the marks (data-pkb: the button, data-pkp: the panel) after each writing.
const pkSub = (base, ok) => ({ ...base, brands: () => base.brands().filter(b => base.items(b).some(ok)), count: b => base.items(b).filter(ok).length, items: b => base.items(b).filter(ok) });
const PK_FX = { title: '조명', hint: '조명 찾기 · 600, 프레넬', alias: PK_ALIAS.fx, brandOf: id => (FAMILIES.find(f => f[2].includes(id)) || [null])[0], brands: () => [...new Set(FAMILIES.map(f => f[0]))],
  count: b => FAMILIES.filter(f => f[0] === b).reduce((n, f) => n + f[2].length, 0), items: b => FAMILIES.filter(f => f[0] === b).flatMap(([, g, ids]) => ids.map(id => ({ id, g, t: fixName(id), s: fxSub(id), f: [fixTag(id)] }))) };
const pkFields = {};
function pkField(key, lab, o, text) { let p = pkFields[key];
  if (!p) { const btn = document.createElement('button'), panel = document.createElement('div'); btn.type = 'button'; btn.className = 'pickbtn'; panel.className = 'pickpanel'; panel.id = 'pkf-' + key; panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', panel.id);
    btn.innerHTML = '<span><b></b><small></small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10l4 4 4-4"/></svg>';
    // what is typed in the list stays there: the app's shortcuts behind the screen do not hear it
    panel.addEventListener('keydown', e => e.stopPropagation()); p = pkFields[key] = { btn, panel, ...picker(btn, panel, { ...o, own: true }) }; }
  p.close(); const [t, s] = text(); p.btn.querySelector('b').textContent = t; p.btn.querySelector('small').textContent = s; p.btn.setAttribute('aria-label', `${lab}: ${t}${s ? ' · ' + s : ''}`);
  document.querySelector(`[data-pkb="${key}"]`).replaceWith(p.btn); document.querySelector(`[data-pkp="${key}"]`).replaceWith(p.panel); }
const pkFieldOpen = () => Object.values(pkFields).some(p => p.panel.isConnected && !p.panel.hidden && !p.panel.closest('[hidden]'));
const camText = x => [x.name, `${camBrandOf(x)} · ${x.mode}`], lensText = k => [k.name, `${lensBrandOf(k)}${k.type === 'zoom' ? ` · ${k.range[0]}-${k.range[1]}mm` : k.f && k.f.length > 1 ? ` · ${k.f.length}개` : ''}`];
function syncPicks() { const S = SENSOR(), k = KIT();
  $('#camPick b').textContent = S.name; $('#camPick small').textContent = `${camBrandOf(S)} · ${S.mode}`;
  $('#lensPick b').textContent = k.name; $('#lensPick small').textContent = k.id === 'free' ? '키트 없이 초점거리를 자유롭게' : [lensBrandOf(k), k.type === 'zoom' ? `${k.range[0]}-${k.range[1]}mm 줌` : (k.f.length > 1 ? `${k.f[0]}–${k.f[k.f.length - 1]}mm · ${k.f.length}개` : `${k.f[0]}mm`), k.sq ? `아나모픽 ${k.sq}x` : ''].filter(Boolean).join(' · '); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pane) openPane(null); });

/* ---------- glue ---------- */
// a toast with an action stays 8 s, and holds while the pointer is on it or the keyboard is in it (so its button can be reached)
let tt, tEnd = 0, tLeft = 0, tHold = false; function toast(m, o = {}) { const t = $('#toast'); t.textContent = m; t.classList.toggle('act', !!o.action);
  if (o.action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = o.label || '되돌리기'; if (o.name) b.setAttribute('aria-label', o.name); b.onclick = () => { t.classList.remove('on'); o.action(); }; t.appendChild(b); }
  toastPlace(t); t.classList.add('on'); clearTimeout(tt); const ms = o.ms || (o.action ? 8000 : 2400); tEnd = Date.now() + ms; tLeft = 0; if (!(o.action && tHold)) tt = setTimeout(toastClear, ms); else tLeft = ms; }
// on a phone with the settings sheet up, the toast sits 8 px above the sheet (above the rail when the sheet fills the screen),
// next to the control that made it, instead of at the top where the thumb cannot reach its button
function toastPlace(t) { const d = $('#drawer'), app = $('.app'), on = app && app.classList.contains('docked') && matchMedia('(any-pointer:coarse)').matches && d && !d.hidden && d.getBoundingClientRect().height > 0;
  t.classList.toggle('insheet', !!on); if (!on) return; let top = d.getBoundingClientRect().top; const rail = $('.rail');
  if (top < 120 && rail) { const r = rail.getBoundingClientRect(); if (r.height) top = r.top; } t.style.setProperty('--toast-b', Math.max(8, innerHeight - top + 8) + 'px'); }
{ const t = $('#toast'), hold = () => { if (!t.classList.contains('act') || !t.classList.contains('on') || tLeft) return; tHold = true; clearTimeout(tt); tLeft = Math.max(1200, tEnd - Date.now()); },
    go = () => { tHold = t.matches(':hover') || t.contains(document.activeElement); if (tHold || !tLeft) return; tt = setTimeout(toastClear, tLeft); tEnd = Date.now() + tLeft; tLeft = 0; };
  t.addEventListener('mouseenter', hold); t.addEventListener('focusin', hold); t.addEventListener('mouseleave', () => setTimeout(go)); t.addEventListener('focusout', () => setTimeout(go)); }
// a toast that has gone leaves nothing behind in the page (screen readers would still find the old text)
function toastClear() { const t = $('#toast'); clearTimeout(tt); tLeft = 0; tHold = false; t.classList.remove('on'); setTimeout(() => { if (!t.classList.contains('on')) t.replaceChildren(); }, 350); }
// the corner monitor is lit (slower), so while dragging it redraws at most every 120 ms
let pipT = 0, pipTimer = 0;
function pipSoon() { clearTimeout(pipTimer); const now = performance.now(); if (now - pipT > 120) { pipT = now; drawPip(); } else pipTimer = setTimeout(() => { pipT = performance.now(); drawPip(); }, 120); }
function renderAll() { boardGen++; syncTlHead(); if (refURL) refPlace(); if (kf === 'end' && kfId !== cur().id) kfReset(); syncKfBar(); syncPanels(); syncHud(); syncBars(); if (view === 'edit') { flushWorld(); drawPassive(true); drawMonitor(); pipSoon(); } }

function paneTab(p, t) { pickSheet(false);
  const sec = document.querySelector(`.pane[data-pane="${p}"]`); if (!sec || !sec.querySelector('.ptabs')) return;
  const ok = b => b && !(b.hasAttribute('data-pro') && !isPro()), first = [...sec.querySelectorAll('.ptabs button')].find(ok);
  t = t || paneTabSel[p]; if (!ok(sec.querySelector(`.ptabs button[data-tab="${secOf(p, t)}"]`))) t = first.dataset.tab;
  if (p === 'cam') { if (t === 'shoot') t = camPartOf(camCv); if (CAM_PART[t]) { if (!isPro() && t !== 'fmt') t = 'lens'; if (camPartOf(camCv) !== t) camCv = CAM_PART[t]; camPart(); } }
  const box = secOf(p, t); paneTabSel[p] = t; // a pro-only tab never stays open in 간편 모드
  sec.querySelectorAll('.ptabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === box));
  sec.querySelectorAll('.ptab').forEach(x => x.hidden = x.dataset.tab !== box);
  if (inspReady && pane) inspShow(p, t);
}
// 촬영: which value has the control (간편 shows the lens and the picture shape together, with no board)
function camPart() { const pro = isPro(), part = camPartOf(camCv); if (camCv !== 'fmt') camCvLast = camCv;
  document.querySelectorAll('.csub').forEach(x => x.hidden = pro ? x.dataset.tab !== part : !['lens', 'fmt'].includes(x.dataset.tab));
  document.querySelectorAll('.csub [data-v]').forEach(x => x.hidden = part === 'expo' && !x.dataset.v.split(' ').includes(camCv));
  $('#camVals').hidden = part === 'fmt'; document.querySelectorAll('#camVals [data-cv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cv === camCv));
  $('#camSetup').setAttribute('aria-expanded', part === 'fmt'); $('#camSetup em').textContent = part === 'fmt' ? '접기' : '바꾸기'; }
function camValue(v) { camCv = v; paneTabSel.cam = camPartOf(v); camPart(); renderAll(); } // the focus planes in 3D come and go with 초점
$('#camVals').addEventListener('click', e => { const b = e.target.closest('[data-cv]'); if (b) camValue(b.dataset.cv); });
$('#camSetup').onclick = () => { camValue(camCv === 'fmt' ? camCvLast : 'fmt'); if (inspX) inspScrollTo(document.querySelector('.psh[data-sec="cam:shoot"]')); else $('#drawer .db').scrollTop = 0; }; // what opens or comes back starts at its top
function syncCamVals() { const s = cur(), set = (k, t) => { const b = $(`#camVals [data-cv="${k}"] b`); if (b.textContent !== t) b.textContent = t; };
  set('lens', $('#fOut').textContent); set('iris', $('#nOut').textContent); set('focus', `${s.focus === 'AF' ? 'AF' : 'MF'} ${$('#fdOut').textContent.split(' · ')[0]}`);
  set('sh', `1/${shutterSpeed(s.shutter ?? 180)}`); set('iso', String(s.iso ?? 800)); set('nd', s.nd ? (s.nd * 0.3).toFixed(1) : '없음'); set('wb', `${s.wb || 5600}K`);
  $('#camVals [data-cv="iso"] small').textContent = $('#isoLab').textContent;
  const t = [SENSOR().name.replace(/\s*\(.*\)$/, ''), KIT().id === 'free' ? '자유 렌즈' : KIT().name, state.aspect, `${fpsNow()}fps`].join(' · '), l = $('#camSetup span'); if (l.textContent !== t) l.textContent = t; }
document.querySelectorAll('.ptabs').forEach(tb => tb.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const p = tb.closest('.pane').dataset.pane; paneTab(p, b.dataset.tab);
  if (p === 'cam' && mode !== 'mon') renderWorld(); })); // the focus planes in 3D show with the focus tab
document.querySelectorAll('.pane').forEach(x => paneTab(x.dataset.pane));
let pane = null;
// ---- the computer's inspector: views made of the existing panel sections (nothing moves in the page; only what shows changes)
const deskQ = matchMedia('(min-width: 1000px) and (min-height: 560px)'), inspOn = () => deskQ.matches && !phone.matches;
let inspFocus = null, inspFocusSel = false, inspCol = new Set(); try { inspCol = new Set(JSON.parse(localStorage.getItem('previo.inspcol') || '[]')); } catch (e) {}
// sections open and close one by one; opening one leaves the others as they are. Each view remembers what is open.
let inspOpenK = { cam: ['cam:dist', 'cam:shoot'], light: ['light:placed', 'light:add'], set: ['set:room'], person: ['person:cast'], shot: ['shot:move'] }; try { inspOpenK = { ...inspOpenK, ...JSON.parse(localStorage.getItem('previo.inspopen3') || '{}') }; } catch (e) {}
inspOpenK.cam = [...new Set(openList(inspOpenK.cam).map(k => 'cam:' + secOf('cam', k.slice(4))))]; // remembered before 렌즈 · 초점 · 노출 · 카메라 became one
// a folding header at the top of every section (and of the rig panel, which has no tabs)
document.querySelectorAll('.pane[data-pane]').forEach(sec => { const p = sec.dataset.pane, tabs = [...sec.querySelectorAll('.ptabs button[data-tab]')];
  const mk = (key, label, host) => { const h = document.createElement('button'); h.type = 'button'; h.className = 'psh'; h.dataset.sec = key; h.textContent = label; const c = inspCol.has(key); h.setAttribute('aria-expanded', !c); host.classList.toggle('pcollapsed', c); host.prepend(h); };
  if (!tabs.length) mk(p + ':*', p === 'rig' ? '장비' : PANES[p], sec);
  tabs.forEach(b => { const el = sec.querySelector(`.ptab[data-tab="${b.dataset.tab}"]`); if (el) mk(`${p}:${b.dataset.tab}`, cmdLabel(b), el); }); });
// scroll the inspector itself (scrollIntoView would also move the page, which must never scroll)
function inspScrollTo(h) { const db = $('#drawer .db'); if (!db || !h) return; db.scrollTop += h.getBoundingClientRect().top - db.getBoundingClientRect().top; if (scrollX || scrollY) scrollTo(0, 0); }
function inspSecShown(p, t) { const box = secOf(p, t); if (box !== t && camPartOf(camCv) !== t) return false;
  const h = document.querySelector(`.psh[data-sec="${p}:${box}"]`), host = h && h.parentElement; return !!host && host.classList.contains('insp-on') && !host.classList.contains('pcollapsed') && host.getBoundingClientRect().height > 0; }
function inspFold(key, open, keep = true) { const h = document.querySelector(`.psh[data-sec="${key}"]`); if (!h) return; const host = h.parentElement, c = open === undefined ? !host.classList.contains('pcollapsed') : !open;
  host.classList.toggle('pcollapsed', c); h.setAttribute('aria-expanded', !c); if (!keep) return; if (c) inspCol.add(key); else inspCol.delete(key); try { localStorage.setItem('previo.inspcol', JSON.stringify([...inspCol])); } catch (e) {} }
var inspWas = '', inspX = false, inspQuiet = false; // var: syncInspTarget can run first
function inspRender() { const on = inspOn(); $('#app').classList.toggle('inspx', on);
  if (!on && inspX) { inspX = false; document.querySelectorAll('.pane[data-pane]').forEach(x => { x.hidden = x.dataset.pane !== pane; if (x.querySelector('.ptabs')) paneTab(x.dataset.pane, paneTabSel[x.dataset.pane]); }); } // back to the tabbed sheet
  if (!on || !pane) return; inspX = true; const list = inspList(), v = inspFocus ? 'focus' : inspBase();
  document.querySelectorAll('#drawer .pane[data-pane]').forEach(sec => { const p = sec.dataset.pane, mine = list.filter(x => x.startsWith(p + ':') && inspOk(p, x.split(':')[1]));
    // shown sections lose `hidden` too: the Astryx bridge only draws controls that are not inside a hidden element
    sec.classList.toggle('insp-on', mine.length > 0); sec.hidden = !mine.length; sec.querySelectorAll('.ptab[data-tab]').forEach(t => { const on2 = mine.includes(`${p}:${t.dataset.tab}`); t.classList.toggle('insp-on', on2); if (on2) t.hidden = false; }); });
  document.querySelectorAll('#drawer .psh').forEach(h => { const [p, t] = h.dataset.sec.split(':'), b = t !== '*' && inspTabBtn(p, t); if (b) h.textContent = cmdLabel(b); }); // 센서 / 화면비 follows the mode
  document.querySelectorAll('#inspTabs button').forEach(b => b.setAttribute('aria-pressed', !inspFocus && b.dataset.insp === v));
  const vk = v + ':' + (inspFocus || ''); if (vk !== inspWas) { inspWas = vk; const db = $('#drawer .db'); if (db) db.scrollTop = 0; }
  // the list's order, across panels: panels flatten (display: contents) and each section takes its place in the list
  list.forEach((key, i) => { const h = document.querySelector(`.psh[data-sec="${key}"]`); if (!h) return; const host = h.parentElement; if (host.classList.contains('pane')) [...host.children].forEach(c => c.style.order = i * 2 + 1); else host.style.order = i * 2 + 1; });
  const sp = $('#shotPickS'); if (sp) { const li = list.indexOf('cam:shoot'); sp.classList.toggle('insp-hide', li < 0); sp.style.order = li * 2; } // the shot picker belongs to the shot, just before 촬영
  // the open section: the focused one alone, or the view's remembered one (the first section when that one is not in this view)
  const ok = list.filter(k => { const h = document.querySelector(`.psh[data-sec="${k}"]`); return h && h.parentElement.classList.contains('insp-on'); });
  const want = openList(inspOpenK[v]); if (!inspFocus && want.length && !want.some(k => ok.includes(k))) inspOpenK[v] = ok.slice(0, 1);
  const open = inspFocus ? [inspFocus] : openList(inspOpenK[v]); ok.forEach(k => inspFold(k, open.includes(k), false));
  $('#drawerTitle').textContent = inspTitle(); syncInspTarget(); }
function inspTitle() { const v = inspFocus ? 'focus' : inspBase(), sn = `S${String(state.sel + 1).padStart(2, '0')}`; return v !== 'focus' ? (['cam', 'rig', 'shot'].includes(v) ? `${PANES[v]} · ${sn}` : PANES[v]) : inspFocusSel ? inspTargetName() : (document.querySelector(`.psh[data-sec="${inspFocus}"]`) || {}).textContent || ''; }
// a section asked for by name (palette, commander, tutorial): opened and scrolled to inside its view, or shown alone when it is in no view
function inspShow(p, t) { if (inspQuiet || !inspOn()) return; const key = `${p}:${secOf(p, t)}`;
  if (!pane) return; const base = INSP_PANE[pane] || [];
  paneTabSel[p] = t; // the tutorial and the 3D focus planes read the asked-for section from here too
  if (key === inspFocus) {} else if (base.includes(key)) { inspFocus = null; inspFocusSel = false; } else { inspFocus = key; inspFocusSel = false; } // an explicit ask beats the picked view
  if (!inspFocus) inspOpenSet(inspBase(), key, true); inspRender(); inspFold(key, true, false); const h = document.querySelector(`.psh[data-sec="${key}"]`); if (h) requestAnimationFrame(() => { inspScrollTo(h); }); }
// what is picked decides the view: a light, a person or an object shows just its section; nothing picked goes back to the shot
function inspSelect() { if (!inspOn()) return; const k = selObj ? (selObj.kind === 'light' ? 'light:placed' : selObj.kind === 'subj' ? null : 'set:props') : null; if (selObj && selObj.kind === 'subj') { inspFocus = null; inspFocusSel = false; inspRender(); return; }
  if (k) { inspFocus = k; inspFocusSel = true; } else if (inspFocusSel) { inspFocus = null; inspFocusSel = false; } inspRender(); }
$('#inspTabs').addEventListener('click', e => { const b = e.target.closest('[data-insp]'); if (!b) return; inspFocus = null; inspFocusSel = false; openPane(b.dataset.insp === 'scene' ? 'set' : 'cam'); inspRender(); requestAnimationFrame(() => { const db = $('#drawer .db'); if (db) db.scrollTop = 0; }); }); // a tab starts at its top
$('#drawer').addEventListener('click', e => { const h = e.target.closest('.psh'); if (!h) return; const key = h.dataset.sec, wasOpen = h.getAttribute('aria-expanded') === 'true';
  if (inspFocus) inspFold(key); else { inspOpenSet(inspBase(), key, !wasOpen); inspRender(); if (!wasOpen) requestAnimationFrame(() => inspScrollTo(h)); }
  const [p, t] = key.split(':'); if (t !== '*') paneTabSel[p] = t === 'shoot' ? camPartOf(camCv) : t; if (t === 'shoot') renderWorld(); });
deskQ.addEventListener('change', () => inspRender());
var inspReady = true; // var: paneTab runs at start-up, before this block
// installed on a phone: keep it upright (browsers that cannot lock just show the turn-back wall)
if (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 520 && matchMedia('(display-mode: standalone)').matches) try { screen.orientation.lock('portrait').catch(() => {}); } catch (e) {}
function sheetStage(st) { const app = $('#app'); if (!st) return app.dataset.sheet || 'peek'; if (!SHEET_STEPS.includes(st)) st = 'peek';
  app.dataset.sheet = st; try { sessionStorage.setItem('previo.sheet', st); } catch (e) {} $('#sheetGrip').setAttribute('aria-label', '시트 크기: ' + SHEET_KO[st]);
  wsz = null; vsz = null; requestAnimationFrame(() => { wsz = null; vsz = null; renderAll(); }); return st; }
{ const g = $('#sheetGrip'); let d = null;
  g.addEventListener('pointerdown', e => { d = { x: e.clientX, y: e.clientY, moved: false }; g.setPointerCapture(e.pointerId); e.preventDefault(); });
  g.addEventListener('pointermove', e => { if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true; });
  g.addEventListener('pointerup', e => { if (!d) return; const moved = d.moved; d = null;
    if (!moved) { const ss = sheetSteps(); return sheetStage(ss[(ss.indexOf(sheetStage()) + 1) % ss.length]); }
    const a = $('#app').getBoundingClientRect(), size = $('#rail').getBoundingClientRect().top - e.clientY, total = a.height;
    const want = phone.matches ? [Math.min(200, total * 0.3), total * 0.5] : [total * 0.34, total * 0.55, total * 0.92]; let bi = 0; want.forEach((w, i) => { if (Math.abs(w - size) < Math.abs(want[bi] - size)) bi = i; }); sheetStage(SHEET_STEPS[bi]); });
  g.addEventListener('pointercancel', () => { d = null; });
  // a tap that moves the sheet must not also click whatever slides under the finger
  g.addEventListener('touchend', e => e.preventDefault(), { passive: false });
  g.addEventListener('click', e => { if (e.detail === 0) { const ss = sheetSteps(); sheetStage(ss[(ss.indexOf(sheetStage()) + 1) % ss.length]); } }); } // Enter / Space
function placeDrawer() { $('#drawer').style.bottom = ''; $('#app').classList.toggle('docked', !!pane && phone.matches); }
function openPane(p) { pickSheet(false); if (p === 'rig') { openPane('cam'); paneTab('cam', 'rig'); return; } // 장비 is a tab of the camera now (old callers and the R key still ask for it by name)
  const mini = false; if (p === 'person' && selObj && selObj.kind === 'subj') poseK = castK = selObj.k; if (p === 'person') poseSig = ''; if (p && !pane && small()) { let st = 'peek'; if (!phone.matches) try { st = sessionStorage.getItem('previo.sheet') || 'peek'; } catch (e) {} sheetStage(st); } pane = p; $('#drawer').hidden = !p || mini; $('#app').classList.toggle('docked', !!p && !mini && phone.matches); $('#app').classList.toggle('paneon', !!p && !mini); 
  document.querySelectorAll('.pane').forEach(x => x.hidden = x.dataset.pane !== p);
  if (p === 'person') syncPose();
  document.querySelectorAll('#rail button').forEach(b => b.setAttribute('aria-pressed', b.dataset.pane === p)); $('#topShot').setAttribute('aria-pressed', p === 'shot');
  if (p) { $('#drawerTitle').textContent = PANES[p]; $('#drawerIcon').innerHTML = $(`#rail button[data-pane="${p}"] svg`).outerHTML; placeDrawer(); }
  // asking for a panel (C / L / T / H, a tab, the palette) beats the picked thing's view; autoInspect re-applies the picked view after this
  if (!p || (inspFocus && !inspFocus.startsWith(p + ':'))) { inspFocus = null; inspFocusSel = false; } inspRender();
  if (p && inspX && !inspFocus) { const first = inspList().find(k => k.startsWith(p + ':')), h = first && document.querySelector(`.psh[data-sec="${first}"]`); if (h) requestAnimationFrame(() => { inspScrollTo(h); }); }
  try { if (state && state.shots && state.shots.length) syncShotPick(); } catch (e) {}
  if (mode === 'mon') { vsz = null; drawMonitor(); } else if (state && state.shots && state.shots.length && $('#startScreen').hidden) renderWorld(); }
$('#rail').addEventListener('click', e => { const b = e.target.closest('button[data-pane]'); if (b) openPane(pane === b.dataset.pane ? null : b.dataset.pane); });
$('#drawerClose').onclick = () => openPane(null);
phone.addEventListener('change', () => { if (pane) openPane(pane); placeDrawer(); buildStrip(); }); // crossing the phone width swaps the quick bar and the phone panel
let raf = 0, cardT = 0;
function changed(commit, all) {
  if (play) stopPlay();
  if (commit && !isPro() && !play) fitExposure(cur()); // 간편 모드 never asks about exposure: every change is metered for you
  save(); if (commit) histCommit();
  if (all) { buildStrip(); renderAll(); updateBoardIfOpen(); return; }
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => { renderAll(); clearTimeout(cardT); if (commit) { updateCurrentCard(); updateBoardIfOpen(); } else cardT = setTimeout(updateCurrentCard, 120); });
}
document.addEventListener('keydown', e => {
  const inField = e.target instanceof Element && !!e.target.closest('input,textarea,select');
  if (build.on && !inField) { if (e.key === 'Escape') { if (build.pts.length) { build.pts = []; syncBuild(); renderWorld(); } else buildToggle(false); return; } if (e.key === 'Enter') { buildToggle(false); return; } }
  if (placing && !inField) { if (e.key === 'Escape') { cancelPlace(); return; } if (e.key === 'r' || e.key === 'R') { rotPlace(e.shiftKey ? -90 : 90); return; } if (e.key === 'Enter') { confirmPlace(); return; } }
  if ((e.metaKey || e.ctrlKey) && !inField && $('#startScreen').hidden) {
    if (e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; } if (e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; } }
  if (e.key === 'Escape' && pane) { openPane(null); return; }
  if (inField) return;
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', reTheme);
new MutationObserver(reTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- tool palette (computer): the existing tools in groups, as in a 3D package. Each tool runs exactly what its old button
   or panel tab runs; nothing here is a new action. Groups fold, the palette narrows to icons, favourites are kept on the device. ---------- */
// the inspector names what it shows: the camera when nothing is picked, else the picked light, person or object
function inspTargetName() { try {
  if (!selObj) return '카메라';
  if (selObj.id === 'SUN') return '햇빛';
  const o = findObj(selObj.id); if (!o) return '카메라';
  if (selObj.kind === 'subj') return '인물 ' + castLabel(selObj.k);
  if (selObj.kind === 'prop') return (PROPS[o.type] && PROPS[o.type].name) || '가구';
  if (selObj.kind === 'light') return lightLabel(o);
  return '고른 것'; } catch (e) { return '카메라'; } }
function syncInspTarget() { const el = $('#inspTarget'), t = inspX && pane ? inspTitle() : inspTargetName(); if (inspX && pane && $('#drawerTitle').textContent !== t) $('#drawerTitle').textContent = t; if (el && el.textContent !== t) el.textContent = t; }
var TOOLS = null, palFavs = [], palFolded = [], palReady = false;
function palTools() {
  const objSel = () => !$('#objBar').hidden, press = q => () => { const b = $(q); if (b) b.click(); }, panel = (pn, tab) => () => { openPane(pn); paneTab(pn, tab); };
  const svgOf = q => { const e = $(q); const v = e && e.querySelector('svg'); return v ? v.outerHTML : ''; };
  const ic = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  return [
    { id: 'select', group: 'move', name: '선택', key: 'Esc', icon: ic('<path d="M5 3l13 8-6 1.5L9.5 19z"/>'), active: () => !placing && !build.on && !(tape && tape.on),
      run: () => { if (placing) cancelPlace(); if (build.on) buildToggle(false); if (tape && tape.on) $('#tapeBtn').click(); selObj = null; camSel = false; syncSet(); syncBars(); renderWorld(); } },
    { id: 'camMove', group: 'move', name: '카메라 끌기 / 축', short: '끌기 / 축', key: 'J', icon: svgOf('#moveModeBtn'), run: press('#moveModeBtn'), on: () => mode !== 'mon', why: '모니터 화면에서는 쓸 수 없어요', active: () => camMove === 'free' },
    { id: 'objMove', group: 'move', name: '물체 옮기기', short: '옮기기', icon: svgOf('#oMove'), run: press('#oMove'), on: objSel, why: '물체를 먼저 고르세요' },
    { id: 'rotL', group: 'rotate', name: '왼쪽으로 90°', short: '왼쪽 90°', icon: svgOf('#oRotL'), run: press('#oRotL'), on: objSel, why: '물체를 먼저 고르세요' },
    { id: 'rotR', group: 'rotate', name: '오른쪽으로 90°', short: '오른쪽 90°', icon: svgOf('#oRotR'), run: press('#oRotR'), on: objSel, why: '물체를 먼저 고르세요' },
    { id: 'level', group: 'rotate', name: '수평 맞추기', short: '수평', key: 'O', icon: svgOf('#levelBtn'), run: press('#levelBtn') },
    { id: 'aimA', group: 'camera', name: 'A 바라보기', short: 'A 보기', key: 'U', icon: svgOf('#aimA'), run: press('#aimA') },
    { id: 'aimB', group: 'camera', name: 'B 바라보기', short: 'B 보기', icon: svgOf('#aimB'), run: press('#aimB'), on: () => !!(cur().B && cur().B.on), why: '인물 B가 이 샷에 나올 때 쓸 수 있어요' },
    { id: 'fit', group: 'camera', name: '맞춤', key: '0', icon: svgOf('#fitBtn'), run: press('#fitBtn'), on: () => mode !== 'mon', why: '모니터 화면에서는 쓸 수 없어요' },
    { id: 'wider', group: 'camera', name: '렌즈 더 넓게', short: '렌즈 넓게', key: 'Z', icon: ic('<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>'), run: () => lensStep(-1) },
    { id: 'narrower', group: 'camera', name: '렌즈 더 좁게', short: '렌즈 좁게', key: 'X', icon: ic('<path d="M4 12h16M8 8l4 4-4 4M16 8l-4 4 4 4"/>'), run: () => lensStep(1) },
    { id: 'cast', group: 'add', name: '인물', key: 'Y', icon: ic('<circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>'), run: panel('person', 'cast') },
    { id: 'lightAdd', group: 'add', name: '조명 추가', key: 'L', icon: svgOf('#rail [data-pane="light"]'), run: panel('light', 'add') },
    { id: 'propAdd', group: 'add', name: '가구 추가', icon: svgOf('#rail [data-pane="set"]'), run: panel('set', 'add') },
    { id: 'dup', group: 'object', name: '복제', icon: svgOf('#oDup'), run: press('#oDup'), on: () => objSel() && !$('#oDup').hidden, why: '물체를 먼저 고르세요' },
    { id: 'del', group: 'object', name: '삭제', key: 'Delete', icon: svgOf('#oDel'), run: press('#oDel'), on: () => objSel() && !$('#oDel').hidden, why: '물체를 먼저 고르세요' },
    { id: 'edit', group: 'object', name: '편집', icon: svgOf('#oEdit'), run: press('#oEdit'), on: () => objSel() && !$('#oEdit').hidden, why: '물체를 먼저 고르세요' },
    { id: 'build', group: 'measure', name: '짓기 (벽 · 바닥 · 블록)', short: '짓기', icon: svgOf('#buildBtn'), run: press('#buildBtn'), on: () => mode !== 'mon', why: '모니터 화면에서는 쓸 수 없어요', active: () => build.on },
    { id: 'tape', group: 'measure', name: '줄자 (탑 화면)', short: '줄자', icon: svgOf('#tapeBtn'), run: press('#tapeBtn'), on: () => mode === 'top', why: '탑 화면에서 쓸 수 있어요', active: () => !!(tape && tape.on) },
    { id: 'axis', group: 'measure', name: '가상선', icon: ic('<path d="M3 17L21 7"/><circle cx="8" cy="9" r="2"/><circle cx="16" cy="15" r="2"/>'), run: () => { openPane('shot'); paneTab('shot', 'axis'); }, active: () => pane === 'shot' && (inspOn() ? inspSecShown('shot', 'axis') : paneTabSel.shot === 'axis') },
    { id: 'path', group: 'measure', name: '인물 동선', short: '동선', icon: ic('<path d="M4 18c3-6 5 2 8-4s5-4 8-8"/><circle cx="4" cy="18" r="1.5"/><circle cx="20" cy="6" r="1.5"/>'), run: press('#kfAdd') },
  ];
}
function toolBtn(t) { return `<button class="ptool" type="button" data-tool="${t.id}" title="${t.name}${t.key ? ` (${t.key})` : ''}" aria-pressed="false"><span class="pic">${t.icon}</span><span class="plabel">${t.short || t.name}</span></button>`; }
function buildPalette() {
  const el = $('#palette'); if (!el) return; TOOLS = palTools(); palFavs = palGet('previo.favs', []).filter(id => TOOLS.some(t => t.id === id)); palFolded = palGet('previo.palgroups', ['rotate', 'object']); // the least used groups start folded
  el.innerHTML = ``
    + PAL_GROUPS.map(([g, n]) => { const list = g === 'fav' ? palFavs.map(id => TOOLS.find(t => t.id === id)) : TOOLS.filter(t => t.group === g);
      return `<section class="pgroup" data-group="${g}"${g === 'fav' && !list.length ? ' hidden' : ''}><button class="phead" type="button" aria-expanded="${!palFolded.includes(g)}">${n}</button><div class="plist"${palFolded.includes(g) ? ' hidden' : ''}>${list.map(toolBtn).join('')}</div></section>`; }).join('');
  palReady = true; syncPalette(); }
function syncPalette() { if (!palReady) return;
  document.querySelectorAll('#palette .ptool').forEach(b => { const t = TOOLS.find(x => x.id === b.dataset.tool); if (!t) return;
    const safe = (f, d) => { try { return f(); } catch (e) { return d; } }; // before a project is open there is no current shot
    // a tool that can't be used now stays where it is, greyed, and says why (it is never taken off the palette)
    const off = t.on ? !safe(t.on, false) : false; b.disabled = false; b.setAttribute('aria-disabled', off); b.title = `${t.name}${t.key ? ` (${t.key})` : ''}${off && t.why ? ` · ${t.why}` : ''}`; b.setAttribute('aria-pressed', t.active ? !!safe(t.active, false) : false); b.hidden = !!t.pro && !isPro(); }); }
function paletteFav(id) { palFavs = palFavs.includes(id) ? palFavs.filter(x => x !== id) : [...palFavs, id]; palSet('previo.favs', palFavs); buildPalette();
  toast(palFavs.includes(id) ? '즐겨찾기에 넣었어요' : '즐겨찾기에서 뺐어요'); }
{ const el = $('#palette'); let lp = null;
  el.addEventListener('click', e => { const h = e.target.closest('.phead'); if (h) { const g = h.parentElement.dataset.group; palFolded = palFolded.includes(g) ? palFolded.filter(x => x !== g) : [...palFolded, g]; palSet('previo.palgroups', palFolded); buildPalette(); return; }
    const b = e.target.closest('.ptool'); if (!b) return; if (b.getAttribute('aria-disabled') === 'true') { const t = TOOLS.find(x => x.id === b.dataset.tool); if (t && t.why) toast(t.why); return; } const t = TOOLS.find(x => x.id === b.dataset.tool); if (t) { t.run(); syncPalette(); } });
  // a long press on touch toggles the favourite once: the contextmenu and click that some browsers send after it are swallowed
  let lpDone = false;
  el.addEventListener('contextmenu', e => { const b = e.target.closest('.ptool'); if (!b) return; e.preventDefault(); if (lpDone) return; paletteFav(b.dataset.tool); });
  el.addEventListener('click', e => { if (lpDone) { lpDone = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('pointerdown', e => { const b = e.target.closest('.ptool'); lpDone = false; if (!b || e.pointerType === 'mouse') return; lp = setTimeout(() => { lp = null; lpDone = true; paletteFav(b.dataset.tool); }, 500); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => el.addEventListener(t, () => { if (lp) { clearTimeout(lp); lp = null; } })); }
buildPalette();

/* ---------- commander (⌘K / Ctrl+K, computer): find any tool, panel section, export, view, shot action or setting by name.
   The list is gathered fresh from the screen each time it opens; running an item presses the existing button or calls the
   existing function, so nothing here is a new action. Things that cannot be used right now are left out. ---------- */
// the text a button shows in this mode (labels can carry a 간편 and a 프로 wording side by side)
function cmdLabel(b) { const c = b.cloneNode(true); c.querySelectorAll(isPro() ? '[data-simple]' : '[data-pro]').forEach(x => x.remove()); c.querySelectorAll('kbd,svg,.ax-host').forEach(x => x.remove());
  return (c.textContent || b.getAttribute('aria-label') || b.title || '').replace(/\s+/g, ' ').trim(); }
// usable: not hidden or switched off on the way up to its menu, and not 프로-only in 간편 모드
function cmdUsable(b, top) { if (!b || b.disabled) return false; for (let e = b; e && e !== top; e = e.parentElement) { if (e.hidden || (e.hasAttribute('data-pro') && !isPro()) || (e.hasAttribute('data-simple') && isPro())) return false; } return true; }
function cmdItems() { const out = [], add = it => { try { if (!it.on || it.on()) out.push(it); } catch (e) {} }, pro = isPro(), click = q => () => { const b = $(q); if (b) b.click(); };
  // palette tools
  const edit = view === 'edit', SAME_TAB = { 'light:add': 'lightAdd', 'person:cast': 'cast', 'set:add': 'propAdd' };
  if (edit) (TOOLS || palTools()).forEach(t => { if (t.pro && !pro) return; add({ id: 'tool:' + t.id, group: 'tool', name: t.name, key: t.key, on: t.on, run: () => { t.run(); syncPalette(); } }); });
  // panel sections
  if (edit) document.querySelectorAll('.pane[data-pane]').forEach(sec => { const pn = sec.dataset.pane, rb = $(`#rail [data-pane="${pn}"]`); if (!PANE_NAME[pn] || (rb && rb.hasAttribute('data-pro') && !pro) || (sec.hasAttribute('data-pro') && !pro)) return;
    const tabs = [...sec.querySelectorAll('.ptabs button[data-tab]')];
    if (!tabs.length) add({ id: 'tab:' + pn, group: 'tool', name: PANE_NAME[pn] + ' 패널', words: '패널', run: () => openPane(pn) });
    tabs.forEach(b => { if (!cmdUsable(b, sec) || SAME_TAB[pn + ':' + b.dataset.tab]) return; add({ id: `tab:${pn}:${b.dataset.tab}`, group: 'tool', name: `${PANE_NAME[pn]} › ${cmdLabel(b)}`, words: PANE_NAME[pn] + ' 패널', run: () => { openPane(pn); paneTab(pn, b.dataset.tab); } }); }); });
  // the values of 촬영, each by its own name
  if (edit && pro) [['focus', '초점', 'focus'], ['lens', '렌즈', 'lens'], ['expo', '노출', 'iris'], ['fmt', '카메라', 'fmt'], ['sh', '셔터', 'sh'], ['iso', 'ISO', 'iso'], ['nd', 'ND', 'nd'], ['wb', '색온도', 'wb']].forEach(([k, n, v]) =>
    add({ id: 'tab:cam:' + k, group: 'tool', name: '카메라 › ' + n, words: '카메라 패널 촬영', run: () => { openPane('cam'); paneTab('cam', camPartOf(v)); camValue(v); } }));
  // views and layout
  add({ id: 'view:vp1', group: 'view', name: '한 화면', words: '1 화면 배치 레이아웃 뷰포트', on: () => vpRoom() && vpLay !== '1', run: () => setVp('1') });
  add({ id: 'view:vp3', group: 'view', name: '세 화면', words: '3 화면 배치 레이아웃 뷰포트 탑 카메라', on: () => vpRoom() && vpLay !== '3', run: () => setVp('3') });
  add({ id: 'view:3d', group: 'view', name: '3D 보기', key: '1', words: '시점 세트', on: () => view === 'edit' && mode !== '3d', run: () => setMode('3d') });
  add({ id: 'view:mon', group: 'view', name: '카메라 보기 (모니터)', key: '2', words: '시점 모니터 화면', on: () => view === 'edit' && (multi() ? vpCamPane() < 0 : mode !== 'mon'), run: () => setMode('mon') });
  add({ id: 'view:top', group: 'view', name: '탑 보기', key: '3', words: '시점 위 평면 배치도', on: () => view === 'edit' && mode !== 'top', run: () => setMode('top') });
  add({ id: 'view:max', group: 'view', name: VP.max === null ? '지금 칸 크게' : '칸 크게 보기 끝내기', words: '최대화 칸 크게', on: () => multi(), run: () => vpMax(VP.max === null ? VP.hot : VP.max) });
  add({ id: 'view:edit', group: 'view', name: '편집 화면', words: '3D 편집', on: () => view !== 'edit', run: click('#editBtn') });
  add({ id: 'view:board', group: 'view', name: '스토리보드', words: '보드 콘티', on: () => view !== 'board', run: click('#boardBtn') });
  add({ id: 'view:full', group: 'view', name: $('#app').classList.contains('fullscr') ? '전체 화면 끝내기' : '전체 화면', key: 'Shift+F', words: '뷰포트 크게', on: () => view === 'edit', run: click('#fsBtn') });
  // shot actions
  add({ id: 'shot:add', group: 'shot', name: '샷 추가', key: 'N', words: '새 샷 컷', on: () => cmdUsable($('#addBtn'), document.body), run: click('#addBtn') });
  add({ id: 'shot:dup', group: 'shot', name: '샷 복제', key: 'Ctrl+D', words: '복사 컷', on: () => cmdUsable($('#dupBtn'), document.body), run: click('#dupBtn') });
  add({ id: 'shot:del', group: 'shot', name: '샷 삭제', words: '지우기 컷', on: () => cmdUsable($('#delBtn'), document.body) && state.shots.length > 1, run: click('#delBtn') });
  add({ id: 'shot:play', group: 'shot', name: seq ? '재생 멈추기' : '전체 재생', key: 'P', words: '재생 미리보기 시퀀스', on: () => state.shots.length > 0, run: () => playSeq() });
  add({ id: 'shot:prev', group: 'shot', name: '이전 샷', words: '앞 샷', on: () => state.sel > 0, run: () => select(state.sel - 1) });
  add({ id: 'shot:next', group: 'shot', name: '다음 샷', words: '뒤 샷', on: () => state.sel < state.shots.length - 1, run: () => select(state.sel + 1) });
  add({ id: 'shot:photo', group: 'shot', name: '사진으로 구도', on: edit ? undefined : () => false, run: click('#photoIn') });
  // export menu and app menu
  const menu = (root, group) => root && root.querySelectorAll('button').forEach(b => { const id = b.id || (b.dataset.engtab ? 'calc' : ''); if (!id || id === 'uiModeBtn' || id === 'appSearch' || !cmdUsable(b, root)) return;
    const g = ['resetBtn', 'updBtn'].includes(id) ? 'settings' : group, k = id === 'keysBtn' ? '?' : undefined;
    const name = id === 'resetBtn' ? '처음부터 새로 시작' : cmdLabel(b).replace(/\s*\(\?\)$/, '');
    // reset asks to be pressed twice (inside ☰) and copy can fall back to a text box (inside 내보내기): their menu opens first
    const run = id === 'resetBtn' ? () => { appMenu(true); b.click(); b.focus(); } : id === 'copyBtn' ? () => { xMenu(true); b.click(); setTimeout(() => { if ($('#copyFallback').hidden) xMenu(false); }, 400); } : () => b.click();
    add({ id: 'btn:' + id, group: g, name, key: k, run }); });
  menu($('#xMenu'), 'export'); menu($('#appMenu'), 'settings');
  add({ id: 'btn:uiModeBtn', group: 'settings', name: pro ? '간편 모드로 바꾸기' : '프로 모드로 바꾸기', words: '간편 프로 모드', run: click('#uiModeBtn') });
  return out; }
function cmdSearch(q, all = cmdItems()) { const t = String(q || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!t) return all;
  const terms = t.split(' '), gi = g => CMD_GROUPS.findIndex(x => x[0] === g);
  return all.map((it, i) => ({ it, i, hay: (it.name + ' ' + (it.words || '') + ' ' + CMD_SYN.filter(([re]) => re.test(it.name)).map(x => x[1]).join(' ')).toLowerCase(), n: it.name.toLowerCase() }))
    .filter(x => terms.every(w => x.hay.includes(w)))
    .map(x => ({ ...x, r: x.n.startsWith(t) ? 0 : x.n.includes(t) ? 1 : terms.every(w => x.n.includes(w)) ? 2 : 3 }))
    .sort((a, b) => a.r - b.r || gi(a.it.group) - gi(b.it.group) || a.i - b.i).map(x => x.it); }
function cmdRecentIds() { try { const a = JSON.parse(localStorage.getItem('previo.cmdrecent') || '[]'); return Array.isArray(a) ? a.filter(x => typeof x === 'string') : []; } catch (e) { return []; } }
function cmdRemember(id) { const a = [id, ...cmdRecentIds().filter(x => x !== id)].slice(0, 5); try { localStorage.setItem('previo.cmdrecent', JSON.stringify(a)); } catch (e) {} }
function cmdRecent() { const all = cmdItems(); return cmdRecentIds().map(id => all.find(x => x.id === id)).filter(Boolean).slice(0, 5); }
// the dialog: Ctrl+K / ⌘K or the toolbar's 검색; while it is open every key goes to it, never to the app's shortcuts
let cmdShown = [], cmdI = 0, cmdPrev = null;
try { if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $('#cmdKey').textContent = '⌘K'; } catch (e) {}
function cmdOpen() { if (!cmdOk()) return; xMenu(false); appMenu(false); cmdPrev = document.activeElement; $('#cmdk').hidden = false; const i = $('#cmdInput'); i.value = ''; cmdRender(); i.focus(); }
function cmdClose(restore = true) { if ($('#cmdk').hidden) return; $('#cmdk').hidden = true; const f = cmdPrev; cmdPrev = null; if (restore && f && f.isConnected && f.focus) f.focus(); }
function cmdRun(it) { cmdClose(false); cmdRemember(it.id); try { it.run(); } catch (e) { console.warn(e); } }
function cmdRender() { const q = $('#cmdInput').value.trim(), all = cmdItems(); let groups;
  if (!q) { const fav = palFavs.map(id => all.find(x => x.id === 'tool:' + id)).filter(Boolean); groups = [['최근', cmdRecent()], ['즐겨찾기', fav]].filter(g => g[1].length);
    if (!groups.length) groups = CMD_GROUPS.map(([g, n]) => [n, all.filter(x => x.group === g)]).filter(g => g[1].length); }
  else { const r = cmdSearch(q, all), order = []; r.forEach(it => { let g = order.find(x => x[0] === it.group); if (!g) order.push(g = [it.group, []]); g[1].push(it); }); groups = order.map(([g, items]) => [CMD_GROUPS.find(x => x[0] === g)[1], items]); }
  cmdShown = []; cmdI = 0;
  const html = groups.map(([n, items], gi) => `<div role="group" aria-labelledby="cmdg${gi}"><div class="cmdgroup" id="cmdg${gi}" role="presentation">${n}</div>` + items.map(it => { const i = cmdShown.push(it) - 1;
    return `<div class="cmdrow" role="option" id="cmdo${i}" data-i="${i}" data-cmd="${esc(it.id)}" aria-selected="${i === 0}"><span class="cmdname">${esc(it.name)}</span>${it.key ? `<kbd>${esc(it.key)}</kbd>` : ''}</div>`; }).join('') + '</div>').join('');
  $('#cmdList').innerHTML = html || '<p class="cmdnone" role="status">찾는 도구가 없어요</p>'; cmdPick(0); }
function cmdPick(i) { if (!cmdShown.length) { $('#cmdInput').removeAttribute('aria-activedescendant'); return; } cmdI = (i + cmdShown.length) % cmdShown.length;
  document.querySelectorAll('#cmdList .cmdrow').forEach(r => r.setAttribute('aria-selected', +r.dataset.i === cmdI)); const r = $('#cmdo' + cmdI); $('#cmdInput').setAttribute('aria-activedescendant', 'cmdo' + cmdI); if (r) r.scrollIntoView({ block: 'nearest' }); }
$('#cmdInput').addEventListener('input', cmdRender);
$('#cmdList').addEventListener('click', e => { const r = e.target.closest('.cmdrow'); if (r && cmdShown[+r.dataset.i]) cmdRun(cmdShown[+r.dataset.i]); });
$('#cmdList').addEventListener('pointerdown', e => e.preventDefault()); // keep typing in the input
$('#cmdList').addEventListener('mousemove', e => { const r = e.target.closest('.cmdrow'); if (r && +r.dataset.i !== cmdI) cmdPick(+r.dataset.i); });
$('#cmdk').addEventListener('pointerdown', e => { if (e.target === $('#cmdk')) cmdClose(); });
$('#cmdBtn').addEventListener('click', () => cmdOpen());
$('#appSearch').addEventListener('click', () => { appMenu(false); cmdOpen(); cmdPrev = document.querySelector('.ax-host[data-for="appMenuBtn"] button') || $('#appMenuBtn'); });
addEventListener('keydown', e => { const k = e.key;
  if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (k === 'k' || k === 'K' || e.code === 'KeyK')) { if (!cmdOk()) return; e.preventDefault(); e.stopPropagation(); if ($('#cmdk').hidden) cmdOpen(); else cmdClose(); return; }
  if ($('#cmdk').hidden) return;
  e.stopPropagation(); // the app's shortcuts never see keys typed here
  if (e.isComposing || e.keyCode === 229) return; // Korean input still being composed
  if (k === 'Escape') { e.preventDefault(); cmdClose(); }
  else if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); cmdPick(cmdI + (k === 'ArrowDown' ? 1 : -1)); }
  else if (k === 'Enter') { e.preventDefault(); const it = cmdShown[cmdI]; if (it) cmdRun(it); }
  else if (k === 'Tab' || k === 'F6' || ((e.metaKey || e.ctrlKey) && (k === 'd' || k === 'D'))) e.preventDefault(); }, true);


// timeline header (computer): the picked shot's move, length and memo, through the same controls the shot panel uses
function syncTlHead() { const h = $('#tlHead'); if (!h || !state || !state.shots || !state.shots.length) return; const s = cur();
  $('#tlNo').textContent = `S${String(state.sel + 1).padStart(2, '0')}`; if ($('#tlMove').value !== s.move) $('#tlMove').value = s.move;
  $('#tlDur').textContent = `${s.dur}초`; if (document.activeElement !== $('#tlNote')) $('#tlNote').value = s.note || ''; }
$('#tlMove').innerHTML = MOVES.map(m => `<option value="${m.k}">${m.ko}</option>`).join('');
$('#tlMove').addEventListener('change', e => { const b = document.querySelector(`#moves [data-move="${e.target.value}"]`); if (b) b.click(); });
$('#tlDurM').onclick = () => $('#durM').click(); $('#tlDurP').onclick = () => $('#durP').click();
$('#tlNote').addEventListener('input', e => { const f = $('#fNote'); f.value = e.target.value; f.dispatchEvent(new Event('input', { bubbles: true })); });
$('#fNote').addEventListener('input', e => { const t = $('#tlNote'); if (t && document.activeElement !== t) t.value = e.target.value; });
$('#tlNote').addEventListener('change', () => $('#fNote').dispatchEvent(new Event('change', { bubbles: true })));
// timeline height: drag the top edge (96–360 px), kept on the device
{ const app = $('#app'), clampH = h => Math.max(96, Math.min(360, Math.round(innerHeight * .45), Math.round(h)));
  try { const v = +localStorage.getItem('previo.tlh'); if (v) app.style.setProperty('--tlh', clampH(v) + 'px'); } catch (e) {}
  let drag = null; const el = $('#tlResize'), setH = h => { app.style.setProperty('--tlh', clampH(h) + 'px'); wsz = null; vsz = null; };
  el.addEventListener('pointerdown', e => { drag = { y: e.clientY, h: $('.shots').getBoundingClientRect().height }; el.setPointerCapture(e.pointerId); e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (drag) setH(drag.h + drag.y - e.clientY); });
  el.addEventListener('pointerup', () => { if (!drag) return; drag = null; if (!app.style.getPropertyValue('--tlh')) return; try { localStorage.setItem('previo.tlh', parseInt(getComputedStyle(app).getPropertyValue('--tlh'))); } catch (e) {} renderAll(); });
  el.addEventListener('keydown', e => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); setH($('.shots').getBoundingClientRect().height + (e.key === 'ArrowUp' ? 16 : -16)); try { localStorage.setItem('previo.tlh', parseInt(getComputedStyle(app).getPropertyValue('--tlh'))); } catch (er) {} renderAll(); }); }
document.querySelectorAll('#vpLay button').forEach(b => b.addEventListener('click', () => setVp(b.dataset.vp)));
// F6 / Shift+F6 move between the areas (header, stage, panel, shot strip), as in desktop apps (user decision)
document.addEventListener('keydown', e => { if (e.key !== 'F6') return; e.preventDefault();
  const zones = ['.bar', '#stage', '#drawer', '.shots'].map(q => $(q)).filter(z => z && !z.hidden && z.offsetParent !== null);
  const i = zones.findIndex(z => z.contains(document.activeElement)), z = zones[(i + (e.shiftKey ? -1 : 1) + zones.length) % zones.length]; if (!z) return;
  const f = [...z.querySelectorAll('button, [tabindex="0"], input, select, textarea')].find(x => !x.disabled && !x.classList.contains('ax-legacy') && x.offsetParent !== null);
  if (f) f.focus(); else { z.tabIndex = -1; z.focus(); } });
// passive panes take input themselves (see vpActivate); the view menu and the camera pane's press mark the pane
['#world2wrap', '#world3wrap'].forEach(sel => { const w = $(sel);
  w.addEventListener('pointerdown', e => { const i = VP.panes.findIndex(q => q.el === w); if (i < 0 || ptrs.size > 0) return; e.preventDefault(); e.stopPropagation(); vpActivate(i, e); }, true);
  w.addEventListener('wheel', e => { const i = VP.panes.findIndex(q => q.el === w); if (i < 0) return; e.preventDefault(); e.stopPropagation(); vpActivate(i, e); }, { capture: true, passive: false }); });
$('#vf').addEventListener('pointerdown', () => { const c = vpCamPane(); if (multi() && c >= 0 && VP.hot !== c) { VP.hot = c; vpLayout(); } }, true);
$('#worldwrap').addEventListener('pointerdown', () => { if (multi() && VP.hot !== VP.act) { VP.hot = VP.act; vpLayout(); } }, true);
document.querySelectorAll('.vpframe').forEach((f, i) => { const h = f.querySelector('.vphead');
  h.addEventListener('click', e => { if (e.target.closest('[data-vview]')) return; // the pane's name, not a switch: the three views are fixed
    if (e.target.closest('.vpmax')) return vpMax(i);
    const vs = e.target.closest('[data-vshow]'); if (vs) { e.stopPropagation(); guideMenu($('#guideMenu').hidden, vs); return; }
    if (e.target.closest('[data-vrig]')) { openPane('rig'); return; }
    if (e.target.closest('[data-vgrid]')) { const q = VP.panes[i]; q.grid = !q.grid; vpSave(); if (i === VP.act) showGrid = q.grid; vpLayout(); renderAll(); } });
  h.addEventListener('dblclick', e => { if (!e.target.closest('button')) vpMax(i); }); });
// a double-click on an empty spot of the interactive canvas (a press that only turned or slid the view) maximizes its pane
let vpEmptyDown = false; wcv.addEventListener('pointerdown', () => { vpEmptyDown = !!wDrag && (wDrag.t === 'orbit' || wDrag.t === 'pan'); });
wcv.addEventListener('dblclick', () => { if (multi() && vpEmptyDown) vpMax(VP.act); });
// splitters between the panes: drag (or arrow keys) within 0.3–0.8 across and 0.2–0.8 down, kept on the device
document.querySelectorAll('.vpsplit').forEach(sp => { const ax = sp.dataset.axis; let on = false, raf = 0;
  const set = v => { VP.split[ax] = +(ax === 'x' ? vpClamp(v, 0.3, 0.8, 0.45) : vpClamp(v, 0.2, 0.8, 0.5)).toFixed(3); if (!raf) raf = requestAnimationFrame(() => { raf = 0; vpLayout(); wsz = null; vsz = null; renderAll(); }); };
  sp.addEventListener('pointerdown', e => { on = true; sp.classList.add('on'); sp.setPointerCapture(e.pointerId); e.preventDefault(); });
  sp.addEventListener('pointermove', e => { if (!on) return; const r = $('#stage').getBoundingClientRect(); set(ax === 'x' ? (e.clientX - r.left - VP_GAP / 2) / (r.width - VP_GAP) : (e.clientY - r.top - VP_GAP / 2) / (r.height - VP_GAP)); });
  const end = () => { if (!on) return; on = false; sp.classList.remove('on'); vpSave(); }; sp.addEventListener('pointerup', end); sp.addEventListener('pointercancel', end);
  sp.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!d) return; e.preventDefault(); set(VP.split[ax] + d * 0.02); vpSave(); }); });
addEventListener('resize', applyVp); applyVp();
// the stage also changes size without a window resize (timeline height, inspector, palette width): lay the panes out again
if (window.ResizeObserver) { let vpRo = 0; new ResizeObserver(() => { if (!multi() || vpRo) return; vpRo = requestAnimationFrame(() => { vpRo = 0; vpLayout(); wsz = null; vsz = null; renderAll(); }); }).observe($('#stage')); }
let rz; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { vsz = null; wsz = null; renderAll(); if (view === 'board' && $('#board').clientWidth !== boardW) buildBoard(); }, 60); }).observe($('#stage'));

// every step is a mission: a ring on the thing to use, one line on what to do, and on to the next as soon as it is done
// (tutHit: buttons pressed since the step began, for missions that are "press this")
let tutHits = new Set();
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[id],[data-tab],[data-mode],[data-pane]'); if (!b) return;
  if (b.id) tutHits.add(b.id); if (b.dataset.tab) tutHits.add('tab:' + b.dataset.tab); }, true);
function lessons() { const touch = coarse.matches, pro = isPro(), CLOSE = () => { if (pane) openPane(null); };
  return [
    { id: 'c1', t: '화면 구성', steps: [
      { t: '모니터 보기', p: '「모니터」를 눌러요. 렌즈로 실제 찍히는 화면이에요.', el: '#modeSeg [data-mode="mon"]', go: CLOSE, test: () => mode === 'mon' },
      { t: '탑 보기', p: '「탑」을 눌러요. 위에서 본 배치도예요.', el: '#modeSeg [data-mode="top"]', test: () => mode === 'top' },
      { t: '3D 보기', p: '「3D」를 눌러요. 세트를 둘러보는 화면이에요.', el: '#modeSeg [data-mode="3d"]', test: () => mode === '3d' },
      { t: '작은 모니터', p: '오른쪽 아래 작은 모니터를 눌러요. 찍히는 화면이 크게 나와요.', el: '#pip', test: () => mode === 'mon' },
      { t: '샷 정보', p: 'FS · EYE는 샷 크기와 앵글이에요. 「3D」로 돌아가요.', el: '#modeSeg [data-mode="3d"]', test: () => mode === '3d' },
      { t: '도구 열기', p: '왼쪽 도구에서 「카메라」를 눌러 패널을 열어요.', el: RAIL('cam'), test: onPane('cam') },
      { t: '패널 닫기', p: '패널의 ✕를 눌러 닫아요.', el: '#drawerClose', test: () => !pane },
      { t: '씬 제목', p: '위의 씬 제목을 눌러 이름을 바꿔요.', el: '#title', test: q => state.title !== q.title } ] },
    { id: 'c2', t: '세트 꾸미기', steps: [
      { t: '세트 패널', p: '도구에서 「세트」를 눌러요.', el: RAIL('set'), go: () => { if (mode === 'mon') setMode('3d'); }, test: onPane('set') },
      { t: '공간 탭', p: '「공간」 탭을 눌러요.', el: TAB('set', 'room'), test: onTab('set', 'room') },
      { t: '방 크기', p: '방 크기를 다른 평수로 바꿔요.', el: '#roomSeg', go: TPANE('set', 'room'), test: q => (state.set.room ? state.set.room.py : 0) !== q.py },
      { t: '인물 탭', p: '「인물」을 눌러요.', el: TAB('person', 'cast'), test: onTab('person', 'cast') },
      { t: '인물 추가', p: '인물 추가 버튼으로 한 사람을 더해요.', el: '#castList', go: TPANE('person', 'cast'), test: q => subjKeys(cur()).length > q.nsubj },
      { t: '가구 추가 탭', p: '「가구 추가」 탭을 눌러요.', el: TAB('set', 'add'), test: onTab('set', 'add') },
      { t: '테이블 놓기', p: touch ? '테이블을 골라 놓을 자리를 누르고 「놓기」를 눌러요.' : '테이블을 골라 바닥을 클릭해 놓아요. R로 돌려요.', el: placing ? '#placeBar' : '#propAdd', elFn: () => placing ? '#placeBar' : '#propAdd', go: TPANE('set', 'add'), test: q => state.set.props.length > q.props },
      { t: '하나 더', p: '의자나 소품을 하나 더 놓아요.', elFn: () => placing ? '#placeBar' : '#propAdd', go: TPANE('set', 'add'), test: q => state.set.props.length > q.props },
      { t: '가구 고르기', p: '3D에서 놓은 가구를 눌러요.', go: () => { openPane(null); if (mode !== '3d') setMode('3d'); selObj = null; syncSet(); syncBars(); }, elFn: () => '#world', test: () => !!(selObj && selObj.kind === 'prop') },
      { t: '돌리기', p: '아래 막대의 돌리기 버튼을 눌러요. 끌어서 옮겨도 돼요.', el: '#objBar .toolbar', test: q => state.set.props.map(o => `${o.x},${o.z},${o.yaw}`).join() !== q.pyaw },
      { t: '인물 옮기기', p: '인물을 끌어 테이블 옆으로 옮겨요. 발밑 동그라미를 끌면 방향이 돌아요.', go: () => { selObj = null; syncBars(); }, elFn: () => '#world', test: q => lessonSnap().subj !== q.subj } ] },
    { id: 'c3', t: '샷 1 · 와이드', steps: [
      { t: '카메라 고르기', p: '3D의 카메라(파란 동그라미)를 눌러요.', gizmo: true, go: () => { CLOSE(); if (mode !== '3d') setMode('3d'); camSel = false; renderWorld(); }, test: () => camSel },
      { t: '끌어서 옮기기', p: '가운데 손잡이를 끌어 방 구석으로 옮겨요. 높이는 그대로예요.', gizmo: true, go: () => { if (camMove !== 'free') { camMove = 'free'; syncCamMove(); } camSel = true; renderWorld(); }, test: q => lessonSnap().xz !== q.xz },
      { t: '팬 돌리기', p: '바깥 링을 끌어 카메라를 좌우로 돌려요.', gizmo: true, go: () => { camSel = true; renderWorld(); }, test: q => lessonSnap().pan !== q.pan },
      { t: 'A 바라보기', p: '「A 바라보기」를 눌러 인물을 겨눠요.' + (touch ? '' : ' (U)'), el: '#aimA', test: () => tutHit('aimA') },
      { t: '축 모드', p: '이동 방식 버튼을 눌러 「축」으로 바꿔요. X · Y(붐) · Z 화살표로 움직여요.' + (touch ? '' : ' (J)'), el: '#moveModeBtn', test: () => camMove === 'axis' },
      { t: '끌기 모드', p: '한 번 더 눌러 「끌기」로 돌아와요.', el: '#moveModeBtn', test: () => camMove === 'free' },
      { t: '카메라 패널', p: '도구에서 「카메라」를 열어요.', el: RAIL('cam'), test: onPane('cam') },
      { t: '광각 렌즈', p: pro ? '렌즈 슬라이더를 왼쪽으로 밀어 24mm 이하로 바꿔요.' : '「광각」이나 「초광각」을 골라요.', elFn: lensEl, go: TPANE('cam', 'lens'), test: () => eqNow() <= 26 },
      { t: '샷 크기 유지', p: '「샷 크기 유지」를 눌러 켜요. 렌즈를 바꿔도 인물 크기가 같게 카메라가 움직여요.', el: '#keepSeg', go: TPANE('cam', 'lens'), test: () => state.keepSize === true },
      { t: '제자리', p: '「제자리」를 눌러 다시 꺼요. 기본은 카메라가 그대로 있는 거예요.', el: '#keepSeg', test: () => state.keepSize !== true },
      { t: '와이드 완성', p: '카메라를 뒤로 빼서 위 샷 정보가 WS나 FS가 되게 해요.', el: '#stageInfo', go: CLOSE, test: () => ['WS', 'EWS', 'FS'].includes(sizeNow()) } ] },
    { id: 'c4', t: '샷 2 · 투샷', steps: [
      { t: '샷 추가', p: '「＋ 샷」을 눌러 다음 컷을 만들어요.' + (touch ? '' : ' (N)'), el: '#addBtn', go: () => { CLOSE(); if (mode !== '3d') setMode('3d'); }, test: q => state.shots.length > q.shots },
      { t: '모니터로', p: '「모니터」를 눌러요.', el: '#modeSeg [data-mode="mon"]', test: () => mode === 'mon' },
      touch ? { t: '이동 키', p: '「앞」 키를 누르고 있어 인물에게 다가가요.', el: '#movePad', go: TMON, test: q => lessonSnap().cam !== q.cam }
        : { t: '키보드 이동', p: 'W를 누르고 있어 인물에게 다가가요. (S 뒤 · A D 좌우 · Q E 위아래)', el: '#vfbox', go: TMON, test: q => lessonSnap().cam !== q.cam },
      { t: '표준 렌즈', p: touch ? '모니터를 두 손가락으로 벌리거나 오므려 50mm 근처로 맞춰요.' : 'Z · X로 렌즈를 50mm 근처로 맞춰요.', el: '#hudTop', go: TMON, test: () => eqNow() >= 40 && eqNow() <= 62 },
      { t: '미디엄', p: '다가가거나 물러나서 샷 정보가 MS가 되게 해요.', el: '#stageInfo', go: TMON, test: () => ['MS', 'MLS', 'MCU'].includes(sizeNow()) },
      { t: '구도 가이드', p: pro ? '「표시」를 눌러 다른 구도선을 골라요.' : '가이드 버튼을 눌러 다른 구도선을 골라요.', el: '#gThirds, #gShow, .vpframe [data-vshow]', go: TMON, test: q => showThirds !== q.guide },
      ...(vcamOK() ? [
        { t: '가상캠 켜기', p: '「가상캠」을 눌러요. 폰이 카메라가 돼요.', el: '#gVcam', go: TMON, vcam: true, test: () => vcam.on },
        { t: '폰 돌리기', p: '폰을 들고 좌우로 돌리고 위아래로 기울여 봐요.', el: '#vfbox', vcam: true, test: q => vcam.on && lessonSnap().look !== q.look },
        { t: '가상캠 고정', p: '「가상캠」을 다시 눌러 구도를 고정해요.', el: '#gVcam', vcam: true, test: () => !vcam.on }] : []) ] },
    { id: 'c5', t: '샷 3 · 로우 클로즈업', steps: [
      { t: '샷 추가', p: '「＋ 샷」으로 세 번째 컷을 만들어요.', el: '#addBtn', go: CLOSE, test: q => state.shots.length > q.shots },
      { t: '망원 렌즈', p: touch ? '모니터에서 두 손가락을 벌려 85mm 이상으로 좁혀요.' : 'X를 눌러 85mm 이상으로 좁혀요.', el: '#hudTop', go: TMON, test: () => eqNow() >= 70 },
      { t: '카메라 낮추기', p: touch ? '붐 ↓ 키로 카메라를 허리 아래로 내려요.' : 'Q 키로 카메라를 허리 아래로 내려요.', el: touch ? '#movePad' : '#vfbox', go: TMON, test: () => cur().cam.y < 1.15 },
      { t: '올려다보기', p: touch ? '모니터를 아래로 끌어 위를 보게 해요. 앵글이 LOW가 되면 성공!' : '↑ 키로 위를 보게 해요. 앵글이 LOW가 되면 성공!', el: '#stageInfo', go: TMON, test: () => ['LOW', 'WORM'].includes(angNow()) },
      { t: '클로즈업', p: '얼굴이 크게 차도록(CU) 다가가요.', el: '#stageInfo', go: TMON, test: () => ['CU', 'MCU', 'ECU'].includes(sizeNow()) } ] },
    { id: 'c6', t: '조명', steps: [
      { t: '조명 패널', p: '도구에서 「조명」을 눌러요. 해는 꺼져 있어요.', el: RAIL('light'), go: () => { if (mode === 'mon') setMode('3d'); }, test: onPane('light') },
      { t: '조명 추가 탭', p: '「조명 추가」 탭을 눌러요.', el: TAB('light', 'add'), test: onTab('light', 'add') },
      { t: '조명 놓기', p: '조명을 하나 골라 놓아요. 놓을 때 인물을 한 번 겨눠요.', elFn: () => placing ? '#placeBar' : (isPro() ? '#fxAdd' : '#fxSimple'), go: TPANE('light', 'add'), test: q => shotLights(cur()).length > q.lights },
      { t: '밝기 바꾸기', p: '「배치된 조명」에서 밝기를 바꿔요.', el: '#lightEdit', go: TPANE('light', 'placed'), test: q => lessonSnap().ldim !== q.ldim },
      { t: '조명 옮기기', p: '3D에서 조명을 끌어 옮겨요. 작은 모니터로 얼굴 빛을 봐요.', go: () => { CLOSE(); if (mode !== '3d') setMode('3d'); }, elFn: () => '#world', test: q => lessonSnap().ldim !== q.ldim },
      { t: '시간 · 날씨', p: '「시간 · 날씨」에서 시간대를 하나 눌러요.', el: '#todSeg', go: TPANE('light', 'sky'), test: q => lessonSnap().tod !== q.tod } ] },
    { id: 'c7', t: '장비 · 달리 인', steps: [
      ...(pro ? [] : [{ t: '프로 모드', p: '장비 · 노출은 프로 모드 기능이에요. 「프로 모드로」를 눌러요.', act: { label: '프로 모드로', fn: () => setUiMode('pro') }, el: '#coachAct', test: () => isPro() }]),
      { t: '샷 추가', p: '「＋ 샷」으로 네 번째 컷을 만들어요.', el: '#addBtn', go: CLOSE, test: q => state.shots.length > q.shots },
      { t: '장비', p: '카메라에서 「장비」 탭을 눌러요.', el: TAB('cam', 'rig'), go: TPANE('cam'), test: onTab('cam', 'rig') },
      { t: '달리', p: '「이동」 묶음에서 달리를 골라요.', el: '#rigList', go: TPANE('cam', 'rig'), test: () => /^dolly/.test(cur().rig || '') },
      { t: '샷 패널', p: '도구에서 「샷」을 눌러요.', el: RAIL('shot'), test: onPane('shot') },
      { t: '달리 인', p: '무빙에서 「달리 인」을 골라요.', el: '#moves', go: TPANE('shot', 'move'), test: () => cur().move === 'dollyin' },
      { t: '끝 고르기', p: '위의 「끝」을 눌러요.', el: '#kfSeg', go: () => { CLOSE(); if (mode !== '3d') setMode('3d'); }, test: () => kf === 'end' },
      { t: '끝 위치', p: '카메라를 인물 쪽으로 끌어요. 시작부터 여기까지 움직여요.', gizmo: true, go: () => { camSel = true; renderWorld(); }, test: q => lessonSnap().cam !== q.cam },
      { t: '미리 보기', p: '▶을 눌러 이 샷을 재생해요.', el: '#playBtn', test: () => !!play || tutHit('playBtn') },
      { t: '길이', p: '「＋」로 샷 길이를 늘려요.', el: '#durP', go: TPANE('shot', 'move'), test: q => cur().dur !== q.dur },
      { t: '자동 노출', p: '카메라 패널에서 「조리개」를 누르고 「자동 노출」을 눌러요.', el: '#autoExpBtn', go: TPANE('cam', 'expo'), test: () => tutHit('autoExpBtn') } ] },
    { id: 'c8', t: '크레인 업', steps: [
      { t: '샷 추가', p: '「＋ 샷」으로 다섯 번째 컷을 만들어요.', el: '#addBtn', go: CLOSE, test: q => state.shots.length > q.shots },
      { t: '크레인 무빙', p: '무빙에서 「크레인 업」을 골라요.', el: '#moves', go: TPANE('shot', 'move'), test: () => cur().move === 'crane' },
      { t: '지미집', p: '장비에서 지미집이나 텔레크레인을 골라요.', el: '#rigList', go: TPANE('cam', 'rig'), test: () => isCrane(RIG(cur().rig)) },
      { t: '끝 고르기', p: '위의 「끝」을 눌러요. 크레인이 다 올라간 모습을 정할 거예요.', el: '#kfSeg', go: () => { CLOSE(); if (mode !== '3d') setMode('3d'); }, test: () => kf === 'end' },
      { t: '크레인 잡기', p: '3D에서 크레인 팔을 눌러요.', elFn: () => '#world', test: () => craneOn },
      { t: '붐 올리기', p: '붐 ▲를 눌러 팔을 올려요.', el: '#craneBar .toolbar', test: q => lessonSnap().cam !== q.cam } ] },
    { id: 'c9', t: '애니매틱', steps: [
      { t: '샷 고르기', p: '샷 목록에서 첫 샷을 눌러요.', el: '#strip', go: () => { if (craneOn) craneToggle(false); CLOSE(); }, test: () => state.sel === 0 },
      { t: '전체 재생', p: '「전체 재생」을 눌러 애니매틱을 봐요.', el: '#seqBtn', test: () => !!seq },
      { t: '보드', p: '재생이 끝나면 「보드」를 눌러요.', el: '#boardBtn', test: () => view === 'board' },
      { t: '편집으로', p: '「편집」을 눌러 돌아와요.', el: '#editBtn', test: () => view === 'edit' },
      { t: '내보내기', p: '「내보내기」를 눌러요.', el: '#exportBtn', test: () => !$('#xMenu').hidden },
      { t: '샷 리스트', p: '「샷 리스트 복사」를 눌러요. PDF · 링크 공유 · AI 프롬프트도 여기 있어요.', el: '#copyBtn', test: () => tutHit('copyBtn') } ] },
  ]; }
let lessonDone = new Set(); try { lessonDone = new Set(JSON.parse(localStorage.getItem('previo.lessons') || '[]')); } catch (e) {}
let lessonCur = null;
// the tutorial can be switched off and on (Settings in its card, or the menu); switching it off remembers the step, on again carries on from there
let tutOff = false, tutPause = null; try { tutOff = localStorage.getItem('previo.tutoff') === '1'; tutPause = JSON.parse(localStorage.getItem('previo.tutpause') || 'null'); } catch (e) {}
function tutStop() { clearInterval(tourPoll); $('#coach').hidden = true; $('#tourRing').hidden = true; lessonCur = null; tourI = -1; if (vcam.on) vcamToggle(); vpTourEnd(); }
function setTut(on) { tutOff = !on; try { localStorage.setItem('previo.tutoff', on ? '0' : '1'); } catch (e) {} $('#tutSwitch').checked = on; mcTutSync();
  if (!on) { if (lessonCur) tutPause = { id: lessonCur.id, i: Math.max(0, tourI) }; try { localStorage.setItem('previo.tutpause', JSON.stringify(tutPause)); } catch (e) {} tutStop(); toast('튜토리얼을 껐어요. 튜토리얼 버튼에서 다시 켤 수 있어요'); }
  else if (tutPause) { const p = tutPause; tutPause = null; try { localStorage.removeItem('previo.tutpause'); } catch (e) {} startLesson(p.id, p.i); } }
function syncQuests() { const L = lessons(), n = L.filter(l => lessonDone.has(l.id)).length, all = n >= L.length;
  $('#questN').textContent = all ? '' : `${n}/${L.length}`; $('#questBtn').style.setProperty('--qp', Math.round(n / L.length * 100)); $('#questBtn').classList.toggle('done', all); $('#questSum').textContent = `${n} / ${L.length}`;
  $('#tutSwitch').checked = !tutOff;
  $('#questList').innerHTML = L.map((l, i) => `<li class="${lessonDone.has(l.id) ? 'ok' : ''}"><i aria-hidden="true"></i><span><b>${i + 1}. ${l.t}</b><small>미션 ${l.steps.length}개</small></span><button class="btn sm${lessonDone.has(l.id) ? ' ghost' : ' primary'}" data-q="${l.id}">${lessonDone.has(l.id) ? '다시' : '시작'}</button></li>`).join(''); }
function questCard(open) { const c = $('#questCard'); c.hidden = !open; $('#questBtn').setAttribute('aria-expanded', open); if (!open) return; syncQuests();
  const b = $('#questBtn').getBoundingClientRect(); if (phone.matches || !b.width) Object.assign(c.style, { left: '8px', right: '8px', top: '', bottom: Math.max(8, innerHeight - (b.width ? b.top : innerHeight - 8) + 8) + 'px' });
  else Object.assign(c.style, { left: (b.right + 8) + 'px', right: '', bottom: Math.max(8, innerHeight - b.bottom) + 'px', top: '' }); }
$('#questBtn').onclick = e => { e.stopPropagation(); questCard($('#questCard').hidden); };
$('#questClose').onclick = () => questCard(false);
$('#tutSwitch').addEventListener('change', e => setTut(e.target.checked));
$('#tutRestart').onclick = e => { e.stopPropagation(); questCard(false); startCourse(true); };
$('#questList').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; e.stopPropagation(); questCard(false); startLesson(b.dataset.q); });
document.addEventListener('click', e => { if (!$('#questCard').hidden && !e.target.closest('#questCard') && !e.target.closest('#questBtn')) questCard(false); });
syncQuests();
// the tutorial scene: an empty room with one person, made fresh or picked up where it was left
async function startCourse(restart) { try { localStorage.setItem('framecontis.tour2', '1'); } catch (e) {}
  const r = !restart && projects().find(p => p.title === TUT_SET.name), L = lessons();
  if (!(r && await openProject(r.id))) { newFromPreset(TUT_SET, TUT_SET.name); state.meta.tut = true; save(); if (restart) { lessonDone = new Set(); try { localStorage.setItem('previo.lessons', '[]'); } catch (e) {} syncQuests(); } }
  setTimeout(() => startLesson((L.find(l => !lessonDone.has(l.id)) || L[0]).id), 450); }
function startLesson(id, at = 0) { const l = lessons().find(x => x.id === id); if (!l) return;
  if (tutOff) { tutOff = false; try { localStorage.setItem('previo.tutoff', '0'); } catch (e) {} } tutPause = null; try { localStorage.removeItem('previo.tutpause'); } catch (e) {}
  if (multi()) { vpTour = true; vpLay = '1'; applyVp(); } // lessons point at the one-view stage; the saved layout comes back after
  lessonCur = l; TOUR = l.steps; tour(Math.min(at, l.steps.length - 1)); }
let vpTour = false; function vpTourEnd() { if (!vpTour) return; vpTour = false; vpLay = '3'; applyVp(); }

/* ---------- the coach: a small bubble with one mission, a glowing ring on what to use ---------- */
let TOUR = [];
let tourI = -1, tourLoop = false;
// the ring follows its target every frame; the bubble sits on the stage half away from it, so it never covers it
function tourPlace() {
  const st = TOUR[tourI], ring = $('#tourRing'), co = $('#coach'); if (!st || co.hidden) { ring.hidden = true; tourLoop = false; return; }
  let r = null, round = false;
  if (st.gizmo && gizmoSpot && mode === '3d') { const w = $('#world').getBoundingClientRect(); r = { x: w.left + gizmoSpot.x - gizmoSpot.r, y: w.top + gizmoSpot.y - gizmoSpot.r, w: gizmoSpot.r * 2, h: gizmoSpot.r * 2 }; round = true; }
  else { const e = stepEl(st), b = e && e.getBoundingClientRect(); if (b && b.width) r = { x: b.left - 5, y: b.top - 5, w: b.width + 10, h: b.height + 10 }; }
  ring.hidden = !r; ring.classList.toggle('round', round); // kept inside the screen, so a target at the very edge still shows the whole ring
  if (r && !round) { const x2 = Math.min(r.x + r.w, innerWidth - 2), y2 = Math.min(r.y + r.h, innerHeight - 2); r.x = Math.max(2, r.x); r.y = Math.max(2, r.y); r.w = x2 - r.x; r.h = y2 - r.y; }
  if (r) Object.assign(ring.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  const sg = $('#stage').getBoundingClientRect();
  { const ringTop = r && r.y + r.h / 2 < sg.top + sg.height / 2;
    Object.assign(co.style, { top: ringTop ? 'auto' : '', bottom: ringTop ? '10px' : '', left: '', right: '', transform: '' }); }
  requestAnimationFrame(tourPlace); }
let tourPoll = 0, tourNext = 0;
function tour(i) { tourI = i; clearInterval(tourPoll); clearTimeout(tourNext);
  if (i < 0 || i >= TOUR.length) { $('#coach').hidden = true; $('#tourRing').hidden = true; try { localStorage.setItem('framecontis.tour2', '1'); } catch (e) {}
    if (vcam.on) vcamToggle(); vpTourEnd();
    const l = lessonCur; lessonCur = null;
    if (l && i >= TOUR.length) { lessonDone.add(l.id); try { localStorage.setItem('previo.lessons', JSON.stringify([...lessonDone])); } catch (e) {} syncQuests();
      const L = lessons(), next = L[L.findIndex(x => x.id === l.id) + 1];
      if (next) { toast(`「${l.t}」 끝! 다음: ${next.t}`); tourNext = setTimeout(() => { if (!tutOff) startLesson(next.id); }, 1000); }
      else toast(`튜토리얼 끝! 샷 ${state.shots.length}개짜리 콘티가 완성됐어요 🎬`, { ms: 6000 }); }
    return; }
  const st = TOUR[i]; if (vcam.on && !st.vcam) vcamToggle(); // the virtual camera only runs during its own missions
  if (st.go) try { st.go(); } catch (e) {} tutHits = new Set();
  const L = lessons(), ci = lessonCur ? L.findIndex(x => x.id === lessonCur.id) : -1;
  $('#coachN').textContent = `${ci >= 0 ? ci + 1 + '장 · ' : ''}${i + 1}/${TOUR.length}`; $('#coachT').textContent = st.t; $('#coachP').textContent = st.p; $('#coach').hidden = false;
  const a = $('#coachAct'); a.hidden = !st.act; if (st.act) { a.textContent = st.act.label; a.onclick = () => { try { st.act.fn(); } catch (e) {} }; }
  const d = $('#coachDo'); d.hidden = true; d.classList.remove('ok');
  // the target, if it sits down a scrolling panel, is brought into view
  setTimeout(() => { const e = stepEl(st); if (e && e.closest('.db')) try { e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) {} }, 120);
  let snap = null; try { snap = lessonSnap(); } catch (e) {}
  const done = msg => { clearInterval(tourPoll); d.textContent = msg; d.hidden = false; d.classList.add('ok'); tourNext = setTimeout(() => { if (tourI === i && !$('#coach').hidden) tour(i + 1); }, 750); };
  let pre = false; try { pre = !!st.test(snap); } catch (e) {}
  if (pre) done('✓ 이미 되어 있어요');
  else tourPoll = setInterval(() => { if (tourI !== i || $('#coach').hidden) { clearInterval(tourPoll); return; } let ok = false; try { ok = !!st.test(snap); } catch (e) {} if (ok) done('✓ 잘했어요!'); }, 200);
  if (!tourLoop) { tourLoop = true; requestAnimationFrame(tourPlace); } }
$('#addBtn').onclick = addShot;
$('#seqBtn').onclick = () => playSeq(); $('#animStop').onclick = () => stopSeq();
// switching mode: the class shows / hides what each mode has, open tabs fall back to ones the mode shows
function setUiMode(m, quiet) { uiMode = m; try { localStorage.setItem('framecontis.uimode', m); } catch (e) {} document.documentElement.classList.toggle('simple', m === 'simple');
  if (m === 'simple') { if (showFC) $('#gFC').click(); if (pane === 'cam' && paneTabSel.cam === 'rig') paneTab('cam'); }
  inspQuiet = true; document.querySelectorAll('.pane').forEach(x => paneTab(x.dataset.pane)); inspQuiet = false; if (inspX && pane) inspRender(); syncUiMode(); vsz = null; renderAll(); if (typeof mcSync === 'function') mcSync(); syncLite();
  if (!quiet) toast(m === 'simple' ? '간편 모드: 앵글 · 위치 · 세트에 집중해요' : '프로 모드: 렌즈 키트 · 노출 · 조명 장비까지 모두 보여요'); }
$('#uiModeBtn').onclick = () => { xMenu(false); setUiMode(isPro() ? 'simple' : 'pro'); };
syncUiMode();
$('#tourBtn').onclick = () => { xMenu(false); questCard(true); };
function maybeTour() { let seen = null; try { seen = localStorage.getItem('framecontis.tour2'); /* tour2: the detailed tutorial, shown once even to those who saw the short one */ } catch (e) {}
  if (seen || tutOff) return; setTimeout(() => startLesson('c1'), 500); }

let projId = null, sharedView = false;

/* ---------- storage: IndexedDB (key 'index' + 'p.<id>'), copied once from localStorage; localStorage stays as the fallback and is never deleted ---------- */
const store = (() => {
  let db = null, idx = [], failed = false;
  const openDb = () => new Promise(res => { if (!window.indexedDB) return res(null); let rq; try { rq = indexedDB.open('frameconti', 1); } catch (e) { return res(null); }
    rq.onupgradeneeded = () => rq.result.createObjectStore('kv'); rq.onsuccess = () => res(rq.result); rq.onerror = () => res(null); rq.onblocked = () => res(null); });
  const tx = (mode, fn) => new Promise((res, rej) => { let t; try { t = db.transaction('kv', mode); } catch (e) { return rej(e); } const r = fn(t.objectStore('kv'));
    t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('abort')); });
  return {
    async init() {
      db = await openDb();
      if (db) { try { idx = await tx('readonly', s => s.get('index')); } catch (e) { db = null; } }
      if (!db) { idx = lsGet(IDX) || []; return; }
      if (!idx) idx = [];
      // every scene kept in localStorage (older versions, or saved while IndexedDB was unavailable) is copied in once if it is not
      // listed yet; the localStorage copies stay where they are as a backup
      let added = false;
      try { for (const p of lsGet(IDX) || []) { if (idx.some(q => q.id === p.id)) continue; const st = lsGet(PK(p.id)); if (st) { await tx('readwrite', s => s.put(st, 'p.' + p.id)); idx.push(p); added = true; } }
        if (added || !(await tx('readonly', s => s.get('index')))) await tx('readwrite', s => s.put(idx, 'index')); } catch (e) {} // a failed copy leaves the scene in localStorage for next time
    },
    list: () => idx.slice().sort((a, b) => b.updated - a.updated),
    has: id => idx.some(p => p.id === id),
    async get(id) { return db ? tx('readonly', s => s.get('p.' + id)) : lsGet(PK(id)); },
    async put(id, st, row) { const i = idx.findIndex(p => p.id === id); if (i < 0) idx.push(row); else idx[i] = row;
      if (db) await tx('readwrite', s => { s.put(st, 'p.' + id); s.put(idx, 'index'); });
      else if (!lsSet(PK(id), st) || !lsSet(IDX, idx)) throw new Error('quota'); failed = false; },
    async del(id) { idx = idx.filter(p => p.id !== id); if (db) await tx('readwrite', s => { s.delete('p.' + id); s.put(idx, 'index'); });
      // the localStorage backup goes too, or init would copy the scene back in
      try { localStorage.removeItem(PK(id)); } catch (e) {} const li = lsGet(IDX); if (!db || (li && li.some(p => p.id === id))) lsSet(IDX, (li || []).filter(p => p.id !== id)); },
    fail(e) { if (failed) return; failed = true; const q = e && (e.name === 'QuotaExceededError' || /quota/i.test(e.message || ''));
      toast(q ? '저장 공간이 부족해 저장하지 못했어요. 설정 → 프로젝트 파일로 저장해 두세요' : '저장하지 못했어요. 프로젝트 파일로 저장해 두세요', { ms: 6000 }); },
    backend: () => db ? 'IndexedDB' : 'localStorage',
  };
})();
// a small picture of the first shot for the Home screen's project cards (redrawn at most every 20 s while working)
let thumbT = 0, thumbURL = null, thumbId = null;
// older projects saved before cards had pictures get one drawn in the background; only the list row changes, the scene itself is written back as it was
async function fillThumbs() {
  // the scene is swapped only inside one synchronous step and put back to what was open just then (a project opened during an await stays open)
  try { for (const r of projects().slice(0, 12)) { if (r.thumb || thumbTried.has(r.id)) continue; thumbTried.add(r.id);
      let st = null; try { st = await store.get(r.id); } catch (e) {} if (!st || !Array.isArray(st.shots)) continue;
      const was = state, wasId = projId; let url = null;
      try { state = JSON.parse(JSON.stringify(st)); normalizeState(); projId = r.id; thumbId = null; thumbURL = null; url = projectThumb(); } catch (e) {}
      finally { state = was; projId = wasId; thumbId = null; thumbURL = null; }
      try { if (url) await store.put(r.id, st, { ...r, thumb: url }); } catch (e) {} } }
  finally { thumbId = null; thumbURL = null; }
  if (!$('#startScreen').hidden && !$('#mcLoadP').hidden) mcList(); }
function projectThumb() { const now = Date.now(); if (thumbId === projId && thumbURL && now - thumbT < 20000) return thumbURL;
  try { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 135; renderShot(cv.getContext('2d'), 240, 135, canon(() => state.shots[0]), { labels: false, lit: state.lit !== false, slot: 'thumb' });
    thumbURL = cv.toDataURL('image/jpeg', 0.62); thumbT = now; thumbId = projId; } catch (e) {} return thumbURL; }
// The version shown in the menus is the date this page was published (the server's Last-Modified), so it moves with every deploy.
let appVer = '';
{ const d = new Date(document.lastModified); if (!isNaN(d)) { const z = n => String(n).padStart(2, '0'), v = `버전 ${d.getFullYear()}.${z(d.getMonth() + 1)}.${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`;
  appVer = v.replace(/^버전 /, ''); document.querySelectorAll('.ver, .hm-ver').forEach(e => { e.textContent = v; }); } }
// Ask the browser to keep our data. Safari may wipe a site's storage after 7 days without a visit unless it is on the home screen,
// so on an iPhone or iPad opened in the browser we say so once.
let keepAsked = false;
function keepData() { if (keepAsked) return; keepAsked = true;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const home = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (ios && !home && !lsGet('previo-keep-told')) keepWait = true; keepTell(); }
// the hint waits until there is work worth keeping (a second shot), not the first seconds of a new project
var keepWait = false;
function keepTell() { if (!keepWait || !state || !state.shots || state.shots.length < 2) return; keepWait = false; lsSet('previo-keep-told', 1);
  setTimeout(() => toast('공유 → 홈 화면에 추가를 하면 작업이 지워지지 않아요', { ms: 6000 }), 4000); }
function saveProject() { keepTell(); if (!projId) return; state.schema = SCHEMA;
  keepData();
  const row = { id: projId, title: state.title || '제목 없는 씬', shots: state.shots.length, updated: Date.now(), sensor: SENSOR().name.split(' (')[0],
    secs: state.shots.reduce((a, x) => a + (x.dur || 3), 0), thumb: projectThumb() };
  return store.put(projId, state, row).catch(e => store.fail(e)); }
function cleanData(o, key) {
  if (Array.isArray(o)) return o.map(x => cleanData(x, key));
  if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) if (/^[\w-]{1,40}$/.test(k) && k !== '__proto__') r[k] = cleanData(v, k); return r; }
  if (typeof o === 'string') return FREE_TEXT.has(key) ? o : o.replace(/[<>"'`&\\]/g, '');
  if (typeof o === 'number') return Number.isFinite(o) ? o : 0;
  return typeof o === 'boolean' || o === null ? o : undefined; }
function fixShape(o, ref) { if (!plainObj(o) || !plainObj(ref)) return;
  for (const k of Object.keys(ref)) { const r = ref[k], v = o[k]; if (v === undefined) continue;
    if (typeof r === 'number') { if (typeof v !== 'number') o[k] = Number.isFinite(+v) && v !== '' && v !== null && typeof v !== 'object' ? +v : r; }
    else if (plainObj(r)) { if (!plainObj(v)) o[k] = JSON.parse(JSON.stringify(r)); else fixShape(v, r); }
    else if (Array.isArray(r)) { if (!Array.isArray(v)) o[k] = []; }
    else if (typeof r === 'string' || typeof r === 'boolean') { if (typeof v !== typeof r) o[k] = r; } } }
function fixProject() { const st = state;
  fixShape(st, { title: '', aspect: '16:9', kit: 'free', fps: 24, squeeze: 1, sel: 0, schema: SCHEMA, breathing: true, blur: true, meta: { sceneNo: '', location: '', ie: 'INT', dn: 'DAY' }, axis: { a: 'A', b: 'B', show: true } });
  st.aspect = okOf(st.aspect, v => ASPECTS.some(a => a.k === v), '16:9');
  for (const k of ['sceneNo', 'location']) if (typeof st.meta[k] !== 'string') st.meta[k] = '';
  // the camera: one from the list is taken from the list; an older project's own size keeps its words and a real size
  { const S = st.sensor, c = plainObj(S) && SENSORS.find(x => x.id === S.id);
    if (c) st.sensor = { ...c }; else if (plainObj(S) && typeof S.id === 'string' && S.id) { st.sensor = { id: S.id, name: typeof S.name === 'string' ? S.name : S.id, mode: typeof S.mode === 'string' ? S.mode : '',
      w: +S.w > 0 && +S.w < 100 ? +S.w : 36, h: +S.h > 0 && +S.h < 100 ? +S.h : 24 }; } else st.sensor = { ...SENSORS[0] }; }
  // the set
  if (!plainObj(st.set)) st.set = blankSet(); const set = st.set; fixShape(set, { env: 'magic', bg: 'street', sun: { on: false, month: 10, hour: 17.5, north: 0, wx: 'clear' } });
  if (!Array.isArray(set.props)) set.props = []; set.props = set.props.filter(p => plainObj(p) && PROPS[p.type]); set.props.forEach(p => fixShape(p, { x: 0, z: 0, rot: 0 }));
  if (set.lights !== undefined && !Array.isArray(set.lights)) delete set.lights;
  if (set.room !== null && set.room !== undefined) { const r = set.room; set.room = plainObj(r) && +r.py > 0 ? { ...r, py: +r.py, h: +r.h > 0 ? +r.h : 2.7, fin: FINISH[r.fin] ? r.fin : 'white' } : null; }
  set.sun.wx = okOf(set.sun.wx, v => WEATHER[v], 'clear');
  // the people
  if (!plainObj(st.cast)) st.cast = JSON.parse(JSON.stringify(CAST0));
  for (const k of Object.keys(st.cast)) { const c = st.cast[k], d = CAST0[k] || { who: 'm', age: 'adult' };
    if (!CAST_KEYS.includes(k) || !plainObj(c)) { if (CAST0[k]) st.cast[k] = JSON.parse(JSON.stringify(d)); else delete st.cast[k]; continue; }
    c.who = okOf(c.who, v => WHO[v], d.who); c.age = okOf(c.age, v => HUMAN_H[v], 'adult'); if (c.size !== undefined) c.size = okOf(c.size, v => DOG_SIZES[v], 'm');
    if (c.height !== undefined && !(+c.height > 30 && +c.height < 260)) delete c.height;
    if (c.name !== undefined && typeof c.name !== 'string') delete c.name;
    for (const n of ['outfit', 'skin']) if (c[n] !== undefined) c[n] = Number.isInteger(+c[n]) && +c[n] >= 0 && +c[n] < 100 ? +c[n] : 0; }
  // the shots
  if (!Array.isArray(st.shots)) st.shots = []; st.shots = st.shots.filter(plainObj);
  const ref = newShot({ order: 1 }), slot = { on: false, x: 0, z: 0, face: 0 }, ids = new Set();
  st.shots.forEach(s => { fixShape(s, ref);
    // a location photo is only ever a picture kept inside the project, never a web address
    if ('ref' in s && !(plainObj(s.ref) && typeof s.ref.img === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s.ref.img))) delete s.ref;
    if (typeof s.id !== 'string' || !s.id || ids.has(s.id)) s.id = mkId(); ids.add(s.id);
    s.move = okOf(s.move, v => MOVES.some(m => m.k === v), 'static'); s.rig = okOf(s.rig, v => v === 'auto' || !!RIG(v), 'auto'); s.focus = okOf(s.focus, v => v === 'AF' || v === 'M' || v === 'A' || v === 'B', 'AF');
    CAST_KEYS.forEach(k => { if (s[k] === undefined) return; if (!plainObj(s[k])) delete s[k]; else fixShape(s[k], slot); });
    if (s.lights !== undefined) { if (!Array.isArray(s.lights)) s.lights = []; s.lights = s.lights.filter(l => plainObj(l) && typeof l.fx === 'string' && (FIXTURES.some(f => f.id === l.fx) || GRIPS[l.fx])); }
    // the end of a move: kept only whole (a camera, and each person a position), else made again from the start
    if (s.end !== undefined && s.end !== null) { const e = s.end; if (!plainObj(e) || !plainObj(e.cam) || (e.actors !== undefined && (!plainObj(e.actors) || Object.values(e.actors).some(a => !plainObj(a))))) delete s.end;
      else { fixShape(e.cam, ref.cam); if (e.actors) Object.values(e.actors).forEach(a => fixShape(a, slot)); } } }); }
function normalizeState() { state = cleanData(state); if (!plainObj(state)) state = {}; fixProject();
  if (!state.set) state.set = blankSet();
  if (!state.set.sun) state.set.sun = { on: false, month: 10, hour: 17.6, north: 0, wx: 'clear' };
  state.set.props = (state.set.props || []).filter(p => p && PROPS[p.type]);
  // v6 → 7: daylight is one time-of-day field. Old sky presets without the sun become the matching time of day.
  if ((state.schema || 0) < 7 && !state.set.sun.on) { const e = state.set.env;
    const m = { magic: ['golden'], sun: ['noon'], overcast: ['noon', 'overcast'], shade: ['afternoon', 'overcast'], blue: ['blue'] }[e];
    if (m) { setTod(state.set, m[0]); if (m[1]) state.set.sun.wx = m[1]; } else if (e !== 'night') state.set.env = 'studio'; }
  state.lit = true; // the flat-light preview switch is gone: always physically lit
  // an end identical to its start on a shot that doesn't move (v8 → 9 gave every old shot one) is no move at all: drop it, so the start/end bar
  // and the 'moving' badges only appear where something moves
  (state.shots || []).forEach(sh => { if (sh.end && !MOVING[sh.move] && !endDiffers(sh)) delete sh.end; });
  if (!state.cast) state.cast = JSON.parse(JSON.stringify(CAST0));
  if (!state.shots.length) state.shots = firstShots();
  state.shots.forEach(sh => { if (sh.focus !== 'M' && sh.focus !== 'AF') { sh.afT = sh.focus === 'B' ? 'B' : 'auto'; sh.focus = 'AF'; } }); // v2 → 3: A/B focus became AF with a target
  state.shots.forEach(sh => { if (!sh.C) sh.C = { on: false, x: +(sh.A.x - 0.8).toFixed(2), z: +(sh.A.z + 0.4).toFixed(2), face: sh.A.face }; });
  // v5 → 6: lights moved from the set into each shot; every shot starts with the set's old lights
  if (state.set.lights) { const old = state.set.lights; state.shots.forEach(sh => { if (!sh.lights) sh.lights = JSON.parse(JSON.stringify(old)); }); delete state.set.lights; }
  state.shots.forEach(sh => { if (!sh.lights) sh.lights = []; });
  // v4 → 5: extra cast members (D–H); every shot gets a slot for each, out of the shot unless placed
  castKeys().forEach(k => state.shots.forEach(sh => { if (!sh[k]) sh[k] = castSlot(sh, k); }));
  // v3 → 4: frame rate, scene heading, and per-shot takes / audio / lens type / shooting order
  if (!state.fps) state.fps = 24;
  state.meta = { sceneNo: '', location: '', ie: 'INT', dn: 'DAY', ...(state.meta || {}) };
  state.shots.forEach((sh, i) => { if (!sh.takes) sh.takes = 1; if (!sh.audio) sh.audio = 'sync'; if (!sh.lensType) sh.lensType = 'auto'; if (!sh.order) sh.order = i + 1; });
  // v7 → 8: the 180° line — a pair of people, a reference shot (the first), whether to draw it; per shot an "intentional cross" flag
  state.axis = { a: 'A', b: 'B', show: true, ...(state.axis || {}) }; if (!state.shots.some(x => x.id === state.axis.master)) state.axis.master = state.shots[0].id;
  state.shots.forEach(sh => { if (sh.cross === undefined) sh.cross = false; });
  // v8 → 9: start / end keyframes. A moving shot made before gets an end equal to its start (edit it, or pick the move again for a default)
  state.shots.forEach(sh => { if (sh.end === undefined) sh.end = MOVING[sh.move] ? endFrom(sh) : null; if (!sh.ease) sh.ease = 'ease'; });
  // v9 → 10: lights no longer follow a person. A light that did is fixed where it points now (towards that person in that shot)
  state.shots.forEach(sh => shotLights(sh).forEach(l => { if (l.track) aimLight(l, sh, l.track); }));
  kf = 'start'; kfId = null;
  state.sel = clamp(state.sel | 0, 0, state.shots.length - 1); state.schema = SCHEMA;
}
function afterLoad() { vpForget();
  selObj = null; placing = null; showHeat = false; syncHeatBtn(); if (gl) gl.keys = {}; cellCache = { key: '', cells: null };
  if (mode !== '3d') setMode('3d'); setView('edit'); openPane(vpRoom() ? 'cam' : null); // computers open the settings panel from the start (user decision); phones start closed
  buildTicks(); buildStrip(); wsz = sizeWorld(); vsz = null; fitViewer(true); renderAll(); histReset(); syncShared();
}
async function openProject(id) { let st = null; try { st = await store.get(id); } catch (e) {}
  if (!st || !Array.isArray(st.shots)) { toast('이 기기에 없는 프로젝트예요'); setHash(''); showStart(); return false; }
  state = st; normalizeState(); projId = id; sharedView = false; hideStart(); afterLoad(); setHash('#/p/' + id); toast(`"${state.title}" 열었어요`); return true; }
const SET_PRESETS = [
  { k: 'living', name: '거실', desc: '소파 · 창가 · 스탠드', room: [12, 2.6, 'beige'], tod: 'afternoon', ie: 'INT',
    props: [pP('sofa', 0, 2.6, 180), pP('rug', 0, 1.4), pP('coffee', 0, 1.5), pP('tv', -2.85, 0.6, 90), pP('armchair', 2.0, 1.4, 230), pP('floorlamp', -1.4, 2.8), pP('plant', 2.7, 2.7), pP('shelf', 2.95, -0.4, 270), pP('flatwin', 0, 3.1, 180, { fin: 'beige' })],
    lights: [pL('bulb', -1.4, 1.45, 2.8, { dim: 1 }), pKEY(-1.6, -1.2)], shot: { size: 'FS', ff: 24, A: { x: 0.4, z: 0.6, face: 180 } } },
  { k: 'bedroom', name: '침실', desc: '침대 · 협탁 · 옷장', room: [8, 2.5, 'white'], tod: 'morning', ie: 'INT',
    props: [pP('bed', 0, 1.42, 180), pP('nightstand', -1.15, 2.3, 180), pP('nightstand', 1.15, 2.3, 180), pP('wardrobe', -2.25, -0.4, 90), pP('dresser', 2.3, 0.2, 270), pP('rug', 0, -0.3), pP('flatwin', 2.5, 1.2, 270)],
    lights: [pL('bulb40', -1.15, 0.85, 2.3, { dim: 1 }), pKEY(-1.4, -1.6, { dim: 0.4 })], shot: { size: 'FS', ff: 24, A: { x: 0.5, z: -0.2, face: 200 } } },
  { k: 'kitchen', name: '주방 · 식탁', desc: '싱크대 · 냉장고 · 식탁', room: [10, 2.5, 'white'], tod: 'noon', ie: 'INT',
    props: [pP('kitchen', -0.4, 2.55, 180), pP('fridge', 1.75, 2.5, 180), pP('table', 0, 0.5), pP('chair', -0.8, 0.5, 90), pP('chair', 0.8, 0.5, 270), pP('chair', 0, 1.15, 180), pP('plant', -2.5, -2.4), pP('flatwin', -2.85, 0.6, 90)],
    lights: [pTOP(0, 0.5, { fx: 'china', mod: undefined, dim: 0.8, y: 2.0 })], shot: { size: 'FS', ff: 18, A: { x: 0, z: -0.25, face: 180 } } },
  { k: 'cafe', name: '카페', desc: '카운터 · 테이블 · 창가 자리', room: [15, 3.0, 'beige'], tod: 'afternoon', ie: 'INT', B: { on: true, x: 1.1, z: 0.8, face: 270 },
    props: [pP('counter', 0, 2.95, 180), pP('stool', -0.6, 2.35), pP('stool', 0.6, 2.35), pP('cafe', -2.2, 0.6), pP('chair', -2.75, 0.6, 90), pP('chair', -1.65, 0.6, 270), pP('cafe', 2.2, -1.4), pP('chair', 1.65, -1.4, 90), pP('chair', 2.75, -1.4, 270),
      pP('plant', -3.1, 3.0), pP('plant', 3.1, 3.0), pP('flatwin', -3.45, -1.0, 90), pP('flatwin', -3.45, 1.4, 90)],
    lights: [pL('bulb', -1.2, 2.4, 2.2, { dim: 1 }), pL('bulb', 1.2, 2.4, 2.2, { dim: 1 }), pKEY(-1.6, -1.6)], shot: { size: 'MS', ff: 35, A: { x: 0, z: 0.8, face: 90 } } },
  { k: 'store', name: '편의점', desc: '진열대 · 음료 냉장고 · 계산대', room: [12, 2.7, 'white'], tod: 'night', ie: 'INT',
    props: [pP('storeshelf', -1.4, 1.0), pP('storeshelf', 1.4, 1.0), pP('storeshelf', -1.4, -0.7), pP('storeshelf', 1.4, -0.7), pP('cooler', -1.3, 2.75, 180), pP('cooler', 0, 2.75, 180), pP('cooler', 1.3, 2.75, 180), pP('register', 2.3, -2.4, 270)],
    lights: [pTOP(-1.2, 0.2), pTOP(1.2, 0.2), pTOP(0, -2.0)], shot: { size: 'FS', ff: 24, A: { x: 0, z: 0.2, face: 180 } } },
  { k: 'office', name: '사무실', desc: '책상 4개 · 파티션 · 화이트보드', room: [15, 2.7, 'gray'], tod: 'afternoon', ie: 'INT',
    props: [pP('desk', -1.6, 1.3, 180), pP('desk', 1.6, 1.3, 180), pP('desk', -1.6, -0.9, 180), pP('desk', 1.6, -0.9, 180), pP('officechair', -1.6, 1.9, 180), pP('officechair', 1.6, 1.9, 180), pP('officechair', -1.6, -0.3, 180), pP('officechair', 1.6, -0.3, 180),
      pP('cubicle', 0, 0.2, 90), pP('whiteboard', 0, 3.1, 180), pP('filing', 3.2, 2.9, 270), pP('printer', -3.1, 2.8, 90), pP('watercooler', 3.25, -1.5, 270), pP('plant', -3.1, -3.0), pP('flatwin', 3.45, 0.8, 270)],
    lights: [pTOP(-1.6, 0.2), pTOP(1.6, 0.2)], shot: { size: 'MLS', ff: 24, A: { x: 0, z: 1.6, face: 180 } } },
  { k: 'classroom', name: '교실', desc: '책상 9개 · 칠판 · 교탁', room: [20, 3.0, 'beige'], tod: 'morning', ie: 'INT',
    props: [...[-1.6, 0, 1.6].flatMap(x => [1.3, 0.1, -1.1].flatMap(z => [pP('schooldesk', x, z), pP('schoolchair', x, z - 0.45)])), pP('whiteboard', 0, 3.75, 180), pP('podium', 1.6, 3.0, 180), pP('locker', -3.75, 2.4, 90), pP('flatwin', 4.0, 1.2, 270), pP('flatwin', 4.0, -1.4, 270)],
    lights: [pTOP(-1.5, 1.0), pTOP(1.5, 1.0)], shot: { size: 'WS', ff: 24, A: { x: 0, z: 2.9, face: 180 } } },
  { k: 'hospital', name: '병실', desc: '병원 침대 · 링거대 · 커튼', room: [8, 2.6, 'white'], tod: 'afternoon', ie: 'INT',
    props: [pP('hospitalbed', 0.3, 1.4, 180), pP('ivstand', 1.15, 2.1), pP('chair', -0.8, 0.9, 90), pP('curtain', -1.75, 1.2, 90), pP('flatwin', 2.5, 0.4, 270)],
    lights: [pTOP(0.3, 1.2, { dim: 0.4 })], shot: { size: 'MS', ff: 35, A: { x: -0.35, z: 0.2, face: 150 } } },
  { k: 'bathroom', name: '욕실', desc: '욕조 · 세면대 · 샤워부스', room: [5, 2.4, 'white'], tod: 'night', ie: 'INT',
    props: [pP('bathtub', 0.75, 1.6, 180), pP('toilet', -1.4, 1.65, 180), pP('sink', -1.75, 0.1, 90), pP('showerbooth', 1.5, -1.4)],
    lights: [pTOP(0, 0.2, { dim: 0.6 })], shot: { size: 'MLS', ff: 18, A: { x: 0, z: 0.2, face: 180 } } },
  { k: 'interrogation', name: '취조실', desc: '테이블 · 의자 2개 · 매직미러', room: [6, 2.6, 'dark'], tod: 'night', ie: 'INT', B: { on: true, x: 0, z: -0.5, face: 0 },
    props: [pP('table', 0, 0.3, 90), pP('chair', 0, 1.05, 180), pP('chair', 0, -0.45), pP('flatwin', -2.2, 0.3, 90, { fin: 'dark' }), pP('filing', 2.0, 1.9, 270)],
    lights: [pL('bulb100', 0, 1.9, 0.3, { dim: 1 })], shot: { size: 'MS', ff: 35, az: 160, A: { x: 0, z: 1.05, face: 180 } } },
  { k: 'street', name: '밤거리', desc: '가로등 · 버스 정류장 · 횡단보도', tod: 'night', ie: 'EXT', bg: 'street',
    props: [pP('busstop', 0, 3.6, 180), pP('lamp', -3.0, 1.6, 90), pP('lamp', 3.4, -1.2, 270), pP('crosswalk', 0, -3.2, 90), pP('car', 4.6, 0.6), pP('trafficlight', -2.4, -3.4), pP('bin', 1.9, 3.2), pP('hydrant', -1.8, 2.8), pP('bollard', -1.2, -1.8), pP('bollard', 1.2, -1.8), pP('streetsign', 2.6, 3.4, 180)],
    lights: [pL('bulb100', -2.4, 4.0, 1.6, { dim: 1 }), pL('bulb100', 2.8, 4.0, -1.2, { dim: 1 }), pKEY(-1.4, -1.5, { fx: 'tube', mod: 'open', dim: 0.4, K: 4300 })], shot: { size: 'FS', ff: 35, A: { x: 0, z: 1.8, face: 180 } } },
  { k: 'park', name: '공원', desc: '나무 · 벤치 · 분수대', tod: 'afternoon', ie: 'EXT', bg: 'street',
    props: [pP('tree', -4.2, 3.4), pP('pine', 4.6, 4.0), pP('bench', 0, 2.6, 180), pP('fountain', -3.6, -2.4), pP('bush', 2.6, 2.8), pP('flowerbed', 2.4, 0.6, 270), pP('lamp', 1.6, 3.3, 180), pP('picnic', 4.2, -1.8), pP('bin', -1.5, 2.9)],
    lights: [], shot: { size: 'FS', ff: 35, A: { x: 0, z: 1.6, face: 180 } } },
  { k: 'playground', name: '놀이터', desc: '미끄럼틀 · 그네 · 벤치', tod: 'afternoon', ie: 'EXT', bg: 'street',
    props: [pP('slide', -2.4, 1.8, 90), pP('swing', 2.4, 2.4, 180), pP('bench', 0, -2.6), pP('tree', -4.6, 4.0), pP('bush', 4.4, 0), pP('fence', -2.4, 4.6), pP('fence', 0, 4.6), pP('fence', 2.4, 4.6)],
    lights: [], shot: { size: 'FS', ff: 35, A: { x: 0, z: 1.0, face: 180 } } },
  { k: 'camping', name: '캠핑장', desc: '텐트 · 모닥불 · 캠핑 의자', tod: 'golden', ie: 'EXT', bg: 'forest',
    props: [pP('tent', 1.9, 2.4, 200), pP('campfire', 0, 0.6), pP('campchair', -0.95, 0.95, 120), pP('campchair', 0.95, 1.25, 240), pP('log', -1.7, -0.3, 60), pP('pine', -3.6, 3.6), pP('pine', 4.0, 1.0), pP('pine', -4.4, -1.4), pP('rock', 3.0, -1.8)],
    lights: [pL('bulb100', 0, 0.45, 0.6, { dim: 1, gel: 'orange' })], shot: { size: 'FS', ff: 35, A: { x: 0, z: 1.7, face: 180 } } },
  { k: 'rooftop', name: '옥상', desc: '난간 · 물탱크 · 실외기', tod: 'golden', ie: 'EXT', bg: 'street',
    props: [pP('fence', -3.6, 3.4), pP('fence', -1.2, 3.4), pP('fence', 1.2, 3.4), pP('fence', 3.6, 3.4), pP('watertank', -3.2, 1.6), pP('acunit', -4.3, -0.6, 90), pP('acunit', -4.3, -1.6, 90), pP('acunit', -4.3, -2.6, 90), pP('bench', 1.8, 1.4, 200), pP('plant', 3.6, 2.4)],
    lights: [], shot: { size: 'FS', ff: 35, A: { x: 0, z: 2.4, face: 180 } } },
  { k: 'studio', name: '촬영 스튜디오', desc: '배경지 · 3점 조명 · 모니터 카트', tod: 'studio', ie: 'INT', bg: 'none',
    props: [pP('backdrop', 0, 1.8, 180), pP('cstand', -2.2, 1.0), pP('cstand', 2.4, 1.2), pP('apple', 0.4, 0.6), pP('director', -2.6, -2.4, 30), pP('monitorcart', 2.4, -2.4, 330)],
    lights: [pKEY(-2.0, -1.4, { fx: 'cob300', mod: 'dome' }), pKEY(2.2, -1.2, { fx: 'panel', role: 'fill', dim: 0.25 }), pKEY(1.2, 2.2, { fx: 'cob120', mod: 'refl', role: 'back', y: 2.5, dim: 0.5 })], shot: { size: 'FS', ff: 35, A: { x: 0, z: 0.3, face: 180 } } },
  { k: 'stage', name: '공연 무대', desc: '드럼 · 앰프 · 스피커 · 컬러 조명', tod: 'night', ie: 'INT', bg: 'none',
    props: [pP('drums', 0, 2.6, 180), pP('micstand', 0.5, -0.35, 200), pP('amp', 1.7, 1.4, 200), pP('speaker', -2.6, 0.6, 150), pP('speaker', 2.6, 0.6, 210), pP('synth', -1.8, 1.6, 160)],
    lights: [pL('skypanel', -2.4, 2.6, 2.2, { mod: 'grid', track: 'A', dim: 0.05, cmode: 'rgb', hue: 300, sat: 95 }), pL('skypanel', 2.4, 2.6, 2.2, { mod: 'grid', track: 'A', dim: 0.05, cmode: 'rgb', hue: 190, sat: 95 }),
      pKEY(-1.3, -1.5, { fx: 'cob600', mod: 'dome', dim: 1, y: 2.0 })], shot: { size: 'MS', ff: 35, A: { x: 0, z: 0, face: 180 } } },
];
// the set of a preset as the scene's set (fresh copies, ids, the time of day applied)
function presetSet(pr) { const set = { env: 'studio', room: pr.room ? { py: pr.room[0], h: pr.room[1], fin: pr.room[2] } : null, sun: { on: true, month: 10, hour: 15, north: 0, wx: 'clear' }, bg: pr.bg || 'street',
    props: pr.props.map((o, i) => ({ id: 'P' + (i + 1), fin: 'white', ...o })), lights: pr.lights.map((l, i) => ({ id: 'L' + (i + 1), track: null, pan: 0, tilt: -20, mod: modsFor(FIX(l.fx))[0], ...l })) };
  if (set.room) set.lights.forEach(l => { l.y = Math.min(l.y, set.room.h - 0.12); }); /* a light hung above a low ceiling would be shut out by it */
  if (pr.tod === 'studio') { set.sun.on = false; set.env = 'studio'; } else skyOnly(set, pr.tod); return set; }
/* a new scene should never open blown out or black: after metering the face, the whole frame is checked and the exposure moved a stop at a time
   (ND first, then the stop, then ISO) until almost nothing clips, letting the face go at most about 2 stops off */
function frameClip(s) { const cv = document.createElement('canvas'); cv.width = 160; cv.height = 90; const ctx = cv.getContext('2d');
  renderShot(ctx, 160, 90, s, { labels: false, lit: true, slot: 'thumb' }); const px = ctx.getImageData(0, 0, 160, 90).data; let bl = 0, bk = 0, n = 0;
  for (let i = 0; i < px.length; i += 8, n++) { const y = px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11; if (y > 245) bl++; else if (y < 14) bk++; } return { bl: bl / n, bk: bk / n }; }
function nudgeExposure(s, dir) { const nd = s.nd || 0, iso = s.iso || 800, st = stopsFor(s);
  if (dir > 0) { if (nd < 7) { s.nd = nd + 1; return true; } const nx = st.filter(x => x > s.N * 1.3); if (nx.length) { s.N = Math.min(...nx); return true; }
    const lo = isoNear(iso / 2); if (lo < iso) { s.iso = lo; return true; } return false; }
  if (nd > 0) { s.nd = nd - 1; return true; } const pv = st.filter(x => x < s.N / 1.3); if (pv.length) { s.N = Math.max(...pv); return true; }
  const hi = isoNear(iso * 2); if (hi > iso) { s.iso = hi; return true; } return false; }
function fitFrame(s) { try { for (let i = 0; i < 6; i++) { const c = frameClip(s), ev = faceLight(s).ev;
    if (c.bl > 0.06 && ev > -1) { if (!nudgeExposure(s, 1)) break; } else if (c.bk > 0.5 && c.bl < 0.02 && ev < 2) { if (!nudgeExposure(s, -1)) break; } else break; } } catch (e) {} }
function newProject(title, kind) {
  const pr = typeof kind === 'string' && kind.startsWith('set:') && SET_PRESETS.find(x => 'set:' + x.k === kind);
  if (pr) return newFromPreset(pr, title);
  const t = TEMPLATES[kind] || TEMPLATES.blank;
  state = { schema: SCHEMA, title: title || (t === TEMPLATES.blank ? '새 씬' : t.name), aspect: '16:9', sensor: { ...SENSORS[0] }, squeeze: 1, breathing: true, blur: true, sel: 0, kit: 'free', lit: true, shots: [],
    set: skyOnly(t.set ? t.set() : blankSet()), cast: JSON.parse(JSON.stringify(CAST0)) };
  state.shots = t.shots ? t.shots() : firstShots();
  state.meta = { sceneNo: '', location: '', ...t.meta };
  state.shots[0].iso = 800;
  normalizeState();
  if (t !== TEMPLATES.blank) state.shots.forEach(s => { s.f = roundF(kitF(s.f)); s.N = Math.max(s.N, maxT(KIT(), s.f)); fitExposure(s); fitFrame(s); });
  projId = newId(); sharedView = false; hideStart(); afterLoad(); saveProject(); setHash('#/p/' + projId); fitViewer('fit');
  maybeTour(); }

/* ---------- undo / redo: snapshots of the scene (selection excluded), 50 deep; a drag is recorded once, on release ---------- */
let undoS = [], redoS = [], lastSnap = null;
function histReset() { undoS = []; redoS = []; lastSnap = snapOf(); syncUndo(); }
function histCommit() { if (holdHist) { holdHist = 2; return; } /* a held −/+ is one undo step, written when it is let go */ if (lastSnap === null) return; const now = snapOf(); if (now === lastSnap) return;
  undoS.push(lastSnap); if (undoS.length > 50) undoS.shift(); redoS = []; lastSnap = now; syncUndo(); }
function histRestore(snap) { const sel = state.sel; if (play) stopPlay(); kf = 'start'; kfId = null; state = JSON.parse(snap); normalizeState(); state.sel = clamp(sel, 0, state.shots.length - 1);
  selObj = null; placing = null; if (gl) gl.keys = {}; cellCache = { key: '', cells: null }; buildTicks(); buildStrip(); renderAll(); updateBoardIfOpen(); save(); lastSnap = snapOf(); syncUndo(); }
function undo() { histCommit(); if (!undoS.length) return toast('되돌릴 작업이 없어요'); redoS.push(lastSnap); histRestore(undoS.pop()); toast('되돌렸어요'); }
function redo() { if (!redoS.length) return; undoS.push(lastSnap); histRestore(redoS.pop()); toast('다시 했어요'); }
function syncUndo() { $('#undoBtn').disabled = !undoS.length; $('#redoBtn').disabled = !redoS.length; }
$('#undoBtn').onclick = undo; $('#redoBtn').onclick = redo;
// any tap or field change that edited the scene becomes one step (after its handler has run)
document.addEventListener('click', e => { if (!e.target.closest('#undoBtn,#redoBtn,#startScreen')) setTimeout(histCommit, 0); }, true);
document.addEventListener('change', () => setTimeout(histCommit, 0), true);

function downloadBlob(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
// inside the Claude artifact viewer files go through its downloads capability; on the published site a normal download
async function exportFile() { const name = fileName(), text = packProject();
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) { try { await dl.save({ filename: name, data: text }); toast(`${name} 파일로 저장했어요`); } catch (e) { toast('저장을 취소했어요'); } return; }
  downloadBlob(new Blob([text], { type: 'application/json' }), name); toast(`${name} 파일로 저장했어요`); }
async function shareFile() { const file = new File([packProject()], fileName(), { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: state.title }); } catch (e) { if (e.name !== 'AbortError') exportFile(); } }
  else { exportFile(); toast('이 브라우저는 파일 공유를 지원하지 않아 다운로드로 저장했어요'); } }
function readProjectFile(text) { const o = JSON.parse(text), p = o && (o.project || o); if (!p || !Array.isArray(p.shots) || !p.shots.length) throw new Error('not a project'); return p; }
async function packBackup() { const rows = projects(), out = [];
  for (const row of rows) { const st = await store.get(row.id).catch(() => null); if (st) out.push({ row, state: st }); }
  let photos = []; try { photos = (await galTx('readonly', s => s.getAll())) || []; } catch (e) {}
  const pics = []; for (const r of photos) pics.push({ id: r.id, t: r.t, meta: r.meta, thumb: r.thumb, data: await blobURL(r.blob) });
  return { text: JSON.stringify({ format: 'previo-backup', v: 1, exported: new Date().toISOString(), projects: out, photos: pics }), n: out.length, m: pics.length }; }
async function exportBackup() { toast('백업 파일을 만드는 중…'); let b; try { b = await packBackup(); } catch (e) { return toast('백업 파일을 만들지 못했어요'); }
  const d = new Date(), z = n => String(n).padStart(2, '0'), name = `PREVIO 백업 ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.previo`;
  downloadBlob(new Blob([b.text], { type: 'application/json' }), name); toast(`백업 저장 · 프로젝트 ${b.n}개 · 사진 ${b.m}장`); }
async function restoreBackup(o) { let n = 0, m = 0;
  // a backup can come from someone else: ids and pictures are checked and the list row is rebuilt from known fields only
  const okPic = u => typeof u === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
  for (const x of o.projects || []) { const row = (x && x.row) || {}, st = x && x.state, id = String(row.id || '');
    if (!/^[\w-]{1,64}$/.test(id) || !st || typeof st !== 'object' || !Array.isArray(st.shots) || !st.shots.length || store.has(id)) continue;
    const clean = { id, title: String(st.title || '제목 없는 씬').slice(0, 200), shots: st.shots.length, updated: +row.updated || Date.now(), sensor: '',
      secs: st.shots.reduce((a, q) => a + (+(q && q.dur) || 3), 0), thumb: okPic(row.thumb) ? row.thumb : null };
    try { await store.put(id, st, clean); n++; } catch (e) { store.fail(e); break; } }
  let have = new Set(); try { have = new Set(((await galTx('readonly', s => s.getAllKeys())) || [])); } catch (e) {}
  for (const r of o.photos || []) { if (!r || !/^[\w-]{1,64}$/.test(String(r.id || '')) || have.has(String(r.id)) || !okPic(r.data)) continue;
    try { const blob = await (await fetch(r.data)).blob(); await galTx('readwrite', s => s.put({ id: String(r.id), t: +r.t || Date.now(), blob, thumb: okPic(r.thumb) ? r.thumb : r.data, meta: r.meta && typeof r.meta === 'object' ? r.meta : {} })); m++; } catch (e) {} }
  await galLoad(); if (!$('#startScreen').hidden) showStart(); toast(`백업에서 프로젝트 ${n}개 · 사진 ${m}장을 가져왔어요`, { ms: 4000 }); }
async function importFile(f) { let p; let text; try { text = await f.text(); const o = JSON.parse(text); if (o && o.format === 'previo-backup') return restoreBackup(o); } catch (e) {}
  try { p = readProjectFile(text); } catch (e) { toast('PREVIO(프레임콘티) 프로젝트 파일이 아니에요'); return; }
  state = p; normalizeState(); projId = newId(); sharedView = false; await saveProject(); hideStart(); afterLoad(); setHash('#/p/' + projId); toast(`"${state.title}" 가져왔어요`); }
$('#fileIn').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) importFile(f); });
$('#expFileBtn').onclick = exportFile; $('#shareFileBtn').onclick = shareFile; $('#impFileBtn').onclick = $('#mcImport').onclick = () => $('#fileIn').click();

function shareLink() {
  if (!window.LZString) return toast('링크 압축 도구를 불러오지 못했어요. 파일로 공유하세요');
  const url = location.origin + location.pathname + '#d=' + LZString.compressToEncodedURIComponent(JSON.stringify({ f: 'frameconti', v: SCHEMA, p: { ...state, sel: 0, shots: state.shots.map(({ ref, ...x }) => x) } }));
  if (url.length > 16000) return toast(`링크가 너무 길어요 (${Math.round(url.length / 1000)}k자). 프로젝트 파일로 공유하세요`, { ms: 5000 });
  const done = () => toast('공유 링크를 복사했어요. 받은 사람은 "내 프로젝트로 저장"을 누르면 돼요', { ms: 4000 });
  if (navigator.share && coarse.matches) navigator.share({ title: state.title, url }).catch(() => {});
  else try { navigator.clipboard.writeText(url).then(done, () => prompt('공유 링크', url)); } catch (e) { prompt('공유 링크', url); } }
$('#shareLinkBtn').onclick = shareLink;
function openShared(data) { let o = null; try { o = JSON.parse(window.LZString ? LZString.decompressFromEncodedURIComponent(data) : ''); } catch (e) {}
  if (!o || !o.p || !Array.isArray(o.p.shots) || !o.p.shots.length) { toast('공유 링크를 열 수 없어요. 링크가 잘렸을 수 있어요'); setHash(''); showStart(); return; }
  state = o.p; normalizeState(); projId = null; sharedView = true; hideStart(); afterLoad(); }
function syncShared() { $('#sharedBar').hidden = !sharedView; }
$('#saveSharedBtn').onclick = async () => { projId = newId(); sharedView = false; await saveProject(); setHash('#/p/' + projId); syncShared(); toast(`"${state.title}"을 내 프로젝트로 저장했어요`); };
function route() { const h = location.hash;
  if (h.startsWith('#d=')) return openShared(h.slice(3));
  const m = h.match(/^#\/p\/([\w-]+)/); if (m) { if (store.has(m[1])) return openProject(m[1]); toast('이 기기에 없는 프로젝트예요. 시작 화면에서 고르거나 파일로 가져오세요', { ms: 5000 }); setHash(''); }
  showStart(); }
addEventListener('hashchange', route);
// a set preset as the new scene: its set, one person (two where the space is for two) and a first wide shot to start blocking from
function presetState(pr, title) {
  state = { schema: SCHEMA, title: title || pr.name, aspect: '16:9', sensor: { ...SENSORS[0] }, squeeze: 1, breathing: true, blur: true, sel: 0, kit: 'free', lit: true, shots: [], set: presetSet(pr), cast: JSON.parse(JSON.stringify(CAST0)) };
  const sh = pr.shot; state.shots = [placeShot({ size: sh.size, eye: true, elev: 0, ff: sh.ff, az: sh.az || 180, aim: 'A', N: 2.8, dur: 4, A: sh.A, B: pr.B || noB })];
  state.meta = { sceneNo: '', location: pr.name, ie: pr.ie, dn: pr.tod === 'night' ? 'NIGHT' : 'DAY' }; normalizeState();
  state.shots.forEach(s => { s.f = roundF(kitF(s.f)); s.N = Math.max(s.N, maxT(KIT(), s.f)); fitExposure(s); fitFrame(s); }); return state; }
function newFromPreset(pr, title) { presetState(pr, title); projId = newId(); sharedView = false; hideStart(); afterLoad(); saveProject(); setHash('#/p/' + projId); fitViewer('fit'); maybeTour(); }
let presetThumbs = {}; try { presetThumbs = JSON.parse(localStorage.getItem(PRESET_THUMB_V) || '{}'); } catch (e) {}
function presetThumb(pr) { if (presetThumbs[pr.k]) return presetThumbs[pr.k]; const keep = state, keepId = projId; let url = null;
  try { presetState(pr); const s0 = state.shots[0], rm = roomInfo(), R = rm ? rm.side / 2 : 7.5, conv = imageArea().iw / imageArea({ w: 36, h: 24 }).iw;
    const cam = rm ? { x: -R + 0.35, y: rm.h - 0.2, z: -R + 0.35 } : { x: -R * 0.95, y: R * 0.85, z: -R * 0.95 }, la = lookAngles(cam, { x: rm ? R * 0.2 : 0, y: 0.3, z: rm ? R * 0.2 : 0.5 });
    const v = { ...s0, cam: { ...cam, pan: la.pan, tilt: la.tilt, roll: 0 }, f: roundF((rm ? 12 : 18) * conv), focus: 'M', fd: R * 2, N: 8, end: null }; fitExposure(v);
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; const ctx = cv.getContext('2d'); renderShot(ctx, 320, 180, v, { labels: false, lit: true, slot: 'thumb' });
    // metered for the person, a dark stage or a small white room can come out black or white as a whole: then show the set in even light instead
    const px = ctx.getImageData(0, 0, 320, 180).data; let blown = 0, black = 0, n = 0; for (let i = 0; i < px.length; i += 16, n++) { const y = px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11; if (y > 245) blown++; else if (y < 22) black++; }
    if (blown / n > 0.3 || black / n > 0.55) renderShot(ctx, 320, 180, v, { labels: false, lit: false, slot: 'thumb' }); url = cv.toDataURL('image/jpeg', 0.66); }
  catch (e) {} finally { state = keep; projId = keepId; }
  if (url) { presetThumbs[pr.k] = url; try { localStorage.setItem(PRESET_THUMB_V, JSON.stringify(presetThumbs)); } catch (e) {} } return url; }
/* ---------- Home: the 3D set turning slowly behind the brand, templates and recent projects ---------- */
let panoRaf = 0, panoA = 0, panoT = 0;
function panoFrame(now) {
  if ($('#startScreen').hidden || !$('#pano').getClientRects().length) return; // one still frame; the slow drift is a CSS move (drawing the set every frame made Home sluggish)
  const cv = $('#pano'), W = Math.ceil(innerWidth / 2), H = Math.ceil(innerHeight / 2); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } // half resolution: it sits blurred under the Home screen
  const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!gl) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2a44'); g.addColorStop(1, '#0b0f16'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); return; }
  const s = cur(); panoA = 0;
  const T = { x: s.A.x, y: 1.1, z: s.A.z }, el = 12 * DEG, az = (s.cam.pan + 200 + panoA) * DEG, dist = 6.5;
  const P = { x: T.x + dist * Math.cos(el) * Math.sin(az), y: T.y + dist * Math.sin(el), z: T.z + dist * Math.cos(el) * Math.cos(az) };
  const la = lookAngles(P, T), V = Object.assign(basis(P, la.pan, la.tilt, 0), { W, H }); V.fp = Math.max(W, H * 0.8) / 2 / Math.tan(34 * DEG);
  try { glWorld(ctx, W, H, s, V); } catch (e) { cancelAnimationFrame(panoRaf); }
}
$('#mcTpls').innerHTML = Object.entries(TEMPLATES).map(([k, t]) => `<button class="hm-tpl" data-tpl="${k}"><i aria-hidden="true"><svg viewBox="0 0 24 24">${TPL_ICON[k]}</svg></i><b>${t.name}</b><small>${t.desc}</small></button>`).join('');
$('#mcTpls').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) newProject(null, b.dataset.tpl); });
$('#hmTpls').innerHTML = `<button class="hm-tchip" data-tpl="blank"><svg viewBox="0 0 24 24" aria-hidden="true">${TPL_ICON.blank || ''}</svg>${TEMPLATES.blank.name}</button>`
  + `<button class="hm-tchip" data-tsets><svg viewBox="0 0 24 24" aria-hidden="true">${HM_ICO.sets}</svg>세트 프리셋</button>`
  + `<button class="hm-tchip" data-tload><svg viewBox="0 0 24 24" aria-hidden="true">${HM_ICO.load}</svg>불러오기</button>`;
$('#hmTpls').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) return newProject(null, b.dataset.tpl); if (e.target.closest('[data-tsets]')) return $('#mcSetsBtn').click(); if (e.target.closest('[data-tload]')) $('#mcLoad').click(); });
// tutorial on / off from the home's settings menu (the same switch as the tutorial card's)
function mcTutSync() { const b = $('#mcTutOff'); if (b) b.textContent = tutOff ? '튜토리얼 켜기' : '튜토리얼 끄기'; } // a function: setTut may run before this line
$('#mcTutOff').addEventListener('click', () => { setTut(tutOff); mcTutSync(); mcMenu(false); }); mcTutSync();
// templates other than the blank project live with the set presets
$('#mcSetTpls').innerHTML = Object.entries(TEMPLATES).filter(([k]) => k !== 'blank').map(([k, t]) => `<button class="hm-tpl" data-tpl="${k}"><i aria-hidden="true"><svg viewBox="0 0 24 24">${TPL_ICON[k] || ''}</svg></i><b>${t.name}</b><small>${t.desc}</small></button>`).join('');
$('#mcSetTpls').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) newProject(null, b.dataset.tpl); });
$('#mcSets').innerHTML = SET_PRESETS.map(pr => `<button class="hm-card" data-set="${pr.k}"><span class="hm-noimg" data-pthumb="${pr.k}" aria-hidden="true"></span><b>${pr.name}</b><small>${pr.desc}</small></button>`).join('');
$('#mcSets').addEventListener('click', e => { const b = e.target.closest('[data-set]'); if (b) newProject(null, 'set:' + b.dataset.set); });
// preset pictures: kept on the device after the first visit; the missing ones are drawn one per frame while Home is open
let setThumbBusy = false;
function fillSetThumbs() { if (setThumbBusy) return; setThumbBusy = true; const todo = SET_PRESETS.slice();
  const step = () => { if ($('#startScreen').hidden || !todo.length) { setThumbBusy = false; return; } const pr = todo.shift(), el = document.querySelector(`[data-pthumb="${pr.k}"]`), url = presetThumb(pr);
    if (el && url && el.tagName !== 'IMG') { const img = new Image(); img.alt = ''; img.src = url; el.replaceWith(img); } setTimeout(step, presetThumbs[todo[0] && todo[0].k] ? 0 : 40); };
  setTimeout(step, 150); }
let mcRowMenu = null, mcRowDel = 0;
function mcRecent() { const list = projects().slice(0, 8);
  $('#mcRecentS').hidden = !list.length;
  $('#mcRecent').innerHTML = list.map(p => `<div class="hm-prow" data-id="${p.id}"><button class="hm-popen" data-open="${p.id}">${p.thumb ? `<img alt="" src="${p.thumb}">` : `<span class="hm-noth">${esc((p.title || '?').trim().slice(0, 1))}</span>`}
    <span class="hm-pt"><b>${esc(p.title || '제목 없는 씬')}</b><small>${p.shots || 0}컷 · ${mcDate(p.updated)}</small></span></button>
    <button class="hm-dots" data-pmenu="${p.id}" aria-label="${esc(p.title || '프로젝트')} 메뉴" aria-expanded="${mcRowMenu === p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button>
    ${mcRowMenu === p.id ? `<div class="hm-rmenu" role="menu"><button role="menuitem" data-open="${p.id}">열기</button><button role="menuitem" class="warn" data-pdel="${p.id}">${mcRowDel ? '정말 삭제할까요?' : '삭제'}</button></div>` : ''}</div>`).join(''); }
$('#mcRecent').addEventListener('keydown', e => { if (e.key !== 'Escape' || !mcRowMenu) return; e.stopPropagation(); const id = mcRowMenu; mcRowMenu = null; mcRecent(); const b = $(`#mcRecent [data-pmenu="${id}"]`); if (b) b.focus(); });
$('#mcRecent').addEventListener('click', e => { const o = e.target.closest('[data-open]'), m = e.target.closest('[data-pmenu]'), d = e.target.closest('[data-pdel]');
  if (o) return openProject(o.dataset.open);
  if (m) { const id = m.dataset.pmenu; mcRowMenu = mcRowMenu === id ? null : id; clearTimeout(mcRowDel); mcRowDel = 0; mcRecent(); const f = mcRowMenu ? $('#mcRecent .hm-rmenu button') : $(`#mcRecent [data-pmenu="${id}"]`); if (f) f.focus(); return; }
  if (d) { if (!mcRowDel) { mcRowDel = setTimeout(() => { mcRowDel = 0; mcRecent(); }, 3000); return mcRecent(); }
    const gone = d.dataset.pdel; clearTimeout(mcRowDel); mcRowDel = 0; mcRowMenu = null; store.del(gone).catch(err => store.fail(err)).then(() => { if (projId === gone) projId = null; mcSync(); }); } });
$('#mcAll').onclick = () => $('#mcLoad').click();
$('#mcMenuBtn').onclick = e => { e.stopPropagation(); mcMenu($('#mcMenu').hidden); };
document.addEventListener('click', e => { if (!$('#mcMenu').hidden && !e.target.closest('#mcMenu')) mcMenu(false); });
$('#mcHelp').onclick = () => keyHelp(true);
function mcSync() { const list = projects(), p = list[0]; mcMenu(false); mcTutSync(); mcRecent();
  $('#mcResume').hidden = !p; if (p) { $('#mcResumeT').textContent = `${p.title || '제목 없는 씬'} (${mcDate(p.updated)})`; $('#mcResume').dataset.id = p.id; }
  $('#mcLoadT').textContent = list.length ? `저장한 프로젝트 ${list.length}개` : '파일에서 가져오기';
  $('#mcModeBtn').textContent = `${isPro() ? '프로' : '간편'} 모드 · 바꾸기`; $('#mcStat').textContent = list.length ? `이 기기에 프로젝트 ${list.length}개` : '';
  if (list.slice(0, 12).some(r => !r.thumb && !thumbTried.has(r.id))) setTimeout(fillThumbs, 300); }
$('#mcResume').onclick = () => { const id = $('#mcResume').dataset.id; if (id) openProject(id); };
$('#mcNew').onclick = () => mcShow('mcNewP');
// the tutorial from Home: a practice room (reused if it is still there), then the lesson list
$('#mcTut').onclick = () => startCourse();
$('#mcSetsBtn').onclick = () => { mcShow('mcSetP'); fillSetThumbs(); };
$('#mcImport2').onclick = () => $('#fileIn').click();
$('#mcBackup').onclick = exportBackup;
document.querySelectorAll('[data-uimode]').forEach(b => b.onclick = () => { setUiMode(b.dataset.uimode, true); mcSync(); mcShow('mcMain'); });
$('#mcModeBtn').onclick = () => mcShow('mcModeP');
function showStart() { setHash(''); sharedView = false; syncShared(); const st = $('#startScreen'); st.hidden = false; mcSync(); mcShow(uiMode ? 'mcMain' : 'mcModeP'); // first visit: pick a mode first
  cancelAnimationFrame(panoRaf); panoRaf = requestAnimationFrame(panoFrame); }
function hideStart() { $('#startScreen').hidden = true; cancelAnimationFrame(panoRaf); if (/이 기기에 없는/.test($('#toast').textContent)) toastClear(); } // a project opened fine: drop the missing-project notice
function mcShow(id) { ['mcMain', 'mcModeP', 'mcNewP', 'mcSetP', 'mcLoadP', 'mcAskP'].forEach(k => $('#' + k).hidden = k !== id); const f = id !== 'mcMain' && $('#' + id).querySelector('input,.hm-big,.hm-tpl,.hm-card,.mc-item,.sbtn:not([disabled])'); if (f && !matchMedia('(pointer:coarse)').matches) setTimeout(() => f.focus({ preventScroll: true }), 30); $('#' + id).scrollTop = 0; }
document.querySelectorAll('#startScreen [data-back]').forEach(b => b.onclick = () => { mcSync(); mcShow('mcMain'); });
let mcPick = null, mcDelArm = 0;
function mcList() { const list = projects(), fmtD = t => { const d = new Date(t); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  if (mcPick && !list.some(p => p.id === mcPick)) mcPick = null;
  $('#mcList').innerHTML = list.length ? list.map(p => `<button class="mc-item" data-id="${p.id}" aria-pressed="${p.id === mcPick}">${p.thumb ? `<img class="ic" alt="" src="${p.thumb}">` : `<span class="ic">${esc((p.title || '?').trim().slice(0, 1))}</span>`}
    <span><b>${esc(p.title || '제목 없는 씬')}</b><small>${p.shots || 0}컷 · ${p.sensor ? esc(p.sensor) + ' · ' : ''}${fmtD(p.updated)} 수정</small></span></button>`).join('')
    : '<p class="mc-note" style="padding:22px 8px">아직 저장된 프로젝트가 없어요. "새 프로젝트"로 시작하세요.</p>';
  $('#mcOpen').disabled = $('#mcDel').disabled = !mcPick; $('#mcDel').textContent = '삭제'; clearTimeout(mcDelArm); mcDelArm = 0; }
$('#mcLoad').onclick = () => { mcPick = (projects()[0] || {}).id || null; mcList(); mcShow('mcLoadP'); };
$('#mcList').addEventListener('click', e => { const b = e.target.closest('.mc-item'); if (!b) return; if (mcPick === b.dataset.id && e.detail > 1) return openProject(mcPick); mcPick = b.dataset.id; mcList(); });
$('#mcList').addEventListener('dblclick', e => { const b = e.target.closest('.mc-item'); if (b) openProject(b.dataset.id); });
$('#mcOpen').onclick = () => mcPick && openProject(mcPick);
$('#mcDel').onclick = () => { if (!mcPick) return;
  if (!mcDelArm) { $('#mcDel').textContent = '정말 삭제할까요?'; mcDelArm = setTimeout(() => { mcDelArm = 0; $('#mcDel').textContent = '삭제'; }, 3000); return; }
  const gone = mcPick; store.del(gone).catch(e => store.fail(e)).then(() => { if (projId === gone) projId = null; mcPick = null; mcList(); }); };
$('#mcAsk').onclick = () => { mcMail(); mcShow('mcAskP'); };
$('#mcSubj').addEventListener('input', mcMail); $('#mcBody').addEventListener('input', mcMail);
$('#mcCopy').onclick = () => { const done = () => { $('#mcCopy').textContent = '복사했어요'; setTimeout(() => $('#mcCopy').textContent = '주소 복사', 1600); };
  try { navigator.clipboard.writeText(ASK_TO).then(done, () => { $('#mcAddr').select && $('#mcAddr').select(); }); } catch (e) {} };
$('#homeBtn').onclick = () => { if (sharedView) toast('공유받은 프로젝트는 저장하지 않으면 사라져요', { label: '저장', action: () => $('#saveSharedBtn').click(), ms: 5000 }); else saveProject(); openPane(null); showStart(); };

/* ---------- one-tap exposure: ND first (keeps the stop), then the stop, then ISO ---------- */
// iris first (within the lens), then ND in 0.3 steps, then ISO for what is left; returns nothing, changes the shot in place
function fitExposure(s) {
  const ev = faceLight(s).ev, nd0 = s.nd || 0, nd = clamp(Math.round(ev + nd0), 0, 7); let r = ev - (nd - nd0); s.nd = nd;
  const st = stopsFor(s), want = s.N * Math.pow(2, r / 2), N = st.reduce((b, x) => Math.abs(Math.log(x / want)) < Math.abs(Math.log(b / want)) ? x : b, st[0]);
  r -= 2 * Math.log2(N / s.N); s.N = N;
  if (Math.abs(r) > 0.4) { const want2 = (s.iso || 800) / Math.pow(2, r); s.iso = isoNear(want2); } }
function autoExpose(s = cur()) { fitExposure(s);
  changed(true); toast(`${stopTxt(s.N)} · ISO ${s.iso} · ND${(s.nd * 0.3).toFixed(1)}로 맞췄어요`); }
$('#autoExpBtn').onclick = () => autoExpose();

// installed app: look for a new version on every launch and whenever the app comes back to the front; when one takes over, offer a reload
let swReg = null;
if ('serviceWorker' in navigator && document.querySelector('link[rel="manifest"]') && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
  const hadSW = !!navigator.serviceWorker.controller;
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { swReg = r; r.update().catch(() => {}); }).catch(() => {}));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && swReg) swReg.update().catch(() => {}); });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadSW) return;
    if (!$('#startScreen').hidden) location.reload(); else toast('새 버전이 도착했어요', { action: () => location.reload(), label: '새로고침', ms: 15000 }); });
}
$('#updBtn').onclick = () => { xMenu(false);
  if (!swReg) { location.reload(); return; }
  toast('최신 버전을 확인하는 중…'); swReg.update().then(() => { if (!swReg.installing && !swReg.waiting) toast(appVer ? `지금이 최신 버전이에요 · ${appVer}` : '지금이 최신 버전이에요'); }).catch(() => toast('인터넷 연결을 확인해 주세요')); };
readColors();
// three.js is an ES module, so it lands after this script has run: start on the canvas renderer and switch when it arrives
gl = initGL();
if (!gl) addEventListener('three-ready', () => { gl = initGL(); if (!gl) return; wsz = null; vsz = null; buildStrip(); renderAll(); }, { once: true });
if (!state.cast) state.cast = JSON.parse(JSON.stringify(CAST0));
if (!state.shots.length) state.shots = firstShots();
state.shots.forEach(sh => { if (!sh.C) sh.C = { on: false, x: +(sh.A.x - 0.8).toFixed(2), z: +(sh.A.z + 0.4).toFixed(2), face: sh.A.face }; });
state.sel = clamp(state.sel | 0, 0, state.shots.length - 1);
buildTicks(); buildStrip(); wsz = sizeWorld(); fitViewer(true); renderAll();
{ const bootHash = location.hash; // showStart() clears the address, so keep the link we were opened with for route()
  showStart(); store.init().catch(() => {}).then(() => { if (bootHash) setHash(bootHash); route(); }); }
if (document.fonts) document.fonts.ready.then(() => { buildStrip(); renderAll(); });
/* ---------- 포커스 연습: a follow-focus game on the real optics (02b-focus.js) ----------
   A scene plays (people walking, stopping, two people trading lines); you turn a follow-focus wheel geared to the lens's focus ring.
   The ring runs from the infinity stop to the lens's close-focus stop over its rotation (RING model). Every frame the target's
   blur circle is computed from the lens, the stop, where focus sits and where the target's eyes are; it counts as sharp when it is
   within the acceptable circle for the chosen screen (1 arcmin to the viewer — Petrella et al. 2017). Short blur blips need more
   blur to be noticed than long ones (their Fig. 4), so each out-of-focus stretch is judged by its peak and length.
   Every attempt is generated afresh (distances, sides, speeds, timing), always outside the lens's close focus.
   The practice scene is not saved: the open project is put aside and restored on exit. */
let fpPart = (() => { try { const v = localStorage.getItem('previo.fppart'); return FP_PARTS[v] ? v : 'body'; } catch (e) { return 'body'; } })();
let fp = null, fpChal = null; // the running session; a score challenge in progress
const fpBest = (() => { try { return JSON.parse(localStorage.getItem('previo.fpbest') || '{}'); } catch (e) { return {}; } })();
let fpDiff = (() => { try { return localStorage.getItem('previo.fpdiff') || 'easy'; } catch (e) { return 'easy'; } })();
// the lens the player chose for every shot, or null = each shot type's own lens
let fpLens = (() => { try { return JSON.parse(localStorage.getItem('previo.fplens') || 'null'); } catch (e) { return null; } })();

function fpScene(lv) {
  const c = fpLens || { kit: lv.kit, f: lv.f, N: lv.N }, k = KITS.find(x => x.id === c.kit) || KITS.find(x => x.id === 'masterp'), f = kitF(c.f, k);
  const sensor = SENSORS.find(x => x.id === (k.cover === 'S35' || k.cover === 'APS-C' ? 'alexa35' : 'alexalf')) || SENSORS[0], L = lensFocus(k, f), v = lv.gen(L);
  const props = []; for (let z = 1; z <= 13; z += 2) props.push({ id: 'P' + z, type: 'bollard', x: -1.7, z, yaw: 0 }, { id: 'Q' + z, type: 'bollard', x: 1.9, z, yaw: 0 });
  props.push({ id: 'L1', type: 'lamp', x: -2.6, z: 9, yaw: 90 }, { id: 'L2', type: 'lamp', x: 2.8, z: 14, yaw: 270 });
  state = { schema: SCHEMA, title: '포커스 연습', aspect: '16:9', sensor: { ...sensor }, squeeze: k.sq || 1, breathing: true, blur: true, sel: 0, kit: k.id, lit: true, shots: [],
    set: skyOnly({ env: 'shade', room: null, sun: { on: false, month: 10, hour: 14, north: 0, wx: 'clear' }, bg: 'street', props, lights: [] }), cast: JSON.parse(JSON.stringify(CAST0)), meta: {} };
  const p0 = v.at(0), s = newShot({ f, N: Math.max(c.N || 2, maxT(k, f)), focus: 'M', fd: 1000, cam: { x: 0, y: 1.55, z: 0, pan: 0, tilt: -1.5, roll: 0 },
    A: { x: p0.A.x, z: p0.A.z, face: 180 }, B: p0.B ? { on: true, x: p0.B.x, z: p0.B.z, face: 180 } : { on: false, x: 1.1, z: 0, face: 270 } });
  state.shots = [s]; normalizeState(); fitExposure(s); return { L, v };
}
// --- the session ---
function fpOpen(id) { if (fp) return; const keep = { state, projId, mode, home: !$('#startScreen').hidden };
  if (play) stopPlay(); if (seq) stopSeq(); try { tutStop(); } catch (e) {} projId = null; hideStart();
  fp = { keep, guide: showThirds, lv: null, run: null, ring: 0, raf: 0 }; showThirds = 'none'; $('#fp').hidden = false; document.documentElement.classList.add('fping');
  fpList(); if (id) fpPick(id); }
function fpClose() { if (!fp) return; fpStop(); fpChal = null; const k = fp.keep; showThirds = fp.guide; fp = null; $('#fp').hidden = true; document.documentElement.classList.remove('fping');
  state = k.state; projId = k.projId; vsz = null; if (k.home || !state) { showStart(); return; } setMode(k.mode || '3d'); renderAll(); }
// a new attempt: fresh random action for this shot type
function fpPick(id) { const lv = fpLevel(id); if (!lv) return; fpStop(); fp.lv = lv; const g = fpScene(lv); fp.lens = g.L; fp.v = lv.speed ? g.v : fpPace(g.v, FP_DIFF[fpDiff].pace || 1); fp.tanH = optics(cur()).tanH;
  setMode('mon'); vsz = null; $('#fpList').hidden = true; $('#fpRes').hidden = true; $('#fpGo').hidden = !!fpChal;
  if (lv.speed) fpSync(fp.lens.throw * RND(0, 1)); else fpSync(fp.ring); fpPose(0, true); fpDraw(true); fpLensLine(); }
function fpLensLine() { const L = fp.lens, k = KIT(), b = (LENS_DATA[k.id] || {}).breath === 'none';
  $('#fpLens').innerHTML = `<b>${fp.lv.t}</b> · ${fp.v.info}<br><b>${k.name.replace(/ \(.*\)/, '')} ${L.f}mm ${stopTxt(cur().N)}</b> · ${SENSOR().name}<br>최소 초점 ${L.mod.toFixed(2)}m · 포커스 링 ${Math.round(L.throw)}° · ${L.input === 'fbw' ? '전자식 링' : '기계식 링'} · ${b ? '브리딩 없음' : '브리딩 있음'}`; }
// the operator pans to keep the subject in frame: both people when they fit the lens, otherwise whoever must be sharp
function fpPose(t, snap) { const s = cur(), p = fp.v.at(t), w = fp.tanH * 0.55, fit = q => ({ x: clamp(q.x, -w * q.z, w * q.z), z: q.z }); // sideways spread kept inside the frame for this lens
  p.A = fit(p.A); if (p.B) p.B = fit(p.B); Object.assign(s.A, { x: p.A.x, z: p.A.z }); if (p.B) Object.assign(s.B, { on: true, x: p.B.x, z: p.B.z });
  const ang = q => Math.atan2(q.x, q.z) / DEG, k = fpCue(fp.v, t).k, hf = optics(s).hf / DEG, aA = ang(p.A), aB = p.B ? ang(p.B) : aA;
  const want = p.B && Math.abs(aA - aB) < hf * 0.7 ? (aA + aB) / 2 : k === 'B' && p.B ? aB : aA;
  s.cam.pan = +(snap ? want : s.cam.pan + (want - s.cam.pan) * 0.12).toFixed(3); }
function fpSync(deg) { fp.ring = clamp(deg, 0, fp.lens.throw); const d = RING.dist(fp.lens, fp.ring); cur().fd = isFinite(d) ? d : 1000; }
function fpState(t) { const s = cur(), o = optics(s), lim = fpLimit(o, fpDiff), cue = fpCue(fp.v, t), tgt = s[cue.k], z = depthTo(s, tgt), fz = o.fd, V = FP_VIEWS[FP_DIFF[fpDiff].view];
  const zs = fpPartZ(z), c = Math.max(...zs.map(q => FOPT.cocMm(o.f, o.N, fz * 1000, q * 1000))), am = FOPT.blurArcmin(c, o.iw, V.w, V.d), zt = zs.reduce((m, q) => m + q, 0) / zs.length;
  return { o, lim, cue, z: zt, zHead: z, fz, c, am, sharp: c <= lim, dof: FOPT.dofMm(o.f, o.N, lim, fz * 1000) }; }
// a take: a short countdown (focus can be set during it, except in the speed round), action, cut, result
function fpStart() { if (!fp.lv) return; fpStop(); const cd = fpChal ? 1.6 : 2.2;
  fp.run = { t: -cd, t0: performance.now() + cd * 1000, stats: { on: 0, tot: 0, err: 0, bias: 0, n: 0, ev: [], cur: null, peak: 0, hold: 0, holdAt: null, acq: null } };
  $('#fpGo').hidden = true; $('#fpRes').hidden = true; fp.raf = requestAnimationFrame(fpTick); fpFlash(String(Math.ceil(cd))); }
function fpStop() { if (fp && fp.raf) cancelAnimationFrame(fp.raf); if (fp) { fp.raf = 0; fp.run = null; } }
function fpTick(now) { if (!fp || !fp.run) return; const R = fp.run, v = fp.v, t = (now - R.t0) / 1000;
  if (t < 0) { const n = String(Math.ceil(-t)); if ($('#fpFlash').textContent !== n) fpFlash(n); }
  else { if (!R.started) { R.started = true; fpFlash('액션!'); if (fp.lv.speed) { const a = RING.angle(fp.lens, depthTo(cur(), cur().A)), far = a > fp.lens.throw / 2 ? RND(0, a * 0.5) : RND(a + (fp.lens.throw - a) * 0.5, fp.lens.throw); fpSync(far); } }
    const prev = R.t > 0 ? R.t : 0; R.t = Math.min(t, v.dur); fpPose(R.t); fpScore(R, R.t - prev); }
  fpDraw(); if (t >= v.dur || R.done) { fpEnd(); return; } fp.raf = requestAnimationFrame(fpTick); }
function fpScore(R, dt) { if (dt <= 0) return; const F = fpState(R.t), v = fp.v, S = R.stats;
  // the take's trace for the analysis: [t, focus m, target m, DoF near m, DoF far m, sharp, ring °] about 30 times a second
  const T = R.trace || (R.trace = []), last = T[T.length - 1]; if (!last || R.t - last[0] >= 1 / 30) T.push([R.t, F.fz, F.z, F.dof.near / 1000, F.dof.far / 1000, F.sharp ? 1 : 0, fp.ring]);
  if (fp.lv.speed) { // speed round: the clock runs until focus has been held for 0.6 s
    if (F.sharp) { if (S.holdAt == null) S.holdAt = R.t - dt; S.hold += dt; if (S.hold >= 0.6) { S.acq = S.holdAt; R.done = true; } } else { S.hold = 0; S.holdAt = null; }
    S.peak = Math.max(S.peak, F.am); return; }
  const warm = R.t < (v.warm || 0.6) || (F.cue.since > 0 && R.t - F.cue.since < FP_DIFF[fpDiff].grace); if (warm) return;
  S.tot += dt; S.n++; S.err += Math.abs(F.fz - F.z); S.bias += F.fz - F.z;
  if (F.sharp) { S.on += dt; if (S.cur) { S.ev.push(S.cur); S.cur = null; } }
  else { S.cur = S.cur || { t: R.t, dur: 0, peak: 0 }; S.cur.dur += dt; S.cur.peak = Math.max(S.cur.peak, F.am); }
  S.peak = Math.max(S.peak, F.am); }
/* what the operator's hands did, from the trace:
   reach — per focus target (after the warm-up and after each cue), seconds until it was held sharp for 0.2 s (null = never);
   over — overshoots: focus left the sharp zone on the other side of the target from where it had been, while the ring was
          moving that way (a subject walking through a still focus plane doesn't count);
   ring speeds while turning (> 8°/s), focus travel speed (m/s), final error, time held sharp and time outside the DoF. */
function fpAnalyze(R) { const T = (R.trace || []).filter(p => p[1] < 999), v = fp.v, warm = fp.lv.speed ? 0 : (v.warm || 0.6), end = T.length ? T[T.length - 1][0] : 0;
  const starts = [warm, ...v.cues.map(c => c[0]).filter(t => t > warm + 0.05)], segs = starts.map((a, i) => [a, starts[i + 1] ?? end + 1e-6]);
  const reach = segs.map(([a, b]) => { let since = null; for (const p of T) { if (p[0] < a || p[0] >= b) continue; if (p[5]) { if (since == null) since = p[0]; if (p[0] - since >= 0.2) return Math.max(0, since - a); } else since = null; } return null; });
  let over = 0, side = 0, wasSharp = false, prev = null; const rs = [], ms = [];
  for (const p of T) { if (p[0] < warm) { prev = p; continue; }
    if (prev) { const dt = p[0] - prev[0]; if (dt > 0) { const r = Math.abs(p[6] - prev[6]) / dt; if (r > 8) { rs.push(r); ms.push(Math.abs(p[1] - prev[1]) / dt); } } }
    const sd = p[5] ? 0 : Math.sign(p[1] - p[2]);
    if (sd === 0) wasSharp = true; else { if (wasSharp && side && sd !== side && prev && (p[1] - prev[1]) * sd > 0) over++; side = sd; wasSharp = false; }
    prev = p; }
  const S = R.stats, avg = a => a.length ? a.reduce((m, x) => m + x, 0) / a.length : 0, got = reach.filter(r => r != null), lastP = T[T.length - 1];
  const zs = T.filter(p => p[0] >= warm).map(p => p[2]);
  return { reach, reachAvg: got.length ? avg(got) : null, nReach: got.length, nSeg: reach.length, over, ringAvg: avg(rs), ringMax: rs.length ? Math.max(...rs) : 0, mAvg: avg(ms),
    finalErr: lastP ? Math.abs(lastP[1] - lastP[2]) : 0, hold: S.on, out: Math.max(0, S.tot - S.on), zMin: zs.length ? Math.min(...zs) : 0, zMax: zs.length ? Math.max(...zs) : 0, segs }; }
// the result of one take: { grade, score, pct?, acq?, seen, err, bias, peak, A (analysis) }. Score = accuracy 70% + reaction 15% + steadiness 15%,
// minus 60 per blur the audience would notice; the grade still comes from accuracy and noticed blur alone.
function fpJudge(S, R) { const A = fpAnalyze(R);
  if (fp.lv.speed) { const a = S.acq, score = a == null ? 0 : Math.max(0, Math.min(1000, Math.round(1150 - 300 * a)));
    return { speed: true, acq: a, score, grade: a == null ? 'F' : a <= 0.9 ? 'S' : a <= 1.4 ? 'A' : a <= 2 ? 'B' : a <= 3 ? 'C' : 'F', peak: S.peak, A }; }
  if (S.cur) S.ev.push(S.cur); const pct = S.tot ? S.on / S.tot : 0, seen = S.ev.filter(e => e.peak > fpSeenAt(e.dur));
  const react = A.nSeg ? A.reach.reduce((m, r) => m + (r == null ? 0 : clamp(1 - (r - 0.25) / 1.5, 0, 1)), 0) / A.nSeg : 0, stab = 1 / (1 + 0.35 * A.over);
  return { pct, seen, A, react, stab, score: Math.max(0, Math.round(1000 * (0.7 * pct + 0.15 * react + 0.15 * stab) - 60 * seen.length)), grade: pct >= 0.95 && !seen.length ? 'S' : pct >= 0.85 ? 'A' : pct >= 0.7 ? 'B' : pct >= 0.5 ? 'C' : 'F',
    err: S.n ? S.err / S.n : 0, bias: S.n ? S.bias / S.n : 0, peak: S.peak, longest: seen.reduce((m, e) => Math.max(m, e.dur), 0) }; }
function fpEnd() { const R = fp.run; fpStop(); if (!R) return; const J = fpJudge(R.stats, R); fp.lastTrace = R.trace || [];
  if (fpChal) { fpChal.rows.push({ t: fp.lv.t, info: fp.v.info, lens: `${fp.lens.f}mm ${stopTxt(cur().N)}`, ...J }); fpFlash(`${J.grade} · ${J.score}`); fpDraw(true); setTimeout(fpChalNext, 1500); return; }
  fpFlash('컷!'); const key = fp.lv.id + ':' + fpDiff, best = fpBest[key] || 0; if (J.score > best) { fpBest[key] = J.score; fpStore('previo.fpbest', fpBest); }
  const tips = [];
  if (J.speed) tips.push(J.acq == null ? '초점 못 잡음' : `초점까지 ${J.acq.toFixed(2)}초`);
  else { if (J.seen.length) tips.push(`보이는 흐림 ${J.seen.length}번 · 최장 ${J.longest.toFixed(2)}초`);
    if (Math.abs(J.bias) > 0.03 && J.err > 0.03) tips.push(J.bias > 0 ? '초점이 늦어요' : '초점이 빨라요');
    if (fpPart === 'face') { const T = (R.trace || []).filter(p => isFinite(p[4])), dmin = T.length ? Math.min(...T.map(p => p[4] - p[3])) : Infinity;
      if (dmin < 0.12) tips.push(`최소 심도 ${Math.round(dmin * 100)}cm`); } }
  const main = J.speed ? `<p><b>${J.acq == null ? '—' : J.acq.toFixed(2) + '초'}</b> 만에 초점</p>` : `<p><b>${Math.round(J.pct * 100)}%</b> 초점 유지</p><p>평균 오차 <b>${Math.round(J.err * 100)}cm</b> · 가장 큰 흐림 <b>${J.peak.toFixed(1)}′</b> (관객 기준 1′)</p>`;
  $('#fpRes').innerHTML = `<div class="fp-grade g${J.grade}">${J.grade}</div><div class="fp-stats">${main}<p><b>${J.score}</b>점 ${J.score > best ? '<em>최고 기록!</em>' : `· 최고 ${best}`}</p></div><ul class="fp-tips">${tips.map(x => `<li>${x}</li>`).join('')}</ul>
    ${fpReport(J)}
    <div class="fp-row"><button class="btn primary" id="fpAgain">한 번 더 (새 위치)</button><button class="btn" id="fpNext">다른 샷</button><button class="btn ghost" id="fpBack">목록</button></div>`;
  $('#fpRes').hidden = false; fpDraw(true); fpGraph(); }
// --- score challenge: five shot types drawn at random, back to back ---
function fpChalStart() { const pool = FP_LEVELS.map(l => l.id).sort(() => Math.random() - 0.5); fpChal = { ids: pool.slice(0, 5), i: 0, rows: [] }; fpChalNext(); }
function fpChalNext() { if (!fp || !fpChal) return; if (fpChal.i >= fpChal.ids.length) return fpChalEnd();
  const id = fpChal.ids[fpChal.i++]; fpPick(id); fpFlash(`${fpChal.i}/${fpChal.ids.length} · ${fp.lv.t}`); setTimeout(() => { if (fp && fpChal) fpStart(); }, 1100); }
function fpChalEnd() { const C = fpChal, total = C.rows.reduce((a, r) => a + r.score, 0), key = 'chal:' + fpDiff, best = fpBest[key] || 0; fpChal = null;
  if (total > best) { fpBest[key] = total; fpStore('previo.fpbest', fpBest); }
  $('#fpRes').innerHTML = `<h2 class="fp-ct">점수 도전 · ${FP_DIFF[fpDiff].name}</h2><div class="fp-total">${total}<small> / ${C.rows.length * 1000}</small></div><p class="fp-stats">${total > best ? '<em>최고 기록!</em>' : `최고 ${best}`}</p>
    <ol class="fp-rounds">${C.rows.map(r => `<li><b class="g${r.grade}">${r.grade}</b><span>${r.t}<small>${r.info} · ${r.lens}</small></span><em>${r.score}</em></li>`).join('')}</ol>
    <div class="fp-row"><button class="btn primary" id="fpChal2">다시 도전</button><button class="btn ghost" id="fpBack">목록</button></div>`;
  $('#fpRes').hidden = false; $('#fpGo').hidden = true; }
function fpFlash(t) { const f = $('#fpFlash'); f.textContent = t; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
// --- drawing: the monitor picture (copied from the app's own renderer), the readouts, the wheel, the overhead map ---
function fpDraw(force) { const now = performance.now(); if (!force && now - (fpDraw.t || 0) < 30) return; fpDraw.t = now;
  drawMonitor(); const src = $('#view'), cv = $('#fpView'), r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
  const ctx = cv.getContext('2d'); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (src.width && src.height) { const k = Math.min(cv.width / src.width, cv.height / src.height), w = src.width * k, h = src.height * k; ctx.drawImage(src, (cv.width - w) / 2, (cv.height - h) / 2, w, h); }
  const R = fp.run, t = R ? Math.max(0, R.t || 0) : 0, F = fpState(t), D = FP_DIFF[fpDiff];
  $('#fpTime').textContent = fpChal ? `도전 ${fpChal.i}/${fpChal.ids.length} · ${fpChal.rows.reduce((a, r) => a + r.score, 0)}점` : `${t.toFixed(1)} / ${fp.v.dur.toFixed(1)}s`;
  $('#fpBar').style.width = (t / fp.v.dur * 100) + '%';
  $('#fpWho').textContent = `${fp.lv.t} · 초점 대상 ${F.cue.k === 'A' ? 'A' : 'B'}${fp.v.cues.length > 1 ? ' (신호에 맞춰 바뀌어요)' : ''}`;
  $('#fpRead').hidden = !D.read; $('#fpFocusM').textContent = isFinite(F.fz) && F.fz < 999 ? F.fz.toFixed(2) + 'm' : '∞';
  $('#fpRng').hidden = !D.rng; $('#fpTgtM').textContent = F.z.toFixed(2) + 'm';
  $('#fpMeter').hidden = !D.meter;
  if (D.meter) { const v = clamp(F.am / 3, 0, 1); $('#fpMeterFill').style.width = (v * 100) + '%'; $('#fpMeter').classList.toggle('ok', F.sharp); $('#fpMeterT').textContent = F.sharp ? '선명' : `흐림 ${F.am.toFixed(1)}′`; }
  $('#fpDir').hidden = !D.dir || F.sharp; if (D.dir && !F.sharp) $('#fpDir').textContent = F.fz < F.z ? '초점이 앞에 있어요 → 멀리 ↻' : '초점이 뒤에 있어요 → 가까이 ↺';
  { const w = $('#fpWheel'); w.setAttribute('aria-valuemax', Math.round(fp.lens.throw)); w.setAttribute('aria-valuenow', Math.round(fp.ring)); w.setAttribute('aria-valuetext', `${Math.round(fp.ring)}°, ${isFinite(F.fz) && F.fz < 999 ? F.fz.toFixed(2) + 'm' : '무한대'}`); }
  fpWheel(); fpMap(F); }
function fpWheel() { const cv = $('#fpWheel'), r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), S = Math.round(Math.min(r.width, r.height) * dpr); if (!S) return;
  if (cv.width !== S) { cv.width = cv.height = S; } const ctx = cv.getContext('2d'), c = S / 2, R0 = S * 0.46, L = fp.lens, rot = fp.ring;
  ctx.clearRect(0, 0, S, S);
  // the white marking disc of a follow focus; the index is the fixed notch at the top; the disc turns with the ring
  ctx.fillStyle = '#ECEFF4'; ctx.beginPath(); ctx.arc(c, c, R0, 0, 7); ctx.fill(); ctx.strokeStyle = '#3A4252'; ctx.lineWidth = S * 0.025; ctx.stroke();
  ctx.fillStyle = '#242B38'; ctx.beginPath(); ctx.arc(c, c, R0 * 0.36, 0, 7); ctx.fill();
  const at = deg => -Math.PI / 2 + (deg - rot) * DEG; // disc angle on screen for a ring angle
  ctx.save(); ctx.beginPath(); ctx.arc(c, c, R0, 0, 7); ctx.clip();
  ctx.fillStyle = 'rgba(36,43,56,.18)'; ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, R0, at(L.throw), at(360), false); ctx.closePath(); ctx.fill(); // beyond the stops
  const dists = [Infinity, 20, 10, 6, 4, 3, 2.5, 2, 1.7, 1.5, 1.3, 1.2, 1.1, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25, 0.2].filter(d => d >= L.mod - 1e-6);
  if (!dists.some(d => Math.abs(d - L.mod) < 1e-6)) dists.push(L.mod);
  ctx.font = `600 ${Math.round(S * 0.05)}px "Archivo", system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let lastA = -1e9;
  for (const d of dists) { const a = RING.angle(L, d), th = at(a); ctx.strokeStyle = '#242B38'; ctx.lineWidth = S * 0.008; ctx.beginPath(); ctx.moveTo(c + Math.cos(th) * R0 * 0.97, c + Math.sin(th) * R0 * 0.97); ctx.lineTo(c + Math.cos(th) * R0 * 0.86, c + Math.sin(th) * R0 * 0.86); ctx.stroke();
    if (a - lastA >= 13) { lastA = a; ctx.fillStyle = '#171B24'; ctx.fillText(isFinite(d) ? (d < 1 ? d.toFixed(d < 0.5 ? 2 : 1).replace(/^0/, '') : String(d)) : '∞', c + Math.cos(th) * R0 * 0.74, c + Math.sin(th) * R0 * 0.74); } }
  ctx.restore();
  ctx.fillStyle = '#E5484D'; ctx.beginPath(); ctx.moveTo(c, c - R0 - S * 0.02); ctx.lineTo(c - S * 0.03, c - R0 - S * 0.07); ctx.lineTo(c + S * 0.03, c - R0 - S * 0.07); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8B9CFF'; ctx.font = `700 ${Math.round(S * 0.06)}px "Archivo", system-ui`; ctx.fillText(`${Math.round(rot)}°`, c, c); }
function fpMap(F) { const cv = $('#fpMap'), r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (!W || !H) return;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const ctx = cv.getContext('2d'), s = cur(), zMax = 11, px = (H - 18 * dpr) / zMax, cx = W / 2, y = z => H - 10 * dpr - z * px;
  ctx.clearRect(0, 0, W, H); ctx.fillStyle = 'rgba(23,27,36,.85)'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1; ctx.font = `${10 * dpr}px Inter, system-ui`; ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.textAlign = 'left';
  for (let z = 1; z <= zMax; z++) { ctx.beginPath(); ctx.moveTo(0, y(z)); ctx.lineTo(W, y(z)); ctx.stroke(); if (z % 2 === 0) ctx.fillText(z + 'm', 3 * dpr, y(z) - 2 * dpr); }
  // depth of field (acceptable for this screen) as a band, the focus plane as a line — two different things
  const n = F.dof.near / 1000, fz = F.fz, fr = isFinite(F.dof.far) ? F.dof.far / 1000 : zMax + 1;
  if (isFinite(n)) { ctx.fillStyle = 'rgba(139,156,255,.22)'; ctx.fillRect(0, y(Math.min(fr, zMax + 1)), W, y(n) - y(Math.min(fr, zMax + 1))); }
  if (fz < zMax + 1) { ctx.strokeStyle = '#8B9CFF'; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.moveTo(0, y(fz)); ctx.lineTo(W, y(fz)); ctx.stroke(); }
  const dot = (sb, k) => { if (!sb || (k !== 'A' && !sb.on)) return; const X = cx + sb.x * px, Y = y(sb.z); ctx.fillStyle = k === F.cue.k ? (F.sharp ? '#34C759' : '#E5484D') : 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(X, Y, 5 * dpr, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(k, X, Y - 8 * dpr); };
  dot(s.A, 'A'); dot(s.B, 'B'); ctx.fillStyle = '#ECEFF4'; ctx.beginPath(); ctx.moveTo(cx, y(0) - 6 * dpr); ctx.lineTo(cx - 6 * dpr, y(0) + 4 * dpr); ctx.lineTo(cx + 6 * dpr, y(0) + 4 * dpr); ctx.closePath(); ctx.fill(); }
// --- the list: difficulty, lens, the challenge and every shot type ---
function fpList() { fpChal = null; fpStop(); const kits = FP_KITS(), k = fpLens && KITS.find(x => x.id === fpLens.kit);
  const fs = k ? fpFocals(k) : [], f = k ? kitF(fpLens.f, k) : 0, st = k ? [maxT(k, f), ...STOPS.filter(x => x > maxT(k, f) + 0.05 && x <= 8)] : [];
  $('#fpList').innerHTML = `<h2>포커스 연습</h2>
    <div class="seg kr fp-diff" role="group" aria-label="난이도">${Object.entries(FP_DIFF).map(([d, v]) => `<button data-fpd="${d}" aria-pressed="${d === fpDiff}">${v.name}<small>${FP_VIEWS[v.view].name}</small></button>`).join('')}</div>
    <div class="fp-lenspick"><span>렌즈</span><span data-pkb="fpKit"></span><div class="pkslot" data-pkp="fpKit"></div><select id="fpKit" hidden aria-hidden="true" tabindex="-1"><option value="">샷마다 정해진 렌즈</option>${LENS_BRANDS.map(b => kits.filter(x => lensBrandOf(x) === b)).filter(g => g.length).map(g => `<optgroup label="${esc(lensBrandOf(g[0]))}">${g.map(x => `<option value="${x.id}"${k && k.id === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('')}</select>
      ${k ? `<select id="fpF" aria-label="초점거리">${fs.map(x => `<option value="${x}"${x === f ? ' selected' : ''}>${x}mm</option>`).join('')}</select><select id="fpN" aria-label="조리개">${st.map(x => `<option value="${x}"${x === fpLens.N ? ' selected' : ''}>${stopTxt(x, k)}</option>`).join('')}</select>` : ''}</div>
    <div class="seg kr fp-diff fp-part" role="group" aria-label="선명해야 할 부위"><span>선명해야 할 곳</span>${Object.entries(FP_PARTS).map(([k, p]) => `<button data-fpp="${k}" aria-pressed="${k === fpPart}">${p.name}</button>`).join('')}</div>
    <button class="fp-chal" id="fpChalBtn"><b>점수 도전</b><small>${fpBest['chal:' + fpDiff] ? `최고 ${fpBest['chal:' + fpDiff]}점` : '아직 기록 없음'}</small></button>
    <ol class="fp-levels">${FP_LEVELS.map((l, i) => { const b = fpBest[l.id + ':' + fpDiff]; return `<li><button data-fpl="${l.id}"><span class="n">${i + 1}</span><span><b>${l.t}</b><small class="lens">${k ? '선택한 렌즈' : `${(KITS.find(x => x.id === l.kit) || {}).name || ''} ${l.f}mm T${l.N}`}</small></span>${b ? `<em>${b}</em>` : ''}</button></li>`; }).join('')}</ol>`;
  pkField('fpKit', '렌즈', { ...pkSub(PK_LENS, x => FP_KITS().some(y => y.id === x.id)), none: '샷마다 정해진 렌즈', cur: () => fpLens ? fpLens.kit : '', pick: (b, id) => { const s = $('#fpKit'); s.value = id; s.dispatchEvent(new Event('change', { bubbles: true })); } }, () => k ? lensText(k) : ['샷마다 정해진 렌즈', '']);
  $('#fpList').hidden = false; $('#fpGo').hidden = true; $('#fpRes').hidden = true; }
$('#fp').addEventListener('change', e => { const t = e.target; if (!fp) return;
  if (t.id === 'fpKit') { const k = KITS.find(x => x.id === t.value); fpLens = k ? { kit: k.id, f: kitF(50, k), N: maxT(k, kitF(50, k)) } : null; }
  else if (t.id === 'fpF' && fpLens) { const k = KITS.find(x => x.id === fpLens.kit); fpLens.f = +t.value; fpLens.N = Math.max(fpLens.N, maxT(k, fpLens.f)); }
  else if (t.id === 'fpN' && fpLens) fpLens.N = +t.value; else return;
  fpStore('previo.fplens', fpLens ? fpLens : 'null'); fpList(); });
{ const w = $('#fpWheel'); let g = null;
  // like a hand on a real focus knob: only movement ALONG the disc's rim turns it, by the arc it covers at the rim (arc ÷ rim radius),
  // so a finger near the centre or a stray sideways drag no longer spins the ring; the marks on the disc stay under the finger at the rim
  w.addEventListener('pointerdown', e => { e.preventDefault(); try { w.setPointerCapture(e.pointerId); } catch (x) {} g = { x: e.clientX, y: e.clientY }; });
  w.addEventListener('pointermove', e => { if (!g) return; const r = w.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = Math.min(r.width, r.height) * 0.46;
    const rx = g.x - cx, ry = g.y - cy, rl = Math.hypot(rx, ry), mx = e.clientX - g.x, my = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY;
    if (rl < R * 0.12 || !R) return; // too close to the hub to tell which way it turns
    const along = (rx * my - ry * mx) / rl; // px moved along the circle, clockwise positive
    // on a phone the drawn disc is far smaller than a real follow-focus disc (about 70 mm across): scale the turn so the finger travels about
    // as far as it would on the real one (1 CSS px ≈ 0.16 mm on phones — an estimate, screens differ)
    const k = e.pointerType === 'mouse' ? 1 : clamp(R * 0.16 / 35, 0.45, 1);
    fpTurn(-(along / R) / DEG * k); }); // clockwise brings the farther marks to the index
  const up = () => { g = null; }; w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up); }
$('#fp').addEventListener('wheel', e => { if (!fp || !fp.lv || e.target.closest('#fpList,#fpRes')) return; e.preventDefault(); fpTurn((e.deltaY > 0 ? 1 : -1) * Math.min(12, Math.abs(e.deltaY) * 0.08) * (e.shiftKey ? 0.25 : 1)); }, { passive: false });
document.addEventListener('keydown', e => { if (!fp || pkFieldOpen()) return; const k = e.key; if (e.target.closest && e.target.closest('select')) return; e.stopImmediatePropagation();
  if (k === 'Escape') { if (fp.run || fpChal) { fpStop(); fpChal = null; fpList(); } else if (!$('#fpList').hidden || !fp.lv) fpClose(); else fpList(); return; }
  if (!fp.lv) return; const fine = e.shiftKey ? 0.25 : 1;
  if (k === 'ArrowUp' || k === 'ArrowRight' || k === 'w' || k === 'd') { e.preventDefault(); fpTurn(3 * fine); }
  else if (k === 'ArrowDown' || k === 'ArrowLeft' || k === 's' || k === 'a') { e.preventDefault(); fpTurn(-3 * fine); }
  else if (k === 'PageUp' || k === 'PageDown') { e.preventDefault(); fpTurn((k === 'PageUp' ? 1 : -1) * fp.lens.throw / 10); }
  else if (k === 'Home' || k === 'End') { e.preventDefault(); fpTurn((k === 'End' ? 1 : -1) * fp.lens.throw); }
  else if (k === ' ' || k === 'Enter') { e.preventDefault(); if (!fp.run && !fpChal && $('#fpList').hidden) { if (!$('#fpRes').hidden) fpPick(fp.lv.id); fpStart(); } } }, true);
$('#fp').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !fp) return;
  if (b.dataset.fpd) { fpDiff = b.dataset.fpd; fpStore('previo.fpdiff', fpDiff); fpList(); return; }
  if (b.dataset.fpp) { fpPart = b.dataset.fpp; fpStore('previo.fppart', fpPart); fpList(); return; }
  if (b.dataset.fpl) return fpPick(b.dataset.fpl);
  ({ fpExit: fpClose, fpShoot: fpStart, fpReroll: () => fpPick(fp.lv.id), fpChalBtn: fpChalStart, fpChal2: fpChalStart,
    fpAgain: () => { fpPick(fp.lv.id); fpStart(); }, fpNext: () => fpPick(PICK(FP_LEVELS.filter(l => l !== fp.lv)).id), fpBack: fpList, fpLevels: fpList })[b.id]?.(); });
addEventListener('resize', () => { if (fp && fp.lv) { vsz = null; fpDraw(true); } });
$('#mcFocus').onclick = () => fpOpen();
$('#fpMenuBtn').onclick = () => { xMenu(false); fpOpen(); };

// --- after a take: the numbers behind the grade, and a graph of where focus was against where it had to be ---
function fpReport(J) { const A = J.A; if (!A) return ''; const cm = m => `${Math.round(m * 100)}cm`, row = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
  return `<div class="fp-ana">${row('목표 거리', A.zMin === A.zMax ? A.zMin.toFixed(2) + 'm' : `${A.zMin.toFixed(2)} – ${A.zMax.toFixed(2)}m`)}${J.speed ? '' : row('평균 오차', cm(J.err))}${row('마지막 오차', cm(A.finalErr))}
    ${row('초점 도달', A.reachAvg == null ? '못 잡음' : `${A.reachAvg.toFixed(2)}초${A.nSeg > 1 ? ` <small>(${A.nReach}/${A.nSeg}번)</small>` : ''}`)}${row('링 속도', A.ringAvg ? `평균 ${Math.round(A.ringAvg)}°/s · 최고 ${Math.round(A.ringMax)}°/s` : '—')}
    ${row('초점 이동', A.mAvg ? `${A.mAvg.toFixed(2)} m/s` : '—')}${row('오버슈트', `${A.over}번`)}${J.speed ? '' : row('초점 유지 / 심도 밖', `${A.hold.toFixed(1)}초 / ${A.out.toFixed(1)}초`)}
    ${J.speed ? '' : row('점수 구성', `정확 ${Math.round(J.pct * 100)} · 반응 ${Math.round(J.react * 100)} · 안정 ${Math.round(J.stab * 100)}`)}${row('판정 부위', FP_PARTS[fpPart].name)}</div>
    <canvas class="fp-graph" id="fpGraph" aria-label="포커스 이동 그래프: 가로 시간, 세로 거리"></canvas><p class="fp-legend"><i class="g-f"></i>내 초점 <i class="g-t"></i>목표 (빨강 = 흐림) <i class="g-d"></i>허용 심도</p>`; }
function fpGraph() { const cv = $('#fpGraph'); if (!cv || !fp) return; const T = (fp.lastTrace || []).filter(p => p[1] < 999); const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (!W || !H || T.length < 2) return;
  cv.width = W; cv.height = H; const ctx = cv.getContext('2d'), t1 = T[T.length - 1][0] || 1, pad = 30 * dpr;
  // vertical axis in dioptres (1/m) — the scale blur responds to — labelled in metres, far at the top
  const ds = T.flatMap(p => [p[1], p[2], p[3]]).filter(m => m > 0 && isFinite(m)), dLo = 1 / Math.max(...ds, 1) * 0.85, dHi = 1 / Math.min(...ds) * 1.1;
  const X = t => pad + (W - pad - 6 * dpr) * t / t1, Y = m => { const d = isFinite(m) && m > 0 ? 1 / m : 0; return 6 * dpr + (H - 20 * dpr) * clamp((d - dLo) / (dHi - dLo), -0.02, 1.02); };
  ctx.fillStyle = 'rgba(14,17,24,.9)'; ctx.fillRect(0, 0, W, H); ctx.font = `${9.5 * dpr}px "Pretendard Variable", sans-serif`; ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
  [0.5, 0.7, 1, 1.5, 2, 3, 5, 8, 12].filter(m => 1 / m >= dLo && 1 / m <= dHi).forEach(m => { ctx.beginPath(); ctx.moveTo(pad, Y(m)); ctx.lineTo(W, Y(m)); ctx.stroke(); ctx.fillText(m + 'm', 2 * dpr, Y(m) + 3 * dpr); });
  for (let s = 1; s < t1; s++) ctx.fillText(s + 's', X(s) - 5 * dpr, H - 3 * dpr);
  (fp.v.cues || []).slice(1).forEach(([t]) => { ctx.strokeStyle = 'rgba(255,209,102,.5)'; ctx.setLineDash([4 * dpr, 4 * dpr]); ctx.beginPath(); ctx.moveTo(X(t), 0); ctx.lineTo(X(t), H - 14 * dpr); ctx.stroke(); ctx.setLineDash([]); });
  ctx.fillStyle = 'rgba(139,156,255,.2)'; ctx.beginPath(); T.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[4]))); for (let i = T.length - 1; i >= 0; i--) ctx.lineTo(X(T[i][0]), Y(T[i][3])); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 2 * dpr; ctx.strokeStyle = '#8B9CFF'; ctx.beginPath(); T.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); ctx.stroke();
  for (let i = 1; i < T.length; i++) { ctx.strokeStyle = T[i][5] ? '#ECEFF4' : '#E5484D'; ctx.beginPath(); ctx.moveTo(X(T[i - 1][0]), Y(T[i - 1][2])); ctx.lineTo(X(T[i][0]), Y(T[i][2])); ctx.stroke(); } }
/* ---------- 촬영 계산기 (Cinematography Engine): camera & sensor, lens & optics, focus & depth, lighting & exposure ----------
   Opens with the current project's camera, lens and exposure. Edits stay in the calculator; nothing in the project changes
   until an 적용 button is pressed (each one can be undone). Maths: ENG / FOPT (02c-engine.js, 02b-focus.js). */
let eng = null;
let LIGHT_MEAS = {}; try { LIGHT_MEAS = JSON.parse(localStorage.getItem('previo.lightmeas') || '{}'); } catch (e) {}
function engLoad() { let o = {}; try { o = JSON.parse(localStorage.getItem('previo.eng') || '{}'); } catch (e) {}
  const s = cur(), k = KIT(), A = ASPECTS.find(a => a.k === state.aspect), X = expo(s);
  eng = { tab: 'cam', camB: '', asp: '2.39', aspC: 2, cmp: [], dist: 3, subjH: 1.75, frame: 'MS', fieldC: 1, prep: 'dist', coc: 'd1500', cocUm: 25, lam: 550,
    fx: 'cob300', E1: 0, d1: 1, beam: 0, out: 100, d2: 2, th: 30, r: 2, ...o,
    // the project's own values every time the calculator opens
    camA: SENSOR().id, f: s.f, pf: s.f, N: s.N, fd: +optics(s).fd.toFixed(2), pd: eng && eng.pd || 3, kit: k.id === 'free' ? (o.kit || 'masterp') : k.id,
    xN: s.N, xSh: s.shutter ?? 180, xFps: fpsNow(), xIso: X.S, xNd: s.nd ?? 0 };
  if (A && !o.asp) eng.asp = String(+A.v.toFixed(4)) === '2.39' ? '2.39' : ENG_ASP.find(([v]) => Math.abs(+v - A.v) < 0.005)?.[0] || '2.39';
  if (!eng.E1) engFixRef(); }
function engSave() { const keep = ['tab', 'camB', 'asp', 'aspC', 'cmp', 'dist', 'subjH', 'frame', 'fieldC', 'prep', 'coc', 'cocUm', 'lam', 'fx', 'E1', 'd1', 'beam', 'out', 'd2', 'th', 'r', 'src', 'kit'];
  try { localStorage.setItem('previo.eng', JSON.stringify(Object.fromEntries(keep.map(k => [k, eng[k]])))); } catch (e) {} }
// a fixture's reference reading: the user's own measurement when there is one, otherwise the app's model (on-axis, at 1 m)
function engFixRef() { const fx = FIXTURES.find(x => x.id === eng.fx), m = LIGHT_MEAS[eng.fx];
  if (m) { eng.E1 = m.E; eng.d1 = m.d; eng.src = 'meas'; return; }
  if (!fx) { eng.src = 'user'; return; }
  const b = fx.beam[0] >= 360 ? 360 : clamp(eng.beam || fx.beam[1], fx.beam[0], fx.beam[1]); eng.beam = b;
  eng.E1 = Math.round(ENG.luxFromCd(ENG.cdOfCone(fx.lm, b), 1)); eng.d1 = 1; eng.src = 'model'; }
function engOpen(tab) { engLoad(); if (tab && ENG_TABS[tab]) eng.tab = tab; const was = !$('#engModal').hidden; $('#engModal').hidden = false; engRender(); $('#engBody').scrollTop = 0;
  // a history entry, so the phone's back gesture / button closes the calculator instead of leaving the app
  if (!was) try { history.pushState({ eng: 1 }, '', location.href); } catch (e) {} }
function engClose(fromHistory) { if ($('#engModal').hidden) return; $('#engModal').hidden = true; engSave();
  if (!fromHistory && history.state && history.state.eng) try { history.back(); } catch (e) {} }
addEventListener('popstate', () => engClose(true));
// the diagrams are drawn in their own units (mm, %): their labels are sized so they read at the panel's 11px whatever the scale
function engFitLabels() { document.querySelectorAll('#engBody svg.esvg').forEach(svg => { const vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(); if (!vb || !vb.width || !r.width) return;
  const k = Math.min(r.width / vb.width, r.height / vb.height); if (k > 0) svg.style.setProperty('--lab', (11 / k).toFixed(3) + 'px'); }); }
addEventListener('resize', () => { if (!$('#engModal').hidden) engFitLabels(); });
function engRender() { requestAnimationFrame(engFitLabels); const t = eng.tab;
  $('#engTabs').innerHTML = Object.entries(ENG_TABS).map(([k, n]) => `<button role="tab" data-etab="${k}" aria-selected="${k === t}">${n}</button>`).join('');
  const kit = engKit();
  const form = {
    cam: `<div class="eform">${epk('camA', '카메라 A', engSensOpts())}${epk('camB', '카메라 B', engSensOpts(true))}${ef('f', '초점거리', 'mm', { min: 1 })}${es('asp', '화면비', ENG_ASP)}${eng.asp === 'c' ? ef('aspC', '화면비 (가로/세로)', ': 1', { min: 0.3 }) : ''}</div>`,
    lens: `<div class="eform">${epk('kit', '렌즈 시리즈', LENS_BRANDS.flatMap(b => KITS.filter(x => x.id !== 'free' && lensBrandOf(x) === b).map(x => [x.id, x.name, b])))}${epk('camA', '카메라', engSensOpts())}</div>`,
    focus: `<div class="eform">${epk('camA', '카메라', engSensOpts())}${ef('f', '초점거리', 'mm', { min: 1 })}${ef('N', `조리개 (${stopKind() === 'f' ? 'f값' : 'T값'})`, '', { min: 0.7 })}${ef('fd', '초점 거리', 'm', { min: 0.05 })}${es('coc', '착란원 (CoC)', [['d1500', '센서 대각선 ÷ 1500 (앱 기본)'], ['d1730', '센서 대각선 ÷ 1730'], ['c', '직접 입력 (µm)']])}${eng.coc === 'c' ? ef('cocUm', '착란원', 'µm', { min: 1 }) : ''}${ef('lam', '파장 (회절)', 'nm', { min: 380, max: 780 })}</div>`,
    light: `<div class="eform">${epk('fx', '조명', FIXTURES.map(x => [x.id, x.name]).concat([['user', '직접 입력 (측정값)']]))}${(() => { const fx = FIXTURES.find(x => x.id === eng.fx); return fx && fx.beam[0] < 360 && fx.beam[0] < fx.beam[1] && eng.src === 'model' ? ef('beam', `빔 각도 (${fx.beam[0]}–${fx.beam[1]}°)`, '°', { min: fx.beam[0], max: fx.beam[1] }) : ''; })()}${ef('E1', '기준 조도', 'lux')}${ef('d1', '기준 거리', 'm', { min: 0.05 })}${ef('out', '출력', '%', { min: 0, max: 100 })}${ef('d2', '바꾼 거리', 'm', { min: 0.05 })}</div>`,
  }[t];
  $('#engBody').innerHTML = form + '<div id="engOut" class="eout"></div>'; engPicks(); engOut(); }
// the form's camera, lens and light lists: picking sets the hidden select and fires its change, as the old list did
function engPicks() { document.querySelectorAll('#engBody [data-pkb]').forEach(m => { const k = m.dataset.pkb, pick = (b, id) => { const s = $(`#engBody select[data-ek="${k}"]`); s.value = id; s.dispatchEvent(new Event('change', { bubbles: true })); }, cur = () => eng[k], lab = m.parentNode.firstElementChild.textContent;
  if (k === 'kit') return pkField(k, lab, { ...pkSub(PK_LENS, x => x.id !== 'free'), cur, pick }, () => lensText(engKit()));
  if (k === 'fx') return pkField(k, lab, { ...PK_FX, cur: () => eng.fx === 'user' ? '' : eng.fx, none: '직접 입력 (측정값)', pick: (b, id) => pick(b, id || 'user') }, () => eng.fx === 'user' ? ['직접 입력', '측정값'] : [fixName(eng.fx), fxSub(eng.fx)]);
  pkField(k, lab, { ...PK_CAM, cur, pick, none: k === 'camB' ? '비교 안 함' : '' }, () => eng[k] ? camText(engSensor(eng[k])) : ['비교 안 함', '']); }); }
function engOut() { const o = $('#engOut'); if (!o) return; o.innerHTML = ({ cam: engCamOut, lens: engLensOut, focus: engFocusOut, light: engLightOut })[eng.tab](); engFolds(o); engSave(); }
// on phones the first result box stays open and the rest start folded; a tap on a box title opens or folds it
function engFolds(o) { const small = phone.matches;
  o.querySelectorAll('.ebox').forEach((b, i) => { const h = b.querySelector('h4'); if (!h) return; const key = eng.tab + ':' + h.textContent.trim().slice(0, 24);
    const open = key in engFold ? engFold[key] : !(small && (i > 0 || o.firstElementChild !== b));
    b.classList.add('fold'); b.classList.toggle('shut', !open); h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', open); h.dataset.fold = key; }); }
/* ---- camera & sensor ---- */
function engCamInfo(S) { const f = +eng.f, r = SENSOR_RES[S.id], x = ENG.extract(S.w, S.h, engAsp());
  return { S, r, p: r ? ENG.pitchUm(S.w, r[0]) : NaN, v: ENG.fov(S.w, S.h, f), x, vx: ENG.fov(x.w, x.h, f) }; }
function engCamOut() { const A = engCamInfo(engSensor(eng.camA)), B = eng.camB ? engCamInfo(engSensor(eng.camB)) : null, f = +eng.f, cols = B ? [A, B] : [A];
  const tr = (lab, fn) => `<tr><th>${lab}</th>${cols.map(c => `<td>${fn(c)}</td>`).join('')}</tr>`, aspN = (ENG_ASP.find(a => a[0] === eng.asp) || [0, engNum(engAsp(), 2) + ':1'])[1];
  const tab = `<table class="etab"><thead><tr><th></th>${cols.map((c, i) => `<th><i class="ekey k${i}"></i>${esc(c.S.name)}</th>`).join('')}</tr></thead><tbody>
    ${tr('기록 모드', c => esc(c.S.mode))}${tr('기록 영역', c => `${engNum(c.S.w)} × ${engNum(c.S.h)} mm`)}${tr('대각선', c => `${engNum(ENG.diagMm(c.S.w, c.S.h))} mm`)}
    ${tr('크롭 (36×24 대비)', c => `${engNum(ENG.crop(c.S.w, c.S.h))}×`)}${tr('해상도', c => c.r ? `${c.r[0]} × ${c.r[1]}` : '<small>미입력</small>')}${tr('픽셀 피치', c => isFinite(c.p) ? `${engNum(c.p)} µm` : '—')}
    ${tr(`화각 ${f}mm (가로 / 세로 / 대각)`, c => `${engNum(c.v.h, 1)}° / ${engNum(c.v.v, 1)}° / ${engNum(c.v.d, 1)}°`)}
    ${tr(`${aspN} 사용 영역`, c => `${engNum(c.x.w)} × ${engNum(c.x.h)} mm <small>센서의 ${Math.round(c.x.w * c.x.h / (c.S.w * c.S.h) * 100)}%</small>`)}
    ${tr(`${aspN} 화각 (가로 / 세로)`, c => `${engNum(c.vx.h, 1)}° / ${engNum(c.vx.v, 1)}°`)}</tbody></table>`;
  const same = B ? `<div class="ebox"><h4>B에서 A의 ${f}mm와 같은 화각</h4>${er('같은 가로 화각 (' + aspN + ')', `${engNum(ENG.sameView(f, A.x.w, B.x.w), 1)} mm`)}${er('같은 대각 화각 (기록 영역)', `${engNum(ENG.sameView(f, ENG.diagMm(A.S.w, A.S.h), ENG.diagMm(B.S.w, B.S.h)), 1)} mm`)}</div>` : '';
  // sensors to scale, centred: 36×24 reference dashed, A and B outlined, the delivery frame inside A shaded
  const W = Math.max(36, A.S.w, B ? B.S.w : 0) + 6, H = Math.max(24, A.S.h, B ? B.S.h : 0) + 6, rc = (w, h, cls) => `<rect class="${cls}" x="${(W - w) / 2}" y="${(H - h) / 2}" width="${w}" height="${h}"/>`;
  const svg = `<svg class="esvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="센서 크기 비교 (실제 비율)">${rc(36, 24, 'ff')}${rc(A.x.w, A.x.h, 'asp')}${rc(A.S.w, A.S.h, 'k0')}${B ? rc(B.S.w, B.S.h, 'k1') : ''}
    <text x="${W / 2}" y="${H - 1}" class="lab">점선: 36×24 · 채운 영역: A의 ${aspN}</text></svg>`;
  const ak = ASPECTS.find(a => Math.abs(a.v - engAsp()) < 0.005 && a.v >= 1);
  return `${svg}${tab}${same}
    <div class="eacts">${engAct('applyCam', 'A 카메라를 프로젝트에 적용', true)}${engAct('applyF', `${f}mm를 이 샷에 적용`)}${ak ? engAct('applyAsp', `${ak.k} 화면비 적용`) : ''}</div>`; }
function lensPhysNote(k) { const d = LENS_PHYS[k.id]; if (k.id === 'free') return '';
  if (!d) return '';
  const one = d.f.z || d.f.all, p = one ? { kg: one[0], mm: one[1] } : null;
  return `<p class="enote ephys"><b>마운트</b> ${esc(d.m)}${p ? ` · <b>무게</b> ${physCell(p, 'kg')} · <b>길이</b> ${physCell(p, 'mm')}${d.f.all ? ' (세트 공통)' : ''}` : ''}</p>`; }
function engLensOut() { const k = engKit(), S = engSensor(eng.camA), fs = k.type === 'prime' ? k.f : k.type === 'zoom' ? [...new Set([k.range[0], 24, 35, 50, 85, 135, 200, k.range[1]].filter(f => f >= k.range[0] && f <= k.range[1]))].sort((a, b) => a - b) : [k.f || 50], diag = ENG.diagMm(S.w, S.h);
  if (!eng.cmp.length || eng.cmp.some(f => !fs.includes(f))) eng.cmp = [fs[0], fs[Math.floor(fs.length / 2)], fs[fs.length - 1]].filter((v, i, a) => a.indexOf(v) === i);
  const ph = LENS_PHYS[k.id], perLens = !!(ph && !ph.f.z && !ph.f.all);
  const rows = fs.map(f => { const L = lensSpec(k, f); return `<tr><td>${f}mm</td><td>${stopTxt(maxT(k, f), k)}</td><td>${engNum(L.mod)} m ${L.modKnown ? bdg('meas', '제조사') : bdg('est', '추정')}</td><td>${Math.round(L.throw)}° ${L.throwKnown ? bdg('meas', '공칭') : bdg('est', '기본값')}</td><td>${engNum(FOPT.fovDeg(S.w, f), 1)}°</td>${perLens ? `<td>${physCell(lensPhys(k, f), 'kg')}</td><td>${physCell(lensPhys(k, f), 'mm')}</td>` : ''}</tr>`; }).join('');
  const cov = k.circle ? (k.circle >= diag - 0.05 ? `이미지 서클 ${k.circle}mm (공칭) ≥ 센서 대각선 ${engNum(diag, 1)}mm — 덮어요` : `<b class="warn">이미지 서클 ${k.circle}mm (공칭) &lt; 센서 대각선 ${engNum(diag, 1)}mm — 모서리가 어두워질 수 있어요</b>`) : '';
  const db = `<div class="ebox"><h4>${esc(k.name)} <small>${k.cover || ''}${k.sq > 1 ? ` · ${k.sq}× 아나모픽` : ''}</small></h4><p class="enote">${cov}</p>
    <div class="escroll"><table class="etab"><thead><tr><th>초점거리</th><th>최대</th><th>최소 초점</th><th>링 회전</th><th>가로 화각</th>${perLens ? '<th>무게</th><th>길이</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
    ${lensPhysNote(k)}</div>`;
  // the same camera position, different lenses: the frame each one sees around a 1.75 m person
  const d = Math.max(0.3, +eng.dist), fr = eng.cmp.map(f => ({ f, w: ENG.fieldM(S.w, f, d), h: ENG.fieldM(S.h, f, d) })), Wm = Math.min(14, Math.max(2.2, ...fr.map(x => x.w)) * 1.06), Hm = Wm * 0.62;
  const cx = Wm / 2, cy = 1.3, y0 = cy + Hm / 2, R = x => x.toFixed(3);
  const person = `<g class="who" transform="translate(${R(cx)} ${R(y0)}) scale(1 -1)"><circle cx="0" cy="${1.75 * 0.935}" r="0.115"/><path d="M-0.2 1.45 L0.2 1.45 L0.16 0.85 L-0.16 0.85Z M-0.15 0.88 L-0.05 0 L0.05 0 L0.15 0.88Z"/></g>`;
  const frames = fr.map((x, i) => `<rect class="k${i}" x="${R(cx - x.w / 2)}" y="${R(y0 - cy - x.h / 2)}" width="${R(x.w)}" height="${R(x.h)}"/><text class="lab k${i}" x="${R(cx - x.w / 2 + 0.05)}" y="${R(y0 - cy - x.h / 2 + 0.22)}" style="font-size:${R(Wm / 34)}px">${x.f}mm</text>`).join('');
  const cmp = `<div class="ebox"><h4>같은 자리, 렌즈만 바꾸면</h4><div class="chips echips">${fs.map(f => `<button data-cmpf="${f}" aria-pressed="${eng.cmp.includes(f)}">${f}</button>`).join('')}</div>
    <div class="eform">${ef('dist', '카메라 – 인물 거리', 'm', { min: 0.3 })}</div>
    <svg class="esvg cmp" viewBox="0 0 ${R(Wm)} ${R(Hm)}" role="img" aria-label="렌즈별 화면 범위">${person}${frames}<line class="floor" x1="0" x2="${R(Wm)}" y1="${R(y0)}" y2="${R(y0)}"/></svg>
    <table class="etab"><thead><tr><th></th><th>가로 화각</th><th>${d}m에서 화면 폭 × 높이</th></tr></thead><tbody>${fr.map((x, i) => `<tr><th><i class="ekey k${i}"></i>${x.f}mm</th><td>${engNum(FOPT.fovDeg(S.w, x.f), 1)}°</td><td>${engNum(x.w)} × ${engNum(x.h)} m</td></tr>`).join('')}</tbody></table></div>`;
  // lens prep: framing → focal length or distance
  const Hf = eng.frame === 'c' ? Math.max(0.05, +eng.fieldC) : ENG_FRAMES[eng.frame][1] * (+eng.subjH || 1.75) / 1.75, X = ENG.extract(S.w, S.h, engAsp());
  let res = '';
  if (eng.prep === 'dist') { const f = ENG.focalFor(X.h, Hf, +eng.pd), fk = kitF(f, k), fh = ENG.fieldM(X.h, fk, +eng.pd);
    res = er('필요한 초점거리', `${engNum(f, 1)} mm`) + er(`${esc(k.name.replace(/ \(.*\)/, ''))}에서 가장 가까운 것`, `${roundF(fk)} mm`, `그 렌즈로는 화면 높이 ${engNum(fh)} m`) + er('가로 · 세로 화각', `${engNum(FOPT.fovDeg(X.w, f), 1)}° · ${engNum(FOPT.fovDeg(X.h, f), 1)}°`); eng._prepF = fk; }
  else { const dd = ENG.distFor(X.h, +eng.pf, Hf); res = er('필요한 촬영 거리', engM(dd)) + er('가로 · 세로 화각', `${engNum(FOPT.fovDeg(X.w, +eng.pf), 1)}° · ${engNum(FOPT.fovDeg(X.h, +eng.pf), 1)}°`) + (dd < lensSpec(k, kitF(+eng.pf, k)).mod ? er('주의', '최소 초점보다 가까워요') : ''); eng._prepF = +eng.pf; }
  const prep = `<div class="ebox"><h4>렌즈 준비</h4><div class="eform">${es('prep', '구할 값', [['dist', '거리를 정하고 → 초점거리'], ['focal', '초점거리를 정하고 → 거리']])}${es('frame', '프레이밍', Object.entries(ENG_FRAMES).map(([v, x]) => [v, x[0]]))}${eng.frame === 'c' ? ef('fieldC', '화면 높이', 'm', { min: 0.05 }) : ef('subjH', '인물 키', 'm', { min: 0.3 })}${eng.prep === 'dist' ? ef('pd', '촬영 거리', 'm', { min: 0.2 }) : ef('pf', '초점거리', 'mm', { min: 1 })}</div>
    ${er('화면 높이 (목표)', `${engNum(Hf)} m`, eng.frame === 'c' ? '' : `인물 키의 ${Math.round((+eng.subjH || 1.75) / Hf * 100)}%가 화면 높이`)}${res}
    <div class="eacts">${engAct('applyPrep', `${roundF(eng._prepF)}mm를 이 샷에 적용`, true)}</div></div>`;
  return db + cmp + prep; }
/* ---- focus & depth ---- */
function engCoc(S) { const dg = ENG.diagMm(S.w, S.h); return eng.coc === 'c' ? Math.max(0.001, +eng.cocUm / 1000) : dg / (eng.coc === 'd1730' ? 1730 : 1500); }
function engFocusOut() { const S = engSensor(eng.camA), f = +eng.f, N = +eng.N, Nf = fNum(N), s = Math.max(+eng.fd, f / 1000 * 1.01), c = engCoc(S), D = FOPT.dofMm(f, Nf, c, s * 1000);
  const near = D.near / 1000, far = D.far / 1000, H = D.H / 1000, r = SENSOR_RES[S.id], p = r ? ENG.pitchUm(S.w, r[0]) : NaN, airy = FOPT.airyMm(Nf, +eng.lam) * 1000, k = KIT();
  // a log-distance bar, 0.3 m to 100 m
  const lx = m => 4 + 92 * clamp(Math.log(Math.max(0.3, Math.min(100, m)) / 0.3) / Math.log(100 / 0.3), 0, 1);
  const ticks = [0.5, 1, 2, 3, 5, 10, 20, 50].map(m => `<line class="tk" x1="${lx(m)}" x2="${lx(m)}" y1="13" y2="15"/><text class="lab" x="${lx(m)}" y="19">${m}</text>`).join('');
  const bar = `<svg class="esvg dof" viewBox="0 0 100 21" role="img" aria-label="피사계 심도 (로그 거리 축)"><rect class="axis" x="4" y="7" width="92" height="6"/><rect class="sharp" x="${lx(near)}" y="7" width="${Math.max(0.4, lx(far) - lx(near))}" height="6"/>
    <line class="fdl" x1="${lx(s)}" x2="${lx(s)}" y1="4" y2="15"/><text class="lab" x="${lx(s)}" y="3.4">초점</text>${H < 100 ? `<line class="hy" x1="${lx(H)}" x2="${lx(H)}" y1="6" y2="14"/>` : ''}${ticks}</svg>`;
  return `${bar}<div class="egrid">${er('가까운 한계 (Near)', engM(near))}${er('먼 한계 (Far)', engM(far))}${er('전체 심도', isFinite(far) ? engM(far - near) : '∞')}
    ${er('초점 앞 / 뒤', `${engNum((s - near) * 100, 1)} cm / ${isFinite(far) ? engNum((far - s) * 100, 1) + ' cm' : '∞'}`)}${er('과초점 거리', engM(H), `여기에 맞추면 ${engNum(H / 2)} m부터 ∞까지`)}
    ${er('착란원', `${engNum(c * 1000, 1)} µm`, eng.coc === 'c' ? '직접 입력' : `대각선 ${engNum(ENG.diagMm(S.w, S.h), 1)}mm ÷ ${eng.coc === 'd1730' ? 1730 : 1500}`)}
    ${er('배율', `1 : ${engNum(-1 / FOPT.magnification(f, s * 1000), 1)}`)}</div>
    <div class="ebox"><h4>회절 참고</h4>${er(`에어리 디스크 (${eng.lam}nm, f/${+Nf.toFixed(1)})`, `${engNum(airy, 2)} µm`, '')}${isFinite(p) ? er('픽셀 피치', `${engNum(p)} µm`, `에어리 디스크 = 픽셀 ${engNum(airy / p, 1)}개`) + er('회절이 보이기 시작 (경험칙: 픽셀 2개)', `f/${engNum(ENG.diffN(p, 2, +eng.lam), 1)} 부근`) : er('픽셀 피치', '—', '이 카메라는 해상도가 미입력이라 계산하지 않아요')}
    </div>
    
    <div class="eacts">${engAct('applyFocus', `이 샷에 적용 (${roundF(kitF(f))}mm · ${stopTxt(Math.max(N, maxT(k, kitF(f))), k)} · MF ${engNum(s)} m)`, true)}${engAct('fromShot', '현재 샷 값 다시 불러오기')}</div>`; }
/* ---- lighting & exposure ---- */
// each light's direct contribution at the subject's face toward the camera (the app's point-source model), and the rest (sun, sky, bounce)
function engLightParts(s) { const k = afKey(s), sb = s[k]; if (!sb) return null; const L = lightCtx(s), P = { x: sb.x, y: headY(s, sb), z: sb.z }, n = norm(sub3({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, P)), Q = add(P, n, HEAD_R);
  const parts = L.lights.map(li => { const dv = sub3(li.P, Q), d = Math.hypot(dv.x, dv.y, dv.z), th = Math.acos(clamp(dot(n, { x: dv.x / d, y: dv.y / d, z: dv.z / d }), -1, 1)) / DEG;
    return { name: lightLabel(li.l), K: li.K, d, th, E: lux(irr({ ...L, lights: [li], env: { ...L.env, sun: 0, sky: 0 }, Eind: 0 }, Q, n, 'fig' + k)) }; });
  const all = lux(irr(L, Q, n, 'fig' + k)), S = ENG.sum(parts.map(p => p.E)); return { k, parts, S, all, rest: Math.max(0, all - S.total), X: L.X }; }
function engLightOut() { const fx = FIXTURES.find(x => x.id === eng.fx), E1 = +eng.E1, d1 = +eng.d1, out = clamp(+eng.out, 0, 100) / 100, d2 = +eng.d2, E2 = ENG.luxAt(E1, d1, d2, out);
  const srcB = eng.src === 'meas' ? bdg('meas', '내 측정값') : eng.src === 'model' ? bdg('est', '앱 모델 추정') : bdg('user', '직접 입력');
  const dists = [0.5, 1, 1.5, 2, 3, 4, 6, 8].map(d => { const e = ENG.luxAt(E1, d1, d, out); return `<tr><td>${d} m</td><td>${engNum(e, 0)}</td><td>${engNum(ENG.fcOfLux(e), 1)}</td><td>${engNum(ENG.stops(E1, e), 2)}</td></tr>`; }).join('');
  const inv = `<div class="ebox"><h4>거리와 조도 ${srcB}</h4>${fx && eng.src === 'model' ? `` : ''}
    <div class="egrid">${er(`${d2} m에서 예상 조도`, `${engNum(E2, 0)} lux`, `${engNum(ENG.fcOfLux(E2), 1)} fc`)}${er('기준 대비 노출', `${engNum(ENG.stops(E1, E2), 2)} 스톱`, '')}
    ${er(`${d2} m에서 기준 ${engNum(E1, 0)} lux 유지에 필요한 출력`, (() => { const r = ENG.outFor(E1, d1, d2, E1); return r > 1 ? `<b class="warn">${Math.round(r * 100)}% — 불가</b>` : `${Math.round(r * 100)}%`; })())}</div>
    <div class="escroll"><table class="etab"><thead><tr><th>거리</th><th>lux</th><th>fc</th><th>스톱</th></tr></thead><tbody>${dists}</tbody></table></div>
    <div class="eacts">${fx ? engAct('saveMeas', '기준 조도를 이 조명의 내 측정값으로 저장') : ''}${LIGHT_MEAS[eng.fx] ? engAct('clearMeas', '측정값 지우기') : ''}</div></div>`;
  // angle of incidence
  const I = ENG.cdFromLux(E1 * out, d1), th = clamp(+eng.th, 0, 90), r = Math.max(0.05, +eng.r), Ei = ENG.luxFromCd(I, r, th), a = th * DEG;
  const fig = `<svg class="esvg inc" viewBox="0 0 60 30" role="img" aria-label="입사각 그림"><line class="floor" x1="6" x2="54" y1="26" y2="26"/><line class="nrm" x1="30" x2="30" y1="26" y2="6"/><line class="ray" x1="${30 + Math.sin(a) * 20}" y1="${26 - Math.cos(a) * 20}" x2="30" y2="26"/><circle class="src" cx="${30 + Math.sin(a) * 20}" cy="${26 - Math.cos(a) * 20}" r="1.6"/><text class="lab" x="33" y="12">θ ${Math.round(th)}°</text></svg>`;
  const inc = `<div class="ebox"><h4>입사각</h4><div class="eform">${ef('th', '입사각 θ (표면 법선과)', '°', { min: 0, max: 90 })}${ef('r', '광원 – 표면 거리', 'm', { min: 0.05 })}</div>${fig}
    <div class="egrid">${er('광도 I (기준값에서)', `${engNum(I, 0)} cd`, '')}${er('표면 조도', `${engNum(Ei, 0)} lux`, `${engNum(ENG.fcOfLux(Ei), 1)} fc · 정면의 ${Math.round(Math.cos(a) * 100)}%`)}${er('정면 대비', `${engNum(ENG.stops(ENG.luxFromCd(I, r, 0), Ei), 2)} 스톱`)}</div></div>`;
  // several lights in the current shot
  const P = engLightParts(cur()), X = expo(cur());
  const multi = !P ? '' : `<div class="ebox"><h4>이 샷의 조명 합산 — 인물 ${P.k} 얼굴 (카메라 쪽) ${bdg('est', '앱 모델 추정')}</h4>${P.parts.length ? `<div class="escroll"><table class="etab"><thead><tr><th>조명</th><th>거리</th><th>입사각</th><th>lux</th><th>비율</th></tr></thead><tbody>${P.parts.map((p, i) => `<tr><td>${esc(p.name)} <small>${p.K}K</small></td><td>${engNum(p.d)} m</td><td>${Math.round(p.th)}°</td><td>${engNum(p.E, 0)}</td><td>${Math.round(P.S.share[i] * 100)}%</td></tr>`).join('')}</tbody></table></div>` : ''}
    <div class="egrid">${er('조명 합 (E₁ + E₂ + …)', `${engNum(P.S.total, 0)} lux`, `${engNum(ENG.fcOfLux(P.S.total), 1)} fc`)}${er('해 · 하늘 · 반사광', `${engNum(P.rest, 0)} lux`)}${er('얼굴이 받는 전체', `${engNum(P.all, 0)} lux`)}</div>
    </div>`;
  // exposure
  const tA = X.t, need = ENG.luxForF(tNum(cur().N), tA, X.S) * Math.pow(2, cur().nd ?? 0), B = { N: +eng.xN, t: ENG.shutterS(+eng.xSh, +eng.xFps), iso: +eng.xIso, nd: +eng.xNd };
  const xs = `<div class="ebox"><h4>노출 스톱 계산</h4><div class="egrid">${er('이 샷 설정', `${stopTxt(cur().N)} · 1/${Math.round(1 / tA)}초 · ISO ${X.S}${cur().nd ? ` · ND ${(cur().nd * 0.3).toFixed(1)}` : ''}`)}
      ${er('18% 회색이 적정 노출이 되는 입사광', `${engNum(need, 0)} lux`, `${engNum(ENG.fcOfLux(need), 1)} fc`)}${P ? er('얼굴 (모델) 대비', `${engNum(ENG.stops(need, P.all), 2)} 스톱`) : ''}</div>
    <div class="eform">${ef('xN', '바꿀 조리개', '', { min: 0.7 })}${ef('xSh', '셔터 각도', '°', { min: 1, max: 360 })}${ef('xFps', '프레임레이트', 'fps', { min: 1 })}${ef('xIso', 'ISO', '', { min: 25 })}${ef('xNd', 'ND (스톱)', '', { min: 0 })}</div>
    ${er('이 샷 → 바꾼 설정', `${engNum(ENG.expoStops({ N: tNum(cur().N), t: tA, iso: X.S, nd: cur().nd ?? 0 }, { ...B, N: tNum(B.N) }), 2)} 스톱`, '')}
    ${er('바꾼 설정의 적정 입사광', `${engNum(ENG.luxForF(tNum(B.N), B.t, B.iso) * Math.pow(2, B.nd), 0)} lux`)}</div>`;
  return inv + inc + multi + xs + ''; }
/* ---- events ---- */
$('#engModal').addEventListener('input', e => { const t = e.target, k = t.dataset && t.dataset.ek; if (!k || t.tagName === 'SELECT') return; const v = parseFloat(t.value); if (!isFinite(v)) return;
  eng[k] = v; if (k === 'E1' || k === 'd1') eng.src = 'user'; if (k === 'beam') engFixRef(); engOut(); });
$('#engModal').addEventListener('change', e => { const t = e.target, k = t.dataset && t.dataset.ek; if (!k || t.tagName !== 'SELECT') return; eng[k] = t.value;
  if (k === 'fx') { eng.beam = 0; engFixRef(); } engRender(); });
$('#engModal').addEventListener('keydown', e => { const h = e.target.closest && e.target.closest('h4[data-fold]'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); h.click(); } });
$('#engModal').addEventListener('click', e => { const h = e.target.closest('h4[data-fold]'); if (h) { const b = h.closest('.ebox'), open = b.classList.contains('shut'); b.classList.toggle('shut', !open); h.setAttribute('aria-expanded', open); engFold[h.dataset.fold] = open; return; }
  if (e.target.id === 'engModal') return engClose(); const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.id === 'engClose' || b.id === 'engBack') return engClose();
  if (d.etab) { eng.tab = d.etab; engRender(); $('#engBody').scrollTop = 0; return; }
  if (d.cmpf) { const f = +d.cmpf, i = eng.cmp.indexOf(f); if (i >= 0) { if (eng.cmp.length > 1) eng.cmp.splice(i, 1); } else { eng.cmp.push(f); if (eng.cmp.length > 3) eng.cmp.shift(); } eng.cmp.sort((a, b) => a - b); return engOut(); }
  const s = cur(), done = m => { toast(m, { label: '되돌리기', action: undo }); engLoad(); engRender(); };
  ({ applyCam: () => { const S = SENSORS.find(x => x.id === eng.camA); if (S) { setSel($('#camBrand'), S.b); setSel($('#sensorSel'), S.id); } engLoad(); engRender(); },
    applyF: () => { s.f = roundF(kitF(+eng.f)); s.N = Math.max(s.N, maxT(KIT(), s.f)); changed(true, true); done(`이 샷을 ${s.f}mm로 바꿨어요`); },
    applyAsp: () => { const a = ASPECTS.find(x => Math.abs(x.v - engAsp()) < 0.005); if (!a) return; state.aspect = a.k; vsz = null; changed(true, true); done(`화면비를 ${a.k}로 바꿨어요`); },
    applyPrep: () => { s.f = roundF(kitF(eng._prepF)); s.N = Math.max(s.N, maxT(KIT(), s.f)); changed(true, true); done(`이 샷을 ${s.f}mm로 바꿨어요`); },
    applyFocus: () => { s.f = roundF(kitF(+eng.f)); s.N = Math.max(+eng.N, maxT(KIT(), s.f)); s.focus = 'M'; s.fd = +(+eng.fd).toFixed(2); changed(true, true); done(`${s.f}mm · ${stopTxt(s.N)} · 초점 ${s.fd}m로 맞췄어요`); },
    fromShot: () => { engLoad(); engRender(); },
    saveMeas: () => { LIGHT_MEAS[eng.fx] = { E: +eng.E1, d: +eng.d1 }; try { localStorage.setItem('previo.lightmeas', JSON.stringify(LIGHT_MEAS)); } catch (x) {} eng.src = 'meas'; toast('이 조명의 측정값으로 저장했어요 (이 기기)'); engRender(); },
    clearMeas: () => { delete LIGHT_MEAS[eng.fx]; try { localStorage.setItem('previo.lightmeas', JSON.stringify(LIGHT_MEAS)); } catch (x) {} engFixRef(); engRender(); } })[d.eact]?.(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#engModal').hidden && !pkFieldOpen()) { e.stopPropagation(); engClose(); } }, true);
document.addEventListener('click', e => { const b = e.target.closest('[data-engtab]'); if (!b) return; if (b.closest('#xMenu')) xMenu(false); engOpen(b.dataset.engtab); });
/* ---------- app shell (2026-11-13 redesign): save status, phone navigation (five panel tabs; 보드 on the top bar), inspector tabs,
   full-screen viewport, resizable inspector. Everything here presses or wraps the app's existing controls; no feature
   logic lives here, so every route to a tool that existed before still works. ---------- */
{ const put = store.put.bind(store);
  store.put = (...a) => put(...a).then(r => { if (a[0] === projId) saveState('저장됨 ' + shellHM(new Date()), 'ok'); return r; }, e => { saveState('저장 실패', 'bad'); throw e; }); }
{ const save0 = save; save = function () { if (projId) saveState('저장 중…'); return save0.apply(this, arguments); }; }
function syncSaveState() { if (sharedView) saveState('저장 전 · 공유받은 프로젝트', 'bad'); else if (!projId) saveState(''); else if (!/저장/.test($('#saveState').textContent)) saveState('저장됨', 'ok'); }
{ const sync0 = syncShared; syncShared = function () { const r = sync0.apply(this, arguments); syncSaveState(); return r; }; }
// storyboard tab mirrors the board/edit switch in the header
function syncNav() { $('#navBoard').setAttribute('aria-pressed', view === 'board'); $('#topBoard').setAttribute('aria-pressed', view === 'board');
  document.querySelectorAll('#dTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dpane === pane)); }
{ const sv0 = setView; setView = function (v) { const r = sv0.apply(this, arguments); syncNav(); return r; }; }
{ const op0 = openPane; openPane = function (p) { const r = op0.apply(this, arguments); syncNav(); return r; }; }
$('#navBoard').onclick = () => setView(view === 'board' ? 'edit' : 'board');
 syncPhTop(); phone.addEventListener('change', syncPhTop);
$('#topShot').onclick = () => { if (view === 'board') setView('edit'); openPane(pane === 'shot' ? null : 'shot'); };
$('#topBoard').onclick = () => $('#navBoard').click();
// a tool tab pressed while the storyboard is showing goes back to the set first
$('#rail').addEventListener('click', e => { if (view === 'board' && e.target.closest('button[data-pane]')) setView('edit'); }, true);
$('#dTabs').addEventListener('click', e => { const b = e.target.closest('[data-dpane]'); if (b && b.dataset.dpane !== pane) openPane(b.dataset.dpane); });
// numbers in the panels can be typed: tapping a slider's value (or the big lens value) puts a number field in its place.
// Enter or leaving the field applies it through the slider itself (clamped to its range), Esc cancels, an empty field changes nothing.
// a typed or shown number: the true minus (U+2212) reads as '-', a stop's T / f in front is dropped
const numTxt = t => String(t || '').trim().replace(/\u2212/g, '-').replace(/^[Tf]\s*/, '');
function numRange(out) { if (out.id === 'fOut') return $('#fRange'); if (out.id === 'fdOut') return $('#fdRange'); if (out.id === 'nOut') return $('#nRange');
  const r = out.previousElementSibling; if (!r || !r.matches('input[type=range]')) return null;
  // only a number that IS the slider's value (maybe with a unit: 40%, 12°): stops and clock times show something else
  const t = numTxt(out.textContent); if (!/^-?\d+(\.\d+)?\s*(mm|m|°|%|K|초|cm)?$/.test(t)) return null; return Math.abs(parseFloat(t) - +r.value) <= Math.max(0.51, +r.step || 1) ? r : null; }
function numEdit(out) { const r = numRange(out); if (!r || r.disabled || out.nextElementSibling && out.nextElementSibling.classList.contains('numedit')) return; const isF = out.id === 'fOut', isD = out.id === 'fdOut', isN = out.id === 'nOut';
  const v0 = isF ? cur().f : isD ? cur().fd : isN ? cur().N : parseFloat(numTxt(out.textContent).replace(/[^\d.\-]/g, '')), inp = document.createElement('input');
  const neg = +r.min < 0 && !isF && !isD && !isN; // iPhone's decimal pad has no minus key
  inp.type = neg || isD ? 'text' : 'number'; inp.inputMode = neg ? 'text' : 'decimal'; if (neg) inp.pattern = '-?[0-9.]*'; inp.className = 'numedit'; inp.step = 'any'; inp.enterKeyHint = 'done';
  if (isD && v0 >= 999) inp.value = '∞'; else if (isFinite(v0)) inp.value = String(+v0.toFixed(2)); const first = inp.value;
  inp.setAttribute('aria-label', (r.getAttribute('aria-label') || '값') + ' 직접 입력'); out.style.display = 'none'; out.after(inp); inp.focus(); inp.select();
  const keep = () => { if (!inp.isConnected) { if (window.visualViewport) visualViewport.removeEventListener('resize', keep); return; } try { inp.scrollIntoView({ block: 'nearest' }); } catch (e) {} }; keep(); if (window.visualViewport) visualViewport.addEventListener('resize', keep);
  let done = false; const end = apply => { if (done) return; done = true; if (window.visualViewport) visualViewport.removeEventListener('resize', keep); const t = inp.value.trim(), v = parseFloat(t); inp.remove(); out.style.display = '';
    const inf = isD && /^(∞|inf)/i.test(t), w = inf ? 999 : parseFloat(numTxt(t)); if (!apply || t === '' || t === first || !isFinite(w)) return;
    if (isF) lensView(); // the lens slider switches the view first, which re-syncs the slider: do that before the new value goes in
    if (isN) { const st = stopsFor(cur()); let bi = 0; for (let i = 0; i <= +r.max; i++) if (Math.abs(Math.log(nAtThird(st, i) / w)) < Math.abs(Math.log(nAtThird(st, bi) / w))) bi = i; r.value = bi; } // the nearest stop
    else if (isD) { const P = curProf(); r.value = clamp(Math.round((1 - RING.angle(P, Math.max(0.01, w)) / P.throw) * 1000), 0, 1000); }
    else r.value = isF ? f2r(clamp(w, r2f(+r.min), r2f(+r.max))) : clamp(w, +r.min, +r.max); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); end(true); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(false); } else return;
    if (out.isConnected && out.tabIndex === 0) out.focus(); }); // a keyboard user lands back on the value they typed
  inp.addEventListener('blur', () => end(true)); }
// C2 steppers (shot length, actor height) type their value too: the number between − and + opens a field
function c2Of(o) { if (!o) return null;
  if (o.id === 'durOut') return { name: '샷 길이', unit: '초', min: 1, max: 120, get: () => cur().dur, set: v => { cur().dur = v; changed(true); } };
  if (CALL_C2[o.id]) { const c = CALL_C2[o.id], el = $('#' + c.id); return { name: c.name, unit: '분', min: +el.min, max: +el.max, get: () => +el.value, set: v => callSet(c.id, v) }; }
  if (o.id === 'scF') { const fl = scFocals(); return { name: '초점거리', unit: 'mm', dec: 1, min: fl[0], max: fl[fl.length - 1], get: () => sc.f, set: v => { scSetF(v); if (Math.abs(sc.f - v) > 0.5) toast(`이 렌즈에서 가장 가까운 ${scFmtF(sc.f)}로 맞췄어요`); } }; }
  const card = o.closest('.hstep') && o.closest('.castcard'); if (!card) return null; const k = card.dataset.k;
  return { name: '키', unit: 'cm', min: 90, max: 220, get: () => castHeight(k), set: v => { (state.cast[k] = state.cast[k] || { ...CAST0[k] }).height = v; changed(true, true); } }; }
function c2Edit(o) { const c = c2Of(o); if (!c || o.style.display === 'none') return; const inp = document.createElement('input');
  inp.type = 'number'; inp.inputMode = c.dec ? 'decimal' : 'numeric'; inp.className = 'numedit c2edit'; inp.min = c.min; inp.max = c.max; inp.step = c.dec ? 'any' : 1; inp.value = c.get(); inp.enterKeyHint = 'done';
  inp.setAttribute('aria-label', `${c.name} 직접 입력, ${c.min}~${c.max}${c.unit}`); o.style.display = 'none'; o.after(inp); inp.focus(); inp.select();
  let done = false; const end = ok => { if (done) return; done = true; const v0 = parseFloat(numTxt(inp.value)), v = c.dec ? +v0.toFixed(c.dec) : Math.round(v0);
    inp.remove(); o.style.display = ''; if (ok && Number.isFinite(v)) { const n = clamp(v, c.min, c.max); if (n !== v) toast(`${c.name}는 ${c.min}~${c.max}${c.unit} 사이예요`); if (n !== c.get()) c.set(n); }
    const back = o.isConnected ? o : null; if (back) back.focus(); };
  inp.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); end(true); } else if (e.key === 'Escape') { e.preventDefault(); end(false); } });
  inp.addEventListener('blur', () => end(true)); }
// the panels, the scout's tools and the call sheet's form
const VAL_ROOTS = '#drawer, .sc-tool, .cform';
document.querySelectorAll(VAL_ROOTS).forEach(root => root.addEventListener('click', e => { const o = e.target.closest('output'); if (o && numRange(o)) numEdit(o); else if (o && c2Of(o)) c2Edit(o); }));
// the same values are reached by keyboard: a value that can be typed is a focusable button-like output (Enter or Space opens the field).
// The panels redraw their rows often, so the marks are put back after every change in the drawer (once per frame).
{ let q = 0; const mark = () => { q = 0; document.querySelectorAll('#drawer output, .sc-tool output, .cform output').forEach(o => { // a shown minus is the true minus sign (U+2212), as in −45°
      if (/^-\d/.test(o.textContent)) o.textContent = '\u2212' + o.textContent.slice(1); const ok = !!numRange(o), c2 = !ok && c2Of(o);
      if (c2) { if (o.tabIndex !== 0) { o.tabIndex = 0; o.setAttribute('role', 'button'); } const n = `${c2.name} ${(o.textContent || '').trim()}, 눌러서 직접 입력`; if (o.getAttribute('aria-label') !== n) o.setAttribute('aria-label', n); return; }
      if (ok && o.tabIndex !== 0) { o.tabIndex = 0; o.setAttribute('role', 'button'); }
      if (ok) { const r = numRange(o), n = `${r.getAttribute('aria-label') || '값'} ${(o.textContent || '').trim()}, 눌러서 직접 입력`; if (o.getAttribute('aria-label') !== n) o.setAttribute('aria-label', n); }
      else if (o.hasAttribute('tabindex')) { o.removeAttribute('tabindex'); o.removeAttribute('role'); o.removeAttribute('aria-label'); } }); };
  document.querySelectorAll(VAL_ROOTS).forEach(root => { new MutationObserver(() => { if (!q) q = requestAnimationFrame(mark); }).observe(root, { childList: true, subtree: true, characterData: true });
  root.addEventListener('keydown', e => { const o = e.target.closest && e.target.closest('output'); if (!o || (e.key !== 'Enter' && e.key !== ' ')) return; if (numRange(o)) { e.preventDefault(); numEdit(o); } else if (c2Of(o)) { e.preventDefault(); c2Edit(o); } }); });
  mark(); }
$('#shotPickS').innerHTML = shotPickHtml(false); $('#shotPickP').innerHTML = shotPickHtml(true);
/* ---------- composition from a photo: MediaPipe pose landmarks (on the device, loaded on first use from vendor/mediapipe) give the size,
   where the head sits in the frame, which way the person turns and a high / low hint. Without a person (or without the model) two
   marked points do the same. The photo is never sent anywhere or saved: it only lies faintly over the camera picture. ---------- */
var poseLM = null, refURL = null, refShot = null, posePending = null; // var: renderAll can run before this line
async function poseLoad() { if (poseLM) return poseLM; if (posePending) return posePending; return posePending = poseMake().finally(() => { posePending = null; }); }
async function poseMake() { const vision = await import('./vendor/mediapipe/vision_bundle.mjs'), files = await vision.FilesetResolver.forVisionTasks('./vendor/mediapipe/wasm');
  poseLM = await vision.PoseLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: './vendor/mediapipe/pose_landmarker_lite.task', delegate: 'CPU' }, runningMode: 'IMAGE', numPoses: 3 }); return poseLM; }
// the overlay covers the frame (object-fit: cover, centred): a point of the photo goes to the frame through the same crop
function photoToFrame(pt, ap, af = aspectV()) { if (ap > af) { const w = af / ap; return { x: (pt.x - (1 - w) / 2) / w, y: pt.y }; } const h = ap / af; return { x: pt.x, y: (pt.y - (1 - h) / 2) / h }; }
function photoPrep(img) { const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, k = Math.min(1, 1280 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c; }
// landmarks (normalised, MediaPipe order) → { size, angle, eye: {x, y}, turn: degrees, + is the person's turn to the picture's right }
function poseToShot(L) { const ok = i => L[i] && L[i].visibility > 0.5 && L[i].y >= 0 && L[i].y <= 1 && L[i].x >= 0 && L[i].x <= 1, mid = (a, b) => ({ x: (L[a].x + L[b].x) / 2, y: (L[a].y + L[b].y) / 2 });
  const nose = L[0], sh = mid(11, 12), shW = Math.abs(L[11].x - L[12].x), eye = ok(2) && ok(5) ? mid(2, 5) : { x: nose.x, y: nose.y };
  const crown = nose.y - Math.max(0.02, (sh.y - nose.y) * 0.9), ank = ok(27) || ok(28) ? Math.max(ok(27) ? L[27].y : 0, ok(28) ? L[28].y : 0) : null;
  let size; if (ank !== null) { const span = ank - crown; size = span < SIZE_RULES.ews ? 'EWS' : span < SIZE_RULES.ws ? 'WS' : 'FS'; }
  else if (ok(25) || ok(26)) size = 'MLS'; else if (ok(23) || ok(24)) size = 'MS'; else if (ok(11) || ok(12)) size = sh.y < 0.85 ? 'MCU' : 'CU'; else size = nose.y - crown > 0.3 ? 'ECU' : 'CU';
  let angle = 'EYE'; if (ank !== null && (ok(23) || ok(24))) { const hip = mid(23, 24).y, r = (hip - crown) / Math.max(0.01, ank - hip); angle = r > 1.3 ? 'HIGH' : r < 0.75 ? 'LOW' : 'EYE'; }
  const torso = ok(23) || ok(24) ? Math.abs(mid(23, 24).y - sh.y) : Math.max(0.05, (sh.y - nose.y) * 2.2), off = shW > 1e-3 ? (nose.x - sh.x) / shW : 0;
  let turn = Math.max(-80, Math.min(80, off * 90)); if (shW / torso < 0.35) turn = off >= 0 ? 90 : -90;
  return { size, angle, eye, turn: Math.round(turn) }; }
function markToShot(top, bottom, part) { const span = Math.max(0.02, bottom.y - top.y), body = span / PART_FRAC[part];
  const size = part === 'feet' ? (span < SIZE_RULES.ews ? 'EWS' : span < SIZE_RULES.ws ? 'WS' : 'FS') : PART_SIZE[part];
  return { size, angle: 'EYE', eye: { x: top.x, y: top.y + body * 0.065 }, turn: null }; }
// put the person's eyes at (x, y) of the frame by turning the camera (pan / tilt), a few Newton steps on the projected position
function frameHeadAt(x, y, k) { const s = cur(), sb = s[k], E = { x: sb.x, y: headY(s, sb), z: sb.z }, o = optics(s);
  const at = () => { const B = shotBasis(s), q = sub3(E, B.P), z = dot(q, B.f); return { x: 0.5 + dot(q, B.r) / z / o.tanH / 2, y: 0.5 - dot(q, B.u) / z / o.tanV / 2 }; };
  for (let i = 0; i < 10; i++) { const a = at(), ex = a.x - x, ey = a.y - y; if (Math.hypot(ex, ey) < 0.004) break;
    s.cam.pan += 0.5; const ap = at(); s.cam.pan -= 0.5; s.cam.tilt += 0.5; const at2 = at(); s.cam.tilt -= 0.5;
    const jx = (ap.x - a.x) / 0.5, jy = (at2.y - a.y) / 0.5; if (Math.abs(jx) > 1e-6) s.cam.pan -= ex / jx; if (Math.abs(jy) > 1e-6) s.cam.tilt = Math.max(-89, Math.min(89, s.cam.tilt - ey / jy)); }
  s.cam.pan = +wrap180(s.cam.pan).toFixed(2); s.cam.tilt = +s.cam.tilt.toFixed(2); }
function photoApply(r) { const s = cur(), auto = !s.afT || s.afT === 'auto', k = auto ? 'A' : afKey(s), sb = s[k]; if (auto && subjKeys(s).length > 1) s.afT = 'A'; // spec 12-7: automatic focus composes on A
  shotPlace({ size: r.size, angle: r.angle, commit: false }); const hx = Math.min(0.92, Math.max(0.08, r.eye.x)), hy = Math.min(0.92, Math.max(0.08, r.eye.y)); frameHeadAt(hx, hy, k);
  // moving the head to its place in the frame changes how much body shows: step the camera in or out (on its line to the person) until the size reads right again
  const order = SIZE_ORDER, want = order.indexOf(r.size), E = { x: sb.x, y: headY(s, sb), z: sb.z };
  for (let i = 0; i < 24; i++) { const now = order.indexOf(autoSize(s, optics(s), k)); if (now === want || now < 0) break; const f = now > want ? 1.07 : 0.94; // the whole 3D offset from the eyes, so the angle holds
    s.cam.x = +(E.x + (s.cam.x - E.x) * f).toFixed(3); s.cam.z = +(E.z + (s.cam.z - E.z) * f).toFixed(3); s.cam.y = +Math.max(0.12, E.y + (s.cam.y - E.y) * f).toFixed(3); frameHeadAt(hx, hy, k); }
  if (r.turn !== null && r.turn !== undefined) { const B = shotBasis(s), tc = { x: s.cam.x - sb.x, z: s.cam.z - sb.z }, L = Math.hypot(tc.x, tc.z) || 1, rh = Math.hypot(B.r.x, B.r.z) || 1, t = r.turn * DEG;
    const fx = tc.x / L * Math.cos(t) + B.r.x / rh * Math.sin(t), fz = tc.z / L * Math.cos(t) + B.r.z / rh * Math.sin(t); sb.face = Math.round((Math.atan2(fx, fz) / DEG + 360) % 360); }
  changed(true); refShow(true); toast(`사진 구도를 맞췄어요 · ${SIZES[autoSize(s, optics(s))] ? SIZES[autoSize(s, optics(s))].ko : ''}`); }
function refShow(on) { const ov = $('#refOverlay'), mine = refURL && cur() && cur().id === refShot; if (on && mine) { ov.src = refURL; } ov.hidden = !(on && mine); document.querySelectorAll('[data-sref]').forEach(b => { b.hidden = !mine; b.setAttribute('aria-pressed', !ov.hidden); }); refPlace(); }
// the photo belongs to the shot it was matched to
function refPlace() { const ov = $('#refOverlay'), v = $('#view'); if (!ov.hidden && refShot && cur() && cur().id !== refShot) { refShow(false); return; } if (ov.hidden || !v) return; Object.assign(ov.style, { left: v.offsetLeft + 'px', top: v.offsetTop + 'px', width: v.offsetWidth + 'px', height: v.offsetHeight + 'px' }); }
addEventListener('resize', () => refPlace());
async function photoUse(url) { const img = new Image(); img.src = url; await img.decode(); const cv = photoPrep(img), ap = cv.width / cv.height; let L = null;
  // keep only the scaled-down picture for the overlay (a phone photo's data URL can be many MB)
  if (refURL && refURL.startsWith('blob:')) URL.revokeObjectURL(refURL); refURL = await new Promise(res => cv.toBlob(b => res(b ? URL.createObjectURL(b) : cv.toDataURL('image/jpeg', 0.85)), 'image/jpeg', 0.85)); refShot = cur().id;
  toast('사진에서 사람을 찾는 중…');
  try { const lm = await poseLoad(), res = lm.detect(cv), all = res && res.landmarks || [];
    const area = q => { const xs = q.map(p => p.x), ys = q.map(p => p.y); return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)); };
    L = all.sort((a, b) => area(b) - area(a))[0] || null; } catch (e) { console.info('pose model unavailable, two-point marking', e && e.message); }
  if (L) return photoApply(poseToShot(L.map(q => ({ ...q, ...photoToFrame(q, ap) }))));
  markOpen(cv, ap); }
// the two-point dialog
let pm = { pts: [], part: 'feet', cv: null, ap: 1, cx: 0.5, cy: 0.15, prev: null };
function markOpen(cv, ap = cv.width / cv.height) { pm = { pts: [], part: 'feet', cv, ap, cx: 0.5, cy: 0.15, prev: document.activeElement }; const c = $('#pmCanvas'); c.width = cv.width; c.height = cv.height; markDraw(); $('#photoMark').hidden = false; $('#pmApply').disabled = true;
  document.querySelectorAll('[data-pmpart]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pmpart === 'feet')); $('#pmCanvas').focus(); }
function markClose() { $('#photoMark').hidden = true; const f = pm.prev; pm.prev = null; if (f && f.isConnected && f.focus) f.focus(); }
function markDraw() { const c = $('#pmCanvas'), x = c.getContext('2d'); x.drawImage(pm.cv, 0, 0);
  // the part of the photo the frame will show (the overlay's crop), the rest dimmed
  const af = aspectV(), W = c.width, H = c.height; let fx = 0, fy = 0, fw = W, fh = H; if (pm.ap > af) { fw = H * af; fx = (W - fw) / 2; } else { fh = W / af; fy = (H - fh) / 2; }
  x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, 0, W, fy); x.fillRect(0, fy + fh, W, H - fy - fh); x.fillRect(0, fy, fx, fh); x.fillRect(fx + fw, fy, W - fx - fw, fh);
  if (document.activeElement === c && pm.pts.length < 2) { x.strokeStyle = '#ECEDEE'; x.lineWidth = 2; const px = pm.cx * W, py = pm.cy * H, r = Math.max(10, W / 50); x.beginPath(); x.moveTo(px - r, py); x.lineTo(px + r, py); x.moveTo(px, py - r); x.lineTo(px, py + r); x.stroke(); }
  x.fillStyle = '#C9DD4F'; x.strokeStyle = '#0D0E0F'; x.lineWidth = 3;
  pm.pts.forEach(p => { x.beginPath(); x.arc(p.x * c.width, p.y * c.height, Math.max(6, c.width / 90), 0, 7); x.fill(); x.stroke(); });
  $('#pmStep').textContent = pm.pts.length === 0 ? '사진에서 머리 꼭대기를 눌러 주세요.' : pm.pts.length === 1 ? '이제 가장 아래 보이는 곳(발, 또는 잘린 곳)을 눌러 주세요.' : '아래 점이 몸의 어디인지 고르고 「적용」을 눌러요.'; $('#pmApply').disabled = pm.pts.length < 2; }
function markApply(m) { markClose(); const ap = pm.ap || aspectV(), [a, b] = (m.top.y <= m.bottom.y ? [m.top, m.bottom] : [m.bottom, m.top]).map(q => photoToFrame(q, ap)); photoApply(markToShot(a, b, m.part)); }
$('#pmCanvas').addEventListener('pointerdown', e => { const r = e.currentTarget.getBoundingClientRect(); if (pm.pts.length >= 2) pm.pts = []; pm.pts.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); markDraw(); });
$('#photoMark').addEventListener('click', e => { const b = e.target.closest('[data-pmpart]'); if (b) { pm.part = b.dataset.pmpart; document.querySelectorAll('[data-pmpart]').forEach(x => x.setAttribute('aria-pressed', x === b)); } });
$('#pmReset').onclick = () => { pm.pts = []; markDraw(); $('#pmCanvas').focus(); }; $('#pmCancel').onclick = () => { markClose(); if (refURL && refURL.startsWith('blob:')) URL.revokeObjectURL(refURL); refURL = null; refShow(false); };
// keyboard: arrows move a crosshair on the photo (Shift: faster), Enter or Space puts the point there
$('#pmCanvas').addEventListener('keydown', e => { const st = e.shiftKey ? 0.05 : 0.01, mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
  if (mv) { e.preventDefault(); pm.cx = clamp(pm.cx + mv[0], 0, 1); pm.cy = clamp(pm.cy + mv[1], 0, 1); markDraw(); return; }
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (pm.pts.length >= 2) pm.pts = []; pm.pts.push({ x: pm.cx, y: pm.cy }); if (pm.pts.length === 1) pm.cy = Math.min(1, pm.cy + 0.6); markDraw(); } });
$('#pmCanvas').addEventListener('focus', markDraw); $('#pmCanvas').addEventListener('blur', markDraw);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#photoMark').hidden) { e.preventDefault(); e.stopImmediatePropagation(); $('#pmCancel').click(); } }, true);
$('#pmApply').onclick = () => { if (pm.pts.length >= 2) markApply({ top: pm.pts[0], bottom: pm.pts[1], part: pm.part }); };
$('#photoIn').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return; const rd = new FileReader(); rd.onload = () => photoUse(rd.result).catch(er => { console.warn(er); toast('사진을 읽지 못했어요'); }); rd.readAsDataURL(f); });
$('#drawer').addEventListener('click', e => { const b = e.target.closest('[data-ssize],[data-sangle],[data-sdutch]'); if (!b) return;
  if (b.dataset.ssize) shotPlace({ size: b.dataset.ssize }); else if (b.dataset.sangle) shotPlace({ angle: b.dataset.sangle }); else shotPlace({ dutch: b.getAttribute('aria-pressed') !== 'true' }); syncShotPick(); });
$('#quickBar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.qaim) aimAt(d.qaim); else if (d.qsize) shotPlace({ size: d.qsize }); else if (d.qangle) shotPlace({ angle: d.qangle }); else if (d.qf) { setF(+d.qf); keepDone(); changed(true); } syncShotPick(); });
$('#drawer').addEventListener('click', e => { if (e.target.closest('[data-smore]')) { spMore = !spMore; syncShotPick(); } });
$('#drawer').addEventListener('click', e => { if (e.target.closest('[data-sphoto]')) $('#photoIn').click(); else if (e.target.closest('[data-sref]')) refShow($('#refOverlay').hidden); });
// the camera sheet's tool row presses the camera tools themselves (phone)
$('#drawer').addEventListener('click', e => { const b = e.target.closest('.ctools [data-proxy]'); if (!b) return; const t = $(b.dataset.proxy); if (t) t.click(); syncCtools(); });
function syncCtools() { document.querySelectorAll('.ctools [data-proxy]').forEach(b => { const t = $(b.dataset.proxy); b.disabled = !!(t && t.disabled); b.hidden = !t || t.hidden || (b.disabled && b.dataset.proxy === '#aimB' && document.documentElement.classList.contains('lite')); const pr = t && t.getAttribute('aria-pressed'); if (pr) b.setAttribute('aria-pressed', pr); else b.removeAttribute('aria-pressed'); }); }
/* ---------- 현장 카메라 (phones, pro): the phone's camera seen through the chosen camera + lens frame, with the real sun ----------
   The frame is the chosen camera's image area at the project's aspect; the phone picture is scaled so both share one angle scale
   (pixels per unit of tan), so what lies inside the frame is what that camera and lens would see from here. Wider than the phone:
   the picture ends inside the frame. The sun comes from the place (GPS) and the chosen date and time; with a compass it is drawn
   where it stands in the sky, with its path over the day. */
// the sun for any place and moment (low-precision solar ephemeris, about ±0.1°), azimuth clockwise from north, height with refraction
function sunAt(lat, lon, t) { const d = t / 864e5 - 10957.5, r = DEG;
  const g = (357.529 + 0.98560028 * d) * r, q = 280.459 + 0.98564736 * d, L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * r, e = (23.439 - 3.6e-7 * d) * r;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const H = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * r - ra, phi = lat * r;
  let el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)) / r;
  const az = (Math.atan2(-Math.sin(H) * Math.cos(dec), Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.sin(phi) * Math.cos(H)) / r + 360) % 360;
  if (el > -2) el += 1.02 / Math.tan((el + 10.3 / (el + 5.11)) * r) / 60; // the air lifts it a little near the horizon
  return { az, el }; }
// a day's sun: rise and set (top edge on the horizon), and for each height the times it passes going up and coming down
// (golden hour: 4° below to 6° above; blue hour: 6° to 4° below)
function sunDay(lat, lon, t0) { const ev = { rise: null, set: null, up: {}, down: {} }, at = m => sunAt(lat, lon, t0 + m * 6e4).el; let p = at(0);
  for (let m = 2; m <= 1440; m += 2) { const e = at(m);
    for (const a of [-6, -4, -0.27, 6]) if ((p < a) !== (e < a)) { const t = (m - 2 + 2 * (a - p) / (e - p)) / 60; (e > p ? ev.up : ev.down)[a] = t; if (a === -0.27) ev[e > p ? 'rise' : 'set'] = t; }
    p = e; }
  return ev; }
try { const o = JSON.parse(localStorage.getItem('previo.scout') || '{}'); sc.eqs = o.eqs || {}; sc.off = +o.off || 0; Object.assign(sc.opt, o.opt || {}); } catch (e) {}
function scFocals() { const k = scK(), S = scS(), crop = FF_DIAG / Math.hypot(S.w, S.h);
  if (k.type === 'prime' && k.f && k.f.length) return k.f.slice();
  if (k.type === 'zoom') return [k.range[0], ...PRIMES.filter(f => f > k.range[0] && f < k.range[1]), k.range[1]];
  return PRIMES.filter(f => f * crop >= 11 && f * crop <= 450); }
// a focal length the chosen lens can give: a zoom anywhere in its range, a set of primes only its own
function scSetF(f) { const k = scK(), fl = scFocals(); if (!isFinite(f)) return;
  sc.f = k.type === 'zoom' || !(k.f && k.f.length) ? +clamp(f, fl[0], fl[fl.length - 1]).toFixed(f < 20 ? 1 : 0) : scNear(fl, f); sc.L = null; }
// device → earth rotation (W3C: Z-X'-Y'' from alpha, beta, gamma); columns are the phone's axes in east-north-up
function oriMatrix(a, b, g) { a *= DEG; b *= DEG; g *= DEG; const cA = Math.cos(a), sA = Math.sin(a), cB = Math.cos(b), sB = Math.sin(b), cG = Math.cos(g), sG = Math.sin(g);
  return [cA * cG - sA * sB * sG, -sA * cB, cA * sG + sA * sB * cG, sA * cG + cA * sB * sG, cA * cB, sA * sG - cA * sB * cG, -cB * sG, sB, cB * cG]; }
function scOri(e) { if (e.beta == null) return; let a = e.alpha || 0, abs = e.type === 'deviceorientationabsolute' || e.absolute === true;
  // iPhone: alpha starts anywhere; the compass heading says where north is (kept as a slowly followed offset)
  if (e.webkitCompassHeading != null && e.webkitCompassHeading >= 0) { const o = wrap180(360 - e.webkitCompassHeading - a); sc.iosOff = sc.iosOff == null ? o : sc.iosOff + wrap180(o - sc.iosOff) * 0.05; a += sc.iosOff; abs = true; sc.acc = e.webkitCompassAccuracy; }
  sc.abs = abs; const M = oriMatrix(a - sc.off, e.beta, e.gamma || 0);
  if (!sc.R) sc.R = M; else for (let i = 0; i < 9; i++) sc.R[i] += (M[i] - sc.R[i]) * 0.3; // a little smoothing against sensor jitter
  sc.oriT = performance.now(); }
// a direction in the sky (bearing, height) to view coordinates; z > 0 = in front of the camera
function scProj(az, el) { const R = sc.R, L = sc.L; if (!R || !L) return null; const ca = Math.cos(el * DEG), E = Math.sin(az * DEG) * ca, N = Math.cos(az * DEG) * ca, U = Math.sin(el * DEG);
  const [x, y] = scScr(R[0] * E + R[3] * N + R[6] * U, R[1] * E + R[4] * N + R[7] * U), z = -(R[2] * E + R[5] * N + R[8] * U), zz = Math.max(z, 1e-3);
  const h = Math.hypot(x, y), r = h < 1e-9 ? 0 : L.lens.rAt(h / zz / L.z) * L.mm / h; return { x: L.cx + x * r, y: L.cy - y * r, z, dx: x, dy: y }; }
/* the chosen camera and lens, as the picture it would record: the same angle of view and the same distortion model as the monitor
   (rectilinear with the kit's barrel or pincushion, or an equidistant fisheye). Perspective comes from where the phone stands. */
function scLens(f = sc.f) { const S = scS(), k = scK(), sq = k.sq || 1, ia = imageArea(S, sq, sc.asp), v = f, fish = !!k.fish, crop = FF_DIAG / Math.hypot(S.w, S.h);
  const kk = fish ? 0 : clamp(autoK(v * crop) * (KIT_DIST[k.id] ?? 1) - (sq > 1 ? 0.01 : 0), -0.25, 0.1), tD = Math.hypot(ia.iw, ia.ih) / 2 / v, cv = lensCurve(kk);
  // tan of the angle off-axis of the ray that lands r mm from the centre of the frame, and back
  const tanAt = r => { if (fish) return Math.tan(Math.min(r / v, 1.45)); const t = r / v / tD; let q = t; for (let i = 0; i < 8; i++) { q -= (cv.gN(q) - t) / cv.slope(q); if (q < 0) q = 0; } return q * tD; };
  const rAt = T => fish ? v * Math.atan(T) : v * tD * cv.gN(T / tD);
  // how far the phone must see, across and up: the edges, and the corners (barrel distortion reaches further there)
  const hw = ia.iw / 2, hh = ia.ih / 2, d = Math.hypot(hw, hh), Td = tanAt(d);
  return { ia, v, tD, k: kk, rc: cv.rc, fish, tanAt, rAt, nx: Math.max(tanAt(hw), Td * hw / d), ny: Math.max(tanAt(hh), Td * hh / d) }; }
function scLayout() { const v = $('#scView'), W = v.clientWidth, H = v.clientHeight; if (!W || !H) return;
  const asp = sc.asp; let fw = W, fh = fw / asp; if (fh > H) { fh = H; fw = fh * asp; } // the frame fills the screen; the tools float over it
  const S = scS(), k = scK(), Ln = scLens(), mm = fw / Ln.ia.iw; // screen px per mm on the sensor
  const vid = $('#scVid'), vw = vid.videoWidth || 4, vh = vid.videoHeight || 3, [tH, tV] = scPhoneTan(scEq(), vw, vh);
  // wider than the phone can see: the phone's whole picture fills the frame instead of leaving black
  const z = Math.max(1, Ln.nx / tH, Ln.ny / tV), dw = 2 * Ln.v * tH / z * mm, dh = dw * vh / vw, gc = $('#scGL'), dpr = devicePixelRatio || 1;
  vid.style.width = dw + 'px'; vid.style.height = dh + 'px'; gc.style.width = fw + 'px'; gc.style.height = fh + 'px';
  const gw = Math.round(Math.min(fw * dpr, 2560)), gh = Math.round(gw * fh / fw); if (gc.width !== gw || gc.height !== gh) { gc.width = gw; gc.height = gh; }
  const hfT = 2 * Math.atan(Ln.nx);
  sc.L = { W, H, fw, fh, mm, cx: W / 2, cy: H / 2, dw, dh, hfT, tH, tV, z, lens: Ln, nx: Ln.nx, ny: Ln.ny, wide: z > 1.01 };
  $('#scF').textContent = scFmtF(sc.f); const fl = scFocals(); for (const [k, v] of [['valuetext', scFmtF(sc.f)], ['valuenow', sc.f], ['valuemin', fl[0]], ['valuemax', fl[fl.length - 1]]]) $('#scF').setAttribute('aria-' + k, v);
  $('#scFm').disabled = sc.f <= fl[0]; $('#scFp').disabled = sc.f >= fl[fl.length - 1];
  $('#scRig1').textContent = `${S.name} · ${sc.aspK}`;
  $('#scRig2').textContent = `${k.name}${k.type === 'zoom' ? `  |  ${k.range[0]}–${k.range[1]}mm` : ''}`;
  $('#scRigInfo').textContent = `${S.mode} · 화각 ${Math.round(hfT / DEG)}° · 환산 ${Math.round(sc.f * FF_DIAG / Math.hypot(S.w, S.h))}mm`; if (!$('#scRig').hidden) scRigList();
  scAuto(Ln.nx, Ln.ny); }

function glInit() { const cv = $('#scGL'); let gl = null;
  if (!cv.dataset.lossWatch) { cv.dataset.lossWatch = '1';
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); sc.gl = null; $('#scout').classList.remove('gl'); });
    cv.addEventListener('webglcontextrestored', () => { sc.gl = glInit(); $('#scout').classList.toggle('gl', !!sc.gl); if (sc.gl) glLut((sc.looks || []).find(l => l.id === sc.opt.look) || null); }); } try { gl = cv.getContext('webgl', { preserveDrawingBuffer: true, alpha: false, antialias: false }); } catch (e) {} if (!gl) return null;
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, SC_VS), fs = sh(gl.FRAGMENT_SHADER, SC_FS); if (!vs || !fs) return null;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const ap = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  gl.activeTexture(gl.TEXTURE1); const lt = tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  gl.activeTexture(gl.TEXTURE0); const vt = tex();
  const u = n => gl.getUniformLocation(pr, n); gl.uniform1i(u('v'), 0); gl.uniform1i(u('lut'), 1);
  return { gl, vt, lt, n: 0, u: { n: u('n'), mixL: u('mixL'), fc: u('fc'), ar: u('ar'), lp: u('lp'), fi: u('fi'), tp: u('tp') } }; }
// the lens for the shader; tH, tV: what the picture in the texture spans (tan of half its angle), already widened by z when it falls short
function glLens(tH, tV) { const G = sc.gl, L = sc.L, n = L.lens, gl = G.gl; gl.uniform2f(G.u.ar, n.ia.iw / 2, n.ia.ih / 2); gl.uniform4f(G.u.lp, n.v, n.tD, n.k, n.rc); gl.uniform1f(G.u.fi, n.fish ? 1 : 0); gl.uniform2f(G.u.tp, tH, tV); }
// a 65-point LUT is 4225 texels wide, past many phones' 4096 limit: it is resampled to 33 points (trilinear) to fit
function lutFit(o, max) { const n = o.n; if (n * n <= max) return o; const m = 33, d = new Uint8Array(m * m * m * 4), src = o.data, at = (r, g, b, k) => src[(g * n * n + b * n + r) * 4 + k];
  for (let b = 0; b < m; b++) for (let g = 0; g < m; g++) for (let r = 0; r < m; r++) { const P = [r, g, b].map(i => i * (n - 1) / (m - 1)), I = P.map(Math.floor).map(i => Math.min(i, n - 2)), F = P.map((x, j) => x - I[j]);
    for (let k = 0; k < 3; k++) { let v = 0; for (let c = 0; c < 8; c++) { const dr = c & 1, dg = (c >> 1) & 1, db = (c >> 2) & 1;
        v += at(I[0] + dr, I[1] + dg, I[2] + db, k) * (dr ? F[0] : 1 - F[0]) * (dg ? F[1] : 1 - F[1]) * (db ? F[2] : 1 - F[2]); }
      d[(g * m * m + b * m + r) * 4 + k] = Math.round(v); }
    d[(g * m * m + b * m + r) * 4 + 3] = 255; }
  return { n: m, data: d }; }
function glLut(o) { const G = sc.gl; if (!G) return; const gl = G.gl; if (o) o = lutFit(o, gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.lt);
  if (o) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, o.n * o.n, o.n, 0, gl.RGBA, gl.UNSIGNED_BYTE, o.data); G.n = o ? o.n : 0; gl.activeTexture(gl.TEXTURE0); }
// one picture: the new video frame goes up once, then is drawn (fc = false colour on or off)
function glFrame(fc, upload) { const G = sc.gl, v = $('#scVid'); if (!G || v.readyState < 2 || !v.videoWidth) return false; const gl = G.gl, cv = $('#scGL');
  if (upload) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.vt); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); } catch (e) { return false; } }
  if (!sc.L) return false; glLens(sc.L.tH * sc.L.z, sc.L.tV * sc.L.z);
  gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(G.u.n, G.n || 2); gl.uniform1f(G.u.mixL, G.n ? sc.opt.mix : 0); gl.uniform1f(G.u.fc, fc ? 1 : 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return true; }
// the frame as that camera records it (the look on, false colour off), into a 2D canvas of w × h
function scGrab(c, w, h) { const L = sc.L, k = w / L.fw; c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  if (sc.gl) { glFrame(false, false); c.drawImage($('#scGL'), 0, 0, w, h); if (sc.opt.fc) glFrame(true, false); }
  else c.drawImage($('#scVid'), (L.fw - L.dw) / 2 * k, (L.fh - L.dh) / 2 * k, L.dw * k, L.dh * k); }
// the GL picture at a size of its own (a photo), copied out before the canvas goes back to the screen's size
function scGLAt(w, h, tH, tV) { const G = sc.gl, gl = G.gl, g = $('#scGL'), ow = g.width, oh = g.height, mx = gl.getParameter(gl.MAX_VIEWPORT_DIMS)[0], f = Math.min(1, mx / w, mx / h);
  g.width = Math.round(w * f); g.height = Math.round(h * f); let o = null;
  try { glLens(tH, tV); gl.viewport(0, 0, g.width, g.height); gl.uniform1f(G.u.n, G.n || 2); gl.uniform1f(G.u.mixL, G.n ? sc.opt.mix : 0); gl.uniform1f(G.u.fc, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    o = document.createElement('canvas'); o.width = g.width; o.height = g.height; o.getContext('2d').drawImage(g, 0, 0); } catch (e) { o = null; }
  g.width = ow; g.height = oh; return o; }

function scDraw() { if (!sc.on) return; sc.raf = requestAnimationFrame(scDraw); if (!sc.L) scLayout(); const L = sc.L, cv = $('#scCv'); if (!L) return;
  { const v = $('#scVid'); if (v.srcObject && v.paused && !sc.playTry) { sc.playTry = true; v.play().then(() => { sc.playTry = false; }, () => { sc.playTry = false; sc.needTap = true; }); } }
  if (sc.gl) glFrame(sc.opt.fc, true);
  if (sc.rec && sc.rec.c) scGrab(sc.rec.ctx, sc.rec.c.width, sc.rec.c.height);
  const dpr = devicePixelRatio || 1; if (cv.width !== Math.round(L.W * dpr) || cv.height !== Math.round(L.H * dpr)) { cv.width = Math.round(L.W * dpr); cv.height = Math.round(L.H * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, L.W, L.H);
  const fx = L.cx - L.fw / 2, fy = L.cy - L.fh / 2, acc = C.accent || '#CDEB45';
  c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.rect(0, 0, L.W, L.H); c.rect(fx, fy, L.fw, L.fh); c.fill('evenodd');
  c.strokeStyle = acc; c.lineWidth = 1.5; c.strokeRect(fx, fy, L.fw, L.fh);
  // guides, inside the frame
  const g = sc.opt.g, line = (x1, y1, x2, y2) => { c.moveTo(x1, y1); c.lineTo(x2, y2); };
  c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1; c.beginPath();
  if (g.thirds) for (const i of [1, 2]) { line(fx + L.fw * i / 3, fy, fx + L.fw * i / 3, fy + L.fh); line(fx, fy + L.fh * i / 3, fx + L.fw, fy + L.fh * i / 3); }
  if (g.grid) for (const i of [1, 2, 3]) { line(fx + L.fw * i / 4, fy, fx + L.fw * i / 4, fy + L.fh); line(fx, fy + L.fh * i / 4, fx + L.fw, fy + L.fh * i / 4); }
  if (g.diag) { line(fx, fy, fx + L.fw, fy + L.fh); line(fx + L.fw, fy, fx, fy + L.fh); }
  if (g.center) { line(L.cx - 14, L.cy, L.cx + 14, L.cy); line(L.cx, L.cy - 14, L.cx, L.cy + 14); }
  c.stroke();
  // other focal lengths of the set as frames of their own, two wider and two narrower; a tap on the number switches to it
  sc.marks = [];
  if (g.lenses) { const fl = scFocals(), i0 = fl.findIndex(x => x >= sc.f - 0.01), near = [...fl.slice(Math.max(0, i0 - 2), i0), ...fl.slice(i0 + (Math.abs(fl[i0] - sc.f) < 0.01 ? 1 : 0), i0 + 3)];
    c.setLineDash([6, 4]); c.lineWidth = 1.5; c.font = '700 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (const f of near) { const n = scLens(f), hw = L.lens.rAt(n.tanAt(n.ia.iw / 2) / L.z) * L.mm, hh = L.lens.rAt(n.tanAt(n.ia.ih / 2) / L.z) * L.mm;
      if (hw > L.W / 2 + 4 && hh > L.H / 2 + 4) continue; const x = L.cx - hw, y = L.cy - hh;
      c.lineWidth = 3.5; c.strokeStyle = 'rgba(0,0,0,.55)'; c.strokeRect(x, y, hw * 2, hh * 2); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.strokeRect(x, y, hw * 2, hh * 2);
      const lx = clamp(x + 6, 6, L.W - 54), ly = clamp(y + 14, 14, L.H - 14), t = scFmtF(f), tw = c.measureText(t).width + 12;
      c.setLineDash([]); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(lx - 2, ly - 10, tw, 20); c.fillStyle = '#fff'; c.fillText(t, lx + 4, ly); c.setLineDash([6, 4]);
      sc.marks.push({ x: lx - 2, y: ly - 10, w: tw, h: 20, f }); }
    c.setLineDash([]); c.textBaseline = 'alphabetic'; }
  if (g.safe) { c.setLineDash([5, 4]); c.beginPath(); for (const s of [0.9, 0.8]) c.rect(L.cx - L.fw * s / 2, L.cy - L.fh * s / 2, L.fw * s, L.fh * s); c.stroke(); c.setLineDash([]); }
  const live = sc.R && performance.now() - sc.oriT < 2000, roll = live ? scRoll() : null;
  if (g.level && roll != null) { const t = -roll * DEG, r = L.fw * 0.18, ok = Math.abs(roll) < 0.5; c.strokeStyle = ok ? '#4ade80' : '#fff'; c.lineWidth = 2; c.beginPath();
    line(L.cx - Math.cos(t) * r, L.cy - Math.sin(t) * r, L.cx + Math.cos(t) * r, L.cy + Math.sin(t) * r); c.stroke();
    c.fillStyle = ok ? '#4ade80' : '#fff'; c.font = '600 11px sans-serif'; c.textAlign = 'center'; c.fillText(`${fmt(roll, 1)}°`, L.cx, L.cy - 10); }
  const s = sunAt(sc.lat, sc.lon, scTime()), lk = scLook(), wx = scWxAt(), cloudy = wx && (wx.c >= 85 || wx.w >= 45);
  sc.sunXY = null;
  if (sc.opt.sun && live && sc.abs) {
    // the horizon with the compass points, then the day's path with the hours, then the sun at the chosen time
    c.setLineDash([4, 4]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.beginPath(); let on = false;
    for (let a = -100; a <= 100; a += 2) { const q = scProj(lk.yaw + a, 0); if (!q || q.z <= 0.05) { on = false; continue; } on ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); on = true; } c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.font = '600 14px sans-serif'; c.textAlign = 'center';
    for (let a = 0; a < 360; a += 45) { const q = scProj(a, 0); if (q && q.z > 0.1 && q.x > 0 && q.x < L.W) c.fillText(['북', '북동', '동', '남동', '남', '남서', '서', '북서'][a / 45], q.x, q.y - 8); }
    if (sc.day) { c.lineWidth = 2; let prev = null; const marks = [];
      for (let m = 0; m <= 1440; m += 6) { const p = sunAt(sc.lat, sc.lon, sc.t0 + m * 6e4), q = p.el < -8 ? null : scProj(p.az, p.el);
        if (q && q.z > 0.05 && prev) { c.strokeStyle = p.el < -4 ? '#5b7cfa' : p.el < 6 ? '#F5A524' : '#FFD34D'; c.beginPath(); c.moveTo(prev.x, prev.y); c.lineTo(q.x, q.y); c.stroke(); }
        prev = q && q.z > 0.05 ? q : null; if (prev && m % 60 === 0) marks.push([q, m / 60]); }
      c.font = '600 11px sans-serif'; c.fillStyle = '#fff'; for (const [q, h] of marks) { c.beginPath(); c.arc(q.x, q.y, 3, 0, 7); c.fill(); c.fillText(`${h}시`, q.x + 18, q.y + 4); } }
    const q = scProj(s.az, s.el);
    if (q && q.z > 0.05 && q.x > -20 && q.x < L.W + 20 && q.y > -20 && q.y < L.H + 20) { sc.sunXY = { x: q.x, y: q.y };
      c.beginPath(); c.arc(q.x, q.y, 16, 0, 7); c.fillStyle = s.el < 0 ? 'rgba(91,124,250,.35)' : cloudy ? 'rgba(200,200,200,.35)' : 'rgba(255,211,77,.9)'; c.fill(); c.lineWidth = 3; c.strokeStyle = s.el < 0 ? '#5b7cfa' : '#fff'; c.stroke();
      c.fillStyle = '#fff'; c.font = '700 12px sans-serif'; c.fillText(hhmm(sc.hour), q.x, q.y - 22); }
    else if (q) { // off screen: an arrow at the edge, the way to turn
      const ang = Math.atan2(-q.dy, q.dx), ca = Math.cos(ang), sa = Math.sin(ang), r = Math.min((L.W / 2 - 30) / Math.max(Math.abs(ca), 1e-3), (L.H / 2 - 30) / Math.max(Math.abs(sa), 1e-3)), ex = L.cx + ca * r, ey = L.cy + sa * r;
      c.save(); c.translate(ex, ey); c.rotate(ang); c.fillStyle = '#F5A524'; c.beginPath(); c.moveTo(16, 0); c.lineTo(-6, -10); c.lineTo(-6, 10); c.fill(); c.restore();
      c.beginPath(); c.arc(ex - Math.cos(ang) * 24, ey - Math.sin(ang) * 24, 12, 0, 7); c.fillStyle = 'rgba(245,165,36,.9)'; c.fill(); } }
  const txt = (live && sc.abs ? `보는 방향 ${compass(lk.yaw)} ${Math.round(lk.yaw)}° · ` : '') + `해 ${hhmm(sc.hour)} 높이 ${Math.round(s.el)}° ${compass(s.az)} ${Math.round(s.az)}°`
    + (cloudy && s.el > 0 ? ' · 구름에 가려 그림자가 약해요' : '') + (sc.opt.sun && !(live && sc.abs) ? ' · 나침반이 없어 하늘에 그리지 못해요' : '') + (L.wide ? ' · 폰 최대 화각' : '');
  if ($('#scSun').textContent !== txt) $('#scSun').textContent = txt;
  if (sc.rec) { const t = Math.floor((performance.now() - sc.rec.t) / 1000), tt = `● ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; if ($('#scRec').textContent !== tt) $('#scRec').textContent = tt; }
  const a = $('#scAcc'); a.hidden = sc.acc == null; if (sc.acc != null) a.textContent = `나침반 ±${Math.round(sc.acc)}°`; }

function scDrawTrack() { const el = $('#scTrack'), cv = $('#scTrackCv'), W = el.clientWidth, H = el.clientHeight; if (!W || !H) return; const dpr = devicePixelRatio || 1;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); const x0 = 14, y = scTrackY;
  for (let m = 0; m < 1440; m += 10) { const e = sunAt(sc.lat, sc.lon, sc.t0 + (m + 5) * 6e4).el; c.fillStyle = e < -6 ? '#2a2e36' : e < -4 ? '#3b5bd6' : e < 6 ? '#F5A524' : '#e6e6e6'; c.fillRect(x0 - 3, y(m / 60), 6, y((m + 10) / 60) - y(m / 60) + 0.6); }
  const w = sc.wx && !sc.wx.none ? sc.wx : null; if (w) for (let h = 0; h < 24; h++) { c.fillStyle = `rgba(160,175,195,${(w.c[h] || 0) / 100})`; c.fillRect(x0 + 6, y(h), 5, y(h + 1) - y(h) - 0.6); }
  c.fillStyle = '#8a909a'; c.font = '500 10px sans-serif'; c.textAlign = 'left'; for (let h = 0; h <= 24; h += 3) c.fillText(String(h), x0 + 14, y(h) + 3.5);
  const d = sc.day; if (d) for (const t of [d.rise, d.set]) if (t != null) { c.fillStyle = '#F5A524'; c.beginPath(); c.arc(x0, y(t), 5, 0, 7); c.fill(); }
  $('#scTime').style.top = y(sc.hour) + 'px'; $('#scTime').textContent = hhmm(sc.hour);
  const nh = (Date.now() - sc.t0) / 36e5, nb = $('#scNow'); nb.style.top = (nh >= 0 && nh <= 24 ? y(nh) : y(sc.hour) + 30) + 'px'; nb.classList.toggle('off', !(nh >= 0 && nh <= 24)); }
function scSetHour(h) { sc.hour = clamp(h, 0, 24); const t = $('#scTrack'); t.setAttribute('aria-valuenow', sc.hour.toFixed(2)); t.setAttribute('aria-valuetext', hhmm(sc.hour)); scWxTxt(); scDrawTrack(); }
function scDayTxt() { const d = sc.day = sunDay(sc.lat, sc.lon, sc.t0), h = x => x == null ? '—' : hhmm(x);
  const span = (x, y) => x != null && y != null ? `${h(x)}–${h(y)}` : null, both = (m, e) => [m, e].filter(Boolean).join(', ');
  const gold = both(span(d.up[-4], d.up[6]), span(d.down[6], d.down[-4])), blue = both(span(d.up[-6], d.up[-4]), span(d.down[-4], d.down[-6]));
  $('#scDay').textContent = d.rise == null && d.set == null ? (sunAt(sc.lat, sc.lon, sc.t0 + 432e5).el > 0 ? '해가 지지 않는 날이에요' : '해가 뜨지 않는 날이에요')
    : `일출 ${h(d.rise)} · 일몰 ${h(d.set)}` + (gold ? ` · 골든아워 ${gold}` : '') + (blue ? ` · 블루아워 ${blue}` : ''); }
function scSetDate(t) { const d = new Date(t); sc.t0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); $('#scDate').value = scDateVal(sc.t0); scDayTxt(); scWeather(); scDrawTrack(); }
function scNow() { const n = Date.now(); scSetDate(n); scSetHour((n - sc.t0) / 36e5); }

function scWxTxt(m) { const x = scWxAt(); $('#scWx').textContent = m || (sc.wx && sc.wx.none) || (x ? `${hhmm(Math.floor(sc.hour))} ${WMO(x.w)} · ${Math.round(x.t)}° · 구름 ${x.c}%${x.p != null ? ` · 비 올 확률 ${x.p}%` : ''}` : '날씨 불러오는 중…'); }
async function scWeather() { const d = scDateVal(sc.t0), la = sc.lat.toFixed(2), lo = sc.lon.toFixed(2), key = `${la},${lo},${d}`; if (sc.wxKey === key) return; sc.wxKey = key; sc.wx = null; scWxTxt();
  const days = Math.round((sc.t0 - new Date(new Date().toDateString()).getTime()) / 864e5);
  if (days > 15 || days < -90) { sc.wx = { none: days > 15 ? '날씨 예보는 16일 뒤까지만 있어요' : '석 달보다 지난 날씨는 없어요' }; scWxTxt(); return; }
  try { const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 9000);
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&hourly=temperature_2m,cloud_cover,precipitation_probability,weather_code&timezone=auto&start_date=${d}&end_date=${d}`, { signal: ctl.signal });
    clearTimeout(tm); const j = await r.json(), h = j && j.hourly; if (sc.wxKey !== key) return; if (!h || !Array.isArray(h.cloud_cover)) throw 0;
    sc.wx = { t: h.temperature_2m.map(Number), c: h.cloud_cover.map(Number), p: (h.precipitation_probability || []).map(Number), w: h.weather_code.map(Number) }; }
  catch (e) { if (sc.wxKey === key) { sc.wx = { none: '날씨를 불러오지 못했어요 (인터넷 연결을 확인해 주세요)' }; sc.wxKey = ''; } }
  scWxTxt(); scDrawTrack(); }

function parseCube(txt) { let n = 0; const v = [];
  for (const line of String(txt).split(/\r?\n/)) { const s = line.trim(); if (!s || s[0] === '#') continue; const w = s.split(/\s+/);
    if (w[0] === 'LUT_3D_SIZE') n = +w[1]; else if (w[0] === 'LUT_1D_SIZE') throw new Error('1D'); else if (/^[-+.\d]/.test(w[0]) && w.length >= 3) v.push(+w[0], +w[1], +w[2]); }
  if (!(n >= 2 && n <= 65) || v.length !== n * n * n * 3 || v.some(x => !isFinite(x))) throw new Error('bad');
  const d = new Uint8Array(n * n * n * 4);
  for (let i = 0; i < n * n * n; i++) { const r = i % n, g = Math.floor(i / n) % n, b = Math.floor(i / (n * n)), o = (g * n * n + b * n + r) * 4;
    for (let k = 0; k < 3; k++) d[o + k] = Math.round(clamp(v[i * 3 + k], 0, 1) * 255); d[o + 3] = 255; }
  return { n, data: d }; }
async function scLooks() { try { sc.looks = (await lookTx('readonly', s => s.getAll())) || []; } catch (e) { sc.looks = []; }
  if (sc.opt.look && !sc.looks.some(l => l.id === sc.opt.look)) sc.opt.look = null; scLookList(); glLut(sc.looks.find(l => l.id === sc.opt.look) || null); scMenuDots(); }
function scLookList() { const cur = sc.opt.look, item = (id, name) => `<div class="sc-look"><button type="button" role="radio" data-look="${esc(id)}" aria-checked="${cur === id || (!cur && !id)}">${esc(name)}</button>${id ? `<button type="button" class="sc-del" data-lookdel="${esc(id)}" aria-label="${esc(name)} 지우기">✕</button>` : ''}</div>`;
  $('#scLooks').innerHTML = item('', '없음') + sc.looks.map(l => item(l.id, l.name)).join('') + (sc.looks.length ? '' : '<p class="sc-note">아직 가져온 룩이 없어요.</p>');
  $('#scLookMix').disabled = !cur; $('#scLookMix').value = Math.round(sc.opt.mix * 100); $('#scLookMixOut').textContent = Math.round(sc.opt.mix * 100) + '%'; }
$('#scLooks').addEventListener('click', async e => { const d = e.target.closest('[data-lookdel]'), b = e.target.closest('[data-look]');
  if (d) { await lookTx('readwrite', s => s.delete(d.dataset.lookdel)).catch(() => {}); if (sc.opt.look === d.dataset.lookdel) sc.opt.look = null; scKeep(); return scLooks(); }
  if (b) { sc.opt.look = b.dataset.look || null; scKeep(); scLookList(); glLut(sc.looks.find(l => l.id === sc.opt.look) || null); scMenuDots(); } });
$('#scLookFile').onchange = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
  if (f.size > 20e6) return toast('룩 파일이 너무 커요 (20MB까지)');
  if (!sc.gl) return toast('이 폰에서는 룩을 화면에 입힐 수 없어요 (WebGL 없음)');
  try { const o = parseCube(await f.text()), id = 'look' + Date.now(); await lookTx('readwrite', s => s.put({ id, name: f.name.replace(/\.cube$/i, '').slice(0, 60), n: o.n, data: o.data }));
    sc.opt.look = id; scKeep(); await scLooks(); toast('룩을 가져왔어요'); }
  catch (x) { toast(x && x.message === '1D' ? '1D LUT은 못 써요. 3D LUT(.cube)을 골라 주세요' : '읽을 수 없는 .cube 파일이에요'); } };
$('#scLookMix').oninput = e => { sc.opt.mix = +e.target.value / 100; $('#scLookMixOut').textContent = Math.round(sc.opt.mix * 100) + '%'; scKeep(); };

$('#scHide').onclick = () => { scSideShow(false); $('#scSideOpen').focus(); };
$('#scSideOpen').onclick = () => { scSideShow(true); $('#scHide').focus(); };

/* the side: the tool list, or one tool's panel */
function scMenuDots() { const on = { sun: sc.opt.sun, guide: Object.values(sc.opt.g).some(Boolean), fc: sc.opt.fc, look: !!sc.opt.look };
  document.querySelectorAll('#scMenu [data-tool]').forEach(b => b.classList.toggle('on', !!on[b.dataset.tool]));
  document.querySelectorAll('#scout [data-on]').forEach(b => b.setAttribute('aria-pressed', !!sc.opt[b.dataset.on]));
  document.querySelectorAll('#scout [data-g]').forEach(b => b.setAttribute('aria-pressed', !!sc.opt.g[b.dataset.g])); }
function scTool(t) { sc.tool = t; $('#scMenu').hidden = !!t; $('#scSide').classList.toggle('tool', !!t); document.querySelectorAll('#scSide .sc-tool').forEach(s => { s.hidden = s.dataset.tool !== t; });
  if (t === 'sun') requestAnimationFrame(scDrawTrack); if (t === 'phone') scDevList(); const f = t ? $(`#scSide .sc-tool[data-tool="${t}"] .sc-back`) : $(`#scMenu [data-tool]`); if (f) f.focus(); }
$('#scSide').addEventListener('click', e => { const m = e.target.closest('#scMenu [data-tool]'); if (m) return scTool(m.dataset.tool);
  if (e.target.closest('[data-back]')) { const t = sc.tool; scTool(null); const b = $(`#scMenu [data-tool="${t}"]`); if (b) b.focus(); return; }
  const o = e.target.closest('[data-on]'); if (o) { sc.opt[o.dataset.on] = !sc.opt[o.dataset.on]; if (o.dataset.on === 'fc' && !sc.gl) { sc.opt.fc = false; toast('이 폰에서는 폴스컬러를 쓸 수 없어요 (WebGL 없음)'); } scKeep(); return scMenuDots(); }
  const g = e.target.closest('[data-g]'); if (g) { sc.opt.g[g.dataset.g] = !sc.opt.g[g.dataset.g]; scKeep(); scMenuDots(); } });
$('#scLegend').innerHTML = SC_FC.map(([c, r, n]) => `<li><i style="background:${c}"></i>${r}${n ? ` · ${n}` : ''}</li>`).join('') + '<li><i style="background:#888"></i>그 밖: 흑백</li>';

/* the phone's cameras (iPhone lists its wide, ultra-wide and telephoto separately) */
async function scDevList() { try { const all = await navigator.mediaDevices.enumerateDevices(); sc.devs = all.filter(d => d.kind === 'videoinput' && !/front|전면|facetime|user/i.test(d.label)); } catch (e) { sc.devs = []; }
  const man = sc.opt.lens === 'manual';
  $('#scDevs').innerHTML = sc.devs.length ? `<button type="button" role="radio" data-dev="auto" aria-checked="${!man}">자동</button>` + sc.devs.map((d, i) => `<button type="button" role="radio" data-dev="${esc(d.deviceId)}" aria-checked="${man && d.deviceId === sc.dev}">${esc(d.label || `카메라 ${i + 1}`)}</button>`).join('') : '<p class="sc-note">카메라 목록을 볼 수 없어요.</p>';
  $('#scEq').dataset.def = devEq((sc.devs.find(d => d.deviceId === sc.dev) || {}).label); $('#scEq').value = scEq(); $('#scEqOut').textContent = scFmtF(scEq()); }
$('#scDevs').addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (!b) return;
  if (b.dataset.dev === 'auto') { sc.opt.lens = 'auto'; scKeep(); sc.L = null; scDevList(); return; }
  sc.opt.lens = 'manual'; scKeep(); (b.dataset.dev !== sc.dev ? scStart(b.dataset.dev) : Promise.resolve()).then(scDevList); });
function scAuto(nx, ny) { if (sc.opt.lens === 'manual' || sc.rec || sc.switching || !sc.on) return;
  const c = sc.devs.filter(d => d.label && !scVirt(d.label)).map(d => ({ id: d.deviceId, t: 34.62 / 2 / (sc.eqs[d.deviceId] || devEq(d.label)) })); if (c.length < 2) return;
  const ok = c.filter(x => x.t >= nx * 0.995 && x.t * 0.75 >= ny * 0.995), pick = ok.length ? ok.reduce((a, b) => b.t < a.t ? b : a) : c.reduce((a, b) => b.t > a.t ? b : a);
  if (pick.id === sc.dev) return; sc.switching = true; scStart(pick.id).finally(() => { sc.switching = false; sc.L = null; }); }
$('#scEq').oninput = e => { sc.eqs[sc.dev || 'main'] = +e.target.value; $('#scEqOut').textContent = scFmtF(+e.target.value); scKeep(); sc.L = null; };
// the compass is often a few degrees off (and points at magnetic north): aiming the frame centre at the real sun and tapping fixes it
$('#scSunFix').onclick = () => { const lk = scLook(); if (!lk || !sc.abs) return toast('나침반 신호가 없어요');
  const s = sunAt(sc.lat, sc.lon, Date.now()); if (s.el < -1) return toast('해가 떠 있을 때 할 수 있어요');
  const d = wrap180(lk.yaw - s.az); sc.off = wrap180(sc.off - d); scKeep(); sc.R = null; scNow(); toast(`나침반을 ${Math.round(d)}° 맞췄어요`); };

/* camera · codec · lens · aspect */
function scRigFill() { const S = scS(), same = x => x.b === S.b && x.name === S.name, seen = new Set();
  $('#scCam').innerHTML = CAM_BRANDS.map(b => `<optgroup label="${esc(b)}">${SENSORS.filter(x => x.b === b && !seen.has(b + '|' + x.name) && seen.add(b + '|' + x.name)).map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
  $('#scCam').value = (SENSORS.find(same) || S).id;
  $('#scMode').innerHTML = SENSORS.filter(same).map(x => { const r = SENSOR_RES[x.id]; return `<option value="${esc(x.id)}">${esc(x.mode)}${r ? ` · ${r[0]}×${r[1]}` : ''}</option>`; }).join(''); $('#scMode').value = S.id;
  $('#scKit').innerHTML = LENS_BRANDS.map(b => `<optgroup label="${esc(b)}">${KITS.filter(k => lensBrandOf(k) === b).map(k => `<option value="${esc(k.id)}">${esc(k.name)}</option>`).join('')}</optgroup>`).join(''); $('#scKit').value = sc.kit;
  $('#scAsp').innerHTML = ASPECTS.map(a => `<option value="${a.k}">${a.k}</option>`).join('') + `<option value="native">센서 그대로 (${fmt(S.w / S.h, 2)}:1)</option>`; $('#scAsp').value = sc.aspK === `${fmt(S.w / S.h, 2)}:1` ? 'native' : sc.aspK;
  scRigList(); }
// the camera and the lens are found in the same C5 list as in the drawer; the list stays open, so another one can be tried on the picture
const scSet = (id, v) => { const el = $(id); el.value = v; el.dispatchEvent(new Event('change')); };
const scPk = { cam: picker(null, $('#scCamPk'), { ...PK_CAM, hint: '카메라 찾기', own: true, embed: true, cur: () => sc.cam, pick: (b, id) => { const S = SENSORS.find(x => x.id === id); scSet('#scCam', SENSORS.find(x => x.b === S.b && x.name === S.name).id); scSet('#scMode', id); } }),
  lens: picker(null, $('#scLensPk'), { ...PK_LENS, hint: '렌즈 찾기', own: true, embed: true, cur: () => sc.kit, pick: (b, id) => scSet('#scKit', id) }) };
function scRigList() { const S = scS(), k = scK(), t = scRig.tab, nat = `${fmt(S.w / S.h, 2)}:1`, key = [t, sc.cam, sc.kit, sc.aspK].join('|');
  $('#scRtCam').textContent = S.name; $('#scRtLens').textContent = `${k.name.replace(/ \(.*\)$/, '')} ${scFmtF(sc.f)}`; $('#scRtAsp').textContent = sc.aspK;
  if (key === scRig.key) return; const turned = !scRig.key || scRig.key.split('|')[0] !== t; scRig.key = key; // drawn again only when the tab or the choice changes: what is being typed stays
  document.querySelectorAll('#scRig [data-rt]').forEach(x => x.setAttribute('aria-selected', x.dataset.rt === t));
  $('#scCamPk').hidden = t !== 'cam'; $('#scLensPk').hidden = t !== 'lens'; $('#scAspPk').hidden = t !== 'asp';
  if (scPk[t]) return turned ? scPk[t].open() : scPk[t].redraw();
  const btn = (v, label, on) => `<button type="button" data-ra="${esc(v)}" aria-pressed="${!!on}">${esc(label)}</button>`;
  $('#scAspPk').innerHTML = ASPECTS.map(a => btn(a.k, a.k, a.k === sc.aspK)).join('') + btn('native', `센서 ${nat}`, sc.aspK === nat); }
$('#scRig').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.rt) scRig.tab = d.rt; else if (d.ra) { const p = d.ra; scSet('#scAsp', p); scRigList(); const n = $(`#scAspPk [data-ra="${p}"]`); if (n) n.focus({ preventScroll: true }); return; } else return; scRigList(); });
// a phone keyboard lifts the list above itself
if (window.visualViewport) visualViewport.addEventListener('resize', () => { const k = innerHeight - visualViewport.height; $('#scRig').style.bottom = k > 80 ? k + 'px' : ''; });
$('#scRigBtn').onclick = () => { const p = $('#scRig'), open = p.hidden; p.hidden = !open; $('#scRigBtn').setAttribute('aria-expanded', open); if (open) { scRig.key = null; scRigFill(); const t = $(`#scRig [data-rt="${scRig.tab}"]`); if (t) t.focus(); } };
$('#scCam').onchange = e => { sc.cam = e.target.value; scRigFill(); sc.L = null; };
$('#scMode').onchange = e => { sc.cam = e.target.value; scRigFill(); sc.L = null; };
$('#scKit').onchange = e => { sc.kit = e.target.value; scSetF(sc.f); if (!$('#scRig').hidden) scRigList(); };
$('#scAsp').onchange = e => { const S = scS(), v = e.target.value, a = ASPECTS.find(x => x.k === v); sc.asp = a ? a.v : S.w / S.h; sc.aspK = a ? a.k : `${fmt(S.w / S.h, 2)}:1`; sc.L = null; };
$('#scUseCam').onclick = () => { const S = scS(), k = scK(), a = ASPECTS.find(x => x.k === sc.aspK);
  setSel($('#camBrand'), S.b); setSel($('#sensorSel'), S.id); setSel($('#lensBrand'), lensBrandOf(k)); setSel($('#kitSel'), k.id); setF(sc.f); if (a) { state.aspect = a.k; vsz = null; }
  changed(true, true); toast(`이 샷: ${S.name} ${S.mode} · ${k.name} ${scFmtF(sc.f)}${a ? ` · ${a.k}` : ''}`); };
$('#scUseSun').onclick = () => { const d = new Date(sc.t0), sn = state.set.sun, lk = scLook(), x = scWxAt();
  sn.on = true; sn.month = d.getMonth() + 1; sn.hour = Math.round(sc.hour * 4) / 4; if (x) sn.wx = x.c < 30 ? 'clear' : x.c < 75 ? 'partly' : 'overcast';
  // the way the phone faces becomes the way this shot's camera faces, so the sun falls on the set from the real side
  const turned = !!(lk && sc.abs && performance.now() - sc.oriT < 2000); if (turned) sn.north = Math.round(((cur().cam.pan - lk.yaw) % 360 + 360) % 360);
  changed(true); toast(`세트의 해: ${sn.month}월 ${hhmm(sn.hour)}${x ? ` · ${WEATHER[sn.wx]}` : ''}${turned ? ' · 방향도 폰이 향한 쪽으로' : ''}${Math.abs(sc.lat - LAT) > 3 ? ' (세트의 해는 서울 위도로 계산해요)' : ''}`); };

$('#scFm').onclick = () => scStep(-1); $('#scFp').onclick = () => scStep(1);
// the same keys as every slider: arrows one lens, Shift 1 mm (where the lens can give it), PageUp / PageDown three lenses, Home / End; Enter types
$('#scF').addEventListener('keydown', e => { const k = e.key, fl = scFocals(), d = k === 'ArrowLeft' || k === 'ArrowDown' ? -1 : k === 'ArrowRight' || k === 'ArrowUp' ? 1 : 0;
  if (d) { if (e.shiftKey && (scK().type === 'zoom' || !(scK().f && scK().f.length))) scSetF(sc.f + d); else scStep(d); } else if (k === 'PageUp') scStep(3); else if (k === 'PageDown') scStep(-3);
  else if (k === 'Home') scSetF(fl[0]); else if (k === 'End') scSetF(fl[fl.length - 1]); else if (k === 'Enter' || k === ' ') c2Edit(e.currentTarget); else return; e.preventDefault(); });
{ let d0 = null; const f = $('#scF');
  f.addEventListener('pointerdown', e => { d0 = { x: e.clientX, f: sc.f, moved: false }; f.setPointerCapture(e.pointerId); });
  // the scale is dragged, as on the lens ring of the main screen: the finger going right lowers the number; a press without a drag opens typing
  f.addEventListener('pointermove', e => { if (!d0 || (!d0.moved && Math.abs(e.clientX - d0.x) <= 4)) return; d0.moved = true; scSetF(d0.f * Math.pow(2, (d0.x - e.clientX) / 90)); });
  f.addEventListener('pointerup', () => { const t = d0 && !d0.moved; d0 = null; if (t) f.addEventListener('click', () => c2Edit(f), { once: true }); }); f.addEventListener('pointercancel', () => { d0 = null; }); }
{ const v = $('#scView'), P = sc.ptr; let pin = null; const dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  v.addEventListener('pointerdown', e => { P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 2) pin = { d: dist(), f: sc.f }; });
  v.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pin && P.size === 2) scSetF(pin.f * dist() / pin.d); });
  const up = e => { P.delete(e.pointerId); if (P.size < 2) pin = null; }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); }

/* the time line */
{ const t = $('#scTrack'), at = e => { const r = t.getBoundingClientRect(); return clamp((e.clientY - r.top - 12) / (r.height - 24) * 24, 0, 24); }; let drag = false;
  t.addEventListener('pointerdown', e => { if (e.target.closest('#scNow')) return; drag = true; t.setPointerCapture(e.pointerId); scSetHour(Math.round(at(e) * 12) / 12); });
  t.addEventListener('pointermove', e => { if (drag) scSetHour(Math.round(at(e) * 12) / 12); });
  t.addEventListener('pointerup', () => { drag = false; }); t.addEventListener('pointercancel', () => { drag = false; });
  t.addEventListener('keydown', e => { const s = e.shiftKey ? 1 / 60 : 1 / 12, d = { ArrowUp: s, ArrowRight: s, ArrowDown: -s, ArrowLeft: -s, PageUp: 1, PageDown: -1, Home: -24, End: 24 }[e.key]; if (d != null) { e.preventDefault(); scSetHour(sc.hour + d); } }); }
$('#scNow').onclick = scNow;
$('#scDate').onchange = e => { const [y, m, d] = (e.target.value || '').split('-').map(Number); if (y && m && d) scSetDate(new Date(y, m - 1, d).getTime()); };

/* capture: a photo of the frame, or a video of it (with sound when the microphone is allowed) */
function scSaveFile(b, name) { sc.lastBlob = b; const file = new File([b], name, { type: b.type });
  const dl = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); };
  if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(x => { if (!x || x.name !== 'AbortError') dl(); }); else dl(); }
function scPhoto() { const L = sc.L, v = $('#scVid'); if (!L || !v.videoWidth) return toast('카메라 화면이 아직 없어요');
  const w = scOutW(4096), h = Math.round(w * L.fh / L.fw / 2) * 2, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
  const o = sc.gl && glFrame(false, true) ? scGLAt(w, h, L.tH * L.z, L.tV * L.z) : null; if (o) { c.drawImage(o, 0, 0, w, h); } else scGrab(c, w, h);
  const fl = $('#scView'); fl.animate && fl.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 180 });
  scToShot(cv, w, h); galAdd(cv); }
// the picture also goes on the shot that is open, as its location photo, with what took it and where
function scToShot(src, w, h) { if (!projId || !state || !state.shots) return; const s = cur(), i = state.shots.indexOf(s); if (!s) return;
  const k = Math.min(1, 960 / w), t = document.createElement('canvas'); t.width = Math.round(w * k); t.height = Math.round(h * k); t.getContext('2d').drawImage(src, 0, 0, w, h, 0, 0, t.width, t.height);
  const lk = scLook(); s.ref = { img: t.toDataURL('image/jpeg', 0.8), t: Date.now(), cam: scS().name, lens: `${scK().name} ${scFmtF(sc.f)}`, asp: sc.aspK, ...(sc.geo ? { lat: +sc.lat.toFixed(5), lon: +sc.lon.toFixed(5) } : {}), ...(lk && sc.abs ? { dir: Math.round(lk.yaw) } : {}) };
  changed(true); toast(`S${String(i + 1).padStart(2, '0')}에 저장`); }
// what took the picture, kept with it: camera, format, frame, lens and its angles of view, tilt and heading, place
function scMeta() { const S = scS(), k = scK(), Ln = scLens(), lk = scLook(), f = sc.f, deg = x => +(2 * Math.atan(x / 2 / f) / DEG).toFixed(1);
  const fl = k.type === 'zoom' ? k.range : k.f && k.f.length > 1 ? [Math.min(...k.f), Math.max(...k.f)] : null;
  return { cam: S.name, mode: S.mode, asp: sc.aspK, lens: k.id === 'free' ? '' : k.name, range: fl ? `${fl[0]} - ${fl[1]}mm` : '', f: scFmtF(f),
    h: deg(Ln.ia.iw), v: deg(Ln.ia.ih), d: deg(Math.hypot(Ln.ia.iw, Ln.ia.ih)), ...(lk ? { tilt: Math.round(lk.pitch) } : {}), ...(lk && sc.abs ? { dir: Math.round(lk.yaw) } : {}),
    ...(sc.geo ? { lat: +sc.lat.toFixed(5), lon: +sc.lon.toFixed(5) } : {}) }; }
function galAdd(cv) { const meta = scMeta(), t = Date.now(), k = Math.min(1, 320 / cv.width), th = document.createElement('canvas'); th.width = Math.round(cv.width * k); th.height = Math.round(cv.height * k);
  th.getContext('2d').drawImage(cv, 0, 0, th.width, th.height); const thumb = th.toDataURL('image/jpeg', 0.7);
  cv.toBlob(async b => { if (!b) return; sc.lastBlob = b; const r = { id: 'p' + t, t, blob: b, thumb, meta };
    try { await galTx('readwrite', s => s.put(r)); } catch (e) { return toast('갤러리에 저장하지 못했어요'); }
    keepData(); gal.list.unshift(r); galThumb(); if (!$('#scGal').hidden) galGrid(); toast('갤러리에 저장'); }, 'image/jpeg', 0.92); }
async function galLoad() { try { gal.list = ((await galTx('readonly', s => s.getAll())) || []).sort((a, b) => b.t - a.t); } catch (e) { gal.list = []; } galThumb(); }
function galThumb() { const im = $('#scGalTh'), r = gal.list[0]; im.hidden = !r; if (r) im.src = r.thumb; }
function galGrid() { $('#scGalN').textContent = gal.list.length ? `${gal.list.length}장` : '';
  $('#scGalGrid').innerHTML = gal.list.length ? gal.list.map(r => `<button type="button" data-gid="${r.id}" aria-label="${new Date(r.t).toLocaleString('ko-KR')} 사진"><img src="${r.thumb}" alt=""></button>`).join('') : '<p>찍은 사진이 여기에 모여요</p>'; }
function galOpen(on) { const p = $('#scGal'); p.hidden = !on; $('#scGalBtn').setAttribute('aria-expanded', on); if (on) { galShow(null); galGrid(); $('#scGalBack').focus(); } else $('#scGalBtn').focus(); }
async function galShow(r) { gal.cur = r; $('#scGalOne').hidden = !r; $('#scGalGrid').hidden = !!r; $('#scGalT').textContent = r ? new Date(r.t).toLocaleString('ko-KR') : '갤러리';
  const im = $('#scGalImg'); if (im.src.startsWith('blob:')) URL.revokeObjectURL(im.src); im.removeAttribute('src');
  if (r) { const b = await galExport(r); if (gal.cur === r) im.src = URL.createObjectURL(b); } }
/* the downloaded picture: the photo over a white bar — app and time | camera, format, frame / lens, range, angles of view | focal length | tilt, heading, compass */
async function galExport(r) { const im = await createImageBitmap(r.blob), w = im.width, h = im.height, m = r.meta, u = w / 2000, bh = Math.round(170 * u);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h + bh; const c = cv.getContext('2d'); c.drawImage(im, 0, 0); if (im.close) im.close();
  c.fillStyle = '#fff'; c.fillRect(0, h, w, bh); c.textBaseline = 'alphabetic';
  const F = (wt, px, fam) => `${wt} ${Math.round(px * u)}px ${fam === 'n' ? '"Pretendard Variable",sans-serif' : '"Pretendard Variable",sans-serif'}`;
  const d = new Date(r.t), when = d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' at ' + d.toLocaleTimeString('en-US');
  const l1 = [m.cam, m.mode, m.asp].filter(Boolean).join('  |  '), l2 = [m.lens, m.range, `H: ${m.h}°  V: ${m.v}°  D: ${m.d}°`].filter(Boolean).join('  |  ');
  const y1 = h + 86 * u, y2 = h + 128 * u, pad = 34 * u, hasT = m.tilt != null, hasD = m.dir != null, R = 56 * u;
  // right to left: compass, heading, tilt, focal length, then the camera block (shrunk if it would run into the name)
  let x = w - pad; const cx = x - R; if (hasD) x -= 2 * R + 40 * u;
  const col = (top, bot) => { c.font = F(600, 26); const tw = Math.max(c.measureText(top).width, (c.font = F(400, 26), c.measureText(bot).width)); const mx = x - tw / 2;
    c.textAlign = 'center'; c.fillStyle = '#111'; c.font = F(600, 26); c.fillText(top, mx, y1 - 10 * u); c.font = F(400, 26); c.fillText(bot, mx, y2 - 6 * u); x -= tw + 60 * u; };
  if (hasD) { const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], cy = h + bh / 2;
    c.lineWidth = 3 * u; c.strokeStyle = '#9a9a9a'; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    // the needle: red to north as seen from the way the camera faces (up = the camera's heading)
    const a = -m.dir * Math.PI / 180, nx = Math.sin(a), ny = -Math.cos(a), px = -ny, py = nx, L = R * 0.72, Wd = R * 0.13;
    c.fillStyle = '#d32f2f'; c.beginPath(); c.moveTo(cx + nx * L, cy + ny * L); c.lineTo(cx + px * Wd, cy + py * Wd); c.lineTo(cx - px * Wd, cy - py * Wd); c.fill();
    c.fillStyle = '#9a9a9a'; c.beginPath(); c.moveTo(cx - nx * L, cy - ny * L); c.lineTo(cx + px * Wd, cy + py * Wd); c.lineTo(cx - px * Wd, cy - py * Wd); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, 4 * u, 0, Math.PI * 2); c.fill();
    x -= 20 * u; col(dirs[Math.round(((m.dir % 360) + 360) % 360 / 45) % 8], `${m.dir}°`); }
  if (hasT) col('TILT', `${m.tilt}°`);
  c.textAlign = 'right'; c.fillStyle = '#111'; c.font = F(700, 82, 'n'); c.fillText(m.f, x + 10 * u, h + 113 * u); x -= c.measureText(m.f).width + 40 * u;
  c.font = F(700, 38); const nameW = c.measureText('PREVIO').width; c.font = F(400, 24); const left = pad + Math.max(nameW, c.measureText(when).width) + 48 * u;
  c.font = F(500, 38); const w1 = c.measureText(l1).width; c.font = F(400, 26); const w2 = c.measureText(l2).width, k = Math.min(1, (x - left) / Math.max(w1, w2, 1));
  c.font = F(500, 38 * k); c.fillText(l1, x, y1 - 4 * u); c.fillStyle = '#333'; c.font = F(400, 26 * k); c.fillText(l2, x, y2);
  c.textAlign = 'left'; c.fillStyle = '#111'; c.font = F(700, 38); c.fillText('PREVIO', pad, y1 - 4 * u); c.fillStyle = '#333'; c.font = F(400, 24); c.fillText(when, pad, y2);
  if (m.lat != null) { c.fillStyle = '#888'; c.font = F(400, 18, 'n'); c.fillText(`${m.lat.toFixed(4)}, ${m.lon.toFixed(4)}`, pad, y2 + 30 * u); }
  return new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.92)); }
$('#scGalBtn').onclick = () => galOpen($('#scGal').hidden);
$('#scGalBack').onclick = () => gal.cur ? galShow(null) : galOpen(false);
$('#scGalGrid').addEventListener('click', e => { const b = e.target.closest('[data-gid]'); if (b) galShow(gal.list.find(r => r.id === b.dataset.gid)); });
$('#scGalSave').onclick = async () => { const r = gal.cur; if (!r) return; const b = await galExport(r), d = new Date(r.t);
  scSaveFile(b, `previo-${scDateVal(r.t)}-${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}.jpg`); };
$('#scGalDel').onclick = async () => { const r = gal.cur; if (!r) return; const btn = $('#scGalDel');
  if (!btn.dataset.sure) { btn.dataset.sure = 1; btn.textContent = '한 번 더 누르면 삭제'; setTimeout(() => { delete btn.dataset.sure; btn.textContent = '삭제'; }, 3000); return; }
  delete btn.dataset.sure; btn.textContent = '삭제'; try { await galTx('readwrite', s => s.delete(r.id)); } catch (e) {}
  gal.list = gal.list.filter(x => x !== r); galThumb(); galShow(null); galGrid(); }
/* a photo from the phone's own camera app (full sensor quality, its own processing): cut to this frame through the same lens model.
   Which of its lenses took it comes from the photo's EXIF (35mm-equivalent focal length), else the main lens. */
function exifEq(b) { try { const d = new DataView(b); if (d.getUint16(0) !== 0xFFD8) return 0; let o = 2;
  while (o + 10 < d.byteLength) { const m = d.getUint16(o), n = d.getUint16(o + 2);
    if (m === 0xFFE1 && d.getUint32(o + 4) === 0x45786966) { const t = o + 10, le = d.getUint16(t) === 0x4949, u16 = x => d.getUint16(x, le), u32 = x => d.getUint32(x, le);
      const tag = (p, want) => { const c = u16(t + p); for (let i = 0; i < c; i++) { const e = t + p + 2 + i * 12; if (u16(e) === want) return e; } return 0; };
      const ex = tag(u32(t + 4), 0x8769); if (!ex) return 0; const e = tag(u32(ex + 8), 0xA405); return e ? u16(e + 8) : 0; }
    if ((m & 0xFF00) !== 0xFF00 || m === 0xFFDA) break; o += 2 + n; } } catch (e) {} return 0; }
async function scNative(file) { const L = sc.L; if (!L) return;
  let img; try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { try { img = await createImageBitmap(file); } catch (x) { return toast('사진을 읽을 수 없어요'); } }
  let eq = 0; try { eq = exifEq(await file.slice(0, 262144).arrayBuffer()); } catch (e) {}
  const iw = img.width, ih = img.height, [tH, tV] = scPhoneTan(eq || sc.eqs.main || sc.eqs[(sc.devs[0] || {}).deviceId] || 26, iw, ih), z = Math.max(1, L.nx / tH, L.ny / tV);
  const w = Math.round(Math.min(iw * L.nx / (tH * z), 6000) / 2) * 2, h = Math.round(w * L.fh / L.fw / 2) * 2;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  let o = null; const G = sc.gl;
  if (G) { const gl = G.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.vt); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); o = scGLAt(w, h, tH * z, tV * z); } catch (e) {} }
  if (o) c.drawImage(o, 0, 0, w, h);
  else { const cw = iw * L.nx / (tH * z), s = w / cw; c.drawImage(img, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s); }
  if (img.close) img.close();
  scToShot(cv, w, h); galAdd(cv); if (z > 1.01) toast('사진 화각이 좁아요 · 0.5×로 찍어 주세요'); }
$('#scView').addEventListener('pointerdown', () => { if (sc.needTap) { sc.needTap = false; $('#scVid').play().catch(() => {}); } });
$('#scView').addEventListener('click', e => { if (!sc.marks || !sc.marks.length) return; const r = $('#scView').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const m = sc.marks.find(q => x >= q.x - 8 && x <= q.x + q.w + 8 && y >= q.y - 8 && y <= q.y + q.h + 8); if (m) { scSetF(m.f); scLayout(); } });
$('#scNatIn').onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) scNative(f); };
async function scRecStart() { if (sc.recBusy || sc.rec) return; const L = sc.L, v = $('#scVid'); if (!L || !v.videoWidth) return toast('카메라 화면이 아직 없어요');
  if (!window.MediaRecorder) return toast('이 브라우저는 동영상을 찍을 수 없어요');
  const w = scOutW(1920), h = Math.round(w * L.fh / L.fw / 2) * 2, c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d'); scGrab(ctx, w, h);
  const st = c.captureStream(30); let mic = null;
  sc.recBusy = true; try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) {} finally { sc.recBusy = false; }
  if (!sc.on || sc.rec) { if (mic) mic.getTracks().forEach(t => t.stop()); st.getTracks().forEach(t => t.stop()); return; }
  if (mic) mic.getAudioTracks().forEach(t => st.addTrack(t));
  const mime = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
  let mr; try { mr = new MediaRecorder(st, mime ? { mimeType: mime, videoBitsPerSecond: 12e6 } : undefined); } catch (e) { if (mic) mic.getTracks().forEach(t => t.stop()); st.getTracks().forEach(t => t.stop()); return toast('동영상을 찍을 수 없어요'); }
  const parts = []; mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
  mr.onstop = () => { if (mic) mic.getTracks().forEach(t => t.stop()); st.getTracks().forEach(t => t.stop()); const type = mr.mimeType || mime || 'video/webm', b = new Blob(parts, { type });
    if (b.size) scSaveFile(b, scName(/mp4/.test(type) ? 'mp4' : 'webm')); };
  sc.rec = { mr, c, ctx, t: performance.now() }; mr.start(1000); $('#scRec').hidden = false; $('#scShot').classList.add('rec'); $('#scShot').setAttribute('aria-label', '녹화 멈추기'); }
function scRecStop() { const r = sc.rec; if (!r) return; sc.rec = null; try { r.mr.stop(); } catch (e) {} $('#scRec').hidden = true; $('#scShot').classList.remove('rec'); $('#scShot').setAttribute('aria-label', sc.mode === 'video' ? '녹화 시작' : '사진 찍기'); }
$('#scShot').onclick = () => { if (sc.mode === 'photo') return scPhoto(); sc.rec ? scRecStop() : scRecStart(); };
$('#scout .sc-modes').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b || sc.rec) return; sc.mode = b.dataset.m;
  document.querySelectorAll('#scout .sc-modes [data-m]').forEach(x => x.setAttribute('aria-checked', x === b)); $('#scShot').classList.toggle('video', sc.mode === 'video');
  $('#scShot').setAttribute('aria-label', sc.mode === 'video' ? '녹화 시작' : '사진 찍기'); });

/* open / close */
async function scStart(id) { const msg = m => { $('#scMsg').hidden = !m; $('#scMsg').textContent = m || ''; };
  if (sc.stream) sc.stream.getTracks().forEach(t => t.stop()); sc.stream = null;
  const gen = sc.camGen = (sc.camGen || 0) + 1;
  try { if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw 0;
    const st = await navigator.mediaDevices.getUserMedia({ video: id ? { deviceId: { exact: id }, width: { ideal: 1920 } } : { facingMode: { ideal: 'environment' }, aspectRatio: { ideal: 4 / 3 }, width: { ideal: 1920 } }, audio: false });
    if (!sc.on || gen !== sc.camGen) { st.getTracks().forEach(t => t.stop()); return; }
    sc.stream = st; const tr = st.getVideoTracks()[0], s = tr && tr.getSettings ? tr.getSettings() : {}; sc.dev = s.deviceId || id || '';
    const v = $('#scVid'); v.srcObject = st; v.onloadedmetadata = () => { sc.L = null; }; await v.play().catch(() => {}); msg(''); }
  catch (e) { if (gen !== sc.camGen) return; msg('카메라를 켤 수 없어요. 브라우저 설정에서 카메라를 허용해 주세요. 해와 날씨는 그대로 볼 수 있어요.'); } }
async function scOpen() {
  // iPhone asks for the motion sensors on a tap
  try { if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch (e) {}
  sc.cam = SENSOR().id; sc.kit = KIT().id; sc.f = cur().f; sc.aspK = state.aspect; sc.asp = aspectV(); sc.R = null; sc.L = null; sc.iosOff = null; sc.acc = null;
  document.documentElement.classList.add('scouting'); $('#scout').hidden = false; sc.on = true;
  if (!sc.gl) sc.gl = glInit(); $('#scout').classList.toggle('gl', !!sc.gl);
  scTool(null); scMenuDots(); scLooks(); galLoad(); $('#scGal').hidden = true; scNow(); addEventListener(scOriEv(), scOri); $('#scout').classList.toggle('sideoff', sc.opt.side === false);
  try { const d = document; if (d.documentElement.requestFullscreen && !d.fullscreenElement && matchMedia('(pointer:coarse)').matches && !navigator.webdriver) { sc.fs = true; d.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => { sc.fs = false; }); } } catch (e) {}
  try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => { if (!sc.on) return; sc.lat = p.coords.latitude; sc.lon = p.coords.longitude; sc.geo = true; scDayTxt(); scWeather().catch(() => {}); scDrawTrack(); },
    () => { if (sc.on) toast('위치를 못 받아 서울 기준으로 계산해요'); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 600000 });
  scDraw(); await scStart(); await scDevList(); sc.L = null; }
function scClose() { if (!sc.on) return; scRecStop(); sc.on = false; cancelAnimationFrame(sc.raf); removeEventListener(scOriEv(), scOri);
  if (sc.stream) sc.stream.getTracks().forEach(t => t.stop()); sc.stream = null; $('#scVid').srcObject = null; $('#scout').hidden = true; $('#scRig').hidden = true; $('#scRigBtn').setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('scouting');
  try { if (sc.fs && document.fullscreenElement && !$('#app').classList.contains('fullscr')) document.exitFullscreen().catch(() => {}); } catch (e) {} sc.fs = false;
  try { if (screen.orientation && screen.orientation.lock && matchMedia('(display-mode: standalone)').matches) screen.orientation.lock('portrait').catch(() => {}); } catch (e) {}
  const n = sc.from && sc.from.isConnected ? sc.from : $('#appMenuBtn'); if (n) n.focus(); }
$('#scClose').onclick = scClose; $('#scTurnX').onclick = scClose;
document.addEventListener('keydown', e => { if (e.key !== 'Escape' || !sc.on || (e.target.matches && e.target.matches('.numedit'))) return; e.stopImmediatePropagation();
  if (!$('#scGal').hidden) { if (gal.cur) galShow(null); else galOpen(false); return; }
  if (!$('#scRig').hidden) { $('#scRig').hidden = true; $('#scRigBtn').setAttribute('aria-expanded', 'false'); $('#scRigBtn').focus(); } else if (sc.tool) scTool(null); else scClose(); }, true);
addEventListener('resize', () => { sc.L = null; if (sc.on && sc.tool === 'sun') requestAnimationFrame(scDrawTrack); });
$('#msScout').onclick = () => { sc.from = document.activeElement; scOpen(); };
$('#scoutOpen').onclick = () => { stopPlay(); kfReset(); sc.from = $('#scoutOpen'); scOpen(); }; // the scout from inside the editor too, not only from home
// full-screen viewport: the chrome steps aside; on devices that allow it the browser goes full screen too
function setFull(on) { $('#app').classList.toggle('fullscr', on); $('#fsBtn').setAttribute('aria-pressed', on); $('#fsBtn').setAttribute('aria-label', on ? '전체 화면 끝내기' : '뷰포트 전체 화면');
  const d = document, el = d.documentElement;
  try { if (on && el.requestFullscreen && !d.fullscreenElement) el.requestFullscreen().catch(() => {}); else if (!on && d.fullscreenElement && d.exitFullscreen) d.exitFullscreen().catch(() => {}); } catch (e) {}
  if (on) openPane(null); }
$('#fsBtn').onclick = () => setFull(!$('#app').classList.contains('fullscr'));
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && $('#app').classList.contains('fullscr')) setFull(false); });
document.addEventListener('keydown', e => { const t = e.target; if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
  if (e.key === 'F' && e.shiftKey && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setFull(!$('#app').classList.contains('fullscr')); }
  else if (e.key === 'Escape' && $('#app').classList.contains('fullscr') && !document.fullscreenElement) setFull(false); });
// inspector width on tablets and computers: drag its left edge; remembered on this device
{ const KEY = 'previo.drawerW', app = $('#app'), dr = $('#drawer'), h = document.createElement('div');
  h.className = 'dresize'; h.setAttribute('role', 'separator'); h.setAttribute('aria-orientation', 'vertical'); h.setAttribute('aria-label', '인스펙터 너비'); h.tabIndex = 0; dr.prepend(h);
  const setW = w => { w = Math.round(clamp(w, 320, Math.min(680, innerWidth * 0.6))); app.style.setProperty('--drawer-w', w + 'px'); return w; };
  try { const w = +localStorage.getItem(KEY); if (w) setW(w); } catch (e) {}
  let x0 = 0, w0 = 0;
  h.addEventListener('pointerdown', e => { x0 = e.clientX; w0 = dr.getBoundingClientRect().width; h.setPointerCapture(e.pointerId); h.classList.add('on'); });
  h.addEventListener('pointermove', e => { if (h.classList.contains('on')) setW(w0 + x0 - e.clientX); });
  const end = () => { if (!h.classList.contains('on')) return; h.classList.remove('on'); try { localStorage.setItem(KEY, Math.round(dr.getBoundingClientRect().width)); } catch (e) {} };
  h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
  h.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const w = setW(dr.getBoundingClientRect().width + (e.key === 'ArrowLeft' ? 24 : -24)); try { localStorage.setItem(KEY, w); } catch (er) {} }); }
syncNav(); syncSaveState();
// a lesson asked for from anywhere opens the tutorial scene first, then starts there
{ const sl0 = startLesson; startLesson = function (id, at) { if (isTutScene()) return sl0.call(this, id, at);
    const r = projects().find(p => p.title === TUT_SET.name);
    (r ? openProject(r.id) : Promise.resolve(false)).then(ok => { if (!ok) { newFromPreset(TUT_SET, TUT_SET.name); state.meta.tut = true; save(); } setTimeout(() => sl0.call(this, id, at), 450); }); }; }
// leaving the tutorial scene puts a running mission away (it picks up from the lesson list next time)
{ const al0 = afterLoad; afterLoad = function () { if (lessonCur && !isTutScene()) tutStop(); return al0.apply(this, arguments); }; }

/* ---------- call sheet: the shoot day's facts, who is called, and the shooting order with expected times ---------- */
const CALL0 = { date: '', time: '08:00', location: '', contact: '', note: '', prep: 20, per: 10 };
function callData() { const c = state.call = Object.assign({}, CALL0, plainObj(state.call) ? state.call : {});
  if (!c.location && state.meta && state.meta.location) c.location = state.meta.location; return c; }
const hm = m => { const t = Math.round(m); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(((t % 60) + 60) % 60).padStart(2, '0')}`; };
const inShot = (s, k) => k === 'A' || !!(s[k] && s[k].on);
// the first setup and every change of setup take `prep` minutes; each shot takes `per` minutes, or longer when its takes run longer
function callPlan() { const c = callData(), { of } = setupGroups(), [h, m] = String(c.time || '08:00').split(':').map(Number);
  let t = (h || 0) * 60 + (m || 0) + (+c.prep || 0), prev = null;
  const rows = state.shots.map((s, i) => ({ s, i })).sort((a, b) => (a.s.order || 0) - (b.s.order || 0)).map(({ s, i }, r) => { const g = of[s.id];
    if (prev !== null && g !== prev) t += +c.prep || 0; prev = g; const at = t; t += Math.max(+c.per || 0, Math.ceil((s.dur || 3) * (s.takes || 1) / 60)); return { s, i, r, g, at }; });
  return { c, rows, end: t }; }
function callDay(d) { if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return '미정'; const x = new Date(d + 'T00:00'); if (isNaN(x.getTime()) || x.getMonth() + 1 !== +d.slice(5, 7)) return '미정';
  return `${x.getFullYear()}년 ${x.getMonth() + 1}월 ${x.getDate()}일 (${'일월화수목금토'[x.getDay()]})`; }
function callHtml() { const { c, rows, end } = callPlan(), sn = i => 'S' + String(i + 1).padStart(2, '0');
  const cast = castKeys().map(k => ({ k, rs: rows.filter(x => inShot(x.s, k)) })).filter(x => x.rs.length);
  const fact = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
  return `<table class="cfacts">${fact('촬영일', esc(callDay(c.date)))}${fact('집합', esc(c.time || '미정'))}${fact('장소', esc(c.location || '미정'))}${c.contact ? fact('연락', esc(c.contact)) : ''}`
    + `${fact('시간대', esc(todLabel()))}${fact('분량', `${rows.length}컷 · 셋업 ${new Set(rows.map(x => x.g)).size}개 · 예상 종료 ${rows.length ? hm(end) : '—'}`)}</table>`
    + (c.note ? `<p class="cnote">${esc(c.note)}</p>` : '')
    + `<h3>출연</h3><table><thead><tr><th>배역</th><th>첫 컷 예상</th><th>컷</th></tr></thead><tbody>${cast.map(({ k, rs }) => `<tr><td>${esc(castLabel(k))}</td><td>${hm(rs[0].at)}</td><td>${rs.map(x => sn(x.i)).join(' ')}</td></tr>`).join('')}</tbody></table>`
    + `<h3>촬영 순서</h3><table><thead><tr><th>#</th><th>예상</th><th>셋업</th><th>샷</th><th>사이즈 · 렌즈</th><th>무빙</th><th>인물</th><th>길이</th><th>내용</th></tr></thead><tbody>`
    + rows.map(({ s, i, r, g, at }) => `<tr><td>${r + 1}</td><td>${hm(at)}</td><td>${setupName(g)}</td><td>${sn(i)}</td><td>${autoSize(s, optics(s)) || '—'} · ${fmt(s.f, s.f < 20 ? 1 : 0)}mm</td><td>${esc(moveName(s))}</td>`
      + `<td>${castKeys().filter(k => inShot(s, k)).map(k => esc(castName(k))).join(', ')}</td><td>${s.dur || 3}초${(s.takes || 1) > 1 ? ` × ${s.takes}` : ''}</td><td>${[s.action, s.dialogue].filter(Boolean).map(esc).join(' / ')}</td></tr>`).join('') + '</tbody></table>'; }
const CALL_IN = { cDate: 'date', cTime: 'time', cPlace: 'location', cContact: 'contact', cNote: 'note', cPrep: 'prep', cPer: 'per' };
function openCall() { if (play) stopPlay(); kfReset(); const c = callData(); for (const [id, k] of Object.entries(CALL_IN)) $('#' + id).value = c[k]; callC2(); $('#callPrev').innerHTML = callHtml(); $('#callModal').hidden = false; }
// the two minutes of the call sheet are C2 steppers over the hidden number fields: a step, a typed value and ↺ all go through the field
function callC2() { for (const [o, { id }] of Object.entries(CALL_C2)) { const el = $('#' + id), v = +el.value, def = CALL0[CALL_IN[id]], out = $('#' + o); if (out.textContent !== v + '분') out.textContent = v + '분'; out.classList.toggle('chg', v !== def);
  $(`#${id}M`).setAttribute('aria-disabled', v <= +el.min); $(`#${id}P`).setAttribute('aria-disabled', v >= +el.max); $(`[data-c2rs="${id}"]`).hidden = v === def; } }
function callSet(id, v) { const el = $('#' + id); el.value = clamp(v, +el.min, +el.max); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
$('.cform').addEventListener('click', e => { const b = e.target.closest('[data-c2]'), r = e.target.closest('[data-c2rs]');
  if (b) { const el = $('#' + b.dataset.c2), d = +b.dataset.d, s = Math.abs(d), v = +el.value; if (b.getAttribute('aria-disabled') === 'true') return; callSet(b.dataset.c2, d > 0 ? (Math.floor(v / s) + 1) * s : (Math.ceil(v / s) - 1) * s); }
  if (r) { const id = r.dataset.c2rs, was = +$('#' + id).value, c = CALL_C2[id + 'Out'], def = CALL0[CALL_IN[id]]; callSet(id, def); toast(`${c.name} 시간을 기본값 ${def}분으로 되돌렸어요`, { action: () => callSet(id, was), label: '실행 취소', name: `${c.name} 되돌리기 취소` }); $(`#${id}P`).focus(); } });
for (const [id, k] of Object.entries(CALL_IN)) { const el = $('#' + id);
  el.addEventListener('input', () => { const c = callData(); c[k] = el.type === 'number' ? clamp(+el.value || 0, 0, 240) : el.value; save(); callC2(); $('#callPrev').innerHTML = callHtml(); });
  el.addEventListener('change', () => histCommit()); }
function printCall() { const { c } = callPlan(); $('#callSheet').innerHTML = `<h1>${esc(state.title || 'PREVIO')} — 콜시트</h1><p class="mp-meta">${esc($('#sceneMeta').dataset.full || $('#sceneMeta').textContent)}</p>${callHtml()}`;
  document.body.classList.add('print-call'); const done = () => { document.body.classList.remove('print-call'); removeEventListener('afterprint', done); };
  addEventListener('afterprint', done); setTimeout(() => { window.print(); addEventListener('pointerdown', done, { once: true }); }, 200); }
$('#callBtn').onclick = () => { xMenu(false); openCall(); };
$('#callClose').onclick = () => { $('#callModal').hidden = true; };
$('#callPrintBtn').onclick = printCall;

/* ---------- script to shots: each line of a pasted script becomes a shot ----------
   scene headings (S#1. …, INT. …) start a scene, whose first shot is wide; 「이름: 대사」 (or a name on its own line over the line)
   is a line of dialogue framed on the speaker from the listener's side; anything else is action. */
const SCRIPT_MAX = 80;
const SCENE_RE = /^(S\s*#\s*\d+|#\s*\d+|씬\s*\d+|scene\s*\d+|INT[.\s]|EXT[.\s]|I\/E[.\s])/i, NAME_RE = /^[가-힣A-Za-z][가-힣A-Za-z0-9 .]{0,11}$/;
function parseScript(txt) { const lines = String(txt || '').replace(/\r/g, '').split('\n').map(l => l.trim()), out = [];
  const colon = l => { const m = l.match(/^([^:：]{1,12}?)\s*[:：]\s*(.+)$/); return m && NAME_RE.test(m[1].trim()) && !/^\d/.test(m[1]) ? { who: m[1].trim(), say: m[2].trim() } : null; };
  const speakers = new Set([...lines.map(colon).filter(Boolean).map(x => x.who), ...castKeys().map(k => (castOf(k).name || '').trim()).filter(Boolean)]);
  const alone = l => NAME_RE.test(l) && (speakers.has(l) || /^[A-Z][A-Z .]{1,11}$/.test(l));
  const line = (who, say) => { let how = ''; const p = say.match(/^\(([^)]*)\)\s*(.*)$/); if (p) { how = p[1].trim(); say = p[2].trim(); } if (say) out.push({ kind: 'line', who, say, how }); };
  for (let i = 0; i < lines.length; i++) { const l = lines[i]; if (!l) continue;
    if (SCENE_RE.test(l)) { out.push({ kind: 'scene', text: l }); continue; }
    const c = colon(l); if (c) { line(c.who, c.say); continue; }
    if (alone(l) && lines[i + 1] && !SCENE_RE.test(lines[i + 1]) && !colon(lines[i + 1])) { const say = [];
      while (lines[i + 1] && !SCENE_RE.test(lines[i + 1]) && !colon(lines[i + 1]) && !alone(lines[i + 1])) say.push(lines[++i]);
      line(l, say.join(' ')); continue; }
    out.push({ kind: 'action', text: l }); }
  return out; }
// speakers take the person already named so, else a person with no name yet, else a new person (8 at most)
function scriptCast(names) { const map = {}; state.cast = state.cast || {};
  for (const n of names) { const keys = castKeys(), taken = Object.values(map);
    let k = keys.find(k => (castOf(k).name || '').trim() === n) || keys.find(k => !(castOf(k).name || '').trim() && castOf(k).who !== 'dog' && !taken.includes(k));
    if (!k) { k = CAST_KEYS.find(x => !keys.includes(x)); if (k) { const j = CAST_KEYS.indexOf(k); state.cast[k] = { who: j % 2 ? 'f' : 'm', age: 'adult', outfit: 0 }; state.shots.forEach(sh => { if (!sh[k]) sh[k] = castSlot(sh, k); }); } }
    if (!k) continue; map[n] = k; if (!(castOf(k).name || '').trim()) (state.cast[k] = state.cast[k] || { ...CAST0[k] }).name = n; }
  return map; }
function scriptShots(beats, replace) { if (play) stopPlay(); kfReset();
  const map = scriptCast([...new Set(beats.filter(b => b.who).map(b => b.who))]), used = [...new Set(Object.values(map))];
  const base = JSON.parse(JSON.stringify(cur())); delete base.ref; Object.assign(base, { end: null, cross: false, move: 'static', takes: 1, action: '', dialogue: '', note: '' });
  for (const k of used) if (k !== 'A' && !(base[k] && base[k].on)) base[k] = { ...castSlot(base, k), on: true };
  const at = replace ? state.shots.length : state.sel + 1; let idx = at, fresh = true, heading = '', prev = null, n = 0;
  for (const b of beats) { if (b.kind === 'scene') { fresh = true; heading = b.text; continue; } if (n >= SCRIPT_MAX) break;
    const s = JSON.parse(JSON.stringify(base)); s.id = mkId(); s.order = replace ? n + 1 : nextOrder(); let k = 'A', size = fresh ? 'WS' : 'MS', other = null;
    if (b.kind === 'line') { k = map[b.who] || 'A'; s.dialogue = `${b.who}: ${b.say}`; if (b.how) s.action = `${b.who} (${b.how})`;
      other = used.find(x => x !== k && x === prev) || used.find(x => x !== k); if (!fresh) size = b.say.length > 40 ? 'CU' : 'MCU';
      s.dur = clamp(Math.round(b.say.length / 6) + 1, 2, 12); prev = k; }
    else { s.action = b.text; k = Object.keys(map).filter(nm => b.text.includes(nm)).map(nm => map[nm])[0] || prev || 'A'; s.dur = clamp(Math.round(b.text.length / 12) + 2, 3, 8); }
    if (fresh && heading) s.note = heading; fresh = false; s.afT = k;
    // dialogue: from the listener's side, 30° off the line between them, toward where the camera already is
    if (other && size !== 'WS' && s[k] && s[other]) { const p = s[k], q = s[other], L = Math.hypot(q.x - p.x, q.z - p.z) || 1, dx = (q.x - p.x) / L, dz = (q.z - p.z) / L;
      let px = dz, pz = -dx; if (px * (base.cam.x - p.x) + pz * (base.cam.z - p.z) < 0) { px = -px; pz = -pz; }
      const vx = dx * Math.cos(30 * DEG) + px * Math.sin(30 * DEG), vz = dz * Math.cos(30 * DEG) + pz * Math.sin(30 * DEG); s.cam.x = p.x + vx * 2; s.cam.z = p.z + vz * 2; }
    state.shots.splice(idx, 0, s); state.sel = idx++; n++; shotPlace({ size, angle: 'EYE', commit: false }); }
  if (replace) state.shots = state.shots.slice(at); state.sel = replace ? 0 : at;
  changed(true, true); return { n, people: used.length }; }
function scriptInfo() { const b = parseScript($('#scriptText').value), n = b.filter(x => x.kind !== 'scene').length, sc = b.filter(x => x.kind === 'scene').length, who = [...new Set(b.filter(x => x.who).map(x => x.who))];
  $('#scriptInfo').textContent = n ? `${Math.min(n, SCRIPT_MAX)}컷${sc ? ` · 씬 ${sc}개` : ''}${who.length ? ` · 인물 ${who.join(', ')}` : ''}${n > SCRIPT_MAX ? ` · 앞 ${SCRIPT_MAX}컷까지 만들어요` : ''}` : '대본을 붙여 넣으세요';
  $('#scriptGo').disabled = !n; }
$('#scriptBtn').onclick = () => { xMenu(false); $('#scriptModal').hidden = false; scriptInfo(); $('#scriptText').focus(); };
$('#scriptClose').onclick = () => { $('#scriptModal').hidden = true; };
$('#scriptText').addEventListener('input', scriptInfo);
$('#scriptGo').onclick = () => { const b = parseScript($('#scriptText').value); if (!b.some(x => x.kind !== 'scene')) return;
  const r = scriptShots(b, $('#scriptReplace').checked); $('#scriptModal').hidden = true; if (view === 'board') updateBoardIfOpen();
  toast(`대본으로 컷 ${r.n}개를 만들었어요${r.people ? ` · 인물 ${r.people}명` : ''}`, { label: '되돌리기', action: undo }); };
document.addEventListener('keydown', e => { if (e.key !== 'Escape' || (e.target.matches && e.target.matches('.numedit'))) return; for (const id of ['#callModal', '#scriptModal']) if (!$(id).hidden) { e.preventDefault(); e.stopImmediatePropagation(); $(id).hidden = true; } }, true);

/* ---------- 간편 모드 on a phone: a quieter 3D view ----------
   Only the view switch (three pictures: 3D · 모니터 · 탑) and the camera preview stay on the picture; full screen and the
   storyboard are in ☰, undo stays on the top bar. data-lite on a button is the word it carries here (the bridge reads it). Shot size and angle are already in the shot strip and the monitor readout; the camera tools live in the camera pane
   (the same buttons, by proxy); the compass shows only with the sun on. A lesson shows everything again, since it points at them. */
function liteOn() { return uiMode === 'simple' && small() && $('#coach').hidden; }
function syncLite() { const on = liteOn(); document.documentElement.classList.toggle('lite', on); liteFold(on); startRender(); renderAll(); }
// the shot strip starts as its one line here, until the person opens or folds it themselves (then their choice stands)
function liteFold(on) { let kept = null; try { kept = localStorage.getItem('framecontis.strip'); } catch (e) {} if (kept === null) { $('.shots').classList.toggle('folded', on); $('#stripToggle').setAttribute('aria-expanded', !on); wsz = null; vsz = null; } syncStripCur(); }
$('#appBoard').onclick = () => { appMenu(false); setView('board'); };
$('#appFull').onclick = () => { appMenu(false); if (view !== 'edit') setView('edit'); setFull(true); };
$('#shotSet').onclick = () => { shotMenu(false); openPane('shot'); };
// the folded switch opens a short list with names (the icons alone mean little to someone new); each item presses the real one
const MODE_HINT = { '3d': '세트를 둘러봐요', mon: '카메라에 찍히는 화면', top: '위에서 본 배치도' };
new MutationObserver(syncLite).observe($('#coach'), { attributes: true, attributeFilter: ['hidden'] });
phone.addEventListener('change', syncLite);
syncLite();

/* ---------- 간편 on a phone: the shot strip keeps ＋ 샷 and one ⋯ menu (전체 재생 · 복제 · 스토리보드 · 삭제); the top bar keeps the
   menu, the title, undo (redo only once there is something to redo) and export. The hidden buttons stay; the menu presses them. ---------- */
function shotMenu(o) { const m = $('#shotMenu'), b = $('#shotMore'); m.hidden = !o; b.setAttribute('aria-expanded', String(o)); if (!o) return;
  const r = (b.previousElementSibling && b.previousElementSibling.classList.contains('ax-host') ? b.previousElementSibling.firstElementChild : b) || b, br = r.getBoundingClientRect();
  m.style.right = Math.max(8, innerWidth - br.right) + 'px'; m.style.bottom = Math.max(8, innerHeight - br.top + 8) + 'px'; const f = m.querySelector('button'); if (f) f.focus(); }
$('#shotMore').addEventListener('click', () => shotMenu($('#shotMenu').hidden));
$('#shotMenu').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; shotMenu(false); const t = $(b.dataset.go); if (t) t.click(); });
$('#shotMenu').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); shotMenu(false); $('#shotMore').focus(); } });
document.addEventListener('pointerdown', e => { if (!$('#shotMenu').hidden && !e.target.closest('#shotMenu, #shotMore, [data-for="shotMore"]')) shotMenu(false); }, true);

/* ---------- the first time, on every screen and in both modes: one checklist 「처음 시작하기」 ----------
   A small chip on the picture opens the list; each item ticks itself off when it is done, and a one-line toast says what comes
   next. When all four are done the card offers the 9-chapter tutorial. It takes the place of the old five-stop guide
   (previo.guide1) and the phone-only list (previo.start3): anyone with either record, or who has started the tutorial
   (framecontis.tour2), is not asked again. (var: syncLite may ask before this block has run.) */
var START_KEY = 'previo.start4', startSt = null, startBase = null, startIv = 0;
const startMonPane = () => multi() && vpCamPane() >= 0; // the monitor is already one of the panes on a wide screen
var START = [
  { k: 'subj', t: '인물 옮기기', p: () => '3D에서 인물을 끌어 원하는 자리에 놓아요.' },
  { k: 'mon', t: '모니터 보기', p: () => startMonPane() ? '모니터 칸이 카메라에 찍히는 화면이에요. 카메라를 끌어 구도를 바꿔 봐요.' : `위의 ${phone.matches ? '화면 모양 ' : ''}「모니터」 단추로 카메라에 찍히는 화면을 봐요.` },
  { k: 'shot', t: '샷 추가', p: () => `마음에 들면 「${liteOn() ? '＋ 다음 컷' : '＋ 샷'}」으로 다음 컷을 더해요.` },
  { k: 'board', t: '보드 보기', p: () => liteOn() ? '왼쪽 위 ☰ 메뉴의 「스토리보드」에서 컷들을 모아 봐요.' : `${phone.matches ? '맨 위의 네 칸 모양 ' : ''}「보드」에서 컷들을 콘티처럼 모아 봐요.` } ];
function startLoad() { let raw = null; try { raw = localStorage.getItem(START_KEY); startSt = JSON.parse(raw || 'null'); } catch (e) {}
  if (!startSt || !Array.isArray(startSt.done)) { let seen = false; try { seen = ['previo.guide1', 'previo.start3', 'framecontis.tour2'].some(k => localStorage.getItem(k) != null); } catch (e) {}
    startSt = { done: [], off: seen }; if (seen) startSave(); } }
function startSave() { try { localStorage.setItem(START_KEY, JSON.stringify(startSt)); } catch (e) {} }
const startAll = () => !!startSt && START.every(x => startSt.done.includes(x.k));
// on: this project has a checklist going (also while its finish card waits to be closed); shown: on, and the edit screen is up
function startOnNow() { return !!startSt && !!startBase && !startSt.off && $('#startScreen').hidden && !isTutScene() && !sharedView; }
function startActive() { return startOnNow() && view === 'edit'; }
function startBaseline() { const s = cur(); startBase = s ? { a: [s.A.x, s.A.z], c: [s.cam.x, s.cam.z, s.cam.pan, s.cam.tilt], n: state.shots.length } : null; }
function startRender() { const box = $('#startList'); if (!box) return; const live = startOnNow(), on = live && view === 'edit'; box.hidden = !on; document.documentElement.classList.toggle('startlist', on);
  if (live) { if (!startIv) startIv = setInterval(startCheck, 500); } else { clearInterval(startIv); startIv = 0; }
  if (!on) { startOpen(false); return; }
  const d = startSt.done, now = (START.find(x => !d.includes(x.k)) || {}).k, fin = startAll(); $('#startN').textContent = `${d.length}/${START.length}`;
  $('#startCard').classList.toggle('fin', fin);
  $('#startItems').innerHTML = START.map(x => `<li class="${d.includes(x.k) ? 'ok' : x.k === now ? 'now' : ''}"><i aria-hidden="true"></i><span><b>${x.t}</b><small>${x.p()}</small></span></li>`).join('');
  $('#startFin').hidden = !fin; $('#startOff').textContent = fin ? '닫기' : '다 알아요 · 닫기'; }
function startCheck() { if (fp) return; /* the focus practice puts a scene of its own in place: nothing in it counts */ if (!startOnNow()) return startRender();
  if ($('#startList').hidden !== (view !== 'edit')) { startRender(); if (startAll() && view === 'edit') startOpen(true); } // back from the board: the finish card opens here
  if (startAll()) return; const s = cur(); if (!s) return; const d = startSt.done;
  const tick = k => { if (d.includes(k)) return; d.push(k); startSave(); const nx = START.find(x => !d.includes(x.k));
    if (nx) toast(`좋아요! 다음: ${nx.t}`); else if (view === 'edit') setTimeout(() => startOpen(true), 400); else toast('처음 시작하기를 다 했어요', { action: () => $('#startTut').click(), label: '튜토리얼 이어 하기' }); startRender(); };
  if (Math.hypot(s.A.x - startBase.a[0], s.A.z - startBase.a[1]) > 0.2) tick('subj');
  const camMoved = Math.hypot(s.cam.x - startBase.c[0], s.cam.z - startBase.c[1]) > 0.2 || Math.abs(s.cam.pan - startBase.c[2]) > 3 || Math.abs(s.cam.tilt - startBase.c[3]) > 3;
  if ((view === 'edit' && mode === 'mon' && !multi()) || (startMonPane() && camMoved)) tick('mon');
  if (state.shots.length > startBase.n) tick('shot');
  if (view === 'board') tick('board'); }
function startOpen(o) { const c = $('#startCard'); if (!c) return; c.hidden = !o; $('#startChip').setAttribute('aria-expanded', String(o)); document.documentElement.classList.toggle('startopen', o); }
$('#startChip').addEventListener('click', () => { startRender(); startOpen($('#startCard').hidden); });
$('#startOff').addEventListener('click', () => { const fin = startAll(); startSt.off = true; startSave(); startRender(); if (!fin) toast('처음 시작하기를 닫았어요. 튜토리얼은 ☰ 메뉴에 있어요'); });
$('#startTut').addEventListener('click', () => { startSt.off = true; startSave(); startRender(); startCourse(); });
$('#startCard').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); startOpen(false); $('#startChip').focus(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#startCard').hidden) { e.preventDefault(); e.stopImmediatePropagation(); startOpen(false); } }, true);
document.addEventListener('pointerdown', e => { if (!$('#startCard').hidden && !e.target.closest('#startList')) startOpen(false); }, true);
startLoad();
maybeTour = function () { startLoad(); if (startAll() && !startSt.off) { startSt.off = true; startSave(); } startBase = null; startRender(); // finished last time: the finish card does not come back
  if (!startSt.off && !isTutScene() && !sharedView) setTimeout(() => { startBaseline(); startRender(); if (startActive() && !startSt.done.length) startOpen(true); }, 700); };


