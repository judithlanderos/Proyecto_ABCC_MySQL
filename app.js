require('dotenv').config();
const db = require('./db');
const http = require('http');
const server = http.createServer();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const flash = require('express-flash');

const app= express();
app.use(session({secret:'secret', resave:false, saveUnitialized:false}));
app.use(flash());
app.use('/public', express.static(__dirname + '/public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const port= process.env.PORT || 3000;

app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

app.use('/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.use('js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));


//RENDERIZADO DE VISTAS

app.get('/', (req, res)=> {
    let message = req.flash('message');
    res.render('index', {data:message});
} );

app.get('/altas', (req, res)=>{
      let message = req.flash('message');
    res.render('altas', {data: message});
});

app.get('/cambios', (req, res)=>{
    res.render('cambios');
});

app.get('/consultas', (req, res)=>{
    res.render('consultas');
});
app.get('/detalle', (req, res) => {
    res.render('detalle');
});
const alumno_rutas = require('./routes/alumnos_routes');
app.use('/alumnos', alumno_rutas);

app.listen(port, function(){
    console.log('Servidor escuchando en puerto 3000');
});

