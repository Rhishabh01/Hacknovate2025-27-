class CustomHeader extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        header {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: white;
          padding: 4rem 2rem;
          text-align: center; /* keep header content centered */
          position: relative;
          overflow: hidden;
        }

        .header-content {
          max-width: 800px;
          margin: 0 auto; /* centered */
          position: relative;
          z-index: 2;
        }

        h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-button {
          background-color: white;
          color: #4f46e5;
          padding: 0.75rem 2rem;
          border-radius: 9999px;
          font-weight: 600;
          display: inline-block;
          transition: all 0.3s ease;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }

        .header-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('http://static.photos/technology/1200x630/42') center/cover no-repeat;
          opacity: 0.1;
          z-index: 1;
        }

        /* Login buttons floating right */
        .login-container {
          position: absolute;
          top: 1rem;
          right: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          z-index: 3;
        }

        .login-container a {
          color: white;
          font-size: 0.875rem;
          padding: 0.5rem 1rem;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 9999px;
          text-decoration: none;
          text-align: center;
          transition: all 0.3s ease;
        }

        .login-container a:hover {
          background: rgba(255,255,255,0.1);
        }

        @media (min-width: 768px) {
          h1 {
            font-size: 3rem;
          }
          p {
            font-size: 1.5rem;
          }
        }
      </style>

      <!-- Login buttons fixed at top-right -->
      <div class="login-container">
        <a href="admin-login.html" class="admin-login">Admin Login</a>
       
      </div>

      <header>
        <div class="header-bg"></div>
        <div class="header-content">
          <h1>Voice Guard AI</h1>
          <p> Voice Guard AI - Your 24/7 digital support assistant ready to help with any issue</p>
          <a href="#services" class="cta-button">Explore Services</a>
        </div>
      </header>
    `;
  }
}

customElements.define('custom-header', CustomHeader);
