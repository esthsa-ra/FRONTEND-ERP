//src/shared/components/atoms/Textarea.tsx
//funcion: Componente Textarea que permite mostrar un textarea con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Textarea de Ant Design.
// Se puede pasar un tooltip opcional sobre el textarea.
//Un textarea es un campo de texto multilinea que permite al usuario ingresar 
// varias lineas de texto.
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
