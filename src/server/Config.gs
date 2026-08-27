/**
 * Configuration utility using Script Properties.
 */
var Config = (function() {
  var props = PropertiesService.getScriptProperties();

  function get(key, defaultValue) {
    var val = props.getProperty(key);
    if (val === null || val === undefined) {
      if (defaultValue !== undefined) return defaultValue;
      throw new Error('Configuration missing: ' + key);
    }
    return val;
  }

  function set(key, value) {
    props.setProperty(key, String(value));
  }

  return {
    get: get,
    set: set,

    // Convenience accessors
    get SPREADSHEET_ID() { return get('1HaAfeFzrr4EOFZUnnR0iqd3eYrkmny41j-L_f6grGF8'); },
    get ENVIRONMENT() { return get('ENVIRONMENT', 'DEV'); },
    get TIMEZONE() { return get('TIMEZONE', 'Asia/Kolkata'); },
    get LOG_LEVEL() { return get('LOG_LEVEL', 'INFO'); },
    get AUTHORIZED_EMAILS() { return get('AUTHORIZED_EMAILS', ''); },
    get APP_VERSION() { return get('APP_VERSION', '0.1.0'); },
    get ENABLE_DIAGNOSTICS() { return get('ENABLE_DIAGNOSTICS', 'false') === 'true'; }
  };
})();