/* The larger part of the catalogue, and the pieces that shine: lamps, signs, screens, the lamps of a car. Loaded after data.js, whose tables it fills
   (PROPS, PROP_GROUPS, EN_PROP and the search words); beside that it only declares things at load. */

/* ---------- pieces with a model of their own (props/<type>.glb) ---------- */
// type: [name, width, depth and height in metres, its colour on the plan, what it is, its English name for the prompts, other words that find it]
//   top: small enough to stand on a table · on: 'wall' | 'ceil', hy: how high its foot hangs, drop: the length of its cord · back: its back goes to a wall · seat: it goes under a table (tbl) · plat: people may stand on it · flat: it lies on the ground
//   lamp: the light it gives at full. lm: lumens · K, or rgb for a coloured light · at: where the light comes from, seen from its foot · size: how large what shines is · dir: all | down | front | flat (a panel) | flatdown,
//     beam and tilt in degrees · near: how far from there its shadows begin · pts: several lights in one piece · out: on from dusk · off: placed with its light off · fire: its colour is not to be chosen · flame: [w, h] of a flame drawn there
//     glow: material → cd/m², or [cd/m², colour]
const MORE_PROPS = {
  '거실 · 침실': {
    greenchair: ['벨벳 팔걸이의자', 0.67, 0.66, 1.06, [0.03, 0.03, 0.02], { seat: 1 }, 'a green velvet antique armchair', '초록 의자, 앤티크 의자, 벨벳 의자'],
    sofa4: ['앤티크 2인 소파', 1.57, 0.66, 0.8, [0.21, 0.18, 0.15], { back: 1 }, 'an antique two-seat sofa', '러브시트, 클래식 소파'],
    cofmodern: ['모던 커피 테이블', 1.2, 0.6, 0.39, [0.26, 0.15, 0.07], { tbl: 1 }, 'a modern low coffee table', '소파 테이블, 거실 테이블'],
    coflow: ['앤티크 낮은 탁자', 1.54, 0.97, 0.52, [0.14, 0.22, 0.18], { tbl: 1 }, 'an antique low table', '소파 테이블, 다탁'],
    lowtable: ['낮은 나무 탁자', 0.92, 0.44, 0.53, [0.09, 0.05, 0.02], { tbl: 1 }, 'a low wooden table', '좌탁, 티테이블'],
    roundwood: ['짙은 원형 테이블', 0.8, 0.8, 0.75, [0.03, 0.01, 0.01], { tbl: 1 }, 'a dark round wooden table', '둥근 탁자, 원탁'],
    indtable: ['인더스트리얼 탁자', 0.77, 0.75, 0.64, [0.09, 0.08, 0.08], { tbl: 1 }, 'an industrial side table', '철제 탁자, 보조 테이블'],
    sidetall: ['원형 협탁', 0.38, 0.38, 0.76, [0.04, 0.01, 0.01], { tbl: 1 }, 'a tall round side table', '화분대, 보조 탁자'],
    console: ['앤티크 콘솔', 1.54, 0.59, 0.95, [0.01, 0.01, 0.01], { back: 1, tbl: 1 }, 'an antique carved console table', '현관 콘솔, 장식 탁자'],
    foldstool: ['접이식 나무 스툴', 0.53, 0.55, 0.44, [0.17, 0.11, 0.09], { seat: 1 }, 'a folding wooden stool', '간이 의자, 보조 의자'],
    pillows: ['쿠션', 0.94, 0.45, 0.45, [0.32, 0.08, 0.02], { top: 1 }, 'two throw pillows', '베개, 방석, 소파 쿠션'],
    steelshelf: ['철제 책장', 2.35, 0.72, 2.31, [0.14, 0.07, 0.03], { back: 1 }, 'an industrial steel and wood bookcase', '인더스트리얼 선반, 책꽂이'],
    dispshelf: ['큐브 책장', 1.08, 0.37, 1.56, [0.53, 0.32, 0.2], { back: 1 }, 'a cube bookcase', '책꽂이, 장식장, 칸막이 선반'],
    oldshelf: ['낡은 나무 선반장', 1.37, 0.58, 2.06, [0.23, 0.17, 0.14], { back: 1 }, 'a weathered wooden shelving unit', '진열장, 책꽂이'],
    olddrawer: ['빈티지 서랍장', 1.72, 1.01, 1.09, [0.2, 0.1, 0.03], { back: 1 }, 'a vintage chest of drawers', '옷 서랍, 수납장'],
    oldnight: ['앤티크 협탁', 0.57, 0.42, 0.7, [0.02, 0.01, 0], { back: 1 }, 'an antique nightstand', '침대 옆 탁자'],
    coatstand: ['코트 걸이', 0.41, 0.41, 1.86, [0.24, 0.16, 0.11], {}, 'a coat stand', '옷걸이, 행거, 모자 걸이'],
    houseplant: ['토분 화분', 0.58, 0.63, 1.35, [0.29, 0.15, 0.07], {}, 'a houseplant in a terracotta pot', '식물, 관엽식물, 나무 화분'],
  },
  '카페 · 주방': {
    espresso: ['에스프레소 머신', 0.76, 0.58, 0.55, [0.55, 0.55, 0.55], { top: 1 }, 'an espresso machine', '커피 머신, 커피 기계'],
    takeout: ['테이크아웃 컵', 0.202, 0.102, 0.2, [0.64, 0.63, 0.61], { top: 1 }, 'takeaway coffee cups', '종이컵, 커피 컵, 아이스 커피'],
    teaset: ['찻잔 세트', 0.92, 0.48, 0.165, [0.64, 0.56, 0.46], { top: 1 }, 'a tea set', '커피잔, 머그, 찻주전자, 티세트'],
    tableset: ['양식 상차림', 0.44, 0.7, 0.288, [0.68, 0.63, 0.55], { top: 1 }, 'a place setting with plate, cutlery and glass', '접시, 포크, 나이프, 스테이크, 식기'],
    wine: ['와인', 0.249, 0.152, 0.3, [0.54, 0.54, 0.53], { top: 1 }, 'a wine bottle and glasses', '술, 와인잔, 병'],
    cake: ['딸기 케이크', 0.243, 0.24, 0.079, [0.26, 0.08, 0.05], { top: 1 }, 'a strawberry cake', '생일 케이크, 디저트'],
    carrotcake: ['당근 케이크', 0.225, 0.225, 0.097, [0.24, 0.14, 0.08], { top: 1 }, 'a carrot cake', '생일 케이크, 디저트'],
    croissant: ['크루아상', 0.2, 0.076, 0.062, [0.41, 0.17, 0.04], { top: 1 }, 'a croissant', '빵, 베이커리'],
    purifier: ['정수기', 0.24, 0.44, 0.42, [0.71, 0.71, 0.69], { top: 1 }, 'a countertop water purifier', '물'],
    microwave: ['전자레인지', 0.56, 0.39, 0.273, [0.15, 0.12, 0.09], { top: 1 }, 'a microwave oven', '레인지'],
    kettle: ['주전자', 0.273, 0.211, 0.26, [0.19, 0.16, 0.13], { top: 1 }, 'a kettle', '포트, 물 끓이기'],
    pot: ['냄비', 0.263, 0.18, 0.178, [0.26, 0.21, 0.17], { top: 1 }, 'a cooking pot', '솥, 찌개'],
    cutboard: ['도마', 0.45, 0.247, 0.041, [0.33, 0.18, 0.08], { top: 1 }, 'a wooden cutting board', '주방 도구'],
    bowl: ['나무 그릇', 0.31, 0.31, 0.094, [0.1, 0.05, 0.02], { top: 1 }, 'a wooden bowl', '볼, 접시'],
    jug: ['꽃무늬 물병', 0.275, 0.168, 0.211, [0.91, 0.91, 0.8], { top: 1 }, 'a floral pitcher', '저그, 도자기'],
  },
  '작은 소품': {
    flowers: ['꽃병', 0.33, 0.34, 0.47, [0.54, 0.44, 0.37], { top: 1 }, 'a vase of flowers', '꽃, 꽃다발, 화병'],
    vase1: ['청화 꽃병', 0.255, 0.256, 0.44, [0.37, 0.33, 0.34], { top: 1 }, 'a blue and white porcelain vase', '도자기, 화병, 백자'],
    vase2: ['흰 각진 꽃병', 0.112, 0.112, 0.41, [0.7, 0.58, 0.53], { top: 1 }, 'a white faceted vase', '도자기, 화병'],
    vase3: ['황동 꽃병', 0.228, 0.228, 0.69, [0.57, 0.42, 0.2], { top: 1 }, 'a tall brass vase', '화병, 놋쇠'],
    smallplant: ['다육 화분', 0.168, 0.185, 0.267, [0.29, 0.27, 0.22], { top: 1 }, 'a small succulent plant', '식물, 선인장, 작은 화분'],
    photoframe: ['탁상 액자', 0.201, 0.1, 0.25, [0.15, 0.13, 0.12], { top: 1 }, 'a framed photo on a stand', '사진, 가족사진'],
    books: ['고서', 0.55, 0.164, 0.237, [0.08, 0.04, 0.03], { top: 1 }, 'a row of old books', '책, 헌책'],
    alarm: ['자명종', 0.132, 0.062, 0.174, [0.3, 0.3, 0.27], { top: 1 }, 'an alarm clock', '알람 시계, 탁상시계'],
    turntable: ['턴테이블', 0.43, 0.35, 0.148, [0.16, 0.1, 0.07], { top: 1 }, 'a record player', 'LP, 레코드, 전축, 오디오'],
    crt: ['옛날 TV', 0.6, 0.47, 0.46, [0.1, 0.09, 0.09], { top: 1 }, 'a vintage wooden television', '텔레비전, 브라운관'],
    crt2: ['브라운관 TV', 0.4, 0.35, 0.41, [0.13, 0.13, 0.12], { top: 1 }, 'a small CRT television', '텔레비전, 옛날 TV, 모니터'],
    boombox: ['카세트 라디오', 0.72, 0.186, 0.47, [0.13, 0.13, 0.13], { top: 1 }, 'a boombox', '라디오, 붐박스, 카세트'],
    radio: ['군용 무전기', 0.57, 0.41, 0.43, [0.16, 0.16, 0.11], { top: 1 }, 'a military field radio', '무전, 통신기'],
    photocam: ['필름 카메라', 0.214, 0.263, 0.078, [0.18, 0.16, 0.15], { top: 1 }, 'a vintage film camera', '사진기, 카메라'],
    camcorder: ['옛 영화 카메라', 0.071, 0.133, 0.145, [0.09, 0.09, 0.08], { top: 1 }, 'a vintage 8mm movie camera', '캠코더, 필름 카메라, 비디오카메라'],
    projector8: ['8mm 영사기', 0.254, 0.6, 0.35, [0.28, 0.14, 0.12], { top: 1 }, 'an 8mm film projector', '프로젝터, 필름'],
    basket: ['라탄 바구니', 0.38, 0.293, 0.119, [0.08, 0.05, 0.02], { top: 1 }, 'a rattan basket', '소쿠리, 바스켓'],
    medbox: ['구급 상자', 0.38, 0.252, 0.07, [0.13, 0.16, 0.14], { top: 1 }, 'a first aid kit', '약, 응급'],
    carrier: ['캐리어', 0.43, 0.268, 0.99, [0.04, 0.07, 0.12], {}, 'a rolling suitcase', '여행 가방, 트렁크'],
    suitcase: ['옛 여행 가방', 0.69, 0.239, 0.57, [0.08, 0.07, 0.05], { top: 1 }, 'a vintage suitcase', '트렁크, 서류 가방'],
    backpack: ['배낭', 0.32, 0.34, 0.51, [0.05, 0.14, 0.08], { top: 1 }, 'a backpack', '가방, 책가방, 백팩'],
    umbrella: ['우산', 1.04, 1.04, 1.06, [0.08, 0.09, 0.11], {}, 'an open umbrella', '비, 장마'],
    boots: ['장화', 0.291, 0.266, 0.37, [0.07, 0.07, 0.05], { top: 1 }, 'a pair of rubber boots', '신발, 부츠'],
    megaphone: ['확성기', 0.37, 0.228, 0.3, [0.14, 0.1, 0.1], { top: 1 }, 'a megaphone', '메가폰, 시위'],
    trashbag: ['쓰레기봉투', 0.53, 0.46, 0.57, [0.01, 0, 0], { top: 1 }, 'a trash bag', '쓰레기, 봉지'],
  },
  '전등 · 불': {
    tablelamp: ['탁상 스탠드', 0.33, 0.33, 0.52, [0.72, 0.71, 0.6], { top: 1, lamp: { lm: 450, K: 2700, at: [0, 0.4, 0], size: 0.2, near: 0.16, glow: { emit_bulb: 12000, glow_shade: 445 } } }, 'a table lamp', '스탠드 조명, 전등, 무드등, 수면등, 램프'],
    desklamp: ['책상 스탠드', 0.202, 0.61, 0.89, [0.56, 0.3, 0.25], { top: 1, lamp: { lm: 500, K: 4000, at: [-0.013, 0.76, 0.187], size: 0.07, dir: 'down', beam: 100, glow: { emit_desklamp: 9000 } } }, 'a desk lamp', '스탠드 조명, 전등, 독서등, 램프'],
    arclamp: ['아치 장스탠드', 0.34, 1.64, 2.16, [0.63, 0.64, 0.63], { lamp: { lm: 800, K: 2700, at: [0, 1.66, 0.652], size: 0.1, dir: 'down', beam: 130, glow: { emit_bulb: 12000, glow_white: 2600 } } }, 'an arc floor lamp', '스탠드 조명, 전등, 플로어 램프'],
    hanjilamp: ['한지 스탠드', 0.278, 0.278, 0.62, [0.56, 0.5, 0.42], { lamp: { lm: 400, K: 2700, at: [0, 0.33, 0], size: 0.3, glow: { glow_paper: 175 } } }, 'a Korean paper floor lamp', '스탠드 조명, 한지등, 전등, 무드등'],
    walllamp: ['벽등', 0.183, 0.242, 0.32, [0.83, 0.76, 0.65], { on: 'wall', hy: 1.6, lamp: { lm: 600, K: 2700, at: [0, 0.233, 0.04], size: 0.18, glow: { glow_white: 1800 } } }, 'a wall lamp', '브라켓, 전등'],
    sconce: ['검은 갓 벽등', 0.15, 0.252, 0.34, [0.24, 0.2, 0.16], { on: 'wall', hy: 1.6, lamp: { lm: 400, K: 2700, at: [-0.002, 0.1, 0.059], size: 0.06, dir: 'down', beam: 100, glow: { emit_sconce: 6000 } } }, 'a black wall sconce', '브라켓, 전등, 벽등'],
    sconce2: ['철망 벽등', 0.273, 0.14, 0.43, [0.37, 0.35, 0.33], { on: 'wall', hy: 1.6, lamp: { lm: 600, K: 2700, at: [0, 0.215, 0.03], size: 0.2, near: 0.16, glow: { lamp_sconce2: 1200, glow_sconce2: 1200 } } }, 'a caged wall light', '브라켓, 전등, 벽등'],
    seclight: ['창고 외벽등', 0.32, 0.42, 0.53, [0.29, 0.29, 0.26], { on: 'wall', hy: 2.3, lamp: { lm: 2500, K: 4000, at: [0.001, 0.14, 0.046], size: 0.1, dir: 'down', beam: 150, near: 0.2, glow: { emit_seclight: 12000, glow_seclight: 2800 } } }, 'an industrial barn wall light', '벽등, 보안등, 공장 등'],
    pendant1: ['공장 펜던트 등', 0.55, 0.55, 1.35, [0.4, 0.39, 0.36], { on: 'ceil', lamp: { lm: 900, K: 3000, at: [0, 0.12, 0], size: 0.2, dir: 'down', beam: 130, near: 0.16, glow: { lamp_pendant1: 12000 } } }, 'an industrial pendant light', '전등, 매단 등, 식탁등'],
    pendant2: ['유리 볼 펜던트', 0.43, 0.43, 0.95, [0.8, 0.77, 0.72], { on: 'ceil', lamp: { lm: 1000, K: 2700, at: [0, 0.19, 0], size: 0.12, glow: { emit_pendant2: 12000, glow_pendant2: 270 } } }, 'a glass globe pendant light', '전등, 매단 등, 식탁등'],
    paperlamp: ['종이 등', 0.48, 0.48, 0.5, [0.86, 0.8, 0.69], { on: 'ceil', drop: 0.4, lamp: { lm: 800, K: 2700, at: [0, 0.23, 0], size: 0.46, glow: { glow_paper: 350, emit_bulb: 350 } } }, 'a round paper lantern lamp', '한지등, 전등, 매단 등'],
    roomlight: ['방등', 0.6, 0.6, 0.08, [0.77, 0.77, 0.76], { on: 'ceil', lamp: { lm: 4000, K: 5700, at: [0, 0.02, 0], size: 0.6, dir: 'flatdown', glow: { glow_acryl: 3200 } } }, 'a square LED ceiling light', '천장등, 거실등, 형광등, LED 등'],
    downlight: ['매입등', 0.147, 0.147, 0.013, [0.8, 0.8, 0.78], { on: 'ceil', lamp: { lm: 800, K: 4000, at: [0, 0.006, 0], size: 0.1, dir: 'down', beam: 80, glow: { glow_white: 15000 } } }, 'a recessed downlight', '다운라이트, 천장등'],
    tracklight: ['레일 조명', 1.5, 0.127, 0.213, [0.05, 0.05, 0.06], { on: 'ceil', lamp: { lm: 2800, K: 3000, at: [0, 0.12, 0.03], size: 0.06, dir: 'front', beam: 60, tilt: 60, glow: { glow_white: 15000 } } }, 'track spotlights', '스폿 조명, 카페 조명, 천장등'],
    tubelamp: ['형광등', 1.24, 0.059, 0.086, [0.82, 0.83, 0.82], { on: 'ceil', lamp: { lm: 2500, K: 5000, at: [0, 0, 0], size: 1, dir: 'flatdown', glow: { emit_tube: 8200 } } }, 'a fluorescent tube light', '천장등, 사무실 등'],
    caged: ['철망 형광등', 1.17, 0.32, 0.75, [0.05, 0.05, 0.04], { on: 'ceil', lamp: { lm: 2000, K: 4500, at: [0, 0.07, 0], size: 0.8, dir: 'flatdown', near: 0.12, glow: { lamp_caged: 3000 } } }, 'a caged industrial tube light', '천장등, 지하실 등, 공장 등'],
    ledbar: ['LED 바', 1.01, 0.022, 0.016, [0.72, 0.73, 0.73], { on: 'wall', hy: 1.9, lamp: { lm: 1000, K: 4000, at: [0, 0.008, 0.008], size: 0.8, dir: 'flat', glow: { glow_acryl: 8800 } } }, 'an LED light bar', '간접 조명, 라인 조명, 스트립'],
    chand1: ['샹들리에', 0.75, 0.82, 0.8, [0.45, 0.36, 0.24], { on: 'ceil', lamp: { lm: 1800, K: 2700, at: [0, 0.36, 0], size: 0.55, near: 0.4, glow: { glow_chand1: 6000 } } }, 'a classic chandelier', '천장등, 전등'],
    chand2: ['촛대형 샹들리에', 0.78, 0.79, 1.04, [0.47, 0.38, 0.29], { on: 'ceil', lamp: { lm: 2400, K: 2700, at: [0, 0.3, 0], size: 0.7, near: 0.45, glow: { emit_chand2: 2950 } } }, 'a candle chandelier', '천장등, 전등'],
    chand3: ['앤티크 천장등', 0.58, 0.57, 0.88, [0.15, 0.09, 0.06], { on: 'ceil', lamp: { lm: 600, K: 2700, at: [0, 0.35, 0], size: 0.1, near: 0.3, glow: { emit_chand3: 7100 } } }, 'an antique ceiling lamp', '샹들리에, 전등'],
    stringlights: ['전구줄', 4, 0.055, 0.47, [0.45, 0.44, 0.42], { on: 'ceil', lamp: { lm: 800, K: 2200, size: 0.3, pts: [{ at: [-1.1, 0.18, 0], lm: 400 }, { at: [1.1, 0.18, 0], lm: 400 }], glow: { emit_bulb: 1850 } } }, 'string lights', '알전구, 파티 조명, 루프탑'],
    xmastree: ['크리스마스트리', 1.49, 1.49, 2.2, [0.05, 0.09, 0.04], { lamp: { lm: 250, K: 2500, at: [0, 1.15, 0], size: 1.1, near: 0.8, glow: { emit_xmas: 3000 } } }, 'a lit Christmas tree', '성탄, 전구, 겨울'],
    neontext: ['네온사인', 1.15, 0.061, 0.47, [0.87, 0.85, 0.89], { on: 'wall', hy: 1.5, lamp: { lm: 800, size: 0.5, near: 0.1, pts: [{ at: [0, 0.27, 0.29], lm: 580, rgb: [1, 0.06, 0.32] }, { at: [0, 0.06, 0.24], lm: 220, rgb: [0.05, 0.7, 1] }], glow: { emit_neonpink: [2060, [1, 0.06, 0.32]], emit_neoncyan: [2060, [0.05, 0.7, 1]] } } }, 'a pink and blue neon sign', '네온, 간판, 술집'],
    neonopen: ['네온 OPEN', 0.74, 0.048, 0.43, [0.13, 0.05, 0.13], { on: 'wall', hy: 1.5, lamp: { lm: 800, size: 0.4, near: 0.1, pts: [{ at: [0, 0.22, 0.23], lm: 400, rgb: [1, 0.03, 0.02] }, { at: [0, 0.2, 0.25], lm: 400, rgb: [0.05, 0.16, 1] }], glow: { emit_neonred: [1900, [1, 0.03, 0.02]], emit_neonblue: [1900, [0.05, 0.16, 1]] } } }, 'a neon OPEN sign', '네온사인, 간판'],
    neonheart: ['네온 하트', 0.54, 0.047, 0.5, [0.92, 0.07, 0.15], { on: 'wall', hy: 1.5, lamp: { lm: 700, size: 0.4, near: 0.1, pts: [{ at: [0, 0.27, 0.21], lm: 700, rgb: [1, 0.045, 0.12] }], glow: { emit_neonred: [1950, [1, 0.03, 0.02]], emit_neonpink: [1950, [1, 0.06, 0.32]] } } }, 'a neon heart sign', '네온사인'],
    discoball: ['미러볼', 0.4, 0.4, 0.42, [0.4, 0.4, 0.42], { on: 'ceil', drop: 0.35 }, 'a disco ball', '디스코, 클럽, 파티'],
    candle: ['촛불', 0.135, 0.136, 0.121, [0.63, 0.59, 0.49], { top: 1, lamp: { lm: 12, K: 1900, at: [0, 0.112, 0], size: 0.02, flame: [0.02, 0.046] } }, 'a burning candle', '양초, 불'],
    candles: ['촛대 세트', 1.06, 0.37, 0.83, [0.35, 0.24, 0.13], { top: 1, lamp: { lm: 110, K: 1900, at: [0, 0.62, 0], size: 0.5, near: 0.5, glow: { emit_flame: [8000, [1, 0.45, 0.12]] } } }, 'brass candelabras with candles', '양초, 불, 촛불'],
    oillamp: ['석유 램프', 0.22, 0.22, 0.8, [0.16, 0.11, 0.06], { top: 1, lamp: { lm: 40, K: 1900, at: [0, 0.5, 0], size: 0.05, near: 0.12, glow: { emit_flame: [8000, [1, 0.45, 0.12]] } } }, 'an antique oil lamp', '호롱불, 등잔, 불'],
    lantern: ['석유 랜턴', 0.123, 0.097, 0.294, [0.09, 0.06, 0.03], { top: 1, lamp: { lm: 40, K: 1900, at: [0, 0.072, 0], size: 0.03, near: 0.075, flame: [0.018, 0.042] } }, 'an oil lantern', '등불, 캠핑등, 호롱불, 불'],
    woodlantern: ['나무 등롱', 0.221, 0.235, 0.53, [0.13, 0.08, 0.04], { top: 1, lamp: { lm: 30, K: 1900, at: [0, 0.216, 0], size: 0.03, near: 0.07, flame: [0.018, 0.045] } }, 'a wooden lantern', '등불, 랜턴, 불'],
    heater: ['전기 히터', 0.4, 0.2, 0.56, [0.78, 0.76, 0.75], { lamp: { lm: 150, K: 1600, at: [0, 0.3, 0.03], size: 0.25, dir: 'flat', fire: 1, glow: { emit_heat: 2300 } } }, 'an electric heater', '난로, 난방, 열풍기'],
    stove2: ['드럼통 난로', 0.59, 0.59, 0.86, [0.25, 0.13, 0.09], { lamp: { lm: 1500, K: 1900, at: [0, 0.66, 0], size: 0.5, near: 0.45, flame: [0.52, 0.62] } }, 'a rusty barrel fire', '불, 모닥불, 드럼통 불, 노숙'],
    gardenlamp: ['잔디등', 0.15, 0.15, 0.66, [0.14, 0.14, 0.14], { lamp: { lm: 600, K: 3000, at: [0, 0.53, 0], size: 0.1, out: 1, glow: { glow_white: 4800 } } }, 'a garden bollard light', '정원등, 가로등, 산책로'],
    exitsign: ['비상구 등', 0.4, 0.046, 0.15, [0.6, 0.66, 0.6], { on: 'wall', hy: 2.15, lamp: { lm: 40, rgb: [0.05, 1, 0.35], at: [0, 0.075, 0.03], size: 0.3, dir: 'flat', glow: { pic_exit: 500 } } }, 'a green emergency exit sign', '유도등, 비상등, 비상구'],
  },
  '벽 · 천장 · 설비': {
    frame3: ['풍경화 액자', 0.6, 0.02, 0.46, [0.27, 0.2, 0.14], { on: 'wall', hy: 1.3 }, 'a framed landscape painting', '그림, 벽 액자'],
    frame4: ['금테 유화 액자', 0.66, 0.089, 0.77, [0.24, 0.15, 0.08], { on: 'wall', hy: 1.15 }, 'an oil painting in a gilded frame', '그림, 초상화, 벽 액자'],
    frame2: ['흰 액자', 0.75, 0.033, 0.5, [0.41, 0.37, 0.34], { on: 'wall', hy: 1.3 }, 'a white picture frame', '사진 액자, 벽 액자'],
    frame1: ['포스터 액자', 0.59, 0.016, 0.84, [0.19, 0.18, 0.17], { on: 'wall', hy: 1.1 }, 'a poster frame', '벽 액자, 그림'],
    mirror2: ['금테 벽거울', 0.49, 0.026, 0.74, [0.4, 0.36, 0.32], { on: 'wall', hy: 1.15 }, 'a gilded wall mirror', '거울, 화장실 거울'],
    poster: ['영화 포스터', 0.6, 0.004, 0.84, [0.62, 0.58, 0.53], { on: 'wall', hy: 1.1 }, 'a film poster', '포스터, 벽보'],
    calendar: ['달력', 0.43, 0.012, 0.66, [0.73, 0.7, 0.67], { on: 'wall', hy: 1.25 }, 'a wall calendar', '캘린더'],
    wallclock: ['벽시계', 0.32, 0.035, 0.32, [0.33, 0.36, 0.39], { on: 'wall', hy: 1.9 }, 'a wall clock', '시계'],
    corkboard: ['코르크 게시판', 0.9, 0.035, 0.6, [0.53, 0.38, 0.23], { on: 'wall', hy: 1.2 }, 'a cork notice board', '메모판, 보드, 수사 게시판'],
    wallshelf: ['벽 선반', 0.9, 0.22, 0.148, [0.51, 0.36, 0.22], { on: 'wall', hy: 1.4 }, 'a wall shelf', '선반'],
    walltv: ['벽걸이 TV', 1.23, 0.073, 0.71, [0.06, 0.03, 0.03], { on: 'wall', hy: 0.95, lamp: { lm: 122, rgb: [0.279, 0.479, 1], at: [0, 0.356, -0.117], size: 0.9, dir: 'flat', near: 0.214, glow: { pic_tv: 400 } } }, 'a wall-mounted TV', '텔레비전, 티비, 모니터, 화면'],
    hangplant: ['행잉 화분', 0.39, 0.41, 0.99, [0.26, 0.33, 0.23], { on: 'ceil' }, 'a hanging plant', '식물, 매단 화분'],
    ceilfan: ['실링팬', 1.46, 1.46, 0.52, [0.06, 0.07, 0.07], { on: 'ceil' }, 'a ceiling fan', '천장 선풍기, 프로펠러'],
    acwall: ['벽걸이 에어컨', 0.9, 0.217, 0.3, [0.73, 0.73, 0.72], { on: 'wall', hy: 2, lamp: { lm: 0, glow: { emit_dispb: [200, [0.05, 0.7, 1]] } } }, 'a wall-mounted air conditioner', '냉방기'],
    acstand: ['스탠드 에어컨', 0.36, 0.35, 1.83, [0.65, 0.65, 0.63], { back: 1, lamp: { lm: 0, glow: { emit_dispb: [200, [0.05, 0.7, 1]] } } }, 'a standing air conditioner', '냉방기'],
    radiator: ['라디에이터', 1.04, 0.14, 0.72, [0.72, 0.71, 0.67], { back: 1 }, 'a radiator', '난방, 방열기'],
    beamer: ['빔프로젝터', 0.34, 0.274, 0.38, [0.73, 0.73, 0.72], { on: 'ceil' }, 'a ceiling projector', '프로젝터, 영사기'],
    cctv: ['CCTV', 0.17, 0.55, 0.286, [0.42, 0.42, 0.39], { on: 'wall', hy: 2.2 }, 'a security camera', '감시 카메라, 보안 카메라'],
    firealarm: ['화재 경보기', 0.099, 0.026, 0.144, [0.38, 0.18, 0.17], { on: 'wall', hy: 1.35 }, 'a fire alarm', '비상벨'],
    extinguisher: ['소화기', 0.28, 0.37, 0.66, [0.27, 0.08, 0.07], { top: 1 }, 'a fire extinguisher', '소방, 불 끄기'],
    powerbox: ['두꺼비집', 0.46, 0.4, 0.5, [0.29, 0.28, 0.28], { on: 'wall', hy: 1.4 }, 'an electrical fuse box', '분전함, 배전함, 차단기'],
    utilbox: ['노상 배전함', 0.92, 0.43, 1.12, [0.17, 0.18, 0.11], { back: 1 }, 'a street utility box', '전기함, 분전함'],
    gasmeter: ['가스 계량기', 0.59, 0.147, 1.6, [0.62, 0.5, 0.26], { on: 'wall', hy: 0.6 }, 'a gas meter with pipes', '도시가스, 골목, 빌라'],
    pipeswall: ['벽 배관', 0.65, 0.204, 2.6, [0.34, 0.24, 0.21], { on: 'wall', hy: 0 }, 'wall pipes', '파이프, 지하실, 배수관'],
    duct: ['덕트', 3, 0.44, 0.72, [0.51, 0.52, 0.53], { on: 'ceil' }, 'an exposed ventilation duct', '환기, 배관, 노출 천장'],
    exhaustfan: ['환풍기', 0.32, 0.107, 0.57, [0.45, 0.43, 0.38], { on: 'wall', hy: 1.9 }, 'an exhaust fan', '환기, 주방 후드'],
    hose: ['호스', 0.47, 0.25, 0.56, [0.03, 0.08, 0.06], { on: 'wall', hy: 1 }, 'a coiled garden hose', '물 호스, 정원'],
    banner: ['현수막', 4.5, 0.048, 1.13, [0.58, 0.46, 0.53], { on: 'wall', hy: 1.6 }, 'a fabric banner', '플래카드, 배너'],
  },
  '사무실 · 학교': {
    desktoppc: ['데스크톱 PC', 0.95, 0.47, 0.51, [0.07, 0.07, 0.07], { top: 1, lamp: { lm: 78, rgb: [0.838, 0.893, 1], at: [-0.165, 0.33, -0.043], size: 0.5, dir: 'flat', glow: { pic_screen: 250 } } }, 'a desktop computer', '컴퓨터, 모니터, 피시'],
    laptop: ['노트북', 0.31, 0.297, 0.216, [0.36, 0.37, 0.38], { top: 1, lamp: { lm: 23, rgb: [0.838, 0.893, 1], at: [0, 0.118, -0.107], size: 0.3, dir: 'flat', glow: { pic_screen: 250 } } }, 'a laptop', '컴퓨터, 맥북, 랩톱'],
    oldlaptop: ['옛 노트북', 0.31, 0.233, 0.261, [0.33, 0.33, 0.28], { top: 1 }, 'an old laptop', '컴퓨터, 랩톱'],
    binder: ['가죽 수첩', 0.36, 0.2, 0.018, [0.2, 0.16, 0.09], { top: 1 }, 'a leather notebook', '다이어리, 공책, 노트'],
    clipboard: ['클립보드', 0.228, 0.34, 0.042, [0.22, 0.15, 0.11], { top: 1 }, 'a clipboard', '서류, 문서, 종이'],
    pens: ['필기구', 0.3, 0.084, 0.164, [0.4, 0.36, 0.32], { top: 1 }, 'pens and pencils', '연필, 볼펜, 문구'],
    blackboard: ['칠판', 3.6, 0.13, 1.22, [0.46, 0.48, 0.48], { on: 'wall', hy: 0.9 }, 'a green chalkboard', '교실, 분필, 학교'],
    microscope: ['현미경', 0.106, 0.182, 0.4, [0.29, 0.24, 0.19], { top: 1 }, 'a microscope', '과학실, 실험'],
    chemset: ['실험 기구', 1.08, 0.35, 0.43, [0.19, 0.19, 0.18], { top: 1 }, 'a chemistry set', '과학실, 비커, 플라스크'],
    judgebench: ['판사석', 3, 1.15, 1.48, [0.24, 0.14, 0.08], { tbl: 1 }, 'a judge\'s bench', '법정, 재판, 법원'],
    safebox: ['금고', 0.6, 0.62, 0.82, [0.06, 0.1, 0.09], { back: 1 }, 'a safe', '은행, 보석'],
  },
  '가게': {
    marketstall: ['과일 좌판', 2.1, 1.35, 2.28, [0.63, 0.45, 0.28], {}, 'a market fruit stall', '시장, 과일 가게, 노점, 사과, 채소'],
    shopsign: ['가게 간판', 3.2, 0.176, 0.75, [0.6, 0.49, 0.49], { on: 'wall', hy: 2.4, lamp: { lm: 639, rgb: [1, 0.286, 0.22], at: [0, 0.375, -0.165], size: 1.6, dir: 'flat', near: 0.314, out: 1, glow: { pic_shop: 400 } } }, 'an illuminated shop sign', '상점, 간판, 식당'],
    vertsign: ['돌출 간판', 0.183, 0.77, 1.7, [0.45, 0.43, 0.48], { on: 'wall', hy: 2.2, lamp: { lm: 543, rgb: [1, 0.613, 0.97], at: [0, 0.85, 0.102], size: 0.8, near: 0.4, out: 1, glow: { pic_norae: 450 } } }, 'a vertical illuminated blade sign', '세로 간판, 노래방, 상점'],
    cashreg: ['옛 금전 등록기', 0.47, 0.49, 0.48, [0.43, 0.39, 0.35], { top: 1 }, 'an antique cash register', '계산기, 포스'],
  },
  '욕실 · 병원': {
    washer: ['세탁기', 0.6, 0.62, 0.85, [0.71, 0.72, 0.7], { back: 1 }, 'a front-loading washing machine', '드럼 세탁기, 빨래, 세탁실'],
    dryrack: ['빨래건조대', 1.07, 1.25, 1.01, [0.71, 0.67, 0.65], {}, 'a clothes drying rack', '빨래, 건조대'],
    medcurtain: ['병실 커튼', 1.83, 0.55, 1.75, [0.44, 0.58, 0.57], {}, 'a hospital privacy curtain', '칸막이, 응급실'],
    ecg: ['환자 모니터', 0.54, 0.56, 1.47, [0.44, 0.46, 0.47], { lamp: { lm: 1.062, rgb: [0.57, 1, 0.82], at: [0, 1.342, 0.036], size: 0.2, dir: 'flat', glow: { pic_ecg: 250 } } }, 'a patient monitor on a stand', '심전도, 응급실, 수술실'],
    surglamp: ['수술등', 1.34, 0.83, 1.17, [0.65, 0.67, 0.67], { on: 'ceil', lamp: { lm: 6000, K: 4300, at: [0, 0.06, 0], size: 0.8, dir: 'down', beam: 50, glow: { glow_surg: 8000 } } }, 'a surgical light', '수술실, 무영등, 전등'],
    xraybox: ['엑스레이 판독등', 0.84, 0.102, 0.52, [0.78, 0.78, 0.79], { on: 'wall', hy: 1.3, lamp: { lm: 2400, K: 6500, at: [0, 0.26, 0.05], size: 0.7, dir: 'flat', glow: { glow_view: 2000, pic_xray: 1500 } } }, 'an X-ray viewer', '진료실, 의사'],
    crutches: ['목발', 0.38, 0.42, 1.6, [0.16, 0.07, 0.02], { back: 1 }, 'a pair of crutches', '환자, 깁스'],
  },
  '한국 공간': {
    lowdine: ['밥상', 1.2, 0.8, 0.34, [0.21, 0.06, 0.03], { tbl: 1 }, 'a low Korean dining table', '좌식 식탁, 교자상, 상'],
    soban: ['소반', 0.4, 0.4, 0.274, [0.2, 0.06, 0.03], { tbl: 1 }, 'a small Korean tray table', '개다리소반, 작은 상, 찻상'],
    hansang: ['한 상 차림', 0.87, 0.6, 0.087, [0.53, 0.45, 0.4], { top: 1 }, 'Korean dishes for a meal', '밥, 국, 반찬, 한식, 찌개'],
    soju: ['소주 · 맥주', 0.261, 0.198, 0.255, [0.42, 0.43, 0.36], { top: 1 }, 'soju and beer bottles with glasses', '술, 술병, 소맥'],
    cushion: ['방석', 0.48, 0.48, 0.08, [0.39, 0.11, 0.1], { seat: 1 }, 'a floor cushion', '좌식 의자'],
    bedding: ['이불', 1.44, 2.02, 0.207, [0.57, 0.61, 0.57], {}, 'a Korean floor bedding set', '요, 침구, 이부자리'],
    bandaji: ['반닫이', 0.95, 0.45, 0.81, [0.28, 0.11, 0.05], { back: 1 }, 'a Korean wooden chest', '고가구, 전통 장, 궤'],
    byeongpung: ['병풍', 2.93, 0.18, 1.64, [0.29, 0.2, 0.17], { back: 1 }, 'a painted Korean folding screen', '칸막이, 전통, 제사'],
    seoan: ['서안', 0.76, 0.3, 0.31, [0.31, 0.22, 0.16], { tbl: 1 }, 'a Korean scholar\'s low desk', '전통 책상, 선비'],
    ricecooker: ['전기밥솥', 0.264, 0.34, 0.234, [0.45, 0.45, 0.44], { top: 1 }, 'an electric rice cooker', '밥통, 압력 밥솥'],
    kimchifr: ['김치냉장고', 0.9, 0.73, 0.93, [0.26, 0.06, 0.07], { back: 1 }, 'a kimchi refrigerator', '냉장고'],
    shoecab: ['신발장', 0.92, 0.36, 1.1, [0.73, 0.71, 0.66], { back: 1 }, 'a shoe cabinet', '현관, 신발'],
    drumtable: ['드럼통 테이블', 0.86, 0.86, 0.76, [0.44, 0.23, 0.22], { tbl: 1 }, 'a barbecue drum table', '고깃집, 숯불, 불판, 삼겹살'],
    plasticstool: ['플라스틱 간이의자', 0.36, 0.36, 0.44, [0.02, 0.16, 0.42], { seat: 1 }, 'a blue plastic stool', '포장마차 의자, 고깃집 의자, 목욕탕 의자'],
    bbqduct: ['고깃집 연기통', 0.27, 0.3, 1.23, [0.59, 0.6, 0.61], { on: 'ceil' }, 'a barbecue extractor hood', '환풍기, 후드, 자바라'],
    karaoke: ['노래방 기계', 0.86, 0.45, 1.24, [0.04, 0.04, 0.05], { back: 1, lamp: { lm: 31, rgb: [0.802, 0.526, 1], at: [0, 0.981, -0.133], size: 0.7, dir: 'flat', near: 0.167, glow: { pic_lyric: 300, pic_kpanel: 300 } } }, 'a karaoke machine', '코인 노래방, 반주기'],
    pyeongsang: ['평상', 2.01, 1.4, 0.41, [0.7, 0.52, 0.32], { plat: 1 }, 'a low wooden platform', '마루, 마당, 옥상'],
    onggi: ['장독대', 1.71, 0.98, 0.85, [0.09, 0.04, 0.02], {}, 'rows of Korean clay jars', '항아리, 장독, 옹기'],
    onggi1: ['항아리', 0.51, 0.51, 0.67, [0.09, 0.04, 0.02], {}, 'a Korean clay jar', '장독, 옹기, 독'],
    giwadam: ['기와 담장', 2, 0.8, 1.76, [0.34, 0.32, 0.28], {}, 'a Korean tiled stone wall', '돌담, 한옥, 궁궐'],
    stonelantern: ['석등', 0.94, 0.94, 2.09, [0.42, 0.41, 0.38], {}, 'a stone lantern', '절, 사찰, 궁궐'],
    cheongsa: ['청사초롱', 0.289, 0.289, 0.52, [0.28, 0.07, 0.12], { on: 'ceil', drop: 0.3, lamp: { lm: 150, K: 2200, at: [0, 0.28, 0], size: 0.27, glow: { glow_blue: [60, [0.05, 0.16, 1]], glow_red: [190, [1, 0.12, 0.06]] } } }, 'a red and blue Korean lantern', '등불, 전통 등, 축제'],
    coalstove: ['연탄난로', 0.49, 0.6, 1.71, [0.33, 0.28, 0.25], { lamp: { lm: 20, K: 1500, at: [0, 0.246, 0.27], size: 0.1, dir: 'flat', fire: 1, glow: { emit_coal: 700 } } }, 'a Korean coal stove with a pipe', '난로, 화목 난로, 난방'],
    mailboxes: ['우편함', 1, 0.23, 0.66, [0.54, 0.55, 0.56], { on: 'wall', hy: 1 }, 'apartment mailboxes', '빌라, 우체통'],
    rearcar: ['리어카', 1.18, 2.35, 0.88, [0.37, 0.3, 0.22], {}, 'a hand-pulled cart', '수레, 손수레, 폐지'],
    utilpole: ['전봇대', 1.8, 0.78, 8.22, [0.43, 0.41, 0.36], {}, 'a utility pole with cables', '전신주, 골목'],
  },
  '시대극': {
    throne: ['고딕 왕좌', 0.69, 0.66, 2.27, [0.12, 0.06, 0.05], { seat: 1, back: 1 }, 'a gothic throne', '왕, 의자, 성'],
    gothbed: ['고딕 침대', 1.49, 2.04, 1.53, [0.17, 0.15, 0.14], { back: 1 }, 'a gothic carved bed', '앤티크 침대, 중세'],
    gothcab: ['고딕 장식장', 1.72, 1.12, 2.36, [0.05, 0.03, 0.01], { back: 1 }, 'a gothic cabinet', '앤티크 장, 중세'],
    gothcom: ['고딕 서랍장', 1.2, 0.58, 1.21, [0.04, 0.01, 0.01], { back: 1 }, 'a gothic commode', '앤티크 서랍장, 중세'],
    gothtable: ['고딕 낮은 탁자', 1.44, 1.44, 0.56, [0.02, 0.01, 0.01], { tbl: 1 }, 'a gothic low table', '앤티크 탁자, 중세'],
    chest: ['보물 상자', 0.96, 0.52, 0.62, [0.14, 0.07, 0.05], {}, 'a treasure chest', '궤짝, 해적, 상자'],
    winebarrel: ['오크통', 0.74, 0.76, 0.87, [0.11, 0.06, 0.03], {}, 'an oak wine barrel', '와인 통, 술통, 나무통'],
    spinwheel: ['물레', 0.49, 1.02, 0.97, [0.06, 0.03, 0.02], {}, 'a spinning wheel', '실, 베틀'],
    goblets: ['황동 잔', 0.34, 0.223, 0.205, [0.41, 0.27, 0.13], { top: 1 }, 'brass goblets', '술잔, 성배, 와인잔'],
    mantelclock: ['앤티크 탁상시계', 0.34, 0.126, 0.16, [0.1, 0.07, 0.06], { top: 1 }, 'an antique mantel clock', '시계'],
    statue: ['청동 조각상', 1.48, 1.56, 1.74, [0.12, 0.1, 0.07], {}, 'a bronze statue', '동상, 석상, 광장'],
    bust: ['대리석 흉상', 0.272, 0.3, 0.52, [0.36, 0.32, 0.26], { top: 1 }, 'a marble bust', '조각, 석고상, 석상'],
    castledoor: ['아치 나무 성문', 2.01, 0.296, 2.96, [0.08, 0.05, 0.03], { back: 1 }, 'an arched wooden castle door', '대문, 중세 문, 성'],
    irongate: ['철 대문', 2.95, 0.098, 2.93, [0.02, 0.01, 0.01], {}, 'a wrought iron gate', '대문, 저택, 정문'],
    pew: ['장의자', 1.6, 0.61, 0.92, [0.56, 0.4, 0.24], {}, 'a church pew', '교회, 성당, 긴 의자, 벤치'],
    chsofa: ['중국식 평상 소파', 2.29, 0.97, 0.86, [0.11, 0.06, 0.03], { back: 1 }, 'a Chinese carved wooden sofa', '나한상, 무협'],
    chchair: ['중국식 팔걸이의자', 0.85, 0.79, 1.59, [0.07, 0.03, 0.02], { seat: 1 }, 'a Chinese wooden armchair', '관모의, 무협'],
    chtea: ['중국식 차 탁자', 0.84, 0.84, 0.5, [0.08, 0.04, 0.02], { tbl: 1 }, 'a Chinese low tea table', '찻상, 무협'],
    chstool: ['중국식 스툴', 0.6, 0.51, 0.63, [0.05, 0.03, 0.02], { seat: 1 }, 'a Chinese wooden stool', '의자, 무협'],
    chcab: ['중국식 장식장', 1.26, 0.55, 2.87, [0.08, 0.04, 0.02], { back: 1 }, 'a tall Chinese cabinet', '고가구, 무협'],
    chconsole: ['중국식 긴 탁자', 1.73, 0.34, 0.66, [0.11, 0.05, 0.02], { back: 1, tbl: 1 }, 'a Chinese altar table', '콘솔, 무협'],
    chlamp: ['중국식 궁등', 0.88, 0.88, 0.75, [0.07, 0.03, 0.02], { on: 'ceil', lamp: { lm: 500, K: 2700, at: [0, 0.37, 0], size: 0.45, near: 0.46, own: 1, glow: { lamp_chlamp: 230 } } }, 'a Chinese palace lantern', '전등, 등불, 무협'],
  },
  '세트 구조물': {
    fireescape: ['철제 비상계단', 3.44, 1.01, 6.44, [0.07, 0.07, 0.08], { back: 1 }, 'a metal fire escape staircase', '외부 계단, 뉴욕, 건물 외벽'],
  },
  '촬영 현장': {
    greenscreen: ['그린스크린', 4.01, 2.19, 2.67, [0.08, 0.4, 0.12], {}, 'a green screen on a frame', '크로마키, 합성, 블루스크린'],
    ledwall: ['LED 월', 4.04, 1.08, 2.65, [0.12, 0.09, 0.1], { lamp: { lm: 2956, rgb: [1, 0.303, 0.31], size: 2, dir: 'flat', near: 0.595, pts: [{ at: [-1.08, 1.4, -0.014], lm: 1478 }, { at: [1.08, 1.4, -0.014], lm: 1478 }], glow: { pic_ledwall: 1200 } } }, 'an LED volume wall', '버추얼 프로덕션, 전광판, 배경 화면'],
    canopy: ['캐노피 천막', 3.02, 3.02, 2.87, [0.8, 0.8, 0.78], {}, 'a pop-up canopy tent', '텐트, 천막, 그늘막, 모니터 텐트'],
    makeup: ['분장대', 1.2, 0.49, 1.52, [0.8, 0.78, 0.74], { tbl: 1, back: 1, lamp: { lm: 2000, K: 4000, at: [0, 1.16, -0.13], size: 0.9, dir: 'flat', glow: { emit_makeup: 5200 } } }, 'a makeup table with a lit mirror', '화장대, 메이크업, 대기실, 전등'],
    foldtable: ['접이식 테이블', 1.82, 0.75, 0.74, [0.62, 0.59, 0.5], { tbl: 1 }, 'a folding table', '간이 테이블, 케이터링'],
    flightcase: ['플라이트 케이스', 0.87, 0.61, 0.74, [0.2, 0.2, 0.21], {}, 'a flight case', '장비 케이스, 로드 케이스, 하드 케이스'],
    dollytrack: ['달리 레일', 0.84, 3, 0.075, [0.56, 0.48, 0.38], {}, 'a dolly track', '트랙, 이동차 레일'],
    boomstand: ['붐 스탠드', 0.91, 2.76, 2.51, [0.09, 0.09, 0.1], {}, 'a boom stand', '조명 스탠드, C스탠드'],
    trussgate: ['트러스 게이트', 4.8, 0.8, 3, [0.49, 0.5, 0.51], {}, 'a truss gate', '무대 구조물, 행사, 콘서트'],
    trussbar: ['트러스 바', 3, 0.291, 0.62, [0.61, 0.62, 0.63], { on: 'ceil' }, 'a hanging truss', '무대 조명 틀, 콘서트'],
    pipegrid: ['파이프 그리드', 4.3, 4.3, 0.5, [0.11, 0.11, 0.12], { on: 'ceil' }, 'a studio pipe grid', '조명 그리드, 스튜디오 천장'],
    fogger: ['포그머신', 0.34, 0.69, 0.31, [0.15, 0.15, 0.15], {}, 'a fog machine', '스모그, 연기, 헤이저'],
    windmachine: ['강풍기', 0.96, 0.72, 1.5, [0.14, 0.15, 0.15], {}, 'a wind machine', '바람, 선풍기, 특수효과'],
    sandbag: ['모래주머니', 0.51, 0.38, 0.184, [0.04, 0.02, 0.03], { top: 1 }, 'a sandbag', '샌드백, 무게추'],
    cablereel: ['케이블 릴', 0.48, 0.51, 0.42, [0.26, 0.2, 0.1], { top: 1 }, 'a cable reel', '전선, 전기 릴, 멀티탭'],
    slate: ['슬레이트', 0.31, 0.096, 0.33, [0.07, 0.06, 0.06], { top: 1 }, 'a clapperboard', '클래퍼보드, 딱따기, 촬영'],
  },
  '음악 · 놀이 · 운동': {
    arcade: ['오락실 게임기', 0.66, 0.84, 1.78, [0.04, 0.04, 0.1], { back: 1, lamp: { lm: 35, rgb: [1, 0.152, 0.076], at: [0, 1.667, 0.167], size: 0.6, dir: 'flat', glow: { pic_arctop: 400, pic_arc: 300, emit_coin: [800, [1, 0.03, 0.02]] } } }, 'an arcade cabinet', '게임, 오락기, 레트로'],
    clawmachine: ['인형 뽑기', 0.8, 0.98, 1.98, [0.75, 0.51, 0.56], { back: 1, lamp: { lm: 1500, K: 5000, at: [0, 1.7, -0.07], size: 0.5, dir: 'flatdown', near: 0.06, glow: { glow_claw: 430, pic_claw: 300, emit_coin: [800, [1, 0.45, 0.03]] } } }, 'a claw machine', '뽑기 기계, 오락실, 게임'],
    console8: ['게임기', 0.33, 0.32, 0.1, [0.03, 0.03, 0.03], { top: 1 }, 'a retro game console', '콘솔, 패미컴, 레트로'],
    chess: ['체스판', 0.47, 0.47, 0.095, [0.19, 0.19, 0.18], { top: 1 }, 'a chess board', '보드게임, 장기'],
    dartboard: ['다트판', 0.45, 0.04, 0.45, [0.12, 0.11, 0.09], { on: 'wall', hy: 1.5 }, 'a dartboard', '다트, 술집'],
    pooltable: ['당구대', 2.58, 1.46, 0.88, [0.18, 0.12, 0.06], {}, 'a pool table', '포켓볼, 당구장'],
    pingpong: ['탁구대', 2.74, 1.82, 0.92, [0.06, 0.08, 0.14], {}, 'a table tennis table', '탁구장'],
    hoop: ['농구 골대', 1.8, 1.66, 3.95, [0.5, 0.45, 0.46], {}, 'a basketball hoop', '농구장, 림'],
    basketball: ['농구공', 0.246, 0.246, 0.246, [0.49, 0.16, 0.05], { top: 1 }, 'a basketball', '공'],
    treadmill: ['러닝머신', 0.78, 1.81, 1.56, [0.09, 0.09, 0.1], { lamp: { lm: 0.828, rgb: [1, 0.508, 0.499], at: [0, 1.417, 0.54], size: 0.3, dir: 'flat', glow: { pic_tread: 250 } } }, 'a treadmill', '헬스장, 트레드밀, 운동'],
    benchpress: ['벤치프레스', 2.2, 1.21, 1.21, [0.08, 0.08, 0.08], {}, 'a weight bench with a barbell', '헬스장, 바벨, 역기, 운동'],
    dumbbells: ['덤벨 랙', 1.54, 0.6, 1.06, [0.1, 0.11, 0.11], { back: 1 }, 'a dumbbell rack', '헬스장, 아령, 운동'],
    punchbag: ['샌드백', 0.34, 0.35, 1.6, [0.19, 0.06, 0.05], { on: 'ceil' }, 'a punching bag', '복싱, 권투, 체육관'],
  },
  '야외 · 자연': {
    boulder: ['큰 바위', 2.52, 2.5, 1.9, [0.19, 0.1, 0.05], {}, 'a large boulder', '돌, 암석'],
    cliff: ['절벽 바위', 4.95, 3.83, 3.56, [0.17, 0.13, 0.08], {}, 'a rocky cliff', '암벽, 산, 바위산'],
    stump: ['나무 그루터기', 1.43, 1.59, 0.57, [0.12, 0.08, 0.05], {}, 'a tree stump', '숲, 나무 밑동'],
    deadtrunk: ['쓰러진 나뭇가지', 3.05, 0.276, 0.288, [0.05, 0.03, 0.02], {}, 'a dead tree branch on the ground', '고목, 통나무, 숲'],
    planterbox: ['텃밭 상자', 0.92, 0.66, 0.85, [0.07, 0.04, 0.03], {}, 'a raised planter box', '화단, 화분, 정원'],
    buoy: ['부표', 1.06, 0.95, 2.66, [0.55, 0.1, 0.06], {}, 'a sea buoy', '바다, 항구'],
    lifebuoy: ['구명 튜브', 0.78, 0.155, 0.84, [0.31, 0.13, 0.12], { on: 'wall', hy: 0.9 }, 'a lifebuoy', '튜브, 바다, 항구, 배'],
    lifejacket: ['구명조끼', 0.7, 0.184, 0.99, [0.69, 0.24, 0.17], {}, 'a life jacket', '바다, 배, 안전'],
  },
  '야외 · 거리': {
    oldstreetlamp: ['옛 가로등', 0.7, 0.39, 3.87, [0.06, 0.06, 0.05], { lamp: { lm: 3000, K: 2700, at: [0, 3.27, 0], size: 0.2, near: 0.3, out: 1, glow: { emit_oldstreetlamp: 12000 } } }, 'a vintage street lamp', '가스등, 유럽 거리'],
    payphone: ['공중전화기', 0.4, 0.3, 0.74, [0.24, 0.23, 0.22], { on: 'wall', hy: 1 }, 'a payphone', '전화, 공중전화'],
    recycle: ['분리수거함', 1.54, 0.56, 1.02, [0.18, 0.17, 0.15], {}, 'recycling bins', '재활용, 쓰레기통'],
    manhole: ['맨홀 뚜껑', 0.69, 0.69, 0.012, [0.11, 0.08, 0.06], { flat: 1 }, 'a manhole cover', '하수구, 도로'],
    policeline: ['폴리스 라인', 3.34, 0.34, 1, [0.4, 0.19, 0.05], {}, 'police tape barriers', '사건 현장, 수사, 경찰'],
    barrier2: ['콘크리트 블록', 1.56, 0.44, 1.11, [0.42, 0.33, 0.23], {}, 'a concrete barrier block', '방호벽, 도로, 공사장'],
  },
  '탈것 · 교통': {
    taxi: ['택시', 1.87, 4.6, 1.6, [0.56, 0.39, 0.32], { lamp: { lm: 2000, K: 5000, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.69, 0.7, 2.3], lm: 1000 }, { at: [0.69, 0.7, 2.3], lm: 1000 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]], pic_taxi: 500 } }, base: 'car', paint: [0.9, 0.42, 0.02] }, 'a taxi', '자동차, 차'],
    policecar: ['경찰차', 1.88, 4.6, 1.59, [0.11, 0.07, 0.17], { lamp: { lm: 2000, K: 5000, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.69, 0.7, 2.3], lm: 1000 }, { at: [0.69, 0.7, 2.3], lm: 1000 }, { at: [-0.335, 1.6, -0.135], lm: 500, rgb: [1, 0.03, 0.02], dir: 'all', size: 0.3 }, { at: [0.335, 1.6, -0.135], lm: 500, rgb: [0.05, 0.16, 1], dir: 'all', size: 0.3 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]], emit_red: [5000, [1, 0, 0]], emit_blue: [5000, [0, 0.0001, 1]] } }, base: 'car', paint: [0.82, 0.83, 0.84] }, 'a police car', '순찰차, 자동차, 차, 사이렌'],
    ambulance: ['구급차', 2.3, 5.22, 2.17, [0.46, 0.44, 0.44], { lamp: { lm: 1800, K: 5000, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.75, 0.87, 2.56], lm: 900 }, { at: [0.75, 0.87, 2.56], lm: 900 }, { at: [0, 2.2, 0.52], lm: 900, rgb: [1, 0.03, 0.02], dir: 'all', size: 1 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]], emit_red: [4000, [1, 0, 0]] } } }, 'an ambulance', '앰뷸런스, 응급차, 자동차, 차, 사이렌'],
    kickboard: ['전동 킥보드', 0.58, 1.1, 1.12, [0.14, 0.13, 0.12], { lamp: { lm: 150, K: 5500, at: [0, 0.9, 0.33], size: 0.04, dir: 'front', beam: 30, tilt: 6, off: 1, glow: { emit_kick: 12000 } } }, 'an electric kick scooter', '킥보드, 스쿠터'],
    subwayseat: ['지하철 좌석', 3.24, 0.62, 2.27, [0.39, 0.42, 0.48], {}, 'a subway bench with a glass end panel', '전철, 의자'],
    busseat: ['버스 좌석', 0.9, 0.66, 1.16, [0.15, 0.16, 0.24], {}, 'a pair of bus seats', '버스 안, 의자'],
    planeseat: ['비행기 좌석', 1.58, 0.71, 1.22, [0.14, 0.15, 0.2], {}, 'a row of airplane seats', '기내, 항공기, 의자'],
    straps: ['손잡이', 1.9, 0.044, 0.61, [0.66, 0.65, 0.6], { on: 'ceil' }, 'hanging hand straps', '지하철 손잡이, 버스 손잡이'],
    ticketgate: ['개찰구', 1.04, 1.5, 0.99, [0.46, 0.47, 0.48], { lamp: { lm: 0, glow: { emit_gate: [600, [0.05, 1, 0.35]] } } }, 'a subway ticket gate', '지하철, 전철역, 게이트'],
    rails: ['기찻길', 3.2, 4.2, 0.292, [0.26, 0.22, 0.19], {}, 'a railway track', '철로, 선로, 기차'],
    gaspump: ['주유기', 1.16, 0.7, 1.96, [0.46, 0.38, 0.38], { lamp: { lm: 56, rgb: [0.776, 1, 0.693], at: [0, 1.25, 0.253], size: 0.5, dir: 'flat', out: 1, glow: { pic_pump: 300 } } }, 'a petrol pump', '주유소, 기름'],
    parkbar: ['주차 차단기', 3.13, 0.42, 1.13, [0.56, 0.27, 0.12], { lamp: { lm: 60, rgb: [1, 0.03, 0.02], at: [-1.365, 1.12, -0.03], size: 0.1, near: 0.1, glow: { emit_red: [2500, [1, 0, 0]] } } }, 'a parking barrier gate', '주차장, 차단봉'],
  },
  '창고 · 옥상': {
    crate2: ['나무 궤짝', 1.17, 0.53, 0.46, [0.14, 0.06, 0.03], { top: 1 }, 'a wooden chest crate', '상자, 박스'],
    milcrate: ['탄약 상자', 1.24, 0.52, 0.47, [0.07, 0.03, 0.01], {}, 'a military ammunition crate', '군대, 상자, 박스'],
    metalrack: ['앵글 선반', 0.92, 0.6, 1.9, [0.16, 0.14, 0.11], { back: 1 }, 'a metal shelving rack', '창고 선반, 앵글'],
    toolcart: ['공구 카트', 1.27, 0.75, 0.97, [0.07, 0.11, 0.07], {}, 'a rolling tool cart', '정비소, 카센터, 공구함'],
    shopstool: ['작업 스툴', 0.45, 0.47, 0.46, [0.1, 0.07, 0.04], { seat: 1 }, 'a workshop stool', '정비소 의자'],
    drillpress: ['탁상 드릴', 0.35, 0.6, 0.9, [0.08, 0.09, 0.06], { top: 1 }, 'a bench drill press', '공구, 철공소, 작업장'],
    welder: ['용접 가스통 수레', 0.84, 0.65, 1.56, [0.14, 0.12, 0.08], {}, 'a gas welding cart', '용접기, 산소통, 철공소'],
    jerrycan: ['기름통', 0.35, 0.172, 0.46, [0.21, 0.04, 0.02], { top: 1 }, 'a jerrycan', '석유통, 휘발유, 말통'],
    bucket: ['나무 양동이', 0.37, 0.34, 0.55, [0.12, 0.05, 0.03], { top: 1 }, 'a wooden bucket', '물통, 버킷'],
    woodladder: ['낮은 나무 사다리', 0.96, 0.5, 1.33, [0.13, 0.09, 0.06], {}, 'a short wooden stepladder', '발판, 사다리'],
    cement: ['시멘트 포대', 0.46, 0.7, 0.18, [0.57, 0.24, 0.15], { top: 1 }, 'a cement bag', '공사장, 자루, 포대'],
    broom: ['빗자루', 0.49, 0.293, 1.44, [0.09, 0.07, 0.05], { back: 1 }, 'a broom', '청소, 쓰레받기'],
    masonry: ['굴뚝 난로', 1.17, 1.33, 2.36, [0.2, 0.22, 0.27], {}, 'a tall cylindrical iron stove with a chimney', '난로, 스토브, 굴뚝'],
  },
};
// pieces that were there before: a new model's size, and the light they can give
const MORE_OLD = {
  van: { w: 2.3, d: 5.22, h: 2.02, rgb: [0.3, 0.3, 0.31], lamp: { lm: 1800, K: 5000, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.75, 0.87, 2.56], lm: 900 }, { at: [0.75, 0.87, 2.56], lm: 900 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]] } } },
  bus: { w: 2.88, d: 11.19, h: 3.26, rgb: [0.06, 0.12, 0.26], lamp: { lm: 2400, K: 5000, size: 0.2, dir: 'front', beam: 45, tilt: 2, off: 1, pts: [{ at: [-0.95, 0.76, 5.38], lm: 1200 }, { at: [0.95, 0.76, 5.38], lm: 1200 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]], pic_busno: 600 } } },
  truck: { w: 2.2, d: 5.17, h: 1.95, rgb: [0.06, 0.1, 0.22], lamp: { lm: 1800, K: 3400, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.66, 0.82, 2.56], lm: 900 }, { at: [0.66, 0.82, 2.56], lm: 900 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]] } } },
  beanbag: { w: 0.9, d: 0.9, h: 0.71, rgb: [0.4, 0.17, 0.06] },
  slide: { w: 0.77, d: 2.94, h: 1.89, rgb: [0.45, 0.36, 0.4] },
  seesaw: { w: 0.36, d: 2.95, h: 1, rgb: [0.18, 0.15, 0.23] },
  phonebooth: { w: 0.9, d: 0.9, h: 2.3, rgb: [0.57, 0.62, 0.69], lamp: { lm: 700, K: 5000, at: [0, 2.07, 0], size: 0.5, dir: 'flatdown', out: 1, glow: { glow_ph: 300, pic_phone: 300 } } },
  billboard: { w: 3, d: 0.36, h: 4, rgb: [0.1, 0.08, 0.09], lamp: { lm: 972, rgb: [1, 0.587, 0.487], at: [0, 2.875, -0.301], size: 2, dir: 'flat', near: 0.483, out: 1, glow: { pic_ad: 400 } } },
  streetsign: { w: 0.6, d: 0.1, h: 2.41, rgb: [0.49, 0.51, 0.58] },
  trafficlight: { w: 0.33, d: 0.52, h: 3.58, rgb: [0.3, 0.29, 0.28], lamp: { lm: 120, rgb: [1, 0.03, 0.02], at: [0, 3.42, 0.13], size: 0.2, dir: 'front', beam: 60, glow: { emit_tred: [5000, [1, 0, 0]] } } },
  busstop: { w: 3, d: 1.3, h: 2.5, rgb: [0.41, 0.43, 0.43], lamp: { lm: 595, rgb: [1, 0.678, 0.48], at: [1.43, 1.05, -0.01], size: 1, near: 0.12, out: 1, glow: { pic_bsad: 300 } } },
  floorlamp: { lamp: { lm: 800, K: 2700, at: [0, 1.46, 0], size: 0.3, glow: { emit_bulb: 12000, fab_shade: 750 } } },
  lamp: { lamp: { lm: 8000, K: 3500, at: [0, 3.96, 0.6], size: 0.3, dir: 'down', beam: 130, out: 1, glow: { glass_lamp: 15000 } } },
  campfire: { lamp: { lm: 3000, K: 1900, at: [0, 0.4, 0], size: 0.6, near: 0.3, fire: 1 } },
  fireplace: { lamp: { lm: 1200, K: 1900, at: [0, 0.36, 0.1], size: 0.5, dir: 'flat', near: 0.12, fire: 1 } },
  floodlight: { lamp: { lm: 16000, K: 5000, at: [0.05, 1.57, 0.34], size: 0.45, dir: 'front', beam: 100, off: 1, glow: { flood_lights: 20000 } } },
  car: { lamp: { lm: 2000, K: 5000, size: 0.15, dir: 'front', beam: 40, tilt: 2, off: 1, pts: [{ at: [-0.69, 0.7, 2.3], lm: 1000 }, { at: [0.69, 0.7, 2.3], lm: 1000 }], glow: { glass_head: 9000, emit_tail: [250, [1, 0.001, 0]] } } },
};
for (const [g, set] of Object.entries(MORE_PROPS)) { const G = PROP_GROUPS.find(x => x[0] === g)[1];
  for (const [t, [name, w, d, h, rgb, { seat, tbl, ...own }, en, say]] of Object.entries(set)) { PROPS[t] = { name, w, d, h, rgb, ...own }; PH_PROPS.push(t); PROP_GLB.add(t); G.push(t); EN_PROP[t] = en; if (seat) SEATS.add(t); if (tbl) TABLES.add(t);
    for (const word of say.split(', ')) { const e = PK_ALIAS.prop.ids.find(x => x[0] === word); if (e) e[1].push(t); else PK_ALIAS.prop.ids.push([word, [t]]); } } }
