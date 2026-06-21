export const formatCurrency = (value) => {
  const numberValue = Number(value || 0);
  return numberValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

export const formatDate = (value) => {
  if (!value) return 'Não informado';
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const extractApiError = (error) => {
  const data = error?.response?.data;
  if (!data) return 'Não foi possível conectar com a API. Confira se o backend está rodando.';
  if (typeof data === 'string') return data;
  if (data.error) return data.error;
  if (data.message) return data.message;
  if (data.details && Array.isArray(data.details)) return data.details.join(', ');
  return 'Ocorreu um erro inesperado ao processar a solicitação.';
};
