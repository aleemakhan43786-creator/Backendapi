const mongoose = require('mongoose');
const liveMongodb = "mongodb+srv://aleemakhan43786_db_user:ram123@cluster0.rcrx5g0.mongodb.net/aistudent?appName=Cluster0"
const localdb="mongodb://127.0.0.1:27017/aistudent"
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(liveMongodb);
        console.log("mongodb connect")



    }catch (error){
        console.log(error)
    }
}

module.exports= connectDB 