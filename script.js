document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    const checkIn = document.getElementById('check-in');
    const checkOut = document.getElementById('check-out');
    const errorAlert = document.getElementById('error-alert');
    const successModal = document.getElementById('success-modal');

    // 1. Set minimum date to Today (Prevents past bookings)
    const today = new Date().toISOString().split('T')[0];
    checkIn.setAttribute('min', today);
    checkOut.setAttribute('min', today);

    // 2. Dynamic checkout constraint
    checkIn.addEventListener('input', () => {
        if (checkIn.value) {
            // Set min check-out date to the day after check-in
            const cin = new Date(checkIn.value);
            cin.setDate(cin.getDate() + 1);
            checkOut.setAttribute('min', cin.toISOString().split('T')[0]);

            // If current check-out is before new check-in, clear it
            if (checkOut.value && checkOut.value <= checkIn.value) {
                checkOut.value = '';
                showError("Check-out date cleared. It must be after your Check-in date.");
            } else {
                hideError();
            }
        }
    });

    // 3. Validation Logic
    const validateForm = () => {
        if (!checkIn.value || !checkOut.value) {
            showError("Please select both Check-in and Check-out dates.");
            return false;
        }

        const cinDate = new Date(checkIn.value);
        const coutDate = new Date(checkOut.value);

        if (coutDate <= cinDate) {
            showError("The Check-out date must be AFTER the Check-in date.");
            return false;
        }

        hideError();
        return true;
    };

    // Helper: Show Error
    function showError(msg) {
        errorAlert.textContent = msg;
        errorAlert.classList.remove('hidden');
    }

    // Helper: Hide Error
    function hideError() {
        errorAlert.classList.add('hidden');
    }

    // 4. Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            console.log("Form Data Submitted:", {
                checkIn: checkIn.value,
                checkOut: checkOut.value,
                roomType: document.getElementById('room-type').value,
                guests: document.getElementById('guests').value,
                requests: document.getElementById('requests').value
            });

            successModal.classList.remove('hidden');
        }
    });

    // Clear error on interact
    [checkIn, checkOut].forEach(el => {
        el.addEventListener('change', hideError);
    });
});
