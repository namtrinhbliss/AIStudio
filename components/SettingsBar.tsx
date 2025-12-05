
import React, { useState, useEffect } from 'react';
import { SettingsIcon, KeyIcon, TrashIcon } from './ui/Icon';

interface SettingsBarProps {
    model: string;
    onModelChange: (model: string) => void;
    customApiKey: string;
    onApiKeyChange: (key: string) => void;
}

export const SettingsBar: React.FC<SettingsBarProps> = ({ model, onModelChange, customApiKey, onApiKeyChange }) => {
    const [isCustomKey, setIsCustomKey] = useState(false);
    const [tempKey, setTempKey] = useState('');

    useEffect(() => {
        if (customApiKey) {
            setIsCustomKey(true);
            setTempKey(customApiKey);
        } else {
            setIsCustomKey(false);
            setTempKey('');
        }
    }, [customApiKey]);

    const handleKeySubmit = () => {
        onApiKeyChange(tempKey);
    };

    const handleClearKey = () => {
        setTempKey('');
        onApiKeyChange('');
        setIsCustomKey(false);
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors duration-300">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-lg">
                <SettingsIcon className="w-6 h-6 text-amber-500" />
                <span>Cấu hình AI</span>
            </div>

            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Công nghệ / Model</label>
                    <select 
                        value={model}
                        onChange={(e) => onModelChange(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm rounded-lg focus:ring-amber-500 focus:border-amber-500 block w-full md:w-64 p-2.5 transition-colors"
                    >
                        <option value="gemini-2.5-flash-image">Gemini 2.5 Flash Image (Nhanh)</option>
                        <option value="gemini-3-pro-image-preview">Gemini 3 Pro (Chất lượng cao)</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Chế độ API</label>
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
                        <button
                            onClick={() => { setIsCustomKey(false); }}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${!isCustomKey ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                        >
                            Server Miễn Phí
                        </button>
                        <button
                            onClick={() => setIsCustomKey(true)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${isCustomKey ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                        >
                            API Riêng
                        </button>
                    </div>
                </div>

                {isCustomKey && (
                     <div className="flex flex-col gap-1 animate-fade-in w-full md:w-auto">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">API Key cá nhân</label>
                        <div className="flex gap-2">
                            <div className="relative w-full md:w-64">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <KeyIcon className="w-4 h-4 text-gray-500" />
                                </div>
                                <input 
                                    type="password" 
                                    value={tempKey}
                                    onChange={(e) => setTempKey(e.target.value)}
                                    onBlur={handleKeySubmit}
                                    onKeyDown={(e) => e.key === 'Enter' && handleKeySubmit()}
                                    className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-amber-500 focus:border-amber-500 block w-full pl-10 p-2.5 transition-colors"
                                    placeholder="Nhập API Key Google AI Studio..."
                                />
                            </div>
                            <button 
                                onClick={handleClearKey}
                                className="p-2.5 text-gray-500 dark:text-gray-400 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors"
                                title="Xóa API Key"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                     </div>
                )}
            </div>
        </div>
    );
};
