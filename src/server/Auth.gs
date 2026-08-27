/**
 * Authentication and authorization placeholders.
 */
var Auth = (function() {
  function getCurrentUserEmail() {
    var email = Session.getActiveUser().getEmail();
    if (!email) throw new Error('Unable to determine user email. Ensure web app is executed as "User accessing the web app".');
    return email;
  }

  function isPlatformOwner(email) {
    var allowed = Config.AUTHORIZED_EMAILS.split(',').map(function(s) { return s.trim(); });
    return allowed.indexOf(email) !== -1;
  }

  function requirePlatformAccess() {
    var email = getCurrentUserEmail();
    if (!isPlatformOwner(email)) {
      throw ErrorFactory.authorization('Access denied. Only authorized platform personnel can perform this action.');
    }
    return email;
  }

  return {
    getCurrentUserEmail: getCurrentUserEmail,
    isPlatformOwner: isPlatformOwner,
    requirePlatformAccess: requirePlatformAccess
  };
})();