for (const [t, d] of Object.entries(MORE_OLD)) { Object.assign(PROPS[t], d); if (!PROP_GLB.has(t) && d.w) { PH_PROPS.push(t); PROP_GLB.add(t); } }

/* ---------- pieces that shine ---------- */
const lampOf = o => PROPS[o.type].lamp || null;
// street lamps and signs come on by themselves once it is dark, and stay on indoors
const darkOut = () => !!roomInfo() || ['night', 'blue', 'dawn', 'studio'].includes(todOf());
// how bright a piece shines, 0–1. o.lit: 0–100, or 'auto'. Without it (a project from before) it gives no light: null
const litOf = o => { const q = lampOf(o); return !q || !q.lm || o.lit === undefined ? null : o.lit === 'auto' ? (darkOut() ? 1 : 0) : clamp(o.lit / 100, 0, 1); };
const litNew = t => { const q = PROPS[t].lamp; return !q || !q.lm ? undefined : q.off ? 0 : q.out ? 'auto' : 100; };
// how bright what shines on it looks: as bright as its light, and without one as it would be when new
const glowAt = o => { const q = lampOf(o), k = litOf(o); return k !== null ? k : q.off ? 0 : q.out && !darkOut() ? 0 : 1; };
// whether its white can be chosen: not that of a flame, a sign or a screen
const lampK = o => { const q = lampOf(o); return q && q.K && !q.fire && !q.flame && !q.off ? o.K ?? q.K : 0; };
// a white (K) or a colour as the camera's white balance shows it, at a luminance of 1
function lampCol(c, WB) { const v = Array.isArray(c) ? wbf(6500, WB).map((x, i) => x * c[i]) : wbf(c, WB), Y = lumRgb(v); return v.map(x => x / Y); }
const FLAT_SR = 2.6; // a panel shines like a wall does, by the cosine; drawn as a cone of 80° to each side whose edge begins in its middle, which holds this much of a sphere
// the lights of all pieces that are on, the ones that count most for the person in focus first; shaped like those of the fixtures (lightCtx)
function propLamps(s, rm, WB, boxes) { const out = [], A = (play && s === play.view ? play.orig : s).A;
  for (const o of inHand(p => !!lampOf(p))) { const q = lampOf(o), k = litOf(o); if (!k) continue; const F = yawFrame({ x: o.x, y: yOf(o), z: o.z }, o.yaw || 0), sx = (o.sx ?? 1) * (PH_PROPS.includes(o.type) ? -1 : 1), sh = o.sh ?? 1, sd = o.sd ?? 1;
    (q.pts || [q]).forEach((p, i) => { const g = x => p[x] ?? q[x], dir = g('dir') || 'all', omni = dir === 'all', flat = dir === 'flat' || dir === 'flatdown', beam = omni ? 360 : flat ? 160 : g('beam'), t = (g('tilt') || 0) * DEG, size = g('size') || 0.1, near = g('near') || 0.06, flux = p.lm * k;
      const P = fp3(F, p.at[0] * sx, p.at[1] * sh, p.at[2] * sd), D = omni || dir === 'down' || dir === 'flatdown' ? { x: 0, y: -1, z: 0 } : fv3(F, 0, -Math.sin(t), Math.cos(t)), fld = Math.min(beam / 2 * DEG * 1.35, SPOT_MAX), K = p.rgb ? 6500 : lampK(o) || g('K') || 6500, samples = [];
      if (size > 0.25) { const ax = norm(cross(D, Math.abs(D.y) > 0.95 ? { x: 1, y: 0, z: 0 } : UP)), ay = cross(ax, D); for (let j = 0; j < 4; j++) { const a = j / 4 * Math.PI * 2 + 0.4; samples.push(add(add(P, ax, Math.cos(a) * size * 0.35), ay, Math.sin(a) * size * 0.35)); } } else samples.push(P);
      const e = add(P, D, near), rgb = g('rgb'); // what it hangs on or stands in does not hold its light back
      out.push({ l: { id: o.id + '~' + i, fx: 'lamp', dim: k }, prop: o, P, D, I0: omni ? flux / (4 * Math.PI) : flat ? flux / FLAT_SR : ENG.cdOfCone(flux, beam), a: flat ? 0 : Math.min(beam / 2 * DEG, fld * 0.74), fld, omni, flux, K, col: lampCol(rgb && !p.K ? rgb : K, WB), rgb: !!rgb, samples, size, near, cuts: [], cut: 1, inRoom: inRoom(P, rm),
        boxes: boxes.filter(b => b.id !== o.id && segBox(b, P, e) === null), w: flux / (1 + ((P.x - A.x) ** 2 + (P.z - A.z) ** 2) / 36) }); }); }
  return out.sort((a, b) => b.w - a.w); }
