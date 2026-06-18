const express = require("express");
const dotenv = require("dotenv");
const app = express();
const http = require("http");
const cors = require("cors");
dotenv.config();

app.use(cors());
const server = http.createServer(app);

const {Server} = require("socket.io");
const io = new Server(server,{
    cors : {
        origin : "http://localhost:5173",
        methods : ["GET", "POST"]
    }
});

io.on("connection",(socket) => {
    console.log(`User Connected using ${socket.id}`);

    socket.on("join_room", (data) => {
        socket.join(data);
        console.log(`User with id: ${socket.id} joined the room: ${data}`)
    })

    socket.on("send_msg", (data) => {
        console.log("Message Sent:", data);
        socket.to(data.room).emit("receive_msg",data);
    })

    socket.on("disconnect", () => {
        console.log(`User Disconnected using ${socket.id}`);
    })
})


server.listen(process.env.PORT,()=>{
    console.log(`Server Started Running on Port ${process.env.PORT}`)
})