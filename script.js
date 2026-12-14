
// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Automatically update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Update the education snapshot when a milestone is selected
const educationOptions = document.querySelectorAll(".education-option");
const educationPanel = document.querySelector(".education-panel");

if (educationOptions.length && educationPanel) {
  const educationIndex = document.getElementById("education-index");
  const educationResult = document.getElementById("education-result");
  const educationResultLabel = document.getElementById("education-result-label");
  const educationFocus = document.getElementById("education-focus");
  const educationQualification = document.getElementById("education-qualification");
  const educationInstitution = document.getElementById("education-institution");
  const educationPeriod = document.getElementById("education-period");

  if (
    educationIndex &&
    educationResult &&
    educationResultLabel &&
    educationFocus &&
    educationQualification &&
    educationInstitution &&
    educationPeriod
  ) {
    educationOptions.forEach((option) => {
      option.addEventListener("click", () => {
        educationOptions.forEach((item) => {
          const isSelected = item === option;
          item.classList.toggle("is-active", isSelected);
          item.setAttribute("aria-pressed", String(isSelected));
        });

        educationIndex.textContent = option.dataset.index;
        educationResult.textContent = option.dataset.result;
        educationResultLabel.textContent = option.dataset.resultLabel;
        educationFocus.textContent = option.dataset.focus;
        educationQualification.textContent = option.dataset.qualification;
        educationInstitution.textContent = option.dataset.institution;
        educationPeriod.textContent = option.dataset.period;
      });
    });
  }
}

// Contact form using Web3Forms
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );
    const status = document.getElementById("form-status");

    const accessKey = contactForm.querySelector(
      'input[name="access_key"]'
    )?.value.trim();

    status.textContent = "";
    status.classList.remove("error");

    if (
      !accessKey ||
      accessKey === "YOUR_WEB3FORMS_ACCESS_KEY"
    ) {
      status.textContent =
        "Contact form setup is incomplete. Please configure the Web3Forms access key.";
      status.classList.add("error");
      return;
    }

    const originalButtonText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const formData = new FormData(contactForm);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your message."
        );
      }

      status.textContent =
        "Thank you! Your message has been sent successfully.";

      contactForm.reset();
    } catch (error) {
      console.error("Contact form error:", error);

      status.textContent =
        "Sorry, your message could not be sent. Please try again or email rahulmalu13@gmail.com.";

      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
}

// Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navigationLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px"
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
