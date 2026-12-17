# Patina study

Static questionnaire pages, served by GitHub Pages so they open inside Instagram, Facebook, TikTok and WhatsApp in-app browsers.

- `?p=artist` opens the artist study; anything else opens Booker's Eye. `?lang=en|pt|es|de|fr|ja|zh`, `?src=` channel tag, `?r=` resume key from reminder emails.
- `artist.js`, `booker.js`: the two apps. `patina.css`: Patina V1 styling. `i18n-xx.js`: translations.
- `api.js`: sends answers with a plain `fetch` POST to the study's Apps Script web app (`saveArtist`, `save`, `upload`, `resume`), which writes the Google Sheet "MIH – Study responses". Nothing from Google is needed to show the page.
- Nothing is saved until the respondent completes step 1 and moves on (artists also need the data note accepted in step 3).
- Artist aliases: `a.aliases`, `a.split` (questions answered per name), `a.byAlias` (answers keyed by alias name), plus `a.aliasList` and `a.perName`, shown in the Artists tab columns T and U.
