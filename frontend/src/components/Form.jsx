
import { useState } from "react";

function Form({ setTitulo, setImgSRC, setDescripcion, agregarPost }) {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const titulo = e.target.titulo.value.trim();
    const img = e.target.img.value.trim();
    const descripcion = e.target.descripcion.value.trim();

    if (!titulo || !img || !descripcion) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    setError("");
    setTitulo(titulo);
    setImgSRC(img);
    setDescripcion(descripcion);
    agregarPost();

    // Limpiar campos
    e.target.reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="mb-2">
        <h6>Agregar post</h6>
        <label>Título</label>
        <input name="titulo" className="form-control" />
      </div>

      <div className="mb-2">
        <label>URL de la imagen</label>
        <input name="img" className="form-control" />
      </div>

      <div className="mb-3">
        <label>Descripción</label>
        <textarea name="descripcion" className="form-control"></textarea>
      </div>

      {error && (
        <div className="alert alert-danger py-1">
          <small>{error}</small>
        </div>
      )}

      <div className="d-flex">
        <button type="submit" className="btn btn-light m-auto">
          Agregar
        </button>
      </div>
    </form>
  );
}

export default Form;
