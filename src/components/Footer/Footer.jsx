import React from 'react';

export function Footer({ copyrightText, socialLinks = [] }) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>{copyrightText}</p>
        
        
        <div className="social-links">
          {socialLinks?.map((social) => (
            <a key={social.platform} href={social.url} target="_blank" rel="noreferrer">
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;