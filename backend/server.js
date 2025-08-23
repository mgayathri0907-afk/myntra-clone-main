const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userrouter = require("./routes/Userroutes");
const categoryrouter = require("./routes/Categoryroutes");
const productrouter = require("./routes/Productroutes");
const bagrouter = require("./routes/Bagroutes");
const wishlistrouter = require("./routes/Wishlistroutes");
const orderrouter = require("./routes/OrderRoutes");
dotenv.config();
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Myntra backend in working");
});
app.use("/user", userrouter);
app.use("/category", categoryrouter);
app.use("/bag", bagrouter);
app.use("/wishlist", wishlistrouter);
app.use("/order", orderrouter);


mongoose
  .connect(process.env.MONGO_URI,
  ).then(() => {
    console.log("Mongodb connected");
  })
  .catch((err) => console.log(err));

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
