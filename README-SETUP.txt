NEXORA AI UPGRADE PACKAGE

Includes:
- public/index.html: Nexora AI Assistant + Business Studio interface
- src/index.js: secure server-side AI endpoint using Cloudflare Workers AI
- wrangler.jsonc: Worker configuration with AI and static-assets bindings

IMPORTANT
This is a new Worker project package, not a static-only website ZIP. The current old ZIP had only index.html and a chat.js note file, so it could display template-based demo content but could not call a real AI model.

CLOUDFLARE SETUP
1. Extract this ZIP on a computer or use a project deployment workflow that supports Wrangler configuration. Do not upload only public/index.html as static assets, because that will not install the server-side AI endpoint.
2. Deploy this project as a Cloudflare Worker using Wrangler (`npx wrangler deploy`) after authenticating to the Cloudflare account. The `wrangler.jsonc` config creates the Workers AI binding named AI and static asset binding named ASSETS.
3. In Cloudflare Workers & Pages, open the deployed Worker and confirm Settings > Bindings shows Workers AI with variable name AI. If it is missing, add the Workers AI binding named AI and redeploy.
4. Open the Worker URL and test the AI Assistant and Business Studio tabs.

AI USAGE
This uses Cloudflare Workers AI model @cf/google/gemma-4-26b-a4b-it. Cloudflare currently lists a free daily allocation of 10,000 Neurons on Workers Free; usage limits can stop requests after the allowance is exhausted. Check current Cloudflare pricing before relying on it for a public service.

SECURITY
No provider API key is stored in the browser. The AI request is sent to the Worker endpoint. Avoid collecting sensitive personal information from visitors. Add proper abuse protection and privacy disclosures before opening the service to the public.
