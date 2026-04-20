import type { Plugin } from 'vite'

export interface DevUrlsPluginOptions {
	/**
	 * Single URL or array of URLs to display.
	 */
	urls: string | string[]

	/**
	 * Custom intro message to display before the URLs.
	 * @default "Development URLs:"
	 */
	introMessage?: string

	/**
	 * Delay in milliseconds before displaying URLs so they appear
	 * after Vite's startup output.
	 * @default 100
	 */
	delay?: number

	/**
	 * Label shown before each URL.
	 * @default "URL"
	 */
	label?: string
}

export function devUrlsPlugin(options: DevUrlsPluginOptions): Plugin {
	const {
		urls,
		introMessage = 'Development URLs:',
		delay = 100,
		label = 'URL',
	} = options

	const urlList = Array.isArray(urls) ? urls : [urls]

	return {
		name: 'vite-plugin-dev-urls',
		configureServer(server) {
			server.httpServer?.once('listening', () => {
				setTimeout(() => {
					console.log(`\n\x1b[36m${introMessage}\x1b[0m`)

					for (const url of urlList) {
						console.log(`  ->  \x1b[32m${label}\x1b[0m: \x1b[36m${url}\x1b[0m`)
					}

					console.log('')
				}, delay)
			})
		},
	}
}

export default devUrlsPlugin
