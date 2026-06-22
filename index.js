
// Importa el framework express para crear la API REST
const express = require('express');

// Permite la comunicacion entre las aplicaciones (CORS)
const cors = require('cors');

// Crea la aplicacion express
const app = express();

// Puerto donde se ejecutará el servidor
const PORT = 3000;

// Habilita (CORS)
app.use(cors());

// Permite recibir datos en formato JSON
app.use(express.json());

/**
 * Lista de productos almacenados temporalmente.
 * Simula una base de datos.
 */

let productos = [
  { id: 1, nombre: "BARF Res", precio: 25000, stock: 10 },
  {id: 2, nombre: "Barf res premium", precio: 28000, stock: 15}
];


/**
 * Obtiene la lista de productos.
 * Método: GET
 * URL: http://localhost:3000/productos
 */
app.get('/productos', (req, res) => {
  res.json(productos);
});


/**
 * Agrega un nuevo producto.
 * Método: POST
 */

app.post('/productos', (req, res) => {

  // Obtiene los datos enviados 
  const nuevoProducto = req.body;

  // Agregar ID automático
  nuevoProducto.id = productos.length + 1;

  // Agrega el producto al arreglo
  productos.push(nuevoProducto);

  // Respuesta
  res.json({
    mensaje:"Producto agregado correctamente",
    producto: nuevoProducto

  });

}); 

/**
 * Actualiza un producto existente por su ID.
 * Método: PUT
 * URL: http://localhost:3000/productos/id
 * 
 * :id → es el identificador del producto que se quiere actualizar
 */

app.put('/productos/:id', (req, res) => {
  
// Convierte el ID recibido en la url a número
const id = parseInt(req.params.id);

/**
   * Busca el producto dentro del arreglo "productos"
   * find() devuelve el objeto si lo encuentra
   */
  const producto = productos.find(p => p.id === id);

  // Si no existe el producto , se devuelve un error 404
  if (!producto) {
      return res.status(404).json({
       mensaje: "Producto no encontrado"

      });

  }

   /**
   * Actualiza los datos del producto con lo enviado en el body
   * req.body contiene los datos enviados desde Postman
   */

   producto.nombre = req.body.nombre;
   producto.precio = req.body.precio;
   producto.stock = req.body.stock;

   // Respuesta final confirmando la actualización
   res.json({
    mensaje: "Producto actualizado correctamente",
    producto: producto

   });

}); 


 /**
 * Elimina un producto por su ID.
 * Método: DELETE
 * URL: http://localhost:3000/productos/:id
 */

app.delete('/productos/:id', (req, res) => {

  // Obtiene el ID enviado en la URL 
  const id = parseInt(req.params.id);

  // Filtra la lista eliminando el producto
  productos = productos.filter(producto => producto.id !== id);

  // Respuesta 
  res.json({
      mensaje: "Producto eliminado correctamente"

  });

});  

/**
 * Inicia el servidor 
 */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
}); 
