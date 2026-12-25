// If this script was created from script.google.com (standalone), paste the
// spreadsheet ID from the sheet URL:
//   https://docs.google.com/spreadsheets/d/THIS_PART/edit
// If the script was opened from the sheet (Extensions → Apps Script), leave this blank.
const SPREADSHEET_ID = ''
const QUINN_EMAIL = 'quinndelafleur@gmail.com'

const GIFT_HEADERS = [
  'Submitted at',
  'Name',
  'Direction',
  'Categories',
  'Flavors',
  'Spice level',
  'Favorite peppers',
  'Sweetness',
  'Bitterness',
  'Drinks alcohol',
  'Alcohol interests',
  'Preferred alcohol',
  'Alcohol gift style',
  'Herbal interest',
  'Herbal preparations',
  'Herbal intentions',
  'Magic interest',
  'Magic intentions',
  'Magic gifts',
  'Scent families',
  'Scent moods',
  'Scent strength',
  'Food sounds good',
  'Perpetual kits',
  'Dietary needs',
  'Avoid ingredients',
  'Herbal consult',
  'Favorite drink',
  'Favorite dessert',
  'Flavor combo',
  'Loved plants',
  'Gift vibe',
  'Email a copy to visitor',
]

const TRADING_HEADERS = [
  'Submitted at',
  'Name',
  'Email',
  'Interested in from Quinn',
  'Can offer',
  'Labor picks',
  'Wishlist picks',
  'NQA help picks',
  'NQA test picks',
  'Intent',
  'Join help list',
  'Notes',
]

function getSpreadsheet() {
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

  return spreadsheet
}

function sheetNameForPayload(payload) {
  const form = String(payload.form || payload.pageUrl || payload.subject || '')
  if (form.toLowerCase().indexOf('trad') !== -1) {
    return 'Trading'
  }
  return 'Gifts'
}

function expectedHeadersForSheet(sheetName) {
  if (sheetName === 'Trading') {
    return TRADING_HEADERS.slice()
  }
  return GIFT_HEADERS.slice()
}

function getOrCreateSheet(spreadsheet, sheetName) {
  let sheet = spreadsheet.getSheetByName(sheetName)
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName)
  }
  return sheet
}

function readHeaderRow(sheet) {
  if (sheet.getLastRow() === 0 || sheet.getLastColumn() === 0) {
    return []
  }
  return sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0]
    .map(function (cell) {
      return String(cell || '').trim()
    })
    .filter(function (cell) {
      return cell !== ''
    })
}

function ensureHeaderRow(sheet, preferredHeaders, incomingFields) {
  var headers = readHeaderRow(sheet)
  if (headers.length === 0) {
    headers = preferredHeaders.slice()
    incomingFields.forEach(function (field) {
      if (headers.indexOf(field) === -1) {
        headers.push(field)
      }
    })
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold')
    sheet.setFrozenRows(1)
    return headers
  }

  incomingFields.forEach(function (field) {
    if (headers.indexOf(field) === -1) {
      headers.push(field)
      sheet.getRange(1, headers.length).setValue(field)
      sheet.getRange(1, headers.length).setFontWeight('bold')
    }
  })
  return headers
}

function cellValue(value) {
  if (value == null) {
    return ''
  }
  if (typeof value === 'object') {
    return JSON.stringify(value)
  }
  return value
}

function fieldsFromPayload(payload) {
  if (payload.formFields && payload.formFields.length) {
    return payload.formFields.map(function (item) {
      return {
        field: String(item.field || ''),
        value: cellValue(item.value),
      }
    }).filter(function (item) {
      return item.field !== ''
    })
  }

  const skip = {
    formFields: true,
    raw: true,
    form: true,
    subject: true,
    pageUrl: true,
  }
  return Object.keys(payload)
    .filter(function (key) {
      return !skip[key]
    })
    .map(function (key) {
      return { field: key, value: cellValue(payload[key]) }
    })
}

function formatEmailBody(fields) {
  return fields
    .filter(function (item) {
      return item.value !== ''
    })
    .map(function (item) {
      return item.field + ': ' + item.value
    })
    .join('\n')
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: 'Gift quiz webhook is live. POST JSON to this URL.' })
  ).setMimeType(ContentService.MimeType.JSON)
}

function doPost(event) {
  const payload = JSON.parse(event.postData.contents)
  const spreadsheet = getSpreadsheet()
  const tabName = sheetNameForPayload(payload)
  const sheet = getOrCreateSheet(spreadsheet, tabName)
  const incoming = fieldsFromPayload(payload)
  const headers = ensureHeaderRow(
    sheet,
    expectedHeadersForSheet(tabName),
    incoming.map(function (item) {
      return item.field
    }),
  )

  const byField = {}
  incoming.forEach(function (item) {
    byField[item.field] = item.value
  })

  const row = headers.map(function (header) {
    return byField[header] != null ? byField[header] : ''
  })
  sheet.appendRow(row)

  const body = formatEmailBody(incoming)
  const subject = payload.subject || payload.form || 'Site form'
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
