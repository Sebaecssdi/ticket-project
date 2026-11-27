import express from 'express';
import type { Response, Request} from 'express'; 

const app = express();
const port: number = 3000;

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok'
    });
});

app.listen(port, () => {
    console.log("Abrio el server jej");
});