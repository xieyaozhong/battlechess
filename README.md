# 巷貓戰棋

貓咪自走戰棋。買貓、擺陣、湊羈絆，開打之後貓會自己打。打輸的貓不會死，會被紙箱收走，下一回合再回來。

**線上玩：** https://xieyaozhong.github.io/battlechess/

![巷貓戰棋](app/icons/share.jpg)

可以自己和 7 個電腦貓幫下，也可以開房間和朋友連線對戰，最多 8 個人。

手機直拿、橫拿和電腦都能玩。第一次打開會邊玩邊教，玩到一半關掉也會自動存檔。加到手機主畫面後，沒有網路也能自己玩。

## 怎麼玩

1. **買貓**：點下面的紙箱，用小魚乾把貓帶回家。同樣的貓湊三隻會合成 2 星，三隻 2 星合成 3 星。
2. **擺陣**：把貓拖到棋盤下半邊。看貓旁邊的圓牌就知道站哪裡：坦、肉、突站前面，控站中間，射、法、奶躲後面，刺放哪裡都行。
3. **湊羈絆**：每隻貓有一個地盤和一個習性，同類的貓放 2、4、6 隻就有加成。
4. **給裝備**：材料拖到貓身上就能戴，兩個材料會合成一件裝備。
5. **開戰**：貓會自己打。打輸會扣地盤，地盤歸零就出局，8 個貓幫裡撐到最後的就贏了。

存滿 10 條小魚乾，每回合多 1 條利息，最多 5 條。連勝和連敗也有獎勵。

第 1 階段和之後每個階段的最後一回合，來的是天敵。趕跑牠們會掉裝備材料：

| 回合 | 天敵 |
| --- | --- |
| 1-1 | 麻雀 |
| 1-2 | 老鼠、麻雀 |
| 1-3 | 大白鵝、老鼠 |
| 2-5 | 土狗、老鼠 |
| 3-5 | 眼鏡蛇、獼猴 |
| 4-5 | 老鷹、土狗、獼猴 |
| 5-5 | 台灣黑熊、獼猴 |
| 6-5 之後 | 台灣黑熊、老鷹、眼鏡蛇 |

| 內容 | 數量 |
| --- | --- |
| 貓 | 42 隻、42 個品種，各有造型、普攻動作、絕招和真貓叫聲 |
| 天敵 | 8 種動物，各有普攻和叫聲，除了麻雀和老鼠都會放絕招。打輸會自己跑掉，不會受傷 |
| 羈絆 | 7 個地盤、8 種習性 |
| 類型 | 8 種，各有圓牌、體型和站姿 |
| 裝備 | 8 種材料、36 種合成 |
| 機緣 | 37 張，另外每種羈絆各有一張徽章 |
| 難度 | 幼貓、街貓、貓王 |

## 連線對戰

1. 標題按「連線對戰」，開一間房。
2. 把連結或 5 碼房號傳給朋友。人不夠由電腦補上，也可以留空。
3. 房主按開始。每回合擺好就按「準備好」，大家都好了或時間到就開打。

斷線或重新整理會自動接回原來的位子。離開的人由電腦接手，房主離開會換下一個人主持。出局後可以點頭像看別人打。

不需要架伺服器，也不用帳號：訊息借公開的 MQTT 轉送站（emqx、hivemq、eclipse、mosquitto）傳，同時走每個連得上的站，內容用房號加密。這些站是免費的公用服務，沒有人保證隨時都在，房號也只擋得住路人，別拿來傳重要的東西。轉送站寫在 `src/net/mqtt.js` 的 `RELAYS`，可以換成自己架的。

每支手機用同一組亂數各自演出戰鬥，所以只要傳盤面，不用傳畫面。規則（`src/sim`、`src/data`、`src/game`、`src/net`）有改時，新舊版本不能一起玩，重新整理就好。叫聲（`voices.js`、`calls.js`）和品種說明（`breeds.js`）不算規則，改了不影響。

## 改程式

需要 Node 22 以上。

```
npm install
npm test            # 規則和連線的測試
npm run build       # 產生 index.html、sw.js 和 app/ 裡的程式
```

改完 `src/` 要跑一次 `npm run build`，再把產生的檔案一起推上來，GitHub Pages 才會更新。

