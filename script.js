$(document).ready(function () {
    // Fade-in entrance
    $(".fade-in").animate({ opacity: 1 }, 500);

    // Theme persistence
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        $("body").addClass("dark");
        $("#themeToggle").text("☀️ Light");
    }

    $("#themeToggle").on("click", function () {
        $("body").toggleClass("dark");
        const isDark = $("body").hasClass("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        $(this).text(isDark ? "☀️ Light" : "🌙 Dark");
    });

    // Print button
    $("#printBtn").on("click", function () {
        window.print();
    });

    // Copy to clipboard toast
    function showToast(msg) {
        const $t = $("#toast");
        $t.text(msg).addClass("show");
        setTimeout(() => $t.removeClass("show"), 1800);
    }

    $(".copy-btn, .copy-trigger").on("click", function () {
        const val = $(this).data("copy");
        navigator.clipboard?.writeText(val);
        showToast(`Copied: ${val}`);
    });

    // Animate skill bars
    $(".fill").each(function () {
        const target = $(this).data("width");
        setTimeout(() => $(this).css("width", target), 150);
    });

    // Skill category filter
    $(".chip").on("click", function () {
        $(".chip").removeClass("active");
        $(this).addClass("active");
        const cat = $(this).data("filter");
        $(".skill-row").each(function () {
            const match = cat === "all" || $(this).data("cat") === cat;
            $(this).toggle(match);
        });
    });

    // Mask/unmask sensitive bio-data fields
    let masked = false;
    $("#maskToggle").on("click", function () {
        masked = !masked;
        $(".sensitive").each(function () {
            $(this).text(masked ? $(this).data("masked") : $(this).data("real"));
        });
        $(this).text(masked ? "👁️ Show Contact" : "🙈 Mask Contact");
    });

    // Stat counters on Home page
    $(".counter").each(function () {
        const $el = $(this);
        const target = parseFloat($el.data("target"));
        const decimals = parseInt($el.data("decimals") || 0, 10);
        const duration = 900;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const value = (target * progress).toFixed(decimals);
            $el.text(value);
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });

    // Today's date for Bio-data declaration
    const dateEl = document.getElementById("currentDate");
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }
});