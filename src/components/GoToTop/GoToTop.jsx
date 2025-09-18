import { forwardRef, useImperativeHandle } from "react";

const GoToTop = forwardRef((props, ref) => {
  const { onScrollTop } = props;

  useImperativeHandle(ref, () => {
    return {
      scrollToTop() {
        onScrollTop();
      },
    };
  });

  return null;
});
export default GoToTop;