const LAMP_FAINT = 5; // lumens: less than that is only seen to shine (it still counts for the bounce in a room)
// how many of them light the scene themselves; the rest shine, and count for the bounce
const lampMost = () => small() ? 5 : 10;

/* ---------- the shining parts in the 3-D picture ---------- */
const SCREENS = /^pic_(tv|screen|lyric|ledwall|tread|arc|ecg)$/; // black when they are off; a sign still shows its print
// the material of a shining part, its own for every piece since each has its own dimmer
function lampMat(m) { const c = m.clone(); c.userData = { glow: m.name }; c.envMap = null; if (m.map) m.map._keep = true; if (SCREENS.test(m.name)) { c.map = null; c.color.setRGB(0.012, 0.012, 0.014); c.roughness = 0.25; c.metalness = 0; } return c; }
// brightness and colour of a piece's shining parts for this shot's white balance. rec.lit: its meshes, rec.flames: its flames
function lampTint(o, rec, WB) { const q = lampOf(o), k = glowAt(o), key = [k, o.K, WB].join(); if (rec.tint === key) return; rec.tint = key; const wh = q.rgb ? 6500 : lampK(o) || q.K || 6500;
  for (const m of rec.lit || []) { const n = m.material.userData.glow, g = q.glow[n], [cd, rgb] = Array.isArray(g) ? g : [g], pic = /^pic_/.test(n); if (!m.material.emissive) continue; m.material.emissive.setRGB(...lampCol(rgb || (pic ? 6500 : q.own ? 3400 : wh), WB)); m.material.emissiveIntensity = cd * k; m.castShadow = !k; }
  for (const m of rec.flames || []) m.visible = k > 0; }

