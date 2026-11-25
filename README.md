# Saltmarsh Yoga House: yoga studio website template

A calm website for a yoga studio: a weekly schedule, class types and levels, teachers, an intro offer for new students, and workshops and retreats with an inquiry form. Built with Astro as a fully static site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-yoga)

## What's included

- Home page with a painted salt marsh scene, the intro offer, class types, this week's highlights, teachers and what's coming up
- Weekly schedule by day with times, length, level, teacher and room; today is marked, and each class links to your booking page
- Class types and what each level means
- Teachers page with bios and how many classes each teaches a week
- New students page: the intro offer, what to bring, first class tips and regular prices
- Workshops and retreats with dates, prices, what's included and an inquiry form that works without a server
- Open Graph tags, structured data, sitemap, robots.txt and favicon
- Responsive down to 360px, keyboard friendly, visible focus styles, reduced motion respected
- No tracking and no third-party scripts

## Run it locally

You need Node 22.23 or newer and pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview   # serve the build
```

## Make it yours

- **Content:** everything lives in `src/data/site.ts`: studio name, address, the intro offer and prices, class types, levels, teachers, the weekly schedule, workshops and the retreat.
- **Schedule:** each day lists its classes with a 24-hour `time`, `length` in minutes, `type`, `teacher`, `room` and `level`. Add a `note` (like "Best first class") and it also shows on the home page.
- **Booking:** set `bookingUrl` in `src/data/site.ts` to your Momence, Mindbody, Walla or Arketa page. Every Book button goes there.
- **Inquiry form:** set `PUBLIC_FORM_ENDPOINT` to a form service address (Formspree, Basin, a Supabase function or similar). The form posts its fields there. With no endpoint set, the form shows a short note and opens the visitor's email app addressed to your `email`.
- **Site address:** set `SITE_URL` (for example `https://www.yourstudio.com`) so the sitemap, canonical links and social previews use it.
- **Colors and fonts:** the variables at the top of `src/styles/global.css`. Fonts are Marcellus and Karla, self-hosted through Fontsource.
- **Pictures:** the hero scene is SVG in `src/components/MarshScene.astro`; teacher portraits and the retreat picture are SVG placeholders in their pages. Put your photos in `src/assets/` and use Astro's `<Image>` component in their place.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Copy `.env.example` to `.env` to set the variables locally. On Cloudzyro, add them in your site's environment settings.

## Deploy

Click the button above to make your own copy and put it online, or push your copy to GitHub and connect the repository in the Cloudzyro console. It builds with `pnpm build` and serves the static `dist/` folder.

## Stack

- [Astro](https://astro.build) 7, static output
- `@astrojs/sitemap`
- Marcellus and Karla via Fontsource
- Plain CSS and a few lines of TypeScript for the menu, today's schedule and the form

## License

MIT, see [LICENSE](./LICENSE).
