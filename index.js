/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run "npm run dev" in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run "npm run deploy" to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env, ctx) {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
      return new Response('Missing "url" query parameter.', { status: 400 });
    }

    let targetUrl;
    try {
      targetUrl = new URL(url);
    } catch {
      return new Response('Invalid URL.', { status: 400 });
    }

    const response = await fetch(targetUrl.toString());
    const raw = await response.text();
    return new Response(raw, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
};
