const express = require ('express')
const authcontroller = require('../controllers/authcontroller');
const route = express.Router()
const auth = require('../middleware/auth');
const teacherController = require('../controllers/teachercontroller');
const StudentController = require('../controllers/studentcontroller');
const studentController = require('../controllers/studentcontroller');

route.post('/login',authcontroller.login);
route.post('/register',authcontroller.register);

route.post("/add-result",auth,teacherController.addResult);
route.get("/results", auth,teacherController.allResults);

route.get('/myresult',auth,studentController.myResults);

module.exports =route