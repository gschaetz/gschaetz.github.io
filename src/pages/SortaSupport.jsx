import { motion } from 'framer-motion';

const SortaSupport = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-8">
            Support - Sorta: File Organizer
          </h1>

          <div className="prose prose-invert prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Contact</h2>
              <p className="text-gray-300">
                Questions, problems or ideas for Sorta? Email{' '}
                <a
                  href="mailto:apps@schaetzkc.com"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  apps@schaetzkc.com
                </a>. Include your iPhone model and iOS version, and what you were doing when it happened.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Common Questions</h2>
              <h3 className="text-xl font-bold text-white mb-2">Does Sorta delete my files?</h3>
              <p className="text-gray-300 mb-4">
                No. Sorta only renames and moves files, and only after you approve a preview. Files you flag as "Maybe junk" are moved into a folder called Maybe junk. You can delete them yourself in the Files app.
              </p>
              <h3 className="text-xl font-bold text-white mb-2">How do I undo a change?</h3>
              <p className="text-gray-300 mb-4">
                Open History and choose the batch you want to reverse, then tap Undo. Sorta puts each file back where it was.
              </p>
              <h3 className="text-xl font-bold text-white mb-2">Why does Sorta ask for a folder?</h3>
              <p className="text-gray-300 mb-4">
                iOS only lets an app see folders you choose. Sorta can read and move files only inside the folders you pick, and you can remove one at any time.
              </p>
              <h3 className="text-xl font-bold text-white mb-2">Some files say "Not on this device".</h3>
              <p className="text-gray-300 mb-4">
                Those files are stored only in iCloud. Moving a file aside keeps its name, so it needs no download. Renaming or filing by content needs the file on your device, and Sorta asks before it downloads anything.
              </p>
              <h3 className="text-xl font-bold text-white mb-2">Does Sorta send my files anywhere?</h3>
              <p className="text-gray-300 mb-4">
                No. Everything runs on your device. See the privacy policy for details.
              </p>

            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SortaSupport;
