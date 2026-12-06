import { useState } from 'react';
import styles from './PdfSplitter.module.css';

// This is the presentational componennt.
function PdfSplitter({ selectedOption, fileRef, inputRangeOrInterval, selectChangeHandler, inputChangeHandler, submitToApiHandler, inProgress }) {
    const [fileName, setFileName] = useState('');

    let inputLabelText;
    let inputPlaceholderText;
    let inputHtml;

    // TODO: Move this logic out of this class.
    if (selectedOption) {
        if (selectedOption === "1") {
            // range option
            inputLabelText = 'Put the page ranges you want here:';
            inputPlaceholderText = 'Ex: 1,5-10,12...';
        } else if (selectedOption === "2") {
            inputLabelText = 'Put the interval you want to use here:';
            inputPlaceholderText = 'Ex: 3';
        }

        //TODO: make it so interval can only be a number input.
        inputHtml = (
            <div className={styles.field}>
                <label className={styles.label} htmlFor="split-range">{inputLabelText}</label>
                <input className="form-control" id="split-range" type="text" placeholder={inputPlaceholderText} onChange={inputChangeHandler} value={inputRangeOrInterval} />
                <button className={`btn ${styles.splitButton}`} onClick={submitToApiHandler} disabled={!selectedOption || inProgress}>Split PDF</button>
            </div>
        );
    }

    return (
        <div className={styles.content}>
            {inProgress && (
                <div className={styles.loadingOverlay} role="status" aria-live="polite" aria-label="Splitting PDF">
                    <div className={styles.spinner} aria-hidden="true" />
                    <span>Splitting PDF...</span>
                </div>
            )}
            <p className={styles.description}>
                Split a PDF by page range or interval. Choose a file and split type to get started.
            </p>
            <div className={styles.resources}>
                <a className={styles.resourceLink} href="https://www.nuget.org/packages/PdfTools.SplitMerge/" target="_blank" rel="noreferrer">NuGet package <i className="bi bi-box-arrow-up-right" aria-hidden="true" /></a>
                <a className={styles.resourceLink} href="https://github.com/bochia/PDFToolsCSharp" target="_blank" rel="noreferrer">Source code <i className="bi bi-box-arrow-up-right" aria-hidden="true" /></a>
            </div>
            <div className={styles.formStyle}>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="pdf-file">PDF file</label>
                    <div className={styles.filePicker}>
                        <input
                            className={styles.fileInput}
                            id="pdf-file"
                            type="file"
                            accept="application/pdf"
                            ref={fileRef}
                            onChange={(event) => setFileName(event.target.files[0]?.name || '')}
                        />
                        <label className={styles.fileButton} htmlFor="pdf-file">Choose File</label>
                        <span className={styles.fileName} aria-live="polite">
                            {fileName || 'No file chosen'}
                        </span>
                    </div>
                </div>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="split-type">Split type</label>
                    <select className={`form-select ${!selectedOption ? styles.placeholderSelect : ""}`} id="split-type" value={selectedOption} onChange={selectChangeHandler}>
                    <option value="">Choose a split method...</option>
                    <option value="1">Page range</option>
                    <option value="2">Every N pages</option>
                    </select>
                </div>
                {inputHtml}
            </div>
        </div>
    );
}

export default PdfSplitter;