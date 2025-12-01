const selector = {
  MENU_ITEM_SELECTOR: '[data-menu-item]',
  MENU_ITEM_BACK_SELECTOR: '[data-menu-item-back]',
  SUB_MENU_SELECTOR: '[data-sub-menu]',
  HEADER_MENU: '#header-group',
  SUB_MENU_BACK_SELECTOR: '[data-sub-menu-item-back]',
  HAMBURGER_MENU: '[data-hamburger-menu]',
  MENU_SLIDEOUT: '[data-menu-slideout]',
  MENU_OVERLAY: '[menu-overlay]',
  NAV_MENU_SELECTOR: '#header-main-nav',
  DATA_ATTRIBUTE_ACTIVE: 'active'
}

class MenuSlideout extends HTMLElement {
  constructor() {
    super()

    this.menuItems = Array.from(this.querySelectorAll(selector.MENU_ITEM_SELECTOR) || [])
    this.headerMenu = document.querySelector(selector.HEADER_MENU)
    this.subMenuItems = Array.from(this.querySelectorAll(selector.SUB_MENU_SELECTOR) || [])
    this.menuSlideOut = this.querySelector(selector.MENU_SLIDEOUT)
    this.menuOverlay = this.querySelector(selector.MENU_OVERLAY)
    this.hamburgerMenu = document.querySelector(selector.HAMBURGER_MENU)
    this.navMenu = document.querySelector(selector.NAV_MENU_SELECTOR)

    this.menuBackButtons = Array.from(this.querySelectorAll(selector.MENU_ITEM_BACK_SELECTOR) || [])
    this.subBackButtons = Array.from(this.querySelectorAll(selector.SUB_MENU_BACK_SELECTOR) || [])

    this.activeMenuItem = null
    this.activeSubMenuItem = null
  }

  connectedCallback() {
    this.initializeMenu()
    this.initializeSubMenu()
    this.hamburgerToggle()
  }

  initializeMenu() {
    if (!this.menuItems.length) return

    this.menuItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation()
    
        this.activeMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)

        item.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        this.activeMenuItem = item
      })
    })

    this.menuBackButtons?.forEach((menuItem) => {
      menuItem.addEventListener('click', (e) => {
        e.stopPropagation()
        this.activeMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
      })
    })
  }

  initializeSubMenu() {
    if (!this.subMenuItems.length) return

    this.subMenuItems.forEach((subMenu) => {
      subMenu.addEventListener('click', (e) => {
        e.stopPropagation()

        this.activeSubMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        subMenu.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        this.activeSubMenuItem = subMenu
      })
    })

    if (this.subBackButtons) {
      this.subBackButtons.forEach((subMenu) => {
        subMenu.addEventListener('click', (e) => {
          e.stopPropagation()
          this.activeSubMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        })
      })
    }
  }

  hamburgerToggle() {
    this.hamburgerMenu?.addEventListener('click', () => {
      this.hamburgerMenu?.classList.toggle(selector.DATA_ATTRIBUTE_ACTIVE)

      if(this.hamburgerMenu?.classList.contains(selector.DATA_ATTRIBUTE_ACTIVE)) {
        this.navMenu?.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        this.headerMenu?.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        this.menuOverlay?.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        this.menuSlideOut?.classList.add(selector.DATA_ATTRIBUTE_ACTIVE)
        document.body.style.overflow = 'hidden'
      } else {
        this.menuSlideOut?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        this.activeMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        this.navMenu?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        this.headerMenu?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        this.menuOverlay?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        this.activeSubMenuItem?.classList.remove(selector.DATA_ATTRIBUTE_ACTIVE)
        document.body.style.overflow = 'auto'
      }
    })
  }
}

customElements.define('menu-slideout', MenuSlideout);