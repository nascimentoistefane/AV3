const express = require("express")
const router = express.Router()
const repository = require("../repository/funcionarioRepository")

router.get("/funcionarios", async(req,res) =>{
    const dados = await repository.listarFuncionarios()
    res.json(dados)
})

router.post("/funcionarios", async(req,res)=>{
    const resultado = await repository.cadastrarFuncionarios(req.body)
    res.json(resultado)
})

module.exports = router