import React, { useState } from 'react';

function DriverDocuments({ role, onDocumentsSubmitted, onBack }) {
  const [documents, setDocuments] = useState({
    license: {
      name: role === 'rider' ? "Rider's Permit / License" : "Driver's License",
      status: 'Upload Required',
      desc: role === 'rider' ? 'Class A Okada Permit' : 'Class A - Commercial',
      expires: 'Oct 24, 2026',
      img: null
    },
    insurance: {
      name: role === 'rider' ? 'Motorcycle Insurance' : 'Vehicle Insurance',
      status: 'Upload Required',
      desc: 'Comprehensive Policy',
      expires: 'Jan 12, 2027',
      img: null
    },
    registration: {
      name: role === 'rider' ? 'Road Worthiness / Okada Permit' : 'Vehicle Registration',
      status: 'Upload Required',
      desc: role === 'rider' ? 'Osun State Hackney Permit' : 'Commercial Permit',
      expires: 'Mar 05, 2027',
      img: null
    },
    health: {
      name: 'Health Clearance',
      status: 'Upload Required',
      desc: 'Annual Fitness Cert',
      expires: 'Dec 18, 2026',
      img: null
    }
  });

  const [activeUploadKey, setActiveUploadKey] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  const startUpload = (key) => {
    setActiveUploadKey(key);
    setShowCamera(true);
  };

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setDocuments(prev => ({
        ...prev,
        [activeUploadKey]: {
          ...prev[activeUploadKey],
          status: 'Under Review',
          img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiplAepkpdwBTABe3fjfBq-fgW_mGYYasFMVc-KFOEX5yr70RAQXJmB-kLEKAz4nOp2PyZP9jm0U8J47EW3PrnGKekyEjqPP-uv9NR_q4YnDIu1BRvrWCkcyUXI8sUOVUZQNThADoPuF4tUqFYWRyk7_VjUZ-spyWSXca3mJRky8hGP-hh53lGBpie--vp2_7BipNW3-QQ0OzRuLYweHDtLJGKwrKVSAP08nQXFKRUyjNomNKObCERMQ9ConDtGk8MrB49TYWhvj5s'
        }
      }));
      setIsCapturing(false);
      setShowCamera(false);
      setActiveUploadKey(null);
    }, 1500);
  };

  const allSubmitted = Object.values(documents).every(doc => doc.status === 'Under Review' || doc.status === 'Valid');

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col w-full relative">
      {/* Top Header */}
      <header className="bg-primary-container flex justify-between items-center px-6 py-4 w-full z-50 shadow-md">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-on-primary active:scale-95 transition-transform cursor-pointer flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline text-xl font-black text-secondary-container tracking-tight">JIT Delivery</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/10 rounded-full">
          <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
          <span className="font-label text-xs font-medium text-on-primary-container tracking-wider">DOCUMENTS SETUP</span>
        </div>
      </header>

      <main className="pt-8 pb-32 px-6 max-w-lg mx-auto flex-grow w-full">
        {/* Title */}
        <section className="mb-6">
          <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight mb-2">My Documents</h2>
          <p className="text-on-surface-variant font-body text-sm">
            Please upload clear pictures of your compliance certificates to verify your account.
          </p>
        </section>

        {/* Expiring / Upload Banner */}
        <div className="mb-8 relative overflow-hidden bg-secondary-container p-4 rounded-xl shadow-lg flex items-center gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-on-secondary-container/10 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
              info
            </span>
          </div>
          <div className="flex-1 text-on-secondary-container">
            <p className="font-headline font-bold text-sm">Verification Required</p>
            <p className="text-xs opacity-90">Upload all 4 certificates to start receiving delivery bookings.</p>
          </div>
        </div>

        {/* Bento Grid checklist */}
        <div className="space-y-4">
          {Object.entries(documents).map(([key, doc]) => (
            <div
              key={key}
              className="bg-surface-container-lowest rounded-xl p-4 flex flex-col gap-4 shadow-sm border border-outline-variant/10"
            >
              <div className="flex gap-4 items-center">
                <div className="w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-surface-container-high relative">
                  {doc.img ? (
                    <img alt={doc.name} className="w-full h-full object-cover" src={doc.img} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-outline bg-surface-container">
                      <span className="material-symbols-outlined text-2xl">description</span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${
                        doc.status === 'Valid'
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                          : doc.status === 'Under Review'
                          ? 'bg-secondary-container/15 text-secondary-container'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {doc.status}
                    </span>
                  </div>
                  <h3 className="font-headline font-bold text-primary text-base">{doc.name}</h3>
                  <p className="text-on-surface-variant text-xs">{doc.desc}</p>
                </div>
              </div>

              {doc.status === 'Upload Required' ? (
                <button
                  type="button"
                  onClick={() => startUpload(key)}
                  className="w-full h-12 bg-secondary-container text-on-secondary-container font-bold rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">upload_file</span>
                  Upload Certificate
                </button>
              ) : (
                <div className="w-full h-12 bg-surface-container text-outline font-bold rounded-xl flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">schedule</span>
                  Under Review
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Action Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface-container-lowest p-6 shadow-[0_-8px_20px_rgba(26,60,107,0.1)] z-40">
        <button
          onClick={onDocumentsSubmitted}
          disabled={!allSubmitted}
          className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-lg rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Submit For Approval
          <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>
      </footer>

      {/* Camera Simulation Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex flex-col justify-between p-6">
          <div className="flex justify-between items-center text-white">
            <h3 className="font-headline font-bold text-lg">Scan {documents[activeUploadKey]?.name}</h3>
            <button
              onClick={() => setShowCamera(false)}
              className="text-white hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-center w-10 h-10 rounded-full bg-white/10"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Camera Frame */}
          <div className="relative flex-grow my-8 border-2 border-dashed border-white/40 rounded-3xl overflow-hidden flex flex-col items-center justify-center">
            {isCapturing ? (
              <div className="flex flex-col items-center gap-4 text-white">
                <div className="w-12 h-12 border-4 border-secondary-container border-t-transparent rounded-full animate-spin"></div>
                <p className="font-body font-semibold animate-pulse">Processing upload...</p>
              </div>
            ) : (
              <>
                <div className="absolute inset-4 border border-secondary-container/60 rounded-2xl pointer-events-none"></div>
                <span className="material-symbols-outlined text-white/20 text-8xl pointer-events-none">
                  photo_camera
                </span>
                <p className="text-white/60 text-center font-body text-xs mt-4 px-8">
                  Fit the complete document page within the green scanner guide border.
                </p>
              </>
            )}
          </div>

          {/* Trigger Capture */}
          <div className="flex justify-center pb-6">
            <button
              onClick={handleCapture}
              disabled={isCapturing}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined text-4xl">photo_camera</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DriverDocuments;
