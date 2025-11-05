'use client';

import React from 'react';

export default function ClaudeInterface() {
  return (
    <div className="flex min-h-screen bg-white text-black">


      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 py-12 relative">

        {/* Title Section */}
        <div className="flex flex-col items-center mb-8">
        
          <h1 className="text-4xl md:text-5xl font-serif text-black mb-2">
            Coffee and Claude time?
          </h1>
        </div>

        {/* Input Field */}
        <div className="w-full max-w-3xl mb-6">
          <div className="relative bg-gray-50 rounded-2xl border border-gray-200 p-4 min-h-[120px] flex flex-col">
            <textarea
              placeholder="How can I help you today?"
              className="flex-1 bg-transparent border-none outline-none resize-none text-black placeholder-gray-400 text-lg"
              rows={3}
            />
            
            {/* Bottom Icons and Controls */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
              {/* Left Icons */}
              <div className="flex items-center space-x-3">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6"/>
                    <line x1="8" y1="12" x2="21" y2="12"/>
                    <line x1="8" y1="18" x2="21" y2="18"/>
                    <line x1="3" y1="6" x2="3.01" y2="6"/>
                    <line x1="3" y1="12" x2="3.01" y2="12"/>
                    <line x1="3" y1="18" x2="3.01" y2="18"/>
                  </svg>
                </button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </button>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-3">
                <button className="flex items-center space-x-1 px-3 py-1.5 hover:bg-gray-200 rounded-lg transition-colors text-sm text-black">
                  <span>Sonnet 4.5</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <button className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestion Buttons */}
        <div className="w-full max-w-3xl flex flex-wrap justify-center gap-3">
          <button className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center space-x-2 text-black">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19l7-7 3 3-7 7-3-3z"/>
              <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
              <path d="M2 2l7.586 7.586"/>
              <circle cx="11" cy="11" r="2"/>
            </svg>
            <span className="text-sm font-medium">Write</span>
          </button>

          <button className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center space-x-2 text-black">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10v6M2 10l10-8 10 8M2 10v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6"/>
              <path d="M6 16l6-4 6 4"/>
            </svg>
            <span className="text-sm font-medium">Learn</span>
          </button>

          <button className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center space-x-2 text-black">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="16 18 22 12 16 6"/>
              <polyline points="8 6 2 12 8 18"/>
            </svg>
            <span className="text-sm font-medium">&lt;/&gt; Code</span>
          </button>

          <button className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center space-x-2 text-black">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
            <span className="text-sm font-medium">Life stuff</span>
          </button>

          <button className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors flex items-center space-x-2 text-black">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            <span className="text-sm font-medium">Claude's choice</span>
          </button>
        </div>

        {/* Right Sidebar - Profile Icon */}
        <div className="absolute top-8 right-8">
          <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
}

