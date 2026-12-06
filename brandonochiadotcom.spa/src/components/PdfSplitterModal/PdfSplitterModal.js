import { Modal, ModalBody, ModalHeader } from "reactstrap";
import PdfSplitterContainer from "../../pages/pdfSplitter/PdfSplitterContainer";
import "./PdfSplitterModal.css";

function PdfSplitterModal({ isOpen, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      toggle={onClose}
      centered
      size="lg"
      contentClassName="pdf-splitter-modal"
      scrollable
      aria-labelledby="pdf-splitter-modal-title"
    >
      <ModalHeader id="pdf-splitter-modal-title" toggle={onClose}>
        PDFTools.SplitMerge
      </ModalHeader>
      <ModalBody>
        <PdfSplitterContainer />
      </ModalBody>
    </Modal>
  );
}

export default PdfSplitterModal;
