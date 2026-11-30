# Upgrading Amun from 2.0.12 to 3.0

This guide covers what is specific to Amun. Everything that comes from the W3CSS Theme (the parent theme) is in the W3CSS Theme guide, `docs/UPGRADING-TO-3.0.md` in the `d8w3css` project, also on the documentation site: https://docs.flashwebcenter.com/w3css-theme/upgrading-from-w3css-theme-2.

## Who should read this

- You run a site whose default theme is Amun 2.0.12, or a sub-theme you copied from `amun_subtheme`, and want to move to 3.0.
- You update the parent theme together with Amun, in one Composer command. This guide only adds what changes in Amun itself.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md -->

## Before you start

1. Back up the database and the files folder.
2. Check your core version. Amun 3.0 requires Drupal 11.3 or later (the info file of each theme in this family states `core_version_requirement: ^11.3 || ^12`).
3. Amun 3.0 requires the W3CSS Theme 3.0 (`drupal/d8w3css ^3.0` in its `composer.json`). Update both in one step. The drupal.org package name of Amun is `drupal/amun-amun`. If the site also uses W3CSS Paragraphs, add it to the same command, because W3CSS Theme 3.0 and W3CSS Paragraphs 2.0 block each other's older versions: `composer require "drupal/d8w3css:^3.0" "drupal/amun-amun:^3.0" "drupal/w3css_paragraphs:^2.0"`.
4. If you copied `amun_subtheme` to make your own sub-theme, commit or copy it before you run any migration script.

<!-- Sources: amun/amun.info.yml line 5; amun/composer.json line 20 -->

## Update steps

1. Update the code with Composer: `composer require "drupal/d8w3css:^3.0" "drupal/amun-amun:^3.0"`. If the site also uses W3CSS Paragraphs, add `"drupal/w3css_paragraphs:^2.0"` to the same command.
2. Run `drush updb`.
3. Run `drush cr`.
4. If the site also has Solo installed, the same `drush updb` runs Solo's own updates; see https://docs.flashwebcenter.com/solo/upgrading-from-solo-1.
5. Follow the W3CSS Theme guide for the parent changes, in particular "Font Awesome 4 to 7", "Templates changed" and "The W3CSS library changes".

### What runs automatically

Amun ships no update functions of its own. The post-update functions of the W3CSS Theme run when you run `drush updb`. They walk every installed theme that has the W3CSS Theme as a base theme, so they also migrate the stored settings of Amun (`amun.settings`). They rename the settings, rename the stored font choices, turn on Font Awesome 4 compatibility and move removed Font Awesome choices, as described in "What runs automatically" in the W3CSS Theme guide.

<!-- Sources: d8w3css/drupal8_w3css_theme.post_update.php; amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 2 -->

## Font Awesome 4 to 7

Amun has no Font Awesome files or references of its own, so nothing changes in the theme itself. The Font Awesome choice is a W3CSS Theme setting, stored per theme. The options "load locally" and "load from the CDN" now load Font Awesome 7. For a site that used either option, the update turns on the setting "Keep Font Awesome 4 icon names working" for Amun, so Font Awesome 4 icon classes keep showing and nothing is required from you. You can turn it off later, once your icons use Font Awesome 7 names. Read "Font Awesome 4 to 7" in the W3CSS Theme guide.

<!-- Sources: d8w3css/drupal8_w3css_theme.post_update.php:89-106 (post-update walks every installed sub-theme) -->

## Settings renamed

Amun stores its settings in `amun.settings`. The update renames these keys, with the same new names as in the W3CSS Theme guide:

| Old key | New key |
|---|---|
| `border_animation` | `effects.animated_borders` |
| `bottom_region` | `region_groups.bottom.marker_class` |
| `copyright_text` | `footer.copyright_text` |
| `current_theme` | `color_scheme.predefined` |
| `drupal_url` | `social_icons.links.drupal` |
| `facebook_url` | `social_icons.links.facebook` |
| `footer_region` | `region_groups.footer.marker_class` |
| `full_opacity_onscroll` | `effects.reveal_on_scroll` |
| `instagram_url` | `social_icons.links.instagram` |
| `linkedin_url` | `social_icons.links.linkedin` |
| `main_region` | `region_groups.main.marker_class` |
| `pinterest_url` | `social_icons.links.pinterest` |
| `rss_url` | `social_icons.links.rss` |
| `show_credit_link` | `footer.show_credit_link` |
| `show_social_icon` | `social_icons.enabled` |
| `top_region` | `region_groups.top.marker_class` |
| `twitter_url` | `social_icons.links.twitter` |
| `youtube_url` | `social_icons.links.youtube` |

You do not need to do anything for these. If `settings.php` or a module overrides one of them under its old name, the override no longer applies; the update report names it, and you change it by hand.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 1 (config/install keys); d8w3css/src/Upgrade/SettingsMap.php -->

## Templates changed

`templates/page.html.twig` changed. If your own sub-theme of Amun copies `page.html.twig`, compare it with the new version in Amun.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 4 -->

