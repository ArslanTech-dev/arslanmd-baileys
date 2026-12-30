# Termux bot (smoke test)

Ek chota sa WhatsApp bot — `@arslan/baileys` (is repo ka ARSLAN MD fork) use karta hai, taake npm publish se pehle pata chale ke sab theek chal raha hai. Connect hota hai, pairing code deta hai, aur apne number se `.ping` / `.alive` ka reply karta hai.

## Termux mein setup

```bash
pkg update && pkg upgrade
pkg install nodejs-lts git

git clone https://github.com/ArslanTech-dev/arslanmd-baileys.git
cd arslanmd-baileys/examples/termux-bot
npm install
npm start
```

Pehli dafa chalane par apna WhatsApp number maangega (country code ke saath, `+` aur space ke bina — jaise `923001234567`). Terminal mein ek **pairing code** milega:

1. Phone par WhatsApp kholo
2. **Settings → Linked Devices → Link a Device → Link with phone number instead**
3. Wahi code daal do

Link hone ke baad apne hi number se (ya kisi bhi chat mein khud se) `.ping` bhejo — bot `pong 🏓` reply karega.

Session `baileys_auth_info/` folder mein save hota hai — dobara chalane par number/code dobara nahi maangega (jab tak wo folder delete na karo).

## Abhi ke liye: local build use ho raha hai

`@arslan/baileys` abhi **npm par publish nahi hua** — isliye `package.json` mein dependency is repo ke local build ko point karti hai (`file:../../packages/baileys`), real npm registry ko nahi.

Jab `@arslan/baileys` publish ho jaye, to `package.json` mein ye line:

```json
"@arslan/baileys": "file:../../packages/baileys"
```

is se badal do:

```json
"@arslan/baileys": "^7.3.1"
```

aur phir `npm install` dobara chala do.

## Band karna

`Ctrl+C` — session save karke saaf band ho jata hai.
