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
  next({
    code: 404,
    message: "Resource Not Found",
    status: " NOT_FOUND",
  })
})

// Error Handling Middleware
app.use((error, req, res, next) => {
  let code = error.code || 500;
  let detail = error.detail || null;
  let msg = error.message || "Internal Server Error";
  let status = error.status || "SERVER_ERROR"

  res.status(code).json({
    error: detail,
    message: msg,
    status: status,
    options: null
  })
})

module.exports = app