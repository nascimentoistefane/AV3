
const db = require("../server/db")


exports.listarFuncionarios = () => {
    return new Promise((resolve,reject) =>{
        db.query("SELECT * FROM funcionario", (err, result) => {
            if(err) reject(err)
                else resolve(result)
        })
    })
}

exports.cadastrarFuncionarios = (funcionario) => {
    return new Promise((resolve,reject) =>{
        const { nome, cpf, funcao} = funcionario

        db.query(
            "INSERT INTO funcionario (nome, cpf, funcao) VALUES (?,?,?)",
            [nome, cpf, funcao],
            (err, result) => {
                if(err) reject(err)
                else resolve(result)
            }
        )

    })
}