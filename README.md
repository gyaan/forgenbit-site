# forgenbit.com

The Forgenbit company website: static pages hosted on GitHub Pages.

- **Edit text:** change `src/pages.mjs`, run `node src/build.mjs`, and commit the rebuilt HTML files. Don't edit the HTML directly.
- **Use cases:** add them at the top of the list in `src/use-cases.mjs`, then run the same build.
- **Header, footer and page tags:** `src/build.mjs`. **Styles:** `assets/site.css`. **Behaviour:** `assets/site.js`.
- **Enquiries email:** `EMAIL` at the top of `src/pages.mjs`. The contact form opens the visitor's email app with the message filled in.
- **Preview locally:** `python3 -m http.server`, then open http://localhost:8000.

Fonts: Inter and Inter Tight, under the SIL Open Font License (`assets/fonts/LICENSE-Inter.txt`).
