const express = require("express");
const app = express();

const bookRoutes = require("./routes/book.routes");
const borrowerRoutes = require("./routes/borrower.routes");

app.use(express.json());

app.use("/books", bookRoutes);
app.use("/borrowers", borrowerRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
