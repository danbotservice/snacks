// Beer menu storage
let beerMenu = [];

// User preferences
let userPreferences = {
    style: 'any',
    priority: 'balanced',
    abv: 'any'
};

// Navigation functions
function goToMenuInput() {
    // Save preferences
    userPreferences.style = document.getElementById('style-preference').value;
    userPreferences.priority = document.getElementById('priority').value;
    userPreferences.abv = document.getElementById('abv-preference').value;

    // Switch sections
    document.getElementById('preferences-section').classList.remove('active');
    document.getElementById('menu-section').classList.add('active');
}

function goToPreferences() {
    document.getElementById('menu-section').classList.remove('active');
    document.getElementById('preferences-section').classList.add('active');
}

function startOver() {
    beerMenu = [];
    document.getElementById('recommendation-section').classList.remove('active');
    document.getElementById('preferences-section').classList.add('active');
    document.getElementById('beer-list').innerHTML = '';
    updateRecommendButton();
}

// Beer management functions
function addBeer() {
    const name = document.getElementById('beer-name').value.trim();
    const style = document.getElementById('beer-style').value;
    const abv = parseFloat(document.getElementById('beer-abv').value);
    const price = parseFloat(document.getElementById('beer-price').value);
    const rating = parseInt(document.getElementById('beer-rating').value) || 70; // Default rating
    const rarity = document.getElementById('beer-rarity').value;

    // Validation
    if (!name || !abv || !price) {
        alert('Please fill in all required fields (Name, ABV, Price)');
        return;
    }

    const beer = {
        id: Date.now(),
        name,
        style,
        abv,
        price,
        rating,
        rarity
    };

    beerMenu.push(beer);
    displayBeerList();
    clearForm();
    updateRecommendButton();
}

function removeBeer(id) {
    beerMenu = beerMenu.filter(beer => beer.id !== id);
    displayBeerList();
    updateRecommendButton();
}

function displayBeerList() {
    const listElement = document.getElementById('beer-list');

    if (beerMenu.length === 0) {
        listElement.innerHTML = '<p class="empty-state">No beers added yet. Add your first beer below!</p>';
        return;
    }

    listElement.innerHTML = `
        <div class="beer-list-header">
            <h3>Beers on the menu (${beerMenu.length})</h3>
        </div>
        <div class="beer-items">
            ${beerMenu.map(beer => `
                <div class="beer-item">
                    <div class="beer-item-main">
                        <div class="beer-item-name">${beer.name}</div>
                        <div class="beer-item-details">
                            ${beer.style} • ${beer.abv}% ABV • $${beer.price.toFixed(2)} • Rating: ${beer.rating} • ${formatRarity(beer.rarity)}
                        </div>
                    </div>
                    <button class="btn-remove" onclick="removeBeer(${beer.id})">×</button>
                </div>
            `).join('')}
        </div>
    `;
}

function formatRarity(rarity) {
    const labels = {
        'common': 'Common',
        'uncommon': 'Uncommon',
        'rare': 'Rare',
        'very-rare': 'Very Rare'
    };
    return labels[rarity] || rarity;
}

function clearForm() {
    document.getElementById('beer-name').value = '';
    document.getElementById('beer-style').value = 'lager';
    document.getElementById('beer-abv').value = '';
    document.getElementById('beer-price').value = '';
    document.getElementById('beer-rating').value = '';
    document.getElementById('beer-rarity').value = 'common';
}

function updateRecommendButton() {
    const btn = document.getElementById('recommend-btn');
    btn.disabled = beerMenu.length === 0;
}

