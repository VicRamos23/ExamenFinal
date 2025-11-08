import { pool } from './mysql.js';

const TABLE = 'vehiculo_11';

export const Vehiculo11Model = {
  async findAll() {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE} ORDER BY ID_VEHICULO_11 DESC`);
    return rows;
  },
  async findById(id) {
    const [rows] = await pool.query(`SELECT * FROM ${TABLE} WHERE ID_VEHICULO_11 = ?`, [id]);
    return rows[0] || null;
  },
  async create({ marca, modelo, precio, cantidad }) {
    const [result] = await pool.query(
      `INSERT INTO ${TABLE} (MARCA_11, MODELO_11, PRECIO_11, CANTIDAD_11)
       VALUES (?, ?, ?, ?)`,
      [marca, modelo, precio, cantidad]
    );
    return { id: result.insertId };
  },
  async update(id, { marca, modelo, precio, cantidad }) {
    const [result] = await pool.query(
      `UPDATE ${TABLE}
       SET MARCA_11=?, MODELO_11=?, PRECIO_11=?, CANTIDAD_11=?
       WHERE ID_VEHICULO_11=?`,
      [marca, modelo, precio, cantidad, id]
    );
    return result.affectedRows > 0;
  },
  async remove(id) {
    const [result] = await pool.query(
      `DELETE FROM ${TABLE} WHERE ID_VEHICULO_11=?`,
      [id]
    );
    return result.affectedRows > 0;
  }
};
