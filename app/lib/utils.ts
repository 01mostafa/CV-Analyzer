/**
 * تحويل الحجم من بايت إلى صيغة مقروءة (KB, MB, GB, TB)
 */
export const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

    // حساب "الأس" أو الوحدة المناسبة بناءً على اللوغاريتم
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    // إرجاع الرقم مقرباً لخانة عشرية واحدة مع الوحدة
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export const generateUUID=()=> crypto.randomUUID();