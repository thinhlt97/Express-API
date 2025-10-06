const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://luongtuanthinh101197_db_user:liverpool01@cluster0.qr52ndy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ Error:", err.message));
