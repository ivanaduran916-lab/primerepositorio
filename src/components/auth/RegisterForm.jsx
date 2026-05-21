import React, { useState } from "react";
import InputField from "./InputField";
import Alert from "./Alert";

function RegisterForm({ onRegister }) {

  const [form, setForm] = useState({
    name: "",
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

    setType("success");
    setMessage(`✅ Usuario ${form.name} registrado`);

    setTimeout(() => {
      onRegister();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>

      <Alert message={message} type={type}/>

      <InputField
        label="Nombre"
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Tu nombre"
      />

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
        Registrarse
      </button>

    </form>
  );
}

export default RegisterForm;
