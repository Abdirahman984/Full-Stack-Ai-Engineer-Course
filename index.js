import express from 'express'
const app = express();

app.get('/', (req, res) => {
    res.json("its working")
})


app.listen(3000, () => {
    console.log('✅ server is running http//localhost/:3000')
})