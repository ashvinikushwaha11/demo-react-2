import '../styles/footer.css';
const Footer = () => {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} ClothStore. All rights reserved.
    </footer>
  );
};

export default Footer;