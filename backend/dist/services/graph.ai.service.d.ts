export default function (userMessage: string): Promise<{
    mistral: {
        answer: string;
    };
    cohere: {
        answer: string;
    };
    judge: {
        mistral_score: number;
        cohere_score: number;
        winner: "Mistral" | "Cohere" | "Tie";
        reason: string;
    };
}>;
//# sourceMappingURL=graph.ai.service.d.ts.map