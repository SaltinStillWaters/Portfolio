<template>
  <header
    ref="headerRef"
    class="appbar"
    :class="{ 'is-scrolled': isScrolled, 'is-hidden': isHidden, 'is-loaded': isLoaded, 'is-open': mobileOpen }"
  >
    <nav aria-label="Main navigation" class="nav-inner">
      <a class="logo" href="#about" @click.prevent="go('about')">
        <span aria-hidden="true" class="logo-mark">MP</span>
        <span class="logo-text">Mychal</span>
      </a>

      <div
        ref="linksRef"
        class="links"
        @mouseleave="hoverStyle = { ...hoverStyle, opacity: '0' }"
      >
        <span aria-hidden="true" class="pill hover-pill" :style="hoverStyle" />
        <span aria-hidden="true" class="pill active-pill" :style="activeStyle" />
        <button
          v-for="item in items"
          :key="item.id"
          :aria-current="activeId === item.id ? 'page' : undefined"
          class="nav-btn"
          :class="{ active: activeId === item.id }"
          :data-nav-id="item.id"
          @click="go(item.id)"
          @focus="onHover"
          @mouseenter="onHover"
        >
          {{ item.label }}
        </button>
      </div>

      <a class="hire-btn" href="#contact" @click.prevent="go('contact')">Hire me</a>

      <button
        aria-controls="mobile-nav"
        :aria-expanded="mobileOpen"
        aria-label="Toggle navigation menu"
        class="burger"
        @click="mobileOpen = !mobileOpen"
      >
        <span /><span />
      </button>

      <span aria-hidden="true" class="progress" :style="{ transform: `scaleX(${progress})` }" />
    </nav>

    <transition name="sheet">
      <div v-show="mobileOpen" id="mobile-nav" class="sheet">
        <button
          v-for="(item, i) in items"
          :key="item.id"
          class="sheet-btn"
          :class="{ active: activeId === item.id }"
          :style="{ transitionDelay: mobileOpen ? `${60 + i * 40}ms` : '0ms' }"
          @click="go(item.id)"
        >
          {{ item.label }}
        </button>
        <a class="hire-btn sheet-hire" href="#contact" @click.prevent="go('contact')">Hire me</a>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
  import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
  import { useScrollSpy } from '@/composables/useScrollSpy'

  const items = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'resume', label: 'Resume' },
  ]

  const { activeId, scrollTo } = useScrollSpy(items.map(i => i.id), 96)

  const headerRef = ref<HTMLElement | null>(null)
  const linksRef = ref<HTMLElement | null>(null)
  const mobileOpen = ref(false)
  const isScrolled = ref(false)
  const isHidden = ref(false)
  const isLoaded = ref(false)
  const progress = ref(0)

  type PillStyle = { transform: string, width: string, opacity: string }
  const hidden: PillStyle = { transform: 'translateX(0)', width: '0px', opacity: '0' }
  const activeStyle = ref<PillStyle>({ ...hidden })
  const hoverStyle = ref<PillStyle>({ ...hidden })

  function pillFor (el: HTMLElement | null): PillStyle {
    if (!el) return { ...hidden }
    return { transform: `translateX(${el.offsetLeft}px)`, width: `${el.offsetWidth}px`, opacity: '1' }
  }

  function updateActive () {
    const el = linksRef.value?.querySelector<HTMLElement>(`[data-nav-id="${activeId.value}"]`) ?? null
    activeStyle.value = pillFor(el)
  }

  function onHover (e: Event) {
    hoverStyle.value = pillFor(e.currentTarget as HTMLElement)
  }

  function go (id: string) {
    mobileOpen.value = false
    scrollTo(id)
  }

  let lastY = 0
  let ticking = false
  function onScroll () {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      isScrolled.value = y > 20
      progress.value = max > 0 ? Math.min(1, y / max) : 0
      // hide when scrolling down past the hero; show on any upward scroll
      if (!mobileOpen.value && !pointerNearTop && Math.abs(y - lastY) > 6) {
        isHidden.value = y > lastY && y > 300
      }
      lastY = y
      ticking = false
    })
  }

  // Reveal the bar when the pointer nears the top edge; keep it while hovered
  let pointerNearTop = false
  function onMouseMove (e: MouseEvent) {
    pointerNearTop = e.clientY < 90
    if (pointerNearTop) isHidden.value = false
  }

  function onKeydown (e: KeyboardEvent) {
    if (e.key === 'Escape') mobileOpen.value = false
  }

  function onDocumentClick (e: MouseEvent) {
    if (mobileOpen.value && !headerRef.value?.contains(e.target as Node)) mobileOpen.value = false
  }

  function onResize () {
    nextTick(updateActive)
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('click', onDocumentClick)
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    onScroll()
    requestAnimationFrame(() => {
      isLoaded.value = true
      nextTick(updateActive)
    })
    // fonts can shift link widths after load
    document.fonts?.ready.then(updateActive)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('click', onDocumentClick)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('mousemove', onMouseMove)
    document.body.style.overflow = ''
  })

  watch(activeId, () => nextTick(updateActive))
  watch(mobileOpen, open => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) isHidden.value = false
  })
