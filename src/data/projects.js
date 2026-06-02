/**
 * Para agregar un nuevo proyecto, copia uno de los objetos de abajo y pégalo al final del array.
 * Reemplaza los valores con la info de tu proyecto.
 * El campo `liveUrl` es la URL del deploy (Vercel, Netlify, etc.).
 * Si no tienes repositorio público, deja `githubUrl: null`.
 */
export const projects = [
  {
    id: 1,
    name: 'Muvit',
    tagline: 'Sistema de Gestión para Cocinas y Restaurantes',
    description:
      'Aplicación web full-stack para la administración integral de cocinas. Implementa autenticación JWT con cuatro roles diferenciados (Admin, Cocina, Repartidor, Cliente), gestión de pedidos con flujo de estados en tiempo real, control de inventario por ingredientes con recetas asociadas a productos, y un panel de administración completo de usuarios y categorías.',
    tech: ['Python', 'Flask', 'SQLite', 'JavaScript', 'HTML/CSS', 'JWT', 'REST API'],
    category: 'Web Full-Stack',
    liveUrl: 'https://muvit-o1v4.onrender.com',
    githubUrl: 'https://github.com/Gustavo-Perdomo320/muvit',
  },
  {
    id: 2,
    name: 'ShopOnline Huila',
    tagline: 'Sistema de Gestión de Ventas y Pedidos',
    description:
      'Aplicación web para la administración integral de un negocio de ventas. Incluye un dashboard analítico con reporte general de pedidos, rendimiento de productos por unidades vendidas y stock, e historial filtrable por cliente. Gestión completa (CRUD) de productos, clientes y empleados, con flujo de creación y seguimiento de pedidos. Diseño minimalista inspirado en Apple con glassmorphism en la navbar.',
    tech: ['PHP', 'MySQL', 'Bootstrap 5', 'MySQLi', 'XAMPP', 'HTML/CSS'],
    category: 'Web Full-Stack',
    liveUrl: '#',       // 👈 Reemplaza con tu URL de deploy cuando lo publiques
    githubUrl: 'https://github.com/Gustavo-Perdomo320/shoponline-huila',
  },
  // ─── Agrega más proyectos aquí ───────────────────────────────────────────
  // {
  //   id: 3,
  //   name: 'Nombre del Proyecto',
  //   tagline: 'Subtítulo corto',
  //   description: 'Descripción detallada del proyecto.',
  //   tech: ['React', 'Node.js', 'PostgreSQL'],
  //   category: 'Web Full-Stack',
  //   liveUrl: 'https://mi-proyecto.vercel.app',
  //   githubUrl: 'https://github.com/usuario/repo',
  // },
]
