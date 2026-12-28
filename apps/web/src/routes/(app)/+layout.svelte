<script lang="ts">
  import Footer from "$lib/components/Footer.svelte";
  import Navbar from "$lib/components/Navbar.svelte";

  let { children } = $props();
</script>

<div class="min-h-screen w-full bg-page px-4 flex flex-col">
  <div class="m-auto w-full max-w-3xl min-h-screen h-full flex flex-col">
    <Navbar />
    <main class="mt-phi-md mb-phi-xl flex-1 space-y-phi-xl md:mt-phi-lg md:mb-phi-2xl">
      {@render children()}
    </main>
    <Footer />
  </div>
</div>
