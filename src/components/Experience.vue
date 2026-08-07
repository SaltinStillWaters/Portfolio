<template>
  <section class="experience-section">
    <v-container>
      <!-- HEADER -->
      <div class="section-header">
        <h2>
          My <span class="accent">Experience</span>
        </h2>

        <p class="subtitle">
          Internships and key milestones.
        </p>
      </div>

      <!-- INTERNSHIPS -->
      <div class="internships">
        <article
          v-for="(internship, iIdx) in internships"
          :key="iIdx"
          class="internship-card"
          :class="{ expanded: expanded[iIdx] }"
        >
          <button
            :aria-controls="`internship-${iIdx}`"
            :aria-expanded="expanded[iIdx]"
            class="internship-header"
            @click="toggle(iIdx)"
          >
            <div class="internship-title">
              <h3>
                <span class="accent">{{ internship.company }}</span>
              </h3>

              <p class="internship-role">
                {{ internship.role }}
              </p>
            </div>

            <v-icon
              class="chevron"
              size="32"
            >
              {{ expanded[iIdx] ? 'mdi-chevron-up' : 'mdi-chevron-down' }}
            </v-icon>
          </button>

          <div
            :id="`internship-${iIdx}`"
            class="timeline-wrapper"
            :class="{ expanded: expanded[iIdx] }"
          >
            <div class="timeline">
              <div
                v-for="(item, mIdx) in internship.items"
                :key="mIdx"
                :ref="(el) => setItemRef(el as HTMLElement, iIdx, mIdx)"
                class="timeline-item"
                :class="{ 'is-visible': visibleItems[flatIndex(iIdx, mIdx)] }"
              >
                <div class="timeline-content">
                  <h4>{{ item.title }}</h4>
                  <p class="date">{{ item.date }}</p>
                </div>

                <div class="timeline-center">
                  <div class="dot" />
                </div>

                <div class="timeline-description">
                  <p v-html="item.description" />
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </v-container>
  </section>
</template>

<script setup lang="ts">
  import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

  interface InternshipItem {
    title: string
    date: string
    description: string
  }

  interface Internship {
    company: string
    role: string
    items: InternshipItem[]
  }

  const internships: Internship[] = [
    {
      company: 'Circuit Solutions Inc.',
      role: 'Junior Web Developer · Dec 2025 – Mar 2026',
      items: [
        {
          title: 'Onboarding',
          date: 'Dec 2025 – Jan 2026',
          description: 'I was introduced to the company\'s workflow, tools, and development practices. During this time, I also learned the core technologies used by the team, including <strong>Vuetify</strong> and <strong>Laravel</strong>.',
        },
        {
          title: 'Project Assignment',
          date: 'Jan 2026',
          description: 'After onboarding, I was assigned to a web development project and introduced to the system\'s goals and requirements.',
        },
        {
          title: 'Design Phase',
          date: 'Jan 2026 – Feb 2026',
          description: 'I joined weekly stakeholder meetings where we presented the website prototype and gathered feedback to refine the design and improve the overall user experience.',
        },
        {
          title: 'Implementation Phase',
          date: 'March 2026',
          description: 'I implemented the approved prototype using <strong>Vue.js</strong> and <strong>Vuetify</strong>, building responsive UI components with <strong>JavaScript</strong>, <strong>HTML</strong>, and <strong>CSS</strong>.',
        },
      ],
    },
    {
      company: 'The Blocklabs Inc.',
      role: 'Software Developer · May 2026 – Aug 2026',
      items: [
        {
          title: 'First Project',
          date: 'May 2026',
          description: 'Became a main contributor to an educational website teaching AI and Blockchain Technology.',
        },
        {
          title: 'First nation-wide hackathon',
          date: 'June 2026',
          description: 'Developed a blockchain-integrated app regarding payments and won 1st runner-up at the Stellar PH Hackathon.',
        },
        {
          title: 'Second nation-wide hackathon',
          date: 'June 2026',
          description: 'Developed another blockchain-integrated app regarding escrows and became the track winner for the payments category.',
        },
        {
          title: 'First global hackathon',
          date: 'July 2026',
          description: 'Architected and pitched a Web3 application, outperforming 50 competing teams in the national qualifiers to represent the Philippines at the global finals.',
        },
      ],
    },
  ]

  const totalItems = internships.reduce((sum, internship) => sum + internship.items.length, 0)
  const visibleItems = ref<boolean[]>(Array.from({ length: totalItems }, () => false))
  const expanded = ref<boolean[]>(internships.map(() => true))

  function flatIndex (iIdx: number, mIdx: number): number {
    let index = 0
    for (let i = 0; i < iIdx; i++) {
      index += internships[i]!.items.length
    }
    return index + mIdx
  }

  function toggle (index: number) {
    expanded.value[index] = !expanded.value[index]
  }

  let observer: IntersectionObserver | null = null
  const itemRefs = ref<(HTMLElement | null)[]>([])

  function setItemRef (el: HTMLElement | null, iIdx: number, mIdx: number) {
    if (el) {
      itemRefs.value[flatIndex(iIdx, mIdx)] = el
    }
  }

  function observeAll () {
    if (!observer) return
    for (const el of itemRefs.value) {
      if (el) observer.observe(el)
    }
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement
            const index = Number(target.dataset.index)
            if (!Number.isNaN(index)) {
              visibleItems.value[index] = true
            }
          }
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' },
    )

    for (const [i, el] of itemRefs.value.entries()) {
      if (el) {
        el.dataset.index = String(i)
        observer.observe(el)
      }
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  watch(expanded, () => {
    nextTick(() => {
      setTimeout(() => observeAll(), 100)
    })
  }, { deep: true })
</script>

<style scoped>
.experience-section {
  padding: 120px 0;
}

/* HEADER */
.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-size: clamp(28px, 5vw, 42px);
  font-weight: 700;
}

