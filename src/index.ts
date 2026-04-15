import app from "./app";
import "dotenv/config"
import { poolConnect } from "./config/dt";
const PORT = process.env.PORT || 5000 ;
async function startServer() {
  try {
    await poolConnect;
    console.log("Connected to MSSQL");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(" DB connection failed:", err);
  }
}

startServer();
app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})

