// src/components/ExpandablePatientCard.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ChevronRight, 
  User, 
  Phone, 
  MapPin, 
  Calendar,
  FileText,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';
import Skeleton from 'react-loading-skeleton';
import PatientRecordDetails from './PatientRecordDetails';

const ExpandablePatientCard = ({ 
  patient, 
  isExpanded, 
  onToggle, 
  patientData, 
  loading, 
  error,
  onRefresh 
}) => {
  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh(patient.email);
    }
  };

  // Function to handle document viewing
  const handleDocumentView = (documentData, fileName) => {
    try {
      let finalUrl;

      if (typeof documentData === 'string' && documentData.startsWith('data:')) {
        // It's already a data URL - convert to blob for better handling
        const response = fetch(documentData);
        response.then(res => res.blob()).then(blob => {
          const url = URL.createObjectURL(blob);
          const newWindow = window.open(url, '_blank');
          if (newWindow) {
            newWindow.onload = () => {
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            };
          }
        });
        return;
      } else if (typeof documentData === 'string') {
        // Assume it's base64 - convert to blob
        try {
          const byteCharacters = atob(documentData);
          const byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          const blob = new Blob([byteArray], { type: 'application/pdf' });
          finalUrl = URL.createObjectURL(blob);
        } catch (e) {
          // If base64 decode fails, try as data URL
          finalUrl = `data:application/pdf;base64,${documentData}`;
        }
      } else if (documentData instanceof Blob) {
        // Create object URL for blob
        finalUrl = URL.createObjectURL(documentData);
      } else {
        // Fallback: try to open as is
        finalUrl = documentData;
      }

      if (finalUrl) {
        const newWindow = window.open(finalUrl, '_blank');
        if (newWindow && finalUrl.startsWith('blob:')) {
          // Clean up blob URL after window loads
          newWindow.onload = () => {
            setTimeout(() => URL.revokeObjectURL(finalUrl), 1000);
          };
        }
      }
    } catch (error) {
      console.error('Error opening document:', error);
      alert('Unable to open document. Please try again.');
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm bg-white overflow-hidden">
      {/* Patient Header */}
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">{patient.name}</h4>
              <p className="text-sm text-gray-600">{patient.email}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {loading && (
              <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
            )}
            {error && (
              <AlertCircle className="w-4 h-4 text-red-500" />
            )}
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200"
          >
            <div className="p-4 bg-gray-50">
              {/* Loading State */}
              {loading && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                    <span className="text-sm text-gray-600">Loading patient records...</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="p-3 bg-white rounded border">
                        <Skeleton height={20} className="mb-2" />
                        <Skeleton count={2} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Error State */}
              {error && !loading && (
                <div className="text-center py-8">
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                  <p className="text-red-600 font-medium mb-2">Failed to Load Patient Records</p>
                  <p className="text-sm text-gray-600 mb-4">{error}</p>
                  <button
                    onClick={handleRefresh}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Try Again
                  </button>
                </div>
              )}

              {/* Success State */}
              {patientData && !loading && !error && (
                <div className="space-y-4">
                  {/* Basic Patient Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Personal Information */}
                    <div className="bg-white p-4 rounded-lg border">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <User className="w-4 h-4 text-blue-500" />
                        Personal Information
                      </h5>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Age:</span> {patientData.age || 'N/A'}</p>
                        <p><span className="font-medium">Blood Group:</span> 
                          {patientData.bloodGroup ? (
                            <span className="ml-2 px-2 py-1 bg-red-100 text-red-700 rounded text-xs">
                              {patientData.bloodGroup}
                            </span>
                          ) : 'N/A'}
                        </p>
                        <p><span className="font-medium">Gender:</span> {patientData.gender || 'N/A'}</p>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-white p-4 rounded-lg border">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-500" />
                        Contact Information
                      </h5>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Phone:</span> {patientData.phone || 'N/A'}</p>
                        <p><span className="font-medium">Emergency Contact:</span> {patientData.emergencyContact || 'N/A'}</p>
                        <p className="break-all"><span className="font-medium">Email:</span> {patientData.email}</p>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="bg-white p-4 rounded-lg border">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-500" />
                        Address
                      </h5>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">City:</span> {patientData.city || 'N/A'}</p>
                        <p><span className="font-medium">State:</span> {patientData.state || 'N/A'}</p>
                        <p><span className="font-medium">Country:</span> {patientData.country || 'N/A'}</p>
                      </div>
                    </div>

                    {/* Medical Information */}
                    <div className="bg-white p-4 rounded-lg border">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        Medical Information
                      </h5>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Last Visit:</span> {
                          patientData.lastVisit 
                            ? new Date(patientData.lastVisit).toLocaleDateString()
                            : 'N/A'
                        }</p>
                        <p><span className="font-medium">Medical History:</span> {
                          patientData.medicalHistory 
                            ? (patientData.medicalHistory.length > 50 
                                ? patientData.medicalHistory.substring(0, 50) + '...'
                                : patientData.medicalHistory)
                            : 'N/A'
                        }</p>
                      </div>
                    </div>
                  </div>

                  {/* Medical Documents - Updated Format */}
                  {patientData.documents && (
                    <div className="bg-white p-4 rounded-lg border">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        Patient Documents
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {patientData.documents.pdf && (
                          <button
                            onClick={() => handleDocumentView(patientData.documents.pdf.data, 'medical_records.pdf')}
                            className="flex items-center gap-2 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                          >
                            <FileText className="w-5 h-5" />
                            <span>View Medical Records</span>
                          </button>
                        )}
                        {patientData.documents.prescription && (
                          <button
                            onClick={() => handleDocumentView(patientData.documents.prescription.data, patientData.documents.prescription.fileName || 'prescription.pdf')}
                            className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                          >
                            <FileText className="w-5 h-5" />
                            <span>{patientData.documents.prescription.fileName || 'Prescription'}</span>
                          </button>
                        )}
                        {patientData.documents.medicalReport && (
                          <button
                            onClick={() => handleDocumentView(patientData.documents.medicalReport.data, patientData.documents.medicalReport.fileName || 'medical_report.pdf')}
                            className="flex items-center gap-2 p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                          >
                            <FileText className="w-5 h-5" />
                            <span>{patientData.documents.medicalReport.fileName || 'Medical Report'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Additional Patient Record Details */}
                  <PatientRecordDetails patientData={patientData} />

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-4 border-t">
                    <button
                      onClick={handleRefresh}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Refresh
                    </button>
                    <button
                      onClick={() => console.log('View full profile for:', patientData.email)}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm"
                    >
                      <User className="w-4 h-4" />
                      Full Profile
                    </button>
                  </div>
                </div>
              )}

              {/* No Data State */}
              {!patientData && !loading && !error && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Click to load patient records</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExpandablePatientCard;