function calcReadyHours(delivery) {
  if (delivery === 'standard') return 120;
  if (delivery === 'fast') return 48;

  throw new Error('Неизвестный тип доставки');
}

function validate(body = {}) {
  const errors = [];

  if (typeof body.client !== 'string' || !body.client.trim()) {
    errors.push('Укажите клиента');
  }

  if (typeof body.item !== 'string' || !body.item.trim()) {
    errors.push('Укажите запчасть');
  }

  if (!Number.isInteger(body.quantity) || body.quantity <= 0) {
    errors.push('Количество должно быть целым числом больше нуля');
  }

  if (!['standard', 'fast'].includes(body.delivery)) {
    errors.push('Некорректный тип доставки');
  }

  return errors;
}

module.exports = { calcReadyHours, validate };
