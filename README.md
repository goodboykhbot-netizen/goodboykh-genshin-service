# GOODBOYKH GENSHIN SERVICE — Netlify deployment

## Important token security
A Telegram bot token was pasted into a chat. Treat that token as compromised:
1. Open Telegram and chat with @BotFather.
2. Use `/revoke` and select @Goodboykhbot.
3. Generate a replacement token.
4. Do not put the replacement token in `index.html`, GitHub, or this README.
5. Add it only as a Netlify environment variable.

## Files
- `index.html` — customer order page and local browser dashboard.
- `netlify/functions/order.js` — server-side Telegram notification function.
- `netlify.toml` — tells Netlify where the site and function are.

## Deploy
1. Put all files in one project folder, preserving `netlify/functions/order.js`.
2. Upload the folder to a Git repository and connect that repository to Netlify, or use Netlify's supported manual deploy workflow for a project that includes Functions.
3. In Netlify, open **Site configuration → Environment variables** (wording may vary).
4. Add:
   - `TELEGRAM_BOT_TOKEN` = your newly rotated BotFather token
   - `TELEGRAM_CHAT_ID` = your Telegram chat ID
5. Make sure the variables are available to Functions. Redeploy after adding/changing them.
6. Open the deployed website and submit a test order.

## Start the bot chat
Open @Goodboykhbot in Telegram and press **Start**. The bot must be able to message the target chat. For a private bot-to-user chat, the user normally needs to start the bot first.

## What this version does / does not do
- The browser saves orders in that browser's localStorage.
- Netlify Function sends the order details to your Telegram bot.
- Service name and price are validated server-side; the browser cannot set an arbitrary price for the Telegram message.
- This does NOT create a shared database. The Dashboard is still local to each browser and is not a private owner-only dashboard. A shared dashboard needs a database plus owner authentication.
- The Telegram endpoint sends only UID, server, Telegram username, selected service, payment method, order ID and optional note. It never asks for HoYoverse passwords or verification codes.
- A Telegram username format check cannot prove that a username exists or belongs to the customer.

## Test checklist
1. Open the bot chat and press Start.
2. Deploy the site and confirm both environment variables are set.
3. Place a test order on the deployed HTTPS site.
4. Check the page status message and Telegram chat.
5. If it fails, check Netlify → Functions → `order` logs. Never share the bot token in screenshots or support messages.
