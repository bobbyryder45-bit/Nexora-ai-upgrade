NEXORA AI - RESTORED CHAT + BUSINESS STUDIO

This package restores the full Nexora interface: a chat-style AI Assistant and a Business Studio. It is NOT a static-only demo. The browser calls /api/chat, and the Worker calls Cloudflare Workers AI on the server. No API key is placed in the website.

IMPORTANT: Preparing this ZIP does not publish it automatically. The deployed Cloudflare Worker must run src/index.js and have a Workers AI binding named AI plus the static assets directory public/.

PROJECT CONTENTS
- public/index.html: Nexora AI Assistant + Business Studio interface
- src/index.js: secure server-side AI endpoint
- wrangler.jsonc: Worker configuration, AI binding, and static asset binding

DEPLOYMENT (Wrangler / command line)
1. Extract this ZIP. Open a terminal in the extracted Nexora_AI_Restored folder.
2. Install Node.js if it is not already installed.
3. Run: npm install --save-dev wrangler
4. Run: npx wrangler login
5. Run: npx wrangler deploy
6. Follow the browser sign-in/confirmation prompts. Wrangler will publish the Worker and its public/ assets.
7. Open the workers.dev URL printed after deployment. Test the AI Assistant and Business Studio.

CLOUDFLARE DASHBOARD CHECK
After deployment, open the Worker in Cloudflare Dashboard and confirm Settings > Bindings includes Workers AI with variable name AI. The wrangler.jsonc file declares this binding; if the deployed Worker does not show it, add the binding and redeploy.

MODEL
Uses Cloudflare Workers AI model: @cf/google/gemma-4-26b-a4b-it. Availability, usage limits, and pricing are controlled by Cloudflare and may change. Check Cloudflare's current Workers AI pricing/limits before making the site public.

SAFETY & PRIVACY
Do not put passwords, API tokens, or private customer information in chat. Add rate limiting/abuse protection and a privacy notice before inviting the public. AI output can be inaccurate; review it before use.

TROUBLESHOOTING
- If the page opens but chat says the AI binding is missing, check the AI binding name is exactly AI and redeploy.
- If the AI service is busy, unavailable, or usage-limited, wait and try again later.
- If you upload only public/index.html as a static site, chat will not work because the server endpoint in src/index.js will not be deployed.
