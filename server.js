const mysql = require('mysql2/promise')

const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database:'Estacionamento',
    password:''
})

async function obterVeiculos(){
    const sql = 'SELECT * FROM veiculos'
    const [rows, fields] = await connection.execute(sql)
    return rows;
}

async function incluirVeiculo(placa, modelo, tipo, cor){
    const sql = 'INSERT INTO veiculos (placa, modelo, tipo, cor) VALUES (?,?,?,?)';
    const [result] = await connection.execute(sql, [placa, modelo, tipo, cor])

    return result;
}

module.exports = {
    obterVeiculos, 
    incluirVeiculo
}