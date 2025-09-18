import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import styles from "./Modal.module.css";

const Modal = forwardRef((props, ref) => {
  const modalRef = useRef(null);
  const {
    isOpen,
    setIsModalOpen,
    onAfterOpen,
    onAfterClose,
    onRequestClose,
    closeTimeoutMS,
    overlayClassName,
    className,
    bodyOpenClassName,
    htmlOpenClassName,
    shouldCloseOnOverlayClick,
    shouldCloseOnEsc,
    children,
  } = props;
  console.log(styles);

  useImperativeHandle(
    ref,
    () => {
      return {
        open() {
          setIsModalOpen(true);
        },
        close() {
          setIsModalOpen(false);
        },
        toggle() {
          setIsModalOpen(!isOpen);
        },
      };
    },
    [isOpen, setIsModalOpen],
  );

  const handleEsc = useCallback(
    (e) => {
      if (e.key === "Escape") {
        onRequestClose();
      }
    },
    [onRequestClose],
  );

  useEffect(() => {
    if (!shouldCloseOnEsc) return;
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [handleEsc, shouldCloseOnEsc]);

  useEffect(() => {
    console.log(isOpen);

    if (isOpen) {
      document.body.classList.add(bodyOpenClassName);
    } else {
      document.body.classList.remove(bodyOpenClassName);
    }
  }, [bodyOpenClassName, isOpen]);

  useEffect(() => {
    console.log(isOpen);

    if (isOpen) {
      document.body.classList.add(htmlOpenClassName);
    } else {
      document.body.classList.remove(htmlOpenClassName);
    }
  }, [htmlOpenClassName, isOpen]);

  console.log(styles[className]);

  return (
    <div
      style={{ transitionDuration: `${closeTimeoutMS}ms` }}
      onClick={(e) => {
        if (!shouldCloseOnOverlayClick) return;
        if (e.target.closest("#modal")) return;
        onRequestClose();
      }}
      className={`fixed inset-0 flex items-center justify-center bg-[#3333335a] transition-all ${
        isOpen ? "opacity-100 visible pointer-events-auto z-[999]" : "opacity-0 invisible pointer-events-none z-0"
      } ${styles[overlayClassName]}`}
    >
      <div
        id="modal"
        style={{ transitionDuration: `${closeTimeoutMS}ms` }}
        onTransitionEnd={(e) => {
          if (e.propertyName === "visibility") {
            isOpen ? onAfterOpen() : onAfterClose();
          }
        }}
        className={`bg-amber-400 min-w-[500px] min-h-[300px] rounded-2xl p-3 transition-all ${
          isOpen ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-0"
        } ${styles[className]}`}
      >
        {children}
      </div>
      ;
    </div>
  );
});

export default Modal;
