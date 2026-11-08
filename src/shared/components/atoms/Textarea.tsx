import { forwardRef } from "react";
import { Input as AntInput } from "antd";
import type { TextAreaProps } from "antd/es/input";
import type { TextAreaRef } from "antd/es/input/TextArea";

export type AppTextAreaProps = TextAreaProps;

export const Textarea = forwardRef<TextAreaRef, AppTextAreaProps>(
  (props, ref) => {
    return (
      <AntInput.TextArea
        ref={ref}
        autoSize={{ minRows: 2, maxRows: 6 }}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
