document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('create-event-form');
    const messageEl = document.getElementById('admin-message');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = document.getElementById('create-event-btn');
        btn.disabled = true;
        btn.textContent = 'Creating...';
        
        messageEl.className = 'mt-3 text-center text-sm';
        messageEl.textContent = '';
        
        const data = {
            title: document.getElementById('event-title').value,
            description: document.getElementById('event-desc').value,
            event_date: document.getElementById('event-date').value,
            event_time: document.getElementById('event-time').value,
            venue: document.getElementById('event-venue').value,
            image_url: document.getElementById('event-image').value
        };
        
        const res = await API.createEvent(data);
        
        btn.disabled = false;
        btn.textContent = 'Create Event';
        
        if (res.ok) {
            messageEl.classList.add('alert-success');
            messageEl.textContent = 'Event created successfully!';
            form.reset();
            setTimeout(() => { messageEl.textContent = ''; }, 3000);
        } else {
            messageEl.classList.add('alert-error');
            messageEl.textContent = res.data.message || 'Failed to create event. Please try again.';
        }
    });
});
