import { HumanMessage } from "@langchain/core/messages";
import { StateSchema, MessagesValue, ReducedValue, StateGraph, START, END, } from "@langchain/langgraph";
import { z } from "zod";
import { cohereModel, mistralModel } from "./models.service.js";
const State = new StateSchema({
    messages: MessagesValue,
    mistral_answer: new ReducedValue(z.string().default(""), {
        reducer: (current, next) => next,
    }),
    cohere_answer: new ReducedValue(z.string().default(""), {
        reducer: (current, next) => next,
    }),
    judge_result: new ReducedValue(z
        .object({
        mistral_score: z.number().default(0),
        cohere_score: z.number().default(0),
        winner: z.enum(["Mistral", "Cohere", "Tie"]).default("Tie"),
        reason: z.string().default(""),
    })
        .default({
        mistral_score: 0,
        cohere_score: 0,
        winner: "Tie",
        reason: "",
    }), {
        reducer: (current, next) => next,
    }),
});
const solutionNode = async (state) => {
    const input = state.messages?.[0]?.content;
    if (!input) {
        throw new Error("Invalid input");
    }
    const results = await Promise.allSettled([
        mistralModel.invoke(input),
        cohereModel.invoke(input),
    ]);
    const mistral_solution = results[0]?.status === "fulfilled" ? results[0].value : { content: "Error generating response" };
    const cohere_solution = results[1]?.status === "fulfilled" ? results[1].value : { content: "Error generating response" };
    return {
        mistral_answer: mistral_solution.content,
        cohere_answer: cohere_solution.content,
    };
};
const judgeNode = async (state) => {
    const { mistral_answer, cohere_answer } = state;
    const prompt = `
You are a high-level technical judge evaluating a neural battle between two AI models: Mistral and Cohere.

STRICT EVALUATION CRITERIA:
1. Accuracy: Is the answer factually correct?
2. Completeness: Does it fully answer all parts of the question?
3. Clarity: Is it easy to understand and well-structured?
4. Relevance: Is it directly answering the question without filler?

SOLUTIONS TO EVALUATE:

--- MISTRAL ANSWER ---
${mistral_answer}

--- COHERE ANSWER ---
${cohere_answer}

--- INSTRUCTIONS ---
Compare both answers explicitly. 
Explain WHY one wins by mentioning specific strengths and what the other lacked.
If both are equal, return "Tie" with justification.
Return ONLY valid JSON. No markdown.

Format:
{
  "mistral_score": number (0-10),
  "cohere_score": number (0-10),
  "winner": "Mistral" | "Cohere" | "Tie",
  "reason": "Detailed comparison emphasizing strengths/weaknesses of BOTH."
}
`;
    const response = await mistralModel.invoke(prompt);
    const cleanJSON = (text) => text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
    const safeParse = (text) => {
        try {
            const parsed = JSON.parse(cleanJSON(text));
            return {
                mistral_score: Number(parsed?.mistral_score) || 0,
                cohere_score: Number(parsed?.cohere_score) || 0,
                winner: (parsed?.winner || "Tie"),
                reason: String(parsed?.reason) || "Evaluation failed to generate specific reasoning.",
            };
        }
        catch (err) {
            return {
                mistral_score: 0,
                cohere_score: 0,
                winner: "Tie",
                reason: "Critical Error: Could not parse judge evaluation."
            };
        }
    };
    return {
        judge_result: safeParse(String(response.content)),
    };
};
const graph = new StateGraph(State)
    .addNode("solution", solutionNode)
    .addNode("judge", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge", END)
    .compile();
export default async function (userMessage) {
    const result = await graph.invoke({
        messages: [new HumanMessage(userMessage)],
    });
    const { mistral_answer, cohere_answer, judge_result } = result;
    // Strict JSON format as requested
    return {
        mistral: {
            answer: mistral_answer
        },
        cohere: {
            answer: cohere_answer
        },
        judge: judge_result
    };
}
//# sourceMappingURL=graph.ai.service.js.map