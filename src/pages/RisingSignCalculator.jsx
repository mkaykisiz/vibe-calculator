import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { calculateZodiac, calculateRisingSign } from '../utils/calculations';

const RisingSignCalculator = () => {
    const [birthDate, setBirthDate] = useState('');
    const [birthTime, setBirthTime] = useState('');
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!birthDate || !birthTime) return;

        const date = new Date(birthDate);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const hour = parseInt(birthTime.split(':')[0]);

        const sunSign = calculateZodiac(day, month);
        const risingSign = calculateRisingSign(hour, sunSign);

        setResult({ sunSign, risingSign });
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Yükselen Burç Hesaplama</h2>

            <InputGroup
                label="Doğum Tarihi"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
            />

            <InputGroup
                label="Doğum Saati"
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
            />

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result && (
                <div className="result-box">
                    <div className="result-title">Yükselen Burcunuz</div>
                    <div className="result-value">{result.risingSign}</div>
                    <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                        Güneş Burcunuz: <strong>{result.sunSign}</strong>
                    </p>
                    <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                        *Bu hesaplama yaklaşık bir değerdir. Kesin sonuç için doğum yeri koordinatları gereklidir.
                    </p>
                </div>
            )}
        </div>
    );
};

export default RisingSignCalculator;
