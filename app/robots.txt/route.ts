export function GET(): Response {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://www.bishall.com.np/sitemap.xml`

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  })
}
