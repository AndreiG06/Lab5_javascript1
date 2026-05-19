/**
 * @file Модуль работы с массивом предметов инвентаря.
 * @module inventory
 */

import { Item, Weapon } from "./classes.js";
import { generateId } from "./utils.js";

/**
 * Массив предметов в инвентаре.
 * @type {Array<Item>}
 */
const inventory = [];

/**
 * Возвращает текущий массив предметов (только для чтения).
 * @returns {ReadonlyArray<Item>} Текущее содержимое инвентаря.
 */
export function getInventory() {
  return inventory;
}

/**
 * Создаёт новый предмет на основе данных формы и добавляет его в инвентарь.
 * Если категория `weapon`, создаётся экземпляр {@link Weapon}.
 * @param {Object} data - Данные нового предмета.
 * @param {string} data.name - Название.
 * @param {('armor'|'weapon'|'potion')} data.category - Категория.
 * @param {('common'|'uncommon'|'rare'|'legendary')} data.rarity - Редкость.
 * @param {string} data.description - Описание.
 * @param {number} [data.damage] - Урон (для оружия).
 * @returns {Item} Созданный предмет.
 */
export function addItem({ name, category, rarity, description, damage }) {
  const id = generateId();

  /** @type {Item} */
  let item;
  if (category === "weapon") {
    item = new Weapon({
      id,
      name,
      rarity,
      description,
      damage: Number(damage) || 0,
    });
  } else {
    item = new Item({ id, name, category, rarity, description });
  }

  inventory.push(item);
  return item;
}

/**
 * Удаляет предмет из инвентаря по идентификатору.
 * @param {string} id - Идентификатор удаляемого предмета.
 * @returns {boolean} `true`, если предмет был найден и удалён.
 */
export function removeItem(id) {
  const index = inventory.findIndex((it) => it.id === id);
  if (index === -1) return false;
  inventory.splice(index, 1);
  return true;
}

/**
 * Находит предмет инвентаря по идентификатору.
 * @param {string} id - Идентификатор.
 * @returns {Item|undefined} Найденный предмет или `undefined`.
 */
export function findItem(id) {
  return inventory.find((it) => it.id === id);
}

/**
 * Подсчитывает общее количество предметов в инвентаре.
 * @returns {number} Общее количество предметов.
 */
export function calculateTotalItems() {
  return inventory.length;
}
