import { config as dotenvConfig } from "dotenv";
dotenvConfig();
import app from "./src/app.js";
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is listening to port no. :${PORT}`);
});
//# sourceMappingURL=server.js.map