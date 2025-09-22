import React from 'react';
import { Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function FormSection() {
    return (
        <section className='form'>
            <form>
            <FloatingLabel controlId="floatingInput" label="Name">
                    <Form.Control type="text" placeholder="Name" />
                </FloatingLabel>

                <FloatingLabel
                    controlId="floatingInput"
                    label="Email address"
                    className="mb-3"
                >
                    <Form.Control type="email" placeholder="name@example.com" />
                </FloatingLabel>
                <FloatingLabel controlId="floatingPassword" label="Password">
                    <Form.Control type="password" placeholder="Password" />
                </FloatingLabel>
                <Button variant='info' size='lg'>Submit</Button>

            </form>

        </section>
    )
}

export default FormSection
