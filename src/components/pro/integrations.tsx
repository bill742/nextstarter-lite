import Screenshot from "./screenshot";
import ThemedScreenshot, { type ScreenshotVariant } from "./themed-screenshot";

/**
 * A screenshot backing one integration's claim. `dark` is required; `light`
 * is optional, and when present the frame gets a light/dark switch.
 */
type IntegrationScreenshot = {
  caption: string;
  dark: ScreenshotVariant;
  light?: ScreenshotVariant;
};

/**
 * One integration, rendered as its own subsection.
 *
 * `body` is an array of paragraphs rather than one long string so each section
 * can breathe without embedding markup in the data.
 */
type Integration = {
  body: string[];
  id: string;
  /**
   * Optional proof for the claim above it. Only the integrations a buyer
   * cannot take on faith carry one — the ones where "it's wired up" and "it's
   * installed" look identical in prose.
   */
  screenshots?: IntegrationScreenshot[];
  title: string;
};

const integrations: Integration[] = [
  {
    body: [
      "Clerk is wired into the App Router, not just installed. Middleware guards the protected route groups, so a signed-out visitor hitting a dashboard URL is redirected rather than served a flash of private UI. Sign-in, sign-up, and the user profile are already built and themed to match the rest of the starter in both light and dark mode.",
      "Because it's env-gated like everything else, the app still builds and runs with no Clerk keys at all — the protected areas simply show a “not configured” notice until you add them.",
    ],
    id: "authentication",
    screenshots: [
      {
        caption:
          "The Clerk sign-in card, themed to match the starter. Flip the switch to see it in the other colour mode.",
        dark: {
          alt: "The \u201cSign in to NextStarter\u201d card in dark mode: Apple, Facebook, and Google sign-in buttons, an email address field, an orange Continue button, and a \u201cDon\u2019t have an account? Sign up\u201d link above \u201cSecured by Clerk\u201d.",
          height: 761,
          src: "/screenshots/pro-sign-in-dark.png",
          width: 700,
        },
        light: {
          alt: "The \u201cSign in to NextStarter\u201d card in light mode: Apple, Facebook, and Google sign-in buttons, an email address field, an orange Continue button, and a \u201cDon\u2019t have an account? Sign up\u201d link above \u201cSecured by Clerk\u201d.",
          height: 764,
          src: "/screenshots/pro-sign-in-light.png",
          width: 700,
        },
      },
    ],
    title: "Authentication with Clerk",
  },
  {
    body: [
      "The database layer is Prisma against PostgreSQL, with a typed schema, migrations, and a generated client ready to go. It ships with a complete user-owned CRUD example — create, read, update, and delete records scoped to the signed-in user — so the ownership checks and the query patterns are demonstrated rather than left as an exercise.",
      "That example is the piece most starters skip. It's the difference between “a database is installed” and “here is how this codebase expects you to read and write data safely.”",
    ],
    id: "database",
    screenshots: [
      {
        caption:
          "The CRUD example in the dashboard. Records are scoped to the signed-in user, so the ownership checks ship as working code rather than a note in the README.",
        dark: {
          alt: "The Projects page of the Pro dashboard in dark mode, under the line \u201cA Prisma + PostgreSQL CRUD example. Projects are scoped to your account.\u201d A form with Title and Description fields and an Add project button sits above two saved projects, each marked Active with Archive and Delete buttons.",
          height: 1472,
          src: "/screenshots/pro-projects-crud-dark.png",
          width: 3212,
        },
        light: {
          alt: "The Projects page of the Pro dashboard in light mode, under the line \u201cA Prisma + PostgreSQL CRUD example. Projects are scoped to your account.\u201d A form with Title and Description fields and an Add project button sits above two saved projects, each marked Active with Archive and Delete buttons.",
          height: 1478,
          src: "/screenshots/pro-projects-crud-light.png",
          width: 3218,
        },
      },
    ],
    title: "Database with Prisma and PostgreSQL",
  },
  {
    body: [
      "Stripe handles subscriptions end to end: Checkout for the purchase, the billing portal for customers to manage or cancel their own plan, and the webhook route that keeps subscription status in sync with your database instead of trusting the browser redirect.",
      "Subscription state is readable from your server components, so gating a feature behind a paid plan is a check, not a rebuild. Test-mode keys work throughout, and with no keys set the billing surfaces stay dormant rather than erroring.",
    ],
    id: "payments",
    screenshots: [
      {
        caption:
          "The billing page every signed-in user gets: the current plan, the upgrade path, and Stripe Checkout behind the button.",
        dark: {
          alt: "The Billing page of the Pro dashboard in dark mode, reading \u201cYou\u2019re currently on the free plan\u201d, with a Free plan card marked Current plan at $0 forever beside a Pro plan card at $12 per month with an Upgrade to Pro button.",
          height: 1364,
          src: "/screenshots/pro-billing-dark.png",
          width: 2536,
        },
        light: {
          alt: "The Billing page of the Pro dashboard in light mode, reading \u201cYou\u2019re currently on the free plan\u201d, with a Free plan card marked Current plan at $0 forever beside a Pro plan card at $12 per month with an Upgrade to Pro button.",
          height: 1284,
          src: "/screenshots/pro-billing-light.png",
          width: 2532,
        },
      },
    ],
    title: "Payments and subscriptions with Stripe",
  },
  {
    body: [
      "Transactional email is Resend with React Email templates, so your emails are components — typed, reviewable in a pull request, and styled with the same tokens as the app rather than maintained as a separate pile of table-based HTML.",
      "The templates cover the messages an app actually has to send, and the sending helper is a single typed function you call from server actions and route handlers.",
    ],
    id: "email",
    title: "Transactional email with Resend",
  },
  {
    body: [
      "A dashboard is where most starters stop at a placeholder. This one ships an app shell — a sidebar that collapses into a responsive drawer, consistent page headers, and protected routing — that you can hang real features on immediately.",
      "On top of that sits an admin panel with metrics and a searchable user table, so you have an operator's view of your own product from day one instead of querying the database by hand when a customer emails you.",
    ],
    id: "dashboard",
    screenshots: [
      {
        caption:
          "The app shell, showing the onboarding page it ships with: which env-gated integrations are switched on, read from the environment rather than from a checklist you maintain by hand.",
        dark: {
          alt: "The Getting started page inside the Pro dashboard, in dark mode, reading \u201c4 of 4 optional integrations configured.\u201d A sidebar listing Dashboard, Projects, Billing, Getting Started, Profile, Waitlist, and Admin sits beside four cards \u2014 Authentication (Clerk), Database (Prisma + PostgreSQL), Email (Resend), and Billing (Stripe) \u2014 each marked Configured with a check.",
          height: 1190,
          src: "/screenshots/pro-dashboard-getting-started-dark.png",
          width: 3220,
        },
        light: {
          alt: "The Getting started page inside the Pro dashboard, in light mode, reading \u201c4 of 4 optional integrations configured.\u201d A sidebar listing Dashboard, Projects, Billing, Getting Started, Profile, Waitlist, and Admin sits beside four cards \u2014 Authentication (Clerk), Database (Prisma + PostgreSQL), Email (Resend), and Billing (Stripe) \u2014 each marked Configured with a check.",
          height: 1182,
          src: "/screenshots/pro-dashboard-getting-started-light.png",
          width: 3230,
        },
      },
      {
        caption:
          "The admin panel: headline metrics for users, signups, subscribers, and the waitlist, above a user table you can search and filter by plan.",
        dark: {
          alt: "The admin Overview page in dark mode: four metric cards \u2014 Total users, New signups in the last 30 days, Active subscribers, and Waitlist signups \u2014 above a Users table with a search field, a plan filter, and columns for user, email, join date, and plan.",
          height: 1538,
          src: "/screenshots/pro-admin-users-dark.png",
          width: 2508,
        },
        light: {
          alt: "The admin Overview page in light mode: four metric cards \u2014 Total users, New signups in the last 30 days, Active subscribers, and Waitlist signups \u2014 above a Users table with a search field, a plan filter, and columns for user, email, join date, and plan.",
          height: 1594,
          src: "/screenshots/pro-admin-users-light.png",
          width: 2516,
        },
      },
    ],
    title: "Dashboard app shell and admin panel",
  },
  {
    body: [
      "Content is an MDX blog: posts are files in the repository, version-controlled alongside your code, with the layout, metadata, and routing already handled. No CMS to provision, and no monthly bill for publishing a changelog.",
      "The contact form is validated with React Hook Form and Zod — one schema shared by the client and the server, so the two can't disagree about what a valid submission is, and the error states are accessible rather than colour-only.",
    ],
    id: "content",
    title: "MDX blog and validated contact form",
  },
  {
    body: [
      "Internationalization is next-intl, configured with English, Spanish, and Arabic — and the Arabic locale is the point. Most boilerplates either skip i18n entirely or add a translation library without ever rendering a right-to-left layout, which is where the actual work is: mirrored navigation, logical CSS properties instead of hard-coded left and right, and icons that flip when direction demands it.",
      "Here the RTL layout is built and tested, routing is locale-aware, and hreflang metadata is emitted for every page so search engines understand which language they're looking at. Adding a fourth language is a message file, not a refactor.",
    ],
    id: "internationalization",
    screenshots: [
      {
        caption:
          "The header in Arabic. Logo and navigation move to the right and the controls to the left \u2014 driven by the layout's own direction, not by a stylesheet override.",
        dark: {
          alt: "The site header in dark mode with the Arabic locale selected and the layout mirrored: the NextStarter logo sits at the right edge with the navigation running right to left beside it, while the Dashboard link, account avatar, language switcher, and theme toggle move to the left edge.",
          height: 136,
          src: "/screenshots/pro-rtl-header-dark.png",
          width: 2498,
        },
        light: {
          alt: "The site header in light mode with the Arabic locale selected and the layout mirrored: the NextStarter logo sits at the right edge with the navigation running right to left beside it, while the Dashboard link, account avatar, language switcher, and theme toggle move to the left edge.",
          height: 124,
          src: "/screenshots/pro-rtl-header-light.png",
          width: 2484,
        },
      },
    ],
    title: "Internationalization with RTL support",
  },
  {
    body: [
      "Security is the work nobody demos and everybody needs. Pro ships a Content Security Policy and a set of hardening headers configured for Next.js — tight enough to be worth having, and documented so you know which directive to loosen when you add a third-party script instead of disabling the whole policy.",
      "API routes have rate limiting so a single client can't hammer an endpoint, and user input is sanitized on the way in. All of it is configuration you'd otherwise research on a deadline, after launch.",
    ],
    id: "security",
    title: "Security headers, CSP, and rate limiting",
  },
  {
    body: [
      "Error tracking is Sentry, wired for both server and client so a production exception arrives with a stack trace instead of a support ticket that says “it broke.” There's also a waitlist mode for the pre-launch period: flip it on and the app collects email addresses behind a landing page, then flip it off on launch day.",
      "Analytics is the same cookieless PostHog setup the free starter already ships — product analytics without a consent banner as the price of entry — carried across unchanged rather than paywalled. Every integration here is env-gated, so a repository with no keys sends nothing anywhere.",
    ],
    id: "analytics",
    title: "Error tracking, waitlist mode, and analytics",
  },
];

