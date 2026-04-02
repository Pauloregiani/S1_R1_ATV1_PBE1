import pool from "../database/connection.js"

async function getAllProducts() {
    const [rows] = await pool.query('SELECT * FROM Produtos');
    console.log(rows)
    return rows;
}

async function createProduct(produto) {
    console.log(produto)
const { 
    nome, 
    descricao, 
    preco, 
    quantidade_estoque, 
    status, 
    destaque, 
    marca, 
    modelo, 
    garantia_meses
} = produto;

const [result] = await pool.query (`INSERT INTO produtos (
    nome, descricao, preco, quantidade_estoque, status, destaque, marca, modelo, garantia_meses
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
    [
        nome, 
        descricao, 
        preco, 
        quantidade_estoque, 
        status, 
        destaque, 
        marca, 
        modelo, 
        garantia_meses
    ]
)

console.log("RESULTADO: ", result)

return result.insertId;
}

async function updatdProduct(id, produto) {
    const { 
    nome, 
    decricao, 
    preco, 
    quantidade_estoque, 
    status, 
    destaque, 
    marca, 
    modelo, 
    garantia_meses
} = produto;

const [result] = await pool.query(`UPDATE produtos SET 
    nome = ?, 
    decricao = ?, 
    preco = ?, 
    quantidade_estoque = ?, 
    status = ?, 
    destaque = ?, 
    marca = ?, 
    modelo = ?, 
    garantia_meses = ?
    WHERE id = ?
    `, [
    nome, 
    decricao, 
    preco, 
    quantidade_estoque, 
    status, 
    destaque, 
    marca, 
    modelo, 
    garantia_meses,
    id
    ])

return result.affectedRows;
}

async function deleteProduct(id) {
    const [result] = await pool.query(`DELETE FROM produtos WHERE id = ?`, [id])

return result.affectedRows;
}

export default {getAllProducts, createProduct, updatdProduct, deleteProduct}
