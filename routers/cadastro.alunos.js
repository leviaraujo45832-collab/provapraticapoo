import Router from "express";
import bcrypt from "bcrypt";
import { conn } from "../database/conf.db.js";

const cadastRout = Router();

cadastRout.post("/cadastroAluno", (req, res) => {
    const { nome, dataNascimento, telefone, cpf, senha } = req.body;

    bcrypt.hash(senha, 10, (err, senhaHash) => {
        if(err){
            console.log("Erro ao criptografar senha: ", err);
            return res.status(500).json({erro: err.message});
        }
        conn.query("INSERT INTO cadastroaluno (nome, dataNascimento, telefone, cpf, senha) VALUES (?, ?, ?, ?, ?)", [nome, dataNascimento, telefone, cpf, senhaHash], (err, result) => {
            if(err){
                console.log("Erro ao inserir dados: ", err);
                return;
            } else{
                res.json({message:`Usuário ${nome} inserido com sucesso!`});
            }
    })
})
})



cadastRout.get("/consultarAluno", (req, res) => {

    const idCadastroaluno = req.query.idCadastroaluno;

    conn.query("SELECT * FROM cadastroaluno WHERE idCadastroaluno = ?",[idCadastroaluno],(err, result) => {

            if (err) {
                return res.json({
                    erro: "Erro ao consultar aluno."
                });
            }

            if (result.length > 0) {
                res.json(result[0]);
            } else {
                res.json({
                    mensagem: "Aluno não encontrado."
                });
            }

        }
    );

});




cadastRout.put("/atualizarCadastro", (req, res) => {
    const {nome, dataNascimento, telefone, cpf, senha, ididCadastroaluno} = req.body;

    conn.query(`update cadastroaluno set nome = ?, dataNascimento = ?, telefone = ?, cpf = ?, senha = ? where idCadastroaluno=${idCadastroaluno}`, [nome, dataNascimento, telefone, cpf, senha], (err,result)=>{

        res.json({
     
            Edição:`produto com id ${idCadastroaluno} atualizado com sucesso!`
        })
    })
})

cadastRout.delete("/deletarCadastro", (req, res) => {
    const {idCadastroaluno} = req.body;

    conn.query(`delete from cadastroaluno where idCadastroaluno=${idCadastroaluno}`, (err,result)=>{
        if(err){
            return res.json(err.message);
        }
        res.json({
            Deletado:`produto ${result.name} deletado com sucesso!`
    })
  })
});

export {cadastRout};
