import { connectToDatabase } from './db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const db = await connectToDatabase();
      const [rows] = await db.execute('SELECT * FROM products');
      res.status(200).json(rows);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error al obtener los productos' });
    }
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
}
