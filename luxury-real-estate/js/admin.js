// Admin panel script
const DATA_FILE = 'data/content.json';
let contentData = null;

// Check authentication on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
});

// Login form handler
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // Simple authentication (in production, use server-side auth)
  if (username === 'admin' && password === 'admin123') {
    localStorage.setItem('authenticated', 'true');
    showAdminPanel();
    showMessage('Вход выполнен успешно!', 'success');
  } else {
    showMessage('Неверный логин или пароль', 'error');
  }
});

// Check if user is authenticated
function checkAuth() {
  const isAuthenticated = localStorage.getItem('authenticated') === 'true';
  if (isAuthenticated) {
    showAdminPanel();
  }
}

// Show admin panel
function showAdminPanel() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('admin-panel').classList.add('active');
  loadContent();
}

// Logout
function logout() {
  localStorage.removeItem('authenticated');
  location.reload();
}

// Switch tabs
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  document.getElementById(tabId).classList.add('active');
  event.target.classList.add('active');
}

// Load content from JSON
async function loadContent() {
  try {
    const response = await fetch(DATA_FILE);
    contentData = await response.json();
    
    // Fill site settings form
    document.getElementById('site-title-input').value = contentData.site.title;
    document.getElementById('hero-headline-input').value = contentData.site.hero.headline;
    document.getElementById('hero-description-input').value = contentData.site.hero.description;
    document.getElementById('about-title-input').value = contentData.site.about.title;
    document.getElementById('about-text-input').value = contentData.site.about.text;
    document.getElementById('contact-phone-input').value = contentData.site.contact.phone;
    document.getElementById('contact-email-input').value = contentData.site.contact.email;
    document.getElementById('contact-address-input').value = contentData.site.contact.address;
    
    // Load properties list
    loadPropertiesList();
  } catch (error) {
    console.error('Error loading content:', error);
    showMessage('Ошибка загрузки данных', 'error');
  }
}

// Load properties list
function loadPropertiesList() {
  const propertyList = document.getElementById('property-list');
  propertyList.innerHTML = '';
  
  contentData.properties.forEach((property, index) => {
    const item = document.createElement('div');
    item.className = 'property-item';
    item.innerHTML = `
      <div class="property-item-info">
        <div class="property-item-title">${property.title}</div>
        <div class="property-item-price">${property.price} | ${property.area}</div>
      </div>
      <div class="property-actions">
        <button class="edit-btn" onclick="editProperty(${index})">Редактировать</button>
        <button class="delete-btn" onclick="deleteProperty(${index})">Удалить</button>
      </div>
    `;
    propertyList.appendChild(item);
  });
}

// Site settings form handler
document.getElementById('site-settings-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  contentData.site.title = document.getElementById('site-title-input').value;
  contentData.site.hero.headline = document.getElementById('hero-headline-input').value;
  contentData.site.hero.description = document.getElementById('hero-description-input').value;
  contentData.site.about.title = document.getElementById('about-title-input').value;
  contentData.site.about.text = document.getElementById('about-text-input').value;
  contentData.site.contact.phone = document.getElementById('contact-phone-input').value;
  contentData.site.contact.email = document.getElementById('contact-email-input').value;
  contentData.site.contact.address = document.getElementById('contact-address-input').value;
  
  await saveContent();
  showMessage('Настройки сайта сохранены успешно!', 'success');
});

// Show property form for adding new property
function showPropertyForm(propertyData = null) {
  const formContainer = document.getElementById('property-form-container');
  formContainer.style.display = formContainer.style.display === 'none' ? 'block' : 'none';
  
  if (propertyData) {
    document.getElementById('property-id').value = propertyData.id || '';
    document.getElementById('property-title').value = propertyData.title;
    document.getElementById('property-price').value = propertyData.price;
    document.getElementById('property-area').value = propertyData.area;
    document.getElementById('property-location').value = propertyData.location;
    document.getElementById('property-description').value = propertyData.description;
    document.getElementById('property-image').value = propertyData.image;
  } else {
    document.getElementById('property-form').reset();
    document.getElementById('property-id').value = '';
  }
}

// Edit property
function editProperty(index) {
  showPropertyForm(contentData.properties[index]);
  window.scrollTo(0, 0);
}

// Property form handler
document.getElementById('property-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const propertyId = document.getElementById('property-id').value;
  const propertyData = {
    id: propertyId ? parseInt(propertyId) : Date.now(),
    title: document.getElementById('property-title').value,
    price: document.getElementById('property-price').value,
    area: document.getElementById('property-area').value,
    location: document.getElementById('property-location').value,
    description: document.getElementById('property-description').value,
    image: document.getElementById('property-image').value
  };
  
  if (propertyId) {
    // Update existing property
    const index = contentData.properties.findIndex(p => p.id == propertyId);
    if (index !== -1) {
      contentData.properties[index] = propertyData;
    }
  } else {
    // Add new property
    contentData.properties.push(propertyData);
  }
  
  await saveContent();
  showPropertyForm(null);
  loadPropertiesList();
  showMessage('Объект сохранен успешно!', 'success');
});

// Delete property
async function deleteProperty(index) {
  if (confirm('Вы уверены, что хотите удалить этот объект?')) {
    contentData.properties.splice(index, 1);
    await saveContent();
    loadPropertiesList();
    showMessage('Объект удален', 'success');
  }
}

// Save content to JSON file
async function saveContent() {
  try {
    // In a real application, this would be a server-side operation
    // For this demo, we'll use localStorage as a fallback
    localStorage.setItem('contentData', JSON.stringify(contentData));
    
    // Try to save to file using Fetch API (requires server support)
    const response = await fetch(DATA_FILE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(contentData)
    });
    
    if (!response.ok) {
      throw new Error('File save not supported in static environment');
    }
  } catch (error) {
    console.log('Using localStorage for data persistence:', error.message);
    // Data is saved in localStorage for demo purposes
  }
}

// Show message
function showMessage(text, type) {
  const messageEl = document.getElementById('message');
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  
  setTimeout(() => {
    messageEl.className = 'message';
  }, 3000);
}

// Load data from localStorage if available
window.addEventListener('load', () => {
  const savedData = localStorage.getItem('contentData');
  if (savedData) {
    contentData = JSON.parse(savedData);
  }
});
