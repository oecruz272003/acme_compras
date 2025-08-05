
module.exports = {
  SUCCESS: {
    status: 200,
    message: "Solicitud exitosa"
  },
  NOT_FOUND: {
    status: 404,
    message: "Not Found"
  },
  SERVER_ERROR: {
    status: 500,
    message: "Internal Server Error"
  },
  TIMEOUT: {
    status: 504,
    message: "Timeout"
  },
  BAD_REQUEST: {
    status: 400,
    message: "Solicitud incorrecta"
  },
  UNAUTHORIZED: {
    status: 401,
    message: "No autorizado"
  },
  FORBIDDEN: {
    status: 403,
    message: "Acceso denegado"
  }
};
