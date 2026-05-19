/**
 * @file Главный модуль. Подключает обработчики событий формы и таблицы.
 * @module index
 */

import {
  addItem,
  calculateTotalItems,
  findItem,
  removeItem,
} from "./inventory.js";
import {
  removeItemRow,
  renderItem,
  showItemDetails,
  updateTotalCount,
} from "./ui.js";

/** @type {HTMLFormElement} */
const form = /** @type {HTMLFormElement} */ (
  document.getElementById("item-form")
);
/** @type {HTMLTableElement} */
const table = /** @type {HTMLTableElement} */ (
  document.getElementById("inventory-table")
);
/** @type {HTMLSelectElement} */
const categorySelect = /** @type {HTMLSelectElement} */ (
  document.getElementById("category")
);
/** @type {HTMLElement} */
const damageRow = /** @type {HTMLElement} */ (
  document.getElementById("damage-row")
);
/** @type {HTMLInputElement} */
const damageInput = /** @type {HTMLInputElement} */ (
  document.getElementById("damage")
);

/**
 * Сбрасывает сообщения об ошибках формы.
 * @returns {void}
 */
function clearFormErrors() {
  form.querySelectorAll(".form-row").forEach((row) => {
    row.classList.remove("invalid");
  });
  form.querySelectorAll(".error").forEach((el) => {
    el.textContent = "";
  });
}

/**
 * Устанавливает сообщение об ошибке для поля формы.
 * @param {string} fieldName - Имя поля.
 * @param {string} message - Текст ошибки.
 * @returns {void}
 */
function setFieldError(fieldName, message) {
  const field = form.elements.namedItem(fieldName);
  if (field instanceof HTMLElement) {
    field.closest(".form-row")?.classList.add("invalid");
  }
  const errorEl = form.querySelector(`.error[data-error-for="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Валидирует данные формы.
 * @param {Object} data - Данные формы.
 * @param {string} data.name - Название.
 * @param {string} data.category - Категория.
 * @param {string} data.rarity - Редкость.
 * @param {string} data.description - Описание.
 * @param {string} data.damage - Урон в виде строки.
 * @returns {boolean} `true`, если форма заполнена корректно.
 */
function validateForm(data) {
  let valid = true;

  if (!data.name || data.name.trim().length < 2) {
    setFieldError("name", "Название должно содержать минимум 2 символа");
    valid = false;
  }
  if (!data.category) {
    setFieldError("category", "Выберите категорию");
    valid = false;
  }
  if (!data.rarity) {
    setFieldError("rarity", "Выберите редкость");
    valid = false;
  }
  if (!data.description || data.description.trim().length < 3) {
    setFieldError(
      "description",
      "Описание должно содержать минимум 3 символа"
    );
    valid = false;
  }
  if (data.category === "weapon") {
    const dmg = Number(data.damage);
    if (!Number.isFinite(dmg) || dmg <= 0) {
      setFieldError("damage", "Урон должен быть положительным числом");
      valid = false;
    }
  }

  return valid;
}

/**
 * Создаёт предмет на основе данных формы и добавляет его в инвентарь и таблицу.
 * @param {Event} event - Событие отправки формы.
 * @returns {void}
 */
function addItemToInventory(event) {
  event.preventDefault();
  clearFormErrors();

  const formData = new FormData(form);
  const data = {
    name: String(formData.get("name") ?? "").trim(),
    category: String(formData.get("category") ?? ""),
    rarity: String(formData.get("rarity") ?? ""),
    description: String(formData.get("description") ?? "").trim(),
    damage: String(formData.get("damage") ?? ""),
  };

  if (!validateForm(data)) {
    return;
  }

  const item = addItem({
    name: data.name,
    category: /** @type {'armor'|'weapon'|'potion'} */ (data.category),
    rarity: /** @type {'common'|'uncommon'|'rare'|'legendary'} */ (data.rarity),
    description: data.description,
    damage: data.category === "weapon" ? Number(data.damage) : undefined,
  });

  renderItem(item);
  updateTotalCount(calculateTotalItems());

  form.reset();
  damageRow.hidden = true;
  damageInput.required = false;
}

/**
 * Обработчик кликов по таблице (делегирование).
 * Реагирует на нажатия на кнопках с `data-action="remove"`.
 * @param {MouseEvent} event - Событие клика.
 * @returns {Promise<void>}
 */
async function handleTableClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const button = target.closest('button[data-action="remove"]');
  if (!button) return;

  const id = button.getAttribute("data-id");
  if (!id) return;

  // Сначала плавно прячем строку, затем удаляем из массива
  await removeItemRow(id);
  removeItem(id);
  updateTotalCount(calculateTotalItems());
  showItemDetails(null);
}

/**
 * Обработчик наведения курсора на строку таблицы.
 * @param {MouseEvent} event - Событие mouseover.
 * @returns {void}
 */
function handleRowHover(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const row = target.closest("tr[data-id]");
  if (!row) return;

  const id = row.getAttribute("data-id");
  if (!id) return;

  const item = findItem(id);
  if (item) {
    showItemDetails(item);
  }
}

/**
 * Обработчик ухода курсора со строки таблицы.
 * @param {MouseEvent} event - Событие mouseout.
 * @returns {void}
 */
function handleRowLeave(event) {
  // Если курсор всё ещё в пределах <tbody>, ничего не делаем
  const related = event.relatedTarget;
  if (related instanceof Node && event.currentTarget instanceof Node) {
    if (event.currentTarget.contains(related)) return;
  }
  showItemDetails(null);
}

/**
 * Реагирует на смену категории: показывает поле "Урон" только для оружия.
 * @returns {void}
 */
function handleCategoryChange() {
  const isWeapon = categorySelect.value === "weapon";
  damageRow.hidden = !isWeapon;
  damageInput.required = isWeapon;
  if (!isWeapon) {
    damageInput.value = "";
  }
}

// ------------------- Подписки на события -------------------
form.addEventListener("submit", addItemToInventory);
categorySelect.addEventListener("change", handleCategoryChange);

// Делегирование клика на всю таблицу
table.addEventListener("click", handleTableClick);

// Наведение/уход для подсказки
table.addEventListener("mouseover", handleRowHover);
table.addEventListener("mouseout", handleRowLeave);

// Сброс ошибок при вводе
form.addEventListener("input", (e) => {
  const target = e.target;
  if (target instanceof HTMLElement) {
    const row = target.closest(".form-row");
    if (row) {
      row.classList.remove("invalid");
      const name = target.getAttribute("name");
      if (name) {
        const errorEl = form.querySelector(
          `.error[data-error-for="${name}"]`
        );
        if (errorEl) errorEl.textContent = "";
      }
    }
  }
});

// Стартовое состояние счётчика
updateTotalCount(calculateTotalItems());
