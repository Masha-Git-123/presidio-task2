const db=require("../config/db");
const logger = require("../middleware/loggerMiddleware");

exports.createTodo=(req,res)=>{
    const{title,description,status,category,due_date}=req.body;
    const userId=req.user.id;
    const sql="INSERT INTO todos(user_id,title,description,status,category,due_date) VALUES (?,?,?,?,?,?)";
    db.query(
        sql,
        [
            userId,
            title,
            description,
            status || "PENDING",
            category || "Personal",
            due_date
        ],
        (err,result)=>{
            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }
                logger.info(
                `Todo Created by User ${userId}`
);
            res.status(201).json({
                message:"Todo Created successfully"
            });
            setImmediate(()=>{
                logger.info(
                    "Notification sent successfullly"
                );
            });
        }
    );

};
exports.getTodos=(req,res)=>{
    const userId=req.user.id;
    const page=parseInt(req.query.page) || 1;
    const limit=parseInt(req.query.limit) || 5;
    const offset=(page-1 )* limit;
    const status=req.query.status;
    const sort=req.query.sort || "created_at";
    let sql="SELECT * FROM todos WHERE user_id=?";
    let values=[userId];
    if(status){
        sql+=" AND status=?";
        values.push(status);
    }
    sql+=` ORDER BY ${sort} DESC`;
    sql+=" LIMIT ? OFFSET ?";
    values.push(limit);
    values.push(offset);
    db.query(sql,values,(err,results)=>{
        if(err){
            return res.status(500).json({
                message:err.message
            });
        }
        res.status(200).json(results);
    });
};

exports.updateTodo=(req,res)=>{
    const todoId=req.params.id;
    const userId=req.user.id;
    const{title,description,status}=req.body;
    const checkSql="SELECT * FROM todos WHERE id=?";
    db.query(
        checkSql,
        [todoId],
        (err,results)=>{
            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }
            if(results.length===0){
                return res.status(404).json({
                    message:"Todo Not Found"
                });
            }
            const todo=results[0];
            if(todo.user_id!==userId){
                return res.status(403).json({
                    message:"Forbidden"
                });
            }
            const updateSql="UPDATE todos SET title=?, description=?, status=? WHERE id=?";
            db.query(
                updateSql,
                [
                    title,
                    description,
                    status,
                    todoId
                ],
                (err)=>{
                    if(err){
                        return res.status(500).json({
                            message:err.message
                        });
                    }
                    res.status(200).json({
                        message:"Todo Updated Successfully"
                    });
                }
            );
        }
    );

};

exports.deleteTodo = (req, res) => {

    const todoId = req.params.id;
    const userId = req.user.id;

    const checkSql =
        "SELECT * FROM todos WHERE id=?";

    db.query(
        checkSql,
        [todoId],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Todo Not Found"
                });
            }

            const todo = results[0];

            if (todo.user_id !== userId) {
                return res.status(403).json({
                    message: "Forbidden"
                });
            }

            const deleteSql =
                "DELETE FROM todos WHERE id=?";

            db.query(
                deleteSql,
                [todoId],
                (err) => {

                    if (err) {
                        return res.status(500).json({
                            message: err.message
                        });
                    }
                     logger.info(
`Todo Deleted by User ${userId}`
);

                    res.status(200).json({
                        message:
                            "Todo Deleted Successfully"
                    });

                }
            );

        }
    );
    
};
// we want to complete during in this time

exports.getOverdueTodos=(req,res)=>{
    const sql=
    `SELECT * FROM todos
     WHERE user_id=?
     AND due_date < CURDATE()
     AND status!='COMPLETED'`;

     db.query(
        sql,
        [req.user.id],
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