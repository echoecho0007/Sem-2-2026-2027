// Built-in chapter PDFs are populated only from verified original course bundles.
// User-uploaded PDFs remain in the existing IndexedDB library, never in this catalog.
// A course entry is an ordered array of {number,file,pages,questions,marks,sha256}.
// file is relative to this asset root: courses/<CODE>/practice-sheets/<name>.pdf.
// No fictional entries or substitute PDFs: courses without an import remain personal libraries.
export const practiceSheets = Object.freeze({});
