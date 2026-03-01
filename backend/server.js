import express, {urlencoded} from 'express';
import db from "./config/db.js";
import cors from "cors";
const app = express();
app.use(urlencoded({ extended: true }));
app.use(cors())















const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});


