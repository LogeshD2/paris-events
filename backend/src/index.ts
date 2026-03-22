import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import eventsRouter from './routes/events.route'                                                                                           

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

app.use(cors())

app.use(express.json())

app.use('/events', eventsRouter)

app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
})

export default app;