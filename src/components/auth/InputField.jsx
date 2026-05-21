import React from "react";

function InputField({
  label,
  type,
  name,
  value,
  onChange,
  placeholder
}) {

  return (
    <div className="input-group">

      <label>{label}</label>

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required
      />

    </div>
  );
}

export default InputField;
