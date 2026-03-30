import express from "express";
import { createServer as createViteServer } from "vite";
import { WebSocketServer, WebSocket } from "ws";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // OAuth endpoints (placeholders for now)
  app.get("/api/auth/url", (req, res) => {
    const { provider } = req.query;
    // In a real app, you'd construct the OAuth URL for Slack, Salesforce, etc.
    // For now, we'll return a mock URL that redirects back to our callback
    const redirectUri = `${req.protocol}://${req.get("host")}/auth/callback?provider=${provider}`;
    res.json({ url: redirectUri });
  });

  app.get("/auth/callback", (req, res) => {
    const { provider, code } = req.query;
    // Exchange code for tokens here
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', provider: '${provider}' }, '*');
              window.close();
            } else {
              window.location.href = '/onboarding';
            }
          </script>
          <p>Authentication successful for ${provider}. This window should close automatically.</p>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // WebSocket Server for real-time sync
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    console.log("New WebSocket connection");
    
    // Simulate real-time data updates every 10 seconds
    const interval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: "DATA_UPDATE",
          timestamp: new Date().toISOString(),
          data: {
            performanceIndex: (84.2 + (Math.random() * 2 - 1)).toFixed(1),
            velocity: Math.floor(90 + Math.random() * 10),
            efficiency: Math.floor(75 + Math.random() * 10),
          }
        }));
      }
    }, 10000);

    ws.on("close", () => {
      clearInterval(interval);
      console.log("WebSocket connection closed");
    });
  });
}

startServer();
