import * as React from "react";

// Texts of the screen and of the printed card in Japanese and in English.
// No library: a table, and t("key", { name: value }) which fills {name} in the text.
export type Lang = "ja" | "en";

const en = {
  // drawer
  "drawer.fold": "Fold",
  "drawer.data": "Data",
  "drawer.fetching": "Fetching...",
  "drawer.prototype": "Prototype #{id}",
  "drawer.sample": "Sample",
  "drawer.change": "Change...",
  "drawer.featureImage": "Feature image",
  "drawer.featureImageHeight": "Feature image max height (16:9): {n} mm",
  "drawer.bodyImageHeight": "Text image max height: {n} mm",
  "drawer.tweetWidth": "Tweet card width: {n} mm",
  "drawer.paperNote":
    "Paper size: A4 (210 × 297 mm, margin 12 mm). Printable area: 186 × 273 mm.",
  "drawer.viewCounter": "View counter",
  "drawer.goodCounter": "Good counter",
  "drawer.awards": "Awards",
  "drawer.viewingRules": "Viewing rules",
  "drawer.photoOk": "Photo OK",
  "drawer.videoOk": "Video OK",
  "drawer.snsOk": "SNS share OK",
  "drawer.touch": "Touch",
  "drawer.try": "Try",
  "drawer.footer": "footer",
  "drawer.pageNumber": "page number",
  "drawer.github": "GitHub repository",
  "drawer.language": "Language",
  // viewing rules on the card
  "rule.photo": "photo",
  "rule.video": "video",
  "rule.touch": "touch",
  "rule.try": "try",
  "rule.sns": "SNS share",
  "rule.ask": "ask staff",
  // cards
  "card.qr": "Scan to see this prototype on ProtoPedia",
  "card.updated": "Updated",
  "card.released": "Released",
  "card.cardCreated": "Card created",
  "card.system": "System structure",
  "card.story": "Story",
  "card.footer":
    "ProtoPedia Card is developed by botamochi, and depends on ProtoPedia API",
  // floating buttons
  "button.print": "Print",
  "button.previousPage": "Previous page",
  "button.nextPage": "Next page",
  // fetch dialog
  "dialog.title": "Make a caption card of your prototype",
  "dialog.intro":
    "The card behind this dialog is a sample. To make the card of your prototype, enter the access token of ProtoPedia API and the id of the prototype.",
  "dialog.token": "access token",
  "dialog.tokenHelpBefore": "Get it from ",
  "dialog.tokenHelpLink": "the personal setting page",
  "dialog.tokenHelpAfter":
    ". It is kept only in this browser and sent only to protopedia.net.",
  "dialog.id": "prototype id",
  "dialog.idHelp": "The number in the url:",
  "dialog.fetch": "Fetch Data",
  "dialog.keepSample": "Keep the sample",
  "dialog.tokenInvalid": "token must be 32 letters",
  "dialog.idInvalid": "ID must be numbers",
  // errors of the API
  "error.noPrototype": "No prototype-{id} in ProtoPedia-API",
  "error.denied": "Access denied ({status}): check the access token",
  "error.http": "Fail to fetch prototype-{id} (HTTP {status})",
  "error.network": "Network error: {message}",
} as const;

export type MessageKey = keyof typeof en;

const ja: Record<MessageKey, string> = {
  "drawer.fold": "折りたたむ",
  "drawer.data": "データ",
  "drawer.fetching": "取得中...",
  "drawer.prototype": "プロトタイプ #{id}",
  "drawer.sample": "サンプル",
  "drawer.change": "変更...",
  "drawer.featureImage": "メイン画像",
  "drawer.featureImageHeight": "メイン画像の最大高さ (16:9): {n} mm",
  "drawer.bodyImageHeight": "本文の画像の最大高さ: {n} mm",
  "drawer.tweetWidth": "ツイートの幅: {n} mm",
  "drawer.paperNote":
    "用紙: A4 (210 × 297 mm、余白 12 mm)。印刷範囲: 186 × 273 mm。",
  "drawer.viewCounter": "閲覧数",
  "drawer.goodCounter": "いいね数",
  "drawer.awards": "受賞",
  "drawer.viewingRules": "鑑賞ルール",
  "drawer.photoOk": "写真撮影 OK",
  "drawer.videoOk": "動画撮影 OK",
  "drawer.snsOk": "SNS共有 OK",
  "drawer.touch": "触れる",
  "drawer.try": "体験",
  "drawer.footer": "フッター",
  "drawer.pageNumber": "ページ番号",
  "drawer.github": "GitHubリポジトリ",
  "drawer.language": "言語",
  "rule.photo": "写真",
  "rule.video": "動画",
  "rule.touch": "触れる",
  "rule.try": "体験",
  "rule.sns": "SNS共有",
  "rule.ask": "スタッフに確認",
  "card.qr": "QRコードで ProtoPedia のページを開く",
  "card.updated": "更新",
  "card.released": "公開",
  "card.cardCreated": "カード作成",
  "card.system": "システム構成",
  "card.story": "ストーリー",
  "card.footer":
    "ProtoPedia Card は botamochi が開発し、ProtoPedia API を利用しています",
  "button.print": "印刷",
  "button.previousPage": "前のページ",
  "button.nextPage": "次のページ",
  "dialog.title": "あなたのプロトタイプのキャプションカードを作る",
  "dialog.intro":
    "このダイアログの後ろのカードはサンプルです。自分のプロトタイプのカードを作るには、ProtoPedia API のアクセストークンと、プロトタイプの ID を入力してください。",
  "dialog.token": "アクセストークン",
  "dialog.tokenHelpBefore": "取得先: ",
  "dialog.tokenHelpLink": "個人設定ページ",
  "dialog.tokenHelpAfter":
    "。このブラウザにだけ保存され、protopedia.net 以外には送られません。",
  "dialog.id": "プロトタイプ ID",
  "dialog.idHelp": "URL の数字:",
  "dialog.fetch": "データを取得",
  "dialog.keepSample": "サンプルのままにする",
  "dialog.tokenInvalid": "トークンは32文字です",
  "dialog.idInvalid": "ID は数字で入力してください",
  "error.noPrototype": "プロトタイプ {id} は ProtoPedia API にありません",
  "error.denied":
    "アクセスが拒否されました ({status}): アクセストークンを確認してください",
  "error.http": "プロトタイプ {id} の取得に失敗しました (HTTP {status})",
  "error.network": "ネットワークエラー: {message}",
};

const messages: Record<Lang, Record<MessageKey, string>> = { en, ja };

export type Params = Record<string, string | number>;
export type Translate = (key: MessageKey, params?: Params) => string;

const LANG_KEY = "lang";

// the saved choice, else the language of the browser
const initialLang = (): Lang => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ja" || saved === "en") {
      return saved;
    }
  } catch {
    // storage is not available
  }
  return navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en";
};

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translate;
};

const LangContext = React.createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (key) => en[key],
});

export const LangProvider = (props: { children: React.ReactNode }) => {
  const [lang, setLangState] = React.useState<Lang>(initialLang);

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = React.useMemo<LangContextValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next);
        try {
          localStorage.setItem(LANG_KEY, next);
        } catch {
          // storage is not available
        }
      },
      t: (key, params) =>
        messages[lang][key].replace(/\{(\w+)\}/g, (whole, name: string) =>
          name in (params ?? {}) ? String(params?.[name]) : whole,
        ),
    }),
    [lang],
  );

  return (
    <LangContext.Provider value={value}>{props.children}</LangContext.Provider>
  );
};

export const useLang = () => React.useContext(LangContext);
