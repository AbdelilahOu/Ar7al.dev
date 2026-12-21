<script lang="ts">
  import CompanyLogo from "$lib/components/CompanyLogo.svelte";
  import ListRow from "$lib/components/ListRow.svelte";
  import TechList from "$lib/components/TechList.svelte";
  import type { Experience } from "$lib/data/experiences";
  import { formatDateRange } from "$lib/format";

  interface Props {
    experience: Experience;
  }

  let { experience }: Props = $props();
</script>

<ListRow
  href="/career/{experience.slug}"
  title={experience.company}
  linkTitle="{experience.title} at {experience.company}"
  subtitle={experience.title}
  description={experience.description}
  meta={formatDateRange(experience.startDate, experience.endDate)}
  transitionName="career-{experience.slug}"
  iconTransitionName="career-{experience.slug}-logo"
  subtitleTransitionName="career-{experience.slug}-role"
>
  {#snippet icon()}
    <CompanyLogo company={experience.company} logo={experience.logo} mono={experience.logoMono} />
  {/snippet}
  {#snippet footer()}
    {#if experience.technologies?.length}
      <TechList tech={experience.technologies.slice(0, 5)} size="sm" />
    {/if}
  {/snippet}
</ListRow>
