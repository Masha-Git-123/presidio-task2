const db=require("../config/db");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const logger =require("../middleware/loggerMiddleware");
exports.register=async(req , res)=>{
    try{
        const{name,email,password,role}=req.body;
        const userRole=role||"user";
        if(!name||!email||!password){
            return res.status(400).json({
                message:"all fields required"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);

        const sql= "INSERT INTO users(name,email,password,role) VALUES (?,?,?,?)";
        db.query(
            sql,
            [name,email,hashedPassword,userRole],
            (err,result)=>{
                if(err){
                    if(err.code==="ER_DUP_ENTRY"){  //ERROR Duplicate Entry
                        return res.status(400).json({
                            message:"Email already exists"
                        });
                    }
                    console.log("MYsql ERRor:",err);
                    return res.status(500).json({
                        message:"Database Error"
                    });
                }
                res.status(201).json({
                    message:"User Registered Successfully"
                });
            }
        );
    }
     catch(error){
        res.satus(500).json({
            message:error.message
        })
     }
    
};

exports.login=(req,res)=>{
    const{email,password}=req.body;
    if(!email||!password){
        return res.status(400).json({
            message:"Email and Password required"
        });
    }
    const sql="SELECT * FROM users WHERE email=?";

    db.query(sql,[email],async(err,results)=>{
        if(err){
            return res.status(500).json({
                message:err.message
            });
        }
        if(results.length==0){
            return res.status(401).json({
                message:"Invalid Email"
            });
        }
        const user=results[0];
        const bcrypt=require("bcrypt");
        const match= await bcrypt.compare(
            password,
            user.password
        );
        if(!match){
            return res.status(401).json({
                message:"INvalid password"
            });
        }

        const token=jwt.sign(
            {
                id:user.id,
                email:user.email,
                role:user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );
       res.status(200).json({
        message:"Login successful",
        token
       });

    });
    logger.info(
`User Login Success: ${email}`
);
logger.error(
`Login Failed: ${email}`
);
};
