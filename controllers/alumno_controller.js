'use strict';

const Alumno = require('../models/alumno');

//----- Crear nuevo alumno -----
exports.create = function(req, res){
    if(req.body.constructor === Object && Object.keys(req.body).length === 0){
        return res.status(400).send({error: true, message: 'Falta informacion'});
    }

    const a = {
        NumControl : req.body.num_control,  
        Nombre     : req.body.nombre,
        PrimerAp   : req.body.primer_ap,   
        SegundoAp  : req.body.segundo_ap,   
        FechaNac   : req.body.fecha_nac,   
        Semestre   : req.body.semestre,
        Carrera    : req.body.carrera
    };

    const alumno = new Alumno(a);

    Alumno.create(alumno, function(err, alumno){
        if(err){
            console.log("error al guardar:", err);
            if(err.code === 'ER_DUP_ENTRY'){
            req.flash('message', ' El Número de Control ' + req.body.num_control + ' ya está registrado.');
            return res.redirect('/altas');
        }
        return res.status(500).send(err);
    }
        req.flash('message', 'Alumno AGREGADO con EXITO!');
        return res.redirect('/');
    });
};

//----- Eliminar un alumno -----
exports.delete = function(req, res){
    Alumno.delete(req.params.id, function(err){
        if(err){
            return res.status(500).send(err);  
        }
        req.flash('message', 'Alumno ELIMINADO con EXITO!');
        return res.redirect('/');
    });
};

//----- Modificar alumno -----
exports.update = function(req, res){
    const a = {
        NumControl : req.body.num_control,  
        Nombre     : req.body.nombre,
        PrimerAp   : req.body.primer_ap,    
        SegundoAp  : req.body.segundo_ap,   
        FechaNac   : req.body.fecha_nac,    
        Semestre   : req.body.semestre,
        Carrera    : req.body.carrera
    };

    Alumno.update(req.params.id, new Alumno(a), function(err, alumno){
        if(err){
            return res.status(500).send(err);  
        }
        req.flash('message', 'Alumno ACTUALIZADO Correctamente!');
        return res.redirect('/');
    });
};

//----- Mostrar TODOS los alumnos -----
exports.findAll = function(req, res){
    Alumno.findAll(function(err, alumnos){
        if(err){
            return res.status(500).send(err);  
        }
        return res.status(200).send(alumnos);
    });
};

//----- Buscar un Alumno -----
exports.findById = function(req, res){
    Alumno.findById(req.params.id, function(err, alumno){
        if(err){
            return res.status(500).send(err);  
        }
        return res.json(alumno);
    });
};