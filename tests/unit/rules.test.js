const { calcReadyHours, validate } = require('../../src/rules');

describe('calcReadyHours — срок готовности, ч', () => {
  test('обычная → 120', () => {
    expect(calcReadyHours('standard')).toBe(120);
  });

  test('быстрая → 48', () => {
    expect(calcReadyHours('fast')).toBe(48);
  });

  test('неизвестное значение — ошибка', () => {
    expect(() => calcReadyHours('abc')).toThrow();
  });
});

describe('validate — проверка данных', () => {
  test('правильная запись — ошибок нет', () => {
    const body = { client: 'Махмудов Рустам', item: 'Колодки тормозные', quantity: 4, delivery: 'standard' };
    expect(validate(body)).toEqual([]);
  });

  test('пустая запись — 4 ошибки', () => {
    expect(validate({})).toHaveLength(4);
  });
});
