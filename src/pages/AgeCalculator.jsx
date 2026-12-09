import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { calculateAge } from '../utils/calculations';

const AgeCalculator = () => {
    const [birthDate, setBirthDate] = useState('');
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!birthDate) return;
        const age = calculateAge(birthDate);
        setResult(age);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Yaş Hesaplama</h1>

            <InputGroup
                label="Doğum Tarihiniz"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
            />

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result && (
                <div className="result-box">
                    <div className="result-title">Yaşınız</div>
                    <div className="result-value">
                        {result.years} Yıl, {result.months} Ay, {result.days} Gün
                    </div>
                </div>
            )}
        </div>
    );
};

export default AgeCalculator;
