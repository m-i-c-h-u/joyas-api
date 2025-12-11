export const logger = (req, res, next) => {
  console.log(`Consulta realizada a: ${req.method} ${req.url}`);
  next();
};
