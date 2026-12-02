import Router from "express";
import { conn } from "../database/conf.db.js";


const notasRout = Router();

notasRout.post("/inserirNotas", (req, res) => {
    const {nota1, nota2, nota3} = req.body;
    const media = (nota1 + nota2 + nota3) / 3;

    conn.query("INSERT INTO notas (nota1, nota2, nota3) VALUES (?, ?, ?)", [nota1, nota2, nota3], (err, result) => {
        if(err){
            console.log("Erro ao inserir dados: ", err);
            return;
        } if(media >= 7){
        res.json({message:`Dados inseridos com sucesso e aluno aprovado com média ${media}`});
    } else{
        res.json({message:`Dados inseridos com sucesso e aluno reprovado com média ${media}`});
    }
    });
});

notasRout.get("/consultarNotas", (req, res) => {

    const idNota = req.query.idNota;

    conn.query("SELECT * FROM Nota WHERE idNota = ?",[idNota],(err, result) => {

            if (err) {
                return res.json({
                    erro: "Erro ao consultar Nota."
                });
            }

            if (result.length > 0) {
                res.json(result[0]);
            } else {
                res.json({
                    mensagem: "Nota não encontrada."
                });
            }

        }
    );

});

notasRout.put("/atualizarNotas", (req, res) => {
    const {novaNt1, novaNt2, novaNt3, idNota} = req.body;

    conn.query(`update notas set nota1 = ?, nota2 = ?, nota3 = ? where idNota=${idNota}`, [novaNt1, novaNt2, novaNt3], (err,result)=>{

        res.json({
                    Edição:`produto com id ${idNota} atualizado com sucesso!`
        })
    })
})

notasRout.delete("/deletarNotas", (req, res) => {
    const {idNota} = req.body;

    conn.query(`delete from notas where idNota=${idNota}`, (err,result)=>{
        if(err){
            return res.json(err.message);
        }
        res.json({
            Deletado:`produto ${result.name} deletado com sucesso!`
    })
  })
});

export {notasRout};
