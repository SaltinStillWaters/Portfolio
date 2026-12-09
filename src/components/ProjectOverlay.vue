<template>
  <v-overlay
    class="projects-overlay"
    :model-value="openOverlay"
    :opacity="1"
    scrim="rgba(0, 0, 0, 0.15)"
    transition="overlay-fade"
    @update:model-value="v => { if (!v) onClose() }"
  >
    <div
      :aria-label="currentProject.title"
      aria-modal="true"
      class="overlay-container"
      role="dialog"
      @click="onContainerClick"
    >
      <!-- PROJECT CARD -->
      <v-card class="project-card">
        <div class="media-container">
          <v-img
            v-if="currentSlide.type === 'image'"
            :alt="`${currentProject.title} - ${currentSlide.subtitle}`"
            class="media"
            :src="currentSlide.src"
          />

          <video
            v-else-if="currentSlide.type === 'video'"
            :key="current"
            :autoplay="!currentSlide.sound"
            class="media"
            controls
            loop
            :muted="!currentSlide.sound"
            playsinline
            @loadeddata="playWithSound"
            :src="currentSlide.src"
          />

          <iframe
            v-else-if="currentSlide.type === 'pdf'"
            class="media"
            :src="currentSlide.src"
            :title="`${currentProject.title} PDF`"
          />
        </div>

        <v-card-text>
          <h2 class="project-title">
            {{ currentProject.title }}
          </h2>

          <h3 class="slide-subtitle">
            {{ currentSlide.subtitle }}
          </h3>

          <p class="project-description">
            {{ currentSlide.description }}
          </p>

          <div class="tech-stack">
            <v-chip v-for="tech in currentProject.tech" :key="tech" size="small">
              {{ tech }}
            </v-chip>
          </div>

          <div class="actions">
            <v-btn
              v-if="currentProject.github"
              :href="currentProject.github"
              rel="noopener noreferrer"
              target="_blank"
              variant="outlined"
            >
              GitHub
            </v-btn>

            <v-btn
              v-if="currentProject.demo"
              color="#e2552b"
              :href="currentProject.demo"
              rel="noopener noreferrer"
              target="_blank"
            >
              Live Demo
            </v-btn>
          </div>
        </v-card-text>
      </v-card>

      <!-- SLIDE DOTS -->
      <div :aria-label="`${currentProject.title} slides`" class="slide-dots" role="tablist">
        <button
          v-for="(_, index) in currentProject.slides"
          :key="index"
          :aria-label="`Go to slide ${index + 1}`"
          :aria-selected="current === index"
          class="slide-dot"
          :class="{ active: current === index }"
          role="tab"
          @click="goToSlide(index)"
        />
      </div>

      <!-- NAVIGATION -->
      <div class="nav">
        <button
          aria-label="Previous slide"
          class="nav-btn"
          @click="prevSlideOrProject"
        >
          <v-icon>mdi-chevron-left</v-icon>
        </button>

        <span class="counter">
          {{ current + 1 }} / {{ currentProject.slides.length }}
        </span>

        <button
          aria-label="Next slide"
          class="nav-btn"
          @click="nextSlideOrProject"
        >
          <v-icon>mdi-chevron-right</v-icon>
        </button>
      </div>
    </div>
  </v-overlay>
</template>

