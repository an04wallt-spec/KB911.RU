// WebStat: add a non-blocking tracker only to served public HTML models.
export async function onRequestGet(context) {
  const response = await context.next();
  const url = new URL(context.request.url);
  if (!['kb911.ru','www.kb911.ru'].includes(url.hostname) ||
      response.status !== 200 ||
      !(response.headers.get('Content-Type') || '').toLowerCase().includes('text/html')) return response;
  return new HTMLRewriter().on('body', {
    element(element) {
      element.append('<script defer src="https://webstat.an04wallt.workers.dev/tracker.js"></script><script defer src="/site-analytics.js?v=2"></script>', {html: true});
    }
  }).transform(response);
}
