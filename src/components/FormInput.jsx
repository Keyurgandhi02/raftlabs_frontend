const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder = "",
}) => {
  return (
    <div className="text-start">
      <label className=" block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg px-4 py-2 border transition
          ${
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-green-500"
          }
          focus:outline-none focus:ring-2`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;
