# Ripen ストア画像・紹介動画 — Play Console / YouTube 掲載手順

20 言語すべてに、言語ごとの画像 9 枚と動画 1 本がある。

| もの | 場所 | 仕様 |
|---|---|---|
| フィーチャーグラフィック | `images/store/<lang>/store-image-feature.png` | 1024×500・透過なし RGB PNG |
| 携帯電話版スクリーンショット 8 枚 | `images/store/<lang>/store-image-1.png`〜`8.png` | 1080×1920・透過なし RGB PNG |
| 紹介動画 | `images/promo/promo-<lang>.mp4` | 1920×1080・30 fps・H.264 + AAC ステレオ・28 秒 |
| 動画のサムネイル | `images/promo/thumb-<lang>.jpg` | 1280×720 JPEG（2 MB 未満） |

スクリーンショットは 1〜3 枚目で「集中か英単語で時間を稼ぐ → 禁止アプリが使える」流れを伝えるので、順番は変えない。
タブレット用スクリーンショットは載せない。

## Play Console（言語ごとに繰り返す）

1. Play Console → Ripen → **ユーザーを増やす > ストアでの表示 > ストアの掲載情報**
2. 上部の言語ドロップダウンで対象言語を選ぶ（下の表）
3. **フィーチャー グラフィック** → `<lang>/store-image-feature.png`
4. **携帯電話版のスクリーンショット** → 既存の画像をすべて削除し、`store-image-1.png`〜`8.png` を **1→8 の順**で追加
5. **動画**（YouTube の URL）→ その言語の `promo-<lang>.mp4` を上げた動画の URL
6. ページ下部の**保存**

## YouTube（言語ごとに 1 本）

`images/promo/promo-<lang>.mp4` を上げ、サムネイルに `images/promo/thumb-<lang>.jpg` を設定する。
タイトル・説明文に料金・「無料」・順位は書かない。動画 ID は LP（`build-lp.mjs` の VIDEOS）にも反映する。

## Console の言語コード対応

1 つのフォルダを複数の掲載言語に使うものは、それぞれに同じ画像を載せる。言語の一覧と対応は `ripen/store-assets.json` が正。

| フォルダ | Console の言語 |
|---|---|
| en | 英語 – en-US（デフォルト） |
| ja | 日本語 – ja-JP |
| zh | 中国語（簡体字）– zh-CN |
| zh-TW | 中国語（繁体字）– zh-TW |
| ko | 韓国語 – ko-KR |
| es | スペイン語（スペイン）– es-ES / スペイン語（ラテンアメリカ）– es-419 |
| fr | フランス語（フランス）– fr-FR |
| de | ドイツ語 – de-DE |
| pt | ポルトガル語（ブラジル）– pt-BR / ポルトガル語（ポルトガル）– pt-PT |
| it | イタリア語 – it-IT |
| ru | ロシア語 – ru-RU |
| id | インドネシア語 – id |
| hi | ヒンディー語 – hi-IN |
| tr | トルコ語 – tr-TR |
| vi | ベトナム語 – vi |
| th | タイ語 – th |
| pl | ポーランド語 – pl-PL |
| ar | アラビア語 – ar |
| nl | オランダ語 – nl-NL |
| bn | ベンガル語 – bn-BD |

## 作り直す

宣伝文は `ripen/store-copy/<lang>.js`、スマホの中の文言はアプリの ARB / strings.xml から取る。
リポジトリのルート（ramune441.github.io）で:

```
node ripen/store-images-strings.mjs        # アプリの文言を store-images-app-strings.js に取り込む（アプリ側の文言を直したとき）
node ripen/render-store-images.mjs [lang…] # 画像とサムネイル。省略すると全言語。はみ出し・カードの重なりがあれば失敗する
python ripen/promo-audio.py                # 動画の音（images/promo/promo-audio.wav）。場面の時刻を変えたときだけ
node ripen/record-promo.mjs [lang…]        # 動画。省略すると全言語（1 言語およそ 1 分半）
node --test ripen/store-assets.test.mjs    # サイズ・RGB・枚数・宣伝文と文言の揃い・20 言語
node ripen/build-lp.mjs && node --test ripen/lp.test.mjs   # LP は画像を言語ごとに読むので、画像を変えたら作り直す
```

画像のレイアウトは `store-images.html`、動画は `promo.html`（どちらも `?lang=xx` でブラウザ確認でき、動画は `&t=秒` でその瞬間に止まる）。
スマホ画面のパーツと色は両方とも `store-art.js` / `store-art.css`。
FFmpeg は環境変数 `FFMPEG_PATH`（実在するときだけ）→ winget の Gyan.FFmpeg → `C:/Program Files/Gyan/ffmpeg/bin` → PATH の順に探す。
