const FormError = ({ message }) => {
  if (!message) return null;

  return (
    <p className="rounded bg-red-100 p-3 text-sm text-red-600">
      {message}
    </p>
  );
};

export default FormError;