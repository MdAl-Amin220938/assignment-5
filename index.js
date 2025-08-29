
        // Emergency services data
        const emergencyServices = [
            {
                id: 1,
                icon: "🚑",
                name: "National Emergency Number",
                nameEn: "National Emergency",
                number: "999",
                category: "All"
            },
            {
                id: 2,
                icon: "👮",
                name: "Police Helpline Number",
                nameEn: "Police",
                number: "999",
                category: "Police "
            },
            {
                id: 3,
                icon: "🔥",
                name: "Fire Service Number",
                nameEn: "Fire Service",
                number: "999",
                category: "Fire "
            },
            
            {
                id: 4,
                icon: "🚑",
                name: "Ambulance Service",
                nameEn: "Ambulance",
                number: "1994-999999",
                category: "Health"
            },
            {
                id: 5,
                icon: "🌊",
                name: "Women & Child Helpline",
                nameEn: "Women & Child Helpline",
                number: "109",
                category: "Help"
            },
            {
                id: 6,
                icon: "🚑",
                name: "Anti-Corruption Helpline",
                nameEn: "Anti-Corruption ",
                number: "106",
                category: "Govt."
            },
            {
                id: 7,
                icon: "🚑",
                name: "Electricity Helpline",
                nameEn: "Electricity Outage ",
                number: "16216",
                category: "Electricity"
            },
            {
                id: 8,
                icon: "🚑",
                name: "Brac Helpline",
                nameEn: "Brac ",
                number: "16445",
                category: "NGO"
            },
            {
                id: 9,
                icon: "🚑",
                name: "Bangladesh Railway Helpline ",
                nameEn: "Bangladesh Railway ",
                number: "163",
                category: "Travel"
            }
        ];

        // State management
        let state = {
            heartCount: 0,
            coinCount: 100,
            copyCount: 0,
            callHistory: []
        };

        // DOM Elements
        const cardsContainer = document.getElementById('cards-container');
        const historyList = document.getElementById('history-list');
        const clearHistoryBtn = document.getElementById('clear-history');
        const heartCountElement = document.getElementById('heart-count');
        const coinCountElement = document.getElementById('coin-count');
        const copyCountElement = document.getElementById('copy-count');

        // Initialize the page
        function init() {
            renderCards();
            updateUI();
            attachEventListeners();
        }

        // Render emergency service cards
        function renderCards() {
            cardsContainer.innerHTML = '';
            
            emergencyServices.forEach(service => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <div class="card-header">
                        <div class="card-icon">${service.icon}</div>
                        <div class="heart-icon" data-id="${service.id}">🤍</div>
                    </div>
                    <div class="card-body">
                        <div class="service-name">${service.name}</div>
                        <div class="service-name-en">${service.nameEn}</div>
                        <div class="hotline-number">${service.number}</div>
                        <div class="category-badge">${service.category}</div>
                    </div>
                    <div class="card-footer">
                        <button class="btn btn-copy" data-number="${service.number}">
                            📋 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M288 64C252.7 64 224 92.7 224 128L224 384C224 419.3 252.7 448 288 448L480 448C515.3 448 544 419.3 544 384L544 183.4C544 166 536.9 149.3 524.3 137.2L466.6 81.8C454.7 70.4 438.8 64 422.3 64L288 64zM160 192C124.7 192 96 220.7 96 256L96 512C96 547.3 124.7 576 160 576L352 576C387.3 576 416 547.3 416 512L416 496L352 496L352 512L160 512L160 256L176 256L176 192L160 192z"/></svg> Copy
                        </button>
                        <button class="btn btn-call" data-id="${service.id}" data-name="${service.name}" data-number="${service.number}">
                            📞 Call
                        </button>
                    </div>
                `;
                cardsContainer.appendChild(card);
            });
        }

        // Update UI with current state
        function updateUI() {
            heartCountElement.textContent = state.heartCount;
            coinCountElement.textContent = state.coinCount;
            copyCountElement.textContent = state.copyCount;
            
            // Update history list
            historyList.innerHTML = '';
            if (state.callHistory.length === 0) {
                historyList.innerHTML = '<li class="history-item">No call history yet</li>';
            } else {
                state.callHistory.forEach(item => {
                    const li = document.createElement('li');
                    li.className = 'history-item';
                    li.innerHTML = `
                        <div>
                            <div class="history-service">${item.name}</div>
                            <div>${item.number}</div>
                        </div>
                        <div class="history-time">${item.time}</div>
                    `;
                    historyList.appendChild(li);
                });
            }
        }

        // Attach event listeners
        function attachEventListeners() {
            // Heart icons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('heart-icon')) {
                    const heartIcon = e.target;
                    const serviceId = parseInt(heartIcon.getAttribute('data-id'));
                    
                    // Toggle heart state
                    if (heartIcon.textContent === '🤍') {
                        heartIcon.textContent = '❤️';
                        heartIcon.classList.add('active');
                        state.heartCount++;
                    } else {
                        heartIcon.textContent = '🤍';
                        heartIcon.classList.remove('active');
                        state.heartCount--;
                    }
                    
                    updateUI();
                }
            });
            
            // Copy buttons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('btn-copy')) {
                    const number = e.target.getAttribute('data-number');
                    
                    // Copy to clipboard
                    navigator.clipboard.writeText(number).then(() => {
                        alert(`Number ${number} copied to clipboard!`);
                        state.copyCount++;
                        updateUI();
                    }).catch(err => {
                        console.error('Failed to copy: ', err);
                        alert('Failed to copy number. Please try again.');
                    });
                }
            });
            
            // Call buttons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('btn-call')) {
                    const serviceId = parseInt(e.target.getAttribute('data-id'));
                    const serviceName = e.target.getAttribute('data-name');
                    const serviceNumber = e.target.getAttribute('data-number');
                    
                    // Check if user has enough coins
                    if (state.coinCount < 20) {
                        alert("You don't have enough coins to make a call. Minimum 20 coins required.");
                        return;
                    }
                    
                    // Deduct coins
                    state.coinCount -= 20;
                    
                    // Add to call history with current time
                    const now = new Date();
                    const timeString = now.toLocaleTimeString();
                    
                    state.callHistory.unshift({
                        id: serviceId,
                        name: serviceName,
                        number: serviceNumber,
                        time: timeString
                    });
                    
                    // Show alert
                    alert(`Calling ${serviceName} at ${serviceNumber}`);
                    
                    updateUI();
                }
            });
            
            // Clear history button
            clearHistoryBtn.addEventListener('click', function() {
                state.callHistory = [];
                updateUI();
            });
        }

        // Initialize the application
        init();
    