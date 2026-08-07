<template>
  <div class="page-content" :class="{ blurred: openOverlay }">
    <section id="about">
      <About />
    </section>

    <section id="projects">
      <Projects @select="projectClick" />
    </section>

    <section id="experience">
      <Experience />
    </section>

    <section id="resume">
      <Resume />
    </section>

    <section id="contact">
      <Contact />
    </section>
  </div>

  <ProjectOverlay
    v-model:project-id="projectId"
    :open-overlay="openOverlay"
    @closed="openOverlay = false"
  />
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const projectId = ref(0)
  const openOverlay = ref(false)

  function projectClick (i: number) {
    openOverlay.value = true
    projectId.value = i
  }
</script>

<style scoped>
.page-content {
  transition: filter 0.35s ease;
}

.page-content.blurred {
  filter: blur(20px);
}
</style>
