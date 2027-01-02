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

직접 만든 나무 가구의 결(`props/tex_wood.jpg`)도 Poly Haven의 사진이다: oak_veneer_05.

## 햇빛과 하늘

- **해의 높이와 방향**: 위도 37.57도(서울)에서 달과 시각으로 계산한다(`sunPos`).
- **밝기**: 북미조명학회(IES)의 낮빛 식을 쓴다. 해는 `127.5klx · e^(−0.21 · 공기 두께)`, 공기 두께는 Kasten·Young 식이다. 하늘은 맑음 `800 + 15500 · √sin(높이)` lx, 흐림 `300 + 21000 · sin(높이)` lx다. 상수는 공개 프로그램 `simcruisegame/osds`의 `OsdsDaylightModel.cpp`에 적힌 것으로 확인했고, 감쇠 0.21은 1984년 IES 논문을 소개한 글에도 나온다. 원문은 열어 보지 못했다: [1984년 논문](https://escholarship.org/content/qt3dt6v4dn/qt3dt6v4dn.pdf), [NBSIR 84-2859](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir84-2859.pdf), [NBSIR 85-3251](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir85-3251.pdf).
- **어림한 것**: 「구름 조금」은 해를 절반, 하늘을 1.3배로 잡았다. 해가 진 뒤에는 2.4도 내려갈 때마다 하늘이 10분의 1이 되고, 0.3lx(도시 불빛)보다 어두워지지 않는다. 햇빛과 하늘의 색온도도 흔한 값을 이은 것이다.
- **하늘의 밝기 분포**: 사진 하늘을 CIE 표준 일반 하늘([CIE S 011](https://www.cie.co.at/publications/spatial-distribution-daylight-cie-standard-general-sky-0), [ISO 15469:2004](https://standards.iteh.ai/catalog/standards/iso/30c18c4b-2577-444c-a14a-18b25717cdb1/iso-15469-2004))의 맑은 하늘(12형)과 견주어 확인했다. 견줄 때 쓴 식은 [colour 라이브러리의 구현](https://colour.readthedocs.io/en/latest/_modules/colour/phenomena/sky/cie2003.html)을 보고 옮겼다.
- **해의 크기와 번짐**: 해는 0.53도다. 렌즈 안에서 번지는 빛은 각도의 제곱에 반비례하게 직접 정했고, 특정 렌즈의 값이 아니다.
- **차 안의 빛**: 바깥 빛의 42%로 잡았다. 창 크기로 어림한 값이다.
- **바다**: 물결은 직접 계산해 그린다. 특정 바다의 자료가 아니다.
- **색온도와 화이트밸런스**: 흑체 복사(플랑크 법칙)를 1931년 표준 관찰자 곡선의 근사식(Wyman·Sloan·Shirley)으로 바꾸고, Bradford 방식으로 화이트밸런스를 맞춘다.

하늘 사진은 모두 Poly Haven의 CC0 사진이다(`env/sky_*.jpg`). 해를 지우고 밝기를 앱의 단위에 맞춰 다시 담았다.

| 파일 | 원본 | 만든 사람 |
|---|---|---|
| `sky_e1`, `sky_e6`, `sky_e18` | syferfontein_1d·6d·18d_clear_puresky | Greg Zaal, Jarod Guest |
| `sky_e50` | qwantani_noon_puresky | Greg Zaal, Jarod Guest |
| `sky_p5` | kloppenheim_06_puresky | Greg Zaal, Jarod Guest |
| `sky_p48` | kloofendal_48d_partly_cloudy_puresky | Greg Zaal, Jarod Guest |
| `sky_e-4` | rosendal_park_sunset_puresky | Dimitrios Savva, Jarod Guest |
| `sky_e-4c` | belfast_sunset_puresky | Greg Zaal, Dimitrios Savva, Jarod Guest |
| `sky_night` | kloppenheim_07_puresky(옅은 구름만 도시 불빛 색으로) | Greg Zaal, Jarod Guest |

## 소품 모형(`props/`)

아래 모형은 Poly Haven의 스캔·제작 모형(CC0)을 휴대폰에 맞게 줄여 옮겼다. `이름 ← 원본` 순서다. 크기는 원본의 실제 치수를 따랐다.

`alarm` ← alarm_clock_01, `barrier2` ← concrete_road_barrier_02, `basket` ← wicker_basket_01, `binder` ← binder_notebook, `books` ← book_encyclopedia_set_01, `boombox` ← boombox, `boots` ← rubber_boots, `boulder` ← namaqualand_boulder_04, `bowl` ← wooden_bowl_01, `broom` ← wooden_broom, `bucket` ← wooden_bucket_01, `buoy` ← ocean_buoy, `bust` ← marble_bust_01, `caged` ← caged_hanging_light, `cake` ← strawberry_chocolate_cake, `camcorder` ← vintage_video_camera, `candles` ← brass_candleholders, `carrotcake` ← carrot_cake, `cashreg` ← CashRegister_01, `castledoor` ← large_castle_door, `cctv` ← security_camera_01, `ceilfan` ← ceiling_fan, `cement` ← cement_bag, `chand1` ← Chandelier_01, `chand2` ← Chandelier_03, `chand3` ← lantern_chandelier_01, `chcab` ← chinese_cabinet, `chchair` ← chinese_armchair, `chconsole` ← chinese_console_table, `chemset` ← chemistry_set, `chess` ← chess_set, `chest` ← treasure_chest, `chlamp` ← chinese_chandelier, `chsofa` ← chinese_sofa, `chstool` ← chinese_stool, `chtea` ← chinese_tea_table, `cliff` ← rock_face_01, `clipboard` ← clipboard, `coflow` ← CoffeeTable_01, `cofmodern` ← modern_coffee_table_01, `console` ← ClassicConsole_01, `console8` ← gaming_console, `crate2` ← wooden_crate_02, `croissant` ← croissant, `crt` ← Television_01, `crt2` ← television_02, `crutches` ← vintage_crutches_01, `cutboard` ← wooden_cutting_board, `dartboard` ← dartboard, `deadtrunk` ← dead_tree_trunk, `desklamp` ← desk_lamp_arm_01, `dispshelf` ← wooden_display_shelves_01, `drillpress` ← drill_press_01, `extinguisher` ← korean_fire_extinguisher_01, `firealarm` ← fire_alarm, `foldstool` ← folding_wooden_stool, `frame1` ← hanging_picture_frame_01, `frame2` ← hanging_picture_frame_02, `frame3` ← fancy_picture_frame_01, `frame4` ← fancy_picture_frame_02, `goblets` ← brass_goblets, `gothbed` ← GothicBed_01, `gothcab` ← GothicCabinet_01, `gothcom` ← GothicCommode_01, `gothtable` ← gothic_coffee_table, `greenchair` ← GreenChair_01, `hose` ← garden_hose_wall_mounted_01, `houseplant` ← potted_plant_01, `indtable` ← industrial_coffee_table, `irongate` ← large_iron_gate, `jerrycan` ← metal_jerrycan, `jug` ← jug_01, `kettle` ← vintage_electric_kettle, `lantern` ← Lantern_01, `lifebuoy` ← lifebuoy, `lifejacket` ← life_jacket, `lowtable` ← small_wooden_table_01, `manhole` ← water_manhole_cover, `mantelclock` ← mantel_clock_01, `masonry` ← scandinavian_masonry_heater, `medbox` ← medical_box, `megaphone` ← Megaphone_01, `metalrack` ← worn_metal_rack, `microscope` ← vintage_microscope, `microwave` ← vintage_microwave, `milcrate` ← wooden_military_crate, `mirror2` ← ornate_mirror_01, `oillamp` ← vintage_oil_lamp, `olddrawer` ← vintage_wooden_drawer_01, `oldlaptop` ← classic_laptop, `oldnight` ← ClassicNightstand_01, `oldshelf` ← wooden_bookshelf_worn, `oldstreetlamp` ← street_lamp_01, `payphone` ← korean_public_payphone_01, `pendant1` ← hanging_industrial_lamp, `pendant2` ← modern_ceiling_lamp_01, `pens` ← stationery_supplies, `photocam` ← Camera_01, `photoframe` ← standing_picture_frame_01, `pillows` ← throw_pillows_01, `planterbox` ← planter_box_03, `pot` ← pot_enamel_01, `powerbox` ← power_box_01, `projector8` ← filmstrip_projector_8mm, `radio` ← vintage_radio_transceiver, `roundwood` ← round_wooden_table_02, `sconce` ← industrial_wall_sconce, `sconce2` ← industrial_wall_lamp, `seclight` ← security_light, `shopstool` ← metal_stool_02, `sidetall` ← side_table_tall_01, `smallplant` ← potted_plant_04, `sofa4` ← Sofa_01, `spinwheel` ← spinning_wheel_01, `statue` ← gothic_statue, `steelshelf` ← steel_frame_shelves_03, `stove2` ← barrel_stove, `stump` ← tree_stump_01, `suitcase` ← vintage_suitcase, `teaset` ← tea_set_01, `throne` ← WoodenChair_01, `toolcart` ← tool_cart, `trashbag` ← trashbag, `utilbox` ← utility_box_02, `vase1` ← antique_ceramic_vase_01, `vase2` ← ceramic_vase_03, `vase3` ← brass_vase_01, `wallclock` ← wall_clock, `welder` ← portable_welding_cart, `winebarrel` ← wine_barrel_01, `woodladder` ← wooden_ladder, `woodlantern` ← wooden_lantern_01

나머지는 직접 만든 모형이다. 실물의 흔한 치수로 만들었고 특정 상표나 제품을 본뜨지 않았다. 승용차도 상표 없는 가상의 차다. 간판, 현수막, 포스터의 글자는 SIL OFL 글꼴(Black Han Sans, Do Hyeon, Gowun Batang, Hi Melody, Jua, Nanum Brush Script, Noto Sans KR, Pacifico)로 그린 그림이고, 글꼴 파일은 들어 있지 않다.

전등 소품의 밝기(광속)와 색온도는 종류마다 흔한 값으로 잡았다. 간판과 화면은 그림의 평균 밝기와 색으로 둘레를 비춘다.

## 답사 지도(`dapsa/`)

| 쓴 것 | 출처 | 조건 |
|---|---|---|
| 길, 다리, 물, 풀밭, 나무, 이름, 행정 경계, 해안선, 건물 일부 (`dapsa/kr/`) | OpenStreetMap, 한국 전체 파일(2026-07-03 기준, Geofabrik 원본). 받은 곳은 Hugging Face `NoeFlandre/osm-geofabrik-raw-pbf-extracts` | ODbL. 화면과 저장한 사진에 「© OpenStreetMap contributors」를 늘 적는다 |
| 나머지 건물 윤곽 (`dapsa/kr/`) | Overture Maps 건물 2026-12-16.0에 들어 있는 동아시아 건물 자료(Shi 외, `doi:10.5281/zenodo.8174931`, 위성 사진에서 뽑은 윤곽) | Overture 자료 안에 CC BY 4.0으로 적혀 있다. 화면과 사진에 「Overture Maps」를 적는다 |
| 땅 높이 | Terrain Tiles(Mapzen, USGS SRTM 등), terrarium z12. 지도의 나라 밖 땅 모양은 z8 | 화면에 출처를 적는다 |
| 가게 이름, 자리, 층 (`dapsa/kr/x/`) | Overture Maps 장소 2026-12-16.0과 OpenStreetMap의 이름 있는 가게. 건물에 붙인 것 535,761곳 | CDLA-Permissive-2.0(일부 Apache-2.0, CC0)과 ODbL. 이름은 글자로만 쓰고 로고는 그리지 않는다 |
| 나무 자리와 키 (`dapsa/kr/x/`) | Meta와 TGE Labs의 나무 높이 지도 CHM v2(약 1m 간격, `source.coop/tge-labs/meta-chm-v2`). 나무 3,960,331그루 | CC BY 4.0. 화면에 적는다 |
| 땅과 지붕의 색 (`dapsa/kr/sat/`) | Copernicus Sentinel-2 위성 사진, 2025년 4~6월 구름 없는 모음(10m 간격, `source.coop/tge-labs/sentinel-2-quarterly-cloudless-mosaics`) | 화면에 「Copernicus Sentinel」을 적는다 |
| 층수와 쓰임을 배우는 데만 쓴 것(앱에는 없다) | 같은 모음의 2025년 10~12월 사진(그림자), Copernicus DEM GLO-30(표면 높이) | 출처 표시 |
| 정류장, 신호등, 횡단보도, 지하철 출입구, 송전탑, 담장, 운동장 (`dapsa/kr/x/`) | OpenStreetMap | ODbL |
| 외벽과 지붕 재질 (`dapsa/look/walls_*`) | Poly Haven 1k 그림: `red_brick`, `granite_tile_03`, `painted_plaster_wall`, `white_stucco_02`, `concrete_wall_008`, `brushed_concrete`, `box_profile_metal_sheet`, `weathered_plank_siding`. 줄눈과 기와, 타일은 `dapsa/tools/make_walls.py`가 그렸다 | CC0 |
| 바닥 재질 (`dapsa/look/*_d.jpg`) | Poly Haven 1k 그림: `asphalt_04`, `concrete_pavers`, `leafy_grass`, `white_stucco_02` | CC0 |
| 나무 그림과 모형 (`dapsa/look/t_*`, `c_*`, `trees.bin`, `bark.webp`) | Poly Haven 모형 `jacaranda_tree`, `tree_small_02`, `pine_tree_01`, `fir_sapling_medium`, `searsia_burchellii`와 껍질 `japanese_zelkova_bark`, `sakura_bark`, `pine_bark`, `metasequoia_bark`. 여러 방향에서 찍는 일은 `dapsa/tools/trees/`가 한다 | CC0 |

실제와 다를 수 있는 값:

- 건물 층수: 지도에 높이나 층수가 적힌 건물은 전국 약 350만 채 가운데 열에 하나가 안 된다. 나머지는 적힌 건물로 배운 기계가 윤곽, 둘레, 그림자, 가게 층으로 짐작한다. 배우지 않은 동네에서 시험하면 평균 1.1층 어긋나고, 한 층 안으로 맞는 것이 열에 여덟이다(`dapsa/tools/look/floors.py`). 화면의 「높이 근거」 색과 지도 카드의 「건물 높이 대부분 짐작」으로 밝힌다.
- 건물 쓰임(집, 빌라, 아파트, 가게, 사무실, 공장 …): 지도에 적힌 것이 먼저고, 없으면 짐작이다. 시험에서 열에 여덟아홉이 맞았다(`dapsa/tools/look/use.py`).
- 외벽 재질과 색, 창 모양: 쓰임, 층수, 동네에 맞춰 고른 것이고 사진 그대로가 아니다. 지도에 벽 색이나 지붕 색이 적힌 건물만 그 색을 쓴다. 한국 건물의 실제 외벽 사진을 쓸 수 있는 공개 자료는 찾지 못했다.
- 지붕 색은 10m 위성 사진에서 읽은 것이라 작은 집은 둘레 색이 섞인다.
- 가게: 지금은 문을 닫았거나 자리를 옮긴 곳이 있을 수 있다. 이름을 모르는 가게는 글자 없는 띠만 단다.
- 나무 종류와 모양, 전봇대, 가로등, 전선, 차, 차선과 정지선은 한국 거리의 흔한 모습대로 놓은 것이다. 횡단보도는 지도에 적힌 자리에 그리고, 둘레에 횡단보도가 하나도 적혀 있지 않은 큰 네거리에만 길마다 하나씩 짐작해 넣었다. 그래서 지하도로만 건너는 네거리에는 실제로 없는 횡단보도가 있을 수 있다. 나무의 자리와 키는 실제 자료다(숲 안쪽은 숲 높이만 맞추고 흩어 심었다).
- 잎 색과 낙엽은 촬영 날짜를 따른다. 중부 지방에 맞춘 것이라 제주와 남해안은 조금 다르다.
- 건물 윤곽의 상당수는 사진에서 기계가 뽑은 것이라 없는 건물이 있거나 모양이 조금 다를 수 있다. 18㎡보다 작은 것은 뺐다.
- 땅 높이는 50m 간격이다. 절벽이나 축대처럼 좁고 가파른 곳은 완만하게 나온다.
- 비행 속도(조종휠을 끝까지 밀면 90m/s)는 재미로 정한 값이고 실제 드론과 다르다.
- 도로명주소(`dapsa/kr/addr/`, 6.6MB)는 `dapsa/tools/korea_address.py`가 같은 지도 원본(OpenStreetMap)에서 만든다. 길 101,060개의 이름과 번호 표, 지도에 적힌 건물 주소 465,622개다. 지도에 적힌 주소는 그 건물로 가고, 나머지는 도로명주소의 번호 규칙(길이 시작하는 곳에서 20m마다 2)으로 계산해 「근처」라고 적는다.
- 계산한 자리의 어긋남: 아는 주소 다섯 중 하나를 숨기고 재면 아는 주소가 넉넉한 길은 가운데값 35m(열에 하나는 177m 넘게), 아는 주소가 하나도 없는 길은 70m다. 지번은 자료에 없어 동네까지만 찾는다. 행정안전부의 공식 주소 자료는 쓰지 않았다.
- 고가 철길 높이 9m, 다리 한 층 6m는 어림이다.
- 외벽 종류, 창문, 1층 가게, 옥상 색은 쓰임과 크기로 고른 그림이고 실제 건물의 모습이 아니다.
