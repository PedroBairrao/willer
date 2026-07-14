import cors from "cors"
import express from "express"
import { prisma } from "../src/lib/prisma.ts"

const PORT = 3000
const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/alunos", async(req, res) =>{
    try{
    const alunos = await prisma.aluno.findMany()
    res.json(alunos)
    }catch(error){
        res.status(500).json({erro: "erro ao buscar alunos"})
    }
})

app.get("/api/disciplinas", async(req, res) =>{
    try{
    const disciplinas = await prisma.disciplina.findMany()
    res.json(disciplinas)
    }catch(error){
        res.status(500).json({erro: "erro ao buscar disciplinas"})
    }
})

app.post("/api/alunos", async (req, res) =>{
    try{
    const {nome} = req.body;
    const novoAluno = await prisma.aluno.create({
        data:{
            nome
        }
    })
    return res.status(201).json(novoAluno)
}catch{
    return res.status(400).json({erro: "erro ao cadastrar alunos"})
}
})

app.post("/api/disciplinas", async (req, res) =>{
    try{
    const {nome, cargaHoraria} = req.body;
    const novaDisciplina = await prisma.disciplina.create({
        data:{
            nome,
            cargaHoraria
        }
    })
    return res.status(201).json(novaDisciplina)
}catch{
    return res.status(400).json({erro: "erro ao cadastrar disciplina"})
}
})


app.listen(PORT, () =>{
    console.log("app ta fumando")
})