const pool = require("./db/db")

async function test() {
  try {
    const result = await pool.query("SELECT NOW()")
    console.log(result.rows)
  } catch (error) {
    console.log(error.message)
  }
}

test()
