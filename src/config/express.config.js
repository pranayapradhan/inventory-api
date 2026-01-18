const express = require("express")
const router = require("./router.config")

const app = express()

//parser
app.use(express.json({
  limit: "10mb"
}));
app.use(express.urlencoded())

app.use('/api/v1/',router)

// 404 router
app.use((req, res, next) => {
  res.status(404).json({
    error: null,
    message: "Resource Not Found",
    status: " NOT_FOUND",
    options: null
  })
})

module.exports = app