
import { useState } from "react";
import { supabase } from "../lib/supabase";
import {
    FileUp,
    FileText,
    X,
    LoaderCircle,
    CheckCircle2,
    ExternalLink,
    RefreshCw,
} from "lucide-react";

function DocumentUpload({ onUploadComplete }) {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [uploaded, setUploaded] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        setError("");

        if (!selectedFile) return;

        if (selectedFile.type !== "application/pdf") {
            setError("Please select a PDF file.");
            e.target.value = "";
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setError("File size must be below 10 MB.");
            e.target.value = "";
            return;
        }

        setFile(selectedFile);
        setUploaded(null);
        onUploadComplete(null);
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError("");

        try {
            const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

            const { error: uploadError } = await supabase.storage
                .from("qr-documents")
                .upload(fileName, file, {
                    contentType: "application/pdf",
                    upsert: false,
                });

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from("qr-documents")
                .getPublicUrl(fileName);

            const documentData = {
                name: file.name,
                url: data.publicUrl,
                size: file.size,
            };

            setUploaded(documentData);
            onUploadComplete(documentData);
            setFile(null);

        } catch (err) {
            setError(err.message || "Upload failed. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    const formatSize = (bytes) => {
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    return (
        <div className="document-upload">

            <label className="document-upload-label">
                <FileUp size={18} />
                UPLOAD PDF DOCUMENT
            </label>

            {!uploaded && (
                <>
                    <label className="document-dropzone">
                        <FileText size={32} />

                        <span>Choose your PDF document</span>

                        <small>PDF only · Maximum 10 MB</small>

                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={handleFileChange}
                            hidden
                        />
                    </label>

                    {file && (
                        <div className="document-selected">
                            <FileText size={20} />

                            <span>{file.name}</span>

                            <button
                                type="button"
                                onClick={() => setFile(null)}
                                disabled={uploading}
                            >
                                <X size={17} />
                            </button>
                        </div>
                    )}

                    {error && (
                        <p className="document-error">{error}</p>
                    )}

                    <button
                        type="button"
                        className="document-upload-button"
                        onClick={handleUpload}
                        disabled={!file || uploading}
                    >
                        {uploading ? (
                            <>
                                <LoaderCircle size={17} />
                                Uploading...
                            </>
                        ) : (
                            "Upload Document"
                        )}
                    </button>
                </>
            )}

            {uploaded && (
                <div className="document-success">

                    <div className="document-success-heading">
                        <CheckCircle2 size={22} />
                        <span>DOCUMENT UPLOADED SUCCESSFULLY</span>
                    </div>

                    <div className="document-details">
                        <FileText size={27} />

                        <div className="document-info">
                            <strong>{uploaded.name}</strong>
                            <small>{formatSize(uploaded.size)}</small>
                        </div>
                    </div>

                    <a
                        href={uploaded.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="document-open-link"
                    >
                        <ExternalLink size={16} />
                        Open Document
                    </a>

                    <label className="document-replace-button">
                        <RefreshCw size={15} />
                        Replace Document

                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={handleFileChange}
                            hidden
                        />
                    </label>

                </div>
            )}

        </div>
    );
}

export default DocumentUpload;
