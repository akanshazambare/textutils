import React from 'react'
import PropTypes from "prop-types";

function Demo({name,age}) {
    console.log("Props:", { name, age });
  return (
    <>
    <h1>Welcome {name} your age is {age}</h1>
    
    
    </>
  )
}

export default Demo

Demo.propTypes = {
    name:PropTypes.string,
    age:PropTypes.number.isRequired
}