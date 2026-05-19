/**
 * @file Вспомогательные функции.
 * @module utils
 */

/**
 * Генерирует уникальный идентификатор на основе времени и случайного числа.
 * @returns {string} Уникальный идентификатор.
 */
export function generateId() {
  return (
    Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8)
  );
}

/**
 * Словарь читаемых названий категорий на русском.
 * @type {Record<string, string>}
 */
export const CATEGORY_LABELS = {
  armor: "Броня",
  weapon: "Оружие",
  potion: "Зелье",
};

/**
 * Словарь читаемых названий редкостей на русском.
 * @type {Record<string, string>}
 */
export const RARITY_LABELS = {
  common: "Обычный",
  uncommon: "Необычный",
  rare: "Редкий",
  legendary: "Легендарный",
};

/**
 * Возвращает CSS-класс строки таблицы по редкости предмета.
 * Используется для подсветки (легендарные — золотые, обычные — серые и т. д.).
 * @param {string} rarity - Редкость предмета.
 * @returns {string} CSS-класс строки.
 */
export function getRarityClass(rarity) {
  return `rarity-${rarity}`;
}

/**
 * Возвращает читаемое название категории.
 * @param {string} category - Ключ категории.
 * @returns {string} Локализованное название категории.
 */
export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category;
}

/**
 * Возвращает читаемое название редкости.
 * @param {string} rarity - Ключ редкости.
 * @returns {string} Локализованное название редкости.
 */
export function getRarityLabel(rarity) {
  return RARITY_LABELS[rarity] ?? rarity;
}
