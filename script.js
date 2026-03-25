// --- Theme Management ---
const themeToggleBtn = document.getElementById('theme-toggle');

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.hasAttribute('data-theme');
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});

// --- Utility Functions ---
/**
 * Generic fetch function with error handling.
 * @param {string} url - API endpoint
 * @returns {Promise<any>} JSON response data
 */
async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return await response.json();
}

/**
 * Utility to toggle loading spinners and clear output container
 */
function startLoading(loaderId, outputId, actionsId = null) {
    document.getElementById(loaderId).style.display = 'flex';
    const outputEl = document.getElementById(outputId);
    outputEl.classList.add('hidden');
    outputEl.classList.remove('fade-in');
    
    if (actionsId) {
        document.getElementById(actionsId).classList.add('hidden');
    }
}

/**
 * Utility to stop loading spinners and show the newly injected DOM
 */
function stopLoading(loaderId, outputId, actionsId = null) {
    document.getElementById(loaderId).style.display = 'none';
    const outputEl = document.getElementById(outputId);
    outputEl.classList.remove('hidden');
    // Re-trigger animation by utilizing reflow
    void outputEl.offsetWidth; 
    outputEl.classList.add('fade-in');

    if (actionsId) {
        document.getElementById(actionsId).classList.remove('hidden');
    }
}

/**
 * Extracts a readable breed name from the dog CEO URL
 * Format: https://images.dog.ceo/breeds/hound-english/n02089973_1.jpg
 */
function extractDogBreed(url) {
    try {
        const parts = url.split('/');
        const breedPart = parts[4]; // 'hound-english'
        if (!breedPart) return 'Unknown Breed';
        
        // Convert to readable text (e.g., 'hound-english' -> 'English Hound')
        return breedPart.split('-').reverse().map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    } catch {
        return 'Unknown Breed';
    }
}

// --- 1. Dog Finder API ---
const btnGetDog = document.getElementById('btn-get-dog');
const btnCopyDog = document.getElementById('btn-copy-dog');
let currentDogUrl = '';

async function handleGetDog() {
    startLoading('loader-dog', 'output-dog', 'actions-dog');
    const outputEl = document.getElementById('output-dog');

    try {
        const data = await fetchData('https://dog.ceo/api/breeds/image/random');
        if (data.status === 'success') {
            currentDogUrl = data.message;
            const breedName = extractDogBreed(currentDogUrl);
            
            outputEl.innerHTML = `
                <div class="dog-image-wrapper">
                    <img src="${currentDogUrl}" alt="A cute dog">
                </div>
                <h3 class="dog-breed">${breedName}</h3>
            `;
            stopLoading('loader-dog', 'output-dog', 'actions-dog');
        } else {
            throw new Error('API returned failure status');
        }
    } catch (error) {
        outputEl.innerHTML = `<p class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> Failed to fetch dog: ${error.message}</p>`;
        stopLoading('loader-dog', 'output-dog'); // Don't show actions on error
    }
}

btnGetDog.addEventListener('click', handleGetDog);

// Clipboard API for copy copying image URL
btnCopyDog.addEventListener('click', async () => {
    if (!currentDogUrl) return;
    try {
        await navigator.clipboard.writeText(currentDogUrl);
        const originalText = btnCopyDog.innerHTML;
        btnCopyDog.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
        btnCopyDog.style.backgroundColor = 'var(--primary-color)';
        btnCopyDog.style.color = 'white';
        
        setTimeout(() => {
            btnCopyDog.innerHTML = originalText;
            btnCopyDog.style.backgroundColor = '';
            btnCopyDog.style.color = '';
        }, 2000);
    } catch (err) {
        alert('Failed to copy URL. Clipboard API might be restricted.');
    }
});


// --- 2. Joke Generator API ---
const btnGetJoke = document.getElementById('btn-get-joke');
const btnNextJoke = document.getElementById('btn-next-joke');

async function handleGetJoke() {
    startLoading('loader-joke', 'output-joke', 'actions-joke');
    const outputEl = document.getElementById('output-joke');

    try {
        const joke = await fetchData('https://official-joke-api.appspot.com/random_joke');
        outputEl.innerHTML = `
            <p class="joke-setup">${joke.setup}</p>
            <p class="joke-punchline">${joke.punchline}</p>
        `;
        stopLoading('loader-joke', 'output-joke', 'actions-joke');
    } catch (error) {
        outputEl.innerHTML = `<p class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> Failed to fetch joke: ${error.message}</p>`;
        stopLoading('loader-joke', 'output-joke');
    }
}

btnGetJoke.addEventListener('click', handleGetJoke);
btnNextJoke.addEventListener('click', handleGetJoke);


// --- 3. Random User Profile API ---
const btnGetUser = document.getElementById('btn-get-user');

async function handleGetUser() {
    startLoading('loader-user', 'output-user');
    const outputEl = document.getElementById('output-user');

    try {
        const data = await fetchData('https://randomuser.me/api/');
        const user = data.results[0];
        
        const fullName = `${user.name.first} ${user.name.last}`;
        const image = user.picture.large;
        const email = user.email;
        const country = user.location.country;
        const age = user.dob.age;
        const phone = user.phone;

        outputEl.innerHTML = `
            <div class="user-profile">
                <img src="${image}" alt="${fullName}">
                <h3>${fullName}</h3>
                <ul class="user-details">
                    <li><i class="fa-solid fa-envelope"></i> ${email}</li>
                    <li><i class="fa-solid fa-location-dot"></i> ${country}</li>
                    <li><i class="fa-solid fa-cake-candles"></i> ${age} years old</li>
                    <li><i class="fa-solid fa-phone"></i> ${phone}</li>
                </ul>
            </div>
        `;
        stopLoading('loader-user', 'output-user');
    } catch (error) {
        outputEl.innerHTML = `<p class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> Failed to fetch user: ${error.message}</p>`;
        stopLoading('loader-user', 'output-user');
    }
}

btnGetUser.addEventListener('click', handleGetUser);


// --- 4. Country Info Explorer API ---
const btnSearchCountry = document.getElementById('btn-search-country');
const inputCountry = document.getElementById('input-country');

async function handleSearchCountry() {
    const countryName = inputCountry.value.trim();
    if (!countryName) return;

    startLoading('loader-country', 'output-country');
    const outputEl = document.getElementById('output-country');

    try {
        // Warning: API returns an array of matched countries
        const data = await fetchData(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`);
        const country = data[0]; // Take the first result

        const name = country.name.common;
        const flag = country.flags.svg || country.flags.png;
        const capital = country.capital ? country.capital[0] : 'None';
        const population = country.population.toLocaleString(); // Add commas
        const region = country.region;

        outputEl.innerHTML = `
            <div class="country-profile">
                <h3>${name}</h3>
                <img src="${flag}" alt="Flag of ${name}" class="country-flag">
                <div class="country-details">
                    <div>
                        <span>Capital</span>
                        <span>${capital}</span>
                    </div>
                    <div>
                        <span>Population</span>
                        <span>${population}</span>
                    </div>
                    <div>
                        <span>Region</span>
                        <span>${region}</span>
                    </div>
                </div>
            </div>
        `;
        stopLoading('loader-country', 'output-country');
    } catch (error) {
        // Specific user-friendly error for 404 (not found)
        const errorMsg = error.message.includes('404') ? 'Country not found.' : error.message;
        outputEl.innerHTML = `<p class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> Error: ${errorMsg}</p>`;
        stopLoading('loader-country', 'output-country');
    }
}

btnSearchCountry.addEventListener('click', handleSearchCountry);
inputCountry.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearchCountry();
    }
});