/* ---------- a piece in another colour ----------
   Its field `tint` is a paint of the list or a colour of one's own. TINT says what of the piece takes it: the beginning of the names of its main materials; for a scan and
   for what is drawn by code 1 = whatever has the piece's main colour, so the legs of a sofa stay wood, '@rrggbb' = whatever is about that colour, '*' = all of it.
   Grain, folds and dirt stay as light and dark. */
const TINT = { sofa: 'fab_sofa2', armchair: 'fab_sofa1', coffee: 'wood_walnut', table: 'wood_oak', bed: 'fab_duvet', nightstand: 'wood_night', wardrobe: 'plast_wardrobe', dresser: 'wood_dresser', tv: 'wood_tvstand', shelf: 'wood_shelf', rug: 'fab_rug', beanbag: 'fab_bean', plant: 'ceram_pot', bigplant: 'potted_plant_02_pot', houseplant: 'potted_plant_01_pot', coatstand: 'wood_walnut', modernarm: 'modern_arm_chair_01_pillow', cafe: 'wood_cafe', chair: 'wood_chair', counter: 'wood_counter', stool: 'leath_stool', kitchen: 'plast_cab', fridge: 'metal_fridge', tableset: 'fab_beige', coffeecart: 'CoffeeCart_01_cart', flowers: 'petal', photoframe: 'standing_picture_frame_01$', turntable: 'wood_walnut', carrier: 'plast_navy', backpack: 'fab_green', umbrella: 'fab_umb', frame1: 'hanging_picture_frame_01$', frame2: 'hanging_picture_frame_02$', frame3: 'fancy_picture_frame_01$', frame4: 'fancy_picture_frame_02$', corkboard: 'wood_oak', wallshelf: 'wood_oak', hangplant: 'ceram_white', radiator: 'paint_rad', desk: 'wood_desk', officechair: 'fab_office', judgebench: 'wood_walnut', safebox: 'paint_safe', marketstall: 'fab_awn$', washer: 'plast_white', medcurtain: 'fab_med', lowdine: 'wood_lacquer', soban: 'wood_lacquer', cushion: 'fab_bang', bedding: 'fab_ibul', bandaji: 'wood_red', byeongpung: 'fab_silk', seoan: 'wood_walnut', ricecooker: 'plast_white', kimchifr: 'paint_kf', shoecab: 'wood_white', drumtable: 'paint_drum', plasticstool: 'plast_stool', pyeongsang: 'wood_pine', coalstove: 'paint_stove', pew: 'wood_oak', fireescape: 'metal_fe', canopy: 'fab_canopy', makeup: 'wood_white', foldtable: 'plast_ivory', flightcase: 'wood_case', arcade: 'paint_arc', clawmachine: 'paint_claw', pooltable: 'fab_felt', pingpong: 'paint_pp', punchbag: 'leather$', slide: 'plast_side', seesaw: 'paint_play', bench: 'wood_bench', busstop: 'paint_bs', bollard: 'paint_bollard', cone: 'plast_cone', bin: 'paint_bin', hydrant: 'paint_hydrant', phonebooth: 'paint_ph', car: 'paint_car', van: 'paint_van', bus: 'paint_bus$', truck: '(paint_truck|metal_bed)$', busseat: 'fab_seat', subwayseat: 'fab_seat', planeseat: 'fab_navy', gaspump: 'paint_pumpr',
  dining: '@94876e', boots: '@0d3520', suitcase: '@393822', alarm: '@729c8c', grandclock: '@432510', mirror2: '@957851', toolcart: '@50775a', schooldesk: '@7d5d38', crt2: '@bbbbbb', ceilfan: '@0e0f10', daybed: '@c3c4bd', barber: '@1b1d22', microwave: '@683c0f', lounge: '@443022', motorbike: '@ad3f3f',
  olddrawer: '*', roundwood: '*', chstool: '*', chtea: '*', paintedbench: '*', oldshelf: '*' };