## The W3CSS library changes

The classes that Amun used from the W3CSS Theme were renamed by the parent. The class migration script renames them in your own sub-theme. The tables list the ones this theme used. The full list of renames is in `docs/CLASS-MIGRATION.md` in the `d8w3css` project, and it is the one source if a name here ever differs.

| 2.x class | 3.x class |
|---|---|
| `.mobile-nav` | `.w3css-mobile-nav__toggle` |
| `.open-nav-inner` | `.w3css-main-nav__open` |
| `.site-slogan` | Still printed by Drupal core next to the theme's own class `.w3css-site-slogan`. Your selectors keep working; use the new class in new rules. |
| `.ul-parent-account` | `.w3css-menu__list--menu-account` |

The same names were also used as ids (`#open-nav-inner`). Ids are renamed too:

| 2.x id | 3.x id |
|---|---|
| `#open-nav-inner` | `#w3css-main-nav-open` |

The script is described step by step in the W3CSS Theme guide: dry run first, then `--apply`. Run it on your own sub-theme folder:

```
drush php:script web/themes/contrib/d8w3css/scripts/migrate-classes.php -- <your sub-theme path>
```

The sub-theme must be a real folder inside the web root. The script refuses a folder that is a symbolic link to a place outside it and changes nothing; copy it with `cp -RL` and run the script on the copy.

Add `--stored` to also migrate block, Views and text format class settings, then read the report and run it again with `--apply`.

Libraries: `amun-theme-global` and `amun-subtheme-global` keep their ids, so `libraries-override` and `libraries-extend` of these ids keep working. Their dependencies changed: `amun-theme-global` now depends on `core/drupal`, `core/once` and `drupal8_w3css_theme/base-layers` instead of `drupal8_w3css_theme/d8w3css-global-styling`, and `amun-subtheme-global` now depends on `core/drupal` and `core/once`. The 3.0 release also adds a `css-layers.json` file.

The classes `.w3-animate-left`, `.w3-animate-opacity`, `.w3-animate-right` and `.w3-animate-top` are no longer in the own stylesheet of Amun. The W3CSS Theme still ships them in `css/w3-css/w3.css`, so markup that uses them keeps working.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md sections 5, 6, 12; d8w3css/css/w3-css/w3.css (w3-animate-left present) -->

## JavaScript behaviors renamed

The behavior `Drupal.behaviors.amunThemeBehavior` is now `Drupal.behaviors.amunSearchSlide`. The old name is kept as a deprecated alias and is removed in the next major version. If your own code references the old name, change it.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 7 (deprecated alias at js/amun-script.js) -->

## Breakpoints

Amun does not define its own breakpoints. The five W3CSS Theme breakpoints now use rem; see "Breakpoints" in the W3CSS Theme guide.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 1 (no breakpoints file change listed) -->

## Removed files and icons

Two old starter files were removed: `amun.theme` and `amun_subtheme/amun_subtheme.theme`. The map reports no classes and no functions in them at either version. No icon files were removed.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 8 -->

## Steps you must do by hand

1. **Update Drupal core to 11.3 or later** before you update Amun to 3.0. The `core_version_requirement` of the theme and of its starter sub-theme is now `^11.3 || ^12`, and the obsolete `core` key is removed.
2. **Templates.** If your own sub-theme of Amun copies `page.html.twig`, compare it with the new version in Amun.
3. **Libraries.** If you use `libraries-override` or `libraries-extend` on `amun-theme-global` or `amun-subtheme-global`, check them. The ids are unchanged.
4. **W3CSS Theme steps.** Do the manual steps of the W3CSS Theme guide that apply to you: changing icons to Font Awesome 7 names (optional), the class migration on your own sub-theme, and the review of overrides.

<!-- Sources: amun/docs/UPGRADE-2.0.12-TO-3.0.0.md section 12 -->

## Check your site after the update

1. Open the front page and a node page, on a wide and a narrow screen, and compare them with the pages before the update.
2. Open the navigation (the search slide, the menu toggle) and confirm it opens and closes.
3. Open Appearance, Amun settings, and confirm your colors, fonts, region settings, social links and footer text are still there.
4. Check that icons show in the header, menus and footer.
5. Run `drush updb` again; it should report that there is nothing to update.
6. Open the browser console on a few pages and confirm there are no JavaScript errors.

## Getting help

- Amun documentation: https://docs.flashwebcenter.com/amun
- Sub-themes of the W3CSS Theme: https://docs.flashwebcenter.com/w3css-theme/sub-themes
- Upgrade page on the documentation site: https://docs.flashwebcenter.com/w3css-theme/upgrading-from-w3css-theme-2
- W3CSS Theme documentation: https://docs.flashwebcenter.com/w3css-theme
- Project page: https://www.drupal.org/project/amun
- Issue queue: https://www.drupal.org/project/issues/amun

When you report a problem, say which version you updated from, which version you updated to, and quote the message that `drush updb` printed.
