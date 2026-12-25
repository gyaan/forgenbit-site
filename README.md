# forgenbit.com

The Forgenbit company website: static pages hosted on GitHub Pages.

- **Edit text:** change `src/pages.mjs`, run `node src/build.mjs`, and commit the rebuilt HTML files. Don't edit the HTML directly.
- **Use cases:** add them at the top of the list in `src/use-cases.mjs`, then run the same build.
- **Pages for one trade or question:** `src/landing-pages.mjs`. Give each page its own title, description and `crumb`.
- **Blog:** one folder per post in `src/blog/`, listed newest first in `src/blog.mjs`. Code shown in a post is read from the same files as its download, so the two always match. Posts link to the workflow in the public [forgenbit/workflows](https://github.com/forgenbit/workflows) repository, so copy a changed file there too. The copy in `assets/blog/` stays for links already shared. Every post needs Gyan's approval before it is merged.
- **Portfolio:** demos and client case studies are lists near the top of `src/pages.mjs`. Images go in `assets/portfolio/`. The public demo is a single page, `demos/site-update/index.html`, edited directly.
- **Automation demos:** the ten on `/demos/` are in `src/demos.mjs`, with pictures in `assets/demos/`. Show only the workflow, never sample AI answers.
- **Header, footer and page tags:** `src/build.mjs`. **Styles:** `assets/site.css`. **Behaviour:** `assets/site.js`.
- **Links:** the build makes links to other websites open in a new tab, and links within forgenbit.com open in the same tab, so write plain links in `src/`. In pages edited directly (`demos/`, `site-note/`), add `target="_blank" rel="noopener"` to links to other websites yourself.
- **Enquiries email:** `EMAIL` at the top of `src/pages.mjs`. The contact form opens the visitor's email app with the message filled in.
- **Search engines:** the build writes `sitemap.xml` with the date each page changed. After each publish, `.github/workflows/indexnow.yml` tells Bing about changed pages. Google finds them through the sitemap in Search Console.
- **Preview locally:** `python3 -m http.server`, then open http://localhost:8000.

Fonts: Inter and Inter Tight, under the SIL Open Font License (`assets/fonts/LICENSE-Inter.txt`).
