// Main script for loading content
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('data/content.json');
    const data = await response.json();
    
    // Load site content
    document.getElementById('site-title').textContent = data.site.title;
    document.getElementById('hero-headline').textContent = data.site.hero.headline;
    document.getElementById('hero-description').textContent = data.site.hero.description;
    document.getElementById('about-title').textContent = data.site.about.title;
    document.getElementById('about-text').textContent = data.site.about.text;
    document.getElementById('contact-phone').textContent = data.site.contact.phone;
    document.getElementById('contact-email').textContent = data.site.contact.email;
    document.getElementById('contact-address').textContent = data.site.contact.address;
    
    // Load properties
    const propertiesGrid = document.getElementById('properties-grid');
    propertiesGrid.innerHTML = '';
    
    data.properties.forEach(property => {
      const card = document.createElement('div');
      card.className = 'property-card';
      card.innerHTML = `
        <img src="${property.image}" alt="${property.title}" class="property-image">
        <div class="property-info">
          <h3 class="property-title">${property.title}</h3>
          <div class="property-price">${property.price}</div>
          <div class="property-details">
            <span>${property.area}</span>
            <span>${property.location}</span>
          </div>
          <p class="property-description">${property.description}</p>
        </div>
      `;
      propertiesGrid.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading content:', error);
  }
});
