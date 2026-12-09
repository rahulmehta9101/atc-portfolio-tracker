/* "Page not found" page (404.html): the bull searches for the portfolio value; clicking the scene or
   "Locate Portfolio Value" shows it found, and a second click opens the dashboard.
   Offline (sw.js marks the cached copy with data-offline="1"), the text says "No internet connection"
   and the page opens again by itself when the connection is back. */
(function () {
  const $ = id => document.getElementById(id);
  const locateBtn = $("locateBtn");
  const sceneTrigger = $("sceneTrigger");
  const portfolioValueText = $("portfolioValueText");
  const portfolioSubBadge = $("portfolioSubBadge");
  const holdingsText = $("holdingsText");
  const returnText = $("returnText");
  const valueBox = $("valueBox");
  const statusText = $("statusText");
  const heroCode = $("heroCode");
  const headlineText = $("headlineText");
  const subtextMsg = $("subtextMsg");
  const questionMarks = $("questionMarks");
  const bullTie = $("bullTie");
  const bullBrowLeft = $("bullBrowLeft");
  const bullBrowRight = $("bullBrowRight");
  if (!locateBtn) return;

  if (document.body.dataset.offline === "1") {
    document.title = "No internet connection";
    statusText.textContent = "Offline • No internet connection";
    heroCode.textContent = "Offline";
    headlineText.textContent = "No internet connection";
    subtextMsg.textContent = "Check your Wi-Fi or mobile data. The page opens again by itself when you are back online.";
    portfolioSubBadge.textContent = "● Waiting for connection";
    locateBtn.innerHTML = "<span>Try again</span>";
    const retry = e => { e.preventDefault(); location.reload(); };
    locateBtn.addEventListener("click", retry);
    sceneTrigger.addEventListener("click", retry);
    addEventListener("online", () => setTimeout(() => location.reload(), 800));
    return;
  }

  let isRecovered = false;

  function formatINR(num) {
    return "₹ " + Math.round(num).toLocaleString("en-IN");
  }

  function locatePortfolio() {
    if (isRecovered) {
      goHomeSafe();
      return;
    }

    isRecovered = true;
    document.body.classList.add("recovered");

    // Update status & hero code
    statusText.textContent = "200 • Portfolio Synced";
    heroCode.textContent = "FOUND";
    questionMarks.style.display = "none";

    // Bull expressions & tie turn bullish Mint Green
    bullTie.setAttribute("fill", "#00f5a0");
    bullBrowLeft.setAttribute("y1", "88");
    bullBrowLeft.setAttribute("y2", "85");
    bullBrowRight.setAttribute("y1", "88");
    bullBrowRight.setAttribute("y2", "85");

    // Style value box in Mint Green
    valueBox.setAttribute("fill", "rgba(0, 245, 160, 0.08)");
    valueBox.setAttribute("stroke", "rgba(0, 245, 160, 0.45)");
    valueBox.removeAttribute("stroke-dasharray");

    portfolioValueText.setAttribute("fill", "#00f5a0");
    portfolioSubBadge.setAttribute("fill", "#00f5a0");
    portfolioSubBadge.textContent = "▲ +16.40% (+₹ 3,50,120) • Bullish Portfolio";

    holdingsText.textContent = "18 Stocks • Active";
    returnText.setAttribute("fill", "#00f5a0");
    returnText.textContent = "▲ +16.40%";

    // Smooth count-up animation
    const targetValue = 2485420;
    const duration = 900;
    const startTime = performance.now();

    function animateCount(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      portfolioValueText.textContent = formatINR(targetValue * eased);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        portfolioValueText.textContent = "₹ 24,85,420";
      }
    }
    requestAnimationFrame(animateCount);

    headlineText.textContent = "Portfolio Valuation Found!";
    subtextMsg.textContent = "Bull ne aapka portfolio locate kar liya hai. Live holdings aur detailed returns dekhne ke liye dashboard kholein.";
    locateBtn.innerHTML = "<span>Open Portfolio Dashboard →</span>";
  }

  function goHomeSafe(e) {
    if (window.location.protocol === "file:") {
      if (e) e.preventDefault();
      if (window.history.length > 1) {
        window.history.back();
      }
    } else if (!e) {
      window.location.href = "/";
    }
  }

  document.querySelectorAll(".home-nav").forEach((link) => {
    link.addEventListener("click", goHomeSafe);
  });

  locateBtn.addEventListener("click", locatePortfolio);
  sceneTrigger.addEventListener("click", locatePortfolio);
})();
