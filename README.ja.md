<p align="center">
    <img alt="" src="/images/surface_preview.gif" />
</p>
<p align="center">
  <strong>言語:</strong>
  <a href="./README.ja.md">日本語</a> |
  <a href="./README.md">English</a>
</p>
<p align="center">
    <img alt="Platform Windows" src="https://img.shields.io/badge/platform-Windows-blue?style=flat-square" />
    <img alt="Fork type" src="https://img.shields.io/badge/fork-unofficial-orange?style=flat-square" />
</p>

# Aerial for Windows Time Offset (Unofficial)

このリポジトリは、Windows向けスクリーンセーバー [OrangeJedi/Aerial](https://github.com/OrangeJedi/Aerial) の非公式フォークです。

このフォークには、時刻表示に任意のオフセットを適用できる機能など、個人利用向けのカスタマイズが含まれています。

## フォークに関する注意
- 上流プロジェクト: [OrangeJedi/Aerial](https://github.com/OrangeJedi/Aerial)
- このリポジトリは公式版ではありません。
- 互換性、挙動、リリース頻度は上流と異なる場合があります。
- 公式サポートや上流機能については元プロジェクトを参照してください。

帰属表示やライセンスに関する注意は [NOTICE.ja.md](./NOTICE.ja.md) を参照してください。  
公開時の手順は [FORK_PUBLISHING.ja.md](./FORK_PUBLISHING.ja.md) を参照してください。

## インストール
このリポジトリの Releases ページから最新リリースをダウンロードし、インストーラーを実行してください。

必要に応じて、OSの画面/スリープ設定を調整し、他のスクリーンセーバーを無効化してください。

## 機能
- WindowsでApple TV風の空撮スクリーンセーバーを再生
- 時刻/日付、場所、日の出/日の入りなどの情報をオーバーレイ表示
- ローカル動画再生やキャッシュによるオフライン再生
- フォーク独自機能: 時刻表示オフセットの設定

上流の詳細情報:
- 機能一覧とToDo: <https://github.com/OrangeJedi/Aerial/wiki/Features-&-To-Do-List>
- バージョン履歴: <https://github.com/OrangeJedi/Aerial/wiki/Version-History>
- 動画一覧: <https://docs.google.com/spreadsheets/d/1bboTohF06r-fafrImTExAPqM9m6h2m2lgJyAkQuYVJI/edit#gid=1684411812>

## コントリビュート
このフォークは主に個人利用のために保守しています。Issue/Pull Request は歓迎しますが、上流との完全互換は保証しません。

フォーク固有でない内容は、必要に応じて上流リポジトリにも問い合わせてください。

## ライセンス
このフォークは上流と同じ MIT ライセンスで配布されます。

上流の著作権表示および MIT 条文は [LICENSE](./LICENSE) に保持されています。


## Apple TV の追加空撮

2026-12-13 の Apple TVIdleScreen 配信一覧から米国とインドの 25 本、ペルーの 16 本を追加。
既存の選択はそのままなので、動画設定で追加したい映像を選ぶ。ペルーは HEVC のみで、
H.264 設定時も 1080p HEVC を使う。再生には HEVC 対応環境が必要。
一覧はアプリに同梱し、動画本体は Apple から取得する。

## tvOS 27.3

「Videos」の種類選択には同梱カタログの全ジャンルが並びます。**TV & Movies** は Ted Lasso、Foundation、Prehistoric Planet: Ice Age の3本です。H.264 指定時もこの3本には 1080p HEVC を使用します。
