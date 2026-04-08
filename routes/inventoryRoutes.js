import express from 'express'
import { addItem,getAllItem,getSingleItem,updateItem,deleteItem } from '../controllers/inventoryController.js'
const router = express.Router()
import validateInventory from '../middleware/validation.js'

router.post('/',validateInventory,addItem)
router.get('/',getAllItem)
router.get('/:id',getSingleItem)
router.put('/:id',validateInventory,updateItem)
router.delete('/:id',deleteItem)

export default router