const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const prices = document.querySelectorAll("[data-month]");
const periods = document.querySelectorAll(".period");

function updatePricing(type) {

    prices.forEach((price) => {

        const amount = price.getAttribute(
            type === "monthly" ? "data-month" : "data-year"
        );

        price.textContent = "₹" + amount;

    });

    periods.forEach((period) => {
        period.textContent =
            type === "monthly" ? "/ month" : "/ year";
    });

    monthlyBtn.classList.toggle("active", type === "monthly");
    yearlyBtn.classList.toggle("active", type === "yearly");
}

monthlyBtn.addEventListener("click", () => {
    updatePricing("monthly");
});

yearlyBtn.addEventListener("click", () => {
    updatePricing("yearly");
});