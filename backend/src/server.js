import express from "express";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();
const host = process.env.APP_HOST || "localhost";
const port = process.env.APP_PORT || 7700;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("host", host);
app.set("port", port);


app.use((req, res, next) => {
  res.append("Access-Control-Allow-Origin", "*");
  res.append("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
  res.append("Access-Control-Allow-Headers", "*");
  next();
});

//routes
import employeeApi from "./modules/routes/employee.route.js";

app.use("/api/employees", employeeApi);

app.get("/", (req, res) => {
  res.send("Express + JavaScript Server");
});


app.listen(app.get("port"), () => {
  console.log(
    "Server started at %s : %d",
    app.get("host"),
    app.get("port")
  );
});

export default app;
