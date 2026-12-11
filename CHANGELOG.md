# Amun changelog

## 3.0.0 - 2026-12-10

Changes since 2.0.12.

### Breaking changes and update steps

- Amun 3.0 requires W3CSS Theme 3.0 (`drupal/d8w3css ^3.0`) and Drupal `^11.3 || ^12`. Update both in one Composer command: `composer require "drupal/d8w3css:^3.0" "drupal/amun-amun:^3.0"`. If the site also uses W3CSS Paragraphs, add `"drupal/w3css_paragraphs:^2.0"` to the same command.
- Then run `drush updb` and `drush cr`. Amun ships no update functions of its own. The W3CSS Theme post-update functions walk every installed sub-theme, so they also migrate the stored `amun.settings` for you (renamed keys, stored font choices, Font Awesome 4 compatibility).
- Settings keys are renamed to the W3CSS Theme 3.0 names, for example `current_theme` is now `color_scheme.predefined` and `top_region` is now `region_groups.top.marker_class`. The update renames them. If `settings.php` or a module overrides one under its old name, change the override by hand.
- Defaults on a new install changed: the social icons are off, their addresses are empty, and the credit link is off. Existing sites keep their stored values.
- The theme name is now "Amun" (it was "Amun V2") and it is listed under the W3CSS package on the Extend and Appearance pages.
- The JavaScript behavior `Drupal.behaviors.amunThemeBehavior` is now `Drupal.behaviors.amunSearchSlide`. The old name keeps working as a deprecated alias, so a sub-theme that replaces or reads it is unaffected. Change your code before the next major version.
- `templates/page.html.twig` changed. If your own sub-theme copies it, compare your copy with the new one. The search open and close controls are now buttons, so any CSS or JavaScript that targets them as `div` elements needs a check.
- Class and id names that Amun took from W3CSS Theme 2 were renamed by the parent theme (for example `.mobile-nav` is now `.w3css-mobile-nav__toggle`). Run the class migration script on your own sub-theme; see `docs/UPGRADING-TO-3.0.md`.
- Library dependencies changed: `amun-theme-global` now depends on `core/drupal`, `core/once` and `drupal8_w3css_theme/base-layers` instead of `drupal8_w3css_theme/d8w3css-global-styling`. Library ids are unchanged, so `libraries-override` and `libraries-extend` keep working.
- The starter sub-theme `amun_subtheme` no longer uses jQuery in its script and no longer ships an empty `.theme` file. Sub-themes already made from it are not affected.

### Bug fixes

- Header buttons: the menu and search icons keep the header's color on hover. W3.CSS turned them black, which hid them on a dark header. The hover now shows as a light tint.
- Search panel: the close button is now 44px high, the same height as the search field and the Search button.
- Navigation: from 62rem the main menu fits its own box. Link padding is tighter between 62rem and 75rem, and the menu wraps onto a second row instead of running under the account menu or past the page edge.

### Features

- Accessibility: the search open and close controls are real buttons with names ("Open search", "Close search"), and the opener reports whether the panel is expanded.
- Accessibility: the search slide wrapper no longer adds a second search landmark around the search form.
- Accessibility: the fixed search panel is printed only when its opener (in the horizontal main menu) is printed, so a site without a main menu no longer has a hidden but focusable search field.
- Accessibility: the heading color is darkened (#c1491a) so headings reach 4.5:1 on the light gray ground too.
- The stylesheet is written in W3CSS Theme 3.x layers, with `css-layers.json` and `scripts/css-layers-check.py` to check it.
- The heading color and footer menu form border use the new `--w3css-custom-*` tokens of Midnight Ember, so Amun's darker heading color shows with W3CSS Theme 3.x.
- A new W3CSS Theme logo is the theme's default logo (replace or turn it off in Appearance settings), and `logo.png` is added for the drupal.org project page and Project Browser.
- The page wrapper backdrop picture is replaced by our own abstract artwork, at the same size and much smaller (13 KB instead of 810 KB).
- Extend and Appearance pages: the theme and sub-theme descriptions are short statements that begin with a verb. Credits, links and version notes moved out of the info files.
- Documentation: `README.md` follows the drupal.org README template and links to https://docs.flashwebcenter.com/amun, and `composer.json` gains `support.docs` with the same address. New guides `docs/UPGRADING-TO-3.0.md` and `docs/UPGRADE-2.0.12-TO-3.0.0.md` (a generated list of every changed file).
- Coding standards: CSS, JavaScript and YAML follow Drupal core standards; a stylelint configuration is added.

### Compatibility

- Drupal `^11.3 || ^12` (the 2.x lines allowed older Drupal versions).
- Requires W3CSS Theme 3.0 (`drupal/d8w3css ^3.0`, was `>=2.0`). W3CSS Theme 3.0 and W3CSS Paragraphs 2.0 block each other's older versions, so update them together.
