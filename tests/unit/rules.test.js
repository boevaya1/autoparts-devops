const { calcReadyHours } = require('../../src/rules');

test('Обычная доставка → 120 часов', () => {
    expect(calcReadyHours('standard')).toBe(120);
});

test('Быстрая доставка → 48 часов', () => {
    expect(calcReadyHours('fast')).toBe(48);
});

test('Неизвестный тип доставки вызывает ошибку', () => {
    expect(() => calcReadyHours('unknown')).toThrow();
});
