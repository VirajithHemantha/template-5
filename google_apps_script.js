/**
 * Google Apps Script for Wedding RSVP
 * 
 * Instructions:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/138ZFzT57f5yO_rZfKvyr0Zs1h1FfuJwnPW5xDGdcx6w/edit
 * 2. Go to Extensions > App Script.
 * 3. Delete any code in the editor and paste this code.
 * 4. Click 'Deploy' > 'New Deployment'.
 * 5. Select 'Web App'.
 * 6. Set 'Execute as' to 'Me' and 'Who has access' to 'Anyone'.
 * 7. Click 'Deploy' and copy the 'Web app URL'.
 * 8. Paste that URL into the SCRIPT_URL variable in your App.tsx file.
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('RSVP') || SpreadsheetApp.getActiveSpreadsheet().insertSheet('RSVP');

    // Check if headers exist
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Attendance']);
    }

    sheet.appendRow([
      new Date(),
      data.name,
      data.attendance
    ]);

    return ContentService.createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeader('Access-Control-Allow-Origin', '*');
  }
}

function doGet(e) {
  return ContentService.createTextOutput("RSVP Script is running!");
}
