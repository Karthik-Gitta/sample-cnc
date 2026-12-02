/**
 * COOKIES AND CREAM (CNC) - CONTACT & VISIT PAGE LOGIC
 * Validates form inputs before allowing native POST submission to FormSubmit,
 * and handles copy-to-clipboard actions.
 */

document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
    initCopyActions();
});

function countDigits(str) {
    let digits = 0;
    for (const ch of str) {
        if (ch >= '0' && ch <= '9') {
            digits += 1;
        }
    }
    return digits;
}

function initContactForm() {
    const form = document.getElementById('cafeContactForm');
    if (!form) {
        return;
    }

    form.addEventListener('submit', function (e) {
        const nameInput = form.querySelector('[name="name"]');
        const phoneInput = form.querySelector('[name="phone"]');
        const emailInput = form.querySelector('[name="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const phoneVal = phoneInput ? phoneInput.value.trim() : '';
        const emailVal = emailInput ? emailInput.value.trim() : '';

        if (nameVal === '' || phoneVal === '') {
            e.preventDefault();
            if (window.showToast) {
                window.showToast('Please provide your name and contact phone number.', 'fa-triangle-exclamation');
            }
            return;
        }

        if (countDigits(phoneVal) < 10) {
            e.preventDefault();
            if (window.showToast) {
                window.showToast('Please enter a valid 10-digit phone number.', 'fa-circle-exclamation');
            }
            if (phoneInput) {
                phoneInput.focus();
            }
            return;
        }

        if (emailVal === '' || emailVal.indexOf('@') === -1 || emailVal.indexOf('.') === -1) {
            e.preventDefault();
            if (window.showToast) {
                window.showToast('Please enter a valid email address.', 'fa-circle-exclamation');
            }
            if (emailInput) {
                emailInput.focus();
            }
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
        }

        if (window.showToast) {
            window.showToast('Sending your inquiry...', 'fa-paper-plane');
        }
    });
}

function initCopyActions() {
    const copyBtns = document.querySelectorAll('[data-copy-text]');
    for (const btn of copyBtns) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const text = btn.getAttribute('data-copy-text');
            if (navigator.clipboard && text) {
                navigator.clipboard.writeText(text).then(function () {
                    if (window.showToast) {
                        window.showToast(`Copied to clipboard: ${text}`, 'fa-copy');
                    }
                });
            }
        });
    }
}
