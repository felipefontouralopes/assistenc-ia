const express = require('express')
const cors = require('cors')
const sqlite3 = require('sqlite3').verbose() 
const path = require('path')

const app = express()

app.use(cors())
app.use(express.json())


const dbPath = path.join(__dirname, 'assistencia.db')
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Erro ao abrir o banco de dados:", err.message)
    } else {
        console.log("Conectado ao banco de dados SQLite com sucesso!")
    }
})  

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS sucatas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            codigo TEXT NOT NULL,
            quantidade INTEGER NOT NULL,
            origem TEXT NOT NULL,
            data TEXT NOT NULL
        )
    `)
})

app.post('/api/sucatas', (req, res) => {
    const { codigo, quantidade, origem } = req.body

    const dataAtual = new Date().toISOString().split('T')[0]

    const anoMesAtual = dataAtual.substring(0, 7) 

    const checkQuery = `
        SELECT id, quantidade FROM sucatas 
        WHERE codigo = ? AND origem = ? AND strftime('%Y-%m', data) = ?
    `

    db.get(checkQuery, [codigo, origem, anoMesAtual], (err, row) => {
        if (err) {
            console.error("Erro ao checar duplicados:", err.message)
            return res.status(500).json({ erro: "Erro ao processar no servidor." })
        }

        if (row) {
            const novaQuantidade = row.quantidade + Number(quantidade)
            const updateQuery = `UPDATE sucatas SET quantidade = ? WHERE id = ?`

            db.run(updateQuery, [novaQuantidade, row.id], function (err) {
                if (err) {
                    console.error("Erro ao atualizar quantidade:", err.message)
                    return res.status(500).json({ erro: "Erro ao atualizar dados." })
                }
                return res.status(200).json({ 
                    mensagem: 'Quantidade incrementada com sucesso!', 
                    id: row.id 
                })
            })
        } else {
            const insertQuery = `INSERT INTO sucatas (codigo, quantidade, origem, data) VALUES (?, ?, ?, ?)`
            const values = [codigo, Number(quantidade), origem, dataAtual]

            db.run(insertQuery, values, function (err) {
                if (err) {
                    console.error("Erro ao inserir dados:", err.message)
                    return res.status(500).json({ erro: "Erro ao salvar no banco." })
                }
                return res.status(201).json({ 
                    mensagem: 'Salvo com sucesso!', 
                    id: this.lastID 
                })
            })
        }
    })
})

app.get('/api/sucatas', (req, res) => {
    const query = `SELECT * FROM sucatas`

    db.all(query, [], (err, rows) => {
        if (err) {
            console.error("Erro ao buscar dados:", err.message)
            return res.status(500).json({ erro: "Erro ao buscar do servidor." })
        }
        res.status(200).json(rows)
    })
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`O servidor está rodando na porta ${PORT}`)
})