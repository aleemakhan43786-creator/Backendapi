const result = require("../models/result");

class studentController{

    //student apna result dekhega
    static async myResults (req , res){
        try{
            // // role check
            // console.log(req.user)
            if (req.user.role !== "user"){
                return res.status(403).json ({ message : "access denied"});

            }
            const results = await result.find ({
                student: req.user.userId
            });

            res.json(results);

        }catch(error){
            console.log(error)
            res.status(500).json({message: "server error", error});

        }
    }
}
module.exports = studentController;