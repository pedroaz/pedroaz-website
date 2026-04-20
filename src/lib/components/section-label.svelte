<script lang="ts">
	let { label }: { label: string } = $props();
</script>

<div class="mb-8 flex items-center gap-4 text-accent">
	<span class="section-rule flex-1"></span>
	<span class="shrink-0 small-caps">{label}</span>
	<span class="section-rule flex-1"></span>
</div>
