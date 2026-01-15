import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
    const [footerContent, setFooterContent] = useState({});
    const [copyright, setCopyright] = useState('');

    useEffect(() => {
        // Fetch footer content
        fetch('/api/content?section=footer')
            .then(r => r.json())
            .then(data => {
                if (data.length > 0) setFooterContent(data[0]);
            });

        fetch('/api/content?section=footer_copyright')
            .then(r => r.json())
            .then(data => {
                if (data.length > 0) setCopyright(data[0].title);
            });
    }, []);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-box">
                        <Link href="/" className="logo">
                            <img src="/images/logo.png" alt="KnowMore" />
                        </Link>
                        <p>{footerContent.description || 'Discover the Kingdom of Wonder with unforgettable experiences across Cambodia'}</p>
                        <div className="social">
                            <a href="#"><i className="fa fa-instagram"></i></a>
                            <a href="#"><i className="fa fa-twitter"></i></a>
                            <a href="#"><i className="fa fa-facebook"></i></a>
                            <a href="#"><i className="fa fa-youtube-play"></i></a>
                        </div>
                    </div>

                    <div className="footer-box">
                        <h3>Company</h3>
                        <Link href="/">Home</Link>
                        <Link href="/destination">Destination</Link>
                        <Link href="/about">About</Link>
                        <Link href="#">Contact</Link>
                    </div>

                    <div className="footer-box">
                        <h3>Popular Destinations</h3>
                        <Link href="#">Angkor Wat</Link>
                        <Link href="#">Phnom Penh</Link>
                        <Link href="#">Siem Reap</Link>
                        <Link href="#">Sihanoukville</Link>
                    </div>
                </div>

                <div className="copyright">
                    <p>{copyright || 'Copyright © 2026 KnowMore Cambodia. All Rights Reserved.'}</p>
                </div>
            </div>
        </footer>
    );
}