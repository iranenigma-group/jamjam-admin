/* eslint-disable consistent-return */

import { formatBytes } from 'src/utils/helper';
import { formatTime } from 'src/utils/format-time';

import { useUpload } from 'src/contexts/uploadContext';
import { uploadFileApi } from 'src/services/fileManager';

import { toast } from 'src/components/snackbar';


export const useFileUploader = () => {
    const { setUploading, setProgress } = useUpload();

    const uploadFile = async (file, callback = () => null) => {
        const formData = new FormData();
        formData.append('file', file);

        const startTime = Date.now();

        const toastId = toast.loading(`${file.name} - آپلود`, {
            position: 'bottom-left',
        });


        try {
            setUploading(true);

            const response = await uploadFileApi(formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const loaded = progressEvent.loaded || 0;
                    const total = progressEvent.total || file.size;
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);

                    const elapsed = (Date.now() - startTime) / 1000; // seconds
                    const speed = loaded / elapsed; // bytes/sec
                    const speedLabel = `${formatBytes(speed)}/s`;


                    const remainingBytes = total - loaded;
                    const remainingTime = remainingBytes / speed;

                    const remainingLabel = formatTime(remainingTime);

                    toast.message(`${file.name}`, {
                        id: toastId,
                        description: `${formatBytes(loaded)} از ${formatBytes(total)} (${percent}%)\n⏳ زمان باقیمانده: ${remainingLabel} \n 🚀 سرعت: ${speedLabel}`,
                        style: { whiteSpace: 'pre-line' },
                        progress: percent / 100,
                        className: "upload-sonner-toast",
                        position: 'bottom-left',
                        closeButton: false,
                    });
                    setProgress(percent);
                },
            });
            callback?.();
            toast.success(`${file.name} آپلود شد!`, {
                id: toastId,
            });
            return response.data;

        } catch (err) {
            toast.error(`خطا در آپلود ${file.name}`, {
                id: toastId,
            });
            console.error('Upload failed', err);
        } finally {
            setUploading(false);
            setProgress(0);
        }
    };

    return uploadFile;
};
