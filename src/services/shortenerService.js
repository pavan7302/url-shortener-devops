const { nanoid } = require("nanoid")
const pool = require("../db/db")

async function createShortUrl(originalUrl) {
  const shortCode = nanoid(6)

  await pool.query(
    "INSERT INTO urls(original_url, short_code) VALUES($1,$2)",
    [originalUrl, shortCode]
  )

  return shortCode
}

async function getOriginalUrl(code) {
  const result = await pool.query(
    "SELECT * FROM urls WHERE short_code = $1",
    [code]
  )

  return result.rows
}

async function incrementClicks(code) {
  await pool.query(
    "UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1",
    [code]
  )
}

module.exports = {
  createShortUrl,
  getOriginalUrl,
  incrementClicks
}
