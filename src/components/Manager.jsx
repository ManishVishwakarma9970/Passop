import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const passwordRef = useRef();
  const particlesRef = useRef(null);

  const [form, setForm] = useState({
    site: "",
    username: "",
    password: "",
    _id: null,
  });

  const [passwordArray, setPasswordArray] = useState([]);

  const getPasswords = async () => {
    const res = await fetch("http://localhost:3000/");
    const data = await res.json();
    setPasswordArray(data);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const savePassword = async () => {
    if (!form.site || !form.username || !form.password) {
      toast.error("Please fill all fields!");
      return;
    }

    await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    toast.success("Password saved!");
    setForm({ site: "", username: "", password: "", _id: null });
    getPasswords();
  };

  const updatePassword = async () => {
    if (!form._id) {
      toast.error("No password selected for update!");
      return;
    }

    await fetch(`http://localhost:3000/${form._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site: form.site,
        username: form.username,
        password: form.password,
      }),
    });

    toast.success("Password updated!");
    setForm({ site: "", username: "", password: "", _id: null });
    getPasswords();
  };

  const deletePassword = async (id) => {
    if (window.confirm("Do you really want to delete this password?")) {
      await fetch(`http://localhost:3000/${id}`, { method: "DELETE" });
      toast.success("Password deleted!");
      getPasswords();
    }
  };

  const editPassword = (item) => {
    setForm({
      site: item.site,
      username: item.username,
      password: item.password,
      _id: item._id,
    });
  };

  // 🌈 Cursor rainbow trail
  useEffect(() => {
    const handleMouseMove = (e) => {
      const particle = document.createElement("div");
      particle.className = "cursor-particle";
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      particle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
      particlesRef.current.appendChild(particle);
      setTimeout(() => particle.remove(), 800);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col text-white font-sans overflow-hidden">
      <ToastContainer />

      {/* 🌌 Animated Background */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black animate-gradient"></div>
        <div className="absolute w-full h-full">
          <div className="w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-pulse absolute top-16 left-12"></div>
          <div className="w-96 h-96 bg-pink-600/25 rounded-full blur-3xl animate-bounce absolute bottom-16 right-12"></div>
          <div className="w-56 h-56 bg-blue-500/20 rounded-full blur-3xl animate-ping absolute top-1/3 right-1/4"></div>
          <div className="w-32 h-32 bg-green-500/20 rounded-full blur-3xl animate-spin-slow absolute bottom-1/3 left-1/4"></div>
        </div>
        <div className="absolute w-full h-full">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full bg-white/50`}
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `starTwinkle ${1 + Math.random() * 3}s ease-in-out infinite alternate`,
              }}
            ></div>
          ))}
        </div>
        <div className="absolute w-full h-full">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-white text-xl animate-float"
              style={{
                top: `${Math.random() * 90 + 5}%`,
                left: `${Math.random() * 90 + 5}%`,
                opacity: Math.random(),
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            >
              ✦
            </div>
          ))}
        </div>
        <div className="absolute bottom-10 right-10 opacity-10 text-[180px] font-bold text-white select-none pointer-events-none">
          PASSOP
        </div>
      </div>

      {/* 🌈 Cursor particles */}
      <div ref={particlesRef} className="fixed inset-0 pointer-events-none z-30"></div>

      {/* 🔥 Navbar */}
      <nav className="sticky top-0 z-20 bg-black/70 backdrop-blur-md border-b border-neon-green/30 shadow-lg p-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wider text-neon-green drop-shadow-glow animate-pulse">
          🔐 Passop
        </h1>
        <ul className="flex gap-6 text-gray-300 text-sm md:text-base">
          <li className="hover:text-neon-pink transition cursor-pointer hover:scale-110 animate-glow">Home</li>
          <li className="hover:text-neon-blue transition cursor-pointer hover:scale-110 animate-glow">Features</li>
          <li className="hover:text-neon-green transition cursor-pointer hover:scale-110 animate-glow">About</li>
        </ul>
      </nav>

      {/* 🔥 Main Form */}
      <div className="glass-card flex flex-col md:flex-row gap-3 mb-6 p-6 justify-center mx-4 md:mx-12 mt-8">
        <input
          className="neon-input bg-black/60 border border-neon-green text-white p-3 rounded-lg w-full md:w-1/4 placeholder-gray-400 placeholder-glow aura"
          type="text"
          name="site"
          placeholder="🌐 Site"
          value={form.site}
          onChange={handleChange}
        />
        <input
          className="neon-input bg-black/60 border border-neon-pink text-white p-3 rounded-lg w-full md:w-1/4 placeholder-gray-400 placeholder-glow aura"
          type="text"
          name="username"
          placeholder="👤 Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          className="neon-input bg-black/60 border border-neon-blue text-white p-3 rounded-lg w-full md:w-1/4 placeholder-gray-400 placeholder-glow aura"
          type="password"
          name="password"
          placeholder="🔑 Password"
          value={form.password}
          onChange={handleChange}
          ref={passwordRef}
        />

        {form._id ? (
          <button
            className="neon-btn bg-gradient-to-r from-yellow-500 to-orange-600 text-black font-bold px-6 py-2 rounded-lg shadow-lg hover:scale-105 transition relative overflow-hidden"
            onClick={updatePassword}
          >
            Update
            <span className="ripple"></span>
          </button>
        ) : (
          <button
            className="neon-btn bg-gradient-to-r from-green-400 to-emerald-600 text-black font-bold px-6 py-2 rounded-lg shadow-lg hover:scale-105 transition relative overflow-hidden"
            onClick={savePassword}
          >
            Save
            <span className="ripple"></span>
          </button>
        )}
      </div>

      {/* 🔥 Password List */}
      <div className="glass-card flex-grow mx-4 md:mx-12 overflow-x-auto p-6">
        <table className="table-auto w-full border border-gray-700 rounded-xl overflow-hidden shadow-xl text-sm md:text-base">
          <thead>
            <tr className="bg-gradient-to-r from-gray-800 to-gray-900 text-neon-green">
              <th className="p-3">🌐 Site</th>
              <th className="p-3">👤 Username</th>
              <th className="p-3">🔑 Password</th>
              <th className="p-3">⚡ Actions</th>
            </tr>
          </thead>
          <tbody>
            {passwordArray.map((item) => (
              <tr
                key={item._id}
                className="border-t border-gray-700 hover:bg-gray-800/40 transition"
              >
                <td className="p-3 break-words">{item.site}</td>
                <td className="p-3 break-words">{item.username}</td>
                <td className="p-3 break-words">{item.password}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button
                    className="neon-btn bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-lg shadow-md hover:scale-110 transition relative overflow-hidden"
                    onClick={() => editPassword(item)}
                  >
                    ✏️
                    <span className="ripple"></span>
                  </button>
                  <button
                    className="neon-btn bg-gradient-to-r from-red-500 to-pink-600 text-black px-3 py-1 rounded-lg shadow-md hover:scale-110 transition relative overflow-hidden"
                    onClick={() => deletePassword(item._id)}
                  >
                    🗑️
                    <span className="ripple"></span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔥 Footer */}
      <footer className="mt-6 p-4 text-center bg-black/70 backdrop-blur-md border-t border-neon-pink/30 shadow-inner flex flex-col md:flex-row justify-center items-center gap-3">
        <p className="text-gray-400 text-sm md:text-base">
          ⚡ Built with <span className="text-neon-pink">❤️</span> by Manish
        </p>
        <div className="flex gap-4 text-gray-400">
          <a href="#" className="hover:text-neon-blue transition hover:scale-110"><FaGithub size={20} /></a>
          <a href="#" className="hover:text-neon-pink transition hover:scale-110"><FaLinkedin size={20} /></a>
          <a href="#" className="hover:text-neon-green transition hover:scale-110"><FaTwitter size={20} /></a>
        </div>
      </footer>

      <style>{`
        /* Gradient background animation */
        .animate-gradient { background-size: 400% 400%; animation: gradientMove 12s ease infinite; }
        @keyframes gradientMove { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }

        /* Glass card */
        .glass-card { background: rgba(255,255,255,0.06); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border:1px solid rgba(255,255,255,0.12); border-radius:1rem; box-shadow:0 8px 32px rgba(0,0,0,0.6); }

        /* Drop shadow neon */
        .drop-shadow-glow { text-shadow: 0 0 8px #39FF14,0 0 12px #39FF14; }

        .animate-spin-slow { animation: spin 20s linear infinite; }
        @keyframes spin {0%{transform:rotate(0deg);}100%{transform:rotate(360deg);} }

        .animate-float { animation: float 6s ease-in-out infinite; }
        @keyframes float {0%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-15px) rotate(180deg);}100%{transform:translateY(0) rotate(360deg);} }

        @keyframes starTwinkle {0%{opacity:0.3;transform:scale(0.5);}50%{opacity:1;transform:scale(1);}100%{opacity:0.3;transform:scale(0.5);} }

        /* Neon buttons ripple */
        .neon-btn { position: relative; overflow: hidden; }
        .neon-btn .ripple { position: absolute; border-radius: 50%; transform: scale(0); animation: ripple 0.6s linear; background: rgba(255,255,255,0.3); pointer-events: none; }
        @keyframes ripple { 100%{transform: scale(4); opacity:0;} }

        .placeholder-glow::placeholder { animation: placeholderGlow 2s ease-in-out infinite alternate; }
        @keyframes placeholderGlow { 0%{color:rgba(255,255,255,0.4);} 50%{color:rgba(255,255,255,0.8);} 100%{color:rgba(255,255,255,0.4);} }

        .animate-glow { text-shadow: 0 0 6px #39FF14,0 0 12px #39FF14; }

        /* Cursor-follow rainbow particles */
        .cursor-particle { position: absolute; width: 8px; height: 8px; border-radius: 50%; pointer-events: none; animation: particleFade 0.8s forwards; }
        @keyframes particleFade { 0% { transform: scale(1); opacity:1; } 100% { transform: scale(0); opacity:0; } }

        /* Neon aura around inputs */
        .aura { box-shadow: 0 0 10px rgba(255,255,255,0.2); transition: box-shadow 0.3s ease; }
        .aura:focus { outline: none; box-shadow: 0 0 15px 3px rgba(255,255,255,0.5); }
      `}</style>
    </div>
  );
};

export default Manager;
