const db=require("../config/db");
exports.getAllUsers=(req,res)=>{
    db.query(
        "SELECT * FROM users",
        (err,result)=>{
            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }
            res.json(result);
        }
    );
};

exports.getAllTodos=(req,res)=>{
    db.query(
        "SELECT * FROM todos",
        (err,result)=>{
            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }
            res.json(result);
        }
    );
};