import axios from 'axios';
import fs from 'node:fs/promises';
import express from 'express';

// Constants
const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5173

// Cached production assets
const templateHtml = isProduction
    ? await fs.readFile('./dist/client/index.html', 'utf-8')
    : ''

// Create http server
const app = express()

// Add Vite or respective production middlewares
/** @type {import('vite').ViteDevServer | undefined} */
let vite
if (!isProduction) {
    const { createServer } = await import('vite')
    vite = await createServer({
        server: { middlewareMode: true },
        appType: 'custom',
    })
    app.use(vite.middlewares)
} else {
    const compression = (await import('compression')).default
    const sirv = (await import('sirv')).default
    app.use(compression())
    app.use(sirv('./dist/client', { extensions: [] }))
}

let render;
if (isProduction) {
    render = (await import('./dist/server/entry-server.js')).render
}

app.use(express.json())

app.post('/send-message', async (req, res) => {
    const { name, phone, message } = req.body;

    if (!name || !phone || !message) {
        return res.status(400).json({ error: 'Name, phone і message обовʼязкові' });
    }

    const text = `
        ✉️ Нова заявка з сайту AutoWizard:
        👤 Ім'я: ${name}
        📞 Телефон: ${phone}
        📝 Повідомлення: ${message}
    `.trim()

    try {
        const response = await fetch('https://api.telegram.org/bot6584108585:AAF6eVZw9m9LRtKtxBxG3C4A9TU--7v6nOE/sendMessage', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: '-950403747',
                text: text,
            }),
        })
    
        if (!response.ok) {
          throw new Error('Telegram API error')
        }
    
        const data = await response.json()
        console.log('Telegram response:', data)
    
        return res.status(200).json({ success: true, message: 'Повідомлення відправлено' })
    } catch (error) {
        console.error('Error sending Telegram message:', error)
        return res.status(500).json({ error: 'Помилка відправки повідомлення' })
    }
})

app.use('*all', async (req, res) => {
    let lastTime = +(new Date());
    let firstTime = +(new Date());

    console.log('1', +(new Date()) - lastTime);
    lastTime = +(new Date());

    try {
        const url = req.originalUrl

        /** @type {string} */
        let template
        /** @type {import('./src/entry-server.js').render} */

        if (!isProduction) {
            // Always read fresh template in development
            template = await fs.readFile('./index.html', 'utf-8')
            template = await vite.transformIndexHtml(url, template)
            render = (await vite.ssrLoadModule('/src/entry-server.jsx')).render
        } else {
            template = templateHtml
        }

        console.log('from start to before render', +(new Date()) - lastTime);
        lastTime = +(new Date());

        const rendered = await render(url)

        console.log('RenderTime', +(new Date()) - lastTime);
        lastTime = +(new Date());

        const html = template
            .replace(`<!--app-head-->`, rendered.head ?? '')
            .replace(`<!--app-html-->`, rendered.html ?? '')

        console.log('beforeSending content', +(new Date()) - lastTime);

        // todo statuses
        res.status(200).set({ 'Content-Type': 'text/html' }).send(html);

        console.log('total time', +(new Date()) - firstTime);
    } catch (e) {
        vite?.ssrFixStacktrace(e)
        console.log(e.stack)
        res.status(500).end(e.stack)
    }
})

// Start http server
app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
})