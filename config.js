// 設定ファイル。通常はアプリ内の「設定」画面でクライアントIDを貼り付けるだけでOKです。
// ここに書いた値がある場合は、そちらが優先されます。
window.APP_CONFIG = {
  // Google Cloudで作成したOAuthクライアントID（ウェブアプリケーション）
  // 例: "123456789012-abcdefg.apps.googleusercontent.com"
  GOOGLE_CLIENT_ID: "",

  // Apple Music MusicKit用の開発者トークン（Apple Developer Program加入が必要）
  // 未設定の間は30秒試聴＋Apple Music埋め込みプレーヤーでの再生になります。
  APPLE_MUSIC_DEVELOPER_TOKEN: ""
};
window.CONFIG = window.APP_CONFIG;
