//src/shared/components/atoms/Input.tsx
//funcion: Componente Input que permite mostrar un input con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Input de Ant Design.
// Se puede pasar un tooltip opcional sobre el input.

import { Input as AntInput } from "antd";
import type { InputProps, InputRef, TextAreaProps } from "antd/es/input";
import type { TextAreaRef } from "antd/es/input/TextArea";
import { forwardRef } from "react";

const InternalInput = forwardRef<InputRef, InputProps>((props, ref) => {
  return (
    <AntInput
      ref={ref}
      allowClear
      size={props.size ?? "middle"}
      {...props}
    />
  );
});

type CompoundedInput = typeof InternalInput & {
  Password: typeof AntInput.Password;
  Search: typeof AntInput.Search;
  TextArea: typeof AntInput.TextArea;
  Group: typeof AntInput.Group;
  OTP: typeof AntInput.OTP;
};

export const Input = InternalInput as CompoundedInput;
Input.displayName = "Input";
Input.Password = AntInput.Password;
Input.Search = AntInput.Search;
Input.TextArea = AntInput.TextArea;
Input.Group = AntInput.Group;
Input.OTP = AntInput.OTP;

export const TextArea = forwardRef<TextAreaRef, TextAreaProps>(
  (props, ref) => (
    <AntInput.TextArea
      ref={ref}
      autoSize={{ minRows: 2, maxRows: 8 }}
      {...props}
    />
  )
);
TextArea.displayName = "TextArea";
