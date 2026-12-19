import { motion } from 'motion/react';
import { Download, ExternalLink, FileText } from 'lucide-react';

const CV_PATH = '/assets/CV_DaltonKhatri.pdf';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function CV() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Header + actions */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-extrabold text-on-surface mb-4 font-headline tracking-tight">
            Curriculum <span className="text-primary">Vitae</span>
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            My latest CV, right here. Read it in the page or take a copy with you.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={CV_PATH}
            download="CV_DaltonKhatri.pdf"
            className="bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(102,232,192,0.3)] transition-all hover:scale-[1.02] active:scale-95"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a
            href={CV_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-high text-on-surface px-6 py-3.5 rounded-xl font-bold border border-outline-variant hover:border-primary hover:text-primary transition-all flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Open in New Tab
          </a>
        </div>
      </motion.div>

      {/* PDF viewer */}
      <motion.div
        variants={item}
        className="relative rounded-[2rem] overflow-hidden border border-outline-variant bg-surface-low"
      >
        <object
          data={`${CV_PATH}#view=FitH`}
          type="application/pdf"
          className="w-full h-[80vh] min-h-[560px] block"
          aria-label="Dalton Khatri CV"
        >
          {/* Fallback for browsers that can't show a PDF inline (most phones) */}
          <div className="h-[50vh] min-h-[320px] flex flex-col items-center justify-center text-center gap-5 px-8">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <p className="text-on-surface-variant max-w-sm leading-relaxed">
              Your browser can't show the CV inside the page. Open it in a new tab or download it instead.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold hover:scale-[1.02] transition-transform"
              >
                Open CV
              </a>
              <a
                href={CV_PATH}
                download="CV_DaltonKhatri.pdf"
                className="bg-surface-high text-on-surface px-6 py-3 rounded-xl font-bold border border-outline-variant hover:border-primary hover:text-primary transition-all"
              >
                Download
              </a>
            </div>
          </div>
        </object>
      </motion.div>
    </motion.div>
  );
}
