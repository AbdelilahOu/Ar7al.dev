<script lang="ts">
  import Footer from "$lib/components/Footer.svelte";
  import Navbar from "$lib/components/Navbar.svelte";

  let { children } = $props();
</script>

<div class="min-h-screen w-full bg-page px-4 flex flex-col">
  <div class="m-auto w-full max-w-3xl min-h-screen h-full flex flex-col">
    <Navbar />
    <main class="space-y-12 flex-1 mb-16">
      {@render children()}
    </main>
    <Footer />
  </div>
</div>
