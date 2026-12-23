import React, { useState } from "react";
import { api } from "./api";
const AuthForm = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body = mode === "login" ? { email, password } : { name, email, password };
      const response = await api(endpoint, {
        method: "POST",
        body
      });
      const { token, name: userName } = response;
      localStorage.setItem("token", token);
      localStorage.setItem("name", userName);
      onLogin?.();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ React.createElement("form", { onSubmit: handleSubmit }, /* @__PURE__ */ React.createElement("h2", null, mode === "login" ? "Login" : "Register"), mode === "register" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", null, "Name:", /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      value: name,
      onChange: (e) => setName(e.target.value),
      required: true
    }
  ))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", null, "Email:", /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "email",
      value: email,
      onChange: (e) => setEmail(e.target.value),
      required: true
    }
  ))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", null, "Password:", /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "password",
      value: password,
      onChange: (e) => setPassword(e.target.value),
      required: true
    }
  ), mode === "register" && password.length > 0 && password.length < 6 && /* @__PURE__ */ React.createElement("span", { style: { color: "red" } }, "Password must be at least 6 characters"))), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: loading }, loading ? "Loading..." : mode === "login" ? "Login" : "Register"), error && /* @__PURE__ */ React.createElement("p", { style: { color: "red" } }, error), /* @__PURE__ */ React.createElement("p", null, mode === "login" ? "Don't have an account?" : "Already have an account?", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setMode(mode === "login" ? "register" : "login") }, mode === "login" ? "Register" : "Login")));
};
export default AuthForm;
