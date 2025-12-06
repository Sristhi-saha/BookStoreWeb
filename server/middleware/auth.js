const jwt = require('jsonwebtoken');

const auth = (req,res,next) =>{
    const authHeader = req.headers['authorization'];
    console.log(authHeader);
    console.log('auth',authHeader);
    const token = authHeader && authHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({
            success:false,
            message:"Access denied . no token received"
        })
    }

    //decode
    try{
        const decodeTokenInfo = jwt.verify(token,process.env.JWT_SECRET_KEY);
        console.log(decodeTokenInfo);
        res.userInfo = decodeTokenInfo;
        next();
    }catch(e){
        return res.status(500).json({
            success: false,
            message: e.message
        })
    }
}

module.exports = auth;