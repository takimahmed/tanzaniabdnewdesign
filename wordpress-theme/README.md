# Tanzania Gateway: WordPress theme

This is the WordPress version of the site. The plain HTML version is still in the repository root and is what GitHub Pages serves.

## Install

1. Download `tanzania-gateway.zip` from this folder.
2. In WordPress, go to **Appearance → Themes → Add New → Upload Theme**, choose the zip and click **Activate**.
3. Go to **Appearance → Tanzania Setup** and click **Import demo content**. This creates:
   - the pages: Home, About, Services, Gallery, Videos, Contact and News;
   - the menus;
   - the editable lists: services, albums, videos, city slides, the experience strip and the timeline.

Running the import twice does not create copies.

## Where to change things

| What | Where |
|---|---|
| Texts, pictures, phone, email, WhatsApp, social links | Appearance → Customize → **Tanzania Theme** |
| Order of the home page sections, or hiding one | Customize → Tanzania Theme → **Home page sections** |
| Logo and browser icon | Customize → Site Identity |
| Services (cards, consultancy and the strip under the menu) | **Tanzania Site → Services** |
| Photo albums (add, remove or drag photos) | Tanzania Site → Photo Albums |
| Video cards (YouTube link, card text, pop-up text) | Tanzania Site → Videos |
| "Why Africa?" slider photos | Tanzania Site → City Slides |
| "Experience with" names | Tanzania Site → Experience Strip |
| Biography timeline | Tanzania Site → Timeline |
| Messages sent through the contact form | Tanzania Site → Enquiries (each one is also emailed) |
| Newsletter sign-ups (with CSV download) | Appearance → Tanzania Setup |
| Top bar and footer menus | Appearance → Menus |
| News posts | Posts → Add New |

Use the **Order** box on each item to change its position; lower numbers come first.

## New pages

Go to **Pages → Add New** and build the page with any blocks. To add one of the site's ready-made sections, open the block inserter, go to **Patterns → Tanzania sections**, or type a shortcode such as `[tg_section name="services"]`.

These sections are available: `trust`, `why`, `statement`, `services`, `quote`, `bio`, `journey`, `gallery`, `videos`, `interview`, `contact`.

Add `first="yes"` to a section placed right under the page title, so the section's own heading is not repeated.

## Languages

The English / বাংলা / 中文 menu translates the built-in texts. Text you write yourself appears exactly as you wrote it in all three languages, so you can write it in Bangla directly. You can turn the menu off in Customize → Header & contact details.

## Email

The contact form uses WordPress's own mail. Many hosts send this mail to spam. Install an SMTP plugin, for example WP Mail SMTP, so the messages arrive reliably.

Every enquiry is also saved in the dashboard, so nothing is lost if an email does not arrive.

If you prefer another form plugin, paste its shortcode into Customize → Contact section & form.
