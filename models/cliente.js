const { db } = require('../db/connection');

module.exports = {
  create: (cliente, cb) => {
    const { nome, telefone } = cliente;
    db.run('INSERT INTO clientes (nome, telefone) VALUES (?, ?)', [nome, telefone ?? null], function (err) {
      cb(err, { id: this?.lastID, nome, telefone: telefone ?? null });
    });
  },
  findAll: (cb) => db.all('SELECT * FROM clientes', [], cb),
  findById: (id, cb) => db.get('SELECT * FROM clientes WHERE id = ?', [id], cb),
  update: (id, cliente, cb) => {
    const { nome, telefone } = cliente;
    db.run('UPDATE clientes SET nome = ?, telefone = ? WHERE id = ?', [nome, telefone ?? null, id], function (err) {
      cb(err, { changes: this?.changes });
    });
  },
  remove: (id, cb) => db.run('DELETE FROM clientes WHERE id = ?', [id], function (err) {
    cb(err, { changes: this?.changes });
  })
};