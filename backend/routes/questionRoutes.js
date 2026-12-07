import express from "express";
import Question from "../models/Question.js";
import { QUESTION_SUBJECTS } from "../services/questionBank.js";

const questionRoutes = express.Router();

questionRoutes.get("/", async (_req, res) => {
  return res.json({ subjects: QUESTION_SUBJECTS });
});

questionRoutes.get("/:subject", async (req, res) => {
  const subject = QUESTION_SUBJECTS.find(
    (item) => item.toLowerCase() === req.params.subject.toLowerCase()
  );
  if (!subject) {
    return res.status(404).json({ message: "Question subject nahi mila." });
  }

  try {
    const questions = await Question.find({ subject }).sort({ number: 1 }).lean();
    return res.json({
      subject,
      questions: questions.map((question, index) => ({
        ...question,
        number: index + 1,
        id: String(question._id),
      })),
    });
  } catch (error) {
    console.error("[Question Bank Fetch Error]:", error.message);
    return res.status(500).json({ message: "Question bank load nahi ho saka." });
  }
});

export default questionRoutes;
