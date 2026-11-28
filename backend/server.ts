import express from 'express';
import type { Response, Request} from 'express'; 

const app = express();
const port: number = 3000;

app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok'
    });
});

app.get('/tickets', (req: Request, res: Response) => {
    res.status(200).json([{
        title: 'Ticket 1',
        description: 'Descripcion de ticket 1'
    }]);
});

app.post('/tickets', (req: Request, res: Response) => {
    const {title, description} = req.body;
    const newTicket = {
        title: title,
        description: description
    };
    return res.status(200).json(
        newTicket
    );
});

app.listen(port, () => {
    console.log("Abrio el server jej");
});