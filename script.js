const buttons = document.querySelectorAll(".faq-question");
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const faqItem = button.parentElement;
        const faqAnswer = faqItem.querySelector(".faq-answer");
        faqAnswer.classList.toggle("show");
    })
})