.subtitle {
  margin-top: 12px;
  color: #7b8794;
  font-size: 16px;
}

.accent {
  color: #ff7a2f;
}

/* INTERNSHIP CARDS */
.internships {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.internship-card {
  background: white;
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.internship-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px;
  background: transparent;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.internship-header:hover,
.internship-header:focus-visible {
  background: rgba(255, 122, 47, 0.04);
}

.internship-title h3 {
  font-size: clamp(22px, 4vw, 30px);
  font-weight: 700;
  margin: 0;
}

.internship-role {
  margin: 8px 0 0;
  color: #7b8794;
  font-size: 16px;
}

.chevron {
  color: #ff7a2f;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

/* TIMELINE WRAPPER */
.timeline-wrapper {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.4s ease;
}

.timeline-wrapper.expanded {
  max-height: 1200px;
  opacity: 1;
}

/* TIMELINE */
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 70px;
  padding: 20px 32px 60px;
}

/* vertical line */
.timeline::before {
  content: "";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 0;
  bottom: 0;
  width: 2px;
  background: #cfd6e0;
}

/* ITEM */
.timeline-item {
  display: grid;
  grid-template-columns: 1fr 120px 1fr;
  align-items: center;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.timeline-item.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.timeline-content {
  text-align: right;
  padding-right: 40px;
}

.timeline-content h4 {
  font-size: 22px;
  font-weight: 600;
}

.date {
  margin-top: 6px;
  color: #8a94a6;
}

/* CENTER */
.timeline-center {
  display: flex;
  justify-content: center;
  position: relative;
}

.dot {
  width: 20px;
  height: 20px;
  background: #ff7a2f;
  border-radius: 50%;
  border: 4px solid white;
  z-index: 2;
  box-shadow: 0 0 0 4px rgba(255, 122, 47, 0.15);
}

/* DESCRIPTION */
.timeline-description {
  padding-left: 40px;
}

.timeline-description p {
  color: #7b8794;
  line-height: 1.7;
  max-width: 420px;
}

/* TABLET */
@media (max-width: 900px) {
  .timeline {
    padding: 20px 24px 48px;
  }

  .timeline-item {
    grid-template-columns: 1fr 80px 1fr;
  }

  .timeline-content {
    padding-right: 24px;
  }

  .timeline-description {
    padding-left: 24px;
  }
}

/* MOBILE */
@media (max-width: 640px) {
  .experience-section {
    padding: 80px 0;
  }

  .section-header {
    margin-bottom: 40px;
  }

  .internship-header {
    padding: 20px 24px;
  }

  .internships {
    gap: 24px;
  }

  .timeline {
    gap: 48px;
    padding: 12px 24px 40px;
  }

  .timeline::before {
    left: 16px;
    transform: none;
  }

  .timeline-item {
    grid-template-columns: 48px 1fr;
    align-items: start;
  }

  .timeline-content {
    grid-column: 2;
    text-align: left;
    padding-right: 0;
    padding-left: 16px;
  }

  .timeline-center {
    grid-column: 1;
    grid-row: 1;
    justify-content: flex-start;
  }

  .timeline-description {
    grid-column: 2;
    padding-left: 16px;
    margin-top: -24px;
  }

  .timeline-description p {
    max-width: 100%;
  }
}
</style>
