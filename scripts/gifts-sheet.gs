// If this script was created from script.google.com (standalone), paste the
// spreadsheet ID from the sheet URL:
//   https://docs.google.com/spreadsheets/d/THIS_PART/edit
// If the script was opened from the sheet (Extensions → Apps Script), leave this blank.
const SPREADSHEET_ID = ''
const QUINN_EMAIL = 'quinndelafleur@gmail.com'

function getTargetSheet() {
  const active = SpreadsheetApp.getActiveSpreadsheet()
  const spreadsheet = active
    ? active
    : SPREADSHEET_ID
      ? SpreadsheetApp.openById(SPREADSHEET_ID)
      : null

  if (!spreadsheet) {
    throw new Error(
      'No spreadsheet attached. Paste the ID from the Google Sheet URL into SPREADSHEET_ID, then Deploy → New version.',
    )
  }

  return spreadsheet.getSheets()[0]
}

function formatEmailBody(params) {
  const payload = params.payload
  const skip = { raw: true, visitorCopyEmail: true, subject: true, pageUrl: true }
  return Object.keys(payload)
    .filter(function (key) {
      return !skip[key] && payload[key] !== '' && payload[key] != null
    })
    .map(function (key) {
      const value = payload[key]
      if (typeof value === 'object') {
        return key + ': ' + JSON.stringify(value)
      }
      return key + ': ' + value
    })
    .join('\n')
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: 'Gift quiz webhook is live. POST JSON to this URL.' })
  ).setMimeType(ContentService.MimeType.JSON)
}

function doPost(event) {
  const sheet = getTargetSheet()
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

  const body = formatEmailBody({ payload: payload })
  const subject = payload.subject || 'Gift quiz'
  MailApp.sendEmail({
    to: QUINN_EMAIL,
    subject: subject,
    body: body,
  })

  if (payload.visitorCopyEmail) {
    MailApp.sendEmail({
      to: payload.visitorCopyEmail,
      subject: 'Copy of your gift quiz for Quinn',
      body: body,
    })
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  )
}
