const db = require("../database/database.js");

const getStatistics = (req, res) => {
  const totalQuery =
    "SELECT COUNT(*) AS total FROM students WHERE is_active = 1";
  const avgGpaQuery =
    "SELECT AVG(gpa) AS averageGpa FROM students WHERE is_active = 1";
  const majorQuery =
    "SELECT major, COUNT(*) AS count FROM students WHERE is_active = 1 GROUP BY major";
  const semesterQuery =
    "SELECT semester, COUNT(*) AS count FROM students WHERE is_active = 1 GROUP BY semester";

  db.get(totalQuery, [], (err, totalResult) => {
    if (err) {
      return res.status(500).json({ message: "Error getting total students" });
    }

    db.get(avgGpaQuery, [], (err, gpaResult) => {
      if (err) {
        return res.status(500).json({ message: "Error getting average GPA" });
      }

      db.all(majorQuery, [], (err, majorResult) => {
        if (err) {
          return res
            .status(500)
            .json({ message: "Error getting major distribution" });
        }

        db.all(semesterQuery, [], (err, semesterResult) => {
          if (err) {
            return res
              .status(500)
              .json({ message: "Error getting semester distribution" });
          }

          res.status(200).json({
            totalStudents: totalResult.total,
            averageGpa: gpaResult.averageGpa
              ? Number(gpaResult.averageGpa).toFixed(2)
              : "0.00",
            distributionByMajor: majorResult,
            distributionBySemester: semesterResult,
          });
        });
      });
    });
  });
};

module.exports = {
  getStatistics,
};
