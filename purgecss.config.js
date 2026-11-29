module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  // TikZJax builds its SVGs in the browser, so PurgeCSS can't see them in the
  // static HTML and would strip the theme-color rules in _sass/_tikz.scss.
  safelist: {
    greedy: [/tikz-themed/],
  },
};
