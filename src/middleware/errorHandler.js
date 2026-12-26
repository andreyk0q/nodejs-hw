import createHttpError from 'http-errors';

export const errorHandler = (err, req, res, next) => {
  const isHttpError = err instanceof createHttpError.HttpError;
  const status = isHttpError ? err.status : 500;

  if (status >= 500) console.error(err);

  res.status(status).json({ message: err.message || err.name });
};
