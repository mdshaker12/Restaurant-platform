/**
 * Database setup, validation, and migration.
 */
var DatabaseSetup = (function() {
  /**
   * Create all required sheets (Phase 0) and set headers.
   * Idempotent: safe to run multiple times.
   */
  function setupDatabase() {
    var ss = DatabaseService.getSpreadsheet();
    var created = [];
    var errors = [];

    PHASE0_SHEET_NAMES.forEach(function(sheetName) {
      try {
        var schema = SCHEMAS[sheetName];
        if (!schema) {
          errors.push('Schema not found for ' + sheetName);
          return;
        }
        var sheet = ss.getSheetByName(sheetName);
        if (!sheet) {
          sheet = ss.insertSheet(sheetName);
          created.push(sheetName);
        }
        // Set headers if sheet is empty (no data rows)
        var lastRow = sheet.getLastRow();
        if (lastRow === 0) {
          var headers = schema.columns.map(function(col) { return col.name; });
          sheet.appendRow(headers);
          // Optionally, freeze header row
          sheet.setFrozenRows(1);
        } else {
          // Validate existing headers
          var existingHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
          var expectedHeaders = schema.columns.map(function(col) { return col.name; });
          if (existingHeaders.length !== expectedHeaders.length || !existingHeaders.every(function(h, i) { return h === expectedHeaders[i]; })) {
            errors.push('Header mismatch in sheet ' + sheetName + '. Expected: ' + expectedHeaders.join(', ') + '; Found: ' + existingHeaders.join(', '));
          }
        }
      } catch (e) {
        errors.push('Error setting up sheet ' + sheetName + ': ' + e.toString());
      }
    });

    // Record schema version
    try {
      var versionSheet = ss.getSheetByName('_SchemaVersion');
      if (!versionSheet) {
        versionSheet = ss.insertSheet('_SchemaVersion');
        versionSheet.appendRow(['version']);
        versionSheet.getRange(2, 1).setValue(1); // row 2: version 1
        created.push('_SchemaVersion');
      }
    } catch (e) {
      errors.push('Could not set schema version: ' + e.toString());
    }

    return { created: created, errors: errors };
  }

  function validateDatabase() {
    var ss = DatabaseService.getSpreadsheet();
    var report = [];
    PHASE0_SHEET_NAMES.forEach(function(sheetName) {
      var schema = SCHEMAS[sheetName];
      var sheet = ss.getSheetByName(sheetName);
      if (!sheet) {
        report.push({ sheet: sheetName, status: 'MISSING' });
        return;
      }
      var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      var expected = schema.columns.map(function(c) { return c.name; });
      var ok = headers.length === expected.length && expected.every(function(h, i) { return h === headers[i]; });
      report.push({ sheet: sheetName, status: ok ? 'OK' : 'HEADER_MISMATCH', expected: expected.join(','), actual: headers.join(',') });
    });
    return report;
  }

  function getSchemaVersion() {
    try {
      var sheet = DatabaseService.getSheet('_SchemaVersion');
      var val = sheet.getRange(2, 1).getValue();
      return val || 0;
    } catch (e) {
      return 0;
    }
  }

  function upgradeDatabase() {
    // Placeholder for future migration logic
    var current = getSchemaVersion();
    Logger.info('Database upgrade not implemented. Current version: ' + current);
  }

  return {
    setupDatabase: setupDatabase,
    validateDatabase: validateDatabase,
    getSchemaVersion: getSchemaVersion,
    upgradeDatabase: upgradeDatabase
  };
})();