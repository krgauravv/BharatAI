import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";



const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());
app.use("/api", chatRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working fine!");
});


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");

  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  } 
};

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});

// // app.post("/test", async (req, res) => {
//   try {
//     const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
//       },
//       body: JSON.stringify({
//         model: "openai/gpt-3.5-turbo",
//         messages: [
//           {
//             role: "user",
//             content: req.body.message
//           },
//         ],
//       }),
//     });

//     const data = await response.json();
//     //console.log(data);

//     res.send(data.choices[0].message.content);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });
