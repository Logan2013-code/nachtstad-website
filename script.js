// Nachtstad Roleplay - Staff Website

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Form submission - sends to Discord webhook
const DISCORD_WEBHOOK = 'https://discordapp.com/api/webhooks/1507630845026897981/x3HgVSkU2vdlMaKR11ihHeSpelQIMuRCtJy_aeMf7RJhIKbhQicgI3stxtn9OY41wVtp';

document.getElementById('applyForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const robloxName = document.getElementById('robloxName').value;
    const discordName = document.getElementById('discordName').value;
    const age = document.getElementById('age').value;
    const position = document.getElementById('position').value;
    const experience = document.getElementById('experience').value;
    const motivation = document.getElementById('motivation').value;
    const availability = document.getElementById('availability').value;

    const positionNames = {
        'moderator': 'Moderator',
        'builder': 'Builder',
        'scripter': 'Scripter',
        'hulpdienst': 'Hulpdienst Leider'
    };

    // Discord embed
    const embed = {
        embeds: [{
            title: '📋 Nieuwe Staff Sollicitatie',
            color: 16761856, // Gold
            fields: [
                { name: '🎮 Roblox Naam', value: robloxName, inline: true },
                { name: '💬 Discord', value: discordName, inline: true },
                { name: '📅 Leeftijd', value: age + ' jaar', inline: true },
                { name: '🎯 Positie', value: positionNames[position] || position, inline: true },
                { name: '⏰ Beschikbaarheid', value: availability + ' uur/week', inline: true },
                { name: '​', value: '​', inline: true },
                { name: '📝 Ervaring', value: experience },
                { name: '💡 Motivatie', value: motivation }
            ],
            footer: { text: 'Nachtstad Roleplay - Staff Portal' },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        const response = await fetch(DISCORD_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(embed)
        });

        if (response.ok) {
            document.getElementById('applyForm').style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';
        } else {
            alert('Er ging iets mis. Probeer het later opnieuw of neem contact op via Discord.');
        }
    } catch (error) {
        alert('Er ging iets mis. Controleer je internetverbinding en probeer opnieuw.');
    }
});
