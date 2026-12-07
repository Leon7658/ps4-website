# Policies or Prejudices? An interactive replication

Problem Set 4, Empirical Methods, University of Zurich, HS 2026.

**Live website:** https://leon7658.github.io/ps4-website/

This website presents our replication of Binstok, N., Gould, E. D. and Kaplan, T. (2024), "Policies or Prejudices? An Analysis of Antisemitic and Anti-Israel Views on Social Media and Social Surveys", *Journal of the European Economic Association* 22(5), 2329–2373, [doi:10.1093/jeea/jvae013](https://doi.org/10.1093/jeea/jvae013).

The replication itself (R code, tables, figures) is in the Problem Set 3 repository: https://github.com/tiny-dora/ps3-replication

## What the website shows

| Section | Content | Interactive element |
|---|---|---|
| Summary | Paper summary box: research question, the authors' finding and ours in plain language, plus our one-sentence answer | – |
| 01 Question | Why the question matters and why it is hard, the ALLBUS 2016 survey questions, Figure 7, Table 6 | – |
| 02 Method | The "natural experiment" (born 1930–45 → antisemitic views → views on Israel) in three steps, the key assumption, equations for economists | Expandable methodology panel |
| 03 Results | Key takeaways, then OLS (Table 7) and IV (Table 10), both outcomes, all specifications, compared with the paper | OLS/IV toggle, outcome and specification menus, clickable coefficient plot |
| 04 Robustness | Weak-instrument-robust inference (tF, Anderson–Rubin) and sensitivity to a direct effect of the instrument (Conley, Hansen and Rossi 2012) | Column selector, expandable table, δ slider with presets |
| 05 Verdict | What holds up, what is uncertain, and what an ideal study would look like | – |
| 06 Quiz | Three exam-style questions with solutions | Multiple choice with feedback |

## Repository structure

```
index.html      page content and structure
css/style.css   design (colours and fonts in the :root block at the top)
js/main.js      data and all interactive elements (charts, slider, quiz)
README.md       this file
```

The site is plain HTML, CSS and JavaScript. It needs no build step, no framework and no external libraries.

## Where the numbers come from

All results are produced by the R scripts of the PS3 repository. The `DATA` object at the top of `js/main.js` was generated directly from these output files, without retyping any number:

| Website element | Source file in `ps3-replication/output/` |
|---|---|
| Results explorer (Tables 7 and 10) | `paper_vs_ours.csv` |
| Descriptive statistics (Table 6) | `table6_vs_paper.csv` |
| Weak-instrument table and chart | `ext_weakiv.csv` |
| Sensitivity slider and chart | `ext_plausexog.csv` |
| Figure 7 | `code/02_tables.R` (birth-decade means, identical to the paper) |

If the R code changes, re-run `code/00_run_all.R` in the PS3 repository and update the `DATA` object in `js/main.js`.

The ALLBUS 2016 microdata (GESIS, ZA5252) are not included in either repository, as the GESIS licence does not allow redistribution. The website only shows aggregate results.

## How to view it locally

Download or clone the repository and open `index.html` in a browser. No server is needed.

## Deployment

The site is served by GitHub Pages from the `main` branch. Changes merged into `main` appear on the live site after one to two minutes; refresh with Cmd+Shift+R (Mac) or Ctrl+F5 (Windows) to bypass the browser cache.

## Software

Tested in Chrome on desktop and mobile screen widths. The page follows basic accessibility practice: keyboard navigation, skip link, labelled controls and charts, and reduced motion when the operating system asks for it.
