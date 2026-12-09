
const bookingForm = document.getElementById("booking-form");
const submitButton = bookingForm.querySelector('button[type="submit"]');

bookingForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    submitButton.disabled = true;
submitButton.textContent = "ОТПРАВЛЯЕМ...";

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const phonePattern = /^\+7\s?\(?[0-9]{3}\)?\s?[0-9]{3}[-\s]?[0-9]{2}[-\s]?[0-9]{2}$/;

if (!phonePattern.test(phone)) {
    showNotification(
        "Неверный номер",
        "Введи номер в формате +7 (999) 123-45-67."
    );
    return;
}
    const service = document.getElementById("service").value;

    const scriptURL = "https://script.google.com/macros/s/AKfycbwGX9azTOk2orxOrU83Sd1k-Rhs0BsCDcAdVrSdcsiueOWhr2No90tKCnCynXSSifQ/exec";

    const data = {
        name: name,
        phone: phone,
        service: service
    };

    try {
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(data)
        });

        showNotification(
    "Заявка отправлена!",
    "Спасибо, " + name + ". Мы скоро свяжемся с тобой."
);

        bookingForm.reset();

    } catch (error) {
        alert("Ошибка отправки. Попробуй ещё раз.");
        console.error(error);
    }
    finally {
    setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = "ОТПРАВИТЬ ЗАЯВКУ";
    }, 10000);
}
});
function showNotification(title, message) {
    const notification = document.createElement("div");

    notification.className = "notification";

    notification.innerHTML = `
        <h3>${title}</h3>
        <p>${message}</p>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add("show");
    }, 10);

    setTimeout(() => {
        notification.classList.remove("show");

        setTimeout(() => {
            notification.remove();
        }, 300);

    }, 4000);
}