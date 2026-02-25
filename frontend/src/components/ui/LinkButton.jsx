const LinkButton =({children})=>{
    return(
        <>
        
  <Link 
  to={''}
  className='relative px-5 py-2 rounded-xl  font-medium text-lg border-2 border-blue-400 text-black hover:text-white   
  bg-transparent transition-all duration-200 hover:bg-blue-400 hover:shadow-xl '>
    {children}</Link>
        </>
    )
}
export default LinkButton