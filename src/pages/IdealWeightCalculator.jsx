import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { calculateIdealWeight } from '../utils/calculations';

const IdealWeightCalculator = () => {
    const [height, setHeight] = useState('');
    const [gender, setGender] = useState('male');
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!height) return;
        const weight = calculateIdealWeight(parseInt(height), gender);
        setResult(weight);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>İdeal Kilo Hesaplama</h2>

            <InputGroup
                label="Boyunuz (cm)"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Örn: 175"
            />

            <InputGroup
                label="Cinsiyet"
                options={[
                    { value: 'male', label: 'Erkek' },
                    { value: 'female', label: 'Kadın' }
                ]}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
            />

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result && (
                <div className="result-box">
                    <div className="result-title">İdeal Kilonuz</div>
                    <div className="result-value">{result} kg</div>
                    <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                        *Devine formülü kullanılarak hesaplanmıştır.
                    </p>
                </div>
            )}
        </div>
    );
};

export default IdealWeightCalculator;
