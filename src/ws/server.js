import { WebSocket, WebSocketServer } from "ws";

// function sendJson(socket, payload) {
//     if (socket.readyState !== WebSocket.OPEN) return
//     socket.send(JSON.stringify(payload))
// }

// function broadCast (wss, payload) {
//     const message = JSON.stringify(payload);

//     for (const client of wss.clients) {
//         if (client.readyState === WebSocket.OPEN) {
//             client.send(message);
//         }
//     }
// }

function sendJson(socket, payload) {
    if (socket.readyState !== WebSocket.OPEN) return
    socket.send(JSON.stringify(payload))
}

function broadCast(wss, payload) {
    const message = JSON.stringify(payload);

    for (const client of wss.clients) {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    }
}

export function attachWebSocketServer(server) {

    const wss = new WebSocketServer({
        server,
        path: "/ws",
        maxPayload: 1024 * 1024
    })

    wss.on("connection", (socket) => {
        sendJson(socket, { type: "hello" })

        socket.on("error", (error) => {
            console.log("Server is not responding", error)
        })
        socket.on("close", () => {
            console.log("Client disconnected")
        })
    })

    function broadCastMatchCreated(match) {
        broadCast(
            wss,
            { type: "match_created", data: match }
        )
    }

    return {broadCastMatchCreated}
}