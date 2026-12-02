import Router from "express";
import { conn } from "../database/conf.db.js";


const turmaRout = Router();

turmaRout.post("/turmas", (req, res) => {
    const {nome, serie} = req.body;
    conn.query("INSERT INTO turma (nome, serie) VALUES (?, ?)", [nome, serie], (err, result) => {
        if(err){
            console.log("Erro ao inserir dados: ", err);
            return;
        } else{
            res.json({message:`turma ${nome} inserida com sucesso!`});
        }
    });
});

turmaRout.get("/consultarTurma", (req, res) => {

    const idTurma = req.query.idTurma;

    conn.query("SELECT * FROM turma WHERE idTurma = ?",[idTurma],(err, result) => {

            if (err) {
                return res.json({
                    erro: "Erro ao consultar turma."
                });
            }

            if (result.length > 0) {
                res.json(result[0]);
            } else {
                res.json({
                    mensagem: "Turma não encontrada."
                });
            }

        }
    );

});

turmaRout.put("/atualizarTurma", (req, res) => {
    const {nome, serie, id} = req.body;

    conn.query(`update turma set nome = ?, serie = ? where idTurma=${idTurma}`, [nome, serie], (err,result)=>{

        res.json({
     
            Edição:`produto com idTurma ${idTurma} atualizado com sucesso!`
        })
    })
})

turmaRout.delete("/deletarTurma", (req, res) => {
    const {idTurma} = req.body;

    conn.query(`delete from turma where idTurma=${idTurma}`, (err,result)=>{
        if(err){
            return res.json(err.message);
        }
        res.json({
            Deletado:`produto ${result.name} deletado com sucesso!`
    })
  })
});

export {turmaRout};




