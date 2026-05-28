function setLoading(id) {
  document.getElementById(id).innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <span>Fetching data...</span>
    </div>`;
}

function setError(id, msg) {
  document.getElementById(id).innerHTML =
    `<div class="error-msg">❌ ${msg}</div>`;
}

// ====== JOKE ======
async function fetchJoke() {
  setLoading('jokeBody');
  try {
    const res = await fetch('https://v2.jokeapi.dev/joke/Any?blacklistFlags=racist,sexist');
    const data = await res.json();
    const body = document.getElementById('jokeBody');
    if (data.type === 'twopart') {
      body.innerHTML = `
        <p class="joke-setup">${data.setup}</p>
        <p class="joke-delivery">💬 ${data.delivery}</p>
        <small style="color:#404050;font-size:0.72rem;">Category: ${data.category}</small>`;
    } else {
      body.innerHTML = `
        <p class="joke-single">${data.joke}</p>
        <small style="color:#404050;font-size:0.72rem;">Category: ${data.category}</small>`;
    }
  } catch (e) {
    setError('jokeBody', 'Failed to fetch joke. Try again!');
  }
}

// ====== NASA ======
async function fetchNASA() {
  setLoading('nasaBody');
  try {
    const res = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
    const data = await res.json();
    document.getElementById('nasaBody').innerHTML = `
      ${data.media_type === 'image'
        ? `<img class="nasa-img" src="${data.url}" alt="${data.title}"/>`
        : `<p style="color:#a0a0b0;font-size:0.85rem;">Today's APOD is a video — <a href="${data.url}" target="_blank" style="color:#7c3aed;">Watch here</a></p>`
      }
      <div class="nasa-title">${data.title}</div>
      <div class="nasa-date">📅 ${data.date}</div>
      <div class="nasa-explanation">${data.explanation}</div>`;
  } catch (e) {
    setError('nasaBody', 'Failed to fetch NASA data. Try again!');
  }
}

// ====== CRYPTO ======
async function fetchCrypto() {
  setLoading('cryptoBody');
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1'
    );
    const data = await res.json();
    const list = data.map((coin, i) => {
      const change = coin.price_change_percentage_24h;
      const changeClass = change >= 0 ? 'positive' : 'negative';
      const changeSign = change >= 0 ? '+' : '';
      return `
        <div class="crypto-item">
          <span class="crypto-rank">#${i + 1}</span>
          <img class="crypto-img" src="${coin.image}" alt="${coin.name}"/>
          <div style="flex:1">
            <div class="crypto-name">${coin.name}</div>
            <div class="crypto-symbol">${coin.symbol}</div>
          </div>
          <div style="text-align:right">
            <div class="crypto-price">$${coin.current_price.toLocaleString()}</div>
            <div class="crypto-change ${changeClass}">${changeSign}${change?.toFixed(2)}%</div>
          </div>
        </div>`;
    }).join('');
    document.getElementById('cryptoBody').innerHTML =
      `<div class="crypto-list">${list}</div>
       <small style="color:#404050;font-size:0.72rem;">Live prices via CoinGecko · USD</small>`;
  } catch (e) {
    setError('cryptoBody', 'Failed to fetch crypto prices. Try again!');
  }
}

// ====== DOG ======
async function fetchDog() {
  setLoading('dogBody');
  try {
    const res = await fetch('https://dog.ceo/api/breeds/image/random');
    const data = await res.json();
    const breed = data.message.split('/')[4].replace('-', ' ');
    document.getElementById('dogBody').innerHTML = `
      <img class="dog-img" src="${data.message}" alt="Random dog"/>
      <small style="color:#606070;font-size:0.78rem;">Breed: ${breed}</small>`;
  } catch (e) {
    setError('dogBody', 'Failed to fetch dog image. Try again!');
  }
}

// ====== COUNTRY ======
async function fetchCountry() {
  const query = document.getElementById('countryInput').value.trim();
  if (!query) return;
  const bodyId = 'countryBody';
  document.getElementById(bodyId).innerHTML = `
    <div class="search-row">
      <input type="text" id="countryInput" placeholder="Enter country name..." value="${query}"/>
      <button class="btn-search" onclick="fetchCountry()">Search</button>
    </div>
    <div class="loading"><div class="spinner"></div><span>Fetching...</span></div>`;
  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Not found');
    const data = await res.json();
    const c = data[0];
    const currencies = Object.values(c.currencies || {}).map(cur => cur.name).join(', ') || 'N/A';
    const languages = Object.values(c.languages || {}).join(', ') || 'N/A';
    const population = c.population.toLocaleString();
    document.getElementById(bodyId).innerHTML = `
      <div class="search-row">
        <input type="text" id="countryInput" placeholder="Enter country name..." value="${query}"/>
        <button class="btn-search" onclick="fetchCountry()">Search</button>
      </div>
      <div class="country-header">
        <span class="country-flag">${c.flag}</span>
        <div>
          <div class="country-name">${c.name.common}</div>
          <div class="country-official">${c.name.official}</div>
        </div>
      </div>
      <div class="country-grid">
        <div class="country-stat"><label>Capital</label><span>${c.capital?.[0] || 'N/A'}</span></div>
        <div class="country-stat"><label>Population</label><span>${population}</span></div>
        <div class="country-stat"><label>Region</label><span>${c.region}</span></div>
        <div class="country-stat"><label>Subregion</label><span>${c.subregion || 'N/A'}</span></div>
        <div class="country-stat"><label>Currency</label><span>${currencies}</span></div>
        <div class="country-stat"><label>Languages</label><span>${languages}</span></div>
      </div>`;
  } catch (e) {
    document.getElementById(bodyId).innerHTML = `
      <div class="search-row">
        <input type="text" id="countryInput" placeholder="Enter country name..." value="${query}"/>
        <button class="btn-search" onclick="fetchCountry()">Search</button>
      </div>
      <div class="error-msg">❌ Country "${query}" not found. Try another name!</div>`;
  }
}

// ====== CAT FACT ======
async function fetchCatFact() {
  setLoading('catBody');
  try {
    const res = await fetch('https://catfact.ninja/fact');
    const data = await res.json();
    document.getElementById('catBody').innerHTML = `
      <p class="cat-fact">${data.fact}</p>
      <small style="color:#404050;font-size:0.72rem;">Length: ${data.length} characters</small>`;
  } catch (e) {
    setError('catBody', 'Failed to fetch cat fact. Try again!');
  }
}

document.getElementById('countryInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') fetchCountry();
});