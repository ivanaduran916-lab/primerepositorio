import React, { useState } from "react";
import InputField from "./InputField";
import Alert from "./Alert";

function LoginForm({ onLogin }) {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.email === "ivanaduran916@gmail.com" && form.password === "1234") {
      setType("success");
      setMessage("✅ Bienvenido!");
      onLogin();
    } else {
      setType("error");
      setMessage("❌ Usuario o contraseña incorrectos");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <Alert message={message} type={type}/>

      <InputField
        label="Email"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="correo@email.com"
      />

      <InputField
        label="Contraseña"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="********"
      />

      <button className="btn">
        Iniciar Sesión
      </button>

    </form>
  );
}

export default LoginForm;
