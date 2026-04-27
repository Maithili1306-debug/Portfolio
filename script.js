  // 1. SECTION NAVIGATION
  // ============================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  
  function showSection(sectionId) {
    // Hide all sections
    sections.forEach(function(section) {
      section.classList.remove('active');
    });
    
    // Show selected section
    const activeSection = document.getElementById(sectionId + '-section');
    if (activeSection) {
      activeSection.classList.add('active');
    }
    
    // Update active button
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === sectionId) {
        link.classList.add('active');
      }
    });
  }
  
  // Add click event to all nav buttons
  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      const sectionName = this.getAttribute('data-section');
      showSection(sectionName);
    });
  });
  
  // ============================================
  // 2. CONTACT BUTTON ON HOME PAGE
  // ============================================
  const contactBtn = document.getElementById('contact-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function() {
      showSection('contact');
    });
  }
  
  // ============================================
  // 3. LOAD PROJECTS
  // ============================================
  const projects = [
    {
      name: "Lavender Portfolio Builder",
      desc: "Tool that helps creatives build portfolios without coding. Used by 50+ people.",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Weather App",
      desc: "Shows real-time weather with beautiful backgrounds that change based on conditions.",
      tech: "JavaScript, Weather API"
    },
    {
      name: "Purple UI Kit",
      desc: "Collection of buttons, cards, and forms with lavender theme.",
      tech: "HTML, CSS"
    },
    {
      name: "Task Manager App",
      desc: "Simple app to track daily tasks and to-dos with local storage.",
      tech: "JavaScript"
    },
    {
      name: "Quote Generator",
      desc: "Random inspirational quotes with smooth animations.",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Calculator",
      desc: "Basic calculator with clean purple theme design.",
      tech: "HTML, CSS, JavaScript"
    }
  ];
  
  const projectsContainer = document.getElementById('projects-container');
  if (projectsContainer) {
    projects.forEach(function(project) {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-icon">💻</div>
        <h3>${project.name}</h3>
        <p>${project.desc}</p>
        <div class="project-tech">🔧 ${project.tech}</div>
      `;
      projectsContainer.appendChild(card);
    });
  }
  
  // ============================================
  // 4. LOAD TOOLS
  // ============================================
  const tools = [
    "VS Code", "Git & GitHub", "Figma", 
    "Chrome DevTools", "npm", "Bootstrap", "Tailwind CSS"
  ];
  
  const toolsContainer = document.getElementById('tools-container');
  if (toolsContainer) {
    tools.forEach(function(tool) {
      const badge = document.createElement('span');
      badge.className = 'tool-badge';
      badge.textContent = tool;
      toolsContainer.appendChild(badge);
    });
  }
  
  // ============================================
  // 5. CONTACT FORM HANDLING
  // ============================================
  const form = document.getElementById('contact-form');
  const nameField = document.getElementById('user-name');
  const emailField = document.getElementById('user-email');
  const subjectField = document.getElementById('user-subject');
  const messageField = document.getElementById('user-message');
  const formFeedback = document.getElementById('form-feedback');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let name = nameField.value.trim();
      let email = emailField.value.trim();
      let message = messageField.value.trim();
      
      if (name === "") {
        formFeedback.innerHTML = "❌ Please enter your name";
        formFeedback.style.color = "#c2410c";
        return;
      }
      
      if (email === "") {
        formFeedback.innerHTML = "❌ Please enter your email";
        formFeedback.style.color = "#c2410c";
        return;
      }
      
      if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        formFeedback.innerHTML = "❌ Please enter a valid email address";
        formFeedback.style.color = "#c2410c";
        return;
      }
      
      if (message === "") {
        formFeedback.innerHTML = "❌ Please write a message";
        formFeedback.style.color = "#c2410c";
        return;
      }
      
      formFeedback.innerHTML = "✅ Thanks " + name + "! Your message has been sent. I'll reply soon! 💜";
      formFeedback.style.color = "#c084fc";
      
      // Clear form
      nameField.value = "";
      emailField.value = "";
      subjectField.value = "";
      messageField.value = "";
      
      setTimeout(function() {
        formFeedback.innerHTML = "";
      }, 5000);
    });
  }
  
  // ============================================
  // 6. COPY EMAIL FUNCTIONALITY
  // ============================================
  const copyEmailSpan = document.getElementById('copy-email');
  if (copyEmailSpan) {
    copyEmailSpan.addEventListener('click', function() {
      const emailText = "maithilithakare1113@gmail.com";
      navigator.clipboard.writeText(emailText).then(function() {
        const originalText = copyEmailSpan.innerHTML;
        copyEmailSpan.innerHTML = "✓ Copied!";
        setTimeout(function() {
          copyEmailSpan.innerHTML = originalText;
        }, 2000);
      });
    });
  }
  
  // ============================================
  // 7. PHOTO UPLOAD FUNCTIONALITY
  // ============================================
  const photoTrigger = document.getElementById('photo-trigger');
  const profileImg = document.getElementById('profile-img');
  
  if (photoTrigger) {
    photoTrigger.addEventListener('click', function() {
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/jpeg, image/png, image/jpg';
      
      fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function(e) {
            profileImg.src = e.target.result;
            // Save to localStorage
            localStorage.setItem('userProfilePhoto', e.target.result);
          };
          reader.readAsDataURL(file);
        }
      };
      
      fileInput.click();
    });
    
    // Load saved photo if exists
    const savedPhoto = localStorage.getItem('userProfilePhoto');
    if (savedPhoto) {
      profileImg.src = savedPhoto;
    }
  }
  
  // ============================================
  // 8. CONSOLE WELCOME
  // ============================================
  console.log("🌸 Welcome to Maithili's Portfolio!");
  console.log("💜 Thanks for visiting!");
  
});