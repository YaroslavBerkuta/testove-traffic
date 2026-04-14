import { RequestHandler } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { API_KEY, CORS_ORIGIN, BACKEND_URL, AUTH_URL } from "../config";

export const corsMiddleware: RequestHandler = (req, res, next) => {
  res.header("Access-Control-Allow-Origin", CORS_ORIGIN);
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization, x-api-key");
  res.header("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }

  next();
};

export const apiKeyMiddleware: RequestHandler = (req, res, next) => {
  const key = req.header("x-api-key");

  if (!key || key !== API_KEY) {
    res.status(401).json({ message: "Invalid API key" });
    return;
  }

  next();
};

export const proxyMiddleware = () =>
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    pathRewrite: { "^/api": "" },
  });

export const authProxyMiddleware = () =>
  createProxyMiddleware({
    target: AUTH_URL,
    changeOrigin: true,
    pathRewrite: { "^/api": "" },
  });
