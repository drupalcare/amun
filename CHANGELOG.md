# Amun changelog

## Next release

- Header buttons: the menu and search icons keep the header's colour on hover (W3.CSS turned them black, which hid them on a dark header); the hover shows as a light tint.
- Search panel: the close button is now 44px high, the same height as the search field and the Search button (the base theme fixes those at 44px).
- Composer: the package name is `drupal/amun-amun` again, the name Drupal.org publishes; the rename to `drupal/amun` is reverted, so `composer require drupal/amun-amun` keeps working.
- Accessibility: the search slide wrapper no longer adds a second search landmark around the search form.
- JavaScript: the search behavior is renamed `amunSearchSlide`; the 2.x name `amunThemeBehavior` keeps working as a deprecated alias, so a sub-theme that replaces or reads it is unaffected.
- Navigation: from 62rem the main menu fits its own box. Link padding is tighter between 62rem and 75rem, and the menu wraps onto a second row instead of running under the account menu or past the page edge.
- Accessibility: the heading color is darkened (#c1491a) so headings reach 4.5:1 on the light grey ground too.
- W3CSS Theme 3.x scheme tokens: the heading color and footer menu form border re-point the new `--w3css-custom-*` tokens of Midnight Ember (the old `--w-h1` and `--w-fm-inner-f-v` are no longer read), so amun's darker heading color shows again.
- CSS layers: the stylesheet is written in W3CSS Theme 3.x layers (`w3css.subtheme`, tokens, base, locked), with css-layers.json and scripts/css-layers-check.py; the library uses `drupal8_w3css_theme/base-layers` instead of the deprecated `d8w3css-global-styling`.
- Extend and Appearance pages: every module and theme description is a short, professional statement that begins with a verb; credits, links and version notes moved out of the info files.
- New W3CSS Theme logo as the theme's default logo (replace or turn it off in Appearance settings).

- Text follows the drupal.org standards: the theme description begins with a verb and its demo link no longer opens a new window, and the README follows the drupal.org README template (Installation and Configuration sections, project links, link text instead of bare URLs).
- Accessibility: the fixed search panel is printed only when its opener (in the horizontal main menu) is printed, so a site without a main menu no longer has a hidden but focusable search field.
- Documentation: new upgrade guide `docs/UPGRADING-TO-3.0.md` for upgrading Amun from 2.0.12 to 3.0, which covers what is specific to Amun and sends you to the W3CSS Theme guide for everything that comes from the parent theme; `docs/UPGRADE-2.0.12-TO-3.0.0.md` is a generated list of every changed file.
- Links: `README.md` gains a Documentation link to https://docs.flashwebcenter.com/amun, `composer.json` gains `support.docs` with the same address, and the links to the W3CSS Theme documentation, the predefined color themes and the Amun demo site point to https://docs.flashwebcenter.com/w3css-theme, https://w3css.flashwebcenter.com/w3css-theme/color-themes and https://amun.flashwebcenter.com/ (the old drupal.org documentation and `www.` demo addresses are gone).
