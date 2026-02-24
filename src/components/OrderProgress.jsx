const OrderProgress = ({ currentStatus }) => {
  const steps = [
    "Order Received",
    "Preparing",
    "Out for Delivery",
    "Delivered",
  ];

  // Determine the index of the current status
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="flex justify-between items-center mt-8 relative">
      {steps.map((step, index) => (
        <div key={step} className="flex-1 text-center relative">
          {/* Circle */}
          <div
            className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-sm font-bold transition
              ${
                index <= currentIndex
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
          >
            {index + 1}
          </div>

          {/* Label */}
          <p className="text-xs mt-2 text-gray-600">{step}</p>

          {/* Line */}
          {index !== steps.length - 1 && (
            <div
              className={`absolute top-4 left-1/2 w-full h-1 -z-10 transition
                ${index < currentIndex ? "bg-green-600" : "bg-gray-300"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default OrderProgress;
