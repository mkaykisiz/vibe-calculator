import React from 'react';

const InputGroup = ({ label, type = "text", value, onChange, options, placeholder, ...props }) => {
    return (
        <div className="form-group">
            <label className="form-label">{label}</label>
            {options ? (
                <select className="form-select" value={value} onChange={onChange} {...props}>
                    <option value="">Seçiniz</option>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    className="form-input"
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    {...props}
                />
            )}
        </div>
    );
};

export default InputGroup;
