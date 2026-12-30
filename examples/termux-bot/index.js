/**
 * Chota sa WhatsApp bot — @arslan/baileys (ARSLAN MD fork) use karta hai.
 * Termux mein chalane ke liye README.md dekho.
 *
 * Sirf ek kaam: dikhana ke fork kaam kar raha hai (connect, pairing code, message send/receive).
 * Khud ke number se ".ping"/".alive" bhejo, bot reply karega.
 */
import makeWASocket, {
	DEFAULT_CONNECTION_CONFIG,
	defaultReconnectPolicy,
	isJidGroup,
	isLidUser,
	isPnUser,
	makeCacheableSignalKeyStore,
	normalizeMessageContent,
	useMultiFileAuthState
} from '@arslan/baileys'
import { createInterface } from 'node:readline/promises'
import pino from 'pino'

const AUTH_FOLDER = './baileys_auth_info'
// Worker-thread transports (pino-pretty, pino/file) ke bina — Termux jaisi jagah pe zyada reliable.
const logger = pino({ level: process.env.LOG_LEVEL ?? 'warn' })

const { state, saveCreds } = await useMultiFileAuthState(AUTH_FOLDER)

// Pehli dafa link karte waqt number poochta hai; jo session pehle se linked hai usay dobara nahi poochega.
const phoneNumber = state.creds.account ? undefined : await askPhoneNumber()

const sock = makeWASocket({
	logger,
	auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, logger) },
	waWebSocketUrl: DEFAULT_CONNECTION_CONFIG.waWebSocketUrl,

	// Socket khud connect() ke resolve hone tak wait karta hai, disconnects pe khud reconnect karta hai.
	autoConnect: false,
	reconnect: context => {
		const delay = defaultReconnectPolicy(context)
		if (delay === false) {
			console.log('Hamesha ke liye band:', context.statusCode ?? 'wajah pata nahi')
			process.exitCode = 1
		} else {
			console.log(`Connection toot gaya (code: ${context.statusCode ?? 'none'}). ${delay}ms mein dobara koshish.`)
		}

		return delay
	}
})

sock.ev.on('creds.update', saveCreds)

let codeRequested = false
sock.ev.on('connection.update', async update => {
	const { qr, isNewLogin, connection, receivedPendingNotifications } = update

	if (qr && phoneNumber && !codeRequested) {
		codeRequested = true
		try {
			// requestPairingCodeWithRetry: is fork ka apna helper — rate-overlimit/timeout pe khud retry karta hai.
			const code = await sock.requestPairingCodeWithRetry(phoneNumber)
			console.log(`\n  Pairing code: ${code}`)
			console.log('  Phone > WhatsApp > Linked Devices > Link with phone number > ye code daal do.\n')
		} catch (err) {
			codeRequested = false
			// pairingCodeHint: is fork ka apna field, bina original error ko badle.
			console.error('Pairing code nahi mil saka:', err.pairingCodeHint ?? err.message)
		}
	}

	if (isNewLogin) console.log('Link ho gaya — WhatsApp connection restart karega.')
	if (connection === 'open') console.log('Connected as', sock.user?.id)
	if (receivedPendingNotifications) console.log('Offline mein jo bhi hua, sab mil gaya.')
})

const reply = (msg, content) => sock.sendMessage(msg.key.remoteJid, content, { quoted: msg })

sock.ev.on('messages.upsert', async ({ messages, type }) => {
	if (type !== 'notify') return // purani ya khud-bheji messages, dobara process nahi karni

	for (const msg of messages) {
		if (!msg.key.fromMe) continue // sirf bot ke apne (linked) account se aayi commands chalayega

		const jid = msg.key.remoteJid ?? undefined
		if (!isPnUser(jid) && !isLidUser(jid) && !isJidGroup(jid)) continue // status/channels chhod do

		const content = normalizeMessageContent(msg.message)
		const text = (content?.conversation ?? content?.extendedTextMessage?.text ?? '').trim().toLowerCase()

		try {
			if (text === '.ping') await reply(msg, { text: 'pong 🏓' })
			else if (text === '.alive') await reply(msg, { text: `Zinda hoon. Uptime: ${Math.round(process.uptime())}s` })
		} catch (err) {
			// ek command fail hone se poora process nahi girna chahiye
			console.error('Command fail:', err.message)
		}
	}
})

// Ctrl+C: connection band karo, session save karo, phir exit.
for (const signal of ['SIGINT', 'SIGTERM']) {
	process.once(signal, async () => {
		console.log('\nBand kar raha hoon...')
		await sock.destroy()
		await saveCreds()
		process.exit(0)
	})
}

try {
	await sock.connect() // login hone tak wait karta hai, chahe pehle code/QR hi kyun na lage
} catch (err) {
	if (sock.status !== 'destroyed') {
		console.error('Connect nahi ho saka:', err.message)
		process.exitCode = 1
	}
}

async function askPhoneNumber() {
	const rl = createInterface({ input: process.stdin, output: process.stdout })
	const number = await rl.question('Apna WhatsApp number likho (country code ke saath, bina +, bina space): ')
	rl.close()
	return number.replace(/[^0-9]/g, '')
}