// Recommendation algorithm
function getRecommendation() {
    if (beerMenu.length === 0) {
        alert('Please add at least one beer to the menu');
        return;
    }

    // Score each beer based on user preferences
    const scoredBeers = beerMenu.map(beer => {
        let score = 0;
        let reasons = [];

        // 1. Style preference (30 points)
        if (userPreferences.style === 'any' || beer.style === userPreferences.style) {
            score += 30;
            if (userPreferences.style !== 'any') {
                reasons.push(`matches your ${beer.style.toUpperCase()} preference`);
            }
        }

        // 2. ABV preference (15 points)
        if (userPreferences.abv === 'any') {
            score += 15;
        } else if (userPreferences.abv === 'low' && beer.abv < 5) {
            score += 15;
            reasons.push('has your preferred low ABV');
        } else if (userPreferences.abv === 'medium' && beer.abv >= 5 && beer.abv <= 7) {
            score += 15;
            reasons.push('has your preferred medium ABV');
        } else if (userPreferences.abv === 'high' && beer.abv > 7) {
            score += 15;
            reasons.push('has your preferred high ABV');
        }

        // 3. Priority-based scoring (55 points)
        switch (userPreferences.priority) {
            case 'rare':
                // Rarity scoring
                const rarityScores = {
                    'common': 5,
                    'uncommon': 20,
                    'rare': 40,
                    'very-rare': 55
                };
                score += rarityScores[beer.rarity] || 5;
                if (beer.rarity === 'rare' || beer.rarity === 'very-rare') {
                    reasons.push(`is ${formatRarity(beer.rarity).toLowerCase()}`);
                }
                break;

            case 'value':
                // Value: ABV per dollar (higher is better)
                const valueScore = (beer.abv / beer.price) * 10;
                const normalizedValue = Math.min(valueScore, 55); // Cap at 55
                score += normalizedValue;
                const abvPerDollar = (beer.abv / beer.price).toFixed(2);
                reasons.push(`excellent value (${abvPerDollar} ABV per $)`);
                break;

            case 'rated':
                // Rating-based (0-100 scale, normalize to 55 points)
                score += (beer.rating / 100) * 55;
                if (beer.rating >= 90) {
                    reasons.push(`highly rated (${beer.rating}/100)`);
                }
                break;

            case 'balanced':
            default:
                // Balanced: consider rating and reasonable price
                score += (beer.rating / 100) * 35;
                if (beer.price <= 10) {
                    score += 20;
                }
                break;
        }

        return {
            ...beer,
            score,
            reasons
        };
    });

    // Sort by score
    scoredBeers.sort((a, b) => b.score - a.score);

    // Get top recommendation
    const topBeer = scoredBeers[0];
    const alternatives = scoredBeers.slice(1, 4);

    displayRecommendation(topBeer, alternatives);

    // Switch to recommendation section
    document.getElementById('menu-section').classList.remove('active');
    document.getElementById('recommendation-section').classList.add('active');
}

function displayRecommendation(topBeer, alternatives) {
    const resultElement = document.getElementById('recommendation-result');

    let reasonsText = '';
    if (topBeer.reasons.length > 0) {
        reasonsText = `<div class="reasons">
            <strong>Why this beer?</strong> It ${topBeer.reasons.join(', ')}.
        </div>`;
    }

    let alternativesHtml = '';
    if (alternatives.length > 0) {
        alternativesHtml = `
            <div class="alternatives">
                <h3>Other good options:</h3>
                ${alternatives.map((beer, index) => `
                    <div class="alternative-beer">
                        <span class="alt-rank">${index + 2}.</span>
                        <div>
                            <div class="alt-name">${beer.name}</div>
                            <div class="alt-details">${beer.style} • ${beer.abv}% ABV • $${beer.price.toFixed(2)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    resultElement.innerHTML = `
        <div class="recommendation-card">
            <div class="recommendation-header">
                <div class="beer-icon">🍺</div>
                <h3>${topBeer.name}</h3>
            </div>
            <div class="recommendation-details">
                <div class="detail-item">
                    <span class="detail-label">Style:</span>
                    <span class="detail-value">${topBeer.style.toUpperCase()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">ABV:</span>
                    <span class="detail-value">${topBeer.abv}%</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Price:</span>
                    <span class="detail-value">$${topBeer.price.toFixed(2)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Rating:</span>
                    <span class="detail-value">${topBeer.rating}/100</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Rarity:</span>
                    <span class="detail-value">${formatRarity(topBeer.rarity)}</span>
                </div>
            </div>
            ${reasonsText}
        </div>
        ${alternativesHtml}
    `;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayBeerList();
});
