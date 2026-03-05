const express = require("express")
const fs = require("fs")

const app = express()

const port = 3000

app.use(express.static("public"))

app.get("/api", (req, res) => {

    const log = `API called at ${new Date()}\n`

    fs.appendFileSync("logs.txt", log)

    res.json({
        message: "API working"
    })

})

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})