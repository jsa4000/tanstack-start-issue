import { Devtools, NuqsAdapter, type RouterContext, seo } from "@repo/common-react";
import { createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "@/globals.css?url";

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Code Flow Agent",
      },
    ],
    ...seo({
      title: "Code Flow Agent",
      description: "Your AI-powered coding assistant.",
      author: "@jsa4000",
    }),
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/icons/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/icons/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/icons/favicon-16x16.png",
      },
      //{ rel: "manifest", href: "/site.webmanifest", color: "#fffff" },
      { rel: "shortcut icon", href: "/icons/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootLayout,
});

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <NuqsAdapter>{children}</NuqsAdapter>
        <Devtools />
        <Scripts />
      </body>
    </html>
  );
}
