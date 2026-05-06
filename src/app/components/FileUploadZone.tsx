import { motion } from "motion/react";
import { Upload, X, FileText } from "lucide-react";
import { useState } from "react";

interface UploadedFile {
  name: string;
  size: string;
}

export function FileUploadZone() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => ({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
      }));
      setFiles([...files, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <motion.div
        className="relative rounded-2xl overflow-hidden p-6 cursor-pointer border-2 border-dashed transition-all"
        style={{
          borderColor: isDragging ? "#9055A2" : "rgba(144, 85, 162, 0.3)",
          background: isDragging
            ? "rgba(144, 85, 162, 0.1)"
            : "rgba(46, 41, 78, 0.3)",
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <input
          type="file"
          multiple
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center gap-3 pointer-events-none">
          <motion.div
            animate={{
              y: isDragging ? -5 : [0, -8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Upload className="w-8 h-8" style={{ color: "#9055A2" }} />
          </motion.div>
          <div className="text-center">
            <p className="text-sm" style={{ color: "#E8C1C5" }}>
              Arrastra archivos o haz clic para cargar
            </p>
            <p className="text-xs opacity-60 mt-1">
              PDF, DOCX, TXT • Max 10MB
            </p>
          </div>
        </div>
      </motion.div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-3 px-4 py-2 rounded-xl backdrop-blur-sm"
              style={{
                background: "rgba(144, 85, 162, 0.15)",
                border: "1px solid rgba(144, 85, 162, 0.3)",
              }}
            >
              <FileText className="w-4 h-4" style={{ color: "#9055A2" }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate" style={{ color: "#E8C1C5" }}>
                  {file.name}
                </p>
                <p className="text-xs opacity-60">{file.size}</p>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" style={{ color: "#D499B9" }} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
