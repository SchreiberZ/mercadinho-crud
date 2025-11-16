const express = require('express');
const router = express.Router();
const Cliente = require('../models/cliente');

router.post('/', (req, res) => {
  Cliente.create(req.body, (err, cliente) => {
    if (err) return res.status(400).json({ erro: err.message });
    res.status(201).json(cliente);
  });
});

router.get('/', (req, res) => {
  Cliente.findAll((err, rows) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  Cliente.findById(req.params.id, (err, row) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!row) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json(row);
  });
});

router.put('/:id', (req, res) => {
  Cliente.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(400).json({ erro: err.message });
    if (!result.changes) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json({ mensagem: 'Cliente atualizado' });
  });
});

router.delete('/:id', (req, res) => {
  Cliente.remove(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    if (!result.changes) return res.status(404).json({ erro: 'Cliente não encontrado' });
    res.json({ mensagem: 'Cliente removido' });
  });
});

module.exports = router;