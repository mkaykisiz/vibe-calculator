import React, { useState } from 'react';
import InputGroup from '../components/InputGroup';
import Button from '../components/Button';
import { calculateZodiac } from '../utils/calculations';
import { zodiacDetails } from '../utils/zodiacDetails';

const ZodiacCalculator = () => {
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [result, setResult] = useState(null);

    const months = [
        { value: 1, label: 'Ocak' }, { value: 2, label: 'Şubat' },
        { value: 3, label: 'Mart' }, { value: 4, label: 'Nisan' },
        { value: 5, label: 'Mayıs' }, { value: 6, label: 'Haziran' },
        { value: 7, label: 'Temmuz' }, { value: 8, label: 'Ağustos' },
        { value: 9, label: 'Eylül' }, { value: 10, label: 'Ekim' },
        { value: 11, label: 'Kasım' }, { value: 12, label: 'Aralık' }
    ];

    const handleCalculate = () => {
        if (!day || !month) return;
        const sign = calculateZodiac(parseInt(day), parseInt(month));
        setResult(sign);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Burç Hesaplama</h1>

            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                <InputGroup
                    label="Gün"
                    type="number"
                    min="1"
                    max="31"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    placeholder="Gün"
                />
                <InputGroup
                    label="Ay"
                    options={months}
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                />
            </div>

            <Button onClick={handleCalculate} style={{ width: '100%' }}>Hesapla</Button>

            {result && (
                <div className="result-box">
                    <div className="result-title">Burcunuz</div>
                    <div className="result-value" style={{ marginBottom: '1rem' }}>{result}</div>

                    {zodiacDetails[result] && (
                        <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
                            <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                                    <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem' }}>Element</span>
                                    <span style={{ fontWeight: '600', color: '#1e293b' }}>{zodiacDetails[result].element}</span>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '0.75rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                                    <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem' }}>Yönetici Gezegen</span>
                                    <span style={{ fontWeight: '600', color: '#1e293b' }}>{zodiacDetails[result].planet}</span>
                                </div>
                            </div>

                            <p style={{ marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                {zodiacDetails[result].description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <h4 style={{ color: '#059669', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Güçlü Yönler</h4>
                                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                        {zodiacDetails[result].strengths.map(trait => (
                                            <span key={trait} style={{
                                                background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.6rem',
                                                borderRadius: '0.25rem', fontSize: '0.8rem'
                                            }}>
                                                {trait}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 style={{ color: '#dc2626', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Zayıf Yönler</h4>
                                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                        {zodiacDetails[result].weaknesses.map(trait => (
                                            <span key={trait} style={{
                                                background: '#fee2e2', color: '#991b1b', padding: '0.2rem 0.6rem',
                                                borderRadius: '0.25rem', fontSize: '0.8rem'
                                            }}>
                                                {trait}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1rem', borderRadius: '0.5rem' }}>
                                    <h4 style={{ color: '#4f46e5', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Erkek İçin Uyumlu Burçlar</h4>
                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        {zodiacDetails[result].compatibility.male.map(sign => (
                                            <span key={sign} style={{
                                                background: '#e0e7ff', color: '#4338ca', padding: '0.25rem 0.75rem',
                                                borderRadius: '1rem', fontSize: '0.85rem', fontWeight: '500'
                                            }}>
                                                {sign}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1rem', borderRadius: '0.5rem' }}>
                                    <h4 style={{ color: '#ec4899', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Kadın İçin Uyumlu Burçlar</h4>
                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        {zodiacDetails[result].compatibility.female.map(sign => (
                                            <span key={sign} style={{
                                                background: '#fce7f3', color: '#be185d', padding: '0.25rem 0.75rem',
                                                borderRadius: '1rem', fontSize: '0.85rem', fontWeight: '500'
                                            }}>
                                                {sign}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ZodiacCalculator;
