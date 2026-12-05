import { onMounted, onUnmounted, ref } from 'vue'

export function useScrollSpy (sectionIds: string[], offset = 100) {
  const activeId = ref<string>(sectionIds[0] ?? '')

  // While a click-triggered smooth scroll is running, keep the clicked id
  let lockedId: string | null = null
  let unlockTimer: ReturnType<typeof setTimeout> | undefined

  const unlock = () => {
    lockedId = null
    clearTimeout(unlockTimer)
    onScroll()
  }

  const onScroll = () => {
    if (lockedId) {
      activeId.value = lockedId
      clearTimeout(unlockTimer)
      unlockTimer = setTimeout(unlock, 150) // fallback when scrollend is unsupported
      return
    }

    // Some sections can't reach the top (page bottom); treat the bottom as the last section
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    const lastId = sectionIds[sectionIds.length - 1]
    if (atBottom && lastId && document.querySelector(`#${lastId}`)) {
      activeId.value = lastId
      return
    }

    // small tolerance: smooth scroll can stop a fraction of a pixel short
    const scrollPosition = window.scrollY + offset + 8

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const id = sectionIds[i]
      if (!id) {
        continue
      }
      const element = document.querySelector(`#${id}`)
      if (element && element.getBoundingClientRect().top + window.scrollY <= scrollPosition) {
        activeId.value = id
        return
      }
    }

    activeId.value = sectionIds[0] ?? ''
  }

  const scrollTo = (id: string) => {
    const element = document.querySelector(`#${id}`)
    if (!element) {
      return
    }

    const top = element.getBoundingClientRect().top + window.scrollY - offset
    lockedId = id
    activeId.value = id
    clearTimeout(unlockTimer)
    unlockTimer = setTimeout(unlock, 1500)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', unlock)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('scrollend', unlock)
    clearTimeout(unlockTimer)
  })

  return { activeId, scrollTo }
}
