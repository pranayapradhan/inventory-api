const http = require("http")
const app = require("./src/config/express.config")

// server 
const server = http.createServer(app) 

const PORT = 9006
const HOST = "localhost"

server.listen(PORT, HOST, (err) => {
  if(!err) {
    console.log("Server is running on PORT: ", PORT)
    console.log("Press CRTL + C to discontinue server......")
  }
})