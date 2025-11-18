class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background-color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          position: relative;
          z-index: 1000;
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          width: 100%;
        }
.nav-logo {
          color: #4f46e5;
          font-weight: 700;
          font-size: 1.5rem;
        }
        .nav-link {
          color: #4b5563;
          transition: color 0.3s ease;
        }
        .nav-link:hover {
          color: #4f46e5;
        }
      </style>
      <script>
        document.addEventListener('DOMContentLoaded', () => {
          const sidebarToggle = this.shadowRoot.getElementById('sidebarToggle');
          const closeSidebar = this.shadowRoot.getElementById('closeSidebar');
          const mobileSidebar = this.shadowRoot.getElementById('mobileSidebar');
          
          sidebarToggle?.addEventListener('click', () => {
            mobileSidebar.classList.remove('-translate-x-full');
          });
          
          closeSidebar?.addEventListener('click', () => {
            mobileSidebar.classList.add('-translate-x-full');
          });
          
          // Close sidebar when clicking outside
          document.addEventListener('click', (e) => {
            if (!mobileSidebar.contains(e.target) && e.target !== sidebarToggle) {
              mobileSidebar.classList.add('-translate-x-full');
            }
          });
        });
      </script>
      <nav>
        <div class="nav-container flex justify-between items-center">
          <a href="/" class="nav-logo flex items-center">
            <i data-feather="headphones" class="mr-2"></i>
            InstaCare Connect
</a>
          <div class="flex items-center space-x-4">
            <a href="login.html" class="text-sm font-medium text-gray-600 hover:text-indigo-600">Service Login</a>
            <a href="admin-login.html" class="text-sm font-medium text-indigo-600 hover:text-indigo-800">Admin Login</a>
          </div>
        </div>
      </nav>
<div id="mobileSidebar" class="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50 transform -translate-x-full transition-transform duration-300 ease-in-out md:hidden">
        <div class="p-4">
          <button id="closeSidebar" class="absolute top-4 right-4">
            <i data-feather="x"></i>
          </button>
          <div class="mt-12 space-y-4">
            <a href="/" class="block p-2 hover:bg-indigo-50 rounded">Home</a>
            <a href="about.html" class="block p-2 hover:bg-indigo-50 rounded">About</a>
            <a href="login.html" class="block p-2 hover:bg-indigo-50 rounded">Login</a>
            <a href="#contact" class="block p-2 hover:bg-indigo-50 rounded">Contact</a>
            <a href="admin-login.html" class="block p-2 hover:bg-indigo-50 rounded text-indigo-600 font-medium">Admin</a>
</div>
        </div>
      </div>
`;
  }
}