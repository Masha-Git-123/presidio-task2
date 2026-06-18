const adminMiddleware=(req,res,next)=>{

    if(req.user.role!=="admin"){

        return res.status(403).json({
            message:"Admin Access Only"
        });
    }
     console.log(req.user);
    next();
};

module.exports=adminMiddleware;