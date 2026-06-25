const studentModel =
require("../models/studentModel");

exports.getStudents=(req,res)=>{

    studentModel.getStudents(
        (err,result)=>{

            res.json(result);

        }
    );

};

exports.addStudent=(req,res)=>{

    studentModel.addStudent(
        req.body,
        ()=>{

            res.json({
                message:"Student Added"
            });

        }
    );

};

exports.deleteStudent=(req,res)=>{

    studentModel.deleteStudent(
        req.params.id,
        ()=>{

            res.json({
                message:"Deleted"
            });

        }
    );

};

exports.updateStudent=(req,res)=>{

    studentModel.updateStudent(
        req.params.id,
        req.body,
        ()=>{

            res.json({
                message:"Updated"
            });

        }
    );

};