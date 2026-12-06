// Deploy this as a Google Apps Script web app (Execute as: me, Who has access: Anyone).
// Point NEXT_PUBLIC_GIFTS_SHEET_WEBHOOK at the web app URL.

function doPost(event) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  const payload = JSON.parse(event.postData.contents)
  const headers = Object.keys(payload)

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers)
  }

  const row = headers.map(function (header) {
    const value = payload[header]
    if (typeof value === 'object') {
      return JSON.stringify(value)
    }
    return value
  })
  sheet.appendRow(row)

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  )
}
