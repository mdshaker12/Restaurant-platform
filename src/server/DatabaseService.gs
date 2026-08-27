/**
 * Database service abstraction for Google Sheets.
 */
var DatabaseService = (function() {
  var _spreadsheet = null;

  function getSpreadsheet() {
    if (!_spreadsheet) {
      var id = Config.SPREADSHEET_ID;
      if (!id || id === 'REPLACE_ME') throw new Error('SPREADSHEET_ID not configured.');
      _spreadsheet = SpreadsheetApp.openById(id);
    }
    return _spreadsheet;
  }

  function getSheet(sheetName) {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) throw new Error('Sheet not found: ' + sheetName);
    return sheet;
  }

  function getOrCreateSheet(sheetName) {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    return sheet;
  }

  function deleteSheet(sheetName) {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    if (sheet) {
      ss.deleteSheet(sheet);
    }
  }

  return {
    getSpreadsheet: getSpreadsheet,
    getSheet: getSheet,
    getOrCreateSheet: getOrCreateSheet,
    deleteSheet: deleteSheet
  };
})();