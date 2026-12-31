# 카메라·렌즈·조명 값의 출처

앱의 값은 제조사가 공개한 자료를 따른다. 자료를 찾지 못한 것은 아래 "확인하지 못한 것"에 적고, 앱에서는 표시를 비우거나 출력으로 계산한다.

## 확인한 자료

| 대상 | 출처 |
|---|---|
| ARRI Signature Prime | https://www.arri.com/en/cine-lenses/signature-lenses/signature-primes-zooms/signature-primes |
| ARRI/ZEISS Master Anamorphic | https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-anamorphics/arri-master-anamorphic-technical-data |
| Cooke Macro/i | https://cookeoptics.com/wp-content/uploads/2022/10/COOKE_Macro-i_Specification_052523.pdf |
| Panavision Primo 70 | https://www.panavision.com/products/primo-70-series |
| Tokina Vista 21·29mm | https://britishcinematographer.co.uk/tokina-cinema-21mm-t1-5-and-29mm-t1-5-vista-prime-lenses-released/ |
| Atlas Orion | https://atlaslensco.com/products/orion-series-anamorphic-lenses |
| Canon EOS C50 | https://www.canon-europe.com/video-cameras/eos-c50/specifications/ |
| Sony BURANO | https://pro.sony/en_PR/burano |
| Sony α6700 | https://www.cined.com/camera-database/?camera=Alpha-a6700 |
| ARRI SkyPanel | https://www.arri.com/resource/blob/241788/02c92695933016dd0c957f4c24c5e743/arri-skypanel-photometrics-overview-data.pdf |
| ARRI D 시리즈(HMI 프레넬) | https://www.arri.com/resource/blob/324514/88bf4800bc0e0e7c16c9a25130d06eff/arri-d-series-overview-poster-feb2023-data.pdf |
| ARRI M 시리즈 | https://www.arri.com/resource/blob/66428/82215f110b6ff75f7b335efd4f7d7bb9/arri-m-series-tech-specs-poster-data.pdf |
| ARRI 프레넬 | https://www.arri.com/resource/blob/188698/08dceac882ecfd6d1e21035732f21ecd/arri-fresnel-overview-poster-en-data.pdf |
| ARRI True Blue T | https://www.arri.com/resource/blob/188694/f9f11a41dfd310d2ff4700a188732e97/arri-true-blue-t-series-overview-poster-en-data.pdf |
| ARRILITE Plus | https://www.arri.com/resource/blob/188696/0253fcb6bdd8889a17b6fceeb267a050/arrilite-plus-overview-poster-en-data.pdf |
| Kino Flo Celeb 450 | https://kinoflo.com/celeb-450-led-dmx/ · https://www.adorama.com/kfcel450yu.html |
| Nanlite PavoTube II X | https://www.videomaker.com/news/nanlites-pavotube-ii-x-leds-offers-an-insane-cct-range/ |
| Aputure LS 600c Pro | https://www.texasmediasystems.com/aputure-ls-600c-pro-v-mount.html |
| Aputure LS C300d II | https://help.aputure.com/en/ls300d-ii/photometrics-and-specifications |
| ECA·ECT 전구 | https://www.adorama.com/lmeca.html · https://www.adorama.com/lmect.html |
| ETC Source Four | https://openlab.citytech.cuny.edu/rgarcia12-eportfolio/files/2018/05/s4-photometrics.pdf |
| 레드헤드·블론드 | https://www.theatrecrafts.com/archive/documents/pulsar_redhead_blonde.pdf |

## 확인하지 못한 것과 추정한 것

- Sony α7S III·ZV-E1의 두 번째 기준 감도는 CineD가 잰 값이고 제조사 공식 값이 아니다.
- Z CAM E2 Mark II, Panasonic S1 II 계열, Leica SL2·SL2-S의 두 번째 기준 감도는 확인하지 못해 표시하지 않는다.
- 제조사 배광표가 없는 조명은 출력으로 계산한다: 텅스텐 100W·200W·10kW, HMI 200W, LED COB 120W·200W·1200W, 1×1·2×1 패널, 일반 튜브, 종이등의 종이 손실.
- 가로등은 흔한 LED 가로등의 효율(1W에 약 130lm)로 잡았다. 하이퍼 리플렉터의 빔 26도는 추정이다.
- 도시 밤하늘의 밝기 0.15cd/m²는 흔한 값이고, 찾아본 자료에서 가져온 것이 아니다.
- 그림자의 부드러운 정도는 광원 크기로 정한 어림이다(지름 90cm 광원에서 물체와 벽 사이 1m마다 양쪽으로 약 4cm). 거리마다 다시 계산하지는 않는다.

