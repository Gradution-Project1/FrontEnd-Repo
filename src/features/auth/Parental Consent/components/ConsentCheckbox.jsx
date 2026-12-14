export default function ConsentCheckbox({ checked, onChange, disabled, children }) {
    return (
        <label className={`checkbox-card ${checked ? 'checked' : ''}`}>
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
            />
            <span>{children}</span>
        </label>
    );
}