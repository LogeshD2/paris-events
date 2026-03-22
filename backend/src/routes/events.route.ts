import { Router } from 'express'
import { getEvents } from '../controller/events.controller'                                                                              

const router = Router()

router.get('/', getEvents)

export default router