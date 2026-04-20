# Web3 Explorer — Arbitrum & Layer 2 Educational Website

A multi-page educational website built as part of the **Arbitrum Builder Labs by LamprosDAO** 
program. This project covers core Web3 and blockchain concepts through interactive, 
visual, and hands-on modules — all in one cohesive website built with HTML, CSS, 
and vanilla JavaScript.

---

## Pages

### 1. Home (`index.html`)
The landing page introducing the Arbitrum and Layer 2 theme. Includes a hero section, 
feature highlights, and a dedicated explainer covering why Ethereum needed Layer 2 
solutions, what Arbitrum is, and the real-world benefits of using it over Ethereum mainnet.

### 2. Concepts (`concepts.html`)
A visual reference page presenting core Web3 concepts as side-by-side comparison cards. 
Covers: Web2 vs Web3, Ethereum vs Bitcoin, Public Key vs Private Key, and Blockchain vs 
Traditional Databases. Written in simple language — designed to educate, not overwhelm.

### 3. Live Prices (`prices.html`)
A live cryptocurrency price dashboard that fetches real-time data from the CoinGecko 
public API. Displays current USD prices and 24-hour change percentages for ETH, BTC, 
SOL, and MATIC — with color-coded up/down indicators and a manual refresh button.

### 4. Block Simulator (`simulator.html`)
An interactive blockchain simulator built in pure JavaScript. Users can input block data, 
mine blocks using a simulated proof-of-work algorithm (SHA-256 hash starting with "00"), 
and watch Block 2 automatically break when Block 1's data is changed — demonstrating 
chain immutability in action.

---

## How to Run Locally

No installation or build tools required.

**Option 1 — Open directly in browser:**
1. Download or clone this repository
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)

**Option 2 — Use Live Server (recommended):**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click `index.html` → Click **"Open with Live Server"**
3. The site will open at `http://127.0.0.1:5500`

> The Live Prices page requires an internet connection to fetch data from CoinGecko.

---

## Known Issues & Future Improvements

**Known Issues:**
- CoinGecko's free API has rate limits; refreshing too frequently may temporarily 
  return empty data
- The block mining simulator may slow down the browser tab slightly on very 
  low-powered devices due to the SHA-256 loop

**Things I Would Improve:**
- Add a search bar on the Live Prices page to look up any coin by name
- Add animated sparkline charts showing 7-day price trends per coin
- Make the Block Simulator support adding more than 2 blocks dynamically
- Add localStorage support to save mined block state between sessions
- Deploy the site on Vercel or GitHub Pages for a live public URL

---

## Built By
**Shravani Sawant** 
<br>
GitHub: [github.com/Shravani-Sawant28](https://github.com/Shravani-Sawant28)
<br>
Demo: https://drive.google.com/file/d/1ykcoB--WFmkwXnfQ2fkVClQBgTos3kWP/view?usp=sharing
<br>
<br>
<img width="955" height="501" alt="Screenshot 2026-04-19 122930" src="https://github.com/user-attachments/assets/197c06dc-2214-419f-882d-54749f91d545" />
<br>
<img width="953" height="500" alt="Screenshot 2026-04-19 122948" src="https://github.com/user-attachments/assets/d4a35c33-60a6-4e77-985c-cb3e7c91ddbf" />
<br>
<img width="960" height="419" alt="Screenshot 2026-04-19 123006" src="https://github.com/user-attachments/assets/db682e9a-d2e5-481b-89b9-6e6a30fc1a6c" />
<br>
<img width="960" height="501" alt="Screenshot 2026-04-20 081508" src="https://github.com/user-attachments/assets/fe79a033-4b80-4041-8e99-64a5297ebc3c" />

