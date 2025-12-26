// import express from "express";
// import router from "./controllers/books.controller.js";

// const app = express();
// app.use(express.json());

// app.use(router);

// const PORT = 9999;
// const HOSTNAME = "192.168.20.201";

// app.listen(PORT, HOSTNAME, () => {
//   console.log(`Server running at http://${HOSTNAME}:${PORT}/`);
// });


import express from "express";
import authorRouter from "./controllers/authors.controller.js";
import bookRouter from "./controllers/books.controller.js";

const app = express();
app.use(express.json());

app.use(authorRouter);
app.use(bookRouter);

app.listen(9999, () => {
  console.log("Server running at http://localhost:9999");
});