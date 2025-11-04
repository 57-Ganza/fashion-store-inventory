const express = require('express');
const connection = require('../database/connection');
const router = express.Router();

// GET all products
router.get('/', (req, res) => {
    connection.query('SELECT * FROM products', (error, results) => {
        if (error) throw error;
        res.json(results);
    });
});

// ADD new product
router.post('/', (req, res) => {
    const { name, category, price, quantity, size } = req.body;
    const query = 'INSERT INTO products (name, category, price, quantity, size) VALUES (?, ?, ?, ?, ?)';
    
    connection.query(query, [name, category, price, quantity, size], (error, results) => {
        if (error) throw error;
        res.json({ message: 'Product added successfully!', id: results.insertId });
    });
});

// UPDATE product
router.put('/:id', (req, res) => {
    const { name, category, price, quantity, size } = req.body;
    const query = 'UPDATE products SET name=?, category=?, price=?, quantity=?, size=? WHERE id=?';
    
    connection.query(query, [name, category, price, quantity, size, req.params.id], (error) => {
        if (error) throw error;
        res.json({ message: 'Product updated successfully!' });
    });
});

// DELETE product
router.delete('/:id', (req, res) => {
    connection.query('DELETE FROM products WHERE id=?', [req.params.id], (error) => {
        if (error) throw error;
        res.json({ message: 'Product deleted successfully!' });
    });
});

module.exports = router;