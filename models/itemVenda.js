const { db } = require('../db/connection');

module.exports = {
  createMany: (venda_id, itens, cb) => {
    const stmt = db.prepare('INSERT INTO itens_venda (venda_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)');
    db.serialize(() => {
      for (const it of itens) {
        stmt.run([venda_id, it.produto_id, it.quantidade, it.preco_unitario]);
      }
      stmt.finalize(cb);
    });
  },
  findByVenda: (venda_id, cb) => db.all(
    `SELECT iv.*, p.nome AS produto_nome
     FROM itens_venda iv
     JOIN produtos p ON p.id = iv.produto_id
     WHERE iv.venda_id = ?`, [venda_id], cb)
};