</script>

<style scoped>
.appbar {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: sticky;
  top: 16px;
  z-index: 100;
  width: fit-content;
  max-width: calc(100% - 32px);
  margin: 16px auto;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  border: 1px solid rgba(0, 0, 0, 0.07);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  opacity: 0;
  transform: translateY(-140%);
  transition: transform 0.5s var(--ease), opacity 0.5s ease,
    background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
  will-change: transform;
}

.appbar.is-loaded { opacity: 1; transform: translateY(0); }

.appbar.is-scrolled {
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.appbar.is-loaded.is-hidden { transform: translateY(calc(-100% - 24px)); }

.nav-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 60px;
  padding: 0 8px 0 10px;
  transition: height 0.35s var(--ease), padding 0.35s var(--ease);
}

.appbar.is-scrolled .nav-inner { height: 52px; padding: 0 6px 0 8px; }

/* logo */
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 8px;
  color: var(--ink);
  text-decoration: none;
}

.logo-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  transition: transform 0.35s var(--ease), width 0.35s var(--ease), height 0.35s var(--ease);
}

.logo:hover .logo-mark { transform: rotate(-8deg) scale(1.06); }
.appbar.is-scrolled .logo-mark { width: 30px; height: 30px; }

.logo-text { font-weight: 700; font-size: 1.05rem; }

/* links + gliding pills */
.links { position: relative; display: flex; align-items: center; }

.pill {
  position: absolute;
  top: 50%;
  left: 0;
  height: 36px;
  margin-top: -18px;
  border-radius: 999px;
  pointer-events: none;
  transition: transform 0.4s var(--ease), width 0.4s var(--ease), opacity 0.25s ease;
}

.hover-pill { background: rgba(0, 0, 0, 0.05); }
.active-pill { background: rgba(226, 85, 43, 0.14); }

.nav-btn {
  position: relative;
  z-index: 1;
  height: 40px;
  padding: 0 16px;
  border: none;
  background: transparent;
  color: #5a5d66;
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.25s ease;
}

.nav-btn:hover, .nav-btn:focus-visible, .nav-btn.active { color: var(--ink); }
.nav-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: -2px; border-radius: 999px; }

/* CTA */
.hire-btn {
  display: inline-flex;
  align-items: center;
  height: 40px;
  margin-left: 6px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--primary);
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(226, 85, 43, 0.3);
  transition: transform 0.25s var(--ease), box-shadow 0.25s ease, background-color 0.25s ease;
}

.hire-btn:hover {
  background: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(226, 85, 43, 0.4);
}

.hire-btn:active { transform: translateY(0) scale(0.97); }

/* scroll progress */
.progress {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: var(--primary);
  transform-origin: left;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.appbar.is-scrolled .progress { opacity: 0.9; }

/* burger (mobile) */
.burger {
  display: none;
  position: relative;
  width: 40px;
  height: 40px;
  margin-left: auto;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}

.burger span {
  position: absolute;
  left: 11px;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--ink);
  transition: transform 0.35s var(--ease);
}

.burger span:first-child { transform: translateY(-4px); }
.burger span:last-child { transform: translateY(4px); }
.appbar.is-open .burger span:first-child { transform: rotate(45deg); }
.appbar.is-open .burger span:last-child { transform: rotate(-45deg); }

/* mobile sheet */
.sheet {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.07);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  transform-origin: top center;
}

.sheet-btn {
  padding: 14px 16px;
  border: none;
  border-radius: 14px;
  background: transparent;
  color: #5a5d66;
  font: inherit;
  font-size: 1rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: opacity 0.3s ease, transform 0.35s var(--ease), background-color 0.2s ease, color 0.2s ease;
}

.sheet-btn.active, .sheet-btn:hover { color: var(--ink); background: rgba(226, 85, 43, 0.1); }

.sheet-hire { justify-content: center; height: 48px; margin: 8px 0 0; }

.sheet-enter-active, .sheet-leave-active { transition: opacity 0.25s ease, transform 0.35s var(--ease); }
.sheet-enter-from, .sheet-leave-to { opacity: 0; transform: translateY(-8px) scale(0.98); }
.sheet-enter-from .sheet-btn { opacity: 0; transform: translateY(-6px); }

@media (max-width: 768px) {
  .appbar { width: calc(100% - 32px); }
  .links, .nav-inner > .hire-btn { display: none; }
  .burger { display: block; }
}

@media (prefers-reduced-motion: reduce) {
  .appbar, .appbar *, .sheet, .sheet * { transition-duration: 0.01ms !important; }
}
</style>
