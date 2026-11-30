import { useState } from 'react';
import './Hero.css';
import { useViewMode } from '../context/ViewModeContext';
import { serviceCategories } from '../data/categories';
import { Icon } from './Icons';
import { goToSearch } from '../utils/goToSearch';
import { CLIENT_PLAY_STORE_URL, WORKER_PLAY_STORE_URL } from '../data/appLinks';
import heroCustomer from '../assets/marketplace/hero-customer.jpg?url';
import heroWorker from '../assets/marketplace/hero-worker.jpg?url';

function Hero({ homePath = '/in' }) {
    const isWorker = useViewMode() === 'worker';
    const [profession, setProfession] = useState('');

    const handleSearch = (event) => {
        event.preventDefault();
        goToSearch(profession);
    };

    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-copy">
                        <p className="hero-kicker">
                            {isWorker ? 'Workers Platform in India · For Workers & Home Sellers' : 'Workers Platform in India · Services & Homemade Store'}
                        </p>
                        <h1>
                            {isWorker
                                ? 'Offer skilled services or sell homemade products across India.'
                                : 'Hire skilled workers in India. Shop homemade goods nearby.'}
                        </h1>
                        <p className="hero-subtitle">
                            {isWorker
                                ? 'ProWorker is India’s free app for trade services and a home storefront—set prices, showcase your work, get direct inquiries, and keep 100% with 0% commission.'
                                : 'India’s free workers platform to find plumbers, electricians, and more—or browse homemade food, clothes, and crafts in Store. Compare profiles, ratings, and prices, then connect directly.'}
                        </p>

                        <div className="hero-actions">
                            <a
                                className="btn btn-primary btn-hero-download"
                                href={isWorker ? WORKER_PLAY_STORE_URL : CLIENT_PLAY_STORE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {isWorker ? 'Download Worker & Seller app' : 'Download Customer app'}
                            </a>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {
                                    window.location.assign(isWorker ? `${homePath}#how-it-works` : '/search');
                                }}
                            >
                                {isWorker ? 'How it works' : 'Browse services'}
                            </button>
                        </div>

                        <a href="/store" className="hero-store-callout">
                            <div className="store-callout-left">
                                <span className="store-callout-badge">🏪 Store</span>
                                <span className="store-callout-text">Sell or buy <strong>homemade products</strong> directly from home</span>
                            </div>
                            <span className="hero-store-link">Explore Store →</span>
                        </a>

                        {!isWorker && (
                            <form className="hero-search" onSubmit={handleSearch}>
                                <label className="hero-search-field">
                                    <span>Service</span>
                                    <select
                                        value={profession}
                                        onChange={(e) => setProfession(e.target.value)}
                                    >
                                        <option value="">All professions</option>
                                        {serviceCategories
                                            .filter((category) => !category.browseAll)
                                            .map((category) => (
                                                <option key={category.id} value={category.name}>
                                                    {category.name}
                                                </option>
                                            ))}
                                    </select>
                                </label>
                                <button type="submit" className="btn btn-primary">
                                    <Icon name="search" size={18} />
                                    Find nearby workers
                                </button>
                            </form>
                        )}

                        <div className="hero-chips">
                            {(isWorker
                                ? ['Free to join', 'Services + Store', '0% Commission', 'Weekly bank payout']
                                : ['Free for customers', 'Services + Store', 'Direct contact', '0% Commission']
                            ).map((chip) => (
                                <span key={chip} className="hero-chip">
                                    <Icon name="check" size={14} />
                                    {chip}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="hero-media">
                        <img
                            src={isWorker ? heroWorker : heroCustomer}
                            alt={
                                isWorker
                                    ? 'Skilled worker in India building a professional ProWorker profile'
                                    : 'Customer in India hiring a nearby skilled worker on ProWorker'
                            }
                            width={720}
                            height={900}
                            decoding="async"
                            fetchPriority="high"
                        />
                        <div className="hero-media-card">
                            {isWorker ? (
                                <>
                                    <strong>Visible nearby</strong>
                                    <span>Profile, portfolio, and pricing in one place</span>
                                </>
                            ) : (
                                <>
                                    <strong>Sorted by distance</strong>
                                    <span>See ratings, visit charges, and availability</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
