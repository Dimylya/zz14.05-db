import express from'express'
import { db, Users } from './models.js'

const app = express()

app.use(express.urlencoded())

app.set('view engine', 'ejs')

app.get('/users', async (req, res) =>{

    const users = await Users.findAll();
    res.render('users/index', {users})
})

app.post('/users', async (req, res) => {
    const { fio, phone } = req.body;
    if (fio && phone) await Users.create({fio, phone});
    res.redirect('/users')
})

db.sync().then(()=>{
    // Users.create({fio: 'Nikita Krytoi', phone: '88005553535'})
    app.listen (3000, console.log('Сервер запущен, порт: 3000'));
})

