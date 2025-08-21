function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("show");
}

async function signUp() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const res = await fetch('http://localhost:3000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message || data.error);
  }

  async function signIn() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const res = await fetch('http://localhost:3000/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message || data.error);
  }

// Match game

const zodiacSigns = {
            'Aries': { element: 'Fire', image: 'https://i.pinimg.com/1200x/c6/a7/09/c6a70909d8fa784648c13ce0a4ddfcda.jpg' },
            'Taurus': { element: 'Earth', image: 'https://i.pinimg.com/1200x/f9/eb/ad/f9ebad9d2a7d4a2cdd75f643055e2f4a.jpg' },
            'Gemini': { element: 'Air', image:  'https://i.pinimg.com/1200x/16/fc/d0/16fcd088a58374474c3e7ea0147a6850.jpg'},
            'Cancer': { element: 'Water', image:  'https://i.pinimg.com/1200x/18/45/6b/18456b097f10a00e2e421ea21a1c4585.jpg'},
            'Leo': { element: 'Fire', image:  'zodiacAnimal/leo.png'},
            'Virgo': { element: 'Earth', image:  'https://i.pinimg.com/1200x/d9/7e/38/d97e38e607785fbf96a8fc79e355e6b2.jpg'},
            'Libra': { element: 'Air', image:  'https://i.pinimg.com/736x/a1/f2/72/a1f2722a4fd19764dd3611ed99d9685b.jpg'},
            'Scorpio': { element: 'Water', image:  'zodiacAnimal/scor.png'},
            'Sagittarius': { element: 'Fire', image:  'zodiacAnimal/sagi.jpg'},
            'Capricorn': { element: 'Earth', image:  'zodiacAnimal/capi.png'},
            'Aquarius': { element: 'Air', image: 'zodiacAnimal/aqua.png' },
            'Pisces': { element: 'Water', image: 'zodiacAnimal/pisces.png' }
        };

        // DOM elements
        const yourSignEl = document.getElementById('your-sign');
        const partnerSignEl = document.getElementById('partner-sign');
        const yourNameInputEl = document.getElementById('your-name-input');
        const partnerNameInputEl = document.getElementById('partner-name-input');
        const calculateBtn = document.getElementById('calculate-btn');
        const infoBtn = document.getElementById('info-btn');
        const infoModal = document.getElementById('info-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const resultArea = document.getElementById('result-area');
        const scoreDisplay = document.getElementById('score-display');
        const messageDisplay = document.getElementById('message-display');
        const yourZodiacImg = document.getElementById('your-zodiac-img');
        const partnerZodiacImg = document.getElementById('partner-zodiac-img');
        
        /**
         * The image URL for the placeholder when no sign is selected.
         */
        const placeholderImage = 'https://placehold.co/128x128/000000/ffffff?text=?';

       
        const updateZodiacImage = (sign, imgElement) => {
            if (zodiacSigns[sign]) {
                // Use the image URL from the zodiacSigns object
                imgElement.src = zodiacSigns[sign].image;
                imgElement.alt = `${sign} Zodiac Symbol`;
            } else {
                // Set the placeholder image if no sign is selected
                imgElement.src = placeholderImage;
                imgElement.alt = "Zodiac Placeholder";
            }
        };

        // Event listeners to update images on change
        yourSignEl.addEventListener('change', (e) => updateZodiacImage(e.target.value, yourZodiacImg));
        partnerSignEl.addEventListener('change', (e) => updateZodiacImage(e.target.value, partnerZodiacImg));

        // Initialize images on page load
        document.addEventListener('DOMContentLoaded', () => {
            updateZodiacImage(yourSignEl.value, yourZodiacImg);
            updateZodiacImage(partnerSignEl.value, partnerZodiacImg);
        });

        const calculateCompatibility = (sign1, sign2) => {
            const data1 = zodiacSigns[sign1];
            const data2 = zodiacSigns[sign2];

            if (!data1 || !data2) {
                return { score: 0, message: "Please select both signs to calculate." };
            }

            const element1 = data1.element;
            const element2 = data2.element;
            let score = 0;
            let message = '';

            // Compatibility scoring logic
            if (sign1 === sign2) {
                score = 95;
                message = `a perfect match! There is a deep, immediate understanding between two ${sign1}s.`;
            } else if (element1 === element2) {
                score = 85;
                message = `a natural and easy connection. You understand each other on a fundamental level, sharing similar needs and desires.`;
            } else if (
                // Complementary elements
                (element1 === 'Fire' && element2 === 'Air') || (element1 === 'Air' && element2 === 'Fire') ||
                (element1 === 'Earth' && element2 === 'Water') || (element1 === 'Water' && element2 === 'Earth')
            ) {
                score = 80;
                message = `a dynamic and harmonious partnership. You bring out the best in each other, balancing your strengths and weaknesses.`;
            } else {
                // Other combinations
                score = 50 + Math.floor(Math.random() * 20); // A bit of randomness for fun
                message = `an intriguing pairing with potential for growth. While you may have differences, you can learn a lot from each other.`;
            }

            // More specific messages for different scores
            if (score > 90) {
                message = `Soulmate potential! The stars have aligned for this divine connection.`;
            } else if (score > 80) {
                message = `A celestial match made in heaven. Your relationship is built on harmony and shared values.`;
            } else if (score > 70) {
                message = `High potential! With open hearts and communication, you can build a wonderful future together.`;
            } else if (score > 60) {
                message = `A strong bond with good compatibility. You can navigate life's challenges with ease.`;
            } else if (score > 50) {
                message = `A unique pairing with room for growth. Embrace your differences to learn and evolve together.`;
            } else {
                message = `This pairing may require extra effort, but all relationships can thrive with love and dedication.`;
            }

            return { score, message };
        };

        // Event listener for the "Calculate" button
        calculateBtn.addEventListener('click', () => {
            const yourSign = yourSignEl.value;
            const partnerSign = partnerSignEl.value;
            const yourName = yourNameInputEl.value.trim() || "You";
            const partnerName = partnerNameInputEl.value.trim() || "Your Partner";

            // Simple validation
            if (!yourSign || !partnerSign) {
                scoreDisplay.textContent = 'Oops!';
                messageDisplay.textContent = 'Please select both signs to continue.';
                return;
            }

            // Calculate compatibility
            const { score, message } = calculateCompatibility(yourSign, partnerSign);
            
            // Display results with animation and personalized message
            resultArea.classList.add('opacity-0', 'translate-y-4');
            setTimeout(() => {
                scoreDisplay.textContent = `${score}%`;
                messageDisplay.textContent = `${yourName} and ${partnerName}, you have ${message.toLowerCase()}`;
                resultArea.classList.remove('opacity-0', 'translate-y-4');
            }, 300); // Wait for the fade-out before fading in new content
        });

        if (infoBtn) {
            infoBtn.addEventListener('click', () => {
                infoModal.classList.remove('hidden');
            });
        }
        closeModalBtn.addEventListener('click', () => {
            infoModal.classList.add('hidden');
        });

        // Close modal when clicking outside of it
        infoModal.addEventListener('click', (event) => {
            if (event.target === infoModal) {
                infoModal.classList.add('hidden');
            }
        });