/**
 * @file Классы предметов инвентаря.
 * @module classes
 */

/**
 * Базовый класс предмета инвентаря.
 */
export class Item {
  /**
   * Создаёт экземпляр предмета.
   * @param {Object} params - Параметры предмета.
   * @param {string} params.id - Уникальный идентификатор предмета.
   * @param {string} params.name - Название предмета.
   * @param {('armor'|'weapon'|'potion')} params.category - Категория предмета.
   * @param {('common'|'uncommon'|'rare'|'legendary')} params.rarity - Редкость предмета.
   * @param {string} params.description - Описание предмета.
   */
  constructor({ id, name, category, rarity, description }) {
    /** @type {string} */
    this.id = id;
    /** @type {string} */
    this.name = name;
    /** @type {('armor'|'weapon'|'potion')} */
    this.category = category;
    /** @type {('common'|'uncommon'|'rare'|'legendary')} */
    this.rarity = rarity;
    /** @type {string} */
    this.description = description;
  }

  /**
   * Возвращает строку с информацией о предмете.
   * @returns {string} Сводная информация о предмете.
   */
  getInfo() {
    return `${this.name} [${this.category}, ${this.rarity}] — ${this.description}`;
  }
}

/**
 * Класс оружия. Наследуется от {@link Item}.
 * @extends Item
 */
export class Weapon extends Item {
  /**
   * Создаёт экземпляр оружия.
   * @param {Object} params - Параметры оружия.
   * @param {string} params.id - Уникальный идентификатор предмета.
   * @param {string} params.name - Название предмета.
   * @param {('common'|'uncommon'|'rare'|'legendary')} params.rarity - Редкость предмета.
   * @param {string} params.description - Описание предмета.
   * @param {number} params.damage - Урон оружия.
   */
  constructor({ id, name, rarity, description, damage }) {
    super({ id, name, category: "weapon", rarity, description });
    /** @type {number} */
    this.damage = damage;
  }

  /**
   * Возвращает сообщение об атаке.
   * @returns {string} Текстовое сообщение вида "Оружие {name} нанесло {damage} урона!".
   */
  attack() {
    return `Оружие ${this.name} нанесло ${this.damage} урона!`;
  }
}
