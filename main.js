document.addEventListener('DOMContentLoaded', () => {
    loadEvents();
    setupModal();
});

async function loadEvents() {
    const loader = document.getElementById('events-loader');
    const grid = document.getElementById('events-grid');
    
    loader.style.display = 'block';
    grid.style.display = 'none';

    const events = await API.getEvents();
    
    loader.style.display = 'none';
    
    if (!events) {
        grid.innerHTML = '<p class="text-center w-100 alert-error">Failed to load events. Make sure your local server is running.</p>';
        grid.style.display = 'block';
        return;
    }

    if (events.length === 0) {
        grid.innerHTML = '<p class="text-center w-100 text-muted">No upcoming events found.</p>';
        grid.style.display = 'block';
        return;
    }

    grid.innerHTML = '';
    events.forEach(event => {
        const dateObj = new Date(event.event_date);
        const dateString = dateObj.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        // Event time comes in "HH:MM:SS" format typically from MySQL
        const timeString = event.event_time ? event.event_time.substring(0, 5) : '';
        
        const card = document.createElement('div');
        card.className = 'event-card glass-panel';
        
        const imageUrl = event.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
        
        card.innerHTML = `
            <img src="${imageUrl}" alt="${event.title}" class="event-image" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'">
            <div class="event-content">
                <h3 class="event-title">${event.title}</h3>
                <div class="event-meta">
                    <span>📅 ${dateString}</span>
                    <span>⏰ ${timeString}</span>
                    <span>📍 ${event.venue}</span>
                </div>
                <p class="event-desc">${event.description}</p>
                <button class="btn btn-primary mt-3 register-btn" data-id="${event.id}" data-title="${event.title}">Register Now</button>
            </div>
        `;
        grid.appendChild(card);
    });
    
    grid.style.display = 'grid';

    // Add event listeners to buttons
    document.querySelectorAll('.register-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            openModal(e.target.dataset.id, e.target.dataset.title);
        });
    });
}

const modal = document.getElementById('registration-modal');
const closeBtn = document.querySelector('.close-btn');
const form = document.getElementById('registration-form');
const eventIdInput = document.getElementById('reg-event-id');
const modalTitle = document.getElementById('modal-event-title');
const regMessage = document.getElementById('reg-message');

function setupModal() {
    closeBtn.onclick = closeModal;
    window.onclick = (e) => {
        if (e.target == modal) closeModal();
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Registering...';
        regMessage.className = 'mt-3 text-center text-sm';
        regMessage.textContent = '';

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        const res = await API.registerForEvent(data);
        
        btn.disabled = false;
        btn.textContent = 'Confirm Registration';

        if (res.ok) {
            regMessage.classList.add('alert-success');
            regMessage.textContent = 'Registration successful! See you there.';
            form.reset();
            setTimeout(closeModal, 3000);
        } else {
            regMessage.classList.add('alert-error');
            regMessage.textContent = res.data.message || 'An error occurred. Please try again.';
        }
    });
}

function openModal(id, title) {
    eventIdInput.value = id;
    modalTitle.textContent = `Register for ${title}`;
    regMessage.textContent = '';
    form.reset();
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}
