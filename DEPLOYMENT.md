# ──────────────────────────────────────────
# VERCEL (frontend) — vercel.json
# Place this in /frontend/vercel.json
# ──────────────────────────────────────────
# {
#   "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
#   "env": { "VITE_API_URL": "https://your-backend.onrender.com/api" }
# }

# ──────────────────────────────────────────
# RENDER (backend) — render.yaml
# Place in root of repo
# ──────────────────────────────────────────
# services:
#   - type: web
#     name: ctrlf-backend
#     env: node
#     buildCommand: cd backend && npm install
#     startCommand: cd backend && npm start
#     envVars:
#       - key: MONGODB_URI
#         sync: false
#       - key: JWT_SECRET
#         sync: false
#       - key: FRONTEND_URL
#         value: https://your-app.vercel.app

# ──────────────────────────────────────────
# DEPLOYMENT STEPS
# ──────────────────────────────────────────

FRONTEND DEPLOY (Vercel):
1. Push code to GitHub
2. Import repo at vercel.com
3. Set root directory: frontend
4. Add env var: VITE_API_URL = https://your-backend.onrender.com/api
5. Deploy

BACKEND DEPLOY (Render):
1. Create new Web Service at render.com
2. Connect GitHub repo
3. Build command: cd backend && npm install
4. Start command: cd backend && node src/app.js
5. Add all env vars from .env.example
6. Deploy

MONGODB ATLAS:
1. Create free cluster at mongodb.com/atlas
2. Add IP 0.0.0.0/0 to network access (for Render)
3. Copy connection string → MONGODB_URI

AFFILIATE APPROVALS NEEDED:
- Amazon Associates India: https://affiliate-program.amazon.in
- Flipkart Affiliate:      https://affiliate.flipkart.com
- Snapdeal Affiliate:      https://affiliate.snapdeal.com
