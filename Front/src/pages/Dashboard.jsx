import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [rol, setRol] = useState("Admin");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([
    { id: 1, nombre: "Notebook Lenovo", tipo: "Computadora", estado: "Disponible" },
    { id: 2, nombre: "Taladro Bosch", tipo: "Herramienta", estado: "Prestado" },
    { id: 3, nombre: "Bicicleta #1", tipo: "Rodado", estado: "Mantenimiento" },
    { id: 4, nombre: "Monitor LG", tipo: "Computadora", estado: "Disponible" },
  ]);

  useEffect(() => {
    document.title = `G-Inv | Panel (${rol})`;
  }, [rol]);

  const filteredData = data.filter(item =>
    item.nombre.toLowerCase().includes(search.toLowerCase()) ||
    item.tipo.toLowerCase().includes(search.toLowerCase())
  );

  const handleEstadoChange = (id, nuevoEstado) => {
    setData(prev =>
      prev.map(item =>
        item.id === id ? { ...item, estado: nuevoEstado } : item
      )
    );
  };

  return (
    <div className="flex min-h-screen text-white bg-gradient-to-b from-zinc-950 to-gray-900">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 220 : 64 }}
        transition={{ duration: 0.3 }}
        className="bg-gray-900 border-r border-gray-800 flex flex-col px-3 py-6 space-y-6"
      >
        <button
          className="text-green-400 text-lg font-bold px-2"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "G-Inv" : "📦"}
        </button>
        {sidebarOpen && (
          <nav className="flex flex-col gap-4 text-sm">
            <span className="text-gray-400">Navegación</span>
            <a href="#" className="hover:text-green-400">Dashboard</a>
            <a href="#" className="hover:text-green-400">Inventario</a>
            <a href="#" className="hover:text-green-400">Usuarios</a>
            <a href="#" className="hover:text-green-400">Reportes</a>
          </nav>
        )}
        {sidebarOpen && (
          <div className="mt-auto">
            <label className="text-xs text-gray-400 block mb-1">Cambiar rol:</label>
            <select
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              className="w-full text-sm bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white"
            >
              <option>Admin</option>
              <option>Encargado 1</option>
              <option>Encargado 2</option>
            </select>
          </div>
        )}
      </motion.aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-auto">
        <h1 className="text-2xl font-bold text-green-400 mb-4">Panel de control</h1>
        <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <input
            type="text"
            placeholder="🔍 Buscar por nombre o tipo"
            className="px-4 py-2 rounded bg-gray-800 border border-gray-700 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 w-full md:max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="text-sm text-gray-400">Rol actual: <span className="text-green-400">{rol}</span></p>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded overflow-hidden">
            <thead className="bg-gray-800 text-gray-400 uppercase text-xs">
              <tr>
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Nombre</th>
                <th className="p-3 text-left">Tipo</th>
                <th className="p-3 text-left">Estado</th>
                {rol === "Admin" && <th className="p-3">Acción</th>}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">{item.nombre}</td>
                  <td className="p-3">{item.tipo}</td>
                  <td className="p-3">{item.estado}</td>
                  {rol === "Admin" && (
                    <td className="p-3">
                      <select
                        value={item.estado}
                        onChange={(e) => handleEstadoChange(item.id, e.target.value)}
                        className="text-xs bg-gray-800 border border-gray-700 text-white rounded px-2 py-1"
                      >
                        <option>Disponible</option>
                        <option>Prestado</option>
                        <option>Mantenimiento</option>
                        <option>Retirado</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={rol === "Admin" ? 5 : 4} className="text-center py-6 text-gray-500">
                    No se encontraron resultados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
