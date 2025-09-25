const mysql = require('mysql2/promise');

const connection = mysql.createPool({
    host:'localhost',
    user:'root',
    database:'estacionamento',
    password:''
})

async function obterVeiculos()
{
    const sql = 'select * from veiculos';
    const [fields, row] = await connection.execute(sql);

    console.log(fields)
    console.log(row)

    return rows;
}

async function incluirveiculos(placa, modelo, cor, tipo)
{
    const sql = 'insert into veiculos(placa, modelo, cor, tipo, ) values (?,?,?,?)';
    const [result] = await connection.execute(sql, [placa, modelo, cor, tipo])
    return result;
}
 

module.exports = {
    obterVeiculos,
    incluirveiculos
    
    }
