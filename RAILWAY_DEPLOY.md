# Deploy Travelu Bot to Railway

## Prerequisites
1. Create a Railway account at https://railway.app
2. Install Railway CLI: `npm install -g @railway/cli`
3. Login: `railway login`

## Deploy Steps

### 1. Initialize Railway project
```bash
cd apps/bot
railway init
```

### 2. Set environment variables
```bash
railway variables set TELEGRAM_BOT_TOKEN=your_bot_token_here
```

### 3. Deploy
```bash
railway up
```

### 4. Check logs
```bash
railway logs
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| TELEGRAM_BOT_TOKEN | Yes | Token from @BotFather |
| WHATSAPP_TOKEN | No | WhatsApp Business API token |

## Getting a Telegram Bot Token

1. Open Telegram and search for `@BotFather`
2. Send `/newbot`
3. Choose a name for your bot
4. Choose a username (must end in `bot`)
5. Copy the token provided

## Cost

Railway free tier includes:
- $5 credit/month
- 500 MB RAM
- 1 GB disk
- Enough for this bot!
