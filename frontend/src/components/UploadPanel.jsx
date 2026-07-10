import {
  UploadCloud,
  FileText,
  CheckCircle2,
  FolderOpen,
} from "lucide-react";

export default function UploadPanel() {
  return (
    <section className="rounded-[22px] border border-[#E8ECF3] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,.05)]">

      {/* Header */}

      <div>

        <h2 className="text-[20px] font-bold text-[#111827]">
          Upload Documents
        </h2>

        <p className="mt-1 text-[13px] text-gray-500">
          Drag & drop PDFs or browse your files
        </p>

      </div>

      {/* Upload Box */}

      <div className="mt-5 rounded-3xl border-2 border-dashed border-red-200 bg-gradient-to-b from-[#FFF9FA] to-[#FFF4F5] p-8 text-center transition hover:border-red-400">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">

          <UploadCloud
            size={38}
            className="text-[#FF3045]"
          />

        </div>

        <h3 className="mt-5 text-[17px] font-bold text-[#111827]">
          Drop Files Here
        </h3>

        <p className="mt-2 text-[13px] leading-6 text-gray-500">
          Supports PDF, DOCX, TXT
          <br />
          Maximum file size 50 MB
        </p>

        <button className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#FF3045] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#E6283B] hover:shadow-[0_12px_25px_rgba(255,48,69,.25)]">

          <FolderOpen size={18} />

          Browse Files

        </button>

      </div>

      {/* Uploaded File */}

      <div className="mt-6 rounded-2xl border border-[#EEF2F7] bg-[#FAFBFD] p-4">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">

            <FileText size={20} />

          </div>

          <div className="flex-1">

            <h4 className="truncate text-[14px] font-semibold text-[#111827]">
              Machine Learning Notes.pdf
            </h4>

            <p className="text-xs text-gray-500">
              12.8 MB
            </p>

          </div>

          <CheckCircle2
            size={20}
            className="text-green-500"
          />

        </div>

        {/* Progress */}

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200">

          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#FF5A5F] to-[#FF3045]"></div>

        </div>

        <div className="mt-2 flex justify-between text-xs text-gray-500">

          <span>Uploading...</span>

          <span>68%</span>

        </div>

      </div>

    </section>
  );
}