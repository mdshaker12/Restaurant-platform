/**
 * Structured logging to ApiLogs sheet.
 */
var Logger = (function() {
  var LOG_LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

  function log(level, message, context) {
    var currentLevel = LOG_LEVELS[Config.LOG_LEVEL] || 1;
    if (LOG_LEVELS[level] < currentLevel) return;

    context = context || {};
    var sheet = null;
    try {
      sheet = DatabaseService.getSheet('ApiLogs');
    } catch (e) {
      // if sheet not ready, fallback to console
      console.error('Logging failed: ' + e.toString());
      return;
    }

    var row = [
      Utils.correlationId() || context.requestId || '',
      level,
      message,
      context.actor || Session.getActiveUser().getEmail() || '',
      context.tenantId || '',
      context.outletId || '',
      Utils.nowISO(),
      context.duration || '',
      context.errorCode || '',
      JSON.stringify(context.safeData || {})
    ];
    sheet.appendRow(row);
  }

  return {
    debug: function(msg, ctx) { log('DEBUG', msg, ctx); },
    info: function(msg, ctx) { log('INFO', msg, ctx); },
    warn: function(msg, ctx) { log('WARN', msg, ctx); },
    error: function(msg, ctx) { log('ERROR', msg, ctx); }
  };
})();