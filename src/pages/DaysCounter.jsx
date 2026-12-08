import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { calculateDaysPassed } from '../utils/calculations';

const DaysCounter = () => {
    const [date, setDate] = useState('');
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!date) return;
        const days = calculateDaysPassed(date);
        setResult(days);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Kaç Gün Oldu?</h1>

            <InputGroup
                label="Tarih Seçin"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result !== null && (
                <div className="result-box">
                    <div className="result-title">Geçen Süre</div>
                    <div className="result-value">{result} Gün</div>
                </div>
            )}
        </div>
    );
};

export default DaysCounter;
