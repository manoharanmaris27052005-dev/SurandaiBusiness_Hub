import re

with open('script.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace all gallery arrays to just contain the main image. 
# Or just remove unsplash links
text = re.sub(r"'https://images\.unsplash\.com/[^']+',?\s*", "", text)

# Ensure no empty galleries or dangling commas
text = re.sub(r"gallery:\s*\[\s*,", "gallery: [", text)
text = re.sub(r",\s*\]", "]", text)

# If a gallery is completely empty, put a placeholder
text = re.sub(r"gallery:\s*\[\s*\]", "gallery: ['assets/projects/construction_site.png']", text)

# Add contact form handler
contact_handler = '''
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Your message has been sent successfully!');
            form.reset();
        });
    }
}
'''
if 'initContactForm' not in text:
    text = text.replace('// Initialize everything', contact_handler + '\n// Initialize everything')
    text = text.replace('renderAboutUsGallery();', 'renderAboutUsGallery();\n    initContactForm();')

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(text)
print('Fixed!')
