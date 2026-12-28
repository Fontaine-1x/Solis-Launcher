const Spinner = ({ className = "size-3.5" }: { className?: string }) => (
  <div
    className={`${className} animate-spin rounded-full border-2 border-current border-t-transparent`}
  />
);

export default Spinner;
