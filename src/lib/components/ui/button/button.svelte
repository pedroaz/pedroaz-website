<script lang="ts" module>
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { type VariantProps, tv } from 'tailwind-variants';

	export const buttonVariants = tv({
		base: "group/button inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border text-sm font-medium tracking-[0.05em] transition-all duration-200 ease-out outline-none select-none touch-manipulation focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default:
					'border-primary bg-primary text-primary-foreground shadow-sm hover:border-[color:var(--accent-secondary)] hover:bg-[color:var(--accent-secondary)] hover:shadow-md',
				outline:
					'border-foreground/70 bg-transparent text-foreground shadow-sm hover:border-accent hover:bg-muted hover:text-accent',
				secondary:
					'border-border bg-secondary text-secondary-foreground shadow-sm hover:border-accent/40 hover:bg-card',
				ghost:
					'border-transparent bg-transparent text-muted-foreground shadow-none hover:text-foreground hover:underline hover:underline-offset-4 hover:decoration-accent',
				destructive:
					'border-destructive/20 bg-destructive/10 text-destructive hover:bg-destructive/15',
				link: 'border-transparent bg-transparent px-0 text-accent shadow-none hover:text-[color:var(--accent-secondary)] hover:underline hover:underline-offset-4'
			},
			size: {
				default: 'px-5 py-3',
				xs: 'min-h-9 px-3 py-2 text-xs',
				sm: 'min-h-10 px-4 py-2.5 text-sm',
				lg: 'min-h-12 px-6 py-3.5 text-sm',
				icon: 'size-11 px-0',
				'icon-xs': 'size-9 px-0',
				'icon-sm': 'size-10 px-0',
				'icon-lg': 'size-12 px-0'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		element: ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
