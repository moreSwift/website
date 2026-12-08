import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const jobs = [
	{
		name: 'site preview',
		source: join(root, 'scripts', 'og', 'index.html'),
		output: join(root, 'static', 'og.png'),
		width: 1200,
		height: 630
	},
	{
		name: 'Swift Bundler 3.0 post preview',
		source: join(root, 'scripts', 'og', 'swift-bundler-3-0.svg'),
		output: join(root, 'static', 'images', 'blog', 'swift-bundler-3.0-poster.png'),
		width: 1200,
		height: 675
	}
];

const mimeTypes = {
	'.css': 'text/css; charset=utf-8',
	'.html': 'text/html; charset=utf-8',
	'.ico': 'image/x-icon',
	'.js': 'text/javascript; charset=utf-8',
	'.png': 'image/png',
	'.svg': 'image/svg+xml',
	'.webp': 'image/webp',
	'.woff2': 'font/woff2'
};

function findChrome() {
	const candidates = [
		process.env.CHROME_PATH,
		process.env.PUPPETEER_EXECUTABLE_PATH,
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/Applications/Chromium.app/Contents/MacOS/Chromium',
		join(homedir(), 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
		join(homedir(), 'Applications/Chromium.app/Contents/MacOS/Chromium'),
		'/usr/bin/google-chrome',
		'/usr/bin/google-chrome-stable',
		'/usr/bin/chromium',
		'/usr/bin/chromium-browser',
		'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
		'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
	];

	const executablePath = candidates.find((candidate) => candidate && existsSync(candidate));

	if (!executablePath) {
		throw new Error(
			'Could not find Chrome or Chromium. Set CHROME_PATH to the browser executable and try again.'
		);
	}

	return executablePath;
}

function createStaticServer() {
	return createServer((request, response) => {
		let pathname;

		try {
			pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://127.0.0.1').pathname);
		} catch {
			response.writeHead(400).end('Bad request');
			return;
		}

		const filePath = resolve(root, `.${pathname}`);

		if (filePath !== root && !filePath.startsWith(root + sep)) {
			response.writeHead(403).end('Forbidden');
			return;
		}

		try {
			if (!statSync(filePath).isFile()) {
				response.writeHead(404).end('Not found');
				return;
			}
		} catch {
			response.writeHead(404).end('Not found');
			return;
		}

		response.writeHead(200, {
			'Cache-Control': 'no-store',
			'Content-Type': mimeTypes[extname(filePath)] ?? 'application/octet-stream'
		});
		createReadStream(filePath).pipe(response);
	});
}

async function startServer(server) {
	await new Promise((resolveListen, rejectListen) => {
		server.once('error', rejectListen);
		server.listen(0, '127.0.0.1', resolveListen);
	});

	const address = server.address();
	if (!address || typeof address === 'string') {
		throw new Error('Failed to determine the local preview server port.');
	}

	return address.port;
}

function resolveJobs(filter) {
	if (!filter) return jobs;

	const needle = filter.toLowerCase();
	const matched = jobs.filter(
		(job) =>
			job.name.toLowerCase().includes(needle) ||
			relative(root, job.output).toLowerCase().includes(needle) ||
			relative(root, job.source).toLowerCase().includes(needle)
	);

	if (matched.length === 0) {
		throw new Error(
			`No Open Graph targets matched "${filter}". Available targets: ${jobs
				.map((job) => relative(root, job.output))
				.join(', ')}`
		);
	}

	return matched;
}

async function renderJob(browser, port, job) {
	if (!existsSync(job.source)) {
		throw new Error(`Open Graph template not found at ${relative(root, job.source)}`);
	}

	mkdirSync(dirname(job.output), { recursive: true });

	const page = await browser.newPage();

	try {
		await page.setViewport({
			width: job.width,
			height: job.height,
			deviceScaleFactor: 1
		});

		const sourceUrl = `http://127.0.0.1:${port}/${relative(root, job.source).split(sep).join('/')}`;
		await page.goto(sourceUrl, { waitUntil: 'networkidle0' });

		await page.evaluate(async () => {
			await document.fonts.ready;
			await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
		});

		// Give the browser one last frame to paint after fonts and images settle.
		await new Promise((resolveTimeout) => setTimeout(resolveTimeout, 150));

		await page.screenshot({ path: job.output, type: 'png' });
		console.log(`Wrote ${relative(root, job.output)}`);
	} finally {
		await page.close();
	}
}

async function main() {
	const selectedJobs = resolveJobs(process.argv[2]);

	const server = createStaticServer();
	const port = await startServer(server);
	let browser;

	try {
		browser = await puppeteer.launch({
			executablePath: findChrome(),
			headless: true,
			args: ['--hide-scrollbars', '--disable-gpu']
		});

		for (const job of selectedJobs) {
			await renderJob(browser, port, job);
		}
	} finally {
		await browser?.close();
		await new Promise((resolveClose) => server.close(resolveClose));
	}
}

await main();
