import { useMemo, useState, useEffect, useContext, createContext } from 'react';

const UploadContext = createContext();

export const UploadProvider = ({ children }) => {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleBeforeUnload = (e) => {
            if (uploading) {
                e.preventDefault();
                e.returnValue = ''; // for Chrome
            }
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [uploading]);

    const value = useMemo(() => ({
        uploading,
        setUploading,
        progress,
        setProgress,
    }), [uploading, progress]);

    return (
        <UploadContext.Provider value={value}>
            {children}
        </UploadContext.Provider>
    );
};

export const useUpload = () => useContext(UploadContext);