<script setup lang="ts">
  // Slides marked `sound` try to play with audio; if the browser blocks it, play muted instead.
  function playWithSound (e: Event) {
    const v = e.target as HTMLVideoElement
    if (!currentSlide.value.sound) return
    v.muted = false
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}) })
  }

  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

  const props = defineProps<{
    openOverlay: boolean
  }>()

  const projectId = defineModel<number>('projectId', { required: true })

  const emit = defineEmits<{
    (e: 'closed'): void
  }>()

  const current = ref(0)

  interface Project {
    title: string
    tech: string[]
    github: string
    demo: string
    slides: {
      type: 'image' | 'video' | 'pdf'
      sound?: boolean
      subtitle: string
      description: string
      src: string
    }[]
  }

  const currentProject = computed<Project>(() => {
    return projects.value[projectId.value] ?? projects.value[0]!
  })

  const currentSlide = computed(() => {
    return currentProject.value.slides[current.value] ?? currentProject.value.slides[0]!
  })

  watch(
    () => props.openOverlay,
    isOpen => {
      if (isOpen) {
        current.value = 0
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    },
  )

  onUnmounted(() => {
    document.body.style.overflow = ''
  })

  // Close when clicking empty space inside the container (e.g. beside the dots/arrows),
// but not on the card itself or any control.
function onContainerClick (e: MouseEvent) {
  const t = e.target as HTMLElement
  if (!t.closest('.project-card, button, a')) onClose()
}

function onClose () {
    emit('closed')
  }

  function goToSlide (index: number) {
    current.value = index
  }

  function nextSlideOrProject () {
    if (current.value < currentProject.value.slides.length - 1) {
      current.value++
    } else if (projectId.value < projects.value.length - 1) {
      projectId.value++
      current.value = 0
    }
  }

  function prevSlideOrProject () {
    if (current.value > 0) {
      current.value--
    } else if (projectId.value > 0) {
      projectId.value--
      current.value = projects.value[projectId.value]!.slides.length - 1
    }
  }

  function onKeydown (e: KeyboardEvent) {
    if (!props.openOverlay) return
    switch (e.key) {
      case 'ArrowRight': {
        nextSlideOrProject()

        break
      }
      case 'ArrowLeft': {
        prevSlideOrProject()

        break
      }
      case 'Escape': {
        onClose()

        break
      }
    // No default
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
  })

  const projects = ref<Project[]>([
    {
      title: 'Paiflow',
      tech: ['Rust', 'Soroban', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Stellar Blockchain'],
      github: 'https://github.com/artisam-paiflow/paiflow',
      demo: '',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A blockchain-powered app that lets users create payment flows for transferring real money quickly and cheaply.',
          src: '/PaiflowCover.png',
        },
        {
          type: 'video',
          subtitle: 'Demo / Main Features',
          description: 'Won 1st runner-up at the Stellar PH Hackathon and represented the Philippines at the APAC Stellar Hackathon finals, placing Top 10.',
          src: '/video/paiflow/PaiflowDemo.mp4',
        },
      ],
    },
    {
      title: 'Math Speech-to-Text Virtual Whiteboard',
      tech: ['Python', 'PyQt5', 'Transformers', 'SpaCy', 'Machine Learning'],
      github: 'https://github.com/SaltinStillWaters/TalkBoard',
      demo: '',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A virtual whiteboard powered by the spaCy NLP pipeline and a custom Named Entity Recognition (NER) model.',
          src: '/TalkboardPoster.png',
        },
        {
          type: 'video',
          subtitle: 'Voice Demo',
          sound: true,
          description: 'Spoken commands are recognized and executed live: declaring an expression, differentiating it, graphing an equation, and integrating.',
          src: '/video/talkboard/voice-demo.mp4',
        },
        {
          type: 'video',
          subtitle: 'Main Features',
          description: 'Spoken mathematical expressions are transcribed into formatted equations and graphs.',
          src: '/video/talkboard/board.mp4',
        },
        {
          type: 'video',
          subtitle: 'Sub Features',
          description: 'Boards can be organized, sorted, and managed with a Trash Bin feature.',
          src: '/video/talkboard/equation.mp4',
        },
        {
          type: 'video',
          subtitle: 'Exporting',
          description: 'Boards can be exported to PDF with a single click.',
          src: '/video/talkboard/pdf.mp4',
        },
      ],
    },
    {
      title: 'Grocery POS & Inventory System',
      tech: ['NestJS', 'MongoDB', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Docker'],
      github: 'https://github.com/Valorthon/grocery-pos',
      demo: '',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A point-of-sale and inventory system for grocery stores covering sales, inventory, restocking, staff roles, and shifts. I lead development and built the majority of the system with a 3-person team. Now in final testing and launching soon.',
          src: '/POS.avif',
        },
        {
          type: 'video',
          subtitle: 'Checkout',
          description: 'A cashier counts the opening float, rings up items by barcode, takes cash payment, and gets a receipt with change due.',
          src: '/POS-checkout.mp4',
        },
        {
          type: 'video',
          subtitle: 'User Management',
          description: 'Role-based staff accounts secured with argon2 password hashing, JWT authentication, and rate limiting.',
          src: '/POS-user.mp4',
        },
        {
          type: 'video',
          subtitle: 'Local-Network First',
          description: 'Runs entirely on the store\'s local network for a minimal attack surface, on hardware owners already have. Store owners can manage admin features from their phones.',
          src: '/POS-phone.mp4',
        },
      ],
    },
    {
      title: 'Flappy Bird (No Game Engine)',
      tech: ['C++', 'OpenGL', 'GLUT'],
      github: 'https://github.com/SaltinStillWaters/FlappyBird',
      demo: '/play/flappybird/',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A Flappy Bird game developed without a game engine! Built entirely from scratch using C++ and OpenGL.',
          src: '/Flappybird.webp',
        },
        {
          type: 'video',
          subtitle: 'Core Gameplay Mechanics',
          description: 'This project recreates the core mechanics of the original Flappy Bird. It includes infinite obstacle generation, precise collision detection, dynamic score tracking, and a gravity-based movement system that closely mirrors the feel of the classic game.',
          src: '/video/flappybird/overview.mp4',
        },
        {
          type: 'video',
          subtitle: 'Interactive Scenery & Rendering',
          description: 'The game also supports dynamic scenery changes through mouse scrolling, allowing the background to shift while playing for a more immersive experience. Every element on screen is rendered using Linear Algebra calculations, transforming each pixel’s size, color, and position in real time.',
          src: '/video/flappybird/scene.mp4',
        },
      ],
    },
    {
      title: 'Quiz Reviewer Aggregator for Canvas LMS',
      tech: ['JavaScript/TypeScript', 'Canvas LMS API', 'Google Sheets API'],
      github: 'https://github.com/SaltinStillWaters/FACompiler-user',
      demo: '',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A web extension that automates quiz reviewer compilation from Canvas LMS.',
          src: '/FACompiler.png',
        },
        {
          type: 'image',
          subtitle: 'Purpose',
          description: 'Developed in order to eliminate manual reviewer compilation by making use of various APIs to extract question and answers for FORMATIVE or UNGRADED tests.',
          src: '/FACompilerCanvas.png',
        },
        {
          type: 'image',
          subtitle: 'Users',
          description: 'Was actively used by 7 concurrent users which helped them focus more on reviewing deeper concepts rather than memorizing key words.',
          src: '/FACompilerSheets.png',
        },
      ],
    },
    {
      title: 'Chess',
      tech: ['Java', 'Java Swing', 'MVC'],
      github: 'https://github.com/SaltinStillWaters/Chess',
      demo: '/play/chess/',
      slides: [
        {
          type: 'image',
          subtitle: 'Overview',
          description: 'A standard Chess game built entirely with Java Swing. It features an interactive GUI that mimics a real chessboard and enforces all standard rules of play.',
          src: '/Chess.webp',
        },
        {
          type: 'video',
          subtitle: 'Game Mechanics',
          description: 'A classic two-player chess game designed to run on a single desktop computer. The system enforces standard chess rules by restricting illegal moves and supports special mechanics such as castling and en passant.',
          src: '/video/chess/chess-overview.mp4',
        },
        {
          type: 'video',
          subtitle: 'Interface & Player Experience',
          description: 'To simulate a real over-the-board experience, the board rotates after each player’s turn so both players can view the game from their perspective. The interface is built using Java Swing components, enabling real-time interaction and smooth visual updates.',
          src: '/video/chess/chess-2.mp4',
        },
      ],
    },
  ])
