const express = require('express');
const router = express.Router();
const Produto = require('../models/produto');

router.post('/', (req, res) => {
  Produto.create(req.body, (err, produto) => {
    if (err) return res.status(400).json({ erro: err.message });
    res.status(201).json(produto);
  });
});

router.get('/', (req, res) => {
  Produto.findAll((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  Produto.findById(req.params.id, (err, row) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!row) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.json(row);
  });
});

router.put('/:id', (req, res) => {
  Produto.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(400).json({ erro: err.message });
    if (!result.changes) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.json({ mensagem: 'Produto atualizado' });
  });
});

router.delete('/:id', (req, res) => {
  Produto.remove(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!result.changes) return res.status(404).json({ erro: 'Produto não encontrado' });
    res.json({ mensagem: 'Produto removido' });
  });
});

module.exports = router;