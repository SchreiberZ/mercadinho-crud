const { db } = require('../db/connection');

module.exports = {
  create: (produto, cb) => {
    const { nome, preco, estoque } = produto;
    db.run('INSERT INTO produtos (nome, preco, estoque) VALUES (?, ?, ?)', [nome, preco, estoque ?? 0], function (err) {
      cb(err, { id: this?.lastID, nome, preco, estoque: estoque ?? 0 });
    });
  },
  findAll: (cb) => db.all('SELECT * FROM produtos', [], cb),
  findById: (id, cb) => db.get('SELECT * FROM produtos WHERE id = ?', [id], cb),
  update: (id, produto, cb) => {
    const { nome, preco, estoque } = produto;
    db.run('UPDATE produtos SET nome = ?, preco = ?, estoque = ? WHERE id = ?', [nome, preco, estoque, id], function (err) {
      cb(err, { changes: this?.changes });
    });
  },
  remove: (id, cb) => db.run('DELETE FROM produtos WHERE id = ?', [id], function (err) {
    cb(err, { changes: this?.changes });
  })
};