/**
 * The nine integration sections that make up the body of the /pro page.
 *
 * Each integration gets a named heading and real prose about what is actually
 * wired up. A pricing table alone will never rank for a query like “next.js
 * starter kit with clerk and stripe” — explanatory copy under a named heading
 * is what makes the page eligible to answer it.
 *
 * @returns The "what Pro adds" section.
 */
const Integrations = () => {
  return (
    <>
      <section
        className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24 md:py-32"
        id="included"
      >
        <div className="space-y-8">
          <div className="space-y-4 text-center">
            <h2 className="font-serif text-3xl font-bold text-stone-900 md:text-4xl dark:text-stone-50">
              What Pro adds: auth, payments, database, and i18n
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">
              Nine integrations, configured and typed — not a list of packages
              in a manifest. Every one of them is optional and gated by an
              environment variable, so the app builds, runs, and passes its
              tests before you sign up for a single service.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-10">
            {integrations.map((integration) => (
              <section
                key={integration.id}
                // scroll-mt-36 clears both fixed bars: the 72px header and the
                // sticky section nav that ends at 125px. The outer sections get
                // away with scroll-mt-20 because their py-24 pushes the heading
                // clear; these cards are only p-6, so the heading lands right
                // at the section top and needs the real offset.
                className="scroll-mt-36 space-y-3 rounded-lg border border-stone-200 bg-white p-6 md:p-8 dark:border-stone-800 dark:bg-stone-900/50"
                id={integration.id}
                aria-labelledby={`${integration.id}-heading`}
              >
                <h3
                  className="font-serif text-xl font-bold text-stone-900 md:text-2xl dark:text-stone-50"
                  id={`${integration.id}-heading`}
                >
                  {integration.title}
                </h3>
                {integration.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="leading-relaxed text-stone-600 dark:text-stone-300"
                  >
                    {paragraph}
                  </p>
                ))}
                {integration.screenshots?.map(({ caption, dark, light }) =>
                  light ? (
                    <ThemedScreenshot
                      key={dark.src}
                      caption={caption}
                      dark={dark}
                      light={light}
                    />
                  ) : (
                    <Screenshot key={dark.src} caption={caption} {...dark} />
                  )
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto h-px w-full max-w-5xl bg-linear-to-r from-transparent via-stone-200 to-transparent dark:via-stone-800" />
    </>
  );
};

Integrations.displayName = "Integrations";

export default Integrations;
