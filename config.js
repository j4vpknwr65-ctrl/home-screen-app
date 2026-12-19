// 設定ファイル。通常はアプリ内の「設定」画面でクライアントIDを貼り付けるだけでOKです。
// ここに書いた値がある場合は、そちらが優先されます。
window.APP_CONFIG = {
  // Google Cloudで作成したOAuthクライアントID（ウェブアプリケーション）
  // 例: "123456789012-abcdefg.apps.googleusercontent.com"
  GOOGLE_CLIENT_ID: "",

  // Apple Music MusicKit用の開発者トークン（Apple Developer Program加入が必要）
  // 通常はアプリ内の「設定」画面で貼り付けるだけでOKです。設定画面で保存した値が優先されます。
  // 未設定でも、曲名タップで自分のApple Musicアプリを開いてフル再生できます。
  // 設定してApple Musicにログインすると、ライブラリ表示と画面内フル再生ができます。
  APPLE_MUSIC_DEVELOPER_TOKEN: ""
};
window.CONFIG = window.APP_CONFIG;
