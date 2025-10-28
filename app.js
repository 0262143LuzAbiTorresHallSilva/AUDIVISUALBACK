import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
const PORT = process.edn.PORT || 5000;

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended: true}));


app.post('/api/audiovisual/', (req, res) => {
    console.log("entro a la ruta home actualiazada")
  const products = [
    {name:"camara profesional", id: "1"},
    {name:"camara semi- profesional", id: "2"},
  ]
   res.json({
   "productos": products});
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)

})
