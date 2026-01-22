export const ApiQueryPage = {
  name: 'page',
  required: false,
  type: Number,
  example: 1,
  description: 'Número de página',
};

export const ApiQueryTake = {
  name: 'take',
  required: false,
  type: Number,
  example: 10,
  description: 'Cantidad de resultados por página',
};

export const ApiQuerySearch = {
  name: 'search',
  required: false,
  type: String,
  example: 'PEREZ',
  description: 'Filtro de búsqueda por parametros',
};
