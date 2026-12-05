<template>
  <div class="experience wrap">
    <p class="eyebrow">Where I've worked</p>
    <h2 class="section-title">Experience</h2>

    <ol class="jobs">
      <li v-for="job in jobs" :key="job.company" class="job">
        <div class="when">
          <span>{{ job.dates }}</span>
        </div>

        <div class="what">
          <h3>{{ job.role }} <span class="at">· {{ job.company }}</span></h3>

          <ul class="points">
            <li v-for="(point, i) in job.points" :key="i">{{ point }}</li>
          </ul>

          <ul v-if="job.photos.length" class="photos">
            <li v-for="(photo, i) in job.photos" :key="photo.src">
              <button
                :aria-label="`View photo: ${photo.caption}`"
                class="photo-btn"
                @click="open(job.photos, i)"
              >
                <img :alt="photo.caption" decoding="async" loading="lazy" :src="thumb(photo.src)">
              </button>
            </li>
          </ul>

          <ul v-if="job.stack.length" class="tags">
            <li v-for="tag in job.stack" :key="tag">{{ tag }}</li>
          </ul>
        </div>
      </li>
    </ol>

    <Teleport to="body">
      <transition name="lightbox">
        <div
          v-if="current"
          aria-modal="true"
          class="lightbox"
          role="dialog"
          @click.self="close"
        >
          <button aria-label="Close" class="lb-btn lb-close" @click="close">✕</button>
          <button v-if="gallery.length > 1" aria-label="Previous photo" class="lb-btn lb-prev" @click="step(-1)">‹</button>
          <figure class="lb-figure">
            <transition mode="out-in" name="fade">
              <img :key="current.src" :alt="current.caption" :src="current.src">
            </transition>
            <figcaption>
              {{ current.caption }}
              <span v-if="gallery.length > 1" class="lb-count">{{ index + 1 }} / {{ gallery.length }}</span>
            </figcaption>
          </figure>
          <button v-if="gallery.length > 1" aria-label="Next photo" class="lb-btn lb-next" @click="step(1)">›</button>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

  type Photo = { src: string, caption: string }

  const gallery = ref<Photo[]>([])
  const index = ref(-1)
  const current = computed(() => gallery.value[index.value] ?? null)

  const thumb = (src: string) => src.replace(/\.webp$/, '-thumb.webp')

  function open (photos: Photo[], i: number) {
    gallery.value = photos
    index.value = i
  }

  function close () {
    index.value = -1
  }

  function step (d: number) {
    const n = gallery.value.length
    index.value = (index.value + d + n) % n
  }

  function onKey (e: KeyboardEvent) {
    if (!current.value) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  watch(current, c => {
    document.body.style.overflow = c ? 'hidden' : ''
  })
  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
  })

  // Wording mirrors resume/base.md (approved). Keep them in sync.
  const jobs: { company: string, role: string, dates: string, points: string[], stack: string[], photos: Photo[] }[] = [
    {
      company: 'Paiflow',
      role: 'Lead Developer',
      dates: 'Aug 2026 – Present',
      points: [
        'Secured a ₱300,000 Stellar Community Fund grant to turn a hackathon prototype into a product; sole developer.',
        'Built a drag-and-drop platform that lets non-technical users design and automate payment flows on the Stellar blockchain; 50+ users on testnet.',
        'Organized 3 Paiflow hackathons (JRU, NVC Aklan, Web3 Iloilo) with ~30 teams building on the platform.',
      ],
      stack: ['Rust (Soroban)', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
      photos: [
        { src: '/experience/paiflow/hackathon-1.webp', caption: 'Paiflow hackathon at Northwestern Visayan Colleges' },
        { src: '/experience/paiflow/hackathon-2.webp', caption: 'Teams building at Northwestern Visayan Colleges' },
        { src: '/experience/paiflow/hackathon-3.webp', caption: 'Paiflow hackathon participants' },
        { src: '/experience/paiflow/hackathon-4.webp', caption: 'Mentoring a team during the hackathon' },
        { src: '/experience/paiflow/hackathon-5.webp', caption: 'Paiflow hackathon' },
      ],
    },
    {
      company: 'The Blocklabs Inc.',
      role: 'Web3 Developer Intern',
      dates: 'May 2026 – Jul 2026',
      points: [
        'Won ₱40,000 across 3 hackathons in 3 months: 1st Runner-Up at Stellar PH, Track Winner (SME Payments) at Morph\'s Build In! Payments Hackathon, and Top 10 at the APAC Stellar Hackathon finals after topping 60 Philippine teams in national qualifiers.',
        'Built an AI tutoring assistant for a blockchain education platform (150+ learners): migrated it to Google Gemma 4 and added image and voice input with native function calling.',
      ],
      stack: ['Next.js', 'TypeScript', 'Rust', 'Stellar', 'Morph L2', 'Prisma'],
      photos: [
        { src: '/experience/blocklabs/stellar-ph-runner-up.webp', caption: '1st Runner-Up, Build on Stellar Philippines Hackathon 2026' },
        { src: '/experience/blocklabs/stellarx-roadshow-pitch.webp', caption: 'Pitching Paiflow at the StellarX PH Roadshow' },
        { src: '/experience/blocklabs/paiflow-demo.webp', caption: 'Paiflow demo at the StellarX PH Roadshow' },
        { src: '/experience/blocklabs/artisam-labs.webp', caption: 'With the Artisam Labs team' },
        { src: '/experience/blocklabs/pbw-artisam-labs.webp', caption: 'Philippine Blockchain Week' },
      ],
    },
    {
      company: 'Circuit Solutions Inc.',
      role: 'Software Developer Intern',
      dates: 'Dec 2025 – Apr 2026',
      points: [
        'Worked directly with clients to gather requirements for a real estate marketplace and translated them into technical specifications for a 3-person development team.',
        'Co-designed the platform\'s full UI/UX in Figma (~25 high-fidelity screens) through weekly client reviews; the platform is now live in production.',
      ],
      stack: [],
      photos: [
        { src: '/experience/circuit/certificates.webp', caption: 'Internship completion at Circuit Solutions' },
      ],
    },
  ]
</script>

<style scoped>
.photos {
  list-style: none;
  display: flex;
  gap: 10px;
  margin: 18px 0 0;
  padding: 0 0 4px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}

.photos li { flex: none; scroll-snap-align: start; }

.photo-btn {
  display: block;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: #eee;
  cursor: zoom-in;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
}

.photo-btn img {
  display: block;
  height: 110px;
  width: auto;
  max-width: 200px;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.photo-btn:hover, .photo-btn:focus-visible {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
}

.photo-btn:hover img { transform: scale(1.05); }
.photo-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 72px;
  background: rgba(15, 16, 20, 0.88);
  backdrop-filter: blur(6px);
}

.lb-figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; }

