import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false); // <-- Nuevo estado
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 overflow-hidden bg-gradient-to-b from-zinc-950 to-gray-900">
      {/* Switch */}
      <div className="flex items-center gap-2">
        <span className={`font-semibold transition-colors ${isLogin ? "text-green-400" : "text-gray-200"}`}>
          Iniciar
        </span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={!isLogin}
            onChange={() => {
              setIsLogin(!isLogin);
              setLoggedIn(false); // reset login state when switching
            }}
          />
          <div className="transition-all duration-300 bg-gray-800 rounded-full h-7 w-14 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-400 peer-checked:bg-green-600"></div>
          <span className={`ml-3 font-semibold transition-colors ${!isLogin ? "text-green-400" : "text-gray-200"}`}>
            Registro
          </span>
          <span
            className="absolute w-5 h-5 transition-all duration-300 bg-white rounded-full shadow-md left-1 top-1 peer-checked:translate-x-7"
            aria-hidden="true"
          ></span>
        </label>
      </div>

      {/* Card container flip */}
      <div className="relative w-full max-w-[380px] h-[480px] [perspective:1200px]">
        <motion.div
          className="relative w-full h-full shadow-2xl rounded-2xl"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateY: isLogin ? 0 : 180,
            transition: { duration: 0.8, ease: "easeInOut" },
          }}
        >
          {/* Login Form (Front) */}
          <div
            className="absolute inset-0 flex flex-col justify-center px-6 py-8 overflow-hidden bg-gray-900 rounded-2xl"
            style={{ backfaceVisibility: "hidden" }}
          >
            <AnimatePresence mode="wait">
              {!loggedIn ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col gap-5"
                >
                  <h2 className="text-3xl font-extrabold tracking-tight text-center text-green-400 mb-7">
                    Iniciar Sesión
                  </h2>
                  <form
                    className="flex flex-col gap-5"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setLoggedIn(true);
                      // Redirige a /home después de 2 segundos
                      setTimeout(() => {
                        navigate('/home');
                      }, 2000);
                    }}
                  >
                    <input
                      type="email"
                      placeholder="Email"
                      className="px-4 py-3 text-gray-200 placeholder-gray-400 transition bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <input
                      type="password"
                      placeholder="Contraseña"
                      className="px-4 py-3 text-gray-200 placeholder-gray-400 transition bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-1 ml-1 text-gray-400 cursor-pointer select-none">
                        <input type="checkbox" className="accent-green-500" />
                        Recordarme
                      </label>
                      <button
                        type="button"
                        className="mr-1 text-green-400 transition hover:underline"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 mt-2 font-semibold text-white transition bg-green-600 rounded-lg hover:bg-green-700"
                    >
                      Entrar
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <h2 className="text-3xl font-bold text-green-400">
                    Bienvenido a <span className="text-white">G-Inv</span>
                  </h2>
                  <p className="mt-3 text-gray-400">
                    Gracias por iniciar sesión.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Register Form (Back) */}
          <div
            className="absolute inset-0 flex flex-col justify-center px-6 py-8 overflow-hidden bg-gray-900 rounded-2xl"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-center text-green-400 mb-7">
              Registrarse
            </h2>
            <form className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Nombre"
                className="px-4 py-3 text-gray-200 placeholder-gray-400 transition bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="px-4 py-3 text-gray-200 placeholder-gray-400 transition bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="password"
                placeholder="Contraseña"
                className="px-4 py-3 text-gray-200 placeholder-gray-400 transition bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="w-full py-3 mt-2 font-semibold text-white transition bg-green-600 rounded-lg hover:bg-green-700">
                Crear cuenta
              </button>
              {/* Línea divisoria con texto */}
              <div className="flex items-center">
                <div className="flex-grow h-px bg-gray-700"></div>
                <span className="mx-3 text-sm font-medium text-gray-400">
                  o registrate con
                </span>
                <div className="flex-grow h-px bg-gray-700"></div>
              </div>
              {/* Botón Google */}
              <button
                type="button"
                className="flex items-center justify-center w-full gap-2 py-3 font-semibold text-gray-200 transition border border-gray-700 rounded-lg shadow hover:bg-gray-950/20"
              >
                {/* SVG logo Google */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 533.5 544.3"
                  className="w-6 h-6"
                >
                  <path
                    fill="#4285F4"
                    d="M533.5 278.4c0-17.3-1.6-34-4.6-50.1H272v95h146.7c-6.3 34-25 62.7-53.7 82v68h86.7c50.7-46.7 79.8-115.5 79.8-194.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M272 544.3c72.9 0 134.1-24.1 178.8-65.4l-86.7-68c-24.1 16.1-55 25.6-92.1 25.6-70.7 0-130.7-47.7-152.2-111.7H32.7v70.2C77 479.5 167.3 544.3 272 544.3z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M119.8 322.8c-11.9-35.6-11.9-73.8 0-109.4v-70.2H32.7c-38.4 74.9-38.4 164.3 0 239.2l87.1-59.6z"
                  />
                  <path
                    fill="#EA4335"
                    d="M272 107.7c39.6-.6 77.5 14 106.3 40.3l79.5-79.5C402.6 25 343.4 0 272 0 167.3 0 77 64.8 32.7 159.8l87.1 59.6c21.5-64 81.5-111.7 152.2-111.7z"
                  />
                </svg>
                Google
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}