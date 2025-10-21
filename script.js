// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Skill bar animation
const skills = document.querySelectorAll('.skill-level');

// Store original widths in a custom attribute for animation
skills.forEach(skill => {
    const width = skill.style.width;
    skill.setAttribute('data-width', width);
    skill.style.width = '0';
});

// Animate when skills section comes into view
function animateSkills() {
    const skillsSection = document.getElementById('skills');
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (sectionTop < windowHeight - 100) {
        skills.forEach(skill => {
            skill.style.width = skill.getAttribute('data-width');
        });
        window.removeEventListener('scroll', animateSkills);
    }
}

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);
