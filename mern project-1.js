const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

app.get("/", (req, res) => {
  res.send("TalentSync API Running");
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
npm run dev
npx create-vite@latest client --template react

cd client

npm install

npm install axios socket.io-client react-router-dom

import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {

  useEffect(() => {

    socket.on("receiveMessage", (data) => {
      console.log(data);
    });

  }, []);

  const sendMessage = () => {

    socket.emit("sendMessage", {
      sender: "Candidate",
      message: "Hello Recruiter"
    });

  };

  return (
    <div>
      <h1>TalentSync</h1>

      <button onClick={sendMessage}>
        Send Message
      </button>
    </div>
  );
}

export default App;
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=talentsyncsecret

const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("MongoDB Connected");
};

module.exports = connectDB;

npm install -D tailwindcss
npx tailwindcss init -p

<div className="bg-blue-500 text-white p-4">
  TalentSync Dashboard
</div>

cd server
npm run dev
cd client
npm run dev
Frontend: http://localhost:8080

Backend: http://localhost:8080
