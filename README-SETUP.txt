# Construction Requirement Form — GitHub Pages + Google Sheets + WhatsApp

## Included files
- `index.html` — client-facing responsive form, PDF report generation, Google Sheets POST, WhatsApp summary.
- `Code.gs` — Google Apps Script endpoint that writes one row per submission to your Google Sheet.

## A. Create the Google Sheet receiver
1. Sign in to the Google account where your company should receive submissions.
2. Create a blank Google Sheet, e.g. `Construction Client Submissions`.
3. In that sheet choose **Extensions → Apps Script**.
4. Replace the starter code with the full contents of `Code.gs` from this package. Save.
5. Choose **Deploy → New deployment**.
6. Select type **Web app**.
7. Set **Execute as: Me**.
8. Set **Who has access: Anyone** (otherwise clients who are not signed into your account may be blocked).
9. Click Deploy and complete Google's authorization steps.
10. Copy the Web app URL. It should end with `/exec`.

## B. Connect the form to Google Sheets and WhatsApp
1. Open `index.html` in a text editor (Notepad or VS Code).
2. Find the `const CONFIG = {` section near the beginning of the JavaScript.
3. Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with your Apps Script `/exec` URL.
4. The WhatsApp number is already set to Shastika Architect & Construction (+977 9800812234). Change it only if your company number changes.
5. Save `index.html`.

## C. Publish on GitHub Pages
1. Sign in at https://github.com and create a new **Public** repository, e.g. `construction-requirement-form`.
2. Upload `index.html` to the repository root. You may also upload `Code.gs` and this README for backup, but the website only needs `index.html`.
3. Open repository **Settings → Pages**.
4. Under Build and deployment choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your public site URL will look like `https://YOUR-USERNAME.github.io/construction-requirement-form/`.

## D. Test before sharing
1. Open the public website in a private/incognito window.
2. Submit a test client record.
3. Check that a new row appears in your Google Sheet.
4. Check that the PDF downloads.
5. WhatsApp should open with a prefilled summary. The client must press Send and manually attach the downloaded PDF if you want the PDF itself delivered in the chat.

## Important limitations / privacy
- GitHub Pages is static hosting; it is not a database.
- Google Sheets is the storage destination. The Apps Script Web App is the small receiver connecting the public form to the Sheet.
- WhatsApp links can prefill text but cannot silently send messages or attach files. The client must press Send and attach the PDF manually.
- This version's browser `no-cors` request cannot read a success/error response from Apps Script. Verify a test row in the Sheet before distributing the link.
- The optional file upload field is only a prompt; files are not uploaded to Google Drive by this version. Ask clients to send drawings separately on WhatsApp.
- Anyone with access to the public form can submit to the published Apps Script endpoint. Do not put private information in the Sheet. Consider adding CAPTCHA / spam protection if the form receives spam.
- Do not put your Google account password, API keys, or private credentials in `index.html`.
