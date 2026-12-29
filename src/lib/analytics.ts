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

/**
 * 計測を始める。はじめの1回は、Google のプログラムが自分で数える（send_page_view: false は効かない）。
 * その1回をアルゴリズムの分にするため、名前は 'js' より先に伝える。
 */
function load(view: object) {
  window.dataLayer = [];
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false, ...view });
  gtag('js', new Date());
  gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

let last = '';

/** アルゴリズムが開かれたことを送る。本当の URL には自分で入れたデータが入るので送らず、/bubble のような形だけを送る */
export function countView(id: string, name: string) {
  if (!GA_ID || window.location.hostname !== HOST || id === last) return;
  const view = { page_location: `https://${HOST}/${id}`, page_title: name };
  if (last) {
    gtag('set', view);
    gtag('event', 'page_view');
  } else {
    load(view);
  }
  last = id;
}
