# tctower.github.io

Personal homepage of Shiqi He. A small hand-written Jekyll site, built by GitHub Pages on every push to `main` (no Actions, no Node, no theme dependency).

## Updating content

Almost everything is data. Edit the YAML, push, done.

| To change…                         | Edit                                             |
| ---------------------------------- | ------------------------------------------------ |
| Bio paragraph                      | `_includes/about.md`                             |
| Research interests                 | `_includes/about.md`, plus `description` and `author.interests` in `_config.yml` (search snippet) |
| News                               | `_data/news.yml`                                 |
| Papers on the home page            | `_data/publications.yml`                         |
| Research directions that group papers | `_data/themes.yml`                            |
| Experience list under the photo    | `_data/experience.yml` (logos: `assets/images/logos/`) |
| Top navigation                     | `_data/navigation.yml`                           |
| Name, links, email, page title     | `_config.yml`                                    |
| CV                                 | replace `assets/pdf/resume.pdf`                  |
| Colors, page width, text size      | the token blocks at the top of `assets/css/main.css` (light theme, then dark theme) |

**Add a paper:** copy an entry in `_data/publications.yml`, put it at the right position (newest first), and set `theme` plus `selected: true` (an entry without `selected: true` stays in the file but is not shown). There is no separate publication page: the link under the papers goes to the full list on Google Scholar. Links are a list of `{ label, url }`. The optional `tldr` is a single short line (about 90 characters at most).

**Add a news item:** add `- date: "YYYY-MM"` and `text: "..."` (Markdown) at the top of `_data/news.yml`.

**Add an experience:** put a square logo (PNG, JPG or SVG, at least 96 px) into `assets/images/logos/` and add an entry at the top of `_data/experience.yml`.

**Dark mode:** the site is light by default. The switch in the header turns on the dark theme and the browser remembers the choice.

## Structure

```
index.html              home page (about with experience list, news, research)
_pages/                 /musics/
_layouts/ _includes/    page shell, publication card, icons
_data/                  all content
assets/                 css, js, images, CV
```

## Local preview

See [SETUP.md](SETUP.md) for the one-time Ruby setup, then:

```bash
export PATH="/opt/anaconda3/envs/jekyll-env/bin:$PATH"
bundle exec jekyll serve
```

## SEO

Each page has its own title, description and canonical URL; the home page carries schema.org `Person` JSON-LD; `sitemap.xml` and `robots.txt` are generated. Google Search Console ownership is verified by `google54b2d009e74d5fd1.html` in the root: keep that file, Google re-checks it from time to time. To get a change into search results sooner, run URL Inspection on the home page in Search Console and click "Request indexing".
