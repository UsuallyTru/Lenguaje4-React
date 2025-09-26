import { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/xyznkyan";

function validar({ nombre, email, mensaje }) {
  const errs = {};
  if (!nombre || nombre.trim().length < 2) errs.nombre = "Mínimo 2 caracteres.";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Correo inválido.";
  if (!mensaje || mensaje.trim().length < 10) errs.mensaje = "Mínimo 10 caracteres.";
  return errs;
}

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState(false);
  const [fail, setFail] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const v = validar(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    try {
      setSending(true);
      setFail("");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email,
          mensaje: form.mensaje,
          _subject: "Nuevo mensaje desde TP3", 
          _gotcha: "",                 
        }),
      });

      if (!res.ok) throw new Error("Error de envío");
      setOk(true);
      setForm({ nombre: "", email: "", mensaje: "" });
    } catch (err) {
      setFail("No se pudo enviar el correo. Intentá nuevamente.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <main className="card" role="main">
        <h1>Contacto</h1>
        <p>Completá el formulario y te respondemos a la brevedad.</p>

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              value={form.nombre}
              onChange={(e) => setForm(f => ({ ...f, nombre: e.target.value }))}
              placeholder="Tu nombre"
              autoComplete="name"
            />
            {errors.nombre && <small className="error">{errors.nombre}</small>}
          </div>

          <div className="field">
            <label htmlFor="email">Dirección de Correo</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="ej: usuario@mail.com"
              autoComplete="email"
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="field">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={5}
              value={form.mensaje}
              onChange={(e) => setForm(f => ({ ...f, mensaje: e.target.value }))}
              placeholder="Escribí tu consulta…"
            />
            {errors.mensaje && <small className="error">{errors.mensaje}</small>}
          </div>

          {fail && <p className="error" role="alert">{fail}</p>}

          <button className="btn" type="submit" disabled={sending}>
            {sending ? "Enviando..." : "Enviar"}
          </button>
        </form>
      </main>

      {ok && (
        <div className="overlay" onClick={() => setOk(false)} role="dialog" aria-modal="true">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>¡Correo enviado!</h3>
            <p>Tu mensaje se envió correctamente. Revisá tu casilla.</p>
            <button className="btn" onClick={() => setOk(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </>
  );
}


