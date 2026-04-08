const validateInventory = (req,res,next)=>{
    const {name,category,quantity} = req.body
    if(!name || !category || !quantity){
        return res.status(400).send('name,category,quantity are required')
    }
    next()
}

export default validateInventory