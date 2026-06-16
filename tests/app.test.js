const request = require("supertest")
const app = require("../src/app")

describe("URL Shortener API", () => {

  test("GET / should return status 200", async () => {

    const response = await request(app).get("/")

    expect(response.statusCode).toBe(200)

    expect(response.text).toBe("URL Shortener Running")

  })

})
