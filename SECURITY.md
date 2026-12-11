# Security policy

Amun follows the Drupal Security Team's process for handling security issues.

## Reporting a vulnerability

**Do not** report security issues in the public issue queue. Report them privately through the Drupal Security Team:

- <https://www.drupal.org/security-team/report-issue>

Include the Amun and W3CSS Theme versions, the Drupal core version, and clear steps to reproduce the problem. Background on how the team works:

- <https://www.drupal.org/security-team>
- <https://www.drupal.org/drupal-security-team/security-advisory-process-and-permissions-policy>

## Supported versions

The 3.0.x branch requires Drupal `^11.3 || ^12` and PHP 8.3 (`amun.info.yml`) and W3CSS Theme 3.0 (`composer.json`). Whether a release is covered by a security advisory is decided by the Drupal Security Team on drupal.org; this file does not promise coverage.

## Where the logic lives

Amun is a sub-theme: it holds templates, CSS, JavaScript and settings data, and has no PHP of its own. Its settings form and theme logic come from [W3CSS Theme](https://www.drupal.org/project/d8w3css). A vulnerability in that code is reported the same way and fixed there.
