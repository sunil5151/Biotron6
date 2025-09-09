import React, { useState } from 'react';
import { 
  User, 
  Phone, 
  MapPin, 
  FileText, 
  Eye, 
  Download,
  Heart,
  Shield,
  Calendar,
  AlertCircle,
  Mail,
  Home
} from 'lucide-react';

const PatientRecordDetails = ({ patient }) => {
  const [activeTab, setActiveTab] = useState('basic');

    if (!patient) {
    return (
      <div className="p-4 text-gray-500 italic">
        Loading patient details...
      </div>
    );
  }

  // Tab configuration
  const tabs = [
    { key: 'basic', label: 'Basic Info', icon: User },
    { key: 'medical', label: 'Medical History', icon: Heart },
    { key: 'documents', label: 'Documents', icon: FileText },
    { key: 'contact', label: 'Contact & Address', icon: Phone }
  ];

  // Helper function to safely display data
  const displayValue = (value, fallback = 'Not provided') => {
    return value && value !== '' ? value : fallback;
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Not provided';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return 'Invalid date';
    }
  };

  // Document viewer helper
  const handleDocumentView = (documentUrl, documentName) => {
    if (documentUrl) {
      window.open(documentUrl, '_blank');
    } else {
      alert(`Unable to open ${documentName}. Document URL not available.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Patient Summary Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-gray-900">{displayValue(patient.name)}</h4>
            <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
              <span>Age: {displayValue(patient.age)}</span>
              <span>•</span>
              <span>Gender: {displayValue(patient.gender)}</span>
              {patient.bloodGroup && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                    {patient.bloodGroup}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-1 p-1 bg-gray-100 rounded-lg">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 min-h-[300px]">
        {/* Basic Information Tab */}
        {activeTab === 'basic' && (
          <div className="space-y-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Full Name</p>
                    <p className="text-gray-900">{displayValue(patient.name)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Age</p>
                    <p className="text-gray-900">{displayValue(patient.age)} years old</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Gender</p>
                    <p className="text-gray-900 capitalize">{displayValue(patient.gender)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Blood Group</p>
                    <p className="text-gray-900">{displayValue(patient.bloodGroup)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <p className="text-gray-900">{displayValue(patient.email)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Registration Date</p>
                    <p className="text-gray-900">{formatDate(patient.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Medical History Tab */}
        {activeTab === 'medical' && (
          <div className="space-y-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">Medical History</h5>
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div className="flex-1">
                    <h6 className="font-medium text-yellow-800">Allergies</h6>
                    <p className="text-yellow-700 mt-1">{displayValue(patient.allergies)}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h6 className="font-medium text-gray-700 mb-2">Vaccination History</h6>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {displayValue(patient.vaccinationHistory)}
                    </p>
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-700 mb-2">Medical Conditions</h6>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {displayValue(patient.medicalConditions)}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h6 className="font-medium text-gray-700 mb-2">Current Medications</h6>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">
                      {displayValue(patient.currentMedications)}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h6 className="font-medium text-gray-700">Insurance Policy</h6>
                      <p className="text-gray-900 mt-1">{displayValue(patient.healthInsurancePolicy)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">Medical Documents</h5>
            <div className="space-y-4">
              {/* Main PDF Document */}
              {patient.documents?.pdf && (
                <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-blue-600" />
                    <div>
                      <h6 className="font-medium text-gray-900">Complete Medical Records</h6>
                      <p className="text-sm text-gray-600">PDF Document</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDocumentView(patient.documents.pdf.url, 'Medical Records')}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </div>
                </div>
              )}

              {/* Prescription Documents */}
              {patient.documents?.prescription && (
                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-green-600" />
                    <div>
                      <h6 className="font-medium text-gray-900">Prescription</h6>
                      <p className="text-sm text-gray-600">{patient.documents.prescription.fileName || 'Prescription Document'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDocumentView(patient.documents.prescription.url, 'Prescription')}
                      className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </div>
                </div>
              )}

              {/* Medical Reports */}
              {patient.documents?.medicalReport && (
                <div className="flex items-center justify-between p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-purple-600" />
                    <div>
                      <h6 className="font-medium text-gray-900">Medical Report</h6>
                      <p className="text-sm text-gray-600">{patient.documents.medicalReport.fileName || 'Medical Report Document'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDocumentView(patient.documents.medicalReport.url, 'Medical Report')}
                      className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </div>
                </div>
              )}

              {/* Insurance Documents */}
              {patient.documents?.insurance && (
                <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-orange-600" />
                    <div>
                      <h6 className="font-medium text-gray-900">Insurance Policy</h6>
                      <p className="text-sm text-gray-600">{patient.documents.insurance.fileName || 'Insurance Document'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDocumentView(patient.documents.insurance.url, 'Insurance Policy')}
                      className="flex items-center gap-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </div>
                </div>
              )}

              {/* No Documents Message */}
              {(!patient.documents?.pdf && 
                !patient.documents?.prescription && 
                !patient.documents?.medicalReport && 
                !patient.documents?.insurance) && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No documents available</p>
                  <p className="text-sm text-gray-400 mt-1">Documents will appear here once uploaded by the patient</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contact & Address Tab */}
        {activeTab === 'contact' && (
          <div className="space-y-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Details */}
              <div className="space-y-4">
                <h6 className="font-medium text-gray-700 border-b pb-2">Contact Details</h6>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Email Address</p>
                      <a href={`mailto:${patient.email}`} className="text-blue-600 hover:text-blue-700">
                        {displayValue(patient.email)}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Phone Number</p>
                      <a href={`tel:${patient.phone}`} className="text-blue-600 hover:text-blue-700">
                        {displayValue(patient.phone)}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Emergency Contact</p>
                      <p className="text-gray-900">{displayValue(patient.emergencyContact)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <h6 className="font-medium text-gray-700 border-b pb-2">Address Information</h6>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Home className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-700">Residential Address</p>
                      <div className="text-gray-900 mt-1 space-y-1">
                        <p>{displayValue(patient.city)}</p>
                        <p>{displayValue(patient.state)}</p>
                        <p>{displayValue(patient.country)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Location</p>
                      <p className="text-gray-900">
                        {patient.city && patient.state 
                          ? `${patient.city}, ${patient.state}`
                          : displayValue(patient.city || patient.state)
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientRecordDetails;