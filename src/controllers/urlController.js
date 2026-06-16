const shortenerService = require("../services/shortenerService")

async function shortenUrl(req, res) {
  try {
    const originalUrl = req.body.url

    const shortCode =
      await shortenerService.createShortUrl(originalUrl)

    res.json({
      shortCode: shortCode
    })

  } catch (error) {
    console.log(error.message)

    res.status(500).json({
      error: "Internal Server Error"
    })
  }
}

async function redirectUrl(req, res) {
  try {
    const code = req.params.code

    const result =
      await shortenerService.getOriginalUrl(code)

    if (result.length === 0) {
      return res.status(404).send("Short URL not found")
    }

    await shortenerService.incrementClicks(code)

    res.redirect(result[0].original_url)

  } catch (error) {
    console.log(error.message)

    res.status(500).send("Internal Server Error")
  }
}

module.exports = {
  shortenUrl,
  redirectUrl
}
