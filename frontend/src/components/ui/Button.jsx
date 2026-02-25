const Button = ({ children }) => {
  return (
    <>
    <div className="">
    <button className="  relative z-10 overflow-hidden
  w-28 h-10 m-2
  bg-black text-white
  rounded-xl
  font-medium text-lg
  cursor-pointer
  border border-transparent
  transition-all duration-200    
  hover:text-black hover:border-black
  before:content-[''] before:absolute before:z-[-1]
  before:left-[-20%] before:right-[-20%] before:top-0 before:bottom-0
  before:bg-white before:skew-x-[-45deg]
  before:scale-x-0 before:transition-transform before:duration-500
  hover:before:scale-x-100">{children}</button>
    </div>
    
    </>
  );
};

export default Button;
