
# Chatbot Deployment Instructions

## 1. Deploy Cloudflare Worker

1. Go to [Cloudflare Workers](https://workers.cloudflare.com/)
2. Create a new Worker
3. Copy the code from `src/cloudflare-worker/chatbot-proxy.js`
4. Replace the Worker's default code with this code
5. Add environment variable:
   - Variable name: `OPENROUTER_API_KEY`
   - Value: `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`
6. Deploy the Worker
7. Copy the Worker URL (e.g., `https://your-worker-subdomain.your-account.workers.dev`)

## 2. Update Frontend Configuration

1. Open `src/components/SecureChatbot.tsx`
2. Find the line: `const WORKER_URL = 'https://your-worker-subdomain.your-account.workers.dev';`
3. Replace with your actual Worker URL

## 3. Test the Chatbot

1. Deploy your site to Cloudflare Pages
2. Visit your site and click the chat button in the bottom-right corner
3. Send a test message to verify the chatbot responds

## Security Notes

- The API key is securely stored as a Cloudflare Worker environment variable
- It's never exposed to the frontend
- CORS is properly configured for your domain
- All API calls are proxied through your Worker

## Troubleshooting

- Check Worker logs in the Cloudflare dashboard if messages fail
- Ensure the Worker URL is correctly set in the frontend
- Verify the API key is properly set in Worker environment variables
