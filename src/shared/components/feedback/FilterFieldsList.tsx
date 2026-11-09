import { CustomSelect } from "./CustomSelect";
import type { FilterFieldConfig } from "@/shared/types/filter-field.types";

interface FilterFieldsListProps {
  fields: FilterFieldConfig[];
  values: Record<string, unknown>;
  onChange: (id: string, value: string) => void;
}

export const FilterFieldsList = ({
  fields,
  values,
  onChange,
}: FilterFieldsListProps) => (
  <div className="flex flex-col gap-4">
    {fields.map((field) => {
      const fieldId = field.id ?? field.key;
      const opts = ("options" in field && field.options) ? field.options : [];
      const placeholder = ("placeholder" in field && field.placeholder) ? field.placeholder : field.label;

      return (
        <div key={fieldId} className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">
            {field.label}
          </label>
          <CustomSelect
            fullWidth
            value={(values[fieldId] as string) || field.emptyValue || ""}
            onChange={(val) =>
              onChange(fieldId, (val as string) || field.emptyValue || "")
            }
            options={opts}
            placeholder={placeholder}
          />
        </div>
      );
    })}
  </div>
);
