require("dotenv").config();
const express = require("express");
const { createServer } = require("http");
const { Server: socketServer } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new socketServer(server);

app.use(express.static("public"));


const Users = {};

io.on("connection", (socket) => {
    console.log("user connected", socket.id);

    socket.on("message:new", (data) => {
        io.emit("message:new", {
            ...data, username: Users[socket.id]
        })
    })
    socket.on("username:set", (data) => {
        Users[data.socketId] = data.username;
    })
})

const port = process.env.PORT || 5001

server.listen(port, () => {
    console.log("Server is running on port",`${port}`);
})





// sun ek project banate hai 
// chat app ko banate hai phele tu apna yeh complete karle normal backend likh fir uske baaad proper ek chat app banate hai yehi tk jitna sir nai banavaya hai bas utna mtlb ki ui aacha kardenge lkin logic wagera sab same aur hum isse full stack react use karenge koi ni problem ayegi no doubt ui mai koi nai gpt karenge kuch karenge ellkin banate hai aur usse fir apna deploy karte hai badiya frontend backend both lekin usse phele tujhe yeh joh sir karva rahe hai voh ache sai aana chhaiye toh usse karle phele 

//this is my server side


// so what happend was ki maine data bheja from client mtlb client emit kar raha tha aur server listen so server ke paas data aah gaya ab ussi data ko server nai vapas sai bhej dia ksiko client ko aisa kyu kyuki ab mai iss data ko joh client sai server ke paas aya hai usse hum frontend par dikhadenge 