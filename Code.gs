/**
 * Google Apps Script POST API for Email Signup
 *
 * Setup Instructions:
 * 1. Create a new Google Sheet
 * 2. Copy this code to Tools > Script editor in your Google Sheet
 * 3. Deploy as Web App: Deploy > New deployment > Select type: Web app
 * 4. Set "Execute as" to your account
 * 5. Set "Who has access" to "Anyone" (or your preferred access level)
 * 6. Copy the deployment URL - this is your API endpoint
 */

function doPost(e) {
  try {
    // Parse the POST request body
    const data = JSON.parse(e.postData.contents);
    const email = data.email;

    // Validate email
    if (!email || !isValidEmail(email)) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Invalid or missing email address'
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*')
      .setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
      .setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }

    // Get the active spreadsheet and sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // If this is the first entry, add headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email']);
    }

    // Add the email with timestamp
    const timestamp = new Date();
    sheet.appendRow([timestamp, email]);

    // Return success response with CORS headers
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Email saved successfully',
      timestamp: timestamp.toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');

  } catch (error) {
    // Return error response with CORS headers
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

/**
 * Handle preflight OPTIONS requests for CORS
 */
function doOptions(e) {
  return ContentService.createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type')
    .setHeader('Access-Control-Max-Age', '3600');
}

/**
 * Basic email validation
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Test function to verify the script works
 */
function testDoPost() {
  const testEvent = {
    postData: {
      contents: JSON.stringify({ email: 'test@example.com' })
    }
  };

  const result = doPost(testEvent);
  Logger.log(result.getContent());
}
