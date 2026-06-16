const express = require("express")
const urlRoutes = require("./routes/urlRoutes")

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
  res.send("URL Shortener Running")
})

app.use("/", urlRoutes)

module.exports = app
