import express from 'express';
import type { Response, Request} from 'express'; 
import { Client } from 'pg';

const app = express();
const port: number = 3000;
const client = new Client({
    connectionString: process.env.DATABASE_URL
});

interface ticket{
    title: string;
    description: string; 
};

const asd123: ticket[] = []

app.use(express.json());
await client.connect();

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok'
    });
});

app.get('/tickets', async (req: Request, res: Response) => {
    const answer = await client.query('SELECT * FROM tickets;');
    res.status(200).json(answer.rows);
    
});

app.post('/tickets', async (req: Request, res: Response) => {
    const {title, description} = req.body;
    const query = 'INSERT INTO tickets(title, description) VALUES($1 , $2) RETURNING id,title,description;';
    const answer = await client.query(query,[title, description]);
    return res.status(201).json(answer.rows[0]);
});

app.listen(port, () => {
    console.log("Abrio el server jej");
});