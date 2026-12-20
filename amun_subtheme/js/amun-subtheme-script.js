/**
 * @file
 * This file is to add any custom js for the amun sub-theme.
 *
 * @param {Object} Drupal
 *   The Drupal global object.
 * @param {Function} once
 *   Core's once() helper, so each element is set up one time.
 */

// once() is passed in for the sub-theme author, who uses it in attach().
// eslint-disable-next-line no-unused-vars
(function amunSubthemeScript(Drupal, once) {
  Drupal.behaviors.amunSubthemeBehavior = {
    // Add attach: function (context) { ... } here, using once() for anything
    // that must run only one time per element.
  };
})(Drupal, once);
