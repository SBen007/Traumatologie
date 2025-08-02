import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const PatientForm = ({ patient, onSuccess }) => {
    const [formData, setFormData] = useState({
        first_name: patient ? patient.first_name : '',
        last_name: patient ? patient.last_name : '',
        date_of_birth: patient ? patient.date_of_birth : '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { first_name, last_name, date_of_birth } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (patient) {
                // Logic for updating a patient would go here
                // await api.put(`/patients/${patient.id}/`, formData);
            } else {
                await api.post('/patients/', formData);
            }
            if (onSuccess) {
                onSuccess();
            } else {
                navigate('/');
            }
        } catch (err) {
            setError('Failed to save patient. Please check the data.');
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <label>Prénom</label>
                <input type="text" name="first_name" value={first_name} onChange={onChange} required />
            </div>
            <div>
                <label>Nom</label>
                <input type="text" name="last_name" value={last_name} onChange={onChange} required />
            </div>
            <div>
                <label>Date de Naissance</label>
                <input type="date" name="date_of_birth" value={date_of_birth} onChange={onChange} required />
            </div>
            <button type="submit">Enregistrer</button>
        </form>
    );
};

export default PatientForm;
