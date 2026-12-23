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
