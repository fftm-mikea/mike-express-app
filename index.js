const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('<h1>Hello Wauwatosa, once again, we say, it is so good to see YOUSE!</h1>')
})

const PORT = 8080

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})