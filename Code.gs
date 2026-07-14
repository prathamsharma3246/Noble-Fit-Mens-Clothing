/* ============================================================
   NOBLE FIT — GOOGLE SHEETS BACKEND
   Paste this whole file into Extensions > Apps Script
   Matches the exact fields sent by sendToSheet() in script.js
   ============================================================ */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var formType = data.formType || 'Unknown';

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(formType);

    // Auto-create the tab with a header row the first time this formType is seen
    if (!sheet) {
      sheet = ss.insertSheet(formType);
      var headers = getHeaders(formType);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length)
           .setFontWeight('bold')
           .setBackground('#17150F')
           .setFontColor('#EDE1CC');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow(getRow(formType, data));

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you open the /exec URL directly in a browser to confirm it's live
function doGet(e) {
  return ContentService.createTextOutput('Noble Fit backend is live and listening.');
}

function getHeaders(formType) {
  if (formType === 'Order') {
    return ['Timestamp', 'Order ID', 'Name', 'Mobile', 'Address', 'Pincode', 'Order Detail', 'Total Amount'];
  }
  if (formType === 'Contact') {
    return ['Timestamp', 'Name', 'Email', 'Phone', 'Message'];
  }
  if (formType === 'Newsletter') {
    return ['Timestamp', 'Email'];
  }
  return ['Timestamp', 'Raw Data'];
}

function getRow(formType, data) {
  if (formType === 'Order') {
    return [data.timestamp, data.orderId, data.name, data.mobile, data.address, data.pincode, data.orderDetail, data.totalAmount];
  }
  if (formType === 'Contact') {
    return [data.timestamp, data.name, data.email, data.phone, data.message];
  }
  if (formType === 'Newsletter') {
    return [data.timestamp, data.email];
  }
  return [data.timestamp, JSON.stringify(data)];
}
