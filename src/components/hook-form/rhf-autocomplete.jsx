import { forwardRef, useCallback } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Chip, MenuItem } from '@mui/material';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

// ---------- Reusable Listbox with infinite scroll ----------
const Listbox = forwardRef((
  { onReachEnd, hasMore, loading, ...props },
  ref
) => {
  const handleScroll = useCallback(
    (e) => {
      const el = e.currentTarget;
      // Trigger when ~1 row from bottom
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
        if (hasMore && !loading) onReachEnd?.();
      }
    },
    [hasMore, loading, onReachEnd]
  );

  return <ul ref={ref} onScroll={handleScroll} {...props} />;
});

// ----------------------------------------------------------------------

export function RHFAutocomplete({
  name,
  label,
  helperText,
  hiddenLabel,
  placeholder,
  loading,
  inputProps,
  onChangeInput,
  useStateMode,
  onLoadMore,
  hasMore = false,
  ...other
}) {

  // const { control, setValue } = useFormContext();
  const methods = useFormContext();

  const commonProps = {
    id: `rhf-autocomplete-${name}`,
    loading,
    getOptionLabel: (option) =>
      typeof option === 'string' ? option : option?.label || option?.value || '',
    isOptionEqualToValue: (option, value) => {
      if (!option || !value) return false;
      return (
        option.value === value.value ||
        option.value === value ||
        option === value.value
      );
    },
    renderTags: (value, getTagProps) =>
      value.map((option, index) => {
        const label1 = typeof option === 'string' ? option : option?.label || option?.value || '';
        return (
          <Chip
            {...getTagProps({ index })}
            key={option?.value || option}
            size="small"
            label={label1}
          />
        );
      }),
    onInputChange: (event, newInputValue) => {
      onChangeInput?.(newInputValue);
    },
    loadingText: 'در حال دریافت اطلاعات...',
    noOptionsText: 'موردی یافت نشد!',
    renderOption: (props, option) => {
      if (option.value === 'add-new') {
        return (
          <MenuItem {...props} key="add-new-option" style={{ textAlign: 'center' }}>
            + اضافه کردن
          </MenuItem>
        );
      }
      return (
        <MenuItem {...props} key={option.value}>
          {option?.extraStartLabel || ''}
          {option.label}
        </MenuItem>
      );
    },
    renderInput: (params) => (
      <TextField
        {...params}
        label={label}
        placeholder={placeholder}
        inputProps={{
          ...params.inputProps,
          autoComplete: 'new-password',
          ...inputProps,
        }}
      />
    ),

    // --- Infinite scroll wiring ---
    // For MUI v5+ use slots / slotProps:
    slots: { listbox: Listbox },
    slotProps: { listbox: { onReachEnd: onLoadMore, hasMore, loading } },

    // If you’re on older MUI v5, swap the two lines above with:
    // components: { Listbox },
    // componentsProps: { listbox: { onReachEnd: onLoadMore, hasMore, loading } },

    // Optional: set a max height so the list scrolls
    ListboxProps: { style: { maxHeight: 320, overflow: 'auto' } },
    disableClearable: true,
  };

  return (
    useStateMode ?
      <Autocomplete
        {...commonProps}
        {...other}
      />
      :
      <Controller
        name={name}
        control={methods?.control}
        render={({ field, fieldState: { error } }) => (
          <Autocomplete
            {...field}
            {...commonProps}
            value={field.value}
            onChange={(event, newValue) =>
              methods.setValue(name, newValue, { shouldValidate: true })
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                placeholder={placeholder}
                error={!!error}
                helperText={error ? error?.message : helperText}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                  ...inputProps,
                }}
              />
            )}
            {...other}
          />
        )}
      />
  );
}
