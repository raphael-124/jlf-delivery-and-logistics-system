import React, { useState } from 'react';

const SLIDES = [
  {
    id: 1,
    title: 'Order Anything',
    description: 'From hot local meals to essential parcels, we deliver across the city with lightning speed.',
    icon: 'package_2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVytJLfFYUwpxERVX096FWKnckVLDKYQHXqc4TgtzmgXpliGLqcLPGb_uCa5S_noM2uz9LdNV0lYEOe4TIJ5Nq22UXwurHHCFqa-xYeo21UTRXdItnFCyFRC-Fzo_BDJaRqR8kled_PN72A3DLaS8nmRzLn6v45r93qvMCgYv9FXruoycTpGv-Zx2TKG8VKBpfjCwFehV8tzETAcTF2fHmgpg5U4D9rZTZHLc72zYjILA4im44RGoQGy160_0UXFoYum21UyyqDZWS'
  },
  {
    id: 2,
    title: 'Live Route Tracking',
    description: "Follow your courier's journey on a live interactive map from order dispatch to your door.",
    icon: 'local_shipping',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLG9-OrvYHTO59cUmpNOftV9k7V3DS0BmczTT9OL8eEyP-4r_mFWuiDMSf5Jw7m61HVn1njzHPkKDeKy7cChLShK_twi73OIXvQqi3E-GcDQjATgqtVD7-D5Ex0hbT2nsfi2NxWnX22eHoetT03WF7Y0aoHt5YIPm54lrxDfqTBCjvw3cFOGE3_hpWo0cMkP6qWdZDn828Pnrbd4qkS-6s-JfY8ncLfIWLVaghkOFnJRVviYaVmC4kaSgZWZDg5YNQvrynbtqq28U5'
  },
  {
    id: 3,
    title: 'Secure Local Payments',
    description: 'Load your digital wallet instantly or add credit/debit cards for seamless transactions.',
    icon: 'account_balance_wallet',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFpBaZL_Ovxs9su9TNOIrQOmTT6ejeYr6zyjP5YPZP6UnUGI9PPrMrCc04SAtiqyfdgu51RiUI6zbpTrFquX2Jg5NXZAbO7fQvDhbSPWGML-aiiDp1q7xEFP9KLfKFwhlo2IiW-tusAkMvHUR3D-y_6-qK0kI4yxZwpTxFrNmB5EswH3r-xxF8KzHnRrlznhDD2Zzu0rz9WKHhTB5BM2kEy6KoKV0AfwOJVVn4T58GNpWdoMpyfbOysVAujZouh_tgtQC5FCzYssG'
  }
];

function Onboarding({ onFinish, initialSlide = 0 }) {
  const [currentSlide, setCurrentSlide] = useState(initialSlide);

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onFinish();
    }
  };

  const handleSkip = () => {
    onFinish();
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-between overflow-hidden w-full">
      {/* Header / Navigation Area */}
      <header className="w-full flex justify-between items-center px-8 pt-8 z-20">
        {currentSlide > 0 ? (
          <button
            onClick={() => setCurrentSlide(currentSlide - 1)}
            className="text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-200 cursor-pointer flex items-center justify-center w-10 h-10 rounded-xl bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-lg font-bold">arrow_back</span>
          </button>
        ) : (
          <div className="w-10 h-10" />
        )}

        {currentSlide < SLIDES.length - 1 ? (
          <button
            onClick={handleSkip}
            className="text-on-surface-variant font-body font-semibold text-lg hover:opacity-80 transition-opacity cursor-pointer"
          >
            Skip
          </button>
        ) : (
          <div className="h-10" />
        )}
      </header>

      {/* Main Content Canvas (Asymmetric Layout) */}
      <main className="relative w-full max-w-md flex-grow flex flex-col items-center justify-center px-8">
        {/* Background Architectural Shape (Tonal Transition) */}
        <div className="absolute -top-12 -right-20 w-80 h-80 bg-surface-container-high rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-20 -left-20 w-64 h-64 bg-primary-container/5 rounded-full blur-2xl pointer-events-none"></div>

        {/* Illustration Area */}
        <div className="relative w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[360px] aspect-square mb-6 sm:mb-12 group mx-auto">
          {/* Asymmetric Image Mask */}
          <div className="w-full h-full rounded-[3rem] overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-700 bg-surface-container shadow-[0_12px_24px_rgba(26,60,107,0.08)]">
            <img
              className="w-full h-full object-cover"
              alt={activeSlide.title}
              src={activeSlide.image}
            />
          </div>
          {/* Floating Decorative Element */}
          <div className="absolute -bottom-6 -right-4 bg-secondary-container p-4 rounded-xl shadow-lg transform rotate-3 transition-transform duration-500 hover:rotate-6">
            <span
              className="material-symbols-outlined text-on-secondary-container text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {activeSlide.icon}
            </span>
          </div>
        </div>

        {/* Typography Cluster */}
        <div className="w-full text-center space-y-4 relative z-10 transition-all duration-300">
          <h1 className="text-4xl font-extrabold text-primary leading-tight tracking-tight font-headline">
            {activeSlide.title}
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed px-4 font-body">
            {activeSlide.description}
          </p>
        </div>
      </main>

      {/* Navigation & Action Footer */}
      <footer className="w-full max-w-md px-8 pb-12 flex flex-col items-center">
        {/* Progress Dots (The Pulse) */}
        <div className="flex space-x-3 mb-10">
          {SLIDES.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-secondary-container'
                  : 'w-2 bg-surface-container-highest'
              }`}
            />
          ))}
        </div>

        {/* Primary CTA */}
        <button
          onClick={handleNext}
          className="w-full h-[56px] bg-secondary-container text-on-secondary-container rounded-xl font-headline font-bold text-lg flex items-center justify-center gap-3 shadow-[0_8px_16px_rgba(252,130,12,0.2)] active:scale-95 transition-transform cursor-pointer"
        >
          {currentSlide === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>

        {/* Secondary Login Hint */}
        <p className="mt-6 text-on-surface-variant font-body">
          Already have an account?{' '}
          <button
            onClick={handleSkip}
            className="text-primary font-bold hover:underline cursor-pointer"
          >
            Log In
          </button>
        </p>
      </footer>

      {/* Decorative Corner Element */}
      <div className="fixed bottom-0 right-0 w-24 h-24 bg-primary-container rounded-tl-[4rem] opacity-5 -z-10"></div>
    </div>
  );
}

export default Onboarding;
