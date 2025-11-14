import { connectToDatabase } from '../db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const db = await connectToDatabase();
      const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Producto no encontrado' });
      }

      res.status(200).json(rows[0]);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error al obtener el producto' });
    }
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
}
