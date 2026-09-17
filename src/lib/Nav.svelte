<script lang="ts">
	import logo from "$lib/assets/logo.svg";

  let links = [
  	{
  		title: "Sponsor",
  		href: "https://opencollective.com/moreswift",
  	},
  	{
  		title: "Blog",
  		href: "/blog",
  	},
  	{
  		title: "GitHub",
  		href: "https://github.com/moreSwift",
  		icon: "/images/logos/github.webp",
  	},
  	{
  		title: "Discord",
  		href: "/discord",
  		icon: "/images/logos/discord.webp",
  	},
  ]
</script>

<style>
	nav {
		display: flex;
		width: 100%;
		box-sizing: border-box;
		justify-content: space-between;
		font-size: 1.7rem;
		font-weight: 500;
		padding: 0.3rem 1.5rem;
		align-items: center;
		max-width: 120ch;
		margin: auto;
	}

	ul {
		padding: 0;
		margin: 0;
		list-style-type: none;
		display: flex;
		gap: 1rem;
		align-items: center;
	}

	#tabs {
		gap: 2rem;
	}

	a {
		text-decoration: none;
		color: black;
	}

	img {
		height: 1.5rem;
		padding-top: 0.3rem;
	}

	#sponsor-link {
		color: #ef2f86;
	}

	.icon {
		display: none;
	}

	@media screen and (max-width: 600px) {
		nav {
			font-size: 1rem;
			padding: 0.3rem 0.6rem;
		}

		img {
			padding-top: 0.2rem;
		}

		#tabs {
			gap: 1rem;
		}

		.icon {
			display: block;
			height: 1.2rem;
		}

		.mobile-hidden {
			display: none;
		}
	}
</style>

<nav>
	<ul>
		<li>
			<img src={logo} alt="The moreSwift logo" />
		</li>
		<li>
			<a href="/">moreSwift</a>
		</li>
	</ul>
	<ul id="tabs">
		{#each links as link}
			<li>
				<a href={link.href} id={link.title.toLowerCase() + "-link"}>
					<span class={link.icon !== undefined ? "mobile-hidden" : ""}>
						{link.title}
					</span>
					{#if link.icon !== undefined}
						<img src={link.icon} alt={`${link.title} icon`} class="icon" />
					{/if}
				</a>
			</li>
		{/each}
	</ul>
</nav>
