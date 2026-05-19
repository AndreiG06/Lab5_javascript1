/**
 * @file Модуль работы с пользовательским интерфейсом.
 * @module ui
 */

import { Weapon } from "./classes.js";
import {
  getCategoryLabel,
  getRarityClass,
  getRarityLabel,
} from "./utils.js";

/**
 * Длительность анимации удаления строки в миллисекундах.
 * Должна совпадать с CSS-переходом `.inventory-table tbody tr`.
 * @constant {number}
 */
const REMOVE_ANIMATION_MS = 400;

/**
 * Кешированные ссылки на DOM-элементы.
 */
const dom = {
  /** @type {HTMLTableSectionElement} */
  tbody: /** @type {HTMLTableSectionElement} */ (
    document.getElementById("inventory-body")
  ),
  /** @type {HTMLElement} */
  totalCount: /** @type {HTMLElement} */ (
    document.getElementById("total-count")
  ),
  /** @type {HTMLElement} */
  details: /** @type {HTMLElement} */ (
    document.getElementById("item-details")
  ),
};

/**
 * Создаёт строку таблицы для предмета.
 * @param {import('./classes.js').Item} item - Предмет.
 * @returns {HTMLTableRowElement} Готовая строка таблицы.
 */
export function createItemRow(item) {
  const row = document.createElement("tr");
  row.dataset.id = item.id;
  row.classList.add(getRarityClass(item.rarity));

  // Название
  const nameCell = document.createElement("td");
  nameCell.textContent = item.name;
  row.appendChild(nameCell);

  // Категория
  const categoryCell = document.createElement("td");
  categoryCell.textContent = getCategoryLabel(item.category);
  row.appendChild(categoryCell);

  // Редкость
  const rarityCell = document.createElement("td");
  rarityCell.textContent = getRarityLabel(item.rarity);
  row.appendChild(rarityCell);

  // Урон (только для оружия — автоматический вызов attack())
  const damageCell = document.createElement("td");
  if (item instanceof Weapon) {
    damageCell.textContent = item.attack();
  } else {
    damageCell.textContent = "—";
  }
  row.appendChild(damageCell);

  // Кнопка удаления
  const actionCell = document.createElement("td");
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.classList.add("btn", "btn--danger", "remove-btn");
  removeBtn.textContent = "Удалить";
  removeBtn.dataset.action = "remove";
  removeBtn.dataset.id = item.id;
  actionCell.appendChild(removeBtn);
  row.appendChild(actionCell);

  return row;
}

/**
 * Добавляет строку с предметом в таблицу.
 * @param {import('./classes.js').Item} item - Предмет.
 * @returns {void}
 */
export function renderItem(item) {
  const row = createItemRow(item);
  dom.tbody.appendChild(row);
}

/**
 * Удаляет строку таблицы с анимацией плавного исчезновения.
 * @param {string} id - Идентификатор предмета.
 * @returns {Promise<void>} Промис, который резолвится после удаления строки.
 */
export function removeItemRow(id) {
  return new Promise((resolve) => {
    const row = dom.tbody.querySelector(`tr[data-id="${id}"]`);
    if (!row) {
      resolve();
      return;
    }
    row.classList.add("removing");
    setTimeout(() => {
      row.remove();
      resolve();
    }, REMOVE_ANIMATION_MS);
  });
}

/**
 * Обновляет отображение общего количества предметов.
 * @param {number} total - Текущее количество предметов.
 * @returns {void}
 */
export function updateTotalCount(total) {
  dom.totalCount.textContent = String(total);
}

/**
 * Отображает подробное описание предмета в блоке деталей.
 * @param {import('./classes.js').Item|null} item - Предмет или `null` для очистки блока.
 * @returns {void}
 */
export function showItemDetails(item) {
  if (!item) {
    dom.details.textContent =
      "Наведите курсор на строку таблицы, чтобы увидеть подробное описание.";
    return;
  }

  dom.details.innerHTML = "";

  const title = document.createElement("strong");
  title.textContent = item.name;

  const meta = document.createElement("span");
  meta.textContent = ` (${getCategoryLabel(item.category)}, ${getRarityLabel(
    item.rarity
  )})`;

  const desc = document.createElement("p");
  desc.style.margin = "6px 0 0";
  desc.textContent = item.description;

  dom.details.append(title, meta, desc);

  if (item instanceof Weapon) {
    const dmg = document.createElement("p");
    dmg.style.margin = "4px 0 0";
    dmg.textContent = item.attack();
    dom.details.appendChild(dmg);
  }
}
