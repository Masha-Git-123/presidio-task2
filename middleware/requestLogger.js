const logger=require("./loggerMiddleware");
const requestlogger=(req,res,next)=>{
    res.on("finish",()=>{
        logger.info(
            `${req.method} ${req.originalUrl} ${res.statusCode}`
        );
    });
    next();
};
module.exports=requestlogger;