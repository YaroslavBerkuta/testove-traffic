import "dotenv/config";
import express from "express";
import {
  corsMiddleware,
  proxyMiddleware,
  authProxyMiddleware,
  apiKeyMiddleware,
} from "./middleware";

const app = express();
const PORT = 3002;

const backendProxy = proxyMiddleware();
const authProxy = authProxyMiddleware();

app.use(corsMiddleware);

app.use("/api", apiKeyMiddleware, (req, res, next) => {
  if (req.path.startsWith("/auth")) {
    return authProxy(req, res, next);
  }
  return backendProxy(req, res, next);
});

app.listen(PORT, () => {
  console.log(`API запущен на http://localhost:${PORT}`);
});
