require("dotenv").config();
const mongoose = require("mongoose");

async function dbconnection() {
  try {
    const uri = `mongodb+srv://${process.env.USER}:${process.env.PASSWORD}@${process.env.CLUSTER}.uefuixc.mongodb.net/${process.env.DB}?retryWrites=true&w=majority&appName=${process.env.CLUSTER}`;
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Conectado correctamente a MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error.message);
    throw error;
  }
}

module.exports = { dbconnection };