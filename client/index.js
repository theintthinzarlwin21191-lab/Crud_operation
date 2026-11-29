const socket=io("http://localhost:3000");

socket.on("connet",(response)=>{
    console.log(response);
})

socket.on("message",(data)=>{
    console.log(data)

     socket.emit("messsage","Hello there! I am Nerio")
})