/**
 * Google アナリティクス（GA4）。どのアルゴリズムが開かれたかだけを数える。
 * 自分で入れたデータや、何ステップ目を見ているかは送らない。
 */

/** 測定 ID（G- で始まる）。空のあいだは何も読みこまず、画面の下の案内も出さない */
export const GA_ID: string = 'G-25K13FK3CR';

/** 開発中や vercel.app のアドレスで開いた分は数えない */
const HOST = 'visa.yythzy.com';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// gtag.js は、配列ではなく arguments そのものを受けとる決まり
function gtag(..._args: unknown[]) {
  window.dataLayer!.push(arguments);
}

function load() {
  window.dataLayer = [];
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

let last = '';

/** アルゴリズムが開かれたことを送る。本当の URL には自分で入れたデータが入るので送らず、/bubble のような形だけを送る */
export function countView(id: string, name: string) {
  if (!GA_ID || window.location.hostname !== HOST || id === last) return;
  if (!last) load();
  last = id;
  gtag('set', { page_location: `https://${HOST}/${id}`, page_title: name });
  gtag('event', 'page_view');
}
