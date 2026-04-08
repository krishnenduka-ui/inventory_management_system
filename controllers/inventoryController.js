import inventory from "../models/inventoryModel.js"


//Add item
export const addItem = (req,res,next)=>{
    try{
        const { name, category, quantity } = req.body

        if(!name || !category || !quantity){
            return res.json({error:"All fields are required"})
        }
        const newInventory = {
            id: inventory.length+1,
            name,
            category,
            quantity
        }
        inventory.push(newInventory)
        res.status(201).json({success:true,data:newInventory,message:"Item added"})
    }catch(err){
        next(err)
    }

}


//Get all items
export const getAllItem = (req,res,next) =>{
    try{
        let result = [...inventory]
        const { category, minQty, search } = req.query;

    if (category) {
      result = result.filter(item => item.category === category);
    }

    if (minQty) {
      result = result.filter(item => item.quantity >= Number(minQty));
    }

    if (search) {
      result = result.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }
    res.json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (err) {
    next(err);
  }
    
}
 
//Get single item
export const getSingleItem = (req,res,next) =>{
    try{
        const id = parseInt(req.params.id)
        const item = inventory.find((invent) => invent.id === id)
        if(!item){
            return res.status(404).json({ message: "Item not found" })
        }

        res.json( {success:true,data:item})
    }catch(err){
        next(err)
    }
}


//Update item
export const updateItem = (req,res,next) =>{
    try{
        const  id = parseInt(req.params.id)
        const {name,category,quantity} = req.body
    
        const index = inventory.findIndex((invent) => invent.id === id)
        if(index === -1){
            return res.status(404).json({message:"Item not found"})
        }
        inventory[index] = {id,name,category,quantity}

        res.json({success:true, message:"Item updated"})
    }catch(err){
        next(err)
    }
}


//Delete item
export const deleteItem = (req,res,next) =>{
    try{
        const id =parseInt(req.params.id)
    
        const index = inventory.findIndex((invent) => invent.id === id)
        if(index === -1){
            return res.status(404).json({message:"Item not found"})
        }

        inventory.splice(index,1)

        res.json({success:true,message:"Item deleted"})
    }catch (err) {
    next(err)
  }

}