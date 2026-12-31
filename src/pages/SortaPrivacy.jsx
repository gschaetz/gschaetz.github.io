import { motion } from 'framer-motion';

const SortaPrivacy = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-8">
            Privacy Policy - Sorta: File Organizer
          </h1>

          <div className="prose prose-invert prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">About this policy</h2>
              <p className="text-gray-300 mb-4">
                This privacy policy applies to Sorta: File Organizer (the "Application") for iPhone and iPad, created by SchaetzKC LLC (the "Service Provider"). The short version: Sorta works entirely on your device and sends nothing to the Service Provider or to anyone else.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Information We Collect</h2>
              <p className="text-gray-300 mb-4">
                The Service Provider does not collect any information through the Application. There is no account, no sign-in, no analytics, no advertising, no tracking and no server.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">How Sorta Uses Your Files</h2>
              <p className="text-gray-300 mb-4">
                Sorta reads the names, dates and, for some file types, the contents of files in folders that you choose, so it can suggest better names and folders. All of this happens on your device. The suggestions are made by Apple's on-device language model and Apple's on-device text recognition, and no file name, file content or suggestion leaves your device.
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-4 ml-4">
                <li>Sorta changes a file only after you review a preview and approve it.</li>
                <li>Every change is recorded in History and can be undone.</li>
                <li>Sorta never deletes files. Files marked as "Maybe junk" are only moved to a folder, and you decide in the Files app whether to delete them.</li>
                <li>You can remove Sorta's access to a folder at any time in the app.</li>
              </ul>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Cloud Storage</h2>
              <p className="text-gray-300 mb-4">
                If a folder you choose is in iCloud Drive or another storage provider in the Files app, that provider's own service stores and syncs the files, under its own privacy policy. Sorta does not send your files to any service itself.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Third Party Services</h2>
              <p className="text-gray-300 mb-4">
                The Application does not include any third-party analytics, advertising or tracking software.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Opt-Out Rights</h2>
              <p className="text-gray-300 mb-4">
                Because nothing is collected, there is nothing to opt out of. You can remove Sorta and its saved settings at any time by uninstalling it. Files you have moved or renamed stay where they are, so use History to undo any change you want to reverse before you uninstall.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Data Retention</h2>
              <p className="text-gray-300 mb-4">
                Sorta keeps a small history of the changes it made, and the folders you have chosen, only on your device. The Service Provider has no copy of this data.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Children</h2>
              <p className="text-gray-300 mb-4">
                The Application does not collect personal information from anyone, including children under the age of 13.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Changes</h2>
              <p className="text-gray-300 mb-4">
                This Privacy Policy may be updated from time to time. Changes will be posted on this page.
              </p>
              <p className="text-gray-300 mb-4">
                This privacy policy is effective as of 2026-12-31.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Your Consent</h2>
              <p className="text-gray-300 mb-4">
                By using the Application, you are consenting to the processing of your information as set out in this Privacy Policy.
              </p>
            </section>
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-primary-400 mb-4">Contact Us</h2>
              <p className="text-gray-300">
                If you have any questions about privacy while using the Application, contact the Service Provider by email at{' '}
                <a
                  href="mailto:apps@schaetzkc.com"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  apps@schaetzkc.com
                </a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SortaPrivacy;
