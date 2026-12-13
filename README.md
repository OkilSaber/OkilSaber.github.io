# okilsaber.github.io

My portfolio: https://okilsaber.github.io

Plain HTML, CSS and JavaScript, with no build step: GitHub Pages serves the repository as is.
A bento grid in a TUI style, fed live by the GitHub API (stars, last pushes, languages).

## Update the content

| File | What's in it |
| --- | --- |
| `data/projects.js` | The projects shown. `featured: true` puts one in the featured grid, in file order; the first one gets the large tile |
| `data/profile.js` | Name, GitHub handle and links (empty LinkedIn = hidden button). The avatar comes straight from GitHub |
| `data/i18n.js` | Interface text in French and English |

To add a project:

1. Copy its icon to `assets/projects/<repo>/icon.png` (or `.svg`; square, 512 px is plenty).
2. Add a block in `data/projects.js` with `repo`, `name`, `category` (`desktop`, `mobile`, `tools` or `mods`), `accent`, `icon`, `stack` and a `tagline` in both languages.
3. Optional: `download` for a release link, `version`, `isNew` for the "new" badge, `links` to replace the Code / Download links. Featured projects can also have `platform`, `description`, `media` and `metrics`.

## Live data

On load the page calls the public GitHub API: the repo list (stars, last push, main language), then the languages of each featured project. The answer is kept 10 minutes in `sessionStorage`, as the API allows 60 unauthenticated calls per hour per IP. Without network, the page shows the content of `data/` and marks itself offline.

## Preview locally

```
python3 -m http.server 8765
```

Then open http://localhost:8765 (`?lang=fr` or `?lang=en` to force a language). Keys `1`, `2` and `3` jump to the sections.
