# ホーム画面スペース（独立PWA版）

近未来コックピット風の部屋でキャラクターが迎える、iPhoneホーム画面用の全画面PWAです。
GitHub Pagesに置いて、ホーム画面アイコンからアドレスバーなしの全画面（standalone）で開けます。

## できること

- キャラクター（タップで跳ねて喋る、吹き出し、ボイスON/OFF＝ミュート時は吹き出しのみ）
- 時計・日付、ニュースティッカー（NHK主要ニュース、タップで一時停止）
- 天気（位置情報許可で現在地の地名と天気、雨・雪・昼夜で背景演出。都市選択も可）
- 予定（Googleカレンダー、今日〜7日、読み上げボタン付き）※Google設定が必要
- TODO（Google Tasks、表示・追加・完了チェック）※Google設定が必要
- 音楽（検索して30秒試聴再生。フル再生・ライブラリはApple Music開発者トークン設定時）
- 左マイク＝Muse、右マイク＝dotsへ音声入力で話しかけ
- X＋カスタムボタン（名前・URL・アイコン絵文字を変更・保存可能）
- 呼ぶ名前のデフォルトは「灑音（しゃおん）」。設定で変更可能

個人データ（予定・TODO・ライブラリ）はファイルに含まれていません。
Googleログインした本人のブラウザ内でのみ取得・表示されます。

## セットアップ

### 1. GitHub Pagesを有効化

1. このリポジトリの **Settings → Pages** を開く
2. Source を **Deploy from a branch**、Branch を **main / (root)** にして Save
3. 数分待つと `https://j4vpknwr65-ctrl.github.io/home-screen-app/` で開けるようになります

### 2. Google連携（予定・TODO）

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成（または既存を選択）
2. **APIとサービス → ライブラリ** で **Google Calendar API** と **Google Tasks API** を有効化
3. **APIとサービス → OAuth同意画面** を設定（ユーザータイプ: 外部、テストユーザーに自分のGoogleアカウントを追加）
4. **APIとサービス → 認証情報 → 認証情報を作成 → OAuthクライアントID**
   - アプリケーションの種類: **ウェブアプリケーション**
   - 承認済みのJavaScript生成元に次を追加:
     - `https://j4vpknwr65-ctrl.github.io`
5. 発行されたクライアントIDを `config.js` の `GOOGLE_CLIENT_ID` に貼り付けてコミット

スコープは `calendar.readonly`（予定の読み取り）と `tasks`（TODOの読み書き）です。
初回に予定/TODOパネルを開くとGoogleログイン画面が出ます。

### 3. iPhoneホーム画面に追加

1. Safariで `https://j4vpknwr65-ctrl.github.io/home-screen-app/` を開く
2. 共有ボタン（□に↑）→ **ホーム画面に追加** → **追加**
3. できたアイコンをタップすると全画面で開きます
4. 天気の現在地表示には位置情報の許可が必要です

### 4. Apple Musicフル再生・ライブラリ（任意）

フル再生と自分のライブラリ取得には MusicKit JS が必要で、その前提として
**Apple Developer Program（有料）** への加入と、開発者トークンの発行が必要です。

1. Apple Developer Programに加入し、MusicKit用のキー（.p8）を作成
2. そのキーで署名した開発者トークン（JWT）を生成
3. `config.js` の `APPLE_MUSIC_DEVELOPER_TOKEN` に設定

未設定の間は30秒試聴再生になります。トークンは期限があるため、定期的な再発行が必要です。
なお、開発者トークンを公開リポジトリに置くと第三者に使われる可能性があるため、
扱いには注意してください。

## ファイル構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | 本体（画像はデータURI埋め込み、約340KB） |
| `config.js` | GoogleクライアントID / Apple Music開発者トークンの設定 |
| `manifest.webmanifest` | PWAマニフェスト（standalone表示） |
| `sw.js` | Service Worker（オフラインキャッシュ） |
| `icon.svg` | アイコン |

## 注意

- コード自体は公開されますが、予定・TODOなどの個人データは含まれません。
  データはGoogleログインした本人のブラウザ内でのみ表示されます。
- 音声はブラウザの読み上げ（speechSynthesis）を使います。声の質は端末によります。
