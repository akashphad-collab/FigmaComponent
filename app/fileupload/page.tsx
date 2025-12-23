"use client";

import FileUpload from "@/components/file-upload";
export default function FileUploadSamplesPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10">
      <h1 className="text-2xl font-semibold">ALL File Upload Samples (Figma grid)</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">

        {/* Default */}
        <div>
          <FileUpload label="Default" onChange={(f) => console.log("Default:", f.map(x => x.name))} />
        </div>

        {/* With selected file (demo: initialFiles not possible from disk; left as interactive) */}
        <div>
          <FileUpload label="With selected file" onChange={(f) => console.log("With selected file:", f.map(x => x.name))} />
        </div>

        {/* Disabled */}
        <div>
          <FileUpload label="Disabled" state="disabled" disabledBrowse accept=".png,.jpg" />
        </div>

        {/* Success */}
        <div>
          <FileUpload label="Success" state="success" onChange={(f) => console.log("Success files:", f.map(x => x.name))} />
        </div>

        {/* Error */}
        <div>
          <FileUpload label="Error" state="error" onChange={(f) => console.log("Error attempt:", f.map(x => x.name))} />
        </div>

        {/* Drag-only */}
        <div>
          <FileUpload label="Drag & drop only" boxOnly accept=".png,.jpg,.pdf" />
        </div>

        {/* Multiple files */}
        <div>
          <FileUpload label="Multiple files" multiple onChange={(f) => console.log("Multiple:", f.map(x => x.name))} />
        </div>

        {/* Preview list */}
        <div>
          <FileUpload label="Preview list" multiple showPreview onChange={(f) => console.log("Preview list:", f.map(x => x.name))} />
        </div>

        {/* Browse disabled */}
        <div>
          <FileUpload label="Browse disabled" disabledBrowse state="default" />
        </div>

        {/* Full width (span 2 cols) */}
        <div className="col-span-1 md:col-span-2">
          <FileUpload label="Full width box" fullWidth onChange={(f) => console.log("Full width:", f.map(x => x.name))} />
        </div>

        {/* Compact */}
        <div>
          <FileUpload label="Compact" compact onChange={(f) => console.log("Compact:", f.map(x => x.name))} />
        </div>

        {/* Multiple previews stack */}
        <div>
          <FileUpload label="Multiple previews (stack)" multiple showPreview onChange={(f) => console.log("Stack:", f.map(x => x.name))} />
        </div>

        {/* Image Grid Preview */}
        <div>
          <FileUpload label="Image Grid" accept="image/*" multiple imageGrid onChange={(f) => console.log("Image Grid:", f.map(x => x.name))} />
        </div>

        {/* Images-only */}
        <div>
          <FileUpload label="Images only" acceptOnlyImages multiple imageGrid onChange={(f) => console.log("Images only:", f.map(x => x.name))} />
        </div>

        {/* PDF only */}
        <div>
          <FileUpload label="PDF only" acceptOnlyPdf onChange={(f) => console.log("PDF only:", f.map(x => x.name))} />
        </div>

        {/* Drag-only + grid */}
        <div>
          <FileUpload label="Drag-only + Grid" boxOnly accept="image/*" multiple imageGrid onChange={(f) => console.log("Drag grid:", f.map(x => x.name))} />
        </div>

        {/* Max 3 files (validation demo) */}
        <div>
          <FileUpload
            label="Max 3 files"
            multiple
            maxFiles={3}
            onChange={(f) => {
              console.log("Max3:", f.map(x => x.name));
            }}
          />
        </div>

        {/* Max size 1MB */}
        <div>
          <FileUpload
            label="Max size 1MB"
            multiple
            maxSizeBytes={1 * 1024 * 1024}
            onChange={(f) => {
              console.log("MaxSize:", f.map(x => x.name));
            }}
          />
        </div>

        {/* Avatar upload (round preview) — use imageGrid for thumbnails */}
        <div>
          <FileUpload label="Avatar (image)" acceptOnlyImages maxFiles={1} onChange={(f) => console.log("Avatar:", f.map(x => x.name))} />
        </div>

        {/* Button-only upload (box hidden via CSS mimic) */}
        <div>
          <FileUpload label="Button only" boxOnly disabledBrowse={false} onChange={(f) => console.log("Button only:", f.map(x => x.name))} />
        </div>

        {/* Icon-only / custom: re-use compact */}
        <div>
          <FileUpload label="Icon only" compact onChange={(f) => console.log("Icon only:", f.map(x => x.name))} />
        </div>

      </div>
    </div>
  );
}
