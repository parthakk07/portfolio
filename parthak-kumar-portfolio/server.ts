import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const CANONICAL = "https://portfolio-parthak.vercel.app";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Render keeps serving this app. Send people and crawlers to the Vercel URL
  // so Google has one address. Skip the redirect for a bare health check that
  // sends no Accept: text/html, so a platform probe can still get 200.
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    const accept = String(req.headers.accept || "");
    if (host.includes("onrender.com") && accept.includes("text/html")) {
      const target = CANONICAL + (req.originalUrl === "/" ? "/" : req.originalUrl);
      return res.redirect(301, target);
    }
    next();
  });

  // Vite development server middleware setup
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fullstack server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
