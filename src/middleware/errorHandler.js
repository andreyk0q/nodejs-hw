import createHttpError from 'http-errors';

export const errorHandler = (err, req, res, next) => {
  const status = createHttpError.isHttpError(err) ? err.status : 500;

  if (status >= 500) console.error(err);
  res.status(status).json({ message: err.message });
};
