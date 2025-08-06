'use client';
import { useState } from "react";
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (email === "admin@example.com" && password === "admin") {
      window.location.href = "/AdminPage";
    } else {
      alert("Wrong credentials!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center mt-20 shadow-2xl border-1 border-cyan-400 shadow-cyan-500 w-300px lg:w-[500px] xl:w-[670px] h-[620px] mx-auto">
      <h1 className="text-6xl font-bold w-200 text-center my-5">
        <span className="text-blue-600">Admin</span> Login
      </h1>
      <p className="text-lg w-80 md:w-185 font-semibold text-center text-gray-500 my-10">
        Enter your credentials to access the admin panel<br />
        Email: admin@example.com<br/>
        Password: admin
      </p>
      <form
        onSubmit={handleSubmit}
        className="form flex flex-col gap-3 items-center md:items-start"
      >
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-90 md:w-150 h-13 px-4 text-xl text-gray-500 border-1 focus:outline-none border-gray-300 rounded-[10px] shadow-2xl shadow-cyan-400"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-90 md:w-150 h-13 px-4 text-xl text-gray-500 border-1 focus:outline-none border-gray-300 rounded-[10px] shadow-2xl shadow-cyan-400"
          required
        />

        <button
          type="submit"
          className="mx-auto mt-5 w-[350px] md:w-[500px] items-center justify-center gap-2.5 py-2 bg-blue-700 text-white text-xl rounded-[10px] hover:bg-blue-500 cursor-pointer"
        >
          Log In
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
