// Send visitors of the old eilleenglish.pages.dev address to eilleenglish.com.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'eilleenglish.pages.dev') {
    url.hostname = 'eilleenglish.com';
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
