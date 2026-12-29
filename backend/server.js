const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 5000

// Enable CORS for cross-origin frontend requests
app.use(cors())

// Parse incoming JSON request bodies
app.use(express.json())

// Root health-check route
app.get('/', (req, res) => {
  res.send('Borewell Backend Server is Running!')
})

app.listen(PORT, () => {
  console.log(`Borewell Backend Server running on http://localhost:${PORT}`)
})
