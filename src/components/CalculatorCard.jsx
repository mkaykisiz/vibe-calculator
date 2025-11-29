import React from 'react';
import { Link } from 'react-router-dom';

const CalculatorCard = ({ title, description, icon, to }) => {
    return (
        <Link to={to} className="card">
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
            <h3>{title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{description}</p>
        </Link>
    );
};

export default CalculatorCard;