</script>

<style scoped>
.projects-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* CONTAINER */
.overlay-container {
  position: relative;
  width: min(1400px, calc(92vw / var(--page-zoom)));
  max-height: calc(95vh / var(--page-zoom));
  display: flex;
  flex-direction: column;
}

/* CARD */
.project-card {
  border-radius: 16px;
  overflow: hidden;
  background: #1e1e1e;
  color: white;
  display: flex;
  flex-direction: column;
  max-height: calc(calc(95vh / var(--page-zoom)) - 80px);
}

/* MEDIA */
.media-container {
  height: min(520px, calc(55vh / var(--page-zoom)));
  width: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.media {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* TEXT */
.project-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 12px;
}

.slide-subtitle {
  font-size: 16px;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.project-description {
  color: #bbb;
  margin-bottom: 20px;
  line-height: 1.6;
}

/* TECH */
.tech-stack {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

/* BUTTONS */
.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* SLIDE DOTS */
.slide-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}

.slide-dot {
  width: 8px;
  height: 8px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: width 0.2s ease, background-color 0.2s ease;
}

.slide-dot.active {
  width: 24px;
  border-radius: 12px;
  background: var(--primary);
}

.slide-dot:hover,
.slide-dot:focus-visible {
  background: rgba(255, 255, 255, 0.8);
}

/* NAV */
.nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
  color: white;
}

.nav-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #000;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.nav-btn:hover,
.nav-btn:focus-visible {
  background: #333;
}

.counter {
  font-size: 14px;
  font-weight: 500;
  min-width: 48px;
  text-align: center;
}

/* TABLET */
@media (max-width: 900px) {
  .media-container {
    height: min(360px, calc(42vh / var(--page-zoom)));
  }

  .project-title {
    font-size: 22px;
  }
}

/* MOBILE */
@media (max-width: 640px) {
  .overlay-container {
    width: calc(95vw / var(--page-zoom));
  }

  .media-container {
    height: min(260px, calc(38vh / var(--page-zoom)));
  }

  .project-title {
    font-size: 20px;
  }
}
</style>

<style>
/* Fast plain fade for the project overlay (no scale/bounce) */
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}
</style>
