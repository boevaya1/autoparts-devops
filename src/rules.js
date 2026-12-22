// Бизнес-правило: доставка → срок готовности, ч
const LEVELS = {
  express: 6,
  standard: 120, // обычная
  fast:      48, // быстрая
};

function calcReadyHours(level) {
  if (!Object.hasOwn(LEVELS, level)) {
    throw new Error(`неизвестное значение delivery: ${level}`);
  }
  return LEVELS[level];
}

function validate(body) {
  const errors = [];
  if (typeof body.client !== 'string' || body.client.trim().length < 2) {
    errors.push('client: покупатель, не меньше 2 символов');
  }
  if (typeof body.item !== 'string' || body.item.trim().length < 2) {
    errors.push('item: деталь, не меньше 2 символов');
  }
  if (!Number.isInteger(body.quantity) || body.quantity <= 0) {
    errors.push('quantity: целое число больше 0');
  }
  if (!Object.hasOwn(LEVELS, body.delivery)) {
    errors.push(`delivery: одно из ${Object.keys(LEVELS).join(', ')}`);
  }
  return errors;
}

module.exports = { LEVELS, calcReadyHours, validate };
