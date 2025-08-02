import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

const PatientDetailPage = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const response = await api.get(`/patients/${id}/`);
                setPatient(response.data);
            } catch (err) {
                setError('Failed to fetch patient details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPatient();
    }, [id]);

    if (loading) return <p>Loading patient details...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!patient) return <p>Patient not found.</p>;

    return (
        <div>
            <h1>Fiche Patient: {patient.first_name} {patient.last_name}</h1>
            <p><strong>Date de Naissance:</strong> {patient.date_of_birth}</p>
            <p><strong>Date de création:</strong> {new Date(patient.created_at).toLocaleString()}</p>
            <hr />
            {/* Future sections for Consultations, Interventions, Documents will go here */}
            <h3>Consultations</h3>
            <p>Section en construction.</p>
            <h3>Interventions</h3>
            <p>Section en construction.</p>
            <h3>Documents</h3>
            <p>Section en construction.</p>
        </div>
    );
};

export default PatientDetailPage;
