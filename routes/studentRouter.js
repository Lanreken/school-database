const express = require("express");
const { createStudent, getAStudent, getAllStudent, updateStudent, deleteAStudent, deleteAllStudent } = require("../controller/studentController");

const router = express.Router();

router.post("/student", createStudent);
router.get("/student/:id", getAStudent);
router.get("/students", getAllStudent);
router.put("/update-student/:id", updateStudent);
router.delete("/delete-student/:id", deleteAStudent);
router.delete("/delete-students", deleteAllStudent);

module.exports = router;
