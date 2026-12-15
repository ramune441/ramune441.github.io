# Kura ストア画像 — Play Console 掲載手順

各言語 8 枚（20 言語）。アイコンは全言語共通で `kura/icons/icon512.png`（512×512）。

```
images/store/
  en/  ja/  zh/  zh-TW/  ko/  es/  fr/  de/  pt/  it/  ru/  id/  hi/  tr/  vi/  th/  pl/  ar/  nl/  bn/
    store-image-feature.png          ← フィーチャー グラフィック（1024×500）
    store-image-1.png … 8.png        ← 携帯電話版のスクリーンショット（1080×1920）
```

タブレット（7 インチ・10 インチ）のスクリーンショットは**登録しない**。Web のストアは全種類を 1 列に並べるので、携帯電話版と同じ絵が 3 回繰り返して見える。タブレットでは携帯電話版が出る。

すべてアルファ無しの RGB PNG（Play の指定どおり）。

8枚の中身: 1 紹介（写真の壁・検索結果の大きさでも読める一言・加工前と加工後・空けられる容量。要素はこれ以上足さない）/ 2 スワイプで片付け（見つかった容量・連写のベスト）/ 3 プライベートに写真を隠す / 4 ライブラリ（人物・場所の地図・地名で検索）/ 5 写真も動画も元の画質でバックアップ / 6 Google フォトから移行（どこからどこへと、移るもの 3 種類の絵だけ。手順は書かない。Google のロゴは使わない）/ 7 編集の加工前と加工後（Kura の AI 加工で実際に作った結果を使う）/ 8 ボディと料理の加工前と加工後（アプリの実際の処理の結果を使う。ボディは元の写真を中央に、ふっくらとスリムの結果を両側に置き、同じ縮尺で足元をそろえて元の裾の高さに線を引く。加工前と呼ぶのは元の写真だけ）。
Play へは **1, 2, 7, 8, 6, 5, 4, 3** の順で上げる（紹介・片付け・AI 加工・ボディと料理・移行・バックアップ・ライブラリ・プライベート。検索結果で見える最初の 3 枚に、Kura の芯と編集を置く）。ファイルの番号と表示順は別。まず写真アプリとして見せ、片付けに続いて写真を隠せることを伝える。
画像に料金は書かない（料金は説明文とアプリの中）。順序と掲載文・22 掲載先の対応は `kura/store-listing.json` を正とする。

## API での反映

1. `node kura/store-images-strings.mjs` でアプリの翻訳を取り込み、`node kura/render-store-images.mjs` で全言語を生成する（`npm install --no-save puppeteer-core` と Chrome が必要）。
2. `node --test kura/store-assets.test.mjs` と `python kura/publish-store.py` を実行し、文言の一致・文字数・RGB・解像度を検証する。
3. `python kura/publish-store.py --publish` で掲載文と画像を同じ edit 内で検証して反映し（タブレット枠は空にする）、`--verify` で掲載文・画像の SHA-256 と並び順、タブレット枠が空であることを読み戻して照合する。

4. 紹介動画のサムネイル（`render-store-images.mjs` が `images/promo/thumb-<lang>.jpg` に 1280×720 で書く）は `node kura/youtube-thumbnail.mjs [lang…]` で YouTube に入れる。cws-profile のアカウントを「Just One More Animal」チャンネルに切り替えてから開く（ほかのチャンネルが選ばれていると Studio が権限なしで開かない）。
   `--publish` は `releaseNotesVersionCode` の製品版リリースの更新内容も同じ edit で 20 言語に置き換える。新しい版を出したら番号と文言を直す。

認証鍵は `GOOGLE_APPLICATION_CREDENTIALS` または `~/.kura/play-service-account.json`。鍵はリポジトリへ置かない。画像・文言を確認してから送信し、審査中の場合はその審査を自動取消しせず停止する。

## 手順（言語ごとに繰り返す）

1. Play Console → Kura → **ユーザーを増やす > ストアでの表示 > ストアの掲載情報**
2. 上部の言語ドロップダウンで対象言語を選ぶ（下の表）
3. **アプリのアイコン**（既定の言語だけ）→ `kura/icons/icon512.png`
4. **フィーチャー グラフィック** → `<lang>/store-image-feature.png`
5. **携帯電話版のスクリーンショット** → 上記の順で追加（並び順が表示順）
6. **7 インチ タブレット**と **10 インチ タブレット**のスクリーンショット → 空のまま（あれば消す）
7. ページ下部の**保存**

## Console の言語コード対応

| フォルダ | Console 表示 |
|---|---|
| en | 英語 (アメリカ合衆国) – en-US |
| ja | 日本語 – ja-JP |
| zh | 中国語 (簡体字) – zh-CN |
| zh-TW | 中国語 (繁体字) – zh-TW |
| ko | 韓国語 – ko-KR |
| es | スペイン語 (スペイン) – es-ES（中南米 es-419 にも同じ画像を使える） |
| fr | フランス語 (フランス) – fr-FR |
| de | ドイツ語 – de-DE |
| pt | ポルトガル語 (ブラジル) – pt-BR |
| it | イタリア語 – it-IT |
| ru | ロシア語 – ru-RU |
| id | インドネシア語 – id |
| hi | ヒンディー語 – hi-IN |
| tr | トルコ語 – tr-TR |
| vi | ベトナム語 – vi |
| th | タイ語 – th |
| pl | ポーランド語 – pl-PL |
| ar | アラビア語 – ar（画面の中は右から左。振り分けのボタンはアプリと同じく左右を固定） |
| nl | オランダ語 – nl-NL |
| bn | ベンガル語 – bn-BD |

## 再生成

アプリの文言や訳を直したら:
```
cd kura
node store-images-strings.mjs      # Kura リポジトリの strings.xml → store-images-app-strings.js
npm install --no-save puppeteer-core
node render-store-images.mjs       # 20 言語 × 8 枚を書き出し（nl bn のように言語を絞れる）
```
テンプレ: `store-images.html`（画面とレイアウト） / `store-images-i18n.js`（キャプションと地名 20 言語）。
`store-images.html?lang=xx` をブラウザで開くと各言語をプレビューできる。
書き出し時にフォント・画像の読み込みと見切れを検証する。アプリのアイコンは `kura/icons/icon512.png` を使う。
