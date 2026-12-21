# Aerial for Windows の引き継ぎ

## 2026-12-22　Windows 版 v1.2.2 の検証

- [PR #2](https://github.com/masatomoota/aerial-windows-time-offset-unofficial/pull/2) のコードを Windows 11 で検証した。`npm test` は3件とも成功し、Electron 22.3.2 で x64 NSIS パッケージをビルドした。
- パッケージ内のアプリをテスト専用の設定で起動した。旧版の155本の選択と保存済みプロファイルを維持し、TV & Movies の3本を追加、解除、再追加した。再起動後の158本の選択と情報エディターの絞り込みも確認した。
- H.264 設定で新作3本とも 1080p HEVC の再生開始を確認し、時計の＋10分表示を照合した。テストには非表示のプレビューを使い、インストールや既存設定の変更は行っていない。

## 2026-12-14　Apple Aerial / tvOS 27.3

- Videos の種類選択と情報エディターに同梱データの全種類を表示する。TV & Movies は Ted Lasso、Foundation、Prehistoric Planet: Ice Age の3本。従来の Longji Rice Terraces は Apple の現行分類に合わせて landscape に変更。
- 全158本の内訳は landscape 82、cityscape 30、space 22、underwater 21、tv_movies 3。新3本には AVC がなく、H.264 指定時は 1080p HEVC を使う。
