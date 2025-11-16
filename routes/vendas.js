const express = require('express');
const router = express.Router();
const Venda = require('../models/venda');
const ItemVenda = require('../models/itemVenda');
const { db } = require('../db/connection');

router.post('/', (req, res) => {
  const { data, cliente_id, itens } = req.body;
  if (!Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({ erro: 'Itens da venda são obrigatórios' });
  }

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');
    Venda.create({ data, cliente_id }, (err, venda) => {
      if (err) {
        db.run('ROLLBACK');
        return res.status(400).json({ erro: err.message });
      }
      ItemVenda.createMany(venda.id, itens, (err2) => {
        if (err2) {
          db.run('ROLLBACK');
          return res.status(400).json({ erro: err2.message });
        }
        db.run('COMMIT');
        res.status(201).json({ venda_id: venda.id });
      });
    });
  });
});

router.get('/', (req, res) => {
  Venda.findAll((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  Venda.findById(req.params.id, (err, venda) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!venda) return res.status(404).json({ erro: 'Venda não encontrada' });
    ItemVenda.findByVenda(venda.id, (err2, itens) => {
      if (err2) return res.status(500).json({ erro: err2.message });
      const total = itens.reduce((sum, it) => sum + it.quantidade * it.preco_unitario, 0);
      res.json({ ...venda, itens, total });
    });
  });
});

router.delete('/:id', (req, res) => {
  Venda.remove(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!result.changes) return res.status(404).json({ erro: 'Venda não encontrada' });
    res.json({ mensagem: 'Venda removida' });
  });
});

module.exports = router;