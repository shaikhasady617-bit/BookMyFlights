
import express from "express";
import apiRoutes from "./routes/index.js";
import serverConfig from "./config/index.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',apiRoutes);

app.listen(serverConfig.envConfig.PORT, () => {
    console.log(`Server is running on port ${serverConfig.envConfig.PORT}`);
    
});



