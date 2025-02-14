
import { Button } from "@/components/ui/button";
import { Upload, FileType, Shield } from "lucide-react";

const DataUpload = () => {
  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-bold mb-4">Data Upload</h1>
        <p className="text-muted-foreground">
          Upload vulnerability assessment and pentest data for AI processing
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Drop your files here</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Support for .xml, .json, .csv, and .pdf files
          </p>
          <Button>
            <FileType className="h-4 w-4 mr-2" />
            Select Files
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataUpload;
