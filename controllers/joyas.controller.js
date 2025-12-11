import { pool } from "../db.js";

export const getJoyas = async (req, res) => {
  try {
    let { limits = 10, page = 1, order_by = "id_ASC" } = req.query;

    const [campo, direccion] = order_by.split("_");
    const offset = (page - 1) * limits;

    const query = `
      SELECT * FROM inventario
      ORDER BY ${campo} ${direccion}
      LIMIT $1 OFFSET $2
    `;

    const joyas = await pool.query(query, [limits, offset]);
    const total = await pool.query("SELECT COUNT(*) FROM inventario");

    const data = {
      total: Number(total.rows[0].count),
      page: Number(page),
      limit: Number(limits),
      results: joyas.rows.map(j => ({
        id: j.id,
        nombre: j.nombre,
        categoria: j.categoria,
        metal: j.metal,
        precio: j.precio,
        stock: j.stock,
        href: `/joyas/${j.id}`
      }))
    };

    res.json(data);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en la consulta" });
  }
};


export const filtrarJoyas = async (req, res) => {
  try {
    const { precio_min, precio_max, categoria, metal } = req.query;

    let filtros = [];
    let valores = [];
    let count = 1;

    if (precio_min) {
      filtros.push(`precio >= $${count}`);
      valores.push(precio_min);
      count++;
    }
    if (precio_max) {
      filtros.push(`precio <= $${count}`);
      valores.push(precio_max);
      count++;
    }
    if (categoria) {
      filtros.push(`categoria = $${count}`);
      valores.push(categoria);
      count++;
    }
    if (metal) {
      filtros.push(`metal = $${count}`);
      valores.push(metal);
      count++;
    }

    const where = filtros.length ? `WHERE ${filtros.join(" AND ")}` : "";

    const query = `SELECT * FROM inventario ${where}`;

    const { rows } = await pool.query(query, valores);

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en filtros" });
  }
};
