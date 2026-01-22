export function Button({
  src,
  alt,
  onClick,
  imgSize,
  children,
}) {
  return (
    <button
      onClick={onClick}
       className="bg-white p-2 rounded-full cursor-pointer w-fit flex gap-2 px-5 font-bold">
      {src && <img src={src} alt={alt} className={imgSize} />}
      <p>{children}</p>
    </button>
  );
}
