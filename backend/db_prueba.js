import { Client } from 'pg';
const client = new Client({
    connectionString: process.env.DATABASE_URL
});
async function probarConexion() {
    try {
        await client.connect();
        console.log('conexion hecha');
        const answer = await client.query('SELECT * FROM tickets;');
        console.log(answer.rows[0]);
    }
    catch (error) {
        console.error('error: ', error);
    }
    finally {
        await client.end();
        console.log('conexion cerrada');
    }
}
probarConexion();
//# sourceMappingURL=db_prueba.js.map