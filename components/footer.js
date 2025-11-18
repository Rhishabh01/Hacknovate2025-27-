class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background-color: #1e1b4b;
          color: white;
          padding: 3rem 0;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .footer-links h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
        }
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: #e5e7eb;
          transition: color 0.3s ease;
        }
        .footer-links a:hover {
          color: #a5b4fc;
        }
        .footer-bottom {
          border-top: 1px solid #374151;
          padding-top: 2rem;
          margin-top: 2rem;
          text-align: center;
        }
        .social-icons {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-icons a {
          color: white;
          transition: color 0.3s ease;
        }
        .social-icons a:hover {
          color: #a5b4fc;
        }
      </style>
      <footer>
        <div class="footer-container">
          <div class="footer-grid">
            <div>
              <div class="footer-logo flex items-center">
                <i data-feather="headphones" class="mr-2"></i>
                Voice Guard AI
              </div>
              <p class="text-gray-300">Voice Guard AI - Your 24/7 digital support assistant ready to help with any issue.</p>
</div>
            <div class="footer-links">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="login.html">Login</a></li>
                <li><a href="admin-login.html">Admin</a></li>
<li><a href="#contact">Contact</a></li>
</ul>
            </div>
            <div class="footer-links">
              <h3>Support</h3>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Help Center</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Voice Guard AI . All rights reserved.</p>
<div class="social-icons flex justify-center">
              <a href="#"><i data-feather="facebook"></i></a>
              <a href="#"><i data-feather="twitter"></i></a>
              <a href="#"><i data-feather="linkedin"></i></a>
              <a href="#"><i data-feather="instagram"></i></a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);