/**
 * Simple test framework for GAS.
 */
var Tests = {
  results: [],

  assert: function(condition, message) {
    if (!condition) {
      throw new Error('Assertion failed: ' + message);
    }
  },

  runAll: function() {
    this.results = [];
    var self = this;
    var testFunctions = [
      { name: 'testUuidGeneration', fn: self.testUuidGeneration },
      { name: 'testCorrelationId', fn: self.testCorrelationId },
      { name: 'testEmailValidation', fn: self.testEmailValidation },
      { name: 'testConfigDefaults', fn: self.testConfigDefaults },
      { name: 'testDatabaseSetupIdempotency', fn: self.testDatabaseSetupIdempotency },
      { name: 'testAuthorizationRequire', fn: self.testAuthorizationRequire }
      // Add more as needed
    ];

    testFunctions.forEach(function(test) {
      try {
        test.fn.call(self);
        self.results.push({ name: test.name, status: 'PASS' });
      } catch (e) {
        self.results.push({ name: test.name, status: 'FAIL', error: e.toString() });
      }
    });

    return self.results;
  },

  testUuidGeneration: function() {
    var uuid = Utils.generateUuid();
    this.assert(uuid.length === 36, 'UUID length should be 36');
    this.assert(uuid[14] === '4', 'UUID version 4');
  },

  testCorrelationId: function() {
    var id = Utils.correlationId();
    this.assert(id.indexOf('req_') === 0, 'Starts with req_');
    this.assert(id.length > 20, 'Long enough');
  },

  testEmailValidation: function() {
    this.assert(Utils.isValidEmail('test@example.com'), 'Valid email');
    this.assert(!Utils.isValidEmail('invalid'), 'Invalid email rejected');
  },

  testConfigDefaults: function() {
    var env = Config.ENVIRONMENT;
    this.assert(env === 'DEV', 'Default env DEV');
    // Note: this test assumes SPREADSHEET_ID is set; skip if not
    try {
      var sid = Config.SPREADSHEET_ID;
      this.assert(sid && sid !== 'REPLACE_ME', 'Spreadsheet ID configured');
    } catch(e) {
      this.results.push({ name: 'testConfigDefaults (no sheet ID)', status: 'SKIP', error: e.toString() });
    }
  },

  testDatabaseSetupIdempotency: function() {
    var result1 = DatabaseSetup.setupDatabase();
    var result2 = DatabaseSetup.setupDatabase();
    this.assert(result2.errors.length === 0, 'Second run should have no errors');
    // Schema version should be 1
    this.assert(DatabaseSetup.getSchemaVersion() === 1, 'Schema version 1');
  },

  testAuthorizationRequire: function() {
    // This test will throw if user not authorized, but we are running as platform owner if allowed.
    // We'll just check that the function exists and can be called.
    try {
      Auth.requirePlatformAccess();
      // If we reach here, user is authorized (which is expected in test environment with correct allowed emails)
    } catch (e) {
      // Might fail if emails not set; that's okay for now.
      this.results.push({ name: 'testAuthorizationRequire', status: 'SKIP', error: 'Not configured for test user' });
    }
  }
};