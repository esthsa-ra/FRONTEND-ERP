import { Input as AntInput } from "antd";
import type { InputProps, InputRef } from "antd/es/input";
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