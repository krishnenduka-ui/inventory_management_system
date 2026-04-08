import express from 'express'
import inventoryRouter from './routes/inventoryRoutes.js'
import errorHandler from './middleware/errorhandler.js'

const app = express()
app.use(express.json())
app.use('/inventory',inventoryRouter)
app.use(errorHandler)
const port = 5000

app.listen(port, () => {
    console.log(`server started on port ${port}`)
})