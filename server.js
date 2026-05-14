// Servidor

const fs = require('fs')
const path = require('path')
const express = require('express')

const app = express()
const PORT = 3000
const BASEDADOS = path.join(__dirname, 'dados.txt')

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})

app.get('/api/produtos', async (requisicao, resposta) => {
    try {
        const produtos = await lerBancoDeDados()
        requisicao.json(produtos)
    } catch (erro){
        console.error('Deu ruim: ' + erro)
        resposta.status(500).send ("Não foi possível obter os dados do banco")
    }
})

async function lerBancoDeDados () {
    const dados = (await fs.promises.readFile(BASEDADOS, "utf-8")).trim().split(/\r?\n/)
    const produtos = []
    dados.forEach(linha => {
        produtos.push(new produtos(linha))
    })
    
    return produtos
}