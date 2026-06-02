function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>ShopEasy</h3>

        <p>
          Your one-stop destination for quality products at affordable prices.
        </p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/cart">Cart</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} ShopEasy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;