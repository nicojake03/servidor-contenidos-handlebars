const express = require('express');
const app = express();
const hbs = require('hbs');

// View engine
app.set('view engine', 'hbs');

// 📌 Registrar carpeta pública
app.use(express.static('public'));

// 📌 Registrar parciales
hbs.registerPartials(__dirname + '/views/partials');

// 📌 Registrar helper para prioridades
hbs.registerHelper('priorityClass', function(priority) {
  if (priority === 'alta') return 'priority-high';
  if (priority === 'media') return 'priority-medium';
  if (priority === 'baja') return 'priority-low';
  return '';
});

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});

// Ruta /perfil
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Nicolas',
    profesion: 'Desarrollador Web'
  });
});

// Ruta /dashboard
app.get('/dashboard', (req, res) => {
  const data = {
    user: {
      name: 'Carlos',
      isAdmin: true
    },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta' },
          { description: 'Implementar JWT', priority: 'alta' },
          { description: 'Crear documentación', priority: 'media' }
        ]
      },
      {
        name: 'Refactor del Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja' },
          { description: 'Actualizar dependencias', priority: 'baja' }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: []
      }
    ]
  };

  res.render('dashboard', data);
});

// Puerto
const port = 3000;

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});