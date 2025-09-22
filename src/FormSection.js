import React from 'react'

function FormSection() {
    return (
        <section className='form'>
            <form>
                <input type='text' placeholder='Your Name'/>
                <input type='email' placeholder='Your Email'/>
                <input type='password' placeholder='Your Password'/>
                <button type='submit'>Submit</button>
                
                
            </form>
            
        </section>
    )
}

export default FormSection
