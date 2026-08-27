/**
 * General-purpose utilities.
 */
var Utils = {
  /**
   * Generate a UUID v4 string.
   */
  generateUuid: function() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },

  /**
   * Create a correlation ID for request tracing.
   */
  correlationId: function() {
    return 'req_' + Utils.generateUuid().substring(0, 8) + '_' + new Date().getTime();
  },

  /**
   * Validate email format (basic).
   */
  isValidEmail: function(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  /**
   * Check if a string is non-empty.
   */
  isNonEmpty: function(str) {
    return str && String(str).trim().length > 0;
  },

  /**
   * Convert a date to ISO string in configured timezone.
   */
  nowISO: function() {
    return Utilities.formatDate(new Date(), Config.TIMEZONE, "yyyy-MM-dd'T'HH:mm:ss.SSSXXX");
  },

  /**
   * Return a standard safe response object.
   */
  successResponse: function(data, requestId) {
    return { success: true, data: data, error: null, requestId: requestId || '' };
  },

  errorResponse: function(error, requestId) {
    return { success: false, data: null, error: error.toSafeObject ? error.toSafeObject() : error, requestId: requestId || '' };
  }
};