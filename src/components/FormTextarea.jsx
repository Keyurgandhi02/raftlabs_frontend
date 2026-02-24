const FormTextarea = ({ label, name, value, onChange, error, rows = 3 }) => {
  return (
    <div className="text-start">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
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

export default FormTextarea;
