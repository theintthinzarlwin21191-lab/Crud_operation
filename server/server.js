const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
    }
});

let crudData = [];

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    
    socket.emit("crudData", crudData);


    socket.on("data", (data) => {
        crudData.push({
            ...data,
            id: Date.now()
        });

        io.emit("crudData", crudData);
    });


    socket.on("editData", (response) => {

        let currentIndex = crudData.findIndex(
            (data) => data.id === response.id
        );

        if (currentIndex !== -1) {
            crudData[currentIndex] = {
                ...crudData[currentIndex],
                ...response
            };
        }

        io.emit("crudData", crudData);
    });

    socket.on("deleteData", (id) => {

        crudData = crudData.filter(
            (data) => data.id !== id
        );

        io.emit("crudData", crudData);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });

});

httpServer.listen(3000, () => {
    console.log("Server is running!");
});