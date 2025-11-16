const { db } = require('../db/connection');

module.exports = {
  create: (venda, cb) => {
    const { data, cliente_id } = venda;
    db.run('INSERT INTO vendas (data, cliente_id) VALUES (?, ?)', [data, cliente_id ?? null], function (err) {
      cb(err, { id: this?.lastID, data, cliente_id: cliente_id ?? null });
    });
  },
  findAll: (cb) => db.all(
    `SELECT v.*, c.nome AS cliente_nome
     FROM vendas v
     LEFT JOIN clientes c ON c.id = v.cliente_id
     ORDER BY v.id DESC`, [], cb),
  findById: (id, cb) => db.get(
    `SELECT v.*, c.nome AS cliente_nome
     FROM vendas v
     LEFT JOIN clientes c ON c.id = v.cliente_id
     WHERE v.id = ?`, [id], cb),
  remove: (id, cb) => db.run('DELETE FROM vendas WHERE id = ?', [id], function (err) {
    cb(err, { changes: this?.changes });
  })
};