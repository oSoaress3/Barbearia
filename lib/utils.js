/**
 * Utilitários e funções comuns
 */

/**
 * Formata valor monetário em Real
 * @param {number} value - Valor a ser formatado
 * @returns {string} Valor formatado em BRL
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

/**
 * Combina classes CSS condicionalmente
 * @param  {...string} classes - Classes a serem combinadas
 * @returns {string} String com as classes
 */
export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}
