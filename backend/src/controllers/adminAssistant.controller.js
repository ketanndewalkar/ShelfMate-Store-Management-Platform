import { z } from "zod";
import { answerAdminQuery } from "../services/adminAssistant.service.js";

const assistantQuerySchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Please enter a question")
    .max(500, "Question must be under 500 characters"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1500),
      })
    )
    .max(12)
    .optional(),
});

export const askAdminAssistant = async (req, res) => {
  try {
    const parsed = assistantQuerySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0]?.message || "Invalid query",
      });
    }

    const { message, history } = parsed.data;
    const result = await answerAdminQuery(message, history);

    return res.status(200).json(result);
  } catch (error) {
    console.error("Admin assistant error:", error);
    return res.status(500).json({
      message: "Unable to process assistant request",
    });
  }
};
