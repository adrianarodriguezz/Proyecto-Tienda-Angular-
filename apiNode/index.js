const express = require("express")
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require("./db")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT

app.use(cors());
app.use(express.json())

//Verificar Token
const verificarToken = (req, res, next) =>{
    const token = req.headers['authorization'];
    if(!token) return res.status(403).json({mensaje: 'Token requerido'});

    try{
        const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
        req.usuario = decoded;
        next();
    }catch(err){
        res.status(401).json({mensaje: 'Token inválido'});
    }
}

//================== AUTENTICACION =====================
app.post("/api/auth/login", async(req, res) =>{
    const {correo, password} = req.body;
    try{
        const [rows] = await pool.query("SELECT * FROM usuarios WHERE correo = ?", [correo]);
        if(rows.length === 0){
            return res.status(400).json({mensaje: 'Credenciales incorrectas'});
        }
        const usuario = rows[0];
        const match = await bcrypt.compare(password, usuario.password);
        if(!match){
            return res.status(400).json({mensaje: 'Credenciales incorrectas'});
        }

        const token = jwt.sign(
            { 
                idusuario: usuario.idusuario,
                nombres: usuario.nombres,
                apellidos: usuario.apellidos,
                correo: usuario.correo
            },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );
        res.json({ token, usuario: {
                nombres: usuario.nombres,
                apellidos: usuario.apellidos,
                correo: usuario.correo
            }
        })
    }catch(error){
        res.status(500).json({mensaje: 'Error interno del servidor'});
    }
});

//===================== CATEGORIAS ======================
app.get("/api/categorias", verificarToken, async(req, res) => {
    try{
        const [rows] = await pool.query("SELECT * FROM categorias")
        res.json(rows)
    }catch(error){
        console.error("Error al obtener categorias: ",error)
        res.json(500).json({ error: "Ocurrio un error"})
    }
})

app.get("/api/categorias/buscar", verificarToken, async(req, res) => {
    const { nombre } = req.query;
    const [rows] = await pool.query("SELECT * FROM categorias WHERE nombre LIKE ?", [`%${nombre}%`]);
    res.json(rows);
})

app.get("/api/categorias/:id", verificarToken, async(req, res) => {
    const [rows] = await pool.query("SELECT * FROM categorias WHERE idcategoria = ?", [req.params.id]);
    res.json(rows);
})

app.post("/api/categorias", verificarToken, async(req, res) =>{
    const { nombre } = req.body;
    const [resultado] = await pool.query("INSERT INTO categorias(nombre) VALUES (?)", [nombre])
    res.status(201).json({
        idcategoria : resultado.insertId, nombre
    })
})

app.put('/api/categorias/:id', verificarToken, async (req, res) => {
  const { nombre } = req.body;
  await pool.query('UPDATE categorias SET nombre = ? WHERE idcategoria = ?', [nombre, req.params.id]);
  res.json({ mensaje: 'Categoría actualizada' });
});

app.delete('/api/categorias/:id', verificarToken, async (req, res) => {
  await pool.query('DELETE FROM categorias WHERE idcategoria = ?', [req.params.id]);
  res.json({ mensaje: 'Categoría eliminada' });
});


//===================== PRODUCTOS ======================
app.get('/api/productos', verificarToken, async (req, res) => {
  const [rows] = await pool.query(`
    SELECT p.*, c.nombre AS categoria 
    FROM productos p 
    LEFT JOIN categorias c ON p.idcategoria = c.idcategoria
  `);
  res.json(rows);
});


app.get('/api/productos/buscar', verificarToken, async (req, res) => {
  const { nombre } = req.query;
  const [rows] = await pool.query(`
    SELECT p.*, c.nombre AS categoria 
    FROM productos p 
    LEFT JOIN categorias c ON p.idcategoria = c.idcategoria 
    WHERE p.nombre LIKE ?
  `, [`%${nombre}%`]);
  res.json(rows);
});

app.get('/api/productos/:id', verificarToken, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM productos WHERE idproducto = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ mensaje: 'No encontrado' });
  res.json(rows[0]);
});

app.post('/api/productos', verificarToken, async (req, res) => {
  const { nombre, stock, precio, idcategoria } = req.body;
  const [result] = await pool.query(
    'INSERT INTO productos (nombre, stock, precio, idcategoria) VALUES (?, ?, ?, ?)',
    [nombre, stock, precio, idcategoria]
  );
  res.status(201).json({ idproducto: result.insertId, nombre, stock, precio, idcategoria });
});

app.put('/api/productos/:id', verificarToken, async (req, res) => {
  const { nombre, stock, precio, idcategoria } = req.body;
  await pool.query(
    'UPDATE productos SET nombre = ?, stock = ?, precio = ?, idcategoria = ? WHERE idproducto = ?',
    [nombre, stock, precio, idcategoria, req.params.id]
  );
  res.json({ mensaje: 'Producto actualizado' });
});


app.delete('/api/productos/:id', verificarToken, async (req, res) => {
  await pool.query('DELETE FROM productos WHERE idproducto = ?', [req.params.id]);
  res.json({ mensaje: 'Producto eliminado' });
});

app.listen(PORT, () =>{
    console.log("Servidor ejectuandose correctamente")
})