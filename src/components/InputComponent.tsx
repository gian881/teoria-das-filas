type InputComponentProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
};

export function InputComponent(
    { label, name, value, onChange, placeholder, ...rest }: InputComponentProps
) {
    return (
        <div className="input-field">
            <label htmlFor={name} className="input-label">
                {label}
            </label>
            <input
                type="number"
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                min="0"
                step="any"
                className="input-text"
                {...rest}
            />
        </div>
    )
}