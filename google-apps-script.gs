const SPREADSHEET_ID = '1Bob8TcpeS6CVWVrnU-HyAjQVA6YlMXLseXFZTXevqfk';

function doPost(event) {
  const body = JSON.parse(event.postData.contents || '{}');
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];

  sheet.appendRow([
    new Date(),
    String(body.name || ''),
    String(body.surname || ''),
    String(body.attendance || ''),
    String(body.payment || '')
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
