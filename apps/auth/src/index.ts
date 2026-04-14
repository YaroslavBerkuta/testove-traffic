import "dotenv/config";
import express from "express";
import router from "./routes";

const app = express();
const PORT = 3003;

app.use(express.json());

app.use(router);

app.listen(PORT, () => {
  console.log(`Auth запущен на http://localhost:${PORT}`);
});
