/* =========================================================================
 *  ★★★【老師設定區】★★★  所有遊戲共用的設定都在這裡
 * ========================================================================= */

// 網站名稱
const SITE_TITLE = "魔法夥伴大冒險";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCbyj_gbECdszd7oOaE_qqvTU93oMxLWmw",
  authDomain: "partner-quest-36acb.firebaseapp.com",
  projectId: "partner-quest-36acb",
  storageBucket: "partner-quest-36acb.firebasestorage.app",
  messagingSenderId: "120678180272",
  appId: "1:120678180272:web:ea65a5848169ee6aaf6275"
};

// 分享版：只有一位「老師」，密碼固定 0000，管理所有班級（座號開頭 0～9 都算）
const FIRST_TEACHER = { name: "老師", password: "0000", prefixes: ["0","1","2","3","4","5","6","7","8","9"], testFrom: "" };
// 分享版沒有管理員頁面
const ADMIN_FIRST_PASSWORD = "admin2026";
const COLLECTION_NAME = "partner_quest_v1";

// ===== 防亂猜設定（可自行調整）=====
// 連續答錯 GUESS_WRONG_LIMIT 題，而且這幾題都在 GUESS_WINDOW_SEC 秒內答完，就暫停作答 GUESS_LOCK_SEC 秒
const GUESS_WRONG_LIMIT = 3;
const GUESS_WINDOW_SEC = 60;
const GUESS_LOCK_SEC = 30;
