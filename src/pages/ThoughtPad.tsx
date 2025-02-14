
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Save, Download, Upload } from "lucide-react";

const ThoughtPad = () => {
  const [content, setContent] = useState("");

  return (
    <div className="min-h-screen p-6 bg-background">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-bold mb-4">Thought Pad</h1>
        <p className="text-muted-foreground">
          Write and collaborate on security reports with AI assistance
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto grid gap-6">
        {/* Editor Section */}
        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="default" size="sm">
                <Brain className="h-4 w-4 mr-2" />
                AI Assist
              </Button>
            </div>
          </div>
          
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your security report..."
            className="min-h-[600px] p-4 font-mono text-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default ThoughtPad;
