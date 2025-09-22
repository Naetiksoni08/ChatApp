const socket = io();

const form = document.querySelector(".chat-input");
const msginput = document.querySelector("#message")
const messages = document.querySelector("#messages");

const usernamecontainer = document.querySelector('.container');
const chatcontainer = document.querySelector(".chat-container")
const usernameform = document.querySelector(".username-input");


chatcontainer.style.display = "none";

usernameform.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.querySelector("#username").value;
    if (username.trim() === "") alert("Username is required")

    socket.emit("username:set", {
        socketId: socket.id,
        username
    })
    usernamecontainer.style.display = "none"; // the username form
    chatcontainer.style.display = "flex"; // the full chat app 

})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = msginput.value;
    if (message.trim() === "") return;
    socket.emit("message:new", {
        socketId: socket.id,
        message: message
    });
    msginput.value = "";
})

socket.on("message:new", (data) => {
    // console.log(data);

    const messenger = socket.id === data.socketId ? "sent" : "received";

    const div = document.createElement("div");

  
    // div.innerText = `${data.username}--${data.message}`
    div.innerText = ` ${data.username} \n ${data.message}`;
    div.classList.add(messenger);
    messages.append(div);

})

// socket.on("message:joined",(data)=>{
//     const div = document.createElement("div");
//     div.classList.add("system");
//     div.innerText = `${data.username} has joined the group`;
//     messages.append(div);

//     // messages.scrollTop = messages.scrollHeight;
// })


//this is my client side 
