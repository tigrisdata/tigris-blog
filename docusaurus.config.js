// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/* eslint @typescript-eslint/no-var-requires: "off", @typescript-eslint/no-require-imports: "off" */

// Needed for testing with environment variables locally
// On Vercel the environment variables are automatically injected
require("dotenv").config({ path: ".env.local" });

const { execFileSync } = require("node:child_process");

const tigrisConfig = require("./tigris.config");

// In a shallow clone, git gives the wrong last change date for most posts.
// See scripts/fetch-git-history.js.
function hasFullGitHistory() {
  try {
    return (
      execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
        encoding: "utf8",
      }).trim() === "false"
    );
  } catch {
    return false;
  }
}

const lightCodeTheme = require("prism-react-renderer").themes.github;
const darkCodeTheme = require("prism-react-renderer").themes.dracula;

const rb2bHeadTag =
  process.env.VERCEL_ENV === "production"
    ? [
        {
          tagName: "script",
          attributes: {},
          innerHTML:
            '(function(){var m=document.cookie.match(/(?:^|; )tigris_geo=([^;]*)/);var c=m?decodeURIComponent(m[1]):"";if(c!=="US"&&c!=="CA")return;if(window.reb2b)return;window.reb2b={loaded:true};var s=document.createElement("script");s.async=true;s.src="https://ddwl4m2hdecbv.cloudfront.net/b/Z6PVLHQKD16R/Z6PVLHQKD16R.js.gz";var f=document.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f);})();',
        },
      ]
    : [];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Tigris Object Storage",
  tagline: "Globally Distributed S3-Compatible Object Storage",
  url: tigrisConfig.websiteUrl,
  baseUrl: "/blog/",
  favicon: "img/favicon.ico",
  organizationName: "tigrisdata",
  projectName: "blog",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "throw",
  trailingSlash: true,

  headTags: [
    {
      tagName: "link",
      attributes: { rel: "preconnect", href: "https://fonts.googleapis.com" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
    ...rb2bHeadTag,
  ],

  // Geist and Geist Mono at the weights the type system uses: 400 reading;
  // 500 headings, buttons and labels; 600 strong; 800 marketing hero only.
  // Geist Mono is 400 and 500.
  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;800&family=Geist+Mono:wght@400;500&display=swap",
      rel: "stylesheet",
    },
  ],

  clientModules: [
    require.resolve("./src/util/ensureGtag.js"),
    require.resolve("./src/util/posthog.js"),
    require.resolve("./src/util/augmentConsoleLinks.js"),
    require.resolve("./src/util/hideNavbarInBlogPost.js"),
  ],

  customFields: {
    newsletterApiBaseUrl: process.env.NEXT_NEWSLETTER_API_BASE_URL || "",
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          routeBasePath: "/",
          postsPerPage: "ALL",
          blogTitle: "Engineering blog",
          blogDescription:
            "Posts from the Tigris engineering team about how we build global object storage for any cloud — low-latency access anywhere, millions of buckets, and 99.99% availability you can rely on.",
          blogSidebarTitle: "All our posts",
          blogSidebarCount: 0,
          showReadingTime: true,
          feedOptions: {
            type: "all",
            copyright: `Copyright © ${new Date().getFullYear()} Tigris Data, LLC`,
          },
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        gtag: {
          trackingID: "G-GW2DNH9EW4",
          anonymizeIP: true,
        },
        sitemap: {
          // Google uses <lastmod> to schedule crawls, but only if the dates
          // are correct. It ignores <changefreq> and <priority>.
          lastmod: hasFullGitHistory() ? "date" : null,
          changefreq: null,
          priority: null,
          // Tag pages only list posts that are already in the sitemap. The
          // search page has a noindex tag.
          ignorePatterns: ["/blog/tags/**", "/blog/search/"],
        },
      }),
    ],
  ],

  plugins: [
    require.resolve("./plugins/blog-stats.js"),
    [
      "@signalwire/docusaurus-plugin-llms-txt",
      {
        siteTitle: "Tigris Blog",
        siteDescription:
          "Technical blog from Tigris, a globally distributed, S3-compatible object storage service. Covers storage, cloud infrastructure, AI/ML, and developer tools.",
        content: {
          enableMarkdownFiles: true,
          enableLlmsFullTxt: true,
          includeDocs: false,
          includeBlog: true,
          includePages: false,
        },
      },
    ],
    ...(process.env.NEXT_PUBLIC_POSTHOG_APIKEY &&
    process.env.NEXT_PUBLIC_POSTHOG_HOST
      ? [
          [
            "posthog-docusaurus",
            {
              apiKey: process.env.NEXT_PUBLIC_POSTHOG_APIKEY,
              appUrl: process.env.NEXT_PUBLIC_POSTHOG_HOST,
              opt_in_site_apps: true,
              enableInDevelopment:
                process.env.USE_POSTHOG_IN_DEVELOPMENT === "true",
            },
          ],
        ]
      : []),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "dark",
      },
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      // announcementBar: {
      //   id: "announcementBar-2", // increment on change
      //   content: `🚀 <a target="_blank" href="${tigrisConfig.signupUrl}">Signup</a> for our new public beta &nbsp; &nbsp; ⭐️ Star Tigris on <a target="_blank" rel="noopener noreferrer" href="https://github.com/tigrisdata/tigris">GitHub</a>`,
      //   backgroundColor: "#5ecbad",
      //   textColor: "#262b31",
      // },
      navbar: {
        hideOnScroll: false,
        logo: {
          href: tigrisConfig.websiteUrl,
          // Not rendered: src/theme/Navbar replaces the stock navbar and uses
          // `/img/tigris-logo.svg`. Kept pointing at the current wordmark so
          // nothing that reads this config falls back to an old logo.
          src: "/logo/light.svg",
          srcDark: "/img/tigris-logo.svg",
          alt: "Tigris Blog",
          height: "26px",
          target: "_self",
        },
        items: [
          {
            href: `${tigrisConfig.websiteUrl}/about`,
            label: "About",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            href: `${tigrisConfig.docsUrl}/`,
            label: "Docs",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            label: "Blog",
            to: "/",
            position: "left",
          },
          {
            href: "https://www.tigrisdata.com/pricing/",
            label: "Pricing",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            href: tigrisConfig.discordUrl,
            label: "Community",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            href: tigrisConfig.discordUrl,
            className: "pseudo-icon discord-icon",
            position: "right",
          },
          {
            href: "https://x.com/tigrisdata",
            className: "pseudo-icon twitter-icon",
            position: "right",
          },
          ...(process.env.NEXT_ALGOLIA_APPID && process.env.NEXT_ALGOLIA_APIKEY
            ? [{ type: "search", position: "right" }]
            : []),
          {
            label: "Sign in",
            href: tigrisConfig.loginUrl,
            position: "right",
            className: "wc-portal-login wc-portal-link",
          },
          {
            label: "Get Started",
            href: tigrisConfig.signUpUrl,
            position: "right",
            className: "wc-portal-signup wc-portal-link",
          },
        ],
      },
      footer: {
        // No `href`: the marketing footer renders the wordmark as a plain
        // image, and Docusaurus' footer logo link is styled at opacity 0.5,
        // which is what made the wordmark look muted here.
        // Both files are the stacked "a Dropbox company" wordmark from the
        // brand team, byte-for-byte: `/img/tigris-logo.svg` is the "on dark"
        // version and `/logo/light.svg` the "on light" one. The artwork is
        // 59x36; it is drawn 44px tall (custom.css `.footer__logo`), the
        // brand's x44 size variant, which scales it to about 72x44.
        logo: {
          src: "/logo/light.svg",
          srcDark: "/img/tigris-logo.svg",
          alt: "Tigris",
          width: "72",
          height: "44",
        },
        // Mirrors the marketing footer's columns, order and link set exactly
        // (website repo: src/components/Footer.tsx -- `resourceLinks` and
        // `companyLinks`). Relative hrefs there are absolute here because the
        // blog is a separate Docusaurus site.
        links: [
          {
            title: "Resources",
            items: [
              {
                label: "Docs",
                href: `${tigrisConfig.docsUrl}/`,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
              {
                label: "Blog",
                href: "/",
              },
              {
                label: "Status",
                href: tigrisConfig.statusPageUrl,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
              {
                label: "Report Abuse",
                href: tigrisConfig.reportAbuseUrl,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
            ],
          },
          {
            title: "Company",
            items: [
              {
                label: "Careers",
                href: `${tigrisConfig.websiteUrl}/careers`,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
              {
                label: "Privacy Policy",
                href: `${tigrisConfig.docsUrl}/legal/privacy-policy/`,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
              {
                label: "Terms of Service",
                href: `${tigrisConfig.docsUrl}/legal/service-terms/`,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Tigris Data, LLC · All rights reserved`,
      },
      ...(process.env.NEXT_ALGOLIA_APPID && process.env.NEXT_ALGOLIA_APIKEY
        ? {
            algolia: {
              appId: process.env.NEXT_ALGOLIA_APPID,
              apiKey: process.env.NEXT_ALGOLIA_APIKEY,
              indexName: "tigrisdata_blog",
              contextualSearch: false,
            },
          }
        : {}),
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: [
          "java",
          "scala",
          "php",
          "csharp",
          "ruby",
          "elixir",
        ],
      },
    }),
};

module.exports = config;
