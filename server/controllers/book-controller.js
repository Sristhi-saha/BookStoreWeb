const book = require('../models/model');

const getAllBooks = async(req,res)=>{
    try{
        const allUser = await book.find({});
        res.json(allUser);
    }catch(e){
        console.log(e);
    }
}

const getSingleBook = async (req,res)=>{
    try{
        const getcurrentbookid = req.params.id;
        const getId = await book.findById(getcurrentbookid);
        if(getId){
            return res.status(202).json({
                success:true,
                data:getId
            })
        }
    }catch(e){
        return res.json({
            status:false,
            data:e
        })
    }
}

const updatedBook = async(req,res)=>{
    try{
        const bookformat = req.body;
        const getid = req.params.id;
        const updatedBooks = await book.findByIdAndUpdate(getid,bookformat,{
            status:true
        })
        if(!updatedBooks){
            res.status(401).json({
                success:false,
                message:"Book is not found with this id"
            });
        }
        res.status(200).json({
            success:true,
            data:updatedBooks

        }); 
    }catch(e){
        return res.json({
            success:401,
            data:e
        })
    }
}

const deleteBook = async(req,res)=>{
    try{
        const getid = req.params.id;
        const deletebook = await book.findByIdAndDelete(getid) 
        if(!deletebook){
            res.status(404).json({
                success:false,
                message:"Book is not found with this id"
            })

            }else{  
                res.status(200).json({
                success:true,
                data:deletebook
            })}
    }catch(e){
        res.status(400).json({
            success:false,
            message:e.message
        })
    }
}

const createdBook = async(req,res)=>{
    try{
        const newbookfromdata = req.body;
        const newlyCreatedBook = await book.create(newbookfromdata);
        if(newlyCreatedBook){
            res.status(200).json({
                success:true,
                data:'successfully created '
            })
        }

    }catch(e){
        return res.josn({
            success:false,
            message:'something went wrong'
        })
    }
}

const recentlyadd = async (req,res)=>{
    try{
       const books = await book.find()
      .sort({ createdAt: -1 ,updatedAt: -1})
      .limit(4);

    res.json({
      success: true,
      data: books
    });
        
    }catch(e){
      return res.json({
        success:false,
        message:e.message
      })
    }
}

module.exports = {getAllBooks,getSingleBook,updatedBook,deleteBook,createdBook,recentlyadd};