for (const t of 'bunkbed crib vanity piano curtain fan ottoman rocking sofa2 sofa3 sofa4 greenchair sidetable coffeeround cabinet vcabinet woodshelves ironbed cofmodern coflow lowtable indtable sidetall console foldstool pillows steelshelf dispshelf oldnight booth coffeebar roundtable barchair diningchair metalstool monobloc kettle pot vase1 vase2 vase3 books crt boombox basket megaphone trashbag wallclock cubicle schoolchair locker filing podium meeting metaldesk drawers binder storeshelf vending mannequin cashreg bathtub toilet sink examtable throne gothbed gothcab gothcom gothtable chest castledoor irongate chsofa chchair chcab chconsole stairs riser pillar backdrop director drums guitar fence parasol picnic tent campchair swing gazebo boat outdoorset planterbox lifejacket stall mailbox trashcan planter bike coveredcar crate barrel pallet watertank toolchest propane plasticcrate crate2 shopstool jerrycan bucket woodladder'.split(' ')) TINT[t] = 1;
const tintRgb = o => { const S = o.tint && TINT[o.type] ? surfOf(o.tint, true) : null; return S && !S.m && !S.tex ? S.rgb : null; };
const tintKeyed = type => TINT[type] === 1 || TINT[type][0] === '@';
const tintHas = (type, m) => TINT[type] === '*' || tintKeyed(type) ? !(m.transparent && m.opacity < 0.5) && !/^(emit|glow|glass|lamp)/.test(m.name || '') : new RegExp('^' + TINT[type]).test(m.name || '');
// how a colour is laid over what has the tone T {c: its shares of red, green and blue, l: how light it is}. A dark thing made light keeps less of its contrast, or its creases would turn black
// key: how far from that tone a spot may be: 0 = everything is coloured
const tintWith = (rgb, T, key) => { const l = lumRgb(rgb); return { c: rgb, m: [...T.c, T.l], g: l > T.l ? Math.max(0.4, Math.pow(T.l / l, 0.3)) : 1, key }; };
const tintNear = type => { if (!tintKeyed(type)) return 0; if (TINT[type] === 1) return 0.16; const c = hexLin('#' + TINT[type].slice(1)), s = c[0] + c[1] + c[2]; return 0.11 + 0.16 * Math.hypot(...c.map(v => v / s - 1 / 3)); }; // a strong colour is told from its neighbours more easily than a grey
function tintMix(c, q) { const st = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, s = Math.max(1e-4, c[0] + c[1] + c[2]), l = Math.max(1e-4, lumRgb(c)) / q.m[3], w = q.key ? (1 - st(q.key * 0.45, q.key, Math.hypot(...c.map((v, i) => v / s - q.m[i])))) * (1 - st(1.6, 2.3, Math.abs(Math.log(l)))) : 1;
  let k = Math.pow(l, q.g); if (k > 1) k = Math.min(Math.sqrt(k), 0.92 / Math.max(...q.c)); return c.map((v, i) => v + (q.c[i] * k - v) * w); }
