const selectors = {
  MEGA_MENU_ITEM_SELECTOR: '[data-mega-menu-item]',
  MEGA_MENU_DROPDOWN_SELECTOR: '[data-mega-menu-dropdown]',
  MEGA_MENU_DROPDOWN_ITEM_SELECTOR: '[data-mega-menu-dropdown-item]',
  DATA_ATTRIBUTE_ACTIVE: 'data-active'
}

class MenuNavigation extends HTMLElement{
  constructor () {
    super()
    this.menuItems = Array.from(this.querySelectorAll(selectors.MEGA_MENU_ITEM_SELECTOR) || [])
    this.menuDropdown = this.querySelector(selectors.MEGA_MENU_DROPDOWN_SELECTOR)
    this.menuDropdownItems = Array.from(this.menuDropdown?.querySelectorAll(selectors.MEGA_MENU_DROPDOWN_ITEM_SELECTOR) || []) 
  }

  connectedCallback () {
    this.initialize()
  }

  initialize() {
    if (!this.menuItems.length || !this.menuDropdown || !this.menuDropdownItems?.length) return

    this.menuItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        this.attachMenuItem(item)
        this.classList.add('active')
      })

      item.addEventListener('mouseleave', () => {
        this.resetDropdown()
        this.classList.remove('active')
      })
    })

    this.menuDropdownItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        this.attachDropdownItems(item)
        this.classList.add('active')
      })
      item.addEventListener('mouseleave', () => {
        this.resetDropdown()
        this.classList.remove('active')
      })
    })
  }

  attachDropdownItems(item) {
    item.classList.add('active')
    const menuActive = this.menuItems.find((menuItem) => {
      return item.dataset.handle === menuItem.dataset.handle
    })
    menuActive?.classList.add(selectors.DATA_ATTRIBUTE_ACTIVE)
    requestAnimationFrame(() => {
        this.menuDropdown.style.height = `${item.firstElementChild.scrollHeight}px`
    })
  }

  resetDropdown() {
    this.menuDropdown.style.height = '0px'
    this.menuDropdownItems.forEach(item => {
      item.classList.remove('active')
    })

    this.menuItems.forEach(item => {
      item.classList.remove(selectors.DATA_ATTRIBUTE_ACTIVE)
    })
  }

  attachMenuItem(item) {
    const menuItemHandle = item.dataset.handle
    const menuDropdownItems = this.menuDropdownItems
    item.classList.add(selectors.DATA_ATTRIBUTE_ACTIVE)
    const dropdownActive = menuDropdownItems.find(dropdownItem => dropdownItem?.dataset.handle === menuItemHandle )
    menuDropdownItems.forEach(item => {
      item.classList.remove('active')
    })
    dropdownActive.classList.add('active')
    this.menuDropdown.style.height = `${dropdownActive?.firstElementChild.scrollHeight || 0}px`
  }
}

customElements.define('menu-navigation', MenuNavigation)