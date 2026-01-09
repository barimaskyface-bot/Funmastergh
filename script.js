document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("bookingModal");
    const closeModal = document.getElementById("closeModal");
    const selectedGamesText = document.getElementById("selectedGamesText");
    const bookingForm = document.getElementById("bookingForm");
    const exploreBtn = document.getElementById("exploreBtn");

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const dateInput = document.getElementById("date");

    let selectedGames = [];

    /* Smooth scroll */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            document.querySelector(link.getAttribute("href"))
                ?.scrollIntoView({ behavior: "smooth" });
        });
    });

    /* Explore button */
    exploreBtn.addEventListener("click", () => {
        document.getElementById("outdoor")
            .scrollIntoView({ behavior: "smooth" });
    });

    /* Select games */
    document.querySelectorAll(".games li").forEach(item => {
        item.addEventListener("click", () => {
            const game = item.dataset.game;
            item.classList.toggle("selected");

            if (selectedGames.includes(game)) {
                selectedGames = selectedGames.filter(g => g !== game);
            } else {
                selectedGames.push(game);
            }

            updateSelectedGames();
        });
    });

    function updateSelectedGames() {
        selectedGamesText.textContent =
            selectedGames.length
                ? `Selected Games: ${selectedGames.join(", ")}`
                : "No games selected";
    }

    /* Book now */
    document.querySelectorAll(".book-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (!selectedGames.length) {
                alert("Select at least one game.");
                return;
            }
            modal.style.display = "block";
        });
    });

    /* Close modal */
    closeModal.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", e => {
        if (e.target === modal) modal.style.display = "none";
    });

    /* Send to WhatsApp (FIXED) */
    bookingForm.addEventListener("submit", e => {
        e.preventDefault();

        const message = encodeURIComponent(
`Hello FunMasterGH 👋
Name: ${nameInput.value}
Phone: ${phoneInput.value}
Games: ${selectedGames.join(", ")}
Date: ${dateInput.value}`
        );

        const whatsappURL =
            `https://api.whatsapp.com/send?phone=233536494163&text=${message}`;

        // Use location.href for better Android compatibility
        window.location.href = whatsappURL;

        bookingForm.reset();
        modal.style.display = "none";
        selectedGames = [];
        updateSelectedGames();

        document.querySelectorAll(".games li")
            .forEach(li => li.classList.remove("selected"));
    });

    updateSelectedGames();
});