## 벽·바닥 마감 그림(`surf/`)과 방의 마루

Poly Haven(https://polyhaven.com)의 사진 질감은 CC0라 출처 표시 의무가 없지만, 어디서 왔는지 적어 둔다. `이름 ← 원본` 순서다. 밝기와 색은 일부 고쳤고, 타일 한 장의 크기는 원본에 적힌 치수를 따르되 벽돌은 한 장이 약 19cm가 되게 맞췄다.

`bamboo` ← bamboo_wall, `basalt` ← rock_wall_08, `block` ← concrete_block_wall, `boardblack` ← japanese_wooden_wall, `boardblue` ← blue_painted_planks, `boardold` ← old_planks_02, `boardwhite` ← white_planks_clean, `brickblack` ← dark_brick_wall, `brickold` ← brick_wall_001, `brickpave` ← brick_pavement_02, `brickred` ← red_brick, `brickwhite` ← painted_brick, `brickworn` ← red_brick_plaster_patch_02, `brickyellow` ← yellow_brick, `carpetoff` ← dirty_carpet, `castle` ← medieval_blocks_05, `cement` ← brushed_concrete, `clay` ← grey_plaster_03, `cobble` ← cobblestone_floor_08, `container` ← container_side, `corr` ← corrugated_iron_03, `cotto` ← terracotta_floor_tiles, `deck` ← wood_floor_deck, `factory` ← factory_wall, `flagstone` ← stone_tiles, `floorlight` ← laminate_floor_02, `floorold` ← old_wood_floor, `floorpine` ← wood_floor_worn, `gravel` ← gravel_floor_02, `herring` ← herringbone_parquet, `hex` ← hexagonal_concrete_paving, `leaves` ← forest_leaves_02, `limestone` ← floor_tiles_02, `lino` ← old_linoleum_flooring_01, `louver` ← synthetic_wood, `paver` ← interlocking_concrete_pavers, `peel` ← peeling_painted_wall, `plaster` ← plastered_wall_04, `plasterold` ← white_rough_plaster, `plate` ← metal_plate_02, `ply` ← plywood, `rubber` ← rubber_tiles, `rust` ← rusty_metal_04, `shutter` ← painted_metal_shutter, `siding` ← dark_planks, `slabconc` ← concrete_slab_wall, `slate` ← stacked_stone_wall, `snow` ← snow_02, `soil` ← farm_soil, `stone` ← stone_wall, `stucco` ← white_stucco, `tieconc` ← concrete_wall_007, `tileold` ← worn_tile_floor, `travertine` ← marble_01, `vinyl` ← linoleum_brown, `walnut` ← wood_floor, `woodmix` ← raw_plank_wall, `wpold` ← decrepit_wallpaper, `yard` ← dirt_floor, `env/floor_oak` ← laminate_floor_03

직접 그린 것(코드로 만든 무늬): `brass`, `carpetp`, `checker`, `damask`, `drapeblack`, `drapered`, `drapewhite`, `foam`, `hanji`, `marble`, `marbleb`, `mosaic`, `silk`, `steel`, `subway`, `tbar`, `terrazzo`, `texboard`, `tilegreen`, `tilesq`, `wpcloud`, `wpflower`, `wpgeo`, `wpleaf`, `wpstripe`. 젖은 도로(`wetroad`)는 앱의 아스팔트 사진에 물웅덩이를 그려 넣었다. `tieconc`의 줄눈과 구멍, `vinyl`의 무늬도 직접 그렸다.

직접 만든 가구와 소품의 재질(`props/s_*.jpg`)도 Poly Haven의 사진이다. 색은 빼고 밝고 어두운 결만 남겼다(평균 0.42). 색은 모형의 재질이 정한다. 어떤 재질에 어느 사진을 쓰는지는 `app/main.js`의 `SURF_OF`에 있다. `s_wear.jpg`(손때와 잔 흠집)는 계산으로 만들었다.

| 이름 | 원본 |
|---|---|
| `s_oak`, `s_walnut`, `s_cherry` | oak_veneer_01, natural_walnut_veneer, cherry_veneer |
| `s_ply`, `s_pine` | plywood, coated_pine |
| `s_leather`, `s_terry`, `s_velvet` | leather_white, terry_cloth, velour_velvet |
| `s_fleece`, `s_canvas`, `s_rug` | polar_fleece, hessian_380, curly_teddy_natural |

## 햇빛과 하늘

- **해의 높이와 방향**: 위도 37.57도(서울)에서 달과 시각으로 계산한다(`sunPos`).
- **밝기**: 북미조명학회(IES)의 낮빛 식을 쓴다. 해는 `127.5klx · e^(−0.21 · 공기 두께)`, 공기 두께는 Kasten·Young 식이다. 하늘은 맑음 `800 + 15500 · √sin(높이)` lx, 흐림 `300 + 21000 · sin(높이)` lx다. 상수는 공개 프로그램 `simcruisegame/osds`의 `OsdsDaylightModel.cpp`에 적힌 것으로 확인했고, 감쇠 0.21은 1984년 IES 논문을 소개한 글에도 나온다. 원문은 열어 보지 못했다: [1984년 논문](https://escholarship.org/content/qt3dt6v4dn/qt3dt6v4dn.pdf), [NBSIR 84-2859](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir84-2859.pdf), [NBSIR 85-3251](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir85-3251.pdf).
- **어림한 것**: 「구름 조금」은 해를 절반, 하늘을 1.3배로 잡았다. 해가 진 뒤에는 2.4도 내려갈 때마다 하늘이 10분의 1이 되고, 0.3lx(도시 불빛)보다 어두워지지 않는다. 햇빛과 하늘의 색온도도 흔한 값을 이은 것이다.
- **하늘의 밝기 분포**: 사진 하늘을 CIE 표준 일반 하늘([CIE S 011](https://www.cie.co.at/publications/spatial-distribution-daylight-cie-standard-general-sky-0), [ISO 15469:2004](https://standards.iteh.ai/catalog/standards/iso/30c18c4b-2577-444c-a14a-18b25717cdb1/iso-15469-2004))의 맑은 하늘(12형)과 견주어 확인했다. 견줄 때 쓴 식은 [colour 라이브러리의 구현](https://colour.readthedocs.io/en/latest/_modules/colour/phenomena/sky/cie2003.html)을 보고 옮겼다.
- **해의 크기와 번짐**: 해는 0.53도다. 렌즈 안에서 번지는 빛은 각도의 제곱에 반비례하게 직접 정했고, 특정 렌즈의 값이 아니다.
- **차 안의 빛**: 바깥 빛의 42%로 잡았다. 창 크기로 어림한 값이다.
- **바다**: 물결은 직접 계산해 그린다. 특정 바다의 자료가 아니다.
- **색온도와 화이트밸런스**: 흑체 복사(플랑크 법칙)를 1931년 표준 관찰자 곡선의 근사식(Wyman·Sloan·Shirley)으로 바꾸고, Bradford 방식으로 화이트밸런스를 맞춘다.

하늘 사진은 모두 Poly Haven의 CC0 HDR 사진(4K)이다(`env/sky_*.jpg`). 해를 지우고 밝기를 앱의 단위에 맞춰 다시 담았다. 방향마다 다른 하늘 밝기와 색(`app/sky.js`의 `SKY_LEAN`)은 같은 HDR 사진에서 쟀다. 방 안에 드는 빛은 Blender Cycles로 같은 방을 계산해 견주었다: 하늘빛과 햇빛을 더한 조도가 36곳 평균 −0.1스톱, 흩어짐 0.2스톱이다.

배경과 소품의 나무·덤불·울타리(`env/scenery.glb`)는 Poly Haven의 CC0 사진을 잘라 새로 짠 잎가지를 입는다: 넓은잎 ← searsia_lucida, 바늘잎과 나무껍질 ← fir_tree_01. 잎의 밝기는 예전 그림의 평균에 맞췄다.

| 파일 | 원본 | 만든 사람 |
|---|---|---|
| `sky_e1`, `sky_e6`, `sky_e18` | syferfontein_1d·6d·18d_clear_puresky | Greg Zaal, Jarod Guest |
| `sky_e50` | qwantani_noon_puresky | Greg Zaal, Jarod Guest |
| `sky_p5` | kloppenheim_06_puresky | Greg Zaal, Jarod Guest |
| `sky_p48` | kloofendal_48d_partly_cloudy_puresky | Greg Zaal, Jarod Guest |
| `sky_e-4` | rosendal_park_sunset_puresky | Dimitrios Savva, Jarod Guest |
| `sky_e-4c` | belfast_sunset_puresky | Greg Zaal, Dimitrios Savva, Jarod Guest |
| `sky_night` | kloppenheim_07_puresky(옅은 구름만 도시 불빛 색으로) | Greg Zaal, Jarod Guest |

## HDRI 장소(`env/hdri_*.jpg`)와 HDR 파일

모두 Poly Haven의 CC0 HDR 사진(4K)이다. 밝기를 앱의 단위에 맞춰 접어 담았고(`app/hdri.js`), 면마다 받는 빛(`HDRI_M`)은 같은 HDR에서 쟀다. 원본과 견준 오차는 열여섯 방향 평균 0.09~0.41스톱이다(해나 가로등이 센 `road`, `alley`가 크다).

| 이름 | 원본 | 찍은 이 | 색온도 |
|---|---|---|---|
| studio | studio_small_09 | Sergej Majboroda | 2750K |
| flat | lebombo | Greg Zaal | 4200K |
| cafe | comfy_cafe | Sergej Majboroda | 2850K |
| ware | empty_warehouse_01 | Sergej Majboroda | 5900K |
| metro | metro_noord | Greg Zaal | 3400K |
| road | wide_street_01 | Sergej Majboroda | 5500K |
| wood | mossy_forest | Greg Zaal | 자료 없음, 추정 |
| dusk | venice_sunset | Greg Zaal | 5400K |
| alley | cobblestone_street_night | Greg Zaal, Jenelle van Heerden | 2200K |

사진에는 절대 밝기가 없다. 장소마다 넣은 조도(룩스, `HDRIS`의 `lux`)는 그런 곳의 전형적인 값을 정한 것이고, 화면에서 밝기(±4스톱)로 맞춘다. 실내에서 오는 부드러운 빛은 방향에 따라 다르게 들지만, 또렷한 그림자는 사진에서 찾아낸 해나 센 등 하나만 만든다.

## 조리개 날과 보케

날 수(`app/data.js`의 `LENS_IRIS`)는 찾은 렌즈에만 적었다: Sigma FF High Speed 9(sigma-global.com), Canon Sumire·CN-E 11(canon.co.uk), ZEISS Supreme 16(Lensrentals), CP.3 14(B&H), Cooke S4/i 8(PetaPixel, Newsshooter), ARRI Signature Prime 11(ProVideo Coalition), Fujinon Premista 13(fujifilm.com), Sony FE 50mm F1.2 GM 11, Canon RF 50mm F1.2 L 10(canon.co.uk). 나머지는 원형으로 그리고, 쓰는 이가 날 수를 고를 수 있다. 날이 휜 정도는 열린 만큼 원에 가까워지는 근사다. 가장자리 보케(고양이 눈)는 렌즈별 자료가 없어 기본으로 끄고, 켜면 세기를 고르는 연출 값이다. 회절은 에어리 원반(지름 2.44λN)을 초점 맞은 곳에만 따로 넣는다. 브리딩은 자료가 있는 렌즈만 적용한다.

## 소품 모형(`props/`)

아래 모형은 Poly Haven의 스캔·제작 모형(CC0)을 휴대폰에 맞게 줄여 옮겼다. `이름 ← 원본` 순서다. 크기는 원본의 실제 치수를 따랐다.

`alarm` ← alarm_clock_01, `barrier2` ← concrete_road_barrier_02, `basket` ← wicker_basket_01, `binder` ← binder_notebook, `books` ← book_encyclopedia_set_01, `boombox` ← boombox, `boots` ← rubber_boots, `boulder` ← namaqualand_boulder_04, `bowl` ← wooden_bowl_01, `broom` ← wooden_broom, `bucket` ← wooden_bucket_01, `buoy` ← ocean_buoy, `bust` ← marble_bust_01, `caged` ← caged_hanging_light, `cake` ← strawberry_chocolate_cake, `camcorder` ← vintage_video_camera, `candles` ← brass_candleholders, `carrotcake` ← carrot_cake, `cashreg` ← CashRegister_01, `castledoor` ← large_castle_door, `cctv` ← security_camera_01, `ceilfan` ← ceiling_fan, `cement` ← cement_bag, `chand1` ← Chandelier_01, `chand2` ← Chandelier_03, `chand3` ← lantern_chandelier_01, `chcab` ← chinese_cabinet, `chchair` ← chinese_armchair, `chconsole` ← chinese_console_table, `chemset` ← chemistry_set, `chess` ← chess_set, `chest` ← treasure_chest, `chlamp` ← chinese_chandelier, `chsofa` ← chinese_sofa, `chstool` ← chinese_stool, `chtea` ← chinese_tea_table, `cliff` ← rock_face_01, `clipboard` ← clipboard, `coflow` ← CoffeeTable_01, `cofmodern` ← modern_coffee_table_01, `console` ← ClassicConsole_01, `console8` ← gaming_console, `crate2` ← wooden_crate_02, `croissant` ← croissant, `crt` ← Television_01, `crt2` ← television_02, `crutches` ← vintage_crutches_01, `cutboard` ← wooden_cutting_board, `dartboard` ← dartboard, `deadtrunk` ← dead_tree_trunk, `desklamp` ← desk_lamp_arm_01, `dispshelf` ← wooden_display_shelves_01, `drillpress` ← drill_press_01, `extinguisher` ← korean_fire_extinguisher_01, `firealarm` ← fire_alarm, `foldstool` ← folding_wooden_stool, `frame1` ← hanging_picture_frame_01, `frame2` ← hanging_picture_frame_02, `frame3` ← fancy_picture_frame_01, `frame4` ← fancy_picture_frame_02, `goblets` ← brass_goblets, `gothbed` ← GothicBed_01, `gothcab` ← GothicCabinet_01, `gothcom` ← GothicCommode_01, `gothtable` ← gothic_coffee_table, `greenchair` ← GreenChair_01, `hose` ← garden_hose_wall_mounted_01, `houseplant` ← potted_plant_01, `indtable` ← industrial_coffee_table, `irongate` ← large_iron_gate, `jerrycan` ← metal_jerrycan, `jug` ← jug_01, `kettle` ← vintage_electric_kettle, `lantern` ← Lantern_01, `lifebuoy` ← lifebuoy, `lifejacket` ← life_jacket, `lowtable` ← small_wooden_table_01, `manhole` ← water_manhole_cover, `mantelclock` ← mantel_clock_01, `masonry` ← scandinavian_masonry_heater, `medbox` ← medical_box, `megaphone` ← Megaphone_01, `metalrack` ← worn_metal_rack, `microscope` ← vintage_microscope, `microwave` ← vintage_microwave, `milcrate` ← wooden_military_crate, `mirror2` ← ornate_mirror_01, `oillamp` ← vintage_oil_lamp, `olddrawer` ← vintage_wooden_drawer_01, `oldlaptop` ← classic_laptop, `oldnight` ← ClassicNightstand_01, `oldshelf` ← wooden_bookshelf_worn, `oldstreetlamp` ← street_lamp_01, `payphone` ← korean_public_payphone_01, `pendant1` ← hanging_industrial_lamp, `pendant2` ← modern_ceiling_lamp_01, `pens` ← stationery_supplies, `photocam` ← Camera_01, `photoframe` ← standing_picture_frame_01, `pillows` ← throw_pillows_01, `planterbox` ← planter_box_03, `pot` ← pot_enamel_01, `powerbox` ← power_box_01, `projector8` ← filmstrip_projector_8mm, `radio` ← vintage_radio_transceiver, `roundwood` ← round_wooden_table_02, `sconce` ← industrial_wall_sconce, `sconce2` ← industrial_wall_lamp, `seclight` ← security_light, `shopstool` ← metal_stool_02, `sidetall` ← side_table_tall_01, `smallplant` ← potted_plant_04, `sofa4` ← Sofa_01, `spinwheel` ← spinning_wheel_01, `statue` ← gothic_statue, `steelshelf` ← steel_frame_shelves_03, `stove2` ← barrel_stove, `stump` ← tree_stump_01, `suitcase` ← vintage_suitcase, `teaset` ← tea_set_01, `throne` ← WoodenChair_01, `toolcart` ← tool_cart, `trashbag` ← trashbag, `utilbox` ← utility_box_02, `vase1` ← antique_ceramic_vase_01, `vase2` ← ceramic_vase_03, `vase3` ← brass_vase_01, `wallclock` ← wall_clock, `welder` ← portable_welding_cart, `winebarrel` ← wine_barrel_01, `woodladder` ← wooden_ladder, `woodlantern` ← wooden_lantern_01

나머지는 직접 만든 모형이다. 실물의 흔한 치수로 만들었고 특정 상표나 제품을 본뜨지 않았다. 승용차도 상표 없는 가상의 차다. 간판, 현수막, 포스터의 글자는 SIL OFL 글꼴(Black Han Sans, Do Hyeon, Gowun Batang, Hi Melody, Jua, Nanum Brush Script, Noto Sans KR, Pacifico)로 그린 그림이고, 글꼴 파일은 들어 있지 않다.

전등 소품의 밝기(광속)와 색온도는 종류마다 흔한 값으로 잡았다. 간판과 화면은 그림의 평균 밝기와 색으로 둘레를 비춘다.
