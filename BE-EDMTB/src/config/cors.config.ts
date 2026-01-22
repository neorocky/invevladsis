// export const allowedOrigins = [
//   'http://localhost:4200',
//   'http://localhost:5173',
// ];
export const allowedOrigins = (origin: string, callback: Function) => {
  callback(null, true); // permite cualquier origen dinámicamente
};
export const allowedHeaders = ['Content-Type', 'Authorization', 'Accept'];

export const allowedMethods = [
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'OPTIONS',
  'PATCH',
];
