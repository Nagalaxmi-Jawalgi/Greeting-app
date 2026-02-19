// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetButton = document.getElementById('greetButton');
const greetingMessage = document.getElementById('greetingMessage');
const confettiCanvas = document.getElementById('confettiCanvas');
const partyPopperContainer = document.getElementById('partyPopperContainer');
const glowBurstContainer = document.getElementById('glowBurstContainer');

// Animation state
let currentAnimation = null;
let animationTimeout = null;

// Setup canvas
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

// Resize canvas on window resize
window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

// Animation types
const ANIMATION_TYPES = {
    CONFETTI: 'confetti',
    PARTY_POPPER: 'partyPopper',
    GLOW_BURST: 'glowBurst'
};

// Confetti Animation
class ConfettiAnimation {
    constructor() {
        this.particles = [];
        this.animationId = null;
        this.duration = 2000; // 2 seconds
        this.startTime = null;
    }

    start() {
        this.clear();
        this.startTime = Date.now();
        
        // Create confetti particles
        const particleCount = 100;
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8'];
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * confettiCanvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10
            });
        }
        
        this.animate();
    }

    animate() {
        const elapsed = Date.now() - this.startTime;
        
        if (elapsed < this.duration) {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            
            this.particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.1; // gravity
                particle.rotation += particle.rotationSpeed;
                
                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate((particle.rotation * Math.PI) / 180);
                ctx.fillStyle = particle.color;
                ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
                ctx.restore();
            });
            
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.clear();
        }
    }

    clear() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        this.particles = [];
    }
}

// Party Popper Animation
class PartyPopperAnimation {
    constructor() {
        this.poppers = [];
        this.animationTimeout = null;
    }

    start() {
        this.clear();
        
        const emojis = ['🎉', '🎊', '✨', '🌟', '💫', '⭐', '🎈', '🎁'];
        const popperCount = 30;
        
        for (let i = 0; i < popperCount; i++) {
            const popper = document.createElement('div');
            popper.className = 'party-popper';
            popper.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            popper.style.left = Math.random() * 100 + '%';
            popper.style.top = '50%';
            popper.style.animationDelay = Math.random() * 0.3 + 's';
            popper.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px)`;
            
            partyPopperContainer.appendChild(popper);
            this.poppers.push(popper);
        }
        
        // Clear after animation completes
        this.animationTimeout = setTimeout(() => {
            this.clear();
        }, 2000);
    }

    clear() {
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
            this.animationTimeout = null;
        }
        this.poppers.forEach(popper => {
            if (popper.parentNode) {
                popper.parentNode.removeChild(popper);
            }
        });
        this.poppers = [];
        partyPopperContainer.innerHTML = '';
    }
}

// Glow Burst Animation
class GlowBurstAnimation {
    constructor() {
        this.bursts = [];
        this.animationTimeout = null;
    }

    start() {
        this.clear();
        
        const colors = [
            'radial-gradient(circle, rgba(255,107,107,0.8) 0%, rgba(255,107,107,0) 70%)',
            'radial-gradient(circle, rgba(78,205,196,0.8) 0%, rgba(78,205,196,0) 70%)',
            'radial-gradient(circle, rgba(69,183,209,0.8) 0%, rgba(69,183,209,0) 70%)',
            'radial-gradient(circle, rgba(249,202,36,0.8) 0%, rgba(249,202,36,0) 70%)',
            'radial-gradient(circle, rgba(108,92,231,0.8) 0%, rgba(108,92,231,0) 70%)'
        ];
        
        const burstCount = 5;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        for (let i = 0; i < burstCount; i++) {
            const burst = document.createElement('div');
            burst.className = 'glow-burst';
            burst.style.background = colors[Math.floor(Math.random() * colors.length)];
            burst.style.left = (centerX + (Math.random() - 0.5) * 200) + 'px';
            burst.style.top = (centerY + (Math.random() - 0.5) * 200) + 'px';
            burst.style.marginLeft = '-250px';
            burst.style.marginTop = '-250px';
            burst.style.animationDelay = Math.random() * 0.2 + 's';
            
            glowBurstContainer.appendChild(burst);
            this.bursts.push(burst);
        }
        
        // Clear after animation completes
        this.animationTimeout = setTimeout(() => {
            this.clear();
        }, 1200);
    }

    clear() {
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
            this.animationTimeout = null;
        }
        this.bursts.forEach(burst => {
            if (burst.parentNode) {
                burst.parentNode.removeChild(burst);
            }
        });
        this.bursts = [];
        glowBurstContainer.innerHTML = '';
    }
}

// Animation Manager
class AnimationManager {
    constructor() {
        this.confetti = new ConfettiAnimation();
        this.partyPopper = new PartyPopperAnimation();
        this.glowBurst = new GlowBurstAnimation();
        this.currentAnimation = null;
    }

    clearAll() {
        this.confetti.clear();
        this.partyPopper.clear();
        this.glowBurst.clear();
    }

    triggerRandomAnimation() {
        // Clear any existing animations first
        this.clearAll();
        
        // Small delay to ensure cleanup
        setTimeout(() => {
            const animations = [
                ANIMATION_TYPES.CONFETTI,
                ANIMATION_TYPES.PARTY_POPPER,
                ANIMATION_TYPES.GLOW_BURST
            ];
            
            const randomType = animations[Math.floor(Math.random() * animations.length)];
            
            switch (randomType) {
                case ANIMATION_TYPES.CONFETTI:
                    this.currentAnimation = this.confetti;
                    this.confetti.start();
                    break;
                case ANIMATION_TYPES.PARTY_POPPER:
                    this.currentAnimation = this.partyPopper;
                    this.partyPopper.start();
                    break;
                case ANIMATION_TYPES.GLOW_BURST:
                    this.currentAnimation = this.glowBurst;
                    this.glowBurst.start();
                    break;
            }
        }, 50);
    }
}

// Initialize animation manager
const animationManager = new AnimationManager();

// Event Listeners
greetButton.addEventListener('click', () => {
    const name = nameInput.value.trim();
    
    if (name) {
        greetingMessage.textContent = `Hello ${name}`;
    } else {
        greetingMessage.textContent = 'Hello';
    }
    
    // Trigger random animation
    animationManager.triggerRandomAnimation();
});

// Allow Enter key to trigger greeting
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        greetButton.click();
    }
});

// Focus on input when page loads
window.addEventListener('load', () => {
    nameInput.focus();
});
