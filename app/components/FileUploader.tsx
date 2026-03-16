import React, {useCallback, useState} from 'react';
import {useDropzone} from 'react-dropzone';
import {formatFileSize} from "~/lib/utils";

interface FileUploaderProps {
    onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({onFileSelect}: FileUploaderProps) => {

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null;
        onFileSelect?.(file);
    }, [onFileSelect]);
    const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
        onDrop,
        multiple: false,
        accept: {'application/pdf': ['.pdf']},
        maxSize: 20 * 1024 * 1024,
    })
    const file = acceptedFiles[0] || null;
    const maxFileSize = 20 * 1024 * 1024;

    return (
        <div className="w-full gradient-border">
            <div {...getRootProps()}>
                <input {...getInputProps()} />
                {/*{*/}
                {/*    isDragActive ?*/}
                {/*        <p>Drop the files here ...</p> :*/}
                {/*        <p>Drag 'n' drop some files here, or click to select files</p>*/}
                {/*}*/}
                <div className="space-y-4 cursor-pointer">

                    {file ? (
                        <div className="uploader-selected-file" onClick={(e) => e.stopPropagation()}>

                            <img src="/images/pdf.png" alt="upload" className="size-10"/>
                            <div className="flex items-center justify-center space-x-4 cursor-pointer">
                                <div>
                                    <p className="text-s font-semibold text-gray-700 truncate max-w-xs">
                                        {file.name}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {formatFileSize(file.size)}
                                    </p>
                                </div>
                            </div>
                            <button className="p-2 cursor-pointer " onClick={
                                (e)=>{onFileSelect?.(null)}
                            }>
                                <img  src="/icons/cross.svg" alt="remove" className="w-4 h-4"/>
                            </button>
                        </div>
                    ) : (
                        <div>
                            <div className="flex items-center justify-center mx-auto w-16 h-16">

                                <img src="/icons/info.svg" alt="upload" className="size-20"/>
                            </div>
                            <p className="text-lg text-gray-500">Click to select files ...</p>
                            or drag & drop file here
                            <p className="text-lg text-gray-500"> PDF (max {formatFileSize(maxFileSize)}</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    )

}
export default FileUploader;