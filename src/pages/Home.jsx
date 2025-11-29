import React from 'react';
import CalculatorCard from '../components/CalculatorCard';

const Home = () => {
    const calculators = [
        {
            title: "Yaş Hesaplama",
            description: "Doğum tarihinize göre tam yaşınızı öğrenin.",
            icon: "🎂",
            to: "/yas-hesaplama"
        },
        {
            title: "Burç Hesaplama",
            description: "Doğum gününüze göre burcunuzu öğrenin.",
            icon: "♈",
            to: "/burc-hesaplama"
        },
        {
            title: "İdeal Kilo Hesaplama",
            description: "Boyunuza ve cinsiyetinize göre ideal kilonuzu öğrenin.",
            icon: "⚖️",
            to: "/ideal-kilo-hesaplama"
        },
        {
            title: "Yükselen Burç Hesaplama",
            description: "Doğum saatinize göre yükselen burcunuzu öğrenin.",
            icon: "🌟",
            to: "/yukselen-burc-hesaplama"
        },
        {
            title: "Kaç Gün Oldu?",
            description: "Belirli bir tarihten bugüne kaç gün geçtiğini öğrenin.",
            icon: "📅",
            to: "/kac-gun-oldu"
        },
        {
            title: "Mesafe Hesaplama",
            description: "İki şehir arasındaki mesafeyi hesaplayın.",
            icon: "🚗",
            to: "/mesafe-hesaplama"
        }
    ];

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1>Hesaplama Araçları</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
                    Günlük hayatınızı kolaylaştıracak pratik hesaplama araçları.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {calculators.map((calc, index) => (
                    <CalculatorCard key={index} {...calc} />
                ))}
            </div>
        </div>
    );
};

export default Home;