| 位置 | 內容 |
| --- | --- |
| `src/data/` | 貓、羈絆、裝備、機緣的數值和說明文字。圓牌上的字和 42 個品種在 `breeds.js` |
| `src/sim/` | 戰鬥規則。和畫面分開，同一個種子結果一定相同 |
| `src/game/` | 整局流程和電腦對手，`online.js` 是連線用的規則 |
| `src/net/` | 連線：`mqtt.js` 傳訊、`channel.js` 加密、`room.js` 房間與同步 |
| `src/view/` | 3D 場景、貓的動作、特效。42 種普攻和天敵的 8 種都在 `attack.js`，貓的八種站姿在 `rig.js` 的 `HOME`，天敵的骨架和姿勢在 `beast.js`，眼神和嘴型在 `catmat.js` |
| `src/audio.js` | 音效、配樂、貓和天敵的叫聲 |
| `src/ui/` | 介面，`online.js` 是大廳和對戰中的連線介面 |
| `tools/forge/` | 貓和道具的造型。`cast.mjs` 一隻貓一段：品種、體型、毛色、配件；`beasts.mjs` 八種天敵、`fish.mjs` 漁港的魚、`things.mjs` 招式丟的東西、`yard.mjs` 天井擺設、`icons.mjs` 裝備圖示 |
| `tools/balance.mjs` | 讓電腦自己打很多局，看哪隻貓太強或太弱：`npm run balance -- 100` |

模型是用數學形狀捏的：先算出很細的表面，`mesh.mjs` 簡化成幾千個三角形，花紋、毛流、縫線和木紋由 `bake.mjs` 畫成兩張貼圖（顏色、起伏）。所以手機要畫的三角形變少，細節反而變多。改完造型跑 `npm run models`，全部約 15 分鐘；只做幾個就在後面加名字：`npm run models -- daju bench`。

頭像、天敵的照片和裝備圖是用 3D 模型拍的。要重拍，先準備好 Chrome 和 Playwright，再跑：

```
OUT=.cache/hi node tools/forge/build.mjs --hi
OUT=.cache/icons node tools/forge/build.mjs --icons
CHROME=/path/to/chrome node tools/portraits.mjs
```

App 圖示是一顆長了貓耳朵的象棋子，用光線追蹤畫的：臉上的漆和立體形狀都在 `tools/icon.js`。改完刪掉 `.cache/icon` 再跑 `CHROME=/path/to/chrome node tools/icon.mjs`，會一次產生 iPhone、Android、瀏覽器分頁和載入畫面用的圖，約 12 分鐘。

想一次看完所有普攻，可以把連續畫面拍成一張圖：`PAGE=tools/atksheet.js CHROME=/path/to/chrome node tools/shot.mjs 普攻.png 2400x180 "ids=daju&dir=side"`。

想把貓排在一起比造型，用同樣的方法換一頁：`PAGE=tools/sheet.js CHROME=/path/to/chrome node tools/shot.mjs 造型.png 1750x1500 "ids=daju,zhennai,shihu&cols=3&pose=home"`。道具換成 `tools/propsheet.js`，每格會自動放大到剛好；天敵換成 `tools/beastsheet.js`，可以指定角度和姿勢；`tools/foesheet.js` 是天敵在棋盤上放絕招的連續畫面。

介面新增了沒用過的字，要重做字型檔：`python3 tools/fonts.py 字型套件資料夾`。

## 授權

程式、造型、圖像、音效和配樂採 MIT 授權。用到的開放原始碼有 three.js、meshoptimizer 和昭源環方字型（Chiron GoRound TC），條款在 [app/licenses.txt](app/licenses.txt)。

貓叫聲是真貓錄音，來自 freesound.org 上 CC0 與 CC BY 的作品，經過剪輯、降噪、調整音量與音高。每一段的錄音者和出處列在 [app/snd/credits.json](app/snd/credits.json)，遊戲裡的「設定」也看得到。剪接方式寫在 [tools/voices.py](tools/voices.py)。

天敵的叫聲同樣是 CC0 與 CC BY 的錄音，來自 freesound.org、OpenGameArt、archive.org 和美國魚類及野生動物管理局，出處列在 [app/snd/credits_foes.json](app/snd/credits_foes.json)。老鼠和獼猴是人學的，老鷹是拿海鷗的叫聲改的，其他是動物的錄音。剪接方式寫在 [tools/calls.py](tools/calls.py)。
