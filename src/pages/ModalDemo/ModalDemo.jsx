import { useReducer, useRef, useState } from "react";
import Modal from "../../components/Modal/Modal";

const ModalDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef(null);
  return (
    <>
      <Modal
        ref={modalRef}
        isOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        onAfterOpen={() => console.log("Modal đã mở")}
        onAfterClose={() => console.log("Modal đã đóng")}
        onRequestClose={() => setIsModalOpen(false)}
        closeTimeoutMS={200}
        overlayClassName="custom-overlay"
        className="custom-modal"
        bodyOpenClassName="modal-open"
        htmlOpenClassName="modal-open"
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
      >
        <h2>Modal Content</h2>
        <p>Đây là nội dung modal</p>
        <button
          className="cursor-pointer min-w-[70px] min-h-6 bg-[#ccc] rounded-[999px]"
          onClick={() => setIsModalOpen(false)}
        >
          Đóng
        </button>
      </Modal>

      <div className="flex flex-col gap-2.5 *:max-w-[100px]">
        <button
          className="cursor-pointer min-w-[70px] min-h-6 bg-[#ccc] rounded-[999px]"
          onClick={() => setIsModalOpen(true)}
        >
          Open
        </button>

        <button
          onClick={() => {
            modalRef.current.open();
          }}
        >
          Open by Ref
        </button>
        <button
          onClick={() => {
            modalRef.current.close();
          }}
        >
          Close by Ref
        </button>
        <button
          onClick={() => {
            modalRef.current.toggle();
          }}
        >
          Toggle by Ref
        </button>
      </div>
    </>
  );
};

export default ModalDemo;
