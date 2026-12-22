const recipient = "info.nextstepiit@gmail.com";
const headers = [
  "Received",
  "Name",
  "Phone",
  "Email",
  "Program",
  "Mode",
  "Timing",
  "Notification",
  "Request ID",
];

function setup() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty("sheetId")) return;
  const book = SpreadsheetApp.create("Next Step IIT — Student inquiries");
  book.getSheets()[0].appendRow(headers).setFrozenRows(1);
  props.setProperties({
    sheetId: book.getId(),
    secret: Utilities.getUuid() + Utilities.getUuid(),
  });
  ScriptApp.newTrigger("retryNotifications").timeBased().everyHours(1).create();
}

function sheet_() {
  return SpreadsheetApp.openById(
    PropertiesService.getScriptProperties().getProperty("sheetId"),
  ).getSheets()[0];
}

function notify_(sheet, row, values) {
  try {
    MailApp.sendEmail(
      recipient,
      "New Next Step IIT demo request",
      values.map((v, i) => headers[i + 1] + ": " + v).join("\n"),
    );
    sheet.getRange(row, 8).setValue("Sent");
  } catch {
    // Leave the saved row pending for the hourly trigger.
  }
}

function retryNotifications() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = sheet_();
    const pending = sheet
      .getRange(1, 8, sheet.getLastRow())
      .createTextFinder("Pending")
      .matchEntireCell(true)
      .findAll();
    for (const cell of pending.slice(0, 25)) {
      notify_(
        sheet,
        cell.getRow(),
        sheet.getRange(cell.getRow(), 2, 1, 6).getDisplayValues()[0],
      );
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  const { secret, id, values } = JSON.parse(e.postData.contents);
  if (
    !secret ||
    secret !== PropertiesService.getScriptProperties().getProperty("secret")
  )
    return ContentService.createTextOutput("{}");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = sheet_();
    const last = sheet.getLastRow();
    const first = Math.max(2, last - 99);
    const recent =
      last < 2 ? [] : sheet.getRange(first, 1, last - first + 1, 9).getValues();
    if (
      !recent.some(
        (row) => row[8] === id && Date.now() - row[0].getTime() < 600000,
      )
    ) {
      sheet.appendRow([
        new Date(),
        ...values.map((v) => "'" + v),
        "Pending",
        id,
      ]);
      SpreadsheetApp.flush();
      notify_(sheet, last + 1, values);
      SpreadsheetApp.flush();
    }
    return ContentService.createTextOutput(
      JSON.stringify({ saved: true }),
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
