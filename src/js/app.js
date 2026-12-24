require('../css/style.css');

class Popover {
  constructor(element) {
    this.element = element;
    this.title = element.dataset.title || '';
    this.content = element.dataset.content || '';
    this.popover = null;
    this.isOpen = false;

    this.element.addEventListener('click', () => this.toggle());
    document.addEventListener('click', (e) => {
      if (this.isOpen && !this.element.contains(e.target) && !this.popover.contains(e.target)) {
        this.hide();
      }
    });
  }

  create() {
    const popover = document.createElement('div');
    popover.className = 'popover top';
    popover.innerHTML = `
      <div class="popover-arrow"></div>
      <h3 class="popover-header">${this.title}</h3>
      <div class="popover-body">${this.content}</div>
    `;
    document.body.appendChild(popover);
    this.popover = popover;
  }

  position() {
    const rect = this.element.getBoundingClientRect();
    const popRect = this.popover.getBoundingClientRect();

    // Центрируем по горизонтали, показываем сверху
    const left = rect.left + rect.width / 2 - popRect.width / 2;
    const top = rect.top - popRect.height - 10; // 10px отступ

    this.popover.style.left = `${left}px`;
    this.popover.style.top = `${top}px`;
  }

  show() {
    if (!this.popover) this.create();
    this.popover.style.display = 'block';
    this.position();
    this.isOpen = true;
  }

  hide() {
    if (this.popover) this.popover.style.display = 'none';
    this.isOpen = false;
  }

  toggle() {
    this.isOpen ? this.hide() : this.show();
  }
}

// Инициализация всех элементов с data-title и data-content
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-title][data-content]').forEach(el => new Popover(el));
});