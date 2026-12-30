# 하늘정거장

대전과 세종을 잇는 하늘열차를 직접 몰거나 타 보는 3D 열차 게임입니다. 노선 두 개, 역 스무 곳, 열차와 전기버스, 시간 네 가지와 계절 네 가지가 있습니다.

- 열기: https://tarrypotter.github.io/sky-transit/
- `drive/`는 따로 만든 다른 게임(운전석)입니다.

## 고치기

`src/`를 고친 뒤 묶어서 `app.js`를 만듭니다.

```
npm i three@0.180 esbuild
tools/build.sh
```

- `src/rules.js` 운전 규칙과 점수(화면 없이도 돌아감), `src/game.js` 운행과 카메라, `src/main.js` 메뉴와 조작
- `src/world.js` 도시와 자연, `src/station.js` 역, `src/train.js` 차량, `src/cab.js` 운전석과 객실
- `src/route.js`는 `node tools/route.mjs`가 만든 길 자료입니다.
- 새 글자를 쓰면 `tools/fonts.sh`로 글꼴을 다시 만듭니다.
- 올릴 때마다 `index.html`의 `?v=`와 `sw.js`의 `V`를 같이 올립니다.

기록은 이 기기에만 저장됩니다(`skytransit.v1`). 예전 버전의 기록도 그대로 읽습니다.
