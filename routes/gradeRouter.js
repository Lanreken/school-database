const express = require("express");
const { addGrade, getAllGrades, getAllGradesByStudent } = require("../controller/gradeController");

const router = express.Router();

router.post("/add-grade/:id", addGrade);
router.get("/grades", getAllGrades);
router.get("/grades/:id", getAllGradesByStudent);


module.exports = router;
