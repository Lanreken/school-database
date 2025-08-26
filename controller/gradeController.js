const Grade = require("../models/grade");
const Student = require("../models/students");

exports.addGrade = async (req, res) => {
  try {
    const { id: studentId } = req.params;
    const { week, punctuality, assignment, classwork, personal_defence, attendance } = req.body;
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    // const studentHasBeenGradedForTheWeek = await Grade.findOne({ where: { week: week } });
    // console.log(studentHasBeenGradedForTheWeek);

    // console.log(week);

    // if (studentHasBeenGradedForTheWeek) {
    //   return res.status(400).json({
    //     message: `Student has been graded for the week:${week}`,
    //     data: studentHasBeenGradedForTheWeek,
    //   });
    //   console.log(studentHasBeenGradedForTheWeek);
    // } else if (error) {
    //   return res.status(404).json({
    //     error: error.message,
    //   });
    // }
    const total = (punctuality + assignment + classwork + personal_defence + attendance) % 100;

    const grade = await Grade.create({
      week,
      punctuality,
      assignment,
      classwork,
      personal_defence,
      attendance,
      total: `${total}%`,
      studentId: student.id,
    });
    res.status(201).json({
      message: "Grade added successfully",
      data: grade,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
    console.log(error.message);
  }
};

exports.getAllGrades = async (req, res) => {
  try {
    const grades = await Grade.findAll();
    res.status(200).json({
      message: "All Grades",
      data: grades,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
    console.log(error.message);
  }
};

exports.getAllGradesByStudent = async (req, res) => {
  try {
    const { id: studentId } = req.params;
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    const grades = await Grade.findAll({
      where: { studentId: studentId },
      attributes: ["week", "punctuality", "assignment", "classwork", "personal_defence", "attendance", "total"],
      include: [{ model: Student, as: "student" }],
    });
    res.status(200).json({
      message: `All Grades for ${student.fullName} available and the total is ${grades.length}`,
      data: grades,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
    console.log(error.message);
  }
};