.lb-figure img {
  max-width: min(1100px, 100%);
  max-height: calc(calc(100vh / var(--page-zoom)) - 160px);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.lb-figure figcaption { color: #eee; font-size: 0.95rem; text-align: center; }
.lb-count { margin-left: 10px; color: #999; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; }

.lb-btn {
  position: absolute;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.lb-btn:hover { background: rgba(255, 255, 255, 0.22); }
.lb-close { top: 16px; right: 16px; font-size: 1.1rem; }
.lb-prev { left: 16px; top: 50%; margin-top: -22px; }
.lb-next { right: 16px; top: 50%; margin-top: -22px; }

.lightbox-enter-active, .lightbox-leave-active { transition: opacity 0.25s ease; }
.lightbox-enter-from, .lightbox-leave-to { opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 600px) {
  .photo-btn img { height: 90px; }
  .lightbox { padding: 56px 12px; }
  .lb-prev, .lb-next { top: auto; bottom: 16px; margin-top: 0; }
}

.experience { padding: 96px 24px; }

.jobs {
  list-style: none;
  padding: 0;
  margin: 48px 0 0;
  border-top: 1px solid var(--line);
}

.job {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 32px;
  padding: 36px 0;
  border-bottom: 1px solid var(--line);
}

.when span {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--muted);
}

.what h3 {
  font-size: 22px;
  font-weight: 700;
  margin: 0;
}

.at { color: var(--primary); }

.points {
  margin: 14px 0 0;
  padding-left: 18px;
  color: var(--ink-2);
  line-height: 1.65;
}

.points li + li { margin-top: 8px; }

.points li::marker { color: var(--primary); }

.tags {
  list-style: none;
  padding: 0;
  margin: 18px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tags li {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--line);
}

@media (max-width: 760px) {
  .experience { padding: 72px 20px; }
  .job { grid-template-columns: 1fr; gap: 10px; padding: 28px 0; }
}
</style>
