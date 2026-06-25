const db = require("../config/db");

function getStudents(callback) {

    db.query(
        "SELECT * FROM students",
        callback
    );

}

function addStudent(student, callback) {

    db.query(
        `
        INSERT INTO students
        (first_name,last_name,email,phone,course)
        VALUES(?,?,?,?,?)
        `,
        [
            student.first_name,
            student.last_name,
            student.email,
            student.phone,
            student.course
        ],
        callback
    );

}

function deleteStudent(id, callback) {

    db.query(
        "DELETE FROM students WHERE id=?",
        [id],
        callback
    );

}

function updateStudent(id, student, callback) {

    db.query(
        `
        UPDATE students
        SET
        first_name=?,
        last_name=?,
        email=?,
        phone=?,
        course=?
        WHERE id=?
        `,
        [
            student.first_name,
            student.last_name,
            student.email,
            student.phone,
            student.course,
            id
        ],
        callback
    );

}

module.exports = {
    getStudents,
    addStudent,
    deleteStudent,
    updateStudent
};