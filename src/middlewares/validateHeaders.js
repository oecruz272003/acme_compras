// Middleware para validación de headers
module.exports = (req, res, next) => {
  const { transactionid, date, 'x-api-key': apiKey } = req.headers;

  if (!transactionid || !date || !apiKey) {
    return res.status(400).json({
      status: 400,
      message: "Faltan headers obligatorios",
      transactionID: transactionid || null,
      product: {}
    });
  }

  next();
};