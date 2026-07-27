import * as Dialog from "@radix-ui/react-dialog";
import { ArrowSquareOut, DownloadSimple, X } from "@phosphor-icons/react";
import { RESUME_URL } from "../data/portfolio";

const FILENAME = RESUME_URL.split("/").pop();

// Controlled resume viewer. Renders the PDF inline via <object> so browsers that
// can't display PDFs fall through to the child markup instead of a blank frame.
export const ResumeModal = ({ open, onOpenChange }) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[100] bg-obsidian/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

      <Dialog.Content
        data-testid="resume-modal"
        data-lenis-prevent
        className="fixed left-1/2 top-1/2 z-[100] flex h-[min(88vh,900px)] w-[min(1000px,94vw)] -translate-x-1/2 -translate-y-1/2 flex-col border border-white/15 bg-obsidian focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
      >
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-white/12 px-4 py-3 sm:px-5">
          <Dialog.Title className="font-mono text-xs uppercase tracking-[0.25em] text-signal">
            // Resume
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Preview of Ikjot Singh&apos;s resume. Download it or open it in a new tab.
          </Dialog.Description>
          <span className="hidden flex-1 truncate font-mono text-[10px] uppercase tracking-[0.15em] text-white/35 sm:block">
            {FILENAME}
          </span>

          <div className="ml-auto flex items-center gap-2 sm:ml-0">
            <a
              href={RESUME_URL}
              download={FILENAME}
              data-testid="modal-resume-download"
              className="inline-flex items-center gap-2 border border-white/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-signal hover:text-obsidian sm:text-xs"
            >
              <DownloadSimple size={14} weight="bold" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in new tab"
              aria-label="Open resume in new tab"
              data-testid="modal-resume-newtab"
              className="inline-flex items-center border border-white/25 p-2 transition-colors duration-200 hover:bg-signal hover:text-obsidian"
            >
              <ArrowSquareOut size={14} weight="bold" />
            </a>
            <Dialog.Close
              aria-label="Close resume"
              data-testid="modal-resume-close"
              className="inline-flex items-center border border-white/25 p-2 transition-colors duration-200 hover:bg-signal hover:text-obsidian"
            >
              <X size={14} weight="bold" />
            </Dialog.Close>
          </div>
        </div>

        {/* Document */}
        <div className="min-h-0 flex-1 bg-white/[0.03]">
          <object
            data={RESUME_URL}
            type="application/pdf"
            title="Ikjot Singh resume"
            className="h-full w-full"
          >
            {/* Shown only when the browser can't render the PDF inline (common on mobile) */}
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="max-w-sm font-body text-sm leading-relaxed text-white/60">
                Your browser can&apos;t display PDFs inline. Download the file or open it in a
                new tab instead.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={RESUME_URL}
                  download={FILENAME}
                  className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-obsidian transition-colors duration-200 hover:bg-signal"
                >
                  <DownloadSimple size={15} weight="bold" /> Download
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-white/5"
                >
                  <ArrowSquareOut size={15} weight="bold" /> Open in new tab
                </a>
              </div>
            </div>
          </object>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
