'use strict';

const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host : 'localhost',
    user : 'judith',
    password : 'judith-1',
    database : 'BD_Express_2026'
});

conexion.connect(function(err){
    if(err) 
        throw err;
    console.log('Conexion a BD con EXITO!!!');

});
module.exports = conexion;