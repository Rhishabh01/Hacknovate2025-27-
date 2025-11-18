// Main application script
// Prevent non-numeric input in phone fields
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Add active class to clicked call button
    document.querySelectorAll('.call-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            document.querySelectorAll('.call-btn').forEach(b => {
                b.classList.remove('bg-indigo-700');
                b.classList.add('bg-indigo-600');
            });

            // Add active class to clicked button
            this.classList.remove('bg-indigo-600');
            this.classList.add('bg-indigo-700');
        });
    });

    // Handle contact method selection
    const supportForm = document.getElementById('supportForm');
    supportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const issueType = document.getElementById('issueType').value;
        const serviceType = document.getElementById('serviceType').value;
        const description = document.getElementById('description').value;
        const phoneNumber = document.getElementById('phoneNumber').value;

        if (!serviceType) {
            alert('Please select a company type');
            return;
        }

        if (!issueType || !description || !phoneNumber) {
            alert('Please fill in all required fields');
            return;
        }

        if (!/^\d{10}$/.test(phoneNumber)) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }

        // Show modal and directly initiate call
        const modal = document.getElementById('supportModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        modalTitle.textContent = 'Connecting to Support';
        modalMessage.textContent = 'Please wait while we connect you to a support specialist...';
        modal.classList.remove('hidden');

        // Simulate call initiation (in a real app, this would connect to telephony API)
        setTimeout(() => {
            modalMessage.textContent = `Connected to support for ${issueType} issue`;
        }, 1500);
    });

    // Close modal
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        document.getElementById('supportModal').classList.add('hidden');
    });
});
