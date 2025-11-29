import { cities } from './cities';

// Age Calculator
export const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let ageYears = today.getFullYear() - birth.getFullYear();
    let ageMonths = today.getMonth() - birth.getMonth();
    let ageDays = today.getDate() - birth.getDate();

    if (ageMonths < 0 || (ageMonths === 0 && ageDays < 0)) {
        ageYears--;
        ageMonths += 12;
    }
    if (ageDays < 0) {
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        ageDays += prevMonth.getDate();
        ageMonths--;
    }

    return { years: ageYears, months: ageMonths, days: ageDays };
};

// Zodiac Calculator
export const calculateZodiac = (day, month) => {
    const zodiacSigns = [
        { sign: "Oğlak", startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
        { sign: "Kova", startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
        { sign: "Balık", startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
        { sign: "Koç", startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
        { sign: "Boğa", startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
        { sign: "İkizler", startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
        { sign: "Yengeç", startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
        { sign: "Aslan", startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
        { sign: "Başak", startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
        { sign: "Terazi", startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
        { sign: "Akrep", startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
        { sign: "Yay", startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 }
    ];

    // Adjust for Capricorn crossing year boundary
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return "Oğlak";
    }

    const found = zodiacSigns.find(z =>
        (z.startMonth === month && day >= z.startDay) ||
        (z.endMonth === month && day <= z.endDay)
    );

    return found ? found.sign : "Bilinmiyor";
};

// Ideal Weight Calculator (Devine Formula)
export const calculateIdealWeight = (heightCm, gender) => {
    // height in inches
    const heightInches = heightCm / 2.54;
    const baseHeight = 60; // 5 feet

    if (heightInches < baseHeight) return null; // Formula works best for > 5ft

    let weight;
    if (gender === 'male') {
        weight = 50 + 2.3 * (heightInches - baseHeight);
    } else {
        weight = 45.5 + 2.3 * (heightInches - baseHeight);
    }

    return Math.round(weight);
};

// Rising Sign Calculator (Simplified Approximation)
// Note: Accurate calculation requires exact time and location (lat/long) and sidereal time calculation.
// This is a simplified lookup table based on 2-hour windows for standard time.
export const calculateRisingSign = (hour, zodiacSign) => {
    const signs = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
    const zodiacIndex = signs.indexOf(zodiacSign);

    if (zodiacIndex === -1) return "Bilinmiyor";

    // Approximate rising sign changes every 2 hours.
    // Sunrise (approx 6am) is usually the same as the sun sign.
    // This is a VERY rough approximation.

    let offset = Math.floor((hour - 6) / 2);
    let risingIndex = (zodiacIndex + offset) % 12;
    if (risingIndex < 0) risingIndex += 12;

    return signs[risingIndex];
};

// Days Counter
export const calculateDaysPassed = (date) => {
    const start = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

// Distance Calculator (Haversine Formula)
export const calculateDistance = (city1Id, city2Id) => {
    const city1 = cities.find(c => c.id === parseInt(city1Id));
    const city2 = cities.find(c => c.id === parseInt(city2Id));

    if (!city1 || !city2) return null;

    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(city2.lat - city1.lat);
    const dLng = deg2rad(city2.lng - city1.lng);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(city1.lat)) * Math.cos(deg2rad(city2.lat)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return Math.round(d);
};

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}
