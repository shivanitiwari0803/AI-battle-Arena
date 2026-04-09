import { config as dotenvConfig } from "dotenv";
dotenvConfig();
const env = {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || "",
    MISTRAL_API_KEY: process.env.MISTRAL_API_KEY || "",
    COHERE_API_KEY: process.env.COHERE_API_KEY || "",
};
export default env;
//# sourceMappingURL=config.js.map