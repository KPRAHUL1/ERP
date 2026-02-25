import React from 'react'

const PageHeader = ({ 
  title, 
  className = "",
  size = "default" // "small", "default", "large"
}) => {
  const titleSizes = {
    small: "text-xl font-semibold",
    default: "text-2xl font-bold", 
    large: "text-3xl font-bold"
  }

  return (
    <h1 className={`${titleSizes[size]} text-gray-900 ${className}`}>
      {title}
    </h1>
  )
}

export default PageHeader