const TINT_GLSL = { head: 'uniform vec3 tintC; uniform vec4 tintM; uniform vec2 tintG; float tintW = 0.;', // the same as tintMix
  col: `{ vec3 b = diffuseColor.rgb; float l = max( 1e-4, dot( b, vec3( .2126, .7152, .0722 ) ) ) / tintM.w, k = pow( l, tintG.x ); if ( k > 1. ) k = min( sqrt( k ), .92 / max( tintC.r, max( tintC.g, tintC.b ) ) );
  tintW = tintG.y > 0. ? ( 1. - smoothstep( tintG.y * .45, tintG.y, distance( b / max( 1e-4, b.r + b.g + b.b ), tintM.rgb ) ) ) * ( 1. - smoothstep( 1.6, 2.3, abs( log( l ) ) ) ) : 1.; diffuseColor.rgb = mix( b, tintC * k, tintW ); }`, metal: 'metalnessFactor *= 1. - tintW;' }; // painted metal is metal no more
// the tone most of a model's main part has: some points of its surface, each with the picture, the colour and the shade it has there
function texelOf(T) { const c = document.createElement('canvas'), n = c.width = c.height = 64, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(T.image, 0, 0, n, n); const D = x.getImageData(0, 0, n, n).data, lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return (u, v) => { u *= T.repeat.x; v *= T.repeat.y; u -= Math.floor(u); v -= Math.floor(v); if (T.flipY) v = 1 - v; const i = (Math.min(n - 1, v * n | 0) * n + Math.min(n - 1, u * n | 0)) * 4; return [lin(D[i]), lin(D[i + 1]), lin(D[i + 2])]; }; }
function toneOf(type) { const S = propSrc[type]; if (S.tone) return S.tone; const pts = [];
  for (const { geo, mat } of S.parts) { if (!tintHas(type, mat)) continue; const P = geo.attributes.position, C = geo.attributes.color, U = geo.attributes.uv, X = geo.index, n = (X ? X.count : P.count) / 3, st = Math.max(1, Math.floor(n / 900)), tx = mat.map && mat.map.image && U ? texelOf(mat.map) : null;
    for (let i = 0; i < n; i += st) { const v = [0, 1, 2].map(k => X ? X.getX(i * 3 + k) : i * 3 + k), q = v.map(j => ({ x: P.getX(j), y: P.getY(j), z: P.getZ(j) })), a = cross(sub3(q[1], q[0]), sub3(q[2], q[0])), w = Math.hypot(a.x, a.y, a.z) * st, mean = f => (f(v[0]) + f(v[1]) + f(v[2])) / 3, t = tx ? tx(mean(j => U.getX(j)), mean(j => U.getY(j))) : [1, 1, 1];
      const c = [mat.color.r * t[0], mat.color.g * t[1], mat.color.b * t[2]]; if (C && mat.vertexColors) { c[0] *= mean(j => C.getX(j)); c[1] *= mean(j => C.getY(j)); c[2] *= mean(j => C.getZ(j)); } const s = c[0] + c[1] + c[2]; if (w > 0 && s > 0.002) pts.push({ c: c.map(x => x / s), l: lumRgb(c), w }); } }
  const near = (c, r) => pts.filter(p => Math.hypot(p.c[0] - c[0], p.c[1] - c[1], p.c[2] - c[2]) < r), sum = (L, f) => L.reduce((s, p) => s + f(p) * p.w, 0); let L = pts; const hint = String(TINT[type])[0] === '@' ? hexLin('#' + TINT[type].slice(1)) : null;
  if (hint) { const s = hint[0] + hint[1] + hint[2], l = lumRgb(hint); L = near(hint.map(v => v / s), 0.07).filter(p => Math.abs(Math.log(p.l / l)) < 0.9); }
  else if (TINT[type] === 1 && pts.length > 40) { let best = -1; for (let i = 0; i < pts.length; i += Math.ceil(pts.length / 60)) { const N = near(pts[i].c, 0.06), W = sum(N, () => 1); if (W > best) { best = W; L = N; } } for (let i = 0; i < 2; i++) { const W = sum(L, () => 1); L = near([0, 1, 2].map(k => sum(L, p => p.c[k]) / W), 0.08); } }
  const W = sum(L, () => 1); return S.tone = W > 0 ? { c: [0, 1, 2].map(k => sum(L, p => p.c[k]) / W), l: Math.max(0.004, sum(L, p => p.l) / W) } : { c: [1 / 3, 1 / 3, 1 / 3], l: 0.3 }; }
