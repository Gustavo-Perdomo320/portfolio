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
      'Aplicación web para la administración de cocinas y restaurantes. Implementa autenticación JWT con cuatro roles diferenciados (Admin, Cocina, Repartidor, Cliente), gestión de pedidos con flujo de estados en tiempo real, control de inventario por ingredientes con recetas asociadas a productos, y un panel de administración completo de usuarios y categorías.',
    tech: ['Python', 'Flask', 'SQLite', 'JavaScript', 'HTML/CSS', 'JWT', 'REST API'],
    category: 'Aplicación web',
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
    category: 'Aplicación web',
    liveUrl: null,
    githubUrl: 'https://github.com/Gustavo-Perdomo320/shoponline-huila',
  },
  {
    id: 3,
    name: 'Cenaudio',
    tagline: 'Automatización de promociones por WhatsApp',
    description:
      'Proyecto independiente para un centro auditivo en Neiva. Automatiza el envío por WhatsApp de promociones temporales a los clientes de la base de datos, además de avisos de garantía, control anual y cumpleaños. Incluye la migración de la base de pacientes de Excel a una base de datos con interfaz web.',
    tech: ['React', 'Vite', 'Firebase', 'Node.js', 'SheetJS', 'WhatsApp API'],
    category: 'Automatización · En desarrollo',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 4,
    name: 'CEINAR',
    tagline: 'Aplicación web para estudiantes de inclusión',
    description:
      'Proyecto académico en equipo basado en el caso del colegio CEINAR de Neiva. Administrativos, docentes y acudientes diligencian los formatos normativos de los estudiantes de inclusión y los firman digitalmente, con protección de los datos de menores.',
    tech: ['HTML/CSS', 'JavaScript', 'Firebase Auth', 'Firestore'],
    category: 'Aplicación web',
    liveUrl: 'https://ceinar-registro.web.app',
    githubUrl: 'https://github.com/Gustavo-Perdomo320/ceinar-inclusion',
  },
  {
    id: 5,
    name: 'BellaLu Pedidos',
    tagline: 'Tienda en línea de velas artesanales',
    description:
      'Tienda web para un emprendimiento de velas decorativas. El cliente elige sus productos, llena sus datos y envía el pedido por WhatsApp para que el negocio lo confirme. En uso.',
    tech: ['HTML/CSS', 'JavaScript', 'Firestore', 'WhatsApp'],
    category: 'Proyecto independiente',
    liveUrl: 'https://bellalu.web.app',
    githubUrl: 'https://github.com/Gustavo-Perdomo320/bellalu-pedidos',
  },
  {
    id: 6,
    name: 'BellaLu Inventario',
    tagline: 'Sistema de inventario y caja',
    description:
      'Sistema para controlar el inventario de productos y la contabilidad de la caja del mismo emprendimiento. En uso.',
    tech: ['HTML/CSS', 'JavaScript', 'Firebase Auth', 'Firestore'],
    category: 'Proyecto independiente',
    liveUrl: 'https://bellalu-inventario.web.app',
    githubUrl: 'https://github.com/Gustavo-Perdomo320/bellalu-inventario',
  },
  // ─── Agrega más proyectos aquí ───────────────────────────────────────────
  // {
  //   id: 3,
  //   name: 'Nombre del Proyecto',
  //   tagline: 'Subtítulo corto',
  //   description: 'Descripción detallada del proyecto.',
  //   tech: ['React', 'Node.js', 'PostgreSQL'],
  //   category: 'Aplicación web',
  //   liveUrl: 'https://mi-proyecto.vercel.app',
  //   githubUrl: 'https://github.com/usuario/repo',
  // },
]
