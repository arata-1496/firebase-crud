import "firebase/auth"; // ← Firebase Authenticationを使用するために必要
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2tWRa_fL3OeoT8Zkm3Gkg-29gtIWh7lU",
  authDomain: "fir-crud-f8b8f.firebaseapp.com",
  projectId: "fir-crud-f8b8f",
  storageBucket: "fir-crud-f8b8f.firebasestorage.app",
  messagingSenderId: "1051588669554",
  appId: "1:1051588669554:web:7655358c38bbfa469352eb"
};

// ──────────────────────────────────────────────
// アプリを「一度だけ」初期化
// 複数回初期化を防ぐためのチェック
// ──────────────────────────────────────────────
// getApps(): 既に初期化されたFirebaseアプリの配列を取得
// 配列が空（length === 0）の場合は初期化、そうでなければ既存のアプリを取得
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ──────────────────────────────────────────────
// 各 Firebase サービスのインスタンスを作成
// ──────────────────────────────────────────────
export const auth = getAuth(app); // Firebase Authentication - ユーザー認証
export const db = getFirestore(app); // Cloud Firestore - NoSQLデータベース
// export const storage = getStorage(app) // Cloud Storage - ファイルストレージ

// デフォルトエクスポート（必要に応じて使用）
export default app;
