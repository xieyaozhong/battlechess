# 巷貓戰棋

貓咪自走戰棋。買貓、擺陣、湊羈絆，開打之後貓會自己打。打輸的貓不會死，會被紙箱收走，下一回合再回來。

**線上玩：** https://xieyaozhong.github.io/battlechess/

![巷貓戰棋](app/icons/share.jpg)

手機直拿、橫拿和電腦都能玩。第一次打開會邊玩邊教，玩到一半關掉也會自動存檔。加到手機主畫面後，沒有網路也能玩。

## 怎麼玩

1. **買貓**：點下面的紙箱，用小魚乾把貓帶回家。同樣的貓湊三隻會合成 2 星，三隻 2 星合成 3 星。
2. **擺陣**：把貓拖到棋盤下半邊。坦克站前面，遠程躲後面。
3. **湊羈絆**：每隻貓有一個地盤和一個習性，同類的貓放 2、4、6 隻就有加成。
4. **給裝備**：材料拖到貓身上就能戴，兩個材料會合成一件裝備。
5. **開戰**：貓會自己打。打輸會扣地盤，地盤歸零就出局，8 個貓幫裡撐到最後的就贏了。

存滿 10 條小魚乾，每回合多 1 條利息，最多 5 條。連勝和連敗也有獎勵。

| 內容 | 數量 |
| --- | --- |
| 貓 | 42 隻，各有造型、普攻動作、絕招和真貓叫聲 |
| 羈絆 | 7 個地盤、8 種習性 |
| 裝備 | 8 種材料、36 種合成 |
| 機緣 | 37 張，另外每種羈絆各有一張徽章 |
| 難度 | 幼貓、街貓、貓王 |

## 改程式

需要 Node 22 以上。

```
npm install
npm test            # 規則測試
npm run build       # 產生 index.html、sw.js 和 app/ 裡的程式
```

改完 `src/` 要跑一次 `npm run build`，再把產生的檔案一起推上來，GitHub Pages 才會更新。

| 位置 | 內容 |
| --- | --- |
| `src/data/` | 貓、羈絆、裝備、機緣的數值和說明文字 |
| `src/sim/` | 戰鬥規則。和畫面分開，同一個種子結果一定相同 |
| `src/game/` | 整局流程和電腦對手 |
| `src/view/` | 3D 場景、貓的動作、特效。42 種普攻在 `attack.js` |
| `src/audio.js` | 音效、配樂、貓叫 |
| `src/ui/` | 介面 |
| `tools/forge/` | 貓和道具的造型。改完跑 `npm run models` |
| `tools/balance.mjs` | 讓電腦自己打很多局，看哪隻貓太強或太弱：`npm run balance -- 100` |

頭像和裝備圖是用 3D 模型拍的。要重拍，先準備好 Chrome 和 Playwright，再跑：

```
OUT=.cache/hi node tools/forge/build.mjs --hi
OUT=.cache/icons node tools/forge/build.mjs --icons
CHROME=/path/to/chrome node tools/portraits.mjs
```

想一次看完所有普攻，可以把連續畫面拍成一張圖：`PAGE=tools/atksheet.js CHROME=/path/to/chrome node tools/shot.mjs 普攻.png 2400x180 "ids=daju&dir=side"`。

介面新增了沒用過的字，要重做字型檔：`python3 tools/fonts.py 字型套件資料夾`。

## 授權

程式、造型、圖像、音效和配樂採 MIT 授權。用到的開放原始碼有 three.js、meshoptimizer 和昭源環方字型（Chiron GoRound TC），條款在 [app/licenses.txt](app/licenses.txt)。

貓叫聲是真貓錄音，來自 freesound.org 上 CC0 與 CC BY 的作品，經過剪輯、降噪、調整音量與音高。每一段的錄音者和出處列在 [app/snd/credits.json](app/snd/credits.json)，遊戲裡的「設定」也看得到。剪接方式寫在 [tools/voices.py](tools/voices.py)。
