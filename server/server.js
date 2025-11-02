import express from "express";
import cors from "cors";
const app = express();

const PORT = process.env.PORT || 4001;

import crud from "./routes/crud.js";

// Middleware

app.use(express.json());
app.use(cors());

//

app.use("/crud", crud);

//

app.listen(PORT, () => {
  console.log(`Listening on PORT: ${PORT}`);
});
