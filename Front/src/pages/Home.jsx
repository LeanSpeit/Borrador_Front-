import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  useEffect(() => {
    document.title = "G-Inv | Panel de control";
  }, []);

  const navigate = useNavigate();

  const cards = [
    { icon: "🖥️", label: "Equipos", value: 24 },
    { icon: "🔧", label: "Herramientas", value: 18 },
    { icon: "🚲", label: "Rodados", value: 7 },
    { icon: "📦", label: "Stock General", value: 157 },
  ];

  const movimientos = [
    "+ Agregado monitor Dell 24”",
    "- Prestada notebook a Juan Pérez",
    "+ Devolución de bicicleta",
    "- Retirado taladro por mantenimiento",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-gray-900 text-white px-6 py-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-gray-800 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-green-400">G-Inv</h1>
          <p className="text-sm text-gray-400">Gestión de inventario del Instituto</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">👋 Hola, Admin</span>
          <button className="px-4 py-2 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-700 rounded hover:bg-gray-700 transition">
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Tarjeta principal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 bg-gray-800 p-6 rounded-xl shadow-lg"
      >
        <h2 className="text-lg font-semibold text-green-400 mb-1">Resumen general</h2>
        <p className="text-sm text-gray-300 mb-4">Total de ítems registrados en el sistema</p>
        <div className="text-5xl font-bold text-white">206</div>
      </motion.div>

      {/* Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {cards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition duration-300"
          >
            <div className="text-4xl">{card.icon}</div>
            <div className="mt-3 text-gray-400 text-sm">{card.label}</div>
            <div className="text-2xl font-bold text-green-400">{card.value}</div>
          </motion.div>
        ))}
      </section>

      {/* Últimos movimientos */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-green-400 mb-3">📋 Últimos movimientos</h2>
        <ul className="space-y-2 text-sm text-gray-300 pl-2 border-l-2 border-green-600">
          {movimientos.map((mov, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="pl-3"
            >
              {mov}
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Gráfico simulado */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-green-400 mb-4">📊 Estadísticas semanales</h2>
        <div className="flex items-end gap-4 h-40">
          {[60, 100, 80, 30, 90, 50, 70].map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: value / 100 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-green-500 w-6 rounded-t"
              style={{ height: `${value}%` }}
            ></motion.div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2 px-1">
          {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </section>

      {/* Buscador */}
      <section className="max-w-lg mx-auto">
        <label htmlFor="buscador" className="block mb-2 text-gray-400 font-medium">
          🔍 Buscar en el inventario
        </label>
        <input
          id="buscador"
          type="text"
          placeholder="Ej. Notebook, bicicleta, taladro..."
          className="w-full px-4 py-3 text-sm text-white bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
        />
      </section>
      {/* Botón de acceso al Dashboard */}
        <div className="mt-14 flex justify-center">
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/Dashboard")}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
        >
            Ir al Panel de Inventario Avanzado
        </motion.button>
        </div>
    </div>
  );
}

