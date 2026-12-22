# Activate Next Step IIT inquiries

1. Sign into the Google account that should own the private sheet. Open [a new Apps Script project](https://script.google.com/home/projects/create). Replace the default Code.gs with the supplied script. Check the recipient on line 1. Save.
2. Choose setup in the function menu and click Run once. Review and approve the requested access. This creates a private spreadsheet named “Next Step IIT — Student inquiries” in Drive and an hourly trigger for pending notifications.
3. In Project Settings, find Script Properties and copy the value of secret privately. Keep the sheet private and leave its first tab and columns in place.
4. Choose Deploy → New deployment → Web app. Run as yourself and allow Anyone so the website server can submit without a Google login. Deploy and copy the URL ending in /exec. The script checks the shared secret before writing.
5. In the Vercel project under Settings → Environment Variables, add INQUIRY_URL for the /exec URL and INQUIRY_SECRET for the secret. Use production scope. Never put these values in client code, chat or Git.
6. Deploy the updated repository including api/inquiry.js to Vercel. Uploading dist alone will omit the server function. Redeploy after changing variables. Before opening to public traffic, configure rate limiting for POST /api/inquiry to protect email quotas.
7. Submit a test with your own contact details on the deployed site. Confirm one row appears and the email arrives. Pending means the row was saved and the hourly trigger will retry email. Sent means Google accepted the message. WhatsApp opens only when the visitor chooses it.

If Google does not offer anonymous access, this endpoint cannot be called by the server as configured. Do not make the spreadsheet public. For script changes update the existing deployment to a new version.

[Google web app deployment](https://developers.google.com/apps-script/guides/web) · [Vercel environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables)
