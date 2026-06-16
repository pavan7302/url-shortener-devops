const { Pool } = require("pg")

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "urlshortener",
  password: "Pavan@123",
  port: 5432
})

module.exports = pool