// a model's material in the colour of this piece; those of colours that were only tried go again
const tints = new Map();
function tintMat(o, p) { const rgb = tintRgb(o), id = p.mat.uuid + o.tint; if (!rgb || !tintHas(o.type, p.mat)) return p.mat; if (tints.has(id)) return tints.get(id);
  if (tints.size > 40) { const use = new Set(state.set.props.flatMap(q => q.tint && propSrc[q.type] && propSrc[q.type].parts ? propSrc[q.type].parts.map(r => r.mat.uuid + q.tint) : [])); for (const [k, m] of tints) if (!use.has(k)) { tints.delete(k); propMetal.delete(m); m.dispose(); } }
  const m = p.mat.clone(); m.userData.tint = tintWith(rgb, toneOf(o.type), tintNear(o.type)); if (propMetal.has(p.mat)) propMetal.add(m); tints.set(id, m); return m; }
// the same for a piece drawn by code
function tintFaces(F, o) { const rgb = tintRgb(o); if (!rgb) return F; const h = String(TINT[o.type])[0] === '@', d = h ? hexLin('#' + TINT[o.type].slice(1)) : PROPS[o.type].rgb, s = d[0] + d[1] + d[2], q = tintWith(rgb, { c: d.map(v => v / s), l: lumRgb(d) }, h ? tintNear(o.type) : 0.16), seen = new Map();
  const to = m => { if (!m || !m.rgb || m.emit || m.css || m.alpha || m.mirror) return m; if (seen.has(m)) return seen.get(m); const c = tintMix(m.rgb, q), n = { ...m, rgb: c.some((v, i) => Math.abs(v - m.rgb[i]) > 0.002) ? c : m.rgb }; if (m.front) n.front = to(m.front); if (m.back) n.back = to(m.back); seen.set(m, n); return n; }, solids = new Set();
  for (const f of F) { f.m = to(f.m); if (f.s && !solids.has(f.s)) { solids.add(f.s); f.s.m = to(f.s.m); } } return F; }
