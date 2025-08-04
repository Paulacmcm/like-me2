function Post({ post, like, eliminarPost }) {
  const { id, titulo, img, descripcion, likes } = post;

  return (
    <div className="card col-12 col-sm-4 d-inline mx-0 px-3 mb-4">
      <div className="card-body p-0">
        <img
          className="card-img-top"
          src={img}
          alt={`Imagen de ${titulo}`}
          style={{ objectFit: "cover", height: "200px" }}
        />
        <div className="p-3">
          <h4 className="card-title">{titulo}</h4>
          <p className="card-text">{descripcion}</p>
          <div className="d-flex justify-content-between align-items-center">
            <button
              onClick={() => like(id)}
              className="btn p-0 border-0 bg-transparent d-flex align-items-center"
              aria-label="Me gusta"
            >
              <i
                className={`fa-heart fa-xl ${likes > 0 ? "fa-solid" : "fa-regular"}`}
                style={{ color: 'red' }}
              ></i>
              <span className="ms-2">{likes}</span>
            </button>

            <button
              onClick={() => eliminarPost(id)}
              className="btn p-0 border-0 bg-transparent"
              aria-label="Eliminar post"
            >
              <i className="fa-solid fa-x" style={{ color: 'gray' }}></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;

