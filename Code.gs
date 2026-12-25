/**
 * Google Apps Script backend for the GitHub Pages construction form.
 * 1. Create a Google Sheet.
 * 2. Extensions > Apps Script.
 * 3. Replace the editor contents with this code and Save.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Copy the Web app URL ending in /exec into index.html CONFIG.GOOGLE_SCRIPT_URL.
 */
const SHEET_NAME = "Client Submissions";

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    const headers = [
      "Submitted At","Client Name","Contact Number","Email","Date","Site Location",
      "Project Type","Floors","Built-up Area (sq. ft.)","Cement","Dandi / Rebar",
      "Sanitary","Electric Wire","Electric Switch","Other Civil Works","Doors",
      "Windows / Extras","Wooden Window Floors","uPVC Window Floors","Furniture",
      "Furniture Quantities","Railing","Elevation","Compound Wall","Parking Shed",
      "Main Gate","Parking Area Flooring","False Ceiling Areas","False Ceiling Material",
      "Flooring / Wall Finishing","Additional Notes","Raw Submission JSON"
    ];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.setFrozenRows(1);
      sheet.getRange(1,1,1,headers.length).setFontWeight("bold").setBackground("#17324f").setFontColor("#ffffff");
    }
    const d = payload;
    const furnitureQty = d.furnitureQuantities || {};
    const row = [
      d.submittedAt || new Date().toISOString(), d.clientName || "", d.phone || "",
      d.email || "", d.date || "", d.location || "", d.projectType || "",
      d.floors || "", d.area || "", d.cement || "", d.steel || "",
      join_(d.sanitary), d.wire || "", d.switch || "", join_(d.civilOther),
      join_(d.doors), join_(d.windows), join_(d.woodFloors), join_(d.upvcFloors),
      join_(d.furniture), Object.keys(furnitureQty).map(k => k + ": " + furnitureQty[k]).join("; "),
      d.railing || "", d.elevation || "", d.compoundWall || "", d.parkingShed || "",
      d.mainGate || "", d.parkingFloor || "", join_(d.ceilingAreas),
      d.ceilingMaterial || "", join_(d.finishing), d.remarks || "", JSON.stringify(d)
    ];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
function join_(v) {
  return Array.isArray(v) ? v.join(", ") : (v || "");
}
