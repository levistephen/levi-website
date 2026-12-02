# Set up your private lead dashboard (about 10 minutes, free)

Your website sends anonymous visit and click counts to a Google Sheet that only you own.
`dashboard.html` reads that sheet with a secret key that only you know.

## 1. Create the Google Sheet
1. Go to sheets.google.com and create a blank sheet. Name it "Website leads".
2. Click **Extensions → Apps Script**.
3. Delete anything in the editor, then paste everything from `tracking/Code.gs`.
4. On the first line, change `CHANGE-ME-to-a-long-password` to your own secret key (at least 12 letters and numbers). Don't use your Google password.
5. Click **Save**.

## 2. Publish it as a web app
1. Click **Deploy → New deployment**. Click the gear icon and choose **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**. (This lets your website send counts in. Reading the numbers still needs your secret key.)
3. Click **Deploy**, then **Authorize access** and allow it with your Google account.
4. Copy the **Web app URL** (it ends in `/exec`).

## 3. Connect your website
1. Open `config.js` and paste the URL between the quotes: `endpoint: "https://script.google.com/macros/s/.../exec"`
2. Upload `config.js` to GitHub again (replace the old one).

## 4. Open your dashboard
- Go to `https://yourdomain.com/dashboard.html` (bookmark it on your phone).
- Enter your secret key once. It's remembered on that device only.

## What you'll see
- Visitors, page views, checks finished, **leads** (WhatsApp taps) and your lead rate, with the change against the earlier part of the period
- A day-by-day chart and table for 7, 30 or 90 days (copy as CSV for Excel)
- Which source brings leads (ig, tiktok, clinic…), which button they tapped, which checks people finish
- Your latest leads with date and time, so you can match them to your WhatsApp chats

## Good to know
- Tag every link you share with `?src=`, e.g. `yourdomain.com/?src=ig`, or sources show up as "direct".
- A "lead" means someone tapped WhatsApp. Some won't press send, so compare with your actual chats.
- If you ever change Code.gs, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
- Your raw data is in the "events" tab of the sheet if you ever want to dig in.
