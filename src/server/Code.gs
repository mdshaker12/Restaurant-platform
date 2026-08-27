/**
 * Main web app entry points and server-side API.
 */
function doGet(e) {
  var requestId = Utils.correlationId();
  try {
    // Check for setup action (only for platform owner)
    var action = e && e.parameter ? e.parameter.action : '';
    if (action === 'setup') {
      Auth.requirePlatformAccess();
      var result = DatabaseSetup.setupDatabase();
      return ContentService.createTextOutput(JSON.stringify(Utils.successResponse(result, requestId)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === 'validate') {
      Auth.requirePlatformAccess();
      var validation = DatabaseSetup.validateDatabase();
      return ContentService.createTextOutput(JSON.stringify(Utils.successResponse(validation, requestId)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === 'runTests') {
      Auth.requirePlatformAccess();
      var testResult = runAllTests();
      return ContentService.createTextOutput(JSON.stringify(Utils.successResponse(testResult, requestId)))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Default: return the main web app UI
    var template = HtmlService.createTemplateFromFile('Index');
    template.requestId = requestId;
    return template.evaluate()
      .setTitle('Restaurant Platform')
      .setFaviconUrl('https://www.gstatic.com/images/branding/product/1x/apps_script_48dp.png')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
  } catch (error) {
    Logger.error('doGet error: ' + error.toString(), { requestId: requestId });
    var err = error instanceof AppError ? error : ErrorFactory.internal(error.toString());
    return ContentService.createTextOutput(JSON.stringify(Utils.errorResponse(err, requestId)))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Server-side function to provide initial bootstrap data to the client.
 */
function getBootstrapData() {
  var requestId = Utils.correlationId();
  try {
    var userEmail = Auth.getCurrentUserEmail();
    var isOwner = Auth.isPlatformOwner(userEmail);
    return Utils.successResponse({
      user: {
        email: userEmail,
        isPlatformOwner: isOwner
      },
      config: {
        environment: Config.ENVIRONMENT,
        version: Config.APP_VERSION
      }
    }, requestId);
  } catch (error) {
    Logger.error('getBootstrapData error: ' + error.toString(), { requestId: requestId });
    throw error;
  }
}

// Test runner will be defined in tests file, referenced here.
function runAllTests() {
  return Tests.runAll();
}