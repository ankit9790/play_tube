import dotenv from "dotenv";

import connectDB from "./db/db.js";

dotenv.config();

connectDB()
  .then(() => {
    app.on("error", (error) => {
      console.log("|ERR", error);
      throw error;
    });

    app.listion(process.env.PORT || 8000, () => {
      console.log(`Server is running at port: ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("Mongo db connection failed !!", err);
  });
