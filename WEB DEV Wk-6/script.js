// 🧠 DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // 🔍 Form Validation
  const form = document.getElementById('intakeForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const dob = document.getElementById('dob');
    const concern = document.getElementById('concern');
    const referral = document.getElementById('referral');

    let errors = [];

    // Validate name (must be at least 2 characters)
    if (name.value.trim().length < 2) {
      errors.push("Name must be at least 2 characters.");
      name.style.borderColor = "red";
    } else {
      name.style.borderColor = "green";
    }

    // Validate DOB (must be filled and not in future)
    const dobDate = new Date(dob.value);
    const today = new Date();
    if (!dob.value || dobDate > today) {
      errors.push("Please enter a valid date of birth.");
      dob.style.borderColor = "red";
    } else {
      dob.style.borderColor = "green";
    }

    // Validate concern (must not be empty)
    if (concern.value.trim() === "") {
      errors.push("Please describe the primary concern.");
      concern.style.borderColor = "red";
    } else {
      concern.style.borderColor = "green";
    }

    // Validate referral (must be selected)
    if (!referral.value) {
      errors.push("Please select a referral source.");
      referral.style.borderColor = "red";
    } else {
      referral.style.borderColor = "green";
    }

    // Show feedback
    if (errors.length > 0) {
      alert("Form errors:\n" + errors.join("\n"));
    } else {
      alert("Form submitted successfully!");
      form.reset();
      [name, dob, concern, referral].forEach(field => field.style.borderColor = "#ccc");
    }
  });

  // 🗒️ Save Case Notes
  const saveBtn = document.getElementById('saveNotesBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const notes = document.getElementById('caseNotes').value;
      const status = document.getElementById('noteStatus');
      if (notes.trim()) {
        localStorage.setItem('caseNotes', notes);
        status.textContent = "Notes saved locally.";
        status.style.color = "green";
      } else {
        status.textContent = "Please enter some notes before saving.";
        status.style.color = "red";
      }
    });
  }

  // ❓ FAQ Toggle (Interactive Feature #1)
  const faqItems = document.querySelectorAll('.faq-item strong');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const answer = item.nextElementSibling;
      answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
  });

  // 🌗 Light/Dark Mode Toggle (Interactive Feature #2)
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      toggleBtn.textContent = document.body.classList.contains('dark-mode')
        ? "Switch to Light Mode"
        : "Switch to Dark Mode";
    });
  }

  // 🎯 Real-time Input Feedback
  const inputs = document.querySelectorAll('#intakeForm input, #intakeForm textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = input.value.trim() ? "green" : "red";
    });
  });
});