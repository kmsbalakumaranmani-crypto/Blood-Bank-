document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // 1. STATE & INITIALIZATION
    // ==========================================================================
    const DEFAULT_PROFILE = {
        name: "John Doe",
        regNo: "23IT000"
    };

    // DOM Elements Cache
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".page-section");
    const profileForm = document.getElementById("profileForm");
    const studentNameInput = document.getElementById("studentNameInput");
    const regNoInput = document.getElementById("regNoInput");
    const headerStudentName = document.getElementById("headerStudentName");
    const footerStudentName = document.getElementById("footerStudentName");
    const headerRegNo = document.getElementById("headerRegNo");
    const footerRegNo = document.getElementById("footerRegNo");
    const tableSearchInput = document.getElementById("tableSearchInput");
    const modulesTable = document.getElementById("modulesTable");
    const donorForm = document.getElementById("donorRegistrationForm");
    const toastContainer = document.getElementById("toastContainer");
    const feedContainer = document.getElementById("feedContainer");
    const logoutBtn = document.getElementById("logoutBtn");

    // Initialize Profile
    initProfile();

    // Set initial view based on hash or default to home
    handleHashNavigation();
    window.addEventListener("hashchange", handleHashNavigation);

    // ==========================================================================
    // 2. STUDENT PROFILE SYNC (LOCAL STORAGE)
    // ==========================================================================
    function initProfile() {
        let profile = localStorage.getItem("hemolife_profile");
        if (profile) {
            try {
                profile = JSON.parse(profile);
            } catch (e) {
                profile = DEFAULT_PROFILE;
            }
        } else {
            profile = DEFAULT_PROFILE;
        }

        updateProfileUI(profile.name, profile.regNo);

        // Pre-fill sidebar configuration inputs
        if (studentNameInput) studentNameInput.value = profile.name;
        if (regNoInput) regNoInput.value = profile.regNo;
    }

    function updateProfileUI(name, regNo) {
        if (headerStudentName) headerStudentName.textContent = name;
        if (footerStudentName) footerStudentName.textContent = name;
        if (headerRegNo) headerRegNo.textContent = regNo;
        if (footerRegNo) footerRegNo.textContent = regNo;
    }

    if (profileForm) {
        profileForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = studentNameInput.value.trim() || DEFAULT_PROFILE.name;
            const regNo = regNoInput.value.trim() || DEFAULT_PROFILE.regNo;

            const newProfile = { name, regNo };
            localStorage.setItem("hemolife_profile", JSON.stringify(newProfile));
            updateProfileUI(name, regNo);

            showToast("Student profile synchronized successfully!", "success");
        });
    }

    // Optional click on badge to focus sidebar form
    const badge = document.getElementById("studentBadge");
    if (badge && studentNameInput) {
        badge.addEventListener("click", () => {
            studentNameInput.focus();
            studentNameInput.select();
            showToast("Edit your Student Name and Register Number in the configuration panel.", "info");
        });
    }

    // ==========================================================================
    // 3. NAVIGATION & VIEW CONTROLLER
    // ==========================================================================
    function handleHashNavigation() {
        const hash = window.location.hash.replace("#", "") || "home";
        let targetLink = document.querySelector(`.nav-link[data-section="${hash}"]`);
        
        if (hash === "logout") {
            triggerLogout();
            return;
        }

        if (targetLink) {
            activateSection(hash);
        }
    }

    function activateSection(sectionId) {
        // Toggle Nav active state
        navLinks.forEach(link => {
            if (link.getAttribute("data-section") === sectionId) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        // Toggle Sections display
        sections.forEach(section => {
            if (section.id === sectionId) {
                section.classList.add("active-section");
                // Trigger statistics counters when Dashboard view becomes active
                if (sectionId === "dashboard") {
                    triggerCounters();
                }
            } else {
                section.classList.remove("active-section");
            }
        });

        // Scroll content window back to top smoothly
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Nav click routing
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const section = link.getAttribute("data-section");
            if (section) {
                e.preventDefault();
                window.location.hash = section;
            }
        });
    });

    // ==========================================================================
    // 4. STATS ANIMATED COUNTERS
    // ==========================================================================
    let countersAnimated = false;

    function triggerCounters() {
        // If already animated, skip to prevent constant reflows
        if (countersAnimated) return;
        countersAnimated = true;

        const counters = document.querySelectorAll(".stat-value");
        counters.forEach(counter => {
            const targetStr = counter.getAttribute("data-target");
            const target = parseInt(targetStr, 10);
            const isRevenue = targetStr.includes("$") || counter.id === "stat-revenue";
            
            animateCounter(counter, target, isRevenue);
        });
    }

    function animateCounter(element, target, isRevenue) {
        let current = 0;
        const duration = 1200; // ms
        const steps = 60;
        const stepTime = duration / steps;
        const increment = Math.ceil(target / steps);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format output
            if (isRevenue) {
                element.textContent = `$${current.toLocaleString()}`;
            } else {
                element.textContent = current.toLocaleString();
            }
        }, stepTime);
    }

    // Reset counters when returning to Home/other tabs to allow re-triggering (visual pleasure)
    function resetCounters() {
        countersAnimated = false;
        const counters = document.querySelectorAll(".stat-value");
        counters.forEach(counter => {
            counter.textContent = "0";
        });
    }

    // ==========================================================================
    // 5. SEARCH FILTER FOR APPLICATION MODULES TABLE
    // ==========================================================================
    if (tableSearchInput && modulesTable) {
        tableSearchInput.addEventListener("input", () => {
            const query = tableSearchInput.value.toLowerCase().trim();
            const rows = modulesTable.querySelectorAll("tbody .table-row");

            rows.forEach(row => {
                const idText = row.querySelector(".cell-id").textContent.toLowerCase();
                const nameText = row.querySelector(".cell-name").textContent.toLowerCase();
                const descText = row.cells[2].textContent.toLowerCase();

                if (idText.includes(query) || nameText.includes(query) || descText.includes(query)) {
                    row.classList.remove("row-hidden");
                } else {
                    row.classList.add("row-hidden");
                }
            });
        });
    }

    // ==========================================================================
    // 6. TOAST NOTIFICATION UTILITY
    // ==========================================================================
    function showToast(message, type = "info") {
        if (!toastContainer) return;

        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;
        
        let typeIcon = "🔔";
        if (type === "success") typeIcon = "✅";
        if (type === "warning") typeIcon = "⚠️";
        if (type === "info") typeIcon = "ℹ️";

        toast.innerHTML = `
            <span>${typeIcon} ${message}</span>
            <span class="toast-close">&times;</span>
        `;

        toastContainer.appendChild(toast);

        // Toast Dismiss click
        toast.querySelector(".toast-close").addEventListener("click", () => {
            dismissToast(toast);
        });

        // Auto dismiss after 4 seconds
        setTimeout(() => {
            dismissToast(toast);
        }, 4000);
    }

    function dismissToast(toast) {
        toast.style.animation = "toast-slide-out 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards";
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    // ==========================================================================
    // 7. REGISTRATION FORM VALIDATION & TRANSACTION INJECTOR
    // ==========================================================================
    if (donorForm) {
        donorForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Fetch inputs
            const name = document.getElementById("donorName").value.trim();
            const email = document.getElementById("donorEmail").value.trim();
            const phone = document.getElementById("donorPhone").value.trim();
            const password = document.getElementById("donorPassword").value;
            const gender = document.getElementById("donorGender").value;
            const dobString = document.getElementById("donorDob").value;
            const address = document.getElementById("donorAddress").value.trim();

            // Simple validation triggers
            if (!name || !email || !phone || !password || !gender || !dobString || !address) {
                triggerFormError("Please fill out all required fields.");
                return;
            }

            // Age Eligibility Check
            const dob = new Date(dobString);
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
                age--;
            }

            if (age < 18 || age > 65) {
                triggerFormError(`Donor age eligibility fails: You are ${age} years old. Must be between 18 and 65 years.`, true);
                return;
            }

            // Success simulation
            showToast(`Registration Successful! Welcome to HemoLife, ${name}.`, "success");

            // 1. Dynamic inventory / transaction update
            appendTransactionFeed(name, gender);

            // 2. Increment stats values in UI
            incrementDashboardStats();

            // Reset form
            donorForm.reset();
        });
    }

    function triggerFormError(message, isAgeFail = false) {
        showToast(message, isAgeFail ? "warning" : "warning");
        if (donorForm) {
            donorForm.classList.add("form-shake");
            setTimeout(() => {
                donorForm.classList.remove("form-shake");
            }, 400);
        }
    }

    function appendTransactionFeed(donorName, gender) {
        if (!feedContainer) return;

        // Generate mock blood type
        const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
        const randomBlood = bloodTypes[Math.floor(Math.random() * bloodTypes.length)];

        const feedItem = document.createElement("div");
        feedItem.className = "feed-item success";
        feedItem.innerHTML = `
            <div class="feed-time">Just Now</div>
            <div class="feed-msg">New Donor Registered: <strong>${donorName}</strong> (${randomBlood}) - Ready to Donate.</div>
        `;

        // Insert at top of list
        feedContainer.insertBefore(feedItem, feedContainer.firstChild);

        // Keep list size reasonable (max 6 items)
        while (feedContainer.children.length > 6) {
            feedContainer.removeChild(feedContainer.lastChild);
        }
    }

    function incrementDashboardStats() {
        // Increment Total Users
        const totalUsersEl = document.getElementById("stat-total-users");
        if (totalUsersEl) {
            const currentVal = parseInt(totalUsersEl.textContent.replace(/,/g, ''), 10) || 0;
            const newVal = currentVal + 1;
            totalUsersEl.textContent = newVal.toLocaleString();
            totalUsersEl.setAttribute("data-target", newVal);
        }

        // Increment Active Users
        const activeUsersEl = document.getElementById("stat-active-users");
        if (activeUsersEl) {
            const currentVal = parseInt(activeUsersEl.textContent.replace(/,/g, ''), 10) || 0;
            const newVal = currentVal + 1;
            activeUsersEl.textContent = newVal.toLocaleString();
            activeUsersEl.setAttribute("data-target", newVal);
        }

        // Increment Transactions
        const transEl = document.getElementById("stat-transactions");
        if (transEl) {
            const currentVal = parseInt(transEl.textContent.replace(/,/g, ''), 10) || 0;
            const newVal = currentVal + 1;
            transEl.textContent = newVal.toLocaleString();
            transEl.setAttribute("data-target", newVal);
        }
    }

    // ==========================================================================
    // 8. LOGOUT SIMULATION
    // ==========================================================================
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            triggerLogout();
        });
    }

    function triggerLogout() {
        const confirmLogout = confirm("Are you sure you want to log out from LifeFlow Portal?");
        if (confirmLogout) {
            showToast("Logging out and clearing session data...", "info");
            
            setTimeout(() => {
                // Clear state variables
                resetCounters();
                
                // Route to home
                window.location.hash = "home";
                
                showToast("Logged out successfully. Browsing as Guest.", "success");
            }, 1000);
        } else {
            // Restore hash to current page section
            const currentActive = document.querySelector(".page-section.active-section");
            if (currentActive) {
                window.location.hash = currentActive.id;
            }
        }
    }
});
