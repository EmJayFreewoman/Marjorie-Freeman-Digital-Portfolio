# Marjorie Freeman — Content Strategy Portfolio

**Live site:** https://emjayfreewoman.github.io/Marjorie-Freeman-Digital-Portfolio/

This site shows how I approach content strategy: as a system, not a set of
one-off pieces. Every page, shared file, and workflow here is a working example.

> **Status:** The site structure is in place; content is in progress. Pages and
> links marked *(coming soon)* are placeholders.

## What this demonstrates

- **Content architecture:** six expertise pages, each with a defined job
- **Scalable systems:** shared design and filtering logic, managed in one place
- **AI-assisted workflow:** human strategy, AI-accelerated execution
- **End-to-end ownership:** strategy, writing, build, and deployment

## How it's built

- **Strategy and content:** me
- **Editor:** VS Code
- **Build:** Claude Code
- **Content intelligence:** Claude CoWork
- **Hosting:** GitHub Pages
- **Languages:** HTML, CSS, JavaScript

For a walkthrough of the code behind each part of the site, read
[What Building My Site Taught Me About Content Systems](Blogs/what-building-my-site-taught-me.html).

### How the pieces fit together

| Layer | What it controls | Where it lives |
|-------|------------------|----------------|
| HTML | Each page's structure and content | One `.html` file per page |
| CSS | How every page looks | `style.css`, shared by all pages: change it once, every page updates |
| JavaScript | The category and topic filter on the blog page | `blog-filter.js`: filter labels are defined once here |

**Next step:** moving the shared header, navigation, and footer into Jekyll
layouts, so page structure can also be changed in one place.
*(Write-up coming soon.)*

## Site structure

### Expertise pages

| Page | File | Purpose |
|------|------|---------|
| Content Strategy | `content-strategy.html` | How I plan, shape, and translate complex subjects into stories that land |
| Marketing Operations | `marketing-operations.html` | The processes and workflows that keep content moving *(coming soon)* |
| Data Analytics and Performance Measurement | `data-analytics-performance-measurement.html` | How I measure what content achieves and report it *(coming soon)* |
| Cross-Functional Program Management | `cross-functional-program-management.html` | Leading content work across teams and stakeholders *(coming soon)* |
| Marketing Technology and CMS Proficiency | `marketing-technology-cms.html` | The tools and platforms behind publishing at scale |
| AI and Content Intelligence | `ai-content-intelligence.html` | How I use AI to speed up execution without handing off the thinking |

### Other pages and files

| File | Purpose |
|------|---------|
| `index.html` | Homepage: expertise grid and latest blog post |
| `about.html` | About me |
| `blog.html` | All blog posts, filterable by category and topic |
| `Blogs/` | Individual blog posts |
| `style.css` | Shared design layer for every page |
| `blog-filter.js` | Category and topic list, plus the filter logic for `blog.html` |

## Adding a new blog post

1. **Create the post.** Copy an existing file in `Blogs/`, rename it, and replace the content.
2. **List it on the blog page.** In `blog.html`, copy one `<article>` block and update the title, link, date, and teaser. Set `data-categories` and `data-topics` using the ids defined in `blog-filter.js`.
3. **Feature it on the homepage.** In `index.html`, replace the "Latest Blog" title, link, date, and teaser.
4. **Add it to its expertise page(s).** Copy the same `<article>` block onto each matching page, such as `content-strategy.html`.

## Adding a new expertise page

1. Copy an existing expertise page, such as `marketing-operations.html`, and rename it.
2. Update the `<title>` and `<h1>`.
3. Add a tile linking to it in the "My Expertise" grid in `index.html`.
4. In `blog-filter.js`, add a matching category to `CATEGORIES` with its label and topics, so posts can be filtered by it.

## Contact

[Connect with me on LinkedIn](https://www.linkedin.com/in/marjoriefreeman/)
