import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { cities } from '../utils/cities';
import { calculateDistance } from '../utils/calculations';

const DistanceCalculator = () => {
    const [city1, setCity1] = useState('');
    const [city2, setCity2] = useState('');
    const [result, setResult] = useState(null);

    const cityOptions = cities.map(city => ({
        value: city.id,
        label: city.name
    })).sort((a, b) => a.label.localeCompare(b.label));

    const handleCalculate = () => {
        if (!city1 || !city2) return;
        const distance = calculateDistance(city1, city2);
        setResult(distance);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Mesafe Hesaplama</h2>

            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem' }}>
                <InputGroup
                    label="Başlangıç Şehri"
                    options={cityOptions}
                    value={city1}
                    onChange={(e) => setCity1(e.target.value)}
                />
                <InputGroup
                    label="Varış Şehri"
                    options={cityOptions}
                    value={city2}
                    onChange={(e) => setCity2(e.target.value)}
                />
            </div>

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result !== null && (
                <div className="result-box">
                    <div className="result-title">Kuş Uçuşu Mesafe</div>
                    <div className="result-value">{result} km</div>
                    <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                        *İki şehir merkezi arasındaki kuş uçuşu mesafedir. Karayolu mesafesi farklılık gösterebilir.
                    </p>
                </div>
            )}
        </div>
    );
};

export default DistanceCalculator;