/* ---------- what stands on a shop's shelves: packs, bags, cups, cans and bottles, the same article several abreast as shops set them out ---------- */
// printing inks as they give light back (linear), and the articles: the pack's colour and its label's
const INK = { r: [0.45, 0.02, 0.025], b: [0.015, 0.07, 0.34], s: [0.1, 0.34, 0.58], y: [0.78, 0.48, 0.03], o: [0.66, 0.17, 0.015], g: [0.02, 0.2, 0.05], l: [0.32, 0.5, 0.05], v: [0.13, 0.035, 0.22], p: [0.62, 0.16, 0.26], w: [0.76, 0.76, 0.73],
  c: [0.7, 0.58, 0.38], n: [0.12, 0.045, 0.018], k: [0.02, 0.02, 0.022], t: [0.015, 0.22, 0.24], m: [0.5, 0.51, 0.53] };
const GOODS = 'rw ry yr yn bw bs wb wr wg gw gy lw oy ow vw vp pw cn nc kr ky ty tw sw wo'.split(' '), DRINKS = { can: 'rw bs kr gw oy sw mb yn vw lw wr tw', bottle: 'nr ly sb cw og gw ow sw kr tw cn wp' }; // of the bottles the first is what is in them
// something turned, standing at x, y, z: rows of [height, radius, material up to the next row], the last one its lid
function turned(out, F, x, y, z, R, n) { mLoft(out, F, R.map(([h, r]) => ringY(y + h, r, r, x, z, 2, n)), i => R[Math.min(i, R.length - 1)][2], { caps: 2 }); }
// one article in the place cx, its front q metres behind the edge z of the shelf, dir the way it looks; back: a second one behind it, of which only the top is seen
function goodsPut(out, F, kind, code, cx, y, z, dir, S, back) {
  const a = { rgb: INK[code[0]], gloss: 1 }, b = { rgb: INK[code[1]], gloss: 1 }, tin = MAT.metal, w = { rgb: INK.w, gloss: 1 }, r = S.w / 2, H = S.h, cz = z - dir * (S.q + r), n = back ? 8 : 10;
  if (kind === 'can') return turned(out, F, cx, y, cz, back ? [[H * 0.6, r, a], [H - 0.009, r, tin], [H, r * 0.82, tin]] : [[0, r, a], [H * 0.24, r, b], [H * 0.68, r, a], [H - 0.009, r, tin], [H, r * 0.82, tin]], n);
  if (kind === 'bottle') { const cap = code[1] === 'w' ? b : w; return turned(out, F, cx, y, cz, back ? [[H * 0.62, r, a], [H * 0.86, r * 0.44, cap], [H, r * 0.44, cap]] : [[0, r * 0.97, a], [H * 0.26, r, b], [H * 0.56, r, a], [H * 0.66, r * 0.98, a], [H * 0.86, r * 0.42, cap], [H * 0.88, r * 0.47, cap], [H, r * 0.47, cap]], n); }
  if (kind === 'cup') { for (let i = back ? S.up - 1 : 0; i < S.up; i++) turned(out, F, cx, y + i * H, cz, [...(back ? [[H * 0.5, r * 0.84, a]] : [[0, r * 0.72, a], [H * 0.3, r * 0.79, b], [H * 0.72, r * 0.89, a]]), [H * 0.93, r * 0.94, w], [H * 0.935, r, w], [H * 0.985, r, i < S.up - 1 ? w : b]], n); return; }
  if (kind === 'bag') return mLoft(out, F, [[0, 0.98, 0.004], [0.12, 1, 0.024], [0.36, 1, 0.036], [0.66, 1, 0.034], [0.92, 0.985, 0.012], [1, 0.98, 0.003]].slice(back ? 3 : 0).map(([t, u, d]) => ringY(y + H * t, r * u, d, cx, z - dir * (S.q + 0.036 + H * t * 0.1), 3, 10)), i => i === (back ? -1 : 2) ? b : a);
  // a carton as deep as the shelf: front, top and sides, its label printed on the front
  const at = (x, h, q) => fp3(F, cx + x, y + h, z - dir * q), face = (p, nx, ny, nz, m) => out.push({ p, n: fv3(F, nx, ny, nz), m }), e = S.q + S.d, lab = (x0, h0, x1, h1, m) => face([[x0, h0], [x1, h0], [x1, h1], [x0, h1]].map(([x, h]) => at(x * r, h * H, S.q - 0.0008)), 0, 0, dir, m);
  const A = { rgb: INK[code[0]] }, L = { rgb: INK[code[1]] }; face([at(-r, 0, S.q), at(r, 0, S.q), at(r, H, S.q), at(-r, H, S.q)], 0, 0, dir, A); face([at(-r, H, S.q), at(r, H, S.q), at(r, H, e), at(-r, H, e)], 0, 1, 0, A);
  for (const k of [-1, 1]) face([at(k * r, 0, S.q), at(k * r, 0, e), at(k * r, H, e), at(k * r, H, S.q)], k, 0, 0, A);
  if (S.v === 0) { lab(-1, 0.08, 1, 0.46, L); lab(-0.7, 0.62, 0.7, 0.8, L); } else if (S.v === 1) { lab(-1, 0, 1, 0.3, L); lab(-0.55, 0.42, 0.55, 0.88, L); } else { lab(-1, 0, -0.45, 1, L); lab(-0.25, 0.68, 0.8, 0.84, L); } }
// a shelf filled from x0 to x1: its boards' top at y, its front edge at z, looking dir, dep deep, with room above; kinds: what may stand on it. Each article has its price on the edge
function goodsRow(out, F, { x0, x1, y, z, dir, dep, room, kinds, rnd, big, tags }) {
  const pick = L => L[Math.floor(rnd() * L.length)], quad = (xa, ya, xb, yb, o, m) => out.push({ p: [[xa, ya], [xb, ya], [xb, yb], [xa, yb]].map(([x, h]) => fp3(F, x, h, z + dir * o)), n: fv3(F, 0, 0, dir), m }); let x = x0, last = '';
  for (let guard = 0; x < x1 - 0.05 && guard < 60; guard++) { const kind = pick(kinds); let code; do code = pick(kind === 'can' || kind === 'bottle' ? DRINKS[kind].split(' ') : GOODS); while (code[0] === last); last = code[0];
    const S = { q: 0.012 + rnd() * 0.012, v: Math.floor(rnd() * 3), up: 1 }; let n = 2 + Math.floor(rnd() * 3);
    if (kind === 'can') { S.w = 0.066; S.h = pick([0.115, 0.122, 0.155]); n++; } else if (kind === 'bottle') { S.w = 0.064 + rnd() * 0.012; S.h = 0.2 + rnd() * 0.04; } else if (kind === 'cup') { S.w = 0.1; S.h = 0.108; S.up = room > 0.25 ? 2 : 1; }
    else if (kind === 'bag') { S.w = 0.145 + rnd() * 0.04; S.h = Math.min(room - 0.05, 0.2 + rnd() * 0.05); n = 2 + Math.floor(rnd() * 2); } else { S.w = big ? 0.13 + rnd() * 0.08 : 0.06 + rnd() * 0.06; S.h = Math.min(room - 0.04, big ? 0.2 + rnd() * 0.1 : 0.12 + rnd() * 0.1); S.d = dep - S.q - 0.01; }
    const step = S.w + (kind === 'pack' ? 0.002 : 0.005); n = Math.min(n, Math.floor((x1 - x + 0.004) / step)); if (n < 1) { if (x1 - x < 0.07) break; continue; }
    for (let i = 0; i < n; i++) { const cx = x + step * i + S.w / 2, gone = rnd() < 0.05; if (gone && kind !== 'pack') continue; goodsPut(out, F, kind, code, cx, y, z, dir, S); if (kind !== 'pack') goodsPut(out, F, kind, code, cx, y, z, dir, { ...S, q: S.q + (kind === 'bag' ? 0.085 : S.w + 0.004) }, true); }
    if (tags) { quad(x + 0.004, y - 0.032, x + 0.052, y - 0.006, 0.0015, { rgb: INK.w }); if (rnd() < 0.18) quad(x + 0.06, y - 0.05, x + 0.13, y - 0.002, 0.003, { rgb: INK[pick(['y', 'r', 'l'])] }); }
    x += step * n + 0.008; } }
// a piece in words: its colour goes before its name, in place of the colour the name may have ('a black leather sofa' → 'a navy blue leather sofa')
const COL_WORDS = /\b(white|black|green|blue|red|yellow|orange|brown|pink|purple|navy|grey|gray|gold|dark|silver) /g;
function propWord(o, ko) { const n = ko ? PROPS[o.type].name : EN_PROP[o.type]; if (!n || !tintRgb(o)) return n; const c = finWord(o.tint, ko); if (ko) return c + ' ' + n; const w = n.replace(/^(an?|some) /, '').replace(COL_WORDS, ''); return (/^some /.test(n) ? 'some ' : /^an? /.test(n) ? /^[aeiou]/.test(c) ? 'an ' : 'a ' : '') + c + ' ' + w; }
