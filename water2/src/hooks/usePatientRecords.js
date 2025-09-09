// src/hooks/usePatientRecords.js
import { useState } from 'react';
import axios from 'axios';
import config from '../config/config';

export const usePatientRecords = () => {
  const [patientData, setPatientData] = useState({});
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});

  const fetchPatientRecord = async (patientEmail) => {
    console.log("Fetching records for patient:", patientEmail);
    
    // Set loading state for this specific patient
    setLoading(prev => ({ ...prev, [patientEmail]: true }));
    
    // Clear any existing errors for this patient
    setErrors(prev => ({ ...prev, [patientEmail]: null }));
    
    try {
      const token = localStorage.getItem('jwtToken');
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      console.log("Making API request to:", `${config.apiUrl}/api/doctor/patient/${patientEmail}`);
      
      const response = await axios.get(
        `${config.apiUrl}/api/doctor/patient/${patientEmail}`,
        {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          timeout: 10000 // 10 second timeout
        }
      );
      
      console.log("Patient record API response:", response.data);
      
      if (response.data.success) {
        setPatientData(prev => ({
          ...prev,
          [patientEmail]: response.data.patient
        }));
        console.log("Successfully fetched and stored patient data");
      } else {
        throw new Error(response.data.message || "Failed to fetch patient data");
      }
    } catch (error) {
      console.error("Patient record fetch error:", error);
      
      let errorMessage = 'Error fetching patient data';
      
      if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const data = error.response.data;
        
        switch (status) {
          case 404:
            errorMessage = 'Patient records not found';
            break;
          case 401:
            errorMessage = 'Authentication failed. Please log in again.';
            break;
          case 403:
            errorMessage = 'Access denied. You may not have permission to view this patient.';
            break;
          case 500:
            errorMessage = 'Server error. Please try again later.';
            break;
          default:
            errorMessage = data?.message || `Server error (${status})`;
        }
      } else if (error.request) {
        // Network error
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.code === 'ECONNABORTED') {
        // Timeout error
        errorMessage = 'Request timeout. Please try again.';
      } else {
        // Other errors
        errorMessage = error.message || 'Unknown error occurred';
      }
      
      setErrors(prev => ({
        ...prev,
        [patientEmail]: errorMessage
      }));
    } finally {
      setLoading(prev => ({ ...prev, [patientEmail]: false }));
    }
  };

  const clearPatientData = (patientEmail) => {
    setPatientData(prev => {
      const newData = { ...prev };
      delete newData[patientEmail];
      return newData;
    });
    
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[patientEmail];
      return newErrors;
    });
    
    setLoading(prev => {
      const newLoading = { ...prev };
      delete newLoading[patientEmail];
      return newLoading;
    });
  };

  const refreshPatientRecord = async (patientEmail) => {
    // Clear existing data and refetch
    clearPatientData(patientEmail);
    await fetchPatientRecord(patientEmail);
  };

  return { 
    patientData, 
    loading, 
    errors, 
    fetchPatientRecord, 
    clearPatientData, 
    refreshPatientRecord 
  };
};