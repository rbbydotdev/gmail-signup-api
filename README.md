# Email Signup API - Google Apps Script

A simple POST API built with Google Apps Script that saves email addresses to a Google Sheet.

## Setup with Clasp CLI (Recommended)

### Prerequisites

Install Clasp globally:
```bash
npm install -g @google/clasp
```

### Quick Start

1. **Login to Google**
   ```bash
   clasp login
   ```

2. **Create a new Google Sheets project**
   ```bash
   clasp create --type sheets --title "Email Signup API"
   ```
   This will create a new Google Sheet and link it to your local project.

3. **Push your code**
   ```bash
   clasp push
   ```

4. **Deploy as Web App**
   ```bash
   clasp deploy --description "Email Signup API v1"
   ```

5. **Get your deployment URL**
   ```bash
   clasp deployments
   ```
   Look for the Web App URL in the output.

6. **Open the sheet**
   ```bash
   clasp open --webapp
   ```
   Or open the spreadsheet:
   ```bash
   clasp open
   ```

### Making Updates

After making changes to `Code.gs`:
```bash
clasp push
clasp deploy --description "Updated version"
```

### View Logs

To debug your API:
```bash
clasp logs
```

## Alternative: Manual Setup

If you prefer not to use Clasp:

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new blank spreadsheet

2. **Add the Script**
   - In your Google Sheet, go to `Extensions > Apps Script`
   - Delete any existing code
   - Copy and paste the contents of `Code.gs` into the script editor
   - Save the project (give it a name like "Email Signup API")

3. **Deploy as Web App**
   - Click `Deploy > New deployment`
   - Click the gear icon ⚙️ and select "Web app"
   - Configure settings:
     - **Description**: Email Signup API
     - **Execute as**: Me (your email)
     - **Who has access**: Anyone (or "Anyone with Google account" for more security)
   - Click `Deploy`
   - Copy the Web App URL - this is your API endpoint

4. **Authorize the Script**
   - On first deployment, you'll need to authorize the script
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" and "Go to [your project name] (unsafe)" if needed
   - Click "Allow"

## NPM Scripts (Optional)

If you want to use npm scripts for easier workflow:

```bash
npm install
```

Then you can use:
- `npm run login` - Login to Google
- `npm run create` - Create new Apps Script project
- `npm run push` - Push code to Google
- `npm run deploy` - Deploy new version
- `npm run deployments` - List all deployments
- `npm run open` - Open spreadsheet
- `npm run open:webapp` - Open web app
- `npm run logs` - View execution logs
- `npm run setup` - Complete setup in one command

## API Usage

### Endpoint
```
POST https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

### Request Format
```json
{
  "email": "user@example.com"
}
```

### Example with cURL
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}' \
  https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

### Example with JavaScript (fetch)
```javascript
fetch('https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email: 'user@example.com' })
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Response Format

**Success:**
```json
{
  "success": true,
  "message": "Email saved successfully",
  "timestamp": "2026-01-30T12:34:56.789Z"
}
```

**Error:**
```json
{
  "success": false,
  "error": "Invalid or missing email address"
}
```

## Google Sheet Structure

The script automatically creates headers on first use:

| Timestamp | Email |
|-----------|-------|
| 2026-01-30 12:34:56 | user@example.com |
| 2026-01-30 12:35:23 | another@example.com |

## Testing

You can test the script directly in the Apps Script editor:
1. Open the script editor
2. Select the `testDoPost` function from the dropdown
3. Click the Run button ▶️
4. Check your sheet for a test entry

## CORS Note

Google Apps Script web apps automatically handle CORS, so you can call this API from any website without CORS issues.

## Security Considerations

- The API validates email format before saving
- Consider using "Anyone with Google account" access level instead of "Anyone" for better security
- You can add rate limiting or duplicate email checking if needed
- The sheet is only accessible to you (the owner) unless you explicitly share it


```shell
 curl -X POST -H "Content-Type: application/json" -d '{"email":"user@example.com"}' https://script.google.com/macros/s/AKfycbxZ_diEN9YCUUodemzIBUwQ-pXuEpDUkKc-wtreMn9SdRIs9tkTCAsuwB_xT3WMHLilJA/exec
 ```