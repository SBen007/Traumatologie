import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const PatientListPage = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchPatients = async () => {
        try {
            setLoading(true);
            const response = await api.get('/patients/');
            setPatients(response.data);
        } catch (err) {
            setError('Failed to fetch patients.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    if (loading) return <p>Loading patients...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Liste des Patients</h1>
            <Link to="/patients/new">
                <button>Ajouter un patient</button>
            </Link>
            <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Nom</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Prénom</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date de Naissance</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.length > 0 ? (
                        patients.map(patient => (
                            <tr key={patient.id}>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.last_name}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.first_name}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{patient.date_of_birth}</td>
                                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                    <Link to={`/patients/${patient.id}`}>Voir</Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: 'center', padding: '8px' }}>Aucun patient trouvé.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default PatientListPage;
